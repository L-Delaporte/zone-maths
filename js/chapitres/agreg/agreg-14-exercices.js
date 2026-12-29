// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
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
generateL3_SER(tier) {
const more = this._L23_more('L3SER', tier);
if (more) return more;
const C = 'L3-SER';
if (tier === 1) {
const a = this.randInt(2, 9);
const p = this.randInt(0, 3);
const np = p === 0 ? '' : p === 1 ? 'n' : `n^${p}`;
const fam = this.randChoice([0, 0, 1, 1, 3, 3, 3, 4, 4, 2, 5]);
let coef;
let R;
let ell = null;
if (fam === 0) { coef = p === 0 ? `\\frac{1}{${a}^n}` : `\\frac{${np}}{${a}^n}`; R = String(a); ell = this.frac(1, a); }
else if (fam === 1) { coef = np ? `${np}\\,${a}^n` : `${a}^n`; R = this.frac(1, a); ell = String(a); }
else if (fam === 2) { coef = Math.random() < 0.5 ? `\\frac{${a}^n}{n!}` : `\\frac{${np || 'n'}}{n!}`; R = '+\\infty'; }
else if (fam === 5) { coef = Math.random() < 0.5 ? `\\frac{n!}{${a}^n}` : `\\frac{n!}{${np || 'n'}}`; R = '0'; }
else {
let b = 1;
if (fam === 3) { do { b = this.randInt(2, 9); } while (this.gcd(a, b) !== 1); }
coef = `\\frac{${Math.random() < 0.4 ? `(-${a})^n` : `${a}^n`}}{${[np || (fam === 4 ? 'n' : ''), b > 1 ? `${b}^n` : ''].filter(Boolean).join('\\,')}}`;
R = this.frac(b, a); ell = this.frac(a, b);
}
return this.makeMcq(C, 1, 'Rayon de convergence par la règle de d\'Alembert',
'Calculer un rayon de convergence',
`Quel est le rayon de convergence $R$ de la série entière $\\sum_{n \\geq 1} ${coef}\\, z^n$ ?`,
`$R = ${R}$`,
[[ell && ell !== R ? ell : String(a), ell && 'C\'est la limite $\\ell$ du rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ : le rayon de convergence en est l\'inverse.'], [this.frac(1, a), ell && `Le facteur $${a}^n$ est pris en compte, mais pas l'autre puissance $n$-ième du coefficient.`], ['1', 'Ce serait le rayon si les coefficients ne contenaient que des puissances de $n$ : ici, un autre facteur l\'emporte.'], ['+\\infty', 'Un rayon infini suppose que le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tende vers $0$ : calculer sa limite.'], ['0', 'Un rayon nul suppose que le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tende vers $+\\infty$ : calculer sa limite.'], [String(a * a), ell && `D'un coefficient au suivant, $${a}$ n'apparaît qu'une fois de plus : d'où viendrait son carré ?`]].map(([v, m]) => [`$R = ${v}$`, m || 'Une factorielle figure dans le coefficient : le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ a-t-il alors une limite finie et non nulle ?']),
'Règle de d\'Alembert : si $\\left|\\frac{a_{n+1}}{a_n}\\right| \\to \\ell$, alors $R = \\frac{1}{\\ell}$ (rayon infini si le rapport tend vers $0$, nul s\'il tend vers l\'infini).',
'Les facteurs polynomiaux en $n$ ne modifient pas le rayon. Compare ce qui reste : puissances $n$-ièmes et factorielle.',
`${fam === 2 ? 'Le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tend vers $0$ (la factorielle du dénominateur l\'emporte)' : fam === 5 ? 'Le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tend vers $+\\infty$ (la factorielle du numérateur l\'emporte)' : `Le rapport $\\left|\\frac{a_{n+1}}{a_n}\\right|$ tend vers $${ell}$`}, donc $R = ${R}$.`);
}
if (tier === 2) {
const m = this.randInt(2, 5);
const k = this.randInt(2, 3);
const A = m ** k;
if (A > 130) return this.generateL3_SER(2);
const inv = Math.random() < 0.5;
const coef = inv ? `\\frac{z^{${k}n}}{${A}^n}` : `${A}^n z^{${k}n}`;
const R = inv ? String(m) : this.frac(1, m);
return this.makeMcq(C, 2, 'Rayon de convergence d\'une série lacunaire',
'Se ramener à une série géométrique en $z^k$',
`Quel est le rayon de convergence de la série entière $\\sum_{n \\geq 0} ${coef}$ ?`,
`$R = ${R}$`,
[[A, inv ? `C'est la condition sur $w = z^{${k}}$ : il reste à revenir à $|z|$.` : `Tester $z = 1$ : la série $\\sum ${A}^n$ converge-t-elle ? Le rayon peut-il alors dépasser $1$ ?`], [this.frac(1, A), inv ? `Tester $z = 1$ : la série $\\sum \\frac{1}{${A}^n}$ converge, donc le rayon est au moins égal à $1$.` : `C'est la condition sur $w = z^{${k}}$ : il reste à revenir à $|z|$.`], [inv ? this.frac(1, m) : m, inv ? `Le rayon est inversé. Tester $z = 1$ : la série $\\sum \\frac{1}{${A}^n}$ converge, donc le rayon est au moins égal à $1$.` : `Le rayon est inversé. Tester $z = 1$ : la série $\\sum ${A}^n$ diverge, donc le rayon est au plus égal à $1$.`], ['1', `Ce serait le rayon de $\\sum z^{${k}n}$ : le facteur ${inv ? `$\\frac{1}{${A}^n}$` : `$${A}^n$`} change la condition de convergence.`], [this.frac(1, k), `L'exposant $${k}$ de $z^{${k}n}$ se traduit par une racine ${k === 2 ? 'carrée' : 'cubique'}, pas par une division par $${k}$.`]].map(([v, msg]) => [`$R = ${v}$`, msg]),
`Pose $w = z^{${k}}$ : la série devient géométrique en $w$.`,
`Elle converge si et seulement si $|${inv ? `\\frac{z^{${k}}}{${A}}` : `${A}z^{${k}}`}| < 1$.`,
`La série converge si et seulement si $${inv ? `|z|^{${k}} < ${A}` : `|z|^{${k}} < ${this.frac(1, A)}`}$, c'est-à-dire $|z| < ${R}$ (car $${A} = ${m}^{${k}}$). Donc $R = ${R}$.`);
}
if (tier === 3) {
const a = this.randInt(2, 9);
const fam = this.randInt(0, 3);
let S;
let ans;
let wrong;
let sol;
if (fam === 0) {
S = `\\sum_{n \\geq 0} \\frac{n + 1}{${a}^n}`; ans = this.frac(a * a, (a - 1) ** 2);
wrong = [[this.frac(a, (a - 1) ** 2), `C'est la somme $\\sum \\frac{n}{${a}^n}$ : le numérateur donné est $n + 1$.`], [this.frac(a, a - 1), `C'est la somme géométrique $\\sum \\frac{1}{${a}^n}$ : le facteur $n + 1$ a été oublié.`], [this.frac(1, (a - 1) ** 2), `Dans $\\frac{1}{(1 - x)^2}$, on a $1 - x = ${this.frac(a - 1, a)}$ : son dénominateur doit être élevé au carré lui aussi.`], [this.frac(a * a, a - 1), 'Dériver $\\frac{1}{1 - x}$ donne un carré au dénominateur : ici, il porte seulement sur le numérateur.'], [a === 2 ? '2\\ln 2' : `${a}\\ln\\left(${this.frac(a, a - 1)}\\right)`, 'C\'est la somme obtenue en divisant par $n + 1$ : pour multiplier par $n + 1$, il faut dériver la série géométrique, pas l\'intégrer.'], [this.frac(1, a - 1), `C'est la somme $\\sum_{n \\geq 1} \\frac{1}{${a}^n}$ : il manque le premier terme et le facteur $n + 1$.`], [this.frac(a * a, (a + 1) ** 2), `C'est la valeur de $\\frac{1}{(1 + x)^2}$, donc d'une somme à signes alternés : ici, tous les termes sont positifs.`]];
sol = `On dérive $\\sum x^n = \\frac{1}{1 - x}$ : $\\sum_{n \\geq 0} (n + 1)x^n = \\frac{1}{(1 - x)^2}$ pour $|x| < 1$. En $x = ${this.frac(1, a)}$ : $\\frac{1}{(1 - ${this.frac(1, a)})^2} = ${ans}$.`;
} else if (fam === 1) {
S = `\\sum_{n \\geq 1} \\frac{n}{${a}^n}`; ans = this.frac(a, (a - 1) ** 2);
wrong = [[this.frac(a * a, (a - 1) ** 2), `C'est la somme $\\sum_{n \\geq 0} \\frac{n + 1}{${a}^n}$ : le numérateur donné est $n$.`], [this.frac(1, a - 1), `C'est la somme géométrique $\\sum_{n \\geq 1} \\frac{1}{${a}^n}$ : le facteur $n$ a été oublié.`], [this.frac(a, a - 1), `C'est la somme géométrique $\\sum_{n \\geq 0} \\frac{1}{${a}^n}$ : le facteur $n$ a été oublié.`], [this.frac(1, (a - 1) ** 2), `Avec $x = \\frac{1}{${a}}$, reprendre la simplification de $\\frac{x}{(1 - x)^2}$ : une puissance de $${a}$ a disparu.`], [a === 2 ? '\\ln 2' : `\\ln\\left(${this.frac(a, a - 1)}\\right)`, 'C\'est la somme obtenue en divisant par $n$ : pour multiplier par $n$, il faut dériver la série géométrique, pas l\'intégrer.'], [this.frac(a, (a + 1) ** 2), 'C\'est la valeur de $\\frac{x}{(1 + x)^2}$, donc d\'une somme à signes alternés : ici, tous les termes sont positifs.'], [this.frac(a * (a + 1), (a - 1) ** 3), `C'est la somme $\\sum \\frac{n^2}{${a}^n}$ : une dérivation de trop.`]];
sol = `On a $\\sum_{n \\geq 1} nx^n = \\frac{x}{(1 - x)^2}$ pour $|x| < 1$. En $x = ${this.frac(1, a)}$ : $${ans}$.`;
} else if (fam === 2) {
S = `\\sum_{n \\geq 1} \\frac{1}{n\\, ${a}^n}`; ans = `\\ln\\left(${this.frac(a, a - 1)}\\right)`;
wrong = [...(a === 2 ? [] : [[`\\ln(${a})`, `Dans $-\\ln(1 - x)$ avec $x = \\frac{1}{${a}}$, le nombre $1 - x$ a été remplacé par $x$.`]]), [`\\ln\\left(${this.frac(a - 1, a)}\\right)`, 'Ce logarithme est négatif, alors que tous les termes de la somme sont positifs : un signe a été perdu.'], [this.frac(1, a - 1), `C'est la somme géométrique $\\sum_{n \\geq 1} \\frac{1}{${a}^n}$ : le facteur $\\frac{1}{n}$ a été oublié.`], [`e^{${this.frac(1, a)}}`, 'L\'exponentielle correspond à des coefficients $\\frac{1}{n!}$ : ici, ce sont des $\\frac{1}{n}$.']];
sol = `On a $\\sum_{n \\geq 1} \\frac{x^n}{n} = -\\ln(1 - x)$ pour $|x| < 1$. En $x = ${this.frac(1, a)}$ : $-\\ln\\left(${this.frac(a - 1, a)}\\right) = ${ans}$.`;
} else {
const c = this.randInt(2, 6);
const alt = Math.random() < 0.5;
S = alt ? `\\sum_{n \\geq 0} \\frac{(-${c})^n}{n!}` : `\\sum_{n \\geq 0} \\frac{${c}^n}{n!}`;
ans = `e^{${alt ? '-' : ''}${c}}`;
wrong = [[`e^{${alt ? '' : '-'}${c}}`, alt ? `La série de l'exponentielle est reconnue, mais en quel nombre ? Le signe est à l'intérieur de la puissance $(-${c})^n$.` : 'La série de l\'exponentielle est reconnue, mais tous les termes sont positifs : la somme dépasse son premier terme, $1$.'], [`${c}e`, `C'est la somme $\\sum \\frac{${c}}{n!}$ : ici, le nombre est élevé à la puissance $n$, il ne sort pas en facteur.`], [`e^{${c * c}}`, `La série de l'exponentielle est reconnue, mais $${c * c}$ n'est pas le nombre élevé à la puissance $n$.`], [`\\frac{1}{1 ${alt ? '+' : '-'} ${c}}`, 'C\'est la formule de la série géométrique, qui diverge ici : la factorielle du dénominateur a été oubliée.']];
sol = `C'est la série exponentielle $\\sum \\frac{x^n}{n!} = e^x$ (rayon infini) évaluée en $x = ${alt ? '-' : ''}${c}$ : la somme vaut $${ans}$.`;
}
return this.makeMcq(C, 3, 'Calcul de la somme d\'une série par les séries entières',
'Dériver ou intégrer terme à terme une série entière usuelle',
`Calculer la somme $S = ${S}$.`,
`$S = ${ans}$`,
wrong.map(([w, m]) => [`$S = ${w}$`, m]),
'Reconnais une série entière usuelle évaluée en un point de son disque de convergence.',
'On peut dériver ou intégrer terme à terme à l\'intérieur du disque de convergence.',
sol);
}
let a;
let b;
do { a = this.randNonZero(-3, 3); b = this.randNonZero(-3, 3); } while (a === b);
const k = this.randInt(2, 4);
let ck = 0;
for (let j = 0; j <= k; j++) ck += a ** j * b ** (k - j);
const fx = `\\frac{1}{(${this.poly([[1, ''], [-a, 'x']])})(${this.poly([[1, ''], [-b, 'x']])})}`;
if (Math.random() < 0.7) {
return this.makeMcq(C, 4, 'Coefficient d\'un développement en série entière',
'Effectuer le produit de Cauchy de deux séries géométriques',
`Soit $f(x) = ${fx}$. Quel est le coefficient de $x^{${k}}$ dans le développement en série entière de $f$ en $0$ ?`,
`$${ck}$`,
[a ** k + b ** k, (a * b) ** k, (a + b) ** k, ck + a * b, -ck, ck + 1, ck - 1, a ** k * b ** k + 1].map((v) => `$${v}$`),
'$\\frac{1}{1 - ax} = \\sum_{n \\geq 0} a^n x^n$ pour $|x| < \\frac{1}{|a|}$.',
`Le coefficient de $x^{${k}}$ du produit vaut $\\sum_{j=0}^{${k}} ${this.paren(a)}^j ${this.paren(b)}^{${k}-j}$.`,
`Par produit de Cauchy, le coefficient de $x^{${k}}$ est $\\sum_{j=0}^{${k}} ${this.paren(a)}^j \\times ${this.paren(b)}^{${k} - j} = ${ck}$.`);
}
const R = this.frac(1, Math.max(Math.abs(a), Math.abs(b)));
return this.makeMcq(C, 4, 'Rayon de convergence d\'une fraction rationnelle',
'Relier rayon de convergence et pôles',
`Quel est le rayon de convergence du développement en série entière en $0$ de $f(x) = ${fx}$ ?`,
`$R = ${R}$`,
[`$R = ${this.frac(1, Math.min(Math.abs(a), Math.abs(b)))}$`, `$R = ${Math.max(Math.abs(a), Math.abs(b))}$`, '$R = 1$', `$R = ${this.frac(1, Math.abs(a * b))}$`, `$R = ${this.frac(1, Math.abs(a) + Math.abs(b))}$`],
'Le rayon est le minimum des rayons des deux séries géométriques.',
`Les pôles de $f$ sont $${this.frac(1, a)}$ et $${this.frac(1, b)}$.`,
`$\\frac{1}{1 - ax}$ a pour rayon $\\frac{1}{|a|}$. Le DSE de $f$ (produit, ou décomposition en éléments simples) a pour rayon $\\min\\left(\\frac{1}{|${a}|}, \\frac{1}{|${b}|}\\right) = ${R}$, distance de $0$ au pôle le plus proche.`);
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
_L3SER_fams(tier) {
return { 1: [this._L3SER_hadamard, this._L3SER_geoSum], 2: [this._L3SER_sumR, this._L3SER_nxn], 3: [this._L3SER_cauchyCoef, this._L3SER_edo], 4: [this._L3SER_binom] }[tier];
},
_L3SER_hadamard() {
let p, q;
do { p = this.randInt(1, 6); q = this.randInt(1, 6); } while (p === q || this.gcd(p, q) !== 1);
const k = this.randInt(0, 3);
const R = this.frac(q, p);
const base = q === 1 ? `${k === 0 ? '' : '\\times '}${p}^n` : `\\left(${this.frac(p, q)}\\right)^n`;
return this.makeMcq('L3-SER', 1, 'Rayon de convergence (Cauchy-Hadamard)',
'Calculer $R = 1/\\limsup |a_n|^{1/n}$',
`Déterminer le rayon de convergence de la série entière $\\sum_{n \\geq 1} ${k === 0 ? '' : this.pow('n', k) + ' '}${base} z^n$.`,
`$R = ${R}$`,
[[this.frac(p, q), 'C\'est la limite de $|a_n|^{1/n}$ : la formule de Cauchy-Hadamard en prend l\'inverse.'], ['1', 'Ce serait le rayon si $|a_n|^{1/n}$ tendait vers $1$ : le facteur géométrique de $a_n$ change cette limite.'], [this.frac(q, p * (k + 1)), 'Le facteur polynomial ne modifie pas le rayon : sa racine $n$-ième tend vers $1$.'], [String(q), 'Seul le dénominateur de la raison est pris en compte : son numérateur intervient aussi.'], [q === 1 || p === 1 ? '+\\infty' : null, 'Le rayon ne serait infini que si $|a_n|^{1/n}$ tendait vers $0$.'], [q === 1 || p === 1 ? '0' : null, 'Le rayon ne serait nul que si la suite $\\left(|a_n|^{1/n}\\right)$ n\'était pas bornée.']].filter(([x]) => x !== null && x !== R).map(([x, m]) => [`$R = ${x}$`, m]),
`Applique la formule de Cauchy-Hadamard : $R = \\frac{1}{\\limsup |a_n|^{1/n}}$, avec ici $a_n = ${k === 0 ? '' : this.pow('n', k) + ' '}${base}$.`,
k === 0
? `Ici $|a_n|^{1/n} = ${this.frac(p, q)}$ pour tout $n \\geq 1$ : il reste à en prendre l'inverse.`
: `Ici $|a_n|^{1/n} = ${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} \\times ${this.frac(p, q)}$ ; utilise $${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} = e^{${k === 1 ? '' : k}\\ln(n)/n} \\to 1$.`,
k === 0
? `$|a_n|^{1/n} = ${this.frac(p, q)}$, donc $R = ${R}$.`
: `$|a_n|^{1/n} = ${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} \\times ${this.frac(p, q)} \\to ${this.frac(p, q)}$ car $${k === 1 ? 'n^{1/n}' : `n^{${k}/n}`} \\to 1$ : le facteur polynomial ne modifie pas le rayon. Donc $R = ${R}$.`
);
},
_L3SER_sumR() {
let a, b;
do { a = this.randInt(2, 7); b = this.randInt(2, 7); } while (a === b);
const R = this.frac(1, Math.max(a, b));
return this.makeMcq('L3-SER', 2, 'Rayon de convergence d\'une somme de séries entières',
'Utiliser $R(\\sum (a_n + b_n) z^n) = \\min(R_a, R_b)$ quand $R_a \\neq R_b$',
`Déterminer le rayon de convergence de $\\sum_{n \\geq 0} (${a}^n + ${b}^n) z^n$.`,
`$R = ${R}$`,
[this.frac(1, Math.min(a, b)), this.frac(1, a + b), this.frac(1, a * b), String(Math.max(a, b))].filter((x) => x !== R).map((x) => `$R = ${x}$`),
`$\\sum ${a}^n z^n$ et $\\sum ${b}^n z^n$ ont pour rayons $${this.frac(1, a)}$ et $${this.frac(1, b)}$.`,
'Si les deux rayons diffèrent, le rayon de la somme est le plus petit des deux.',
`Les rayons $${this.frac(1, a)}$ et $${this.frac(1, b)}$ sont distincts, donc $R = \\min = ${R}$ (on le retrouve par d'Alembert : $\\frac{|a_{n+1}|}{|a_n|} \\to ${Math.max(a, b)}$).`
);
},
_L3SER_cauchyCoef() {
let a, b;
do { a = this.randNonZero(-3, 3); b = this.randNonZero(-3, 3); } while (a === b);
const n = this.randInt(2, 4);
let c = 0; for (let k = 0; k <= n; k++) c += a ** k * b ** (n - k);
const den = this.poly([[1, ''], [-a, 'x']]), den2 = this.poly([[1, ''], [-b, 'x']]);
return this.makeMcq('L3-SER', 3, 'Coefficient d\'un produit de séries entières',
'Effectuer un produit de Cauchy de séries entières',
`On écrit $\\frac{1}{(${den})(${den2})} = \\sum_{n \\geq 0} c_n x^n$ au voisinage de $0$. Calculer $c_{${n}}$.`,
`$c_{${n}} = ${c}$`,
[a ** n + b ** n, a ** n * b ** n, (a + b) ** n, c + a * b].filter((x) => x !== c).map((x) => `$c_{${n}} = ${x}$`),
`$\\frac{1}{${den}} = \\sum a^k x^k$ avec $a = ${a}$, et de même pour l'autre facteur.`,
'Produit de Cauchy : $c_n = \\sum_{k=0}^{n} a^k b^{n-k}$.',
`$c_{${n}} = \\sum_{k=0}^{${n}} ${this.paren(a)}^{k} \\times ${this.paren(b)}^{${n} - k} = ${c}$.`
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
},
_L3SER_geoSum() {
const a = this.randInt(2, 9), b = this.randNonZero(-a + 1, a - 1);
const ans = this._cp_q(a, a - b);
return this.makeExact('L3-SER', 1, 'Somme d\'une série entière géométrique',
'Reconnaître une série géométrique et en déduire rayon et somme',
`On pose $f(x) = \\sum_{n \\geq 0} \\frac{x^n}{${a}^n}$. Déterminer le rayon de convergence $R$ de cette série entière, puis calculer $f(${b})$.`,
`(${a};${ans})`,
`C'est une série géométrique de raison $\\frac{x}{${a}}$ : elle converge si et seulement si $\\left|\\frac{x}{${a}}\\right| < 1$.`,
`Pour $|x| < R$, utilise $\\sum_{n \\geq 0} u^n = \\frac{1}{1 - u}$ avec $u = \\frac{x}{${a}}$.`,
`La série converge si et seulement si $|x| < ${a}$ : $R = ${a}$. Comme $|${b}| < ${a}$, $f(${b}) = \\frac{1}{1 ${b < 0 ? '+' : '-'} ${this.frac(Math.abs(b), a)}} = ${this.frac(a, a - b)}$.`,
{ instruction: 'Saisir le couple sous la forme (R;f), par exemple (3;3/2).' }
);
},
_L3SER_nxn() {
let p, q;
do { q = this.randInt(2, 7); p = this.randNonZero(-(q - 1), q - 1); } while (this.gcd(Math.abs(p), q) !== 1);
const x = this.frac(p, q);
return this.makeExact('L3-SER', 2, 'Somme de $\\sum n x^n$ par dérivation',
'Dériver une série entière terme à terme',
`Calculer $\\sum_{n \\geq 1} n\\left(${x}\\right)^n$ en dérivant la série entière $\\sum_{n \\geq 0} x^n$.`,
this._cp_q(p * q, (q - p) ** 2),
'Sur $]-1 ; 1[$, $\\sum_{n \\geq 0} x^n = \\frac{1}{1 - x}$, et une série entière se dérive terme à terme sur son intervalle ouvert de convergence.',
'En dérivant puis en multipliant par $x$, tu obtiens $\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ pour $|x| < 1$.',
`$\\sum_{n \\geq 1} n x^n = \\frac{x}{(1 - x)^2}$ pour $|x| < 1$. Avec $x = ${x}$ : $\\frac{${x}}{\\left(${this.frac(q - p, q)}\\right)^2} = ${x} \\times ${this.frac(q * q, (q - p) ** 2)} = ${this.frac(p * q, (q - p) ** 2)}$.`
);
},
_L3SER_edo() {
const a = this.randChoice([-3, -2, 2, 3]), b = this.randNonZero(-3, 3), k = this.randInt(3, 5);
const fk = this._L3fact(k), num = b * a ** k;
return this.makeExact('L3-SER', 3, 'Équation différentielle résolue par série entière',
'Identifier les coefficients d\'une solution développable en série entière',
`On cherche la solution de $y' = ${a}y$, $y(0) = ${b}$, sous la forme $y(x) = \\sum_{n \\geq 0} c_n x^n$ (rayon de convergence non nul). Calculer $c_{${k}}$.`,
this._cp_q(num, fk),
`Reporte la série dans l'équation et identifie les coefficients de $x^n$ : tu obtiens $(n + 1)c_{n+1} = ${a}c_n$ pour tout $n \\geq 0$.`,
`Avec $c_0 = ${b}$ : $c_1 = ${a * b}$, puis $c_2 = \\frac{${a} \\times ${this.paren(a * b)}}{2} = ${this.frac(a * a * b, 2)}$ ; continue jusqu'au rang $${k}$.`,
`Par récurrence, $c_n = \\frac{${b === 1 ? '' : b + ' \\times '}(${a})^n}{n!}$ (on retrouve $y = ${b === 1 ? '' : b === -1 ? '-' : b}e^{${a}x}$). Donc $c_{${k}} = \\frac{${b} \\times ${this.paren(a ** k)}}{${fk}} = ${this.frac(num, fk)}$.`
);
},
_L3SER_binom() {
const k = this.randChoice([2, 3]), a = this.randInt(1, 6);
const lim = k === 2 ? 4 * a : 27 * a;
const R = k === 2 ? this._cp_q(1, 4 * a) : this._cp_q(4, 27 * a);
const Rt = k === 2 ? this.frac(1, 4 * a) : this.frac(4, 27 * a);
const an = a === 1 ? '' : `${a}^n `;
const ratio = k === 2 ? '\\frac{(2n + 2)(2n + 1)}{(n + 1)^2}' : '\\frac{(3n + 3)(3n + 2)(3n + 1)}{(n + 1)(2n + 2)(2n + 1)}';
return this.makeExact('L3-SER', 4, 'Rayon de convergence d\'une série à coefficients binomiaux',
'Appliquer la règle de d\'Alembert à des coefficients factoriels',
`Déterminer le rayon de convergence de la série entière $\\sum_{n \\geq 0} \\binom{${k}n}{n} ${an}z^n$.`,
R,
`Règle de d'Alembert : cherche la limite de $\\frac{|u_{n+1}|}{|u_n|}$ où $u_n = \\binom{${k}n}{n}${a === 1 ? '' : a + '^n'}$ ; le rayon est l'inverse de cette limite.`,
`$\\frac{\\binom{${k}n + ${k}}{n + 1}}{\\binom{${k}n}{n}} = ${ratio}$ ; cherche sa limite quand $n \\to +\\infty$.`,
`$\\frac{|u_{n+1}|}{|u_n|} = ${a === 1 ? '' : a + ' \\times '}${ratio} \\to ${a === 1 ? '' : a + ' \\times '}${k === 2 ? '4' : '\\frac{27}{4}'} = ${this.frac(lim, k === 2 ? 1 : 4)}$, donc $R = ${Rt}$.`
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
const factorial = (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; };
const binomial = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); };
function rat(n, d) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n /= g; d /= g;
return { n, d, tex: U.frac(n, d), input: d === 1 ? String(n) : `${n}/${d}` };
}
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
'agreg-14'(t, id) {
const fam = {
rayon() {
const kind = R(1, 4);
let a, v, sol;
const F = (k) => (k === 1 ? 'n!' : `(${k}n)!`);
if (kind === 1) {
const m = R(2, 5), b = R(1, m - 1), c = m - b;
a = b === c ? r`\frac{${F(m)}}{(${F(b)})^2}` : r`\frac{${F(m)}}{${F(b)}\,${F(c)}}`;
v = rat(b ** b * c ** c, m ** m);
const pr = (k) => (k === 1 ? '' : `${k}^${k}`);
sol = r`Le quotient de deux coefficients consécutifs est une fraction rationnelle en $n$ qui tend vers $\frac{${m}^${m}}{${b === 1 && c === 1 ? '1' : [pr(b), pr(c)].filter(Boolean).join(r` \times `)}}$`;
} else if (kind === 2) {
const [x, y] = U.pickDistinct([2, 3, 4, 5, 6, 7], 2), k = R(1, 4);
a = r`\frac{${x}^n + ${y}^n}{n^${k} + 1}`.replace('n^1 ', 'n ');
v = rat(1, Math.max(x, y));
sol = r`Le coefficient est équivalent à $\frac{${Math.max(x, y)}^n}{n^${k}}$, et le quotient de deux coefficients consécutifs tend vers $${Math.max(x, y)}$`.replace('n^1}', 'n}');
} else if (kind === 3) {
const [x, y] = U.pickDistinct([2, 3, 4, 5, 6, 7], 2);
let c = R(2, 7);
while (c === Math.max(x, y)) c = R(2, 7);
a = r`\frac{${c}^n}{${x}^n + ${y}^n}`;
v = rat(Math.max(x, y), c);
sol = r`Le coefficient est équivalent à $\big(\frac{${c}}{${Math.max(x, y)}}\big)^n$`;
} else {
const c = R(2, 9);
a = r`\frac{${c}^n(n!)^2}{(2n)!}`;
v = rat(4, c);
sol = r`Le quotient de deux coefficients consécutifs vaut $\frac{${c}(n+1)^2}{(2n+1)(2n+2)}$, qui tend vers $${U.frac(c, 4)}$`;
}
return ask(id, t, 'Rayon de convergence d\'une série entière', 'Calculer un rayon de convergence',
r`Quel est le rayon de convergence de $\displaystyle\sum_{n \geq 0}${a}\,z^n$ ?`,
`$${v.tex}$`, [`$${U.frac(v.d, v.n)}$`, '$1$', `$${U.frac(v.n, v.d * 2)}$`, `$${U.frac(v.n * 2, v.d)}$`],
r`Les coefficients sont strictement positifs : cherchez la limite du quotient $\frac{a_{n+1}}{a_n}$.`,
r`Si $\frac{a_{n+1}}{a_n} \to \lambda$, alors $R = \frac1\lambda$. Un équivalent du coefficient suffit aussi.`,
r`${sol}. Donc $R = ${v.tex}$.`, v.input);
},
sommeQuadratique() {
const [p, q] = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [1, 4], [-1, 4], [3, 4], [1, 5], [-1, 5]]);
const al = R(0, 3), be = al === 0 ? NZ(-4, 4) : R(-4, 4), ga = R(-3, 4);
const D = q - p;
const v = rat(al * p * (q + p) * q + be * p * q * D + ga * q * D * D, D ** 3);
const P = U.poly([[al, 'n^2'], [be, 'n'], [ga, '']]);
const x = U.frac(p, q);
return ask(id, t, 'Somme d\'une série numérique par dérivation', 'Calculer la somme d\'une série',
r`Calculez $\displaystyle\sum_{n=0}^{+\infty}(${P})\Big(${x}\Big)^n$.`,
`$${v.tex}$`, [`$${U.frac(v.n + v.d, v.d)}$`, `$${U.frac(-v.n, v.d)}$`, `$${U.frac(ga * q, D)}$`, `$${U.frac(2 * v.n, v.d)}$`],
r`Reconnaissez la valeur en $x = ${x}$ de la somme d'une série entière.`,
r`Pour $|x| < 1$ : $\sum x^n = \frac{1}{1-x}$, $\sum nx^n = \frac{x}{(1-x)^2}$ et $\sum n^2x^n = \frac{x(1+x)}{(1-x)^3}$.`,
r`En $x = ${x}$ : $\sum x^n = ${U.frac(q, D)}$, $\sum nx^n = ${U.frac(p * q, D * D)}$${al ? ` et $\\sum n^2x^n = ${U.frac(p * (q + p) * q, D ** 3)}$` : ''}. Par combinaison linéaire de séries convergentes, la somme vaut $${v.tex}$.`, v.input);
},
coefficient() {
const [p, q] = U.pickDistinct([-3, -2, -1, 1, 2, 3], 2), al = R(-4, 4), be = NZ(-4, 4), n = R(3, 6);
const h = (k) => (p ** (k + 1) - q ** (k + 1)) / (p - q);
const v = be * h(n) + al * h(n - 1);
const f = (k) => `(${U.poly([[1, ''], [-k, 'x']])})`;
return ask(id, t, 'Coefficient du développement d\'une fraction', 'Développer en série entière',
r`On développe $f(x) = \dfrac{${U.poly([[al, 'x'], [be, '']])}}{${f(p)}${f(q)}}$ en série entière au voisinage de $0$ : $f(x) = \displaystyle\sum_{n \geq 0}a_nx^n$. Calculez $a_{${n}}$.`,
`$${v}$`, [`$${be * h(n)}$`, `$${-v}$`, `$${be * h(n - 1) + al * h(n - 2)}$`, `$${v + al + be}$`],
r`Décomposez $f$ en éléments simples, ou trouvez une relation de récurrence entre les coefficients.`,
r`Le dénominateur vaut $${U.poly([[1, ''], [-(p + q), 'x'], [p * q, 'x^2']])}$ : en multipliant, $a_n = ${U.poly([[p + q, 'a_{n-1}'], [-p * q, 'a_{n-2}']])}$ pour $n \geq 2$.`,
r`On a $a_0 = ${be}$, $a_1 = ${al + be * (p + q)}$ et, pour $n \geq 2$, $a_n = ${U.poly([[p + q, 'a_{n-1}'], [-p * q, 'a_{n-2}']])}$. De proche en proche, $a_{${n}} = ${v}$.`, v);
},
sommeFactorielles() {
const x = pick([-3, -2, -1, 1, 2, 3]), al = t >= 3 ? 1 : 0;
const b2 = al ? R(-3, 3) : NZ(-3, 3), b1 = R(-4, 4), b0 = R(-5, 5);
const v = al * (x ** 3 + 3 * x * x + x) + b2 * (x * x + x) + b1 * x + b0;
const P = U.poly([[al, 'n^3'], [b2, 'n^2'], [b1, 'n'], [b0, '']]);
const pow = x === 1 ? '' : r`${x < 0 ? `(${x})` : x}^n`;
return ask(id, t, 'Somme d\'une série avec des factorielles', 'Calculer la somme d\'une série',
r`On écrit $\displaystyle\sum_{n=0}^{+\infty}\frac{${pow ? `(${P})${/^\d/.test(pow) ? r` \times ` : ''}${pow}` : P}}{n!} = c\,e${x === 1 ? '' : `^{${x}}`}$. Calculez $c$.`,
`$${v}$`, [`$${-v}$`, `$${al * x ** 3 + b2 * x * x + b1 * x + b0}$`, `$${v + x}$`, `$${v - 1}$`],
r`Écrivez le polynôme en $n$ sur la base $1, n, n(n-1), n(n-1)(n-2)$.`,
r`$\sum_{n}\frac{n(n-1)\cdots(n-k+1)}{n!}x^n = x^ke^x$, et $n^2 = n(n-1) + n$${al ? r`, $n^3 = n(n-1)(n-2) + 3n(n-1) + n$` : ''}.`,
r`Pour tout $x$ : $\sum\frac{n}{n!}x^n = xe^x$, $\sum\frac{n^2}{n!}x^n = (x^2 + x)e^x$${al ? r`, $\sum\frac{n^3}{n!}x^n = (x^3 + 3x^2 + x)e^x$` : ''}. En $x = ${x}$, ces facteurs valent $${x}$${al ? `, $${x * x + x}$ et $${x ** 3 + 3 * x * x + x}$` : ` et $${x * x + x}$`}. Donc $c = ${v}$.`, v);
},
normeUniforme() {
const [a, b] = pick([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [2, 2], [3, 2], [2, 3]]), c = R(1, 12);
const v = rat(c * a ** a * b ** b, (a + b) ** (a + b));
return ask(id, t, 'Norme uniforme d\'une suite de fonctions', 'Distinguer les modes de convergence',
r`Pour $n \geq 1$ et $x \in [0 ; 1]$, soit $f_n(x) = ${c === 1 ? '' : c}x^{${a === 1 ? '' : a}n}(1 - x^n)${b > 1 ? `^${b}` : ''}$. Calculez $\displaystyle\lim_{n \to +\infty}\|f_n\|_\infty$, où $\|f_n\|_\infty = \displaystyle\sup_{[0 ; 1]}|f_n|$.`,
`$${v.tex}$`, [['$0$', r`C'est la limite simple. Le maximum de $f_n$ est atteint en un point qui dépend de $n$ : que vaut $f_n$ en ce point ?`],
[`$${c}$`, r`C'est une majoration de $f_n$, mais cette valeur est-elle approchée ? Les deux facteurs ne sont pas proches de $1$ en même temps.`],
[`$${U.frac(c, 4)}$`, r`Ce serait le maximum de $${c === 1 ? '' : c}u(1 - u)$. Avez-vous tenu compte des exposants ?`],
[`$${U.frac(c * a, a + b)}$`, r`Vous avez utilisé la valeur de $x^n$ où le maximum est atteint, sans y calculer $f_n$ en entier.`]],
r`La suite converge simplement vers $0$, mais cela ne donne pas la limite de $\|f_n\|_\infty$.`,
r`Posez $u = x^n$ : quand $x$ décrit $[0 ; 1]$, $u$ décrit $[0 ; 1]$, et la norme ne dépend plus de $n$.`,
r`Avec $u = x^n$, $\|f_n\|_\infty = \sup_{u \in [0 ; 1]}${c === 1 ? '' : c}u${a > 1 ? `^${a}` : ''}(1 - u)${b > 1 ? `^${b}` : ''}$. La dérivée s'annule en $u = ${U.frac(a, a + b)}$, et le maximum vaut $${v.tex}$ pour tout $n$. La convergence simple vers $0$ n'est donc pas uniforme.`, v.input);
},
solutionsEntieres() {
let parts, n, counts, v;
do {
parts = U.pickDistinct([1, 2, 3, 4, 5, 6, 7], 3).sort((x, y) => x - y);
n = R(10, 28);
counts = [];
for (let z = 0; parts[2] * z <= n; z++) {
const m = n - parts[2] * z;
let c = 0;
for (let y = 0; parts[1] * y <= m; y++) if ((m - parts[1] * y) % parts[0] === 0) c++;
counts.push(c);
}
v = counts.reduce((x, y) => x + y, 0);
} while (v < 3);
const fac = parts.map((p) => `(1 - t${p > 1 ? `^${p}` : ''})`).join('');
const E = U.poly([[parts[0], 'x'], [parts[1], 'y'], [parts[2], 'z']]);
return ask(id, t, 'Nombre de solutions d\'une équation linéaire', 'Dénombrer avec une série génératrice',
r`Combien l'équation $${E} = ${n}$ a-t-elle de solutions $(x, y, z) \in \mathbb{N}^3$ ?`,
`$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${v + 4}$`],
r`Fixez la valeur de $z$, puis comptez les couples $(x, y)$.`,
r`Le nombre cherché est aussi le coefficient de $t^{${n}}$ dans $\frac{1}{${fac}}$.`,
r`Le nombre cherché est le coefficient de $t^{${n}}$ dans $\frac{1}{${fac}}$, produit de trois séries géométriques. Autre voie : pour $z$ allant de $0$ à $${counts.length - 1}$, le nombre de couples $(x, y)$ est successivement $${counts.join(', ')}$. Le total est $${v}$.`, v, 'Saisir un nombre entier.');
},
equivalentSolutions() {
const k = R(2, 4);
let parts;
do parts = U.pickDistinct([1, 2, 3, 4, 5, 6, 7, 8, 9], k).sort((x, y) => x - y); while (parts.reduce((g, x) => U.gcd(g, x)) !== 1);
const prod = parts.reduce((x, y) => x * y, 1), v = rat(1, factorial(k - 1) * prod);
const E = U.poly(parts.map((p, i) => [p, `x_${i + 1}`]));
const fac = parts.map((p) => `(1 - t${p > 1 ? `^${p}` : ''})`).join('');
return ask(id, t, 'Équivalent d\'un nombre de solutions', 'Exploiter les pôles d\'une série génératrice',
r`Soit $a_n$ le nombre de solutions $(${parts.map((_, i) => `x_${i + 1}`).join(', ')}) \in \mathbb{N}^${k}$ de $${E} = n$. Calculez $\displaystyle\lim_{n \to +\infty}\frac{a_n}{${k === 2 ? 'n' : `n^${k - 1}`}}$.`,
`$${v.tex}$`, [`$${U.frac(1, prod)}$`, `$${U.frac(1, factorial(k) * prod)}$`, '$0$', `$${U.frac(1, parts.reduce((x, y) => x + y, 0))}$`, `$${U.frac(1, prod * factorial(k - 1) + 1)}$`],
r`Écrivez la série génératrice de $(a_n)$ : quel est son pôle d'ordre maximal ?`,
r`Près de $1$, $1 - t^p \sim p(1 - t)$. De plus, $\frac{1}{(1-t)^${k}} = \sum_n${k === 2 ? '(n+1)' : r`\binom{n+${k - 1}}{${k - 1}}`}t^n$.`,
r`$\sum a_nt^n = \frac{1}{${fac}}$. Les entiers $${parts.join(', ')}$ ont pour pgcd $1$, donc $1$ est la seule racine commune à tous les facteurs : c'est l'unique pôle d'ordre $${k}$, les autres ont un ordre inférieur et le même module. En $1$, la fraction est équivalente à $\frac{1}{${prod}(1-t)^${k}}$, donc $a_n \sim \frac{1}{${prod}} \times ${k === 2 ? 'n' : r`\frac{n^${k - 1}}{${k - 1}!}`}$. La limite est $${v.tex}$.`, v.input);
},
exposantCritique() {
const be = R(1, 9), k = R(1, 4), integ = Math.random() < 0.5;
const top = integ ? be + 1 : be;
const v = Math.ceil(top / k) - 1;
const xb = be === 1 ? 'x' : `x^${be}`, xk = k === 1 ? 'x' : `x^${k}`;
const lim = U.frac(top, k);
return ask(id, t, 'Exposant critique et mode de convergence', 'Distinguer les modes de convergence',
r`Pour $\alpha \in \mathbb{Z}$, $n \geq 1$ et $x \in [0 ; 1]$, soit $f_n(x) = n^\alpha ${xb}(1 - ${xk})^n$. Quel est le plus grand entier $\alpha$ pour lequel ${integ ? r`$\displaystyle\int_0^1f_n(x)\,dx \to 0$` : r`$(f_n)$ converge uniformément vers $0$ sur $[0 ; 1]$`} ?`,
`$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${v - 1}$`, `$${be}$`, `$${k}$`],
r`À quelle échelle en $n$ la fonction $x \mapsto ${xb}(1 - ${xk})^n$ se concentre-t-elle ?`,
r`Posez $x = ${k === 1 ? r`\frac sn` : r`\frac{s}{n^{1/${k}}}`}$ : alors $(1 - ${xk})^n \to e^{-s${k === 1 ? '' : `^${k}`}}$.`,
integ
? r`Le changement de variable $x = ${k === 1 ? r`\frac sn` : r`s\,n^{-1/${k}}`}$ et la convergence dominée (car $(1 - u)^n \leq e^{-nu}$) donnent $\int_0^1f_n \sim C\,n^{\alpha - ${lim}}$ avec $C > 0$. La limite est nulle si et seulement si $\alpha < ${lim}$ : le plus grand entier est $${v}$.`
: r`Le maximum de $${xb}(1 - ${xk})^n$ est atteint pour $${xk} = \frac{${be}}{${be} + ${k === 1 ? '' : k}n}$, donc $\|f_n\|_\infty \sim C\,n^{\alpha - ${lim}}$ avec $C > 0$. La convergence est uniforme si et seulement si $\alpha < ${lim}$ : le plus grand entier est $${v}$.`,
v, 'Saisir un nombre entier.');
},
pointsFixes() {
const n = R(4, 8), k = R(1, n - 2);
const D = [1, 0];
for (let i = 2; i <= n; i++) D.push((i - 1) * (D[i - 1] + D[i - 2]));
const v = binomial(n, k) * D[n - k];
return ask(id, t, 'Permutations à nombre de points fixes donné', 'Dénombrer avec une série génératrice',
r`Combien le groupe symétrique $S_${n}$ contient-il de permutations ayant exactement $${k}$ ${k > 1 ? 'points fixes' : 'point fixe'} ?`,
`$${v}$`, [`$${binomial(n, k) * factorial(n - k)}$`, `$${binomial(n, k)}$`, `$${D[n - k] === v ? v + n : D[n - k]}$`, `$${v + n}$`, `$${factorial(n - k)}$`],
r`Choisissez d'abord les points fixes ; que doit faire la permutation sur les autres éléments ?`,
r`Le nombre $D_m$ de permutations sans point fixe de $m$ éléments vérifie $D_m = m!\sum_{j=0}^m\frac{(-1)^j}{j!}$.`,
r`On choisit les points fixes ($\binom{${n}}{${k}} = ${binomial(n, k)}$ choix), puis un dérangement des $${n - k}$ autres éléments ($D_${n - k} = ${D[n - k]}$ choix). La réponse est $${v}$. La série génératrice exponentielle de $(D_m)$ est $\frac{e^{-x}}{1 - x}$.`, v);
}
};
const byTier = {
1: ['rayon', 'sommeQuadratique', 'coefficient'],
2: ['rayon', 'normeUniforme', 'sommeFactorielles', 'solutionsEntieres'],
3: ['exposantCritique', 'pointsFixes', 'solutionsEntieres', 'normeUniforme'],
4: ['equivalentSolutions', 'exposantCritique', 'pointsFixes', 'sommeFactorielles']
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
'agreg-14': ['L3-SDF', 'L3-SER']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-14"] = "a050aa";
