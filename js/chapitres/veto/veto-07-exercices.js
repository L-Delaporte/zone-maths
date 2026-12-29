// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = exact;
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, tier);
}
const avecMessages = (q, faux, dit) => {
if (q && Array.isArray(q.options)) q.explanations = q.options.map((o) => { const i = faux.indexOf(o); return i < 0 ? null : dit[i]; });
return q;
};
const DEDICATED = {
'veto-07'(t, id) {
if (t >= 3 && Math.random() < 0.5) return veto07Extremum(t, id);
return veto07Trajectoire(t, id);
}
};
const FORMULE_CHAINE = 'Pour $g(t) = f(x(t), y(t))$ : $g\'(t) = x\'(t)\\,\\partial_1 f(x(t), y(t)) + y\'(t)\\,\\partial_2 f(x(t), y(t))$.';
const nz = (a, b) => U.randNonZero(a, b);
const afine = (c0, c1) => `${c0} + ${c1 === 1 ? '' : c1}t`;
function veto07Trajectoire(t, id) {
const skill = 'Dériver $t \\mapsto f(x(t), y(t))$';
if (t === 1) {
const c = pick([
{ f: 'B', nom: 'La biomasse $B$ d\'un étang', x: 'T', xn: 'la température $T$', y: 'N', yn: 'la concentration en nutriments $N$' },
{ f: 'P', nom: 'Le taux de photosynthèse $P$ d\'une plante', x: 'L', xn: 'l\'éclairement $L$', y: 'C', yn: 'la concentration en dioxyde de carbone $C$' },
{ f: 'R', nom: 'Le taux de reproduction $R$ d\'une population d\'insectes', x: 'T', xn: 'la température $T$', y: 'H', yn: 'l\'humidité $H$' }
]);
const x0 = R(10, 30), y0 = R(1, 9), p = nz(-6, 6), q = nz(-6, 6), u = nz(-4, 4), v = nz(-4, 4);
const ans = u * p + v * q;
const partial = (w) => `\\dfrac{\\partial ${c.f}}{\\partial ${w}}(${x0}, ${y0})`;
return Q(id, t, 'Grandeur dépendant de deux variables du temps', skill,
`${c.nom} dépend de ${c.xn} et de ${c.yn}, qui varient au cours du temps $t$. On pose $g(t) = ${c.f}(${c.x}(t), ${c.y}(t))$.\nÀ l'instant $t_0$ : $${c.x}(t_0) = ${x0}$, $${c.y}(t_0) = ${y0}$, $${c.x}'(t_0) = ${u}$, $${c.y}'(t_0) = ${v}$, $${partial(c.x)} = ${p}$ et $${partial(c.y)} = ${q}$.\nCalculer $g'(t_0)$.`,
`$${ans}$`, [`$${p + q}$`, `$${u * p}$`, `$${v * q}$`, `$${u * p - v * q}$`, `$${u * q + v * p}$`],
FORMULE_CHAINE,
`Le premier terme vaut $${U.paren(u)} \\times ${U.paren(p)} = ${u * p}$ ; calculer le second avec la variation de $${c.y}$.`,
`$g'(t_0) = ${U.paren(u)} \\times ${U.paren(p)} + ${U.paren(v)} \\times ${U.paren(q)} = ${ans}$.`);
}
if (t === 2) {
const k = pick([0.5, 0.6, 0.7, 0.75, 0.8]), L0 = R(4, 10), l0 = R(2, 6), a = R(1, 3), b = R(1, 2), t0 = R(1, 5);
const L = L0 + a * t0, l = l0 + b * t0, ans = rd(k * (a * l + b * L));
return Q(id, t, 'Surface d\'une feuille en croissance', skill,
`La surface d'une feuille (en cm²) est estimée par $S(L, \\ell) = ${D(k)}\\,L\\,\\ell$, où la longueur $L$ et la largeur $\\ell$ (en cm) dépendent du temps $t$ (en jours) : $L(t) = ${afine(L0, a)}$ et $\\ell(t) = ${afine(l0, b)}$. On pose $g(t) = S(L(t), \\ell(t))$.\nCalculer $g'(${t0})$ (en cm² par jour).`,
`$${D(ans)}$`, [`$${D(rd(k * (a + b)))}$`, `$${D(rd(k * a * l))}$`, `$${D(rd(k * b * L))}$`, `$${D(a * l + b * L)}$`],
FORMULE_CHAINE,
`$\\partial_1 S(L, \\ell) = ${D(k)}\\,\\ell$ et $\\partial_2 S(L, \\ell) = ${D(k)}\\,L$ ; à l'instant $t = ${t0}$, $L = ${L}$ et $\\ell = ${l}$.`,
`$L(${t0}) = ${L}$, $\\ell(${t0}) = ${l}$, $L'(${t0}) = ${a}$ et $\\ell'(${t0}) = ${b}$. Donc $g'(${t0}) = ${a} \\times ${D(k)} \\times ${l} + ${b} \\times ${D(k)} \\times ${L} = ${D(rd(a * k * l))} + ${D(rd(b * k * L))} = ${D(ans)}$ cm² par jour.`);
}
if (t === 3) {
let m0, a, V0, b, t0, m, V, num, den;
do {
m0 = R(2, 12); a = R(1, 5); V0 = R(2, 6); b = R(1, 3); t0 = R(1, 4);
m = m0 + a * t0; V = V0 + b * t0; num = a * V - b * m; den = V * V;
} while (num % den === 0);
const F = (p, q) => `$${U.frac(p, q, { d: true })}$`;
return Q(id, t, 'Concentration dépendant du temps', skill,
`La concentration d'un produit dans une cuve est $C(m, V) = \\dfrac{m}{V}$ (en mg/L), où la masse $m$ (en mg) et le volume $V$ (en L) dépendent du temps $t$ (en heures) : $m(t) = ${afine(m0, a)}$ et $V(t) = ${afine(V0, b)}$. On pose $g(t) = C(m(t), V(t))$.\nCalculer $g'(${t0})$ (en mg/L par heure), sous forme de fraction irréductible.`,
F(num, den), [F(a, V), F(a * V + b * m, den), F(-b * m, den), F(num, V)],
FORMULE_CHAINE,
`$\\partial_1 C(m, V) = \\dfrac{1}{V}$ et $\\partial_2 C(m, V) = -\\dfrac{m}{V^{2}}$ ; à l'instant $t = ${t0}$, $m = ${m}$ et $V = ${V}$.`,
`$m(${t0}) = ${m}$, $V(${t0}) = ${V}$, $m'(${t0}) = ${a}$ et $V'(${t0}) = ${b}$. Donc $g'(${t0}) = ${a} \\times \\dfrac{1}{${V}} + ${b} \\times \\left(-\\dfrac{${m}}{${den}}\\right) = \\dfrac{${a * V} - ${b * m}}{${den}} = ${U.frac(num, den, { d: true })}$.`);
}
const T0 = pick([10, 15, 20, 25]), N0 = R(2, 8), u = nz(-3, 3);
const v = (n) => U.frac(n, 2 * T0, { d: true });
const X = (s) => `$${s}$`;
return Q(id, t, 'Maintenir une grandeur stationnaire', 'Exploiter $g\'(t_0) = 0$ pour $g(t) = f(x(t), y(t))$',
`La biomasse d'un étang est modélisée par $B(T, N) = T N^{2}$, où la température $T$ et la concentration en nutriments $N$ dépendent du temps. On pose $g(t) = B(T(t), N(t))$.\nÀ l'instant $t_0$ : $T(t_0) = ${T0}$, $N(t_0) = ${N0}$ et $T'(t_0) = ${u}$.\nDéterminer la valeur de $N'(t_0)$ pour laquelle $g'(t_0) = 0$.`,
X(v(-N0 * u)), [[X(v(N0 * u)), 'Vérifie le signe : si la température et les nutriments varient dans le même sens, la biomasse peut-elle rester stationnaire ?'],
[X(U.frac(-u, 2 * T0, { d: true })), 'En simplifiant le quotient de $N^{2}$ par $2TN$, il reste un facteur $N$ : où est-il passé ?'],
[X(U.frac(-2 * T0 * u, N0, { d: true })), 'Le quotient des deux dérivées partielles est inversé. Isole $N\'(t_0)$ pas à pas dans l\'équation $g\'(t_0) = 0$.'],
[X(U.frac(-N0 * u, T0, { d: true })), 'Un facteur $2$ a disparu : quelle est la dérivée de $N^{2}$ par rapport à $N$ ?']],
FORMULE_CHAINE,
`$\\partial_1 B(T, N) = N^{2}$ et $\\partial_2 B(T, N) = 2TN$ : écrire $g'(t_0) = 0$ au point $(${T0}, ${N0})$.`,
`$g'(t_0) = T'(t_0) \\times ${N0}^{2} + N'(t_0) \\times 2 \\times ${T0} \\times ${N0} = ${u * N0 * N0} + ${2 * T0 * N0}\\,N'(t_0)$. Cette quantité est nulle si et seulement si $N'(t_0) = ${v(-N0 * u)}$.`);
}
function veto07Extremum(t, id) {
const skill = 'Étudier le signe de $f(a + h, b + k) - f(a, b)$ en un point critique';
if (t <= 3) {
const voulu = pick(['min', 'min', 'max', 'max', 'col']);
let a, b, c;
do { a = nz(-3, 3); b = R(-4, 4); c = nz(-3, 3); } while (4 * a * c - b * b === 0 || (4 * a * c - b * b < 0 ? 'col' : a > 0 ? 'min' : 'max') !== voulu);
const x0 = R(-3, 3), y0 = R(-3, 3), d = -(2 * a * x0 + b * y0), e = -(b * x0 + 2 * c * y0), Dt = 4 * a * c - b * b;
const kind = Dt > 0 ? (a > 0 ? 'min' : 'max') : 'col';
const S = { min: 'Un minimum local', max: 'Un maximum local', col: 'Un point col (ni minimum ni maximum local)', nc: 'On ne peut pas conclure' };
const str = U.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2'], [d, 'x'], [e, 'y']]);
const diff = U.poly([[a, 'h^2'], [b, 'hk'], [c, 'k^2']]);
const alpha = U.frac(b, 2 * a), beta = U.frac(Dt, 4 * a);
const canon = b === 0 ? diff : U.poly([[a, `\\left(${U.poly([[1, 'h'], [alpha, 'k']])}\\right)^2`], [beta, 'k^2']]);
let concl;
if (kind === 'col') {
concl = b === 0
? `Pour $k = 0$ et $h \\neq 0$, elle vaut $${U.coefStr(a, 'h^2')}$ ; pour $h = 0$ et $k \\neq 0$, elle vaut $${U.coefStr(c, 'k^2')}$. Ces valeurs sont de signes contraires : c'est un point col.`
: `Pour $k = 0$ et $h \\neq 0$, elle vaut $${U.coefStr(a, 'h^2')}$ ; pour $k \\neq 0$ et $h = ${U.coefStr(U.frac(-b, 2 * a), 'k')}$, elle vaut $${U.coefStr(beta, 'k^2')}$. Ces valeurs sont de signes contraires : c'est un point col.`;
} else if (kind === 'min') {
concl = 'Les deux coefficients sont strictement positifs, donc la différence est positive ou nulle pour tout $(h, k)$ : c\'est un minimum local (et même global).';
} else {
concl = 'Les deux coefficients sont strictement négatifs, donc la différence est négative ou nulle pour tout $(h, k)$ : c\'est un maximum local (et même global).';
}
const autres = Object.keys(S).filter((key) => key !== kind);
const dit = autres.map((key) => (key === 'nc' ? 'Ici, on peut conclure : la forme canonique de la différence donne son signe pour tout $(h, k)$.'
: kind === 'col' ? 'Ne te limite pas à une direction : la différence garde-t-elle le même signe pour tout $(h, k)$ ?'
: key === 'col' ? (b === 0 ? 'Pour un point col, la différence prend des valeurs des deux signes. Compare les signes des coefficients de $h^2$ et de $k^2$.' : 'Pour un point col, la différence prend des valeurs des deux signes. Le terme en $hk$ ne suffit pas pour le savoir : écris la forme canonique.')
: `Regarde le signe de la différence pour $k = 0$ : elle vaut $${U.coefStr(a, 'h^2')}$.`));
return avecMessages(Q(id, t, 'Nature d\'un point critique', skill,
`La fonction $f(x, y) = ${str}$ admet un unique point critique $(${x0}, ${y0})$. En étudiant le signe de $f(${x0} + h, ${y0} + k) - f(${x0}, ${y0})$, déterminer sa nature.`,
S[kind], autres.map((key) => S[key]),
'Le point étant critique, les termes de degré 1 en $(h, k)$ disparaissent dans la différence ; il reste les termes de degré 2.',
`La différence vaut $${diff}$ : ${b === 0 ? 'comparer les signes des deux coefficients' : 'la mettre sous forme canonique en $h$ pour étudier son signe'}.`,
`$f(${x0} + h, ${y0} + k) - f(${x0}, ${y0}) = ${diff}${b === 0 ? '' : ` = ${canon}`}$. ${concl}`, null), autres.map((key) => S[key]), dit);
}
const a = R(1, 3), b = R(-3, 3), s = pick([1, 1, -1]);
const f = U.poly([[1, 'x^3'], [-3 * a * a, 'x'], [s, 'y^2'], [-2 * b * s, 'y']]);
const isMin = s === 1, xs = isMin ? a : -a, xo = -xs;
const val = xs ** 3 - 3 * a * a * xs + s * (b * b - 2 * b * b);
const lab = isMin ? 'minimum' : 'maximum';
const diffAt = (x) => U.poly([[3 * x, 'h^2'], [1, 'h^3'], [s, 'k^2']]);
const facteur = (x) => (x > 0 ? `${3 * x} + h` : `h - ${-3 * x}`);
const signeLoc = isMin
? `$h^{2}(${facteur(xs)}) + k^{2} \\geq 0$ dès que $h > ${-3 * a}$ : minimum local`
: `$h^{2}(${facteur(xs)}) - k^{2} \\leq 0$ dès que $h < ${3 * a}$ : maximum local`;
const ky = U.poly([[2 * s, 'y'], [-2 * b * s, '']]);
return Q(id, t, 'Valeur d\'un extremum local', skill,
`La fonction $f(x, y) = ${f}$ admet deux points critiques, dont un seul est un extremum local (un ${lab}). Calculer la valeur de ce ${lab} local.`,
`$\\text{${lab}} = ${val}$`,
[-(xs ** 3) + 3 * a * a * xs + s * (b * b - 2 * b * b), val - s * b * b, -val, xs ** 3 - 3 * a * a * xs].filter((x) => x !== val).map((x) => `$\\text{${lab}} = ${x}$`),
'Résoudre $\\nabla f = (0, 0)$ : les deux équations sont découplées.',
`Les points critiques sont $(${a}, ${b})$ et $(${-a}, ${b})$ : étudier en chacun le signe de $f(a + h, b + k) - f(a, b)$.`,
`$\\partial_1 f = 3x^2 - ${3 * a * a} = 0$ donne $x = \\pm ${a}$ et $\\partial_2 f = ${ky} = 0$ donne $y = ${b}$.\nEn $(${xs}, ${b})$, la différence vaut $${diffAt(xs)}$, soit ${signeLoc}.\nEn $(${xo}, ${b})$, elle vaut $${diffAt(xo)}$ : avec $h = 0$ et $k \\neq 0$, elle est du signe de $${s > 0 ? 'k^{2}' : '-k^{2}'}$ ; avec $k = 0$ et $h$ petit non nul, elle vaut $h^{2}(${facteur(xo)})$, de signe contraire : point col.\nValeur : $f(${xs}, ${b}) = ${val}$.`);
}
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {};
function sansChi(q) {
const DET = '\\det(A - \\lambda I_2)';
const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
return `$${r}$`;
});
const texte = (s) => (typeof s !== 'string' ? s : math(s)
.replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
.replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
.replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
.replace(/polynôme caractéristique/g, `polynôme $${DET}$`)
.replace(/ de le polynôme /g, ' du polynôme '));
const message = (m) => {
if (typeof m !== 'string') return m;
const r = texte(m.replace('développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$', `développer $${DET}$, où les coefficients diagonaux deviennent $a_{11} - \\lambda$ et $a_{22} - \\lambda$`)
.replace('dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$', 'le terme en $\\lambda$ vient du produit $(a_{11} - \\lambda)(a_{22} - \\lambda)$')
.replace('$c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace('le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace(/(à|avec|sont) la trace(?![a-z])/g, '$1 la somme des coefficients diagonaux'));
return /\\operatorname\{tr\}|\\mathrm\{Tr\}/.test(r) ? `${r} Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.` : r;
};
['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: texte(x.a), m: message(x.m) }));
remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
return q;
}
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {
'veto-07': { 'Nature d\'un point critique': veto07Extremum, 'Valeur d\'un extremum local': veto07Extremum }
};
const SOURCES = {
'veto-07': { sup: ['L2-CAL'], lyc: [] }
};
const EXCLUDED = {};
const AUTORISES = {
'veto-07': [
'Dérivée d\'une fonction composée', 'Dérivée partielle croisée', 'Gradient d\'une fonction de deux variables',
'Point critique d\'une fonction de deux variables', 'Tangente à une ligne de niveau'
]
};
const TITRES = {
'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
};
function harmoniser(q) {
q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
.replace(/\b([23])x([23])\b/g, '$1×$2')
.replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
remplacer(q, ', d\'où la nilpotence', '');
remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
remplacer(q, ' (point d\'inflexion)', '');
if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
return q;
}
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {
'veto-07': 1
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
_vetoGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const src = SOURCES[chapterId] || {};
const AG = window.MathsAdvancedGenerators;
const SD = window.MathsGenerators.SANTE_DEDICATED || {};
const pool = [];
if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
const poids = DED_WEIGHT[chapterId] || 2;
for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
}
if (AG) {
(src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
}
(src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
if (!pool.length) return null;
const exclu = EXCLUDED[chapterId];
let kind, q = null;
for (let essai = 0; essai < 40; essai++) {
const [k, fn] = pick(pool);
kind = k;
try {
q = fn();
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
if (remplace) {
q = remplace(t, chapterId);
kind = 'ded';
break;
}
if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
q = null;
continue;
}
if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
q = null;
}
if (!q) return null;
const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
if (retouche) q = retouche(q);
harmoniser(q);
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._vetoGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
if (q.options) q.options = q.options.map(borne1);
return q;
};
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const col = (v) => mat(v.map((x) => [x]));
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const juger = (o) => {
const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
});
};
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
let b = '';
for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
};
const mono07 = (l) => l.filter((m) => m[0]).map(([c, i, j], k) => {
const v = (i ? (i > 1 ? `x^${i}` : 'x') : '') + (j ? (j > 1 ? `y^${j}` : 'y') : ''), a = Math.abs(c), s = v ? (a === 1 ? '' : nb(a)) + v : nb(a);
return k ? `${c < 0 ? '-' : '+'} ${s}` : `${c < 0 ? '-' : ''}${s}`;
}).join(' ') || '0';
const val07 = (l, x, y) => total(l.map(([c, i, j]) => c * x ** i * y ** j));
const dx07 = (l) => l.filter((m) => m[1]).map(([c, i, j]) => [c * i, i - 1, j]), dy07 = (l) => l.filter((m) => m[2]).map(([c, i, j]) => [c * j, i, j - 1]);
const niveauPoint07 = () => {
const f = [[rnd(1, 3), 2, 0], [rnd(-3, 3, [0]), 1, 1], [rnd(1, 3), 0, 2]], a = [rnd(-3, 3, [0]), rnd(-3, 3, [0])], k = val07(f, ...a), autre = Math.random() < 0.5, B = pick([[-a[0], -a[1]], [-a[0], -a[1]], [a[0], -a[1]], [a[1], a[0]]]), kB = val07(f, ...B);
if (autre && B[0] === a[0] && B[1] === a[1]) return niveauPoint07();
return exo({
title: 'Niveau de la ligne qui passe par un point', skill: 'Reconnaître une ligne de niveau',
statement: r`Soit $f(x, y) = ${mono07(f)}$. **${autre ? r`La ligne de niveau de $f$ qui passe par $A(${a[0]} ; ${a[1]})$ passe-t-elle aussi par $B(${B[0]} ; ${B[1]})$ ?` : r`Quel est le niveau $k$ de la ligne de niveau de $f$ qui passe par $A(${a[0]} ; ${a[1]})$ ?`}**${autre ? '\n\n*Écrire oui ou non.*' : ''}`, answer: autre ? (k === kB ? 'oui' : 'non') : String(k), placeholder: autre ? 'oui ou non' : 'Un entier',
hint1: r`La ligne de niveau $k$ est l'ensemble des points où $f(x, y) = k$.`, hint2: autre ? r`Deux points sont sur la même ligne de niveau si $f$ y prend la même valeur.` : r`Remplace $x$ par $${a[0]}$ et $y$ par $${a[1]}$.`,
solution: r`$f(${a[0]}, ${a[1]}) = ${f.map(([c, i, j], n) => `${n ? pm(c * a[0] ** i * a[1] ** j) : c * a[0] ** i * a[1] ** j}`).join(' ')} = ${k}$.

La ligne de niveau qui passe par $A$ a donc pour équation $${mono07(f)} = ${k}$.${autre ? r`

$f(${B[0]}, ${B[1]}) = ${kB}$ : ${k === kB ? r`c'est le même niveau, donc la ligne passe aussi par $B$.` : r`ce n'est pas le même niveau, donc elle ne passe pas par $B$.`}` : ''}`
});
};
const deriveeSeconde07 = () => {
const a = rnd(2, 5), b = rnd(-4, 5, [0]), c = rnd(1, 4), x = rnd(-2, 3, [0]), y = rnd(-2, 3, [0]), f = [[a, 3, 1], [b, 1, 2], [c, 0, 3]], quoi = pick(['x', 'y']), d1 = quoi === 'x' ? dx07(f) : dy07(f), d2 = quoi === 'x' ? dx07(d1) : dy07(d1), v = val07(d2, x, y);
return exo({
title: 'Dériver deux fois par rapport à la même variable', skill: 'Calculer une dérivée partielle seconde',
statement: r`Soit $f(x, y) = ${mono07(f)}$. **Calcule $\dfrac{\partial^2 f}{\partial ${quoi}^2}(${x}, ${y})$.**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Dérive une première fois par rapport à $${quoi}$, en traitant $${quoi === 'x' ? 'y' : 'x'}$ comme une constante.`, hint2: r`$\dfrac{\partial f}{\partial ${quoi}}(x, y) = ${mono07(d1)}$. Dérive encore par rapport à $${quoi}$.`,
solution: r`$\dfrac{\partial f}{\partial ${quoi}}(x, y) = ${mono07(d1)}$, puis $\dfrac{\partial^2 f}{\partial ${quoi}^2}(x, y) = ${mono07(d2)}$.

En $(${x}, ${y})$, on trouve $${v}$. On remplace $x$ et $y$ par leurs valeurs seulement à la fin.`
});
};
const petiteVariation07 = () => {
const f0 = rnd(5, 40), p = rnd(-9, 9, [0]), q = rnd(-9, 9, [0, p]), a = rnd(1, 5), b = rnd(1, 5), h = pick([0.1, 0.2, -0.1, 0.01, 0.02]), k = pick([0.1, -0.2, -0.1, 0.03, -0.01]), v = G.roundNum(f0 + h * p + k * q, 6);
return exo({
title: 'Estimer une valeur avec le gradient', skill: 'Utiliser la formule de petite variation',
statement: r`$f$ est de classe $C^1$, avec $f(${a}, ${b}) = ${f0}$ et $\nabla f(${a}, ${b}) = (${p}, ${q})$.

**Donne la valeur approchée de $f(${nb(a + h)} ; ${nb(b + k)})$ fournie par le gradient.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
hint1: r`De combien varie $x$ ? De combien varie $y$ ? Attention aux signes.`, hint2: r`$f(a + h, b + k) \approx f(a, b) + h\,\partial_1 f(a, b) + k\,\partial_2 f(a, b)$.`,
solution: r`Ici, $h = ${nb(h)}$ et $k = ${nb(k)}$. Chaque variable apporte sa contribution :

$f(${nb(a + h)} ; ${nb(b + k)}) \approx ${f0} + ${par(h)} \times ${par(p)} + ${par(k)} \times ${par(q)} = ${f0} ${pm(h * p)} ${pm(k * q)} = ${nb(v)}$.`
});
};
const carteNiveaux07 = () => {
const [u, v] = pick([[1, 1], [1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]]), m = (u * v) / G.gcd(u, v), s = m * pick([1, 2, 5, 10].filter((t) => t * m <= 30)), c = rnd(0, 3) * s, a = s / u, b = s / v;
const X = 6, Y = 6, g = repere(0, X, 0, Y, 40), lignes = [];
for (let j = 1; u * j <= X + X * u && j <= 8; j++) {
const pts = [[u * j, 0], [0, v * j], [X, v * (j - X / u)], [u * (j - Y / v), Y]].filter(([x, y]) => x >= 0 && x <= X && y >= 0 && y <= Y), uniq = pts.filter((p, i) => pts.findIndex((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-9) === i);
if (uniq.length === 2 && u * j <= X && v * j <= Y) lignes.push([j, uniq]);
}
const L3 = lignes.slice(0, 3), fig = svg(g.w, g.h, `Lignes de niveau : ${L3.map(([j]) => `niveau ${c + j * s}, droite passant par (${u * j} ; 0) et (0 ; ${v * j})`).join(' ; ')}. Au point (0 ; 0), le niveau est ${c}`, g.b + L3.map(([j]) => L(g.X(u * j), g.Y(0), g.X(0), g.Y(v * j), { c: BLUE, w: 2.6 }) + T(g.X(u * j * 0.5) + 12, g.Y(v * j * 0.5) - 6, String(c + j * s), { c: BLUE, s: 15 })).join('') + dot(g.X(0), g.Y(0), RED, 5) + T(g.X(0) + 14, g.Y(0) - 8, String(c), { c: RED, s: 15 }));
return exo({
title: 'Lire un gradient sur une carte', skill: 'Lire des lignes de niveau',
statement: r`Voici des lignes de niveau d'une fonction $f(x, y) = ax + by + c$. Chaque droite porte son niveau, et le niveau à l'origine est indiqué en rouge.${fig}**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
hint1: r`Déplace-toi le long de l'axe des abscisses : de combien $f$ augmente-t-elle entre l'origine et la première droite ?`, hint2: r`$a$ est l'augmentation de $f$ quand $x$ augmente de $1$, à $y$ fixé. De même pour $b$.`,
solution: r`**Axe des abscisses.** De $(0 ; 0)$ à $(${u} ; 0)$, $f$ passe de $${c}$ à $${c + s}$ : elle augmente de $${s}$ pour ${u > 1 ? `$${u}$ unités` : 'une unité'}. Donc $a = ${u > 1 ? `\\dfrac{${s}}{${u}} = ` : ''}${a}$.

**Axe des ordonnées.** De $(0 ; 0)$ à $(0 ; ${v})$, $f$ augmente aussi de $${s}$. Donc $b = ${v > 1 ? `\\dfrac{${s}}{${v}} = ` : ''}${b}$.

Le gradient $(${a}, ${b})$ est perpendiculaire aux lignes de niveau, et dirigé vers les niveaux plus élevés.`
});
};
const sensibilite07 = () => {
const [nom, tx, i, j, d] = pick([['Le volume d\'une cellule cylindrique est', r`V(x, y) = \pi x^2y`, 2, 1, r`$x$ est le rayon et $y$ la hauteur`], ['L\'indice de corpulence est', r`I(x, y) = \dfrac{x}{y^2}`, 1, -2, r`$x$ est la masse et $y$ la taille`], ['Le débit dans un petit vaisseau est proportionnel à', r`D(x, y) = \dfrac{x^4}{y}`, 4, -1, r`$x$ est le rayon et $y$ la longueur`], ['La surface d\'une feuille est modélisée par', r`S(x, y) = \dfrac{3}{4}xy`, 1, 1, r`$x$ est la longueur et $y$ la largeur`], ['La puissance dissipée est', r`P(x, y) = x\,y^2`, 1, 2, r`$x$ est la résistance et $y$ l'intensité`]]), a = pick([-2, -1, 1, 2, 3]), b = pick([-2, -1, 1, 2, 3]), v = i * a + j * b, nomF = tx[0];
const pct = (z) => `${z > 0 ? 'augmente' : 'diminue'} de $${Math.abs(z)}\\,\\%$`;
return exo({
title: 'Effet de deux petites variations relatives', skill: 'Estimer une variation en pourcentage',
statement: r`${nom} $${tx}$, où ${d}. $x$ ${pct(a)} et $y$ ${pct(b)}.

**Estime, au premier ordre, la variation de $${nomF}$ en pourcentage.** Compte une baisse négativement.`, answer: String(v), placeholder: 'Un entier relatif',
hint1: r`Écris la petite variation de $${nomF}$ avec ses dérivées partielles, puis divise par $${nomF}$.`, hint2: r`Pour $${nomF} = c\,x^{i}y^{j}$, la variation relative est environ $i\,\dfrac{h}{x} + j\,\dfrac{k}{y}$.`,
solution: r`Avec des accroissements $h$ et $k$, la variation de $${nomF}$ est environ $h\,\partial_1 ${nomF} + k\,\partial_2 ${nomF}$. On divise par $${nomF}(x, y)$ : on trouve $${i === 1 ? '' : i}\dfrac{h}{x} ${j < 0 ? '-' : '+'} ${Math.abs(j) === 1 ? '' : Math.abs(j)}\dfrac{k}{y}$, car $${nomF}$ contient $x$ à la puissance $${i}$ et $y$ à la puissance $${j}$.

La variation est donc d'environ $${i} \times ${par(a)} ${pm(j)} \times ${par(b)} = ${v}$, en pourcentage.

L'exposant mesure la sensibilité : ici, une erreur sur $${Math.abs(i) > Math.abs(j) ? 'x' : 'y'}$ ${Math.abs(i) === Math.abs(j) ? 'compte autant qu\'une erreur sur $x$' : `compte ${Math.max(Math.abs(i), Math.abs(j))} fois plus`}.`
});
};
const retrouverF07 = () => {
const a = rnd(1, 4), b = rnd(-4, 4, [0]), c = rnd(-3, 4, [0]), d = rnd(-6, 6, [0]), f = [[a, 2, 0], [b, 1, 1], [c, 0, 2]], x = rnd(-2, 3, [0]), y = rnd(-2, 3, [0]), v = val07(f, x, y) + d;
return exo({
title: 'Retrouver une fonction par son gradient', skill: 'Intégrer une variable après l\'autre',
statement: r`Une fonction $f$ vérifie, pour tous $x$ et $y$ : $\partial_1 f(x, y) = ${mono07(dx07(f))}$, $\partial_2 f(x, y) = ${mono07(dy07(f))}$ et $f(0, 0) = ${d}$.

**Calcule $f(${x}, ${y})$.**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Cherche une primitive de $\partial_1 f$ par rapport à $x$, à $y$ fixé. La « constante » peut dépendre de $y$.`, hint2: r`$f(x, y) = ${mono07([f[0], f[1]])} + g(y)$. Dérive par rapport à $y$ pour trouver $g'$.`,
solution: r`À $y$ fixé, on intègre par rapport à $x$ : $f(x, y) = ${mono07([f[0], f[1]])} + g(y)$.

On dérive par rapport à $y$ : $\partial_2 f(x, y) = ${mono07([[b, 1, 0]])} + g'(y)$. Donc $g'(y) = ${mono07([[2 * c, 0, 1]])}$ et $g(y) = ${mono07([[c, 0, 2]])} + C$, avec $C = f(0, 0) = ${d}$.

$f(x, y) = ${mono07(f)} ${pm(d)}$, donc $f(${x}, ${y}) = ${v}$.`
});
};
const rayonNiveau07 = () => {
const a = rnd(-4, 4, [0]), b = rnd(-4, 4, [0]), R2v = pick([1, 4, 9, 16, 25, 5, 10, 13]), k = R2v - a * a - b * b;
return exo({
title: 'Une ligne de niveau qui est un cercle', skill: 'Reconnaître une ligne de niveau par forme canonique',
statement: r`Soit $f(x, y) = ${mono07([[1, 2, 0], [1, 0, 2], [-2 * a, 1, 0], [-2 * b, 0, 1]])}$. La ligne de niveau $${k}$ de $f$ est un cercle. **Quel est le carré de son rayon ?**`, answer: String(R2v), placeholder: 'Un entier',
hint1: r`Écris $f(x, y) = ${k}$, puis fais apparaître deux carrés.`, hint2: r`$x^2 ${pm(-2 * a)}x = (x ${pm(-a)})^2 - ${a * a}$, et de même avec $y$.`,
solution: r`$f(x, y) = (x ${pm(-a)})^2 - ${a * a} + (y ${pm(-b)})^2 - ${b * b}$.

L'équation $f(x, y) = ${k}$ devient $(x ${pm(-a)})^2 + (y ${pm(-b)})^2 = ${k} + ${a * a} + ${b * b} = ${R2v}$.

C'est le cercle de centre $(${a} ; ${b})$ ; le carré de son rayon est $${R2v}$. Le minimum de $f$, $${-a * a - b * b}$, est atteint au centre.`
});
};
const sommeCarres07 = () => {
const n = 3, P = suite(n, () => [rnd(-5, 7), rnd(-5, 7)]), sx = total(P.map((p) => p[0])), sy = total(P.map((p) => p[1]));
if (sx % 3 || sy % 3 || new Set(P.map(String)).size < 3) return sommeCarres07();
const noms = ['A', 'B', 'C'];
return exo({
title: 'Point le plus proche de trois points', skill: 'Minimiser une somme de carrés de distances',
statement: r`On veut placer un abreuvoir $M(x ; y)$ pour trois enclos situés en ${P.map((p, i) => `$${noms[i]}(${p[0]} ; ${p[1]})$`).join(', ').replace(/, (?=[^,]*$)/, ' et ')}. On minimise $f(x, y) = MA^2 + MB^2 + MC^2$.

**Donne les coordonnées du point $M$ qui convient.**${COUPLE}`, answer: `(${sx / 3} ; ${sy / 3})`, placeholder: '(x ; y)',
hint1: r`Écris $f(x, y)$ comme une somme de carrés, puis cherche le point critique.`, hint2: r`$\partial_1 f(x, y) = 2(x - x_A) + 2(x - x_B) + 2(x - x_C)$.`,
solution: r`$\partial_1 f(x, y) = 2(3x ${pm(-sx).replace('+ 0', '- 0')}) = 0$ donne $x = ${sx / 3}$. $\partial_2 f(x, y) = 2(3y ${pm(-sy).replace('+ 0', '- 0')}) = 0$ donne $y = ${sy / 3}$.

Le seul point critique est $(${sx / 3} ; ${sy / 3})$ : c'est le point moyen des trois enclos.

**C'est un minimum.** En développant, $f(${sx / 3} + h, ${sy / 3} + k) - f(${sx / 3}, ${sy / 3}) = 3h^2 + 3k^2 \ge 0$.`.replace('f(0 + h', 'f(h').replace(', 0 + k)', ', k)').replace(/3([xy]) - 0/g, '3$1')
});
};
const pointCritique07 = () => {
const a = rnd(1, 3), b = rnd(-3, 3, [0]), c = rnd(1, 3), x = rnd(-3, 4), y = rnd(-3, 4), p = -(2 * a * x + b * y), q = -(b * x + 2 * c * y);
if ((!x && !y) || 4 * a * c === b * b) return pointCritique07();
return exo({
title: 'Imposer un point critique', skill: 'Écrire que le gradient est nul',
statement: r`Soit $f(x, y) = ${mono07([[a, 2, 0], [b, 1, 1], [c, 0, 2]])} + px + qy$. Le point $(${x}, ${y})$ est un point critique de $f$.

**Donne le couple $(p ; q)$.**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(p ; q)',
hint1: r`En un point critique, les deux dérivées partielles sont nulles.`, hint2: r`$\partial_1 f(x, y) = ${mono07([[2 * a, 1, 0], [b, 0, 1]])} + p$ et $\partial_2 f(x, y) = ${mono07([[b, 1, 0], [2 * c, 0, 1]])} + q$.`,
solution: r`$\partial_1 f(x, y) = ${mono07([[2 * a, 1, 0], [b, 0, 1]])} + p$. En $(${x}, ${y})$, cette expression vaut $${-p} + p$ : elle est nulle si $p = ${p}$.

$\partial_2 f(x, y) = ${mono07([[b, 1, 0], [2 * c, 0, 1]])} + q$. En $(${x}, ${y})$, elle vaut $${-q} + q$ : elle est nulle si $q = ${q}$.

Rien ne dit encore si ce point est un extremum : il faut étudier le signe de $f(${x} + h, ${y} + k) - f(${x}, ${y})$.`
});
};
const parametreMin07 = () => {
const a = rnd(1, 5), b = rnd(1, 5), B = 4 * a * b, m = Math.ceil(Math.sqrt(B)) - 1;
return exo({
title: 'Paramètre : minimum ou point col ?', skill: 'Étudier un signe par forme canonique',
statement: r`Pour un réel $m$, soit $f(x, y) = ${mono07([[a, 2, 0]])} + mxy + ${mono07([[b, 0, 2]])}$. Son point critique est $(0, 0)$.

**Quel est le plus grand entier $m$ pour lequel $f(x, y) > 0$ dès que $(x, y) \neq (0, 0)$ ?**`, answer: String(m), placeholder: 'Un entier',
hint1: r`Mets sous forme canonique en $x$, comme pour un trinôme.`, hint2: r`$f(x, y) = ${a === 1 ? '' : a}\left(x + \dfrac{m}{${2 * a}}y\right)^2 + \left(${b} - \dfrac{m^2}{${4 * a}}\right)y^2$.`,
solution: r`Forme canonique en $x$ : $f(x, y) = ${a === 1 ? '' : a}\left(x + \dfrac{m}{${2 * a}}y\right)^2 + \left(${b} - \dfrac{m^2}{${4 * a}}\right)y^2$.

• Si $m^2 < ${B}$, les deux termes sont positifs et ne s'annulent ensemble qu'en $(0, 0)$ : $f(x, y) > 0$ ailleurs, c'est un minimum.
• Si $m^2 \ge ${B}$, on choisit $y = ${2 * a}$ et $x = -m$ : le premier carré est nul, et $f \le 0$. La condition n'est plus vérifiée.

Il faut donc $m^2 < ${B}$. Comme $${m}^2 = ${m * m} < ${B} \le ${(m + 1) ** 2} = ${m + 1}^2$, le plus grand entier est $${m}$.`
});
};
const contrainte07 = (tier) => {
const n = tier === 3 ? 1 : 2, p = rnd(1, 3), q = rnd(1, 3), x = rnd(1, 6) * (n === 2 && q > 1 ? q : 1) * (n === 1 && (p % q) ? q : 1), S = (n + 1) * p * x, y = n * S / ((n + 1) * q);
if (!Number.isInteger(y) || S > 90) return contrainte07(tier);
const g = n === 1 ? r`x\,\dfrac{${S} - ${co(p)}x}{${q}}` : '';
return exo({
title: 'Répartir une ressource', skill: 'Remplacer une contrainte dans une fonction de deux variables',
statement: r`Une plante répartit $${S}$ unités d'azote entre $x$ feuilles et $y$ racines : $${co(p)}x + ${co(q)}y = ${S}$. On admet que sa croissance est $f(x, y) = xy${n === 2 ? '^2' : ''}$, avec $x \ge 0$ et $y \ge 0$.

**Donne le couple $(x ; y)$ qui rend $f$ maximale.**${COUPLE}`, answer: `(${x} ; ${y})`, placeholder: '(x ; y)',
hint1: r`La contrainte lie $x$ et $y$ : exprime ${n === 2 ? r`$x$ en fonction de $y$` : r`$y$ en fonction de $x$`} pour obtenir une fonction d'une seule variable.`, hint2: n === 2 ? r`$x = ${p === 1 ? `${S} - ${co(q)}y` : r`\dfrac{${S} - ${co(q)}y}{${p}}`}$, donc il faut maximiser $(${S} - ${co(q)}y)\,y^2$.` : r`$y = ${q === 1 ? `${S} - ${co(p)}x` : r`\dfrac{${S} - ${co(p)}x}{${q}}`}$, donc il faut maximiser $x(${S} - ${co(p)}x)$.`,
solution: n === 2 ? r`La contrainte donne ${p === 1 ? '' : r`$${p}x = ${S} - ${co(q)}y$, soit `}$x = ${p === 1 ? `${S} - ${co(q)}y` : r`\dfrac{${S} - ${co(q)}y}{${p}}`}$. ${p === 1 ? 'Il faut' : r`Au facteur $\dfrac{1}{${p}}$ près, il faut`} maximiser $g(y) = (${S} - ${co(q)}y)\,y^2 = ${S}y^2 - ${co(q)}y^3$ sur $\left[0 ; ${fr(S, q)}\right]$.

$g'(y) = ${2 * S}y - ${3 * q}y^2 = ${3 * q}y(${y} - y)$ : positif pour $0 < y < ${y}$, négatif ensuite. Le maximum est atteint en $y = ${y}$, puis $x = ${x}$.

Le gradient de $f$ n'est pas nul en ce point : la recherche se fait sur un segment, pas sur un ouvert.` : r`La contrainte donne $y = ${q === 1 ? `${S} - ${co(p)}x` : r`\dfrac{${S} - ${co(p)}x}{${q}}`}$. ${q === 1 ? 'Il faut' : r`Au facteur $\dfrac{1}{${q}}$ près, il faut`} maximiser $g(x) = x(${S} - ${co(p)}x) = ${S}x - ${co(p)}x^2$ sur $\left[0 ; ${fr(S, p)}\right]$.

C'est un trinôme : $g'(x) = ${S} - ${2 * p}x$ s'annule en $x = ${x}$, avec le signe $+$ avant et $-$ après. Alors $y = ${y}$.

Chaque organe reçoit la moitié de l'azote : $${p} \times ${x} = ${q} \times ${y} = ${S / 2}$.`
});
};
const VRAI07 = [
[r`Si $f$ est de classe $C^1$ sur un ouvert et a un minimum local en $(a, b)$, alors $\nabla f(a, b) = (0, 0)$.`, r`C'est la condition nécessaire du cours, valable sur un ouvert.`],
[r`Si $f$ est de classe $C^2$, dériver par rapport à $x$ puis à $y$, ou l'inverse, donne le même résultat.`, r`C'est le théorème de Schwarz.`],
[r`$\partial_1 f(a, b)$ est la dérivée en $a$ de la fonction d'une variable $x \mapsto f(x, b)$.`, r`C'est la définition : on bloque la seconde variable.`],
[r`Pour $f(x, y) = x^2 + y^2$, la ligne de niveau $9$ est le cercle de centre $(0, 0)$ et de rayon $3$.`, r`$x^2 + y^2 = 9$ est l'équation de ce cercle.`],
[r`La fonction $f(x, y) = (x - 1)^2 + (y + 2)^2$ a un minimum global en $(1, -2)$.`, r`Une somme de carrés est positive, et elle vaut $0$ en ce point.`],
[r`Si $(x(t), y(t))$ reste sur une ligne de niveau de $f$, la dérivée de $t \mapsto f(x(t), y(t))$ est nulle.`, r`Cette fonction de $t$ est constante.`]
];
const FAUX07 = [
[r`Tout point critique de $f$ est un extremum local.`, r`Pour $f(x, y) = x^2 - y^2$, le point critique $(0, 0)$ est un point col.`],
[r`Pour $f(x, y) = x^2y$, on a $\partial_1 f(x, y) = 2xy + x^2$.`, r`On bloque $y$ : $\partial_1 f(x, y) = 2xy$. Le terme $x^2$ vient de l'autre dérivée partielle.`],
[r`Si $f(h, 0) \ge 0$ et $f(0, k) \ge 0$ pour tous $h$ et $k$, avec $f(0, 0) = 0$, alors $f$ a un minimum en $(0, 0)$.`, r`Regarder les axes ne suffit pas. Pour $f(x, y) = x^2 + y^2 + 3xy$, $f(1, -1) = -1 < 0$.`],
[r`Le gradient de $f$ en un point est le nombre $\partial_1 f + \partial_2 f$.`, r`C'est un **vecteur**, dont les coordonnées sont les deux dérivées partielles.`],
[r`Pour $g(t) = f(t, t)$, on a $g'(t) = \partial_1 f(t, t)$.`, r`Les deux variables bougent : $g'(t) = \partial_1 f(t, t) + \partial_2 f(t, t)$.`],
[r`Sur le carré $[0 ; 1] \times [0 ; 1]$, bords compris, une fonction de classe $C^1$ a un gradient nul en tout point où elle est maximale.`, r`Sur un bord, c'est faux : $f(x, y) = x$ est maximale pour $x = 1$, et son gradient est $(1, 0)$.`]
];
const juger07 = () => juger({
titre: 'Deux variables : juger des affirmations', competence: 'Distinguer condition nécessaire et condition suffisante', sujet: r`$f$ est une fonction de deux variables, à valeurs réelles.`,
vrais: VRAI07, faux: FAUX07, indice: 'Cherche dans chaque affirmation une hypothèse oubliée : ouvert, toutes les directions, les deux variables…', indice2: r`Teste avec $x^2 - y^2$ et $x^2 + y^2 + 3xy$.`
});
const ordre07 = () => pick([
() => preuve({
titre: 'le gradient s\'annule en un extremum', sujet: r`$f$ est de classe $C^1$ sur $\mathbb{R}^2$ et a un maximum local en $(a, b)$. On veut démontrer que $\nabla f(a, b) = (0, 0)$.`,
etapes: [
r`On fixe la seconde variable : on pose $\varphi(x) = f(x, b)$, une fonction d'**une** variable.`,
r`Pour $x$ proche de $a$, on a $f(x, b) \le f(a, b)$, c'est-à-dire $\varphi(x) \le \varphi(a)$ : $\varphi$ a un maximum local en $a$.`,
r`Cette fonction $\varphi$ est dérivable sur $\mathbb{R}$, donc sa dérivée est nulle en ce maximum : $\varphi'(a) = 0$.`,
r`Or $\varphi'(a)$ est, par définition, $\partial_1 f(a, b)$. Donc $\partial_1 f(a, b) = 0$.`,
r`On recommence avec $y \mapsto f(a, y)$ : on obtient de même $\partial_2 f(a, b) = 0$, et le gradient est nul.`
],
retenir: r`On ramène un problème à deux variables à deux problèmes à une variable. La réciproque est fausse.`
}),
() => { const k = rnd(3, 6); return preuve({
titre: 'un point critique qui n\'est pas un extremum', sujet: r`Soit $f(x, y) = x^2 + y^2 - ${k}xy$. On veut démontrer que $(0, 0)$ est un point critique, mais pas un extremum local.`,
etapes: [
r`On calcule $\partial_1 f(x, y) = 2x - ${k}y$ et $\partial_2 f(x, y) = 2y - ${k}x$.`,
r`Ces deux dérivées partielles sont nulles en $(0, 0)$ : c'est bien un point critique. De plus, $f(0, 0) = 0$.`,
r`On compare maintenant $f$ à cette valeur $0$, dans deux directions. Pour $h \neq 0$, le long de l'axe des abscisses, $f(h, 0) = h^2 > 0$.`,
r`Le long de la droite $y = x$, au contraire, $f(h, h) = -${k - 2 === 1 ? '' : k - 2}h^2 < 0$.`,
r`Aussi près que l'on veut de $(0, 0)$, $f$ prend donc des valeurs strictement positives et strictement négatives : ce n'est ni un minimum, ni un maximum.`
],
retenir: r`Pour prouver qu'il n'y a pas d'extremum, deux directions suffisent. Pour prouver qu'il y en a un, il faut toutes les directions.`
}); },
() => { const m = pick([2, 4, 6]), h = m / 2, r0 = rnd(1, 4), b = h * h + r0; return preuve({
titre: 'un minimum global par forme canonique', sujet: r`Soit $f(x, y) = x^2 + ${m}xy + ${b}y^2$. On veut démontrer que $f$ a un minimum global, atteint seulement en $(0, 0)$.`,
etapes: [
r`On regroupe les termes qui contiennent $x$ dans un carré : $x^2 + ${m}xy = (x + ${co(h)}y)^2 - ${h * h === 1 ? '' : h * h}y^2$.`,
r`On remplace dans $f$ : $f(x, y) = (x + ${co(h)}y)^2 + ${co(r0)}y^2$.`,
r`C'est une somme de deux termes positifs, donc $f(x, y) \ge 0 = f(0, 0)$ : $f$ a un minimum global en $(0, 0)$.`,
r`Si $f(x, y) = 0$, les deux carrés sont nuls : $y = 0$, puis $x + ${co(h)}y = 0$.`,
r`On en déduit $x = 0$ : le minimum n'est atteint qu'en $(0, 0)$.`
],
retenir: r`La forme canonique traite toutes les directions à la fois : c'est l'argument à utiliser pour un minimum.`
}); }
])();
const erreurCritique07 = () => {
const a = rnd(1, 3), b = rnd(1, 3) * pick([1, -1]), c = rnd(1, 3), x = rnd(-3, 3, [0]), y = rnd(-3, 3, [0, x]), D = 4 * a * c - b * b, d = -(2 * a * x + b * y), e = -(b * x + 2 * c * y), faux = pick([1, 2, 3, 4]);
if (!d || !e || D <= 0) return erreurCritique07();
const f = [[a, 2, 0], [b, 1, 1], [c, 0, 2], [d, 1, 0], [e, 0, 1]], g1 = [[2 * a, 1, 0], [b, 0, 1], [d, 0, 0]], g2 = [[b, 1, 0], [2 * c, 0, 1], [e, 0, 0]], v = val07(f, x, y), s1 = faux === 1 ? [[2 * a, 1, 0], [b, 0, 1]] : g1, s2 = faux === 2 ? [[b, 1, 0], [2 * c, 0, 1], [d, 0, 0]] : g2;
if (faux === 2 && d === e) return erreurCritique07();
let X = x, Y = y; const k1 = faux === 1 ? 0 : d, k2 = faux === 2 ? d : e;
if (faux < 3) { X = (-k1 * 2 * c + k2 * b) / D; Y = (-k2 * 2 * a + k1 * b) / D; } else if (faux === 3) { X = y; Y = x; }
if (!Number.isInteger(X) || !Number.isInteger(Y)) return erreurCritique07();
const V = faux === 4 ? v + pick([2, -2, 4]) : val07(f, X, Y);
if (faux === 3 && 2 * a * X + b * Y + d === 0) return erreurCritique07();
return G._errorQuestion({
sujet: 'recherche d\'un point critique', competence: 'Contrôler un calcul de point critique',
intro: r`Un étudiant cherche le point critique de $f(x, y) = ${mono07(f)}$, puis la valeur de $f$ en ce point.`,
lignes: [r`$\partial_1 f(x, y) = ${mono07(s1)}$`, r`$\partial_2 f(x, y) = ${mono07(s2)}$`, r`Ces deux expressions sont nulles pour $(x, y) = (${X}, ${Y})$.`, r`En ce point, $f$ vaut $${nb(V)}$.`],
fausse: faux, pourquoi: { 1: r`Le terme $${mono07([[d, 1, 0]])}$ a pour dérivée $${d}$ par rapport à $x$ : il ne disparaît pas.`, 2: r`La constante doit venir du terme $${mono07([[e, 0, 1]])}$ : c'est $${e}$, et non $${d}$.`, 3: r`On a échangé les deux coordonnées : dans $\partial_1 f$, on trouve $${2 * a * X + b * Y + d}$ et non $0$.`, 4: r`$f(${x}, ${y}) = ${v}$.` }[faux],
correction: r`$\partial_1 f(x, y) = ${mono07(g1)}$ et $\partial_2 f(x, y) = ${mono07(g2)}$ s'annulent en $(${x}, ${y})$, et $f(${x}, ${y}) = ${v}$.`,
indice: r`Recalcule chaque dérivée partielle terme par terme, puis remplace.`, indice2: r`Pour dériver par rapport à $x$, $y$ est une constante. Vérifie le point dans les **deux** équations.`
}, 'veto-07', 3);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-07'(tier) {
return tire(tier, { 1: [niveauPoint07, deriveeSeconde07, petiteVariation07], 2: [carteNiveaux07, sensibilite07, retrouverF07, rayonNiveau07, juger07], 3: [sommeCarres07, pointCritique07, contrainte07, juger07, ordre07, erreurCritique07], 4: [parametreMin07, contrainte07, ordre07, retrouverF07] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-07"] = "2dfd20";
