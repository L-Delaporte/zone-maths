#!/usr/bin/env node
/**
 * Option maths complémentaires, chapitres TC1 et TC2 (js/data/data_complementaires.js, js/complementairesGenerators.js)
 * Usage : node scripts/tests/test_complementaires.js [N=400] [--only="titre"] [--samples] [--chaines]
 *
 * Chaque réponse est recalculée à partir de l'énoncé seul, par une autre voie que le générateur : intégration numérique,
 * sommes de séries, dénombrement, équations résolues par dichotomie, moindres carrés par les équations normales, etc.
 * Toutes les égalités numériques écrites dans les corrigés, le cours, les fiches et les DS sont réévaluées aussi.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { courseFiles, createSandbox, ROOT } = require('./load_site');
const { hintIssues, hintTemplate } = require('./hint_checks');

const args = process.argv.slice(2);
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || (args.includes('--quick') ? 150 : 400);
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7);
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// --- Chargement : fichiers donnés explicitement, qu'ils soient déclarés ou non dans index.html ----------------------
const sandbox = createSandbox();
[...[...read('index.html').matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]+)/g)].map((m) => m[1]), 'js/generatorsCore.js', 'js/adaptiveEngine.js', 'js/data/data_complementaires.js', 'js/complementairesGenerators.js', 'js/atelier.js',
  ...courseFiles((c) => /^TC\d/.test(c.id)).filter((f) => f.startsWith('js/data/'))]
  .forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
const win = sandbox.window, G = win.MathsGenerators, ENGINE = win.MathsAdaptiveEngine, IDS = ['TC1', 'TC2'];
const kCtx = {};
vm.runInNewContext(read('vendor/katex/katex.min.js'), kCtx);

const errors = new Map();
const err = (id, msg, detail) => { const k = `${id} · ${msg.replace(/-?\d+(?:[.,]\d+)?/g, '#')}`; if (!errors.has(k)) errors.set(k, { n: 0, msg: `${id} · ${msg}`, detail }); errors.get(k).n++; };

// --- Petit évaluateur d'expressions LaTeX (sans eval) : nombres, fractions, puissances, racines, ln, exp, une variable --
/** Valeur de l'expression, ou lève une erreur si elle contient autre chose. vars : { x: 2 } */
function valeur(tex, vars = {}) {
  let s = tex.replace(/\{,\}/g, '.').replace(/\\,(?=\d{3})/g, '').replace(/\\,|\\;|\\displaystyle|\\left|\\right|\\big[lr]?|\\Big/g, ' ').replace(/\\%/g, '%').replace(/\\d?frac/g, '\\frac').trim(), i = 0;
  const sp = () => { while (s[i] === ' ' || s[i] === '\n') i++; };
  const fail = () => { throw new Error('illisible'); };
  const at = (w) => { sp(); return s.startsWith(w, i); };
  const eat = (w) => (at(w) ? ((i += w.length), true) : false);
  const need = (w) => { if (!eat(w)) fail(); };
  const group = () => { sp(); if (eat('{')) { const v = sum(); need('}'); return v; } const c = s[i]; if (/\d/.test(c)) { i++; return +c; } if (c in vars) { i++; return vars[c]; } return fail(); };
  const sum = () => { let v = eat('-') ? -prod() : (eat('+'), prod()); for (;;) { if (eat('+')) v += prod(); else if (eat('-')) v -= prod(); else return v; } };
  const starts = () => { sp(); return i < s.length && (/[\d(e\[]/.test(s[i]) || s[i] in vars || ['\\frac', '\\sqrt', '\\ln'].some((w) => s.startsWith(w, i))); };
  const prod = () => { let v = power(); for (;;) { if (eat('\\times')) v *= eat('-') ? -power() : power(); else if (eat('/')) v /= power(); else if (starts()) v *= power(); else return v; } };
  const power = () => { const b = atom(); return eat('^') ? Math.pow(b, group()) : b; };
  const atom = () => {
    sp();
    const m = /^\d+(?:\.\d+)?/.exec(s.slice(i));
    if (m) { i += m[0].length; return +m[0]; }
    if (eat('(')) { const v = sum(); need(')'); return v; }
    if (eat('\\frac')) { need('{'); const a = sum(); need('}'); need('{'); const b = sum(); need('}'); return a / b; }
    if (eat('\\sqrt')) { need('{'); const a = sum(); need('}'); return Math.sqrt(a); }
    if (eat('\\ln')) return Math.log(at('(') ? atom() : power());
    if (eat('e')) return Math.E;
    if (s[i] in vars) return vars[s[i++]];
    return fail();
  };
  const v = sum(); sp();
  if (i < s.length) fail();
  return v;
}

/** Réévalue les égalités « A = B ≈ C » dont les membres sont purement numériques ; renvoie le nombre de paires contrôlées */
let chaines = 0;
function verifierEgalites(id, texte) {
  const src = String(texte).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/```[\s\S]*?```/g, ' ').replace(/<pre[\s\S]*?<\/pre>/g, ' ');
  for (const m of src.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)) {
    // Une fonction ou une variable à gauche ne gêne pas : seuls deux membres voisins évaluables sont comparés
    const parts = (m[1] || m[2]).split(/(\\iff|=|\\approx|\\le(?![a-z])|\\ge(?![a-z])|<|>|\\ne(?![a-z]))/);
    for (let k = 1; k < parts.length - 1; k += 2) {
      if (parts[k] !== '=' && parts[k] !== '\\approx') { if (parts[k] === '\\iff') continue; }
      let a, b;
      const nettoyer = (t) => t.replace(/[.;, ]+$/, '');
      try { a = valeur(nettoyer(parts[k - 1])); b = valeur(nettoyer(parts[k + 1])); } catch (e) { continue; }
      if (parts[k] === '\\iff' || !Number.isFinite(a) || !Number.isFinite(b)) continue;
      chaines++;
      const dec = (/\{,\}(\d+)\s*$/.exec(nettoyer(parts[k + 1])) || ['', ''])[1].length;
      const ok = parts[k] === '=' ? Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)) : parts[k] === '\\approx' ? Math.abs(a - b) <= 0.5 * Math.pow(10, -dec) + 1e-9 && Math.abs(a - b) > 1e-12
        : parts[k] === '\\le' ? a <= b + 1e-12 : parts[k] === '\\ge' ? a >= b - 1e-12 : parts[k] === '<' ? a < b : parts[k] === '>' ? a > b : a !== b;
      if (args.includes('--chaines')) console.log(`${id} : ${parts[k - 1].trim()} ${parts[k]} ${parts[k + 1].trim()}`);
      if (!ok) err(id, `égalité fausse : ${parts[k - 1].trim()} ${parts[k]} ${parts[k + 1].trim()}`, `${a} et ${b}`);
    }
  }
}
function verifierKatex(id, texte) {
  const t = String(texte).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/```[\s\S]*?```/g, ' ');
  if ((t.replace(/\$\$/g, '').match(/\$/g) || []).length % 2) err(id, 'nombre impair de « $ »', t.slice(0, 200));
  for (const m of t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)) {
    const tex = m[1] || m[2];
    try { kCtx.katex.renderToString(tex, { throwOnError: true, strict: (c) => (c === 'unknownSymbol' ? 'error' : 'ignore') }); } catch (e) { err(id, `KaTeX : ${tex}`, e.message); }
    if (/\d\.\d/.test(tex)) err(id, `point décimal : ${tex}`);
    if (/(^|[^{\d])\d+,\d/.test(tex)) err(id, `virgule sans accolades : ${tex}`);
    if (/\+ -|- -|(^|[^\d}])1x(?![a-z])/.test(tex)) err(id, `écriture maladroite : ${tex}`);
  }
}
function verifierFigures(id, texte) {
  for (const [svg] of String(texte).matchAll(/<svg[\s\S]*?<\/svg>/g)) {
    if (!/role="img"/.test(svg) || !/aria-label="[^"]{20,}"/.test(svg)) err(id, 'figure sans description');
    if (/\sid=|\son\w+=|\n\s*\n|NaN|undefined/.test(svg)) err(id, 'figure : identifiant, gestionnaire, ligne vide ou valeur manquante');
  }
}

