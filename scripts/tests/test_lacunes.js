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
const PUPILS = 30000;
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
run('js/adaptiveEngine.js');
[...new Set(['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', 'tale', 'L1', 'L2'].flatMap((l) => bundles[l] || []).map((u) => u.split('?')[0]))]
  .filter((f) => !f.startsWith('js/data/')).forEach(run);
run('js/data/lacunes.js');
run('js/data/lacunes_lycee.js');
run('js/data/lacunes_licence.js');
run('js/lacunesEngine.js');

const L = win.MathsLacunes;
const map = win.MATHS_LACUNES;
const chapters = {};
vm.runInContext('MATHS_CHAPTERS', win).forEach((c) => { chapters[c.id] = c; });
const courses = vm.runInContext('MATHS_COURSES', win);
const rank = (level) => L.rank(level);
// Classes qui ont des années à rattraper, et tests qu'on leur propose
const classes = L.classes().filter((c) => c !== '6eme');
const scopesOf = (level) => L.domainsFor(level).concat(L.cyclesFor(level).length > 1 ? L.cyclesFor(level) : 'tout');

// --------------------------------------------------------------------------- Carte
const ids = map.skills.map((s) => s.id);
const ROOTS = ['dec-valeur', 'dec-euclide', 'dec-priorites', 'fra-sens', 'geo-angle'];
check(new Set(ids).size === ids.length, 'identifiant de compétence en double');
map.skills.forEach((s) => {
  check(/^[a-z]+(-[a-z]+)+$/.test(s.id), `${s.id} : identifiant hors convention`);
  check(map.domains[s.domain], `${s.id} : domaine inconnu`);
  check(rank(s.level) >= 0 && rank(s.level) < rank('L3'), `${s.id} : classe inattendue`);
  s.requires.forEach((r) => {
    check(ids.includes(r), `${s.id} : prérequis inconnu ${r}`);
    if (ids.includes(r)) check(rank(L.skill(r).level) <= rank(s.level), `${s.id} : le prérequis ${r} s'apprend plus tard`);
  });
  (s.uses || []).forEach((r) => {
    check(ids.includes(r) && !s.requires.includes(r) && r !== s.id, `${s.id} : compétence utile inconnue ou en double (${r})`);
    if (ids.includes(r)) check(rank(L.skill(r).level) <= rank(s.level), `${s.id} : ${r} s'apprend plus tard`);
  });
  check(new Set(s.uses || []).size === (s.uses || []).length, `${s.id} : compétence utile citée deux fois`);
  // Au collège, seuls quelques points de départ ne s'appuient sur rien
  if (map.domains[s.domain].cycle !== 'college') check((s.uses || []).length, `${s.id} : aucune compétence utile`);
  else check(s.requires.length || (s.uses || []).length || ROOTS.includes(s.id), `${s.id} : aucun appui`);
  s.sources.forEach(([chapter]) => {
    check(chapters[chapter], `${s.id} : chapitre inconnu ${chapter}`);
    if (chapters[chapter]) check(rank(chapters[chapter].level) <= rank(s.level), `${s.id} : exercice de ${chapter}, d'une classe supérieure`);
  });
  if (s.method) {
    const [chapter, start] = s.method;
    const plain = (t) => t.replace(/^Méthode : /, '');
    const found = ((courses[chapter] || {}).methods || []).find((m) => plain(m.title).startsWith(start));
    // Le rappel est montré seul : ni « graphique du cours », ni « tableau ci-dessus » sans figure dans la méthode
    const alone = found ? [found.example, ...(found.steps || [])].join('\n') : '';
    const elsewhere = /<svg|\|[^\n]*\|/.test(alone) ? null : alone.match(/(?:figure|graphique|tableau|courbe|schéma|droite)[^.\n]{0,40}(?:ci-dessus|ci-dessous|ci-contre|du cours)/i);
    check(!elsewhere, `${s.id} : le rappel renvoie à quelque chose d'invisible (« ${elsewhere && elsewhere[0]} »)`);
    check(found, `${s.id} : méthode introuvable dans ${chapter} (« ${start} »)`);
    if (chapters[chapter]) check(rank(chapters[chapter].level) <= rank(s.level), `${s.id} : méthode d'une classe supérieure`);
  }
  check(!!s.method !== !!s.reminder, `${s.id} : il faut une méthode du cours ou un rappel écrit, pas les deux`);
  if (s.reminder) {
    check(s.reminder.example && s.reminder.steps.length >= 3, `${s.id} : rappel incomplet`);
    [s.reminder.example, ...s.reminder.steps].forEach((text) => {
      check((text.match(/\$/g) || []).length % 2 === 0, `${s.id} : formule mal fermée (${text.slice(0, 40)})`);
      check(!/\d,\d/.test(text), `${s.id} : virgule décimale à écrire {,} (${text.slice(0, 40)})`);
      check(!/\S[;:?!](\s|$)/.test(text.replace(/\*\*/g, '')), `${s.id} : espace manquante avant une ponctuation (${text.slice(0, 40)})`);
    });
  }
});
if (!errors.length) {
  ids.forEach((id) => check(!L._index().before[id].includes(id), `${id} : boucle de prérequis`));
  // Pas de boucle non plus en mêlant prérequis et compétences utiles : une réparation ne doit pas tourner en rond
  const done = {};
  const visit = (id, way) => {
    if (way.includes(id)) { check(false, `boucle : ${way.concat(id).join(' → ')}`); return; }
    if (done[id]) return;
    L.skill(id).requires.concat(L.skill(id).uses || []).forEach((r) => visit(r, way.concat(id)));
    done[id] = true;
  };
  ids.forEach((id) => visit(id, []));
}

