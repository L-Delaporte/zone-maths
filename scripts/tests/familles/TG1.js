'use strict';
/** TG1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais, rangs, points du cube). */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const frac = (x) => { for (let d = 1; d < 200; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-7) return d / pgcd(n, d) === 1 ? String(n / pgcd(n, d) || 0) : `${n / pgcd(n, d)}/${d / pgcd(n, d)}`; } throw new Error(`pas une fraction simple : ${x}`); };
const trio = (v) => `(${v.map((x) => frac(Math.abs(x) < 1e-9 ? 0 : x)).join(';')})`;
const nombre = (s) => { const m = s.replace(/\s/g, '').match(/^(-?)\\dfrac\{(-?\d+)\}\{(\d+)\}$/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : Number(s); };
/** Fonction de t (ou s) écrite dans une ligne : 3 - 2t, 4t + 1, -t */
const enT = (e, plus = {}) => (t) => e.replace(/−/g, '-').replace(/\s/g, '').match(/[+-]?[^+-]+/g).reduce((s, x) => {
  const sg = x[0] === '-' ? -1 : 1, y = x.replace(/^[+-]/, ''), m = y.match(/^(\d*)\*?([a-z]?)$/);
  if (!m) throw new Error(`terme non lu : ${x}`);
  return s + sg * (m[1] === '' ? 1 : +m[1]) * (m[2] === '' ? 1 : m[2] in plus ? plus[m[2]] : t);
}, 0);
/** Systèmes affichés : chacun devient une fonction t -> [x, y, z] */
const systemes = (s, plus) => [...s.matchAll(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g)].map((m) => { const l = m[1].split('\\\\').map((e) => enT(e.split('=')[1], plus)); return (t) => l.map((h) => h(t)); });
const xyz = (s, n) => s.match(new RegExp(`${n}(?:\\\\left)?\\(([^()]*?)(?:\\\\right)?\\)`))[1].split(';').map((x) => nombre(x.trim()));
const pareil = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9), moins = (a, b) => a.map((x, i) => x - b[i]);
/** Rang d'une famille de vecteurs, par le pivot de Gauss */
const rang = (M) => { const A = M.map((l) => [...l]); let r = 0; for (let c = 0; c < 3; c++) { const p = A.findIndex((l, i) => i >= r && Math.abs(l[c]) > 1e-9); if (p < 0) continue; [A[r], A[p]] = [A[p], A[r]]; for (let i = r + 1; i < A.length; i++) { const k = A[i][c] / A[r][c]; A[i] = A[i].map((x, j) => x - k * A[r][j]); } r++; } return r; };
/** Couples (t ; s) entiers ou demi-entiers où deux droites se rencontrent */
const rencontres = (f, g, n = 15) => { const L = []; for (let t = -n; t <= n; t++) for (let s = -n; s <= n; s++) if (pareil(f(t), g(s))) L.push([t, s]); return L; };
const seul = (L) => { if (L.length !== 1) throw new Error(`${L.length} solutions`); return L[0]; };

const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
/** Sommets du cube nommés dans la description : le premier groupe est en bas, le second au-dessus, dans le même ordre */
const cube = (q) => { const K = label(q).match(/Cube ([A-Z]{8})/)[1], P = {}; K.split('').forEach((k, i) => { P[k] = [[0, 0], [1, 0], [1, 1], [0, 1]][i % 4].concat(i > 3 ? 1 : 0); }); return P; };
const choix = (q, re) => q.options.map((t) => re.test(t));

