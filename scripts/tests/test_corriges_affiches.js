#!/usr/bin/env node
/**
 * Corrigé affiché : le site recopie l'expression de l'énoncé devant la première étape (« A = départ = étape »),
 * seulement si l'égalité obtenue est juste (formatSolutionWithInitialExpr et _canPrefix, js/adaptiveEngine.js).
 * Chaque cas : énoncé, corrigé écrit, corrigé attendu à l'écran (absent : corrigé inchangé).
 * Les égalités numériques de tout le site sont recalculées par test_egalites.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');

const win = createSandbox();
win.MathsApp = {};
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/adaptiveEngine.js'), 'utf8'), win, { filename: 'js/adaptiveEngine.js' });
const affiche = (e, s) => win.MathsAdaptiveEngine.formatSolutionWithInitialExpr(e, s);

const CAS = [
  // Reprises utiles
  ['Développer $A = 3(x + 5)$.', '$A = 3 \\times x + 3 \\times 5 = 3x + 15$.', '$A = 3(x + 5) = 3 \\times x + 3 \\times 5 = 3x + 15$.'],
  ['Calculer $$E = \\dfrac{2}{3} + \\dfrac{5}{6}.$$', '$E = \\dfrac{4}{6} + \\dfrac{5}{6} = \\dfrac{3}{2}$.', '$E = \\dfrac{2}{3} + \\dfrac{5}{6} = \\dfrac{4}{6} + \\dfrac{5}{6} = \\dfrac{3}{2}$.'],
  ['Factoriser $B = x^2 - 25$.', '$B = (x - 5)(x + 5)$.', '$B = x^2 - 25 = (x - 5)(x + 5)$.'],
  ['Le volume est $V = \\pi \\times r^2 \\times h$.', '$V = \\pi \\times 3^2 \\times 10 = 90\\pi$.', '$V = \\pi \\times r^2 \\times h = \\pi \\times 3^2 \\times 10 = 90\\pi$.'],
  ['On calcule $J = Se + Sp - 1$.', '$J = 0{,}85 + 0{,}9 - 1 = 0{,}75$.', '$J = Se + Sp - 1 = 0{,}85 + 0{,}9 - 1 = 0{,}75$.'],
  ['Soit $f(x) = (x + 2)(x - 9)$. Résoudre $f(x) = 0$.', '$f(x) = 0 \\iff x + 2 = 0$ ou $x - 9 = 0$.', '$f(x) = (x + 2)(x - 9) = 0 \\iff x + 2 = 0$ ou $x - 9 = 0$.'],
  ['Calculer $I = \\int_1^3 (3x^2 - 2x) \\, dx$.', '$I = [x^3 - x^2]_1^3 = 18$.', '$I = \\int_1^3 (3x^2 - 2x) \\, dx = [x^3 - x^2]_1^3 = 18$.'],
  ['Calculer : $$2 + 3 \\times 4$$', '$$2 + 12 = 14$$', '$$2 + 3 \\times 4 = 2 + 12 = 14$$'],
  // Même fraction, écrite plus grande dans le corrigé : elle n'est pas recopiée
  ['Calculer $B = \\frac{10^5}{10^6}$.', '$B = \\dfrac{10^5}{10^6} = 10^{-1}$.'], ['Calculer : $$\\frac{3}{4} + 1$$', '$$\\dfrac{3}{4} + 1 = \\dfrac{7}{4}$$'],
  ['Lire $f(4)$.', '$f(4) = \\dfrac{12}{7} = \\frac{12}{7}$', '$f(4) = \\dfrac{12}{7}$'],
  // Le second membre n'est pas égal à l'expression de l'énoncé : rien n'est recopié
  ['Un angle mesure $a = 35^\\circ$. Que vaut la moitié d\'un angle droit ?', '$a = 90^\\circ \\div 2 = 45^\\circ$.'],
  ['1. Soit $f(x) = -3x + 7$. 2. Trouver la fonction de coefficient $3$.', '$f(x) = 3x + b$, puis $b = -1$.'],
  ['La parabole a pour équation $y = x^2$.', 'Tangente : $y = 2a(x - a) + a^2$.'],
  ['Une droite a pour équation $y = -2x + 10$.', 'Pour l\'autre, $y = 1{,}5x - 4$.'],
  ['Pour $n = 1, 2, 3$.', '$n = 0$ convient aussi.'],
  ['Un élève écrit $S = 100 \\times \\dfrac{1 - 1{,}1^{9}}{1 - 1{,}1}$.', '$S = 100 \\times \\dfrac{1 - 1{,}1^{10}}{1 - 1{,}1} \\approx 1\\,593{,}7$.'],
  ['Une étape du calcul : $Z = 6 \\div (18 + 24) \\approx 0{,}14$.', '$Z = 6 \\div 3 = 2$.'],
  ['Vrai ou faux ? $AB = \\sqrt{a^2 + b^2}$.', '**Faux.** $AB = \\sqrt{a^2 - b^2} = 4$.'],
  ['Une droite : $AB = 12$ cm.', '$AB = \\sqrt{144} = 12$ cm.']
];
let erreurs = 0;
for (const [enonce, corrige, attendu = corrige] of CAS) {
  const vu = affiche(enonce, corrige);
  if (vu !== attendu) { erreurs++; console.error(`❌ ${enonce}\n   affiché : ${vu}\n   attendu : ${attendu}`); }
}
if (erreurs) { console.error(`\n${erreurs} corrigé(s) mal affiché(s).`); process.exit(1); }
console.log(`✅ Corrigés affichés : ${CAS.length} cas, tous conformes.`);
