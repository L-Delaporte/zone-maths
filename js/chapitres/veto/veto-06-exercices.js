// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
_L2_col(v) {
return '\\begin{pmatrix} ' + v.join(' \\\\ ') + ' \\end{pmatrix}';
},
_L2_det2(M) {
return M[0][0] * M[1][1] - M[0][1] * M[1][0];
},
_L2_det3(M) {
const [a, b, c] = M[0];
const [d, e, f] = M[1];
const [g, h, i] = M[2];
return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
},
_L2_mul(A, B) {
return A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
},
_L2_unimod(max = 2) {
let P;
do {
P = [[this.randInt(-max, max), this.randInt(-max, max)], [this.randInt(-max, max), this.randInt(-max, max)]];
} while (Math.abs(this._L2_det2(P)) !== 1 || P.flat().filter((x) => x === 0).length > 1);
return P;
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
_L2_fx(r, X = 'X') {
return r === 0 ? X : `(${X} ${this.formatSign(-r)})`;
},
_cp_separable(t) {
const C = 'capes-01';
if (t < 2 || this.randInt(0, 2)) return null;
if (t === 2 || (t === 3 && this.randInt(0, 1))) {
if (t === 3) {
const k = this.randInt(1, 4);
const n = this.randInt(1, 6);
const m = k * n * n;
return this.makeExact(C, 3, 'Variables séparables : intervalle maximal',
'Déterminer l\'intervalle maximal d\'une solution d\'une équation à variables séparables',
`Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Elle est définie sur un intervalle $]-T ; T[$ avec $T > 0$. Que vaut $T$ ?`,
String(n),
'Comme $y(0) \\neq 0$, la solution ne s\'annule pas : divise par $y^2$ puis intègre entre $0$ et $t$.',
`Tu dois obtenir $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$.`,
`La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${2 * k}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k}t^2$, soit $\\frac{1}{y(t)} = ${m}${k === 1 ? ' - t^2' : ` - ${k}t^2`}$. Cette quantité s'annule pour $t = \\pm ${n}$ : l'intervalle contenant $0$ est $]-${n} ; ${n}[$, et $y$ tend vers $+\\infty$ aux bornes, ce qui en assure la maximalité. Donc $T = ${n}$.`);
}
for (;;) {
const k = this.randNonZero(-3, 3);
const m = this.randNonZero(-30, 30);
const t1 = this.randInt(1, 4);
const D = m - k * t1 * t1;
if (D === 0 || D * m < 0) continue;
const coeff = 2 * k;
const fin = `${m} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
return this.makeExact(C, 2, 'Équation à variables séparables : valeur exacte',
'Résoudre $y\' = f(t)g(y)$ par séparation des variables',
`Soit $y$ la solution maximale de $y' = ${coeff}\\,t\\,y^2$ telle que $y(0) = ${this.frac(1, m)}$. Calculer $y(${t1})$.`,
this._cp_q(1, D),
'La fonction nulle est solution, donc $y$ ne s\'annule pas (unicité). Divise par $y^2$ puis intègre entre $0$ et $t$.',
`Tu dois obtenir une expression de $\\frac{1}{y(t)}$ valant $${m}$ en $t = 0$.`,
`La fonction nulle est solution ; par unicité, $y$ ne s'annule pas puisque $y(0) \\neq 0$. Sur son intervalle, $\\frac{y'}{y^2} = ${coeff}t$, donc $-\\frac{1}{y(t)} + \\frac{1}{y(0)} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $\\frac{1}{y(t)} = ${fin}$. Cette quantité garde le signe de $${m}$ sur $[0 ; ${t1}]$, donc $${t1}$ appartient bien à l'intervalle maximal, et $y(${t1}) = ${this.frac(1, D)}$.`);
}
}
if (t === 3) {
for (;;) {
const k = this.randNonZero(-3, 5);
const m = this.randInt(2, 30);
const t1 = this.randInt(1, 4);
const v = k * t1 * t1 + m;
if (v <= 0) continue;
const fin = `${m} ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}t^2`;
return this.makeExact(C, 3, 'Variables séparables : équation avec exponentielle',
'Séparer les variables dans $y\' = f(t)e^{-y}$',
`Soit $y$ la solution maximale de $y' = ${2 * k}\\,t\\,e^{-y}$ telle que $y(0) = \\ln ${m}$. Calculer $e^{y(${t1})}$.`,
String(v),
'Multiplie les deux membres par $e^{y}$ : le membre de gauche est la dérivée d\'une fonction simple.',
`Tu dois obtenir $\\left(e^{y}\\right)' = ${2 * k}t$.`,
`On a $y'e^{y} = ${2 * k}t$, c'est-à-dire $\\left(e^{y}\\right)' = ${2 * k}t$. En intégrant entre $0$ et $t$ : $e^{y(t)} - ${m} = ${k === 1 ? '' : k === -1 ? '-' : k}t^2$, soit $e^{y(t)} = ${fin}$, strictement positif sur $[0 ; ${t1}]$. Donc $e^{y(${t1})} = ${v}$.`);
}
}
const q = this.randInt(2, 9);
const s = this.randInt(1, 12);
const K = (1 + q) * s;
const r = this.randChoice([1, 2, 3, 4, 5]);
return this.makeExact(C, 4, 'Équation logistique : temps de demi-saturation',
'Résoudre une équation logistique et exploiter son expression',
`Une population vérifie $y' = ${r === 1 ? '' : r}y\\left(1 - \\frac{y}{${K}}\\right)$ avec $y(0) = ${s}$. On note $t_*$ l'instant où $y(t_*) = ${this.frac(K, 2)}$. On peut écrire $t_* = ${r === 1 ? '\\ln q' : `\\frac{\\ln q}{${r}}`}$ avec $q$ entier. Que vaut $q$ ?`,
String(q),
'Sépare les variables en décomposant $\\frac{1}{y(K - y)}$ en éléments simples, ou utilise directement la forme $y = \\frac{K}{1 + Ae^{-rt}}$.',
`Ici $K = ${K}$, et la constante $A$ se lit sur la condition initiale : $A = \\frac{K}{y(0)} - 1$.`,
`Les solutions constantes étant $0$ et $${K}$, on a $0 < y < ${K}$ et l'on obtient, après séparation et décomposition en éléments simples, $y(t) = \\frac{${K}}{1 + Ae^{-${r === 1 ? '' : r}t}}$ avec $A = \\frac{K}{y(0)} - 1$, où $K = ${K}$ et $y(0) = ${s}$, soit $A = ${1 + q} - 1 = ${q}$. La condition $y(t_*) = ${this.frac(K, 2)}$ s'écrit $Ae^{-${r === 1 ? '' : r}t_*} = 1$, d'où $t_* = ${r === 1 ? `\\ln ${q}` : `\\frac{\\ln ${q}}{${r}}`}$ et $q = ${q}$.`);
},
gen_capes_01(t) {
if (this._cp_static()) return null;
const C = 'capes-01';
const separable = this._cp_separable(t);
if (separable) return separable;
if (t === 1) {
if (this.randInt(0, 1)) {
const a = this.randNonZero(-6, 6);
const b = this.randNonZero(-12, 12);
const eq = `y' ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}y = ${b}`;
return this.makeExact(C, 1, 'Solution constante de $y\' + ay = b$',
'Résoudre une équation linéaire du premier ordre à coefficients constants',
`On considère l'équation différentielle $${eq}$ sur $\\mathbb{R}$. Elle admet une unique solution constante $y_0$. Que vaut $y_0$ ?`,
this._cp_q(b, a),
'Une fonction constante a une dérivée nulle.',
`Remplace $y$ par une constante $c$ : il reste $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$.`,
`Si $y = c$ est constante, $y' = 0$ et l'équation devient $${a === 1 ? '' : a === -1 ? '-' : a}c = ${b}$, d'où $y_0 = ${this.frac(b, a)}$. Les solutions sont alors $y(t) = ${this.frac(b, a)} + K e^{${this.poly([[-a, 't']])}}$, $K \\in \\mathbb{R}$ : solution particulière + solutions de l'équation homogène.`);
}
let r1 = this.randInt(-6, 5);
let r2 = this.randInt(-6, 6);
if (r2 === r1) r2 = r1 + this.randInt(1, 3);
const [lo, hi] = [Math.min(r1, r2), Math.max(r1, r2)];
const p = -(r1 + r2);
const q = r1 * r2;
return this.makeExact(C, 1, 'Équation caractéristique d\'une EDO d\'ordre 2',
'Associer à $y\'\' + py\' + qy = 0$ son équation caractéristique',
`On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions sont les $y(t) = Ae^{r_1 t} + Be^{r_2 t}$, où $r_1 < r_2$ sont les racines de l'équation caractéristique. Donner $(r_1 ; r_2)$.`,
`(${lo};${hi})`,
'L\'équation caractéristique de $y\'\' + py\' + qy = 0$ est $r^2 + pr + q = 0$.',
`Cherche deux nombres de somme $${-p}$ et de produit $${q}$.`,
`L'équation caractéristique est $${this.polyX([1, p, q], 'r')} = 0$. Ses racines ont pour somme $${-p}$ et pour produit $${q}$ : ce sont $r_1 = ${lo}$ et $r_2 = ${hi}$ (discriminant $${p * p - 4 * q} > 0$). D'où $y(t) = Ae^{${this.poly([[lo, 't']])}} + Be^{${this.poly([[hi, 't']])}}$.`,
{ instruction: 'Saisir le couple (r1 ; r2) avec r1 < r2, par exemple (-3;2).' });
}
if (t === 2) {
if (this.randInt(0, 1)) {
const al = this.randNonZero(-4, 4);
const be = this.randInt(1, 5);
const p = -2 * al;
const q = al * al + be * be;
return this.makeExact(C, 2, 'Racines caractéristiques complexes',
'Résoudre une équation homogène d\'ordre 2 à discriminant négatif',
`On considère l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = 0$. Ses solutions réelles s'écrivent $y(t) = e^{\\alpha t}(A\\cos(\\beta t) + B\\sin(\\beta t))$ avec $\\beta > 0$. Donner $(\\alpha ; \\beta)$.`,
`(${al};${be})`,
'Les racines de l\'équation caractéristique sont $\\alpha \\pm i\\beta$.',
`Le discriminant de $r^2 ${p >= 0 ? '+' : '-'} ${Math.abs(p)}r + ${q}$ vaut $${p * p - 4 * q}$.`,
`L'équation caractéristique $${this.polyX([1, p, q], 'r')} = 0$ a pour discriminant $\\Delta = ${p * p - 4 * q} = (${2 * be}i)^2$, d'où $r = ${al} \\pm ${be === 1 ? '' : be}i$. Ainsi $\\alpha = ${al}$ et $\\beta = ${be}$ : $y(t) = e^{${this.poly([[al, 't']])}}(A\\cos(${this.poly([[be, 't']])}) + B\\sin(${this.poly([[be, 't']])}))$.`,
{ instruction: 'Saisir le couple (alpha ; beta), par exemple (-1;3).' });
}
let r1 = this.randNonZero(-5, 5);
let r2 = this.randNonZero(-5, 5);
if (r1 === r2) r2 = -r1;
const p = -(r1 + r2);
const q = r1 * r2;
const c = q * this.randNonZero(-4, 4) * this.randChoice([1, 1, 2]);
return this.makeExact(C, 2, 'Solution particulière constante (ordre 2)',
'Trouver une solution particulière pour un second membre constant',
`Déterminer la solution particulière constante $y_p$ de l'équation $y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')} = ${c}$.`,
this._cp_q(c, q),
'Pour une fonction constante, $y\' = y\'\' = 0$.',
`Il reste $${this.coefStr(q, 'y_p')} = ${c}$.`,
`Si $y_p$ est constante, l'équation se réduit à $${this.coefStr(q, 'y_p')} = ${c}$ (possible car $${q} \\neq 0$, c'est-à-dire $0$ n'est pas racine caractéristique), donc $y_p = ${this.frac(c, q)}$.`);
}
if (t === 3) {
const r1 = this.randNonZero(-4, 3);
let r2 = this.randNonZero(-4, 4);
if (r1 === r2) r2 = r1 === 4 ? -1 : r1 + 1 || 2;
const A = this.randInt(-4, 4);
const B = this.randInt(-6, 6);
const p = -(r1 + r2);
const q = r1 * r2;
const c1n = B - r2 * A; const den = r1 - r2;
const c2n = r1 * A - B;
const lhs = `y'' ${this.poly([[p, "y'"], [q, 'y']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ')}`.replace(/\s+$/, '');
return this.makeExact(C, 3, 'Problème de Cauchy d\'ordre 2',
'Déterminer les constantes à l\'aide des conditions initiales',
`Soit $y$ la solution de $${q === 0 && p === 0 ? "y''" : lhs} = 0$ telle que $y(0) = ${A}$ et $y'(0) = ${B}$. On écrit $y(t) = C_1 e^{${this.poly([[r1, 't']])}} + C_2 e^{${this.poly([[r2, 't']])}}$. Donner $(C_1 ; C_2)$.`,
`(${this._cp_q(c1n, den)};${this._cp_q(c2n, den)})`,
'Écris $y(0)$ et $y\'(0)$ en fonction de $C_1$ et $C_2$.',
`Résous le système $C_1 + C_2 = ${A}$ et $${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$.`,
`$y(0) = C_1 + C_2 = ${A}$ et $y'(0) = ${this.poly([[r1, 'C_1'], [r2, 'C_2']])} = ${B}$. ${r2 === 1 ? 'En retranchant la première équation à la seconde' : r2 === -1 ? 'En ajoutant la première équation à la seconde' : `En retranchant à la seconde équation la première multipliée par $${r2}$`} : $${this.poly([[den, 'C_1']])} = ${c1n}$${den === 1 ? '' : `, d'où $C_1 = ${this.frac(c1n, den)}$`}, puis $C_2 = ${A === 0 ? '-C_1' : `${A} - C_1`} = ${this.frac(c2n, den)}$.`,
{ instruction: 'Saisir le couple (C1 ; C2), par exemple (2;-1/3).' });
}
const w = this.randInt(1, 5);
const c = this.randNonZero(-12, 12);
if (this.randInt(0, 1)) {
return this.makeExact(C, 4, 'Résonance d\'un oscillateur non amorti',
'Chercher une solution particulière lorsque le second membre est solution de l\'équation homogène',
`On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[w, 't']])})$. Une solution particulière s'écrit $y_p(t) = k\\,t\\sin(${this.poly([[w, 't']])})$. Que vaut $k$ ?`,
this._cp_q(c, 2 * w),
`$\\cos(${this.poly([[w, 't']])})$ est solution de l'équation homogène : il y a résonance, d'où le facteur $t$.`,
`Dérive deux fois $t\\sin(${this.poly([[w, 't']])})$ : $(t\\sin(\\omega t))'' = 2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)$.`,
`Avec $\\omega = ${w}$ : $y_p'' + ${this.poly([[w * w, 'y_p']])} = k\\left(2\\omega\\cos(\\omega t) - \\omega^2 t\\sin(\\omega t)\\right) + \\omega^2 k\\,t\\sin(\\omega t) = ${2 * w}k\\cos(${this.poly([[w, 't']])})$. On identifie $${2 * w}k = ${c}$, donc $k = ${this.frac(c, 2 * w)}$. L'amplitude croît linéairement : c'est la résonance.`);
}
let W = this.randInt(1, 6);
if (W === w) W = w + 1;
return this.makeExact(C, 4, 'Oscillateur forcé hors résonance',
'Chercher une solution particulière de la forme du second membre',
`On considère $y'' + ${this.poly([[w * w, 'y']])} = ${c}\\cos(${this.poly([[W, 't']])})$. Une solution particulière s'écrit $y_p(t) = A\\cos(${this.poly([[W, 't']])})$. Que vaut $A$ ?`,
this._cp_q(c, w * w - W * W),
`La pulsation forcée $${W}$ diffère de la pulsation propre $${w}$ : pas de résonance.`,
`$(\\cos(\\Omega t))'' = -\\Omega^2\\cos(\\Omega t)$.`,
`$y_p'' + ${this.poly([[w * w, 'y_p']])} = (${w * w} - ${W * W})A\\cos(${this.poly([[W, 't']])}) = ${w * w - W * W}A\\cos(${this.poly([[W, 't']])})$. On identifie $${w * w - W * W}A = ${c}$, donc $A = ${this.frac(c, w * w - W * W)}$.`);
},
_L23_fin(n, d) {
return this.frac(n, d).replace(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/, '$1$2/$3');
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
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA6(tier) {
const xq = this._lyX('TA6', tier, [2, 2, 2, 3][tier - 1]); if (xq) return xq;
const T = 'TA6';
const ex = (k, v = 'x') => `e^{${this.coefStr(k, v)}}`;
if (tier === 1) {
if (Math.random() < 0.5) {
const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6); const c = this.randInt(-7, 7);
const f = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
const F = this.poly([[this.frac(a, 3), 'x^3'], [this.frac(b, 2), 'x^2'], [c, 'x']]);
return this._Tx(this.makeMcq(T, 1, 'Primitive d\'une fonction polynôme',
'Utiliser les primitives de $x^n$',
`Soit $f(x) = ${f}$. Déterminer la primitive $F$ de $f$ sur $\\mathbb{R}$ qui vérifie $F(0) = 0$.`,
`$F(x) = ${F}$`,
[`$F(x) = ${this.poly([[2 * a, 'x'], [b, '']])}$`, `$F(x) = ${this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x']])}$`, `$F(x) = ${this.poly([[this.frac(a, 2), 'x^3'], [b, 'x^2'], [c, 'x']])}$`, `$F(x) = ${this.poly([[this.frac(a, 3), 'x^3'], [b, 'x^2'], [c, 'x']])}$`],
'Une primitive de $x^n$ est $\\frac{x^{n+1}}{n+1}$.',
'Vérifie en dérivant : on doit retrouver $f$.',
`On prend une primitive de chaque terme ($x^n$ a pour primitive $\\frac{x^{n+1}}{n+1}$), sans constante puisque $F(0) = 0$ : $F(x) = ${F}$, et on vérifie que $F'(x) = ${f} = f(x)$.`
), this.polyPlain([[a, 3], [b, 2], c, 0]), 'Écrire $F(x)$ sous forme développée et réduite.', null, 'developpement');
}
const a = this.randNonZero(-6, 6);
const k = this.randChoice([-4, -3, -2, -1, 2, 3, 4]);
const k2 = k === -1 ? -2 : k + 1;
const F = this.poly([[this.frac(a, k), ex(k)]]);
return this._Tx(this.makeMcq(T, 1, 'Primitive de $e^{kx}$',
'Utiliser une primitive de $e^{kx}$',
`Soit $f(x) = ${this.poly([[a, ex(k)]])}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
`$F(x) = ${F}$`,
[`$F(x) = ${this.poly([[a * k, ex(k)]])}$`, `$F(x) = ${this.poly([[a, ex(k)]])}$`, `$F(x) = ${this.poly([[this.frac(a, k2), ex(k2)]])}$`, `$F(x) = ${this.poly([[this.frac(a, k), ex(k)], [this.frac(a, k), 'x']])}$`],
'Une primitive de $e^{kx}$ est $\\frac{1}{k}e^{kx}$ pour $k \\neq 0$.',
'Vérifie en dérivant.',
`Comme $(${ex(k)})' = ${this.coefStr(k, ex(k))}$, on a $F'(x) = ${this.frac(a, k)} \\times ${this.paren(k)} \\times ${ex(k)} = ${this.poly([[a, ex(k)]])} = f(x)$.`
), this._Tq(a, k), `Une primitive s'écrit $F(x) = \\lambda ${ex(k)}$ : saisir $\\lambda$.`);
}
if (tier === 2) {
if (Math.random() < 0.5) {
const a = this.randNonZero(-5, 5); const b = this.randNonZero(-9, 9);
const y0 = this.frac(-b, a);
return this._Tx(this.makeMcq(T, 2, 'Solution constante de $y\' = ay + b$',
'Chercher une solution particulière constante',
`Quelle est la solution constante de l'équation différentielle $y' = ${this.poly([[a, 'y'], [b, '']])}$ ?`,
`$y = ${y0}$`,
[`$y = ${this.frac(b, a)}$`, `$y = ${this.frac(-a, b)}$`, `$y = ${b}$`, `$y = ${-b}$`, `$y = ${a}$`],
'Une fonction constante a une dérivée nulle.',
`Résous $0 = ${this.poly([[a, 'y'], [b, '']])}$.`,
`Si $y$ est constante, $y' = 0$ donc $${this.poly([[a, 'y'], [b, '']])} = 0$, soit $y = ${y0}$.`
), this._Tq(-b, a), 'Saisir la valeur de la constante (entier ou fraction irréductible).');
}
const a = this.randNonZero(-4, 4); const y0 = this.randNonZero(-5, 6);
const ans = this.poly([[y0, ex(a)]]);
const ds = [this.poly([[y0, ex(-a)]]), this.poly([[y0 * a, ex(a)]]), this.poly([[1, ex(a)], [y0 - 1, '']]), this.poly([[a, ex(y0)]]), this.poly([[y0, ex(a === -1 ? -2 : a + 1)]]), this.poly([[y0 + 1, ex(a)]]), this.poly([[y0, ex(a)], [a, '']])];
return this._Tx(this.makeMcq(T, 2, 'Équation $y\' = ay$ avec condition initiale',
'Résoudre $y\' = ay$ et utiliser une condition initiale',
`Déterminer la solution $y$ de l'équation différentielle $y' = ${this.coefStr(a, 'y')}$ vérifiant $y(0) = ${y0}$.`,
`$y(x) = ${ans}$`,
ds.map((d) => `$y(x) = ${d}$`),
'Les solutions de $y\' = ay$ sont les fonctions $x \\mapsto Ce^{ax}$.',
'Détermine $C$ avec $y(0)$.',
`$y(x) = C${ex(a)}$ et $y(0) = C = ${y0}$, donc $y(x) = ${ans}$.`
), [y0, a], 'La solution s\'écrit $y(x) = Ce^{kx}$ : saisir (C ; k).');
}
if (tier === 3) {
if (Math.random() < 0.35) {
const k = this.randInt(1, 5); const b = this.randNonZero(-12, 12); const c = this.randInt(-6, 6);
const L = this.frac(b, k);
if (L === String(c)) return this.gen_TA6(3);
const eqn = `y' = ${this.poly([[-k, 'y'], [b, '']])}`;
return this.makeMcq(T, 3, 'Limite en $+\\infty$ d\'une solution de $y\' = ay + b$',
'Résoudre $y\' = ay + b$ et étudier le comportement de la solution en $+\\infty$',
`Soit $y$ la solution de l'équation différentielle $${eqn}$ vérifiant $y(0) = ${c}$. Déterminer $\\lim_{x \\to +\\infty} y(x)$.`,
`$${L}$`,
(b % k === 0 ? [`$${c}$`, '$0$', '$+\\infty$', `$${this.frac(-b, k)}$`, `$${b}$`]
: [`$${this.frac(-b, k)}$`, `$${this.frac(b, k + 1)}$`, `$${this.frac(b, 2 * k)}$`, `$${this.frac(c * k - b, k)}$`, '$+\\infty$'].filter((x) => !/^\$-?\d+\$$/.test(x)))
.filter((x, i, arr) => x !== `$${L}$` && arr.indexOf(x) === i),
`Les solutions s'écrivent $y(x) = Ce^{${-k === -1 ? '-' : -k}x} + d$ où $d$ est la solution constante.`,
`Comme $${-k} < 0$, $e^{${-k === -1 ? '-' : -k}x}$ tend vers $0$ en $+\\infty$.`,
`La solution constante vérifie $0 = ${this.poly([[-k, 'd'], [b, '']])}$, soit $d = ${L}$. Donc $y(x) = Ce^{${-k === -1 ? '-' : -k}x} ${b / k < 0 ? '-' : '+'} ${this.frac(Math.abs(b), k)}$ avec $C = ${c} ${b / k < 0 ? '+' : '-'} ${this.frac(Math.abs(b), k)}$ (condition initiale). Comme $e^{${-k === -1 ? '-' : -k}x} \\to 0$, $\\lim_{x \\to +\\infty} y(x) = ${L}$, quelle que soit la condition initiale.`
);
}
const a = this.randNonZero(-4, 4); const m = this.randNonZero(-5, 5); const b = -a * m;
let c = this.randInt(-5, 6); if (c === m) c = m + 1;
const K = c - m;
const ans = this.poly([[K, ex(a)], [m, '']]);
const form = Math.random() < 0.5;
const eq = form ? `y' = ${this.poly([[a, 'y'], [b, '']])}` : `${this.poly([[1, "y'"], [-a, 'y']])} = ${b}`;
const ds = [this.poly([[c, ex(a)], [m, '']]), this.poly([[K, ex(a)], [-m, '']]), this.poly([[c + m, ex(a)], [-m, '']]), this.poly([[K, ex(-a)], [m, '']])];
return this._Tx(this.makeMcq(T, 3, 'Équation $y\' = ay + b$ avec condition initiale',
'Résoudre une équation différentielle linéaire du premier ordre',
`Déterminer la solution de l'équation différentielle $${eq}$ vérifiant $y(0) = ${c}$.`,
`$y(x) = ${ans}$`,
ds.map((d) => `$y(x) = ${d}$`),
'Les solutions sont de la forme $y(x) = Ce^{ax} - \\frac{b}{a}$.',
`La solution constante est $y = ${m}$.`,
`${form ? '' : `L'équation s'écrit $y' = ${this.poly([[a, 'y'], [b, '']])}$. `}Les solutions sont $y(x) = ${this.poly([['C', ex(a)], [m, '']])}$. Avec $y(0) = C ${this.formatSign(m)} = ${c}$, on trouve $C = ${K}$, d'où $y(x) = ${ans}$.`
), [K, a, m], 'La solution s\'écrit $y(x) = Ce^{kx} + d$ : saisir (C ; k ; d).');
}
const f = this.randInt(1, 3);
if (f === 1) {
const k = this.randNonZero(-4, 4); const al = this.randNonZero(-4, 4); const be = this.randInt(-4, 4);
const m = -k * al; const p = al - k * be;
const ans = this.poly([[al, 'x'], [be, '']]);
return this._Tx(this.makeMcq(T, 4, 'Solution particulière affine',
'Chercher une solution particulière d\'une forme donnée',
`On considère l'équation différentielle $y' = ${this.poly([[k, 'y'], [m, 'x'], [p, '']])}$. Quelle fonction affine $x \\mapsto \\alpha x + \\beta$ en est solution ?`,
`$y = ${ans}$`,
[`$y = ${this.poly([[-al, 'x'], [be, '']])}$`, `$y = ${this.poly([[al, 'x'], [-be, '']])}$`, `$y = ${this.poly([[m, 'x'], [p, '']])}$`, `$y = ${this.poly([[al, 'x'], [be + 1, '']])}$`, `$y = ${this.poly([[al + 1, 'x'], [be, '']])}$`, `$y = ${this.poly([[al, 'x'], [be - 2, '']])}$`],
'Remplace $y$ par $\\alpha x + \\beta$ et $y\'$ par $\\alpha$.',
'Identifie les coefficients de $x$ et les termes constants.',
`En remplaçant, $\\alpha = ${this.poly([[k, '\\alpha x'], [k, '\\beta'], [m, 'x'], [p, '']])}$ pour tout $x$, d'où $${this.poly([[k, '\\alpha'], [m, '']])} = 0$ et $\\alpha = ${this.poly([[k, '\\beta'], [p, '']])}$. On obtient $\\alpha = ${al}$ et $\\beta = ${be}$ : $y = ${ans}$.`
), [al, be], 'Saisir le couple (α ; β).');
}
if (f === 2) {
const k = this.randNonZero(-3, 3); const b = this.randInt(-4, 4);
let c = this.randInt(1, 9); while (b * b >= 4 * c) c++;
const den = this.poly([[1, 'x^2'], [b, 'x'], [c, '']]);
const num = this.poly([[2 * k, 'x'], [k * b, '']]);
const ans = this.coefStr(k, `\\ln(${den})`);
return this._Tx(this.makeMcq(T, 4, 'Primitive de la forme $\\frac{u\'}{u}$',
'Reconnaître une forme $\\frac{u\'}{u}$',
`Soit $f(x) = \\frac{${num}}{${den}}$ sur $\\mathbb{R}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
`$F(x) = ${ans}$`,
[`$F(x) = ${this.coefStr(2 * k, `\\ln(${den})`)}$`, `$F(x) = \\frac{${k}}{${den}}$`.replace('\\frac{1}{', '\\frac{1}{'), `$F(x) = ${this.coefStr(-k, `\\ln(${den})`)}$`, `$F(x) = \\ln(${num.replace(/^-/, '')})$`].map((s) => s.replace(/\\frac\{-(\d+)\}/, '-\\frac{$1}')),
`Le numérateur est-il proportionnel à la dérivée de $${den}$ ?`,
`$(${den})' = ${this.poly([[2, 'x'], [b, '']])}$ et $${den} > 0$ sur $\\mathbb{R}$.`,
`$f = ${k === 1 ? '' : k === -1 ? '-' : k + ' \\times '}\\frac{u'}{u}$ avec $u(x) = ${den} > 0$, donc $F(x) = ${ans}$ est une primitive de $f$.`
), k, `Une primitive s'écrit $F(x) = \\lambda\\ln(${den})$ : saisir $\\lambda$.`);
}
const k = this.randNonZero(-6, 6); const a = this.randNonZero(-3, 3);
const E = ex(a, 'x^2');
const ans = this.poly([[this.frac(k, 2 * a), E]]);
return this._Tx(this.makeMcq(T, 4, 'Primitive de la forme $u\'e^{u}$',
'Reconnaître une forme $u\'e^{u}$',
`Soit $f(x) = ${this.poly([[k, 'x' + E]])}$ sur $\\mathbb{R}$. Déterminer une primitive $F$ de $f$ sur $\\mathbb{R}$.`,
`$F(x) = ${ans}$`,
[this.poly([[k, E]]), this.poly([[2 * a * k, E]]), this.poly([[this.frac(k, 2), 'x^2' + E]]), this.poly([[this.frac(k, a), E]])].map((d) => `$F(x) = ${d}$`),
'Une primitive de $u\'e^{u}$ est $e^{u}$.',
`Ici $u(x) = ${this.coefStr(a, 'x^2')}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f(x) = ${this.frac(k, 2 * a) === '1' ? '' : this.frac(k, 2 * a) === '-1' ? '-' : this.frac(k, 2 * a) + ' \\times '}(${this.coefStr(2 * a, 'x')})${E}$, donc $F(x) = ${ans}$ (on vérifie $F' = f$).`
), this._Tq(k, 2 * a), `Une primitive s'écrit $F(x) = \\lambda ${E}$ : saisir $\\lambda$.`);
},
_xTA6pv(tier) {
const a = this.randNonZero(-3, 3); const b = this.randInt(-4, 4); const c = this.randInt(-5, 5);
const x1 = this.randChoice([-2, -1, 1, 2]); const y1 = this.randInt(-9, 9);
const G = a * x1 ** 3 + b * x1 ** 2 + c * x1;
const K = y1 - G;
const Gx = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x']]);
return this.makeExact('TA6', tier, 'Primitive prenant une valeur donnée',
'Déterminer la primitive qui vérifie une condition',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $F$ la primitive de $f$ sur $\\mathbb{R}$ telle que $F(${x1}) = ${y1}$. Calculer $F(0)$.`,
String(K),
'Détermine une primitive de $f$, ajoute une constante $K$, puis fixe $K$ grâce à la condition donnée.',
`Les primitives de $f$ sont les fonctions $x \\mapsto ${Gx} + K$.`,
`$F(x) = ${Gx} + K$. $F(${x1}) = ${G} + K = ${y1}$, donc $K = ${K}$. Ainsi $F(0) = K = ${K}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTA6edv(tier) {
const k = this.randChoice([-3, -2, -1, 1, 2, 3]); const C = this.randNonZero(-5, 5); const m = this.randNonZero(-6, 6);
const ex = `e^{${this.coefStr(k, 'x')}}`;
const f = `${this.coefStr(C, ex)} ${m < 0 ? '-' : '+'} ${Math.abs(m)}`;
return this.makeExact('TA6', tier, 'Équation différentielle vérifiée par une fonction',
'Reconnaître l\'équation $y\' = ay + b$ dont une fonction est solution',
`La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$ est solution d'une équation différentielle de la forme $y' = ay + b$, où $a$ et $b$ sont des réels. Déterminer $a$ et $b$.`,
`(${k};${-k * m})`,
'Calcule $f\'(x)$, puis exprime-la en fonction de $f(x)$.',
`$f'(x) = ${this.coefStr(C * k, ex)}$.`,
`$f'(x) = ${this.coefStr(C * k, ex)} = ${this.coefStr(k, `\\left(${f}\\right)`)} - ${this.paren(k)} \\times ${this.paren(m)} = ${this.coefStr(k, 'f(x)')} ${-k * m < 0 ? '-' : '+'} ${Math.abs(k * m)}$. Donc $a = ${k}$ et $b = ${-k * m}$ (identification unique, car $e^{${this.coefStr(k, 'x')}}$ n'est pas constante).`,
{ instruction: 'Saisir la réponse sous la forme (a;b), par exemple (2;-6).' });
},
_xTA6der0(tier) {
const a = this.randNonZero(-4, 4); const b = this.randNonZero(-9, 9);
const eq = `y' = ${this.poly([[a, 'y'], [b, '']])}`;
if (Math.random() < 0.5) {
const y0 = this.randInt(-6, 6);
return this.makeExact('TA6', tier, 'Nombre dérivé d\'une solution sans résoudre l\'équation',
'Exploiter directement une équation différentielle',
`Soit $f$ la solution sur $\\mathbb{R}$ de l'équation différentielle $${eq}$ telle que $f(0) = ${y0}$. Sans résoudre l'équation, calculer $f'(0)$.`,
String(a * y0 + b),
'$f$ est solution : pour tout réel $x$, $f\'(x) = af(x) + b$. Applique cette égalité en $x = 0$.',
`$f'(0) = ${this.paren(a)} \\times f(0) ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
`Comme $f$ est solution, $f'(0) = ${this.paren(a)} \\times ${this.paren(y0)} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${a * y0 + b}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const s = this.randInt(-9, 9);
return this.makeExact('TA6', tier, 'Nombre dérivé d\'une solution sans résoudre l\'équation',
'Exploiter directement une équation différentielle',
`Soit $f$ une solution sur $\\mathbb{R}$ de l'équation différentielle $${eq}$. La tangente à sa courbe au point d'abscisse $0$ a pour coefficient directeur $${s}$. Sans résoudre l'équation, calculer $f(0)$.`,
this._Tq(s - b, a),
'Le coefficient directeur de la tangente en $0$ est $f\'(0)$, et $f\'(0) = af(0) + b$ car $f$ est solution.',
`On a $${s} = ${this.poly([[a, 'f(0)'], [b, '']])}$.`,
`$f'(0) = ${s}$ et $f'(0) = ${this.poly([[a, 'f(0)'], [b, '']])}$, donc $${this.coefStr(a, 'f(0)')} = ${s - b}$ et $f(0) = ${this.frac(s - b, a)}$.`,
{ instruction: this._XQ });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA6: { 1: ['_xTA6pv'], 2: ['_xTA6edv'], 3: ['_xTA6der0'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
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
const replis = (q, m) => {
if (!q || !Array.isArray(q.options)) return q;
const dits = (q.fautes || []).map((f) => f.a), reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = (q.fautes || []).concat(reste.map((a) => ({ a, m })));
return q;
};
const DEDICATED = {
'veto-06'(t, id) {
const fam = pick(t <= 2 ? ['logi', 'logi', 'gomp', 'euler', 'euler'] : ['logi', 'stab', 'stab', 'gomp', 'euler']);
if (fam === 'gomp') {
const r = pick([0.1, 0.2, 0.4, 0.5, 0.8]), K = pick([100, 200, 500, 1000, 5000]);
const quot = `\\dfrac{${K}}{N}`;
if (t <= 2) {
return Q(id, t, 'Modèle de Gompertz : équilibre', 'Déterminer l\'équilibre d\'un modèle de Gompertz',
`Un effectif $N > 0$ suit le modèle de Gompertz $N' = ${D(r)}\\,N\\ln\\left(${quot}\\right)$. Quel est son point d'équilibre sur $]0 ; +\\infty[$ ?`,
`$${K}$`, [`$\\dfrac{${K}}{e}$`, `$${K / 2}$`, `$${D(r)}$`],
'Un point d\'équilibre annule le second membre.',
`Puisque $N > 0$, il faut résoudre $\\ln\\left(${quot}\\right) = 0$.`,
`$\\ln\\left(${quot}\\right) = 0 \\iff ${quot} = 1 \\iff N = ${K}$ : l'équilibre est $${K}$.`, String(K));
}
if (t === 3) {
return Q(id, t, 'Modèle de Gompertz : vitesse maximale', 'Étudier la vitesse de croissance dans un modèle de Gompertz',
`Un effectif suit $N' = \\varphi(N)$ avec $\\varphi(N) = ${D(r)}\\,N\\ln\\left(${quot}\\right)$ sur $]0 ; +\\infty[$. On admet que $\\varphi'(N) = ${D(r)}\\left(\\ln\\left(${quot}\\right) - 1\\right)$.\nPour quelle valeur de $N$ la vitesse de croissance est-elle maximale ?`,
`$\\dfrac{${K}}{e}$`, [[`$${K / 2}$`, 'C\'est la valeur du modèle logistique. Ici, le second membre contient un logarithme : résous $\\varphi\'(N) = 0$.'],
[`$${K}$`, 'Pour cette valeur, le logarithme vaut $\\ln 1 = 0$ : la vitesse est nulle. C\'est l\'équilibre du modèle.'],
[`$\\dfrac{${K}}{e^{2}}$`, `Pour cette valeur, le logarithme vaut $2$, donc $\\varphi'(N) = ${D(r)}$ : la dérivée n'est pas nulle.`]],
'Chercher où $\\varphi\'$ s\'annule, puis étudier son signe.',
`Résoudre $\\ln\\left(${quot}\\right) = 1$.`,
`$\\varphi'(N) > 0 \\iff \\ln\\left(${quot}\\right) > 1 \\iff N < \\dfrac{${K}}{e}$ : $\\varphi$ croît puis décroît, donc elle est maximale pour $N = \\dfrac{${K}}{e}$.`, null);
}
const m = R(1, 6), j = R(1, 3), s = pick([1, -1]);
const sfrac = (p, q) => (p < 0 ? '-' : '') + fracTex(Math.abs(p), q);
const z0 = s * m, den = 2 ** j;
return Q(id, t, 'Modèle de Gompertz : étude guidée', 'Résoudre un modèle de Gompertz à l\'aide d\'une fonction auxiliaire',
`Un effectif vérifie $N' = (\\ln 2)\\,N\\ln\\left(${quot}\\right)$, avec $N(0) = ${K}\\,e^{${z0}}$. On pose $z = \\ln\\left(\\dfrac{N}{${K}}\\right)$.\nÉtablir que $z' = -(\\ln 2)z$, puis calculer $z(${j})$.`,
`$${sfrac(z0, den)}$`, [`$${z0}$`, `$${sfrac(-z0, den)}$`, `$${sfrac(z0, 2 * den)}$`, `$${z0 * den}$`],
'Dériver $z$ : on a $z\' = \\dfrac{N\'}{N}$ ; exprimer ensuite le second membre à l\'aide de $z$.',
`Les solutions de $z' = -(\\ln 2)z$ sont $z(t) = z(0)e^{-t\\ln 2}$, avec $z(0) = ${z0}$.`,
`$z' = \\dfrac{N'}{N} = (\\ln 2)\\ln\\left(${quot}\\right) = -(\\ln 2)z$, donc $z(t) = z(0) \\times 2^{-t}$ avec $z(0) = ${z0}$. D'où $z(${j}) = \\dfrac{${z0}}{${den}} = ${sfrac(z0, den)}$. Comme $z(t) \\to 0$, $N(t) \\to ${K}$.`,
fracInput(z0, den));
}
if (fam === 'euler') {
if (t >= 3 && Math.random() < 0.4) {
const r = R(1, 3), K = pick([10, 20, 50, 100]);
return Q(id, t, 'Programmer la méthode d\'Euler', 'Programmer la méthode d\'Euler',
`On souhaite programmer la méthode d'Euler $y_{n+1} = y_n + h\\,F(y_n)$ pour l'équation $y' = ${r === 1 ? '' : r}y\\left(1 - \\dfrac{y}{${K}}\\right)$.\n\`\`\`python\ndef F(y):\n    return ${r === 1 ? '' : r + ' * '}y * (1 - y / ${K})\n\ndef euler(y0, h, n):\n    y = y0\n    for k in range(n):\n        # ligne à compléter\n    return y\n\`\`\`\nQuelle ligne faut-il écrire dans la boucle ?`,
'`y = y + h * F(y)`', [['`y = h * F(y)`', 'Cette ligne ne garde que l\'accroissement : que devient la valeur précédente $y_n$ ?'],
['`y = y + F(y)`', 'Compare avec la relation de récurrence : le pas $h$ n\'apparaît pas dans cette ligne.'],
['`y = y + h * y`', 'La pente utilisée ici est $y_n$. Dans l\'équation $y\' = F(y)$, que vaut la pente au point $y_n$ ?']],
'Traduire la relation de récurrence : la nouvelle valeur dépend de l\'ancienne, du pas et de $F$.',
'À droite du signe `=`, `y` désigne la valeur $y_n$.',
'Dans la boucle, `y` vaut $y_n$ avant l\'affectation et $y_{n+1}$ après. La relation s\'écrit donc `y = y + h * F(y)`.', null);
}
const twoSteps = t === 2 || t === 4;
const h = pick(t <= 2 ? [0.1, 0.2, 0.5] : [0.1, 0.2, 0.25, 0.5]);
let F, Fx, Ftex, y0;
if (t <= 2) {
const a = pick([-2, -1, 1, 2, 3].filter((v) => rd(1 + v * h, 8) !== 0)), b = R(-3, 3);
do { y0 = R(0, 4); } while (a * y0 + b === 0);
Fx = (y) => a * y + b;
F = (y) => rd(Fx(y), 8);
const ay = a === 1 ? 'y' : a === -1 ? '-y' : `${a}y`;
Ftex = b === 0 ? ay : `${ay} ${b < 0 ? '- ' + -b : '+ ' + b}`;
} else {
const r = pick([0.5, 1, 2]), K = pick([10, 20, 50, 100]);
y0 = K / pick([2, 4, 5, 10]);
Fx = (y) => r * y * (1 - y / K);
F = (y) => rd(Fx(y), 8);
Ftex = `${r === 1 ? '' : D(r) + '\\,'}y\\left(1 - \\dfrac{y}{${K}}\\right)`;
}
const f0 = F(y0), y1 = rd(y0 + h * f0, 8), f1 = F(y1), y2 = rd(y1 + h * f1, 8);
const f0x = Fx(y0), y1x = y0 + h * f0x, f1x = Fx(y1x), y2x = y1x + h * f1x;
const eg = (x, d) => (Math.abs(x - rd(x, d)) < 1e-10 ? '=' : '\\approx');
const rounded = t >= 3 && twoSteps;
const shown = (x) => D(rounded ? rd(x, 2) : x, rounded ? 2 : 6);
const facteur = (x, d) => (x < 0 ? `(${D(x, d)})` : D(x, d));
const ans = twoSteps ? y2 : y1;
const stmt = `On approche la solution de $y' = F(y)$, avec $F(y) = ${Ftex}$ et $y(0) = ${D(y0)}$, par la méthode d'Euler de pas $h = ${D(h)}$, rappelée ici : $y_{n+1} = y_n + h\\,F(y_n)$, $y_0 = ${D(y0)}$.\nCalculer $y_{${twoSteps ? 2 : 1}}$${rounded ? ' (arrondir au centième)' : ''}.`;
const dis = twoSteps
? [`$${shown(y1)}$`, `$${shown(y0 + 2 * h * f0)}$`, `$${shown(y1 + f1)}$`, `$${shown(y0 + f0 + f1)}$`]
: [`$${shown(y0 + f0)}$`, `$${shown(h * f0)}$`, `$${shown(y0 - h * f0)}$`];
const sol = twoSteps
? `$F(${D(y0)}) ${eg(f0x, 6)} ${D(f0, 6)}$, donc $y_1 = ${D(y0)} + ${D(h)} \\times ${facteur(f0, 6)} ${eg(y1x, 6)} ${D(y1, 6)}$. Puis $F(${D(y1, 6)}) ${eg(f1x, 8)} ${D(f1, 8)}$, donc $y_2 ${eg(f1x, 8)} ${D(y1, 6)} + ${D(h)} \\times ${facteur(f1, 8)} ${eg(y2x, 8)} ${D(y2, 8)}$${rounded ? `, soit environ $${shown(y2)}$` : ''}.`
: `$F(${D(y0)}) ${eg(f0x, 6)} ${D(f0, 6)}$, donc $y_1 = ${D(y0)} + ${D(h)} \\times ${facteur(f0, 6)} ${eg(y1x, 6)} ${D(y1, 6)}$.`;
return Q(id, t, 'Méthode d\'Euler', 'Appliquer la méthode d\'Euler',
stmt, `$${shown(ans)}$`, dis,
'Appliquer $y_{n+1} = y_n + h\\,F(y_n)$ en partant de $y_0$.',
twoSteps ? `Le premier pas donne $y_1 = ${D(y1, 6)}$ ; recommencer à partir de cette valeur.` : `Calculer d'abord $F(${D(y0)}) = ${D(f0, 6)}$.`,
sol, inp(rounded ? rd(ans, 2) : ans, 6), rounded ? undefined : 'Saisir la valeur décimale exacte (virgule décimale), par exemple 3,14.');
}
if (fam === 'logi') {
const r = pick([0.2, 0.5, 0.8, 1.2, 2]), K = pick([100, 200, 500, 1000, 5000]);
const askK = Math.random() < 0.5;
if (askK) {
return replis(Q(id, t, 'Modèle logistique : équilibres', 'Déterminer les points d\'équilibre d\'une équation autonome',
`Une population de bactéries (en milliers) vérifie $y' = ${D(r)}\\,y\\left(1 - \\dfrac{y}{${K}}\\right)$. Quel est le point d'équilibre non nul de cette équation ?`,
`$${K}$`, [[`$${D(r)}$`, 'C\'est le taux de croissance du modèle. Remplace $y$ par ce nombre : le second membre est-il nul ?'],
[`$${K / 2}$`, 'Pour cette valeur, la vitesse de croissance est maximale. Que doit valoir $y\'$ à l\'équilibre ?'],
[`$${D(rd(K * r))}$`, 'Remplace $y$ par ce nombre dans le second membre : l\'un des facteurs est-il nul ?']],
'Un point d\'équilibre est une valeur $y^*$ telle que $f(y^*) = 0$, la fonction constante $y^*$ étant alors solution.',
'Le produit est nul si et seulement si l\'un des facteurs est nul.',
`$${D(r)}\\,y\\left(1 - \\dfrac{y}{${K}}\\right) = 0 \\iff y = 0$ ou $y = ${K}$ : l'équilibre non nul est la capacité d'accueil $K = ${K}$.`, String(K)),
'Remplace $y$ par ce nombre dans le second membre : l\'un des facteurs est-il nul ?');
}
const y0 = pick([K / 10, K / 5, K / 4]);
const v = rd(r * y0 * (1 - y0 / K));
return Q(id, t, 'Modèle logistique : vitesse de croissance', 'Exploiter une équation différentielle autonome',
`Une population (en milliers d'individus) vérifie $y' = ${D(r)}\\,y\\left(1 - \\dfrac{y}{${K}}\\right)$. Quelle est sa vitesse de croissance $y'$ lorsque $y = ${D(y0)}$ ?`,
`$${D(v)}$`, [`$${D(rd(r * y0))}$`, `$${D(rd(r * (1 - y0 / K)))}$`, `$${D(rd(r * y0 * y0 / K))}$`],
'Remplacer $y$ par sa valeur dans le second membre.',
`Calculer d'abord $1 - \\dfrac{${D(y0)}}{${K}} = ${D(rd(1 - y0 / K))}$.`,
`$y' = ${D(r)} \\times ${D(y0)} \\times ${D(rd(1 - y0 / K))} = ${D(v)}$ milliers d'individus par unité de temps.`, inp(v));
}
const a = R(-4, 2), b = a + R(1, 5), c = pick([1, 2, -1, -2, 3]);
const askStable = c > 0 ? a : b;
const other = askStable === a ? b : a;
const fac = (r) => (r === 0 ? 'y' : `(y ${r < 0 ? '+ ' + -r : '- ' + r})`);
const [fa1, fa2] = b === 0 ? [fac(b), fac(a)] : [fac(a), fac(b)];
const poly = `${c === 1 ? '' : c === -1 ? '-' : c}${fa1}${fa2}`;
const outs = c > 0 ? 'positive' : 'négative', ins = c > 0 ? 'négative' : 'positive';
return Q(id, t, 'Stabilité d\'un équilibre', 'Étudier la stabilité des points d\'équilibre d\'une équation autonome',
`On considère l'équation autonome $y' = f(y)$ avec $f(y) = ${poly}$. Ses points d'équilibre sont $${a}$ et $${b}$. On admet qu'une solution croît là où $f > 0$ et décroît là où $f < 0$. Lequel de ces équilibres est stable (les solutions partant près de lui s'en rapprochent) ?`,
`$${askStable}$`, [[`$${other}$`, `Étudie le signe de $f$ juste en dessous et juste au-dessus de $${other}$ : les solutions s'en rapprochent-elles, ou s'en éloignent-elles ?`],
['Les deux', `Entre les deux équilibres, $f$ garde un signe constant : les solutions y varient toutes dans le même sens. Peuvent-elles se rapprocher des deux équilibres ?`],
['Aucun', `Entre les deux équilibres, $f$ garde un signe constant : une solution qui part de là croît ou décroît. De quel équilibre se rapproche-t-elle ?`]],
'Étudier le signe de $f$ de part et d\'autre de chaque équilibre : les solutions se rapprochent d\'un équilibre si elles croissent juste en dessous et décroissent juste au-dessus.',
`$f$ est un polynôme du second degré de coefficient dominant $${c}$ : il a le signe de ce coefficient à l'extérieur de ses racines.`,
`$f$ est ${outs} à l'extérieur de $[${a} ; ${b}]$ et ${ins} sur $]${a} ; ${b}[$. Juste en dessous de $${askStable}$, $f > 0$ et les solutions croissent ; juste au-dessus, $f < 0$ et elles décroissent : elles se rapprochent de $${askStable}$, qui est stable. Autour de $${other}$, elles s'en éloignent : $${other}$ est instable.`, null);
}
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function fracInput(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; }
function constantesAutonome(t, id) {
let a, b;
do { a = R(-5, 5); b = R(-5, 5); } while (a >= b || a === -b);
const c = pick([1, 2, 3, -1, -2]);
const fac = (x) => (x === 0 ? 'y' : `(y ${x < 0 ? '+' : '-'} ${Math.abs(x)})`);
const prod = `${c === 1 ? '' : c === -1 ? '-' : c}${b === 0 ? fac(b) + fac(a) : fac(a) + fac(b)}`;
return Q(id, t, 'Solutions constantes d\'une équation autonome', 'Trouver les points d\'équilibre d\'une équation $y\' = F(y)$',
`Quelles sont les solutions constantes sur $\\mathbb{R}$ de l'équation autonome $y' = ${prod}$ ?`,
`$y = ${a}$ et $y = ${b}$`,
[`$y = ${-b}$ et $y = ${-a}$`, `$y = ${a}$ uniquement`, `$y = ${b}$ uniquement`],
'Une fonction constante a une dérivée nulle : le second membre doit donc être nul.',
'Un produit est nul si et seulement si l\'un de ses facteurs est nul.',
`Si $y$ est constante, alors $y' = 0$, et l'équation s'écrit $${prod} = 0$. Ce produit est nul si et seulement si $y = ${a}$ ou $y = ${b}$. Réciproquement, ces deux fonctions constantes sont bien solutions.`, null);
}
function demiSaturation(t, id) {
const q = pick([2, 3, 4, 5, 7, 9, 19]), y0 = pick([10, 20, 50, 100]), K = y0 * (q + 1), r = pick([2, 3, 4, 5]);
const E = (x) => (x >= 10000 ? String(x).replace(/\B(?=(\d{3})+$)/g, '\\,') : String(x));
return Q(id, t, 'Modèle logistique : temps de demi-saturation', 'Étudier un modèle logistique avec le changement $z = \\dfrac{1}{y}$',
`Une population vérifie $y' = ${r}y\\left(1 - \\dfrac{y}{${E(K)}}\\right)$, avec $y(0) = ${y0}$. On admet que $y(t) > 0$ pour tout $t \\geq 0$ et on pose $z = \\dfrac{1}{y}$.\n1. Montrer que $z' = -${r}z + \\dfrac{${r}}{${E(K)}}$.\n2. En déduire $z(t)$, puis l'instant $T$ où $y(T) = ${E(K / 2)}$, la moitié de l'effectif limite. On l'écrira $T = \\dfrac{\\ln q}{${r}}$, avec $q$ entier. Que vaut $q$ ?`,
`$${q}$`, [`$${q + 1}$`, `$${2 * q}$`, `$${q * q}$`, `$${q - 1}$`].filter((x) => x !== '$1$'),
'$z\' = -\\dfrac{y\'}{y^{2}}$ : remplace $y\'$ par son expression, puis fais apparaître $\\dfrac{1}{y}$.',
`L'équation $z' = -${r}z + \\dfrac{${r}}{${E(K)}}$ a pour solution constante $\\dfrac{1}{${E(K)}}$, donc $z(t) = \\dfrac{1}{${E(K)}} + Ce^{-${r}t}$ ; la valeur de $C$ vient de $z(0) = \\dfrac{1}{${y0}}$.`,
`1. $z' = -\\dfrac{y'}{y^{2}} = -\\dfrac{${r}}{y}\\left(1 - \\dfrac{y}{${E(K)}}\\right) = -${r}z + \\dfrac{${r}}{${E(K)}}$.\n2. $z(t) = \\dfrac{1}{${E(K)}} + Ce^{-${r}t}$ avec $C = \\dfrac{1}{${y0}} - \\dfrac{1}{${E(K)}} = \\dfrac{${q}}{${E(K)}}$. L'égalité $y(T) = ${E(K / 2)}$ équivaut à $z(T) = \\dfrac{2}{${E(K)}}$, soit $${q}e^{-${r}T} = 1$. Donc $e^{${r}T} = ${q}$, $T = \\dfrac{\\ln ${q}}{${r}}$ et $q = ${q}$.`, String(q));
}
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {
'veto-06': {
'Second membre exponentiel (ordre 2)': (q) => {
q.hint2 = 'Remplace dans l\'équation, puis mets $A$ et l\'exponentielle en facteur : il reste une équation du premier degré en $A$.';
return remplacer(q, /Avec \$\\chi\(r\) = [^$]*\$, on obtient \$A \\, \\chi\((-?\d+)\) = (-?\d+)\$ et \$\\chi\(-?\d+\) = (-?\d+)\$/, (m, k, c, d) => `Pour cette fonction, $y_p' = ${k === '1' ? '' : k === '-1' ? '-' : k}y_p$ et $y_p'' = ${k * k === 1 ? '' : k * k}y_p$. En remplaçant, le premier membre vaut $${d === '1' ? '' : d === '-1' ? '-' : d}y_p$ : il faut $${d === '1' ? '' : d === '-1' ? '-' : d}A = ${c}$`);
},
'Second membre résonant (racine simple)': (q) => {
const m = q.solution.match(/\\chi'\((-?\d+)\) = (-?\d+)\$/), c = (q.hint2.match(/ = (-?\d+)\$ où/) || [])[1];
if (!m || c === undefined) return q;
const k = Number(m[1]), d = Number(m[2]);
const co = (x, s) => (x === 1 ? s : x === -1 ? `-${s}` : `${x}${s}`);
const e = k === 0 ? '' : `e^{${co(k, 't')}}`;
q.hint2 = 'Calcule $y_p\'$ et $y_p\'\'$ avec la dérivée d\'un produit, puis remplace : les termes en $t$ s\'éliminent.';
const der = k === 0 ? '$y_p\' = A$ et $y_p\'\' = 0$' : `$y_p' = A(1 ${k < 0 ? '-' : '+'} ${co(Math.abs(k), 't')})${e}$ et $y_p'' = A(${2 * k} ${'+'} ${co(k * k, 't')})${e}$`;
q.solution = `${der}. En remplaçant dans l'équation, les termes en $t$ s'éliminent, car $${k}$ est racine de l'équation caractéristique. Il reste $${co(d, 'A')}${e} = ${k === 0 ? c : co(Number(c), e)}$` + q.solution.slice(q.solution.lastIndexOf(', donc'));
return q;
}
}
};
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
'veto-06': { 'Solutions constantes d\'une équation à variables séparables': constantesAutonome, 'Équation logistique : temps de demi-saturation': demiSaturation }
};
const SOURCES = {
'veto-06': { sup: ['L2-EDO', 'capes-01'], lyc: ['TA6'] }
};
const EXCLUDED = {
'veto-06': /solution maximale|intervalle maximal|unicité(?![a-zà-ÿ])/i
};
const AUTORISES = {
'veto-06': [
'Équation $y\' = ay$ avec condition initiale', 'Équation $y\' = ay + b$ avec condition initiale',
'Équation caractéristique d\'une EDO d\'ordre 2', 'Équation linéaire d\'ordre 1 à second membre constant',
'Équation linéaire d\'ordre 2 à coefficients constants', 'Équation linéaire homogène d\'ordre 1',
'Équation logistique : temps de demi-saturation', 'Limite en $+\\infty$ d\'une solution de $y\' = ay + b$', 'Oscillateur forcé hors résonance',
'Problème de Cauchy d\'ordre 1 à second membre constant', 'Problème de Cauchy d\'ordre 2', 'Racines caractéristiques complexes',
'Résonance d\'un oscillateur non amorti', 'Second membre exponentiel (ordre 2)', 'Second membre résonant (racine simple)',
'Solution constante de $y\' + ay = b$', 'Solution constante de $y\' = ay + b$', 'Solution particulière constante (ordre 2)',
'Solution particulière polynomiale', 'Solutions constantes d\'une équation à variables séparables'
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
const DED_WEIGHT = {};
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
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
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
const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
let b = '';
for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
};
const ex06 = (c, v = 'x') => `e^{${co(c)}${v}}`;
const retrouverEquation06 = () => {
const a = rnd(1, 6) * pick([1, 1, -1]), c = rnd(-6, 8, [0]), l = rnd(-5, 6, [0]);
return exo({
title: 'Retrouver l\'équation à partir d\'une solution', skill: 'Vérifier qu\'une fonction est solution',
statement: r`La fonction $y(x) = ${co(l)}${ex06(-a)} ${pm(c)}$ est solution sur $\mathbb{R}$ d'une équation $y' + ay = b$, avec $a$ et $b$ constants.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${a * c})`, placeholder: '(a ; b)',
hint1: r`Calcule $y'$, puis $y' + ay$. Que faut-il pour que l'exponentielle disparaisse ?`, hint2: r`Les solutions de $y' + ay = b$ sont $x \mapsto \lambda e^{-ax} + \dfrac{b}{a}$. Compare avec $y$.`,
solution: r`$y'(x) = ${co(-a * l)}${ex06(-a)}$. L'exponentielle disparaît dans $y' + ay$ si $a = ${a}$.

Il reste alors $b = ${a} \times ${par(c)} = ${a * c}$.

L'équation est $y' ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}y = ${a * c}$ : la constante $${c}$ en est la solution d'équilibre.`
});
};
const penteSolution06 = () => {
const x = rnd(-2, 3, [0]), y = rnd(-4, 5, [0]), t = pick([0, 1, 2]), a = rnd(2, 5), b = rnd(-6, 6, [0]);
const [eq, v, calc] = [
[r`y' + ${a}xy = ${b}`, b - a * x * y, r`${b} - ${a} \times ${par(x)} \times ${par(y)}`],
[r`y' = ${a}y - x^2`, a * y - x * x, r`${a} \times ${par(y)} - ${par(x)}^2`],
[r`y' - xy = ${a}x`, a * x + x * y, r`${a} \times ${par(x)} + ${par(x)} \times ${par(y)}`]
][t];
return exo({
title: 'Pente d\'une courbe solution', skill: 'Lire la dérivée dans une équation différentielle',
statement: r`Une solution $y$ de l'équation $${eq}$ vérifie $y(${x}) = ${y}$. **Quel est le coefficient directeur de la tangente à sa courbe au point d'abscisse $${x}$ ?**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Il est inutile de résoudre l'équation.`, hint2: r`Le coefficient directeur est $y'(${x})$. L'équation permet de le calculer à partir de $x = ${x}$ et $y = ${y}$.`,
solution: r`Le coefficient directeur est $y'(${x})$. On isole $y'$ dans l'équation, puis on remplace $x$ par $${x}$ et $y(${x})$ par $${y}$ :

$y'(${x}) = ${calc} = ${v}$.

La méthode d'Euler utilise exactement cette idée : à chaque pas, elle suit la tangente donnée par l'équation.`
});
};
const demiVie06 = () => {
const T = pick([2, 3, 4, 6, 8, 12]), n = rnd(2, 5), q = rnd(1, 9), C0 = q * 2 ** n, quoi = pick(['C', 't']);
return exo({
title: 'Demi-vie d\'un médicament', skill: 'Utiliser une décroissance exponentielle',
statement: r`La concentration d'un médicament vérifie $C'(t) = -kC(t)$. Sa demi-vie est de $${T}$ heures : c'est le temps nécessaire pour que $C$ soit divisée par $2$. Au départ, $C(0) = ${C0}$ mg/L.

**${quoi === 'C' ? r`Quelle est la concentration, en mg/L, au bout de $${n * T}$ heures ?` : r`Au bout de combien d'heures la concentration est-elle de $${q}$ mg/L ?`}**`, answer: String(quoi === 'C' ? q : n * T), placeholder: 'Un entier',
hint1: r`${quoi === 'C' ? r`Combien de demi-vies y a-t-il dans $${n * T}$ heures ?` : r`Combien de fois faut-il diviser $${C0}$ par $2$ pour obtenir $${q}$ ?`}`, hint2: r`$C(t) = C(0)e^{-kt}$ : au bout de $n$ demi-vies, $C$ est divisée par $2^n$.`,
solution: quoi === 'C' ? r`$${n * T}$ heures représentent $\dfrac{${n * T}}{${T}} = ${n}$ demi-vies. La concentration est divisée par $2^{${n}} = ${2 ** n}$.

$C(${n * T}) = \dfrac{${C0}}{${2 ** n}} = ${q}$ mg/L. Il n'est pas nécessaire de calculer $k = \dfrac{\ln 2}{${T}}$.` : r`$\dfrac{${C0}}{${q}} = ${2 ** n} = 2^{${n}}$ : il faut $${n}$ demi-vies.

La durée est $${n} \times ${T} = ${n * T}$ heures. Il n'est pas nécessaire de calculer $k = \dfrac{\ln 2}{${T}}$.`
});
};
const figureEquilibre06 = (tier) => {
let y, z, y0, but, ok = false;
while (!ok) {
z = pick([[1, 4], [2, 5], [1, 5], [2, 4], [1, 3, 5], [0, 3], [0, 4], [1, 4, 6]]); let s = pick([1, -1]);
y = suite(7, (i) => { if (z.includes(i)) { if (i > 0) s = -s; return 0; } return s * rnd(1, 3); }); y0 = pick(suite(7).filter((i) => !z.includes(i)));
const S = y[y0]; but = S > 0 ? z.find((v) => v > y0) : [...z].reverse().find((v) => v < y0); ok = but !== undefined;
}
const g = repere(0, 6, -3, 3, 44, 36), fig = svg(g.w, g.h, `Courbe de F en fonction de y, pour y entre 0 et 6 : ligne brisée joignant les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}`, g.b + trace(y.map((v, i) => [g.X(i), g.Y(v)])) + z.map((i) => dot(g.X(i), g.Y(0), RED, 4.5)).join('') + T(g.X(6) - 2, g.Y(0) - 8, 'y', { s: 15 }) + T(g.X(0) + 24, g.Y(3) + 14, 'F(y)', { s: 15, c: BLUE }));
const nStable = z.filter((i) => (i === 0 || y[i - 1] > 0) && (i === 6 || y[i + 1] < 0)), quoi = tier === 1 || nStable.length !== 1 || Math.random() < 0.6 ? 'lim' : 'stable';
return exo({
title: 'Lire l\'évolution d\'une solution sur la courbe de F', skill: 'Lire le signe de F(y) pour y\' = F(y)',
statement: r`Une population $y(t)$ (en milliers) vérifie $y' = F(y)$. Voici la courbe de $F$.${fig}${quoi === 'lim' ? r`Au départ, $y(0) = ${y0}$. On admet que $y$ reste entre deux équilibres voisins, ou du même côté d'un équilibre. **Vers quelle valeur $y(t)$ tend-elle ?**` : r`**Quel est l'équilibre stable ?** Les solutions voisines s'en rapprochent, des deux côtés.`}`, answer: String(quoi === 'lim' ? but : nStable[0]), placeholder: 'Un entier',
hint1: r`Les équilibres sont les valeurs de $y$ où $F(y) = 0$. ${quoi === 'lim' ? r`Lis ensuite le signe de $F(${y0})$.` : 'Regarde le signe de $F$ de chaque côté.'}`, hint2: r`Si $F(y) > 0$, alors $y' > 0$ : la solution croît. Si $F(y) < 0$, elle décroît.`,
solution: r`Les équilibres sont les zéros de $F$ : $${z.join('$, $')}$.

${quoi === 'lim' ? r`$F(${y0}) = ${y[y0]} ${y[y0] > 0 ? '>' : '<'} 0$ : la solution ${y[y0] > 0 ? 'croît' : 'décroît'} et se rapproche de l'équilibre voisin, $${but}$. Elle garde le même sens de variation, car $F$ ne change pas de signe entre $${Math.min(y0, but)}$ et $${Math.max(y0, but)}$. Donc $y(t) \to ${but}$.` : r`Autour de $${nStable[0]}$, $F$ est positive ${nStable[0] === 0 ? '' : 'à gauche (la solution croît) et '}négative à droite (la solution décroît) : les solutions se rapprochent de $${nStable[0]}$.

Autour de l'autre équilibre, elles s'éloignent.`.replace(/est positive négative/, 'est négative').replace('Autour de l\'autre équilibre, elles s\'éloignent.', z.length > 2 ? 'Autour des autres équilibres, elles s\'éloignent.' : 'Autour de l\'autre équilibre, elles s\'éloignent.')}`
});
};
const combiner06 = () => {
const p = rnd(2, 6) * pick([1, -1]), H = Math.random() < 0.4, eq = pick([r`y' + 2xy = \cos x`, r`y' + \dfrac{y}{x} = 3`, r`y' - 3y = x^2`, r`y'' + y' + 4y = e^t`, r`y'' + 9y = 2`]), k = H ? -p : 1 - p;
return exo({
title: 'Combiner deux solutions', skill: 'Utiliser la linéarité de l\'équation',
statement: r`$u$ et $v$ sont deux solutions distinctes de l'équation $(E)$ : $${eq}$.

**Pour quelle valeur de $k$ la fonction $${co(p)}u + kv$ est-elle solution de ${H ? r`l'équation homogène $(H)$ associée` : r`$(E)$`} ?**`, answer: String(k), placeholder: 'Un entier',
hint1: r`Remplace l'inconnue par $${co(p)}u + kv$ dans le membre de gauche. Il est linéaire.`, hint2: r`Le membre de gauche devient $(${p} + k)$ fois le second membre de $(E)$. ${H ? 'Il doit être nul.' : 'Il doit être égal à ce second membre.'}`,
solution: r`On note $f$ le second membre de $(E)$. Le membre de gauche est linéaire : avec $${co(p)}u + kv$, il vaut $${co(p)}f + kf = (${p} + k)f$.

${H ? r`Pour une solution de $(H)$, il faut $(${p} + k)f = 0$. Comme $f$ n'est pas nulle, $k = ${k}$.

On retrouve un résultat du cours : la différence $u - v$ est solution de $(H)$, et tous ses multiples aussi.` : r`Pour une solution de $(E)$, il faut $(${p} + k)f = f$, donc $${p} + k = 1$ et $k = ${k}$.

Attention : la somme $u + v$, elle, n'est pas solution de $(E)$.`}`
});
};
const homogeneVariable06 = () => {
const n = rnd(1, 3), s = pick([1, -1]), x1 = pick([2, 3, 2]), q = rnd(1, 9), c = s > 0 ? q * x1 ** n : q, v = s > 0 ? q : q * x1 ** n;
return exo({
title: 'Coefficient en 1/x', skill: 'Résoudre une équation homogène à coefficient variable',
statement: r`Sur $]0 ; +\infty[$, une fonction $y$ vérifie $y' ${s > 0 ? '+' : '-'} \dfrac{${n}}{x}\,y = 0$ et $y(1) = ${c}$. **Calcule $y(${x1})$.**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Les solutions sont $\lambda e^{-A(x)}$, avec $A$ une primitive de $x \mapsto ${s > 0 ? '' : '-'}\dfrac{${n}}{x}$.`, hint2: r`$A(x) = ${s > 0 ? '' : '-'}${n === 1 ? '' : n}\ln x$, et $e^{${s > 0 ? '-' : ''}${n === 1 ? '' : n}\ln x} = ${s > 0 ? r`\dfrac{1}{x${n > 1 ? `^${n}` : ''}}` : `x${n > 1 ? `^${n}` : ''}`}$.`,
solution: r`Une primitive de $${s > 0 ? '' : '-'}\dfrac{${n}}{x}$ sur $]0 ; +\infty[$ est $A(x) = ${s > 0 ? '' : '-'}${n === 1 ? '' : n}\ln x$.

Donc $y(x) = \lambda e^{-A(x)} = ${s > 0 ? r`\dfrac{\lambda}{x${n > 1 ? `^${n}` : ''}}` : r`\lambda x${n > 1 ? `^${n}` : ''}`}$. La condition $y(1) = ${c}$ donne $\lambda = ${c}$.

$y(${x1}) = ${s > 0 ? r`\dfrac{${c}}{${x1 ** n}}` : r`${c} \times ${x1 ** n}`} = ${v}$. C'est une fonction puissance, pas une exponentielle.`
});
};
const euler06 = () => {
const [a, h, m] = pick([[1, 0.5, 1.5], [2, 0.5, 2], [4, 0.25, 2], [0.5, 1, 1.5], [1, 1, 2]]), y0 = m === 1.5 ? pick([16, 32, 48]) : pick([3, 5, 7, 10]), k = rnd(3, 4), u = [y0]; while (u.length <= k) u.push(u[u.length - 1] * m);
const M = rnd(Math.floor(u[k - 1]) + 1, Math.floor(u[k])), quoi = pick(['n', 't']);
return exo({
title: 'Programme : Euler jusqu\'à un seuil', skill: 'Exécuter la méthode d\'Euler avec une boucle while',
statement: `Ce programme approche, par la méthode d'Euler, la solution de $y' = ${co(a).replace('.', '{,}')}y$.${code(['def F(y):', `    return ${a === 1 ? 'y' : `${a} * y`}`, '', 'def euler(y, h, M):', '    n = 0', '    while y < M:', '        y = y + h * F(y)', '        n = n + 1', `    return ${quoi === 'n' ? 'n' : 'n * h'}`])}**Que renvoie \`euler(${y0}, ${h}, ${M})\` ?**${quoi === 't' ? DEC : ''}`, answer: txt(quoi === 'n' ? k : k * h), placeholder: 'Un nombre',
hint1: 'Calcule les valeurs successives de y, une par tour de boucle.', hint2: r`À chaque tour, $y$ devient $y + ${nb(h)} \times ${a === 1 ? '' : nb(a)}y = ${nb(m)}y$.`,
solution: r`À chaque tour, $y$ est multiplié par $1 + ${nb(a * h)} = ${nb(m)}$ :

${u.map((x, i) => r`• après ${i} tour${i > 1 ? 's' : ''} : $y = ${nb(x)}$${x >= M ? r`, et $${nb(x)} \ge ${M}$ : la boucle s'arrête` : ''}`).join(' ;\n')}.

${quoi === 'n' ? r`Le programme renvoie le nombre de pas, $${k}$.` : r`Le programme renvoie $n \times h = ${k} \times ${nb(h)} = ${nb(k * h)}$ : c'est l'instant où la valeur approchée atteint $${M}$.`}`
});
};
const trigo06 = (tier) => {
const cs = pick(['cos', 'sin']); let p, q, w, b = 0, c = 0;
if (tier === 3) { p = rnd(1, 4); w = rnd(1, 3); q = w; } else do { w = rnd(1, 3); b = rnd(1, 3); c = rnd(1, 8); p = c - w * w; q = b * w; } while (!p || p * p + q * q > 60);
const k = pick([1, 1, 2]), F = k * (p * p + q * q), A = cs === 'cos' ? k * p : -k * q, B = cs === 'cos' ? k * q : k * p, wt = `${co(w)}t`, lhs = tier === 3 ? `y' + ${co(p)}y` : `y'' + ${co(b)}y' + ${co(c)}y`;
return exo({
title: 'Solution particulière sinusoïdale', skill: 'Identifier les coefficients d\'un cosinus et d\'un sinus',
statement: r`L'équation $${lhs} = ${F}\\${cs}(${wt})$ a une solution de la forme $A\cos(${wt}) + B\sin(${wt})$. **Donne le couple $(A ; B)$.**${COUPLE}`.replace(/\\\\(cos|sin)/g, '\\$1'), answer: `(${A} ; ${B})`, placeholder: '(A ; B)',
hint1: r`Dérive la forme proposée${tier === 3 ? '' : ' deux fois'}, puis remplace dans l'équation.`, hint2: r`Regroupe les cosinus et les sinus : tu obtiens un système de deux équations d'inconnues $A$ et $B$.`,
solution: tier === 3 ? r`$y' = -${co(w)}A\sin(${wt}) + ${co(w)}B\cos(${wt})$. En remplaçant :

• coefficient de $\cos(${wt})$ : $${co(p)}A + ${co(w)}B = ${cs === 'cos' ? F : 0}$ ;
• coefficient de $\sin(${wt})$ : $-${co(w)}A + ${co(p)}B = ${cs === 'cos' ? 0 : F}$.

La résolution donne $A = ${A}$ et $B = ${B}$. **Contrôle.** $${p} \times ${par(A)} ${pm(w)} \times ${par(B)} = ${p * A + w * B}$.

Il faut garder les deux termes, même si le second membre n'en contient qu'un.` : r`Avec $y = A\cos(${wt}) + B\sin(${wt})$, on a $y'' = -${w * w === 1 ? '' : w * w}y$ et $y' = -${co(w)}A\sin(${wt}) + ${co(w)}B\cos(${wt})$. En remplaçant :

• coefficient de $\cos(${wt})$ : $${co(p)}A + ${co(q)}B = ${cs === 'cos' ? F : 0}$ ;
• coefficient de $\sin(${wt})$ : $-${co(q)}A ${p < 0 ? '-' : '+'} ${co(Math.abs(p))}B = ${cs === 'cos' ? 0 : F}$.

La résolution donne $A = ${A}$ et $B = ${B}$. **Contrôle.** $${p} \times ${par(A)} ${pm(q)} \times ${par(B)} = ${p * A + q * B}$.`
});
};
const variation06 = () => {
const a = rnd(1, 4) * pick([1, -1]), n = rnd(1, 3), c = (n + 1) * rnd(1, 3), y0 = rnd(-3, 6, [0]), x1 = pick([1, 2]), K = c / (n + 1) * x1 ** (n + 1) + y0;
return exo({
title: 'Poser y = z(x)e^{−ax}', skill: 'Changer de fonction inconnue',
statement: r`Soit $y$ la solution de $y' ${a > 0 ? '+' : '-'} ${co(Math.abs(a))}y = ${c}x${n > 1 ? `^${n}` : ''}\,${ex06(-a)}$ telle que $y(0) = ${y0}$.

On pose $y(x) = z(x)\,${ex06(-a)}$. Alors $y(${x1}) = K\,e^{${-a * x1}}$. **Calcule $K$.**`, answer: String(K), placeholder: 'Un entier',
hint1: r`Calcule $y'$ avec la formule du produit, puis remplace dans l'équation : les termes en $z$ se compensent.`, hint2: r`Il reste $z'(x) = ${c}x${n > 1 ? `^${n}` : ''}$, avec $z(0) = y(0) = ${y0}$. Et $K = z(${x1})$.`,
solution: r`$y' = (z' ${a > 0 ? '-' : '+'} ${co(Math.abs(a))}z)\,${ex06(-a)}$. L'équation devient $z'\,${ex06(-a)} = ${c}x${n > 1 ? `^${n}` : ''}\,${ex06(-a)}$, donc $z'(x) = ${c}x${n > 1 ? `^${n}` : ''}$.

On intègre : $z(x) = ${co(c / (n + 1))}x^${n + 1} + C$, et $z(0) = y(0) = ${y0}$ donne $C = ${y0}$.

$K = z(${x1}) = ${c / (n + 1) * x1 ** (n + 1)} ${pm(y0)} = ${K}$.

Ici, chercher une solution de la forme $A\,${ex06(-a)}$ échouerait : cette fonction est déjà solution de l'équation homogène.`
});
};
const peche06 = (tier) => {
let p, q, M; do { p = rnd(1, 6); q = rnd(p + 1, 10); M = pick([1, 2, 5, 10]); } while ((p * q) % M && M > 1 && tier === 3);
const S = p + q, [an, ad] = G.simplifyFraction(S, M), [cn, cd] = G.simplifyFraction(p * q, M);
return exo({
title: 'Population avec prélèvement constant', skill: 'Trouver les équilibres et leur stabilité',
statement: r`Une population de poissons $N(t)$ (en tonnes) vérifie $N' = ${an === 1 && ad === 1 ? '' : fr(an, ad)}N - ${M === 1 ? '' : fr(1, M)}N^2 - ${fr(cn, cd)}$. Le dernier terme est un prélèvement constant.

**Donne le couple (équilibre instable ; équilibre stable).**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(instable ; stable)',
hint1: r`Les équilibres annulent le second membre : c'est une équation du second degré.`, hint2: r`${M === 1 ? 'Résous' : `Multiplie par $${M}$, puis résous`} $N^2 - ${S}N + ${p * q} = 0$. Étudie ensuite le signe du second membre.`,
solution: r`Les équilibres vérifient $N^2 - ${S}N + ${p * q} = 0$${M === 1 ? '' : ` (on a multiplié par $-${M}$)`}. $\Delta = ${S * S - 4 * p * q} = ${q - p}^2$ : les racines sont $${p}$ et $${q}$.

Le second membre s'écrit $-${M === 1 ? '' : fr(1, M)}(N - ${p})(N - ${q})$ : il est positif entre $${p}$ et $${q}$, négatif à l'extérieur.

• Près de $${q}$ : croissance en dessous, décroissance au-dessus. L'équilibre est **stable**.
• Près de $${p}$ : c'est l'inverse, l'équilibre est **instable**. Si la population passe sous $${p}$ tonne${p > 1 ? 's' : ''}, elle s'effondre.`
});
};
const perfusion06 = () => {
const [pc, n] = pick([[50, 1], [70, 2], [75, 2], [80, 3], [87, 3], [90, 4], [95, 5], [96, 5], [97, 6], [98, 6], [99, 7]]), T = pick([2, 3, 4, 5, 6, 8, 12]), d = pick(['n', 'h']);
return exo({
title: 'Perfusion : temps pour atteindre le plateau', skill: 'Exploiter la solution de y\' + ky = d avec une demi-vie',
statement: r`Un animal reçoit un médicament par perfusion à débit constant. La concentration vérifie $C' + kC = d$ et $C(0) = 0$, avec $k = \dfrac{\ln 2}{${T}}$ ($t$ en heures).

**Quel est le plus petit nombre entier de ${d === 'n' ? r`demi-vies (périodes de $${T}$ h)` : r`périodes de $${T}$ h`} au bout duquel $C$ atteint au moins $${pc}\,\%$ de sa valeur limite ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Résous l'équation : la valeur limite est $\dfrac{d}{k}$.`, hint2: r`$C(t) = \dfrac{d}{k}\left(1 - e^{-kt}\right)$, et $e^{-k \times ${T}n} = \dfrac{1}{2^n}$.`,
solution: r`La solution est $C(t) = \dfrac{d}{k}(1 - e^{-kt})$, et elle tend vers $\dfrac{d}{k}$.

Au bout de $n$ périodes, $t = ${T}n$ et $e^{-kt} = e^{-n\ln 2} = \dfrac{1}{2^n}$. La fraction atteinte est donc $1 - \dfrac{1}{2^n}$.

On veut $\dfrac{1}{2^n} \le ${nb((100 - pc) / 100)}$. ${n > 1 ? r`Pour $n = ${n - 1}$, $\dfrac{1}{${2 ** (n - 1)}} ${1 / 2 ** (n - 1) > (100 - pc) / 100 ? '>' : r`\le`} ${nb((100 - pc) / 100)}$ : c'est insuffisant. ` : ''}Pour $n = ${n}$, $\dfrac{1}{${2 ** n}} \le ${nb((100 - pc) / 100)}$ : la réponse est $${n}$, soit $${n * T}$ h.

Ce nombre ne dépend pas du débit $d$ : augmenter le débit élève le plateau, sans l'atteindre plus vite.`
});
};
const compartiments06 = () => {
let a, b; do { a = rnd(1, 5); b = rnd(1, 6); } while (a === b); const X = Math.abs(b - a) * rnd(1, 8), K = X * a / (b - a);
return exo({
title: 'De l\'intestin au sang : deux compartiments', skill: 'Enchaîner deux équations différentielles',
statement: r`Une dose de $${X}$ mg passe de l'intestin au sang. Les quantités $x(t)$ (intestin) et $y(t)$ (sang) vérifient :

$x' = -${co(a)}x$ avec $x(0) = ${X}$, et $y' = ${co(a)}x - ${co(b)}y$ avec $y(0) = 0$.

Alors $y(t) = K\left(${ex06(-a, 't')} - ${ex06(-b, 't')}\right)$. **Calcule $K$.**`, answer: String(K), placeholder: 'Un entier',
hint1: r`Résous d'abord la première équation, puis remplace $x$ dans la seconde.`, hint2: r`$y' + ${co(b)}y = ${X * a}${ex06(-a, 't')}$. Cherche une solution particulière $A${ex06(-a, 't')}$.`,
solution: r`**Intestin.** $x(t) = ${X}${ex06(-a, 't')}$.

**Sang.** $y' + ${co(b)}y = ${X * a}${ex06(-a, 't')}$. Avec $y_p = A${ex06(-a, 't')}$ : $(-${a} + ${b})A = ${X * a}$, donc $A = ${K}$.

Les solutions sont $y(t) = ${co(K)}${ex06(-a, 't')} + \lambda ${ex06(-b, 't')}$, et $y(0) = 0$ donne $\lambda = ${-K}$. Donc $K = ${K}$.

${K < 0 ? r`$K$ est négatif, mais la parenthèse l'est aussi pour $t > 0$, car $${b} < ${a}$ : la quantité $y(t)$ est bien positive.` : r`Pour $t > 0$, la parenthèse est positive, car $${a} < ${b}$ : la quantité $y(t)$ est bien positive.`}`
});
};
const VRAI06 = [
[r`La différence de deux solutions de $y' + a(x)y = f(x)$ est solution de $y' + a(x)y = 0$.`, r`Le second membre disparaît dans la soustraction.`],
[r`Si une solution de $y' = 3y$ s'annule en un point, elle est nulle partout.`, r`Les solutions sont $\lambda e^{3x}$ : si l'une s'annule, alors $\lambda = 0$.`],
[r`Si $F(c) = 0$, la fonction constante égale à $c$ est solution de $y' = F(y)$.`, r`Sa dérivée est nulle, et $F(c) = 0$ : l'égalité est vérifiée.`],
[r`Si $a > 0$, toutes les solutions de $y' + ay = b$ tendent vers $\dfrac{b}{a}$ en $+\infty$.`, r`Elles s'écrivent $\dfrac{b}{a} + \lambda e^{-ax}$, et l'exponentielle tend vers $0$.`],
[r`Si l'équation caractéristique a pour racines $-1 \pm 3i$, toutes les solutions de l'équation homogène tendent vers $0$ en $+\infty$.`, r`Elles s'écrivent $e^{-t}(\lambda\cos 3t + \mu\sin 3t)$ : la parenthèse est bornée.`],
[r`Dans le modèle logistique, une population qui part de $N(0) = K$ reste constante.`, r`$K$ est un équilibre : le second membre s'y annule.`]
];
const FAUX06 = [
[r`La somme de deux solutions de $y' + y = 1$ est solution de $y' + y = 1$.`, r`La somme vérifie $y' + y = 2$. C'est vrai seulement pour une équation homogène.`],
[r`Les solutions de $y' + 3y = 0$ sont les fonctions $x \mapsto \lambda e^{3x}$.`, r`Le signe est faux : ce sont les fonctions $\lambda e^{-3x}$.`],
[r`Les solutions de $y'' + 4y = 0$ sont les fonctions $t \mapsto \lambda e^{2t} + \mu e^{-2t}$.`, r`L'équation caractéristique $r^2 + 4 = 0$ a pour racines $\pm 2i$ : les solutions sont $\lambda\cos 2t + \mu\sin 2t$.`],
[r`Tout équilibre d'une équation $y' = F(y)$ est stable.`, r`Pour $y' = y$, l'équilibre $0$ est instable : les autres solutions s'en éloignent.`],
[r`Dans le modèle logistique avec $0 < N(0) < K$, la population atteint la valeur $K$ au bout d'un temps fini.`, r`Elle s'en approche sans jamais l'atteindre : $N(t) \to K$ quand $t \to +\infty$.`],
[r`La méthode d'Euler donne la valeur exacte de la solution dès que le pas est inférieur à $0{,}1$.`, r`Elle donne une valeur approchée. Pour $y' = y$, elle remplace $e^h$ par $1 + h$.`]
];
const juger06 = () => juger({
titre: 'Équations différentielles : juger des affirmations', competence: 'Vérifier des propriétés des solutions', sujet: r`Pour chaque affirmation, reviens à la forme des solutions.`,
vrais: VRAI06, faux: FAUX06, indice: 'Remplace la fonction proposée dans l\'équation : c\'est la vérification la plus sûre.', indice2: r`$y' + ay = 0$ a pour solutions $\lambda e^{-ax}$.`
});
const ordre06 = () => pick([
() => { const a = rnd(2, 6); return preuve({
titre: 'toutes les solutions de y\' + ay = 0', sujet: r`On veut démontrer que les solutions de $(H) : y' + ${a}y = 0$ sur $\mathbb{R}$ sont exactement les fonctions $x \mapsto \lambda e^{-${a}x}$.`,
etapes: [
r`Soit $y$ une fonction dérivable sur $\mathbb{R}$. On pose $z(x) = y(x)\,e^{${a}x}$.`,
r`On dérive ce produit : $z'(x) = (y'(x) + ${a}y(x))\,e^{${a}x}$.`,
r`L'exponentielle ne s'annule jamais. Donc $y$ est solution de $(H)$ si et seulement si $z'$ est nulle.`,
r`Sur l'intervalle $\mathbb{R}$, cela équivaut à : $z$ est constante, égale à un réel $\lambda$.`,
r`En revenant à $y$, on obtient $y(x) = z(x)\,e^{-${a}x} = \lambda e^{-${a}x}$.`
],
retenir: r`On travaille par équivalences : on obtient d'un coup que ces fonctions sont solutions et qu'il n'y en a pas d'autre.`
}); },
() => preuve({
titre: 'la structure des solutions', sujet: r`$y_p$ est une solution de $(E) : y' + a(x)y = f(x)$. On veut démontrer que toute solution de $(E)$ est la somme de $y_p$ et d'une solution de l'équation homogène $(H)$.`,
etapes: [
r`Soit $y$ une solution quelconque de $(E)$. On pose $h = y - y_p$.`,
r`On calcule $h' + a(x)h = (y' + a(x)y) - (y_p' + a(x)y_p)$.`,
r`Les deux parenthèses sont égales à $f(x)$, car $y$ et $y_p$ sont solutions de $(E)$ : leur différence est nulle.`,
r`Donc $h$ est solution de $(H)$, et $y = y_p + h$ a bien la forme annoncée.`
],
retenir: r`Une seule solution particulière suffit, quelle que soit la façon de la trouver.`
}),
() => preuve({
titre: 'résoudre le modèle logistique', sujet: r`Une population $N$ vérifie $N' = N(1 - N)$, avec $N(0) = \dfrac{1}{4}$. On admet que $N$ ne s'annule pas. On cherche $N(t)$ et sa limite en $+\infty$.`,
etapes: [
r`$N$ ne s'annule pas, donc on peut poser $z = \dfrac{1}{N}$. Alors $z' = -\dfrac{N'}{N^2}$.`,
r`On remplace $N'$ par $N(1 - N)$ : on obtient $z' = -\dfrac{1}{N} + 1$, c'est-à-dire $z' = -z + 1$.`,
r`Cette équation est linéaire. Ses solutions sont $z(t) = 1 + \lambda e^{-t}$.`,
r`La condition $z(0) = \dfrac{1}{N(0)} = 4$ donne $\lambda = 3$.`,
r`On revient à la population : $N(t) = \dfrac{1}{1 + 3e^{-t}}$, qui tend vers $1$.`
],
retenir: r`Le changement de fonction $z = \dfrac{1}{N}$ transforme une équation non linéaire en équation linéaire. L'énoncé le donne toujours.`
})
])();
const erreurEDO06 = () => {
const a = rnd(2, 5), c = rnd(-5, 5, [0]), b = -a * c, y0 = c + rnd(-6, 7, [0, -c]), faux = pick([1, 2, 3, 4]);
const c1 = faux === 2 ? -c : c, l = faux === 3 ? y0 : y0 - c1, e = faux === 1 ? -a : a, cf = faux === 4 ? -c1 : c1;
return G._errorQuestion({
sujet: 'équation d\'ordre 1 avec condition initiale', competence: 'Contrôler la résolution d\'une équation différentielle',
intro: r`Un étudiant résout $y' = ${a}y ${pm(b)}$, avec $y(0) = ${y0}$.`,
lignes: [r`Les solutions de l'équation homogène sont $\lambda ${ex06(e)}$.`, r`La fonction constante égale à $${c1}$ est une solution particulière.`, r`La condition initiale donne $\lambda = ${l}$.`, r`La solution est $y(x) = ${co(l)}${ex06(e)} ${pm(cf)}$.`],
fausse: faux, pourquoi: { 1: r`L'équation homogène est $y' = ${a}y$, soit $y' - ${a}y = 0$ : l'exponentielle est $${ex06(a)}$.`, 2: r`Une constante $c$ est solution si $0 = ${a}c ${pm(b)}$, donc $c = ${c}$.`, 3: r`La condition s'applique à la solution complète : $\lambda ${pm(c)} = ${y0}$, donc $\lambda = ${y0 - c}$.`, 4: r`On ajoute la solution particulière $${c}$, avec son signe. En $0$, la formule de l'étudiant ne redonne pas $${y0}$.` }[faux],
correction: r`$y(x) = \lambda ${ex06(a)} ${pm(c)}$ et $\lambda = ${y0 - c}$, donc $y(x) = ${co(y0 - c)}${ex06(a)} ${pm(c)}$. On vérifie $y(0) = ${y0}$.`,
indice: r`Vérifie d'abord chaque fonction en la remplaçant dans l'équation.`, indice2: r`Solution générale : solution particulière, plus $\lambda e^{${a}x}$. La condition initiale vient en dernier.`
}, 'veto-06', 3);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-06'(tier) {
return tire(tier, { 1: [retrouverEquation06, penteSolution06, demiVie06, figureEquilibre06], 2: [figureEquilibre06, combiner06, homogeneVariable06, euler06, juger06], 3: [trigo06, variation06, peche06, juger06, ordre06, erreurEDO06], 4: [perfusion06, compartiments06, trigo06, ordre06] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-06"] = "2dfd20";
