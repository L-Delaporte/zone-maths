#!/usr/bin/env node
/**
 * Vérifie les calendriers de l'Avent de l'événement « Noël 2026 » (js/data/events_noel_2026.js) :
 *   - format : 24 énigmes par cycle (collège, lycée), jours 1 à 24 dans l'ordre, identifiants
 *     permanents « noel-2026-<cycle>-NN » uniques, champs du « Défi de la semaine » ;
 *   - niveaux et thèmes, quotas de niveaux accessibles ;
 *   - KaTeX valide dans l'énoncé, l'indice et le corrigé ; conventions françaises ;
 *   - réponse affichée cohérente avec la valeur numérique, acceptée par MATHS_DEFIS_UTILS.isCorrect ;
 *   - valeur RECALCULÉE indépendamment (force brute, simulation ou calcul numérique) pour chaque énigme.
 *
 * Usage : node scripts/tests/test_event_advent.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA_FILE = 'js/data/events_noel_2026.js';
const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data/defis.js'), 'utf8'), ctx, { filename: 'defis.js' });
const SRC = fs.readFileSync(path.join(ROOT, DATA_FILE), 'utf8');
vm.runInContext(SRC, ctx, { filename: 'events_noel_2026.js' });
const U = ctx.window.MATHS_DEFIS_UTILS;
const EVENT = (ctx.window.MATHS_EVENT_CONTENT || {})['noel-2026'];

const kctx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'vendor/katex/katex.min.js'), 'utf8'), kctx);
const katex = kctx.katex;

let errors = 0;
let checks = 0;
const fail = msg => { errors++; console.error('✖ ' + msg); };
const ok = (cond, msg) => { checks++; if (!cond) fail(msg); };
const close = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

// ---------------------------------------------------------------------------
// Recalcul indépendant de chaque réponse
// ---------------------------------------------------------------------------
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const sum = arr => arr.reduce((s, x) => s + x, 0);
const digits = n => String(n).split('').map(Number);
function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  return arr.flatMap((x, i) => permutations(arr.filter((_, j) => j !== i)).map(p => [x, ...p]));
}
const simpson = (f, a, b, n = 2000) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
const round = (x, p = 9) => Math.round(x * 10 ** p) / 10 ** p;

const VERIFY = {
  // --- Collège ---
  'noel-2026-college-01': () => { let total = 0, row = 1; for (let r = 0; r < 10; r++) { total += row; row += 2; } return total; },
  'noel-2026-college-02': () => {
    // Plus petit k tel que TOUT tirage de k chaussettes contienne au moins 2 rouges (énumération des compositions)
    const R = 7, V = 5, B = 4;
    return range(1, R + V + B).find(k => {
      for (let r = 0; r <= R; r++) for (let v = 0; v <= V; v++) { const b = k - r - v; if (b >= 0 && b <= B && r < 2) return false; }
      return true;
    });
  },
  'noel-2026-college-03': () => sum(range(1, 24).map(n => sum(digits(n)))),
  'noel-2026-college-04': () => range(0, 30).find(r => 4 * r + 2 * (30 - r) === 96),
  'noel-2026-college-05': () => range(1, 120).filter(t => t % 3 === 0 && t % 4 === 0 && t % 6 === 0).length,
  'noel-2026-college-06': () => {
    // Construction effective du flocon : chaque segment [p, q] est remplacé par 4 segments
    let pts = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2], [0, 0]];
    for (let step = 0; step < 3; step++) {
      const next = [pts[0]];
      for (let i = 0; i + 1 < pts.length; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        const dx = (x2 - x1) / 3, dy = (y2 - y1) / 3;
        const a = [x1 + dx, y1 + dy], b = [x1 + 2 * dx, y1 + 2 * dy];
        const c = [a[0] + dx * 0.5 - dy * Math.sqrt(3) / 2, a[1] + dy * 0.5 + dx * Math.sqrt(3) / 2];
        next.push(a, c, b, [x2, y2]);
      }
      pts = next;
    }
    return pts.length - 1;
  },
  'noel-2026-college-07': () => { const L = 30, l = 20, h = 10; return 2 * (L + h) + 2 * (l + h) + 25; },
  'noel-2026-college-08': () => {
    const sols = range(100, 999).filter(n => { const [c, d, u] = digits(n); return n % 5 === 0 && c + d + u === 12 && c === 2 * d; });
    return sols.length === 1 ? sols[0] : NaN;
  },
  'noel-2026-college-09': () => { const a = 30, b = 8, c = 8; return 2 * (a * b + b * c + a * c) - a * b; },
  'noel-2026-college-10': () => { const perLutinPerMin = 3 / (3 * 3); return range(1, 200).find(n => close(n * perLutinPerMin * 12, 60)); },
  'noel-2026-college-11': () => {
    const sols = range(1, 1000).filter(n => {
      if (n % 2) return false; let r = n / 2;
      if (r % 3) return false; r -= r / 3;
      if (r % 4) return false; r -= r / 4;
      return r === 18;
    });
    return sols.length === 1 ? sols[0] : NaN;
  },
  'noel-2026-college-12': () => { let n = 0; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) n++; return n; },
  'noel-2026-college-13': () => range(0, 100).find(x => (8 + x) * 2 === 20 + x),
  'noel-2026-college-14': () => {
    const P = range(0, 4).map(k => [Math.cos(Math.PI / 2 + (2 * Math.PI * k) / 5), Math.sin(Math.PI / 2 + (2 * Math.PI * k) / 5)]);
    const [A, , C, D] = P; // A, B, C, D, E dans l'ordre
    const u = [C[0] - A[0], C[1] - A[1]], v = [D[0] - A[0], D[1] - A[1]];
    return round((Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI);
  },
  'noel-2026-college-15': () => {
    const sols = [];
    for (let c = 1; c < 1320; c++) for (let k = 1; k < 1380; k++) if (3 * c + 2 * k === 1320 && 2 * c + 3 * k === 1380) sols.push(k);
    return sols.length === 1 ? sols[0] / 100 : NaN;
  },
  'noel-2026-college-16': () => range(1, 30).find(n => sum(range(1, n).map(k => k * k)) === 140),
  'noel-2026-college-17': () => range(1, 24).join('').split('').filter(ch => ch === '1').length,
  'noel-2026-college-18': () => { const s = range(100, 200).filter(n => n % 6 === 5 && n % 8 === 7 && n % 9 === 8); return s.length === 1 ? s[0] : NaN; },
  'noel-2026-college-19': () => round(Math.sqrt(6.5 ** 2 - 2.5 ** 2)),
  'noel-2026-college-20': () => round((1.5 * 10) / 2),
  'noel-2026-college-21': () => {
    // 7 déplacements : on énumère les 2^7 mots et on garde ceux qui ont 4 « est » et 3 « nord »
    let n = 0; for (let m = 0; m < 128; m++) { let north = 0; for (let i = 0; i < 7; i++) north += (m >> i) & 1; if (north === 3) n++; } return n;
  },
  'noel-2026-college-22': () => { let x = 7; for (let i = 0; i < 12; i++) x = x % 2 === 0 ? x / 2 : 3 * x + 1; return x; },
  'noel-2026-college-23': () => { const s = range(1, 100).filter(x => (x + 1) ** 2 - x ** 2 === 7); return s.length === 1 ? s[0] : NaN; },
  'noel-2026-college-24': () => { const s = range(1000, 9999).filter(n => n % 10 !== 0 && +String(n).split('').reverse().join('') === 4 * n); return s.length === 1 ? s[0] : NaN; },

  // --- Lycée ---
  'noel-2026-lycee-01': () => { let total = 0, row = 3; for (let r = 0; r < 20; r++) { total += row; row += 4; } return total; },
  'noel-2026-lycee-02': () => { const ps = permutations([0, 1, 2, 3]); return ps.filter(p => p.every((x, i) => x !== i)).length / ps.length; },
  'noel-2026-lycee-03': () => permutations([0, 1, 2, 3, 4]).filter(p => Math.abs(p.indexOf(0) - p.indexOf(1)) !== 1).length,
  'noel-2026-lycee-04': () => { let best = -Infinity; for (let i = 0; i <= 30000; i++) { const x = i / 1000; best = Math.max(best, x * (60 - 2 * x)); } return round(best); },
  'noel-2026-lycee-05': () => { const s = range(1, 1599).filter(n => n % 2 === 1 && n * (n + 2) === 1599); return s.length === 1 ? 2 * s[0] + 2 : NaN; },
  'noel-2026-lycee-06': () => { let p = 1, n = 0; while (p <= 10) { p *= 4 / 3; n++; } return n; },
  'noel-2026-lycee-07': () => { const jouets = 600, livres = 400, rougesJ = jouets / 4, rougesL = livres / 2; return rougesL / (rougesJ + rougesL); },
  'noel-2026-lycee-08': () => { const P = [[1, 2], [7, 4], [3, 8]]; let s = 0; for (let i = 0; i < 3; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 3]; s += x1 * y2 - x2 * y1; } return Math.abs(s) / 2; },
  'noel-2026-lycee-09': () => { let h = 10; for (let i = 0; i < 2000; i++) h = 0.8 * h + 6; return round(h, 6); },
  'noel-2026-lycee-10': () => { const ages = Array(8).fill(105); const doyen = 9 * 120 - sum(ages); return sum([...ages, doyen]) / 9 === 120 ? doyen : NaN; },
  'noel-2026-lycee-11': () => {
    // Minimum de cassures par programmation dynamique sur toutes les façons de casser un rectangle a × b
    const memo = new Map();
    const f = (a, b) => {
      if (a === 1 && b === 1) return 0;
      const key = a + 'x' + b; if (memo.has(key)) return memo.get(key);
      let best = Infinity;
      for (let i = 1; i < a; i++) best = Math.min(best, 1 + f(i, b) + f(a - i, b));
      for (let j = 1; j < b; j++) best = Math.min(best, 1 + f(a, j) + f(a, b - j));
      memo.set(key, best); return best;
    };
    return f(6, 8);
  },
  'noel-2026-lycee-12': () => { let n = 0; for (let m = 0; m < 1024; m++) { let on = 0; for (let i = 0; i < 10; i++) on += (m >> i) & 1; if (on === 3 && (m & (m >> 1)) === 0) n++; } return n; },
  'noel-2026-lycee-13': () => { const s = []; for (let L = 1; L < 14; L++) for (let l = 1; l <= L; l++) if (2 * (L + l) === 28 && L * l === 48) s.push(L); return s.length === 1 ? s[0] : NaN; },
  'noel-2026-lycee-14': () => {
    const d = t => t ** 3 - 6 * t ** 2 + 15 * t, h = 1e-5;
    let m = Infinity; for (let i = 0; i <= 5000; i++) { const t = i / 1000; m = Math.min(m, (d(t + h) - d(t - h)) / (2 * h)); }
    return round(m, 6);
  },
  'noel-2026-lycee-15': () => { let f = 0, t = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) { t++; if (a === 6 || b === 6 || c === 6) f++; } return f / t; },
  'noel-2026-lycee-16': () => { let cents = 0, depot = 1; for (let day = 1; day <= 24; day++) { cents += depot; depot *= 2; } return cents / 100; },
  'noel-2026-lycee-17': () => { const ways = n => (n < 0 ? 0 : n === 0 ? 1 : ways(n - 1) + ways(n - 2)); return ways(10); },
  'noel-2026-lycee-18': () => {
    // Cône de hauteur 1 et de rayon 1 : rayon à la hauteur z (depuis la base) = 1 − z
    const area = z => Math.PI * (1 - z) ** 2;
    return round(simpson(area, 0, 0.5) / simpson(area, 0, 1));
  },
  'noel-2026-lycee-19': () => range(2, 360).filter(s => 360 % s === 0 && 360 / s >= 2).length,
  'noel-2026-lycee-20': () => {
    const ronde = range(1, 24); let i = 0, stays = true;
    while (ronde.length > 1) {
      if (stays) i = (i + 1) % ronde.length; else { ronde.splice(i, 1); if (i >= ronde.length) i = 0; }
      stays = !stays;
    }
    return ronde[0];
  },
  'noel-2026-lycee-21': () => { let m = 1, h = 0; while (m >= 0.01) { m *= 0.9; h++; } return h; },
  'noel-2026-lycee-22': () => round(simpson(x => 4 * x - x * x, 0, 4)),
  'noel-2026-lycee-23': () => range(0, 100).find(s => { let e = 0; for (let face = 1; face <= 6; face++) e += ((face === 6 ? s : face >= 4 ? 2 : 0) - 2) / 6; return Math.abs(e) < 1e-12; }),
  'noel-2026-lycee-24': () => { let f = 1n; for (let k = 2n; k <= 2026n; k++) f *= k; const s = f.toString(); return s.length - s.replace(/0+$/, '').length; }
};

// ---------------------------------------------------------------------------
// Format, KaTeX, conventions
// ---------------------------------------------------------------------------
function checkMath(label, text) {
  const s = String(text || '');
  const stripped = s.replace(/\$[^$\n]+?\$/g, '');
  ok(!/\$/.test(stripped), `${label} : « $ » orphelin`);
  for (const m of s.matchAll(/\$([^$\n]+?)\$/g)) {
    const tex = m[1];
    try {
      katex.renderToString(tex, { throwOnError: true });
      checks++;
    } catch (e) {
      fail(`${label} : KaTeX invalide « ${tex.slice(0, 60)} » (${e.message.slice(0, 80)})`);
    }
    ok(!/\d\.\d/.test(tex), `${label} : point décimal dans « ${tex} » (écrire {,})`);
  }
  ok(!/\d\.\d/.test(stripped), `${label} : point décimal hors formule`);
  ok(!/(^|[^\\])\\n(?![a-zA-Z])/.test(s), `${label} : « \\n » littéral`);
  ok(!/[\t\f\v\b\r]/.test(s), `${label} : caractère de contrôle (antislash LaTeX non doublé ?)`);
  ok(!/https?:\/\/|www\./i.test(s), `${label} : lien externe interdit`);
  // Espace avant ; : ? ! dans le texte (hors formules)
  const bad = stripped.match(/[^\s  ][;:?!]/);
  ok(!bad, `${label} : espace manquante avant la ponctuation « ${bad && bad[0]} »`);
  // Gras : **…** bien fermé, sans astérisque à l'intérieur (formatDefiText)
  ok((s.match(/\*\*/g) || []).length % 2 === 0, `${label} : « ** » non fermé`);
  ok(!/^\s+\S/m.test(s), `${label} : ligne indentée (non rendue par formatDefiText)`);
}

