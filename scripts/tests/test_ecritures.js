'use strict';
/**
 * Écritures d'élèves : une réponse juste écrite autrement est acceptée, ou reçoit un conseil sans compter d'erreur ; une réponse fausse reste fausse.
 * Usage : node scripts/tests/test_ecritures.js
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..');
const { createSandbox } = require('./load_site.js');
const win = createSandbox(); win.console = { log() {}, info() {}, warn() {}, error() {} };
for (const f of ['js/adaptiveEngine.js', 'js/generatorsCore.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), win, { filename: f });
const E = win.MathsAdaptiveEngine;
const SOLUTIONS = "Résoudre $(x+2)(x-5)=0$. Saisir les solutions dans l'ordre croissant, séparées par un point-virgule.";
// [réponse attendue, champs de l'exercice, justes, conseil sans erreur, fausses]
const CAS = [
  ['18', {}, ['18', 't=18', 't≈18', 't ≈ 18', 'environ 18', '18 environ', '≈18', '18,0', '= 18', 'f(2) = 18'], [], ['81', '1,8', '-18']],
  ['7/4', {}, ['7/4', '7:4', '7 : 4', '7÷4', '1,75', '7 / 4'], ['14/8', '1 3/4', '1 + 3/4', '7;4'], ['4:7', '4/7', 'x=4/7']],
  ['2:3', { statement: 'Donner le ratio.' }, ['2:3', '2 : 3'], [], ['3:2']],
  ['(3;4)', {}, ['(3;4)', '3;4', '(3 ; 4)', '(3,4)', 'A(3;4)', '(x;y)=(3;4)', '(a ; b) = (3 ; 4)', 'x=3 et y=4'], ['(3;4'], ['(4;3)', '(x;y)=(4;3)']],
  ['-2;5', { statement: SOLUTIONS }, ['-2;5', '-2 et 5', 'x=-2 ou x=5', 'S={-2;5}'], ['5;-2', '5 et -2', '(5;-2)'], ['-5;2', '-2;-5', '5;5']],
  ['1;2;3', { statement: "Ranger dans l'ordre croissant : 2 ; 3 ; 1." }, ['1;2;3'], [], ['2;1;3', '3;2;1']],
  ['5', { statement: 'Résoudre $2x+1=11$.' }, ['5', 'x=5', 'x = 5', 'x≈5'], ['4x', 'x+5', '2x=10', 'x=2 ou x=3', 'x = 10/2 = 5', 'x = 5 et y = 2', '10/2 = 5', '5 = 10/2'], ['x=4', 'x = -5', 'x≈4', '10/2 = 4', '2+2=4']],
  ['0,1296', { statement: 'Calculer $P(X = 0)$.' }, ['0,1296', 'P(X=0) = 0,1296', 'P(X = 0)=0,1296', 'P(X ≤ 2) ≈ 0,1296', 'P(A∩B) = 0,1296', 'f(x,y) = 0,1296', 'E(2X+3) = 0,1296'], [], ['P(X=0) = 0,2']],
  ['10,1', { statement: 'Calculer la moyenne.' }, ['moyenne = 10,1', 'La moyenne = 10,1', 'Moyenne : 10,1', 'médiane = 10,1', 'det(A) = 10,1'], [], ['moyenne = 10', 'moyenne']],
  ['12', { statement: 'Calculer $84 \\div 7$.' }, ['12'], ['84 : 7', '84/7', '84 ÷ 7', '= 84/7', 'x = 84 : 7', '84 : 7 = 12'], ['84 : 6', '7 : 84']],
  ['7', { statement: 'Calculer $8{,}4 \\div 1{,}2$.' }, ['7'], ['8,4 ÷ 1,2', '8,4 : 1,2', '8,4/1,2'], ['1,2 ÷ 8,4']],
  ['40', { statement: 'Écrire cette probabilité en pourcentage.' }, ['40', '40 %'], ['0,40', '2/5'], ['0,40 %', '4 %']],
  ['5', { statement: 'Combien de **pages complètes** peut-on remplir ?' }, ['5 pages', '5 pages complètes', '5 page', '5'], [], ['5 photos', '4 pages', '5 pages et 3 photos']],
  ['37', { statement: "Quel est le nombre d'élèves de cette école ?" }, ['37 élèves', '37 eleves'], [], ['37 écoles', '36 élèves']],
  ['(3;4)', { statement: 'Donner les coordonnées du vecteur.' }, ['AB(3 ; 4)', 'AB = (3 ; 4)', 'ab = (3 ; 4)', "M'(3 ; 4)", 'M = (3;4)'], [], ['AB(4 ; 3)']],
  ['144', { statement: 'Un carré a pour côté $12$ m. Calculer son aire en m².' }, ['144', '144 m²', '144 m^2'], ['144 cm', '144 m', '144 cm²'], ['145 m²']],
  ['8', { statement: 'Une boîte a une aire en cm² connue. Calculer sa longueur en cm.' }, ['8 cm', '8'], ['8 cm²', '8 cm³'], ['9 cm']],
  ['10', { statement: 'Quelle est la valeur de la résistance $R$ (en ohms) ?' }, ['10', '10 ohms', '10 ohm', '10 Ω', '10ohms'], [], ['11 ohms', '10 volts']],
  ['10', { statement: 'Convertir cette vitesse en m/s.' }, ['10 m/s', '10 mètres par seconde'], ['10 km/h'], ['36 m/s']],
  ['33', { statement: "Calculer l'aire de ce trapèze, en mg·h/L." }, ['33 mg·h/L', '33 mg.h/L'], [], ['34 mg·h/L']],
  ['400', { statement: 'Quelle est la longueur de la figure, en pas ?' }, ['400 pas'], [], ['40 pas']],
  ['(-2;-4)', { statement: 'Lire les coordonnées du point $A$.' }, ['x = -2 et y = -4', 'y = -4 et x = -2', 'y=-4 ; x=-2'], [], ['y = -2 et x = -4', 'x = -4 ; y = -2']],
  ['0,1', { statement: 'Calculer $P(A)$. Saisir la valeur exacte.' }, ['0,1', '1/10'], [], ['0,09', '0,11', '0,06']],
  ['2,35', { statement: 'Donner la valeur arrondie au centième.' }, ['2,35'], ['2,3456'], ['2,3']],
  ['aucune', { statement: 'Résoudre $f(x) = g(x)$.' }, ['aucune', "il n'y a aucune solution", 'aucune solution réelle', "l'équation n'a pas de solution", 'impossible', 'pas de solution'], [], ['une solution', '0,5', "l'équation a une solution"]],
  ['[11 ; 12,8]', { answerType: 'intervalle' }, ['[11 ; 12,8]', '[11 ; 12,8].'], [], [']11 ; 12,8].']],
  [']-∞ ; 1[ ∪ ]3 ; +∞[', { answerType: 'intervalle' }, [']-∞;1[ ou ]3;+∞[', ']-∞;1[ U ]3;+∞['], [], [']-∞;1] ou ]3;+∞[']],
  ['(ln(2);3)', {}, ['(ln(2) ; 3)', 'ln(2) ; 3'], [], ['2 ; 3', '(2;3)']],
  ['1797241804', {}, ['1 797 241 804', '1797241804'], [], ['1797241805', '1797241803']],
  ['90', {}, ['90°', '90º', '90 °', '90 degrés'], [], ['9']],
  ['3√2', {}, ['3√2', '3 x √2', '3*√2', '3 racine de 2', '3sqrt(2)'], ['√18', '4,24'], ['2√3']],
  ['6π', {}, ['6π', '6pi', '6 x π', 'π*6'], ['18,85'], ['3π']],
  ['3/4', { statement: 'Quelle est la probabilité de cet événement ?' }, ['3/4', '0,75'], ['75 %', '75%', '6/8'], ['75', '4/3', '7,5 %']],
  ['25', { statement: 'Quel est le pourcentage de rouges ?' }, ['25', '25 %', '25%'], ['0,25', '1/4', '0.25'], ['0,025', '2,5', '4', '1/5']],
  ['25', { statement: 'Combien de billes rouges ?' }, ['25'], [], ['0,25', '1/4']],
  ['-12,5', { statement: 'Quel est le taux ? *Saisir le taux en pourcentage, sans le symbole %.*' }, ['-12,5', '-12,5 %'], ['-0,125', '-1/8'], ['12,5', '0,125']],
  ['x^2+3x-1', { answerType: 'developpement' }, ['x²+3x-1', 'x^2+3x-1', '3x+x²-1'], ['x2+3x-1'], ['x2-3x-1', '2x+3x-1']],
  ['(x+1)^2', { answerType: 'factorisation' }, ['(x+1)^2', '(x+1)²', '(x+1)(x+1)'], ['x^2+2x+1'], ['(x-1)^2']],
];
let mal = 0, n = 0;
for (const [answer, champs, justes, conseils, fausses] of CAS) {
  const q = { id: 't', type: 'exact', chapterId: 'N1', statement: 'Calculer.', answer, ...champs };
  const verdict = (u) => (E.formAdvice(u, q) ? 'conseil' : E.validateAnswer(u, q) ? 'juste' : 'faux');
  for (const [attendu, liste] of [['juste', justes], ['conseil', conseils], ['faux', fausses]]) for (const u of liste) { n++; const v = verdict(u); if (v !== attendu) { mal++; console.log(`❌ attendu « ${answer} », tapé « ${u} » : ${v} au lieu de ${attendu}`); } }
}
for (const [s, attendu] of [['2√5', '3√2'], ['13√2', '2√5'], ['-√2/2', '-√3/2'], ['√3/2', '√2/2'], ['3/4', '2/7'], ['12', '11'], ['(2;3)', '(3;4)']]) { // exemple de saisie égal à la réponse : remplacé par un autre de même forme
  n++; const v = win.MathsGenerators._autreExemple(s); if (v !== attendu) { mal++; console.log(`❌ autre exemple que « ${s} » : « ${v} » au lieu de « ${attendu} »`); }
}
n++; if (!(E._copyExercise({ answer: '3', fautes: [[/^4$/, 'message']] }).fautes[0][0] instanceof RegExp)) { mal++; console.log('❌ les erreurs prévues par un exercice se perdent à sa copie'); }
console.log(mal ? `${mal} écriture(s) mal jugée(s) sur ${n}` : `✔ test_ecritures : ${n} écritures d'élèves bien jugées`);
process.exit(mal ? 1 : 0);
