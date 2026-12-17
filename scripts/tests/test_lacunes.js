#!/usr/bin/env node
/**
 * Destructeur de lacunes : carte des compétences, tirage des exercices, règles du test et simulation d'élèves.
 *
 *     node scripts/tests/test_lacunes.js            contrôle
 *     node scripts/tests/test_lacunes.js --details  détail de la simulation par classe et par domaine
 *
 * La simulation tire ses élèves de la même carte que le moteur : elle mesure les règles du test, pas la
 * justesse des prérequis. C'est pourquoi une partie des élèves ne respecte pas la carte (VIOLATION).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadSiteData } = require('./load_site');

const ROOT = path.resolve(__dirname, '..', '..');
const DETAILS = process.argv.includes('--details');
const PUPILS = 10000;
const SLIP = 0.10; // étourderie
const GUESS = 0.02; // bonne réponse au hasard, réponse à saisir
const GUESS_FEW = 0.40; // quand la réponse est l'un des nombres de l'énoncé
const IDK = 0.35; // « Je ne sais pas » quand la compétence manque
const VIOLATION = 0.08; // compétence acquise malgré un prérequis manquant

const errors = [];
const check = (ok, message) => { if (!ok) errors.push(message); };

// --------------------------------------------------------------------------- Chargement
const { win } = loadSiteData();
const run = (file) => vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), win, { filename: file });
const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
run('js/generatorsCore.js');
[...new Set(['6eme', '5eme', '4eme', '3eme'].flatMap((l) => bundles[l] || []).map((u) => u.split('?')[0]))]
  .filter((f) => !f.startsWith('js/data/')).forEach(run);
run('js/data/lacunes.js');
run('js/lacunesEngine.js');

const L = win.MathsLacunes;
const map = win.MATHS_LACUNES;
const chapters = {};
vm.runInContext('MATHS_CHAPTERS', win).forEach((c) => { chapters[c.id] = c; });
const courses = vm.runInContext('MATHS_COURSES', win);
const rank = (level) => L.LEVELS.indexOf(level);

// --------------------------------------------------------------------------- Carte
const ids = map.skills.map((s) => s.id);
check(new Set(ids).size === ids.length, 'identifiant de compétence en double');
map.skills.forEach((s) => {
  check(/^[a-z]+(-[a-z]+)+$/.test(s.id), `${s.id} : identifiant hors convention`);
  check(map.domains[s.domain], `${s.id} : domaine inconnu`);
  check(rank(s.level) >= 0 && rank(s.level) < rank('2nde'), `${s.id} : classe inattendue`);
  s.requires.forEach((r) => {
    check(ids.includes(r), `${s.id} : prérequis inconnu ${r}`);
    if (ids.includes(r)) check(rank(L.skill(r).level) <= rank(s.level), `${s.id} : le prérequis ${r} s'apprend plus tard`);
  });
  s.sources.forEach(([chapter]) => {
    check(chapters[chapter], `${s.id} : chapitre inconnu ${chapter}`);
    if (chapters[chapter]) check(rank(chapters[chapter].level) <= rank(s.level), `${s.id} : exercice de ${chapter}, d'une classe supérieure`);
  });
  if (s.method) {
    const [chapter, start] = s.method;
    const plain = (t) => t.replace(/^Méthode : /, '');
    const found = ((courses[chapter] || {}).methods || []).some((m) => plain(m.title).startsWith(start));
    check(found, `${s.id} : méthode introuvable dans ${chapter} (« ${start} »)`);
    if (chapters[chapter]) check(rank(chapters[chapter].level) <= rank(s.level), `${s.id} : méthode d'une classe supérieure`);
  }
});
if (!errors.length) {
  ids.forEach((id) => check(!L._index().before[id].includes(id), `${id} : boucle de prérequis`));
}

// --------------------------------------------------------------------------- Exercices
if (!errors.length) {
  const G = win.MathsGenerators;
  // Nombre de tirages plutôt que durée : le bac à sable de Node est bien plus lent qu'un navigateur
  const generate = G.generateForChapter;
  let calls = 0;
  G.generateForChapter = function (...args) { calls++; return generate.apply(this, args); };
  let worst = [0, ''];
  map.skills.forEach((s) => s.sources.forEach(([chapter, tier, ...titles]) => titles.forEach((title) => {
    calls = 0;
    let drawn = 0;
    for (let k = 0; k < 10; k++) {
      const q = G.withSeed(`lacunes-${title}-${k}`, () => G.pickByTitle(chapter, tier, title));
      if (!q) continue;
      drawn++;
      check(q.title === title && q.type === 'exact' && q.solution && String(q.answer) !== '', `${s.id} : exercice incomplet (${title})`);
    }
    if (calls / 10 > worst[0]) worst = [calls / 10, `${chapter} « ${title} »`];
    check(drawn === 10, `${s.id} : « ${title} » (${chapter}, palier ${tier}) tiré ${drawn} fois sur 10`);
  })));
  G.generateForChapter = generate;
  check(worst[0] < 80, `titre trop rare : ${worst[0]} tirages en moyenne, ${worst[1]}`);
  if (DETAILS) console.log(`Titre le plus rare : ${worst[0]} tirages en moyenne (${worst[1]})`);
  check(!G._noRecentSave, 'pickByTitle laisse l\'historique suspendu');
  // Deuxième question d'une même compétence : un autre titre quand il en existe un
  const first = L.question('rel-soustraction');
  for (let k = 0; k < 10; k++) {
    check(L.question('rel-soustraction', { answers: [{ s: 'rel-soustraction', r: 'ko', t: first.title }] }).title !== first.title,
      'la deuxième question reprend le même titre');
  }
}

// --------------------------------------------------------------------------- Règles du test
if (!errors.length) {
  const T = (answers, scope = 'fractions', level = '3eme') => ({ level, scope, answers: answers.map(([s, r]) => ({ s, r })) });
  const state = (id, ...answers) => L.states(T(answers))[id].state;
  check(state('fra-quotient', ['fra-quotient', 'ok']) === 'acquis', 'une réussite suffit');
  check(state('fra-produit', ['fra-quotient', 'ok']) === 'acquis', 'prérequis déduit d\'une réussite');
  check(state('fra-produit', ['fra-quotient', 'ok'], ['fra-produit', 'idk']) === 'lacune', 'la réponse directe l\'emporte sur la déduction');
  check(state('fra-comparer', ['fra-comparer', 'ok']) === 'encore', 'réponse devinable : deux réussites');
  check(state('fra-egales', ['fra-egales', 'ko']) === 'encore', 'une erreur n\'est pas une lacune');
  check(state('fra-egales', ['fra-egales', 'ko'], ['fra-egales', 'ko']) === 'lacune', 'deux erreurs : lacune');
  check(state('fra-egales', ['fra-egales', 'idk']) === 'lacune', '« Je ne sais pas » : lacune');
  check(state('fra-egales', ['fra-egales', 'ko'], ['fra-egales', 'ok'], ['fra-egales', 'ok']) === 'fragile', 'une erreur puis deux réussites : fragile');
  check(state('fra-quelconques', ['fra-egales', 'idk']) === 'bloque', 'ce qui dépend d\'une lacune n\'est pas testé');
  check(L.nextSkill(T([['fra-egales', 'ko']])) === 'fra-egales', 'deuxième question sur la même compétence');
  const order = L.repairOrder(T([['fra-quelconques', 'idk'], ['fra-multiples', 'idk'], ['fra-egales', 'idk'], ['fra-meme', 'ok']]));
  check(order.join() === 'fra-egales,fra-multiples,fra-quelconques', `ordre de réparation : ${order.join()}`);
  // Pause et reprise : même question après enregistrement
  const saved = T([['fra-quelconques', 'ko'], ['fra-quelconques', 'ok']]);
  check(L.nextSkill(JSON.parse(JSON.stringify(saved))) === L.nextSkill(saved), 'reprise après une pause');
  L.LEVELS.slice(1).forEach((level) => {
    check(L.domainsFor(level).length >= 4, `${level} : trop peu de domaines proposés`);
    L.domainsFor(level).concat('tout').forEach((scope) => check(L.nextSkill({ level, scope, answers: [] }), `${level}, ${scope} : aucune question`));
  });
}

// --------------------------------------------------------------------------- Simulation
if (!errors.length) {
  const random = win.MathsGenerators.seededRandom('lacunes-simulation');
  const { before } = L._index();
  const depthOf = Object.fromEntries(ids.map((id) => [id, before[id].length]));
  const inOrder = ids.slice().sort((a, b) => depthOf[a] - depthOf[b]);
  const stats = {};
  const add = (key, field, n = 1) => { (stats[key] = stats[key] || {})[field] = ((stats[key] || {})[field] || 0) + n; };

  for (let i = 0; i < PUPILS; i++) {
    const level = L.LEVELS[1 + (i % 4)];
    const scopes = L.domainsFor(level).concat('tout', 'tout');
    const scope = scopes[Math.floor(random() * scopes.length)];
    const strength = 0.35 + 0.6 * random(); // de l'élève très en difficulté à l'élève solide
    const knows = {};
    inOrder.forEach((id) => {
      const s = L.skill(id);
      const ready = s.requires.every((r) => knows[r]);
      const p = Math.min(0.97, strength + 0.06 * (rank(level) - rank(s.level) - 1));
      knows[id] = ready ? random() < p : random() < VIOLATION;
    });
    const test = { level, scope, answers: [] };
    for (let id = L.nextSkill(test); id; id = L.nextSkill(test)) {
      let r;
      if (knows[id]) r = random() < SLIP ? 'ko' : 'ok';
      else if (random() < IDK) r = 'idk';
      else r = random() < (L.skill(id).guess ? GUESS_FEW : GUESS) ? 'ok' : 'ko';
      test.answers.push({ s: id, r });
    }
    const states = L.states(test);
    const keys = ['total', scope === 'tout' ? 'bilan complet' : 'un domaine', `${level} ${scope}`];
    keys.forEach((key) => { add(key, 'pupils'); add(key, 'questions', test.answers.length); });
    if (test.answers.length > L.limit(test)) errors.push('limite de questions dépassée');
    L.targets(test).forEach((id) => {
      const { state, deduced } = states[id];
      keys.forEach((key) => {
        add(key, 'targets');
        if (state === 'inconnu') return add(key, 'unseen');
        if (state === 'bloque') return add(key, 'blocked');
        add(key, 'judged');
        // « Fragile » mène à une réparation : juste si la compétence manque, sans gravité sinon
        const right = knows[id] ? state !== 'lacune' : state !== 'acquis';
        if (right) add(key, 'right');
        if (knows[id] && state === 'lacune') add(key, 'falseGap');
        if (!knows[id] && state === 'acquis') add(key, deduced ? 'missedDeduced' : 'missedDirect');
        return null;
      });
    });
  }

  const pct = (a, b) => `${(100 * (a || 0) / (b || 1)).toFixed(1)} %`;
  const line = (key) => {
    const s = stats[key];
    return `${key.padEnd(18)} ${(s.questions / s.pupils).toFixed(1).padStart(5)} questions | bien classées ${pct(s.right, s.judged)}`
      + ` | lacunes manquées ${pct((s.missedDeduced || 0) + (s.missedDirect || 0), s.judged)} (par déduction ${pct(s.missedDeduced, s.judged)})`
      + ` | fausses lacunes ${pct(s.falseGap, s.judged)} | bloquées ${pct(s.blocked, s.targets)} | pas vues ${pct(s.unseen, s.targets)}`;
  };
  (DETAILS ? Object.keys(stats).sort() : ['total', 'un domaine', 'bilan complet']).forEach((key) => console.log(line(key)));
  Object.keys(stats).forEach((key) => {
    const s = stats[key];
    check(s.right / s.judged >= 0.85, `simulation, ${key} : moins de 85 % de compétences bien classées`);
  });
  // Garde-fou global : le plafond de questions laisse « pas encore testé » une partie des grands domaines (3e, 2nde)
  check(stats.total.unseen / stats.total.targets <= 0.20, 'simulation : plus de 20 % de compétences jamais vues');
}

if (errors.length) {
  [...new Set(errors)].slice(0, 40).forEach((e) => console.error(`❌ ${e}`));
  process.exit(1);
}
console.log(`✅ Destructeur de lacunes : ${ids.length} compétences, ${map.skills.reduce((n, s) => n + s.sources.reduce((m, x) => m + x.length - 2, 0), 0)} titres d'exercices, ${PUPILS} élèves simulés.`);
