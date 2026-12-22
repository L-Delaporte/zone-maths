#!/usr/bin/env node
/**
 * Exercices générés supplémentaires du supérieur (js/complementsL1.js, …L2, …L3, …Capes, …Crpe, …Sante, …Veto, …Agreg)
 * usage : node scripts/tests/test_complements_sup.js [N=60] [--only=L2-RED1,sante-08] [--samples] [--manque]
 *
 * Chaque famille (clé « chapitre | titre ») a un recalcul indépendant dans scripts/tests/sup_verify_*.js, qui part du seul énoncé.
 * Contrôlés aussi : KaTeX, champs présents, écriture, choix des QCM, corrigé qui ne cite pas un choix par son rang, correcteur du site,
 * variété des énoncés, au moins trois familles par palier.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadSiteData } = require('./load_site');

const ROOT = path.resolve(__dirname, '..', '..');
const args = process.argv.slice(2), SAMPLES = args.includes('--samples');
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 60;
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const katex = require(path.join(ROOT, 'vendor/katex/katex.min.js'));
const { win } = loadSiteData();
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), win, { filename: f });
['js/mathRenderer.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', 'js/advancedGenerators.js', 'js/lyceeGenerators.js', 'js/santeGenerators.js', 'js/vetoGenerators.js'].forEach(run);
const FILES = fs.readdirSync(path.join(ROOT, 'js')).filter((f) => /^complements(?:L\d|Capes|Crpe|Sante|Veto|Agreg)[A-Za-z0-9]*\.js$/.test(f)).sort();
FILES.forEach((f) => run('js/' + f));
const G = win.MathsGenerators, E = win.MathsAdaptiveEngine;

const verify = {};
fs.readdirSync(__dirname).filter((f) => /^sup_verify_.*\.js$/.test(f)).forEach((f) => {
  const m = require(path.join(__dirname, f));
  for (const k of Object.keys(m)) { if (verify[k]) throw new Error('recalcul en double : ' + k); verify[k] = m[k]; }
});

const failures = new Map();
const fail = (key, m) => { if (!failures.has(key + m.slice(0, 40))) failures.set(key + m.slice(0, 40), `${key} : ${m}`); };
const texSeen = new Set();
const RANG = /\b[Ll]a (?:première|deuxième|seconde|troisième|quatrième|dernière) (?:affirmation|proposition|réponse|option)|\bréponse [A-D]\b/;
function tex(key, s) {
  const t = String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
  if ((t.replace(/\\\$/g, '').match(/\$/g) || []).length % 2) fail(key, 'nombre impair de $ : ' + t.slice(0, 120));
  for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g)) {
    const x = m[1] || m[2];
    if (texSeen.has(x)) continue; texSeen.add(x);
    try { katex.renderToString(x, { displayMode: !!m[1], throwOnError: true, strict: 'ignore' }); } catch (e) { fail(key, `formule invalide : ${x.slice(0, 80)}`); }
    if (/\d,\d|\d\.\d/.test(x)) fail(key, `virgule décimale à écrire {,} : ${x.slice(0, 60)}`);
    if (/(?:\+|-|\\times) ?-\d|(?<![\d.}])1 ?\\?,?x(?![a-z])|\+ ?0(?![\d{.,])|\^1(?!\d)|\^\{1\}/.test(x)) fail(key, `écriture à soigner : ${x.slice(0, 90)}`);
  }
}

const chapters = win.MATHS_CHAPTERS.map((c) => c.id).filter((id) => typeof G['complement_' + id] === 'function' && /^(?:L[123]|capes|agreg|crpe|sante|pass|veto)-/.test(id) && (!ONLY.length || ONLY.includes(id)));
const used = new Set();
let drawn = 0; const bilan = [];
for (const id of chapters) {
  const perTier = [];
  for (let t = 1; t <= 4; t++) {
    const titles = {}, seen = new Set(); let n = 0;
    for (let i = 0; i < N * 3; i++) {
      let q;
      try { q = G.withSeed(`${id}|${t}|${i}`, () => G['complement_' + id](t)); if (q) q = G._polishQuestion(q) || q; } catch (e) { fail(`${id}/T${t}`, `erreur : ${e.message}`); break; }
      if (!q) continue;
      drawn++; n++;
      const key = `${id} | ${q.title}`; used.add(key);
      (titles[q.title] = titles[q.title] || new Set()).add(q.statement); seen.add(q.statement);
      for (const k of ['title', 'skill', 'statement', 'hint1', 'hint2', 'solution']) if (!q[k] || !String(q[k]).trim()) fail(key, 'champ absent : ' + k);
      const all = [q.statement, q.solution, q.hint1, q.hint2].concat(q.options || []);
      all.forEach((s) => tex(key, s));
      if (/undefined|NaN|\[object|Infinity/.test(all.concat(q.answer).join(' '))) fail(key, 'texte défectueux : ' + q.statement.slice(0, 160));
      if (q.type === 'mcq') {
        if (!q.options || q.options.length < 3 || new Set(q.options).size !== q.options.length) fail(key, 'choix insuffisants ou en double');
        if (RANG.test([q.solution, q.hint1, q.hint2].join(' '))) fail(key, 'le corrigé cite un choix par son rang');
      } else if (!E.validateAnswer(String(q.answer), q)) fail(key, `réponse « ${q.answer} » refusée par le correcteur`);
      if (q.hint1 && q.hint1 === q.hint2) fail(key, 'deux indices identiques');
      if (q.solution && q.solution.replace(/\$[^$]*\$/g, '').length < 25) fail(key, 'corrigé sans explication');
      const check = verify[key];
      if (!check) { fail(key, 'aucun recalcul indépendant (sup_verify_*.js)'); continue; }
      let want;
      try { want = check(q); } catch (e) { fail(key, `recalcul impossible (${e.message}) : ${q.statement.slice(0, 200)}`); continue; }
      if (q.type === 'mcq') {
        // Rang de la bonne option, texte de la bonne option, ou un booléen par option
        const ok = Array.isArray(want) ? want.filter(Boolean).length === 1 && want.findIndex(Boolean) === q.correctIndex : typeof want === 'number' ? want === q.correctIndex : want === q.options[q.correctIndex];
        if (!ok) fail(key, `recalcul ${JSON.stringify(want).slice(0, 80)}, bonne réponse annoncée ${q.correctIndex} : ${q.statement.slice(0, 200)}`);
      } else {
        const s = typeof want === 'number' ? String(G.roundNum ? G.roundNum(want, 9) : want).replace('.', ',') : String(want);
        const same = s.replace(/\s/g, '') === String(q.answer).replace(/\s/g, '') || E.validateAnswer(s, q) || (typeof want === 'number' && Math.abs(want - Number(String(q.answer).replace(',', '.').replace(/^(-?[\d.]+)\/([\d.]+)$/, (m, a, b) => a / b))) < 1e-6 * Math.max(1, Math.abs(want)));
        if (!same) fail(key, `recalcul ${s}, réponse annoncée ${q.answer} : ${q.statement.slice(0, 220)}`);
      }
      if (SAMPLES && titles[q.title].size === 1) { titles[q.title].add('vu'); console.log(`\n=== ${key} (palier ${t})\n${q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '[FIGURE]')}\n${(q.options || []).map((o, k) => (k === q.correctIndex ? ' * ' : ' - ') + o).join('\n')}\n→ ${q.answer}\nIndices : ${q.hint1} / ${q.hint2}\nCorrigé : ${q.solution}`); }
    }
    perTier.push(Object.keys(titles).length);
    if (n && Object.keys(titles).length < 3 && !/-(?:PRF|oral2|cas)|agreg/.test(id)) fail(`${id}/T${t}`, `${Object.keys(titles).length} famille(s) (minimum 3)`);
    if (n && seen.size < 10) fail(`${id}/T${t}`, `${seen.size} énoncés distincts seulement`);
  }
  bilan.push(`${id} ${perTier.join('/')}`);
}
if (!ONLY.length) for (const k of Object.keys(verify)) if (!used.has(k)) fail(k, 'recalcul sans exercice');
if (args.includes('--manque')) console.log('Sans complément :', win.MATHS_CHAPTERS.map((c) => c.id).filter((id) => /^(?:L[123]|capes|agreg|crpe|sante|pass|veto)-/.test(id) && !G['complement_' + id]).join(' '));
if (args.includes('--manque') || ONLY.length) console.log('Familles par palier :', bilan.join(' ; '));
if (failures.size) { console.log([...failures.values()].slice(0, 80).map((e) => '✗ ' + e).join('\n')); console.log(`\n${failures.size} défaut(s)`); process.exit(1); }
console.log(`✔ Compléments du supérieur : ${chapters.length} chapitres, ${used.size} familles recalculées, ${drawn} tirages, ${texSeen.size} formules`);
