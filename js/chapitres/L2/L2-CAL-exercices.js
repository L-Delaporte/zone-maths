// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_CAL(tier) {
const more = this._L23_more('L2CAL', tier);
if (more) return more;
const shape = () => {
const a = this.randNonZero(-4, 4), b = this.randNonZero(-3, 3), c = this.randNonZero(-5, 5);
if (Math.random() < 0.5) {
return { str: this.poly([[a, 'x^2y'], [b, 'y^3'], [c, 'x']]), g: (x, y) => [2 * a * x * y + c, a * x * x + 3 * b * y * y],
gs: `\\left(${this.poly([[2 * a, 'xy'], [c, '']])}, ${this.poly([[a, 'x^2'], [3 * b, 'y^2']])}\\right)` };
}
return { str: this.poly([[a, 'xy^2'], [b, 'x^3'], [c, 'y']]), g: (x, y) => [a * y * y + 3 * b * x * x, 2 * a * x * y + c],
gs: `\\left(${this.poly([[a, 'y^2'], [3 * b, 'x^2']])}, ${this.poly([[2 * a, 'xy'], [c, '']])}\\right)` };
};
if (tier === 1) {
const f = shape();
const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
const [gx, gy] = f.g(x0, y0);
const A = (u, v) => `$\\nabla f(${x0}, ${y0}) = (${u}, ${v})$`;
return this._mcqMots('Reprends les deux dérivées partielles une par une, l\'autre variable restant constante, puis remplace.', 'L2-CAL', 1, 'Gradient d\'une fonction de deux variables',
'Calculer les dérivées partielles',
`Soit $f(x, y) = ${f.str}$. Calculer $\\nabla f(${x0}, ${y0})$.`,
A(gx, gy),
[
[A(gy, gx), "Les deux dérivées partielles ont été échangées : la première coordonnée du gradient est la dérivée par rapport à $x$."],
[A(-gx, gy), "Reprends la dérivée par rapport à $x$, en faisant attention aux signes au moment de remplacer."],
[A(gx + 1, gy - 1), "Reprends les deux dérivées partielles une par une, l'autre variable restant constante, puis remplace."],
[A(gx, -gy), "Reprends la dérivée par rapport à $y$, en faisant attention aux signes au moment de remplacer."],
[A(gx + 2, gy), "Reprends la dérivée par rapport à $x$ terme par terme : $y$ y est traité comme une constante."]
],
'$\\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}\\right)$.',
'Dérive par rapport à une variable en traitant l\'autre comme une constante.',
`$\\nabla f(x, y) = ${f.gs}$, donc ${A(gx, gy)}.`
);
}
const quad = () => {
let a, b, c;
do { a = this.randNonZero(-3, 3); b = this.randInt(-4, 4); c = this.randNonZero(-3, 3); } while (4 * a * c - b * b === 0);
const x0 = this.randInt(-3, 3), y0 = this.randInt(-3, 3);
const d = -(2 * a * x0 + b * y0), e = -(b * x0 + 2 * c * y0);
return { a, b, c, d, e, x0, y0, str: this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2'], [d, 'x'], [e, 'y']]) };
};
if (tier === 2) {
const Q = quad();
const P = (x, y) => `$(${x}, ${y})$`;
return this.makeMcq('L2-CAL', 2, 'Point critique d\'une fonction de deux variables',
'Résoudre $\\nabla f = 0$',
`Déterminer l'unique point critique de $f(x, y) = ${Q.str}$.`,
P(Q.x0, Q.y0),
[
[P(-Q.x0, -Q.y0), 'Vérifier les signes : en ce point, les deux dérivées partielles s\'annulent-elles ?'],
[P(Q.y0, Q.x0), 'Les deux coordonnées ont été échangées. Remplacer dans les deux dérivées partielles pour s\'en assurer.'],
[P(Q.x0, -Q.y0), 'Reprendre le calcul de $y$ : en ce point, les deux dérivées partielles ne sont pas nulles toutes les deux.'],
[P(-Q.x0, Q.y0), 'Reprendre le calcul de $x$ : en ce point, les deux dérivées partielles ne sont pas nulles toutes les deux.'],
...(Q.x0 || Q.y0 ? [[1, 0]] : [[1, 0], [0, 1], [1, 1]]).map(([i, j]) => [P(Q.x0 + i, Q.y0 + j), 'Remplacer $x$ et $y$ par ces valeurs dans les deux dérivées partielles : s\'annulent-elles toutes les deux ?'])
].filter(([x]) => x !== P(Q.x0, Q.y0)),
'Un point critique annule les deux dérivées partielles.',
`$\\frac{\\partial f}{\\partial x} = ${this.poly([[2 * Q.a, 'x'], [Q.b, 'y'], [Q.d, '']])}$ et $\\frac{\\partial f}{\\partial y} = ${this.poly([[Q.b, 'x'], [2 * Q.c, 'y'], [Q.e, '']])}$.`,
`Le système $${this.poly([[2 * Q.a, 'x'], [Q.b, 'y'], [Q.d, '']])} = 0$, $${this.poly([[Q.b, 'x'], [2 * Q.c, 'y'], [Q.e, '']])} = 0$ a pour déterminant $${4 * Q.a * Q.c - Q.b * Q.b} \\neq 0$ et pour unique solution ${P(Q.x0, Q.y0)}.`
);
}
if (tier === 3) {
const vise = this.randInt(0, 2);
let Q = quad();
for (let i = 0; i < 200 && vise !== (4 * Q.a * Q.c < Q.b * Q.b ? 2 : Q.a > 0 ? 0 : 1); i++) Q = quad();
const D = 4 * Q.a * Q.c - Q.b * Q.b;
const kind = D > 0 ? (Q.a > 0 ? 'min' : 'max') : 'selle';
const S = { min: 'Un minimum local', max: 'Un maximum local', selle: 'Un point selle (col)', nc: 'On ne peut pas conclure' };
return Object.assign(this.makeMcq('L2-CAL', 3, 'Nature d\'un point critique',
'Utiliser la matrice hessienne (notations de Monge)',
`La fonction $f(x, y) = ${Q.str}$ admet un unique point critique $(${Q.x0}, ${Q.y0})$. Quelle est sa nature ?`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
`Hessienne : $H = ${this._L2_pm([[2 * Q.a, Q.b], [Q.b, 2 * Q.c]])}$.`,
'$rt - s^2 > 0$ : extremum (minimum si $r > 0$) ; $rt - s^2 < 0$ : point selle.',
`$r = ${2 * Q.a}$, $s = ${Q.b}$, $t = ${2 * Q.c}$ : $rt - s^2 = ${D} ${D > 0 ? `> 0$ et $r ${Q.a > 0 ? '> 0' : '< 0'}$ : ${kind === 'min' ? 'minimum' : 'maximum'} local` : '< 0$ : point selle'}.`
), {
fautes: Object.keys(S).filter((k) => k !== kind).map((k) => ({
a: S[k], m: k === 'nc' ? 'On ne peut pas conclure seulement quand $rt - s^2 = 0$. Calcule cette quantité avec les dérivées secondes.'
: 'Calcule d\'abord $rt - s^2$ avec les dérivées secondes. Le signe de $r$ ne sert que si cette quantité est strictement positive.'
}))
});
}
const f = shape();
const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
const [gx, gy] = f.g(x0, y0);
const [p0, q0, r] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [1, 0, 1], [0, 1, 1]]);
const p = p0 * this.randChoice([1, -1]), q = q0 * this.randChoice([1, -1]);
const num = gx * p + gy * q;
const ans = this.frac(num, r);
const u = r === 1 ? `(${p}, ${q})` : `\\left(${this.frac(p, r)}, ${this.frac(q, r)}\\right)`;
return this.makeMcq('L2-CAL', 4, 'Dérivée directionnelle',
'Utiliser $D_u f(a) = \\langle \\nabla f(a), u \\rangle$',
`Soit $f(x, y) = ${f.str}$ et le vecteur unitaire $u = ${u}$. Calculer la dérivée de $f$ en $(${x0}, ${y0})$ dans la direction $u$.`,
`$D_u f(${x0}, ${y0}) = ${ans}$`,
[this.frac(gx + gy, 1), this.frac(num, 1), this.frac(gx * q + gy * p, r), this.frac(num, r * r), this.frac(-num, r)].map((x) => `$D_u f(${x0}, ${y0}) = ${x}$`),
'$f$ est de classe $\\mathcal{C}^1$ : $D_u f(a) = \\nabla f(a) \\cdot u$.',
`$\\nabla f(${x0}, ${y0}) = (${gx}, ${gy})$.`,
`$D_u f(${x0}, ${y0}) = ${[[gx, p], [gy, q]].filter(([g, c]) => g !== 0 && c !== 0).map(([g, c]) => `${this.paren(g)} \\times ${this.paren(this.frac(c, r))}`).join(' + ').replace(/(.+)/, '$1 = ')}${ans}$.`
);
},
_L2CAL_fams(tier) {
return {
1: [this._L2CAL_jac, this._L2CAL_dxy],
2: [this._L2CAL_chain, this._L2CAL_jacdet],
3: [this._L2CAL_hess, this._L2CAL_tangent, this._L2CAL_levelSlope],
4: [this._L2CAL_minVal, this._L2CAL_lagrange]
}[tier];
},
_L2CAL_jac() {
const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3), d = this.randInt(-4, 4);
const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
const J = [[2 * a * x0 * y0, a * x0 * x0], [b, 2 * c * y0]];
const F1 = this.poly([[a, 'x^2y'], [d, '']]), F2 = this.poly([[b, 'x'], [c, 'y^2']]);
const T = (v) => `$(a ; b ; c ; d) = ${this._L23_tup(v)}$`;
return this._L23_mcq('L2-CAL', 1, 'Matrice jacobienne',
'Écrire la matrice jacobienne d\'une fonction de $\\mathbb{R}^2$ dans $\\mathbb{R}^2$',
`Soit $F(x, y) = (${F1}, ${F2})$. On note $J_F(${x0}, ${y0}) = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ sa matrice jacobienne en $(${x0}, ${y0})$. Donner $(a ; b ; c ; d)$.`,
T(J.flat()),
[[T([J[0][0], J[1][0], J[0][1], J[1][1]]), 'C\'est la matrice transposée : chaque ligne de la jacobienne contient les dérivées partielles d\'une même composante de $F$.'], [T([J[0][1], J[0][0], J[1][1], J[1][0]]), 'Les colonnes sont échangées : la première contient les dérivées par rapport à $x$, la seconde les dérivées par rapport à $y$.'], [T([a * x0 * x0 * y0 + d, 0, b * x0, c * y0 * y0]), 'Les termes de $F$ ont été évalués au point sans être dérivés.'], [T(J.flat().map((x) => -x)), 'Erreur de signe sur tous les coefficients : dériver $x^2y$, $x$ ou $y^2$ n\'introduit aucun signe moins.'], [T([a * x0 * y0, a * x0 * x0, b, c * y0]), 'Le facteur $2$ est oublié en dérivant les carrés $x^2$ et $y^2$.'], [T([2 * a * x0 * y0 + d, a * x0 * x0 + d, b, 2 * c * y0]), 'La dérivée d\'une constante est nulle : le terme constant de la première composante ne doit pas rester.']],
'La ligne $i$ de la jacobienne contient les dérivées partielles de la $i$-ème composante.',
'$J_F = \\begin{pmatrix} \\partial_x F_1 & \\partial_y F_1 \\\\ \\partial_x F_2 & \\partial_y F_2 \\end{pmatrix}$.',
`$\\partial_x F_1 = ${this.coefStr(2 * a, 'xy')}$, $\\partial_y F_1 = ${this.coefStr(a, 'x^2')}$, $\\partial_x F_2 = ${b}$, $\\partial_y F_2 = ${this.coefStr(2 * c, 'y')}$. En $(${x0}, ${y0})$ : $J_F = ${this._L2_pm(J)}$.`,
`(${J.flat().join(';')})`, 'Saisir (a;b;c;d).'
);
},
_L2CAL_dxy() {
const a = this.randNonZero(-4, 4), b = this.randNonZero(-3, 3), c = this.randInt(-5, 5);
const p = this.randInt(1, 3), q = this.randInt(1, 2);
const x0 = this.randNonZero(-2, 2), y0 = this.randNonZero(-2, 2);
const mono = (e1, e2) => `${e1 ? (e1 === 1 ? 'x' : `x^${e1}`) : ''}${e2 ? (e2 === 1 ? 'y' : `y^${e2}`) : ''}`;
const f = this.poly([[a, mono(p, q)], [b, 'x^2'], [c, 'y']]);
const ans = a * p * q * x0 ** (p - 1) * y0 ** (q - 1);
return this.makeMcq('L2-CAL', 1, 'Dérivée partielle croisée',
'Calculer une dérivée partielle d\'ordre 2',
`Soit $f(x, y) = ${f}$. Calculer $\\frac{\\partial^2 f}{\\partial x \\partial y}(${x0}, ${y0})$.`,
`$\\frac{\\partial^2 f}{\\partial x \\partial y}(${x0}, ${y0}) = ${ans}$`,
[[a * p * (p - 1) * (p > 1 ? x0 ** (p - 2) : 0) * y0 ** q + 2 * b, 'C\'est $\\frac{\\partial^2 f}{\\partial x^2}$ : l\'une des deux dérivations doit se faire par rapport à $y$.'], [a * q * (q - 1) * x0 ** p, 'C\'est $\\frac{\\partial^2 f}{\\partial y^2}$ : l\'une des deux dérivations doit se faire par rapport à $x$.'], [a * x0 ** (p - 1) * y0 ** (q - 1), 'Les exposants ont baissé d\'une unité, mais ils n\'ont pas été mis en facteur.'], [a * p * x0 ** (p - 1) * y0 ** q + 2 * b * x0, 'C\'est $\\frac{\\partial f}{\\partial x}$, une dérivée première : il reste à dériver par rapport à $y$.'], [a * q * x0 ** p * y0 ** (q - 1) + c, 'C\'est $\\frac{\\partial f}{\\partial y}$, une dérivée première : il reste à dériver par rapport à $x$.'], [-ans, 'Erreur de signe : à vérifier sur le coefficient et sur les puissances de $x$ et de $y$ au point donné.']]
.filter(([x], i, l) => x !== ans && l.findIndex(([z]) => z === x) === i).map(([x, m]) => [`$\\frac{\\partial^2 f}{\\partial x \\partial y}(${x0}, ${y0}) = ${x}$`, m]),
'Dérive d\'abord par rapport à $y$, puis le résultat par rapport à $x$ (Schwarz : l\'ordre est indifférent).',
'Les termes qui ne dépendent que d\'une seule variable disparaissent dans la dérivée croisée.',
`$\\frac{\\partial f}{\\partial y} = ${this.poly([[a * q, mono(p, q - 1)], [c, '']])}$, puis $\\frac{\\partial^2 f}{\\partial x \\partial y} = ${this.poly([[a * p * q, mono(p - 1, q - 1)]])}$, qui vaut $${ans}$ en $(${x0}, ${y0})$.`
);
},
_L2CAL_chain() {
const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3);
const f = this.poly([[a, 'x^2'], [b, 'xy']]);
const al = this.randNonZero(-3, 3), be = this.randInt(-3, 3), ga = this.randNonZero(-2, 2), de = this.randInt(-3, 3);
const t0 = this.randInt(-2, 2);
const X = al * t0 + be, Y = ga * t0 * t0 + de, Xp = al, Yp = 2 * ga * t0;
const fx = 2 * a * X + b * Y, fy = b * X;
const ans = fx * Xp + fy * Yp;
return this.makeMcq('L2-CAL', 2, 'Dérivée d\'une fonction composée',
'Appliquer la règle de la chaîne $g\'(t) = \\partial_x f \\, x\'(t) + \\partial_y f \\, y\'(t)$',
`Soit $f(x, y) = ${f}$ et $g(t) = f(x(t), y(t))$ avec $x(t) = ${this.poly([[al, 't'], [be, '']])}$ et $y(t) = ${this.poly([[ga, 't^2'], [de, '']])}$. Calculer $g'(${t0})$.`,
`$g'(${t0}) = ${ans}$`,
[[fx + fy, 'Les dérivées $x\'(t)$ et $y\'(t)$ sont oubliées : chaque dérivée partielle doit être multipliée par l\'une d\'elles.'], [fx * Xp, 'Il manque la contribution de $y(t)$ : la variable $t$ agit aussi sur $f$ par sa seconde variable.'], [fy * Yp + fx, 'La dérivée partielle par rapport à $x$ n\'a pas été multipliée par $x\'(t)$.'], [-ans, 'Erreur de signe : à vérifier sur les dérivées partielles, puis sur $x\'(t)$ et $y\'(t)$ à l\'instant donné.'], [fx * Yp + fy * Xp, 'Les produits sont croisés : chaque dérivée partielle se multiplie par la dérivée de la même variable.'], [fy * Yp, 'Il manque la contribution de $x(t)$ : la variable $t$ agit aussi sur $f$ par sa première variable.']].map(([x, m]) => [`$g'(${t0}) = ${x}$`, m]),
'Règle de la chaîne : $g\'(t) = \\frac{\\partial f}{\\partial x}(x(t), y(t)) \\, x\'(t) + \\frac{\\partial f}{\\partial y}(x(t), y(t)) \\, y\'(t)$.',
`Calcule d'abord le point $(x(${t0}), y(${t0}))$ et les dérivées $x'(${t0})$, $y'(${t0})$.`,
`$(x(${t0}), y(${t0})) = (${X}, ${Y})$, $x'(${t0}) = ${Xp}$, $y'(${t0}) = ${Yp}$. $\\partial_x f = ${this.poly([[2 * a, 'x'], [b, 'y']])}$ vaut $${fx}$ et $\\partial_y f = ${this.coefStr(b, 'x')}$ vaut $${fy}$. Donc $g'(${t0}) = ${[[fx, Xp], [fy, Yp]].filter(([u, w]) => u !== 0 && w !== 0).map(([u, w]) => `${this.paren(u)} \\times ${this.paren(w)}`).join(' + ').replace(/(.+)/, '$1 = ')}${ans}$.`
);
},
_L2CAL_jacdet() {
const kind = this.randChoice(['sq', 'prod', 'mix']);
const u0 = this.randNonZero(-3, 3), v0 = this.randNonZero(-3, 3);
let phi, J;
if (kind === 'sq') { phi = '(u^2 - v^2, 2uv)'; J = [[2 * u0, -2 * v0], [2 * v0, 2 * u0]]; }
else if (kind === 'prod') { phi = '(u + v, uv)'; J = [[1, 1], [v0, u0]]; }
else { const k = this.randNonZero(-3, 3); phi = `(${this.poly([[1, 'u'], [k, 'v^2']])}, ${this.poly([[1, 'u^2'], [1, 'v']])})`; J = [[1, 2 * k * v0], [2 * u0, 1]]; }
const ans = J[0][0] * J[1][1] - J[0][1] * J[1][0];
return this.makeMcq('L2-CAL', 2, 'Jacobien d\'un changement de variables',
'Calculer un déterminant jacobien',
`Soit $\\varphi(u, v) = ${phi}$. Calculer le jacobien $\\det J_\\varphi(${u0}, ${v0})$.`,
`$\\det J_\\varphi(${u0}, ${v0}) = ${ans}$`,
[J[0][0] * J[1][1] + J[0][1] * J[1][0], -ans, J[0][0] + J[1][1], ans + 1].map((x) => `$\\det J_\\varphi(${u0}, ${v0}) = ${x}$`),
'La matrice jacobienne a pour lignes les gradients des deux composantes de $\\varphi$.',
'Calcule les quatre dérivées partielles en $(u, v)$, puis évalue au point avant de calculer le déterminant.',
`$J_\\varphi(${u0}, ${v0}) = ${this._L2_pm(J)}$, donc $\\det J_\\varphi(${u0}, ${v0}) = ${this.paren(J[0][0])} \\times ${this.paren(J[1][1])} - ${this.paren(J[0][1])} \\times ${this.paren(J[1][0])} = ${ans}$.`
);
},
_L2CAL_hess() {
const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randNonZero(-3, 3);
const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
const f = this.poly([[a, 'x^3'], [b, 'x^2y'], [c, 'y^3']]);
const r = 6 * a * x0 + 2 * b * y0, s = 2 * b * x0, t = 6 * c * y0;
const T = (v) => `$(r ; s ; t) = ${this._L23_tup(v)}$`;
return this._L23_mcq('L2-CAL', 3, 'Hessienne en un point',
'Calculer les dérivées secondes (notations de Monge)',
`Soit $f(x, y) = ${f}$. Calculer, au point $(${x0}, ${y0})$, $r = \\frac{\\partial^2 f}{\\partial x^2}$, $s = \\frac{\\partial^2 f}{\\partial x \\partial y}$ et $t = \\frac{\\partial^2 f}{\\partial y^2}$. Donner $(r ; s ; t)$.`,
T([r, s, t]),
[T([t, s, r]), T([3 * a * x0 * x0 + 2 * b * x0 * y0, b * x0 * x0, 3 * c * y0 * y0]), T([r, 2 * s, t]), T([-r, -s, -t])].filter((x) => x !== T([r, s, t])),
'Calcule d\'abord le gradient, puis dérive chacune de ses composantes.',
'La hessienne $\\begin{pmatrix} r & s \\\\ s & t \\end{pmatrix}$ est symétrique (théorème de Schwarz).',
`$\\partial_x f = ${this.poly([[3 * a, 'x^2'], [2 * b, 'xy']])}$, $\\partial_y f = ${this.poly([[b, 'x^2'], [3 * c, 'y^2']])}$. Donc $r = ${this.poly([[6 * a, 'x'], [2 * b, 'y']])}$, $s = ${this.coefStr(2 * b, 'x')}$, $t = ${this.coefStr(6 * c, 'y')}$ ; en $(${x0}, ${y0})$ : $(r ; s ; t) = ${this._L23_tup([r, s, t])}$.`,
`(${r};${s};${t})`, 'Saisir (r;s;t).'
);
},
_L2CAL_tangent() {
const a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randInt(-4, 4);
const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
const f = this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']]);
const z0 = a * x0 * x0 + b * x0 * y0 + c * y0 * y0;
const fx = 2 * a * x0 + b * y0, fy = b * x0 + 2 * c * y0;
const g = z0 - fx * x0 - fy * y0;
const T = (v) => `$(\\alpha ; \\beta ; \\gamma) = ${this._L23_tup(v)}$`;
return this._L23_mcq('L2-CAL', 3, 'Plan tangent à une surface',
'Écrire l\'équation du plan tangent $z = f(a) + \\nabla f(a) \\cdot (X - a)$',
`Soit la surface $\\Sigma : z = ${f}$. Son plan tangent au point d'abscisses $(${x0}, ${y0})$ a pour équation $z = \\alpha x + \\beta y + \\gamma$. Donner $(\\alpha ; \\beta ; \\gamma)$.`,
T([fx, fy, g]),
[[T([fx, fy, z0]), 'Le troisième nombre est l\'altitude du point de contact. Or $\\gamma$ est la valeur de $z$ sur le plan pour $x = y = 0$.'], [T([fy, fx, g]), 'Les deux dérivées partielles sont échangées : $\\alpha$ multiplie $x$, c\'est la dérivée par rapport à $x$.'], [T([fx, fy, -g]), 'Le signe de $\\gamma$ est à revoir : le plan doit passer par le point de contact.'], [T([2 * a, 2 * c, g]), 'Les dérivées partielles doivent être évaluées au point de contact, sans oublier le terme en $xy$.'], [T([a, b, c]), 'Ce sont les coefficients de l\'équation de la surface : il faut d\'abord calculer les dérivées partielles.']],
'Plan tangent au graphe de $f$ en $(x_0, y_0)$ : $z = f(x_0, y_0) + \\partial_x f(x_0, y_0)(x - x_0) + \\partial_y f(x_0, y_0)(y - y_0)$.',
`Calcule $f(${x0}, ${y0})$ et les deux dérivées partielles en ce point, puis développe.`,
`$f(${x0}, ${y0}) = ${z0}$, $\\partial_x f = ${this.poly([[2 * a, 'x'], [b, 'y']])}$ vaut $${fx}$, $\\partial_y f = ${this.poly([[b, 'x'], [2 * c, 'y']])}$ vaut $${fy}$. Le plan tangent est $z = ${this.poly([[fx, 'x'], [fy, 'y'], [g, '']])}$.`,
`(${fx};${fy};${g})`, 'Saisir (α;β;γ).'
);
},
_L2CAL_levelSlope() {
let a, b, c, x0, y0, fx, fy;
do {
a = this.randNonZero(-3, 3); b = this.randInt(-3, 3); c = this.randNonZero(-3, 3);
x0 = this.randNonZero(-3, 3); y0 = this.randNonZero(-3, 3);
fx = 2 * a * x0 + b * y0; fy = b * x0 + 2 * c * y0;
} while (fx === 0 || fy === 0);
const f = this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']]);
const ans = this.frac(-fx, fy);
const M = (s) => `$m = ${s}$`;
const shift = (v, k) => `(${v} ${k < 0 ? '+' : '-'} ${Math.abs(k)})`;
return this.makeMcq('L2-CAL', 3, 'Tangente à une ligne de niveau',
'Utiliser l\'orthogonalité du gradient et de la ligne de niveau',
`Soit $f(x, y) = ${f}$. Déterminer la pente $m$ de la tangente au point $(${x0}, ${y0})$ à la ligne de niveau de $f$ passant par ce point.`,
M(ans),
[[this.frac(fx, fy), 'Erreur de signe : le long de la tangente, $\\partial_x f \\, dx + \\partial_y f \\, dy = 0$, et la pente est $\\frac{dy}{dx}$.'], [this.frac(fy, fx), 'C\'est la pente de la direction du gradient, qui est perpendiculaire à la ligne de niveau.'], [this.frac(-fy, fx), 'Le quotient est renversé : le long de la tangente, $\\partial_x f \\, dx + \\partial_y f \\, dy = 0$, et la pente est $\\frac{dy}{dx}$.'], [String(-fx), 'Il manque la division par la dérivée partielle par rapport à $y$.'], [String(fy), 'C\'est la dérivée partielle par rapport à $y$ au point donné, et non la pente d\'une droite du plan $(x, y)$.'], [String(fx), 'C\'est la dérivée partielle par rapport à $x$ au point donné, et non la pente d\'une droite du plan $(x, y)$.']].map(([x, m]) => [M(x), m]),
'En un point où $\\nabla f \\neq 0$, la tangente à la ligne de niveau est orthogonale au gradient.',
`Ici $\\nabla f(${x0}, ${y0}) = (${fx}, ${fy})$ : écris l'équation de la droite passant par le point et orthogonale à ce vecteur.`,
`$\\partial_x f = ${this.poly([[2 * a, 'x'], [b, 'y']])}$ vaut $${fx}$ et $\\partial_y f = ${this.poly([[b, 'x'], [2 * c, 'y']])}$ vaut $${fy}$. La tangente a pour équation $${fx === 1 ? '' : fx === -1 ? '-' : fx}${shift('x', x0)} ${fy < 0 ? '-' : '+'} ${Math.abs(fy) === 1 ? '' : Math.abs(fy)}${shift('y', y0)} = 0$, donc sa pente est $m = -\\frac{\\partial_x f}{\\partial_y f} = ${ans}$.`
);
},
_L2CAL_minVal() {
const a = this.randInt(1, 3), b = this.randInt(-3, 3), k = this.randChoice([1, 1, -1]);
const f = this.poly([[1, 'x^3'], [-3 * a * a, 'x'], [k, 'y^2'], [-2 * b * k, 'y']]);
const isMin = k === 1;
const xs = isMin ? a : -a;
const val = xs ** 3 - 3 * a * a * xs + k * (b * b - 2 * b * b);
const lab = isMin ? 'minimum' : 'maximum';
return this.makeMcq('L2-CAL', 4, 'Valeur d\'un extremum local',
'Déterminer les points critiques puis leur nature par la hessienne',
`La fonction $f(x, y) = ${f}$ admet deux points critiques, dont un seul est un extremum local (un ${lab}). Calculer la valeur de ce ${lab} local.`,
`$\\text{${lab}} = ${val}$`,
[-(xs ** 3) + 3 * a * a * xs + k * (b * b - 2 * b * b), val - k * b * b, -val, xs ** 3 - 3 * a * a * xs].filter((x) => x !== val).map((x) => `$\\text{${lab}} = ${x}$`),
'Résous $\\nabla f = 0$ : les deux équations sont découplées.',
'Au point critique, calcule $r t - s^2$ : extremum si $rt - s^2 > 0$, point selle si $rt - s^2 < 0$.',
`$\\partial_x f = 3x^2 - ${3 * a * a} = 0$ donne $x = \\pm ${a}$, et $\\partial_y f = ${this.poly([[2 * k, 'y'], [-2 * b * k, '']])} = 0$ donne $y = ${b}$. Hessienne : $r = 6x$, $s = 0$, $t = ${2 * k}$. En $(${xs}, ${b})$ : $rt - s^2 = ${6 * xs * 2 * k} > 0$ et $r ${isMin ? '> 0' : '< 0'}$ : ${lab} local ; l'autre point est un point selle. Valeur : $f(${xs}, ${b}) = ${val}$.`
);
},
_L2CAL_lagrange() {
let a, b, c;
do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); c = this.randNonZero(-6, 6); } while (this.gcd(this.gcd(a, b), c) !== 1);
const n2 = a * a + b * b;
const ans = this.frac(c * c, n2);
return this.makeMcq('L2-CAL', 4, 'Extremum sous contrainte (multiplicateur de Lagrange)',
'Utiliser la condition $\\nabla f = \\lambda \\nabla g$',
`Déterminer le minimum de $f(x, y) = x^2 + y^2$ sous la contrainte $${this.poly([[a, 'x'], [b, 'y']])} = ${c}$.`,
`$\\min = ${ans}$`,
[this.frac(Math.abs(c), n2), this.frac(c * c, a * a + b * b + 2 * a * b || 1), this.frac(c * c, Math.abs(a) + Math.abs(b)), this.frac(c * c, 2 * n2)].map((x) => `$\\min = ${x}$`),
'Lagrange : en un extremum lié, $\\nabla f = \\lambda \\nabla g$ avec $g(x, y)$ le membre de gauche de la contrainte.',
`Ici $(2x, 2y) = \\lambda (${a}, ${b})$ : le point est colinéaire au vecteur normal de la droite.`,
`$(x, y) = \\frac{\\lambda}{2}(${a}, ${b})$ ; la contrainte donne $\\frac{\\lambda}{2} \\times ${n2} = ${c}$, donc $(x, y) = \\left(${this.frac(a * c, n2)}, ${this.frac(b * c, n2)}\\right)$ et $x^2 + y^2 = ${ans}$. Le minimum existe car $x^2 + y^2 \\to +\\infty$ quand on s'éloigne sur la droite ; il est atteint en l'unique point vérifiant la condition, et c'est le carré de la distance de l'origine à la droite.`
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
const co = (k) => (k === 1 ? '' : k === -1 ? '-' : `${k}`);
const sim = (n, d = 1) => G.simplifyFraction(n, d);
const plus = (a, b) => sim(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const moins = (a, b) => plus(a, [-b[0], b[1]]);
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const fq = (a) => ff(a[0], a[1]);
const rq = (a) => qa(a[0], a[1]);
const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
const vec = (l) => `(${l.join(', ')})`;
const rep = (l) => `(${l.join(';')})`;
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const col = (v) => mat(v.map((x) => [x]));
const pui = (x, n) => (n === 0 ? '' : n === 1 ? x : n < 10 ? `${x}^${n}` : `${x}^{${n}}`);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const BORNE = /(\\(?:i?int|sum)_(?:\{(?:[^{}]|\{[^{}]*\})*\}|[^\\{}]|\\[a-z]+)|\\right\]_(?:\{[^{}]*\}|[^\\{}])|\\big\]_(?:\{[^{}]*\}|[^\\{}])|\\mathcal\{C\})\^(?:1(?!\d)|\{1\})/g;
const aere = (x) => x.replace(BORNE, (m, a) => a + '^{\\,1}');
const tire = (tier, familles) => {
if (!familles[tier]) return null;
const q = pick(familles[tier])();
['statement', 'solution', 'hint1', 'hint2'].forEach((k) => { if (q[k]) q[k] = aere(q[k]); });
if (q.options) { q.options = q.options.map(aere); if (q.type === 'mcq') q.answer = aere(q.answer); }
return q;
};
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
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const aire = (pts, c = BLUE) => `<polygon points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
const trace = (pts, c = BLUE, w = 2.4, d = '') => `<polyline points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, uy = u) => {
const gx = 26, gy = 16, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * uy;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.35 : 1.6 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.35 : 1.6 });
for (let x = xmin; x <= xmax; x++) if (x) body += T(X(x), Y(0) + 13, x, { s: 11, w: 500 });
for (let y = ymin; y <= ymax; y++) if (y) body += T(X(0) - 6, Y(y) + 4, y, { s: 11, w: 500, a: 'end' });
return { X, Y, w: gx + 14 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * uy, body };
};
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const erreur = (sujet, competence, banque, indice, indice2) => {
const e = pick(banque)(), j = rnd(0, Math.max(0, Math.min(e.k - 1, e.l.length - 2)));
return Object.assign(G._errorQuestion({ sujet, competence, intro: j ? `${e.i}\n\n**Déjà vérifié, sans erreur.** ${e.l.slice(0, j).join(' ')}` : e.i, lignes: e.l.slice(j), fausse: e.k - j, pourquoi: e.p, correction: e.c, indice: e.h || indice, indice2: e.h2 || indice2 }), { fautes: autresLignes(e.k - j) });
};
const reperer = (o, oui, non) => {
const j = rnd(1, 3);
return G._multiQuestion({ titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2, propositions: melange(oui.map(([t, p]) => propo(t, true, p))).slice(0, j).concat(melange(non.map(([t, p]) => propo(t, false, p))).slice(0, 4 - j)) });
};
const domaine = (S, label, extra = null) => {
const xs = S.map((p) => p[0]), ys = S.map((p) => p[1]), P = plan(Math.min(0, ...xs) - 1, Math.max(0, ...xs) + 1, Math.min(0, ...ys) - 1, Math.max(0, ...ys) + 1, 34), M = S.map(([x, y]) => [P.X(x), P.Y(y)]);
return svg(P.w, P.h, label, P.body + aire(M) + trace(M.concat([M[0]])) + M.map(([x, y]) => dot(x, y, BLUE)).join('') + (extra ? extra(P) : ''));
};
const somme = (l) => l.reduce((a, b) => a + b, 0);
const poly = (l) => lin(l.map((t) => t[0]), l.map((t) => pui('x', t[1]) + pui('y', t[2])));
const evalP = (l, x, y) => l.reduce((s, [c, i, j]) => s + c * x ** i * y ** j, 0);
const dx = (l) => l.filter((t) => t[1]).map(([c, i, j]) => [c * i, i - 1, j]);
const dy = (l) => l.filter((t) => t[2]).map(([c, i, j]) => [c * j, i, j - 1]);
const pt = (a, b) => `(${a} ; ${b})`;
const deci = (n) => String(Math.round(n * 1e6) / 1e6).replace('.', '{,}');
const calApprox = () => {
const l = [[rnd(1, 3), 2, 0], [rnd(-3, 3, [0]), 1, 1], [rnd(1, 3), 0, 2]], a = rnd(-2, 3), b = rnd(-2, 3), h = rnd(-3, 3, [0]), k = rnd(-3, 3, [0]), f0 = evalP(l, a, b), p = evalP(dx(l), a, b), q = evalP(dy(l), a, b), v = f0 + (p * h + q * k) / 10;
if (!p || !q) return calApprox();
const dec = (n) => deci(n / 10), A = a ? `${a} + h` : 'h', B = b ? `${b} + k` : 'k';
return exo({
title: 'Valeur approchée par la différentielle', skill: 'Remplacer une fonction par son approximation affine',
statement: r`Soit $f(x, y) = ${poly(l)}$. On approche $f$ près de $${pt(a, b)}$ par son plan tangent, sans les termes d'ordre $2$.

**Quelle valeur approchée obtient-on pour $f(${dec(10 * a + h)} ; ${dec(10 * b + k)})$ ?**`,
answer: String(Math.round(v * 10) / 10), placeholder: 'Un nombre décimal',
hint1: r`Écris le point sous la forme $(${A} ; ${B})$. Que valent $h$ et $k$ ?`, hint2: r`$f(${A} ; ${B}) \approx f${pt(a, b)} + h\,\frac{\partial f}{\partial x}${pt(a, b)} + k\,\frac{\partial f}{\partial y}${pt(a, b)}$.`,
solution: r`**Au point $${pt(a, b)}$.** $f${pt(a, b)} = ${f0}$. De plus $\frac{\partial f}{\partial x} = ${poly(dx(l))}$ et $\frac{\partial f}{\partial y} = ${poly(dy(l))}$, qui valent $${p}$ et $${q}$.

**Écarts.** $h = ${dec(h)}$ et $k = ${dec(k)}$. Donc
$$f(${dec(10 * a + h)} ; ${dec(10 * b + k)}) \approx ${f0} + ${par(p)} \times ${h < 0 ? `(${dec(h)})` : dec(h)} + ${par(q)} \times ${k < 0 ? `(${dec(k)})` : dec(k)} = ${deci(v)}.$$

La valeur exacte est $${deci(evalP(l, a + h / 10, b + k / 10))}$ : l'erreur est de l'ordre de $h^2 + k^2$.`
});
};
const calDiff = () => {
const P = [[rnd(1, 3), rnd(1, 2), 1], [rnd(-3, 3, [0]), 0, rnd(1, 2)]], Q = [[rnd(1, 3), 2, 0], [rnd(-3, 3, [0]), 1, rnd(1, 2)]], a = rnd(-2, 3), b = rnd(-2, 3), h = rnd(-2, 3), k = rnd(-2, 3, [0]);
const J = [P, Q].map((l) => [evalP(dx(l), a, b), evalP(dy(l), a, b)]), v = J.map((l) => l[0] * h + l[1] * k); if (!h || (!v[0] && !v[1])) return calDiff();
return exo({
title: 'Image d\'un vecteur par la différentielle', skill: 'Utiliser la matrice jacobienne comme une application linéaire',
statement: r`Soit $F(x, y) = \left(${poly(P)},\ ${poly(Q)}\right)$, $a = ${pt(a, b)}$ et $h = ${pt(h, k)}$.

**Calculer le vecteur $dF_a(h)$.** *Écrire ses deux coordonnées.*`,
answer: rep(v), placeholder: 'Ex. : (7 ; -2)',
hint1: r`$dF_a$ est l'application linéaire dont la matrice est la jacobienne de $F$ en $a$.`, hint2: r`Une ligne par coordonnée de $F$, une colonne par variable. Remplace $x$ et $y$ par les coordonnées de $a$, puis multiplie par la colonne $h$.`,
solution: r`**Jacobienne.** $J_F(x, y) = ${mat([[poly(dx(P)), poly(dy(P))], [poly(dx(Q)), poly(dy(Q))]])}$, donc $J_F(a) = ${mat(J)}$.

**Image.** $dF_a(h) = ${mat(J)}${col([h, k])} = ${col(v)}$, c'est-à-dire $${pt(...v)}$.

Pour un petit déplacement $th$, on a $F(a + th) \approx F(a) + t\,dF_a(h)$.`
});
};
const calDroite = () => {
const A = rnd(-3, 4), B = rnd(-4, 5, [0]), C = rnd(-3, 4), D = rnd(1, 3), m = rnd(-3, 3, [0]), l = sim(A + B * m + C * m * m, 1 + D * m * m);
return exo({
title: 'Limite le long d\'une droite', skill: 'Étudier une fonction près d\'un point suivant une direction',
statement: r`Soit $f(x, y) = \frac{${lin([A, B, C], ['x^2', 'xy', 'y^2'])}}{x^2 + ${co(D)}y^2}$ pour $(x, y) \neq (0, 0)$.

**Quelle est la limite de $f(x, y)$ quand $(x, y)$ tend vers $(0, 0)$ sur la droite $y = ${co(m)}x$ ?**`,
answer: rq(l), placeholder: 'Entier ou fraction',
hint1: r`Remplace $y$ par $${co(m)}x$ dans l'expression de $f$.`, hint2: r`Tous les termes contiennent $x^2$ : simplifie avant de passer à la limite.`,
solution: r`Pour $x \neq 0$, $f(x, ${co(m)}x) = \frac{(${A + B * m + C * m * m})\,x^2}{${1 + D * m * m}x^2} = ${fq(l)}$ : la fonction est constante sur la droite.

La limite vaut donc $${fq(l)}$ **sur cette droite**. ${A + B * m + C * m * m === (1 + D * m * m) * A ? 'Sur' : 'Mais sur'} l'axe des abscisses, on trouve $${A}$${sim(A, 1)[0] === l[0] && l[1] === 1 ? r`, et sur la droite $y = ${co(-m)}x$, $${ff(A - B * m + C * m * m, 1 + D * m * m)}$` : ''} : ces valeurs diffèrent, donc $f$ n'a pas de limite en $(0, 0)$.`
});
};
const calOuverts = () => {
const a = rnd(1, 5), b = rnd(1, 5);
return reperer({
titre: 'Reconnaître un ouvert', competence: 'Dire si un ensemble du plan est ouvert',
sujet: r`Parmi ces parties de $\mathbb{R}^2$, lesquelles sont **ouvertes** ?`,
indice: r`Dans un ouvert, chaque point est le centre d'un petit disque entièrement contenu dans l'ensemble. Cherche un point du bord qui appartient à l'ensemble.`, indice2: r`Une condition $g(x, y) < c$ ou $g(x, y) \neq c$, avec $g$ continue, donne un ouvert. Avec $\le$ ou $=$, regarde les points où il y a égalité.`
}, [
[r`$\{(x, y) : x^2 + y^2 < ${a * a}\}$`, r`C'est une boule ouverte.`],
[r`$\{(x, y) : ${co(a)}x + y > ${b}\}$`, r`C'est un demi-plan sans sa droite frontière : image réciproque de $]${b} ; +\infty[$ par une fonction continue.`],
[r`$\{(x, y) : xy \neq ${a}\}$`, r`C'est le complémentaire de l'hyperbole $xy = ${a}$, qui est fermée.`],
[r`$\{(x, y) : 0 < x < ${a} \text{ et } y > ${b}\}$`, r`C'est une intersection finie d'ouverts.`],
[r`$\mathbb{R}^2$ privé du point $(${a}, ${b})$`, r`Autour de tout autre point, un petit disque évite $(${a}, ${b})$.`]
], [
[r`$\{(x, y) : x^2 + y^2 \le ${a * a}\}$`, r`Le point $(${a}, 0)$ est dans l'ensemble, mais tout disque centré en ce point en sort.`],
[r`$\{(x, y) : 0 < x < ${a} \text{ et } y \ge ${b}\}$`, r`Les points où $y = ${b}$ sont dans l'ensemble et sur son bord. Il n'est ni ouvert ni fermé.`],
[r`$\{(x, y) : y = ${co(a)}x\}$`, r`Une droite ne contient aucun disque.`],
[r`$\{(x, y) : xy \ge ${a}\}$`, r`Les points de l'hyperbole $xy = ${a}$ sont dans l'ensemble et sur son bord.`],
[r`$\{(x, 0) : 0 < x < ${a}\}$`, r`C'est un segment sans ses extrémités : ouvert dans $\mathbb{R}$, mais pas dans $\mathbb{R}^2$, car il ne contient aucun disque.`]
]);
};
const calProlonge = () => {
const k = rnd(1, 5), c = co(k), Q = 'x^2 + y^2';
return reperer({
titre: 'Prolonger par continuité en (0, 0)', competence: 'Prouver ou réfuter une limite en deux variables',
sujet: r`Ces fonctions sont définies pour $(x, y) \neq (0, 0)$. Lesquelles tendent vers $0$ quand $(x, y) \to (0, 0)$ ?`,
indice: r`En polaires, $x = r\cos(\theta)$ et $y = r\sin(\theta)$. Reste-t-il un facteur $r$ qui tend vers $0$, quel que soit $\theta$ ?`, indice2: r`Compare les degrés du numérateur et du dénominateur. Pour montrer qu'il n'y a pas de limite nulle, un seul chemin suffit : essaie $y = 0$, $y = x$ ou $y = x^2$.`
}, [
[r`$\frac{${c}x^2y}{${Q}}$`, r`Sa valeur absolue vaut $${c}r\cos^2(\theta)|\sin(\theta)| \le ${c}r$, qui tend vers $0$.`],
[r`$\frac{${c}x^3 + y^3}{${Q}}$`, r`En valeur absolue, elle est majorée par $${k + 1}r$.`],
[r`$\frac{${c}xy}{\sqrt{${Q}}}$`, r`Sa valeur absolue vaut $${c}r|\cos(\theta)\sin(\theta)| \le ${c}r$.`],
[r`$\frac{${c}x^2y^2}{${Q}}$`, r`Elle est majorée par $${c}r^2$.`],
[r`$${c}y\sin\left(\frac{1}{${Q}}\right)$`, r`Sa valeur absolue est majorée par $${c}|y|$.`]
], [
[r`$\frac{${c}xy}{${Q}}$`, r`Sur la droite $y = x$, elle vaut $${ff(k, 2)}$.`],
[r`$\frac{x^2 - y^2}{${Q}}$`, r`Sur l'axe des abscisses, elle vaut $1$.`],
[r`$\frac{${c}x^2y}{x^4 + y^2}$`, r`Elle tend vers $0$ sur chaque droite, mais elle vaut $${ff(k, 2)}$ sur la parabole $y = x^2$.`],
[r`$\frac{${c}x}{${Q}}$`, r`Sur l'axe des abscisses, elle vaut $\frac{${k}}{x}$, qui n'est pas bornée.`],
[r`$\frac{${c}xy^2}{x^2 + y^4}$`, r`Elle vaut $${ff(k, 2)}$ sur la parabole $x = y^2$.`]
]);
};
const calNiveaux = () => {
const [u, v] = pick([[1, 2], [2, 1], [1, 1], [1, 3], [3, 1], [1, -1], [1, -2], [2, -1]]), s = rnd(1, 2) * pick([1, -1]), c0 = rnd(-3, 5), P = plan(-3, 3, -3, 3, 40), lignes = [], coupe = (n) => {
const R = []; for (let x = -3; x <= 3; x++) { const y = (n - u * x) / v; if (Number.isInteger(y) && Math.abs(y) <= 3) R.push([x, y]); } return R;
};
const pas = Math.max(Math.abs(u), Math.abs(v)), plat = Math.abs(v) >= Math.abs(u), L0 = [-3, -2, -1, 0, 1, 2, 3].map((k) => k * pas).filter((n) => coupe(n).length > 1).slice(rnd(0, 1)).slice(0, 4); if (L0.length < 3) return calNiveaux();
const txt = []; let body = P.body;
L0.forEach((n) => {
const K = coupe(n), A = K[0], B = K[K.length - 1]; txt.push(`niveau ${c0 + s * n} passant par ${vec(A)}, ${vec(B)}`); lignes.push([n, A, B]);
const bord = []; for (const x of [-3, 3]) { const y = (n - u * x) / v; if (Math.abs(y) <= 3) bord.push([x, y]); } for (const y of [-3, 3]) { const x = (n - v * y) / u; if (Math.abs(x) < 3) bord.push([x, y]); }
body += L(P.X(bord[0][0]), P.Y(bord[0][1]), P.X(bord[1][0]), P.Y(bord[1][1]), { c: BLUE, w: 2.4 }) + dot(P.X(A[0]), P.Y(A[1]), BLUE) + dot(P.X(B[0]), P.Y(B[1]), BLUE);
const E = bord.find((e) => (plat ? e[0] === -3 : e[1] === 3)) || bord.find((e) => (plat ? e[0] === 3 : e[1] === -3)) || bord[0];
body += T(P.X(E[0]) + (plat ? (E[0] < 0 ? -7 : 7) : 0), P.Y(E[1]) + (plat ? 5 : E[1] > 0 ? -7 : 17), c0 + s * n, { a: plat ? (E[0] < 0 ? 'end' : 'start') : 'middle', c: RED });
});
return exo({
title: 'Gradient lu sur des lignes de niveau', skill: 'Relier le gradient et les lignes de niveau',
statement: r`La figure montre des lignes de niveau d'une fonction **affine** $f(x, y) = ax + by + c$. La valeur de $f$ est écrite sur chacune.${svg(P.w + 34, P.h + 14, `Lignes de niveau de f : ${txt.join(' ; ')}.`, `<g transform="translate(14 9)">${body}</g>`)}**Donner les coordonnées $(a ; b)$ du gradient de $f$.**`,
answer: rep([s * u, s * v]), placeholder: 'Ex. : (2 ; -1)',
hint1: r`Choisis deux lignes, puis des points du quadrillage. De combien $f$ varie-t-elle quand $x$ augmente de $1$, à $y$ fixé ?`, hint2: r`Le gradient est orthogonal aux lignes de niveau et dirigé vers les grandes valeurs de $f$. Ses coordonnées vérifient aussi $a(x_B - x_A) + b(y_B - y_A) = f(B) - f(A)$.`,
solution: (() => { const [n1, A, B] = lignes[0], [n2, C] = lignes[1]; return r`**Direction.** Sur la ligne de niveau $${c0 + s * n1}$, on lit $A${pt(...A)}$ et $B${pt(...B)}$. Un vecteur directeur est $(${B[0] - A[0]} ; ${B[1] - A[1]})$ : le gradient lui est orthogonal, donc de la forme $\lambda(${u} ; ${v})$.

**Longueur et sens.** Le point $C${pt(...C)}$ est sur la ligne de niveau $${c0 + s * n2}$. De $A$ à $C$, $f$ varie de $${s * (n2 - n1)}$, et ce doit être $\lambda\big(${par(u)} \times ${par(C[0] - A[0])} + ${par(v)} \times ${par(C[1] - A[1])}\big) = ${co(n2 - n1)}\lambda$. Donc $\lambda = ${s}$.

Le gradient est $(${s * u} ; ${s * v})$.`; })()
});
};
const calChaine = () => {
const p = rnd(-4, 5, [0]), q = rnd(-4, 5, [0]), a = rnd(1, 3), b = rnd(-3, 3, [0]), u = rnd(-2, 3), v = rnd(-2, 3, [0]), z = rnd(0, 1); if (!u) return calChaine();
const X = a * u + b * v, Y = z ? u * v : u * u + v, Yu = z ? v : 2 * u, Yv = z ? u : 1, R = [p * a + q * Yu, p * b + q * Yv];
return exo({
title: 'Dérivées partielles d\'une fonction composée', skill: 'Appliquer la règle de la chaîne avec deux variables',
statement: r`Soit $f$ une fonction de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et $g(u, v) = f\left(${lin([a, b], ['u', 'v'])},\ ${z ? 'uv' : 'u^2 + v'}\right)$. Au point $${pt(X, Y)}$, on sait que $\frac{\partial f}{\partial x} = ${p}$ et $\frac{\partial f}{\partial y} = ${q}$.

**Donner le couple $\left(\frac{\partial g}{\partial u}${pt(u, v)} ; \frac{\partial g}{\partial v}${pt(u, v)}\right)$.**`,
answer: rep(R), placeholder: 'Ex. : (5 ; -3)',
hint1: r`Pose $x(u, v) = ${lin([a, b], ['u', 'v'])}$ et $y(u, v) = ${z ? 'uv' : 'u^2 + v'}$. Vérifie que $(u ; v) = ${pt(u, v)}$ donne bien $(x ; y) = ${pt(X, Y)}$.`, hint2: r`$\frac{\partial g}{\partial u} = \frac{\partial f}{\partial x}\,\frac{\partial x}{\partial u} + \frac{\partial f}{\partial y}\,\frac{\partial y}{\partial u}$, et de même pour $v$.`,
solution: r`Au point $${pt(u, v)}$, on a $x = ${X}$ et $y = ${Y}$ : c'est bien le point où l'on connaît les dérivées de $f$.

• $\frac{\partial x}{\partial u} = ${a}$ et $\frac{\partial y}{\partial u} = ${z ? 'v' : '2u'} = ${Yu}$, donc $\frac{\partial g}{\partial u} = ${par(p)} \times ${a} + ${par(q)} \times ${par(Yu)} = ${R[0]}$ ;
• $\frac{\partial x}{\partial v} = ${b}$ et $\frac{\partial y}{\partial v} = ${z ? `u = ${Yv}` : '1'}$, donc $\frac{\partial g}{\partial v} = ${par(p)} \times ${par(b)} + ${par(q)} \times ${par(Yv)} = ${R[1]}$.

C'est le produit de matrices $\nabla f \cdot J$, avec $J$ la jacobienne de $(u, v) \mapsto (x, y)$.`
});
};
const calParallele = () => {
const A = rnd(1, 4), B = rnd(-3, 3), C = rnd(1, 4) * pick([1, -1]), d = rnd(-5, 6), e = rnd(-5, 6), x0 = rnd(-4, 4), y0 = rnd(-4, 4); if (4 * A * C === B * B) return calParallele();
const l = [[A, 2, 0], [B, 1, 1], [C, 0, 2], [d, 1, 0], [e, 0, 1]], p = evalP(dx(l), x0, y0), q = evalP(dy(l), x0, y0); if (!p && !q) return calParallele();
return exo({
title: 'Plan tangent parallèle à un plan donné', skill: 'Traduire une condition sur le plan tangent',
statement: r`Soit $f(x, y) = ${poly(l)}$. En un seul point $(x_0 ; y_0)$, le plan tangent à la surface $z = f(x, y)$ est parallèle au plan d'équation $z = ${lin([p, q, rnd(1, 9)], ['x', 'y', ''])}$.

**Donner $(x_0 ; y_0)$.**`,
answer: rep([x0, y0]), placeholder: 'Ex. : (2 ; -1)',
hint1: r`Quels nombres donnent la direction du plan tangent en $(x_0 ; y_0)$ ?`, hint2: r`Le plan tangent a pour équation $z = f(x_0, y_0) + \frac{\partial f}{\partial x}(x_0, y_0)\,(x - x_0) + \frac{\partial f}{\partial y}(x_0, y_0)\,(y - y_0)$ : compare les coefficients de $x$ et de $y$.`,
solution: r`Les plans sont parallèles si les coefficients de $x$ et de $y$ sont égaux, c'est-à-dire si $\nabla f(x_0, y_0) = ${pt(p, q)}$ :
$$\begin{cases} ${poly(dx(l))} = ${p} \\ ${poly(dy(l))} = ${q} \end{cases}$$

Le déterminant de ce système, $${4 * A * C - B * B}$, n'est pas nul : il y a une seule solution, $(x_0 ; y_0) = ${pt(x0, y0)}$.

Un point critique est le cas particulier où le plan tangent est horizontal.`
});
};
const calCubique = () => {
const z = rnd(0, 1), a = rnd(1, 3), s = pick([1, -1]), c = rnd(-4, 5);
if (z) {
const e = pick([1, -1]), m = e * a, l = [[s, 3, 0], [s, 0, 3], [-3 * s * m, 1, 1], [c, 0, 0]], min = s * m > 0;
return cubique(l, [[0, 0, 0], [m, m, 1]], [m, m], min, r`L'équation $\frac{\partial f}{\partial x} = 0$ donne $${m === 1 ? 'y = x^2' : m === -1 ? 'y = -x^2' : `${co(m)}y = x^2`}$, et l'autre donne $${m === 1 ? 'x = y^2' : m === -1 ? 'x = -y^2' : `${co(m)}x = y^2`}$. On en déduit $x^4 = ${m ** 3 === 1 ? '' : m ** 3 === -1 ? '-' : m ** 3}x$, donc $x = 0$ ou $x = ${m}$.`);
}
const t = pick([1, -1]), y0 = rnd(-3, 3), l = [[s, 3, 0], [-3 * s * a * a, 1, 0], [t, 0, 2], [-2 * t * y0, 0, 1], [c, 0, 0]], ex = s * t > 0 ? a : -a;
return cubique(l, [[a, y0], [-a, y0]], [ex, y0], t > 0, r`$\frac{\partial f}{\partial x} = 0$ donne $x^2 = ${a * a}$, c'est-à-dire $x = ${a}$ ou $x = -${a}$. $\frac{\partial f}{\partial y} = 0$ donne $y = ${y0}$.`);
};
const cubique = (l, pts, ext, min, resol) => {
const A = (x, y) => evalP(dx(dx(l)), x, y), B = (x, y) => evalP(dy(dx(l)), x, y), C = (x, y) => evalP(dy(dy(l)), x, y);
return exo({
title: 'Deux points critiques, un seul extremum', skill: 'Classer plusieurs points critiques avec la hessienne',
statement: r`Soit $f(x, y) = ${poly(l)}$. Cette fonction a deux points critiques, mais un seul est un extremum local.

**Donner le triplet $(x_0 ; y_0 ; v)$ : les coordonnées de cet extremum, puis la valeur de $f$ en ce point.**`,
answer: rep([...ext, evalP(l, ...ext)]), placeholder: 'Ex. : (1 ; 0 ; -2)',
hint1: r`Annule les deux dérivées partielles, puis résous le système : il a deux solutions.`, hint2: r`En chaque point critique, calcule $rt - s^2$ avec $r = \frac{\partial^2 f}{\partial x^2}$, $s = \frac{\partial^2 f}{\partial x\,\partial y}$ et $t = \frac{\partial^2 f}{\partial y^2}$. Un signe négatif donne un col.`,
solution: r`**Points critiques.** $\frac{\partial f}{\partial x} = ${poly(dx(l))}$ et $\frac{\partial f}{\partial y} = ${poly(dy(l))}$. ${resol}

Les points critiques sont $${pt(pts[0][0], pts[0][1])}$ et $${pt(pts[1][0], pts[1][1])}$.

**Nature.** $r = ${poly(dx(dx(l)))}$, $s = ${poly(dy(dx(l))) || '0'}$ et $t = ${poly(dy(dy(l)))}$.
${pts.map(([x, y]) => { const D = A(x, y) * C(x, y) - B(x, y) ** 2; return r`• En $${pt(x, y)}$ : $rt - s^2 = ${D}$${D < 0 ? ' : c\'est un col' : r` et $r = ${A(x, y)}$ : c'est un ${min ? 'minimum' : 'maximum'} local`}.`; }).join('\n')}

L'extremum est en $${pt(...ext)}$ et $f${pt(...ext)} = ${evalP(l, ...ext)}$. Il est seulement **local** : $f(x, 0)$ prend des valeurs aussi grandes et aussi petites que l'on veut.`
});
};
const calSingulier = () => {
const a = rnd(-4, 5, [0]), b = rnd(-4, 5, [0]), d = rnd(1, 3), u = rnd(-2, 3, [0]), v = rnd(-2, 3, [0]), R = sim(a * u ** 3 + b * v ** 3, u * u + d * v * v), L0 = [a * u, 1], L1 = sim(b * v, d), lin1 = plus(L0, L1);
if (R[0] * lin1[1] === lin1[0] * R[1]) return calSingulier();
return exo({
title: 'Dérivée selon un vecteur là où la formule échoue', skill: 'Revenir à la définition de la dérivée selon un vecteur',
statement: r`Soit $f(x, y) = \frac{${lin([a, b], ['x^3', 'y^3'])}}{x^2 + ${co(d)}y^2}$ pour $(x, y) \neq (0, 0)$, et $f(0, 0) = 0$.

**Calculer la dérivée de $f$ en $(0, 0)$ selon le vecteur $h = ${pt(u, v)}$ (sans le diviser par sa norme).**`,
answer: rq(R), placeholder: 'Entier ou fraction',
hint1: r`Rien ne dit que $f$ est différentiable en $(0, 0)$ : n'utilise pas le gradient. Reviens à la limite de $\frac{f(th) - f(0)}{t}$ quand $t \to 0$.`, hint2: r`Remplace $x$ par $${co(u)}t$ et $y$ par $${co(v)}t$ : le numérateur contient $t^3$, le dénominateur $t^2$.`,
solution: r`**Définition.** Pour $t \neq 0$, $f(th) = \frac{(${a * u ** 3 + b * v ** 3})\,t^3}{${u * u + d * v * v}t^2} = ${R[0] ? `${cf(R)}t` : '0'}$. Donc
$$\lim_{t \to 0} \frac{f(th) - f(0)}{t} = ${fq(R)}.$$

**Ce que donnerait le gradient.** Avec $h = (1 ; 0)$ puis $(0 ; 1)$, on trouve $\nabla f(0, 0) = \left(${a} ; ${ff(b, d)}\right)$. Le produit scalaire avec $h$ vaut $${fq(lin1)}$, et non $${fq(R)}$.

Les dérivées selon tous les vecteurs existent, mais elles ne dépendent pas linéairement de $h$ : $f$ n'est **pas différentiable** en $(0, 0)$.`
});
};
const calPolaire = () => {
const a = rnd(1, 7), b = rnd(1, 7), z = rnd(0, 3), Q = 'x^2 + y^2', [f, l, why] = [
[r`\frac{e^{${co(a)}(${Q})} - 1}{${co(b)}(${Q})}`, sim(a, b), r`e^{s} - 1 \sim s`],
[r`\frac{\ln\left(1 + ${co(a)}(${Q})\right)}{${co(b)}(${Q})}`, sim(a, b), r`\ln(1 + s) \sim s`],
[r`\frac{1 - \cos\left(${co(a)}\sqrt{${Q}}\right)}{${co(b)}(${Q})}`, sim(a * a, 2 * b), r`1 - \cos(s) \sim \frac{s^2}{2}`],
[r`\frac{\sin\left(${co(a)}(${Q})\right)}{${co(b)}(${Q}) + x^4}`, sim(a, b), r`\sin(s) \sim s`]
][z];
return exo({
title: 'Limite en (0, 0) par les coordonnées polaires', skill: 'Ramener une limite de deux variables à une seule',
statement: r`**Calculer** $\displaystyle \lim_{(x, y) \to (0, 0)} ${f}$.`,
answer: rq(l), placeholder: 'Entier ou fraction',
hint1: r`Pose $r = \sqrt{x^2 + y^2}$. L'expression dépend-elle encore de $\theta$ ?`, hint2: r`Utilise un équivalent quand $s \to 0$ : $${why}$.`,
solution: z === 3 ? r`En polaires, $x^4 = r^4\cos^4(\theta)$, donc l'expression vaut
$$\frac{\sin(${co(a)}r^2)}{r^2\left(${b} + r^2\cos^4(\theta)\right)}.$$

Le numérateur est équivalent à $${co(a)}r^2$. Dans le dénominateur, $0 \le r^2\cos^4(\theta) \le r^2$ tend vers $0$ **uniformément** en $\theta$. La limite est donc $${fq(l)}$.` : r`Avec $r = \sqrt{x^2 + y^2}$, l'expression ne dépend que de $r$ : on étudie $${f.split(r`\sqrt{${Q}}`).join('r').split(`(${Q})`).join('r^2')}$ quand $r \to 0$.

On utilise $${why}$ avec $s = ${z === 2 ? `${co(a)}r` : `${co(a)}r^2`}$ : l'expression est équivalente à ${z === 2 ? r`$\frac{${a * a === 1 ? '' : a * a}r^2}{2 \times ${co(b)}r^2}$`.replace(r`2 \times r^2`, '2r^2') : r`$\frac{${co(a)}r^2}{${co(b)}r^2}$`}, donc la limite est $${fq(l)}$.

Le résultat est valable quelle que soit la façon de s'approcher de $(0, 0)$, puisque $\theta$ n'intervient pas.`
});
};
const calErreur = () => erreur('fonctions de deux variables', 'Contrôler une étude de limite, de différentiabilité ou d\'extremum', [
() => { const a = rnd(1, 6), b = rnd(1, 6), A = r`${co(a)}x^2 + ${co(b)}y^3`; return { i: r`Un étudiant étudie les extremums de $f(x, y) = ${A}$.`, k: 4, l: [
r`On a $\frac{\partial f}{\partial x} = ${2 * a}x$ et $\frac{\partial f}{\partial y} = ${3 * b}y^2$.`, r`Le seul point critique est $(0, 0)$.`, r`En ce point, $r = ${2 * a}$, $s = 0$ et $t = 0$, donc $rt - s^2 = 0$.`, r`Comme $r > 0$ et que $rt - s^2$ n'est pas négatif, $(0, 0)$ est un minimum local.`, r`Donc $f(x, y) \ge 0$ près de $(0, 0)$.`],
p: r`Quand $rt - s^2 = 0$, les dérivées secondes **ne permettent pas de conclure** : il faut étudier directement le signe de $f(x, y) - f(0, 0)$.`, c: r`$f(0, y) = ${co(b)}y^3$ change de signe en $0$, et $f(0, 0) = 0$ : $(0, 0)$ n'est ni un minimum ni un maximum. $f$ n'a aucun extremum local.` }; },
() => { const k = rnd(1, 5); return { i: r`Un étudiant étudie la limite en $(0, 0)$ de $f(x, y) = \frac{${co(k)}x^2y}{x^4 + y^2}$.`, k: 3, l: [
r`Sur la droite $y = mx$ avec $m \neq 0$, $f(x, mx) = \frac{${co(k)}mx}{x^2 + m^2}$, qui tend vers $0$.`, r`Sur les deux axes, $f$ est nulle : sa limite est encore $0$.`, r`La limite est $0$ sur toutes les droites, donc $f(x, y) \to 0$ quand $(x, y) \to (0, 0)$.`, r`On peut donc prolonger $f$ par continuité en posant $f(0, 0) = 0$.`],
p: r`Il faudrait la même limite sur **tous** les chemins, pas seulement sur les droites.`, c: r`Sur la parabole $y = x^2$, $f(x, x^2) = ${ff(k, 2)}$ : $f$ n'a pas de limite en $(0, 0)$.` }; },
() => { const a = rnd(1, 4), b = 2 * a + rnd(1, 3); return { i: r`Un étudiant étudie le point critique $(0, 0)$ de $f(x, y) = ${co(a)}x^2 + ${b}xy + ${co(a)}y^2$.`, k: 3, l: [
r`Les dérivées secondes sont $r = ${2 * a}$, $s = ${b}$ et $t = ${2 * a}$.`, r`On a $rt - s^2 = ${4 * a * a - b * b}$.`, r`Comme $r > 0$ et $t > 0$, $(0, 0)$ est un minimum local.`, r`Donc $f(x, y) \ge 0$ près de $(0, 0)$.`],
p: r`C'est le signe de $rt - s^2$ qui décide d'abord. Il est négatif : c'est un col.`, c: r`$(0, 0)$ est un col. En effet, $f(x, x) = ${2 * a + b}x^2 > 0$, mais $f(x, -x) = ${co(2 * a - b)}x^2 < 0$ pour $x \neq 0$.` }; },
() => { const k = rnd(1, 5); return { i: r`Soit $f(x, y) = \frac{${co(k)}xy}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. Un étudiant étudie $f$ en $(0, 0)$.`, k: 2, l: [
r`$f$ est nulle sur les deux axes, donc $\frac{\partial f}{\partial x}(0, 0) = \frac{\partial f}{\partial y}(0, 0) = 0$.`, r`Les dérivées partielles existent en $(0, 0)$, donc $f$ est différentiable en ce point.`, r`En particulier, $f$ est continue en $(0, 0)$.`],
p: r`L'existence des dérivées partielles ne suffit pas : il faudrait par exemple qu'elles soient continues près du point.`, c: r`$f(x, x) = ${ff(k, 2)}$ ne tend pas vers $f(0, 0) = 0$ : $f$ n'est pas continue en $(0, 0)$, donc pas différentiable.` }; },
() => { const R = rnd(1, 5); return { i: r`Un étudiant cherche le maximum de $f(x, y) = x^2 + 2y^2$ sur le disque fermé $K : x^2 + y^2 \le ${R * R}$.`, k: 3, l: [
r`$f$ est continue et $K$ est fermé et borné : le maximum existe.`, r`Le seul point critique de $f$ à l'intérieur est $(0, 0)$.`, r`Le maximum est donc atteint en $(0, 0)$ et vaut $0$.`, r`On a donc $f(x, y) \le 0$ sur tout le disque.`],
p: r`Un maximum sur un compact peut être atteint sur le **bord**, où le gradient n'est pas forcément nul. Ici, $(0, 0)$ est le minimum.`, c: r`Sur le bord, $x^2 = ${R * R} - y^2$, donc $f = ${R * R} + y^2$, maximal pour $y^2 = ${R * R}$. Le maximum vaut $${2 * R * R}$, atteint en $(0, ${R})$ et $(0, -${R})$.` }; },
() => { const a = rnd(2, 5), b = rnd(2, 5); return { i: r`Soit $f(x, y) = x^{${a}}y$ et $g(t) = f(t, t^{${b}})$. Un étudiant calcule $g'(1)$.`, k: 2, l: [
r`On a $\frac{\partial f}{\partial x} = ${a}${pui('x', a - 1)}y$ et $\frac{\partial f}{\partial y} = x^{${a}}$.`, r`D'après la règle de la chaîne, $g'(t) = \frac{\partial f}{\partial x}(t, t^{${b}}) + \frac{\partial f}{\partial y}(t, t^{${b}})$.`, r`Donc $g'(1) = ${a} + 1 = ${a + 1}$.`],
p: r`Il manque les dérivées des fonctions intérieures : le second terme doit être multiplié par $\frac{d}{dt}(t^{${b}}) = ${b}${pui('t', b - 1)}$.`, c: r`$g'(1) = ${a} \times 1 + 1 \times ${b} = ${a + b}$. Contrôle : $g(t) = t^{${a + b}}$.` }; }
], 'Pour chaque « donc », quel théorème est utilisé ? Ses hypothèses sont-elles toutes là ?', 'Pour une limite, teste un chemin qui n\'est pas une droite. Pour un extremum, pense au signe de $rt - s^2$ et au bord du domaine.');
const calManque = () => manque([
{ s: r`$f : \mathbb{R}^2 \to \mathbb{R}$ admet des dérivées partielles en tout point.`, c: r`$f$ est différentiable en tout point.`, h: [r`Les dérivées partielles sont continues sur $\mathbb{R}^2$.`, r`$f$ est continue sur $\mathbb{R}^2$.`, r`$f$ admet en tout point une dérivée selon tout vecteur.`, r`$f$ est bornée.`],
f: [
r`$f(x, y) = \frac{x^3}{x^2 + y^2}$, prolongée par $0$, est continue et a des dérivées partielles, mais n'est pas différentiable en $(0, 0)$.`,
r`Ces dérivées doivent aussi dépendre linéairement du vecteur : pour $\frac{x^3}{x^2 + y^2}$ en $(0, 0)$, la dérivée selon $(u ; v)$ est $\frac{u^3}{u^2 + v^2}$.`,
r`$f(x, y) = \frac{xy}{x^2 + y^2}$, prolongée par $0$, est bornée et a des dérivées partielles, mais elle n'est même pas continue en $(0, 0)$.`
],
p: r`C'est le théorème « $\mathcal{C}^1$ implique différentiable ».

Contre-exemple pour les autres : $f(x, y) = \frac{x^3}{(x^2 + y^2)(1 + x^2)}$, avec $f(0, 0) = 0$. Elle est continue, bornée, et sa dérivée en $(0, 0)$ selon $(u ; v)$ vaut $\frac{u^3}{u^2 + v^2}$. Cette expression n'est pas linéaire en $(u ; v)$ : $f$ n'est pas différentiable en $(0, 0)$.` },
{ s: r`$f$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}^2$ et $(0, 0)$ est un point critique. On note $r$, $s$ et $t$ ses dérivées secondes en ce point.`, c: r`$f$ a un minimum local strict en $(0, 0)$.`, h: [r`$rt - s^2 > 0$ et $r > 0$.`, r`$r > 0$ et $t > 0$.`, r`$rt - s^2 \ge 0$ et $r > 0$.`, r`$rt - s^2 > 0$.`],
f: [
r`$x^2 + 3xy + y^2$ a $r > 0$ et $t > 0$, mais elle est négative en $(1, -1)$ : le terme croisé compte.`,
r`Le cas $rt - s^2 = 0$ ne permet pas de conclure : pour $x^2 - y^4$, $r > 0$ et $(0, 0)$ est un col.`,
r`Cela assure un extremum, mais pas lequel : pour $-x^2 - y^2$, $rt - s^2 > 0$ et c'est un maximum.`
],
p: r`Ces deux conditions disent ensemble que la hessienne est définie positive.

Contre-exemples : $x^2 + 3xy + y^2$ a $r > 0$ et $t > 0$, mais c'est un col ; $x^2 - y^4$ vérifie $rt - s^2 = 0$ et $r > 0$, et c'est un col ; $-x^2 - y^2$ a $rt - s^2 > 0$, et c'est un maximum.` },
{ s: r`$f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et sa restriction à un ensemble $K$ a un maximum en $a$.`, c: r`$\nabla f(a) = 0$.`, h: [r`$a$ est un point intérieur à $K$.`, r`$K$ est fermé et borné.`, r`$K$ est convexe.`, r`Ce maximum est strict.`],
f: [
r`Le disque unité est fermé et borné, et $f(x, y) = x$ y a son maximum en $(1, 0)$, mais $\nabla f = (1 ; 0)$.`,
r`Le disque unité est convexe, et $f(x, y) = x$ y a son maximum en $(1, 0)$, sur le bord, mais $\nabla f = (1 ; 0)$.`,
r`Sur le disque unité, le maximum de $f(x, y) = x$ est strict, en $(1, 0)$, mais $\nabla f = (1 ; 0)$. Où se trouve ce point ?`
],
p: r`À l'intérieur, on peut bouger dans toutes les directions : les dérivées partielles doivent s'annuler.

Contre-exemple pour les autres : $f(x, y) = x$ sur le disque unité fermé. Le maximum est strict, en $(1, 0)$, mais $\nabla f = (1 ; 0)$.` },
{ s: r`$f$ est continue sur une partie $K$ non vide de $\mathbb{R}^2$.`, c: r`$f$ atteint un maximum sur $K$.`, h: [r`$K$ est fermée et bornée.`, r`$K$ est fermée.`, r`$K$ est bornée.`, r`$f$ est bornée sur $K$.`],
f: [
r`$\mathbb{R}^2$ est fermé, et $f(x, y) = x$ n'y a pas de maximum. Que manque-t-il à $K$ ?`,
r`La boule unité ouverte est bornée, et $f(x, y) = x$ s'y approche de $1$ sans l'atteindre. Que manque-t-il à $K$ ?`,
r`Une fonction bornée a une borne supérieure, mais elle peut ne pas l'atteindre : prends $f(x, y) = x$ sur la boule unité ouverte.`
],
p: r`C'est le théorème des bornes atteintes sur un compact.

Contre-exemples : $f(x, y) = x$ sur $\mathbb{R}^2$ (fermé) ; $f(x, y) = x$ sur la boule unité ouverte (bornée), où $f$ est bornée elle aussi, mais ne prend pas la valeur $1$.` },
{ s: r`$f$ est de classe $\mathcal{C}^1$ sur un ouvert $U$ non vide et $\nabla f = 0$ en tout point de $U$.`, c: r`$f$ est constante sur $U$.`, h: [r`Deux points quelconques de $U$ sont joints par une ligne brisée contenue dans $U$.`, r`$U$ est borné.`, r`$f$ est de classe $\mathcal{C}^2$.`, r`$f$ est bornée.`],
f: [
r`La réunion de deux disques ouverts disjoints est bornée, et $f$ peut valoir $0$ sur l'un et $1$ sur l'autre.`,
r`Une fonction qui vaut $0$ sur un disque ouvert et $1$ sur un autre, disjoint, est de classe $\mathcal{C}^2$ sur leur réunion.`,
r`Une fonction qui vaut $0$ sur un disque ouvert et $1$ sur un autre, disjoint, est bornée, de gradient nul, et n'est pas constante.`
],
p: r`Le long d'un segment contenu dans $U$, la dérivée de $f$ est nulle : $f$ y est constante. De segment en segment, elle est constante sur $U$ : c'est ce que permet un ouvert connexe.

Contre-exemple pour les autres : $U$ est la réunion de deux disques ouverts disjoints, $f$ vaut $0$ sur l'un et $1$ sur l'autre.` }
], 'Quel théorème donne cette conclusion ? Une des propositions est exactement son hypothèse.', r`Cherche des contre-exemples simples : $f(x, y) = x$ sur un disque, $x^2 - y^4$ en $(0, 0)$, ou une fonction définie sur deux morceaux séparés.`);
const calJuger = () => juger({
titre: 'Calcul différentiel : juger des affirmations', competence: 'Distinguer continuité, dérivées partielles et différentiabilité',
sujet: r`$f$ est une fonction de $\mathbb{R}^2$ dans $\mathbb{R}$.`,
vrai: [
propo(r`Si $f$ est différentiable en $a$, alors $f$ est continue en $a$.`, true, r`$f(a + h) = f(a) + df_a(h) + o(\|h\|)$, qui tend vers $f(a)$.`),
propo(r`Si $f$ est de classe $\mathcal{C}^1$, alors $f$ est différentiable en tout point.`, true, r`C'est le théorème de base du chapitre.`),
propo(r`Si $f$ est de classe $\mathcal{C}^1$, en un point où $\nabla f \neq 0$, le gradient est orthogonal à la ligne de niveau.`, true, r`On dérive $f(\gamma(t)) = c$ le long de la ligne : $\langle \nabla f, \gamma' \rangle = 0$.`),
propo(r`Si $f$ est différentiable et a un minimum local en $a$, alors $\nabla f(a) = 0$.`, true, r`$\mathbb{R}^2$ est ouvert : les deux fonctions partielles ont un minimum local en $a$.`),
propo(r`Si $f$ est de classe $\mathcal{C}^2$, sa matrice hessienne est symétrique.`, true, r`C'est le théorème de Schwarz.`),
propo(r`Si $f$ est linéaire, alors $df_a = f$ en tout point $a$.`, true, r`$f(a + h) = f(a) + f(h)$, sans aucun reste.`)
],
faux: [
propo(r`Si les deux dérivées partielles existent en $a$, alors $f$ est continue en $a$.`, false, r`Contre-exemple : $\frac{xy}{x^2 + y^2}$, avec la valeur $0$ en $(0, 0)$.`),
propo(r`Si $f$ est continue et a des dérivées partielles en $a$, alors $f$ est différentiable en $a$.`, false, r`Contre-exemple : $\frac{x^3}{x^2 + y^2}$, avec la valeur $0$ en $(0, 0)$.`),
propo(r`Si $\nabla f(a) = 0$, alors $f$ a un extremum local en $a$.`, false, r`Contre-exemple : $x^2 - y^2$ en $(0, 0)$.`),
propo(r`Si $f$ tend vers $0$ le long de toute droite passant par $(0, 0)$, alors $f$ tend vers $0$ en $(0, 0)$.`, false, r`Contre-exemple : $\frac{x^2y}{x^4 + y^2}$, qui vaut $\frac{1}{2}$ sur la parabole $y = x^2$.`),
propo(r`Si $rt - s^2 = 0$ en un point critique, alors ce point est un col.`, false, r`On ne peut pas conclure : $x^4 + y^4$ a un minimum en $(0, 0)$, et $x^2 - y^4$ y a un col.`),
propo(r`Le gradient indique la direction dans laquelle $f$ diminue le plus vite.`, false, r`C'est la direction de plus forte **augmentation**. La plus forte diminution est dans la direction $-\nabla f$.`)
],
indice: r`Range les notions par force : $\mathcal{C}^1$, puis différentiable, puis continue. Avoir des dérivées partielles est bien plus faible.`, indice2: r`Contre-exemples utiles en $(0, 0)$ : $\frac{xy}{x^2 + y^2}$, $\frac{x^3}{x^2 + y^2}$, $x^2 - y^2$ et $x^4 + y^4$.`
});
const calOrdre = () => pick([
() => preuve('le gradient est orthogonal aux lignes de niveau', r`$f$ est de classe $\mathcal{C}^1$ et $\gamma$ est un arc dérivable tracé sur la ligne de niveau $f = c$, avec $\gamma(0) = a$. On veut démontrer que $\nabla f(a) \perp \gamma'(0)$.`, [
r`L'arc est tracé sur la ligne de niveau : $f(\gamma(t)) = c$ pour tout $t$.`, r`On dérive cette égalité : la dérivée du membre de droite est nulle.`, r`Pour le membre de gauche, la règle de la chaîne donne $\langle \nabla f(\gamma(t)), \gamma'(t) \rangle$, qui est donc nul pour tout $t$.`, r`On prend $t = 0$ dans cette dernière égalité : $\langle \nabla f(a), \gamma'(0) \rangle = 0$.`
], r`C'est pourquoi la tangente à une ligne de niveau a pour vecteur normal le gradient.`),
() => preuve('un extremum est un point critique', r`$f$ est différentiable sur un ouvert $U$ et a un minimum local en $a \in U$. On veut démontrer que $\nabla f(a) = 0$.`, [
r`Soit $h \in \mathbb{R}^2$. Comme $U$ est ouvert, $a + th \in U$ pour $t$ assez proche de $0$, **positif ou négatif**.`, r`On peut donc poser $\varphi(t) = f(a + th)$ sur un intervalle ouvert autour de $0$.`,
r`Cette fonction $\varphi$ d'une seule variable a un minimum local en $0$, point intérieur : $\varphi'(0) = 0$.`, r`Or la règle de la chaîne donne $\varphi'(0) = \langle \nabla f(a), h \rangle$ : ce produit scalaire est donc nul.`, r`C'est vrai pour tout $h$, en particulier pour $h = \nabla f(a)$ : $\|\nabla f(a)\|^2 = 0$, donc $\nabla f(a) = 0$.`
], r`On ramène le problème à une fonction d'une variable. L'hypothèse « $U$ ouvert » est essentielle.`),
() => preuve('une fonction différentiable est continue', r`Soit $f$ différentiable en $a \in \mathbb{R}^2$. On veut démontrer que $f$ est continue en $a$.`, [
r`Par définition, $f(a + h) = f(a) + df_a(h) + \|h\|\,\varepsilon(h)$, avec $\varepsilon(h) \to 0$ quand $h \to 0$.`, r`Dans cette égalité, le terme $df_a(h) = \langle \nabla f(a), h \rangle$ est majoré par $\|\nabla f(a)\|\,\|h\|$, d'après l'inégalité de Cauchy-Schwarz.`,
r`Avec cette majoration, $|f(a + h) - f(a)| \le \|h\|\big(\|\nabla f(a)\| + |\varepsilon(h)|\big)$.`, r`Le membre de droite tend vers $0$ quand $h \to 0$, car la parenthèse reste bornée.`, r`Donc $f(a + h) \to f(a)$ : $f$ est continue en $a$.`
], r`La réciproque est fausse : $(x, y) \mapsto \sqrt{x^2 + y^2}$ est continue, mais pas différentiable en $(0, 0)$.`),
() => preuve('relation d\'Euler', r`$f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et vérifie $f(tx, ty) = t^k f(x, y)$ pour tout $t > 0$. On veut démontrer que $x\,\frac{\partial f}{\partial x} + y\,\frac{\partial f}{\partial y} = k\,f$.`, [
r`On fixe $(x, y)$ et on considère la fonction $\varphi(t) = f(tx, ty)$, définie pour $t > 0$.`, r`D'une part, la règle de la chaîne donne $\varphi'(t) = x\,\frac{\partial f}{\partial x}(tx, ty) + y\,\frac{\partial f}{\partial y}(tx, ty)$.`,
r`D'autre part, l'hypothèse donne $\varphi(t) = t^kf(x, y)$, donc $\varphi'(t) = kt^{k-1}f(x, y)$.`, r`On égale ces deux expressions de $\varphi'(t)$.`, r`On remplace $t$ par $1$ dans l'égalité obtenue : c'est la relation annoncée.`
], r`On dérive la même fonction de deux façons. Exemple : $f(x, y) = x^2 + xy$, avec $k = 2$.`)
])();
const calDisque = () => {
const [a0, b0, n] = pick([[3, 4, 5], [4, 3, 5], [2, 0, 2], [0, 3, 3], [1, 0, 1], [0, 4, 4], [6, 8, 10]]), a = a0 * pick([1, -1]), b = b0 * pick([1, -1]), R = rnd(1, 6), c = rnd(-5, 6), D = c - n * n, m = n <= R ? D : D + (n - R) ** 2, M = D + (n + R) ** 2; if (n === R) return calDisque();
const g = `${lin([1, 1, -2 * a, -2 * b, c], ['x^2', 'y^2', 'x', 'y', ''])}`;
return exo({
title: 'Minimum et maximum sur un disque', skill: 'Chercher les extremums sur un compact, à l\'intérieur et sur le bord',
statement: r`Soit $f(x, y) = ${g}$ et $K$ le disque fermé $x^2 + y^2 \le ${R * R}$.

**Donner le couple $(m ; M)$ : le minimum et le maximum de $f$ sur $K$.**`,
answer: rep([m, M]), placeholder: 'Ex. : (-3 ; 12)',
hint1: r`Où est le point critique de $f$ ? Est-il dans $K$ ? Il faut aussi étudier le bord $x^2 + y^2 = ${R * R}$.`, hint2: r`Mets $f$ sous la forme $(x - \alpha)^2 + (y - \beta)^2 + k$ : c'est, à une constante près, le carré de la distance au point $(\alpha ; \beta)$.`,
solution: r`**Existence.** $f$ est continue et $K$ est fermé et borné : $m$ et $M$ existent.

**Interprétation.** $f(x, y) = ${a ? `(x ${pm(-a)})^2` : 'x^2'} + ${b ? `(y ${pm(-b)})^2` : 'y^2'}${D ? ` ${pm(D)}` : ''}$. Avec $A${pt(a, b)}$, c'est le carré de la distance de $(x ; y)$ à $A$${D ? `, ${D < 0 ? 'moins' : 'plus'} $${Math.abs(D)}$` : ''}. Le point critique est $A$, à la distance $${n}$ de l'origine.

**Minimum.** ${n < R ? r`$${n} < ${R}$ : $A$ est dans $K$, et $m = f(A) = ${D}$.` : r`$${n} > ${R}$ : $A$ n'est pas dans $K$. Le point de $K$ le plus proche est sur le bord, à la distance $${n} - ${R} = ${n - R}$ : $m = ${(n - R) ** 2}${D ? ` ${pm(D)}` : ''} = ${m}$.`}

**Maximum.** Le point de $K$ le plus éloigné de $A$ est sur le bord, à l'opposé, à la distance $${n} + ${R} = ${n + R}$ : $M = ${(n + R) ** 2}${D ? ` ${pm(D)}` : ''} = ${M}$.`
});
};
const calParametre = () => {
const q = pick([[1, 1], [2, 2], [1, 4], [4, 1], [4, 4], [9, 1], [1, 9], [2, 8], [3, 3], [4, 9]]), w = Math.sqrt(q[0] * q[1]), z = rnd(0, 1), h = rnd(-3, 3);
const lo = h - w, hi = h + w, k = h ? `(k ${pm(-h)})` : 'k';
return exo({
title: 'Paramètre pour un minimum strict', skill: 'Utiliser la hessienne avec un paramètre',
statement: r`Soit $f_k(x, y) = ${lin([q[0]], ['x^2'])} + 2${k}xy + ${lin([q[1]], ['y^2'])}${z ? ' + x^4 + y^4' : ''}$, où $k$ est un réel.

**Pour quelles valeurs de $k$ la hessienne permet-elle d'affirmer que $(0, 0)$ est un minimum local strict ?** *Donner l'intervalle.*`,
answer: `]${lo};${hi}[`, answerType: 'intervalle', placeholder: 'Ex. : ]-2 ; 5[',
hint1: r`Calcule $r$, $s$ et $t$ en $(0, 0)$, en fonction de $k$.`, hint2: r`On veut $rt - s^2 > 0$ et $r > 0$, avec $r = ${2 * q[0]}$, $t = ${2 * q[1]}$ et $s = 2${k}$.`,
solution: r`$(0, 0)$ est bien un point critique. En ce point, $r = ${2 * q[0]}$, $s = 2${k}$ et $t = ${2 * q[1]}$${z ? ' (les termes de degré $4$ ont des dérivées secondes nulles en $(0, 0)$)' : ''}.

$rt - s^2 = ${4 * q[0] * q[1]} - 4${h ? `${k}^2` : 'k^2'}$ est strictement positif si et seulement si $${h ? `${k}^2` : 'k^2'} < ${w * w}$, c'est-à-dire $${lo} < k < ${hi}$. Comme $r > 0$, la hessienne est alors définie positive.

La réponse est $]${lo} ; ${hi}[$. À l'extérieur de $[${lo} ; ${hi}]$, c'est un col. ${z ? 'Aux deux bornes, la hessienne ne permet pas de conclure.' : 'Aux deux bornes, $f_k$ est, à un facteur près, le carré d\'une forme linéaire : le minimum n\'est pas strict.'}`
});
};
const calTransport = () => {
const a = rnd(1, 3), b = rnd(1, 3) * pick([1, -1]), A = rnd(1, 3), B = rnd(-4, 5), C = rnd(-4, 5), t = rnd(1, 2) * pick([1, -1]), y0 = b * t, s = rnd(-3, 4), x0 = s + a * t, v = A * s * s + B * s + C;
return exo({
title: 'Équation aux dérivées partielles du premier ordre', skill: 'Trouver les courbes le long desquelles une solution est constante',
statement: r`$f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ et vérifie $${lin([a, b], [r`\frac{\partial f}{\partial x}`, r`\frac{\partial f}{\partial y}`])} = 0$. De plus, $f(x, 0) = ${lin([A, B, C], ['x^2', 'x', ''])}$ pour tout $x$.

**Calculer $f${pt(x0, y0)}$.**`,
answer: String(v), placeholder: 'Un nombre entier',
hint1: r`L'équation dit que la dérivée de $f$ selon le vecteur $${pt(a, b)}$ est nulle partout. Que peut-on dire de $f$ sur une droite dirigée par ce vecteur ?`, hint2: r`$f$ est constante sur chaque droite dirigée par $${pt(a, b)}$. Pars de $${pt(x0, y0)}$ et cherche où cette droite coupe l'axe des abscisses.`,
solution: r`**Droites caractéristiques.** Soit $\varphi(t) = f(${x0} ${a > 0 ? '+' : '-'} ${co(a)}t, ${y0} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t)$. D'après la règle de la chaîne, $\varphi'(t) = ${lin([a, b], [r`\frac{\partial f}{\partial x}`, r`\frac{\partial f}{\partial y}`])} = 0$ : $\varphi$ est constante.

**Retour à l'axe.** L'ordonnée s'annule pour $t = ${-t}$ : on arrive au point $${pt(s, 0)}$. Donc
$$f${pt(x0, y0)} = f${pt(s, 0)} = ${lin([A], [''])} \times ${par(s)}^2${B ? r` ${B < 0 ? '-' : '+'} ${Math.abs(B)} \times ${par(s)}` : ''}${C ? ` ${pm(C)}` : ''} = ${v}.$$

En général, $f(x, y) = g(${lin([b, -a], ['x', 'y'])})$ : le changement de variable $u = ${lin([b, -a], ['x', 'y'])}$ donne toutes les solutions.`
});
};
const calRetrouver = () => {
const A = rnd(1, 4), C = rnd(1, 4), B = rnd(-3, 3), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0]); if (4 * A * C <= B * B) return calRetrouver();
const c = -(2 * A * p + B * q), d = -(B * p + 2 * C * q), e = rnd(-6, 9), m = e + A * p * p + B * p * q + C * q * q + c * p + d * q;
return exo({
title: 'Retrouver une fonction par son minimum', skill: 'Traduire un minimum en équations sur les coefficients',
statement: r`La fonction $f(x, y) = ${lin([A, B, C], ['x^2', 'xy', 'y^2'])} + ax + by + c$ a un minimum au point $${pt(p, q)}$, et ce minimum vaut $${m}$.

**Donner le triplet $(a ; b ; c)$.**`,
answer: rep([c, d, e]), placeholder: 'Ex. : (2 ; -4 ; 5)',
hint1: r`Que valent les deux dérivées partielles de $f$ au point $${pt(p, q)}$ ?`, hint2: r`Elles sont nulles : tu obtiens $a$ et $b$. La valeur du minimum donne ensuite $c$.`,
solution: r`**Dérivées partielles.** $\frac{\partial f}{\partial x} = ${lin([2 * A, B], ['x', 'y'])} + a$ et $\frac{\partial f}{\partial y} = ${lin([B, 2 * C], ['x', 'y'])} + b$. Elles s'annulent en $${pt(p, q)}$ :
• $${-c} + a = 0$, donc $a = ${c}$ ;
• $${-d} + b = 0$, donc $b = ${d}$.

**Valeur.** $f${pt(p, q)} = ${m - e} + c = ${m}$, donc $c = ${e}$.

**Contrôle.** $rt - s^2 = ${4 * A * C - B * B} > 0$ et $r = ${2 * A} > 0$ : c'est bien un minimum.`
});
};
const calContrainte = () => {
const p = rnd(1, 3), q = rnd(1, 3), a = rnd(1, 4), b = rnd(1, 4), k = rnd(1, 4), c = k * (p + q), x = sim(k * p, a), y = sim(k * q, b);
if (p + q === 2 && a === b) return calContrainte();
return exo({
title: 'Produit maximal sous contrainte', skill: 'Appliquer la méthode des multiplicateurs de Lagrange',
statement: r`Parmi les points tels que $x > 0$, $y > 0$ et $${lin([a, b], ['x', 'y'])} = ${c}$, un seul rend maximal le produit $P(x, y) = ${pui('x', p)}${pui('y', q)}$.

**Donner ses coordonnées $(x ; y)$.**`,
answer: rep([rq(x), rq(y)]), placeholder: 'Ex. : (3/2 ; 2)',
hint1: r`En ce point, le gradient de $P$ est colinéaire au gradient de la contrainte. (On peut aussi exprimer $y$ en fonction de $x$.)`, hint2: r`Plus simple : maximise $\ln(P) = ${lin([p, q], [r`\ln(x)`, r`\ln(y)`])}$, qui a le même point de maximum. Son gradient est $\left(\frac{${p}}{x} ; \frac{${q}}{y}\right)$.`,
solution: r`**Existence.** Sur le segment fermé $${lin([a, b], ['x', 'y'])} = ${c}$, $x \ge 0$, $y \ge 0$, $P$ est continue : elle atteint un maximum. Il n'est pas aux extrémités, où $P = 0$.

**Lagrange.** On travaille avec $\ln(P)$, car le logarithme est croissant. Il existe $\lambda$ tel que
$$\frac{${p}}{x} = ${co(a)}\lambda \quad \text{et} \quad \frac{${q}}{y} = ${co(b)}\lambda.$$

Donc $${co(a)}x = \frac{${p}}{\lambda}$ et $${co(b)}y = \frac{${q}}{\lambda}$. La contrainte donne $\frac{${p + q}}{\lambda} = ${c}$, donc $\frac{1}{\lambda} = ${k}$.

**Point.** $${co(a)}x = ${k * p}$ et $${co(b)}y = ${k * q}$, c'est-à-dire $(x ; y) = \left(${fq(x)} ; ${fq(y)}\right)$. La somme $${c}$ est partagée dans les proportions des exposants, $${p}$ et $${q}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-CAL'(tier) {
return tire(tier, {
1: [calApprox, calDiff, calDroite, calOuverts],
2: [calProlonge, calNiveaux, calChaine, calParallele],
3: [calCubique, calSingulier, calPolaire, calErreur, calManque, calJuger, calOrdre],
4: [calDisque, calParametre, calTransport, calRetrouver, calContrainte, calOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-CAL"] = "9b4ae3";
