'use strict';
/**
 * Passage à la ligne des formules d'une phrase (js/mathRenderer.js : formulaBlocks, foldFormula) : entre deux membres, sinon entre deux termes, jamais dans un produit ou une parenthèse courts.
 * Usage : node scripts/tests/test_formules_lignes.js
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..'), katex = require(path.join(ROOT, 'vendor/katex/katex.min.js'));
const { createSandbox } = require('./load_site.js');
const w = createSandbox();
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/mathRenderer.js'), 'utf8'), w, { filename: 'mathRenderer.js' });
const R = w.MathsRenderer, fails = [];
console.warn = () => {}; // KaTeX : « No character metrics »
const rendu = (tex, centre = false) => katex.renderToString(R.prepareTex(tex), { displayMode: centre, throwOnError: true, strict: 'ignore', output: 'htmlAndMathml' });
const texte = (h) => h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/[\u200b\s]/g, '').replace(/−/g, '-');

/** Écriture lisible des blocs : [membre], {parenthèse gardée entière}, « | » entre deux morceaux (dans une accolade, il n'y a pas de passage à la ligne) */
const dessin = (tex) => {
  const h = R.foldFormula(rendu(tex)), centree = R.foldFormula(rendu(tex, true)); if (centree.split('</span>').length !== centree.split('<span').length || centree.split('math-').length !== h.split('math-').length) fails.push(`formule centrée mal regroupée : ${tex}`);
  const corps = h.slice(h.indexOf('aria-hidden="true">') + 19);
  const pile = [], out = [];
  for (const m of corps.matchAll(/<span([^>]*)>|<\/span>|([^<]+)/g)) {
    if (m[2]) { out.push(m[2]); continue; }
    if (m[0] !== '</span>') { const c = (/class="([^"]*)"/.exec(m[1]) || ['', ''])[1]; pile.push(c); out.push(c === 'math-side' ? '[' : c === 'math-keep' ? '{' : c === 'base' ? '|' : ''); continue; }
    const c = pile.pop(); out.push(c === 'math-side' ? ']' : c === 'math-keep' ? '}' : '');
  }
  return texte(out.join('')).replace(/([[{])\|/g, '$1').replace(/([[{])\|/g, '$1').replace(/^\|/, '');
};
const CAS = [
  ['(1 ; 6), (2 ; 5), (3 ; 4)', '[{(1;6),|(2;5),|(3;4)}]'], ['\\{(1;2) ; (3;4)\\}', '[{{(1;2);|(3;4)}}]'], ['f(1 ; 2)', 'f(1;2)'],
  ['(x + 3)^2 = (x + 3)(x + 3)', '[{(x+|3)2=}][{(x+|3)|(x+|3)}]'],
  ['9x^2 + 6x + 6x + 4 + 3x = 9x^2 + 15x + 4', '[9x2+|6x+|6x+|4+|3x=][9x2+|15x+|4]'],
  ['1 \\times 3 + 2 \\times 6 + 5 \\times 1 = 20', '[{1×|3+}{2×|6+}{5×|1=}]|20'],
  ['1 \\times 3 + 2 \\times 6 + 3 \\times 4 + 4 \\times 1 + 5 \\times 1 = 36', '{1×|3+}{2×|6+}{3×|4+}{4×|1+}{5×|1=}|36'],
  ['E = (2x - 3)(x + 5) - (2x - 3)(3x - 1)', 'E=[{(2x-|3)|(x+|5)-}{(2x-|3)|(3x-|1)}]'],
  ['f(x) = 3x + 5', 'f(x)=[3x+|5]'],
  ['L = [(7x - 2) - (x - 9)][(7x - 2) + (x - 9)]', 'L={[(7x-|2)-|(x-|9)]}{[(7x-|2)+|(x-|9)]}'],
  ['E = \\left[(2x - 5) - (5x + 6)\\right]\\left[(2x - 5) + (5x + 6)\\right]', 'E=|[(2x-5)-(5x+6)]|[(2x-5)+(5x+6)]'],
  ['-2~;~-1~;~3~;~3~;~5~;~6~;~6~;~8~;~13~;~18~;~22~;~25~;~31', '-2;|-1;|3;|3;|5;|6;|6;|8;|13;|18;|22;|25;|31'],
  ['147 \\; ; \\; 134 \\; ; \\; 122 \\; ; \\; 169 \\; ; \\; 140 \\; ; \\; 174 \\; ; \\; 162', '147;|134;|122;|169;|140;|174;|162'],
  ['1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256', '1,|4,|9,|16,|25,|36,|49,|64,|81,|100,|121,|144,|169,|196,|225,|256'],
  ['12{,}5 ; -3 ; 1\\,250 ; 0{,}75 ; 18 ; 2\\,400{,}5 ; 7', '12,5;|-3;|1250;|0,75;|18;|2400,5;|7'],
  ['\\Omega = \\{1 ; 2 ; 3 ; 4 ; 5 ; 6\\}', 'Ω=[{{1;|2;|3;|4;|5;|6}}]'],
  ['x \\in ]-\\infty ; 2[ \\cup [5 ; +\\infty[', 'x∈[{]-∞;2[∪|[5;+∞[}]'],
  ['P(10 \\leqslant X \\leqslant 20) = 0{,}35', '[{P(10⩽|X⩽|20)=}]|0,35'],
  ['A \\iff B', 'A⟺|B'],
  ['3x + 5y + 7z + 2t', '[3x+|5y+|7z+|2t]'],
  ['174 \\quad 185 \\quad 190 \\quad 178', '174|185|190|178'],
  ['36 \\;\\; 38 \\;\\; 37', '36|38|37'],
  ['(+5)^2 = 25 \\quad \\text{et} \\quad (-5)^2 = 25', '[(+5)2=|25]|et[(-5)2=|25]'],
  ['A(-2 ; 1) \\qquad B(3 ; 1)', 'A(-2;1)|B(3;1)'],
  ['\\text{a \\quad b} = 2', 'ab=|2'],
];
for (const [tex, attendu] of CAS) { const vu = dessin(tex); if (vu !== attendu) fails.push(`${tex}\n     attendu ${attendu}\n     obtenu  ${vu}`); }

// Rien ne se perd : même texte, mêmes balises ouvertes et fermées, sur des formules prises dans tous les cours
const cours = fs.readdirSync(path.join(ROOT, 'js/data/cours')).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(ROOT, 'js/data/cours', f), 'utf8')).join('\n');
let n = 0, blocs = 0;
for (const m of cours.matchAll(/(?<=[^$\\]|^)\$([^$`{}\n]{12,90})\$(?!\$)/g)) {
  if (/[«»€À-ÿ]/.test(m[1])) continue; // texte entre deux formules
  let avant; try { avant = rendu(m[1].replace(/\\\\/g, '\\')); } catch (e) { continue; }
  const apres = R.foldFormula(avant); n++;
  if (apres !== avant) blocs++;
  if (texte(avant) !== texte(apres)) fails.push(`texte modifié : ${m[1]}`);
  if ((apres.match(/<span/g) || []).length !== (apres.match(/<\/span>/g) || []).length) fails.push(`balises mal fermées : ${m[1]}`);
}
if (n < 300 || blocs < 50) fails.push(`trop peu de formules lues dans les cours (${n}, dont ${blocs} regroupées) : la lecture a-t-elle changé ?`);
if (fails.length) { console.log(`✗ ${fails.length} problème(s) :\n - ${fails.slice(0, 20).join('\n - ')}`); process.exit(1); }
console.log(`✔ Passage à la ligne des formules : ${CAS.length} cas, ${n} formules des cours relues (${blocs} avec un membre ou une parenthèse gardés entiers).`);
