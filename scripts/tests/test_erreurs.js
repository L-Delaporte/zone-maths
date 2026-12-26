#!/usr/bin/env node
/**
 * « Trouver l'erreur » (js/erreursCollege.js, js/erreursLycee.js) — usage : node scripts/tests/test_erreurs.js [N=150] [--only=4N5] [--samples]
 *
 * Contrôle indépendant du générateur : les lignes affichées sont lues par un petit analyseur (sans eval), évaluées, et le rang
 * de la première ligne fausse est retrouvé. Type « calcul » : les lignes doivent être égales à la première. Type « relations » :
 * chaque égalité ou inégalité est vraie ou fausse, avec les valeurs v. Type « equivalence » :
 * chaque ligne doit être vraie pour les mêmes valeurs de x que la première. Une ligne { c: null } ne se calcule pas : elle est tenue pour vraie.
 * Le résultat juste, le travail corrigé, KaTeX, les indices et le correcteur du site sont vérifiés aussi.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createSandbox } = require('./load_site');

const args = process.argv.slice(2);
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 150;
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const SAMPLES = args.includes('--samples');
const ROOT = path.resolve(__dirname, '..', '..');

// ---------------------------------------------------------------------------
// Analyseur : nombres, lettres (valeurs v), + - × ÷ fractions, puissances, racines, fonctions, produit sous-entendu
// ---------------------------------------------------------------------------
const FN = {
  cos: (x) => Math.cos(x * Math.PI / 180), sin: (x) => Math.sin(x * Math.PI / 180), tan: (x) => Math.tan(x * Math.PI / 180),
  ln: Math.log, exp: Math.exp, abs: Math.abs, sqrt: Math.sqrt,
  premier: (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return 0; return n > 1 ? 1 : 0; },
  grandPremier: (n) => { let g = 1; for (let d = 2; n > 1; d++) while (n % d === 0) { g = d; n /= d; } return g; },
  mod: (a, b) => ((a % b) + b) % b, pgcd: (a, b) => { while (b) [a, b] = [b, a % b]; return a; },
  binom: (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
};
const clean = (s) => s.replace(/\{,\}/g, '.').replace(/\\binom\{([^{}]*)\}\{([^{}]*)\}/g, 'binom($1;$2)').replace(/\\d?frac/g, '\\frac')
  .replace(/\\(?:big|Big|left|right)\b/g, '').replace(/\^\{?\\circ\}?/g, '').replace(/\\widehat\{(\w+)\}/g, ' $1 ')
  .replace(/\\(?:overrightarrow|vec|mathcal|text)\{([^{}]*)\}/g, ' $1 ').replace(/\\(?:,|;|!|quad)/g, '').replace(/~/g, '')
  .replace(/\\times|\\cdot/g, '*').replace(/\\div/g, '/').replace(/\\pi/g, ' pi ').replace(/\\e(?![a-z])|\\mathrm\{e\}/g, ' e ')
  .replace(/\\(cos|sin|tan|ln|sqrt|frac)\b/g, ' $1 ').replace(/\\(leqslant|leq|le)\b/g, '≤').replace(/\\(geqslant|geq|ge)\b/g, '≥').replace(/\\approx/g, '≈').replace(/\\neq/g, '≠');

function evaluate(src, v, radians) {
  const s = clean(src);
  const names = Object.keys(v).concat(Object.keys(FN), 'pi', 'frac').sort((a, b) => b.length - a.length);
  const toks = [];
  for (let i = 0; i < s.length;) {
    if (/\s/.test(s[i])) { i++; continue; }
    const num = /^\d+(?:\.\d+)?/.exec(s.slice(i));
    if (num) { toks.push({ n: +num[0] }); i += num[0].length; continue; }
    const name = names.find((k) => s.startsWith(k, i) && !(k.length > 1 && /[a-z]/.test(k) && /[a-z]/.test(s[i + k.length] || '') && FN[k]));
    if (name) { toks.push({ id: name }); i += name.length; continue; }
    if (s[i] === 'e') { toks.push({ n: Math.E }); i++; continue; }
    if ('+-*/^(){}[]|;'.includes(s[i])) { toks.push({ p: s[i] }); i++; continue; }
    throw new Error(`« ${s[i]} » dans « ${src} »`);
  }
  let p = 0;
  const is = (c) => toks[p] && toks[p].p === c;
  const eat = (c) => { if (!is(c)) throw new Error(`« ${c} » attendu dans « ${src} »`); p++; };
  const group = () => { eat('{'); const x = sum(); eat('}'); return x; };
  function sum() {
    let x = term();
    while (is('+') || is('-')) { const m = is('-'); p++; const y = term(); x = m ? x - y : x + y; }
    return x;
  }
  const starts = () => toks[p] && (toks[p].id || toks[p].n !== undefined || is('(') || is('[') || is('{'));
  function term() {
    let x = signed();
    for (;;) {
      if (is('*')) { p++; x *= signed(); } else if (is('/')) { p++; x /= signed(); } else if (starts()) x *= power(); else return x;
    }
  }
  function signed() { if (is('-')) { p++; return -signed(); } if (is('+')) { p++; return signed(); } return power(); }
  function power() {
    const x = atom();
    if (!is('^')) return x;
    p++;
    if (is('{')) return x ** group();
    const m = is('-'); if (m) p++;
    const y = atom();
    return x ** (m ? -y : y);
  }
  function atom() {
    const t = toks[p];
    if (!t) throw new Error(`fin inattendue de « ${src} »`);
    if (t.n !== undefined) { p++; return t.n; }
    for (const [a, b] of ['()', '[]', '{}', '||']) if (is(a)) { p++; const x = sum(); eat(b); return a === '|' ? Math.abs(x) : x; }
    p++;
    if (t.id === 'pi') return Math.PI;
    if (t.id === 'frac') { const a = group(); return a / group(); }
    const val = v[t.id] !== undefined ? v[t.id] : FN[t.id];
    if (typeof val !== 'function') return val;
    let a;
    if (is('^')) { p++; const e = is('{') ? group() : atom(); return call(val, t.id) ** e; }
    return call(val, t.id);
  }
  function call(fn, id) {
    const list = [];
    if (is('(')) { p++; list.push(sum()); while (is(';')) { p++; list.push(sum()); } eat(')'); } else if (is('{')) list.push(group()); else list.push(power());
    if (radians && /^(cos|sin|tan)$/.test(id)) return Math[id](list[0]);
    return fn(...list);
  }
  const x = sum();
  if (p < toks.length) throw new Error(`reste après « ${src} »`);
  return x;
}
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));

