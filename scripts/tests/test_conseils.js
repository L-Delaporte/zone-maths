#!/usr/bin/env node
/**
 * « À travailler maintenant » (Bilan) et « À travailler ensuite » (accueil) : nextSteps, chapterRank et la ligne de chapitre
 * (js/app/stats.js), sur des élèves fictifs.   Usage : node scripts/tests/test_conseils.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const { ROOT, createSandbox } = require('./load_site.js');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const DAY = 86400000;
const NOW = new Date(2027, 2, 16, 10).getTime();
const win = createSandbox();
const store = new Map();
win.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
win.navigator = { userAgent: 'node' };
win.MathsSeason = { now: () => new Date(NOW), active: () => null, get: () => null };
win.MathsApp = { escapeHtml: (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), frPunctuation: (s) => s };
const page = read('index.html');
for (const f of [...[...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]), 'js/badges.js', 'js/storage.js', 'js/adaptiveEngine.js', 'js/app/stats.js']) vm.runInContext(read(f), win, { filename: f });
const { MathsApp: app, MathsStorage: S, MathsAdaptiveEngine: engine } = win;

/** Chapitre travaillé : crédits des dernières questions du palier en cours, paliers déjà validés, jours depuis la dernière séance. */
const chapter = (credits, { valid = [], days = 1, mastery } = {}) => {
  const tier = valid.length + 1;
  const p = { mastery: mastery === undefined ? 25 * valid.length : mastery, currentTier: Math.min(4, tier), attempts: 20, successes: 10, validatedTiers: valid, tierModel: 2, lastPracticedAt: NOW - days * DAY,
    tierWindows: { 1: [], 2: [], 3: [], 4: [] }, tierAnswered: { 1: 0, 2: 0, 3: 0, 4: 0 }, successesByTier: { 1: 0, 2: 0, 3: 0, 4: 0 }, completed: [] };
  if (tier <= 4) { p.tierWindows[tier] = credits; p.tierAnswered[tier] = credits.length; }
  return p;
};
const pupil = (chapters, extra = {}) => {
  store.clear(); S._memory = null;
  store.set('maths_3e_progress_v1', JSON.stringify(Object.assign({ version: 1, user: { xp: 100, level: 2 }, chapters, badges: [] }, extra)));
};
const ids = (steps) => Array.from(steps, (s) => s.chapterId || s.action.split('.')[1]);
let n = 0;
const test = (label, fn) => { try { fn(); n++; } catch (e) { console.error(`❌ ${label} : ${e.message}`); process.exitCode = 1; } };

test('élève neuf : commencer par le premier chapitre', () => {
  pupil({});
  const s = app.nextSteps('4eme');
  assert.deepStrictEqual(ids(s), ['4N1']);
  assert.strictEqual(s[0].label, 'Commencer');
});
test('chapitre qui résiste : relire le cours, avant tout le reste', () => {
  pupil({ '4N2': chapter([0, 1, 0, 0, 1, 0, 0, 1]), '4N4': chapter([1, 1, 1, 1, 1, 0, 1], { valid: [1] }) });
  const s = app.nextSteps('4eme');
  assert.deepStrictEqual(ids(s), ['4N2', '4N4', '4N5']);
  assert.strictEqual(s[0].action, 'MathsApp.openChapterCourse');
  assert.match(s[0].why, /^3 réussites sur les 8/);
  assert.match(s[1].why, /^Encore 1 réussite pour valider le palier 2/);
});
test('un chapitre n’apparaît qu’une fois ; le plus près du but d’abord ; au plus quatre conseils', () => {
  pupil({ '4N1': chapter([1, 1, 1], { valid: [1] }), '4N2': chapter([1, 1, 1, 1, 1], { valid: [1] }), '4N3': chapter([1, 1, 1, 1], { valid: [1], days: 40 }), '4N4': chapter([0, 0, 0, 0, 0, 0, 1, 1]), '4N5': chapter([], { valid: [1, 2], days: 60 }) });
  const s = app.nextSteps('4eme');
  assert.strictEqual(s.length, 4);
  assert.strictEqual(new Set(ids(s)).size, 4);
  assert.deepStrictEqual(ids(s).slice(0, 4), ['4N4', '4N2', '4N3', '4N5']);
  assert.match(s[3].why, /Pas revu depuis 8 semaines/);
});
test('chapitre validé à 100 % et ancien : à réviser au palier 4', () => {
  pupil({ '4N1': chapter([], { valid: [1, 2, 3, 4], days: 30, mastery: 100 }) });
  const s = app.nextSteps('4eme');
  assert.deepStrictEqual([s[0].chapterId, s[0].label, JSON.stringify(s[0].args)], ['4N1', 'Réviser', '["4N1",4]']);
});
test('le chapitre déjà proposé ailleurs est exclu ; une autre classe n’apparaît pas', () => {
  pupil({ '4N1': chapter([1, 1, 1, 1, 1]), '5N1': chapter([0, 0, 0, 0, 0, 0]) });
  assert.ok(!ids(app.nextSteps('4eme', { except: '4N1' })).includes('4N1'));
  assert.ok(!ids(app.nextSteps('4eme')).includes('5N1'));
});
test('réparations du destructeur de lacunes à vérifier : en premier', () => {
  pupil({ '4N1': chapter([1]) }, { lacunes: { v: 1, level: '4eme', skills: { a: { st: 'reparee', due: '2027-03-10', step: 1 }, b: { st: 'reparee', due: '2027-04-10', step: 1 } } } });
  const kept = Object.values(S.getLacunes().skills).length;
  if (kept) assert.strictEqual(app.nextSteps('4eme')[0].title, '1 réparation à vérifier');
});
test('rang d’un chapitre : même règle que les paliers et les badges', () => {
  const d = (p, badges = []) => ({ chapters: { X: p }, badges: badges.map((id) => ({ id })) });
  for (const [data, rank] of [[d(undefined), 0], [d({ mastery: 10, currentTier: 1 }), 0], [d({ validatedTiers: [1] }), 1], [d({ mastery: 50 }), 2], [d({ currentTier: 4 }), 3], [d({ mastery: 100 }), 4], [d({ mastery: 100 }, ['X_perfect']), 5], [d({ mastery: 60 }, ['X_perfect']), 2], [d({}, ['X_tier_3']), 3], [d({ validatedTiers: [1, 2, 3, 4] }), 4]]) assert.strictEqual(app.chapterRank('X', data), rank, JSON.stringify(data));
});
test('conseils affichés : texte échappé, bouton actionnable', () => {
  const html = app.nextStepsListHtml([{ icon: '🎯', title: '<b>x</b>', why: 'Encore 1 réussite', label: 'Terminer', action: 'MathsApp.startChapterTier', args: ['4N1', 2] }]);
  assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;') && html.includes('data-click="MathsApp.startChapterTier"') && html.includes("data-args='[\"4N1\",2]'"));
});
if (!process.exitCode) console.log(`✅ Conseils et rangs : ${n} situations vérifiées.`);
