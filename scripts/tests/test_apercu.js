#!/usr/bin/env node
/**
 * Aperçu de la réponse tapée (MathsRenderer.formatUserMathPreview) : ce qu'un élève tape doit s'afficher comme il l'écrirait sur son cahier.
 *
 * Usage : node scripts/tests/test_apercu.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const win = {};
win.window = win;
vm.createContext(win);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'mathRenderer.js'), 'utf8'), win);
const R = win.MathsRenderer;
const katex = require(path.join(ROOT, 'vendor', 'katex', 'katex.min.js'));
let failures = 0;
const fail = (m) => { failures++; console.error('✗ ' + m); };
/** Signes affichés, sans espaces */
const drawn = (tex) => { const h = katex.renderToString(R.prepareTex(tex), { throwOnError: true, strict: 'ignore' }); return h.slice(h.indexOf('class="katex-html"')).replace(/^[^>]*>|<[^>]+>|[\s\u200b\u00a0]/g, ''); };

// Ce qui est tapé → ce qui est affiché
for (const [typed, shown] of [
  [']-inf;-4[u]-1;+inf[', ']−∞;−4[∪]−1;+∞['], [']-oo ; 3]', ']−∞;3]'], ['[2;+infini[', '[2;+∞['], [']-∞;0[∪]2;+∞[', ']−∞;0[∪]2;+∞['], [']-\\infty;0[\\cup]2;5]', ']−∞;0[∪]2;5]'],
  ['2x^10+3', '2x10+3'], ['x^2-1', 'x2−1'], ['10^-3', '10−3'], ['10^(-3)', '10−3'], ['3,5x+2', '3,5x+2'], ['3.5x+2', '3,5x+2'],
  ['2pi/3', '2π/3'], ['5*7^2', '5×72'], ['{1;2}', '{1;2}'], ['12%+5%', '12%+5%'], ['x<=3', 'x≤3'], ['x=2', 'x=2'], ['(2;3)', '(2;3)'], ['(-1,4)', '(−1,4)'], ['cos(x)', 'cos(x)'], ['ln(2)/3', 'ln(2)/3'], ['e^(2x)', 'e2x'],
  ['e^-x', 'e−x'], ['2e^-x', '2e−x'], ['x^-1', 'x−1'], ['e^-2x', 'e−2x']
]) { let got = ''; try { got = drawn(R.formatUserMathPreview(typed)); } catch (e) { got = e.message; } if (got !== shown) fail(`« ${typed} » : affiché « ${got} », attendu « ${shown} »`); }
// Écritures en hauteur : fractions et racines
for (const [typed, tex] of [['7/12', '\\frac{7}{12}'], ['1 250/3', '\\frac{1\\,250}{3}'], ['4 1/2', '4 \\frac{1}{2}'], ['-7/12', '-\\frac{7}{12}'], [']0;4/5[', ']0;\\frac{4}{5}['], ['3sqrt(2)', '3\\sqrt{2}'], ['racine de 5', '\\sqrt{5}'], ['(1+√5)/2', '\\frac{1+\\sqrt{5}}{2}'], ['x^10', 'x^{10}'], ['1/2x', '1/2x'], ['3,5/2', '3{,}5/2']]) {
  const got = R.formatUserMathPreview(typed); if (got !== tex) fail(`« ${typed} » : ${got} au lieu de ${tex}`);
}
// Rien à mettre en forme : pas d'aperçu
for (const typed of ['', '  ', '12', '-4', '2,5', '3 600', '12 cm', '45 cm²', '90 km/h', '20 %', '15€', 'ACD', 'BA', 'oui', 'aucune', 'pile', 'impossible', 'losange', "l'hexagone", 'x']) {
  const got = R.formatUserMathPreview(typed); if (got !== '') fail(`« ${typed} » : aperçu inutile (${got})`);
}
// Frappe quelconque : jamais d'erreur
const SIGNS = ['1', '2', '35', ',', '.', '/', '^', '(', ')', '[', ']', ';', '+', '-', '*', 'x', 'sqrt', '√', 'pi', 'inf', 'u', ' ', '{', '}', '%', '=', '\\', '²', 'cos', 'oo', '<=', '$', '_', '&', '#'];
let seed = 7; const pick = () => SIGNS[(seed = (seed * 48271) % 2147483647) % SIGNS.length];
for (let i = 0; i < 20000; i++) { const s = Array.from({ length: 1 + (i % 9) }, pick).join(''); try { R.formatUserMathPreview(s); } catch (e) { fail(`« ${s} » : ${e.message}`); break; } }

if (failures) { console.error(`\n✖ ${failures} aperçu(s) à revoir.`); process.exit(1); }
console.log('✔ Aperçu de la réponse : intervalles, puissances, fractions, racines, unités et mots conformes.');
