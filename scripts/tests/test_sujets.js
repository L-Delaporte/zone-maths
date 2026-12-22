#!/usr/bin/env node
/**
 * Sujets complets de concours (js/data/sujets/*.js) : node scripts/tests/test_sujets.js [--only=crpe]
 *
 * Champs, identifiants, total des points, barème, chapitres existants, une réponse pour chaque question, KaTeX, écriture, figures.
 * Lance ensuite les recalculs indépendants : scripts/tests/sujets_verify_*.js (un par fichier de sujets, code de sortie 0 si vert).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');
const { loadSiteData } = require('./load_site');
const { loadSujets, RUBRIQUES } = require('../sujets_pages.js');

const ROOT = path.resolve(__dirname, '..', '..');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7);
const katex = require(path.join(ROOT, 'vendor/katex/katex.min.js'));
const { win } = loadSiteData();
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/mathRenderer.js'), 'utf8'), win, { filename: 'mathRenderer.js' });
const ids = new Set(win.MATHS_CHAPTERS.map((c) => c.id));
const BOXES = Object.keys(win.MathsRenderer.COURSE_BOXES);
const errors = [];

const sujets = loadSujets();
const vus = new Set();
let formules = 0, questions = 0;

function texte(ou, s, long) {
  const err = (m) => errors.push(`${ou} : ${m}`);
  if (typeof s !== 'string' || !s.trim()) return err('texte vide');
  const nu = s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
  if ((nu.replace(/\\\$/g, '').match(/\$/g) || []).length % 2) err('nombre impair de $');
  for (const m of nu.matchAll(/\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g)) {
    const t = m[1] || m[2]; formules++;
    try { katex.renderToString(t, { displayMode: !!m[1], throwOnError: true, strict: 'ignore' }); } catch (e) { err(`formule invalide : ${t.slice(0, 80)} (${e.message.slice(0, 60)})`); }
    if (/\d,\d|\d\.\d/.test(t)) err(`virgule décimale à écrire {,} : ${t.slice(0, 60)}`);
  }
  let depth = 0;
  for (const l of s.split('\n')) {
    const o = l.match(/^:::([a-z-]+)/);
    if (o) { depth++; if (!BOXES.includes(o[1])) err(`encadré inconnu « ${o[1]} »`); } else if (/^:::[ \t]*$/.test(l)) depth--;
    if (depth > 1) { err('encadrés imbriqués'); break; }
  }
  if (depth) err('encadré mal fermé');
  const rendu = win.MathsRenderer.markdownToHtml(s).replace(/<svg[\s\S]*?<\/svg>|<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>/g, '').replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, '¤');
  if (/:::|\*\*|%%%|undefined|\bNaN\b/.test(rendu)) err('balise visible dans le rendu : ' + rendu.match(/.{0,30}(?::::|\*\*|%%%|undefined|\bNaN\b).{0,30}/)[0]);
  if (/\b(?:[Tt]u|[Tt]on|[Tt]es) (?:as|es|peux|dois|copie|réponse|calcul)/.test(nu)) err('tutoiement');
  for (const svg of s.match(/<svg[\s\S]*?<\/svg>/g) || []) {
    if (!/role="img"/.test(svg) || !/aria-label="[^"]{20,}"/.test(svg)) err('figure sans role="img" ou sans aria-label descriptif');
    if (/<style|\son[a-z]+=/.test(svg)) err('figure avec <style> ou on…=');
  }
  if (long && s.length < 200) err('texte trop court');
}

/** Numéros des questions principales : « 1. », « **1.** », « **1. a)** » en début de ligne. */
const numeros = (s) => new Set([...s.replace(/```[\s\S]*?```/g, '').matchAll(/^\s*(?:\*\*)?(\d{1,2})(?:\.|\*\*\.?)(?=[ *)]|$)/gm)].map((m) => +m[1]));

for (const s of sujets) {
  if (ONLY && !String(s.id).startsWith(ONLY)) continue;
  const err = (m) => errors.push(`${s.id} : ${m}`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(s.id || '')) err('identifiant à écrire en minuscules, chiffres et tirets');
  if (vus.has(s.id)) err('identifiant en double'); vus.add(s.id);
  if (!RUBRIQUES.some((r) => r.level === s.level)) err(`niveau inconnu ${s.level}`);
  for (const k of ['concours', 'epreuve', 'titre', 'duree', 'intro']) if (!s[k] || typeof s[k] !== 'string') err(`champ ${k} absent`);
  if (!(s.description && s.description.length >= 120 && s.description.length <= 155)) err(`champ description : 120 à 155 caractères (${(s.description || '').length})`);
  if (!(s.titreTag && s.titreTag.length <= 60)) err(`champ titreTag : 60 caractères au plus (${(s.titreTag || '').length})`);
  if (typeof s.calculatrice !== 'boolean') err('champ calculatrice : true ou false');
  if (!Array.isArray(s.parties) || !s.parties.length) { err('aucune partie'); continue; }
  if (!(s.chapitres || []).length) err('aucun chapitre conseillé');
  texte(`${s.id} · intro`, s.intro);
  const total = s.parties.reduce((a, p) => a + p.points, 0);
  if (Math.abs(total - s.points) > 1e-9) err(`les parties totalisent ${total} points au lieu de ${s.points}`);
  for (const id of [...(s.chapitres || []), ...s.parties.flatMap((p) => p.chapitres || [])]) if (!ids.has(id)) err(`chapitre inconnu ${id}`);
  s.parties.forEach((p, i) => {
    const ou = `${s.id} · partie ${i + 1}`;
    if (!p.titre || !(p.points > 0)) errors.push(`${ou} : titre ou points absents`);
    texte(`${ou}, énoncé`, p.enonce, true); texte(`${ou}, corrigé`, p.corrige, true);
    if (p.conseils) texte(`${ou}, conseils`, p.conseils);
    if (!Array.isArray(p.bareme) || !p.bareme.length) errors.push(`${ou} : barème absent`); else p.bareme.forEach((b) => texte(`${ou}, barème`, b));
    const q = numeros(p.enonce), c = numeros(p.corrige);
    questions += q.size;
    const sans = [...q].filter((n) => !c.has(n));
    if (sans.length) errors.push(`${ou} : question(s) sans corrigé repérable : ${sans.join(', ')}`);
  });
}

if (errors.length) {
  console.error(`✖ test_sujets : ${errors.length} défaut(s)`);
  errors.slice(0, 80).forEach((e) => console.error('  - ' + e));
}
let recalculs = 0;
for (const f of fs.readdirSync(__dirname).filter((x) => /^sujets_verify_.*\.js$/.test(x))) {
  if (ONLY && !f.slice(14).startsWith(ONLY.split('-')[0])) continue;
  const r = spawnSync(process.execPath, [path.join(__dirname, f)], { encoding: 'utf8' });
  recalculs++;
  if (r.status !== 0) { errors.push(f); console.error(`✖ ${f}\n${(r.stdout + r.stderr).split('\n').slice(-25).join('\n')}`); }
}
if (errors.length) process.exit(1);
console.log(`✔ test_sujets : ${sujets.length} sujets, ${questions} questions, ${formules} formules, ${recalculs} fichiers de recalcul`);
