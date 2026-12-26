#!/usr/bin/env node
/**
 * Aide à la saisie (answerFieldHelp, js/app/training.js) : chaque question à réponse écrite a une aide courte et adaptée,
 * qui ne dit rien de la réponse et ne répète pas la consigne de l'énoncé.
 *
 * Usage : node scripts/tests/test_saisie.js [--n=10]   (tirages par palier)
 *
 * Vérifications :
 *  - le champ vide ne montre jamais la réponse attendue, même quand l'exercice propose son propre exemple ;
 *  - « aucune » ne se devine pas : même aide pour tous les tirages d'un exercice dont l'énoncé prévoit cette réponse ;
 *  - si l'énoncé finit par sa consigne (« Saisir un nombre entier. »), l'aide n'y ajoute que √ ou π, et seulement si la réponse en contient ;
 *  - √ et π ne sont rappelés que si l'énoncé ou la réponse en parle ; l'aide tient en 230 caractères ;
 *  - tutoiement au collège, au lycée et en licence, vouvoiement dans les concours de l'enseignement ;
 *  - les exemples donnés sont des écritures que le correcteur comprend ;
 *  - l'exemple écrit dans l'énoncé (« par exemple 12 ») n'est pas la réponse du tirage.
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
win.navigator = { userAgent: 'node', language: 'fr' };
win.MathsApp = {};
const files = [...new Set(Object.values(bundles).flat().map((u) => u.split('?')[0]))];
for (const f of [...chapterFiles, 'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', ...files, 'js/app/training.js']) {
  vm.runInContext(read(f), win, { filename: f });
}
const app = win.MathsApp;

let errors = 0;
const fail = (m) => { errors++; if (errors <= 40) console.error('❌ ' + m); };
const text = (html) => html.replace(/<[^>]+>/g, '');
const same = (a, b) => a.replace(/\s+/g, '').replace(',', '.') === b.replace(/\s+/g, '').replace(',', '.');
/** Exemples de saisie de l'énoncé : « (par exemple 12) », « par exemple $3/4$. » */
const tells = (s, answer) => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').split(/par exemple :? ?/).slice(1).some((t) => { // « par exemple 3/4 » alors que la réponse est 3/4
  const flat = t.split(/[\n*]/)[0].replace(/[\s$]/g, '').replace(/\{,\}/g, ',').replace(/(\d)\.(\d)/g, '$1,$2'), a = answer.replace(/\s/g, '').replace(/(\d)\.(\d)/g, '$1,$2');
  return a.length > 0 && flat.startsWith(a) && !/^(?:[\wà-ÿπ√∞°^;+*]|[.,/]\d)/.test(flat.slice(a.length)) && !/^\s*[a-zà-ÿ]/i.test(t.trimStart().slice(a.length)); // « par exemple 3 lettres »
});
const examples = (s) => [...String(s).replace(/\$|\*/g, '').replace(/\{,\}/g, ',').matchAll(/par exemple :? ?([^()\n]{1,24}?)(?=\)|\.?\s*$|\. | ou |\n)/g)].map((m) => m[1]);

