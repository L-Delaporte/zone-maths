/**
 * Recalculs indépendants des générateurs d'arithmétique, de polynômes et de corps finis de l'agrégation
 * (js/agregGenArithmetique.js : agreg-05, agreg-06, agreg-07).
 * Chaque fonction relit l'énoncé (LaTeX) et recalcule la réponse par une autre voie que le générateur, le plus souvent
 * par énumération complète ; elle renvoie la valeur numérique attendue.
 * Chargé par scripts/tests/test_agreg_generators.js. Clé : « chapitre | titre ».
 */
'use strict';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const mod = (a, n) => ((a % n) + n) % n;
/** Nombre lu par la première parenthèse capturante */
const read = (s, re) => { const m = s.match(re); if (!m) throw new Error(`motif absent : ${re}`); return +m[1]; };
const ring = (q) => read(q.statement, /mathbb\{Z\}\/(\d+)\\mathbb\{Z\}/);
const fastPow = (a, k, n) => { let b = BigInt(a), e = BigInt(k), v = 1n; const N = BigInt(n); while (e > 0n) { if (e & 1n) v = (v * b) % N; b = (b * b) % N; e >>= 1n; } return Number(v); };

/** « 2X^3 - X + 5 » : coefficients par degré croissant */
function poly(tex) {
  const s = tex.replace(/\s+/g, ''), c = [];
  const re = /([+-]?)(\d*)(X(?:\^\{?(\d+)\}?)?)?/g;
  for (let m; (m = re.exec(s));) {
    if (!m[0]) { if (re.lastIndex >= s.length) break; throw new Error(`polynôme illisible : ${tex}`); }
    const d = m[3] ? +(m[4] || 1) : 0;
    c[d] = (c[d] || 0) + (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    if (re.lastIndex >= s.length) break;
  }
  return Array.from(c, (x) => x || 0);
}
const ev = (P, x) => P.reduceRight((s, c) => s * x + c, 0);
const deriv = (P) => P.slice(1).map((c, i) => c * (i + 1));

/** Déterminant entier exact (Bareiss) */
function det(M) {
  const A = M.map((l) => l.map(BigInt)), n = A.length;
  let sign = 1n, prev = 1n;
  for (let k = 0; k < n - 1; k++) {
    if (A[k][k] === 0n) {
      const i = A.findIndex((l, j) => j > k && l[k] !== 0n);
      if (i < 0) return 0;
      [A[k], A[i]] = [A[i], A[k]];
      sign = -sign;
    }
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev;
    prev = A[k][k];
  }
  return Number(sign * A[n - 1][n - 1]);
}
/** Matrice de Sylvester de P et Q (coefficients par degré croissant) */
function sylvester(P, Q) {
  const n = P.length - 1, m = Q.length - 1, N = n + m;
  const row = (A, k) => range(N).map((j) => { const d = N - 1 - j - k; return d >= 0 && d < A.length ? A[d] : 0; });
  return range(m).map((i) => row(P, m - 1 - i)).concat(range(n).map((i) => row(Q, n - 1 - i)));
}
/** Nombre de racines réelles distinctes : suite de Sturm */
function sturm(P) {
  const rem = (A, B) => {
    A = A.slice();
    while (A.length >= B.length) {
      const c = A[A.length - 1] / B[B.length - 1], s = A.length - B.length;
      B.forEach((x, i) => { A[i + s] -= c * x; });
      A.pop();
    }
    while (A.length && Math.abs(A[A.length - 1]) < 1e-9) A.pop();
    return A;
  };
  const seq = [P, deriv(P)];
  for (;;) {
    const R = rem(seq[seq.length - 2], seq[seq.length - 1]);
    if (!R.length) break;
    seq.push(R.map((x) => -x));
  }
  const changes = (signs) => signs.filter((x, i) => i && x !== signs[i - 1]).length;
  const plus = seq.map((A) => Math.sign(A[A.length - 1]));
  const minus = seq.map((A) => Math.sign(A[A.length - 1]) * ((A.length - 1) % 2 ? -1 : 1));
  return changes(minus) - changes(plus);
}
const squarefree = (n) => { for (let d = 2; d * d <= n; d++) while (n % (d * d) === 0) n /= d * d; return n; };

module.exports = {
  // ----- agreg-05 -----
  'agreg-05 | Deux congruences simultanées'(q) {
    const [[, a, m], [, b, n]] = [...q.statement.matchAll(/x \\equiv (\d+) \\pmod\{(\d+)\}/g)].map((x) => x.map(Number));
    for (let x = 0; x < m * n; x++) if (x % m === a && x % n === b) return x;
    return NaN;
  },
  'agreg-05 | Équation linéaire modulo n'(q) {
    const m = q.statement.match(/\$(\d+)x = (\d+)\$/), n = ring(q);
    return range(n).filter((x) => (m[1] * x) % n === +m[2]).length;
  },
  'agreg-05 | Inverse modulo n'(q) {
    const m = q.statement.match(/\$(\d+)u \\equiv 1 \\pmod\{(\d+)\}/), a = +m[1], n = +m[2];
    // algorithme d'Euclide étendu
    let [r0, r1, u0, u1] = [n, a, 0, 1];
    while (r1) { const k = Math.floor(r0 / r1); [r0, r1, u0, u1] = [r1, r0 - k * r1, u1, u0 - k * u1]; }
    return mod(u0, n);
  },
  'agreg-05 | Morphismes entre groupes cycliques'(q) {
    const [n, m] = [...q.statement.matchAll(/mathbb\{Z\}\/(\d+)\\mathbb\{Z\}/g)].map((x) => +x[1]);
    return range(m).filter((y) => (n * y) % m === 0).length;
  },
  'agreg-05 | Ordre d\'un élément inversible'(q) {
    const a = read(q.statement, /overline\{(\d+)\}/), n = ring(q);
    const f = range(n).filter((x) => gcd(x, n) === 1).length;
    return range(f).map((x) => x + 1).find((d) => f % d === 0 && fastPow(a, d, n) === 1);
  },
  'agreg-05 | Solutions d\'une équation quadratique modulo n'(q) {
    const n = ring(q);
    let c = 0;
    for (let x = 0; x < n; x++) if ((x * x) % n === 1 % n) c++;
    return c;
  },
  'agreg-05 | Déchiffrer un message RSA'(q) {
    const m = q.statement.match(/\((\d+) ; (\d+)\)\$/), n = +m[1], e = +m[2], c = read(q.statement, /est \$(\d+)\$ \?/);
    const sols = range(n).filter((x) => fastPow(x, e, n) === c);
    return sols.length === 1 ? sols[0] : NaN;
  },
  'agreg-05 | Exposant du groupe des inversibles'(q) {
    const n = read(q.statement, /\\pmod\{(\d+)\}/);
    let k = 1;
    for (let a = 1; a < n; a++) {
      if (gcd(a, n) !== 1) continue;
      let x = fastPow(a, k, n), j = 1;
      const b = x;
      while (x !== 1) { x = (x * b) % n; j++; }
      k *= j;
    }
    return k;
  },
  'agreg-05 | Représentations par une somme de deux carrés'(q) {
    const n = read(q.statement, /a\^2 \+ b\^2 = (\d+)/), s = Math.floor(Math.sqrt(n));
    let c = 0;
    for (let a = -s; a <= s; a++) { const b = Math.round(Math.sqrt(n - a * a)); if (b * b === n - a * a) c += b ? 2 : 1; }
    return c;
  },
  'agreg-05 | Compter les idéaux d\'un quotient'(q) {
    // diviseurs de n dans Z[i], un par classe modulo les inversibles : a > 0, b >= 0
    const n = read(q.statement, /\[i\]\/\((\d+)\)/);
    let c = 0;
    for (let a = 1; a <= n; a++) for (let b = 0; b <= n; b++) { const N = a * a + b * b; if ((n * a) % N === 0 && (n * b) % N === 0) c++; }
    return c;
  },

  // ----- agreg-06 -----
  'agreg-06 | Somme de puissances des racines'(q) {
    // trace de la puissance de la matrice compagnon
    const P = poly(q.statement.match(/P = (.*?)\$/)[1]), k = read(q.statement, /x_1\^\{(\d+)\}/), n = 3;
    const C = range(n).map((i) => range(n).map((j) => (j === n - 1 ? -P[i] : i === j + 1 ? 1 : 0)));
    let M = C;
    for (let i = 1; i < k; i++) M = M.map((l) => range(n).map((j) => l.reduce((s, x, h) => s + x * C[h][j], 0)));
    return M[0][0] + M[1][1] + M[2][2];
  },
  'agreg-06 | Multiplicité d\'une racine donnée'(q) {
    const a = read(q.statement, /racine \$(-?\d+)\$/);
    let P = poly(q.statement.match(/P = (.*?)\$/)[1]), m = 0;
    while (P.length && ev(P, a) === 0) { P = deriv(P); m++; }
    return m;
  },
  'agreg-06 | Coefficient d\'un élément simple'(q) {
    // système linéaire : A/B = somme des c_i/(x - a_i), en trois points, résolu par les formules de Cramer
    const m = q.statement.match(/\\dfrac\{(.*?)\}\{(.*?)\}\$ en/), A = poly(m[1]);
    const roots = [...m[2].matchAll(/\(X ([+-]) (\d+)\)|X/g)].map((x) => (x[1] ? (x[1] === '+' ? -1 : 1) * x[2] : 0));
    const pole = q.statement.match(/\\dfrac\{1\}\{X(?: ([+-]) (\d+))?\}/);
    const a = pole[1] ? (pole[1] === '+' ? -1 : 1) * pole[2] : 0;
    const pts = [5, 6, 8];
    const M = pts.map((x) => roots.map((z) => 1 / (x - z))), b = pts.map((x) => ev(A, x) / roots.reduce((s, z) => s * (x - z), 1));
    const d3 = (T) => T[0][0] * (T[1][1] * T[2][2] - T[1][2] * T[2][1]) - T[0][1] * (T[1][0] * T[2][2] - T[1][2] * T[2][0]) + T[0][2] * (T[1][0] * T[2][1] - T[1][1] * T[2][0]);
    const k = roots.indexOf(a);
    return d3(M.map((l, i) => l.map((x, j) => (j === k ? b[i] : x)))) / d3(M);
  },
  'agreg-06 | Nombre de facteurs irréductibles sur les rationnels'(q) {
    // ordres distincts des racines : e^{2i pi k/N}, avec N = 2n et k impair pour X^n + 1
    const m = q.statement.match(/X\^\{(\d+)\} ([+-]) 1/), n = +m[1];
    const N = m[2] === '+' ? 2 * n : n;
    return new Set(range(N).filter((k) => m[2] === '-' || k % 2).map((k) => N / gcd(k, N))).size;
  },
  'agreg-06 | Valeur d\'un polynôme cyclotomique'(q) {
    const m = q.statement.match(/Phi_\{(\d+)\}\((-?\d+)\)/), n = +m[1], a = +m[2];
    let re = 1, im = 0;
    for (let k = 1; k <= n; k++) {
      if (gcd(k, n) !== 1) continue;
      const x = a - Math.cos((2 * Math.PI * k) / n), y = -Math.sin((2 * Math.PI * k) / n);
      [re, im] = [re * x - im * y, re * y + im * x];
    }
    return Math.round(re);
  },
  'agreg-06 | Nombre premier du critère d\'Eisenstein'(q) {
    const P = poly(q.statement.match(/P = (.*?)\$/)[1]), n = P.length - 1;
    const ok = range(100).filter((p) => p > 1 && range(p).every((d) => d < 2 || p % d) && P[n] % p && P.slice(0, n).every((c) => c % p === 0) && P[0] % (p * p));
    return ok.length === 1 ? ok[0] : NaN;
  },
  'agreg-06 | Discriminant d\'un polynôme de degré trois'(q) {
    const P = poly(q.statement.match(/celui de \$(.*?)\$/)[1]);
    return -det(sylvester(P, deriv(P)));
  },
  'agreg-06 | Nombre de racines réelles d\'un polynôme de degré trois'(q) {
    return sturm(poly(q.statement.match(/polynôme \$(.*?)\$/)[1]));
  },
  'agreg-06 | Calcul d\'un résultant'(q) {
    const P = poly(q.statement.match(/P = (.*?)\$/)[1]), Q = poly(q.statement.match(/Q = (.*?)\$/)[1]);
    return det(sylvester(P, Q));
  },

  // ----- agreg-07 -----
  'agreg-07 | Compter les sous-corps'(q) {
    // p^d - 1 divise p^n - 1 si et seulement si F_{p^d} est contenu dans F_{p^n}
    const m = q.statement.match(/\$(\d+)\^\{(\d+)\}\$/), p = BigInt(m[1]), n = +m[2];
    return range(n).filter((i) => (p ** BigInt(n) - 1n) % (p ** BigInt(i + 1) - 1n) === 0n).length;
  },
  'agreg-07 | Racines de l\'unité dans un corps fini'(q) {
    const k = read(q.statement, /x\^\{(\d+)\}/), N = read(q.statement, /mathbb\{F\}_\{(\d+)\}/) - 1;
    return range(N).filter((j) => (j * k) % N === 0).length;
  },
  'agreg-07 | Générateurs du groupe multiplicatif'(q) {
    const N = read(q.statement, /mathbb\{F\}_\{(\d+)\}/) - 1;
    return range(N).filter((j) => gcd(j, N) === 1).length;
  },
  'agreg-07 | Degré d\'une extension multiquadratique'(q) {
    // nombre de classes modulo les carrés engendrées par tous les produits partiels
    const L = [...q.statement.matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => +m[1]);
    return new Set(range(1 << L.length).map((s) => squarefree(L.reduce((x, y, i) => (s >> i & 1 ? x * y : x), 1)))).size;
  },
  'agreg-07 | Inverse dans un corps de rupture'(q) {
    const d = read(q.statement, /X\^2 - (\d+)/), p = read(q.statement, /mathbb\{F\}_\{(\d+)\}/);
    const m = q.statement.match(/\((\d+) \+ (\d*)\\theta\)\^\{-1\}/), a = +m[1], b = +(m[2] || 1);
    for (let u = 0; u < p; u++) for (let v = 0; v < p; v++) if ((a * u + d * b * v) % p === 1 && (a * v + b * u) % p === 0) return u;
    return NaN;
  },
  'agreg-07 | Polynôme minimal d\'une somme de deux radicaux'(q) {
    const [a, b] = [...q.statement.matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => Math.sqrt(m[1]));
    // s et p tels que x^4 + s x^2 + p = 0 pour x = a + b et x = a - b
    const x = (a + b) ** 2, y = (a - b) ** 2, s = -(x * x - y * y) / (x - y), p = -x * x - s * x;
    return Math.round(/vaut \$p\$/.test(q.statement) ? p : s);
  },
  'agreg-07 | Symbole de Legendre'(q) {
    const m = q.statement.match(/\\frac\{(\d+)\}\{(\d+)\}/), p = +m[2];
    const e = fastPow(+m[1] % p, (p - 1) / 2, p); // critère d'Euler : 0, 1 ou p - 1
    return e > 1 ? -1 : e;
  },
  'agreg-07 | Compter les polynômes irréductibles sur un corps fini'(q) {
    const n = read(q.statement, /degré \$(\d+)\$/), k = read(q.statement, /mathbb\{F\}_\{(\d+)\}/);
    // orbites de x -> qx dans Z/(q^n - 1)Z (action du Frobenius sur les puissances d'un générateur), plus le polynôme X en degré 1
    const N = k ** n - 1, seen = new Uint8Array(N);
    let c = n === 1 ? 1 : 0;
    for (let j = 0; j < N; j++) {
      if (seen[j]) continue;
      let len = 0;
      for (let x = j; !seen[x]; x = (x * k) % N) { seen[x] = 1; len++; }
      if (len === n) c++;
    }
    return c;
  },
  'agreg-07 | Factoriser un polynôme cyclotomique sur un corps premier'(q) {
    // orbites de la multiplication par p sur les classes inversibles modulo n
    const p = read(q.statement, /modulo \$(\d+)\$/), n = read(q.statement, /Phi_\{(\d+)\}/), seen = new Set();
    let c = 0;
    range(n).filter((x) => gcd(x, n) === 1).forEach((x) => {
      if (seen.has(x)) return;
      c++;
      for (let y = x; !seen.has(y); y = (y * p) % n) seen.add(y);
    });
    return c;
  },
  'agreg-07 | Points d\'une conique sur un corps fini'(q) {
    const m = q.statement.match(/x\^2 - (\d+)y\^2 = (\d+)/), p = read(q.statement, /mathbb\{F\}_\{(\d+)\}/);
    let c = 0;
    for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) if (mod(x * x - m[1] * y * y, p) === +m[2]) c++;
    return c;
  }
};