/** Vrai si toutes les relations d'une chaîne a = b < c sont vraies ; « A ou B » : l'une des deux. */
function holds(rel, v, radians) {
  if (/ ou /.test(rel)) return rel.split(' ou ').some((part) => holds(part, v, radians));
  const parts = clean(rel.replace(/^\s*\\mathcal\{A\}\s*=/, '')).split(/([=<>≤≥≈≠])/);
  if (parts.length < 3) throw new Error(`aucune relation dans « ${rel} »`);
  const val = parts.map((x, i) => (i % 2 ? x : evaluate(x, v, radians)));
  for (let i = 1; i < val.length; i += 2) {
    const [a, op, b] = [val[i - 1], val[i], val[i + 1]];
    const digits = (/\.(\d+)\s*$/.exec(parts[i + 1]) || ['', ''])[1].length;
    const ok = { '=': near(a, b), '≈': Math.abs(a - b) <= 0.5001 * 10 ** -digits, '<': a < b && !near(a, b), '>': a > b && !near(a, b), '≤': a <= b || near(a, b), '≥': a >= b || near(a, b), '≠': !near(a, b) }[op];
    if (!ok) return false;
  }
  return true;
}
const XS = [-3, -0.5, 1, 2, 4.5];
const firstMath = (t) => (/\$([^$]+)\$/.exec(t) || [])[1];
/** Relation d'une ligne : « $x = 1$ ou $x = 2$ » est lue en entier. */
const rel = (l) => l.c || (/\$ ou \$/.test(l) ? l.replace(/\$/g, '') : firstMath(l));

