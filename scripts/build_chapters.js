#!/usr/bin/env node
/**
 * Découpe tous les niveaux en morceaux par chapitre — L'Établi des Maths
 *
 * À lancer avant build_versions.js :   node scripts/build_chapters.js
 * Vérification seule (tests) :         node scripts/build_chapters.js --check
 *
 * Les sources restent les fichiers déclarés dans <script id="level-bundles"> d'index.html
 * (js/data/*.js, js/randomGenerators.js, js/lyceeGenerators.js…). Ce script en tire, pour chaque
 * niveau, des fichiers légers que js/dataLoader.js charge à l'ouverture d'un chapitre :
 *
 *   js/chapitres/<niveau>/commun.js            outils partagés par les générateurs du niveau
 *   js/chapitres/<niveau>/<id>-contenu.js      cours, flashcards, exercices rédigés
 *   js/chapitres/<niveau>/<id>-exercices.js    générateurs du chapitre (les quatre paliers), après commun.js
 *   js/chapitres/<niveau>/<id>-devoirs.js      banque de DS et fiches rédigées
 *
 * et le bloc <script id="chapter-packs"> d'index.html (empreintes des morceaux).
 * js/chapitres/ est entièrement généré : ne pas le modifier à la main.
 *
 * Générateurs : scripts/js_units.js découpe chaque source en unités (méthodes, constantes, tables par chapitre,
 * enregistrements « reg('2G1', …) ») ; un chapitre reçoit tout ce que ses méthodes d'entrée atteignent
 * par leur nom. Un nom calculé doit donc commencer par un texte fixe suivi de l'identifiant du chapitre (« 'gen_' + id »,
 * voir computedNames), ou figurer en toutes lettres dans une liste de familles. test_chapter_packs.js compare chaque
 * chapitre chargé seul à la source complète.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { createSandbox } = require('./tests/load_site');
const { analyse } = require('./js_units');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = 'js/chapitres';
const CHECK_ONLY = process.argv.includes('--check');

/**
 * Particularités d'un niveau :
 *  - extras : fichiers qui servent à un outil et non à un chapitre (sujets blancs), chargés avec le niveau entier ;
 *  - generators : sources à découper, si ce ne sont pas toutes celles du niveau (les autres chapitres dont il
 *    dépend sont alors chargés depuis leur propre classe : « besoins » du bloc chapter-packs).
 */
const LEVELS = {
  '3eme': { extras: ['js/data/brevet_problems.js'] },
  '1ere': { extras: ['js/eaGenerators.js'] },
  '1tc': { extras: ['js/eaGenerators.js'] },
  '1techno': { extras: ['js/eaGenerators.js'] },
  crpe: { generators: ['js/crpeGenerators.js', 'js/complementsCrpe.js', 'js/complementsCrpeB.js'] }
};

/** Variables globales de données, par morceau ; CAPES_* : voir dataPack. */
const DATA = {
  contenu: ['MATHS_COURSES', 'MATHS_EXERCISES', 'MATHS_EXTRA_FLASHCARDS', 'CAPES_EXERCISES', 'PROOF_EXERCISES'],
  devoirs: ['MATHS_DS_BANK', 'MATHS_WORKSHEETS']
};
const PARTS = ['contenu', 'exercices', 'devoirs'];

/** Une méthode utilisée par au moins ce nombre de chapitres du niveau rejoint commun.js ; en dessous, elle est répétée. */
const SHARED_FROM = 3;
/** Une méthode qui nomme au moins ce nombre de générateurs de chapitre est un aiguillage. */
const DISPATCH_FROM = 8;

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const hash = (text, length = 10) => crypto.createHash('sha1').update(text).digest('hex').slice(0, length);
const header = from => `// Fichier généré par scripts/build_chapters.js d'après ${from} : ne pas modifier.\n`;

function bundlesOf(page) {
  const block = page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/);
  if (!block) throw new Error('index.html : bloc level-bundles introuvable');
  const out = {};
  for (const [level, urls] of Object.entries(JSON.parse(block[1]))) out[level] = urls.map(u => u.split('?')[0]);
  return out;
}

