#!/usr/bin/env node
/**
 * Morceaux par chapitre (js/chapitres/, scripts/build_chapters.js) et chargeur js/dataLoader.js.
 *
 * Usage (depuis n'importe où) : node scripts/tests/test_chapter_packs.js [tirages par palier]
 * Sortie : code 0 si tout est conforme, 1 sinon.
 *
 * Vérifications :
 *  - morceaux et bloc chapter-packs à jour avec les sources ;
 *  - chaque chapitre chargé SEUL tire, à graine égale, les mêmes exercices qu'avec le fichier source complet ;
 *  - cours, exercices, fiches, flashcards et DS réunis des morceaux identiques aux sources ;
 *  - poids : ce qu'il faut pour le premier exercice d'un chapitre reste sous BUDGET_KB ;
 *  - un chapitre non chargé ne sert jamais l'exercice d'un autre chapitre ;
 *  - chargeur : morceaux demandés, reprise après échec, ordre de préparation, connexion à ménager.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { spawnSync } = require('child_process');
const { ROOT, createSandbox } = require('./load_site');
const { LEVELS, DATA, PARTS, OUT_DIR } = require('../build_chapters');

const DRAWS = parseInt(process.argv[2], 10) || 25;
const BUDGET_KB = 60;
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const failures = [];
const expect = (cond, label) => { if (!cond) failures.push(label); };

const check = spawnSync(process.execPath, [path.join(ROOT, 'scripts/build_chapters.js'), '--check'], { encoding: 'utf8' });
expect(check.status === 0, check.stderr.trim());

const page = read('index.html');
const json = id => JSON.parse(page.match(new RegExp(`<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)</script>`))[1]);
const packs = json('chapter-packs');
const bundles = json('level-bundles');
expect(Object.keys(packs).join() === Object.keys(LEVELS).join(), `classes découpées : ${Object.keys(packs)}`);

const cache = {};
const script = f => cache[f] || (cache[f] = new vm.Script(read(f), { filename: f }));
const CORE = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map(m => m[1])
  .concat('js/geometryFigures.js', 'js/scratchRenderer.js', 'js/generatorsCore.js');

function newSite(files) {
  const win = createSandbox();
  const errors = [];
  win.console = { log() {}, warn() {}, info() {}, error: (...a) => errors.push(a.join(' ')) };
  [...CORE, ...files].forEach(f => script(f).runInContext(win));
  win.testErrors = errors;
  return win;
}
const packFile = (level, id, part) => `${OUT_DIR}/${level}/${id}-${part}.js`;
const gz = f => zlib.gzipSync(read(f), { level: 6 }).length;
const plain = x => JSON.parse(JSON.stringify(x));

/** Tirages à graine fixe ; identifiants horodatés écartés. */
function draws(win, id) {
  const G = win.MathsGenerators;
  const out = [];
  for (let tier = 1; tier <= 4; tier++) {
    for (let n = 0; n < DRAWS; n++) {
      const q = G.withSeed(`${id}|${tier}|${n}`, () => G.generateForChapter(id, tier));
      const copy = q ? plain(q) : null;
      if (copy) delete copy.id;
      out.push(JSON.stringify(copy));
    }
  }
  return out;
}