// --------------------------------------------------------------------------- Exercices
if (!errors.length) {
  const G = win.MathsGenerators;
  const E0 = win.MathsAdaptiveEngine;
  // Nombre de tirages plutôt que durée : le bac à sable de Node est bien plus lent qu'un navigateur
  const generate = G.generateForChapter;
  let calls = 0;
  G.generateForChapter = function (...args) { calls++; return generate.apply(this, args); };
  let worst = [0, ''];
  map.skills.forEach((s) => s.sources.forEach(([chapter, tier, ...titles]) => titles.forEach((title) => {
    calls = 0;
    let drawn = 0;
    for (let k = 0; k < 10; k++) {
      const q = G.withSeed(`lacunes-${title}-${k}`, () => G.pickByTitle(chapter, tier, title, { typed: s.typed }));
      if (!q) continue;
      drawn++;
      // La réponse attendue, tapée telle quelle, doit être acceptée : sinon une bonne réponse deviendrait une lacune
      check(E0.validateAnswer(String(q.answer), q), `${s.id} : réponse attendue refusée (${title} : ${q.answer})`);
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

// --------------------------------------------------------------------------- Forme de la réponse
if (!errors.length) {
  const advice = (value, answer, statement = '', more = {}) => !!L.shapeAdvice(value, { type: 'exact', answer, statement, ...more });
  check(advice('e^(6x)', '6') && advice('-5+55i', '(-5;55)') && advice('(12;-12)', '(-12;12)', 'dans l\'ordre croissant'), 'forme : conseil attendu');
  check(advice('10^-2', '-2') && advice('10⁻²', '-2') && advice('2^(9)', '9') && advice('240π', '240') && advice('240 pi', '240')
    && advice('40 %', '0,4') && advice('(5;-9)', '(-9;5)', 'sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$'), 'forme : exposant, π, pourcentage ou ordre');
  check(!advice('10^-3', '-2') && !advice('250π', '240') && !advice('41 %', '0,4') && !advice('1000', '3'), 'forme : une vraie erreur reste une erreur');
  const typed = (value, answer) => win.MathsAdaptiveEngine.validateAnswer(value, { type: 'exact', answer, statement: '' });
  check(typed('= 30', '30') && typed(' =-1/2', '-1/2') && !typed('= 31', '30'), 'signe = devant la réponse');
  // Valeurs remarquables et fonctions réciproques : réponses à écrire, sans qu'une seule réponse domine
  ['tri-valeurs', 'ana-reciproques'].forEach((id) => {
    const seen = {};
    for (let k = 0; k < 80; k++) { const q = win.MathsGenerators.withSeed(`${id}-${k}`, () => L.question(id)); seen[q.answer] = (seen[q.answer] || 0) + 1; }
    check(Object.keys(seen).length >= 7 && Math.max(...Object.values(seen)) <= 32 && Object.keys(seen).some((a) => /[√π]/.test(a)), `${id} : réponses trop peu variées ${JSON.stringify(seen)}`);
  });
  check(!advice('6', '6') && !advice('7', '6') && !advice('π/6', '(1/6;5/6)') && !advice('aucune', '(1;2)')
    && !advice('(12;-12)', '(-12;12)') && !advice('2x', '3x', '', { answerType: 'developpement' }), 'forme : conseil de trop');
}

// --------------------------------------------------------------------------- Calculatrice et questions ratées
if (!errors.length) {
  const G = win.MathsGenerators;
  map.skills.forEach((s) => {
    for (let k = 0; k < 12; k++) {
      const q = G.withSeed(`calc-${s.id}-${k}`, () => L.question(s.id));
      if (!s.calc) check(!/\\approx|≈/.test(q.solution), `${s.id} : valeur approchée sans calculatrice permise (${q.title})`);
      if (k > 2) continue;
      // Retrouvée à l'identique après la sauvegarde, même si l'élève a fait d'autres exercices entre-temps
      const a = L.record(s.id, 'ko', q, ' <b>12</b> ');
      check(a.v === '<b>12</b>' && a.k, `${s.id} : question ratée non gardée (${q.answer})`);
      G._recentGeneratedStatements = { [q.chapterId]: [G._statementKey(q.statement)] };
      const again = L.replay(JSON.parse(JSON.stringify(a)));
      check(again && again.statement === q.statement && again.solution === q.solution, `${s.id} : question ratée introuvable (${q.title})`);
      check(L.replay({ ...a, e: 'autre' }) === null, `${s.id} : une question modifiée depuis ne doit pas s'afficher`);
    }
  });
  G._recentGeneratedStatements = {};
  const q = L.question('fra-egales');
  check(!L.record('fra-egales', 'ok', q, '1').k && !('v' in L.record('fra-egales', 'idk', q, null)), 'question réussie ou « Je ne sais pas » : rien de trop dans la sauvegarde');
  check(L.reviewOf({ level: '4eme', scope: 'fractions', answers: [{ s: 'fra-egales', r: 'ok' }] }) === null, 'aucune question ratée à revoir');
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
  // Un prérequis jamais vérifié passe après ; à égalité, la plus ancienne d'abord
  const next = L.orderOf({ 'fra-produit': { state: 'inconnu' }, 'fra-enchainer': { state: 'lacune' }, 'fra-quotient': { state: 'lacune' }, 'fra-quelconques': { state: 'lacune' } });
  check(next[0] === 'fra-quelconques', `ordre de réparation, prérequis non vérifié : ${next.join()}`);
  // Pause et reprise : même question après enregistrement
  const saved = T([['fra-quelconques', 'ko'], ['fra-quelconques', 'ok']]);
  check(L.nextSkill(JSON.parse(JSON.stringify(saved))) === L.nextSkill(saved), 'reprise après une pause');
  classes.forEach((level) => {
    check(L.domainsFor(level).length >= 4, `${level} : trop peu de domaines proposés`);
    scopesOf(level).forEach((scope) => check(L.nextSkill({ level, scope, answers: [] }), `${level}, ${scope} : aucune question`));
  });
}

// --------------------------------------------------------------------------- Classes, cycles et option
if (!errors.length) {
  const top = (level) => Math.max(...L.pastSkills(level).map((s) => rank(s.level)));
  [['crpe', '3eme'], ['1ere', '2nde'], ['1tc', '2nde'], ['1techno', '2nde'], ['tale', '1ere'], ['sante', 'tale'], ['pass', 'tale'], ['veto', 'tale'], ['L1', 'tale'], ['L2', 'L1'], ['L3', 'L2'], ['capes', 'L2'], ['agreg', 'L2']]
    .forEach(([level, last]) => check(top(level) === rank(last), `${level} : doit revoir jusqu'à ${last}`));
  ['sante', 'pass', 'veto', 'tale'].forEach((level) => check(!L.domainsFor(level).includes('expertes'), `${level} : option proposée`));
  check(L.domainsFor('L1').includes('expertes'), 'L1 : option absente');
  L.targets({ level: 'L1', scope: 'lycee', answers: [] }).forEach((id) => check(L.skill(id).domain !== 'expertes' && map.domains[L.skill(id).domain].cycle === 'lycee', `bilan du lycée : ${id}`));
  check(L.cyclesFor('L3').join() === 'superieur,lycee,college' && L.cyclesFor('crpe').join() === 'college', 'cycles proposés');
  check(L.limit({ scope: 'lycee' }) === L.MAX_ALL && !L.canContinue({ level: 'L1', scope: 'lycee', answers: [] }), 'bilan d\'un cycle : 25 questions');
  // Une lacune de lycée fait descendre jusqu'au collège
  const down = { level: 'tale', scope: 'algebre', answers: [{ s: 'alg-equation', r: 'idk' }] };
  const seen = [];
  for (let id = L.nextSkill(down); id; id = L.nextSkill(down)) { seen.push(id); down.answers.push({ s: id, r: 'idk' }); }
  check(seen.includes('lit-equation-double') || seen.includes('lit-equation'), `pas de descente au collège : ${seen.join()}`);
}

// --------------------------------------------------------------------------- Carnet, réparations et contrôles
if (!errors.length) {
  const same = (label, got, want) => check(JSON.stringify(got) === JSON.stringify(want), `${label} : ${JSON.stringify(got)} au lieu de ${JSON.stringify(want)}`);
  const newBook = () => ({ skills: {}, won: [], domains: [] });
  const st = (book, id, level = '4eme') => L.profile(book, level)[id].state;
  const day = '2026-12-17';
  same('dates', [L.addDays('2026-12-30', 3), L.addDays('2028-02-28', 1)], ['2027-01-02', '2028-02-29']);

  // Report d'un test : direct, déduit, bloqué
  const book = newBook();
  const test = L.newTest(book, '4eme', 'fractions');
  test.answers = [['fra-multiples', 'ok'], ['fra-quantite', 'idk'], ['fra-sens', 'ko']].map(([s, r]) => ({ s, r }));
  L.merge(book, test, day);
  same('report direct', book.skills['fra-multiples'], { st: 'acquis', at: day });
  same('report déduit', book.skills['fra-egales'], { st: 'acquis', at: day, ded: true });
  check(st(book, 'fra-sens') === 'inconnu' && !book.skills['fra-sens'], 'une seule erreur : rien de certain à reporter');
  check(st(book, 'fra-quantite') === 'lacune', 'lacune reportée');

  // Compléter : ne repose ni le connu, ni ce qui dépend d'une lacune
  const rest = L.newTest(book, '4eme', 'fractions', true);
  const asked = [];
  for (let id = L.nextSkill(rest); id; id = L.nextSkill(rest)) { asked.push(id); rest.answers.push({ s: id, r: 'ok' }); }
  check(asked.length > 0 && !asked.includes('fra-multiples') && !asked.includes('fra-quantite'), `compléter repose du connu : ${asked.join()}`);

  // Réparation : quatre réussites sur les cinq dernières ; deux échecs de suite ramènent au rappel
  L.openRepair(book, 'fra-quantite', day);
  same('début de réparation', book.skills['fra-quantite'], { st: 'lacune', at: day, rep: { step: 'rappel', last: [] } });
  book.skills['fra-quantite'].rep.step = 'seul';
  same('suite mêlée', [1, 0, 1, 1].map((ok) => L.soloAnswer(book, 'fra-quantite', !!ok, day)), ['encore', 'encore', 'encore', 'encore']);
  same('objectif atteint', L.soloAnswer(book, 'fra-quantite', true, day), 'reparee');
  same('premier contrôle à J+3', book.skills['fra-quantite'], { st: 'reparee', at: day, stage: 0, due: '2026-12-20' });
  L.openRepair(book, 'fra-sens', day);
  same('deux échecs de suite', [1, 0, 0].map((ok) => L.soloAnswer(book, 'fra-sens', !!ok, day)), ['encore', 'encore', 'bloquee']);
  same('retour au rappel', book.skills['fra-sens'].rep, { step: 'rappel', last: [] });
  check(L.shakyPrerequisite(book, 'fra-multiples') === 'fra-egales' || L.shakyPrerequisite(book, 'fra-multiples') === 'fra-meme', 'prérequis déduit : à vérifier');
  // Réparation bloquée : une compétence utile n'est proposée que si elle est signalée au carnet
  const leaning = { skills: { 'der-polynome': { st: 'acquis', at: day } }, won: [], domains: [] };
  check(L.shakyPrerequisite(leaning, 'der-quotient') === null, 'compétence utile jamais testée : pas proposée');
  leaning.skills['lit-developper'] = { st: 'lacune', at: day };
  check(L.shakyPrerequisite(leaning, 'der-quotient') === 'lit-developper', 'compétence utile en lacune : à proposer');
  // La réparation l'emporte sur un nouveau test réussi, pas sur un test raté
  const again = L.newTest(book, '4eme', 'fractions');
  again.answers = [{ s: 'fra-quantite', r: 'ok' }];
  L.merge(book, again, day);
  check(book.skills['fra-quantite'].st === 'reparee', 'un test réussi ne supprime pas les contrôles');

  // Contrôles : J+3, J+10, J+30
  const check1 = (today, ...r) => r.map((x) => L.checkAnswer(book, 'fra-quantite', x, today, '4eme')).pop();
  same('rien avant la date', L.dueSkills(book, '2026-12-19'), []);
  same('à vérifier', L.nextCheck(book, '2026-12-20'), 'fra-quantite');
  same('contrôle 1', [check1('2026-12-20', 'ok', 'ko', 'ok'), book.skills['fra-quantite'].due], ['valide', '2026-12-27']);
  same('contrôle 2', [check1('2026-12-27', 'ok', 'ok'), book.skills['fra-quantite'].due], ['valide', '2027-01-16']);
  same('contrôle 3', [check1('2027-01-16', 'ok', 'ok'), book.skills['fra-quantite'].st, book.won], ['detruite', 'detruite', ['fra-quantite']]);
  book.skills['fra-egales'] = { st: 'reparee', at: day, stage: 1, due: day };
  same('contrôle raté', [L.checkAnswer(book, 'fra-egales', 'idk', day), book.skills['fra-egales']], ['fragile', { st: 'fragile', at: day }]);

  // Domaine remis à niveau : tout acquis, dont une lacune détruite ; reste gagné ensuite
  const full = newBook();
  L.pastSkills('4eme').filter((s) => s.domain === 'fractions').forEach((s) => { full.skills[s.id] = { st: 'acquis', at: day }; });
  L._restored(full, '4eme');
  same('domaine sans lacune : pas de badge', full.domains, []);
  full.skills['fra-egales'] = { st: 'reparee', at: day, stage: 2, due: day };
  ['ok', 'ok'].forEach((r) => L.checkAnswer(full, 'fra-egales', r, day, '4eme'));
  same('domaine remis à niveau', full.domains, ['fractions']);

  // « Continuer » : MAX_MORE questions au plus, en commençant par la compétence en suspens
  const long = { level: '2nde', scope: 'litteral', answers: [], skip: [] };
  const step = (r) => { const s = L.nextSkill(long); if (s) long.answers.push({ s, r }); return s; };
  // Trois questions par compétence ; la dernière avant l'arrêt est une première erreur, donc en suspens
  while (long.answers.length < L.MAX_DOMAIN && step(long.answers.length % 3 === 2 ? 'ko' : 'ok'));
  check(long.answers.length === L.MAX_DOMAIN && L.nextSkill(long) === null, `arrêt à ${L.MAX_DOMAIN} questions`);
  check(L.canContinue(long), '« Continuer » proposé');
  const pending = long.answers.map((a) => a.s).find((id) => L._verdict(id, long.answers) === 'encore');
  check(pending && L.states(long)[pending].state === 'fragile', 'compétence en suspens : fragile à l\'arrêt');
  long.more = true;
  check(L.nextSkill(long) === pending && L.states(long)[pending].state === 'encore', '« Continuer » reprend la compétence en suspens');
  while (step('ko'));
  check(long.answers.length <= L.MAX_MORE && !L.canContinue(long), '« Continuer » s\'arrête à MAX_MORE');
  // Nouveau test : une déduction lève une ancienne lacune, sauf si sa réparation est commencée
  ['lacune', 'repare'].forEach((kind) => {
    const b = newBook();
    b.skills['fra-egales'] = Object.assign({ st: 'lacune', at: day }, kind === 'repare' ? { rep: { step: 'seul', last: [1, 1] } } : {});
    L.merge(b, { level: '4eme', scope: 'fractions', answers: [{ s: 'fra-multiples', r: 'ok' }], skip: [] }, day);
    same(`déduction sur ${kind}`, [b.skills['fra-egales'].st, !!b.skills['fra-egales'].rep], kind === 'repare' ? ['lacune', true] : ['acquis', false]);
  });
  // Identifiant d'une autre version du site : ignoré
  full.skills['fra-inconnue'] = { st: 'reparee', due: '2020-01-01' };
  check(!L.dueSkills(full, day).includes('fra-inconnue'), 'compétence inconnue à contrôler');
  // Tout identifiant de la carte passe la sauvegarde
  ids.concat(Object.keys(map.domains)).forEach((id) => check(ids.includes(id) ? /^[a-z]{2,12}(-[a-z]{1,20}){1,4}$/.test(id) : /^[a-z]{2,20}$/.test(id), `${id} : refusé par js/storage.js`));
  map.skills.forEach((s) => s.sources.forEach(([, , ...t]) => t.forEach((x) => check(x.length <= 200 && !/[<>"`]/.test(x), `${s.id} : titre refusé par js/storage.js`))));
}

// --------------------------------------------------------------------------- Effet d'une réparation sur les chapitres
if (!errors.length) {
  const store = {};
  win.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
  run('js/storage.js');
  run('js/adaptiveEngine.js');
  const S = win.MathsStorage;
  const E = win.MathsAdaptiveEngine;
  // Questions ratées : gardées par la sauvegarde, champs douteux retirés
  const miss = { s: 'fra-egales', r: 'ko', t: 'Fractions égales', n: 2, k: 'a1b2', e: '30', v: '29' };
  S.updateLacunes((b) => { b.review = { level: '4eme', scope: 'fractions', items: [miss, { ...miss, k: '<img>' }, { ...miss, n: 9 }] }; });
  S._cache = null;
  check(JSON.stringify(S.normalize(JSON.parse(JSON.stringify(S.load()))).lacunes.review.items) === JSON.stringify([miss]), 'questions ratées : sauvegarde');
  S.updateLacunes((b) => { delete b.review; });
  const exo = { id: 'x-gen-1', type: 'exact', answer: '7', statement: 'Q', solution: 's', tier: 1, chapterId: '5N3' };
  const sequence = [1, 0, 1, 1, 1, 0, 1, 1]; // 6 sur 8 : le palier 1 est validé à la dernière
  const fields = (id) => { const p = S.getChapterProgress(id); return JSON.stringify([p.validatedTiers, p.mastery, p.tierWindows, p.tierMarks, p.currentTier]); };
  sequence.forEach((ok) => E.recordRepairAnswer(exo, !!ok));
  const repaired = fields('5N3');
  E.state.chapterId = '5N2';
  E.state.currentTier = 1;
  sequence.forEach((ok) => {
    // Une erreur sans nouvel essai, puis question suivante : même déroulé que pendant une réparation
    Object.assign(E.state, { currentExercise: { ...exo, chapterId: '5N2' }, answerEntry: null, mistakesOnCurrent: 0, usedHintsCount: 0, currentTier: S.getChapterProgress('5N2').currentTier });
    E.submitAnswer(ok ? '7' : '8');
  });
  check(repaired === fields('5N2'), `réparation et entraînement divergent : ${repaired} / ${fields('5N2')}`);
  check(S.getChapterProgress('5N3').flawless === true && S.getChapterProgress('5N2').flawless === false, 'une erreur en réparation ne doit pas faire perdre le sans-faute');
  // Palier verrouillé : des réussites au palier 2 n'ouvrent rien tant que le palier 1 n'est pas validé
  for (let k = 0; k < 10; k++) E.recordRepairAnswer({ ...exo, chapterId: '4N1', tier: 2 }, true);
  check(!(S.getChapterProgress('4N1').validatedTiers || []).length, 'une réparation valide un palier verrouillé');
  check(E.state.chapterId === '5N2', 'une réparation change le chapitre de l\'entraînement');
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
    const level = classes[i % classes.length];
    const scopes = scopesOf(level).concat(L.cyclesFor(level).length > 1 ? L.cyclesFor(level)[0] : 'tout');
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
    const keys = ['total', L.isWide(scope) ? 'bilan complet' : 'un domaine', `${level} ${scope}`];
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
