#!/usr/bin/env node
/**
 * Recalcul indépendant des sujets de l'agrégation externe (js/data/sujets/agreg_externe.js) : node scripts/tests/sujets_verify_agreg_externe.js
 * Mathématiques générales : tout est énuméré exactement (corps à 8 éléments, codes, groupe de 192 matrices sur Z[ζ], code de Golay).
 * Analyse et probabilités : énumération de lois finies, intégration numérique, inégalités testées sur des grilles.
 * Lancé par test_sujets.js ; code de sortie 0 si tout est vert.
 */
'use strict';
const { loadSujets } = require('../sujets_pages.js');

const r = String.raw;
let controles = 0;
const defauts = [];
const ok = (nom, cond) => { controles++; if (!cond) defauts.push(nom); };
const proche = (nom, a, b, eps = 1e-9) => ok(`${nom} (${a} au lieu de ${b})`, Math.abs(a - b) <= eps * Math.max(1, Math.abs(b)));
const suite = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const binom = (n, k) => { let b = 1; for (let i = 1; i <= k; i++) b = (b * (n - k + i)) / i; return Math.round(b); };
const mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------------------
// Barèmes et numérotation : 1 à 30 sans interruption, énoncé et corrigé
// ---------------------------------------------------------------------------
const sujets = loadSujets().filter((s) => /^agreg-externe-/.test(s.id));
ok('deux sujets de l’agrégation externe', sujets.length === 2);
const texte = (id) => { const s = sujets.find((x) => x.id === id); return s.parties.map((p) => ({ e: p.enonce, c: p.corrige })); };
for (const s of sujets) {
  let q = 0;
  s.parties.forEach((p, i) => {
    const t = p.bareme.reduce((a, b) => a + parseFloat((b.match(/^Question \d+ : (\d+(?:,\d+)?) point/) || [0, 'NaN'])[1].replace(',', '.')), 0);
    proche(`${s.id}, partie ${i + 1} : total du barème`, t, p.points);
    const lit = (x) => [...x.matchAll(/^\*\*(\d+)\.(?: ([a-d])\))?\*\*/gm)].map((m) => m[1] + (m[2] || ''));
    const e = lit(p.enonce), c = lit(p.corrige);
    // L'énoncé peut annoncer « 2. » puis « 2. a) » : le corrigé ne reprend que les sous-questions.
    const feuilles = e.filter((x) => !(/^\d+$/.test(x) && e.includes(x + 'a')));
    ok(`${s.id}, partie ${i + 1} : mêmes questions dans le corrigé (${feuilles} / ${c})`, feuilles.join() === c.join());
    const nums = [...new Set(e.map((x) => parseInt(x, 10)))];
    ok(`${s.id}, partie ${i + 1} : numéros consécutifs`, nums.every((n) => n === ++q));
    ok(`${s.id}, partie ${i + 1} : une ligne de barème par question`, p.bareme.map((b) => +b.match(/\d+/)[0]).join() === nums.join());
  });
  ok(`${s.id} : 30 questions`, q === 30);
  const min = s.parties.reduce((a, p) => { const m = p.duree.match(/^(?:(\d+) h ?)?(?:(\d+)(?: min)?)?$/); return a + 60 * (+m[1] || 0) + (+m[2] || 0); }, 0);
  ok(`${s.id} : durées des parties, 6 h au total (${min} min)`, min === 360);
}
const mg = texte('agreg-externe-mg-1'), ap = texte('agreg-externe-ap-1');
const dit = (ou, t) => ok(`texte attendu : ${t}`, ou.some((p) => p.c.includes(t) || p.e.includes(t)));

// ===========================================================================
// MATHÉMATIQUES GÉNÉRALES
// ===========================================================================

