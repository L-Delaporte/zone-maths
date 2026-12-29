// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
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
const lin = (l) => U.poly([[l[0], 'x'], [l[1], 'y'], [l[2] || 0, 'z'], [l[3] || 0, '']]);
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
'agreg-15'(t, id) {
const fam = {
directionnelle() {
const c = [NZ(-3, 3), NZ(-3, 3), NZ(-3, 3), R(-4, 4)], a = [R(-2, 3), R(-2, 3)], v = [NZ(-3, 3), NZ(-3, 3)];
const type = R(0, 1);
const f = type ? [[c[0], 'x^2y'], [c[1], 'xy'], [c[2], 'y^2'], [c[3], 'x']] : [[c[0], 'x^3'], [c[1], 'xy^2'], [c[2], 'xy'], [c[3], 'y']];
const [x, y] = a;
const gx = type ? 2 * c[0] * x * y + c[1] * y + c[3] : 3 * c[0] * x * x + c[1] * y * y + c[2] * y;
const gy = type ? c[0] * x * x + c[1] * x + 2 * c[2] * y : 2 * c[1] * x * y + c[2] * x + c[3];
const w = gx * v[0] + gy * v[1];
return ask(id, t, 'Dérivée selon un vecteur', 'Calculer une différentielle',
r`Soit $f(x, y) = ${U.poly(f)}$ sur $\mathbb{R}^2$. Calculez $\mathrm{d}f_a(v)$ pour $a = ${pt(a)}$ et $v = ${pt(v)}$.`,
`$${w}$`, [`$${gx + gy}$`, `$${gx * v[1] + gy * v[0]}$`, `$${gx * v[0] - gy * v[1]}$`, `$${w + 1}$`],
r`Calculez les deux dérivées partielles de $f$, puis évaluez-les en $a$.`,
r`$\mathrm{d}f_a(v) = \frac{\partial f}{\partial x}(a)\,v_1 + \frac{\partial f}{\partial y}(a)\,v_2$.`,
r`$\frac{\partial f}{\partial x}(a) = ${gx}$ et $\frac{\partial f}{\partial y}(a) = ${gy}$. Donc $\mathrm{d}f_a(v) = ${U.paren(gx)} \times ${U.paren(v[0])} + ${U.paren(gy)} \times ${U.paren(v[1])} = ${w}$.`, w);
},
nature() {
const i = pick([0, 0, 1, 1, 2, 2, 3]);
let a, b, c;
do {
a = NZ(-4, 4); b = R(-4, 4); c = NZ(-4, 4);
if (i === 3) { const m = NZ(-2, 2), n = NZ(-2, 2), e = pick([1, -1]); a = e * m * m; c = e * n * n; b = e * m * n; }
} while ((a * c === b * b ? 3 : a * c < b * b ? 2 : a > 0 ? 0 : 1) !== i);
const D = a * c - b * b, k = [R(-3, 3), NZ(-3, 3), R(-3, 3)], cst = R(-5, 5);
const OPT = ['Un minimum local strict', 'Un maximum local strict', 'Un point col : ce n\'est pas un extremum local', 'La hessienne en ce point ne permet pas de conclure'];
return ask(id, t, 'Nature d\'un point critique', 'Étudier un extremum',
r`Soit $f(x, y) = ${U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2'], [k[0], 'x^3'], [k[1], 'xy^2'], [k[2], 'y^3'], [cst, '']])}$. Le point $(0 ; 0)$ est un point critique de $f$. Que peut-on en dire d'après la hessienne de $f$ en ce point ?`,
OPT[i], OPT.filter((x, j) => j !== i),
r`Calculez les dérivées partielles secondes de $f$ en $(0 ; 0)$ ; les termes de degré $3$ n'y contribuent pas.`,
r`Avec $r = ${2 * a}$, $s = ${2 * b}$ et $t = ${2 * c}$, étudiez le signe de $rt - s^2$.`,
r`La hessienne en $(0 ; 0)$ est $${mat([[2 * a, 2 * b], [2 * b, 2 * c]])}$, de déterminant $${4 * D}$. ${i === 3 ? 'Elle est dégénérée et semi-définie : la condition du second ordre ne permet pas de conclure. Il faudrait étudier les termes de degré supérieur.' : i === 2 ? 'Le déterminant est strictement négatif : les valeurs propres sont de signes contraires, c\'est un point col.' : `Le déterminant est strictement positif et $r = ${2 * a}$ est strictement ${a > 0 ? 'positif : la hessienne est définie positive, c\'est un minimum local strict.' : 'négatif : la hessienne est définie négative, c\'est un maximum local strict.'}`}`, null);
},
planTangent() {
let c, m, g;
do {
c = { xx: NZ(-3, 3), yy: NZ(-3, 3), zz: R(-2, 2), xy: R(-3, 3), z: R(-3, 3) };
m = [NZ(-2, 2), NZ(-2, 2), NZ(-2, 2)];
g = [2 * c.xx * m[0] + c.xy * m[1], 2 * c.yy * m[1] + c.xy * m[0], 2 * c.zz * m[2] + c.z];
} while (g[2] === 0 || (g[0] === 0 && g[1] === 0));
const k = c.xx * m[0] ** 2 + c.yy * m[1] ** 2 + c.zz * m[2] ** 2 + c.xy * m[0] * m[1] + c.z * m[2];
const num = dot(g, m);
return ask(id, t, 'Plan tangent à une surface', 'Déterminer un plan tangent',
r`Dans l'espace, soit $\Sigma$ la surface d'équation $${quad(c)} = ${k}$ et $A${pt(m)}$, qui appartient à $\Sigma$. Le plan tangent à $\Sigma$ en $A$ coupe l'axe des cotes (axe $Oz$) au point $(0 ; 0 ; h)$. Calculez $h$.`,
`$${F(num, g[2])}$`, [`$${F(-num, g[2])}$`, `$${F(num - g[2] * m[2], g[2])}$`, `$${F(k, g[2])}$`, `$${num}$`],
r`Le gradient de la fonction qui définit $\Sigma$ est normal au plan tangent.`,
r`Le plan tangent a pour équation $\langle \nabla F(A), M - A \rangle = 0$, avec $\nabla F(A) = ${pt(g)}$.`,
r`Avec $F(x, y, z) = ${quad(c)}$, $\nabla F(A) = ${pt(g)}$. Le plan tangent a pour équation $${U.poly([[g[0], 'x'], [g[1], 'y'], [g[2], 'z']])} = ${num}$. Pour $x = y = 0$, on obtient $h = ${F(num, g[2])}$.`, E(num, g[2]));
},
diffMatrice() {
const A = [[R(-3, 3), R(-3, 3)], [R(-3, 3), R(-3, 3)]], H = [[R(-3, 3), R(-3, 3)], [R(-3, 3), NZ(-3, 3)]];
const mul = (P, Q) => P.map((l) => [0, 1].map((j) => l[0] * Q[0][j] + l[1] * Q[1][j]));
const tr = (P) => P[0][0] + P[1][1];
const kind = R(0, 3);
const trAH = tr(mul(A, H)), trA2H = tr(mul(mul(A, A), H)), dDet = A[1][1] * H[0][0] - A[0][1] * H[1][0] - A[1][0] * H[0][1] + A[0][0] * H[1][1];
const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
const T = [
[r`\operatorname{tr}(M^2)`, 2 * trAH, trAH, r`$\operatorname{tr}\big((A + H)^2\big) = \operatorname{tr}(A^2) + 2\operatorname{tr}(AH) + \operatorname{tr}(H^2)$, donc $\mathrm{d}f_A(H) = 2\operatorname{tr}(AH) = 2 \times ${U.paren(trAH)} = ${2 * trAH}$.`],
[r`\operatorname{tr}(M^3)`, 3 * trA2H, trA2H, r`Les termes de $(A + H)^3$ de degré $1$ en $H$ sont $A^2H + AHA + HA^2$, tous de même trace. Donc $\mathrm{d}f_A(H) = 3\operatorname{tr}(A^2H) = 3 \times ${U.paren(trA2H)} = ${3 * trA2H}$.`],
[r`\det(M)`, dDet, -dDet, r`$\mathrm{d}f_A(H) = \operatorname{tr}(\operatorname{com}(A)^{\mathsf T}H)$, avec $\operatorname{com}(A)^{\mathsf T} = ${mat([[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]])}$. On obtient $${dDet}$.`],
[r`\det(M)^2`, 2 * det * dDet, dDet * dDet, r`Par composition avec $u \mapsto u^2$, $\mathrm{d}f_A(H) = 2\det(A)\operatorname{tr}(\operatorname{com}(A)^{\mathsf T}H) = 2 \times ${U.paren(det)} \times ${U.paren(dDet)} = ${2 * det * dDet}$.`]
][kind];
return ask(id, t, 'Différentielle d\'une fonction de matrice', 'Calculer une différentielle',
r`Soit $f : \mathcal{M}_2(\mathbb{R}) \to \mathbb{R}$ définie par $f(M) = ${T[0]}$. Calculez $\mathrm{d}f_A(H)$ pour $A = ${mat(A)}$ et $H = ${mat(H)}$.`,
`$${T[1]}$`, [`$${T[2]}$`, `$${-T[1]}$`, `$${T[1] + 2}$`, `$${T[1] + tr(H)}$`],
r`Développez $f(A + H)$ et ne gardez que les termes de degré $1$ en $H$.`,
kind < 2 ? r`Pour la trace, $\operatorname{tr}(XY) = \operatorname{tr}(YX)$, même si $X$ et $Y$ ne commutent pas.` : r`En dimension $2$, le terme de degré $1$ de $\det(A + H)$ est $a_{11}h_{22} + a_{22}h_{11} - a_{12}h_{21} - a_{21}h_{12}$.`,
T[3], T[1]);
},
implicite1() {
let a, b, c, x, y, Fx, Fy;
do { a = NZ(-4, 4); b = R(-3, 3); c = R(-5, 5); x = R(-2, 3); y = NZ(-2, 2); Fy = 3 * y * y + a * x; Fx = a * y + 2 * b * x + c; } while (Fy === 0 || Fx === 0);
const K = y ** 3 + a * x * y + b * x * x + c * x;
return ask(id, t, 'Dérivée d\'une fonction implicite', 'Appliquer le théorème des fonctions implicites',
r`Au voisinage de $(${x} ; ${y})$, l'équation $${U.poly([[1, 'y^3'], [a, 'xy'], [b, 'x^2'], [c, 'x']])} = ${K}$ définit $y$ comme une fonction $\varphi$ de $x$, avec $\varphi(${x}) = ${y}$. Calculez $\varphi'(${x})$.`,
`$${F(-Fx, Fy)}$`, [`$${F(Fx, Fy)}$`, `$${F(-Fy, Fx)}$`, `$${F(Fy, Fx)}$`, `$${-Fx}$`],
r`Dérivez par rapport à $x$ l'identité obtenue en remplaçant $y$ par $\varphi(x)$.`,
r`$\varphi'(x_0) = -\dfrac{\partial_xF(x_0, y_0)}{\partial_yF(x_0, y_0)}$.`,
r`Avec $F(x, y) = ${U.poly([[1, 'y^3'], [a, 'xy'], [b, 'x^2'], [c, 'x']])}$ : $\partial_yF(${x}, ${y}) = ${Fy} \neq 0$, donc le théorème s'applique, et $\partial_xF(${x}, ${y}) = ${Fx}$. Donc $\varphi'(${x}) = -\frac{\partial_xF}{\partial_yF}(${x}, ${y}) = ${F(-Fx, Fy)}$.`, E(-Fx, Fy));
},
implicite2() {
let a, b, c, x, y, Fx, Fy;
do { a = NZ(-4, 4); b = R(-3, 3); c = R(-6, 6); x = R(-2, 3); y = NZ(-2, 2); Fy = 3 * y * y + a * x; Fx = a * y + 2 * b * x + c; } while (Fy === 0 || Fx % Fy !== 0 || Math.abs(Fx / Fy) > 3);
const K = y ** 3 + a * x * y + b * x * x + c * x, p = Fx === 0 ? 0 : -Fx / Fy;
const num = -(2 * b + 2 * a * p + 6 * y * p * p);
return ask(id, t, 'Dérivée seconde d\'une fonction implicite', 'Appliquer le théorème des fonctions implicites',
r`Au voisinage de $(${x} ; ${y})$, l'équation $${U.poly([[1, 'y^3'], [a, 'xy'], [b, 'x^2'], [c, 'x']])} = ${K}$ définit $y$ comme une fonction $\varphi$ de $x$, avec $\varphi(${x}) = ${y}$. Calculez $\varphi''(${x})$.`,
`$${F(num, Fy)}$`, [`$${F(-num, Fy)}$`, `$${F(-2 * b, Fy)}$`, `$${F(num, 2 * Fy)}$`, `$${F(num + 2 * a * p, Fy)}$`, `$${p}$`],
r`Dérivez deux fois l'identité $F(x, \varphi(x)) = 0$.`,
r`La première dérivation donne $\varphi'(${x}) = ${p}$. Dérivez encore, sans oublier que $\varphi'$ dépend de $x$.`,
r`En dérivant une fois : $${U.poly([[3, r`\varphi^2\varphi'`], [a, r`(\varphi + x\varphi')`], [2 * b, 'x'], [c, '']])} = 0$, d'où $\varphi'(${x}) = ${p}$. En dérivant encore : $${U.poly([[1, r`\big(${U.poly([[3, r`\varphi^2`], [a, 'x']])}\big)\varphi''`], [6, r`\varphi\varphi'^2`], [2 * a, r`\varphi'`], [2 * b, '']])} = 0$. En $x = ${x}$ : $${U.poly([[Fy, r`\varphi''(${x})`]])} = ${num}$, donc $\varphi''(${x}) = ${F(num, Fy)}$.`, E(num, Fy));
},
lagrange() {
const n = t >= 4 ? 3 : 2;
let l, p, k, S, den;
do {
l = Array.from({ length: n }, () => NZ(-6, 6)); p = Array.from({ length: n }, () => R(1, 4)); k = R(1, 24);
den = p.reduce((x, y) => x * y, 1);
S = k * l.reduce((s, x, i) => s + (x * x * den) / p[i], 0);
} while (S % den !== 0 || !isSquare(S / den) || p.every((x) => x === 1));
const v = Math.sqrt(S / den), X = ['x', 'y', 'z'], j = p.findIndex((x) => x !== 1);
const f = U.poly(l.map((x, i) => [x, X[i]])), g = U.poly(p.map((x, i) => [x, `${X[i]}^2`]));
return ask(id, t, 'Maximum d\'une forme linéaire sous contrainte', 'Résoudre un problème d\'extrema liés',
r`Quel est le maximum de $f(${X.slice(0, n).join(', ')}) = ${f}$ lorsque $${g} = ${k}$ ?`,
`$${v}$`, [`$${v * v}$`, `$${l.reduce((s, x) => s + Math.abs(x), 0)}$`, `$${v + 1}$`, `$${v - 1}$`],
r`L'ensemble défini par la contrainte est compact. Écrivez que les gradients de $f$ et de la contrainte sont colinéaires.`,
r`On peut aussi appliquer l'inégalité de Cauchy-Schwarz après avoir écrit $${U.poly([[l[j], X[j]]])} = \dfrac{${l[j]}}{\sqrt{${p[j]}}} \times \sqrt{${p[j]}}\,${X[j]}$ (de même pour les autres termes).`,
r`La contrainte définit un ensemble compact, donc le maximum existe. Par les extrema liés, chaque coordonnée est proportionnelle au quotient du coefficient dans $f$ par le coefficient dans la contrainte. L'inégalité de Cauchy-Schwarz donne de même $f^2 \leq ${k}\left(${l.map((x, i) => (p[i] === 1 ? x * x : r`\frac{${x * x}}{${p[i]}}`)).join(' + ')}\right) = ${v * v}$, avec égalité atteinte. Le maximum est $${v}$.`, v);
},
minQuad() {
const l = [NZ(-3, 3), NZ(-3, 3), NZ(-3, 3)], p = [R(1, 4), R(1, 4), R(1, 4)], d = NZ(-6, 6);
const den = p[0] * p[1] * p[2];
const s = l.reduce((x, y, i) => x + (y * y * den) / p[i], 0);
const num = d * d * den;
const mu = (i) => (l[i] % p[i] === 0 ? U.poly([[l[i] / p[i], r`\mu`]]) : r`${F(l[i], p[i])}\mu`);
return ask(id, t, 'Minimum quadratique sous contrainte affine', 'Résoudre un problème d\'extrema liés',
r`Quel est le minimum de $f(x, y, z) = ${U.poly([[p[0], 'x^2'], [p[1], 'y^2'], [p[2], 'z^2']])}$ sur le plan d'équation $${lin(l)} = ${d}$ ?`,
`$${F(num, s)}$`, [`$${F(d * d, dot(l, l))}$`, `$${F(s, num)}$`, `$${F(2 * num, s)}$`, `$${F(num, 2 * s)}$`],
r`$f(M) \to +\infty$ quand $M$ s'éloigne dans le plan : le minimum existe. Écrivez que le gradient de $f$ est normal au plan.`,
r`En posant $(${2 * p[0]}x ; ${2 * p[1]}y ; ${2 * p[2]}z) = 2\mu\,${pt(l)}$, on exprime $x$, $y$ et $z$ en fonction de $\mu$ ; la contrainte donne $\mu$.`,
r`$f$ est convexe et tend vers $+\infty$ à l'infini : le minimum existe. Au point cherché, $x = ${mu(0)}$, $y = ${mu(1)}$ et $z = ${mu(2)}$. La contrainte donne $\mu \times ${F(s, den)} = ${d}$, donc $\mu = ${F(d * den, s)}$. La valeur de $f$ est alors $\mu^2 \times ${F(s, den)} = ${U.paren(d)}\mu = ${F(num, s)}$.`, E(num, s));
}
};
const byTier = {
1: ['directionnelle', 'nature', 'planTangent', 'diffMatrice'],
2: ['implicite1', 'diffMatrice', 'planTangent', 'nature'],
3: ['implicite2', 'lagrange', 'minQuad', 'implicite1'],
4: ['implicite2', 'lagrange', 'minQuad']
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
'agreg-15': ['L2-CAL']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-15': ['Nature d\'un point critique', 'Plan tangent à une surface']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-15"] = "a050aa";