let seen = 0, told = 0;
const byTitle = {};
const kinds = {};
for (const chapter of win.MATHS_CHAPTERS) {
  const level = chapter.level || '3eme';
  for (let tier = 1; tier <= 4; tier++) for (let i = 0; i < N; i++) {
    const e = win.MathsGenerators.generateForChapter(chapter.id, tier);
    if (!e || e.type !== 'exact') continue;
    seen++;
    const where = `${chapter.id} palier ${tier} « ${e.title} »`;
    const { placeholder, tip } = app.answerFieldHelp(e, level);
    const answer = String(e.answer).trim();
    const order = (String(e.statement).match(/(?:^|[^*])\*((?:Saisir|Écrire|Donner) [^*]+)\*(?!\*)/) || [])[1] || '';
    if (/entier|décimal|fraction|exemple|arrondi|numéro/i.test(order) && /^💡 Écri(?:s|vez) (?:un nombre|les lettres)/.test(tip)) fail(`${where} : l'aide répète la consigne (${order} | ${text(tip)})`);
    if (order) told++;
    if (tells(e.statement, answer)) fail(`${where} : l'exemple de la consigne est la bonne réponse (${answer})`);
    for (const x of [placeholder.replace(/^Ex\. : /, ''), ...[...tip.matchAll(/<code>([^<]+)<\/code>/g)].map((m) => m[1])].flatMap((s) => s.split(' ou '))) if (/\d|^[A-H]+$/.test(x) && win.MathsAdaptiveEngine.validateAnswer(x, e)) fail(`${where} : l'aide montre une bonne réponse (${x} pour ${answer})`);
    if (!placeholder || (!tip && !order) || /undefined|null|NaN/.test(placeholder + tip)) fail(`${where} : aide vide ou abîmée (${placeholder} | ${tip})`);
    if (/["<>]/.test(placeholder)) fail(`${where} : guillemet ou balise dans le champ vide : ${placeholder}`);
    const shown = placeholder.replace(/^Ex\. : /, '');
    // Un exemple fixe du site (12, 3/4…) peut tomber sur la réponse ; un texte venu de l'exercice, jamais
    if (!/^Ex\. : /.test(placeholder) && same(shown, answer) && !/^(vrai|faux|oui|non)$/i.test(answer)) fail(`${where} : le champ vide montre la réponse (${placeholder})`);
    if (text(tip).length > 230) fail(`${where} : aide trop longue (${text(tip).length} caractères)`);
    const wantsVous = ['capes', 'crpe', 'agreg'].includes(level);
    if (/Écris\b/.test(tip) && wantsVous) fail(`${where} : tutoiement dans une page de concours`);
    if (/Écrivez/.test(tip) && !wantsVous) fail(`${where} : vouvoiement`);
    if (/3√2/.test(tip) && !/[√π]/.test([answer, ...(e.acceptedAnswers || [])].join(' ')) && !/sqrt|\\pi|[√π]|valeur exacte|racine|radian/i.test(e.statement)) fail(`${where} : √ rappelé sans raison`);
    const key = `${chapter.id}|${tier}|${e.title}`;
    (byTitle[key] = byTitle[key] || []).push({ answer, help: placeholder + tip, e, level, told: examples(e.statement).some((x) => same(x, answer)) });
    const kind = text(tip).replace(/\d+/g, '0').slice(0, 60);
    kinds[kind] = (kinds[kind] || 0) + 1;
  }
}
for (const chapter of win.MATHS_CHAPTERS) for (const e of (win.MATHS_EXERCISES || {})[chapter.id] || []) if (e.type === 'exact' && tells(e.statement, String(e.answer).trim())) fail(`${chapter.id} « ${e.title} » (exercice rédigé) : l'exemple de la consigne est la bonne réponse (${e.answer})`);
// Réponses différentes et pourtant toujours égales à l'exemple : la consigne donne la réponse
for (const [key, draws] of Object.entries(byTitle)) {
  if (!draws.every((d) => d.told)) continue;
  const [id, tier] = key.split('|'), title = draws[0].e.title, more = draws.map((d) => [d.answer, d.told]);
  for (let i = 0; i < 400 && more.length < 8; i++) {
    const e = win.MathsGenerators.generateForChapter(id, Number(tier));
    if (e && e.type === 'exact' && e.title === title) more.push([String(e.answer).trim(), examples(e.statement).some((x) => same(x, String(e.answer).trim()))]);
  }
  if (more.every((m) => m[1]) && new Set(more.map((m) => m[0])).size > 1) fail(`${key} : la consigne donne la réponse (« par exemple ${draws[0].answer} »)`);
}
// « Aucune » : pour un même énoncé, l'aide est celle qu'on aurait s'il y avait des solutions (réponses des autres tirages de l'exercice)
for (const [key, draws] of Object.entries(byTitle)) {
  const none = draws.filter((d) => /^aucune?\b/i.test(d.answer));
  if (!none.length) continue;
  const others = draws.filter((d) => !/^aucune?\b/i.test(d.answer));
  const helpWith = (d) => { const h = app.answerFieldHelp(Object.assign({}, none[0].e, { answer: d.e.answer, acceptedAnswers: d.e.acceptedAnswers }), d.level); return h.placeholder + h.tip; };
  if (others.length && !others.some((d) => helpWith(d) === none[0].help)) fail(`${key} : l'aide trahit la réponse « aucune » (${none[0].help} / ${others[0].help})`);
}
// Les exemples de l'aide sont compris par le correcteur
const engine = win.MathsAdaptiveEngine;
for (const [typed, answer, answerType] of [['3sqrt(2)', '3√2'], ['3pi/4', '3π/4'], ['4,2*10^5', '4.2*10^5'], ['4,2x10^5', '4.2*10^5'], ['(3;5)', '(3;5)'], ['2,5', '2.5'], ['13/7', '13/7'],
  ['3(x-2)(2x+5)', '3(x-2)(2x+5)', 'factorisation'], ['(x+1)^2', '(x+1)^2', 'factorisation'], ['6x^2+11x-4', '6x^2+11x-4', 'developpement'], ['y=-2/3x+5', 'y=-2/3x+5', 'equationDroite'],
  [']-inf;-7]U[12;+inf[', ']-∞;-7]∪[12;+∞[', 'intervalle'], ['[-7;12[', '[-7;12[', 'intervalle'], ['DCA', 'ACD', 'lettres'], ['2(x-3)^2-5', '2(x-3)^2-5', 'canonique']]) {
  if (!engine.validateAnswer(typed, { type: 'exact', answer, answerType, statement: '' })) fail(`exemple de l'aide refusé par le correcteur : ${typed}`);
}
if (process.argv.includes('--details')) console.log(Object.entries(kinds).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${String(n).padStart(6)}  ${k}`).join('\n'));
if (errors) { console.error(`\n${errors} problème(s) dans l'aide à la saisie.`); process.exit(1); }
console.log(`✅ Aide à la saisie : ${seen} questions à réponse écrite, aide adaptée, réponse jamais montrée.`);
