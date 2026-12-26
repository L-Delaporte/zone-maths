#!/usr/bin/env node
/**
 * Une figure, une courbe, un graphique ou un tableau annoncé par un énoncé (« la figure ci-dessous », « on donne la courbe ») est bien là.
 * Fiches, devoirs, exercices rédigés, problèmes de brevet, sujets de concours et exercices générés, exercice par exercice.
 *
 * Usage : node scripts/tests/test_figures_annoncees.js [--n=10]   (tirages par palier)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');

const N = Number((process.argv.find((a) => a.startsWith('--n=')) || '--n=10').slice(4));
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const chapterFiles = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]);
const win = createSandbox();
win.console = { log() {}, info() {}, warn() {}, error() {} };
const files = [...new Set(Object.values(bundles).flat().map((u) => u.split('?')[0]))];
const subjects = fs.readdirSync(path.join(ROOT, 'js/data/sujets')).filter((f) => f.endsWith('.js')).map((f) => 'js/data/sujets/' + f);
for (const f of [...chapterFiles, 'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', ...files, ...subjects]) vm.runInContext(read(f), win, { filename: f });

const NOUN = '(?:figures?|courbes?|graphiques?|schémas?|diagrammes?|dessins?|croquis|histogrammes?|quadrillages?|patrons?|nuages?|tableaux?|arbres?|repères?|droites? graduées?)';
const HERE = '(?:ci-dessous|ci-contre|ci-après|ci-dessus)';
const PROMISES = [
  new RegExp(`${NOUN}[^.\\n]{0,50}\\b${HERE}`, 'i'),
  new RegExp(`${HERE}[^.\\n]{0,50}\\b${NOUN}`, 'i'),
  new RegExp(`\\b(?:on donne|voici|observe[rz]?) (?:la|le|les|une?) (?:figure|courbe|graphique|schéma|diagramme|dessin|histogramme|nuage)`, 'i'),
  /\bon a (?:tracé|représenté|construit) (?:la|les|deux|trois|quatre) (?:courbes?|droites?|paraboles?)/i
];
/** Une figure, un tableau, une formule disposée en tableau, un programme ou des blocs Scratch. */
const SHOWN = /<svg|<img|<table|class="scratch|```|\|[^\n]*\|[^\n]*\||\\begin\{(?:array|tabular)/;

let errors = 0, seen = 0;
const check = (where, text) => {
  if (typeof text !== 'string') return;
  // Dans une fiche ou un sujet, chaque exercice a sa figure
  for (const part of text.split(/\n(?=#{2,4} )/)) {
    seen++;
    if (SHOWN.test(part)) continue;
    const m = PROMISES.map((re) => part.match(re)).find(Boolean);
    if (m) { errors++; if (errors <= 40) console.error(`❌ ${where} : « ${m[0].replace(/\s+/g, ' ')} » sans rien à voir`); }
  }
};
for (const [id, list] of Object.entries(win.MATHS_WORKSHEETS || {})) list.forEach((f) => check(`fiche ${f.id || id}`, f.statement));
for (const [id, list] of Object.entries(win.MATHS_DS_BANK || {})) list.forEach((d) => check(`devoir ${d.id || id}`, d.statement));
for (const [id, list] of Object.entries(win.MATHS_EXERCISES || {})) list.forEach((e) => check(`exercice ${id} « ${e.title} »`, e.statement));
(win.MATHS_BREVET_PROBLEMS || []).forEach((p) => check(`brevet « ${p.title} »`, p.statement));
(win.MATHS_SUJETS || []).forEach((s) => (s.parties || []).forEach((p, i) => check(`sujet ${s.id}, partie ${i + 1}`, p.enonce)));
const G = win.MathsGenerators;
G._noRecentSave = true;
for (const chapter of win.MATHS_CHAPTERS) for (let tier = 1; tier <= 4; tier++) for (let i = 0; i < N; i++) {
  const q = G.generateForChapter(chapter.id, tier);
  if (q) check(`${chapter.id} palier ${tier} « ${q.title} »`, [q.statement, ...(q.options || [])].join('\n').replace(/\n#{2,4} /g, '\n'));
}
if (errors) { console.error(`\n${errors} énoncé(s) annoncent une figure absente.`); process.exit(1); }
console.log(`✅ Figures annoncées : ${seen} énoncés, aucune figure manquante.`);
