#!/usr/bin/env node
/**
 * Recalcul indépendant des sujets agro-véto (js/data/sujets/veto.js) : node scripts/tests/sujets_verify_veto.js
 * Chaque résultat annoncé est recalculé par une autre voie (dérivée et intégrale numériques, sommes, produits de matrices).
 * Les programmes Python et les requêtes SQL du corrigé sont exécutés si python est disponible. Code de sortie 0 si vert.
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { loadSujets } = require('../sujets_pages.js');

let controles = 0;
const defauts = [];
const vrai = (nom, ok) => { controles++; if (!ok) defauts.push(nom); };
const proche = (nom, a, b, tol = 1e-9) => vrai(`${nom} : ${a} au lieu de ${b}`, Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)));

const sujets = Object.fromEntries(loadSujets().filter((s) => s.level === 'veto').map((s) => [s.id, s]));
const { 'veto-calcul-1': C1, 'veto-calcul-2': C2, 'veto-modelisation-1': M1, 'veto-modelisation-2': M2 } = sujets;
for (const [k, s] of Object.entries({ C1, C2, M1, M2 })) if (!s) { console.error(`sujet absent : ${k}`); process.exit(1); }
/** Le texte annonce bien ce résultat (écriture exacte dans l'énoncé ou le corrigé). */
const ecrit = (s, partie, ...textes) => { const p = s.parties[partie]; for (const t of textes) vrai(`${s.id}, partie ${partie + 1} : « ${t} » introuvable`, (p.enonce + p.corrige).includes(t)); };

// ------------------------------------------------------------------ outils
const der = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const simpson = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
const somme = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const lin = (a, A, b, B) => A.map((l, i) => l.map((x, j) => a * x + b * B[i][j]));
const id = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
const puis = (A, n) => { let R = id(A.length); for (let k = 0; k < n; k++) R = mul(R, A); return R; };
const memeMat = (nom, A, B, tol = 1e-9) => vrai(nom, A.length === B.length && A.every((l, i) => l.every((x, j) => Math.abs(x - B[i][j]) <= tol * Math.max(1, Math.abs(B[i][j])))));
const rang = (M) => { const A = M.map((l) => l.slice()); let rg = 0; for (let c = 0; c < A[0].length; c++) { let p = rg; while (p < A.length && Math.abs(A[p][c]) < 1e-10) p++; if (p === A.length) continue; [A[rg], A[p]] = [A[p], A[rg]]; for (let i = rg + 1; i < A.length; i++) { const q = A[i][c] / A[rg][c]; for (let j = c; j < A[0].length; j++) A[i][j] -= q * A[rg][j]; } rg++; if (rg === A.length) break; } return rg; };
const col = (...x) => x.map((v) => [v]);
const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
const loiB = (n, p, k) => binom(n, k) * p ** k * (1 - p) ** (n - k);
/** Fonction de répartition de la loi normale centrée réduite, par intégration. */
const Phi = (x) => 0.5 + simpson((t) => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI), 0, x, 2000);
const dicho = (f, a, b) => { for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if ((f(a) < 0) === (f(m) < 0)) a = m; else b = m; } return a; };

// ------------------------------------------------------------------ barèmes : le total des questions est celui de la partie
for (const s of [C1, C2, M1, M2]) {
  let q = 0;
  for (const p of s.parties) {
    const pts = p.bareme.map((b) => { const m = b.match(/^Question (\d+) : (\d+(?:,\d+)?) points?/); q++; vrai(`${s.id} : barème, question ${q}`, m && +m[1] === q); return m ? +m[2].replace(',', '.') : 0; });
    proche(`${s.id}, ${p.titre} : total du barème`, pts.reduce((a, b) => a + b, 0), p.points);
    const nums = [...new Set([...p.enonce.matchAll(/^\*\*(\d+)\./gm)].map((m) => +m[1]))];
    vrai(`${s.id}, ${p.titre} : questions ${nums} et barème`, nums.length === pts.length && nums[nums.length - 1] === q);
    // Même liste de sous-questions dans l'énoncé et dans le corrigé
    const sous = (t) => { let n = 0; const L = []; for (const l of t.replace(/```[\s\S]*?```/g, '').split('\n')) { const m = l.match(/^\*\*(?:(\d+)\.)? ?(?:([a-e])\))?\*\*/); if (!m || (!m[1] && !m[2])) continue; if (m[1]) n = +m[1]; L.push(n + (m[2] || '')); } return L.filter((x, i) => L[i + 1] !== x + 'a').join(' '); }; // « 7. » suivi de « a) » : simple introduction
    vrai(`${s.id}, ${p.titre} : sous-questions\n   énoncé  ${sous(p.enonce)}\n   corrigé ${sous(p.corrige)}`, sous(p.enonce) === sous(p.corrige));
  }
  vrai(`${s.id} : calculatrice interdite`, s.calculatrice === false);
  vrai(`${s.id} : durée`, s.duree === (/calcul/.test(s.id) ? '2 h' : '3 h'));
}

