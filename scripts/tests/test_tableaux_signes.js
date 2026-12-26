'use strict';
/**
 * Tableaux de signes et de variations (js/mathRenderer.js : signTable) : dessin, puis cohérence de tous ceux du site :
 * flèches et valeurs, flèches et signe de la dérivée, signe et zéros d'un produit ou d'un quotient, double barre sur les deux lignes.
 * Usage : node scripts/tests/test_tableaux_signes.js
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { createSandbox } = require('./load_site.js');
const ROOT = path.resolve(__dirname, '..', '..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'), page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const win = createSandbox();
win.console = { log() {}, info() {}, warn() {}, error() {} };
const files = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1]).concat(
  'js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/mathRenderer.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js',
  ...new Set([].concat(...Object.values(bundles)).map((u) => u.split('?')[0])),
  ...fs.readdirSync(path.join(ROOT, 'js/data/sujets')).filter((f) => f.endsWith('.js')).map((f) => `js/data/sujets/${f}`));
for (const f of files) vm.runInContext(read(f), win, { filename: f });
const R = win.MathsRenderer, G = win.MathsGenerators, fails = [];
G._noRecentSave = true;

/* ---- Dessin ---- */
const md = (...lignes) => [lignes[0], lignes[0].map(() => '---'), ...lignes.slice(1)].map((l) => `| ${l.join(' | ')} |`).join('\n');
const vu = (t) => {
  const h = R.markdownToHtml(t), tous = (re) => [...h.matchAll(re)].map((m) => m[1]);
  return { signes: h.includes('math-table--signs'), fleches: (h.match(/class="vt-fleche"/g) || []).length, points: (h.match(/class="vt-z"/g) || []).length, barres: (h.match(/class="vt-ii"/g) || []).length,
    places: tous(/class="vt-v (vt-\w)"/g).join(' '), limites: tous(/<span class="(vt-\w)">/g).join(' '), parts: tous(/style="(--k[^"]*)"/g).join(' '), mots: tous(/sr-only">([^<]*)</g).join(' ') };
};
const dessin = (nom, t, attendu) => { const v = vu(t); for (const k of Object.keys(attendu)) if (v[k] !== attendu[k]) fails.push(`${nom} : ${k} = « ${v[k]} » au lieu de « ${attendu[k]} »`); };
dessin('Deux extremums', md(['$x$', '$-\\infty$', '', '$-1$', '', '$1$', '', '$+\\infty$'], ["$f'(x)$", '', '$+$', '$0$', '$-$', '$0$', '$+$', ''], ['$f$', '$-\\infty$', '↗', '$3$', '↘', '$-1$', '↗', '$+\\infty$']),
  { signes: true, fleches: 3, points: 2, barres: 0, places: 'vt-b vt-h vt-b vt-h', mots: 'croissante décroissante croissante' });
dessin('Deux valeurs interdites', md(['$x$', '$-\\infty$', '', '$-1$', '', '$0$', '', '$1$', '', '$3$', '', '$+\\infty$'], ["$f'(x)$", '', '$+$', '$\\Vert$', '$+$', '$0$', '$-$', '$\\Vert$', '$-$', '$0$', '$+$', ''],
  ['$f$', '$-\\infty$', '$\\nearrow$', '$+\\infty \\Vert -\\infty$', '$\\nearrow$', '$-9$', '$\\searrow$', '$-\\infty \\Vert +\\infty$', '$\\searrow$', '$\\frac{9}{2}$', '$\\nearrow$', '$+\\infty$']),
{ signes: true, fleches: 5, points: 2, barres: 4, places: 'vt-b vt-h vt-b vt-h', limites: 'vt-h vt-b vt-b vt-h', parts: '' });
dessin('Deux flèches de suite', md(['$x$', '$0$', '', '$1$', '', '$2$', '', '$3$'], ['$f(x)$', '$4$', 'décroissante', '$2$', 'décroît', '$0$', 'constante', '$0$']),
  { signes: true, fleches: 3, places: 'vt-h vt-m vt-b vt-b', parts: '--k:2;--t:0 --k:2;--t:1', mots: 'décroissante décroissante constante' });
