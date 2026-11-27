#!/usr/bin/env node
/**
 * Test des générateurs saisonniers (Palier Noël, événement noel-2026) : js/seasonalGenerators.js.
 *
 * Usage : node scripts/tests/test_seasonal_generators.js [--n=300] [--samples]
 *
 * Pour chaque couple (niveau, domaine) × N tirages, échoue (exit 1) sur :
 *   - forme de la question (champs, type, QCM : 4 options distinctes et correctIndex valide, seasonal, family, params) ;
 *   - formule KaTeX invalide (vendor/katex, throwOnError sur chaque segment $…$), délimiteurs $ non fermés ;
 *   - point décimal en mode math, double espace, ponctuation française (espace avant ? ! ; :) ;
 *   - réponse attendue refusée par MathsAdaptiveEngine.validateAnswer, ou réponse fausse acceptée ;
 *   - recalcul indépendant (table VERIFY, une entrée par famille, écrite sans réutiliser le générateur) ;
 *   - indice qui donne la réponse (« = réponse ») ; corrigé qui ne se termine pas par la réponse ;
 *   - moins de 3 familles ou moins de 25 énoncés distincts par couple ; part de QCM trop élevée.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true];
}));
const N = parseInt(args.n, 10) || 300;

// ---------------------------------------------------------------------------
// Environnement navigateur minimal
// ---------------------------------------------------------------------------
global.window = global;
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.sessionStorage = global.localStorage;
global.document = {
  addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
  createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, classList: { add() {}, remove() {} } }),
  body: { appendChild() {} }, documentElement: { style: {} }
};
if (typeof navigator === 'undefined') global.navigator = { userAgent: 'node' };

const kctx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'vendor/katex/katex.min.js'), 'utf8'), kctx);
const katex = kctx.katex;

const SRC_FILE = path.join(ROOT, 'js/seasonalGenerators.js');
// Extensions (familles supplémentaires) et leurs vérificateurs : --ext=college,lyceea pour n'en charger que certaines
const EXTENSIONS = ['College', 'LyceeA', 'LyceeB'];
const EXT_ONLY = args.ext ? String(args.ext).toLowerCase().split(',') : null;
const EXT_LOADED = EXTENSIONS.filter((e) => !EXT_ONLY || EXT_ONLY.includes(e.toLowerCase()));
const SRC_FILES = [SRC_FILE].concat(EXT_LOADED.map((e) => path.join(ROOT, `js/seasonalGenerators${e}.js`)));
require(path.join(ROOT, 'js/adaptiveEngine.js'));
SRC_FILES.forEach((f) => require(f));
const G = window.MathsSeasonalGenerators;
// --levels=6eme,5eme : contrôle limité à ces niveaux (travail sur une extension)
const LEVELS_ONLY = args.levels ? String(args.levels).split(',') : null;
const ENGINE = window.MathsAdaptiveEngine;

let errors = 0;
const MAX_REPORT = parseInt(args['max-report'], 10) || 40;
const fail = (msg) => { errors++; if (errors <= MAX_REPORT) console.error('✖ ' + msg); };

// ---------------------------------------------------------------------------
// Outils de recalcul (indépendants du générateur)
// ---------------------------------------------------------------------------
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const round = (x, d) => { const p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const sum = (a) => a.reduce((s, x) => s + x, 0);
const DEG = Math.PI / 180;
/** fraction irréductible en texte brut */
const fracTxt = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
/** polynôme (coefficients du degré le plus haut au terme constant) en texte brut */
function polyTxt(cs) {
  const deg = cs.length - 1;
  let out = '';
  cs.forEach((c, i) => {
    const p = deg - i;
    if (c === 0) return;
    const abs = Math.abs(c);
    const sign = c < 0 ? '-' : (out ? '+' : '');
    const coef = p > 0 && abs === 1 ? '' : String(abs);
    out += sign + coef + (p === 0 ? '' : p === 1 ? 'x' : `x^${p}`);
  });
  return out || '0';
}

