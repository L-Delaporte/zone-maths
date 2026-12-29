// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_SYM(tier) {
const more = this._L23_more('L2SYM', tier);
if (more) return more;
if (tier === 1) {
const trip = this.randChoice([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
let [p, q] = Math.random() < 0.5 ? [trip[0], trip[1]] : [trip[1], trip[0]];
const r = trip[2];
if (Math.random() < 0.5) p = -p;
if (Math.random() < 0.5) q = -q;
const kind = this.randChoice(['rot', 'ref', 'non']);
const M = kind === 'rot' ? [[p, -q], [q, p]] : kind === 'ref' ? [[p, q], [q, -p]] : [[p, q], [q, p]];
const S = {
rot: '$A$ est orthogonale et $\\det(A) = 1$ : c\'est une rotation',
ref: '$A$ est orthogonale et $\\det(A) = -1$ : c\'est une réflexion',
non: '$A$ n\'est pas orthogonale',
bad: '$A$ est orthogonale et $\\det(A) = 0$'
};
const detN = this._L2_det2(M);
return this.makeMcq('L2-SYM', 1, 'Matrice orthogonale 2x2',
'Reconnaître une matrice orthogonale et sa nature (rotation ou réflexion)',
`Soit $A = \\frac{1}{${r}}${this._L2_pm(M)}$. Que peut-on dire de $A$ ?`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => [S[k], k === 'bad' ? 'L\'égalité ${}^{t}A\\,A = I_2$ donne $\\det(A)^2 = 1$ : une matrice orthogonale peut-elle avoir un déterminant nul ?'
: k === 'non' ? `Calcule le produit scalaire des deux colonnes, puis leurs normes, sans oublier le facteur $\\frac{1}{${r}}$.`
: kind === 'non' ? "Calcule le produit scalaire des deux colonnes de $A$ : sont-elles orthogonales ?"
: "La matrice est bien orthogonale. Recalcule son déterminant : une rotation et une réflexion n'ont pas le même."]),
'$A$ est orthogonale si et seulement si ses colonnes forment une base orthonormée (${}^{t}A\\,A = I_2$).',
'Une matrice orthogonale a un déterminant égal à $1$ (rotation) ou $-1$ (réflexion).',
kind === 'non'
? `Les deux colonnes ont pour produit scalaire $\\frac{${2 * Math.abs(p * q)}}{${r * r}} \\neq 0$ (au signe près) : elles ne sont pas orthogonales, donc $A$ n'est pas orthogonale.`
: `Chaque colonne est de norme $\\frac{\\sqrt{${p * p} + ${q * q}}}{${r}} = 1$ et les colonnes sont orthogonales, donc \${}^{t}A\\,A = I_2$. De plus $\\det(A) = \\frac{1}{${r * r}} \\times ${this.paren(detN)} = ${detN / (r * r)}$ : ${kind === 'rot' ? 'c\'est une rotation' : 'c\'est une réflexion (symétrie orthogonale par rapport à une droite)'}.`
);
}
if (tier === 2) {
const [diff, twob] = this.randChoice([[3, 4], [8, 6], [5, 12], [6, 8], [15, 8], [0, 2], [0, 4], [4, 6], [2, 4]].filter((x) => Number.isInteger(Math.sqrt(x[0] * x[0] + x[1] * x[1]))));
const a = this.randInt(-3, 5);
const c = a - (Math.random() < 0.5 ? diff : -diff);
const b = (twob / 2) * this.randChoice([1, -1]);
const sq = Math.sqrt((a - c) ** 2 + 4 * b * b);
const l1 = (a + c - sq) / 2;
const l2 = (a + c + sq) / 2;
const vp = (x, y) => `$\\lambda_1 = ${Math.min(x, y)}$ et $\\lambda_2 = ${Math.max(x, y)}$`;
return this.makeMcq('L2-SYM', 2, "Valeurs propres d'une matrice symétrique réelle",
'Appliquer le théorème spectral en dimension 2',
`Déterminer les valeurs propres de la matrice symétrique $S = ${this._L2_pm([[a, b], [b, c]])}$.`,
vp(l1, l2),
[
[vp(a, c), 'Ce sont les coefficients diagonaux. On lit les valeurs propres sur la diagonale seulement si la matrice est triangulaire.'],
[vp(-l1, -l2), 'La somme des valeurs propres est égale à la trace. Est-ce le cas ici ? Vérifier les signes.'],
[vp(l1 + 1, l2 + 1), 'Comparer la somme de ces deux nombres avec la trace de $S$, puis leur produit avec son déterminant.'],
['Aucune valeur propre réelle', 'La matrice $S$ est symétrique réelle : que dit le théorème spectral sur ses valeurs propres ?']
],
'Le théorème spectral garantit des valeurs propres réelles.',
'$\\chi_S(X) = X^2 - \\mathrm{Tr}(S)X + \\det(S)$.',
`$\\mathrm{Tr}(S) = ${a + c}$, $\\det(S) = ${a * c - b * b}$, donc $\\chi_S(X) = ${this.polyX([1, -(a + c), a * c - b * b], 'X')} = ${this._L2_fx(Math.min(l1, l2))}${this._L2_fx(Math.max(l1, l2))}$. Valeurs propres : $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$.`
);
}
if (tier === 3) {
let a, b, c, d;
const vise = this.randInt(0, 4);
do { a = this.randInt(-9, 9); b = this.randInt(-6, 6); c = this.randInt(-9, 9); d = a * c - b * b; }
while ((a === 0 && c === 0) || (vise === 4 ? d >= 0 : (vise < 2 ? d <= 0 : d !== 0) || (a + c > 0) !== (vise % 2 === 0)));
let sig;
if (d > 0) sig = a > 0 ? [2, 0] : [0, 2];
else if (d < 0) sig = [1, 1];
else sig = a + c > 0 ? [1, 0] : [0, 1];
const f = (s) => `$(s, t) = (${s[0]}, ${s[1]})$`;
const all = [[2, 0], [0, 2], [1, 1], [1, 0], [0, 1]];
const qf = this.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']]);
return Object.assign(this.makeMcq('L2-SYM', 3, "Signature d'une forme quadratique",
'Déterminer la signature à l\'aide de la matrice symétrique associée',
`Déterminer la signature $(s, t)$ de la forme quadratique $q(x, y) = ${qf}$ sur $\\mathbb{R}^2$ ($s$ : nombre de valeurs propres strictement positives de sa matrice, $t$ : nombre de valeurs propres strictement négatives).`,
f(sig), all.filter((s) => s[0] !== sig[0] || s[1] !== sig[1]).map(f),
`La matrice de $q$ est $S = ${this._L2_pm([[a, b], [b, c]])}$${b !== 0 ? ' (le coefficient de $xy$ se partage en deux)' : ''} ; la signature compte ses valeurs propres $> 0$ et $< 0$.`,
'Le signe de $\\det(S)$ (produit des valeurs propres) et celui de la trace (leur somme) suffisent.',
`$\\det(S) = ${d}$ et $\\mathrm{Tr}(S) = ${a + c}$. ${d > 0 ? `Les deux valeurs propres sont de même signe, celui de la trace (${a + c > 0 ? 'positif' : 'négatif'})` : d < 0 ? 'Les valeurs propres sont de signes opposés' : `Une valeur propre est nulle, l'autre vaut $${a + c}$`} : la signature est $(${sig[0]}, ${sig[1]})$.`
), {
fautes: all.filter((s) => s[0] !== sig[0] || s[1] !== sig[1]).map((s) => ({
a: f(s), m: s[0] + s[1] === 1 ? 'Cette signature suppose qu\'une valeur propre est nulle, donc que le déterminant de la matrice de $q$ est nul. Calcule ce déterminant.'
: 'Cette signature suppose que les deux valeurs propres sont non nulles. Calcule le déterminant (leur produit), puis la trace (leur somme) de la matrice de $q$.'
}))
});
}
const target = this.randChoice(['pos', 'neg', 'ind']);
let S, d1, d2, d3, kind;
for (let it = 0; it < 500; it++) {
const diag = target === 'ind' ? [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)] : [this.randInt(2, 6), this.randInt(2, 6), this.randInt(2, 6)];
const off = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)];
S = [[diag[0], off[0], off[1]], [off[0], diag[1], off[2]], [off[1], off[2], diag[2]]];
if (target === 'neg') S = S.map((r) => r.map((x) => -x));
d1 = S[0][0]; d2 = S[0][0] * S[1][1] - S[0][1] ** 2; d3 = this._L2_det3(S);
kind = d1 > 0 && d2 > 0 && d3 > 0 ? 'pos' : d1 < 0 && d2 > 0 && d3 < 0 ? 'neg' : 'ind';
if (d3 !== 0 && kind === target) break;
}
if (d3 === 0) { S = [[2, 1, 0], [1, 2, 1], [0, 1, 2]]; d1 = 2; d2 = 3; d3 = 4; kind = 'pos'; }
const L = {
pos: 'Définie positive',
neg: 'Définie négative',
ind: 'Ni positive ni négative (non dégénérée, de signature $(1, 2)$ ou $(2, 1)$)',
semi: 'Positive mais non définie'
};
return this.makeMcq('L2-SYM', 4, 'Nature d\'une forme quadratique (critère de Sylvester)',
'Utiliser les mineurs principaux dominants',
`Soit $q$ la forme quadratique sur $\\mathbb{R}^3$ de matrice $S = ${this._L2_pm(S)}$ dans la base canonique. Quelle est sa nature ?`,
L[kind], Object.keys(L).filter((k) => k !== kind).map((k) => [L[k], {
pos: 'Cela demande trois mineurs principaux dominants strictement positifs. Calculer $\\Delta_1$, $\\Delta_2$ et $\\Delta_3$.',
neg: 'Cela demande des mineurs principaux dominants de signes $-$, $+$, $-$. Calculer $\\Delta_1$, $\\Delta_2$ et $\\Delta_3$.',
ind: 'Les signes des trois mineurs principaux dominants correspondent-ils à l\'un des deux cas du critère de Sylvester ? Les calculer.',
semi: 'Une forme positive mais non définie est dégénérée : sa matrice a un déterminant nul. Calculer $\\det(S)$.'
}[k]]),
'Calcule les mineurs principaux dominants $\\Delta_1$, $\\Delta_2$, $\\Delta_3$.',
'Définie positive : $\\Delta_1, \\Delta_2, \\Delta_3$ tous $> 0$. Définie négative : signes alternés $-, +, -$. Si $\\det(S) \\neq 0$ et qu\'on n\'est dans aucun de ces deux cas, la forme, non dégénérée, n\'est ni positive ni négative.',
`$\\Delta_1 = ${d1}$, $\\Delta_2 = ${d2}$, $\\Delta_3 = \\det(S) = ${d3}$. ${kind === 'pos' ? 'Tous strictement positifs : $q$ est définie positive.' : kind === 'neg' ? 'Signes $-, +, -$ : $q$ est définie négative.' : 'Ni tous positifs, ni alternés $-, +, -$, et $\\det(S) \\neq 0$ : $q$ est non dégénérée sans être définie, donc ni positive ni négative.'}`
);
},
_L2_piCoef(n, d) {
const g = this.gcd(n, d);
n /= g; d /= g;
if (d === 1) return n === 1 ? '\\pi' : `${n}\\pi`;
return `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`;
},
_L23_sh(X, l, I) {
return `(${this.poly([[1, X], [-l, I]])})`;
},
_L2SYM_fams(tier) {
return {
1: [this._L2SYM_qmat, this._L2SYM_angle],
2: [this._L2SYM_vpVec, this._L2SYM_gauss],
3: [this._L2SYM_rank1, this._L2SYM_maxSphere],
4: [this._L2SYM_rot3, this._L2SYM_minSphere3, this._L2SYM_isoNeg3]
}[tier];
},
_L2SYM_qmat() {
let a, b2, c;
do { a = this.randInt(-5, 5); b2 = this.randInt(-6, 6); c = this.randInt(-5, 5); } while (a === 0 || b2 === 0 || c === 0);
const qf = this.poly([[a, 'x^2'], [b2, 'xy'], [c, 'y^2']]);
const T = (x, y, z) => `$(s_{11} ; s_{12} ; s_{22}) = ${this._L23_tup([x, y, z])}$`;
return this._L23_mcq('L2-SYM', 1, "Matrice d'une forme quadratique",
'Écrire la matrice symétrique associée à une forme quadratique',
`Soit la forme quadratique $q(x, y) = ${qf}$ sur $\\mathbb{R}^2$, et $S = \\begin{pmatrix} s_{11} & s_{12} \\\\ s_{12} & s_{22} \\end{pmatrix}$ sa matrice symétrique dans la base canonique. Donner $(s_{11} ; s_{12} ; s_{22})$.`,
T(a, this.frac(b2, 2), c),
[T(a, b2, c), T(c, this.frac(b2, 2), a), T(a, this.frac(-b2, 2), c), T(a, this.frac(b2, 4), c)],
'$q(x, y) = s_{11} x^2 + 2 s_{12} xy + s_{22} y^2$.',
'Le coefficient de $xy$ se répartit à parts égales entre $s_{12}$ et $s_{21}$.',
`Par identification : $s_{11} = ${a}$, $2 s_{12} = ${b2}$ donc $s_{12} = ${this.frac(b2, 2)}$, et $s_{22} = ${c}$.`,
`(${a};${this._L23_fin(b2, 2)};${c})`, 'Saisir (s11;s12;s22), fractions acceptées (par exemple (2;-3/2;1)).'
);
},
_L2SYM_angle() {
const C = { 0: ['1', '0'], 1: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 2: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 3: ['0', '1'], 4: ['-\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 5: ['-\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 6: ['-1', '0'] };
let k;
do { k = this.randInt(-5, 6); } while (k === 0);
const [c, s0] = C[Math.abs(k)];
const neg = (x) => (x === '0' ? '0' : x.startsWith('-') ? x.slice(1) : '-' + x);
const s = k < 0 ? neg(s0) : s0;
const M = [[c, neg(s)], [s, c]];
return this.makeMcq('L2-SYM', 1, "Angle d'une rotation du plan",
'Identifier la rotation associée à une matrice de $SO_2(\\mathbb{R})$',
`La matrice $R = ${this._L2_pm(M)}$ est celle d'une rotation d'angle $\\theta \\in \\left]-\\pi ; \\pi\\right]$. On écrit $\\theta = \\frac{k\\pi}{6}$ avec $k$ entier. Donner $k$.`,
`$k = ${k}$`,
[[-k, k === 6 ? 'L\'angle $-\\pi$ n\'est pas dans l\'intervalle $\\left]-\\pi ; \\pi\\right]$ : il faut une mesure qui s\'y trouve.' : 'Le signe de l\'angle est celui de $\\sin\\theta$, qui se lit dans la première colonne, sous $\\cos\\theta$.'], [k < 0 ? -6 - k : 6 - k, 'Cet angle a le bon sinus, mais pas le bon cosinus : $\\cos\\theta$ se lit en haut à gauche, signe compris.'], [3 - k > 6 ? -9 - k : 3 - k, 'Le cosinus et le sinus sont échangés : $\\cos\\theta$ est sur la diagonale et $\\sin\\theta$ en dessous.'], [k === 3 ? 6 : k === -3 ? 0 : null, k === 3 ? 'Cet angle est l\'angle plat : la matrice de la rotation serait $-I_2$, avec des $-1$ sur la diagonale.' : 'Cet angle est l\'angle nul : la matrice de la rotation serait $I_2$, avec des $1$ sur la diagonale.']].filter(([x]) => x !== null).map(([x, m]) => [`$k = ${x}$`, m]),
'Une rotation d\'angle $\\theta$ a pour matrice $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.',
'Lis $\\cos\\theta$ dans la première colonne et $\\sin\\theta$ en dessous : le signe du sinus fixe le signe de l\'angle.',
`$\\cos\\theta = ${c}$ et $\\sin\\theta = ${s}$, donc $\\theta = ${k === 6 ? '\\pi' : this._L2_piCoef(Math.abs(k), 6).replace(/^/, k < 0 ? '-' : '')}$ et $k = ${k}$.`
);
},
_L2SYM_symMat() {
for (;;) {
const v = this.randChoice([[1, 1], [1, -1], [1, 2], [2, 1], [1, -2], [2, -1], [1, 3], [3, 1], [1, -3]]);
const m = this.randInt(-4, 4), k = this.randChoice([-1, 1, 2]);
const n = v[0] ** 2 + v[1] ** 2;
const S = [[m + k * v[0] * v[0], k * v[0] * v[1]], [k * v[0] * v[1], m + k * v[1] * v[1]]];
if (S.flat().some((x) => Math.abs(x) > 25)) continue;
const lv = m + k * n, lw = m;
return { S, l1: Math.min(lv, lw), l2: Math.max(lv, lw), v, lv, w: [-v[1], v[0]], lw };
}
},
_L2SYM_vpVec() {
const D = this._L2SYM_symMat();
const useV = Math.random() < 0.5;
const vec = useV ? D.v : D.w, l = useV ? D.lv : D.lw, other = useV ? D.lw : D.lv;
const k = this.randChoice([1, 2, -1]);
const x = vec.map((c) => c * k);
return this.makeMcq('L2-SYM', 2, 'Vecteur propre d\'une matrice symétrique',
'Identifier la valeur propre associée à un vecteur propre',
`Soit la matrice symétrique $S = ${this._L2_pm(D.S)}$. Le vecteur $x = ${this._L2_col(x)}$ est vecteur propre de $S$ : pour quelle valeur propre $\\lambda$ ?`,
`$\\lambda = ${l}$`,
[[other, 'C\'est bien une valeur propre de $S$, mais elle est associée à la direction orthogonale à $x$.'], [-l, 'Erreur de signe : comparer les composantes de $Sx$ à celles de $x$, signes compris.'], [D.S[0][0] + D.S[1][1], 'C\'est la trace de $S$, c\'est-à-dire la somme de ses deux valeurs propres.'], [l + 1, 'Multiplier $x$ par ce nombre ne redonne pas $Sx$ : comparer les deux vecteurs composante par composante.'], [l - 1, 'Multiplier $x$ par ce nombre ne redonne pas $Sx$ : comparer les deux vecteurs composante par composante.']].map(([y, m]) => [`$\\lambda = ${y}$`, m]),
'Calcule $Sx$ et compare avec $x$.',
'Les vecteurs propres associés à deux valeurs propres distinctes d\'une matrice symétrique sont orthogonaux.',
`$Sx = ${this._L2_col([D.S[0][0] * x[0] + D.S[0][1] * x[1], D.S[1][0] * x[0] + D.S[1][1] * x[1]])} = ${l} \\cdot x$, donc $\\lambda = ${l}$. L'autre valeur propre est $${other}$, associée au vecteur orthogonal $${this._L2_tuple(useV ? D.w : D.v)}$.`
);
},
_L2SYM_gauss() {
let a, k, c;
do { a = this.randChoice([-3, -2, -1, 1, 2, 3]); k = this.randNonZero(-3, 3); c = this.randInt(-6, 8); } while (c - a * k * k === 0);
const b = a * k;
const qf = this.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']]);
const T = (x, y) => `$(\\alpha ; \\beta) = ${this._L23_tup([x, y])}$`;
const beta = c - a * k * k;
return this._L23_mcq('L2-SYM', 2, 'Réduction de Gauss d\'une forme quadratique',
'Écrire une forme quadratique comme combinaison de carrés',
`On écrit $q(x, y) = ${qf}$ sous la forme $q(x, y) = ${this.coefStr(a, '(x + \\alpha y)^2')} + \\beta y^2$. Donner $(\\alpha ; \\beta)$.`,
T(k, beta), [T(2 * k, beta), T(k, c + a * k * k), T(-k, beta), T(k, c - k * k)].filter((x) => x !== T(k, beta)),
`Factorise par $${a}$ les termes en $x$ : $${this.poly([[a, 'x^2'], [2 * b, 'xy']])} = ${this.coefStr(a, `(${this.poly([[1, 'x^2'], [2 * k, 'xy']])})`)}$.`,
'Complète le carré : $x^2 + 2\\alpha xy = (x + \\alpha y)^2 - \\alpha^2 y^2$.',
`$q(x, y) = ${this.poly([[a, `(${this.poly([[1, 'x'], [k, 'y']])})^2`], [-a * k * k, 'y^2']])}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${this.coefStr(Math.abs(c), 'y^2')} = ${this.poly([[a, `(${this.poly([[1, 'x'], [k, 'y']])})^2`], [beta, 'y^2']])}`}$, donc $(\\alpha ; \\beta) = ${this._L23_tup([k, beta])}$. Signature : $(${(a > 0) + (beta > 0)}, ${(a < 0) + (beta < 0)})$.`,
`(${k};${beta})`, 'Saisir (α;β).'
);
},
_L2SYM_rank1() {
let u;
do { u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (u.filter((x) => x !== 0).length < 2);
const a = this.randInt(-3, 3);
const n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
const S = u.map((x, i) => u.map((y, j) => x * y + (i === j ? a : 0)));
const sp = [a, a, a + n2].sort((x, y) => x - y);
const T = (v) => `$(\\lambda_1 ; \\lambda_2 ; \\lambda_3) = ${this._L23_tup(v)}$`;
return this._L23_mcq('L2-SYM', 3, 'Spectre d\'une matrice symétrique $aI_3 + u\\,{}^{t}u$',
'Diagonaliser une matrice symétrique de structure simple',
`Soit $S = ${this._L2_pm(S)}$${a === 0 ? '' : `, qui s'écrit $S = ${this.coefStr(a, 'I_3')} + u\\,{}^{t}u$ avec $u = ${this._L2_tuple(u)}$`}. Déterminer ses valeurs propres $\\lambda_1 \\leq \\lambda_2 \\leq \\lambda_3$ (avec multiplicité).`,
T(sp),
[T([a, a + n2, a + n2].sort((x, y) => x - y)), T([0, 0, n2]), T([a, a, a + n2 * n2].sort((x, y) => x - y)), T([a - 1, a, a + n2].sort((x, y) => x - y))].filter((x) => x !== T(sp)),
a === 0 ? 'Toutes les lignes de $S$ sont proportionnelles : quel est son rang ?' : `$${this._L23_sh('S', a, 'I_3').slice(1, -1)}$ est de rang $1$.`,
'Une matrice symétrique de rang $1$ a pour valeurs propres $0$ (double) et sa trace.',
`${a === 0 ? `$S = u\\,{}^{t}u$ avec $u = ${this._L2_tuple(u)}$` : `$S = ${this.coefStr(a, 'I_3')} + u\\,{}^{t}u$`} : $u\\,{}^{t}u$ est de rang $1$, de trace $\\|u\\|^2 = ${n2}$, donc de valeurs propres $0, 0, ${n2}$ ($u^{\\perp}$ est le noyau, $u$ est propre). Le spectre de $S$ est donc $${sp.join(', ')}$.`.replace(/\$S - 1I_3\$/, '$S - I_3$'),
`(${sp.join(';')})`, 'Saisir les valeurs propres dans l\'ordre croissant, avec multiplicité : (λ1;λ2;λ3).'
);
},
_L2SYM_maxSphere() {
const D = this._L2SYM_symMat();
const ask = this.randChoice(['max', 'min']);
const qf = this.poly([[D.S[0][0], 'x^2'], [2 * D.S[0][1], 'xy'], [D.S[1][1], 'y^2']]);
const ans = ask === 'max' ? D.l2 : D.l1;
return this.makeMcq('L2-SYM', 3, 'Extremum d\'une forme quadratique sur le cercle unité',
'Appliquer le théorème spectral : $\\lambda_{\\min} \\|x\\|^2 \\leq q(x) \\leq \\lambda_{\\max} \\|x\\|^2$',
`Soit $q(x, y) = ${qf}$. Déterminer la valeur ${ask === 'max' ? 'maximale' : 'minimale'} de $q$ sur le cercle unité $x^2 + y^2 = 1$.`,
`$${ask} = ${ans}$`,
[[ask === 'max' ? D.l1 : D.l2, 'C\'est bien une valeur propre de la matrice de $q$, mais elle donne l\'autre extremum de $q$ sur le cercle.'], [D.S[0][0], 'C\'est $q(1, 0)$, le coefficient de $x^2$ : à cause du terme en $xy$, l\'extremum est atteint en un autre point.'], [D.S[1][1], 'C\'est $q(0, 1)$, le coefficient de $y^2$ : à cause du terme en $xy$, l\'extremum est atteint en un autre point.'], [-ans, 'Erreur de signe : les valeurs propres sont les racines de $X^2 - \\mathrm{Tr}(S) X + \\det(S)$, où $S$ est la matrice de $q$.']].map(([y, m]) => [`$${ask} = ${y}$`, m]),
`La matrice de $q$ est $S = ${this._L2_pm(D.S)}$ ; diagonalise-la dans une base orthonormée.`,
'Dans une base orthonormée de vecteurs propres, $q = \\lambda_1 X^2 + \\lambda_2 Y^2$ avec $X^2 + Y^2 = 1$.',
`$\\mathrm{Tr}(S) = ${D.l1 + D.l2}$ et $\\det(S) = ${D.l1 * D.l2}$ : les valeurs propres sont $${D.l1}$ et $${D.l2}$. Sur le cercle unité, $q$ varie entre $${D.l1}$ et $${D.l2}$, valeurs atteintes en des vecteurs propres unitaires. Le ${ask === 'max' ? 'maximum' : 'minimum'} vaut donc $${ans}$.`
);
},
_L2SYM_rot3() {
let M, tr;
for (;;) {
const p = this.shuffleArray([0, 1, 2]);
const s = [this.randChoice([1, -1]), this.randChoice([1, -1]), this.randChoice([1, -1])];
M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? s[i] : 0)));
tr = M[0][0] + M[1][1] + M[2][2];
if (this._L2_det3(M) === 1 && tr !== 3) break;
}
const cos = this.frac(tr - 1, 2);
return this.makeMcq('L2-SYM', 4, 'Rotation de l\'espace : angle',
'Utiliser $\\mathrm{Tr}(R) = 1 + 2\\cos\\theta$ pour une rotation de $\\mathbb{R}^3$',
`La matrice $R = ${this._L2_pm(M)}$ est orthogonale de déterminant $1$ : c'est une rotation d'angle $\\theta \\in [0 ; \\pi]$ autour d'un axe. Calculer $\\cos\\theta$.`,
`$\\cos\\theta = ${cos}$`,
[this.frac(tr, 2), this.frac(tr, 3), this.frac(1 - tr, 2), this.frac(tr + 1, 2)].map((x) => `$\\cos\\theta = ${x}$`),
'Dans une base orthonormée adaptée (premier vecteur sur l\'axe), $R$ s\'écrit $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}$.',
'La trace est invariante par changement de base.',
`$\\mathrm{Tr}(R) = ${tr} = 1 + 2\\cos\\theta$, donc $\\cos\\theta = ${cos}$${tr === -1 ? ' : c\'est un demi-tour ($\\theta = \\pi$)' : tr === 0 ? ' : $\\theta = \\frac{2\\pi}{3}$' : tr === 1 ? ' : $\\theta = \\frac{\\pi}{2}$' : ''}.`
);
},
_L2SYM_isoNeg3() {
let M, tr;
for (;;) {
const p = this.shuffleArray([0, 1, 2]);
const s = [this.randChoice([1, -1]), this.randChoice([1, -1]), this.randChoice([1, -1])];
M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? s[i] : 0)));
tr = M[0][0] + M[1][1] + M[2][2];
if (this._L2_det3(M) === -1 && tr !== -3) break;
}
const cos = this.frac(tr + 1, 2);
const refl = 'La réflexion par rapport à un plan';
const anti = (a) => `Une antirotation d'angle $\\pm${a}$`;
const pi2 = anti('\\frac{\\pi}{2}'), pi3 = anti('\\frac{\\pi}{3}'), pi23 = anti('\\frac{2\\pi}{3}');
const ans = tr === 1 ? refl : tr === -1 ? pi2 : pi3;
const fin = tr === 1
? `$\\theta = 0$ : $M$ est la réflexion par rapport au plan $\\mathrm{Ker}(M - I_3)$.`
: `$\\theta = \\pm${tr === -1 ? '\\frac{\\pi}{2}' : '\\frac{\\pi}{3}'}$ : $M$ est une antirotation, composée d'une rotation et de la réflexion par rapport au plan orthogonal à son axe.`;
return this.makeMcq('L2-SYM', 4, 'Isométrie de l\'espace de déterminant $-1$',
'Identifier une isométrie de $\\mathbb{R}^3$ de déterminant $-1$ par sa trace',
`La matrice $M = ${this._L2_pm(M)}$ est orthogonale de déterminant $-1$. Quelle est sa nature ?`,
ans,
[[refl, 'Une réflexion laisse fixe tout un plan et change le signe d\'une direction : sa trace vaut $1$. Que vaut celle de $M$ ?'], [pi2, 'Pour cet angle, la trace $2\\cos\\theta - 1$ vaudrait $-1$ : que vaut celle de $M$ ?'], [pi3, 'Pour cet angle, la trace $2\\cos\\theta - 1$ vaudrait $0$ : que vaut celle de $M$ ?'], [pi23, 'Pour cet angle, la trace $2\\cos\\theta - 1$ vaudrait $-2$ : que vaut celle de $M$ ?']].filter(([x]) => x !== ans),
`Dans une base orthonormée adaptée, une isométrie de déterminant $-1$ s'écrit $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}$.`,
`Ici $\\mathrm{Tr}(M) = ${tr}$, à comparer à $2\\cos\\theta - 1$.`,
`$\\mathrm{Tr}(M) = ${tr} = 2\\cos\\theta - 1$, donc $\\cos\\theta = ${cos}$ et ${fin}`
);
},
_L2SYM_minSphere3() {
let a, b;
do { a = this.randInt(-3, 5); b = this.randNonZero(-3, 3); } while (false);
const S = [[a, b, b], [b, a, b], [b, b, a]];
const ask = this.randChoice(['max', 'min']);
const v1 = a + 2 * b, v2 = a - b;
const ans = ask === 'max' ? Math.max(v1, v2) : Math.min(v1, v2);
const qf = this.poly([[a, 'x^2'], [a, 'y^2'], [a, 'z^2'], [2 * b, 'xy'], [2 * b, 'xz'], [2 * b, 'yz']]);
return this.makeMcq('L2-SYM', 4, 'Extremum d\'une forme quadratique sur la sphère unité',
'Réduire une forme quadratique de $\\mathbb{R}^3$ par le théorème spectral',
`Soit $q(x, y, z) = ${qf}$. Déterminer la valeur ${ask === 'max' ? 'maximale' : 'minimale'} de $q$ sur la sphère unité $x^2 + y^2 + z^2 = 1$.`,
`$${ask} = ${ans}$`,
[ask === 'max' ? Math.min(v1, v2) : Math.max(v1, v2), a, a + 3 * b, a + b, -ans].map((y) => `$${ask} = ${y}$`),
`La matrice de $q$ est $S = ${this._L2_pm(S)}$.`,
`$S = ${this.poly([[a - b, 'I_3'], [b, 'J']])}$ où $J$ est la matrice remplie de $1$ : cherche les valeurs propres de $J$.`,
`$J$ a pour valeurs propres $3$ (vecteur $(1, 1, 1)$) et $0$ (double, sur le plan orthogonal). Donc $S$ a pour valeurs propres $${v1}$ (simple) et $${v2}$ (double). Sur la sphère unité, $q$ varie entre la plus petite et la plus grande valeur propre : le ${ask === 'max' ? 'maximum' : 'minimum'} vaut $${ans}$.`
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
const pt = (v) => `(${v.join(' ; ')})`;
const F = (n, d) => U.frac(n, d);
const E = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const isSquare = (n) => n >= 0 && Number.isInteger(Math.sqrt(n));
const quad = (c) => U.poly([[c.xx || 0, 'x^2'], [c.yy || 0, 'y^2'], [c.zz || 0, 'z^2'], [c.xy || 0, 'xy'], [c.xz || 0, 'xz'], [c.yz || 0, 'yz'],
[c.x || 0, 'x'], [c.y || 0, 'y'], [c.z || 0, 'z'], [c.k || 0, '']]);
const addSquare = (c, d, l) => {
const [a, b, e, k] = [l[0], l[1], l[2] || 0, l[3] || 0];
const add = (key, v) => { c[key] = (c[key] || 0) + d * v; };
add('xx', a * a); add('yy', b * b); add('zz', e * e);
add('xy', 2 * a * b); add('xz', 2 * a * e); add('yz', 2 * b * e);
add('x', 2 * a * k); add('y', 2 * b * k); add('z', 2 * e * k); add('k', k * k);
return c;
};
const lin = (l) => U.poly([[l[0], 'x'], [l[1], 'y'], [l[2] || 0, 'z'], [l[3] || 0, '']]);
const squares = (terms) => U.poly(terms.map(([d, l]) => {
const s = lin(l);
return [d, /^[xyz]$/.test(s) ? `${s}^2` : `(${s})^2`];
}));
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
'agreg-08'(t, id) {
const fam = {
polaire() {
const a = NZ(-4, 4), b = NZ(-5, 5), c = NZ(-4, 4);
const u = [NZ(-3, 3), R(-3, 3)], v = [R(-3, 3), NZ(-3, 3)];
const n2 = 2 * a * u[0] * v[0] + b * (u[0] * v[1] + u[1] * v[0]) + 2 * c * u[1] * v[1];
return ask(id, t, 'Valeur de la forme polaire', 'Manipuler une forme quadratique',
r`Sur $\mathbb{R}^2$, on considère la forme quadratique $q(x, y) = ${U.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']])}$, de forme polaire $\varphi$. Calculez $\varphi(u, v)$ pour $u = ${pt(u)}$ et $v = ${pt(v)}$.`,
`$${F(n2, 2)}$`, [`$${n2}$`, `$${F(n2 + b * (u[0] * v[1] + u[1] * v[0]), 2)}$`, `$${F(-n2, 2)}$`, `$${F(n2 + 2, 2)}$`],
r`Écrivez d'abord la matrice de $q$ dans la base canonique.`,
r`Le coefficient de $xy$ se partage en deux : hors de la diagonale, la matrice contient $${F(b, 2)}$.`,
r`$2\varphi(u, v) = ${U.poly([[2 * a, 'x_ux_v'], [b, '(x_uy_v + y_ux_v)'], [2 * c, 'y_uy_v']])}$. Ici $x_ux_v = ${u[0] * v[0]}$, $x_uy_v + y_ux_v = ${u[0] * v[1] + u[1] * v[0]}$ et $y_uy_v = ${u[1] * v[1]}$, d'où $\varphi(u, v) = ${F(n2, 2)}$. On peut contrôler avec $\frac{1}{2}\big(q(u + v) - q(u) - q(v)\big)$.`, E(n2, 2));
},
reflexion() {
let n;
do { n = [NZ(-2, 2), R(-2, 2), R(-2, 2)]; } while (n[1] === 0 && n[2] === 0);
const x = [R(-4, 4), R(-4, 4), R(-4, 4)];
if (dot(x, n) === 0) x[0] += 1;
const N = dot(n, n), s = dot(x, n);
const num = x[0] * N - 2 * s * n[0];
return ask(id, t, 'Image d\'un vecteur par une réflexion', 'Utiliser une réflexion orthogonale',
r`Dans $\mathbb{R}^3$ euclidien usuel, soit $s$ la réflexion par rapport au plan d'équation $${lin(n)} = 0$. Calculez la première coordonnée de $s(u)$ pour $u = ${pt(x)}$.`,
`$${F(num, N)}$`, [`$${F(x[0] * N - s * n[0], N)}$`, `$${F(-num, N)}$`, `$${F(x[0] * N + 2 * s * n[0], N)}$`, `$${-x[0]}$`],
r`Décomposez $u$ en une partie normale au plan et une partie dans le plan.`,
r`Avec $a = ${pt(n)}$ normal au plan, $s(u) = u - 2\dfrac{\langle u, a \rangle}{\|a\|^2}a$.`,
r`$a = ${pt(n)}$, $\|a\|^2 = ${N}$ et $\langle u, a \rangle = ${s}$. La première coordonnée de $s(u) = u - 2\frac{\langle u, a \rangle}{\|a\|^2}a$ est $${x[0]} - \frac{2 \times ${U.paren(s)}}{${N}} \times ${U.paren(n[0])} = ${F(num, N)}$.`, E(num, N));
},
distance() {
const k = t === 1 ? 1 : 2, n = t === 1 ? 3 : 4;
let v, x, G, H;
do {
v = Array.from({ length: k }, () => Array.from({ length: n }, () => R(-2, 2)));
x = Array.from({ length: n }, () => R(-3, 3));
const w = v.concat([x]);
const g = w.map((p) => w.map((q) => dot(p, q)));
G = k === 1 ? g[0][0] : g[0][0] * g[1][1] - g[0][1] ** 2;
H = k === 1 ? g[0][0] * g[1][1] - g[0][1] ** 2
: g[0][0] * (g[1][1] * g[2][2] - g[1][2] ** 2) - g[0][1] * (g[0][1] * g[2][2] - g[1][2] * g[0][2]) + g[0][2] * (g[0][1] * g[1][2] - g[1][1] * g[0][2]);
} while (G === 0 || H === 0 || G > 60);
const nom = k === 1 ? r`la droite $F$ engendrée par $v = ${pt(v[0])}$` : r`le plan $F$ engendré par $v = ${pt(v[0])}$ et $w = ${pt(v[1])}$`;
const p0 = [dot(x, v[0]), dot(v[0], v[0])], p1 = k === 1 ? null : [dot(x, v[1]), dot(v[1], v[1])];
const faux = k === 1 ? [dot(x, x) - p0[0] ** 2, 1] : [dot(x, x) * p0[1] * p1[1] - p0[0] ** 2 * p1[1] - p1[0] ** 2 * p0[1], p0[1] * p1[1]];
return ask(id, t, 'Carré de la distance à un sous-espace', 'Calculer une distance à un sous-espace',
r`Dans $\mathbb{R}^${n}$ euclidien usuel, soit ${nom}. Calculez $d(u, F)^2$ pour $u = ${pt(x)}$.`,
`$${F(H, G)}$`, [[`$${dot(x, x)}$`, r`C'est $\|u\|^2$, le carré de la distance de $u$ à l'origine. Existe-t-il un point de $F$ plus proche ?`],
[`$${F(dot(x, x) * G - H, G)}$`, r`C'est le carré de la norme du projeté de $u$ sur $F$. La distance se mesure entre $u$ et ce projeté.`],
faux[0] > 0 ? [`$${F(...faux)}$`, k === 1 ? r`Dans la formule du projeté, on divise par $\|v\|^2$ : avez-vous oublié ce facteur ?` : r`Vous avez ajouté les projections sur $v$ et sur $w$ : c'est permis seulement si ces deux vecteurs sont orthogonaux.`] : '',
[`$${H}$`, k === 1 ? r`C'est le déterminant de Gram de $(v, u)$ : il faut le comparer à celui de la base de $F$.` : r`C'est le déterminant de Gram de $(v, w, u)$ : il faut le comparer à celui de la base de $F$.`]],
r`La distance est atteinte au projeté orthogonal de $u$ sur $F$.`,
k === 1 ? r`$d(u, F)^2 = \|u\|^2 - \dfrac{\langle u, v \rangle^2}{\|v\|^2}$.` : r`Utilisez le quotient des déterminants de Gram $\dfrac{G(v, w, u)}{G(v, w)}$, ou calculez le projeté.`,
k === 1 ? r`$\|u\|^2 = ${dot(x, x)}$, $\langle u, v \rangle = ${dot(x, v[0])}$ et $\|v\|^2 = ${G}$, donc $d(u, F)^2 = ${dot(x, x)} - \frac{${dot(x, v[0]) ** 2}}{${G}} = ${F(H, G)}$.`
: r`$G(v, w) = \|v\|^2\|w\|^2 - \langle v, w \rangle^2 = ${G}$. Le déterminant de Gram de $(v, w, u)$ est $${mat([[dot(v[0], v[0]), dot(v[0], v[1]), dot(v[0], x)], [dot(v[0], v[1]), dot(v[1], v[1]), dot(v[1], x)], [dot(v[0], x), dot(v[1], x), dot(x, x)]]).replace(/pmatrix/g, 'vmatrix')} = ${H}$. Donc $d(u, F)^2 = ${G === 1 ? H : r`\frac{${H}}{${G}}${U.gcd(H, G) > 1 ? ` = ${F(H, G)}` : ''}`}$.`, E(H, G));
},
signature() {
const d = [NZ(-3, 3), NZ(-3, 3), pick([-3, -2, -1, 0, 1, 2, 3])];
const l = [[1, NZ(-2, 2), R(-2, 2)], [0, 1, NZ(-2, 2)], [0, 0, 1]];
const c = {};
d.forEach((x, i) => addSquare(c, x, l[i]));
const p = d.filter((x) => x > 0).length, s = d.filter((x) => x < 0).length;
const couples = [];
for (let i = 0; i <= 3; i++) for (let j = 0; i + j <= 3; j++) if (i + j >= 2 && (i !== p || j !== s)) couples.push(`$(${i} ; ${j})$`);
return ask(id, t, 'Signature d\'une forme quadratique', 'Déterminer une signature',
r`Quelle est la signature $(p ; s)$ de la forme quadratique définie sur $\mathbb{R}^3$ par $q(x, y, z) = ${quad(c)}$ ?`,
`$(${p} ; ${s})$`, U.shuffleArray(couples),
r`Appliquez la méthode de Gauss en commençant par regrouper tous les termes en $x$.`,
r`Le premier carré est $${squares([[d[0], l[0]]])}$. Développez-le et retranchez-le de $q$.`,
r`La méthode de Gauss donne $q(x, y, z) = ${squares(d.map((x, i) => [x, l[i]]))}$. Les formes linéaires sont indépendantes : la signature se lit sur les signes des coefficients. Elle est égale à $(${p} ; ${s})$${p + s < 3 ? r`, et $q$ est dégénérée, de rang $${p + s}$` : ''}.`, null);
},
parametre() {
let a, b, c, D;
do { a = R(1, 4); c = R(1, 6); b = R(-3, 3); D = a * c - b * b; } while (D <= 0);
let v;
do { v = [R(-3, 3), R(-3, 3)]; } while (v[0] === 0 && v[1] === 0);
const num = c * v[0] * v[0] - 2 * b * v[0] * v[1] + a * v[1] * v[1];
return ask(id, t, 'Seuil de définie positivité', 'Reconnaître une matrice symétrique définie positive',
r`Pour $m$ réel, soit $A_m = ${mat([[a, b, v[0]], [b, c, v[1]], [v[0], v[1], 'm']])}$. Il existe un réel $m_0$ tel que $A_m$ soit définie positive si et seulement si $m > m_0$. Donnez $m_0$.`,
`$${F(num, D)}$`, [`$${F(num, a * c)}$`, `$${num}$`, `$${F(-num, D)}$`, `$${v[0] * v[0] + v[1] * v[1]}$`],
r`Utilisez le critère des mineurs principaux dominants.`,
r`Les deux premiers mineurs valent $${a}$ et $${D}$ ; le troisième est une fonction affine de $m$.`,
r`Les mineurs dominants d'ordre $1$ et $2$ valent $${a} > 0$ et $${D} > 0$. En développant selon la dernière ligne, $\det A_m = ${U.poly([[D, 'm'], [-num, '']])}$. La matrice est définie positive si et seulement si ce déterminant est strictement positif, soit $m > ${F(num, D)}$.`, E(num, D));
},
simultanee() {
let P;
do { P = [[R(-2, 2), R(-2, 2)], [R(-2, 2), R(-2, 2)]]; } while (Math.abs(P[0][0] * P[1][1] - P[0][1] * P[1][0]) !== 1 || dot(P[0], P[1]) === 0);
let l1, l2;
do { l1 = R(-6, 9); l2 = R(-6, 9); } while (l1 === l2);
const A = {}, B = {};
addSquare(A, 1, P[0]); addSquare(A, 1, P[1]);
addSquare(B, l1, P[0]); addSquare(B, l2, P[1]);
const max = Math.random() < 0.5, v = max ? Math.max(l1, l2) : Math.min(l1, l2), w = l1 + l2 - v;
return ask(id, t, 'Extremum d\'un quotient de formes quadratiques', 'Appliquer la réduction simultanée',
r`Soit $q_1(x, y) = ${quad(A)}$ et $q_2(x, y) = ${quad(B)}$. La forme $q_1$ est définie positive. Quel est le **${max ? 'maximum' : 'minimum'}** de $\dfrac{q_2(x, y)}{q_1(x, y)}$ lorsque $(x, y)$ décrit $\mathbb{R}^2 \setminus \{(0, 0)\}$ ?`,
`$${v}$`, [`$${w}$`, `$${l1 + l2}$`, `$${v + 1}$`, `$${l1 * l2}$`],
r`Réduisez simultanément les deux formes.`,
r`Si $A$ et $B$ sont les matrices de $q_1$ et de $q_2$, les extrema sont les racines de $\det(B - \lambda A)$.`,
r`Avec $A = ${mat([[A.xx, A.xy / 2], [A.xy / 2, A.yy]])}$ et $B = ${mat([[B.xx, B.xy / 2], [B.xy / 2, B.yy]])}$, $\det(B - \lambda A) = ${U.poly([[1, r`\lambda^2`], [-(l1 + l2), r`\lambda`], [l1 * l2, '']])}$, de racines $${l1}$ et $${l2}$. Il existe une base orthonormée pour $q_1$ dans laquelle $q_2(X, Y) = ${U.poly([[l1, 'X^2'], [l2, 'Y^2']])}$ et $q_1(X, Y) = X^2 + Y^2$. Le ${max ? 'maximum' : 'minimum'} du quotient est $${v}$.`, v);
},
norme() {
let a, b, c, d, s, D, q;
do {
a = R(-5, 5); b = R(-5, 5); c = R(-5, 5); d = R(-5, 5);
s = a * a + b * b + c * c + d * d; D = a * d - b * c; q = s * s - 4 * D * D;
} while (D === 0 || q <= 0 || !isSquare(q) || [a, b, c, d].filter((x) => x === 0).length > 1);
const root = Math.sqrt(q), v = (s + root) / 2, w = (s - root) / 2;
return ask(id, t, 'Carré d\'une norme subordonnée', 'Calculer une norme par les valeurs singulières',
r`On munit $\mathbb{R}^2$ de la norme euclidienne et $\mathcal{M}_2(\mathbb{R})$ de la norme subordonnée, notée $\|\cdot\|$. Calculez $\|A\|^2$ pour $A = ${mat([[a, b], [c, d]])}$.`,
`$${v}$`, [`$${s}$`, `$${w}$`, `$${D * D}$`, `$${Math.max(a * a + c * c, b * b + d * d)}$`],
r`$\|Ax\|^2 = \langle A^{\mathsf T}Ax, x \rangle$ : reliez la norme aux valeurs propres d'une matrice symétrique.`,
r`$\|A\|^2$ est la plus grande valeur propre de $A^{\mathsf T}A$, dont la trace est $${s}$ et le déterminant $${D * D}$.`,
r`$A^{\mathsf T}A = ${mat([[a * a + c * c, a * b + c * d], [a * b + c * d, b * b + d * d]])}$ a pour polynôme caractéristique $X^2 - ${s}X + ${D * D} = (X - ${v})(X - ${w})$. La plus grande valeur propre est $${v}$ : $\|A\|^2 = ${v}$.`, v);
},
traceForme() {
const n = R(2, 5), k = pick([-3, -2, -1, 1, 2, 3]);
const pos = Math.random() < 0.5;
const sym = (n * (n + 1)) / 2, anti = (n * (n - 1)) / 2;
const p = sym - (k < 0 ? 1 : 0), s = anti + (k < 0 ? 1 : 0);
const v = pos ? p : s;
return ask(id, t, 'Signature d\'une forme sur un espace de matrices', 'Déterminer une signature',
r`Sur $\mathcal{M}_{${n}}(\mathbb{R})$, on considère la forme quadratique $q(M) = ${U.poly([[1, r`\operatorname{tr}(M^2)`], [k, r`\operatorname{tr}(M)^2`]])}$, de signature $(p ; s)$. Donnez l'entier $${pos ? 'p' : 's'}$.`,
`$${v}$`, [`$${pos ? s : p}$`, `$${pos ? sym - (k < 0 ? 0 : 1) : anti + (k < 0 ? 0 : 1)}$`, `$${n * n}$`, `$${v + 2}$`],
r`Décomposez $M$ en matrices scalaire, symétrique de trace nulle et antisymétrique.`,
r`Ces trois sous-espaces sont deux à deux orthogonaux pour $q$. Étudiez le signe de $q$ sur chacun.`,
r`Pour $M$ antisymétrique non nulle, $q(M) = \operatorname{tr}(M^2) = -\operatorname{tr}(M^{\mathsf T}M) < 0$ (dimension $${anti}$). Pour $M$ symétrique non nulle de trace nulle, $q(M) = \operatorname{tr}(M^{\mathsf T}M) > 0$ (dimension $${sym - 1}$). Enfin $q(I_{${n}}) = ${n} ${U.formatSign(k * n * n)} = ${n + k * n * n}$, strictement ${k < 0 ? 'négatif' : 'positif'}. Ces sous-espaces sont orthogonaux pour $q$ et de somme $\mathcal{M}_{${n}}(\mathbb{R})$ : la signature est $(${p} ; ${s})$, donc la réponse est $${v}$.`, v);
}
};
const byTier = {
1: ['polaire', 'reflexion', 'distance'],
2: ['signature', 'parametre', 'distance', 'reflexion'],
3: ['signature', 'simultanee', 'norme', 'parametre'],
4: ['traceForme', 'simultanee', 'norme']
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
'agreg-08': ['L2-SYM']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-08': ['Signature d\'une forme quadratique', 'Extremum d\'une forme quadratique sur le cercle unité', 'Extremum d\'une forme quadratique sur la sphère unité']
};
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-08"] = "a050aa";
