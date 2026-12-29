// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const pmc = (n) => (n < 0 ? '- ' : '+ ') + (Math.abs(n) === 1 ? '' : Math.abs(n));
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
const fois = (a, b) => sim(a[0] * b[0], a[1] * b[1]);
const moins = (a, b) => plus(a, [-b[0], b[1]]);
const val = (a) => a[0] / a[1];
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const fq = (a) => ff(a[0], a[1]);
const rq = (a) => qa(a[0], a[1]);
const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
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
const eq2 = (a, b, l = 1) => lin([l, a, b], ["y''", "y'", 'y']);
const expo = (m, v = 't') => (m === 0 ? '1' : `e^{${co(m)}${v}}`);
const edoRetrouver = () => {
const z = rnd(0, 2), m = rnd(-4, 4, [0]), n = rnd(-4, 4, [0, m]), w = rnd(1, 4);
const [sol, a, b, rac] = [
[`A${expo(m)} + B${expo(n)}`, -(m + n), m * n, r`les racines sont $${m}$ et $${n}$, donc le polynôme caractéristique est $(r ${pm(-m)})(r ${pm(-n)})$`],
[`(A + Bt)${expo(m)}`, -2 * m, m * m, r`la racine $${m}$ est double, donc le polynôme caractéristique est $(r ${pm(-m)})^2$`],
[r`${expo(m)}\big(A\cos(${co(w)}t) + B\sin(${co(w)}t)\big)`, -2 * m, m * m + w * w, r`les racines sont $${m} \pm ${co(w)}i$, donc le polynôme caractéristique est $(r ${pm(-m)})^2 + ${w * w}$`]
][z];
if (!a) return edoRetrouver();
return exo({
title: 'Retrouver l\'équation à partir de ses solutions', skill: 'Passer des solutions à l\'équation caractéristique',
statement: r`Les solutions réelles de l'équation $y'' + a\,y' + b\,y = 0$ sont les fonctions
$$y(t) = ${sol}, \quad A, B \in \mathbb{R}.$$

**Donner le couple $(a ; b)$.**`,
answer: rep([a, b]), placeholder: 'Ex. : (-5 ; 6)',
hint1: 'Quelles sont les racines, réelles ou complexes, de l\'équation caractéristique ?', hint2: r`L'équation caractéristique est $r^2 + ar + b = 0$ : la somme des racines vaut $-a$ et leur produit vaut $b$.`,
solution: r`D'après la forme des solutions, ${rac}.

En développant, on obtient $${lin([1, a, b], ['r^2', 'r', ''])}$. L'équation est donc $${eq2(a, b)} = 0$, et $(a ; b) = (${a} ; ${b})$.

**Contrôle.** La somme des racines vaut $${-a}$ et leur produit vaut $${b}$.`
});
};
const edoWronskien = () => {
const z = rnd(0, 2), m = rnd(-4, 5, [0]), n = rnd(-4, 5, [0, m]), p = rnd(1, 4), w = rnd(2, 5);
const [y1, y2, d1, d2, k, e] = [
[`${co(p)}${expo(m)}`, expo(n), `${co(p * m)}${expo(m)}`, `${co(n)}${expo(n)}`, p * (n - m), m + n],
[expo(m), `${co(p)}t${expo(m)}`, `${co(m)}${expo(m)}`, `${p === 1 ? `(1 ${pm(m)}t)`.replace(/([+-]) 1t/, '$1 t') : `(${p} ${pm(p * m)}t)`}${expo(m)}`, p, 2 * m],
[r`${expo(m)}\cos(${w}t)`, r`${expo(m)}\sin(${w}t)`, r`${expo(m)}\big(${co(m)}\cos(${w}t) - ${w}\sin(${w}t)\big)`, r`${expo(m)}\big(${co(m)}\sin(${w}t) + ${w}\cos(${w}t)\big)`, w, 2 * m]
][z];
if (!e) return edoWronskien();
return exo({
title: 'Calculer un wronskien', skill: 'Vérifier que deux solutions forment une base',
statement: r`Soient $y_1(t) = ${y1}$ et $y_2(t) = ${y2}$. Leur wronskien $W = y_1y_2' - y_1'y_2$ s'écrit $W(t) = k\,e^{mt}$.

**Donner le couple $(k ; m)$.**`,
answer: rep([k, e]), placeholder: 'Ex. : (3 ; -1)',
hint1: r`Calcule $y_1'$ et $y_2'$, puis les deux produits.`, hint2: r`On trouve $y_1'(t) = ${d1}$ et $y_2'(t) = ${d2}$. Mets l'exponentielle en facteur.`,
solution: r`On dérive : $y_1'(t) = ${d1}$ et $y_2'(t) = ${d2}$.

Dans $y_1y_2' - y_1'y_2$, ${z === 0 ? r`les deux produits contiennent $e^{${co(m)}t} \times e^{${co(n)}t} = ${expo(e)}$, et il reste $${p * n} - ${par(p * m)} = ${k}$` : z === 1 ? r`les deux produits contiennent $${expo(e)}$ et les termes en $t$ se compensent : il reste $${p}$` : r`les deux produits contiennent $${expo(e)}$ ; il reste $${w}\big(\cos^2(${w}t) + \sin^2(${w}t)\big) = ${w}$`}.

Donc $W(t) = ${co(k)}${expo(e)}$. Il ne s'annule jamais : $y_1$ et $y_2$ sont indépendantes.`
});
};
const edoPassage = () => {
const l = rnd(1, 4), a = rnd(-6, 7, [0]), b = rnd(-6, 7, [0]), u = sim(-b, l), v = sim(-a, l);
return exo({
title: 'Écrire une équation d\'ordre 2 comme un système', skill: 'Passer d\'une équation d\'ordre 2 à un système d\'ordre 1',
statement: r`On pose $X(t) = \begin{pmatrix} y(t) \\ y'(t) \end{pmatrix}$. L'équation $${eq2(a, b, l)} = 0$ équivaut au système $X' = MX$, où $M = \begin{pmatrix} 0 & 1 \\ p & q \end{pmatrix}$.

**Donner la deuxième ligne $(p ; q)$.**`,
answer: rep([rq(u), rq(v)]), placeholder: 'Ex. : (-3/2 ; 1)',
hint1: r`La deuxième coordonnée de $X'$ est $y''$. Exprime-la avec $y$ et $y'$.`, hint2: r`$M$ multiplie d'abord $y$, puis $y'$ : attention à l'ordre des coefficients.`,
solution: r`On isole $y''$ : ${l === 1 ? '' : r`$${l}y'' = ${lin([-b, -a], ['y', "y'"])}$, donc `}$y'' = ${cf(u)}y ${v[0] < 0 ? '-' : '+'} ${cf([Math.abs(v[0]), v[1]])}y'$.

Les coordonnées de $X'$ sont $y'$ et $y''$ :
$$X' = \begin{pmatrix} 0 & 1 \\ ${fq(u)} & ${fq(v)} \end{pmatrix} X.$$

Donc $(p ; q) = (${fq(u)} ; ${fq(v)})$. Le polynôme caractéristique de $M$ redonne l'équation caractéristique, à un facteur près.`
});
};
const edoPente = () => {
const t = rnd(-2, 3), y = rnd(-3, 4), a = rnd(1, 4), b = rnd(-4, 5, [0]), z = rnd(0, 3);
const [g, v, det2] = [
[`${lin([a, b], ['t', 'y'])}`, a * t + b * y, `${a} \\times ${par(t)} ${pm(b)} \\times ${par(y)}`], [`y^2 ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t`, y * y + b * t, `${par(y)}^2 ${pm(b)} \\times ${par(t)}`],
[`${co(a)}ty ${pm(b)}`, a * t * y + b, `${a} \\times ${par(t)} \\times ${par(y)} ${pm(b)}`], [`t^2 ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}y^2`, t * t + b * y * y, `${par(t)}^2 ${pm(b)} \\times ${par(y)}^2`]
][z];
return exo({
title: 'Pente d\'une solution en un point', skill: 'Lire une équation différentielle comme une condition sur la tangente',
statement: r`Soit $y$ une solution de l'équation $y' = ${g}$, dont la courbe passe par le point $(${t} ; ${y})$.

**Quelle est la pente de la tangente à cette courbe en ce point ?**`,
answer: String(v), placeholder: 'Un entier',
hint1: 'Il n\'y a rien à résoudre : que représente $y\'(t)$ pour la courbe ?', hint2: r`La courbe passe par ce point, donc $y(${t}) = ${y}$. Remplace $t$ et $y$ dans l'équation.`,
solution: r`La pente cherchée est $y'(${t})$. Comme $y(${t}) = ${y}$, l'équation donne
$$y'(${t}) = ${det2} = ${v}.$$

L'équation différentielle donne ainsi la direction de la courbe en chaque point, sans qu'on connaisse la solution.`
});
};
const edoLire = () => {
const s = pick([1, -1]), R = [rnd(-3, -1), rnd(0, 2)]; R.push(R[1] + rnd(2, 3));
const g = (y) => s * 0.22 * (y - R[0]) * (y - R[1]) * (y - R[2]);
const sg = [-s, s, -s, s], zones = [[-4, R[0], 0], [R[0], R[1], 1], [R[1], R[2], 2], [R[2], 6, 3]].filter(([a, b, i]) => !(i === 0 && sg[0] < 0) && !(i === 3 && sg[3] > 0) && b - a > 0.6);
const [a, b, i] = pick(zones), y0 = sim(2 * a + 2 * b > 0 ? Math.floor(a + b) : Math.ceil(a + b), 2), ok = val(y0) > a && val(y0) < b; if (!ok) return edoLire();
const lim = sg[i] > 0 ? R[i] : R[i - 1], P = plan(-4, 6, -4, 4, 38, 24), pts = []; let seg = [];
for (let y = -4; y <= 6.001; y += 0.05) { const v = g(y); if (Math.abs(v) <= 4) seg.push([P.X(y), P.Y(v)]); else if (seg.length) { pts.push(seg); seg = []; } } if (seg.length) pts.push(seg);
const nom = ['négative', '', 'positive'], bornes = [`-inf à ${R[0]}`, `${R[0]} à ${R[1]}`, `${R[1]} à ${R[2]}`, `${R[2]} à +inf`];
const fig = svg(P.w, P.h, `Courbe de la fonction g, avec y en abscisse. Elle coupe l'axe des abscisses en ${R.join(', ')}. ${bornes.map((t, j) => `De ${t}, elle est ${nom[sg[j] + 1]}`).join('. ')}.`,
P.body + pts.map((p) => trace(p)).join('') + R.map((x) => dot(P.X(x), P.Y(0), RED)).join('') + T(P.X(6) - 4, P.Y(0) - 7, 'y', { s: 13 }));
return exo({
title: 'Prévoir la limite d\'une solution sur une figure', skill: 'Étudier une équation autonome sans la résoudre',
statement: r`Voici la courbe d'une fonction $g$ de classe $\mathcal{C}^1$ ($y$ est en abscisse). Soit $y$ la solution de $y'(t) = g\big(y(t)\big)$ telle que $y(0) = ${fq(y0)}$.${fig}**Quelle est la limite de $y(t)$ quand $t \to +\infty$ ?**`,
answer: String(lim), placeholder: 'Un entier',
hint1: r`Quel est le signe de $g(y)$ quand $y = ${fq(y0)}$ ? La solution commence-t-elle par monter ou par descendre ?`, hint2: r`Les zéros de $g$ sont des solutions constantes, et deux courbes de solutions ne se croisent pas : la solution ne franchit aucun zéro de $g$.`,
solution: r`**Équilibres.** $g$ s'annule en $${R[0]}$, $${R[1]}$ et $${R[2]}$ : ce sont les solutions constantes.

**Sens de variation.** En $y = ${fq(y0)}$, la courbe de $g$ est ${sg[i] > 0 ? 'au-dessus' : 'en dessous'} de l'axe : $y' ${sg[i] > 0 ? '>' : '<'} 0$, la solution est ${sg[i] > 0 ? 'croissante' : 'décroissante'}.

**Limite.** Par unicité, la solution ne peut pas traverser une solution constante. Elle est monotone et bornée par $${lim}$ : elle a une limite finie, qui est forcément un zéro de $g$. C'est $${lim}$.`
});
};
const edoSinus = () => {
const a = rnd(1, 5), w = rnd(1, 4), k = rnd(1, 10), s = rnd(0, 1), D = a * a + w * w, A = sim(s ? -k * w : k * a, D), B = sim(s ? k * a : k * w, D), W = `${co(w)}t`;
return exo({
title: 'Second membre sinusoïdal', skill: 'Chercher une solution particulière de la forme $A\\cos(\\omega t) + B\\sin(\\omega t)$',
statement: r`L'équation $y' + ${co(a)}y = ${co(k)}${s ? r`\sin` : r`\cos`}(${W})$ a une solution de la forme $y(t) = A\cos(${W}) + B\sin(${W})$.

**Donner le couple $(A ; B)$.**`,
answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (2/5 ; 1/5)',
hint1: r`Dérive la forme proposée, remplace dans l'équation et regroupe les cosinus d'un côté, les sinus de l'autre.`, hint2: r`Le coefficient de $\cos(${W})$ donne $${co(w)}B + ${co(a)}A = ${s ? 0 : k}$ ; celui de $\sin(${W})$ donne $-${co(w)}A + ${co(a)}B = ${s ? k : 0}$.`,
solution: r`$y'(t) = -${co(w)}A\sin(${W}) + ${co(w)}B\cos(${W})$. On remplace et on identifie les coefficients, ce qui est permis car $\cos(${W})$ et $\sin(${W})$ sont indépendantes :

• cosinus : $${co(a)}A + ${co(w)}B = ${s ? 0 : k}$ ;

• sinus : $-${co(w)}A + ${co(a)}B = ${s ? k : 0}$.

On trouve $A = ${fq(A)}$ et $B = ${fq(B)}$.

Les autres solutions s'obtiennent en ajoutant $Ce^{-${co(a)}t}$, qui tend vers $0$ : toutes les solutions finissent par ressembler à celle-ci.`
});
};
const edoVariable = () => {
const a = rnd(1, 3), m = rnd(0, 3), j = rnd(1, 4), k = j * (m + a), c = rnd(-4, 6, [j]), T = 2, C = c - j, v = sim(j * T ** (m + a) + C, T ** a), S = k === 1 ? (m ? pui('t', m) : '1') : `${k}${pui('t', m)}`;
return exo({
title: 'Équation à coefficient variable', skill: 'Résoudre une équation linéaire d\'ordre 1 après l\'avoir mise sous forme résolue',
statement: r`Soit $y$ la solution sur $]0 ; +\infty[$ de $t\,y' + ${co(a)}y = ${S}$ telle que $y(1) = ${c}$.

**Calculer $y(2)$.**`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Divise par $t > 0$, puis résous l'équation homogène $y' + \frac{${a}}{t}\,y = 0$.`, hint2: r`Les solutions homogènes sont $\frac{C}{${pui('t', a)}}$. Cherche une solution particulière de la forme $${m ? `\\mu ${pui('t', m)}` : r`\mu`}$.`,
solution: r`**Homogène.** Une primitive de $\frac{${a}}{t}$ est $${co(a)}\ln(t)$, donc les solutions homogènes sont $Ce^{-${co(a)}\ln(t)} = \frac{C}{${pui('t', a)}}$.

**Particulière.** Avec $y = ${m ? `\\mu ${pui('t', m)}` : r`\mu`}$, on obtient $${m ? `(${m} + ${a})` : `${co(a)}`}\mu = ${k}$, donc $\mu = ${j}$.

**Condition.** $y(t) = ${m ? `${co(j)}${pui('t', m)}` : j} + \frac{C}{${pui('t', a)}}$ et $y(1) = ${j} + C = ${c}$, donc $C = ${C}$.

$$y(2) = ${m ? `${j === 1 ? '' : `${j} \\times `}${pui(2, m)}` : j} ${pm(C)} \times \frac{1}{${pui(2, a)}} = ${fq(v)}.$$`
});
};
const edoAbel = () => {
const a = rnd(-3, 4, [0]), b = rnd(1, 6), w = rnd(1, 9), T = pick([2, 3]), W = a > 0 ? sim(w, T ** a) : sim(w * T ** -a);
return exo({
title: 'Faire évoluer un wronskien sans connaître les solutions', skill: 'Utiliser l\'équation vérifiée par le wronskien',
statement: r`Soient $y_1$ et $y_2$ deux solutions sur $]0 ; +\infty[$ de l'équation
$$t\,y'' ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}y' + ${co(b)}t\,y = 0.$$
Leur wronskien $W = y_1y_2' - y_1'y_2$ vaut $${w}$ en $t = 1$.

**Calculer $W(${T})$.**`,
answer: rq(W), placeholder: 'Entier ou fraction',
hint1: r`Dérive $W$ : les termes $y_1'y_2'$ se simplifient. Remplace ensuite $y_1''$ et $y_2''$ grâce à l'équation.`, hint2: r`Si $y'' + p(t)\,y' + q(t)\,y = 0$, alors $W' = -p(t)\,W$. Ici, $p(t) = \frac{${a}}{t}$.`,
solution: r`**Forme résolue.** On divise par $t$ : $y'' ${a < 0 ? '-' : '+'} \frac{${Math.abs(a)}}{t}\,y' + ${co(b)}y = 0$.

**Équation du wronskien.** $W' = y_1y_2'' - y_1''y_2 = ${a > 0 ? '-' : ''}\frac{${Math.abs(a)}}{t}\,W$ (les termes en $y$ se compensent).

**Résolution.** $W(t) = W(1)\,${a === -1 ? 't' : `t^{${-a}}`} = ${co(w)}${a === -1 ? 't' : `t^{${-a}}`}$, donc $W(${T}) = ${fq(W)}$.

On n'a jamais calculé $y_1$ ni $y_2$. Le coefficient $${b}$ ne joue aucun rôle.`
});
};
const edoConstante = () => {
let A, X; do { A = [[rnd(-4, 4), rnd(-3, 3, [0])], [rnd(-3, 3, [0]), rnd(-4, 4)]]; X = [rnd(-4, 5), rnd(-4, 5)]; } while (A[0][0] * A[1][1] - A[0][1] * A[1][0] === 0 || (!X[0] && !X[1]));
const B = A.map((l) => -(l[0] * X[0] + l[1] * X[1])), D = A[0][0] * A[1][1] - A[0][1] * A[1][0];
return exo({
title: 'Solution constante d\'un système avec second membre', skill: 'Trouver l\'équilibre d\'un système affine',
statement: r`Le système $X' = ${mat(A)} X + ${col(B)}$ a une seule solution constante $X_0 = \begin{pmatrix} x \\ y \end{pmatrix}$.

**Donner $(x ; y)$.**`,
answer: rep(X), placeholder: 'Ex. : (2 ; -1)',
hint1: r`Que vaut $X'$ si $X$ est constante ?`, hint2: r`Résous le système linéaire $AX_0 = -B$, sans oublier le signe.`,
solution: r`Si $X_0$ est constante, $X_0' = 0$, donc $AX_0 = -B$ :
$$\begin{cases} ${lin(A[0], ['x', 'y'])} = ${-B[0] + 0} \\ ${lin(A[1], ['x', 'y'])} = ${-B[1] + 0} \end{cases}$$

Le déterminant vaut $${D} \neq 0$ : il y a une seule solution, $(x ; y) = (${X[0]} ; ${X[1]})$.

**Pourquoi est-ce utile ?** Toutes les solutions s'écrivent $X(t) = X_0 + e^{tA}K$ : c'est une solution particulière plus la solution générale du système homogène.`
});
};
const edoResonance = () => {
const m = rnd(-3, 3, [0]), a = rnd(-4, 5, [0]), b = rnd(-6, 6, [0]), A = sim(b, 2), B = sim(a, 6);
return exo({
title: 'Résonance avec une racine double', skill: 'Choisir la bonne forme de solution particulière',
statement: r`L'équation $${eq2(-2 * m, m * m)} = (${lin([a, b], ['t', ''])})\,${expo(m)}$ a une solution particulière de la forme $y(t) = (At^2 + Bt^3)\,${expo(m)}$.

**Donner le couple $(A ; B)$.**`,
answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (3/2 ; -1/6)',
hint1: r`Pose $y(t) = z(t)\,${expo(m)}$ et remplace dans l'équation : presque tout se simplifie.`, hint2: r`Il reste $z'' = ${lin([a, b], ['t', ''])}$. Intègre deux fois.`,
solution: r`L'équation caractéristique est $(r ${pm(-m)})^2 = 0$ : $${m}$ est racine **double**, et c'est l'exposant du second membre. On cherche donc un polynôme avec deux degrés de plus.

Avec $y = z\,${expo(m)}$, on a $${eq2(-2 * m, m * m)} = z''\,${expo(m)}$. L'équation devient $z'' = ${lin([a, b], ['t', ''])}$.

En intégrant deux fois, $z = ${cf(A)}t^2 ${B[0] < 0 ? '-' : '+'} ${cf([Math.abs(B[0]), B[1]])}t^3$, à une fonction affine près, qui correspond aux solutions homogènes.

Donc $A = ${fq(A)}$ et $B = ${fq(B)}$.`
});
};
const edoRaccord = () => {
const c = rnd(1, 4), d = rnd(-5, 9, [0]), a = rnd(-3, 3), n = sim(d, c), v = val(n), dim = v < 1 ? 0 : v === 1 ? 1 : 2, u = a ? `(t ${pm(-a)})` : 't', U = a ? `|t ${pm(-a)}|` : '|t|', Un = v === 1 ? U : `${U}^{${fq(n)}}`;
return exo({
title: 'Dimension de l\'espace des solutions sur tout ℝ', skill: 'Raccorder des solutions en un point singulier',
statement: r`On cherche les fonctions $y$ dérivables sur $\mathbb{R}$ telles que, pour tout $t \in \mathbb{R}$,
$$${co(c)}${u}\,y'(t) = ${co(d)}y(t).$$

**Quelle est la dimension de l'espace vectoriel de ces solutions ?**

*Écrire 0, 1 ou 2.*`,
answer: String(dim), placeholder: '0, 1 ou 2',
hint1: r`Résous séparément à gauche et à droite de $t = ${a}$, là où le coefficient de $y'$ s'annule.`, hint2: r`De chaque côté, $y(t) = C\,${Un}$, avec une constante différente à gauche et à droite. Quand ce raccord est-il dérivable en $${a}$ ?`,
solution: r`**De chaque côté.** Sur $]${a} ; +\infty[$ et sur $]-\infty ; ${a}[$, l'équation s'écrit $y' = ${v < 0 ? '-' : ''}\frac{${Math.abs(d)}}{${co(c)}${u}}\,y$. Donc $y(t) = C_1\,${Un}$ à droite et $y(t) = C_2\,${Un}$ à gauche.

**Raccord en $${a}$.** L'équation impose $y(${a}) = 0$.

${v < 0 ? r`L'exposant est strictement négatif : ces fonctions ne sont bornées près de $${a}$ que si $C_1 = C_2 = 0$. Seule la fonction nulle convient.` : v < 1 ? r`L'exposant est strictement compris entre $0$ et $1$ : le taux d'accroissement en $${a}$ n'a de limite finie que si $C_1 = C_2 = 0$. Seule la fonction nulle convient.` : v === 1 ? r`L'exposant est $1$ : la dérivée à droite vaut $C_1$ et la dérivée à gauche vaut $-C_2$. Il faut $C_2 = -C_1$, et les solutions sont $y(t) = C${u}$.` : r`L'exposant est strictement supérieur à $1$ : quelles que soient les constantes, la dérivée en $${a}$ existe et vaut $0$. Les deux constantes sont libres.`}

La dimension est donc $${dim}$. Le théorème « dimension $1$ » ne s'applique pas : il suppose que le coefficient de $y'$ ne s'annule pas.`
});
};
const edoStables = () => {
const gen = (ok) => { let A, t, d; do { A = [[rnd(-4, 3), rnd(-3, 3)], [rnd(-3, 3), rnd(-4, 3)]]; t = A[0][0] + A[1][1]; d = A[0][0] * A[1][1] - A[0][1] * A[1][0]; } while ((t < 0 && d > 0) !== ok || (!ok && !d && !t)); return [A, t, d]; };
const pro = (ok) => { const [A, t, d] = gen(ok), D = t * t - 4 * d; return propo(r`$X' = ${mat(A)} X$`, ok, r`Trace $${t}$, déterminant $${d}$. ${ok ? `Les valeurs propres ${D < 0 ? r`sont complexes conjuguées, de partie réelle $${ff(t, 2)} < 0$` : 'sont réelles, de produit positif et de somme négative : elles sont strictement négatives'}.` : d < 0 ? 'Les valeurs propres sont réelles et de signes contraires : l\'une est strictement positive.' : d === 0 ? '$0$ est valeur propre : il existe des solutions constantes non nulles.' : t === 0 ? 'Les valeurs propres sont imaginaires pures : les solutions tournent sans s\'approcher de l\'origine.' : 'La somme des valeurs propres est strictement positive : l\'une au moins a une partie réelle strictement positive.'}`); };
const j = rnd(1, 3), l = []; while (l.length < 4) { const p = pro(l.length < j); if (!l.some((x) => x.t === p.t)) l.push(p); }
return G._multiQuestion({
titre: 'Systèmes dont toutes les solutions tendent vers zéro', competence: 'Relier la stabilité aux valeurs propres',
sujet: r`Pour quels systèmes **toutes** les solutions tendent-elles vers $0$ quand $t \to +\infty$ ?`, propositions: l,
indice: 'Cherche le signe des parties réelles des valeurs propres : leur somme est la trace, leur produit est le déterminant.',
indice2: r`Pour une matrice $2 \times 2$ réelle, les deux valeurs propres ont une partie réelle strictement négative si et seulement si la trace est strictement négative et le déterminant strictement positif.`
});
};
const edoRefroid = () => {
const [p, q] = pick([[1, 2], [2, 3], [1, 3], [3, 4], [1, 4]]), n = rnd(2, 3), D = q ** n * pick(q === 4 ? [1, 2] : q === 3 ? [2, 3, 4] : [5, 10, 6]), a = 5 * rnd(1, 5), tau = pick([4, 5, 10, 15]), T1 = a + D * p / q, Tn = a + D * (p / q) ** n, ph = ['', '', 'le double', 'le triple'][n];
return exo({
title: 'Loi de refroidissement', skill: 'Utiliser la forme des solutions sans calculer la constante de temps',
statement: r`La température $\theta$ d'un liquide, en degrés Celsius, vérifie $\theta'(t) = -k\big(\theta(t) - ${a}\big)$, où $k > 0$ est inconnu et $t$ est en minutes. On mesure $\theta(0) = ${a + D}$ et $\theta(${tau}) = ${T1}$.

**Calculer $\theta(${n * tau})$.**`,
answer: String(Tn), placeholder: 'En degrés, sans unité',
hint1: r`Pose $u(t) = \theta(t) - ${a}$, l'écart à la température ambiante. Quelle équation vérifie $u$ ?`, hint2: r`$u(t) = u(0)\,e^{-kt}$. Compare $u(${tau})$ et $u(0)$ : il n'est pas nécessaire de calculer $k$.`,
solution: r`**Écart à l'équilibre.** $u(t) = \theta(t) - ${a}$ vérifie $u' = -ku$, donc $u(t) = u(0)\,e^{-kt}$.

**Mesures.** $u(0) = ${D}$ et $u(${tau}) = ${T1 - a}$, donc $e^{-${tau}k} = \frac{${T1 - a}}{${D}} = ${ff(p, q)}$.

**Au bout du ${ph.replace('le ', '')} de ce temps.** $e^{-${n * tau}k} = \left(${ff(p, q)}\right)^${n} = ${ff(p ** n, q ** n)}$, donc $u(${n * tau}) = ${D} \times ${ff(p ** n, q ** n)} = ${Tn - a}$.

Ainsi $\theta(${n * tau}) = ${a} + ${Tn - a} = ${Tn}$. C'est l'**écart** qui est multiplié par $${ff(p, q)}$ toutes les $${tau}$ minutes, pas la température.`
});
};
const edoErreur = () => erreur('équation différentielle', 'Contrôler une résolution étape par étape', [
() => { const a = rnd(2, 6), k = rnd(2, 6), c = rnd(1, 5); return { i: r`Un étudiant résout $y' + ${a}y = ${k}e^{-${a}t}$ avec $y(0) = ${c}$.`, k: 3, l: [
r`L'équation homogène a pour solutions $t \mapsto Ce^{-${a}t}$, avec $C$ constante.`, r`On fait varier la constante : on cherche $y(t) = C(t)e^{-${a}t}$, avec $C$ dérivable.`, r`En remplaçant dans l'équation, il reste $C(t)e^{-${a}t} = ${k}e^{-${a}t}$, donc $C(t) = ${k}$.`, r`On obtient $y(t) = ${k}e^{-${a}t}$.`],
p: r`Quand on remplace, les termes en $C(t)$ se détruisent et il reste $C'(t)$ : c'est la **dérivée** $C'(t)$ qui vaut $${k}$.`, c: r`$C'(t)e^{-${a}t} = ${k}e^{-${a}t}$ donne $C(t) = ${k}t + K$, et $y(0) = K = ${c}$. Donc $y(t) = (${k}t + ${c})e^{-${a}t}$.` }; },
() => { const w = rnd(2, 9); return { i: r`Un étudiant cherche les solutions de $y'' + ${w * w}y = 0$ telles que $y(0) = 0$ et $y\left(\frac{\pi}{${w}}\right) = 0$.`, k: 4, l: [
r`Les solutions de l'équation sont $y(t) = A\cos(${w}t) + B\sin(${w}t)$.`, r`La condition $y(0) = 0$ donne $A = 0$.`, r`Donc $y\left(\frac{\pi}{${w}}\right) = B\sin(\pi)$.`, r`La condition $y\left(\frac{\pi}{${w}}\right) = 0$ donne donc $B = 0$.`, r`La seule solution du problème est la fonction nulle.`],
p: r`$\sin(\pi) = 0$ : la seconde condition s'écrit $0 = 0$ et ne donne rien sur $B$.`, c: r`Toutes les fonctions $t \mapsto B\sin(${w}t)$ conviennent. L'unicité est assurée pour des conditions $y(t_0)$ et $y'(t_0)$ au **même** point, pas pour des conditions en deux points.` }; },
() => { const a = rnd(2, 4), j = rnd(1, 4), c = rnd(5, 9); return { i: r`Un étudiant résout $y' + ${a}y = ${a * j}$ avec $y(0) = ${c}$.`, k: 2, l: [
r`L'équation homogène a pour solutions $y(t) = Ce^{-${a}t}$.`, r`La condition $y(0) = ${c}$ donne $C = ${c}$.`, r`La fonction constante $${j}$ est une solution particulière.`, r`Donc $y(t) = ${c}e^{-${a}t} + ${j}$.`],
p: r`La condition initiale porte sur la solution **complète**, pas sur la solution homogène. On l'utilise en dernier.`, c: r`$y(t) = Ce^{-${a}t} + ${j}$ et $y(0) = C + ${j} = ${c}$, donc $C = ${c - j}$ : $y(t) = ${co(c - j)}e^{-${a}t} + ${j}$.` }; },
() => { const m = rnd(2, 5), k = rnd(2, 6), n = m + rnd(1, 3); return { i: r`Un étudiant cherche une solution particulière de $${eq2(-(m + n), m * n)} = ${k}e^{${m}t}$.`, k: 2, l: [
r`L'équation caractéristique $${lin([1, -(m + n), m * n], ['r^2', 'r', ''])} = 0$ a pour racines $${m}$ et $${n}$.`, r`Le second membre est une exponentielle, donc il existe une solution de la forme $\mu e^{${m}t}$, avec $\mu$ constante.`, r`On remplace dans l'équation pour trouver $\mu$.`],
p: r`$${m}$ est racine de l'équation caractéristique : $\mu e^{${m}t}$ est une solution de l'équation **homogène**, elle donne $0$ et jamais $${k}e^{${m}t}$.`, c: r`On cherche $\mu te^{${m}t}$. On trouve $(2 \times ${m} - ${m + n})\mu = ${k}$, donc $\mu = ${ff(-k, n - m)}$.` }; },
() => { const w = rnd(2, 5); return { i: r`Un étudiant résout $y'' + ${w * w}y = 0$ sur $\mathbb{R}$.`, k: 2, l: [
r`L'équation caractéristique est $r^2 + ${w * w} = 0$.`, r`Ses solutions sont $${w}$ et $-${w}$.`, r`Donc $y(t) = Ae^{${w}t} + Be^{-${w}t}$.`],
p: r`$${w}^2 + ${w * w} = ${2 * w * w} \neq 0$ : l'équation $r^2 = -${w * w}$ n'a pas de solution réelle.`, c: r`Les racines sont $${w}i$ et $-${w}i$, donc $y(t) = A\cos(${w}t) + B\sin(${w}t)$.` }; },
() => { const c = rnd(2, 6); return { i: r`Un étudiant résout $y' = y^2$ avec $y(0) = ${c}$ et cherche $y(1)$.`, k: 4, l: [
r`Tant que $y$ ne s'annule pas, $\frac{y'}{y^2} = 1$, donc $-\frac{1}{y(t)} = t + K$.`, r`La condition initiale donne $K = -${ff(1, c)}$.`, r`Donc $y(t) = \frac{${c}}{1 - ${c}t}$ près de $0$.`, r`On remplace $t$ par $1$ : $y(1) = -${ff(c, c - 1)}$.`, r`La solution, positive en $0$, est donc négative en $1$.`],
p: r`La formule n'est valable que sur l'intervalle contenant $0$ où elle a un sens : $]-\infty ; ${ff(1, c)}[$. Or $1$ n'y est pas.`, c: r`La solution tend vers $+\infty$ quand $t \to ${ff(1, c)}$ : la solution maximale est définie sur $]-\infty ; ${ff(1, c)}[$, et $y(1)$ n'existe pas.` }; },
() => { const a = rnd(2, 5); return { i: r`Un étudiant résout $t\,y' - ${a}y = 0$ sur $\mathbb{R}$.`, k: 3, l: [
r`Sur $]0 ; +\infty[$, l'équation s'écrit $y' = \frac{${a}}{t}\,y$.`, r`Sur cet intervalle, les solutions sont $y(t) = Ct^${a}$, avec $C$ constante.`, r`L'équation est linéaire d'ordre $1$, donc l'espace des solutions sur $\mathbb{R}$ est de dimension $1$.`, r`Les solutions sur $\mathbb{R}$ sont donc les fonctions $t \mapsto Ct^${a}$.`],
p: r`Le théorème demande une équation $y' + a(t)y = b(t)$ avec $a$ **continue**. Ici, $a(t) = -\frac{${a}}{t}$ n'est pas définie en $0$.`, c: r`On peut prendre deux constantes différentes à gauche et à droite de $0$ : comme $${a} \ge 2$, le raccord est dérivable en $0$. L'espace des solutions sur $\mathbb{R}$ est de dimension $2$.` }; }
], 'Remplace chaque fonction proposée dans l\'équation : c\'est le contrôle le plus rapide.', 'Relis les hypothèses : équation sous forme résolue, coefficient continu sur un intervalle, racine déjà utilisée dans la solution homogène.');
const edoManque = () => manque([
{ s: r`$a$ est continue sur un ensemble $D$, réunion d'intervalles ouverts. $y$ est solution de $y' + a(t)\,y = 0$ sur $D$ et $y(1) = 0$, avec $1 \in D$.`, c: r`$y$ est nulle sur $D$.`, h: [r`$D$ est un intervalle.`, r`$a$ est bornée sur $D$.`, r`$y$ est de classe $\mathcal{C}^1$.`, r`$a$ est constante.`],
f: [
r`Avec $a = 0$, bornée, sur $]-\infty ; 0[ \cup ]0 ; +\infty[$, une solution peut valoir $0$ d'un côté et $1$ de l'autre.`,
r`C'est déjà vrai : $y' = -a(t)\,y$ est continue. Cela n'apporte rien.`,
r`Avec $a = 0$, constante, sur $]-\infty ; 0[ \cup ]0 ; +\infty[$, une solution peut valoir $0$ d'un côté et $1$ de l'autre.`
],
p: r`Sur un intervalle, $y\,e^A$ est de dérivée nulle, donc constante.

Contre-exemple pour les autres : $D = {]-\infty ; 0[} \cup {]0 ; +\infty[}$ et $a = 0$. La fonction qui vaut $0$ pour $t > 0$ et $1$ pour $t < 0$ est solution.` },
{ s: r`$y_1$ et $y_2$ sont deux solutions de $y'' + a(t)\,y' + b(t)\,y = 0$ sur un intervalle $I$, avec $a$ et $b$ continues.`, c: r`$(y_1, y_2)$ est une base de l'espace des solutions.`, h: [r`Il existe $t_0 \in I$ tel que $y_1(t_0)y_2'(t_0) - y_1'(t_0)y_2(t_0) \neq 0$.`, r`$y_1$ et $y_2$ ne sont pas égales.`, r`$y_1$ et $y_2$ ne s'annulent pas sur $I$.`, r`Il existe $t_0 \in I$ tel que $y_1(t_0) \neq y_2(t_0)$.`],
f: [
r`$e^t$ et $2e^t$ sont deux solutions différentes de $y'' - y = 0$, mais elles sont proportionnelles.`,
r`$e^t$ et $2e^t$ sont solutions de $y'' - y = 0$ et ne s'annulent jamais, mais elles sont proportionnelles.`,
r`Cela dit seulement que les deux fonctions sont différentes : $e^t$ et $2e^t$ le sont, mais elles sont proportionnelles.`
],
p: r`Le wronskien non nul en **un** point suffit : si $\lambda y_1 + \mu y_2 = 0$, en dérivant on obtient un système en $t_0$ dont la seule solution est $\lambda = \mu = 0$. L'espace étant de dimension $2$, c'est une base.

Contre-exemple pour les autres : $y_1(t) = e^t$ et $y_2(t) = 2e^t$, solutions de $y'' - y = 0$.` },
{ s: r`$g$ est continue sur $\mathbb{R}$, $g(0) = 0$, et $y$ est solution de $y' = g(y)$ avec $y(0) = 0$.`, c: r`$y$ est la fonction nulle.`, h: [r`$g$ est de classe $\mathcal{C}^1$.`, r`$g$ est positive.`, r`$g$ est croissante.`, r`$g$ est bornée.`],
f: [
r`Une fonction $g$ positive peut faire décoller une solution : $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a aussi pour solution $t^2$ sur $[0 ; +\infty[$.`,
r`La fonction $g$ égale à $2\sqrt{y}$ pour $y \ge 0$ et à $0$ pour $y < 0$ est croissante, et $y' = g(y)$ avec $y(0) = 0$ a plusieurs solutions.`,
r`Borner $g$ empêche une solution de croître trop vite, pas de quitter $0$ : le plus petit des nombres $2\sqrt{|y|}$ et $2$ est borné, et laisse plusieurs solutions.`
],
p: r`Si $g$ est de classe $\mathcal{C}^1$, le théorème de Cauchy-Lipschitz donne l'unicité, et la fonction nulle est solution.

Contre-exemple pour les autres : $g(y) = 0$ si $y \le 0$, $g(y) = 2\sqrt{y}$ si $0 \le y \le 1$ et $g(y) = 2$ si $y \ge 1$. Elle est positive, croissante et bornée. La fonction nulle est solution, mais aussi celle qui vaut $0$ pour $t \le 0$ et $t^2$ pour $0 \le t \le 1$ (puis $2t - 1$).` },
{ s: r`$A$ est une matrice réelle $2 \times 2$ dont les valeurs propres sont réelles et distinctes.`, c: r`Toutes les solutions de $X' = AX$ tendent vers $0$ quand $t \to +\infty$.`, h: [r`Les valeurs propres de $A$ sont strictement négatives.`, r`La trace de $A$ est strictement négative.`, r`$A$ est inversible.`, r`$A$ est symétrique.`],
f: [
r`$\begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$ a pour trace $-1$, mais la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$ ne tend pas vers $0$.`,
r`$\begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$ est inversible, mais la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$ ne tend pas vers $0$.`,
r`$\begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$ est symétrique, mais la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$ ne tend pas vers $0$.`
],
p: r`Les solutions sont des combinaisons de $e^{\lambda_1 t}V_1$ et $e^{\lambda_2 t}V_2$ : elles tendent toutes vers $0$ si et seulement si $\lambda_1 < 0$ et $\lambda_2 < 0$.

Contre-exemple pour les autres : $A = \begin{pmatrix} 1 & 0 \\ 0 & -2 \end{pmatrix}$, avec la solution $\begin{pmatrix} e^t \\ 0 \end{pmatrix}$.` },
{ s: r`$y_1$ et $y_2$ sont deux solutions de $y' + a(t)\,y = b(t)$ sur $\mathbb{R}$, avec $a$ et $b$ continues.`, c: r`$y_1 = y_2$.`, h: [r`Il existe $t_0$ tel que $y_1(t_0) = y_2(t_0)$.`, r`$y_1$ et $y_2$ ont la même limite en $+\infty$.`, r`$b$ est la fonction nulle.`, r`$a$ est constante.`],
f: [
r`Pour $y' + y = 0$, $e^{-t}$ et $2e^{-t}$ ont la même limite en $+\infty$ et sont différentes.`,
r`Même une équation homogène a une infinité de solutions : $e^{-t}$ et $2e^{-t}$ pour $y' + y = 0$.`,
r`Des coefficients constants ne rendent pas la solution unique : $e^{-t}$ et $2e^{-t}$ sont solutions de $y' + y = 0$.`
],
p: r`$y_1 - y_2$ est solution de l'équation homogène et s'annule en $t_0$ : elle est nulle.

Contre-exemple pour les autres : $a = 1$, $b = 0$, $y_1(t) = e^{-t}$ et $y_2(t) = 2e^{-t}$.` }
], 'Quel théorème d\'existence, d\'unicité ou de structure donne cette conclusion ? Récite ses hypothèses.', r`Teste les hypothèses proposées sur des équations très simples : $y' = 0$, $y' = -y$, $y'' = y$, $y' = 2\sqrt{y}$.`);
const edoJuger = () => juger({
titre: 'Équations différentielles : juger des affirmations', competence: 'Connaître la structure des ensembles de solutions',
sujet: r`$a$, $b$ et $c$ sont continues sur un intervalle $I$ non réduit à un point. On note $(E) : y'' + a(t)\,y' + b(t)\,y = c(t)$ et $(H)$ l'équation homogène associée.`,
vrai: [
propo(r`La différence de deux solutions de $(E)$ est solution de $(H)$.`, true, r`Par linéarité, le second membre devient $c(t) - c(t) = 0$.`),
propo(r`Le wronskien de deux solutions de $(H)$ est nul partout ou ne s'annule jamais.`, true, r`Il vérifie $W' = -a(t)W$, donc $W(t) = W(t_0)\,e^{-A(t)}$, avec $A$ la primitive de $a$ nulle en $t_0$.`),
propo(r`Une solution de $(H)$ telle que $y(t_0) = y'(t_0) = 0$ est nulle.`, true, r`La fonction nulle vérifie les mêmes conditions initiales : on conclut par unicité.`),
propo(r`L'ensemble des solutions de $(H)$ sur $I$ est un espace vectoriel de dimension $2$.`, true, r`C'est le théorème de structure : chaque couple $\big(y(t_0), y'(t_0)\big)$ donne une seule solution.`),
propo(r`Toute solution maximale de $X' = AX$, avec $A$ matrice constante, est définie sur $\mathbb{R}$.`, true, r`Elle s'écrit $X(t) = e^{tA}X(0)$, qui a un sens pour tout $t$.`)
],
faux: [
propo(r`La somme de deux solutions de $(E)$ est solution de $(E)$.`, false, r`Le second membre devient $2c(t)$. C'est faux dès que $c$ n'est pas nulle.`),
propo(r`Toutes les solutions maximales de $y' = y^2$ sont définies sur $\mathbb{R}$.`, false, r`Contre-exemple : $y(t) = \frac{1}{1 - t}$, avec $y(0) = 1$, tend vers $+\infty$ en $1$.`),
propo(r`Une solution non nulle de $(H)$ ne s'annule jamais.`, false, r`C'est vrai à l'ordre $1$, faux à l'ordre $2$. Contre-exemple : $\sin(t)$ est solution de $y'' + y = 0$.`),
propo(r`On résout $(H)$ avec les racines de $r^2 + a(t)\,r + b(t) = 0$.`, false, r`L'équation caractéristique ne sert que si $a$ et $b$ sont **constantes**.`),
propo(r`Pour toutes matrices carrées $A$ et $B$ de même taille, $e^{A + B} = e^Ae^B$.`, false, r`C'est vrai si $A$ et $B$ commutent, faux en général. Contre-exemple : $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.`),
propo(r`Toutes les solutions de $y'' + y = \cos(t)$ sont bornées sur $\mathbb{R}$.`, false, r`Il y a résonance : $\frac{t\sin(t)}{2}$ est une solution particulière non bornée.`)
],
indice: r`Vérifie d'abord si l'équation est linéaire, homogène, à coefficients constants : chaque théorème a son cadre.`, indice2: r`Teste sur $y'' + y = 0$, dont les solutions sont $A\cos(t) + B\sin(t)$.`
});
const edoOrdre = () => pick([
() => preuve('solutions de l\'équation homogène d\'ordre 1', r`Soit $a$ continue sur un intervalle $I$, de primitive $A$. On veut démontrer que toute solution de $y' + a(t)\,y = 0$ s'écrit $y(t) = Ce^{-A(t)}$.`, [
r`Soit $y$ une solution. On introduit la fonction auxiliaire $z(t) = y(t)\,e^{A(t)}$.`, r`On la dérive comme un produit : $z' = y'e^A + y\,a\,e^A = (y' + ay)\,e^A$.`, r`Comme $y$ est solution, cette dérivée est nulle sur $I$.`,
r`$I$ est un intervalle : une fonction de dérivée nulle y est constante, donc $z(t) = C$.`, r`On multiplie $y(t)\,e^{A(t)} = C$ par $e^{-A(t)}$ : $y(t) = Ce^{-A(t)}$.`
], r`On ne divise jamais par $y$, qui pourrait s'annuler : on multiplie par une exponentielle, qui ne s'annule pas.`),
() => preuve('le wronskien est nul partout ou jamais', r`Soient $y_1$, $y_2$ deux solutions de $y'' + a(t)\,y' + b(t)\,y = 0$ sur un intervalle $I$ et $W = y_1y_2' - y_1'y_2$. On veut démontrer que $W$ est nul partout ou ne s'annule jamais.`, [
r`On dérive $W$ : les termes $y_1'y_2'$ se simplifient et il reste $W' = y_1y_2'' - y_1''y_2$.`, r`On remplace $y_1''$ et $y_2''$ dans cette expression, grâce à l'équation. Les termes contenant $b(t)$ se compensent.`,
r`On arrive à une équation d'ordre $1$ pour le wronskien : $W' = -a(t)\,W$.`, r`Ses solutions sont $W(t) = Ce^{-A(t)}$, où $A$ est une primitive de $a$.`, r`Une exponentielle ne s'annule pas : $W$ est nul partout si $C = 0$, et ne s'annule jamais si $C \neq 0$.`
], r`On obtient une information sur les solutions sans les calculer.`),
() => preuve('l\'espace des solutions homogènes est de dimension 2', r`Soit $S$ l'ensemble des solutions sur $I$ de $y'' + a(t)\,y' + b(t)\,y = 0$, avec $a$ et $b$ continues, et $t_0 \in I$. On admet le théorème de Cauchy. On veut démontrer que $\dim S = 2$.`, [
r`$S$ contient la fonction nulle et il est stable par combinaison linéaire : c'est un espace vectoriel.`, r`Sur cet espace, on définit l'application $\Phi : y \mapsto \big(y(t_0), y'(t_0)\big)$, à valeurs dans $\mathbb{R}^2$. Elle est linéaire.`,
r`Le théorème de Cauchy affirme que chaque couple de $\mathbb{R}^2$ est l'image par $\Phi$ d'une solution et d'une seule.`, r`Donc $\Phi$ est un isomorphisme.`, r`Deux espaces isomorphes ont la même dimension : $\dim S = \dim \mathbb{R}^2 = 2$.`
], r`Une solution est entièrement déterminée par deux nombres, sa valeur et sa pente en $t_0$.`),
() => preuve('une solution bornée et monotone tend vers un équilibre', r`Soit $g$ continue sur $\mathbb{R}$ et $y$ une solution de $y' = g(y)$ sur $[0 ; +\infty[$, croissante et majorée. On veut démontrer que sa limite $\ell$ vérifie $g(\ell) = 0$.`, [
r`$y$ est croissante et majorée : elle a une limite finie $\ell$ en $+\infty$.`, r`Par continuité de $g$ en $\ell$, $y'(t) = g\big(y(t)\big)$ tend vers $g(\ell)$.`, r`On suppose, par l'absurde, que cette limite de $y'$ est strictement positive (elle ne peut pas être négative, car $y' \ge 0$).`,
r`Alors $y'(t) \ge \frac{g(\ell)}{2} > 0$ à partir d'un certain $t_1$. En intégrant, $y(t) \ge y(t_1) + \frac{g(\ell)}{2}(t - t_1)$.`, r`Ce minorant tend vers $+\infty$, ce qui contredit le fait que $y$ est majorée. Donc $g(\ell) = 0$.`
], r`C'est ce qui permet de lire la limite d'une solution sur les zéros de $g$, sans résoudre.`)
])();
const edoVarCos = () => {
const w = rnd(1, 6), k = rnd(1, 12), a = sim(k, w * w), b = sim(k, w), W = `${co(w)}t`;
return exo({
title: 'Variation des constantes : second membre en un sur cosinus', skill: 'Mener la méthode de variation des constantes à l\'ordre 2',
statement: r`Sur $\left]-\frac{\pi}{${2 * w}} ; \frac{\pi}{${2 * w}}\right[$, la variation des constantes donne, pour l'équation
$$y'' + ${co(w * w)}y = \frac{${k}}{\cos(${W})},$$
une solution particulière de la forme $y(t) = \alpha\cos(${W})\ln\big(\cos(${W})\big) + \beta\,t\sin(${W})$.

**Donner le couple $(\alpha ; \beta)$.**`,
answer: rep([rq(a), rq(b)]), placeholder: 'Ex. : (3/4 ; 3/2)',
hint1: r`Écris $y = c_1(t)\cos(${W}) + c_2(t)\sin(${W})$ et le système de deux équations vérifié par $c_1'$ et $c_2'$.`, hint2: r`Le wronskien de $\cos(${W})$ et $\sin(${W})$ vaut $${w}$. On trouve $c_2' = ${fq(b)}$ et $c_1' = -${cf(b)}\frac{\sin(${W})}{\cos(${W})}$.`,
solution: r`**Système.** Avec $y_1 = \cos(${W})$ et $y_2 = \sin(${W})$ :
$$\begin{cases} c_1'\cos(${W}) + c_2'\sin(${W}) = 0 \\ -${co(w)}c_1'\sin(${W}) + ${co(w)}c_2'\cos(${W}) = \frac{${k}}{\cos(${W})} \end{cases}$$

**Résolution.** Le déterminant vaut $${w}$. On trouve $c_1' = -${cf(b)}\frac{\sin(${W})}{\cos(${W})}$ et $c_2' = ${fq(b)}$.

**Primitives.** $c_1 = ${cf(a)}\ln\big(\cos(${W})\big)$, car la dérivée de $\ln\big(\cos(${W})\big)$ est $-${co(w)}\frac{\sin(${W})}{\cos(${W})}$, et $c_2 = ${cf(b)}t$.

Donc $\alpha = ${fq(a)}$ et $\beta = ${fq(b)}$. Le logarithme a un sens, car $\cos(${W}) > 0$ sur cet intervalle.`
});
};
const edoVarDouble = () => {
const m = rnd(-3, 3, [0]), s = rnd(3, 5), k = rnd(1, 12), C = sim(k, (s - 1) * (s - 2));
return exo({
title: 'Variation des constantes avec une racine double', skill: 'Ramener une équation d\'ordre 2 à deux intégrations',
statement: r`Sur $]0 ; +\infty[$, l'équation
$$${eq2(-2 * m, m * m)} = \frac{${co(k) === '' ? '' : k}${expo(m)}}{t^${s}}$$
a une solution particulière de la forme $y(t) = \frac{\mu\,${expo(m)}}{${pui('t', s - 2)}}$.

**Que vaut $\mu$ ?**`,
answer: rq(C), placeholder: 'Entier ou fraction',
hint1: r`Une base de solutions homogènes est $${expo(m)}$ et $t\,${expo(m)}$. Tu peux aussi poser $y = z\,${expo(m)}$.`, hint2: r`Avec $y = z\,${expo(m)}$, l'équation devient $z'' = \frac{${k}}{t^${s}}$.`,
solution: r`**Méthode rapide.** L'équation caractéristique est $(r ${pm(-m)})^2 = 0$. Avec $y = z\,${expo(m)}$, il reste $z'' = \frac{${k}}{t^${s}}$. On intègre deux fois :
$$z' = -\frac{${k}}{${s - 1}t^${s - 1}}, \quad z = \frac{${k}}{${(s - 1) * (s - 2)}${pui('t', s - 2)}}.$$
Donc $\mu = ${fq(C)}$.

**Avec la variation des constantes.** On trouve $c_2' = \frac{${k}}{t^${s}}$ et $c_1' = -t\,c_2' = -\frac{${k}}{t^${s - 1}}$, puis $c_1 + t\,c_2 = \left(${ff(k, s - 2)} - ${ff(k, s - 1)}\right)\frac{1}{${pui('t', s - 2)}}$ : c'est le même résultat.`
});
};
const edoPropreDouble = () => {
let l, p, q, X, V; do { l = rnd(-3, 3, [0]); p = rnd(-2, 2, [0]); q = rnd(-2, 2); X = [rnd(-3, 4), rnd(-3, 4)]; V = [p * q * X[0] - p * p * X[1], q * q * X[0] - p * q * X[1]]; } while ((!V[0] && !V[1]));
const A = [[l + p * q, -p * p], [q * q, l - p * q]], N = [[p * q, -p * p], [q * q, -p * q]];
return exo({
title: 'Système avec une valeur propre double', skill: 'Calculer $e^{tA}$ quand la matrice n\'est pas diagonalisable',
statement: r`Soit $A = ${mat(A)}$. La solution de $X' = AX$ telle que $X(0) = ${col(X)}$ s'écrit $X(t) = ${expo(l)}\left(${col(X)} + t\begin{pmatrix} p \\ q \end{pmatrix}\right)$.

**Donner le couple $(p ; q)$.**`,
answer: rep(V), placeholder: 'Ex. : (3 ; -1)',
hint1: r`Calcule le polynôme caractéristique de $A$ : quelle est sa racine double ?`, hint2: r`Pose $N = A ${pmc(-l)}I_2$ et vérifie que $N^2 = 0$. Alors $e^{tA} = ${expo(l)}(I_2 + tN)$.`,
solution: r`**Valeur propre.** La trace vaut $${2 * l}$ et le déterminant $${l * l}$ : le polynôme caractéristique est $(\lambda ${pm(-l)})^2$. $A$ n'est pas diagonalisable, car elle n'est pas égale à $${co(l)}I_2$.

**Partie nilpotente.** $N = A ${pmc(-l)}I_2 = ${mat(N)}$ et $N^2 = 0$. Comme $${co(l)}I_2$ et $N$ commutent, $e^{tA} = ${expo(l)}(I_2 + tN)$.

**Solution.** $X(t) = e^{tA}X(0) = ${expo(l)}\big(X(0) + tNX(0)\big)$, avec
$$NX(0) = ${mat(N)}${col(X)} = ${col(V)}.$$

Donc $(p ; q) = (${V[0]} ; ${V[1]})$.`
});
};
const edoPropreComplexe = () => {
const [u, v, w, b] = pick([[1, 2, -1, 1], [1, -2, 1, 1], [1, 5, -1, 2], [1, -5, 1, 2], [0, 1, -4, 2], [0, 2, -2, 2], [0, 3, -3, 3], [1, 1, -5, 2], [2, 5, -1, 1], [2, -5, 1, 1], [1, 1, -2, 1], [0, 1, -1, 1], [1, 2, -5, 3], [1, -5, 2, 3], [2, 4, -2, 2]]);
const a = rnd(-3, 3, [0]), s = pick([1, -1]), x = rnd(-3, 4), y = rnd(-3, 4, [0]), M = [[a + s * u, v], [w, a - s * u]], c = sim(s * u * x + v * y, b);
if (!c[0] || !x) return edoPropreComplexe();
return exo({
title: 'Système avec des valeurs propres complexes', skill: 'Résoudre $X\' = AX$ dans $\\mathbb{R}$ avec des valeurs propres complexes',
statement: r`Soit $X = \begin{pmatrix} x \\ y \end{pmatrix}$ la solution de $X' = ${mat(M)} X$ telle que $X(0) = ${col([x, y])}$. Sa première coordonnée s'écrit
$$x(t) = e^{at}\big(${co(x)}\cos(bt) + c\sin(bt)\big), \quad b > 0.$$

**Donner le triplet $(a ; b ; c)$.**`,
answer: rep([a, b, rq(c)]), placeholder: 'Ex. : (-1 ; 2 ; 3/2)',
hint1: r`Calcule les valeurs propres de la matrice : elles s'écrivent $a \pm bi$.`, hint2: r`Pour trouver $c$, calcule $x'(0)$ de deux façons : avec la formule, et avec la première ligne du système.`,
solution: r`**Valeurs propres.** La trace vaut $${2 * a}$ et le déterminant $${a * a + b * b}$. Le polynôme caractéristique est $(\lambda ${pm(-a)})^2 + ${b * b}$ : les valeurs propres sont $${a} \pm ${co(b)}i$. Donc $a = ${a}$ et $b = ${b}$.

**Coefficient $c$.** La formule donne $x'(0) = a \times ${par(x)} + b\,c = ${a * x} ${b === 1 ? '+ c' : `+ ${b}c`}$. La première ligne du système donne $x'(0) = ${M[0][0]} \times ${par(x)} ${pm(M[0][1])} \times ${par(y)} = ${M[0][0] * x + M[0][1] * y}$.

Donc $c = ${fq(c)}$.

**Interprétation.** ${a < 0 ? 'La partie réelle est négative : la trajectoire s\'enroule vers l\'origine.' : 'La partie réelle est positive : la trajectoire s\'éloigne de l\'origine en tournant.'}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-EDO'(tier) {
return tire(tier, {
1: [edoRetrouver, edoWronskien, edoPassage, edoPente],
2: [edoLire, edoSinus, edoVariable, edoAbel, edoConstante],
3: [edoResonance, edoRaccord, edoStables, edoRefroid, edoErreur, edoManque, edoJuger, edoOrdre],
4: [edoVarCos, edoVarDouble, edoPropreDouble, edoPropreComplexe, edoOrdre]
});
}
});
const somme = (l) => l.reduce((a, b) => a + b, 0);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-EDO"] = "9b4ae3";
