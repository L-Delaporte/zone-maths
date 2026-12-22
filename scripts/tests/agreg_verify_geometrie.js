/**
 * Recalculs indépendants des générateurs de géométrie et de calcul différentiel de l'agrégation (js/agregGenGeometrie.js).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur (balayage,
 * valeurs propres approchées, différences finies, développement formel) ; elle renvoie un nombre, ou le texte du bon choix.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

const matrices = (s) => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map((x) => (x.trim() === 'm' ? NaN : Number(x.trim())))));
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const ints = (s) => (s.match(/-?\d+/g) || []).map(Number);
/** Vecteurs et points écrits (1 ; -2 ; 3), dans l'ordre de l'énoncé */
const points = (s) => [...s.matchAll(/\((-?\d+(?: ; -?\d+)+)\)/g)].map((m) => ints(m[1]));
/** Expression polynomiale LaTeX en x, y, z → fonction */
const poly = (s) => {
  const e = s.replace(/\s+/g, '').replace(/\^\{?(\d)\}?/g, '**$1').replace(/(\d|[xyz)])(?=[xyz(])/g, '$1*');
  return new Function('x', 'y', 'z', `return 0+(0${/^[-+]/.test(e) ? '' : '+'}${e});`);
};
const expr = (s, before) => { // formule qui suit « before » dans l'énoncé, jusqu'au dollar ou au signe égal
  const i = s.indexOf(before);
  if (i < 0) throw new Error(`« ${before} » introuvable`);
  return s.slice(i + before.length).split(/[$=]/)[0];
};
/** Matrice symétrique de la partie quadratique, par polarisation (partie paire de f) */
const symMatrix = (f, n) => {
  const g = (v) => (f(...v) + f(...v.map((x) => -x))) / 2 - f(0, 0, 0);
  const e = (i) => [0, 1, 2].map((k) => (k === i ? 1 : 0));
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => (g(e(i).map((x, k) => x + e(j)[k])) - g(e(i)) - g(e(j))) / 2));
};
/** Valeurs propres d'une matrice symétrique : méthode de Jacobi */
const eig = (S) => {
  const A = S.map((l) => l.slice()), n = A.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      off += A[p][q] ** 2;
      if (Math.abs(A[p][q]) < 1e-15) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
      const t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const x = A[k][p], y = A[k][q]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = A[p][k], y = A[q][k]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; }
    }
    if (off < 1e-24) break;
  }
  return A.map((l, i) => l[i]).sort((x, y) => x - y);
};
const signature = (S) => { const v = eig(S); return [v.filter((x) => x > 1e-8).length, v.filter((x) => x < -1e-8).length]; };
/** Système linéaire par élimination */
const solve = (A, b) => {
  const M = A.map((l, i) => l.concat([b[i]])), n = M.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
    [M[i], M[p]] = [M[p], M[i]];
    for (let k = 0; k < n; k++) if (k !== i) { const c = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= c * M[i][j]; }
  }
  return M.map((l, i) => l[n] / l[i]);
};
/** Maximum d'une fonction de l'angle, de période pi : balayage puis recherche ternaire */
const maxAngle = (f) => {
  const N = 720;
  let best = 0;
  for (let i = 1; i < N; i++) if (f((i * Math.PI) / N) > f((best * Math.PI) / N)) best = i;
  let a = ((best - 1) * Math.PI) / N, b = ((best + 1) * Math.PI) / N;
  for (let i = 0; i < 100; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (f(u) < f(v)) a = u; else b = v; }
  return f((a + b) / 2);
};
/** Dérivée en 0 d'une fonction polynomiale de degré au plus 4, exacte (différences centrées, pas 1 et 2) */
const deriv = (f) => (4 * ((f(1) - f(-1)) / 2) - (f(2) - f(-2)) / 4) / 3;
const grad = (f, a) => a.map((_, i) => deriv((t) => f(...a.map((x, k) => (k === i ? x + t : x)))));
/** Séries tronquées à l'ordre 2 */
const sAdd = (a, b) => a.map((x, i) => x + b[i]);
const sMul = (a, b) => [a[0] * b[0], a[0] * b[1] + a[1] * b[0], a[0] * b[2] + a[1] * b[1] + a[2] * b[0]];
const sScale = (a, k) => a.map((x) => x * k);
/** Équation y^3 + a xy + b x^2 + c x = K en (x0 ; y0) : [phi'(x0), phi''(x0)] par identification des coefficients */
const implicit = (s) => {
  const [x0, y0] = points(s)[0];
  const f = poly(expr(s, "l'équation $"));
  const c = f(1, 0) / 2 - f(-1, 0) / 2, b = (f(1, 0) + f(-1, 0)) / 2, a = f(1, 1) - 1 - b - c;
  const F = (p, q) => {
    const X = [x0, 1, 0], Y = [y0, p, q];
    return sAdd(sAdd(sMul(Y, sMul(Y, Y)), sScale(sMul(X, Y), a)), sAdd(sScale(sMul(X, X), b), sScale(X, c)));
  };
  const K = +s.match(/= (-?\d+)\$ définit/)[1];
  if (F(0, 0)[0] !== K) throw new Error('le point n\'est pas sur la courbe');
  const p = F(0, 0)[1] / (F(0, 0)[1] - F(1, 0)[1]);
  const q = F(p, 0)[2] / (F(p, 0)[2] - F(p, 1)[2]);
  return [p, 2 * q];
};