// =================================================================== calcul 1, partie I
{
  const f = (x) => (Math.abs(x) < 1e-12 ? 1 : x / Math.expm1(x)), u = (x) => (1 - x) * Math.exp(x) - 1;
  for (const x of [0.1, 0.05, 0.02, -0.05, -0.1]) vrai('C1 1b : développement limité', Math.abs((f(x) - 1 + x / 2) / (x * x) - 1 / 12) < Math.abs(x) * 0.01);
  proche('C1 1c : f′(0)', der(f, 0, 1e-4), -0.5, 1e-6);
  for (let x = -30; x <= 30; x += 0.37) {
    proche('C1 2a : f(−x) = f(x) + x', f(-x), f(x) + x);
    vrai('C1 3 : signe de u', u(x) < 0 || Math.abs(x) < 1e-6);
    proche('C1 3 : f′ = u/(eˣ − 1)²', der(f, x), u(x) / Math.expm1(x) ** 2, 1e-5);
    vrai('C1 3 : décroissance', f(x + 0.01) < f(x));
    if (x >= 0) vrai('C1 3 : 0 < f ≤ 1', f(x) > 0 && f(x) <= 1);
    if (x >= Math.log(2)) vrai('C1 4 : majoration', f(x) <= 2 * x * Math.exp(-x) * (1 + 1e-12));
  }
  vrai('C1 2b : limites', f(40) < 1e-12 && Math.abs(f(-40) - 40) < 1e-12);
  const K = simpson(f, 0, 60, 20000);
  proche('C1 5d : K = π²/6', K, Math.PI ** 2 / 6, 1e-9);
  for (let k = 1; k <= 6; k++) proche('C1 5a', simpson((x) => x * Math.exp(-k * x), 0, 60, 20000), 1 / (k * k), 1e-7);
  for (let n = 1; n <= 12; n++) {
    for (const x of [0.01, 0.4, 1, 3]) proche('C1 5b', somme(1, n, (k) => Math.exp(-k * x)), (1 - Math.exp(-n * x)) / Math.expm1(x), 1e-10);
    const e = K - somme(1, n, (k) => 1 / (k * k));
    vrai('C1 5c : encadrement', e >= 0 && e <= 1 / n);
    proche('C1 5c : reste', e, simpson((x) => f(x) * Math.exp(-n * x), 0, 60, 20000), 1e-7);
  }
}
// =================================================================== calcul 1, partie II
{
  const I = id(3), J = [[1, 1, 1], [1, 1, 1], [1, 1, 1]], A = lin(1, I, 1, J);
  memeMat('C1 : A', A, [[2, 1, 1], [1, 2, 1], [1, 1, 2]]);
  memeMat('C1 6b : J²', mul(J, J), lin(0, I, 3, J));
  for (const [a, b, c, d] of [[1, 2, 3, 4], [-1, 0.5, 2, -3], [0, 1, 5, 2]]) memeMat('C1 6b : produit', mul(lin(a, I, b, J), lin(c, I, d, J)), lin(a * c, I, a * d + b * c + 3 * b * d, J));
  vrai('C1 7a : rang', rang(J) === 1);
  const P = [[1, 1, 0], [1, -1, 1], [1, 0, -1]], D = [[4, 0, 0], [0, 1, 0], [0, 0, 1]];
  memeMat('C1 7c : AP = PD', mul(A, P), mul(P, D)); vrai('C1 7c : P inversible', rang(P) === 3);
  memeMat('C1 8a : φ(J)', mul(A, J), lin(0, I, 4, J)); memeMat('C1 8b', mul(A, lin(3, I, -1, J)), lin(3, I, -1, J));
  memeMat('C1 8c : inverse', mul(A, [[3, -1, -1], [-1, 3, -1], [-1, -1, 3]].map((l) => l.map((x) => x / 4))), I);
  for (let n = 0; n <= 9; n++) memeMat('C1 9 : Aⁿ', puis(A, n), lin(1, I, (4 ** n - 1) / 3, J));
  const sol = [[1, 1 / 3], [1, -1], [-1, -1 / 3], [-1, 1]];
  for (const [a, b] of sol) memeMat('C1 10', mul(lin(a, I, b, J), lin(a, I, b, J)), A);
  // Valeurs propres de aI + bJ : a (double) et a + 3b ; leurs carrés doivent valoir 1 et 4 : quatre couples
  const trouves = []; for (const x of [1, -1]) for (const y of [2, -2]) trouves.push([x, (y - x) / 3]);
  vrai('C1 10 : quatre solutions', trouves.length === 4 && trouves.every(([a, b]) => sol.some(([c, d]) => Math.abs(a - c) + Math.abs(b - d) < 1e-12)));
}
// =================================================================== calcul 1, partie III
{
  const H = (n) => somme(1, n, (k) => 1 / k);
  for (const n of [1, 2, 3, 7]) {
    const F = (x) => (1 - Math.exp(-x)) ** n, f = (x) => n * Math.exp(-x) * (1 - Math.exp(-x)) ** (n - 1);
    for (const x of [0.2, 1, 2.5]) proche('C1 11 : densité', der(F, x), f(x), 1e-7);
    proche('C1 11 : aire', simpson(f, 0, 45, 20000), 1, 1e-8);
    for (const A of [0.5, 2, 5]) {
      const g = simpson((x) => x * f(x), 0, A), d = simpson((x) => 1 - F(x), 0, A);
      proche('C1 12a', g, -A * (1 - F(A)) + d, 1e-8); proche('C1 12b', d, somme(1, n, (k) => (1 - Math.exp(-A)) ** k / k), 1e-8);
      vrai('C1 12c', 1 - F(A) >= 0 && 1 - F(A) <= n * Math.exp(-A) + 1e-12);
    }
    proche('C1 12c : espérance', simpson((x) => x * f(x), 0, 60, 30000), H(n), 1e-7);
  }
  for (const n of [1, 2, 10, 1000]) { vrai('C1 13b', Math.log(n + 1) <= H(n) && H(n) <= 1 + Math.log(n)); vrai('C1 13a', 1 / (n + 1) <= Math.log((n + 1) / n) && Math.log((n + 1) / n) <= 1 / n); }
  const G = (x) => Math.exp(-Math.exp(-x));
  for (const x of [-1, 0, 1, 3]) proche('C1 14b : limite', (1 - Math.exp(-x) / 1e7) ** 1e7, G(x), 1e-5);
  proche('C1 14c : aire', simpson((x) => Math.exp(-x) * G(x), -5, 45, 20000), 1, 1e-6);
  proche('C1 14d', (1 - Math.exp(-(1 + Math.log(1000)))) ** 1000, 0.69, 0.01); proche('C1 14d : temps', 1 + Math.log(1000), 7.9, 0.01); proche('C1 14d : 1/e', Math.exp(-1), 0.37, 0.005); proche('C1 14d : e^−0,37', Math.exp(-0.37), 0.69, 0.005);
}
// =================================================================== calcul 2, partie I
{
  const f = (x) => Math.atan(x) / (1 + x * x), fp = (x) => (1 - 2 * x * Math.atan(x)) / (1 + x * x) ** 2;
  for (let x = -8; x <= 8; x += 0.31) {
    proche('C2 3a : f′', der(f, x), fp(x), 1e-7);
    for (const C of [0, 2, -1.5]) { const y = (t) => (Math.atan(t) + C) / (1 + t * t); proche('C2 1b : équation', (1 + x * x) * der(y, x) + 2 * x * y(x), 1 / (1 + x * x), 1e-7); }
  }
  for (const x of [0.05, -0.05, 0.02]) proche('C2 2b : ordre 3', (f(x) - x) / x ** 3, -4 / 3, 0.01);
  proche('C2 2d : équivalent', f(1e6) * 2e12 / Math.PI, 1, 1e-5);
  const a = dicho((x) => 2 * x * Math.atan(x) - 1, 0, 5);
  vrai('C2 3b : encadrement', a > 1 / Math.sqrt(3) && a < 1); proche('C2 3c : maximum', f(a), 1 / (2 * a * (1 + a * a)));
  for (let x = 0.01; x < 20; x += 0.1) vrai('C2 3c : f(α) maximal', f(x) <= f(a) + 1e-15);
  proche('C2 4a', simpson((t) => f(Math.tan(t)) * (1 + Math.tan(t) ** 2), 0, Math.PI / 2 - 1e-9, 4000), Math.PI ** 2 / 8, 1e-7);
  const F = (x) => 4 / Math.PI ** 2 * Math.atan(x) ** 2; for (const x of [0.3, 1, 4]) proche('C2 4b', der(F, x), 8 / Math.PI ** 2 * f(x), 1e-7);
  const m = Math.tan(Math.PI / (2 * Math.SQRT2)); proche('C2 4c', F(m), 0.5); proche('C2 4c : valeur', m, 2, 0.02);
  // 4d : l'intégrale de x g(x) sur [A ; 10A] ne tend pas vers 0
  for (const A of [1e2, 1e4]) proche('C2 4d : divergence', simpson((s) => { const x = A * 10 ** s; return x * 8 / Math.PI ** 2 * f(x) * x * Math.LN10; }, 0, 1), 4 / Math.PI * Math.LN10, 0.02);
}
// =================================================================== calcul 2, partie II
{
  const T = (a) => [[2, a, 1], [0, 2, 1], [0, 0, 1]], I = id(3);
  memeMat('C2 5a : inverse', mul(T(0), [[0.5, 0, -0.5], [0, 0.5, -0.5], [0, 0, 1]]), I);
  for (const a of [-2, -0.5, 0, 1, 3]) {
    const e2 = 3 - rang(lin(1, T(a), -2, I)), e1 = 3 - rang(lin(1, T(a), -1, I));
    vrai('C2 6a', e2 === (a === 0 ? 2 : 1) && e1 === 1); vrai('C2 6c', (e1 + e2 === 3) === (a === 0));
    memeMat('C2 6b', mul(T(a), col(a - 1, -1, 1)), col(a - 1, -1, 1));
  }
  const P = [[1, 0, -1], [0, 1, -1], [0, 0, 1]], Q = [[1, 0, 1], [0, 1, 1], [0, 0, 1]];
  memeMat('C2 7 : P⁻¹', mul(P, Q), I); memeMat('C2 7', mul(mul(P, [[2, 0, 0], [0, 2, 0], [0, 0, 1]]), Q), T(0));
  let v = [1.5, -2, 0.7]; const [x0, y0, z0] = v;
  for (let n = 0; n <= 10; n++) {
    const d = 2 ** n; memeMat('C2 7 : T₀ⁿ', puis(T(0), n), [[d, 0, d - 1], [0, d, d - 1], [0, 0, 1]]);
    memeMat('C2 8c : T₁ⁿ', puis(T(1), n), [[d, n * d / 2, n * d / 2], [0, d, d - 1], [0, 0, 1]]);
    proche('C2 8a', v[1], d * (y0 + z0) - z0); proche('C2 8b', v[0], d * x0 + n * d / 2 * (y0 + z0));
    v = [2 * v[0] + v[1] + v[2], 2 * v[1] + v[2], v[2]];
  }
}
// =================================================================== calcul 2, partie III
for (const p of [0.3, 0.5, 0.8]) {
  const q = 1 - p, N = 220, g = (k) => p * q ** (k - 1), D = {}, L = {}; let EI = 0, EI2 = 0, ES = 0, EIS = 0;
  for (let x = 1; x <= N; x++) for (let y = 1; y <= N; y++) { const w = g(x) * g(y), i = Math.min(x, y), s = Math.max(x, y); EI += i * w; EI2 += i * i * w; ES += s * w; EIS += i * s * w; D[s - i] = (D[s - i] || 0) + w; L[i] = (L[i] || 0) + w; }
  proche('C2 9c : E(I)', EI, 1 / (1 - q * q)); proche('C2 9c : V(I)', EI2 - EI * EI, q * q / (1 - q * q) ** 2); proche('C2 10', ES, (1 + 2 * q) / (1 - q * q));
  for (const i of [1, 2, 5]) proche('C2 9b', L[i], (q * q) ** (i - 1) * (1 - q * q));
  proche('C2 11b : D = 0', D[0], p / (1 + q)); for (const d of [1, 2, 6]) { proche('C2 11b', D[d], 2 * p * q ** d / (1 + q)); for (const i of [1, 3]) { proche('C2 11a', 2 * g(i) * g(i + d), 2 * p * p * q ** (2 * (i - 1) + d)); proche('C2 11c', 2 * g(i) * g(i + d), L[i] * D[d]); } }
  proche('C2 12', EIS - EI * ES, q * q / (1 - q * q) ** 2);
  for (const n of [2, 5, 9]) { const t = somme(1, n - 1, (k) => g(k) * g(n - k)); proche('C2 13', t, (n - 1) * p * p * q ** (n - 2)); for (let k = 1; k < n; k++) proche('C2 13 : uniforme', g(k) * g(n - k) / t, 1 / (n - 1)); }
}
// =================================================================== modélisation 1, partie A
{
  /** Runge-Kutta : renvoie la suite (t, s, i). */
  const sir = (b, c, s, i, h, n) => { const F = (x, y) => [-b * x * y, b * x * y - c * y], R = [[0, s, i]]; for (let k = 1; k <= n; k++) { const p = F(s, i), q = F(s + h / 2 * p[0], i + h / 2 * p[1]), u = F(s + h / 2 * q[0], i + h / 2 * q[1]), v = F(s + h * u[0], i + h * u[1]); s += h / 6 * (p[0] + 2 * q[0] + 2 * u[0] + v[0]); i += h / 6 * (p[1] + 2 * q[1] + 2 * u[1] + v[1]); R.push([k * h, s, i]); } return R; };
  const phi = (x) => 1 - (1 + Math.log(x)) / x;
  for (const [b, c] of [[0.5, 0.25], [0.8, 0.2], [0.3, 0.25]]) {
    const R0 = b / c, R = sir(b, c, 1 - 1e-6, 1e-6, 0.02, 20000), V = (x, y) => x + y - Math.log(x) / R0, v0 = V(R[0][1], R[0][2]);
    vrai('M1 3b : V constante', R.every(([, s, i]) => Math.abs(V(s, i) - v0) < 1e-9)); vrai('M1 2a', R.every((l, k) => !k || l[1] < R[k - 1][1] || l[2] < 1e-9));
    const pic = R.reduce((m, l) => (l[2] > m[2] ? l : m)); proche('M1 3c : s au pic', pic[1], 1 / R0, 1e-2); proche('M1 3c : hauteur du pic', pic[2], phi(R0), 1e-4);
  }
  for (const s0 of [0.1, 0.4, 0.5]) { const R = sir(0.5, 0.25, s0, 0.2, 0.05, 4000); vrai('M1 2b : pas d’épidémie', R.every((l, k) => !k || l[2] < R[k - 1][2])); }
  { const R = sir(1, 0.25, 0.26, 0.001, 0.05, 40); vrai('M1 2c : épidémie si v < 75 %', R[1][2] > R[0][2]); }
  for (const x of [1, 1.5, 3, 10]) proche('M1 4a', der(phi, x), Math.log(x) / x ** 2, 1e-7);
  proche('M1 4b', phi(1.001) / (0.001 ** 2 / 2), 1, 0.01); proche('M1 4c', phi(2), 0.155, 0.002); proche('M1 4c : 1,1', phi(1.1), 0.005, 0.001); vrai('M1 4c : rapport 30 environ', 0.155 / 0.005 > 25 && phi(2) / phi(1.1) > 25 && phi(2) / phi(1.1) < 40);
  const R = sir(0.5, 0.25, 0.999, 0.001, 0.05, 2000), pic = R.reduce((m, l) => (l[2] > m[2] ? l : m)); proche('M1 5d : date', pic[0], 27, 0.02); proche('M1 5d : hauteur', pic[2], 0.15, 0.005);
  // Figure : le pic tracé est celui du calcul ; les sains finissent vers 0,2
  const pts = [...M1.parties[0].enonce.matchAll(/<polyline points="([^"]+)"/g)].map((m) => m[1].split(' ').map((c) => c.split(',').map(Number)));
  const haut = pts[1].reduce((m, c) => (c[1] < m[1] ? c : m)); proche('M1 : figure, date', (haut[0] - 44) / 3.3, 27, 0.04); proche('M1 : figure, hauteur', (200 - haut[1]) / 178, pic[2], 0.01); proche('M1 : figure, sains à la fin', (200 - pts[0][pts[0].length - 1][1]) / 178, 0.2, 0.02);
}
// =================================================================== modélisation 1, partie B
{
  const A = [[0.9, 0, 0.2], [0.1, 0.4, 0], [0, 0.6, 0.8]], V = [[6, 1, 3], [2, 1, -3], [1, 1, -2]], L = [1, 0.6, 0.5];
  V.forEach((v, k) => memeMat(`M1 7a : V${k + 1}`, mul(A, col(...v)), col(...v.map((x) => L[k] * x))));
  let U = [1, 0, 0]; const m = [];
  for (let n = 0; n <= 30; n++) {
    const a = 0.6 ** n, b = 0.5 ** n; m.push(U[1]);
    [0.6 + a - 0.6 * b, 0.1 + 0.5 * a - 0.6 * b, 0.3 - 1.5 * a + 1.2 * b].forEach((x, i) => proche('M1 7b', U[i], x));
    if (n === 1) [0.9, 0.1, 0].forEach((x, i) => proche('M1 6b', U[i], x)); if (n === 2) [0.81, 0.13, 0.06].forEach((x, i) => proche('M1 6b', U[i], x)); if (n === 3) proche('M1 8 : m₃', U[1], 0.133);
    U = mul(A, col(...U)).map((x) => x[0]);
  }
  for (let n = 0; n < 30; n++) vrai('M1 8 : équivalence', (m[n + 1] >= m[n]) === (1.2 ** n <= 1.5)); vrai('M1 8 : maximum', m.indexOf(Math.max(...m)) === 3);
  for (const dep of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0.2, 0.5, 0.3]]) mul(puis(A, 120), col(...dep)).forEach((x, i) => proche('M1 7d', x[0], [0.6, 0.1, 0.3][i]));
  proche('M1 9a', somme(1, 200, (k) => k * 0.6 * 0.4 ** (k - 1)), 5 / 3); proche('M1 9a : D > 3', 1 - somme(1, 3, (k) => 0.6 * 0.4 ** (k - 1)), 0.064); proche('M1 9a : jours', 35 / 3, 12, 0.03);
}
// =================================================================== modélisation 1, partie C
{
  proche('M1 11a', 0.1 * 0.9 + 0.9 * 0.05, 0.135); proche('M1 11a : Bayes', 0.09 / 0.135, 2 / 3); proche('M1 11b', 0.1 * 0.81 / (0.1 * 0.81 + 0.9 * 0.0025), 36 / 37);
  const tau = (k) => { const q = 0.9 ** k; return (q + (k + 1) * (1 - q)) / k; };
  for (let k = 2; k <= 12; k++) { proche('M1 12a', tau(k), 1 + 1 / k - 0.9 ** k); vrai('M1 12b : minimum', tau(4) <= tau(k)); }
  [0.69, 0.604, 0.594, 0.610].forEach((x, i) => vrai(`M1 12b : τ(${i + 2})`, Math.abs(tau(i + 2) - x) < 6e-4)); vrai('M1 12b : économie', Math.round(100 * (1 - tau(4))) === 41);
  vrai('M1 12b : puissances', Math.abs(0.9 ** 4 - 0.656) < 5e-4 && Math.abs(0.9 ** 5 - 0.590) < 5.1e-4);
  const EN = 400 * tau(4), q = 0.9 ** 4, sN = Math.sqrt(100 * 16 * q * (1 - q)); proche('M1 12c : E(N)', EN, 238, 0.003); proche('M1 12c : σ(N)', sN, 19, 0.001);
  proche('M1 12c : Φ(1,7)', Phi(1.7), 0.955, 0.001); vrai('M1 12c : probabilité', Math.abs(1 - Phi((270 - EN) / sN) - 0.045) < 0.002);
  // Loi exacte : N = 100 + 4G avec G binomiale ; l'approximation annoncée est raisonnable
  const p = 1 - q; let logq = 100 * Math.log(1 - p), exact = 0; for (let g = 0; g <= 100; g++) { if (100 + 4 * g > 270) exact += Math.exp(logq); logq += Math.log((100 - g) / (g + 1) * p / (1 - p)); } vrai(`M1 12c : loi exacte ${exact}`, exact > 0.03 && exact < 0.05);
  proche('M1 14a', Math.sqrt(0.1 * 0.9 / 400), 0.015); proche('M1 14b', (52 / 400 - 0.1) / 0.015, 2); proche('seuil 1,96', 2 * (1 - Phi(1.96)), 0.05, 1e-3); proche('seuil 2,58', 2 * (1 - Phi(2.58)), 0.01, 2e-4);
}
// =================================================================== modélisation 2, partie A
{
  for (const q0 of [0.02, 0.3, 0.9]) {
    let q = q0, s2 = 0; for (let n = 0; n <= 400; n++) { proche('M2 2a', q, q0 / (1 + n * q0)); s2 += q * q; const N = 1e6, AA = N * (1 - q) ** 2, Aa = 2 * N * q * (1 - q); proche('M2 1b', Aa / (2 * (AA + Aa)), q / (1 + q)); q = q / (1 + q); } vrai('M2 2c : série des carrés bornée', s2 < q0 * q0 + q0 + 1e-9);
  }
  proche('M2 2b', 0.02 / (1 + 50 * 0.02), 0.01); proche('M2 2b : suite', 0.01 / (1 + 100 * 0.01), 0.005);
  for (const mu of [1e-6, 0.01, 0.25]) for (const q0 of [0.001, 0.3, 0.9]) { const c = Math.sqrt(mu); let q = q0; for (let n = 0; n <= 200; n++) { vrai('M2 3c : majoration', Math.abs(q - c) <= (1 - c) ** n * Math.abs(q0 - c) + 1e-12); const s = q / (1 + q), w = s + mu * (1 - s), t = (q + mu) / (1 + q); proche('M2 3a', w, t); proche('M2 3b', t - c, (1 - c) / (1 + q) * (q - c)); q = t; } }
  const e = 1e-3; proche('M2 3d', 2 * e * (1 - e) / (e * e), 2000, 0.002); proche('M2 3d : porteurs', 2 * e * (1 - e), 1 / 500, 0.002);
}
// =================================================================== modélisation 2, partie B
{
  for (const m of [2, 3, 10]) for (const f of [0, 0.2, 0.5, 0.9]) proche('M2 5c', somme(0, m, (k) => loiB(m, f, k) * (k / m) * (1 - k / m)), (1 - 1 / m) * f * (1 - f));
  for (const [m, x0] of [[3, 1], [5, 2], [8, 3]]) {
    let P = Array.from({ length: m + 1 }, (_, k) => +(k === x0)); const H0 = 2 * x0 / m * (1 - x0 / m);
    for (let n = 0; n <= 60; n++) {
      proche('M2 5b : espérance', somme(0, m, (k) => k * P[k]), x0); proche('M2 5d : Hₙ', 2 * somme(0, m, (k) => P[k] * (k / m) * (1 - k / m)), (1 - 1 / m) ** n * H0);
      if (m === 3) { const a = (2 / 3) ** n, b = (2 / 9) ** n; proche('M2 6c : a', P[1], (a + b) / 2); proche('M2 6c : b', P[2], (a - b) / 2); proche('M2 6d', P[1] + P[2], a); if (n === 60) proche('M2 6e', P[3], 1 / 3, 1e-9); }
      P = P.map((_, j) => somme(0, m, (k) => P[k] * loiB(m, k / m, j)));
    }
  }
  proche('M2 6d : E(T)', somme(1, 400, (n) => n / 3 * (2 / 3) ** (n - 1)), 3); proche('M2 5d : 69 générations', Math.log(2) / -Math.log(0.99), 69, 0.005); proche('M2 7c', (1 - 1 / 4000) ** 100, 0.975, 0.001);
  // Figure : une trajectoire fixée à 40, une perdue à 0, deux entre les deux, toutes parties de 20
  const T = [...M2.parties[1].enonce.matchAll(/<polyline points="([^"]+)"/g)].map((l) => l[1].split(' ').map((c) => Math.round((200 - +c.split(',')[1]) / 4.4)));
  const fins = T.map((l) => l[l.length - 1]).sort((a, b) => a - b); vrai(`M2 7c : figure ${fins}`, T.length === 4 && T.every((l) => l.length === 101 && l[0] === 20) && fins[0] === 0 && fins[3] === 40 && fins[1] > 0 && fins[2] < 40);
}
// =================================================================== modélisation 2, partie C
{
  for (const l of [0.5, 2]) {
    const f = (z) => l * l * z * Math.exp(-l * z); for (const z of [0.3, 1, 4]) proche('M2 8b : convolution', simpson((u) => l * Math.exp(-l * u) * l * Math.exp(-l * (z - u)), 0, z, 200), f(z));
    for (const t of [0, 0.7, 3]) { proche('M2 8b : P(Z > t)', simpson(f, t, t + 80 / l, 20000), (1 + l * t) * Math.exp(-l * t), 1e-7); proche('M2 8a', simpson((x) => 2 * l * Math.exp(-2 * l * x), t, t + 40 / l, 20000), Math.exp(-l * t) ** 2, 1e-7); }
  }
  vrai('M2 9b', 100 / 2000 <= 0.05 + 1e-15 && 100 / 1999 > 0.05); vrai('M2 9c', Math.ceil(19.6 ** 2) === 385); proche('M2 9c : 19,6²', 19.6 ** 2, 384.16);
  const X = [1, 2, 3, 4, 5], Y = [2, 3, 5, 6, 9], s = (f) => X.reduce((t, x, i) => t + f(x, Y[i]), 0); vrai('M2 10a : sommes', s((x) => x * x) === 55 && s((x) => x) === 15 && s((x, y) => x * y) === 92 && s((x, y) => y) === 25);
  const S = (a, b) => s((x, y) => (y - a * x - b) ** 2); proche('M2 10b : ∂a', der((a) => S(a, -0.1), 1.7), 0, 1e-6); proche('M2 10b : ∂b', der((b) => S(1.7, b), -0.1), 0, 1e-6);
  for (let a = 0; a < 4; a += 0.1) for (let b = -3; b < 3; b += 0.1) vrai('M2 10b : minimum', S(a, b) >= S(1.7, -0.1) - 1e-9);
  const cov = 92 / 5 - 15, vy = s((x, y) => y * y) / 5 - 25; vrai('M2 10c : r²', Math.abs(cov ** 2 / (2 * vy) - 0.96) < 0.005); proche('M2 10d', (8.4 + 0.1) / 1.7, 5); proche('M2 10d : 40 %', 10 * 40.1 / 1.7, 240, 0.02);
}
// ------------------------------------------------------------------ résultats annoncés dans le texte
ecrit(C1, 0, r`\frac{x^2}{12}`, r`\dfrac{\pi^2}{6}`); ecrit(C1, 2, r`\approx 0{,}69`); ecrit(C2, 0, r`\frac43x^3`, r`\tan\left(\frac{\pi}{2\sqrt2}\right)`);
ecrit(M1, 1, '0{,}133', r`\dfrac53`); ecrit(M1, 2, r`\frac{36}{37}`, r`41\,\%`); ecrit(M2, 2, 'n = 385', '-0{,}1', r`n \ge 2\,000`);
function r(s, ...v) { return String.raw(s, ...v); }

