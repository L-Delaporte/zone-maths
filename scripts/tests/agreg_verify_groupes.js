'use strict';
/**
 * Recalcul indépendant des exercices générés par js/agregGenGroupes.js (agreg-01, agreg-03, agreg-04).
 * Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie : énumération, système linéaire,
 * simulation d'une action de groupe, calcul matriciel. Appelé par test_agreg_generators.js.
 */

// ----- Lecture des énoncés -----
const ints = (s) => (s.match(/-?\d+/g) || []).map(Number);
const grab = (s, re) => {
  const m = s.match(re);
  if (!m) throw new Error(`énoncé non reconnu : ${s.slice(0, 160)}`);
  return m;
};
/** Matrice pmatrix de l'énoncé */
const matrix = (s) => grab(s, /\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/)[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.trim())));
/** Coefficients d'une combinaison linéaire « 2x - y + 3z » pour les variables données */
const coefs = (expr, vars) => {
  const e = expr.replace(/\s/g, '');
  return vars.map((v) => {
    const m = e.match(new RegExp(`([+-]?)(\\d*)${v.replace(/[_{}]/g, '\\$&')}(?![\\d{])`));
    return m ? (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : Number(m[2])) : 0;
  });
};
/** Affixe « 3 - 2i », « i », « -4 » : [partie réelle, partie imaginaire] */
const affixe = (expr) => {
  const e = expr.replace(/[\s()]/g, '');
  let re = 0, im = 0;
  (e.match(/[+-]?[^+-]+/g) || []).forEach((u) => {
    if (u.includes('i')) { const k = u.replace('i', ''); im += k === '' || k === '+' ? 1 : k === '-' ? -1 : Number(k); } else re += Number(u);
  });
  return [re, im];
};

// ----- Fractions exactes (BigInt) et algèbre linéaire -----
const g2 = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
class Q {
  constructor(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d < 0n) { n = -n; d = -d; }
    const g = g2(n, d) || 1n;
    this.n = n / g; this.d = d / g;
  }
  add(o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { return new Q(this.n * o.n, this.d * o.d); }
  div(o) { return new Q(this.n * o.d, this.d * o.n); }
  zero() { return this.n === 0n; }
  val() { return Number(this.n) / Number(this.d); }
  /** Même écriture que la saisie attendue, ou que l'énoncé */
  plain() { return this.d === 1n ? String(this.n) : `${this.n}/${this.d}`; }
  tex() { return this.d === 1n ? String(this.n) : `${this.n < 0n ? '-' : ''}\\frac{${this.n < 0n ? -this.n : this.n}}{${this.d}}`; }
}
/** Réduction de Gauss-Jordan : { M, pivots, det } */
function gauss(rows, cols) {
  const M = rows.map((l) => l.map((x) => (x instanceof Q ? x : new Q(x))));
  const n = cols === undefined ? M[0].length : cols;
  let rk = 0, det = new Q(1);
  const piv = [];
  for (let c = 0; c < n && rk < M.length; c++) {
    const p = M.findIndex((l, i) => i >= rk && !l[c].zero());
    if (p < 0) { det = new Q(0); continue; }
    if (p !== rk) { [M[p], M[rk]] = [M[rk], M[p]]; det = det.mul(new Q(-1)); }
    const pv = M[rk][c];
    det = det.mul(pv);
    M[rk] = M[rk].map((x) => x.div(pv));
    for (let i = 0; i < M.length; i++) if (i !== rk && !M[i][c].zero()) { const f = M[i][c]; M[i] = M[i].map((x, j) => x.sub(f.mul(M[rk][j]))); }
    piv.push(c); rk++;
  }
  return { M, piv, det };
}
const rank = (rows) => gauss(rows).piv.length;
const det = (rows) => gauss(rows).det.val();
/** Solution d'un système carré inversible */
const solve = (A, b) => gauss(A.map((l, i) => l.concat([b[i]])), A.length).M.map((l) => l[A.length]);
const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_u, j) => (i === j ? 1 : 0)));
const mul = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));

/** Réponse en coordonnées : forme saisie ou forme affichée selon le type de question */
const tuple = (q, l) => {
  const v = l.map((x) => (x instanceof Q ? x : new Q(x)));
  return q.type === 'mcq' ? `$(${v.map((x) => x.tex()).join(' ; ')})$` : `(${v.map((x) => x.plain()).join(';')})`;
};

