#!/usr/bin/env node
/**
 * Points du programme de collège (js/complementsCollege.js) — usage : node scripts/tests/test_complements_college.js [N=80] [--samples] [--only=5N1]
 *
 * Chaque réponse est recalculée à partir du seul énoncé (recherche exhaustive, exécution du script, lecture du motif), sans rien lire
 * du générateur. Sont vérifiés aussi : KaTeX, égalités numériques des corrigés, corrigé affiché, variété et correcteur du site.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createSandbox } = require('./load_site');

const ROOT = path.resolve(__dirname, '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const args = process.argv.slice(2);
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 80;
const SAMPLES = args.includes('--samples');
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7);
const FICHIER = 'js/complementsCollege.js';

/** Nombres de l'énoncé, dans l'ordre, sans la figure ni les consignes de saisie */
const nums = (s) => (s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/\n\*[^*\n]+\*$/g, '').replace(/\\,/g, '').replace(/\{,\}/g, '.').match(/\d+(?:\.\d+)?/g) || []).map(Number);
const virgule = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');
const range = (a, b) => Array.from({ length: b - a + 1 }, (x, i) => a + i);
const seul = (l) => { if (l.length !== 1) throw new Error(`${l.length} solutions : ${l.slice(0, 5)}`); return l[0]; };
/** Sortie du script « dire (…) » pour une entrée */
const sortie = (s, x, change) => { let e = /dire \((.*)\)$/m.exec(s)[1].replace(/réponse/g, String(x)); if (change) e = change(e); return Function(`return (${e})`)(); };
/** Motif : effectifs des trois premières étapes, d'après l'aria-label puis comptés dans le dessin */
const motif = (s) => {
  const t = [1, 2, 3].map((k) => +new RegExp(`[Éé]tape ${k} : (\\d+) carrés`).exec(s)[1]);
  if ((s.match(/<rect/g) || []).length !== t[0] + t[1] + t[2]) throw new Error('le dessin ne correspond pas à sa description');
  if (t[2] - t[1] !== t[1] - t[0]) throw new Error('motif irrégulier');
  return (n) => t[0] + (n - 1) * (t[1] - t[0]);
};

