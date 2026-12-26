#!/usr/bin/env node
/**
 * Cours du supérieur (README, « Cours du supérieur ») : node scripts/tests/test_course_format.js [--only=L2-RED1,sante-08] [--list]
 *
 * Contrôle chaque cours qui a un champ intro : parties présentes, encadrés « ::: » bien fermés et de type connu, exemples, questions,
 * paragraphes courts, formules KaTeX valides, écriture décimale, rendu final sans balise brute.
 * Les cours de L1, L2 et L3, des concours, de santé et de véto doivent tous avoir ce champ.
 * Contrôle aussi tous les QCM rédigés du site : les choix sont mélangés, un corrigé ne doit jamais les désigner par leur rang.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadSiteData } = require('./load_site');

const ROOT = path.resolve(__dirname, '..', '..');
const args = process.argv.slice(2);
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const katex = require(path.join(ROOT, 'vendor/katex/katex.min.js'));
const { win } = loadSiteData();
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), win, { filename: f });
run('js/mathRenderer.js');
// Fichiers de cours pas encore déclarés dans index.html : lus quand même
const DIR = path.join(ROOT, 'js/data/cours');
if (fs.existsSync(DIR)) for (const f of fs.readdirSync(DIR)) if (f.endsWith('.js') && (!ONLY.length || ONLY.includes(f.slice(0, -3)))) run('js/data/cours/' + f);

const errors = [];
const SUP = /^(?:L[123]|capes|agreg|crpe|sante|pass|veto)-/;
const SPECIAL = new Set(['capes-oral2', 'capes-oral2-cas', 'agreg-26', 'agreg-27', 'agreg-28', 'L1-PRF', 'L2-PRF', 'L3-PRF']); // méthode, entretien, démonstrations : nombre de parties et d'exemples libre
const BOXES = Object.keys(win.MathsRenderer.COURSE_BOXES);

const noSvg = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, '');
const noCode = (s) => s.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
const formulas = (s) => [...noCode(noSvg(s)).matchAll(/\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g)].map((m) => [m[1] || m[2], !!m[1]]);

function text(id, where, s) {
  const err = (m) => errors.push(`${id} · ${where} : ${m}`);
  if (typeof s !== 'string' || !s.trim()) return err('texte vide');
  // Encadrés
  const open = (s.match(/^:::[a-z-]+/gm) || []), close = (s.match(/^:::[ \t]*$/gm) || []);
  if (open.length !== close.length) err(`${open.length} encadrés ouverts, ${close.length} fermés`);
  for (const o of open) if (!BOXES.includes(o.slice(3))) err(`encadré inconnu « ${o.slice(3)} »`);
  let depth = 0;
  for (const l of s.split('\n')) { if (/^:::[a-z]/.test(l)) depth++; else if (/^:::[ \t]*$/.test(l)) depth--; if (depth > 1) { err('encadrés imbriqués'); break; } }
  // Formules
  for (const [tex, display] of formulas(s)) {
    try { katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore' }); } catch (e) { err(`formule invalide : ${tex.slice(0, 80)} (${e.message.slice(0, 80)})`); }
    if (/\d,\d/.test(tex) || /\d\.\d/.test(tex)) err(`virgule décimale à écrire {,} : ${tex.slice(0, 60)}`);
  }
  if ((noCode(noSvg(s)).replace(/\\\$/g, '').match(/\$/g) || []).length % 2) err('nombre impair de $');
  // Rendu
  const html = win.MathsRenderer.markdownToHtml(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
  const plain = html.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, '¤');
  if (/:::|\*\*|%%%|^#+ /m.test(plain)) err('balise visible dans le rendu : ' + (plain.match(/.{0,30}(?::::|\*\*|%%%).{0,30}/) || [''])[0]);
  // Paragraphes courts : une formule compte pour un mot de 8 lettres
  for (const p of noCode(noSvg(s)).split(/\n/)) {
    if (p.trim().startsWith('|')) continue;
    const n = p.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, '¤¤¤¤¤¤¤¤').length;
    if (n > 480) err(`paragraphe de ${n} signes, à couper : « ${p.slice(0, 60)}… »`);
  }
  for (const svg of s.match(/<svg[\s\S]*?<\/svg>/g) || []) {
    if (!/role="img"/.test(svg) || !/aria-label="[^"]{20,}"/.test(svg)) err('figure sans role="img" ou sans aria-label descriptif');
    if (!/class="geo-svg-figure"/.test(svg)) err('figure sans class="geo-svg-figure"');
    if (/var\(--(?:primary|danger|success|warning)/.test(svg)) err('couleur de figure : utiliser --fig-bleu, --fig-rouge, --fig-vert, --fig-violet, --fig-orange');
    if (/<style|\son[a-z]+=/.test(svg)) err('figure avec <style> ou on…= (politique de sécurité)');
  }
}

const ids = new Set(win.MATHS_CHAPTERS.map((c) => c.id));
function common(id, c) {
  const err = (m) => errors.push(`${id} : ${m}`);
  text(id, 'intro', c.intro);
  if (c.intro && c.intro.length > 1100) err('intro trop longue');
  for (const p of c.prerequis || []) { if (p.id && !ids.has(p.id)) err(`prérequis inconnu ${p.id}`); if (!p.id && !p.pour) err('prérequis vide'); if (p.pour) text(id, 'prérequis', p.pour); }
  if (!c.recap || c.recap.length < 4 || c.recap.length > 9) err('recap : 4 à 9 lignes'); else c.recap.forEach((t, i) => text(id, `recap ${i + 1}`, t));
}
function course(id, c) {
  const err = (m) => errors.push(`${id} : ${m}`);
  common(id, c);
  const n = (k, min, max) => { const l = (c[k] || []).length; if (l < min || l > max) err(`${k} : ${l} (attendu ${min} à ${max})`); };
  n('objectives', 3, 9); n('traps', 3, 10);
  const cards = (c.flashcards || []).length, extra = ((win.MATHS_EXTRA_FLASHCARDS || {})[id] || []).length; // collège et lycée : cartes supplémentaires dans un autre fichier
  if (cards + extra < 6 || cards > 40) err(`flashcards : ${cards} dans le cours et ${extra} supplémentaires (6 au moins en tout)`);
  const libre = SPECIAL.has(id);
  n('keyPoints', libre ? 1 : 4, libre ? 30 : 12); n('methods', libre ? 0 : 3, 12);
  const kp = c.keyPoints || [], all = kp.map((k) => k.content).join('\n');
  kp.forEach((k, i) => { text(id, `partie ${i + 1}`, k.title); text(id, `partie ${i + 1}`, k.content); if (!new RegExp(`^${i + 1}\\. `).test(k.title)) err(`partie ${i + 1} : titre à commencer par « ${i + 1}. »`); });
  if (!libre) {
    const ex = kp.filter((k) => /^:::(?:exemple|contre-exemple|methode)/m.test(k.content)).length;
    if (ex < Math.ceil(kp.length * 0.6)) err(`${ex} parties sur ${kp.length} avec un exemple (60 % attendus)`);
    if ((all.match(/^:::question/gm) || []).length < 2) err('moins de 2 encadrés question');
  }
  for (const m of all.matchAll(/^:::question[ \t]*(.*)$/gm)) if (!m[1].trim()) err('encadré question sans question sur sa première ligne');
  (c.methods || []).forEach((m, i) => { if (!/^Méthode : /.test(m.title)) err(`méthode ${i + 1} : titre « Méthode : … »`); text(id, `méthode ${i + 1}`, m.title); text(id, `méthode ${i + 1}`, m.example); if (!m.steps || m.steps.length < 2) err(`méthode ${i + 1} : étapes`); (m.steps || []).forEach((s) => text(id, `méthode ${i + 1}`, s)); });
  (c.objectives || []).forEach((t) => text(id, 'objectif', t)); (c.traps || []).forEach((t) => text(id, 'piège', t));
  (c.flashcards || []).forEach((f) => { text(id, 'flashcard', f.q); text(id, 'flashcard', f.a); });
}
function lesson(id, l) {
  common(id, l);
  (l.plan || []).forEach((p, i) => { text(id, `plan ${i + 1}`, p.part); text(id, `plan ${i + 1}`, p.content); });
  if (l.keyTheorem) { text(id, 'théorème', l.keyTheorem.statement); text(id, 'démonstration', l.keyTheorem.proof); }
  for (const k of ['prerequisites', 'developments', 'juryTips']) (l[k] || []).forEach((t) => text(id, k, t));
}

const lessons = new Map((win.CAPES_LESSONS || []).map((l) => [l.id, l]));
const wanted = win.MATHS_CHAPTERS.map((c) => c.id).filter((id) => (ONLY.length ? ONLY.includes(id) : true));
let done = 0; const todo = [];
for (const id of wanted) {
  const l = lessons.get(id), c = l || (win.MATHS_COURSES || {})[id];
  if (!c) continue;
  if (!c.intro) { if (SUP.test(id)) todo.push(id); continue; }
  done++;
  (l ? lesson : course)(id, c);
}
if (args.includes('--list')) console.log('Sans intro :', todo.join(' '));
else if (todo.length) errors.push(`${todo.length} cours du supérieur sans intro : ${todo.join(' ')}`);

// QCM : jamais de rang dans un corrigé, un indice ou une explication
const RANG = /\b(?:l[ae]|les) (?:première|deuxième|seconde|troisième|quatrième|dernière|premier|second|deuxième|troisième|quatrième|dernier)(?:s)? (?:affirmation|proposition|réponse|option|choix|énoncé)|\b(?:réponse|proposition|option|choix|affirmation) (?:n[°o] ?)?(?:[A-D1-4])\b(?! ?[=+])/i;
// Même faute sans le mot « proposition » : « La troisième est fausse… », « La dernière fonction dépend de n »
const RANG2 = /(?:^|[.;:!?]\s+|\n|\bet )la (?:première|deuxième|troisième|quatrième|dernière)(?: et la (?:troisième|quatrième|dernière))?(?: (?:fonction|matrice|série|famille))? (?:est|sont|n'|ne |a |ont |contredit|converge|diverge|dépend|tourne|reproduit|inclut|affirme|correspond)[^.;\n]{0,40}/i;
let mcq = 0;
const seen = new Set();
for (const bank of ['MATHS_EXERCISES', 'CAPES_EXERCISES', 'PROOF_EXERCISES']) for (const [id, list] of Object.entries(win[bank] || {})) {
  if (ONLY.length && !ONLY.includes(id)) continue;
  for (const e of Array.isArray(list) ? list : []) {
    if (!e.options || !e.options.length || seen.has(e)) continue;
    seen.add(e); mcq++;
    if (/(?:^|\n)\s*(?:\*\*)?[A-D1-4][.)]/.test(e.statement)) continue; // propositions numérotées dans l'énoncé lui-même
    const t = [e.solution, e.hint1, e.hint2, ...(Array.isArray(e.explanations) ? e.explanations : [])].filter(Boolean).join(' \n ');
    const m = t.match(RANG) || t.match(RANG2);
    if (m) errors.push(`${e.id} : le corrigé cite un choix par son rang (« ${m[0]} »)`);
  }
}

if (errors.length) { console.log(errors.map((e) => '✗ ' + e).join('\n')); console.log(`\n${errors.length} anomalie(s) ; ${done} cours et ${mcq} QCM relus`); process.exit(1); }
console.log(`✔ ${done} cours du supérieur et ${mcq} QCM relus, aucune anomalie`);
