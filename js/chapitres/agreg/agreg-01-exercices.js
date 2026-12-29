// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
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
generateL2_DUA(tier) {
const more = this._L23_more('L2DUA', tier);
if (more) return more;
if (tier === 1) {
let c;
do { c = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (c.filter((x) => x !== 0).length < 2);
const u = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
const val = c[0] * u[0] + c[1] * u[1] + c[2] * u[2];
const phi = this.poly([[c[0], 'e_1^*'], [c[1], 'e_2^*'], [c[2], 'e_3^*']]);
return this._mcqMots("Recalcule un par un les produits d'un coefficient de $\\varphi$ par la coordonnée correspondante de $u$.", 'L2-DUA', 1, "Évaluation d'une forme linéaire",
'Utiliser les formes coordonnées de la base duale',
`Dans $\\mathbb{R}^3$ muni de la base canonique $(e_1, e_2, e_3)$ et de sa base duale $(e_1^*, e_2^*, e_3^*)$, on pose $\\varphi = ${phi}$. Calculer $\\varphi(u)$ pour $u = ${this._L2_tuple(u)}$.`,
`$\\varphi(u) = ${val}$`,
[
[`$\\varphi(u) = ${-val}$`, "Reprends les signes de chaque produit, coefficient de $\\varphi$ par coordonnée de $u$, avant d'additionner."],
[`$\\varphi(u) = ${c[0] + c[1] + c[2] + u[0] + u[1] + u[2]}$`, "Tu as additionné les coefficients de $\\varphi$ et les coordonnées de $u$. Que fait $e_1^*(u)$ : quel nombre donne-t-il, et par quoi est-il multiplié ?"],
[`$\\varphi(u) = ${c[0] * u[2] + c[1] * u[1] + c[2] * u[0]}$`, "Les coordonnées de $u$ ont été prises dans l'ordre inverse. Quelle coordonnée donne $e_1^*(u)$ ?"],
[`$\\varphi(u) = ${val + 1}$`, "Recalcule un par un les produits d'un coefficient de $\\varphi$ par la coordonnée correspondante de $u$."]
],
'$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
'$\\varphi(x, y, z) = ' + this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]) + '$.',
`$\\varphi(u) = ${c.map((x, i) => [x, i]).filter(([x]) => x !== 0).map(([x, i], j) => `${j === 0 ? x : this.formatSign(x)} \\times ${this.paren(u[i])}`).join(' ')} = ${val}$.`
);
}
if (tier === 2) {
const P = this._L2_unimod(3);
const d = this._L2_det2(P);
const e1 = [P[0][0], P[1][0]];
const e2 = [P[0][1], P[1][1]];
const which = this.randChoice([1, 2]);
const row1 = [P[1][1] * d, -P[0][1] * d];
const row2 = [-P[1][0] * d, P[0][0] * d];
const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
const target = which === 1 ? row1 : row2;
const other = which === 1 ? row2 : row1;
const ans = `$e_${which}^*(x, y) = ${f(target)}$`;
const bad = [
[other, "C'est l'autre forme de la base duale. Calculer ses valeurs en $e_1$ et en $e_2$."],
[which === 1 ? e1 : e2, `Ce sont les coordonnées de $e_${which}$. Cette forme vaut-elle $1$ en $e_${which}$ et $0$ sur l'autre vecteur ?`],
[[-target[0], -target[1]], `Calculer la valeur de cette forme en $e_${which}$ : est-ce $1$ ? Vérifier le déterminant.`],
[[target[1], target[0]], "Les coefficients de $x$ et de $y$ ont été échangés. Calculer les valeurs de cette forme en $e_1$ et en $e_2$."],
[[P[0][0], P[0][1]], "C'est une ligne de la matrice $P$ dont les colonnes sont $e_1$ et $e_2$. Quelle matrice faut-il utiliser à la place de $P$ ?"]
];
const isDual = (r) => (r[0] * e1[0] + r[1] * e1[1]) === (which === 1 ? 1 : 0) && (r[0] * e2[0] + r[1] * e2[1]) === (which === 2 ? 1 : 0);
return this._L23_mcq('L2-DUA', 2, 'Calcul d\'une base duale',
'Déterminer les formes coordonnées dans une base de $\\mathbb{R}^2$',
`Dans $\\mathbb{R}^2$, on considère la base $\\mathcal{B} = (e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. Déterminer la forme linéaire $e_${which}^*$ de la base duale.`,
ans, bad.filter(([r]) => !isDual(r) && (r[0] !== 0 || r[1] !== 0)).map(([r, m]) => [`$e_${which}^*(x, y) = ${f(r)}$`, m]),
'$e_i^*(e_j) = \\delta_{ij}$ (1 si $i = j$, 0 sinon).',
'Les formes duales sont les lignes de $P^{-1}$, où $P$ a pour colonnes $e_1$ et $e_2$.',
`$P = ${this._L2_pm(P)}$, $\\det(P) = ${d}$, $P^{-1} = ${this._L2_pm([row1, row2])}$. La ligne ${which} donne ${ans} ; on vérifie $e_${which}^*(e_1) = ${which === 1 ? 1 : 0}$ et $e_${which}^*(e_2) = ${which === 2 ? 1 : 0}$.`,
`(${target[0]};${target[1]})`, 'Saisir le couple (a;b) des coefficients de la forme cherchée, écrite ax + by.'
);
}
if (tier === 3) {
let n, p, q, r;
do { n = this.randInt(4, 9); p = this.randInt(1, n - 1); q = this.randInt(1, n - 1); r = this.randInt(1, Math.min(p, q)); } while (p + q - r > n || r === Math.min(p, q));
const fam = this.randChoice(['sum', 'inter']);
const val = fam === 'sum' ? n - (p + q - r) : n - r;
const target = fam === 'sum' ? 'F^{\\circ} \\cap G^{\\circ}' : 'F^{\\circ} + G^{\\circ}';
return this.makeMcq('L2-DUA', 3, "Dimension d'orthogonaux dans le dual",
'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$ et les relations avec somme et intersection',
`Soit $E$ un espace vectoriel de dimension $${n}$, $F$ et $G$ deux sous-espaces avec $\\dim F = ${p}$, $\\dim G = ${q}$ et $\\dim(F \\cap G) = ${r}$. Que vaut $\\dim(${target})$ ? (On note $H^{\\circ}$ l'orthogonal de $H$ dans $E^*$.)`,
`$${val}$`,
[`$${p + q - r}$`, `$${Math.max(n - p - q, 0) === val ? n - p : Math.max(n - p - q, 0)}$`, `$${fam === 'sum' ? n - r : n - (p + q - r)}$`, `$${2 * n - p - q}$`, `$${r}$`],
'$\\dim H^{\\circ} = \\dim E - \\dim H$.',
fam === 'sum' ? '$F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ et Grassmann donne $\\dim(F + G)$.' : '$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$.',
fam === 'sum'
? `$\\dim(F + G) = ${p} + ${q} - ${r} = ${p + q - r}$, et $F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ donc sa dimension vaut $${n} - ${p + q - r} = ${val}$.`
: `$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$, de dimension $${n} - ${r} = ${val}$.`
);
}
let u, v, nrm;
do {
u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
nrm = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
} while (nrm.every((x) => x === 0) || nrm.filter((x) => x !== 0).length < 2);
const g = nrm.reduce((s, x) => this.gcd(s, x), 0);
nrm = nrm.map((x) => x / g);
const fnz = nrm.find((x) => x !== 0);
if (fnz < 0) nrm = nrm.map((x) => -x);
const F = (c) => `$\\varphi(x, y, z) = ${this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']])}$`;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const bad = [[nrm[0], -nrm[1], nrm[2]], [nrm[2], nrm[1], nrm[0]], u, v, [nrm[1], nrm[0], nrm[2]], [-nrm[0], nrm[1], nrm[2]]]
.filter((c) => c.some((x) => x !== 0) && !(dot(c, u) === 0 && dot(c, v) === 0));
return this.makeMcq('L2-DUA', 4, "Hyperplan comme noyau d'une forme linéaire",
'Déterminer une forme linéaire de noyau donné',
`Dans $\\mathbb{R}^3$, soit $H = \\mathrm{Vect}(u, v)$ avec $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Laquelle de ces formes linéaires vérifie $\\ker \\varphi = H$ ?`,
F(nrm), bad.map((c) => [F(c), c === u || c === v ? `Les coefficients de cette forme sont les coordonnées de $${c === u ? 'u' : 'v'}$, un vecteur de $H$. Il faut au contraire un vecteur orthogonal à $H$.`
: `Pour cette forme, $\\varphi(${dot(c, u) ? 'u' : 'v'}) = ${dot(c, u) || dot(c, v)}$. Or $${dot(c, u) ? 'u' : 'v'}$ appartient à $H$ : combien cela devrait-il valoir ?`]),
'Une forme non nulle $\\varphi(x, y, z) = ax + by + cz$ a pour noyau $H$ si et seulement si $\\varphi(u) = \\varphi(v) = 0$.',
'Le vecteur $(a, b, c)$ est orthogonal à $u$ et à $v$ : pense au produit vectoriel $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$.',
`$u \\wedge v = ${this._L2_tuple(nrm.map((x) => x * g * (fnz < 0 ? -1 : 1)))}$, proportionnel à $${this._L2_tuple(nrm)}$. La forme ${F(nrm)} vérifie $\\varphi(u) = 0$ et $\\varphi(v) = 0$ ; comme $\\dim \\ker \\varphi = 2 = \\dim H$, on a $\\ker \\varphi = H$.`
);
},
_L1rank(M) {
const A = M.map((r) => r.slice());
let rank = 0;
const rows = A.length; const cols = A[0].length;
for (let c = 0; c < cols && rank < rows; c++) {
let p = rank;
while (p < rows && A[p][c] === 0) p++;
if (p === rows) continue;
[A[rank], A[p]] = [A[p], A[rank]];
for (let r = 0; r < rows; r++) {
if (r !== rank && A[r][c] !== 0) {
const f = A[r][c]; const g = A[rank][c];
A[r] = A[r].map((x, j) => x * g - A[rank][j] * f);
}
}
rank++;
}
return rank;
},
_L23_mat3(lo = -2, hi = 3, dmax = 6) {
let M, d;
do {
M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(lo, hi)));
d = this._L2_det3(M);
} while (d === 0 || Math.abs(d) > dmax || M.flat().filter((x) => x === 0).length > 3);
return M;
},
_L23_lin(c, vars = ['x', 'y', 'z']) {
return this.poly(c.map((x, i) => [x, vars[i]]));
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
},
_L2DUA_fams(tier) {
return {
1: [this._L2DUA_dimOrth, this._L2DUA_kerParam],
2: [this._L2DUA_prescribed, this._L2DUA_transp],
3: [this._L2DUA_orthLine, this._L2DUA_planEq],
4: [this._L2DUA_antedual, this._L2DUA_dimEq]
}[tier];
},
_L2DUA_transp() {
const R = () => this.randInt(-3, 3);
let M;
do { M = [[R(), R()], [R(), R()]]; } while (M.some((r) => r[0] === 0 && r[1] === 0) || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
const al = this.randNonZero(-3, 3), be = this.randNonZero(-3, 3);
const a = al * M[0][0] + be * M[1][0], b = al * M[0][1] + be * M[1][1];
const r0 = this.poly([[M[0][0], 'x'], [M[0][1], 'y']]), r1 = this.poly([[M[1][0], 'x'], [M[1][1], 'y']]);
const cA = al === 1 ? '' : al === -1 ? '-' : String(al);
const cB = `${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be)}`;
return this.makeExact('L2-DUA', 2, 'Transposée : composée d\'une forme linéaire', 'Calculer une transposée',
`Soit $u$ l'endomorphisme de $\\mathbb{R}^2$ défini par $u(x, y) = (${r0}, \\ ${r1})$ et $\\varphi$ la forme linéaire $\\varphi(x, y) = ${this.poly([[al, 'x'], [be, 'y']])}$. On écrit ${'$'}{}^{t}u(\\varphi)(x, y) = ax + by$.\n**Déterminer $(a ; b)$.**`,
`(${a};${b})`,
'Par définition de la transposée, ${}^{t}u(\\varphi) = \\varphi \\circ u$ : remplace $(x, y)$ par $u(x, y)$ dans l\'expression de $\\varphi$.',
`${'$'}{}^{t}u(\\varphi)(x, y) = \\varphi(u(x, y)) = ${cA}(${r0}) ${cB}(${r1})$ ; il reste à développer.`,
`${'$'}{}^{t}u(\\varphi)(x, y) = ${cA}(${r0}) ${cB}(${r1}) = ${this.poly([[a, 'x'], [b, 'y']])}$, donc $(a ; b) = (${a} ; ${b})$. Matriciellement, le vecteur des coefficients est ${'$'}{}^{t}\\!M$ appliquée à $(${al} ; ${be})$.`,
{ instruction: 'Saisir le couple (a;b), par exemple (2;-3).' });
},
_L2DUA_planEq() {
let a, b;
do { a = this.randInt(-3, 3); b = this.randInt(-3, 3); } while (a === 0 && b === 0);
let p1, q1, p2, q2;
do { p1 = this.randInt(-2, 2); q1 = this.randInt(-2, 2); p2 = this.randInt(-2, 2); q2 = this.randInt(-2, 2); } while (p1 * q2 - p2 * q1 === 0);
const u = [p1, q1, -a * p1 - b * q1], v = [p2, q2, -a * p2 - b * q2];
const P = this.poly.bind(this);
return this.makeExact('L2-DUA', 3, 'Équation cartésienne d\'un plan vectoriel', 'Décrire un hyperplan comme noyau d\'une forme linéaire',
`Dans $\\mathbb{R}^3$, soit $\\Pi = \\operatorname{Vect}(u, v)$ avec $u = ${this._L23_tup(u)}$ et $v = ${this._L23_tup(v)}$. Il existe un unique couple $(a ; b)$ tel que $\\Pi = \\ker \\varphi$, où $\\varphi(x, y, z) = ax + by + z$.\n**Déterminer $(a ; b)$.**`,
`(${a};${b})`,
'La forme linéaire $\\varphi$ doit s\'annuler sur les deux vecteurs générateurs $u$ et $v$ du plan.',
`$\\varphi(u) = 0$ et $\\varphi(v) = 0$ donnent le système $\\begin{cases} ${P([[u[0], 'a'], [u[1], 'b']])} = ${-u[2]} \\\\ ${P([[v[0], 'a'], [v[1], 'b']])} = ${-v[2]} \\end{cases}$.`,
`Le système (de déterminant $${p1 * q2 - p2 * q1} \\neq 0$) donne $a = ${a}$ et $b = ${b}$. Alors $\\ker \\varphi$ est un plan contenant $u$ et $v$, non colinéaires : c'est $\\Pi$.`,
{ instruction: 'Saisir le couple (a;b), par exemple (2;-1).' });
},
_L2DUA_dimEq() {
const rank = (rows) => {
const M = rows.map((r) => r.slice());
let rk = 0;
for (let c = 0; c < 4 && rk < M.length; c++) {
const p = M.findIndex((r, i) => i >= rk && Math.abs(r[c]) > 1e-9);
if (p < 0) continue;
[M[rk], M[p]] = [M[p], M[rk]];
for (let i = 0; i < M.length; i++) if (i !== rk) { const f = M[i][c] / M[rk][c]; for (let j = 0; j < 4; j++) M[i][j] -= f * M[rk][j]; }
rk++;
}
return rk;
};
const r = this.randChoice([1, 2, 2, 3, 3]);
let rows;
for (;;) {
const base = [];
while (base.length < r) {
const row = [0, 0, 0, 0].map(() => this.randInt(-2, 2));
if (row.filter((x) => x !== 0).length >= 2 && rank([...base, row]) === base.length + 1) base.push(row);
}
rows = base.slice();
while (rows.length < 3) {
const lam = base.map(() => this.randChoice([-2, -1, 0, 1, 1, 2]));
const row = [0, 1, 2, 3].map((j) => base.reduce((s, b, i) => s + lam[i] * b[j], 0));
if (row.some((x) => x !== 0) && row.every((x) => Math.abs(x) <= 6)) rows.push(row);
}
if (rank(rows) === r) break;
}
for (let i = rows.length - 1; i > 0; i--) { const j = this.randInt(0, i); [rows[i], rows[j]] = [rows[j], rows[i]]; }
const V = ['x', 'y', 'z', 't'];
const eq = (row) => `${this.poly(row.map((c, j) => [c, V[j]]))} = 0`;
return this.makeExact('L2-DUA', 4, 'Dimension d\'un sous-espace défini par des équations', 'Relier dimension et rang d\'une famille de formes linéaires',
`Dans $\\mathbb{R}^4$, on considère le sous-espace $F$ défini par le système $\\begin{cases} ${rows.map(eq).join(' \\\\ ')} \\end{cases}$\n**Quelle est la dimension de $F$ ?**`,
String(4 - r),
'$F$ est l\'intersection des noyaux de trois formes linéaires sur $\\mathbb{R}^4$ : sa dimension vaut $4 - r$, où $r$ est le rang de ces formes.',
`La matrice des coefficients est $${this._L2_pm(rows)}$ : détermine son rang par la méthode du pivot.`,
`La matrice des coefficients est de rang $${r}$${r < 3 ? ` (${r === 1 ? 'les trois lignes sont proportionnelles' : 'une ligne est combinaison linéaire des deux autres'})` : ''}. Donc $\\dim F = 4 - ${r} = ${4 - r}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_L2DUA_dimOrth() {
const r = this.randInt(1, 3), nb = r === 3 || this.randInt(0, 2) ? 3 : 2, ans = 4 - r;
const coef = () => this.randChoice([-2, -1, 2, 3]);
let F; let k;
do {
const u = [0, 0, 0, 0].map(() => this.randInt(-3, 3)), v = [0, 0, 0, 0].map(() => this.randInt(-3, 3));
k = [coef(), coef()];
if (r === 1) F = [u, u.map((x) => k[0] * x), u.map((x) => k[1] * x)].slice(0, nb);
else if (r === 2) F = [u, v, u.map((x, i) => k[0] * x + k[1] * v[i])].slice(0, nb);
else F = this.shuffleArray([[this.randNonZero(-3, 3), ...v.slice(1)], [0, this.randNonZero(-3, 3), ...u.slice(2)], [0, 0, this.randNonZero(-3, 3), v[0]]]);
} while (this._L1rank(F) !== r || new Set(F.map(String)).size < nb || F.some((w) => w.some((x) => Math.abs(x) > 12)));
const nom = ['u', 'v', 'w'].slice(0, nb), R = (x, y) => this.poly([[x, 'u'], [y, 'v']]);
const pourquoi = r === 3 ? '$u$, $v$ et $w$, rangés selon le nombre de zéros au début, forment un système échelonné : la famille est libre'
: r === 2 ? `$u$ et $v$ ne sont pas colinéaires${nb === 3 ? ` et $w = ${R(k[0], k[1])}$` : ''}` : `$v = ${R(k[0], 0)}$${nb === 3 ? ` et $w = ${R(k[1], 0)}$` : ''}`;
return Object.assign(this.makeMcq('L2-DUA', 1, "Dimension de l'orthogonal d'un sous-espace",
'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$',
`Dans $E = \\mathbb{R}^4$, soit $F = \\mathrm{Vect}(${nom.join(', ')})$ avec ${nom.map((x, i) => `${i ? (i === nb - 1 ? ' et ' : ', ') : ''}$${x} = ${this._L2_tuple(F[i])}$`).join('')}. Quelle est la dimension de l'orthogonal $F^{\\circ} = \\{\\varphi \\in E^* : \\varphi_{|F} = 0\\}$ ?`,
`$\\dim F^{\\circ} = ${ans}$`,
[1, 2, 3, 4].filter((x) => x !== ans).map((x) => `$\\dim F^{\\circ} = ${x}$`),
'$\\dim F^{\\circ} = \\dim E - \\dim F$.',
`Commence par déterminer $\\dim F$ : les vecteurs ${nb === 2 ? '$u$ et $v$ sont-ils colinéaires' : '$u$, $v$ et $w$ forment-ils une famille libre'} ?`,
`${pourquoi}, donc $\\dim F = ${r}$ et $\\dim F^{\\circ} = 4 - ${r} = ${ans}$.`
), {
fautes: r === ans ? [] : [{ a: `$\\dim F^{\\circ} = ${r}$`, m: 'C\'est la dimension de $F$, et non celle de $F^{\\circ}$. Quelle égalité relie ces deux dimensions à celle de $E$ ?' }]
});
},
_L2DUA_kerParam() {
let c, p, r, m;
do {
c = [this.randInt(-4, 4), this.randNonZero(-3, 3), this.randInt(-4, 4)];
p = this.randInt(-3, 3); r = this.randInt(-3, 3);
m = -(c[0] * p + c[2] * r) / c[1];
} while (!Number.isInteger(m) || (c[0] === 0 && c[2] === 0) || (p === 0 && r === 0));
const phi = this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]);
return this.makeMcq('L2-DUA', 1, "Vecteur du noyau d'une forme linéaire",
'Écrire $\\ker \\varphi$ comme un hyperplan d\'équation $\\varphi = 0$',
`Soit $\\varphi \\in (\\mathbb{R}^3)^*$ définie par $\\varphi(x, y, z) = ${phi}$. Pour quelle valeur de $m$ le vecteur $u = (${p}, m, ${r})$ appartient-il à $\\ker \\varphi$ ?`,
`$m = ${m}$`,
[[-m, 'Erreur de signe : en isolant $m$ dans $\\varphi(u) = 0$, les termes en $x$ et en $z$ changent de membre, donc de signe.'], [m + 1, 'Avec cette valeur, $\\varphi(u)$ est égal au coefficient de $y$ dans $\\varphi$, et non à $0$.'], [this.frac(c[0] * p + c[2] * r, 1), 'C\'est la contribution des termes en $x$ et en $z$ : il reste à résoudre $\\varphi(u) = 0$ avec le terme en $m$.'], [c[1], 'C\'est le coefficient de $y$ dans $\\varphi$, pas la valeur de $y$ qui annule $\\varphi(u)$.'], [m - 1, 'Avec cette valeur, $\\varphi(u)$ est l\'opposé du coefficient de $y$ dans $\\varphi$, et non $0$.']].map(([x, t]) => [`$m = ${x}$`, t]),
'$u \\in \\ker \\varphi \\iff \\varphi(u) = 0$.',
`Remplace $x = ${p}$ et $z = ${r}$ dans $\\varphi(x, y, z) = 0$, puis isole $y = m$.`,
`$\\varphi(u) = ${c[0] * p + c[2] * r} ${c[1] > 0 ? '+' : '-'} ${Math.abs(c[1]) === 1 ? '' : Math.abs(c[1])}m = 0$, donc $m = ${m}$.`
);
},
_L2DUA_prescribed() {
const P = this._L2_unimod(3);
const e1 = [P[0][0], P[1][0]], e2 = [P[0][1], P[1][1]];
let al, be;
do { al = this.randInt(-5, 5); be = this.randInt(-5, 5); } while (al === 0 && be === 0);
const d = this._L2_det2(P);
const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
const p = al * Pi[0][0] + be * Pi[1][0], q = al * Pi[0][1] + be * Pi[1][1];
const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-DUA', 2, 'Forme linéaire prescrite sur une base',
'Déterminer une forme linéaire par ses valeurs sur une base',
`Dans $\\mathbb{R}^2$, soit la base $(e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. On cherche la forme linéaire $\\varphi(x, y) = px + qy$ telle que $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$. Donner $(p ; q)$.`,
T(p, q), [[T(q, p), 'Les deux coefficients sont échangés : $p$ multiplie la première coordonnée et $q$ la seconde.'], [T(al, be), 'Ce sont les valeurs de $\\varphi(e_1)$ et de $\\varphi(e_2)$. Elles ne donneraient $p$ et $q$ que si $(e_1, e_2)$ était la base canonique.'], [T(-p, -q), 'Avec ces coefficients, $\\varphi(e_1)$ et $\\varphi(e_2)$ sont les opposés des valeurs demandées.'], [T(p, -q), 'Erreur de signe sur $q$ : remplacer $p$ et $q$ dans les deux conditions, sur $e_1$ et sur $e_2$, pour le voir.'], [T(p + 1, q), 'Ces coefficients ne redonnent pas les deux valeurs demandées : calculer $\\varphi(e_1)$ et $\\varphi(e_2)$ pour le voir.']],
'Écris les deux conditions $\\varphi(e_1)$ et $\\varphi(e_2)$ : c\'est un système linéaire d\'inconnues $p$ et $q$.',
`Le système est $${this._L23_lin([e1[0], e1[1]], ['p', 'q'])} = ${al}$, $${this._L23_lin([e2[0], e2[1]], ['p', 'q'])} = ${be}$.`,
`On résout : $p = ${p}$, $q = ${q}$, donc $\\varphi = ${this.poly([[p, '\\varepsilon_1^*'], [q, '\\varepsilon_2^*']])}$, où $(\\varepsilon_1^*, \\varepsilon_2^*)$ est la base duale de la base canonique $(\\varepsilon_1, \\varepsilon_2)$ de $\\mathbb{R}^2$, soit $\\varphi(x, y) = ${this.poly([[p, 'x'], [q, 'y']])}$. Vérification : $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$.`,
`(${p};${q})`, 'Saisir (p;q).'
);
},
_L2DUA_orthLine() {
let u, a, b, c;
do {
u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randChoice([-1, 1])];
a = this.randInt(-4, 4); b = this.randInt(-4, 4);
c = -(a * u[0] + b * u[1]) / u[2];
} while ((a === 0 && b === 0) || (u[0] === 0 && u[1] === 0) || c === 0);
const phi = this.poly([[a, 'e_1^*'], [b, 'e_2^*'], [1, 'c \\, e_3^*']]);
return this.makeMcq('L2-DUA', 3, "Forme linéaire de l'orthogonal d'une droite",
'Représenter un sous-espace par des équations duales',
`Dans $\\mathbb{R}^3$, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Pour quelle valeur de $c$ la forme $\\varphi = ${phi}$ appartient-elle à l'orthogonal $D^{\\circ}$ ?`,
`$c = ${c}$`,
[[-c, 'Erreur de signe : isoler $c$ dans $\\varphi(u) = 0$, en tenant compte du signe de la troisième coordonnée de $u$.'], [-(a * u[1] + b * u[0]) / u[2], 'Les coordonnées de $u$ sont croisées : $e_1^*(u)$ est la première coordonnée de $u$ et $e_2^*(u)$ la deuxième.'], [c + 1, 'Avec cette valeur, $\\varphi(u)$ vaut $1$ ou $-1$, et non $0$ : remplacer dans $\\varphi(u)$ pour le voir.'], [a + b, 'C\'est la somme des deux premiers coefficients de $\\varphi$ : les coordonnées de $u$ n\'interviennent pas.']].map(([x, m]) => [`$c = ${x + 0}$`, m]),
'$\\varphi \\in D^{\\circ} \\iff \\varphi(u) = 0$.',
'$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
`$\\varphi(u) = ${[[a, u[0]], [b, u[1]]].filter(([x, y]) => x !== 0 && y !== 0).map(([x, y]) => `${this.paren(x)} \\times ${this.paren(y)} + `).join('')}c \\times ${this.paren(u[2])} = ${this.poly([[a * u[0] + b * u[1], ''], [u[2], 'c']])}$, nul pour $c = ${c}$. ($D^{\\circ}$ est un plan de $(\\mathbb{R}^3)^*$ : $\\dim D^{\\circ} = 3 - 1 = 2$.)`
);
},
_L2DUA_antedual() {
let M, d;
do { M = [[this.randInt(-3, 3), this.randInt(-3, 3)], [this.randInt(-3, 3), this.randInt(-3, 3)]]; d = this._L2_det2(M); } while (Math.abs(d) !== 1 || M.flat().filter((x) => x === 0).length > 1);
const which = this.randChoice([1, 2]);
const Mi = [[M[1][1] * d, -M[0][1] * d], [-M[1][0] * d, M[0][0] * d]];
const e = [Mi[0][which - 1], Mi[1][which - 1]];
const other = [Mi[0][2 - which], Mi[1][2 - which]];
const T = (v) => `$e_${which} = ${this._L23_tup(v)}$`;
const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
return this._L23_mcq('L2-DUA', 4, 'Base antéduale',
'Déterminer la base dont une base de formes donnée est la duale',
`Dans $\\mathbb{R}^2$, on considère les formes $\\varphi_1(x, y) = ${f(M[0])}$ et $\\varphi_2(x, y) = ${f(M[1])}$, qui forment une base de $(\\mathbb{R}^2)^*$. Déterminer le vecteur $e_${which}$ de la base antéduale $(e_1, e_2)$, c'est-à-dire tel que $\\varphi_i(e_j) = \\delta_{ij}$.`,
T(e), [T(other), T([M[which - 1][0], M[which - 1][1]]), T(e.map((x) => -x)), T([e[1], e[0]])].filter((x) => x !== T(e)),
`$e_${which}$ vérifie $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
'Les vecteurs de la base antéduale sont les colonnes de l\'inverse de la matrice dont les lignes sont les coefficients des formes.',
`$M = ${this._L2_pm(M)}$, $\\det(M) = ${d}$, $M^{-1} = ${this._L2_pm(Mi)}$. La colonne ${which} donne $e_${which} = ${this._L2_tuple(e)}$ ; vérification : $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
`(${e.join(';')})`, `Saisir les coordonnées de e${which} : (x;y).`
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
const sum = (l) => l.reduce((x, y) => x + y, 0);
const plain = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
const vec = (l) => `(${l.join(' ; ')})`;
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction || /\bprès/.test(statement)) q.exactInstruction = instruction || 'Saisir un nombre entier.';
}
return U.applyExactPolicy(q, t);
}
function rank(rows) {
const M = rows.map((l) => l.slice());
let rk = 0;
for (let c = 0; c < M[0].length && rk < M.length; c++) {
const p = M.findIndex((l, i) => i >= rk && l[c] !== 0);
if (p < 0) continue;
[M[rk], M[p]] = [M[p], M[rk]];
for (let i = rk + 1; i < M.length; i++) {
const f = M[i][c];
if (f) M[i] = M[i].map((x, j) => x * M[rk][c] - f * M[rk][j]);
}
rk++;
}
return rk;
}
const DEDICATED = {
'agreg-01'(t, id) {
const fam = {
regles() {
const n = R(2, 5), a = pick([2, 3, -2, -3, 4, 5]), b = pick([2, -2, 3, 5, -5]), l = pick([2, -2, 3, -1]);
const s = r`Soit $A$ et $B$ dans $\mathcal{M}_{${n}}(\mathbb{R})$ telles que $\det A = ${a}$ et $\det B = ${b}$. `;
const ln = Math.pow(l, n);
const homog = r`Le facteur $${l}$ multiplie chacune des $${n}$ colonnes : combien de fois sort-il du déterminant ?`, signe = r`Reprenez les signes, en particulier celui des puissances de nombres négatifs.`;
const v = pick([
{ e: r`\det(${l === -1 ? '-' : l}AB^{-1})`, num: ln * a, den: b,
d: [[l * a, b, homog], [ln * a * b, 1, r`Vous avez multiplié par $\det B$ : que vaut $\det(B^{-1})$ ?`], [a, b, r`Vous avez oublié le facteur $${l}$ placé devant la matrice.`], [-ln * a, b, signe]], why: r`$\det(${l === -1 ? '-' : l}AB^{-1}) = ${U.paren(l)}^{${n}} \det(A) \det(B)^{-1}$` },
{ e: r`\det(${l === -1 ? '-' : l}A^{\mathsf T}A)`, num: ln * a * a, den: 1,
d: [[l * a * a, 1, homog], [ln * a, 1, r`Il y a deux facteurs, $A^{\mathsf T}$ et $A$ : que vaut le déterminant de chacun ?`], [ln, 1, r`Vous avez traité $A^{\mathsf T}$ comme l'inverse de $A$ : c'est le cas seulement si $A$ est orthogonale.`], [a * a, 1, r`Vous avez oublié le facteur $${l}$ placé devant la matrice.`], [-ln * a * a, 1, signe]], why: r`$\det(A^{\mathsf T}) = \det(A)$, donc $\det(${l === -1 ? '-' : l}A^{\mathsf T}A) = ${U.paren(l)}^{${n}} \det(A)^2$` },
{ e: r`\det(\operatorname{com}(A))`, num: Math.pow(a, n - 1), den: 1,
d: [[Math.pow(a, n), 1, r`C'est le déterminant de $\det(A)I_{${n}} = A\operatorname{com}(A)^{\mathsf T}$, produit de deux matrices : que vaut celui du second facteur ?`], [a, 1, r`La comatrice n'a pas toujours le même déterminant que $A$ : partez de $A\operatorname{com}(A)^{\mathsf T} = \det(A)I_{${n}}$.`], [1, a, r`C'est le déterminant de $A^{-1}$. Or $\operatorname{com}(A)^{\mathsf T} = \det(A)A^{-1}$.`], [-Math.pow(a, n - 1), 1, signe]], why: r`$A\operatorname{com}(A)^{\mathsf T} = \det(A) I_{${n}}$, donc $\det(A)\det(\operatorname{com}(A)) = \det(A)^{${n}}$ et $\det(\operatorname{com}(A)) = \det(A)^{${n - 1}}$` },
{ e: r`\det(B^{-1}A^2B^2)`, num: a * a * b, den: 1,
d: [[a * a * b * b * b, 1, r`Vous avez compté $\det(B^{-1})$ comme $\det B$ : quel est le lien entre ces deux nombres ?`], [a * a, 1, r`Vous avez fait disparaître $B$ : les facteurs $B^{-1}$ et $B^2$ se compensent-ils entièrement ?`], [a * b, 1, r`Vous avez compté $A$ une seule fois : que vaut $\det(A^2)$ ?`], [-a * a * b, 1, signe]], why: r`$\det(B^{-1}A^2B^2) = \det(B)^{-1}\det(A)^2\det(B)^2 = \det(A)^2\det(B)$` }
]);
return ask(id, t, 'Règles de calcul sur les déterminants', 'Appliquer les propriétés du déterminant',
s + r`Calculez $${v.e}$.`,
`$${U.frac(v.num, v.den)}$`, v.d.map(([x, y, m]) => [`$${U.frac(x, y)}$`, m]),
r`Le déterminant est multiplicatif, mais il n'est pas linéaire.`,
r`Pour $M \in \mathcal{M}_{${n}}(\mathbb{R})$, $\det(\lambda M) = \lambda^{${n}}\det M$.`,
r`${v.why}. Avec $\det A = ${a}$ et $\det B = ${b}$, on trouve $${U.frac(v.num, v.den)}$.`, plain(v.num, v.den));
},
coordDuale() {
let P, d;
const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
do {
P = [0, 1, 2].map(() => [R(-1, 2), R(-1, 2), R(-1, 2)]);
d = det3(P);
} while (Math.abs(d) < 1 || Math.abs(d) > 3 || sum(P.flat().map((x) => (x ? 1 : 0))) < 5);
const c = [R(-4, 4), R(-4, 4), R(-4, 4)], k = R(0, 2);
const v = [0, 1, 2].map((j) => c[0] * P[0][j] + c[1] * P[1][j] + c[2] * P[2][j]);
return ask(id, t, 'Forme coordonnée d\'une base', 'Déterminer une base duale',
r`Dans $\mathbb{R}^3$, on considère la base $e_1 = ${vec(P[0])}$, $e_2 = ${vec(P[1])}$, $e_3 = ${vec(P[2])}$ et sa base duale $(e_1^*, e_2^*, e_3^*)$. Calculez $e_${k + 1}^*(v)$ pour $v = ${vec(v)}$.`,
`$${c[k]}$`, [`$${c[(k + 1) % 3]}$`, `$${c[(k + 2) % 3]}$`, `$${v[k]}$`, `$${-c[k]}$`, `$${sum(v.map((x, j) => x * P[k][j]))}$`],
r`$e_${k + 1}^*(v)$ n'est pas un produit scalaire avec $e_${k + 1}$ : c'est une coordonnée de $v$.`,
r`Résolvez $v = ae_1 + be_2 + ce_3$ : la valeur cherchée est ${['$a$', '$b$', '$c$'][k]}.`,
r`On résout $v = ae_1 + be_2 + ce_3$, système de déterminant $${d}$ (non nul). On trouve $(a, b, c) = ${vec(c)}$, ce que l'on vérifie en recalculant $v$. Donc $e_${k + 1}^*(v) = ${c[k]}$.`, c[k]);
},
perturbation() {
const f = [NZ(-3, 3), NZ(-3, 3), R(-3, 3)], a = [R(-3, 3), NZ(-3, 3), NZ(-3, 3)];
const fa = sum(f.map((x, i) => x * a[i]));
const F = U.poly([[f[0], 'x'], [f[1], 'y'], [f[2], 'z']]);
const nat = fa === 0 ? 'C\'est une transvection.' : fa === -1 ? 'L\'application n\'est pas inversible.' : r`C'est une dilatation de rapport $${1 + fa}$.`;
return ask(id, t, 'Déterminant d\'une perturbation de rang 1', 'Distinguer transvections et dilatations',
r`Dans $\mathbb{R}^3$, soit $f$ la forme linéaire $(x, y, z) \mapsto ${F}$ et $a = ${vec(a)}$. Calculez le déterminant de l'endomorphisme $u : v \mapsto v + f(v)a$.`,
`$${1 + fa}$`, [`$${fa}$`, `$${1 - fa}$`, '$1$', `$${2 + fa}$`],
r`$u$ fixe tous les vecteurs du plan $\ker f$ : choisissez une base adaptée.`,
r`Dans une base dont les deux premiers vecteurs sont dans $\ker f$, la matrice de $u$ est triangulaire. Que vaut son dernier coefficient diagonal ?`,
r`Soit $e$ tel que $f(e) = 1$ et $(e_1, e_2)$ une base de $\ker f$. Alors $u(e) = e + a$ et $a - f(a)e \in \ker f$ : dans la base $(e_1, e_2, e)$, la matrice de $u$ est triangulaire, de coefficients diagonaux $1, 1, 1 + f(a)$. Ici $f(a) = ${f.map((x, i) => `${i ? U.paren(x) : x} \\times ${U.paren(a[i])}`).join(' + ')} = ${fa}$, donc $\det u = ${1 + fa}$. ${nat}`, 1 + fa);
},
deuxCoefficients() {
const n = R(3, 6), b = NZ(-3, 3);
let a = R(-4, 5);
while (a === b) a = R(-4, 5);
const v = Math.pow(a - b, n - 1) * (a + (n - 1) * b);
return ask(id, t, 'Déterminant d\'une matrice à deux coefficients', 'Calculer un déterminant par opérations élémentaires',
r`Soit $A \in \mathcal{M}_{${n}}(\mathbb{R})$ la matrice dont tous les coefficients diagonaux valent $${a}$ et tous les autres $${b}$. Calculez $\det A$.`,
`$${v}$`, [`$${Math.pow(a - b, n)}$`, `$${Math.pow(a - b, n - 1) * (a + n * b)}$`, `$${-v}$`, `$${Math.pow(a, n) - Math.pow(b, n)}$`],
r`Ajoutez toutes les colonnes à la première : que remarquez-vous ?`,
r`Après $C_1 \leftarrow C_1 + \dots + C_{${n}}$, la première colonne est constante ; retranchez ensuite la première ligne aux autres.`,
r`Après $C_1 \leftarrow C_1 + \dots + C_{${n}}$, la première colonne a tous ses coefficients égaux à $${a} ${U.formatSign((n - 1) * b)} = ${a + (n - 1) * b}$. Les opérations $L_i \leftarrow L_i - L_1$ donnent une matrice triangulaire, dont les autres coefficients diagonaux valent $${a} ${U.formatSign(-b)} = ${a - b}$. Donc $\det A = ${U.paren(a + (n - 1) * b)} \times ${U.paren(a - b)}^{${n - 1}} = ${v}$.`, v);
},
noyaux() {
const n = R(4, 6), p = R(3, 4);
const form = () => { let f; do f = Array.from({ length: n }, () => pick([-2, -1, 0, 0, 1, 1, 2])); while (f.filter((x) => x).length < 2); return f; };
const fs = [form(), form()];
while (fs.length < p) {
if (Math.random() < 0.6) {
const a = pick([1, -1, 2]), b = pick([1, -1, 1, -2]);
const g = fs[0].map((x, i) => a * x + b * fs[1][i]);
if (g.some((x) => x)) fs.push(g);
} else fs.push(form());
}
const rk = rank(fs);
const list = fs.map((f, i) => r`$\varphi_${i + 1} = ${U.poly(f.map((c, j) => [c, `x_${j + 1}`]))}$`).join(', ');
return ask(id, t, 'Dimension d\'une intersection de noyaux', 'Utiliser l\'orthogonalité',
r`Sur $\mathbb{R}^{${n}}$, on considère les formes linéaires ${list}. Quelle est la dimension de l'intersection de leurs noyaux ?`,
`$${n - rk}$`, [`$${n - p}$`, `$${rk}$`, `$${n - rk + 1}$`, `$${n - 1}$`, `$${n - rk - 1}$`],
r`Le nombre de formes ne suffit pas : il faut leur rang.`,
r`Échelonnez la matrice dont les lignes sont les coefficients des ${p} formes.`,
r`La matrice des coefficients (une ligne par forme) est de rang $${rk}$${rk < p ? r` : les formes sont liées` : ''}. La dimension de l'intersection des noyaux est $${n} - ${rk} = ${n - rk}$.`, n - rk);
},
tridiagonal() {
const n = R(4, 6), a = R(1, 4), b = pick([-2, -1, 1, 2]), c = pick([-2, -1, 1, 2, 3]);
const D = [1, a];
for (let k = 2; k <= n; k++) D.push(a * D[k - 1] - b * c * D[k - 2]);
const rec = U.poly([[a, 'D_{k-1}'], [-b * c, 'D_{k-2}']]);
return ask(id, t, 'Déterminant tridiagonal', 'Calculer un déterminant par récurrence',
r`Soit $D_n$ le déterminant de la matrice de taille $n$ dont les coefficients diagonaux valent $${a}$, ceux juste au-dessus de la diagonale $${b}$, ceux juste au-dessous $${c}$, et tous les autres $0$. Calculez $D_{${n}}$.`,
`$${D[n]}$`, [`$${Math.pow(a, n)}$`, `$${D[n - 1]}$`, `$${-D[n]}$`, `$${a * D[n - 1] + b * c * D[n - 2]}$`],
r`Développez selon la dernière ligne : quelle relation lie $D_k$, $D_{k-1}$ et $D_{k-2}$ ?`,
r`La relation est $D_k = ${rec}$, avec $D_1 = ${a}$ et $D_2 = ${D[2]}$.`,
r`En développant selon la dernière ligne, puis selon la dernière colonne du second mineur, $D_k = ${rec}$. À partir de $D_1 = ${a}$ et $D_2 = ${D[2]}$, on obtient $${D.slice(3).map((x, i) => `D_{${i + 3}} = ${x}`).join('$, $')}$.`, D[n]);
},
quadrature() {
const x = U.pickDistinct([-2, -1, 0, 1, 2, 3], 3).sort((u, v) => u - v);
const [A, B] = pick([[0, 1], [-1, 1], [0, 2], [-1, 2], [1, 2]]);
const i = R(0, 2), [p, q] = x.filter((_, j) => j !== i);
const num = 2 * (B ** 3 - A ** 3) - 3 * (p + q) * (B * B - A * A) + 6 * p * q * (B - A);
const den = 6 * (x[i] - p) * (x[i] - q);
const lag = `\\frac{${[p, q].map((v) => (v === 0 ? 'X' : `(X ${U.formatSign(-v)})`)).join('')}}{${(x[i] - p) * (x[i] - q)}}`;
const wrong = (k) => `$${U.frac(num + k * den / Math.abs(den), den)}$`;
return ask(id, t, 'Coefficient d\'une formule de quadrature', 'Exploiter une base du dual',
r`Il existe des réels uniques $\alpha, \beta, \gamma$ tels que, pour tout $P \in \mathbb{R}_2[X]$, $\displaystyle\int_{${A}}^{${B}} P(t)\,\mathrm{d}t = \alpha P(${x[0]}) + \beta P(${x[1]}) + \gamma P(${x[2]})$. Calculez $${['\\alpha', '\\beta', '\\gamma'][i]}$.`,
`$${U.frac(num, den)}$`, [wrong(6), wrong(-6), `$${U.frac(-num, den)}$`, `$${U.frac(B - A, 3)}$`, wrong(12)],
r`Les trois évaluations forment une base du dual de $\mathbb{R}_2[X]$. Quelle est sa base antéduale ?`,
r`Appliquez la formule au polynôme de degré $2$ qui vaut $1$ en $${x[i]}$ et s'annule en $${p}$ et en $${q}$.`,
r`Le polynôme $L = ${lag}$ vaut $1$ en $${x[i]}$ et s'annule en $${p}$ et $${q}$. En appliquant la formule à $L$, le coefficient cherché est $\displaystyle\int_{${A}}^{${B}} L(t)\,\mathrm{d}t = ${U.frac(num, den)}$.`, plain(num, den));
},
corpsFini() {
const [m, n, q] = pick([[2, 2, 2], [2, 2, 3], [2, 2, 5], [2, 2, 7], [2, 3, 2], [2, 3, 3], [2, 3, 5], [3, 2, 3], [3, 2, 2], [3, 3, 2], [3, 3, 3], [2, 4, 2], [2, 4, 3], [4, 2, 2], [3, 4, 2]]);
const cnt = (k) => {
let N = 1, Dn = 1;
for (let i = 0; i < k; i++) { N *= (q ** m - q ** i) * (q ** n - q ** i); Dn *= q ** k - q ** i; }
return N / Dn;
};
if (m === n && q > 2 && Math.random() < 0.4) {
const g = cnt(n), s = g / (q - 1);
return ask(id, t, 'Dénombrer des matrices sur un corps fini', 'Dénombrer en algèbre linéaire',
r`Combien y a-t-il de matrices de déterminant $1$ dans $\mathcal{M}_{${n}}(\mathbb{F}_{${q}})$ ?`,
`$${s}$`, [`$${g}$`, `$${q ** (n * n - 1)}$`, `$${s + q}$`, `$${s * q}$`],
r`Comptez d'abord les matrices inversibles, colonne par colonne.`,
r`Le déterminant est un morphisme surjectif de $GL_{${n}}(\mathbb{F}_{${q}})$ sur $\mathbb{F}_{${q}}^*$, qui a $${q - 1}$ éléments.`,
r`$|GL_{${n}}(\mathbb{F}_{${q}})| = ${Array.from({ length: n }, (_, i) => `(${q ** n} - ${q ** i})`).join('')} = ${g}$. $SL_{${n}}(\mathbb{F}_{${q}})$ est le noyau du déterminant, surjectif sur $\mathbb{F}_{${q}}^*$ : son ordre est $\frac{${g}}{${q - 1}} = ${s}$.`, s);
}
const k = R(1, Math.min(m, n)), v = cnt(k);
return ask(id, t, 'Dénombrer des matrices sur un corps fini', 'Dénombrer en algèbre linéaire',
r`Combien y a-t-il de matrices de rang $${k}$ dans $\mathcal{M}_{${m},${n}}(\mathbb{F}_{${q}})$ ?`,
`$${v}$`, [`$${v * (q === 2 ? 2 : q - 1)}$`, `$${q ** (m * n) - v}$`, `$${v + q}$`, `$${q ** (m * n) - 1}$`],
r`Une matrice de rang $${k}$ est déterminée par son image, sous-espace de dimension $${k}$ de $\mathbb{F}_{${q}}^{${m}}$, et par une application surjective sur cette image.`,
k === 1 ? r`Une matrice de rang $1$ s'écrit $XY^{\mathsf T}$ avec deux colonnes non nulles : quels couples $(X, Y)$ donnent la même matrice ?`
: r`Le nombre de familles libres de $${k}$ vecteurs dans $\mathbb{F}_q^N$ est $${Array.from({ length: k }, (_, i) => `(q^N - ${['1', 'q', 'q^2'][i]})`).join('')}$.`,
k === 1 ? r`Une matrice de rang $1$ s'écrit $XY^{\mathsf T}$ avec $X$ et $Y$ non nuls, et les couples qui donnent la même matrice sont les $(\lambda X, \lambda^{-1}Y)$, $\lambda \in \mathbb{F}_{${q}}^*$. Il y a donc $\frac{(${q}^{${m}} - 1)(${q}^{${n}} - 1)}{${q} - 1} = ${v}$ matrices de rang $1$.` : r`Notons $\ell(N)$ le nombre de familles libres de $${k}$ vecteurs de $\mathbb{F}_{${q}}^N$. Il y a $\frac{\ell(${m})}{\ell(${k})}$ sous-espaces de dimension $${k}$ dans $\mathbb{F}_{${q}}^{${m}}$, et $\ell(${n})$ applications linéaires surjectives de $\mathbb{F}_{${q}}^{${n}}$ sur un espace de dimension $${k}$ (matrices $${k} \times ${n}$ de rang $${k}$). Le nombre cherché est $\frac{\ell(${m})\,\ell(${n})}{\ell(${k})} = ${v}$.`, v);
},
equationsMatricielles() {
const n = R(4, 7), a = R(1, n - 1), b = R(1, n - 1);
const both = Math.random() < 0.5;
const v = both ? (n - a) * (n - b) : n * n - a * b;
return ask(id, t, 'Dimension d\'un espace de matrices défini par des équations', 'Utiliser le rang d\'une matrice',
r`Soit $A, B \in \mathcal{M}_{${n}}(\mathbb{R})$ telles que $\operatorname{rg} A = ${a}$ et $\operatorname{rg} B = ${b}$. Quelle est la dimension de l'espace des matrices $M \in \mathcal{M}_{${n}}(\mathbb{R})$ telles que ${both ? '$AM = 0$ et $MB = 0$' : '$AMB = 0$'} ?`,
`$${v}$`, [`$${both ? n * n - a * b : (n - a) * (n - b)}$`, `$${a * b}$`, `$${n * n - a - b}$`, `$${v + 1}$`, `$${n * (n - a)}$`],
both ? r`Traduisez les deux conditions en termes d'image et de noyau de $M$.` : r`Remplacez $A$ et $B$ par des matrices équivalentes simples.`,
both ? r`$\operatorname{Im} M \subset \ker A$ et $\operatorname{Im} B \subset \ker M$ : $M$ induit une application de $\mathbb{R}^{${n}}/\operatorname{Im} B$ dans $\ker A$.` : r`Avec $A = PJ_{${a}}Q$ et $B = P'J_{${b}}Q'$, la condition porte sur un bloc de la matrice $QMP'$.`,
both ? r`Les conditions équivalent à $\operatorname{Im} M \subset \ker A$ et $\operatorname{Im} B \subset \ker M$. L'espace cherché est isomorphe à $\mathcal{L}(\mathbb{R}^{${n}}/\operatorname{Im} B, \ker A)$, de dimension $(${n} - ${b})(${n} - ${a}) = ${v}$.`
: r`On écrit $A = PJ_{${a}}Q$ et $B = P'J_{${b}}Q'$. La condition équivaut à $J_{${a}}NJ_{${b}} = 0$ avec $N = QMP'$ : le bloc $${a} \times ${b}$ en haut à gauche de $N$ est nul. La dimension est $${n}^2 - ${a} \times ${b} = ${v}$.`, v);
},
parametre() {
const f = [NZ(-4, 4), NZ(-4, 4), NZ(-4, 4)], p = NZ(-4, 4), q = R(-4, 4);
const num = -(f[0] * p + f[1] * q), den = f[2];
const F = U.poly([[f[0], 'x'], [f[1], 'y'], [f[2], 'z']]);
return ask(id, t, 'Paramètre d\'une transvection', 'Distinguer transvections et dilatations',
r`Dans $\mathbb{R}^3$, soit $f : (x, y, z) \mapsto ${F}$ et $a = (${p} ; ${q} ; m)$. Pour quelle valeur du réel $m$ l'endomorphisme $v \mapsto v + f(v)a$ est-il une transvection ?`,
`$${U.frac(num, den)}$`, [`$${U.frac(-num, den)}$`, `$${U.frac(num - 1, den)}$`, `$${U.frac(num + 1, den)}$`, `$${U.frac(num + 2, den)}$`],
r`Une transvection et une dilatation fixent toutes deux un hyperplan : comment les distinguer ?`,
r`Le déterminant de $v \mapsto v + f(v)a$ vaut $1 + f(a)$.`,
r`L'endomorphisme fixe $\ker f$ et son déterminant est $1 + f(a)$. Comme $f \neq 0$ et $a \neq 0$, c'est une transvection si et seulement si $f(a) = 0$, c'est-à-dire $${U.poly([[f[0] * p + f[1] * q, ''], [f[2], 'm']])} = 0$, soit $m = ${U.frac(num, den)}$.`, plain(num, den));
}
};
const byTier = {
1: ['regles', 'coordDuale', 'perturbation'],
2: ['noyaux', 'coordDuale', 'deuxCoefficients', 'tridiagonal'],
3: ['quadrature', 'corpsFini', 'equationsMatricielles', 'tridiagonal'],
4: ['corpsFini', 'equationsMatricielles', 'quadrature', 'parametre']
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
'agreg-01': ['L2-DET', 'L2-DUA']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-01"] = "a050aa";
