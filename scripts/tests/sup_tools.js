'use strict';
/** Outils communs aux recalculs sup_verify_*.js (test_complements_sup.js) : lecture d'un énoncé, calcul exact, ordre, propositions. */

const grab = (s, re) => { const m = s.match(re); if (!m) throw new Error(`énoncé non lu (${re}) : ${s.slice(0, 160)}`); return m; };
/** Nombre écrit en LaTeX ou en texte : « -3 », « 0{,}25 », « 10\,000 », « \dfrac{3}{4} », « 3/4 » */
const num = (s) => {
  const x = String(s).replace(/\$|\s|\\,|\\!/g, '').replace(/\{,\}/g, '.').replace(',', '.').replace(/\\[dt]?frac\{(-?[\d.]+)\}\{([\d.]+)\}/g, '$1/$2').replace(/^\((.*)\)$/, '$1');
  const m = x.match(/^(-?[\d.]+)(?:\/([\d.]+))?$/);
  if (!m) throw new Error('nombre illisible : ' + s);
  return +m[1] / (m[2] ? +m[2] : 1);
};
/** Toutes les matrices (pmatrix) d'un texte, coefficients numériques */
const matrices = (s) => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map(num)));
const produit = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));

/** Rang d'une matrice à coefficients entiers, par mineurs sans division */
const rang = (rows) => {
  const M = rows.map((l) => l.slice()); let rk = 0;
  for (let c = 0; c < M[0].length && rk < M.length; c++) {
    const p = M.findIndex((l, i) => i >= rk && l[c] !== 0);
    if (p < 0) continue;
    [M[rk], M[p]] = [M[p], M[rk]];
    for (let i = rk + 1; i < M.length; i++) { const f = M[i][c], g = M[rk][c]; M[i] = M[i].map((x, j) => x * g - f * M[rk][j]); }
    rk++;
  }
  return rk;
};
const det = (M) => (M.length === 1 ? M[0][0] : M[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map((l) => l.filter((_, k) => k !== j))), 0));

/** Propositions « **A.** texte » d'un énoncé : [[lettre, texte], …] */
const propositions = (q) => {
  const list = [...q.statement.matchAll(/\*\*([A-F])\.\*\* ([\s\S]*?)(?=\n\n\*\*[A-F]\.\*\* |\n\n(?:Les points au début|\*\*(?:Quel|Dans quel)))/g)].map((m) => [m[1], m[2].trim()]);
  if (list.length < 3) throw new Error('propositions non lues');
  return list;
};
/** « Remettre dans l'ordre » : une expression par étape, dans le bon ordre ; chacune doit reconnaître une seule proposition */
const ordre = (q, etapes) => {
  const list = propositions(q);
  if (list.length !== etapes.length) throw new Error(`${list.length} étapes affichées, ${etapes.length} attendues`);
  return etapes.map((re) => { const hit = list.filter(([, t]) => re.test(t)); if (hit.length !== 1) throw new Error(`étape ${re} reconnue ${hit.length} fois`); return hit[0][0]; }).join('');
};
/** Plusieurs bonnes réponses : juge = fonction (texte) => booléen, ou liste [[expression, valeur], …] */
const multi = (q, juge) => propositions(q).filter(([, t]) => {
  if (typeof juge === 'function') return juge(t);
  const hit = juge.filter(([re]) => re.test(t));
  if (hit.length !== 1) throw new Error(`proposition reconnue ${hit.length} fois : ${t.slice(0, 80)}`);
  return hit[0][1];
}).map(([l]) => l).join('');

/** Intégrale numérique (Simpson, n pair) */
const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };

module.exports = { grab, num, matrices, produit, pgcd, rang, det, propositions, ordre, multi, simpson };
