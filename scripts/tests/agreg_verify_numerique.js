/**
 * Recalculs indépendants des générateurs de calcul numérique et de modélisation (js/agregGenNumerique.js).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur :
 * simulation, recherche exhaustive, résolution de système, etc.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

const matrices = (s) => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.trim()))));
const matrix = (s) => matrices(s)[0];
const apply = (A, x) => A.map((l) => l.reduce((s, a, j) => s + a * x[j], 0));
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const mod = (a, n) => ((a % n) + n) % n;
/** Résolution par pivot de Gauss avec recherche du plus grand pivot ; renvoie aussi le déterminant */
function gauss(A, b) {
  const n = A.length, M = A.map((l, i) => [...l, b ? b[i] : 0]);
  let det = 1;
  for (let j = 0; j < n; j++) {
    let p = j;
    for (let i = j; i < n; i++) if (Math.abs(M[i][j]) > Math.abs(M[p][j])) p = i;
    if (M[p][j] === 0) return { det: 0 };
    if (p !== j) { [M[p], M[j]] = [M[j], M[p]]; det = -det; }
    det *= M[j][j];
    for (let i = 0; i < n; i++) if (i !== j) {
      const c = M[i][j] / M[j][j];
      for (let k = j; k <= n; k++) M[i][k] -= c * M[j][k];
    }
  }
  return { det, x: M.map((l, i) => l[n] / l[i]) };
}
/** Norme subordonnée infinie : maximum de |Ax| sur les sommets du cube */
function normInf(A) {
  const n = A[0].length;
  let best = 0;
  for (let k = 0; k < 2 ** n; k++) {
    const x = Array.from({ length: n }, (_, j) => (k >> j & 1 ? 1 : -1));
    best = Math.max(best, ...apply(A, x).map(Math.abs));
  }
  return best;
}
const inverse2 = (A) => {
  const c = [gauss(A, [1, 0]).x, gauss(A, [0, 1]).x];
  return [[c[0][0], c[1][0]], [c[0][1], c[1][1]]];
};
/** Fraction ou entier LaTeX */
const val = (s) => {
  const m = String(s).trim().match(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/);
  return m ? (m[1] ? -1 : 1) * m[2] / m[3] : Number(s);
};
/** Coefficients [c0, c1, c2] d'un polynôme « 2x^2 - 3x + 1 » */
function coeffs(s, v) {
  const c = [0, 0, 0];
  [...s.replace(/\s+/g, '').matchAll(new RegExp(`([+-]?)(\\d*)(${v}(?:\\^\\{?(\\d)\\}?)?)?`, 'g'))].forEach((m) => {
    if (!m[0] || m[0] === '+' || m[0] === '-') return;
    c[m[3] ? +(m[4] || 1) : 0] += (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
  });
  return c;
}
const ev = (c, x) => c[0] + c[1] * x + c[2] * x * x;
/** Minimum d'une fonction du second degré d'une variable, d'après trois valeurs */
function vertex(f) {
  const y0 = f(-1), y1 = f(0), y2 = f(1), a = (y0 + y2) / 2 - y1, b = (y2 - y0) / 2;
  return -b / (2 * a);
}
const n1 = (s, re) => +s.match(re)[1];
const powmod = (a, k, n) => { let y = 1; for (let i = 0; i < k; i++) y = y * a % n; return y; };
const primes = (N) => { const l = []; for (let i = 2; i <= N; i++) if (l.every((p) => i % p)) l.push(i); return l; };

module.exports = {
  // ------------------------------------------------------------ agreg-22
  'agreg-22 | Norme subordonnée d\'une matrice'(q) {
    const A = matrix(q.statement);
    if (/Calculez \$\\\|A\\\|_\{\\infty\}/.test(q.statement)) return normInf(A);
    // boule unité de la norme 1 : enveloppe convexe des vecteurs ± e_j
    return Math.max(...[0, 1, 2].map((j) => apply(A, [0, 1, 2].map((k) => +(k === j))).reduce((s, x) => s + Math.abs(x), 0)));
  },
  'agreg-22 | Nombre d\'étapes d\'une dichotomie'(q) {
    const m = q.statement.match(/\[(-?\d+) ; (-?\d+)\]/), k = n1(q.statement, /10\^\{-(\d+)\}/);
    let L = m[2] - m[1], n = 0;
    const eps = 1 / 10 ** k;
    while (L > eps) { L /= 2; n++; }
    return n;
  },
  'agreg-22 | Localiser un spectre avec les disques'(q) {
    // minimum de la partie réelle de a_ii + somme des a_ij z_j sur les |z_j| = 1, par échantillonnage des signes
    const A = matrix(q.statement);
    let m = Infinity;
    A.forEach((l, i) => {
      for (const s of [-1, 1]) for (const u of [-1, 1]) {
        const o = [0, 1, 2].filter((j) => j !== i);
        m = Math.min(m, l[i] + s * l[o[0]] + u * l[o[1]]);
      }
    });
    return m;
  },
  'agreg-22 | Dernier pivot d\'une factorisation LU'(q) {
    const A = matrix(q.statement);
    return Math.round(gauss(A).det) / Math.round(gauss([A[0].slice(0, 2), A[1].slice(0, 2)]).det);
  },
  'agreg-22 | Conditionnement pour la norme infinie'(q) {
    const A = matrix(q.statement);
    return normInf(A) * normInf(inverse2(A));
  },
  'agreg-22 | Extrapoler avec trois mesures'(q) {
    const pts = [...q.statement.matchAll(/f\((-?\d+)\) = (-?\d+)/g)].map((m) => [+m[1], +m[2]]);
    const x = n1(q.statement, /P\((-?\d+)\)/);
    const c = gauss(pts.map(([u]) => [1, u, u * u]), pts.map(([, v]) => v)).x;
    return ev(c, x);
  },
  'agreg-22 | Facteur de convergence de la puissance inverse'(q) {
    // on suit les composantes propres : quotient de deux écarts successifs après de nombreuses étapes
    const L = q.statement.match(/valeurs propres \$(.*?)\$/)[1].split(',').map(Number), mu = n1(q.statement, /\\mu = (-?\d+)/);
    const lead = L.reduce((x, y) => (Math.abs(x - mu) < Math.abs(y - mu) ? x : y));
    let logs = L.map(() => 0), prev = 0, fac = 0;
    for (let n = 0; n < 5000; n++) {
      logs = logs.map((l, i) => l - Math.log(Math.abs(L[i] - mu)));
      const top = Math.max(...logs);
      logs = logs.map((l) => l - top);
      const gap = Math.max(...logs.filter((_, i) => L[i] !== lead));
      fac = Math.exp(gap - prev);
      prev = gap;
    }
    return fac;
  },
  'agreg-22 | Gauss-Seidel pour une matrice tridiagonale'(q) {
    const A = matrix(q.statement);
    const it = (x) => { // une étape de Gauss-Seidel pour Ax = 0
      const y = [...x];
      for (let i = 0; i < 3; i++) y[i] = -[0, 1, 2].filter((j) => j !== i).reduce((s, j) => s + A[i][j] * y[j], 0) / A[i][i];
      return y;
    };
    let x = [1, 0.7, -0.4], y;
    for (let n = 0; n < 6; n++) { x = it(x); }
    y = it(x);
    return Math.abs(y[1] / x[1]);
  },
  'agreg-22 | Meilleur facteur de contraction'(q) {
    const A = matrix(q.statement);
    const sp = [apply(A, [1, 1, 1])[0], apply(A, [1, -1, 0])[0], apply(A, [0, 1, -1])[1]];
    const f = (al) => Math.max(...sp.map((l) => Math.abs(1 - al * l)));
    let a = 0, b = 2;
    for (let i = 0; i < 200; i++) {
      const u = a + (b - a) / 3, v = b - (b - a) / 3;
      if (f(u) < f(v)) b = v; else a = u;
    }
    return f((a + b) / 2);
  },
  'agreg-22 | Régler une itération pour la rendre quadratique'(q) {
    const c = coeffs(q.statement.match(/f\(x\) = (.*?)\$/)[1], 'x');
    let a = -c[1] / (2 * c[2]), b = 100;                       // la plus grande racine est à droite du sommet
    for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (ev(c, m) > 0) b = m; else a = m; }
    return 2 / (ev(c, a + 1) - ev(c, a - 1));                  // dérivée d'un trinôme : différence centrée exacte
  },

  // ------------------------------------------------------------ agreg-24
  'agreg-24 | Refroidissement par un schéma implicite'(q) {
    const m = q.statement.match(/T' = -(\d*)\(T - (\d+)\)\$ avec \$T\(0\) = (\d+)/);
    const la = m[1] === '' ? 1 : +m[1], s = +m[2], h = val(q.statement.match(/\\Delta t = (.*?)\$/)[1]);
    let T = +m[3];
    for (let n = 0; n < 2; n++) {
      let a = s, b = T;                                        // équation implicite résolue par dichotomie
      for (let i = 0; i < 200; i++) { const x = (a + b) / 2; if (x - T + h * la * (x - s) > 0) b = x; else a = x; }
      T = a;
    }
    return T;
  },
  'agreg-24 | Compter les opérations d\'un algorithme'(q) {
    const n = n1(q.statement, /taille \$(\d+)/);
    let c = 0;
    if (/produit d'une matrice/.test(q.statement)) {
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c += j === 0 ? 1 : 2;
    } else {
      const unit = /unité/.test(q.statement);
      for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) c += 2; if (!unit) c++; }
    }
    return c;
  },
  'agreg-24 | Pas de temps et principe du maximum'(q) {
    const nu = +(q.statement.match(/\\partial_tu = (\d*)/)[1] || 1), m = n1(q.statement, /\\Delta x = \\frac\{1\}\{(\d+)\}/);
    const mid = (dt) => { const u = [0, 1, 0]; return u[1] + nu * dt * m * m * (u[2] - 2 * u[1] + u[0]); };
    let a = 0, b = 1;
    for (let i = 0; i < 100; i++) { const x = (a + b) / 2; if (mid(x) >= 0) a = x; else b = x; }
    return a;
  },
  'agreg-24 | Deux pas d\'un schéma pour la chaleur'(q) {
    const u = q.statement.match(/u\^0 = \((.*?)\)/)[1].split(';').map(Number), l = 1 / n1(q.statement, /\\lambda = \\frac\{1\}\{(\d+)\}/);
    const j = n1(q.statement, /vaut \$u_\{(\d)\}\^2/);
    const M = u.map((_, i) => u.map((__, k) => (i === k ? 1 - 2 * l : Math.abs(i - k) === 1 ? l : 0)));
    return apply(mul(M, M), u)[j - 1];
  },
  'agreg-24 | Pas critique pour un système amorti'(q) {
    const M = matrix(q.statement);
    const bounded = (dt) => {
      let P = M.map((l, i) => l.map((x, j) => (i === j ? 1 : 0) - dt * x));
      for (let k = 0; k < 40; k++) { P = mul(P, P); if (!(Math.abs(P[0][0]) + Math.abs(P[0][1]) < 1e3)) return false; }
      return true;
    };
    let a = 0, b = 2;
    for (let i = 0; i < 60; i++) { const x = (a + b) / 2; if (bounded(x)) a = x; else b = x; }
    return a;
  },
  'agreg-24 | Déterminant d\'une matrice de discrétisation'(q) {
    const n = n1(q.statement, /Calculez \$D_\{(\d+)\}/), v = [...q.statement.matchAll(/valent \$(-?\d+)\$/g)].map((m) => +m[1]);
    const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => (i === j ? v[0] : Math.abs(i - j) === 1 ? v[1] : 0)));
    return Math.round(gauss(A).det);
  },
  'agreg-24 | Premier pas de la méthode du gradient'(q) {
    const [A, B] = matrices(q.statement), b = B.map((l) => l[0]);
    const J = (x) => { const y = apply(A, x); return (y[0] * x[0] + y[1] * x[1]) / 2 - b[0] * x[0] - b[1] * x[1]; };
    const g = [0, 1].map((i) => { const e = [0, 1].map((k) => +(k === i)); return (J(e) - J(e.map((z) => -z))) / 2; });
    return vertex((h) => J(g.map((z) => -h * z)));
  },
  'agreg-24 | Répartir un effort au moindre coût'(q) {
    const m = q.statement.match(/contrainte \$(\d*)x \+ (\d*)y = (\d+)\$/).slice(1).map((x) => (x === '' ? 1 : +x));
    const c = q.statement.match(/C\(x, y\) = (\d*)x\^2 \+ (\d*)y\^2/).slice(1).map((x) => (x === '' ? 1 : +x));
    const f = (x) => { const y = (m[2] - m[0] * x) / m[1]; return c[0] * x * x + c[1] * y * y; };
    return f(vertex(f));
  },
  'agreg-24 | Température d\'équilibre aux différences finies'(q) {
    const s = q.statement, f = n1(s, /-u'' = (\d+)/), al = n1(s, /u\(0\) = (\d+)/), be = n1(s, /u\(1\) = (\d+)/), m = n1(s, /h = \\frac\{1\}\{(\d+)\}/);
    const j = n1(s, /valeur de \$u_\{(\d+)\}/), n = m - 1;
    const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, k) => (i === k ? 2 : Math.abs(i - k) === 1 ? -1 : 0)));
    const b = Array.from({ length: n }, (_, i) => f / (m * m) + (i === 0 ? al : 0) + (i === n - 1 ? be : 0));
    return gauss(A, b).x[j - 1];
  },
  'agreg-24 | Équilibre d\'un modèle à deux populations'(q) {
    const k = (x) => (x === '' ? 1 : +x);
    const [, a, e, b] = q.statement.match(/x\((\d+) - (\d*)x - (\d*)y\)/).map(k), [, c, d] = q.statement.match(/y\(-(\d+) \+ (\d*)x\)/).map(k);
    const F = (x, y) => [x * (a - e * x - b * y), y * (-c + d * x)];
    const X = gauss([[e, b], [d, 0]], [a, c]).x, h = 0.5;       // différences centrées, exactes pour des polynômes de degré 2
    const dx = [0, 1].map((i) => (F(X[0] + h, X[1])[i] - F(X[0] - h, X[1])[i]) / (2 * h));
    const dy = [0, 1].map((i) => (F(X[0], X[1] + h)[i] - F(X[0], X[1] - h)[i]) / (2 * h));
    return /déterminant/.test(q.statement) ? dx[0] * dy[1] - dx[1] * dy[0] : dx[0] + dy[1];
  },

  // ------------------------------------------------------------ agreg-25
  'agreg-25 | Coût d\'une exponentiation rapide'(q) {
    const cost = (n) => (n === 1 ? 0 : cost(n >> 1) + (n & 1 ? 2 : 1));
    return cost(n1(q.statement, /x\^\{(\d+)\}/));
  },
  'agreg-25 | Inverse par Euclide étendu'(q) {
    const [, b, n] = q.statement.match(/inverse de \$(\d+)\$ modulo \$(\d+)\$/).map(Number);
    for (let x = 0; x < n; x++) if (b * x % n === 1) return x;
    return NaN;
  },
  'agreg-25 | Localiser une erreur de transmission'(q) {
    const H = matrix(q.statement), y = [...q.statement.match(/le mot \$([01]{7})\$/)[1]].map(Number);
    const ok = (w) => apply(H, w).every((x) => x % 2 === 0);
    const pos = [1, 2, 3, 4, 5, 6, 7].filter((i) => ok(y.map((x, j) => (j === i - 1 ? 1 - x : x))));
    return pos.length === 1 && !ok(y) ? pos[0] : NaN;
  },
  'agreg-25 | Retrouver une clé privée'(q) {
    const [, n, e] = q.statement.match(/= \((\d+), (\d+)\)/).map(Number);
    let f = 0;
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    for (let i = 1; i < n; i++) if (gcd(i, n) === 1) f++;
    for (let d = 1; d < f; d++) if (e * d % f === 1) return d;
    return NaN;
  },
  'agreg-25 | Distance minimale d\'un petit code'(q) {
    // plus petit nombre de colonnes de la matrice de contrôle dont la somme est nulle
    const G = matrix(q.statement), n = G[0].length, m = n - 3;
    const cols = Array.from({ length: n }, (_, j) => (j < 3 ? G[j].slice(3) : Array.from({ length: m }, (__, i) => +(i === j - 3))));
    let best = n + 1;
    for (let S = 1; S < 2 ** n; S++) {
      const J = cols.filter((_, j) => S >> j & 1);
      if (J.length < best && cols[0].every((_, i) => J.reduce((s, c) => s + c[i], 0) % 2 === 0)) best = J.length;
    }
    return best;
  },
  'agreg-25 | Transformée de Fourier dans un corps premier'(q) {
    const s = q.statement, p = n1(s, /mathbb\{F\}_\{(\d+)\}/), w = n1(s, /\\omega = (\d+)/), k = n1(s, /Calculez \$\\widehat a_\{(\d)\}/);
    const a = s.match(/a = \((.*?)\)/)[1].split(';').map(Number);
    if (powmod(w, 4, p) !== 1 || powmod(w, 2, p) === 1) return NaN;
    return a.reduce((acc, c, j) => acc + c * powmod(w, j * k, p), 0) % p;
  },
  'agreg-25 | Résultant de deux trinômes'(q) {
    const [A, B] = [...q.statement.matchAll(/\$[AB] = (.*?)\$/g)].map((m) => coeffs(m[1], 'X').reverse());
    return Math.round(gauss([[...A, 0], [0, ...A], [...B, 0], [0, ...B]]).det);
  },
  'agreg-25 | Inverse dans un corps à p² éléments'(q) {
    const s = q.statement, p = n1(s, /mathbb\{F\}_\{(\d+)\}/), m = s.match(/inverse de \$(\d+) \+ (\d*)i\$/), a = +m[1], b = m[2] === '' ? 1 : +m[2];
    for (let u = 0; u < p; u++) for (let v = 0; v < p; v++) {
      if (mod(a * u - b * v, p) === 1 && mod(a * v + b * u, p) === 0) return /Que vaut \$u\$/.test(s) ? u : v;
    }
    return NaN;
  },
  'agreg-25 | Reconstituer un secret partagé'(q) {
    const s = q.statement, p = n1(s, /mathbb\{F\}_\{(\d+)\}/), k = n1(s, /au plus \$(\d)\$/) + 1;
    const pts = [...s.matchAll(/P\((\d+)\) = (\d+)/g)].map((m) => [+m[1], +m[2]]);
    const found = [];
    for (let c = 0; c < p ** k; c++) {
      const P = [c % p, Math.floor(c / p) % p, Math.floor(c / p / p)];
      if (pts.every(([x, y]) => ev(P, x) % p === y)) found.push(P[0]);
    }
    return pts.length === k && found.length === 1 ? found[0] : NaN;
  },
  'agreg-25 | Racine commune modulo un nombre premier'(q) {
    const [A, B] = [...q.statement.matchAll(/\$[AB] = (.*?)\$/g)].map((m) => coeffs(m[1], 'X'));
    let best = NaN;
    for (const p of primes(700)) for (let x = 0; x < p; x++) if (mod(ev(A, x), p) === 0 && mod(ev(B, x), p) === 0) best = p;
    return best;
  },
  'agreg-25 | Compter les menteurs du test de Fermat'(q) {
    const n = n1(q.statement, /n = (\d+)/);
    let c = 0;
    for (let a = 1; a < n; a++) if (powmod(a, n - 1, n) === 1) c++;
    return c;
  },
  'agreg-25 | Équation dans un groupe multiplicatif fini'(q) {
    const k = n1(q.statement, /x\^\{(\d+)\}/), m = n1(q.statement, /mathbb\{F\}_\{(\d+)\}/) - 1;
    let c = 0;
    for (let j = 0; j < m; j++) if (k * j % m === 0) c++;
    return c;
  },
  'agreg-25 | Éléments d\'ordre donné dans un corps fini'(q) {
    const N = n1(q.statement, /exactement \$(\d+)/), m = n1(q.statement, /mathbb\{F\}_\{(\d+)\}/) - 1;
    let c = 0;
    for (let j = 0; j < m; j++) { let o = 1; while (o * j % m) o++; if (o === N) c++; }
    return c;
  }
};
