#!/usr/bin/env node
/**
 * « Comparer deux méthodes » et « Remettre dans l'ordre » (js/methodes.js) — usage : node scripts/tests/test_methodes.js [N=80] [--samples]
 *
 * Comparaisons : la valeur cachée est recalculée à partir du seul énoncé. Ordres : la réponse est retrouvée par des repères propres à
 * chaque étape. Toutes les égalités numériques lisibles sont vérifiées, ainsi que KaTeX, les indices et le correcteur du site.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createSandbox } = require('./load_site');

const ROOT = path.resolve(__dirname, '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const N = parseInt(process.argv.slice(2).find((a) => /^\d+$/.test(a)), 10) || 80;
const SAMPLES = process.argv.includes('--samples');

const num = (s) => +s.replace(/\{,\}|,/g, '.').replace(/[() ]/g, '');
const virgule = (x) => String(Math.round(x * 1e8) / 1e8).replace('.', ',');
const lire = (s, re) => { const k = re.exec(s); if (!k) throw new Error('énoncé non lu : ' + re); return k.slice(1).map(num); };

const COMPARER = {
  '6N4': (s) => { const [a, k, b] = lire(s, /calcule \$(\d+) \\times (\d+) \\times (\d+)\$/); return /gauche à droite : \$\d+ \\times \d+ = \\square/.test(s) ? a * k : a * b; },
  '6P1': (s) => { const [n] = lire(s, /^\$(\d+)\$ cahiers/), [q] = lire(s, /prix de \$(\d+)\$/); return q / n; },
  '5N1': (s) => { const [k, a, h, b] = lire(s, /calcule \$(\d+) \\times (\d+) [+-] (\d+) \\times (\d+)\$/); return (/calcule \$[^$]+ - /.test(s) ? k * a - h * b : k * a + h * b) / k; },
  '4N5': (s) => {
    if (/équation \$\d+\(x/.test(s)) { const [k, , S] = lire(s, /équation \$(\d+)\(x \+ (\d+)\) = (-?\d+)\$/); return S / k; }
    const [n, , k] = lire(s, /équation \$(\d+)x ([+-] \d+) = (\d+)x/); return k - n;
  },
  '4P1': (s) => { const [, t] = lire(s, /à \$(\d+)\$ € (?:baisse|augmente) de \$(\d+)/); return /€ baisse/.test(s) ? 1 - t / 100 : 1 + t / 100; },
  N4: (s) => -Math.sqrt(lire(s, /\)\^2 = (\d+)\$/)[0]),
  '2N4': (s) => { const [p, c] = lire(s, /\(x - (\d+)\)\^2 = (\d+)\$/); let x = 100; while ((x - p) ** 2 !== c) x--; return x; },
  '2N5': (s) => { const [h, b] = lire(s, /augmente de \$(\d+)\\,\\%\$, puis baisse de \$(\d+)/); return (1 + h / 100) * (1 - b / 100); },
  '1A1': (s) => { const [u] = lire(s, /f\((-?\d+)\) = 0/), [c] = lire(s, /x ([+-] \d+)\$/); return c / u; }
};

/** Repères des étapes, dans l'ordre logique attendu */
const ORDRES = {
  '5G4': [[/somme des mesures/, /On applique/, /En ajoutant/, /On retire/, /mesure donc/]],
  '4G1': [[/rectangle en \$A\$, donc/, /théorème de Pythagore, le carré/, /On remplace/, /On calcule les carrés/, /longueur est positive/], [/On repère/, /d'abord le carré/, /ensuite, séparément/, /On compare/, /réciproque|contraposée/]],
  G1: [[/se coupent en/, /Ces deux conditions/, /On garde/, /produits en croix/, /donc égale/]],
  N5: [[/On choisit/, /s'écrivent/, /Leur somme/, /On factorise/, /elle est paire/], [/On note/, /entiers suivants/, /somme des trois/, /On factorise/, /est bien un multiple/]],
  '2N1': [[/^Soit/, /il existe/, /au carré/, /en facteur/, /est impair\.$/], [/On suppose/, /En élevant/, /Le carré de/, /On remplace/, /q\^2\$ est donc pair/, /contradictoire/]],
  '1A2': [[/taux de variation/, /développe/, /simplifie cette/, /tend vers \$2a/, /est dérivable/]],
  '1A6': [[/seconde fois/, /terme à terme/, /colonnes égales/, /On divise/]],
  '1G3': [[/Chasles/, /On prend le carré/, /On développe/, /On remplace enfin/]],
  TA1: [[/Initialisation/, /Hérédité/, /On multiplie/, /On ajoute/, /Conclusion/]],
  TA2: [[/^Soit/, /n'est pas majorée/, /est croissante/, /On enchaîne/, /Tout intervalle/]],
  TA5: [[/On calcule d'abord/, /ce produit/, /^Or/, /strictement croissante/], [/sous la forme d'un produit/, /on prend leur logarithme/, /transforme le second membre/, /On soustrait/], [/définition de la racine carrée/, /On prend le logarithme des deux membres/, /formule du produit donne/, /On divise/]],
  TX3: [[/On suppose/, /il existe alors/, /On remplace/, /en facteur/, /est un entier, donc/]],
  '2S4': [[/^`u, n/, /while/, /`·+u =/, /`·+n =/, /print/]],
  '1S3': [[/^`u =/, /termes =/, /for /, /`·+u =/, /append/, /print/]],
  TS4: [[/^`a, b/, /while/, /`·+m =/, /if /, /else/, /print/]]
};

/** Programmes : les lignes remises dans l'ordre sont lues, exécutées, et le résultat comparé à la question */
const EXECUTER = {
  '2S4': (l, e) => {
    const [u0] = lire(l[0], /= (\d+), 0/), [s] = lire(l[1], /<= (\d+)/), [k] = lire(l[2], /= (\d+) \*/), [eu, ek, es] = lire(e, /\$(\d+) \\times (\d+)\^n\$ dépasse \$(\d+)\$/);
    let u = u0, n = 0;
    while (u <= s) { u *= k; n++; }
    return eu * ek ** n > es && eu * ek ** (n - 1) <= es;
  },
  '1S3': (l, e) => {
    const [u0] = lire(l[0], /= (\d+)/), [n] = lire(l[2], /range\((\d+)\)/), [q, c] = lire(l[3], /= (\d+) \* u \+ (\d+)/), [eu, eq, ec, en] = lire(e, /u_0 = (\d+)\$ et \$u_\{n\+1\} = (\d+)u_n \+ (\d+)\$.*u_\{(\d+)\}/);
    return u0 === eu && q === eq && c === ec && n === en;
  },
  TS4: (l, e) => {
    let [a, b] = lire(l[0], /= (\d+), (\d+)/);
    const [eps] = lire(l[1], /> ([\d.]+)/), [k] = lire(l[3], /- (\d+) </), [ek, ea, eb, ee] = lire(e, /x\^2 - (\d+)\$ .*\[(\d+) ; (\d+)\].*au plus \$([\d{},]+)\$/);
    if (a !== ea || b !== eb || k !== ek || eps !== ee) return false;
    while (b - a > eps) { const m = (a + b) / 2; if (m * m - k < 0) a = m; else b = m; }
    return a * a <= ek && b * b >= ek && b - a <= ee;
  }
};

const errors = [], seen = new Set();
let total = 0, egalites = 0, verifies = 0;
const err = (id, msg) => { if (errors.length < 30) errors.push(`${id} : ${msg}`); };

/** Valeur d'une expression numérique LaTeX simple, sinon null */
const valeur = (x) => {
  const js = x.replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\\,|\\%/g, '').replace(/\\sqrt\{(\d+)\}/g, 'S($1)').replace(/(\d+|\([-\d]+\))\^2/g, 'C($1)');
  if (!/\d/.test(js) || !/^[\d\s.+\-*/()SC]+$/.test(js)) return null;
  try { return Function('S', 'C', `return ${js}`)(Math.sqrt, (t) => t * t); } catch (e) { return null; }
};

const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const core = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((x) => x[1]).concat('js/geometryFigures.js', 'js/scratchRenderer.js', 'js/generatorsCore.js', 'js/adaptiveEngine.js');
const kCtx = { console };
kCtx.window = kCtx; kCtx.self = kCtx;
vm.runInNewContext(read('vendor/katex/katex.min.js'), kCtx);
const katex = kCtx.katex;

for (const level of Object.keys(bundles)) {
  if (!bundles[level].some((f) => f.includes('js/methodes.js'))) continue;
  const w = createSandbox();
  w.console = { log() {}, warn() {}, info() {}, error() {} };
  for (const f of [...core, ...bundles[level].map((u) => u.split('?')[0])]) vm.runInContext(read(f), w, { filename: f });
  const G = w.MathsGenerators, E = w.MathsAdaptiveEngine;
  const juste = (saisie, q, chapterId, tier) => { const v = E.validateAnswer(saisie, Object.assign({ chapterId, tier }, q)); return v === true || !!(v && (v.isCorrect || v.correct)); };
  for (const c of w.MATHS_CHAPTERS.filter((x) => (x.level || '3eme') === level)) {
    const id = c.id, gen = G['methode_' + id];
    if (typeof gen !== 'function') continue;
    seen.add(id);
    if (!COMPARER[id] && !ORDRES[id]) err(id, 'aucun vérificateur');
    const textes = new Set(), montres = new Set();
    for (let i = 0; i < N * 3; i++) {
      const tier = 1 + (i % 3), brut = gen.call(G, tier);
      if (!brut) continue;
      const q = G._polishQuestion(brut);
      total++;
      if (SAMPLES && !montres.has(tier)) { montres.add(tier); console.log(`\n### ${id} P${tier}\n${q.statement}\n→ ${q.answer}\n${q.solution}`); }
      const texte = [q.statement, q.hint1, q.hint2, q.solution].join('\n');
      const mauvais = /.{0,20}(?:undefined|NaN|null\b|[+-] -).{0,10}/.exec(texte);
      if (mauvais) err(id, 'texte mal formé : ' + mauvais[0]);
      if (texte.split('$').length % 2 === 0) err(id, 'dollars impairs');
      if (E.formatSolutionWithInitialExpr(q.statement, q.solution) !== q.solution) err(id, 'corrigé modifié à l\'affichage : ' + E.formatSolutionWithInitialExpr(q.statement, q.solution).slice(0, 200));
      for (const f of texte.matchAll(/\$([^$]+)\$/g)) {
        try { katex.renderToString(f[1], { throwOnError: true, strict: false }); } catch (e) { err(id, 'KaTeX : ' + f[1] + ' ' + e.message); }
        const vals = f[1].split('=').map((x) => valeur(x.trim()));
        for (let k = 1; k < vals.length; k++) if (vals[k] !== null && vals[k - 1] !== null) { egalites++; if (Math.abs(vals[k] - vals[k - 1]) > 1e-9) err(id, 'égalité fausse : ' + f[1]); }
      }
      if (/Comparer/.test(q.title)) {
        try { const v = COMPARER[id](q.statement); verifies++; if (virgule(v) !== q.answer) err(id, `réponse ${q.answer}, recalcul ${virgule(v)} : ${q.statement}`); } catch (e) { err(id, e.message + ' ' + q.statement.slice(0, 160)); }
      } else {
        const etapes = [...q.statement.matchAll(/^\*\*([A-F])\.\*\* (.+)$/gm)].map((x) => [x[1], x[2]]);
        const bon = (ORDRES[id] || []).find((L) => L.length === etapes.length && L.every((re) => etapes.filter((e) => re.test(e[1])).length === 1));
        if (!bon) { err(id, 'repères ambigus ou absents : ' + etapes.map((e) => e[1]).join(' | ')); continue; }
        const lignes = bon.map((re) => etapes.find((e) => re.test(e[1])));
        verifies++;
        if (lignes.map((e) => e[0]).join('') !== q.answer) err(id, `ordre ${q.answer}, attendu ${lignes.map((e) => e[0]).join('')}`);
        if ('ABCDEF'.startsWith(q.answer)) err(id, 'étapes déjà dans l\'ordre');
        if (EXECUTER[id] && !EXECUTER[id](lignes.map((e) => e[1].replace(/·/g, ' ')), q.statement)) err(id, 'le programme ne répond pas à la question');
        for (const forme of [q.answer.toLowerCase(), ...[' ', ', ', '-', ' ; '].map((s) => q.answer.split('').join(s))]) if (!juste(forme, q, id, tier)) err(id, `« ${forme} » refusé pour ${q.answer}`);
        if (juste(q.answer.slice(1) + q.answer[0], q, id, tier)) err(id, `« ${q.answer.slice(1) + q.answer[0]} » accepté pour ${q.answer}`);
      }
      if (!juste(q.answer, q, id, tier)) err(id, `réponse attendue refusée : ${q.answer}`);
      textes.add(q.statement);
    }
    if (textes.size < 5) err(id, `peu varié : ${textes.size} énoncés`);
  }
}
for (const id of [...Object.keys(COMPARER), ...Object.keys(ORDRES)]) if (!seen.has(id)) err(id, 'chapitre non testé');
console.log(`Méthodes : ${seen.size} chapitres, ${total} questions, ${verifies} réponses retrouvées, ${egalites} égalités vérifiées.`);
if (errors.length) { console.log(errors.map((e) => '✖ ' + e).join('\n')); process.exit(1); }
console.log('✓ Tout est cohérent.');