let heaviest = ['', 0];
for (const [level, pack] of Object.entries(packs)) {
  const source = newSite([LEVELS[level].generators]);
  const data = newSite(bundles[level].map(u => u.split('?')[0]).filter(f => f.startsWith('js/data/')));
  const ids = Object.keys(pack.chapitres);
  expect(ids.join() === source.MATHS_CHAPTERS.filter(c => c.level === level).map(c => c.id).join(), `${level} : chapitres du bloc chapter-packs`);

  for (const id of ids) {
    // Morceaux dans un ordre défavorable : le fichier commun arrive en dernier
    const alone = newSite([...PARTS.map(p => packFile(level, id, p)), `${OUT_DIR}/${level}/commun.js`]);
    const a = draws(alone, id), b = draws(source, id);
    const diff = a.findIndex((q, i) => q !== b[i]);
    expect(diff < 0, `${id} : exercice différent de la source (palier ${1 + Math.floor(diff / DRAWS)}) : ${String(a[diff]).slice(0, 150)}`);
    expect(!a.includes('null'), `${id} : tirage vide`);

    for (const name of Object.values(DATA).flat()) {
      expect(JSON.stringify((alone[name] || {})[id]) === JSON.stringify((data[name] || {})[id]), `${id} : ${name} différent de la source`);
    }
    expect(((alone.MATHS_DS_BANK || {})[id] || []).length >= 3, `${id} : banque de DS absente (levelHasBank la suppose présente)`);

    const kb = (gz(`${OUT_DIR}/${level}/commun.js`) + gz(packFile(level, id, 'contenu')) + gz(packFile(level, id, 'exercices'))) / 1024;
    if (kb > heaviest[1]) heaviest = [id, kb];
    expect(kb <= BUDGET_KB, `${id} : ${kb.toFixed(1)} Ko pour le premier exercice (budget ${BUDGET_KB} Ko)`);
  }

  // Chapitre voisin non chargé : rien, plutôt qu'un exercice d'un autre chapitre
  const only = newSite([`${OUT_DIR}/${level}/commun.js`, packFile(level, ids[0], 'exercices')]);
  expect(only.MathsGenerators.generateForChapter(ids[1], 1) === null, `${level} : ${ids[1]} non chargé doit renvoyer null`);
  expect(only.testErrors.length === 1, `${level} : le chapitre non chargé doit être signalé en console`);
}

// --- Le reste du site (moteurs, outils, événements) ne peut compter que sur ce que contient chaque commun.js ---
{
  const bare = newSite([]);
  const full = newSite(['js/randomGenerators.js']);
  const college = Object.keys(full.MathsGenerators).filter(k => !(k in bare.MathsGenerators));
  const commonOf = Object.keys(packs).map(level => new Set(Object.keys(newSite([`${OUT_DIR}/${level}/commun.js`]).MathsGenerators)));
  const levelFiles = new Set(Object.values(bundles).flat().map(u => u.split('?')[0]));
  const outside = ['js', 'js/app', 'js/data'].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`)).filter(f => !levelFiles.has(f));
  expect(college.length > 400 && outside.some(f => /seasonalGenerators\.js$/.test(f)), 'liste des appels extérieurs incomplète');
  for (const f of outside) {
    const words = new Set(read(f).match(/\w+/g) || []);
    const missing = college.filter(k => words.has(k) && !commonOf.every(c => c.has(k)))
      .filter(k => !(f === 'js/generatorsCore.js' && k === 'generateN1')); // dernier repli, appelé seulement s'il est chargé
    expect(!missing.length, `${f} utilise des fonctions absentes d'une classe découpée : ${missing.join(', ')}`);
  }

  // Ancien generatorsCore.js encore en cache (sans registerCollege) : le fichier complet s'enregistre seul
  const old = newSite([]);
  delete old.MathsGenerators.registerCollege;
  script('js/randomGenerators.js').runInContext(old);
  expect(JSON.stringify(draws(old, '5N1')) === JSON.stringify(draws(full, '5N1')), 'randomGenerators.js avec un ancien generatorsCore.js');
}

// --- Chargeur, avec un navigateur minimal ---
function newLoader({ connection, installed = false } = {}) {
  const win = createSandbox();
  const requested = [], fetched = [];
  const state = { failNext: null };
  Object.assign(win, {
    setTimeout, clearTimeout,
    navigator: { connection },
    matchMedia: () => ({ matches: installed }),
    fetch: async url => { fetched.push(url); return { ok: true, arrayBuffer: async () => null }; }
  });
  win.document.getElementById = id => (/-(bundles|packs)$/.test(id) ? { textContent: JSON.stringify(id === 'chapter-packs' ? packs : bundles) } : null);
  win.document.createElement = () => ({ remove() {} });
  win.document.head = {
    appendChild(s) {
      requested.push(s);
      setImmediate(() => {
        if (state.failNext && s.src.includes(state.failNext)) { state.failNext = null; s.onerror(); } else s.onload();
      });
    }
  };
  win.console = { log() {}, warn() {}, error() {} };
  CORE.slice(0, 1).forEach(f => script(f).runInContext(win));
  script('js/dataLoader.js').runInContext(win);
  return { L: win.MathsDataLoader, requested, fetched, state };
}

