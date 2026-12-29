'use strict';
/** TX3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (énumération, comptage pas à pas, entiers BigInt). */
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
/** b - a est un multiple de n : on cherche k en avançant de n en n */
const congrus = (a, b, n) => { let x = Math.min(a, b); const y = Math.max(a, b); while (x < y) x += n; return x === y; };
const reste = (a, n) => { let x = a; while (x < 0) x += n; while (x >= n) x -= n; return x; };
/** Valeur d'une expression en n écrite dans l'énoncé */
const val = (t, n) => { let s = 0; for (const [, sg, k, v, e] of t.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(n?)(?:\^(\d))?/g)) if (k || v) s += (sg === '-' ? -1 : 1) * (k === '' ? 1 : +k) * (v ? n ** (e ? +e : 1) : 1); return s; };
const jour = (q, s) => q.options.map((t) => t.toLowerCase() === s);
/** Lignes chiffre et coefficient d'un code-barres */
const code = (q) => {
  const ligne = (nom) => { const l = q.statement.split('\n').find((x) => x.includes(nom)); return l.split('|').map((x) => x.replace(/[$\s]/g, '')).filter((x) => /^(\d|\?)$/.test(x)); };
  return [ligne('Chiffre'), ligne('Coefficient').map(Number)];
};
const total = (c, w) => c.reduce((s, x, i) => s + x * w[i], 0);

