/**
 * Recalculs indépendants des générateurs d'algèbre linéaire de l'agrégation (js/agregGenAlgebre.js).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur ;
 * elle renvoie la valeur numérique attendue (ou la saisie attendue, en texte).
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

const matrix = (s) => s.match(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/)[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.trim())));
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
/** Racines lues dans « (X - 2)^{3}X(X + 1) » ou « (A - 2I_{5})A » : [[valeur, multiplicité]] */
const factors = (s, v) => [...s.matchAll(new RegExp(`\\(${v} ([+-]) (\\d+)[^)]*\\)(?:\\^\\{(\\d+)\\})?|${v}(?![\\w ])(?:\\^\\{(\\d+)\\})?`, 'g'))]
  .map((m) => (m[1] ? [(m[1] === '+' ? -1 : 1) * m[2], +(m[3] || 1)] : [0, +(m[4] || 1)]));

module.exports = {
  'agreg-02 | Multiplicité et trace'(q) {
    const n = +q.statement.match(/mathcal\{M\}_\{(\d+)\}/)[1];
    const [[a], [b]] = factors(q.statement.match(/telle que \$(.*?) = 0\$/)[1], 'A');
    const tr = +q.statement.match(/operatorname\{tr\}\(A\) = (-?\d+)/)[1];
    for (let k = 0; k <= n; k++) if (k * a + (n - k) * b === tr) return k;
    return NaN;
  },
  'agreg-02 | Dimension du commutant'(q) {
    // dimension du noyau de M -> DM - MD, avec D diagonale : nombre de couples (i, j) tels que d_i = d_j
    const d = factors(q.statement.match(/caractéristique \$(.*?)\$/)[1], 'X').flatMap(([v, m]) => Array(m).fill(v));
    let c = 0;
    d.forEach((x) => d.forEach((y) => { if (x === y) c++; }));
    return c;
  },
  'agreg-02 | Puissance par la décomposition de Dunford'(q) {
    const A = matrix(q.statement), k = +q.statement.match(/A\^\{(\d+)\}/)[1];
    let P = eye(2);
    for (let i = 0; i < k; i++) P = mul(P, A);
    return P[0][1];
  },
  'agreg-02 | Degré du polynôme minimal'(q) {
    const best = {};
    [...q.statement.matchAll(/J_\{(\d+)\}\((-?\d+)\)/g)].forEach((m) => { best[m[2]] = Math.max(best[m[2]] || 0, +m[1]); });
    return Object.values(best).reduce((x, y) => x + y, 0);
  },
  'agreg-02 | Dimension d\'un sous-espace propre et blocs de Jordan'(q) {
    return [...q.statement.matchAll(/J_\{(\d+)\}\((-?\d+)\)/g)].length;
  },
  'agreg-02 | Trace d\'une puissance'(q) {
    // matrice compagnon : trace de sa puissance
    const s = q.statement.match(/chi_A = (.*?)\$/)[1].replace(/\s+/g, '');
    const c = [0, 0, 0, 0];
    [...s.matchAll(/([+-]?)(\d*)(X(?:\^\{?(\d)\}?)?)?/g)].forEach((m) => {
      if (!m[0] || m[0] === '+' || m[0] === '-') return;
      const v = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
      c[m[3] ? +(m[4] || 1) : 0] += v;
    });
    const C = [[0, 0, -c[0]], [1, 0, -c[1]], [0, 1, -c[2]]];
    const k = +q.statement.match(/A\^\{(\d+)\}/)[1];
    let P = eye(3);
    for (let i = 0; i < k; i++) P = mul(P, C);
    return P[0][0] + P[1][1] + P[2][2];
  },
  'agreg-02 | Exponentielle d\'une matrice nilpotente'(q) {
    const N = matrix(q.statement);
    let term = eye(3), S = eye(3);
    for (let k = 1; k <= 12; k++) {
      term = mul(term, N).map((l) => l.map((x) => x / k));
      S = S.map((l, i) => l.map((x, j) => x + term[i][j]));
    }
    return S[0][2];
  },
  'agreg-02 | Classes de similitude des solutions d\'une équation'(q) {
    const n = +q.statement.match(/mathcal\{M\}_\{(\d+)\}/)[1];
    const k = factors(q.statement.match(/vérifiant \$(.*?) = 0\$/)[1], 'A').length;
    const count = (rest, parts) => (parts === 1 ? 1 : Array.from({ length: rest + 1 }, (_, i) => count(rest - i, parts - 1)).reduce((x, y) => x + y, 0));
    return count(n, k);
  }
};
