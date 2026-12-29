// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_PRE(tier) {
const more = this._L23_more('L2PRE', tier);
if (more) return more;
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const rv = () => [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
if (tier === 1) {
const quads = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [1, 12, 12, 17], [8, 9, 12, 17], [2, 5, 14, 15]];
const qd = this.randChoice(quads);
const u = this.shuffleArray(qd.slice(0, 3)).map((x) => x * this.randChoice([1, -1]));
const N = qd[3];
const abs = u.reduce((s, x) => s + Math.abs(x), 0);
return this.makeMcq('L2-PRE', 1, 'Norme euclidienne',
'Calculer la norme associée au produit scalaire canonique',
`Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, calculer la norme de $u = ${this._L2_tuple(u)}$.`,
`$\\|u\\| = ${N}$`,
[
[`$\\|u\\| = ${N * N}$`, 'C\'est la somme des carrés des coordonnées, c\'est-à-dire $\\langle u, u \\rangle$. Il reste une étape pour obtenir la norme.'],
[`$\\|u\\| = ${abs}$`, 'Les valeurs absolues des coordonnées ont été additionnées : c\'est une autre norme que la norme euclidienne.'],
[`$\\|u\\| = \\sqrt{${abs}}$`, 'Sous la racine, il faut la somme des carrés des coordonnées, et non celle de leurs valeurs absolues.'],
[`$\\|u\\| = ${N + 1}$`, 'Élève ce nombre au carré : retrouves-tu la somme des carrés des coordonnées ?']
],
'$\\|u\\| = \\sqrt{\\langle u, u \\rangle}$.',
'$\\langle u, u \\rangle = x^2 + y^2 + z^2$.',
`$\\|u\\|^2 = ${u.map((x) => this.paren(x) + '^2').join(' + ')} = ${N * N}$, donc $\\|u\\| = ${N}$.`
);
}
if (tier === 2 || tier === 3) {
let u, v, s;
do { u = rv(); v = rv(); s = dot(u, v); } while (u.every((x) => x === 0) || s === 0 || (u[0] * v[1] - u[1] * v[0] === 0 && u[1] * v[2] - u[2] * v[1] === 0 && u[0] * v[2] - u[2] * v[0] === 0));
const n2 = dot(u, u);
const proj = u.map((x) => s * x);
if (tier === 2) {
const ans = `$p(v) = ${this._L2_fracVec(proj, n2)}$`;
return this._L23_mcq('L2-PRE', 2, 'Projection orthogonale sur une droite',
'Calculer $p(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$',
`Dans $\\mathbb{R}^3$ euclidien canonique, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Calculer le projeté orthogonal de $v = ${this._L2_tuple(v)}$ sur $D$.`,
ans,
[`$p(v) = ${this._L2_fracVec(u.map((x) => s * x), 1)}$`, `$p(v) = ${this._L2_fracVec(v.map((x) => s * x), dot(v, v))}$`, `$p(v) = ${this._L2_fracVec(v.map((x, i) => x * n2 - proj[i]), n2)}$`, `$p(v) = ${this._L2_fracVec(proj.map((x) => -x), n2)}$`],
'Le projeté sur $\\mathrm{Vect}(u)$ est $\\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$.',
`$\\langle u, v \\rangle = ${s}$ et $\\|u\\|^2 = ${n2}$.`,
`$p(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u = ${this.frac(s, n2)} \\cdot ${this._L2_tuple(u)}$, soit ${ans}.`,
'(' + proj.map((x) => { const g = this.gcd(Math.abs(x), n2) || 1; return n2 / g === 1 ? String(x / g) : `${x / g}/${n2 / g}`; }).join(';') + ')',
'Saisir les coordonnées (x;y;z) de p(v), en fractions irréductibles.'
);
}
const w = v.map((x, i) => x * n2 - proj[i]);
const ans = `$w_2 = ${this._L2_fracVec(w, n2)}$`;
return this.makeMcq('L2-PRE', 3, 'Procédé de Gram-Schmidt',
'Orthogonaliser une famille libre de deux vecteurs',
`Dans $\\mathbb{R}^3$ euclidien canonique, on applique le procédé de Gram-Schmidt (sans normaliser) à $(u_1, u_2)$ avec $u_1 = ${this._L2_tuple(u)}$ et $u_2 = ${this._L2_tuple(v)}$ : $w_1 = u_1$. Que vaut $w_2$ ?`,
ans,
[
[`$w_2 = ${this._L2_fracVec(v.map((x, i) => x * n2 + proj[i]), n2)}$`, "Le projeté de $u_2$ sur $w_1$ a été ajouté. Calcule $\\langle w_2, w_1 \\rangle$ : obtiens-tu $0$ ?"],
[`$w_2 = ${this._L2_fracVec(proj, n2)}$`, "C'est le projeté orthogonal de $u_2$ sur la droite dirigée par $w_1$ : il est colinéaire à $w_1$, pas orthogonal."],
[`$w_2 = ${this._L2_fracVec(v.map((x, i) => x - s * u[i]), 1)}$`, "Le coefficient de $w_1$ n'a pas été divisé par $\\|w_1\\|^2$. Calcule $\\langle w_2, w_1 \\rangle$ : obtiens-tu $0$ ?"],
[`$w_2 = ${this._L2_fracVec(w.map((x) => -x), n2)}$`, "Ce vecteur est bien orthogonal à $w_1$, mais la différence a été faite dans l'autre sens : le procédé part de $u_2$."]
],
'$w_2 = u_2 - \\frac{\\langle u_2, w_1 \\rangle}{\\|w_1\\|^2} w_1$.',
`$\\langle u_2, u_1 \\rangle = ${s}$ et $\\|u_1\\|^2 = ${n2}$.`,
`$w_2 = ${this._L2_tuple(v)} ${s > 0 ? '-' : '+'} ${this.frac(Math.abs(s), n2)} \\cdot ${this._L2_tuple(u)} = ${this._L2_fracVec(w, n2)}$. On vérifie $\\langle w_2, w_1 \\rangle = 0$.`
);
}
const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3), d = this.randNonZero(-3, 3);
const same = Math.random() < 0.3;
const [cc, dd] = same ? [a, b] : [c, d];
const P = this.poly([[a, ''], [b, 'X']]);
const Q = this.poly([[cc, ''], [dd, 'X']]);
const num = 6 * a * cc + 3 * (a * dd + b * cc) + 2 * b * dd;
const lhs = same ? '\\|P\\|^2' : '\\langle P, Q \\rangle';
return this.makeMcq('L2-PRE', 4, 'Produit scalaire intégral',
'Calculer $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$',
same
? `Sur $\\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$, calculer $\\|P\\|^2$ pour $P = ${P}$.`
: `Sur $\\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t) \\, dt$, calculer $\\langle P, Q \\rangle$ pour $P = ${P}$ et $Q = ${Q}$.`,
`$${lhs} = ${this.frac(num, 6)}$`,
[this.frac(num, 3), this.frac(6 * a * cc + 3 * (a * dd + b * cc) + 3 * b * dd, 6), this.frac(num + 6, 6), this.frac(a * cc + b * dd, 1), this.frac(a * cc + a * dd + b * cc + b * dd, 1), this.frac(2 * a * cc + (a * dd + b * cc) + b * dd, 2), this.frac(-num, 6)].map((x) => `$${lhs} = ${x}$`),
'Développe $P(t)Q(t)$ puis intègre terme à terme sur $[0 ; 1]$.',
'Utilise $\\int_0^1 t^k \\, dt = \\frac{1}{k + 1}$ pour $k = 0, 1, 2$.',
`$${same ? 'P(t)^2' : 'P(t)Q(t)'} = ${this.polyX([b * dd, a * dd + b * cc, a * cc], 't')}$, donc $${lhs} = ${this.poly([[a * cc, ''], [this.frac(a * dd + b * cc, 2), ''], [this.frac(b * dd, 3), '']])} = ${this.frac(num, 6)}$.`
);
},
_L2_fracVec(nums, den) {
return '(' + nums.map((x) => this.frac(x, den)).join(', ') + ')';
},
_L2PRE_fams(tier) {
return {
1: [this._L2PRE_orthParam, this._L2PRE_gram],
2: [this._L2PRE_isPS, this._L2PRE_distLine],
3: [this._L2PRE_distPlane, this._L2PRE_projPlane],
4: [this._L2PRE_lsq, this._L2PRE_gramDet]
}[tier];
},
_L2PRE_orthParam() {
let u, v, m;
do {
u = [this.randInt(-4, 4), this.randInt(-4, 4), this.randChoice([-2, -1, 1, 2])];
v = [this.randInt(-4, 4), this.randInt(-4, 4)];
m = -(u[0] * v[0] + u[1] * v[1]) / u[2];
} while (!Number.isInteger(m) || (u[0] === 0 && u[1] === 0) || (v[0] === 0 && v[1] === 0) || m === 0);
return this._mcqMots('Remplace $m$ par cette valeur dans $\\langle u, v \\rangle$ : obtiens-tu $0$ ?', 'L2-PRE', 1, 'Orthogonalité dans $\\mathbb{R}^3$ euclidien',
'Traduire l\'orthogonalité par un produit scalaire nul',
`Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, pour quelle valeur de $m$ les vecteurs $u = ${this._L2_tuple(u)}$ et $v = (${v[0]}, ${v[1]}, m)$ sont-ils orthogonaux ?`,
`$m = ${m}$`,
[
[-m, "Remplace $m$ par cette valeur dans $\\langle u, v \\rangle$ : obtiens-tu $0$ ? Vérifie les signes."],
[m + 1, "Remplace $m$ par cette valeur dans $\\langle u, v \\rangle$ : obtiens-tu $0$ ?"],
[u[0] * v[0] + u[1] * v[1], "C'est la somme des deux premiers produits. Il reste à écrire que la somme complète, avec le terme en $m$, est nulle."],
[this.frac(u[2], u[0] * v[0] + u[1] * v[1] || 1), "Le quotient est renversé : dans l'équation $\\langle u, v \\rangle = 0$, par quel nombre $m$ est-il multiplié ?"]
].map(([x, msg]) => [`$m = ${x}$`, msg]),
'$u \\perp v \\iff \\langle u, v \\rangle = 0$.',
'$\\langle u, v \\rangle = u_1 v_1 + u_2 v_2 + u_3 v_3$ est une expression affine en $m$.',
`$\\langle u, v \\rangle = ${this.poly([[u[0] * v[0] + u[1] * v[1], ''], [u[2], 'm']])}$, nul pour $m = ${m}$.`
);
},
_L2PRE_gram() {
let a, b, c;
do { a = this.randInt(1, 5); b = this.randInt(-3, 3); c = this.randInt(1, 5); } while (a * c - b * b <= 0 || b === 0);
const u = [this.randInt(-3, 3), this.randInt(-3, 3)], v = [this.randInt(-3, 3), this.randInt(-3, 3)];
if (u.every((x) => x === 0)) u[0] = 1;
if (v.every((x) => x === 0)) v[1] = 1;
const ip = (x, y) => a * x[0] * y[0] + b * (x[0] * y[1] + x[1] * y[0]) + c * x[1] * y[1];
const ans = ip(u, v);
const form = this.poly([[a, 'x_1y_1'], [b, 'x_1y_2'], [b, 'x_2y_1'], [c, 'x_2y_2']]);
return this.makeMcq('L2-PRE', 1, 'Calcul dans un produit scalaire non canonique',
'Calculer avec un produit scalaire défini par une matrice symétrique',
`Sur $\\mathbb{R}^2$, on considère le produit scalaire $\\langle x, y \\rangle = ${form}$. Calculer $\\langle u, v \\rangle$ pour $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$.`,
`$\\langle u, v \\rangle = ${ans}$`,
[u[0] * v[0] + u[1] * v[1], a * u[0] * v[0] + c * u[1] * v[1], ans + b * (u[0] * v[1] + u[1] * v[0]), -ans].map((x) => `$\\langle u, v \\rangle = ${x}$`),
'Remplace $(x_1, x_2)$ par les coordonnées de $u$ et $(y_1, y_2)$ par celles de $v$.',
`La matrice de ce produit scalaire est $${this._L2_pm([[a, b], [b, c]])}$ : $\\langle u, v \\rangle = {}^{t}U S V$, où $U$ et $V$ sont les colonnes des coordonnées de $u$ et $v$.`,
`$\\langle u, v \\rangle = ${this.paren(a)} \\times ${this.paren(u[0])} \\times ${this.paren(v[0])} + ${this.paren(b)} \\times ${this.paren(u[0])} \\times ${this.paren(v[1])} + ${this.paren(b)} \\times ${this.paren(u[1])} \\times ${this.paren(v[0])} + ${this.paren(c)} \\times ${this.paren(u[1])} \\times ${this.paren(v[1])} = ${ans}$.`
);
},
_L2PRE_isPS() {
const kind = this.randChoice(['ok', 'sym', 'pos', 'deg']);
let a, b, b2, c;
for (;;) {
a = this.randInt(-2, 5); c = this.randInt(-2, 5); b = this.randInt(-3, 3); b2 = b;
if (kind === 'sym') { b2 = b + this.randChoice([-2, -1, 1, 2]); if (a > 0 && c > 0 && (b + b2) ** 2 < 4 * a * c) break; continue; }
const D = a * c - b * b;
if (kind === 'ok' && a > 0 && D > 0 && b !== 0) break;
if (kind === 'pos' && D < 0 && b !== 0 && (a > 0 || c > 0)) break;
if (kind === 'deg' && D === 0 && a > 0 && b !== 0) break;
}
const form = this.poly([[a, 'x_1y_1'], [b, 'x_1y_2'], [b2, 'x_2y_1'], [c, 'x_2y_2']]);
const S = {
ok: 'C\'est un produit scalaire',
sym: 'Ce n\'est pas un produit scalaire : $\\varphi$ n\'est pas symétrique',
pos: 'Ce n\'est pas un produit scalaire : $\\varphi(x, x)$ prend des valeurs strictement négatives',
deg: 'Ce n\'est pas un produit scalaire : $\\varphi$ est positive mais pas définie'
};
const D = a * c - b * b;
const sol = {
ok: `$\\varphi$ est bilinéaire et symétrique, de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$ avec $s_{11} = ${a} > 0$ et $\\det(S) = ${D} > 0$ : les deux valeurs propres sont strictement positives, $\\varphi$ est définie positive. C'est un produit scalaire.`,
sym: `Le coefficient de $x_1y_2$ ($${b}$) diffère de celui de $x_2y_1$ ($${b2}$) : $\\varphi(e_1, e_2) \\neq \\varphi(e_2, e_1)$, donc $\\varphi$ n'est pas symétrique.`,
pos: `$\\varphi$ est symétrique de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$, mais $\\det(S) = ${D} < 0$ : $S$ a une valeur propre strictement négative, et $\\varphi(x, x) < 0$ pour un vecteur propre associé.`,
deg: `$\\varphi$ est symétrique de matrice $S = ${this._L2_pm([[a, b], [b, c]])}$, avec $\\det(S) = 0$ et $\\mathrm{Tr}(S) > 0$ : $\\varphi$ est positive mais il existe $x \\neq 0$ (dans $\\ker S$) avec $\\varphi(x, x) = 0$.`
};
const q = this.makeMcq('L2-PRE', 2, 'Reconnaître un produit scalaire',
'Vérifier qu\'une forme bilinéaire est un produit scalaire',
`Sur $\\mathbb{R}^2$, on pose $\\varphi(x, y) = ${form}$. Que peut-on dire de $\\varphi$ ?`,
S[kind], [['ok', 'Trois points sont à vérifier : la symétrie, le signe de $\\varphi(x, x)$, et le fait que $\\varphi(x, x) = 0$ seulement pour $x = 0$. L\'un d\'eux est ici en défaut.'], ['sym', 'Les coefficients de $x_1y_2$ et de $x_2y_1$ sont ici égaux : échanger $x$ et $y$ ne change pas $\\varphi$.'], ['pos', 'Le trinôme $\\varphi(x, x)$ ne prend ici aucune valeur strictement négative : examiner le signe de son discriminant.'], ['deg', 'Cela demanderait $\\varphi(x, x) \\geq 0$ pour tout $x$, avec égalité pour un vecteur non nul. Que dit le discriminant du trinôme $\\varphi(x, x)$ ?']].filter(([k]) => k !== kind).map(([k, m]) => [S[k], m]),
'Un produit scalaire est une forme bilinéaire symétrique définie positive.',
'Vérifie la symétrie (coefficients de $x_1y_2$ et $x_2y_1$), puis le signe des valeurs propres de la matrice $S$ (trace et déterminant).',
sol[kind]
);
q.keepMcq = true;
return q;
},
_L2PRE_distLine() {
let u, v, s, n2;
do {
u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
} while (n2 === 0 || s === 0 || (v[0] * n2 - s * u[0] === 0 && v[1] * n2 - s * u[1] === 0 && v[2] * n2 - s * u[2] === 0));
const v2 = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
const num = v2 * n2 - s * s;
return this.makeMcq('L2-PRE', 2, 'Distance à une droite vectorielle',
'Calculer la distance associée à une projection orthogonale',
`Dans $\\mathbb{R}^3$ euclidien canonique, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Calculer le carré de la distance de $v = ${this._L2_tuple(v)}$ à $D$, c'est-à-dire $d(v, D)^2$.`,
`$d(v, D)^2 = ${this.frac(num, n2)}$`,
[[this.frac(s * s, n2), 'C\'est le carré de la norme du projeté de $v$ sur $D$. La distance mesure l\'autre composante, orthogonale à $D$.'], [this.frac(v2 * n2 + s * s, n2), 'Les carrés sont additionnés, alors que $v$ est l\'hypoténuse du triangle rectangle : la distance est un côté de l\'angle droit.'], [String(v2), 'C\'est $\\|v\\|^2$, le carré de la distance de $v$ à l\'origine : le projeté de $v$ sur $D$ n\'est pas le vecteur nul ici.'], [this.frac(num, n2 * n2), 'Une division par $\\|u\\|^2$ est de trop : $\\|v\\|^2$ ne doit pas être divisé.'], [this.frac(v2 * n2 - s, n2), 'Le produit scalaire $\\langle u, v \\rangle$ n\'a pas été élevé au carré dans la norme du projeté.']].map(([x, m]) => [`$d(v, D)^2 = ${x}$`, m]),
'$d(v, D) = \\|v - p_D(v)\\|$ où $p_D(v) = \\frac{\\langle u, v \\rangle}{\\|u\\|^2} u$.',
'Par Pythagore : $d(v, D)^2 = \\|v\\|^2 - \\frac{\\langle u, v \\rangle^2}{\\|u\\|^2}$.',
`$\\|v\\|^2 = ${v2}$, $\\langle u, v \\rangle = ${s}$, $\\|u\\|^2 = ${n2}$. Donc $d(v, D)^2 = ${v2} - \\frac{${s * s}}{${n2}} = ${this.frac(num, n2)}$.`
);
},
_L2PRE_distPlane() {
let n, v, s;
do {
n = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
v = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
} while (n.filter((x) => x !== 0).length < 2 || s === 0);
n = this._L2PRE_normal(n);
s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
const n2 = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
const eq = this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
return this.makeMcq('L2-PRE', 3, 'Distance à un plan vectoriel',
'Utiliser un vecteur normal pour calculer une distance',
`Dans $\\mathbb{R}^3$ euclidien canonique, soit le plan $P : ${eq} = 0$ et $v = ${this._L2_tuple(v)}$. Calculer $d(v, P)^2$.`,
`$d(v, P)^2 = ${this.frac(s * s, n2)}$`,
[[this.frac(Math.abs(s), n2), 'Le produit scalaire de $v$ et du vecteur normal $n$ n\'a pas été élevé au carré, alors que $\\|n\\|$ l\'a été.'], [this.frac(s * s, n2 * n2), 'Une division par $\\|n\\|^2$ est de trop : ce dénominateur est $\\|n\\|^4$.'], [String(s * s), 'Il manque la division par $\\|n\\|^2$ : le vecteur normal lu sur l\'équation du plan n\'est pas unitaire.'], [this.frac((v[0] ** 2 + v[1] ** 2 + v[2] ** 2) * n2 - s * s, n2), 'C\'est le carré de la norme du projeté de $v$ sur $P$. La distance se mesure le long du vecteur normal.']].map(([x, m]) => [`$d(v, P)^2 = ${x}$`, m]),
`$n = ${this._L2_tuple(n)}$ est normal à $P$ : la distance à $P$ est la norme du projeté de $v$ sur $\\mathrm{Vect}(n)$.`,
'$d(v, P) = \\frac{|\\langle n, v \\rangle|}{\\|n\\|}$.',
`$\\langle n, v \\rangle = ${s}$ et $\\|n\\|^2 = ${n2}$, donc $d(v, P)^2 = \\frac{\\langle n, v \\rangle^2}{\\|n\\|^2} = ${this.frac(s * s, n2)}$.`
);
},
_L2PRE_normal(n) {
const nz = n.filter((x) => x !== 0);
if (!nz.length) return n;
const g = nz.map(Math.abs).reduce((d, x) => this.gcd(d, x)) * Math.sign(nz[0]);
return n.map((x) => x / g + 0);
},
_L2PRE_projPlane() {
let n, v, s, n2;
do {
n = this._L2PRE_normal([this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)]);
v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
s = n[0] * v[0] + n[1] * v[1] + n[2] * v[2]; n2 = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
} while (n.filter((x) => x !== 0).length < 2 || s === 0);
const p = v.map((x, i) => x * n2 - s * n[i]);
const T = (w, d) => `$p(v) = ${this._L23_tup(w.map((x) => this.frac(x, d)))}$`;
const eq = this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
return this._L23_mcq('L2-PRE', 3, 'Projection orthogonale sur un plan',
'Calculer $p_P(v) = v - \\frac{\\langle n, v \\rangle}{\\|n\\|^2} n$',
`Dans $\\mathbb{R}^3$ euclidien canonique, calculer le projeté orthogonal $p(v)$ de $v = ${this._L2_tuple(v)}$ sur le plan $P : ${eq} = 0$.`,
T(p, n2),
[[T(n.map((x) => s * x), n2), 'C\'est le projeté de $v$ sur la droite normale à $P$ : il reste à le retrancher de $v$.'], [T(v.map((x, i) => x * n2 + s * n[i]), n2), 'La composante normale est ajoutée à $v$ au lieu d\'être retranchée : ce vecteur ne vérifie pas l\'équation de $P$.'], [T(v.map((x, i) => x - s * n[i]), 1), 'Il manque la division par $\\|n\\|^2$ : le vecteur normal lu sur l\'équation n\'est pas unitaire.'], [T(p.map((x) => -x), n2), 'Ce vecteur est bien dans $P$, mais la différence entre $v$ et lui n\'est pas orthogonale à $P$ : les signes sont à revoir.']],
`$n = ${this._L2_tuple(n)}$ est normal à $P$ : $v$ se décompose en sa projection sur $P$ et sa projection sur $\\mathrm{Vect}(n)$.`,
'$p_P(v) = v - \\frac{\\langle n, v \\rangle}{\\|n\\|^2} n$.',
`$\\langle n, v \\rangle = ${s}$, $\\|n\\|^2 = ${n2}$, donc $p(v) = ${this._L2_tuple(v)} ${s > 0 ? '-' : '+'} ${this.frac(Math.abs(s), n2)} ${this._L2_tuple(n)} = ${this._L23_tup(p.map((x) => this.frac(x, n2)))}$ ; on vérifie que $p(v)$ satisfait l'équation de $P$.`,
`(${p.map((x) => this._L23_fin(x, n2)).join(';')})`, 'Saisir les coordonnées de p(v) sous la forme (x;y;z), fractions acceptées (par exemple (1/3;-2;5/3)).'
);
},
_L2PRE_lsq() {
let al, be;
do { al = this.randInt(-3, 3); be = this.randInt(-2, 2); } while (al === 0 && be === 0);
const bN = 10 * al + 9 * be, bD = 10;
const aN = -5 * al - 6 * be, aD = 30;
const T = (x, y) => `$(a ; b) = ${this._L23_tup([x, y])}$`;
const f = this.poly([[al, 't^2'], [be, 't^3']]);
const fin = (n, d) => this._L23_fin(n, d);
return this._L23_mcq('L2-PRE', 4, 'Meilleure approximation affine en moyenne quadratique',
'Projeter orthogonalement sur $\\mathbb{R}_1[X]$ (équations normales)',
`Sur $\\mathcal{C}([0 ; 1])$ muni de $\\langle f, g \\rangle = \\int_0^1 f(t) g(t) \\, dt$, on cherche le projeté orthogonal $p(t) = a + bt$ de $f(t) = ${f}$ sur $\\mathbb{R}_1[X]$. Donner $(a ; b)$.`,
T(this.frac(aN, aD), this.frac(bN, bD)),
[T(this.frac(-aN, aD), this.frac(bN, bD)), T(this.frac(4 * al + 3 * be, 12), 0), T(this.frac(aN, aD), this.frac(al + be, 1)), T(this.frac(bN, bD), this.frac(aN, aD))],
'$f - p$ doit être orthogonal à $1$ et à $t$ : $\\langle f - p, 1 \\rangle = 0$ et $\\langle f - p, t \\rangle = 0$.',
'$\\int_0^1 t^k \\, dt = \\frac{1}{k + 1}$ : les équations normales forment un système $2 \\times 2$ en $(a, b)$.',
`Les équations normales s'écrivent $a + \\frac{b}{2} = \\int_0^1 f = ${this.frac(4 * al + 3 * be, 12)}$ et $\\frac{a}{2} + \\frac{b}{3} = \\int_0^1 t f(t) \\, dt = ${this.frac(5 * al + 4 * be, 20)}$. On obtient $b = ${this.frac(bN, bD)}$ et $a = ${this.frac(aN, aD)}$.`,
`(${fin(aN, aD)};${fin(bN, bD)})`, 'Saisir (a;b), fractions irréductibles acceptées.'
);
},
_L2PRE_gramDet() {
let u, v, w;
do {
u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
} while (w.every((x) => x === 0));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const G = [[dot(u, u), dot(u, v)], [dot(u, v), dot(v, v)]];
const ans = G[0][0] * G[1][1] - G[0][1] ** 2;
return this.makeMcq('L2-PRE', 4, 'Déterminant de Gram',
'Relier le déterminant de Gram à l\'aire d\'un parallélogramme',
`Dans $\\mathbb{R}^3$ euclidien canonique, soit $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Calculer le déterminant de Gram $G(u, v) = \\det \\begin{pmatrix} \\langle u, u \\rangle & \\langle u, v \\rangle \\\\ \\langle v, u \\rangle & \\langle v, v \\rangle \\end{pmatrix}$, carré de l'aire du parallélogramme construit sur $u$ et $v$.`,
`$G(u, v) = ${ans}$`,
[G[0][0] * G[1][1] + G[0][1] ** 2, G[0][0] * G[1][1], G[0][0] * G[1][1] - G[0][1], Math.abs(w[0]) + Math.abs(w[1]) + Math.abs(w[2])].map((x) => `$G(u, v) = ${x}$`),
'Calcule les trois produits scalaires $\\langle u, u \\rangle$, $\\langle u, v \\rangle$ et $\\langle v, v \\rangle$.',
'$G(u, v) = \\|u\\|^2 \\|v\\|^2 - \\langle u, v \\rangle^2$ ; c\'est aussi $\\|u \\wedge v\\|^2$, où $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$ est le produit vectoriel.',
`$\\|u\\|^2 = ${G[0][0]}$, $\\|v\\|^2 = ${G[1][1]}$, $\\langle u, v \\rangle = ${G[0][1]}$, donc $G(u, v) = ${G[0][0]} \\times ${G[1][1]} - ${this.paren(G[0][1])}^2 = ${ans}$. Contrôle : $u \\wedge v = ${this._L2_tuple(w)}$ et $\\|u \\wedge v\\|^2 = ${ans}$.`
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
const rep = (l) => `(${l.join(';')})`;
const img = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
const ps = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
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
const comb = (c, V) => V[0].map((_, i) => V.reduce((s, v, j) => s + c[j] * v[i], 0));
const vecF = (l) => `\\left(${l.map(([n, d]) => ff(n, d)).join(', ')}\\right)`;
const prod = (u, v) => u.map((x, i) => (x && v[i] ? `${par(x)} \\times ${par(v[i])}` : '')).filter(Boolean).join(' + ') || '0';
const psMatrices = () => {
const A = [[rnd(-4, 5), rnd(-4, 5)], [rnd(-4, 5), rnd(-4, 5)]], B = [[rnd(-4, 5), rnd(-4, 5)], [rnd(-4, 5), rnd(-4, 5)]], s = ps(A.flat(), B.flat());
if ([...A.flat(), ...B.flat()].filter((x) => !x).length > 2 || [0, 1].some((j) => A.every((l, i) => !l[j] || !B[i][j]))) return psMatrices();
return exo({
title: 'Produit scalaire de deux matrices', skill: 'Calculer avec le produit scalaire canonique des matrices',
statement: r`On munit $\mathcal{M}_2(\mathbb{R})$ du produit scalaire $\langle A, B \rangle = \text{tr}(\,{}^tAB)$.

**Calculer $\langle A, B \rangle$** pour $A = ${mat(A)}$ et $B = ${mat(B)}$.`,
answer: String(s), placeholder: 'Un entier',
hint1: r`Seuls les deux coefficients diagonaux de $\,{}^tAB$ sont utiles.`, hint2: r`On obtient la somme des produits des coefficients placés au même endroit : $\langle A, B \rangle = \sum a_{ij}b_{ij}$.`,
solution: r`Le coefficient $(1, 1)$ de $\,{}^tAB$ est $${prod([A[0][0], A[1][0]], [B[0][0], B[1][0]])} = ${A[0][0] * B[0][0] + A[1][0] * B[1][0]}$.

Le coefficient $(2, 2)$ est $${prod([A[0][1], A[1][1]], [B[0][1], B[1][1]])} = ${A[0][1] * B[0][1] + A[1][1] * B[1][1]}$.

La trace est leur somme : $\langle A, B \rangle = ${s}$. C'est le produit scalaire usuel des listes de coefficients.`
});
};
const normeComb = () => {
const a = rnd(1, 5), b = rnd(2, 5), c = rnd(-a * b + 1, a * b - 1, [0]), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0]), s = p * p * a * a + q * q * b * b + 2 * p * q * c;
if (p === 1 && q === 1) return normeComb();
return exo({
title: 'Norme d\'une combinaison de deux vecteurs', skill: 'Développer une norme au carré',
statement: r`Dans un espace préhilbertien réel, $\|u\| = ${a}$, $\|v\| = ${b}$ et $\langle u, v \rangle = ${c}$.

**Calculer $\|${lin([p, q], ['u', 'v'])}\|^2$.**`,
answer: String(s), placeholder: 'Un entier',
hint1: r`Écris le carré de la norme comme un produit scalaire et développe-le.`, hint2: r`$\|\alpha u + \beta v\|^2 = \alpha^2\|u\|^2 + 2\alpha\beta\langle u, v \rangle + \beta^2\|v\|^2$.`,
solution: r`Par bilinéarité et symétrie, avec $\alpha = ${p}$ et $\beta = ${q}$ :

• $\alpha^2\|u\|^2 = ${p * p} \times ${a * a} = ${p * p * a * a}$ ;

• $2\alpha\beta\langle u, v \rangle = ${2 * p * q} \times ${par(c)} = ${2 * p * q * c}$ ;

• $\beta^2\|v\|^2 = ${q * q} \times ${b * b} = ${q * q * b * b}$.

La somme est $${s}$. Elle est positive, comme il se doit pour le carré d'une norme.`
});
};
const coordOrtho = () => {
const [b, n] = pick([[[[1, 2, 2], [2, 1, -2], [2, -2, 1]], 3], [[[2, 3, 6], [3, -6, 2], [6, 2, -3]], 7]]), p = melange([0, 1, 2]), e = melange(b).map((v) => p.map((k) => v[k])), x = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)], c = e.map((v) => ps(x, v));
if (x.filter((t) => !t).length > 1) return coordOrtho();
return exo({
title: 'Coordonnées dans une base orthonormée', skill: 'Lire une coordonnée avec un produit scalaire',
statement: r`Dans $\mathbb{R}^3$ euclidien canonique, on admet que $e_1 = \frac{1}{${n}}${vec(e[0])}$, $e_2 = \frac{1}{${n}}${vec(e[1])}$ et $e_3 = \frac{1}{${n}}${vec(e[2])}$ forment une base orthonormée.

**Donner les coordonnées $(a ; b ; c)$ de $x = ${vec(x)}$ dans cette base.**

*Fractions irréductibles si nécessaire, par exemple (1/3 ; -2 ; 5/3).*`,
answer: rep(c.map((t) => qa(t, n))), placeholder: '(a ; b ; c)',
hint1: 'Il n\'y a pas de système à résoudre : la base est orthonormée.', hint2: r`Dans une base orthonormée, la coordonnée de $x$ sur $e_i$ est $\langle x, e_i \rangle$.`,
solution: r`La base est orthonormée, donc $x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2 + \langle x, e_3 \rangle e_3$.

${e.map((v, i) => r`• $\langle x, e_${i + 1} \rangle = \frac{1}{${n}}(${prod(x, v)}) = ${ff(c[i], n)}$${i < 2 ? ' ;' : '.'}`).join('\n\n')}

**Contrôle.** La somme des carrés de ces coordonnées est $${ps(x, x)}$, comme $\|x\|^2$.`
});
};
const projFigure = () => {
const d = pick([[1, 1], [2, 1], [1, 2], [-1, 1], [-2, 1], [-1, 2], [3, 1], [1, 3], [-3, 1]]), n = [-d[1], d[0]], N = ps(d, d);
let p, m, k = 0; do { const s = rnd(-3, 3, [0]), t = rnd(-3, 3, [0]); p = d.map((x) => s * x); m = p.map((x, i) => x + t * n[i]); k++; } while (Math.abs(m[0]) > 5 || Math.abs(m[1]) > 4 || Math.abs(p[0]) > 5 || Math.abs(p[1]) > 4 || m[0] * m[1] === 0 && k < 40);
const P = plan(-6, 6, -5, 5, 26, 14, 12), lim = Math.min(6 / Math.abs(d[0]), 5 / Math.abs(d[1])), D = d.map((x) => x * lim), c = ps(m, d);
const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La droite D passe par l'origine et par le point ${vec(d)}. Le vecteur x part de l'origine et arrive au point ${vec(m)}.`,
P.body + L(P.X(-D[0]), P.Y(-D[1]), P.X(D[0]), P.Y(D[1]), { c: GREEN, w: 2.4 }) + dot(P.X(d[0]), P.Y(d[1]), GREEN) + T(P.X(D[0] * 0.9) + (d[0] > 0 ? -14 : 14), P.Y(D[1] * 0.9) - 6, 'D', { c: GREEN }) + fleche(P.X(0), P.Y(0), P.X(m[0]), P.Y(m[1]), BLUE) + nom(P, m, 'x', BLUE));
return exo({
title: 'Projeté orthogonal lu sur un quadrillage', skill: 'Construire ou calculer un projeté orthogonal',
statement: r`Le quadrillage est orthonormé. La droite $D$ passe par l'origine et par le point vert.${fig}**Donner les coordonnées du projeté orthogonal $p(x)$ de $x$ sur $D$.**`,
answer: rep(p), placeholder: '(a ; b)',
hint1: 'Lis les coordonnées de $x$ et celles d\'un vecteur directeur $d$ de $D$.', hint2: r`$p(x) = \dfrac{\langle x, d \rangle}{\|d\|^2}\,d$. Sur la figure, la perpendiculaire à $D$ passant par la pointe de $x$ coupe $D$ en $p(x)$.`,
solution: r`On lit $x = ${vec(m)}$ et $D = \text{Vect}(d)$ avec $d = ${vec(d)}$.

$\langle x, d \rangle = ${prod(m, d)} = ${c}$ et $\|d\|^2 = ${N}$. Donc $p(x) = \dfrac{${c}}{${N}}\,d = ${lin([c / N], ['d'])} = ${vec(p)}$.

**Contrôle.** $x - p(x) = ${vec(m.map((t, i) => t - p[i]))}$ est bien orthogonal à $d$ : $${prod(m.map((t, i) => t - p[i]), d)} = 0$.`
});
};
const normalePlan = () => {
let b, c, u, v;
do {
b = rnd(-3, 3); c = rnd(-3, 3); const f = () => { const y = rnd(-3, 3), z = rnd(-3, 3); return [-(b * y + c * z), y, z]; }; u = f(); v = f();
} while (colinS(u, v) || Math.max(...u.map(Math.abs), ...v.map(Math.abs)) > 7 || !b && !c || u[1] * v[2] === u[2] * v[1]);
return exo({
title: 'Vecteur normal à un plan', skill: 'Trouver un vecteur orthogonal à deux autres',
statement: r`Dans $\mathbb{R}^3$ euclidien canonique, soit $P = \text{Vect}(u, v)$ avec $u = ${vec(u)}$ et $v = ${vec(v)}$.

Le vecteur $n = (1, b, c)$ dirige $P^{\perp}$. **Donner $(b ; c)$.**`,
answer: rep([b, c]), placeholder: '(b ; c)',
hint1: r`Un vecteur est dans $P^{\perp}$ s'il est orthogonal à $u$ et à $v$.`, hint2: r`$\langle n, u \rangle = 0$ et $\langle n, v \rangle = 0$ : deux équations pour deux inconnues.`,
solution: r`$n$ est orthogonal à $P$ si et seulement s'il est orthogonal à la famille génératrice $(u, v)$ :
$$\begin{cases} ${lin([u[0], u[1], u[2]], ['', 'b', 'c'])} = 0 \\ ${lin([v[0], v[1], v[2]], ['', 'b', 'c'])} = 0 \end{cases}$$

On trouve $b = ${b}$ et $c = ${c}$, donc $n = ${vec([1, b, c])}$.

Une équation de $P$ est $${lin([1, b, c], XYZ)} = 0$.`
});
};
const paramOrtho = () => {
let a, b, c, u, k, A, B;
do { a = rnd(1, 5); c = rnd(1, 5); b = rnd(-3, 3, [0]); u = [rnd(-3, 3), rnd(-3, 3)]; A = a * u[0] + b * u[1]; B = b * u[0] + c * u[1]; k = rnd(-4, 4, [0]); } while (a * c <= b * b || !A || !B || k * A % B || Math.abs(k * A / B) > 12);
const m = -k * A / B;
return exo({
title: 'Orthogonalité pour un autre produit scalaire', skill: 'Adapter l\'orthogonalité au produit scalaire choisi',
statement: r`On munit $\mathbb{R}^2$ du produit scalaire
$$\langle x, y \rangle = ${lin([a, b, b, c], ['x_{1}y_{1}', 'x_{1}y_{2}', 'x_{2}y_{1}', 'x_{2}y_{2}'])}.$$

**Pour quelle valeur de $m$ les vecteurs $u = ${vec(u)}$ et $v = (${k}, m)$ sont-ils orthogonaux pour ce produit scalaire ?**`,
answer: String(m), placeholder: 'Un entier',
hint1: r`N'utilise pas la formule du produit scalaire canonique : remplace dans celle de l'énoncé.`, hint2: r`Calcule d'abord $\langle u, y \rangle$ pour $y = (y_1, y_2)$ quelconque : c'est une expression $\alpha y_1 + \beta y_2$.`,
solution: r`On remplace $x$ par $u = ${vec(u)}$ : $\langle u, y \rangle = ${lin([A, B], ['y_1', 'y_2'])}$.

Avec $y = v = (${k}, m)$, la condition $\langle u, v \rangle = 0$ s'écrit $${lin([A * k, B], ['', 'm'])} = 0$, donc $m = ${m}$.

Pour le produit scalaire canonique, la condition serait différente : l'orthogonalité dépend du produit scalaire choisi.`
});
};
const regression = () => {
let xs, ys, n, sx, sy, sxx, sxy, D;
do {
xs = pick([[-1, 0, 1], [0, 1, 2], [-2, 0, 2], [-1, 0, 1, 2], [-2, -1, 1, 2], [-3, -1, 1, 3], [0, 1, 2, 3], [-1, 1, 3]]); n = xs.length; ys = xs.map(() => rnd(-2, 4));
sx = ps(xs, xs.map(() => 1)); sy = ys.reduce((s, y) => s + y, 0); sxx = ps(xs, xs); sxy = ps(xs, ys); D = n * sxx - sx * sx;
} while (D / G.gcd(D, Math.abs(n * sxy - sx * sy)) > 6 || D / G.gcd(D, Math.abs(sxx * sy - sx * sxy)) > 6 || n * sxy === sx * sy || alignes(xs, ys));
const a = [n * sxy - sx * sy, D], b = [sxx * sy - sx * sxy, D];
const P = plan(-4, 4, -3, 5, 30, 14, 12);
const fig = svg(P.w, P.h, `Quadrillage d'unité 1 avec ${n} points : ${xs.map((x, i) => vec([x, ys[i]])).join(', ')}.`, P.body + xs.map((x, i) => dot(P.X(x), P.Y(ys[i]), RED)).join(''));
return exo({
title: 'Droite des moindres carrés comme projection', skill: 'Traduire une approximation par une projection orthogonale',
statement: r`On cherche la droite $y = ax + b$ qui passe au plus près des points de la figure : elle doit rendre minimale la somme $\sum (y_i - ax_i - b)^2$.${fig}**Donner $(a ; b)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; -3).*`,
answer: rep([qa(...a), qa(...b)]), placeholder: '(a ; b)',
hint1: r`Pose $X = (x_1, \dots, x_${n})$, $Y = (y_1, \dots, y_${n})$ et $U = (1, \dots, 1)$. La somme est alors $\|Y - aX - bU\|^2$ dans $\mathbb{R}^${n}$.`, hint2: r`$aX + bU$ est le projeté orthogonal de $Y$ sur $\text{Vect}(X, U)$ : écris que $Y - aX - bU$ est orthogonal à $X$ et à $U$.`,
solution: r`On lit $X = ${vec(xs)}$ et $Y = ${vec(ys)}$. On pose $U = ${vec(xs.map(() => 1))}$. Il faut rendre minimale $\|Y - aX - bU\|$ : $aX + bU$ est donc le projeté orthogonal de $Y$ sur $\text{Vect}(X, U)$.

$Y - aX - bU$ est orthogonal à $X$ et à $U$, ce qui donne
$$\begin{cases} ${lin([sxx, sx], ['a', 'b'])} = ${sxy} \\ ${lin([sx, n], ['a', 'b'])} = ${sy} \end{cases}$$

On trouve $a = ${ff(...a)}$ et $b = ${ff(...b)}$.`
});
};
const alignes = (xs, ys) => xs.every((x, i) => (x - xs[0]) * (ys[1] - ys[0]) === (xs[1] - xs[0]) * (ys[i] - ys[0]));
const schmidt3 = () => {
const w = triple(), a = rnd(-2, 2, [0]), b = rnd(-2, 2, [0]), c = rnd(-2, 2, [0]), u2 = comb([c, 1], [w[0], w[1]]), u3 = comb([a, b, 1], w);
if (grand([u2, u3]) > 9) return schmidt3();
return exo({
title: 'Gram-Schmidt sur trois vecteurs', skill: 'Retirer deux projections successives',
statement: r`Dans $\mathbb{R}^3$ euclidien canonique, on applique le procédé de Gram-Schmidt, sans normaliser, à $u_1 = ${vec(w[0])}$, $u_2 = ${vec(u2)}$ et $u_3 = ${vec(u3)}$.

On pose $w_1 = u_1$, puis on calcule $w_2$ et $w_3$. **Donner les coordonnées de $w_3$.**`,
answer: rep(w[2]), placeholder: '(a ; b ; c)',
hint1: r`Commence par $w_2 = u_2 - \dfrac{\langle u_2, w_1 \rangle}{\|w_1\|^2}\,w_1$.`, hint2: r`Pour $w_3$, on retire à $u_3$ ses projections sur $w_1$ **et** sur $w_2$ (et non sur $u_2$).`,
solution: r`**Calcul de $w_2$.** $\langle u_2, w_1 \rangle = ${ps(u2, w[0])}$ et $\|w_1\|^2 = ${ps(w[0], w[0])}$, donc $w_2 = ${lin([1, -c], ['u_2', 'w_1'])} = ${vec(w[1])}$.

**Calcul de $w_3$.** $\langle u_3, w_1 \rangle = ${ps(u3, w[0])}$, $\langle u_3, w_2 \rangle = ${ps(u3, w[1])}$ et $\|w_2\|^2 = ${ps(w[1], w[1])}$, donc $w_3 = ${lin([1, -a, -b], ['u_3', 'w_1', 'w_2'])} = ${vec(w[2])}$.

**Contrôle.** $w_3$ est orthogonal à $w_1$ et à $w_2$ : les deux produits scalaires sont nuls.`
});
};
const matProj = () => {
const p = rnd(-4, 4, [0]), q = rnd(1, 4), N = p * p + q * q, eq = Math.random() < 0.5, M = [[p * p, N], [p * q, N], [q * q, N]];
if (G.gcd(Math.abs(p), q) > 1) return matProj();
return exo({
title: 'Matrice d\'une projection orthogonale', skill: 'Écrire la matrice d\'une projection sur une droite',
statement: r`Dans $\mathbb{R}^2$ euclidien canonique, soit $D$ la droite ${eq ? r`d'équation $${lin([q, -p], XYZ)} = 0$` : r`engendrée par $${vec([p, q])}$`}. La matrice de la projection orthogonale sur $D$, dans la base canonique, est $M = \begin{pmatrix} a & b \\ b & d \end{pmatrix}$.

**Donner $(a ; b ; d)$.**

*Fractions irréductibles, par exemple (1/2 ; -1/2 ; 1/2).*`,
answer: rep(M.map(([n, d]) => qa(n, d))), placeholder: '(a ; b ; d)',
hint1: 'Les colonnes de $M$ sont les projetés des deux vecteurs de la base canonique.', hint2: r`Avec $u$ qui dirige $D$ : $p(x) = \dfrac{\langle x, u \rangle}{\|u\|^2}\,u$.`,
solution: r`$D$ est dirigée par $u = ${vec([p, q])}$, avec $\|u\|^2 = ${N}$.

$p(1, 0) = \dfrac{${p}}{${N}}\,u = ${vecF([M[0], M[1]])}$ et $p(0, 1) = \dfrac{${q}}{${N}}\,u = ${vecF([M[1], M[2]])}$. On les écrit en colonnes :
$$M = \frac{1}{${N}}${mat([[p * p, p * q], [p * q, q * q]])}.$$

**Contrôle.** $M$ est symétrique et sa trace vaut $1$, la dimension de $D$.`
});
};
const erreurPre = () => {
const bad = rnd(1, 4); let u, v, x, a, b, t = triple(), N1, N2, k = 0;
const cr = (s, w) => [s[1] * w[2] - s[2] * w[1], s[2] * w[0] - s[0] * w[2], s[0] * w[1] - s[1] * w[0]];
for (;;) {
if (++k > 400) { t = triple(); k = 0; }
if (bad === 3) { u = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)]; v = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)]; } else { t = triple(); [u, v] = t; }
x = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)]; N1 = ps(u, u); N2 = ps(v, v);
if (!N1 || !N2 || colinS(u, v)) continue;
a = ps(x, u); b = ps(x, v);
if (a % N1 || b % N2 || !a || !b) continue;
if (bad === 3) { const n = cr(u, v); if (!ps(u, v) || ps(x, n) % ps(n, n) || !ps(x, n)) continue; }
if (bad === 2 && !u.some((c) => Math.abs(c) > 1)) continue;
break;
}
const A = bad === 1 ? a + N1 * pick([1, -1]) : a, n1 = bad === 2 ? u.reduce((s, c) => s + Math.abs(c), 0) : N1, c1 = [A, n1], c2 = b / N2;
if (!A || bad === 2 && A % n1) return erreurPre();
const q = c1[0] / c1[1], y = comb([q, c2], [u, v]), y2 = bad === 4 ? (() => { const i = y.findIndex((c, j) => c && c2 * v[j]); return i < 0 ? null : y.map((c, j) => (j === i ? q * u[j] - c2 * v[j] : c)); })() : y;
if (!y2 || bad === 4 && String(y2) === String(y)) return erreurPre();
const n = cr(u, v), kn = ps(x, n) / ps(n, n), vrai = bad === 3 ? x.map((c, i) => c - kn * n[i]) : comb([a / N1, c2], [u, v]);
return G._errorQuestion({
sujet: 'projeté orthogonal sur un plan', competence: 'Contrôler les hypothèses d\'une formule de projection',
intro: r`Dans $\mathbb{R}^3$ euclidien canonique, un étudiant cherche le projeté orthogonal de $x = ${vec(x)}$ sur $F = \text{Vect}(u, v)$, avec $u = ${vec(u)}$ et $v = ${vec(v)}$.`,
lignes: [
r`$\langle x, u \rangle = ${A}$ et $\langle x, v \rangle = ${b}$.`,
r`$\|u\|^2 = ${n1}$ et $\|v\|^2 = ${N2}$.`,
r`On applique la formule de projection à la base $(u, v)$ de $F$ : $p(x) = ${lin([q, c2], ['u', 'v'])}$.`,
r`Donc $p(x) = ${vec(y2)}$.`
],
fausse: bad,
pourquoi: [r`$\langle x, u \rangle = ${prod(x, u)} = ${a}$, et non $${A}$.`, r`$\|u\|^2$ est la somme des **carrés** des coordonnées : $${u.map((c) => c * c).join(' + ')} = ${N1}$, et non $${n1}$.`, r`Cette formule demande une base **orthogonale** de $F$. Or $\langle u, v \rangle = ${ps(u, v)} \neq 0$.`, r`Une coordonnée est fausse : le calcul de $${lin([q, c2], ['u', 'v'])}$ donne $${vec(y)}$.`][bad - 1],
correction: bad === 3 ? r`On peut orthogonaliser $(u, v)$, ou retirer à $x$ sa composante sur un vecteur normal. $n = ${vec(n)}$ est orthogonal à $u$ et à $v$, et $\dfrac{\langle x, n \rangle}{\|n\|^2} = \dfrac{${ps(x, n)}}{${ps(n, n)}} = ${kn}$. Donc $p(x) = ${lin([1, -kn], ['x', 'n'])} = ${vec(vrai)}$.`
: r`$\langle x, u \rangle = ${a}$, $\langle x, v \rangle = ${b}$, $\|u\|^2 = ${N1}$ et $\|v\|^2 = ${N2}$. Comme $\langle u, v \rangle = 0$, $p(x) = ${lin([a / N1, c2], ['u', 'v'])} = ${vec(vrai)}$.`,
indice: 'Refais les produits scalaires, puis relis les hypothèses de la formule utilisée à la ligne $3$.', indice2: r`Vérifie aussi que $x - p(x)$ est orthogonal à $u$ et à $v$ : c'est ce qui caractérise le projeté.`
}, 'L2-PRE', 3);
};
const manquePre = () => manque([
{ s: r`$F$ est un sous-espace d'un espace préhilbertien $E$.`, c: r`$E = F \oplus F^{\perp}$.`, h: [r`$F$ est de dimension finie.`, r`$F \neq E$.`, r`$F \cap F^{\perp} = \{0_E\}$.`, r`$F$ contient un vecteur non nul.`],
f: [
r`Dans l'espace des fonctions continues sur $[0 ; 1]$, le sous-espace des fonctions nulles en $0$ est différent de $E$, et son orthogonal est réduit à $0$.`,
r`C'est toujours vrai, car un vecteur orthogonal à lui-même est nul. Ce qui peut manquer, c'est que la somme remplisse tout $E$.`,
r`Un sous-espace non nul peut avoir un orthogonal trop petit : pense aux fonctions continues sur $[0 ; 1]$ nulles en $0$. Que faut-il pour projeter tout vecteur ?`
], p: r`En dimension finie, $F$ a une base orthonormée : on peut projeter tout vecteur sur $F$.

$F \cap F^{\perp} = \{0_E\}$ est toujours vrai, car un vecteur orthogonal à lui-même est nul. En dimension infinie, la somme $F \oplus F^{\perp}$ peut être plus petite que $E$ : dans l'espace des fonctions continues sur $[0 ; 1]$, avec le produit scalaire $\int_0^{\,1} fg$, le sous-espace des fonctions nulles en $0$ a un orthogonal réduit à $0$.` },
{ s: r`$(u, v)$ est une base d'un plan $F$ d'un espace euclidien $E$, et $x \in E$.`, c: r`le projeté orthogonal de $x$ sur $F$ est $\dfrac{\langle x, u \rangle}{\|u\|^2}u + \dfrac{\langle x, v \rangle}{\|v\|^2}v$.`, h: [r`$\langle u, v \rangle = 0$.`, r`$\|u\| = \|v\| = 1$.`, r`$x \notin F$.`, r`$E$ est de dimension $3$.`],
f: [
r`Des vecteurs de norme $1$ évitent les divisions, mais ils peuvent former un angle quelconque : la partie commune aux deux projections serait comptée deux fois.`,
r`La position de $x$ ne change rien à la formule. C'est la base $(u, v)$ qu'il faut contrôler.`,
r`La dimension de $E$ n'intervient pas : même dans $\mathbb{R}^3$, la formule est fausse si $u$ et $v$ forment un angle quelconque.`
], p: r`Si $u \perp v$, on vérifie que la différence entre $x$ et cette somme est orthogonale à $u$ et à $v$.

Des vecteurs de norme $1$ ne suffisent pas. Dans $\mathbb{R}^3$, avec $u = (1, 0, 0)$, $v = \left(\frac{3}{5}, \frac{4}{5}, 0\right)$ et $x = (1, 0, 1)$, la formule donne $u + \frac{3}{5}v$, au lieu de $u$.` },
{ s: r`$\varphi$ est une forme bilinéaire symétrique sur $E$ et $\varphi(x, x) \ge 0$ pour tout $x \in E$.`, c: r`$\varphi$ est un produit scalaire.`, h: [r`$\varphi(x, x) = 0$ seulement si $x = 0_E$.`, r`$\varphi(0_E, 0_E) = 0$.`, r`$\varphi(\lambda x, \lambda x) = \lambda^2\varphi(x, x)$ pour tout réel $\lambda$.`, r`$E$ est de dimension finie.`],
f: [
r`C'est vrai pour toute forme bilinéaire : cela n'apporte rien. Que se passe-t-il si $\varphi(x, x) = 0$ avec $x \neq 0$ ?`,
r`C'est une conséquence de la bilinéarité : cela n'apporte rien. Quelle propriété d'un produit scalaire manque encore ?`,
r`En dimension finie, $\varphi(x, y) = x_{1}y_{1}$ sur $\mathbb{R}^2$ est positive, mais $\varphi(x, x) = 0$ pour $x = (0, 1)$.`
], p: r`C'est le caractère **défini**. Les deux égalités proposées dans les autres réponses sont vraies pour toute forme bilinéaire : elles n'apportent rien.

Contre-exemple en dimension finie : $\varphi(x, y) = x_{1}y_{1}$ sur $\mathbb{R}^2$ est positive, mais $\varphi(x, x) = 0$ pour $x = (0, 1)$.` },
{ s: r`$p$ est un projecteur d'un espace euclidien $E$ : $p \circ p = p$.`, c: r`$p$ est une projection **orthogonale**.`, h: [r`$\text{Ker}\,p = (\text{Im}\,p)^{\perp}$.`, r`$\text{Ker}\,p \oplus \text{Im}\,p = E$.`, r`$\text{Ker}\,p \cap \text{Im}\,p = \{0_E\}$.`, r`$\text{rg}(p) = 1$.`],
f: [
r`C'est vrai pour tout projecteur, orthogonal ou non : cela n'apporte rien. Quelle relation d'orthogonalité faut-il ajouter ?`,
r`C'est vrai pour tout projecteur, car $p(x) = x$ sur l'image : cela n'apporte rien.`,
r`Le projecteur de matrice $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ est de rang $1$, mais son noyau, dirigé par $(1, -1)$, n'est pas orthogonal à son image.`
], p: r`C'est la définition : on projette parallèlement à l'orthogonal de l'image.

Pour tout projecteur, le noyau et l'image sont supplémentaires : ces deux réponses n'apportent rien. Le projecteur de matrice $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ est de rang $1$, mais son noyau est dirigé par $(1, -1)$, qui n'est pas orthogonal à $(1, 0)$.` },
{ s: r`$(u_1, \dots, u_p)$ est une famille orthogonale d'un espace préhilbertien.`, c: r`cette famille est libre.`, h: [r`Aucun des vecteurs $u_i$ n'est nul.`, r`$p$ est inférieur ou égal à la dimension de l'espace.`, r`Les vecteurs $u_i$ sont deux à deux distincts.`, r`Les vecteurs $u_i$ ont tous la même norme.`],
f: [
r`La famille $\big((0, 0), (1, 0)\big)$ de $\mathbb{R}^2$ est orthogonale et n'a que deux vecteurs : est-elle libre ?`,
r`La famille $\big((0, 0), (1, 0)\big)$ est orthogonale et formée de vecteurs distincts : est-elle libre ?`,
r`Cette norme commune pourrait être $0$ : une famille de vecteurs tous nuls est orthogonale et liée.`
], p: r`On prend le produit scalaire d'une relation $\sum a_iu_i = 0$ avec $u_j$ : il reste $a_j\|u_j\|^2 = 0$, donc $a_j = 0$ si $u_j \neq 0$.

La famille $\big((0, 0), (1, 0)\big)$ de $\mathbb{R}^2$ est orthogonale, ses deux vecteurs sont distincts, et pourtant elle est liée. Une famille de vecteurs tous nuls a aussi des normes égales.` }
], 'Quel théorème ou quelle définition donne cette conclusion ? Compare avec ce qu\'on sait déjà.', r`Élimine les hypothèses toujours vraies, puis cherche un contre-exemple dans $\mathbb{R}^2$ ou $\mathbb{R}^3$ pour les autres.`);
const PRE_VRAI = [
propo(r`Si $\|x + y\| = \|x - y\|$, alors $x$ et $y$ sont orthogonaux.`, true, r`$\|x + y\|^2 - \|x - y\|^2 = 4\langle x, y \rangle$.`),
propo(r`Si $\langle x, z \rangle = \langle y, z \rangle$ pour tout $z \in E$, alors $x = y$.`, true, r`$x - y$ est orthogonal à tout vecteur, donc à lui-même : il est nul.`),
propo(r`Si $F \subset G$, alors $G^{\perp} \subset F^{\perp}$.`, true, r`Un vecteur orthogonal à tout $G$ est orthogonal à la partie $F$ de $G$.`),
propo(r`Si $p$ est la projection orthogonale sur $F$, alors $\|p(x)\| \le \|x\|$ pour tout $x$.`, true, r`Le théorème de Pythagore donne $\|x\|^2 = \|p(x)\|^2 + \|x - p(x)\|^2$.`),
propo(r`Si $|\langle x, y \rangle| = \|x\|\,\|y\|$, alors $x$ et $y$ sont colinéaires.`, true, r`C'est le cas d'égalité de l'inégalité de Cauchy-Schwarz.`)
];
const PRE_FAUX = [
propo(r`Si $\|x\| = \|y\|$, alors $x = y$ ou $x = -y$.`, false, r`Dans $\mathbb{R}^2$, $(1, 0)$ et $(0, 1)$ ont la même norme.`),
propo(r`On a toujours $\|x + y\| = \|x\| + \|y\|$.`, false, r`Avec $y = -x \neq 0$, on trouve $0$ d'un côté et $2\|x\|$ de l'autre.`),
propo(r`Si $x \perp y$ et $y \perp z$, alors $x \perp z$.`, false, r`Dans $\mathbb{R}^2$, on prend $x = z = (1, 0)$ et $y = (0, 1)$.`),
propo(r`Si $\langle x, y \rangle = 0$, alors $x = 0_E$ ou $y = 0_E$.`, false, r`Dans $\mathbb{R}^2$, $(1, 0)$ et $(0, 1)$ sont orthogonaux et non nuls.`),
propo(r`Deux plans perpendiculaires de l'espace $\mathbb{R}^3$, vus comme sous-espaces vectoriels, sont orthogonaux l'un à l'autre.`, false, r`Ils ont une droite commune. Or un vecteur non nul n'est pas orthogonal à lui-même. L'orthogonal d'un plan est une droite.`)
];
const jugerPre = () => juger({
titre: 'Produit scalaire : juger des affirmations', competence: 'Distinguer les propriétés du produit scalaire de celles du produit de deux nombres', sujet: r`Soit $E$ un espace euclidien de dimension au moins $2$, $F$ et $G$ deux sous-espaces de $E$, et $x, y, z \in E$.`,
vrai: PRE_VRAI, faux: PRE_FAUX, indice: r`Dessine deux vecteurs du plan, par exemple $(1, 0)$ et $(0, 1)$, et teste chaque affirmation.`, indice2: r`Pour les affirmations sur les normes, élève au carré et développe : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$.`
});
const ordrePre = () => pick([
() => preuve('une famille orthogonale est libre', r`Soit $(u_1, \dots, u_p)$ une famille orthogonale de vecteurs non nuls. On veut démontrer qu'elle est libre.`, [
r`Soient $a_1, \dots, a_p$ des réels tels que $a_1u_1 + \dots + a_pu_p = 0_E$.`,
r`On fixe un indice $j$ et on prend le produit scalaire des deux membres de cette relation avec $u_j$ : $\sum_i a_i\langle u_i, u_j \rangle = 0$.`,
r`La famille est orthogonale : tous les termes de cette somme sont nuls, sauf celui de l'indice $j$. Il reste $a_j\|u_j\|^2 = 0$.`,
r`Comme $u_j \neq 0_E$, on a $\|u_j\|^2 \neq 0$, donc $a_j = 0$.`,
r`L'indice $j$ était quelconque : tous les coefficients sont nuls et la famille est libre.`
], r`Prendre le produit scalaire avec un vecteur bien choisi isole un coefficient : c'est l'outil de base du chapitre.`),
() => preuve('orthogonal d\'une somme', r`Soit $F$ et $G$ deux sous-espaces de $E$. On veut démontrer que $(F + G)^{\perp} = F^{\perp} \cap G^{\perp}$, par double inclusion, en commençant par $(F + G)^{\perp} \subset F^{\perp} \cap G^{\perp}$.`, [
r`Soit $x \in (F + G)^{\perp}$. Comme $F \subset F + G$ et $G \subset F + G$, $x$ est orthogonal à $F$ et à $G$.`,
r`Donc $x \in F^{\perp} \cap G^{\perp}$ : la première inclusion est démontrée.`,
r`Pour l'inclusion réciproque, soit $x \in F^{\perp} \cap G^{\perp}$, et soit $z = f + g$ un vecteur de $F + G$, avec $f \in F$ et $g \in G$.`,
r`On calcule avec cette décomposition : $\langle x, z \rangle = \langle x, f \rangle + \langle x, g \rangle = 0$, car ces deux termes sont nuls.`,
r`Ainsi $x$ est orthogonal à tout vecteur de $F + G$ : la seconde inclusion est démontrée, et les deux ensembles sont égaux.`
], r`Une égalité d'ensembles se démontre par double inclusion, en partant d'un élément quelconque.`),
() => preuve('égalité du parallélogramme', r`On veut démontrer que $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$, en commençant par développer $\|x + y\|^2$.`, [
r`On développe par bilinéarité : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$.`,
r`On remplace $y$ par $-y$ dans cette égalité : $\|x - y\|^2 = \|x\|^2 - 2\langle x, y \rangle + \|y\|^2$.`,
r`On ajoute les deux développements : les termes $2\langle x, y \rangle$ et $-2\langle x, y \rangle$ se compensent.`,
r`Il reste $2\|x\|^2 + 2\|y\|^2$ dans le membre de droite : c'est l'égalité voulue.`
], r`En soustrayant au lieu d'ajouter, on obtient la formule de polarisation.`),
() => preuve('la projection diminue la norme', r`Soit $p$ la projection orthogonale sur un sous-espace $F$ de dimension finie. On veut démontrer que $\|p(x)\| \le \|x\|$ pour tout $x \in E$.`, [
r`On décompose $x = p(x) + z$, avec $p(x) \in F$ et $z = x - p(x) \in F^{\perp}$.`,
r`Les deux vecteurs $p(x)$ et $z$ de cette décomposition sont donc orthogonaux.`,
r`D'après le théorème de Pythagore, applicable grâce à cette orthogonalité, $\|x\|^2 = \|p(x)\|^2 + \|z\|^2$.`,
r`Comme $\|z\|^2 \ge 0$, on en déduit $\|x\|^2 \ge \|p(x)\|^2$.`,
r`Les normes sont positives : on passe à la racine carrée et on obtient $\|p(x)\| \le \|x\|$.`
], r`Il y a égalité si et seulement si $z = 0_E$, c'est-à-dire $x \in F$.`)
])();
const schmidtPoly = () => {
const a = pick([[-1, 0, 1], [0, 1, 2], [-2, 0, 2], [0, 1, 3], [-1, 1, 2], [1, 2, 3], [0, 2, 3], [-1, 0, 2], [-2, 0, 1], [-2, -1, 0], [-3, 0, 3], [-1, 1, 3], [-1, 0, 3], [0, 2, 4]]);
const S = (k) => a.reduce((s, x) => s + x ** k, 0), D = 3 * S(2) - S(1) ** 2, b = [-(3 * S(3) - S(1) * S(2)), D], c = [S(1) * S(3) - S(2) ** 2, D];
return exo({
title: 'Polynôme orthogonal pour un produit scalaire discret', skill: 'Construire un polynôme orthogonal à 1 et à X',
statement: r`On munit $\mathbb{R}_2[X]$ du produit scalaire
$$\langle P, Q \rangle = ${a.map((x) => `P(${x})Q(${x})`).join(' + ')}.$$

Il existe un unique polynôme $R = X^2 + bX + c$ orthogonal à $1$ et à $X$. **Donner $(b ; c)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; -3).*`,
answer: rep([qa(...b), qa(...c)]), placeholder: '(b ; c)',
hint1: r`Traduis $\langle R, 1 \rangle = 0$ et $\langle R, X \rangle = 0$ par deux équations.`, hint2: r`$\langle R, 1 \rangle$ est la somme des trois valeurs $R(${a[0]})$, $R(${a[1]})$ et $R(${a[2]})$. Pour $\langle R, X \rangle$, on multiplie chacune par $${a[0]}$, $${a[1]}$ ou $${a[2]}$ avant d'ajouter.`,
solution: r`On a besoin des valeurs $R(x) = x^2 + bx + c$ pour $x = ${a[0]}$, $${a[1]}$ et $${a[2]}$.

La somme des $x$ vaut $${S(1)}$, celle des $x^2$ vaut $${S(2)}$ et celle des $x^3$ vaut $${S(3)}$. Les conditions $\langle R, 1 \rangle = 0$ et $\langle R, X \rangle = 0$ s'écrivent
$$\begin{cases} ${lin([S(2), S(1), 3], ['', 'b', 'c'])} = 0 \\ ${lin([S(3), S(2), S(1)], ['', 'b', 'c'])} = 0 \end{cases}$$

On trouve $b = ${ff(...b)}$ et $c = ${ff(...c)}$. C'est aussi le résultat du procédé de Gram-Schmidt appliqué à $(1, X, X^2)$, sans normaliser.`
});
};
const distanceR4 = () => {
const [u, v] = pick([[[1, 1, 0, 0], [0, 0, 1, 1]], [[1, 1, 1, 1], [1, -1, 1, -1]], [[1, 0, 1, 0], [0, 1, 0, -1]], [[1, 1, 1, 0], [1, -1, 0, 1]], [[1, 2, 0, 0], [0, 0, 1, -1]], [[1, 1, -1, 0], [1, 0, 1, 1]], [[1, 1, 1, 1], [1, 1, -1, -1]], [[2, 1, 0, 0], [0, 0, 1, 2]]]);
const x = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], a = ps(x, u), b = ps(x, v), A = ps(u, u), B = ps(v, v), N = ps(x, x), num = N * A * B - a * a * B - b * b * A, den = A * B;
if (!num || x.filter((t) => !t).length > 1 || !a && !b) return distanceR4();
return exo({
title: 'Distance à un plan de ℝ⁴', skill: 'Calculer une distance avec le théorème de Pythagore',
statement: r`Dans $\mathbb{R}^4$ euclidien canonique, soit $F = \text{Vect}(u, v)$ avec $u = ${vec(u)}$ et $v = ${vec(v)}$, et soit $x = ${vec(x)}$.

**Calculer $d(x, F)^2$.**

*Écrire un entier ou une fraction irréductible.*`,
answer: qa(num, den), placeholder: 'Entier ou fraction',
hint1: r`Commence par comparer $u$ et $v$ : la base de $F$ a une propriété utile.`, hint2: r`$d(x, F)^2 = \|x\|^2 - \|p(x)\|^2$, et pour une base orthogonale $\|p(x)\|^2 = \dfrac{\langle x, u \rangle^2}{\|u\|^2} + \dfrac{\langle x, v \rangle^2}{\|v\|^2}$.`,
solution: r`$\langle u, v \rangle = 0$ : $(u, v)$ est une base orthogonale de $F$.

$\langle x, u \rangle = ${a}$, $\|u\|^2 = ${A}$, $\langle x, v \rangle = ${b}$ et $\|v\|^2 = ${B}$. Donc
$$\|p(x)\|^2 = \frac{${par(a)}^2}{${A}} + \frac{${par(b)}^2}{${B}} = ${ff(a * a * B + b * b * A, den)}.$$

$p(x)$ et $x - p(x)$ sont orthogonaux : d'après Pythagore, $d(x, F)^2 = \|x\|^2 - \|p(x)\|^2 = ${N} - ${ff(a * a * B + b * b * A, den)} = ${ff(num, den)}$.`
});
};
const retrouverPlan = () => {
let b, c, k, p, x;
do { b = rnd(-3, 3); c = rnd(-3, 3); k = rnd(-3, 3, [0]); const y = rnd(-3, 3), z = rnd(-3, 3); p = [-(b * y + c * z), y, z]; x = [p[0] + k, p[1] + k * b, p[2] + k * c]; } while (!b || !c || Math.max(...p.map(Math.abs), ...x.map(Math.abs)) > 9 || !p.some(Boolean));
const d = x.map((t, i) => t - p[i]);
return exo({
title: 'Retrouver un plan à partir d\'un projeté', skill: 'Utiliser que x - p(x) est orthogonal au sous-espace',
statement: r`Dans $\mathbb{R}^3$ euclidien canonique, le projeté orthogonal de $x = ${vec(x)}$ sur un plan vectoriel $P$ est $p(x) = ${vec(p)}$.

Le plan $P$ a pour équation $x + by + cz = 0$. **Donner $(b ; c)$.**`,
answer: rep([b, c]), placeholder: '(b ; c)',
hint1: r`Calcule $x - p(x)$. Quelle est sa position par rapport au plan $P$ ?`, hint2: r`Un vecteur normal $(\alpha, \beta, \gamma)$ donne l'équation $\alpha x + \beta y + \gamma z = 0$.`,
solution: r`$x - p(x) = ${vec(d)}$ est orthogonal à $P$ et n'est pas nul : c'est un vecteur normal. Une équation de $P$ est donc $${lin(d, XYZ)} = 0$.

${d[0] === 1 ? 'On lit directement' : `On divise par $${d[0]}$ pour que le coefficient de $x$ soit $1$ :`} $b = ${b}$ et $c = ${c}$.

**Contrôle.** $p(x) = ${vec(p)}$ doit être dans $P$ : on vérifie que $${lin([1, b, c], XYZ)}$ est nul pour ces coordonnées.`
});
};
const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-PRE'(tier) {
return tire(tier, {
1: [psMatrices, normeComb, coordOrtho],
2: [projFigure, normalePlan, paramOrtho],
3: [regression, schmidt3, matProj, erreurPre, manquePre, jugerPre, ordrePre],
4: [schmidtPoly, distanceR4, retrouverPlan, ordrePre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-PRE"] = "9b4ae3";
