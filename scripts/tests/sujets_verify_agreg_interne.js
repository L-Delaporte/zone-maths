#!/usr/bin/env node
/**
 * Recalcul indépendant des sujets d'agrégation interne (js/data/sujets/agreg_interne.js) : node scripts/tests/sujets_verify_agreg_interne.js
 * Sujet 1 : matrices construites coefficient par coefficient, polygones tirés au hasard, énumération exhaustive du jeu des différences.
 * Sujet 2 : m(x) recalculée par intégration numérique de l'équation (E) et par la formule d'inclusion-exclusion, simulation, intégrales numériques.
 * Le programme Python du corrigé est exécuté si python est disponible. Code de sortie 0 si vert.
 */
'use strict';
const { spawnSync } = require('child_process');
const { loadSujets } = require('../sujets_pages.js');

let controles = 0;
const defauts = [];
const vrai = (nom, ok) => { controles++; if (!ok) defauts.push(nom); };
const proche = (nom, a, b, tol = 1e-9) => vrai(`${nom} : ${a} au lieu de ${b}`, Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)));

const sujets = Object.fromEntries(loadSujets().filter((s) => /^agreg-interne/.test(s.id)).map((s) => [s.id, s]));
const { 'agreg-interne-1': S1, 'agreg-interne-2': S2 } = sujets;
if (!S1 || !S2) { console.error('sujet absent'); process.exit(1); }
const ecrit = (s, partie, ...textes) => { const p = s.parties[partie]; for (const t of textes) vrai(`${s.id}, partie ${partie + 1} : « ${t} » introuvable`, (p.enonce + p.corrige).includes(t)); };

// Générateur pseudo-aléatoire à graine fixe
let graine = 20270127;
const alea = () => { graine = (graine + 0x6D2B79F5) | 0; let t = Math.imul(graine ^ (graine >>> 15), 1 | graine); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const entier = (a, b) => a + Math.floor(alea() * (b - a + 1));

// ================================================================= forme : barème, durées, numérotation
for (const s of [S1, S2]) {
  let min = 0, der = 0;
  for (const p of s.parties) {
    let pts = 0;
    const couvertes = [];
    for (const b of p.bareme) {
      const m = b.match(/^Questions? (\d+)(?: à (\d+))? : (\d+(?:,\d+)?) points?( chacune)?/);
      vrai(`${s.id}, ${p.titre} : barème illisible « ${b} »`, !!m);
      if (!m) continue;
      const de = +m[1], a = +(m[2] || m[1]);
      for (let k = de; k <= a; k++) couvertes.push(k);
      pts += +m[3].replace(',', '.') * (m[4] ? a - de + 1 : 1);
      const detail = [...b.replace(/^[^:]*:[^(]*/, '').matchAll(/: (\d+(?:,\d+)?)|(\d+(?:,\d+)?) pour/g)].map((x) => +(x[1] || x[2]).replace(',', '.'));
      if (/\(/.test(b) && detail.length) proche(`${s.id}, question ${de} : détail du barème`, detail.reduce((x, y) => x + y, 0), +m[3].replace(',', '.'));
    }
    proche(`${s.id}, ${p.titre} : total du barème`, pts, p.points);
    const nums = [...new Set([...p.enonce.matchAll(/^\*\*(\d+)\./gm)].map((m) => +m[1]))];
    vrai(`${s.id}, ${p.titre} : questions ${nums} et barème ${couvertes}`, nums.join() === couvertes.join() && nums[0] === der + 1);
    der = nums[nums.length - 1];
    const sous = (t) => { let n = 0; const L = []; for (const l of t.replace(/```[\s\S]*?```/g, '').split('\n')) { const m = l.match(/^\*\*(\d+)\.(?: ([a-e])\))?\*\*/); if (!m) continue; n = +m[1]; L.push(n + (m[2] || '')); } return L.filter((x, i) => !(L[i + 1] || '').startsWith(x + 'a')).join(' '); };
    vrai(`${s.id}, ${p.titre} : sous-questions\n   énoncé  ${sous(p.enonce)}\n   corrigé ${sous(p.corrige)}`, sous(p.enonce) === sous(p.corrige));
    const d = p.duree.match(/^(?:(\d+) h ?)?(?:(\d+)(?: min)?)?$/);
    min += d ? 60 * (+d[1] || 0) + (+d[2] || 0) : NaN;
  }
  proche(`${s.id} : durées`, min, 360);
  vrai(`${s.id} : entre 30 et 45 questions (${der})`, der >= 30 && der <= 45);
  vrai(`${s.id} : 6 h, sans calculatrice, 20 points`, s.duree === '6 h' && s.calculatrice === false && s.points === 20);
  // Aucun chapitre réservé à l'externe n'est conseillé
  for (const c of [...s.chapitres, ...s.parties.flatMap((p) => p.chapitres)]) vrai(`${s.id} : chapitre externe ${c}`, !/^agreg-(07|18|23|24|25)$/.test(c));
}

// ================================================================= outils : complexes et matrices
const C = (a, b = 0) => [a, b];
const add = (x, y) => [x[0] + y[0], x[1] + y[1]], sub = (x, y) => [x[0] - y[0], x[1] - y[1]];
const mul = (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const mod = (x) => Math.hypot(x[0], x[1]), conj = (x) => [x[0], -x[1]];
const div = (x, y) => { const d = y[0] ** 2 + y[1] ** 2, n = mul(x, conj(y)); return [n[0] / d, n[1] / d]; };
const expi = (t) => [Math.cos(t), Math.sin(t)];
const egalC = (nom, x, y, tol = 1e-8) => vrai(`${nom} : ${x} au lieu de ${y}`, mod(sub(x, y)) <= tol * Math.max(1, mod(y)));
const w = (n, j) => expi(2 * Math.PI * (((j % n) + n) % n) / n);
const hasardC = () => [4 * alea() - 2, 4 * alea() - 2];
const polygone = (n) => Array.from({ length: n }, hasardC);
const chapeau = (z, j) => { const n = z.length; let s = C(0); z.forEach((zk, k) => { s = add(s, mul(w(n, -j * k), zk)); }); return [s[0] / n, s[1] / n]; };
const norme = (z) => Math.sqrt(z.reduce((s, x) => s + x[0] ** 2 + x[1] ** 2, 0));
const matC = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => add(s, mul(x, B[k][j])), C(0))));
const det = (M) => { const A = M.map((l) => l.map((x) => x.slice())); let d = C(1); const n = A.length; for (let c = 0; c < n; c++) { let p = c; for (let i = c; i < n; i++) if (mod(A[i][c]) > mod(A[p][c])) p = i; if (mod(A[p][c]) < 1e-12) return C(0); if (p !== c) { [A[p], A[c]] = [A[c], A[p]]; d = mul(d, C(-1)); } d = mul(d, A[c][c]); for (let i = c + 1; i < n; i++) { const q = div(A[i][c], A[c][c]); for (let j = c; j < n; j++) A[i][j] = sub(A[i][j], mul(q, A[c][j])); } } return d; };
/** Matrice circulante écrite directement : coefficient a_(j-i mod n) en ligne i, colonne j. */
const circ = (a) => a.map((_, i) => a.map((__, j) => a[(((j - i) % a.length) + a.length) % a.length]));

