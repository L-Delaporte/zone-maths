'use strict';
/**
 * Vérificateurs indépendants des familles de js/seasonalGeneratorsCollege.js (collège (6e, 5e, 4e, 3e)).
 * Une entrée par famille : (params) => valeur attendue (nombre, n-uplet ou chaîne), écrite sans réutiliser le générateur.
 */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const round = (x, d) => { const p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
const sum = (a) => a.reduce((s, x) => s + x, 0);
const prime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
void gcd;

module.exports = {
  // --- 6e ---
  c_droite_graduee: (p) => p.ask === 'abscisse' ? (p.n * p.b + p.k) / p.b : p.n * p.b + p.k,
  c_divisibilite: (p) => { const ok = p.nums.filter((n) => n % p.k === 0); return ok.length === 1 ? ok[0] : NaN; },
  c_cercle: (p) => (p.giv === 'r' ? 2 * p.v : p.v) * 3.14,
  c_conversion: (p) => {
    const f = { longueur: 100, masse: 1000, contenance: 100, distance: 1000 }[p.cat];
    return p.target === 'small' ? p.A + p.B : (p.A + p.B) / f;
  },
  c_pourcentage_simple: (p) => p.ask === 'part' ? p.p * p.N / 100 : p.N * (1 - p.p / 100),
  c_linearite: (p) => {
    const unit = p.X / p.a;
    const n = p.ask === 'somme' ? p.a + p.b : p.ask === 'difference' ? Math.abs(p.a - p.b) : p.k * p.a;
    return round(unit * n / 100, 2);
  },
  c_coordonnees: (p) => [p.x0 + p.n * p.dx + (p.extra === 'x' ? p.e : 0), p.y0 + p.n * p.dy + (p.extra === 'y' ? p.e : 0)],
  c_programme_calcul: (p) => {
    const v = p.init.slice();
    const g = (o) => typeof o === 'number' ? o : v[o === 'v0' ? 0 : 1];
    p.steps.forEach((s) => {
      const a = g(s.a), b = g(s.b);
      v[s.t] = s.op === '+' ? a + b : s.op === '-' ? a - b : a * b;
    });
    return v[p.d];
  },
  c_attente: (p) => p.ask === 'costumes' ? p.n1 * p.n2 : (p.t0 + p.n1 * (p.n2 * p.t + p.t2)) / 10,
  // --- 5e ---
  c_substitution: (p) => {
    const { a, b, x, y } = p;
    return { A: a * x + b * y, B: a * x + a * b, C: x * x + a * x, D: a * x * y - b, E: a * x - b * y, F: a * x * x - b }[p.form];
  },
  c_puissances: (p) => {
    if (p.mode === 'carre') return p.k * p.k;
    if (p.mode === 'deux') return Math.pow(2, p.n);
    if (p.mode === 'trois') return Math.pow(3, p.n);
    if (p.mode === 'produit') return p.m + p.n;
    if (p.mode === 'dix') return round(Math.log10(Math.pow(10, p.m) * Math.pow(10, p.n) / Math.pow(10, p.k)), 6);
    let r = 1; for (let i = 0; i < p.n; i++) r *= p.b; return r;
  },
  c_parallelogramme: (p) => p.ask === 'aire' ? p.b * p.h : (p.which === 'C' ? p.x : 180 - p.x),
  c_angles_paralleles: (p) => { let a = p.x; [p.r1, p.r2].forEach((r) => { if (r === 'sup') a = 180 - a; }); return a; },
  c_frequence: (p) => { const t = sum(p.effs); return p.ask === 'pourcent' ? p.effs[p.i] * 100 / t : p.effs[p.i] / t; },
  c_ratio: (p) => {
    const S = sum(p.parts);
    if (p.mode === 'total') return p.known / p.parts[1] * S;
    if (p.mode === 'autre') return p.known / p.parts[1] * p.parts[0];
    return p.N / S * p.parts[p.i];
  },
  c_repeter_jusqua: (p) => {
    let v = p.v0, n = 0;
    const done = () => p.op === 'sub' ? v < p.S : v > p.S;
    while (!done()) { if (p.op === 'add') v += p.d; else if (p.op === 'mul') v *= p.q; else v -= p.d; n++; }
    return p.ask === 'compteur' ? n : v;
  },
  // --- 4e ---
  c_produit_fractions: (p) => {
    if (p.mode === 'fraction_de') return (p.a / p.b) * (p.c / p.d);
    if (p.mode === 'tasses') return round((p.p / p.q) / (p.c / p.d), 9);
    return p.op === '×' ? (p.p1 / p.q1) * (p.p2 / p.q2) : (p.p1 / p.q1) / (p.p2 / p.q2);
  },
  c_reciproque_pyth: (p) => {
    const s = { AB: Math.round(p.AB * 10), AC: Math.round(p.AC * 10), BC: Math.round(p.BC * 10) };
    const hyp = Object.keys(s).sort((x, y) => s[y] - s[x])[0];
    const others = Object.keys(s).filter((k) => k !== hyp);
    if (s[hyp] * s[hyp] !== s[others[0]] * s[others[0]] + s[others[1]] * s[others[1]]) return 'Non rectangle';
    return 'Rectangle en ' + ['A', 'B', 'C'].filter((v) => hyp.indexOf(v) < 0)[0];
  },
  c_thales_emboites: (p) => p.ask === 'AB' ? p.AM * p.AC / p.AN : p.AM / p.AB * p.X,
  c_droite_milieux: (p) => {
    if (p.ask === 'rayon') return Math.sqrt(p.AB * p.AB + p.AC * p.AC) / 2;
    return p.ask === 'BC' ? p.v * 2 : p.v / 2;
  },
  c_proba_deux_epreuves: (p) => {
    if (p.mode === 'roue2') return Math.pow(p.k / p.n, 2);
    if (p.mode === 'mixte') return 0.5 * (7 - p.s) / 6;
    const N = p.r + p.v;
    if (p.mode === 'sans_remise') return (p.r / N) * ((p.r - 1) / (N - 1));
    return p.sub === 'deux' ? Math.pow(p.r / N, 2) : Math.pow(p.r / N, 2) + Math.pow(p.v / N, 2);
  },
  c_vitesse: (p) => {
    if (p.ask === 'conv') return p.v * 1000 / 3600;
    if (p.ask === 'v') return p.d / (p.t / 60);
    if (p.ask === 'd') return p.v * p.t / 60;
    return p.d / p.v * 60;
  },
  c_si_imbrique: (p) => sum(p.ages.map((a) => (a < p.A ? p.p[0] : a < p.B ? p.p[1] : p.p[2]))),
  c_tableur_recopie: (p) => {
    if (p.mode === 'suite') { let u = p.u0; for (let row = 3; row <= p.r; row++) u = p.q * u + p.c; return u; }
    const x = p.xs[p.r - 2];
    return p.form === 'lin' ? p.a * x + p.b : x * x + p.b;
  },
  // --- 3e ---
  c_produit_nul: (p) => p.roots.map((r) => r[0] / r[1]).sort((a, b) => a - b),
  c_premiers: (p) => {
    if (p.ask === 'premier') { const ok = p.nums.filter(prime); return ok.length === 1 ? ok[0] : NaN; }
    let m = p.N; const parts = [];
    for (let d = 2; d <= m; d++) { let e = 0; while (m % d === 0) { m /= d; e++; } if (e) parts.push(e > 1 ? `${d}^{${e}}` : String(d)); }
    return parts.join(' \\times ');
  },
  c_section_sphere: (p) => {
    const r2 = p.R * p.R - p.d * p.d;
    return p.ask === 'rayon' ? round(Math.sqrt(r2), 1) : round(Math.PI * r2, 0);
  },
  c_homothetie: (p) => {
    if (p.ask === 'rapport') return (p.same ? 1 : -1) * p.b / p.a;
    if (p.ask === 'image') return Math.abs(p.k) * p.L;
    return p.I / Math.abs(p.k);
  },
  c_lineaire: (p) => {
    if (p.mode === 'image') return round(p.b / p.a * p.c, 6);
    const coef = 1 + (p.baisse ? -p.t : p.t) / 100;
    return p.mode === 'coef' ? coef : round(p.yc / 100 / coef, 6);
  },
  c_modulo: (p) => { let c = 0; for (let n = 1; n <= p.N; n++) if (n % p.k === p.r) c += p.ask === 'compte' ? 1 : n; return c; },
  c_somme_boucle: (p) => {
    let t = 0, pa = p.a;
    const step = () => { pa = p.op === 'add' ? pa + p.p : pa * p.q; };
    for (let i = 0; i < p.n; i++) { if (p.ord === 'avant') step(); t += pa; if (p.ord === 'apres') step(); }
    return p.ask === 'total' ? t : pa;
  },
  c_programme_inverse: (p) => p.mode === 'inverse' ? (p.R / (p.c || 1) - p.b) / p.a : (p.a2 * p.b2 - p.b1) / (p.a1 - p.a2)
};
void sum; void prime;
