'use strict';
/**
 * Vérificateurs indépendants des familles de js/seasonalGeneratorsLyceeB.js (lycée : 1re tronc commun, Terminale (spécialité et maths expertes)).
 * Une entrée par famille : (params) => valeur attendue (nombre, n-uplet ou chaîne), écrite sans réutiliser le générateur.
 */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const round = (x, d) => { const p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
const sum = (a) => a.reduce((s, x) => s + x, 0);
const binom = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
void gcd;

module.exports = {
  // --- 1re tronc commun : nombres ---
  lb_valeur_initiale: (p) => {
    const final = p.kind === 'prix' ? p.v1 / 100 : p.v1;
    return final / (1 + p.t1 / 100) / (1 + p.t2 / 100);
  },
  lb_effectif_total: (p) => (p.ask === 'simple' ? p.k / (p.p / 100) : p.k / (p.p1 / 100) / (p.p2 / 100)),
  lb_formule_isoler: (p) => {
    if (p.form === 'affine') return (p.P - p.b) / p.a;
    if (p.form === 'F2C') return (p.F - 32) * 5 / 9;
    return p.C * 9 / 5 + 32;
  },
  // --- 1re tronc commun : grandeurs ---
  lb_conversion: (p) => {
    if (p.ask === 'distance') return p.v * (p.m / 60);
    if (p.ask === 'ms2kmh') return p.v * 3600 / 1000;
    if (p.ask === 'kmh2ms') return p.v * 1000 / 3600;
    return Math.floor(p.V * 1000 / (p.c * 10)); // 1 L = 1 000 mL, 1 cL = 10 mL
  },
  lb_volume_solide: (p) => {
    if (p.ask === 'cone') return round(Math.PI * p.r * p.r * p.h / 3, 0);
    if (p.ask === 'sphere_aire') return round(4 * Math.PI * Math.pow(p.D / 2, 2), 0);
    if (p.ask === 'boule_vol') return round(4 * Math.PI * Math.pow(p.r, 3) / 3 / 1000, 1);
    return round(Math.PI * p.r * p.r * p.h / 1000, 1);
  },
  // --- 1re tronc commun : fonctions ---
  lb_taux_moyen: (p) => round(p.ask === 'moyen' ? (Math.exp(Math.log(p.v1 / p.v0) / p.n) - 1) * 100 : (p.v1 - p.v0) / p.v0 * 100, 1),
  lb_forme_factorisee: (p) => {
    const f = (x) => p.a * (x - p.x1) * (x - p.x2);
    if (p.ask === 'image') return f(p.x0);
    // sommet : annulation de la dérivée de a x^2 - a(x1 + x2) x + a x1 x2
    const s = (p.x1 + p.x2) / 2;
    return p.ask === 'axe' ? s : f(s);
  },
  lb_affine_modele: (p) => {
    const a = (p.y2 - p.y1) / (p.n2 - p.n1);
    const b = p.y2 - a * p.n2;
    return p.ask === 'a' ? a : p.ask === 'b' ? b : a * p.n3 + b;
  },
  lb_seuil_comparaison: (p) => {
    let u = p.u0, v = p.v0, n = 0;
    while (v <= u) { u += p.r; v *= 1 + p.t / 100; n++; }
    return n;
  },
  // --- 1re tronc commun : probabilités, statistiques ---
  lb_repetition: (p) => {
    // énumération des 2^n issues
    const pr = p.p10 / 10;
    let tot = 0;
    for (let m = 0; m < (1 << p.n); m++) {
      let succ = 0, prob = 1;
      for (let i = 0; i < p.n; i++) { if (m & (1 << i)) { succ++; prob *= pr; } else prob *= 1 - pr; }
      if (p.ask === 'least' ? succ >= 1 : succ === +p.ask.slice(1)) tot += prob;
    }
    return round(tot, 8);
  },
  lb_independance: (p) => {
    if (p.ask === 'trouver') return p.pab / 10000 / (p.pa / 100);
    const A = p.pa / 100, B = p.pb / 100;
    return p.ask === 'inter' ? A * B : 1 - (1 - A) * (1 - B);
  },
  lb_ajustement_b: (p) => (p.ask === 'b' ? p.yg - p.a * p.xg : p.yg + p.a * (p.x0 - p.xg)),
  // --- Terminale : suites ---
  lb_point_fixe: (p) => {
    const a = p.a100 / 100;
    let u = p.u0;
    if (p.ask === 'terme') { for (let i = 0; i < p.n; i++) u = a * u + p.b; return round(u, 1); }
    for (let i = 0; i < 5000; i++) u = a * u + p.b;
    return p.ask === 'limite' ? u : p.u0 - u;
  },
  lb_somme_geom: (p) => { let s = 0; for (let k = 0; k <= p.n; k++) s += p.u0 * Math.pow(p.q, k); return s; },
  lb_recurrence_somme: (p) => {
    const u = [p.u0];
    for (let k = 0; k < (p.ask === 'terme' ? p.N : 2); k++) u.push(u[k] + p.a * k + p.b);
    if (p.ask === 'terme') return u[p.N];
    // u0 = γ, u1 = α + β + γ, u2 = 4α + 2β + γ
    const s1 = u[1] - u[0], s2 = u[2] - u[0];
    const alpha = (s2 - 2 * s1) / 2;
    return s1 - alpha;
  },
  lb_limite_mcq: (p) => {
    if (p.form === 'geo_conv') return String(p.c);
    if (p.form === 'geo_div') return p.k > 0 ? '+\\infty' : '-\\infty';
    if (p.form === 'poly') return p.a > 0 ? '+\\infty' : '-\\infty';
    return '0';
  },
  // --- Terminale : géométrie dans l'espace ---
  lb_droite_param: (p) => {
    const t = p.ask === 'point' ? p.t0 : (p.zT - p.A[2]) / p.u[2];
    return [0, 1, 2].map((i) => p.A[i] + t * p.u[i]);
  },
  lb_orthogonal_m: (p) => -(p.a * p.c + p.b * p.d) / p.e,
  lb_inter_droite_plan: (p) => {
    const dot = (v, w) => sum([0, 1, 2].map((i) => v[i] * w[i]));
    const t = -(dot(p.n, p.A) + p.d) / dot(p.n, p.u);
    return [0, 1, 2].map((i) => p.A[i] + t * p.u[i]);
  },
  // --- Terminale : fonctions ---
  lb_equa_diff: (p) => {
    const k = p.k100 / 100;
    if (p.ask === 'C') return p.T0 - p.Ta;
    if (p.ask === 'temp') return round(p.Ta + (p.T0 - p.Ta) * Math.exp(-k * p.t1), 1);
    return round(Math.log((p.T0 - p.Ta) / (p.Ts - p.Ta)) / k, 1);
  },
  lb_derivee_composee: (p) => {
    const u = p.a * p.x0 + p.b;
    if (p.form === 'puiss') return p.n * p.a * Math.pow(u, p.n - 1);
    if (p.form === 'exp') return p.m * p.a * Math.exp(u);
    if (p.form === 'ln') return p.a / u;
    return p.a / (2 * Math.sqrt(u));
  },
  lb_valeur_moyenne: (p) => {
    // méthode de Simpson, exacte pour un polynôme de degré 2
    const f = (x) => p.a * x * x + p.b * x + p.c;
    return (f(p.al) + 4 * f((p.al + p.be) / 2) + f(p.be)) / 6;
  },
  // --- Terminale : probabilités ---
  lb_binom_au_moins: (p) => {
    const pr = p.p100 / 100;
    if (p.ask === 'least') return round(1 - binom(p.n, 0) * Math.pow(1 - pr, p.n), 3);
    if (p.ask === 'variance') return p.n * pr * (1 - pr);
    if (p.ask === 'ecart') return round(Math.sqrt(p.n * pr * (1 - pr)), 2);
    let n = 0, q = 1;
    while (1 - q < p.s100 / 100) { q *= 1 - pr; n++; }
    return n;
  },
  lb_somme_va: (p) => {
    const E = p.E10 / 10, V = p.V10 / 10;
    if (p.ask === 'E_aff') return p.a * E + p.b;
    if (p.ask === 'V_aff') return p.a * p.a * V;
    if (p.ask === 'E_somme') return p.n * E;
    if (p.ask === 'V_somme') return p.n * V;
    return V / (p.delta * p.delta);
  },
  // --- Terminale maths expertes ---
  lb_cx_quotient: (p) => {
    // module et argument : z1/z2 = (r1/r2) e^{i(θ1 - θ2)}
    const r = Math.hypot(p.a, p.b) / Math.hypot(p.c, p.d);
    const th = Math.atan2(p.b, p.a) - Math.atan2(p.d, p.c);
    return p.ask === 're' ? r * Math.cos(th) : r * Math.sin(th);
  },
  lb_cx_equation: (p) => {
    const D = p.p * p.p - 4 * p.q;
    if (p.ask === 'delta') return D;
    return [-p.p / 2, Math.sqrt(-D) / 2];
  },
  lb_inverse_mod: (p) => { for (let x = 0; x < p.n; x++) if ((p.a * x - p.b) % p.n === 0) return x; return NaN; },
  lb_markov: (p) => {
    const M = [[p.aa / 10, 1 - p.aa / 10], [1 - p.bb / 10, p.bb / 10]];
    let P = p.ask === 'stable' ? [0.5, 0.5] : p.start === 'A' ? [1, 0] : [0, 1];
    const steps = p.ask === 'stable' ? 3000 : p.n;
    for (let i = 0; i < steps; i++) P = [P[0] * M[0][0] + P[1] * M[1][0], P[0] * M[0][1] + P[1] * M[1][1]];
    return P[0];
  }
};
