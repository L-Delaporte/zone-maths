#!/usr/bin/env node
/**
 * Recalcul indépendant des sujets du CAPES (js/data/sujets/capes.js) : node scripts/tests/sujets_verify_capes.js
 * Chaque résultat annoncé est recalculé par une autre voie : énumération, produit de matrices, intégration numérique, différences finies.
 * Lancé par test_sujets.js ; code de sortie 0 si tout est vert.
 */
'use strict';
const { loadSujets } = require('../sujets_pages.js');

let controles = 0;
const defauts = [];
const ok = (nom, cond) => { controles++; if (!cond) defauts.push(nom); };
const proche = (nom, a, b, eps = 1e-9) => ok(`${nom} (${a} au lieu de ${b})`, Math.abs(a - b) <= eps * Math.max(1, Math.abs(b)));
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ppcm = (a, b) => (a / pgcd(a, b)) * b;
const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const somme = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const binom = (n, k) => { let b = 1; for (let i = 1; i <= k; i++) b = (b * (n - k + i)) / i; return b; };
/** Simpson composé. */
function integ(f, a, b, n = 2000) {
  const h = (b - a) / n; let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}
/** Tanh-sinh sur ]0 ; 1[ : accepte une singularité intégrable aux bornes. */
function integ01(f, N = 400, T = 4) {
  let s = 0; const h = (2 * T) / N;
  for (let i = 0; i <= N; i++) {
    const u = -T + i * h, q = Math.exp(-Math.PI * Math.sinh(u)), x = 1 / (1 + q);
    if (x > 0 && x < 1) s += f(x) * Math.PI * Math.cosh(u) * q * x * x;
  }
  return s * h;
}
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const lin = (a, A, b, B) => A.map((l, i) => l.map((x, j) => a * x + b * B[i][j]));
const egal = (A, B, eps = 1e-9) => A.every((l, i) => l.every((x, j) => Math.abs(x - B[i][j]) <= eps * Math.max(1, Math.abs(B[i][j]))));
const Id = (n) => suite(0, n - 1).map((i) => suite(0, n - 1).map((j) => (i === j ? 1 : 0)));
const puiss = (A, n) => { let P = Id(A.length); for (let i = 0; i < n; i++) P = mul(P, A); return P; };
const tr = (A) => A.reduce((s, l, i) => s + l[i], 0);
const transp = (A) => A[0].map((_, j) => A.map((l) => l[j]));
function rang(M) {
  const A = M.map((l) => l.slice()); let r = 0;
  for (let c = 0; c < A[0].length && r < A.length; c++) {
    let p = r; for (let i = r; i < A.length; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    if (Math.abs(A[p][c]) < 1e-9) continue;
    [A[r], A[p]] = [A[p], A[r]];
    for (let i = 0; i < A.length; i++) if (i !== r) { const q = A[i][c] / A[r][c]; for (let j = c; j < A[0].length; j++) A[i][j] -= q * A[r][j]; }
    r++;
  }
  return r;
}
const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);

// ---------------------------------------------------------------------------
// Barèmes : la somme des questions doit donner les points de la partie
// ---------------------------------------------------------------------------
const sujets = loadSujets().filter((s) => s.level === 'capes');
ok('quatre sujets du CAPES', sujets.length >= 4);
for (const s of sujets) s.parties.forEach((p, i) => {
  const t = p.bareme.reduce((a, b) => a + (/^Questions 1 à 8 : 0,5 point chacune/.test(b) ? 4 : parseFloat((b.match(/: (\d+(?:,\d+)?) point/) || [0, 'NaN'])[1].replace(',', '.'))), 0);
  proche(`${s.id}, partie ${i + 1} : total du barème`, t, p.points);
});