// ================================================================= sujet 1, préliminaires
{
  const fact = (n) => { let r = 1n; for (let k = 2n; k <= BigInt(n); k++) r *= k; return r; };
  for (const p of [2, 3, 5, 7, 11, 13]) for (let k = 1; k < p; k++) vrai(`p | C(p,k) ${p} ${k}`, (fact(p) / fact(k) / fact(p - k)) % BigInt(p) === 0n);
  for (let n = 2; n <= 12; n++) for (let j = -n; j <= 2 * n; j++) { let s = C(0); for (let k = 0; k < n; k++) s = add(s, w(n, j * k)); egalC(`somme de racines n=${n} j=${j}`, s, C(j % n === 0 ? n : 0)); }
  // Contre-exemple 1 : A et B ont leurs valeurs propres distinctes, (A + B)² = 0 et A + B ≠ 0
  const A = [[0, 1], [0, 1]], B = [[0, 0], [0, -1]], T = A.map((l, i) => l.map((x, j) => x + B[i][j]));
  vrai('contre-exemple 1', T[0][0] === 0 && T[0][1] === 1 && T[1][0] === 0 && T[1][1] === 0 && A[0][0] !== A[1][1] && B[0][0] !== B[1][1]);
  // Projecteurs de Lagrange sur une matrice diagonalisable tirée au hasard
  const lam = [1, -2, 3], Pm = [[1, 2, 0], [0, 1, 1], [1, 0, 1]].map((l) => l.map((x) => C(x)));
  const inv3 = (() => { const d = det(Pm), R = []; for (let i = 0; i < 3; i++) { R.push([]); for (let j = 0; j < 3; j++) { const m = Pm.filter((_, a) => a !== j).map((l) => l.filter((_, b) => b !== i)); R[i].push(div(mul(C((-1) ** (i + j)), det(m)), d)); } } return R; })();
  const D = (v) => v.map((x, i) => v.map((_, j) => (i === j ? C(x) : C(0))));
  const U = matC(matC(Pm, D(lam)), inv3);
  for (let i = 0; i < 3; i++) {
    let L = D([1, 1, 1]);
    for (let j = 0; j < 3; j++) if (j !== i) L = matC(L, U.map((l, a) => l.map((x, b) => { const y = a === b ? sub(x, C(lam[j])) : x; return [y[0] / (lam[i] - lam[j]), y[1] / (lam[i] - lam[j])]; })));
    const att = matC(matC(Pm, D([0, 1, 2].map((k) => +(k === i)))), inv3);
    L.forEach((l, a) => l.forEach((x, b) => egalC(`projecteur L_${i}`, x, att[a][b])));
  }
}
// ================================================================= sujet 1, partie I
{
  // 8 a : la matrice 4 × 4 affichée est bien circ(a0, a1, a2, a3)
  ecrit(S1, 1, 'a_0 & a_1 & a_2 & a_3 \\\\ a_3 & a_0 & a_1 & a_2 \\\\ a_2 & a_3 & a_0 & a_1 \\\\ a_1 & a_2 & a_3 & a_0', '0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0');
  vrai('circ(0,1,2,3)', JSON.stringify(circ([0, 1, 2, 3])) === '[[0,1,2,3],[3,0,1,2],[2,3,0,1],[1,2,3,0]]');
  for (let n = 2; n <= 7; n++) {
    const a = polygone(n), M = circ(a);
    let prod = C(1);
    for (let j = 0; j < n; j++) {
      const P = a.reduce((s, c, k) => add(s, mul(c, w(n, j * k))), C(0)); prod = mul(prod, P);
      M.forEach((l, i) => egalC(`vecteur propre n=${n} j=${j}`, l.reduce((s, x, k) => add(s, mul(x, w(n, j * k))), C(0)), mul(P, w(n, j * i))));
    }
    egalC(`déterminant circulant n=${n}`, det(M), prod);
    const x = 1.7, y = -0.6; egalC(`13 b n=${n}`, det(circ(a.map((_, k) => C(k ? y : x)))), C((x - y) ** (n - 1) * (x + (n - 1) * y)));
  }
  for (let t = 0; t < 50; t++) { const [a, b, c] = polygone(3), j = w(3, 1), j2 = w(3, 2); const cube = (z) => mul(z, mul(z, z));
    egalC('13 a', sub(add(add(cube(a), cube(b)), cube(c)), mul(C(3), mul(a, mul(b, c)))), mul(add(add(a, b), c), mul(add(a, add(mul(j, b), mul(j2, c))), add(a, add(mul(j2, b), mul(j, c)))))); }
  // 14 : congruence, déterminants entiers exacts (Bareiss)
  const detE = (M) => { const A = M.map((l) => l.map(BigInt)); let s = 1n, prev = 1n; const n = A.length; for (let k = 0; k < n - 1; k++) { if (A[k][k] === 0n) { const p = A.findIndex((l, i) => i > k && l[k] !== 0n); if (p < 0) return 0n; [A[k], A[p]] = [A[p], A[k]]; s = -s; } for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev; prev = A[k][k]; } return s * A[n - 1][n - 1]; };
  for (const p of [2, 3, 5, 7, 11]) for (let t = 0; t < 60; t++) { const a = Array.from({ length: p }, () => entier(-9, 9)); vrai(`14 : p=${p} a=${a}`, (detE(circ(a)) - BigInt(a.reduce((x, y) => x + y, 0))) % BigInt(p) === 0n); }
  vrai('14 : exemple (1,2,3)', detE(circ([1, 2, 3])) === 18n); ecrit(S1, 1, '36 - 18 = 18');
  // 11 : P(S) inversible ssi P premier avec X^n - 1 ssi aucune racine n-ième n'annule P ; exemples P = X - ω^j et P = X - 2
  for (let n = 3; n <= 6; n++) { vrai(`11 non inversible n=${n}`, mod(det(circ(Array.from({ length: n }, (_, k) => (k === 0 ? mul(C(-1), w(n, 2)) : C(+(k === 1))))))) < 1e-9); vrai(`11 inversible n=${n}`, mod(det(circ(Array.from({ length: n }, (_, k) => C(k === 0 ? -2 : +(k === 1)))))) > 0.5); }
}
// ================================================================= sujet 1, partie II
for (let n = 3; n <= 9; n++) for (let t = 0; t < 20; t++) {
  const z = polygone(n), h = z.map((_, j) => chapeau(z, j));
  z.forEach((zk, k) => egalC(`15 a n=${n}`, h.reduce((s, c, j) => add(s, mul(c, w(n, j * k))), C(0)), zk));
  proche(`15 a norme n=${n}`, norme(z) ** 2, n * h.reduce((s, c) => s + mod(c) ** 2, 0));
  const [al, be, ga] = polygone(3), im = z.map((_, k) => add(ga, add(mul(al, w(n, k)), mul(be, conj(w(n, k))))));
  for (let j = 2; j <= n - 2; j++) vrai(`18 c n=${n}`, mod(chapeau(im, j)) < 1e-9);
  egalC('18 c α', chapeau(im, 1), al); egalC('18 c β', chapeau(im, n - 1), be); egalC('18 c γ', chapeau(im, 0), ga);
  // 18 b : α et β à partir de ℓ(1) et ℓ(i)
  const l1 = hasardC(), li = hasardC(), I = C(0, 1), a2 = div(sub(l1, mul(I, li)), C(2)), b2 = div(add(l1, mul(I, li)), C(2)), v = hasardC();
  egalC('18 b', add(mul(a2, v), mul(b2, conj(v))), add(mul(C(v[0]), l1), mul(C(v[1]), li)));
}
{ const z = polygone(4); egalC('17', chapeau(z, 2), div(sub(add(z[0], z[2]), add(z[1], z[3])), C(4))); }
// ================================================================= sujet 1, partie III
const milieux = (z) => z.map((p, k) => div(add(p, z[(k + 1) % z.length]), C(2)));
for (let n = 3; n <= 10; n++) for (let t = 0; t < 20; t++) {
  const z = polygone(n), g = chapeau(z, 0), rho = Math.cos(Math.PI / n), z0 = z.map((p) => sub(p, g)), W = milieux(z);
  for (let j = 0; j < n; j++) egalC(`19 a n=${n}`, chapeau(W, j), mul(mul(C(Math.cos(Math.PI * j / n)), expi(Math.PI * j / n)), chapeau(z, j)));
  const alt = W.reduce((s, p, k) => add(s, mul(C((-1) ** k), p)), C(0));
  egalC(`19 c, d n=${n}`, alt, n % 2 ? z[0] : C(0));
  let y = z; const a1 = chapeau(z, 1), an = chapeau(z, n - 1);
  const phiA = Math.atan2(a1[1], a1[0]), phiB = Math.atan2(an[1], an[0]), rr = mod(a1), ss = mod(an), q = n >= 4 ? Math.cos(2 * Math.PI / n) / rho : 0;
  if (n >= 4) { vrai(`21 a n=${n}`, q >= -1e-15 && q < 1); for (let j = 2; j <= n - 2; j++) vrai(`21 a μ_j n=${n}`, Math.abs(Math.cos(Math.PI * j / n)) <= q * rho + 1e-12); }
  let avant2 = null, avant = null;
  for (let m = 0; m <= 30; m++) {
    vrai(`20 n=${n} m=${m}`, norme(y.map((p) => sub(p, g))) <= rho ** m * norme(z0) * (1 + 1e-9) + 1e-12);
    const u = z.map((_, k) => add(mul(a1, expi(Math.PI * m / n + 2 * Math.PI * k / n)), mul(an, expi(-Math.PI * m / n - 2 * Math.PI * k / n))));
    if (m >= 1) vrai(`21 b n=${n} m=${m}`, norme(y.map((p, k) => sub(div(sub(p, g), C(rho ** m)), u[k]))) <= q ** m * norme(z) + 1e-6);
    if (n >= 4) u.forEach((p) => { const c = mul(p, expi(-(phiA + phiB) / 2)); proche(`21 c n=${n}`, (c[0] / (rr + ss)) ** 2 + (c[1] / (rr - ss)) ** 2, 1, 1e-6); });
    if (avant2) u.forEach((p, k) => egalC(`21 d n=${n}`, p, avant2[(k + 1) % n]));
    avant2 = avant; avant = u; y = milieux(y);
  }
}
// ================================================================= sujet 1, partie IV
const constr = (z, j) => { const n = z.length; return z.map((p, k) => div(sub(z[(k + 1) % n], mul(w(n, j), p)), sub(C(1), w(n, j)))); };
for (let n = 3; n <= 9; n++) for (let t = 0; t < 20; t++) {
  const z = polygone(n);
  for (let j = 1; j < n; j++) {
    const W = constr(z, j);
    W.forEach((c, k) => egalC(`22 a n=${n} j=${j}`, add(c, mul(w(n, j), sub(z[k], c))), z[(k + 1) % n]));
    if (n === 2 * j) W.forEach((c, k) => egalC('22 b milieu', c, milieux(z)[k]));
    for (let l = 0; l < n; l++) egalC(`23 n=${n} j=${j} l=${l}`, chapeau(W, l), mul(div(sub(w(n, l), w(n, j)), sub(C(1), w(n, j))), chapeau(z, l)));
  }
  const ordre = Array.from({ length: n - 2 }, (_, k) => k + 2).sort(() => alea() - 0.5);
  const fin = ordre.reduce((x, j) => constr(x, j), z), c = mul(C(-1), mul(w(n, -1), chapeau(z, 1)));
  fin.forEach((p, k) => egalC(`24 n=${n}`, p, add(chapeau(z, 0), mul(c, w(n, k))), 1e-7));
  proche(`24 c rayon n=${n}`, mod(sub(fin[0], chapeau(z, 0))), mod(chapeau(z, 1)), 1e-7);
}
{ // 25 : triangle direct, centres extérieurs ; 26 : carrés extérieurs d'un quadrilatère convexe direct
  const A = [C(0), C(4), C(1, 3)], W = constr(A, 2), G = chapeau(A, 0);
  const cote = (p, q, c) => (q[0] - p[0]) * (c[1] - p[1]) - (q[1] - p[1]) * (c[0] - p[0]); // > 0 : à gauche
  W.forEach((c, k) => { vrai('25 : extérieur', cote(A[k], A[(k + 1) % 3], c) < 0); proche('25 : centre du triangle équilatéral', mod(sub(c, A[k])), mod(sub(A[(k + 1) % 3], A[k])) / Math.sqrt(3)); });
  const L = W.map((c, k) => mod(sub(W[(k + 1) % 3], c))); proche('25 équilatéral', L[0], L[1]); proche('25 équilatéral', L[1], L[2]); egalC('25 centre', chapeau(W, 0), G);
  const q0 = [C(0), C(3.2, -0.6), C(4, 2.2), C(1, 3)], wq = constr(q0, 3);
  wq.forEach((c, k) => { vrai('26 : extérieur', cote(q0[k], q0[(k + 1) % 4], c) < 0); proche('26 : centre du carré', mod(sub(c, q0[k])), mod(sub(q0[(k + 1) % 4], q0[k])) / Math.SQRT2); });
  for (let t = 0; t < 50; t++) { const v = constr(t ? polygone(4) : q0, 3); egalC('26', sub(v[3], v[1]), mul(C(0, 1), sub(v[2], v[0]))); }
}
// ================================================================= sujet 1, partie V
{
  const Df = (x) => x.map((a, k) => Math.abs(x[(k + 1) % x.length] - a)), nul = (x) => x.every((a) => a === 0);
  // 27 : suites écrites dans le corrigé
  let x = [0, 1, 3, 7], n7 = 0; const suite = [x.join(', ')]; while (!nul(x)) { x = Df(x); n7++; suite.push(x.join(', ')); }
  vrai(`27 a : ${n7} étapes`, n7 === 7); suite.forEach((s) => ecrit(S1, 5, `(${s})`)); ecrit(S1, 5, 'en $7$ étapes', 'au plus $12$ étapes');
  let y = [0, 0, 1]; const s3 = [y.join(', ')]; for (let i = 0; i < 4; i++) { y = Df(y); s3.push(y.join(', ')); } ecrit(S1, 5, s3.map((s) => `(${s})`).join(' \\to ')); vrai('27 b période 3', s3[4] === s3[1]);
  // 28, 29 : bornes, réduction modulo 2, arrêt en au plus ns étapes
  for (const n of [2, 4, 8, 16]) for (let t = 0; t < 300; t++) {
    let v = Array.from({ length: n }, () => entier(0, [1, 5, 63, 100000][t % 4])); const M = Math.max(...v); let s = 0; while (2 ** s <= M) s++;
    for (let k = 1; k <= n * s; k++) { const u = Df(v); vrai('28', Math.max(...u) <= Math.max(...v)); vrai('29 a', u.every((a, i) => (a - v[i] - v[(i + 1) % n]) % 2 === 0)); v = u; if (k % n === 0) vrai(`29 c n=${n}`, v.every((a) => a % 2 ** (k / n) === 0)); }
    vrai(`29 d n=${n}`, nul(v));
  }
  // Exhaustif : n = 4, entiers de 0 à 9
  for (let c = 0; c < 10000; c++) { let v = String(c).padStart(4, '0').split('').map(Number); for (let k = 0; k < 16; k++) v = Df(v); vrai(`arrêt ${c}`, nul(v)); }
  // 30 : pour n non puissance de 2, e ne s'annule jamais (on suit la suite jusqu'à une répétition) ; pour n = 2^r, elle s'annule
  const periode = (v) => { const vu = new Map(); let i = 0; while (!vu.has(v.join())) { vu.set(v.join(), i++); v = Df(v); } return { t: i - vu.get(v.join()), nul: nul(v) }; };
  for (let n = 2; n <= 16; n++) { const e = Array(n).fill(0); e[n - 1] = 1; const p = periode(e), puiss = (n & (n - 1)) === 0; vrai(`30 c n=${n}`, p.nul === puiss); }
  // 30 a : Q divise X^n - 1 dans F_2[X] (division euclidienne sur des masques binaires)
  const reste = (a, b) => { const deg = (z) => 31 - Math.clz32(z); while (a && deg(a) >= deg(b)) a ^= b << (deg(a) - deg(b)); return a; };
  for (let n = 3; n <= 24; n++) { let m = n; while (m % 2 === 0) m /= 2; if (m === 1) continue; const Q = 2 ** m - 1; vrai(`30 a n=${n}`, reste((2 ** n) | 1, Q) === 0 && reste(Q, 3) === 1); }
  // 31 : D^(2^s) = D sur {0,1}^n, périodes exhaustives ; n = 7 et e : période 7
  for (const n of [3, 5, 7, 9, 11, 13]) {
    let s = 1, p = 2 % n; while (p !== 1) { p = (2 * p) % n; s++; }
    for (let c = 0; c < 2 ** n; c += n > 9 ? 13 : 1) { const v = Array.from({ length: n }, (_, k) => (c >> k) & 1); const d = Df(v); vrai(`31 a n=${n}`, (2 ** s - 1) % periode(d).t === 0); }
  }
  vrai('31 b', periode([0, 0, 0, 0, 0, 0, 1]).t === 7 && periode(Df([0, 0, 0, 0, 0, 0, 1])).t === 7);
  // (1, ..., 1) s'annule en une étape (conseils)
  vrai('conseil partie V', nul(Df([1, 1, 1])));
}