/** valeur d'une saisie en texte brut : entier, décimal à virgule, fraction, m×10^k, a√b */
function plainValue(s) {
  s = String(s).trim();
  let m;
  if ((m = s.match(/^(-?\d+(?:,\d+)?)×10\^(-?\d+)$/))) return parseFloat(m[1].replace(',', '.')) * Math.pow(10, +m[2]);
  if ((m = s.match(/^(-?\d*)√(\d+)$/))) return (m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1]) * Math.sqrt(+m[2]);
  if ((m = s.match(/^(-?\d+)\/(\d+)$/))) return +m[1] / +m[2];
  if (/^-?\d+(?:,\d+)?$/.test(s)) return parseFloat(s.replace(',', '.'));
  return NaN;
}
/** valeur d'une option LaTeX : $-\frac{\sqrt{3}}{2}$, $\frac{1}{2}$, $0{,}5$, $12$ */
function texValue(s) {
  s = String(s).replace(/\$/g, '').replace(/\\,/g, '').replace(/\s+/g, '').replace(/\{,\}/g, ',');
  let m;
  if ((m = s.match(/^(-?)\\[dt]?frac\{(?:\\sqrt\{(\d+)\}|(\d+))\}\{(\d+)\}$/))) return (m[1] ? -1 : 1) * (m[2] ? Math.sqrt(+m[2]) : +m[3]) / +m[4];
  if ((m = s.match(/^(-?)\\sqrt\{(\d+)\}$/))) return (m[1] ? -1 : 1) * Math.sqrt(+m[2]);
  return plainValue(s);
}
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