// --- Outils de recalcul ---------------------------------------------------------------------------------------------
/** Énoncé lisible : sans figure, virgules décimales en points, sans dollars ni espaces fines */
const clair = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/\\dfrac/g, '\\frac').replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/\\%/g, '%').replace(/\$/g, '').replace(/\*\*/g, '');
const label = (s) => (/aria-label="([^"]*)"/.exec(s) || ['', ''])[1];
const prendre = (s, re) => { const m = re.exec(s); if (!m) throw new Error(`énoncé non reconnu (${re})`); return m.slice(1); };
const nombres = (s, re) => prendre(s, re).map((v) => { const x = +v; if (!Number.isFinite(x)) throw new Error('nombre illisible'); return x; });
const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const dicho = (f, a, b) => { const sa = Math.sign(f(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === sa) a = m; else b = m; } return (a + b) / 2; };
const PROBA = /probabilité (\\frac\{\d+\}\{\d+\}|0\.\d+)/;
const probaSucces = (s) => valeur(prendre(s, PROBA)[0]);
/** Loi du premier succès, construite essai par essai : { exact(k), dans(k) } */
const premierSucces = (p) => ({
  exact: (k) => { let encore = 1, r = 0; for (let i = 1; i <= k; i++) { r = encore * p; encore -= r; } return r; },
  depasse: (k) => { let encore = 1; for (let i = 1; i <= k; i++) encore -= encore * p; return encore; }
});
/** Loi exponentielle : probabilité obtenue en intégrant la densité */
const aireExpo = (l, a, b) => simpson((x) => l * Math.exp(-l * x), a, b);
const parametre = (s) => nombres(s, /lambda = (\d+(?:\.\d+)?)/)[0];
/** Proportion de points d'une grille fine de [a ; b] vérifiant une condition (loi uniforme) */
const part = (a, b, cond) => { const n = (b - a) * 60; let c = 0; for (let i = 0; i < n; i++) if (cond(a + (i + 0.5) / 60)) c++; return c / n; };
const crochet = (s) => nombres(s, /\[(\d+) ; (\d+)\]/);
const densite = (s) => { const [a] = nombres(s, /définie sur \[0 ; (\d+)\]/), [f] = prendre(s, /par f\(x\) = (.+?)\. /); return { a, f: (x) => valeur(f, { x }) }; };
/** Tableau à deux lignes : [xs, ys] */
const tableau = (s) => {
  const L = s.split('\n').filter((l) => /^\| (?!:)/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => +c.replace(/[%\s]/g, '')));
  if (L.length !== 2 || L[0].length !== L[1].length || L.flat().some((v) => !Number.isFinite(v))) throw new Error('tableau illisible');
  return L;
};
/** Droite des moindres carrés par les équations normales (sommes brutes), avec r et la somme des carrés */
const moindres = ([x, y]) => {
  const S = (f) => x.reduce((s, v, i) => s + f(v, y[i]), 0), n = x.length, sx = S((u) => u), sy = S((u, v) => v), sxx = S((u) => u * u), sxy = S((u, v) => u * v), syy = S((u, v) => v * v), D = n * sxx - sx * sx;
  const a = (n * sxy - sx * sy) / D, b = (sy * sxx - sx * sxy) / D;
  return { a, b, r: (n * sxy - sx * sy) / Math.sqrt(D * (n * syy - sy * sy)), S: S((u, v) => (v - a * u - b) ** 2) };
};
const droite = (s, y, v) => { const [e] = prendre(s, new RegExp(`${y} = ((?:-?\\d+(?:\\.\\d+)?|-)?${v}(?: [+-] \\d+(?:\\.\\d+)?)?)(?![\\d.]*[a-z(^])`)); return (x) => valeur(e, { [v]: x }); };
const lorenz = (s) => { const [e] = prendre(s, /L\(x\) = (.+?) sur \[0 ; 1\]/); return (x) => valeur(e, { x }); };

