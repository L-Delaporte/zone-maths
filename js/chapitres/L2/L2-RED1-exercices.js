// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_RED1(tier) {
const more = this._L23_more('L2RED1', tier);
if (more) return more;
const vp = (l1, l2) => `$\\lambda_1 = ${Math.min(l1, l2)}$ et $\\lambda_2 = ${Math.max(l1, l2)}$`;
const distinctPair = () => {
let l1, l2;
do { l1 = this.randInt(-4, 6); l2 = this.randInt(-4, 6); } while (l1 === l2);
return [l1, l2];
};
if (tier === 1 || tier === 2) {
const [l1, l2] = distinctPair();
const tr = l1 + l2;
const det = l1 * l2;
const chi = this.polyX([1, -tr, det], 'X');
const fact = `${this._L2_fx(Math.min(l1, l2))}${this._L2_fx(Math.max(l1, l2))}`;
const distr = [
[vp(-l1, -l2), 'La somme des valeurs propres est égale à la trace. Est-ce le cas ici ? Vérifier les signes.'],
[vp(l1 + 1, l2 - 1), 'La somme de ces deux nombres est bien égale à la trace. Comparer maintenant leur produit avec le déterminant.'],
['Aucune valeur propre réelle', 'Cela suppose un discriminant strictement négatif. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.'],
[vp(tr, det), 'Ces deux nombres sont la trace et le déterminant : ils donnent les coefficients de $\\chi_A$. Il reste à chercher ses racines.']
];
if (tier === 1) {
return this._mcqMots("Comparer la somme de ces deux nombres avec la trace, puis leur produit avec le déterminant.", 'L2-RED1', 1, 'Valeurs propres et polynôme caractéristique 2x2',
"Déterminer les valeurs propres d'une matrice à partir de sa trace et de son déterminant",
`Soit une matrice $A \\in \\mathcal{M}_2(\\mathbb{R})$ de trace $\\mathrm{Tr}(A) = ${tr}$ et de déterminant $\\det(A) = ${det}$. Quelles sont ses valeurs propres ?`,
vp(l1, l2), distr,
"En dimension 2 : $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.",
`Résous l'équation $${chi} = 0$.`,
`$\\chi_A(X) = ${chi} = ${fact}$. Les valeurs propres sont donc $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$ ; distinctes, elles rendent $A$ diagonalisable.`
);
}
let A;
do { A = this._L2_conj(this._L2_unimod(2), [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 30));
return this._mcqMots("Comparer la somme de ces deux nombres avec la trace, puis leur produit avec le déterminant.", 'L2-RED1', 2, "Valeurs propres d'une matrice 2x2",
'Calculer le polynôme caractéristique et ses racines',
`Déterminer les valeurs propres de la matrice $A = ${this._L2_pm(A)}$.`,
vp(l1, l2), [...distr, [vp(A[0][0], A[1][1]), 'Ce sont les coefficients diagonaux. On lit les valeurs propres sur la diagonale seulement si la matrice est triangulaire.']],
'$\\chi_A(X) = \\det(XI_2 - A) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.',
`Ici $\\mathrm{Tr}(A) = ${tr}$ et $\\det(A) = ${det}$.`,
`$\\mathrm{Tr}(A) = ${A[0][0] !== 0 && A[1][1] !== 0 ? `${A[0][0]} ${this.formatSign(A[1][1])} = ` : ''}${tr}$ et $\\det(A) = ${det}$, donc $\\chi_A(X) = ${chi} = ${fact}$. Valeurs propres : $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$.`
);
}
if (tier === 3) {
const [l1, l2] = distinctPair();
let P, A;
do { P = this._L2_unimod(2); A = this._L2_conj(P, [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 30));
const isEig = (v, l) => (v[0] !== 0 || v[1] !== 0) && A[0][0] * v[0] + A[0][1] * v[1] === l * v[0] && A[1][0] * v[0] + A[1][1] * v[1] === l * v[1];
let v = [P[0][0], P[1][0]];
if (v[0] < 0 || (v[0] === 0 && v[1] < 0)) v = [-v[0], -v[1]];
const w = [P[0][1], P[1][1]];
const cands = [w, [v[1], v[0]], [v[0] + 1, v[1]], [v[0], v[1] + 1], [-v[1], v[0]], [1, 1], [1, -1]].filter((c) => !isEig(c, l1) && (c[0] !== 0 || c[1] !== 0));
const f = (c) => `$${this._L2_tuple(c)}$`;
return this.makeMcq('L2-RED1', 3, 'Vecteur propre associé à une valeur propre',
'Vérifier $Av = \\lambda v$ pour identifier un vecteur propre',
`Soit $A = ${this._L2_pm(A)}$, qui admet $\\lambda = ${l1}$ pour valeur propre. Lequel de ces vecteurs est un vecteur propre de $A$ associé à $\\lambda = ${l1}$ ?`,
f(v), cands.map((c) => [f(c), isEig(c, l2) ? 'C\'est bien un vecteur propre de $A$, mais associé à l\'autre valeur propre.'
: Math.abs((A[0][0] * c[0] + A[0][1] * c[1]) * v[1]) === Math.abs((A[1][0] * c[0] + A[1][1] * c[1]) * v[0]) ? `Calculer $Av$ pour ce vecteur : est-ce $${l1}$ fois $v$ ?`
: `Pour ce vecteur, $Av = ${this._L2_tuple([A[0][0] * c[0] + A[0][1] * c[1], A[1][0] * c[0] + A[1][1] * c[1]])}$. Est-ce $${l1}$ fois $v$ ?`]),
'$v$ est vecteur propre associé à $\\lambda$ si $v \\neq 0$ et $Av = \\lambda v$.',
`Calcule $Av$ pour chaque proposition et compare avec $${this.coefStr(l1, 'v')}$.`,
`Pour $v = ${this._L2_tuple(v)}$ : $Av = ${this._L2_tuple([A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]])} = ${l1} \\cdot ${this._L2_tuple(v)}$. C'est donc un vecteur propre associé à $${l1}$ (il engendre $E_{${l1}}(A) = \\ker(${this.poly([[1, 'A'], [-l1, 'I_2']])})$).`
);
}
const kind = this.randChoice(['dist', 'double', 'cplx']);
let A;
if (kind === 'dist') {
const [l1, l2] = distinctPair();
do { A = this._L2_conj(this._L2_unimod(2), [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 25));
} else if (kind === 'double') {
const l = this.randInt(-3, 4);
do { A = this._L2_conj(this._L2_unimod(2), [[l, this.randChoice([1, -1, 2])], [0, l]]); } while (A.flat().some((x) => Math.abs(x) > 25));
} else {
let ok = false;
while (!ok) {
A = [[this.randInt(-4, 4), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-4, 4)]];
const tr = A[0][0] + A[1][1];
ok = tr * tr - 4 * this._L2_det2(A) < 0;
}
}
const tr = A[0][0] + A[1][1];
const det = this._L2_det2(A);
const disc = tr * tr - 4 * det;
const chi = this.polyX([1, -tr, det], 'X');
const S = {
dist: 'Oui : $\\chi_A$ admet deux racines réelles distinctes',
double: 'Non : valeur propre double mais $A$ n\'est pas scalaire',
cplx: 'Non dans $\\mathbb{R}$ : $\\chi_A$ n\'a pas de racine réelle',
bad: 'Oui : toute matrice réelle $2 \\times 2$ est diagonalisable'
};
let sol;
if (kind === 'dist') sol = `$\\chi_A(X) = ${chi}$, de discriminant $${disc} > 0$ : deux valeurs propres réelles distinctes, donc $A$ est diagonalisable dans $\\mathbb{R}$.`;
else if (kind === 'double') sol = `$\\chi_A(X) = ${chi}${tr === 0 ? '' : ` = ${this._L2_fx(tr / 2)}^2`}$ : valeur propre double $${tr / 2}$. Si $A$ était diagonalisable, elle serait semblable à $${this.coefStr(tr / 2, 'I_2')}$, donc égale à $${this.coefStr(tr / 2, 'I_2')}$, ce qui n'est pas le cas.`;
else sol = `$\\chi_A(X) = ${chi}$ a pour discriminant $${disc} < 0$ : aucune valeur propre réelle, $A$ n'est pas diagonalisable dans $\\mathbb{R}$ (elle l'est dans $\\mathbb{C}$).`;
return this.makeMcq('L2-RED1', 4, 'Critère de diagonalisabilité',
'Décider si une matrice $2 \\times 2$ est diagonalisable dans $\\mathbb{R}$',
`La matrice $A = ${this._L2_pm(A)}$ est-elle diagonalisable dans $\\mathbb{R}$ ?`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => [S[k], {
dist: 'Cela suppose un discriminant strictement positif. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.',
double: 'Cela suppose un discriminant nul. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.',
cplx: 'Cela suppose un discriminant strictement négatif. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.',
bad: 'La matrice $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ est un contre-exemple : sa seule valeur propre est $0$ et elle n\'est pas nulle. Étudier les racines de $\\chi_A$.'
}[k]]),
'Commence par calculer $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.',
'Racines réelles distinctes : diagonalisable. Racine double : diagonalisable seulement si $A$ est scalaire.',
sol
);
},
_L2RED1_fams(tier) {
return {
1: [this._L2RED1_tri, this._L2RED1_chi],
2: [this._L2RED1_vpOfVec, this._L2RED1_polyA],
3: [this._L2RED1_vecComp, this._L2RED1_dimE],
4: [this._L2RED1_trPow, this._L2RED1_pow]
}[tier];
},
_L2RED1_diagMat(maxL = 4, maxC = 20) {
let l1, l2, P, A;
do {
l1 = this.randInt(-maxL, maxL); l2 = this.randInt(-maxL, maxL);
P = this._L2_unimod(2);
A = this._L2_conj(P, [[l1, 0], [0, l2]]);
} while (l1 === l2 || A.flat().some((x) => Math.abs(x) > maxC) || (A[0][1] === 0 && A[1][0] === 0));
return { l1, l2, P, A };
},
_L2RED1_tri() {
let d;
do { d = [this.randInt(-4, 6), this.randInt(-4, 6), this.randInt(-4, 6)]; } while (new Set(d).size < 3);
const o = [this.randNonZero(-5, 5), this.randInt(-5, 5), this.randNonZero(-5, 5)];
const low = Math.random() < 0.5;
const M = low ? [[d[0], 0, 0], [o[0], d[1], 0], [o[1], o[2], d[2]]] : [[d[0], o[0], o[1]], [0, d[1], o[2]], [0, 0, d[2]]];
const s = [...d].sort((x, y) => x - y);
const T = (v) => `$(\\lambda_1 ; \\lambda_2 ; \\lambda_3) = ${this._L23_tup(v)}$`;
const offs = [...o].sort((x, y) => x - y);
const cand = [offs, s.map((x) => -x).sort((x, y) => x - y), [s[0], s[1], s[2] + 1], [s[0] - 1, s[1], s[2]]].filter((v) => new Set(v).size === 3 && v[0] < v[1] && v[1] < v[2]);
return this._L23_mcq('L2-RED1', 1, "Valeurs propres d'une matrice triangulaire",
'Lire le spectre d\'une matrice triangulaire',
`Déterminer les valeurs propres $\\lambda_1 < \\lambda_2 < \\lambda_3$ de la matrice $A = ${this._L2_pm(M)}$.`,
T(s), cand.map(T),
`$XI_3 - A$ est triangulaire ${low ? 'inférieure' : 'supérieure'}.`,
'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
`$\\chi_A(X) = ${d.map((r) => this._L2_fx(r)).join('')}$ : les valeurs propres sont les coefficients diagonaux, soit $${s.join(' < ')}$. Les coefficients hors diagonale n'interviennent pas.`,
`(${s.join(';')})`, 'Saisir les valeurs propres dans l\'ordre croissant : (λ1;λ2;λ3).'
);
},
_L2RED1_chi() {
let M;
do { M = [[this.randInt(-5, 6), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-5, 6)]]; } while (M.flat().filter((x) => x === 0).length > 1 || M[0][0] + M[1][1] === 0);
const t = M[0][0] + M[1][1], d = this._L2_det2(M);
const T = (u, v) => `$(b ; c) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-RED1', 1, "Polynôme caractéristique d'une matrice 2x2",
'Calculer $\\chi_A(X) = \\det(XI_2 - A)$',
`Soit $A = ${this._L2_pm(M)}$. On écrit $\\chi_A(X) = \\det(XI_2 - A) = X^2 + bX + c$. Donner $(b ; c)$.`,
T(-t, d),
[[T(t, d), 'Le signe de $b$ est à revoir : dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$.'], [T(-t, -d), 'Le signe de $c$ est à revoir : $c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$.'], [T(t, -d), 'Les deux signes sont à revoir : développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$.'], [T(-t, M[0][0] * M[1][1] + M[0][1] * M[1][0]), 'Le terme constant est calculé avec une addition : un déterminant $2 \\times 2$ est la différence de deux produits.']],
'En dimension $2$, $\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$.',
'Calcule la trace (somme des coefficients diagonaux) et le déterminant $ad - bc$ de $A$.',
`$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ : $(b ; c) = ${this._L23_tup([-t, d])}$.`,
`(${-t};${d})`, 'Saisir (b;c).'
);
},
_L2RED1_vpOfVec() {
const { l1, l2, P, A } = this._L2RED1_diagMat(5, 20);
const which = this.randChoice([0, 1]);
const l = which ? l2 : l1, other = which ? l1 : l2;
const k = this.randChoice([1, 1, -1, 2]);
const v = [P[0][which] * k, P[1][which] * k];
const Av = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
return this.makeMcq('L2-RED1', 2, 'Valeur propre associée à un vecteur propre',
'Identifier la valeur propre $\\lambda$ telle que $Av = \\lambda v$',
`Soit $A = ${this._L2_pm(A)}$ et $v = ${this._L2_col(v)}$. Sachant que $v$ est un vecteur propre de $A$, déterminer la valeur propre $\\lambda$ associée.`,
`$\\lambda = ${l}$`,
[[other, 'C\'est bien une valeur propre de $A$, mais elle n\'est pas associée à la direction de $v$. Que donne le produit $Av$ ?'], [-l, 'Erreur de signe : comparer les composantes de $Av$ à celles de $v$, signes compris.'], [Av[0] === l ? Av[1] : Av[0], 'C\'est une composante de $Av$. La valeur propre est le nombre par lequel il faut multiplier $v$ pour obtenir $Av$.'], [A[0][0] + A[1][1], 'C\'est la trace de $A$, c\'est-à-dire la somme de ses deux valeurs propres.'], [l + 1, 'Multiplier $v$ par ce nombre ne redonne pas $Av$ : comparer les deux vecteurs composante par composante.']].map(([v, m]) => [`$\\lambda = ${v}$`, m]),
'Calcule le produit $Av$ et compare-le à $v$.',
'Si $Av = \\lambda v$, le rapport des composantes non nulles de $Av$ et de $v$ donne $\\lambda$.',
`$Av = ${this._L2_col(Av)} = ${l} \\cdot ${this._L2_col(v)}$, donc $\\lambda = ${l}$.`
);
},
_L2RED1_polyA() {
let D, p, q, m1, m2;
do {
D = this._L2RED1_diagMat(3, 15);
p = this.randInt(-3, 3); q = this.randInt(-4, 4);
m1 = D.l1 ** 2 + p * D.l1 + q; m2 = D.l2 ** 2 + p * D.l2 + q;
} while (m1 === m2);
const lo = Math.min(m1, m2), hi = Math.max(m1, m2);
const B = this.poly([[1, 'A^2'], [p, 'A'], [q, 'I_2']]);
const T = (u, v) => `$(\\mu_1 ; \\mu_2) = ${this._L23_tup([u, v])}$`;
const alt = [[D.l1 + p + q, D.l2 + p + q], [D.l1 ** 2, D.l2 ** 2], [-hi, -lo], [D.l1 ** 2 - p * D.l1 + q, D.l2 ** 2 - p * D.l2 + q]]
.map(([u, v]) => [Math.min(u, v), Math.max(u, v)]).filter(([u, v]) => u !== v && !(u === lo && v === hi));
return this._L23_mcq('L2-RED1', 2, "Spectre d'un polynôme en A",
'Utiliser $Av = \\lambda v \\Rightarrow P(A)v = P(\\lambda)v$',
`Soit $A = ${this._L2_pm(D.A)}$ et $B = ${B}$. Déterminer les valeurs propres $\\mu_1 < \\mu_2$ de $B$.`,
T(lo, hi), alt.map(([u, v]) => T(u, v)),
'Commence par les valeurs propres de $A$ (trace et déterminant).',
'Si $Av = \\lambda v$, alors $P(A)v = P(\\lambda)v$ : un vecteur propre de $A$ est vecteur propre de $P(A)$.',
`$\\chi_A(X) = ${this.polyX([1, -(D.l1 + D.l2), D.l1 * D.l2], 'X')}$, donc $A$ a pour valeurs propres $${D.l1}$ et $${D.l2}$, et $A$ est diagonalisable. Avec $P(X) = ${this.polyX([1, p, q], 'X')}$ : $P(${D.l1}) = ${m1}$ et $P(${D.l2}) = ${m2}$, valeurs propres de $B = P(A)$. D'où $(\\mu_1 ; \\mu_2) = ${this._L23_tup([lo, hi])}$.`,
`(${lo};${hi})`, 'Saisir les valeurs propres de B dans l\'ordre croissant : (μ1;μ2).'
);
},
_L2RED1_vecComp() {
let D, which, v;
do {
D = this._L2RED1_diagMat(4, 20);
which = this.randChoice([0, 1]);
v = [D.P[0][which], D.P[1][which]];
} while (v[0] === 0 || v[1] === 0);
const l = which ? D.l2 : D.l1;
const k = v[0] < 0 ? -1 : 1;
v = v.map((x) => x * k);
const y = v[1];
const A = D.A;
const wrong = A[0][1] !== 0 ? this.frac(-A[0][0] * v[0], A[0][1]) : null;
return this._L23_mcq('L2-RED1', 3, "Composante d'un vecteur propre",
'Résoudre $(A - \\lambda I_2)v = 0$',
`Soit $A = ${this._L2_pm(A)}$, qui admet $\\lambda = ${l}$ pour valeur propre. Déterminer le réel $y$ tel que $v = ${this._L2_col([v[0], 'y'])}$ soit un vecteur propre de $A$ associé à $\\lambda = ${l}$.`,
`$y = ${y}$`,
[[-y, 'Erreur de signe : en isolant $y$ dans une ligne de $(A - \\lambda I_2)v = 0$, l\'autre terme change de membre, donc de signe.'], [this.frac(v[0] * v[0], y), 'Le quotient est renversé : c\'est le coefficient de $y$ dans la ligne utilisée qui passe au dénominateur.'], [wrong, 'Cette valeur annule la première composante de $Av$ : elle vient de $Av = 0$, alors qu\'il faut $Av = \\lambda v$.'], [v[0], 'Avec deux composantes égales, $Av$ n\'est pas égal à $\\lambda v$ : le calcul du produit $Av$ le montre.'], [y + 1, 'Cette valeur ne vérifie pas le système $(A - \\lambda I_2)v = 0$ : la remplacer dans les deux lignes pour le voir.'], [y - 1, 'Cette valeur ne vérifie pas le système $(A - \\lambda I_2)v = 0$ : la remplacer dans les deux lignes pour le voir.']].filter((x) => x[0] !== null).slice(0, 5).map(([x, m]) => [`$y = ${x}$`, m]),
`Écris le système $${this._L23_sh('A', l, 'I_2')} v = 0$.`,
'Utilise une ligne du système dont le coefficient de $y$ est non nul : elle relie la composante connue et $y$.',
`$${this._L23_sh('A', l, 'I_2').slice(1, -1)} = ${this._L2_pm([[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]])}$ est de rang $1$. ${A[0][1] !== 0 ? 'La première ligne' : 'La première ligne est nulle ; la seconde'} donne $${this.poly(A[0][1] !== 0 ? [[A[0][1], 'y'], [(A[0][0] - l) * v[0], '']] : [[A[1][1] - l, 'y'], [A[1][0] * v[0], '']])} = 0$, donc $y = ${y}$. Vérification : $A${this._L2_col(v)} = ${this._L2_col([A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]])} = ${l} \\cdot ${this._L2_col(v)}$.`,
String(y), 'Saisir la valeur de y.'
);
},
_L2RED1_dimE() {
const [k, dim] = this.randChoice([[2, 1], [2, 1], [2, 2], [2, 2], [3, 1], [3, 1], [3, 2], [3, 2], [3, 3], [3, 3], [3, 3]]);
const l = this.randInt(-3, 4);
let m, B;
do { m = this.randInt(-3, 4); } while (m === l);
do {
const x = this.randInt(-3, 3), y = this.randInt(-3, 3), z = this.randInt(-3, 3);
B = k === 2 ? [[0, x], [0, 0]] : [[0, x, y], [0, 0, z], [0, 0, 0]];
} while ((k === 2 ? (B[0][1] ? 1 : 0) : (B[0][1] && B[1][2] ? 2 : B[0][1] || B[0][2] || B[1][2] ? 1 : 0)) !== k - dim);
const n = k + 1, In = `I_${n}`;
const S = B.map((r) => [...r, this.randInt(-3, 3)]).concat([[...Array(k).fill(0), m - l]]);
const T = S.map((r, i) => r.map((x, j) => x + (i === j ? l : 0)));
const bloc = k - dim === 0 ? 'il ne reste que des lignes nulles au-dessus' : `il reste au-dessus le bloc $${this._L2_pm(B)}$, de rang $${k - dim}$`;
return this.makeMcq('L2-RED1', 3, "Dimension d'un sous-espace propre",
`Calculer $\\dim E_\\lambda = n - \\mathrm{rg}(A - \\lambda I_n)$`,
`Soit $A = ${this._L2_pm(T)}$. Quelle est la dimension du sous-espace propre $E_{${l}}(A) = \\ker${this._L23_sh('A', l, In)}$ ?`,
`$\\dim E_{${l}}(A) = ${dim}$`,
[1, 2, 3, 4, 0].filter((x) => x !== dim && x <= n).map((x) => [`$\\dim E_{${l}}(A) = ${x}$`, x === 0 ? `$${l}$ est un coefficient diagonal d'une matrice triangulaire : c'est une valeur propre, donc le noyau contient un vecteur non nul.` : x === n ? `Cela signifierait que $A - \\lambda ${In}$, avec $\\lambda = ${l}$, est la matrice nulle : est-ce le cas ?` : x === k ? `C'est la multiplicité de la valeur propre $${l}$ : elle majore la dimension du sous-espace propre, sans lui être toujours égale.` : `Il faudrait que $A - \\lambda ${In}$, avec $\\lambda = ${l}$, soit de rang $${n - x}$ : compter ses lignes indépendantes.`]),
`Théorème du rang : $\\dim \\ker(A - \\lambda ${In}) = ${n} - \\mathrm{rg}(A - \\lambda ${In})$.`,
`Écris la matrice $${this._L23_sh('A', l, In).slice(1, -1)}$ et cherche son rang : combien de lignes sont indépendantes ?`,
`$${this._L23_sh('A', l, In).slice(1, -1)} = ${this._L2_pm(S)}$. La dernière ligne permet d'annuler le reste de la dernière colonne ; ${bloc}. Le rang total est donc $${k - dim} + 1 = ${n - dim}$, et $\\dim E_{${l}}(A) = ${n} - ${n - dim} = ${dim}$${dim === k ? `. C'est la multiplicité de la valeur propre $${l}$ ; l'autre valeur propre $${m}$ est simple, donc $A$ est diagonalisable.` : `, strictement inférieure à la multiplicité $${k}$ de la valeur propre $${l}$ : $A$ n'est pas diagonalisable.`}`
);
},
_L2RED1_trPow() {
const D = this._L2RED1_diagMat(3, 15);
const n = this.randInt(3, 5);
const ans = D.l1 ** n + D.l2 ** n;
const t = D.l1 + D.l2;
return this.makeMcq('L2-RED1', 4, "Trace d'une puissance par diagonalisation",
'Utiliser $A = PDP^{-1} \\Rightarrow A^n = PD^nP^{-1}$',
`Soit $A = ${this._L2_pm(D.A)}$. Calculer $\\mathrm{Tr}(A^{${n}})$.`,
`$\\mathrm{Tr}(A^{${n}}) = ${ans}$`,
[t ** n, n * t, (D.l1 * D.l2) ** n, (D.A[0][0] ** n + D.A[1][1] ** n), -ans].map((x) => `$\\mathrm{Tr}(A^{${n}}) = ${x}$`),
'Commence par diagonaliser $A$ : calcule ses valeurs propres.',
'Si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$, et la trace est invariante par similitude.',
`$\\chi_A(X) = ${this.polyX([1, -t, D.l1 * D.l2], 'X')}$ a pour racines $${D.l1}$ et $${D.l2}$ (distinctes), donc $A = PDP^{-1}$ avec $D = \\mathrm{diag}(${D.l1}, ${D.l2})$. Alors $\\mathrm{Tr}(A^{${n}}) = \\mathrm{Tr}(D^{${n}}) = ${this.paren(D.l1)}^{${n}} + ${this.paren(D.l2)}^{${n}} = ${ans}$.`
);
},
_L2RED1_pow() {
let D;
do { D = this._L2RED1_diagMat(2, 8); } while (Math.abs(D.l1) + Math.abs(D.l2) < 2);
const k = 3;
const A3 = this._L2_mul(this._L2_mul(D.A, D.A), D.A);
const f = A3.flat();
const T = (v) => `$(a ; b ; c ; d) = ${this._L23_tup(v)}$`;
const A = D.A.flat();
return this._L23_mcq('L2-RED1', 4, 'Puissance d\'une matrice diagonalisable',
'Calculer $A^k = PD^kP^{-1}$',
`Soit $A = ${this._L2_pm(D.A)}$. On note $A^{${k}} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$. Donner $(a ; b ; c ; d)$.`,
T(f),
[T(A.map((x) => x ** 3)), T([f[0], f[2], f[1], f[3]]), T(A.map((x) => 3 * x)), T(f.map((x) => -x))],
'Diagonalise $A$ : $A = PDP^{-1}$ avec $D$ diagonale, puis $A^{3} = PD^{3}P^{-1}$ (ou calcule directement $A^2$ puis $A^3$).',
'Attention : on ne calcule pas une puissance de matrice coefficient par coefficient.',
`Valeurs propres : $${D.l1}$ et $${D.l2}$, $P = ${this._L2_pm(D.P)}$, $D^{3} = \\mathrm{diag}(${D.l1 ** 3}, ${D.l2 ** 3})$. Alors $A^{3} = PD^{3}P^{-1} = ${this._L2_pm(A3)}$ (on vérifie avec $A^2 = ${this._L2_pm(this._L2_mul(D.A, D.A))}$ puis $A^3 = A^2 A$).`,
`(${f.join(';')})`, 'Saisir les coefficients de A³ sous la forme (a;b;c;d).'
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const col = (v) => mat(v.map((x) => [x]));
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const lin = (c, v) => {
let s = '';
c.forEach((k, i) => {
if (!k) return;
const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
});
return s || '0';
};
const XYZ = ['x', 'y', 'z', 't'], DEG2 = ['X^2', 'X', ''];
const moinsId = (M, l, n) => lin([1, -l], [M, `I_${n}`]);
const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(', ')})`;
const rep = (l) => `(${l.join(';')})`;
const pdt = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const img = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
const colinS = (u, v) => u.every((x, i) => u.every((y, j) => x * v[j] === y * v[i]));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const inv3 = (P) => {
const m = (i, j) => { const l = [0, 1, 2].filter((k) => k !== i), c = [0, 1, 2].filter((k) => k !== j); return (P[l[0]][c[0]] * P[l[1]][c[1]] - P[l[0]][c[1]] * P[l[1]][c[0]]) * ((i + j) % 2 ? -1 : 1); };
return [0, 1, 2].map((i) => [0, 1, 2].map((j) => m(j, i)));
};
const pass3 = () => pdt([[1, 0, 0], [rnd(-1, 1), 1, 0], [rnd(-1, 1), rnd(-1, 1), 1]], [[1, rnd(-1, 1), rnd(-1, 1)], [0, 1, rnd(-1, 1)], [0, 0, 1]]);
const grand = (A) => Math.max(...A.flat().map(Math.abs));
const colonne = (A, j) => A.map((l) => l[j]);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const fleche = (x1, y1, x2, y2, c, w = 2.6) => {
const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 11 * Math.cos(a + t))},${R2(y2 - 11 * Math.sin(a + t))}`;
return `${L(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), { c, w })}<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
};
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const red1 = (a, b) => {
const p = rnd(-2, 2), q = rnd(-2, 2, [0]), u = [1, p], v = [q, p * q + 1];
const A = [[a * u[0] * v[1] - b * v[0] * u[1], -a * u[0] * v[0] + b * v[0] * u[0]], [a * u[1] * v[1] - b * v[1] * u[1], -a * u[1] * v[0] + b * v[1] * u[0]]];
return { A, u, v, a, b };
};
const vecteursPropres = () => {
const a = rnd(-3, 4), b = rnd(-3, 4, [a]), d = red1(a, b), k = rnd(1, 3), fois = (v, c) => v.map((x) => x * c);
const bons = melange([[d.u, a], [fois(d.u, pick([-1, 2, -2])), a], [d.v, b], [fois(d.v, pick([-1, 2, 3])), b]]).slice(0, k);
const mauvais = [];
while (mauvais.length < 4 - k) {
const w = !mauvais.length && Math.random() < 0.25 ? [0, 0] : [rnd(-3, 3), rnd(-3, 3)], y = img(d.A, w);
if ((w[0] || w[1]) && colinS(w, y)) continue;
if (!mauvais.some((m) => m[0] === w[0] && m[1] === w[1])) mauvais.push(w);
}
return G._multiQuestion({
titre: 'Reconnaître les vecteurs propres', competence: 'Appliquer la définition d\'un vecteur propre',
sujet: r`Soit $A = ${mat(d.A)}$. On cherche les vecteurs propres de $A$ parmi les vecteurs suivants.`,
propositions: bons.map(([x, l]) => propo(`$${col(x)}$`, true, r`Son image est $${col(img(d.A, x))}$, c'est-à-dire $${par(l)}$ fois ce vecteur : la valeur propre est $${l}$.`))
.concat(mauvais.map((x) => propo(`$${col(x)}$`, false, x[0] || x[1] ? r`Son image est $${col(img(d.A, x))}$, qui ne lui est pas colinéaire.` : 'Un vecteur propre est non nul par définition.'))),
indice: r`Calcule $Ax$ pour chaque vecteur $x$ et regarde si le résultat est colinéaire à $x$.`, indice2: r`Il faut $x \neq 0$ et $Ax = \lambda x$ : le même nombre $\lambda$ doit convenir pour les deux coordonnées.`
});
};
const autreValeur = () => {
let a, b, d;
do { a = rnd(-5, 6); b = rnd(-5, 6, [a]); d = red1(a, b); } while (!d.A[1][1]);
const tr = a + b;
return exo({
title: 'Seconde valeur propre avec la trace', skill: 'Utiliser le lien entre trace et valeurs propres',
statement: r`La matrice $A = ${mat(d.A)}$ a pour valeur propre $${a}$.

**Quelle est l'autre valeur propre ?**`,
answer: String(b), placeholder: 'Un entier',
hint1: 'Il n\'est pas nécessaire de calculer le polynôme caractéristique.', hint2: r`La somme des deux valeurs propres est égale à la trace de $A$.`,
solution: r`$\text{tr}(A) = ${d.A[0][0]} ${pm(d.A[1][1])} = ${tr}$. La somme des valeurs propres est donc $${tr}$.

L'autre valeur propre est $${tr} - ${par(a)} = ${b}$.

**Contrôle.** $\det(A) = ${a * b}$ est bien le produit $${par(a)} \times ${par(b)}$.`
});
};
const parametreValeur = () => {
let a, l, b, c;
do { a = rnd(-4, 5); l = rnd(-4, 5, [a]); b = rnd(-4, 5, [0]); c = rnd(-4, 5, [0]); } while (b * c % (l - a) || Math.abs(l - b * c / (l - a)) > 12);
const t = l - b * c / (l - a);
return exo({
title: 'Paramètre pour une valeur propre donnée', skill: 'Traduire « être valeur propre » par un déterminant nul',
statement: r`Soit $A = ${mat([[a, b], [c, 't']])}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ le nombre $${l}$ est-il une valeur propre de $A$ ?**`,
answer: String(t), placeholder: 'Un entier',
hint1: r`$\lambda$ est une valeur propre si et seulement si $\det(A - \lambda I_2) = 0$.`, hint2: r`Retire $${l}$ aux deux coefficients diagonaux, puis écris que le déterminant est nul : c'est une équation du premier degré en $t$.`,
solution: r`$${moinsId('A', l, 2)} = ${mat([[a - l, b], [c, lin([1, -l], ['t', ''])]])}$. On écrit que son déterminant est nul :
$$${par(a - l)}(${lin([1, -l], ['t', ''])}) - ${par(b)} \times ${par(c)} = 0.$$

Donc $${lin([1, -l], ['t', ''])} = \dfrac{${b * c}}{${a - l}} = ${b * c / (a - l)}$, et $t = ${t}$.

**Contrôle.** Pour $t = ${t}$, la trace vaut $${a + t}$ : l'autre valeur propre est $${a + t - l}$, et leur produit $${l * (a + t - l)}$ est bien $\det(A)$.`
});
};
const figurePropre = () => {
const petits = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x || y) petits.push([x, y]);
let A, ok, ko, l;
for (;;) {
A = [[rnd(-2, 3), rnd(-2, 3)], [rnd(-2, 3), rnd(-2, 3)]];
const v = petits.map((x) => [x, img(A, x)]).filter(([, y]) => Math.max(...y.map(Math.abs)) <= 3 && (y[0] || y[1])), propres = v.filter(([x, y]) => colinS(x, y));
if (!propres.length) continue;
ok = pick(propres); const i = ok[0][0] ? 0 : 1; l = ok[1][i] / ok[0][i];
ko = melange(v.filter(([x, y]) => !colinS(x, y) && !colinS(x, ok[0]))).slice(0, 2);
if (l === 1 || !Number.isInteger(l) || ko.length < 2 || colinS(ko[0][0], ko[1][0])) continue;
break;
}
const trio = melange([ok, ...ko]), u = 19; let body = '', w = 0, h = 0;
trio.forEach(([x, y], i) => {
const P = plan(-3, 3, -3, 3, u, 14 + i * 146, 26);
body += P.body + T(P.X(0), 16, 'ABC'[i], { s: 15 }) + fleche(P.X(0), P.Y(0), P.X(y[0]), P.Y(y[1]), RED, 2.2) + fleche(P.X(0), P.Y(0), P.X(x[0]), P.Y(x[1]), BLUE, 3.4);
w = P.X(3) + 14; h = P.Y(-3) + 12;
});
const L3 = 'ABC'[trio.indexOf(ok)], [x, y] = ok;
return exo({
title: 'Lire une valeur propre sur une figure', skill: 'Reconnaître un vecteur qui garde sa direction',
statement: r`Soit $f$ un endomorphisme du plan. Sur chaque quadrillage, le vecteur bleu (trait épais) est un vecteur $x$ et le vecteur rouge (trait fin) est son image $f(x)$.${svg(w, h, 'Trois quadrillages d\'unité 1. ' + trio.map(([a, b], i) => `En ${'ABC'[i]}, le vecteur bleu va de l'origine au point ${vec(a)} et son image rouge va de l'origine au point ${vec(b)}.`).join(' '), body)}Un seul des trois vecteurs bleus est un vecteur propre de $f$. **À quelle valeur propre est-il associé ?**`,
answer: String(l), placeholder: 'Un entier relatif',
hint1: 'Cherche le quadrillage où les deux flèches sont portées par la même droite.', hint2: 'La valeur propre est le nombre qui multiplie le vecteur bleu pour donner le rouge : elle est négative si les sens sont opposés.',
solution: r`Dans le quadrillage ${L3}, les deux vecteurs sont portés par la même droite : $x = ${vec(x)}$ et $f(x) = ${vec(y)}$.

On a $${vec(y)} = ${par(l)}\,${vec(x)}$, donc $x$ est un vecteur propre associé à la valeur propre $${l}$.

Dans les deux autres quadrillages, la direction change : ces vecteurs ne sont pas propres.`
});
};
const rangDiag = () => {
const [l, m] = [rnd(-4, 5), rnd(-4, 5)], p = rnd(2, 4), q = rnd(1, 3);
if (l === m) return rangDiag();
return exo({
title: 'Rang imposé par la diagonalisabilité', skill: 'Relier multiplicité, dimension et rang',
statement: r`Soit $A \in \mathcal{M}_{${p + q}}(\mathbb{R})$ une matrice **diagonalisable**, de polynôme caractéristique $\chi_A = ${fac(l)}^${p}${fac(m)}${q > 1 ? `^${q}` : ''}$.

**Quel est le rang de $${moinsId('A', l, p + q)}$ ?**`,
answer: String(q), placeholder: 'Un entier',
hint1: r`Quelle est la dimension du sous-espace propre $E_{${l}}$ quand $A$ est diagonalisable ?`, hint2: r`Le théorème du rang donne $\text{rg}(A - \lambda I_n) = n - \dim E_\lambda$.`,
solution: r`$A$ est diagonalisable : la dimension de chaque sous-espace propre est égale à la multiplicité de la valeur propre. Donc $\dim E_{${l}} = ${p}$.

Or $E_{${l}} = \text{Ker}(${moinsId('A', l, p + q)})$. D'après le théorème du rang, $\text{rg}(${moinsId('A', l, p + q)}) = ${p + q} - ${p} = ${q}$.

Sans l'hypothèse « diagonalisable », on saurait seulement que ce rang est au moins $${q}$.`
});
};
const diagParam = () => {
let l, m, a, c;
do { l = rnd(-3, 4); m = rnd(-3, 4, [l]); a = rnd(-4, 4, [0]); c = rnd(-4, 4, [0]); } while (a * c % (m - l));
const t = a * c / (m - l);
return exo({
title: 'Diagonalisable selon un paramètre', skill: 'Choisir un paramètre pour que les multiplicités soient égales',
statement: r`Soit $A = ${mat([[l, a, 't'], [0, m, c], [0, 0, l]])}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ la matrice $A$ est-elle diagonalisable ?**`,
answer: String(t), placeholder: 'Un entier',
hint1: 'Les valeurs propres se lisent sur la diagonale. Laquelle est double ?', hint2: r`Il faut $\dim E_{${l}} = 2$, c'est-à-dire que $${moinsId('A', l, 3)}$ soit de rang $1$.`,
solution: r`$A$ est triangulaire : $\chi_A = ${fac(l)}^2${fac(m)}$, qui est scindé. La valeur propre $${m}$ est simple : rien à vérifier. Pour $${l}$, il faut $\dim E_{${l}} = 2$.

$${moinsId('A', l, 3)} = ${mat([[0, a, 't'], [0, m - l, c], [0, 0, 0]])}$ doit être de rang $1$ : ses deux premières lignes doivent être proportionnelles. Cela s'écrit
$$${par(a)} \times ${par(c)} - ${par(m - l)}\,t = 0, \quad \text{donc} \quad t = ${t}.$$

Pour toute autre valeur de $t$, le rang est $2$, $\dim E_{${l}} = 1$ et $A$ n'est pas diagonalisable.`
});
};
const CRITERES = [
r`Oui : $\chi_A$ a trois racines réelles distinctes.`,
r`Oui : $\chi_A$ est scindé et la valeur propre double a un sous-espace propre de dimension $2$.`,
r`Non : $\chi_A$ est scindé, mais la valeur propre double a un sous-espace propre de dimension $1$.`,
r`Non : $\chi_A$ n'est pas scindé sur $\mathbb{R}$.`
];
const critere = () => {
const cas = rnd(0, 3), [a, b, c] = melange([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), s = rnd(1, 2), N = [[[a, 0, 0], [0, b, 0], [0, 0, c]], [[a, 0, 0], [0, a, 0], [0, 0, b]], [[a, 1, 0], [0, a, 0], [0, 0, b]], [[a, -s, 0], [s, a, 0], [0, 0, b]]][cas];
let A; do { const P = pass3(); A = pdt(pdt(P, N), inv3(P)); } while (grand(A) > 9 || A.flat().filter((x) => !x).length > 4);
const chi = [`${fac(a)}${fac(b)}${fac(c)}`, `${fac(a)}^2${fac(b)}`, `${fac(a)}^2${fac(b)}`, `${a ? `\\left(${fac(a)}^2 + ${s * s}\\right)` : `(X^2 + ${s * s})`}${fac(b)}`][cas];
const B = A.map((l, i) => l.map((x, j) => x - (i === j ? a : 0)));
const suite = [
r`Les trois racines sont réelles et distinctes : c'est suffisant, il n'y a aucun sous-espace propre à calculer.`,
r`Il faut étudier la racine double $${a}$ : $${moinsId('A', a, 3)} = ${mat(B)}$ est de rang $1$ (toutes ses lignes sont proportionnelles). Donc $\dim E_{${a}} = 3 - 1 = 2$ : c'est la multiplicité.`,
r`Il faut étudier la racine double $${a}$ : $${moinsId('A', a, 3)} = ${mat(B)}$ est de rang $2$. Donc $\dim E_{${a}} = 3 - 2 = 1 < 2$.`,
r`Le facteur du second degré est toujours strictement positif : il n'a pas de racine réelle. La matrice serait diagonalisable sur $\mathbb{C}$, mais pas sur $\mathbb{R}$.`
][cas];
return qcm({
title: 'Choisir le bon critère de diagonalisabilité', skill: 'Justifier qu\'une matrice est diagonalisable ou non',
statement: r`Soit $A = ${mat(A)}$. On donne $\chi_A = ${chi}$.

**$A$ est-elle diagonalisable sur $\mathbb{R}$, et pour quelle raison ?**`,
options: [CRITERES[cas], ...CRITERES.filter((_, i) => i !== cas)],
explanations: ['', ...[
cas === 3 ? r`Le facteur du second degré est toujours strictement positif : $\chi_A$ n'a pas trois racines réelles.` : r`Un des facteurs de $\chi_A$ est au carré : $\chi_A$ n'a que deux racines distinctes.`,
[r`Aucun facteur de $\chi_A$ n'est au carré : il n'y a pas de valeur propre double.`, '', r`Calcule le rang de $${moinsId('A', a, 3)}$ : la dimension du sous-espace propre est $3$ moins ce rang. Trouves-tu $2$ ?`, r`Une valeur propre double viendrait d'un facteur du premier degré au carré. Le premier facteur a-t-il une racine réelle ?`][cas],
[r`Aucun facteur de $\chi_A$ n'est au carré : il n'y a pas de valeur propre double.`, r`Calcule le rang de $${moinsId('A', a, 3)}$ : la dimension du sous-espace propre est $3$ moins ce rang. Trouves-tu $1$ ?`, '', r`Une valeur propre double viendrait d'un facteur du premier degré au carré. Le premier facteur a-t-il une racine réelle ?`][cas],
r`$\chi_A$ est écrit comme un produit de facteurs du premier degré : toutes ses racines sont réelles.`
].filter((_, i) => i !== cas)],
hint1: r`Lis d'abord $\chi_A$ : est-il scindé sur $\mathbb{R}$ ? A-t-il une racine multiple ?`, hint2: r`S'il y a une racine double $\lambda$, tout dépend du rang de $A - \lambda I_3$.`,
solution: r`On part de $\chi_A = ${chi}$.

${suite}

Conclusion : $A$ ${cas < 2 ? 'est' : 'n\'est pas'} diagonalisable sur $\mathbb{R}$.`
});
};
const polyEndo = () => {
const a = pick([1, 1, 2, -1, -2, 3]), g = rnd(-4, 4, [0]), b = rnd(-4, 4), vp = [b, b + a, b + 2 * a].sort((x, y) => x - y);
const f = `${a === 1 || a === -1 ? (a < 0 ? '-' : '') : a}`;
return exo({
title: 'Valeurs propres d\'un endomorphisme de polynômes', skill: 'Chercher des valeurs propres avec une matrice triangulaire',
statement: r`Soit $u$ l'endomorphisme de $\mathbb{R}_2[X]$ défini par $u(P) = (${lin([a, g], ['X', ''])})P'${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}P` : ''}$.

**Quelles sont ses trois valeurs propres ?**

*Les écrire dans l'ordre croissant, par exemple (-1 ; 0 ; 4).*`,
answer: rep(vp), placeholder: '(a ; b ; c)',
hint1: 'Calcule $u(1)$, $u(X)$ et $u(X^2)$, puis écris la matrice de $u$ dans cette base.', hint2: 'Cette matrice est triangulaire : ses valeurs propres se lisent sur la diagonale.',
solution: r`$u(1) = ${b}$, $u(X) = ${lin([b + a, g], ['X', ''])}$ et $u(X^2) = ${lin([b + 2 * a, 2 * g], ['X^2', 'X'])}$.

Dans la base $(1, X, X^2)$, la matrice de $u$ est
$$${mat([[b, g, 0], [0, b + a, 2 * g], [0, 0, b + 2 * a]])}.$$

Elle est triangulaire : les valeurs propres sont $${vp[0]}$, $${vp[1]}$ et $${vp[2]}$. Elles sont distinctes, donc $u$ est diagonalisable.`
});
};
const RED1_VRAI = [
propo(r`Si $\chi_A$ a $n$ racines distinctes dans $\mathbb{K}$, alors $A$ est diagonalisable.`, true, r`Chaque sous-espace propre est de dimension au moins $1$ : la somme des dimensions vaut $n$.`),
propo(r`$0$ est une valeur propre de $A$ si et seulement si $A$ n'est pas inversible.`, true, r`$0$ est valeur propre si et seulement si $\det(A) = 0$.`),
propo(r`Si $A$ est diagonalisable, alors $A^2$ est diagonalisable.`, true, r`Si $A = PDP^{-1}$, alors $A^2 = PD^2P^{-1}$ et $D^2$ est diagonale.`),
propo(r`Deux matrices semblables ont le même polynôme caractéristique.`, true, r`$\det(XI_n - P^{-1}AP) = \det(P^{-1}(XI_n - A)P) = \det(XI_n - A)$.`),
propo(r`Le spectre d'une matrice triangulaire est l'ensemble de ses coefficients diagonaux.`, true, r`$XI_n - A$ est triangulaire : son déterminant est le produit de ses coefficients diagonaux.`)
];
const RED1_FAUX = [
propo(r`Si $A$ est diagonalisable, alors $\chi_A$ a $n$ racines distinctes.`, false, r`$I_2$ est diagonale et $\chi_{I_2} = (X - 1)^2$ n'a qu'une racine.`),
propo(r`Si $\chi_A$ est scindé, alors $A$ est diagonalisable.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour polynôme caractéristique $(X - 1)^2$, mais $\dim E_1 = 1$.`),
propo(r`La somme de deux matrices diagonalisables est diagonalisable.`, false, r`$\begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas diagonalisable.`),
propo(r`Le vecteur nul est un vecteur propre associé à toute valeur propre.`, false, r`Un vecteur propre est non nul par définition.`),
propo(r`Toute matrice réelle a au moins une valeur propre réelle.`, false, r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ a pour polynôme caractéristique $X^2 + 1$, sans racine réelle.`)
];
const jugerRed1 = () => juger({
titre: 'Diagonalisation : juger des affirmations', competence: 'Connaître les critères de diagonalisabilité et leurs limites', sujet: r`Soit $n \ge 2$ et $A \in \mathcal{M}_n(\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.`,
vrai: RED1_VRAI, faux: RED1_FAUX, indice: r`Pour chaque affirmation générale, cherche un contre-exemple de taille $2$ avant de croire qu'elle est vraie.`, indice2: r`Pense à $I_2$, à une matrice triangulaire non diagonale et à la rotation d'angle $\frac{\pi}{2}$.`
});
const erreurRed1 = () => {
let a, b, d;
do { a = rnd(-3, 4); b = rnd(-3, 4, [a]); d = red1(a, b); } while (a + b === 0 || d.A.flat().some((x) => !x) || grand(d.A) > 12);
const bad = pick([1, 3, 4, 5]), tr = a + b, dt = a * b;
const faux = (v) => { const L2 = [[v[1], v[0]], [v[0], -v[1]], [v[0], v[1] + 1], [v[0] + 1, v[1]]]; return L2.find((w) => (w[0] || w[1]) && !colinS(w, img(d.A, w))); };
const u = bad === 3 ? faux(d.u) : d.u, v = bad === 4 ? faux(d.v) : d.v;
if (colinS(u, v)) return erreurRed1();
const D = bad === 5 ? [[b, 0], [0, a]] : [[a, 0], [0, b]];
return G._errorQuestion({
sujet: 'diagonaliser une matrice de taille 2', competence: 'Contrôler chaque étape d\'une diagonalisation',
intro: r`Un étudiant diagonalise $A = ${mat(d.A)}$.`,
lignes: [
r`$\chi_A = ${lin([1, bad === 1 ? tr : -tr, dt], DEG2)}$.`,
r`Les valeurs propres de $A$ sont $${a}$ et $${b}$.`,
r`$${col(u)}$ est un vecteur propre associé à $${a}$.`,
r`$${col(v)}$ est un vecteur propre associé à $${b}$.`,
r`Donc $A = PDP^{-1}$, avec $P = ${mat([[u[0], v[0]], [u[1], v[1]]])}$ et $D = ${mat(D)}$.`
],
fausse: bad,
pourquoi: { 1: r`Le coefficient de $X$ est l'opposé de la trace : $\chi_A = X^2 - \text{tr}(A)\,X + \det(A)$, avec $\text{tr}(A) = ${tr}$.`, 3: r`L'image de ce vecteur est $${col(img(d.A, u))}$, qui ne lui est pas colinéaire.`, 4: r`L'image de ce vecteur est $${col(img(d.A, v))}$, qui ne lui est pas colinéaire.`, 5: r`L'ordre des colonnes de $P$ doit être celui des valeurs propres dans $D$. Ici, la première colonne de $P$ est associée à $${a}$.` }[bad],
correction: r`$\chi_A = ${lin([1, -tr, dt], DEG2)} = ${fac(a)}${fac(b)}$. Des vecteurs propres sont $${col(d.u)}$ pour $${a}$ et $${col(d.v)}$ pour $${b}$. Donc $A = PDP^{-1}$ avec $P = ${mat([[d.u[0], d.v[0]], [d.u[1], d.v[1]]])}$ et $D = ${mat([[a, 0], [0, b]])}$.`,
indice: 'Vérifie les vecteurs en les multipliant par $A$ : l\'étudiant aurait dû le faire.', indice2: r`Rappels : $\chi_A = X^2 - \text{tr}(A)\,X + \det(A)$, et les colonnes de $P$ sont rangées comme les valeurs propres de $D$.`
}, 'L2-RED1', 3);
};
const ordreRed1 = () => pick([
() => preuve('deux vecteurs propres sont libres', r`On veut démontrer que deux vecteurs propres $x$ et $y$ de $u$, associés à des valeurs propres distinctes $\lambda$ et $\mu$, forment une famille libre.`, [
r`Soient $a$ et $b$ des scalaires tels que $ax + by = 0_E$.`,
r`On applique $u$ à cette égalité : $a\lambda x + b\mu y = 0_E$.`,
r`On retranche $\mu$ fois l'égalité de départ : $a(\lambda - \mu)x = 0_E$.`,
r`Comme $\lambda \neq \mu$ et $x \neq 0_E$, on en déduit $a = 0$.`,
r`Il reste $by = 0_E$ avec $y \neq 0_E$, donc $b = 0$ : la famille est libre.`
], r`Appliquer $u$, puis combiner les deux égalités pour éliminer un vecteur : c'est l'idée de la récurrence dans le cas général.`),
() => preuve('matrice à une seule valeur propre', r`On veut démontrer que si $A \in \mathcal{M}_n(\mathbb{K})$ est diagonalisable et a pour seule valeur propre $\lambda$, alors $A = \lambda I_n$.`, [
r`$A$ est diagonalisable : il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.`,
r`Les coefficients diagonaux de cette matrice $D$ sont des valeurs propres de $A$, donc ils sont tous égaux à $\lambda$.`,
r`Ainsi $D = \lambda I_n$, et en remplaçant : $A = P(\lambda I_n)P^{-1}$.`,
r`On sort le scalaire : $A = \lambda PP^{-1} = \lambda I_n$.`
], r`Ce résultat donne une preuve rapide de non-diagonalisabilité : une matrice qui n'a qu'une valeur propre et n'est pas un multiple de $I_n$ n'est pas diagonalisable.`),
() => preuve('la multiplicité géométrique est au plus l\'algébrique', r`Soit $\lambda$ une valeur propre de $u$, de multiplicité $m$ dans $\chi_u$, et $d = \dim E_\lambda$. On veut démontrer que $d \le m$.`, [
r`On choisit une base $(e_1, \dots, e_d)$ de $E_\lambda$ et on la complète en une base de $E$.`,
r`Dans cette base de $E$, la matrice de $u$ s'écrit $\begin{pmatrix} \lambda I_d & B \\ 0 & C \end{pmatrix}$, car $u(e_i) = \lambda e_i$ pour $i \le d$.`,
r`Cette matrice est triangulaire par blocs, donc $\chi_u = (X - \lambda)^d\,\chi_C$.`,
r`On lit sur cette factorisation que $(X - \lambda)^d$ divise $\chi_u$. L'exposant de $X - \lambda$ dans $\chi_u$ est donc au moins $d$ : $d \le m$.`
], r`Compléter une base d'un sous-espace adapté, puis calculer par blocs : ce plan sert dans presque toutes les preuves de réduction.`)
])();
const puissance = () => {
const a = pick([2, 3, -2]), b = pick([1, -1]), k = rnd(4, 6), s = rnd(1, 3), t = rnd(1, 3), d = red1(a, b);
const X0 = [s * d.u[0] + t * d.v[0], s * d.u[1] + t * d.v[1]], res = s * a ** k * d.u[0] + t * b ** k * d.v[0];
return exo({
title: 'Suite récurrente : calcul par les vecteurs propres', skill: 'Calculer A^k X₀ sans calculer A^k',
statement: r`Soit $A = ${mat(d.A)}$. On donne deux vecteurs propres de $A$ : $x = ${col(d.u)}$, associé à $${a}$, et $y = ${col(d.v)}$, associé à $${b}$.

La suite $(X_k)$ vérifie $X_{k+1} = AX_k$ et $X_0 = ${col(X0)}$.

**Quelle est la première coordonnée de $X_{${k}}$ ?**`,
answer: String(res), placeholder: 'Un entier',
hint1: r`Écris $X_0$ comme combinaison linéaire de $x$ et $y$.`, hint2: r`Si $X_0 = \alpha x + \beta y$, alors $X_k = \alpha\,${par(a)}^k x + \beta\,${par(b)}^k y$.`,
solution: r`On cherche $\alpha$ et $\beta$ tels que $X_0 = \alpha x + \beta y$ : on trouve $\alpha = ${s}$ et $\beta = ${t}$.

Donc $X_{${k}} = ${s} \times ${par(a)}^{${k}}\,x + ${t} \times ${par(b)}^{${k}}\,y = ${lin([s * a ** k, t * b ** k], ['x', 'y'])}$.

Première coordonnée : $${s * a ** k} \times ${par(d.u[0])} ${pm(t * b ** k)} \times ${par(d.v[0])} = ${res}$.`
});
};
const suiteOrdre2 = () => {
const p = rnd(-3, 5, [0]), q = rnd(-3, 5, [0, p]), s = rnd(-3, 4, [0]), t = rnd(-3, 4, [0]), [x, y] = p < q ? [p, q] : [q, p];
const S = x + y, D = -x * y, u0 = s + t, u1 = s * x + t * y;
return exo({
title: 'Suite récurrente d\'ordre 2', skill: 'Résoudre une récurrence linéaire par ses valeurs propres',
statement: r`Soit $(u_k)$ la suite définie par $u_0 = ${u0}$, $u_1 = ${u1}$ et, pour tout $k \in \mathbb{N}$, $u_{k+2} = ${lin([S, D], ['u_{k+1}', 'u_k'])}$.

Elle s'écrit $u_k = \alpha\,${par(x)}^k + \beta\,${par(y)}^k$ pour tout $k$. **Donner $(\alpha ; \beta)$.**`,
answer: rep([s, t]), placeholder: '(α ; β)',
hint1: r`Écris cette formule pour $k = 0$ et pour $k = 1$ : tu obtiens un système de deux équations.`, hint2: r`$\alpha + \beta = u_0$ et $${lin([x, y], [r`\alpha`, r`\beta`])} = u_1$.`,
solution: r`On pose $X_k = ${col(['u_k', 'u_{k+1}'])}$. Alors $X_{k+1} = ${mat([[0, 1], [D, S]])}X_k$. Le polynôme caractéristique de cette matrice est $${lin([1, -S, -D], DEG2)} = ${fac(x)}${fac(y)}$ : ses valeurs propres sont $${x}$ et $${y}$, d'où la forme annoncée.

On utilise les deux premiers termes :
$$\begin{cases} \alpha + \beta = ${u0} \\ ${lin([x, y], [r`\alpha`, r`\beta`])} = ${u1} \end{cases}$$

On trouve $\alpha = ${s}$ et $\beta = ${t}$.

**Contrôle.** La récurrence donne $u_2 = ${S * u1 + D * u0}$, et la formule donne $${par(s)} \times ${x * x} + ${par(t)} \times ${y * y} = ${s * x * x + t * y * y}$.`
});
};
const retrouverMatrice = () => {
let a, b, d;
do { a = rnd(-3, 4); b = rnd(-3, 4, [a]); d = red1(a, b); } while (grand(d.A) > 15 || !a && !b);
return exo({
title: 'Retrouver une matrice par ses éléments propres', skill: 'Reconstituer A = PDP⁻¹',
statement: r`Une matrice $A \in \mathcal{M}_2(\mathbb{R})$ vérifie :

• $x = ${vec(d.u)}$ est un vecteur propre associé à la valeur propre $${a}$ ;

• $y = ${vec(d.v)}$ est un vecteur propre associé à la valeur propre $${b}$.

On note $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. **Donner $(a ; b ; c ; d)$.**`,
answer: rep(d.A.flat()), placeholder: '(a ; b ; c ; d)',
hint1: r`Les conditions s'écrivent $Ax = ${lin([a], ['x'])}$ et $Ay = ${lin([b], ['y'])}$. Regroupe-les dans une seule égalité de matrices.`, hint2: r`$A = PDP^{-1}$, où $P$ a pour colonnes $x$ et $y$. Ici $\det(P) = 1$ : l'inverse est immédiat.`,
solution: r`On pose $P = ${mat([[d.u[0], d.v[0]], [d.u[1], d.v[1]]])}$ et $D = ${mat([[a, 0], [0, b]])}$. Comme $\det(P) = 1$, $P^{-1} = ${mat([[d.v[1], -d.v[0]], [-d.u[1], d.u[0]]])}$.

$PD = ${mat([[a * d.u[0], b * d.v[0]], [a * d.u[1], b * d.v[1]]])}$, puis $A = PDP^{-1} = ${mat(d.A)}$.

**Contrôle.** La trace de $A$ est $${d.A[0][0] + d.A[1][1]}$ : c'est bien la somme des deux valeurs propres.`
});
};
const plus = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}` : '');
const poids = (a, forme) => a.map((x, i) => {
const [p, q] = a.filter((_, j) => j !== i), D = (x - p) * (x - q);
if (forme.t === 'val') return [(forme.c - p) * (forme.c - q), D];
if (forme.t === 'der') return [2 * forme.c - p - q, D];
const [A, B] = forme.b; return [2 * (B ** 3 - A ** 3) - 3 * (p + q) * (B * B - A * A) + 6 * p * q * (B - A), 6 * D];
});
const trois = (titre, competence, a, forme, but, hint) => {
const w = poids(a, forme), t3 = w.map(([n, d]) => ff(n, d)), D0 = (a[0] - a[1]) * (a[0] - a[2]);
return exo({
title: titre, skill: competence,
statement: r`Il existe un unique triplet de réels $(\alpha ; \beta ; \gamma)$ tel que, pour tout $P \in \mathbb{R}_2[X]$,
$$${but} = ${[r`\alpha`, r`\beta`, r`\gamma`].map((l, i) => `${l}\\,P(${a[i]})`).join(' + ')}.$$

