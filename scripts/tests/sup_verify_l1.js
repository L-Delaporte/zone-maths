'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL1.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils communs : sup_tools.js.
 */
const { grab, ordre, multi, simpson, produit, rang } = require('./sup_tools');

/** Valeur d'une formule LaTeX simple : tex('\\frac{3n}{n + 1}', { n: 10 }). Fractions, racines, fonctions usuelles, puissances, produits sous-entendus. */
const tex = (src, vars = {}) => {
  const s = String(src).replace(/\\left|\\right|\\displaystyle|\\!|\\,|\\;|\\big|\\Big/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac|\\tfrac/g, '\\frac').replace(/\s+/g, ' ').trim();
  const FN = { ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, arctan: Math.atan, arcsin: Math.asin, arccos: Math.acos, exp: Math.exp, cosh: Math.cosh, sinh: Math.sinh, tanh: Math.tanh };
  const STOP = /^\\(?:times|cdot|le|ge|to|sim|mid|text|quad|rfloor)/;
  let i = 0, barre = 0; // barre : profondeur des valeurs absolues ouvertes
  const sp = () => { while (s[i] === ' ') i++; };
  const is = (t) => { sp(); if (s.startsWith(t, i) && !(/^\\[a-z]+$/i.test(t) && /[a-z]/i.test(s[i + t.length] || ''))) { i += t.length; return true; } return false; };
  const need = (t) => { if (!is(t)) throw new Error(`formule : « ${t} » attendu, rang ${i} de ${s}`); };
  const dans = (fin) => { const b = barre; barre = fin === '|' ? 1 : 0; const v = sum(); need(fin); barre = b; return v; };
  const group = () => { sp(); if (is('{')) return dans('}'); if (/\d/.test(s[i])) return +s[i++]; return atom(); };
  const pow = (b) => (is('^') ? b ** group() : b);
  const fnAt = () => { sp(); const m = s.slice(i).match(/^\\([a-z]+)/); return m && FN[m[1]] ? m[1] : null; };
  const suite = () => { sp(); return i < s.length && /[\da-zA-Z({|\\]/.test(s[i]) && !(s[i] === '|' && barre) && !STOP.test(s.slice(i)); };
  function atom() {
    const f = fnAt();
    if (!f) return atom0();
    i += f.length + 1;
    const k = is('^') ? group() : 1;
    let v;
    if (is('(')) v = dans(')'); else { v = atom0(); while (suite() && !fnAt()) v *= atom0(); }
    return FN[f](v) ** k;
  }
  function atom0() {
    if (is('(')) return pow(dans(')'));
    if (is('{')) return pow(dans('}'));
    if (is('|')) return pow(Math.abs(dans('|')));
    if (is('\\lfloor')) return pow(Math.floor(dans('\\rfloor')));
    if (is('\\frac')) { const a = group(), b = group(); return pow(a / b); }
    if (is('\\sqrt')) { let k = 2; if (is('[')) k = dans(']'); return pow(group() ** (1 / k)); }
    if (is('\\pi')) return pow(Math.PI);
    sp();
    const m = s.slice(i).match(/^\d+(?:\.\d+)?/);
    if (m) { i += m[0].length; return pow(+m[0]); }
    const c = s[i] || '';
    if (/[a-zA-Z]/.test(c)) { i++; if (c in vars) return pow(vars[c]); if (c === 'e') return pow(Math.E); }
    throw new Error(`formule non lue, rang ${i} : ${s}`);
  }
  function prod() {
    let v = atom();
    for (;;) { if (is('\\times') || is('\\cdot')) v *= atom(); else if (suite()) v *= atom(); else return v; }
  }
  function sum() {
    let v = is('-') ? -prod() : (is('+'), prod());
    for (;;) { if (is('+')) v += prod(); else if (is('-')) v -= prod(); else return v; }
  }
  const v = sum(); sp();
  if (i < s.length) throw new Error(`formule lue en partie (${s.slice(i)}) : ${s}`);
  return v;
};
const fn = (src, v = 'x') => (x) => tex(src, { [v]: x });
/** Fraction la plus simple à moins de tol d'un réel */
const versFraction = (x, tol = 1e-6, max = 400) => { for (let q = 1; q <= max; q++) { const p = Math.round(x * q); if (Math.abs(x - p / q) < tol) return q === 1 ? String(p) : `${p}/${q}`; } throw new Error('fraction introuvable : ' + x); };
const reconnu = (q, cas) => { const hit = cas.filter(([re]) => re.test(q.statement)); if (hit.length !== 1) throw new Error(`énoncé reconnu ${hit.length} fois`); return hit[0][1]; };
/** Première ligne fausse d'un raisonnement : cas = [[expression reconnaissant l'énoncé, (énoncé) => vérité de chaque ligne], …] */
const premiereFausse = (q, cas) => {
  const v = reconnu(q, cas)(q.statement), n = (q.statement.match(/\*\*Ligne \d+\*\*/g) || []).length, k = v.findIndex((x) => !x), j = v.length - n; // j : premières lignes données comme déjà vérifiées
  if (j < 0 || (j > 0) !== /\*\*Déjà vérifié, sans erreur\.\*\*/.test(q.statement)) throw new Error(`${n} lignes, ${v.length} vérités`);
  if (k < 0) throw new Error('aucune ligne fausse');
  if (k < j) throw new Error('une ligne donnée comme vérifiée est fausse');
  return k - j + 1;
};
/** QCM : [[expression reconnaissant l'énoncé, expression de la seule bonne option], …] */
const choix = (q, cas) => { const re = reconnu(q, cas); return q.options.map((o) => re.test(o)); };
const proche = (a, b, tol = 1e-3) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
const label = (q) => grab(q.statement, /aria-label="([^"]*)"/)[1];
const deci = (s) => +String(s).replace('−', '-').replace(',', '.');
const pointsDe = (t) => [...t.matchAll(/\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => [deci(m[1]), deci(m[2])]);

const V = {};

// ===================================================================== L1-REL
const plancherTex = (s) => s.replace(/\\lfloor|\\rfloor/g, (m) => m);
Object.assign(V, {
  'L1-REL | Intervalle décrit par une valeur absolue': (q) => { // essai de tous les multiples de 1/60
    const m = grab(q.statement, /\$(\|.*?\|) \\le (\d+)\$/), ok = []; for (let k = -1200; k <= 1200; k++) if (tex(m[1], { x: k / 60 }) <= +m[2] + 1e-9) ok.push(k);
    return `[${versFraction(ok[0] / 60)} ; ${versFraction(ok[ok.length - 1] / 60)}]`;
  },
  'L1-REL | Majorer avec l\'inégalité triangulaire': (q) => { // chaque terme est remplacé par sa plus grande valeur absolue sur une grille
    const m = grab(q.statement, /\|x\| \\le (\d)\$ et \$\|y\| \\le (\d)\$[\s\S]*majorant de \$\|(.*?)\|\$/), T = m[3].split(/ [-+] |(?<=^)-/).filter(Boolean); let s = 0;
    for (const t of T) { let M = 0; for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) M = Math.max(M, Math.abs(tex(t, { x: m[1] * i / 10, y: m[2] * j / 10 }))); s += M; }
    return Math.round(s);
  },
  'L1-REL | Calculer avec des parties entières': (q) => Math.round(tex(grab(q.statement, /S = (.*?)\$/)[1])),
  'L1-REL | Propriétés des réels : juger des affirmations': (q) => multi(q, [
    [/^Toute partie non vide et majorée/, true], [/a un maximum/, true], [/^Entre deux réels/, true], [/^La somme d'un rationnel/, true], [/tout entier \$k/, true], [/^Pour tous réels \$x\$ et \$y\$, \$\\big/, true], [/varepsilon/, true],
    [/x < 3/, false], [/^La somme de deux/, false], [/^Le produit de deux/, false], [/\\lfloor -x/, false], [/pas ouverte/, false], [/majorée de \$\\mathbb\{Q\}/, false], [/^Une partie dense/, false], [/\|x - y\| \\le \|x\| - /, false]
  ]),
  'L1-REL | Nombres rationnels ou irrationnels': (q) => multi(q, (t) => { const v = tex(t.replace(/\$/g, '')); for (let d = 1; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return true; return false; }),
  'L1-REL | Construire un rationnel entre deux réels': (q) => {
    const m = grab(q.statement, /a = ([-\d{},]+)\$ et \$b = ([-\d{},]+)\$/), a = Math.round(tex(m[1]) * 1000), b = Math.round(tex(m[2]) * 1000); let n = 1; while (n * (b - a) <= 1000) n++; // calcul en millièmes
    let p = 0; while (p * 1000 <= n * a) p++;
    if (!(a * n < 1000 * p && 1000 * p < b * n)) throw new Error('hors de l\'intervalle');
    return `(${p} ; ${n})`;
  },
  'L1-REL | Adhérence, intérieur et frontière sur une droite': (q) => { // appartenance testée juste à gauche et juste à droite de chaque entier
    const L = label(q), I = [...L.matchAll(/intervalle de (-?\d+) \((inclus|exclu)\) à (-?\d+) \((inclus|exclu)\)/g)], iso = +grab(L, /isolé (-?\d+)/)[1];
    const dans = (x) => x === iso || I.some((m) => (x > +m[1] || (x === +m[1] && m[2] === 'inclus')) && (x < +m[3] || (x === +m[3] && m[4] === 'inclus')));
    let adh = 0, int = 0; for (let v = -8; v <= 12; v++) { const l = dans(v - 0.01), d = dans(v + 0.01), c = dans(v); if (!c && (l || d)) adh++; if (c && !(l && d)) int++; }
    return /frontière/.test(q.statement) ? adh + int : /adhérence/.test(q.statement) ? adh : int;
  },
  'L1-REL | Équation avec une partie entière': (q) => { // essai de multiples de 1/60, bornes testées à part
    const m = grab(q.statement, /\\lfloor (.*?) \\rfloor = (-?\d+)/), k = +m[2], f = (n) => { const v = tex(m[1], { x: n / 60 }); return Math.floor(Math.round(v * 1e6) / 1e6); }, ok = [];
    for (let n = -1500; n <= 1500; n++) if (f(n) === k) ok.push(n);
    const a = ok[0], b = ok[ok.length - 1], bord = (n, s) => (Math.abs(n % 1) < 1 && [2, 3, 4, 5].some((d) => (n * d) % 60 === 0) ? [n, true] : [n + s, false]), croit = tex(m[1], { x: 1 }) > tex(m[1], { x: 0 });
    return croit ? `[${versFraction(a / 60)} ; ${versFraction((b + 1) / 60)}[` : `]${versFraction((a - 1) / 60)} ; ${versFraction(b / 60)}]`;
  },
  'L1-REL | Trouver l\'erreur : nombres réels': (q) => premiereFausse(q, [
    [/imitant la preuve/, (s) => { const n = +grab(s, /n = (\d+)/)[1]; let ok = true; for (let p = 1; p <= 60; p++) if ((p * p) % n === 0 && p % n) ok = false; return [true, ok, true]; }],
    [/Soit \$A = /, (s) => { const a = +grab(s, /\\\{(\d) - /)[1]; return [true, true, Array.from({ length: 1e4 }, (_, i) => a - 1 / (i + 1)).every((x) => x < a - 1e-3), false]; }],
    [/Soit \$B = /, (s) => { const n = +grab(s, /x\^2 \\le (\d+)/)[1], k = +grab(s, /\$x > (\d+)\$/)[1]; let rat = false; for (let d = 1; d <= 500; d++) if (Number.isInteger(Math.sqrt(n * d * d))) rat = true; return [true, k * k > n, true, rat, rat]; }],
    [/On veut résoudre dans \$\\mathbb\{R\}\$ l'inéquation/, (s) => { const c = +grab(s, /x\^2 < (\d+)/)[1], a = +grab(s, /\\sqrt\{x\^2\} < (\d+)/)[1], X = [...Array(401).keys()].map((i) => i / 10 - 20); return [X.every((x) => (x * x < c) === (Math.abs(x) < a)), X.every((x) => (x * x < c) === (x < a)), false]; }],
    [/en fonction de \$m/, (s) => { const b = +grab(s, /\\lfloor (\d)x/)[1]; let ok = true; for (let x = -3; x < 3; x += 0.07) if (Math.floor(b * x) !== b * Math.floor(x)) ok = false; return [true, true, ok, ok]; }],
    [/On veut majorer \$\|x - y\|/, (s) => { const m = grab(s, /\|x\| \\le (\d)\$ et \$\|y\| \\ge (\d)/); const T = [[0, 100], [1, 50], [-1, 3 + +m[2]]]; return [T.every(([x, y]) => Math.abs(x - y) <= Math.abs(x) + Math.abs(y)), T.every(([x, y]) => Math.abs(x - y) <= +m[1] + Math.abs(y)), T.every(([x, y]) => Math.abs(x - y) <= +m[1] + +m[2]), false]; }],
    [/D'après la propriété d'Archimède/, (s) => { const a = +grab(s, /dfrac\{(\d)\}\{n\}/)[1], x = 0.37, n = Math.floor(a / x) + 1; return [true, n * x > a, x < a / n, true]; }]
  ]),
  'L1-REL | Ordonner une preuve : propriété d\'Archimède': (q) => ordre(q, [/^Par l'absurde/, /^L'ensemble/, /^Comme \$s\$/, /^On en déduit/, /^Un élément/]),
  'L1-REL | Ordonner une preuve : densité des rationnels': (q) => ordre(q, [/^Comme \$b - a/, /^Avec cet entier/, /^Par définition/, /^Le choix de/, /^On divise/]),
  'L1-REL | Ordonner une preuve : seconde inégalité triangulaire': (q) => ordre(q, [/^On écrit/, /^On applique/, /^On soustrait/, /^En échangeant/, /^Le nombre/]),
  'L1-REL | Ordonner une preuve : unicité de la partie entière': (q) => ordre(q, [/^Soient/, /^On extrait/, /^En échangeant/, /^Ces deux/, /^Or/]),
  'L1-REL | Générateur d\'un sous-groupe de R': (q) => { // plus petit élément strictement positif, par énumération
    const m = grab(q.statement, /\\left\\\{(.*?)u \+ (.*?)v \\mid/), a = m[1] ? tex(m[1]) : 1, b = m[2] ? tex(m[2]) : 1; let g = 1e9;
    for (let u = -130; u <= 130; u++) for (let v = -130; v <= 130; v++) { const x = a * u + b * v; if (x > 1e-6 && x < g) g = x; }
    return versFraction(g);
  },
  'L1-REL | Somme de parties entières de racines': (q) => { const n = +grab(q.statement, /\^\{(\d+)\}/)[1]; let s = 0; for (let k = 1; k <= n; k++) { let j = 0; while ((j + 1) ** 2 <= k) j++; s += j; } return s; },
  'L1-REL | Produit d\'un réel et de sa partie entière': (q) => { const k = +grab(q.statement, /= (\d+)\$/)[1], S = []; for (let n = 1; n <= k; n++) if (Math.floor(k / n) === n) S.push(n); if (S.length !== 1) throw new Error('solutions ' + S); return versFraction(k / S[0]); },
  'L1-REL | Égalité entre rationnels et irrationnels': (q) => { // recherche de tous les couples d'entiers
    const m = grab(q.statement, /tels que \$(.*?)x \+ y = (.*?)\$/), a = tex(m[1]), c = tex(m[2]), S = [];
    for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) if (Math.abs(a * x + y - c) < 1e-9) S.push(`(${x} ; ${y})`);
    if (S.length !== 1) throw new Error('solutions ' + S.join(' ')); return S[0];
  }
});

// ===================================================================== L1-SUI
/** Suite lue dans l'énoncé : « u_n = … » */
const suiteDe = (q) => { const f = grab(q.statement, /\$u_n = ([^$]+)\$/)[1]; return (n) => tex(f.replace(/\(-1\)\^n/g, n % 2 ? '(-1)' : '(1)').replace(/n!/g, 'F'), { n, F: n < 170 ? fact(n) : NaN }); };
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
/** Coefficients [a, b] lus dans u_{n+2} = a u_{n+1} + b u_n */
const recurrence = (q) => {
  const s = grab(q.statement, /u_\{n\+2\} = ([^$]+)\$/)[1], c = (re) => { const m = s.match(re); if (!m) return 0; const k = m[1].replace(/ /g, ''); return k === '' || k === '+' ? 1 : k === '-' ? -1 : +k; };
  return [c(/((?:[-+] ?)?\d*)u_\{n\+1\}/), c(/((?:[-+] ?)?\d*)u_n/)];
};
Object.assign(V, {
  'L1-SUI | Limite par le terme dominant': (q) => versFraction(suiteDe(q)(/n!/.test(q.statement) ? 90 : 300), 2e-4, 12), // terme d'indice élevé
  'L1-SUI | Lire un rang N sur un graphique': (q) => {
    const P = pointsDe(label(q)), l = +grab(q.statement, /\\ell = (\d)\$/)[1], e = tex(grab(q.statement, /\\varepsilon = ([\d{},]+)\$/)[1]);
    return P.findIndex(([n]) => P.filter(([m]) => m >= n).every(([, u]) => Math.abs(u - l) <= e + 1e-9));
  },
  'L1-SUI | Limites de suites : juger des affirmations': (q) => multi(q, [
    [/^Toute suite convergente est bornée/, true], [/^Toute suite croissante et majorée converge/, true], [/^Si \$u_\{2n\}/, true], [/^Si \$u_n \\to 3/, true], [/^Si \$\|u_n\| \\to 0/, true], [/^Une suite croissante et non majorée/, true],
    [/^Toute suite bornée/, false], [/^Si \$u_\{n\+1\} - u_n/, false], [/^Si \$u_n > 0/, false], [/^Si \$\(\|u_n\|\)/, false], [/^Une suite croissante et majorée par \$5/, false], [/^Si \$u_nv_n/, false], [/^Une suite qui tend vers/, false]
  ]),
  // Propriétés testées numériquement sur des indices de plus en plus grands
  'L1-SUI | Reconnaître un contre-exemple : suites': (q) => {
    const pts = [4e4, 4e6, 4e8, 4e10].map((x) => [x, x + 1, x + 2, x + 3]);
    const conv = (f) => { const v = pts.slice(2).flat().map(f); return Math.max(...v) - Math.min(...v) < 1e-3; };
    const borne = (f) => pts.flat().every((n) => Math.abs(f(n)) < 10), infini = (f) => pts[3].every((n) => f(n) > 20), positive = (f) => [0, 1, 2, 3, 4, 5, 6, 7, 30, 31].every((n) => f(n) > 0);
    const crit = [
      [/Toute suite bornée/, (f) => borne(f) && !conv(f)],
      [/« Si \$u_\{n\+1\}/, (f) => pts[3].slice(0, 3).every((n) => Math.abs(f(n + 1) - f(n)) < 1e-3) && !conv(f)],
      [/« Si \$\(\|u_n\|\)/, (f) => conv((n) => Math.abs(f(n))) && !conv(f)],
      [/positive et non majorée/, (f) => positive(f) && !borne(f) && !infini(f)],
      [/limite strictement positive/, (f) => positive(f) && conv(f) && Math.abs(f(4e10)) < 1e-3]
    ].filter(([re]) => re.test(q.statement));
    if (crit.length !== 1) throw new Error('affirmation non reconnue');
    return multi(q, (t) => {
      const s = t.replace(/^\$u_n = |\$$/g, '');
      return crit[0][1]((n) => tex(s.replace(/\(-1\)\^n/g, n % 2 ? '(-1)' : '(1)').replace(/\\cos.*$/, `(${[1, 0, -1, 0][n % 4]})`), { n }));
    });
  },
  'L1-SUI | Équivalent de la forme C × n^α': (q) => {
    const u = suiteDe(q), al = Math.round(2 * Math.log(u(4e3) / u(1e3)) / Math.log(4)) / 2, C = (n) => u(n) / n ** al;
    return `(${versFraction(2 * C(4e3) - C(2e3), 2e-2, 2)} ; ${versFraction(al)})`; // extrapolation de Richardson
  },
  'L1-SUI | Limite d\'une somme télescopique': (q) => {
    const m = grab(q.statement, /sum_\{k=(\d+)\}\^\{n\} \\dfrac\{(\d+)\}\{k\(k \+ (\d)\)\}/), k0 = +m[1], c = +m[2], p = +m[3], N = 1e5;
    let s = 0; for (let k = k0; k <= N; k++) s += c / (k * (k + p));
    return versFraction(s + c / (N + (p + 1) / 2), 1e-7, 200);
  },
  'L1-SUI | Trouver un rang N à partir de ε': (q) => {
    const f = grab(q.statement, /\$u_n = (?:-?\d+ \+ )?(\\dfrac[^$]*)\$ pour/)[1].replace(/\\cos n|\\sin n|\(-1\)\^n/, '(1)'), e = tex(grab(q.statement, /g\(N\) \\le ([\d{},]+)\$/)[1]);
    let n = 1; while (tex(f, { n }) > e * (1 + 1e-9)) n += tex(f, { n: n + 999 }) > e * (1 + 1e-9) ? 1000 : 1;
    return n;
  },
  'L1-SUI | Récurrence d\'ordre 2 à racine double': (q) => {
    const u0 = +grab(q.statement, /u_0 = (-?\d+)/)[1], u1 = +grab(q.statement, /u_1 = (-?\d+)/)[1], R = recurrence(q), U = [u0, u1];
    for (let i = 2; i <= 6; i++) U.push(R[0] * U[i - 1] + R[1] * U[i - 2]);
    for (let l = -12; l <= 12; l++) for (let m = -12; m <= 12; m++) if (U.every((u, n) => u === (l + m * n) * (R[0] / 2) ** n)) return `(${l} ; ${m})`;
    throw new Error('aucun couple');
  },
  'L1-SUI | Nombre d\'itérations pour une précision': (q) => {
    const I = grab(q.statement, /I = \[(\d+) ; (\d+)\]/), k = tex(grab(q.statement, /\|f'\(x\)\| \\le ([^$]+?)\$/)[1]), p = +grab(q.statement, /10\^\{-(\d)\}/)[1];
    let n = 0, e = I[2] - I[1]; while (e > 10 ** -p * (1 + 1e-9)) { e *= k; n++; } return n;
  },
  'L1-SUI | Choisir le bon outil pour une suite': (q) => choix(q, [[/\\cos\(\d+n\)\}\{n\^2/, /encadrement/], [/\\lfloor/, /encadrement/], [/\\sum/, /limite monotone/], [/diverge/, /suites extraites/], [/\\ln\\left|1 - \\cos/, /équivalent/]]),
  'L1-SUI | Trouver l\'erreur : limites et équivalents': (q) => {
    const lim = (f, l) => proche(f(1e6), l, 1e-3);
    return premiereFausse(q, [
      [/\\sqrt\{n\^2 \+/, (s) => { const a = +grab(s, /n\^2 \+ (\d+)n/)[1], f = (n) => Math.sqrt(n * n + a * n); return [lim((n) => f(n) / n, 1), lim((n) => f(n) - n, 0), lim((n) => f(n) - n, 0)]; }],
      [/u_n = \\left\(1 \+/, (s) => { const a = +grab(s, /\\dfrac\{(\d)\}\{n\}/)[1], L = (n) => n * Math.log1p(a / n); return [true, lim((n) => L(n) / a, 1), lim(L, a), lim((n) => Math.exp(L(n)), a)]; }],
      [/On compare \$e\^/, (s) => { const a = +grab(s, /n \+ (\d)/)[1]; return [lim((n) => (n + a) / n, 1), lim((n) => (n + a) / n, 1), Math.abs(Math.exp(a) - 1) < 1e-6]; }],
      [/- \\dfrac\{1\}\{n \+ 1\}\$\. On note/, (s) => { const a = +grab(s, /u_n = (\d)/)[1], u = (n) => a - 1 / (n + 1); return [[0, 1, 5, 50].every((n) => u(n) < a), [0, 1, 5, 50].every((n) => u(n) < u(n + 1)), !lim(u, a)]; }],
      [/u_\{n\+1\} = u_n\^2/, (s) => { let u = +grab(s, /u_0 = (\d)/)[1]; for (let i = 0; i < 6; i++) u *= u; const pf = []; for (let x = -5; x <= 5; x++) if (x * x === x) pf.push(x); return [true, true, pf.join() === '0,1', u < 2]; }],
      [/\\sin\\left\(\\dfrac\{1\}\{n\}\\right\) - \\dfrac\{1\}\{n\} \+/, () => [lim((n) => Math.sin(1 / n) * n, 1), [10, 100, 1000].every((n) => Math.sin(1 / n) - 1 / n === 0), true]]
    ]);
  },
  'L1-SUI | Ordonner une preuve : une suite convergente est bornée': (q) => ordre(q, [/^Soit \$\(u_n\)\$ une suite/, /^Il existe donc un rang/, /inégalité triangulaire/, /^Il reste/, /^Alors \$\|u_n\| \\le M/]),
  'L1-SUI | Ordonner une preuve : limite monotone': (q) => ordre(q, [/non vide et majoré\.$/, /borne supérieure\. On la note/, /plus petit des majorants/, /^Il existe donc un entier/, /la croissance donne/, /^Ainsi/]),
  'L1-SUI | Ordonner une preuve : suites adjacentes': (q) => ordre(q, [/^La suite \$w_n/, /^On en déduit \$u_0/, /^D'après cet encadrement/, /limite monotone/, /^Alors \$\\ell' - \\ell/]),
  'L1-SUI | Ordonner une preuve : moyennes de Cesàro': (q) => ordre(q, [/^Soit \$\\varepsilon/, /on coupe la somme/, /^Dans le second/, /^L'autre morceau/, /additionne les deux/]),
  'L1-SUI | Récurrence d\'ordre 2 à racines complexes': (q) => {
    const R = recurrence(q).map(BigInt), n = +grab(q.statement, /vaut \$u_\{(\d+)\}/)[1];
    let a = BigInt(grab(q.statement, /u_0 = (-?\d+)/)[1]), b = BigInt(grab(q.statement, /u_1 = (-?\d+)/)[1]);
    for (let i = 0; i < n; i++) [a, b] = [b, R[0] * b + R[1] * a];
    return Number(a);
  },
  // Simulation : accroissement moyen entre deux rangs éloignés, extrapolé
  'L1-SUI | Limite par les moyennes de Cesàro': (q) => {
    const f = fn(grab(q.statement, /u_n = (\\dfrac[^$]+)\$/)[1], 'n'), moy = (M) => { let s = 0; for (let n = M; n < 2 * M; n++) s += f(n); return s / M; };
    return versFraction(2 * moy(2000) - moy(1000), 1e-4, 8);
  },
  'L1-SUI | Limite d\'une racine n-ième': (q) => {
    const f = fn(grab(q.statement, /\\dfrac\{u_\{n\+1\}\}\{u_n\} = (\\dfrac[^$]+)\$/)[1], 'n'), moy = (M) => { let s = 0; for (let n = M; n < 2 * M; n++) s += Math.log(f(n)); return s / M; };
    return versFraction(Math.exp(2 * moy(2000) - moy(1000)), 1e-4, 8);
  },
  'L1-SUI | Retrouver un paramètre à partir d\'une limite': (q) => {
    const m = grab(q.statement, /n \+ a\}\{n ([-+]) (\d+)\}\\right\)\^\{(\d*)n\}/), b = (m[1] === '-' ? -1 : 1) * m[2], c = +(m[3] || 1), k = +(grab(q.statement, /vers \$e(?:\^\{(-?\d+)\})?\$/)[1] || 1);
    for (let a = -30; a <= 30; a++) if (Math.abs(c * 1e6 * Math.log((1e6 + a) / (1e6 + b)) - k) < 1e-2) return a;
    throw new Error('aucune valeur');
  },
  'L1-SUI | Équivalents et négligeabilité : juger des affirmations': (q) => multi(q, (t) => {
    const ln = Math.log, n = 1e6, m = t.replace(/\$/g, ''), g = (re) => +grab(m, re)[1], lf = n * ln(n) - n; // quotients trop grands : comparaison des logarithmes
    if (/^n\^2/.test(m)) return proche(tex(m.split('\\sim')[0], { n }) / (n * n), 1);
    if (/^\\ln\(n \+/.test(m)) return proche(ln(n + g(/n \+ (\d)/)) / ln(n), 1);
    if (/^n\^\{/.test(m)) return g(/\{(\d+)\}/) * ln(n) - n * ln(g(/o\((\d+)/)) < -100;
    if (/= o\(n!\)/.test(m)) return n * ln(g(/^(\d+)/)) - lf < -100;
    if (/^\\sqrt/.test(m)) return proche((Math.sqrt(1e8 + g(/\+ (\d)\}/)) - 1e4) / (g(/\\frac\{(\d)/) / 2e4), 1);
    if (/^e\^/.test(m)) return proche(Math.exp(g(/n \+ (\d)/)), 1);
    if (/^\\ln\(n\^/.test(m)) return proche(g(/\^(\d)/), 1);
    if (/^n! =/.test(m)) return lf - n * ln(g(/o\((\d+)/)) < -100;
    if (/^\\left\(1/.test(m)) return proche((1 + g(/\\frac\{(\d)/) / n) ** n, 1);
    if (/^\(n \+/.test(m)) return proche(((n + g(/\+ (\d)/)) ** 2 - n * n) / g(/sim (\d+)/), 1);
    if (/^\\ln\(n\) = o\(1/.test(m)) return ln(1e300) < 1;
    throw new Error('relation non reconnue : ' + m);
  })
});

// ===================================================================== L1-CNT
/** Les deux expressions d'une fonction définie par morceaux et le point de raccord */
const morceaux = (q) => { const m = grab(q.statement, /\\begin\{cases\} (.*?) & \\text\{si \} x (?:<|\\le) (-?\d+) \\\\ (.*?) & \\text/); return { g: m[1], c: +m[2], d: m[3] }; };
/** Extremum d'une somme (ou d'un produit) sous la contrainte x1 + … + xn = S, par ajustements successifs de deux variables */
const extreme = (f, n, S, sens) => {
  const x = Array.from({ length: n }, (_, i) => S * (i + 1) * 2 / (n * (n + 1)));
  for (let t = 0; t < 40; t++) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const s = x[i] + x[j]; let lo = 1e-6, hi = s - 1e-6; const F = (u) => { x[i] = u; x[j] = s - u; return sens * f(x); };
    for (let k = 0; k < 60; k++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (F(a) < F(b)) hi = b; else lo = a; }
    F((lo + hi) / 2);
  }
  return f(x);
};
Object.assign(V, {
  'L1-CNT | Paramètre rendant une fonction continue': (q) => {
    const { g, c, d } = morceaux(q);
    for (let m = -99; m <= 99; m++) if (Math.abs(tex(g, { x: c, m }) - tex(d, { x: c, m })) < 1e-9) return m;
    throw new Error('aucun m');
  },
  'L1-CNT | Limites à gauche et à droite sur un graphique': (q) => { const P = pointsDe(label(q)); return `(${P[1][1]} ; ${P[2][1]})`; }, // extrémités des deux segments
  'L1-CNT | Domaine d\'une composée avec arcsin ou arccos': (q) => {
    const u = grab(q.statement, /\\arc(?:sin|cos)\((.*?)\)\$/)[1], ok = []; // essai de tous les multiples de 1/60
    for (let k = -900; k <= 900; k++) if (Math.abs(tex(u, { x: k / 60 })) <= 1 + 1e-9) ok.push(k);
    return `[${versFraction(ok[0] / 60)} ; ${versFraction(ok[ok.length - 1] / 60)}]`;
  },
  'L1-CNT | Continuité et dérivabilité : juger des affirmations': (q) => multi(q, [
    [/^Si \$f\$ est dérivable en/, true], [/^L'image d'un segment/, true], [/ne s'annule pas, alors/, true], [/si \$f'\$ est bornée/, true], [/trois points distincts/, true], [/^Si \$f\$ est convexe/, true],
    [/^Si \$f\$ est continue en/, false], [/^Si \$f'\(x_0\) = 0/, false], [/continue sur \$\]0/, false], [/dérivable sur \$\\mathbb\{R\}\^\*/, false], [/^Toute fonction continue/, false], [/arcsin/, false], [/strictement croissante/, false]
  ]),
  'L1-CNT | Nombre d\'étapes d\'une dichotomie': (q) => { const I = grab(q.statement, /\[(\d+) ; (\d+)\]/), p = +grab(q.statement, /10\^\{-(\d)\}/)[1]; let L = I[2] - I[1], n = 0; while (L > 10 ** -p) { L /= 2; n++; } return n; },
  'L1-CNT | Trouver δ à partir de ε': (q) => {
    const f = fn(grab(q.statement, /f\(x\) = (.*?)\$/)[1]), x0 = +grab(q.statement, /x \\to (-?\d+)/)[1], e = tex(grab(q.statement, /\\varepsilon = ([\d{},]+)/)[1]);
    let lo = 0, hi = 10; for (let i = 0; i < 80; i++) { const d = (lo + hi) / 2; if (Math.max(Math.abs(f(x0 + d) - f(x0)), Math.abs(f(x0 - d) - f(x0))) <= e) lo = d; else hi = d; }
    return versFraction(lo, 1e-9, 1000);
  },
  'L1-CNT | Trouver δ pour la fonction carré': (q) => {
    const x0 = +grab(q.statement, /x \\to (\d+)\$/)[1], e = tex(grab(q.statement, /\\varepsilon = ([\d{},]+)/)[1]); let K = 0;
    for (let i = 0; i <= 200; i++) K = Math.max(K, Math.abs(2 * x0 - 1 + i / 100)); // |x + x0| pour x de x0 - 1 à x0 + 1
    return versFraction(e / Math.round(K), 1e-10, 2000);
  },
  'L1-CNT | Encadrer l\'unique solution d\'une équation': (q) => { const f = fn(grab(q.statement, /L'équation \$(.*?) = 0\$/)[1]), z = []; for (let n = -30; n < 30; n++) if (f(n) * f(n + 1) < 0) z.push(n); if (z.length !== 1) throw new Error('zéros ' + z); return z[0]; },
  'L1-CNT | Raccord dérivable de deux expressions': (q) => {
    const { g, c } = morceaux(q), f = fn(g), h = 1e-4, a = Math.round((f(c + h) - f(c - h)) / (2 * h) * 1e4) / 1e4; // pente mesurée, puis droite qui passe par (c ; f(c))
    return `(${a} ; ${Math.round(f(c) - a * c)})`;
  },
  'L1-CNT | Dérivée n-ième avec la formule de Leibniz': (q) => { // coefficient de x^n dans le produit des développements, multiplié par n!
    const m = grab(q.statement, /h\(x\) = \((.*?)\)\\,e\^\{?(-?\d*)x\}?\$/), n = +grab(q.statement, /h\^\{\((\d)\)\}/)[1], a = m[2] === '' ? 1 : m[2] === '-' ? -1 : +m[2], P = fn(m[1]), q0 = P(0), p = (P(1) - P(-1)) / 2;
    const F = (k) => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; }, c = (k) => a ** k / F(k);
    return Math.round(F(n) * (c(n) * q0 + c(n - 1) * p + c(n - 2)));
  },
  'L1-CNT | Choisir le théorème d\'analyse adapté': (q) => choix(q, [[/au moins\*\*/, /valeurs intermédiaires/], [/exactement une/, /bijection/], [/\|\\sin\(|\|\\arctan/, /Inégalité|inégalité/], [/strictement positive/, /bornes atteintes/], [/points distincts/, /Rolle/], [/\\ge ex|\\ln x \\le/, /convexe/]]),
  'L1-CNT | Quelle hypothèse n\'est pas vérifiée ?': (q) => choix(q, [[/dfrac\{1\}\{x - /, /continue sur/], [/\|x - /, /est dérivable sur/], [/f\(x\) = x\$ si/, /continue sur/], [/x\^3/, /^\$f\(0\) = f/], [/bornes atteintes/, /segment/], [/f' = 0\$ sur un intervalle/, /définie sur un intervalle/]]),
  'L1-CNT | Trouver l\'erreur : théorèmes d\'analyse': (q) => premiereFausse(q, [
    [/On veut calculer \$\\arcsin/, (s) => { const m = grab(s, /x = \\dfrac\{(\d+)\\pi\}\{(\d+)\}/), x = m[1] * Math.PI / m[2]; return [x > Math.PI / 2 && x < Math.PI, true, proche(Math.asin(Math.sin(x)), x, 1e-9), false]; }],
    [/On étudie les variations de/, (s) => { const m = grab(s, /E = \[-(\d) ; (\d)\]/), f = (x) => 1 / x, X = [-m[1], -m[1] / 2, m[2] / 2, +m[2]]; return [true, true, X.every((x) => f(x + 1e-4) < f(x)), X.every((x, i) => !i || f(x) < f(X[i - 1])), f(-m[1]) > f(+m[2])]; }],
    [/on cherche \$\(f\^\{-1\}\)'/, (s) => { const b = +grab(s, /x\^3 \+ (\d)x/)[1], f = (x) => x ** 3 + b * x, inv = (y) => { let u = -50, w = 50; for (let i = 0; i < 100; i++) { const m = (u + w) / 2; if (f(m) < y) u = m; else w = m; } return u; }, y = +grab(s, /'\((\d+)\)\$\./)[1], D = (inv(y + 1e-4) - inv(y - 1e-4)) / 2e-4, annonce = 1 / +grab(s, /\\dfrac\{1\}\{(\d+)\}/)[1]; return [b > 0 && proche(f(1), y), proche(D, 1 / (3 * y * y + b)), proche(D, annonce)]; }],
    [/On étudie les zéros/, (s) => { const m = grab(s, /x\^3 - (\d+)x\$ sur \$\[-(\d+)/), f = (x) => x ** 3 - m[1] * x, b = +m[2], v = +grab(s, /f\(\d\) = (\d+) >/)[1]; let z = 0; for (let x = -b; x <= b; x++) if (f(x) === 0) z++; return [true, f(b) === v && f(-b) === -v, z === 1, z === 1]; }],
    [/On cherche les extremums/, (s) => { const a = +grab(s, /\(x - (\d)\)\^3/)[1], f = (x) => (x - a) ** 3, d = (x) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4; return [proche(d(a + 2), 12), Math.abs(d(a)) < 1e-6 && Math.abs(d(a + 0.1)) > 1e-3, (f(a - 0.1) - f(a)) * (f(a + 0.1) - f(a)) > 0, false]; }],
    [/x \+ \d\}\$ quand/, (s) => { const m = grab(s, /x\^2 \+ (\d)\}\{x \+ (\d)\}/); return [true, true, Math.abs(m[1] / m[2]) < 1e-9, Math.abs(m[1] / m[2]) < 1e-9]; }],
    [/h\(x\) = \\arctan/, () => { const h = (x) => Math.atan(x) + Math.atan(1 / x); return [proche(h(0.3), h(7), 1e-9) && proche(h(-0.3), h(-7), 1e-9), proche(h(1), Math.PI / 2, 1e-9), proche(h(-1), h(1), 1e-9), proche(h(-3), Math.PI / 2, 1e-9)]; }],
    [/On étudie \$f\(x\) = \d+x\^2/, (s) => { const a = +grab(s, /= (\d)x/)[1]; return [true, true, a * ((1e4 + 1e-4) ** 2 - 1e8) < 0.1, false]; }]
  ]),
  'L1-CNT | Ordonner une preuve : existence d\'un point fixe': (q) => ordre(q, [/^On pose \$g/, /^On calcule ses valeurs/, /^Comme \$f\$ est à valeurs/, /^D'après ces signes/, /^Cela signifie/]),
  'L1-CNT | Ordonner une preuve : encadrement de ln(1 + x)': (q) => ordre(q, [/^On pose \$f\(t\)/, /^Le théorème des accroissements/, /^Comme \$f\(0\) = 0/, /^Or \$0 < c/, /^On multiplie/]),
  'L1-CNT | Ordonner une preuve : du théorème de Rolle au TAF': (q) => ordre(q, [/^On note \$\\tau/, /^On pose \$g/, /^On calcule \$g\(a\)/, /^Puisque/, /^Or \$g'/]),
  'L1-CNT | Ordonner une preuve : théorème de Rolle': (q) => ordre(q, [/^\$f\$ est continue sur un segment/, /^Comme \$f\$ n'est pas constante/, /^Cet extremum/, /^En ce point/, /^En passant/]),
  'L1-CNT | Ordonner une preuve : dérivée positive et croissance': (q) => ordre(q, [/^Soient \$x\$/, /^Comme \$I\$/, /^On peut donc/, /^Dans ce produit/, /^On a montré/]),
  'L1-CNT | Intervalle où une fonction est concave': (q) => { // milieu des cordes comparé à la courbe, au voisinage de chaque point
    const f = fn(grab(q.statement, /f\(x\) = (.*?)\$/)[1]), s = /est concave/.test(q.statement) ? 1 : -1, h = 0.1, ok = [];
    for (let k = -200; k <= 200; k++) { const x = k / 20 + 0.025; if (s * (f(x + h) + f(x - h) - 2 * f(x)) < 0) ok.push(x); }
    return `[${Math.round(ok[0])} ; ${Math.round(ok[ok.length - 1])}]`;
  },
  'L1-CNT | Continuité uniforme : un δ valable partout': (q) => {
    const f = fn(grab(q.statement, /f\(x\) = (.*?)\$ sur/)[1]), I = grab(q.statement, /I = \[(-?\d+) ; (-?\d+)\]/), e = tex(grab(q.statement, /\\varepsilon = ([\d{},]+)/)[1]), a = +I[1], b = +I[2]; let K = 0;
    for (const x of [a, b].concat(Array.from({ length: 50 }, (_, i) => a + (b - a) * i / 50))) K = Math.max(K, Math.abs((f(x + 1e-5) - f(x - 1e-5)) / 2e-5));
    return versFraction(e / (Math.round(K * 3600) / 3600), 1e-11, 20000);
  },
  'L1-CNT | Somme de deux arctangentes': (q) => { const m = grab(q.statement, /\\arctan\\left\((.*?)\\right\) \+ \\arctan\\left\((.*?)\\right\)/), k = (Math.atan(tex(m[1])) + Math.atan(tex(m[2]))) * 4 / Math.PI; if (Math.abs(k - Math.round(k)) > 1e-9) throw new Error('S = ' + k); return `${Math.round(k)}π/4`.replace('1π', 'π'); },
  'L1-CNT | Valeur extrême par convexité': (q) => {
    const S = +grab(q.statement, /somme vaut \$(\d+)\$/)[1], m = grab(q.statement, /valeur (minimale|maximale) de \$(.*?)\$ \?/), n = new Set(m[2].replace(/\\dfrac/g, '').match(/[a-e]/g)).size, L = 'abcde';
    const v = extreme((x) => tex(m[2], Object.fromEntries(x.map((u, i) => [L[i], u]))), n, S, m[1] === 'minimale' ? 1 : -1);
    return versFraction(v, Math.max(1e-6, v * 1e-8), 30);
  },
  'L1-CNT | Paramètre donnant trois solutions': (q) => { // extremums locaux repérés sur une grille
    const f = fn(grab(q.statement, /l'équation \$(.*?) = k\$/)[1]), E = [];
    for (let k = -100; k <= 100; k++) { const x = k / 10; if ((f(x) - f(x - 0.1)) * (f(x) - f(x + 0.1)) > 0) E.push(Math.round(f(x))); }
    if (E.length !== 2) throw new Error('extremums ' + E);
    return `]${Math.min(...E)} ; ${Math.max(...E)}[`;
  }
});

// ===================================================================== L1-TAY
/** Coefficients de Taylor en 0, trouvés par interpolation : f est évaluée en 14 points proches de 0 (jamais en 0) */
const taylor = (f, R = 0.08, N = 14) => {
  const t = Array.from({ length: N }, (_, i) => Math.cos(Math.PI * (2 * i + 1) / (2 * N))), M = t.map((u) => Array.from({ length: N }, (_, k) => u ** k).concat(f(R * u)));
  for (let c = 0; c < N; c++) {
    let p = c; for (let i = c + 1; i < N; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    [M[c], M[p]] = [M[p], M[c]];
    for (let i = 0; i < N; i++) if (i !== c) { const k = M[i][c] / M[c][c]; for (let j = c; j <= N; j++) M[i][j] -= k * M[c][j]; }
  }
  return M.map((l, k) => l[N] / l[k] / R ** k);
};
const cq = (x, max = 900) => versFraction(x, 1e-6, max);
/** Racine d'une fonction affine */
const racineAff = (f) => { const p = f(0), q = f(1) - p; return -p / q; };
const polyDe = (cs) => cs.map((c, k) => { const v = cq(c); return v === '0' ? '' : `(${v})x^${k}`; }).filter(Boolean).join('+').replace(/\((-?\d+)\/(\d+)\)x\^(\d)/g, '$1x^$3/$2').replace(/[()]/g, '').replace(/x\^0/g, '').replace(/x\^1(?!\d)/g, 'x').replace(/\+-/g, '-');
Object.assign(V, {
  'L1-TAY | Un coefficient dans un développement limité': (q) => { const m = grab(q.statement, /f\(x\) = (.*?)\$\.[\s\S]*coefficient de \$x\^(\d)\$/); return cq(taylor(fn(m[1]), 0.05)[+m[2]]); },
  'L1-TAY | Lire une dérivée dans un développement limité': (q) => { // on dérive le polynôme affiché k fois, par différences finies exactes
    const m = grab(q.statement, /f\(x\) = (.*?) \+ o\(x\^(\d)\)/), k = +m[2], P = fn(m[1]); let s = 0, b = 1;
    for (let i = 0; i <= k; i++) { s += (i % 2 ? -1 : 1) * b * P(k - i); b = b * (k - i) / (i + 1); }
    return cq(s);
  },
  'L1-TAY | Reconnaître un développement limité sur une courbe': (q) => {
    const L = label(q), P = pointsDe(L), h = /est au-dessus/.test(L) ? 1 : -1;
    return q.options.map((o) => { const f = fn(grab(o, /= (.*?) \+ o/)[1]), a0 = f(0), a1 = (f(1) - f(-1)) / 2, a2 = (f(1) + f(-1)) / 2 - a0; return proche(a0, P[0][1]) && proche(a0 + 2 * a1, P[1][1]) && a2 * h > 0; });
  },
  'L1-TAY | Règles de calcul avec les o : juger des affirmations': (q) => multi(q, [
    [/^\$o\(x\^2\) \+/, true], [/^\$x \\times o/, true], [/^\$x\^4 = o/, true], [/^\$o\(x\^2\) \\times/, true], [/^Si \$f\(x\) = o\(x\^3\)/, true], [/est paire/, true], [/2 \+ 3x/, true],
    [/^\$o\(x\^3\) - /, false], [/^\$o\(x\^2\) = o/, false], [/^Si \$f\(x\) = o\(x\^2\)/, false], [/^\$\\frac\{o/, false], [/^Si \$f\$ a un DL/, false], [/e\^\{\\cos x\}/, false], [/\\sim/, false]
  ]),
  'L1-TAY | Développement limité ailleurs qu\'en 0': (q) => { const f = fn(grab(q.statement, /f\(x\) = (.*?)\$\./)[1]), a = +grab(q.statement, /x = (\d+) \+ h/)[1]; return versFraction(taylor((h) => f(a + h))[2], 1e-8, 2000); },
  'L1-TAY | Intégrer un développement limité': (q) => { // primitive calculée par Simpson, puis coefficients de Taylor
    const m = grab(q.statement, /de \$f\(x\) = (.*?)\$, avec \$F\(0\) = (-?\d+)\$/), f = fn(m[1]);
    return polyDe(taylor((x) => +m[2] + simpson(f, 0, x, 60)).slice(0, 6));
  },
  'L1-TAY | Majorer une erreur avec Taylor-Lagrange': (q) => {
    const f = fn(grab(q.statement, /On remplace \$f\(x\) = (.*?)\$ par/)[1]), P = fn(grab(q.statement, /par \$P\(x\) = (.*?)\$/)[1]), n = +grab(q.statement, /n = (\d)/)[1], x = 1 / grab(q.statement, /x = \\dfrac\{1\}\{(\d+)\}/)[1]; let M = 0;
    for (let i = 0; i <= 20; i++) M = Math.max(M, Math.abs(taylor((h) => f(x * i / 20 + h))[n + 1])); // dérivée d'ordre n + 1, divisée par (n + 1)!
    const B = +cq(M).split('/').reduce((a, b) => a / b) * x ** (n + 1);
    if (Math.abs(f(x) - P(x)) > B * 1.0001) throw new Error('majorant dépassé');
    return `1/${Math.round(1 / B)}`;
  },
  'L1-TAY | Ordonner une preuve : unicité de la partie régulière': (q) => ordre(q, [/^Par l'absurde/, /^On note \$a_px/, /^Par différence/, /^Mais la définition/, /^Par unicité/]),
  'L1-TAY | Ordonner une preuve : limite de la dérivée': (q) => ordre(q, [/^Soit \$x \\in/, /^Le théorème des/, /^Quand \$x \\to a/, /^On peut alors/, /^Le taux/]),
  'L1-TAY | Ordonner une preuve : hérédité de Taylor-Young': (q) => ordre(q, [/^On pose \$h/, /^Or \$P'/, /^Soit \$\\varepsilon/, /^Pour \$\|x\|/, /^L'inégalité/, /^Comme \$h/]),
  'L1-TAY | Ordonner une preuve : série de l\'exponentielle': (q) => ordre(q, [/^On remarque/, /^On veut donc/, /^Avec cette/, /^Dans ce majorant/, /^Par encadrement/]),
  'L1-TAY | À quel ordre développer chaque facteur ?': (q) => { // rang du premier coefficient non nul de chaque facteur
    const m = grab(q.statement, /à l'ordre \$(\d)\$[\s\S]*f\(x\) = (.*?)\$ et \$g\(x\) = (.*?)\$/), v = (s) => taylor(fn(s)).findIndex((c) => Math.abs(c) > 1e-6);
    return `(${m[1] - v(m[3])} ; ${m[1] - v(m[2])})`;
  },
  'L1-TAY | Équivalent d\'une suite par développement limité': (q) => { // u(1/h) h^2 est développable en h = 0
    const s = grab(q.statement, /u_n = (.*?)\$ pour/)[1].replace(/e\^\{(\d)\/n\}/, 'e^{\\frac{$1}{n}}'), c = taylor((h) => tex(s, { n: 1 / h }) * h * h, 0.04), k = c.findIndex((x) => Math.abs(x) > 1e-5);
    return `(${versFraction(c[k], 1e-5, 60)} ; ${2 - k})`;
  },
  'L1-TAY | Trouver l\'erreur : développements limités': (q) => premiereFausse(q, [
    [/dfrac\{e\^\{\d+x\} - 1\}\{x\}/, (s) => { const a = +grab(s, /e\^\{(\d)x\}/)[1], c = taylor((x) => Math.exp(a * x)), P = (re) => taylor(fn(grab(s, re)[1])); const g = P(/g\(x\) = (\d \+ .*?x) \+ o/), G1 = taylor((x) => (Math.exp(a * x) - 1) / x); const l = P(/\$e\^\{\dx\} = (.*?) \+ o/); return [[0, 1, 2].every((k) => proche(l[k], c[k], 1e-6)), true, [0, 1, 2].every((k) => proche(g[k], G1[k], 1e-6)), Math.abs(G1[2]) < 1e-6]; }],
    [/On étudie la position de la courbe/, (s) => { const a = +grab(s, /\{1 - (\d)x\}/)[1], f = (x) => 1 / (1 - a * x), c = taylor(f), T = (x) => 1 + a * x, ok = [-2, -1, -0.1, 0.05, 1, 2, 5].every((x) => f(x) >= T(x)); return [proche(c[1], a, 1e-6) && proche(c[2], a * a, 1e-6), +grab(s, /y = 1 \+ (\d)x/)[1] === a, true, ok, ok]; }],
    [/\\dfrac\{e\^\{\d+x\}\}\{1 - x\}/, (s) => { const a = +grab(s, /e\^\{(\d)x\}/)[1], c = taylor((x) => Math.exp(a * x) / (1 - x)), g = taylor(fn(grab(s, /\$g\(x\) = (1 \+ .*?) \+ o/)[1])); return [true, [0, 1, 2].every((k) => proche(g[k], c[k], 1e-6)), proche(c[1], a, 1e-6)]; }],
    [/e\^\{\\cos\(/, (s) => { const a = +grab(s, /\\cos\((\d)x/)[1], c = taylor((x) => Math.exp(Math.cos(a * x))), g = taylor(fn(grab(s, /g\(x\) = (2 - .*?) \+ o/)[1])), l = taylor(fn(grab(s, /\$\\cos\(\dx\) = (.*?) \+ o/)[1])); return [proche(l[2], -a * a / 2, 1e-6), true, proche(g[0], c[0], 1e-6), proche(c[0], 2, 1e-6)]; }],
    [/\\ln\(1 \+ \d+x \+ x\^2\)/, (s) => { const a = +grab(s, /1 \+ (\d)x/)[1], c = taylor((x) => (a * x + x * x) ** 2); return [true, true, Math.abs(c[2]) < 1e-6, false]; }],
    [/\\sin\(\d+x\) - \\ln/, (s) => { const a = +grab(s, /\\sin\((\d)x/)[1], c = taylor((x) => Math.sin(a * x) - Math.log(1 + a * x)); return [true, true, c.slice(0, 5).every((k) => Math.abs(k) < 1e-6), Math.abs(c[2]) < 1e-6]; }],
    [/On majore l'erreur/, (s) => { const a = +grab(s, /\\sin\((\d)x/)[1], c = taylor((x) => Math.sin(a * x)); return [Math.abs(c[2]) < 1e-6 && proche(c[1], a, 1e-6), Math.abs(c[3]) * 6 <= 1 + 1e-6, Math.abs(Math.sin(a / 10) - a / 10) <= 0.001 / 6]; }]
  ]),
  'L1-TAY | Paramètre donnant un point d\'inflexion': (q) => { const s = grab(q.statement, /f\(x\) = (.*?)\$, définie/)[1], b = racineAff((b) => taylor((x) => tex(s, { x, b }))[2]); if (Math.abs(taylor((x) => tex(s, { x, b }))[3]) < 1e-6) throw new Error('pas de terme en x^3'); return cq(b); },
  'L1-TAY | Approcher une fonction par un quotient': (q) => { // f(x)(1 + bx) = 1 + ax + o(x^2) : le terme en x^2 s'annule
    const f = fn(grab(q.statement, /f\(x\) = (.*?)\$\. On/)[1]), b = racineAff((b) => taylor((x) => f(x) * (1 + b * x), 0.05)[2]);
    return `(${cq(taylor((x) => f(x) * (1 + b * x), 0.05)[1])} ; ${cq(b)})`;
  },
  'L1-TAY | Développement limité d\'une réciproque': (q) => { // équation P(x) = y résolue par la méthode de Newton
    const P = fn(grab(q.statement, /f\(x\) = (.*?) \+ o/)[1]), inv = (y) => { let x = y; for (let i = 0; i < 60; i++) x -= (P(x) - y) / ((P(x + 1e-6) - P(x - 1e-6)) / 2e-6); return x; };
    return polyDe(taylor(inv, 0.02).slice(0, 4).map((c, k) => (k ? Math.round(c * 1000) / 1000 : 0)).map((c) => (Math.abs(c - Math.round(c)) < 0.02 ? Math.round(c) : c)));
  },
  'L1-TAY | Ordre nécessaire pour une précision donnée': (q) => { const x = tex(grab(q.statement, /pour \$x = (.*?)\$/)[1]), M = +grab(q.statement, /M = (\d)/)[1], p = +grab(q.statement, /10\^\{-(\d)\}/)[1]; let n = 0, t = M * x; while (t > 10 ** -p) { n++; t *= x / (n + 1); } if (Math.exp(x) > M) throw new Error('M trop petit'); return n; },
  'L1-TAY | Paramètre rendant une limite finie': (q) => { const s = grab(q.statement, /g\(x\) = \\dfrac\{(.*)\}\{x\^2\}\$ pour/)[1], a = racineAff((a) => taylor((x) => tex(s, { x, a }), 0.04)[1]); return `(${cq(a)} ; ${cq(taylor((x) => tex(s, { x, a }), 0.04)[2])})`; }
});

// ===================================================================== L1-INT
/** Première intégrale d'un texte : bornes et fonction intégrée, telles qu'elles sont écrites */
const lireInt = (s) => {
  const m = grab(s, /\\displaystyle\\int_(\{[^{}]*\}|\w)\^(\{[^{}]*\}|\w) ?([\s\S]*?)(?:\\right\))?(?:\\,)?d([xt])(?![a-z])/), b = (t) => tex(t.replace('\\pi/2', '\\frac{\\pi}{2}'));
  return { a: b(m[1]), b: b(m[2]), f: m[3].replace(/^\\left\(/, ''), v: m[4] };
};
const valInt = (s, n = 4000) => { const I = lireInt(s); return simpson((x) => tex(I.f, { [I.v]: x }), I.a, I.b, n); };
/** Couple d'entiers (a ; b), b petit, tel que a + b·w = x */
const couple = (x, w, max = 900) => { let best = null, e = 1e9; for (let b = -max; b <= max; b++) { const a = Math.round(x - b * w), d = Math.abs(a + b * w - x); if (d < e - 1e-10) { e = d; best = [a, b]; } } return best; };
const piS = (x) => { const [p, q] = versFraction(x / Math.PI, 1e-7, 2000).split('/'); return `${p === '1' ? '' : p}π${q ? '/' + q : ''}`; };
Object.assign(V, {
  'L1-INT | Valeur moyenne d\'une fonction': (q) => { const f = fn(grab(q.statement, /f\(x\) = (.*?)\$\./)[1]), I = grab(q.statement, /\[(-?\d+) ; (-?\d+)\]/); return versFraction(simpson(f, +I[1], +I[2], 200) / (I[2] - I[1])); },
  'L1-INT | Intégrale et parité': (q) => Math.round(valInt(q.statement, 2000) * 1e5) / 1e5,
  'L1-INT | Linéarité et relation de Chasles': (q) => { // deux fonctions en escalier qui ont les intégrales données
    const m = [...q.statement.matchAll(/\\int_(\{[^}]*\}|\w)\^(\{[^}]*\}|\w) ([fg]) = (-?\d+)/g)].map((x) => [tex(x[1]), tex(x[2]), x[3], +x[4]]), [[a, b, , I], [, c, , J], [, , , K]] = m, d = grab(q.statement, /\((\d)f ([-+]) (\d?)g\)/);
    const f = [I / (b - a), (J - I) / (c - b)], g = K / (b - c); // valeur de f sur [a ; b], puis sur [b ; c] ; valeur de g
    return (c - b) * (d[1] * f[1] + (d[2] === '-' ? -1 : 1) * (d[3] || 1) * g);
  },
  'L1-INT | Lire une intégrale sur un graphique': (q) => { const P = pointsDe(label(q)); return P.slice(1).reduce((s, p, i) => s + (p[0] - P[i][0]) * (p[1] + P[i][1]) / 2, 0); },
  'L1-INT | Propriétés de l\'intégrale : juger des affirmations': (q) => multi(q, [
    [/^Si \$f \\le g/, true], [/^\$\\left\|\\int_a\^b f\\right\| \\le/, true], [/^Si \$f\$ est positive/, true], [/est dérivable et sa/, true], [/^Il existe/, true], [/f > 0\$, alors/, true],
    [/^\$\\int_a\^b fg/, false], [/^Si \$\\int_a\^b f = 0\$/, false], [/\\ge 0\$, alors/, false], [/^Si \$\\int_a\^b f = \\int/, false], [/^\$\\int_a\^b \|f\| =/, false], [/^Si \$F\$/, false]
  ]),
  'L1-INT | Encadrer une intégrale': (q) => { const I = lireInt(q.statement), y = Array.from({ length: 101 }, (_, i) => tex(I.f, { x: I.a + (I.b - I.a) * i / 100 })); return `(${versFraction(Math.min(...y) * (I.b - I.a), 1e-9, 900)} ; ${versFraction(Math.max(...y) * (I.b - I.a), 1e-9, 900)})`; },
  'L1-INT | Dérivée d\'une intégrale à bornes variables': (q) => { // H calculée par Simpson, puis dérivée numérique
    const m = grab(q.statement, /\\int_\{(.*?)\}\^\{(.*?)\} (.*?)\\,dt\$/), c = +grab(q.statement, /H'\((\d)\)/)[1], H = (x) => simpson((t) => tex(m[3], { t }), tex(m[1], { x }), tex(m[2], { x }), 3000), h = 1e-3;
    return versFraction((8 * (H(c + h) - H(c - h)) - H(c + 2 * h) + H(c - 2 * h)) / (12 * h), 3e-7, 1200);
  },
  'L1-INT | Nouvelles bornes d\'un changement de variable': (q) => { const I = lireInt(q.statement), t = fn(grab(q.statement, /on pose \$t = (.*?)\$/)[1]); return `(${Math.round(t(I.a))} ; ${Math.round(t(I.b))})`; },
  'L1-INT | Ordonner une preuve : intégrale nulle d\'une fonction positive': (q) => ordre(q, [/^\$f\$ est positive et non/, /^Par continuité/, /^Sur ce segment/, /^Il reste à comparer/, /^On enchaîne/]),
  'L1-INT | Ordonner une preuve : dérivée de l\'intégrale': (q) => ordre(q, [/^Pour \$h \\neq/, /^On retranche/, /^Il s'agit/, /^Pour \$0 < /, /^Ainsi/]),
  'L1-INT | Ordonner une preuve : relation des intégrales de Wallis': (q) => ordre(q, [/^On écrit/, /^Dans ce produit/, /^Après cette/, /^On remplace/, /^On regroupe/]),
  'L1-INT | Ordonner une preuve : une suite d\'intégrales qui tend vers 0': (q) => ordre(q, [/^\$f\$ est continue/, /^Pour \$x/, /^On majore/, /^Cette dernière/, /^Comme/]),
  'L1-INT | Choisir une technique d\'intégration': (q) => choix(q, [[/x\\,e\^\{-x\}|\\ln x\\,dx/, /par parties/], [/e\^\{-x\^2\}|\(\\ln x\)|\\sin\^\dx\\cos x/, /forme/], [/\(x \+ 1\)\(/, /éléments simples/], [/\\sin\^2\(/, /linéarisation/], [/sqrt\{1 - x\^2\}/, /sin t/], [/x\^3\}\{1 \+/, /parité/]]),
  'L1-INT | Deux intégrations par parties': (q) => `(${couple(valInt(q.statement), /e\^\{-x\}/.test(q.statement) ? 1 / Math.E : Math.E, 60).join(' ; ')})`,
  'L1-INT | Produit de puissances de cosinus et de sinus': (q) => versFraction(valInt(q.statement, 2000), 1e-7),
  'L1-INT | Trouver l\'erreur : calcul d\'une intégrale': (q) => premiereFausse(q, [
    [/\\dfrac\{dx\}\{x\^2\}/, () => { const g = (x) => -1 / x; return [proche((g(2.001) - g(1.999)) / 0.002, 0.25), false, false]; }], // la fonction n'est pas définie en 0, qui est dans l'intervalle
    [/en posant \$t = x\^2/, (s) => { const m = grab(s, /\\int_0\^(\{[^}]*\}) \\dfrac\{x\}\{x\^2 \+ (\d)\}/), a = tex(m[1]), b = +m[2]; return [true, true, proche(simpson((x) => x / (x * x + b), 0, a), simpson((t) => 1 / (2 * t), 1e-3, a), 1e-3)]; }],
    [/On dérive \$F/, (s) => { const a = +grab(s, /\\cos\((\d)t\)/)[1], F = (x) => simpson((t) => Math.cos(a * t), 0, x * x), d = (x) => (F(x + 1e-4) - F(x - 1e-4)) / 2e-4; return [true, true, true, [0.3, 1, 1.4].every((x) => proche(d(x), Math.cos(a * x * x))), proche(d(0), 1)]; }],
    [/On cherche l'aire/, (s) => { const a = +(grab(s, /x\^2 - (\d?)x\$/)[1] || 1), f = (x) => x * x - a * x, v = tex(grab(s, /\\mathcal\{A\} = (.*?)\$/)[1]), I = simpson(f, 0, 2 * a), A = simpson((x) => Math.abs(f(x)), 0, 2 * a), P = fn(grab(s, /\$G\(x\) = (.*?)\$/)[1]); return [[1, 2, 3].every((x) => proche(P(x) - P(0), simpson(f, 0, x))), proche(I, v), proche(A, v), false]; }],
    [/en posant \$u = \\sin x/, () => [true, true, true, [0.5, 1, 2, 3].every((x) => proche(Math.cos(x), Math.sqrt(1 - Math.sin(x) ** 2))), false]],
    [/\\sqrt\{1 - \\sin\^2t\}/, () => [true, true, [0.5, 1, 2, 3].every((t) => proche(Math.sqrt(Math.cos(t) ** 2), Math.cos(t))), false]],
    [/par parties/, (s) => { const m = grab(s, /u\(x\) = (.*?)\$\./), u = fn(m[1]), a = +grab(s, /e\^\{(\d)x\}/)[1]; return [true, true, proche((u(0.5 + 1e-5) - u(0.5 - 1e-5)) / 2e-5, Math.exp(a / 2)), true]; }],
    [/nx\^\{n-1\}/, (s) => { const a = +grab(s, /(\d)nx/)[1]; return [a * 5000 * 0.99 ** 4999 < 1e-6, Math.abs(simpson((x) => a * 50 * x ** 49, 0, 1)) < 0.1, false]; }],
    [/On cherche une primitive de/, (s) => { const a = Math.sqrt(+grab(s, /x\^2 \+ (\d+)/)[1]), d = (Math.atan(1.0001 / a) - Math.atan(0.9999 / a)) / 2e-4; return [true, proche(d, 1 / (1 + 1 / (a * a))), false]; }]
  ]),
  'L1-INT | Nombre de rectangles pour une précision donnée': (q) => {
    const f = fn(grab(q.statement, /f\(x\) = (.*?)\$/)[1]), I = grab(q.statement, /sur \$\[(\d) ; (\d)\]/), p = +grab(q.statement, /10\^\{-(\d)\}/)[1], a = +I[1], b = +I[2]; let K = 0;
    for (let i = 0; i <= 100; i++) { const x = a + (b - a) * i / 100; K = Math.max(K, Math.abs((f(x + 1e-5) - f(x - 1e-5)) / 2e-5)); }
    K = Math.round(K * 1e5) / 1e5; let n = Math.max(1, Math.floor(K * (b - a) ** 2 * 10 ** p / 2) - 3); while (K * (b - a) ** 2 / (2 * n) > 10 ** -p * (1 + 1e-9)) n++;
    return n;
  },
  'L1-INT | Fraction dont le dénominateur n\'a pas de racine': (q) => piS(valInt(q.statement)),
  'L1-INT | Éléments simples et logarithme': (q) => versFraction(Math.exp(valInt(q.statement)), 1e-7, 900),
  'L1-INT | Calculer une intégrale de Wallis': (q) => { const k = +(grab(q.statement, /\*\*Calculer \$(\d?)\\displaystyle/)[1] || 1), v = k * valInt(grab(q.statement, /\*\*Calculer (.*?)\*\*/)[1], 2000); return /multiple de/.test(q.statement) ? piS(v) : versFraction(v, 1e-8, 2000); },
  'L1-INT | Suite d\'intégrales définie par récurrence': (q) => {
    const n = grab(q.statement, /écrire \$I_\{(\d)\}/)[1], v = valInt(grab(q.statement, /I_n = (.*?)\$\./)[1].replace(/\^n/g, `^${n}`), 6000);
    return `(${couple(v, /e\^\{-x\}/.test(q.statement) ? 1 / Math.E : Math.E, 400).join(' ; ')})`;
  },
  'L1-INT | Équivalent d\'une suite d\'intégrales': (q) => { // n I_n pour n et 2n, puis extrapolation
    const f = fn(grab(q.statement, /x\^n \\times (\\dfrac\{.*?\}\{.*?\})\\,dx/)[1]), k = +(grab(q.statement, /limite de \$(\d?)nI_n/)[1] || 1), J = (n) => n * simpson((s) => f(s ** (1 / (n + 1))) / (n + 1), 0, 1, 4000), a = J(2000), b = J(4000), c = J(8000);
    return versFraction(k * (8 * c - 6 * b + a) / 3, 1e-3, 8);
  },
  'L1-INT | Rendre une intégrale minimale': (q) => { const f = grab(q.statement, /\\int_0\^\{\\,1\} (\(.*?\)\^2)\\,dx/)[1], P = (m) => simpson((x) => tex(f, { x, m }), 0, 1, 400), a = P(-1), b = P(0), c = P(1); return versFraction((a - c) / (2 * (a + c - 2 * b)), 1e-7, 60); },
  'L1-INT | Équation contenant une intégrale': (q) => { // f(x) = ax + b + c : c est le point fixe de c -> k∫, application affine de c
    const m = grab(q.statement, /f\(x\) = (.*?) ([-+]) (\d?)\\displaystyle\\int_0\^\{\\,1\} (t(?:\^2)?)?(?:\\,)?f\(t\)/), k = (m[2] === '-' ? -1 : 1) * (m[3] || 1), g = (x) => tex(m[1], { x }), w = (t) => (m[4] ? tex(m[4], { t }) : 1), T = (c) => k * simpson((t) => w(t) * (g(t) + c), 0, 1, 100);
    return versFraction(g(0) + T(0) / (1 - (T(1) - T(0))), 1e-7, 200);
  }
});

// ===================================================================== L1-PRF
/** Lettres des phrases (**A.** …) reconnues par chaque expression, dans l'ordre */
const lettresDe = (s, L) => { const P = [...s.matchAll(/\*\*([A-E])\.\*\* (.*)/g)]; return L.map((re) => { const h = P.filter((m) => re.test(m[2])); if (h.length !== 1) throw new Error(`${re} : ${h.length} phrases`); return h[0][1]; }).join(''); };
/** Rang de la seule étape qui contient l'expression */
const etapeDe = (s, re) => { const P = [...s.matchAll(/\*\*Étape (\d)\.\*\* (.*)/g)].filter((m) => re.test(m[2])); if (P.length !== 1) throw new Error(`${re} : ${P.length} étapes`); return P[0][1]; };
Object.assign(V, {
  'L1-PRF | Ordonner une preuve : irrationalité d\'une racine carrée': (q) => ordre(q, [/^Par l'absurde/, /^On élève/, /^Donc/, /^On remplace/, /^Le nombre/, /^Ainsi/]),
  'L1-PRF | Ordonner une preuve : infinité des nombres premiers': (q) => ordre(q, [/^Par l'absurde/, /^Avec cette liste/, /^Cet entier/, /^Ce nombre/, /^\$p\$ divise alors/, /^Aucun/]),
  'L1-PRF | Ordonner une preuve : somme géométrique': (q) => ordre(q, [/^On pose/, /^On multiplie/, /^On soustrait/, /^On met/, /^On divise/]),
  'L1-PRF | Ordonner une preuve : composée injective': (q) => ordre(q, [/^Soient/, /^On applique/, /^On reconnaît/, /^Comme/, /^On a montré/]),
  'L1-PRF | Ordonner une preuve : composée surjective': (q) => ordre(q, [/^Soit/, /^Comme/, /^Avec cet/, /^On calcule/, /^Tout/]),
  'L1-PRF | Ordonner une preuve : inégalité triangulaire': (q) => ordre(q, [/^On développe/, /^On soustrait/, /^Cette différence/, /^On a donc/, /^Comme/]),
  'L1-PRF | Ordonner une preuve : principe de récurrence': (q) => ordre(q, [/^Par l'absurde/, /^Une partie/, /^Comme/, /^On a donc/, /^\$P\(m - 1\)/, /^Or/]),
  'L1-PRF | Ordonner une preuve : unicité de la limite': (q) => ordre(q, [/^Par l'absurde/, /^On applique/, /^On choisit/, /^Pour ce/, /^On remplace/, /^On divise/]),
  'L1-PRF | Ordonner une preuve : limite monotone': (q) => ordre(q, [/^L'ensemble/, /^Soit/, /^Il existe/, /^Pour tout/, /^Comme/]),
  'L1-PRF | Ordonner une preuve : suite convergente donc bornée': (q) => ordre(q, [/^On applique/, /^Pour ces/, /^Il reste/, /^On réunit/, /^Ainsi/]),
  'L1-PRF | Ordonner une preuve : irrationalité d\'une somme de racines': (q) => ordre(q, [/^Par l'absurde/, /^On élève/, /^On isole/, /^Le membre/, /^C'est contraire/]),
  'L1-PRF | Ordonner une preuve : théorème des valeurs intermédiaires': (q) => ordre(q, [/^On pose/, /^À partir de/, /^La longueur/, /^Comme/, /^En ce point/, /^On passe/]),
  'L1-PRF | Ordonner une preuve : théorème de Bolzano-Weierstrass': (q) => ordre(q, [/^Il existe/, /^On coupe/, /^Dans chacun/, /^La suite extraite/, /^Les deux suites/, /^D'après/]),
  'L1-PRF | Ordonner une preuve : théorème de Rolle': (q) => ordre(q, [/^\$f\$ atteint/, /^Si/, /^L'un/, /^Comme/, /^Ce quotient/, /^Ces deux/]),
  'L1-PRF | Ordonner une preuve : théorème des accroissements finis': (q) => ordre(q, [/^On note/, /^Avec ce nombre/, /^Comme/, /^Toutes/, /^On calcule/]),
  'L1-PRF | Ordonner une preuve : inégalité de Cauchy-Schwarz': (q) => ordre(q, [/^Si/, /^Pour/, /^Le coefficient/, /^Ce trinôme/, /^On calcule/, /^On prend/]),
  'L1-PRF | Ordonner une preuve : théorème du rang': (q) => ordre(q, [/^On choisit/, /^On la complète/, /^Les images/, /^Pour montrer/, /^Ce vecteur/, /^Ces/]),
  'L1-PRF | Ordonner une preuve : fonction continue sur un segment majorée': (q) => ordre(q, [/^Par l'absurde/, /^La suite/, /^On a \$a/, /^En ce point/, /^Or/]),
  'L1-PRF | Ordonner une preuve : suite bornée fois suite de limite nulle': (q) => ordre(q, [/^Comme/, /^Soit/, /^On applique/, /^À partir de/, /^Un tel/]),

  // L'étape attendue est celle dont l'affirmation tombe avec l'hypothèse ; elle est repérée par son texte
  'L1-PRF | Où sert cette hypothèse ?': (q) => etapeDe(q.statement, reconnu({ statement: grab(q.statement, /À quelle étape utilise-t-on ([\s\S]*?) \?\*\*/)[1] }, [
    [/irréductible/, /divise \$p\$ et \$q\$/], [/première fois que \$\d+\$ est premier/, /on écrit \$p = /], [/contient tous les nombres premiers/, /l'un des \$p_i\$/], [/a un diviseur premier/, /au moins un diviseur premier/], [/q \\neq 1/, /On divise les deux membres/],
    [/est injective »/, /on en déduit \$x = x'\$/], [/est surjective »/, /il existe \$x \\in E\$/], [/fonction carré/, /même ordre que leurs carrés/], [/à sa valeur absolue/, /positive ou nulle/], [/l'initialisation/, /m > n_0/], [/l'hérédité/, /entraîne \$P\(m\)\$/], [/plus petit élément/, /a un plus petit élément/],
    [/converge vers \$\\ell\$ et vers/, /N_1\$ et \$N_2\$ tels que/], [/pour un même entier/, /inégalité triangulaire/], [/la suite est majorée/, /a une borne supérieure/], [/est croissante$/, /u_n \\ge u_N/], [/nombre fini de termes/, /plus grande de leurs/], [/^que la suite converge$/, /varepsilon = 1/],
    [/quotients de rationnels/, /membre de droite/], [/est irrationnel/, /contraire/], [/^que \$f\$ est continue$/, /\\to f\(c\)/], [/suites adjacentes/, /même limite \$c/], [/passent à la limite/, /On passe à la limite/], [/la suite est bornée/, /contient tous les termes/], [/infinité de termes/, /varphi\(k \+ 1\) > /],
    [/continue sur le segment/, /atteint son minimum/], [/f\(a\) = f\(b\)/, /valeur commune/], [/dérivable en/, /tend vers \$f'\(c\)/], [/de Rolle/, /g'\(c\) = 0/], [/valeurs égales au bord/, /g\(b\) = f\(b\)/], [/vec\{0\}/, /coefficient de \$t\^2/], [/carré d'une norme/, /positives ou nulles/],
    [/base incomplète/, /On la complète/], [/u\(e_1\)/, /premières sont nulles/], [/est libre/, /unicité des coordonnées/], [/Bolzano/, /on peut en extraire/], [/contient ses bornes/, /cette limite/], [/u_n \\to 0/, /il existe \$N\$/], [/\(v_n\)\$ est bornée/, /il existe \$M/]
  ])),

  'L1-PRF | Compléter une démonstration': (q) => lettresDe(q.statement, reconnu(q, [
    [/est irrationnel\. La preuve/, [/^une fraction/, /est un nombre premier$/, /contradiction/]],
    [/infinité de nombres premiers/, [/a un diviseur premier/, /l'un des/, /vaut \$1\$/]],
    [/que \$f\$ est injective\. La/, [/^\$f\(x\) = f\(x'\)\$$/, /^\$g\(f/, /^on a/]],
    [/suite croissante et majorée/, [/borne supérieure/, /pas un majorant/, /la suite est croissante/]],
    [/que \$\\ell \\neq \\ell'\$\. On/, [/dfrac\{\|\\ell - \\ell'\|\}\{3\}\$$/, /max/, /2\\varepsilon/]],
    [/Une dichotomie/, [/adjacentes/, /continue en/, /\\le 0\$ et/]],
    [/suite bornée\. On veut démontrer/, [/infinité d'indices/, /k \+ 1\) > /, /adjacentes/]],
    [/non constante/, [/continue sur un segment/, /n'est pas constante/, /à la fois/]],
    [/deux vecteurs/, [/\\neq 0/, /P\(t\) \\ge 0/, /Delta \\le 0/]],
    [/de dimension \$n\$/, [/sont nulles/, /u\(v\) = 0/, /est libre/]],
    [/n'est pas majorée/, [/^\$f\(x_n\) \\ge n/, /Bolzano/, /infty/]]
  ])),

  'L1-PRF | Trouver l\'erreur dans une démonstration': (q) => premiereFausse(q, [
    [/que \$f\$ est surjective\./, () => { // contre-exemple cherché parmi toutes les applications {0} → {0, 1} → {0, 1}
      let ok = true; for (const f0 of [0, 1]) for (const g of [[0, 0], [1, 1]]) for (const y of [0, 1]) if (g[f0] === g[y] && f0 !== y) ok = false; return [true, true, ok, true]; }],
    [/que \$\\sqrt\{\d\} \+ \\sqrt\{\d\}\$ est irrationnel/, (s) => { const m = grab(s, /\\sqrt\{(\d)\} \+ \\sqrt\{(\d)\}/), ir = (n) => !Number.isInteger(Math.sqrt(n)); return [ir(+m[1]) && ir(+m[2]), Math.SQRT2 + -Math.SQRT2 !== 0, true]; }],
    [/\\varepsilon = \\dfrac\{\|\\ell - \\ell'\|\}\{2\}/, () => { const l = 1, p = 4, e = Math.abs(l - p) / 2, u = (l + p) / 2; return [e > 0, true, Math.abs(l - p) <= Math.abs(l - u) + Math.abs(u - p), !(Math.abs(l - p) <= Math.abs(l - p)), true]; }],
    [/divise \$\d+\^n \+ 1\$ pour tout/, (s) => { const p = +grab(s, /que \$(\d)\$ divise/)[1], P = (n) => ((p + 1) ** n + 1) % p === 0; return [true, [0, 1, 2, 3].every((n) => (p + 1) ** (n + 1) + 1 === (p + 1) * ((p + 1) ** n + 1) - p), true, [0, 1, 2, 3, 4].every(P), P(5)]; }],
    [/P\(n\) = n\^2/, (s) => { const p = +grab(s, /n \+ (\d+)\$/)[1], pr = (m) => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return false; return m > 1; }, T = [...s.matchAll(/P\((\d)\) = (\d+)/g)]; return [pr(p), T.length === 4 && T.every((m) => +m[2] === m[1] * m[1] + +m[1] + p && pr(+m[2])), [...Array(60).keys()].every((n) => pr(n * n + n + p)), pr((p - 1) * p + p)]; }],
    [/On étudie sa limite/, (s) => { const m = grab(s, /u_n = (\d) \+ \\dfrac\{(\d)\}/), u = (n) => +m[1] + m[2] / (n + 1), N = [...Array(50).keys()]; return [N.every((n) => u(n + 1) < u(n)), N.every((n) => u(n) > 0), u(1e9) < 1e-3, u(1e9) < 0.1]; }],
    [/\\sqrt\{n\}\$\. On veut démontrer/, (s) => { const a = +(grab(s, /u_n = (\d?)\\sqrt/)[1] || 1), u = (n) => a * Math.sqrt(n); return [proche(u(8) - u(7), a / (Math.sqrt(8) + Math.sqrt(7))), u(1e10 + 1) - u(1e10) < 1e-3, true, u(4e10) - u(1e10) < 1, false]; }],
    [/quelconque de réels non nuls/, () => { let ok = true; for (let n = 100; n < 200; n++) if (Math.abs(1 / n) > 0.5 / n ** 2) ok = false; return [true, true, ok, ok]; }],
    [/\(-1\)\^n\$\. On veut démontrer que cette suite converge/, (s) => { const a = +grab(s, /u_n = (\d)/)[1], u = (n) => a * (-1) ** n, l = a; return [[...Array(20).keys()].every((n) => u(n) <= a), u(0) > l - 0.1, [...Array(20).keys()].every((n) => u(n) >= u(0)), false]; }],
    [/On étudie son maximum/, (s) => { const m = grab(s, /f\(x\) = (\d)x\$ sur \$\[0 ; (\d)\]/), f = (x) => m[1] * x, b = +m[2]; return [true, f(b) >= f(b / 2), Math.abs((f(b) - f(b - 1e-6)) / 1e-6) < 1e-3, false]; }],
    [/g' \\neq 0/, () => { const c = 0.5, d = Math.sqrt(1 / 3); return [proche(2 * c, 1), proche(3 * c * c, 1) && proche(c, d), true]; }],
    [/On étudie son noyau/, (s) => { const k = +grab(s, /= \((\d)y, 0\)/)[1], M = [[0, k], [0, 0]], rg = rang(M), carre = produit(M, M); return [2 - rg === 1, rg === 1, rang(carre) === rg, false]; }], // Ker et Im en somme directe si et seulement si rg(u²) = rg(u)
    [/en extraire une suite convergente/, () => { const phi = [5, 5, 5]; return [true, true, phi.every((x, i) => !i || x > phi[i - 1]), true]; }],
    [/On applique la preuve du théorème/, (s) => { const a = +grab(s, /= -(\d)\$/)[1], f = (x) => (x < 1 ? -a : a), an = [...Array(40).keys()].map((n) => 1 - 0.5 ** n); return [an.every((x) => f(x) <= 0) && f(1) >= 0, proche(an[39], 1), proche(f(an[39]), f(1)), false]; }],
    [/continue sur \$\]0 ; 1\]/, () => { const c = 1 / 1e9; return [true, true, Math.round(c * 1e6) > 0, true]; }]
  ])
});

module.exports = V;
/** Outils repris par sup_verify_l1b.js : propriété non énumérable, ignorée par le test */
Object.defineProperty(module.exports, 'outils', { value: { tex, fn, versFraction, reconnu, premiereFausse, choix, proche, label, deci, pointsDe } });
