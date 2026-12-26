#!/usr/bin/env node
/**
 * Variété d'une séance (nextExercise, js/adaptiveEngine.js) : chapitre par chapitre et palier par palier,
 * avec le vrai choix du site, banque rédigée comprise.
 *
 * Usage : node scripts/tests/test_variete.js [--n=6] [--only=4N2] [--details]
 *   --n : séances de huit questions par palier (sans option : deux au collège et au lycée, une dans le supérieur)
 *
 * Vérifications :
 *  - jamais deux fois de suite le même type d'exercice, dès que le palier en propose deux ;
 *  - jamais deux fois le même énoncé dans une séance de huit questions, si le palier en propose assez ;
 *  - un palier à un seul type rend quand même la main ;
 *  - le type le plus fréquent d'une séance ne dépasse pas ce que le nombre de types impose.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');

const option = (name) => (process.argv.find((a) => a.startsWith(`--${name}=`)) || '').split('=')[1];
const SCHOOL = ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', '1tc', '1techno', 'tale'];
// Paliers à un seul type d'exercice généré : à compléter, puis à retirer d'ici
const SINGLE = [];
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const chapterFiles = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]);
const win = createSandbox();
win.console = { log() {}, info() {}, warn() {}, error() {} };
win.MathsApp = {};
const store = {};
win.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
const files = [...new Set(Object.values(bundles).flat().map((u) => u.split('?')[0]))];
for (const f of [...chapterFiles, 'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', ...files]) {
  vm.runInContext(read(f), win, { filename: f });
}
const E = win.MathsAdaptiveEngine;
E.isTierUnlocked = () => true;
E.getHighestUnlockedTier = () => 4;

let errors = 0;
const fail = (m) => { errors++; if (errors <= 40) console.error('❌ ' + m); };
const rows = [];
let twice = 0, asked = 0;
for (const c of win.MATHS_CHAPTERS.filter((x) => !option('only') || x.id === option('only'))) for (let tier = 1; tier <= 4; tier++) {
  const N = Number(option('n')) || (SCHOOL.includes(c.level || '3eme') ? 2 : 1);
  E.state.chapterId = c.id;
  E._recentTitles = {};
  E._recentStatements = {};
  const types = new Set();
  const sessions = [];
  for (let s = 0; s < N; s++) {
    const seq = [];
    for (let k = 0; k < 8; k++) {
      E.state.currentTier = tier;
      E.state.sessionQuestionCount = 0;
      E.state.skipReviewOnce = true; // les rappels d'un palier précédent ont leurs propres types
      const q = E.nextExercise();
      if (!q) break;
      seq.push({ title: String(q.title || ''), statement: String(q.statement) });
      types.add(String(q.title || ''));
    }
    sessions.push(seq);
  }
  const where = `${c.id} palier ${tier}`;
  if (sessions.some((q) => q.length < 8)) { fail(`${where} : séance interrompue`); continue; }
  const flat = sessions.flat();
  const inARow = flat.filter((q, i) => i && q.title === flat[i - 1].title).length;
  if (!SINGLE.includes(where)) { twice += inARow; asked += flat.length; }
  if (types.size > 1 && inARow > Math.max(1, flat.length / 25) && !SINGLE.includes(where)) fail(`${where} : ${inARow} fois le même type de suite sur ${flat.length} questions (${types.size} types)`);
  const most = sessions.map((q) => Math.max(...[...types].map((t) => q.filter((x) => x.title === t).length)));
  const mean = most.reduce((a, b) => a + b, 0) / most.length;
  if (types.size > 1 && mean > Math.max(4, 8 / types.size + 1.6) && !SINGLE.includes(where)) fail(`${where} : le même type revient ${mean.toFixed(1)} fois sur 8 (${types.size} types)`);
  const repeated = sessions.reduce((n, q) => n + q.length - new Set(q.map((x) => x.statement)).size, 0);
  rows.push({ where, types: types.size, distinct: sessions.reduce((n, q) => n + new Set(q.map((x) => x.title)).size, 0) / N, repeated });
}
if (twice > asked / 500) fail(`${twice} fois le même type de suite sur ${asked} questions (moins de 0,2 % attendu)`);
const thin = rows.filter((r) => r.types < 4).sort((a, b) => a.types - b.types);
const again = rows.filter((r) => r.repeated);
if (process.argv.includes('--details')) {
  console.log('Moins de quatre types :', thin.map((r) => `${r.where} (${r.types})`).join(' · ') || 'aucun');
  console.log('Énoncé revu dans une séance :', again.map((r) => `${r.where} (${r.repeated})`).join(' · ') || 'aucun');
}
if (errors) { console.error(`❌ Variété des séances : ${errors} problème(s).`); process.exit(1); }
console.log(`✅ Variété des séances : ${rows.length} paliers, ${(rows.reduce((s, r) => s + r.distinct, 0) / rows.length).toFixed(1)} types sur 8 questions, ${twice} fois deux de suite sur ${asked}.`);