// ---------------------------------------------------------------------------
// VERIFY : recalcul indépendant, famille par famille, à partir de q.params.
// Renvoie un nombre (comparé à la valeur de la réponse), un tableau (n-uplet) ou une chaîne (comparaison exacte).
// ---------------------------------------------------------------------------
const VERIFY = {
  // --- Nombres ---
  n_marche: (p) => p.ask === 'total' ? (p.a * p.pa + p.b * p.pb) / 100 : (p.billet * 100 - p.a * p.pa - p.b * p.pb) / 100,
  n_division: (p) => p.ask === 'boites' ? Math.floor(p.n / p.k) : p.n % p.k,
  n_fraction_qte: (p) => p.n * p.a / p.b,
  n_motif: (p) => p.a + (p.n - 1) * p.b,
  n_relatifs: (p) => p.ask === 'final' ? p.t + p.r - p.f : p.t2 - p.t,
  n_priorites: (p) => ({ A: p.a + p.b * p.c, B: (p.a + p.b) * p.c, C: p.a * p.b - p.c * p.d, D: p.a - p.b * (p.c - p.d) }[p.form]),
  n_fraction_somme: (p) => { const num = p.a * p.d + p.c * p.b; const den = p.b * p.d; return p.ask === 'mange' ? num / den : (den - num) / den; },
  n_equation: (p) => (p.d - p.b) / (p.a - p.c),
  n_scientifique: (p) => p.ask === 'ecrire' ? p.m * Math.pow(10, p.k) : p.m1 * p.m2 * Math.pow(10, p.k1 + p.k2),
  n_racine: (p) => Math.sqrt(p.aire),
  n_pgcd: (p) => p.ask === 'sachets' ? gcd(p.r, p.d) : p.r / gcd(p.r, p.d),
  n_dev: (p) => polyTxt([p.a * p.c, p.a * p.d + p.b * p.c, p.b * p.d]),
  n_factor: (p) => `(${p.k === 1 ? '' : p.k}x-${p.m})(${p.k === 1 ? '' : p.k}x+${p.m})`,
  n_evolution: (p) => {
    const c1 = 1 + p.t1 / 100, c2 = 1 + p.t2 / 100;
    if (p.ask === 'prix') return round(p.prix * c1 * c2, 2);
    if (p.ask === 'cm') return round(c1 * c2, 4);
    return round((1 / c1 - 1) * 100, 1);
  },
  n_proportion: (p) => p.ask === 'pourcent' ? p.p1 * p.p2 / 100 : p.total * p.p1 * p.p2 / 10000,
  n_pourcentage: (p) => p.ask === 'reduction' ? p.prix * p.t / 100 : p.prix * (100 - p.t) / 100,
  n_identite: (p) => p.form === 'carre+' ? Math.pow(p.base + p.k, 2) : p.form === 'carre-' ? Math.pow(p.base - p.k, 2) : (p.base - p.k) * (p.base + p.k),
  s_arith_terme: (p) => p.u0 + p.n * p.r,
  s_geom_terme: (p) => p.u0 * Math.pow(p.q, p.n),
  s_arith_somme: (p) => { let s = 0; for (let i = 0; i < p.n; i++) s += p.u0 + i * p.r; return s; },
  s_seuil: (p) => { let u = p.u0, n = 0; while (u <= p.seuil) { u *= p.q; n++; } return n; },
  t_reste_puissance: (p) => { let r = 1; for (let i = 0; i < p.n; i++) r = (r * p.a) % p.m; return r; },
  t_recurrence: (p) => { let u = p.u0; for (let i = 0; i < p.n; i++) u = p.a * u + p.b; return u; },
  t_complexe: (p) => p.ask === 'module' ? Math.sqrt(p.a * p.a + p.b * p.b) : p.ask === 're' ? p.a * p.c - p.b * p.d : p.a * p.d + p.b * p.c,
  t_jour: (p) => ['vendredi', 'samedi', 'dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi'][p.n % 7],
  // --- Géométrie ---
  g_perimetre: (p) => 2 * (p.Lcm + p.l),
  g_aire_rect: (p) => p.L * p.l - (p.c || 0) * (p.c || 0),
  g_duree: (p) => (p.h2 * 60 + p.m2) - (p.h1 * 60 + p.m1),
  g_volume_pave: (p) => p.a * p.b * p.c,
  g_angle_triangle: (p) => p.kind === 'quelconque' ? 180 - p.x - p.y : (180 - p.x) / 2,
  g_aire_triangle: (p) => p.b * p.h / 2,
  g_prisme: (p) => p.b * p.h / 2 * p.L,
  g_cylindre: (p) => round(Math.PI * p.r * p.r * p.h, 0),
  g_pyth_hyp: (p) => round(Math.hypot(p.a, p.b), 1),
  g_pyth_cote: (p) => round(Math.sqrt(p.c * p.c - p.a * p.a), 1),
  g_pyramide: (p) => p.kind === 'pyramide' ? p.c * p.c * p.h / 3 : round(Math.PI * p.r * p.r * p.h / 3, 0),
  g_thales: (p) => p.b * p.S / p.s,
  g_trigo_angle: (p) => round(Math.atan(p.h / p.d) / DEG, 0),
  g_trigo_longueur: (p) => round(p.L * (p.f === 'sin' ? Math.sin(p.alpha * DEG) : Math.cos(p.alpha * DEG)), 1),
  g_boule: (p) => round(4 / 3 * Math.PI * Math.pow(p.r, 3), 0),
  g_agrandissement: (p) => p.ask === 'aire' ? p.v * p.k * p.k : p.v * p.k * p.k * p.k,
  g_echelle: (p) => p.cm * p.e / 100,
  g_arc: (p) => round(2 * Math.PI * 6371 * (90 - p.lat) / 360, 0),
  g_milieu: (p) => [(p.xa + p.xb) / 2, (p.ya + p.yb) / 2],
  g_distance: (p) => Math.hypot(p.xb - p.xa, p.yb - p.ya),
  g_vecteur: (p) => p.ask === 'AB' ? [p.xb - p.xa, p.yb - p.ya] : [p.ux + p.vx, p.uy + p.vy],
  g_coef_dir: (p) => (p.yb - p.ya) / (p.xb - p.xa),
  g_ps_coord: (p) => p.ux * p.vx + p.uy * p.vy,
  g_ps_angle: (p) => round(p.nu * p.nv * Math.cos(p.theta * DEG), 6),
  g_alkashi: (p) => round(Math.sqrt(p.b * p.b + p.c * p.c - 2 * p.b * p.c * Math.cos(p.theta * DEG)), 1),
  g_trigo_valeur: (p) => round(p.f === 'cos' ? Math.cos(p.num * Math.PI / p.den) : Math.sin(p.num * Math.PI / p.den), 12),
  g3_distance: (p) => Math.sqrt(sum([0, 1, 2].map((i) => Math.pow(p.B[i] - p.A[i], 2)))),
  g3_ps: (p) => p.u[0] * p.v[0] + p.u[1] * p.v[1] + p.u[2] * p.v[2],
  g3_plan: (p) => -(p.n[0] * p.A[0] + p.n[1] * p.A[1] + p.n[2] * p.A[2]),
  g3_milieu: (p) => [0, 1, 2].map((i) => (p.A[i] + p.B[i]) / 2),
  // --- Fonctions ---
  f_proportion: (p) => p.q1 * p.n2 / p.n1,
  f_tableau: (p) => p.ask === 'total' ? sum(p.ventes) : Math.max(...p.ventes) - Math.min(...p.ventes),
  f_proba_simple: (p) => { const t = sum(p.effectifs); const e = p.effectifs[p.cible]; return (p.pas ? t - e : e) / t; },
  f_proba_vocab: (p) => {
    const fav = { verte: 0, 'rouge ou dorée': p.r + p.d, rouge: p.r, 'dorée': p.d }[p.event];
    const pr = fav / (p.r + p.d);
    return pr === 0 ? 'Impossible' : pr === 1 ? 'Certain' : pr > 0.5 ? 'Probable' : 'Peu probable';
  },
  f_moyenne: (p) => {
    const s = p.valeurs.slice().sort((a, b) => a - b);
    if (p.ask === 'moyenne') return sum(s) / s.length;
    if (p.ask === 'etendue') return s[s.length - 1] - s[0];
    return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
  },
  f_formule: (p) => p.a + p.b * p.n,
  f_image: (p) => p.a * p.x * p.x + p.b * p.x + p.c,
  f_affine_coef: (p) => (p.y2 - p.y1) / (p.x2 - p.x1),
  f_antecedent: (p) => (p.y - p.b) / p.a,
  f_extremum: (p) => p.ask === 'valeur' ? p.beta : p.alpha,
  f_discriminant: (p) => p.b * p.b - 4 * p.a * p.c,
  f_racines: (p) => { const d = p.b * p.b - 4 * p.a * p.c; return Math.max((-p.b - Math.sqrt(d)) / (2 * p.a), (-p.b + Math.sqrt(d)) / (2 * p.a)); },
  f_derivee: (p) => 3 * p.a * p.x * p.x + 2 * p.b * p.x + p.c,
  f_tangente: (p) => { const f = p.a * p.x * p.x + p.b * p.x + p.c; const d = 2 * p.a * p.x + p.b; return f - d * p.x; },
  f_exp: (p) => p.a + p.b - p.c,
  f_croissance_lin: (p) => p.u0 + p.r * p.n,
  f_croissance_exp: (p) => round(p.u0 * Math.pow(1 + p.t / 100, p.n), 0),
  f_quadratique: (p) => p.ask === 'hauteur' ? p.a * p.t * p.t + p.b * p.t + p.c : -p.b / (2 * p.a),
  f_taux_variation: (p) => { const f = (x) => p.a * x * x + p.b * x + p.c; return (f(p.x2) - f(p.x1)) / (p.x2 - p.x1); },
  f_integrale: (p) => p.a * Math.pow(p.k, 3) / 3 + p.b * p.k * p.k / 2 + p.c * p.k,
  f_limite: (p) => p.a / p.c,
  f_ln: (p) => p.a * p.b / p.c,
  f_derivee_seconde: (p) => 12 * p.a * p.x * p.x + 6 * p.b * p.x + 2 * p.c,
  // --- Algorithmique, statistiques, probabilités ---
  a_scratch_distance: (p) => p.n * p.d + (p.d2 ? p.n2 * p.d2 : 0),
  a_scratch_rectangle: (p) => p.R * (p.L + p.l),
  a_scratch_imbrique: (p) => p.n1 * p.n2 + (p.extra ? p.n1 : 0),
  a_scratch_polygone: (p) => p.ask === 'angle' ? 360 / p.n : p.n * p.d,
  a_scratch_reponse: (p) => (p.x * p.a + p.b) * (p.c || 1),
  a_scratch_variable: (p) => { let s = p.init; for (let i = 0; i < p.n; i++) s = p.op === 'add' ? s + p.b : s * p.b; return s; },
  a_scratch_si: (p) => p.x > p.seuil ? p.x * p.a : p.x + p.b,
  a_tableur: (p) => p.ask === 'somme' ? sum(p.cells) : p.ask === 'moyenne' ? sum(p.cells) / p.cells.length : p.cells[0] * p.cells[1],
  a_moyenne_ponderee: (p) => sum(p.valeurs.map((v, i) => v * p.effectifs[i])) / sum(p.effectifs),
  a_proba_tableau: (p) => {
    const [[a, b], [c, d]] = p.t;
    if (p.ask === 'inter') return a / (a + b + c + d);
    if (p.ask === 'cond') return a / (a + b);
    return (a + c) / (a + b + c + d);
  },
  a_python_boucle: (p) => { let s = p.init; for (let i = 1; i <= p.n; i++) s = p.op === 'add' ? s + i * p.k : s + p.k; return s; },
  a_frequence: (p) => round(p.k / p.n, 2),
  a_proba_totale: (p) => round(p.pa * p.pb_a + (1 - p.pa) * p.pb_na, 4),
  a_esperance: (p) => round(sum(p.x.map((x, i) => x * p.p[i])), 4),
  a_python_suite: (p) => { let u = p.u0, n = 0; while (u < p.seuil) { u = p.op === 'mul' ? u * p.q : u + p.q; n++; } return p.ask === 'n' ? n : u; },
  a_tableau_croise: (p) => {
    const [[a, b], [c, d]] = p.t;
    return p.ask === 'cond' ? round(100 * a / (a + b), 1) : round(100 * (a + c) / (a + b + c + d), 1);
  },
  a_point_moyen: (p) => p.ask === 'x' ? sum(p.xs) / p.xs.length : sum(p.ys) / p.ys.length,
  a_ajustement: (p) => round(p.a * p.x + p.b, 1),
  a_python_liste: (p) => p.ask === 'somme' ? sum(p.liste) : p.ask === 'compte' ? p.liste.filter((v) => v > p.seuil).length : p.liste[p.i],
  a_binom_esp: (p) => p.n * p.p / 100,
  a_combinaison: (p) => comb(p.n, p.k),
  a_binom_proba: (p) => round(comb(p.n, p.k) * Math.pow(p.p / 100, p.k) * Math.pow(1 - p.p / 100, p.n - p.k), 3),
  a_arrangement: (p) => fact(p.n) / fact(p.n - p.k)
};
EXT_LOADED.forEach((e) => {
  const extra = require(path.join(__dirname, `seasonal_verify_${e.toLowerCase()}.js`));
  Object.keys(extra).forEach((k) => {
    if (VERIFY[k]) fail(`vérificateur ${k} défini deux fois (seasonal_verify_${e.toLowerCase()}.js)`);
    VERIFY[k] = extra[k];
  });
});