module.exports = {
  'Position de deux droites dans un cube': (q) => {
    const P = cube(q), [d, e] = [...label(q).matchAll(/\(([A-Z])([A-Z])\)/g)].map((m) => [P[m[1]], P[m[2]]]), u = moins(d[1], d[0]), v = moins(e[1], e[0]);
    return choix(q, rang([u, v]) === 1 ? /parallèles/ : rang([u, v, moins(e[0], d[0])]) === 3 ? /coplanaires/ : /Sécantes/);
  },
  'Image d\'un sommet par une translation': (q) => { const P = cube(q), [, X, Y, Z] = label(q).match(/flèche va de ([A-H]) à ([A-H])\. Le point ([A-H])/); return Object.keys(P).find((k) => pareil(moins(P[k], P[Z]), moins(P[Y], P[X]))); },
  'Vecteur directeur lu sur une représentation paramétrique': (q) => { const [f] = systemes(q.statement); return trio(moins(f(8), f(7))); },
  'Position d\'une droite et d\'une face d\'un cube': (q) => {
    const P = cube(q), [, f, a, b] = label(q).match(/face ([A-Z]{4}) est coloriée et la droite \(([A-Z])([A-Z])\)/), F = f.split('').map((k) => P[k]), c = [0, 1, 2].find((i) => F.every((p) => p[i] === F[0][i])), n = [a, b].filter((k) => P[k][c] === F[0][c]).length;
    return choix(q, [/strictement/, /un seul point/, /incluse/][n]);
  },
  // deux points placés dans un vrai tétraèdre : on lit la différence de leurs coordonnées
  'Décomposer un vecteur dans un tétraèdre': (q) => {
    const B = { A: [0, 0, 0], B: [1, 0, 0], C: [0, 1, 0], D: [0, 0, 1] }, mil = (e) => [0, 1, 2].map((i) => (B[e[0]][i] + B[e[1]][i]) / 2), s = q.statement;
    const J = mil(s.match(/\$J\$ est le milieu de \$\[([A-D]{2})\]/)[1]), m = s.match(/\$I\$ est le milieu de \$\[([A-D]{2})\]/);
    if (m) return trio(moins(J, mil(m[1])));
    const [, , k, e] = s.match(/overrightarrow\{([A-D])I\} = (\\dfrac\{\d+\}\{\d+\})\\overrightarrow\{([A-D]{2})\}/); return trio(moins(J, B[e[0]].map((x, i) => x + nombre(k) * (B[e[1]][i] - x))));
  },
  // deux points de la droite proposée doivent être sur d
  'Deux écritures de la même droite': (q) => { const [f] = systemes(q.statement), u = moins(f(1), f(0)); return q.options.map((t) => { const [g] = systemes(t); return [0, 1].every((s) => rang([u, moins(g(s), f(0))]) === 1) && !pareil(g(0), g(1)); }); },
  'Trois vecteurs d\'un cube : une base ou non ?': (q, o) => { const P = cube(q); return o.multi(q, (t) => rang([...t.matchAll(/\{([A-Z])([A-Z])\}/g)].map((m) => moins(P[m[2]], P[m[1]]))) === 3); },
  'Droites et plans : démêler le vrai du faux': (q, o) => o.multi(q, [[/sans point commun sont toujours/, false], [/parallèles sont toujours contenues/, true], [/à un même plan sont/, false], [/à une même droite sont/, true], [/ont toute une droite/, true], [/avoir un seul point/, false], [/^Trois points/, true], [/^Quatre points/, false], [/à toutes les droites/, false], [/à une droite d'un plan/, true], [/par un troisième plan/, true], [/toute droite de l'un/, false], [/deux à deux forment/, false], [/coplanaires ne forment jamais/, true], [/a deux points distincts/, true], [/a un point dans un plan/, false]]),
  'Deux drones, deux trajectoires': (q) => { const [f, g] = systemes(q.statement), [t, s] = seul(rencontres(f, g, 40)); if (f(0)[2] <= 0 || g(0)[2] <= 0) throw new Error('drone au sol'); return Math.abs(t - s); },
  'Position d\'une droite et d\'un plan par le calcul': (q) => {
    const s = q.statement, A = xyz(s, 'A'), u = xyz(s, 'u\\}'), v = xyz(s, 'v\\}'), [f] = systemes(s), dedans = (t) => rang([u, v, moins(f(t), A)]) === 2, L = [];
    for (let t = -10; t <= 10; t++) if (dedans(t)) L.push(t);
    return choix(q, rang([u, v, moins(f(1), f(0))]) === 3 ? /un seul point/ : L.length === 21 ? /incluse/ : /strictement/);
  },
  'Démonstration de géométrie à reconstituer': (q, o) => {
    const s = q.statement, r = (e) => e;
    if (/pyramide/.test(s)) return o.ordre(q, [/^La base est/, /^Ces deux droites parallèles/, /^Or ces deux plans/, /^Toutes les conditions/, /^Avec cette direction/]);
    if (/tétraèdre/.test(s)) return o.ordre(q, [/^Les deux milieux/, /^En soustrayant/, /^Ce vecteur est donc/, /^De plus/]);
    return o.ordre(q, r([/^Les vecteurs directeurs/, /^Les deux droites ne sont donc pas/, /^Un tel point/, /^Les deux premières de/, /^Pour ces valeurs/, /^Ni parallèles/]));
  },
  // chaque ligne est relue avec les deux systèmes de l'énoncé
  'Trouver l\'erreur : position de deux droites': (q) => {
    const s = q.statement, [f, g] = systemes(s.split('**Ligne 1**')[0]), l = s.split(/\*\*Ligne \d\*\* : /).slice(1).map((x) => x.split('\n')[0]), u = moins(f(1), f(0)), v = moins(g(1), g(0));
    const [t, r] = (() => { const L = []; for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) if (f(a)[0] === g(b)[0] && f(a)[1] === g(b)[1]) L.push([a, b]); return seul(L); })(), commun = f(t)[2] === g(r)[2];
    if (!pareil(xyz(l[0], 'u\\}'), u) || !pareil(xyz(l[0], 'v\\}'), v)) return 1;
    if (!/\$t\$ et \$s\$/.test(l[1])) return 2;
    const m = l[2].match(/t = (-?\d+)\$ et \$s = (-?\d+)/); if (+m[1] !== t || +m[2] !== r) return 3;
    if (/n'est pas vérifiée/.test(l[3]) === commun) return 4;
    if (commun ? !/sécantes/.test(l[4]) : !/non coplanaires/.test(l[4])) return 5;
    throw new Error('aucune ligne fausse');
  },
  // les triangles semblables : l'ombre est à la distance h × d / (h − m) du pied de la lampe
  'Ombre d\'un mât sur le sol': (q) => { const S = xyz(q.statement, 'L'), M = xyz(q.statement, 'M'), k = S[2] / (S[2] - M[2]); if (M[2] >= S[2]) throw new Error('mât trop haut'); return trio([0, 1, 2].map((i) => (i === 2 ? 0 : S[i] + k * (M[i] - S[i])))); },
  'Un rayon laser et un panneau': (q) => {
    const s = q.statement, A = xyz(s, 'A'), u = moins(xyz(s, 'B'), A), v = moins(xyz(s, 'C'), A), S = xyz(s, 'S'), w = xyz(s, 'w\\}'), L = [];
    for (let t = -60; t <= 60; t++) { const M = S.map((x, i) => x + t * w[i]); if (rang([u, v, moins(M, A)]) === 2) L.push([t, M]); }
    const [t, M] = seul(L); if (t <= 0) throw new Error('derrière la source'); return trio(M);
  },
  'Rendre deux droites sécantes': (q) => { const L = []; for (let m = -40; m <= 40; m++) { const [f, g] = systemes(q.statement, { m }); if (rencontres(f, g, 8).length) L.push(m); } return seul(L); },
  // on cherche k par essais : I, J, K et le point essayé doivent être coplanaires
  'Section d\'un cube par un plan': (q) => {
    const s = q.statement, P = cube(q), pt = (e, k) => P[e[0]].map((x, i) => x + k * (P[e[1]][i] - x)), [I, J, K] = 'IJK'.split('').map((N) => { const m = s.match(new RegExp(`\\$${N}\\$ est le point de \\$\\[([A-H]{2})\\].*?= (\\\\dfrac\\{\\d+\\}\\{\\d+\\})`)); return pt(m[1], nombre(m[2])); });
    const e = s.match(/coupe l'arête \$\[([A-H]{2})\]/)[1], L = [];
    for (let d = 2; d <= 10; d++) for (let n = 1; n < d; n++) if (pgcd(n, d) === 1 && rang([moins(J, I), moins(K, I), moins(pt(e, n / d), I)]) === 2) L.push(`${n}/${d}`);
    return seul(L);
  },
  // le programme est exécuté : deux boucles de −5 à 5
  'Que cherche ce programme ?': (q) => { const [f, g] = [...q.statement.matchAll(/return \((.*)\)/g)].map((m) => { const l = m[1].split(',').map((e) => enT(e)); return (t) => l.map((h) => h(t)); }); return `(${seul(rencontres(f, g, 5)).join(';')})`; },
  // H = kG : on cherche k tel que B, C, D et H soient coplanaires, par dichotomie sur le volume
  'Percer une face d\'un tétraèdre': (q) => {
    const g = q.statement.match(/\{AG\} = (.*?)\$/)[1].split('+').map((x) => nombre(x.trim().replace(/\\overrightarrow\{A[BCD]\}$/, '') || '1')), D = ([a, b, c]) => { const [x, y, z] = [[a - 1, b, c], [-1, 1, 0], [-1, 0, 1]]; return x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]); };
    let a = 0, b = 100; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (D(g.map((x) => m * x)) > 0 === D(g.map((x) => b * x)) > 0) b = m; else a = m; }
    return trio(g.map((x) => a * x));
  }
};
