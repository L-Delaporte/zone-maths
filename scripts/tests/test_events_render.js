#!/usr/bin/env node
/**
 * Rendu réel des questions de fête (js/seasonalGenerators.js) par le chemin de l'application :
 * corrigé reformulé par le moteur (formatSolutionWithInitialExpr), puis MathsRenderer.markdownToHtml
 * (blocs Scratch et Python, tableaux, gras, formules) — mêmes contrôles que test_audit_renderer.js.
 * Et les énigmes du calendrier : uniquement la mise en forme prise en charge par formatDefiText.
 * Usage : node scripts/tests/test_events_render.js [--n=150]
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const N = parseInt((process.argv.find(a => a.startsWith('--n=')) || '--n=150').slice(4), 10);
const ctx = {
  console, URLSearchParams, Date, Math, JSON,
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  document: {
    addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
    createElement: () => ({ style: {}, appendChild() {}, setAttribute() {}, classList: { add() {}, remove() {} } }),
    body: { appendChild() {} }, documentElement: { style: {}, setAttribute() {}, removeAttribute() {}, hasAttribute: () => false }
  },
  navigator: { userAgent: 'node' }, location: { hostname: 'x', search: '' }
};
ctx.window = ctx;
ctx.self = ctx;
vm.createContext(ctx);
['js/mathRenderer.js', 'js/flashQuizGenerator.js', 'js/data/chapters.js', 'js/data/chapters_lycee.js', 'js/generatorsCore.js',
  'js/adaptiveEngine.js', 'js/seasonalGenerators.js', 'js/seasonalGeneratorsCollege.js', 'js/seasonalGeneratorsLyceeA.js', 'js/seasonalGeneratorsLyceeB.js', 'js/data/events_noel_2026.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }));
const md = t => ctx.MathsRenderer.markdownToHtml(t);
const G = ctx.MathsSeasonalGenerators;
const A = ctx.MathsAdaptiveEngine;

let failures = 0;
let checks = 0;
const seenFail = new Set();
function check(label, ok, detail) {
  checks++;
  if (ok) return;
  failures++;
  const key = label.replace(/\d+/g, '#');
  if (seenFail.has(key) || seenFail.size > 40) return;
  seenFail.add(key);
  console.error(`✖ ${label}${detail === undefined ? '' : `\n    ${String(detail).slice(0, 300).replace(/\n/g, '⏎')}`}`);
}

const HTML_TAGS = new Set('a b i u p br hr em strong small sub sup span div code pre kbd mark img ul ol li table thead tbody tr td th h1 h2 h3 h4 h5 h6 blockquote details summary section figure figcaption label button input select option'.split(' '));
const SVG_TAGS = new Set('svg g text tspan line polyline polygon path rect circle ellipse defs marker stop linearGradient radialGradient pattern clipPath foreignObject title desc use symbol'.split(' '));
const TAG_RE = /<\/?([a-zA-Z][^\s/>]*)/g;
const FORMULA_RE = /\$\$[\s\S]+?\$\$|\$[^$]+?\$/g;

function audit(text, where) {
  const out = md(text);
  for (const svg of out.match(/<svg[\s\S]*?<\/svg>/g) || []) {
    for (const m of svg.matchAll(TAG_RE)) check(`${where} : balise inconnue dans une figure <${m[1]}`, SVG_TAGS.has(m[1]), m[0]);
  }
  const plain = out.replace(/<svg[\s\S]*?<\/svg>|<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>/g, ' ');
  for (const m of plain.matchAll(TAG_RE)) check(`${where} : balise inconnue <${m[1]}`, HTML_TAGS.has(m[1]), text);
  for (const m of plain.matchAll(FORMULA_RE)) check(`${where} : « < » brut dans une formule`, !m[0].includes('<'), m[0]);
  const visible = plain.replace(/<[^>]+>/g, ' ');
  check(`${where} : marque Markdown restée visible (\`\`\` ou **)`, !/```|\*\*/.test(visible), visible.slice(0, 300));
  check(`${where} : jeton interne resté visible`, !/%%%|MATH_CODE_BLOCK/.test(out), out.slice(0, 300));
  check(`${where} : dollars déséquilibrés`, (plain.replace(/\\\$/g, '').match(/\$/g) || []).length % 2 === 0, plain.slice(0, 300));
  return out;
}

const pairs = [];
G.LEVELS.forEach(level => G.DOMAINS.concat((G.EXTRA_DOMAINS || {})[level] || []).forEach(domain => pairs.push([level, domain])));
const scratchSeen = new Set();
let draws = 0;
for (const [level, domain] of pairs) {
  for (let i = 0; i < N; i++) {
    const q = G.generate(level, domain, 'noel-2026');
    draws++;
    const where = `${level}/${domain} [${q.family}]`;
    const stOut = audit(q.statement, `${where} énoncé`);
    audit(q.hint1, `${where} indice 1`);
    audit(A._secondHint ? A._secondHint(q) || q.hint2 : q.hint2, `${where} indice 2`);
    audit(A.formatSolutionWithInitialExpr(q.statement, q.solution), `${where} corrigé`);
    (q.options || []).forEach((o, k) => audit(o, `${where} option ${k}`));
    if (/```scratch/.test(q.statement)) {
      scratchSeen.add(q.family);
      check(`${where} : script Scratch rendu en blocs`, /scratch/i.test(stOut) && !/math-code-block/.test(stOut), stOut.slice(0, 300));
      check(`${where} : Scratch seulement au collège`, ['6eme', '5eme', '4eme', '3eme'].includes(level));
    }
    if (/```python/.test(q.statement)) {
      check(`${where} : Python rendu en bloc de code`, /data-lang="python"/.test(stOut), stOut.slice(0, 300));
      check(`${where} : Python seulement au lycée`, !['6eme', '5eme', '4eme', '3eme'].includes(level));
    }
  }
}
check('Au moins une famille Scratch rendue', scratchSeen.size > 0);

// Énigmes du calendrier : formatDefiText ne gère que paragraphes, listes « - », gras et formules
const adv = ctx.MATHS_EVENT_CONTENT['noel-2026'].advent;
for (const cycle of Object.keys(adv)) {
  for (const r of adv[cycle]) {
    for (const k of ['statement', 'hint', 'solution']) {
      const t = r[k];
      check(`${r.id} ${k} : pas de bloc de code ni de tableau (non rendus par le calendrier)`, !/```|^\s*\|/m.test(t), t.slice(0, 200));
      check(`${r.id} ${k} : pas de HTML brut`, !/<[a-zA-Z]/.test(t), t.slice(0, 200));
      check(`${r.id} ${k} : pas de titre Markdown`, !/^#/m.test(t), t.slice(0, 200));
    }
  }
}

if (failures) {
  console.error(`\n✖ ${failures} anomalie(s) sur ${checks} vérifications`);
  process.exit(1);
}
console.log(`✔ Rendu des questions de fête : ${draws} questions (${pairs.length} couples, rendu Markdown de l'application, Scratch ${scratchSeen.size} familles) et 48 énigmes — ${checks} vérifications`);
