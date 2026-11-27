'use strict';
/**
 * Vérificateurs indépendants des familles de js/seasonalGeneratorsLyceeA.js (lycée : 2nde, 1re spécialité, 1re technologique).
 * Une entrée par famille : (params) => valeur attendue (nombre, n-uplet ou chaîne), écrite sans réutiliser le générateur.
 */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const round = (x, d) => { const p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
const sum = (a) => a.reduce((s, x) => s + x, 0);
void gcd;

/** Cramer pour a1 x + b1 y = c1, a2 x + b2 y = c2 */
const cramer = (a1, b1, c1, a2, b2, c2) => { const d = a1 * b2 - a2 * b1; return [(c1 * b2 - c2 * b1) / d, (a1 * c2 - a2 * c1) / d]; };

/** quartile « à la française » : plus petite valeur x de la série telle qu'au moins une proportion t des valeurs soient ≤ x */
const quartile = (vals, t) => {
  const s = vals.slice().sort((a, b) => a - b);
  for (const x of s) if (vals.filter((v) => v <= x).length >= t * vals.length - 1e-9) return x;
  return NaN;
};

/** toutes les issues de n épreuves de Bernoulli (tableaux de 0/1) */
const outcomes = (n) => { const out = []; for (let m = 0; m < (1 << n); m++) out.push(Array.from({ length: n }, (_, i) => (m >> i) & 1)); return out; };

module.exports = {
  // --- 2nde ---
  la_2_inequation: (p) => {
    let n = 0;
    if (p.ask === 'max') { while (p.f * 100 + p.pc * (n + 1) <= p.B * 100) n++; return n; }
    while (p.pc * n - p.c * 100 < p.obj * 100) n++;
    return n;
  },
  la_2_valabs: (p) => p.ask === 'dist' ? Math.abs(p.a - p.b) : p.ask === 'max' ? p.a + p.r : p.a - p.r,
  la_2_diviseurs: (p) => {
    if (p.ask === 'nbdiv') { let c = 0; for (let d = 1; d <= p.N; d++) if (p.N % d === 0) c++; return c; }
    let n = p.N, big = 1;
    for (let d = 2; d <= n; d++) while (n % d === 0) { big = d; n /= d; }
    return big;
  },
  la_2_colineaire: (p) => {
    if (p.kind === 'vect') return p.b * p.c / p.a; // a·y - b·c = 0
    // det(AB, AC) = 0 : (xb - xa)(y - ya) = (yb - ya)(xc - xa)
    return p.ya + (p.yb - p.ya) * (p.xc - p.xa) / (p.xb - p.xa);
  },
  la_2_droites_inter: (p) => {
    if (p.kind === 'reduite') return cramer(p.m1, -1, -p.p1, p.m2, -1, -p.p2);
    return cramer(p.a1, p.b1, p.c1, p.a2, p.b2, p.c2);
  },
  la_2_parallelogramme: (p) => p.ask === 'para' ? [p.xa + p.xc - p.xb, p.ya + p.yc - p.yb] : [p.xc + p.xb - p.xa, p.yc + p.yb - p.ya],
  la_2_tableau_var: (p) => {
    // valeurs prises sur [x_i0 ; x_3] (fonction monotone entre deux nombres du tableau : extremums aux bornes)
    const sub = p.vs.filter((_, i) => i >= (p.i0 || 0));
    if (p.ask === 'max') return Math.max.apply(null, sub);
    if (p.ask === 'min') return Math.min.apply(null, sub);
    let c = 0;
    for (let i = 0; i + 1 < p.vs.length; i++) { const lo = Math.min(p.vs[i], p.vs[i + 1]), hi = Math.max(p.vs[i], p.vs[i + 1]); if (p.k > lo && p.k < hi) c++; }
    return c;
  },
  la_2_inverse: (p) => {
    if (p.kind === 'vitesse') return p.D / p.t;
    let x = 1;
    while (p.N / x > p.m) x++;
    return x;
  },
  la_2_python_si: (p) => {
    if (p.kind === 'frais') return p.x <= p.s ? p.a * p.x : p.a * p.s + p.b * (p.x - p.s);
    return sum(p.ages.map((t) => (t < p.lim1 ? 0 : t < p.lim2 ? p.a : p.b)));
  },
  la_2_quartiles: (p) => {
    const s = p.vals.slice().sort((a, b) => a - b), n = s.length;
    if (p.ask === 'med') return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    const q1 = quartile(p.vals, 0.25), q3 = quartile(p.vals, 0.75);
    return p.ask === 'q1' ? q1 : p.ask === 'q3' ? q3 : q3 - q1;
  },
  la_2_arbre: (p) => {
    const n = p.r + p.s;
    let fav = 0, tot = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (i === j) continue;
      tot++;
      const praI = i < p.r, praJ = j < p.r;
      if (p.ask === 'pp' ? praI && praJ : p.ask === 'mixte' ? praI !== praJ : !(praI && praJ)) fav++;
    }
    return fav / tot;
  },
  // --- 1re spécialité ---
  la_1_geom_somme: (p) => { let s = 0, u = p.u0; for (let i = 0; i < p.n; i++) { s += u; u *= p.q; } return s; },
  la_1_raison: (p) => {
    if (p.kind === 'q') return Math.pow(p.B / p.A, 1 / p.k);
    const r = (p.B - p.A) / (p.q - p.p);
    return p.kind === 'r' ? r : p.A - p.p * r;
  },
  la_1_recurrence_affine: (p) => { let u = p.u0; for (let i = 0; i < p.n; i++) u = p.c * u + p.b; return round(u, 6); },
  la_1_ps_normes: (p) => {
    // Al-Kashi dans le triangle formé par u, v et u ± v : on retrouve cos(u, v)
    const cos = p.plus ? (p.s * p.s - p.a * p.a - p.b * p.b) / (2 * p.a * p.b) : (p.a * p.a + p.b * p.b - p.s * p.s) / (2 * p.a * p.b);
    return round(p.a * p.b * cos, 9);
  },
  la_1_orthogonal: (p) => {
    if (p.kind === 'vect') return -p.a * p.c / p.d;
    // (xb - xa)(x - xa) + (yb - ya)(yc - ya) = 0
    return p.xa - (p.yb - p.ya) * (p.yc - p.ya) / (p.xb - p.xa);
  },
  la_1_cercle: (p) => {
    const h = -p.a / 2, k = -p.b / 2;
    return p.ask === 'centre' ? [h, k] : Math.sqrt(h * h + k * k - p.c);
  },
  la_1_canonique: (p) => {
    const al = -p.b / (2 * p.a);
    return p.ask === 'alpha' ? al : p.a * al * al + p.b * al + p.c;
  },
  la_cubique_extremum: (p) => {
    const f = (x) => p.A * x * x * x + p.B * x * x + p.C * x + p.D;
    // f'(x) = 3A x² + 2B x + C
    const disc = 4 * p.B * p.B - 12 * p.A * p.C;
    const roots = [(-2 * p.B - Math.sqrt(disc)) / (6 * p.A), (-2 * p.B + Math.sqrt(disc)) / (6 * p.A)].map((x) => round(x, 9));
    const xmax = roots.find((x) => 6 * p.A * x + 2 * p.B < 0), xmin = roots.find((x) => 6 * p.A * x + 2 * p.B > 0);
    return { xmax, xmin, vmax: f(xmax), vmin: f(xmin) }[p.ask];
  },
  la_1_variance: (p) => {
    if (p.kind === 'linE') return round(p.a * p.e + p.b, 9);
    if (p.kind === 'linV') return round(p.a * p.a * p.v, 9);
    const E = sum(p.xs.map((x, i) => x * p.ps[i]));
    const E2 = sum(p.xs.map((x, i) => x * x * p.ps[i]));
    return round(E2 - E * E, 9);
  },
  la_1_independance: (p) => {
    let s = 0;
    for (const a of [0, 1]) for (const b of [0, 1]) {
      const w = (a ? p.pa : 1 - p.pa) * (b ? p.pb : 1 - p.pb);
      const ok = { inter: a && b, union: a || b, ni: !a && !b, unSeul: a + b === 1 }[p.ask];
      if (ok) s += w;
    }
    return round(s, 9);
  },
  la_1_python_liste: (p) => {
    if (p.kind === 'comp') { let t = 0; for (let k = 0; k < p.n; k++) t += p.a * k + p.b; return t; }
    if (p.kind === 'impairs') {
      const L = [];
      for (let k = 1; k < p.m; k++) if (k % 2 === 1) L.push(k * k);
      return p.ask === 'len' ? L.length : p.ask === 'last' ? L[L.length - 1] : sum(L);
    }
    const L = [p.u0];
    for (let i = 0; i < p.n; i++) L.push(p.a * L[i] + p.b);
    return L[p.j];
  },
  // --- 1re technologique ---
  la_t_ensembles: (p) => {
    const union = p.a + p.b - p.c;
    return { union, ni: p.N - union, seul: p.b - p.c }[p.ask];
  },
  la_t_formule: (p) => ({ energie: () => p.E / p.P, ohm: () => p.U / p.R, vitesse: () => p.d / p.v, ttc: () => round(p.ttcc / 120, 2) }[p.kind]()),
  la_t_conversion: (p) => {
    if (p.kind === 'pave') return p.a * p.b * p.c / 1000;
    if (p.kind === 'tasses') return Math.floor(p.V * 100 / p.c);
    return round(p.Lm * p.lm * (p.e / 100), 9);
  },
  la_t_pente: (p) => {
    if (p.kind === 'pente') return round(p.D / p.L * 100, 1);
    if (p.kind === 'deniv') return round(p.L * p.p / 100, 9);
    return round(Math.atan(p.p / 100) / (Math.PI / 180), 0);
  },
  la_t_parabole: (p) => {
    // forme développée : a x² + b x + c
    const b = -p.a * (p.x1 + p.x2), c = p.a * p.x1 * p.x2;
    if (p.ask === 'sommet') return -b / (2 * p.a);
    if (p.ask === 'extremum') return round(c - b * b / (4 * p.a), 9);
    return round(p.a * p.k * p.k + b * p.k + c, 9);
  },
  la_t_python_while: (p) => {
    let x, n = 0;
    if (p.kind === 'stock') { x = p.S; while (x > p.seuil) { x -= p.v; n++; } } else { x = p.e0; while (x < p.prix) { x += p.v; n++; } }
    return p.ask === 'n' ? n : x;
  },
  la_t_bernoulli: (p) => {
    let s = 0;
    for (const o of outcomes(p.n)) {
      const k = sum(o);
      const w = o.reduce((m, x) => m * (x ? p.p : 1 - p.p), 1);
      if ({ aucun: k === 0, auMoins: k >= 1, tous: k === p.n, unSeul: k === 1 }[p.ask]) s += w;
    }
    return round(s, 9);
  }
};
