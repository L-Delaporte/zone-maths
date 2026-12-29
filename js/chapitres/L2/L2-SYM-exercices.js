// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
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
const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(', ')})`;
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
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
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const grand = (A) => Math.max(...A.flat().map(Math.abs));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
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
const TRIPLES = [[[1, 1, 0], [1, -1, 0], [0, 0, 1]], [[1, 1, 1], [1, -1, 0], [1, 1, -2]], [[1, 2, 2], [2, 1, -2], [2, -2, 1]], [[1, 0, 1], [1, 0, -1], [0, 1, 0]], [[1, 1, 1], [1, 0, -1], [1, -2, 1]], [[1, 1, -1], [1, 0, 1], [1, -2, -1]], [[2, 1, 0], [1, -2, 0], [0, 0, 1]], [[1, 2, 0], [2, -1, 1], [2, -1, -5]]];
const triple = () => { const p = melange([0, 1, 2]), s = [pick([1, -1]), pick([1, -1]), 1]; return melange(pick(TRIPLES)).map((v) => p.map((k, i) => v[k] * s[i])); };
const prod = (u, v) => u.map((x, i) => (x && v[i] ? `${par(x)} \\times ${par(v[i])}` : '')).filter(Boolean).join(' + ') || '0';
const quad2 = (a, b, c) => lin([a, b, c], ['x^2', 'xy', 'y^2']);
const adjoint = () => {
const A = [[rnd(-4, 5), rnd(-4, 5, [0])], [rnd(-4, 5, [0]), rnd(-4, 5)]], y = [rnd(-3, 4, [0]), rnd(-3, 4, [0])], z = [A[0][0] * y[0] + A[1][0] * y[1], A[0][1] * y[0] + A[1][1] * y[1]];
if (A[0][1] === A[1][0]) return adjoint();
return exo({
title: 'Image par l\'adjoint', skill: 'Écrire la matrice de l\'adjoint dans une base orthonormée',
statement: r`Dans $\mathbb{R}^2$ euclidien canonique, soit $u$ l'endomorphisme de matrice $A = ${mat(A)}$ dans la base canonique, et $u^{\ast}$ son adjoint.

**Donner les coordonnées de $u^{\ast}(y)$ pour $y = ${vec(y)}$.**`,
answer: rep(z), placeholder: '(a ; b)',
hint1: 'La base canonique est orthonormée : quelle est la matrice de l\'adjoint dans cette base ?', hint2: r`La matrice de $u^{\ast}$ est $\,{}^tA$ : on échange les lignes et les colonnes de $A$.`,
solution: r`La base canonique est orthonormée, donc la matrice de $u^{\ast}$ est $\,{}^tA = ${mat([[A[0][0], A[1][0]], [A[0][1], A[1][1]]])}$.

Donc $u^{\ast}(y) = ${mat([[A[0][0], A[1][0]], [A[0][1], A[1][1]]])}${col(y)} = ${col(z)}$.

