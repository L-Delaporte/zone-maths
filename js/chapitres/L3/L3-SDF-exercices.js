// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_SDF(tier) {
const more = this._L23_more('L3SDF', tier);
if (more) return more;
const C = 'L3-SDF';
if (tier === 1) {
if (Math.random() < 0.6) {
const a = this.randInt(1, 9);
const [cn, cd] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [1, 1], [1, 1], [2, 1], [3, 1], [3, 2], [5, 2]]);
const ctex = this.frac(cn, cd);
const v = cn / cd;
const ans = v < 1 ? '0' : v === 1 ? this.frac(1, a + 1) : '1';
return this.makeMcq(C, 1, 'Limite simple d\'une suite de fonctions',
'Calculer la limite simple en un point',
`On pose $f_n(x) = \\frac{x^n}{${a} + x^n}$ pour $x \\geq 0$. Que vaut $\\ell = \\lim\\limits_{n \\to +\\infty} f_n\\left(${ctex}\\right)$ ?`,
`$\\ell = ${ans}$`,
['0', '1', this.frac(1, a + 1), this.frac(1, a), this.frac(a, a + 1), '+\\infty'].map((v) => `$\\ell = ${v}$`),
'Distingue les cas $0 \\le x < 1$, $x = 1$ et $x > 1$.',
'Pour $x > 1$, divise numérateur et dénominateur par $x^n$.',
`Ici $x = ${ctex}$. ${v < 1 ? 'Comme $x < 1$, $x^n \\to 0$ et $f_n(x) \\to 0$.' : v === 1 ? `Pour $x = 1$, $f_n(1) = ${this.frac(1, a + 1)}$ pour tout $n$.` : `Comme $x > 1$, $f_n(x) = \\frac{1}{${this.coefStr(a, 'x^{-n}')} + 1} \\to 1$.`} La limite simple est donc discontinue en $1$.`);
}
const a = this.randInt(1, 9);
const [cn, cd] = this.randChoice([[0, 1], [1, 2], [1, 1], [2, 1], [3, 1], [1, 3], [5, 2]]);
const ctex = this.frac(cn, cd);
const ans = cn === 0 ? '0' : this.frac(1, a);
return this.makeMcq(C, 1, 'Limite simple d\'une suite de fonctions rationnelles',
'Calculer la limite simple en un point',
`On pose $f_n(x) = \\frac{nx}{1 + ${this.coefStr(a, 'nx')}}$ pour $x \\geq 0$. Que vaut $\\ell = \\lim\\limits_{n \\to +\\infty} f_n\\left(${ctex}\\right)$ ?`,
`$\\ell = ${ans}$`,
['0', '1', this.frac(1, a), String(a), '+\\infty', this.frac(1, a + 1)].map((v) => `$\\ell = ${v}$`),
'Traite à part le cas $x = 0$.',
'Pour $x > 0$, divise numérateur et dénominateur par $nx$.',
cn === 0 ? 'Pour $x = 0$, $f_n(0) = 0$ pour tout $n$, donc la limite vaut $0$.' : `Pour $x > 0$, $f_n(x) = \\frac{1}{\\frac{1}{nx} + ${a}} \\to ${this.frac(1, a)}$. La limite simple vaut $0$ en $0$ et $${this.frac(1, a)}$ ailleurs : elle est discontinue.`);
}
if (tier === 2) {
const a = this.randInt(1, 9);
const fam = this.randInt(0, 2);
const ax = a === 1 ? 'x' : `${a}x`;
let f;
let ans;
let wrong;
let sol;
if (fam === 0) {
f = `${ax}e^{-nx}`;
ans = `\\frac{${a}}{ne}`;
wrong = [[`\\frac{${a}}{n}`, 'Le maximum est bien cherché en $x = \\frac{1}{n}$, mais que vaut $e^{-nx}$ en ce point ?'], [`\\frac{${a}}{e}`, `L'exponentielle est juste, mais le facteur $${ax}$ dépend aussi du point où le maximum est atteint, donc de $n$.`], [`\\frac{${a === 1 ? '' : a}e}{n}`, 'Au point où le maximum est atteint, l\'exposant de $e$ est négatif : relire $e^{-nx}$.'], [`\\frac{${a}}{2n}`, 'D\'où vient le facteur $\\frac{1}{2}$ ? Calculer $e^{-nx}$ au point où la dérivée s\'annule.']];
sol = `$f_n'(x) = ${a === 1 ? '' : a}(1 - nx)e^{-nx}$ s'annule en $x = \\frac{1}{n}$ (maximum). Donc $\\|f_n\\|_\\infty = f_n\\left(\\frac{1}{n}\\right) = \\frac{${a}}{ne} \\to 0$ : convergence uniforme vers $0$ sur $[0 ; +\\infty[$.`;
} else if (fam === 1) {
f = `\\frac{${ax}}{1 + n^2x^2}`;
ans = a % 2 === 0 ? (a === 2 ? '\\frac{1}{n}' : `\\frac{${a / 2}}{n}`) : `\\frac{${a}}{2n}`;
wrong = [[a === 1 ? '\\frac{1}{n}' : `\\frac{${a}}{n}`, 'Le numérateur est juste au point où le maximum est atteint, mais le dénominateur $1 + n^2x^2$ n\'y vaut pas $1$.'], [`\\frac{${a}}{n^2}`, 'La dérivée s\'annule quand $n^2x^2 = 1$ : en tirer $x$, puis le reporter au numérateur et au dénominateur.'], [this.frac(a, 2), `Le dénominateur est juste au point où le maximum est atteint, mais le numérateur $${ax}$ y dépend encore de $n$.`], [a % 2 === 0 ? `\\frac{${a / 2}}{n^2}` : `\\frac{${a}}{2n^2}`, 'Le dénominateur est juste, mais la dérivée s\'annule quand $n^2x^2 = 1$ : que vaut alors $x$, et non $x^2$ ?']];
sol = `$f_n$ est maximale en $x = \\frac{1}{n}$ (car $1 + n^2x^2 \\ge 2nx$, égalité en $x = \\frac{1}{n}$). Donc $\\|f_n\\|_\\infty = f_n\\left(\\frac{1}{n}\\right) = ${ans} \\to 0$ : convergence uniforme vers $0$.`;
} else {
f = `\\frac{${a === 1 ? '' : a}nx}{1 + n^2x^2}`;
ans = this.frac(a, 2);
wrong = [[`\\frac{${a}}{2n}`, `Au point où le maximum est atteint, on a $nx = 1$ : le numérateur $${a === 1 ? '' : a}nx$ dépend-il encore de $n$ ?`], [String(a), 'Le numérateur est juste au point où le maximum est atteint, mais le dénominateur $1 + n^2x^2$ n\'y vaut pas $1$.'], ['0', 'C\'est la limite de $f_n(x)$ à $x$ fixé. Ici $n$ est fixé, et c\'est $x$ qui varie : $f_n$ n\'est pas nulle.'], [`\\frac{${a}}{n}`, `Au point où le maximum est atteint, on a $nx = 1$ : reporter cette égalité au numérateur et au dénominateur.`]];
sol = `Le maximum est atteint en $x = \\frac{1}{n}$ et vaut $${ans}$, indépendant de $n$. La suite converge simplement vers $0$ mais pas uniformément sur $[0 ; +\\infty[$.`;
}
return this.makeMcq(C, 2, 'Norme uniforme et convergence uniforme',
'Calculer $\\|f_n\\|_\\infty$ par étude de fonction',
`On pose $f_n(x) = ${f}$ pour $x \\in [0 ; +\\infty[$. Que vaut $\\|f_n\\|_\\infty = \\sup_{x \\geq 0} |f_n(x)|$ ?`,
`$\\|f_n\\|_\\infty = ${ans}$`,
wrong.map(([w, m]) => [`$\\|f_n\\|_\\infty = ${w}$`, m]),
'Étudie les variations de $f_n$ sur $[0 ; +\\infty[$.',
'Le maximum est atteint en un point qui dépend de $n$.',
sol);
}
if (tier === 3) {
const alphas = [['\\frac{1}{2}', '1/2', 0.5], ['1', '', 1], ['\\frac{3}{2}', '3/2', 1.5], ['2', '2', 2], ['3', '3', 3], ['\\frac{5}{2}', '5/2', 2.5], ['\\frac{3}{4}', '3/4', 0.75], ['\\frac{4}{3}', '4/3', 4 / 3], ['\\frac{2}{3}', '2/3', 2 / 3], ['\\frac{5}{4}', '5/4', 1.25], ['4', '4', 4], ['\\frac{1}{3}', '1/3', 1 / 3], ['\\frac{7}{2}', '7/2', 3.5]];
const [atex, aexp, av] = this.randChoice(alphas);
const np = aexp === '' ? 'n' : `n^{${aexp}}`;
const fam = this.randInt(0, 2);
const f = [`\\frac{\\cos(nx)}{${np}}`, `\\frac{1}{${np} + x^2}`, `\\frac{x}{${np}(1 + x^2)}`][fam];
const sup = fam === 2 ? `\\frac{1}{2${np}}` : `\\frac{1}{${np}}`;
const wsup = fam === 2 ? `\\frac{1}{${np}}` : `\\frac{1}{2${np}}`;
const yes = 'la série converge normalement sur $\\mathbb{R}$';
const no = 'la série ne converge pas normalement sur $\\mathbb{R}$';
const ok = av > 1;
return this.makeMcq(C, 3, 'Convergence normale d\'une série de fonctions',
'Calculer $\\|f_n\\|_\\infty$ et comparer à une série de Riemann',
`On considère la série de fonctions $\\sum_{n \\geq 1} f_n$ avec $f_n(x) = ${f}$ sur $\\mathbb{R}$ (ici $\\alpha = ${atex}$). Quelle affirmation est exacte ?`,
`$\\|f_n\\|_\\infty = ${sup}$ et ${ok ? yes : no}`,
[[`$\\|f_n\\|_\\infty = ${sup}$ et ${ok ? no : yes}`, 'La norme est juste. Reste à comparer l\'exposant de $n$ à $1$ : la série de Riemann obtenue converge-t-elle ?'], [`$\\|f_n\\|_\\infty = ${wsup}$ et ${ok ? no : yes}`, `La norme et la conclusion sont à revoir : ${['que vaut $\\cos(nx)$ en $x = 0$', 'pour quel $x$ le dénominateur est-il le plus petit', 'quel est le maximum de $\\frac{x}{1 + x^2}$'][fam]} ? Comparer ensuite l'exposant de $n$ à $1$.`], [`$\\|f_n\\|_\\infty = ${wsup}$ et ${ok ? yes : no}`, `La conclusion est juste, car un facteur constant ne change pas la nature de la série. Pour la norme : ${['que vaut $\\cos(nx)$ en $x = 0$', 'pour quel $x$ le dénominateur est-il le plus petit', 'quel est le maximum de $\\frac{x}{1 + x^2}$'][fam]} ?`]],
'La convergence normale signifie que $\\sum \\|f_n\\|_\\infty$ converge.',
'$\\sum \\frac{1}{n^\\alpha}$ converge si et seulement si $\\alpha > 1$ (Riemann).',
`${['$|\\cos(nx)| \\le 1$ avec égalité en $x = 0$', '$n^\\alpha + x^2 \\ge n^\\alpha$ avec égalité en $x = 0$', '$\\frac{|x|}{1 + x^2} \\le \\frac{1}{2}$ avec égalité en $x = 1$'][fam]}, donc $\\|f_n\\|_\\infty = ${sup}$. Avec $\\alpha = ${atex}$, la série de Riemann $\\sum \\|f_n\\|_\\infty$ ${ok ? 'converge' : 'diverge'} : ${ok ? yes : no}.`);
}
const c = this.randInt(1, 6);
const b = this.randInt(1, 4);
const cb = c * b;
const plus = Math.random() < 0.5;
const cx = c === 1 ? 'x' : `${c}x`;
const integrand = `\\left(1 ${plus ? '+' : '-'} \\frac{${cx}}{n}\\right)^n`;
const E = this.pow('e', plus ? cb : -cb);
const Eabs = this.pow('e', cb);
const divc = (u) => (c === 1 ? u : `\\frac{${u}}{${c}}`), mulc = (u) => (c === 1 ? u : `${c}(${u})`);
const ans = plus ? divc(`${E} - 1`) : divc(`1 - ${E}`);
const wrong = (plus
? [[`${Eabs} - 1`, `Une primitive de $e^{${cx}}$ s'obtient en divisant par le coefficient de $x$ : cette division manque.`], [divc(Eabs), 'La primitive doit être prise aux deux bornes : que vaut-elle en $x = 0$ ?'], [Eabs, `C'est la valeur de la fonction limite en $x = ${b}$ : elle n'a pas été intégrée.`], ['+\\infty', `À $x$ fixé, $1 + \\frac{${cx}}{n}$ tend vers $1$ quand $n \\to +\\infty$ : la puissance $n$-ième a une limite finie, à calculer avec le logarithme.`], [String(b), `Ici, la fonction limite a été prise égale à $1$. Mais $1^{\\infty}$ est une forme indéterminée : passer par le logarithme.`], [mulc(`${Eabs} - 1`), `Pour une primitive de $e^{${cx}}$, on divise par le coefficient de $x$, on ne multiplie pas.`]]
: [[`1 - ${E}`, `Une primitive de $e^{-${cx}}$ s'obtient en divisant par le coefficient de $x$ : cette division manque.`], [divc(E), 'La primitive doit être prise aux deux bornes, avec son signe : que vaut-elle en $x = 0$ ?'], ['0', `À $x$ fixé, $1 - \\frac{${cx}}{n}$ tend vers $1$ : sa puissance $n$-ième ne tend pas vers $0$. Passer par le logarithme.`], [String(b), `Ici, la fonction limite a été prise égale à $1$. Mais $1^{\\infty}$ est une forme indéterminée : passer par le logarithme.`], [mulc(`1 - ${E}`), `Pour une primitive de $e^{-${cx}}$, on divise par le coefficient de $x$, on ne multiplie pas.`], [divc(`${Eabs} - 1`), `C'est l'intégrale de $e^{${cx}}$ : contrôler le signe de l'exposant dans la fonction limite.`]])
.filter(([w], i, arr) => w !== ans && arr.findIndex(([u]) => u === w) === i);
return this.makeMcq(C, 4, 'Interversion limite-intégrale par convergence uniforme',
'Justifier la convergence uniforme sur un segment puis intervertir',
`Calculer $L = \\lim\\limits_{n \\to +\\infty} \\int_0^{${b}} ${integrand} \\, dx$.`,
`$L = ${ans}$`,
wrong.map(([w, m]) => [`$L = ${w}$`, m]),
`Pour $x$ fixé, $${integrand} \\to e^{${plus ? '' : '-'}${cx}}$.`,
`La convergence est uniforme sur le segment $[0 ; ${b}]$, ce qui permet d'intervertir limite et intégrale.`,
`Sur $[0 ; ${b}]$, $${integrand}$ converge uniformément vers $e^{${plus ? '' : '-'}${cx}}$ (développement de $n\\ln(1 ${plus ? '+' : '-'} u/n)$ uniforme pour $u$ borné). Donc la limite vaut $\\int_0^{${b}} e^{${plus ? '' : '-'}${cx}}\\,dx = ${ans}$.`);
},
_L3SDF_fams(tier) {
return {
1: [this._L3SDF_rank],
2: [this._L3SDF_supNorm, this._L3SDF_polyNorm, this._L3SDF_polyNorm, this._L3SDF_noUnif, this._L3SDF_noUnif],
3: [this._L3SDF_normal, this._L3SDF_normal, this._L3SDF_normGeo, this._L3SDF_normGeo],
4: [this._L3SDF_fourierSwap, this._L3SDF_deriv],
}[tier];
},
_L3SDF_supNorm() {
let n, m;
do { n = this.randInt(1, 4); m = this.randInt(1, 3); } while (n + m > 6);
const num = n ** n * m ** m, den = (n + m) ** (n + m);
const ans = this.frac(num, den);
const fx = `${this.pow('x', n)}${m === 1 ? '(1 - x)' : `(1 - x)^{${m}}`}`.replace('x^{1}', 'x');
const der = `${n === 1 ? '' : this.pow('x', n - 1)}${m === 1 ? '' : m === 2 ? '(1 - x)' : `(1 - x)^{${m - 1}}`}(${this.poly([[n, ''], [-(n + m), 'x']])})`.replace('x^{1}', 'x');
return this._L23_mcq('L3-SDF', 2, 'Norme uniforme d\'une fonction',
'Calculer $\\|f\\|_\\infty$ par étude de fonction',
`Calculer $\\|f\\|_\\infty = \\sup_{x \\in [0 ; 1]} |f(x)|$ pour $f(x) = ${fx}$.`,
`$\\|f\\|_\\infty = ${ans}$`,
[[this.frac(n, n + m), 'C\'est l\'abscisse du maximum : il reste à calculer la valeur de $f$ en ce point.'], [this.frac(num, (n + m) ** n), 'Au point critique, $1 - x$ est aussi une fraction : son dénominateur a été oublié.'], [this.frac(1, 4), 'C\'est le maximum de $x(1 - x)$ : les exposants de $f$ ne sont pas tous les deux égaux à $1$.'], [this.frac(1, 2 ** (n + m)), 'C\'est $f\\left(\\frac{1}{2}\\right)$ : le maximum n\'est au milieu de l\'intervalle que si les deux exposants sont égaux.'], [this.frac(m, n + m), 'C\'est la valeur de $1 - x$ au point critique, et non celle de $f$.'], [n === m ? '1' : null, 'Sur $[0 ; 1]$, $x$ et $1 - x$ ne peuvent pas valoir $1$ en même temps : leur produit reste plus petit.'], [n === m ? '0' : null, 'La fonction est nulle aux deux bornes, mais strictement positive entre les deux.']].filter(([x]) => x !== null && x !== ans).map(([x, t]) => [`$\\|f\\|_\\infty = ${x}$`, t]),
'$f$ est positive sur $[0 ; 1]$ et nulle aux bornes : son maximum est atteint en un point critique intérieur.',
`$f'(x) = ${der}$.`,
`$f'$ s'annule sur $]0 ; 1[$ en $x = ${this.frac(n, n + m)}$, d'où $\\|f\\|_\\infty = f\\left(${this.frac(n, n + m)}\\right) = ${ans}$.`,
this._L23_fin(num, den), 'Saisir une fraction irréductible.'
);
},
_L3SDF_polyNorm() {
const a = this.randNonZero(-3, 3);
let b;
if (Math.random() < 0.6) b = -Math.sign(a) * this.randInt(1, 2 * Math.abs(a) - 1);
else b = this.randInt(-6, 6);
const c = this.randInt(-4, 4);
const inside = -b * Math.sign(a) > 0 && -b * Math.sign(a) < 2 * Math.abs(a);
const v0 = [c, 1], v1 = [a + b + c, 1], vs = [Math.sign(a) * (4 * a * c - b * b), 4 * Math.abs(a)];
const cand = inside ? [v0, v1, vs] : [v0, v1];
const best = cand.reduce((u, w) => (Math.abs(w[0] / w[1]) > Math.abs(u[0] / u[1]) ? w : u));
const N = Math.abs(best[0]), D = best[1];
const ans = this.frac(N, D);
const fx = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
const xs = this.frac(-b, 2 * a);
const F = (v) => this.frac(v[0], v[1]);
const wrong = [[this.frac(Math.max(Math.abs(c), Math.abs(a + b + c)), 1), 'Seules les valeurs aux deux bornes sont comparées, alors que le sommet de la parabole est ici dans l\'intervalle.'], [this.frac(Math.abs(vs[0]), vs[1]), inside ? 'C\'est la valeur de $|f|$ au sommet de la parabole : à l\'une des bornes, $|f|$ est plus grande.' : 'C\'est la valeur de $|f|$ au sommet de la parabole, mais ce sommet n\'est pas à l\'intérieur de l\'intervalle.'], [F([Math.max(c, a + b + c), 1]), 'C\'est la plus grande des valeurs de $f$ aux bornes : la norme uniforme compare les valeurs de $|f|$.'], [String(Math.abs(a) + Math.abs(b) + Math.abs(c)), 'C\'est un majorant donné par l\'inégalité triangulaire, mais $|f|$ ne l\'atteint pas sur l\'intervalle.'], [this.frac(Math.abs(c), 1), 'C\'est $|f(0)|$ : en un autre point de l\'intervalle, $|f|$ est plus grande.'], [this.frac(Math.abs(a + b + c), 1), 'C\'est $|f(1)|$ : en un autre point de l\'intervalle, $|f|$ est plus grande.'], [this.frac(-N, D), 'Une norme n\'est jamais négative : la valeur absolue se prend avant de comparer.']];
return this._L23_mcq('L3-SDF', 2, 'Norme uniforme d\'une fonction',
'Calculer $\\|f\\|_\\infty$ en comparant extrémités et sommet',
`Calculer $\\|f\\|_\\infty = \\sup_{x \\in [0 ; 1]} |f(x)|$ pour $f(x) = ${fx}$.`,
`$\\|f\\|_\\infty = ${ans}$`,
wrong.filter(([x]) => x !== ans).map(([x, m]) => [`$\\|f\\|_\\infty = ${x}$`, m]),
'Une fonction continue sur un segment atteint ses bornes : aux extrémités ou en un point critique intérieur.',
`Le sommet de la parabole a pour abscisse $-\\frac{b}{2a}$ (ici $a = ${a}$ et $b = ${b}$) : vérifie s'il appartient à $]0 ; 1[$.`,
`$f(0) = ${c}$, $f(1) = ${a + b + c}$${inside ? ` et $f\\left(${xs}\\right) = ${F(vs)}$` : ''}. Donc $\\|f\\|_\\infty = \\max\\left(${cand.map((v) => this.frac(Math.abs(v[0]), v[1])).join(', ')}\\right) = ${ans}$.`,
this._L23_fin(N, D), 'Saisir un entier ou une fraction irréductible.'
);
},
_L3SDF_normal() {
let p, q;
do { q = this.randInt(2, 16); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
const ans = this.frac(p, q - p);
return this._L23_mcq('L3-SDF', 3, 'Série des normes uniformes',
'Calculer $\\sum \\|f_n\\|_\\infty$ pour établir la convergence normale',
`Sur $\\left[0 ; ${this.frac(p, q)}\\right]$, on considère $f_n(x) = x^n$ ($n \\geq 1$). Calculer $\\sum_{n=1}^{+\\infty} \\|f_n\\|_\\infty$.`,
`$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${ans}$`,
[this.frac(q, q - p), this.frac(p, q), this.frac(p * p, q * (q - p)), '1'].filter((x) => x !== ans).map((x) => `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${x}$`),
'$x \\mapsto x^n$ est croissante sur l\'intervalle : sa norme uniforme est sa valeur à droite.',
'On obtient une série géométrique de raison strictement inférieure à $1$.',
`$\\|f_n\\|_\\infty = \\left(${this.frac(p, q)}\\right)^n$ et $\\sum_{n \\geq 1} \\left(${this.frac(p, q)}\\right)^n = \\frac{${this.frac(p, q)}}{1 - ${this.frac(p, q)}} = ${ans}$ : la série $\\sum f_n$ converge normalement sur ce segment.`,
this._L23_fin(p, q - p), 'Saisir un entier ou une fraction irréductible.'
);
},
_L3SDF_normGeo() {
const k = this.randInt(1, 6), c = this.randInt(2, 7);
const V = this.randChoice([
{ g: '\\frac{x}{1 + x^2}', I: '\\mathbb{R}', m: 2,
why: '$\\left|\\frac{x}{1 + x^2}\\right| \\leq \\frac{1}{2}$ car $1 + x^2 - 2|x| = (1 - |x|)^2 \\geq 0$, avec égalité en $x = 1$' },
{ g: 'x(1 - x)', I: '[0 ; 1]', m: 4,
why: '$x(1 - x) = \\frac{1}{4} - \\left(x - \\frac{1}{2}\\right)^2$ est positive sur $[0 ; 1]$ et maximale en $x = \\frac{1}{2}$, où elle vaut $\\frac{1}{4}$' }
]);
const ans = this.frac(k, V.m * (c - 1));
const fn = `\\frac{${k === 1 ? '' : k}${V.g === 'x(1 - x)' ? 'x(1 - x)' : 'x'}}{${c}^n${V.m === 2 ? '(1 + x^2)' : ''}}`;
const wrong = [this.frac(k, c - 1), this.frac(k, V.m * c), this.frac(k * c, V.m * (c - 1)), this.frac(k, (6 - V.m) * (c - 1)), this.frac(k, V.m * (c + 1))];
return this._L23_mcq('L3-SDF', 3, 'Somme des normes uniformes d\'une série de fonctions',
'Calculer $\\|f_n\\|_\\infty$ par étude de fonction puis sommer une série géométrique',
`Sur $${V.I}$, on pose $f_n(x) = ${fn}$ pour $n \\geq 1$. Calculer $\\sum_{n=1}^{+\\infty} \\|f_n\\|_\\infty$.`,
`$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${ans}$`,
[...new Set(wrong)].filter((x) => x !== ans).map((x) => `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${x}$`),
`Écris $f_n(x) = \\frac{${k}}{${c}^n} \\, g(x)$ avec $g(x) = ${V.g}$ : il suffit de calculer $\\|g\\|_\\infty$ sur $${V.I}$.`,
`Le maximum de $|g|$ sur $${V.I}$ vaut $\\frac{1}{${V.m}}$ ; on en déduit $\\|f_n\\|_\\infty$, puis il reste une série géométrique de raison $\\frac{1}{${c}}$.`,
`${V.why}, donc $\\|f_n\\|_\\infty = \\frac{${k}}{${V.m} \\times ${c}^n}$. Ainsi ${k === V.m ? `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = \\sum_{n \\geq 1} \\left(\\frac{1}{${c}}\\right)^n = \\frac{1/${c}}{1 - 1/${c}} = ${ans}$` : `$\\sum_{n \\geq 1} \\|f_n\\|_\\infty = ${this.frac(k, V.m)} \\sum_{n \\geq 1} \\left(\\frac{1}{${c}}\\right)^n = ${this.frac(k, V.m)} \\times \\frac{1/${c}}{1 - 1/${c}} = ${this.frac(k, V.m)} \\times ${this.frac(1, c - 1)} = ${ans}$`} : la série $\\sum f_n$ converge normalement sur $${V.I}$.`,
this._L23_fin(k, V.m * (c - 1)), 'Saisir un entier ou une fraction irréductible.'
);
},
_L3SDF_fourierSwap() {
const c = this.randInt(2, 9), k = this.randInt(1, c <= 3 ? 5 : 4), a = 1;
const fn = 'cos', n0 = 0;
const al = this.frac(a, c ** k);
const kx = `${k === 1 ? '' : k}x`;
return this._L23_mcq('L3-SDF', 4, 'Interversion série-intégrale par convergence normale',
'Intégrer terme à terme une série normalement convergente',
`Soit $S(x) = \\sum_{n=${n0}}^{+\\infty} \\frac{${a === 1 ? '' : a}\\${fn}(nx)}{${c}^n}$. On écrit $\\int_0^{2\\pi} S(x)\\${fn}(${kx}) \\, dx = \\alpha\\pi$. Donner $\\alpha$.`,
`$\\alpha = ${al}$`,
[this.frac(2 * a, c ** k), this.frac(a, c ** (k + 1)), this.frac(a, c), this.frac(a * c, c - 1), this.frac(1, c ** k)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
`$\\left|\\frac{${a === 1 ? '' : a}\\${fn}(nx)}{${c}^n}\\right| \\leq \\frac{${a}}{${c}^n}$ : la série converge normalement sur $[0 ; 2\\pi]$, on peut intégrer terme à terme.`,
`$\\int_0^{2\\pi} \\${fn}(nx)\\${fn}(kx) \\, dx$ vaut $\\pi$ si $n = k \\geq 1$ et $0$ si $n \\neq k$ ($n, k \\geq ${n0}$).`,
`Seul le terme $n = ${k}$ contribue : $\\int_0^{2\\pi} S(x)\\${fn}(${kx}) \\, dx = \\frac{${a === 1 ? '' : a}\\pi}{${c ** k}}$, donc $\\alpha = ${al}$.`,
this._L23_fin(a, c ** k), 'Saisir une fraction irréductible.'
);
},
_L3SDF_rank() {
let a, b, E, N;
do { a = this.randInt(2, 9); b = this.randInt(1, 9); E = this.randChoice([10, 100, 1000]); N = a * E - b; } while (N < 2);
const eps = { 10: '0{,}1', 100: '0{,}01', 1000: '0{,}001' }[E];
return this.makeExact('L3-SDF', 1, 'Rang à partir duquel l\'écart uniforme est petit',
'Exploiter la norme uniforme pour quantifier la convergence uniforme',
`Pour $n \\geq 1$, on pose $f_n(x) = \\frac{${a}\\cos(nx)}{n + ${b}}$ sur $\\mathbb{R}$. La suite $(f_n)$ converge uniformément vers la fonction nulle. Déterminer le plus petit entier $n$ tel que $\\|f_n\\|_\\infty \\leq ${eps}$.`,
String(N),
`$\\|f_n\\|_\\infty = \\sup_{x \\in \\mathbb{R}} |f_n(x)|$ ; ici $|\\cos(nx)| \\leq 1$, avec égalité en $x = 0$.`,
`Donc $\\|f_n\\|_\\infty = \\frac{${a}}{n + ${b}}$ : résous l'inéquation $\\frac{${a}}{n + ${b}} \\leq ${eps}$ d'inconnue entière $n$.`,
`$\\|f_n\\|_\\infty = \\frac{${a}}{n + ${b}}$ et $\\frac{${a}}{n + ${b}} \\leq ${eps} \\iff n + ${b} \\geq ${a * E} \\iff n \\geq ${N}$. Le plus petit entier convenable est $n = ${N}$.`
);
},
_L3SDF_noUnif() {
const c = this.randInt(2, 9), A = Math.random() < 0.5;
const f = A ? `${c}\\,n\\,x(1 - x^2)^n` : `${c}\\,n^2\\,x(1 - x)^n`;
const ans = A ? this._cp_q(c, 2) : String(c);
return this.makeExact('L3-SDF', 2, 'Limite des intégrales sans convergence uniforme',
'Calculer une limite d\'intégrales lorsque l\'interversion n\'est pas justifiée',
`Pour $n \\geq 1$, on pose $f_n(x) = ${f}$ sur $[0 ; 1]$. La suite $(f_n)$ converge simplement vers $0$ sur $[0 ; 1]$. Calculer $\\lim_{n \\to +\\infty} \\int_0^1 f_n(x) \\, dx$.`,
ans,
A ? 'Pour calculer $\\int_0^1 x(1 - x^2)^n \\, dx$, reconnais à un facteur près la dérivée de $(1 - x^2)^{n+1}$.'
: 'Pour calculer $\\int_0^1 x(1 - x)^n \\, dx$, pose $u = 1 - x$.',
A ? 'Tu dois trouver $\\int_0^1 x(1 - x^2)^n \\, dx = \\frac{1}{2(n + 1)}$.'
: 'Tu dois trouver $\\int_0^1 x(1 - x)^n \\, dx = \\int_0^1 (1 - u)u^n \\, du = \\frac{1}{n + 1} - \\frac{1}{n + 2}$.',
A ? `$\\int_0^1 f_n = ${c}n \\left[-\\frac{(1 - x^2)^{n+1}}{2(n + 1)}\\right]_0^1 = \\frac{${c}n}{2(n + 1)} \\to ${this.frac(c, 2)}$. La limite des intégrales ne vaut pas $\\int_0^1 0 \\, dx = 0$ : la convergence n'est pas uniforme.`
: `$\\int_0^1 f_n = ${c}n^2 \\left(\\frac{1}{n + 1} - \\frac{1}{n + 2}\\right) = \\frac{${c}n^2}{(n + 1)(n + 2)} \\to ${c}$. La limite des intégrales ne vaut pas $\\int_0^1 0 \\, dx = 0$ : la convergence n'est pas uniforme.`
);
},
_L3SDF_deriv() {
const a = this.randInt(1, 4), q = this.randInt(2, 5), sinCase = Math.random() < 0.5;
const ca = a === 1 ? '' : String(a);
const ans = sinCase ? this._cp_q(a * q, (q - 1) ** 2) : this._cp_q(-a * q * (q + 1), (q - 1) ** 3);
const ansT = sinCase ? this.frac(a * q, (q - 1) ** 2) : this.frac(-a * q * (q + 1), (q - 1) ** 3);
return this.makeExact('L3-SDF', 4, 'Dérivation terme à terme d\'une série trigonométrique',
'Dériver une série de fonctions sous convergence normale des dérivées',
sinCase
? `On pose $S(x) = \\sum_{n \\geq 1} \\frac{${ca}\\sin(nx)}{${q}^n}$ pour $x \\in \\mathbb{R}$. Justifier que $S$ est de classe $\\mathcal{C}^1$ et calculer $S'(0)$.`
: `On pose $S(x) = \\sum_{n \\geq 1} \\frac{${ca}\\cos(nx)}{${q}^n}$ pour $x \\in \\mathbb{R}$. Justifier que $S$ est de classe $\\mathcal{C}^2$ et calculer $S''(0)$.`,
ans,
sinCase
? `La série des dérivées $\\sum \\frac{${ca}n\\cos(nx)}{${q}^n}$ converge normalement sur $\\mathbb{R}$ (majorant $\\frac{${ca}n}{${q}^n}$) : tu peux dériver terme à terme.`
: `Les séries des dérivées premières et secondes sont normalement convergentes sur $\\mathbb{R}$ (majorants $\\frac{${ca}n}{${q}^n}$ et $\\frac{${ca}n^2}{${q}^n}$) : tu peux dériver deux fois terme à terme.`,
sinCase
? `$S'(0) = ${a === 1 ? '' : a}\\sum_{n \\geq 1} n\\,r^n$ avec $r = \\frac{1}{${q}}$, et $\\sum_{n \\geq 1} n r^n = \\frac{r}{(1 - r)^2}$ pour $|r| < 1$.`
: `$S''(0) = -${a === 1 ? '' : a}\\sum_{n \\geq 1} n^2 r^n$ avec $r = \\frac{1}{${q}}$, et $\\sum_{n \\geq 1} n^2 r^n = \\frac{r(1 + r)}{(1 - r)^3}$ pour $|r| < 1$.`,
sinCase
? `$S'(x) = \\sum_{n \\geq 1} \\frac{${ca}n\\cos(nx)}{${q}^n}$, donc $S'(0) = ${a === 1 ? '' : a + ' \\times '}\\frac{1/${q}}{(1 - 1/${q})^2} = ${ansT}$.`
: `$S''(x) = -\\sum_{n \\geq 1} \\frac{${ca}n^2\\cos(nx)}{${q}^n}$, donc $S''(0) = -${a === 1 ? '' : a + ' \\times '}\\frac{\\frac{1}{${q}}\\left(1 + \\frac{1}{${q}}\\right)}{(1 - 1/${q})^3} = ${ansT}$.`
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
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const pw = (x, k) => (k === 1 ? x : `${x}^{${k}}`);
const dt = (x) => G.formatDecimal(x, { text: true });
const mille = (n) => G.formatThousands(n);
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const rep = (l) => `(${l.join(';')})`;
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
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir: retenir[0].toUpperCase() + retenir.slice(1), indice, competence: 'Organiser une démonstration' });
const REEL = '*Entier, décimal ou fraction irréductible.*';
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const ligne = (pts, c, d) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const sdfPosition = () => {
let a, b, c, d;
do { a = rnd(-4, 5, [0]); b = rnd(-4, 5, [0]); c = rnd(1, 4); d = rnd(1, 4); } while (a * d === b * c);
return exo({
title: 'Limite simple selon la position de x', skill: 'Déterminer une limite simple par cas',
statement: r`Pour $n \ge 1$ et $x \ge 0$, on pose
$$f_n(x) = \dfrac{${lin([a, b], ['x^n', ''])}}{${lin([c, d], ['x^n', ''])}}.$$

La suite $(f_n)$ converge simplement vers une fonction $f$ sur $[0 ; +\infty[$. **Donner le triplet formé de $f\left(\frac{1}{2}\right)$, $f(1)$ et $f(2)$.**

*Écrire (a ; b ; c), avec des fractions irréductibles.*`,
answer: rep([qa(b, d), qa(a + b, c + d), qa(a, c)]), placeholder: '(a ; b ; c)',
hint1: r`Que devient $x^n$ quand $n \to +\infty$, pour $0 \le x < 1$, pour $x = 1$, puis pour $x > 1$ ?`, hint2: r`Pour $x > 1$, divise le numérateur et le dénominateur par $x^n$.`,
solution: r`On fixe $x$ et on fait tendre $n$ vers $+\infty$.

• En $x = \frac{1}{2}$, et pour tout $x < 1$ : $x^n \to 0$, donc $f(x) = ${ff(b, d)}$.

• En $x = 1$ : $x^n = 1$ pour tout $n$, donc $f(1) = \dfrac{${a} ${pm(b)}}{${c} + ${d}} = ${ff(a + b, c + d)}$.

• En $x = 2$, et pour tout $x > 1$ : on divise par $x^n$, qui tend vers $+\infty$, donc $f(x) = ${ff(a, c)}$.

La limite $f$ est discontinue en $1$, alors que les $f_n$ sont continues : la convergence n'est pas uniforme.`
});
};
const sdfPoint = () => {
const q = pick([1, 1, 2]), k = rnd(1, 6), a = rnd(1, 5), b = rnd(1, 4), p = rnd(1, 4);
const xn = r`\frac{${p}}{${pw('n', q)}}`, l = [k * p, a + b * p * p];
return exo({
title: 'Tester l\'uniformité sur une suite de points', skill: 'Évaluer l\'écart en des points qui dépendent de n',
statement: r`Pour $n \ge 1$ et $x \ge 0$, on pose $f_n(x) = \dfrac{${lin([k], [`${pw('n', q)}x`])}}{${a} + ${lin([b], [`${pw('n', 2 * q)}x^2`])}}$. La suite $(f_n)$ converge simplement vers la fonction nulle sur $[0 ; +\infty[$.

On choisit les points $x_n = ${xn}$. **Calculer $\ell = \lim\limits_{n \to +\infty} f_n(x_n)$.**

${REEL}`,
answer: qa(...l), placeholder: 'Ex. : 3/4',
hint1: r`Remplace $x$ par $${xn}$ dans l'expression de $f_n(x)$ et simplifie.`, hint2: r`Le nombre obtenu ne dépend plus de $n$. Compare-le à la valeur que donnerait une convergence uniforme.`,
solution: r`On remplace : $${pw('n', q)}x_n = ${p}$ et $${pw('n', 2 * q)}x_n^2 = ${p * p}$. Donc, pour tout $n$,
$$f_n(x_n) = \dfrac{${k * p}}{${a} + ${b * p * p}} = ${ff(...l)}.$$

Ainsi $\ell = ${ff(...l)}$.

**Conséquence.** $\|f_n\|_\infty \ge f_n(x_n) = ${ff(...l)}$ pour tout $n$ : cette norme ne tend pas vers $0$. La convergence n'est pas uniforme sur $[0 ; +\infty[$, bien que la limite simple soit continue.`
});
};
const sdfDomaine = () => {
const forme = rnd(1, 3); let u, ans, lat, sol, h2;
if (forme === 1) {
const k = rnd(1, 4), c = rnd(-6, 6, [0]), D = rnd(2, 6);
u = r`\left(\dfrac{${lin([k, c], ['x', ''])}}{${D}}\right)^n`;
ans = `]${qa(-c - D, k)};${qa(-c + D, k)}[`; lat = r`\left]${ff(-c - D, k)} ; ${ff(-c + D, k)}\right[`;
h2 = r`Une série géométrique $\sum q^n$ converge si et seulement si $|q| < 1$.`;
sol = r`À $x$ fixé, c'est une série géométrique de raison $q = \dfrac{${lin([k, c], ['x', ''])}}{${D}}$. Elle converge si et seulement si $|q| < 1$, c'est-à-dire
$$-${D} < ${lin([k, c], ['x', ''])} < ${D}.$$`;
} else if (forme === 2) {
const k = rnd(1, 5), c = rnd(-5, 7, [0]);
u = r`e^{-n(${lin([k, -c], ['x', ''])})}`; ans = `]${qa(c, k)};+∞[`; lat = r`\left]${ff(c, k)} ; +\infty\right[`;
h2 = r`$e^{-nA} = \left(e^{-A}\right)^n$ : c'est une série géométrique.`;
sol = r`À $x$ fixé, c'est une série géométrique de raison $q = e^{-(${lin([k, -c], ['x', ''])})} > 0$. Elle converge si et seulement si $q < 1$, c'est-à-dire $${lin([k, -c], ['x', ''])} > 0$.`;
} else {
const k = rnd(1, 5), c = rnd(-4, 6, [0]);
u = r`\dfrac{1}{n^{${lin([k, -c], ['x', ''])}}}`; ans = `]${qa(c + 1, k)};+∞[`; lat = r`\left]${ff(c + 1, k)} ; +\infty\right[`;
h2 = r`Une série de Riemann $\sum \frac{1}{n^s}$ converge si et seulement si $s > 1$.`;
sol = r`À $x$ fixé, c'est une série de Riemann d'exposant $s = ${lin([k, -c], ['x', ''])}$. Elle converge si et seulement si $s > 1$, c'est-à-dire $${lin([k], ['x'])} > ${c + 1}$.`;
}
return exo({
title: 'Domaine de convergence simple d\'une série', skill: 'Reconnaître une série numérique de référence à x fixé', answerType: 'intervalle',
statement: r`Pour $x \in \mathbb{R}$, on considère la série de fonctions $\displaystyle\sum_{n \ge 1} ${u}$.

**Pour quels réels $x$ cette série converge-t-elle ?**

*Écrire un intervalle, par exemple ]-1/2 ; 3[ ou ]2 ; +∞[ (on peut écrire +inf).*`,
answer: ans, placeholder: ']a ; b[',
hint1: r`Fixe $x$ : le terme général ne dépend plus que de $n$. Quel type de série numérique reconnais-tu ?`, hint2: h2,
solution: r`${sol}

La série converge simplement sur $${lat}$, et elle diverge ailleurs.`
});
};
const sdfAlternee = () => {
const p = rnd(1, 5), q = rnd(0, 9), M = pick([50, 100, 200, 500, 1000]), n = Math.ceil((M - q) / p) - 1, D = lin([p, q, 1], ['n', '', 'x']);
const reste = (M - p - q) / p;
return exo({
title: 'Majorer un reste alterné indépendamment de x', skill: 'Contrôler uniformément le reste d\'une série alternée',
statement: r`Pour $x \ge 0$, on pose $S(x) = \displaystyle\sum_{n \ge 1} \dfrac{(-1)^n}{${D}}$. On note $R_n(x)$ le reste de rang $n$, c'est-à-dire la somme des termes d'indice $k > n$.

Le critère des séries alternées majore $|R_n(x)|$ par la valeur absolue du premier terme négligé. **Quel est le plus petit entier $n$ pour lequel cette majoration garantit $|R_n(x)| \le \dfrac{1}{${mille(M)}}$ pour tous les $x \ge 0$ à la fois ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Écris le premier terme négligé : son indice est $n + 1$. Pour quel $x \ge 0$ est-il le plus grand ?`, hint2: r`Le majorant doit être indépendant de $x$ : il s'obtient en $x = 0$.`,
solution: r`Pour $x \ge 0$ fixé, $\dfrac{1}{${D}}$ décroît vers $0$. Le critère s'applique :
$$|R_n(x)| \le \dfrac{1}{${lin([p, p + q, 1], ['n', '', 'x'])}} \le \dfrac{1}{${lin([p, p + q], ['n', ''])}}.$$

Le dernier majorant est la valeur en $x = 0$ : il ne dépend pas de $x$. Il tend vers $0$, donc la convergence est uniforme.

On veut $${lin([p, p + q], ['n', ''])} \ge ${mille(M)}$, soit $n \ge ${Number.isInteger(reste) ? mille(reste) : r`\frac{${mille(M - p - q)}}{${p}}`}$. Le plus petit entier est $n = ${mille(n)}$.

**Remarque.** $\|u_n\|_\infty = \dfrac{1}{${lin([p, q], ['n', ''])}}$ est le terme général d'une série divergente : la convergence est uniforme sans être normale.`
});
};
const sdfFigure = () => {
let f, e, m;
do {
f = [rnd(1, 4)]; for (let i = 1; i <= 6; i++) f.push(Math.min(5, Math.max(1, f[i - 1] + rnd(-1, 1))));
e = f.map(() => rnd(-2, 2)); e[rnd(0, 6)] = pick([-3, 3, 2]); m = Math.max(...e.map(Math.abs));
} while (e.filter((x) => Math.abs(x) === m).length > 1 || f.some((y, i) => y + e[i] < 0 || y + e[i] > 7));
const P = plan(0, 6, 0, 7, 40, 30), k = e.findIndex((x) => Math.abs(x) === m);
const A = f.map((y, x) => [x, y]), B = f.map((y, x) => [x, y + e[x]]), px = (l) => l.map(([x, y]) => [P.X(x), P.Y(y)]);
const fig = svg(P.w, P.h, `Quadrillage d'unité 1, x va de 0 à 6. La courbe de f, bleue en pointillés, est la ligne brisée qui joint les points ${points(A)}. La courbe de g, rouge, est la ligne brisée qui joint les points ${points(B)}.`,
P.body + ligne(px(A), BLUE, '7 4') + ligne(px(B), RED) + px(A).map((p) => dot(p[0], p[1], BLUE, 3)).join('') + px(B).map((p) => dot(p[0], p[1], RED, 3)).join(''));
return exo({
title: 'Écart uniforme lu sur une figure', skill: 'Lire une norme uniforme sur deux courbes',
statement: r`Voici les courbes de deux fonctions affines par morceaux sur $[0 ; 6]$ : $f$ (en bleu, pointillés) et $g$ (en rouge). Leurs sommets sont aux points du quadrillage.${fig}**Donner le couple $(x_0 ; \|g - f\|_\infty)$, où $x_0$ est le point où l'écart entre les deux courbes est le plus grand.**`,
answer: rep([k, m]), placeholder: '(x₀ ; écart)',
hint1: r`Pour chaque abscisse, mesure l'écart **vertical** entre les deux courbes. Il compte positivement, quelle que soit la courbe du dessus.`, hint2: r`Entre deux abscisses entières, $g - f$ est affine : le plus grand écart est atteint à une abscisse entière.`,
solution: r`Aux abscisses $0, 1, \dots, 6$, les écarts $|g(x) - f(x)|$ valent $${e.map(Math.abs).join(r`,\; `)}$.

Entre deux entiers consécutifs, $g - f$ est affine, donc $|g - f|$ ne dépasse pas la plus grande des deux valeurs aux bornes. Le maximum est donc $${m}$, atteint en $x_0 = ${k}$.

$\|g - f\|_\infty = ${m}$ : la courbe de $g$ reste dans la bande de demi-largeur $${m}$ autour de celle de $f$, et aucune bande plus étroite ne convient.`
});
};
const sdfInfini = () => {
const q = rnd(2, 6), a = rnd(1, 7), b = rnd(0, 5), c = rnd(1, 4), t = r`\dfrac{${lin([a, b], ['x', ''])}}{${lin([c], ['x'])} + n}`;
return exo({
title: 'Limite d\'une somme de série en l\'infini', skill: 'Échanger une limite et une somme grâce à la convergence normale',
statement: r`Pour $x \ge 0$, on pose $S(x) = \displaystyle\sum_{n \ge 1} \dfrac{1}{${q}^n} \times ${t}$.

**Justifier que l'on peut échanger limite et somme, puis calculer $\lim\limits_{x \to +\infty} S(x)$.**

${REEL}`,
answer: qa(a, c * (q - 1)), placeholder: 'Ex. : 3/4',
hint1: r`Majore $${t}$ par une constante, pour tous $x \ge 0$ et $n \ge 1$ : quel type de convergence obtiens-tu ?`, hint2: r`Le théorème de la double limite demande une convergence uniforme au voisinage de $+\infty$. Ensuite, calcule la limite de chaque terme, puis somme une série géométrique.`,
solution: r`**Convergence.** Pour $x \ge 0$ et $n \ge 1$, $0 \le ${t} \le K$ avec $K = ${ff(a, c)}${b ? ` + ${b}` : ''}$${b ? ', en majorant séparément les deux termes du numérateur' : ''}. Donc $|u_n(x)| \le \dfrac{K}{${q}^n}$ : la série converge normalement, donc uniformément, sur $[0 ; +\infty[$.

**Limite de chaque terme.** À $n$ fixé, $${t} \to ${ff(a, c)}$ quand $x \to +\infty$.

**Double limite.**
$$\lim_{x \to +\infty} S(x) = ${ff(a, c)}\sum_{n \ge 1} \frac{1}{${q}^n} = ${ff(a, c)} \times ${ff(1, q - 1)} = ${ff(a, c * (q - 1))}.$$`
});
};
const sdfForme = (p, q, s) => r`n^{\alpha}\,${pw('x', p)}\,e^{-${pw('n', q)}${pw('x', s)}}`;
const sdfSeuil = () => {
const p = rnd(1, 5), q = rnd(1, 4), s = pick([1, 1, 2]), th = p * q % s ? `${p * q}/${s}` : `${p * q / s}`;
return exo({
title: 'Exposant critique pour la convergence uniforme', skill: 'Calculer une norme uniforme par une étude de fonction', answerType: 'intervalle',
statement: r`Soit $\alpha \in \mathbb{R}$. Pour $n \ge 1$ et $x \ge 0$, on pose $f_n(x) = ${sdfForme(p, q, s)}$. La suite $(f_n)$ converge simplement vers $0$ sur $[0 ; +\infty[$.

**Pour quelles valeurs de $\alpha$ la convergence est-elle uniforme sur $[0 ; +\infty[$ ?**

*Écrire un intervalle, par exemple ]-∞ ; 7/3[ (on peut écrire -inf).*`,
answer: `]-∞;${qa(p * q, s)}[`, placeholder: ']-∞ ; b[',
hint1: r`Cherche le maximum de $f_n$ sur $[0 ; +\infty[$ : pour quel $x$ la dérivée s'annule-t-elle ?`, hint2: r`Le maximum est atteint pour $${pw('n', q)}${pw('x', s)} = ${ff(p, s)}$. Exprime $\|f_n\|_\infty$ sous la forme $C\,n^{\beta}$.`,
solution: r`$f_n$ est positive. Pour $x > 0$, $f_n'(x)$ a le signe de $${p} - ${lin([s], [`${pw('n', q)}${pw('x', s)}`])}$. Le maximum est donc atteint au point $x_n$ tel que $${pw('n', q)}${pw('x_n', s)} = ${ff(p, s)}$.

En ce point, l'exponentielle vaut $e^{-${p % s ? `${p}/${s}` : p / s}}$, qui ne dépend pas de $n$, et $${pw('x_n', p)}$ est égal à une constante fois $n^{-${th}}$. Donc
$$\|f_n\|_\infty = C\,n^{\alpha - ${th}}, \quad C > 0.$$

Cette norme tend vers $0$ si et seulement si $\alpha < ${ff(p * q, s)}$.

La convergence est uniforme pour $\alpha \in \left]-\infty ; ${ff(p * q, s)}\right[$. Pour les autres valeurs, elle est seulement simple.`
});
};
const sdfArgument = () => {
const U = r`La convergence est uniforme : $\|f_n - f\|_\infty \to 0$.`;
const D = r`La convergence n'est pas uniforme : les $f_n$ sont continues, mais la limite simple est discontinue.`;
const P = r`La convergence n'est pas uniforme : la limite simple est continue, mais, pour des points $x_n$ bien choisis, $f_n(x_n) - f(x_n)$ ne tend pas vers $0$.`;
const N = r`La suite ne converge pas simplement sur tout cet ensemble.`;
const k = rnd(2, 9), a = ff(k - 1, k), pi = '+\\infty';
const [f, I, ok, why] = pick([
[r`${k}x^n`, `[0 ; 1]`, D, r`La limite vaut $0$ sur $[0 ; 1[$ et $${k}$ en $x = 1$ : elle est discontinue. Une limite uniforme de fonctions continues serait continue.`],
[r`${k}x^n`, `[0 ; 1[`, P, r`La limite est la fonction nulle, continue. Mais, avec $x_n = 1 - \frac{1}{n}$, $f_n(x_n) = ${k}\left(1 - \frac{1}{n}\right)^n \to \frac{${k}}{e} \neq 0$.`],
[r`x^n`, r`\left[0 ; ${a}\right]`, U, r`La limite est $0$ et $\|f_n\|_\infty = \left(${a}\right)^n \to 0$. Loin de $1$, il n'y a plus de problème.`],
[r`\dfrac{${k}nx}{1 + nx}`, `[0 ; ${pi}[`, D, r`La limite vaut $0$ en $x = 0$ et $${k}$ pour $x > 0$ : elle est discontinue en $0$, alors que les $f_n$ sont continues.`],
[r`\dfrac{nx}{1 + nx}`, `[${k} ; ${pi}[`, U, r`Sur cet intervalle, la limite est $1$ et $|f_n(x) - 1| = \frac{1}{1 + nx} \le \frac{1}{1 + ${k}n} \to 0$. Le majorant ne dépend pas de $x$.`],
[r`${k}nx\,e^{-nx}`, `[0 ; ${pi}[`, P, r`La limite est la fonction nulle, continue. Mais $f_n\left(\frac{1}{n}\right) = \frac{${k}}{e}$ pour tout $n$.`],
[r`nx\,e^{-nx}`, `[${k} ; ${pi}[`, U, r`$t \mapsto t\,e^{-t}$ décroît sur $[1 ; +\infty[$, donc $0 \le f_n(x) \le ${k}n\,e^{-${k}n}$ pour $x \ge ${k}$ : ce majorant tend vers $0$ et ne dépend pas de $x$.`],
[r`\dfrac{${k}x}{n}`, r`\mathbb{R}`, P, r`La limite est la fonction nulle, continue. Mais $f_n(n) = ${k}$ pour tout $n$. En fait, $f_n$ n'est même pas bornée.`],
[r`\dfrac{x^2}{n}`, `[0 ; ${k}]`, U, r`La limite est $0$ et $\|f_n\|_\infty = \frac{${k * k}}{n} \to 0$. L'intervalle est borné : c'est ce qui change tout.`],
[r`\sin\left(x + \dfrac{${k}}{n}\right)`, r`\mathbb{R}`, U, r`La limite est $\sin x$. D'après l'inégalité des accroissements finis, $|f_n(x) - \sin x| \le \frac{${k}}{n}$ pour tout $x$.`],
[r`(-1)^n\,\dfrac{x^n}{${k}^n}`, `[0 ; ${k}]`, N, r`En $x = ${k}$, $f_n(x) = (-1)^n$ n'a pas de limite. Il n'y a donc pas convergence simple sur tout le segment.`],
[r`\dfrac{1}{(1 + ${k}x)^n}`, `[0 ; ${pi}[`, D, r`La limite vaut $1$ en $x = 0$ et $0$ pour $x > 0$ : elle est discontinue, alors que les $f_n$ sont continues.`],
[r`\dfrac{1}{(1 + ${k}x)^n}`, `[1 ; ${pi}[`, U, r`La limite est $0$ et $0 \le f_n(x) \le \frac{1}{${k + 1}^n}$ pour tout $x \ge 1$ : ce majorant tend vers $0$ et ne dépend pas de $x$.`],
[r`${k}\sqrt{x^2 + \dfrac{1}{n^2}}`, r`\mathbb{R}`, U, r`La limite est $${k}|x|$ et $0 \le f_n(x) - ${k}|x| \le \frac{${k}}{n}$. La limite n'est pas dérivable en $0$, mais cela n'empêche pas la convergence uniforme.`]
]);
return qcm({
title: 'Choisir l\'argument qui règle la question', skill: 'Distinguer les raisons d\'une convergence uniforme ou non',
statement: r`On pose $f_n(x) = ${f}$ pour $x \in ${I}$ et $n \ge 1$.

**Quelle affirmation décrit correctement le comportement de la suite $(f_n)$ sur cet ensemble ?**`,
options: [ok, ...[U, D, P, N].filter((x) => x !== ok)],
explanations: ['', ...[
[U, r`Il faudrait un majorant de $|f_n(x) - f(x)|$ qui ne dépend pas de $x$ et qui tend vers $0$. Existe-t-il sur tout l'ensemble donné ?`],
[D, r`Calcule la limite simple en chaque point de l'ensemble, et seulement là. Existe-t-elle partout, et a-t-elle vraiment un saut ?`],
[P, ok === U ? r`Cherche le plus grand écart $|f_n(x) - f(x)|$ sur l'ensemble : s'il tend vers $0$, aucun choix des points $x_n$ ne peut convenir.` : r`Cet argument suppose que la limite simple existe partout et qu'elle est continue. Vérifie-le aux bornes de l'ensemble.`],
[N, r`Fixe $x$ dans l'ensemble, puis fais tendre $n$ vers $+\infty$. Trouves-tu une valeur de $x$ pour laquelle $f_n(x)$ n'a pas de limite ?`]
].filter(([x]) => x !== ok).map(([, m]) => m)],
hint1: r`Commence par la limite simple, sans oublier les bornes de l'ensemble. Existe-t-elle partout ? Est-elle continue ?`, hint2: r`Si la limite est continue, cherche où l'écart est le plus grand : près d'une borne, ou en un point qui dépend de $n$.`,
solution: `${ok}\n\n${why}`
});
};
const sdfJuger = () => juger({
titre: 'Modes de convergence : juger des affirmations', competence: 'Connaître les liens entre les modes de convergence',
sujet: r`$(f_n)$ et $(u_n)$ sont des suites de fonctions définies sur un intervalle $I$ de $\mathbb{R}$, à valeurs réelles. On note $f$ la limite simple de $(f_n)$ quand elle existe.`,
indice: r`Pour chaque affirmation, teste deux exemples : $x^n$ sur $[0 ; 1[$ et la bosse qui glisse.`,
vrai: [
propo(r`Si $\sum u_n$ converge normalement sur $I$, alors $\sum u_n$ converge uniformément sur $I$.`, 1, r`Le reste vérifie $|R_n(x)| \le \sum_{k > n} \|u_k\|_\infty$ : ce majorant ne dépend pas de $x$ et tend vers $0$.`),
propo(r`Si $(f_n)$ converge uniformément vers $f$ sur $I$ et si chaque $f_n$ est bornée, alors $f$ est bornée.`, 1, r`Il existe $n$ tel que $\|f_n - f\|_\infty \le 1$, donc $|f| \le |f_n| + 1$ sur $I$.`),
propo(r`Si $\sum u_n$ converge uniformément sur $I$, alors $\|u_n\|_\infty \to 0$.`, 1, r`$u_n = R_{n-1} - R_n$, donc $\|u_n\|_\infty \le \|R_{n-1}\|_\infty + \|R_n\|_\infty \to 0$.`),
propo(r`Si les $f_n$ sont continues et si $(f_n)$ converge uniformément sur tout segment de $I$, alors $f$ est continue sur $I$.`, 1, r`La continuité en un point ne dépend que des valeurs près de ce point : un segment de $I$ qui contient tous les points de $I$ voisins de lui suffit.`),
propo(r`Si les $f_n$ sont croissantes et convergent simplement vers $f$, alors $f$ est croissante.`, 1, r`Pour $x \le y$, l'inégalité $f_n(x) \le f_n(y)$ passe à la limite. La convergence simple suffit pour une inégalité large.`),
propo(r`Une limite uniforme de fonctions $\mathcal{C}^{\,1}$ peut ne pas être dérivable partout.`, 1, r`$\sqrt{x^2 + \frac{1}{n^2}}$ converge uniformément vers $|x|$, qui n'est pas dérivable en $0$.`)
],
faux: [
propo(r`Si $\sum u_n$ converge uniformément sur $I$, alors $\sum u_n$ converge normalement sur $I$.`, 0, r`$\sum \frac{(-1)^n}{n + x}$ converge uniformément sur $[0 ; +\infty[$, mais $\|u_n\|_\infty = \frac{1}{n}$.`),
propo(r`Si les $f_n$ sont continues et convergent simplement vers une fonction continue, alors la convergence est uniforme.`, 0, r`$nx\,e^{-nx}$ sur $[0 ; +\infty[$ tend vers $0$, mais prend la valeur $\frac{1}{e}$ en $\frac{1}{n}$.`),
propo(r`Si $(f_n)$ converge uniformément sur tout segment de $I$, alors elle converge uniformément sur $I$.`, 0, r`$x^n$ converge uniformément sur chaque $[0 ; a]$ avec $a < 1$, mais pas sur $[0 ; 1[$.`),
propo(r`Si $I = [0 ; 1]$, si les $f_n$ sont continues et si $\int_0^{\,1} f_n \to \int_0^{\,1} f$, alors $(f_n)$ converge uniformément vers $f$.`, 0, r`Pour $x^n$, l'intégrale $\frac{1}{n+1}$ tend vers $0$, qui est l'intégrale de la limite, mais la convergence n'est pas uniforme.`),
propo(r`Si $(f_n)$ converge uniformément vers $f$ et si les $f_n$ et $f$ sont $\mathcal{C}^{\,1}$, alors $(f_n')$ converge simplement vers $f'$.`, 0, r`$\frac{\sin(nx)}{n}$ converge uniformément vers $0$ sur $\mathbb{R}$, mais sa dérivée $\cos(nx)$ vaut $1$ en $0$ pour tout $n$.`),
propo(r`Si $I = [0 ; +\infty[$ et si $|u_n(x)| \le \frac{x}{n^2}$ pour tous $x \in I$ et $n \ge 1$, alors $\sum u_n$ converge normalement sur $I$.`, 0, r`Le majorant dépend de $x$ et n'est pas borné. Pour $u_n(x) = \frac{x}{n^2}$, le sup de $|u_n|$ est infini.`)
]
});
const sdfErreur = () => {
const k = rnd(2, 9), b = pick([
{ intro: r`Un étudiant étudie $f_n(x) = \dfrac{nx}{1 + ${k}n^2x^2}$ sur $[0 ; +\infty[$.`, fausse: 3,
lignes: [r`Pour $x = 0$, $f_n(0) = 0$ pour tout $n$.`, r`Pour $x > 0$ fixé, $0 \le f_n(x) \le \dfrac{1}{${k}nx}$, donc $f_n(x) \to 0$ : la limite simple est la fonction nulle.`, r`Pour tout $x > 0$, $|f_n(x)| \le \dfrac{1}{${k}nx}$ et ce majorant tend vers $0$, donc $\|f_n\|_\infty \to 0$.`, r`La convergence est donc uniforme sur $[0 ; +\infty[$.`],
pourquoi: r`Le majorant $\frac{1}{${k}nx}$ dépend de $x$ et n'est pas borné près de $0$ : il ne dit rien sur $\|f_n\|_\infty$.`, correction: r`On évalue au point $x_n = \frac{1}{n}$ : $f_n(x_n) = \frac{1}{${k + 1}}$ pour tout $n$. Donc $\|f_n\|_\infty$ ne tend pas vers $0$ et la convergence n'est pas uniforme.` },
{ intro: r`Une étudiante veut dériver $S(x) = \displaystyle\sum_{n \ge 1} \frac{\sin(nx)}{${k}n^2}$ sur $\mathbb{R}$.`, fausse: 3,
lignes: [r`Les fonctions $u_n(x) = \dfrac{\sin(nx)}{${k}n^2}$ sont de classe $\mathcal{C}^{\,1}$, et $u_n'(x) = \dfrac{\cos(nx)}{${k}n}$.`, r`$|u_n(x)| \le \dfrac{1}{${k}n^2}$, donc $\sum u_n$ converge normalement sur $\mathbb{R}$ et $S$ est continue.`, r`Comme $\sum u_n$ converge normalement, on peut dériver terme à terme.`, r`Donc $S$ est $\mathcal{C}^{\,1}$ et $S'(0) = \displaystyle\sum_{n \ge 1} \frac{1}{${k}n}$.`],
pourquoi: r`Pour dériver terme à terme, c'est la série des dérivées $\sum u_n'$ qui doit converger uniformément, pas $\sum u_n$.`, correction: r`En $x = 0$, $\sum u_n'(0) = \sum \frac{1}{${k}n}$ diverge : le théorème ne s'applique pas. Les arguments donnés montrent seulement que $S$ est continue.` },
{ intro: r`Un étudiant étudie la série $\displaystyle\sum_{n \ge 0} ${k}x^n(1 - x)$ sur $[0 ; 1]$.`, fausse: 4,
lignes: [r`Pour $x \in [0 ; 1[$, la somme vaut $${k}(1 - x) \times \dfrac{1}{1 - x} = ${k}$.`, r`En $x = 1$, tous les termes sont nuls : la somme vaut $0$.`, r`La série converge donc simplement sur $[0 ; 1]$, et sa somme $S$ est discontinue en $1$.`, r`Comme chaque terme est continu et comme la série converge en tout point, la convergence est uniforme.`],
pourquoi: r`Converger en tout point, c'est seulement la convergence simple. La ligne $3$ prouve même le contraire : si la convergence était uniforme, la somme serait continue.`, correction: r`$S$ est discontinue en $1$, alors que les termes sont continus : la convergence n'est pas uniforme sur $[0 ; 1]$. Elle l'est sur tout $[0 ; a]$ avec $a < 1$.` },
{ intro: r`Une étudiante cherche la limite de $\displaystyle\int_0^{\,1} f_n(x)\,dx$, où $f_n(x) = ${k}n^2x\,e^{-nx}$.`, fausse: 2,
lignes: [r`Pour tout $x \in [0 ; 1]$ fixé, $f_n(x) \to 0$ (par croissances comparées si $x > 0$).`, r`Les $f_n$ sont continues et leur limite simple est continue, donc $\|f_n\|_\infty \to 0$ sur $[0 ; 1]$.`, r`La convergence est uniforme sur le segment $[0 ; 1]$, donc on peut échanger limite et intégrale.`, r`Donc $\displaystyle\int_0^{\,1} f_n(x)\,dx \to 0$.`],
pourquoi: r`La convergence simple vers une fonction continue n'entraîne pas la convergence uniforme. Ici, $f_n\left(\frac{1}{n}\right) = \frac{${k}n}{e} \to +\infty$.`, correction: r`On calcule directement, avec $u = nx$ : $\int_0^{\,1} f_n(x)\,dx = ${k}\int_0^n u\,e^{-u}\,du \to ${k}$. La limite est $${k}$, et non $0$.` }
]);
return G._errorQuestion(Object.assign({ sujet: 'convergence uniforme et échange de limites', competence: 'Contrôler les hypothèses d\'un échange de limites', indice: 'Pour chaque ligne, demande-toi quel théorème est utilisé et si ses hypothèses sont vérifiées.', indice2: 'Un majorant utile ne dépend pas de $x$, et une dérivation terme à terme porte sur la série des dérivées.' }, b), 'L3-SDF', 3);
};
const sdfOrdre = () => pick([
() => preuve('une limite uniforme de fonctions continues est continue', r`$(f_n)$ converge uniformément vers $f$ sur un intervalle $I$, et chaque $f_n$ est continue en $a \in I$. On veut montrer que $f$ est continue en $a$.`, [
r`Soit $\varepsilon > 0$. Par convergence uniforme, on choisit un entier $N$ tel que $\|f_N - f\|_\infty \le \varepsilon$.`,
r`Cette fonction $f_N$, maintenant fixée, est continue en $a$ : il existe $\eta > 0$ tel que $|f_N(x) - f_N(a)| \le \varepsilon$ dès que $|x - a| \le \eta$.`,
r`Pour un tel $x$, on écrit $|f(x) - f(a)| \le |f(x) - f_N(x)| + |f_N(x) - f_N(a)| + |f_N(a) - f(a)|$.`,
r`Chacun de ces trois termes est au plus $\varepsilon$, donc $|f(x) - f(a)| \le 3\varepsilon$ : $f$ est continue en $a$.`
], r`l'entier $N$ est choisi **avant** $\eta$, et il convient pour tous les $x$ : c'est là que sert l'uniformité.`),
() => preuve('la convergence normale entraîne la convergence uniforme', r`$\sum u_n$ est une série de fonctions à valeurs réelles qui converge normalement sur $A$. On veut montrer qu'elle converge uniformément sur $A$.`, [
r`Pour tout $x \in A$, $|u_n(x)| \le \|u_n\|_\infty$, et la série $\sum \|u_n\|_\infty$ converge par hypothèse.`,
r`Par comparaison, la série numérique $\sum u_n(x)$ converge absolument, donc elle converge, pour chaque $x \in A$.`,
r`Son reste $R_n(x) = \sum_{k > n} u_k(x)$ a donc un sens, et $|R_n(x)| \le \sum_{k > n} \|u_k\|_\infty$.`,
r`Le second membre de cette inégalité ne dépend pas de $x$, d'où $\|R_n\|_\infty \le \sum_{k > n} \|u_k\|_\infty$.`,
r`Ce dernier majorant est le reste d'une série convergente : il tend vers $0$, donc $\|R_n\|_\infty \to 0$.`
], r`il faut d'abord la convergence simple, pour que le reste existe. Ensuite, on majore ce reste indépendamment de $x$.`),
() => preuve('dériver une limite de fonctions', r`Les $f_n$ sont $\mathcal{C}^{\,1}$ sur $[a ; b]$, $f_n(a) \to \ell$, et $(f_n')$ converge uniformément vers $g$ sur $[a ; b]$. On veut montrer que $(f_n)$ converge simplement vers une fonction $\mathcal{C}^{\,1}$ de dérivée $g$.`, [
r`Comme $f_n$ est $\mathcal{C}^{\,1}$, on a $f_n(x) = f_n(a) + \int_a^x f_n'(t)\,dt$ pour tout $x \in [a ; b]$.`,
r`Dans cette égalité, l'intégrale tend vers $\int_a^x g(t)\,dt$, car $(f_n')$ converge uniformément vers $g$ sur un segment.`,
r`Comme de plus $f_n(a) \to \ell$, on en déduit que $f_n(x)$ tend vers $f(x) = \ell + \int_a^x g(t)\,dt$.`,
r`Dans cette formule pour $f$, la fonction $g$ est continue, comme limite uniforme des fonctions continues $f_n'$.`,
r`On dérive donc l'intégrale par rapport à sa borne $x$ : $f$ est $\mathcal{C}^{\,1}$ et $f' = g$.`
], r`on ne dérive jamais une limite directement : on passe par l'intégrale, qui supporte la convergence uniforme.`, r`Le départ est une formule vraie pour chaque $f_n$, sans aucune limite.`)
])();
const sdfDeuxSeuils = () => {
const p = rnd(1, 4), q = rnd(1, 4);
return exo({
title: 'Deux seuils : norme uniforme et intégrale', skill: 'Comparer convergence uniforme et convergence des intégrales',
statement: r`Soit $\alpha \in \mathbb{R}$. Pour $n \ge 1$ et $x \ge 0$, on pose $f_n(x) = ${sdfForme(p, q, 1)}$. La limite simple est la fonction nulle.

1. $(f_n)$ converge uniformément vers $0$ sur $[0 ; +\infty[$ si et seulement si $\alpha < A$.
2. $\displaystyle\int_0^{+\infty} f_n(x)\,dx \to 0$ si et seulement si $\alpha < B$.

**Donner le couple $(A ; B)$.**`,
answer: rep([p * q, q * (p + 1)]), placeholder: '(A ; B)',
hint1: r`Le changement de variable $u = ${pw('n', q)}x$ sert aux deux questions : il fait sortir toute la dépendance en $n$.`, hint2: r`Avec $u = ${pw('n', q)}x$ : $f_n(x) = n^{\alpha - ${p * q}}\,${pw('u', p)}e^{-u}$ et $dx = \dfrac{du}{${pw('n', q)}}$.`,
solution: r`On pose $u = ${pw('n', q)}x$. Alors $${pw('x', p)} = \dfrac{${pw('u', p)}}{${pw('n', p * q)}}$ et $f_n(x) = n^{\alpha - ${p * q}}\,${pw('u', p)}e^{-u}$.

**1.** Quand $x$ décrit $[0 ; +\infty[$, $u$ aussi. Donc $\|f_n\|_\infty = n^{\alpha - ${p * q}} \times \sup\limits_{u \ge 0} ${pw('u', p)}e^{-u}$, et ce dernier sup est un nombre fixe, fini et non nul. La norme tend vers $0$ si et seulement si $\alpha < ${p * q}$.

**2.** Comme $dx = \dfrac{du}{${pw('n', q)}}$, on trouve $\displaystyle\int_0^{+\infty} f_n = n^{\alpha - ${p * q} - ${q}} \int_0^{+\infty} ${pw('u', p)}e^{-u}\,du = ${fact(p) === 1 ? '' : `${fact(p)}\\,`}n^{\alpha - ${q * (p + 1)}}$. Elle tend vers $0$ si et seulement si $\alpha < ${q * (p + 1)}$.

$(A ; B) = (${p * q} ; ${q * (p + 1)})$. Pour $${p * q} \le \alpha < ${q * (p + 1)}$, les intégrales tendent vers $0$ **sans** convergence uniforme.`
});
};
const sdfDeriver = () => {
const k = rnd(2, 7), m = rnd(1, 2), c = rnd(1, 5), n0 = m === 1 ? k : k * (k + 1), den = (k - 1) ** (m + 1);
return exo({
title: 'Somme obtenue par dérivation terme à terme', skill: 'Dériver une série de fonctions pour calculer une somme',
statement: r`Pour $x > 0$, on pose $T(x) = \displaystyle\sum_{n \ge 1} e^{-nx}$.

1. Exprimer $T(x)$ à l'aide de $e^x$, puis justifier que $T$ est $${m === 1 ? r`\mathcal{C}^{\,1}` : r`\mathcal{C}^2`}$ sur $]0 ; +\infty[$ et se dérive terme à terme.
2. En déduire $\displaystyle\sum_{n \ge 1} \dfrac{${lin([c], [pw('n', m)])}}{${k}^n}$.

**Donner la valeur de cette dernière somme.**

${REEL}`,
answer: qa(c * n0, den), placeholder: 'Ex. : 3/4',
hint1: r`$e^{-nx} = \left(e^{-x}\right)^n$ : la somme est géométrique. Pour la dérivation, travaille sur $[a ; +\infty[$ avec $a > 0$.`, hint2: r`$T(x) = \dfrac{1}{e^x - 1}$. ${m === 1 ? r`Dérive une fois` : r`Dérive deux fois`}, puis remplace $x$ par $\ln ${k}$.`,
solution: r`**1.** $T(x) = \dfrac{e^{-x}}{1 - e^{-x}} = \dfrac{1}{e^x - 1}$. Sur $[a ; +\infty[$ avec $a > 0$, ${m === 1 ? r`la dérivée de $e^{-nx}$ est majorée en valeur absolue par $n\,e^{-na}$` : r`les dérivées d'ordre $1$ et $2$ de $e^{-nx}$ sont majorées en valeur absolue par $n^2e^{-na}$`}, terme général d'une série convergente. ${m === 1 ? 'La série des dérivées converge' : 'Les séries dérivées convergent'} normalement sur chaque $[a ; +\infty[$, donc on dérive terme à terme sur $]0 ; +\infty[$.

**2.** ${m === 1 ? r`$-T'(x) = \displaystyle\sum_{n \ge 1} n\,e^{-nx} = \dfrac{e^x}{(e^x - 1)^2}$.` : r`$T''(x) = \displaystyle\sum_{n \ge 1} n^2e^{-nx} = \dfrac{e^x(e^x + 1)}{(e^x - 1)^3}$.`}

Pour $x = \ln ${k}$, $e^{-nx} = \dfrac{1}{${k}^n}$. On obtient $\displaystyle\sum_{n \ge 1} \dfrac{${pw('n', m)}}{${k}^n} = ${m === 1 ? r`\dfrac{${k}}{${k - 1}^2}` : r`\dfrac{${k} \times ${k + 1}}{${k - 1}^3}`} = ${ff(n0, den)}$${c === 1 ? '.' : r`, puis, en multipliant par $${c}$, la valeur $${ff(c * n0, den)}$.`}`
});
};
const sdfInverse = () => {
const alt = Math.random() < 0.5; let p, q;
if (alt) { q = rnd(2, 9); do { p = q + rnd(1, q - 1); } while (pgcd(p, q) > 1); } else { q = rnd(1, 7); do { p = q + rnd(1, 9); } while (pgcd(p, q) > 1); }
const ans = alt ? [p - q, q] : [p - q, p], t = alt ? r`\dfrac{(-1)^n a^{n+1}}{n + 1}` : r`\dfrac{a^{n+1}}{n + 1}`;
return exo({
title: 'Retrouver la borne par intégration terme à terme', skill: 'Reconnaître une série intégrée terme à terme',
statement: r`On cherche le réel $a \in \left]0 ; 1\right[$ tel que
$$\sum_{n \ge 0} ${t} = \ln\left(${ff(p, q)}\right).$$

**Quelle est la valeur de $a$ ?**

*Écrire une fraction irréductible.*`,
answer: qa(...ans), placeholder: 'Ex. : 3/4',
hint1: r`Écris $\dfrac{a^{n+1}}{n + 1}$ comme l'intégrale d'une fonction simple sur $[0 ; a]$.`, hint2: r`$\displaystyle\sum_{n \ge 0} ${alt ? '(-1)^n' : ''}t^n = \dfrac{1}{1 ${alt ? '+' : '-'} t}$ converge normalement sur $[0 ; a]$, car $a < 1$.`,
solution: r`$\dfrac{a^{n+1}}{n + 1} = \displaystyle\int_0^a t^n\,dt$. Sur $[0 ; a]$, $|t^n| \le a^n$ et $\sum a^n$ converge, car $a < 1$ : la série $\sum ${alt ? '(-1)^n' : ''}t^n$ converge normalement et s'intègre terme à terme.

$$\sum_{n \ge 0} ${t} = \int_0^a \frac{dt}{1 ${alt ? '+' : '-'} t} = ${alt ? r`\ln(1 + a)` : r`-\ln(1 - a) = \ln\left(\frac{1}{1 - a}\right)`}.$$

Il reste à résoudre ${alt ? r`$1 + a = ${ff(p, q)}$` : r`$\dfrac{1}{1 - a} = ${ff(p, q)}$, soit $1 - a = ${ff(q, p)}$`} : $a = ${ff(...ans)}$. On a bien $0 < a < 1$.`
});
};
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-SDF'(tier) {
return tire(tier, {
1: [sdfPosition, sdfPoint, sdfDomaine],
2: [sdfAlternee, sdfFigure, sdfInfini],
3: [sdfSeuil, sdfArgument, sdfJuger, sdfErreur, sdfOrdre],
4: [sdfDeuxSeuils, sdfDeriver, sdfInverse, sdfOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-SDF"] = "5b0c22";
