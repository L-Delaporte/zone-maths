// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_FOU(tier) {
const more = this._L23_more('L3FOU', tier);
if (more) return more;
const C = 'L3-FOU';
const conv = 'On note $a_0$ la moyenne de $f$ : sa série de Fourier s\'écrit $a_0 + \\sum_{n \\geq 1} \\left(a_n \\cos(nx) + b_n \\sin(nx)\\right)$.';
const conv2 = 'Attention à la convention : on écrit ici $f(x) = \\frac{a_0}{2} + \\sum_{n \\geq 1} \\left(a_n \\cos(nx) + b_n \\sin(nx)\\right)$, donc $a_0$ n\'est pas la moyenne de $f$, mais son double.';
const trig = () => {
const al = this.randInt(-5, 5);
const be = this.randNonZero(-6, 6);
const ga = this.randNonZero(-6, 6);
const k = this.randInt(1, 5);
let m;
do { m = this.randInt(1, 5); } while (m === k);
const cx = (n) => (n === 1 ? 'x' : `${n}x`);
const f = this.poly([[al, ''], [be, `\\cos(${cx(k)})`], [ga, `\\sin(${cx(m)})`]]);
return { al, be, ga, k, m, f, ck: `\\cos(${cx(k)})`, sm: `\\sin(${cx(m)})` };
};
if (tier === 1) {
const T = trig();
const which = this.randInt(0, 2);
const name = [`a_{${T.k}}`, `b_{${T.m}}`, 'a_0'][which];
const ans = [T.be, T.ga, 2 * T.al][which];
return this.makeMcq(C, 1, 'Coefficients de Fourier d\'un polynôme trigonométrique',
'Lire les coefficients par unicité du développement',
`Soit $f(x) = ${T.f}$. ${which === 2 ? conv2 : conv} Que vaut $${name}$ ?`,
`$${name} = ${ans}$`,
[T.be, T.ga, T.al, 2 * T.al, -ans, 2 * ans, 0, ans + 1, ans - 1].map((v) => `$${name} = ${v}$`),
'Un polynôme trigonométrique est égal à sa série de Fourier.',
which === 2 ? 'Attention au facteur $\\frac{1}{2}$ devant $a_0$.' : 'Le nombre $a_n$ multiplie $\\cos(nx)$ et le nombre $b_n$ multiplie $\\sin(nx)$ : identifie terme à terme.',
which === 2 ? `Par unicité, on identifie les constantes : $\\frac{a_0}{2} = ${T.al}$, donc $a_0 = ${ans}$. Avec l'autre convention, où $a_0$ désigne la moyenne de $f$, on aurait $a_0 = ${T.al}$.`
: `Par unicité, on identifie : $a_0 = ${T.al}$, $a_{${T.k}} = ${T.be}$, $b_{${T.m}} = ${T.ga}$, les autres coefficients sont nuls. Donc $${name} = ${ans}$.`);
}
if (tier === 2) {
const T = trig();
const ans = this.frac(2 * T.al * T.al + T.be * T.be + T.ga * T.ga, 2);
return this.makeMcq(C, 2, 'Égalité de Parseval pour un polynôme trigonométrique',
'Calculer une moyenne quadratique par Parseval',
`Soit $f(x) = ${T.f}$. Calculer $M = \\frac{1}{2\\pi} \\int_{-\\pi}^{\\pi} f(x)^2 \\, dx$.`,
`$M = ${ans}$`,
[[this.frac(T.al * T.al + T.be * T.be + T.ga * T.ga, 1), 'Les carrés ont été ajoutés sans coefficient : quelle est la valeur moyenne de $\\cos^2$ et de $\\sin^2$ sur une période ?'], [this.frac(T.al * T.al + T.be * T.be + T.ga * T.ga, 2), 'Le facteur $\\frac{1}{2}$ vient de la moyenne de $\\cos^2$ et de $\\sin^2$ : s\'applique-t-il aussi au terme constant ?'], [this.frac(2 * T.al * T.al + T.be * T.be + T.ga * T.ga, 1), 'C\'est $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f^2$ : relire le coefficient placé devant l\'intégrale.'], [this.frac((T.al + T.be + T.ga) ** 2, 1), 'Les coefficients ont été ajoutés avant d\'être élevés au carré : les produits croisés ont une intégrale nulle.'], [this.frac(4 * T.al * T.al + T.be * T.be + T.ga * T.ga, 2), 'Les termes en cosinus et en sinus sont justes, mais le carré moyen d\'une constante est simplement son carré.'], [this.frac(T.be * T.be + T.ga * T.ga, 2), 'Les termes en cosinus et en sinus sont justes, mais le terme constant de $f$ a été oublié.'], [this.frac(2 * T.al * T.al + T.be * T.be + T.ga * T.ga, 4), 'Une division par $2$ de trop : reprendre le carré moyen de chaque terme séparément.']].map(([v, m]) => [`$M = ${v}$`, m]),
'Parseval, avec $a_0$ égal à la moyenne de $f$ : $\\frac{1}{2\\pi} \\int_{-\\pi}^{\\pi} f^2 = a_0^2 + \\frac{1}{2} \\sum_{n \\geq 1} (a_n^2 + b_n^2)$.',
'La moyenne $a_0$ est le terme constant de $f$ ; les autres coefficients se lisent devant le cosinus et le sinus.',
`Les fonctions $1$, $${T.ck}$, $${T.sm}$ sont orthogonales, de carrés moyens $1$, $\\frac{1}{2}$, $\\frac{1}{2}$. Donc $M = ${T.al * T.al ? `${T.al * T.al} + ` : ''}\\frac{${T.be * T.be} + ${T.ga * T.ga}}{2} = ${ans}$.`);
}
if (tier === 3) {
const fam = this.randInt(0, 2);
const a = this.randInt(1, 3);
const n = this.randInt(1, 7);
let fx;
let name;
let ans;
let wrong;
let sol;
if (fam === 0) {
fx = this.coefStr(a, 'x'); name = `b_{${n}}`;
ans = this.frac(2 * a * (n % 2 ? 1 : -1), n);
wrong = [[this.frac(-2 * a * (n % 2 ? 1 : -1), n), 'La valeur est bonne au signe près : l\'intégration par parties fait apparaître $-\\cos(n\\pi)$, avec $\\cos(n\\pi) = (-1)^n$.'], [this.frac(a * (n % 2 ? 1 : -1), n), 'Il manque un facteur $2$ : la fonction $f(x)\\sin(nx)$ est paire, l\'intégrale sur $[-\\pi ; \\pi]$ est le double de celle sur $[0 ; \\pi]$.'], [this.frac(2 * a, n * n), 'Une seule intégration par parties suffit ici : elle ne fait apparaître $n$ qu\'une fois au dénominateur du terme restant.'], ['0', 'La fonction est impaire : ce sont les coefficients devant les cosinus qui sont nuls, pas ceux devant les sinus.']];
sol = `$f$ est impaire donc $a_n = 0$, et une intégration par parties donne $b_n = \\frac{2}{\\pi}\\int_0^{\\pi} ${fx}\\sin(nx)\\,dx = \\frac{${2 * a}(-1)^{n+1}}{n}$. Pour $n = ${n}$ : $b_{${n}} = ${ans}$.`;
} else if (fam === 1) {
fx = a === 1 ? '|x|' : `${a}|x|`; name = `a_{${n}}`;
ans = n % 2 ? this._L3fs(-4 * a, n * n, '', '\\pi') : '0';
wrong = [[this._L3fs(4 * a, n * n, '', '\\pi'), n % 2 && 'La valeur est bonne au signe près : l\'intégration par parties fait apparaître $\\cos(n\\pi) - \\cos(0)$.'], [this._L3fs(-2 * a, n * n, '', '\\pi'), n % 2 && 'Il manque un facteur $2$ : que vaut $\\cos(n\\pi) - \\cos(0)$ quand $n$ est impair ?'], [this._L3fs(-4 * a, n, '', '\\pi'), n % 2 && 'Deux primitives successives, celles de $\\cos(nx)$ puis de $\\sin(nx)$, apportent chacune un facteur $\\frac{1}{n}$.'], n % 2 ? ['0', 'La fonction est paire : ce sont les coefficients devant les sinus qui sont tous nuls. Et $\\cos(n\\pi) - \\cos(0)$ est-il nul pour $n$ impair ?'] : [this._L3fs(-4 * a, n * n, '', '\\pi'), 0], [this._L3fs(-4 * a, n * n), n % 2 && 'Le facteur $\\frac{1}{\\pi}$ placé devant l\'intégrale a disparu.']].map(([w, m]) => [w, m || 'Ici $n$ est pair : que vaut alors $\\cos(n\\pi) - \\cos(0)$, qui apparaît en facteur après l\'intégration par parties ?']);
sol = `$f$ est paire donc $b_n = 0$ et $a_n = \\frac{2}{\\pi}\\int_0^{\\pi} ${a === 1 ? '' : a}x\\cos(nx)\\,dx = \\frac{${2 * a}((-1)^n - 1)}{\\pi n^2}$, qui vaut $0$ pour $n$ pair et $-\\frac{${4 * a}}{\\pi n^2}$ pour $n$ impair. Pour $n = ${n}$ : $a_{${n}} = ${ans}$.`;
} else {
fx = this.coefStr(a, 'x^2'); name = `a_{${n}}`;
ans = this.frac(4 * a * (n % 2 ? -1 : 1), n * n);
wrong = [[this.frac(-4 * a * (n % 2 ? -1 : 1), n * n), 'La valeur est bonne au signe près : elle est du signe de $\\cos(n\\pi) = (-1)^n$.'], [this.frac(2 * a * (n % 2 ? -1 : 1), n * n), 'Il manque un facteur $2$ : la dérivée de $x^2$ en apporte un, le doublement de l\'intégrale sur $[0 ; \\pi]$ en apporte un autre.'], [this.frac(4 * a * (n % 2 ? -1 : 1), n), 'Il faut deux intégrations par parties : chacune apporte un facteur $\\frac{1}{n}$.'], ['0', 'La fonction est paire : ce sont les coefficients devant les sinus qui sont nuls, pas ceux devant les cosinus.']];
sol = `$f$ est paire donc $b_n = 0$, et deux intégrations par parties donnent $a_n = \\frac{2}{\\pi}\\int_0^{\\pi} ${fx}\\cos(nx)\\,dx = \\frac{${4 * a}(-1)^n}{n^2}$. Pour $n = ${n}$ : $a_{${n}} = ${ans}$.`;
}
return this.makeMcq(C, 3, 'Coefficients de Fourier d\'une fonction usuelle',
'Calculer des coefficients de Fourier par parité et intégration par parties',
`Soit $f$ la fonction $2\\pi$-périodique définie par $f(x) = ${fx}$ sur $]-\\pi ; \\pi]$. ${conv} Que vaut $${name}$ ?`,
`$${name} = ${ans}$`,
wrong.map(([w, m]) => [`$${name} = ${w}$`, m]),
'Exploite la parité de $f$ pour savoir quels coefficients sont nuls.',
'Intègre par parties sur $[0 ; \\pi]$.',
sol);
}
if (Math.random() < 0.3) {
const S = this.randChoice([
['\\sum_{n \\geq 1} \\frac{1}{n^2}', '\\frac{\\pi^2}{6}', 'de $f(x) = x$ ($b_n = \\frac{2(-1)^{n+1}}{n}$)', ['\\frac{\\pi^2}{8}', '\\frac{\\pi^2}{12}', '\\frac{\\pi^4}{90}', '\\frac{\\pi}{4}']],
['\\sum_{n \\geq 1} \\frac{1}{n^4}', '\\frac{\\pi^4}{90}', 'de $f(x) = x^2$ ($a_0 = \\frac{\\pi^2}{3}$, $a_n = \\frac{4(-1)^n}{n^2}$)', ['\\frac{\\pi^4}{96}', '\\frac{\\pi^2}{6}', '\\frac{\\pi^4}{48}', '\\frac{\\pi^4}{45}']],
['\\sum_{k \\geq 0} \\frac{1}{(2k + 1)^4}', '\\frac{\\pi^4}{96}', 'de $f(x) = |x|$ ($a_0 = \\frac{\\pi}{2}$, $a_{2k+1} = -\\frac{4}{\\pi(2k + 1)^2}$)', ['\\frac{\\pi^4}{90}', '\\frac{\\pi^2}{8}', '\\frac{\\pi^4}{48}', '\\frac{\\pi^4}{32}']]
]);
return this._L23_mcq(C, 4, 'Calcul d\'une somme de série par Parseval',
'Appliquer l\'égalité de Parseval à une fonction usuelle',
`En appliquant l'égalité de Parseval à une fonction $2\\pi$-périodique bien choisie, calculer $${S[0]}$.`,
`$${S[1]}$`,
S[3].map((w) => `$${w}$`),
'Parseval, avec $a_0$ égal à la moyenne de $f$ : $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f^2 = a_0^2 + \\frac{1}{2}\\sum_{n \\geq 1} (a_n^2 + b_n^2)$.',
'Choisis une fonction dont les coefficients font apparaître les termes de la série.',
`On applique Parseval à la série de Fourier ${S[2]} et on isole la somme cherchée : $${S[0]} = ${S[1]}$.`,
S[1].replace(/^\\frac\{\\pi\^(\d)\}\{(\d+)\}$/, 'π^$1/$2'), this._L3FOU_instr);
}
const fam = this.randInt(0, 2);
const a = this.randInt(1, 6);
let fx;
let name;
let ans;
let wrong;
let sol;
const exact = [this._L3FOU_pi(2 * a * a, 3, 2), this._L3FOU_pi(a * a, 6, 2), this._L3FOU_pi(8 * a * a, 45, 4)][fam];
if (fam === 0) {
fx = this.coefStr(a, 'x'); name = '\\sum_{n \\geq 1} b_n^2';
ans = this._L3fs(2 * a * a, 3, '\\pi^2');
wrong = [this._L3fs(a * a, 3, '\\pi^2'), this._L3fs(2 * a * a, 3, '\\pi^3'), this._L3fs(a * a, 6, '\\pi^2'), this._L3fs(4 * a * a, 3, '\\pi^2')];
sol = `$\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} ${a * a === 1 ? '' : a * a}x^2\\,dx = ${ans}$ et $a_n = 0$ pour tout $n$ ($f$ impaire). Par Parseval, $\\sum_{n \\geq 1} b_n^2 = ${ans}$.`;
} else if (fam === 1) {
fx = a === 1 ? '|x|' : `${a}|x|`; name = '\\sum_{n \\geq 1} a_n^2';
ans = this._L3fs(a * a, 6, '\\pi^2');
wrong = [this._L3fs(2 * a * a, 3, '\\pi^2'), this._L3fs(a * a, 2, '\\pi^2'), this._L3fs(a * a, 8, '\\pi^2'), this._L3fs(a * a, 3, '\\pi^2')];
sol = `$\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} ${a * a === 1 ? '' : a * a}x^2\\,dx = ${this._L3fs(2 * a * a, 3, '\\pi^2')}$ et la moyenne de $f$ est $a_0 = ${this._L3fs(a, 2, '\\pi')}$, d'où $2a_0^2 = ${this._L3fs(a * a, 2, '\\pi^2')}$. Par Parseval, $\\sum_{n \\geq 1} a_n^2 = ${this._L3fs(2 * a * a, 3, '\\pi^2')} - ${this._L3fs(a * a, 2, '\\pi^2')} = ${ans}$.`;
} else {
fx = this.coefStr(a, 'x^2'); name = '\\sum_{n \\geq 1} a_n^2';
ans = this._L3fs(8 * a * a, 45, '\\pi^4');
wrong = [this._L3fs(2 * a * a, 5, '\\pi^4'), this._L3fs(2 * a * a, 9, '\\pi^4'), this._L3fs(16 * a * a, 90, '\\pi^4') === ans ? this._L3fs(16 * a * a, 45, '\\pi^4') : this._L3fs(16 * a * a, 90, '\\pi^4'), this._L3fs(a * a, 90, '\\pi^4')];
sol = `$\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} ${a * a === 1 ? '' : a * a}x^4\\,dx = ${this._L3fs(2 * a * a, 5, '\\pi^4')}$ et la moyenne de $f$ est $a_0 = ${this._L3fs(a, 3, '\\pi^2')}$, d'où $2a_0^2 = ${this._L3fs(2 * a * a, 9, '\\pi^4')}$. Par Parseval, $\\sum_{n \\geq 1} a_n^2 = ${this._L3fs(2 * a * a, 5, '\\pi^4')} - ${this._L3fs(2 * a * a, 9, '\\pi^4')} = ${ans}$.`;
}
return this._L23_mcq(C, 4, 'Égalité de Parseval : somme des carrés des coefficients',
'Calculer $\\sum (a_n^2 + b_n^2)$ sans calculer les coefficients',
`Soit $f$ la fonction $2\\pi$-périodique définie par $f(x) = ${fx}$ sur $]-\\pi ; \\pi]$. ${conv} Que vaut $${name}$ ?`,
`$${ans}$`,
wrong.map((w) => `$${w}$`),
'Égalité de Parseval multipliée par $2$, avec $a_0$ égal à la moyenne de $f$ :$\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f^2 = 2a_0^2 + \\sum_{n \\geq 1} (a_n^2 + b_n^2)$.',
'Utilise la parité de $f$ pour savoir quels coefficients sont nuls.',
sol, exact, this._L3FOU_instr);
},
_L3FOU_pi(n, d, p) {
const g = this.gcd(n, d);
n /= g; d /= g;
return `${n === 1 ? '' : n}π${p === 1 ? '' : '^' + p}${d === 1 ? '' : '/' + d}`;
},
_L3FOU_instr: 'Saisir la valeur exacte, par exemple 3π^2/4 (on peut écrire pi à la place de π).',
_L3FOU_dirichletSum() {
const cases = [
{ f: 'x^2', at: '0', term: (c) => `\\frac{${c === 1 ? '' : c}(-1)^{n+1}}{n^2}`, d: 12, p: 2,
ser: 'x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n \\geq 1} \\frac{(-1)^n}{n^2}\\cos(nx)',
sol: 'En $x = 0$ ($f$ est continue) : $0 = \\frac{\\pi^2}{3} + 4\\sum_{n \\geq 1} \\frac{(-1)^n}{n^2}$, donc $\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n^2} = \\frac{\\pi^2}{12}$.' },
{ f: 'x^2', at: '\\pi', term: (c) => `\\frac{${c}}{n^2}`, d: 6, p: 2,
ser: 'x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n \\geq 1} \\frac{(-1)^n}{n^2}\\cos(nx)',
sol: 'En $x = \\pi$ ($f$ est continue, car $f(-\\pi) = f(\\pi)$) : comme $\\cos(n\\pi) = (-1)^n$, $\\pi^2 = \\frac{\\pi^2}{3} + 4\\sum_{n \\geq 1} \\frac{1}{n^2}$, donc $\\sum_{n \\geq 1} \\frac{1}{n^2} = \\frac{\\pi^2}{6}$.' },
{ f: '|x|', at: '0', term: (c) => `\\frac{${c}}{(2n+1)^2}`, d: 8, p: 2, from0: true,
ser: '|x| = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{n \\geq 0} \\frac{\\cos((2n+1)x)}{(2n+1)^2}',
sol: 'En $x = 0$ ($f$ est continue) : $0 = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{n \\geq 0} \\frac{1}{(2n+1)^2}$, donc $\\sum_{n \\geq 0} \\frac{1}{(2n+1)^2} = \\frac{\\pi^2}{8}$.' },
{ f: 'x', at: '\\frac{\\pi}{2}', term: (c) => `\\frac{${c === 1 ? '' : c}(-1)^n}{2n+1}`, d: 4, p: 1, from0: true,
ser: 'x = 2\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n}\\sin(nx) \\text{ sur } ]-\\pi ; \\pi[',
sol: 'En $x = \\frac{\\pi}{2}$ ($f$ est continue en ce point) : $\\sin\\left(\\frac{n\\pi}{2}\\right)$ est nul pour $n$ pair et vaut $(-1)^k$ pour $n = 2k + 1$, donc $\\frac{\\pi}{2} = 2\\sum_{k \\geq 0} \\frac{(-1)^k}{2k+1}$, soit $\\sum_{n \\geq 0} \\frac{(-1)^n}{2n+1} = \\frac{\\pi}{4}$.' }
];
const K = this.randChoice(cases);
const c = this.randChoice([1, 2, 3, 4, 6, 8, 12]);
const piTex = K.p === 1 ? '\\pi' : `\\pi^${K.p}`;
const val = (d) => this._L3fs(c, d, piTex);
const ans = val(K.d);
const sum = `\\sum_{n \\geq ${K.from0 ? 0 : 1}} ${K.term(c)}`;
const wrong = [6, 8, 12, 24, 4, 2].filter((d) => d !== K.d).map((d) => `$S = ${val(d)}$`);
wrong.push(K.p === 2 ? `$S = ${this._L3fs(c, 4, '\\pi')}$` : `$S = ${this._L3fs(c, 8, '\\pi^2')}$`);
return this._L23_mcq('L3-FOU', 4, 'Somme d\'une série par le théorème de Dirichlet',
'Évaluer une série de Fourier en un point de continuité pour sommer une série numérique',
`Soit $f$ la fonction $2\\pi$-périodique définie par $f(x) = ${K.f}$ sur $]-\\pi ; \\pi]$. Sa série de Fourier s'écrit $${K.ser}$. En utilisant le théorème de Dirichlet en $x = ${K.at}$, calculer $S = ${sum}$.`,
`$S = ${ans}$`,
wrong,
'$f$ est $\\mathcal{C}^1$ par morceaux : en un point où elle est continue, sa série de Fourier converge vers $f(x)$.',
`Remplace $x$ par $${K.at}$ dans le développement, puis isole la somme${c === 1 ? '' : ` ; le facteur $${c}$ se met en facteur à la fin`}.`,
`${K.sol}${c === 1 ? '' : ` En multipliant par $${c}$ : $S = ${ans}$.`}`,
this._L3FOU_pi(c, K.d, K.p), this._L3FOU_instr);
},
_L3fs(n, d, num = '', den = '') {
if (d < 0) { n = -n; d = -d; }
if (n === 0) return '0';
const g = this.gcd(n, d);
n /= g;
d /= g;
const sign = n < 0 ? '-' : '';
const an = Math.abs(n);
const top = (an === 1 && num ? '' : String(an)) + num;
if (d === 1 && !den) return sign + top;
return `${sign}\\frac{${top}}{${d === 1 ? '' : d}${den}}`;
},
_L3FOU_fams(tier) {
return { 1: [this._L3FOU_mean, this._L3FOU_transf], 2: [this._L3FOU_lin, this._L3FOU_inner], 3: [this._L3FOU_dirichlet, this._L3FOU_deriv], 4: [this._L3FOU_parsShift, this._L3FOU_parsShift, this._L3FOU_dirichletSum] }[tier];
},
_L3FOU_parsShift() {
const a = this.randInt(1, 5), b = this.randNonZero(-6, 6), quad = Math.random() < 0.5;
const a2 = a * a, bb = 2 * b * b;
const fx = quad ? `${this.coefStr(a, 'x^2')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : `${a === 1 ? '' : a}|x| ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
let ans, wrong, sol;
if (quad) {
ans = this._L3fs(8 * a2, 45, '\\pi^4');
wrong = [this._L3fs(2 * a2, 5, '\\pi^4'), `${ans} + ${bb}`, this._L3fs(2 * a2, 9, '\\pi^4'), this._L3fs(a2, 90, '\\pi^4')];
sol = `$f$ est paire, donc $b_n = 0$. $a_0 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f = ${this._L3fs(a, 3, '\\pi^2')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ et, pour $n \\geq 1$, $a_n = \\frac{${4 * a}(-1)^n}{n^2}$ : la constante $${b}$ ne modifie que $a_0$. Par Parseval, $\\sum_{n \\geq 1} a_n^2 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f^2 - 2a_0^2$ ; les termes en $${b}$ se compensent et il reste $${this._L3fs(2 * a2, 5, '\\pi^4')} - ${this._L3fs(2 * a2, 9, '\\pi^4')} = ${ans}$ (c'est aussi $${16 * a2}\\sum_{n \\geq 1} \\frac{1}{n^4}$).`;
} else {
ans = this._L3fs(a2, 6, '\\pi^2');
wrong = [this._L3fs(2 * a2, 3, '\\pi^2'), this._L3fs(a2, 2, '\\pi^2'), `${ans} + ${bb}`, this._L3fs(a2, 8, '\\pi^2')];
sol = `$f$ est paire, donc $b_n = 0$. $a_0 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f = ${this._L3fs(a, 2, '\\pi')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ et, pour $n \\geq 1$, les $a_n$ sont ceux de $${a === 1 ? '' : a}|x|$ (la constante n'intervient que dans $a_0$). $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f^2 = ${this._L3fs(2 * a2, 3, '\\pi^2')} ${b < 0 ? '-' : '+'} ${Math.abs(2 * a * b)}\\pi + ${bb}$ et $2a_0^2 = ${this._L3fs(a2, 2, '\\pi^2')} ${b < 0 ? '-' : '+'} ${Math.abs(2 * a * b)}\\pi + ${bb}$. Par Parseval, $\\sum_{n \\geq 1} a_n^2 = ${this._L3fs(2 * a2, 3, '\\pi^2')} - ${this._L3fs(a2, 2, '\\pi^2')} = ${ans}$.`;
}
return this._L23_mcq('L3-FOU', 4, 'Égalité de Parseval : somme des carrés des coefficients',
'Calculer $\\sum a_n^2$ sans calculer les coefficients',
`Soit $f$ la fonction $2\\pi$-périodique définie par $f(x) = ${fx}$ sur $]-\\pi ; \\pi]$. On note $a_0$ la moyenne de $f$ et, pour $n \\geq 1$, $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt$. Que vaut $\\sum_{n \\geq 1} a_n^2$ ?`,
`$${ans}$`,
wrong.filter((w) => w !== ans).map((w) => `$${w}$`),
'Écris l\'égalité de Parseval en isolant $a_0$ : $\\sum_{n \\geq 1} a_n^2 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f^2 - 2a_0^2$ (ici $b_n = 0$).',
'Ajouter une constante à $f$ ne change que $a_0$ : les autres coefficients sont ceux de la fonction sans constante.',
sol, quad ? this._L3FOU_pi(8 * a2, 45, 4) : this._L3FOU_pi(a2, 6, 2), this._L3FOU_instr);
},
_L3FOU_mean() {
const a = this.randInt(-4, 4), b = this.randNonZero(-4, 4), k = this.randInt(1, 3);
const ans = this.frac(2 * a * a + b * b, 2);
return this.makeMcq('L3-FOU', 1, 'Valeur moyenne d\'un polynôme trigonométrique',
'Calculer le coefficient $a_0 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f$',
`Calculer la valeur moyenne $a_0 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x) \\, dx$ de $f(x) = \\left(${this.poly([[a, ''], [b, `\\cos(${k === 1 ? '' : k}x)`]])}\\right)^2$.`,
`$a_0 = ${ans}$`,
[[this.frac(a * a + b * b, 1), 'La moyenne de $\\cos^2$ sur une période n\'est pas égale à $1$ : linéariser ce carré.'], [String(a * a), 'La moyenne du cosinus est nulle, mais pas celle de son carré : le terme en $\\cos^2$ contribue aussi.'], [this.frac(a * a + b * b, 2), 'Le facteur $\\frac{1}{2}$ ne porte que sur le terme en $\\cos^2$ : une constante est égale à sa propre moyenne.'], [this.frac((a + b) ** 2, 1), 'C\'est $f(0)$, une valeur particulière de la fonction, et non sa moyenne.'], [a === 0 ? this.frac(b * b, 4) : null, 'Un facteur $\\frac{1}{2}$ est compté en trop : la linéarisation de $\\cos^2$ ne le fait apparaître qu\'une fois.']].filter(([x]) => x !== null && x !== ans).map(([x, m]) => [`$a_0 = ${x}$`, m]),
'Développe le carré et linéarise $\\cos^2$.',
'$\\cos^2 u = \\frac{1 + \\cos(2u)}{2}$, et la moyenne de $\\cos(mx)$ ($m \\neq 0$) sur une période est nulle.',
`$f(x) = ${this.poly([[a * a, ''], [2 * a * b, `\\cos(${k === 1 ? '' : k}x)`], [this.frac(b * b, 2), ''], [this.frac(b * b, 2), `\\cos(${2 * k}x)`]])}$ : la valeur moyenne est $${a * a} + ${this.frac(b * b, 2)} = ${ans}$.`
);
},
_L3FOU_lin() {
const c = this.randChoice([1, 2, 4, -4, -2, 8]), fn = this.randChoice(['cos', 'sin']);
const c1 = this.frac(3 * c, 4), c3 = this.frac((fn === 'cos' ? 1 : -1) * c, 4);
const coef = fn === 'cos' ? 'a' : 'b';
const T = (u, v) => `$(${coef}_1 ; ${coef}_3) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L3-FOU', 2, 'Coefficients de Fourier par linéarisation',
'Linéariser une puissance de $\\cos$ ou $\\sin$',
`Soit $f(x) = ${this.coefStr(c, `\\${fn}^3 x`)}$. Ses seuls coefficients de Fourier non nuls sont $${coef}_1$ et $${coef}_3$. Donner $(${coef}_1 ; ${coef}_3)$.`,
T(c1, c3), [[T(c3, c1), 'Les deux coefficients sont échangés : l\'indice $3$ désigne le terme de fréquence triple.'], [T(this.frac(c, 2), this.frac(c, 2)), 'Les coefficients $\\frac{1}{2}$ viennent de la linéarisation d\'un carré. Ici, la puissance est un cube.'], [T(c1, this.frac(-(fn === 'cos' ? 1 : -1) * c, 4)), 'Le signe du terme de fréquence triple est à revoir : les signes ne sont pas disposés de la même façon pour le cosinus et pour le sinus.'], [T(c, 0), 'Un cube n\'est pas proportionnel à la fonction elle-même : sa linéarisation contient aussi un terme de fréquence triple.']],
fn === 'cos' ? 'Utilise $\\cos(3x) = 4\\cos^3 x - 3\\cos x$.' : 'Utilise $\\sin(3x) = 3\\sin x - 4\\sin^3 x$.',
'Par unicité des coefficients d\'un polynôme trigonométrique, il suffit d\'identifier.',
`${fn === 'cos' ? '$\\cos^3 x = \\frac{3}{4}\\cos x + \\frac{1}{4}\\cos(3x)$' : '$\\sin^3 x = \\frac{3}{4}\\sin x - \\frac{1}{4}\\sin(3x)$'}, donc $(${coef}_1 ; ${coef}_3) = ${this._L23_tup([c1, c3])}$.`,
`(${this._L23_fin(3 * c, 4)};${this._L23_fin((fn === 'cos' ? 1 : -1) * c, 4)})`, `Saisir (${coef}1;${coef}3), fractions acceptées.`
);
},
_L3FOU_dirichlet() {
let a, b;
do { a = this.randInt(-5, 5); b = this.randInt(-5, 5); } while (a === b);
const at = this.randChoice([0, 'pi']);
const ans = this.frac(a + b, 2);
const [lg, ld] = at === 0 ? [a, b] : [b, a];
return this.makeMcq('L3-FOU', 3, 'Théorème de Dirichlet en un point de discontinuité',
'Calculer la somme de la série de Fourier en un saut',
`Soit $f$ $2\\pi$-périodique définie par $f(x) = ${a}$ sur $]-\\pi ; 0[$ et $f(x) = ${b}$ sur $]0 ; \\pi[$. Que vaut la somme $S(${at === 0 ? '0' : '\\pi'})$ de sa série de Fourier en $x = ${at === 0 ? '0' : '\\pi'}$ ?`,
`$S(${at === 0 ? '0' : '\\pi'}) = ${ans}$`,
[String(a), String(b), this.frac(b - a, 2), '0'].filter((x) => x !== ans).map((x) => `$S(${at === 0 ? '0' : '\\pi'}) = ${x}$`),
'$f$ est $\\mathcal{C}^1$ par morceaux : le théorème de Dirichlet s\'applique.',
'En un point de discontinuité, la série converge vers la demi-somme des limites à gauche et à droite.',
`En $x = ${at === 0 ? '0' : '\\pi'}$, les limites ${at === 0 ? 'à gauche et à droite' : 'à gauche (valeur sur $]0 ; \\pi[$) et à droite (valeur sur $]-\\pi ; 0[$ par périodicité)'} sont $${lg}$ et $${ld}$, donc $S = \\frac{${lg} + ${this.paren(ld)}}{2} = ${ans}$.`
);
},
_L3FOU_transf() {
const n = this.randInt(1, 5), A = this.randNonZero(-6, 6), B = this.randNonZero(-6, 6), kind = this.randInt(0, 2);
const c = this.randChoice([-3, -2, 2, 3]), d = this.randNonZero(-5, 5);
const s = n % 2 ? -1 : 1;
const ans = kind === 0 ? [s * A, s * B] : kind === 1 ? [A, -B] : [c * A, c * B];
const g = kind === 0 ? 'f(t + \\pi)' : kind === 1 ? 'f(-t)' : this.poly([[c, 'f(t)'], [d, '']]);
return this.makeExact('L3-FOU', 1, 'Coefficients de Fourier d\'une fonction transformée',
'Relier les coefficients de Fourier de $f$ et d\'une fonction qui s\'en déduit',
`Soit $f$ une fonction $2\\pi$-périodique continue par morceaux telle que $a_{${n}}(f) = ${A}$ et $b_{${n}}(f) = ${B}$, avec $a_n(f) = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt$ et $b_n(f) = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\sin(nt)\\,dt$. On pose $g(t) = ${g}$. Donner $(a_{${n}}(g) ; b_{${n}}(g))$.`,
`(${ans[0]};${ans[1]})`,
kind === 2 ? 'Les coefficients $a_n$ et $b_n$ (pour $n \\geq 1$) sont linéaires en $f$, et une constante n\'a que le coefficient $a_0$.'
: `Écris $a_{${n}}(g)$ comme une intégrale et fais le changement de variable ${kind === 0 ? '$u = t + \\pi$' : '$u = -t$'} (l'intégrale sur une période ne dépend pas de la période choisie).`,
kind === 0 ? (n === 1 ? 'Avec $u = t + \\pi$ : $\\cos t = \\cos(u - \\pi) = -\\cos u$, et de même pour le sinus.' : `Avec $u = t + \\pi$ : $\\cos(${n}t) = \\cos(${n}u - ${n}\\pi) = (-1)^{${n}}\\cos(${n}u)$, et de même pour le sinus.`)
: kind === 1 ? '$\\cos$ est paire et $\\sin$ est impaire : $\\cos(-nu) = \\cos(nu)$ et $\\sin(-nu) = -\\sin(nu)$.'
: `Pour $n = ${n} \\geq 1$ : $a_{${n}}(${this.paren(d)}) = b_{${n}}(${this.paren(d)}) = 0$.`,
kind === 0 ? `$a_{${n}}(g) = ${s < 0 ? '-' : ''}a_{${n}}(f) = ${ans[0]}$ et $b_{${n}}(g) = ${s < 0 ? '-' : ''}b_{${n}}(f) = ${ans[1]}$ ($${n}$ est ${s < 0 ? 'impair' : 'pair'}), donc $(${ans[0]} ; ${ans[1]})$.`
: kind === 1 ? `$a_{${n}}(g) = a_{${n}}(f) = ${A}$ et $b_{${n}}(g) = -b_{${n}}(f) = ${-B}$, donc $(${A} ; ${-B})$.`
: `Par linéarité, $a_{${n}}(g) = ${c} \\times ${this.paren(A)} = ${c * A}$ et $b_{${n}}(g) = ${c} \\times ${this.paren(B)} = ${c * B}$ (la constante $${d}$ n'intervient que dans $a_0$), donc $(${c * A} ; ${c * B})$.`,
{ instruction: 'Saisir le couple sous la forme (a;b), par exemple (2;-3).' }
);
},
_L3FOU_inner() {
const modes = ['', '\\cos t', '\\sin t', '\\cos(2t)', '\\sin(2t)'];
let f, g, common;
do {
f = this.pickDistinct([0, 1, 2, 3, 4], 3).sort().map((m) => [this.randNonZero(-4, 4), m]);
g = this.pickDistinct([0, 1, 2, 3, 4], 3).sort().map((m) => [this.randNonZero(-4, 4), m]);
common = f.filter(([, m]) => g.some(([, m2]) => m2 === m));
} while (common.length < 2);
let N = 0;
const parts = common.map(([c1, m]) => { const c2 = g.find(([, m2]) => m2 === m)[0]; N += m === 0 ? 2 * c1 * c2 : c1 * c2; return m === 0 ? `${this.paren(c1)} \\times ${this.paren(c2)}` : `\\frac{${this.paren(c1)} \\times ${this.paren(c2)}}{2}`; });
const T = (h) => this.poly(h.map(([c, m]) => [c, modes[m]]));
return this.makeExact('L3-FOU', 2, 'Produit scalaire de deux polynômes trigonométriques',
'Utiliser l\'orthogonalité de la famille trigonométrique',
`On munit l'espace des fonctions continues $2\\pi$-périodiques du produit scalaire $\\langle f, g \\rangle = \\frac{1}{2\\pi}\\int_0^{2\\pi} f(t)g(t)\\,dt$. Calculer $\\langle f, g \\rangle$ pour $f(t) = ${T(f)}$ et $g(t) = ${T(g)}$.`,
this._cp_q(N, 2),
'La famille $(1, \\cos t, \\sin t, \\cos(2t), \\sin(2t), \\dots)$ est orthogonale pour ce produit scalaire, avec $\\langle 1, 1 \\rangle = 1$ et $\\langle \\cos(nt), \\cos(nt) \\rangle = \\langle \\sin(nt), \\sin(nt) \\rangle = \\frac{1}{2}$ pour $n \\geq 1$.',
'Développe par bilinéarité : seuls les termes présents à la fois dans $f$ et dans $g$ donnent une contribution non nulle.',
`Par bilinéarité et orthogonalité, $\\langle f, g \\rangle = ${parts.join(' + ')} = ${this.frac(N, 2)}$.`
);
},
_L3FOU_deriv() {
const n = this.randInt(2, 5), A = this.randNonZero(-6, 6), B = this.randNonZero(-6, 6);
return this.makeExact('L3-FOU', 3, 'Coefficients de Fourier de la dérivée',
'Relier les coefficients de Fourier de $f$ et de $f\'$ par intégration par parties',
`Soit $f$ une fonction $2\\pi$-périodique de classe $\\mathcal{C}^1$ telle que $a_{${n}}(f) = ${A}$ et $b_{${n}}(f) = ${B}$, avec $a_n(f) = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt$ et $b_n(f) = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\sin(nt)\\,dt$. Donner $(a_{${n}}(f') ; b_{${n}}(f'))$.`,
`(${n * B};${-n * A})`,
'Intègre par parties sur $[-\\pi ; \\pi]$ : le terme entre crochets est nul car $f$ est $2\\pi$-périodique.',
`Tu dois obtenir $a_n(f') = n\\,b_n(f)$ ; procède de même pour $b_n(f')$, en faisant attention au signe.`,
`$a_{${n}}(f') = \\frac{1}{\\pi}\\left[f(t)\\cos(${n}t)\\right]_{-\\pi}^{\\pi} + \\frac{${n}}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\sin(${n}t)\\,dt = ${n} \\times ${this.paren(B)} = ${n * B}$ et $b_{${n}}(f') = -\\frac{${n}}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\cos(${n}t)\\,dt = -${n} \\times ${this.paren(A)} = ${-n * A}$, donc $(${n * B} ; ${-n * A})$.`,
{ instruction: 'Saisir le couple sous la forme (a;b), par exemple (2;-3).' }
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
const inp = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = U.gcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const F = (n, d) => U.frac(n, d);
const P = (n, d = 1, m = r`\pi`) => U.poly([[F(n, d), m]]);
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
'agreg-19'(t, id) {
const c = (k, f = r`\cos`) => (k === 1 ? `${f} x` : `${f}(${k}x)`);
const fam = {
coefficient() {
const q = R(1, 4), p = q + R(1, 4), A = NZ(-6, 6), C = NZ(-5, 5), s = R(1, 9);
const n = pick([p + q, p - q, s]);
const parts = [];
if (n === p + q || n === p - q) parts.push([A, 4]);
if (n === s) parts.push([C, 2]);
const [u, d] = sum(parts);
return ask(id, t, 'Coefficient de Fourier d\'un produit de cosinus', 'Calculer un coefficient de Fourier',
r`Soit $f(x) = ${U.poly([[A, c(p) + r`\,` + c(q)], [C, c(s)]])}$. Calculez le coefficient de Fourier $c_{${n}}(f) = \dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)e^{-${n === 1 ? '' : n}ix}\,dx$.`,
`$${F(u, d)}$`, [`$${F(2 * u, d)}$`, `$${F(u, 2 * d)}$`, `$${F(A, 2)}$`, `$${F(C, 1)}$`, `$${F(A + C, 2)}$`],
r`Linéarisez le produit : aucune intégrale n'est nécessaire.`,
r`$\cos a\cos b = \frac{1}{2}\big(\cos(a + b) + \cos(a - b)\big)$, et $\cos(kx) = \frac{1}{2}(e^{ikx} + e^{-ikx})$.`,
r`$${c(p)}\,${c(q)} = \frac{1}{2}\big(${c(p + q)} + ${c(p - q)}\big)$ : ce produit contribue pour $\frac{1}{4}$ aux coefficients d'indices $\pm${p + q}$ et $\pm${p - q}$. Le terme $${c(s)}$ contribue pour $\frac{1}{2}$ aux indices $\pm${s}$. Donc $c_{${n}}(f) = ${parts.map(([a, b]) => r`\frac{${a}}{${b}}`).join(' + ')}${parts.length === 1 && F(parts[0][0], parts[0][1]) === r`\frac{${parts[0][0]}}{${parts[0][1]}}` ? '' : ` = ${F(u, d)}`}$.`, inp(u, d));
},
parseval() {
const [m, n] = U.pickDistinct([1, 2, 3, 4, 5, 6], 2), k = R(1, 6);
const a0 = NZ(-4, 4), a = NZ(-5, 5), b = NZ(-5, 5), e = t === 1 ? 0 : NZ(-5, 5);
const num = 2 * a0 * a0 + a * a + b * b + e * e;
const f = U.poly([[a0, ''], [a, c(m)], [e, c(n)], [b, c(k, r`\sin`)]]);
return ask(id, t, 'Moyenne quadratique d\'un polynôme trigonométrique', 'Appliquer l\'égalité de Parseval',
r`Soit $f(x) = ${f}$. Calculez $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)^2\,dx$.`,
`$${F(num, 2)}$`, [`$${a0 * a0 + a * a + b * b + e * e}$`, `$${F(num - a0 * a0, 2)}$`, `$${a0 * a0}$`, `$${F(num + 1, 2)}$`],
r`Les fonctions $1$, $\cos(kx)$ et $\sin(kx)$ sont deux à deux orthogonales : ne développez pas le carré.`,
r`La moyenne de $\cos^2(kx)$ et celle de $\sin^2(kx)$ valent $\frac{1}{2}$ pour $k \geq 1$ ; celle de la constante $1$ vaut $1$.`,
r`Par orthogonalité, la moyenne de $f^2$ est $${U.paren(a0)}^2 + \frac{1}{2}\left(${[a, e, b].filter((x) => x).map((x) => `${U.paren(x)}^2`).join(' + ')}\right) = ${a0 * a0} + ${F(a * a + b * b + e * e, 2)} = ${F(num, 2)}$.`, inp(num, 2));
},
saut() {
let al, be, de;
do { al = R(-6, 6); be = NZ(-5, 5); de = R(-5, 5); } while (al === de || al === be + de);
const at0 = Math.random() < 0.5;
const right = at0 ? de : al, left = at0 ? al : be + de;
const u = right + left;
const expr = U.poly([[be < 0 ? '-' : 1, r`\frac{${U.coefStr(Math.abs(be), 'x')}}{\pi}`], [de, '']]);
return ask(id, t, 'Valeur de la série de Fourier en un point de discontinuité', 'Appliquer le théorème de Dirichlet',
r`Soit $f$ une fonction $2\pi$-périodique telle que $f(x) = ${al}$ sur $]-\pi ; 0[$ et $f(x) = ${expr}$ sur $]0 ; \pi[$. Vers quelle valeur sa série de Fourier converge-t-elle au point $${at0 ? '0' : r`\pi`}$ ?`,
`$${F(u, 2)}$`, [[`$${left}$`, r`C'est la limite à gauche de $f$ en ce point. Quel rôle joue la limite à droite ?`],
[`$${right}$`, r`C'est la limite à droite de $f$ en ce point. Quel rôle joue la limite à gauche ?`],
[`$${u}$`, r`C'est la somme des limites à gauche et à droite. Que dit exactement le théorème de Dirichlet ?`],
[`$${F(at0 ? al + be + de : al + de, 2)}$`, at0 ? r`C'est la valeur obtenue au point $\pi$ : l'énoncé demande celle en $0$.` : r`C'est la valeur obtenue au point $0$ : l'énoncé demande celle en $\pi$.`]],
r`$f$ est de classe $\mathcal{C}^1$ par morceaux : la valeur éventuelle de $f$ au point considéré n'intervient pas.`,
at0 ? r`Calculez les limites à gauche et à droite en $0$.` : r`Par périodicité, la limite à droite en $\pi$ est la limite à droite en $-\pi$.`,
r`D'après le théorème de Dirichlet, la somme est la demi-somme des limites à gauche et à droite. ${at0 ? r`En $0$ : $f(0^-) = ${left}$ et $f(0^+) = ${right}$` : r`En $\pi$ : $f(\pi^-) = ${left}$ et $f(\pi^+) = f((-\pi)^+) = ${right}$`}. La limite est $\frac{${left} ${U.formatSign(right)}}{2} = ${F(u, 2)}$.`, inp(u, 2));
},
trinome() {
const a = NZ(-5, 5), b = NZ(-5, 5), k = R(-4, 4), n = R(2, 7), even = Math.random() < 0.6;
const sg = n % 2 ? -1 : 1;
const u = even ? 4 * a * sg : -2 * b * sg, d = even ? n * n : n;
return ask(id, t, 'Coefficient de Fourier d\'un trinôme', 'Calculer un coefficient de Fourier',
r`Soit $f$ la fonction $2\pi$-périodique telle que $f(x) = ${U.polyX([a, b, k])}$ sur $]-\pi ; \pi]$. Calculez $${even ? 'a' : 'b'}_{${n}}(f) = \dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}f(x)${even ? r`\cos` : r`\sin`}(${n}x)\,dx$.`,
`$${F(u, d)}$`, [[`$${F(-u, d)}$`, r`Reprenez les signes : $\cos(n\pi) = (-1)^n$, et chaque intégration par parties apporte aussi le sien.`],
[`$${F(u, 2 * d)}$`, r`Par parité, l'intégrale sur $]-\pi ; \pi]$ est le double de celle sur $[0 ; \pi]$ : l'avez-vous compté ?`],
[`$${F(even ? -2 * b * sg : 4 * a * sg, even ? n : n * n)}$`, even ? r`C'est le coefficient $b_{${n}}(f)$ : il vient de la partie impaire de $f$.` : r`C'est le coefficient $a_{${n}}(f)$ : il vient de la partie paire de $f$.`],
[`$${F(2 * u, d)}$`, r`Il y a un facteur $2$ de trop : le doublement dû à la parité ne se compte qu'une fois.`]],
even ? r`Seule la partie paire de $f$ contribue aux coefficients $a_n$.` : r`Seule la partie impaire de $f$ contribue aux coefficients $b_n$.`,
even ? r`Il reste $\frac{2}{\pi}\int_0^\pi ${U.coefStr(a, 'x^2')}\cos(${n}x)\,dx$ : intégrez deux fois par parties.` : r`Il reste $\frac{2}{\pi}\int_0^\pi ${U.coefStr(b, 'x')}\sin(${n}x)\,dx$ : intégrez par parties.`,
even ? r`Les termes $${U.coefStr(b, 'x')}$ et constant ne contribuent pas à $a_{${n}}$ (imparité pour l'un, orthogonalité pour l'autre). Deux intégrations par parties donnent $\frac{2}{\pi}\int_0^\pi x^2\cos(nx)\,dx = \frac{4(-1)^n}{n^2}$. Donc $a_{${n}}(f) = ${a} \times \frac{4 \times ${U.paren(sg)}}{${n * n}} = ${F(u, d)}$.`
: r`Les termes pairs ne contribuent pas à $b_{${n}}$. Une intégration par parties donne $\frac{2}{\pi}\int_0^\pi x\sin(nx)\,dx = \frac{2(-1)^{n+1}}{n}$. Donc $b_{${n}}(f) = ${b} \times \frac{2 \times ${U.paren(-sg)}}{${n}} = ${F(u, d)}$.`, inp(u, d));
},
creneau() {
let p, q;
do { q = R(2, 12); p = R(1, q - 1); } while (U.gcd(p, q) !== 1);
const u = p * (q - p), d = 2 * q * q;
const ang = r`\frac{${p === 1 ? '' : p}\pi}{${q}}`, nang = r`\frac{${p === 1 ? '' : p}n\pi}{${q}}`;
return ask(id, t, 'Somme tirée de Parseval pour un créneau', 'Déduire une somme d\'une série de Fourier',
r`En appliquant l'égalité de Parseval à la fonction $2\pi$-périodique qui vaut $1$ sur $\left[-${ang} ; ${ang}\right]$ et $0$ sur le reste de $[-\pi ; \pi]$, on obtient $\displaystyle\sum_{n \geq 1}\frac{\sin^2\left(${nang}\right)}{n^2} = k\pi^2$. Donnez $k$.`,
`$${F(u, d)}$`, [`$${F(2 * u, d)}$`, `$${F(p, 2 * q)}$`, `$${F(p * p, q * q)}$`, `$${F(u, 2 * d)}$`],
r`Notez $a = ${ang}$ et calculez $c_0$, puis $c_n$ pour $n \neq 0$.`,
r`$c_0 = \dfrac{a}{\pi}$ et $c_n = \dfrac{\sin(na)}{\pi n}$ ; la moyenne de $f^2$ est $\dfrac{a}{\pi}$.`,
r`Avec $a = ${ang}$ : $c_0 = \frac{a}{\pi}$, $c_n = \frac{\sin(na)}{\pi n}$, et Parseval donne $\frac{a}{\pi} = \frac{a^2}{\pi^2} + \frac{2}{\pi^2}\sum_{n \geq 1}\frac{\sin^2(na)}{n^2}$. Donc la somme vaut $\frac{a(\pi - a)}{2} = \frac{1}{2} \times ${F(p, q)} \times ${F(q - p, q)}\,\pi^2 = ${P(u, d, r`\pi^2`)}$.`, inp(u, d));
},
plancherel() {
const four = Math.random() < 0.35;
if (four) {
const a = R(1, 6), k = R(1, 5), u = 2 * k * a * a * a;
return ask(id, t, 'Intégrale par Plancherel (externe)', 'Appliquer le théorème de Plancherel',
r`On écrit $\displaystyle\int_{\mathbb{R}}${k === 1 ? '' : k}\left(\frac{${a === 1 ? r`\sin x` : r`\sin(${a}x)`}}{x}\right)^4dx = \lambda\pi$. Donnez $\lambda$.`,
`$${F(u, 3)}$`, [`$${k * a}$`, `$${F(u, 6)}$`, `$${F(2 * k * a, 3)}$`, `$${F(u + 3, 3)}$`],
r`Le carré du sinus cardinal est, à une constante près, la transformée de Fourier d'une fonction « triangle ».`,
r`Si $\chi$ est l'indicatrice de $[-${a} ; ${a}]$, alors $\chi * \chi$ a pour transformée $\left(\frac{2${a === 1 ? r`\sin\xi` : r`\sin(${a}\xi)`}}{\xi}\right)^2$.`,
r`$(\chi * \chi)(x) = \max(${2 * a} - |x|, 0)$. Par Plancherel, $\int_{\mathbb{R}}\frac{16\sin^4(a\xi)}{\xi^4}\,d\xi = 2\pi\int_{-2a}^{2a}(2a - |x|)^2\,dx = 2\pi \times \frac{16a^3}{3}$, donc $\int_{\mathbb{R}}\left(\frac{\sin(ax)}{x}\right)^4dx = \frac{2\pi a^3}{3}$. Avec $a = ${a}$${k === 1 ? '' : r` et le facteur $${k}$`} : $\lambda = ${F(u, 3)}$.`, inp(u, 3));
}
const a = R(1, 9), b = R(1, 9), k = R(1, 6), v = k * Math.min(a, b);
const s = (m) => (m === 1 ? r`\sin x` : r`\sin(${m}x)`);
return ask(id, t, 'Intégrale par Plancherel (externe)', 'Appliquer le théorème de Plancherel',
r`On écrit $\displaystyle\int_{\mathbb{R}}\frac{${k === 1 ? '' : k}${a === b ? (a === 1 ? r`\sin^2x` : r`\sin^2(${a}x)`) : `${s(a)}\\,${s(b)}`}}{x^2}\,dx = \lambda\pi$. Donnez $\lambda$.`,
`$${v}$`, [`$${k * Math.max(a, b)}$`, `$${k * a * b}$`, `$${F(k * (a + b), 2)}$`, `$${2 * v}$`, `$${v + 1}$`],
r`$\frac{\sin(a\xi)}{\xi}$ est, à une constante près, la transformée de Fourier d'une fonction très simple.`,
r`La transformée de l'indicatrice de $[-a ; a]$ est $\frac{2\sin(a\xi)}{\xi}$. Écrivez Plancherel pour deux indicatrices.`,
r`Pour les indicatrices $\chi_a$ et $\chi_b$ de $[-a ; a]$ et $[-b ; b]$, Plancherel donne $\int_{\mathbb{R}}\frac{4\sin(a\xi)\sin(b\xi)}{\xi^2}\,d\xi = 2\pi\int_{\mathbb{R}}\chi_a\chi_b = 4\pi\min(a, b)$. L'intégrale sans facteur vaut donc $\pi\min(a, b) = ${P(Math.min(a, b))}$, et $\lambda = ${v}$.`, v);
},
periodique() {
const w = pick([-3, -2, -1, 2, 3, 5, 6, 7, 8, 10]);
const [n, m] = U.pickDistinct([1, 2, 3, 4], 2).sort((x, y) => x - y);
const A = NZ(-6, 6), B = NZ(-6, 6);
const [u, d] = sum([[A, w - n * n], [B, w - m * m]]);
const ct = (k) => (k === 1 ? r`\cos t` : r`\cos(${k}t)`);
return ask(id, t, 'Solution périodique d\'une équation différentielle', 'Utiliser coefficients et dérivation',
r`L'équation $x'' ${w < 0 ? '-' : '+'} ${Math.abs(w) === 1 ? '' : Math.abs(w)}x = ${U.poly([[A, ct(n)], [B, ct(m)]])}$ a une unique solution $2\pi$-périodique $x$. Calculez $x(0)$.`,
`$${F(u, d)}$`, [`$${F(A + B, w)}$`, `$${F(u + d, d)}$`, `$${F(-u, d)}$`, `$${A + B}$`],
r`Cherchez $x$ coefficient de Fourier par coefficient de Fourier.`,
r`$c_k(x'') = -k^2c_k(x)$ : l'équation devient $(${w} - k^2)c_k(x) = c_k(f)$, où $f$ est le second membre.`,
r`Pour tout $k \in \mathbb{Z}$, $(${w} - k^2)c_k(x) = c_k(f)$, et $${w}$ n'est pas le carré d'un entier : d'où l'unicité. On obtient $x(t) = ${U.poly([[F(A, w - n * n), ct(n)], [F(B, w - m * m), ct(m)]])}$, donc $x(0) = ${F(u, d)}$.`, inp(u, d));
},
theta() {
let a, b;
do { a = R(1, 6); b = R(1, 9); } while (U.gcd(a, b) !== 1);
const k = NZ(-5, 5), u = k * b, d = a;
const co = a === 1 && b === 1 ? '' : b === 1 ? `${a * a}` : '';
const ex = b === 1 ? r`-${co}\pi n^2t` : r`-\frac{${a === 1 ? '' : a * a}\pi n^2t}{${b * b}}`;
return ask(id, t, 'Équivalent d\'une série gaussienne (externe)', 'Appliquer la formule de Poisson',
r`Calculez $\displaystyle\lim_{t \to 0^+}${k === 1 ? '' : k === -1 ? '-' : k}\sqrt{t}\sum_{n \in \mathbb{Z}}\exp\left(${ex}\right)$.`,
`$${F(u, d)}$`, [`$${F(k * a, b)}$`, `$${k}$`, `$${F(k * b * b, a * a)}$`, `$${F(2 * u, d)}$`, `$${F(u + d, d)}$`],
r`La fonction $\theta(s) = \sum_{n \in \mathbb{Z}}e^{-\pi n^2s}$ tend vers $1$ en $+\infty$. Quelle formule relie son comportement en $0$ à son comportement en $+\infty$ ?`,
r`La formule de Poisson donne $\theta(s) = \frac{1}{\sqrt{s}}\,\theta\left(\frac{1}{s}\right)$, donc $\theta(s) \sim \frac{1}{\sqrt{s}}$ quand $s \to 0^+$.`,
r`La somme est $\theta(s)$ avec $s = ${F(a * a, b * b) === '1' ? '' : F(a * a, b * b)}t$. Comme $\theta(s) = \frac{1}{\sqrt{s}}\,\theta\left(\frac{1}{s}\right)$ et $\theta\left(\frac{1}{s}\right) \to 1$ quand $s \to 0^+$, on a $\sqrt{t}\,\theta(s) \to ${F(b, a)}$. ${k === 1 ? '' : r`Avec le facteur $${k}$, la`}${k === 1 ? 'La' : ''} limite est $${F(u, d)}$.`, inp(u, d));
}
};
const byTier = {
1: ['coefficient', 'parseval', 'saut'],
2: ['trinome', 'parseval', 'periodique', 'saut'],
3: ['trinome', 'creneau', 'periodique', 'plancherel'],
4: ['creneau', 'plancherel', 'theta']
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
'agreg-19': ['L3-FOU']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-19': ['Théorème de Dirichlet en un point de discontinuité']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-19"] = "a050aa";
