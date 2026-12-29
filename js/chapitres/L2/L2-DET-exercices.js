// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_DET(tier) {
const more = this._L23_more('L2DET', tier);
if (more) return more;
const P = (v) => this.paren(v);
if (tier === 1) {
let M;
do {
M = [[this.randInt(-6, 6), this.randInt(-6, 6)], [this.randInt(-6, 6), this.randInt(-6, 6)]];
} while (M.flat().filter((x) => x === 0).length > 1);
const [[a, b], [c, d]] = M;
const det = a * d - b * c;
return this.makeMcq('L2-DET', 1, 'Déterminant 2x2',
"Calculer un déterminant d'ordre 2",
`Calculer le déterminant de la matrice $A = ${this._L2_pm(M)}$.`,
`$\\det(A) = ${det}$`,
[`$\\det(A) = ${a * d + b * c}$`, `$\\det(A) = ${-det}$`, `$\\det(A) = ${a * b - c * d}$`, `$\\det(A) = ${a * c - b * d}$`, `$\\det(A) = ${det + 2}$`],
"Pour une matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, le déterminant vaut $ad - bc$.",
'Produit de la diagonale principale moins produit de l\'antidiagonale.',
`$\\det(A) = ${a * d !== 0 && b * c !== 0 ? `${P(a)} \\times ${P(d)} - ${P(b)} \\times ${P(c)} = ${a * d} - ${P(b * c)}` : a * d !== 0 ? `${P(a)} \\times ${P(d)}` : b * c !== 0 ? `-${P(b)} \\times ${P(c)}` : '0'} = ${det}$ (produit diagonal moins produit antidiagonal).`
);
}
if (tier === 2) {
const M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-3, 3)));
const det = this._L2_det3(M);
const [a, b, c] = M[0];
const m1 = M[1][1] * M[2][2] - M[1][2] * M[2][1];
const m2 = M[1][0] * M[2][2] - M[1][2] * M[2][0];
const m3 = M[1][0] * M[2][1] - M[1][1] * M[2][0];
const pos = a * M[1][1] * M[2][2] + b * M[1][2] * M[2][0] + c * M[1][0] * M[2][1];
return this.makeMcq('L2-DET', 2, 'Déterminant 3x3',
"Développer un déterminant d'ordre 3 selon une ligne",
`Calculer le déterminant de la matrice $A = ${this._L2_pm(M)}$.`,
`$\\det(A) = ${det}$`,
[
[`$\\det(A) = ${a * m1 + b * m2 + c * m3}$`, 'Les trois produits ont été ajoutés. Dans le développement selon la première ligne, les signes alternent.'],
[`$\\det(A) = ${-det}$`, 'Reprendre l\'alternance des signes : par quel signe commence le développement selon la première ligne ?'],
[`$\\det(A) = ${pos}$`, 'Ce sont les trois produits comptés positivement dans la règle de Sarrus. Il en reste trois autres à prendre en compte.'],
...[det + 1, det - 2].map((x) => [`$\\det(A) = ${x}$`, 'Recalculer séparément les trois déterminants $2 \\times 2$, puis leur somme avec les signes alternés.'])
],
'Développe selon la première ligne en alternant les signes $+, -, +$.',
'Chaque coefficient de la ligne est multiplié par le déterminant $2 \\times 2$ obtenu en supprimant sa ligne et sa colonne (règle de Sarrus possible aussi).',
`En développant selon la première ligne : $\\det(A) = ${[[a, m1, '+'], [b, m2, '-'], [c, m3, '+']].filter(([x]) => x !== 0).map(([x, m, sg], j) => { const cx = sg === '-' ? -x : x; return `${j === 0 ? (cx < 0 ? '-' : '') : (cx < 0 ? '- ' : '+ ')}${Math.abs(x)} \\times ${P(m)}`; }).join(' ') || '0'} = ${det}$.`
);
}
if (tier === 3) {
const n = this.randInt(2, 4);
const a = this.randChoice([-3, -2, -1, 2, 3]);
const b = this.randChoice([-2, -1, 2, 3, 4]);
const k = this.randChoice([-1, 2, -2, 3]);
const p = this.randChoice([-1, 1, 2]);
const m = this.randChoice([1, 1, 2]);
const kStr = k === -1 ? '-' : String(k);
const aStr = p === -1 ? 'A^{-1}' : this.pow('A', p);
const bStr = m === 1 ? this.randChoice(['B', '{}^{t}B']) : 'B^{2}';
const expr = `${kStr}${aStr}${bStr.startsWith('{}^') ? '\\,' : ''}${bStr}`;
const kn = k ** n;
const num = kn * (p === -1 ? 1 : a ** p) * b ** m;
const den = p === -1 ? a : 1;
const ans = this.frac(num, den);
const numNoN = k * (p === -1 ? 1 : a ** p) * b ** m;
return this.makeMcq('L2-DET', 3, 'Propriétés algébriques du déterminant',
'Utiliser la multiplicativité et l\'homogénéité du déterminant',
`Soient $A, B \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ telles que $\\det(A) = ${a}$ et $\\det(B) = ${b}$. Calculer $\\det(${expr})$.`,
`$\\det(${expr}) = ${ans}$`,
[this.frac(numNoN, den), this.frac(-num, den), this.frac(num * k, den), this.frac(num, 2 * den), this.frac(num * (p === -1 ? a * a : 1), den), this.frac(kn * a * b, 1), this.frac(num + den, den)].map((x) => `$\\det(${expr}) = ${x}$`),
`$\\det(\\lambda M) = \\lambda^{n} \\det(M)$ en dimension $n$ (ici $n = ${n}$).`,
'$\\det(MN) = \\det(M)\\det(N)$, $\\det({}^{t}M) = \\det(M)$ et $\\det(M^{-1}) = \\frac{1}{\\det(M)}$.',
`$\\det(${expr}) = ${this.paren(k)}^{${n}} \\times ${p === -1 ? this.paren(this.frac(1, a)) : (p === 1 ? this.paren(a) : `${this.paren(a)}^{${p}}`)} \\times ${m === 1 ? this.paren(b) : `${this.paren(b)}^{2}`} = ${ans}$.`
);
}
let xs;
do {
xs = [this.randInt(-3, 5), this.randInt(-3, 5), this.randInt(-3, 5)];
} while (new Set(xs).size < 3);
const M = xs.map((x) => [1, x, x * x]);
const [x1, x2, x3] = xs;
const det = (x2 - x1) * (x3 - x1) * (x3 - x2);
return this.makeMcq('L2-DET', 4, 'Déterminant de Vandermonde',
'Reconnaître et calculer un déterminant de Vandermonde',
`Calculer le déterminant $V = \\begin{vmatrix} ${M.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{vmatrix}$.`,
`$V = ${det}$`,
[`$V = ${-det}$`, `$V = ${(x1 - x2) + (x1 - x3) + (x2 - x3)}$`, `$V = ${(x2 + x1) * (x3 + x1) * (x3 + x2)}$`, `$V = ${2 * det}$`, `$V = ${x1 * x2 * x3}$`],
'C\'est un déterminant de Vandermonde de lignes $(1, x_i, x_i^2)$.',
'$V(x_1, x_2, x_3) = \\prod_{i < j} (x_j - x_i) = (x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$.',
`Avec $x_1 = ${x1}$, $x_2 = ${x2}$, $x_3 = ${x3}$ : $V = ${this.paren(x2 - x1)} \\times ${this.paren(x3 - x1)} \\times ${this.paren(x3 - x2)} = ${det}$.`
);
},
_L23_mat3(lo = -2, hi = 3, dmax = 6) {
let M, d;
do {
M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(lo, hi)));
d = this._L2_det3(M);
} while (d === 0 || Math.abs(d) > dmax || M.flat().filter((x) => x === 0).length > 3);
return M;
},
_L2DET_fams(tier) {
return {
1: [this._L2DET_param2, this._L2DET_com2],
2: [this._L2DET_cramer2, this._L2DET_invcoef],
3: [this._L2DET_ops, this._L2DET_struct],
4: [this._L2DET_param3, this._L2DET_cramer3]
}[tier];
},
_L2DET_param2() {
let a, c, k;
do { a = this.randNonZero(-5, 5); c = this.randNonZero(-4, 4); k = this.randNonZero(-3, 3); } while (Math.abs(c * k) > 9 || a * k === c);
const x = a * k;
const M = `\\begin{pmatrix} ${a} & x \\\\ ${c} & ${c * k} \\end{pmatrix}`;
return this.makeMcq('L2-DET', 1, 'Matrice 2x2 non inversible : valeur du paramètre',
'Utiliser le critère $\\det(A) = 0$',
`Pour quelle valeur du réel $x$ la matrice $A = ${M}$ n'est-elle pas inversible ?`,
`$x = ${x}$`,
[[-x, 'Erreur de signe : le déterminant est le produit des coefficients diagonaux moins le produit des deux autres.'], [this.frac(c * k, a), 'Cette valeur est le quotient des deux coefficients diagonaux. Dans $\\det(A)$, ils sont multipliés entre eux.'], [a * c * k, 'C\'est le produit des coefficients diagonaux. L\'autre produit du déterminant doit lui être égal, et il contient $x$ avec un coefficient.'], [this.frac(a * c, c * k), 'Les deux coefficients de la première colonne ont été multipliés entre eux. Dans $\\det(A)$, chaque produit prend un coefficient dans chaque ligne et dans chaque colonne.'], [k, 'C\'est le rapport des deux coefficients de la seconde ligne. Pour des lignes proportionnelles, il reste à appliquer ce rapport à la première.']].map(([v, m]) => [`$x = ${v}$`, m]),
'$A$ est inversible si et seulement si $\\det(A) \\neq 0$.',
`$\\det(A) = ${this.paren(a)} \\times ${this.paren(c * k)} - ${this.paren(c)} \\cdot x$ : résous $\\det(A) = 0$.`,
`$\\det(A) = ${a * c * k} ${c > 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x$, qui s'annule pour $x = ${x}$. Pour cette valeur, les colonnes de $A$ sont proportionnelles et $A$ n'est pas inversible.`
);
},
_L2DET_com2() {
let M;
do { M = [[this.randInt(-6, 6), this.randInt(-6, 6)], [this.randInt(-6, 6), this.randInt(-6, 6)]]; } while (M.flat().some((x) => x === 0) || M[0][1] === M[1][0] || M[0][0] === M[1][1]);
const [[a, b], [c, d]] = M;
const T = (v) => `$${this._L23_tup(v)}$`;
return this._L23_mcq('L2-DET', 1, "Comatrice d'une matrice 2x2",
'Calculer les cofacteurs $C_{ij} = (-1)^{i+j} \\Delta_{ij}$',
`Soit $A = ${this._L2_pm(M)}$. On note $\\mathrm{com}(A) = \\begin{pmatrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{pmatrix}$ sa comatrice. Donner $(\\alpha ; \\beta ; \\gamma ; \\delta)$.`,
T([d, -c, -b, a]),
[T([d, -b, -c, a]), T([d, c, b, a]), T([a, -b, -c, d]), T([-d, c, b, -a])],
'Le cofacteur $C_{ij}$ vaut $(-1)^{i+j}$ fois le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$.',
`En dimension $2$, supprimer la ligne $1$ et la colonne $1$ laisse $${d}$ ; attention au signe $(-1)^{i+j}$ des cofacteurs non diagonaux.`,
`$C_{11} = ${d}$, $C_{12} = ${c < 0 ? `-${this.paren(c)} = ` : ''}${-c}$, $C_{21} = ${b < 0 ? `-${this.paren(b)} = ` : ''}${-b}$, $C_{22} = ${a}$. Donc $\\mathrm{com}(A) = ${this._L2_pm([[d, -c], [-b, a]])}$ ; on vérifie $A \\, {}^{t}\\mathrm{com}(A) = \\det(A) I_2$ avec $\\det(A) = ${a * d - b * c}$.`,
`(${d};${-c};${-b};${a})`, 'Saisir (α;β;γ;δ), par exemple (2;-1;0;5).'
);
},
_L2DET_cramer2() {
let a, b, c, d, D, x, y;
do {
a = this.randNonZero(-5, 5); b = this.randNonZero(-5, 5); c = this.randNonZero(-5, 5); d = this.randNonZero(-5, 5);
D = a * d - b * c; x = this.randInt(-4, 4); y = this.randInt(-4, 4);
} while (D === 0 || x === y || (x === 0 && y === 0));
const e = a * x + b * y, f = c * x + d * y;
const Dx = e * d - b * f, Dy = a * f - e * c;
const T = (u, v) => `$(x ; y) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-DET', 2, 'Système de Cramer 2x2',
'Résoudre un système de Cramer à l\'aide des déterminants',
`Résoudre le système $\\begin{cases} ${this._L23_lin([a, b])} = ${e} \\\\ ${this._L23_lin([c, d])} = ${f} \\end{cases}$ par les formules de Cramer.`,
T(x, y),
[[T(y, x), 'Les deux inconnues sont échangées : pour $x$, le second membre remplace la première colonne, celle des coefficients de $x$.'], [T(-x, -y), 'Erreur de signe sur le déterminant du système : il vaut $ad - bc$, et non $bc - ad$.'], [T(x, -y), 'Le signe de $y$ est à revoir : dans $\\det(A_y)$, le second membre remplace la deuxième colonne, sans changer l\'ordre des colonnes.'], [T(Dx, Dy), 'Ce sont les déterminants $\\det(A_x)$ et $\\det(A_y)$ : il reste à les diviser par le déterminant du système.']],
`Le déterminant du système vaut $${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)}$ : s'il est non nul, le système est de Cramer.`,
'$x = \\frac{\\det(A_x)}{\\det(A)}$ où $A_x$ s\'obtient en remplaçant la première colonne par le second membre ; de même pour $y$ avec la deuxième colonne.',
`$\\det(A) = ${D} \\neq 0$, $\\det(A_x) = \\begin{vmatrix} ${e} & ${b} \\\\ ${f} & ${d} \\end{vmatrix} = ${Dx}$ et $\\det(A_y) = \\begin{vmatrix} ${a} & ${e} \\\\ ${c} & ${f} \\end{vmatrix} = ${Dy}$. Donc $x = \\frac{\\det(A_x)}{\\det(A)} = ${x}$ et $y = \\frac{\\det(A_y)}{\\det(A)} = ${y}$.`,
`(${x};${y})`, 'Saisir la solution sous la forme (x;y).'
);
},
_L2DET_invcoef() {
const M = this._L23_mat3(-2, 3, 6);
const D = this._L2_det3(M);
const i = this.randInt(1, 3), j = this.randInt(1, 3);
const minor = (r, s) => { const R = M.filter((_, k) => k !== r - 1).map((row) => row.filter((_, k) => k !== s - 1)); return R[0][0] * R[1][1] - R[0][1] * R[1][0]; };
const cof = (r, s) => ((r + s) % 2 ? -1 : 1) * minor(r, s);
const C = cof(j, i);
const lab = `(A^{-1})_{${i}${j}}`;
return this.makeMcq('L2-DET', 2, "Coefficient de l'inverse par la comatrice",
'Calculer un coefficient de $A^{-1} = \\frac{1}{\\det A} {}^{t}\\mathrm{com}(A)$',
`Soit $A = ${this._L2_pm(M)}$, de déterminant $${D}$. Calculer le coefficient $${lab}$ (ligne $${i}$, colonne $${j}$) de $A^{-1}$.`,
`$${lab} = ${this.frac(C, D)}$`,
[[this.frac(cof(i, j), D), 'La transposition est oubliée : ce cofacteur est celui de la même position dans $A$. Quelle ligne et quelle colonne de $A$ faut-il supprimer ?'], [this.frac(-C, D), 'Erreur sur le signe $(-1)^{i+j}$ du cofacteur : les signes alternent comme les cases d\'un damier, avec $+$ en haut à gauche.'], [String(C), 'C\'est le cofacteur seul : il reste à le diviser par $\\det(A)$.'], [this.frac(C * D, 1), 'Le cofacteur a été multiplié par $\\det(A)$, alors que l\'inverse demande de le diviser.'], C ? [this.frac(D, C), 'Le quotient est renversé : c\'est le cofacteur que l\'on divise par le déterminant.'] : [String(D), 'C\'est le déterminant de $A$, pas un coefficient de $A^{-1}$ : que vaut le cofacteur correspondant ?'], [C ? null : this.frac(1, D), 'Le facteur $\\frac{1}{\\det(A)}$ multiplie un cofacteur de $A$ : que vaut ce cofacteur ici ?'], [C ? null : this.frac(-1, D), 'Le facteur $\\frac{1}{\\det(A)}$ multiplie un cofacteur de $A$, signe compris : que vaut ce cofacteur ici ?']].filter(([v]) => v !== null).map(([v, m]) => [`$${lab} = ${v}$`, m]),
'$A^{-1} = \\frac{1}{\\det(A)} {}^{t}\\mathrm{com}(A)$ : attention à la transposition.',
`Le coefficient $(${i}, ${j})$ de $A^{-1}$ est le cofacteur $C_{${j}${i}}$ divisé par $\\det(A)$ ; on supprime la ligne $${j}$ et la colonne $${i}$ de $A$.`,
`Le mineur $\\Delta_{${j}${i}}$ (ligne $${j}$ et colonne $${i}$ supprimées) vaut $${minor(j, i)}$, d'où $C_{${j}${i}} = (-1)^{${i + j}} \\times ${this.paren(minor(j, i))} = ${C}$ et $${lab} = \\frac{C_{${j}${i}}}{\\det(A)} = ${this.frac(C, D)}$.`
);
},
_L2DET_ops() {
const d = this.randNonZero(-5, 5);
const pi = this.shuffleArray([1, 2, 3]);
const al = this.randChoice([-3, -2, 2, 3, 4]), be = this.randChoice([-2, -1, 2, 3]), k = this.randNonZero(-3, 3);
const inv = (p) => { let s = 1; for (let x = 0; x < 3; x++) for (let y = x + 1; y < 3; y++) if (p[x] > p[y]) s = -s; return s; };
const ans = al * be * inv(pi) * d;
const R1 = this.poly([[al, `L_${pi[0]}`]]);
const R2 = this.poly([[1, `L_${pi[1]}`], [k, `L_${pi[0]}`]]);
const R3 = this.poly([[be, `L_${pi[2]}`]]);
return this.makeMcq('L2-DET', 3, 'Opérations élémentaires sur les lignes',
'Utiliser la multilinéarité et le caractère alterné du déterminant',
`Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ de lignes $L_1, L_2, L_3$, avec $\\det(A) = ${d}$. On note $B$ la matrice de lignes $R_1 = ${R1}$, $R_2 = ${R2}$, $R_3 = ${R3}$. Calculer $\\det(B)$.`,
`$\\det(B) = ${ans}$`,
[-ans, al * be * d * (inv(pi) === 1 ? 1 : 1) === ans ? -ans * 2 : al * be * d, (al + k) * be * inv(pi) * d, al * be * k * inv(pi) * d, ans + d].map((x) => `$\\det(B) = ${x}$`),
'Le déterminant est linéaire par rapport à chaque ligne et change de signe quand on échange deux lignes.',
`Ajouter à une ligne un multiple d'une autre ligne ne change pas le déterminant : élimine d'abord $${this.coefStr(k, `L_${pi[0]}`)}$ dans $R_2$.`,
`Le terme $${this.coefStr(k, `L_${pi[0]}`)}$ de $R_2$ est colinéaire à $R_1$ : l'opération $R_2 \\leftarrow ${this.poly([[1, 'R_2'], [this.frac(-k, al), 'R_1']])}$ ne change pas le déterminant, donc $\\det(B) = \\det(${R1}, L_${pi[1]}, ${R3})$. Par linéarité par rapport à la première et à la troisième ligne, on sort $${al}$ et $${be}$ : $\\det(B) = ${this.paren(al)} \\times ${this.paren(be)} \\times \\det(L_${pi[0]}, L_${pi[1]}, L_${pi[2]})$. La permutation $(${pi.join(', ')})$ a pour signature $${inv(pi)}$, donc $\\det(B) = ${al * be} \\times ${this.paren(inv(pi))} \\times ${this.paren(d)} = ${ans}$.`
);
},
_L2DET_struct() {
const n = this.randInt(3, 5);
let a, b;
do { a = this.randInt(-3, 5); b = this.randNonZero(-3, 3); } while (a === b || a + (n - 1) * b === 0);
const M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? a : b)));
const det = (a - b) ** (n - 1) * (a + (n - 1) * b);
return this.makeMcq('L2-DET', 3, "Déterminant d'ordre n à structure",
'Calculer un déterminant $n \\times n$ par opérations élémentaires',
`Calculer le déterminant de la matrice de taille $${n}$ : $A = ${this._L2_pm(M)}$.`,
`$\\det(A) = ${det}$`,
[[(a - b) ** n, 'C\'est $(a - b)^n$, avec $a$ sur la diagonale et $b$ ailleurs. L\'un des facteurs est différent : que vaut la somme des coefficients d\'une ligne ?'], [(a - b) ** (n - 1) * (a + n * b), 'La somme d\'une ligne est mal comptée : elle contient une fois le coefficient diagonal, mais combien de fois l\'autre coefficient ?'], [a ** n - b ** n, 'C\'est $a^n - b^n$, avec $a$ sur la diagonale et $b$ ailleurs : au-delà de la taille $2$, un déterminant ne se réduit pas à deux produits.'], [(a - b) * (a + (n - 1) * b) ** (n - 1), 'Les exposants sont échangés : la somme d\'une ligne se met en facteur dans une seule colonne, donc une seule fois.'], [-det, 'Erreur de signe : ajouter une colonne à une autre ou retrancher une ligne d\'une autre ne change pas le signe du déterminant.']].map(([v, m]) => [`$\\det(A) = ${v}$`, m]),
'Ajoute toutes les colonnes à la première : elle devient constante, et l\'on peut factoriser.',
`Après factorisation par la somme d'une ligne, soustrais la première ligne aux autres : la matrice devient triangulaire.`,
`La somme de chaque ligne vaut $${a} ${this.formatSign((n - 1) * b)} = ${a + (n - 1) * b}$. En remplaçant $C_1$ par $C_1 + \\dots + C_${n}$ puis en factorisant, et en retranchant la première ligne aux autres, on obtient une matrice triangulaire de diagonale $(1, ${Array(n - 1).fill(a - b).join(', ')})$. Donc $\\det(A) = ${this.paren(a + (n - 1) * b)} \\times ${this.paren(a - b)}^{${n - 1}} = ${det}$.`
);
},
_L2DET_param3() {
let s, b;
do { s = this.randInt(-3, 3); b = this.randNonZero(-3, 3); } while (s + b === s - 2 * b);
const r1 = s + b, r2 = s - 2 * b;
const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
const dg = this.poly([[1, 'm'], [-s, '']]);
const M = [[dg, b, b], [b, dg, b], [b, b, dg]];
const T = (u, v) => `$(m_1 ; m_2) = ${this._L23_tup([u, v])}$`;
const cand = [[s - b, s + 2 * b], [-hi, -lo], [s, s + b], [s - 2 * b, s + 2 * b], [lo, hi + 1]]
.filter(([u, v]) => u < v && !(u === lo && v === hi));
return this._L23_mcq('L2-DET', 4, "Valeurs d'un paramètre annulant un déterminant",
'Factoriser un déterminant dépendant d\'un paramètre',
`Soit $M(m) = ${this._L2_pm(M)}$. Déterminer les deux valeurs $m_1 < m_2$ du réel $m$ pour lesquelles $M(m)$ n'est pas inversible.`,
T(lo, hi), cand.map(([u, v]) => T(u, v)),
'Additionne les trois colonnes dans la première : on peut alors factoriser par la somme d\'une ligne.',
`Après factorisation, soustrais la première ligne aux deux autres : il apparaît des facteurs $(${dg} ${this.formatSign(-b)})$.`,
`La somme de chaque ligne vaut $${this.poly([[1, 'm'], [-s + 2 * b, '']])}$, et l'on obtient $\\det M(m) = (${this.poly([[1, 'm'], [-s + 2 * b, '']])})(${this.poly([[1, 'm'], [-s - b, '']])})^2$. Il s'annule pour $m = ${r2}$ et $m = ${r1}$ (racine double), donc $(m_1 ; m_2) = ${this._L23_tup([lo, hi])}$.`,
`(${lo};${hi})`, 'Saisir les deux valeurs dans l\'ordre croissant : (m1;m2).'
);
},
_L2DET_cramer3() {
const M = this._L23_mat3(-2, 3, 5);
let X;
do { X = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (new Set(X).size < 2);
const B = M.map((r) => r[0] * X[0] + r[1] * X[1] + r[2] * X[2]);
const D = this._L2_det3(M);
const T = (v) => `$(x ; y ; z) = ${this._L23_tup(v)}$`;
const sys = M.map((r, i) => `${this._L23_lin(r)} = ${B[i]}`).join(' \\\\ ');
return this._L23_mcq('L2-DET', 4, 'Système de Cramer 3x3',
'Résoudre un système de Cramer d\'ordre 3',
`Résoudre le système $\\begin{cases} ${sys} \\end{cases}$ (de déterminant $${D}$).`,
T(X),
[T([X[1], X[0], X[2]]), T(X.map((x) => -x)), T([X[0], X[1], -X[2]]), T([X[2], X[1], X[0]]), T([X[0] + 1, X[1], X[2] - 1])],
'Le déterminant du système est non nul : il y a une unique solution (système de Cramer).',
'$x = \\frac{\\det(A_1)}{\\det(A)}$, où $A_1$ s\'obtient en remplaçant la première colonne par le second membre (de même pour $y$ et $z$) ; le pivot de Gauss est aussi possible.',
`$\\det(A) = ${D}$. Les formules de Cramer donnent $x = ${X[0]}$, $y = ${X[1]}$, $z = ${X[2]}$ ; on vérifie en substituant ces valeurs dans les trois équations.`,
`(${X.join(';')})`, 'Saisir la solution sous la forme (x;y;z).'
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
const vmat = (rows) => r`\begin{vmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{vmatrix}`;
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
const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(', ')})`;
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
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
const nom = (P, v, s, c) => { const n = Math.hypot(v[0], v[1]); return T(P.X(v[0]) + 13 * v[0] / n, P.Y(v[1]) - 13 * v[1] / n + 5, s, { c, s: 14 }); };
const detAire = () => {
let u, v, d;
do { u = [rnd(-5, 6), rnd(-5, 6)]; v = [rnd(-5, 6), rnd(-5, 6)]; d = u[0] * v[1] - v[0] * u[1]; } while (Math.abs(d) < 3 || [...u, ...v].filter((x) => !x).length > 1);
return exo({
title: 'Aire d\'un parallélogramme', skill: 'Interpréter un déterminant comme une aire',
statement: r`Dans le plan muni d'un repère orthonormé, on donne $u = ${vec(u)}$ et $v = ${vec(v)}$.

**Quelle est l'aire du parallélogramme construit sur $u$ et $v$ ?**`,
answer: String(Math.abs(d)), placeholder: 'Un entier',
hint1: 'Calcule d\'abord le déterminant des deux vecteurs, écrits en colonnes.', hint2: r`L'aire est la valeur absolue de $\det(u, v)$ : elle est toujours positive.`,
solution: r`On écrit les vecteurs en colonnes :
$$\det(u, v) = ${vmat([[u[0], v[0]], [u[1], v[1]]])} = ${par(u[0])} \times ${par(v[1])} - ${par(v[0])} \times ${par(u[1])} = ${d}.$$

L'aire est la valeur absolue du déterminant : $${Math.abs(d)}$ unités d'aire.

Le signe ${d < 0 ? 'moins' : 'plus'} indique seulement le sens dans lequel on tourne pour aller de $u$ à $v$.`
});
};
const detSignature = () => {
const n = rnd(4, 5); let s, inv;
do { s = melange([1, 2, 3, 4, 5].slice(0, n)); inv = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s[i] > s[j]) inv.push([s[i], s[j]]); } while (inv.length < 2 || inv.length > 7);
const e = inv.length % 2 ? -1 : 1;
return exo({
title: 'Signature d\'une permutation', skill: 'Compter les inversions d\'une permutation',
statement: r`Soit $\sigma$ la permutation de $\{1, \dots, ${n}\}$ donnée par la liste de ses images : $${vec(s)}$.

**Donner son nombre d'inversions $I$ et sa signature $\varepsilon(\sigma)$.**

*Écrire le couple $(I ; \varepsilon)$, par exemple (3 ; -1).*`,
answer: rep([inv.length, e]), placeholder: '(I ; ε)',
hint1: 'Prends chaque nombre de la liste et compte combien de nombres plus petits sont placés après lui.', hint2: r`$\varepsilon(\sigma) = (-1)^I$ : la signature vaut $1$ si $I$ est pair, et $-1$ s'il est impair.`,
solution: r`On relève les paires mal rangées (le plus grand nombre avant le plus petit) : ${inv.map(([a, b]) => `$${a}$ avant $${b}$`).join(', ')}.

Il y a $I = ${inv.length}$ inversions, donc $\varepsilon(\sigma) = (-1)^{${inv.length}} = ${e}$.`
});
};
const detManquant = () => {
const d = [rnd(-4, 5, [0]), rnd(-4, 5, [0]), rnd(-3, 4, [0]), rnd(-6, 6, [0, 1])], k = rnd(0, 3), sup = Math.random() < 0.5;
const M = d.map((x, i) => d.map((_, j) => (i === j ? (i === k ? 'x' : x) : (sup ? j > i : j < i) ? rnd(-5, 5) : 0))), det = d[0] * d[1] * d[2] * d[3], reste = det / d[k];
return exo({
title: 'Coefficient manquant d\'une matrice triangulaire', skill: 'Utiliser le déterminant d\'une matrice triangulaire',
statement: r`Soit $A = ${mat(M)}$, avec $x \in \mathbb{R}$. On sait que $\det(A) = ${det}$.

**Que vaut $x$ ?**`,
answer: String(d[k]), placeholder: 'Un entier',
hint1: 'Regarde la position des zéros : quelle est la forme de cette matrice ?', hint2: 'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
solution: r`$A$ est triangulaire ${sup ? 'supérieure' : 'inférieure'} : son déterminant est le produit des coefficients diagonaux. Les autres coefficients ne jouent aucun rôle.

$\det(A) = ${d.map((x, i) => (i === k ? 'x' : par(x))).join(r` \times `)} = ${lin([reste], ['x'])}$.

On résout $${lin([reste], ['x'])} = ${det}$ : $x = ${d[k]}$.`
});
};
const detGrille = () => {
let u, v, d;
do { u = [rnd(-3, 4), rnd(-2, 3)]; v = [rnd(-3, 4), rnd(-2, 3)]; d = u[0] * v[1] - v[0] * u[1]; } while (Math.abs(d) < 3 || Math.abs(u[0] + v[0]) > 5 || Math.abs(u[1] + v[1]) > 4);
const w = [u[0] + v[0], u[1] + v[1]], xs = [0, 1, u[0], v[0], w[0]], ys = [0, 1, u[1], v[1], w[1]];
const P = plan(Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1, 32), pt = (a) => `${R2(P.X(a[0]))},${R2(P.Y(a[1]))}`;
const fig = svg(P.w, P.h, `Quadrillage d'unité 1. Le vecteur u part de l'origine et arrive au point ${vec(u)}. Le vecteur v part de l'origine et arrive au point ${vec(v)}. Le parallélogramme construit sur u et v est colorié.`,
P.body + `<polygon points="${pt([0, 0])} ${pt(u)} ${pt(w)} ${pt(v)}" fill="${BLUE}" fill-opacity="0.12" stroke="${SOFT}" stroke-dasharray="5 4"/>` + fleche(P.X(0), P.Y(0), P.X(u[0]), P.Y(u[1]), BLUE) + fleche(P.X(0), P.Y(0), P.X(v[0]), P.Y(v[1]), RED) + nom(P, u, 'u', BLUE) + nom(P, v, 'v', RED));
return exo({
title: 'Déterminant lu sur un quadrillage', skill: 'Lire deux vecteurs et calculer leur aire signée',
statement: r`Voici deux vecteurs $u$ et $v$ du plan.${fig}**Que vaut $\det(u, v)$ ?**

*Attention au signe.*`,
answer: String(d), placeholder: 'Un entier relatif',
hint1: 'Lis les coordonnées de $u$ et de $v$ sur le quadrillage.', hint2: r`Le signe est positif si on tourne dans le sens direct (contraire des aiguilles d'une montre) pour aller de $u$ à $v$ par le plus court chemin.`,
solution: r`On lit $u = ${vec(u)}$ et $v = ${vec(v)}$. Donc
$$\det(u, v) = ${vmat([[u[0], v[0]], [u[1], v[1]]])} = ${par(u[0])} \times ${par(v[1])} - ${par(v[0])} \times ${par(u[1])} = ${d}.$$

**Contrôle.** De $u$ vers $v$, on tourne dans le sens ${d > 0 ? 'direct : le déterminant est positif' : 'indirect : le déterminant est négatif'}. L'aire du parallélogramme est $${Math.abs(d)}$ carreaux.`
});
};
const detBlocs = () => {
let A, C, da, dc;
do { A = [[rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4)]]; C = [[rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4)]]; da = A[0][0] * A[1][1] - A[0][1] * A[1][0]; dc = C[0][0] * C[1][1] - C[0][1] * C[1][0]; } while (Math.abs(da) < 2 || Math.abs(dc) < 2 || [...A.flat(), ...C.flat()].filter((x) => !x).length > 2);
const B = [[rnd(-5, 5), rnd(-5, 5)], [rnd(-5, 5), rnd(-5, 5)]], Z = [0, 0], haut = Math.random() < 0.6;
const M = haut ? [[...A[0], ...B[0]], [...A[1], ...B[1]], [...Z, ...C[0]], [...Z, ...C[1]]] : [[...A[0], ...Z], [...A[1], ...Z], [...B[0], ...C[0]], [...B[1], ...C[1]]];
return exo({
title: 'Déterminant triangulaire par blocs', skill: 'Reconnaître une forme par blocs avant de calculer',
statement: r`Calculer le déterminant de $M = ${mat(M)}$.`,
answer: String(da * dc), placeholder: 'Un entier',
hint1: 'Avant de développer, partage la matrice en quatre blocs de taille $2$.', hint2: r`Quand un des deux blocs hors diagonale est nul, le déterminant est le produit des déterminants des deux blocs diagonaux.`,
solution: r`Le bloc ${haut ? 'en bas à gauche' : 'en haut à droite'} est nul : $M$ est triangulaire par blocs. L'autre bloc hors diagonale ne compte pas.

$\det(M) = ${vmat(A)} \times ${vmat(C)}$.

Le premier déterminant vaut $${da}$ et le second vaut $${dc}$. Donc $\det(M) = ${par(da)} \times ${par(dc)} = ${da * dc}$.`
});
};
const detLiee = () => {
let u, v, w, a, b, k, i, j, m;
do {
u = [1, rnd(-3, 3), rnd(-3, 3)]; v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; a = rnd(-2, 3, [0]); b = rnd(-2, 3, [0]); w = u.map((x, n) => a * x + b * v[n]);
k = rnd(0, 2); [i, j] = [0, 1, 2].filter((n) => n !== k); m = u[i] * v[j] - u[j] * v[i];
} while (!m || [...u, ...v].filter((x) => !x).length > 1 || Math.abs(w[0]) + Math.abs(w[1]) + Math.abs(w[2]) > 22);
const ww = w.map((x, n) => (n === k ? 't' : x)), M = [0, 1, 2].map((n) => [u[n], v[n], ww[n]]);
const c = m * ((k + 2) % 2 ? -1 : 1);
return exo({
title: 'Famille liée : trouver le paramètre', skill: 'Traduire une liaison par un déterminant nul',
statement: r`Dans $\mathbb{R}^3$, soit $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(ww)}$, où $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ la famille $(u, v, w)$ est-elle liée ?**`,
answer: String(w[k]), placeholder: 'Un entier',
hint1: 'Trois vecteurs de $\\mathbb{R}^3$ sont liés si et seulement si leur déterminant est nul.', hint2: 'Développe le déterminant selon la ligne qui contient $t$ : tu obtiens une équation du premier degré.',
solution: r`La famille est liée si et seulement si $${vmat(M)} = 0$.

En développant selon la ligne qui contient $t$, on trouve $\det(u, v, w) = ${lin([c, -c * w[k]], ['t', ''])}$.

Ce déterminant est nul si et seulement si $t = ${w[k]}$.

**Contrôle.** Pour cette valeur, $w = ${lin([a, b], ['u', 'v'])}$.`
});
};
const detErreur = () => {
const a = rnd(-2, 3, [0]), b = rnd(-2, 3), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0, 1]), d = rnd(-3, 3, [0, 1, -1]), e = rnd(-3, 4), f = pick([1, -1]); let g = rnd(-3, 4, [0]);
if (d * g - e * f === 0) g += f * d > 0 ? 1 : -1;
const k = d * f, bad = rnd(1, 4), det3 = (M) => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
const M = [[1, a, b], [p, d + p * a, e + p * b], [q, f + q * a, g + q * b]];
const op = (i, c, j) => r`L_${i} \leftarrow ${lin([1, -c], [`L_${i}`, `L_${j}`])}`;
const g1 = bad === 1 ? g + 2 * q * b || g + 2 : g, U = [[1, a, b], [0, d, e], [0, f, g1]];
const s = bad === 2 ? '' : '-', V = [[1, a, b], [0, f, g1], [0, d, e]];
const z = e - k * g1, z1 = bad === 3 ? e + k * g1 : z, W = [[1, a, b], [0, f, g1], [0, 0, z1]];
const fin = f * z1 * (s ? -1 : 1), aff = bad === 4 ? -fin : fin, vrai = det3(M);
if (bad === 1 ? g1 === g || det3(U) === vrai : bad === 3 ? !g1 || z1 === z : !z) return detErreur();
const sf = bad === 4 ? '' : s;
return G._errorQuestion({
sujet: 'calcul d\'un déterminant par le pivot', competence: 'Contrôler l\'effet de chaque opération sur le déterminant',
intro: r`Un étudiant calcule le déterminant de $M = ${mat(M)}$.`,
lignes: [
r`$\det(M) = ${vmat(U)}$, avec $${op(2, p, 1)}$ et $${op(3, q, 1)}$.`,
r`$\det(M) = ${s}${vmat(V)}$, avec $L_2 \leftrightarrow L_3$.`,
r`$\det(M) = ${s}${vmat(W)}$, avec $${op(3, k, 2)}$.`,
r`$\det(M) = ${sf}(1 \times ${par(f)} \times ${par(z1)}) = ${aff}$.`
],
fausse: bad,
pourquoi: [r`Le dernier coefficient de la ligne $3$ est faux : $${g + q * b} - ${par(q)} \times ${par(b)} = ${g}$, et non $${g1}$.`, r`Échanger deux lignes multiplie le déterminant par $-1$ : il manque un signe.`, r`Le dernier coefficient est faux : $${e} - ${par(k)} \times ${par(g1)} = ${z}$, et non $${z1}$.`, r`Le signe placé devant le déterminant à la ligne précédente a été oublié.`][bad - 1],
correction: r`Avec les mêmes opérations, sans erreur :
$$\det(M) = -${vmat([[1, a, b], [0, f, g], [0, 0, e - k * g]])} = -(1 \times ${par(f)} \times ${par(e - k * g)}) = ${vrai}.$$`,
indice: 'Refais chaque opération coefficient par coefficient, puis demande-toi si elle change le déterminant.', indice2: 'Ajouter à une ligne un multiple d\'une autre ne change rien ; échanger deux lignes change le signe.'
}, 'L2-DET', 3);
};
const detTri = () => {
const [x, y] = pick([[1, 2], [1, 3], [2, 3], [-1, 2], [1, 4], [-1, 3], [-2, 1], [2, 2], [3, 3], [-1, -2]]), a = x + y, q = x * y, b = pick([1, -1, 2, -2].filter((k) => q % k === 0)), c = q / b, n = rnd(4, 5);
const D = [1, a]; for (let i = 2; i <= n; i++) D[i] = a * D[i - 1] - q * D[i - 2];
const T4 = r`\begin{vmatrix} ${a} & ${b} & 0 & \cdots & 0 \\ ${c} & ${a} & ${b} & \ddots & \vdots \\ 0 & ${c} & ${a} & \ddots & 0 \\ \vdots & \ddots & \ddots & \ddots & ${b} \\ 0 & \cdots & 0 & ${c} & ${a} \end{vmatrix}`;
return exo({
title: 'Déterminant tridiagonal par récurrence', skill: 'Établir une récurrence sur la taille',
statement: r`Soit $D_n$ le déterminant de taille $n$ suivant : $${a}$ sur la diagonale, $${b}$ juste au-dessus, $${c}$ juste au-dessous et $0$ ailleurs.
$$D_n = ${T4}$$

**Calculer $D_{${n}}$.**`,
answer: String(D[n]), placeholder: 'Un entier',
hint1: r`Développe selon la première colonne : tu dois trouver une relation entre $D_n$, $D_{n-1}$ et $D_{n-2}$.`, hint2: r`$D_n = ${lin([a], ['D_{n-1}'])} - ${par(c)} \times ${par(b)}\,D_{n-2}$, avec $D_1 = ${a}$ et $D_2 = ${D[2]}$.`,
solution: r`On développe selon la première colonne. Le coefficient $${a}$ donne $${lin([a], ['D_{n-1}'])}$. Le coefficient $${c}$, en position $(2, 1)$, a un signe $-$ ; son mineur, développé selon sa première ligne, vaut $${lin([b], ['D_{n-2}'])}$. Donc, pour $n \ge 3$ :
$$D_n = ${lin([a, -q], ['D_{n-1}', 'D_{n-2}'])}.$$

$D_1 = ${a}$ et $D_2 = ${par(a)}^2 - ${par(b)} \times ${par(c)} = ${D[2]}$. Puis ${D.slice(3).map((d, i) => `$D_${i + 3} = ${d}$`).join(', ')}.`
});
};
const detPoly = (inverse) => {
const be = rnd(-3, 3, [0]), ga = rnd(-4, 4, [0]);
let al; do { al = rnd(-5, 5, [0]); } while (al + be === 0 || al + 2 * be === 0);
const d = al * (al + be) * (al + 2 * be), A = inverse ? r`\alpha` : null, form = `(${lin([be, ga], ['X', ''])})P'`;
const M = [[inverse ? A : al, ga, 0], [0, inverse ? r`\alpha ${pm(be)}` : al + be, 2 * ga], [0, 0, inverse ? r`\alpha ${pm(2 * be)}` : al + 2 * be]];
const U = (P) => (inverse ? r`\alpha P + ${form}` : `${lin([al], ['P'])} + ${form}`);
const detail = r`On calcule les images de la base $(1, X, X^2)$, avec $P' = 0$, $1$ et $2X$. On les écrit en colonnes :
$$${mat(M)}.$$

Par exemple, l'image de $X^2$ est $${inverse ? r`(\alpha ${pm(2 * be)})X^2 ${pm(2 * ga)}X` : lin([al + 2 * be, 2 * ga], ['X^2', 'X'])}$. La matrice est triangulaire : son déterminant est le produit des coefficients diagonaux.`;
if (inverse) {
const sol = [0, -be, -2 * be].sort((x, y) => x - y);
return exo({
title: 'Endomorphisme de polynômes non bijectif', skill: 'Trouver les paramètres qui annulent un déterminant',
statement: r`Pour $\alpha \in \mathbb{R}$, soit $u$ l'endomorphisme de $\mathbb{R}_2[X]$ défini par $u(P) = ${U()}$.

**Pour quelles valeurs de $\alpha$ l'endomorphisme $u$ n'est-il pas bijectif ?**

*Il y en a trois : les écrire dans l'ordre croissant, par exemple (-1 ; 0 ; 4).*`,
answer: rep(sol), placeholder: '(a ; b ; c)',
hint1: 'Écris la matrice de $u$ dans la base $(1, X, X^2)$.', hint2: 'La matrice est triangulaire : $u$ est bijectif si et seulement si aucun coefficient diagonal n\'est nul.',
solution: r`${detail}

$\det(u) = \alpha(\alpha ${pm(be)})(\alpha ${pm(2 * be)})$. Il est nul pour $\alpha = 0$, $\alpha = ${-be}$ et $\alpha = ${-2 * be}$.

Dans l'ordre croissant : $${cpl(sol)}$.`
});
}
return exo({
title: 'Déterminant d\'un endomorphisme de polynômes', skill: 'Calculer le déterminant d\'un endomorphisme dans une base',
statement: r`Soit $u$ l'endomorphisme de $\mathbb{R}_2[X]$ défini par $u(P) = ${U()}$.

**Que vaut $\det(u)$ ?**`,
answer: String(d), placeholder: 'Un entier',
hint1: 'Choisis une base simple de $\\mathbb{R}_2[X]$ et calcule l\'image de chacun de ses vecteurs.', hint2: 'Dans la base $(1, X, X^2)$, la matrice de $u$ est triangulaire.',
solution: r`${detail}

$\det(u) = ${par(al)} \times ${par(al + be)} \times ${par(al + 2 * be)} = ${d}$. Il n'est pas nul : $u$ est bijectif.`
});
};
const detPolyNombre = () => detPoly(false), detPolyInverse = () => detPoly(true);
const detSysteme = () => {
const k = rnd(2, 6), a = rnd(1, 4), e = pick([1, -1]), c = e * k * a;
return exo({
title: 'Discuter un système selon un paramètre', skill: 'Traiter à part les valeurs qui annulent le déterminant',
statement: r`Pour $m \in \mathbb{R}$, on considère le système
$$\begin{cases} x + my = ${a} \\ mx + ${k * k}y = ${c} \end{cases}$$

Pour deux valeurs de $m$, il n'a pas une solution unique. Pour l'une, notée $m_1$, il a **une infinité** de solutions. Pour l'autre, notée $m_2$, il n'en a **aucune**.

**Donner $(m_1 ; m_2)$.**`,
answer: rep([e * k, -e * k]), placeholder: '(m₁ ; m₂)',
hint1: 'Calcule le déterminant du système et cherche les valeurs de $m$ qui l\'annulent.', hint2: 'Pour chacune de ces deux valeurs, multiplie la première équation par $m$ et compare-la à la seconde.',
solution: r`Le déterminant est $${k * k} - m^2 = (${k} - m)(${k} + m)$. Il est nul pour $m = ${k}$ et $m = ${-k}$. Pour toute autre valeur, la solution est unique.

On multiplie la première équation par $m$ : $mx + m^2y = ${lin([a], ['m'])}$, avec $m^2 = ${k * k}$. Les deux membres de gauche sont alors les mêmes. Il reste à comparer $${lin([a], ['m'])}$ et $${c}$.

• Si $m = ${e * k}$ : $${lin([a], ['m'])} = ${c}$. Les deux équations sont équivalentes, il y a une infinité de solutions.

• Si $m = ${-e * k}$ : $${lin([a], ['m'])} = ${-c} \neq ${c}$. Les deux équations sont incompatibles, il n'y a aucune solution.

Donc $(m_1 ; m_2) = ${cpl([e * k, -e * k])}$.`
});
};
const DET_VRAI = [
propo(r`Si $A^2 = I_n$, alors $\det(A) = 1$ ou $\det(A) = -1$.`, true, r`$\det(A)^2 = \det(A^2) = \det(I_n) = 1$.`),
propo(r`Si les colonnes de $A$ sont liées, alors $\det(A) = 0$.`, true, r`Une forme alternée est nulle sur toute famille liée.`),
propo(r`Deux matrices semblables ont le même déterminant.`, true, r`$\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det(A)$.`),
propo(r`Si $A$ est à coefficients entiers et si $\det(A) = 1$, alors $A^{-1}$ est à coefficients entiers.`, true, r`$A^{-1} = \,{}^t\text{Com}(A)$, et les cofacteurs sont des déterminants de matrices d'entiers.`),
propo(r`$\det(AB) = \det(BA)$.`, true, r`Les deux sont égaux à $\det(A)\det(B)$, même si $AB \neq BA$.`)
];
const DET_FAUX = [
propo(r`$\det(A + B) = \det(A) + \det(B)$.`, false, r`Avec $A = B = I_2$, on trouve $4$ d'un côté et $2$ de l'autre.`),
propo(r`$\det(-A) = -\det(A)$, quelle que soit la taille $n$.`, false, r`$\det(-A) = (-1)^n\det(A)$. Pour $n = 2$, $\det(-I_2) = 1$.`),
propo(r`Si $\det(A) = \det(B)$, alors $A$ et $B$ sont semblables.`, false, r`$I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont le même déterminant. Or seule $I_2$ est semblable à $I_2$.`),
propo(r`Remplacer la ligne $L_1$ par $2L_1 + L_2$ ne change pas le déterminant.`, false, r`Cette opération le multiplie par $2$. Seule $L_1 \leftarrow L_1 + \beta L_2$ le laisse inchangé.`),
propo(r`Si tous les coefficients de $A$ sont non nuls, alors $\det(A) \neq 0$.`, false, r`La matrice dont tous les coefficients valent $1$ a des colonnes égales : son déterminant est nul.`)
];
const detJuger = () => juger({
titre: 'Déterminants : juger des affirmations', competence: 'Distinguer les règles vraies des fausses analogies', sujet: r`Soit $n \ge 2$ et $A, B \in \mathcal{M}_n(\mathbb{R})$.`,
vrai: DET_VRAI, faux: DET_FAUX, indice: r`Teste chaque affirmation sur $I_2$ et sur de petites matrices avant de la croire.`, indice2: r`Le déterminant est multiplicatif, mais il n'est pas additif, et $\det(\lambda A) = \lambda^n\det(A)$.`
});
const detOrdre = () => pick([
() => preuve('échanger deux vecteurs change le signe', r`Soit $\varphi$ une forme bilinéaire alternée sur $E$. On veut démontrer que $\varphi(y, x) = -\varphi(x, y)$ pour tous $x, y \in E$.`, [
r`Les deux vecteurs de $(x + y, x + y)$ sont égaux et $\varphi$ est alternée : $\varphi(x + y, x + y) = 0$.`,
r`On développe ce premier membre par linéarité : $\varphi(x, x) + \varphi(x, y) + \varphi(y, x) + \varphi(y, y) = 0$.`,
r`Dans cette somme de quatre termes, $\varphi(x, x)$ et $\varphi(y, y)$ sont nuls : il reste $\varphi(x, y) + \varphi(y, x) = 0$.`,
r`On isole le second terme : $\varphi(y, x) = -\varphi(x, y)$.`
], r`Appliquer l'hypothèse à $x + y$, puis développer : la même idée sert pour les formes quadratiques et la polarisation.`),
() => preuve('formules de Cramer', r`Soit $A$ inversible, de colonnes $C_1, \dots, C_n$, et $X$ la solution de $AX = B$. On note $A_i$ la matrice $A$ dont la colonne $i$ est remplacée par $B$. On veut démontrer que $x_i = \dfrac{\det(A_i)}{\det(A)}$.`, [
r`L'égalité $AX = B$ s'écrit avec les colonnes : $B = x_1C_1 + \dots + x_nC_n$.`,
r`On remplace $B$ par cette somme dans la colonne $i$ de $A_i$ : $\det(A_i) = \det(C_1, \dots, \sum_j x_jC_j, \dots, C_n)$.`,
r`On sort la somme par linéarité : $\det(A_i)$ est la somme des $x_j \det(C_1, \dots, C_j, \dots, C_n)$, où $C_j$ est en position $i$.`,
r`Dans cette dernière somme, un terme avec $j \neq i$ contient deux fois la colonne $C_j$ : il est nul. Il reste $\det(A_i) = x_i\det(A)$.`,
r`$A$ est inversible, donc $\det(A) \neq 0$ : on divise et on obtient la formule.`
], r`Une combinaison linéaire placée dans une colonne se développe, et tous les termes qui répètent une colonne disparaissent.`),
() => preuve('matrice antisymétrique de taille impaire', r`Soit $n$ un entier impair et $A \in \mathcal{M}_n(\mathbb{R})$ telle que $\,{}^tA = -A$. On veut démontrer que $A$ n'est pas inversible.`, [
r`Par hypothèse $\,{}^tA = -A$, donc ces deux matrices ont le même déterminant : $\det(\,{}^tA) = \det(-A)$.`,
r`À gauche, la transposée ne change pas le déterminant. À droite, on sort $-1$ de chacune des $n$ colonnes : $\det(A) = (-1)^n\det(A)$.`,
r`Comme $n$ est impair, $(-1)^n = -1$, et l'égalité devient $\det(A) = -\det(A)$.`,
r`Donc $2\det(A) = 0$, puis $\det(A) = 0$ : la matrice $A$ n'est pas inversible.`
], r`L'hypothèse « impair » est indispensable : $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ est antisymétrique et inversible.`),
() => preuve('un déterminant non nul pour une matrice inversible', r`Soit $A \in \mathcal{M}_n(\mathbb{K})$ inversible. On veut démontrer que $\det(A) \neq 0$ et que $\det(A^{-1}) = \dfrac{1}{\det(A)}$.`, [
r`$A$ est inversible, donc il existe une matrice $A^{-1}$ telle que $AA^{-1} = I_n$.`,
r`On prend le déterminant des deux membres de cette égalité : $\det(AA^{-1}) = \det(I_n) = 1$.`,
r`Le déterminant d'un produit est le produit des déterminants : $\det(A)\det(A^{-1}) = 1$.`,
r`Un produit égal à $1$ n'a pas de facteur nul, donc $\det(A) \neq 0$ et on peut diviser : $\det(A^{-1}) = \dfrac{1}{\det(A)}$.`
], r`On traduit l'hypothèse par une égalité de matrices, puis on prend le déterminant des deux membres.`)
])();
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
'complement_L2-DET'(tier) {
return tire(tier, {
1: [detAire, detSignature, detManquant],
2: [detGrille, detBlocs, detLiee],
3: [detErreur, detTri, detPolyNombre, detJuger, detOrdre],
4: [detPolyInverse, detSysteme, detOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-DET"] = "9b4ae3";
