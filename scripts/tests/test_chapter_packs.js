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
const { DATA, PARTS, OUT_DIR } = require('../build_chapters');

const DRAWS = parseInt(process.argv[2], 10) || 25;
/** Cours avec ses figures, générateurs, types d’exercices et remarques sur les erreurs du chapitre. */
const BUDGET_KB = 75;
/** Un chapitre du CRPE embarque les générateurs des chapitres du collège où il puise (jusqu'à dix). */
const BUDGETS_KB = { crpe: 160, veto: 80, capes: 80 };
/** 1T8 (géométrie STD2A) : solides, perspectives, pavages et coniques, presque un dessin par exercice. */
const BUDGETS_CHAPTER_KB = { '1T8': 92 };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const failures = [];
const expect = (cond, label) => { if (!cond) failures.push(label); };

const check = spawnSync(process.execPath, [path.join(ROOT, 'scripts/build_chapters.js'), '--check'], { encoding: 'utf8' });
expect(check.status === 0, check.stderr.trim());

const page = read('index.html');
const json = id => JSON.parse(page.match(new RegExp(`<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)</script>`))[1]);
const packs = json('chapter-packs');
const bundles = json('level-bundles');
expect(Object.keys(packs).join() === Object.keys(bundles).join(), `niveaux découpées : ${Object.keys(packs)}`);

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

/** Fichiers demandés par le site pour un chapitre, dans l'ordre d'exécution le moins favorable permis par le chargeur. */
const { L: urlsOf } = newLoader();
function filesFor(id, parts) {
  const files = urlsOf.chapterUrls(id, parts).map(u => u.split('?')[0]);
  const isCommon = f => /\/commun\.js$/.test(f);
  return [...files.filter(f => !isCommon(f) && !/-exercices\.js$/.test(f)), ...files.filter(isCommon).reverse(), ...files.filter(f => /-exercices\.js$/.test(f)).reverse()];
}

const heaviest = {};
for (const [level, pack] of Object.entries(packs)) {
  const files = bundles[level].map(u => u.split('?')[0]);
  const source = newSite(files);
  const data = newSite(files.filter(f => f.startsWith('js/data/') || f === 'js/atelier.js'));
  const ids = Object.keys(pack.chapitres);
  expect(ids.join() === source.MATHS_CHAPTERS.filter(c => (c.level || '3eme') === level).map(c => c.id).join(), `${level} : chapitres du bloc chapter-packs`);
  expect(!pack.sansBanque === !!data.MATHS_DS_BANK, `${level} : sansBanque`);

  for (const id of ids) {
    // Ce que charge l'onglet Entraînement, et rien d'autre
    const alone = newSite(filesFor(id, ['contenu', 'exercices']));
    const a = draws(alone, id), b = draws(source, id);
    const diff = a.findIndex((q, i) => q !== b[i]);
    expect(diff < 0, `${id} : exercice différent de la source (palier ${1 + Math.floor(diff / DRAWS)}) : ${String(a[diff]).slice(0, 150)}`);
    expect(!a.includes('null'), `${id} : tirage vide`);
    for (const name of ['familles_', 'fautes_']) expect(typeof alone.MathsGenerators[name + id] === typeof source.MathsGenerators[name + id], `${id} : ${name}${id} absent de son morceau`);
    expect(!alone.testErrors.length, `${id} : erreur en console : ${alone.testErrors[0]}`);

    const full = newSite(filesFor(id, PARTS));
    for (const name of Object.values(DATA).flat()) {
      expect(JSON.stringify((full[name] || {})[id]) === JSON.stringify((data[name] || {})[id]), `${id} : ${name} différent de la source`);
    }
    const lesson = w => JSON.stringify((w.CAPES_LESSONS || []).filter(l => l.id === id));
    expect(lesson(full) === lesson(data), `${id} : leçon de CAPES différente de la source`);
    expect(JSON.stringify(full.MATHS_CHAPTERS.find(c => c.id === id)) === JSON.stringify(data.MATHS_CHAPTERS.find(c => c.id === id)), `${id} : fiche du chapitre différente de la source`);

    const kb = filesFor(id, ['contenu', 'exercices']).reduce((sum, f) => sum + gz(f), 0) / 1024;
    const budget = BUDGETS_CHAPTER_KB[id] || BUDGETS_KB[level] || BUDGET_KB;
    if (!heaviest[level] || kb > heaviest[level][1]) heaviest[level] = [id, kb];
    expect(kb <= budget, `${id} : ${kb.toFixed(1)} Ko pour le premier exercice (budget ${budget} Ko)`);
  }

  // Chapitre voisin non chargé : rien, plutôt qu'un exercice d'un autre chapitre ou de la banque
  const only = newSite(filesFor(ids[0], ['contenu', 'exercices']).concat(`${OUT_DIR}/${level}/${ids[1]}-contenu.js`));
  only.MathsDataLoader = { isMissing: id => !!urlsOf._levelOf[id] && !only.MathsChapitres[id] };
  expect(only.MathsGenerators.generateForChapter(ids[1], 1) === null, `${level} : ${ids[1]} non chargé doit renvoyer null`);
  expect(only.testErrors.length === 1, `${level} : le chapitre non chargé doit être signalé en console`);
  expect(only.MathsGenerators.generateForChapter(ids[0], 1) !== null, `${level} : ${ids[0]} chargé doit donner un exercice`);
}