module.exports = {
  'Tourner sur une horloge modulo n': (q, o) => {
    const s = texte(q), n = +o.grab(s, /a \$(\d+)\$ positions/)[1], k = +o.grab(s, /de \$(\d+)\$ positions\. Sur/)[1], d = /\*\*avancer\*\*/.test(s) ? 1 : -1;
    let p = +o.grab(q.statement, /aiguille est sur la position (\d+)\./)[1];
    for (let i = 0; i < k; i++) { p += d; if (p === n) p = 0; if (p < 0) p = n - 1; }
    return p;
  },
  'Congrus ou non congrus ?': (q, o) => o.multi(q, (t) => { const [, a, b, n] = o.grab(t, /(-?\d+) \\equiv (-?\d+) \\pmod\{(\d+)\}/).map(Number); return congrus(a, b, n); }),
  'Quel jour de la semaine ?': (q, o) => {
    const [, j] = o.grab(q.statement, /sommes un (\w+)/), k = +o.grab(q.statement, /\$(\d+)\$ jours/)[1], d = /serons/.test(q.statement) ? 1 : 6;
    let x = JOURS.indexOf(j); for (let i = 0; i < k; i++) x = (x + d) % 7;
    return jour(q, JOURS[x]);
  },
  'Reconnaître une division euclidienne': (q, o) => {
    const [, a, b] = o.grab(q.statement, /de \$(-?\d+)\$ par \$(\d+)\$/).map(Number);
    return q.options.map((t) => { const m = t.replace(/[()\s]/g, '').match(/=(\d+)\\times(-?\d+)([+-]\d+)/); return +m[1] === b && b * m[2] + +m[3] === a && +m[3] >= 0 && +m[3] < b; });
  },
  'Le premier entier congru après une borne': (q, o) => {
    const [, sens, M, r, n] = o.grab(q.statement, /strictement (supérieur|inférieur) à \$(-?\d+)\$ qui soit congru à \$(\d+)\$ modulo \$(\d+)\$/), d = sens === 'supérieur' ? 1 : -1;
    let x = +M + d; while (!congrus(x, +r, +n)) x += d; return x;
  },
  'Le plus grand module possible': (q, o) => { const [, a, b] = o.grab(q.statement, /\$(-?\d+) \\equiv (-?\d+) /).map(Number); let best = 0; for (let n = 1; n <= 400; n++) if (congrus(a, b, n)) best = n; return best; },
  'Calculer la clé d\'un code-barres': (q) => { const [c, w] = code(q); for (let k = 0; k < 10; k++) if ((total(c.map(Number), w) + k) % 10 === 0) return k; return null; },
  // on essaie beaucoup de valeurs de n et on garde le plus grand diviseur commun rencontré
  'Un diviseur de deux expressions': (q, o) => { const [, A, B] = o.grab(q.statement, /à la fois \$([^$]*)\$ et \$([^$]*)\$/); let best = 0; for (let n = 40; n < 400; n++) best = Math.max(best, Math.abs(o.pgcd(val(A, n), val(B, n)))); return best; },
  // chaque affirmation est testée sur tous les couples d'une grande plage
  'Règles permises ou interdites': (q, o) => o.multi(q, (t) => {
    const P = [...t.matchAll(/\$([^$]*?) \\equiv ([^$]*?) \\pmod\{(\d+)\}\$/g)].map((m) => [m[1], m[2], BigInt(m[3])]), n = Number(P[0][2]);
    const ev = (s, a, b) => { const m = s.match(/^(\d*)(?:(a|b|ab)(?:\^(\d))?)?$/), e = s.match(/^2\^(a|b)$/); if (e) return 2n ** BigInt(e[1] === 'a' ? a : b); const x = m[2] === 'a' ? a : m[2] === 'b' ? b : m[2] === 'ab' ? a * b : 1; return BigInt(m[1] || 1) * BigInt(x) ** BigInt(m[3] || 1); };
    const vrai = ([x, y, k], a, b) => (ev(x, a, b) - ev(y, a, b)) % k === 0n;
    for (let a = 0; a <= 2 * n; a++) for (let b = 0; b <= 2 * n; b++) if (vrai(P[0], a, b) && !(P.length > 1 ? vrai(P[1], a, b) : a % n === 0 || b % n === 0)) return false;
    return true;
  }),
  'Le reste par 11, sans poser la division': (q, o) => reste(o.num(o.grab(q.statement, /euclidienne de \$([^$]*)\$ par \$11\$/)[1]), 11),
  'Un programme qui compte des multiples': (q, o) => {
    const s = q.statement.replace(/&nbsp;/g, ' '), N = +o.grab(s, /range\((\d+)\)/)[1], [, b, , c, m] = o.grab(s, /n\*n( \+ (?:(\d+)\*)?n)? \+ (\d+)\) % (\d+)/), k = b ? +(b.match(/\d+/) || [1])[0] : 0;
    let t = 0; for (let n = 0; n < N; n++) if ((n * n + k * n + +c) % m === 0) t++; return t;
  },
  'Restes possibles d\'une expression': (q, o) => { const [, f, m] = o.grab(q.statement, /On divise \$([^$]*)\$ par \$(\d+)\$/), R = new Set(); for (let n = 0; n < 60; n++) R.add(val(f, n) % m); return o.multi(q, (t) => R.has(+t.match(/\$(\d+)\$/)[1])); },
  'Une divisibilité pour tout n, dans l\'ordre': (q, o) => {
    const [, a, A, b, u, m] = o.grab(q.statement, /\$(\d+) \\times (\d+)\^n \+ (\d+) \\times (\d+)\^n\$ est divisible par \$(\d+)\$/).map((x, i) => (i ? BigInt(x) : x));
    for (let n = 0n; n < 12n; n++) if ((a * A ** n + b * u ** n) % m) throw new Error('divisibilité fausse');
    return o.ordre(q, [/est un multiple de \$\d+\$, donc/, /On élève/, /On multiplie par/, /On ajoute/, /Ce membre de droite/]);
  },
  // on avance jour par jour dans le calendrier
  'La même date, quelques années plus tard': (q, o) => {
    const [, Y, d, mo, j] = o.grab(q.statement, /En \$(\d+)\$, le (\d+)(?:er)? (\S+) tombe un (\w+)/), Z = +o.grab(q.statement, /tombera-t-elle en \$(\d+)\$/)[1], fin = Date.UTC(Z, MOIS.indexOf(mo), +d);
    let t = Date.UTC(+Y, MOIS.indexOf(mo), +d), x = JOURS.indexOf(j); while (t < fin) { t += 86400000; x = (x + 1) % 7; }
    if (new Date(fin).getUTCDay() !== x) throw new Error('jour de départ inexact');
    return jour(q, JOURS[x]);
  },
  'Déchiffrer une lettre': (q, o) => { const [, a, b] = o.grab(q.statement, /\$(\d+)x \+ (\d+)\$/).map(Number), y = +o.grab(q.statement, /de rang \$(\d+)\$\. Quel/)[1], S = []; for (let x = 0; x < 26; x++) if (reste(a * x + b, 26) === y) S.push(x); return S.length === 1 ? S[0] : null; },
  'Combien de solutions modulo n ?': (q, o) => { const [, n1] = o.grab(q.statement, /entre \$0\$ et \$(\d+)\$/).map(Number), [, a, b, n] = o.grab(q.statement, /\$(\d+)x \\equiv (\d+) \\pmod\{(\d+)\}/).map(Number); let k = 0; for (let x = 0; x <= n1; x++) if (congrus(a * x, b, n)) k++; return k; },
  'Trouver l\'effectif d\'un groupe': (q, o) => { const C = [...q.statement.matchAll(/rangées de \$(\d+)\$, il en reste \$(\d+)\$/g)].map((m) => [+m[1], +m[2]]), [, lo, hi] = o.grab(q.statement, /entre \$(\d+)\$ et \$(\d+)\$/).map(Number), S = []; for (let x = lo; x <= hi; x++) if (C.every(([m, r]) => x % m === r)) S.push(x); return S.length === 1 && C.length === 3 ? S[0] : null; },
  'Compter les exposants qui conviennent': (q, o) => { const N = +o.grab(q.statement, /entre \$1\$ et \$(\d+)\$/)[1], [, a, c, m] = o.grab(q.statement, /\$(\d+)\^n \+ (\d+)\$ est-il divisible par \$(\d+)\$/).map((x, i) => (i ? BigInt(x) : x)); let k = 0, p = 1n; for (let n = 1; n <= N; n++) { p *= a; if ((p + c) % m === 0n) k++; } return k; },
  'Retrouver un chiffre illisible': (q) => { const [c, w] = code(q), S = []; for (let x = 0; x < 10; x++) if (total(c.map((y) => (y === '?' ? x : +y)), w) % 10 === 0) S.push(x); return S.length === 1 && c.length === 8 ? S[0] : null; }
};
