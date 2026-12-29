'use strict';
/** TX4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (énumération, essais). */
const pgcd = (a, b) => { let d = Math.min(a, b); while (a % d || b % d) d--; return d; };
const estPremier = (n) => { for (let d = 2; d < n; d++) if (n % d === 0) return false; return n > 1; };
const ints = (s) => (String(s).match(/-?\d+/g) || []).map(Number);
const lignes = (s) => s.split('\n').filter((l) => /^\|/.test(l.trim())).map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.replace(/\$/g, '').trim())).filter((l) => !/^[-: ]*$/.test(l.join('')));

module.exports = {
  // on essaie toutes les valeurs : une seule rend toutes les lignes justes
  "Tableau d'Euclide à compléter": (q) => {
    const L = lignes(q.statement).slice(1);
    const ok = [...Array(500).keys()].filter((x) => L.every((l) => { const [a, b, k, r] = l.map((c) => (c === '?' ? x : Number(c))); return a === b * k + r && r < b; }));
    return ok.length === 1 ? ok[0] : null;
  },
  'Entier premier avec un nombre donné': (q, o) => { const n = +o.grab(q.statement, /avec \$(\d+)\$/)[1]; return q.options.map((t) => pgcd(n, ints(t)[0]) === 1); },
  'Dernier nombre premier à tester': (q, o) => { const n = +o.grab(q.statement, /si \$(\d+)\$ est premier/)[1]; let p = 0; for (let k = 2; k * k <= n; k++) if (estPremier(k)) p = k; return estPremier(n) ? p : null; },
  // on relève tous les PGCD des couples (a ; b) qui vérifient la relation
  "Valeurs possibles d'un PGCD d'après une relation": (q, o) => {
    const [g, d] = o.grab(q.statement, /vérifient \$([^$]*)\$/)[1].replace(/ /g, '').split('='), f = (e, a, b) => (e.match(/[+-]?\d+[ab]?/g) || []).reduce((x, m) => { const l = m.slice(-1), c = parseInt(m, 10); return x + (l === 'a' ? c * a : l === 'b' ? c * b : c); }, 0), S = new Set();
    for (let a = 1; a < 400; a++) for (let b = 1; b < 400; b++) if (f(g, a, b) === f(d, a, b)) S.add(pgcd(a, b));
    return S.size;
  },
  "Quand le théorème de Gauss s'applique": (q) => q.options.map((t) => { const [a, m] = ints(t); for (let n = 1; n <= 200; n++) if ((m * n) % a === 0 && n % a) return false; return true; }),
  // seul couple qui vérifie r = au + bv avec |u| < b et |v| < a, et de signes opposés à la ligne précédente
  'Couple de Bézout dans un tableau': (q, o) => {
    const [, a, b] = o.grab(q.statement, /a = (\d+)\$ et \$b = (\d+)\$/).map(Number), L = lignes(q.statement), r = +L[L.length - 1][0], up = +L[L.length - 2][2], S = [];
    for (let u = -b; u <= b; u++) { const v = (r - a * u) / b; if (Number.isInteger(v) && u * up <= 0 && Math.abs(u) <= b / (2 * r)) S.push(`(${u};${v})`); }
    return S.length === 1 ? S[0] : S;
  },
  'PGCD de deux nombres décomposés': (q, o) => { const v = (l) => o.grab(q.statement, new RegExp(`\\$${l} = ([^$]*)\\$`))[1].split('\\times').reduce((s, m) => { const [p, k] = ints(m); return s * p ** (k || 1); }, 1); return pgcd(v('a'), v('b')); },
  'Grande puissance et petit théorème de Fermat': (q, o) => { const [, a, N, p] = o.grab(q.statement, /de \$(\d+)\^\{(\d+)\}\$ par \$(\d+)\$/).map(Number); let r = 1; for (let i = 0; i < N; i++) r = (r * a) % p; return r; },
  'Divisible par deux nombres, donc par leur produit ?': (q, o) => o.multi(q, (t) => { const [a, b, c] = ints(t); for (let n = 1; n < 3000; n++) if (n % a === 0 && n % b === 0 && n % c) return false; return true; }),
  // recherche exhaustive d'un couple entre -100 et 100
  'Équations qui ont des solutions entières': (q, o) => o.multi(q, (t) => { const [, a, z, b, c] = t.match(/\$(\d+)x ([+-]) (\d+)y = (\d+)\$/); for (let x = -100; x <= 100; x++) for (let y = -100; y <= 100; y++) if (a * x + (z === '-' ? -b : +b) * y === +c) return true; return false; }),
  "Plus petite solution positive d'une équation": (q, o) => { const [, a, b, c] = o.grab(q.statement, /\$(\d+)x \+ (\d+)y = (\d+)\$/).map(Number); for (let x = 0; ; x++) for (let y = -300; y <= 300; y++) if (a * x + b * y === c) return `(${x};${y})`; },
  // chaque programme est reconnu à sa ligne centrale, puis remplacé par une énumération
  "Lire un programme d'arithmétique": (q, o) => {
    const s = q.statement, [x, y] = ints(o.grab(s, /mystere\((\d+(?:, \d+)?)\)/)[1]), m = s.match(/while n % (\d+) == 0/);
    if (/a, b = b, a % b/.test(s)) return pgcd(x, y);
    if (m) { let k = 0; while (x % m[1] ** (k + 1) === 0) k++; return k; }
    if (/while n % d != 0/.test(s)) return [...Array(x + 1).keys()].find((d) => d > 1 && x % d === 0);
    if (/for d in range\(1, n \+ 1\)/.test(s)) return [...Array(x + 1).keys()].filter((d) => d && Number.isInteger(x / d)).length;
    if (/\(a \* u\) % n != 1/.test(s)) for (let t = 0; ; t++) if ((t * y + 1) % x === 0) return (t * y + 1) / x;
    return null;
  },
  // l'ordre : chaque étape reprend un objet introduit par la précédente
  "Démonstration d'arithmétique à remettre dans l'ordre": (q, o) => o.ordre(q, [
    [/théorème de Bézout/, /On multiplie/, /chacun des deux termes/, /^Donc \$a\$/], [/On suppose/, /on fabrique/, /diviseur premier/, /leur différence/, /impossible/],
    [/n = ak\$\./, /Or \$b\$/, /théorème de Gauss/, /k = bm\$, avec/, /En remplaçant/], [/plus petit élément\.$/, /division euclidienne/, /Ce reste/, /strictement positif, il/, /^Ainsi/]
  ][/On veut démontrer le théorème de Gauss/.test(q.statement) ? 0 : /infinité/.test(q.statement) ? 1 : /que \$ab\$ divise/.test(q.statement) ? 2 : 3]),
  'Chiffrer un message RSA': (q, o) => { const m = BigInt(o.grab(q.statement, /message \$m = (\d+)\$/)[1]), [, n, e] = o.grab(q.statement, /\(n ; e\) = \((\d+) ; (\d+)\)/).map((x, i) => (i ? BigInt(x) : 0n)); return Number(m ** e % n); },
  // toutes les ventes possibles, une par une
  'Combien de répartitions pour une recette ?': (q, o) => { const [a, b, S] = [...q.statement.matchAll(/\$(\d+)\$ €/g)].map((m) => +m[1]); let k = 0; for (let x = 0; x <= S; x++) for (let y = 0; y <= S / b; y++) if (a * x + b * y === S) k++; return k; },
  // sans clé privée : on chiffre tous les messages possibles et on compare
  'Déchiffrer un message intercepté': (q, o) => { const [, n, e] = o.grab(q.statement, /\(n ; e\) = \((\d+) ; (\d+)\)/).map(Number), c = +o.grab(q.statement, /chiffré \$c = (\d+)\$/)[1], M = [...Array(n).keys()].filter((m) => { let r = 1; for (let i = 0; i < e; i++) r = (r * m) % n; return r === c; }); return M.length === 1 ? M[0] : null; },
  "Pour combien d'entiers la fraction se simplifie-t-elle ?": (q, o) => { const [, a, b, c] = o.grab(q.statement, /frac\{(\d+)n \+ (\d+)\}\{n \+ (\d+)\}/).map(Number), N = +o.grab(q.statement, /entre \$1\$ et \$(\d+)\$/)[1]; let k = 0; for (let n = 1; n <= N; n++) if (pgcd(a * n + b, n + c) > 1) k++; return k; },
  // le produit exact, puis des divisions successives
  "Facteurs premiers d'une factorielle": (q, o) => { const n = +o.grab(q.statement, /\$(\d+)!/)[1], z = /zéros/.test(q.statement), p = z ? 10n : BigInt(o.grab(q.statement, /exposant de \$(\d+)\$/)[1]); let f = 1n, k = 0; for (let i = 2; i <= n; i++) f *= BigInt(i); while (f % p === 0n) { f /= p; k++; } return k; },
  'Nombre caché par ses diviseurs': (q, o) => {
    const [, p] = o.grab(q.statement, /premiers : \$2\$ et \$(\d+)\$/).map(Number), [, D, z, D2] = o.grab(q.statement, /exactement \$(\d+)\$ diviseurs positifs, et \$(\d)N\$ en a exactement \$(\d+)\$/).map(Number), S = [];
    const nb = (n) => { let k = 0; for (let d = 1; d * d <= n; d++) if (n % d === 0) k += d * d === n ? 1 : 2; return k; };
    for (let n = 2 * p; n < 60000; n += 2 * p) { let m = n; while (m % 2 === 0) m /= 2; while (m % p === 0) m /= p; if (m === 1 && nb(n) === D && nb(z * n) === D2) S.push(n); }
    return S.length === 1 ? S[0] : null;
  }
};