const V = {
  'Reste d\'une division euclidienne': (s) => { const [a, b] = nums(s); return a % b; },
  'Critère de divisibilité par 3 ou par 9': (s) => { const [d, ...l] = nums(s); return seul(l.filter((n) => n % d === 0)); },
  'Division euclidienne en situation': (s) => { const [a, b] = nums(s); return Math.ceil(a / b); },
  'Chiffre manquant et divisibilité': (s) => { const [, x, z, d] = /\$(\d)\\,\\square\\,(\d)\$.*divisible par \$(\d)\$/.exec(s).map(Number); return range(0, 9).find((c) => (100 * x + 10 * c + z) % d === 0); },
  'Retrouver le dividende': (s) => { const [b, q, r] = nums(s); return seul(range(0, 2000).filter((n) => n % b === r && Math.floor(n / b) === q)); },
  'Compter les diviseurs': (s) => { const [n] = nums(s); return range(1, n).filter((d) => n % d === 0).length; },
  'Défi : même reste dans deux divisions': (s) => { const [lo, hi, r, a, b] = nums(s); return seul(range(lo + 1, hi - 1).filter((n) => n % a === r && n % b === r)); },
  'Défi : compter des multiples': (s) => { const [b, lo, hi] = nums(s); return range(lo, hi).filter((n) => n % b === 0).length; },
  'Fréquence dans une expérience répétée': (s) => { const [t, n] = nums(s); return n / t; },
  'Compléter un tableau d\'effectifs': (s) => { const [t, a, b] = nums(s); const l = /Effectif \| (.*) \|/.exec(s)[1].split(' | '), c = /Couleur \| (.*) \|/.exec(s)[1].split(' | '); if (c[l.indexOf('?')] !== /fréquence de la couleur « (\S+) »/.exec(s)[1]) throw new Error('mauvaise couleur'); return (t - a - b) / t; },
  'Prévoir un effectif à partir d\'une probabilité': (s) => { const l = nums(s); return l.length === 3 ? l[1] / l[0] * l[2] : NaN; },
  'Défi : estimer le contenu d\'une urne': (s) => { const [t, n, o] = nums(s); return range(0, t).reduce((m, k) => (Math.abs(k / t - o / n) < Math.abs(m / t - o / n) ? k : m), 0); },
  'Sortie d\'un programme': (s) => sortie(s, nums(s).pop()),
  'Retrouver l\'entrée d\'un programme': (s) => { const but = nums(s).pop(); return seul(range(0, 100).filter((x) => sortie(s, x) === but)); },
  'Modifier un paramètre : l\'angle': (s) => 360 / /répétitions par \$(\d+)\$/.exec(s)[1],
  'Modifier un paramètre : la longueur': (s) => +/périmètre soit de \$(\d+)\$/.exec(s)[1] / +/répéter \((\d+)\)/.exec(s)[1],
  'Défi : régler un programme': (s) => { const [, e, but, m] = /l'entrée \$(\d+)\$ donne la sortie \$(\d+)\$, .* le nombre \$(\d+)\$/.exec(s).map(Number); return seul(range(0, 50).filter((k) => sortie(s, e, (x) => x.replace(`* ${m})`, `* ${k})`)) === but)); },
  'Hauteur d\'un triangle isocèle': (s) => nums(s)[0] / 2,
  'Bissectrice d\'un triangle isocèle': (s) => (180 - nums(s)[0]) / 2,
  'Droites remarquables d\'un triangle équilatéral': (s) => 2.5 * nums(s)[0],
  'Médiane ou hauteur : reconnaître un triangle isocèle': (s) => 180 - 2 * nums(s)[0],
  'Motif évolutif : une étape plus loin': (s) => motif(s)(nums(s).pop()),
  'Motif évolutif : écrire une formule': (s) => { const f = motif(s); return { f }; },
  'Défi : retrouver l\'étape d\'un motif': (s) => { const f = motif(s), but = nums(s).pop(); return seul(range(1, 100).filter((n) => f(n) === but)); },
  'Successeur, prédécesseur, double': (s) => {
    const q = /réduite : (.*)\.$/m.exec(s)[1], K = { double: 2, triple: 3, quadruple: 4 };
    const eva = (t, n) => {
      let m;
      if ((m = /^la somme de \$n\$, de son successeur et de \$(\d)\$$/.exec(t))) return n + n + 1 + +m[1];
      if ((m = /^la somme de \$n\$ et de son (successeur|prédécesseur)$/.exec(t))) return n + (m[1] === 'successeur' ? n + 1 : n - 1);
      if ((m = /^le (successeur|prédécesseur) (.+)$/.exec(t))) return eva(m[2].replace(/^du /, 'le '), n) + (m[1] === 'successeur' ? 1 : -1);
      if ((m = /^le (double|triple|quadruple) (.+)$/.exec(t))) return K[m[1]] * eva(m[2].replace(/^du /, 'le '), n);
      if (/^de \$n\$$/.test(t)) return n;
      throw new Error('phrase non lue : ' + t);
    };
    return { f: (n) => eva(q, n) };
  },
  'Lire un relevé sur l\'environnement': (s) => { const l = nums(/Valeur.*/.exec(s)[0]); return Math.max(...l) - Math.min(...l); },
  'Compléter un relevé sur l\'environnement': (s) => { const l = nums(/Valeur.*/.exec(s)[0]); if (l.length !== 3) throw new Error('trois valeurs attendues'); return nums(s).pop() - l[0] - l[1] - l[2]; },
  'Exploiter un relevé sur l\'environnement': (s) => { const [, k, a, b] = nums(s); return k * (a - b); },
  'Suite de nombres au tableur': (s) => { let x = +/contient \$(\d+)\$/.exec(s)[1]; const r = +/=A1\+(\d+)/.exec(s)[1], n = +/cellule \*\*A(\d+)\*\* \?/.exec(s)[1]; for (let i = 1; i < n; i++) x += r; return x; },
  'Retrouver la règle d\'une suite au tableur': (s) => { const l = [...s.matchAll(/A\d : \$(\d+)\$/g)].map((m) => +m[1]); return l[3] * l[3] / l[2]; },
  'Convertir une vitesse en km/h': (s) => nums(s)[0] * 3600 / 1000,
  'Convertir une vitesse en m/s': (s) => nums(s)[0] * 1000 / 3600,
  'Distance, durée et vitesse': (s) => { const [v, t] = nums(s); return v * t / 60; },
  'Débit d\'un robinet': (s) => { const [q, h] = nums(s); return q * h * 60 / 1000; },
  'Défi : vitesse moyenne d\'un aller-retour': (s) => { const [d, v, w] = nums(s); return 2 * d / (d / v + d / w); },
  'Masse volumique : calculer une masse': (s) => { const [v, r] = nums(s); return v * r; },
  'Masse volumique : retrouver un volume': (s) => { const [m, r] = nums(s); return m / r; },
  'Masse d\'une boule': (s) => { const [r, d] = nums(s); return Math.round(4 * Math.PI * r * r * r / 3 * d); },
  'Défi : masses de deux boules du même matériau': (s) => { const [m, k] = nums(s); return m * k * k * k; }
};

const valeur = (x) => {
  const js = x.replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\^\\circ/g, '').replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/(\d+)\^(\d)/g, '($1**$2)');
  if (!/\d/.test(js) || !/^[\d\s.+\-*/()]+$/.test(js)) return null;
  try { return Function(`return ${js}`)(); } catch (e) { return null; }
};

