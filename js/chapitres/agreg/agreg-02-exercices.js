// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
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
generateL2_RED2(tier) {
const more = this._L23_more('L2RED2', tier);
if (more) return more;
if (tier === 1 || tier === 2) {
let A, t, d;
do {
A = [[this.randInt(-4, 5), this.randInt(-4, 4)], [this.randInt(-4, 4), this.randInt(-4, 5)]];
t = A[0][0] + A[1][1];
d = this._L2_det2(A);
} while ((tier === 1 && t === 0 && d === 0) || (tier === 2 && (d === 0 || t === 0)) || A.flat().filter((x) => x === 0).length > 1);
const chi = this.polyX([1, -t, d], 'X');
if (tier === 1) {
const ans = `$A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$`;
return this.makeMcq('L2-RED2', 1, 'Théorème de Cayley-Hamilton (ordre 2)',
'Exprimer $A^2$ comme combinaison de $A$ et $I_2$',
`Soit $A = ${this._L2_pm(A)}$. D'après le théorème de Cayley-Hamilton, $A^2$ s'écrit :`,
ans,
[
[`$A^2 = ${this.poly([[t, 'A'], [d, 'I_2']])}$`, "Pars de $\\chi_A(A) = 0$ : quand tu isoles $A^2$, que devient le signe du terme en $I_2$ ?"],
[`$A^2 = ${this.poly([[-t, 'A'], [d, 'I_2']])}$`, "Pars de $\\chi_A(A) = 0$ : quand tu isoles $A^2$, les autres termes changent de membre. Que deviennent leurs signes ?"],
[`$A^2 = ${this.poly([[d, 'A'], [-t, 'I_2']])}$`, "La trace et le déterminant ont été échangés. Dans $\\chi_A$, lequel est le coefficient de $X$ ?"],
[`$A^2 = ${this.poly([[-t, 'A'], [-d, 'I_2']])}$`, "Reprends le signe du terme en $A$ : dans $\\chi_A(X)$, la trace est précédée d'un signe moins, puis ce terme change de membre."],
[`$A^2 = ${this.poly([[t + 1, 'A'], [-d, 'I_2']])}$`, "Recalcule la trace : c'est la somme des deux coefficients diagonaux de $A$."],
[`$A^2 = ${this.poly([[t, 'A'], [-d - 1, 'I_2']])}$`, "Recalcule le déterminant $ad - bc$, en faisant attention aux signes."]
],
'Cayley-Hamilton : $\\chi_A(A) = 0$.',
`Ici $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$ avec $\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$.`,
`$\\chi_A(X) = ${chi}$, donc $\\chi_A(A) = 0$ donne ${ans}.`
);
}
const ans = `$A^{-1} = ${this.poly([[this.frac(t, d), 'I_2'], [this.frac(-1, d), 'A']])}$`;
return this.makeMcq('L2-RED2', 2, 'Inverse par Cayley-Hamilton',
"Déduire l'inverse d'une matrice de son polynôme caractéristique",
`Soit $A = ${this._L2_pm(A)}$. À l'aide du théorème de Cayley-Hamilton, exprimer $A^{-1}$ en fonction de $A$ et $I_2$.`,
ans,
[
[-t, d, 1, d, "Tous les signes sont inversés. Multiplier cette expression par $A$ : le résultat est-il $I_2$ ?"],
[t, 1, -1, 1, "Multiplier cette expression par $A$ : le résultat est un multiple de $I_2$. Quelle division reste-t-il à faire ?"],
[d, t, -1, t, "La division est faite par la trace. Dans $\\chi_A(A) = 0$, quel nombre multiplie $I_2$ ?"],
[-1, d, t, d, "Les coefficients de $I_2$ et de $A$ ont été échangés. Pour les retrouver, mettre $A$ en facteur dans $\\chi_A(A) = 0$."],
[t, d, 1, d, "Vérifier le signe devant $A$ : isoler le terme en $I_2$ dans $\\chi_A(A) = 0$, puis mettre $A$ en facteur."],
[-t, d, -1, d, "Vérifier le signe devant $I_2$ : isoler le terme en $I_2$ dans $\\chi_A(A) = 0$, puis mettre $A$ en facteur."]
]
.filter(([an, ad, bn, bd]) => an * d !== t * ad || bn * d !== -bd)
.map(([an, ad, bn, bd, m]) => [`$A^{-1} = ${this.poly([[this.frac(an, ad), 'I_2'], [this.frac(bn, bd), 'A']])}$`, m]),
`$\\chi_A(X) = ${chi}$ et $\\chi_A(A) = 0$.`,
`Écris $A(${this.poly([[t, 'I_2'], [-1, 'A']])}) = ${this.coefStr(d, 'I_2')}$ puis divise par $${d}$.`,
`$${this.poly([[1, 'A^2'], [-t, 'A'], [d, 'I_2']])} = 0$ donc $A(${this.poly([[t, 'I_2'], [-1, 'A']])}) = ${this.coefStr(d, 'I_2')}$, d'où ${ans}.`
);
}
if (tier === 3) {
const base = this.randInt(-3, 3);
const pattern = this.randChoice(['aab', 'abc', 'aaa', 'aba']);
let diag;
do {
const a = base, b = this.randInt(-3, 4), c = this.randInt(-3, 4);
diag = pattern === 'aab' ? [a, a, b] : pattern === 'aba' ? [a, b, a] : pattern === 'aaa' ? [a, a, a] : [a, b, c];
} while ((pattern !== 'aaa' && new Set(diag).size === 1) || (pattern === 'abc' && new Set(diag).size < 3));
const T = [[diag[0], this.randInt(-3, 3), this.randInt(-3, 3)], [0, diag[1], this.randInt(-3, 3)], [0, 0, diag[2]]];
const fmt = (roots) => {
const cnt = {};
roots.forEach((r) => { cnt[r] = (cnt[r] || 0) + 1; });
return Object.keys(cnt).map(Number).sort((x, y) => x - y).map((r) => {
const f = this._L2_fx(r);
return cnt[r] === 1 ? f : `${f}^${cnt[r]}`;
}).join('');
};
const ans = `$\\chi_T(X) = ${fmt(diag)}$`;
const offd = [T[0][1], T[0][2], T[1][2]];
const distr = [
[`$\\chi_T(X) = ${fmt(diag.map((x) => -x))}$`, 'Les racines sont ici les opposés des coefficients diagonaux. En quelle valeur de $X$ le facteur $X - a$ s\'annule-t-il ?'],
[`$\\chi_T(X) = ${fmt([diag[0], diag[0], diag[0]])}$`, `Cela suppose que $${diag[0]}$ est la seule valeur propre. Relire les trois coefficients diagonaux.`],
[`$\\chi_T(X) = ${fmt([diag[2], diag[2], diag[1]])}$`, 'Vérifier les multiplicités : combien de fois chaque nombre apparaît-il sur la diagonale ?'],
[`$\\chi_T(X) = ${fmt(offd)}$`, 'Ces racines sont les coefficients situés au-dessus de la diagonale. Interviennent-ils dans le déterminant d\'une matrice triangulaire ?'],
[`$\\chi_T(X) = ${fmt([diag[0] + 1, diag[1], diag[2]])}$`, 'Comparer une par une les racines de ce polynôme, avec leurs multiplicités, et les coefficients diagonaux de $T$.']
];
return this._mcqMots('Comparer le degré de ce polynôme avec l\'ordre de la matrice, puis ses racines avec les coefficients diagonaux.', 'L2-RED2', 3, "Polynôme caractéristique d'une matrice triangulaire",
'Lire les valeurs propres (avec multiplicité) sur la diagonale',
`Soit $T = ${this._L2_pm(T)}$. Quel est son polynôme caractéristique $\\chi_T(X) = \\det(XI_3 - T)$ ?`,
ans, distr,
'$XI_3 - T$ est encore triangulaire.',
'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
`$\\chi_T(X) = ${diag.map((r) => this._L2_fx(r)).join('')}${diag.map((r) => this._L2_fx(r)).join('') === fmt(diag) ? '' : ` = ${fmt(diag)}`}$ : les coefficients hors diagonale n'interviennent pas.`
);
}
const idx = this.randChoice([2, 2, 3, 3, 4]), n = idx === 4 ? 4 : this.randInt(3, 4), nul = (M) => M.every((l) => l.every((x) => x === 0));
let N; let P;
do {
N = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => (j > i && this.randInt(0, 9) < (idx === 2 ? 5 : 7) ? this.randNonZero(-3, 3) : 0)));
P = [N];
while (!nul(P[P.length - 1]) && P.length < 5) P.push(this._L2_mul(P[P.length - 1], N));
} while (P.length !== idx || nul(N) || P.some((M) => M.some((l) => l.some((x) => Math.abs(x) > 30))));
if (this.randInt(0, 1)) { const s = this.shuffleArray(Array.from({ length: n }, (_, i) => i)); P = P.map((M) => s.map((i) => s.map((j) => M[i][j]))); [N] = P; }
return this.makeMcq('L2-RED2', 4, 'Indice de nilpotence',
"Calculer les puissances successives d'une matrice nilpotente",
`Soit la matrice nilpotente $N = ${this._L2_pm(N)}$. Quel est son indice de nilpotence, c'est-à-dire le plus petit entier $p \\geq 1$ tel que $N^p = 0$ ?`,
`$p = ${idx}$`, ['$p = 1$', '$p = 2$', '$p = 3$', '$p = 4$'],
'Calcule $N^2$, puis les puissances suivantes si $N^2 \\neq 0$.',
`Une matrice nilpotente de taille $${n}$ vérifie toujours $N^{${n}} = 0$, mais l'indice peut être plus petit.`,
`${P.slice(1).map((M, i) => `$N^${i + 2} = ${i + 2 === idx ? '0' : this._L2_pm(M)}$`).join(', ')}. ${idx === 2 ? '$N$ n\'est pas nulle' : `$N^${idx - 1}$ n'est pas nulle`} : l'indice de nilpotence vaut $${idx}$.`
);
},
_L2_mul(A, B) {
return A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
},
_L2_conj(P, D) {
const d = this._L2_det2(P);
const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
return this._L2_mul(this._L2_mul(P, D), Pi);
},
_L23_sh(X, l, I) {
return `(${this.poly([[1, X], [-l, I]])})`;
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
},
_L2RED2_fams(tier) {
return {
1: [this._L2RED2_annul, this._L2RED2_nil2],
2: [this._L2RED2_cube, this._L2RED2_inv],
3: [this._L2RED2_minDeg, this._L2RED2_trig],
4: [this._L2RED2_powN, this._L2RED2_mult]
}[tier];
},
_L2RED2_mat2() {
let A, t, d;
do {
A = [[this.randInt(-4, 5), this.randInt(-4, 4)], [this.randInt(-4, 4), this.randInt(-4, 5)]];
t = A[0][0] + A[1][1]; d = this._L2_det2(A);
} while (d === 0 || t === 0 || A.flat().filter((x) => x === 0).length > 1);
return { A, t, d };
},
_L2RED2_annul() {
const { A, t, d } = this._L2RED2_mat2();
const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-RED2', 1, 'Polynôme annulateur de degré 2',
'Appliquer le théorème de Cayley-Hamilton',
`Soit $A = ${this._L2_pm(A)}$. Déterminer les réels $\\alpha$ et $\\beta$ tels que $A^2 + \\alpha A + \\beta I_2 = 0$ (donnés par le théorème de Cayley-Hamilton).`,
T(-t, d), [[T(t, d), 'Le signe de $\\alpha$ est à revoir : dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$.'], [T(-t, -d), 'Le signe de $\\beta$ est à revoir : le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$.'], [T(t, -d), 'Ce sont les coefficients de l\'égalité où $A^2$ est isolé. Ici, tous les termes sont dans le même membre.'], [T(d, -t), 'Les deux coefficients sont échangés : $\\alpha$ multiplie $A$ et $\\beta$ multiplie $I_2$.']],
'D\'après le théorème de Cayley-Hamilton, $A$ annule son polynôme caractéristique $\\chi_A$.',
`$\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$ ; calcule la trace et le déterminant de $A$.`,
`$\\mathrm{Tr}(A) = ${t}$, $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ et $${this.poly([[1, 'A^2'], [-t, 'A'], [d, 'I_2']])} = 0$ : $(\\alpha ; \\beta) = ${this._L23_tup([-t, d])}$.`,
`(${-t};${d})`, 'Saisir (α;β).'
);
},
_L2RED2_nil2() {
let a, b, c;
do { a = this.randNonZero(-5, 5); b = this.randInt(-5, 5); c = this.randNonZero(-5, 5); } while (Math.abs(a * c) < 2);
const N = [[0, a, b], [0, 0, c], [0, 0, 0]];
const N2 = this._L2_mul(N, N);
return this.makeMcq('L2-RED2', 1, "Carré d'une matrice strictement triangulaire",
'Calculer les puissances d\'une matrice nilpotente',
`Soit $N = ${this._L2_pm(N)}$. Calculer le coefficient $(N^2)_{13}$ (ligne $1$, colonne $3$) de $N^2$.`,
`$(N^2)_{13} = ${N2[0][2]}$`,
[[b * b, 'C\'est le carré du coefficient $(1, 3)$ : le carré d\'une matrice ne s\'obtient pas en élevant chaque coefficient au carré.'], [a * b, 'Ce produit utilise deux coefficients de la ligne $1$. Il faut multiplier la ligne $1$ par la colonne $3$.'], [b * c, 'Ce produit utilise deux coefficients de la colonne $3$. Il faut multiplier la ligne $1$ par la colonne $3$.'], [a + c, 'Les deux coefficients utiles sont additionnés : dans un produit ligne par colonne, ils se multiplient.'], [-a * c, 'Erreur de signe : aucun signe moins ne s\'ajoute dans un produit de matrices, seuls comptent les signes des coefficients.']].map(([x, m]) => [`$(N^2)_{13} = ${x}$`, m]),
'Le coefficient $(1, 3)$ de $N^2$ est $\\sum_{k} N_{1,k} N_{k,3}$.',
'Seul le terme $k = 2$ peut être non nul, car $N_{11} = 0$ et $N_{33} = 0$.',
`$(N^2)_{13} = \\sum_{k} N_{1,k} N_{k,3}$ ; seul le terme $k = 2$ est non nul : $(N^2)_{13} = N_{1,2} N_{2,3} = ${this.paren(a)} \\times ${this.paren(c)} = ${a * c}$. C'est le seul coefficient non nul de $N^2$, et $N^3 = 0$.`
);
},
_L2RED2_cube() {
const { A, t, d } = this._L2RED2_mat2();
const al = t * t - d, be = -t * d;
const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-RED2', 2, 'Puissance par Cayley-Hamilton',
'Exprimer $A^3$ comme combinaison de $A$ et $I_2$',
`Soit $A = ${this._L2_pm(A)}$. À l'aide du théorème de Cayley-Hamilton, déterminer les réels $\\alpha, \\beta$ tels que $A^3 = \\alpha A + \\beta I_2$.`,
T(al, be), [T(t * t + d, -t * d), T(t * t - d, t * d), T(t, -d), T(t ** 3, -(d ** 2))].filter((x) => x !== T(al, be)),
'Cayley-Hamilton donne $A^2 = \\mathrm{Tr}(A) A - \\det(A) I_2$.',
'Multiplie cette relation par $A$, puis remplace de nouveau $A^2$.',
`$\\mathrm{Tr}(A) = ${t}$, $\\det(A) = ${d}$ : $A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$. En multipliant par $A$ : $A^3 = ${this.poly([[t, 'A^2'], [-d, 'A']])}$, puis en remplaçant $A^2$ : $A^3 = ${this.poly([[al, 'A'], [be, 'I_2']])}$.`,
`(${al};${be})`, 'Saisir (α;β).'
);
},
_L2RED2_inv() {
const { A, t, d } = this._L2RED2_mat2();
const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-RED2', 2, "Inverse par Cayley-Hamilton (coefficients)",
'Déduire $A^{-1}$ de $\\chi_A(A) = 0$',
`Soit $A = ${this._L2_pm(A)}$, inversible. Déterminer $\\alpha, \\beta$ tels que $A^{-1} = \\alpha A + \\beta I_2$.`,
T(this.frac(-1, d), this.frac(t, d)),
[[T(this.frac(1, d), this.frac(-t, d)), 'Les deux signes sont inversés : isoler d\'abord $\\det(A) I_2$ dans l\'égalité de Cayley-Hamilton.'], [T(this.frac(-1, d), this.frac(-t, d)), 'Le signe de $\\beta$ est à revoir : quand on isole $\\det(A) I_2$, le terme $-\\mathrm{Tr}(A) A$ change de membre, donc de signe.'], [T(this.frac(t, d), this.frac(-1, d)), 'Les deux coefficients sont échangés : après multiplication par $A^{-1}$, c\'est le terme en $A^2$ qui donne le terme en $A$.'], [T(-1, t), 'Il manque la division par $\\det(A)$ : cette combinaison est égale à $\\det(A)\\,A^{-1}$.']],
'Cayley-Hamilton : $A^2 - \\mathrm{Tr}(A) A + \\det(A) I_2 = 0$.',
'Factorise par $A$ : $A\\,(\\mathrm{Tr}(A) I_2 - A) = \\det(A) I_2$, puis divise par $\\det(A)$.',
`$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, d'où $A(${this.poly([[t, 'I_2'], [-1, 'A']])}) = ${this.coefStr(d, 'I_2')}$ et $A^{-1} = ${this.poly([[this.frac(-1, d), 'A'], [this.frac(t, d), 'I_2']])}$.`,
`(${this.frac(-1, d).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')};${this.frac(t, d).replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')})`,
'Saisir (α;β), fractions irréductibles acceptées (par exemple (-1/3;2/3)).'
);
},
_L2RED2_minDeg() {
let l, m;
do { l = this.randInt(-3, 4); m = this.randInt(-3, 4); } while (l === m);
const a = Math.random() < 0.5 ? 0 : this.randNonZero(-3, 3);
const b = this.randInt(-3, 3), c = this.randInt(-3, 3);
const T = [[l, a, b], [0, l, c], [0, 0, m]];
const deg = a === 0 ? 2 : 3;
return this.makeMcq('L2-RED2', 3, 'Degré du polynôme minimal',
'Déterminer le polynôme minimal d\'une matrice triangulaire',
`Soit $T = ${this._L2_pm(T)}$. Quel est le degré du polynôme minimal $\\pi_T$ ?`,
`$\\deg \\pi_T = ${deg}$`,
[[1, 'Un polynôme minimal de degré $1$ signifierait que $T$ est un multiple de l\'identité : est-ce le cas ?'], [2, `Il faudrait que $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')}$ soit la matrice nulle : effectuer ce produit.`], [3, 'C\'est le degré du polynôme caractéristique : un diviseur plus petit, qui a les mêmes racines, annule-t-il déjà $T$ ?'], [4, 'D\'après le théorème de Cayley-Hamilton, le polynôme minimal divise le polynôme caractéristique : quel est le degré de ce dernier ?']].filter(([x]) => x !== deg).map(([x, m]) => [`$\\deg \\pi_T = ${x}$`, m]),
`$\\pi_T$ divise $\\chi_T(X) = ${this._L2_fx(l)}^2${this._L2_fx(m)}$ et a les mêmes racines.`,
`Teste si $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')} = 0$.`,
`$\\pi_T$ est $${this._L2_fx(l)}${this._L2_fx(m)}$ ou $${this._L2_fx(l)}^2${this._L2_fx(m)}$. ${a === 0 ? `Ici $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')} = 0$ (le bloc associé à $${l}$ est scalaire), donc $\\pi_T = ${this._L2_fx(l)}${this._L2_fx(m)}$, de degré $2$ : $T$ est diagonalisable.` : `Le produit $${this._L23_sh('T', l, 'I_3')}${this._L23_sh('T', m, 'I_3')}$ a pour coefficient $(1, 2)$ la valeur $${a} \\times ${this.paren(l - m)} \\neq 0$, donc $\\pi_T = \\chi_T$, de degré $3$ : $T$ n'est pas diagonalisable.`}`
);
},
_L2RED2_trig() {
let l, P, A;
do {
l = this.randInt(-3, 3);
P = this._L2_unimod(2);
A = this._L2_conj(P, [[l, 1], [0, l]]);
} while (A.flat().some((x) => Math.abs(x) > 15) || P[0][0] === 0);
const v = [P[0][0], P[1][0]];
const ok = v[1] % v[0] === 0;
if (!ok) return this._L2RED2_trig();
const y = v[1] / v[0];
const T = (u, w) => `$(\\lambda ; y) = ${this._L23_tup([u, w])}$`;
return this._L23_mcq('L2-RED2', 3, 'Trigonalisation : valeur propre double',
'Trigonaliser une matrice $2 \\times 2$ à polynôme caractéristique scindé',
`Soit $A = ${this._L2_pm(A)}$. Son polynôme caractéristique admet une racine double $\\lambda$, et $E_\\lambda(A)$ est la droite engendrée par $${this._L2_col([1, 'y'])}$. Donner $(\\lambda ; y)$.`,
T(l, y), [T(-l, y), T(l, -y), T(2 * l, y), T(l, y + 1)].filter((x) => x !== T(l, y)),
'La racine double vaut la moitié de la trace.',
'Résous $(A - \\lambda I_2) v = 0$ avec $v = (1, y)$.',
`$\\mathrm{Tr}(A) = ${2 * l}$, $\\det(A) = ${l * l}$, donc $\\chi_A(X) = ${this._L2_fx(l)}^2$ et $\\lambda = ${l}$. $${this._L23_sh('A', l, 'I_2').slice(1, -1)} = ${this._L2_pm([[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]])}$ est de rang $1$ et annule $(1, ${y})$. $A$ n'étant pas scalaire, elle n'est pas diagonalisable, mais elle est semblable à $\\begin{pmatrix} ${l} & 1 \\\\ 0 & ${l} \\end{pmatrix}$ dans une base commençant par ce vecteur propre.`,
`(${l};${y})`, 'Saisir (λ;y).'
);
},
_L2RED2_powN() {
const l = this.randChoice([-2, -1, 1, 2]);
let a, b, c;
do { a = this.randNonZero(-3, 3); b = this.randInt(-3, 3); c = this.randNonZero(-3, 3); } while (false);
const n = this.randInt(4, 7);
const A = [[l, a, b], [0, l, c], [0, 0, l]];
const C2 = n * (n - 1) / 2;
const ans = n * l ** (n - 1) * b + C2 * l ** (n - 2) * a * c;
return this.makeMcq('L2-RED2', 4, "Puissance n-ième d'une matrice λI + N",
'Utiliser la formule du binôme avec $N$ nilpotente commutant avec $\\lambda I_3$',
`Soit $A = ${this._L2_pm(A)}$. Calculer le coefficient $(A^{${n}})_{13}$ (ligne $1$, colonne $3$).`,
`$(A^{${n}})_{13} = ${ans}$`,
[n * l ** (n - 1) * b, C2 * l ** (n - 2) * a * c, b ** n, n * l ** (n - 1) * b + n * l ** (n - 2) * a * c, -ans].map((x) => `$(A^{${n}})_{13} = ${x}$`),
`Écris $A = ${this.coefStr(l, 'I_3')} + N$ avec $N$ strictement triangulaire, donc $N^3 = 0$.`,
`$${this.coefStr(l, 'I_3')}$ et $N$ commutent : $A^{${n}} = \\sum_{k=0}^{2} \\binom{${n}}{k} ${this.paren(l)}^{${n} - k} N^k$.`,
`$N^2$ n'a qu'un coefficient non nul : $(N^2)_{13} = ${this.paren(a)} \\times ${this.paren(c)} = ${a * c}$. Donc $(A^{${n}})_{13} = \\binom{${n}}{1} ${this.paren(l)}^{${n - 1}} \\times ${this.paren(b)} + \\binom{${n}}{2} ${this.paren(l)}^{${n - 2}} \\times ${this.paren(a * c)} = ${n * l ** (n - 1) * b} ${this.formatSign(C2 * l ** (n - 2) * a * c)} = ${ans}$.`
);
},
_L2RED2_mult() {
let a, b;
do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); } while (a === b);
const p = this.randChoice([1, 2]), q = 3 - p;
const t = p * a + q * b;
const T = (u, v) => `$(\\dim E_{${a}} ; \\dim E_{${b}}) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-RED2', 4, 'Polynôme annulateur scindé à racines simples',
'Utiliser le polynôme minimal pour diagonaliser et lire les multiplicités',
`Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ telle que $${this._L23_sh('A', a, 'I_3')}${this._L23_sh('A', b, 'I_3')} = 0$, avec $A \\neq ${this.poly([[a, 'I_3']])}$, $A \\neq ${this.poly([[b, 'I_3']])}$ et $\\mathrm{Tr}(A) = ${t}$. Déterminer $(\\dim E_{${a}}(A) ; \\dim E_{${b}}(A))$.`,
T(p, q), [T(q, p), T(1, 1), T(3, 0), T(0, 3)].filter((x) => x !== T(p, q)),
`Le polynôme $${this._L2_fx(a)}${this._L2_fx(b)}$ est scindé à racines simples et annule $A$ : que peut-on en déduire pour $A$ ?`,
`$A$ est diagonalisable avec des valeurs propres dans $\\{${Math.min(a, b)}, ${Math.max(a, b)}\\}$ ; la trace est la somme des valeurs propres comptées avec multiplicité.`,
`Le polynôme annulateur est scindé à racines simples, donc $A$ est diagonalisable, semblable à une matrice diagonale de coefficients $${a}$ ($p$ fois) et $${b}$ ($q$ fois), $p + q = 3$. Comme $A$ n'est pas scalaire, $p, q \\geq 1$. La trace donne $${this.poly([[a, 'p'], [b, 'q']])} = ${t}$ avec $p + q = 3$, d'où $(p ; q) = ${this._L23_tup([p, q])}$.`,
`(${p};${q})`, 'Saisir les deux dimensions : (p;q).'
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const DEDICATED = {
'agreg-02'(t, id) {
const fam = {
traceAnnulateur() {
const n = R(4, 8), k = R(1, n - 1);
const a = NZ(-4, 4);
let b = NZ(-4, 4);
while (b === a) b = NZ(-4, 4);
const tr = k * a + (n - k) * b;
const fac = (x) => `(A ${U.formatSign(-x)}I_{${n}})`;
return ask(id, t, 'Multiplicité et trace', 'Exploiter un polynôme annulateur',
r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{C})$ telle que $${fac(a)}${fac(b)} = 0$ et $\operatorname{tr}(A) = ${tr}$. Quelle est la dimension du sous-espace propre $\ker(A ${U.formatSign(-a)}I_{${n}})$ ?`,
`$${k}$`, [`$${n - k}$`, `$${k + 1}$`, `$${Math.max(0, k - 1)}$`, `$${n}$`],
r`Le polynôme annulateur est scindé à racines simples : que peut-on dire de $A$ ?`,
r`Notez $k$ la dimension cherchée : la trace vaut $${a === 1 ? '' : a === -1 ? '-' : a}k ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${n} - k)$.`,
r`$A$ annule $(X ${U.formatSign(-a)})(X ${U.formatSign(-b)})$, scindé à racines simples : $A$ est diagonalisable, à valeurs propres dans $\{${a} ; ${b}\}$. Avec $k = \dim\ker(A ${U.formatSign(-a)}I_{${n}})$, on a $\operatorname{tr}(A) = ${a}k ${U.formatSign(b)}(${n} - k) = ${tr}$, d'où $${a - b}k = ${tr - n * b}$ et $k = ${k}$.`, k);
},
commutant() {
const parts = [];
const s = R(2, 4);
for (let i = 0; i < s; i++) parts.push(R(1, 3));
const n = parts.reduce((x, y) => x + y, 0);
const vals = U.pickDistinct([-3, -2, -1, 0, 1, 2, 3, 4, 5], s).sort((x, y) => x - y);
const dim = parts.reduce((x, y) => x + y * y, 0);
const chi = vals.map((v, i) => `${v === 0 ? 'X' : `(X ${U.formatSign(-v)})`}${parts[i] > 1 ? `^{${parts[i]}}` : ''}`).join('');
return ask(id, t, 'Dimension du commutant', 'Étudier les endomorphismes qui commutent',
r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{C})$ une matrice **diagonalisable** de polynôme caractéristique $${chi}$. Quelle est la dimension du sous-espace $\{M : AM = MA\}$ ?`,
`$${dim}$`, [[`$${n}$`, r`C'est le minimum possible, atteint quand les valeurs propres sont toutes simples. Est-ce le cas ici ?`],
[`$${s}$`, r`C'est la dimension de l'espace des polynômes en $A$. D'autres matrices commutent avec $A$.`],
[`$${n * n}$`, r`Toutes les matrices ne commutent avec $A$ que si $A$ est une homothétie. Ici, $A$ a plusieurs valeurs propres.`],
[`$${n * n - dim}$`, r`C'est le nombre de coefficients situés hors des blocs diagonaux, dans une base de vecteurs propres : ceux-là doivent être nuls.`]],
r`$M$ commute avec $A$ si et seulement si $M$ laisse stable chaque sous-espace propre de $A$.`,
r`Dans une base de vecteurs propres, $M$ est diagonale par blocs ; la taille des blocs est donnée par les multiplicités.`,
r`Dans une base de vecteurs propres, $M$ est diagonale par blocs, de tailles les multiplicités $${parts.join(', ')}$. La dimension vaut $${parts.map((p) => `${p}^2`).join(' + ')} = ${dim}$.`, dim);
},
puissanceDunford() {
const a = pick([-2, -1, 1, 2, 3]), b = NZ(-4, 4), k = R(3, 6);
const v = k * b * Math.pow(a, k - 1);
return ask(id, t, 'Puissance par la décomposition de Dunford', 'Utiliser une décomposition de Dunford',
r`Soit $A = ${mat([[a, b], [0, a]])}$. Calculez le coefficient en première ligne, deuxième colonne, de $A^{${k}}$.`,
`$${v}$`, [`$${Math.pow(b, k)}$`, `$${b * Math.pow(a, k - 1)}$`, `$${k * b * Math.pow(a, k)}$`, `$${-v}$`],
r`Écrivez $A = D + N$ avec $D$ scalaire et $N$ nilpotente.`,
r`$D$ et $N$ commutent et $N^2 = 0$ : la formule du binôme n'a que deux termes non nuls.`,
r`$A = ${a}I_2 + N$ avec $N = ${mat([[0, b], [0, 0]])}$ et $N^2 = 0$. Donc $A^{${k}} = ${U.paren(a)}^{${k}} I_2 + ${k} \times ${U.paren(a)}^{${k - 1}} N$. Le coefficient cherché est $${k} \times ${U.paren(a)}^{${k - 1}} \times ${U.paren(b)} = ${v}$.`, v);
},
minimalJordan() {
const nl = R(2, 3);
const vals = U.pickDistinct([-2, -1, 0, 1, 2, 3], nl);
const blocks = vals.map(() => {
const m = R(1, 3), out = [];
for (let i = 0; i < m; i++) out.push(R(1, 4));
return out.sort((x, y) => y - x);
});
const n = blocks.flat().reduce((x, y) => x + y, 0);
const deg = blocks.reduce((x, y) => x + y[0], 0);
const list = vals.map((v, i) => blocks[i].map((s) => `$J_{${s}}(${v})$`).join(', ')).join(', ');
const mu = vals.map((v, i) => `${v === 0 ? 'X' : `(X ${U.formatSign(-v)})`}${blocks[i][0] > 1 ? `^{${blocks[i][0]}}` : ''}`).join('');
const geo = blocks.reduce((x, y) => x + y.length, 0);
if (t >= 3 && Math.random() < 0.5) {
return ask(id, t, 'Dimension d\'un sous-espace propre et blocs de Jordan', 'Lire une réduite de Jordan',
r`$J_k(\lambda)$ désigne le bloc de Jordan de taille $k$ associé à $\lambda$. Une matrice $A$ est diagonale par blocs, de blocs ${list}. Quelle est la somme des dimensions des sous-espaces propres de $A$ ?`,
`$${geo}$`, [`$${n}$`, `$${nl}$`, `$${deg}$`, `$${geo + 1}$`],
r`Quelle est la dimension du sous-espace propre d'un seul bloc de Jordan ?`,
r`Chaque bloc $J_k(\lambda)$ contribue pour une droite au sous-espace propre associé à $\lambda$.`,
r`$J_k(\lambda) - \lambda I_k$ est de rang $k - 1$ : chaque bloc apporte une dimension. La somme cherchée est le nombre de blocs, soit $${geo}$. ${geo === n ? 'La matrice est ici diagonale.' : `Comme $${geo} < ${n}$, la matrice n'est pas diagonalisable.`}`, geo);
}
return ask(id, t, 'Degré du polynôme minimal', 'Lire une réduite de Jordan',
r`$J_k(\lambda)$ désigne le bloc de Jordan de taille $k$ associé à $\lambda$. Une matrice $A$ est diagonale par blocs, de blocs ${list}. Quel est le degré de son polynôme minimal ?`,
`$${deg}$`, [`$${n}$`, `$${nl}$`, `$${geo}$`, `$${deg + 1}$`],
r`Le polynôme minimal d'une matrice diagonale par blocs est le ppcm de ceux des blocs.`,
r`Pour chaque valeur propre, seul le plus grand bloc compte.`,
r`Le polynôme minimal de $J_k(\lambda)$ est $(X - \lambda)^k$. Le ppcm est $\mu_A = ${mu}$, de degré $${deg}$.`, deg);
},
tracePuissance() {
const vals = [R(-3, 3), R(-3, 3), R(-3, 3)];
const k = R(2, 4);
const e1 = vals[0] + vals[1] + vals[2];
const e2 = vals[0] * vals[1] + vals[0] * vals[2] + vals[1] * vals[2];
const e3 = vals[0] * vals[1] * vals[2];
const v = vals.reduce((x, y) => x + Math.pow(y, k), 0);
return ask(id, t, 'Trace d\'une puissance', 'Utiliser les valeurs propres',
r`Le polynôme caractéristique de $A \in \mathcal{M}_3(\mathbb{C})$ est $\chi_A = ${U.polyX([1, -e1, e2, -e3], 'X')}$. Calculez $\operatorname{tr}(A^{${k}})$.`,
`$${v}$`, [`$${Math.pow(e1, k)}$`, `$${-v}$`, `$${v + e1}$`, `$${e1 * e1 - e2}$`],
r`$A$ est trigonalisable sur $\mathbb{C}$ : quelles sont les valeurs propres de $A^{${k}}$, avec multiplicité ?`,
r`Cherchez les racines entières de $\chi_A$, ou utilisez les sommes de Newton.`,
r`$\chi_A$ a pour racines, avec multiplicité, $${vals.slice().sort((x, y) => x - y).join(' ; ')}$. En trigonalisant $A$, on voit que $A^{${k}}$ a pour valeurs propres leurs puissances $${k}$-ièmes : $\operatorname{tr}(A^{${k}}) = ${vals.slice().sort((x, y) => x - y).map((x) => `${U.paren(x)}^{${k}}`).join(' + ')} = ${v}$.`, v);
},
expNilpotent() {
const a = NZ(-4, 4), b = NZ(-4, 4), c = NZ(-4, 4);
const num = 2 * c + a * b;
return ask(id, t, 'Exponentielle d\'une matrice nilpotente', 'Calculer une exponentielle de matrice',
r`Soit $N = ${mat([[0, a, c], [0, 0, b], [0, 0, 0]])}$. Calculez le coefficient en première ligne, troisième colonne, de $\exp(N)$.`,
`$${U.frac(num, 2)}$`, [`$${c}$`, `$${c + a * b}$`, `$${U.frac(a * b, 2)}$`, `$${U.frac(num + 2, 2)}$`],
r`$N$ est nilpotente : la somme qui définit $\exp(N)$ est finie.`,
r`$N^3 = 0$, donc $\exp(N) = I_3 + N + \frac{1}{2}N^2$.`,
r`$N^3 = 0$ et $N^2$ a pour seul coefficient non nul $${U.paren(a)} \times ${U.paren(b)} = ${a * b}$, en première ligne et troisième colonne. Donc le coefficient cherché de $\exp(N) = I_3 + N + \frac{1}{2}N^2$ est $${c} ${a * b < 0 ? '-' : '+'} \frac{${Math.abs(a * b)}}{2} = ${U.frac(num, 2)}$.`,
num % 2 === 0 ? num / 2 : `${num}/2`);
},
classes() {
const n = R(4, 9), k = R(2, 4);
const roots = U.pickDistinct([-2, -1, 0, 1, 2, 3], k).sort((x, y) => x - y);
const bin = (N, K) => { let v = 1; for (let i = 1; i <= K; i++) v = (v * (N - K + i)) / i; return Math.round(v); };
const v = bin(n + k - 1, k - 1);
const P = roots.map((x) => (x === 0 ? 'A' : `(A ${U.formatSign(-x)}I_{${n}})`)).join('');
return ask(id, t, 'Classes de similitude des solutions d\'une équation', 'Classer des endomorphismes à similitude près',
r`Combien y a-t-il de classes de similitude de matrices $A \in \mathcal{M}_{${n}}(\mathbb{C})$ vérifiant $${P} = 0$ ?`,
`$${v}$`, [`$${Math.pow(k, n)}$`, `$${bin(n, k)}$`, `$${bin(n - 1, k - 1)}$`, `$${k}$`],
r`Ces matrices sont diagonalisables. Qu'est-ce qui détermine la classe de similitude d'une matrice diagonalisable ?`,
r`On compte les familles de $${k}$ entiers naturels (les multiplicités, éventuellement nulles) de somme $${n}$.`,
r`Le polynôme est scindé à racines simples : $A$ est diagonalisable, et sa classe est déterminée par les dimensions $m_1, \dots, m_{${k}}$ des noyaux $\ker(A - \lambda I)$, entiers naturels de somme $${n}$. Il y en a $\binom{${n + k - 1}}{${k - 1}} = ${v}$.`, v);
}
};
const byTier = {
1: ['traceAnnulateur', 'puissanceDunford', 'tracePuissance'],
2: ['commutant', 'puissanceDunford', 'expNilpotent', 'tracePuissance'],
3: ['minimalJordan', 'expNilpotent', 'commutant', 'classes'],
4: ['minimalJordan', 'classes', 'commutant']
};
return fam[pick(byTier[t])]();
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-02': ['L2-RED1', 'L2-RED2']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
const VOUS_SURS = {
fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
};
const VOUS_VERBES = Object.assign({
essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
}, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
+ 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
+ 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
const kept = [];
const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
.replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
let start = true, link = 0, imperative = false, subject = false;
const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
if (!/^\p{L}/u.test(tok)) {
if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
else if (tok[0] === '\uE000') { start = false; link = 0; }
else if (/[,(]/.test(tok)) link = 2;
return tok;
}
const w = tok.toLowerCase();
const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
if (SUJETS.has(w)) subject = true;
link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
start = false;
return tok;
});
return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
}
const NOTATIONS = {};
function licence(chapterId, sources, t) {
const skipped = SKIPPED[chapterId] || [];
let q = null;
for (let i = 0; i < 20 && !q; i++) {
q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
if (q && skipped.includes(q.title)) q = null;
}
if (!q) return null;
const notation = NOTATIONS[chapterId];
if (notation) {
const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
}
['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
if (typeof q[k] !== 'string') return;
q[k] = vouvoyer(q[k]);
if (chapterId === 'agreg-08') {
q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
}
});
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
return q;
}
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
_agregGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
if (!ded && !sources.length) return null;
if (Math.random() < STATIC_SHARE[t]) return null;
const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
let q = null;
try {
q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._agregGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-02"] = "a050aa";