**Donner $(\alpha ; \beta ; \gamma)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; 3 ; -1).*`,
answer: rep(w.map(([n, d]) => qa(n, d))), placeholder: '(α ; β ; γ)',
hint1: 'On peut remplacer $P$ par $1$, $X$ et $X^2$, ou utiliser les polynômes de Lagrange.', hint2: hint,
solution: r`Les évaluations en $${a[0]}$, $${a[1]}$ et $${a[2]}$ forment une base du dual de $\mathbb{R}_2[X]$. C'est la base duale des polynômes de Lagrange $(L_0, L_1, L_2)$. Le premier est
$$L_0 = \frac{1}{${D0}}${fac(a[1])}${fac(a[2])}.$$

On remplace $P$ par $L_0$ : il vaut $1$ en $${a[0]}$ et $0$ en $${a[1]}$ et $${a[2]}$. Le membre de droite devient $\alpha$, et le membre de gauche se calcule : $\alpha = ${t3[0]}$.

On fait de même avec $L_1$ et $L_2$ : $\beta = ${t3[1]}$ et $\gamma = ${t3[2]}$.

**Contrôle.** Pour $P = 1$, la somme $\alpha + \beta + \gamma$ doit être égale à $${forme.t === 'val' ? 1 : forme.t === 'der' ? 0 : forme.b[1] - forme.b[0]}$ : c'est bien le cas.`.replace(r`\frac{1}{1}`, '').replace(r`\frac{1}{-1}`, '-')
});
};
const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-RED1'(tier) {
return tire(tier, {
1: [vecteursPropres, autreValeur, parametreValeur],
2: [figurePropre, rangDiag, jugerRed1, erreurRed1],
3: [diagParam, critere, polyEndo, ordreRed1],
4: [puissance, suiteOrdre2, retrouverMatrice, ordreRed1]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-RED1"] = "9b4ae3";
