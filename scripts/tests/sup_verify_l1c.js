'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL1c.js, chapitre L1-CAL (appelé par test_complements_sup.js).
 * Chaque fonction relit l'énoncé affiché et retrouve la réponse par une autre voie : les sommes sont additionnées terme à terme, les identités
 * testées sur des valeurs tirées au hasard, les équations et inéquations résolues par balayage. Outils communs : sup_tools.js.
 */
const { grab, ordre, multi } = require('./sup_tools');

/**
 * Compile une formule LaTeX en fonction de ses variables : nombres, fractions, racines, puissances, factorielles, coefficients binomiaux, sommes et
 * produits (y compris sur 1 ≤ i ≤ j ≤ n), valeurs absolues, parties entières, fonctions usuelles, suites a_k (variables « a_ » = fonctions de l'indice).
 */
const compile = (src) => {
  const s = String(src).replace(/\\left|\\right|\\displaystyle|\\!|\\,|\\;|\\big|\\Big/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac|\\tfrac/g, '\\frac').replace(/\s+/g, ' ').trim();
  const FN = { ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp };
  const STOP = /^(?:\\(?:times|cdot|le|ge|neq|rfloor|quad|text)(?![a-z])|[=<>])/;
  let i = 0, barre = 0;
  const sp = () => { while (s[i] === ' ') i++; };
  const is = (t) => { sp(); if (s.startsWith(t, i) && !(/^\\[a-z]+$/i.test(t) && /[a-z]/i.test(s[i + t.length] || ''))) { i += t.length; return true; } return false; };
  const need = (t) => { if (!is(t)) throw new Error(`formule : « ${t} » attendu, rang ${i} de ${s}`); };
  const dans = (fin) => { const b = barre; barre = fin === '|' ? 1 : 0; const v = sum(); need(fin); barre = b; return v; };
  const group = () => { sp(); if (is('{')) return dans('}'); if (/\d/.test(s[i])) { const v = +s[i++]; return () => v; } return simple(); };
  const suffixe = (b) => {
    let v = b;
    for (;;) {
      if (is('!')) { const w = v; v = (e) => { let p = 1; for (let k = 2; k <= w(e); k++) p *= k; return p; }; } else if (is('^')) { const w = v, x = group(); v = (e) => w(e) ** x(e); } else return v;
    }
  };
  const fnAt = () => { sp(); const m = s.slice(i).match(/^\\([a-z]+)/); return m && FN[m[1]] ? m[1] : null; };
  const suite = () => { sp(); return i < s.length && /[\da-zA-Z({|\\]/.test(s[i]) && !(s[i] === '|' && barre) && !STOP.test(s.slice(i)); };
  const binom = (n, k) => { let v = 1; for (let j = 1; j <= k; j++) v = v * (n - k + j) / j; return k < 0 || k > n ? 0 : Math.round(v); };
  function atom() {
    const f = fnAt();
    if (!f) return simple();
    i += f.length + 1;
    const k = is('^') ? group() : () => 1; let v;
    if (is('(')) v = dans(')'); else { v = simple(); while (suite() && !fnAt()) { const a = v, b = simple(); v = (e) => a(e) * b(e); } }
    return (e) => FN[f](v(e)) ** k(e);
  }
  function grande(plus) {
    need('_'); need('{'); const z = plus ? 0 : 1;
    const t = s.slice(i).match(/^ ?1 \\le i (\\le|<) j \\le (\d+|n)\}/);
    if (t) { i += t[0].length; const c = prod(), M = t[2]; return (e) => { let v = 0; const n = M === 'n' ? e.n : +M; for (let a = 1; a <= n; a++) for (let b = a + (t[1] === '<' ? 1 : 0); b <= n; b++) v += c(Object.assign({}, e, { i: a, j: b })); return v; }; }
    sp(); const x = s[i++]; need('='); const lo = dans('}'); need('^'); const hi = group(), c = prod();
    return (e) => { let v = z; const h = hi(e); for (let k = lo(e); k <= h; k++) { const w = c(Object.assign({}, e, { [x]: k })); v = plus ? v + w : v * w; } return v; };
  }
  function simple() {
    if (is('(')) return suffixe(dans(')'));
    if (is('{')) return suffixe(dans('}'));
    if (is('|')) { const v = dans('|'); return suffixe((e) => Math.abs(v(e))); }
    if (is('\\lfloor')) { const v = dans('\\rfloor'); return suffixe((e) => Math.floor(v(e) + 1e-10)); }
    if (is('\\frac')) { const a = group(), b = group(); return suffixe((e) => a(e) / b(e)); }
    if (is('\\binom')) { const a = group(), b = group(); return suffixe((e) => binom(a(e), b(e))); }
    if (is('\\sqrt')) { const a = group(); return suffixe((e) => Math.sqrt(a(e))); }
    if (is('\\sum')) return grande(true);
    if (is('\\prod')) return grande(false);
    if (is('\\pi')) return suffixe(() => Math.PI);
    sp();
    const m = s.slice(i).match(/^\d+(?:\.\d+)?/);
    if (m) { i += m[0].length; const v = +m[0]; return suffixe(() => v); }
    const c = s[i] || '';
    if (/[a-zA-Z]/.test(c)) {
      i++;
      if (is('_')) { const k = group(); return suffixe((e) => e[c + '_'](k(e))); }
      return suffixe((e) => { if (c in e) return e[c]; if (c === 'e') return Math.E; throw new Error('variable inconnue ' + c); });
    }
    throw new Error(`formule non lue, rang ${i} : ${s}`);
  }
  function prod() {
    let v = atom();
    for (;;) { if (is('\\times') || is('\\cdot') || suite()) { const a = v, b = atom(); v = (e) => a(e) * b(e); } else return v; }
  }
  function sum() {
    let v;
    if (is('-')) { const a = prod(); v = (e) => -a(e); } else { is('+'); v = prod(); }
    for (;;) { const p = is('+') ? 1 : is('-') ? -1 : 0; if (!p) return v; const a = v, b = prod(); v = (e) => a(e) + p * b(e); }
  }
  const v = sum(); sp();
  if (i < s.length) throw new Error(`formule lue en partie (${s.slice(i)}) : ${s}`);
  return v;
};
const val = (src, e = {}) => compile(src)(e);
/** Relation « A = B », « A ≤ B »… : fonction des variables, vraie ou fausse */
const relation = (src) => {
  const m = src.match(/^([\s\S]*?) ?(=|\\le(?![a-z])|\\ge(?![a-z])|<|>) ?([\s\S]*)$/), hors = src.replace(/_\{[^{}]*\}/g, (x) => '§'.repeat(x.length)), k = hors.search(/(?:=|\\le(?![a-z])|\\ge(?![a-z])|<|>)/);
  if (!m || k < 0) throw new Error('relation non lue : ' + src);
  const op = hors.slice(k).match(/^(?:=|\\le|\\ge|<|>)/)[0], A = compile(src.slice(0, k)), B = compile(src.slice(k + op.length));
  return (e) => { const a = A(e), b = B(e), t = 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); return op === '=' ? Math.abs(a - b) <= t : op === '\\le' ? a <= b + t : op === '\\ge' ? a >= b - t : op === '<' ? a < b - t : a > b + t; };
};
/** Vraie pour 600 jeux de valeurs, entières, demi-entières et quelconques ? */
const toujours = (texte) => {
  const R = relation(texte.replace(/^\$|\$$/g, ''));
  let g = 12345; const al = () => { g = (g * 1103515245 + 12345) % 2147483648; return g / 2147483648; };
  const reel = (t) => { const v = (al() - 0.5) * 8; return t % 3 === 0 ? Math.round(v) : t % 3 === 1 ? Math.round(2 * v) / 2 : v; };
  for (let t = 0; t < 600; t++) {
    const pos = () => { const v = Math.abs(reel(t)); return v || 1; }, A = [...Array(40)].map(() => reel(t)), B = [...Array(40)].map(() => reel(t));
    if (!R({ x: reel(t), y: reel(t), a: t % 4 ? pos() : pos() / 10, b: pos(), n: 2 + (t % 5), a_: (k) => A[k], b_: (k) => B[k] })) return false;
  }
  return true;
};
const jugerTout = (q) => multi(q, (t) => toujours(t.trim()));