**Contrôle.** Avec $x = (1, 0)$ : $\langle u(x), y \rangle = ${prod([A[0][0], A[1][0]], y)} = ${z[0]}$, et c'est bien $\langle x, u^{\ast}(y) \rangle$.`
});
};
const formePolaire = () => {
const a = rnd(-3, 4, [0]), b = rnd(-3, 3, [0]), c = rnd(-3, 4, [0]), u = [rnd(-2, 3, [0]), rnd(-2, 3)], v = [rnd(-2, 3), rnd(-2, 3, [0])], s = a * u[0] * v[0] + b * (u[0] * v[1] + u[1] * v[0]) + c * u[1] * v[1];
if (colinS(u, v)) return formePolaire();
return exo({
title: 'Valeur de la forme polaire', skill: 'Passer d\'une forme quadratique à sa forme polaire',
statement: r`Sur $\mathbb{R}^2$, soit $q(x, y) = ${quad2(a, 2 * b, c)}$ et $\varphi$ sa forme polaire.

**Calculer $\varphi(u, v)$** pour $u = ${vec(u)}$ et $v = ${vec(v)}$.`,
answer: String(s), placeholder: 'Un entier',
hint1: 'Écris d\'abord la matrice symétrique de $q$ : attention au coefficient de $xy$.', hint2: r`Si $u = (x_1, y_1)$ et $v = (x_2, y_2)$, le terme $${lin([2 * b], ['xy'])}$ de $q$ donne $${lin([b], [`(x_1y_2 + x_2y_1)`])}$ dans $\varphi(u, v)$.`,
solution: r`La matrice de $q$ est $${mat([[a, b], [b, c]])}$ : le coefficient de $xy$ se partage en deux.

$$\varphi(u, v) = ${mat([u])}${mat([[a, b], [b, c]])}${col(v)} = ${mat([u])}${col([a * v[0] + b * v[1], b * v[0] + c * v[1]])} = ${s}.$$

**Contrôle.** $\frac{1}{2}\big(q(u + v) - q(u) - q(v)\big)$ donne le même résultat.`
});
};
const completerOrtho = () => {
const [b, n] = pick([[[[1, 2, 2], [2, 1, -2], [2, -2, 1]], 3], [[[2, 3, 6], [3, -6, 2], [6, 2, -3]], 7], [[[1, 8, 4], [4, -4, 7], [8, 1, -4]], 9]]), p = melange([0, 1, 2]), e = melange(b).map((v) => p.map((k) => v[k]));
const [u, v] = e, w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map((x) => x / n), s = pick([1, -1]), z = w.map((x) => s * x);
return exo({
title: 'Compléter une matrice orthogonale', skill: 'Utiliser l\'orthogonalité des colonnes et le déterminant',
statement: r`La matrice $M = \dfrac{1}{${n}}${mat([0, 1, 2].map((i) => [u[i], v[i], 'abc'[i]]))}$ est orthogonale, de déterminant $${s}$.

**Donner $(a ; b ; c)$.**`,
answer: rep(z), placeholder: '(a ; b ; c)',
hint1: 'Les colonnes d\'une matrice orthogonale sont deux à deux orthogonales, de norme $1$.', hint2: r`Il n'y a que deux possibilités, opposées l'une de l'autre. Le signe du déterminant permet de choisir.`,
solution: r`On cherche $(a, b, c)$ orthogonal aux deux premières colonnes, avec $a^2 + b^2 + c^2 = ${n * n}$. Les deux solutions sont $${vec(w)}$ et $${vec(w.map((x) => -x))}$.

Le produit vectoriel des deux premières colonnes donne la troisième quand $\det(M) = 1$ : c'est $${vec(w)}$. Ici $\det(M) = ${s}$, donc $(a ; b ; c) = ${cpl(z)}$.

**Contrôle.** La première ligne est aussi de norme $1$ : $${[u[0], v[0], z[0]].map((x) => x * x).join(' + ')} = ${n * n}$.`
});
};
const axeSymetrie = () => {
let p, q; do { p = rnd(1, 4); q = rnd(-4, 4, [0]); } while (G.gcd(p, Math.abs(q)) > 1 || p === Math.abs(q));
const N = p * p + q * q, g = G.gcd(G.gcd(Math.abs(p * p - q * q), Math.abs(2 * p * q)), N), a = (p * p - q * q) / g, b = 2 * p * q / g, n = N / g;
return exo({
title: 'Axe d\'une réflexion du plan', skill: 'Trouver les vecteurs invariants d\'une réflexion',
statement: r`Dans $\mathbb{R}^2$ euclidien canonique, la matrice $S = \dfrac{1}{${n}}${mat([[a, b], [b, -a]])}$ est celle d'une réflexion.

Son axe a pour équation $y = mx$. **Que vaut $m$ ?**

*Écrire un entier ou une fraction irréductible.*`,
answer: qa(q, p), placeholder: 'Entier ou fraction',
hint1: 'Quels vecteurs une réflexion laisse-t-elle invariants ?', hint2: r`Résous $SX = X$ : les deux équations obtenues sont proportionnelles, une seule suffit.`,
solution: r`L'axe est l'ensemble des vecteurs invariants. La première ligne de $SX = X$ s'écrit $\dfrac{${lin([a, b], XYZ)}}{${n}} = x$, soit $${lin([b], ['y'])} = ${lin([n - a], ['x'])}$.

Donc $y = \dfrac{${n - a}}{${b}}x`.replace(/\\dfrac\{(\d+)\}\{-(\d+)\}x$/, (_, x, y) => r`-\dfrac{${x}}{${y}}x`) + r`$, c'est-à-dire $m = ${ff(q, p)}$.

**Contrôle.** L'image de $${vec([p, q])}$ par $S$ est bien $${vec([p, q])}$.`
});
};
const composeSym = () => {
let a, b, k; do { a = rnd(0, 11); b = rnd(0, 11, [a]); k = b - a; } while (Math.abs(k) === 6);
k = ((k + 5) % 12 + 12) % 12 - 5;
const ang = (n) => { const g = G.gcd(n, 12), x = n / g, y = 12 / g, t = `${x === 1 ? '' : x}\\pi`; return n ? (y === 1 ? t : `\\frac{${t}}{${y}}`) : '0'; };
return exo({
title: 'Composée de deux réflexions', skill: 'Reconnaître une rotation et calculer son angle',
statement: r`Dans le plan euclidien orienté, on note $s_1$ la réflexion d'axe $D_1$ et $s_2$ la réflexion d'axe $D_2$. Les droites $D_1$ et $D_2$ font avec l'axe des abscisses les angles $${ang(a)}$ et $${ang(b)}$.

$s_2 \circ s_1$ est la rotation d'angle $\theta = \dfrac{k\pi}{6}$, avec $\theta \in {]-\pi ; \pi]}$. **Donner l'entier $k$.**`,
answer: String(k), placeholder: 'Un entier relatif',
hint1: r`La matrice de la réflexion dont l'axe fait un angle $\alpha$ avec l'axe des abscisses est $S_{2\alpha}$.`, hint2: r`$S_{\beta}S_{\alpha} = R_{\beta - \alpha}$ : l'angle de la rotation est le **double** de l'angle entre les deux axes.`,
solution: r`Les matrices de $s_1$ et $s_2$ sont $S_\alpha$ et $S_\beta$, où $\alpha$ et $\beta$ sont les doubles des angles des axes : $\alpha = ${ang(2 * a)}$ et $\beta = ${ang(2 * b)}$.

$S_\beta S_\alpha = R_{\beta - \alpha}$, et $\beta - \alpha = \dfrac{${b - a}\pi}{6}$.

${b - a === k ? r`Cet angle est déjà dans $]-\pi ; \pi]$, donc $k = ${k}$.` : r`On ${b - a > 0 ? 'retire' : 'ajoute'} $2\pi$ pour revenir dans $]-\pi ; \pi]$ : $k = ${k}$.`}

Attention à l'ordre : $s_1 \circ s_2$ est la rotation d'angle opposé.`
});
};
const defPos2 = () => {
let b, c, q, ans, sol;
if (Math.random() < 0.5) {
const d = rnd(2, 6), [x, y] = pick([[1, d * d], [d * d, 1], [d, d], ...[2, 3, 4].filter((k) => d * d % k === 0).map((k) => [k, d * d / k])]);
q = `${lin([x], ['x^2'])} + 2txy + ${lin([y], ['y^2'])}`; ans = `]-${d};${d}[`;
sol = r`La matrice est $${mat([[x, 't'], ['t', y]])}$. On a $\Delta_1 = ${x} > 0$ et $\Delta_2 = ${x * y} - t^2$.

$\Delta_2 > 0$ équivaut à $t^2 < ${d * d}$, c'est-à-dire $t \in {]-${d} ; ${d}[}$.

Pour $t = ${d}$, la forme est encore positive, mais elle s'annule sur une droite : les bornes sont exclues.`;
} else {
c = rnd(1, 4); b = rnd(-6, 6, [0]); if (b * b % c) return defPos2();
const m = b * b / c;
q = `tx^2 ${b < 0 ? '-' : '+'} ${2 * Math.abs(b)}xy + ${lin([c], ['y^2'])}`; ans = `]${m};+∞[`;
sol = r`La matrice est $${mat([['t', b], [b, c]])}$. Il faut $\Delta_1 = t > 0$ et $\Delta_2 = ${lin([c], ['t'])} - ${b * b} > 0$.

La seconde condition donne $t > ${m}$, et elle entraîne la première. L'ensemble cherché est $]${m} ; +\infty[$.

Pour $t = ${m}$, la forme est encore positive, mais elle s'annule sur une droite : la borne est exclue.`;
}
return exo({
title: 'Définie positive selon un paramètre', skill: 'Appliquer le critère de Sylvester en taille 2', answerType: 'intervalle',
statement: r`Pour $t \in \mathbb{R}$, on considère la forme quadratique $q(x, y) = ${q}$ sur $\mathbb{R}^2$.

**Pour quelles valeurs de $t$ est-elle définie positive ?**

*Écrire un intervalle, par exemple ]-1 ; 4] ou ]2 ; +∞[.*`,
answer: ans, placeholder: 'Un intervalle',
hint1: 'Écris la matrice de $q$, puis ses deux mineurs principaux.', hint2: r`$\begin{pmatrix} a & b \\ b & c \end{pmatrix}$ est définie positive si et seulement si $a > 0$ et $ac - b^2 > 0$.`, solution: sol
});
};
const ellipseFigure = () => {
const [p, q] = pick([[1, 0], [1, 0], [1, 1], [1, 1], [1, -1], [2, 1], [1, 2], [1, -2], [2, -1]]), n = p * p + q * q, m = n > 2 ? 2 : n > 1 ? 4 : 5; let s, t; do { s = rnd(1, m); t = rnd(1, m, [s]); } while (Math.max(s, t) * Math.max(Math.abs(p), Math.abs(q)) > 5 || Math.max(s, t) / Math.min(s, t) > 3);
const A = [s * p, s * q], B = [-t * q, t * p], g = G.gcd(s * s, t * t), f = pick([1, 1, 2]), k = f * n * s * s * t * t / g, la = f * t * t / g, lb = f * s * s / g, sol = [la, lb].sort((x, y) => x - y);
const M = Math.max(2, Math.ceil(Math.max(s, t) * Math.sqrt(n))), P = plan(-M, M, -M, M, Math.min(30, 150 / M), 14, 12);
const pts = [...Array(72)].map((_, i) => { const x = Math.cos(i * Math.PI / 36), y = Math.sin(i * Math.PI / 36); return `${R2(P.X(x * A[0] + y * B[0]))},${R2(P.Y(x * A[1] + y * B[1]))}`; }).join(' ');
const fig = svg(P.w, P.h, `Quadrillage d'unité 1. Une ellipse de centre l'origine a pour sommets les points ${vec(A)}, ${vec(B)} et leurs symétriques par rapport à l'origine.`,
P.body + `<polygon points="${pts}" fill="${BLUE}" fill-opacity="0.08" stroke="${BLUE}" stroke-width="2.4"/>` + [A, B].map((v) => L(P.X(-v[0]), P.Y(-v[1]), P.X(v[0]), P.Y(v[1]), { c: SOFT, w: 1.4, d: '5 4' }) + dot(P.X(v[0]), P.Y(v[1]), RED) + dot(P.X(-v[0]), P.Y(-v[1]), RED)).join(''));
return exo({
title: 'Lire des valeurs propres sur une ellipse', skill: 'Relier les demi-axes d\'une ellipse aux valeurs propres',
statement: r`Soit $q$ une forme quadratique sur $\mathbb{R}^2$ euclidien. L'ellipse d'équation $q(x, y) = ${k}$ est tracée ci-dessous, avec ses quatre sommets.${fig}**Donner les valeurs propres de la matrice de $q$, dans l'ordre croissant.**

*Écrire par exemple (2 ; 7).*`,
answer: rep(sol), placeholder: '(λ₁ ; λ₂)',
hint1: 'Les axes de l\'ellipse sont dirigés par des vecteurs propres : chaque sommet est un vecteur propre.', hint2: r`Si $X$ est un vecteur propre associé à $\lambda$, alors $q(X) = \lambda\|X\|^2$. Ici, $q(X) = ${k}$ pour chaque sommet.`,
solution: r`Un sommet $X$ est un vecteur propre, donc $q(X) = \lambda\|X\|^2 = ${k}$.

• Pour $X = ${vec(A)}$ : $\|X\|^2 = ${n * s * s}$, donc $\lambda = \dfrac{${k}}{${n * s * s}} = ${la}$.

• Pour $X = ${vec(B)}$ : $\|X\|^2 = ${n * t * t}$, donc $\lambda = \dfrac{${k}}{${n * t * t}} = ${lb}$.

Dans l'ordre croissant : $${cpl(sol)}$. Le grand axe correspond à la **plus petite** valeur propre.`
});
};
const signature3 = () => {
let a, b, c, p, u, v, C; const S6 = ['x^2', 'y^2', 'z^2', 'xy', 'xz', 'yz'];
do {
a = pick([1, 1, -1, 2, -2]); b = pick([1, -1, 1, -1, 2, -3]); c = pick([0, 1, -1, 2, -2, 3]); p = rnd(-2, 2, [0]); u = rnd(-2, 2); v = rnd(-2, 2, [0]);
C = [a, a * p * p + b, a * u * u + b * v * v + c, 2 * a * p, 2 * a * u, 2 * a * p * u + 2 * b * v];
} while (grand([C]) > 12 || !C[5]);
const sg = [a, b, c], s = sg.filter((x) => x > 0).length, t = sg.filter((x) => x < 0).length, l1 = lin([1, p, u], XYZ), l2 = lin([1, v], ['y', 'z']);
return exo({
title: 'Signature d\'une forme à trois variables', skill: 'Conduire une réduction de Gauss complète',
statement: r`Sur $\mathbb{R}^3$, soit
$$q(x, y, z) = ${lin(C, S6)}.$$

**Donner sa signature $(s ; t)$.**

*$s$ est le nombre de carrés à coefficient strictement positif, $t$ celui des carrés à coefficient strictement négatif.*`,
answer: rep([s, t]), placeholder: '(s ; t)',
hint1: 'Applique la méthode de Gauss en commençant par regrouper tous les termes qui contiennent $x$.', hint2: r`Le premier carré est $${lin([a], [`(${l1})^2`])}$. Développe-le et retranche-le de $q$ : il ne reste que $y$ et $z$.`,
solution: r`**Termes en $x$.** On les regroupe dans $${lin([a], [`(${l1})^2`])}$. Le reste est
$$${lin([b, b * v * v + c, 2 * b * v], ['y^2', 'z^2', 'yz'])}.$$

**Termes en $y$.** Ce reste s'écrit $${lin([b, c], [`(${l2})^2`, 'z^2'])}$. Donc
$$q = ${lin([a, b, c], [`(${l1})^2`, `(${l2})^2`, 'z^2'])}.$$

Les formes linéaires utilisées sont indépendantes, car elles sont échelonnées. Les coefficients sont $${(c ? sg : [a, b]).join('$, $')}$ : la signature est $${cpl([s, t])}$.${c ? '' : r` Le rang est $2$ : la forme est dégénérée.`}`
});
};
const defPos3 = () => {
let a, c, d, e, R; do { a = rnd(1, 5); c = rnd(1, 6); e = rnd(1, 5); d = rnd(-3, 3, [0]); R = a * (c * e - d * d) / e; } while (R < 1 || !Number.isInteger(Math.sqrt(R)));
const m = Math.sqrt(R), D = a * (c * e - d * d);
return exo({
title: 'Critère de Sylvester avec un paramètre', skill: 'Appliquer le critère de Sylvester en taille 3', answerType: 'intervalle',
statement: r`Pour $t \in \mathbb{R}$, soit $A = ${mat([[a, 't', 0], ['t', c, d], [0, d, e]])}$.

**Pour quelles valeurs de $t$ la matrice $A$ est-elle définie positive ?**

*Écrire un intervalle, par exemple ]-1 ; 4] ou ]2 ; +∞[.*`,
answer: `]-${m};${m}[`, placeholder: 'Un intervalle',
hint1: r`Calcule les trois mineurs principaux $\Delta_1$, $\Delta_2$ et $\Delta_3 = \det(A)$.`, hint2: r`Il faut $\Delta_1 > 0$, $\Delta_2 > 0$ **et** $\Delta_3 > 0$ : compare les deux conditions obtenues sur $t^2$.`,
solution: r`$\Delta_1 = ${a} > 0$.

$\Delta_2 = ${a * c} - t^2$ : il faut $t^2 < ${a * c}$.

$\Delta_3 = ${a === 1 ? '' : a + ' \\times '}(${c} \times ${e} - ${par(d)}^2) - t \times ${lin([e], ['t'])} = ${D} - ${lin([e], ['t^2'])}$ : il faut $t^2 < ${R}$.

Comme $${R} < ${a * c}$, la troisième condition entraîne la deuxième. Donc $A$ est définie positive si et seulement si $t \in {]-${m} ; ${m}[}$.`
});
};
const troisiemePropre = () => {
let u, v, w, l; do { [u, v, w] = triple(); } while (!w[0] || w[1] % w[0] || w[2] % w[0] || !w[1] && !w[2]);
w = w.map((x) => x / w[0]); l = melange([-3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 3);
return exo({
title: 'Troisième direction propre d\'une matrice symétrique', skill: 'Utiliser l\'orthogonalité des sous-espaces propres',
statement: r`Une matrice $S \in \mathcal{M}_3(\mathbb{R})$ **symétrique** a pour valeurs propres $${l[0]}$, $${l[1]}$ et $${l[2]}$.

Le vecteur $u = ${vec(u)}$ est propre pour $${l[0]}$ et $v = ${vec(v)}$ est propre pour $${l[1]}$. Il existe un vecteur propre pour $${l[2]}$ de la forme $w = (1, b, c)$.

**Donner $(b ; c)$.**`,
answer: rep(w.slice(1)), placeholder: '(b ; c)',
hint1: 'La matrice elle-même n\'est pas donnée : on n\'en a pas besoin. Quelle propriété du théorème spectral peut servir ?', hint2: r`Les sous-espaces propres d'une matrice symétrique réelle sont deux à deux orthogonaux : $w$ est orthogonal à $u$ et à $v$.`,
solution: r`$S$ est symétrique réelle et ses trois valeurs propres sont distinctes : les vecteurs propres associés sont deux à deux orthogonaux. Donc
$$\begin{cases} \langle w, u \rangle = ${lin(u, ['', 'b', 'c'])} = 0 \\ \langle w, v \rangle = ${lin(v, ['', 'b', 'c'])} = 0 \end{cases}$$

On trouve $b = ${w[1]}$ et $c = ${w[2]}$.

Sans l'hypothèse « symétrique », on ne pourrait rien dire de cette troisième direction.`
});
};
const CONIQUES = ['Une ellipse.', 'Une hyperbole.', 'Deux droites parallèles.', 'L\'ensemble vide.'];
const racF = (n, d) => { const g = G.gcd(n, d), a = Math.sqrt(n / g), b = Math.sqrt(d / g); return Number.isInteger(a) && Number.isInteger(b) ? ff(a, b) : r`\sqrt{${ff(n, d)}}`; };
const natureConique = () => {
const cas = rnd(0, 3), k = rnd(1, 9); let a, b, c;
for (;;) {
a = rnd(-6, 6, [0]); c = rnd(-6, 6, [0]); b = rnd(-5, 5, [0]); const d = a * c - b * b;
if ([d > 0 && a > 0, d < 0, d === 0 && a > 0, d > 0 && a < 0][cas]) break;
}
const d = a * c - b * b, tr = a + c;
return qcm({
title: 'Nature d\'une conique', skill: 'Reconnaître une conique avec le signe des valeurs propres',
statement: r`Dans le plan euclidien, on considère l'ensemble $\mathcal{C}$ d'équation $${quad2(a, 2 * b, c)} = ${k}$.

**Quelle est sa nature ?**`,
options: [CONIQUES[cas], ...CONIQUES.filter((_, i) => i !== cas)],
explanations: ['', ...[
r`Avec un second membre positif, une ellipse demande deux valeurs propres strictement positives. Or ${cas === 3 ? r`la trace de la matrice, qui est leur somme, vaut $${tr}$` : r`le déterminant de la matrice, qui est leur produit, vaut $${d}$`}.`,
r`Une hyperbole demande deux valeurs propres de signes contraires, donc un déterminant strictement négatif. Celui de la matrice vaut $${d}$.`,
r`Deux droites parallèles demandent une valeur propre nulle, donc un déterminant nul. Celui de la matrice vaut $${d}$.`,
cas === 1 ? r`Le déterminant de la matrice vaut $${d}$ : le premier membre prend des valeurs positives et des valeurs négatives. Peut-il être égal à $${k}$ ?` : r`Pour $y = 0$, le premier membre vaut $${lin([a], ['x^2'])}$ : il peut être égal à $${k}$, donc l'ensemble contient des points.`
].filter((_, i) => i !== cas)],
hint1: 'Écris la matrice de la forme quadratique et étudie le signe de ses valeurs propres.', hint2: 'Le déterminant est le produit des valeurs propres et la trace est leur somme : leurs signes suffisent. N\'oublie pas le second membre.',
solution: r`La matrice est $${mat([[a, b], [b, c]])}$, de déterminant $${par(a)} \times ${par(c)} - ${par(b)}^2 = ${d}$ et de trace $${tr}$.

${[r`Le produit et la somme des valeurs propres sont strictement positifs : $\lambda > 0$ et $\mu > 0$. Dans une base orthonormée de vecteurs propres, l'équation est $\lambda X^2 + \mu Y^2 = ${k}$, avec $${k} > 0$ : c'est une ellipse.`,
    r`Le produit des valeurs propres est strictement négatif : elles sont de signes contraires. Dans une base orthonormée de vecteurs propres, l'équation est $\lambda X^2 + \mu Y^2 = ${k}$, avec $${k} \neq 0$ : c'est une hyperbole.`,
    r`Le déterminant est nul : une valeur propre est nulle et l'autre est la trace, $${tr}$. L'équation devient $${lin([tr], ['X^2'])} = ${k}$, soit $X = ${racF(k, tr)}$ ou $X = -${racF(k, tr)}$ : ce sont deux droites parallèles.`,
    r`Le produit des valeurs propres est strictement positif et leur somme est strictement négative : elles sont toutes les deux strictement négatives. Le premier membre est donc toujours négatif ou nul, et ne vaut jamais $${k}$ : l'ensemble est vide.`][cas]}`
});
};
const manqueSym = () => manque([
{ s: r`$A$ est une matrice symétrique de $\mathcal{M}_n(\mathbb{K})$.`, c: r`$A$ est diagonalisable.`, h: [r`Les coefficients de $A$ sont réels.`, r`$A$ est inversible.`, r`$\chi_A$ est scindé.`, r`$\text{tr}(A) = 0$.`],
f: [
r`$\begin{pmatrix} 2 & i \\ i & 0 \end{pmatrix}$ est symétrique, de déterminant $1$, et sa seule valeur propre est $1$ : est-elle égale à $I_2$ ?`,
r`Sur $\mathbb{C}$, $\chi_A$ est toujours scindé. $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, avec $\chi_A = X^2$, mais elle n'est pas nulle.`,
r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, de trace nulle et de carré nul, sans être nulle : elle n'est pas diagonalisable.`
], p: r`Le théorème spectral demande une matrice symétrique **réelle**.

La matrice complexe $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, de trace nulle, et $\chi_A = X^2$ est scindé. Pourtant elle est nilpotente et non nulle, donc non diagonalisable. En lui ajoutant $I_2$, on obtient une matrice symétrique inversible et non diagonalisable.` },
{ s: r`Dans une base $\mathcal{B}$ d'un espace euclidien, la matrice de l'endomorphisme $u$ est symétrique.`, c: r`$u$ est un endomorphisme symétrique : $u^{\ast} = u$.`, h: [r`La base $\mathcal{B}$ est orthonormée.`, r`Cette matrice est diagonale.`, r`$u$ est diagonalisable.`, r`$u$ est bijectif.`],
f: [
r`Une matrice diagonale dit seulement que $\mathcal{B}$ est formée de vecteurs propres : rien n'assure qu'ils soient orthogonaux.`,
r`$u$ peut être diagonalisable avec des sous-espaces propres qui ne sont pas orthogonaux : regarde plutôt la base $\mathcal{B}$.`,
r`Être bijectif ne dit rien de l'adjoint. Dans quelles bases la matrice de $u^{\ast}$ est-elle la transposée de celle de $u$ ?`
], p: r`La matrice de $u^{\ast}$ est la transposée de celle de $u$ seulement dans une base orthonormée.

Contre-exemple : dans la base $\big((1, 0), (1, 1)\big)$ de $\mathbb{R}^2$, soit $u$ de matrice $\text{diag}(1, 2)$. Cette matrice est diagonale et $u$ est bijectif et diagonalisable. Mais dans la base canonique, la matrice de $u$ est $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, qui n'est pas symétrique.` },
{ s: r`$q = \ell_1^2 + \ell_2^2 - \ell_3^2$, où $\ell_1, \ell_2, \ell_3$ sont des formes linéaires sur $\mathbb{R}^3$.`, c: r`la signature de $q$ est $(2, 1)$.`, h: [r`$(\ell_1, \ell_2, \ell_3)$ est une famille libre.`, r`Les formes $\ell_1, \ell_2, \ell_3$ sont non nulles.`, r`Les formes $\ell_1, \ell_2, \ell_3$ sont deux à deux distinctes.`, r`$q$ n'est pas nulle.`],
f: [
r`Les formes $x$, $y$ et $x + y$ sont non nulles, mais $x^2 + y^2 - (x + y)^2 = -2xy$ est de signature $(1, 1)$.`,
r`Les formes $x$, $y$ et $x + y$ sont deux à deux distinctes, mais $x^2 + y^2 - (x + y)^2 = -2xy$ est de signature $(1, 1)$.`,
r`$x^2 + y^2 - (x + y)^2 = -2xy$ n'est pas nulle, et sa signature est $(1, 1)$. Quelle relation y a-t-il entre $x$, $y$ et $x + y$ ?`
], p: r`La signature se lit sur une somme de carrés de formes **indépendantes**.

Contre-exemple : $x^2 + y^2 - (x + y)^2 = -2xy$. Les trois formes sont non nulles et distinctes et $q \neq 0$, mais la signature est $(1, 1)$, car $-2xy = \frac{1}{2}(x - y)^2 - \frac{1}{2}(x + y)^2$.` },
{ s: r`$A$ et $B$ sont deux matrices symétriques réelles de taille $n$.`, c: r`il existe $P$ inversible telle que $\,{}^tPAP$ et $\,{}^tPBP$ soient diagonales.`, h: [r`$A$ est définie positive.`, r`$A$ est inversible.`, r`$\det(A) < 0$.`, r`$A$ et $B$ sont diagonalisables.`],
f: [
r`$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ est inversible, mais elle ne définit pas de produit scalaire. Avec $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, aucune matrice $P$ ne convient.`,
r`$A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ est de déterminant $-1$, et avec $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, aucune matrice $P$ ne convient.`,
r`Deux matrices symétriques réelles sont toujours diagonalisables, mais pas forcément avec la même matrice $P$ : cela n'apporte rien.`
], p: r`C'est la réduction simultanée : $A$ définit un produit scalaire, et on applique le théorème spectral à $B$ pour ce produit scalaire.

Deux matrices symétriques réelles sont toujours diagonalisables : cela n'apporte rien. Pour $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, inversible de déterminant $-1$, et $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, une telle matrice $P$ n'existe pas.` },
{ s: r`$A$ est une matrice symétrique réelle de taille $2$ et $\det(A) > 0$.`, c: r`$A$ est définie positive.`, h: [r`$\text{tr}(A) > 0$.`, r`$A$ est inversible.`, r`$A$ est diagonalisable dans une base orthonormée.`, r`Les deux valeurs propres de $A$ sont de même signe.`],
f: [
r`C'est déjà vrai, puisque $\det(A) > 0$. Cela n'écarte pas $-I_2$, de déterminant $1$.`,
r`C'est vrai pour toute matrice symétrique réelle : cela n'écarte pas $-I_2$, de déterminant $1$.`,
r`C'est déjà donné par $\det(A) > 0$, produit des deux valeurs propres. Il reste à savoir lequel des deux signes.`
], p: r`Le produit des valeurs propres est positif, donc elles sont de même signe. Si leur somme est positive, elles sont toutes les deux strictement positives.

Les autres réponses sont déjà vraies : elles ne permettent pas d'écarter $-I_2$, dont le déterminant est $1$ et qui est définie négative.` }
], 'Quel théorème donne cette conclusion ? Vérifie chacune de ses hypothèses.', 'Élimine les réponses déjà vraies d\'après l\'énoncé, puis celles qui ont un contre-exemple de taille $2$.');
const SYM_VRAI = [
propo(r`Pour toute matrice $M \in \mathcal{M}_n(\mathbb{R})$, la matrice $\,{}^tMM$ est diagonalisable.`, true, r`Elle est symétrique réelle : le théorème spectral s'applique.`),
propo(r`Si $A$ est symétrique et orthogonale, alors $A^2 = I_n$.`, true, r`$A^2 = \,{}^tAA = I_n$.`),
propo(r`Une matrice symétrique réelle nilpotente est nulle.`, true, r`Elle est diagonalisable et sa seule valeur propre est $0$.`),
propo(r`Le produit de deux matrices orthogonales est orthogonal.`, true, r`$\,{}^t(MN)MN = \,{}^tN(\,{}^tMM)N = \,{}^tNN = I_n$.`),
propo(r`Si $A$ est définie positive, alors ses coefficients diagonaux sont strictement positifs.`, true, r`Le coefficient $a_{ii}$ est la valeur de $\,{}^tXAX$ pour le vecteur $X = e_i$, qui n'est pas nul.`)
];
const SYM_FAUX = [
propo(r`Si tous les coefficients de $A$ sont positifs, alors $A$ est positive.`, false, r`$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ a pour valeurs propres $3$ et $-1$.`),
propo(r`Toute matrice de déterminant $1$ est orthogonale.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour déterminant $1$, mais ses colonnes ne sont pas orthogonales.`),
propo(r`Le produit de deux matrices symétriques est symétrique.`, false, r`$\,{}^t(AB) = BA$ : il faut que $A$ et $B$ commutent. Par exemple, $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}$.`),
propo(r`Toute matrice orthogonale est diagonalisable sur $\mathbb{R}$.`, false, r`La rotation $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ n'a pas de valeur propre réelle.`),
propo(r`Une matrice dont les colonnes sont deux à deux orthogonales et non nulles est orthogonale.`, false, r`Il faut aussi des colonnes de norme $1$ : $2I_n$ ne convient pas.`)
];
const jugerSym = () => juger({
titre: 'Matrices symétriques et orthogonales : juger des affirmations', competence: 'Ne pas confondre symétrique, orthogonale et positive', sujet: r`Soit $n \ge 2$ et $A, B \in \mathcal{M}_n(\mathbb{R})$. Les mots « positive » et « définie positive » ne concernent que des matrices symétriques.`,
vrai: SYM_VRAI, faux: SYM_FAUX, indice: r`Teste chaque affirmation sur des matrices de taille $2$ : une rotation, une matrice diagonale, une matrice triangulaire.`, indice2: r`Symétrique : $\,{}^tA = A$. Orthogonale : $\,{}^tAA = I_n$. Positive : valeurs propres positives.`
});
const ordreSym = () => pick([
() => preuve('sous-espaces propres orthogonaux', r`Soit $u$ un endomorphisme symétrique, $x$ et $y$ deux vecteurs propres associés à des valeurs propres distinctes $\lambda$ et $\mu$. On veut démontrer que $\langle x, y \rangle = 0$.`, [
r`Par hypothèse, $u(x) = \lambda x$ et $u(y) = \mu y$. On part de $\lambda\langle x, y \rangle = \langle u(x), y \rangle$.`,
r`Comme $u$ est symétrique, on fait passer $u$ de l'autre côté : $\langle u(x), y \rangle = \langle x, u(y) \rangle$.`,
r`Ce dernier produit scalaire vaut $\langle x, \mu y \rangle = \mu\langle x, y \rangle$.`,
r`En rapprochant le début et la fin de ce calcul, $(\lambda - \mu)\langle x, y \rangle = 0$.`,
r`Comme $\lambda \neq \mu$, on conclut : $\langle x, y \rangle = 0$.`
], r`On calcule la même quantité de deux façons, en faisant agir $u$ à gauche puis à droite.`),
() => preuve('l\'orthogonal d\'un sous-espace stable', r`Soit $u$ un endomorphisme symétrique et $F$ un sous-espace stable par $u$. On veut démontrer que $F^{\perp}$ est stable par $u$.`, [
r`Soit $y \in F^{\perp}$. Il faut montrer que $u(y)$ est orthogonal à tout vecteur de $F$.`,
r`On prend donc $x \in F$ quelconque. Comme $u$ est symétrique, $\langle x, u(y) \rangle = \langle u(x), y \rangle$.`,
r`Or $F$ est stable par $u$, donc le vecteur $u(x)$ qui vient d'apparaître est dans $F$.`,
r`Comme $y \in F^{\perp}$ et $u(x) \in F$, ce produit scalaire est nul : $\langle x, u(y) \rangle = 0$.`,
r`C'est vrai pour tout $x \in F$ : $u(y) \in F^{\perp}$, et $F^{\perp}$ est stable.`
], r`C'est l'étape qui permet la récurrence dans la preuve du théorème spectral.`),
() => preuve('définie positive et valeurs propres', r`Soit $A$ symétrique réelle dont toutes les valeurs propres $\lambda_1, \dots, \lambda_n$ sont strictement positives. On veut démontrer que $\,{}^tXAX > 0$ pour tout $X \neq 0$.`, [
r`D'après le théorème spectral, $A = PD\;{}^tP$, avec $P$ orthogonale et $D = \text{diag}(\lambda_1, \dots, \lambda_n)$.`,
r`Soit $X \neq 0$. Avec cette matrice $P$, on pose $Y = \,{}^tPX$ : comme $\,{}^tP$ est inversible, $Y \neq 0$.`,
r`On remplace $A$ et $\,{}^tPX$ dans $\,{}^tXAX$ : $\,{}^tXAX = \,{}^tYDY = \lambda_1y_1^2 + \dots + \lambda_ny_n^2$.`,
r`Dans cette somme, tous les termes sont positifs, et l'un au moins est strictement positif, car $Y \neq 0$ et les $\lambda_i$ sont strictement positifs.`,
r`Donc cette somme est strictement positive : $\,{}^tXAX > 0$.`
], r`Changer de base orthonormée transforme une forme quadratique en somme de carrés, sans changer le signe de ses valeurs.`),
() => preuve('valeurs propres d\'une isométrie', r`Soit $u$ une isométrie d'un espace euclidien et $\lambda$ une valeur propre réelle de $u$. On veut démontrer que $\lambda = 1$ ou $\lambda = -1$.`, [
r`Soit $x \neq 0_E$ un vecteur propre associé : $u(x) = \lambda x$.`,
r`On prend la norme des deux membres de cette égalité : $\|u(x)\| = |\lambda|\,\|x\|$.`,
r`Mais $u$ est une isométrie, donc le membre de gauche vaut $\|x\|$ : $\|x\| = |\lambda|\,\|x\|$.`,
r`Comme $\|x\| \neq 0$, on simplifie : $|\lambda| = 1$, donc $\lambda = 1$ ou $\lambda = -1$.`
], r`Une isométrie peut aussi n'avoir aucune valeur propre réelle : c'est le cas d'une rotation du plan d'angle $\frac{\pi}{2}$.`)
])();
const racineCarree = () => {
const [p, q] = pick([[1, 1], [1, -1], [1, 2], [2, 1], [1, -2], [2, -1]]), n = p * p + q * q; let l, m;
do { l = rnd(1, 9); m = rnd(1, 9, [l]); } while ((l - m) % n);
const f = (x, y) => [[(x * p * p + y * q * q) / n, (x - y) * p * q / n], [(x - y) * p * q / n, (x * q * q + y * p * p) / n]], R = f(l, m), S = f(l * l, m * m);
return exo({
title: 'Racine carrée d\'une matrice définie positive', skill: 'Utiliser le théorème spectral pour résoudre R² = S',
statement: r`Soit $S = ${mat(S)}$. Il existe une unique matrice $R$ symétrique **définie positive** telle que $R^2 = S$. On note $R = \begin{pmatrix} a & b \\ b & d \end{pmatrix}$.

**Donner $(a ; b ; d)$.**`,
answer: rep([R[0][0], R[0][1], R[1][1]]), placeholder: '(a ; b ; d)',
hint1: 'Diagonalise $S$ dans une base orthonormée.', hint2: r`Si $S = PD\;{}^tP$, alors $R = P\Delta\;{}^tP$, où $\Delta$ est diagonale et contient les racines carrées des valeurs propres.`,
solution: r`$\chi_S = ${lin([1, -(l * l + m * m), l * l * m * m], DEG2)}$ : les valeurs propres de $S$ sont $${l * l}$ et $${m * m}$. Elles sont associées à $u = ${vec([p, q])}$ et $v = ${vec([-q, p])}$, qui sont orthogonaux.

$R$ doit avoir les mêmes vecteurs propres, avec les valeurs propres **positives** $${l}$ et $${m}$. En divisant $u$ et $v$ par leur norme $\sqrt{${n}}$ :
$$R = \frac{1}{${n}}${mat([[p, -q], [q, p]])}${mat([[l, 0], [0, m]])}${mat([[p, q], [-q, p]])} = ${mat(R)}.$$

**Contrôle.** La trace de $R$ est $${l + m}$, son déterminant est $${l * m}$, et le calcul de $R^2$ redonne $S$.`
});
};
const axeRotation = () => {
let p, b, c, N, M, g;
do {
p = rnd(-2, 2); b = rnd(-2, 2); c = rnd(-2, 2); N = p * p + 1 + b * b + c * c;
M = [[p * p + 1 - b * b - c * c, 2 * (b - p * c), 2 * (c + p * b)], [2 * (b + p * c), p * p - 1 + b * b - c * c, 2 * (b * c - p)], [2 * (c - p * b), 2 * (b * c + p), p * p - 1 - b * b + c * c]];
g = M.flat().reduce((x, y) => G.gcd(x, Math.abs(y)), N);
} while (!b && !c || N / g > 9);
M = M.map((l) => l.map((x) => x / g)); N /= g;
const tr = M[0][0] + M[1][1] + M[2][2], cs = ff(tr - N, 2 * N), R = M.map((l, i) => l.map((x, j) => x - (i === j ? N : 0)));
return exo({
title: 'Axe d\'une rotation de l\'espace', skill: 'Chercher les vecteurs invariants d\'une rotation',
statement: r`La matrice $M = ${N > 1 ? r`\dfrac{1}{${N}}` : ''}${mat(M)}$ est orthogonale, de déterminant $1$ : c'est celle d'une rotation de l'espace.

Son axe est dirigé par un vecteur de la forme $(1, b, c)$. **Donner $(b ; c)$.**`,
answer: rep([b, c]), placeholder: '(b ; c)',
hint1: 'L\'axe d\'une rotation est formé des vecteurs invariants.', hint2: N > 1 ? r`Résous $MX = X$, c'est-à-dire $(${N}M)X = ${N}X$, avec $X = (1, b, c)$ : deux équations suffisent.` : r`Résous $MX = X$ avec $X = (1, b, c)$ : deux équations suffisent.`,
solution: r`On résout $MX = X$ avec $X = (1, b, c)$${N > 1 ? `, après avoir multiplié par $${N}$` : ''}. En regroupant tout à gauche, les trois lignes donnent
$$\begin{cases} ${R.map((l) => `${lin(l, ['', 'b', 'c'])} = 0`).join(r` \\ `)} \end{cases}$$

La solution est $b = ${b}$ et $c = ${c}$.

On peut aussi obtenir l'angle : $\cos\theta = \dfrac{\text{tr}(M) - 1}{2} = ${cs}$.`
});
};
const reductionSim = () => {
let P, l, m, A, B;
do { P = [[rnd(-2, 2), rnd(-2, 2)], [rnd(-2, 2), rnd(-2, 2)]]; l = rnd(-4, 5); m = rnd(-4, 5, [l]); const f = (x, y) => [[x * P[0][0] ** 2 + y * P[1][0] ** 2, x * P[0][0] * P[0][1] + y * P[1][0] * P[1][1]], [0, x * P[0][1] ** 2 + y * P[1][1] ** 2]]; A = f(1, 1); B = f(l, m); } while (Math.abs(P[0][0] * P[1][1] - P[0][1] * P[1][0]) !== 1 || !A[0][1] || !B[0][1] || grand(B) > 15);
const sol = [l, m].sort((x, y) => x - y), [a, b, c] = [A[0][0], A[0][1], A[1][1]], [d, e, f] = [B[0][0], B[0][1], B[1][1]];
const poly = lin([1, -(l + m), l * m], [r`\lambda^2`, r`\lambda`, '']);
return exo({
title: 'Réduction simultanée de deux formes quadratiques', skill: 'Diagonaliser une forme quadratique pour un autre produit scalaire',
statement: r`Sur $\mathbb{R}^2$, soit $q_1(x, y) = ${quad2(a, 2 * b, c)}$, qui est définie positive, et $q_2(x, y) = ${quad2(d, 2 * e, f)}$.

Il existe une base dans laquelle $q_1 = X^2 + Y^2$ et $q_2 = \lambda_1X^2 + \lambda_2Y^2$, avec $\lambda_1 \le \lambda_2$. **Donner $(\lambda_1 ; \lambda_2)$.**`,
answer: rep(sol), placeholder: '(λ₁ ; λ₂)',
hint1: r`Écris les matrices $A$ et $B$ des deux formes. Les nombres cherchés ne sont pas les valeurs propres de $B$.`, hint2: r`Ce sont les valeurs propres de $A^{-1}B$, c'est-à-dire les solutions de $\det(B - \lambda A) = 0$.`,
solution: r`Les matrices sont $A = ${mat([[a, b], [b, c]])}$ et $B = ${mat([[d, e], [e, f]])}$. Les nombres cherchés sont les valeurs propres de $A^{-1}B$. Comme $\det(A) \neq 0$, ce sont les solutions de $\det(B - \lambda A) = 0$ :
$$(${lin([d, -a], ['', r`\lambda`])})(${lin([f, -c], ['', r`\lambda`])}) - (${lin([e, -b], ['', r`\lambda`])})^2 = 0.$$

En développant, avec $\det(A) = 1$ : $${poly} = 0$. Les solutions sont $${sol[0]}$ et $${sol[1]}$.

**Contrôle.** Leur produit $${l * m}$ est égal à $\dfrac{\det(B)}{\det(A)}$.`
});
};
const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-SYM'(tier) {
return tire(tier, {
1: [adjoint, formePolaire, completerOrtho],
2: [axeSymetrie, composeSym, defPos2, ellipseFigure],
3: [signature3, defPos3, troisiemePropre, natureConique, manqueSym, jugerSym, ordreSym],
4: [racineCarree, axeRotation, reductionSim, ordreSym]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-SYM"] = "9b4ae3";