// --- Anneau Z[ζ][1/2], ζ^4 = -1 : quadruplets de dyadiques, exacts en flottants
const Z = {
  c: (a) => [a, 0, 0, 0],
  z: (k) => { const r = [0, 0, 0, 0], m = mod(k, 8); r[m % 4] = m < 4 ? 1 : -1; return r; },
  add: (a, b) => a.map((x, i) => x + b[i]),
  sub: (a, b) => a.map((x, i) => x - b[i]),
  mul: (a, b) => { const r = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) r[(i + j) % 4] += (i + j < 4 ? 1 : -1) * a[i] * b[j]; return r; },
  eq: (a, b) => a.every((x, i) => x === b[i])
};
const RAC = [0, 0.5, 0, -0.5]; // 1/√2 = (ζ - ζ^3)/2
ok('1/√2 dans Z[ζ][1/2]', Z.eq(Z.mul(RAC, RAC), Z.c(0.5)));
const M2 = (a, b, c, d) => [a, b, c, d];
const mm = (P, Q) => M2(Z.add(Z.mul(P[0], Q[0]), Z.mul(P[1], Q[2])), Z.add(Z.mul(P[0], Q[1]), Z.mul(P[1], Q[3])), Z.add(Z.mul(P[2], Q[0]), Z.mul(P[3], Q[2])), Z.add(Z.mul(P[2], Q[1]), Z.mul(P[3], Q[3])));
const cle = (P) => P.map((x) => x.map((y) => y + 0).join(' ')).join('|');
const norm = (P) => P.map((x) => x.map((y) => (y === 0 ? 0 : y)));
const egal = (P, Q) => cle(norm(P)) === cle(norm(Q));
const un = Z.c(1), zero = Z.c(0), moins = Z.c(-1), i4 = (m) => Z.z(2 * m);
const I2 = M2(un, zero, zero, un);
const A = M2(un, un, un, moins).map((x) => Z.mul(RAC, x)), D = M2(un, zero, zero, i4(1));
const scal = (k) => M2(Z.z(k), zero, zero, Z.z(k));
{ // Exercice 1
  ok('A² = I', egal(mm(A, A), I2));
  const M = mm(A, D), M3 = mm(M, mm(M, M));
  ok('(AD)³ = ζ I', egal(M3, scal(1)));
  let P = I2, ordre = 0; do { P = mm(P, M); ordre++; } while (!egal(P, I2) && ordre < 100);
  ok('ordre de AD : 24', ordre === 24);
  ok('trace de AD = ζ^-1', Z.eq(Z.add(M[0], M[3]), Z.z(-1)));
  ok('déterminant de AD = ζ^-2', Z.eq(Z.sub(Z.mul(M[0], M[3]), Z.mul(M[1], M[2])), Z.z(-2)));
  const c = Math.cos(Math.PI / 8), s = Math.sin(Math.PI / 8), h = Math.SQRT1_2;
  proche('axe de la réflexion, abscisse', h * (c + s), c); proche('axe de la réflexion, ordonnée', h * (c - s), s);
}

// --- F_2[X] : polynômes codés en entiers, bit j = coefficient de X^j
const deg = (p) => 31 - Math.clz32(p);
const pmul = (a, b) => { let r = 0; for (let j = 0; j < 16; j++) if ((b >> j) & 1) r ^= a << j; return r; };
const pmod = (a, b) => { while (a && deg(a) >= deg(b)) a ^= b << (deg(a) - deg(b)); return a; };
const PI1 = 0b1011, PI2 = 0b1101;
{ // Exercice 2
  const irr = suite(8, 15).filter((p) => suite(2, 7).every((q) => pmod(p, q) !== 0));
  ok('irréductibles de degré 3', irr.join() === [PI1, PI2].join());
  const kmul = (a, b) => pmod(pmul(a, b), PI1), pow = (a, n) => { let r = 1; for (let i = 0; i < n; i++) r = kmul(r, a); return r; };
  const ev = (p, x) => { let r = 0; for (let j = 0; j <= 3; j++) if ((p >> j) & 1) r ^= pow(x, j); return r; };
  const al = 2;
  for (const x of suite(2, 7)) ok('tout élément autre que 0 et 1 engendre K*', new Set(suite(0, 6).map((n) => pow(x, n))).size === 7);
  const rac = (p) => suite(0, 7).filter((x) => ev(p, x) === 0).sort().join(), pp = (l) => l.map((n) => pow(al, n)).sort().join();
  ok('racines de π1', rac(PI1) === pp([1, 2, 4])); ok('racines de π2', rac(PI2) === pp([3, 5, 6]));
  ok('X^7 - 1 = (X-1)π1π2', pmul(0b11, pmul(PI1, PI2)) === 0b10000001);
  ok('multiples communs de degré ≤ 6', suite(0, 127).filter((p) => pmod(p, PI1) === 0 && pmod(p, PI2) === 0).join() === '0,127');
}

// --- Codes : mots codés en entiers
const w = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const engendre = (gens) => { let C = [0]; for (const g of gens) if (!C.includes(g)) C = C.concat(C.map((x) => x ^ g)); return C; };
const engendreGrand = (gens) => { let C = new Set([0]); for (const g of gens) if (!C.has(g)) C = new Set([...C, ...[...C].map((x) => x ^ g)]); return [...C]; };
const orth = (C, n) => { const r = []; for (let x = 0; x < 2 ** n; x++) if (C.every((c) => w(x & c) % 2 === 0)) r.push(x); return r; };
const memes = (C, E) => C.length === E.length && new Set([...C, ...E]).size === C.length;
const enumer = (C, n) => { const A_ = Array(n + 1).fill(0); for (const c of C) A_[w(c)]++; return A_; };
/** W(X+Y, X-Y), liste des coefficients de X^{n-j}Y^j. */
const conv = (p, q) => { const s = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { s[i + j] += a * b; })); return s; };
const ppow = (p, n) => { let s = [1]; for (let i = 0; i < n; i++) s = conv(s, p); return s; };
const williams = (W) => { const n = W.length - 1, S = Array(n + 1).fill(0); W.forEach((a, j) => { if (a) conv(ppow([1, 1], n - j), ppow([1, -1], j)).forEach((c, i) => { S[i] += a * c; }); }); return S; };
let graine = 20270304; const alea = (n) => { graine = (Math.imul(graine, 1103515245) + 12345) & 0x7fffffff; return Math.floor((graine / 0x80000000) * n); };