function check(e) {
  const out = [];
  const { xs, lettre = 'x', dyn, radians, ...values } = e.v || {};
  const list = xs || (e.type === 'calcul' ? XS : null);
  const envs = list ? list.map((x) => Object.assign({ [lettre]: x }, values, dyn && dyn(x))) : [values];
  const rad = !!radians;
  const truth = e.lignes.map((l, i) => {
    if (l.c === null) return true;
    if (e.type === 'calcul') {
      const value = (k, env) => evaluate((e.lignes[k].c || firstMath(e.lignes[k])).replace(/^\s*=/, ''), env, rad);
      return envs.every((env) => near(value(0, env), value(i, env)));
    }
    if (e.type === 'equivalence') return envs.every((env) => holds(rel(e.lignes[0]), env, rad) === holds(rel(l), env, rad));
    return envs.every((env) => holds(rel(l), env, rad));
  });
  const rank = truth.indexOf(false) + 1;
  if (rank !== e.fausse) out.push(`première ligne fausse : ${rank} trouvé, ${e.fausse} annoncé [${truth}]`);
  const intervalle = /^([\[\]])(\S+) ; (\S+)([\[\]])$/.exec(String(e.reponse));
  if (intervalle) {
    const [, g, lo, hi, d] = intervalle, borne = (t) => (/infty/.test(t) ? (t[0] === '-' ? -Infinity : Infinity) : +t.replace(',', '.'));
    const dedans = (x) => (g === '[' ? x >= borne(lo) : x > borne(lo)) && (d === ']' ? x <= borne(hi) : x < borne(hi));
    if (!envs.every((env) => dedans(env[lettre]) === holds(rel(e.lignes[0]), env, rad))) out.push(`ensemble des solutions faux : ${e.reponse}`);
  } else if (e.reponse !== undefined) {
    const ans = (x) => String(x).replace(/(\d),(\d)/g, '$1.$2');
    const target = e.cible !== undefined ? e.cible : (e.lignes[0].c || firstMath(e.lignes[0]));
    const tol = e.arrondi || 0;
    envs.forEach((env) => {
      const a = evaluate(ans(e.reponse), env, rad), b = evaluate(target, env, rad);
      if (tol ? Math.abs(a - b) > tol + 1e-9 : !near(a, b)) out.push(`résultat juste : ${a} annoncé, ${b} recalculé`);
    });
  }
  return { out: [...new Set(out)], envs, rad };
}

// ---------------------------------------------------------------------------
const sandbox = createSandbox();
const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]+)/g)].map((m) => m[1])
  .concat('js/geometryFigures.js', 'js/generatorsCore.js', 'js/adaptiveEngine.js', 'js/erreursCollege.js', 'js/erreursLycee.js');
files.filter((f) => fs.existsSync(path.join(ROOT, f))).forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f }));
const G = sandbox.window.MathsGenerators, ENGINE = sandbox.window.MathsAdaptiveEngine;
const kCtx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'vendor/katex/katex.min.js'), 'utf8'), kCtx);
const chapters = sandbox.window.MATHS_CHAPTERS.map((c) => c.id).filter((id) => typeof G['erreur_' + id] === 'function' && (!ONLY.length || ONLY.includes(id)));
const orphan = Object.keys(G).filter((k) => /^erreur_/.test(k) && !sandbox.window.MATHS_CHAPTERS.some((c) => 'erreur_' + c.id === k));

