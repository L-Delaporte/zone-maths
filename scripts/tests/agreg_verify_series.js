/**
 * Recalculs indépendants des générateurs d'analyse réelle de l'agrégation (js/agregGenSeries.js).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur :
 * sommes et itérations numériques avec extrapolation, force brute, programmation dynamique, dérivation formelle.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

/** Expression LaTeX simple → fonction JS ; vars : noms des variables, dans l'ordre des arguments */
function compile(tex, ...vars) {
  const s = tex.replace(/\\Big|\\big|\\left|\\right|\\,|\\displaystyle/g, '').replace(/\{,\}/g, '.').replace(/u_n/g, 'x');
  const T = s.match(/\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+(){}^]/g);
  let i = 0;
  const eat = (t) => { if (T[i] !== t) throw new Error(`« ${t} » attendu dans ${tex}`); i++; };
  const FN = { '\\sin': Math.sin, '\\cos': Math.cos, '\\arctan': Math.atan, '\\ln': Math.log };
  const braces = () => { eat('{'); const e = sum(); eat('}'); return e; };
  function sum() {
    let sg = 1;
    if (T[i] === '-') { sg = -1; i++; }
    const first = product();
    let e = sg < 0 ? (v) => -first(v) : first;
    while (T[i] === '+' || T[i] === '-') { const m = T[i++] === '-' ? -1 : 1, l = e, k = product(); e = (v) => l(v) + m * k(v); }
    return e;
  }
  function product() {
    let e = power();
    while (i < T.length && !['+', '-', ')', '}'].includes(T[i])) { if (T[i] === '\\times') i++; const l = e, k = power(); e = (v) => l(v) * k(v); }
    return e;
  }
  function power() {
    const b = atom();
    if (T[i] !== '^') return b;
    i++;
    let p;
    if (T[i] === '{') p = braces(); else { const n = +T[i++]; p = () => n; }
    return (v) => b(v) ** p(v);
  }
  function atom() {
    const t = T[i++];
    if (/^\d/.test(t)) return () => +t;
    if (t === '(') { const e = sum(); eat(')'); return e; }
    if (/^\\d?frac$/.test(t)) { const n = braces(), d = braces(); return (v) => n(v) / d(v); }
    if (t === '\\sqrt') { const e = braces(); return (v) => Math.sqrt(e(v)); }
    if (FN[t]) { const e = atom(); return (v) => FN[t](e(v)); }
    if (t === 'e') return () => Math.E;
    const k = vars.indexOf(t);
    if (k < 0) throw new Error(`« ${t} » non prévu dans ${tex}`);
    return (v) => v[k];
  }
  const e = sum();
  if (i !== T.length) throw new Error(`expression mal lue : ${tex}`);
  return (...v) => e(v);
}
/** Limite en h = 0 par extrapolation polynomiale (algorithme de Neville) : g(h), g(h/2), … */
function limit(g, h, levels) {
  const T = [];
  for (let i = 0; i <= levels; i++) {
    T.push(g(h / 2 ** i));
    for (let j = i - 1; j >= 0; j--) T[j] = T[j + 1] + (T[j + 1] - T[j]) / (2 ** (i - j) - 1);
  }
  return T[0];
}
const grab = (s, re) => { const m = s.match(re); if (!m) throw new Error(`énoncé non reconnu : ${re}`); return m; };
const golden = (f, a, b) => { // maximum d'une fonction unimodale
  for (let i = 0; i < 200; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (f(u) < f(v)) a = u; else b = v; }
  return f((a + b) / 2);
};
const simpson = (f, a, b, n) => { let s = f(a) + f(b); const h = (b - a) / n; for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; };
/** Nombre de solutions par programmation dynamique */
const change = (parts, n) => { const a = new Array(n + 1).fill(0); a[0] = 1; parts.forEach((p) => { for (let i = p; i <= n; i++) a[i] += a[i - p]; }); return a; };
const parts = (s) => [...s.matchAll(/(\d*)(?:x_\d|[xyz](?![\w_]))/g)].map((m) => (m[1] === '' ? 1 : +m[1]));

const permCache = {};
function fixedCounts(n) {
  if (permCache[n]) return permCache[n];
  const c = new Array(n + 1).fill(0), a = Array.from({ length: n }, (_, i) => i);
  const rec = (k) => {
    if (k === n) { c[a.filter((x, i) => x === i).length]++; return; }
    for (let i = k; i < n; i++) { [a[k], a[i]] = [a[i], a[k]]; rec(k + 1); [a[k], a[i]] = [a[i], a[k]]; }
  };
  rec(0);
  return (permCache[n] = c);
}

