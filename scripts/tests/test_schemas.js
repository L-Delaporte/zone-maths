#!/usr/bin/env node
/**
 * Exercices à lire sur un schéma (js/schemas.js) — usage : node scripts/tests/test_schemas.js [N=120] [--only=1G2] [--samples]
 *
 * Chaque réponse est recalculée à partir de la description de la figure (aria-label) et de la question, sans rien lire du générateur.
 * Les nombres écrits dans la figure doivent figurer dans la description. KaTeX, indices et correcteur du site sont vérifiés aussi.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createSandbox } = require('./load_site');

const args = process.argv.slice(2);
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 120;
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const ROOT = path.resolve(__dirname, '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const nums = (s) => (s.match(/-?\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.'));
const grab = (s, re) => { const m = re.exec(s); return m ? (m[1] === undefined ? m[0] : m[1]) : null; };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const frac = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const virgule = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');

/** Sommets du cube : première lettre de base (A B C D), puis la face du dessus (E F G H) */
const sommet = (l) => { const i = 'ABCDEFGH'.indexOf(l), j = i % 4; return [j === 1 || j === 2 ? 1 : 0, j >= 2 ? 1 : 0, i >= 4 ? 1 : 0]; };

const effectifs = (d, q) => {
  const v = d.match(/: (\?|\d+)(?= [;.a-zé]|\.| ;)/g).map((x) => x.slice(2)).map((x) => (x === '?' ? null : +x));
  const [n, a, b, x, x2, y, y2] = v;
  if (/point d'interrogation/.test(q)) return String(a === null ? n - b : x === null ? a - x2 : b - y2);
  if (a + b !== n || x + x2 !== a || y + y2 !== b) return 'arbre incohérent';
  return frac(x, x + y);
};

const VERIFIERS = {
  '6G1': (d, q) => {
    if (/ON =/.test(d)) return String(+grab(d, /ON = (\d+)/) - +grab(d, /OA = (\d+)/));
    return /OM = /.test(d) ? String(2 * +grab(d, /OM = ([\d,]+)/).replace(',', '.')) : String(+grab(d, /AB = (\d+)/) / 2);
  },
  '6G4': (d) => (/Angle A/.test(d) ? String((180 - nums(d)[0]) / 2) : String(180 - 2 * nums(d)[0])),
  '5G5': (d, q) => {
    if (/Angle A/.test(d)) return String(/sommet \$C\$/.test(q) ? nums(d)[0] : 180 - nums(d)[0]);
    return String(/O[A-D] = /.test(d) ? 2 * nums(d)[0] : nums(d)[0] / 2);
  },
  '5D2': (d, q) => { const s = grab(d, /: ([GP ]+)\./).split(' '); return frac(s.filter((x) => x === (/de perdre/.test(q) ? 'P' : 'G')).length, s.length); },
  '4D2': (d, q) => {
    const v = {}; d.replace(/(rouge|bleu|vert) : (\d+)/g, (m, c, x) => { v[c] = +x; });
    if (v.vert === undefined) v.vert = 360 - v.rouge - v.bleu;
    return v.rouge + v.bleu + v.vert !== 360 ? 'somme différente de 360' : frac(v[grab(q, /d'obtenir (rouge|bleu|vert)/)], 360);
  },
  '5N3': (d, q) => { const [, a, b, , c, e] = nums(d); const s = /ajoutant/.test(q) ? 1 : -1; return frac(a * e + s * c * b, b * e); },
  '4N5': (d) => { const [k, a, S] = nums(d); return S ? String(S / k - a) : { poly: (x) => k * x + k * a }; },
  N2: (d, q) => {
    const [, u, a, v, b] = /côtés (\d*)x \+ (\d+) et (\d*)x \+ (\d+)/.exec(d).map((x, i) => (i ? Number(x || 1) : x));
    if (/point d'interrogation/.test(q)) {
      const i = grab(d, /Aires : ([^.]*)\./).split(' ; ').indexOf('?');
      return i === 3 ? String(a * b) : { poly: (x) => (i === 1 ? a * x : b * x) };
    }
    return { poly: (x) => (u * x + a) * (v * x + b) };
  },
  '1G2': (d) => { const p = (n) => new RegExp(`${n}\\((-?\\d+) ; (-?\\d+)\\)`).exec(d).slice(1).map(Number); const [a, b, c] = ['A', 'B', 'C'].map(p); return String((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])); },
  '1G3': (d) => { const [c, b, t] = nums(d); const x = b * Math.cos(t * Math.PI / 180) - c, y = b * Math.sin(t * Math.PI / 180); return String(Math.round(x * x + y * y)); },
  TG1: (d, q) => {
    const e = grab(d, /\[(\w\w)\]/), m = sommet(e[0]).map((v, i) => (v + sommet(e[1])[i]) / 2), o = grab(q, /overrightarrow\{(\w)I\}/);
    const w = o ? m.map((v, i) => v - sommet(o)[i]) : m;
    return `(${w.map((v) => frac(2 * v, 2)).join(';')})`;
  },
  TG2: (d) => {
    const a = nums(d)[0], [, u, v] = /Vecteurs (\w\w) et (\w\w)/.exec(d), w = ([p, q]) => sommet(q).map((x, i) => a * (x - sommet(p)[i]));
    return String(w(u).reduce((s, x, i) => s + x * w(v)[i], 0) + 0);
  },
  TX2: (d, q) => { const [x, y] = nums(d); return /\|z\|/.test(q) ? String(Math.hypot(x, y)) : String((/imaginaire/.test(q) ? x : -y) + 0); },
  '1S2': (d, q) => {
    const L = [...d.matchAll(/P\(X = (-?\d+)\) = (0,\d+)/g)].map((m) => [+m[1], +m[2].replace(',', '.')]);
    if (Math.abs(L.reduce((s, l) => s + l[1], 0) - 1) > 1e-9) return 'la somme des probabilités ne vaut pas 1';
    const t = grab(q, /geqslant (-?\d+)/);
    return virgule(t !== null ? L.filter((l) => l[0] >= +t).reduce((s, l) => s + l[1], 0) : L.reduce((s, l) => s + l[0] * l[1], 0));
  },
  '2S2': effectifs, '1S1': effectifs, '1TC3': effectifs, '1T7': effectifs
};

const sandbox = createSandbox();
[...[...read('index.html').matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]+)/g)].map((m) => m[1]), 'js/generatorsCore.js', 'js/adaptiveEngine.js', 'js/schemas.js']
  .forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
