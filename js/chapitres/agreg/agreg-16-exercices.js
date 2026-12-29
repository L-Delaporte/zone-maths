// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_EDO(tier) {
const more = this._L23_more('L2EDO', tier);
if (more) return more;
const E = (k) => this._L2_exp(k);
if (tier === 1) {
const a = this.randNonZero(-5, 5), y0 = this.randNonZero(-5, 5);
const sol = (c, k) => `$y(t) = ${this.coefStr(c, E(k))}$`;
return this.makeMcq('L2-EDO', 1, 'Équation linéaire homogène d\'ordre 1',
'Résoudre $y\' = ay$ avec condition initiale',
`Résoudre le problème de Cauchy $y' = ${this.coefStr(a, 'y')}$, $y(0) = ${y0}$.`,
sol(y0, a),
[[sol(y0, -a), `Cette fonction vérifie $y' = ${this.coefStr(-a, 'y')}$ : comparer avec l'équation donnée.`], [sol(a, y0), `Les rôles de $${a}$ et de $${y0}$ sont échangés : que vaut cette fonction en $t = 0$ ?`], [sol(y0 * a, a), `En $t = 0$, cette fonction vaut $${y0 * a}$ : c'est la valeur de $y'(0)$, pas celle de $y(0)$.`], [`$y(t) = ${this.poly([[1, E(a)], [y0 - 1, '']])}$`, `La condition initiale est vérifiée, mais pas l'équation : la constante multiplie l'exponentielle, elle ne s'ajoute pas.`], [sol(-y0, a), `L'exponentielle convient, mais quelle est la valeur de cette fonction en $t = 0$ ? Regarder le signe.`], [sol(y0, a + 1), `La condition initiale est vérifiée, mais dériver cette fonction ne la multiplie pas par $${a}$ : l'exposant est à revoir.`], [sol(y0 + 1, a), `L'exponentielle convient, mais cette fonction vaut $${y0 + 1}$ en $t = 0$ : comparer avec la condition initiale.`]],
`Les solutions de $y' = ay$ sont $t \\mapsto Ce^{at}$.`,
'La condition initiale fixe la constante $C = y(0)$.',
`Les solutions sont $y(t) = C${E(a)}$ ; $y(0) = C = ${y0}$, donc ${sol(y0, a)}.`
);
}
if (tier === 2) {
if (Math.random() < 0.65) return this._L2EDO_ord1Norm();
const a = this.randNonZero(-5, 5), b = this.randNonZero(-9, 9);
const lhs = this.poly([[1, "y'"], [a, 'y']]);
const ans = (k, cst) => `$y(t) = ${this.poly([[1, `C${E(k)}`], [cst, '']])}$`;
const cstr = this.frac(b, a);
const neg = this.frac(-b, a);
return this.makeMcq('L2-EDO', 2, 'Équation linéaire d\'ordre 1 à second membre constant',
'Solution générale = solution homogène + solution particulière',
`Déterminer la solution générale sur $\\mathbb{R}$ de l'équation $${lhs} = ${b}$.`,
ans(-a, cstr),
[[ans(a, cstr), `La solution constante est juste. L'équation homogène s'écrit $y' = ${this.coefStr(-a, 'y')}$ : quel est alors le signe de l'exposant ?`], [ans(-a, neg), `La partie exponentielle est juste. Reporter la constante dans l'équation : le premier membre donne $${-b}$, et non $${b}$.`], [ans(-a, this.frac(a, b)), `Le quotient est inversé : une solution constante vérifie $${this.coefStr(a, 'y')} = ${b}$, puisque sa dérivée est nulle.`], [ans(a, neg), `Deux signes sont à revoir : celui de l'exposant (équation homogène $y' = ${this.coefStr(-a, 'y')}$) et celui de la solution constante.`], [ans(-a, b), `La constante $${b}$ n'est pas solution : en la reportant, le premier membre vaut $${a * b}$.`]],
`L'équation homogène $${lhs} = 0$ a pour solutions $Ce^{${this.coefStr(-a, 't')}}$.`,
'Cherche une solution particulière constante.',
`Solution particulière constante $y_p = ${cstr}$ (car $${this.coefStr(a, 'y_p')} = ${b}$). Solution générale : ${ans(-a, cstr)}, $C \\in \\mathbb{R}$.`
);
}
if (tier === 3) {
const kind = this.randChoice(['dist', 'double', 'cplx']);
let p, q, ans, sol;
const two = (x1, x2) => `$y(t) = ${[[1, Math.min(x1, x2)], [2, Math.max(x1, x2)]].map(([i, r]) => r === 0 ? `C_${i}` : `C_${i}${E(r)}`).join(' + ')}$`;
const dbl = (r) => r === 0 ? '$y(t) = C_1 + C_2 t$' : `$y(t) = (C_1 + C_2 t)${E(r)}$`;
const trig = (al, be) => {
const arg = be === 1 ? 't' : `${be}t`;
const core = `C_1 \\cos(${arg}) + C_2 \\sin(${arg})`;
return al === 0 ? `$y(t) = ${core}$` : `$y(t) = ${E(al)}\\left(${core}\\right)$`;
};
const distr = [];
if (kind === 'dist') {
let r1, r2;
do { r1 = this.randInt(-4, 4); r2 = this.randInt(-4, 4); } while (r1 >= r2);
p = -(r1 + r2); q = r1 * r2;
ans = two(r1, r2);
distr.push([two(-r2, -r1), `Les signes sont inversés : dans $r^2 + pr + q = 0$, la somme des racines vaut $-p$. La comparer à la somme de ces deux exposants.`], [dbl(r1), 'Le facteur $C_1 + C_2 t$ n\'apparaît que pour une racine double. Combien de racines distinctes l\'équation caractéristique a-t-elle ici ?'], [two(r1, -r2), `Contrôle : les racines de l'équation caractéristique ont pour somme $${-p}$ et pour produit $${q}$. Est-ce le cas de ces deux exposants ?`], [two(r1 + 1, r2 + 1), `Reporter $r = ${r2 + 1}$ dans $${this.polyX([1, p, q], 'r')}$ : le résultat est-il nul ?`], [two(r1 - 1, r2), `Reporter $r = ${r1 - 1}$ dans $${this.polyX([1, p, q], 'r')}$ : le résultat est-il nul ?`], [two(r1, r2 + 1), `Reporter $r = ${r2 + 1}$ dans $${this.polyX([1, p, q], 'r')}$ : le résultat est-il nul ?`], [dbl(r2), 'Le facteur $C_1 + C_2 t$ n\'apparaît que pour une racine double. Combien de racines distinctes l\'équation caractéristique a-t-elle ici ?']);
sol = `Équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$, de racines $${r1}$ et $${r2}$ : ${ans}.`;
} else if (kind === 'double') {
const r = this.randNonZero(-4, 4);
p = -2 * r; q = r * r;
ans = dbl(r);
distr.push([dbl(-r), `La forme est la bonne, mais la racine double de $r^2 + pr + q$ est $-\\frac{p}{2}$ : contrôler le signe de l'exposant.`], [two(r, -r), `Ces fonctions sont les solutions de $y'' ${this.poly([[-q, 'y']]).replace('-', '- ')} = 0$, une autre équation. Ici, quel est le signe du coefficient de $y$, et que vaut le discriminant ?`], [`$y(t) = C_1${E(r)} + C_2${E(r)}$`, 'Les deux termes sont proportionnels : il ne reste en fait qu\'une constante. Il faut une seconde solution, indépendante de la première.'], [trig(r, 1), 'Le cosinus et le sinus correspondent à des racines complexes non réelles. Que vaut le discriminant ici ?']);
sol = `Équation caractéristique $${this.polyX([1, p, q], 'r')} = ${this._L2_fx(r, 'r')}^2 = 0$ : racine double $${r}$, donc ${ans}.`;
} else {
const al = this.randInt(-2, 2), be = this.randInt(1, 3);
p = -2 * al; q = al * al + be * be;
ans = trig(al, be);
distr.push([trig(-al, be), 'L\'exponentielle contient la partie réelle des racines, égale à $-\\frac{p}{2}$ pour $r^2 + pr + q$ : contrôler son signe.'], [trig(be, al === 0 ? 1 : Math.abs(al)), 'La partie réelle des racines va dans l\'exponentielle, la partie imaginaire dans le cosinus et le sinus : identifier chacune.'], [two(al - be, al + be), 'Deux exponentielles réelles supposent un discriminant strictement positif. Quel est son signe ici ?'], [trig(al, be + 1), 'Le nombre qui multiplie $t$ dans le cosinus est la partie imaginaire des racines, $\\frac{\\sqrt{-\\Delta}}{2}$ : recalculer le discriminant.']);
sol = `Équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$, de discriminant $${p * p - 4 * q} < 0$ : racines $${this.poly([[al, ''], [1, `${be === 1 ? '' : be}i`]]).replace(/^0 \+ /, '')}$ et sa conjuguée. Donc ${ans}.`;
}
return this.makeMcq('L2-EDO', 3, 'Équation linéaire d\'ordre 2 à coefficients constants',
'Résoudre via l\'équation caractéristique',
`Déterminer les solutions réelles de $${this.poly([[1, "y''"], [p, "y'"], [q, 'y']])} = 0$.`,
ans, distr.filter((x) => x !== ans),
`Équation caractéristique : $${this.polyX([1, p, q], 'r')} = 0$.`,
'Selon le signe du discriminant : deux exponentielles, $(C_1 + C_2 t)e^{rt}$, ou $e^{\\alpha t}(C_1\\cos(\\beta t) + C_2\\sin(\\beta t))$.',
sol
);
}
let l1, l2, P, A;
do {
l1 = this.randInt(-3, 3); l2 = this.randInt(-3, 3);
P = this._L2_unimod(2);
A = this._L2_conj(P, [[l1, 0], [0, l2]]);
} while (l1 >= l2 || A.flat().some((x) => Math.abs(x) > 20));
const v1 = [P[0][0], P[1][0]], v2 = [P[0][1], P[1][1]];
const isEig = (v, l) => A[0][0] * v[0] + A[0][1] * v[1] === l * v[0] && A[1][0] * v[0] + A[1][1] * v[1] === l * v[1];
const form = (x1, k1, x2, k2) => `$X(t) = C_1 ${E(k1)}${this._L2_col(x1)} + C_2 ${E(k2)}${this._L2_col(x2)}$`;
const ans = form(v1, l1, v2, l2);
const cands = [[v2, l1, v1, l2, 'Les vecteurs et les exponentielles sont mal associés : calculer $AV$ pour chaque vecteur $V$ et lire par quel nombre il est multiplié.'], [[P[0][0], P[0][1]], l1, [P[1][0], P[1][1]], l2, 'Dans une matrice de passage, les vecteurs propres se lisent en colonnes, pas en lignes. Contrôle : calculer $AV$ pour chacun de ces vecteurs $V$.'], [v1, -l1, v2, -l2, 'Les exposants sont les opposés des valeurs propres. Si $AV = \\lambda V$, dériver $e^{-\\lambda t}V$ donne le facteur $-\\lambda$, qui ne convient pas.'], [v1, l2, v2, l1, 'Les vecteurs et les exponentielles sont mal associés : calculer $AV$ pour chaque vecteur $V$ et lire par quel nombre il est multiplié.']]
.filter(([x1, k1, x2, k2]) => !(isEig(x1, k1) && isEig(x2, k2)))
.map(([x1, k1, x2, k2, m]) => [form(x1, k1, x2, k2), m]);
cands.push([`$X(t) = ${E(l1 + l2)}\\begin{pmatrix} C_1 \\\\ C_2 \\end{pmatrix}$`, 'Chaque valeur propre donne sa propre exponentielle, portée par un vecteur propre. Ici, les deux valeurs propres ont été additionnées et les vecteurs propres ont disparu.']);
const sc = (l, v) => (l === 0 ? '0' : `${l === 1 ? '' : l === -1 ? '-' : l}${this._L2_col(v)}`);
return this.makeMcq('L2-EDO', 4, 'Système différentiel linéaire',
'Résoudre $X\' = AX$ par diagonalisation',
`Résoudre le système $X' = AX$ avec $A = ${this._L2_pm(A)}$ (on admet que $A$ admet les valeurs propres $${l1}$ et $${l2}$).`,
ans, cands,
'Diagonalise $A$ : si $Av = \\lambda v$, alors $t \\mapsto e^{\\lambda t}v$ est solution.',
'La solution générale est une combinaison linéaire des solutions associées à une base de vecteurs propres.',
`$A${this._L2_col(v1)} = ${sc(l1, v1)}$ et $A${this._L2_col(v2)} = ${sc(l2, v2)}$ : ces vecteurs forment une base propre, d'où ${ans}, $(C_1, C_2) \\in \\mathbb{R}^2$.`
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
_L2_exp(k, v = 't') {
if (k === 0) return '';
return `e^{${this.coefStr(k, v)}}`;
},
_L2EDO_fams(tier) {
return {
1: [this._L2EDO_cauchy1, this._L2EDO_polyPart, this._L2EDO_sepConst],
2: [this._L2EDO_expPart, this._L2EDO_cauchy2, this._L2EDO_sepCauchy],
3: [this._L2EDO_expNil, this._L2EDO_detExp, this._L2EDO_sepInterv],
4: [this._L2EDO_sysCI, this._L2EDO_reson, this._L2EDO_sepLogist]
}[tier];
},
_L2EDO_sepConst() {
let r1, r2;
do { r1 = this.randInt(-5, 5); r2 = this.randInt(-5, 5); } while (r1 >= r2);
const a = this.randChoice(['t', 'e^{t}', '(1 + t^2)', '\\cos t', 't^2']);
const fact = [r1, r2].sort((u, v) => Math.abs(u) - Math.abs(v)).map((r) => this._L2_fx(r, 'y')).join('');
const both = (u, v) => `$y = ${u}$ et $y = ${v}$`;
const ans = both(r1, r2);
return this.makeMcq('L2-EDO', 1, 'Solutions constantes d\'une équation à variables séparables',
'Déterminer les solutions constantes de $y\' = a(t) g(y)$',
`Quelles sont les solutions constantes sur $\\mathbb{R}$ de l'équation $y' = ${a}\\,${fact}$ ?`,
ans,
[[r1 === -r2 ? null : both(-r2, -r1), 'Les signes sont inversés : pour quelle valeur de $y$ chaque facteur s\'annule-t-il ?'], [`$y = ${r1}$ uniquement`, 'C\'est bien une solution constante, mais le second membre contient un autre facteur en $y$, qui peut aussi s\'annuler.'], [`$y = ${r2}$ uniquement`, 'C\'est bien une solution constante, mais le second membre contient un autre facteur en $y$, qui peut aussi s\'annuler.'], [r1 === 0 || r2 === 0 ? null : '$y = 0$ uniquement', 'En $y = 0$, aucun des deux facteurs en $y$ n\'est nul : la fonction nulle ne vérifie pas l\'équation.'], ['Aucune solution constante', 'Une constante convient dès qu\'elle annule un facteur en $y$, quel que soit $t$. Ces facteurs peuvent-ils s\'annuler ?']],
'Une fonction constante $y = c$ a une dérivée nulle : le second membre doit être nul pour tout $t$.',
'Le facteur qui dépend de $t$ n\'est pas la fonction nulle : c\'est le facteur en $y$ qui doit s\'annuler en $c$.',
`Si $y = c$ est constante, alors $y' = 0$ : il faut que le second membre soit nul pour tout $t$. Comme $t \\mapsto ${a.replace(/^\((.*)\)$/, '$1')}$ n'est pas la fonction nulle, cela équivaut à $${fact.replace(/y/g, 'c')} = 0$. Les solutions constantes sont donc ${ans}.`
);
},
_L2EDO_sepCauchy() {
if (this.randChoice([true, false])) {
const n = this.randInt(1, 3), k = this.randNonZero(-4, 4), m = this.randNonZero(-5, 5);
const mon = n === 1 ? 't' : `t^${n}`;
const coef = n === 1 ? String(k) : this.coefStr(n * k, n === 2 ? 't' : 't^2');
const lead = n === 1 ? this.coefStr(k, 'y^2') : `${coef}\\,y^2`;
const denom = (c, v = m) => this.poly([[v, ''], [c, mon]]);
const inv = (s) => `$y(t) = \\frac{1}{${s}}$`;
const ans = inv(denom(-k));
return this.makeMcq('L2-EDO', 2, 'Problème de Cauchy à variables séparables',
'Séparer les variables dans $y\' = a(t) y^2$',
`Déterminer la solution maximale du problème $y' = ${lead}$, $y(0) = ${this.frac(1, m)}$.`,
ans,
[[inv(denom(k)), 'Erreur de signe : $\\frac{y\'}{y^2}$ est la dérivée de $-\\frac{1}{y}$, et non de $\\frac{1}{y}$.'], [inv(denom(-k, -m)), 'La condition initiale n\'est pas vérifiée : que vaut cette fonction en $t = 0$ ?'], [n === 1 ? inv(denom(-2 * k)) : inv(denom(-n * k)), 'La condition initiale est vérifiée, mais pas l\'équation : dériver $-\\frac{1}{y}$ pour contrôler le coefficient de $t$.'], [`$y(t) = ${this.poly([[this.frac(1, m), ''], [-k, mon]])}$`, 'Cette fonction est un polynôme en $t$. Or c\'est l\'inverse $\\frac{1}{y(t)}$ qui en est un, et l\'inverse d\'une somme ne se prend pas terme à terme.'], [`$y(t) = ${this.frac(1, m) === '1' ? '' : this.frac(1, m) === '-1' ? '-' : `${this.frac(1, m)}\\,`}e^{${this.coefStr(k, mon)}}$`, 'Une exponentielle est solution d\'une équation de la forme $y\' = a(t)\\,y$. Ici, le second membre contient $y^2$.']],
'$y(0) \\neq 0$ et la fonction nulle est solution : par unicité, $y$ ne s\'annule pas et on peut diviser par $y^2$.',
`Une primitive de $\\frac{y'}{y^2}$ est $-\\frac{1}{y}$, donc $-\\frac{1}{y(t)} = ${this.poly([[k, mon], ['C', '']])}$ ; la condition initiale fixe $C$.`,
`En divisant par $y^2$ : $\\frac{y'}{y^2} = ${n === 1 ? k : coef}$, donc $-\\frac{1}{y(t)} = ${this.poly([[k, mon], ['C', '']])}$. La condition $y(0) = ${this.frac(1, m)}$ donne $C = ${-m}$, d'où $\\frac{1}{y(t)} = ${denom(-k)}$, c'est-à-dire ${ans}, sur le plus grand intervalle contenant $0$ où ce dénominateur ne s'annule pas.`
);
}
const k = this.randNonZero(-6, 6), m = this.randInt(1, 9);
const lnM = m === 1 ? 0 : `\\ln ${m}`;
const lnOf = (c, v = m) => `$y(t) = \\ln(${this.poly([[c, 't'], [v, '']])})$`;
const ans = lnOf(k);
return this.makeMcq('L2-EDO', 2, 'Problème de Cauchy à variables séparables',
'Séparer les variables dans $y\' = k e^{-y}$',
`Déterminer la solution maximale du problème $y' = ${this.coefStr(k, 'e^{-y}')}$, $y(0) = ${lnM}$.`,
ans,
[[lnOf(-k), 'Erreur de signe : la dérivée de $e^{y}$ doit redonner le coefficient de l\'équation, signe compris.'], [lnOf(2 * k), 'La condition initiale est vérifiée, mais la dérivée de $e^{y}$ n\'est pas égale au coefficient de l\'équation.'], [lnOf(k, m + 1), 'La condition initiale n\'est pas vérifiée : que vaut cette fonction en $t = 0$ ?'], [`$y(t) = ${this.poly([[k, 't'], [lnM, '']])}$`, 'Cette fonction a une dérivée constante : le facteur $e^{-y}$ de l\'équation est oublié.']],
'Multiplie les deux membres par $e^{y}$ : $y\'e^{y}$ est la dérivée de $e^{y}$.',
`On a $(e^{y})' = ${k}$, donc $e^{y(t)} = ${this.poly([[k, 't'], ['C', '']])}$ ; la condition initiale fixe $C$.`,
`En multipliant par $e^{y}$ : $(e^{y})' = ${k}$, donc $e^{y(t)} = ${this.poly([[k, 't'], ['C', '']])}$. Comme $e^{y(0)} = ${m}$, on a $C = ${m}$, d'où ${ans}, sur l'intervalle où $${this.poly([[k, 't'], [m, '']])} > 0$.`
);
},
_L2EDO_sepInterv() {
const iv = (u, v) => `$]${u} ; ${v}[$`;
const R = '$\\mathbb{R}$';
const h1 = 'Sépare les variables pour obtenir l\'expression de $\\frac{1}{y(t)}$, en utilisant que $y$ ne s\'annule pas.';
const h2 = 'On obtient $\\frac{1}{y(t)} = \\frac{1}{y(0)} - A(t)$, où $A$ est la primitive nulle en $0$ du coefficient $a(t)$ : cherche où cette expression s\'annule de part et d\'autre de $0$.';
const title = 'Intervalle maximal d\'une solution';
const skill = 'Déterminer l\'intervalle de résolution d\'une équation non linéaire';
if (this.randChoice([true, false])) {
const k = this.randNonZero(-3, 3), y0 = this.randNonZero(-6, 6), p = k * y0;
const t = this.frac(1, p), mt = this.frac(-1, p);
const ans = p > 0 ? iv('-\\infty', t) : iv(t, '+\\infty');
const lim = p > 0 ? iv(t, '+\\infty') : iv('-\\infty', t);
const sym = p > 0 ? iv(mt, t) : iv(t, mt);
const other = p > 0 ? iv('-\\infty', p) : iv(p, '+\\infty');
return this.makeMcq('L2-EDO', 3, title, skill,
`Quel est l'intervalle de définition de la solution maximale du problème $y' = ${this.coefStr(k, 'y^2')}$, $y(0) = ${y0}$ ?`,
ans, [[lim, 'Cet intervalle ne contient pas $0$, où la condition initiale est donnée.'], [R, 'La solution n\'est pas définie sur $\\mathbb{R}$ : l\'expression de $\\frac{1}{y(t)}$ s\'annule en un point, où $y$ n\'a pas de limite finie.'], [sym, 'Rien n\'impose un intervalle symétrique : $\\frac{1}{y(t)}$ est ici une fonction affine de $t$, qui ne s\'annule qu\'une fois.'], [other, 'La borne est à revoir : elle doit annuler $\\frac{1}{y(t)}$, et la résolution de cette équation demande une division.']], h1, h2,
`La fonction nulle est solution et $y(0) \\neq 0$, donc $y$ ne s'annule pas. En séparant, $-\\frac{1}{y(t)} = ${this.poly([[k, 't'], ['C', '']])}$ avec $C = ${this.frac(-1, y0)}$, d'où $y(t) = ${y0 < 0 ? '-' : ''}\\frac{${Math.abs(y0)}}{${this.poly([[1, ''], [-p, 't']])}}$. Le dénominateur s'annule en $t = ${t}$, où $y$ n'est pas prolongeable. L'intervalle maximal est celui qui contient $0$ : ${ans}.`
);
}
const k = this.randChoice([-3, -2, -1, 1, 2, 3]), s = this.randInt(1, 5), blow = this.randChoice([true, false]);
const m = blow ? k * s * s : -k * s * s;
const ms = `-${s}`;
const denom = this.poly([[m, ''], [-k, 't^2']]);
const inner = iv(ms, s);
const ans = blow ? inner : R;
const distr = blow
? [[R, 'La solution n\'est pas définie sur $\\mathbb{R}$ : l\'expression de $\\frac{1}{y(t)}$ s\'annule en certains points.'], [iv(-s * s, s * s), 'Il manque une racine carrée : l\'équation à résoudre pour trouver les bornes porte sur $t^2$.'], [iv('-\\infty', s), '$\\frac{1}{y(t)}$ s\'annule aussi pour une valeur négative de $t$, que la solution ne peut pas franchir.'], [iv(ms, '+\\infty'), '$\\frac{1}{y(t)}$ s\'annule aussi pour une valeur positive de $t$, que la solution ne peut pas franchir.'], [iv(0, s), 'La solution existe aussi avant $t = 0$ : l\'intervalle maximal est ouvert et contient $0$.']]
: [[inner, 'Le signe est à revoir : $\\frac{1}{y(t)}$ s\'annule-t-il vraiment aux bornes de cet intervalle ?'], [iv(-s * s, s * s), 'L\'intervalle peut être agrandi : $\\frac{1}{y(t)}$ s\'annule-t-il vraiment aux bornes de cet intervalle ?'], [iv('-\\infty', s), 'L\'intervalle peut être agrandi : $\\frac{1}{y(t)}$ s\'annule-t-il vraiment à la borne de droite ?'], [iv(0, '+\\infty'), 'La solution existe aussi avant $t = 0$ : l\'intervalle maximal est ouvert et contient $0$.']];
const fin = blow
? `Cette expression s'annule en $t = \\pm ${s}$, où $y$ n'est pas prolongeable : l'intervalle maximal contenant $0$ est ${ans}.`
: `Cette expression vaut $${k === -1 ? `t^2 + ${s * s}` : this.coefStr(-k, `(t^2 + ${s * s})`)}$ et ne s'annule jamais : la solution est définie sur ${ans}.`;
return this.makeMcq('L2-EDO', 3, title, skill,
`Quel est l'intervalle de définition de la solution maximale du problème $y' = ${this.coefStr(2 * k, 't')}\\,y^2$, $y(0) = ${this.frac(1, m)}$ ?`,
ans, distr, h1, h2,
`La fonction nulle est solution et $y(0) \\neq 0$, donc $y$ ne s'annule pas. En séparant, $-\\frac{1}{y(t)} = ${this.poly([[k, 't^2'], ['C', '']])}$ avec $C = ${-m}$, d'où $\\frac{1}{y(t)} = ${denom}$. ${fin}`
);
},
_L2EDO_sepLogist() {
let a, b, y0;
do { a = this.randInt(1, 6); b = this.randInt(1, 4); y0 = this.randInt(1, 8); } while (a === b * y0);
const K = this.frac(a, b), B = this.frac(a - b * y0, b * y0);
const g = this.poly([[a, ''], [-b, 'y']]);
const g0Val = this.frac(y0, a - b * y0);
const g0 = g0Val === '1' ? '' : g0Val === '-1' ? '-' : `${g0Val}\\,`;
const ex = this.coefStr(-a, 't');
const T = (u, v) => `$(K ; B) = ${this._L23_tup([u, v])}$`;
const ans = T(K, B);
const dec = a === 1 ? `\\frac{1}{y} + \\frac{${b}}{${g}}` : `\\frac{1}{${a}}\\left(\\frac{1}{y} + \\frac{${b}}{${g}}\\right)`;
return this._L23_mcq('L2-EDO', 4, 'Équation logistique',
'Résoudre une équation logistique par séparation des variables',
`La solution maximale du problème $y' = y(${g})$, $y(0) = ${y0}$ s'écrit, sur son intervalle de définition, $y(t) = \\frac{K}{1 + Be^{${ex}}}$ avec $K$ et $B$ réels. Donner $(K ; B)$.`,
ans,
[T(K, this.frac(a - b * y0, -b * y0)), T(K, this.frac(b * y0, a - b * y0)), T(this.frac(b, a), B), T(a, B), T(K, y0)],
`Sépare les variables et décompose $\\frac{1}{y(${g})}$ en éléments simples ; la constante $K$ est la solution constante non nulle.`,
`$K = ${K}$ et la condition initiale s'écrit $\\frac{K}{1 + B} = ${y0}$.`,
`Les solutions constantes sont $0$ et $${K}$, et $y$ ne les atteint pas car $y(0) = ${y0}$. On a $\\frac{1}{y(${g})} = ${dec}$, d'où en intégrant $\\ln\\left|\\frac{y}{${g}}\\right| = ${this.coefStr(a, 't')} + c$, soit $\\frac{y}{${g}} = ${g0}e^{${this.coefStr(a, 't')}}$ (valeur en $t = 0$). En isolant $y$, on trouve $K = ${K}$ et $B = ${B}$ ; on vérifie $\\frac{K}{1 + B} = ${y0}$.`,
`(${this._L23_fin(a, b)};${this._L23_fin(a - b * y0, b * y0)})`, 'Saisir (K;B), fractions acceptées.'
);
},
_L2EDO_ord1Norm() {
let al, be, ga, y0;
do {
al = this.randChoice([2, 3, 4, 5, -2, -3]); be = this.randNonZero(-7, 7); ga = this.randNonZero(-9, 9); y0 = this.randInt(-4, 4);
} while (be % al === 0 || y0 * be === ga);
const lhs = this.poly([[al, "y'"], [be, 'y']]);
const k = this.frac(-be, al), D = this.frac(ga, be), C = this.frac(y0 * be - ga, be);
const minusD = /^-/.test(D) ? `+ ${D.slice(1)}` : `- ${D}`;
return this.makeExact('L2-EDO', 2, 'Équation linéaire d\'ordre 1 à second membre constant',
'Normaliser l\'équation, puis solution homogène + solution particulière constante',
`On considère le problème de Cauchy $${lhs} = ${ga}$, $y(0) = ${y0}$. Sa solution s'écrit $y(t) = Ce^{kt} + D$ avec $k$, $C$ et $D$ réels. Déterminer $(k ; C ; D)$.`,
`(${this._L23_fin(-be, al)};${this._L23_fin(y0 * be - ga, be)};${this._L23_fin(ga, be)})`,
'Divise par le coefficient de $y\'$ pour obtenir une équation $y\' = ky + b$ : la solution homogène est $Ce^{kt}$ ; cherche ensuite une solution particulière constante, puis utilise la condition initiale.',
`En divisant par $${this.paren(al)}$, l'équation homogène s'écrit $y' = ${k}\\,y$ ; la condition initiale s'écrit $C + D = ${y0}$.`,
`L'équation homogène $${lhs} = 0$ équivaut à $y' = ${k}\\,y$ : ses solutions sont $t \\mapsto Ce^{${k}t}$, donc $k = ${k}$. ${be === 1 ? `La solution particulière constante est $D = ${D}$` : `La solution particulière constante $D$ vérifie $${this.coefStr(be, 'D')} = ${ga}$, d'où $D = ${D}$`}. Enfin $y(0) = C + D = ${y0}$ donne $C = ${y0} ${minusD} = ${C}$. Donc $(k ; C ; D) = \\left(${k} ; ${C} ; ${D}\\right)$.`,
{ instruction: 'Saisir (k;C;D), fractions acceptées, par exemple (-3/2;1/3;2).' });
},
_L2EDO_cauchy1() {
const a = this.randNonZero(-4, 4), b = this.randNonZero(-8, 8), y0 = this.randInt(-5, 5);
const D = this.frac(b, a), C = this.frac(y0 * a - b, a);
const T = (u, v) => `$(C ; D) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-EDO', 1, 'Problème de Cauchy d\'ordre 1 à second membre constant',
'Résoudre $y\' + ay = b$ avec condition initiale',
`La solution du problème $y' ${this.formatSign(a)}y = ${b}$, $y(0) = ${y0}$ s'écrit $y(t) = Ce^{${this.coefStr(-a, 't')}} + D$. Donner $(C ; D)$.`.replace(/ ([+-]) 1y/, ' $1 y'),
T(C, D), [T(this.frac(y0 * a + b, a), D), T(y0, D), T(C, this.frac(-b, a)), T(this.frac(y0 * a - b, a), b)].filter((x) => x !== T(C, D)),
'Cherche d\'abord une solution particulière constante.',
'La condition $y(0)$ fixe ensuite la constante devant l\'exponentielle.',
`La constante $D$ vérifie $${this.coefStr(a, 'D')} = ${b}$, donc $D = ${D}$. Puis $y(0) = C + D = ${y0}$ donne $C = ${C}$.`,
`(${this._L23_fin(y0 * a - b, a)};${this._L23_fin(b, a)})`, 'Saisir (C;D), fractions acceptées.'
);
},
_L2EDO_polyPart() {
let a, p, q;
do { a = this.randNonZero(-3, 3); p = this.randInt(-4, 4); q = this.randInt(-4, 4); } while (p === 0);
const al = a * p, be = p + a * q;
const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-EDO', 1, 'Solution particulière polynomiale',
'Chercher une solution particulière de la forme du second membre',
`L'équation $y' ${this.formatSign(a)}y = ${this.poly([[al, 't'], [be, '']])}$ admet une solution particulière affine $y_p(t) = pt + q$. Donner $(p ; q)$.`.replace(/ ([+-]) 1y/, ' $1 y'),
T(p, q), [T(q, p), T(p, this.frac(be, a)), T(this.frac(al, a), be), T(-p, -q)].filter((x) => x !== T(p, q)),
'Remplace $y_p$ dans l\'équation et identifie les coefficients de $t$ et les constantes.',
`$y_p' = p$, donc $p ${this.formatSign(a)}(pt + q) = ${this.poly([[al, 't'], [be, '']])}$.`.replace(/ ([+-]) 1\(/, ' $1 ('),
`Identification : $${this.coefStr(a, 'p')} = ${al}$ donne $p = ${p}$, puis $p ${this.formatSign(a)}q = ${be}$ donne $q = ${q}$.`.replace(/ ([+-]) 1q/, ' $1 q'),
`(${p};${q})`, 'Saisir (p;q).'
);
},
_L2EDO_expPart() {
let p, q, k, c, d;
do { p = this.randInt(-4, 4); q = this.randInt(-4, 6); k = this.randNonZero(-3, 3); c = this.randNonZero(-6, 6); d = k * k + p * k + q; } while (d === 0);
const lhs = this.poly([[1, "y''"], [p, "y'"], [q, 'y']]);
const ans = this.frac(c, d);
return this.makeMcq('L2-EDO', 2, 'Second membre exponentiel (ordre 2)',
'Chercher $y_p = Ae^{kt}$ quand $k$ n\'est pas racine caractéristique',
`L'équation $${lhs} = ${this.coefStr(c, `e^{${this.coefStr(k, 't')}}`)}$ admet une solution particulière $y_p(t) = Ae^{${this.coefStr(k, 't')}}$. Calculer $A$.`,
`$A = ${ans}$`,
[this.frac(c, k * k), this.frac(c, d + 2 * p * k || 1), this.frac(-c, d), this.frac(c, k * k - p * k + q || 1), String(c)].map((x) => `$A = ${x}$`),
'Remplace $y_p$ : $y_p\' = kAe^{kt}$ et $y_p\'\' = k^2Ae^{kt}$.',
'On obtient $A(k^2 + pk + q) = c$, où $k^2 + pk + q$ est le polynôme caractéristique évalué en $k$.',
`Avec $\\chi(r) = ${this.polyX([1, p, q], 'r')}$, on obtient $A \\, \\chi(${k}) = ${c}$ et $\\chi(${k}) = ${d}$, donc $A = ${ans}$.`
);
},
_L2EDO_cauchy2() {
let r1, r2, C1, C2;
do { r1 = this.randInt(-3, 3); r2 = this.randInt(-3, 3); C1 = this.randInt(-4, 4); C2 = this.randInt(-4, 4); } while (r1 >= r2 || (C1 === 0 && C2 === 0));
const y0 = C1 + C2, y1 = r1 * C1 + r2 * C2;
const lhs = this.poly([[1, "y''"], [-(r1 + r2), "y'"], [r1 * r2, 'y']]);
const T = (u, v) => `$(C_1 ; C_2) = ${this._L23_tup([u, v])}$`;
const sol = `y(t) = C_1${this._L2_exp(r1)} + C_2${this._L2_exp(r2)}`;
return this._L23_mcq('L2-EDO', 2, 'Problème de Cauchy d\'ordre 2',
'Déterminer les constantes à partir des conditions initiales',
`La solution de $${lhs} = 0$ telle que $y(0) = ${y0}$ et $y'(0) = ${y1}$ s'écrit $${sol}$. Donner $(C_1 ; C_2)$.`,
T(C1, C2), [[T(C2, C1), `Les deux constantes sont échangées : $C_1$ accompagne la racine $${r1}$, et $C_2$ la racine $${r2}$. Contrôler $y'(0)$.`], [T(-C1, -C2), `Contrôler le signe : la somme $C_1 + C_2$ doit redonner $y(0) = ${y0}$, et $y'(0)$ doit valoir $${y1}$.`], [T(y0, y1), 'Ce sont les valeurs $y(0)$ et $y\'(0)$ recopiées : elles donnent deux équations d\'inconnues $C_1$ et $C_2$, à résoudre.'], [T(C1 + 1, C2 - 1), `La condition sur $y(0)$ est vérifiée. Et celle sur $y'(0)$ ? Calculer $${this.poly([[r1, 'C_1'], [r2, 'C_2']])}$.`]].filter(([x]) => x !== T(C1, C2)),
`Les racines caractéristiques sont $${r1}$ et $${r2}$.`,
`Écris $y(0) = C_1 + C_2$ et $y'(0) = ${this.poly([[r1, 'C_1'], [r2, 'C_2']])}$, puis résous le système.`,
r1 === 0
? `Le système s'écrit $C_1 + C_2 = ${y0}$, $${this.coefStr(r2, 'C_2')} = ${y1}$. ${r2 === 1 ? 'La seconde équation donne directement $C_2$' : `La seconde équation donne $C_2 = ${C2}$`}, puis la première donne $C_1 = ${C2 === 0 ? `${y0}` : `${y0} - ${this.paren(C2)} = ${C1}`}$.`
: `Le système $C_1 + C_2 = ${y0}$, $${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${y1}$ donne (en retranchant $${this.paren(r1)}$ fois la première équation à la seconde) $${this.coefStr(r2 - r1, 'C_2')} = ${y1 - r1 * y0}$${r2 - r1 === 1 ? '' : `, soit $C_2 = ${C2}$`}, puis $C_1 = ${C1}$.`
);
},
_L2EDO_expNil() {
let a, b, c;
do { a = this.randNonZero(-4, 4); b = this.randInt(-4, 4); c = this.randNonZero(-4, 4); } while (false);
const N = [[0, a, b], [0, 0, c], [0, 0, 0]];
const ans = this.frac(2 * b + a * c, 2);
return this.makeMcq('L2-EDO', 3, 'Exponentielle d\'une matrice nilpotente',
'Calculer $e^N = I + N + \\frac{N^2}{2}$ quand $N^3 = 0$',
`Soit $N = ${this._L2_pm(N)}$. Calculer le coefficient $(e^N)_{13}$ (ligne $1$, colonne $3$) de l'exponentielle de $N$.`,
`$(e^N)_{13} = ${ans}$`,
[[String(b), 'C\'est le coefficient de $N$ : le terme $\\frac{1}{2}N^2$ de la série a aussi un coefficient à cette place.'], [this.frac(b + a * c, 1), 'Le facteur $\\frac{1}{2!}$ devant $N^2$ est oublié.'], [this.frac(2 * b - a * c, 2), 'Le terme en $N^2$ est retranché, alors que tous les coefficients de la série exponentielle sont positifs.'], [this.frac(6 * b + a * c, 6), 'Le terme en $N^2$ est divisé par $3!$ au lieu de $2!$.']].map(([x, m]) => [`$(e^N)_{13} = ${x}$`, m]),
'$N$ est strictement triangulaire, donc nilpotente : la série $\\sum \\frac{N^k}{k!}$ est une somme finie.',
'$N^3 = 0$, donc $e^N = I_3 + N + \\frac{1}{2}N^2$ ; calcule $N^2$.',
`$N^2$ n'a qu'un coefficient non nul, $(N^2)_{13} = ${this.paren(a)} \\times ${this.paren(c)} = ${a * c}$. Donc $(e^N)_{13} = ${b} + \\frac{${a * c}}{2} = ${ans}$.`.replace(`\\frac{${a * c}}{2}`, this.frac(a * c, 2)).replace('+ -', '- ')
);
},
_L2EDO_detExp() {
let M;
do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-4, 4))); } while (M[0][0] + M[1][1] + M[2][2] === 0);
const tr = M[0][0] + M[1][1] + M[2][2];
const t = this.randInt(1, 3);
return this.makeMcq('L2-EDO', 3, 'Déterminant d\'une exponentielle de matrice',
'Utiliser $\\det(e^{tA}) = e^{t \\, \\mathrm{Tr}(A)}$',
`Soit $A = ${this._L2_pm(M)}$. On a $\\det\\left(e^{${t === 1 ? '' : t}A}\\right) = e^{k}$ pour un entier $k$. Donner $k$.`,
`$k = ${t * tr}$`,
[t * this._L2_det3(M), tr, t * tr + 1, -t * tr].filter((x) => x !== t * tr).map((x) => `$k = ${x}$`),
'Trigonalise $A$ dans $\\mathbb{C}$ : $e^{tA}$ est semblable à une matrice triangulaire de diagonale $e^{t\\lambda_i}$.',
'Le déterminant de $e^{tA}$ est donc $\\prod_i e^{t\\lambda_i} = e^{t \\sum_i \\lambda_i}$.',
`$\\det\\left(e^{${t === 1 ? '' : t}A}\\right) = e^{${t === 1 ? '' : `${t} `}\\mathrm{Tr}(A)}$ et $\\mathrm{Tr}(A) = ${tr}$, donc $k = ${t * tr}$.`
);
},
_L2EDO_sysCI() {
let l1, l2, P, A;
do {
l1 = this.randInt(-3, 3); l2 = this.randInt(-3, 3);
P = this._L2_unimod(2);
A = this._L2_conj(P, [[l1, 0], [0, l2]]);
} while (l1 >= l2 || A.flat().some((x) => Math.abs(x) > 20));
const v1 = [P[0][0], P[1][0]], v2 = [P[0][1], P[1][1]];
let c1, c2;
do { c1 = this.randInt(-3, 3); c2 = this.randInt(-3, 3); } while (c1 === 0 && c2 === 0);
const X0 = [c1 * v1[0] + c2 * v2[0], c1 * v1[1] + c2 * v2[1]];
const T = (u, v) => `$(c_1 ; c_2) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-EDO', 4, 'Système différentiel avec condition initiale',
'Résoudre $X\' = AX$, $X(0) = X_0$ dans une base propre',
`Soit $A = ${this._L2_pm(A)}$, de vecteurs propres $v_1 = ${this._L2_col(v1)}$ (valeur propre $${l1}$) et $v_2 = ${this._L2_col(v2)}$ (valeur propre $${l2}$). La solution de $X' = AX$ avec $X(0) = ${this._L2_col(X0)}$ s'écrit $X(t) = c_1 ${this._L2_exp(l1)} v_1 + c_2 ${this._L2_exp(l2)} v_2$. Donner $(c_1 ; c_2)$.`,
T(c1, c2), [T(c2, c1), T(-c1, -c2), T(X0[0], X0[1]), T(c1, -c2)].filter((x) => x !== T(c1, c2)),
'En $t = 0$ : $X(0) = c_1 v_1 + c_2 v_2$.',
'Décompose $X(0)$ dans la base $(v_1, v_2)$ en résolvant un système $2 \\times 2$.',
`$c_1 ${this._L2_col(v1)} + c_2 ${this._L2_col(v2)} = ${this._L2_col(X0)}$ donne $c_1 = ${c1}$ et $c_2 = ${c2}$.`,
`(${c1};${c2})`, 'Saisir (c1;c2).'
);
},
_L2EDO_reson() {
let r1, r2;
do { r1 = this.randInt(-3, 3); r2 = this.randInt(-3, 3); } while (r1 === r2);
const c = this.randNonZero(-4, 4);
const lhs = this.poly([[1, "y''"], [-(r1 + r2), "y'"], [r1 * r2, 'y']]);
const ans = this.frac(c, r1 - r2);
const ek = r1 === 0 ? '' : `e^{${this.coefStr(r1, 't')}}`;
return this.makeMcq('L2-EDO', 4, 'Second membre résonant (racine simple)',
'Chercher $y_p = Ate^{rt}$ quand $r$ est racine simple',
`L'équation $${lhs} = ${r1 === 0 ? c : this.coefStr(c, ek)}$ admet une solution particulière $y_p(t) = At${ek}$. Calculer $A$.`,
`$A = ${ans}$`,
[this.frac(c, r2 - r1), this.frac(c, r1 * r1 - (r1 + r2) * r1 + r1 * r2 || 1), String(c), this.frac(c, 2 * r1 - r2 + 1 === 0 ? 3 : 2 * r1 - r2 + 1)].map((x) => `$A = ${x}$`),
`$${r1}$ est racine simple de l'équation caractéristique : $Ae^{${this.coefStr(r1, 't')}}$ ne peut pas convenir.`.replace('e^{0}', '').replace('$Ae^{}$', '$A$'),
`Avec $y_p = At${ek}$, le calcul donne $A \\, \\chi'(${r1}) = ${c}$ où $\\chi(r) = ${this.polyX([1, -(r1 + r2), r1 * r2], 'r')}$.`,
`$\\chi'(r) = ${this.poly([[2, 'r'], [-(r1 + r2), '']])}$ et $\\chi'(${r1}) = ${r1 - r2}$, donc $A = ${ans}$.`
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
const inp = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = U.gcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const F = (n, d) => U.frac(n, d);
const sum = (list) => { let n = 0, d = 1; list.forEach(([a, b]) => { n = n * b + a * d; d *= b; const g = U.gcd(n, d); n /= g; d /= g; }); return d < 0 ? [-n, -d] : [n, d]; };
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
'agreg-16'(t, id) {
const fam = {
explosion() {
const p = R(2, 4), a = R(1, 5), m = R(1, 4), inv = Math.random() < 0.6;
const mp = Math.pow(m, p - 1);
const n = inv ? mp : 1, d = (p - 1) * a * (inv ? 1 : mp);
const x0 = inv ? F(1, m) : String(m);
const ax = a === 1 ? '' : a;
const c0 = inv ? String(mp) : F(1, mp);
return ask(id, t, 'Temps d\'explosion', 'Reconnaître une explosion en temps fini',
r`La solution maximale de $x' = ${ax}x^${p}$, $x(0) = ${x0}$ est définie sur un intervalle $]-\infty ; T[$. Que vaut $T$ ?`,
`$${F(n, d)}$`, [`$${F(n, a)}$`, `$${F(d, n)}$`, `$${F(n * (p - 1), a)}$`, `$${F(n, d * p)}$`],
r`La solution ne s'annule jamais, par unicité : on peut séparer les variables.`,
p === 2 ? r`Calculez la dérivée de $\dfrac{1}{x}$.` : r`Calculez la dérivée de $\dfrac{1}{x^{${p - 1}}}$.`,
r`Par unicité, $x > 0$ sur son intervalle de définition. La dérivée de $x^{-${p - 1}}$ est $-${p - 1 === 1 ? '' : p - 1}x'x^{-${p}} = -${(p - 1) * a}$, donc $x(t)^{-${p - 1}} = ${c0} - ${(p - 1) * a === 1 ? '' : (p - 1) * a}t$. Cette quantité doit rester strictement positive : $T = ${F(n, d)}$, et $x(t) \to +\infty$ en $T$.`, inp(n, d));
},
wronskien() {
const k = NZ(-4, 3), w = NZ(-5, 5), s = R(2, 3);
const tk = k === -1 ? 't' : `t^{${-k}}`;
const b = pick(['t^2', '(1 + t^2)', r`(2 + \cos t)`, r`(1 + \sin t)`]);
const n = k < 0 ? w * Math.pow(s, -k) : w, d = k < 0 ? 1 : Math.pow(s, k);
return ask(id, t, 'Wronskien d\'une équation singulière en 0', 'Utiliser le wronskien',
r`Soit $y_1$ et $y_2$ deux solutions sur $]0 ; +\infty[$ de $y'' ${k < 0 ? '-' : '+'} \dfrac{${Math.abs(k)}}{t}y' + ${b}y = 0$, et $W = y_1y_2' - y_1'y_2$. On suppose $W(1) = ${w}$. Calculez $W(${s})$.`,
`$${F(n, d)}$`, [[`$${F(w * d, Math.abs(k < 0 ? Math.pow(s, -k) : 1))}$`, r`C'est le résultat obtenu avec un signe contraire dans l'équation vérifiée par $W$. Remplacez $y_1''$ et $y_2''$ dans $W' = y_1y_2'' - y_1''y_2$.`],
[`$${w}$`, r`Le wronskien n'est constant que si l'équation n'a pas de terme en $y'$. Ce terme est-il absent ici ?`],
[`$${F(-n, d)}$`, r`Le wronskien de deux solutions indépendantes ne s'annule pas : il garde sur $]0 ; +\infty[$ le signe de $W(1)$.`],
[`$${w * k * s}$`, r`$W$ vérifie une équation $W' = a(t)W$ : on la résout avec l'exponentielle d'une primitive de $a$, et non en multipliant par le coefficient.`]],
r`Le coefficient de $y$ ne joue aucun rôle : dérivez $W$ et utilisez l'équation.`,
r`$W$ vérifie une équation linéaire du premier ordre : $W' = ${k < 0 ? '' : '-'}\dfrac{${Math.abs(k)}}{t}W$.`,
r`$W' = y_1y_2'' - y_1''y_2 = ${k < 0 ? '' : '-'}\frac{${Math.abs(k)}}{t}W$, donc $W(t) = W(1)\,${tk} = ${U.coefStr(w, tk)}$. D'où $W(${s}) = ${F(n, d)}$.`, inp(n, d));
},
nature() {
const names = ['Un col', 'Un nœud stable', 'Un nœud instable', 'Un foyer stable', 'Un foyer instable', 'Un centre'];
const type = (a, b, c, d) => {
const tr = a + d, de = a * d - b * c, D = tr * tr - 4 * de;
if (de < 0) return 0;
if (D > 0) return tr < 0 ? 1 : 2;
if (D < 0) return tr < 0 ? 3 : tr > 0 ? 4 : 5;
return -1;
};
const goal = R(0, 5);
let a, b, c, d;
do { a = R(-4, 4); b = NZ(-5, 5); c = NZ(-5, 5); d = goal === 5 ? -a : R(-4, 4); } while (a * d - b * c === 0 || type(a, b, c, d) !== goal);
const tr = a + d, de = a * d - b * c, D = tr * tr - 4 * de;
const why = de < 0 ? r`Le déterminant est le produit des valeurs propres : elles sont réelles et de signes opposés.`
: D > 0 ? r`Le discriminant $\tau^2 - 4\delta = ${D}$ est strictement positif : les valeurs propres sont réelles, distinctes et de même signe, celui de la trace.`
: tr === 0 ? r`Les valeurs propres sont imaginaires pures : les solutions sont périodiques.`
: r`Le discriminant $\tau^2 - 4\delta = ${D}$ est strictement négatif : les valeurs propres sont conjuguées, de partie réelle $${F(tr, 2)}$.`;
const dit = (i) => {
if (i === 0) return r`Un col demande des valeurs propres réelles de signes opposés, donc $\det A < 0$. Calculez ce déterminant.`;
if (i === 5) return r`Un centre demande des valeurs propres imaginaires pures, donc une trace nulle et un déterminant strictement positif.`;
const noeud = i < 3;
if (goal === 0) return noeud ? r`Un nœud demande deux valeurs propres de même signe : que dit ici le signe de $\det A$ ?` : r`Un foyer demande des valeurs propres non réelles, donc $\det A > 0$. Calculez ce déterminant.`;
if (noeud !== (goal < 3)) return noeud ? r`Un nœud demande des valeurs propres réelles : quel est le signe de $(\operatorname{tr}A)^2 - 4\det A$ ?` : r`Un foyer demande des valeurs propres non réelles : quel est le signe de $(\operatorname{tr}A)^2 - 4\det A$ ?`;
if (goal === 5) return r`Les valeurs propres sont bien non réelles, mais un foyer demande une partie réelle non nulle. Calculez la trace.`;
return noeud ? r`Les valeurs propres sont bien réelles et de même signe, mais lequel ? La trace est leur somme.` : r`Les valeurs propres sont bien non réelles, mais la stabilité dépend du signe de leur partie réelle, qui est la moitié de la trace.`;
};
return ask(id, t, 'Nature de l\'origine', 'Lire un portrait de phase',
r`On considère le système $X' = AX$ avec $A = ${mat([[a, b], [c, d]])}$. Quelle est la nature de l'origine ?`,
names[goal], names.map((x, i) => [x, dit(i)]).filter((_, i) => i !== goal),
r`La trace et le déterminant de $A$ suffisent : inutile de calculer les solutions.`,
r`Regardez d'abord le signe de $\det A$, puis celui de $(\operatorname{tr}A)^2 - 4\det A$.`,
r`$\tau = \operatorname{tr}A = ${tr}$ et $\delta = \det A = ${de}$. ${why} L'origine est ${names[goal].replace('Un', 'un')}.`, null);
},
double() {
const l = NZ(-3, 3), a = NZ(-2, 2), b = NZ(-2, 2), T = R(2, 5);
const N = [[a * b, -a * a], [b * b, -a * b]];
let x0, y0;
do { x0 = R(-4, 4); y0 = R(-4, 4); } while (N[0][0] * x0 + N[0][1] * y0 === 0);
const nx = N[0][0] * x0 + N[0][1] * y0, v = x0 + T * nx;
const ex = (s) => (s === 1 ? 'e' : `e^{${s}}`);
const lI = `${l < 0 ? '+' : '-'} ${Math.abs(l) === 1 ? '' : Math.abs(l)}I_2`;
return ask(id, t, 'Système à valeur propre double', 'Résoudre un système différentiel linéaire',
r`Soit $A = ${mat([[l + N[0][0], N[0][1]], [N[1][0], l + N[1][1]]])}$ et $X = (x, y)$ la solution de $X' = AX$ telle que $X(0) = (${x0}, ${y0})$. Calculez $${ex(-l * T)}\,x(${T})$.`,
`$${v}$`, [[`$${x0}$`, r`C'est $x(0)$. Ce serait le résultat si $A$ était égale à $\lambda I_2$ : que devient le terme en $N = A - \lambda I_2$ ?`],
[`$${nx}$`, r`C'est la première composante de $NX(0)$, avec $N = A - \lambda I_2$. Reprenez l'expression complète de $e^{tN}X(0)$.`],
[`$${x0 + nx}$`, r`Dans $e^{tN} = I_2 + tN$, n'oubliez pas le facteur $t$ : on se place ici à l'instant $${T}$.`],
[`$${x0 - T * nx}$`, r`Reprenez les signes de $N = A - \lambda I_2$, puis ceux du produit $NX(0)$.`]],
r`Le polynôme caractéristique de $A$ a une racine double $\lambda$ : que vaut $(A - \lambda I_2)^2$ ?`,
r`$e^{tA} = e^{${l === 1 ? '' : l === -1 ? '-' : l}t}(I_2 + tN)$ avec $N = A ${lI}$.`,
r`$\operatorname{tr}A = ${2 * l}$ et $\det A = ${l * l}$ : $\chi_A = (X ${U.formatSign(-l)})^2$. Donc $N = A ${lI} = ${mat(N)}$ vérifie $N^2 = 0$, et $X(t) = e^{${l === 1 ? '' : l === -1 ? '-' : l}t}(X(0) + tNX(0))$. La première composante de $NX(0)$ est $${nx}$, d'où $${ex(-l * T)}\,x(${T}) = ${x0} + ${T} \times ${U.paren(nx)} = ${v}$.`, v);
},
bornees() {
const blocks = [];
const nb = R(3, 4);
for (let i = 0; i < nb; i++) {
const kind = pick(['z', 'r', 'n', 'p', 'z', 'n']);
if (kind === 'r') blocks.push({ tex: r`$R_{${R(1, 5)}}$`, size: 2, dim: 2, why: 'rotations, toutes bornées' });
else {
const k = R(1, 3), l = kind === 'z' ? 0 : kind === 'n' ? -R(1, 4) : R(1, 4);
blocks.push({ tex: `$J_{${k}}(${l})$`, size: k, dim: l < 0 ? k : l === 0 ? 1 : 0 });
}
}
const v = blocks.reduce((s, b) => s + b.dim, 0), n = blocks.reduce((s, b) => s + b.size, 0);
return ask(id, t, 'Solutions bornées en temps positif', 'Relier réduction et comportement asymptotique',
r`On note $J_k(\lambda)$ le bloc de Jordan de taille $k$ associé à $\lambda$ et $R_\omega = \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix}$. Une matrice réelle $A$ est diagonale par blocs, de blocs ${blocks.map((b) => b.tex).join(', ')}. Quelle est la dimension de l'espace des solutions réelles de $X' = AX$ bornées sur $[0 ; +\infty[$ ?`,
`$${v}$`, [`$${n}$`, `$${Math.max(0, v - 1)}$`, `$${v + 1}$`, `$${n - v}$`],
r`Le système se découpe selon les blocs : traitez-les un par un.`,
r`Pour $J_k(\lambda)$, les solutions font intervenir $e^{\lambda t}, te^{\lambda t}, \dots, t^{k-1}e^{\lambda t}$ : lesquelles restent bornées en $+\infty$ ?`,
r`Contribution de $J_k(\lambda)$ : $k$ si $\lambda < 0$ (l'exponentielle l'emporte), $1$ si $\lambda = 0$ (seul un vecteur propre donne une solution bornée), $0$ si $\lambda > 0$. Contribution de $R_\omega$ : $2$. Dans l'ordre des blocs, on obtient $${blocks.map((b) => b.dim).join(' + ')} = ${v}$.`, v);
},
limites() {
const L = R(1, 4), M = R(8, 90), mixed = Math.random() < 0.5;
let v = 0;
if (mixed) while ((2 * v + 1) * (2 * v + 1) <= 4 * L * L * M) v++;
else while ((v + 1) * (v + 1) <= L * L * M) v++;
const Lp = L === 1 ? r`\pi` : `${L}` + r`\pi`;
const om = mixed ? (L === 1 ? r`k + \frac{1}{2}` : r`\frac{2k + 1}{${2 * L}}`) : (L === 1 ? 'k' : r`\frac{k}{${L}}`);
return ask(id, t, 'Valeurs propres d\'un problème aux limites', 'Étudier un problème aux limites',
r`Pour combien de réels $\lambda \in ]0 ; ${M}]$ le problème $y'' + \lambda y = 0$, $y(0) = 0$, $${mixed ? `y'(${Lp})` : `y(${Lp})`} = 0$ a-t-il une solution non nulle sur $[0 ; ${Lp}]$ ?`,
`$${v}$`, [`$${v + 1}$`, `$${Math.max(0, v - 1)}$`, `$${2 * v + 1}$`, `$${Math.floor(Math.sqrt(M)) + 7}$`],
r`Posez $\lambda = \omega^2$ avec $\omega > 0$ et écrivez toutes les solutions nulles en $0$.`,
mixed ? r`Il reste à résoudre $\cos(\omega \times ${Lp}) = 0$.` : r`Il reste à résoudre $\sin(\omega \times ${Lp}) = 0$.`,
r`Avec $\lambda = \omega^2$, $\omega > 0$, la condition en $0$ donne $y = C\sin(\omega t)$. La seconde condition équivaut à $\omega = ${om}$, avec $k ${mixed ? r`\geq 0` : r`\geq 1`}$ entier. Il reste à imposer $\omega^2 \leq ${M}$ : on trouve $${v}$ valeurs de $k$${v > 0 ? `, de $${mixed ? 0 : 1}$ à $${mixed ? v - 1 : v}$` : ''}.`, v);
},
zeros() {
const m = R(2, 7), T = R(2, 12), v = m * T;
return ask(id, t, 'Nombre minimal de zéros', 'Étudier les zéros des solutions',
r`Soit $q$ une fonction continue sur $[0 ; ${T}\pi]$ telle que $q(t) > ${m * m}$ pour tout $t$, et $y$ une solution non nulle de $y'' + q(t)y = 0$. Quel est le plus grand entier $N$ tel que l'on puisse affirmer que $y$ s'annule au moins $N$ fois sur $]0 ; ${T}\pi[$ ?`,
`$${v}$`, [`$${v - 1}$`, `$${v + 1}$`, `$${T}$`, `$${m * m * T}$`],
r`Comparez avec une équation à coefficient constant dont vous connaissez les zéros des solutions.`,
r`$\sin(${m}t)$ vérifie $z'' + ${m * m}z = 0$ : en combien d'intervalles ses zéros découpent-ils $[0 ; ${T}\pi]$ ?`,
r`$z(t) = \sin(${m}t)$ est solution de $z'' + ${m * m}z = 0$ et s'annule en $\frac{k\pi}{${m}}$. Ces points découpent $[0 ; ${T}\pi]$ en $${T} \times ${m} = ${v}$ intervalles. Comme $q > ${m * m}$, le théorème de comparaison de Sturm donne un zéro de $y$ à l'intérieur de chacun. On ne peut pas affirmer mieux : prendre $q$ constante, à peine supérieure à $${m * m}$, et une phase convenable. Donc $N = ${v}$.`, v);
},
ordre2() {
const s = R(2, 3);
const [a, b] = U.pickDistinct(s === 2 ? [-2, -1, 1, 2, 3] : [-1, 1, 2], 2);
let al, be;
do { al = NZ(-4, 4); be = NZ(-4, 4); } while (al + be === 0);
const [n, d] = sum([a, b].map((e, i) => { const c = i ? be : al; return e < 0 ? [c, Math.pow(s, -e)] : [c * Math.pow(s, e), 1]; }));
const y1 = al * a + be * b;
const ex = (e) => `e^{${e === 1 ? '' : e === -1 ? '-' : e}t}`;
const enS = (c, e, c2, e2) => `$${F(...sum([[c, e], [c2, e2]].map(([k, m]) => (m < 0 ? [k, Math.pow(s, -m)] : [k * Math.pow(s, m), 1]))))}$`;
return ask(id, t, 'Équation d\'ordre deux et conditions initiales', 'Résoudre une équation linéaire',
r`Soit $y$ la solution de $${U.poly([[1, "y''"], [-(a + b), "y'"], [a * b, 'y']])} = 0$ telle que $y(0) = ${al + be}$ et $y'(0) = ${y1}$. Calculez $y(\ln ${s})$.`,
`$${F(n, d)}$`, [[enS(al, b, be, a), r`Vous avez échangé les deux constantes : à quelle racine caractéristique chacune est-elle associée ? Contrôlez avec $y'(0) = ${y1}$.`],
[enS(al * a, a, be * b, b), r`C'est la valeur de $y'(\ln ${s})$ : l'énoncé demande celle de $y$.`],
[enS(al, -a, be, -b), r`Vérifiez les signes des racines caractéristiques : leur somme est l'opposé du coefficient de $y'$.`],
[`$${al + be}$`, r`C'est $y(0)$, la valeur à l'instant $0$ et non en $\ln ${s}$.`]],
r`Cherchez les racines du polynôme caractéristique : elles sont entières.`,
r`$y(t) = \alpha\,${ex(a)} + \beta\,${ex(b)}$, avec $\alpha + \beta = ${al + be}$ et $${U.poly([[a, r`\alpha`], [b, r`\beta`]])} = ${y1}$.`,
r`Les racines caractéristiques sont $${a}$ et $${b}$. Les conditions initiales donnent $y(t) = ${U.poly([[al, ex(a)], [be, ex(b)]])}$. Comme $e^{\ln ${s}} = ${s}$, $y(\ln ${s}) = ${al} \times ${a === 1 ? s : `${s}^{${a}}`} ${be < 0 ? '-' : '+'} ${Math.abs(be)} \times ${b === 1 ? s : `${s}^{${b}}`} = ${F(n, d)}$.`, inp(n, d));
}
};
const byTier = {
1: ['explosion', 'wronskien', 'ordre2'],
2: ['double', 'ordre2', 'nature', 'wronskien'],
3: ['bornees', 'zeros', 'nature', 'double'],
4: ['bornees', 'limites', 'zeros']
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
'agreg-16': ['L2-EDO']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-16': ['Intervalle maximal d\'une solution']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-16"] = "a050aa";