/**
 * Noms calculés relevés dans les sources : this['gen_' + id], this[`_${code}_psa`]… Renvoie rootsOf(id, noms) :
 * les méthodes d'entrée d'un chapitre, dont le nom est un de ces préfixes suivi de son identifiant
 * (écrit « L1-LOG », « L1_LOG » ou « L1LOG »).
 */
function computedNames(sources) {
  const shapes = new Set();
  sources.forEach(text => {
    for (const m of text.matchAll(/\[\s*'([A-Za-z_$][\w$]*)'\s*\+/g)) shapes.add(`${m[1]}|`);
    for (const m of text.matchAll(/\[`([A-Za-z_$][\w$]*)\$\{\w+\}(\w*)`\]/g)) shapes.add(`${m[1]}|${m[2]}`);
  });
  const list = [...shapes].map(x => x.split('|'));
  return (id, names) => {
    const forms = [...new Set([id, id.replace(/-/g, '_'), id.replace(/-/g, '')])].join('|');
    // « N2 » ne doit pas capter « N2bis », ni « G1 » « G10 »
    const re = new RegExp(`^(?:${list.map(([before, after]) => `${before.replace(/\$/g, '\\$')}(?:${forms})${after ? `${after}$` : '(?![0-9])(?!bis)'}`).join('|')})`);
    return names.filter(n => re.test(n));
  };
}

const wordsIn = text => new Set(text.match(/[\w$]+/g) || []);
/** Noms utilisés comme membres : « .nom » ou « 'nom' ». */
const memberWordsIn = text => new Set([...text.matchAll(/[.'"`]([\w$]+)/g)].map(m => m[1]));

/**
 * Découpe les générateurs d'un niveau. outside : noms employés par le reste du site, gardés dans commun.js.
 * Renvoie { commun, byChapter: { id: code }, needs: { id: [chapitres d'une autre classe] } }.
 */
function splitGenerators(files, ids, isChapter, unitsOf, outside) {
  const units = files.flatMap(unitsOf);
  const chapterRoots = new Set();
  const membersByName = new Map();
  const modules = new Map(); // module -> { units, decls: nom -> [unités], chapterGlue: Set }
  units.forEach(u => {
    if (u.module) {
      if (!modules.has(u.module)) modules.set(u.module, { units: [], decls: new Map() });
      const m = modules.get(u.module);
      m.units.push(u);
      (u.type === 'decl' ? u.names : u.type === 'table' || u.type === 'ids' ? [u.name] : []).forEach(n => {
        if (!m.decls.has(n)) m.decls.set(n, []);
        m.decls.get(n).push(u);
      });
    } else if (u.type !== 'members' && u.type !== 'glue') {
      throw new Error(`${u.file} : ${u.type} hors d'un module : ${(u.text || u.name).slice(0, 80)}`);
    }
    if (u.type === 'members') {
      u.items.forEach(item => {
        item.unit = u;
        if (!item.name) return;
        if (!membersByName.has(item.name)) membersByName.set(item.name, []);
        membersByName.get(item.name).push(item);
      });
    }
  });
  const names = [...membersByName.keys()], found = {};
  const rootsFound = id => found[id] || (found[id] = unitsOf.rootsOf(id, names));
  unitsOf.allIds.forEach(id => rootsFound(id).forEach(n => chapterRoots.add(n)));
  // Aiguillage (switch sur les chapitres) : il ne fait pas venir les générateurs qu'il énumère
  membersByName.forEach(list => list.forEach(item => {
    item.dispatch = [...memberWordsIn(item.text)].filter(w => chapterRoots.has(w)).length >= DISPATCH_FROM;
  }));

  // Branchements d'un module qui parcourent une table par chapitre : propres aux morceaux de chapitre
  for (const m of modules.values()) {
    const perChapter = new Set();
    m.decls.forEach((list, name) => { if (list[0].type !== 'decl') perChapter.add(name); });
    let grown = true;
    while (grown) {
      grown = false;
      m.decls.forEach((list, name) => {
        if (perChapter.has(name) || list[0].type !== 'decl') return;
        if ([...wordsIn(list[0].text)].some(w => w !== name && perChapter.has(w))) { perChapter.add(name); grown = true; }
      });
    }
    m.chapterGlue = new Set(m.units.filter(u => u.type === 'glue' && [...wordsIn(u.text)].some(w => perChapter.has(w))));
    m.hasMembers = m.units.some(u => u.type === 'members');
    // Module d'outils, sans méthode ni chapitre (window.MathsGenUtils = U) : entier dans commun.js
    m.plain = !m.hasMembers && !perChapter.size && !m.units.some(u => u.type === 'effect');
  }

  /** Tout ce qu'atteignent des textes de départ. chapters = null : sans chapitre (commun.js). */
  const reach = chapters => {
    const items = new Set(), decls = new Set(), active = new Set(), tables = new Set(), set = new Set(), doneEntries = new Set();
    const queue = [];
    const visit = (text, module, dispatch = false) => queue.push([text, module, dispatch]);
    const entriesOf = (table, module) => (id) => table.entries.filter(e => e.id === id).forEach(e => {
      if (doneEntries.has(e)) return;
      doneEntries.add(e);
      visit(e.text, module);
      if (chapters) for (const w of [...e.text.matchAll(/['"]([\w-]+)['"]/g)].map(x => x[1])) if (isChapter(w)) addChapter(w);
    });
    const useTable = (table, module) => {
      if (tables.has(table)) return;
      tables.add(table);
      table.module = module;
      [...set].forEach(entriesOf(table, module));
    };
    const useItem = item => {
      if (items.has(item)) return;
      items.add(item);
      if (item.entries) useTable(item, item.unit.module);
      else visit(item.text, item.unit.module, item.dispatch);
    };
    const useDecl = u => {
      if (decls.has(u)) return;
      decls.add(u);
      if (u.type === 'decl') visit(u.text, u.module);
      else if (u.type === 'table') useTable(u, u.module);
    };
    const activate = name => {
      if (active.has(name)) return;
      active.add(name);
      modules.get(name).units.filter(u => u.type === 'glue').forEach(u => visit(u.text, name));
    };
    const addChapter = id => {
      if (set.has(id)) return;
      set.add(id);
      rootsFound(id).forEach(n => membersByName.get(n).forEach(useItem));
      units.filter(u => u.type === 'effect' && u.id === id).forEach(u => visit(u.text, u.module));
      for (const [name, m] of modules) {
        const listed = m.units.some(u => (u.type === 'table' && u.entries.some(e => e.id === id)) || (u.type === 'ids' && u.ids.includes(id)));
        if (listed && m.chapterGlue.size) activate(name);
      }
      [...tables].forEach(t => entriesOf(t, t.module)(id));
    };
    const run = () => {
      while (queue.length) {
        const [text, module, dispatch] = queue.pop();
        if (module) {
          const m = modules.get(module);
          wordsIn(text).forEach(w => { if (m.decls.has(w)) m.decls.get(w).forEach(useDecl); });
        }
        memberWordsIn(text).forEach(w => {
          if (!membersByName.has(w) || ((!chapters || dispatch) && chapterRoots.has(w))) return;
          membersByName.get(w).forEach(useItem);
        });
      }
    };
    if (chapters) chapters.forEach(addChapter);
    return { items, set, active, useItem, visit, run };
  };

  // 1. Ce qu'atteint chaque chapitre
  const uses = {}, needs = {}, count = new Map();
  for (const id of ids) {
    const r = uses[id] = reach([id]);
    r.run();
    r.items.forEach(item => count.set(item, (count.get(item) || 0) + 1));
    const foreign = [...r.set].filter(d => d !== id && !ids.includes(d) && !rootsFound(d).length
      && !units.some(u => (u.type === 'table' && u.entries.some(e => e.id === d)) || (u.type === 'effect' && u.id === d)));
    if (foreign.length) needs[id] = foreign;
  }

  // 2. commun.js : méthodes partagées, points d'entrée, outils sans module
  const base = reach(null);
  units.forEach(u => {
    if (u.type === 'glue' && !u.module) base.visit(u.text, null);
    if (u.type === 'members') u.items.forEach(item => {
      if (!item.name || (count.get(item) || 0) >= SHARED_FROM || (outside.has(item.name) && !chapterRoots.has(item.name))) base.useItem(item);
    });
  });
  base.run();

  // 3. Écriture d'un morceau : unités dans l'ordre des sources, constantes de module utilisées seulement
  const emit = (keep, set, active, isBase) => {
    let out = '';
    const keepEntry = e => set.has(e.id);
    const tableText = t => {
      const entries = t.entries.filter(keepEntry);
      if (t.assign) return entries.map(e => e.text).join('\n');
      const body = entries.map(e => e.text).join(',\n');
      if (t.extend) return entries.length ? `Object.assign(${t.name}, {\n${body}\n});` : '';
      return `const ${t.name} = {${body ? `\n${body}\n` : ''}};`;
    };
    const membersText = u => {
      const items = u.items.filter(keep);
      const plain = items.filter(i => !i.entries);
      const register = /randomGenerators/.test(u.file);
      let text = plain.length
        ? (register ? `window.${u.ns}.registerCollege({` : `window.${u.ns} = Object.assign(window.${u.ns} || {}, {`) + `\n${plain.map(i => i.text).join(',\n')}\n${register ? '});' : '});'}\n`
        : '';
      // Table par chapitre : ce qui est déjà en place (familles ajoutées par un autre morceau) l'emporte
      items.filter(i => i.entries).forEach(i => {
        const entries = i.entries.filter(keepEntry).map(e => e.text).join(',\n');
        text += `window.${u.ns} = window.${u.ns} || {};\nwindow.${u.ns}.${i.name} = Object.assign({\n${entries}\n}, window.${u.ns}.${i.name});\n`;
      });
      return text;
    };
    const seenModules = new Set();
    for (const u of units) {
      if (!u.module) {
        if (u.type === 'members') out += membersText(u);
        else if (isBase) out += u.text + '\n';
        continue;
      }
      if (seenModules.has(u.module)) continue;
      seenModules.add(u.module);
      const m = modules.get(u.module);
      const texts = new Map();
      m.units.forEach(x => {
        if (x.type === 'members' && x.items.some(keep)) texts.set(x, membersText(x));
        if (x.type === 'effect' && set.has(x.id)) texts.set(x, x.text);
      });
      if (!texts.size && !active.has(u.module) && !(isBase && m.plain)) continue;
      m.units.forEach(x => {
        if (x.type === 'glue' && (active.has(u.module) || !m.chapterGlue.has(x))) texts.set(x, x.text);
      });
      // Constantes atteintes depuis ce qui précède
      const pending = [...texts.values()];
      while (pending.length) {
        wordsIn(pending.pop()).forEach(w => (m.decls.get(w) || []).forEach(d => {
          if (texts.has(d)) return;
          const text = d.type === 'decl' ? d.text : d.type === 'table' ? tableText(d) : `const ${d.name} = [${d.ids.filter(x => set.has(x)).map(x => `'${x}'`).join(', ')}];`;
          texts.set(d, text);
          pending.push(text);
        }));
      }
      out += `(function () {\n${m.units.filter(x => texts.get(x)).map(x => texts.get(x).trim()).join('\n')}\n})();\n`;
    }
    return out;
  };
  const byChapter = {};
  for (const id of ids) byChapter[id] = emit(item => uses[id].items.has(item) && (item.entries || !base.items.has(item)), uses[id].set, uses[id].active, false);
  return { commun: emit(item => base.items.has(item), new Set(), new Set(), true), byChapter, needs };
}

/** Tous les fichiers générés { chemin: contenu } et le contenu du bloc chapter-packs. */
function build() {
  const page = read('index.html');
  const bundles = bundlesOf(page);
  const files = {};
  const packs = {};

  const index = createSandbox();
  for (const m of page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)) vm.runInContext(read(m[1]), index, { filename: m[1] });
  const allIds = index.MATHS_CHAPTERS.map(c => c.id);
  const known = new Set(allIds);
  const isChapter = id => known.has(id);

  const analysed = {};
  const unitsOf = f => analysed[f] || (analysed[f] = analyse(read(f), f, isChapter));
  unitsOf.allIds = allIds;
  unitsOf.rootsOf = computedNames([...new Set(Object.values(bundles).flat())].filter(f => !f.startsWith('js/data/')).map(read));

  // Noms employés par le reste du site (moteurs, outils, événements)
  const levelFiles = new Set(Object.values(bundles).flat());
  const outside = new Set();
  ['js', 'js/app', 'js/data'].forEach(dir => fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.js') && !levelFiles.has(`${dir}/${f}`))
    .forEach(f => memberWordsIn(read(`${dir}/${f}`)).forEach(w => outside.add(w))));

  for (const level of Object.keys(bundles)) {
    const spec = LEVELS[level] || {};
    const ids = index.MATHS_CHAPTERS.filter(c => (c.level || '3eme') === level).map(c => c.id);
    const dir = `${OUT_DIR}/${level}`;
    const extras = spec.extras || [];
    const dataFiles = bundles[level].filter(f => f.startsWith('js/data/') && !extras.includes(f));
    const generators = spec.generators || bundles[level].filter(f => !f.startsWith('js/data/') && !extras.includes(f));

    // Données
    const win = createSandbox();
    for (const f of dataFiles) vm.runInContext(read(f), win, { filename: f });
    for (const name of Object.values(DATA).flat()) {
      const stray = Object.keys(win[name] || {}).filter(id => !known.has(id));
      if (stray.length) throw new Error(`${level} : ${name} contient des chapitres inconnus : ${stray.join(', ')}`);
    }
    const dataPack = (id, part) => {
      const key = JSON.stringify(id), written = {};
      let out = header(dataFiles.join(', '));
      for (const name of DATA[part]) {
        if (!win[name] || !win[name][id]) continue;
        const json = JSON.stringify(win[name][id]);
        // Même contenu sous deux noms (PROOF_EXERCISES, CAPES_EXERCISES…) : écrit une seule fois
        out += `(window.${name} = window.${name} || {})[${key}] = ${written[json] ? `window.${written[json]}[${key}]` : json};\n`;
        written[json] = written[json] || name;
      }
      if (part !== 'contenu') return out;
      // CAPES : leçon d'oral (liste), et fiche du chapitre complétée
      const lesson = (win.CAPES_LESSONS || []).find(l => l.id === id);
      if (lesson) out += `window.CAPES_LESSONS = (window.CAPES_LESSONS || []).filter(function (l) { return l.id !== ${JSON.stringify(id)}; }).concat(${JSON.stringify(lesson)});\n`;
      const card = (win.CAPES_CHAPTERS || []).find(c => c.id === id);
      if (card) out += `Object.assign((window.MATHS_CHAPTERS || []).find(function (c) { return c.id === ${JSON.stringify(id)}; }) || {}, ${JSON.stringify(card)});\n`;
      return out;
    };

    // Générateurs
    const { commun, byChapter, needs } = splitGenerators(generators, ids, isChapter, unitsOf, outside);
    const from = header(generators.join(', '));
    const chapitres = {};
    // Même empreinte dans commun.js et dans les exercices qui en dépendent : js/dataLoader.js repère un décalage de version
    const stamp = JSON.stringify(hash(commun, 6));
    files[`${dir}/commun.js`] = `${from}${commun}(window.MathsCommuns = window.MathsCommuns || {})[${JSON.stringify(level)}] = ${stamp};\n`;
    for (const id of ids) {
      const content = {
        contenu: dataPack(id, 'contenu'),
        // Marque lue par generateForChapter : sans elle, un chapitre non chargé ne sert aucun exercice
        exercices: `${from}${byChapter[id]}(window.MathsChapitres = window.MathsChapitres || {})[${JSON.stringify(id)}] = ${stamp};\n`,
        devoirs: dataPack(id, 'devoirs')
      };
      for (const part of PARTS) files[`${dir}/${id}-${part}.js`] = content[part];
      chapitres[id] = PARTS.map(part => hash(content[part], 6));
    }
    packs[level] = { commun: hash(files[`${dir}/commun.js`], 6), chapitres, extras: extras.map(f => `${f}?v=${hash(fs.readFileSync(path.join(ROOT, f)))}`) };
    if (Object.keys(needs).length) packs[level].besoins = needs;
    if (!win.MATHS_DS_BANK) packs[level].sansBanque = true;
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
module.exports = { PARTS, DATA, OUT_DIR, build };