// ---------------------------------------------------------------------------
// Contrôles de texte
// ---------------------------------------------------------------------------
const katexCache = new Map();
function checkKatex(seg, where) {
  if (katexCache.has(seg)) { if (katexCache.get(seg)) fail(`${where} : KaTeX ${katexCache.get(seg)} dans « ${seg} »`); return; }
  let err = '';
  try { katex.renderToString(seg, { throwOnError: true, displayMode: false }); } catch (e) { err = String(e.message || e).slice(0, 120); }
  katexCache.set(seg, err);
  if (err) fail(`${where} : KaTeX ${err} dans « ${seg} »`);
}
const stripCode = (s) => String(s).replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, 'CODE');
function checkText(text, where) {
  if (typeof text !== 'string' || !text.trim()) { fail(`${where} : texte vide`); return; }
  if (/undefined|NaN|\[object|Infinity/.test(text)) fail(`${where} : valeur invalide dans « ${text.slice(0, 120)} »`);
  if (/[\t\b\f\v\r]/.test(text)) fail(`${where} : caractère de contrôle`);
  const s = stripCode(text);
  const parts = s.split('$');
  if (parts.length % 2 === 0) { fail(`${where} : $ non fermé dans « ${s.slice(0, 120)} »`); return; }
  let outside = '';
  parts.forEach((seg, i) => {
    if (i % 2 === 1) {
      if (!seg.trim()) { fail(`${where} : formule vide`); return; }
      checkKatex(seg, where);
      if (/\d\.\d/.test(seg)) fail(`${where} : point décimal en mode math « ${seg} »`);
      if (/\d,\d/.test(seg)) fail(`${where} : virgule sans accolades en mode math « ${seg} »`);
      if (/\d{4,}/.test(seg.replace(/\{,\}\d+/g, ''))) fail(`${where} : nombre de 4 chiffres ou plus sans séparateur de milliers « ${seg} »`);
      const flat = seg.replace(/\\[,;!]/g, '');
      if (/(^|[^\d.,}{])[01]\s*[xyzni](?![a-z])/.test(flat.replace(/\\[a-zA-Z]+/g, ' '))) fail(`${where} : coefficient 1 ou 0 écrit « ${seg} »`);
      if (/\+\s*-|-\s*-/.test(flat)) fail(`${where} : signe mal écrit (+ -, - -) « ${seg} »`);
      if (/[+-]\s*0\s*$/.test(flat) && /[a-z]/.test(flat.replace(/\\[a-zA-Z]+/g, ''))) fail(`${where} : terme nul en fin d'expression « ${seg} »`);
    } else outside += seg + ' ';
  });
  if (/\S {2,}\S/.test(s.replace(/^ +/gm, ''))) fail(`${where} : double espace dans « ${s.slice(0, 160)} »`);
  const prose = outside.split('\n').filter((l) => !/^\s*\|/.test(l)).join('\n');
  const m = prose.match(/[A-Za-zÀ-ÿ0-9)»*][?!;:]/);
  if (m) fail(`${where} : espace manquante avant « ${m[0].slice(-1)} » dans « ${prose.slice(Math.max(0, m.index - 40), m.index + 20)} »`);
}