// ------------------------------------------------------------------ programmes Python et requêtes SQL
let programmes = 0;
const blocs = (t, langue) => [...t.matchAll(new RegExp('```' + langue + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
// Un programme à compléter et sa correction ont le même texte, aux pointillés près
for (const s of [M1, M2]) for (const p of s.parties) for (const b of blocs(p.enonce, 'python').filter((x) => x.includes('......'))) {
  const re = new RegExp('^' + b.split('......').map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.+') + '$');
  vrai(`${s.id} : programme à compléter sans correction`, blocs(p.corrige, 'python').some((c) => re.test(c)));
}
const python = ['python', 'python3', 'py'].find((x) => { const t = spawnSync(x, ['-I', '-c', 'print(6*7)'], { encoding: 'utf8' }); return t.status === 0 && t.stdout.trim() === '42'; });
if (python) {
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'sujets-veto-'));
  const code = (s, i) => [...blocs(s.parties[i].corrige, 'python'), ...blocs(s.parties[i].enonce, 'python').filter((b) => !b.includes('......'))].join('\n');
  const lance = (nom, prog) => {
    const f = path.join(dossier, 'p.py'); fs.writeFileSync(f, 'from random import random, seed\nfrom math import sqrt, log\nseed(2027)\n' + prog + '\nprint("fini")\n');
    const t = spawnSync(python, ['-I', f], { encoding: 'utf8', timeout: 120000 }); programmes++;
    vrai(`${nom} : ${(t.stdout + t.stderr).trim().split('\n').slice(-3).join(' | ')}`, t.status === 0 && t.stdout.trim().endsWith('fini'));
  };
  lance('Python M1, partie A', code(M1, 0) + `
S, I = euler(0.5, 0.25, 0.001, 0.01, 10000)
assert len(S) == len(I) == 10001 and abs(S[1] - (0.999 - 0.01 * 0.5 * 0.999 * 0.001)) < 1e-15 and abs(I[1] - (0.001 + 0.01 * (0.5 * 0.999 * 0.001 - 0.25 * 0.001))) < 1e-15
t, m = pic(I, 0.01)
assert abs(t - 27) < 0.5 and abs(m - 0.154) < 0.002 and m == max(I)
assert pic([3, 5, 9, 2], 2) == (4, 9)`);
  lance('Python M1, partie B', code(M1, 1) + `
P = {"S": [0.9, 0.1, 0], "M": [0, 0.4, 0.6], "R": [0.2, 0, 0.8]}
for e in "SMR":
    L = [suivant(e) for k in range(40000)]
    for j in range(3):
        assert abs(L.count("SMR"[j]) / 40000 - P[e][j]) < 0.012, (e, j)
assert abs(mystere(200000) - 0.1) < 0.008`);
  lance('Python M1, partie C', code(M1, 2) + `
L = [nb_tests(100, 4, 0.1) for k in range(1500)]
m = sum(L) / 1500
assert abs(m - 237.56) < 2 and abs(sqrt(sum((x - m) ** 2 for x in L) / 1500) - 19) < 1.5
assert nb_tests(10, 3, 0) == 10 and nb_tests(10, 3, 1.1) == 40`);
  lance('Python M2, partie A', code(M2, 0) + `
for q0, mu, eps in [(0.3, 0.01, 0.001), (0.02, 1e-4, 1e-5), (0.1, 0.01, 0.01)]:
    n = generations(q0, mu, eps)
    q, rang = q0, None
    for k in range(5000):
        if abs(q - sqrt(mu)) <= eps:
            rang = k
            break
        q = (q + mu) / (1 + q)
    assert n == rang, (n, rang)`);
  lance('Python M2, partie B', code(M2, 1) + `
L = derive(40, 20, 100)
assert len(L) == 101 and L[0] == 20 and all(0 <= x <= 40 for x in L)
assert derive(5, 0, 9) == [0] * 10 and derive(5, 5, 9) == [5] * 10
assert abs(sum(derive(10, 3, 1)[1] for k in range(20000)) / 20000 - 3) < 0.05
assert abs(mystere(3, 1, 10000) - 1 / 3) < 0.02 and abs(mystere(6, 3, 4000) - 0.5) < 0.04`);
  const sql = blocs(M2.parties[2].corrige, 'sql'); vrai('M2 11 : deux requêtes', sql.length === 2);
  lance('SQL M2, partie C', `
import sqlite3
c = sqlite3.connect(":memory:")
c.execute("CREATE TABLE comparaisons (id INTEGER, espece1 TEXT, espece2 TEXT, gene TEXT, differences REAL)")
c.executemany("INSERT INTO comparaisons VALUES (?, ?, ?, ?, ?)", [(1, "cheval", "ane", "G1", 1.2), (2, "cheval", "zebre", "G1", 1.4), (3, "cheval", "ane", "G2", 0.8), (4, "cheval", "chien", "G1", 9.4), (5, "cheval", "chien", "G2", 6.8)])
assert c.execute(${JSON.stringify(sql[0])}).fetchall() == [("cheval", "chien")]
d = dict(c.execute(${JSON.stringify(sql[1])}).fetchall())
assert abs(d["G1"] - 4) < 1e-9 and abs(d["G2"] - 3.8) < 1e-9`);
  fs.rmSync(dossier, { recursive: true, force: true });
}

if (defauts.length) { console.error(`✖ sujets_verify_veto : ${defauts.length} défaut(s) sur ${controles} contrôles`); [...new Set(defauts)].slice(0, 40).forEach((d) => console.error('  - ' + d)); process.exit(1); }
console.log(`✔ sujets_verify_veto : ${controles} contrôles, ${programmes} programmes exécutés${python ? '' : ' (python absent)'}`);
