#!/usr/bin/env node
/**
 * Égalités et comparaisons numériques écrites sur le site : chacune est recalculée (egalites.js).
 *
 * Usage : node scripts/tests/test_egalites.js [--only=4N2] [--niveaux=4eme,3eme] [--n=10]
 *   --n : tirages par palier de chaque chapitre
 *
 * Lit les cours, les exercices rédigés, les fiches et les devoirs, puis des corrigés et indices tirés au sort.
 * Un corrigé est lu tel qu'il s'affiche : le site y recopie parfois une expression de l'énoncé (formatSolutionWithInitialExpr).
 * « = » exige l'égalité, « ≈ » un arrondi juste au dernier chiffre écrit ; un signe % ou ° est compté.
 */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');
const { fausses } = require('./egalites.js');

const option = (name) => (process.argv.find((a) => a.startsWith(`--${name}=`)) || '').split('=')[1];
// Relations fausses écrites exprès : l'erreur d'un élève, une contradiction, un calcul modulo
const ADMIS = {
  'crpe-03 cours': ['2^3 = 6', '3 + 4 \\times 2 = 14', '-5 > -2', '-3 + (-4) = 7'],
  'L3-PROG-ds-13': ['1 = 0'],
  'L1-PRF « Ordonner une preuve : unicité de la limite »': ['1 \\le \\dfrac{2}{3}'],
  'L3-ANN « Inverse dans un corps fini »': null // tout le corrigé se calcule modulo 3 ou 5
};
const GROUPES = ['6eme,5eme', '4eme,3eme', '2nde,1ere', 'tale,1tc,1techno', 'L1,L2', 'L3,capes', 'agreg,crpe', 'sante,pass,veto'];

function controle(niveaux) {
  const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
  const page = read('index.html');
  const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const win = createSandbox();
  win.console = { log() {}, info() {}, warn() {}, error() {} };
  const files = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((m) => m[1])
    .concat('js/geometryFigures.js', 'js/scratchRenderer.js', 'js/storage.js', 'js/adaptiveEngine.js', 'js/generatorsCore.js', ...new Set(['js/atelier.js'].concat(niveaux.flatMap((l) => bundles[l])).map((u) => u.split('?')[0])));
  for (const f of files) vm.runInContext(read(f), win, { filename: f });
  const G = win.MathsGenerators, trouve = new Map();
  let lus = 0;
  const texte = (o) => (typeof o === 'string' ? o : Array.isArray(o) ? o.map(texte).join('\n') : o && typeof o === 'object' ? Object.values(o).map(texte).join('\n') : '');
  const lit = (ou, o) => {
    lus++;
    for (const f of fausses(texte(o))) {
      if (ou in ADMIS && (!ADMIS[ou] || ADMIS[ou].includes(f.tex))) continue;
      if (!trouve.has(ou)) trouve.set(ou, `${ou} : …${f.autour.slice(-50)} ⟦${f.tex.replace(/\s+/g, ' ').slice(0, 160)}⟧ soit ${+f.gauche.toPrecision(8)} ${f.signe} ${+f.droite.toPrecision(8)}`);
    }
  };
  G._noRecentSave = true;
  const affiche = (e) => (e.statement && e.solution ? win.MathsAdaptiveEngine.formatSolutionWithInitialExpr(e.statement, e.solution) : e.solution);
  const n = Number(option('n')) || 10;
  for (const c of win.MATHS_CHAPTERS.filter((x) => niveaux.includes(x.level || '3eme') && (!option('only') || x.id === option('only')))) {
    lit(`${c.id} cours`, (win.MATHS_COURSES || {})[c.id]);
    for (const banque of ['MATHS_EXERCISES', 'MATHS_WORKSHEETS', 'MATHS_DS_BANK', 'MATHS_EXTRA_FLASHCARDS']) for (const e of (win[banque] || {})[c.id] || []) lit(e.id || `${c.id} cartes`, [affiche(e), e.hint1, e.hint2, e.a]);
    for (let tier = 1; tier <= 4; tier++) for (let i = 0; i < n; i++) {
      const q = G.generateForChapter(c.id, tier);
      if (q) lit(`${c.id} « ${q.title} »`, [affiche(q), q.hint1, q.hint2]);
    }
  }
  return { lus, trouve: [...trouve.values()] };
}

if (process.argv.includes('--enfant')) {
  process.stdout.write(JSON.stringify(controle(option('niveaux').split(','))));
} else {
  // Un processus par groupe de niveaux : moins de dix secondes en tout
  const groupes = option('niveaux') ? [option('niveaux')] : GROUPES;
  let lus = 0, erreurs = 0, reste = groupes.length;
  for (const g of groupes) {
    const p = spawn(process.execPath, [__filename, '--enfant', ...process.argv.slice(2).filter((a) => !a.startsWith('--niveaux=')), `--niveaux=${g}`], { stdio: ['ignore', 'pipe', 'inherit'] });
    let out = '';
    p.stdout.on('data', (d) => { out += d; });
    p.on('close', (code) => {
      if (code) { erreurs++; console.error(`❌ ${g} : arrêt du contrôle (code ${code})`); } else {
        const r = JSON.parse(out); lus += r.lus; erreurs += r.trouve.length;
        for (const l of r.trouve) console.error('❌ ' + l);
      }
      if (--reste) return;
      if (erreurs) { console.error(`\n${erreurs} relation(s) numérique(s) fausse(s).`); process.exit(1); }
      console.log(`✅ Égalités numériques : ${lus} textes recalculés, aucune erreur.`);
    });
  }
}