const mot8 = (p) => p | ((w(p) % 2) << 7);
const H = suite(0, 127).filter((p) => pmod(p, PI1) === 0).map(mot8), H1 = suite(0, 127).filter((p) => pmod(p, PI2) === 0).map(mot8);
{ // Parties I et II
  for (let t = 0; t < 400; t++) {
    const n = 2 + alea(7), x = alea(2 ** n), y = alea(2 ** n);
    ok('poids d’une somme', w(x ^ y) === w(x) + w(y) - 2 * w(x & y));
    const C = engendre(suite(1, 1 + alea(n)).map(() => alea(2 ** n))), Co = orth(C, n);
    ok('dimensions de C et de son orthogonal', C.length * Co.length === 2 ** n);
    ok('bidual', memes(orth(Co, n), C));
    const W = enumer(C, n);
    ok('identité de MacWilliams', williams(W).every((a, j) => a === C.length * enumer(Co, n)[j]));
    const u = alea(2 ** n), S = C.reduce((s, c) => s + (w(u & c) % 2 ? -1 : 1), 0);
    ok('somme de caractères', S === (Co.includes(u) ? C.length : 0));
    // Question 14, pour une fonction F quelconque à valeurs entières
    const F = suite(0, 2 ** n - 1).map(() => alea(19) - 9);
    const Fh = (v) => F.reduce((s, f, z) => s + (w(v & z) % 2 ? -f : f), 0);
    ok('formule sommatoire', C.length * Co.reduce((s, v) => s + F[v], 0) === C.reduce((s, v) => s + Fh(v), 0));
    if (memes(C, Co)) { ok('autodual : n pair, poids pairs, mot 1', n % 2 === 0 && C.every((c) => w(c) % 2 === 0) && C.includes(2 ** n - 1)); }
    if (C.every((c) => w(c) % 4 === 0)) ok('doublement pair : contenu dans l’orthogonal', C.every((c) => Co.includes(c)));
  }
  const base = [[0, 1, 3, 7], [1, 2, 4, 7], [2, 3, 5, 7], [3, 4, 6, 7]].map((l) => l.reduce((s, j) => s | (1 << j), 0));
  ok('base de H', base.every((b) => H.includes(b)) && memes(engendre(base), H));
  ok('mots du tableau', base.map((b) => suite(0, 7).map((j) => (b >> j) & 1).join('').replace(/(.)$/, ' \\mid $1')).every((t) => mg[2].c.includes(`$${t}$`)));
  const base2 = [0, 1, 2, 3].map((j) => mot8(PI2 << j));
  ok('base de H’ : poids 4, orthogonaux', base2.every((b) => w(b) === 4) && base2.every((b, i) => base2.every((c, j) => i === j || w(b & c) % 2 === 0)) && memes(engendre(base2), H1));
  for (const C of [H, H1]) { ok('dimension 4', C.length === 16); ok('autodual', memes(orth(C, 8), C)); ok('distribution des poids', enumer(C, 8).join() === '1,0,0,0,14,0,0,0,1'); }
  ok('H ∩ H’', H.filter((x) => H1.includes(x)).sort((a, b) => a - b).join() === '0,255');
  ok('W_H(X+Y, X-Y) = 16 W_H', williams(enumer(H, 8)).every((a, j) => a === 16 * enumer(H, 8)[j]));
  for (let n = 1; n <= 12; n++) ok('code de répétition', williams([1, ...Array(n - 1).fill(0), 1].slice(0, n + 1)).every((a, j) => a === (j % 2 ? 0 : 2 * binom(n, j))));
  // Aucun code autodual et doublement pair en longueur 2, 4, 6 (recherche exhaustive par extension)
  for (const n of [2, 4, 6]) {
    const bons = suite(1, 2 ** n - 1).filter((x) => w(x) % 4 === 0);
    let max = 0;
    const etend = (C, i) => { max = Math.max(max, C.length); for (let j = i; j < bons.length; j++) if (!C.includes(bons[j]) && C.every((c) => w(c & bons[j]) % 2 === 0)) etend(C.concat(C.map((x) => x ^ bons[j])), j + 1); };
    etend([0], 0);
    ok(`longueur ${n} : pas de code autodual doublement pair`, max < 2 ** (n / 2));
  }
}

// --- Partie III : le groupe G
const Gamma = [];
for (let k = 0; k < 8; k++) {
  for (let m = 0; m < 4; m++) { Gamma.push({ k, M: mm(scal(k), M2(un, zero, zero, i4(m))) }); Gamma.push({ k, M: mm(scal(k), M2(zero, un, i4(m), zero)) }); }
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) Gamma.push({ k, c: (a + b) % 4, M: mm(scal(k), M2(un, i4(b), i4(a), Z.mul(moins, i4(a + b))).map((x) => Z.mul(RAC, x))) });
}
const G = new Map([[cle(norm(I2)), I2]]);
for (const file = [I2]; file.length;) { const M = file.pop(); for (const g of [A, D]) { const P = norm(mm(M, g)), c = cle(P); if (!G.has(c)) { G.set(c, P); file.push(P); } } }
ok('|Γ| = 192', new Set(Gamma.map((g) => cle(norm(g.M)))).size === 192);
ok('|G| = 192', G.size === 192);
ok('G = Γ', Gamma.every((g) => G.has(cle(norm(g.M)))));
ok('A D² A', egal(mm(A, mm(D, mm(D, A))), M2(zero, un, un, zero)));