const G = sandbox.window.MathsGenerators, ENGINE = sandbox.window.MathsAdaptiveEngine;
const known = new Set(sandbox.window.MATHS_CHAPTERS.map((c) => c.id));
const kCtx = {};
vm.runInNewContext(read('vendor/katex/katex.min.js'), kCtx);

const errors = new Map();
const err = (id, msg, q) => { const k = `${id} · ${msg.replace(/-?\d+/g, '#')}`; if (!errors.has(k)) errors.set(k, { n: 0, msg: `${id} · ${msg}`, q }); errors.get(k).n++; };
const ids = Object.keys(G).filter((k) => /^schema_/.test(k)).map((k) => k.slice(7)).filter((id) => !ONLY.length || ONLY.includes(id));
let total = 0;
for (const id of ids) {
  if (!known.has(id)) err(id, 'chapitre inconnu');
  if (!VERIFIERS[id]) { err(id, 'aucun vérificateur'); continue; }
  const seen = new Set();
  for (let i = 0; i < N * 4; i++) {
    const tier = 1 + (i % 4);
    let q;
    try { q = G._polishQuestion(G['schema_' + id](tier)); } catch (e) { err(id, `exception au palier ${tier} : ${e.message}`); continue; }
    if (!q) { if (tier === 2) err(id, 'rien au palier 2'); continue; }
    total++;
    seen.add(q.statement);
    const svg = grab(q.statement, /<svg[\s\S]*?<\/svg>/), label = svg && grab(svg, /aria-label="([^"]*)"/), text = q.statement.replace(/<svg[\s\S]*?<\/svg>/, '');
    if (!label) { err(id, 'figure sans description', q); continue; }
    if (args.includes('--samples') && i < 4) console.log(`\n### ${id} palier ${tier} — ${q.title}\n[${label}]\n${text.trim()}\n→ ${q.answer}\n${q.solution}`);
    const all = [q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution, q.answer];
    if (all.some((t) => typeof t !== 'string' || !t || /undefined|NaN|\bnull\b|\[object|Infinity/.test(t))) err(id, 'texte manquant ou « undefined »', q);
    if (/\n\s*\n/.test(svg)) err(id, 'ligne vide dans la figure', q);
    [text, q.hint1, q.hint2, q.solution].join('\n').replace(/\$([^$]+)\$/g, (m, tex) => { try { kCtx.katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }); } catch (e) { err(id, `KaTeX : ${tex}`, q); } return ''; });
    // Étiquettes numériques de la figure : toutes dans la description (graduations 0 et 1 des repères mises à part)
    const inLabel = new Set(nums(label).map(Math.abs));
    [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].forEach((m) => nums(m[1]).forEach((x) => { if (!inLabel.has(Math.abs(x)) && !(id === '1S2' && x <= 0.5) && !(/quadrillé/.test(label) && x <= 1)) err(id, `étiquette « ${m[1]} » absente de la description`, q); }));
    let want;
    try { want = VERIFIERS[id](label, text); } catch (e) { err(id, `vérificateur : ${e.message}`, q); continue; }
    if (want.poly) {
      const f = (x) => { const s = q.answer.replace(/(\d*)x(?:²|\^2)/g, (m, a) => `+${(a || 1) * x * x}`).replace(/(\d+)x/g, (m, a) => `+${a * x}`).replace(/\s/g, ''); return s.split(/(?=[+-])/).reduce((a, t) => a + Number(t.replace(/\++/, '')), 0); };
      if ([1, 2, 5].some((x) => f(x) !== want.poly(x))) err(id, `réponse ${q.answer} contredite par la figure`, q);
    } else if (want !== q.answer) err(id, `réponse ${q.answer}, recalcul ${want}`, q);
    const r = ENGINE.validateAnswer(q.answer, Object.assign({ chapterId: id, tier }, q));
    if (!(r === true || (r && (r.isCorrect || r.correct)))) err(id, `réponse attendue refusée : ${q.answer}`, q);
  }
  if (seen.size < 12) err(id, `peu de variété : ${seen.size} énoncés`);
}
console.log(`Schémas : ${ids.length} chapitres, ${total} questions recalculées d'après la description des figures.`);
if (errors.size) {
  [...errors.values()].forEach((e) => console.log(`✗ ${e.msg} (${e.n} fois)${e.q ? `\n    ${e.q.statement.replace(/<svg[\s\S]*aria-label="([^"]*)"[\s\S]*<\/svg>/, '[$1]').replace(/\n+/g, ' | ').slice(0, 400)}` : ''}`));
  process.exit(1);
}
console.log('✓ Tout est cohérent.');
