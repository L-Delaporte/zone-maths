#!/usr/bin/env node
/**
 * Découpe les classes en morceaux par chapitre — L'Établi des Maths
 *
 * À lancer avant build_versions.js :   node scripts/build_chapters.js
 * Vérification seule (tests) :         node scripts/build_chapters.js --check
 *
 * Les sources restent js/randomGenerators.js et js/data/*.js (liste : <script id="level-bundles">
 * d'index.html). Ce script en tire, pour chaque classe de LEVELS, des fichiers légers que
 * js/dataLoader.js charge à l'ouverture d'un chapitre :
 *
 *   js/chapitres/<classe>/commun.js            fonctions partagées par les générateurs de la classe
 *   js/chapitres/<classe>/<id>-contenu.js      cours, flashcards, exercices rédigés
 *   js/chapitres/<classe>/<id>-exercices.js    générateurs du chapitre (les quatre paliers)
 *   js/chapitres/<classe>/<id>-devoirs.js      banque de DS et fiches rédigées
 *
 * et le bloc <script id="chapter-packs"> d'index.html (empreintes des morceaux).
 * js/chapitres/ est entièrement généré : ne pas le modifier à la main.
 *
 * Le découpage s'arrête si un chapitre appelle le code d'un autre chapitre : une fonction
 * partagée ne doit pas porter d'identifiant de chapitre dans son nom.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { createSandbox } = require('./tests/load_site');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = 'js/chapitres';
const CHECK_ONLY = process.argv.includes('--check');

/** Classes découpées ; generators : fichier qui appelle MathsGenerators.registerCollege. */
const LEVELS = {
  '5eme': { generators: 'js/randomGenerators.js' },
  '4eme': { generators: 'js/randomGenerators.js' },
  '3eme': { generators: 'js/randomGenerators.js', extras: ['js/data/brevet_problems.js'] }
};

/** Variables globales de données, par morceau. */
const DATA = {
  contenu: ['MATHS_COURSES', 'MATHS_EXERCISES', 'MATHS_EXTRA_FLASHCARDS'],
  devoirs: ['MATHS_DS_BANK', 'MATHS_WORKSHEETS']
};
const PARTS = ['contenu', 'exercices', 'devoirs'];

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const hash = text => crypto.createHash('sha1').update(text).digest('hex').slice(0, 10);
const header = from => `// Fichier généré par scripts/build_chapters.js d'après ${from} : ne pas modifier.\n`;

function bundlesOf(page) {
  const block = page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/);
  if (!block) throw new Error('index.html : bloc level-bundles introuvable');
  const out = {};
  for (const [level, urls] of Object.entries(JSON.parse(block[1]))) out[level] = urls.map(u => u.split('?')[0]);
  return out;
}

/** Objet des générateurs d'un fichier source, tel qu'il est passé à registerCollege. */
function captureGenerators(file) {
  const win = createSandbox();
  let captured = null;
  win.MathsGenerators = { registerCollege(methods) { captured = methods; } };
  vm.runInContext(read(file), win, { filename: file });
  if (!captured) throw new Error(`${file} : aucun appel à MathsGenerators.registerCollege`);
  return captured;
}

/** Source d'une méthode, prête à figurer dans un littéral objet. */
function methodSource(methods, key) {
  const value = methods[key];
  if (typeof value !== 'function') throw new Error(`${key} : seules des fonctions peuvent être découpées`);
  const text = value.toString();
  return text.startsWith(`${key}(`) ? text : `${key}: ${text}`;
}

/** Répartit les méthodes : { commun: [clés], byChapter: { id: [clés] } } pour les chapitres donnés. */
function splitMethods(methods, allIds, ids) {
  const keys = Object.keys(methods);
  const known = new Set(keys);
  const longestFirst = allIds.slice().sort((a, b) => b.length - a.length);
  const owner = {};
  for (const key of keys) {
    // « N2 » ne doit pas capter « N2bis », ni « G1 » « G10 »
    owner[key] = longestFirst.find(id => new RegExp(`${id}(?![0-9])(?!bis)`).test(key)) || null;
  }
  const calls = key => [...methodSource(methods, key).matchAll(/\.(\w+)/g)].map(m => m[1]).filter(k => known.has(k) && k !== key);
  const common = new Set();
  const byChapter = {};
  for (const id of ids) {
    byChapter[id] = keys.filter(k => owner[k] === id);
    if (!byChapter[id].includes(`generate${id}`)) throw new Error(`Générateur absent : generate${id}`);
    const seen = new Set();
    const stack = byChapter[id].slice();
    while (stack.length) {
      const key = stack.pop();
      if (seen.has(key)) continue;
      seen.add(key);
      if (owner[key] && owner[key] !== id) throw new Error(`Le chapitre ${id} appelle ${key}, qui appartient au chapitre ${owner[key]}`);
      if (!owner[key]) common.add(key);
      stack.push(...calls(key));
    }
  }
  return { common: keys.filter(k => common.has(k)), byChapter };
}