/** Ensemble des solutions, à bornes entières, par essai de tous les quarts d'entiers entre -80 et 80 */
const ensemble = (f) => {
  const ok = (x) => { const v = f(x); return v === true; }, out = []; let deb = null;
  for (let n = -320; n <= 320; n++) {
    const x = n / 4, here = ok(x);
    if (here && deb === null) deb = n;
    if (deb !== null && (!here || n === 320)) {
      const a = deb, b = here ? n : n - 1;
      out.push([a === -320 ? ']-∞' : a % 4 === 0 ? `[${a / 4}` : `]${(a - 1) / 4}`, b === 320 ? '+∞[' : b % 4 === 0 ? `${b / 4}]` : `${(b + 1) / 4}[`].join(' ; ')); deb = null;
    }
  }
  return out.join(' ∪ ');
};
const reduite = (x, max = 60) => { for (let q = 1; q <= max; q++) { const p = Math.round(x * q); if (Math.abs(x * q - p) < 1e-7) return [p, q]; } throw new Error('fraction introuvable : ' + x); };
const fracS = (x) => { const [p, q] = reduite(x, 400); return q === 1 ? String(p) : `${p}/${q}`; };
/** Réel multiple de π → « 5π/6 » */
const enPi = (x) => { const [p, q] = reduite(x / Math.PI, 200); return p === 0 ? '0' : `${p < 0 ? '-' : ''}${Math.abs(p) === 1 ? '' : Math.abs(p)}π${q === 1 ? '' : '/' + q}`; };
/** Racines de f dans [a ; b[, par changement de signe puis dichotomie (zéros simples) */
const racines = (f, a, b, N = 7919) => {
  const L = [], h = (b - a) / N, d = h * 0.4142; // départ décalé : aucune racine sur la grille
  for (let k = -1; k < N; k++) {
    let u = a + d + k * h, v = u + h; if (f(u) * f(v) > 0) continue;
    for (let t = 0; t < 70; t++) { const m = (u + v) / 2; if (f(u) * f(m) <= 0) v = m; else u = m; }
    const r = (u + v) / 2; if (r > a - 1e-9 && r < b - 1e-9) L.push(r);
  }
  return L;
};
const zeros = (texte) => { const [g, d] = texte.split('='), A = compile(g), B = compile(d); return racines((x) => A({ x }) - B({ x }), 0, 2 * Math.PI); };
const minimum = (f, a, b) => { let u = a, v = b; for (let t = 0; t < 300; t++) { const p = u + (v - u) / 3, q = v - (v - u) / 3; if (f(p) < f(q)) v = q; else u = p; } return f((u + v) / 2); };
/** Coefficients d'un développement, par multiplications successives : [[coefficient, exposant], …]^n */
const puissance = (T, n) => { let P = new Map([[0, 1]]); for (let t = 0; t < n; t++) { const Q = new Map(); for (const [e, c] of P) for (const [k, x] of T) Q.set(e + x, (Q.get(e + x) || 0) + c * k); P = Q; } return P; };
const premiereFausse = (q, cas) => {
  const hit = cas.filter(([re]) => re.test(q.statement)); if (hit.length !== 1) throw new Error(`énoncé reconnu ${hit.length} fois`);
  const L = [...q.statement.matchAll(/\*\*Ligne \d+\*\* : ([\s\S]*?)(?=\n\n)/g)].map((m) => m[1]), v = hit[0][1](L, q.statement), k = v.findIndex((x) => !x);
  if (v.length !== L.length) throw new Error(`${L.length} lignes, ${v.length} vérités`);
  if (k < 0) throw new Error('aucune ligne fausse');
  return k + 1;
};
/** Formules d'un texte, sans les dollars */
const F = (t) => [...t.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
const memes = (f, g, points) => points.every((x) => f(x) === g(x));
const grille = [...Array(241)].map((_, k) => (k - 120) / 4);
const S = (q) => val(grab(q.statement, /Calculer \$[SA] = ([\s\S]*?)\$(?:\.| sans)/)[1]);

module.exports = {
  // ------------------------------------------------------------------- Palier 1 : tout est additionné terme à terme
  'L1-CAL | Lire une petite somme': S,
  'L1-CAL | Somme d\'une expression affine': S,
  'L1-CAL | Somme géométrique': S,
  'L1-CAL | Factorielles et coefficients binomiaux': S,
  'L1-CAL | Cosinus et sinus du double': (q) => {
    const m = grab(q.statement, /tel que \$\\(cos|sin) x = (.*?)\$/), v = val(m[2]), obtus = /\\pi\\right\]/.test(q.statement) && !/\\left\[0/.test(q.statement);
    const x = m[1] === 'cos' ? Math.acos(v) : obtus ? Math.PI - Math.asin(v) : Math.asin(v);
    return /Calculer \$\\sin/.test(q.statement) ? Math.sin(2 * x) : Math.cos(2 * x);
  },
  'L1-CAL | Être loin d\'un nombre': (q) => { const R = relation(grab(q.statement, /inéquation \$(.*?)\$/)[1]); return ensemble((x) => R({ x })); },
  'L1-CAL | Règles de calcul : vrai ou faux': jugerTout,

  // ------------------------------------------------------------------- Palier 2
  'L1-CAL | Changer d\'indice': (q) => { // les termes des deux sommes sont comparés un à un
    const m = grab(q.statement, /\\sum_\{k=(\d+)\}\^\{(\d+)\} (.*?)\$, on pose \$j = k - (\d+)\$/), f = compile(m[3]), p = +m[4], a = +m[1] - p, b = +m[2] - p, c = [];
    for (let k = +m[1]; k <= +m[2]; k++) c.push(f({ k }) / (k - p) - (k - p));
    if (new Set(c).size !== 1) throw new Error('c variable');
    return `(${a} ; ${b} ; ${c[0]})`;
  },
  'L1-CAL | Somme télescopique': S,
  'L1-CAL | Coefficient dans un développement': (q) => {
    const m = grab(q.statement, /coefficient de \$x(?:\^(\d+))?\$ .*\$\((\d*)x ([-+]) (\d+)\)\^(\d+)\$/);
    return puissance([[+(m[2] || 1), 1], [(m[3] === '-' ? -1 : 1) * m[4], 0]], +m[5]).get(+(m[1] || 1));
  },
  'L1-CAL | Somme double sur un rectangle': S,
  'L1-CAL | Valeur exacte par une formule d\'addition': (q) => {
    const m = grab(q.statement, /exacte de \$\\(cos|sin)\\left\((.*?)\\right\)\$/), x = val(m[2]), v = m[1] === 'cos' ? Math.cos(x) : Math.sin(x), a = Math.sqrt(6), b = Math.sqrt(2);
    const hit = [['(√6+√2)/4', (a + b) / 4], ['(√6-√2)/4', (a - b) / 4], ['(√2-√6)/4', (b - a) / 4], ['-(√6+√2)/4', -(a + b) / 4]].filter(([, w]) => Math.abs(v - w) < 1e-9);
    if (hit.length !== 1) throw new Error('valeur non reconnue'); return hit[0][0];
  },
  'L1-CAL | Transformer un produit en somme': (q) => { // essai de tous les couples
    const m = grab(q.statement, /\$\$([^=]*?) = ([\s\S]*?),\$\$/), A = compile(m[1]), B = compile(m[2]), ok = [];
    for (let p = 2; p <= 20; p++) for (let k = 1; k < p; k++) if ([0.3, 0.71, 1.9, 2.77].every((x) => Math.abs(A({ x }) - B({ x, p, q: k })) < 1e-9)) ok.push(`(${p} ; ${k})`);
    if (ok.length !== 1) throw new Error(ok.length + ' couples'); return ok[0];
  },
  'L1-CAL | Équation trigonométrique sur un tour de cercle': (q) => { const Z = zeros(grab(q.statement, /Résoudre \$(.*?)\$ sur/)[1]); if (Z.length !== 2) throw new Error(Z.length + ' racines'); return `(${Z.map(enPi).join(' ; ')})`; },
  'L1-CAL | Inéquation trigonométrique sur le cercle': (q) => { // essai des multiples de π/24
    const R = relation(grab(q.statement, /inéquation \$(.*?)\$\./)[1]), tour = /\]-\\pi ; \\pi\]/.test(q.statement) ? [-23, 24] : [0, 47], ok = [];
    for (let k = tour[0]; k <= tour[1]; k++) if (R({ x: k * Math.PI / 24 })) ok.push(k);
    const a = ok[0], b = ok[ok.length - 1]; if (b - a + 1 !== ok.length) throw new Error('plusieurs morceaux');
    const strict = a % 2 !== 0, P = (n) => enPi(n * Math.PI / 24), lab = grab(q.statement, /aria-label="([^"]*)"/)[1], ge = />|\\ge/.test(grab(q.statement, /inéquation \$(.*?)\$\./)[1]);
    if (ge !== /à droite|au-dessus/.test(lab)) throw new Error('figure et inéquation en désaccord');
    return strict ? `]${P(a - 1)} ; ${P(b + 1)}[` : `[${P(a)} ; ${P(b)}]`;
  },
  'L1-CAL | Transformer une somme : vrai ou faux': jugerTout,

  // ------------------------------------------------------------------- Palier 3
  'L1-CAL | Somme double sur un triangle': S,
  'L1-CAL | Linéariser une puissance': (q) => { // système linéaire obtenu en trois points
    const m = grab(q.statement, /\$\$([^=]*?) = ([\s\S]*?)\.\$\$/), A = compile(m[1]), B = compile(m[2]), n = /trois/.test(q.statement) ? 3 : 2, X = [0.37, 0.52, 0.81].slice(0, n);
    const M = X.map((x) => [...Array(n)].map((_, k) => B({ x, a: +(k === 0), b: +(k === 1), c: +(k === 2) })).concat(A({ x })));
    for (let c = 0; c < n; c++) for (let l = 0; l < n; l++) if (l !== c) { const f = M[l][c] / M[c][c]; M[l] = M[l].map((v, k) => v - f * M[c][k]); }
    const V = M.map((l, k) => l[n] / l[k]), e = { a: V[0], b: V[1], c: V[2] };
    for (const x of [1.3, 2.2, 4.1]) if (Math.abs(A({ x }) - B(Object.assign({ x }, e))) > 1e-9) throw new Error('identité fausse');
    return `(${V.map(fracS).join(' ; ')})`;
  },
  'L1-CAL | Réunir cosinus et sinus': (q) => { // maximum de la fonction, cherché parmi les multiples de π/12
    const f = compile(grab(q.statement, /\$\$([\s\S]*?) = R/)[1]); let R = -1, k = 0;
    for (let j = -11; j <= 12; j++) { const v = f({ x: j * Math.PI / 12 }); if (v > R + 1e-9) { R = v; k = j; } }
    for (let j = 0; j < 700; j++) if (Math.abs(f({ x: j / 100 }) - R * Math.cos(j / 100 - k * Math.PI / 12)) > 1e-9) throw new Error('forme fausse');
    const e = Math.abs(R - Math.round(R)) < 1e-9 ? String(Math.round(R)) : `${Math.round(R / Math.SQRT2) === 1 ? '' : Math.round(R / Math.SQRT2)}√2`;
    return `(${e} ; ${enPi(k * Math.PI / 12)})`;
  },
  'L1-CAL | Reconnaître la formule du binôme': S,
  'L1-CAL | Décomposer, puis télescoper': S,
  'L1-CAL | Inéquation avec un quotient': (q) => { const R = relation(grab(q.statement, /inéquation \$(.*?)\$\./)[1]); return ensemble((x) => { const v = R({ x }), w = R({ x: x + 1e-7 }), u = R({ x: x - 1e-7 }); return v && (u || w) && !(val(grab(q.statement, /\\dfrac\{.*?\}\{(.*?)\}/)[1], { x }) === 0); }); },
  'L1-CAL | Équation en nx : ne pas perdre de solutions': (q) => { const Z = zeros(grab(q.statement, /équation \$(.*?)\$ sur/)[1]); return `(${Z.length} ; ${enPi(Z[0])})`; },
  'L1-CAL | Binôme et trigonométrie : vrai ou faux': jugerTout,
  'L1-CAL | Trouver l\'erreur dans un calcul': (q) => premiereFausse(q, [
    [/^On résout, pour \$x \\neq/, (L, s) => { // mêmes solutions que l'inéquation de départ ?
      const R = relation(grab(s, /inéquation \$(.*?)\$/)[1]), b = +grab(s, /neq (\d+)/)[1], X = grille.filter((x) => x !== b), f = (x) => R({ x });
      return [F(L[0])[1], F(L[1])[0], F(L[2])[0], F(L[3])[0]].map((t) => { const T = relation(t); return memes(f, (x) => T({ x }), X); });
    }],
    [/\(\d+k \+ \d+\)\$, pour/, (L, s) => { const f = compile(grab(s, /S_n = (.*?)\$/)[1]); return [F(L[0])[0], F(L[1])[0], F(L[2])[0]].map((t) => { const g = compile(t.split('S_n = ')[1]); return [1, 2, 3, 7].every((n) => Math.abs(f({ n }) - g({ n })) < 1e-9); }); }],
    [/On calcule \$S = .*\(k - \d+\)\^2/, (L, s) => { const p = +grab(s, /n > (\d+)/)[1], f = compile(grab(s, /calcule \$S = (.*?)\$/)[1]), N = [p + 1, p + 2, p + 6], ok = (t) => { const g = compile(t.split('S = ')[1]); return N.every((n) => Math.abs(f({ n }) - g({ n })) < 1e-9); }; return [F(L[0])[0] === `j = k - ${p}` && F(L[0])[1] === `k = j + ${p}`, +grab(L[1], /k = (\d+)/)[1] - p === +grab(L[1], /j = (\d+)/)[1], ok(F(L[2])[0]), ok(F(L[3])[0])]; }],
    [/^On résout \$\\sin\(/, (L, s) => { // nombre de solutions décrites par chaque ligne dans [0 ; 2π[
      const Z = zeros(grab(s, /résout \$(.*?)\$/)[1]), n = +grab(s, /sin\((\d)x/)[1], D = [], decrit = (a, b, T, d) => { const E = []; for (const u of [a, b]) for (let k = -9; k < 30; k++) { const x = (u + k * T) / d; if (x > -1e-9 && x < 2 * Math.PI - 1e-9) E.push(x); } return E.sort((x, y) => x - y); };
      const egal = (E) => E.length === Z.length && E.every((x, k) => Math.abs(x - Z[k]) < 1e-7), ang = (l) => [...l.matchAll(/x = (.*?) \+ 2k\\pi/g)].map((m) => val(m[1]));
      D.push(Math.abs(val(grab(L[0], /= \\sin\\left\((.*?)\\right\)/)[1].replace(/^/, '\\sin(') + ')') - val(grab(s, /x\) = (.*?)\$/)[1])) < 1e-9);
      D.push(egal(decrit(...ang(L[1]), 2 * Math.PI, n)), egal(decrit(...ang(L[2]), 2 * Math.PI, 1)), Z.length === 2); return D;
    }],
    [/^On sait que .* On encadre/, (L, s) => { const m = grab(s, /\$(\d+) \\le x \\le (\d+)\$ et \$(\d+) \\le y \\le (\d+)\$/).slice(1).map(Number), V = [m[0] - m[3], m[1] - m[2]], t = (l, d) => { const k = grab(l, /\$(-?\d+) \\le x - y(?: \+ 1)? \\le (-?\d+)\$/); return V[0] + d >= +k[1] && V[1] + d <= +k[2]; }; return [true, t(L[1], 0), t(L[2], 1)]; }],
    [/^On cherche le coefficient/, (L, s) => {
      const m = grab(s, /x\^(\d)\$ dans le développement de \$\((\d)x \+ (\d)\)\^(\d)\$/).map(Number), c = puissance([[m[2], 1], [m[3], 0]], m[4]).get(m[1]);
      return [[...Array(m[4] + 1)].reduce((t, _, k) => t + val(F(L[0])[0], { k, x: 1.7 }), 0).toFixed(6) === ((m[2] * 1.7 + m[3]) ** m[4]).toFixed(6), relation(F(L[1])[1])({}), Math.abs(val(F(L[2])[0], { x: 2 }) - c * 2 ** m[1]) < 1e-9, +F(L[3])[0] === c];
    }],
    [/par récurrence que, pour \*\*tout réel\*\*/, () => { const h = (x, n) => (1 + x) ** n >= 1 + n * x - 1e-9; return [h(-4, 0), true, grille.every((x) => (1 + x) ** 3 >= (1 + 2 * x) * (1 + x) - 1e-9), true]; }],
    [/\\sum_\{i=1\}\^\{n\} \\sum_\{j=i\}/, (L, s) => { const f = compile(grab(s, /calcule \$S = (.*?)\$/)[1]), ok = (l) => { const g = compile(F(l).pop().split(/S = /)[1]); return [2, 3, 6].every((n) => Math.abs(f({ n }) - g({ n })) < 1e-9); }; return [/1 \\le i \\le j \\le n/.test(L[0]), ok(L[1]), ok(L[2])]; }],
    [/^On résout dans \$\\mathbb\{R\}\$ l'équation \$\\sqrt/, (L, s) => { // solutions entières de chaque ligne
      const sol = (t) => { const R = relation(t), E = []; for (let x = -15; x <= 15; x++) if (R({ x })) E.push(x); return E.join(); }, dep = sol(grab(s, /équation \$(.*?)\$/)[1]), l1 = sol(F(L[0])[1]), inclus = dep.split(',').every((x) => l1.split(',').includes(x));
      return [inclus, sol(F(L[1])[0]) === l1, sol(F(L[2])[0]) === l1, F(L[3]).map(Number).sort((a, b) => a - b).join() === dep];
    }]
  ]),

  // ------------------------------------------------------------------- Palier 4
  'L1-CAL | Retrouver la borne d\'une somme': (q) => { const R = relation(grab(q.statement, /tel que \$(.*?)\$/)[1]), ok = []; for (let n = 1; n <= 80; n++) if (R({ n })) ok.push(n); if (ok.length !== 1) throw new Error(ok.length + ' valeurs'); return ok[0]; },
  'L1-CAL | Retrouver le terme à partir de la somme': (q) => { const f = compile(grab(q.statement, /u_k = (.*?)\$/)[1]), u = (n) => f({ n }) - f({ n: n - 1 }), a = u(8) - u(7); return `(${a} ; ${f({ n: 1 }) - a})`; },
  'L1-CAL | Extremum trouvé par une inégalité': (q) => { // recherche numérique sur l'ensemble décrit
    const s = q.statement; let m;
    if ((m = s.match(/f\(x\) = (.*?)\$ sur/))) { const f = compile(m[1]); return minimum((t) => f({ x: Math.exp(t) }), -6, 6); }
    if ((m = s.match(/produit \$xy\$ .*tels que \$(\d*)x \+ (\d*)y = (\d+)\$/))) { const [a, b, c] = [+(m[1] || 1), +(m[2] || 1), +m[3]]; return -minimum((x) => -x * (c - a * x) / b, 0, c / a); }
    if ((m = s.match(/de \$(\d*)x \+ (\d*)y\$ .*= (\d+)\$/))) { const R = Math.sqrt(+m[3]); return -minimum((t) => -(m[1] || 1) * R * Math.cos(t) - (m[2] || 1) * R * Math.sin(t), 0, Math.PI / 2); }
    m = grab(s, /x\^2 \+ y\^2\$ .*tels que \$(\d*)x \+ (\d*)y = (\d+)\$/); const [a, b, c] = [+(m[1] || 1), +(m[2] || 1), +m[3]];
    return minimum((x) => x * x + ((c - a * x) / b) ** 2, -50, 50);
  },
  'L1-CAL | Terme constant d\'un développement': (q) => {
    const m = grab(q.statement, /\\left\((\d*)x(?:\^(\d))? ([-+]) \\dfrac\{(\d+)\}\{x(?:\^(\d))?\}\\right\)\^(\d)/);
    return puissance([[+(m[1] || 1), +(m[2] || 1)], [(m[3] === '-' ? -1 : 1) * m[4], -(m[5] || 1)]], +m[6]).get(0);
  },
  'L1-CAL | Sommer des parties entières par paquets': S,
  'L1-CAL | Équation avec un cosinus et un sinus': (q) => { const Z = zeros(grab(q.statement, /Résoudre \$(.*?)\$ sur/)[1]); if (Z.length !== 2) throw new Error(Z.length + ' racines'); return `(${Z.map(enPi).join(' ; ')})`; },
  'L1-CAL | Inégalités et parties entières : vrai ou faux': jugerTout,

  // ------------------------------------------------------------------- Étapes à remettre dans l'ordre
  'L1-CAL | Remettre un raisonnement dans l\'ordre': (q) => {
    const cas = [
      [/sum_\{k=1\}\^\{n\} k = /, [/^On pose \$S/, /à partir du dernier/, /^On ajoute ces deux/, /chacun des \$n\$ termes/, /^On divise par \$2/]],
      [/^Soit \$q/, [/^On pose \$S/, /^Par linéarité/, /télescopique/, /^Comme \$q\^0/, /^Puisque/]],
      [/\|3x - 6\|/, [/équivaut à l'encadrement/, /^On ajoute \$6/, /^On divise/, /ensemble des solutions/]],
      [/^On note \$C/, [/^En développant le cube/, /^On additionne cette égalité/, /^Le membre de droite/, /^En égalant/, /^On factorise/]],
      [/^On démontre que \$a\^n/, [/^On développe/, /^Chaque terme/, /^En posant/, /^La somme des/, /^Or \$u_0/]],
      [/n\\,2\^\{n-1\}/, [/^Le terme d'indice/, /^Pour ces indices/, /^On sort/, /^On pose \$j/, /^D'après la formule du binôme/]],
      [/^Soit \$1 \\le k/, [/^On remplace chaque/, /^On met ces deux/, /^Le numérateur total/, /^La parenthèse/, /^La somme vaut/]],
      [/^Soit \$\(a, b\)/, [/^On a \$R/, /^La somme des carrés/, /^Le point/, /^Avec cet angle/, /^La parenthèse/]],
      [/^On linéarise/, [/^On écrit/, /^On remplace/, /^En développant/, /^Il reste/, /^On regroupe/]],
      [/n'étant pas tous nuls/, [/^Pour tout réel \$t/, /^On développe/, /^Comme \$A/, /^Un trinôme/, /^On obtient/]],
      [/^Soit \$x \\ge -1/, [/^Pour \$n = 0/, /^On fixe/, /^On multiplie/, /^On développe/, /^Comme \$nx/, /^La propriété est donc/]],
      [/en admettant que/, [/^On écrit/, /^L'inégalité admise/, /^On retranche/, /^En échangeant/, /^Le nombre/]],
      [/\\ln x \\le x - 1/, [/^On pose/, /^On dérive/, /^Cette dérivée/, /^D'après ce signe/, /^Or \$g/]]
    ].filter(([re]) => re.test(q.statement.split('\n')[0]));
    if (cas.length !== 1) throw new Error(`preuve reconnue ${cas.length} fois`);
    return ordre(q, cas[0][1]);
  }
};