const errors = new Map();
const err = (id, msg, q) => { const k = `${id} · ${msg.replace(/-?\d+(?:[.,]\d+)?/g, '#')}`; if (!errors.has(k)) errors.set(k, { n: 0, msg: `${id} · ${msg}`, q }); errors.get(k).n++; };
orphan.forEach((k) => err(k, 'chapitre inconnu'));
let total = 0, corrections = 0, unread = new Set();
for (const id of chapters) {
  const seen = new Set();
  const forms = new Set();
  for (let i = 0; i < N; i++) {
    const tier = 2 + (i % 2);
    let q;
    try { q = G._polishQuestion(G._errorQuestion(G['erreur_' + id](tier), id, tier)); } catch (e) { err(id, `exception : ${e.message}`); continue; }
    if (!q) { err(id, 'aucune question'); continue; }
    total++;
    seen.add(q.statement); forms.add(q._erreur.corriger);
    if (SAMPLES && i < 2) console.log(`\n### ${id} — ${q.title}\n${q.statement}\n→ ${q.answer}\nIndices : ${q.hint1} / ${q.hint2}\n${q.solution}`);
    const all = [q.title, q.statement, q.hint1, q.hint2, q.solution];
    if (all.some((t) => typeof t !== 'string' || !t || /undefined|NaN|\bnull\b|\[object|Infinity/.test(t))) err(id, 'texte manquant ou « undefined »', q);
    if (q.hint1 === q.hint2) err(id, 'indices identiques', q);
    if (/\+ -|- -|(^|[^\d])1x|(^|[^\d.,}])0x|\+ 0\$/.test(q.statement + q.solution)) err(id, 'écriture maladroite (« + - », « 1x », « + 0 »)', q);
    all.join('\n').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/\$\$?([^$]+)\$\$?/g, (m, tex) => { try { kCtx.katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }); } catch (e) { err(id, `KaTeX : ${tex}`, q); } return ''; });
    let res;
    try { res = check(q._erreur); } catch (e) { err(id, `lecture : ${e.message}`, q); continue; }
    res.out.forEach((m) => err(id, m, q));
    // Travail corrigé : chaque égalité lisible doit être vraie, telle que le site l'affiche
    if (q._erreur.type !== 'equivalence') for (const m of ENGINE.formatSolutionWithInitialExpr(q.statement, q.solution).split('**Travail corrigé.**')[1].matchAll(/\$([^$]+)\$/g)) {
      if (!/[=<>]|approx/.test(m[1]) || /^\s*=/.test(m[1])) continue;
      let ok;
      try { ok = res.envs.every((env) => holds(m[1], env, res.rad)); } catch (e) { unread.add(`${id} : ${m[1]}`); continue; }
      corrections++;
      if (!ok) err(id, `travail corrigé faux : ${m[1]}`, q);
    }
    const verdict = (a) => { const r = ENGINE.validateAnswer(String(a), q); return r === true || (r && (r.isCorrect || r.correct)) || false; };
    if (!verdict(q.answer)) err(id, `réponse attendue refusée : ${q.answer}`, q);
    if (!q._erreur.corriger && verdict(q._erreur.fausse + 1)) err(id, 'mauvais numéro accepté', q);
    if (!q._erreur.corriger && q._erreur.lignes.length < 2) err(id, 'une seule ligne', q);
  }
  if (seen.size < Math.min(20, N / 5)) err(id, `peu de variété : ${seen.size} énoncés`);
}
// Reprise d'une expression de l'énoncé dans le corrigé : une expression à calculer, jamais une donnée ni un autre nombre
[['Pour $x = 5$, calculer.', 'On trouve $x = 6$.', 'On trouve $x = 6$.'], ['$AB = 12\\text{ cm}$', '$AB = AC$', '$AB = AC$'],
  ['Calculer $A = \\frac{1}{2} + 3$.', '$A = \\frac{7}{2}$', '$A = \\frac{1}{2} + 3 = \\frac{7}{2}$'], ['Simplifier $A = \\frac{54}{45}$.', '$A = \\frac{6}{5}$', '$A = \\frac{54}{45} = \\frac{6}{5}$']
].forEach(([st, sol, want]) => { const got = ENGINE.formatSolutionWithInitialExpr(st, sol); if (got !== want) err('corrigé', `« ${st} » : ${got}`); });

console.log(`« Trouver l'erreur » : ${chapters.length} chapitres, ${total} questions, ${corrections} égalités corrigées vérifiées.`);
if (unread.size) console.log(`Corrections non lues (${unread.size}) :\n  ${[...unread].slice(0, SAMPLES ? 60 : 8).join('\n  ')}`);
if (errors.size) {
  [...errors.values()].forEach((e) => console.log(`✗ ${e.msg} (${e.n} fois)${e.q ? `\n    ${e.q.statement.replace(/\n+/g, ' | ').slice(0, 420)}` : ''}`));
  process.exit(1);
}
console.log('✓ Tout est cohérent.');