// ----- Dénombrements par énumération (gardés en mémoire) -----
const memo = (f) => { const m = new Map(); return (...a) => { const k = a.join('|'); if (!m.has(k)) m.set(k, f(...a)); return m.get(k); }; };
/** Nombre de matrices m x n de chaque rang sur F_q, par parcours des lignes et des sous-espaces engendrés */
const rankCounts = memo((m, n, q) => {
  // état : sous-espace engendré par les premières lignes (liste de ses vecteurs), avec multiplicité
  const all = Array.from({ length: q ** n }, (_, i) => i);
  const dig = (i) => Array.from({ length: n }, (_, k) => Math.floor(i / q ** k) % q);
  const num = (v) => v.reduce((s, x, k) => s + (((x % q) + q) % q) * q ** k, 0);
  let states = new Map([['0', 1]]);
  for (let l = 0; l < m; l++) {
    const next = new Map();
    states.forEach((c, key) => {
      const sp = key.split(',').map(Number), inSp = new Set(sp);
      const done = new Map();
      all.forEach((x) => {
        let k2 = key;
        if (!inSp.has(x)) {
          if (!done.has(x)) {
            const vx = dig(x), big = [];
            sp.forEach((y) => { const vy = dig(y); for (let a = 0; a < q; a++) big.push(num(vy.map((z, i) => z + a * vx[i]))); });
            const s2 = big.sort((u, v) => u - v).join(',');
            big.forEach((y) => { if (!inSp.has(y)) done.set(y, s2); });
          }
          k2 = done.get(x);
        }
        next.set(k2, (next.get(k2) || 0) + c);
      });
    });
    states = next;
  }
  const out = {};
  states.forEach((c, key) => { const r = Math.round(Math.log(key.split(',').length) / Math.log(q)); out[r] = (out[r] || 0) + c; });
  return out;
});
/** Nombre de matrices n x n de déterminant 1 sur F_p : dernière ligne imposée par un cofacteur ; énumération complète */
const detOne = memo((n, p) => {
  const N = n * n, a = new Array(N).fill(0);
  const d = n === 2 ? () => a[0] * a[3] - a[1] * a[2]
    : () => a[0] * (a[4] * a[8] - a[5] * a[7]) - a[1] * (a[3] * a[8] - a[5] * a[6]) + a[2] * (a[3] * a[7] - a[4] * a[6]);
  let c = 0;
  for (let i = 0; i < p ** N; i++) {
    for (let k = 0, x = i; k < N; k++) { a[k] = x % p; x = Math.floor(x / p); }
    if ((((d() - 1) % p) + p) % p === 0) c++;
  }
  return c;
});
const perms = memo((n) => {
  const out = [];
  const go = (l, rest) => { if (!rest.length) out.push(l); rest.forEach((x, i) => go([...l, x], rest.filter((_, j) => j !== i))); };
  go([], Array.from({ length: n }, (_, i) => i));
  return out;
});
const cycleType = (p) => {
  const seen = new Set(), out = [];
  p.forEach((_, i) => { let l = 0; for (let j = i; !seen.has(j); j = p[j]) { seen.add(j); l++; } if (l) out.push(l); });
  return out.sort((a, b) => b - a);
};
const typeCounts = memo((n) => { const c = {}; perms(n).forEach((p) => { const k = cycleType(p).join(','); c[k] = (c[k] || 0) + 1; }); return c; });
/** Permutation (indices à partir de 0) donnée par un produit de cycles composé de droite à gauche */
const fromCycles = (tex, n) => {
  const cs = (tex.match(/\(([^()]*)\)/g) || []).map((c) => ints(c));
  return Array.from({ length: n }, (_, i) => cs.reduceRight((x, c) => { const k = c.indexOf(x); return k < 0 ? x : c[(k + 1) % c.length]; }, i + 1) - 1);
};
const images = (s) => ints(grab(s, /sont \$([^$]*)\$/)[1]).map((x) => x - 1);
/** Nombre d'orbites d'un groupe de permutations (engendré par gens) sur les coloriages, par exploration */
const orbits = (n, k, gens) => {
  const N = k ** n, seen = new Uint8Array(N), w = Array.from({ length: n }, (_, i) => k ** i);
  let c = 0;
  for (let s = 0; s < N; s++) {
    if (seen[s]) continue;
    c++; seen[s] = 1;
    const st = [s];
    while (st.length) {
      const x = st.pop();
      gens.forEach((g) => {
        let y = 0;
        for (let i = 0; i < n; i++) y += (Math.floor(x / w[i]) % k) * w[g[i]];
        if (!seen[y]) { seen[y] = 1; st.push(y); }
      });
    }
  }
  return c;
};
const necklace = memo((n, k, flip) => orbits(n, k, [Array.from({ length: n }, (_, i) => (i + 1) % n)].concat(flip ? [Array.from({ length: n }, (_, i) => (n - i) % n)] : [])));
/** Emplacements d'un solide et générateurs de ses rotations, à partir de matrices */
const SOLID = (() => {
  const V = [];
  [1, -1].forEach((x) => [1, -1].forEach((y) => [1, -1].forEach((z) => V.push([x, y, z]))));
  const F = eye(3).flatMap((e) => [e, e.map((x) => 0 - x)]);
  const E = [];
  [0, 1, 2].forEach((i) => [1, -1].forEach((a) => [1, -1].forEach((b) => { const e = [0, 0, 0]; e[(i + 1) % 3] = a; e[(i + 2) % 3] = b; E.push(e); })));
  const T = V.filter(([x, y, z]) => x * y * z === 1);
  const quart = [[0, -1, 0], [1, 0, 0], [0, 0, 1]], tiers = [[0, 0, 1], [1, 0, 0], [0, 1, 0]], demi = [[1, 0, 0], [0, -1, 0], [0, 0, -1]];
  return {
    'les faces d\'un cube': [F, [quart, tiers]], 'les sommets d\'un cube': [V, [quart, tiers]], 'les arêtes d\'un cube': [E, [quart, tiers]],
    // faces du tétraèdre : opposées aux sommets ; arêtes : leurs milieux sont les centres des faces du cube
    'les faces d\'un tétraèdre régulier': [T, [tiers, demi]], 'les arêtes d\'un tétraèdre régulier': [F, [tiers, demi]]
  };
})();
const solid = memo((nom, k) => {
  const [P, G] = SOLID[nom];
  const same = (u, v) => u.every((x, i) => x === v[i]);
  const gens = G.map((M) => P.map((p) => { const y = M.map((l) => l.reduce((s, x, j) => s + x * p[j], 0)); return P.findIndex((o) => same(o, y)); }));
  if (gens.some((g) => g.includes(-1))) throw new Error(`solide mal décrit : ${nom}`);
  return orbits(P.length, k, gens);
});
/** Nombre de suites d1 | d2 | … | ds, d1 >= 2, de produit N : facteurs invariants */
const invariantFactors = (N, d = 1) => {
  if (N === 1) return 1;
  let c = 0;
  for (let e = 2; e <= N; e++) if (N % e === 0 && e % d === 0 && (N / e === 1 || (N / e) % e === 0)) c += invariantFactors(N / e, e);
  return c;
};
const cm = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];

