#!/usr/bin/env node
/**
 * Compléments du lycée (js/complementsLycee.js) — usage : node scripts/tests/test_complements_lycee.js [N=60] [--only=2N1,TX5] [--samples]
 *
 * Chaque réponse est recalculée par une autre voie que le générateur, à partir du seul énoncé et de la description des figures
 * (aria-label) : force brute, calcul numérique d'intégrale, exécution du programme Python affiché… Pour un QCM, chaque option est
 * évaluée : une seule doit être juste. Sont vérifiés aussi le dessin des figures, KaTeX, les égalités des corrigés, les indices, la
 * variété (12 énoncés par palier prévu) et le correcteur du site.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createSandbox } = require('./load_site');
const { hintIssues } = require('./hint_checks');

const args = process.argv.slice(2), SAMPLES = args.includes('--samples');
const N = parseInt(args.find((a) => /^\d+$/.test(a)), 10) || 60;
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const ROOT = path.resolve(__dirname, '..', '..'), FICHIER = 'js/complementsLycee.js';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

/** Paliers prévus pour chaque chapitre */
const PALIERS = {
  '2N1': '1234', '2G1': '1234', '2S1': '1234', '1A5': '1234', '1A3': '1234', '1S2': '1234', '1TC1': '123', '1TC2': '1234', '1TC3': '123',
  '1T2': '1234', '1T6': '1234', '1T7': '1234', TA7: '234', TX1: '1234', TX2: '1234', TX5: '1234'
};