const V1 = {
  'Loi uniforme discrète : calculer une probabilité': (s) => {
    const [n] = nombres(s, /numérotés de 1 à (\d+)/), m = /multiple de (\d+)/.exec(s), i = /P\(X \\(ge|le) (\d+)\)/.exec(s);
    let c = 0; for (let k = 1; k <= n; k++) if (m ? k % +m[1] === 0 : i[1] === 'ge' ? k >= +i[2] : k <= +i[2]) c++;
    return c / n;
  },
  'Espérance d\'une loi uniforme discrète': (s) => { const [n] = nombres(s, /de 1 à (\d+)/); let t = 0; for (let k = 1; k <= n; k++) t += k; return t / n; },
  'Loi uniforme sur un intervalle : calculer une probabilité': (s) => {
    const [a, b] = crochet(s), i = /P\((?:(\d+) \\le )?X \\(ge|le) (\d+)\)/.exec(s);
    return part(a, b, (x) => (i[2] === 'ge' ? x >= +i[3] : x <= +i[3]) && (!i[1] || x >= +i[1]));
  },
  'Densité constante : une probabilité sur une figure': (s, l) => { const [a, b] = nombres(l, /entre x = (\d+) et x = (\d+)\. L'aire/), [c, e] = nombres(l, /segment entre x = (\d+) et x = (\d+) est/); if (`${crochet(s)}` !== `${[a, b]}`) return NaN; return part(a, b, (x) => x >= c && x <= e); },
  'Espérance d\'une loi uniforme sur un intervalle': (s) => { const [a, b] = crochet(s); return simpson((x) => x / (b - a), a, b); },
  'Espérance d\'une loi exponentielle': (s) => { const l = parametre(s); return simpson((x) => x * l * Math.exp(-l * x), 0, 50 / l, 20000); },
  'Paramètre d\'une loi exponentielle': (s) => { const [E] = nombres(s, /cette durée vaut (\d+(?:\.\d+)?) /); return dicho((l) => simpson((x) => x * l * Math.exp(-l * x), 0, 50 / l) - E, 1e-4, 10); },
  'Loi géométrique : rang du premier succès': (s) => premierSucces(probaSucces(s)).exact(nombres(s, /P\(X = (\d+)\)/)[0]),
  'Espérance d\'une loi géométrique': (s) => { const p = probaSucces(s); let e = 0, q = 1; for (let k = 1; k < 6000; k++) { e += k * p * q; q *= 1 - p; } return e; },
  'Loi géométrique : aucun succès avant un rang donné': (s) => premierSucces(probaSucces(s)).depasse(nombres(s, /P\(X > (\d+)\)/)[0]),
  'Loi géométrique : réussir avant un rang donné': (s) => { const g = premierSucces(probaSucces(s)), [k] = nombres(s, /numéro (\d+)/); let t = 0; for (let i = 1; i <= k; i++) t += g.exact(i); return t; },
  'Loi exponentielle : dépasser une durée': (s) => 1 - aireExpo(parametre(s), 0, nombres(s, /P\(T > (\d+)\)/)[0]),
  'Loi exponentielle : durée entre deux valeurs': (s) => aireExpo(parametre(s), ...nombres(s, /P\((\d+) \\le T \\le (\d+)\)/)),
  'Trouver la constante d\'une densité': (s) => { const [a] = nombres(s, /définie sur \[0 ; (\d+)\]/), [f] = prendre(s, /par f\(x\) = (.+?)\. /); return 1 / simpson((x) => valeur(f, { x, k: 1 }), 0, a, 200); },
  'Aire sous une densité en triangle': (s, l) => { const [a, h] = prendre(l, /et \((\d+) ; ([\d/]+)\)/), H = valeur(h), [c, e] = nombres(l, /entre x = (\d+) et x = (\d+) est/), f = (x) => H * x / +a; return Math.abs(simpson(f, 0, +a, 20) - 1) > 1e-9 || +a !== crochet(s)[1] ? NaN : simpson(f, c, e, 20); },
  'Utiliser une fonction de répartition': (s) => { const [f] = prendre(s, /F\(x\) = (.+?) sur/), [c, e] = nombres(s, /P\((\d+) \\le X \\le (\d+)\)/), F = (x) => valeur(f, { x }); return Math.abs(F(crochet(s)[1]) - 1) > 1e-9 ? NaN : F(e) - F(c); },
  'Absence de mémoire d\'une loi géométrique': (s) => { const g = premierSucces(probaSucces(s)), [m] = nombres(s, /Les (\d+) premiers/), [k] = nombres(s, /les (\d+) \S+ suivants/); return g.depasse(m + k) / g.depasse(m); },
  'Absence de mémoire d\'une loi exponentielle': (s) => { const [E] = nombres(s, /d'espérance (\d+)/), [d] = nombres(s, /déjà depuis (\d+)/), [k] = nombres(s, /au moins (\d+)/); return aireExpo(1 / E, d + k, 60 * E) / aireExpo(1 / E, d, 60 * E); },
  'Retrouver le paramètre d\'une loi exponentielle': (s) => { const [sens, k, p] = prendre(s, /P\(T (>|\\le) (\d+)\) = (0\.\d+)/); return dicho((l) => aireExpo(l, 0, +k) - (sens === '>' ? 1 - p : +p), 1e-6, 5); },
  'Espérance d\'une variable à densité': (s) => { const { a, f } = densite(s); return Math.abs(simpson(f, 0, a, 200) - 1) > 1e-9 ? NaN : simpson((x) => x * f(x), 0, a, 200); },
  'Loi uniforme et probabilité conditionnelle': (s) => { const [a, b] = crochet(s), [e] = nombres(s, /X \\le (\d+)/), [c] = nombres(s, /X \\ge (\d+)/); return part(a, b, (x) => x >= c && x <= e) / part(a, b, (x) => x >= c); },
  'Variance d\'une loi uniforme sur un intervalle': (s) => { const [a, b] = crochet(s), m = simpson((x) => x / (b - a), a, b, 100); return simpson((x) => (x - m) ** 2 / (b - a), a, b, 100); },
  'Retrouver une borne avec une loi uniforme': (s) => { const [a, b] = crochet(s), [sens, p] = prendre(s, /P\(X \\(ge|le) c\) = (0\.\d+)/); return dicho((c) => (sens === 'le' ? simpson(() => 1 / (b - a), a, c, 2) : simpson(() => 1 / (b - a), c, b, 2)) - p, a, b); },
  'Nombre minimal d\'essais': (s) => { const p = probaSucces(s), [c] = nombres(s, /supérieure ou égale à (0\.\d+)/); let n = 0, t = 0, e = 1; while (t < c) { n++; t += e * p; e *= 1 - p; } return n; },
  'Médiane d\'une loi exponentielle': (s) => { const [E] = nombres(s, /d'espérance (\d+)/); return dicho((t) => aireExpo(1 / E, 0, t) - 0.5, 0, 10 * E); },
  'Durée correspondant à une probabilité': (s) => { const [E] = nombres(s, /d'espérance (\d+)/), [p] = nombres(s, /égale à (0\.\d+)/); return dicho((t) => aireExpo(1 / E, 0, t) - p, 0, 10 * E); },
  'Variance d\'une variable à densité': (s) => { const { a, f } = densite(s), m = simpson((x) => x * f(x), 0, a, 400); return simpson((x) => (x - m) ** 2 * f(x), 0, a, 400); },
  'Du temps continu aux durées facturées': (s) => { const [k] = nombres(s, /exactement (\d+)/); return aireExpo(parametre(s), k - 1, k); },
  'Deux durées de vie indépendantes': (s) => { const [a, b] = nombres(s, /d'espérances (\d+) et (\d+)/), [k] = nombres(s, /au bout de (\d+)/); return (1 - aireExpo(1 / a, 0, k)) * (1 - aireExpo(1 / b, 0, k)); },
  'Attente moyenne quand les passages sont irréguliers': (s) => {
    const [a, b] = nombres(s, /intervalle de (\d+) minutes, puis un intervalle de (\d+)/), [, fin] = crochet(s), [i1, i2] = nombres(s, /instants 0, (\d+) et (\d+)/);
    if (fin !== a + b || i1 !== a || i2 !== a + b) return NaN;
    let t = 0; for (let i = 0; i < fin * 100; i++) { const u = (i + 0.5) / 100; t += (u < a ? a : a + b) - u; } return t / (fin * 100);
  }
};
const cumules = (L) => L.reduce((s, v, i) => (i ? s + (v + L[i - 1]) / 2 * 0.2 : s), 0);
const V2 = {
  'Coordonnées du point moyen': (s) => tableau(s).map((l) => l.reduce((a, b) => a + b, 0) / l.length),
  // Une consommation, une recette ou une masse négative n'aurait pas de sens
  'Faire une estimation avec une droite d\'ajustement': (s) => { const y = droite(s, 'y', 'x')(nombres(s, /pour x = (\d+)/)[0]); return y > 0 ? y : NaN; },
  'Lire un nuage et situer son point moyen': (s, l) => { const P = [...l.matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]), i = /abscisse du/.test(s) ? 0 : 1; return +prendre(l, /Nuage de (\d+)/)[0] !== P.length ? NaN : P.reduce((t, p) => t + p[i], 0) / P.length; },
  'Interpolation ou extrapolation ?': (s) => { const [a, b, x] = nombres(s, /entre(?: les années)? (\d+) et (\d+).*valeur (\d+)/); return x === a || x === b ? NaN : x > a && x < b ? 'interpolation' : 'extrapolation'; },
  'Ordonnée à l\'origine et point moyen': (s) => { const [a] = prendre(s, /y = (-?[\d.]*)x \+ b/), [x, y] = nombres(s, /G\((\d+) ; (\d+)\)/); const p = a === '' ? 1 : a === '-' ? -1 : +a; return dicho((b) => p * x + b - y, -1000, 1000); },
  'Lire une courbe de Lorenz': (s, l) => { const P = [...l.matchAll(/\((\d+) % ; (\d+) %\)/g)].map((m) => [+m[1], +m[2]]), [q, sens] = prendre(s, /aux (\d+)% les (plus|moins) riches/), y = (x) => P.find((p) => p[0] === x)[1]; return sens === 'plus' ? P[5][1] - y(100 - q) : y(+q); },
  'Écart entre un point et la droite': (s) => nombres(s, /on a observé y = (-?[\d.]+)\. /)[0] - droite(s, 'y', 'x')(nombres(s, /Pour x = (\d+)/)[0]),
  'Pente de la droite des moindres carrés': (s) => nombres(s, /cov\}\(x ; y\) = (-?[\d.]+)\. /)[0] / nombres(s, /V\(x\) = ([\d.]+)/)[0],
  'Coefficient de corrélation à partir des écarts types': (s) => { const [c, sx, sy] = nombres(s, /cov\}\(x ; y\) = (-?[\d.]+), \\sigma\(x\) = ([\d.]+) et \\sigma\(y\) = ([\d.]+)\. /); return c / Math.sqrt(sx * sx * sy * sy); },
  'Covariance à partir des moyennes': (s) => { const [x, y, m] = nombres(s, /bar\{x\} = ([\d.]+), \\bar\{y\} = ([\d.]+) .*overline\{xy\} = ([\d.]+)\. /); return m - x * y; },
  'Seuil atteint avec un ajustement affine': (s) => { const f = droite(s, 'y', 't'), [S] = nombres(s, /dépasse (\d+)/); let n = 0; while (f(n) <= S) n++; return n; },
  'Somme des carrés des écarts': (s) => { const [x, y] = tableau(s), f = droite(s, 'y', 'x'); return x.reduce((t, v, i) => t + (y[i] - f(v)) ** 2, 0); },
  'Rapport interdécile': (s) => { const L = prendre(s, /:\n\n(.+?)\.\n/)[0].split(' ; ').map((v) => +v.replace(/\D/g, '')); if (L.length !== 10 || L.some((v, i) => i && v < L[i - 1])) return NaN; const D = (p) => L.find((v) => L.filter((w) => w <= v).length / 10 >= p - 1e-12); return D(0.9) / D(0.1); },
  'Part des plus riches avec une fonction de Lorenz': (s) => { const L = lorenz(s), [q] = nombres(s, /aux (\d+)% les plus riches/); return 100 * (L(1) - L(1 - q / 100)); },
  'Ajouter un point au nuage': (s) => { const [n] = nombres(s, /nuage de (\d+) points/), [x, y] = nombres(s, /G\((\d+) ; (\d+)\)/), [u, v] = nombres(s, /A\((\d+) ; (\d+)\)/), X = [...Array(n).fill(x), u], Y = [...Array(n).fill(y), v]; return [X, Y].map((l) => l.reduce((a, b) => a + b, 0) / l.length); },
  'Équation de la droite des moindres carrés': (s) => { const m = moindres(tableau(s)); return { a: m.a, b: m.b }; },
  'Coefficient de corrélation d\'un nuage': (s) => moindres(tableau(s)).r,
  'Estimation après un changement de variable logarithmique': (s) => { const z = droite(s, 'z', 't')(nombres(s, /pour t = (\d+)/)[0]); return dicho((y) => Math.log(y) - z, 1e-6, 1e6); },
  'Pourcentage d\'évolution d\'un modèle exponentiel': (s) => { const f = droite(s, 'z', 't'), y = (t) => Math.exp(f(t)), r = 100 * (y(8) - y(7)) / y(7); return /augmente-t-il/.test(s) === r > 0 ? Math.abs(r) : NaN; },
  'Ajustement avec un changement de variable': (s) => {
    if (/t = x\^2/.test(s)) return droite(s, 'y', 't')(nombres(s, /pour x = (\d+)/)[0] ** 2);
    if (/sqrt/.test(s)) { const z = droite(s, 'z', 't')(nombres(s, /pour t = (\d+)/)[0]); return z > 0 ? dicho((y) => Math.sqrt(y) - z, 0, 1000) : NaN; }
    const z = droite(s, 'z', 'x')(nombres(s, /pour x = (\d+)/)[0]); return dicho((y) => 1 / y - z, 1e-6, 10);
  },
  'Indice de Gini d\'une fonction de Lorenz': (s) => { const L = lorenz(s); return Math.abs(L(1) - 1) > 1e-9 ? NaN : 2 * simpson((x) => x - L(x), 0, 1, 1000); },
  'Indice de Gini d\'une ligne polygonale': (s) => { const [, L] = tableau(s), P = [0, ...L.map((v) => v / 100)]; if (P.some((v, i) => i > 1 && v - P[i - 1] < P[i - 1] - P[i - 2] - 1e-9)) return NaN; return 2 * (0.5 - cumules(P)); },
  'Retrouver une fonction de Lorenz': (s) => { const g = valeur(prendre(s, /Gini de ce pays est (\\frac\{\d+\}\{\d+\}|[\d.]+)\. /)[0]); return dicho((al) => 1 - 2 * simpson((x) => x ** al, 0, 1, 4000) - g, 1, 40); },
  'Seuil atteint avec un modèle exponentiel': (s) => { const f = droite(s, 'z', 't'), [S] = nombres(s, /y dépasse (\d+)/); let n = 0; while (Math.exp(f(n)) <= S) n++; return n; },
  'Droite passant par l\'origine et moindres carrés': (s) => { const [x, y] = tableau(s), S = (a) => x.reduce((t, v, i) => t + (y[i] - a * v) ** 2, 0); return dicho((a) => S(a + 0.5) - S(a - 0.5), 0, 100); },
  'Plus petite somme des carrés': (s) => moindres(tableau(s)).S,
  'Temps de doublement ou de division par deux': (s) => { const f = droite(s, 'z', 't'), k = /multipliée/.test(s) ? 2 : 0.5; return dicho((t) => Math.exp(f(t) - f(0)) - k, 0, 200); }
};
const VERIFIERS = { TC1: V1, TC2: V2 };

// --- Comparaison de la réponse écrite avec le recalcul ----------------------------------------------------------------
const lire = (a) => { const m = /^(-?\d+(?:,\d+)?)(?:\/(\d+))?$/.exec(a); if (!m) return NaN; return +m[1].replace(',', '.') / (m[2] ? +m[2] : 1); };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const DEC = { 'à l\'unité': 0, 'au dixième': 1, 'au centième': 2, 'au millième': 3 };
function compare(answer, want, statement) {
  if (typeof want === 'string') return answer === want;
  if (Array.isArray(want)) { const p = answer.replace(/[()]/g, '').split(';').map(lire); return p.length === want.length && p.every((v, i) => Math.abs(v - want[i]) < 1e-9); }
  if (typeof want === 'object') { const m = /^y=(-?[\d,]*)x([+-][\d,]+)?$/.exec(answer); if (!m) return false; const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : lire(m[1]); return Math.abs(a - want.a) < 1e-9 && Math.abs((m[2] ? lire(m[2].replace('+', '')) : 0) - want.b) < 1e-9; }
  const r = /[Aa]rrondir? (à l'unité|au dixième|au centième|au millième)|arrondi (au dixième)/.exec(statement), f = /^-?(\d+)\/(\d+)$/.exec(answer);
  if (f && (pgcd(+f[1], +f[2]) !== 1 || f[2] === '1')) return false;
  if (r) { const n = DEC[r[1] || r[2]]; return answer === (Math.round(want * 10 ** n) / 10 ** n).toFixed(n).replace('.', ','); }
  return Math.abs(lire(answer) - want) < 1e-6 * Math.max(1, Math.abs(want));
}
const accepte = (id, a, q) => { const r = ENGINE.validateAnswer(a, Object.assign({ chapterId: id }, q)); return r === true || !!(r && (r.isCorrect || r.correct)); };
const fausse = (a) => (a === 'interpolation' ? 'extrapolation' : a === 'extrapolation' ? 'interpolation' : a.startsWith('(') ? a.replace(/\d+/, (v) => String(+v + 1)) : a.startsWith('y=') ? `${a}9` : /\//.test(a) ? a.replace(/^-?\d+/, (v) => String(+v + 1)) : a.startsWith('-') ? a.slice(1) : `-${a}`);
/** Contrôles communs aux exercices générés et rédigés */
function controler(id, q, ou) {
  const textes = [q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution, q.answer];
  if (textes.some((t) => typeof t !== 'string' || !t.trim() || /undefined|NaN|\bnull\b|\[object|Infinity/.test(t))) { err(id, `${ou} : texte manquant ou « undefined »`, JSON.stringify(q).slice(0, 300)); return; }
  textes.forEach((t) => { verifierKatex(id, t); verifierFigures(id, t); });
  verifierEgalites(`${id} ${ou}`, `${q.statement}\n${q.solution}\n${q.hint2}`);
  hintIssues(q).forEach((h) => err(id, `${ou} : ${h.kind} ${h.msg}`, `${q.statement.slice(0, 200)} → ${q.answer}`));
  if (!accepte(id, q.answer, q)) err(id, `${ou} : réponse attendue refusée : ${q.answer}`, q.statement.slice(0, 200));
  if (accepte(id, fausse(q.answer), q)) err(id, `${ou} : réponse fausse acceptée : ${fausse(q.answer)}`, `${q.statement.slice(0, 200)} → ${q.answer}`);
  (q.acceptedAnswers || []).forEach((a) => { if (!accepte(id, a, q)) err(id, `${ou} : variante refusée : ${a}`); });
  if (G.formatSolutionWithInitialExpr && G.formatSolutionWithInitialExpr(q.statement, q.solution) !== q.solution) err(id, `${ou} : le site ajouterait une expression au début du corrigé`, G.formatSolutionWithInitialExpr(q.statement, q.solution).slice(0, 200));
  const nettoie = (t) => t.replace(/\{,\}/g, ',').replace(/\\[dt]?frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2').replace(/[\s$*()]|\\,/g, '').replace(/-(\d+)\/(\d+)/g, '-$1/$2');
  if (!nettoie(q.solution).includes(nettoie(q.answer)) && !(/,/.test(q.answer) || /\//.test(q.answer) ? verifieValeur(q) : false)) err(id, `${ou} : le corrigé n'écrit pas la réponse ${q.answer}`, q.solution.slice(0, 300));
}
/** La réponse est écrite sous une autre forme (décimal et fraction) */
function verifieValeur(q) { const v = lire(q.answer); return [...q.solution.matchAll(/\\frac\{(-?\d+)\}\{(\d+)\}|(-?\d+(?:\{,\}\d+)?)/g)].some((m) => Math.abs((m[1] ? m[1] / m[2] : +m[3].replace('{,}', '.')) - v) < 1e-9); }

// --- 1. Exercices générés -----------------------------------------------------------------------------------------------
let total = 0;
for (const id of IDS) {
  const vus = {}, indices = {};
  for (let tier = 1; tier <= 4; tier++) {
    const titres = {};
    for (let i = 0; i < N; i++) {
      let q;
      try { q = G._polishQuestion ? G._polishQuestion(G['generate' + id](tier)) : G['generate' + id](tier); } catch (e) { err(id, `palier ${tier} : exception ${e.message}`, e.stack); continue; }
      if (!q || !q.title) { err(id, `palier ${tier} : tirage vide`); continue; }
      if (ONLY && !q.title.includes(ONLY)) continue;
      total++;
      if (q.tier !== tier || q.type !== 'exact') err(id, `${q.title} : palier ou type inattendu`);
      (titres[q.title] = titres[q.title] || new Set()).add(q.statement);
      vus[q.title] = vus[q.title] || { n: 0, tier };
      if (vus[q.title].tier !== tier) err(id, `« ${q.title} » sert à deux paliers`);
      if (args.includes('--samples') && vus[q.title].n < 1) console.log(`\n### ${id} palier ${tier} — ${q.title}\n${q.statement.replace(/<svg[\s\S]*?aria-label="([^"]*)"[\s\S]*?<\/svg>/g, '[$1]').trim()}\n→ ${q.answer}\n  1) ${q.hint1}\n  2) ${q.hint2}\n${q.solution}`);
      vus[q.title].n++;
      indices[hintTemplate(q.hint1)] = (indices[hintTemplate(q.hint1)] || new Set()).add(q.title);
      controler(id, q, q.title);
      const f = VERIFIERS[id][q.title];
      if (!f) { err(id, `aucun vérificateur pour « ${q.title} »`); continue; }
      try { const want = f(clair(q.statement), label(q.statement)); if (!compare(q.answer, want, q.statement)) err(id, `${q.title} : réponse ${q.answer}, recalcul ${JSON.stringify(want)}`, q.statement.replace(/<svg[\s\S]*?<\/svg>/g, `[${label(q.statement)}]`).slice(0, 500)); } catch (e) { err(id, `${q.title} : vérificateur : ${e.message}`, clair(q.statement).slice(0, 400)); }
    }
    if (ONLY) continue;
    if (Object.keys(titres).length < 5) err(id, `palier ${tier} : ${Object.keys(titres).length} familles seulement`);
    for (const [t, s] of Object.entries(titres)) if (s.size < 10) err(id, `« ${t} » : ${s.size} énoncés différents sur ${N} tirages`);
  }
  for (const [h, s] of Object.entries(indices)) if (s.size > 1) err(id, `même premier indice pour ${[...s].join(' / ')}`, h);
  if (!ONLY) Object.keys(VERIFIERS[id]).forEach((t) => { if (!vus[t]) err(id, `titre jamais tiré : ${t}`); });
}

// --- 2. Exercices rédigés : réponses recalculées -------------------------------------------------------------------------
const compte = (n, c) => { let k = 0; for (let i = 1; i <= n; i++) if (c(i)) k++; return k / n; };
const REDIGES = {
  'TC1-1': () => compte(60, (k) => k % 8 === 0),
  'TC1-2': () => part(0, 12, (x) => x > 9),
  'TC1-3': () => { let e = 0, q = 1; for (let k = 1; k < 5000; k++) { e += k * 0.08 * q; q *= 0.92; } return e; },
  'TC1-4': () => premierSucces(0.15).exact(4),
  'TC1-5': () => 1 / simpson((x) => x * (4 - x), 0, 4),
  'TC1-6': () => 1 - aireExpo(0.0002, 0, 3000),
  'TC1-7': () => aireExpo(0.25, 11, 200) / aireExpo(0.25, 6, 200),
  'TC1-8': () => simpson((x) => x * 3 / 8 * x * x, 0, 2),
  'TC1-9': () => dicho((l) => aireExpo(l, 0, 5) - 0.5, 1e-6, 5),
  'TC1-10': () => { let n = 0, e = 1; while (1 - e < 0.99) { n++; e *= 5 / 6; } return n; },
  'TC1-11': () => { let e = 0, q = 1; for (let k = 1; k < 2000; k++) { e += k * 0.2 * q; q *= 0.8; } return e; },
  'TC1-12': () => { let t = 0; while (aireExpo(1 / 96, 0, t + 1) <= 0.15) t++; return t; },
  'TC2-1': (s) => tableau(s).map((l) => l.reduce((a, b) => a + b, 0) / l.length),
  'TC2-2': (s) => droite(s, 'y', 'x')(15),
  'TC2-3': (s, l) => 100 - +/\(60 % ; (\d+) %\)/.exec(l)[1],
  'TC2-4': () => ({ a: -12 / 8, b: 35 + 12 / 8 * 10 }),
  'TC2-5': () => 18 / Math.sqrt(16 * 25),
  'TC2-6': (s) => { const L = s.split('\n\n')[1].split(' ; ').map((v) => +v.replace(/\D/g, '')); const D = (p) => L.find((v) => L.filter((w) => w <= v).length / 20 >= p - 1e-12); return L.length === 20 && L.every((v, i) => !i || v >= L[i - 1]) ? D(0.9) / D(0.1) : NaN; },
  'TC2-7': (s) => { const m = moindres(tableau(s)); return { a: m.a, b: m.b }; },
  'TC2-8': (s) => Math.exp(droite(s, 'z', 't')(8)),
  'TC2-9': (s) => 2 * simpson((x) => x - lorenz(s)(x), 0, 1, 200),
  'TC2-10': (s) => { const [x, y] = tableau(s), S = (a) => x.reduce((t, v, i) => t + (y[i] - a * v) ** 2, 0); return dicho((a) => S(a + 0.5) - S(a - 0.5), 0, 200); },
  'TC2-11': (s) => { const L = nombres(s, /respectivement (\d+)%, (\d+)%, (\d+)% et (\d+)%/); return 1 - 2 * cumules([0, ...L.map((v) => v / 100), 1]); },
  'TC2-12': (s) => { let n = 0; while (Math.exp(droite(s, 'z', 't')(n)) <= 1000) n++; return n; }
};
const indicesRediges = new Set();
for (const id of IDS) {
  const E = win.MATHS_EXERCISES[id], C = win.MATHS_COURSES[id], W = win.MATHS_WORKSHEETS[id], D = win.MATHS_DS_BANK[id];
  if (E.length !== 12 || [1, 2, 3, 4].some((t) => E.filter((e) => e.tier === t).length !== 3)) err(id, 'il faut 12 exercices rédigés, trois par palier');
  if (W.length !== 2 || D.length !== 16 || C.flashcards.length < 12) err(id, 'nombre de fiches, de DS ou de flashcards');
  for (const e of E) {
    controler(id, e, e.id);
    [e.hint1, e.hint2].forEach((h) => { if (indicesRediges.has(h)) err(id, `${e.id} : indice déjà utilisé`, h); indicesRediges.add(h); });
    const f = REDIGES[e.id];
    if (!f) { err(id, `${e.id} : aucun recalcul`); continue; }
    try { const want = f(clair(e.statement), label(e.statement)); if (!compare(e.answer, want, e.statement)) err(id, `${e.id} : réponse ${e.answer}, recalcul ${JSON.stringify(want)}`); } catch (x) { err(id, `${e.id} : recalcul impossible : ${x.message}`); }
  }
  // Cours, fiches et DS : KaTeX, figures et égalités numériques
  const bloc = (nom, t) => { verifierKatex(`${id} ${nom}`, t); verifierFigures(`${id} ${nom}`, t); verifierEgalites(`${id} ${nom}`, t); };
  C.objectives.concat(C.traps).forEach((t) => bloc('cours', t));
  C.keyPoints.forEach((k) => bloc(`cours « ${k.title} »`, `${k.title}\n${k.content}`));
  C.methods.forEach((m) => bloc(m.title, [m.example, ...m.steps].join('\n')));
  C.flashcards.forEach((c) => bloc('flashcards', `${c.q}\n${c.a}`));
  [...W, ...D].forEach((x) => { bloc(x.id, x.statement); bloc(x.id, x.solution); });
}

console.log(`Maths complémentaires : ${total} exercices générés et ${Object.keys(REDIGES).length} exercices rédigés recalculés, ${chaines} égalités numériques contrôlées.`);
if (errors.size) {
  [...errors.values()].forEach((e) => console.log(`✗ ${e.msg} (${e.n} fois)${e.detail ? `\n    ${String(e.detail).replace(/\n+/g, ' | ')}` : ''}`));
  process.exit(1);
}
console.log('✓ Tout est cohérent.');