dessin('Signes seuls', md(['$x$', '$-\\infty$', '', '$1$', '', '$+\\infty$'], ['$x - 1$', '', '$-$', '$0$', '$+$', '']), { signes: true, fleches: 0, points: 1 });
dessin('Tableau à compléter', md(['Fraction', '$\\frac{3}{4}$', '', '$\\frac{6}{5}$'], ['Pourcentage', '', '', '']), { signes: false });
dessin('Tableau de valeurs', md(['$x$', '$-1$', '$0$', '$1$'], ['$f(x)$', '$-$', '$2$', '$+$']), { signes: false });

/* ---- Cohérence ---- */
const nu = (c) => c.replace(/\$/g, '').trim(), barre = /\\Vert|‖/;
const lire = (texte) => {
  const L = String(texte).split('\n').map((l) => l.trim()), out = [];
  for (let i = 0; i + 1 < L.length; i++) {
    if (!/^\|.*\|$/.test(L[i]) || !/^\|[\s:|-]+\|$/.test(L[i + 1])) continue;
    let j = i + 2;
    while (j < L.length && /^\|.*\|$/.test(L[j])) j++;
    out.push([L.slice(i, j).join('\n'), [L[i], ...L.slice(i + 2, j)].map((l) => l.slice(1, -1).split('|').map(nu))]);
    i = j - 1;
  }
  return out;
};
/** Valeur d'une case, ou NaN si elle contient une lettre autre que e et π */
const valeur = (t) => {
  let s = nu(t || '').replace(/\\(?:left|right|[,;:! ])/g, '').replace(/\{,\}/g, '.').replace(/\\infty/g, 'I').replace(/\\pi/g, 'P').replace(/\\times/g, '*').replace(/\\[dt]frac/g, '\\frac').replace(/\\frac\s*(\w)\s*(\w)/g, '\\frac{$1}{$2}').replace(/\s/g, '');
  for (let k = 0; k < 8 && /[\\{]/.test(s); k++) s = s.replace(/\\sqrt\{([^{}]*)\}/g, 'R($1)').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\^\{([^{}]*)\}/g, '^($1)');
  s = s.replace(/e/g, 'E').replace(/\^/g, '**').replace(/([\dEPI)])(?=[EPIR(])/g, '$1*').replace(/(^|\()-/g, (m, a) => `${a}0-`);
  if (!s || /[^\dEPIR.+\-*/()]/.test(s)) return NaN;
  try { return new Function('E', 'P', 'I', 'R', `return ${s};`)(Math.E, Math.PI, Infinity, Math.sqrt); } catch (e) { return NaN; }
};
const sens = (c) => (/^(?:↗|\\nearrow|croissante?|croît)$/.test(c) ? 1 : /^(?:↘|\\searrow|décroissante?|décroît)$/.test(c) ? -1 : 0), signe = (c) => (c === '+' ? 1 : /^[-−]$/.test(c) ? -1 : 0);
const nom = (t) => t.replace(/\s/g, '').replace(/^(?:signe|variations?)de/, '').replace(/\(\w\)$/, '');
let dessines = 0, fleches = 0;
const controle = (source, T, ou) => {
  const n = T[0].length, corps = [].concat(...T.slice(1).map((l) => l.slice(1))), aFleche = corps.some((c) => /[↗↘]|\\(?:near|sear)row/.test(c));
  const dit = (m) => fails.push(`${ou} : ${m}\n     ${T.map((l) => l.map((c) => c || '·').join(' | ')).join('\n     ')}`);
  if (!R.markdownToHtml(source).includes('math-table--signs')) {
    if (aFleche || (corps.some(signe) && /\\infty/.test(T[0].join('')))) dit('tableau de signes ou de variations qui n\'a pas la forme habituelle (une colonne sans en-tête entre deux valeurs)');
    return;
  }
  dessines++;
  const X = T[0].filter((_, i) => i % 2).map(valeur);
  X.forEach((x, i) => { if (i && x <= X[i - 1]) dit(`valeurs mal rangées : ${X[i - 1]} puis ${x}`); });
  const V = T.slice(1).filter((l) => l.some(sens)), S = T.slice(1).filter((l) => !l.some(sens));
  for (const l of V) {
    for (let i = 2; i < n; i += 2) {
      const d = sens(l[i]), a = valeur(l[i - 1].split(barre).pop()), b = valeur((l[i + 1] || '').split(barre)[0]);
      if (d) fleches++;
      if (d && d * (b - a) <= 0) dit(`flèche ${d > 0 ? 'montante' : 'descendante'} de ${a} à ${b}`);
    }
    const f = S.find((s) => nom(s[0]) === `${nom(l[0])}'`);
    if (f) for (let i = 1; i < n; i++) {
      if (i % 2) { if (barre.test(l[i]) && !barre.test(f[i])) dit(`sous ${T[0][i]}, la double barre manque sur la ligne de la dérivée`); }
      else if (signe(f[i]) !== sens(l[i])) dit('flèche contraire au signe de la dérivée');
    }
  }
  if (V.length || S.length < 3) return;
  const total = S[S.length - 1], facteurs = S.slice(0, -1);
  for (let i = 2; i < n; i += 2) if (facteurs.reduce((p, l) => p * signe(l[i]), 1) !== signe(total[i])) dit(`signe du résultat avant ${T[0][i + 1]}`);
  for (let i = 3; i < n - 1; i += 2) if (facteurs.some((l) => l[i] === '0') !== (total[i] === '0' || barre.test(total[i]))) dit(`zéro ou double barre sous ${T[0][i]}`);
};
const vus = new Set();
const texte = (t, ou) => { if (t.includes('|') && !vus.has(t)) { vus.add(t); for (const [s, T] of lire(t)) controle(s, T, ou); } };
const parcours = (x, ou, garde = new Set()) => {
  if (typeof x === 'string') return texte(x, ou);
  if (!x || typeof x !== 'object' || garde.has(x)) return;
  garde.add(x);
  for (const k of Object.keys(x)) parcours(x[k], x.id ? `${x.id}.${k}` : /^\d+$/.test(k) ? ou : `${ou}.${k}`, garde);
};
for (const k of Object.keys(win)) if (/^(?:MATHS_|CAPES_)/.test(k)) parcours(win[k], k);
for (const id of ['2N4', '2A2', '2A3', '1A1', '1A3', '1A4', '1T5', 'TA3', 'TA4', 'TA8', 'TA9']) for (let p = 1; p <= 4; p++) for (let i = 0; i < 25; i++) {
  const q = G.withSeed(`signes|${id}|${p}|${i}`, () => G.generateForChapter(id, p));
  if (q) for (const k of ['statement', 'solution', 'hint1', 'hint2']) texte(String(q[k] || ''), `${id} ${q.title}`);
}
// Pages de cours statiques : leurs formules sont remplacées par des jetons avant la mise en page (mathTokens)
const pages = (d) => [].concat(...fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).map((e) => (e.isDirectory() ? pages(d + '/' + e.name) : e.name.endsWith('.html') ? [d + '/' + e.name] : [])));
const statiques = pages('cours').filter((f) => read(f).includes('math-table--signs')).length;
if (statiques < 8) fails.push('pages de cours : ' + statiques + ' seulement avec un tableau de signes ou de variations dessiné');
if (dessines < 70 || fleches < 110) fails.push(`trop peu de tableaux contrôlés (${dessines}, ${fleches} flèches) : la lecture a-t-elle changé ?`);
if (fails.length) { console.log(`✗ ${fails.length} problème(s) :\n - ${fails.slice(0, 14).join('\n - ')}`); process.exit(1); }
console.log(`✔ Tableaux de signes et de variations : ${dessines} dessinés et cohérents, ${fleches} flèches.`);