// ================================================================= sujet 2 : outils
const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
const e = Math.E;
/** Grille : F_k et m obtenues par la seule relation intégrale (sommes cumulées de Simpson composées, pas h = 1/200, noeuds milieux inclus). */
const PAS = 400, X = 12, NB = PAS * X;
/** Formule fermée classique F_k(x) = (1/k!) Σ (-1)^j C(k,j) (x-j)_+^k, en BigInt pour éviter les annulations : x = a / PAS. */
const Fk = (k, a) => {
  if (k === 0) return a >= 0 ? 1 : 0; if (a <= 0) return 0; if (a >= k * PAS) return 1;
  let s = 0n, c = 1n; const K = BigInt(k);
  for (let j = 0; j <= k && a - j * PAS > 0; j++) { const t = c * BigInt(a - j * PAS) ** K; s += j % 2 ? -t : t; c = c * BigInt(k - j) / BigInt(j + 1); }
  let d = BigInt(PAS) ** K; for (let i = 2n; i <= K; i++) d *= i;
  return Number(s * 10n ** 18n / d) / 1e18;
};
const mGrille = (a) => { let s = 0; for (let k = 0; k <= 80; k++) s += Fk(k, a); return s; };
/** Formule de la question 18, en arithmétique flottante (fiable pour x ≤ 8). */
const mForm = (x) => { let s = 0, f = 1; for (let j = 0; j <= Math.floor(x); j++) { if (j) f *= j; s += (-1) ** j * (j ? (x - j) ** j : 1) / f * Math.exp(x - j); } return s; };

