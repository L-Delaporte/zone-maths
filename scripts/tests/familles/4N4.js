'use strict';
/** 4N4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const lu = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,/g, ''));
const nombre = '([\\d\\\\,{}]+)';
/** Racine carrée par dichotomie, sans Math.sqrt */
const racine = (x) => { let a = 0, b = x + 1; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (m * m > x) b = m; else a = m; } return Math.round(a * 1e9) / 1e9; };
/** Valeur d'un choix écrit √N ou en décimal */
const valeur = (t) => { const m = t.match(/\\sqrt\{(\d+)\}/); return m ? racine(+m[1]) : lu(t.replace(/[$\s]/g, '')); };

module.exports = {
  // on fabrique un vrai carré, puis on compare la valeur de chaque choix à la grandeur demandée
  'Choisir le calcul : côté, aire ou périmètre': (q) => {
    const d = label(q), n = +d.match(/(\d+) cm/)[1], c = /Aire/.test(d) ? racine(n) : /Périmètre/.test(d) ? n / 4 : n;
    const but = /longueur de son côté \?/.test(q.statement) ? c : /son aire \?/.test(q.statement) ? c * c : c + c + c + c;
    return q.options.map((t) => {
      const e = t.replace(/\$/g, ''), v = /\\sqrt/.test(e) ? racine(n) * (/^4/.test(e) ? 4 : 1) : /\^2/.test(e) ? n * n : /times/.test(e) ? 4 * n : n / +e.split('div')[1];
      return Math.abs(v - but) < 1e-6;
    });
  },
  'Retrouver le nombre sous la racine': (q, o) => {
    const r = lu(o.grab(q.statement, new RegExp(`(?:est|=|exactement) ?\\$?${nombre}\\$`))[1]);
    let k = 0; while (racine(k / 100) < r - 1e-7) k++; // premier centième dont la racine atteint r
    return k / 100;
  },
  'Une racine carrée qui existe ou non': (q, o) => o.multi(q, (t) => {
    const s = t.match(/\\sqrt\{(.*)\}/)[1], m = s.match(/^\(-(\d+)\)\^2$/), p = s.match(/^-(\d+)\^2$/), e = s.match(/^(\d+) - (\d+)$/);
    return (m ? m[1] * m[1] : p ? -(p[1] * p[1]) : e ? e[1] - e[2] : Number(s)) >= 0;
  }),
  "Racine carrée d'un nombre décimal": (q, o) => { const a = lu(o.grab(q.statement, new RegExp(`(?:sqrt\\{|donne \\$|aire de \\$)${nombre}?[}$]`))[1].replace(/\}$/, '')); let k = 1; while (k * k < Math.round(a * 100)) k++; return k / 10; },
  'Racine carrée placée sur une droite': (q) => { const [, a, b] = label(q).match(/entre (\d+) et (\d+)/).map(Number); return q.options.map((t) => { const v = valeur(t); return v > a && v < b; }); },
  'Le plus grand carré possible': (q, o) => {
    const N = +o.grab(q.statement, /a \$(\d+)\$/)[1]; let k = 0, s = 0; while (s + 2 * k + 1 <= N) { s += 2 * k + 1; k++; } // somme de nombres impairs
    return /en plus/.test(q.statement) ? s + 2 * k + 1 - N : N - s;
  },
  'Un carré partagé en quatre': (q) => {
    const [A, B] = [...label(q).matchAll(/aire (\d+) cm/g)].map((m) => +m[1]), a = racine(A), b = racine(B);
    return /périmètre/.test(q.statement) ? 2 * (a + b + a + b) : /un\*\* rectangle/.test(q.statement) ? racine(A * B) : A + B + 2 * racine(A * B);
  },
  'Ranger des nombres et des racines carrées': (q) => q.options.map((t) => { const v = t.replace(/\$/g, '').split(' < ').map(valeur); return v[0] < v[1] && v[1] < v[2]; }),
  "L'entier le plus proche": (q, o) => Math.round(racine(+o.grab(q.statement, /(?:sqrt\{|aire de \$)(\d+)/)[1])),
  'Diviser avant de prendre la racine carrée': (q, o) => {
    if (/bille/.test(q.statement)) { const h = lu(o.grab(q.statement, new RegExp(`à \\$${nombre}\\$ m du sol`))[1]); let t = 0; while (5 * t * t < h * 100 - 1e-6) t++; return t / 10; }
    const S = lu(o.grab(q.statement, new RegExp(`de \\$${nombre}\\$ m²`))[1]), N = +o.grab(q.statement, /par \$(\d+)\$ dalles/)[1]; let c = 1; while (N * c * c < S * 100 - 1e-6) c++; return c / 10; // côté en dm
  },
  // Pythagore, que l'énoncé n'utilise pas
  'Carré incliné sur un quadrillage': (q) => { const [, a, b] = label(q).match(/mesurent (\d+) et (\d+)/).map(Number), h = Math.hypot(a, b); return Number.isInteger(h) ? h : `√${a * a + b * b}`; },
  'Nombre mystère': (q, o) => {
    const [, A, B] = o.grab(q.statement, /entre \$(\d+)\$ et \$(\d+)\$/).map(Number), u = o.grab(q.statement, /unités est \$(\d)\$/)[1], s = +o.grab(q.statement, /chiffres est \$(\d+)\$/)[1], l = [];
    for (let n = A; n <= B; n++) { const t = String(n); if (t.endsWith(u) && [...t].reduce((x, y) => x + +y, 0) === s && Number.isInteger(racine(n))) l.push(n); }
    return l.length === 1 ? l[0] : NaN;
  },
  'Agrandir un carré': (q, o) => {
    const [, A] = o.grab(q.statement, /aire de \$(\d+)\$/).map(Number), k = +o.grab(q.statement, /\*\*\$(\d+)\$ fois/)[1], c = racine(A), n = racine(A * k);
    return Math.round((/augmente/.test(q.statement) ? n - c : n) * 1e6) / 1e6;
  },
  // on exécute le programme
  'Un programme qui cherche une racine carrée': (q, o) => {
    const N = +o.grab(q.statement, /n × n (?:>|&gt;) (\d+)/)[1], p = +o.grab(q.statement, /ajouter (\d+) à n/)[1], f = o.grab(q.statement, /dire n(?: ([-×]) (\w+))?/);
    let n = 0; do n += p; while (n * n <= N);
    return !f[1] ? n : f[1] === '×' ? n * n : n - f[2];
  }
};