module.exports = {
  // ----- agreg-10 -----
  'agreg-10 | Somme d\'une série télescopique'(q) {
    const m = grab(q.statement, /frac\{(\d+)\}\{(.*?)\}\$/);
    const g = [...m[2].matchAll(/\(n \+ (\d+)\)|n/g)].map((x) => +(x[1] || 0));
    const N = 40000;
    let s = 0;
    for (let n = N; n >= 1; n--) s += +m[1] / ((n + g[0]) * (n + g[1]));
    return s + +m[1] / (N + (g[0] + g[1]) / 2 + 0.5); // reste estimé au point milieu
  },
  'agreg-10 | Nombre de valeurs d\'adhérence'(q) {
    const m = grab(q.statement, /\\(cos|sin)\\Big\(\\frac\{(\d*)n\\pi\}\{(\d+)\}/);
    const vals = new Set();
    for (let n = 0; n < 2 * m[3]; n++) vals.add((Math[m[1]](((+m[2] || 1) * n * Math.PI) / m[3]) + 10).toFixed(9));
    return vals.size;
  },
  'agreg-10 | Limite d\'une récurrence linéaire d\'ordre deux'(q) {
    const m = grab(q.statement, /u_0 = (-?\d+)\$, \$u_1 = (-?\d+)\$ et \$u_\{n\+2\} = (.*?)\$/);
    const co = [...m[3].matchAll(/([+-]?) ?(?:\\frac\{(\d+)\}\{(\d+)\}|(\d*))u_/g)].map((x) => (x[1] === '-' ? -1 : 1) * (x[2] ? x[2] / x[3] : x[4] === '' ? 1 : +x[4]));
    let a = +m[1], b = +m[2];
    for (let i = 0; i < 400; i++) [a, b] = [b, co[0] * b + co[1] * a];
    return b;
  },
  'agreg-10 | Extrapolation de Richardson'(q) {
    const d = q.statement.replace(/\{,\}/g, '.');
    const p = +(d.match(/dfrac\{a\}\{n\^(\d)\}/) || [0, 1])[1];
    const [[, n1, x1], [, n2, x2]] = [...d.matchAll(/x_\{(\d+)\} = (-?[\d.]+)/g)];
    // système linéaire l + a / n^p = x (règle de Cramer)
    const A = 1 / n1 ** p, B = 1 / n2 ** p;
    return (x1 * B - x2 * A) / (B - A);
  },
  'agreg-10 | Développement asymptotique d\'une puissance'(q) {
    const m = grab(q.statement, /\(1 ([+-]) \\dfrac\{(\d+)\}\{n\}\\Big\)\^\{(\d*)n(?: ([+-]) (\d+))?\}/);
    const a = (m[1] === '-' ? -1 : 1) * m[2], b = +(m[3] || 1), d = m[5] ? (m[4] === '-' ? -1 : 1) * m[5] : 0;
    return limit((h) => (Math.exp((b / h + d) * Math.log1p(a * h) - a * b) - 1) / h, 0.02, 5);
  },
  'agreg-10 | Équivalent d\'une suite récurrente'(q) {
    const f = compile(grab(q.statement, /u_\{n\+1\} = (.*?)\$, avec/)[1], 'x');
    const p = +(q.statement.match(/n\\,u_n\^(\d)/) || [0, 1])[1];
    return 1 / limit((x) => f(x) ** -p - x ** -p, 0.04, 5);
  },
  'agreg-10 | Équivalent d\'un reste ou d\'une somme partielle'(q) {
    const rest = /\+\\infty\}\\frac/.test(q.statement) && /k=n\+1/.test(q.statement);
    const f = compile(grab(q.statement, /(\\frac\{[^{}]*k[^{}]*\}\{[^{}]*\})\$/)[1], 'k');
    // théorème de Stolz : quotient des accroissements
    if (rest) {
      const e = +(q.statement.match(/\}n\^(\d)\\sum/) || [0, 1])[1];
      return limit((h) => { const n = 1 / h; return f(n + 1) / (n ** -e * -Math.expm1(-e * Math.log1p(h))); }, 0.01, 4);
    }
    const e = +grab(q.statement, /frac\{1\}\{n\^(\d)\}/)[1];
    return limit((h) => { const n = 1 / h; return f(n) / (n ** e * -Math.expm1(e * Math.log1p(-h))); }, 0.01, 4);
  },
  'agreg-10 | Développement d\'une suite définie implicitement'(q) {
    const m = grab(q.statement, /équation \$(.*?) = n\^(\d)\$/);
    const f = compile(m[1], 'x'), k = +m[2];
    const s = grab(q.statement, /x_n = n ([+-]) (?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))/);
    const shift = (s[1] === '-' ? -1 : 1) * (s[2] ? s[2] / s[3] : +s[4]);
    return limit((h) => { // dichotomie sur y = x - n - s, à grand n
      const n = 1 / h;
      let a = -5, b = 5;
      for (let i = 0; i < 100; i++) { const y = (a + b) / 2; if (f(n + shift + y) < n ** k) a = y; else b = y; }
      return n * ((a + b) / 2);
    }, 0.02, 5);
  },
  'agreg-10 | Série harmonique alternée réarrangée'(q) {
    const [, p, n] = grab(q.statement, /alternativement \$(\d+)\$.*?puis \$(\d+)\$/).map(Number);
    const S = (h) => {
      const N = Math.round(1 / h);
      let s = 0;
      for (let k = p * N; k >= 1; k--) s += 1 / (2 * k - 1);
      for (let k = n * N; k >= 1; k--) s -= 1 / (2 * k);
      return s;
    };
    return Math.exp(2 * limit(S, 1 / 50, 5));
  },

  // ----- agreg-11 -----
  'agreg-11 | Limite par développements limités'(q) {
    return limit(compile(grab(q.statement, /x \\to 0\}(.*?)\$\./)[1], 'x'), 0.06, 5);
  },
  'agreg-11 | Dérivée d\'ordre n à l\'origine'(q) {
    const f = grab(q.statement, /f\(x\) = (.*?)\$/)[1], n = +grab(q.statement, /f\^\{\((\d+)\)\}/)[1];
    let c = new Array(n + 1).fill(0);
    const sg = (s, v) => (s === undefined || s === '' || s === '+' ? 1 : s === '-' ? -1 : 1) * (v === undefined || v === '' ? 1 : +v);
    let m;
    if ((m = f.match(/^x(?:\^(\d))?e\^\{(-?)(\d*)x\}$/))) {
      // dérivation formelle : (P e^{ax})' = (P' + aP) e^{ax}
      const a = sg(m[2], m[3]);
      let P = new Array(+(m[1] || 1) + 1).fill(0);
      P[P.length - 1] = 1;
      for (let i = 0; i < n; i++) P = P.map((x, j) => a * x + (j + 1 < P.length ? (j + 1) * P[j + 1] : 0));
      return P[0];
    }
    m = grab(f, /frac\{(.*?)\}\{1 ([+-]) (\d*)x(?:\^(\d))?\}/);
    const num = new Array(n + 1).fill(0);
    [...m[1].replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x(?:\^(\d))?)?/g)].forEach((z) => { if (z[2] || z[3]) { const d = z[3] ? +(z[4] || 1) : 0; if (d <= n) num[d] += sg(z[1], z[2]); } });
    const den = -sg(m[2], m[3]), d = +(m[4] || 1);
    c = c.map(() => 0); // division selon les puissances croissantes
    for (let i = 0; i <= n; i++) c[i] = num[i] + (i >= d ? den * c[i - d] : 0);
    let v = c[n];
    for (let i = 2; i <= n; i++) v *= i;
    return v;
  },
  'agreg-11 | Limite d\'une somme de Riemann'(q) {
    const m = grab(q.statement, /n\^(\d)\}\\sum_\{k=1\}\^\{(\d*)n\}(.*?)\$/);
    const g = compile(m[3], 'n', 'k');
    return limit((h) => { const N = Math.round(1 / h); let s = 0; for (let k = 1; k <= (+m[2] || 1) * N; k++) s += g(N, k); return s / N ** +m[1]; }, 1 / 20, 5);
  },
  'agreg-11 | Minimum d\'une somme de puissances'(q) {
    const f = compile(grab(q.statement, /f\(x\) = (.*?)\$/)[1], 'x');
    return -golden((x) => -f(x), 1e-3, 30);
  },
  'agreg-11 | Régularité d\'une fonction oscillante'(q) {
    const e = +(q.statement.match(/dfrac\{1\}\{x\^(\d)\}/) || [0, 1])[1];
    const C = q.statement.match(/mathcal\{C\}\^(\d)/);
    const k = C ? +C[1] : /continue sur/.test(q.statement) ? 0 : /trois fois/.test(q.statement) ? 3 : /deux fois/.test(q.statement) ? 2 : 1;
    const classe = !!C || /continue sur/.test(q.statement);
    // dérivées formelles : { "exposant|trigo": coefficient }
    const diff = (F) => {
      const G = {};
      const add = (x, s, v) => { G[`${x}|${s}`] = (G[`${x}|${s}`] || 0) + v; };
      Object.entries(F).forEach(([key, c]) => { const [x, s] = key.split('|').map(Number); add(x - 1, s, c * x); add(x - e - 1, s + 1, -e * c); });
      Object.keys(G).forEach((x) => { if (G[x] === 0) delete G[x]; });
      return G;
    };
    const low = (F) => Math.min(Infinity, ...Object.keys(F).map((x) => +x.split('|')[0]));
    for (let p = 0; p < 60; p++) {
      let F = { [`${p}|0`]: 1 }, ok = true;
      const need = classe ? k : k - 1; // dérivées qui doivent tendre vers 0
      for (let j = 0; j <= need && ok; j++) {
        if (low(F) <= 0) ok = false;
        if (!classe && j === need && low(F) <= 1) ok = false;
        F = diff(F);
      }
      if (ok) return p;
    }
    return NaN;
  },
  'agreg-11 | Terme d\'erreur d\'une somme de Riemann'(q) {
    const f = compile(grab(q.statement, /f\(x\) = (.*?)\$/)[1], 'x');
    const [, a, b] = grab(q.statement, /int_\{(-?\d+)\}\^\{(-?\d+)\}/).map(Number);
    const I = simpson(f, a, b, 4000);
    return limit((h) => { const n = Math.round(1 / h); let s = 0; for (let k = 1; k <= n; k++) s += f(a + (k * (b - a)) / n); return n * (((b - a) * s) / n - I); }, 1 / 20, 4);
  },
  'agreg-11 | Domaine de convergence d\'une intégrale'(q) {
    const f = compile(grab(q.statement, /t\^\\alpha\}\\Big\((.*)\\Big\)dt/)[1], 't');
    const p = +(q.statement.match(/t\^\{?(\d+)\}?/) || [0, 1])[1];
    const slope = (x) => Math.round(Math.log(f(1.05 * x) / f(x)) / Math.log(1.05));
    const ratio = /\(1 \+ t\)/.test(q.statement);
    const z = slope(ratio ? 1e-4 : 0.01 ** (1 / p)), g = slope(ratio ? 1e6 : 1e7 ** (1 / p));
    const ok = [];
    for (let al = -20; al <= 40; al++) if (z - al > -1 && g - al < -1) ok.push(al);
    return /plus grand/.test(q.statement) ? Math.max(...ok) : ok.length;
  },
  'agreg-11 | Point intermédiaire dans la formule de Taylor'(q) {
    const s = q.statement;
    const m = +(s.match(/et \$f(?:\^\{\((\d+)\)\}|('+))\(0\) \\neq 0/) || []).slice(1).map((x) => (x ? (/'/.test(x) ? x.length : x) : 0)).reduce((x, y) => +x + +y, 0);
    const nm = grab(s, /f(?:\^\{\((\d+)\)\}|('+))\(\\theta_hh\)/), n = nm[1] ? +nm[1] : nm[2].length;
    // f(x) = x^m, h = 1 : on résout h^n / n! f^(n)(theta) = f(1) par dichotomie
    let c = 1, fact = 1;
    for (let i = 0; i < n; i++) { c *= m - i; fact *= i + 1; }
    let a = 0, b = 1;
    for (let i = 0; i < 100; i++) { const th = (a + b) / 2; if ((c / fact) * th ** (m - n) < 1) a = th; else b = th; }
    const e = +(s.match(/\\theta_h\^(\d)\$/) || [0, 1])[1];
    return a ** e;
  },

  // ----- agreg-14 -----
  'agreg-14 | Rayon de convergence d\'une série entière'(q) {
    const s = grab(q.statement, /n \\geq 0\}\\frac\{(.*)\}\\,z/)[1];
    const [num, den] = s.split('}{');
    const lf = (n) => { let v = 0; for (let i = 2; i <= n; i++) v += Math.log(i); return v; };
    // logarithme de chaque facteur, évalué en n
    const lg = (e, n) => {
      if (/\+/.test(e)) { const l = e.split(' + ').map((x) => lg(x, n)), M = Math.max(...l); return M + Math.log(l.reduce((x, y) => x + Math.exp(y - M), 0)); }
      let v = 0;
      e.replace(/\((\d*)n!?\)\^2|\(\((\d+)n\)!\)\^2|\((\d+)n\)!|n!|(\d+)\^n|n\^(\d)|\bn\b|\b1\b/g, (all, sq, sq2, k, base, pw) => {
        if (/\^2$/.test(all) && /!/.test(all)) v += 2 * lf(+(sq2 || sq || 1) * n);
        else if (k) v += lf(k * n);
        else if (all === 'n!') v += lf(n);
        else if (base) v += n * Math.log(base);
        else if (pw) v += pw * Math.log(n);
        else if (all === 'n') v += Math.log(n);
        return '';
      });
      return v;
    };
    const L = (n) => lg(num, n) - lg(den, n);
    return limit((h) => { const n = Math.round(1 / h); return Math.exp(L(n) - L(n + 1)); }, 1 / 60, 4);
  },
  'agreg-14 | Somme d\'une série numérique par dérivation'(q) {
    const m = grab(q.statement, /\}\((.*?)\)\\Big\((-?)\\frac\{(\d+)\}\{(\d+)\}/);
    const P = compile(m[1], 'n'), x = ((m[2] ? -1 : 1) * m[3]) / m[4];
    let s = 0;
    for (let n = 200; n >= 0; n--) s += P(n) * x ** n;
    return Math.abs(s) < 1e-9 ? 0 : s;
  },
  'agreg-14 | Coefficient du développement d\'une fraction'(q) {
    const f = grab(q.statement, /dfrac\{(.*?)\}\{\((.*?)\)\((.*?)\)\}/), n = +grab(q.statement, /a_\{(\d+)\}/)[1];
    const lin = (s) => { const P = compile(s, 'x'); return [P(0), P(1) - P(0)]; };
    const [b, a] = lin(f[1]), [, p] = lin(f[2]), [, u] = lin(f[3]);
    let c = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? b : i === 1 ? a : 0));
    [p, u].forEach((w) => { const d = []; c.forEach((x, i) => d.push(x - (i ? w * d[i - 1] : 0))); c = d; }); // deux divisions successives
    return c[n];
  },
  'agreg-14 | Somme d\'une série avec des factorielles'(q) {
    const m = grab(q.statement, /\\infty\}\\frac\{(.*)\}\{n!\} = c\\,e(?:\^\{(-?\d+)\})?\$/);
    const x = m[2] ? +m[2] : 1;
    const P = compile(m[2] ? m[1].match(/^\((.*?)\)/)[1] : m[1], 'n');
    let s = 0, w = 1;
    for (let n = 0; n < 60; n++) { if (n) w *= x / n; s += P(n) * w; }
    return Math.round(s * Math.exp(-x) * 1e6) / 1e6;
  },
  'agreg-14 | Norme uniforme d\'une suite de fonctions'(q) {
    const m = grab(q.statement, /f_n\(x\) = (\d*)x\^\{(\d*)n\}\(1 - x\^n\)(?:\^(\d))?/);
    const N = 7;
    return golden((x) => (+m[1] || 1) * x ** ((+m[2] || 1) * N) * (1 - x ** N) ** +(m[3] || 1), 0, 1);
  },
  'agreg-14 | Nombre de solutions d\'une équation linéaire'(q) {
    const m = grab(q.statement, /équation \$(.*?) = (\d+)\$/);
    return change(parts(m[1]), +m[2])[+m[2]];
  },
  'agreg-14 | Équivalent d\'un nombre de solutions'(q) {
    const p = parts(grab(q.statement, /\} ?\^?\d?\$ de \$(.*?) = n\$/)[1]), k = p.length;
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const L = p.reduce((a, b) => (a * b) / gcd(a, b));
    // sur les multiples de L, a_n est un polynôme de degré k - 1 : différences finies
    const a = change(p, L * k);
    let d = Array.from({ length: k }, (_, i) => a[L * i]), f = 1;
    for (let j = 1; j < k; j++) { d = d.slice(1).map((x, i) => x - d[i]); f *= j; }
    return d[0] / f / L ** (k - 1);
  },
  'agreg-14 | Exposant critique et mode de convergence'(q) {
    const m = grab(q.statement, /n\^\\alpha x(?:\^(\d))?\(1 - x(?:\^(\d))?\)\^n/), b = +(m[1] || 1), k = +(m[2] || 1);
    const F = (n) => (x) => x ** b * (1 - x ** k) ** n;
    const size = /int/.test(q.statement) ? (n) => simpson(F(n), 0, 1, 20000) : (n) => golden(F(n), 0, 1);
    const s = Math.round((k * Math.log(size(2000) / size(4000))) / Math.LN2) / k; // décroissance en n^{-s}, s multiple de 1/k
    let al = -5;
    while (al + 1 < s - 1e-9) al++;
    return al;
  },
  'agreg-14 | Permutations à nombre de points fixes donné'(q) {
    const [, n, k] = grab(q.statement, /S_(\d)\$.*exactement \$(\d)\$/).map(Number);
    return fixedCounts(n)[k];
  }
};
