#!/usr/bin/env node
/**
 * Types d'exercices propres à un chapitre : ['familles_' + id]() (js/familles/<id>.js) renvoie { palier: [fonctions, une par type] }.
 *
 * Usage : node scripts/tests/test_familles.js [N=24] [--only=4N2,1A2] [--samples] [--enonces]
 *   N : tirages par type ; --samples : un énoncé par type avec indices et corrigé ; --enonces : l'énoncé seul, à résoudre sans voir la réponse.
 *
 * Vérifications, d'après le seul énoncé affiché :
 *  - la réponse, recalculée par une autre voie dans scripts/tests/familles/<id>.js ({ 'titre du type': (exercice, outils) => réponse }) ;
 *  - champs présents, formules KaTeX valides, écriture française, figure décrite, indices qui ne donnent pas la réponse ;
 *  - égalités numériques du corrigé et des indices recalculées (egalites.js) ;
 *  - titres nouveaux pour le chapitre (le Destructeur de lacunes et « même type » se repèrent au titre) ;
 *  - au moins huit types par palier, anciens compris, dont deux nouveaux ; énoncés variés.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');
const outils = require('./sup_tools.js');
const { fausses } = require('./egalites.js');
const katex = require(path.join(ROOT, 'vendor/katex/katex.min.js'));

const args = process.argv.slice(2);
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 24;
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const SAMPLES = args.includes('--samples'), ENONCES = args.includes('--enonces');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const chapterFiles = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]);
const DIR = path.join(ROOT, 'js/familles');
const own = (fs.existsSync(DIR) ? fs.readdirSync(DIR) : []).filter((f) => f.endsWith('.js') && (!ONLY.length || ONLY.includes(f.slice(0, -3)))).map((f) => `js/familles/${f}`); // pas encore déclarés : lus quand même
const win = createSandbox();
const noise = [];
win.console = { log() {}, info() {}, warn() {}, error: (...a) => noise.push(a.map(String).join(' ').slice(0, 200)) };
for (const f of [...chapterFiles, 'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', 'js/fautes.js', ...new Set([...Object.values(bundles).flat().map((u) => u.split('?')[0]), ...own])]) {
  vm.runInContext(read(f), win, { filename: f });
}
const G = win.MathsGenerators, E = win.MathsAdaptiveEngine, F = win.MathsFautes;

const failures = new Map();
const perKey = {};
const fail = (key, m) => { const k = key + m.slice(0, 40); if (!failures.has(k)) { failures.set(k, ''); if ((perKey[key] = (perKey[key] || 0) + 1) <= 3) failures.set(k, `${key} : ${m.replace(/\s*\n\s*/g, ' ')}`); } }; // trois défauts montrés par type
const noSvg = (s) => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '');
const texSeen = new Set();
function tex(key, s) {
  const t = noSvg(s).replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
  if ((t.replace(/\\\$/g, '').match(/\$/g) || []).length % 2) fail(key, 'nombre impair de $ : ' + t.slice(0, 120));
  for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g)) {
    const x = m[1] || m[2];
    if (texSeen.has(x)) continue; texSeen.add(x);
    try { katex.renderToString(x, { displayMode: !!m[1], throwOnError: true, strict: 'ignore' }); } catch (e) { fail(key, `formule invalide : ${x.slice(0, 80)}`); }
    if (/\d,\d|\d\.\d/.test(x)) fail(key, `virgule décimale à écrire {,} : ${x.slice(0, 60)}`);
    if (/(?:\+|-|\\times|\\div) ?-\d|(?<![\d.},])1 ?\\?,?[xn](?![a-z])|(?<![\d,}])0 ?[xn](?![a-z])|\+ ?0(?![\d{.,])|\^1(?!\d)|\^\{1\}/.test(x)) fail(key, `écriture à soigner : ${x.slice(0, 90)}`);
    for (const w of x.matchAll(/\\text\{([^{}]*)\}/g)) if (w[1].length > 38) fail(key, `\\text{…} de ${w[1].length} signes : il ne passe pas à la ligne sur un téléphone`);
  }
  const words = t.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, '¤');
  const typo = words.match(/[^\s\u00a0\u202f][;?!](?!\w)|\d\.\d/); // « mot? », « 2.5 »
  if (typo && !/https?:|&[a-z]+;/.test(words)) fail(key, `typographie : « ${words.slice(Math.max(0, typo.index - 20), typo.index + 12)} »`);
}
for (const f of own) {
  const source = read(f), id = path.basename(f, '.js');
  if (!source.includes("['familles_' + id]") || !source.includes("['fautes_' + id]")) fail(id, 'l\'en-tête doit citer [\'familles_\' + id] et [\'fautes_\' + id] : le découpage par chapitre s\'en sert');
  if (!win.MATHS_CHAPTERS.some((c) => c.id === id)) fail(id, 'chapitre inconnu');
  if (/\beval\(|new Function|document\.|localStorage|\(\?<[=!]/.test(source)) fail(id, 'code interdit (eval, page, stockage, retour arrière dans une expression régulière)');
}

let drawn = 0, count = 0;
const chapters = win.MATHS_CHAPTERS.filter((c) => typeof G['familles_' + c.id] === 'function' && (!ONLY.length || ONLY.includes(c.id)));
for (const id of ONLY) if (!chapters.some((c) => c.id === id)) fail(id, `js/familles/${id}.js ne définit pas familles_${id}()`);
for (const { id } of chapters) {
  const table = G['familles_' + id]();
  const checks = fs.existsSync(path.join(__dirname, 'familles', `${id}.js`)) ? require(path.join(__dirname, 'familles', `${id}.js`)) : {};
  const used = new Set(), first = new Map(), report = [];
  // Types déjà présents dans le chapitre : générateurs sans les familles, et exercices rédigés
  G._familyRate = 0; G._noRecentSave = true;
  const old = { all: new Set(((win.MATHS_EXERCISES || {})[id] || []).map((e) => String(e.title))) };
  for (let t = 1; t <= 4; t++) { old[t] = new Set(); for (let i = 0; i < 260; i++) { const q = G.withSeed(`${id}|${t}|${i}`, () => G.generateForChapter(id, t)); if (q) { old[t].add(String(q.title)); old.all.add(String(q.title)); } } }
  G._familyRate = undefined;
  for (const k of Object.keys(table)) if (!/^[1-4]$/.test(k) || !Array.isArray(table[k])) fail(id, `clé « ${k} » : paliers 1 à 4, avec une liste de fonctions`);
  for (let t = 1; t <= 4; t++) {
    const list = table[t] || [], titles = new Set();
    list.forEach((draw, rank) => {
      const statements = new Set(), names = new Set(); let leaks = 0;
      for (let i = 0; i < N; i++) {
        let q;
        try { q = G.withSeed(`${id}|${t}|${rank}|${i}`, () => G['familles_' + id]()[t][rank]()); } catch (e) { fail(`${id} palier ${t} type ${rank + 1}`, `erreur : ${e.message}`); return; }
        if (!q) { fail(`${id} palier ${t} type ${rank + 1}`, 'aucun exercice'); return; }
        q = G._polishQuestion(q); drawn++;
        const key = `${id} | ${q.title}`;
        names.add(q.title); titles.add(q.title); statements.add(q.statement); used.add(q.title);
        for (const k of ['title', 'skill', 'statement', 'hint1', 'hint2', 'solution']) if (!q[k] || !String(q[k]).trim()) fail(key, 'champ absent : ' + k);
        const all = [q.statement, q.solution, q.hint1, q.hint2].concat(q.options || [], (q.fautes || []).map((f) => f.m));
        all.forEach((s) => tex(key, s));
        // corrigé tel qu'il s'affiche : le site y reprend parfois l'expression de l'énoncé (formatSolutionWithInitialExpr)
        for (const f of fausses([E.formatSolutionWithInitialExpr(q.statement, q.solution), q.hint1, q.hint2].join('\n'))) fail(key, `égalité inexacte : ${f.tex.slice(0, 120)} (${+f.gauche.toPrecision(8)} ${f.signe} ${+f.droite.toPrecision(8)})`);
        if (/undefined|NaN|\[object|Infinity/.test(all.concat(q.answer).join(' '))) fail(key, 'texte défectueux : ' + noSvg(q.statement).slice(0, 160));
        for (const svg of String(q.statement + q.solution).match(/<svg[\s\S]*?<\/svg>/g) || []) if (!/role="img"/.test(svg) || !/aria-label="[^"]{20,}"/.test(svg) || !/class="geo-svg-figure"/.test(svg) || /\son[a-z]+=|<style/.test(svg)) fail(key, 'figure sans role, aria-label complet ou class="geo-svg-figure"');
        const words = noSvg(q.statement).replace(/\$\$?[^$]+\$\$?/g, '¤¤¤¤¤¤').length;
        if (words > (t === 1 ? 480 : 800) && q.answerType !== 'lettres' && !/^[A-F]{4,6}$/.test(q.answer)) fail(key, `énoncé long (${words} signes au palier ${t})`);
        if (q.type === 'mcq') {
          if (!q.options || q.options.length < 3 || new Set(q.options).size !== q.options.length) fail(key, 'choix insuffisants ou en double');
          if (!(q.correctIndex >= 0 && q.correctIndex < (q.options || []).length)) fail(key, 'correctIndex absent');
        } else if (q.type !== 'exact') fail(key, `type « ${q.type} » : exact ou mcq`);
        else if (!E.validateAnswer(String(q.answer), q)) fail(key, `réponse « ${q.answer} » refusée par le correcteur`);
        if (q.hint1 === q.hint2) fail(key, 'deux indices identiques');
        if (F._revealsAnswer(q.hint1, q)) leaks++;
        if (q.solution.replace(/\$[^$]*\$/g, '').length < 25) fail(key, 'corrigé sans explication');
        if (!first.has(q.title)) first.set(q.title, [t, q]);
        if (!checks[q.title]) { fail(key, `aucun recalcul dans scripts/tests/familles/${id}.js`); continue; }
        let want;
        try { want = checks[q.title](q, outils); } catch (e) { fail(key, `recalcul impossible (${e.message}) : ${noSvg(q.statement).slice(0, 200)}`); continue; }
        if (q.type === 'mcq') {
          const ok = Array.isArray(want) ? want.filter(Boolean).length === 1 && want.findIndex(Boolean) === q.correctIndex : typeof want === 'number' ? want === q.correctIndex : want === q.options[q.correctIndex];
          if (!ok) fail(key, `recalcul ${JSON.stringify(want).slice(0, 80)}, bonne réponse annoncée « ${q.options[q.correctIndex]} » : ${noSvg(q.statement).slice(0, 200)}`);
        } else {
          const s = typeof want === 'number' ? String(+want.toFixed(9)).replace('.', ',') : String(want);
          const typed = Number(String(q.answer).replace(',', '.').replace(/^(-?[\d.]+)\/([\d.]+)$/, (m, a, b) => a / b));
          if (s.replace(/\s/g, '') !== String(q.answer).replace(/\s/g, '') && !E.validateAnswer(s, q) && !(typeof want === 'number' && Math.abs(want - typed) < 1e-6 * Math.max(1, Math.abs(want)))) fail(key, `recalcul ${s}, réponse annoncée ${q.answer} : ${noSvg(q.statement).slice(0, 220)}`);
        }
      }
      const name = [...names][0];
      if (names.size > 1) fail(id, `le type ${rank + 1} du palier ${t} a plusieurs titres : ${[...names].slice(0, 3).join(' ; ')}`);
      if (old.all.has(name)) fail(`${id} | ${name}`, 'ce titre existe déjà dans le chapitre');
      if (statements.size < Math.min(N, 24) / 4) fail(`${id} | ${name}`, `${statements.size} énoncés différents sur ${N} tirages`);
      if (leaks > N * 0.3) fail(`${id} | ${name}`, `l'indice 1 contient la réponse (${leaks} fois sur ${N})`);
      count++;
    });
    if (titles.size !== list.length) fail(id, `palier ${t} : deux types ont le même titre`);
    if (list.length < 2) fail(id, `palier ${t} : ${list.length} type nouveau (au moins 2)`);
    if (old[t].size + list.length < 8) fail(id, `palier ${t} : ${old[t].size} types anciens et ${list.length} nouveaux (au moins 8 en tout)`);
    report.push(`palier ${t} : ${old[t].size} + ${list.length}`);
  }
  G._noRecentSave = undefined;
  for (const k of Object.keys(checks)) if (!used.has(k)) fail(`${id} | ${k}`, 'recalcul sans exercice');
  if (ONLY.length) console.log(`${id} : types anciens + nouveaux, ${report.join(' ; ')}`);
  if (SAMPLES || ENONCES) for (const [title, [t, q]] of first) {
    console.log(`\n=== ${id} | ${title} (palier ${t})\n${q.statement.replace(/<svg[\s\S]*?aria-label="([^"]*)"[\s\S]*?<\/svg>/g, '[FIGURE : $1]')}${(q.options || []).map((o, k) => `\n${SAMPLES && k === q.correctIndex ? ' * ' : ' - '}${o}`).join('')}`);
    if (SAMPLES) console.log(`→ ${q.answer}\nIndice 1 : ${q.hint1}\nIndice 2 : ${q.hint2}\nCorrigé : ${q.solution}${(q.fautes || []).map((f) => `\n🔎 ${[].concat(f.a).join(' | ')} : ${f.m}`).join('')}`);
  }
}
if (noise.length) fail('console', noise[0]);
if (failures.size) { console.log([...failures.values()].filter(Boolean).slice(0, 80).map((e) => '✗ ' + e).join('\n')); console.log(`\n${failures.size} défaut(s)`); process.exit(1); }
console.log(`✔ Types propres aux chapitres : ${chapters.length} chapitres, ${count} types recalculés, ${drawn} tirages, ${texSeen.size} formules`);