/** Nombres d'un texte (formules comprises), sous la forme « 7,5 », « 3/8 » ou « 120 ». */
function numbersIn(text) {
  const t = String(text || '')
    .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, ' $1/$2 ')
    .replace(/\{,\}/g, ',')
    .replace(/(\d)(?:\\,|[   ])(?=\d{3}\b)/g, '$1');
  return new Set((t.match(/\d+(?:,\d+)?(?:\/\d+)?/g) || []));
}

const LEVELS = {
  college: ['Dès la 6e', 'Dès la 5e', 'Dès la 4e', 'Dès la 3e'],
  lycee: ['Dès la 2nde', 'Dès la 1re', 'En terminale']
};
const EASY = { college: ['Dès la 6e', 'Dès la 5e'], lycee: ['Dès la 2nde', 'Dès la 1re'] };

ok(U && typeof U.isCorrect === 'function', 'window.MATHS_DEFIS_UTILS absent');
ok(EVENT && EVENT.advent && typeof EVENT.advent === 'object', 'window.MATHS_EVENT_CONTENT[\'noel-2026\'].advent absent');
ok(!/\(\?<[!=]/.test(SRC), `${DATA_FILE} : lookbehind incompatible avec Safari < 16.4`);
ok(!/^\s*(import|export)\s/m.test(SRC), `${DATA_FILE} : script classique attendu (pas de module)`);

const ids = new Set();
let total = 0;
const advent = (EVENT && EVENT.advent) || {};
ok(Object.keys(advent).sort().join(',') === 'college,lycee', `cycles attendus : college, lycee (trouvés : ${Object.keys(advent).join(', ')})`);
for (const cycle of ['college', 'lycee']) {
  const list = advent[cycle];
  ok(Array.isArray(list), `cycle ${cycle} absent`);
  if (!Array.isArray(list)) continue;
  ok(list.length === 24, `${cycle} : ${list.length} énigmes (24 attendues)`);
  const themes = new Set();
  list.forEach((d, i) => {
    const label = `${cycle} jour ${i + 1} (${d && d.id})`;
    for (const k of ['id', 'title', 'level', 'theme', 'statement', 'answer', 'hint', 'solution']) {
      ok(typeof d[k] === 'string' && d[k].trim().length > 0, `${label} : champ « ${k} » manquant`);
    }
    const allowed = ['id', 'day', 'title', 'level', 'theme', 'statement', 'answer', 'value', 'unit', 'format', 'hint', 'solution'];
    Object.keys(d).forEach(k => ok(allowed.includes(k), `${label} : champ inconnu « ${k} »`));
    ok(d.day === i + 1, `${label} : day = ${d.day}, ${i + 1} attendu (jours dans l'ordre)`);
    ok(/^noel-2026-(college|lycee)-\d{2}$/.test(d.id), `${label} : identifiant attendu « noel-2026-<cycle>-NN »`);
    ok(d.id === `noel-2026-${cycle}-${String(i + 1).padStart(2, '0')}`, `${label} : l'identifiant ne correspond pas au cycle et au jour`);
    ok(!ids.has(d.id), `${label} : identifiant en double`);
    ids.add(d.id);
    ok(LEVELS[cycle].includes(d.level), `${label} : niveau « ${d.level} » inconnu pour le ${cycle}`);
    ok(/^[A-ZÉ][a-zéèêàç]+( [a-zéèêàç]+)*$/.test(d.theme), `${label} : thème « ${d.theme} » mal formé`);
    themes.add(d.theme);
    ok(typeof d.value === 'number' && Number.isFinite(d.value), `${label} : value numérique manquante`);
    ok(d.solution.length >= 80, `${label} : corrigé trop court`);
    ok(d.solution.includes('\n'), `${label} : corrigé à rédiger sur plusieurs lignes`);
    ok(d.hint !== d.solution && d.hint.length < d.solution.length, `${label} : l'indice doit être plus court que le corrigé`);
    ok(!/\./.test(d.answer), `${label} : la réponse affichée doit utiliser la virgule décimale`);
    ok(close(U.parseAnswer(d.answer), d.value), `${label} : réponse affichée « ${d.answer} » ≠ value ${d.value}`);
    ok(U.isCorrect(d.answer, d), `${label} : le correcteur refuse la réponse attendue`);
    ok(U.isCorrect(d.unit ? `${d.answer} ${d.unit}` : ` ${d.answer} `, d), `${label} : le correcteur refuse la réponse suivie de l'unité`);
    ok(U.isCorrect(String(d.value).replace('.', ','), d) || /\//.test(d.answer), `${label} : le correcteur refuse la valeur décimale`);
    ok(!U.isCorrect(String(d.value + 1), d), `${label} : le correcteur accepte une mauvaise réponse`);
    if (d.unit !== undefined) ok(typeof d.unit === 'string' && /^[a-zéèêàùç²³€%°]+$/i.test(d.unit), `${label} : unité « ${d.unit} » non reconnue par le correcteur`);
    if (d.format !== undefined) ok(d.format === 'fraction', `${label} : format inconnu « ${d.format} »`);
    if (/\//.test(d.answer)) {
      ok(d.format === 'fraction', `${label} : réponse fractionnaire sans format: 'fraction'`);
      const [p, q] = d.answer.split('/').map(Number);
      const g = (a, b) => (b ? g(b, a % b) : a);
      ok(Number.isInteger(p) && Number.isInteger(q) && q > 1 && g(Math.abs(p), q) === 1, `${label} : fraction « ${d.answer} » non irréductible`);
    }
    // L'indice ne doit pas livrer la réponse (sauf si ce nombre figure déjà dans l'énoncé)
    const key = d.answer.replace(/[\s  ]/g, '');
    ok(!numbersIn(d.hint).has(key) || numbersIn(d.statement).has(key), `${label} : l'indice contient la réponse ${d.answer}`);
    ok(numbersIn(d.solution).has(key), `${label} : le corrigé ne mentionne pas la réponse ${d.answer}`);
    const v = VERIFY[d.id];
    ok(typeof v === 'function', `${label} : aucun recalcul indépendant dans VERIFY`);
    if (typeof v === 'function') {
      const got = v();
      ok(typeof got === 'number' && Math.abs(got - d.value) < 1e-6 * Math.max(1, Math.abs(d.value)), `${label} : recalcul = ${got}, contenu = ${d.value}`);
    }
    for (const k of ['title', 'statement', 'hint', 'solution']) checkMath(`${label} (${k})`, d[k]);
    if (cycle === 'college') ok(!/python/i.test(d.statement + d.hint + d.solution), `${label} : Python réservé au lycée (Scratch au collège)`);
    ok(!/maths-et-tiques|mathsmentales|kwyk|labomep|wikipedia/i.test(JSON.stringify(d)), `${label} : mention d'un site tiers`);
    ok(!/galette|épiphanie|crèche|jésus|nativité/i.test(JSON.stringify(d)), `${label} : thème hors sujet ou non laïque`);
    total++;
  });
  const easy = list.filter(d => EASY[cycle].includes(d.level)).length;
  if (cycle === 'college') ok(easy >= 12, `college : ${easy} énigmes dès la 6e ou la 5e (12 au minimum)`);
  else ok(easy > 12, `lycee : ${easy} énigmes dès la 2nde ou la 1re (majorité attendue)`);
  ok(themes.size >= 6, `${cycle} : seulement ${themes.size} thèmes différents`);
  const finale = list[23];
  ok(finale && /grand final/i.test(finale.title + finale.statement), `${cycle} : l'énigme du 24 doit être annoncée comme grand final`);
  const titles = new Set(list.map(d => d.title));
  ok(titles.size === list.length, `${cycle} : titres en double`);
}
Object.keys(VERIFY).forEach(id => ok(ids.has(id), `VERIFY : ${id} ne correspond à aucune énigme`));

if (errors) {
  console.error(`\n✖ Calendriers de l'Avent : ${errors} erreur(s) sur ${checks} vérifications`);
  process.exit(1);
}
console.log(`✔ Calendriers de l'Avent (Noël 2026) : ${total} énigmes, ${checks} vérifications (collège et lycée, 24 jours chacun)`);