// --- Élève qui passe d'un niveau à l'autre : les morceaux se cumulent sans se gêner ---
{
  const tour = ['6D1', '2S2', 'sante-06', 'pass-11', '1A3', 'veto-13', 'agreg-02', 'veto-04', 'TA8', '1TC2', '1T5', 'L1-LOG', 'capes-12', 'crpe-07', '6D1', '2S1'];
  const visited = newSite([...new Set(tour.flatMap(id => filesFor(id, PARTS)))]);
  for (const id of new Set(tour)) {
    const level = urlsOf.chapterLevel(id);
    const alone = newSite(filesFor(id, ['contenu', 'exercices']));
    const a = draws(visited, id), b = draws(alone, id);
    // Concours : les familles « figures » du lycée s'ajoutent si le chapitre de lycée a été ouvert, comme avec les niveaux
    // entiers ; au CRPE, la banque rédigée passe par mutateExercise dès qu'un niveau du lycée est chargé
    if (['crpe', 'sante', 'pass', 'veto'].includes(level)) expect(!a.includes('null'), `${id} : tirage vide après un parcours de plusieurs niveaux`);
    else expect(a.join() === b.join(), `${id} : exercices modifiés par les autres niveaux chargés`);
    expect(!visited.testErrors.length, `parcours de plusieurs niveaux : ${visited.testErrors[0]}`);
  }
}

