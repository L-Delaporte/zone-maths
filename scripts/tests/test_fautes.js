#!/usr/bin/env node
/**
 * Remarques sur une réponse fausse (mistakeFor, js/fautes.js) : règles communes, erreurs déclarées par un exercice (fautes) ou par un
 * chapitre (['fautes_' + id](exercice, outils), js/familles/<id>.js).
 *
 * Usage : node scripts/tests/test_fautes.js [--only=4N2,1A2] [--n=40] [--samples]
 *   --only : chapitres ; --n : tirages par palier des chapitres qui déclarent leurs erreurs ; --samples : un exemple par exercice, à relire.
 *
 * Vérifications :
 *  - règles communes : une table de réponses fausses, la remarque attendue ou le silence ;
 *  - tous les chapitres, réponses fausses variées : aucune panne, l'exercice n'est pas modifié, texte bien formé ;
 *  - erreurs déclarées : jamais une réponse juste (sauf coïncidence rare de valeurs), même liste à deux appels, messages de 40 à 240
 *    signes au tutoiement qui ne donnent pas la réponse, pas deux messages pour la même réponse, et assez d'exercices couverts.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');

const option = (name) => (process.argv.find((a) => a.startsWith(`--${name}=`)) || '').split('=')[1];
const ONLY = (option('only') || '').split(',').filter(Boolean);
const N = Number(option('n')) || 40;
const SAMPLES = process.argv.includes('--samples');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const chapterFiles = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]);
const win = createSandbox();
const panics = [];
win.console = { log() {}, info() {}, warn() {}, error: (...a) => { if (/non analysée/.test(String(a[0]))) panics.push(a.map(String).join(' ')); } };
win.MathsApp = {};
const FAMILIES = path.join(ROOT, 'js/familles');
const own = (fs.existsSync(FAMILIES) ? fs.readdirSync(FAMILIES) : []).filter((f) => f.endsWith('.js') && (!ONLY.length || ONLY.includes(f.slice(0, -3)))).map((f) => `js/familles/${f}`);
const files = [...new Set([...Object.values(bundles).flat().map((u) => u.split('?')[0]), ...own])]; // fichiers pas encore déclarés : lus quand même
for (const f of [...chapterFiles, 'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', 'js/fautes.js', ...files]) {
  vm.runInContext(read(f), win, { filename: f });
}
const G = win.MathsGenerators, E = win.MathsAdaptiveEngine, F = win.MathsFautes;

let errors = 0;
const fail = (m) => { errors++; if (errors <= 60) console.error('❌ ' + m); };
const chapters = win.MATHS_CHAPTERS.filter((c) => !ONLY.length || ONLY.includes(c.id));
const levelOf = Object.fromEntries(win.MATHS_CHAPTERS.map((c) => [c.id, c.level || '3eme']));

// --- 1. Règles communes -------------------------------------------------------------------------------------------
const exact = (answer, more = {}) => Object.assign({ type: 'exact', title: 't', statement: 'Calculer.', solution: '', answer }, more);
const CASES = [
  ['7', exact('-7'), /au signe près/], ['-7/3', exact('7/3'), /au signe près/], ['3/4', exact('4/3'), /inverse/], ['0,5', exact('2'), /inverse/],
  ['4,5', exact('45'), /10\$ fois trop petite/], ['1200', exact('12'), /100\$ fois trop grande/], ['12', exact('0,12', { statement: 'Quel est le coefficient de 12 % ?' }), /pourcentage/],
  ['30', exact('3'), null], ['8', exact('5'), null], ['5', exact('5'), null], ['', exact('5'), null], ['bonjour', exact('5'), null],
  ['3,2*10^4', exact('3,2*10^5', { statement: 'Donner l\'écriture scientifique.' }), /exposant/],
  ['12,3', exact('12,4', { statement: 'Arrondir au dixième.' }), /arrondi/], ['12,3', exact('12,4'), null],
  ...['Donner la valeur exacte, sans arrondir.', 'Ne pas les arrondir.', 'On ne demande pas d\'arrondi.'].map((statement) => ['12,3', exact('12,4', { statement }), null]),
  ['25', exact('5', { solution: '$\\sqrt{25} = 5$' }), /racine carrée/], ['25', exact('5'), null],
  ['48', exact('24', { statement: 'Calculer l\'aire du triangle.' }), /deux fois trop grande/], ['12', exact('24', { statement: 'Calculer l\'aire du triangle.' }), /deux fois trop petite/],
  ['4/10', exact('4/5', { statement: 'Calculer $\\frac{2}{5} + \\frac{2}{5}$.' }), /numérateur est juste/], ['12/22', exact('12/11'), /numérateur est juste/], ['6/18', exact('2/3'), null], ['8/18', exact('2/9'), null],
  ['0', exact('1', { statement: 'Quel est le chiffre des centièmes de $9\\,892{,}318$ ?' }), null], ['41', exact('40', { statement: 'Environ combien de fois peut-on s\'attendre à gagner ?' }), null],
  ['19', exact('18', { statement: 'Combien y a-t-il, à isomorphisme près, de groupes abéliens d\'ordre $72$ ?' }), null], ['12,3', exact('12,4', { statement: 'Donner la longueur, à $0{,}1$ cm près.' }), /arrondi/],
  ['38', exact('37', { statement: 'Donner la mesure de l\'angle au degré près.' }), /arrondi/], ['4', exact('5', { statement: 'La masse est mesurée à $2\\,\\%$ près.' }), null],
  ['10^2', exact('10^1'), /puissance de \$10\$/], ['(3 ; -3)', exact('(-3;3)', { statement: 'Trouver $a$ et $b$ tels que le vecteur $\\vec w$ soit égal à $a\\vec u + b\\vec v$.' }), /ordre/],
  ['1/6', exact('5/6'), /dénominateur est juste/], ['5/7', exact('5/6'), /numérateur est juste/],
  ['(5 ; 2)', exact('(2;5)', { statement: 'Lire les coordonnées du point A.' }), /échangés/], ['(5 ; 2)', exact('(2;5)', { statement: 'Donner les deux solutions.' }), /ordre/],
  ['(2 ; -5)', exact('(2;5)', { statement: 'Lire les coordonnées du point A.' }), /ordonnée.*signe/], ['(3 ; 5)', exact('(2;5)', { statement: 'Lire les coordonnées de A.' }), /abscisse/],
  ['(-2 ; -5)', exact('(2;5)'), /signe près/], ['(7 ; 8)', exact('(2;5)'), null], ['3', exact('(-3;3)', { statement: 'Résoudre $x^2 = 9$.' }), /il en faut \$2\$/], ['8', exact('(-3;3)'), null],
  ['3x+5', exact('3x-5', { answerType: 'developpement' }), /signe du terme constant/], ['x^2+9', exact('x^2+6x+9', { answerType: 'developpement' }), /manque un terme en \$x\$/],
  ['x^2+5x+9', exact('x^2+6x+9', { answerType: 'developpement' }), /Seul le terme en \$x\$/], ['-3x+5', exact('3x-5', { answerType: 'developpement' }), /Tous les signes/],
  ['(x-3)(x+4)', exact('(x+3)(x-4)', { answerType: 'factorisation' }), /développant/], ['3x+7', exact('4x+5', { answerType: 'developpement' }), null],
  ['y=2x-3', exact('y=2x+3', { answerType: 'equationDroite' }), /signe du terme constant/],
  ['[2;5]', exact(']2;5[', { answerType: 'intervalle' }), /crochets/], [']-∞;3[', exact(']3;+∞[', { answerType: 'intervalle' }), /côté/], ['[1;4]', exact('[2;5]', { answerType: 'intervalle' }), null],
  [']2;5[', exact(']-∞;2[U]5;+∞[', { answerType: 'intervalle' }), /côté/],
  ['AC', exact('ACD', { answerType: 'lettres' }), /manque/], ['ABCD', exact('ACD', { answerType: 'lettres' }), /de trop/], ['AB', exact('ACD', { answerType: 'lettres' }), /fausse, et il en manque/],
  ...[['BADC', /Les 2 premières/], ['BDCA', /La première étape est la bonne/], ['ABCD', /pas la bonne/]].map(([u, m]) => [u, exact('BACD', { statement: 'Dans quel ordre faut-il placer ces 4 étapes ?' }), m]),
  ['DACB', exact('BCAD', { statement: 'Ranger ces quatre suites de la plus lente à la plus rapide.' }), null],
  ['33,42', exact('33,41', { statement: 'Prendre $3{,}14$ comme valeur approchée de $\\pi$. Calculer le périmètre.' }), null],
  ['équilatéral', exact('isocèle'), null], ['12 cm', exact('-12'), /signe/], ['x = 4', exact('-4'), /signe/]
];
for (const [answer, q, want] of CASES) {
  const r = F.mistakeFor(answer, q, 'aucun');
  if (want === null ? r !== null : !(r && want.test(r.text))) fail(`règle commune : « ${answer} » pour ${q.answer} donne ${r ? `« ${r.text} »` : 'rien'}, attendu ${want}`);
}
const mcq = { type: 'mcq', title: 't', statement: 's', options: ['$12$', '$\\dfrac{3}{4}$', '7'], correctIndex: 1, explanations: ['Tu as multiplié au lieu de diviser.', null, 'Relis : le résultat est $\\dfrac{3}{4}$.'] };
if (!/multiplié/.test((F.mistakeFor(0, mcq, 'aucun') || {}).text)) fail('QCM : explication du choix non reprise');
if (F.mistakeFor(1, mcq, 'aucun')) fail('QCM : remarque sur la bonne réponse');
if ((F.mistakeFor(0, mcq, 'aucun') || {}).reveals) fail('QCM : explication prise à tort pour la réponse');
if (!(F.mistakeFor(2, mcq, 'aucun') || {}).reveals) fail('QCM : une explication qui donne la réponse doit attendre la correction');
if (F.mistakeFor(null, exact('5'), 'aucun')) fail('« Je ne sais pas » : aucune remarque attendue');

// --- 2. Tous les chapitres, réponses fausses variées ---------------------------------------------------------------
const wellFormed = (t) => typeof t === 'string' && !/undefined|NaN|\bnull\b|\[object/.test(t) && (t.replace(/`[^`]*`/g, '').replace(/\\\$/g, '').match(/\$/g) || []).length % 2 === 0;
let asked = 0, told = 0;
for (const c of chapters) for (let tier = 1; tier <= 4; tier++) {
  const draws = Array.from({ length: SAMPLES ? 0 : 5 }, () => G.generateForChapter(c.id, tier)).filter(Boolean);
  draws.forEach((q, i) => {
    const before = JSON.stringify(q);
    const options = q.options || q.choices;
    const tries = options ? options.map((_, k) => k) : [draws[(i + 1) % draws.length].answer, `-${q.answer}`, `${q.answer}0`, `1/${q.answer}`, '0', '(1 ; 2)', 'x+1', 'aucune', '(((', 'ABCD'];
    for (const a of tries) {
      if (E.validateAnswer(a, q)) continue;
      const r = F.mistakeFor(a, q, c.id);
      asked++;
      if (!r) continue;
      told++;
      if (!wellFormed(r.text) || r.text.length > 420) fail(`${c.id} palier ${tier} « ${q.title} » : texte mal formé : ${r.text.slice(0, 120)}`);
    }
    if (JSON.stringify(q) !== before) fail(`${c.id} « ${q.title} » : exercice modifié par mistakeFor`);
  });
}

// --- 3. Erreurs déclarées par un chapitre ---------------------------------------------------------------------------
const PLAIN = (s) => String(s).replace(/<[^>]+>/g, '');
let declared = 0;
const report = [];
for (const c of chapters) {
  const fn = G['fautes_' + c.id];
  if (typeof fn !== 'function') continue;
  declared++;
  const byTitle = new Map();
  const add = (q) => { const k = `${q.title}`; if (!byTitle.has(k)) byTitle.set(k, { n: 0, accepted: 0, wrong: 0, wrongTold: 0, mcq: 0, typed: 0, sample: null }); return byTitle.get(k); };
  const bank = ((win.MATHS_EXERCISES || {})[c.id] || []).slice();
  const draws = [];
  for (let tier = 1; tier <= 4; tier++) for (let i = 0; i < N; i++) draws.push(G.generateForChapter(c.id, tier));
  for (const q of [...draws, ...bank].filter(Boolean)) {
    if (q.type === 'case3') continue;
    const t = add(q), options = q.options || q.choices, before = JSON.stringify(q);
    let list;
    try { list = F.declared(q, c.id); } catch (e) { fail(`${c.id} « ${q.title} » : ${e.message}`); continue; }
    if (!Array.isArray(list)) { fail(`${c.id} « ${q.title} » : une liste est attendue`); continue; }
    if (JSON.stringify(q) !== before) fail(`${c.id} « ${q.title} » : exercice modifié`);
    if (JSON.stringify(F.declared(q, c.id)) !== JSON.stringify(list)) fail(`${c.id} « ${q.title} » : deux appels, deux résultats (tirage au hasard ?)`);
    t.n++;
    if (options) t.mcq++; else if (!/^(oui|non|vrai|faux)$/i.test(String(q.answer))) t.typed++;
    const values = new Map();
    for (const f of list) {
      const m = PLAIN(f.m || '');
      if (f.a === undefined || f.a === null || f.a === '' || !wellFormed(f.m) || m.length < 40 || m.length > 240) { fail(`${c.id} « ${q.title} » : message de ${m.length} signes ou mal formé : « ${m.slice(0, 90)} »`); break; }
      const vous = ['capes', 'crpe', 'agreg'].includes(levelOf[c.id]);
      if (!vous && /\b(?:vous|votre|vos)\b/i.test(m)) fail(`${c.id} « ${q.title} » : vouvoiement : « ${m.slice(0, 90)} »`);
      for (const a of [].concat(f.a)) {
        if (Object.prototype.toString.call(a) === '[object RegExp]') continue;
        if (/undefined|NaN|Infinity/.test(String(a))) { fail(`${c.id} « ${q.title} » : réponse déclarée ${a}`); continue; }
        const flat = F._flatAnswer(a);
        if (values.has(flat) && values.get(flat) !== f.m && t.doubleAt !== t.n) { t.double = (t.double || 0) + 1; t.doubleAt = t.n; }
        values.set(flat, f.m);
        t.declared = (t.declared || 0) + 1;
        if (!options && E.validateAnswer(String(a), q)) t.accepted++; // QCM : mistakeFor n'est jamais appelé pour le bon choix
      }
      t.messages = (t.messages || 0) + 1;
      if (F._revealsAnswer(f.m, q)) t.reveals = (t.reveals || 0) + 1;
    }
    if (options) options.forEach((o, i) => { if (i === q.correctIndex) return; t.wrong++; const r = F.mistakeFor(i, q, c.id); if (r) t.wrongTold++; if (r && !t.sample) t.sample = [q, o, r]; });
    else if (list.length) { t.typedTold = (t.typedTold || 0) + 1; const a = [].concat(list[0].a)[0]; const r = E.validateAnswer(String(a), q) ? null : F.mistakeFor(String(a), q, c.id); if (r && !t.sample) t.sample = [q, a, r]; if (!r && Object.prototype.toString.call(a) !== '[object RegExp]' && !E.validateAnswer(String(a), q)) fail(`${c.id} « ${q.title} » : la réponse déclarée ${a} n'est pas reconnue par mistakeFor`); }
  }
  let wrong = 0, wrongTold = 0, typedTitles = 0, typedTold = 0;
  // Nombre de cas au-delà duquel la proportion p est sûrement dépassée : large sur dix tirages, serré sur plusieurs centaines
  const limit = (n, p) => n * p + 2.5 * Math.sqrt(n * p * (1 - p));
  for (const [title, t] of byTitle) {
    if (t.accepted > Math.max(2, limit(t.declared || 0, 0.2))) fail(`${c.id} « ${title} » : ${t.accepted} réponses déclarées fausses sur ${t.declared} sont justes`);
    if (t.reveals >= 3 && t.reveals > limit(t.messages, 0.15)) fail(`${c.id} « ${title} » : ${t.reveals} messages sur ${t.messages} contiennent la bonne réponse`);
    if (t.double > Math.max(3, limit(t.n, 0.5))) fail(`${c.id} « ${title} » : deux messages différents pour la même réponse (${t.double} fois sur ${t.n})`);
    if (ONLY.length && t.double > 1 && t.double > t.n * 0.08) console.log(`⚠ « ${title} » : deux erreurs déclarées donnent la même réponse dans ${Math.round(100 * t.double / t.n)} % des tirages ; seul le premier message s'affiche, il doit rester vrai`);
    wrong += t.wrong; wrongTold += t.wrongTold;
    if (t.typed) { typedTitles++; if (t.typedTold) typedTold++; }
    if (SAMPLES) {
      console.log(`\n— ${title} (${t.n} tirages, ${t.wrong ? `${Math.round(100 * t.wrongTold / t.wrong)} % des choix faux expliqués` : `${t.typedTold || 0} avec erreur déclarée`})`);
      if (t.sample) console.log(`   Énoncé : ${PLAIN(t.sample[0].statement).replace(/\s+/g, ' ').slice(0, 260)}\n   Juste : ${t.sample[0].options ? t.sample[0].options[t.sample[0].correctIndex] : t.sample[0].answer}   Faux : ${t.sample[1]}\n   🔎 ${t.sample[2].text}${t.sample[2].reveals ? '   [attend la correction]' : ''}`);
    }
  }
  const mcqShare = wrong ? wrongTold / wrong : 1, typedShare = typedTitles ? typedTold / typedTitles : 1;
  report.push(`${c.id} ${Math.round(100 * mcqShare)} % des choix faux, ${typedTold}/${typedTitles} exercices à réponse écrite`);
  if (mcqShare < 0.6) fail(`${c.id} : ${Math.round(100 * mcqShare)} % des choix faux des QCM sont expliqués (60 % attendus)`);
  if (typedShare < 0.5) fail(`${c.id} : ${typedTold} exercices à réponse écrite sur ${typedTitles} ont une erreur fréquente déclarée (la moitié attendue)`);
}
if (panics.length) fail(`${panics.length} panne(s) dans mistakeFor : ${panics[0].slice(0, 200)}`);
if (SAMPLES || ONLY.length) console.log(report.join('\n'));
if (errors) { console.error(`❌ Remarques sur les réponses fausses : ${errors} problème(s).`); process.exit(1); }
console.log(`✅ Remarques sur les réponses fausses : ${CASES.length} cas, ${asked} réponses fausses essayées, ${told} remarques ; ${declared} chapitre(s) avec erreurs déclarées.`);