/** normalisation pour retrouver la réponse dans un corrigé */
function norm(s) {
  let t = String(s).replace(/\$/g, '').replace(/\\left|\\right/g, '').replace(/\\[,;!]|\\ /g, '').replace(/~/g, '');
  for (let i = 0; i < 3; i++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\sqrt\{([^{}]*)\}/g, '√$1');
  return t.replace(/\{,\}/g, ',').replace(/\\times/g, '×').replace(/\^\{([^{}]*)\}/g, '^$1').replace(/\*\*/g, '').replace(/\s+/g, '');
}
function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

/** réponse fausse : dernier nombre de la réponse augmenté de 1 */
function wrongOf(ans) {
  const s = String(ans);
  const re = /\d+/g; let m, last = null;
  while ((m = re.exec(s))) last = m;
  if (!last) return s + '1';
  return s.slice(0, last.index) + String(+last[0] + 1) + s.slice(last.index + last[0].length);
}

function compareExpected(exp, q, where) {
  if (typeof exp === 'string') {
    const got = q.type === 'mcq' ? String(q.options[q.correctIndex]).replace(/\$/g, '').trim() : String(q.answer);
    if (got !== exp) fail(`${where} : recalcul ${exp} ≠ réponse ${got}`);
    return;
  }
  if (Array.isArray(exp)) {
    const m = String(q.answer).match(/^\((.*)\)$/);
    const vals = m ? m[1].split(';').map(plainValue) : [];
    if (vals.length !== exp.length || vals.some((v, i) => !close(v, exp[i]))) fail(`${where} : recalcul (${exp.join(';')}) ≠ réponse ${q.answer}`);
    return;
  }
  if (typeof exp !== 'number' || !isFinite(exp)) { fail(`${where} : recalcul invalide ${exp}`); return; }
  if (q.type === 'mcq') {
    const v = texValue(q.options[q.correctIndex]);
    if (!close(v, exp)) fail(`${where} : recalcul ${exp} ≠ option ${q.options[q.correctIndex]}`);
    q.options.forEach((o, i) => { if (i !== q.correctIndex && close(texValue(o), exp)) fail(`${where} : distracteur égal à la réponse ${o}`); });
  } else {
    const v = plainValue(q.answer);
    if (!close(v, exp)) fail(`${where} : recalcul ${exp} ≠ réponse ${q.answer}`);
  }
}