// ---------------------------------------------------------------- Calcul exact ou numérique
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const range = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const somme = (t) => t.reduce((s, x) => s + x, 0);
const proche = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const num = (s) => { const v = Number(String(s).replace(/\{,\}/g, '.').replace(/\\,|\s/g, '').replace(',', '.')); if (!Number.isFinite(v)) throw new Error('nombre illisible : ' + s); return v; };
const NB = '-?\\d+(?:\\\\,\\d{3})*(?:\\{,\\}\\d+)?';
/** Nombres écrits en LaTeX dans un texte */
const nombres = (s) => (s.match(new RegExp(NB, 'g')) || []).map(num);
/** Nombres capturés par une expression où # désigne un nombre en LaTeX */
const lire = (s, re) => { const m = new RegExp(re.source.replace(/#/g, `(${NB})`), re.flags).exec(s); if (!m) throw new Error('énoncé non lu : ' + re); return m.slice(1).map((x) => (new RegExp(`^${NB}$`).test(x) ? num(x) : x)); };
/** Nombres d'une description de figure (texte ordinaire) */
const dNums = (s) => (s.match(/-?\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.'));

/** Calcul sur les complexes [re, im] */
const C = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const m = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; },
  exp: (a) => [Math.exp(a[0]) * Math.cos(a[1]), Math.exp(a[0]) * Math.sin(a[1])],
  pow: (a, b) => {
    if (b[1] === 0 && Number.isInteger(b[0])) { let r = [1, 0]; for (let i = 0; i < Math.abs(b[0]); i++) r = C.mul(r, a); return b[0] < 0 ? C.div([1, 0], r) : r; }
    if (a[1] === 0 && a[0] > 0) return C.exp(C.mul(b, [Math.log(a[0]), 0]));
    throw new Error('puissance');
  }
};
/** Valeur d'une expression LaTeX ; vars : valeurs des lettres. Lève une erreur si elle contient autre chose. */
function calcul(tex, vars = {}) {
  const src = tex.replace(/\{,\}/g, '.').replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/\\(?:left|right|displaystyle)(?![a-z])/g, '').replace(/\\,\\%/g, '\\pc').replace(/\\[,;]/g, ' ');
  const tk = src.match(/\d+(?:\.\d+)?|\\[a-zA-Z]+|[a-zA-Z]|[-+^(){}[\]]|\S/g) || [];
  let i = 0;
  const veut = (c) => { if (tk[i++] !== c) throw new Error('attendu ' + c); };
  const groupe = () => { if (tk[i] === '{') { i++; const v = expr(); veut('}'); return v; } if (tk[i] === '-') throw new Error('signe'); return simple(tk[i++]); };
  const simple = (t) => {
    if (/^\d/.test(t || '')) return [+t, 0];
    if (t === '\\pi') return [Math.PI, 0];
    if (vars[t] !== undefined) return Array.isArray(vars[t]) ? vars[t] : [vars[t], 0];
    if (t === 'e') return [Math.E, 0];
    throw new Error('jeton ' + t);
  };
  const puissance = (v) => { while (tk[i] === '^') { i++; if (tk[i] === '\\circ') { i++; v = [v[0] * Math.PI / 180, v[1]]; } else v = C.pow(v, groupe()); } return v; };
  const FN = { '\\cos': Math.cos, '\\sin': Math.sin, '\\tan': Math.tan, '\\ln': Math.log };
  const atome = () => {
    const t = tk[i++];
    if (t === '(') { const v = expr(); veut(')'); return puissance(v); }
    if (t === '\\dfrac' || t === '\\frac') { const a = groupe(), b = groupe(); return puissance(C.div(a, b)); }
    if (t === '\\dbinom') { const a = groupe()[0], b = groupe()[0]; return [range(b).reduce((x, k) => x * (a - k) / (k + 1), 1), 0]; }
    if (t === '\\sqrt') { const v = groupe(); if (v[1] || v[0] < 0) throw new Error('racine'); return puissance([Math.sqrt(v[0]), 0]); }
    if (t === '|') { const v = expr(); veut('|'); return [Math.hypot(...v), 0]; }
    if (FN[t]) {
      let p = null; if (tk[i] === '^') { i++; p = groupe(); }
      let a; if (tk[i] === '(') { i++; a = expr(); veut(')'); } else { a = puissance(simple(tk[i++])); while (tk[i] && (vars[tk[i]] !== undefined || tk[i] === '\\pi')) a = C.mul(a, simple(tk[i++])); }
      if (a[1]) throw new Error('réel attendu');
      const v = [FN[t](a[0]), 0]; return p ? C.pow(v, p) : v;
    }
    return puissance(simple(t));
  };
  const facteur = () => (tk[i] === '-' ? (i++, C.sub([0, 0], facteur())) : tk[i] === '+' ? (i++, facteur()) : atome());
  const terme = () => {
    let v = facteur();
    for (;;) {
      const t = tk[i];
      if (t === '\\times') { i++; v = C.mul(v, facteur()); } else if (t === '\\div') { i++; v = C.div(v, facteur()); } else if (t === '\\pc') { i++; v = [v[0] / 100, v[1]]; }
      else if (t && (/^[\da-zA-Z(\\]/.test(t)) && !/^\\(times|div|pc)$/.test(t)) v = C.mul(v, atome());
      else return v;
    }
  };
  const expr = () => { let v = terme(); while (tk[i] === '+' || tk[i] === '-') { const s = tk[i++]; v = C[s === '+' ? 'add' : 'sub'](v, terme()); } return v; };
  const v = expr();
  if (i !== tk.length) throw new Error('reste ' + tk.slice(i).join(' '));
  return v;
}
const reel = (tex, vars) => { const v = calcul(tex, vars); if (Math.abs(v[1]) > 1e-9) throw new Error('réel attendu : ' + tex); return v[0]; };
const OPS = { '=': (a, b) => proche(a, b), '\\neq': (a, b) => !proche(a, b), '<': (a, b) => a < b - 1e-12, '>': (a, b) => a > b + 1e-12, '\\leqslant': (a, b) => a <= b + 1e-9, '\\geqslant': (a, b) => a >= b - 1e-9 };
/** Valeur de vérité d'une relation LaTeX, par exemple « x^2 \geqslant 4 » */
const vrai = (tex, vars) => { const m = tex.replace(/\$/g, '').trim().split(/(\\leqslant|\\geqslant|\\neq|=|<|>)/); return OPS[m[1]](reel(m[0], vars), reel(m[2], vars)); };
/** Coefficients d'une fonction polynôme de degré au plus 3, constante en premier */
const coeffs = (f) => { const [a, b, c, d] = [f(0), f(1), f(-1), f(2)], p2 = (b + c) / 2 - a, s = (b - c) / 2, p3 = ((d - a - 4 * p2) / 2 - s) / 3; return [a, s - p3, p2, p3]; };
const derivee = (f, x) => (8 * (f(x + 1) - f(x - 1)) - (f(x + 2) - f(x - 2))) / 12;
const integrale = (f, a, b, n = 4000) => { const h = (b - a) / n; return h / 3 * somme(range(n + 1, (i) => (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * f(a + i * h))); };

// ---------------------------------------------------------------- Exécution des programmes Python affichés
/** Traduit le petit fragment de Python utilisé par les exercices et renvoie la première valeur affichée */
function python(src, extra = {}) {
  const ex = (e) => e.replace(/\[(\w+) for (\w+) in (\w+) if ([^\]]+)\]/g, '$3.filter(($2) => $4)').replace(/\blen\((\w+)\)/g, '$1.length').replace(/ and /g, ' && ').replace(/ == /g, ' === ');
  let js = 'const S = [];\n'; const pile = [0];
  for (const l of src.replace(/([[,])\n +/g, '$1 ').split('\n').filter((x) => x.trim() && !/^from /.test(x))) {
    const n = l.length - l.trimStart().length, t = l.trim(); let m;
    while (n < pile[pile.length - 1]) { pile.pop(); js += '}\n'; }
    if ((m = /^for (\w+) in range\((\w+)\):$/.exec(t))) js += `for (var ${m[1]} = 0; ${m[1]} < ${m[2]}; ${m[1]}++) {\n`;
    else if ((m = /^for (\w+) in (\w+):$/.exec(t))) js += `for (var ${m[1]} of ${m[2]}) {\n`;
    else if ((m = /^if (.+) <= (\w+) <= (.+):$/.exec(t))) js += `if (${m[1]} <= ${m[2]} && ${m[2]} <= ${m[3]}) {\n`;
    else if ((m = /^if (.+):$/.exec(t))) js += `if (${ex(m[1])}) {\n`;
    else if ((m = /^print\((.+)\)$/.exec(t))) js += `S.push(${ex(m[1])});\n`;
    else if ((m = /^(\w+)\.pop\((\d+)\)$/.exec(t))) js += `${m[1]}.splice(${m[2]}, 1);\n`;
    else if ((m = /^(\w+)\.insert\((\d+), (\d+)\)$/.exec(t))) js += `${m[1]}.splice(${m[2]}, 0, ${m[3]});\n`;
    else if ((m = /^(\w+(?:, \w+)+) = (.+)$/.exec(t))) js += `var [${m[1]}] = [${m[2]}];\n`;
    else if ((m = /^(\w+) = (.+)$/.exec(t))) js += `var ${m[1]} = ${ex(m[2])};\n`;
    else throw new Error('Python non traduit : ' + t);
    if (/:$/.test(t)) pile.push(n + 4);
  }
  while (pile.pop()) js += '}\n';
  return Function('abs', 'sqrt', ...Object.keys(extra), js + 'return S;')(Math.abs, Math.sqrt, ...Object.values(extra))[0];
}
const programme = (t) => { const m = /```python\n([\s\S]*?)```/.exec(t); if (!m) throw new Error('programme absent'); return m[1]; };
const execute = (t) => python(programme(t));

// ---------------------------------------------------------------- Lecture des figures, réponses attendues
const effectifs = (d) => d.replace(/^.*Effectifs : /, '').replace(/\.$/, '').split(' ; ').map((x) => { const m = /^(.*) : (\d+)$/.exec(x); return [m[1], +m[2]]; });
const angles = (d) => d.replace(/^.*secteurs : /, '').replace(/\.$/, '').split(' ; ').map((x) => { const m = /^(.*) : (\d+)°$/.exec(x); return [m[1], +m[2]]; });
const citee = (t, cat) => { const c = [...t.matchAll(/« ([^»]+) »/g)].map((m) => m[1]); return c.map((x) => { const l = cat.find((y) => y[0] === x); if (!l) throw new Error('catégorie inconnue : ' + x); return l[1]; }); };
const graphe = (d) => {
  const S = /Sommets : ([^.]*)\./.exec(d)[1].split(', '), E = /Arêtes : ([^.]*)\./.exec(d)[1].split(', '), A = S.map((a) => S.map((b) => (E.includes(a + b) || E.includes(b + a) ? 1 : 0)));
  return { S, E, A, i: (x) => S.indexOf(x) };
};
const tableau = (t) => [...t.matchAll(/^\| ([^\n]*) \|$/gm)].map((m) => m[1].split(' | ')).filter((l) => !/^:?-/.test(l[0])).map((l) => l.slice(1).map((x) => num(x.replace(/\$/g, ''))));
const matrice = (tex, vars) => /\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/.exec(tex)[1].split('\\\\').map((l) => l.split('&').map((x) => reel(x, vars)));
const fois = (A, B) => A.map((l) => B[0].map((_, j) => somme(l.map((v, k) => v * B[k][j]))));
const points = (s) => [...s.matchAll(new RegExp(`\\$[A-Z]?\\((${NB}) ; (${NB})\\)\\$`, 'g'))].map((m) => [num(m[1]), num(m[2])]);
const droiteParDeux = ([a, b], [c, d]) => { const m = (d - b) / (c - a); return { droite: [m, b - m * a] }; };
const mayer = (t) => { const [x, y] = tableau(t), m = x.length / 2; return [0, 1].map((k) => [somme(x.slice(k * m, k * m + m)) / m, somme(y.slice(k * m, k * m + m)) / m]); };
const equations = (t) => [...t.matchAll(/y = ([^$]+)\$/g)].map((m) => (x) => reel(m[1], { x }));
const rangs = (a, b, pas) => range(Math.round((b - a) / pas) + 1, (i) => a + i * pas);
/** Ensemble des x (grille décalée et entiers) où P est vraie */
const ensemble = (P) => ({ ensemble: P });
const options = (q, juge) => ({ bons: q.options.map(juge) });

/** Description d'une transformation du plan → matrice */
const transformation = (s) => {
  let m;
  if ((m = /rotation de centre \$O\$ et d'angle \$([^$]+)\$/i.exec(s))) { const t = reel(m[1]); return [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]]; }
  if ((m = /homothétie de centre \$O\$ et de rapport \$([^$]+)\$/i.exec(s))) return [[num(m[1]), 0], [0, num(m[1])]];
  if (/axe des abscisses/.test(s)) return [[1, 0], [0, -1]];
  if (/axe des ordonnées/.test(s)) return [[-1, 0], [0, 1]];
  throw new Error('transformation inconnue : ' + s);
};
const memeMatrice = (A, B) => A.every((l, i) => l.every((v, j) => proche(v, B[i][j], 1e-9)));

const triangle = (t) => {
  // Reconstruit AB, AC et BC à partir des deux données de l'énoncé
  const v = {}; for (const m of t.matchAll(new RegExp(`\\$(AB|AC|BC) = (${NB})\\$`, 'g'))) v[m[1]] = num(m[2]);
  const a = /\\widehat\{([BC])\} = (\d+)\^\\circ/.exec(t);
  if (a) {
    const [adj, opp] = a[1] === 'B' ? ['AB', 'AC'] : ['AC', 'AB'], th = +a[2] * Math.PI / 180, u = { BC: 1, [adj]: Math.cos(th), [opp]: Math.sin(th) }, [k] = Object.keys(v), e = v[k] / u[k];
    for (const c of ['AB', 'AC', 'BC']) v[c] = u[c] * e;
  } else if (v.BC === undefined) v.BC = Math.hypot(v.AB, v.AC); else if (v.AB === undefined) v.AB = Math.sqrt(v.BC ** 2 - v.AC ** 2); else if (v.AC === undefined) v.AC = Math.sqrt(v.BC ** 2 - v.AB ** 2);
  return v;
};
const arrondi = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

/** Fonctions f et g d'un énoncé */
const fonction = (t, n) => { const e = new RegExp(`\\$${n}\\(x\\) = ([^$]+)\\$`).exec(t)[1]; return (x) => reel(e, { x }); };
const cote = (t) => (/strictement au-dessus/.test(t) ? 1 : -1);
const sigma = (t) => { const [mu, s] = lire(t, /\\mu = #\$ et son écart-type est \$\\sigma = #\$/); return [mu, s]; };
const taille = (t) => lire(t, /taille \$n = (\d+)\$/)[0];
const integrande = (t) => { const m = /\\int_\{?([^}^]+)\}?\^\{?([^} ]+)\}? (.+?)\\,dx/.exec(t); return [reel(m[1]), reel(m[2]), m[3]]; };

const VERIFIER = {
  // -------------------------------------------------------------- 2N1
  'Trouver un contre-exemple': (t) => {
    const L = /Parmi les \S+ ([^,]*),/.exec(t.replace(/\{,\}/g, '.'))[1].split(' ; ').map((x) => +x.replace(/\$/g, '')), ph = /« (.*?) »/.exec(t)[1];
    const m = /multiple de \$(\d+)\$ est un multiple de \$(\d+)\$/.exec(ph);
    const ok = m ? (x) => x % m[1] === 0 && x % m[2] !== 0 : (x) => { const k = /si (\$.*?\$), alors (\$.*?\$)/.exec(ph); return k ? vrai(k[1], { x }) && !vrai(k[2], { x }) : !vrai(/, (\$[^$]*\$)\.$/.exec(ph)[1], { x }); };
    const r = L.filter(ok); if (r.length !== 1 || new Set(L).size !== 4) throw new Error('contre-exemples : ' + r); return r[0];
  },
  'Convertir une unité d\'aire ou de volume': (t) => { const m = new RegExp(`Convertir \\$(${NB})\\$ (\\S+) en (\\S+)\\.`).exec(t), U = { 'm²': 1, 'cm²': 1e-4, 'm³': 1, L: 1e-3, 'cm³': 1e-6 }; return num(m[1]) * U[m[2]] / U[m[3]]; },
  'Convertir une vitesse': (t) => { const [v, u] = lire(t, /vitesse de \$#\$ (km\/h|m\/s)\./); return u === 'km/h' ? v * 1000 / 3600 : v * 3600 / 1000; },
  'Problème de conversion': (t) => { if (/aquarium/.test(t)) return nombres(/dimensions (.*?)\./.exec(t)[1]).reduce((a, b) => a * b / 10, 1); const [v, s] = lire(t, /de \$#\$ km\/h.*\$#\$ secondes/); return v * 1000 * s / 3600; },
  'Plus petit contre-exemple': (t) => { const [a, b] = lire(t, /nombre \$#n \+ #\$/); let n = 0; const p = (x) => x > 1 && range(x).every((d) => d < 2 || x % d); while (p(a * n + b)) n++; return n; },
  'Négation d\'une proposition': (t, d, q) => {
    const test = (s) => (x) => { const [a, m, b] = s.trim().split(/ (et|ou) /); return m === 'et' ? vrai(a, { x }) && vrai(b, { x }) : m === 'ou' ? vrai(a, { x }) || vrai(b, { x }) : vrai(a, { x }); };
    const P = test(/« (.*?) »/.exec(t)[1]), X = rangs(-15, 15, 0.5); return options(q, (o) => X.every((x) => test(o)(x) !== P(x)));
  },
  'Réciproque d\'une implication': (t, d, q) => {
    const [, P, Q] = /« si (.*?), alors (.*?) » est vraie/.exec(t), X = rangs(-150, 150, 0.5);
    const GEO = { 'est un carré': false, 'est un losange': false, 'est le milieu de': false, 'est rectangle en': true }, g = Object.keys(GEO).find((k) => P.includes(k));
    const de = (s) => (x) => { const m = /\$n\$ est un multiple de \$(\d+)\$/.exec(s); return m ? x % m[1] === 0 : vrai(s, { x }); };
    if (!g && !X.every((x) => !de(P)(x) || de(Q)(x))) throw new Error('implication directe fausse');
    const rec = g ? GEO[g] : X.every((x) => !de(Q)(x) || de(P)(x));
    return options(q, (o) => o === `La réciproque est « si ${Q}, alors ${P} » ; elle est ${rec ? 'vraie' : 'fausse'}.`);
  },
  // -------------------------------------------------------------- 2G1
  'Calculer une longueur avec le théorème de Thalès': (t) => {
    const v = {}; for (const m of t.matchAll(/\$(AM|MB|AB|AN|AC|MN|BC) = (\d+)\$/g)) v[m[1]] = +m[2];
    const k = v.AM / (v.AB || v.AM + v.MB), x = /Calculer \$(\w\w)\$/.exec(t)[1]; return { AC: v.AN / k, BC: v.MN / k, AN: v.AC * k, MN: v.BC * k }[x];
  },
  'Cosinus, sinus ou tangente d\'un angle aigu': (t) => { const v = triangle(t), [, f, s] = /Calculer \$\\(cos|sin|tan) \\widehat\{(\w)\}/.exec(t); if (!proche(v.AB ** 2 + v.AC ** 2, v.BC ** 2)) throw new Error('triangle non rectangle'); const a = s === 'B' ? Math.atan2(v.AC, v.AB) : Math.atan2(v.AB, v.AC); return Math[f](a); },
  'Calculer une longueur par la trigonométrie': (t) => arrondi(triangle(t)[/Calculer \$(\w\w)\$/.exec(t)[1]], 1),
  'Calculer un angle par la trigonométrie': (t) => { const v = triangle(t); return arrondi((/angle \$\\widehat\{B\}/.test(t) ? Math.atan2(v.AC, v.AB) : Math.atan2(v.AB, v.AC)) * 180 / Math.PI, 0); },
  'Volume d\'un solide usuel': (t) => { const [r, h] = nombres(t); return /cylindre/.test(t) ? integrale(() => Math.PI * r * r, 0, h) : /cône/.test(t) ? integrale((z) => Math.PI * (r * z / h) ** 2, 0, h) : integrale((z) => Math.PI * (r * r - z * z), -r, r); },
  'Effet d\'un agrandissement ou d\'une réduction': (t) => {
    if (/rapport/.test(t)) { const [x, k] = nombres(t.replace(/cm[²³]/g, '')); return x * k ** (/volume/.test(t) ? 3 : 2); }
    const [a, b, c] = nombres(t); return /^Un solide a un volume/.test(t.trim()) ? c * Math.cbrt(b / a) ** 2 : c * Math.sqrt(b / a) ** 3;
  },
  // -------------------------------------------------------------- 2S1
  'Lire un diagramme en barres': (t, d) => somme(effectifs(d).map((x) => x[1])),
  'Fréquence lue sur un diagramme en barres': (t, d) => 100 * citee(t, effectifs(d))[0] / somme(effectifs(d).map((x) => x[1])),
  'Moyenne lue sur un diagramme en barres': (t, d) => { const s = effectifs(d).flatMap(([v, n]) => Array(n).fill(+v)); return somme(s) / s.length; },
  'Médiane lue sur un diagramme en barres': (t, d) => { const s = effectifs(d).flatMap(([v, n]) => Array(n).fill(+v)); if (s.length % 2 === 0) throw new Error('effectif pair'); return s[(s.length - 1) / 2]; },
  'Lire un diagramme circulaire': (t, d) => { const a = angles(d); if (somme(a.map((x) => x[1])) !== 360) throw new Error('angles'); return citee(t, a)[0] / 3.6; },
  'Lire un diagramme semi-circulaire': (t, d) => { const a = angles(d); if (somme(a.map((x) => x[1])) !== 180) throw new Error('angles'); return citee(t, a)[0] / 1.8; },
  'Effectif lu sur un diagramme circulaire': (t, d) => { const c = citee(t, angles(d)); return c.length === 1 ? c[0] * lire(t, /Il y a \$#\$/)[0] / 360 : lire(t, /» est \$#\$/)[0] * c[1] / c[0]; },
  // -------------------------------------------------------------- Droite de Mayer
  'Droite de Mayer : point moyen d\'un demi-nuage': (t) => mayer(t)[/coordonnées de \$G_1\$/.test(t) ? 0 : 1],
  'Équation de la droite de Mayer': (t) => droiteParDeux(...mayer(t)),
  'Estimer une valeur avec la droite de Mayer': (t) => { const [a, b] = droiteParDeux(...mayer(t)).droite; return a * lire(t, /pour \$x = #\$/)[0] + b; },
  // -------------------------------------------------------------- 1A5
  'Suite issue d\'un motif : calculer un terme': (t, d) => motif(d)(lire(t, /Calculer \$u_\{(\d+)\}/)[0]),
  'Suite issue d\'un motif : relation de récurrence': (t, d) => { const u = motif(d), D = (n) => u(n + 1) - u(n); if (/f\(n\)/.test(t)) return { fn: D }; if (/g\(n\)/.test(t)) return { fn: (n) => D(n - 1) }; const m = /l'étape \$(\d+)\$ à/.exec(t); if (!m && D(1) !== D(7)) throw new Error('raison'); return D(m ? +m[1] : 1); },
  'Suite issue d\'un motif : formule explicite': (t, d) => ({ fn: motif(d) }),
  'Suite issue d\'un motif : plus grande étape': (t, d) => { const u = motif(d), [M] = lire(t, /dispose de \$#\$/); let n = 1; while (u(n + 1) <= M) n++; return n; },
  'Suite issue d\'un dénombrement': (t) => {
    const p = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++; return c; };
    if (/de plus avec/.test(t)) { const [a, b] = lire(t, /avec \$(\d+)\$ .* qu'avec \$(\d+)\$/); return p(a) - p(b); }
    if (/en tout/.test(t)) { const [P] = lire(t, /en tout \$(\d+)\$/); let n = 1; while (p(n) < P) n++; return p(n) === P ? n : NaN; }
    return p(lire(t, /p_\{(\d+)\}/)[0]);
  },
  // -------------------------------------------------------------- 1A3
  'Position relative de deux courbes': (t) => { const f = fonction(t, 'f'), g = fonction(t, 'g'), s = cote(t); return ensemble((x) => s * (f(x) - g(x)) > 1e-9); },
  'Position relative d\'une courbe et d\'une tangente': (t) => { const f = fonction(t, 'f'), [a] = lire(t, /abscisse \$#\$/), m = derivee(f, a), s = cote(t); return ensemble((x) => s * (f(x) - f(a) - m * (x - a)) > 1e-9); },
  // -------------------------------------------------------------- 1S2
  'Moyenne d\'un échantillon : calculer l\'écart $\\frac{2\\sigma}{\\sqrt{n}}$': (t) => 2 * sigma(t)[1] / Math.sqrt(taille(t)),
  'Proportion d\'échantillons proches de l\'espérance': (t) => { const [M] = lire(t, /N = #\$/); return /strictement supérieure/.test(t) ? 1 - lire(t, /Pour \$#\$ échantillons/)[0] / M : lire(t, /Pour \$#\$ d'entre/)[0] / M; },
  'Moyenne d\'un échantillon : intervalle autour de l\'espérance': (t) => { const [m, s] = sigma(t), e = 2 * s / Math.sqrt(taille(t)); return { ferme: [m - e, m + e] }; },
  'Lire un programme sur les moyennes d\'échantillons': (t) => { const [m, s] = sigma(t); if (!programme(t).includes(`mu, sigma, n = ${m}, ${s}, ${taille(t)}`)) throw new Error('données du programme'); return execute(t); },
  'Compléter un programme sur les moyennes d\'échantillons': (t, d, q) => {
    const [mu, s] = sigma(t), [n] = lire(t, /échantillons de taille \$(\d+)\$/), e = 2 * s / Math.sqrt(n), M = rangs(mu - 3 * s, mu + 3 * s, s / 50 + 0.0001);
    return options(q, (o) => M.every((m) => python(`c = 0\nif ${o.replace(/`/g, '')}:\n    c = 1\nprint(c)`, { m }) === (Math.abs(m - mu) <= e ? 1 : 0)));
  },
  'Moyenne d\'un échantillon : choisir la taille': (t) => { if (/fois plus petit/.test(t)) { const [n, k] = lire(t, /taille \$(\d+)\$.*\n*[^$]*.*soit \$(\d+)\$ fois/s); let m = 1; while (Math.sqrt(m) < k * Math.sqrt(n) - 1e-9) m++; return m; } const [s, e] = lire(t, /\\sigma = #\$.*\\leqslant #\$/s); let n = 1; while (2 * s / Math.sqrt(n) > e + 1e-12) n++; return n; },
  // -------------------------------------------------------------- 1TC1
  'Ordre de grandeur d\'un résultat': (t, d, q) => { const v = reel(/ de \$([^$]*(?:times|div)[^$]*)\$/.exec(t)[1]); return options(q, (o) => { const r = num(o.replace(/\$/g, '')) / v; return r < 1.5 && r > 1 / 1.5; }); },
  'Lecture graphique d\'une image': (t, d) => new Map(points(sousDollar(d))).get(lire(t, /Lire \$f\((\d+)\)/)[0]),
  'Lecture graphique : nombre de solutions d\'une équation': (t, d) => { const P = points(sousDollar(d)), [k] = lire(t, /f\(x\) = #\$/), f = (x) => { const i = Math.min(7, Math.floor(x)); return P[i][1] + (x - i) * (P[i + 1][1] - P[i][1]); }; return rangs(0, 8, 0.5).filter((x) => proche(f(x), k)).length; },
  'Lire un diagramme en boîte': (t, d) => {
    const [mi, q1, me, q3, ma] = dNums(d.replace(/^.*?\. /, '')); if (!(mi < q1 && q1 < me && me < q3 && q3 < ma)) throw new Error('ordre');
    if (/pourcentage/.test(t)) { const [s, x] = lire(t, /(supérieures|inférieures) ou égales à \$#\$/), k = [q1, me, q3].indexOf(x) + 1; return s[0] === 's' ? 100 - 25 * k : 25 * k; }
    return /écart interquartile/.test(t) ? q3 - q1 : /étendue/.test(t) ? ma - mi : /médiane/.test(t) ? me : /premier quartile/.test(t) ? q1 : q3;
  },
  'Équation d\'une droite': (t, d) => droiteParDeux(...(d ? points(sousDollar(d.replace(/[AB]\(/g, '('))) : points(t))),
  'Isoler une variable dans une formule': (t, d, q) => {
    const [, L, F] = /\$([A-Za-z]) = ([^$]+)\$\.\n/.exec(t), x = /Exprimer \$(\w)\$/.exec(t)[1], j = [{}, {}, {}].map((_, k) => { const v = {}; 'PLavtuCnFBhdURIrmVAbcDESMTNpH'.split('').forEach((l, i) => { v[l] = 2.3 + ((i + 1) * (k + 3) * 7) % 41 * 0.37; }); v[L] = reel(F, v); return v; });
    return options(q, (o) => j.every((v) => proche(reel(o.replace(/^\$\w = |\$$/g, ''), v), v[x], 1e-7)));
  },
  // -------------------------------------------------------------- 1TC2
  'Diagramme croisant deux caractères : lire un effectif': (t, d) => { const { G, S, E } = croise(d), f = /Combien y a-t-il (.*) en tout/.exec(t)[1], g = mot(G, f), s = mot(S, f); return g >= 0 ? somme(E[g]) : somme(E.map((l) => l[s])); },
  'Diagramme croisant deux caractères : fréquence conditionnelle': (t, d) => {
    const { G, S, E } = croise(d), [, parmi, quoi] = /Parmi (.*?), quel(?:le)? est l[ae] (?:pourcentage|fréquence) (.*?) \?/.exec(t), g = mot(G, parmi);
    if (g >= 0) return 100 * E[g][mot(S, quoi)] / somme(E[g]); const s = mot(S, parmi); return E[mot(G, quoi)][s] / somme(E.map((l) => l[s]));
  },
  'Ajustement affine au jugé : choisir une droite': (t, d, q) => { const P = points(sousDollar(d)), S = q.options.map((o) => { const [f] = equations(o); return somme(P.map(([x, y]) => (y - f(x)) ** 2)); }), m = Math.min(...S); return { bons: S.map((s) => s <= 2 * m + 0.5) }; },
  'Ajustement affine au jugé : prévoir une valeur': (t, d) => { const [A, B] = points(t.replace(/\$[AB]\(/g, '$(')), [a, b] = droiteParDeux(A, B).droite, r = points(sousDollar(d.split('Droite')[0])).map(([x, y]) => y - a * x - b); if (Math.abs(somme(r)) > 1 || Math.min(...r) >= 0 || Math.max(...r) <= 0) throw new Error('droite mal placée'); return a * lire(t, /pour \$x = #\$/)[0] + b; },
  // -------------------------------------------------------------- 1TC3
  'Fréquence observée dans une simulation': (t) => { const [n, x] = nombres(t.replace(/« .*? »/g, '')); return /Combien de fois/.test(t) ? n * x : x / n; },
  'Estimer une composition par la fréquence': (t) => { const [M] = lire(t, /contient \$(\d+)\$ boules/), [n, k] = lire(t, /expérience \$#\$ fois : .* \$#\$ fois/); const L = range(M + 1, (r) => Math.abs(r / M - k / n)), m = Math.min(...L); if (L.filter((e) => e < m * 5).length > 1) throw new Error('estimation ambiguë'); return L.indexOf(m); },
  'Interpréter les fréquences d\'une simulation': (t, d, q) => { const [F] = tableau(t).slice(1), fin = F[3]; return options(q, (o) => /voisine de/.test(o) && Math.abs(num(/voisine de \$([^$]+)\$/.exec(o)[1]) - fin) < 0.005 && /fluctuation/.test(o)); },
  'Fluctuation et taille des échantillons': (t, d, q) => { const s = ['A', 'B'].map((x) => { const v = nombres(new RegExp(`Série ${x} : (.*)`).exec(t)[1]); return Math.max(...v) - Math.min(...v); }), g = s[0] < s[1] ? 'A' : 'B'; if (Math.max(...s) < 3 * Math.min(...s)) throw new Error('séries trop proches'); return options(q, (o) => o.startsWith(`La série ${g}, car`) && /moins dispersées/.test(o)); },
  'Utiliser une probabilité estimée par simulation': (t) => { const [n, k, m] = nombres(t); return arrondi(k / n, 2) * m; },
  // -------------------------------------------------------------- 1T2
  'Supprimer ou insérer un élément dans une liste': execute, 'Compter dans un tableau croisé en Python': execute,
  // -------------------------------------------------------------- 1T6
  'Écart entre un point et une droite d\'ajustement': (t) => { const [f] = equations(t), [x, y] = lire(t, /M\(# ; #\)/); return y - f(x); },
  'Somme des carrés des écarts': (t) => { const [f] = equations(t); return somme(points(t).map(([x, y]) => (y - f(x)) ** 2)); },
  'Comparer deux droites par les moindres carrés': (t, d, q) => { const P = points(t), S = equations(t).map((f) => somme(P.map(([x, y]) => (y - f(x)) ** 2))); return options(q, (o) => { const [k, a, b] = lire(o, /d_(\d)\$, car \$S_1 = #\$ et \$S_2 = #\$/); return a === S[0] && b === S[1] && S[k - 1] < S[2 - k]; }); },
  // -------------------------------------------------------------- 1T7
  'Lire un programme qui simule des échantillons': (t) => { const [n, M] = lire(programme(t), /frequence\((\d+)\)\s+for k in range\((\d+)\)/); return /en tout/.test(t) ? n * M : /taille/.test(t) ? n : M; },
  'Calculer l\'intervalle $[p - 2s ; p + 2s]$': (t) => { const [p, s] = lire(t, /p = #\$[^]* \$s = #\$/); return { ferme: [p - 2 * s, p + 2 * s] }; },
  'Nombre d\'échantillons attendus dans $[p - 2s ; p + 2s]$': (t) => lire(t, /N = #\$/)[0] * 95 / 100,
  'Compter les fréquences dans $[p - 2s ; p + 2s]$': (t) => { if (/```/.test(t)) return execute(t); const [p, s] = lire(t, /p = #\$[^]* \$s = #\$/), [f, n] = tableau(t), m = somme(f.map((x, i) => x * n[i])) / somme(n); if (Math.abs(Math.sqrt(somme(f.map((x, i) => n[i] * (x - m) ** 2)) / somme(n)) - s) > 0.005) throw new Error('écart type annoncé faux'); return 100 * somme(n.filter((_, i) => Math.abs(f[i] - p) <= 2 * s + 1e-9)) / somme(n); },
  // -------------------------------------------------------------- TA7
  'Encadrer une intégrale par comparaison': (t) => { const [a, b, f] = [...lire(t, /\[(\d+) ; (\d+)\]/), /mapsto ([^$]+)\$/.exec(t)[1]], v = rangs(a, b, (b - a) / 200).map((x) => reel(f, { x })); if (v.some((y, i) => i && y > v[i - 1])) throw new Error('non décroissante'); return [Math.min(...v) * (b - a), Math.max(...v) * (b - a)]; },
  'Sens de variation d\'une suite d\'intégrales': (t, d, q) => {
    const [a, b, f] = integrande(t), I = range(5, (n) => integrale((x) => reel(f, { x, n: n + 1 }), a, b, 200)), sens = I.every((v, i) => !i || v < I[i - 1]) ? 'décroissante' : I.every((v, i) => !i || v > I[i - 1]) ? 'croissante' : '?';
    return options(q, (o) => { const m = /^Elle est (\S+), car \$(.*)\$ sur/.exec(o); return !!m && m[1] === sens && rangs(a, b, (b - a) / 10).every((x) => range(4).every((n) => vrai(m[2], { x, n: n + 1 }))); });
  },
  'Suite d\'intégrales : relation de récurrence': (t) => { const [, , f] = integrande(t), [i, a, j] = lire(t, /Calculer \$I_\{(\d+)\} \+ (\d+)I_\{(\d+)\}/), I = (n) => integrale((x) => reel(f, { x, n }), 0, 1, 400); return { environ: I(i) + a * I(j) }; },
  'Encadrer le terme d\'une suite d\'intégrales': (t) => { const [a, k] = lire(t, /\{x \+ (\d+)\}.*I_\{(\d+)\} \\leqslant M'/s), J = integrale((x) => x ** k, 0, 1); return { environ: [J / (a + 1), J / a] }; },
  'Suite d\'intégrales et intégration par parties': (t) => { const [a, b, f] = integrande(t), I = (n) => integrale((x) => reel(f, { x, n }), a, b, 600), [, i, A, j] = /I_\{(\d+)\} = (.*?) \+ c\\,I_\{(\d+)\}/.exec(t); return { environ: (I(+i) - reel(A)) / I(+j) }; },
  'Majorer une suite d\'intégrales': (t) => { const [a, p] = lire(t, /par \$(\d+)\$ sur.*M_n \\leqslant #\$/s); let n = 0; while (1 / (a * (n + 1)) > p + 1e-12) n++; return n; },
  // -------------------------------------------------------------- TX1
  'Reconnaître une racine d\'un polynôme de degré 3': (t) => { const P = /P\(z\) = ([^$]+)\$/.exec(t)[1], L = nombres(/nombres (.*?),/.exec(t)[1]), r = L.filter((z) => proche(reel(P, { z }), 0)); if (r.length !== 1 || L.length !== 4) throw new Error('racines : ' + r); return r[0]; },
  'Puissance d\'un complexe par la formule du binôme': (t) => calcul(/Développer \$([^$]+)\$/.exec(t)[1], { i: [0, 1] }),
  'Factoriser un polynôme de degré 3 par z − a': (t) => { const P = /P\(z\) = ([^$]+)\$\. Le/.exec(t)[1], [a] = lire(t, /nombre \$#\$ est/), Q = (z) => reel(P, { z }) / (z - a), [c, b, u, v] = coeffs((z) => Q(z + 20)); if (!proche(u, 1, 1e-6) || Math.abs(v) > 1e-6) throw new Error('quotient'); const [y1, y2] = [Q(20) - 400, Q(21) - 441]; return { environ: [y2 - y1, y1 - 20 * (y2 - y1)] }; },
  'Résoudre une équation de degré 3 dans ℂ': (t, d, q) => { const P = /équation \$([^$]+) = 0\$/.exec(t)[1], z = q.answer.match(/-?\d+/g).map(Number); if (z[1] <= 0 || Math.hypot(...calcul(P, { z })) > 1e-9 || !proche(reel(P, { z: lire(t, /dont \$#\$ est/)[0] }), 0)) throw new Error('racine fausse'); return z; },
  'Coefficient dans un développement par le binôme': (t) => {
    const [, s, a, n] = /\(z ([+-]) (\d*)i\)\^(\d+)/.exec(t), c = [0, (s === '-' ? -1 : 1) * (a || 1)]; let P = [[1, 0]];
    for (let k = 0; k < +n; k++) { const R = range(P.length + 1, () => [0, 0]); P.forEach((v, j) => { R[j + 1] = C.add(R[j + 1], v); R[j] = C.add(R[j], C.mul(v, c)); }); P = R; }
    const v = P[+(/coefficient de \$z(?:\^(\d+))?\$/.exec(t)[1] || 1)]; if (v[1]) throw new Error('coefficient non réel'); return v[0];
  },
  // -------------------------------------------------------------- TX2
  'Racines de l\'unité et polygone régulier': (t, d) => {
    const A = dNums(/en degrés : ([\d ;]+)/.exec(d)[1]), n = A.length, rad = Math.PI / 180, M = /sommet M correspond à l'angle (\d+)/.exec(d), e = /z\^\{(\d+)\} = 1/.exec(t), p = /partie (réelle|imaginaire) strictement (positive|négative)/.exec(t);
    if (!A.every((a) => proche(Math.cos(n * a * rad), 1)) || new Set(A).size !== n || (e && +e[1] !== n) || (M && !A.includes(+M[1]))) throw new Error('angles');
    if (p) return A.filter((a) => (p[2] === 'positive' ? 1 : -1) * (p[1] === 'réelle' ? Math.cos : Math.sin)(a * rad) > 1e-9).length;
    if (/argument/.test(t)) return M[1] * rad;
    if (/valeur de \$k\$/.test(t)) { const w = C.exp([0, 2 * Math.PI / n]); let z = [1, 0]; for (let k = 0; k < n; k++) { if (Math.hypot(z[0] - Math.cos(M[1] * rad), z[1] - Math.sin(M[1] * rad)) < 1e-9) return k; z = C.mul(z, w); } }
    return n;
  },
  'Nombre de racines de l\'unité': (t) => { const [n] = lire(t, /z\^\{(\d+)\}/); return range(n).filter((k) => Math.abs(Math.sin(2 * Math.PI * k / n)) > 1e-9).length; },
  'Somme des racines de l\'unité': (t) => { const [n] = lire(t, /\\pi\}\{(\d+)\}/), [c] = lire(t, /Calculer \$#/), k = +(/\+ (\d)\(/.exec(t) || [0, 1])[1], last = +/\\omega\^\{?(\d+)\}?\)?\$\./.exec(t)[1]; let s = [c, 0]; for (let j = 1; j <= last; j++) { const u = C.exp([0, 2 * Math.PI * j / n]); s = [s[0] + k * u[0], s[1] + k * u[1]]; } if (Math.abs(s[1]) > 1e-9) throw new Error('non réel'); return s[0]; },
  'Argument d\'une racine de l\'unité': (t, d, q) => { const [n, k] = lire(t, /\\pi\}\{(\d+)\}.*\\omega\^\{(\d+)\}/), v = valeur(q.answer), a = 2 * Math.PI * k / n; if (!proche(Math.cos(v), Math.cos(a)) || !proche(Math.sin(v), Math.sin(a)) || v > Math.PI || v <= (/\]-/.test(t) ? -Math.PI : -1e-9)) throw new Error('argument faux'); return v; },
  'Linéariser un carré de cosinus ou de sinus': (t, d, q) => lineaire(t, q), 'Linéariser un cube de cosinus ou de sinus': (t, d, q) => lineaire(t, q), 'Linéariser une puissance quatrième': (t, d, q) => lineaire(t, q),
  'Racines de l\'unité communes à deux équations': (t) => { const [a, b] = lire(t, /z\^\{(\d+)\} = 1\$ et de \$z\^\{(\d+)\}/); return range(a).filter((k) => k * b % a === 0).length; },
  // -------------------------------------------------------------- TX5
  'Ordre d\'un graphe, degré d\'un sommet': (t, d) => { const g = graphe(d); return /ordre de ce/.test(t) ? g.S.length : g.E.filter((e) => e.includes(/sommet \$(\w)\$/.exec(t)[1])).length; },
  'Degrés et nombre d\'arêtes': (t) => { const [n] = lire(t, /ordre \$(\d+)\$/), D = nombres(/degrés (.*?)\./.exec(t)[1]); if (D.length !== n || !graphique(D)) throw new Error('degrés impossibles'); return somme(D) / 2; },
  'Matrice d\'adjacence d\'un graphe': (t, d) => { const g = graphe(d); return g.A[g.i(/au sommet \$(\w)\$/.exec(t)[1])]; },
  'Rendre un graphe complet': (t, d) => { const g = graphe(d); return somme(g.A.flatMap((l, i) => l.filter((v, j) => j > i && !v).map(() => 1))); },
  'Rendre un graphe connexe': (t, d) => { const g = graphe(d), vus = new Set(); let c = 0; const va = (i) => { if (!vus.has(i)) { vus.add(i); g.A[i].forEach((v, j) => v && va(j)); } }; g.S.forEach((_, i) => { if (!vus.has(i)) { c++; va(i); } }); return c - 1; },
  'Compter des chaînes dans un graphe': (t, d) => { const g = graphe(d), [, l, x, y] = /longueur \$(\d)\$ entre les sommets \$(\w)\$ et \$(\w)\$/.exec(t), va = (i, r) => (r === 0 ? +(i === g.i(y)) : somme(g.A[i].map((v, j) => (v ? va(j, r - 1) : 0)))); return va(g.i(x), +l); },
  'Image d\'un point par une matrice': (t) => { const [x, y] = lire(t, /M\(# ; #\)/); return fois(matrice(t), [[x], [y]]).flat(); },
  'Reconnaître une transformation du plan': (t, d, q) => options(q, (o) => (/pmatrix/.test(t) ? memeMatrice(matrice(t), transformation(o)) : memeMatrice(matrice(o), transformation(t)))),
  'Image d\'un point par une rotation': (t) => { const [x, y] = lire(t, /M\(# ; #\)/); return fois(transformation(t), [[x], [y]]).flat(); },
  'Appliquer deux transformations successives': (t) => { const [x, y] = lire(t, /M\(# ; #\)/), [a, b] = t.split(', puis on applique'); return fois(transformation(b), fois(transformation(a.replace(/^.*M\(/, '')), [[x], [y]])).flat(); }
};

/** Suite d'un motif : le polynôme de degré 2 au plus qui prend les trois valeurs décrites */
function motif(d) { const [a, b, c] = [1, 2, 3].map((k) => +new RegExp(`étape ${k} : (\\d+)`, 'i').exec(d)[1]); return (n) => a + (b - a) * (n - 1) + (c - 2 * b + a) * (n - 1) * (n - 2) / 2; }
/** Met entre dollars les couples d'une description, pour les lire comme dans un énoncé */
function sousDollar(d) { return d.replace(/\((-?\d+) ; (-?\d+)\)/g, '$($1 ; $2)$'); }
function croise(d) {
  const L = d.replace(/^.*?en \d+\. /, '').replace(/\.$/, '').split(' ; ').map((x) => /^(.*) : (.*) (\d+), (.*) (\d+)$/.exec(x));
  return { G: L.map((m) => m[1]), S: [L[0][2], L[0][4]], E: L.map((m) => [+m[3], +m[5]]) };
}
/** Indice de la modalité nommée dans un groupe de mots, ou -1 */
function mot(L, s) { const r = L.map((x) => s.toLowerCase().includes(x.toLowerCase().replace(/s$/, ''))); return r.filter(Boolean).length === 1 ? r.indexOf(true) : -1; }
/** Suite de degrés d'un graphe simple (Havel-Hakimi) */
function graphique(D) { let L = [...D]; while (L.length) { L.sort((a, b) => b - a); const k = L.shift(); if (k > L.length) return false; for (let i = 0; i < k; i++) if (--L[i] < 0) return false; } return true; }
/** Vérifie une linéarisation en vingt valeurs de x */
function lineaire(t, q) {
  const E = /expression \$([^$]+)\$/.exec(t)[1], F = /égale à \$([^$]+)\$/.exec(t)[1], [a, b, c] = lesValeurs(q.answer), v = c === undefined ? { a, b } : { a, b, c };
  for (let x = -3; x < 3; x += 0.31) if (!proche(reel(E, { x }), reel(F, Object.assign({ x }, v)), 1e-9)) throw new Error('linéarisation fausse');
  return c === undefined ? [a, b] : [a, b, c];
}

/** Valeur d'une réponse saisie : 3/4, -2√3, 5π/6, 0,25 */
function valeur(s) {
  const m = /^(-?)(\d+(?:,\d+)?)?(?:√(\d+))?(π)?(?:\/(\d+))?$/.exec(String(s).trim());
  if (!m || (!m[2] && !m[3] && !m[4])) throw new Error('réponse illisible : ' + s);
  return (m[1] ? -1 : 1) * (m[2] ? +m[2].replace(',', '.') : 1) * (m[3] ? Math.sqrt(+m[3]) : 1) * (m[4] ? Math.PI : 1) / (m[5] || 1);
}
function lesValeurs(s) { return s.replace(/^\(|\)$/g, '').split(' ; ').map(valeur); }

/** Compare la réponse du générateur au recalcul ; renvoie un message d'erreur ou null */
function compare(q, w) {
  const a = q.answer;
  if (w && w.bons) { if (q.type !== 'mcq') return 'QCM attendu'; const n = w.bons.filter(Boolean).length; return n !== 1 ? `${n} options justes : ${JSON.stringify(q.options)}` : w.bons[q.correctIndex] && a === q.options[q.correctIndex] ? null : 'mauvaise option marquée juste'; }
  if (w && w.fn) { const f = (x) => reel(a, { n: x }); return [1, 2, 5, 9].every((x) => proche(f(x), w.fn(x))) ? null : `expression ${a} fausse`; }
  if (w && w.droite) { const f = (x) => reel(a.replace(/^y=/, '').replace(/,/g, '{,}').replace(/(-?\d+)\/(\d+)/g, (m, x1, d) => `${x1 < 0 ? '-' : ''}\\frac{${Math.abs(x1)}}{${d}}`), { x }); return [0, 1, 3].every((x) => proche(f(x), w.droite[0] * x + w.droite[1])) ? null : `équation ${a}, attendu ${w.droite}`; }
  if (w && w.ferme) { const m = /^\[([^;]+);([^\]]+)\]$/.exec(a); return m && proche(valeur(m[1]), w.ferme[0]) && proche(valeur(m[2]), w.ferme[1]) ? null : `intervalle ${a}, attendu ${w.ferme}`; }
  if (w && w.ensemble) {
    const I = a.split('∪').map((x) => /^\](.+);(.+)\[$/.exec(x)).map((m) => [m[1] === '-∞' ? -1e9 : +m[1], m[2] === '+∞' ? 1e9 : +m[2]]);
    const x = rangs(-14, 14, 0.25).find((v) => I.some(([u, t]) => v > u && v < t) !== w.ensemble(v)); return x === undefined ? null : `ensemble ${a} faux en x = ${x}`;
  }
  const e = w && w.environ !== undefined ? 1e-5 : 1e-9, v = w && w.environ !== undefined ? w.environ : w;
  if (Array.isArray(v)) { const r = lesValeurs(a); return r.length === v.length && r.every((x, i) => proche(x, v[i], e)) ? null : `réponse ${a}, recalcul ${v}`; }
  return typeof v === 'number' && proche(valeur(a), v, e) ? null : `réponse ${a}, recalcul ${v}`;
}

/** Le dessin correspond-il à sa description ? Renvoie un message d'erreur ou null */
function dessin(svg, d) {
  const bal = (n) => [...svg.matchAll(new RegExp(`<${n} ([^>]*)>`, 'g'))].map((m) => Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((k) => [k[1], Number.isNaN(+k[2]) ? k[2] : +k[2]])));
  const lignes = bal('line'), ronds = bal('circle'), rects = bal('rect'), textes = [...svg.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map((m) => [+m[1], +m[2], m[3]]);
  const [, , W, H] = /viewBox="([^"]*)"/.exec(svg)[1].split(' ').map(Number), dehors = [...lignes.flatMap((l) => [[l.x1, l.y1], [l.x2, l.y2]]), ...ronds.map((c) => [c.cx, c.cy]), ...rects.flatMap((r) => [[r.x, r.y], [r.x + r.width, r.y + r.height]]), ...textes].find(([x, y]) => x < 0 || y < 0 || x > W || y > H);
  if (dehors) return `élément hors du cadre : ${dehors}`;
  const coupe = (s, a, x) => (a === 'middle' ? [x - s.length * 3.6, x + s.length * 3.6] : a === 'start' ? [x, x + s.length * 7.2] : [x - s.length * 7.2, x]);
  for (const m of svg.matchAll(/<text x="([\d.-]+)"[^>]*text-anchor="(\w+)"[^>]*>([^<]*)</g)) { const [g, r] = coupe(m[3], m[2], +m[1]); if (g < -2 || r > W + 2) return `texte coupé : ${m[3]}`; }
  if (/^Motif/.test(d)) {
    const att = [1, 2, 3].reduce((s, k) => s + +new RegExp(`étape ${k} : (\\d+)`, 'i').exec(d)[1], 0), vus = /allumettes/.test(d) ? new Set(lignes.map((l) => [[l.x1, l.y1], [l.x2, l.y2]].sort((a, b) => a[0] - b[0] || a[1] - b[1]).join())) : new Set(ronds.filter((c) => c.r === 4).map((c) => `${c.cx},${c.cy}`));
    return vus.size === att && (/points/.test(d) || lignes.length === att) ? null : `${vus.size} éléments dessinés, ${att} décrits`;
  }
  if (/en barres/.test(d)) {
    const pas = +/gradué de (\d+)/.exec(d)[1], v = [...d.replace(/^.*?en \d+\. /, '').matchAll(/ (\d+)(?=[ ,.;]|$)/g)].map((m) => +m[1]), barres = rects.filter((r) => r.width > 20), noms = /^Diagramme en barres croisant/.test(d);
    const valeurs = noms ? v : effectifs(d).map((x) => x[1]);
    return barres.length === valeurs.length && barres.every((r, i) => Math.abs(r.height / 22 * pas - valeurs[i]) < 0.02) ? null : 'hauteur des barres';
  }
  if (/secteurs/.test(d)) {
    const P = [...svg.matchAll(/M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) A [\d.]+ [\d.]+ 0 0 1 ([\d.]+) ([\d.]+) Z/g)].map((m) => m.slice(1).map(Number)), a = angles(d);
    return P.length === a.length && P.every(([x, y, x1, y1, x2, y2], i) => { const t = (Math.atan2(y2 - y, x2 - x) - Math.atan2(y1 - y, x1 - x)) * 180 / Math.PI; return Math.abs((t + 360) % 360 - a[i][1]) < 0.1 && a[i][1] < 180; }) ? null : 'angle des secteurs';
  }
  if (/^Graphe non/.test(d)) {
    const g = graphe(d), noms = textes.filter((x) => g.S.includes(x[2])), S = g.S.map((s) => { const [x, y] = noms.find((n) => n[2] === s); return ronds.reduce((m, c) => (Math.hypot(c.cx - x, c.cy - y) < Math.hypot(m.cx - x, m.cy - y) ? c : m)); });
    const E = lignes.map((l) => [[l.x1, l.y1], [l.x2, l.y2]].map(([x, y]) => g.S[S.findIndex((c) => Math.hypot(c.cx - x, c.cy - y) < 0.1)]).sort().join(''));
    return ronds.length === g.S.length && E.sort().join() === [...g.E].sort().join() ? null : 'arêtes dessinées';
  }
  return null;
}

// ---------------------------------------------------------------- Tirages
const erreurs = new Map();
const err = (id, msg, q) => { const k = `${id} · ${msg.replace(/-?\d+/g, '#').slice(0, 90)}`; if (!erreurs.has(k)) erreurs.set(k, { n: 0, msg: `${id} · ${msg}`, q }); erreurs.get(k).n++; };
const page = read('index.html'), bundles = JSON.parse(page.match(/<script[^>]*id="level-bundles"[^>]*>([\s\S]*?)<\/script>/)[1]);
const socle = [...page.matchAll(/<script[^>]+src="(js\/data\/chapters[^"?]*)/g)].map((x) => x[1]).concat('js/geometryFigures.js', 'js/scratchRenderer.js', 'js/generatorsCore.js', 'js/adaptiveEngine.js');
const kCtx = { console };
kCtx.window = kCtx; kCtx.self = kCtx;
vm.runInNewContext(read('vendor/katex/katex.min.js'), kCtx);
const katex = kCtx.katex, TITRES = {}, vusTitres = new Set();
let total = 0, egalites = 0;

/** Contrôle les relations numériques d'une formule de corrigé */
const relations = (id, tex, q) => {
  const m = tex.replace(/\\begin\{pmatrix\}[\s\S]*?\\end\{pmatrix\}/g, '?').split(/(\\leqslant|\\geqslant|\\neq|\\approx|=|<|>)/), ctx = /^TX[12]$/.test(id) ? { i: [0, 1] } : {};
  const libre = /Linéariser/.test(q.title) ? { x: 0.7, i: [0, 1] } : /Position relative/.test(q.title) ? { x: 1.37 } : /formule explicite/.test(q.title) ? { n: 7 } : /Factoriser/.test(q.title) ? { z: 1.7, b: +q.answer.match(/-?\d+/)[0], c: +q.answer.match(/; (-?\d+)/)[1] } : {};
  const val = (s) => { try { return calcul(s, Object.assign({}, ctx, libre)); } catch (e) { return null; } };
  const V = m.map((s, i) => (i % 2 ? s : val(s)));
  for (let i = 1; i < V.length; i += 2) {
    const [a, op, b] = [V[i - 1], V[i], V[i + 1]]; if (!a || !b) continue;
    if (Object.keys(libre).length && op !== '=' && op !== '\\approx') continue;
    if (op === '=' && /[xzn]/.test(m[i - 1]) && !/[xzn]/.test(m[i + 1])) continue;
    egalites++;
    const dec = (/\{,\}(\d+)/.exec(m[i + 1]) || ['', ''])[1].length, ok = op === '=' ? proche(a[0], b[0]) && proche(a[1], b[1]) : op === '\\approx' ? Math.abs(a[0] - b[0]) <= 0.5001 * 10 ** -dec : OPS[op](a[0], b[0]);
    if (!ok) err(id, `relation fausse dans le corrigé : ${m[i - 1]}${op}${m[i + 1]}`, q);
  }
};

for (const level of ['2nde', '1ere', '1tc', '1techno', 'tale']) {
  const w = createSandbox(), fichiers = bundles[level].map((u) => u.split('?')[0]);
  w.console = { log() {}, warn() {}, info() {}, error() {} };
  if (!fichiers.includes(FICHIER)) fichiers.push(FICHIER);
  for (const f of [...socle, ...fichiers]) vm.runInContext(read(f), w, { filename: f });
  const G = w.MathsGenerators, E = w.MathsAdaptiveEngine;
  for (const c of w.MATHS_CHAPTERS.filter((x) => x.level === level && PALIERS[x.id])) {
    const id = c.id, gen = G['complement_' + id];
    if (ONLY.length && !ONLY.includes(id)) continue;
    TITRES[id] = {};
    if (typeof gen !== 'function') { err(id, 'méthode absente'); continue; }
    for (const tier of [1, 2, 3, 4]) {
      const enonces = new Set();
      if (!PALIERS[id].includes(tier)) { if (gen.call(G, tier) !== null) err(id, `palier ${tier} non prévu`); continue; }
      for (let i = 0; i < N * 3; i++) {
        let q;
        try { q = G.shuffleMcq(G._polishQuestion(gen.call(G, tier))); } catch (e) { err(id, `exception au palier ${tier} : ${e.stack.slice(0, 200)}`); continue; }
        if (!q) { err(id, `rien au palier ${tier}`); continue; }
        total++;
        const svg = (/<svg[\s\S]*?<\/svg>/.exec(q.statement) || [''])[0], label = (/aria-label="([^"]*)"/.exec(svg) || ['', ''])[1], texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/, '');
        vusTitres.add(q.title);
        if (!TITRES[id][q.title]) TITRES[id][q.title] = new Set();
        if (SAMPLES && !TITRES[id][q.title].has(tier)) console.log(`\n### ${id} palier ${tier} — ${q.title} · ${q.skill}\n${label ? `[${label}]\n` : ''}${texte.trim()}\n${q.options ? q.options.map((o, k) => `  ${k === q.correctIndex ? '*' : '-'} ${o}`).join('\n') : `→ ${q.answer}`}\n1) ${q.hint1}\n2) ${q.hint2}\n${q.solution}`);
        TITRES[id][q.title].add(tier);
        enonces.add(texte + label);
        // Forme
        const champs = [q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution, q.answer, ...(q.options || [])], tout = [q.title, texte, q.hint1, q.hint2, q.solution, ...(q.options || [])].join('\n');
        const mauvais = /.{0,20}(?:undefined|NaN|\bnull\b|(?<![\p{L}])(?:de|le|la|que|ne|se) (?=[aeéèêiou]\p{L})|\[object|Infinity|[+-] [+-]|\d\.\d|(?<![\d}{,\\])\b1[xzn]\b|\$\$).{0,12}/u.exec(tout.replace(/```[\s\S]*?```|`[^`]*`/g, ''));
        if (champs.some((x) => typeof x !== 'string' || !x)) err(id, 'champ manquant', q);
        if (mauvais) err(id, `texte mal formé : ${mauvais[0]}`, q);
        if (/[^\s\u00a0][;:?!](?=\s|$)/.test(tout.replace(/```[\s\S]*?```|`[^`]*`|\|:.*\||\$[^$]*\$/g, ' ') .replace(/  +/g, ' '))) err(id, 'espace manquante avant une ponctuation double', q);
        if (tout.split('$').length % 2 === 0) err(id, 'dollars impairs', q);
        for (const m of tout.replace(/```[\s\S]*?```|`[^`]*`/g, '').matchAll(/\$([^$]+)\$/g)) { try { katex.renderToString(m[1], { throwOnError: true, strict: (code) => (code === 'unicodeTextInMathMode' ? 'error' : 'ignore') }); } catch (e) { err(id, `KaTeX : ${m[1]}`, q); } }
        for (const m of `${q.hint1}\n${q.hint2}\n${q.solution}`.matchAll(/\$([^$]+)\$/g)) relations(id, m[1], q);
        if (E.formatSolutionWithInitialExpr(q.statement, q.solution) !== q.solution) err(id, `corrigé modifié à l'affichage : ${E.formatSolutionWithInitialExpr(q.statement, q.solution).slice(0, 160)}`, q);
        hintIssues(q).filter((h) => h.kind !== 'INDICE_OBJET_ETRANGER').forEach((h) => err(id, `${h.kind} ${h.msg} (${q.title})`, q));
        if (svg) {
          if (!label || !/role="img"/.test(svg)) err(id, 'figure sans description', q);
          if (/\n\s*\n|\sid=|\son\w+=|<script/.test(svg)) err(id, 'figure : ligne vide, identifiant ou attribut interdit', q);
          if (/(?:fill|stroke)="(?!none|var\(--(?:text-main|text-muted|primary|fig-rouge), #\w{6}\)")/.test(svg)) err(id, 'figure : couleur fixe', q);
          const pb = dessin(svg, label); if (pb) err(id, `figure : ${pb}`, q);
        }
        // Réponse
        let att;
        try { if (!VERIFIER[q.title]) throw new Error('aucun vérificateur pour ce titre'); att = compare(q, VERIFIER[q.title](texte, label, q)); } catch (e) { att = `vérificateur : ${e.message}`; }
        if (att) err(id, `${q.title} : ${att}`, q);
        if (q.type === 'mcq') { if (q.options.length !== 4 || new Set(q.options).size !== 4) err(id, `options en double : ${q.options}`, q); continue; }
        if (/irréductible/.test(q.statement)) for (const m of q.answer.matchAll(/(\d+)\/(\d+)/g)) if (pgcd(+m[1], +m[2]) !== 1) err(id, 'fraction non irréductible', q);
        const juste = (s) => { const r = E.validateAnswer(s, Object.assign({ chapterId: id, tier }, q)); return r === true || !!(r && (r.isCorrect || r.correct)); };
        if (!juste(q.answer)) err(id, `réponse attendue refusée : ${q.answer} (${q.title})`, q);
        const faux = q.answer.replace(/\d+/, (x) => String(+x + 1));
        if (faux !== q.answer && juste(faux)) err(id, `réponse fausse acceptée : ${faux} pour ${q.answer} (${q.title})`, q);
      }
      if (enonces.size < 12) err(id, `peu de variété au palier ${tier} : ${enonces.size} énoncés`);
    }
    // Un titre du chapitre ne doit pas déjà servir ailleurs dans ses générateurs
    if (!ONLY.length || SAMPLES) { const saved = gen; G['complement_' + id] = undefined; for (let i = 0; i < 160; i++) { const q = G.generateForChapter(id, 1 + i % 4); if (q && TITRES[id][q.title]) err(id, `titre déjà utilisé dans le chapitre : ${q.title}`); } G['complement_' + id] = saved; }
  }
}
if (!ONLY.length) {
  Object.keys(PALIERS).filter((id) => !TITRES[id]).forEach((id) => err(id, 'chapitre non testé'));
  Object.keys(VERIFIER).filter((t) => !vusTitres.has(t)).forEach((t) => err(t, 'titre jamais tiré'));
}
console.log(`Compléments du lycée : ${Object.keys(TITRES).length} chapitres, ${vusTitres.size} familles, ${total} questions recalculées, ${egalites} relations vérifiées dans les corrigés.`);
if (erreurs.size) {
  [...erreurs.values()].slice(0, 40).forEach((e) => console.log(`✗ ${e.msg} (${e.n} fois)${e.q ? `\n    ${e.q.statement.replace(/<svg[\s\S]*aria-label="([^"]*)"[\s\S]*<\/svg>/, '[$1]').replace(/\n+/g, ' | ').slice(0, 420)}` : ''}`));
  process.exit(1);
}
console.log('✓ Tout est cohérent.');