// --- Partie IV : traces et dimensions
const trd = (M, d) => { // Σ λ^{d-j} μ^j par la récurrence h_d = tr·h_{d-1} - det·h_{d-2}, exacte dans Z[ζ]
  const t = Z.add(M[0], M[3]), e = Z.sub(Z.mul(M[0], M[3]), Z.mul(M[1], M[2]));
  let a = zero, b = un; for (let j = 0; j < d; j++) [a, b] = [b, Z.sub(Z.mul(t, b), Z.mul(e, a))];
  return b;
};
for (let d = 0; d <= 64; d++) {
  const s = [...G.values()].reduce((x, M) => Z.add(x, trd(M, d)), zero);
  const att = d % 8 ? 0 : Math.floor(d / 24) + 1;
  ok(`dimension des invariants de degré ${d}`, Z.eq(s.map((x) => x + 0), Z.c(192 * att)));
}
const G0 = Gamma.filter((g) => g.k === 0);
ok('24 matrices dans Γ0', G0.length === 24);
for (let m = 0; m <= 8; m++) {
  const eps = [1, 0, -1][m % 3], n = { id: 0, a: 0, b: 0 };
  proche('ε_m', Math.sin(((8 * m + 1) * Math.PI) / 3) / Math.sin(Math.PI / 3), eps);
  for (const g of G0) {
    const t = trd(g.M, 8 * m);
    if (egal(g.M, I2)) { n.id++; ok('trace de l’identité', Z.eq(t, Z.c(8 * m + 1))); } else if (g.c === 1 || g.c === 3) { n.b++; ok('trace, cas b)', Z.eq(t.map((x) => x + 0), Z.c(eps))); } else { n.a++; ok('trace, cas a)', Z.eq(t.map((x) => x + 0), Z.c(1))); }
  }
  ok('1, 15 et 8 matrices', n.id === 1 && n.a === 15 && n.b === 8);
  ok('formule de la dimension', (8 * m + 1 + 15 + 8 * eps) / 24 === Math.floor(m / 3) + 1);
}
{ // Dimension par une autre voie : noyau du système linéaire, modulo un grand nombre premier
  const p = 1000003n, inv = (a) => { let r = 1n, e = p - 2n; a = ((a % p) + p) % p; while (e) { if (e & 1n) r = (r * a) % p; a = (a * a) % p; e >>= 1n; } return r; };
  for (const m of [1, 2, 3, 4, 6]) {
    const n = 8 * m, ex = suite(0, 2 * m).map((j) => 4 * j); // invariance par D : exposants de Y multiples de 4
    const col = ex.map((j) => conv(ppow([1, 1], n - j), ppow([1, -1], j)).map((c, i) => BigInt(c) - (i === j ? 2n ** BigInt(4 * m) : 0n)));
    const L = suite(0, n).map((i) => col.map((c) => ((c[i] % p) + p) % p)); let rg = 0;
    for (let c = 0; c < ex.length; c++) { const q = L.findIndex((l, i) => i >= rg && l[c] !== 0n); if (q < 0) continue; [L[rg], L[q]] = [L[q], L[rg]]; const v = inv(L[rg][c]); L[rg] = L[rg].map((x) => (x * v) % p); L.forEach((l, i) => { if (i !== rg && l[c]) { const f = l[c]; L[i] = l.map((x, j) => (((x - f * L[rg][j]) % p) + p) % p); } }); rg++; }
    ok(`noyau de P^A = P, P^D = P en degré ${n}`, ex.length - rg === Math.floor(m / 3) + 1);
  }
}
const theta = [1, 0, 0, 0, 14, 0, 0, 0, 1], phi = [0, 0, 0, 0, ...ppow([1, 0, 0, 0, -1], 4), 0, 0, 0, 0];
for (const P of [theta, phi]) { const n = P.length - 1; ok('invariance par A', williams(P).every((a, j) => a === 2 ** (n / 2) * P[j])); ok('invariance par D', P.every((a, j) => !a || j % 4 === 0)); }

