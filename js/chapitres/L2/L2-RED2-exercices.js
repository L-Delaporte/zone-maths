// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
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
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const pdt = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const img = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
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
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const inv3 = (P) => {
const m = (i, j) => { const l = [0, 1, 2].filter((k) => k !== i), c = [0, 1, 2].filter((k) => k !== j); return (P[l[0]][c[0]] * P[l[1]][c[1]] - P[l[0]][c[1]] * P[l[1]][c[0]]) * ((i + j) % 2 ? -1 : 1); };
return [0, 1, 2].map((i) => [0, 1, 2].map((j) => m(j, i)));
};
const pass3 = () => pdt([[1, 0, 0], [rnd(-1, 1), 1, 0], [rnd(-1, 1), rnd(-1, 1), 1]], [[1, rnd(-1, 1), rnd(-1, 1)], [0, 1, rnd(-1, 1)], [0, 0, 1]]);
const grand = (A) => Math.max(...A.flat().map(Math.abs));
const colonne = (A, j) => A.map((l) => l[j]);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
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
const fm = (M, l, n) => (l ? `(${moinsId(M, l, n)})` : M);
const plus = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}` : '');
const polyMatrice = () => {
const a = rnd(-3, 4), d = rnd(-3, 4, [a]), b = rnd(-3, 4, [0]), p = rnd(-4, 4, [0]), q = rnd(-5, 5, [0]), f = (x) => x * x + p * x + q, res = [[f(a), b * (a + d + p)], [0, f(d)]];
return exo({
title: 'Remplacer X par une matrice', skill: 'Évaluer un polynôme en une matrice',
statement: r`Soit $P = ${lin([1, p, q], DEG2)}$ et $A = ${mat([[a, b], [0, d]])}$. On note $P(A) = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.

**Donner $(a ; b ; c ; d)$.**`,
answer: rep(res.flat()), placeholder: '(a ; b ; c ; d)',
hint1: 'Commence par calculer $A^2$.', hint2: r`Le terme constant $${q}$ devient $${lin([q], ['I_2'])}$ : il ne s'ajoute qu'aux coefficients diagonaux.`,
solution: r`$A^2 = ${mat([[a * a, b * (a + d)], [0, d * d]])}$ et $P(A) = ${lin([1, p, q], ['A^2', 'A', 'I_2'])}$.

Coefficient par coefficient, $P(A) = ${mat(res)}$.

**Contrôle.** Sur la diagonale, on retrouve $P(${a}) = ${f(a)}$ et $P(${d}) = ${f(d)}$.`
});
};
const minimalDiag = () => {
const a = rnd(-4, 5), b = rnd(-4, 5, [a]), n = rnd(3, 4), d = melange(n === 3 ? [a, a, b] : pick([[a, a, a, b], [a, a, b, b]]));
return exo({
title: 'Polynôme minimal d\'une matrice diagonale', skill: 'Ne garder que les facteurs utiles',
statement: r`Soit $D = \text{diag}(${d.join(', ')})$. Son polynôme minimal est de la forme $\pi_D = X^2 + bX + c$.

**Donner $(b ; c)$.**`,
answer: rep([-(a + b), a * b]), placeholder: '(b ; c)',
hint1: 'Quelles sont les valeurs propres distinctes de $D$ ?', hint2: 'Une matrice diagonale est diagonalisable : son polynôme minimal n\'a que des racines simples.',
solution: r`Les valeurs propres distinctes sont $${a}$ et $${b}$. La matrice $D$ est diagonalisable, donc chaque valeur propre est racine **simple** de $\pi_D$, même si elle apparaît plusieurs fois sur la diagonale :
$$\pi_D = ${fac(a)}${fac(b)} = ${lin([1, -(a + b), a * b], DEG2)}.$$

