'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL2.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils : sup_tools.js.
 */
const { matrices, grab, num, ordre, multi, rang, det, produit, simpson } = require('./sup_tools');

// ---------------------------------------------------------------- lecture d'un énoncé
/** Déterminants écrits avec des barres, avec le signe placé devant */
const barres = (s) => [...s.matchAll(/(-?)\\begin\{vmatrix\}([\s\S]*?)\\end\{vmatrix\}/g)].map((m) => ({ s: m[1] ? -1 : 1, M: m[2].split('\\\\').map((l) => l.split('&').map(num)) }));
/** Matrices dont certains coefficients contiennent une lettre : fonction de la valeur de cette lettre */
const matLettre = (s, lettre) => [...s.matchAll(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g)].map((m) => (v) => m[1].split('\\\\').map((l) => l.split('&').map((c) => (c.trim() === lettre ? v : num(c)))));
/** Coordonnées « (1, -2, 3) » qui suivent un nom */
const vecteur = (s, nom) => grab(s, new RegExp(nom + String.raw` = \(([^()]*)\)`))[1].split(',').map(num);
/** Coefficients d'une expression du premier degré « 2x - y + 3 » ; la clé '' donne le terme constant */
const coefs = (s, lettres) => {
  const out = lettres.map(() => 0); let cst = 0;
  (s.replace(/\s/g, '').replace(/_\{k\+1\}/g, '_{k1}').match(/[+-]?[^+-]+/g) || []).forEach((t) => {
    const m = t.match(/^([+-]?)(\d*)(.*)$/), k = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    if (!m[3]) { cst += k; return; }
    const i = lettres.indexOf(m[3].replace('_{k1}', '_{k+1}'));
    if (i < 0) throw new Error(`terme non lu : ${t} dans ${s}`);
    out[i] += k;
  });
  out.cst = cst; return out;
};
const tuple = (l) => `(${l.join(';')})`;
const appl = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const moins = (A, l) => A.map((row, i) => row.map((x, j) => x - (i === j ? l : 0)));
const essais = (f, a = -60, b = 60) => { const out = []; for (let i = a; i <= b; i++) if (f(i)) out.push(i); return out; };
const seul = (l) => { if (l.length !== 1) throw new Error('solutions trouvées : ' + l); return l[0]; };
/** Résolution d'un système carré par élimination en flottants, puis arrondi en fraction */
const resoudre = (A, b) => {
  const M = A.map((l, i) => [...l, b[i]]), n = M.length;
  for (let c = 0; c < n; c++) {
    let p = c; for (let i = c; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (Math.abs(M[p][c]) < 1e-9) throw new Error('système singulier');
    [M[c], M[p]] = [M[p], M[c]];
    for (let i = 0; i < n; i++) if (i !== c) { const f = M[i][c] / M[c][c]; M[i] = M[i].map((x, j) => x - f * M[c][j]); }
  }
  return M.map((l, i) => l[n] / l[i]);
};
const frac = (x) => { for (let d = 1; d <= 5000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const fracs = (l) => tuple(l.map(frac));
/** QCM : [expression de l'énoncé, expression de la bonne option] ; renvoie l'indice de l'option */
const choix = (q, table) => {
  const t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = q.options.map((o, i) => [o, i]).filter(([o]) => t[0][1].test(o));
  if (hit.length !== 1) throw new Error(`option reconnue ${hit.length} fois`);
  return hit[0][1];
};
/** Valeurs propres entières distinctes d'une matrice, par essais */
const spectre = (A) => essais((l) => det(moins(A, l)) === 0, -40, 40);
/** Matrice de u sur R_2[X], u(P) = aP + (bX + c)P', par ses valeurs en 0, 1 et 2 et non par les coefficients */
const matPoly = (a, b, c) => {
  const pts = [0, 1, 2], V = pts.map((x) => [1, x, x * x]);
  const cols = [[(x) => 1, () => 0], [(x) => x, () => 1], [(x) => x * x, (x) => 2 * x]].map(([p, dp]) => resoudre(V, pts.map((x) => a * p(x) + (b * x + c) * dp(x))).map((y) => Math.round(y)));
  return [0, 1, 2].map((i) => cols.map((k) => k[i]));
};

const DET = {
  'L2-DET | Aire d\'un parallélogramme': (q) => {
    const u = vecteur(q.statement, 'u'), v = vecteur(q.statement, 'v'), p = (a, b) => a[0] * b[0] + a[1] * b[1];
    return Math.sqrt(p(u, u) * p(v, v) - p(u, v) ** 2); // formule de Gram, sans déterminant
  },
  'L2-DET | Signature d\'une permutation': (q) => {
    const s = grab(q.statement, /images : \$\(([^)]*)\)/)[1].split(',').map(num), t = s.slice(); let n = 0;
    for (let k = 0; k < t.length; k++) for (let i = 0; i + 1 < t.length; i++) if (t[i] > t[i + 1]) { [t[i], t[i + 1]] = [t[i + 1], t[i]]; n++; } // tri à bulles
    const vu = new Set(); let c = 0;
    s.forEach((_, i) => { if (vu.has(i)) return; c++; for (let j = i; !vu.has(j); j = s[j] - 1) vu.add(j); });
    return tuple([n, (s.length - c) % 2 ? -1 : 1]); // signature par les cycles
  },
  'L2-DET | Coefficient manquant d\'une matrice triangulaire': (q) => {
    const M = matLettre(q.statement, 'x')[0], d = num(grab(q.statement, /\\det\(A\) = (-?\d+)/)[1]);
    return seul(essais((x) => det(M(x)) === d));
  },
  'L2-DET | Déterminant lu sur un quadrillage': (q) => {
    const [u, v] = [...q.statement.matchAll(/arrive au point \(([^)]*)\)/g)].map((m) => m[1].split(',').map(num));
    // aire signée du triangle (0, u, v), doublée
    return (0 * (u[1] - v[1]) + u[0] * (v[1] - 0) + v[0] * (0 - u[1]));
  },
  'L2-DET | Déterminant triangulaire par blocs': (q) => det(matrices(q.statement)[0]),
  'L2-DET | Famille liée : trouver le paramètre': (q) => {
    const u = vecteur(q.statement, 'u'), v = vecteur(q.statement, 'v'), w = grab(q.statement, /\$w = \(([^()]*)\)/)[1].split(',').map((x) => x.trim());
    return seul(essais((t) => rang([u, v, w.map((x) => (x === 't' ? t : num(x)))]) < 3));
  },
  'L2-DET | Trouver l\'erreur : calcul d\'un déterminant par le pivot': (q) => {
    const vrai = det(matrices(q.statement)[0]), l = barres(q.statement).map((b) => b.s * det(b.M));
    l.push(num(grab(q.statement, /\*\*Ligne 4\*\* : [^\n]*= (-?\d+)\$/)[1]));
    if (l.length !== 4) throw new Error('lignes non lues');
    return l.findIndex((x) => x !== vrai) + 1;
  },
  'L2-DET | Déterminant tridiagonal par récurrence': (q) => {
    const [a, b, c] = grab(q.statement, /suivant : \$(-?\d+)\$ sur la diagonale, \$(-?\d+)\$ juste au-dessus, \$(-?\d+)\$ juste au-dessous/).slice(1).map(num), n = +grab(q.statement, /Calculer \$D_\{(\d)\}/)[1];
    return det([...Array(n)].map((_, i) => [...Array(n)].map((_, j) => (i === j ? a : j === i + 1 ? b : i === j + 1 ? c : 0))));
  },
  'L2-DET | Déterminant d\'un endomorphisme de polynômes': (q) => {
    const m = grab(q.statement, /u\(P\) = (-?\d*)P \+ \(([^)]*)\)P'/), [b] = [coefs(m[2], ['X'])];
    return det(matPoly(m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b[0], b.cst));
  },
  'L2-DET | Endomorphisme de polynômes non bijectif': (q) => {
    const b = coefs(grab(q.statement, /\\alpha P \+ \(([^)]*)\)P'/)[1], ['X']);
    return tuple(essais((a) => det(matPoly(a, b[0], b.cst)) === 0, -20, 20));
  },
  'L2-DET | Discuter un système selon un paramètre': (q) => {
    const a = num(grab(q.statement, /x \+ my = (\d+)/)[1]), m = grab(q.statement, /mx \+ (\d+)y = (-?\d+)/), k = +m[1], c = num(m[2]);
    const sing = essais((t) => k - t * t === 0), inf = sing.filter((t) => rang([[1, t, a], [t, k, c]]) === 1);
    return tuple([seul(inf), seul(sing.filter((t) => !inf.includes(t)))]);
  },
  'L2-DET | Déterminants : juger des affirmations': (q) => multi(q, [
    [/A\^2 = I_n/, true], [/colonnes de \$A\$ sont liées/, true], [/^Deux matrices semblables/, true], [/coefficients entiers et si/, true], [/^\$\\det\(AB\)/, true],
    [/^\$\\det\(A \+ B\)/, false], [/^\$\\det\(-A\)/, false], [/^Si \$\\det\(A\) = \\det\(B\)/, false], [/2L_1 \+ L_2/, false], [/coefficients de \$A\$ sont non nuls/, false]
  ]),
  'L2-DET | Ordonner une preuve : échanger deux vecteurs change le signe': (q) => ordre(q, [/est alternée/, /^On développe/, /quatre termes/, /^On isole/]),
  'L2-DET | Ordonner une preuve : formules de Cramer': (q) => ordre(q, [/s'écrit avec les colonnes/, /^On remplace \$B\$/, /^On sort la somme/, /dernière somme/, /^\$A\$ est inversible/]),
  'L2-DET | Ordonner une preuve : matrice antisymétrique de taille impaire': (q) => ordre(q, [/^Par hypothèse/, /^À gauche/, /^Comme \$n\$ est impair/, /^Donc \$2/]),
  'L2-DET | Ordonner une preuve : un déterminant non nul pour une matrice inversible': (q) => ordre(q, [/^\$A\$ est inversible/, /^On prend/, /^Le déterminant d'un produit/, /^Un produit égal/])
};

const RED1 = {
  'L2-RED1 | Reconnaître les vecteurs propres': (q) => { const A = matrices(q.statement)[0]; return multi(q, (t) => { const x = matrices(t)[0].map((l) => l[0]), y = appl(A, x); return x.some(Boolean) && x[0] * y[1] === x[1] * y[0]; }); },
  'L2-RED1 | Seconde valeur propre avec la trace': (q) => {
    const [A] = matrices(q.statement), a = +grab(q.statement, /valeur propre \$(-?\d+)\$/)[1], out = spectre(A);
    if (!out.includes(a) || out.length !== 2) throw new Error('racines ' + out);
    return out.find((l) => l !== a);
  },
  'L2-RED1 | Paramètre pour une valeur propre donnée': (q) => { const A = matLettre(q.statement, 't')[0], l = num(grab(q.statement, /le nombre \$(-?\d+)\$/)[1]); return seul(essais((t) => rang(moins(A(t), l)) < 2)); },
  'L2-RED1 | Lire une valeur propre sur une figure': (q) => {
    const c = [...q.statement.matchAll(/bleu va de l'origine au point \(([^)]*)\) et son image rouge va de l'origine au point \(([^)]*)\)/g)].map((m) => [m[1], m[2]].map((s) => s.split(',').map(num)));
    if (c.length !== 3) throw new Error('figure non lue');
    // même direction : même angle modulo π ; rapport des longueurs avec le signe
    const p = c.filter(([x, y]) => { const a = (Math.atan2(y[1], y[0]) - Math.atan2(x[1], x[0])) / Math.PI; return proche(a, Math.round(a)); });
    const [x, y] = seul(p); return (x[0] * y[0] + x[1] * y[1] > 0 ? 1 : -1) * Math.hypot(...y) / Math.hypot(...x);
  },
  'L2-RED1 | Rang imposé par la diagonalisabilité': (q) => {
    const fs = [...grab(q.statement, /\\chi_A = ([^$]*)\$/)[1].matchAll(/(?:\(X ([+-]) (\d+)\)|X)(?:\^(\d))?/g)].map((m) => [m[2] ? (m[1] === '-' ? 1 : -1) * m[2] : 0, +(m[3] || 1)]);
    const D = fs.flatMap(([l, m]) => Array(m).fill(l)), M = D.map((x, i) => D.map((_, j) => (i === j ? x : 0))); // matrice diagonale semblable
    const c = grab(q.statement, /rang de \$A(?: ([+-]) (\d*)I_\d)?\$/), l = c[1] ? (c[1] === '-' ? 1 : -1) * (c[2] || 1) : 0;
    return rang(moins(M, l));
  },
  'L2-RED1 | Diagonalisable selon un paramètre': (q) => {
    const A = matLettre(q.statement, 't')[0], sp = spectre(A(0));
    return seul(essais((t) => sp.reduce((s, l) => s + 3 - rang(moins(A(t), l)), 0) === 3));
  },
  'L2-RED1 | Choisir le bon critère de diagonalisabilité': (q) => {
    const A = matrices(q.statement)[0], sp = spectre(A), d = sp.map((l) => 3 - rang(moins(A, l)));
    // multiplicité d'une racine l : nullité de (A - l)^3
    const m = sp.map((l) => { const B = moins(A, l); return 3 - rang(produit(B, produit(B, B))); }), tot = m.reduce((a, b) => a + b, 0);
    const re = tot < 3 ? /n'est pas scindé/ : sp.length === 3 ? /trois racines réelles/ : d.every((x, i) => x === m[i]) ? /de dimension \$2\$/ : /de dimension \$1\$/;
    return q.options.findIndex((o) => re.test(o));
  },
  'L2-RED1 | Valeurs propres d\'un endomorphisme de polynômes': (q) => {
    const m = grab(q.statement, /u\(P\) = \(([^)]*)\)P'(?: ([+-]) (\d*)P)?\$/), f = coefs(m[1], ['X']), b = m[2] ? (m[2] === '-' ? -1 : 1) * (m[3] || 1) : 0;
    return tuple(spectre(matPoly(b, f[0], f.cst)));
  },
  // Chaque affirmation est reconnue par son texte ; valeur de vérité établie à part (démonstration ou contre-exemple connu)
  'L2-RED1 | Diagonalisation : juger des affirmations': (q) => multi(q, [
    [/^Si \$\\chi_A\$ a \$n\$ racines distinctes/, true], [/^\$0\$ est une valeur propre/, true], [/alors \$A\^2\$ est diagonalisable/, true],
    [/semblables ont le même polynôme/, true], [/spectre d'une matrice triangulaire/, true],
    [/^Si \$A\$ est diagonalisable, alors \$\\chi_A\$ a/, false], [/^Si \$\\chi_A\$ est scindé/, false], [/^La somme de deux/, false],
    [/^Le vecteur nul/, false], [/^Toute matrice réelle/, false]
  ]),
  'L2-RED1 | Trouver l\'erreur : diagonaliser une matrice de taille 2': (q) => {
    const m = matrices(q.statement), A = m[0], [u, v, P, D] = m.slice(1), chi = coefs(grab(q.statement, /\*\*Ligne 1\*\* : \$\\chi_A = ([^$]*)\$/)[1], ['X^2', 'X']);
    if ([1, 2, 3].some((x) => x * x * chi[0] + chi[1] * x + chi.cst !== det(moins(A, x)))) return 1;
    const [a, b] = grab(q.statement, /sont \$(-?\d+)\$ et \$(-?\d+)\$/).slice(1).map(num);
    if (det(moins(A, a)) || det(moins(A, b))) return 2;
    const ok = (w, l) => (w[0][0] || w[1][0]) && String(produit(A, w)) === String(w.map((c) => [l * c[0]]).map((c) => [c[0] + 0]));
    if (!ok(u, a)) return 3;
    if (!ok(v, b)) return 4;
    return String(produit(A, P)) === String(produit(P, D)) ? 0 : 5;
  },
  'L2-RED1 | Ordonner une preuve : deux vecteurs propres sont libres': (q) => ordre(q, [/^Soient \$a\$ et \$b\$/, /^On applique/, /^On retranche/, /on en déduit \$a = 0\$/, /^Il reste/]),
  'L2-RED1 | Ordonner une preuve : matrice à une seule valeur propre': (q) => ordre(q, [/^\$A\$ est diagonalisable/, /coefficients diagonaux/, /^Ainsi/, /^On sort/]),
  'L2-RED1 | Ordonner une preuve : la multiplicité géométrique est au plus l\'algébrique': (q) => ordre(q, [/^On choisit une base/, /^Dans cette base/, /triangulaire par blocs/, /^On lit/]),
  'L2-RED1 | Suite récurrente : calcul par les vecteurs propres': (q) => {
    const m = matrices(q.statement), A = m[0], k = +grab(q.statement, /coordonnée de \$X_\{(\d+)\}/)[1];
    let X = m[3];
    for (let i = 0; i < k; i++) X = produit(A, X); // simulation directe
    return X[0][0];
  },
  'L2-RED1 | Suite récurrente d\'ordre 2': (q) => {
    const s = q.statement, u0 = num(grab(s, /u_0 = (-?\d+)/)[1]), u1 = num(grab(s, /u_1 = (-?\d+)/)[1]), c = coefs(grab(s, /u_\{k\+2\} = ([^$]*)\$/)[1], ['u_{k+1}', 'u_k']);
    const [x, y] = grab(s, /\\alpha\\,\(?(-?\d+)\)?\^k \+ \\beta\\,\(?(-?\d+)\)?\^k/).slice(1).map(num), u = [u0, u1];
    for (let i = 2; i < 8; i++) u[i] = c[0] * u[i - 1] + c[1] * u[i - 2];
    const ok = []; // α et β cherchés parmi les entiers, contrôlés sur huit termes
    for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) if (u.every((t, k) => t === a * x ** k + b * y ** k)) ok.push([a, b]);
    return tuple(seul(ok));
  },
  'L2-RED1 | Retrouver une matrice par ses éléments propres': (q) => {
    const x = vecteur(q.statement, 'x'), y = vecteur(q.statement, 'y'), [a, b] = [...q.statement.matchAll(/valeur propre \$(-?\d+)\$/g)].map((m) => num(m[1]));
    // deux équations par ligne de A
    return tuple([0, 1].flatMap((i) => resoudre([x, y], [a * x[i], b * y[i]]).map((t) => Math.round(t) + 0)));
  }
};

const N2 = String.raw`\\begin\{pmatrix\} 0 & 1 \\\\ 0 & 0`;
const RED2 = {
  'L2-RED2 | Remplacer X par une matrice': (q) => {
    const A = matrices(q.statement.split('On note')[0])[0], c = coefs(grab(q.statement, /P = ([^$]*)\$/)[1], ['X^2', 'X']), A2 = produit(A, A);
    return tuple(A.flatMap((l, i) => l.map((x, j) => c[0] * A2[i][j] + c[1] * x + (i === j ? c.cst : 0))));
  },
  'L2-RED2 | Polynôme minimal d\'une matrice diagonale': (q) => {
    const d = grab(q.statement, /diag\}\(([^)]*)\)/)[1].split(',').map(num), ok = [];
    for (let b = -12; b <= 12; b++) for (let c = -30; c <= 30; c++) if (d.every((x) => x * x + b * x + c === 0)) ok.push([b, c]);
    return tuple(seul(ok));
  },
  'L2-RED2 | Valeurs propres lues sur une relation': (q) => { const c = coefs(grab(q.statement, /A\^2 = ([^$]*?)\.\$\$/)[1], ['A', 'I_n']); return tuple(essais((x) => x * x === c[0] * x + c[1])); },
  'L2-RED2 | Paramètre pour une matrice nilpotente': (q) => { const A = matLettre(q.statement, 't')[0]; return seul(essais((t) => { const M = A(t); return produit(M, M).flat().every((x) => x === 0); })); },
  'L2-RED2 | Polynôme minimal d\'une matrice de taille 3': (q) => {
    const T = matrices(q.statement)[0], [a, b] = [...grab(q.statement, /\\pi_T = ([^$]*)\$/)[1].matchAll(/\(X ([+-]) (\d+)\)|X/g)].map((m) => (m[2] ? (m[1] === '-' ? 1 : -1) * m[2] : 0)), nul = (M) => M.flat().every((x) => x === 0);
    for (let s = 1; s <= 3; s++) for (let p = 1; p <= s; p++) { let M = moins(T, a); for (let i = 1; i < p; i++) M = produit(M, moins(T, a)); for (let i = 0; i < s - p; i++) M = produit(M, moins(T, b)); if (nul(M)) return tuple([p, s - p]); }
    throw new Error('non trouvé');
  },
  'L2-RED2 | Sous-espace caractéristique et sous-espace propre': (q) => {
    const T = matrices(q.statement)[0], a = num(grab(q.statement, /valeur propre \$(-?\d+)\$/)[1]), B = moins(T, a), B2 = produit(B, B);
    return tuple([4 - rang(produit(B2, B2)), 4 - rang(B)]);
  },
  'L2-RED2 | Décomposer un vecteur avec le lemme des noyaux': (q) => {
    const A = matrices(q.statement)[0], x = vecteur(q.statement, 'x'), m = grab(q.statement, /y \\in \\text\{Ker\}\(A(?: ([+-]) (\d*)I_2)?\)/), a = m[1] ? (m[1] === '-' ? 1 : -1) * (m[2] || 1) : 0, b = A[0][0] + A[1][1] - a;
    // directions propres, puis système
    const dir = (l) => { const B = moins(A, l), r = B.find((k) => k[0] || k[1]); return [r[1], -r[0]]; }, u = dir(a), v = dir(b), s = resoudre([[u[0], v[0]], [u[1], v[1]]], x);
    return tuple(u.map((c) => Math.round(s[0] * c) + 0));
  },
  'L2-RED2 | Partie nilpotente de Dunford': (q) => {
    const A = matrices(q.statement.split('On note')[0])[0], l = seul(spectre(A)), N = moins(A, l);
    if (produit(N, N).flat().some(Boolean)) throw new Error('N non nilpotente');
    return tuple(N.flat());
  },
  'L2-RED2 | Exponentielle par la décomposition de Dunford': (q) => {
    const A = matrices(q.statement)[0], i = +grab(q.statement, /ligne \$(\d)\$/)[1] - 1, l = seul(spectre(A));
    // série de l'exponentielle, en flottants, pour deux valeurs de t
    const e = (t) => { let S = [[1, 0], [0, 1]], P = S; for (let k = 1; k < 60; k++) { P = produit(P, A).map((r) => r.map((x) => x * t / k)); S = S.map((r, a) => r.map((x, b) => x + P[a][b])); } return S[i][i] * Math.exp(-l * t); };
    const b = Math.round(e(0)), a = Math.round(e(1) - b);
    if (!proche(e(0.5), a / 2 + b, 1e-6)) throw new Error('forme');
    return tuple([a, b, l]);
  },
  'L2-RED2 | Puissance par division euclidienne': (q) => {
    const A = matrices(q.statement)[0], k = +grab(q.statement, /A\^\{(\d+)\}/)[1]; let P = [[1, 0], [0, 1]];
    for (let i = 0; i < k; i++) P = produit(P, A);
    const a = P[0][1] / A[0][1], b = P[0][0] - a * A[0][0];
    if (P[1][0] !== a * A[1][0] || P[1][1] !== a * A[1][1] + b) throw new Error('forme');
    return tuple([a, b]);
  },
  'L2-RED2 | Trigonaliser dans une base donnée': (q) => {
    const A = matrices(q.statement.split('On se place')[0])[0], f = [1, 2, 3].map((i) => vecteur(q.statement, 'f_' + i)), P = [0, 1, 2].map((i) => f.map((v) => v[i]));
    const T = f.map((v) => resoudre(P, appl(A, v)).map((x) => Math.round(x) + 0));
    if (T[0][1] || T[0][2] || T[1][2]) throw new Error('non triangulaire');
    return tuple([T[1][0], T[2][0], T[2][1]]);
  },
  'L2-RED2 | Conclure à partir d\'un polynôme annulateur': (q) => {
    const m = grab(q.statement, /telle que \$([^$]*) = 0\$( et \$A \\neq)?/), c = coefs(m[1], ['A^3', 'A^2', 'A', 'I_4']), P = (x) => ((c[0] * x + c[1]) * x + c[2]) * x + c[3], dP = (x) => (3 * c[0] * x + 2 * c[1]) * x + c[2];
    const rac = essais((x) => P(x) === 0, -20, 20), deg = c[0] ? 3 : 2, simples = rac.every((x) => dP(x) !== 0) && rac.length === deg;
    // deg 2 sans racine : aucune valeur propre ; racine double avec A non scalaire : non ; sinon les deux cas existent
    const re = simples ? /^Oui/ : !rac.length || (deg === 2 && m[2]) ? /^Non/ : /^On ne peut pas/;
    return q.options.findIndex((o) => re.test(o));
  },
  'L2-RED2 | Polynômes et réduction : juger des affirmations': (q) => multi(q, [
    [/A\^3 = A/, true], [/ont les mêmes racines/, true], [/^Toute matrice de/, true], [/alors \$A\^n = 0\$/, true], [/est un polynôme en \$A\$/, true],
    [/^Si \$P\(A\) = 0\$/, false], [/^On a toujours/, false], [/trigonalisable est diagonalisable/, false], [/\\exp\(A \+ B\)/, false], [/^Si \$A\^2 = 0\$/, false], [/décomposition de Dunford/, false]
  ]),
  'L2-RED2 | Hypothèse manquante': (q) => choix(q, [
    [/communs à \$A\$ et \$B\$/, /^\$AB = BA/], [/annule un polynôme \$P\$ scindé/, /racines de \$P\$ sont simples/], [/trigonalisable sur/, /est scindé sur/], [/\\oplus/, /premiers entre eux/], [/A = 3I_n/, /^\$A\$ est diagonalisable/]
  ]),
  'L2-RED2 | Ordonner une preuve : valeur propre et polynôme annulateur': (q) => ordre(q, [/^Soit \$\\lambda\$/, /plusieurs fois/, /^On combine/, /^Or \$P\(u\)/, /^Comme \$x/]),
  'L2-RED2 | Ordonner une preuve : le polynôme minimal divise tout annulateur': (q) => ordre(q, [/^On écrit la division/, /^On remplace/, /^Comme/, /^Ainsi/, /^Il reste/]),
  'L2-RED2 | Ordonner une preuve : diagonalisable et nilpotente': (q) => ordre(q, [/^\$N\$ est nilpotente/, /^Toute valeur propre/, /^\$N\$ est diagonalisable/, /^Donc/]),
  'L2-RED2 | Ordonner une preuve : deux endomorphismes qui commutent': (q) => ordre(q, [/^Soit/, /^On calcule/, /^On remplace/, /^Cette égalité/])
};

/** Triplet (α ; β ; γ) d'une formule à trois valeurs : conditions sur 1, X et X^2 */
const formule3 = (q, f) => {
  const a = [...q.statement.matchAll(/\\(?:alpha|beta|gamma)\\,P\((-?\d+)\)/g)].map((m) => num(m[1]));
  if (a.length !== 3) throw new Error('formule non lue');
  return fracs(resoudre([0, 1, 2].map((k) => a.map((x) => x ** k)), [0, 1, 2].map(f)));
};
const DUA = {
  'L2-DUA | Reconnaître une forme linéaire': (q) => multi(q, [
    [/2x - y/, true], [/P\(2\)/, true], [/P'\(1\)/, true], [/\\text\{tr\}/, true], [/tf\(t\)/, true], [/f\(0\) - 3f\(1\)/, true],
    [/x \+ y \+ 1/, false], [/\\mapsto xy/, false], [/\\det/, false], [/f\(t\)\^2/, false], [/\\mapsto P'\$/, false], [/\|x\|/, false]
  ]),
  'L2-DUA | Forme linéaire connue sur une base': (q) => {
    const v = [1, 2, 3].map((i) => num(grab(q.statement, new RegExp(String.raw`\\varphi\(e_${i}\) = (-?\d+)`))[1])), c = coefs(grab(q.statement, /vaut \$\\varphi\(([^)]*)\)/)[1], ['e_1', 'e_2', 'e_3']);
    return produit([v], c.map((x) => [x]))[0][0];
  },
  'L2-DUA | Deux équations d\'un même plan': (q) => {
    const f = coefs(grab(q.statement, /équations \$([^$]*) = 0\$/)[1], ['x', 'y', 'z']), g = coefs(grab(q.statement, /\$ax \+ by ([^$]*) = 0\$/)[1], ['z'])[0], ok = [];
    for (let a = -40; a <= 40; a++) for (let b = -40; b <= 40; b++) if (rang([f, [a, b, g]]) === 1) ok.push([a, b]);
    return tuple(seul(ok));
  },
  'L2-DUA | Lire une forme linéaire sur ses lignes de niveau': (q) => {
    const m = grab(q.statement, /La droite de niveau (\d+) passe par les points \(([^)]*)\) et \(([^)]*)\)/), p = [m[2], m[3]].map((s) => s.split(',').map(num));
    return tuple(resoudre(p, [+m[1], +m[1]]).map((x) => Math.round(x) + 0));
  },
  'L2-DUA | Noyau et rang de la transposée': (q) => {
    const [p, n, k] = ['E', 'F', String.raw`\\text\{Ker\}\\,u`].map((s) => +grab(q.statement, new RegExp(String.raw`\\dim ${s} = (\d+)`))[1]);
    const M = [...Array(n)].map((_, i) => [...Array(p)].map((_, j) => (i === j && i < p - k ? 1 : 0))), tM = M[0].map((_, j) => M.map((l) => l[j])); // matrice modèle de rang p - k
    return tuple([n - rang(tM), rang(tM)]);
  },
  'L2-DUA | Nombre d\'équations d\'un sous-espace': (q) => { const f = ['u', 'v', 'w'].map((s) => vecteur(q.statement, s)); return f[0].length - rang(f); },
  'L2-DUA | Base duale en dimension 3': (q) => {
    const e = [1, 2, 3].map((i) => vecteur(q.statement, 'e_' + i)), k = +grab(q.statement, /On écrit \$e_(\d)/)[1] - 1;
    return tuple(resoudre(e, [0, 1, 2].map((j) => +(j === k))).map((x) => Math.round(x) + 0));
  },
  'L2-DUA | Base antéduale en dimension 3': (q) => {
    const f = [...q.statement.matchAll(/\\varphi_\d\(x, y, z\) & = ([^,.\\]*)/g)].map((m) => coefs(m[1], ['x', 'y', 'z'])), k = +grab(q.statement, /coordonnées de \$f_(\d)/)[1] - 1;
    if (f.length !== 3) throw new Error('formes non lues');
    return tuple(resoudre(f, [0, 1, 2].map((j) => +(j === k))).map((x) => Math.round(x) + 0));
  },
  'L2-DUA | Prévoir une valeur avec trois autres': (q) => { const c = num(grab(q.statement, /\$\$P\((-?\d+)\) = /)[1]); return formule3(q, (k) => c ** k); },
  'L2-DUA | Une dérivée calculée avec trois valeurs': (q) => { const c = num(grab(q.statement, /\$\$P'\((-?\d+)\) = /)[1]); return formule3(q, (k) => (k ? k * c ** (k - 1) : 0)); },
  'L2-DUA | Une intégrale calculée avec trois valeurs': (q) => { const [a, b] = grab(q.statement, /\\int_\{(-?\d+)\}\^\{\\,(-?\d+)\}/).slice(1).map(num); return formule3(q, (k) => simpson((t) => t ** k, a, b, 10)); },
  'L2-DUA | Équations d\'un plan de ℝ⁴': (q) => {
    const u = vecteur(q.statement, 'u'), v = vecteur(q.statement, 'v'), out = [];
    for (const i of [2, 3]) { const ok = []; for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) if (a * u[0] + b * u[1] === u[i] && a * v[0] + b * v[1] === v[i]) ok.push([a, b]); out.push(...seul(ok)); }
    return tuple(out);
  },
  'L2-DUA | Une troisième équation inutile': (q) => {
    const [f, g] = grab(q.statement, /\\begin\{cases\} (.*) = 0 \\\\ (.*) = 0 \\end/).slice(1).map((s) => coefs(s, ['x', 'y', 'z'])), h = coefs(grab(q.statement, /équation \$([^$]*) \+ mz = 0\$/)[1], ['x', 'y', 'z']);
    return seul(essais((m) => rang([f, g, [h[0], h[1], m]]) === 2));
  },
  'L2-DUA | Dualité : juger des affirmations': (q) => multi(q, [
    [/est surjective sur/, true], [/s'annulent en \$x\$/, true], [/^Si \$u\$ est surjective/, true], [/^Si \$F \\subset G/, true], [/de même noyau/, true],
    [/ne dépend que/, false], [/équations linéaires/, false], [/F \\cap G/, false], [/v \\circ u/, false], [/ne s'annule qu'en/, false]
  ]),
  'L2-DUA | Ordonner une preuve : la famille duale est une base': (q) => ordre(q, [/^Soient/, /^On applique/, /^C'est vrai/, /^Cette famille libre/]),
  'L2-DUA | Ordonner une preuve : deux formes de même noyau': (q) => ordre(q, [/^\$\\varphi\$ n'est pas nulle/, /^Soit \$x/, /^On calcule/, /^\$H\$ est aussi/, /^Cette égalité/]),
  'L2-DUA | Ordonner une preuve : noyau de la transposée': (q) => ordre(q, [/^Soit \$\\psi/, /^Cette composée/, /^Quand/, /^Être nulle/]),
  'L2-DUA | Ordonner une preuve : dimension de l\'orthogonal': (q) => ordre(q, [/^On choisit/, /^Dans la base duale/, /^Une telle forme/, /^Donc/])
};

const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
/** Projeté orthogonal de x sur Vect(famille), par les équations de Gram */
const projete = (x, fam) => { const c = resoudre(fam.map((u) => fam.map((v) => dot(u, v))), fam.map((u) => dot(u, x))); return x.map((_, i) => fam.reduce((s, u, j) => s + c[j] * u[i], 0)); };
/** Points ou vecteurs « (a, b) » d'un aria-label */
const points = (s) => [...grab(s, /aria-label="([^"]*)"/)[1].matchAll(/\((-?\d+(?:, -?\d+)+)\)/g)].map((m) => m[1].split(',').map(num));
/** Forme quadratique « 2x^2 - 3xy + z^2 » : matrice symétrique */
const formeQ = (s, l) => { const c = [], noms = []; l.forEach((a, i) => l.forEach((b, j) => { if (j >= i) { noms.push(i === j ? a + '^2' : a + b); c.push([i, j]); } })); const k = coefs(s, noms), M = l.map(() => l.map(() => 0)); c.forEach(([i, j], n) => { if (i === j) M[i][i] = k[n]; else M[i][j] = M[j][i] = k[n] / 2; }); return M; };
/** Valeurs propres d'une matrice symétrique, par rotations de Jacobi */
const jacobi = (A) => {
  let M = A.map((l) => l.slice()); const n = M.length;
  for (let k = 0; k < 100; k++) {
    let p = 0, q = 1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs(M[i][j]) > Math.abs(M[p][q])) { p = i; q = j; }
    if (Math.abs(M[p][q]) < 1e-13) break;
    const t = Math.atan2(2 * M[p][q], M[p][p] - M[q][q]) / 2, R = M.map((_, i) => M.map((__, j) => +(i === j)));
    R[p][p] = R[q][q] = Math.cos(t); R[p][q] = -Math.sin(t); R[q][p] = Math.sin(t);
    M = produit(produit(R[0].map((_, j) => R.map((l) => l[j])), M), R);
  }
  return M.map((l, i) => l[i]).sort((x, y) => x - y);
};
const croix = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const ent = (l) => l.map((x) => { if (!proche(x, Math.round(x), 1e-8)) throw new Error('entier attendu : ' + x); return Math.round(x) + 0; });
/** Intervalle des t où un critère est vrai : on le teste juste avant, sur et juste après chaque entier de -60 à 60 */
const balayage = (ok) => {
  const l = []; for (let k = -60; k <= 60; k++) for (const e of [-0.01, 0, 0.01]) l.push([k, e, ok(k + e)]);
  const deb = l.findIndex((x) => x[2]), fin = l.length - 1 - [...l].reverse().findIndex((x) => x[2]);
  if (l.slice(deb, fin + 1).some((x) => !x[2]) || l[deb][1] !== 0.01 || (fin < l.length - 1 && l[fin][1] !== -0.01)) throw new Error('bornes non entières ou non exclues');
  return `]${l[deb][0]};${fin === l.length - 1 ? '+∞' : l[fin][0]}[`;
};

const PRE = {
  'L2-PRE | Produit scalaire de deux matrices': (q) => { const [A, B] = matrices(q.statement), T = produit(A[0].map((_, j) => A.map((l) => l[j])), B); return T[0][0] + T[1][1]; },
  'L2-PRE | Norme d\'une combinaison de deux vecteurs': (q) => {
    const [a, b, c] = grab(q.statement, /\\\|u\\\| = (\d+)\$, \$\\\|v\\\| = (\d+)\$ et \$\\langle u, v \\rangle = (-?\d+)/).slice(1).map(num), k = coefs(grab(q.statement, /Calculer \$\\\|([^\\]*)\\\|\^2/)[1], ['u', 'v']);
    const u = [a, 0], v = [c / a, Math.sqrt(b * b - (c / a) ** 2)]; // deux vecteurs concrets du plan
    return ent([(k[0] * u[0] + k[1] * v[0]) ** 2 + (k[1] * v[1]) ** 2])[0];
  },
  'L2-PRE | Coordonnées dans une base orthonormée': (q) => {
    const e = [...q.statement.matchAll(/e_\d = \\frac\{1\}\{(\d)\}\(([^)]*)\)/g)].map((m) => m[2].split(',').map((x) => num(x) / m[1])), x = vecteur(q.statement, 'x');
    return fracs(resoudre([0, 1, 2].map((i) => e.map((v) => v[i])), x)); // système x = a e1 + b e2 + c e3
  },
  'L2-PRE | Projeté orthogonal lu sur un quadrillage': (q) => { const [d, x] = points(q.statement); return tuple(ent(projete(x, [d]))); },
  'L2-PRE | Vecteur normal à un plan': (q) => { const n = croix(vecteur(q.statement, 'u'), vecteur(q.statement, 'v')); return tuple(ent([n[1] / n[0], n[2] / n[0]])); },
  'L2-PRE | Orthogonalité pour un autre produit scalaire': (q) => {
    const c = coefs(grab(q.statement, /\\rangle = ([^$]*)\.\$\$/)[1], ['x_{1}y_{1}', 'x_{1}y_{2}', 'x_{2}y_{1}', 'x_{2}y_{2}']), u = vecteur(q.statement, 'u'), k = num(grab(q.statement, /v = \((-?\d+), m\)/)[1]);
    if (c[0] <= 0 || c[0] * c[3] <= c[1] * c[2] || c[1] !== c[2]) throw new Error('pas un produit scalaire');
    return seul(essais((m) => c[0] * u[0] * k + c[1] * u[0] * m + c[2] * u[1] * k + c[3] * u[1] * m === 0));
  },
  'L2-PRE | Droite des moindres carrés comme projection': (q) => {
    const p = points(q.statement), S = (a, b) => p.reduce((s, [x, y]) => s + (y - a * x - b) ** 2, 0);
    // minimum d'une fonction quadratique : une étape de Newton à partir de (0, 0), dérivées par différences
    const g = [(S(1, 0) - S(-1, 0)) / 2, (S(0, 1) - S(0, -1)) / 2], H = [[S(1, 0) + S(-1, 0) - 2 * S(0, 0), (S(1, 1) - S(1, -1) - S(-1, 1) + S(-1, -1)) / 4], [0, S(0, 1) + S(0, -1) - 2 * S(0, 0)]]; H[1][0] = H[0][1];
    return fracs(resoudre(H, g.map((x) => -x)));
  },
  'L2-PRE | Gram-Schmidt sur trois vecteurs': (q) => { const u = [1, 2, 3].map((i) => vecteur(q.statement, 'u_' + i)), p = projete(u[2], u.slice(0, 2)); return tuple(ent(u[2].map((x, i) => x - p[i]))); },
  'L2-PRE | Matrice d\'une projection orthogonale': (q) => {
    const m = q.statement.match(/d'équation \$([^$]*) = 0\$/), c = m && coefs(m[1], ['x', 'y']), d = m ? [-c[1], c[0]] : grab(q.statement, /engendrée par \$\(([^)]*)\)/)[1].split(',').map(num);
    const a = projete([1, 0], [d]), b = projete([0, 1], [d]); return fracs([a[0], a[1], b[1]]);
  },
  'L2-PRE | Trouver l\'erreur : projeté orthogonal sur un plan': (q) => {
    const s = q.statement, x = vecteur(s, 'x'), u = vecteur(s, 'u'), v = vecteur(s, 'v');
    const [a, b] = grab(s, /Ligne 1\*\* : \$\\langle x, u \\rangle = (-?\d+)\$ et \$\\langle x, v \\rangle = (-?\d+)/).slice(1).map(num), [c, d] = grab(s, /Ligne 2\*\* : \$\\\|u\\\|\^2 = (\d+)\$ et \$\\\|v\\\|\^2 = (\d+)/).slice(1).map(num);
    if (a !== dot(x, u) || b !== dot(x, v)) return 1;
    if (c !== dot(u, u) || d !== dot(v, v)) return 2;
    const p = ent(projete(x, [u, v])), k = coefs(grab(s, /p\(x\) = ([^$(]*)\$/)[1], ['u', 'v']);
    if (String(u.map((t, i) => k[0] * t + k[1] * v[i] + 0)) !== String(p)) return 3;
    return String(grab(s, /Ligne 4\*\* : Donc \$p\(x\) = \(([^)]*)\)/)[1].split(',').map(num)) === String(p) ? 0 : 4;
  },
  'L2-PRE | Hypothèse manquante': (q) => choix(q, [
    [/E = F \\oplus F/, /dimension finie/], [/base d'un plan/, /u, v \\rangle = 0/], [/forme bilinéaire symétrique/, /seulement si \$x = 0_E/], [/est un projecteur/, /Ker\}\\,p = \(/], [/famille orthogonale/, /^Aucun des vecteurs/]
  ]),
  'L2-PRE | Produit scalaire : juger des affirmations': (q) => multi(q, [
    [/^Si \$\\\|x \+ y\\\| = \\\|x - y/, true], [/pour tout \$z/, true], [/F \\subset G/, true], [/est la projection orthogonale/, true], [/^Si \$\|\\langle/, true],
    [/^Si \$\\\|x\\\| = \\\|y/, false], [/^On a toujours/, false], [/y \\perp z/, false], [/^Si \$\\langle x, y \\rangle = 0/, false], [/^Deux plans/, false]
  ]),
  'L2-PRE | Ordonner une preuve : une famille orthogonale est libre': (q) => ordre(q, [/^Soient/, /^On fixe/, /^La famille est/, /^Comme/, /^L'indice/]),
  'L2-PRE | Ordonner une preuve : orthogonal d\'une somme': (q) => ordre(q, [/^Soit \$x/, /première inclusion/, /^Pour l'inclusion/, /^On calcule/, /^Ainsi/]),
  'L2-PRE | Ordonner une preuve : égalité du parallélogramme': (q) => ordre(q, [/^On développe/, /^On remplace/, /^On ajoute/, /^Il reste/]),
  'L2-PRE | Ordonner une preuve : la projection diminue la norme': (q) => ordre(q, [/^On décompose/, /^Les deux vecteurs/, /Pythagore/, /^Comme/, /^Les normes/]),
  'L2-PRE | Polynôme orthogonal pour un produit scalaire discret': (q) => {
    const a = [...grab(q.statement, /\\rangle = ([^$]*)\.\$\$/)[1].matchAll(/P\((-?\d+)\)Q\((-?\d+)\)/g)].map((m) => num(m[1]));
    // X^2 moins sa projection sur Vect(1, X), dans R^3 par les valeurs
    const p = projete(a.map((x) => x * x), [a.map(() => 1), a]), rst = a.map((x, i) => x * x - p[i]);
    return fracs(resoudre([[a[0], 1], [a[1], 1]], [rst[0] - a[0] ** 2, rst[1] - a[1] ** 2]));
  },
  'L2-PRE | Distance à un plan de ℝ⁴': (q) => { const [u, v, x] = ['u', 'v', 'x'].map((n) => vecteur(q.statement, n)), p = projete(x, [u, v]); return frac(x.reduce((s, t, i) => s + (t - p[i]) ** 2, 0)); },
  'L2-PRE | Retrouver un plan à partir d\'un projeté': (q) => {
    const x = vecteur(q.statement, 'x'), p = grab(q.statement, /p\(x\) = \(([^)]*)\)/)[1].split(',').map(num), ok = [];
    for (let b = -9; b <= 9; b++) for (let c = -9; c <= 9; c++) { const n = [1, b, c], k = dot(x, n) / dot(n, n); if (x.every((t, i) => proche(t - k * n[i], p[i]))) ok.push([b, c]); }
    return tuple(seul(ok));
  }
};

const SYM = {
  'L2-SYM | Image par l\'adjoint': (q) => {
    const A = matrices(q.statement)[0], y = vecteur(q.statement, 'y');
    return tuple([[1, 0], [0, 1]].map((e) => dot(appl(A, e), y))); // coordonnée i de u*(y) : <e_i, u*(y)> = <u(e_i), y>
  },
  'L2-SYM | Valeur de la forme polaire': (q) => {
    const M = formeQ(grab(q.statement, /q\(x, y\) = ([^$]*)\$/)[1], ['x', 'y']), f = (w) => dot(w, appl(M, w)), u = vecteur(q.statement, 'u'), v = vecteur(q.statement, 'v');
    return (f([u[0] + v[0], u[1] + v[1]]) - f(u) - f(v)) / 2;
  },
  'L2-SYM | Compléter une matrice orthogonale': (q) => {
    const m = grab(q.statement, /\\dfrac\{1\}\{(\d)\}\\begin\{pmatrix\}([\s\S]*?)\\end/), n = +m[1], R = m[2].split('\\\\').map((l) => l.split('&').slice(0, 2).map(num)), s = num(grab(q.statement, /déterminant \$(-?1)\$/)[1]), ok = [];
    for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) for (let c = -n; c <= n; c++) { const z = [a, b, c]; if (a * a + b * b + c * c === n * n && [0, 1].every((j) => dot(z, R.map((l) => l[j])) === 0) && det(R.map((l, i) => [...l, z[i]])) === s * n ** 3) ok.push(z); }
    return tuple(seul(ok));
  },
  'L2-SYM | Axe d\'une réflexion du plan': (q) => {
    const n = +grab(q.statement, /\\dfrac\{1\}\{(\d+)\}/)[1], [[a, b]] = matrices(q.statement)[0];
    return frac(Math.tan(Math.atan2(b / n, a / n) / 2)); // l'axe fait l'angle θ/2
  },
  'L2-SYM | Composée de deux réflexions': (q) => {
    const lis = (s) => { if (s === '0') return 0; const m = s.match(/^(?:\\frac\{(\d*)\\pi\}\{(\d+)\}|(\d*)\\pi)$/); return (m[2] ? (+m[1] || 1) / m[2] : +m[3] || 1) * Math.PI; };
    const [a, b] = grab(q.statement, /les angles \$([^$]*)\$ et \$([^$]*)\$/).slice(1).map(lis), S = (t) => [[Math.cos(2 * t), Math.sin(2 * t)], [Math.sin(2 * t), -Math.cos(2 * t)]], R = produit(S(b), S(a));
    const k = Math.atan2(R[1][0], R[0][0]) * 6 / Math.PI; return Math.round(k) === -6 ? 6 : ent([k])[0];
  },
  'L2-SYM | Définie positive selon un paramètre': (q) => {
    const m = grab(q.statement, /q\(x, y\) = ([^$]*)\$/)[1];
    const M = (t) => (/tx\^2/.test(m) ? (() => { const F = formeQ(m.replace('tx^2 ', '0x^2 '), ['x', 'y']); F[0][0] = t; return F; })() : (() => { const F = formeQ(m.replace('2txy', '0xy'), ['x', 'y']); F[0][1] = F[1][0] = t; return F; })());
    return balayage((t) => jacobi(M(t))[0] > 1e-9);
  },
  'L2-SYM | Lire des valeurs propres sur une ellipse': (q) => {
    const [A, B] = points(q.statement), k = +grab(q.statement, /q\(x, y\) = (\d+)\$/)[1];
    // coefficients de q : q(A) = q(B) = k et A, B conjugués
    const c = resoudre([[A[0] ** 2, 2 * A[0] * A[1], A[1] ** 2], [B[0] ** 2, 2 * B[0] * B[1], B[1] ** 2], [A[0] * B[0], A[0] * B[1] + A[1] * B[0], A[1] * B[1]]], [k, k, 0]);
    return tuple(ent(jacobi([[c[0], c[1]], [c[1], c[2]]])));
  },
  'L2-SYM | Signature d\'une forme à trois variables': (q) => { const v = jacobi(formeQ(grab(q.statement, /q\(x, y, z\) = ([^$]*)\.\$\$/)[1], ['x', 'y', 'z'])); return tuple([v.filter((x) => x > 1e-6).length, v.filter((x) => x < -1e-6).length]); },
  'L2-SYM | Critère de Sylvester avec un paramètre': (q) => { const M = matLettre(q.statement, 't')[0]; return balayage((t) => jacobi(M(t))[0] > 1e-9); },
  'L2-SYM | Troisième direction propre d\'une matrice symétrique': (q) => {
    const u = vecteur(q.statement, 'u'), v = vecteur(q.statement, 'v'), l = grab(q.statement, /valeurs propres \$(-?\d+)\$, \$(-?\d+)\$ et \$(-?\d+)\$/).slice(1).map(num);
    // S reconstruite à partir des projecteurs sur u, v et leur orthogonal commun ; w doit être propre pour la troisième valeur
    const P = (a) => a.map((x) => a.map((y) => x * y / dot(a, a))), n = croix(u, v), S = [0, 1, 2].map((i) => [0, 1, 2].map((j) => l[0] * P(u)[i][j] + l[1] * P(v)[i][j] + l[2] * P(n)[i][j])), ok = [];
    for (let b = -9; b <= 9; b++) for (let c = -9; c <= 9; c++) { const w = [1, b, c]; if (appl(S, w).every((x, i) => proche(x, l[2] * w[i]))) ok.push([b, c]); }
    return tuple(seul(ok));
  },
  'L2-SYM | Nature d\'une conique': (q) => {
    const m = grab(q.statement, /d'équation \$([^$]*) = (\d+)\$/), [a, b] = jacobi(formeQ(m[1], ['x', 'y'])), z = (x) => Math.abs(x) < 1e-6;
    const re = z(a) || z(b) ? (a + b > 0 ? /parallèles/ : /vide/) : a > 0 ? /ellipse/ : b > 0 ? /hyperbole/ : /vide/;
    return q.options.findIndex((o) => re.test(o));
  },
  'L2-SYM | Hypothèse manquante': (q) => choix(q, [
    [/matrice symétrique de \$\\mathcal\{M\}_n\(\\mathbb\{K\}\)/, /réels/], [/^\*\*On sait :\*\* Dans une base/, /orthonormée/], [/\\ell_3\^2/, /famille libre/], [/soient diagonales/, /^\$A\$ est définie positive/], [/\\det\(A\) > 0/, /tr\}\(A\) > 0/]
  ]),
  'L2-SYM | Matrices symétriques et orthogonales : juger des affirmations': (q) => multi(q, [
    [/^Pour toute matrice/, true], [/symétrique et orthogonale/, true], [/nilpotente/, true], [/produit de deux matrices orthogonales/, true], [/coefficients diagonaux/, true],
    [/^Si tous les coefficients/, false], [/^Toute matrice de déterminant/, false], [/produit de deux matrices symétriques/, false], [/^Toute matrice orthogonale est diag/, false], [/^Une matrice dont les colonnes/, false]
  ]),
  'L2-SYM | Ordonner une preuve : sous-espaces propres orthogonaux': (q) => ordre(q, [/^Par hypothèse/, /^Comme \$u\$/, /^Ce dernier/, /^En rapprochant/, /^Comme \$\\lambda/]),
  'L2-SYM | Ordonner une preuve : l\'orthogonal d\'un sous-espace stable': (q) => ordre(q, [/^Soit \$y/, /^On prend/, /^Or/, /^Comme/, /^C'est vrai/]),
  'L2-SYM | Ordonner une preuve : définie positive et valeurs propres': (q) => ordre(q, [/^D'après/, /^Soit \$X/, /^On remplace/, /^Dans cette somme/, /^Donc/]),
  'L2-SYM | Ordonner une preuve : valeurs propres d\'une isométrie': (q) => ordre(q, [/^Soit/, /^On prend/, /^Mais/, /^Comme/]),
  'L2-SYM | Racine carrée d\'une matrice définie positive': (q) => {
    const S = matrices(q.statement.split('On note')[0])[0], d = Math.sqrt(det(S)), t = Math.sqrt(S[0][0] + S[1][1] + 2 * d); // Cayley-Hamilton : R = (S + δI)/τ
    return tuple(ent([(S[0][0] + d) / t, S[0][1] / t, (S[1][1] + d) / t]));
  },
  'L2-SYM | Axe d\'une rotation de l\'espace': (q) => {
    const m = q.statement.match(/\\dfrac\{1\}\{(\d+)\}/), n = m ? +m[1] : 1, M = matrices(q.statement)[0].map((l) => l.map((x) => x / n)), ok = [];
    if (!proche(det(M), 1)) throw new Error('déterminant');
    for (let b = -6; b <= 6; b++) for (let c = -6; c <= 6; c++) if (appl(M, [1, b, c]).every((x, i) => proche(x, [1, b, c][i]))) ok.push([b, c]);
    return tuple(seul(ok));
  },
  'L2-SYM | Réduction simultanée de deux formes quadratiques': (q) => {
    const A = formeQ(grab(q.statement, /q_1\(x, y\) = ([^$]*)\$/)[1], ['x', 'y']), B = formeQ(grab(q.statement, /q_2\(x, y\) = ([^$]*)\$/)[1], ['x', 'y']);
    return tuple(essais((l) => det(B.map((r, i) => r.map((x, j) => x - l * A[i][j]))) === 0, -20, 20)); // valeurs de λ cherchées par essais
  }
};

/** Arc « \left(x(t),\ y(t)\right) » : coefficients de t^3, t^2, t et constante de chaque coordonnée */
const arcDe = (s) => { const m = grab(s, /\\gamma\(t\) = \\left\(([^$]*?),\\ ([^$]*?)\\right\)/); return [m[1], m[2]].map((e) => { const c = coefs(e, ['t^3', 't^2', 't']); return [c[0], c[1], c[2], c.cst]; }); };
const poly = (c) => (t) => ((c[0] * t + c[1]) * t + c[2]) * t + c[3];
/** Dérivées première et seconde par différences finies centrées (exactes ou presque pour un polynôme de degré 3) */
const d1 = (f, t, h = 1e-3) => (8 * (f(t + h / 2) - f(t - h / 2)) - (f(t + h) - f(t - h))) / (6 * h);
const d2 = (f, t, h = 1e-2) => (f(t + h) - 2 * f(t) + f(t - h)) / (h * h);
const pres = (x) => { const y = Math.round(x * 1e6) / 1e6; for (let d = 1; d <= 400; d++) if (Math.abs(Math.round(y * d) / d - y) < 1e-6) return frac(Math.round(y * d) / d); throw new Error('valeur non reconnue : ' + x); };
const bonneOption = (q, re) => { const l = q.options.map((o, i) => [o, i]).filter(([o]) => re.test(o)); if (l.length !== 1) throw new Error(`option reconnue ${l.length} fois`); return l[0][1]; };

const CRB = {
  'L2-CRB | Tangente parallèle à un axe': (q) => {
    const [x, y] = arcDe(q.statement).map(poly), [nul, autre] = /horizontale/.test(q.statement) ? [y, x] : [x, y];
    return seul(essais((t) => Math.abs(nul(t + 1) - nul(t - 1)) < 1e-9 && Math.abs(autre(t + 1) - autre(t - 1)) > 1e-9, -20, 20)); // corde symétrique d'une parabole
  },
  'L2-CRB | Placer un point d\'une courbe polaire': (q) => {
    const m = grab(q.statement, /r\(\\theta\) = ([^$]*)\$/)[1], th = grab(q.statement, /paramètre \$\\theta = ([^$]*)\$/)[1], t = { 0: 0, '\\frac{\\pi}{2}': 0.5, '\\pi': 1, '\\frac{3\\pi}{2}': 1.5 }[th] * Math.PI;
    const c = coefs(m, ['\\cos\\theta', '\\sin\\theta', '\\cos(2\\theta)']), r = c.cst + c[0] * Math.cos(t) + c[1] * Math.sin(t) + c[2] * Math.cos(2 * t);
    return tuple(ent([r * Math.cos(t), r * Math.sin(t)]));
  },
  'L2-CRB | Vecteur normal du repère de Frenet': (q) => {
    const [x, y] = arcDe(q.statement).map(poly), t = num(grab(q.statement, /paramètre \$t = (-?\d+)\$/)[1]), a = Math.atan2(d1(y, t), d1(x, t)) + Math.PI / 2;
    return tuple([pres(Math.cos(a)), pres(Math.sin(a))]);
  },
  'L2-CRB | Nature d\'un point lue sur une figure': (q) => {
    const m = grab(q.statement, /Juste avant A, la courbe est (à gauche|à droite) de A et (au-dessus|au-dessous) de la tangente\. Juste après A, elle est (à gauche|à droite) de A et (au-dessus|au-dessous)/);
    // le tracé doit confirmer l'aria-label : extrémités de la courbe par rapport à la tangente
    const pts = grab(q.statement, /<polyline points="([^"]*)"/)[1].split(' ').map((p) => p.split(',').map(Number)), l = grab(q.statement, /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/).slice(1).map(Number), A = [(l[0] + l[2]) / 2, (l[1] + l[3]) / 2], u = [l[2] - l[0], l[3] - l[1]];
    const pos = (p) => { const w = [p[0] - A[0], p[1] - A[1]]; return [w[0] * u[0] + w[1] * u[1] > 0, u[0] * w[1] - u[1] * w[0] < 0]; }, [a, b] = [pos(pts[0]), pos(pts[pts.length - 1])];
    if (String([a, b]) !== String([m[1] === 'à droite', m[2] === 'au-dessus', m[3] === 'à droite', m[4] === 'au-dessus'])) throw new Error('figure et description différentes');
    return bonneOption(q, a[0] !== b[0] ? (a[1] === b[1] ? /ordinaire/ : /inflexion/) : a[1] !== b[1] ? /première/ : /seconde/);
  },
  'L2-CRB | Associer une courbe à son paramétrage': (q) => {
    const pts = grab(q.statement, /<polyline points="([^"]*)"/)[1].split(' ').map((p) => p.split(',').map(Number)).map(([x, y]) => [(x - 118) / 95, (118 - y) / 95]);
    const ok = q.options.map((o) => [/\\cos(?:\((\d)t\)| t)/, /\\sin(?:\((\d)t\)| t)/].map((re) => +(o.match(re)[1] || 1))).map(([a, b]) => pts.every(([x, y], i) => { const t = i * Math.PI / 180; return Math.abs(x - Math.cos(a * t)) < 0.01 && Math.abs(y - Math.sin(b * t)) < 0.01; }));
    // description : contacts retrouvés sur le tracé, et propres à une seule option
    const lab = grab(q.statement, /abscisses ([^.]*)\. .*ordonnées ([^.]*)\./).slice(1).map((s) => s.split(' ; ').map(num)), vus = [pts.filter((p) => p[1] > 0.9999).map((p) => p[0]), pts.filter((p) => p[0] > 0.9999).map((p) => p[1])];
    lab.forEach((l, i) => { if (!vus[i].every((x) => l.some((z) => Math.abs(x - z) < 0.05))) throw new Error('contacts mal décrits'); });
    const cont = ([a, b]) => [0, 1].map((i) => new Set([...Array(i ? a : b)].map((_, k) => (i ? Math.sin(b * 2 * k * Math.PI / a) : Math.cos(a * (0.5 + 2 * k) * Math.PI / b)).toFixed(2).replace('-0.00', '0.00'))));
    const n = q.options.filter((o) => { const c = cont([/\\cos(?:\((\d)t\)| t)/, /\\sin(?:\((\d)t\)| t)/].map((re) => +(o.match(re)[1] || 1))); return lab.every((l, i) => l.length === c[i].size && l.every((z) => c[i].has(z.toFixed(2)))); }).length;
    if (n !== 1 || ok.filter(Boolean).length !== 1) throw new Error(`description commune à ${n} options`);
    return ok.indexOf(true);
  },
  'L2-CRB | Équation d\'une tangente à un arc': (q) => {
    const [x, y] = arcDe(q.statement).map(poly), t = num(grab(q.statement, /paramètre \$t = (-?\d+)\$/)[1]), m = Math.round(d1(y, t) / d1(x, t) * 1e4) / 1e4;
    return tuple([frac(m), frac(y(t) - m * x(t))]);
  },
  'L2-CRB | Point double d\'une courbe': (q) => {
    const [x, y] = arcDe(q.statement).map(poly), ok = [];
    for (let s = -40; s <= 40; s++) for (let t = s + 1; t <= 40; t++) if (x(s / 2) === x(t / 2) && y(s / 2) === y(t / 2)) ok.push([x(s / 2), y(s / 2)]);
    return tuple(seul(ok));
  },
  'L2-CRB | Angle entre le rayon et la tangente': (q) => {
    const s = grab(q.statement, /r\(\\theta\) = ([^$]*)\$/)[1], th = /\\theta = 0\$/.test(q.statement) ? 0 : Math.PI / 2, e = s.match(/^(\d*)e\^\{(-?\d*)\\theta\}$/), n = (x) => (x === '' ? 1 : x === '-' ? -1 : +x);
    const c = e ? null : coefs(s, ['\\cos\\theta', '\\sin\\theta']), r = e ? (t) => n(e[1]) * Math.exp(n(e[2]) * t) : (t) => c.cst + c[0] * Math.cos(t) + c[1] * Math.sin(t);
    // tangente en coordonnées cartésiennes, puis angle avec le rayon
    const dx = d1((t) => r(t) * Math.cos(t), th), dy = d1((t) => r(t) * Math.sin(t), th); return pres(Math.tan(Math.atan2(dy, dx) - th));
  },
  'L2-CRB | Reconnaître une branche infinie': (q) => {
    const lit = (s) => { const m = s.match(/^(.*) ([+-]) \\dfrac\{(\d+)\}\{t\}$/), c = coefs(m ? m[1] : s, ['t^2', 't']), k = m ? (m[2] === '-' ? -1 : 1) * m[3] : 0; return (t) => c[0] * t * t + c[1] * t + c.cst + k / t; };
    const x = lit(grab(q.statement, /x\(t\) = ([^$]*)\$/)[1]), y = lit(grab(q.statement, /y\(t\) = ([^$]*)\$/)[1]), T = 1e5, U = 1e6; // comportement numérique loin de l'origine
    if (Math.abs(x(U) - x(T)) < 1e-3) return bonneOption(q, /verticale/);
    const m = y(U) / x(U); if (Math.abs(m) > 1e4) return bonneOption(q, /\(Oy\)/);
    const a = Math.round(m); return bonneOption(q, Math.abs(y(U) - a * x(U) - (y(T) - a * x(T))) < 0.01 ? /oblique/ : /direction \$y/);
  },
  'L2-CRB | Accélération tangentielle et normale': (q) => {
    const [v, a] = ["\\gamma'\\(\\d\\)", "\\gamma''\\(\\d\\)"].map((n) => grab(q.statement, new RegExp(n.replace('\\g', '\\\\g') + ' = \\(([^)]*)\\)'))[1].split(',').map(num)), w = Math.atan2(v[1], v[0]);
    return tuple([pres(a[0] * Math.cos(w) + a[1] * Math.sin(w)), pres(-a[0] * Math.sin(w) + a[1] * Math.cos(w))]); // changement de repère par rotation
  },
  'L2-CRB | Hypothèse manquante': (q) => choix(q, [
    [/coefficient directeur \$2\$/, /limite finie/], [/\*\*première\*\* espèce/, /'''\(t_0\)\$ n'est pas colinéaire/], [/tangente horizontale/, /^\$x'\(t_0\) \\neq 0/], [/centre de courbure/, /\\det/], [/contenue dans un plan/, /\*\*tout\*\*/]
  ]),
  'L2-CRB | Courbes : juger des affirmations': (q) => multi(q, [
    [/est constante, alors \$\\gamma''/, true], [/dans l'autre sens/, true], [/nulle partout/, true], [/reste d'un seul côté/, true], [/cercle osculateur/, true],
    [/n'a pas de tangente/, false], [/point d'inflexion/, false], [/r\(\\theta\) < 0/, false], [/tourne vite/, false], [/\\cos 2t/, false], [/M\(-t\) = M\(t\)/, false]
  ]),
  'L2-CRB | Ordonner une preuve : formule de la courbure': (q) => ordre(q, [/^Par définition/, /^On dérive/, /^On remplace/, /^On calcule/, /^On divise/]),
  'L2-CRB | Ordonner une preuve : la dérivée de T est normale': (q) => ordre(q, [/est unitaire/, /^On dérive/, /^Ce produit/, /^Dans le plan/]),
  'L2-CRB | Ordonner une preuve : longueur en coordonnées polaires': (q) => ordre(q, [/^On dérive/, /^On calcule/, /^En remplaçant/, /^Dans cette dernière/, /^On prend/]),
  'L2-CRB | Ordonner une preuve : torsion nulle et courbe plane': (q) => ordre(q, [/^La troisième/, /^La dérivée/, /^On dérive/, /^Or/, /^Donc/]),
  'L2-CRB | Centre de courbure d\'un arc': (q) => {
    const [x, y] = arcDe(q.statement).map(poly), t = num(grab(q.statement, /paramètre \$t = (-?\d+)\$/)[1]), h = 1e-3;
    // centre du cercle passant par trois points voisins, extrapolé
    const c = (e) => { const P = [t - e, t, t + e].map((s) => [x(s), y(s)]), L = [0, 2].map((i) => [2 * (P[i][0] - P[1][0]), 2 * (P[i][1] - P[1][1])]), R = [0, 2].map((i) => P[i][0] ** 2 + P[i][1] ** 2 - P[1][0] ** 2 - P[1][1] ** 2), d = L[0][0] * L[1][1] - L[0][1] * L[1][0]; return [(R[0] * L[1][1] - L[0][1] * R[1]) / d, (L[0][0] * R[1] - R[0] * L[1][0]) / d]; };
    const a = c(2 * h), b = c(h), v = b.map((z, i) => (4 * z - a[i]) / 3); // précision en h^4
    return tuple(v.map((z) => { for (let d = 1; d <= 12; d++) if (Math.abs(z * d - Math.round(z * d)) < 2e-4) return frac(Math.round(z * d) / d); throw new Error('centre ' + v); }));
  },
  'L2-CRB | Ellipse de rayon de courbure imposé': (q) => {
    const S = grab(q.statement, /sommet \$\((\d), (\d)\)\$/).slice(1).map(Number), R = num(grab(q.statement, /égal à \$([^$]*)\$/)[1]), haut = !S[0], k = S[0] || S[1];
    const ray = (l) => { const [a, b] = haut ? [l, k] : [k, l], t = haut ? Math.PI / 2 : 0, x = (s) => a * Math.cos(s), y = (s) => b * Math.sin(s), v = [d1(x, t), d1(y, t)], w = [d2(x, t), d2(y, t)]; return Math.hypot(...v) ** 3 / Math.abs(v[0] * w[1] - v[1] * w[0]); };
    return seul(essais((l) => Math.abs(ray(l) - R) < 1e-2 * R, 1, 12));
  },
  'L2-CRB | Hélice de courbure et de torsion données': (q) => {
    const [k, t] = grab(q.statement, /\\kappa = ([^$]*)\$ et pour torsion \$\\tau = ([^$]*)\$/).slice(1).map((s) => { const m = s.match(/^(-?)\\d?frac\{(\d+)\}\{(\d+)\}$/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : num(s); }), ok = [];
    for (let a = 1; a <= 30; a++) for (let b = -30; b <= 30; b++) if (proche(a / (a * a + b * b), k) && proche(b / (a * a + b * b), t)) ok.push([a, b]);
    return tuple(seul(ok));
  }
};

/** Numéro de l'étape affichée reconnue par une expression */
const etape = (q, re) => { const l = [...q.statement.matchAll(/\*\*Étape (\d)\*\* : ([^\n]*)/g)].filter((m) => re.test(m[2])); if (l.length !== 1) throw new Error(`étape reconnue ${l.length} fois`); return +l[0][1]; };
/** Ligne fausse d'une démonstration : la ligne dont le texte contient l'affirmation réfutée dans le commentaire */
const ligne = (q, table) => { const t = table.filter(([re]) => re.test(q.statement)); if (t.length !== 1) throw new Error('démonstration reconnue ' + t.length); const l = [...q.statement.matchAll(/\*\*Ligne (\d)\*\* : ([^\n]*)/g)].filter((m) => t[0][1].test(m[2])); if (l.length !== 1) throw new Error(`ligne reconnue ${l.length} fois`); return +l[0][1]; };
const PRF = {
  'L2-PRF | Où sert l\'hypothèse ?': (q) => {
    const h = grab(q.statement, /l'hypothèse suivante :\*\* ([^\n]*)/)[1];
    const t = [
      [/^\$x \\neq 0_E\$/, /trinôme du second degré/], [/produit scalaire est symétrique/, /bilinéarité et symétrie/], [/est positif/, /carré d'une norme/], [/appartient à \$F\$/, /p\(x\)\$ et \$y\$ y sont/], [/\*\*orthogonale\*\*/, /définition du projeté/],
      [/\*\*réels\*\*/, /on conjugue/], [/\*\*symétrique\*\*/, /^On transpose/], [/vecteur \$X\$ n'est pas nul/, /strictement positif/], [/de récurrence/, /induit sur \$H\$/], [/première utilisation/, /est stable par/],
      [/^\$P\$ et \$Q\$ sont premiers/, /^\$P\$ et \$Q\$ sont premiers/], [/^\$\(PQ\)/, /commutent/], [/est bornée/, /est bornée/], [/inégalité \*\*stricte\*\*/, /q < 1/], [/est dominée par/, /accroissements finis/], [/\*\*intégrable\*\*/, /convergence dominée/]
    ].filter(([re]) => re.test(h));
    if (t.length !== 1) throw new Error(`hypothèse reconnue ${t.length} fois : ${h}`);
    return etape(q, t[0][1]);
  },
  'L2-PRF | Phrase manquante d\'une démonstration': (q) => {
    const k = +grab(q.statement, /à l'étape (\d) \?/)[1], s = q.statement;
    if (etape(q, /^\[phrase manquante\]$/) !== k) throw new Error('étape');
    // chaque phrase juste est reconnue par le détail que les phrases fausses changent
    const t = [
      [/préhilbertien réel, avec \$x \\neq/, 5, /discriminant négatif ou nul/], [/préhilbertien réel, avec \$x \\neq/, 3, /^Comme \$\\\|x\\\|\^2 \\neq 0/], [/projeté orthogonal de \$x\$ sur/, 3, /est dans \$F\$, car/], [/projeté orthogonal de \$x\$ sur/, 1, /z \\in F\^/],
      [/calculant de deux façons/, 2, /A\\overline\{X\} = \\overline\{\\lambda\}/], [/calculant de deux façons/, 6, /\|x_i\|\^2\$ est strictement positif : \$\\lambda = \\overline/], [/théorème spectral vrai/, 3, /\\langle y, u\(e_1\) \\rangle = \\lambda_1/], [/théorème spectral vrai/, 2, /orthogonal de ce vecteur.*dimension \$n - 1\$/],
      [/deux polynômes premiers/, 1, /UP \+ VQ = 1/], [/deux polynômes premiers/, 4, /commutent, donc \$Q\(u\)/], [/\\chi_A = a_0/, 4, /multiplie à gauche/], [/a_nz_0\^n\)\$ soit bornée/, 4, /q < 1/], [/a_nz_0\^n\)\$ soit bornée/, 3, /\\le Mq\^n/], [/dérivable en \$x\$/, 4, /inégalité des accroissements/]
    ].filter(([re, n]) => n === k && re.test(s));
    if (t.length !== 1) throw new Error('démonstration reconnue ' + t.length);
    return bonneOption(q, t[0][2]);
  },
  'L2-PRF | Trouver l\'erreur : une démonstration': (q) => ligne(q, [
    [/pour toute matrice \$A/, /^On remplace \$X\$ par la matrice/], [/pour tous vecteurs/, /Pour tous \$x\$ et \$y\$/], [/\|z\| \\le \|z_0\|\$ \(avec/, /série géométrique/], [/\*\*complexes\*\*, toutes/, /^On conjugue/], [/polynômes distincts/, /P \\neq Q/],
    [/est une base d'un sous-espace/, /\\langle e_i, e_j \\rangle/], [/à valeurs \*\*complexes\*\*/, /égalité des accroissements/], [/pour tout sous-espace/, /existe toujours/], [/plan euclidien/, /est stable par/]
  ]),
  'L2-PRF | Contre-exemple quand on retire une hypothèse': (q) => choix(q, [
    [/^\*\*Théorème\.\*\* Si \$P\$ et \$Q\$/, /P = Q = X\$ et \$u\$ de matrice \$\\begin/], [/symétrique \*\*réelle\*\*/, /1 & i/], [/réelle \*\*symétrique\*\*/, /1 & 1 \\\\ 0 & 1 /], [/inégalité \*\*stricte\*\*/, /^\$a_n = 1\$, \$z_0 = 1\$ et \$z = 1\$/], [/« défini »/, /= x_\{1\}y_\{1\}\$ .*y = \(1, 1\)/], [/« orthonormée »/, /e_2 = \(1, 1\)/], [/dimension finie »/, /nulles en/], [/« deux à deux »/, /P_1 = P_2 = X\$/]
  ]),
  'L2-PRF | Démonstrations : juger des affirmations': (q) => multi(q, [
    [/se traite à part/, true], [/lemme des noyaux/, true], [/a_n3\^n/, true], [/u \\circ u = u/, true], [/^On peut projeter/, true], [/A\^\{-1\}/, true],
    [/\\det\(A - A\)/, false], [/peut dépendre de/, false], [/rayon de convergence est/, false], [/symétrique complexe/, false], [/supplémentaire quelconque/, false], [/y = -x/, false]
  ]),
  'L2-PRF | Ordonner une preuve : inégalité de Cauchy-Schwarz': (q) => ordre(q, [/^Pour \$t/, /^On développe/, /^Comme/, /^Ce trinôme/, /^Un trinôme/, /^On simplifie/]),
  'L2-PRF | Ordonner une preuve : le projeté est le point le plus proche': (q) => ordre(q, [/^On pose/, /^On fait/, /^Le second/, /^On applique/, /^Dans cette/]),
  'L2-PRF | Ordonner une preuve : une matrice symétrique réelle a des valeurs propres réelles': (q) => ordre(q, [/^On remplace/, /^Pour obtenir/, /^On transpose/, /^On multiplie/, /^On compare/, /^Comme \$X/]),
  'L2-PRF | Ordonner une preuve : hérédité dans le théorème spectral': (q) => ordre(q, [/^Soit/, /^On note/, /^\$H\$ est stable/, /^Grâce/, /^On ajoute/]),
  'L2-PRF | Ordonner une preuve : lemme des noyaux': (q) => ordre(q, [/^\$P\$ et \$Q\$/, /^On remplace/, /^On note/, /^Les polynômes/, /^Ces deux/]),
  'L2-PRF | Ordonner une preuve : théorème de Cayley-Hamilton': (q) => ordre(q, [/^On note/, /^Les coefficients/, /^On reporte/, /^On multiplie/, /^On additionne/]),
  'L2-PRF | Ordonner une preuve : lemme d\'Abel': (q) => ordre(q, [/^La suite/, /^Pour utiliser/, /^Dans ce produit/, /^Comme/, /^Par comparaison/]),
  'L2-PRF | Ordonner une preuve : dérivation sous le signe intégrale': (q) => ordre(q, [/^Soit/, /^Par linéarité/, /^On veut/, /^En plus/, /^La fonction/, /^Cette limite/])
};

module.exports = { ...DET, ...RED1, ...RED2, ...DUA, ...PRE, ...SYM, ...CRB, ...PRF };