// --- Partie V
{
  const W16 = conv(theta, theta), C16 = [], HH = [];
  for (let u = 0; u < 256; u++) if (w(u) % 2 === 0) for (const e of [0, 255]) C16.push(u | ((u ^ e) << 8));
  for (const a of H) for (const b of H) HH.push(a | (b << 8));
  ok('θ² : 28, 198, 28', W16[4] === 28 && W16[8] === 198 && W16[12] === 28);
  const dimPoids4 = (C) => Math.log2(engendreGrand(C.filter((c) => w(c) === 4)).length);
  for (const C of [C16, HH]) { ok('code de longueur 16 : 256 mots', new Set(C).size === 256); ok('énumérateur θ²', enumer(C, 16).join() === W16.join()); ok('stable par somme', C.slice(0, 40).every((x) => C.slice(100, 140).every((y) => C.includes(x ^ y)))); }
  ok('sous-espaces engendrés par les mots de poids 4 : dimensions 7 et 8', dimPoids4(C16) === 7 && dimPoids4(HH) === 8);
  const T3 = ppow(theta, 3), W24 = T3.map((a, j) => a - 42 * phi[j]);
  ok('θ³ : 42, 591, 2828', T3[4] === 42 && T3[8] === 591 && T3[12] === 2828 && phi[4] === 1 && phi[8] === -4 && phi[12] === 6);
  ok('W sans mot de poids 4', W24.filter((_, j) => j % 4 === 0).join() === '1,0,759,2576,759,0,1');
  const H3 = []; for (const a of H) for (const b of HH) H3.push(b | (a << 16));
  ok('H⊕H⊕H : W = θ³ + (A4 - 42)φ', enumer(H3, 24).join() === T3.join() && T3[4] === 42);
  const Go = []; for (const a of H) for (const b of H) for (const x of H1) Go.push((a ^ x) | ((b ^ x) << 8) | ((a ^ b ^ x) << 16));
  const So = new Set(Go);
  ok('code de Golay : 4096 mots', So.size === 4096);
  ok('distribution des poids du code de Golay', enumer(Go, 24).join() === W24.join());
  ok('blocs de poids pairs', Go.every((z) => [0, 8, 16].every((s) => w((z >> s) & 255) % 2 === 0)));
  const gens = [...H.map((a) => a | (a << 16)), ...H.map((b) => (b << 8) | (b << 16)), ...H1.map((x) => x | (x << 8) | (x << 16))];
  ok('générateurs deux à deux orthogonaux, poids multiples de 4', gens.every((a) => So.has(a) && w(a) % 4 === 0 && gens.every((b) => w(a & b) % 2 === 0)));
  ok('le code est engendré par ces mots', engendreGrand(gens).length === 4096);
  // Octades
  const oct = Go.filter((z) => w(z) === 8);
  let maxi = 0; for (let i = 0; i < oct.length; i++) for (let j = 0; j < i; j++) maxi = Math.max(maxi, w(oct[i] & oct[j]));
  ok('deux octades ont au plus 4 éléments communs', maxi === 4);
  const cinq = new Set(); let total = 0;
  for (const o of oct) { const p = suite(0, 23).filter((j) => (o >> j) & 1); for (let m = 0; m < 256; m++) if (w(m) === 5) { total++; cinq.add(p.reduce((s, j, i) => ((m >> i) & 1 ? s | (1 << j) : s), 0)); } }
  ok('759 × 56 = C(24, 5) = 42504, toutes les parties atteintes une fois', total === 42504 && cinq.size === 42504 && binom(24, 5) === 42504 && 759 * 56 === 42504);
  // Code parfait de longueur 23
  const G23 = Go.map((z) => z & 0x7fffff), vu = new Uint8Array(2 ** 23), err = [0];
  for (let a = 0; a < 23; a++) { err.push(1 << a); for (let b = 0; b < a; b++) { err.push((1 << a) | (1 << b)); for (let c = 0; c < b; c++) err.push((1 << a) | (1 << b) | (1 << c)); } }
  ok('boule de rayon 3 : 2048', err.length === 2048 && 1 + 23 + 253 + 1771 === 2048);
  ok('distance minimale 7', Math.min(...G23.filter(Boolean).map(w)) === 7);
  for (const c of G23) for (const e of err) vu[c ^ e]++;
  ok('chaque mot de longueur 23 est à distance ≤ 3 d’un unique mot du code', vu.every((x) => x === 1));
  ['42\\,504', '759 \\times 56', '$759$ mots de poids $8$', '2828', '591 + 168 = 759', '2828 - 252 = 2576'].forEach((t) => dit(mg, t));
// Résultats recalculés plus haut, tels qu'ils sont écrits dans le sujet : une faute dans le texte seul est vue
[r`\zeta^{-1}e^{i\pi/3}$ et $\zeta^{-1}e^{-i\pi/3}`, r`L'ordre de $M$ est $24$`, r`$\{0, 1, 3, 7\}$`, r`$\{1, 2, 4, 7\}$`, r`$\{2, 3, 5, 7\}$`, r`$\{3, 4, 6, 7\}$`,
  r`il reste $14$ mots`, r`W_H = X^8 + 14X^4Y^4 + Y^8`, r`32 + 32 + 128 = 192`, r`$3 + 4 + 4 + 4 = 15$`, r`$4 + 4 = 8$`, r`\frac{m + 2 + \varepsilon_m}{3}`,
  r`\left\lfloor\dfrac m3\right\rfloor + 1`, r`28X^{12}Y^4 + 198X^8Y^8`, r`1 + 28 + 198 + 28 + 1 = 256`, r`x^6 + 42x^5y + 591x^4y^2`, r`x^5y - 4x^4y^2 + 6x^3y^3`,
  r`1 + 759 + 2576 + 759 + 1 = 4096`, r`1 + 23 + 253 + 1771 = 2048 = 2^{11}`].forEach((t) => dit(mg, t));
}

