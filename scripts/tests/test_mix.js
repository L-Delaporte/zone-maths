#!/usr/bin/env node
/**
 * Séance mélangée (js/mixUi.js), exercice du même type et exemple résolu (drawTwin) — usage : node scripts/tests/test_mix.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createSandbox } = require('./load_site');

const ROOT = path.resolve(__dirname, '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const failures = [];
const check = (label, ok) => { if (!ok) failures.push(label); };

const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const chapters = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]);
const files = [...new Set(['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', 'tale'].flatMap((l) => bundles[l]).map((u) => u.split('?')[0]))];
const win = createSandbox();
win.console = { log() {}, warn() {}, info() {}, error() {} };
win.MathsLacunesUi = {};
[...chapters, 'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/generatorsCore.js', ...files, 'js/mixUi.js'].forEach((f) => vm.runInContext(read(f), win, { filename: f }));
const R = win.MathsMixRules, G = win.MathsGenerators;

// Ordre des chapitres : dix questions, chacun à son tour, jamais deux fois de suite
const now = Date.now();
for (let n = 2; n <= 14; n++) {
  const ids = Array.from({ length: n }, (_, i) => `c${i}`);
  for (let k = 0; k < 200; k++) {
    const order = R.plan(ids, () => null, now);
    const count = ids.map((id) => order.filter((x) => x === id).length);
    check(`${n} chapitres : dix questions`, order.length === 10);
    check(`${n} chapitres : deux questions de suite du même chapitre`, order.every((x, i) => i === 0 || x !== order[i - 1]));
    if (n <= 10) check(`${n} chapitres : répartition inégale`, Math.max(...count) - Math.min(...count) <= 1);
  }
}
// Avec trop de chapitres, ceux travaillés depuis longtemps et mal réussis passent d'abord
{
  const progress = (id) => (id < 'c05' ? { lastPracticedAt: now - 50 * 864e5, tierWindows: { 1: [0, 0, 0, 1] } } : { lastPracticedAt: now, tierWindows: { 1: [1, 1, 1, 1] } });
  const ids = Array.from({ length: 15 }, (_, i) => `c${String(i).padStart(2, '0')}`);
  for (let k = 0; k < 200; k++) check('chapitres prioritaires oubliés', ids.slice(0, 5).every((id) => R.plan(ids, progress, now).includes(id)));
}
// Palier : jamais plus haut que ce qui est validé, jamais le Grand Maître
check('palier d’un chapitre neuf', R.tierFor(null) === 1);
for (const [done, max] of [[[1], 1], [[1, 2], 2], [[1, 2, 3], 3], [[1, 2, 3, 4], 3]]) {
  for (let k = 0; k < 50; k++) { const t = R.tierFor({ validatedTiers: done }); check(`paliers ${done} : tirage au palier ${t}`, t >= 1 && t <= max); }
}

// Chaque chapitre du collège et du lycée fournit des questions à écrire ; un exercice « du même type » garde le titre et le palier
let twins = 0, asked = 0;
const without = [];
const EXCLUDED = ['G2bis']; // choix d'outil : écarté de la liste par MathsMixUi._chapters
for (const c of win.MATHS_CHAPTERS.filter((x) => ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', 'tale'].includes(x.level || '3eme') && !EXCLUDED.includes(x.id))) {
  const seen = new Set();
  for (const tier of [1, 2, 3]) {
    const q = R.draw(c.id, tier, seen);
    if (!q) { without.push(`${c.id}/${tier}`); continue; }
    check(`${c.id} : question sans réponse à écrire`, q.type === 'exact' && !q.options && String(q.answer) !== '' && q.tier <= tier && q.chapterId === c.id);
    check(`${c.id} : même type posé deux fois`, !seen.has(q.title) || tier > 1);
    seen.add(q.title);
    asked++;
    const twin = G.drawTwin(q, c.id, { maxMs: 2000 });
    if (!twin) continue;
    twins++;
    check(`${c.id} : exercice du même type`, twin.title === q.title && twin.statement !== q.statement && twin.tier === q.tier && !!twin.solution);
  }
}
check(`chapitres sans question à écrire : ${without.join(', ')}`, !without.length);
check(`trop peu de variantes : ${twins} sur ${asked}`, twins > 0.93 * asked);

// Sauvegarde : une séance abîmée est nettoyée, une bonne est gardée
{
  const S = win.MathsStorage;
  const bad = S.normalize({ mix: { sessions: 'x', last: '<b>', chapters: { '4eme': ['4N1', '4N1', '<img>', 3], 'a b': ['4N1'] } } });
  check(`séance abîmée : ${JSON.stringify(bad.mix)}`, JSON.stringify(bad.mix) === '{"chapters":{"4eme":["4N1"]},"sessions":0}');
  const good = { chapters: { '4eme': ['4N1', '4N2'] }, sessions: 3, last: '2026-12-20' };
  check('séance gardée', JSON.stringify(S.normalize({ mix: good }).mix) === JSON.stringify(good));
  check('ancienne sauvegarde', !('mix' in S.normalize({})));
}

console.log(`Séance mélangée : ${asked} questions tirées, ${twins} avec une variante.`);
if (failures.length) { [...new Set(failures)].slice(0, 20).forEach((f) => console.log(`✗ ${f}`)); process.exit(1); }
console.log('✓ Tout est vert.');