Donc $(b ; c) = ${cpl([-(a + b), a * b])}$. Le polynôme caractéristique, lui, est de degré $${n}$.`
});
};
const racinesAnnulateur = () => {
const [a, b] = melange([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 2).sort((x, y) => x - y), S = a + b, P = a * b;
return exo({
title: 'Valeurs propres lues sur une relation', skill: 'Passer d\'un polynôme annulateur aux valeurs propres',
statement: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ une matrice qui n'est pas un multiple de $I_n$ et qui vérifie
$$A^2 = ${lin([S, -P], ['A', 'I_n'])}.$$

**Quelles sont ses deux valeurs propres ?**

*Les écrire dans l'ordre croissant, par exemple (-1 ; 4).*`,
answer: rep([a, b]), placeholder: '(a ; b)',
hint1: 'Écris cette relation sous la forme $P(A) = 0$ et factorise $P$.', hint2: 'Toute valeur propre de $A$ est une racine de $P$.',
solution: r`$A$ annule $P = ${lin([1, -S, P], DEG2)} = ${fac(a)}${fac(b)}$. Ses valeurs propres sont donc parmi $${a}$ et $${b}$.

Les deux le sont vraiment. En effet, $\pi_A$ divise $P$ et il n'est pas de degré $1$, car $A$ n'est pas un multiple de $I_n$. Donc $\pi_A = P$, et les racines de $\pi_A$ sont exactement les valeurs propres.`
});
};
const nilpotentParam = () => {
const a = rnd(-6, 6, [0]), b = pick([1, 2, 3, 4, 6, 9].filter((k) => a * a % k === 0)) * pick([1, -1]), c = -a * a / b;
return exo({
title: 'Paramètre pour une matrice nilpotente', skill: 'Caractériser une matrice nilpotente par son polynôme caractéristique',
statement: r`Soit $A = ${mat([[a, b], [c, 't']])}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ la matrice $A$ est-elle nilpotente ?**`,
answer: String(-a), placeholder: 'Un entier',
hint1: 'Quel est le polynôme caractéristique d\'une matrice nilpotente de taille $2$ ?', hint2: r`Il faut $\chi_A = X^2$ : la trace **et** le déterminant doivent être nuls.`,
solution: r`$A$ est nilpotente si et seulement si $\chi_A = X^2 - \text{tr}(A)\,X + \det(A)$ est égal à $X^2$.

La trace est nulle si et seulement si $t = ${-a}$. Il faut encore vérifier le déterminant : $${par(a)} \times ${par(-a)} - ${par(b)} \times ${par(c)} = 0$.

Donc $A$ est nilpotente pour $t = ${-a}$ et pour cette seule valeur.

**Contrôle.** Pour $t = ${-a}$, le calcul de $A^2$ donne bien la matrice nulle.`
});
};
const minimalTri = () => {
const vise = pick([1, 1, 1, 1, 2, 2, 2, 3, 3, 3]), k = vise === 1 ? 1 : 2, premier = vise === 1 ? pick([true, false]) : vise === 2;
const moinsR = (M, s) => M.map((l, i) => l.map((c, j) => c - (i === j ? s : 0)));
let a, b, M, pr;
do {
a = rnd(-3, 4); b = rnd(-3, 4, [a]);
let x = pick([0, 0, 1, 2, -1]), y = rnd(-2, 3), z = rnd(-2, 3);
const forme = rnd(1, 3);
if (forme === 2) { x = rnd(-2, 2, [0]); z = rnd(-2, 2, [0]); if (k === 1 && x * z % (b - a) === 0) y = x * z / (b - a); }
M = forme === 1 ? [[a, x, y], [0, a, z], [0, 0, b]] : forme === 2 ? [[a, x, y], [0, b, z], [0, 0, a]] : [[b, z, y], [0, a, x], [0, 0, a]];
pr = pdt(moinsR(M, a), moinsR(M, b));
} while ((M[0][1] === 0 && M[0][2] === 0 && M[1][2] === 0) || pr.flat().some(Boolean) !== (k === 2));
const [r1, r2] = premier ? [a, b] : [b, a], N = moinsR(M, r1), Q = moinsR(M, r2);
pr = pdt(N, Q);
return exo({
title: 'Polynôme minimal d\'une matrice de taille 3', skill: 'Tester les diviseurs du polynôme caractéristique',
statement: r`Soit $T = ${mat(M)}$. Son polynôme minimal s'écrit $\pi_T = ${fac(r1)}^p${fac(r2)}^q$.

**Donner $(p ; q)$.**`,
answer: rep(premier ? [k, 1] : [1, k]), placeholder: '(p ; q)', fautes: [
{ a: rep([1, 1]), m: 'Cela suppose que le produit des deux matrices, une par valeur propre, est nul. As-tu calculé ce produit ?' },
{ a: rep(premier ? [2, 1] : [1, 2]), m: 'Ce sont les exposants du polynôme caractéristique. Le polynôme minimal le divise, mais il peut être de degré plus petit.' },
{ a: rep(premier ? [1, 2] : [2, 1]), m: 'Lis la diagonale de $T$ : quelle valeur propre y figure deux fois ? Un exposant ne dépasse jamais la multiplicité dans $\\chi_T$.' },
{ a: rep([2, 2]), m: 'Le polynôme minimal divise le polynôme caractéristique, qui est de degré $3$ : le degré obtenu ici est trop grand.' }
].filter((f) => f.a !== rep(premier ? [k, 1] : [1, k])),
hint1: r`Commence par $\chi_T$ : $\pi_T$ le divise et a les mêmes racines.`, hint2: r`Il ne reste que deux candidats. Calcule le produit de $${moinsId('T', r1, 3)}$ et de $${moinsId('T', r2, 3)}$ : est-il nul ?`,
solution: r`$T$ est triangulaire : $\chi_T = ${fac(a)}^2${fac(b)}$. Comme $\pi_T$ divise $\chi_T$ et a les mêmes racines, $${premier ? 'q' : 'p'} = 1$ et $${premier ? 'p' : 'q'}$ vaut $1$ ou $2$.

On teste $${premier ? 'p' : 'q'} = 1$ en calculant le produit de $${moinsId('T', r1, 3)}$ et de $${moinsId('T', r2, 3)}$ :
$$${mat(N)}${mat(Q)} = ${mat(pr)}.$$

${k === 1 ? 'Le produit est nul : $p = q = 1$. Le polynôme minimal est scindé à racines simples, donc $T$ est diagonalisable.' : `Le produit n'est pas nul : $${premier ? 'p' : 'q'} = 2$. La racine double montre que $T$ n'est pas diagonalisable.`}`
});
};
const dimCaract = () => {
const a = rnd(-3, 4), b = rnd(-3, 4, [a]), m = rnd(2, 3), t = [0, 0, 0, 0].map(() => [0, 0, 0, 0]);
for (let i = 0; i < 4; i++) { t[i][i] = i < m ? a : b; for (let j = i + 1; j < 4; j++) t[i][j] = j < m ? pick([0, 0, 1, 2]) : rnd(-2, 2); }
const rn = m === 2 ? (t[0][1] ? 1 : 0) : (t[0][1] && t[1][2] ? 2 : t[0][1] || t[0][2] || t[1][2] ? 1 : 0), e = m - rn;
return exo({
title: 'Sous-espace caractéristique et sous-espace propre', skill: 'Distinguer deux dimensions',
statement: r`Soit $T = ${mat(t)}$. On note $N_{${a}}$ le sous-espace caractéristique et $E_{${a}}$ le sous-espace propre associés à la valeur propre $${a}$.

**Donner $(\dim N_{${a}} ; \dim E_{${a}})$.**`,
answer: rep([m, e]), placeholder: '(dim N ; dim E)',
hint1: 'La première dimension se lit sur le polynôme caractéristique, sans calcul.', hint2: r`Pour la seconde, cherche le rang de $${moinsId('T', a, 4)}$ et applique le théorème du rang.`,
solution: r`$\chi_T = ${fac(a)}^${m}${fac(b)}${4 - m > 1 ? `^${4 - m}` : ''}$. La dimension du sous-espace caractéristique est la multiplicité : $\dim N_{${a}} = ${m}$.

Pour le sous-espace propre, $${moinsId('T', a, 4)}${a ? ` = ${mat(t.map((l, i) => l.map((x, j) => x - (i === j ? a : 0))))}` : ''}$ est de rang $${4 - e}$. Donc $\dim E_{${a}} = 4 - ${4 - e} = ${e}$.

${e === m ? 'Les deux dimensions sont égales : pour cette valeur propre, le sous-espace propre suffit.' : r`On a $E_{${a}} \subset N_{${a}}$ et l'inclusion est stricte : $T$ n'est pas diagonalisable.`}`
});
};
const decompNoyaux = () => {
let a, b, d, s, t, x;
do { a = rnd(-3, 4); b = rnd(-3, 4, [a]); d = red1(a, b); s = rnd(-2, 3, [0]); t = rnd(-2, 3, [0]); x = d.u.map((c, i) => s * c + t * d.v[i]); } while (grand(d.A) > 12);
const y = d.u.map((c) => s * c), z = d.v.map((c) => t * c), bx = img(d.A, x).map((c, i) => c - b * x[i]);
return exo({
title: 'Décomposer un vecteur avec le lemme des noyaux', skill: 'Utiliser les projections données par la relation de Bézout',
statement: r`Soit $A = ${mat(d.A)}$. On a $${fm('A', a, 2)}${fm('A', b, 2)} = 0$, donc $\mathbb{R}^2 = \text{Ker}(${moinsId('A', a, 2)}) \oplus \text{Ker}(${moinsId('A', b, 2)})$.

On décompose $x = ${vec(x)}$ sous la forme $x = y + z$, avec $y \in \text{Ker}(${moinsId('A', a, 2)})$ et $z \in \text{Ker}(${moinsId('A', b, 2)})$.

**Donner les coordonnées de $y$.**`,
answer: rep(y), placeholder: '(y₁ ; y₂)',
hint1: r`Applique $${moinsId('A', b, 2)}$ à l'égalité $x = y + z$ : l'un des deux vecteurs disparaît.`, hint2: b ? r`On a $${fm('A', b, 2)}y = ${lin([a - b], ['y'])}$, car $Ay = ${lin([a], ['y'])}$.` : r`On a $Az = 0$ et $Ay = ${lin([a], ['y'])}$, par définition des deux noyaux.`,
solution: r`On applique $${moinsId('A', b, 2)}$ à $x = y + z$. Le vecteur $z$ donne $0$. ${b ? r`Comme $Ay = ${lin([a], ['y'])}$, le` : 'Le'} vecteur $y$ donne $${lin([a - b], ['y'])}$.

Or $${fm('A', b, 2)}x = ${col(bx)}$. Donc $${lin([a - b], ['y'])} = ${vec(bx)}$, et $y = ${vec(y)}$.

**Contrôle.** $z = x - y = ${vec(z)}$ vérifie bien $Az = ${lin([b], ['z'])}$.`
});
};
const dunford2 = (l) => {
const p = pick([1, 1, 2, -1]), q = pick([1, 2, -1, 1]), k = pick([1, -1, 2]), N = [[k * p * q, -k * p * p], [k * q * q, -k * p * q]];
return { N, A: N.map((x, i) => x.map((c, j) => c + (i === j ? l : 0))) };
};
const dunfordN = () => {
const l = rnd(-4, 5, [0]), { A, N } = dunford2(l);
return exo({
title: 'Partie nilpotente de Dunford', skill: 'Décomposer une matrice qui n\'a qu\'une valeur propre',
statement: r`Soit $A = ${mat(A)}$ et $A = D + N$ sa décomposition de Dunford, avec $D$ diagonalisable, $N$ nilpotente et $DN = ND$.

On note $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. **Donner $(a ; b ; c ; d)$.**`,
answer: rep(N.flat()), placeholder: '(a ; b ; c ; d)',
hint1: r`Calcule $\chi_A$. Combien de valeurs propres distinctes trouves-tu ?`, hint2: r`$D$ a les mêmes valeurs propres que $A$. Une matrice diagonalisable qui n'a qu'une valeur propre $\lambda$ est égale à $\lambda I_2$.`,
solution: r`La trace est $${2 * l}$ et le déterminant est $${l * l}$ : $\chi_A = ${lin([1, -2 * l, l * l], DEG2)} = ${fac(l)}^2$.

$D$ est diagonalisable avec $${l}$ pour seule valeur propre, donc $D = ${lin([l], ['I_2'])}$ et $N = ${moinsId('A', l, 2)} = ${mat(N)}$.

**Contrôle.** $N^2 = 0$, et $D$ commute avec toute matrice : par unicité, c'est bien la décomposition de Dunford. Prendre pour $D$ la diagonale de $A$ aurait été faux.`
});
};
const expDunford = () => {
const l = rnd(-3, 4, [0]), { A, N } = dunford2(l), i = rnd(0, 1);
return exo({
title: 'Exponentielle par la décomposition de Dunford', skill: 'Calculer exp(tA) quand A n\'est pas diagonalisable',
statement: r`Soit $A = ${mat(A)}$. Pour $t \in \mathbb{R}$, le coefficient de $\exp(tA)$ situé ligne $${i + 1}$, colonne $${i + 1}$, s'écrit $(\alpha t + \beta)e^{\lambda t}$.

**Donner $(\alpha ; \beta ; \lambda)$.**`,
answer: rep([N[i][i], 1, l]), placeholder: '(α ; β ; λ)',
hint1: r`Montre que $A$ n'a qu'une valeur propre $\lambda$ et écris $A = \lambda I_2 + N$.`, hint2: r`Comme $N^2 = 0$, la série de $\exp(tN)$ s'arrête : $\exp(tN) = I_2 + tN$.`,
solution: r`$\chi_A = ${lin([1, -2 * l, l * l], DEG2)} = ${fac(l)}^2$. On pose $N = ${moinsId('A', l, 2)} = ${mat(N)}$ : on vérifie que $N^2 = 0$.

$${lin([l], ['I_2'])}$ et $N$ commutent, donc $\exp(tA) = \exp(${lin([l], ['tI_2'])})\exp(tN) = e^{${lin([l], ['t'])}}(I_2 + tN)$.

Le coefficient demandé est $(${lin([N[i][i], 1], ['t', ''])})e^{${lin([l], ['t'])}}$.

**Contrôle.** Pour $t = 0$, on trouve $1$ : c'est normal, car $\exp(0) = I_2$.`
});
};
const puissDouble = () => {
const l = pick([1, -1, 2, -2, 3]), k = Math.abs(l) === 1 ? rnd(10, 40) : rnd(3, 5), { A } = dunford2(l), al = k * l ** (k - 1), be = (1 - k) * l ** k;
return exo({
title: 'Puissance par division euclidienne', skill: 'Calculer une puissance avec une racine double',
statement: r`Soit $A = ${mat(A)}$. Il existe un unique couple de réels tel que $A^{${k}} = \alpha A + \beta I_2$.

**Donner $(\alpha ; \beta)$.**`,
answer: rep([al, be]), placeholder: '(α ; β)',
hint1: r`Divise $X^{${k}}$ par $\chi_A$ : le reste est de la forme $\alpha X + \beta$.`, hint2: r`$\chi_A$ a une racine double $\lambda$. Remplace $X$ par $\lambda$ dans la division, puis dans l'égalité **dérivée**.`,
solution: r`$\chi_A = ${lin([1, -2 * l, l * l], DEG2)} = ${fac(l)}^2$. On écrit $X^{${k}} = ${fac(l)}^2\,Q + \alpha X + \beta$.

En $X = ${l}$ : $${par(l)}^{${k}} = ${lin([l, 1], [r`\alpha`, r`\beta`])}$.

On dérive, puis on remplace $X$ par $${l}$ ; le terme en $Q$ s'annule encore, car la racine est double : $\alpha = ${k} \times ${par(l)}^{${k - 1}} = ${al}$.

Donc $\beta = ${l ** k} - ${par(l)} \times ${par(al)} = ${be}$. D'après Cayley-Hamilton, $\chi_A(A) = 0$, donc $A^{${k}} = \alpha A + \beta I_2$.`
});
};
const trigo3 = () => {
let l, m, a, b, c, P, A;
do {
l = rnd(-2, 3); m = rnd(-2, 3, [l]); a = rnd(-2, 3, [0]); b = rnd(-2, 3); c = rnd(-2, 3); P = pass3();
A = pdt(pdt(P, [[l, a, b], [0, l, c], [0, 0, m]]), inv3(P));
} while (grand(A) > 9);
const f = [0, 1, 2].map((j) => colonne(P, j)), af = f.map((x) => img(A, x)), r1 = af[1].map((x, i) => x - l * f[1][i]), r2 = af[2].map((x, i) => x - m * f[2][i]);
return exo({
title: 'Trigonaliser dans une base donnée', skill: 'Écrire la matrice d\'un endomorphisme dans une base adaptée',
statement: r`Soit $A = ${mat(A)}$. On se place dans la base $(f_1, f_2, f_3)$ de $\mathbb{R}^3$, avec $f_1 = ${vec(f[0])}$, $f_2 = ${vec(f[1])}$ et $f_3 = ${vec(f[2])}$.

Dans cette base, la matrice de $x \mapsto Ax$ est $T = ${mat([[l, r`\alpha`, r`\beta`], [0, l, r`\gamma`], [0, 0, m]])}$. **Donner $(\alpha ; \beta ; \gamma)$.**`,
answer: rep([a, b, c]), placeholder: '(α ; β ; γ)',
hint1: r`La deuxième colonne de $T$ signifie $Af_2 = \alpha f_1${plus(l, 'f_2')}$. Calcule $Af_2$.`, hint2: r`De même, la troisième colonne donne $Af_3 = \beta f_1 + \gamma f_2${plus(m, 'f_3')}$.`,
solution: r`On calcule les images : $Af_2 = ${vec(af[1])}$ et $Af_3 = ${vec(af[2])}$.

**Deuxième colonne.** $${lin([1, -l], ['Af_2', 'f_2'])} = ${vec(r1)}$, c'est-à-dire $${lin([a], ['f_1'])}$. Donc $\alpha = ${a}$.

**Troisième colonne.** $${lin([1, -m], ['Af_3', 'f_3'])} = ${vec(r2)}$. On écrit ce vecteur comme combinaison de $f_1$ et $f_2$ : on trouve $\beta = ${b}$ et $\gamma = ${c}$.

$A$ est semblable à une matrice triangulaire. Elle n'est pas diagonalisable, car $\alpha \neq 0$ : $\dim E_{${l}} = 1$ alors que $${l}$ est racine double.`
});
};
const DIAG_REP = [
r`Oui, à coup sûr : $A$ annule un polynôme scindé à racines simples.`,
r`Non, jamais : aucune matrice vérifiant ces conditions n'est diagonalisable sur $\mathbb{R}$.`,
r`On ne peut pas conclure : certaines matrices vérifiant ces conditions sont diagonalisables sur $\mathbb{R}$, d'autres non.`
];
const argumentDiag = () => {
const [a, b, c] = melange([-3, -2, -1, 0, 1, 2, 3]).slice(0, 3), k = rnd(1, 3), cas = rnd(0, 2), v = Math.random() < 0.5, kI = (x) => lin([x], ['I_4']);
const [P, F, cond, expl] = [
v ? [[1, -(a + b), a * b], fac(a) + fac(b), '', r`Ses racines $${a}$ et $${b}$ sont réelles et simples.`]
: [[1, -(a + b + c), a * b + b * c + a * c, -a * b * c], fac(a) + fac(b) + fac(c), '', r`Ses trois racines $${a}$, $${b}$ et $${c}$ sont réelles et simples.`],
v ? [[1, -2 * a, a * a], `${fac(a)}^2`, r` et $A \neq ${kI(a)}$`, r`La seule valeur propre possible est $${a}$. Si $A$ était diagonalisable, elle serait égale à $${kI(a)}$, ce qui est exclu.`]
: [[1, -2 * a, a * a + k * k], `${fac(a)}^2 + ${k * k}`, '', r`Ce polynôme n'a pas de racine réelle, donc $A$ n'a aucune valeur propre réelle.`],
v ? [[1, -(2 * a + b), a * a + 2 * a * b, -a * a * b], `${fac(a)}^2${fac(b)}`, '', r`La racine $${a}$ est double. La matrice $${kI(b)}$ vérifie la relation et elle est diagonale. Mais une matrice triangulaire avec $${a}$ sur toute la diagonale et un seul coefficient $1$ juste au-dessus la vérifie aussi, et elle n'est pas diagonalisable.`]
: [[1, -a, k * k, -a * k * k], `${fac(a)}(X^2 + ${k * k})`, '', r`Ce polynôme n'est pas scindé sur $\mathbb{R}$. La matrice $${kI(a)}$ vérifie la relation et elle est diagonale. Mais une matrice formée de deux blocs diagonaux $\begin{pmatrix} 0 & -${k} \\ ${k} & 0 \end{pmatrix}$ la vérifie aussi, et elle n'a pas de valeur propre réelle.`]
][cas];
return qcm({
title: 'Conclure à partir d\'un polynôme annulateur', skill: 'Savoir ce que prouve un polynôme annulateur, et ce qu\'il ne prouve pas',
statement: r`Soit $A \in \mathcal{M}_4(\mathbb{R})$ telle que $${lin(P, ['A^3', 'A^2', 'A', 'I_4'].slice(4 - P.length))} = 0$${cond}. On ne sait rien d'autre sur $A$.

**$A$ est-elle diagonalisable sur $\mathbb{R}$ ?**`,
options: [DIAG_REP[cas], ...DIAG_REP.filter((_, i) => i !== cas)],
explanations: ['', ...[
r`Ce critère demande un polynôme annulateur scindé à racines simples. Factorise celui de l'énoncé : ses racines sont-elles toutes réelles et simples ?`,
cas === 0 ? r`Avant d'exclure cette possibilité, factorise le polynôme annulateur : ses racines sont-elles réelles et simples ?` : r`La matrice $${kI(v ? b : a)}$ est diagonale. Vérifie-t-elle la relation de l'énoncé ?`,
cas === 0 ? r`Pour rester dans le doute, il faudrait une matrice non diagonalisable qui vérifie la relation. Que donne la factorisation du polynôme annulateur ?` : r`Pour rester dans le doute, il faudrait une matrice diagonale qui vérifie ces conditions. Quels nombres pourrais-tu mettre sur sa diagonale ?`
].filter((_, i) => i !== cas)],
hint1: 'Écris le polynôme annulateur et factorise-le sur $\\mathbb{R}$.', hint2: 'Racines réelles toutes simples : on conclut. Sinon, cherche une matrice diagonale qui vérifie les conditions, puis une matrice qui les vérifie sans être diagonalisable.',
solution: r`$A$ annule $${lin(P, ['X^3', 'X^2', 'X', ''].slice(4 - P.length))}${F === 'X^2' || F === lin(P, ['X^3', 'X^2', 'X', ''].slice(4 - P.length)) ? '' : ` = ${F}`}$.

${expl}

${['Donc $A$ est diagonalisable à coup sûr.', 'Donc $A$ n\'est jamais diagonalisable sur $\\mathbb{R}$.', 'On ne peut donc pas conclure sans autre information.'][cas]}`
});
};
const RED2_VRAI = [
propo(r`Si $A \in \mathcal{M}_n(\mathbb{R})$ et $A^3 = A$, alors $A$ est diagonalisable.`, true, r`$A$ annule $X(X - 1)(X + 1)$, scindé à racines simples.`),
propo(r`$\pi_A$ et $\chi_A$ ont les mêmes racines.`, true, r`Ce sont, dans les deux cas, exactement les valeurs propres de $A$.`),
propo(r`Toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable.`, true, r`Sur $\mathbb{C}$, tout polynôme caractéristique est scindé.`),
propo(r`Si $A$ est nilpotente, alors $A^n = 0$.`, true, r`$\chi_A = X^n$, et $\chi_A(A) = 0$ d'après Cayley-Hamilton.`),
propo(r`Si $A$ est inversible, alors $A^{-1}$ est un polynôme en $A$.`, true, r`Dans $\chi_A(A) = 0$, le terme constant est non nul : on isole $I_n$ et on multiplie par $A^{-1}$.`)
];
const RED2_FAUX = [
propo(r`Si $P(A) = 0$, toute racine de $P$ est une valeur propre de $A$.`, false, r`$X(X - 1)$ annule $I_n$, mais $0$ n'est pas une valeur propre de $I_n$.`),
propo(r`On a toujours $\pi_A = \chi_A$.`, false, r`Pour $I_2$ : $\pi = X - 1$ et $\chi = (X - 1)^2$.`),
propo(r`Toute matrice trigonalisable est diagonalisable.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est triangulaire et n'est pas diagonalisable.`),
propo(r`$\exp(A + B) = \exp(A)\exp(B)$ pour toutes matrices $A$ et $B$.`, false, r`Il faut $AB = BA$. C'est faux pour $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.`),
propo(r`Si $A^2 = 0$, alors $A = 0$.`, false, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ est non nulle et son carré est nul.`),
propo(r`Dans la décomposition de Dunford d'une matrice triangulaire, la partie $D$ est la matrice de sa diagonale.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ est diagonalisable : $D$ est la matrice entière et $N = 0$.`)
];
const jugerRed2 = () => juger({
titre: 'Polynômes et réduction : juger des affirmations', competence: 'Connaître la portée exacte des théorèmes de réduction', sujet: r`Soit $n \ge 2$ et $A, B \in \mathcal{M}_n(\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.`,
vrai: RED2_VRAI, faux: RED2_FAUX, indice: r`Teste chaque affirmation sur $I_2$ et sur $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$.`, indice2: 'Vérifie les hypothèses oubliées : racines simples, matrices qui commutent, polynôme minimal plutôt que n\'importe quel annulateur.'
});
const manqueRed2 = () => manque([
{ s: r`$A$ et $B$ sont deux matrices diagonalisables de $\mathcal{M}_n(\mathbb{K})$.`, c: r`il existe une base de vecteurs propres communs à $A$ et $B$.`, h: [r`$AB = BA$.`, r`$A$ et $B$ sont inversibles.`, r`$\chi_A = \chi_B$.`, r`$A$ et $B$ sont triangulaires.`],
f: [
r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ sont inversibles. Compare leurs vecteurs propres pour la valeur propre $2$.`,
r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ ont le même polynôme caractéristique, mais pas les mêmes vecteurs propres pour la valeur propre $2$.`,
r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ sont triangulaires, mais n'ont pas les mêmes vecteurs propres pour la valeur propre $2$.`
], p: r`Si $A$ et $B$ commutent, chaque sous-espace propre de $A$ est stable par $B$, et on diagonalise $B$ dans chacun d'eux.

Les autres hypothèses ne suffisent pas : $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ sont triangulaires, inversibles et de même polynôme caractéristique, mais elles n'ont pas de base propre commune.` },
{ s: r`$A \in \mathcal{M}_n(\mathbb{K})$ annule un polynôme $P$ scindé sur $\mathbb{K}$.`, c: r`$A$ est diagonalisable.`, h: [r`Les racines de $P$ sont simples.`, r`$P$ est unitaire.`, r`$P$ est de degré $n$.`, r`$P(0) \neq 0$.`],
f: [
r`On peut toujours diviser $P$ par son coefficient dominant : cela n'apporte rien. $(X - 1)^2$ est unitaire et annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`,
r`$(X - 1)^2$ est de degré $2$ et annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable : le degré ne suffit pas.`,
r`Cela dit seulement que $0$ n'est pas racine de $P$. $(X - 1)^2$ annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`
], p: r`Un polynôme annulateur scindé **à racines simples** suffit.

Les autres hypothèses ne suffisent pas : $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ annule $(X - 1)^2$, qui est unitaire, de degré $2$ et non nul en $0$. Pourtant, elle n'est pas diagonalisable.` },
{ s: r`$u$ est un endomorphisme d'un espace vectoriel **réel** de dimension $n \ge 1$.`, c: r`$u$ est trigonalisable sur $\mathbb{R}$.`, h: [r`$\chi_u$ est scindé sur $\mathbb{R}$.`, r`$u$ est inversible.`, r`$\chi_u$ est de degré $n$.`, r`$u$ a au moins une valeur propre réelle.`],
f: [
r`Une rotation du plan d'angle $\frac{\pi}{2}$ est inversible, mais elle n'a aucune valeur propre réelle.`,
r`Le degré de $\chi_u$ est toujours $n$ : cela n'apporte rien. Quelle condition porte sur ses racines ?`,
r`Une seule valeur propre réelle ne suffit pas : une rotation de l'espace d'angle $\frac{\pi}{2}$ a la valeur propre $1$, et les deux autres ne sont pas réelles.`
], p: r`C'est le critère de trigonalisation. Le degré de $\chi_u$ est toujours $n$ : cela n'apporte rien.

Une seule valeur propre réelle ne suffit pas : une rotation de l'espace d'angle $\frac{\pi}{2}$ est inversible et a la valeur propre $1$, mais son polynôme caractéristique $(X - 1)(X^2 + 1)$ n'est pas scindé.` },
{ s: r`$P$ et $Q$ sont deux polynômes tels que $(PQ)(u) = 0$, où $u \in \mathcal{L}(E)$.`, c: r`$E = \text{Ker}\,P(u) \oplus \text{Ker}\,Q(u)$.`, h: [r`$P$ et $Q$ sont premiers entre eux.`, r`$P$ et $Q$ sont scindés.`, r`$P(u)$ et $Q(u)$ commutent.`, r`$P$ et $Q$ sont unitaires.`],
f: [
r`Avec $P = Q = X$, scindés, et $u$ non nul tel que $u^2 = 0$, les deux noyaux sont le même sous-espace.`,
r`Deux polynômes en $u$ commutent toujours : cela n'apporte rien. De quoi a-t-on besoin pour écrire une relation de Bézout ?`,
r`Avec $P = Q = X$, unitaires, et $u$ non nul tel que $u^2 = 0$, les deux noyaux sont le même sous-espace.`
], p: r`C'est l'hypothèse du lemme des noyaux : elle donne la relation de Bézout. Deux polynômes en $u$ commutent toujours : cela n'apporte rien.

Pour $P = Q = X$ et $u$ de matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, les autres hypothèses sont vraies, mais les deux noyaux sont la même droite.` },
{ s: r`$A \in \mathcal{M}_n(\mathbb{R})$ et $\chi_A = (X - 3)^n$.`, c: r`$A = 3I_n$.`, h: [r`$A$ est diagonalisable.`, r`$A$ est inversible.`, r`$A$ est triangulaire.`, r`$\det(A) = 3^n$.`],
f: [
r`La valeur propre $3$ n'est pas nulle, donc $A$ est déjà inversible : cela n'apporte rien.`,
r`$\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ est triangulaire, de polynôme caractéristique $(X - 3)^2$, et différente de $3I_2$.`,
r`Le déterminant se déduit déjà de $\chi_A$, comme produit des valeurs propres : cela n'apporte rien.`
], p: r`Si $A = PDP^{-1}$, alors $D = 3I_n$ et $A = 3PP^{-1} = 3I_n$.

Les autres hypothèses ne suffisent pas : $\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ est triangulaire, inversible et de déterminant $3^2$, mais elle est différente de $3I_2$.` }
], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', 'Élimine les hypothèses déjà vraies et celles qu\'un contre-exemple de taille $2$ met en défaut.');
const ordreRed2 = () => pick([
() => preuve('valeur propre et polynôme annulateur', r`Soit $P$ un polynôme tel que $P(u) = 0$. On veut démontrer que toute valeur propre de $u$ est racine de $P$.`, [
r`Soit $\lambda$ une valeur propre de $u$ et $x \neq 0_E$ un vecteur propre associé : $u(x) = \lambda x$.`,
r`En appliquant $u$ plusieurs fois à cette égalité, on obtient $u^k(x) = \lambda^k x$ pour tout $k \in \mathbb{N}$.`,
r`On combine ces égalités avec les coefficients de $P$ : $P(u)(x) = P(\lambda)\,x$.`,
r`Or $P(u) = 0$, donc le membre de gauche est nul : $P(\lambda)\,x = 0_E$.`,
r`Comme $x \neq 0_E$, on en déduit $P(\lambda) = 0$.`
], r`La réciproque est fausse : une racine de $P$ n'est pas toujours une valeur propre.`),
() => preuve('le polynôme minimal divise tout annulateur', r`On veut démontrer que si $P(u) = 0$, alors le polynôme minimal $\pi_u$ divise $P$.`, [
r`On écrit la division euclidienne de $P$ par $\pi_u$ : $P = Q\pi_u + R$, avec $\deg R < \deg \pi_u$.`,
r`On remplace $X$ par $u$ dans cette égalité : $P(u) = Q(u) \circ \pi_u(u) + R(u)$.`,
r`Comme $P(u) = 0$ et $\pi_u(u) = 0$, il reste $R(u) = 0$.`,
r`Ainsi $R$ annule $u$ avec un degré plus petit que celui de $\pi_u$ : par minimalité, $R = 0$.`,
r`Il reste $P = Q\pi_u$ : le polynôme $\pi_u$ divise $P$.`
], r`Division euclidienne, puis reste nul par minimalité : le même raisonnement donne la forme des idéaux de $\mathbb{K}[X]$ et des sous-groupes de $\mathbb{Z}$.`),
() => preuve('diagonalisable et nilpotente', r`On veut démontrer qu'une matrice $N$ à la fois nilpotente et diagonalisable est nulle.`, [
r`$N$ est nilpotente : il existe $p \ge 1$ tel que $N^p = 0$. Le polynôme $X^p$ annule donc $N$.`,
r`Toute valeur propre de $N$ est racine de cet annulateur : la seule valeur propre possible est $0$.`,
r`$N$ est diagonalisable : $N = PDP^{-1}$, où $D$ est diagonale et porte les valeurs propres de $N$, toutes nulles d'après ce qui précède.`,
r`Donc $D = 0$, et $N = P\,0\,P^{-1} = 0$.`
], r`C'est le résultat qui donne l'unicité dans le théorème de Dunford.`),
() => preuve('deux endomorphismes qui commutent', r`On suppose que $u \circ v = v \circ u$. On veut démontrer que chaque sous-espace propre de $u$ est stable par $v$.`, [
r`Soit $\lambda$ une valeur propre de $u$ et $x \in E_\lambda$, c'est-à-dire $u(x) = \lambda x$.`,
r`On calcule l'image de $v(x)$ par $u$, en utilisant que $u$ et $v$ commutent : $u(v(x)) = v(u(x))$.`,
r`On remplace $u(x)$ par $\lambda x$ dans le membre de droite : $u(v(x)) = v(\lambda x) = \lambda v(x)$.`,
r`Cette égalité signifie que $v(x) \in E_\lambda$ : le sous-espace $E_\lambda$ est stable par $v$.`
], r`C'est la première étape de la diagonalisation simultanée.`)
])();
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
'complement_L2-RED2'(tier) {
return tire(tier, {
1: [polyMatrice, minimalDiag, racinesAnnulateur],
2: [minimalTri, decompNoyaux, dimCaract, nilpotentParam],
3: [dunfordN, argumentDiag, manqueRed2, jugerRed2, ordreRed2],
4: [expDunford, puissDouble, trigo3, ordreRed2]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-RED2"] = "9b4ae3";