module.exports = {
  // ===== agreg-01 =====
  'agreg-01 | Règles de calcul sur les déterminants'(q) {
    // matrices diagonales A = diag(a, 1, …), B = diag(1, …, b) ; la comatrice est calculée par ses cofacteurs
    const s = q.statement, n = Number(grab(s, /mathcal\{M\}_\{(\d+)\}/)[1]);
    const a = Number(grab(s, /\\det A = (-?\d+)/)[1]), b = Number(grab(s, /\\det B = (-?\d+)/)[1]);
    const e = grab(s, /Calculez \$\\det\((.*)\)\$/)[1];
    const A = eye(n), B = eye(n), Bi = eye(n).map((l) => l.map((x) => new Q(x)));
    A[0][0] = a; A[0][1] = 3; B[n - 1][n - 1] = b; Bi[n - 1][n - 1] = new Q(1, b);
    const qm = (X, Y) => X.map((l) => Y[0].map((_, j) => l.reduce((t, x, k) => t.add((x instanceof Q ? x : new Q(x)).mul(Y[k][j] instanceof Q ? Y[k][j] : new Q(Y[k][j]))), new Q(0))));
    if (e.includes('operatorname{com}')) {
      return det(A.map((_, i) => A.map((_u, j) => { const m = A.filter((_v, k) => k !== i).map((l) => l.filter((_v, k) => k !== j)); return ((i + j) % 2 ? -1 : 1) * det(m); })));
    }
    if (e === 'B^{-1}A^2B^2') return det(qm(Bi, qm(mul(A, A), mul(B, B))));
    const m = grab(e, /^(-?\d*)A/)[1], l = m === '' ? 1 : m === '-' ? -1 : Number(m);
    const L = eye(n).map((r) => r.map((x) => l * x));
    if (/A\^\{\\mathsf T\}A$/.test(e)) return det(mul(L, mul(A[0].map((_, j) => A.map((r) => r[j])), A)));
    return det(qm(L, qm(A, Bi)));
  },
  'agreg-01 | Forme coordonnée d\'une base'(q) {
    const v = [...q.statement.matchAll(/(?:e_\d|v) = (\([^)]*\))/g)].map((m) => ints(m[1]));
    const k = Number(grab(q.statement, /Calculez \$e_(\d)/)[1]) - 1, P = v.slice(0, 3);
    return solve([0, 1, 2].map((i) => P.map((e) => e[i])), v[3])[k].val();
  },
  'agreg-01 | Déterminant d\'une perturbation de rang 1'(q) {
    const f = coefs(grab(q.statement, /\\mapsto ([^$]*)\$ et/)[1], ['x', 'y', 'z']), a = ints(grab(q.statement, /a = (\([^)]*\))/)[1]);
    return det(eye(3).map((l, i) => l.map((x, j) => x + a[i] * f[j])));
  },
  'agreg-01 | Paramètre d\'une transvection'(q) {
    // det(id + f(.)a) est affine en m : deux évaluations suffisent
    const f = coefs(grab(q.statement, /\\mapsto ([^$]*)\$ et/)[1], ['x', 'y', 'z']), a = ints(grab(q.statement, /a = (\([^)]*\))/)[1]);
    const D = (m) => det(eye(3).map((l, i) => l.map((x, j) => x + [a[0], a[1], m][i] * f[j])));
    return (1 - D(0)) / (D(1) - D(0));
  },
  'agreg-01 | Déterminant d\'une matrice à deux coefficients'(q) {
    const s = q.statement, n = Number(grab(s, /mathcal\{M\}_\{(\d+)\}/)[1]);
    const a = Number(grab(s, /diagonaux valent \$(-?\d+)\$/)[1]), b = Number(grab(s, /autres \$(-?\d+)\$/)[1]);
    return det(eye(n).map((l) => l.map((x) => (x ? a : b))));
  },
  'agreg-01 | Dimension d\'une intersection de noyaux'(q) {
    const n = Number(grab(q.statement, /mathbb\{R\}\^\{(\d+)\}/)[1]);
    const F = [...q.statement.matchAll(/\\varphi_\d = ([^$]*)\$/g)].map((m) => coefs(m[1], Array.from({ length: n }, (_, i) => `x_${i + 1}`)));
    return n - rank(F);
  },
  'agreg-01 | Déterminant tridiagonal'(q) {
    const s = q.statement, n = Number(grab(s, /Calculez \$D_\{(\d+)\}/)[1]);
    const a = Number(grab(s, /diagonaux valent \$(-?\d+)\$/)[1]), b = Number(grab(s, /au-dessus de la diagonale \$(-?\d+)\$/)[1]), c = Number(grab(s, /au-dessous \$(-?\d+)\$/)[1]);
    return det(eye(n).map((l, i) => l.map((_, j) => (i === j ? a : j === i + 1 ? b : j === i - 1 ? c : 0))));
  },
  'agreg-01 | Coefficient d\'une formule de quadrature'(q) {
    const s = q.statement, [, A, B] = grab(s, /int_\{(-?\d+)\}\^\{(-?\d+)\}/).map(Number);
    const x = [...s.matchAll(/ P\((-?\d+)\)/g)].map((m) => Number(m[1]));
    const k = ['alpha', 'beta', 'gamma'].indexOf(grab(s, /Calculez \$\\(\w+)\$/)[1]);
    return solve([0, 1, 2].map((i) => x.map((u) => u ** i)), [0, 1, 2].map((i) => new Q(B ** (i + 1) - A ** (i + 1), i + 1)))[k].val();
  },
  'agreg-01 | Dénombrer des matrices sur un corps fini'(q) {
    const s = q.statement, p = Number(grab(s, /mathbb\{F\}_\{(\d+)\}/)[1]);
    if (/déterminant \$1\$/.test(s)) return detOne(Number(grab(s, /mathcal\{M\}_\{(\d+)\}/)[1]), p);
    const [, m, n] = grab(s, /mathcal\{M\}_\{(\d+),(\d+)\}/).map(Number);
    return rankCounts(m, n, p)[Number(grab(s, /rang \$(\d+)\$/)[1])] || 0;
  },
  'agreg-01 | Dimension d\'un espace de matrices défini par des équations'(q) {
    // système linéaire en les n² coefficients de M, avec A et B de rangs donnés (non diagonales)
    const s = q.statement, n = Number(grab(s, /mathcal\{M\}_\{(\d+)\}/)[1]);
    const a = Number(grab(s, /rg\} A = (\d+)/)[1]), b = Number(grab(s, /rg\} B = (\d+)/)[1]);
    const mk = (k) => mul(eye(n).map((l, i) => l.map((x, j) => (j === 0 && i ? 1 : x))), eye(n).map((l, i) => l.map((x) => (i < k ? x : 0)))).map((l) => l.map((x, j) => x + (j === n - 1 && k > 0 && k < n ? 2 * l[0] : 0)));
    const A = mk(a), B = mk(b), rows = [];
    if (rank(A) !== a || rank(B) !== b) throw new Error('rangs mal construits');
    const idx = (i, j) => i * n + j;
    if (/AMB = 0/.test(s)) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const l = new Array(n * n).fill(0); for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) l[idx(u, v)] = A[i][u] * B[v][j]; if (l.some((x) => x)) rows.push(l); }
    else for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const l = new Array(n * n).fill(0), k = new Array(n * n).fill(0);
      for (let u = 0; u < n; u++) { l[idx(u, j)] = A[i][u]; k[idx(i, u)] = B[u][j]; }
      if (l.some((x) => x)) rows.push(l);
      if (k.some((x) => x)) rows.push(k);
    }
    return n * n - rank(rows);
  },

  // ===== agreg-03 =====
  'agreg-03 | Ordre d\'un produit de cycles'(q) {
    const n = Number(grab(q.statement, /mathfrak\{S\}_\{(\d+)\}/)[1]), p = fromCycles(grab(q.statement, /sigma = (.*?)\$ dans/)[1], n);
    let k = 1, x = p;
    while (x.some((y, i) => y !== i)) { x = x.map((y) => p[y]); k++; }
    return k;
  },
  'agreg-03 | Image par une puissance de permutation'(q) {
    const p = images(q.statement), [, N, a] = grab(q.statement, /sigma\^\{(\d+)\}\((\d+)\)/).map(Number);
    let x = a - 1;
    for (let i = 0; i < N; i++) x = p[x];
    return x + 1;
  },
  'agreg-03 | Nombre minimal de transpositions'(q) {
    // tri par échanges : chaque échange met un élément à sa place
    const p = images(q.statement).slice();
    let c = 0;
    for (let i = 0; i < p.length; i++) while (p[i] !== i) { const j = p[i]; [p[i], p[j]] = [p[j], p[i]]; c++; }
    return c;
  },
  'agreg-03 | Morphismes entre groupes cycliques'(q) {
    const m = [...q.statement.matchAll(/mathbb\{Z\}\/(\d+)\\mathbb/g)].map((x) => Number(x[1])), b = m.pop();
    const c = (a) => Array.from({ length: b }, (_, x) => x).filter((x) => (a * x) % b === 0).length;
    return m.reduce((s, a) => s * c(a), 1);
  },
  'agreg-03 | Cardinal d\'une classe de conjugaison'(q) {
    const n = Number(grab(q.statement, /mathfrak\{S\}_\{(\d+)\}/)[1]);
    return typeCounts(n)[ints(grab(q.statement, /longueurs \$([^$]*)\$/)[1]).join(',')];
  },
  'agreg-03 | Cardinal d\'un centralisateur'(q) {
    const n = Number(grab(q.statement, /mathfrak\{S\}_\{(\d+)\}/)[1]), p = fromCycles(grab(q.statement, /sigma = (.*)\$ \?/)[1], n);
    return perms(n).filter((g) => p.every((y, i) => g[y] === p[g[i]])).length;
  },
  'agreg-03 | Éléments d\'ordre donné dans un produit'(q) {
    const [a, b] = [...q.statement.matchAll(/mathbb\{Z\}\/(\d+)\\mathbb/g)].map((x) => Number(x[1])), d = Number(grab(q.statement, /d'ordre \$(\d+)\$/)[1]);
    let c = 0;
    for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) { let k = 1, u = x, v = y; while (u || v) { u = (u + x) % a; v = (v + y) % b; k++; } if (k === d) c++; }
    return c;
  },
  'agreg-03 | Points fixes d\'un p-groupe'(q) {
    // cardinaux d'orbites possibles : diviseurs de |G| ; programmation dynamique sur |X|
    const G = Number(grab(q.statement, /d'ordre \$(\d+)\$/)[1]), N = Number(grab(q.statement, /\$X\$ à \$(\d+)\$/)[1]);
    const best = [0];
    for (let m = 1; m <= N; m++) { best[m] = best[m - 1] + 1; for (let d = 2; d <= m; d++) if (G % d === 0) best[m] = Math.min(best[m], best[m - d]); }
    return best[N];
  },
  'agreg-03 | Colliers à rotation près'(q) { const [n, k] = ints(q.statement); return necklace(n, k, 0); },
  'agreg-03 | Bracelets que l\'on peut retourner'(q) { const [n, k] = ints(q.statement); return necklace(n, k, 1); },
  'agreg-03 | Groupes abéliens finis à isomorphisme près'(q) { return invariantFactors(Number(grab(q.statement, /= (\d+)\$ \?/)[1])); },

  // ===== agreg-04 =====
  'agreg-04 | Éléments d\'ordre donné dans un groupe diédral'(q) {
    // isométries i -> ± i + c des sommets modulo n
    const n = Number(grab(q.statement, /à \$(\d+)\$ côtés/)[1]), d = Number(grab(q.statement, /d'ordre \$(\d+)\$/)[1]);
    let count = 0;
    for (const e of [1, -1]) for (let c = 0; c < n; c++) {
      let a = e, b = c, k = 1;
      while (a !== 1 || b !== 0) { b = (((e * b + c) % n) + n) % n; a *= e; k++; }
      if (k === d) count++;
    }
    return count;
  },
  'agreg-04 | Centre d\'une similitude directe'(q) {
    const [, al, be] = grab(q.statement, /mapsto (.*?)z([^$]*)\$/);
    const a = al === '' ? [1, 0] : al === '-' ? [-1, 0] : affixe(al), b = affixe(be);
    return tuple(q, solve([[1 - a[0], a[1]], [-a[1], 1 - a[0]]], b));
  },
  'agreg-04 | Nature d\'une isométrie vectorielle'(q) {
    // par l'ordre et les vecteurs fixes, sans trace ni déterminant
    const M = matrix(q.statement), I = eye(3), eq = (A, B) => A.every((l, i) => l.every((x, j) => x === B[i][j]));
    let k = 1, P = M;
    while (!eq(P, I)) { P = mul(P, M); k++; }
    const fix = 3 - rank(M.map((l, i) => l.map((x, j) => x - I[i][j])));
    if (fix === 2) return 'Une réflexion';
    if (fix === 1) return k === 2 ? 'Un demi-tour' : `Une rotation d'angle $\\pm\\frac{${k === 3 ? 2 : ''}\\pi}{${k === 3 ? 3 : 2}}$`;
    return `La composée d'une rotation d'angle $\\pm\\frac{\\pi}{${k === 6 ? 3 : 2}}$ et d'une réflexion de plan orthogonal à l'axe`;
  },
  'agreg-04 | Cosinus de l\'angle d\'une rotation'(q) {
    // angle entre x et u(x) pour un vecteur x orthogonal à l'axe
    const D = Number((q.statement.match(/\\frac\{1\}\{(\d+)\}/) || [0, 1])[1]), M = matrix(q.statement).map((l) => l.map((x) => x / D));
    const T = M[0].map((_, j) => M.map((l) => l[j])), J = mul(M, T);
    if (J.some((l, i) => l.some((x, j) => Math.abs(x - (i === j ? 1 : 0)) > 1e-9)) || Math.abs(det(matrix(q.statement)) / D ** 3 - 1) > 1e-9) return NaN;
    // les colonnes de M - I engendrent le plan orthogonal à l'axe
    const cols = [0, 1, 2].map((j) => M.map((l, i) => l[j] - (i === j ? 1 : 0))), nn = (u) => u.reduce((s, x) => s + x * x, 0);
    const x = cols.reduce((u, v) => (nn(v) > nn(u) ? v : u)), y = M.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
    return x.reduce((s, u, i) => s + u * y[i], 0) / nn(x);
  },
  'agreg-04 | Nombre minimal de réflexions'(q) {
    const s = q.statement, n = Number(grab(s, /dimension \$(\d+)\$/)[1]);
    const nb = (v) => { const m = s.match(new RegExp(`(\\$(\\d+)\\$ coefficients égaux|un coefficient égal) à \\$${v}\\$`)); return m ? Number(m[2] || 1) : 0; };
    const ang = [...s.matchAll(/\\frac\{(\d*)\\pi\}\{(\d+)\}/g)].map((m) => (Number(m[1] || 1) * Math.PI) / Number(m[2]));
    const p = nb('1'), k = nb('-1');
    if (p + k + 2 * ang.length !== n) return NaN;
    // rang de u - id : chaque bloc de rotation a pour déterminant 2 - 2cos(theta)
    return k + ang.reduce((t, a) => t + (Math.abs((Math.cos(a) - 1) ** 2 + Math.sin(a) ** 2) > 1e-9 ? 2 : 0), 0);
  },
  'agreg-04 | Image d\'un point par une réflexion'(q) {
    // système : 3 inconnues (image) + lambda ; M' + lambda n = M, <n, M + M'> = 2d
    const [, e, d] = grab(q.statement, /équation \$(.*?) = (-?\d+)\$/), n = coefs(e, ['x', 'y', 'z']), M = ints(grab(q.statement, /point \$M(\([^)]*\))/)[1]);
    const rows = [0, 1, 2].map((i) => [...eye(3)[i], n[i]]).concat([[...n, 0]]);
    return tuple(q, solve(rows, [...M, 2 * Number(d) - n.reduce((s, x, i) => s + x * M[i], 0)]).slice(0, 3));
  },
  'agreg-04 | Vecteur d\'une symétrie glissée'(q) {
    // on itère f deux fois à partir d'un point quelconque
    const [, al, be] = grab(q.statement, /mapsto (.*?)\\bar z([^$]*)\$/);
    const a = al === '' ? [1, 0] : al === '-' ? [-1, 0] : affixe(al), b = affixe(be);
    const f = (z) => { const w = cm(a, [z[0], -z[1]]); return [w[0] + b[0], w[1] + b[1]]; };
    const z = [3, -7], w = f(f(z));
    return tuple(q, [new Q(w[0] - z[0], 2), new Q(w[1] - z[1], 2)]);
  },
  'agreg-04 | Centre d\'une composée de rotations'(q) {
    const s = q.statement, A = ints(grab(s, /centre \$A(\([^)]*\))/)[1]), B = ints(grab(s, /centre \$B(\([^)]*\))/)[1]);
    const ang = [...s.matchAll(/d'angle \$([^$]*)\$/g)].map((m) => (m[1] === '\\pi' ? [-1, 0] : m[1][0] === '-' ? [0, -1] : [0, 1]));
    const rot = (w, c) => (z) => { const u = cm(w, [z[0] - c[0], z[1] - c[1]]); return [u[0] + c[0], u[1] + c[1]]; };
    const f = (z) => rot(ang[1], B)(rot(ang[0], A)(z)), o = f([0, 0]), x = f([1, 0]), y = f([0, 1]);
    return tuple(q, solve([[1 - x[0] + o[0], o[0] - y[0]], [o[1] - x[1], 1 - y[1] + o[1]]], o));
  },
  'agreg-04 | Coloriages d\'un solide à rotation près'(q) {
    const [, nom, k] = grab(q.statement, /colorie (.*?) avec \$(\d+)\$/);
    return solid(nom, Number(k));
  }
};
