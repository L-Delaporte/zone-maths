/**
 * Recalculs indépendants des générateurs d'analyse de l'agrégation (js/agregGenAnalyse.js) :
 * équations différentielles, fonctions holomorphes, analyse de Fourier.
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur, en général
 * numérique : intégration pas à pas des équations, intégrales de contour, variation de l'argument, sommes explicites.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

// ----- Lecture -----
const frac = (s) => { const m = String(s).match(/^(-?)\\d?frac\{(-?\d+)\}\{(\d+)\}$/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : Number(s); };
const matrix = (s) => s.match(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/)[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.trim())));
const get = (q, re) => { const m = q.statement.match(re); if (!m) throw new Error(`énoncé non reconnu : ${re}`); return m; };
/** Coefficient écrit devant un monôme : « » -> 1, « - » -> -1 */
const co = (s) => { const x = String(s).replace(/\s/g, ''); return x === '' || x === '+' ? 1 : x === '-' ? -1 : Number(x); };
/** Fonction réelle d'une variable écrite en LaTeX (cosinus, sinus, puissances entières, pi) */
const fn = (tex, v) => new Function(v, 'return ' + tex
  .replace(/\\,|\\left|\\right/g, '').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))')
  .replace(/\\(cos|sin)\s*\((\d+)([a-z])\)/g, '#$1($2*$3)').replace(/\\(cos|sin) ([a-z])/g, '#$1($2)')
  .replace(/(\d)\s*(#|\(|[a-z\\])/g, '$1*$2').replace(/([a-z)])\s*(#|\()/g, (m, a, b) => `${a}*${b}`)
  .replace(/\\pi/g, 'Math.PI').replace(/([a-z])\^(\d)/g, '($1**$2)')
  .replace(/^-/, '0-').replace(/#(cos|sin)\*?/g, 'Math.$1'));

// ----- Analyse numérique -----
/** Méthode de Runge-Kutta d'ordre 4 pour y' = f(t, y) */
function rk4(f, t0, t1, y0, n) {
  const h = (t1 - t0) / n;
  let y = y0.slice();
  const add = (a, b, c) => a.map((x, i) => x + c * b[i]);
  for (let i = 0; i < n; i++) {
    const t = t0 + i * h, k1 = f(t, y), k2 = f(t + h / 2, add(y, k1, h / 2)), k3 = f(t + h / 2, add(y, k2, h / 2)), k4 = f(t + h, add(y, k3, h));
    y = y.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  return y;
}
const simpson = (f, a, b, n) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
/** Moyenne d'une fonction 2 pi-périodique, points décalés d'un demi-pas */
const mean = (f, n) => { let s = 0; for (let i = 0; i < n; i++) s += f(-Math.PI + 2 * Math.PI * (i + 0.5) / n); return s / n; };
const rank = (A) => {
  const M = A.map((l) => l.slice()); let rk = 0;
  for (let j = 0; j < M[0].length && rk < M.length; j++) {
    let p = rk; for (let i = rk; i < M.length; i++) if (Math.abs(M[i][j]) > Math.abs(M[p][j])) p = i;
    if (Math.abs(M[p][j]) < 1e-9) continue;
    [M[p], M[rk]] = [M[rk], M[p]];
    for (let i = rk + 1; i < M.length; i++) { const c = M[i][j] / M[rk][j]; for (let k = j; k < M[0].length; k++) M[i][k] -= c * M[rk][k]; }
    rk++;
  }
  return rk;
};
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));

// ----- Nombres complexes [re, im] -----
const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const cexp = (z) => [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])];
const cpow = (z, n) => { let w = [1, 0]; for (let i = 0; i < n; i++) w = cmul(w, z); return w; };
/** (1 / 2 i pi) fois l'intégrale de f sur le cercle |z| = R */
const contour = (f, R, n) => {
  let s = [0, 0];
  for (let k = 0; k < n; k++) { const t = 2 * Math.PI * k / n, z = [R * Math.cos(t), R * Math.sin(t)]; s = cadd(s, cmul(f(z), z)); }
  if (Math.abs(s[1] / n) > 1e-7) throw new Error('intégrale non réelle');
  return s[0] / n;
};
/** Nombre de tours autour de 0 d'un chemin fermé t -> f(t), t de 0 à 2 pi */
const turns = (f, n) => {
  let s = 0, prev = f(0);
  for (let k = 1; k <= n; k++) { const z = f(2 * Math.PI * k / n), w = cdiv(z, prev); s += Math.atan2(w[1], w[0]); prev = z; }
  return Math.round(s / (2 * Math.PI));
};
/** Polynôme en z à coefficients entiers, développé : [[coefficient, degré]] */
const terms = (s) => [...s.matchAll(/([+-]? ?\d*)(z(?:\^\{?(\d+)\}?)?)?/g)].filter((m) => m[0].trim()).map((m) => [co(m[1]), m[2] ? +(m[3] || 1) : 0]);
const cpoly = (T) => (z) => T.reduce((s, [c, d]) => cadd(s, cpow(z, d).map((x) => c * x)), [0, 0]);

