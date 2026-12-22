/**
 * Recalculs indépendants des générateurs d'analyse fonctionnelle de l'agrégation (js/agregGenEspaces.js).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur
 * (échantillonnage, itération, quadrature numérique, points extrêmes) ; elle renvoie la valeur numérique attendue.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

/** Entier ou fraction LaTeX : « -\frac{3}{2} » -> -1.5 */
const val = (s) => {
  const x = String(s).replace(/\s/g, '');
  const m = x.match(/^(-?)\\d?frac\{(-?\d+)\}\{(\d+)\}$/);
  return m ? (m[1] ? -1 : 1) * m[2] / m[3] : Number(x);
};
/** Coefficients d'une expression affine ou polynomiale : { monôme: coefficient }, constante sous la clé '' */
const coefs = (s) => {
  const out = {};
  for (const m of s.replace(/\s/g, '').matchAll(/([+-]?)(\d*)((?:[a-z](?:_\{?\w+\}?)?(?:\^\{?\d+\}?)?)*)/g)) {
    if (!m[0]) continue;
    const c = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    out[m[3]] = (out[m[3]] || 0) + c;
  }
  return out;
};
const poly = (s, v) => {
  const c = coefs(s);
  return (x) => Object.keys(c).reduce((a, k) => a + c[k] * (k === '' ? 1 : k === v ? x : x ** +k.replace(/^.\^\{?|\}/g, '')), 0);
};
/** Gauss-Legendre à 5 points, composée */
const GX = [0, 0.5384693101056831, -0.5384693101056831, 0.9061798459386640, -0.9061798459386640];
const GW = [0.5688888888888889, 0.4786286704993665, 0.4786286704993665, 0.2369268850561891, 0.2369268850561891];
const quad = (f, a, b, n = 1) => {
  const h = (b - a) / n;
  let S = 0;
  for (let i = 0; i < n; i++) for (let k = 0; k < 5; k++) S += GW[k] * f(a + h * (i + 0.5 + GX[k] / 2));
  return S * h / 2;
};
/** Plus grande valeur de a.x sur la boule unité de R^3 : points extrêmes, ou montée de gradient pour la norme euclidienne */
const dualNorm = (a, p) => {
  const dot = (x) => a.reduce((s, c, i) => s + c * x[i], 0);
  if (p === '1') return Math.max(...[0, 1, 2].flatMap((i) => [1, -1].map((e) => dot([0, 1, 2].map((j) => (i === j ? e : 0))))));
  if (p === '\\infty') {
    let best = 0;
    for (let k = 0; k < 8; k++) best = Math.max(best, dot([0, 1, 2].map((i) => ((k >> i) & 1 ? 1 : -1))));
    return best;
  }
  let x = [0.6, 0.48, 0.64];
  for (let it = 0; it < 400; it++) {
    const y = x.map((c, i) => c + a[i]), n = Math.hypot(...y);
    x = n > 1e-9 ? y.map((c) => c / n) : [1, 0, 0];
  }
  return dot(x);
};
const linForm = (s) => { const c = coefs(s); return [1, 2, 3].map((i) => c[`x_${i}`] || 0); };
const normName = (s) => s.match(/\\\|\\cdot\\\|_(1|2|\\infty)/)[1];