// ---------------------------------------------------------------------------
// Source : compatibilité Safari et CSP
// ---------------------------------------------------------------------------
SRC_FILES.forEach((file) => {
  const SRC = fs.readFileSync(file, 'utf8');
  const name = path.basename(file);
  if (/\(\?<[=!A-Za-z]/.test(SRC)) fail(`${name} : lookbehind ou groupe nommé (?< interdit (Safari)`);
  if (/\beval\s*\(|new\s+Function\b/.test(SRC)) fail(`${name} : eval / new Function interdits (CSP)`);
  if (/\bimport\s|\bexport\s/.test(SRC)) fail(`${name} : modules interdits (script classique)`);
});

// ---------------------------------------------------------------------------
// Boucle principale
// ---------------------------------------------------------------------------
if (!G || typeof G.generate !== 'function' || typeof G.families !== 'function') {
  console.error('✖ window.MathsSeasonalGenerators absent ou incomplet');
  process.exit(1);
}
const EXPECTED_LEVELS = ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', '1tc', '1techno', 'tale'];
const EXPECTED_DOMAINS = ['nombres', 'geometrie', 'fonctions', 'algo'];
if (JSON.stringify(G.LEVELS) !== JSON.stringify(EXPECTED_LEVELS)) fail('LEVELS inattendu');
if (JSON.stringify(G.DOMAINS) !== JSON.stringify(EXPECTED_DOMAINS)) fail('DOMAINS inattendu');

const allFamilies = new Set();
let totalDraws = 0, totalMcq = 0, pairs = 0;
const table = [];
// Au moins MIN_FAMILIES familles par couple (niveau, domaine) quand toutes les extensions sont chargées
const MIN_FAMILIES = EXT_LOADED.length === EXTENSIONS.length ? 6 : 3;
for (const level of EXPECTED_LEVELS) {
  if (LEVELS_ONLY && !LEVELS_ONLY.includes(level)) continue;
  for (const domain of EXPECTED_DOMAINS.concat((G.EXTRA_DOMAINS || {})[level] || [])) {
    pairs++;
    const where0 = `${level}/${domain}`;
    const fams = G.families(level, domain) || [];
    if (fams.length < MIN_FAMILIES) fail(`${where0} : ${fams.length} famille(s) (${MIN_FAMILIES} attendues)`);
    fams.forEach((f) => { allFamilies.add(f); if (!VERIFY[f]) fail(`${where0} : famille ${f} sans vérificateur VERIFY`); });
    const statements = new Set();
    const seen = new Map();
    let mcq = 0;
    for (let i = 0; i < N; i++) {
      let q;
      try { q = G.generate(level, domain, 'noel-2026'); } catch (e) { fail(`${where0} : exception ${e.stack.split('\n').slice(0, 3).join(' | ')}`); continue; }
      totalDraws++;
      if (!q) { fail(`${where0} : question nulle`); continue; }
      const where = `${where0} [${q.family}]`;
      if (!seen.has(q.family)) seen.set(q.family, q);
      statements.add(q.statement);
      // Forme
      if (q.seasonal !== true) fail(`${where} : seasonal ≠ true`);
      if (!fams.includes(q.family)) fail(`${where} : famille hors de families()`);
      if (!q.params || typeof q.params !== 'object') fail(`${where} : params absent`);
      for (const k of ['title', 'skill', 'statement', 'hint1', 'hint2', 'solution']) if (typeof q[k] !== 'string' || !q[k].trim()) fail(`${where} : champ ${k} manquant`);
      for (const k of ['id', 'chapterId', 'tier']) if (k in q) fail(`${where} : champ ${k} défini (réservé au moteur)`);
      if (q.type === 'mcq') {
        mcq++; totalMcq++;
        if (!Array.isArray(q.options) || q.options.length !== 4) fail(`${where} : 4 options attendues`);
        else {
          const normed = q.options.map((o) => String(o).replace(/\s+/g, ''));
          if (new Set(normed).size !== 4) fail(`${where} : options en double ${q.options.join(' | ')}`);
          if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) fail(`${where} : correctIndex invalide`);
          if (q.answer !== q.options[q.correctIndex]) fail(`${where} : answer ≠ options[correctIndex]`);
          q.options.forEach((o, j) => checkText(String(o), `${where} option ${j}`));
          if (!ENGINE.validateAnswer(q.correctIndex, q)) fail(`${where} : bonne option refusée`);
          if (ENGINE.validateAnswer((q.correctIndex + 1) % 4, q)) fail(`${where} : mauvaise option acceptée`);
        }
      } else if (q.type === 'exact') {
        if (q.options || q.choices) fail(`${where} : options sur une question à saisie`);
        if (typeof q.answer !== 'string' || !q.answer) fail(`${where} : answer texte attendu`);
        else {
          if (/\s|\$|\\/.test(q.answer) || /\d\.\d/.test(q.answer)) fail(`${where} : réponse non brute « ${q.answer} »`);
          if (!ENGINE.validateAnswer(q.answer, q)) fail(`${where} : réponse attendue refusée « ${q.answer} » — ${q.statement.slice(-90)}`);
          if (/\d,\d/.test(q.answer) && !/[x(]/.test(q.answer) && !ENGINE.validateAnswer(q.answer.replace(',', '.'), q)) fail(`${where} : réponse avec point refusée « ${q.answer} »`);
          const w = wrongOf(q.answer);
          if (ENGINE.validateAnswer(w, q)) fail(`${where} : réponse fausse acceptée « ${w} » (attendu ${q.answer})`);
        }
      } else fail(`${where} : type ${q.type} inattendu`);
      // Textes
      checkText(q.statement, `${where} énoncé`);
      checkText(q.hint1, `${where} indice 1`);
      checkText(q.hint2, `${where} indice 2`);
      checkText(q.solution, `${where} corrigé`);
      // Recalcul indépendant
      const V = VERIFY[q.family];
      if (!V) fail(`${where} : aucun vérificateur`);
      else {
        let exp;
        try { exp = V(q.params); } catch (e) { fail(`${where} : vérificateur en erreur ${e.message}`); }
        if (exp !== undefined) compareExpected(exp, q, where);
      }
      // Indices : jamais « = réponse » ; corrigé : se termine par la réponse
      const ansDisp = q.type === 'mcq' ? norm(q.options[q.correctIndex]) : norm(q.answer);
      if (ansDisp) {
        const re = new RegExp(`(?:=|≈|\\\\approx)(${escRe(ansDisp)})(?![\\d,/√^]|×10)`);
        for (const h of ['hint1', 'hint2']) if (re.test(norm(stripCode(q[h])))) fail(`${where} : ${h} donne la réponse ${ansDisp} — ${q[h]}`);
        const tail = norm(q.solution).slice(-140);
        if (!tail.includes(ansDisp)) fail(`${where} : le corrigé ne se termine pas par la réponse ${ansDisp} — …${q.solution.slice(-120)}`);
      }
    }
    if (statements.size < 25) fail(`${where0} : ${statements.size} énoncés distincts sur ${N} (25 attendus)`);
    fams.forEach((f) => { if (!seen.has(f)) fail(`${where0} : famille ${f} jamais tirée`); });
    if (mcq / N > 0.35) fail(`${where0} : ${Math.round(100 * mcq / N)} % de QCM`);
    table.push({ pair: where0, fams, seen, variety: statements.size });
  }
}
if (totalMcq / totalDraws > 0.25) fail(`QCM : ${Math.round(100 * totalMcq / totalDraws)} % au total (25 % au plus)`);
if (!LEVELS_ONLY) for (const f of Object.keys(VERIFY)) if (!allFamilies.has(f)) fail(`vérificateur ${f} sans famille`);

// Maths expertes : complexes et congruences jamais proposés en spécialité seule
for (const f of ['t_complexe', 't_reste_puissance']) {
  for (const d of EXPECTED_DOMAINS) if (G.families('tale', d).includes(f)) fail(`tale/${d} : ${f} réservé aux maths expertes`);
}

// Domaine inconnu : mélange des familles du niveau
for (const level of EXPECTED_LEVELS) {
  const union = new Set(EXPECTED_DOMAINS.flatMap((d) => G.families(level, d)));
  for (let i = 0; i < 60; i++) {
    const q = G.generate(level, 'inconnu', 'noel-2026');
    if (!q || !union.has(q.family)) fail(`${level}/inconnu : question nulle ou famille étrangère au niveau`);
  }
}

if (args.samples) {
  for (const row of table) {
    console.log(`\n=== ${row.pair} (${row.variety} énoncés distincts)`);
    for (const f of row.fams) {
      const q = row.seen.get(f);
      if (q) console.log(`- ${f} : ${q.statement.replace(/\n+/g, ' ').slice(0, 230)} → ${q.type === 'mcq' ? q.options[q.correctIndex] : q.answer}`);
    }
  }
}

if (errors) {
  console.error(`\n✖ ${errors} erreur(s)${errors > MAX_REPORT ? ` (${MAX_REPORT} premières affichées)` : ''}`);
  process.exit(1);
}
console.log(`✔ Générateurs saisonniers (Noël) : ${pairs} couples niveau × domaine, ${allFamilies.size} familles vérifiées, ${totalDraws} questions (${Math.round(100 * totalMcq / totalDraws)} % de QCM), recalcul indépendant, KaTeX et correction acceptée`);
