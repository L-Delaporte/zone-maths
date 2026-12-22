#!/usr/bin/env node
/**
 * Commandes LaTeX abîmées par une barre oblique mal échappée : node scripts/tests/test_commandes_latex.js
 *
 * Dans une chaîne ordinaire, '\neq' devient un saut de ligne suivi de « eq » et '\frac' un saut de page suivi de « rac » :
 * KaTeX ne refuse pas toujours le résultat. Tous les textes des données et des sujets de concours sont parcourus.
 */
'use strict';
const { loadSiteData } = require('./load_site');
const { loadSujets } = require('../sujets_pages.js');

const NUES = 'dfrac|frac|tfrac|sqrt|times|cdot|leq|geq|neq|infty|mathbb|mathcal|mathrm|quad|overline|overrightarrow|longrightarrow|displaystyle|lambda|varepsilon|varphi|alpha|binom';
const CONTROLES = [
  [/[\x00-\x08\x0b\x0c\x0e-\x1f\t]/, 'caractère de contrôle'],
  [/\n(?:eq|eg|abla|otin|ot\\|u\b|mid|earrow|leq|geq|i\b(?! *[=^_]))/, 'commande coupée par un saut de ligne'],
  [new RegExp(`(?<![\\\\a-zA-Z])(?:${NUES})(?![a-zA-Z])`), 'commande sans barre oblique']
];
const erreurs = [];
let formules = 0;

function texte(ou, s) {
  const nu = s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(nu)) erreurs.push(`${ou} : caractère de contrôle : ${JSON.stringify(nu.match(/.{0,30}[\x00-\x08\x0b\x0c\x0e-\x1f].{0,30}/)[0])}`);
  for (const m of nu.matchAll(/\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g)) {
    const t = (m[1] || m[2]).replace(/\\(?:text|mathrm|textbf|operatorname|mathtt|texttt|begin|end)\*?\{[^{}]*\}/g, '');
    formules++;
    for (const [re, nom] of CONTROLES) if (re.test(t)) { erreurs.push(`${ou} : ${nom} : ${JSON.stringify(t.slice(0, 90))}`); break; }
  }
}
function parcourir(ou, v, vus) {
  if (typeof v === 'string') return texte(ou, v);
  if (!v || typeof v !== 'object' || vus.has(v)) return;
  vus.add(v);
  for (const k of Object.keys(v)) parcourir(`${ou}.${v[k] && v[k].id ? v[k].id : k}`, v[k], vus);
}

const { win } = loadSiteData();
const vus = new Set();
for (const k of Object.keys(win)) if (/^(?:MATHS_|CAPES_|AGREG_)/.test(k)) parcourir(k, win[k], vus);
parcourir('sujets', loadSujets(), vus);

if (erreurs.length) {
  console.error(`✘ test_commandes_latex : ${erreurs.length} anomalies\n` + erreurs.slice(0, 40).join('\n'));
  process.exit(1);
}
console.log(`✔ test_commandes_latex : ${formules} formules, aucune commande abîmée`);
