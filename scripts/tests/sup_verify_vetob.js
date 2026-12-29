'use strict';
/**
 * Recalcul indépendant des familles de js/complementsVetoB.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie.
 * Interpréteur Python et lecture des formules : outils de sup_verify_veto.js.
 */
const { grab, num, matrices, produit, rang, det, ordre, multi, propositions, simpson } = require('./sup_tools');
const { lance, programme, appel, evalue, val, lignes, maths, proche, premiereFausse, coefs, frac, ecrire, fact, etiquette, points, arr, fonction, net, suiteEntiers } = require('./sup_verify_veto').outils;

const image3 = (c, x) => c[0] + c[1] * x + c[2] * x * x;
const SG = {};

// ===================================================================== veto-08
/** Matrices affichées, coefficients littéraux compris (vars : valeurs des lettres) */
const tableaux = (s, vars = {}) => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map((x) => val(x, vars))));
const pareil = (A, B) => A.every((l, i) => l.every((x, j) => Math.abs(x - B[i][j]) < 1e-9));
Object.assign(SG, {
  'veto-08 | Coefficient manquant d\'une matrice de transition': (q) => { const M = tableaux(q.statement, { a: 0 })[0], j = suiteEntiers(0, 2).find((k) => Math.abs(M[0][k] + M[1][k] + M[2][k] - 1) > 1e-9); return arr(1 - M[0][j] - M[1][j] - M[2][j]); },
  'veto-08 | Compter les inconnues secondaires': (q) => { const m = grab(q.statement, /de \$(\d)\$ équations à \$(\d)\$ inconnues.*obtient \$(\d)\$ pivot/); return m[2] - m[3]; },
  'veto-08 | Choisir l\'opération de pivot': (q) => { const L = grab(q.statement, /begin\{cases\} (.+?) = (-?\d+) \\\\ (.+?) = (-?\d+) \\end/), c = (e, x, y) => val(e, { x, y }), b = -c(L[3], 1, 0) / c(L[1], 1, 0); return `(${arr(b)} ; ${arr(c(L[3], 0, 1) + b * c(L[1], 0, 1))} ; ${arr(+L[4] + b * L[2])})`; },
  'veto-08 | Lire un graphe de transition': (q) => {
    const m = [...etiquette(q).matchAll(/De (\w) vers (\w) : ([\d,]+)/g)].map((x) => [x[1], +x[3].replace(',', '.')]), sort = Object.fromEntries(m), r1 = q.statement.match(/reste dans l'état (\w) /); if (r1) return arr(1 - sort[r1[1]]);
    const a = +grab(q.statement, /\$(\d+)\\,\\%\$ des animaux sont dans l'état (\w)/)[1] / 100, A = grab(q.statement, /dans l'état (\w) demain/)[1], B = m.map((x) => x[0]).find((x) => x !== A); return arr(a - a * sort[A] + (1 - a) * sort[B]);
  },
  'veto-08 | Inverse d\'un produit': (q) => { const [Ai, Bi] = matrices(q.statement), inv = (M) => { const D = det(M); return [[M[1][1] / D, -M[0][1] / D], [-M[1][0] / D, M[0][0] / D]]; }, R = inv(produit(inv(Ai), inv(Bi))), m = grab(q.statement, /ligne \$(\d)\$ et la colonne \$(\d)\$/); return arr(R[m[1] - 1][m[2] - 1]); },
  'veto-08 | Programme : deux suites couplées': (q) => appel(q, grab(q.statement, /renvoie (suivre\(\d\))/)[1]),
  'veto-08 | Paramètres pour que deux matrices commutent': (q) => { const ok = []; for (let p = -20; p <= 20; p++) for (let t = -30; t <= 30; t++) { const [A, B] = tableaux(q.statement, { p, q: t }); if (pareil(produit(A, B), produit(B, A))) ok.push(`(${p} ; ${t})`); } if (ok.length !== 1) throw new Error('couples ' + ok); return ok[0]; },
  'veto-08 | Puissances à partir d\'une relation': (q) => { // matrice compagnon de la relation
    const m = grab(q.statement, /A\^2 = (.+?)\$\. Alors \$A\^(\d)/), t = m[1].replace('I_n', 'i').replace('A', 'a'), p = val(t, { a: 1, i: 0 }), r = val(t, { a: 0, i: 1 }), A = [[0, r], [1, p]]; let P = A; for (let k = 1; k < +m[2]; k++) P = produit(P, A); return `(${P[1][0]} ; ${P[0][0]})`;
  },
  'veto-08 | État stable d\'un cycle à trois états': (q) => { const M = tableaux(q.statement, { x: 0, y: 0, z: 0 })[0]; let U = [[0.2], [0.5], [0.3]]; for (const c of [0, 1, 2]) if (Math.abs(M[0][c] + M[1][c] + M[2][c] - 1) > 1e-9) throw new Error('colonne'); for (let k = 0; k < 4000; k++) { const V = produit(M, U); U = U.map((x, i) => [(x[0] + V[i][0]) / 2]); } return frac(U['xyz'.indexOf(grab(q.statement, /Calcule \$([xyz])\$/)[1])][0], 60); },
  'veto-08 | Retrouver une probabilité de transition': (q) => { const m = grab(q.statement, /reste sain avec la probabilité \$(.+?)\$.*guérit avec la probabilité \$(.+?)\$[\s\S]*?\$(\d+)\\,\\%\$ des animaux[\s\S]*?ils sont \$(\d+)/), a = m[3] / 100; for (let p = 0; p <= 100; p++) { const g = (s) => val(s, { p: p / 100 }); if (Math.abs(a * g(m[1]) + (1 - a) * g(m[2]) - m[4] / 100) < 1e-9) return p / 100; } throw new Error('p'); },
  'veto-08 | Matrices et systèmes : juger des affirmations': (q) => multi(q, [
    [/^Si \$AB = I_n/, true], [/homogène/, true], [/^Si \$A\$ est inversible et/, true], [/\^\{T\}/, true], [/triangulaire/, true], [/3A \+ 2I_n/, true],
    [/^Si \$AB = 0/, false], [/\(A \+ B\)\^2/, false], [/A \\neq 0/, false], [/^La somme/, false], [/\$3\$ équations/, false], [/^Si \$A\$ et \$B\$ sont inversibles/, false]]),
  'veto-08 | Ordonner une preuve : l\'inverse d\'un produit': (q) => ordre(q, [/^\$A\$ et \$B\$ sont/, /^Par associativité/, /^Les deux facteurs/, /^Ce dernier/, /^Pour des matrices/]),
  'veto-08 | Ordonner une preuve : une matrice de carré nul': (q) => ordre(q, [/^On raisonne/, /^On multiplie/, /^Or/, /^Cela/]),
  'veto-08 | Ordonner une preuve : une formule pour Aⁿ': (q) => ordre(q, [/Initialisation/, /Hérédité/, /^On utilise/, /^On remplace/, /^C'est la formule/]),
  'veto-08 | Trouver l\'erreur : résoudre AX = Y avec un inverse': (q) => {
    const [A, Y] = matrices(q.statement); return premiereFausse(q, [(t) => +grab(t, /det A = (-?\d+)/)[1] === det(A), (t) => { const m = grab(t, /A\^\{-1\} = (.*?)\\begin/)[1], k = m === '' || m === '1' ? 1 : m === '-' ? -1 : val(m), B = tableaux(t)[0].map((l) => l.map((x) => x * k)); return pareil(produit(A, B), [[1, 0], [0, 1]]); }, (t) => pareil(produit(A, tableaux(t)[0]), Y)]);
  }
});

// ===================================================================== veto-09
/** « (1, -2) » → [1, -2] */
const vecteur = (s) => s.replace(/[()]/g, '').split(',').map(Number);
/** Résout x u + y v = w dans R² */
const surBase = (u, v, w) => { const D = u[0] * v[1] - u[1] * v[0]; return [(w[0] * v[1] - w[1] * v[0]) / D, (u[0] * w[1] - u[1] * w[0]) / D]; };
const poids = (s) => coefs(s, 'X', 2);
/** φ(P) = (X + a)P' + bP lue dans l'énoncé, sur les coefficients croissants */
const phi = (q) => { const m = grab(q.statement, /varphi\(P\) = \(X ([+-]) (\d)\)P'(?: ([+-]) (\d?)P)?\$/), a = (m[1] === '-' ? -1 : 1) * m[2], b = m[3] ? (m[3] === '-' ? -1 : 1) * (m[4] || 1) : 0; return (c) => [a * c[1] + b * c[0], c[1] + 2 * a * c[2] + b * c[1], 2 * c[2] + b * c[2]]; };
Object.assign(SG, {
  'veto-09 | Coordonnées dans la base des puissances de X − a': (q) => { const a = -val(grab(q.statement, /left\(1, X ([+-] \d), /)[1].replace(/ /g, '').replace('+', '')), p = poids(grab(q.statement, /de \$P = (.+?)\$/)[1]), P = (x) => image3(p, x), d = [P(a), (P(a + 1) - P(a - 1)) / 2, (P(a + 1) + P(a - 1) - 2 * P(a)) / 2]; return `(${d.map((x) => arr(x)).join(' ; ')})`; },
  'veto-09 | Image d\'un vecteur à partir des images d\'une base': (q) => {
    const can = /base canonique/.test(q.statement), w = vecteur(grab(q.statement, /Calcule \$f(\(.+?\))\$/)[1]), im = [...q.statement.matchAll(/f(\([^)]+\)) = (\([^)]+\))/g)], u = can ? [1, 0] : vecteur(im[0][1]), v = can ? [0, 1] : vecteur(im[1][1]), [x, y] = surBase(u, v, w), a = vecteur(im[0][2]), b = vecteur(im[1][2]); return `(${arr(x * a[0] + y * b[0])} ; ${arr(x * a[1] + y * b[1])})`;
  },
  'veto-09 | Lire une valeur propre sur une figure': (q) => { const [u, w] = points(etiquette(q)), l = u[0] ? w[0] / u[0] : w[1] / u[1]; if (w[1] !== l * u[1]) throw new Error('non colinéaires'); const m = q.statement.match(/A\^\{(\d)\}u/); return m ? l ** m[1] * u[0] : l; },
  'veto-09 | Dimension d\'un espace décrit par des paramètres': (q) => { // rang des images des paramètres
    const e = grab(q.statement, /F = \\(?:left\\)?\{(.+?) \\,;/)[1].replace(/([a-d])X/g, '$1 X'), f = (a, b, c, d) => { const v = { a, b, c, d }; if (/pmatrix/.test(e)) return tableaux(e, v)[0].flat(); if (/X/.test(e)) return [0, 1, 2, 3].map((X) => val(e, Object.assign({ X }, v))); return e.replace(/^\(|\)$/g, '').split(',').map((x) => val(x, v)); };
    return rang([f(1, 0, 0, 0), f(0, 1, 0, 0), f(0, 0, 1, 0), f(0, 0, 0, 1)].map((l) => l.map(Math.round)));
  },
  'veto-09 | Un endomorphisme de polynômes': (q) => ecrire(phi(q)(poids(grab(q.statement, /varphi\(([^()]+)\)\$ sous/)[1])), 'X'),
  'veto-09 | Valeurs propres d\'un endomorphisme de polynômes': (q) => { const f = phi(q), C = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(f), M = [0, 1, 2].map((i) => C.map((c) => c[i])), ok = suiteEntiers(-15, 15).filter((l) => Math.abs(det(M.map((r0, i) => r0.map((x, j) => x - (i === j ? l : 0))))) < 1e-9); return `(${ok.join(' ; ')})`; },
  'veto-09 | Décomposer sur des vecteurs propres': (q) => { const g = (n) => vecteur(grab(q.statement, new RegExp(n + String.raw` = (\([^)]+\))`))[1]); return `(${surBase(g('u'), g('v'), g('w')).map((x) => arr(x)).join(' ; ')})`; },
  'veto-09 | Aⁿw sans calculer Aⁿ': (q) => { const A = matrices(q.statement)[0]; let w = vecteur(grab(q.statement, /w = (\([^)]+\))/)[1]).map((x) => [x]); for (let k = 0; k < +grab(q.statement, /Calcule \$A\^\{(\d)\}/)[1]; k++) w = produit(A, w); return `(${w[0][0]} ; ${w[1][0]})`; },
  'veto-09 | Matrices qui commutent avec une matrice diagonale': (q) => { // DE - ED est un multiple de E pour chaque matrice élémentaire E
    const D = matrices(q.statement)[0], n = D.length; let nuls = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const E = D.map((r0, a) => r0.map((_, b) => +(a === i && b === j))), X = produit(D, E), Y = produit(E, D); if (pareil(X, Y)) nuls++; } return nuls; },
  'veto-09 | Une matrice dont le carré est donné': (q) => { const [A, P, D, T0] = matrices(q.statement), d = det(P), Pi = [[P[1][1] / d, -P[0][1] / d], [-P[1][0] / d, P[0][0] / d]], B = produit(produit(P, T0), Pi); if (!pareil(produit(B, B), A) || !pareil(produit(produit(P, D), Pi), A)) throw new Error('B² ≠ A'); return `(${arr(B[0][0])} ; ${arr(B[0][1])})`; },
  'veto-09 | Algèbre linéaire : juger des affirmations': (q) => multi(q, [
    [/vecteur nul/, true], [/\$4\$ vecteurs/, true], [/Ker/, true], [/trois valeurs propres distinctes/, true], [/^\$0\$ est/, true], [/même valeur propre/, true],
    [/que deux valeurs propres/, false], [/non colinéaires/, false], [/réunion/, false], [/R\}_3\[X\]/, false], [/peut être injective/, false], [/^La somme de deux vecteurs propres/, false]]),
  'veto-09 | Ordonner une preuve : deux vecteurs propres forment une famille libre': (q) => ordre(q, [/^On part/, /^On multiplie/, /^On retranche/, /^Or/, /^Il reste/]),
  'veto-09 | Ordonner une preuve : noyau nul et injectivité': (q) => ordre(q, [/^Soit/, /^On passe/, /^Cette égalité/, /^Ce noyau/]),
  'veto-09 | Ordonner une preuve : les puissances d\'une matrice diagonalisable': (q) => ordre(q, [/Initialisation/, /Hérédité/, /^On remplace/, /^Au milieu/, /^Comme/]),
  'veto-09 | Trouver l\'erreur : diagonaliser une matrice d\'ordre 2': (q) => {
    const A = matrices(q.statement)[0], X = (x) => det(A.map((l, i) => l.map((c, j) => c - (i === j ? x : 0)))), S = suiteEntiers(-20, 20).filter((x) => X(x) === 0); let L;
    const propre = (t, k) => { const V = matrices(t)[0], W = produit(A, V); return W.every((w, i) => w[0] === L[k] * V[i][0]); };
    return premiereFausse(q, [(t) => { const e = grab(t, /= (.+?)\$/)[1]; return [0, 1, 2, -3].every((x) => proche(val(e, { x }), X(x))); }, (t) => { const m = grab(t, /sont \$(-?\d+)\$ et \$(-?\d+)\$/); L = [+m[1], +m[2]]; return L.every((x) => S.includes(x)) && L[0] !== L[1]; }, (t) => propre(t, 0), (t) => propre(t, 1)]);
  }
});

// ===================================================================== veto-10
const scal = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
/** Tous les n-uplets de l'énoncé, séparés par des virgules ou des points-virgules */
const uplets = (s) => [...s.replace(/\{,\}/g, '.').matchAll(/\((-?[\d.]+(?: ?[,;] ?-?[\d.]+)+)\)/g)].map((m) => m[1].split(/[,;]/).map(Number));
const RANGS10 = ['première', 'deuxième', 'troisième'];
/** Minimum d'une fonction unimodale sur [a ; b] */
const minimise = (f, a, b) => { for (let k = 0; k < 200; k++) { const c = a + (b - a) / 3, d = b - (b - a) / 3; if (f(c) < f(d)) b = d; else a = c; } return (a + b) / 2; };
Object.assign(SG, {
  'veto-10 | Rendre un vecteur unitaire': (q) => { const u = uplets(q.statement)[0]; return frac(u[RANGS10.indexOf(grab(q.statement, /la (\S+) coordonnée/)[1])] / Math.sqrt(scal(u, u)), 40); },
  'veto-10 | Centre de gravité d\'un triangle': (q) => { const P = uplets(q.statement); return `(${[0, 1, 2].map((i) => arr((P[0][i] + P[1][i] + P[2][i]) / 3)).join(' ; ')})`; },
  'veto-10 | Orthogonalité dans ℝ⁴': (q) => { const [u, v] = [...q.statement.matchAll(/= \(([^)]+)\)/g)].map((m) => m[1].split(',').map((x) => x.trim())); const ok = suiteEntiers(-60, 60).filter((a) => scal(u.map(Number), v.map((x) => (x === 'a' ? a : +x))) === 0); if (ok.length !== 1) throw new Error('a'); return ok[0]; },
  'veto-10 | Produit scalaire lu sur une figure': (q) => { const [u, v] = points(etiquette(q)); return /\^2\$/.test(q.statement) ? (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2 : scal(u, v); },
  'veto-10 | Point d\'une droite paramétrée': (q) => { const e = Object.fromEntries([...grab(q.statement, /cases\} (.+?) \\end/)[1].split('\\\\')].map((l) => l.trim().split(' = '))), m = grab(q.statement, /vérifie \$([xyz]) = (-?\d+)\$\. \*\*Quelle est la valeur de \$([xyz])/), t = suiteEntiers(-60, 60).filter((k) => val(e[m[1]], { t: k }) === +m[2]); if (t.length !== 1) throw new Error('t'); return val(e[m[3]], { t: t[0] }); },
  'veto-10 | Coordonnées dans une base orthonormée': (q) => { const U = uplets(q.statement), k = val(grab(q.statement, /e_1 = (\\dfrac\{1\}\{\d\})/)[1]), x = U[3], P = [0, 1, 2].map((i) => U.slice(0, 3).map((e) => e[i] * k)), D = det(P), i = RANGS10.indexOf(grab(q.statement, /la (\S+) coordonnée/)[1]); return frac(det(P.map((l, a) => l.map((c, b) => (b === i ? x[a] : c)))) / D, 40); },
  'veto-10 | Vecteur normal à un plan engendré par deux vecteurs': (q) => { const [u, v] = uplets(q.statement), ok = []; for (let a = -30; a <= 30; a++) for (let b = -30; b <= 30; b++) if (!scal([a, b, 1], u) && !scal([a, b, 1], v)) ok.push(`(${a} ; ${b})`); if (ok.length !== 1) throw new Error('n ' + ok); return ok[0]; },
  'veto-10 | Dimension de l\'orthogonal': (q) => { const n = +grab(q.statement, /mathbb\{R\}\^\{(\d)\}/)[1], b = q.statement.match(/base de \$(\d)\$/); return n - (b ? +b[1] : rang(uplets(q.statement))); },
  'veto-10 | Second vecteur propre d\'une matrice symétrique': (q) => { // S = projections : S = l uuᵀ/|u|² + m(I - uuᵀ/|u|²)
    const m = grab(q.statement, /propres \$(-?\d+)\$ et \$(-?\d+)\$/), [u, w] = uplets(q.statement), c = scal(u, w) / scal(u, u); if (!q.statement.includes(`associé à $${m[1]}$`)) throw new Error('valeur'); return `(${w.map((x, i) => arr(m[1] * c * u[i] + m[2] * (x - c * u[i]))).join(' ; ')})`; },
  'veto-10 | Point le plus proche sur une trajectoire': (q) => { const e = grab(q.statement, /M_t\((.+?)\)\$/)[1].split(' ; '), P = uplets(q.statement.replace(/M_t\(.+?\)\$/, '')).pop(), f = (t) => e.reduce((s, x, i) => s + (val(x, { t }) - P[i]) ** 2, 0), t = minimise(f, 0, 100); return Math.round((/carré/.test(q.statement) ? f(t) : t) * 1e4) / 1e4; },
  'veto-10 | Maximum d\'une expression linéaire sur une sphère': (q) => { const R = Math.sqrt(+grab(q.statement, /z\^2 = (\d+)/)[1]), m = grab(q.statement, /valeur (minimale|maximale) de \$(.+?)\$/), f = (x, y, z) => val(m[2], { x, y, z }), a = [f(1, 0, 0), f(0, 1, 0), f(0, 0, 1)]; let best = -Infinity; // montée de gradient projetée
    let X = [1, 0.3, -0.2]; for (let k = 0; k < 400; k++) { X = X.map((x, i) => x + a[i] / 10); const n = Math.sqrt(scal(X, X)); X = X.map((x) => x * R / n); best = Math.max(best, scal(a, X)); } return Math.round((m[1] === 'minimale' ? -best : best) * 1e6) / 1e6; },
  'veto-10 | Meilleur modèle proportionnel': (q) => { const P = uplets(q.statement.split('**')[0]); const f = (a) => P.reduce((s, [x, y]) => s + (y - a * x) ** 2, 0), d = (f(1) - f(-1)) / 2, c = (f(1) + f(-1)) / 2 - f(0); return frac(-d / (2 * c), 60); }, // sommet du trinôme en a
  'veto-10 | Produit scalaire et géométrie : juger des affirmations': (q) => multi(q, [
    [/^Deux vecteurs propres/, true], [/^Trois vecteurs non nuls/, true], [/^Si \$P\$ est/, true], [/\\rangle = 0\$, alors/, true], [/x \+ 2y = 3/, true], [/projection orthogonale/, true],
    [/dirige la droite/, false], [/\\\|y\\\|\$, alors/, false], [/colonnes/, false], [/ne se coupent pas/, false], [/alors \$y = z\$/, false], [/est symétrique\.$/, false]]),
  'veto-10 | Ordonner une preuve : vecteurs propres d\'une matrice symétrique': (q) => ordre(q, [/^On calcule/, /^Ensuite/, /^Comme/, /^On compare/, /^Or/]),
  'veto-10 | Ordonner une preuve : le projeté est le point le plus proche': (q) => ordre(q, [/^Soit/, /^Dans cette somme/, /^Et/, /^Le théorème/, /^Le dernier/]),
  'veto-10 | Ordonner une preuve : l\'inégalité triangulaire': (q) => ordre(q, [/^On développe/, /^On majore/, /^On obtient/, /^On reconnaît/, /^Les deux/]),
  'veto-10 | Trouver l\'erreur : projeter sur une droite': (q) => {
    const [x, u] = uplets(q.statement), k = scal(x, u) / scal(u, u), V = (t) => grab(t, /= \((.+)\)\$/)[1].split(',').map((c) => val(c)), eg = (a, b) => a.every((c, i) => proche(c, b[i]));
    return premiereFausse(q, [(t) => +grab(t, /= (-?\d+)\$/)[1] === scal(x, u), (t) => +grab(t, /= (\d+)\$/)[1] === scal(u, u), (t) => eg(V(t), u.map((c) => k * c)), (t) => eg(V(t), x.map((c, i) => c - k * u[i]))]);
  }
});

// ===================================================================== veto-11
const arr8 = (x) => Math.round(x * 1e8) / 1e8;
/** Lignes de nombres d'un tableau « array », en-têtes de ligne retirés */
const table = (q) => grab(q.statement, /\\begin\{array\}\{[^}]*\}([\s\S]*?)\\end\{array\}/)[1].replace(/\\hline/g, '').split('\\\\').map((l) => l.split('&').slice(1).map((x) => { try { return num(x); } catch (e) { return NaN; } }));
const cnp = (n, k) => fact(n) / fact(k) / fact(n - k);
const binom = (n, p, k) => cnp(n, k) * p ** k * (1 - p) ** (n - k);
const somme = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
/** Tous les n-uplets de {0, …, m - 1} */
const nuplets = (m, n) => (n ? nuplets(m, n - 1).flatMap((l) => suiteEntiers(0, m - 1).map((x) => l.concat(x))) : [[]]);
Object.assign(SG, {
  'veto-11 | Fonction de répartition en escalier': (q) => {
    const s = [...etiquette(q).matchAll(/À partir de (\d), elle vaut ([\d,]+)/g)].map((m) => [+m[1], +m[2].replace(',', '.')]), F = (x) => s.reduce((v, [a, y]) => (a <= x ? y : v), 0), e = q.statement.match(/P\(X = (\d)\)\$\./), i = q.statement.match(/P\((\d) < X \\le (\d)\)/);
    return arr8(e ? F(+e[1]) - F(e[1] - 0.5) : F(+i[2]) - F(+i[1]));
  },
  'veto-11 | Probabilité de « ou », de « ni l\'un ni l\'autre »': (q) => { const [a, b, c] = [...q.statement.matchAll(/\) = (0\{,\}\d+)\$/g)].map((m) => Math.round(num(m[1]) * 100)); let n = 0; for (let k = 0; k < 100; k++) { const A = k < a, B = k >= a - c && k < a - c + b; n += /ni \$A\$/.test(q.statement) ? !A && !B : A || B; } return n / 100; }, // 100 animaux rangés
  'veto-11 | Théorème de transfert': (q) => { const [x, p] = table(q), u = grab(q.statement, /Calcule \$E\((.+?)\)\$/)[1], f = u === 'X^2' ? (t) => t * t : u === '|X|' ? Math.abs : (t) => 2 ** t, loi = new Map(); x.forEach((t, i) => loi.set(f(t), (loi.get(f(t)) || 0) + p[i])); if (Math.abs(p.reduce((s, y) => s + y) - 1) > 1e-9) throw new Error('loi'); return arr8([...loi].reduce((s, [y, w]) => s + y * w, 0)); }, // par la loi de u(X)
  'veto-11 | Reconnaître une loi pour donner une espérance': (q) => {
    const s = q.statement, n = (re) => num(grab(s, re)[1]);
    if (/éclot/.test(s)) { const N = n(/met \$(\d+)\$/), p = n(/probabilité \$(.+?)\$/); return arr8(somme(0, N, (k) => k * binom(N, p, k))); }
    if (/résultat faux/.test(s)) { const N = n(/teste \$(\d+)\$/), p = n(/probabilité \$(.+?)\$/), c = n(/coûte \$(\d+)\$/); return arr8(somme(0, N, (k) => c * k * binom(N, p, k))); }
    if (/enclos/.test(s)) { const N = n(/hasard \$(\d+)\$/), m = n(/entre \$(\d+)\$/); return frac(somme(0, N, (k) => k * binom(N, 1 / m, k)), 100); }
    if (/fiches/.test(s)) { const N = n(/des \$(\d+)\$ fiches/); return somme(1, N, (k) => k) / N; }
    const p = n(/probabilité \$(\\dfrac\{1\}\{\d+\})\$/); return Math.round(somme(1, 3000, (k) => (k - /échecs/.test(s)) * p * (1 - p) ** (k - 1)) * 1e6) / 1e6;
  },
  'veto-11 | Programme : tirer une valeur par cumul': (q) => appel(q, grab(q.statement, /renvoie (tirage\(.+?\)) \?/)[1]),
  'veto-11 | Covariance à partir d\'une loi conjointe': (q) => { const p = table(q).slice(1), t = []; p.forEach((l, x) => l.forEach((w, y) => t.push([x, y, w]))); if (Math.abs(t.reduce((s, a) => s + a[2], 0) - 1) > 1e-9) throw new Error('loi'); const mx = t.reduce((s, [x, , w]) => s + x * w, 0), my = t.reduce((s, [, y, w]) => s + y * w, 0); return arr8(t.reduce((s, [x, y, w]) => s + (x - mx) * (y - my) * w, 0)); }, // définition
  'veto-11 | Espérance par somme d\'indicatrices': (q) => {
    const h = q.statement.match(/compte \$(\d+)\$ animaux, dont \$(\d+)\$ sont porteurs.*choisit \$(\d+)\$/); if (h) { const [N, K, n] = [+h[1], +h[2], +h[3]]; return frac(somme(Math.max(0, n - N + K), Math.min(n, K), (k) => k * cnp(K, k) * cnp(N - K, n - k) / cnp(N, n)), 500); }
    const m = grab(q.statement, /^\$(\d)\$ .* sur \$(\d)\$/), l = nuplets(+m[2], +m[1]), vus = l.reduce((s, t) => s + new Set(t).size, 0); return frac((/vides/.test(q.statement) ? m[2] * l.length - vus : vus) / l.length);
  },
  'veto-11 | Programme : de quelle probabilité approche-t-on ?': (q) => { // toutes les suites de trois tirages sur la grille 0,05 ; 0,15 ; … ; 0,95
    const src = programme(q); let l = [], i = 0, s = 0; const f = lance(src, { random: () => l[i++] }).frequence, g = suiteEntiers(0, 9).map((k) => k / 10 + 0.05), n = (src.match(/random\(\)/g) || []).length;
    const N = n > 2 ? 2 : n, T0 = nuplets(10, N); for (const t of T0) { l = t.map((k) => g[k]); i = 0; s += f(1); } return arr8(s / T0.length);
  },
  'veto-11 | Retrouver le paramètre d\'une loi de Poisson': (q) => { const m = grab(q.statement, /P\(X = (\d)\) = (.*?)P\(X = (\d)\)/), c = m[2] ? num(m[2]) : 1, f = (l) => l ** m[1] / fact(+m[1]) / (c * l ** m[3] / fact(+m[3])) - 1, ok = []; for (let l = 0.1; l < 20; l += 0.1) if (Math.abs(f(l)) < 1e-9) ok.push(Math.round(l * 10) / 10); if (ok.length !== 1) throw new Error('λ ' + ok); return ok[0]; },
  'veto-11 | Plus grand numéro tiré': (q) => { const m = grab(q.statement, /contient \$(\d)\$[\s\S]*tire \$(\d)\$ fois[\s\S]*P\(M = (\d)\)/), l = nuplets(+m[1], +m[2]), g = /plus petit/.test(q.statement) ? Math.min : Math.max; return frac(l.filter((t) => g(...t) + 1 === +m[3]).length / l.length); },
  'veto-11 | Descendance sur deux générations': (q) => { const p = grab(q.statement, /probabilités \$(.+?)\$, \$(.+?)\$ et \$(.+?)\$/).slice(1).map(num), v = +grab(q.statement, /P\(Z_2 = (\d)\)/)[1]; let s = 0; for (const [a, b, c] of nuplets(3, 3)) if ((a > 0 ? b : 0) + (a > 1 ? c : 0) === v) s += p[a] * p[b] * p[c]; return arr8(s); },
  'veto-11 | Porteurs sains d\'un gène récessif': (q) => { // allèles tirés un à un
    const k = q.statement.match(/probabilité \$\\dfrac\{1\}\{(\d+)\}\$, et/); if (k) { let sain = 0, port = 0; for (let i = 0; i < k[1]; i++) for (let j = 0; j < k[1]; j++) { const n = (i === 0) + (j === 0); if (n < 2) sain++; if (n === 1) port++; } return frac(port / sain); }
    const p = num(grab(q.statement, /P\(Aa\) = (.+?)\$/)[1]), n = +(q.statement.match(/Leurs \$(\d)\$ petits/) || [0, 1])[1], mere = /\(\$aa\$\)/.test(q.statement) ? [1, 1] : [0, 1]; let s = 0, t = 0;
    for (const pere of [[0, 0], [0, 1]]) { let ok = 0; for (const a of pere) for (const b of mere) if (!(a && b)) ok++; const w = (pere[1] ? p : 1 - p) * (ok / 4) ** n; t += w; if (pere[1]) s += w; } return frac(s / t);
  },
  'veto-11 | Valeur la plus probable d\'une loi binomiale': (q) => { const p = num(grab(q.statement, /probabilité \$(.+?)\$/)[1]), n = +grab(q.statement, /sème \$(\d+)\$/)[1], l = suiteEntiers(0, n).map((k) => binom(n, p, k)); return l.indexOf(Math.max(...l)); },
  'veto-11 | Probabilités : juger des affirmations': (q) => multi(q, [
    [/^Si \$A\$ et \$B\$ sont/, true], [/^Pour toutes variables/, true], [/V\(X\) = 0/, true], [/n - X/, true], [/V\(X - Y\)/, true], [/Poisson/, true],
    [/incompatibles/, false], [/Cov/, false], [/P_A\(B\) = P_B/, false], [/dfrac\{1\}\{X\}/, false], [/sans remise/, false], [/\\mathcal\{B\}\(2n/, false]]),
  'veto-11 | Ordonner une preuve : de Markov à Bienaymé-Tchebychev': (q) => ordre(q, [/^On pose/, /^L'espérance/, /^Avec le seuil/, /^Enfin/]),
  'veto-11 | Ordonner une preuve : la formule de König-Huygens': (q) => ordre(q, [/^On part/, /^On développe/, /^Par linéarité/, /^On remplace/, /^Il reste/]),
  'veto-11 | Ordonner une preuve : l\'espérance d\'une loi de Poisson': (q) => ordre(q, [/^Par définition/, /^Le terme/, /^Pour \$k/, /^On pose/, /^On reconnaît/]),
  'veto-11 | Ordonner une preuve : la loi géométrique n\'a pas de mémoire': (q) => ordre(q, [/^L'événement/, /^Par définition/, /^Au numérateur/, /^Avec la formule/, /^Or/]),
  'veto-11 | Trouver l\'erreur : un test de dépistage': (q) => { // effectifs sur 10 000 animaux
    const m = grab(q.statement, /touche \$(\d+)\\,\\%\$.*chez \$(\d+)\\,\\%\$ des animaux malades et chez \$(\d+)\\,\\%\$/), M = 100 * m[1], VP = M * m[2] / 100, FP = (10000 - M) * m[3] / 100, lu = (t) => num(grab(t, /(?:=|\\approx) ([\d{},]+)\$/)[1]), eg = (x) => (t) => proche(lu(t) * 10000, x);
    return premiereFausse(q, [eg(VP), eg(FP), eg(VP + FP), (t) => Math.abs(lu(t) - VP / (VP + FP)) <= 0.0050001]);
  }
});

// ===================================================================== veto-12
const phi12 = (z) => 0.5 + simpson((t) => Math.exp(-t * t / 2), 0, z, 400) / Math.sqrt(2 * Math.PI);
/** Φ(a) ≈ v donné dans l'énoncé, contrôlé par intégration ; renvoie une fonction qui arrondit à partir des valeurs données */
const phiDonne = (q) => { const m = grab(q.statement, /\\Phi\(([\d{},]+)\) \\approx ([\d{},]+)\$/), a = num(m[1]), v = num(m[2]); if (Math.abs(phi12(a) - v) > 0.0000501) throw new Error('Φ(' + a + ')'); return (x) => { const k = Math.round(phi12(Math.abs(x)) * 1e4) / 1e4; if (Math.abs(Math.abs(x) - a) > 1e-9 && x !== 0) throw new Error('valeur de Φ non donnée : ' + x); return x === 0 ? 0.5 : x < 0 ? 1 - k : k; }; };
const repart = (q) => { const m = grab(q.statement, /Sur \$(.+?)\$, sa fonction de répartition est \$F\(x\) = (.+?)\$/); return { F: (x) => val(m[2], { x }), a: +grab(m[1], /\[(\d+)/)[1] }; };
Object.assign(SG, {
  'veto-12 | Lire une probabilité sur la courbe d\'une densité': (q) => {
    const e = etiquette(q); if (/morceaux/.test(e)) { const h = [...e.matchAll(/([\d,]+) de (\d) à (\d)/g)].map((m) => +m[1].replace(',', '.')), m = grab(q.statement, /P\((\d) \\le X \\le (\d)\)/); if (Math.abs(h.reduce((a, b) => a + b) - 1) > 1e-9) throw new Error('aire'); return arr8(h.reduce((s, x, i) => s + (i >= m[1] && i < m[2] ? x : 0), 0)); }
    const m = grab(e, /\((\d+) ; h\) et \((\d+) ; 0\)/), p = +m[1], b = +m[2], f = (t) => (t <= p ? t / p : (b - t) / (b - p)), I = (u, v) => (u < p && p < v ? simpson(f, u, p, 20) + simpson(f, p, v, 20) : simpson(f, u, v, 20)), c = grab(q.statement, /P\(X \\(le|ge) (\d+)\)/); return frac((c[1] === 'le' ? I(0, +c[2]) : I(+c[2], b)) / I(0, b), 2000);
  },
  'veto-12 | Probabilité avec une fonction de répartition': (q) => { const { F } = repart(q), m = grab(q.statement, /P\((\d+) \S+ X \S+ (\d+)\)/), v = F(+m[2]) - F(+m[1]), d = (x) => (F(x + 1e-4) - F(x - 1e-4)) / 2e-4; if (!proche(simpson(d, +m[1], +m[2], 200), v, 1e-5)) throw new Error('intégrale de la densité'); return frac(v, 100000); },
  'veto-12 | Trouver un seuil avec une fonction de répartition': (q) => { const { F, a } = repart(q), m = grab(q.statement, /P\(X (>|\\le) x\) = (.+?)\$/), p = m[1] === '>' ? 1 - num(m[2]) : num(m[2]); let u = a, v = 1000; for (let k = 0; k < 80; k++) { const w = (u + v) / 2; if (F(w) < p) u = w; else v = w; } return Math.round(u * 1e6) / 1e6; },
  'veto-12 | Utiliser la symétrie de la loi normale': (q) => { const P = phiDonne(q), s = grab(q.statement, /approchée de \$P\((.+?)\)\$/)[1].replace(/\{,\}/g, '.'); let m; const R = (x) => Math.round(x * 1e4) / 1e4; if ((m = s.match(/^-([\d.]+) \\le Z \\le ([\d.]+)$/))) return R(P(+m[2]) - P(-m[1])); if ((m = s.match(/^Z \\le -([\d.]+)$/))) return R(P(-m[1])); if ((m = s.match(/^\|Z\| \\ge ([\d.]+)$/))) return R(P(-m[1]) + 1 - P(+m[1])); m = grab(s, /^0 \\le Z \\le ([\d.]+)$/); return R(P(+m[1]) - P(0)); },
  'veto-12 | Survie exponentielle sans calculatrice': (q) => { const m = grab(q.statement, /P\(X > (\d+)\) = (.+?)\$/), l = -Math.log(num(m[2])) / m[1], c = grab(q.statement, /Calcule \$P\(X (>|\\le) (\d+)\)/), s = Math.exp(-l * c[2]); return frac(c[1] === '>' ? s : 1 - s, 2000); },
  'veto-12 | Combinaison de deux variables normales': (q) => { // quadrature à trois points, exacte pour les moments d'ordre 1 et 2
    const m = [...q.statement.matchAll(/\\mathcal\{N\}\((\d+), (\d+)\)/g)].map((x) => [+x[1], Math.sqrt(+x[2])]), e = grab(q.statement, /Alors \$(.+?)\$ suit/)[1], N = [[-Math.sqrt(3), 1 / 6], [0, 2 / 3], [Math.sqrt(3), 1 / 6]]; let s = 0, t = 0;
    for (const [a, u] of N) for (const [b, v] of N) { const z = val(e, { X: m[0][0] + a * m[0][1], Y: m[1][0] + b * m[1][1] }); s += u * v * z; t += u * v * z * z; } return `(${arr8(s)} ; ${Math.round((t - s * s) * 1e4) / 1e4})`;
  },
  'veto-12 | Programme : compter les rejets d\'un test': (q) => appel(q, grab(q.statement, /renvoie (rejets\(.+?\)) \?/)[1]),
  'veto-12 | Comparer deux variables normales': (q) => { const P = phiDonne(q), m = grab(q.statement, /\\mathcal\{N\}\(([\d{},]+), (\d+)\^2\)[\s\S]*\\mathcal\{N\}\(([\d{},]+), (\d+)\^2\)/), d = num(m[1]) - num(m[3]), s = Math.hypot(+m[2], +m[4]), sup = /P\(X > Y\)/.test(q.statement); return Math.round(P((sup ? 1 : -1) * Math.round(d / s * 1e6) / 1e6) * 1e4) / 1e4; },
  'veto-12 | Loi d\'une fonction d\'une variable à densité': (q) => { // quantile p de X où g(X) atteint le seuil, par dichotomie
    const E = q.statement.match(/\\mathcal\{E\}\((\d)\)/), U = q.statement.match(/\\mathcal\{U\}\(\[0 ; (\d+)\]\)/), u = grab(q.statement, /Y = (.+?)\$/)[1], y = num(grab(q.statement, /Y \\le (.+?)\\right/)[1]), X = (p) => (E ? -Math.log(1 - p) / E[1] : p * U[1]), g = u === 'e^X' ? Math.exp : u === 'e^{-X}' ? (x) => Math.exp(-x) : Math.sqrt;
    let a = 0, b = 1; const dec = u === 'e^{-X}'; for (let k = 0; k < 60; k++) { const c = (a + b) / 2, ok = g(X(c)) <= y; if (ok !== dec) a = c; else b = c; } return frac(dec ? 1 - a : a, 3000);
  },
  'veto-12 | Médiane et quantiles d\'une densité': (q) => { const f = grab(q.statement, /f\(t\) = (.+?)\\,e\^\{-t\^2\/(\d+)\}/), p = num(grab(q.statement, /P\(T \\le m\) = (.+?)\$/)[1]), d = (t) => val(f[1], { t }) * Math.exp(-t * t / f[2]); let a = 0, b = 30; for (let k = 0; k < 45; k++) { const c = (a + b) / 2; if (simpson(d, 0, c, 300) < p) a = c; else b = c; } return Math.round(a * a / Math.LN2 * 1e4) / 1e4; },
  'veto-12 | Taille minimale pour rejeter l\'hypothèse': (q) => { const m = grab(q.statement, /m_0 = (\d+)\$[\s\S]*overline x = ([\d{},]+)\$[\s\S]*s = ([\d{},]+)\$[\s\S]*seuil de \$(\d)/), z = m[4] === '5' ? 1.96 : 2.58; for (let n = 2; n < 5000; n++) if (Math.abs(num(m[2]) - m[1]) / (num(m[3]) / Math.sqrt(n)) > z + 1e-9) return n; throw new Error('n'); },
  'veto-12 | Somme de deux durées uniformes': (q) => { const m = grab(q.statement, /P\\left\(S (>|\\le) (.+?)\\right/), s = num(m[2]), f = (x) => Math.max(0, Math.min(1, s - x)), cut = Math.max(0, s - 1), fin = Math.min(1, s), v = cut + simpson(f, cut, fin, 200); return frac(m[1] === '>' ? 1 - v : v, 2000); }, // P(Y ≤ s - x) intégré en x
  'veto-12 | Densités, théorèmes limites et tests : juger des affirmations': (q) => multi(q, [
    [/^Une densité/, true], [/P\(X = a\) = 0/, true], [/médiane/, true], [/multiplie par \$4\$/, true], [/seuil de \$1\\,/, true], [/\$-X/, true],
    [/50, 16/, false], [/ne rejette pas/, false], [/\[0 ; 2\]/, false], [/\\sigma\(X \+ Y\)/, false], [/théorème central limite/, false], [/^Au seuil/, false]]),
  'veto-12 | Ordonner une preuve : le minimum de deux lois exponentielles': (q) => ordre(q, [/^Soit/, /^Par indépendance/, /^On remplace/, /^On passe/, /^Pour \$x < 0/]),
  'veto-12 | Ordonner une preuve : la loi faible des grands nombres': (q) => ordre(q, [/^Par linéarité/, /^Par indépendance/, /^Avec cette/, /^Ce majorant/, /^Une probabilité/]),
  'veto-12 | Ordonner une preuve : l\'absence de mémoire de la loi exponentielle': (q) => ordre(q, [/^On calcule/, /^Par définition/, /^Comme/, /^On remplace/, /^C'est/]),
  'veto-12 | Trouver l\'erreur : un test de conformité à la moyenne': (q) => {
    const m = grab(q.statement, /m_0 = (\d+)\$.*n = (\d+)\$.*overline x = ([\d{},]+)\$.*s = ([\d{},]+)\$/), e = num(m[4]) / Math.sqrt(+m[2]), t = (num(m[3]) - m[1]) / e, lu = (s) => num(grab(s, /= (-?[\d{},]+)\$/)[1]);
    return premiereFausse(q, [(s) => proche(lu(s), e), (s) => proche(lu(s), t), (s) => /ne rejette pas/.test(s) === (Math.abs(t) <= 1.96)]);
  }
});

// ===================================================================== veto-13
const moy = (l) => l.reduce((s, x) => s + x, 0) / l.length;
const cov = (x, y) => moy(x.map((a, i) => (a - moy(x)) * (y[i] - moy(y))));
/** Points « (x ; y) » d'un texte, en deux listes */
const nuage = (s) => { const P = [...s.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]); return [P.map((p) => p[0]), P.map((p) => p[1])]; };
Object.assign(SG, {
  'veto-13 | Calculer un résidu': (q) => { const d = grab(q.statement, /est \$y = (.+?)\$/)[1], x = +grab(q.statement, /À \$(\d+)\$ semaines/)[1], yc = val(d, { x }), m = q.statement.match(/résidu de \$(.+?)\$/); return arr8(m ? yc + num(m[1]) : num(grab(q.statement, /pèse \$(.+?)\$/)[1]) - yc); },
  'veto-13 | Écarts à la moyenne': (q) => { const m = grab(q.statement, /moyenne \$(\d+)\$[\s\S]*sont : \$(.+?)\$/), e = m[2].split(/\\ ;\\ /).map((x) => num(x)), ok = suiteEntiers(-100, 200).filter((v) => Math.abs(moy(e.map((d) => d + +m[1]).concat(v)) - m[1]) < 1e-9); return /dernière valeur de la série/.test(q.statement) ? ok[0] : ok[0] - m[1]; },
  'veto-13 | Lire un nuage de points': (q) => { const [x, y] = nuage(etiquette(q)); return /covariance/.test(q.statement) ? arr8(moy(x.map((a, i) => a * y[i])) - moy(x) * moy(y)) : `(${moy(x)} ; ${moy(y)})`; },
  'veto-13 | Histogramme à classes inégales': (q) => { const c = [...etiquette(q).matchAll(/De (\d+) à (\d+) ans : hauteur (\d+)/g)].map((m) => m.slice(1).map(Number)), m = q.statement.match(/entre \$(\d+)\$ et \$(\d+)\$ ans/); let s = 0; for (const [a, b, h] of c) for (let t = a; t < b; t++) if (!m || (t >= m[1] && t < m[2])) s += h; return s; },
  'veto-13 | Programme : compter les décalages d\'un tri': (q) => appel(q, grab(q.statement, /renvoie (decalages\(.+?\)) \?/)[1]),
  'veto-13 | Programme : que mesure cette fonction ?': (q) => appel(q, grab(q.statement, /renvoie ([fgh]\(.+?\)) \?/)[1]),
  'veto-13 | Programme : recherche dans une liste triée': (q) => { const m = q.statement.match(/renvoie (tours\(.+?\)) \?/); if (m) return appel(q, m[1]); const n = num(grab(q.statement, /contient \$(.+?)\$ masses/)[1]), f = lance(programme(q)).tours, L = suiteEntiers(1, n), c = []; for (let x = 0; x <= 40; x++) c.push(f(L, n - x + 0.5), f(L, x + 0.5)); return Math.max(...c); },
  'veto-13 | Somme des carrés des résidus': (q) => { // nuage construit avec la variance et la corrélation données
    const m = grab(q.statement, /Sur \$(\d+)\$ animaux, la variance de \$y\$ est \$s_y\^2 = (\d+)\$/), n = +m[1], v = +m[2], E = (r) => { const x = suiteEntiers(1, n).map((i) => Math.cos(2 * Math.PI * i / n)), z = suiteEntiers(1, n).map((i) => Math.sin(2 * Math.PI * i / n)), y = x.map((a, i) => (r * a + Math.sqrt(1 - r * r) * z[i]) * Math.sqrt(2 * v)), a = cov(x, y) / cov(x, x), b = moy(y) - a * moy(x); return y.reduce((s, t, i) => s + (t - a * x[i] - b) ** 2, 0); };
    const r = q.statement.match(/\$r = (-?[\d{},]+)\$/); if (r) return Math.round(E(num(r[1])) * 1e6) / 1e6; const S = num(grab(q.statement, /résidus vaut \$(.+?)\$/)[1]); let a = 0, b = 1; for (let k = 0; k < 60; k++) { const c = (a + b) / 2; if (E(c) > S) a = c; else b = c; } return Math.round(a * 1e6) / 1e6 * (/décroissante/.test(q.statement) ? -1 : 1);
  },
  'veto-13 | Linéariser un modèle d\'enzyme': (q) => { const d = grab(q.statement, /carrés est \$y = (.+?)\$/)[1], v = (s) => 1 / val(d, { x: 1 / s }), V = v(1e12); let a = 1e-6, b = 1e6; for (let k = 0; k < 200; k++) { const c = (a + b) / 2; if (v(c) < V / 2) a = c; else b = c; } return `(${Math.round(V * 1e4) / 1e4} ; ${Math.round(a * 1e4) / 1e4})`; }, // V : vitesse limite ; K : moitié de V
  'veto-13 | Retrouver deux valeurs effacées': (q) => { const m = grab(q.statement, /petits : \$(.+?)\$, et.*valeurs est \$(\d+)\$ et leur variance est \$(.+?)\$/), c = m[1].split(/\\ ;\\ /).map((x) => num(x)), ok = []; for (let a = -30; a <= 60; a++) for (let b = a + 1; b <= 60; b++) { const l = c.concat(a, b); if (Math.abs(moy(l) - m[2]) < 1e-9 && Math.abs(cov(l, l) - num(m[3])) < 1e-9) ok.push(`(${a} ; ${b})`); } if (ok.length !== 1) throw new Error('solutions ' + ok); return ok[0]; },
  'veto-13 | Ajouter une observation égale à la moyenne': (q) => { const n = +grab(q.statement, /série de \$(\d+)\$/)[1], V = +(q.statement.match(/variance \$(\d+)\$/) || grab(q.statement, /s_\{xy\} = (\d+)\$/))[1], x = suiteEntiers(1, n), k = Math.sqrt(V / cov(x, x)), l = x.map((t) => t * k); l.push(moy(l)); return frac(cov(l, l), 100); },
  'veto-13 | Statistique descriptive : juger des affirmations': (q) => multi(q, [
    [/^La somme des écarts/, true], [/^Si on ajoute/, true], [/point moyen/, true], [/^Si \$s_x = 0/, true], [/grammes/, true], [/\$9\$ valeurs/, true],
    [/^Si \$r = 0\$/, false], [/multiplie/, false], [/0\{,\}95/, false], [/toujours proches/, false], [/prévoir/, false], [/histogramme/, false]]),
  'veto-13 | Ordonner une preuve : moyenne et variance après un changement d\'unité': (q) => ordre(q, [/^On calcule/, /^On en déduit/, /^On élève/, /^Le facteur/, /^On prend/]),
  'veto-13 | Ordonner une preuve : la seconde formule de la covariance': (q) => ordre(q, [/^On part/, /^On développe/, /^On fait la moyenne/, /^On reconnaît/, /^Il reste/]),
  'veto-13 | Ordonner une preuve : le coefficient de corrélation est entre −1 et 1': (q) => ordre(q, [/^On pose/, /^On traduit/, /^On applique/, /^On divise/, /^Le membre/]),
  'veto-13 | Trouver l\'erreur : la droite des moindres carrés': (q) => {
    const [x, y] = nuage(q.statement.split('Un étudiant')[0]), a = cov(x, y) / cov(x, x), lu = (t) => num(grab(t, /= (-?[\d{},]+)\$/)[1]), eg = (v) => (t) => proche(lu(t), v);
    return premiereFausse(q, [eg(moy(x.map((c, i) => c * y[i]))), eg(cov(x, y)), eg(a), eg(moy(y) - a * moy(x))]);
  }
});

module.exports = net(SG);