// ================================================================= sujet 2, préliminaires
{
  // 2 : majoration n u_2n <= somme ; 3 : loi du couple de Bernoulli non corrélé
  for (let t = 0; t < 50; t++) { const p = alea(), q = alea(); proche('3', 1 - p - q + p * q, (1 - p) * (1 - q)); proche('3', p - p * q, p * (1 - q)); }
  // 5 a : identité exacte pour une loi au hasard, G(k) = k, k² et une fonction croissante quelconque
  for (const G of [(k) => k, (k) => k * k, (k) => Math.sqrt(k) + (k > 3 ? 2 : 0)]) for (let t = 0; t < 20; t++) {
    const pr = Array.from({ length: 12 }, alea), tot = pr.reduce((a, b) => a + b, 0), P = pr.map((x) => x / tot), Q = (k) => P.slice(k + 1).reduce((a, b) => a + b, 0);
    for (let K = 1; K < 12; K++) { let g = 0, d = 0; for (let k = 0; k <= K; k++) g += G(k) * P[k]; for (let k = 0; k < K; k++) d += (G(k + 1) - G(k)) * Q(k); proche('5 a', g, d - G(K) * Q(K)); }
  }
  // 7 : dérivées de F et J pour une fonction continue quelconque
  const g = (t) => Math.sin(3 * t) + t * t + Math.abs(t - 2), F = (x) => simpson(g, x - 1, x), J = (x) => simpson((t) => (t - x + 1) * g(t), x - 1, x);
  for (const x of [0.3, 1.4, 1.9, 3.7, 5]) { const h = 1e-4; proche(`7 F' en ${x}`, (F(x + h) - F(x - h)) / (2 * h), g(x) - g(x - 1), 1e-3); proche(`7 J' en ${x}`, (J(x + h) - J(x - h)) / (2 * h), g(x) - F(x), 1e-3); }
}
// ================================================================= sujet 2, partie I
{
  let f = 1; for (let k = 1; k <= 12; k++) { f *= k; for (const a of [40, 133, 250, PAS]) proche(`10 b k=${k}`, Fk(k, a), (a / PAS) ** k / f, 1e-10); }
  // 10 a : F_{k+1}(x) = ∫ F_k sur [x-1 ; x]
  for (let k = 1; k <= 8; k++) for (const a of [200, 600, 1000, 1500, 2200]) { let s = 0; for (let i = 0; i <= PAS; i++) s += Fk(k, a - PAS + i) * (i === 0 || i === PAS ? 1 : i % 2 ? 4 : 2); proche(`10 a k=${k} a=${a}`, s / PAS / 3, Fk(k + 1, a), 1e-5); }
  let E1 = 0, E2 = 0, tot = 0, fk = 1; for (let k = 1; k <= 30; k++) { fk *= k; const p = (k - 1) / fk; tot += p; E1 += k * p; E2 += k * k * p; }
  proche('11 a loi', tot, 1); proche('11 b espérance', E1, e); proche('11 b variance', E2 - E1 ** 2, 3 * e - e * e);
  proche('13 a', 3 * 2.718 - 2.718 ** 2, 8.154 - 7.387524); vrai('13 a majorant', 3 * 2.718 - 2.718 ** 2 < 0.77 && 3 * e - e * e < 0.77);
  proche('13 a taille', 0.77 / 0.01 ** 2 / 0.05, 154000); vrai('13 b taille', Math.abs(1.96 ** 2 * 7700 - 29600) < 50 && 154000 / 29600 > 5 && 154000 / 29600 < 5.3);
  // Simulation
  const N = 400000; let s = 0; for (let i = 0; i < N; i++) { let c = 0, k = 0; while (c <= 1) { c += alea(); k++; } s += k; } vrai(`simulation de e : ${s / N}`, Math.abs(s / N - e) < 0.007);
}
// ================================================================= sujet 2, partie II
{
  for (let k = 0; k <= 20; k++) { let f = 1; for (let i = 2; i <= k; i++) f *= i; for (let a = 0; a <= NB; a += 97) vrai(`14 a k=${k}`, Fk(k, a) <= (a / PAS) ** k / f + 1e-12); }
  for (let a = 0; a <= 8 * PAS; a += 57) proche(`18 a x=${a / PAS}`, mForm(a / PAS), mGrille(a), 1e-8);
  // 15 b : (E), intégrale de m par Simpson sur des morceaux qui évitent les points anguleux
  for (const a of [120, 400, 500, 900, 1300, 2000, 2700]) { const x = a / PAS, c = Math.floor(x); let I = 0; if (x - 1 < 0) I = simpson(mForm, 0, x); else I = simpson((t) => mForm(Math.min(t, c - 1e-13)), x - 1, c) + (x > c ? simpson(mForm, c, x) : 0); proche(`(E) x=${x}`, 1 + I, mForm(x), 1e-6); }
  // 16 b : dérivées à gauche et à droite en 1 ; (E') ailleurs
  const h = 1e-6; proche("16 b gauche", (mForm(1 - 1e-12) - mForm(1 - h)) / h, e, 1e-4); proche('16 b droite', (mForm(1 + h) - mForm(1)) / h, e - 1, 1e-4);
  for (const x of [1.3, 1.8, 2.5, 3.6, 5.2]) proche(`(E') x=${x}`, (mForm(x + h) - mForm(x - h)) / (2 * h), mForm(x) - mForm(x - 1), 1e-4);
  for (const x of [1, 1.25, 1.7, 2]) proche(`17 x=${x}`, mGrille(Math.round(x * PAS)), Math.exp(x) - (x - 1) * Math.exp(x - 1), 1e-9);
  proche('m(3)', mGrille(3 * PAS), e ** 3 - 2 * e ** 2 + e / 2, 1e-9); proche('m(4)', mGrille(4 * PAS), e ** 4 - 3 * e ** 3 + 2 * e ** 2 - e / 6, 1e-9);
  [2.71828, 4.67077, 6.66657, 8.66660].forEach((v, i) => vrai(`valeur approchée m(${i + 1})`, Math.abs(mGrille((i + 1) * PAS) - v) < 6e-6)); ecrit(S2, 2, '2{,}718\\,28', '4{,}670\\,77', '6{,}666\\,57', '8{,}666\\,60');
  [0.718, 0.6708, 0.66657, 0.66660].forEach((v, i) => vrai(`m(${i + 1}) - 2x`, Math.abs(mGrille((i + 1) * PAS) - 2 * (i + 1) - v) < 4e-4));
}
// ================================================================= sujet 2, partie III
const hG = []; for (let a = 0; a <= NB; a++) hG.push(mGrille(a) - 2 * a / PAS - 2 / 3);
const integ = (phi, a, b) => { // Simpson sur la grille, morceaux entre entiers (h n'est pas dérivable en 1)
  let s = 0; for (let i = a; i < b;) { const fin = Math.min(b, (Math.floor(i / PAS) + 1) * PAS); let n = fin - i; if (n % 2) { s += (phi(i) + phi(i + 1)) / 2 / PAS; i++; n--; } for (let k = i; k < fin; k += 2) s += (phi(k) + 4 * phi(k + 1) + phi(k + 2)) / 3 / PAS; i = fin; } return s; };
{
  for (let a = PAS; a <= 8 * PAS; a += 130) {
    const x = a / PAS;
    proche(`19 x=${x}`, integ((i) => hG[i] + 2 / 3, a - PAS, a), hG[a] + 2 / 3, 1e-5);
    proche(`20 x=${x}`, integ((i) => (i / PAS - x + 1) * (hG[i] + 2 / 3), a - PAS, a), 1 / 3, 1e-5);
    vrai(`21 a x=${x}`, Math.abs(integ((i) => (i / PAS - x + 1) * hG[i], a - PAS, a)) < 1e-5);
    let mx = 0; for (let i = a - PAS; i <= a; i++) mx = Math.max(mx, Math.abs(hG[i])); vrai(`21 b x=${x}`, Math.abs(hG[a]) <= mx / 2 + 1e-12);
  }
  const H = (k) => { let mx = 0; for (let i = (k - 1) * PAS; i <= k * PAS; i++) mx = Math.max(mx, Math.abs(hG[i])); return mx; };
  proche('22 b', H(1), 1 / 3, 1e-12);
  for (let k = 1; k <= 9; k++) { vrai(`22 a k=${k}`, H(k + 1) <= H(k) / 2 + 1e-13); vrai(`23 k=${k}`, H(k + 1) <= (Math.SQRT2 - 1) * H(k) + 1e-13); vrai(`22 c k=${k}`, H(k) <= 1 / (3 * 2 ** (k - 1)) + 1e-13); }
  vrai('22 b bornes', 4 / 3 - 2 * Math.LN2 > -1 / 15 && e - 8 / 3 > 0 && 2.72 - 8 / 3 < 0.06 && Math.LN2 > 0.69 && Math.LN2 < 0.70);
  for (const l of [1, 1.2, Math.SQRT2, 1.8, 3]) { const I = simpson((s) => 1 - l * s, 0, 1 / l) + simpson((s) => l * s - 1, 1 / l, 1); proche(`23 I(${l})`, I, l / 2 + 1 / l - 1, 1e-9); vrai('23 minimum', I >= Math.SQRT2 - 1 - 1e-9); }
  // 24 : E(S_N) = m/2 et dépassement moyen 1/3, par simulation
  for (const x of [0.5, 1, 7.3]) { const N = 300000; let s = 0, n = 0; for (let i = 0; i < N; i++) { let c = 0, k = 0; while (c <= x) { c += alea(); k++; } s += c; n += k; } vrai(`24 b x=${x} : ${s / N}`, Math.abs(s / N - mForm(x) / 2) < 0.004); vrai(`m(${x}) simulée : ${n / N}`, Math.abs(n / N - mForm(x)) < 0.02); if (x > 5) vrai(`24 c : ${s / N - x}`, Math.abs(s / N - x - 1 / 3) < 0.004); }
}
// ================================================================= sujet 2, partie IV
{
  proche('25 a', simpson((u) => (u - 0.5) ** 2, 0, 1), 1 / 12);
  for (const eps of [0.1, 0.5, 1, 1.7, 3]) for (let x = 2 / eps; x < 2 / eps + 300; x += 0.37) {
    const k = Math.floor((2 + eps) * x + 1e-12); vrai('25 b', k / 2 - x >= eps * x / 4 - 1e-9); vrai('25 b majoration', k / 12 * 16 / (eps * x) ** 2 <= 4 * (2 + eps) / (3 * eps ** 2 * x) + 1e-12);
    if (eps < 2) { const c = Math.ceil((2 - eps) * x - 1e-12); vrai('25 c', c >= 1 && x - c / 2 >= eps * x / 4 - 1e-9 && c <= 2 * x + 1); }
  }
  for (const t of [-2, -0.5, 0, 1.96]) { const x = 1e10, k = Math.floor(2 * x + t * Math.sqrt(2 * x / 3)); vrai(`26 a t=${t}`, Math.abs((x - k / 2) / Math.sqrt(k / 12) + t) < 1e-3); }
  const Phi = (x) => 0.5 + simpson((t) => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI), 0, x);
  proche('Φ(1,96)', Phi(1.96), 0.975, 1e-4); proche('27', 1200 + 1.96 * Math.sqrt(2 * 600 / 3), 1239.2, 1e-9);
  const N = 6000; let s = 0; for (let i = 0; i < N; i++) { let c = 0; for (let k = 0; k < 1240; k++) c += alea(); if (c <= 600) s++; } vrai(`27 risque simulé : ${s / N}`, Math.abs(s / N - 0.0228) < 0.008);
  let s2 = 0; for (let i = 0; i < 20000; i++) { let c = 0, k = 0; while (c <= 60) { c += alea(); k++; } if ((k - 120) / Math.sqrt(40) <= 0.5) s2++; } vrai(`26 b simulé : ${s2 / 20000}`, Math.abs(s2 / 20000 - Phi(0.5)) < 0.05);
}
// ================================================================= sujet 2, partie V
{
  const F = (s, a) => Math.exp(-s * a / PAS);
  for (const s of [0.7, 1, 1.5, 3]) { // m = 2x + 2/3 + h : partie affine exacte, h numérique sur [0 ; 12]
    const L = 2 / s ** 2 + 2 / (3 * s) + integ((i) => F(s, i) * hG[i], 0, NB); proche(`29 b s=${s}`, L, 1 / (s - 1 + Math.exp(-s)), 1e-6);
  }
  const DL = (s) => 1 / (s - 1 + Math.exp(-s)) - 2 / s ** 2 - 2 / (3 * s);
  for (const s of [0.05, 0.02]) vrai(`30 s=${s} : ${DL(s)}`, Math.abs(DL(s) - 1 / 18) < 0.01 * s + 1e-6 + s / 50);
  proche('31 b', integ((i) => hG[i], 0, NB), 1 / 18, 1e-5);
  for (const s of [0.2, 1]) proche(`31 c s=${s}`, simpson((x) => Math.exp(-s * x) * Math.cos(x), 0, 200, 200000), s / (s * s + 1), 1e-6);
  for (let a = 0; a <= NB; a += 11) vrai('28', mGrille(a) <= 2 * a / PAS + 1 + 1e-12);
}
// ================================================================= programme Python du corrigé
{
  const code = (S2.parties[1].corrige.match(/```python\n([\s\S]*?)```/) || [])[1]; vrai('programme Python présent', !!code);
  const r = spawnSync('python', ['-I', '-'], { input: `${code}\nfrom random import seed\nseed(1)\nv = moyenne(200000)\nk = depasse(0)\nprint(abs(v - 2.718281828) < 0.01, k == 1, sum(depasse(5) for i in range(20000)) / 20000)\n`, encoding: 'utf8' });
  if (r.error || r.status === 9009 || /Microsoft Store/i.test(r.stderr || '')) console.log('python absent : programme non exécuté');
  else { const [a, b, c] = (r.stdout || '').trim().split(' '); vrai(`programme Python : ${r.stdout}${r.stderr}`, a === 'True' && b === 'True' && Math.abs(+c - 32 / 3) < 0.05); }
}

if (defauts.length) { console.error(`✖ sujets agrégation interne : ${defauts.length} défaut(s) sur ${controles} contrôles`); [...new Set(defauts)].slice(0, 40).forEach((d) => console.error('  - ' + d)); process.exit(1); }
console.log(`✔ sujets agrégation interne : ${controles} contrôles`);