/** Tous les fichiers générés { chemin: contenu } et le contenu du bloc chapter-packs. */
function build() {
  const page = read('index.html');
  const bundles = bundlesOf(page);
  const files = {};
  const packs = {};

  const index = createSandbox();
  for (const m of page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)) vm.runInContext(read(m[1]), index, { filename: m[1] });
  const chaptersOf = level => index.MATHS_CHAPTERS.filter(c => (c.level || '3eme') === level).map(c => c.id);
  const generatorSources = {};

  for (const [level, spec] of Object.entries(LEVELS)) {
    const ids = chaptersOf(level);
    const dir = `${OUT_DIR}/${level}`;
    const extras = spec.extras || [];
    const dataFiles = bundles[level].filter(f => f.startsWith('js/data/') && !extras.includes(f));
    const unknown = bundles[level].filter(f => !f.startsWith('js/data/') && f !== spec.generators);
    if (unknown.length) throw new Error(`${level} : fichiers non pris en charge : ${unknown.join(', ')}`);

    // Données
    const win = createSandbox();
    for (const f of dataFiles) vm.runInContext(read(f), win, { filename: f });
    for (const name of Object.values(DATA).flat()) {
      const stray = Object.keys(win[name] || {}).filter(id => !ids.includes(id));
      if (stray.length) throw new Error(`${level} : ${name} contient des chapitres d'une autre classe : ${stray.join(', ')}`);
    }
    const dataPack = (id, names) => header(dataFiles.join(', ')) + names
      .filter(name => win[name] && win[name][id])
      .map(name => `(window.${name} = window.${name} || {})[${JSON.stringify(id)}] = ${JSON.stringify(win[name][id])};\n`).join('');

    // Générateurs
    const src = generatorSources[spec.generators] || (generatorSources[spec.generators] = captureGenerators(spec.generators));
    const { common, byChapter } = splitMethods(src, Object.keys(LEVELS).flatMap(chaptersOf), ids);
    const methodPack = keys => `${header(spec.generators)}window.MathsGenerators.registerCollege({\n${keys.map(k => methodSource(src, k)).join(',\n')}\n});\n`;

    const chapitres = {};
    const commun = files[`${dir}/commun.js`] = methodPack(common);
    for (const id of ids) {
      const content = {
        contenu: dataPack(id, DATA.contenu),
        exercices: methodPack(byChapter[id]),
        devoirs: dataPack(id, DATA.devoirs)
      };
      for (const part of PARTS) files[`${dir}/${id}-${part}.js`] = content[part];
      chapitres[id] = PARTS.map(part => hash(content[part]));
    }
    packs[level] = { commun: hash(commun), chapitres, extras: extras.map(f => `${f}?v=${hash(fs.readFileSync(path.join(ROOT, f)))}`) };
  }
  return { page, files, packs };
}

function renderBlock(packs) {
  const lines = Object.entries(packs).map(([level, p]) => `    "${level}": ${JSON.stringify(p)}`);
  return `{\n${lines.join(',\n')}\n  }`;
}

function main() {
  const { page, files, packs } = build();
  const blockRe = /(<script id="chapter-packs"[^>]*>\n  )[\s\S]*?(\n  <\/script>)/;
  if (!blockRe.test(page)) throw new Error('index.html : bloc chapter-packs introuvable');
  const newPage = page.replace(blockRe, (m, open, close) => open + renderBlock(packs) + close);

  const outdated = [];
  const root = path.join(ROOT, OUT_DIR);
  const existing = fs.existsSync(root)
    ? fs.readdirSync(root, { recursive: true }).map(f => `${OUT_DIR}/${String(f).replace(/\\/g, '/')}`).filter(f => f.endsWith('.js'))
    : [];
  for (const [rel, content] of Object.entries(files)) {
    if (existing.includes(rel) && read(rel) === content) continue;
    outdated.push(rel);
    if (CHECK_ONLY) continue;
    fs.mkdirSync(path.dirname(path.join(ROOT, rel)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, rel), content);
  }
  for (const rel of existing.filter(f => !(f in files))) {
    outdated.push(`${rel} (en trop)`);
    if (!CHECK_ONLY) fs.unlinkSync(path.join(ROOT, rel));
  }
  if (newPage !== page) {
    outdated.push('index.html');
    if (!CHECK_ONLY) fs.writeFileSync(path.join(ROOT, 'index.html'), newPage);
  }

  const total = Object.keys(files).length;
  if (CHECK_ONLY && outdated.length) {
    console.error(`✖ Morceaux à régénérer (node scripts/build_chapters.js) : ${outdated.slice(0, 8).join(', ')}${outdated.length > 8 ? `… (${outdated.length})` : ''}`);
    process.exit(1);
  }
  console.log(outdated.length ? `✔ ${outdated.length} fichier(s) mis à jour sur ${total} morceaux.` : `✔ Morceaux par chapitre à jour (${total}).`);
}

if (require.main === module) main();
module.exports = { LEVELS, PARTS, DATA, OUT_DIR, build };