// ---------------------------------------------------------------------------
// Écrit 1, sujet 1
// ---------------------------------------------------------------------------
{ // Vrai ou faux
  let p3 = 1n, p2 = 1n;
  for (let n = 0; n < 200; n++) { ok('3^(2n+1) + 2^(n+2) divisible par 7', (3n * p3 + 4n * p2) % 7n === 0n); p3 *= 9n; p2 *= 2n; }
  ok('racine de n : différences vers 0', Math.sqrt(1e10 + 1) - Math.sqrt(1e10) < 1e-4);
  for (let n = 1; n < 50; n++) proche('x² non uniformément continue', (n + 1 / n) ** 2 - n * n, 2 + 1 / n ** 2);
  const j = [-0.5, Math.sqrt(3) / 2], j2 = [-0.5, -Math.sqrt(3) / 2], m = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  for (let k = 0; k < 200; k++) {
    const b = [Math.random() * 9 - 4, Math.random() * 9 - 4], c = [Math.random() * 9 - 4, Math.random() * 9 - 4], jb = m(j, b), jc = m(j2, c), a = [-jb[0] - jc[0], -jb[1] - jc[1]];
    const d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
    proche('a + jb + j²c = 0 : AB = BC', d(a, b), d(b, c)); proche('a + jb + j²c = 0 : AC = BC', d(a, c), d(b, c));
  }
  const va = (t) => { const mo = t.reduce((a, b) => a + b) / t.length; return t.reduce((a, b) => a + (b - mo) ** 2, 0) / t.length; };
  proche('variance de 0 ; 2', va([0, 2]), 1); proche('variance de 0 ; 1 ; 2', va([0, 1, 2]), 2 / 3);
  proche('période π', Math.cos(2 * (1.3 + Math.PI)), Math.cos(2.6));
}
{ // Involutions
  const perms = (n) => (n === 0 ? [[]] : perms(n - 1).flatMap((p) => suite(0, n - 1).map((i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
  const I = suite(0, 7).map((n) => perms(n).filter((p) => p.every((x, i) => p[x] === i)));
  const nb = I.map((x) => x.length);
  ok('I_0 à I_6', JSON.stringify(nb.slice(0, 7)) === '[1,1,2,4,10,26,76]');
  const J = [1, 1]; for (let n = 1; n < 120; n++) J.push(J[n] + n * J[n - 1]);
  nb.forEach((x, n) => ok('récurrence I_(n+1) = I_n + n I_(n-1)', x === J[n]));
  for (let n = 0; n <= 18; n++) proche('formule des I_n', somme(0, Math.floor(n / 2), (k) => fact(n) / (2 ** k * fact(k) * fact(n - 2 * k))), J[n]);
  suite(0, 3).forEach((k) => ok('involutions de S_6 à k transpositions', I[6].filter((p) => p.filter((x, i) => x !== i).length === 2 * k).length === [1, 15, 45, 15][k]));
  for (const x of [-0.9, -0.3, 0.4, 0.8, 2.5]) proche('somme de la série entière', somme(0, 100, (n) => (J[n] / fact(n)) * x ** n), Math.exp(x + (x * x) / 2), 1e-9);
  for (let n = 1; n < 110; n++) {
    const q = J[n + 1] / J[n];
    ok('encadrement de r_n', Math.sqrt(n + 1) <= q + 1e-12 && q <= 1 + Math.sqrt(n) + 1e-12);
    ok('I_n ≥ racine de n!', J[n] >= Math.sqrt(fact(n)) * (1 - 1e-12));
    if (n >= 2) ok('inégalité 6 b)', Math.sqrt(n * n - 1) + Math.sqrt(n + 1) - Math.sqrt(n - 1) <= n + 1);
  }
  let q = 1; for (let n = 1; n <= 200000; n++) q = 1 + n / q; proche('r_n équivalent à racine de n', q / Math.sqrt(200000), 1, 2e-3);
}
{ // Matrices A_m
  const A = (m) => [[1 - m, m, 1 + m], [-1, 2, 1], [-m, m, 2 + m]];
  for (const m of [-3, -1, -0.5, 0, 1, 2, 7.5]) {
    for (const x of [-2, 0, 0.5, 1, 2, 3, 10]) proche('polynôme caractéristique', det3(lin(x, Id(3), -1, A(m))), (x - 1) * (x - 2) ** 2, 1e-8);
    ok('dim ker(A - I) = 1', rang(lin(1, A(m), -1, Id(3))) === 2);
    ok('dim ker(A - 2I)', rang(lin(1, A(m), -2, Id(3))) === (m === 0 ? 1 : 2));
    ok('vecteur propre u', egal(mul(A(m), [[1], [1], [0]]), [[1], [1], [0]]));
    ok('vecteur propre v', egal(mul(A(m), [[1], [0], [1]]), [[2], [0], [2]]));
  }
  ok('(A0 - I)(A0 - 2I) = 0', egal(mul(lin(1, A(0), -1, Id(3)), lin(1, A(0), -2, Id(3))), [[0, 0, 0], [0, 0, 0], [0, 0, 0]]));
  const P = [[1, 1, 0], [1, 0, 1], [0, 1, 0]], T = [[1, 0, 0], [0, 2, 1], [0, 0, 2]];
  proche('det(u, v, w)', det3(P), -1); ok('A1 P = P T', egal(mul(A(1), P), mul(P, T)));
  for (let n = 0; n < 12; n++) {
    const d = 2 ** n;
    ok('puissances de A0', egal(puiss(A(0), n), [[1, 0, d - 1], [1 - d, d, d - 1], [0, 0, d]]));
    ok('puissances de T', egal(puiss(T, n), [[1, 0, 0], [0, d, n * 2 ** (n - 1)], [0, 0, d]]));
  }
  const X = (t) => [Math.exp(t) - t * Math.exp(2 * t), Math.exp(t) - Math.exp(2 * t), -t * Math.exp(2 * t)], h = 1e-5;
  ok('condition initiale', X(0).join() === '1,0,0' || X(0).map(Math.abs).join() === '1,0,0');
  for (const t of [-1, -0.2, 0, 0.7, 1.5]) { const AX = mul(A(1), X(t).map((x) => [x])); X(t + h).forEach((x, i) => proche('système différentiel', (x - X(t - h)[i]) / (2 * h), AX[i][0], 1e-6)); }
  const commut = (B) => { const L = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) L.push(suite(0, 8).map((k) => { const E = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; E[Math.floor(k / 3)][k % 3] = 1; const C = lin(1, mul(E, B), -1, mul(B, E)); return C[i][j]; })); return 9 - rang(L); };
  ok('commutant de A0 de dimension 5', commut(A(0)) === 5);
}
{ // Durées de vie
  for (const la of [0.05, 0.4, 1, 3]) {
    const p = 1 - Math.exp(-la), q = 1 - p, B = 60 / la;
    proche('espérance de T', integ((t) => la * t * Math.exp(-la * t), 0, B, 20000), 1 / la, 1e-6);
    for (let k = 1; k < 6; k++) proche('loi de N', integ((t) => la * Math.exp(-la * t), k - 1, k), p * q ** (k - 1), 1e-8);
    const K = Math.ceil(80 / la); proche('E(N) = 1/p', somme(1, K, (k) => k * p * q ** (k - 1)), 1 / p, 1e-8);
    ok('encadrement de E(N)', 1 / la <= 1 / p && 1 / p <= 1 / la + 1);
  }
  proche('E(N) - E(T) vers 1/2', 1 / (1 - Math.exp(-1e-4)) - 1e4, 0.5, 1e-4);
  for (const p of [0.2, 0.5, 0.7]) {
    const q = 1 - p, K = 160, g = (k) => p * q ** (k - 1), J = {}, M = {}, D = {}; let em = 0, es = 0, ems = 0;
    for (let a = 1; a <= K; a++) for (let b = 1; b <= K; b++) { const m = Math.min(a, b), s = Math.max(a, b), w = g(a) * g(b); J[m + ',' + (s - m)] = (J[m + ',' + (s - m)] || 0) + w; M[m] = (M[m] || 0) + w; D[s - m] = (D[s - m] || 0) + w; em += m * w; es += s * w; ems += m * s * w; }
    for (let m = 1; m < 7; m++) {
      proche('loi de M', M[m], (1 - q * q) * q ** (2 * (m - 1)));
      for (let d = 0; d < 7; d++) { proche('loi du couple (M, D)', J[m + ',' + d], (d ? 2 * q ** d : 1) * p * p * q ** (2 * (m - 1))); proche('indépendance de M et D', J[m + ',' + d], M[m] * D[d]); }
    }
    for (let d = 0; d < 7; d++) proche('loi de D', D[d], d ? (2 * p * q ** d) / (1 + q) : p / (1 + q));
    proche('covariance de M et S', ems - em * es, q ** 2 / (1 - q * q) ** 2, 1e-7);
  }
  for (const a of [0.5, 2]) for (let k = 0; k < 5; k++) { const n = 1e6, pn = 1 - Math.exp(-a / n); proche('limite de Poisson', binom(n, k) * pn ** k * Math.exp((-a * (n - k)) / n), (Math.exp(-a) * a ** k) / fact(k), 1e-4); }
}

// ---------------------------------------------------------------------------
// Écrit 1, sujet 2
// ---------------------------------------------------------------------------
{
  for (const x of [-2, 0.3, 1.7]) proche('X⁴ + 1', (x * x + Math.SQRT2 * x + 1) * (x * x - Math.SQRT2 * x + 1), x ** 4 + 1);
  proche('limite de cos x puissance 1/x²', Math.cos(1e-3) ** 1e6, Math.exp(-0.5), 1e-5);
  ok('37 × 73 modulo 100', (37 * 73) % 100 === 1);
  const g = (x, y) => (x * x * y) / (x ** 4 + y * y); proche('valeur 1/2 sur la parabole', g(1e-3, 1e-6), 0.5); proche('limite 0 sur une droite', g(1e-6, 3e-6), 0, 1e-5);
}
{ // Équation fonctionnelle. S est calculée par sommation directe et accélérée (moyennes successives des sommes partielles)
  const S = (x) => { let s = 0; const t = []; for (let n = 0; n <= 60; n++) { s += (n % 2 ? -1 : 1) / (n + x); if (n >= 30) t.push(s); } while (t.length > 1) { for (let i = 0; i + 1 < t.length; i++) t[i] = (t[i] + t[i + 1]) / 2; t.pop(); } return t[0]; };
  const J = (x) => integ01((t) => t ** (x - 1) / (1 + t));
  for (const x of [0.3, 0.5, 1, 1.5, 2.5, 4, 9]) {
    proche('S(x) + S(x+1) = 1/x', S(x) + S(x + 1), 1 / x, 1e-10); proche('J = S', J(x), S(x), 1e-9);
    ok('S(x) ≥ 1/(2x)', S(x) >= 1 / (2 * x)); if (x > 1) ok('S(x) ≤ 1/(2(x-1))', S(x) <= 1 / (2 * (x - 1)));
    ok('S décroissante', S(x + 0.01) < S(x));
  }
  proche('S(1)', S(1), Math.LN2, 1e-10); proche('S(1/2)', S(0.5), Math.PI / 2, 1e-10); proche('S(3/2)', S(1.5), 2 - Math.PI / 2, 1e-10); proche('S(5/2)', S(2.5), Math.PI / 2 - 4 / 3, 1e-10);
  for (const x of [10, 40, 200]) { const R = S(x) - 1 / (2 * x) - 1 / (4 * x * (x + 1)); ok('reste du développement', R >= -1e-14 && R <= 2 / (x * (x + 1) * (x + 2))); }
  proche('équivalent en 0', 1e-5 * S(1e-5), 1, 1e-4);
}
{ // Périodes décimales
  const ordre = (n) => { let k = 1, x = 10 % n; while (x !== 1 % n) { x = (x * 10) % n; k++; } return k; };
  const periode = (r, n) => { let s = '', x = r; do { x *= 10; s += Math.floor(x / n); x %= n; } while (x !== r); return s; };
  [[3, 1], [7, 6], [11, 2], [13, 6], [37, 3], [407, 6], [21, 6]].forEach(([n, k]) => ok(`ordre de 10 modulo ${n}`, ordre(n) === k));
  const liste = (k) => suite(2, 1200).filter((n) => pgcd(n, 10) === 1 && ordre(n) === k).join();
  ok('ordre 1', liste(1) === '3,9'); ok('ordre 2', liste(2) === '11,33,99'); ok('ordre 3', liste(3) === '27,37,111,333,999');
  ok('période de 1/7', periode(1, 7) === '142857'); ok('période de 1/37', periode(1, 37) === '027'); ok('période de 1/21', periode(1, 21) === '047619');
  ok('période de 1/13', periode(1, 13) === '076923'); ok('période de 2/13', periode(2, 13) === '153846'); ok('10³ modulo 21', 1000 % 3 === 1 && 1001 % 7 === 0);
  for (let u = 3; u < 80; u++) { if (pgcd(u, 10) !== 1) continue; ok('la période a pour longueur l’ordre de 10', periode(1, u).length === ordre(u)); for (let v = 3; v < 80; v++) if (pgcd(v, 10) === 1 && pgcd(u, v) === 1) ok('ordre modulo uv', ordre(u * v) === ppcm(ordre(u), ordre(v))); }
  for (let p = 3; p < 400; p++) {
    if (p === 5 || suite(2, Math.floor(Math.sqrt(p))).some((d) => p % d === 0)) continue;
    const s = periode(1, p); if (s.length % 2) continue; const m = s.length / 2, A = BigInt(s.slice(0, m)), B = BigInt(s.slice(m)), c = (10n ** BigInt(m) + 1n) / BigInt(p);
    ok('A + B = 10^m - 1', A + B === 10n ** BigInt(m) - 1n && A === c - 1n);
  }
  const orb = (r) => { const s = new Set(); let x = r; while (!s.has(x)) { s.add(x); x = (x * 10) % 13; } return [...s]; };
  ok('orbites modulo 13', orb(1).join() === '1,10,9,12,3,4' && orb(2).join() === '2,7,5,11,6,8');
  for (const d of [1, 2]) for (const r of orb(d)) ok('permutation circulaire', (periode(d, 13) + periode(d, 13)).includes(periode(r, 13)));
}
{ // Courbe et triangle
  const x = (t) => 3 * t - t ** 3, y = (t) => 3 * t * t, q = Math.sqrt(3), A = [0, 9], B = [-3 * q, 0], C = [3 * q, 0], d2 = (u, v) => (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2;
  proche('point double', x(q), 0); proche('point double', y(q), 9);
  proche('longueur de la boucle', integ((t) => Math.hypot(3 - 3 * t * t, 6 * t), -q, q), 12 * q);
  proche('aire de la boucle', integ((h) => 2 * x(Math.sqrt(h / 3)), 0, 9, 400000), (72 * q) / 5, 1e-6);
  proche('AB² = BC²', d2(A, B), d2(B, C)); proche('AB² = 108', d2(A, B), 108);
  const f = (M) => d2(M, A) + d2(M, B) + d2(M, C);
  for (const M of [[0, 0], [1.5, -2], [4, 7]]) { proche('f = 3MG² + 108', f(M), 3 * d2(M, [0, 3]) + 108); proche('forme développée de f', f(M), 3 * M[0] ** 2 + 3 * M[1] ** 2 - 18 * M[1] + 135); }
  proche('niveau du cercle circonscrit', f(A), 216);
  let min = 1e9, arg = 0; for (let t = 0; t <= q; t += 1e-4) { const v = f([x(t), y(t)]); if (v < min) { min = v; arg = t; } } proche('minimum de f sur la boucle', min, 120, 1e-6); proche('atteint en t = 1', arg, 1, 1e-3);
}

// ---------------------------------------------------------------------------
// Écrit 2, sujet 3
// ---------------------------------------------------------------------------
{
  ok('x² ≡ 1 modulo 15', suite(0, 14).filter((x) => (x * x) % 15 === 1).join() === '1,4,11,14');
  proche('ln(1 + x²) : différence vers 0', Math.log(1 + 1000001 ** 2) - Math.log(1 + 1e12), 0, 1e-5);
  for (let n = 1; n < 60; n++) {
    proche('g_n(1/n) = 1/2', (n * (1 / n)) / (1 + n * n * (1 / n) ** 2), 0.5);
    ok('maximum de s(1-s)^n', suite(0, 500).every((i) => { const s = i / 1000; return 2 * s * (1 - s) ** n <= 2 / (n + 1) + 1e-15; }));
    proche('x^n(1 - x^n) en 2^(-1/n)', 0.5 * (1 - (2 ** (-1 / n)) ** n), 0.25);
  }
  for (const n of [1, 3, 10]) proche('intégrale de h_n', integ((x) => Math.exp(-x / n) / n, 0, 60 * n, 20000), 1, 1e-6);
  for (let i = -50; i <= 50; i++) {
    const x = i / 50, a = Math.abs(x); let p = 0;
    for (let n = 0; n < 80; n++) {
      ok('0 ≤ p_n ≤ |x|', p >= 0 && p <= a + 1e-15); ok('majoration de |x| - p_n', a - p <= a * (1 - a / 2) ** n + 1e-14 && a - p <= 2 / (n + 1) + 1e-15);
      const s = p + (x * x - p * p) / 2; proche('identité de la question 12', a - s, (a - p) * (1 - (a + p) / 2)); p = s;
    }
  }
  // Géométrie : exemple du document, puis triangles au hasard
  const E = (u) => u[0] ** 2 + u[1] ** 2 - 4 * u[0] - 2 * u[1]; [[1, 3], [0, 0], [4, 0], [1, -1]].forEach((u) => ok('cercle de l’exemple', E(u) === 0));
  ok('H sur les hauteurs', (1 - 4) * (0 - 1) + (1 - 0) * (0 - 3) === 0 && (1 - 0) * (4 - 1) + (1 - 0) * (0 - 3) === 0);
  for (let k = 0; k < 300; k++) {
    const R = 1 + 4 * Math.random(), an = [0, 1, 2].map(() => 2 * Math.PI * Math.random()), [A, B, C] = an.map((t) => [R * Math.cos(t), R * Math.sin(t)]); // O est l'origine
    const H = [A[0] + B[0] + C[0], A[1] + B[1] + C[1]], u = [C[0] - B[0], C[1] - B[1]], n2 = u[0] ** 2 + u[1] ** 2; if (n2 < 1e-2) continue;
    proche('AH orthogonal à BC', (H[0] - A[0]) * u[0] + (H[1] - A[1]) * u[1], 0, 1e-8);
    const l = ((H[0] - B[0]) * u[0] + (H[1] - B[1]) * u[1]) / n2, K = [B[0] + l * u[0], B[1] + l * u[1]], H2 = [2 * K[0] - H[0], 2 * K[1] - H[1]];
    proche('H′ sur le cercle', Math.hypot(...H2), R, 1e-8);
    const c = [H[0] / 2, H[1] / 2]; for (const N of [K, [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], [(H[0] + A[0]) / 2, (H[1] + A[1]) / 2]]) proche('cercle des neuf points', Math.hypot(N[0] - c[0], N[1] - c[1]), R / 2, 1e-8);
    // Angle inscrit : M du même côté de (AB) que O
    const cote = (P) => (B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0]), ang = (S, P, Q) => Math.acos(Math.max(-1, Math.min(1, ((P[0] - S[0]) * (Q[0] - S[0]) + (P[1] - S[1]) * (Q[1] - S[1])) / Math.hypot(P[0] - S[0], P[1] - S[1]) / Math.hypot(Q[0] - S[0], Q[1] - S[1]))));
    if (cote(C) * cote([0, 0]) > 1e-3) proche('angle au centre', ang([0, 0], A, B), 2 * ang(C, A, B), 1e-6);
  }
}

// ---------------------------------------------------------------------------
// Écrit 2, sujet 4
// ---------------------------------------------------------------------------
{
  for (const n of [1, 5, 30]) proche('intégrale I_n', integ((x) => n * x * (1 - x * x) ** n, 0, 1), n / (2 * (n + 1)), 1e-8);
  ok('u(x, y) = (y, 0) : u² = 0', egal(mul([[0, 1], [0, 0]], [[0, 1], [0, 0]]), [[0, 0], [0, 0]]));
  for (const [al, be] of [[1, 0], [0, 1], [2, -3]]) for (const x of [-2, -0.1, 0.3, 4]) { const y = (t) => (t >= 0 ? al : be) * t * t, h = 1e-6; proche('xy′ - 2y = 0', (x * (y(x + h) - y(x - h))) / (2 * h) - 2 * y(x), 0, 1e-6); }
  // Moindres carrés polynomiaux
  const F = (a, b) => integ((t) => (t * t - a * t - b) ** 2, 0, 1, 200); proche('minimum 1/180', F(1, -1 / 6), 1 / 180);
  for (let k = 0; k < 200; k++) ok('(1, -1/6) est le minimum', F(1 + Math.random() - 0.5, -1 / 6 + Math.random() - 0.5) >= 1 / 180 - 1e-12);
  const P = [[2, -1, -1], [-1, 2, -1], [-1, -1, 2]].map((l) => l.map((x) => x / 3)), Sy = [[1, -2, -2], [-2, 1, -2], [-2, -2, 1]].map((l) => l.map((x) => x / 3));
  ok('P² = P', egal(mul(P, P), P)); ok('S = 2P - I', egal(lin(2, P, -1, Id(3)), Sy)); ok('S² = I', egal(mul(Sy, Sy), Id(3))); ok('P n = 0', egal(mul(P, [[1], [1], [1]]), [[0], [0], [0]]));
  proche('trace = rang', tr(P), rang(P)); const v = [[1], [2], [3]], w = lin(1, v, -1, mul(P, v)); proche('distance 2√3', Math.hypot(...w.map((x) => x[0])), 2 * Math.sqrt(3));
  const M = [[1, 1], [0, 0]]; ok('projection non orthogonale', egal(mul(M, M), M) && egal(mul(M, [[1], [1]]), [[2], [0]]));
  const A = [[1, 0], [1, 1], [1, 2]], N = mul(transp(A), A), Z = mul(transp(A), [[0], [1], [5]]); ok('équations normales', egal(N, [[3, 3], [3, 5]]) && egal(Z, [[6], [11]]) && egal(mul(N, [[-0.5], [2.5]]), Z));
  proche('minimum 3/2', 0.25 + (2.5 - 0.5 - 1) ** 2 + (5 - 0.5 - 5) ** 2, 1.5);
  // Ajustement affine
  const reg = (x, y) => { const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n, V = (u, m, z, k) => u.reduce((s, t, i) => s + (t - m) * (z[i] - k), 0) / n; const vx = V(x, mx, x, mx), vy = V(y, my, y, my), c = V(x, mx, y, my), a = c / vx, b = my - a * mx; return { mx, my, vx, vy, c, a, b, r: c / Math.sqrt(vx * vy), a2: c / vy, S: (p, q) => x.reduce((s, t, i) => s + (y[i] - p * t - q) ** 2, 0) }; };
  const X = [0, 1, 2, 3, 4], Y = [3, 5, 6, 10, 11], R = reg(X, Y);
  proche('a = 2,1', R.a, 2.1); proche('b = 2,8', R.b, 2.8); proche('V(x)', R.vx, 2); proche('V(y)', R.vy, 9.2); proche('r² = 441/460', R.r ** 2, 441 / 460); proche('minimum 1,9', R.S(R.a, R.b), 1.9); proche('minimum = nV(y)(1 - r²)', 5 * R.vy * (1 - R.r ** 2), 1.9);
  for (let k = 0; k < 200; k++) { const a = 6 * Math.random() - 1, b = 9 * Math.random() - 2; ok('minimum global', R.S(a, b) >= 1.9 - 1e-12); proche('identité 2 c)', 5 * (R.vy - 2 * a * R.c + a * a * R.vx) + 5 * (R.my - a * R.mx - b) ** 2, R.S(a, b)); }
  proche('hessienne', 5 * 30 - 100, 25 * R.vx); proche('a′ = 21/46', R.a2, 21 / 46); proche('aa′ = r²', R.a * R.a2, R.r ** 2);
  const R2 = reg(X.map((x) => 7 * x), Y.map((y) => 10 * y)); proche('pente en mm par jour', R2.a, 3); proche('ordonnée en mm', R2.b, 28); proche('r inchangé', R2.r, R.r);
  const Q = reg([1, 0, -1, 0], [0, 1, 0, -1]); ok('r = 0 sur le cercle', Q.r === 0 && Q.vx === 0.5 && Q.vy === 0.5);
  proche('semaine 6', R.a * 6 + R.b, 15.4); proche('semaine 40', R.a * 40 + R.b, 86.8);
  const C = reg(X, [0, 1, 4, 9, 16]); proche('r² = 80/87', C.r ** 2, 80 / 87); proche('droite y = 4x - 2', C.a, 4); proche('droite y = 4x - 2', C.b, -2); ok('r² > 0,9', C.r ** 2 > 0.9);
}

if (defauts.length) {
  console.error(`✖ sujets_verify_capes : ${defauts.length} défaut(s) sur ${controles} contrôles`);
  [...new Set(defauts)].slice(0, 40).forEach((d) => console.error('  - ' + d));
  process.exit(1);
}
console.log(`✔ sujets_verify_capes : ${controles} contrôles`);