// ===========================================================================
// ANALYSE ET PROBABILITÉS
// ===========================================================================
function integ(f, a, b, n = 4000) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; }
const C = { add: (a, b) => [a[0] + b[0], a[1] + b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], exp: (a) => [Math.exp(a[0]) * Math.cos(a[1]), Math.exp(a[0]) * Math.sin(a[1])], abs: (a) => Math.hypot(a[0], a[1]), k: (t, a) => [t * a[0], t * a[1]] };
const cproche = (nom, a, b, eps = 1e-9) => { proche(nom + ' (Re)', a[0], b[0], eps); proche(nom + ' (Im)', a[1], b[1], eps); };
const cpow = (a, n) => { let r = [1, 0]; for (let i = 0; i < n; i++) r = C.mul(r, a); return r; };
const gauss = (x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);

{ // Exercice 1
  for (const t of [0.3, 1, 2.5, 7, 20]) {
    proche('φ_U', integ((x) => Math.cos(t * x) / 2, -1, 1), Math.sin(t) / t, 1e-8);
    for (const n of [1, 2, 5, 12]) { let p = 1; for (let k = 1; k <= n; k++) p *= Math.cos(t / 2 ** k); proche('produit de cosinus', 2 ** n * Math.sin(t / 2 ** n) * p, Math.sin(t), 1e-9); }
  }
  // S_n est uniforme sur 2^n points équidistants ; S' évite ]-1/6 ; 1/6[
  const n = 12, val = suite(0, 2 ** n - 1).map((m) => suite(1, n).reduce((s, k) => s + (((m >> (k - 1)) & 1) ? 1 : -1) / 2 ** k, 0)).sort((a, b) => a - b);
  ok('S_n : valeurs équidistantes', val.every((v, i) => Math.abs(v - (-1 + 2 ** -n + i * 2 ** (1 - n))) < 1e-12));
  const s1 = suite(0, 2 ** 10 - 1).map((m) => Math.abs(suite(1, 10).reduce((s, j) => s + (((m >> (j - 1)) & 1) ? 1 : -1) / 4 ** j, 0)));
  ok('|S’| ≥ 1/6 et ≤ 1/3', Math.min(...s1) >= 1 / 6 && Math.min(...s1) < 1 / 6 + 1e-5 && Math.max(...s1) <= 1 / 3);
}
{ // Exercice 2 : h polynomiale à coefficients complexes, et h = exp
  const hs = [
    { a: [[1, 2], [0.5, -1], [-2, 0.3], [0, 0.7]] }, { a: [[-3, 1], [2, 2], [0, -1]] },
    { a: suite(0, 25).map((k) => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return [1 / f, 0]; }) }
  ];
  for (const { a } of hs) for (const R of [0.5, 1, 2.3]) {
    const u = (th) => a.reduce((s, c, k) => s + R ** k * (c[0] * Math.cos(k * th) - c[1] * Math.sin(k * th)), 0), N = 512;
    const grille = suite(0, N - 1).map((j) => (2 * Math.PI * j) / N), Mx = Math.max(...grille.map(u));
    proche('2 Re a0', (2 / N) * grille.reduce((s, t) => s + u(t), 0), 2 * a[0][0], 1e-9);
    for (let n = 1; n < Math.min(a.length, 8); n++) {
      const c = grille.reduce((s, t) => C.add(s, [u(t) * Math.cos(n * t), -u(t) * Math.sin(n * t)]), [0, 0]).map((x) => (2 / N) * x);
      cproche('coefficient a_n r^n', c, C.k(R ** n, a[n]), 1e-9);
      ok('majoration de |a_n| r^n', C.abs(a[n]) * R ** n <= 4 * Math.max(Mx, 0) - 2 * a[0][0] + 1e-2);
    }
  }
  for (let x = -4; x <= 4; x += 0.5) for (let y = -4; y <= 4; y += 0.5) {
    const s = [Math.sin(x) * Math.cosh(y), Math.cos(x) * Math.sinh(y)];
    ok('|sin z| ≤ e^|z|', C.abs(s) <= Math.exp(Math.hypot(x, y)) + 1e-12);
  }
}
// Lois finies [valeur, probabilité]
const lois = [[[-1, 0.2], [0, 0.5], [2, 0.3]], [[0, 0.5], [1, 0.5]], [[-3, 0.1], [0.5, 0.6], [1.7, 0.3]]];
const E = (L, f) => L.reduce((s, [x, p]) => s + p * f(x), 0), Ec = (L, f) => L.reduce((s, [x, p]) => C.add(s, C.k(p, f(x))), [0, 0]);
const cis = (t) => [Math.cos(t), Math.sin(t)];
{ // Partie I
  for (const L of lois) {
    const f = (t) => Ec(L, (x) => cis(t * x)), m1 = E(L, Math.abs), m2 = E(L, (x) => x * x);
    for (let t = -6; t <= 6; t += 0.37) {
      const h = 1e-5, d = C.k(1 / (2 * h), C.add(f(t + h), C.k(-1, f(t - h))));
      cproche('φ’', d, C.mul([0, 1], Ec(L, (x) => C.k(x, cis(t * x)))), 1e-6);
      ok('lipschitzienne', C.abs(C.add(f(t), C.k(-1, f(t + 0.8)))) <= 0.8 * m1 + 1e-12);
      if (Math.abs(t) > 1e-3) ok('2(1 - Re φ)/s² ≤ E(X²)', (2 * (1 - f(t)[0])) / t ** 2 <= m2 + 1e-12);
    }
    proche('limite en 0', (2 * (1 - f(1e-3)[0])) / 1e-6, m2, 1e-5);
  }
  for (const t of [0, 0.5, 1, 2, 3.5]) proche('fonction caractéristique normale', integ((x) => gauss(x) * Math.cos(t * x), -12, 12), Math.exp(-t * t / 2), 1e-9);
}
{ // Partie II : question 12, par énumération exacte ; question 15, par intégration
  for (const L of lois) for (const n of [2, 3, 4]) {
    const m = E(L, (x) => x), v = E(L, (x) => x * x) - m * m;
    const uplets = suite(1, n).reduce((S) => S.flatMap((s) => L.map(([x, p]) => ({ x: s.x.concat(x), p: s.p * p }))), [{ x: [], p: 1 }]);
    const V = (x) => { const b = x.reduce((s, y) => s + y, 0) / n; return x.reduce((s, y) => s + (y - b) ** 2, 0) / n; };
    proche('E(V)', uplets.reduce((s, u) => s + u.p * V(u.x), 0), ((n - 1) / n) * v);
    for (const t of [0, 0.4, 1.1, 2.7]) {
      const g = uplets.reduce((s, u) => C.add(s, C.k(u.p * V(u.x), cis(t * u.x.reduce((a, b) => a + b, 0)))), [0, 0]);
      const f0 = Ec(L, (x) => cis(t * x)), f1 = C.mul([0, 1], Ec(L, (x) => C.k(x, cis(t * x)))), f2 = Ec(L, (x) => C.k(-x * x, cis(t * x)));
      cproche('E(V e^{itS})', g, C.k((n - 1) / n, C.mul(cpow(f0, n - 2), C.add(C.mul(f1, f1), C.k(-1, C.mul(f2, f0))))));
    }
  }
  for (const [m, s] of [[0, 1], [1.5, 0.7]]) for (let t = -3; t <= 3; t += 0.5) { // équation de la question 13
    const f = C.exp([-s * s * t * t / 2, m * t]), q = [-s * s * t, m], f1 = C.mul(q, f), f2 = C.mul(C.add(C.mul(q, q), [-s * s, 0]), f);
    cproche('φ’’φ - φ’² = -σ²φ²', C.add(C.mul(f2, f), C.k(-1, C.mul(f1, f1))), C.k(-s * s, C.mul(f, f)), 1e-10);
  }
  // n = 2 : loi du couple (moyenne, V) pour deux lois normales, fonction caractéristique du couple = produit
  const pas = 0.1, gr = suite(-70, 70).map((j) => j * pas);
  for (const [a, b] of [[0.6, 0.8], [1.3, -0.5], [2, 1.1]]) {
    let j = [0, 0], u = [0, 0], v = [0, 0];
    for (const x of gr) for (const y of gr) { const p = gauss(x) * gauss(y) * pas * pas, mo = (x + y) / 2, va = (x - y) ** 2 / 4; j = C.add(j, C.k(p, cis(a * mo + b * va))); u = C.add(u, C.k(p, cis(a * mo))); v = C.add(v, C.k(p, cis(b * va))); }
    cproche('indépendance de la moyenne et de V (loi normale)', j, C.mul(u, v), 1e-8);
  }
  { const L = lois[1]; let p0 = 0; for (const [x, p] of L) for (const [y, q] of L) if (x + y === 0) p0 += p * q * (x - y) ** 2; ok('dépendance pour une loi de Bernoulli', p0 === 0 && E(L, (x) => x) > 0); }
}
{ // Partie III
  const poi = (l, k) => { let p = Math.exp(-l); for (let i = 1; i <= k; i++) p *= l / i; return p; };
  for (const [mu, nu] of [[0.7, 1.8], [2, 3], [0, 1.4]]) {
    const la = mu + nu, q0 = Math.exp(-nu);
    for (let k = 0; k <= 25; k++) {
      proche('somme de lois de Poisson', suite(0, k).reduce((s, j) => s + (mu === 0 ? (j === 0 ? 1 : 0) : poi(mu, j)) * poi(nu, k - j), 0), poi(la, k), 1e-12);
      ok('p_k ≤ e^-λ λ^k/(q0 k!)', (mu === 0 ? (k === 0 ? 1 : 0) : poi(mu, k)) <= poi(la, k) / q0 + 1e-15);
    }
    for (const z of [[1, 0], [-2, 1], [0.3, -3]]) {
      const G1 = C.exp(C.k(mu, [z[0] - 1, z[1]])), G2 = C.exp(C.k(nu, [z[0] - 1, z[1]]));
      cproche('G_X G_Y', C.mul(G1, G2), C.exp(C.k(la, [z[0] - 1, z[1]])));
      ok('majoration de |G_X|', C.abs(G1) <= (Math.exp(-la) / q0) * Math.exp(la * C.abs(z)) + 1e-12);
    }
  }
  for (const n of [1, 3, 6]) for (let k = 0; k <= n; k++) { const p = 0.3; conv(ppow([1 - p, p], k), ppow([1 - p, p], n - k)).forEach((c, j) => proche('loi binomiale', c, binom(n, j) * p ** j * (1 - p) ** (n - j), 1e-12)); }
}
const queue = (t) => 2 * integ(gauss, t, t + 12, 6000);
{ // Partie IV
  for (let t = 0; t <= 6; t += 0.1) ok('queue gaussienne', queue(t) <= 2 * Math.exp(-t * t / 2) + 1e-12);
  for (const [a, s] of [[0, 0.6], [0.5, 0.8], [-1, 0.3], [2, 0]]) { // X ~ N(a, s²), Y ~ N(-a, 1 - s²)
    const dens = (x) => gauss((x - a) / s) / s, s2 = Math.sqrt(1 - s * s), dY = (x) => gauss((x + a) / s2) / s2;
    const Px = (t) => (s === 0 ? (Math.abs(a) > t ? 1 : 0) : integ(dens, t, t + 12, 1200) + integ(dens, -t - 12, -t, 1200));
    let M = 0; while (integ(dY, -M, M, 400) < 0.5) M += 0.05;
    for (let t = M; t <= M + 6; t += 0.25) ok('P(|X| > t) ≤ 4 exp(-(t-M)²/2)', Px(t) <= 4 * Math.exp(-((t - M) ** 2) / 2) + 1e-9);
    if (s === 0) continue;
    const K = integ((x) => Math.exp(x * x / 4) * dens(x), -25, 25, 8000);
    proche('E(e^{X²/4}) : forme close', K, Math.exp(a * a / (4 * (1 - s * s / 2))) / Math.sqrt(1 - s * s / 2), 1e-7);
    proche('E(e^{X²/4}) par les queues', 1 + integ((t) => (t / 2) * Math.exp(t * t / 4) * Px(t), 0, 14, 700), K, 1e-4);
    for (let x = -4; x <= 4; x += 0.8) for (let y = -4; y <= 4; y += 0.8) { // F_X(z) = exp(iaz - s²z²/2)
      const F = C.exp([-a * y - (s * s * (x * x - y * y)) / 2, a * x - s * s * x * y]);
      ok('|F_X(z)| ≤ K e^{|z|²}', C.abs(F) <= K * Math.exp(x * x + y * y) * (1 + 1e-9));
    }
  }
  for (let x = -5; x <= 5; x += 0.25) for (let z = 0; z <= 5; z += 0.25) ok('|z||x| ≤ x²/4 + |z|²', z * Math.abs(x) <= x * x / 4 + z * z + 1e-12);
}
{ // Partie V : X_n = σ × somme normalisée de n signes ; Y_n = √(1-σ²) × somme normalisée de n variables uniformes
  const sg = 0.6, s2 = Math.sqrt(1 - sg * sg), sc = (t) => (t === 0 ? 1 : Math.sin(t) / t);
  const f = (n, t) => Math.cos((sg * t) / Math.sqrt(n)) ** n, g = (n, t) => sc((s2 * t * Math.sqrt(3)) / Math.sqrt(n)) ** n;
  for (let t = -4; t <= 4; t += 0.5) {
    let avant = Infinity;
    for (const n of [10, 100, 1000, 10000]) { const e = Math.abs(f(n, t) - Math.exp(-((sg * t) ** 2) / 2)); ok('convergence de f_n', e <= avant + 1e-12); avant = e; ok('f_n lipschitzienne', Math.abs(f(n, t) - f(n, t + 0.3)) <= 0.3 && Math.abs(g(n, t) - g(n, t + 0.3)) <= 0.3); ok('majoration de la question 28', t === 0 || (2 * (1 - f(n, t))) / t ** 2 <= sg * sg + 1e-12); }
    ok('limite de f_n', avant < 1e-3);
    proche('limite du produit', f(1e6, t) * g(1e6, t), Math.exp(-t * t / 2), 1e-4);
  }
}
['\\frac14 - \\frac{1}{12} = \\frac16', 'e^{iat', '\\frac{\\sin z}{z}'].forEach((t) => dit(ap, t.replace('e^{iat', '\\exp\\big(iat')));
[r`|S'| \geqslant \frac16`, r`4\max(M(r), 0) - 2\operatorname{Re}a_0`, r`\mathbb{E}(V) = \dfrac{n-1}{n}\sigma^2`, r`\frac{n-1}{n}\,\varphi(t)^{n-2}\Big(\varphi'(t)^2 - \varphi''(t)\varphi(t)\Big)`,
  r`\leqslant 2e^{-t^2/2}`, r`\leqslant 4e^{-(t - M)^2/2}`, r`\frac t2\,e^{t^2/4}\,\mathbb{P}(|X| > t)`, r`\leqslant K\,e^{|z|^2}`].forEach((t) => dit(ap, t));

if (defauts.length) {
  console.error(`✖ sujets_verify_agreg_externe : ${defauts.length} défaut(s) sur ${controles} contrôles`);
  [...new Set(defauts)].slice(0, 40).forEach((d) => console.error('  - ' + d));
  process.exit(1);
}
console.log(`✔ sujets_verify_agreg_externe : ${controles} contrôles`);
