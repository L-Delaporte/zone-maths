'use strict';
/** 2N1 : chaque réponse est retrouvée d'après le seul énoncé affiché (textes et descriptions des figures), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const net = (s) => String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.');
const ints = (s) => (s.match(/-?\d+/g) || []).map(Number);
const compte = (a, b, f) => { let c = 0; for (let k = a; k <= b; k++) if (f(k)) c++; return c; };

/** Rang du plus petit ensemble d'un nombre écrit « √30 », « -9/3 », « -0,75 » ou « π » : 0 pour N, …, 4 pour un irrationnel. */
const rang = (t) => {
  t = t.trim().replace(',', '.'); const neg = t[0] === '-', u = t.replace('-', '');
  if (u === 'π') return 4;
  let n, d = 1;
  if (u[0] === '√') { const c = +u.slice(1); let k = 0; while (k * k < c) k++; if (k * k !== c) return 4; n = k; } else if (u.includes('/')) [n, d] = u.split('/').map(Number); else n = +u;
  if (Number.isInteger(n / d)) return neg ? 1 : 0;
  let r = Math.round(n * 1000) % (d * 1000); for (let i = 0; i < 12 && r; i++) r = (r * 10) % (d * 1000); // division posée : s'arrête-t-elle ?
  return r ? 3 : 2;
};
const texte = (o) => net(o).replace(/[$\s]/g, '').replace(/\\pi/, 'π').replace(/\\sqrt\{([\d.]+)\}/, '√$1').replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, '$1/$2').replace('.', ',');

/** Exécute à la main les cinq fonctions et les trois boucles possibles, reconnues à leurs lignes. */
const lignes = (q) => q.statement.match(/```python\n([\s\S]*?)\n```/)[1];

const evalN = (e, n) => { // expression réduite ou somme de termes en n : « 2n + 4 », « 3(2n + 3) », « 2(5n + 5) »
  e = net(e).replace(/[\s$]/g, '');
  const m = e.match(/^(\d*)\((.*)\)$/); if (m) return (m[1] ? +m[1] : 1) * evalN(m[2], n);
  return e.split('+').reduce((s, t) => s + (t.includes('n') ? (t === 'n' ? 1 : parseInt(t, 10)) * n : +t), 0);
};