module.exports = {
  // ----- agreg-12 -----
  'agreg-12 | Constante de Lipschitz sur un segment'(q) {
    const [, a, b] = q.statement.match(/lipschitzienne sur \$\[(-?\d+) ; (-?\d+)\]/).map(Number);
    const h = q.statement.match(/dfrac\{(\d+)\}\{x \+ (\d+)\}/);
    const f = h ? (x) => h[1] / (x + +h[2]) : poly(q.statement.match(/mapsto (.*?)\$/)[1], 'x');
    let best = 0;
    const e = 1e-4;
    for (let i = 0; i <= 400; i++) {
      const x = a + (b - a) * i / 400;
      best = Math.max(best, Math.abs((8 * (f(x + e) - f(x - e)) - (f(x + 2 * e) - f(x - 2 * e))) / (12 * e)));
    }
    return best;
  },
  'agreg-12 | Nombre d\'itérations garanti'(q) {
    const [a, b] = q.statement.match(/rapport \$\\frac\{(\d+)\}\{(\d+)\}/).slice(1).map(BigInt);
    const d = BigInt(q.statement.match(/x_1\) = (\d+)/)[1]), p = BigInt(q.statement.match(/10\^\{-(\d+)\}/)[1]);
    // a^n b d 10^p <= b^n (b - a), en entiers
    let n = 0, A = 1n, B = 1n;
    while (A * b * d * 10n ** p > B * (b - a)) { n++; A *= a; B *= b; }
    return n;
  },
  'agreg-12 | Limite d\'une suite récurrente affine du plan'(q) {
    const e = [...q.statement.matchAll(/frac\{1\}\{(\d+)\}\\left\((.*?)\\right\)/g)].map((m) => [+m[1], coefs(m[2])]);
    let x = 7, y = -11;
    const step = ([m, c]) => ((c.x_n || 0) * x + (c.y_n || 0) * y + (c[''] || 0)) / m;
    for (let i = 0; i < 400; i++) [x, y] = [step(e[0]), step(e[1])];
    return x;
  },
  'agreg-12 | Composantes connexes d\'une partie de la droite'(q) {
    const P = q.statement.match(/P\(x\) = (.*?)\$/)[1], large = /\\geq/.test(q.statement);
    const f = [...P.matchAll(/(?:\(x ([+-]) (\d+)\)|x)(?:\^\{(\d)\})?/g)].map((m) => [m[1] ? (m[1] === '+' ? -m[2] : +m[2]) : 0, +(m[3] || 1)]);
    const g = (k) => f.reduce((s, [x, m]) => s * (k - 10 * x) ** m, P.startsWith('-') ? -1 : 1); // x = k / 10
    let n = 0, inside = false;
    for (let k = -60; k <= 60; k++) {
      const v = g(k), now = large ? v >= 0 : v > 0;
      if (now && !inside) n++;
      inside = now;
    }
    return n;
  },
  'agreg-12 | Régions découpées par des droites'(q) {
    // Une région est caractérisée par ses signes par rapport aux droites : on échantillonne le plan
    const L = [...q.statement.matchAll(/\$([xy]) = ([^$]*?)\$/g)].map((m) => {
      const c = coefs(m[2]);
      return m[1] === 'x' ? [1, 0, c[''] || 0] : [-(c.x || 0), 1, c[''] || 0];
    });
    const seen = new Set();
    for (let i = -130; i < 130; i++) for (let j = -130; j < 130; j++) {
      const x = i * 0.12 + 0.013, y = j * 0.12 + 0.031;
      seen.add(L.reduce((s, [a, b, c], k) => s | (a * x + b * y > c ? 1 << k : 0), 0));
    }
    return seen.size;
  },
  'agreg-12 | Nombre de valeurs d\'adhérence'(q) {
    const m = q.statement.match(/u_n = (-?\d*)\(-1\)\^n ([+-]) (\d*)\\(cos|sin)\\left\(\\frac\{(\d*)n\\pi\}\{(\d)\}\\right\) ([+-]) \\dfrac\{(\d+)\}\{n \+ 1\}/);
    const c = (s) => (s === '' ? 1 : s === '-' ? -1 : +s);
    const u = (n) => c(m[1]) * (n % 2 ? -1 : 1) + (m[2] === '-' ? -1 : 1) * c(m[3]) * Math[m[4]](c(m[5]) * (n % 12) * Math.PI / m[6]) + (m[7] === '-' ? -1 : 1) * m[8] / (n + 1);
    const pts = [];
    for (let n = 12e6; n < 12e6 + 24; n++) { const x = u(n); if (!pts.some((y) => Math.abs(x - y) < 1e-3)) pts.push(x); }
    return pts.length;
  },
  'agreg-12 | Recouvrement d\'un pavé par des boules'(q) {
    const rad = q.statement.match(/rayon \$(.*?)\$/)[1], fr = rad.match(/(\d+)\}\{(\d+)/) || [0, +rad, 1];
    const sides = [...q.statement.match(/pavé \$(.*?)\$/)[1].matchAll(/\[0 ; (\d+)\]/g)].map((m) => +m[1]);
    // glouton de gauche à droite sur chaque côté, longueurs multipliées par le dénominateur
    return sides.reduce((v, L) => { let k = 0; for (let x = 0; x < L * fr[2]; x += 2 * fr[1]) k++; return v * k; }, 1);
  },

  // ----- agreg-13 -----
  'agreg-13 | Norme d\'une forme linéaire en dimension finie'(q) {
    return dualNorm(linForm(q.statement.match(/varphi\(x\) = (.*?)\$/)[1]), normName(q.statement));
  },
  'agreg-13 | Norme subordonnée d\'une matrice'(q) {
    const A = q.statement.match(/begin\{pmatrix\}([\s\S]*?)\\end/)[1].split('\\\\').map((l) => l.split('&').map(Number));
    const m = A[0].length, inf = normName(q.statement) !== '1', pts = [];
    if (inf) for (let k = 0; k < 2 ** m; k++) pts.push(A[0].map((_, i) => ((k >> i) & 1 ? 1 : -1)));
    else for (let i = 0; i < m; i++) pts.push(A[0].map((_, j) => (i === j ? 1 : 0)));
    return Math.max(...pts.map((x) => {
      const y = A.map((l) => Math.abs(l.reduce((s, c, j) => s + c * x[j], 0)));
      return inf ? Math.max(...y) : y.reduce((a, b) => a + b, 0);
    }));
  },
  'agreg-13 | Norme d\'une forme linéaire définie par un poids'(q) {
    const L = +q.statement.match(/C\}\(\[0 ; (\d+)\]/)[1], g = poly(q.statement.match(/int_0\^\{\d+\} \((.*?)\)f/)[1], 't');
    if (/\\\|f\\\|_1/.test(q.statement)) { let b = 0; for (let i = 0; i <= 1000; i++) b = Math.max(b, Math.abs(g(L * i / 1000))); return b; }
    const n = 60000;
    let S = 0;
    for (let i = 0; i < n; i++) S += Math.abs(g(L * (i + 0.5) / n));
    return S * L / n;
  },
  'agreg-13 | Distance quadratique aux constantes'(q) {
    const [, a, b, f] = q.statement.match(/int_\{(-?\d+)\}\^\{(-?\d+)\} \((.*?) - b\)\^2/), g = poly(f, 't');
    const m = quad(g, +a, +b, 3) / (b - a);
    return quad((t) => (g(t) - m) ** 2, +a, +b, 3);
  },
  'agreg-13 | Distance quadratique aux fonctions affines'(q) {
    const [, a, b, f] = q.statement.match(/int_\{(-?\d+)\}\^\{(-?\d+)\} \((.*?) - at - b\)\^2/), g = poly(f, 't');
    const I = (h) => quad(h, +a, +b, 3);
    // équations normales 2 x 2
    const s0 = I(() => 1), s1 = I((t) => t), s2 = I((t) => t * t), y0 = I(g), y1 = I((t) => t * g(t)), D = s0 * s2 - s1 * s1;
    const u = (s0 * y1 - s1 * y0) / D, v = (s2 * y0 - s1 * y1) / D;
    return I((t) => (g(t) - u * t - v) ** 2);
  },
  'agreg-13 | Distance à un hyperplan'(q) {
    const M = q.statement.match(/M = \((.*?)\)/)[1].split(';').map(Number);
    const [, f, c] = q.statement.match(/équation \$(.*?) = (-?\d+)\$/), a = linForm(f);
    const gap = Math.abs(a.reduce((s, x, i) => s + x * M[i], 0) - c);
    // plus petit d tel que la boule de centre M et de rayon d rencontre le plan : dichotomie
    const w = dualNorm(a, normName(q.statement));
    let lo = 0, hi = 1000;
    for (let i = 0; i < 100; i++) { const d = (lo + hi) / 2; if (d * w >= gap) hi = d; else lo = d; }
    return hi;
  },
  'agreg-13 | Polynôme orthogonal de degré 2'(q) {
    const [, a, b, w] = q.statement.match(/int_\{?(-?\d+)\}?\^\{(-?\d+)\} P\(t\)Q\(t\)(\\,t)?\\,dt/);
    const c = +q.statement.match(/P_2\((-?\d+)\)/)[1];
    const mu = [0, 1, 2, 3].map((k) => quad((t) => t ** k * (w ? t : 1), +a, +b, 2));
    const D = mu[0] * mu[2] - mu[1] ** 2; // X^2 + uX + v
    const u = (mu[1] * mu[2] - mu[0] * mu[3]) / D, v = (mu[1] * mu[3] - mu[2] ** 2) / D;
    return c * c + u * c + v;
  },
  'agreg-13 | Norme d\'un opérateur diagonal'(q) {
    const [, a, b] = q.statement.match(/lambda_n = \\dfrac\{(.*?)\}\{(.*?)\}/), f = poly(a, 'n'), g = poly(b, 'n');
    let best = Math.abs(f(1e12) / g(1e12));
    for (let n = 0; n < 500; n++) best = Math.max(best, Math.abs(f(n) / g(n)));
    return best;
  },

  // ----- agreg-17 -----
  'agreg-17 | Limite par convergence dominée'(q) {
    const s = q.statement, sg = /left\(1 \+/.test(s) ? 1 : -1, n = 1e13;
    const c = (x) => (x === '' ? 1 : +x);
    const a = c(s.match(/frac\{(\d*)t\}\{n\}/)[1]);
    const rest = s.match(/right\)\^n (.*?)\\,dt/)[1], e = rest.match(/e\^\{-(\d*)t\}/), b = e ? c(e[1]) : 0;
    const pw = rest.replace(/e\^\{.*\}/, '').trim(), k = pw === '' ? 0 : pw === 't' ? 1 : +pw.match(/\d+/)[0];
    return quad((t) => Math.exp(n * Math.log1p(sg * a * t / n) - b * t) * t ** k, 0, 60, 600);
  },
  'agreg-17 | Intégrale eulérienne demi-entière'(q) {
    const s = q.statement.match(/int_0\^\{\+\\infty\} (.*?)\\,dt/)[1];
    const c = +(s.match(/e\^\{-(\d*)t/)[1] || 1);
    let k;
    if (/t\^2\}$/.test(s)) { // intégrande t^{2m} e^{-ct^2}
      const m = s.match(/^t\^\{(\d+)\}/);
      k = m ? +m[1] : 0;
      return quad((t) => t ** k * Math.exp(-c * t * t), 0, 12, 200) / Math.sqrt(Math.PI);
    }
    k = +s.match(/^t\^\{(-?\d+)\/2\}/)[1]; // t = u^2
    return quad((u) => 2 * u ** (k + 1) * Math.exp(-c * u * u), 0, 12, 200) / Math.sqrt(Math.PI);
  },
  'agreg-17 | Intégrale sur un triangle'(q) {
    const s = q.statement, a = +s.match(/\$\((\d+) ; 0\)\$ et/)[1];
    const b = +s.match(/et \$\(0 ; (\d+)\)\$/)[1], f = s.match(/iint_T (.*?)\\,dx/)[1];
    const e = (v) => { const m = f.match(new RegExp(`${v}(?:\\^\\{(\\d+)\\})?`)); return m ? +(m[1] || 1) : 0; };
    const p = e('x'), r = e('y');
    return quad((x) => quad((y) => x ** p * y ** r, 0, b * (1 - x / a), 1), 0, a, 2);
  },
  'agreg-17 | Intégrale en coordonnées polaires'(q) {
    const s = q.statement, f = s.match(/iint_D (.*?)\\,dx/)[1];
    const m = s.match(/: (?:(\d+) \\leq )?x\^2 \+ y\^2 \\leq (\d+)/), r1 = Math.sqrt(+(m[1] || 0)), r2 = Math.sqrt(+m[2]);
    const g = f === 'x^2' ? (x) => x * x : f === 'y^2' ? (x, y) => y * y : f === 'x^2y^2' ? (x, y) => (x * y) ** 2
      : (x, y) => (x * x + y * y) ** +((f.match(/\)\^\{(\d+)\}/) || [0, 1])[1]);
    const T = 64;
    return quad((r) => { let S = 0; for (let i = 0; i < T; i++) { const u = 2 * Math.PI * (i + 0.3) / T; S += g(r * Math.cos(u), r * Math.sin(u)); } return S / T * 2 * r; }, r1, r2, 2);
  },
  'agreg-17 | Dérivée d\'une intégrale à paramètre'(q) {
    const s = q.statement, x0 = +s.match(/F'\((\d+)\)/)[1], a = +(s.match(/e\^\{-(\d*)t\}/) || [0, 0])[1] || 1;
    const f = /cos/.test(s) ? (x, t) => (1 - Math.cos(x * t)) / t * Math.exp(-a * t)
      : /sin/.test(s) ? (x, t) => Math.sin(x * t) / t * Math.exp(-a * t)
        : /1 - e/.test(s) ? (x, t) => -Math.expm1(-x * t) / t * Math.exp(-a * t)
          : (x, t) => (Math.exp(-a * t) - Math.exp(-x * t)) / t;
    const F = (x) => quad((t) => f(x, t), 0, 45, 300), h = 0.01;
    // dérivée numérique d'ordre 6 de l'intégrale calculée numériquement
    return (45 * (F(x0 + h) - F(x0 - h)) - 9 * (F(x0 + 2 * h) - F(x0 - 2 * h)) + F(x0 + 3 * h) - F(x0 - 3 * h)) / (60 * h);
  },
  'agreg-17 | Exposants d\'intégrabilité'(q) {
    const e = [...q.statement.match(/dfrac\{1\}\{(.*?)\}\$/)[1].matchAll(/x(?:\^\{(\d+)\/(\d+)\})?/g)].map((m) => (m[1] ? m[1] / m[2] : 1));
    // exposant local mesuré très près de 0, ou très loin
    const x = /borne supérieure/.test(q.statement) ? 1e-300 : 1e300;
    return Math.log(x) / Math.log(e.reduce((s, u) => s + x ** u, 0));
  },
  'agreg-17 | Convolution de deux fonctions en escalier'(q) {
    const f = [...q.statement.matchAll(/([fg]) = (\d*)\\mathbf\{1\}_\{\[(-?\d+) ; (-?\d+)\]\}/g)].map((m) => [+(m[2] || 1), +m[3], +m[4]]);
    const x = val(q.statement.match(/g\)\\left\((.*?)\\right\)/)[1]);
    const at = ([h, a, b], y) => (y > a && y < b ? h : 0);
    let S = 0;
    for (let i = -160; i < 160; i++) { const y = (i + 0.5) / 8; S += at(f[0], y) * at(f[1], x - y); }
    return S / 8;
  },
  'agreg-17 | Intégrale gaussienne du plan'(q) {
    const c = coefs(q.statement.match(/e\^\{-\((.*?)\)\}/)[1].replace('xy', 'z'));
    const a = c['x^2'], b = c.z || 0, d = c['y^2'], h = 0.2;
    let S = 0;
    for (let i = -90; i <= 90; i++) for (let j = -90; j <= 90; j++) S += Math.exp(-(a * i * i + b * i * j + d * j * j) * h * h);
    return S * h * h / Math.PI;
  }
};
