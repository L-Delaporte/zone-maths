/**
 * Recalculs indépendants des générateurs de probabilités de l'agrégation (js/agregGenProbas.js).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur :
 * énumération, sommation des lois, intégration numérique, itération d'une matrice, maximisation numérique.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

const dec = (s) => Number(String(s).replace('{,}', '.').replace(',', '.').trim());
const matrix = (s) => s.match(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/)[1].split('\\\\').map((l) => l.split('&').map(dec));
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const sum = (l) => l.reduce((x, y) => x + y, 0);
/** Valeur d'une fraction LaTeX ou d'un entier */
const val = (s) => { const m = s.match(/(-?)\\frac\{(\d+)\}\{(\d+)\}/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : dec(s); };
const ints = (s) => [...s.matchAll(/-?\d+/g)].map((m) => +m[0]);
/** Intégrale par la méthode de Simpson */
const simpson = (f, a, b, n = 4000) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
};
/** Loi de Poisson et loi binomiale, par récurrence sur les probabilités */
const poisson = (l, n = 120) => { const p = [Math.exp(-l)]; for (let k = 1; k <= n; k++) p.push((p[k - 1] * l) / k); return p; };
const binomial = (n, p) => { // convolution de n lois de Bernoulli
  let q = [1];
  for (let i = 0; i < n; i++) { const r = Array(q.length + 1).fill(0); q.forEach((x, k) => { r[k] += x * (1 - p); r[k + 1] += x * p; }); q = r; }
  return q;
};
const mean = (p, f = (k) => k) => sum(p.map((x, k) => x * f(k)));
/** Coefficient d'une variable dans « -2X + Y » */
const coef = (s, v) => { const m = s.replace(/\s/g, '').match(new RegExp(`([+-]?)(\\d*)${v}`)); return (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]); };
/** Maximum d'une fonction unimodale : recherche ternaire */
const argmax = (f, a, b) => { for (let i = 0; i < 200; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (f(u) < f(v)) a = u; else b = v; } return (a + b) / 2; };
const power = (P, k) => { for (let i = 0; i < k; i++) P = mul(P, P); return P; };