// --- Le reste du site (moteurs, outils, événements) ne peut compter que sur ce que contient chaque commun.js ---
{
  const levelFiles = new Set(Object.values(bundles).flat().map(u => u.split('?')[0]));
  const outside = ['js', 'js/app', 'js/data'].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`)).filter(f => !levelFiles.has(f));
  expect(outside.some(f => /seasonalGenerators\.js$/.test(f)), 'liste des appels extérieurs incomplète');
  const used = new Set(outside.flatMap(f => [...read(f).matchAll(/\.(\w+)/g)].map(m => m[1])));
  const spaces = ['MathsGenerators', 'MathsAdvancedGenerators', 'MathsLyceeGenerators', 'MathsPremiereVoiesGenerators'];
  const bare = newSite([]);
  const chapterEntry = new RegExp(`^(generate|gen_)(${Object.values(packs).flatMap(p => Object.keys(p.chapitres)).join('|')})$`); // appelées si le chapitre est chargé
  for (const level of Object.keys(packs).filter(l => l !== 'crpe')) {
    const full = newSite(bundles[level].map(u => u.split('?')[0]).filter(f => !/eaGenerators/.test(f)));
    const commun = newSite([`${OUT_DIR}/${level}/commun.js`]);
    for (const ns of spaces) {
      const missing = Object.keys(full[ns] || {}).filter(k => used.has(k) && !(k in (bare[ns] || {})) && !(k in (commun[ns] || {})) && !chapterEntry.test(k));
      expect(!missing.length, `${level} : le site utilise des fonctions de ${ns} absentes de commun.js : ${missing.join(', ')}`);
    }
  }

  // Ancien generatorsCore.js encore en cache (sans registerCollege) : le fichier complet s'enregistre seul
  const old = newSite([]);
  delete old.MathsGenerators.registerCollege;
  script('js/randomGenerators.js').runInContext(old);
  expect(JSON.stringify(draws(old, '5N1')) === JSON.stringify(draws(newSite(['js/randomGenerators.js']), '5N1')), 'randomGenerators.js avec un ancien generatorsCore.js');
}

// --- Chargeur, avec un navigateur minimal ---
function newLoader({ connection, installed = false, serve = null } = {}) {
  const win = createSandbox();
  const requested = [], fetched = [], preloaded = [];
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
      if (s.rel === 'preload') { preloaded.push(s.href); return; }
      requested.push(s);
      if (serve) vm.runInContext(serve(s.src), win, { filename: s.src });
      setImmediate(() => {
        if (state.failNext && s.src.includes(state.failNext)) { state.failNext = null; s.onerror(); } else s.onload();
      });
    }
  };
  win.console = { log() {}, warn() {}, error() {} };
  CORE.slice(0, 1).forEach(f => script(f).runInContext(win));
  script('js/dataLoader.js').runInContext(win);
  return { win, L: win.MathsDataLoader, requested, fetched, preloaded, state };
}

(async () => {
  {
    const { L, requested, preloaded, state } = newLoader();
    await L.ensureChapters(['5N1'], ['contenu', 'exercices']);
    expect(requested.map(s => s.src.replace(/\?.*/, '')).sort().join() === ['5N1-contenu', '5N1-exercices', 'commun'].map(n => `js/chapitres/5eme/${n}.js`).join(),
      `5N1 ne doit charger que ses morceaux : ${requested.map(s => s.src)}`);
    const order = requested.map(s => s.src.replace(/\?.*/, ''));
    expect(order.indexOf('js/chapitres/5eme/commun.js') < order.indexOf('js/chapitres/5eme/5N1-exercices.js') && preloaded.length === 1 && /5N1-exercices/.test(preloaded[0]),
      'exercices : téléchargés tout de suite, exécutés après commun.js');
    expect(requested.every(s => s.async === true && /\?v=[0-9a-f]{6}$/.test(s.src)), 'morceaux : async et versionnés');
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
    expect(L.chapterUrls('crpe-01', ['exercices']).map(u => u.replace(/\?.*|js\/chapitres\//g, '')).join() === 'crpe/commun.js,crpe/crpe-01-exercices.js', 'CRPE : les générateurs du collège sont dans ses propres morceaux');
    expect(['2nde', 'crpe', 'sante', 'pass', 'veto'].every(l => L.hasTests(l)), 'banque de DS présente');
    L._packs = {}; L._levelOf = {}; // retour arrière : bloc chapter-packs retiré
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
  // Mise en ligne entre deux visites : commun.js ancien en cache et exercices récents, l'inverse, puis décalage persistant
  for (const [label, stale, healed] of [['commun.js ancien', /commun\.js\?v=[^&]*$/, true], ['exercices anciens', /exercices\.js\?v=[^&]*$/, true], ['serveur incohérent', /commun\.js/, false]]) {
    let broken = true;
    const serve = url => {
      const text = read(url.split('?')[0]);
      return broken && stale.test(url) ? text.replace(/(Maths(?:Communs|Chapitres) \|\| \{\}\)\[[^\]]+\] = )"\w+"/, '$1"ancien"') : text;
    };
    const { L, win, requested } = newLoader({ serve });
    vm.runInContext('window.MathsGenerators = { registerCollege() {} };', win);
    const ok = await L.ensureChapters(['6N1', '6N2'], ['exercices']).then(() => true, () => false);
    expect(ok === healed && L.areChaptersLoaded(['6N1', '6N2'], ['exercices']) === healed, `${label} : ${healed ? 'réparé' : 'signalé'}`);
    expect(requested.filter(s => /commun\.js.*&r=/.test(s.src)).length <= (healed ? 1 : 2), `${label} : commun.js redemandé une seule fois`);
    broken = false;
    expect(await L.ensureChapters(['6N1', '6N2'], ['exercices']).then(() => true, () => false), `${label} : « Réessayer » aboutit`);
    expect(win.MathsChapitres['6N1'] === win.MathsCommuns['6eme'], `${label} : versions accordées`);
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
  console.log(`test_chapter_packs : OK (${Object.values(packs).reduce((s, p) => s + Object.keys(p.chapitres).length, 0)} chapitres, ${DRAWS} tirages par palier ; plus lourds en Ko : ${Object.values(heaviest).map(([id, kb]) => `${id} ${kb.toFixed(0)}`).join(', ')})`);
})();
