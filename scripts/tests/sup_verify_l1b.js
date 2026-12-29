'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL1b.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils communs : sup_tools.js.
 */
const { grab, matrices, ordre, multi, produit, rang, det } = require('./sup_tools');
const { tex, versFraction, premiereFausse, proche, label, deci, pointsDe } = require('./sup_verify_l1').outils;

const V = {};

// ===================================================================== L1-LOG
/** Applications de {0, …, n - 1} dans {0, …, m - 1} */
const applis = (n, m) => { let L = [[]]; for (let i = 0; i < n; i++) L = L.flatMap((f) => Array.from({ length: m }, (_, j) => f.concat(j))); return L; };
const parties = (n) => Array.from({ length: 2 ** n }, (_, b) => [...Array(n).keys()].filter((i) => (b >> i) & 1));
/** Affirmation sur les images, testée sur toutes les applications d'un ensemble à 3 éléments dans un ensemble à 2 ou 3 éléments */
const imagesVraies = (t) => {
  const eg = (X, Y) => X.length === Y.length && X.every((x) => Y.includes(x)), inc = (X, Y) => X.every((x) => Y.includes(x)), inter = (X, Y) => X.filter((x) => Y.includes(x)), un = (X, Y) => [...new Set([...X, ...Y])];
  const T = [[/^\$f\(A \\cup B\) = /, (f, i, p, A, B) => eg(i(un(A, B)), un(i(A), i(B)))], [/^\$f\^\{-1\}\(C \\cap D\)/, (f, i, p, A, B, C, D) => eg(p(inter(C, D)), inter(p(C), p(D)))], [/^\$A \\subset/, (f, i, p, A) => inc(A, p(i(A)))], [/^\$f\(A \\cap B\) \\subset/, (f, i, p, A, B) => inc(i(inter(A, B)), inter(i(A), i(B)))],
    [/^\$f\(f\^\{-1\}\(C\)\) \\subset/, (f, i, p, A, B, C) => inc(i(p(C)), C)], [/^\$f\^\{-1\}\(F/, (f, i, p, A, B, C, D, E, F) => eg(p(F.filter((y) => !C.includes(y))), E.filter((x) => !p(C).includes(x)))], [/^\$f\(A \\cap B\) = /, (f, i, p, A, B) => eg(i(inter(A, B)), inter(i(A), i(B)))], [/^\$f\^\{-1\}\(f\(A\)\) = /, (f, i, p, A) => eg(p(i(A)), A)],
    [/^\$f\(f\^\{-1\}\(C\)\) = /, (f, i, p, A, B, C) => eg(i(p(C)), C)], [/^\$f\(E/, (f, i, p, A, B, C, D, E, F) => eg(i(E.filter((x) => !A.includes(x))), F.filter((y) => !i(A).includes(y)))], [/^si/, (f, i, p, A, B) => !inc(i(A), i(B)) || inc(A, B)]].filter(([re]) => re.test(t));
  if (T.length !== 1) throw new Error(`affirmation reconnue ${T.length} fois : ${t}`);
  for (const m of [2, 3]) for (const f of applis(3, m)) {
    const E = [0, 1, 2], F = [...Array(m).keys()], im = (X) => [...new Set(X.map((x) => f[x]))], pre = (Y) => E.filter((x) => Y.includes(f[x]));
    for (const A of parties(3)) for (const B of parties(3)) for (const C of parties(m)) for (const D of parties(m)) if (!T[0][1](f, im, pre, A, B, C, D, E, F)) return false;
  }
  return true;
};
const memoImages = {};
Object.assign(V, {
  'L1-LOG | Lire le diagramme d\'une application': (q) => {
    const f = {}; for (const m of label(q).matchAll(/(\d) a pour image ([a-d])/g)) f[m[1]] = m[2];
    const s = q.statement, E = Object.keys(f), im = (X) => [...new Set(X.map((x) => f[x]))], pre = (Y) => E.filter((x) => Y.includes(f[x])), liste = (re) => grab(s, re)[1].split(', ');
    if (/image réciproque \$/.test(s)) return pre(liste(/f\^\{-1\}\(\\\{(.*?)\\\}\)/)).length;
    if (/image directe/.test(s)) return im(liste(/\$f\(\\\{(.*?)\\\}\)/)).length;
    if (/aucun antécédent/.test(s)) return 4 - im(E).length;
    return pre(im(liste(/A = \\\{(.*?)\\\}/))).length;
  },
  'L1-LOG | Somme d\'expressions affines': (q) => { const m = grab(q.statement, /sum_\{k=(\d)\}\^\{(\d+)\} \((.*?)\)\$/); let s = 0; for (let k = +m[1]; k <= +m[2]; k++) s += tex(m[3], { k }); return s; },
  'L1-LOG | Implications entre conditions sur un réel': (q) => multi(q, (t) => { // toutes les valeurs de x de -12 à 12, au dixième
    const C = (u) => { const m = u.match(/^(x(?:\^2)?) (>|<|=|\\neq) (-?\d+)$/); if (!m) throw new Error('condition ' + u); return (x) => { const v = m[1] === 'x' ? x : x * x, d = Math.round((v - m[3]) * 1e6); return m[2] === '>' ? d > 0 : m[2] === '<' ? d < 0 : m[2] === '=' ? d === 0 : d !== 0; }; };
    const M = [...t.matchAll(/\$(.*?)\$/g)].map((m) => C(m[1])), X = Array.from({ length: 241 }, (_, i) => (i - 120) / 10), imp = (P, Q) => X.every((x) => !P(x) || Q(x));
    if (/équivaut/.test(t)) return imp(M[0], M[1]) && imp(M[1], M[0]);
    return /nécessaire/.test(t) ? imp(M[1], M[0]) : imp(M[0], M[1]);
  }),
  'L1-LOG | Somme télescopique à calculer': (q) => { const m = grab(q.statement, /\^\{(\d+)\} (.*?)\$/); let s = 0; for (let k = 1; k <= +m[1]; k++) s += tex(m[2], { k }); return versFraction(s, 1e-9); },
  'L1-LOG | Coefficient dans un binôme développé': (q) => { const m = grab(q.statement, /développe \$\((.*?)\)\^\{(\d)\}\$[\s\S]*x\^\{(\d)\}/), b = tex(m[1], { x: 0 }), a = tex(m[1], { x: 1 }) - b; let P = [1]; for (let i = 0; i < +m[2]; i++) { const R = Array(P.length + 1).fill(0); P.forEach((c, j) => { R[j] += b * c; R[j + 1] += a * c; }); P = R; } return P[+m[3]]; },
  'L1-LOG | Propriétés d\'une relation lue sur un graphe': (q) => {
    const L = label(q), R = new Set([...L.matchAll(/(\d) vers (\d)/g)].map((m) => m[1] + m[2])), E = ['1', '2', '3', '4']; (grab(L, /Boucles : (.*?)\./)[1].match(/\d/g) || []).forEach((i) => R.add(i + i));
    const T = (...a) => R.has(a.join('')), tout = (n, p) => { const N = 4 ** n; for (let k = 0; k < N; k++) { const a = Array.from({ length: n }, (_, i) => E[Math.floor(k / 4 ** i) % 4]); if (!p(...a)) return false; } return true; };
    return multi(q, [[/réflexive/, tout(1, (x) => T(x, x))], [/est symétrique/, tout(2, (x, y) => !T(x, y) || T(y, x))], [/antisymétrique/, tout(2, (x, y) => !(T(x, y) && T(y, x)) || x === y)], [/transitive/, tout(3, (x, y, z) => !(T(x, y) && T(y, z)) || T(x, z))]]);
  },
  'L1-LOG | Images et opérations : juger des affirmations': (q) => multi(q, (t) => { if (!(t in memoImages)) memoImages[t] = imagesVraies(t); return memoImages[t]; }),
  'L1-LOG | Compter une réunion de trois ensembles': (q) => { const m = grab(q.statement, /à \$(\d+)\$ sont divisibles par \$(\d)\$, par \$(\d)\$ ou par \$(\d)\$/); let c = 0; for (let n = 1; n <= +m[1]; n++) if (!(n % m[2]) || !(n % m[3]) || !(n % m[4])) c++; return c; },
  'L1-LOG | Trouver l\'erreur : raisonnement et ensembles': (q) => premiereFausse(q, [
    [/symétrique et transitive/, () => { const R = []; return [R.some(([x]) => x === 1), true, true]; }], // relation vide sur {1}
    [/f\(A\) \\cap f\(B\) \\subset f\(A \\cap B\)/, () => { const f = (x) => x * x, A = [-1], B = [1], y = f(A[0]); return [B.map(f).includes(y), true, B.includes(A[0]), true]; }],
    [/par récurrence forte/, (s) => { const p = +grab(s, /\$(\d)\^n = 1/)[1]; return [p ** 0 === 1, true, [0].every((n) => n - 1 >= 0), true]; }],
    [/On veut résoudre/, (s) => { const c = +grab(s, /sqrt\{x \+ (\d+)\}/)[1], R = grab(s, /Donc \$x = (\d+)\$ ou \$x = (-\d+)\$/).slice(1).map(Number); return [true, true, R.every((x) => x * x - x - c === 0), R.every((x) => Math.abs(Math.sqrt(x + c) - x) < 1e-9)]; }],
    [/On veut nier/, (s) => [/commence par « il existe \$\\varepsilon > 0/.test(s), /devient « pour tout \$N/.test(s), /devient « il existe \$n \\ge N/.test(s), true]]
  ]),
  'L1-LOG | Ordonner une preuve : injectivité et intersection': (q) => ordre(q, [/^Soit/, /^Comme/, /^De/, /^Cet/, /^Ainsi/]),
  'L1-LOG | Ordonner une preuve : diviseur premier par récurrence forte': (q) => ordre(q, [/^Le nombre/, /^Soit/, /^On étudie/, /^Sinon/, /^On applique/, /^Ce nombre/]),
  'L1-LOG | Ordonner une preuve : classes égales ou disjointes': (q) => ordre(q, [/^Soit \$z/, /^Par symétrie/, /^Soit alors/, /^On a donc/, /^En échangeant/]),
  'L1-LOG | Ordonner une preuve : réciproque d\'une composée': (q) => ordre(q, [/^Soit/, /^Comme \$g/, /^Comme \$f/, /^L'équation/, /^L'expression/]),
  'L1-LOG | Analyse-synthèse : équation avec f(x) et f(c - x)': (q) => { // essai de tous les couples d'entiers
    const m = grab(q.statement, /\$f\(x\) ([-+]) (\d)f\((\d) - x\) = (.*?)\$/), k = (m[1] === '-' ? -1 : 1) * m[2], S = [];
    for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) { const f = (x) => a * x + b; if ([0, 1, 2.5].every((x) => Math.abs(f(x) + k * f(m[3] - x) - tex(m[4], { x })) < 1e-9)) S.push(`(${a} ; ${b})`); }
    if (S.length !== 1) throw new Error('solutions ' + S.join()); return S[0];
  },
  'L1-LOG | Récurrence avec plusieurs cas de départ': (q) => { const m = grab(q.statement, /timbres à \$(\d+)\$ et à \$(\d+)\$/), ok = (n) => { for (let x = 0; x * m[1] <= n; x++) for (let y = 0; x * m[1] + y * m[2] <= n; y++) if (x * m[1] + y * m[2] === n) return true; return false; }; let N = 200; while (N > 0 && ok(N - 1)) N--; return N; },
  'L1-LOG | Itérer une bijection jusqu\'à l\'identité': (q) => { const f = grab(q.statement, /f\(x\) & (.*?) \\end/)[1].split(' & ').map(Number); let g = f.slice(), k = 1; while (g.some((x, i) => x !== i + 1)) { g = g.map((x) => f[x - 1]); k++; } return k; },
  'L1-LOG | Compter des surjections sur trois éléments': (q) => { const n = +grab(q.statement, /\$(\d)\$/)[1]; return applis(n, 3).filter((f) => new Set(f).size === 3).length; }
});

// ===================================================================== L1-CMP
/** Calcul complexe : couples [partie réelle, partie imaginaire] */
const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cLu = (s) => { const f = (i) => tex(s, { i }), b = f(0); return [b, f(1) - b]; }; // « 3 - 2i » : lecture comme une expression affine en i
const polyLu = (s) => { const f = (X) => tex(s, { X }), P = []; for (let d = 0; d <= 3; d++) { let v = 0; const w = [[1, 0, 0, 0], [-11 / 6, 3, -3 / 2, 1 / 3], [1, -5 / 2, 2, -1 / 2], [-1 / 6, 1 / 2, -1 / 2, 1 / 6]][d]; for (let x = 0; x < 4; x++) v += w[x] * f(x); P.push(Math.round(v * 1e6) / 1e6); } return P; }; // degré ≤ 3, par les valeurs en 0, 1, 2, 3
const cEval = (P, z) => P.reduceRight((s, c) => { const t = cMul(s, z); return [t[0] + c, t[1]]; }, [0, 0]);
Object.assign(V, {
  'L1-CMP | Quotient de deux nombres complexes': (q) => { // on cherche x et y dans (x + iy)(c + id) = a + ib
    const m = grab(q.statement, /\\dfrac\{(.*?)\}\{(.*?)\} = /), [a, b] = cLu(m[1]), [c, d] = cLu(m[2]), D = det([[c, -d], [d, c]]);
    return `(${versFraction(det([[a, -d], [b, c]]) / D)} ; ${versFraction(det([[c, a], [d, b]]) / D)})`;
  },
  'L1-CMP | Module et argument': (q) => { const [a, b] = cLu(grab(q.statement, /z = (.*?)\$ sous/)[1]); return `(${Math.round(Math.hypot(a, b) * 1e6) / 1e6} ; ${versFraction(Math.atan2(b, a) / Math.PI)})`; },
  'L1-CMP | Transformer un point du plan complexe': (q) => {
    const L = grab(label(q), /abscisse (\S+) et pour ordonnée (\S+?)\./), z = [deci(L[1]), deci(L[2])], c = [z[0], -z[1]], t = grab(q.statement, /d'affixe \$([^$]*)\$ \?/)[1];
    const w = { iz: cMul([0, 1], z), '\\overline{z}': c, '-iz': cMul([0, -1], z), '-\\overline{z}': cMul([-1, 0], c), 'i\\overline{z}': cMul([0, 1], c), '(1 + i)z': cMul([1, 1], z) }[t];
    return `(${w[0] + 0} ; ${w[1] + 0})`;
  },
  'L1-CMP | Inverse modulo n': (q) => { const m = grab(q.statement, /\$(\d+)x \\equiv 1 \\pmod\{(\d+)\}/); for (let x = 1; x < m[2]; x++) if ((m[1] * x - 1) % m[2] === 0) return x; },
  'L1-CMP | Équation ax + by = c en entiers': (q) => { const m = grab(q.statement, /\$(\d+)x \+ (\d+)y = (\d+)\$/).slice(1).map(Number); for (let x = 0; x < m[1]; x++) for (let y = -60; y <= 60; y++) if (m[0] * x + m[1] * y === m[2]) return `(${x} ; ${y})`; },
  'L1-CMP | Somme et produit des racines': (q) => { // racines calculées par la méthode de Durand-Kerner
    const P = polyLu(grab(q.statement, /P = (.*?)\$/)[1]), a = P[3], M = P.map((c) => c / a); let R = [[1, 0], [0.4, 0.9], [-0.65, 0.72]];
    const div = (u, v) => { const n = v[0] ** 2 + v[1] ** 2; return [(u[0] * v[0] + u[1] * v[1]) / n, (u[1] * v[0] - u[0] * v[1]) / n]; };
    for (let k = 0; k < 3000; k++) R = R.map((z, i) => { let d = [1, 0]; R.forEach((w, j) => { if (j !== i) d = cMul(d, [z[0] - w[0], z[1] - w[1]]); }); const c = div(cEval(M, z), d); return [z[0] - c[0], z[1] - c[1]]; });
    const s = /\^2/.test(q.statement.split('calculer')[1]) ? R.reduce((t, z) => t + cMul(z, z)[0], 0) : R.reduce((t, z) => t + div([1, 0], z)[0], 0); return versFraction(s, 1e-5, 12);
  },
  'L1-CMP | Éléments simples avec deux pôles simples': (q) => { // système obtenu en donnant deux valeurs à X
    const m = grab(q.statement, /On écrit \$\\dfrac\{(.*?)\}\{(.*?)\} = \\dfrac\{a\}\{(.*?)\} \+ \\dfrac\{b\}\{(.*?)\}\$/), L = [7.3, -8.1].map((X) => ({ s: tex(m[1], { X }) / tex(m[2], { X }), u: 1 / tex(m[3], { X }), v: 1 / tex(m[4], { X }) })), D = det([[L[0].u, L[0].v], [L[1].u, L[1].v]]);
    return `(${Math.round(det([[L[0].s, L[0].v], [L[1].s, L[1].v]]) / D * 1e5) / 1e5} ; ${Math.round(det([[L[0].u, L[0].s], [L[1].u, L[1].s]]) / D * 1e5) / 1e5})`;
  },
  'L1-CMP | Solution d\'une équation zⁿ = a': (q) => { // essai de tous les multiples de π/120
    const m = grab(q.statement, /z\^\{(\d)\} = (.*?)\$/), n = +m[1], w = cLu(m[2]), r = Math.hypot(...w) ** (1 / n), S = [];
    for (let k = 1; k < 240; k++) { const t = k * Math.PI / 120; if (Math.abs(r ** n * Math.cos(n * t) - w[0]) < 1e-6 && Math.abs(r ** n * Math.sin(n * t) - w[1]) < 1e-6) S.push(k); }
    if (S.length !== n) throw new Error(S.length + ' solutions'); return `(${Math.round(r)} ; ${versFraction(S[/plus grand/.test(q.statement) ? n - 1 : 0] / 120)})`;
  },
  'L1-CMP | Linéariser une puissance': (q) => { // coefficients par deux valeurs de x
    const m = grab(q.statement, /réel \$x\$, \$(.*?) = a(\\(?:cos|sin)(?:\(\dx\)| x)) \+ b(\\(?:cos|sin)(?:\(\dx\)| x))(.*?)\$/), L = [0.37, 1.1].map((x) => ({ s: tex(m[1], { x }) - (m[4] ? tex(m[4].replace(/^ \+ /, ''), { x }) : 0), u: tex(m[2], { x }), v: tex(m[3], { x }) })), D = det([[L[0].u, L[0].v], [L[1].u, L[1].v]]);
    return `(${versFraction(det([[L[0].s, L[0].v], [L[1].s, L[1].v]]) / D)} ; ${versFraction(det([[L[0].u, L[0].s], [L[1].u, L[1].s]]) / D)})`;
  },
  'L1-CMP | Reste de la division de Xⁿ': (q) => { // X^(k+1) = X × X^k, en remplaçant X² à chaque étape
    const m = grab(q.statement, /de \$X\^\{(\d+)\}\$ par \$(.*?)\$/), D = polyLu(m[2]); let a = 0, b = 1; for (let k = 0; k < +m[1]; k++) [a, b] = [b - a * D[1], -a * D[0]]; return `(${a + 0} ; ${b + 0})`;
  },
  'L1-CMP | Relation de Bézout entre deux polynômes': (q) => { // système linéaire de trois équations
    const m = grab(q.statement, /A = (.*?)\$ et \$B = (.*?)\$/), A = polyLu(m[1]), B = polyLu(m[2]), M = [[A[1], 0, B[2]], [A[0], A[1], B[1]], [0, A[0], B[0]]], y = [0, 0, 1], D = det(M), x = [0, 1].map((j) => det(M.map((l, i) => l.map((c, k) => (k === j ? y[i] : c)))) / D);
    return `(${versFraction(x[0])} ; ${versFraction(x[1])})`;
  },
  'L1-CMP | Complexes et polynômes : juger des affirmations': (q) => multi(q, [
    [/2 \+ i\$, alors/, true], [/^Tout polynôme/, true], [/au plus \$n\$ racines/, true], [/si et seulement si \$P\(a\)/, true], [/= z\\overline/, true], [/X\^4 \+ 1/, true],
    [/sans racine réelle/, false], [/\|z\|\^2 = z\^2/, false], [/pour racine \$i\$/, false], [/^Si \$P'\(a\)/, false], [/\|z \+ z'\|/, false], [/^\$\\deg/, false], [/divise \$bc\$/, false]
  ]),
  'L1-CMP | Trouver l\'erreur : complexes et polynômes': (q) => premiereFausse(q, [
    [/un argument de/, (s) => { const z = cLu(grab(s, /z = (.*?)\$/)[1]); return [proche(Math.hypot(...z), tex(grab(s, /= ([^=]*?\\sqrt\{2\})\$/)[1])), proche(z[1] / z[0], 1), proche(Math.atan2(z[1], z[0]), Math.PI / 4)]; }],
    [/On veut résoudre \$z\^3/, (s) => { const a = Math.round((+grab(s, /z\^3 = (\d+)/)[1]) ** (1 / 3)), w = [a * Math.cos(2 * Math.PI / 3), a * Math.sin(2 * Math.PI / 3)], t = cEval([a * a, a, 1], w); return [true, [0, 1, 2].every((z) => proche((z - a) * (z * z + a * z + a * a), z ** 3 - a ** 3)), Math.hypot(...t) > 1e-6, false]; }],
    [/dans \\mathbb\{C\}\[X\]|P \\in \\mathbb\{C\}/, () => { const P = (z) => cMul(cMul([z[0] - 1, z[1]], [z[0] - 1, z[1]]), [z[0], z[1] - 2]); return [true, Math.hypot(...P([0, -2])) < 1e-9, false]; }],
    [/en remarquant que/, (s) => { const m = grab(s, /\$(\d+)x \\equiv (\d+) \\pmod\{(\d+)\}\$ dans/).slice(1).map(Number), b = +grab(s, /\\times (\d+) \\equiv/)[1], ok = (x) => (m[0] * x - m[1]) % m[2] === 0, X = [...Array(60).keys()]; return [ok(b), X.every((x) => ok(x) === ((x - b) % m[2] === 0)), false]; }]
  ]),
  'L1-CMP | Ordonner une preuve : racines conjuguées': (q) => ordre(q, [/^Comme/, /^On prend/, /^Le conjugué/, /^Dans cette égalité/, /^L'égalité/]),
  'L1-CMP | Ordonner une preuve : racine et facteur X - a': (q) => ordre(q, [/^On écrit/, /^La condition/, /^On remplace/, /^Ainsi/, /^Le reste/]),
  'L1-CMP | Ordonner une preuve : somme des racines de l\'unité': (q) => ordre(q, [/^Comme/, /^On peut/, /^On calcule/, /^Le numérateur/]),
  'L1-CMP | Ordonner une preuve : théorème de Gauss': (q) => ordre(q, [/^D'après/, /^On multiplie/, /^Dans cette/, /^\$a\$ divise donc/]),
  'L1-CMP | Polynôme passant par trois points': (q) => { // formule de Lagrange, évaluée en 0, 1 et 2, puis comparaison avec la réponse
    const P = [...q.statement.matchAll(/P\((-?\d)\) = (-?\d+)/g)].map((m) => [+m[1], +m[2]]), f = (x) => P.reduce((s, [a, y], i) => s + y * P.reduce((p, [b], j) => (j === i ? p : p * (x - b) / (a - b)), 1), 0);
    const c = Math.round((f(2) - 2 * f(1) + f(0)) / 2 * 1e6) / 1e6, b = Math.round((f(1) - f(0) - c) * 1e6) / 1e6, a = Math.round(f(0) * 1e6) / 1e6;
    for (const x of [-2, 0.5, 4]) if (!proche(tex(q.answer, { x }), a + b * x + c * x * x, 1e-6)) return `${c}x^2 + ${b}x + ${a}`;
    return q.answer;
  },
  'L1-CMP | Paramètre et racine double': (q) => { // le discriminant de X³ + pX + m est -4p³ - 27m²
    const p = -grab(q.statement, /X\^3 - (\d+)X/)[1], S = []; for (let m = -400; m <= 400; m++) if (-4 * p ** 3 - 27 * m * m === 0) S.push(m); return /positive/.test(q.statement) ? Math.max(...S) : Math.min(...S);
  },
  'L1-CMP | Produit sur les racines de l\'unité': (q) => { const m = grab(q.statement, /prod_\{k=(\d)\}\^\{(\d)\} \\left\((-?\d) - /), n = +m[2] + 1; let p = [1, 0]; for (let k = +m[1]; k < n; k++) p = cMul(p, [m[3] - Math.cos(2 * Math.PI * k / n), -Math.sin(2 * Math.PI * k / n)]); if (Math.abs(p[1]) > 1e-4) throw new Error('non réel'); return Math.round(p[0]); },
  'L1-CMP | Système de congruences': (q) => { const C = [...q.statement.matchAll(/x \\equiv (\d+) \\pmod\{(\d+)\}/g)].map((m) => [+m[1], +m[2]]); for (let x = 0; ; x++) if (C.every(([a, n]) => (x - a) % n === 0)) return x; }
});

// ===================================================================== L1-MAT
const mPlus = (A, B, k = 1) => A.map((l, i) => l.map((x, j) => x + k * B[i][j]));
const mTr = (A) => A[0].map((_, j) => A.map((l) => l[j]));
const mEg = (A, B) => A.every((l, i) => l.every((x, j) => Math.abs(x - B[i][j]) < 1e-9));
const mId = (n, k = 1) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? k : 0)));
const mInv = (A) => { const D = det(A), n = A.length; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (n === 1 ? 1 : ((i + j) % 2 ? -1 : 1) * det(A.filter((_, k) => k !== j).map((l) => l.filter((_, k) => k !== i)))) / D)); };
const M2 = applis(4, 3).map((f) => [[f[0] - 1, f[1] - 1], [f[2] - 1, f[3] - 1]]); // les 81 matrices 2 × 2 à coefficients -1, 0 ou 1
/** Équations d'un système : [[coefficients], second membre], en remplaçant chaque inconnue par 0 ou 1 */
const systeme = (s, vars) => grab(s, /\\begin\{cases\} (.*?) \\end\{cases\}/)[1].split(' \\\\ ').map((e) => { const [g, d] = e.split(' = '), z = Object.fromEntries(vars.map((v) => [v, 0])); return [vars.map((v) => tex(g, { ...z, [v]: 1 })), d]; });
const tr2 = (A) => A[0][0] + A[1][1];
const reglesMat = (t) => {
  const T = [[/^\$\(AB\)\^\\top/, (A, B) => mEg(mTr(produit(A, B)), produit(mTr(B), mTr(A)))], [/tr\}\(AB\) = \\text\{tr\}\(BA\)/, (A, B) => tr2(produit(A, B)) === tr2(produit(B, A))], [/^\$\\det\(AB\)/, (A, B) => det(produit(A, B)) === det(produit(B, A))],
    [/^Si \$A\$ est inversible et/, (A, B) => !det(A) || M2.slice(0, 40).every((C) => !mEg(produit(A, B), produit(A, C)) || mEg(B, C))], [/^\$AA\^\\top/, (A) => { const S = produit(A, mTr(A)); return mEg(S, mTr(S)); }], [/^Si \$AB = I_2/, (A, B) => !mEg(produit(A, B), mId(2)) || mEg(produit(B, A), mId(2))], [/^Si \$A\^2 = 0/, (A) => !mEg(produit(A, A), [[0, 0], [0, 0]]) || det(mPlus(mId(2), A, -1)) !== 0],
    [/^\$\(A \+ B\)\^2/, (A, B) => { const S = mPlus(A, B); return mEg(produit(S, S), mPlus(mPlus(produit(A, A), produit(A, B), 2), produit(B, B))); }], [/^Si \$AB = 0/, (A, B) => !mEg(produit(A, B), [[0, 0], [0, 0]]) || !A.flat().some(Boolean) || !B.flat().some(Boolean)], [/^\$\\det\(A \+ B\)/, (A, B) => det(mPlus(A, B)) === det(A) + det(B)], [/tr\}\(A\)\\text\{tr\}/, (A, B) => tr2(produit(A, B)) === tr2(A) * tr2(B)],
    [/^\$\(AB\)\^\{-1\}/, (A, B) => !det(A) || !det(B) || mEg(mInv(produit(A, B)), produit(mInv(A), mInv(B)))], [/sont symétriques/, (A, B) => !mEg(A, mTr(A)) || !mEg(B, mTr(B)) || mEg(produit(A, B), mTr(produit(A, B)))], [/^Si \$A\$ et \$B\$ sont inversibles/, (A, B) => !det(A) || !det(B) || det(mPlus(A, B)) !== 0]].filter(([re]) => re.test(t));
  if (T.length !== 1) throw new Error(`règle reconnue ${T.length} fois : ${t}`);
  return M2.every((A) => M2.every((B) => T[0][1](A, B)));
};
const memoMat = {};
Object.assign(V, {
  'L1-MAT | Déterminant et opérations': (q) => { // calcul complet avec des matrices qui ont ces déterminants
    const m = grab(q.statement, /taille \$(\d)\$, avec \$\\det\(A\) = (-?\d)\$ et \$\\det\(B\) = (-?\d)\$[\s\S]*Calculer \$\\det\((.*?)\)\$\./), n = +m[1], A = mId(n), B = mId(n); A[0][0] = +m[2]; A[0][1] = 3; B[1][1] = +m[3]; B[1][0] = 2;
    const e = m[4].match(/^(-?\d|-)?(.*)$/), k = e[1] === '-' ? -1 : e[1] ? +e[1] : 1, X = { A, AB: produit(A, B), 'A^2B^{-1}': produit(produit(A, A), mInv(B)), 'A^{-1}': mInv(A), 'A^\\top B': produit(mTr(A), B), 'B^{-1}AB': produit(produit(mInv(B), A), B) }[e[2]];
    return versFraction(det(X.map((l) => l.map((x) => k * x))));
  },
  'L1-MAT | Un seul coefficient d\'un produit': (q) => { const [A, B] = matrices(q.statement), m = grab(q.statement, /ligne \$(\d)\$, colonne \$(\d)\$/); return produit(A, B)[m[1] - 1][m[2] - 1]; },
  'L1-MAT | Partie symétrique et partie antisymétrique': (q) => { // s + n = m_ij et s - n = m_ji
    const M = matrices(q.statement)[0], m = grab(q.statement, /ligne \$(\d)\$ et de la colonne \$(\d)\$/), a = M[m[1] - 1][m[2] - 1], b = M[m[2] - 1][m[1] - 1], S = []; for (let k = -40; k <= 40; k++) for (let l = -40; l <= 40; l++) if ((k + l) / 2 === a && (k - l) / 2 === b) S.push(`(${versFraction(k / 2)} ; ${versFraction(l / 2)})`); return S[0];
  },
  'L1-MAT | Lire un déterminant sur un parallélogramme': (q) => { // aire signée par la formule des lacets
    const [u, v] = pointsDe(label(q).replace(/−/g, '-')), P = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v]; let s = 0; P.forEach((p, i) => { const n = P[(i + 1) % 4]; s += p[0] * n[1] - n[0] * p[1]; }); return s / 2;
  },
  'L1-MAT | Système à une inconnue libre': (q) => { // résolution par Cramer pour z = 0 et z = 1
    const S = systeme(q.statement, ['x', 'y', 'z']), x = (z) => { const c = S.map(([l, d]) => +d - l[2] * z); return det([[c[0], S[0][0][1]], [c[1], S[1][0][1]]]) / det(S.map(([l]) => l.slice(0, 2))); }; return `(${versFraction(x(0))} ; ${versFraction(x(1) - x(0))})`;
  },
  'L1-MAT | Équation matricielle': (q) => { const [A, B] = matrices(q.statement), g = /AX/.test(q.statement), S = []; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) { const ok = g ? A.every((l, i) => l[0] * x + l[1] * y === B[i][0]) : [0, 1].every((j) => x * A[0][j] + y * A[1][j] === B[0][j]); if (ok) S.push(`(${x} ; ${y})`); } return S[0]; },
  'L1-MAT | Condition pour qu\'un système ait des solutions': (q) => { // rang de la matrice augmentée
    const S = systeme(q.statement, ['x', 'y', 'z']), A = S.map(([l]) => l), r0 = rang(A), R = []; for (let m = -60; m <= 60; m++) if (rang(S.map(([l, d]) => l.concat(d === 'm' ? m : +d))) === r0) R.push(m); if (R.length !== 1) throw new Error('valeurs ' + R); return R[0];
  },
  'L1-MAT | Discuter un système selon un paramètre': (q) => { // rangs pour chaque entier m
    const s = grab(q.statement, /\\begin\{cases\} (.*?) \\end\{cases\}/)[1].split(' \\\\ ').map((e) => e.split(' = ')); let no = null, inf = null;
    for (let m = -8; m <= 8; m++) { const A = s.map(([g]) => [tex(g, { m, x: 1, y: 0 }), tex(g, { m, x: 0, y: 1 })]), ra = rang(A); if (ra === 2) continue; if (rang(A.map((l, i) => l.concat(+s[i][1]))) === ra) inf = m; else no = m; } return `(${no} ; ${inf})`;
  },
  'L1-MAT | Puissance par une relation du second degré': (q) => { const A = matrices(q.statement)[0], n = +grab(q.statement, /écrire \$A\^(\d)/)[1]; let P = A; for (let k = 1; k < n; k++) P = produit(P, A); const [i, j] = A[0][1] ? [0, 1] : [1, 0], a = P[i][j] / A[i][j], b = P[0][0] - a * A[0][0]; if (!mEg(P, mPlus(A.map((l) => l.map((x) => a * x)), mId(2, b)))) throw new Error('forme aA + bI fausse'); return `(${a} ; ${b})`; },
  'L1-MAT | Inverse avec une matrice nilpotente': (q) => { const N = matrices(q.statement)[0], e = /I_3 - N\$/.test(q.statement) ? -1 : 1; return Math.round(mInv(mPlus(mId(3), N, e))[0][2]); },
  'L1-MAT | Valeurs qui rendent une matrice non inversible': (q) => { const s = grab(q.statement, /\\begin\{pmatrix\} (.*?) \\end/)[1].split(' \\\\ ').map((l) => l.split(' & ')), R = []; for (let m = -20; m <= 20; m++) if (det(s.map((l) => l.map((x) => (x === 'm' ? m : +x)))) === 0) R.push(m); return `(${R.join(' ; ')})`; },
  'L1-MAT | Calcul matriciel : juger des affirmations': (q) => multi(q, (t) => { if (!(t in memoMat)) memoMat[t] = reglesMat(t); return memoMat[t]; }),
  'L1-MAT | Trouver l\'erreur : matrices et systèmes': (q) => premiereFausse(q, [
    [/toutes les matrices \$A\$/, (s) => { const a = Math.sqrt(+grab(s, /A\^2 = (\d+)I_2/)[1]), A = [[a, 0], [0, -a]], U = mPlus(A, mId(2), -a), W = mPlus(A, mId(2), a); return [mEg(produit(A, A), mId(2, a * a)), mEg(produit(U, W), [[0, 0], [0, 0]]), !U.flat().some(Boolean) || !W.flat().some(Boolean), false]; }],
    [/On veut calculer \$\\det/, (s) => { const m = grab(s, /taille \$(\d)\$, avec \$\\det\(A\) = (\d)\$\. On veut calculer \$\\det\((\d)A/), A = mId(+m[1]); A[0][0] = +m[2]; const I = mInv(A), v = tex(grab(s, /\\det\(A\^\{-1\}\) = (\\frac[^$]*|\d+)\$/)[1]); return [proche(det(A) * det(I), 1), proche(det(I), 1 / m[2]), proche(det(I.map((l) => l.map((x) => x * m[3]))), v)]; }],
    [/On résout le système/, () => [det([[2, 0], [2, 0]]) !== 0, true, true]],
    [/\(AB\)\^\{-1\}\$\./, (s) => { const [A, B, IA, IB, R] = matrices(s); return [mEg(produit(A, IA), mId(2)) && mEg(produit(B, IB), mId(2)), mEg(mInv(produit(A, B)), produit(IA, IB)), mEg(mInv(produit(A, B)), R)]; }]
  ]),
  'L1-MAT | Ordonner une preuve : unicité de l\'inverse': (q) => ordre(q, [/^On part/, /^On y/, /^Le produit/, /^Dans/]),
  'L1-MAT | Ordonner une preuve : structure des solutions': (q) => ordre(q, [/^Soit \$X/, /^On calcule/, /^Donc/, /^Réciproquement/, /^Pour cette/]),
  'L1-MAT | Ordonner une preuve : trace de AB et de BA': (q) => ordre(q, [/^Le coefficient/, /^En ajoutant/, /^On échange/, /^Dans ce/, /^La somme/]),
  'L1-MAT | Ordonner une preuve : I - N est inversible': (q) => ordre(q, [/^On pose/, /^On multiplie/, /^On soustrait/, /^Or/, /^Ce produit/])
});

