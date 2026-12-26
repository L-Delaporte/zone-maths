'use strict';
/**
 * Tableaux quadrillés écrits comme des formules (js/mathRenderer.js : gridTables) : chacun devient un vrai tableau, avec les mêmes cases dans le même ordre.
 * Usage : node scripts/tests/test_tableaux.js
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { createSandbox } = require('./load_site.js');
const ROOT = path.resolve(__dirname, '..', '..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'), page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const win = createSandbox();
win.console = { log() {}, info() {}, warn() {}, error() {} };
const files = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]).concat(
  'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/mathRenderer.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js',
  ...new Set(['6eme', '5eme', '4eme', '3eme'].flatMap((l) => bundles[l]).map((u) => u.split('?')[0])));
for (const f of files) vm.runInContext(read(f), win, { filename: f });
const R = win.MathsRenderer, G = win.MathsGenerators, fails = [];
G._noRecentSave = true;
let n = 0, cases = 0;

const plat = (s) => String(s).replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\\(?:text|textbf|texttt)\{([^{}]*)\}/g, '$1').replace(/\\([$%_&#])/g, '$1').replace(/[$*`\s\u00a0\u202f]/g, '');
const lis = (texte, ou) => {
  for (const m of String(texte || '').matchAll(/\$\$\s*\\begin\{array\}\{(\|(?:[lcr]\|)+)\}([\s\S]*?)\\end\{array\}\s*\$\$/g)) {
    n++;
    const lignes = m[2].split('\\\\').map((r) => r.replace(/\\hline/g, '').trim()).filter(Boolean).map((r) => r.split('&').map((c) => plat(c)));
    const h = R.markdownToHtml(m[0]);
    const vues = [...h.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((t) => [...t[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => plat(c[1])));
    cases += lignes.flat().length;
    if (JSON.stringify(lignes) !== JSON.stringify(vues) || h.includes('begin{array}')) fails.push(`${ou} : ${JSON.stringify(lignes).slice(0, 160)}\n     lu ${JSON.stringify(vues).slice(0, 160)}`);
  }
};
/** Tous les textes d'une donnée */
const parcours = (x, ou) => { if (typeof x === 'string') lis(x, ou); else if (x && typeof x === 'object') for (const k of Object.keys(x)) parcours(x[k], ou); };
for (const nom of ['MATHS_COURSES', 'MATHS_EXERCISES', 'MATHS_WORKSHEETS', 'MATHS_DS_BANK', 'MATHS_BREVET_PROBLEMS']) parcours(win[nom], nom);
for (const c of win.MATHS_CHAPTERS.filter((x) => /^[3-6]eme$/.test(x.level || '3eme'))) {
  for (let p = 1; p <= 4; p++) for (let i = 0; i < 40; i++) {
    const q = G.withSeed(`tab|${c.id}|${p}|${i}`, () => G.generateForChapter(c.id, p));
    if (q) { lis(q.statement, `${c.id} ${q.title}`); lis(q.solution, `${c.id} ${q.title}`); }
  }
}
// Alignement non précisé : nombres centrés, textes à gauche
const places = (t) => [...R.markdownToHtml(t).matchAll(/<td style="text-align:(\w+)"/g)].map((m) => m[1]).join(' ');
for (const [t, attendu] of [
  ['| $x$ | $1$ | $2$ |\n|---|---|---|\n| $f(x)$ | $-\\frac{1}{2}$ | $2{,}5$ |', 'left center center'], ['| Forme | Aire | Remarque |\n|---|---|---|\n| Carré | $25$ | le plus grand |', 'left center left'],
  ['| $x$ | $1$ |\n|:---|---:|\n| $y$ | $3$ |', 'left right'], ['| $x$ | Calcul |\n|---|---|\n| $2$ | $f(2) = 3 \\times 2 + 5 = 11$ |', 'left left']
]) if (places(t) !== attendu) fails.push(`${t.split('\n')[0]} : cases « ${places(t)} » au lieu de « ${attendu} »`);
if (n < 60) fails.push(`trop peu de tableaux lus (${n}) : la lecture a-t-elle changé ?`);
if (fails.length) { console.log(`✗ ${fails.length} problème(s) :\n - ${fails.slice(0, 12).join('\n - ')}`); process.exit(1); }
console.log(`✔ Tableaux quadrillés : ${n} lus, ${cases} cases retrouvées dans le même ordre.`);