module.exports = {
  'agreg-20 | Origine d\'une pièce défectueuse'(q) {
    // Comptage des pièces dans une population de 10 000 pièces
    const pc = [...q.statement.matchAll(/(\d+)\\,\\%/g)].map((m) => +m[1]);
    const j = +q.statement.match(/provienne de \$M_(\d)/)[1] - 1;
    const def = [0, 1, 2].map((i) => (pc[i] * 100 * pc[i + 3]) / 100);
    return def[j] / sum(def);
  },
  'agreg-20 | Moments par une fonction génératrice'(q) {
    // Développement du produit : loi de X, puis moments par sommation
    let p = [1];
    [...q.statement.matchAll(/\\frac\{(\d+) \+ (\d*)s\}\{(\d+)\}\\Big\)\^\{(\d+)\}/g)].forEach((m) => {
      for (let i = 0; i < +m[4]; i++) {
        const r = Array(p.length + 1).fill(0);
        p.forEach((x, k) => { r[k] += (x * m[1]) / m[3]; r[k + 1] += (x * (m[2] === '' ? 1 : +m[2])) / m[3]; });
        p = r;
      }
    });
    const E = mean(p);
    return /variance/.test(q.statement) ? mean(p, (k) => (k - E) ** 2) : E;
  },
  'agreg-20 | Moment d\'une densité polynomiale'(q) {
    const s = q.statement.match(/f\(x\) = c\\,(.*?)\$/)[1];
    const mb = s.match(/\(1 - x\)(?:\^\{(\d+)\})?/), ma = s.replace(/\(1 - x\)(?:\^\{\d+\})?/, '').match(/x(?:\^\{(\d+)\})?/);
    const a = ma ? +(ma[1] || 1) : 0, b = mb ? +(mb[1] || 1) : 0;
    const f = (x) => x ** a * (1 - x) ** b;
    const I = simpson(f, 0, 1), E = simpson((x) => x * f(x), 0, 1) / I;
    return /variance/.test(q.statement) ? simpson((x) => (x - E) ** 2 * f(x), 0, 1) / I : E;
  },
  'agreg-20 | Covariance de deux combinaisons linéaires'(q) {
    // Somme sur la loi conjointe
    const m = q.statement.match(/mathcal\{B\}\\big\((\d+), (\\frac\{\d+\}\{\d+\})\\big\)\$ et \$Y \\sim \\mathcal\{P\}\((\d+)\)/);
    const c = q.statement.match(/Cov\}\((.*?), (.*?)\)\$/);
    const pX = binomial(+m[1], val(m[2])), pY = poisson(+m[3], 60);
    const [a, b, e, d] = [coef(c[1], 'X'), coef(c[1], 'Y'), coef(c[2], 'X'), coef(c[2], 'Y')];
    let EU = 0, EV = 0, EUV = 0;
    pX.forEach((px, x) => pY.forEach((py, y) => { const w = px * py, u = a * x + b * y, v = e * x + d * y; EU += w * u; EV += w * v; EUV += w * u * v; }));
    const r = EUV - EU * EV;
    return Math.abs(r) < 1e-9 ? 0 : r;
  },
  'agreg-20 | Nombre moyen de boîtes vides'(q) {
    // Loi du nombre de boîtes occupées, boule après boule
    const [, n, m] = q.statement.match(/range \$(\d+)\$ boules dans \$(\d+)\$/).map(Number);
    let p = [1];
    for (let i = 0; i < n; i++) {
      const r = Array(m + 1).fill(0);
      p.forEach((x, k) => { if (!x) return; r[k] += (x * k) / m; if (k < m) r[k + 1] += (x * (m - k)) / m; });
      p = r;
    }
    return mean(p, (k) => m - k);
  },
  'agreg-20 | Loi du nombre de points fixes'(q) {
    // Énumération du groupe symétrique (résultats gardés d'un tirage à l'autre)
    const n = +q.statement.match(/mathfrak\{S\}_\{(\d+)\}/)[1], k = +q.statement.match(/exactement \$(\d+)\$/)[1];
    const cache = module.exports._fix || (Object.defineProperty(module.exports, '_fix', { value: {}, enumerable: false }), module.exports._fix);
    if (!cache[n]) {
      const c = Array(n + 1).fill(0);
      const go = (i, used, f) => { if (i === n) { c[f]++; return; } for (let j = 0; j < n; j++) if (!(used & (1 << j))) go(i + 1, used | (1 << j), f + (i === j ? 1 : 0)); };
      go(0, 0, 0);
      cache[n] = c;
    }
    return cache[n][k] / sum(cache[n]);
  },
  'agreg-20 | Extinction d\'une population'(q) {
    // P(Z_n = 0) par itération de la fonction génératrice
    const p = [...q.statement.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)].map((m) => m[1] / m[2]);
    const z = +q.statement.match(/compte \$(\d+)\$/)[1];
    let s = 0;
    for (let i = 0; i < 20000; i++) s = p[0] + p[1] * s + p[2] * s * s;
    return s ** z;
  },
  'agreg-20 | Ordre des pannes de trois composants'(q) {
    // Intégration sur la valeur de Y : P(X < y) P(Z > y) f_Y(y)
    const [a, b, c] = ints(q.statement.match(/paramètres respectifs (.*?)\. Quelle/)[1]);
    return simpson((y) => (1 - Math.exp(-a * y)) * Math.exp(-c * y) * b * Math.exp(-b * y), 0, 40, 40000);
  },

  'agreg-21 | Majoration d\'un écart à la moyenne'(q) {
    const n = +q.statement.match(/lance \$(\d+)\$/)[1], f = +q.statement.match(/dé équilibré à \$(\d+)\$/)[1];
    const e = val(q.statement.match(/\\geq (.*?)\\big\)/)[1]);
    let m = 0, m2 = 0;
    for (let i = 1; i <= f; i++) { m += i / f; m2 += (i * i) / f; }
    return (m2 - m * m) / n / (e * e);
  },
  'agreg-21 | Taille minimale d\'un échantillon'(q) {
    // Recherche pas à pas, en entiers : (196 s)^2 <= n (100 e)^2
    const s = +q.statement.match(/\\sigma = (\d+)/)[1], e = Math.round(100 * dec(q.statement.match(/au plus égale à \$(.*?)\$/)[1]));
    let n = 1;
    while ((196 * s) ** 2 > n * e * e) n++;
    return n;
  },
  'agreg-21 | Pente d\'une droite de régression'(q) {
    // Minimum de la somme des carrés, polynôme du second degré en la pente, lu sur trois valeurs
    const pts = [...q.statement.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
    const S = (a) => { const b = sum(pts.map(([x, y]) => y - a * x)) / pts.length; return sum(pts.map(([x, y]) => (y - a * x - b) ** 2)); };
    const [u, v, w] = [S(-1), S(0), S(1)];
    return (u - w) / (2 * (u + w - 2 * v));
  },
  'agreg-21 | Loi limite d\'un minimum'(q) {
    // -ln P(n min > 1) pour n très grand
    const s = q.statement.match(/\\kappa\((.*?)\)\$/)[1].split(' + ');
    const c = [0, 0, 0];
    s.forEach((u) => { const m = u.match(/^(\d*)(x(?:\^2)?)?$/); c[!m[2] ? 0 : m[2] === 'x' ? 1 : 2] = m[1] === '' ? 1 : +m[1]; });
    const f = (x) => c[0] + c[1] * x + c[2] * x * x;
    const K = simpson(f, 0, 1, 200), n = 1e8;
    return -n * Math.log1p(-simpson(f, 0, 1 / n, 4) / K);
  },
  'agreg-21 | Variance asymptotique d\'une fonction de la moyenne'(q) {
    // Moments calculés sur la loi, dérivée numérique
    const s = q.statement;
    let m, v, k;
    if ((k = s.match(/Poisson de paramètre \$(\d+)\$/))) { const p = poisson(+k[1], 100); m = mean(p); v = mean(p, (x) => (x - m) ** 2); }
    else if ((k = s.match(/exponentielle de paramètre \$(\d+)\$/))) {
      const l = +k[1], f = (x) => l * Math.exp(-l * x);
      m = simpson((x) => x * f(x), 0, 60 / l, 60000); v = simpson((x) => (x - m) ** 2 * f(x), 0, 60 / l, 60000);
    } else { const p = val(s.match(/Bernoulli de paramètre \$(.*?)\$/)[1]); m = p; v = p * (1 - p) ** 2 + (1 - p) * p * p; }
    const g = /g\(x\) = x\^2/.test(s) ? (x) => x * x : /g\(x\) = x\^3/.test(s) ? (x) => x ** 3 : (x) => 1 / x;
    const h = 1e-4 * m, d = (g(m - 2 * h) - 8 * g(m - h) + 8 * g(m + h) - g(m + 2 * h)) / (12 * h);
    return d * d * v;
  },
  'agreg-21 | Risque quadratique d\'un estimateur'(q) {
    const [, a, D] = q.statement.match(/dfrac\{S \+ (\d+)\}\{(\d+)\}/).map(Number);
    const n = +q.statement.match(/X_\{(\d+)\}/)[1], p = val(q.statement.match(/lorsque \$p = (.*?)\$/)[1]);
    return mean(binomial(n, p), (k) => ((k + a) / D - p) ** 2);
  },
  'agreg-21 | Exposants de convergence dans Lᵖ'(q) {
    // Comparaison numérique de E|X_n|^p en deux grandes valeurs de n
    const m = q.statement.match(/X_n = n(?:\^\{(\d+)\/(\d+)\})?\) = \\frac\{1\}\{n(?:\^\{(\d+)\})?\}/);
    const al = m[1] ? m[1] / m[2] : 1, be = +(m[3] || 1);
    const E = (n, p) => (n ** al) ** p * n ** -be;
    let c = 0;
    for (let p = 1; p <= 60; p++) if (E(1e8, p) < 0.5 * E(1e2, p)) c++;
    return c;
  },
  'agreg-21 | Limite d\'une intégrale sur un cube'(q) {
    // Quotient des intégrales, calculées numériquement
    const m = q.statement.match(/\\frac\{(?:(\d+)\()?x_1\^\{(\d+)\}.*?x_n\^\{\d+\}\)?\}\{x_1(?:\^\{(\d+)\})?/);
    const I = (e) => simpson((x) => x ** e, 0, 1, 2000);
    return ((m[1] ? +m[1] : 1) * I(+m[2])) / I(+(m[3] || 1));
  },

  'agreg-23 | Loi stationnaire à trois états'(q) {
    const P = power(matrix(q.statement), 14), k = +q.statement.match(/l'état \$(\d)\$/)[1];
    return P[0][k - 1];
  },
  'agreg-23 | Atteindre un objectif avant la ruine'(q) {
    // Loi de la fortune, partie après partie, jusqu'à l'arrêt
    const s = q.statement, a = +s.match(/possède \$(\d+)\$/)[1], N = +s.match(/atteigne \$(\d+)\$/)[1];
    const p = val(s.match(/gagne un jeton avec la probabilité \$(.*?)\$/)[1]);
    let f = Array(N + 1).fill(0);
    f[a] = 1;
    for (let i = 0; i < 2000; i++) {
      const g = Array(N + 1).fill(0);
      g[0] = f[0]; g[N] = f[N];
      for (let x = 1; x < N; x++) { g[x + 1] += p * f[x]; g[x - 1] += (1 - p) * f[x]; }
      f = g;
    }
    return f[N];
  },
  'agreg-23 | Temps moyen avant absorption'(q) {
    // Somme des P(T > n)
    const P = matrix(q.statement), k = +q.statement.match(/partant de l'état \$(\d)\$/)[1];
    let u = k === 1 ? [1, 0] : [0, 1], E = 0;
    for (let n = 0; n < 60000 && u[0] + u[1] > 1e-18; n++) {
      E += u[0] + u[1];
      u = [u[0] * P[0][0] + u[1] * P[1][0], u[0] * P[0][1] + u[1] * P[1][1]];
    }
    return E;
  },
  'agreg-23 | Statistique du khi-deux d\'ajustement'(q) {
    // Forme développée : somme des N^2 / (n p) moins n
    const s = q.statement;
    const p = [...s.match(/les probabilités (.*?)\. Sur/)[1].matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)].map((m) => m[1] / m[2]);
    const o = ints(s.match(/les effectifs (.*?)\. Combien/)[1]), n = +s.match(/Sur \$(\d+)\$/)[1];
    if (sum(o) !== n || Math.abs(sum(p) - 1) > 1e-12) return NaN;
    return sum(o.map((x, i) => (x * x) / (n * p[i]))) - n;
  },
  'agreg-23 | Conditionnement dans un couple gaussien'(q) {
    // Intégration numérique de la densité du couple sur la droite X = x
    const s = q.statement, m = s.match(/espérance \$\((-?\d+) ; (-?\d+)\)/), x = +s.match(/sachant \$X = (-?\d+)\$/)[1];
    const [[a, c], [, b]] = matrix(s), D = a * b - c * c, u = x - m[1], m2 = +m[2];
    const g = (y) => -(b * u * u - 2 * c * u * (y - m2) + a * (y - m2) ** 2) / (2 * D);
    const top = argmax(g, -400, 400), w = 12 * Math.sqrt(b);
    const f = (y) => Math.exp(g(y) - g(top));
    const I = simpson(f, top - w, top + w, 20000), E = simpson((y) => y * f(y), top - w, top + w, 20000) / I;
    if (/Quelle est la variance/.test(s)) return simpson((y) => (y - E) ** 2 * f(y), top - w, top + w, 20000) / I;
    return Math.abs(E) < 1e-9 ? 0 : E;
  },
  'agreg-23 | Arrivées dans une partie de l\'intervalle'(q) {
    // Rapport de probabilités de Poisson, pour une intensité quelconque
    const s = q.statement, [, n, T] = s.match(/exactement \$(\d+)\$ pendant les \$(\d+)\$/).map(Number);
    const k = +s.match(/probabilité que \$(\d+)\$/)[1], h = s.match(/pendant les \$(\d+)\$ premières heures \?/), u = h ? +h[1] : 1, l = 0.7;
    return (poisson(l * u)[k] * poisson(l * (T - u))[n - k]) / poisson(l * T)[n];
  },
  'agreg-23 | Nombre moyen d\'essais par rejet'(q) {
    const m = q.statement.match(/f\(x\) = (\d+)x(?:\^\{(\d+)\})?\(1 - x\)(?:\^\{(\d+)\})?\$/);
    const f = (x) => m[1] * x ** (m[2] || 1) * (1 - x) ** (m[3] || 1);
    if (Math.abs(simpson(f, 0, 1) - 1) > 1e-9) return NaN;
    const v = q.statement.match(/obtenir \$(\d+)\$ valeurs/);
    return f(argmax(f, 0, 1)) * (v ? +v[1] : 1);
  },
  'agreg-23 | Vraisemblance de durées censurées'(q) {
    // Annulation, par dichotomie, de la dérivée numérique de la log-vraisemblance en la moyenne
    const s = q.statement, tau = +s.match(/pendant \$(\d+)\$ jours/)[1];
    const y = ints(s.match(/aux instants (.*?) ; les/)[1]), rest = +s.match(/ ; les \$(\d+)\$ autres/)[1];
    if (y.length + rest !== +s.match(/teste \$(\d+)\$/)[1]) return NaN;
    const L = (mu) => sum(y.map((x) => -Math.log(mu) - x / mu)) - (rest * tau) / mu;
    const dL = (mu) => (L(mu * 1.0001) - L(mu / 1.0001));
    let a = 0.1, b = 1e4;
    for (let i = 0; i < 200; i++) { const c = (a + b) / 2; if (dL(c) > 0) a = c; else b = c; }
    return (a + b) / 2;
  }
};
