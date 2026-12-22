#!/usr/bin/env node
/**
 * Niveau « Agrégation » : contenu des chapitres et générateurs dédiés.
 *
 * Usage : node scripts/tests/test_agreg_generators.js [--n=40] [--only=agreg-02]
 * Sortie : code 0 si tout est conforme, 1 sinon.
 *
 * Vérifications :
 *  - chaque chapitre : cours complet (synthèse, méthodes, développements avec leçons, vrai ou faux, questions du jury),
 *    au moins trois exercices rédigés par palier ou un générateur dédié, trois sujets d'entraînement ;
 *  - chaque leçon officielle de l'externe a au moins deux développements (jury : deux propositions au minimum) ;
 *  - LaTeX : dollars appariés, rendu KaTeX sans erreur (vendor/katex) ;
 *  - générateurs : réponse acceptée par le correcteur, choix distincts, variété, et recalcul indépendant
 *    (scripts/tests/agreg_verify_*.js, clé « chapitre | titre ») de toutes les questions dédiées.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, createSandbox } = require('./load_site');
const vm = require('vm');

const arg = (name, def) => { const m = process.argv.find((a) => a.startsWith(`--${name}=`)); return m ? m.split('=')[1] : def; };
const N = parseInt(arg('n', '40'), 10);
const ONLY = arg('only', '');
const failures = [];
const fail = (m) => { if (failures.length < 200) failures.push(m); };

const win = createSandbox();
win.addEventListener = () => {};
win.sessionStorage = win.localStorage;
win.navigator = { userAgent: 'node' };
const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const bundle = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]).agreg.map((u) => u.split('?')[0]);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), win, { filename: f });
[...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1])
  .concat('js/geometryFigures.js', 'js/scratchRenderer.js', 'js/generatorsCore.js', bundle, 'js/adaptiveEngine.js')
  .filter((f) => { // --only : un chapitre peut être contrôlé avant que les autres soient écrits
    if (fs.existsSync(path.join(ROOT, f))) return true;
    if (!ONLY) fail(`${f} : fichier déclaré mais absent`);
    return false;
  })
  .forEach((f) => { try { run(f); } catch (e) { if (!ONLY || f.includes(ONLY.replace('agreg-', 'agreg_'))) throw e; console.warn(`(ignoré : ${f} : ${e.message})`); } });
const katex = require(path.join(ROOT, 'vendor/katex/katex.min.js'));

const chapters = win.MATHS_CHAPTERS.filter((c) => c.level === 'agreg' && (!ONLY || c.id === ONLY));
if (!chapters.length) fail('aucun chapitre');

// ----- LaTeX -----
const texSeen = new Set();
function checkTex(s, where) {
  if (/\\\$/.test(s)) { fail(`${where} : « \\$ » non prévu`); return; }
  // Blocs de code et code en ligne : aucun LaTeX à l'intérieur
  s = String(s).replace(/```[\s\S]*?```|`[^`\n]+`/g, ' ');
  const parts = s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/);
  parts.forEach((p, i) => {
    if (i % 2 === 0) {
      if (p.includes('$')) fail(`${where} : dollar isolé : ${p.slice(Math.max(0, p.indexOf('$') - 30), p.indexOf('$') + 40)}`);
      if (/\\[a-zA-Z]{2,}/.test(p)) fail(`${where} : commande LaTeX hors formule : ${p.match(/.{0,25}\\[a-zA-Z]{2,}.{0,25}/)[0]}`);
      return;
    }
    const display = p.startsWith('$$');
    const tex = p.slice(display ? 2 : 1, display ? -2 : -1);
    if (texSeen.has(tex)) return;
    texSeen.add(tex);
    try { katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: false }); } catch (e) { fail(`${where} : KaTeX : ${e.message.slice(0, 160)}`); }
  });
}
const walk = (x, where) => {
  if (typeof x === 'string') checkTex(x, where);
  else if (Array.isArray(x)) x.forEach((y, i) => walk(y, `${where}[${i}]`));
  else if (x && typeof x === 'object') Object.keys(x).forEach((k) => walk(x[k], `${where}.${k}`));
};

// ----- Contenu -----
const PRACTICE = new Set(['agreg-26', 'agreg-27', 'agreg-28']); // chapitres de méthode : autre composition
const byLesson = {};
for (const ch of chapters) {
  const c = win.MATHS_COURSES[ch.id], ex = win.MATHS_EXERCISES[ch.id] || [], ds = win.MATHS_DS_BANK[ch.id] || [];
  if (!c) { fail(`${ch.id} : aucun cours`); continue; }
  if (c.scope !== ch.scope) fail(`${ch.id} : scope du cours « ${c.scope} » ≠ « ${ch.scope} »`);
  walk(c, `${ch.id}.cours`); walk(ex, `${ch.id}.exercices`); walk(ds, `${ch.id}.ds`); walk([ch.title, ch.description, ch.skills], `${ch.id}.chapitre`);
  const min = (what, list, n) => { if (!list || list.length < n) fail(`${ch.id} : ${what} : ${list ? list.length : 0} (minimum ${n})`); };
  min('synthèse', c.keyPoints, 5); min('méthodes', c.methods, 2); min('vrai ou faux', c.trueFalse, 5);
  min('questions du jury', c.juryQuestions, 4); min('pièges', c.traps, 3); min('flashcards', c.flashcards, 6);
  if (!PRACTICE.has(ch.id)) { min('développements', c.developments, 2); min('sujets', ds, 3); }
  (c.trueFalse || []).forEach((x, i) => { if (typeof x.v !== 'boolean' || !x.q || !x.a) fail(`${ch.id} : vrai ou faux ${i + 1} incomplet`); });
  if ((c.trueFalse || []).every((x) => x.v) || (c.trueFalse || []).every((x) => !x.v)) fail(`${ch.id} : vrai ou faux tous du même côté`);
  [...(c.keyPoints || []), ...(c.developments || [])].forEach((k) => { if (k.scope && k.scope !== 'externe') fail(`${ch.id} : scope « ${k.scope} »`); });
  (c.developments || []).forEach((d) => {
    const where = `${ch.id} : développement « ${d.title} »`;
    if (!d.statement || !d.proof || d.proof.length < 900) fail(`${where} : énoncé ou preuve trop courts`);
    if (!d.lessons || !(d.lessons.externe.length + d.lessons.interne.length)) fail(`${where} : aucune leçon`);
    if ((d.scope === 'externe' || ch.scope === 'externe') && d.lessons && d.lessons.interne.length) fail(`${where} : réservé à l'externe mais rattaché à l'interne`);
    (d.lessons ? d.lessons.externe : []).forEach((l) => { byLesson[l.n] = (byLesson[l.n] || 0) + 1; });
  });
  const ded = (win.MathsGenerators.AGREG_DEDICATED || {})[ch.id];
  [1, 2, 3, 4].forEach((t) => { const k = ex.filter((e) => e.tier === t).length; if (k < (ded ? 2 : 6)) fail(`${ch.id} : palier ${t} : ${k} exercices rédigés`); });
  ex.forEach((e) => {
    if (e.type === 'exact') {
      const v = win.MathsAdaptiveEngine.validateAnswer(e.answer, e);
      if (!v) fail(`${e.id} : réponse « ${e.answer} » refusée par le correcteur`);
    }
  });
}
if (!ONLY) {
  Object.keys(win.AGREG_LECONS.externe).forEach((n) => { if ((byLesson[n] || 0) < 2) fail(`Leçon ${n} : ${byLesson[n] || 0} développement (minimum 2)`); });
}

// ----- Générateurs dédiés -----
const verify = {};
fs.readdirSync(__dirname).filter((f) => /^agreg_verify_.*\.js$/.test(f)).forEach((f) => {
  try { Object.assign(verify, require(path.join(__dirname, f))); } catch (e) { if (!ONLY) throw e; console.warn(`(ignoré : ${f} : ${e.message})`); }
});
const num = (s) => {
  const x = String(s).replace(/\$/g, '').replace(/\{,\}/g, '.').replace(',', '.').replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\s/g, '').replace(/^.*=/, '');
  const m = x.match(/^(-?[\d.]+)(?:\/([\d.]+))?$/);
  return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN;
};
let drawn = 0;
const titles = {};
for (const ch of chapters) {
  const ded = (win.MathsGenerators.AGREG_DEDICATED || {})[ch.id];
  if (!ded) continue;
  for (let t = 1; t <= 4; t++) {
    const seen = new Set();
    for (let i = 0; i < N; i++) {
      let q;
      try { q = win.MathsGenerators.withSeed(`${ch.id}|${t}|${i}`, () => ded(t, ch.id)); } catch (e) { fail(`${ch.id}/T${t} : ${e.message}`); break; }
      drawn++;
      if (!q || !q.statement || !q.solution || !q.hint1 || !q.hint2 || !q.skill) { fail(`${ch.id}/T${t} : question incomplète (${q && q.title})`); continue; }
      seen.add(q.statement);
      const key = `${ch.id} | ${q.title}`;
      titles[key] = (titles[key] || 0) + 1;
      walk([q.statement, q.solution, q.hint1, q.hint2, q.options || []], key);
      if (/undefined|NaN|\+ -|- -|\[object/.test([q.statement, q.solution, q.hint1, q.hint2, q.answer].concat(q.options || []).join(' '))) fail(`${key} : texte défectueux : ${q.statement.slice(0, 200)} / ${q.solution.slice(0, 300)}`);
      if (q.type === 'mcq') {
        if (new Set(q.options).size !== q.options.length || q.options.length < 3) fail(`${key} : choix insuffisants ou en double`);
        if (q.options[q.correctIndex] !== q.answer) fail(`${key} : bonne réponse mal placée`);
      } else if (!win.MathsAdaptiveEngine.validateAnswer(q.answer, q)) fail(`${key} : réponse « ${q.answer} » refusée`);
      const check = verify[key];
      if (!check) { fail(`${key} : aucun recalcul indépendant (agreg_verify_*.js)`); continue; }
      let want;
      try { want = check(q); } catch (e) { fail(`${key} : recalcul impossible (${e.message}) : ${q.statement.slice(0, 160)}`); continue; }
      const got = typeof want === 'number' ? num(q.answer) : String(q.answer);
      if (typeof want === 'number' ? !(Math.abs(want - got) < 1e-6 * Math.max(1, Math.abs(want))) : want !== got) fail(`${key} : attendu ${want}, obtenu ${q.answer} : ${q.statement.slice(0, 220)}`);
    }
    if (seen.size < Math.min(N, 40) * 0.5) fail(`${ch.id}/T${t} : ${seen.size} énoncés distincts sur ${N}`);
  }
}

const uniq = [...new Set(failures)];
if (uniq.length) {
  console.error(`✖ Agrégation : ${uniq.length} défaut(s)\n- ${uniq.slice(0, 60).join('\n- ')}`);
  process.exit(1);
}
console.log(`✔ Agrégation : ${chapters.length} chapitre(s), ${drawn} tirages, ${Object.keys(titles).length} familles recalculées, ${texSeen.size} formules`);