// ===================================================================== L1-EV1
/** Vecteurs écrits en ligne : « (1, -2, 3) » */
const vecteurs = (s, n = 3) => [...s.matchAll(/\((-?\d+(?:, -?\d+)+)\)/g)].map((m) => m[1].split(', ').map(Number)).filter((v) => v.length === n);
/** Seul couple d'entiers (entre -N et N) qui vérifie un test */
const seulCouple = (N, ok) => { const S = []; for (let a = -N; a <= N; a++) for (let b = -N; b <= N; b++) if (ok(a, b)) S.push(`(${a} ; ${b})`); if (S.length !== 1) throw new Error('couples ' + S.slice(0, 5).join()); return S[0]; };
const eqPlan = (s) => (v) => tex(s, { x: v[0], y: v[1], z: v[2] });
/** Test d'un sous-espace : sommes et multiples de vecteurs pris dans une grille ; ens(v) dit si v est dans l'ensemble */
const stable = (ens, N = 3) => { const L = []; for (let x = -N; x <= N; x++) for (let y = -N; y <= N; y++) for (let z = -N; z <= N; z++) if (ens([x, y, z])) L.push([x, y, z]); return ens([0, 0, 0]) && L.every((u) => ens(u.map((t) => -2 * t)) && L.every((v) => ens(u.map((t, i) => t + v[i])))); };
Object.assign(V, {
  'L1-EV1 | Écrire un vecteur comme combinaison linéaire': (q) => { const [u, v, w] = vecteurs(q.statement); return seulCouple(8, (a, b) => u.every((x, i) => a * x + b * v[i] === w[i])); },
  'L1-EV1 | Coordonnées dans une base, sur un quadrillage': (q) => { const [u, v, w] = pointsDe(label(q).replace(/−/g, '-')); return seulCouple(8, (a, b) => u.every((x, i) => a * x + b * v[i] === w[i])); },
  'L1-EV1 | Reconnaître les sous-espaces vectoriels': (q) => multi(q, [
    [/x - 2y \+ 3z = 0/, stable(([x, y, z]) => x - 2 * y + 3 * z === 0)], [/a \+ b, a, b/, stable(([x, y, z]) => x === y + z)], [/x = y = 2z/, stable(([x, y, z]) => x === y && y === 2 * z)], [/x\^2 \+ y\^2 = 0/, stable(([x, y]) => x * x + y * y === 0)],
    [/x \+ y \+ z = 1/, stable(([x, y, z]) => x + y + z === 1)], [/xy = 0/, stable(([x, y]) => x * y === 0)], [/x \\ge 0/, stable(([x]) => x >= 0)], [/x\^2 = y\^2/, stable(([x, y]) => x * x === y * y)],
    [/P\(1\) = 0/, stable(([a, b, c]) => a + b + c === 0)], [/exactement \$2/, stable(([, , c]) => c !== 0)], // coefficients d'un polynôme de degré au plus 2
    [/fonctions paires/, true], [/qui convergent/, true], [/fonctions croissantes/, stable(([a]) => a >= 0)], [/tendent vers \$1/, stable(([a]) => a === 1)] // fonctions affines de pente a ; suites de limite a
  ]),
  'L1-EV1 | Équation d\'un plan engendré par deux vecteurs': (q) => { const [u, v] = vecteurs(q.statement), c = +(grab(q.statement, /ax \+ by \+ (\d*)z = 0/)[1] || 1); return seulCouple(14, (a, b) => [u, v].every((w) => a * w[0] + b * w[1] + c * w[2] === 0)); },
  'L1-EV1 | Décomposer un vecteur sur F ⊕ G': (q) => { // f = x - k w, on parcourt les entiers k
    const f = eqPlan(grab(q.statement, /équation \$(.*?) = 0\$/)[1]), [w, x] = vecteurs(q.statement); for (let k = -9; k <= 9; k++) { const y = x.map((t, i) => t - k * w[i]); if (f(y) === 0) return `(${y[0]} ; ${y[1]})`; } throw new Error('rien');
  },
  'L1-EV1 | Coordonnées d\'un polynôme dans une autre base': (q) => { // division euclidienne par X - a, deux fois
    const m = grab(q.statement, /P = (.*?)\$ dans la base \$\\big\(1,\\ (.*?),/), f = (X) => tex(m[1], { X }), a = -tex(m[2], { X: 0 }), c = (f(1) + f(-1)) / 2 - f(0), b = (f(1) - f(-1)) / 2, q1 = [b + a * c, c]; return `(${f(0) + a * q1[0]} ; ${q1[0] + a * q1[1]})`;
  },
  'L1-EV1 | Compléter une famille libre en une base': (q) => { const [u, v] = vecteurs(q.statement); return multi(q, (t) => { const s = grab(t, /w = (.*?)\$/)[1].replace(/e_1/g, 'x').replace(/e_2/g, 'y').replace(/e_3/g, 'z'), w = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(([x, y, z]) => tex(s, { x, y, z })); return rang([u, v, w]) === 3; }); },
  'L1-EV1 | Dimensions possibles d\'une intersection': (q) => { // toutes les paires de parties de la base canonique
    const m = grab(q.statement, /\\mathbb\{R\}\^(\d)\$, avec \$\\dim F = (\d)\$ et \$\\dim G = (\d)/), P = parties(+m[1]), D = new Set(), F = [...Array(+m[2]).keys()]; for (const H of P) if (H.length === +m[3]) D.add(H.filter((x) => F.includes(x)).length); return `(${Math.min(...D)} ; ${Math.max(...D)})`;
  },
  'L1-EV1 | Droite d\'intersection de deux plans vectoriels': (q) => { const E = [...q.statement.matchAll(/équation \$(.*?) = 0\$/g)].map((m) => eqPlan(m[1])), c = +grab(q.statement, /forme \$\(a, b, (\d)\)/)[1]; return seulCouple(9, (a, b) => E.every((f) => f([a, b, c]) === 0)); },
  'L1-EV1 | Familles, sommes et dimension : juger des affirmations': (q) => multi(q, [
    [/^Une famille qui contient/, rang([[0, 0], [1, 2]]) < 2], [/^Toute sous-famille/, true], [/F \\subset G/, true], [/^L'intersection/, true], [/\\mathbb\{R\}\^4/, 3 + 3 - 4 >= 2], [/une famille libre de \$n\$/, true],
    [/^Trois vecteurs/, rang([[1, 0], [0, 1], [1, 1]]) === 3], [/^La réunion/, stable(([x, y]) => x === 0 || y === 0)], [/^Si \$\\dim F \+/, rang([[1, 0], [1, 0]]) === 2], [/un seul supplémentaire/, false], [/^Toute famille génératrice/, rang([[1, 0], [0, 1], [1, 1]]) === 3], [/^Si \$F \\cap G = F/, rang([[1, 0], [0, 1], [1, 1]]) === 3]
  ]),
  'L1-EV1 | Trouver l\'erreur : espaces vectoriels': (q) => premiereFausse(q, [
    [/\\mathcal\{F\}/, (s) => { const L = vecteurs(s); return [L.every((v) => v.some(Boolean)), rang(L) === 3, false]; }],
    [/équation \$z = 0/, (s) => { const w = vecteurs(s)[0]; return [true, true, rang([[1, 0, 0], [0, 1, 0], w]) === 3, false]; }],
    [/F \\cup G\$ est un sous-espace\./, () => { const e = ([x, y]) => x === 0 || y === 0; return [e([0, 0]), e([3, 0]) && e([0, 3]), e([1, 1]), e([1, 1])]; }],
    [/ forment une famille libre\./, () => [true, true, rang([[1, 1]]) === 2, true]],
    [/On étudie \$F = \\\{P/, (s) => { const m = grab(s, /_\{(\d)\}\[X\] \\mid P\((-?\d)\) = (-?\d)/), n = +m[1], ev = [Array.from({ length: n + 1 }, (_, i) => (+m[2]) ** i)]; return [+grab(s, /\[X\] = (\d+)/)[1] === n + 1, true, n + 1 - rang(ev) === +grab(s, /en \$-?\d\$ est un sous-espace de dimension \$(\d)/)[1], +m[3] === 0, +m[3] === 0]; }],
    [/et \$t = \(0, 0, 1\)/, (s) => { const [u, v, w, t] = vecteurs(s); return [rang([u, v, w, t]) < 4, true, rang([u, v, w, t]) === rang([u, v, w]), rang([u, v, w, t]) === rang([u, v, w])]; }]
  ]),
  'L1-EV1 | Ordonner une preuve : unicité de la décomposition': (q) => ordre(q, [/^On suppose/, /^On regroupe/, /^Le membre/, /^Par hypothèse/, /^Ainsi/]),
  'L1-EV1 | Ordonner une preuve : réunion de deux sous-espaces': (q) => ordre(q, [/^Par l'absurde/, /^Ces deux/, /^Cette somme/, /^Il reste/, /^Les deux cas/]),
  'L1-EV1 | Ordonner une preuve : polynômes de degrés différents': (q) => ordre(q, [/^On suppose/, /^Si/, /^Il reste/, /^Il ne reste/, /^Les trois/]),
  'L1-EV1 | Ordonner une preuve : ajouter un vecteur à une famille libre': (q) => ordre(q, [/^On suppose/, /^Si/, /^Cette écriture/, /^L'égalité/, /^Comme/]),
  'L1-EV1 | Coordonnées d\'une suite récurrente dans une base': (q) => { // comparaison des six premiers termes
    const s = q.statement, m = grab(s, /u_\{n\+2\} = (.*?)\$ pour/)[1].replace(/u_\{n\+1\}/g, 'x').replace(/u_n/g, 'y'), g = [...s.matchAll(/[vw]_n = (.*?)\$/g)].slice(0, 2).map((z) => (n) => tex(z[1], { n })), i = grab(s, /u_0 = (-?\d+)\$ et \$u_1 = (-?\d+)/), u = [+i[1], +i[2]]; for (let n = 0; n < 4; n++) u.push(tex(m, { x: u[n + 1], y: u[n] }));
    return seulCouple(8, (a, b) => u.every((x, n) => a * g[0](n) + b * g[1](n) === x));
  },
  'L1-EV1 | Polynômes ayant une racine double imposée': (q) => { const s = q.statement, b = grab(s, /\\big\((\(.*?\)\^2),\\ (X\(.*?\)\^2)\\big/), P = [...s.split('Le polynôme')[1].matchAll(/P\((-?\d)\) = (-?\d+)/g)]; return seulCouple(8, (x, y) => P.every((m) => x * tex(b[1], { X: +m[1] }) + y * tex(b[2], { X: +m[1] }) === +m[2])); }
});

// ===================================================================== L1-APP
/** Coordonnées (exactes) de w dans la base (u, v) du plan */
const coord2 = (u, v, w) => { const D = det([[u[0], v[0]], [u[1], v[1]]]); return [det([[w[0], v[0]], [w[1], v[1]]]) / D, det([[u[0], w[0]], [u[1], w[1]]]) / D]; };
const agit = (A, x) => A.map((l) => l.reduce((s, a, i) => s + a * x[i], 0));
Object.assign(V, {
  'L1-APP | Image d\'un vecteur à partir de deux images': (q) => { // par la matrice U E⁻¹
    const [e, U, f, W] = vecteurs(q.statement, 2), x = vecteurs(grab(q.statement, /Calculer (.*?)\./)[1], 2)[0], M = produit([[U[0], W[0]], [U[1], W[1]]], mInv([[e[0], f[0]], [e[1], f[1]]])), y = agit(M, x); return `(${Math.round(y[0]) + 0} ; ${Math.round(y[1]) + 0})`;
  },
  'L1-APP | Reconnaître une application linéaire': (q) => multi(q, (t) => { // test numérique de f(au + v) = a f(u) + f(v)
    const s = grab(t, /f\(x, y\) = (?:\\big)?\((.*),\\ (.*?)(?:\\big)?\)\$/), f = ([x, y]) => [tex(s[1], { x, y }), tex(s[2], { x, y })], P = [[1, 2], [-1, 0.5], [2, -3], [0, 0], [-2, -1]];
    return P.every((u) => P.every((v) => [2, -1.5].every((a) => f(u.map((z, i) => a * z + v[i])).every((z, i) => Math.abs(z - a * f(u)[i] - f(v)[i]) < 1e-9))));
  }),
  'L1-APP | Projection et symétrie sur un dessin': (q) => { const [a, b, M] = pointsDe(label(q).replace(/−/g, '-')), c = coord2(a, b, M), s = /symétrie/.test(q.statement) ? -1 : 0; return `(${c[0] * a[0] + s * c[1] * b[0] + 0} ; ${c[0] * a[1] + s * c[1] * b[1] + 0})`; },
  'L1-APP | Vecteur directeur d\'un noyau': (q) => { const A = matrices(q.statement)[0]; return seulCouple(9, (a, b) => agit(A, [a, b, 1]).every((x) => x === 0)); },
  'L1-APP | Équation d\'une image': (q) => { const A = mTr(matrices(q.statement)[0]); return seulCouple(9, (a, b) => A.every((c) => a * c[0] + b * c[1] + c[2] === 0)); },
  'L1-APP | Colonne de la matrice d\'une projection ou d\'une symétrie': (q) => { // M = P D P⁻¹
    const [a, b] = vecteurs(q.statement, 2), P = [[a[0], b[0]], [a[1], b[1]]], M = produit(produit(P, [[1, 0], [0, /symétrie/.test(q.statement) ? -1 : 0]]), mInv(P)), j = /seconde colonne/.test(q.statement) ? 1 : 0; return `(${Math.round(M[0][j]) + 0} ; ${Math.round(M[1][j]) + 0})`;
  },
  'L1-APP | Matrice diagonale dans une base bien choisie': (q) => { // P⁻¹ A P
    const s = q.statement, A = matrices(s.split('On pose')[0])[0], [e, f] = vecteurs(s.split('On pose')[1], 2), P = [[e[0], f[0]], [e[1], f[1]]], M = produit(produit(mInv(P), A), P); if (Math.abs(M[0][1]) + Math.abs(M[1][0]) > 1e-9) throw new Error('non diagonale'); return `(${Math.round(M[0][0]) + 0} ; ${Math.round(M[1][1]) + 0})`;
  },
  'L1-APP | Itérer un endomorphisme dans une base adaptée': (q) => { const s = q.statement, A = matrices(s)[0], m = grab(s, /Calculer \$u\^(\d)\((-?\d+), (-?\d+)\)/); let x = [+m[2], +m[3]]; for (let i = 0; i < +m[1]; i++) x = agit(A, x); return `(${x[0]} ; ${x[1]})`; },
  'L1-APP | Inverse d\'un endomorphisme par une relation': (q) => { // matrice compagnon de la relation
    const s = grab(q.statement, /tel que \$(.*?) = 0\$/)[1].replace('u^2', 'x').replace(/\\mathrm\{id\}/g, 'z').replace(/u/g, 'y'), f = (x, y, z) => tex(s, { x, y, z }), A = [[0, -f(0, 0, 1)], [1, -f(0, 1, 0)]], I = mInv(A), al = I[1][0] / A[1][0], be = I[0][0]; if (!mEg(I, [[be, al * A[0][1]], [al, al * A[1][1] + be]])) throw new Error('relation'); return `(${versFraction(al)} ; ${versFraction(be)})`;
  },
  'L1-APP | Endomorphisme nilpotent donné sur une base': (q) => { // matrice de u et rang de ses puissances
    const L = [...q.statement.matchAll(/u\(e_(\d)\) = (?:e_(\d)|0)/g)], n = L.length, A = Array.from({ length: n }, () => Array(n).fill(0)); L.forEach((m) => { if (m[2]) A[m[2] - 1][m[1] - 1] = 1; });
    if (/plus petit entier/.test(q.statement)) { let P = A, p = 1; while (rang(P)) { P = produit(P, A); p++; } return p; }
    const k = +(grab(q.statement, /Ker\}\(u(?:\^(\d))?\)/)[1] || 1); let P = A; for (let i = 1; i < k; i++) P = produit(P, A); return n - rang(P);
  },
  'L1-APP | Retrouver une forme linéaire': (q) => { const L = [...q.statement.matchAll(/varphi\((-?\d), (-?\d), (-?\d)\) = (-?\d+)/g)].map((m) => m.slice(1).map(Number)), S = []; for (let c = -6; c <= 6; c++) for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (L.every((l) => a * l[0] + b * l[1] + c * l[2] === l[3])) S.push(`(${a} ; ${b})`); if (S.length !== 1) throw new Error('formes ' + S); return S[0]; },
  'L1-APP | Noyau, image et rang : juger des affirmations': (q) => multi(q, [
    [/^Si \$u\$ est injective et/, true], [/\\dim E > \\dim F/, true], [/^Un endomorphisme injectif/, true], [/projecteur/, M2.every((P) => !mEg(produit(P, P), P) || rang(produit(P, P)) === rang(P))], [/v \\circ u/, true], [/^Deux matrices semblables/, M2.every((P) => Math.abs(det(P)) !== 1 || M2.every((A) => tr2(produit(produit(mInv(P), A), P)) === tr2(A)))],
    [/on a toujours \$E/, M2.every((A) => rang(produit(A, A)) === rang(A))], [/u \\circ u = 0/, M2.every((A) => rang(produit(A, A)) > 0 || rang(A) === 0)], [/^Si \$u\$ est linéaire/, false], [/même trace et de même/, false], [/\\dim E < \\dim F/, false], [/\\text\{rg\}\(v\)/, false]
  ]),
  'L1-APP | Trouver l\'erreur : applications linéaires': (q) => premiereFausse(q, [
    [/\\mathbb\{R\}\[X\] \\to/, () => [true, false, false]], // u(1) = 0 : u n'est pas injective
    [/est injectif\./, (s) => { const m = grab(s, /\(x \+ y,\\ (\d)x \+ (\d)y\)/), A = [[1, 1], [+m[1], +m[2]]]; return [agit(A, [0, 0]).every((x) => !x), true, rang(A) === 2, rang(A) === 2]; }],
    [/application linéaire quelconque/, (s) => { const [n, p] = [...s.matchAll(/mathbb\{R\}\^\{(\d)\}/g)].map((m) => +m[1]), O = Array.from({ length: p }, () => Array(n).fill(0)), I = O.map((l, i) => l.map((_, j) => +(i === j))); return [rang(I) <= p, true, [O, I].every((A) => n - rang(A) >= +grab(s, /\\ge (\d)\$ :/)[1]), [O, I].every((A) => rang(A) === p), false]; }],
    [/On étudie \$f : /, (s) => { const m = grab(s, /\(x \+ (\d)y,\\ (\d?)xy\)/), f = (x, y) => [x + m[1] * y, (m[2] || 1) * x * y], [a, b, c] = [f(1, 1), f(1, 0), f(0, 1)]; return [f(0, 0).every((x) => !x), a.every((x, i) => x === b[i] + c[i]), false, false]; }],
    [/u\^2 = \d/, (s) => { const l = +grab(s, /u\^2 = (\d)u/)[1], A = [[l, 0], [0, 0]], B = mPlus(A, mId(2), -l); return [mEg(produit(A, B), [[0, 0], [0, 0]]), rang(produit(A, B)) === 0, rang(A) === 0 || rang(B) === 0, false]; }],
    [/On cherche la matrice/, (s) => { const [e, f] = vecteurs(s, 2), [P, I] = matrices(s), A = [[1, 2], [3, 5]], M = produit(produit(P, A), I), x = coord2(e, f, agit(A, e)); return [mEg(P, [[e[0], f[0]], [e[1], f[1]]]), mEg(produit(P, I), mId(2)), Math.abs(M[0][0] - x[0]) + Math.abs(M[1][0] - x[1]) < 1e-9, false]; }]
  ]),
  'L1-APP | Ordonner une preuve : injectivité et noyau': (q) => ordre(q, [/^Soient/, /^On soustrait/, /^Par linéarité/, /^Le vecteur/, /^On obtient/]),
  'L1-APP | Ordonner une preuve : noyau et image d\'un projecteur': (q) => ordre(q, [/^\*\*Somme/, /^Le second/, /^\*\*Intersection/, /^Comme/, /^On applique/, /^Or/]),
  'L1-APP | Ordonner une preuve : image d\'une famille libre': (q) => ordre(q, [/^On suppose/, /^Par linéarité/, /^Le vecteur/, /^Cette combinaison/, /^On a donc/]),
  'L1-APP | Ordonner une preuve : famille d\'un endomorphisme nilpotent': (q) => ordre(q, [/^On suppose/, /^On applique \$u\^2/, /^Or/, /^On applique \$u\$/, /^Il ne/])
});

// ===================================================================== L1-GEO
/** Points « A(1 ; -2 ; 3) » du texte, dans l'ordre */
const ptsGEO = (s, n) => [...s.matchAll(/\((-?\d+(?: ; -?\d+)+)\)/g)].map((m) => m[1].split(' ; ').map(Number)).filter((v) => v.length === n);
const d2GEO = (A, B) => A.reduce((s, x, i) => s + (x - B[i]) ** 2, 0);
/** Équation « ax + by + cz = d » : fonction f(x, y, z) = premier membre - d, coefficients lus par valeurs */
const eqGEO = (s) => { const [g, d] = s.split(' = '), f = (x, y, z) => tex(g, { x, y, z }); return { n: [f(1, 0, 0), f(0, 1, 0), f(0, 0, 1)], d: +d }; };
/** Minimum d'une fonction quadratique positive par gradient conjugué numérique (Newton sur différences finies) */
const minQuad = (f, n) => { // f polynôme de degré 2 : gradient et hessienne exacts par différences
  const z = Array(n).fill(0), e = (i, h) => z.map((_, j) => (j === i ? h : 0)), g = z.map((_, i) => (f(e(i, 1)) - f(e(i, -1))) / 2), H = z.map((_, i) => z.map((_, j) => { const p = e(i, 1).map((x, k) => x + e(j, 1)[k]); return f(p) - f(e(i, 1)) - f(e(j, 1)) + f(z); })), D = det(H);
  const x = z.map((_, i) => det(H.map((l, a) => l.map((t, b) => (b === i ? -g[a] : t)))) / D); return { x, v: f(x) };
};
const EGEO = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], pvGEOv = (u, v) => EGEO.map((w) => det([u, v, w])), dotGEO = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0), GVGEO = [[1, 2, 3], [-2, 0, 1], [0, 1, -1], [2, 4, 6], [1, 0, 0], [0, 1, 0]];
const lignesGEO = (s) => s.split(/\*\*Ligne \d+\*\* : /).slice(1);
/** Écriture « az + b » : coefficients complexes a et b, lus comme une expression affine en i */
const affGEO = (s) => { const f = (z) => [tex(s, { i: 0, z }), tex(s, { i: 1, z }) - tex(s, { i: 0, z })], b = f(0), c = f(1); return [[c[0] - b[0], c[1] - b[1]], b]; };
Object.assign(V, {
  'L1-GEO | Angle de deux vecteurs de l\'espace': (q) => { // loi des cosinus dans le triangle O, u, v
    const [u, v] = vecteurs(q.statement), z = [0, 0, 0], a = Math.sqrt(d2GEO(u, z)), b = Math.sqrt(d2GEO(v, z)); return Math.round(Math.acos((a * a + b * b - d2GEO(u, v)) / (2 * a * b)) * 1800 / Math.PI) / 10;
  },
  'L1-GEO | Aire d\'un triangle par un déterminant': (q) => { // théorème de Pick : points intérieurs et points du bord
    const [A, B, C] = pointsDe(label(q).replace(/−/g, '-')), o = (P, Q, R) => (Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0]); let i = 0, b = 0;
    for (let x = -4; x <= 5; x++) for (let y = -4; y <= 5; y++) { const s = [o(A, B, [x, y]), o(B, C, [x, y]), o(C, A, [x, y])]; if (s.every((t) => t > 0) || s.every((t) => t < 0)) i++; else if (s.every((t) => t >= 0) || s.every((t) => t <= 0)) b++; } return i + b / 2 - 1;
  },
  'L1-GEO | Coordonnées d\'un produit vectoriel': (q) => { const [u, v] = vecteurs(q.statement), a = +grab(q.statement, /vec\{v\} = \((-?\d+), b, c\)/)[1], w = pvGEOv(u, v); if (Math.round(w[0]) !== a) throw new Error('première coordonnée'); return seulCouple(30, (b, c) => b === Math.round(w[1]) && c === Math.round(w[2])); },
  'L1-GEO | Plan passant par trois points': (q) => { const [A, B, C] = ptsGEO(q.statement, 3), c = +(grab(q.statement, /by \+ (\d*)z = d/)[1] || 1), f = (a, b, P) => a * P[0] + b * P[1] + c * P[2]; return seulCouple(12, (a, b) => f(a, b, A) === f(a, b, B) && f(a, b, A) === f(a, b, C)); },
  'L1-GEO | Distance d\'un point à un plan': (q) => { // minimum de la distance à un point du plan paramétré
    const e = eqGEO(grab(q.statement, /équation \$(.*?)\$/)[1]), M = ptsGEO(q.statement, 3)[0]; return versFraction(Math.sqrt(minQuad(([x, y]) => d2GEO([x, y, (e.d - e.n[0] * x - e.n[1] * y) / e.n[2]], M), 2).v), 1e-7);
  },
  'L1-GEO | Tangente à un cercle en un point': (q) => { // la droite passe par A et le minimum de la distance à I est atteint en A
    const [I, A] = pointsDe(label(q).replace(/−/g, '-')); return seulCouple(25, (m, p) => m * A[0] + p === A[1] && d2GEO([A[0] + 1, m * (A[0] + 1) + p], I) === d2GEO([A[0] - 1, m * (A[0] - 1) + p], I));
  },
  'L1-GEO | Rapport et angle d\'une similitude directe': (q) => { const [d] = affGEO(grab(q.statement, /z' = (.*?)\$/)[1]); return `(${Math.round(Math.hypot(...d))} ; ${Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI)})`; },
  'L1-GEO | Centre d\'une similitude directe': (q) => { const [a, b] = affGEO(grab(q.statement, /z' = (.*?)\$/)[1]); return seulCouple(6, (x, y) => { const p = cMul(a, [x, y]), w = [p[0] + b[0], p[1] + b[1]]; return Math.abs(w[0] - x) + Math.abs(w[1] - y) < 1e-9; }); },
  'L1-GEO | Points dont le rapport des distances est fixé': (q) => { // centre : point où le gradient de MA² - k²MB² s'annule
    const [A, B] = ptsGEO(q.statement, 2), k = +grab(q.statement, /MA = (\d)MB/)[1], f = (x, y) => d2GEO([x, y], A) - k * k * d2GEO([x, y], B); return seulCouple(20, (x, y) => f(x + 1, y) === f(x - 1, y) && f(x, y + 1) === f(x, y - 1));
  },
  'L1-GEO | Longueur d\'une corde': (q) => { // points d'intersection par le paramétrage de la droite
    const I = ptsGEO(q.statement, 2)[0], R = +grab(q.statement, /rayon \$(\d+)\$/)[1], e = eqGEO(grab(q.statement, /équation \$(.*?)\$/)[1]), g = (x) => d2GEO([x, (e.d - e.n[0] * x) / e.n[1]], I) - R * R, a = (g(1) + g(-1)) / 2 - g(0), b = (g(1) - g(-1)) / 2, dx = Math.sqrt(b * b - 4 * a * g(0)) / a; return Math.round(dx * Math.hypot(1, e.n[0] / e.n[1]) * 1e6) / 1e6;
  },
  'L1-GEO | Géométrie du plan et de l\'espace : juger des affirmations': (q) => { const P = GVGEO.flatMap((u) => GVGEO.map((v) => [u, v])), no = (u) => Math.hypot(...u), so = (u, v, k) => u.map((x, i) => x + k * v[i]), eg = (u, v) => u.every((x, i) => Math.abs(x - v[i]) < 1e-9); return multi(q, [
    [/alors \$\\vec\{u\}\$ et \$\\vec\{v\}\$ sont colinéaires/, P.every(([u, v]) => !eg(pvGEOv(u, v), [0, 0, 0]) || rang([u, v]) < 2)], [/^\$\|\\vec\{u\} \\cdot/, P.every(([u, v]) => Math.abs(dotGEO(u, v)) <= no(u) * no(v) + 1e-9)], [/^\$\\\|/, null], [/\\\| = \\\|/, P.every(([u, v]) => Math.abs(no(so(u, v, 1)) - no(so(u, v, -1))) > 1e-9 || dotGEO(u, v) === 0)], [/\) \\cdot \\vec\{u\} = 0/, P.every(([u, v]) => Math.abs(dotGEO(pvGEOv(u, v), u)) < 1e-9)], [/égale au rayon/, true], [/iz \+ 1/, true],
    [/\\vec\{v\} \\wedge \\vec\{u\}/, P.every(([u, v]) => eg(pvGEOv(u, v), pvGEOv(v, u)))], [/\\vec\{w\}/, P.every(([u, v]) => GVGEO.every((w) => dotGEO(u, v) !== dotGEO(u, w) || eg(v, w)))], [/x \+ y = 1/, false], [/x\^2 \+ y\^2 - 2x/, minQuad(([x, y]) => x * x + y * y - 2 * x + 4 * y + 9, 2).v < 0], [/ne se coupent pas/, false], [/2z \+ 1/, false]
  ].filter((c) => c[1] !== null)); },
  'L1-GEO | Trouver l\'erreur : géométrie analytique': (q) => premiereFausse(q, [
    [/^On cherche le centre/, (s) => { const L = lignesGEO(s), f = grab(s, /équation \$(.*?) = 0/)[1], F = (x, y) => tex(f, { x, y }), m = grab(L[2], /\((-?\d+) ; (-?\d+)\)\$ et le rayon est \$\\sqrt\{(\d+)\}/).slice(1).map(Number), e = [...L[0].matchAll(/\$(.*?) = (.*?)\$/g)], w = grab(L[1], /\$(.*?) = (\d+)\$/); return [e.every((c) => [0, 1, 3].every((t) => Math.abs(tex(c[1], { x: t, y: t }) - tex(c[2], { x: t, y: t })) < 1e-9)), [[0, 0], [1, 2], [-3, 1]].every(([x, y]) => Math.abs(tex(w[1], { x, y }) - +w[2] - F(x, y)) < 1e-9), Math.abs(F(m[0] + Math.sqrt(m[2]), m[1])) < 1e-9 && Math.abs(F(m[0], m[1] + Math.sqrt(m[2])) ) < 1e-9]; }],
    [/^On cherche la distance/, (s) => { const M = ptsGEO(s, 3)[0]; return [true, Math.hypot(1, 2, 2) === 9, Math.abs((M[0] + 2 * M[1] + 2 * M[2]) / 3 - (M[0] + 2 * M[1] + 6) / 9) < 1e-9]; }],
    [/^On cherche l'ensemble/, (s) => { const L = lignesGEO(s), [A, B] = ptsGEO(s, 2), g = grab(L[1], /= ([^=]*)\$\./)[1]; return [true, [[1, 2], [0, 3], [-2, 1]].every(([x, y]) => (A[0] - x) * (B[0] - x) + (A[1] - y) * (B[1] - y) === tex(g, { x, y })), false]; }],
    [/^Dans l'espace, on étudie/, () => [true, true, rang([[1, 0, 0], [0, 1, 0]]) < 2]]
  ]),
  'L1-GEO | Ordonner une preuve : inégalité de Cauchy-Schwarz': (q) => ordre(q, [/^On pose/, /^On développe/, /^Ce trinôme/, /^Or/, /^On prend/]),
  'L1-GEO | Ordonner une preuve : distance d\'un point à une droite': (q) => ordre(q, [/^On note/, /^Le vecteur/, /^On calcule/, /^Comme/, /^On égale/]),
  'L1-GEO | Ordonner une preuve : cercle de diamètre donné': (q) => ordre(q, [/^On fait/, /^Dans la seconde/, /^Le produit/, /^En la/, /^Ce nombre/]),
  'L1-GEO | Distance de deux droites de l\'espace': (q) => { const s = q.statement, [A, B] = ptsGEO(s, 3), [u, v] = vecteurs(s); return versFraction(Math.sqrt(Math.max(0, minQuad(([a, b]) => A.reduce((t, x, i) => t + (x + a * u[i] - B[i] - b * v[i]) ** 2, 0), 2).v)), 1e-7); },
  'L1-GEO | Intersection d\'une sphère et d\'un plan': (q) => { // puissance minimale sur le plan : -rayon²
    const [s, p] = [...q.statement.matchAll(/équation \$(.*?)\$/g)].map((m) => m[1]), [g, R2] = s.split(' = '), e = eqGEO(p), m = minQuad(([x, y]) => tex(g, { x, y, z: (e.d - e.n[0] * x - e.n[1] * y) / e.n[2] }), 2); return Math.round(Math.sqrt(+R2 - m.v) * 1e6) / 1e6;
  },
  'L1-GEO | Projeté ou symétrique par rapport à un plan': (q) => { const e = eqGEO(grab(q.statement, /équation \$(.*?)\$/)[1]), M = ptsGEO(q.statement, 3)[0], x = minQuad(([a, b]) => d2GEO([a, b, (e.d - e.n[0] * a - e.n[1] * b) / e.n[2]], M), 2).x, k = /symétrique/.test(q.statement) ? 1 : 0; return `(${x.map((t, i) => Math.round((k ? 2 * t - M[i] : t) * 1e6) / 1e6 + 0).join(' ; ')})`; },
  'L1-GEO | Longueur d\'une tangente issue d\'un point': (q) => { const M = ptsGEO(q.statement, 2)[0]; return Math.sqrt(tex(grab(q.statement, /équation \$(.*?) = 0\$/)[1], { x: M[0], y: M[1] })); }, // puissance du point
  'L1-GEO | Ensemble défini par une somme de carrés de distances': (q) => { const [A, B] = ptsGEO(q.statement, 2), k = +grab(q.statement, /= (\d+)\$ est un cercle/)[1], m = minQuad((P) => d2GEO(P, A) + d2GEO(P, B), 2); let r = 0; while (d2GEO([m.x[0] + r, m.x[1]], A) + d2GEO([m.x[0] + r, m.x[1]], B) < k - 1e-9) r += 0.5; return r; }
});

module.exports = V;