module.exports = {
  'L\'intrus du schéma des ensembles': (q) => {
    const mal = [...label(q).matchAll(/Dans ([NZDQR])[^:]*: ([^.]*)\./g)].flatMap(([, s, l]) => l.split(' et ').filter((t) => rang(t) !== 'NZDQR'.indexOf(s)));
    if (mal.length !== 1) throw new Error(`intrus : ${mal.length}`);
    return q.options.map((o) => texte(o) === mal[0].trim());
  },
  'Un réel sur une droite graduée': (q, o) => {
    const [, a, b] = label(q).match(/est entre ([\d,]+) et ([\d,]+)\./).map((x) => Number(x.replace(',', '.')));
    return q.options.map((t) => { const v = Math.sqrt(Number(net(t).match(/\{([\d.]+)\}/)[1])); return v > a && v < b; });
  },
  'Lire un diagramme d\'ensembles': (q) => {
    const [a, c, b, h] = [...label(q).matchAll(/: ([\d, ]+)\./g)].map((m) => ints(m[1])), A = new Set([...a, ...c]), B = new Set([...b, ...c]), E = [...a, ...b, ...c, ...h], X = q.statement.match(/Card\}\((.*?)\)\$/)[1];
    if (new Set(E).size !== E.length) throw new Error('élément répété');
    const f = { 'A \\cup B': (x) => A.has(x) || B.has(x), 'A \\cap B': (x) => A.has(x) && B.has(x), A: (x) => A.has(x), '\\overline{A}': (x) => !A.has(x), '\\overline{A \\cup B}': (x) => !(A.has(x) || B.has(x)) }[X];
    return E.filter(f).length;
  },
  'Valeur exacte ou valeur approchée': (q, o) => o.multi(q, (t) => { // calcul en entiers
    t = net(t).replace(/[$\s]/g, '').replace(/\.$/, '');
    if (/pi/.test(t)) return false;
    const [g, d] = t.split('='), fr = (x) => { const m = x.match(/dfrac\{(\d+)\}\{(\d+)\}/); return m ? [+m[1], +m[2]] : [Math.round(Number(x) * 1e9), 1e9]; };
    if (/^\(\\sqrt/.test(g)) return g.match(/\{(\d+)\}/)[1] === d;
    const [n, m] = fr(d);
    if (/sqrt/.test(g)) return BigInt(n) * BigInt(n) * 100n === BigInt(Math.round(Number(g.match(/\{([\d.]+)\}/)[1]) * 100)) * BigInt(m) * BigInt(m);
    const [u, w] = fr(g); return BigInt(u) * BigInt(m) === BigInt(w) * BigInt(n);
  }),
  'Lire une fonction Python sur les multiples': (q) => {
    const c = lignes(q), [a, b] = ints(q.statement.match(/mystere\(([\d, ]+)\)` renvoie/)[1]);
    if (/\/\/ a\) \* a/.test(c)) { let m = 0; while (m + a <= b) m += a; return m; }
    if (/while n % a/.test(c)) { let m = 0; while (m < b) m += a; return m; }
    if (/if n % a/.test(c)) { let k = 0; for (let m = a; m <= b; m += a) k++; return k; }
    if (/if n % d/.test(c)) return compte(1, a, (d) => Number.isInteger(a / d));
    if (/while n % d/.test(c)) for (let d = 2; ; d++) if (Number.isInteger(a / d)) return d;
    throw new Error('programme inconnu');
  },
  'Encadrer une racine carrée avec un tableau': (q, o) => { const n = +o.grab(q.statement, /aire de \$(\d+)\$/)[1]; let k = 0; while ((k + 1) * (k + 1) <= 100 * n) k++; return k / 10; },
  'Un multiple caché dans une somme': (q) => {
    const T = [...q.statement.match(/On additionne ([\s\S]*?)\.\n/)[1].split(' : ')[1].matchAll(/\$([^$]*)\$/g)].map((m) => m[1]), S = (n) => T.reduce((s, t) => s + evalN(t, n), 0);
    const k = S(0), c = S(1) - k; if (S(10) !== 10 * c + k) throw new Error('somme non affine');
    let f = 1; for (let d = 2; d <= Math.min(c, k); d++) if (c % d === 0 && k % d === 0) f = d;
    return `${f}(${c / f === 1 ? '' : c / f}n+${k / f})`;
  },
  'Deux carrés côte à côte': (q) => {
    const L = label(q), [, A, B] = L.match(/gauche : (\d+) cm².*droite : (\d+) cm²/).map(Number), v = Math.abs(Math.sqrt(A) + (/dépasse/.test(L) ? -1 : 1) * Math.sqrt(B));
    for (let e = 2; e < 12; e++) for (let k = 1; k < 12; k++) if (![4, 8, 9].includes(e) && Math.abs(k * Math.sqrt(e) - v) < 1e-9) return `${k === 1 ? '' : k}√${e}`;
    throw new Error('longueur non reconnue');
  },
  'Rester dans le même ensemble': (q, o) => o.multi(q, (t) => {
    const CAS = [[/somme de deux nombres décimaux/, true], [/produit de deux nombres rationnels/, true], [/différence de deux entiers relatifs/, true], [/moyenne de deux nombres décimaux/, true], [/somme d'un nombre rationnel et d'un nombre irrationnel/, true], [/inverse d'un nombre rationnel non nul/, true],
      [/quotient de deux entiers/, Number.isInteger(1e9 / 3)], [/inverse d'un nombre décimal/, Number.isInteger(1e9 / 7)], [/différence de deux entiers naturels/, 1 - 2 >= 0], [/produit de deux nombres irrationnels/, 3 * 12 !== 6 * 6], [/carré d'un nombre irrationnel/, false], [/moyenne de deux nombres entiers/, Number.isInteger((1 + 4) / 2)], [/racine carrée d'un entier naturel/, !Number.isInteger(Math.sqrt(25))], [/racine carrée d'un nombre rationnel/, false]];
    const c = CAS.filter(([r]) => r.test(t)); if (c.length !== 1) throw new Error(`affirmation non reconnue : ${t}`); return c[0][1];
  }),
  'Un balayage en Python': (q) => { const c = lignes(q), n = +c.match(/< ?=? ?(\d+):/)[1]; let k = 0; const e = /\*\* 3/.test(c) ? 3 : 2; if (/while k/.test(c)) { while (Math.pow(k, e) < n) k++; return k; } while (Math.pow(k + 1, e) <= n) k++; return k; },
  'Le nombre du cadenas': (q) => {
    const s = q.statement, [, lo, hi] = s.match(/entre \$(\d+)\$ et \$(\d+)\$/).map(Number), a = +s.match(/C'est un multiple de \$(\d+)\$/)[1], [, b, r] = s.match(/par \$(\d+)\$ est \$(\d+)\$/).map(Number), S = s.match(/chiffres est \$(\d+)\$/), out = [];
    for (let k = 0; b * k + r <= hi; k++) { const x = b * k + r; if (x < lo || Math.round(x / a) * a !== x) continue; const ch = ints([...String(x)].join(' ')).reduce((u, v) => u + v, 0);
      if (S ? ch === +S[1] : /impair/.test(s) ? /[13579]$/.test(String(x)) : /n'est pas divisible/.test(s) ? ch % 3 !== 0 : ch % 3 === 0) out.push(x); }
    if (out.length !== 1) throw new Error(`cadenas : ${out.length} solutions`);
    return out[0];
  },
  'Un chiffre très loin après la virgule': (q) => { // division posée, chiffre après chiffre
    const [, k, d] = q.statement.match(/\\frac\{(\d+)\}\{(\d+)\}/).map(Number), R = +q.statement.match(/\$(\d+)\$(?:ᵉ| premiers)/)[1]; let r = k, c = 0, s = 0;
    for (let i = 0; i < R; i++) { r *= 10; c = Math.floor(r / d); r -= c * d; s += c; }
    return /somme/.test(q.statement) ? s : c;
  },
  'Un raisonnement par l\'absurde à reconstituer': (q) => {
    const E = [...q.statement.matchAll(/\*\*([A-E])\.\*\* (.*)/g)].map((m) => [m[1], m[2]]), CLES = [/^On suppose/, /^(On isole|On multiplie|Alors il existe)/, /^(Le membre de droite|D'après cette égalité|On élève)/, /^(Le membre de gauche|Or ce nombre premier|On met)/, /^(C'est contraire|C'est une contradiction|Donc)/];
    return CLES.map((c) => E.find((e) => c.test(e[1]))[0]).join('');
  }
};