module.exports = {
  // ----- agreg-08 -----
  'agreg-08 | Valeur de la forme polaire'(q) {
    const f = poly(expr(q.statement, 'q(x, y) = ')), [u, v] = points(q.statement);
    return (f(u[0] + v[0], u[1] + v[1]) - f(...u) - f(...v)) / 2;
  },
  'agreg-08 | Image d\'un vecteur par une réflexion'(q) {
    // base orthogonale du plan : s(u) = 2 p(u) - u
    const f = poly(expr(q.statement, "plan d'équation $")), n = [f(1, 0, 0), f(0, 1, 0), f(0, 0, 1)], [u] = points(q.statement);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const a = cross(n, n[1] === 0 && n[2] === 0 ? [0, 1, 0] : [1, 0, 0]), b = cross(n, a);
    return 2 * [a, b].reduce((s, w) => s + (dot(u, w) / dot(w, w)) * w[0], 0) - u[0];
  },
  'agreg-08 | Carré de la distance à un sous-espace'(q) {
    // moindres carrés : équations normales puis norme du résidu
    const P = points(q.statement), u = P.pop();
    const c = solve(P.map((a) => P.map((b) => dot(a, b))), P.map((a) => dot(a, u)));
    const w = u.map((x, i) => x - P.reduce((s, a, k) => s + c[k] * a[i], 0));
    return dot(w, w);
  },
  'agreg-08 | Signature d\'une forme quadratique'(q) {
    const [p, s] = signature(symMatrix(poly(expr(q.statement, 'q(x, y, z) = ')), 3));
    return `$(${p} ; ${s})$`;
  },
  'agreg-08 | Seuil de définie positivité'(q) {
    const A = matrices(q.statement)[0];
    let lo = -1e4, hi = 1e4;
    for (let i = 0; i < 80; i++) {
      const m = (lo + hi) / 2;
      if (eig([[A[0][0], A[0][1], A[0][2]], [A[1][0], A[1][1], A[1][2]], [A[2][0], A[2][1], m]])[0] > 0) hi = m; else lo = m;
    }
    return hi;
  },
  'agreg-08 | Extremum d\'un quotient de formes quadratiques'(q) {
    const f = poly(expr(q.statement, 'q_1(x, y) = ')), g = poly(expr(q.statement, 'q_2(x, y) = '));
    const e = q.statement.includes('**maximum**') ? 1 : -1;
    return e * maxAngle((t) => (e * g(Math.cos(t), Math.sin(t))) / f(Math.cos(t), Math.sin(t)));
  },
  'agreg-08 | Carré d\'une norme subordonnée'(q) {
    const [[a, b], [c, d]] = matrices(q.statement)[0];
    return maxAngle((t) => (a * Math.cos(t) + b * Math.sin(t)) ** 2 + (c * Math.cos(t) + d * Math.sin(t)) ** 2);
  },
  'agreg-08 | Signature d\'une forme sur un espace de matrices'(q) {
    const n = +q.statement.match(/mathcal\{M\}_\{(\d)\}/)[1];
    const m = q.statement.match(/operatorname\{tr\}\(M\^2\) ([+-]) (\d*)\\operatorname/), k = (m[1] === '-' ? -1 : 1) * (m[2] || 1);
    // matrice de la forme polaire tr(MN) + k tr(M)tr(N) dans la base des E_ij
    const B = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) B.push([i, j]);
    const S = B.map(([i, j]) => B.map(([a, b]) => (j === a && i === b ? 1 : 0) + (i === j && a === b ? k : 0)));
    return signature(S)[/l'entier \$p\$/.test(q.statement) ? 0 : 1];
  },

  // ----- agreg-09 -----
  'agreg-09 | Coordonnée barycentrique'(q) {
    const [A, B, C, M] = points(q.statement);
    const w = solve([[A[0], B[0], C[0]], [A[1], B[1], C[1]], [1, 1, 1]], [M[0], M[1], 1]);
    return w[['\\alpha', '\\beta', '\\gamma'].indexOf(q.statement.match(/Calculez \$(\\\w+)\$/)[1])];
  },
  'agreg-09 | Image d\'un point par une application affine'(q) {
    const [A, A1, B, B1, C, C1, D] = points(q.statement);
    const w = solve([[A[0], B[0], C[0]], [A[1], B[1], C[1]], [1, 1, 1]], [D[0], D[1], 1]);
    return w[0] * A1[0] + w[1] * B1[0] + w[2] * C1[0];
  },
  'agreg-09 | Maximum d\'une fonction convexe sur un triangle'(q) {
    const [A, B, C] = points(q.statement), f = poly(expr(q.statement, 'f(x, y) = '));
    let best = -Infinity;
    for (let i = 0; i <= 40; i++) for (let j = 0; i + j <= 40; j++) {
      const w = [i / 40, j / 40, (40 - i - j) / 40];
      best = Math.max(best, f(...[0, 1].map((k) => w[0] * A[k] + w[1] * B[k] + w[2] * C[k])));
    }
    return best;
  },
  'agreg-09 | Nature d\'une courbe du second degré'(q) {
    // invariants : signature de la partie quadratique et de la forme homogénéisée
    const f = poly(expr(q.statement, "l'ensemble d'équation $"));
    const S = symMatrix(f, 2), l = [(f(1, 0) - f(-1, 0)) / 2, (f(0, 1) - f(0, -1)) / 2], k = f(0, 0);
    const H = [[S[0][0], S[0][1], l[0] / 2], [S[1][0], S[1][1], l[1] / 2], [l[0] / 2, l[1] / 2, k]];
    const [p, s] = signature(S), [P, Q] = signature(H);
    if (p + s === 1) {
      if (P + Q === 3) return 'Une parabole';
      if (P === 1 && Q === 1) return 'La réunion de deux droites parallèles';
      throw new Error('cas de rang un inattendu');
    }
    if (p === 1) return P + Q === 3 ? 'Une hyperbole' : 'La réunion de deux droites sécantes';
    if (P + Q === 2) return 'Un point';
    return P === 3 || Q === 3 ? 'L\'ensemble vide' : 'Une ellipse';
  },
  'agreg-09 | Équation polaire d\'une ellipse'(q) {
    const m = q.statement.match(/\\dfrac\{(\d+)\}\{(\d+) \+ (\d*)\\cos/), rho = (t) => +m[1] / (+m[2] + (m[3] || 1) * Math.cos(t));
    const X = Array.from({ length: 2000 }, (_, i) => rho((i * Math.PI) / 1000) * Math.cos((i * Math.PI) / 1000));
    const hi = Math.max(...X), lo = Math.min(...X); // sommets du grand axe, porté par l'axe polaire
    return /foyers \?|deux foyers/.test(q.statement) ? Math.abs(hi + lo) : hi - lo;
  },
  'agreg-09 | Carré de l\'excentricité'(q) {
    const f = poly(expr(q.statement, "la courbe d'équation $")), g = (t) => f(Math.cos(t), Math.sin(t));
    const M = maxAngle(g), m = -maxAngle((t) => -g(t));
    if (q.statement.includes('ellipse')) return 1 - m / M; // r^2 = k / g : a^2 = k / m, b^2 = k / M
    // hyperbole : e = 1 / cos(demi-angle des asymptotes, du côté où g > 0)
    const N = 100000;
    let pos = 0;
    for (let i = 0; i < N; i++) if (g(((i + 0.5) * Math.PI) / N) > 0) pos++;
    const rough = 1 / Math.cos((pos * Math.PI) / N / 2) ** 2, exact = 1 + M / -m;
    if (Math.abs(rough - exact) > 0.02 * exact) throw new Error(`asymptotes : ${rough} au lieu de ${exact}`);
    return exact;
  },
  'agreg-09 | Nature d\'une quadrique donnée par son équation'(q) {
    const m = q.statement.match(/la surface d'équation \$(.*?) = (.*?)\$/), f0 = poly(m[1]), g0 = poly(m[2]);
    const f = (x, y, z) => f0(x, y, z) - g0(x, y, z);
    const S = symMatrix(f, 3), e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], l = e.map((v) => (f(...v) - f(...v.map((x) => -x))) / 2);
    const H = S.map((r, i) => r.concat([l[i] / 2])).concat([l.map((x) => x / 2).concat([f(0, 0, 0)])]);
    const [p, s] = signature(S), [P, Q] = signature(H);
    if (p + s === 2) {
      if (P + Q !== 4) throw new Error('paraboloïde dégénéré');
      return p === 1 ? 'Un paraboloïde hyperbolique' : 'Un paraboloïde elliptique';
    }
    if (P + Q === 3) return 'Un cône';
    if (p === 3 || s === 3) { if (P === 4 || Q === 4) throw new Error('ensemble vide'); return 'Un ellipsoïde'; }
    return P === 2 ? 'Un hyperboloïde à une nappe' : 'Un hyperboloïde à deux nappes';
  },
  'agreg-09 | Aire limitée par une ellipse'(q) {
    // intégrale en coordonnées polaires autour du centre, qui annule le gradient
    const f = poly(expr(q.statement, "l'ellipse d'équation $"));
    const S = symMatrix(f, 2), g = [(f(1, 0) - f(-1, 0)) / 2, (f(0, 1) - f(0, -1)) / 2];
    const c = solve(S, g.map((x) => -x / 2)), K = -f(...c), N = 20000;
    let sum = 0;
    for (let i = 0; i < N; i++) { const t = (2 * Math.PI * i) / N; sum += K / (f(c[0] + Math.cos(t), c[1] + Math.sin(t)) + K); }
    return sum / N; // (1/2) ∫ r^2 dt / pi
  },

  // ----- agreg-15 -----
  'agreg-15 | Dérivée selon un vecteur'(q) {
    const f = poly(expr(q.statement, 'f(x, y) = ')), [a, v] = points(q.statement);
    return deriv((t) => f(a[0] + t * v[0], a[1] + t * v[1]));
  },
  'agreg-15 | Nature d\'un point critique'(q) {
    const f = poly(expr(q.statement, 'f(x, y) = '));
    const g = (t) => (f(Math.cos(t), Math.sin(t)) + f(-Math.cos(t), -Math.sin(t))) / 2 - f(0, 0);
    if (grad(f, [0, 0]).some((x) => Math.abs(x) > 1e-9)) throw new Error('l\'origine n\'est pas critique');
    const M = maxAngle(g), m = -maxAngle((t) => -g(t));
    if (Math.abs(M) < 1e-7 || Math.abs(m) < 1e-7) return 'La hessienne en ce point ne permet pas de conclure';
    return m > 0 ? 'Un minimum local strict' : M < 0 ? 'Un maximum local strict' : 'Un point col : ce n\'est pas un extremum local';
  },
  'agreg-15 | Plan tangent à une surface'(q) {
    const m = q.statement.match(/la surface d'équation \$(.*?) = (-?\d+)\$/), f = poly(m[1]), a = points(q.statement)[0];
    if (f(...a) !== +m[2]) throw new Error('A n\'est pas sur la surface');
    const g = grad(f, a);
    return a[2] + (g[0] * a[0] + g[1] * a[1]) / g[2];
  },
  'agreg-15 | Différentielle d\'une fonction de matrice'(q) {
    const [A, H] = matrices(q.statement), e = q.statement.match(/f\(M\) = (.*?)\$/)[1];
    const tr = (P) => P[0][0] + P[1][1], det = (P) => P[0][0] * P[1][1] - P[0][1] * P[1][0];
    const f = { '\\operatorname{tr}(M^2)': (M) => tr(mul(M, M)), '\\operatorname{tr}(M^3)': (M) => tr(mul(M, mul(M, M))), '\\det(M)': det, '\\det(M)^2': (M) => det(M) ** 2 }[e];
    return deriv((t) => f(A.map((l, i) => l.map((x, j) => x + t * H[i][j]))));
  },
  'agreg-15 | Dérivée d\'une fonction implicite': (q) => implicit(q.statement)[0],
  'agreg-15 | Dérivée seconde d\'une fonction implicite': (q) => implicit(q.statement)[1],
  'agreg-15 | Maximum d\'une forme linéaire sous contrainte'(q) {
    // montée de gradient projetée, après changement d'échelle qui rend la contrainte sphérique
    const m = q.statement.match(/f\((.*?)\) = (.*?)\$ lorsque \$(.*?) = (\d+)\$/), n = m[1].split(',').length;
    const f = poly(m[2]), g = poly(m[3]), k = +m[4];
    const e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].slice(0, n), l = e.map((v) => f(...v) * Math.sqrt(k / g(...v)));
    let u = e.map((_, i) => 1 / (i + 1));
    for (let i = 0; i < 400; i++) { const w = u.map((x, j) => x + l[j]), r = Math.sqrt(dot(w, w)); u = w.map((x) => x / r); }
    const x = u.map((v, i) => v * Math.sqrt(k / g(...e[i]))).concat([0]);
    if (Math.abs(g(x[0], x[1], x[2] || 0) - k) > 1e-8) throw new Error('contrainte non vérifiée');
    return f(x[0], x[1], x[2] || 0);
  },
  'agreg-15 | Minimum quadratique sous contrainte affine'(q) {
    // élimination de x, puis minimum d'une fonction quadratique de deux variables
    const m = q.statement.match(/f\(x, y, z\) = (.*?)\$ sur le plan d'équation \$(.*?) = (-?\d+)\$/), f = poly(m[1]), l = poly(m[2]), d = +m[3];
    const h = (y, z) => f((d - l(0, y, z)) / l(1, 0, 0), y, z);
    const g = grad(h, [0, 0]);
    const c = solve(symMatrix(h, 2), g.map((x) => -x / 2));
    return h(...c);
  }
};