module.exports = {
  // ----- agreg-16 : équations différentielles -----
  'agreg-16 | Temps d\'explosion'(q) {
    // T = intégrale de dx / (a x^p) de x0 à l'infini, avec x = x0 / u
    const m = get(q, /x' = (\d*)x\^(\d)\$, \$x\(0\) = ([^$]+)\$/), a = co(m[1]), p = +m[2], x0 = frac(m[3]);
    return simpson((u) => Math.pow(u, p - 2) / (a * Math.pow(x0, p - 1)), 0, 1, 10);
  },
  'agreg-16 | Wronskien d\'une équation singulière en 0'(q) {
    // Deux solutions calculées pas à pas de 1 à s
    const m = get(q, /y'' ([+-]) \\dfrac\{(\d)\}\{t\}y' \+ (.*?)y = 0\$/), k = (m[1] === '-' ? -1 : 1) * m[2];
    const b = { 't^2': (t) => t * t, '(1 + t^2)': (t) => 1 + t * t, '(2 + \\cos t)': (t) => 2 + Math.cos(t), '(1 + \\sin t)': (t) => 1 + Math.sin(t) }[m[3]];
    const w = +get(q, /W\(1\) = (-?\d+)/)[1], s = +get(q, /Calculez \$W\((\d)\)/)[1];
    const f = (t, y) => [y[1], -k / t * y[1] - b(t) * y[0]];
    const y1 = rk4(f, 1, s, [1, 2], 1500), y2 = rk4(f, 1, s, [0, w], 1500);
    return y1[0] * y2[1] - y1[1] * y2[0];
  },
  'agreg-16 | Nature de l\'origine'(q) {
    // Classement d'après les valeurs propres, racines de X² - tr X + det
    const [[a, b], [c, d]] = matrix(q.statement), p = (a + d) / 2, D = ((a - d) / 2) ** 2 + b * c;
    if (D < 0) return p === 0 ? 'Un centre' : p < 0 ? 'Un foyer stable' : 'Un foyer instable';
    const l1 = p - Math.sqrt(D), l2 = p + Math.sqrt(D);
    if (Math.abs(l1) < 1e-9 || Math.abs(l2) < 1e-9 || D === 0) return 'cas exclu';
    return l1 * l2 < 0 ? 'Un col' : l2 < 0 ? 'Un nœud stable' : 'Un nœud instable';
  },
  'agreg-16 | Système à valeur propre double'(q) {
    const A = matrix(q.statement), m = get(q, /X\(0\) = \((-?\d+), (-?\d+)\)\$\. Calculez \$e(?:\^\{(-?\d+)\})?\\,x\((\d)\)/);
    const T = +m[4], X = rk4((t, x) => A.map((l) => l[0] * x[0] + l[1] * x[1]), 0, T, [+m[1], +m[2]], 6000);
    return Math.exp(m[3] === undefined ? 1 : +m[3]) * X[0];
  },
  'agreg-16 | Solutions bornées en temps positif'(q) {
    // Sur la matrice complète : sous-espaces caractéristiques (partie réelle < 0) et sous-espaces propres (partie réelle nulle)
    const bl = [...get(q, /de blocs (.*?)\. Quelle/)[1].matchAll(/J_\{(\d)\}\((-?\d)\)|R_\{(\d)\}/g)];
    const n = bl.reduce((s, m) => s + (m[3] ? 2 : +m[1]), 0), A = Array.from({ length: n }, () => Array(n).fill(0));
    let i = 0;
    bl.forEach((m) => {
      if (m[3]) { A[i][i + 1] = -m[3]; A[i + 1][i] = +m[3]; i += 2; return; }
      for (let k = 0; k < +m[1]; k++, i++) { A[i][i] = +m[2]; if (k) A[i - 1][i] = 1; }
    });
    const shift = (M, c) => M.map((l, r) => l.map((x, s) => x + (r === s ? c : 0)));
    let dim = n - rank(A);
    for (let l = 1; l <= 4; l++) { const B = shift(A, l); let C = B; for (let k = 1; k < 3; k++) C = mul(C, B); dim += n - rank(C); }
    for (let w = 1; w <= 5; w++) dim += n - rank(shift(mul(A, A), w * w));
    return dim;
  },
  'agreg-16 | Valeurs propres d\'un problème aux limites'(q) {
    // Oscillation : autant de valeurs propres dans ]0 ; M] que de zéros de y (ou de y') sur ]0 ; L pi], pour lambda = M
    const M = +get(q, /\]0 ; (\d+)\]/)[1], m = get(q, /y('?)\((\d*)\\pi\) = 0/), L = co(m[2]) * Math.PI * (1 + 1e-5), n = 4000;
    const j = m[1] ? 1 : 0;
    let y = [0, 1], c = 0;
    for (let k = 0; k < n; k++) {
      const z = rk4((t, u) => [u[1], -M * u[0]], 0, L / n, y, 1);
      if (y[j] * z[j] < 0) c++;
      y = z;
    }
    return c;
  },
  'agreg-16 | Nombre minimal de zéros'(q) {
    // Minimum, sur les phases, du nombre de zéros de sin(w t + phi) avec w² à peine supérieur à la borne
    const T = +get(q, /\[0 ; (\d+)\\pi\]/)[1], w = Math.sqrt(+get(q, /q\(t\) > (\d+)/)[1] + 1e-4);
    let best = Infinity;
    for (let k = 0; k < 2000; k++) { // zéros : j pi strictement entre phi et phi + w T pi
      const phi = Math.PI * k / 2000; let c = 0;
      for (let j = 0; j * Math.PI < phi + w * T * Math.PI; j++) if (j * Math.PI > phi) c++;
      best = Math.min(best, c);
    }
    return best;
  },
  'agreg-16 | Équation d\'ordre deux et conditions initiales'(q) {
    const e = get(q, /solution de \$y''(.*?) = 0\$/)[1].replace(/\s/g, '');
    const p = e.match(/([+-]\d*)y'/), k = e.match(/([+-]\d*)y(?!')/);
    const y0 = +get(q, /y\(0\) = (-?\d+)/)[1], y1 = +get(q, /y'\(0\) = (-?\d+)/)[1], s = +get(q, /\\ln (\d)/)[1];
    return rk4((t, y) => [y[1], -(p ? co(p[1]) : 0) * y[1] - (k ? co(k[1]) : 0) * y[0]], 0, Math.log(s), [y0, y1], 1000)[0];
  },

  // ----- agreg-18 : fonctions holomorphes -----
  'agreg-18 | Résidu en un pôle multiple à l\'origine'(q) {
    const m = get(q, /\\dfrac\{(.*?)e\^\{(-?\d*)z\}\}\{z\^(\d)\}/), P = cpoly(terms(m[1].replace(/[()]/g, '').replace(/^(-?\d*)$/, (x) => String(co(x))))), b = co(m[2]), n = +m[3];
    return contour((z) => cdiv(cmul(P(z), cexp([b * z[0], b * z[1]])), cpow(z, n)), 1, 64);
  },
  'agreg-18 | Intégrale sur un cercle centré en 0'(q) {
    const m = get(q, /\|z\| = \\frac\{(\d)\}\{2\}\}\\frac\{(.*?)\}\{(.*?)\}\\,dz/), P = cpoly(terms(m[2]));
    const f = [...m[3].matchAll(/\(z ([+-]) (\d)\)/g)].map((x) => (x[1] === '+' ? 1 : -1) * x[2]);
    if (f.length !== 3) throw new Error('trois facteurs attendus');
    return contour((z) => cdiv(P(z), f.reduce((w, c) => cmul(w, [z[0] + c, z[1]]), [1, 0])), m[1] / 2, 600);
  },
  'agreg-18 | Intégrale rationnelle sur la droite réelle'(q) {
    // x = s tan(u) : la fonction à intégrer devient analytique et pi-périodique en u
    const m = get(q, /\\frac\{(x\^2\\,)?dx\}\{(.*?)\} = k/), c = [...m[2].matchAll(/x\^2 \+ (\d+)/g)].map((x) => +x[1]);
    if (/\^2\}?$/.test(m[2]) && c.length === 1) c.push(c[0]);
    const s = Math.pow(c[0] * c[1], 0.25), n = 2000;
    let S = 0;
    for (let i = 0; i < n; i++) {
      const u = -Math.PI / 2 + Math.PI * (i + 0.5) / n, x = s * Math.tan(u);
      S += (m[1] ? x * x : 1) / ((x * x + c[0]) * (x * x + c[1])) * s / Math.cos(u) ** 2;
    }
    return S / n; // (pi / n) S, divisé par pi
  },
  'agreg-18 | Intégrale trigonométrique par les résidus'(q) {
    const m = get(q, /\\frac\{(\d*)(?:\\,)?d\\theta\}\{(\d+) ([+-]) (\d+)\\(cos|sin)\\theta\}/), s = m[3] === '+' ? 1 : -1;
    return 2 * mean((t) => co(m[1]) / (+m[2] + s * m[4] * Math[m[5]](t)), 800);
  },
  'agreg-18 | Zéros d\'un polynôme dans un disque'(q) {
    // Principe de l'argument : nombre de tours de P(R e^{it}) autour de 0
    const P = cpoly(terms(get(q, /P\(z\) = (.*?)\$/)[1])), R = +get(q, /\|z\| < (\d)/)[1];
    return turns((t) => P([R * Math.cos(t), R * Math.sin(t)]), 4000);
  },
  'agreg-18 | Rayon de convergence par les singularités'(q) {
    const z0 = +get(q, /Taylor en \$(-?\d+)\$/)[1], m = get(q, /\\dfrac\{e\^z\}\{(?:\(z ([+-]) (\d+)\)\()?(z\^2[^()$]*?)\)?\}\$/);
    const T = terms(m[3]), of = (d) => T.filter((x) => x[1] === d).reduce((s, x) => s + x[0], 0);
    const h = -of(1) / 2, D = h * h - of(0); // racines h ± i sqrt(-D)
    if (D >= 0) throw new Error('racines réelles');
    const r = Math.sqrt((h - z0) ** 2 - D);
    return m[1] ? Math.min(r, Math.abs((m[1] === '+' ? -1 : 1) * m[2] - z0)) : r;
  },
  'agreg-18 | Ordre d\'annulation ou d\'explosion en 0'(q) {
    // Pente de log|f| entre h et 2h
    const m = get(q, /\\dfrac\{(.*)\}\{(.*?)\}\$\. Quel/);
    const val = (s, x) => {
      const E = { '(\\sin z - z)': Math.sin(x) - x, '(1 - \\cos z)': 2 * Math.sin(x / 2) ** 2, '(e^z - 1 - z)': Math.expm1(x) - x, '(e^z - 1)': Math.expm1(x), '\\sin z': Math.sin(x), z: x };
      let v = 1;
      s.split('\\,').forEach((f) => {
        const g = f.replace(/^\\sin\^(\d)z$/, '\\sin z^$1'), k = Object.keys(E).find((e) => g.startsWith(e));
        const e = g.slice(k.length).match(/^(?:\^(\d))?$/);
        v *= Math.pow(E[k], +(e[1] || 1));
      });
      return v;
    };
    const f = (x) => Math.abs(val(m[1], x) / val(m[2], x)), h = 2e-3, p = Math.log2(f(2 * h) / f(h));
    if (Math.abs(p - Math.round(p)) > 0.1) throw new Error(`pente ${p}`);
    return Math.round(p);
  },
  'agreg-18 | Indice d\'un chemin par rapport à 0'(q) {
    const e = get(q, /gamma\(t\) = (.*?)\$/)[1].replace(/\s/g, '').split('+').map((s) => {
      const m = s.match(/^(\d*)e\^\{(-?\d*)it\}$/);
      return m ? [co(m[1]), co(m[2])] : [+s, 0];
    });
    return turns((t) => e.reduce((s, [a, p]) => cadd(s, [a * Math.cos(p * t), a * Math.sin(p * t)]), [0, 0]), 4000);
  },

  // ----- agreg-19 : analyse de Fourier -----
  'agreg-19 | Coefficient de Fourier d\'un produit de cosinus'(q) {
    const f = fn(get(q, /f\(x\) = (.*?)\$\. Calculez/)[1], 'x'), n = +get(q, /c_\{(\d+)\}/)[1];
    return mean((x) => f(x) * Math.cos(n * x), 200);
  },
  'agreg-19 | Moyenne quadratique d\'un polynôme trigonométrique'(q) {
    const f = fn(get(q, /f\(x\) = (.*?)\$\. Calculez/)[1], 'x');
    return mean((x) => f(x) ** 2, 200);
  },
  'agreg-19 | Valeur de la série de Fourier en un point de discontinuité'(q) {
    // Demi-somme de f(x + h) et f(x - h), extrapolée en h = 0 (f est affine de chaque côté)
    const m = get(q, /f\(x\) = (-?\d+)\$ sur \$\]-\\pi ; 0\[\$ et \$f\(x\) = (.*?)\$ sur/), g = fn(m[2], 'x'), at = /au point \$0\$/.test(q.statement) ? 0 : Math.PI;
    const f = (x) => { x = x > Math.PI ? x - 2 * Math.PI : x; return x < 0 ? +m[1] : g(x); };
    const S = (h) => (f(at + h) + f(at - h)) / 2;
    return 2 * S(1e-3) - S(2e-3);
  },
  'agreg-19 | Coefficient de Fourier d\'un trinôme'(q) {
    const f = fn(get(q, /f\(x\) = (.*?)\$ sur/)[1], 'x'), m = get(q, /\\(cos|sin)\((\d+)x\)\\,dx/);
    return simpson((x) => f(x) * Math[m[1]](m[2] * x), -Math.PI, Math.PI, 4000) / Math.PI;
  },
  'agreg-19 | Somme tirée de Parseval pour un créneau'(q) {
    // Somme jusqu'à N multiple de q, puis reste : sin² vaut 1/2 en moyenne
    const m = get(q, /\\sin\^2\\left\(\\frac\{(\d*)n\\pi\}\{(\d+)\}/), p = co(m[1]), d = +m[2], N = 4000 * d;
    let s = 0;
    for (let n = N; n >= 1; n--) s += Math.sin(Math.PI * ((p * n) % d) / d) ** 2 / (n * n);
    return (s + 0.5 / N) / Math.PI ** 2;
  },
  'agreg-19 | Intégrale par Plancherel (externe)'(q) {
    // Périodisation : somme sur k de 1/(x + 2 k pi)² = 1/(4 sin²(x/2)), et la formule analogue à l'ordre 4
    const s4 = q.statement.match(/\\mathbb\{R\}\}(\d*)\\left\(\\frac\{(.*?)\}\{x\}\\right\)\^4/);
    if (s4) {
      const g = fn(s4[2], 'x');
      return 2 * co(s4[1]) * mean((x) => { const c = 1 / Math.sin(x / 2) ** 2; return g(x) ** 4 * (c * c - 2 * c / 3) / 16; }, 400);
    }
    const m = get(q, /\\frac\{(\d*)(\\sin.*?)\}\{x\^2\}/), sq = m[2].match(/^\\sin\^2(.*)$/);
    const g = sq ? fn(`\\sin ${sq[1]}`.replace(' (', '('), 'x') : null, h = sq ? (x) => g(x) ** 2 : fn(m[2], 'x');
    return 2 * co(m[1]) * mean((x) => h(x) / (4 * Math.sin(x / 2) ** 2), 400);
  },
  'agreg-19 | Solution périodique d\'une équation différentielle'(q) {
    // Tir : on cherche (x(0), x'(0)) laissé fixe par le flot sur une période
    const m = get(q, /x'' ([+-]) (\d*)x = (.*?)\$/), w = (m[1] === '-' ? -1 : 1) * co(m[2]), f = fn(m[3], 't');
    const flow = (y) => rk4((t, u) => [u[1], f(t) - w * u[0]], 0, 2 * Math.PI, y, 6000);
    const o = flow([0, 0]), a = flow([1, 0]), b = flow([0, 1]);
    const A = [[a[0] - o[0] - 1, b[0] - o[0]], [a[1] - o[1], b[1] - o[1] - 1]];
    return (-o[0] * A[1][1] + o[1] * A[0][1]) / (A[0][0] * A[1][1] - A[0][1] * A[1][0]);
  },
  'agreg-19 | Équivalent d\'une série gaussienne (externe)'(q) {
    // Somme calculée directement pour t petit : l'écart à la limite est de l'ordre de exp(-100 pi)
    const m = get(q, /\^\+\}(-?\d*)\\sqrt\{t\}.*\\exp\\left\((.*?)\\right\)/);
    const g = m[2].match(/^-(?:\\frac\{(\d*)\\pi n\^2t\}\{(\d+)\}|(\d*)\\pi n\^2t)$/), c = g[2] ? co(g[1]) / g[2] : co(g[3]);
    const t = 0.01 / c;
    let s = 1;
    for (let n = 1; n < 200; n++) s += 2 * Math.exp(-Math.PI * c * n * n * t);
    return co(m[1]) * Math.sqrt(t) * s;
  }
};