const kCtx = { console };
kCtx.window = kCtx; kCtx.self = kCtx;
vm.runInNewContext(read('vendor/katex/katex.min.js'), kCtx);
const page = read('index.html');
const bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const core = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((x) => x[1]).concat('js/geometryFigures.js', 'js/scratchRenderer.js', 'js/generatorsCore.js', 'js/adaptiveEngine.js');
const errors = [], titres = new Set();
let total = 0, egalites = 0, chapitres = 0;
const err = (id, msg) => { if (errors.length < 30 && !errors.some((e) => e.slice(0, 60) === `${id} : ${msg}`.slice(0, 60))) errors.push(`${id} : ${msg}`); };

for (const level of ['6eme', '5eme', '3eme']) {
  const files = bundles[level].map((u) => u.split('?')[0]);
  if (!files.includes(FICHIER)) err(level, 'fichier non déclaré dans level-bundles');
  const w = createSandbox();
  w.console = { log() {}, warn() {}, info() {}, error() {} };
  for (const f of [...core, ...files]) vm.runInContext(read(f), w, { filename: f });
  const G = w.MathsGenerators, E = w.MathsAdaptiveEngine;
  for (const c of w.MATHS_CHAPTERS.filter((x) => (x.level || '3eme') === level)) {
    const id = c.id, gen = G['complement_' + id];
    if (typeof gen !== 'function' || (ONLY && ONLY !== id)) continue;
    chapitres++;
    for (let tier = 1; tier <= 4; tier++) {
      const textes = new Set(), montres = new Set();
      for (let i = 0; i < N; i++) {
        const brut = gen.call(G, tier);
        if (!brut) break;
        const q = G._polishQuestion(brut);
        total++; textes.add(q.statement); titres.add(q.title);
        if (SAMPLES && !montres.has(q.title)) { montres.add(q.title); console.log(`\n### ${id} P${tier} — ${q.title}\n${q.statement.replace(/<svg[\s\S]*?<\/svg>/g, (s) => '[' + /aria-label="([^"]*)"/.exec(s)[1] + ']').trim()}\n→ ${q.answer}\n1) ${q.hint1}\n2) ${q.hint2}\n${q.solution}`); }
        const texte = [q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), q.hint1, q.hint2, q.solution].join('\n');
        const mauvais = /.{0,20}(?:undefined|NaN|null\b|Infinity|[+-] -).{0,10}/.exec(texte);
        if (mauvais) err(id, 'texte mal formé : ' + mauvais[0]);
        if (texte.split('$').length % 2 === 0) err(id, 'dollars impairs : ' + q.title);
        const affiche = E.formatSolutionWithInitialExpr(q.statement, q.solution);
        for (const f of (texte + '\n' + affiche).matchAll(/\$\$?([^$]+)\$\$?/g)) {
          try { kCtx.katex.renderToString(f[1], { throwOnError: true, strict: false }); } catch (e) { err(id, 'KaTeX : ' + f[1]); }
          const vals = f[1].split('=').map((x) => valeur(x.trim()));
          for (let k = 1; k < vals.length; k++) if (vals[k] !== null && vals[k - 1] !== null) { egalites++; if (Math.abs(vals[k] - vals[k - 1]) > 1e-9) err(id, 'égalité fausse : ' + f[1]); }
        }
        if (q.hint1 === q.hint2) err(id, 'indices identiques : ' + q.title);
        try {
          if (!V[q.title]) throw new Error('aucun vérificateur : ' + q.title);
          const v = V[q.title](q.statement);
          if (v && v.f) {
            const expr = (n) => Function('n', `return ${q.answer.replace(/(\d)n/, '$1*n')}`)(n);
            for (const n of [1, 2, 5, 11]) if (v.f(n) !== expr(n)) err(id, `formule ${q.answer} fausse pour n = ${n} : ${q.title}`);
          } else if (virgule(v) !== q.answer) err(id, `${q.title} : réponse ${q.answer}, recalcul ${virgule(v)} : ${q.statement.slice(-260)}`);
        } catch (e) { err(id, `${q.title} : ${e.message}`); }
        const r = E.validateAnswer(q.answer, Object.assign({ chapterId: id, tier }, q));
        if (!(r === true || (r && (r.isCorrect || r.correct)))) err(id, `réponse attendue refusée : ${q.answer} (${q.title})`);
      }
      if (textes.size && textes.size < 12) err(id, `palier ${tier} : ${textes.size} énoncés différents`);
    }
  }
}
if (!ONLY) for (const t of Object.keys(V)) if (!titres.has(t)) err('—', `titre jamais tiré : ${t}`);
console.log(`Compléments collège : ${chapitres} chapitres, ${titres.size} familles, ${total} questions recalculées, ${egalites} égalités vérifiées.`);
if (errors.length) { console.log(errors.map((e) => '✖ ' + e).join('\n')); process.exit(1); }
console.log('✓ Tout est cohérent.');