(async () => {
  {
    const { L, requested, state } = newLoader();
    await L.ensureChapters(['5N1'], ['contenu', 'exercices']);
    expect(requested.map(s => s.src.replace(/\?.*/, '')).sort().join() === ['5N1-contenu', '5N1-exercices', 'commun'].map(n => `js/chapitres/5eme/${n}.js`).join(),
      `5N1 ne doit charger que ses morceaux : ${requested.map(s => s.src)}`);
    expect(requested.every(s => s.async === true && /\?v=[0-9a-f]{10}$/.test(s.src)), 'morceaux : async et versionnés');
    expect(L.areChaptersLoaded(['5N1'], ['exercices']) && !L.areChaptersLoaded(['5N1'], ['devoirs']) && !L.areChaptersLoaded(['5N2'], ['exercices']), 'état de chargement des morceaux');
    expect(!L.isLevelLoaded('5eme'), 'un seul chapitre chargé : la classe ne l\'est pas');
    const before = requested.length;
    await L.ensureChapters(['5N1'], ['contenu', 'exercices']);
    expect(requested.length === before, 'un morceau déjà chargé ne l\'est pas deux fois');

    state.failNext = '5N2-exercices';
    let failed = false;
    await L.ensureChapters(['5N2'], ['exercices']).catch(() => { failed = true; });
    expect(failed && !L.areChaptersLoaded(['5N2'], ['exercices']), 'échec signalé');
    await L.ensureChapters(['5N2'], ['exercices']);
    expect(L.areChaptersLoaded(['5N2'], ['exercices']), 'nouvelle tentative après un échec');

    await L.ensureLevel('3eme');
    expect(L.isLevelLoaded('3eme') && requested.some(s => s.src.includes('brevet_problems')), 'classe entière : problèmes de brevet compris');
    expect(L._active === 0, 'compteur de chargements revenu à zéro');
  }
  {
    const { L, requested } = newLoader();
    await L.ensureChapters(['6N1'], ['exercices']);
    expect(L.isLevelLoaded('6eme') && requested.length === bundles['6eme'].length && requested.every(s => s.async === false), 'niveau non découpé : chargé en entier, dans l\'ordre');
  }
  {
    const { L, fetched, requested } = newLoader();
    await L.ensureChapters(['5N4'], ['contenu', 'exercices']);
    const executed = requested.length;
    await L.prepareLevel('5eme', '5N4');
    expect(requested.length === executed, 'la préparation n\'exécute rien');
    const ids = Object.keys(packs['5eme'].chapitres);
    expect(fetched.length === (ids.length - 1) * 2 && !fetched.some(u => /devoirs|5N4/.test(u)), `préparation : reste de la classe sans les devoirs (${fetched.length})`);
    expect(fetched[0].includes(`/${ids[ids.indexOf('5N4') + 1]}-`), `préparation : chapitre suivant d'abord (${fetched[0]})`);
  }
  {
    const { L, fetched } = newLoader({ installed: true });
    await L.prepareLevel('3eme', 'N1');
    expect(fetched.some(u => /N1-devoirs/.test(u)) && fetched.some(u => /brevet_problems/.test(u)), 'application installée : devoirs préparés aussi');
  }
  for (const connection of [{ saveData: true }, { effectiveType: '2g' }, { effectiveType: 'slow-2g' }]) {
    const { L, fetched } = newLoader({ connection });
    await L.prepareLevel('5eme', '5N1');
    expect(fetched.length === 0, `rien d'avance avec ${JSON.stringify(connection)}`);
  }

  if (failures.length) {
    console.error(`test_chapter_packs : ${failures.length} échec(s)`);
    failures.slice(0, 30).forEach(f => console.error(' - ' + f));
    process.exit(1);
  }
  console.log(`test_chapter_packs : OK (${Object.values(packs).reduce((s, p) => s + Object.keys(p.chapitres).length, 0)} chapitres, ${DRAWS} tirages par palier ; plus lourd : ${heaviest[0]}, ${heaviest[1].toFixed(1)} Ko)`);
})();
