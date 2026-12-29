// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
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
const pf = (n, d = 1) => (n * d < 0 ? r`\left(${ff(n, d)}\right)` : ff(n, d));
const dt = (x) => G.formatDecimal(x, { text: true });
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
const vide = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="var(--bg-card, #ffffff)" stroke="${c}" stroke-width="2"/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const onde = (f, n) => `\\${f}(${n === 1 ? '' : n}t)`;
const fouComplexes = () => {
const n = rnd(1, 6), p = rnd(-5, 5, [0]), q = rnd(-5, 5, [0]);
if (Math.random() < 0.5) return exo({
title: 'Passer des coefficients complexes aux coefficients réels', skill: 'Relier les écritures réelle et complexe',
statement: r`$f$ est à valeurs réelles, $2\pi$-périodique, et son coefficient de Fourier complexe d'indice $${n}$ vaut $c_{${n}}(f) = ${cx(p, q)}$.

**Donner le couple $(a_{${n}} ; b_{${n}})$ de ses coefficients de Fourier réels.**`,
answer: rep([2 * p, -2 * q]), placeholder: '(a ; b)',
hint1: r`Dans $S_N(f)$, regroupe les termes d'indices $${n}$ et $${-n}$. Que vaut $c_{${-n}}$ quand $f$ est réelle ?`, hint2: r`Pour $n \ge 1$, $c_n = \dfrac{a_n - ib_n}{2}$ et $c_{-n} = \overline{c_n}$.`,
solution: r`On a $c_{${n}} = \dfrac{a_{${n}} - ib_{${n}}}{2}$, donc $a_{${n}} - ib_{${n}} = 2c_{${n}} = ${cx(2 * p, 2 * q)}$.

En identifiant les parties réelle et imaginaire : $a_{${n}} = ${2 * p}$ et $-b_{${n}} = ${2 * q}$, soit $b_{${n}} = ${-2 * q}$.

**Contrôle.** $c_{${n}} + c_{${-n}} = ${2 * p}$, qui est bien $a_{${n}}$. Attention au signe de $b_{${n}}$ : c'est le piège classique.`
});
const a = 2 * p, b = 2 * q, m = rnd(1, 7, [n]), k = rnd(-4, 5), l = rnd(-6, 6, [0]);
return exo({
title: 'Passer des coefficients réels aux coefficients complexes', skill: 'Relier les écritures réelle et complexe',
statement: r`On pose $f(t) = ${lin([k, a, b, l], ['', onde('cos', n), onde('sin', n), onde('cos', m)])}$.

Le coefficient de Fourier complexe $c_{${n}}(f)$ s'écrit $x + iy$ avec $x$ et $y$ réels. **Donner le couple $(x ; y)$.**`,
answer: rep([p, -q]), placeholder: '(x ; y)',
hint1: r`Seuls les termes de fréquence $${n}$ comptent. Écris leur cosinus et leur sinus avec des exponentielles.`, hint2: r`$\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$, d'où $c_n = \dfrac{a_n - ib_n}{2}$.`,
solution: r`$f$ est un polynôme trigonométrique : ses coefficients se lisent directement. Ici $a_{${n}} = ${a}$ et $b_{${n}} = ${b}$.

$$c_{${n}}(f) = \dfrac{a_{${n}} - ib_{${n}}}{2} = \dfrac{${cx(a, -b)}}{2} = ${cx(p, -q)}.$$

Donc $(x ; y) = (${p} ; ${-q})$. Et $c_{${-n}}(f)$ est le conjugué, car $f$ est réelle.`
});
};
const signal = (pieces, xmin, xmax, ymax, nom) => {
const p = pieces.length, P = plan(xmin, xmax, 0, ymax, 38, 30, xmin); let b = P.body;
const de = (x) => pieces[((x % p) + p) % p];
for (let x = xmin; x < xmax; x++) b += L(P.X(x), P.Y(de(x)[0]), P.X(x + 1), P.Y(de(x)[1]), { c: BLUE, w: 2.8 });
for (let x = xmin; x <= xmax; x++) { const g = de(x - 1)[1], d = de(x)[0]; if (x > xmin && g !== d) b += vide(P.X(x), P.Y(g), BLUE); if (x < xmax) b += dot(P.X(x), P.Y(d), BLUE, 3.5); }
return svg(P.w, P.h, `Courbe de ${nom}, périodique de période ${p}, tracée pour x de ${xmin} à ${xmax}. Sur une période : ${pieces.map((c, i) => `segment du point (${i}, ${c[0]}) inclus au point (${i + 1}, ${c[1]}) exclu`).join(', ')}.`, b);
};
const fouMoyenne = () => {
const p = rnd(3, 4); let c; do { c = Array.from({ length: p }, () => { const a = rnd(0, 5); return Math.random() < 0.5 ? [a, a] : [a, rnd(0, 5)]; }); } while (c.some(([a, b]) => a + b === 0) || c.every(([a, b]) => a === c[0][0] && b === a));
const s2 = c.reduce((s, [a, b]) => s + a + b, 0);
return exo({
title: 'Coefficient constant lu sur un graphique', skill: 'Lire une valeur moyenne sur une période',
statement: r`Voici la courbe d'une fonction $f$ périodique de période $T = ${p}$.${signal(c, 0, 2 * p, 5, 'f')}**Quel est le coefficient constant $a_0$ de sa série de Fourier, c'est-à-dire sa valeur moyenne ?**

${REEL}`,
answer: qa(s2, 2 * p), placeholder: 'Ex. : 7/3',
hint1: r`Calcule l'aire sous la courbe sur **une seule** période. Quelle est sa longueur ?`, hint2: r`$a_0 = \dfrac{1}{T}\displaystyle\int_0^T f(t)\,dt$. Sur chaque intervalle de longueur $1$, l'aire est celle d'un rectangle ou d'un trapèze.`,
solution: r`On découpe la période $[0 ; ${p}]$ en intervalles de longueur $1$. L'aire de chaque trapèze est la demi-somme des hauteurs aux deux bouts :
$$\int_0^{${p}} f(t)\,dt = ${c.map(([a, b]) => ff(a + b, 2)).join(' + ')} = ${ff(s2, 2)}.$$

On divise par la période : $a_0 = \dfrac{1}{${p}} \times ${ff(s2, 2)} = ${ff(s2, 2 * p)}$.

Les valeurs aux points de discontinuité ne changent pas l'intégrale.`
});
};
const fouParite = () => {
const sin = Math.random() < 0.5, k = rnd(2, 5);
const PAIRES = ['t^2', '|t|', `t^4 - ${k}t^2`, r`t\sin(t)`, r`\cos(t^3)`, `e^{${k}t} + e^{-${k}t}`, `|t| + ${k}`, r`t\sin(${k}t)`, r`|\sin(t)|`];
const IMPAIRES = ['t', 't^3', 't|t|', r`t\cos(t)`, `e^{${k}t} - e^{-${k}t}`, `${k}t - t^3`, r`\sin(t^3)`, r`|t|\sin(${k}t)`];
const AUCUNE = [`t^2 + ${k}t`, 'e^{t}', 't + |t|', `t^3 + ${k}`, `(t - ${k})^2`, r`t^2\sin(t) + t^2`];
const bon = melange(sin ? PAIRES : IMPAIRES), faux = melange((sin ? IMPAIRES : PAIRES).slice(0, 5).concat(AUCUNE)), v = rnd(1, 3), nom = sin ? 'b_n' : 'a_n';
const why = (e) => (PAIRES.includes(e) ? r`Fonction paire : tous les $b_n$ sont nuls${sin ? '' : r`, mais pas tous les $a_n$, sinon elle serait nulle`}.` : IMPAIRES.includes(e) ? r`Fonction impaire (sauf peut-être en $\pi$, ce qui ne change aucune intégrale) : tous les $a_n$ sont nuls${sin ? r`, mais pas tous les $b_n$` : ''}.` : r`Ni paire ni impaire, et continue sur $\left]-\pi ; \pi\right[$ : il y a des coefficients non nuls des deux types.`);
return G._multiQuestion({
titre: 'Coefficients nuls par parité', competence: 'Prévoir les coefficients nuls',
sujet: r`Chaque formule définit une fonction $f$ sur $]-\pi ; \pi]$, prolongée par $2\pi$-périodicité. Une proposition est juste si **tous** les coefficients $${nom}$ de $f$ sont nuls${sin ? '' : r`, y compris $a_0$`}.`,
indice: r`Compare $f(-t)$ et $f(t)$. Les cosinus sont pairs, les sinus sont impairs.`, indice2: r`Fonction paire : tous les $b_n$ sont nuls. Fonction impaire : tous les $a_n$ sont nuls, $a_0$ compris.`,
propositions: bon.slice(0, v).map((e) => propo(`$f(t) = ${e}$`, 1, why(e))).concat(faux.slice(0, 4 - v).map((e) => propo(`$f(t) = ${e}$`, 0, why(e))))
});
};
const fouSomme = () => {
let c, sauts; const p = 4, de = (x) => c[((x % p) + p) % p], S = (x) => [de(x - 1)[1], de(x)[0]];
do { c = Array.from({ length: p }, () => { const a = rnd(0, 5); return Math.random() < 0.4 ? [a, a] : [a, rnd(0, 5)]; }); sauts = [-3, -2, -1, 0, 1, 2, 3].filter((x) => S(x)[0] !== S(x)[1]); } while (sauts.length < 2);
const u = pick(sauts), v = pick([5, 6, 7, 8, 9, 10, 11].filter((x) => (x - u) % p)), k = Math.round(v / p), v0 = v - 4 * k, A = S(u), B = S(v);
return exo({
title: 'Somme d\'une série de Fourier lue sur un graphique', skill: 'Appliquer le théorème de Dirichlet à une discontinuité',
statement: r`$f$ est périodique de période $4$ et affine sur chaque intervalle $[i ; i + 1[$, avec $i$ entier. On note $S(t)$ la somme de sa série de Fourier au point $t$.${signal(c, -4, 4, 5, 'f')}**Donner le couple $(S(${u}) ; S(${v}))$.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep([qa(A[0] + A[1], 2), qa(B[0] + B[1], 2)]), placeholder: '(3 ; 5/2)',
hint1: r`Au point $t$, la série ne voit pas la valeur $f(t)$ : elle voit les limites à gauche et à droite.`, hint2: r`$S(t) = \dfrac{f(t^-) + f(t^+)}{2}$. Pour $t = ${v}$, ramène-toi au graphique avec la période $4$.`,
solution: r`$f$ est $\mathcal{C}^{\,1}$ par morceaux : le théorème de Dirichlet donne $S(t) = \dfrac{f(t^-) + f(t^+)}{2}$ pour tout $t$.

• En $${u}$ : la limite à gauche est $${A[0]}$ (cercle vide), la limite à droite est $${A[1]}$. Donc $S(${u}) = ${ff(A[0] + A[1], 2)}$, alors que $f(${u}) = ${A[1]}$.

• En $${v} = ${v0} + ${4 * k}$ : par périodicité, $S(${v}) = S(${v0})$. Les limites en $${v0}$ sont $${B[0]}$ et $${B[1]}$, donc $S(${v}) = ${ff(B[0] + B[1], 2)}$.${B[0] === B[1] ? ' La fonction est continue en ce point : la somme est sa valeur.' : ''}`
});
};
const fouCreneau = () => {
let A, B; do { A = rnd(-4, 6); B = rnd(-4, 6); } while (A === B);
const n = pick([1, 3, 5, 7]), s = Math.random() < 0.5, e = s || n % 4 === 1 ? 1 : -1, num = 2 * (A - B) * e;
return exo({
title: 'Un coefficient d\'une fonction en escalier', skill: 'Calculer un coefficient de Fourier par intégration',
statement: r`$f$ est $2\pi$-périodique. Elle vaut $${A}$ sur $${s ? r`\left]0 ; \pi\right[` : r`\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[`}$ et $${B}$ sur $${s ? r`\left]-\pi ; 0\right[` : r`\left]\frac{\pi}{2} ; \frac{3\pi}{2}\right[`}$.

Le coefficient $${s ? 'b' : 'a'}_{${n}}$ de sa série de Fourier s'écrit $\dfrac{q}{\pi}$ avec $q$ rationnel. **Donner $q$.**

${REEL}`,
answer: qa(num, n), placeholder: 'Ex. : 10/3',
hint1: s ? r`Écris $b_{${n}}$ comme une intégrale sur $\left[-\pi ; \pi\right]$ et coupe-la en $0$.` : r`Écris $a_{${n}}$ comme une intégrale sur $\left[-\frac{\pi}{2} ; \frac{3\pi}{2}\right]$ et coupe-la en $\frac{\pi}{2}$.`,
hint2: r`${s ? r`$b_n = \dfrac{1}{\pi}\displaystyle\int f(t)\sin(nt)\,dt$ et une primitive de $\sin(nt)$ est $-\dfrac{\cos(nt)}{n}$.` : r`$a_n = \dfrac{1}{\pi}\displaystyle\int f(t)\cos(nt)\,dt$ et une primitive de $\cos(nt)$ est $\dfrac{\sin(nt)}{n}$.`} Retirer une constante à $f$ ne change pas ce coefficient.`,
solution: r`Retirer la constante $${B}$ ne change pas les coefficients d'indice $n \ge 1$. Il reste une fonction qui vaut $${A - B}$ sur $${s ? r`\left]0 ; \pi\right[` : r`\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[`}$ et $0$ ailleurs :
${s ? r`$$b_{${n}} = \dfrac{${A - B}}{\pi}\int_0^\pi \sin(${n === 1 ? '' : n}t)\,dt = \dfrac{${A - B}}{\pi} \times \dfrac{1 - \cos(${n === 1 ? '' : n}\pi)}{${n}} = \dfrac{${A - B}}{\pi} \times \dfrac{2}{${n}}.$$` : r`$$a_{${n}} = \dfrac{${A - B}}{\pi}\int_{-\pi/2}^{\pi/2} \cos(${n === 1 ? '' : n}t)\,dt = \dfrac{${A - B}}{\pi} \times \dfrac{2\sin\left(${n === 1 ? '' : n}\frac{\pi}{2}\right)}{${n}}, \quad \text{avec } \sin\left(${n === 1 ? '' : n}\tfrac{\pi}{2}\right) = ${e}.$$`}

Donc $q = ${ff(num, n)}$.`
});
};
const fouDistance = () => {
const N = rnd(1, 3), fr = melange([1, 2, 3, 4, 5, 6]).slice(0, 4).sort((a, b) => a - b);
if (fr.filter((n) => n > N).length < 2 || fr[0] > N) return fouDistance();
const c = fr.map(() => rnd(-5, 5, [0])), f = fr.map(() => pick(['cos', 'sin'])), gros = fr.map((n, i) => [n, i]).filter(([n]) => n > N).map(([, i]) => i), s = gros.reduce((a, i) => a + c[i] ** 2, 0);
return exo({
title: 'Distance à un espace de polynômes trigonométriques', skill: 'Voir une somme partielle comme une projection',
statement: r`On munit l'espace des fonctions continues $2\pi$-périodiques de la norme $\|g\|_2 = \sqrt{\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi} |g(t)|^2\,dt}$. Soit
$$f(t) = ${lin([rnd(-4, 4, [0]), ...c], ['', ...fr.map((n, i) => onde(f[i], n))])}.$$

$P$ décrit l'ensemble des polynômes trigonométriques de degré au plus $${N}$. **Quelle est la valeur minimale de $\|f - P\|_2^2$ ?**

${REEL}`,
answer: qa(s, 2), placeholder: 'Ex. : 13/2',
hint1: r`Quel polynôme $P$ de degré au plus $${N}$ est le plus proche de $f$ ? Pense à une projection orthogonale.`, hint2: r`Le meilleur $P$ est $S_{${N}}(f)$. Ensuite, $\|\cos(nt)\|_2^2 = \|\sin(nt)\|_2^2 = \dfrac{1}{2}$ pour $n \ge 1$, et ces fonctions sont orthogonales.`,
solution: r`$S_{${N}}(f)$ est la projection orthogonale de $f$ sur l'espace des polynômes trigonométriques de degré au plus $${N}$ : c'est le meilleur choix. Il reste les termes de fréquence supérieure à $${N}$ :
$$f - S_{${N}}(f) = ${lin(gros.map((i) => c[i]), gros.map((i) => onde(f[i], fr[i])))}.$$

Les fonctions $\cos(nt)$ et $\sin(nt)$ sont deux à deux orthogonales, de norme au carré $\dfrac{1}{2}$. D'après le théorème de Pythagore :
$$\|f - S_{${N}}(f)\|_2^2 = \dfrac{${gros.map((i) => `${par(c[i])}^2`).join(' + ')}}{2} = ${ff(s, 2)}.$$`
});
};
const fouChoisir = () => {
const D = r`Le théorème de Dirichlet, appliqué en un point bien choisi`, Pa = r`L'égalité de Parseval`, RL = r`Le lemme de Riemann-Lebesgue`, U = r`L'injectivité : une fonction continue est déterminée par ses coefficients de Fourier`;
const [f, but, bon, why] = pick([
[r`$f(t) = t^2$ sur $[-\pi ; \pi]$, avec $a_n = \dfrac{4(-1)^n}{n^2}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{1}{n^4}$`, Pa, r`Les carrés des coefficients font apparaître $\frac{1}{n^4}$ : c'est l'égalité de Parseval. En un point, on n'obtiendrait que des sommes en $\frac{1}{n^2}$.`],
[r`$f(t) = t^2$ sur $[-\pi ; \pi]$, avec $a_n = \dfrac{4(-1)^n}{n^2}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{(-1)^n}{n^2}$`, D, r`En $t = 0$, tous les cosinus valent $1$ : la série donne directement $\sum \frac{(-1)^n}{n^2}$. Les carrés de Parseval effaceraient les signes.`],
[r`$f(t) = t^2$ sur $[-\pi ; \pi]$, avec $a_n = \dfrac{4(-1)^n}{n^2}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{1}{n^2}$`, D, r`En $t = \pi$, $\cos(n\pi) = (-1)^n$ compense le signe de $a_n$. L'égalité de Parseval donnerait des $\frac{1}{n^4}$.`],
[r`$f(t) = t$ sur $]-\pi ; \pi[$, avec $b_n = \dfrac{2(-1)^{n+1}}{n}$`, r`calculer $\displaystyle\sum_{n \ge 1} \dfrac{1}{n^2}$`, Pa, r`Les coefficients sont en $\frac{1}{n}$ : leurs carrés sont en $\frac{1}{n^2}$, c'est l'égalité de Parseval.`],
[r`$f(t) = t$ sur $]-\pi ; \pi[$, avec $b_n = \dfrac{2(-1)^{n+1}}{n}$`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{(-1)^p}{2p + 1}$`, D, r`En $t = \frac{\pi}{2}$, $\sin\left(n\frac{\pi}{2}\right)$ est nul pour $n$ pair et vaut $\pm 1$ pour $n$ impair : on obtient la somme alternée des inverses des impairs.`],
[r`$f$ impaire, égale à $1$ sur $]0 ; \pi[$, avec $b_n = \dfrac{4}{n\pi}$ pour $n$ impair et $b_n = 0$ sinon`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{1}{(2p + 1)^2}$`, Pa, r`Les carrés des coefficients non nuls sont proportionnels à $\frac{1}{(2p+1)^2}$ : c'est l'égalité de Parseval.`],
[r`$f(t) = |t|$ sur $[-\pi ; \pi]$, avec $a_n = -\dfrac{4}{\pi n^2}$ pour $n$ impair et $a_n = 0$ pour $n$ pair non nul`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{1}{(2p + 1)^2}$`, D, r`En $t = 0$, $f(0) = 0 = a_0 + \sum a_n$ donne la somme. L'égalité de Parseval donnerait des puissances quatrièmes.`],
[r`$f(t) = |t|$ sur $[-\pi ; \pi]$, avec $a_n = -\dfrac{4}{\pi n^2}$ pour $n$ impair et $a_n = 0$ pour $n$ pair non nul`, r`calculer $\displaystyle\sum_{p \ge 0} \dfrac{1}{(2p + 1)^4}$`, Pa, r`Les carrés des coefficients non nuls sont proportionnels à $\frac{1}{(2p+1)^4}$ : c'est l'égalité de Parseval.`],
[r`$f$ continue par morceaux, dont on ne sait rien de plus`, r`montrer que $\displaystyle\int_0^{2\pi} f(t)\sin(nt)\,dt \to 0$ quand $n \to +\infty$`, RL, r`C'est exactement l'énoncé de ce lemme. Il ne demande aucune dérivabilité.`],
[r`$f$ de classe $\mathcal{C}^2$, dont on ne sait rien de plus`, r`montrer que $n^2c_n(f) \to 0$ quand $|n| \to +\infty$`, RL, r`On a $c_n(f'') = -n^2c_n(f)$, et les coefficients de $f''$, continue, tendent vers $0$ d'après ce lemme.`],
[r`$f$ continue, dont tous les coefficients sont nuls sauf $a_3 = 2$`, r`montrer que $f(t) = 2\cos(3t)$ pour tout $t$`, U, r`$f$ et $t \mapsto 2\cos(3t)$ sont continues et ont les mêmes coefficients. Le théorème de Dirichlet demanderait une régularité que l'on n'a pas.`],
[r`$f$ continue telle que $c_n(f) = 0$ pour tout $n$ impair`, r`montrer que $f$ est $\pi$-périodique`, U, r`La fonction $t \mapsto f(t + \pi)$ a pour coefficients $(-1)^nc_n(f) = c_n(f)$. Elle est continue, donc égale à $f$.`]
]);
return qcm({
title: 'Choisir entre Dirichlet, Parseval et les autres outils', skill: 'Choisir le bon théorème',
statement: r`On dispose d'une fonction $2\pi$-périodique ${f}. On veut ${but}.

**Quel résultat permet de conclure directement ?**`,
options: [bon, ...[D, Pa, RL, U].filter((x) => x !== bon)],
explanations: ['', ...[[D, bon === U ? r`Ce théorème demande une fonction plus régulière qu'une fonction continue, par exemple dérivable par morceaux. L'énoncé donne-t-il cette hypothèse ?` : r`En un point, la série de Fourier donne une somme des coefficients eux-mêmes, sans carrés. Est-ce une telle somme que l'on cherche ici ?`], [Pa, r`Cette égalité donne la somme des carrés des modules des coefficients. Est-ce une telle somme que l'on cherche ici ?`], [RL, r`Ce lemme dit seulement que les coefficients de Fourier tendent vers $0$. Il ne donne ni la valeur d'une somme, ni une égalité de fonctions.`], [U, r`Ce résultat sert à montrer que deux fonctions continues sont égales. Est-ce ce que l'on demande ici ?`]].filter(([x]) => x !== bon).map(([, m]) => m)],
hint1: r`Regarde ce que l'on cherche : une valeur de somme sans carrés, une somme de carrés, une limite, ou une égalité de fonctions ?`, hint2: r`Pour une somme, compare l'exposant de $n$ demandé avec celui du coefficient, puis avec celui de son carré.`,
solution: r`La bonne réponse : **${bon}**.

${why}`
});
};
const fouRegularite = () => {
const k = rnd(2, 6), a = rnd(1, 5);
const [e, p, why] = pick([
['t', 1, r`$f$ a un saut en $\pi$ : $f(\pi^-) = \pi$ et $f(\pi^+) = f(-\pi^+) = -\pi$.`],
['t^3', 1, r`$f$ a un saut en $\pi$ : $f(\pi^-) = \pi^3$ et $f(\pi^+) = -\pi^3$.`],
['|t|', 2, r`$f$ est continue, car $f(-\pi) = f(\pi)$. Mais $f'$ a des sauts en $0$ et en $\pi$.`],
['t^2', 2, r`$f$ est continue, car $f(-\pi) = f(\pi)$. Mais $f'(t) = 2t$ a un saut en $\pi$.`],
['t^4', 2, r`$f$ est continue, car $f(-\pi) = f(\pi)$. Mais $f'(t) = 4t^3$ a un saut en $\pi$.`],
['|t|^3', 2, r`$f$ est continue. Près de $0$, $f$ est de classe $\mathcal{C}^2$, mais $f'(t) = 3t|t|$ a un saut en $\pi$.`],
[r`(\pi - |t|)^2`, 2, r`$f$ est continue. Mais $f'$ a un saut en $0$ : ses limites y sont $2\pi$ et $-2\pi$.`],
[r`t(\pi - |t|)`, 3, r`$f$ est continue, et $f'(t) = \pi - 2|t|$ aussi, même en $\pi$. Mais $f''$ a des sauts en $0$ et en $\pi$.`],
[r`t(\pi^2 - t^2)`, 3, r`$f$ est nulle en $\pm\pi$ et $f'(t) = \pi^2 - 3t^2$ est paire : $f$ et $f'$ sont continues. Mais $f''(t) = -6t$ a un saut en $\pi$.`],
[r`(\pi^2 - t^2)^2`, 4, r`$f'(t) = -4t(\pi^2 - t^2)$ est nulle en $\pm\pi$ et $f''$ est paire : $f$, $f'$ et $f''$ sont continues. Mais $f'''(t) = 24t$ a un saut en $\pi$.`],
[r`t(\pi^2 - t^2)^2`, 3, r`$f$ et $f'$ sont nulles en $\pm\pi$, donc continues. Mais $f''$, impaire, tend vers $8\pi^3$ en $\pi^-$ et vers $-8\pi^3$ de l'autre côté.`],
[r`|\sin(t)|`, 2, r`$f$ est continue. Mais $f'$ a un saut en $0$ : ses limites y sont $-1$ et $1$.`],
[r`\sin(t)\,|\sin(t)|`, 3, r`$f$ est continue et $f'(t) = 2\cos(t)\,|\sin(t)|$ aussi. Mais $f''$ a un saut en $0$ : ses limites y sont $-2$ et $2$.`]
]), aff = Math.random() < 0.5;
const n = ["f", "f'", "f''", "f'''"][p - 1];
return exo({
title: 'Régularité et décroissance des coefficients', skill: 'Relier la régularité et la décroissance des coefficients',
statement: r`$g$ est $2\pi$-périodique et $g(t) = ${aff ? '' : `${k}\\,`}${e}${aff ? ` + ${a}` : ''}$ pour $t \in \left]-\pi ; \pi\right]$.

**Quel est le plus grand entier $p$ tel que la suite $(n^p c_n(g))$ soit bornée ?**`,
answer: String(p), placeholder: 'Un entier',
hint1: r`Sur $\mathbb{R}$, $g$ est-elle continue ? Et ses dérivées successives ? Regarde les points $0$ et $\pi$.`, hint2: r`Chaque intégration par parties sans saut fait gagner un facteur $\dfrac{1}{n}$. Un saut de $g$ donne un terme en $\dfrac{1}{n}$, un saut de $g'$ un terme en $\dfrac{1}{n^2}$, etc.`,
solution: r`${aff ? r`La constante $${a}$ ne change que $c_0$.` : r`Le facteur $${k}$ ne change pas l'ordre de grandeur.`} On étudie donc $f(t) = ${e}$ sur $\left]-\pi ; \pi\right]$, prolongée par périodicité.

${why}

Le premier saut apparaît donc pour $${n}$. ${p > 1 ? r`On a $c_n(${n}) = (in)^{${p - 1}}c_n(f)$, par intégrations par parties sans terme de bord. ` : ''}Une fonction $\mathcal{C}^{\,1}$ par morceaux qui a des sauts a des coefficients de l'ordre de $\dfrac{1}{n}$, et pas mieux. Donc $c_n(f)$ est de l'ordre de $\dfrac{1}{n^{${p}}}$ : $p = ${p}$.`.replace(/n\^\{1\}/g, 'n').replace(/\(in\)\^\{1\}/g, '(in)\\,')
});
};
const fouJuger = () => juger({
titre: 'Fourier et modes de convergence : juger des affirmations', competence: 'Connaître les hypothèses de chaque théorème',
sujet: r`$f$ est une fonction $2\pi$-périodique, à valeurs réelles et continue par morceaux.`,
indice: r`Garde deux exemples en tête : une fonction créneau, qui a des sauts, et la fonction égale à $|t|$ sur $[-\pi ; \pi]$, qui n'en a pas.`,
vrai: [
propo(r`Si $f$ est continue et $\mathcal{C}^{\,1}$ par morceaux, sa série de Fourier converge normalement vers $f$.`, 1, r`Dans ce cas $\sum |c_n(f)|$ converge, et la somme, continue, a les mêmes coefficients que $f$.`),
propo(r`$a_n(f) \to 0$ et $b_n(f) \to 0$, sans autre hypothèse.`, 1, r`C'est le lemme de Riemann-Lebesgue.`),
propo(r`L'égalité de Parseval est vraie pour $f$, même si $f$ a des sauts.`, 1, r`La convergence en moyenne quadratique a lieu pour toute fonction continue par morceaux.`),
propo(r`Si $f$ est de classe $\mathcal{C}^2$, alors $n^2c_n(f) \to 0$.`, 1, r`$n^2c_n(f) = -c_n(f'')$, qui tend vers $0$ d'après le lemme de Riemann-Lebesgue.`),
propo(r`Si $f$ est continue et si tous ses coefficients de Fourier sont nuls, alors $f$ est nulle.`, 1, r`L'égalité de Parseval donne $\int |f|^2 = 0$, donc $f = 0$ par continuité.`),
propo(r`Changer la valeur de $f$ en un seul point de chaque période ne change pas sa série de Fourier.`, 1, r`Les coefficients sont des intégrales : une valeur isolée n'y compte pas.`)
],
faux: [
propo(r`Si $f$ est $\mathcal{C}^{\,1}$ par morceaux, sa série de Fourier converge vers $f(t)$ en tout point $t$.`, 0, r`En un saut, elle converge vers la demi-somme des limites à gauche et à droite.`),
propo(r`Si $f$ est $\mathcal{C}^{\,1}$ par morceaux, sa série de Fourier converge uniformément sur $\mathbb{R}$.`, 0, r`Une limite uniforme de fonctions continues est continue : c'est impossible si $f$ a un saut.`),
propo(r`Il existe une telle fonction $f$ avec $a_n = 0$ et $b_n = \frac{1}{\sqrt{n}}$ pour tout $n \ge 1$.`, 0, r`L'inégalité de Bessel imposerait la convergence de $\sum b_n^2 = \sum \frac{1}{n}$.`),
propo(r`Si $f$ est continue, sa série de Fourier converge en tout point.`, 0, r`Il existe des fonctions continues dont la série de Fourier diverge en un point. Il faut plus de régularité.`),
propo(r`Si $f$ est de classe $\mathcal{C}^{\,1}$, alors $c_n(f') = n\,c_n(f)$.`, 0, r`L'intégration par parties donne $c_n(f') = in\,c_n(f)$ : il manque le facteur $i$.`),
propo(r`Si $\sum \big(a_n^2 + b_n^2\big)$ converge, alors $\sum \big(|a_n| + |b_n|\big)$ converge.`, 0, r`Pour un créneau, $b_n$ est de l'ordre de $\frac{1}{n}$ : les carrés donnent une série convergente, les valeurs absolues non.`)
]
});
const fouOrdre = () => pick([
() => preuve('inégalité de Bessel', r`$f$ est continue par morceaux et $2\pi$-périodique, $e_n(t) = e^{int}$, $c_n = \langle f, e_n \rangle$ et $S_N = \sum_{|n| \le N} c_ne_n$. On veut montrer que $\sum |c_n|^2$ converge et que sa somme est au plus $\|f\|_2^2$.`, [
r`Les $e_n$ forment une famille orthonormée, donc $\langle S_N, e_n \rangle = c_n$ pour $|n| \le N$, et $\|S_N\|_2^2 = \sum_{|n| \le N} |c_n|^2$.`,
r`Par différence avec $\langle f, e_n \rangle = c_n$, on obtient $\langle f - S_N, e_n \rangle = 0$ pour tout $|n| \le N$.`,
r`Ainsi $f - S_N$ est orthogonale à tous ces $e_n$, donc à $S_N$, qui en est une combinaison linéaire.`,
r`Cette orthogonalité permet d'appliquer le théorème de Pythagore : $\|f\|_2^2 = \|S_N\|_2^2 + \|f - S_N\|_2^2 \ge \|S_N\|_2^2$.`,
r`Les sommes partielles de $\sum |c_n|^2$, à termes positifs, sont donc majorées par $\|f\|_2^2$ : la série converge, et sa somme vérifie la même inégalité.`
], r`c'est de la géométrie : une projection orthogonale est plus courte que le vecteur projeté.`),
() => preuve('lemme de Riemann-Lebesgue', r`$f$ est continue par morceaux sur $[a ; b]$. On veut montrer que $I_n = \int_a^b f(t)e^{int}\,dt$ tend vers $0$ quand $n \to +\infty$.`, [
r`Soit $\varepsilon > 0$. On choisit une fonction en escalier $\varphi$ telle que $|f - \varphi| \le \frac{\varepsilon}{2(b - a)}$ sur $[a ; b]$.`,
r`Pour cette fonction $\varphi$, l'intégrale $J_n = \int_a^b \varphi(t)e^{int}\,dt$ est une somme finie de termes $\lambda\int_c^d e^{int}\,dt$.`,
r`Chacun de ces termes a un module au plus égal à $\frac{2|\lambda|}{n}$, donc $J_n \to 0$ : il existe $N$ tel que $|J_n| \le \frac{\varepsilon}{2}$ pour $n \ge N$.`,
r`Pour de tels $n$, on compare : $|I_n| \le \int_a^b |f - \varphi| + |J_n|$.`,
r`Chacun de ces deux derniers termes est au plus $\frac{\varepsilon}{2}$, donc $|I_n| \le \varepsilon$ pour $n \ge N$.`
], r`on règle d'abord un cas simple, les fonctions en escalier, puis on approche : la densité fait le reste.`),
() => preuve('convergence normale de la série de Fourier', r`$f$ est $2\pi$-périodique, continue et $\mathcal{C}^{\,1}$ par morceaux. On veut montrer que sa série de Fourier converge normalement vers $f$.`, [
r`Comme $f$ est continue et $\mathcal{C}^{\,1}$ par morceaux, une intégration par parties donne $c_n(f') = in\,c_n(f)$.`,
r`On isole $c_n(f)$ pour $n \neq 0$ : $|c_n(f)| = \frac{1}{|n|}\,|c_n(f')|$.`,
r`On majore ce produit avec $xy \le \frac{1}{2}(x^2 + y^2)$ : $|c_n(f)| \le \frac{1}{2}\left(\frac{1}{n^2} + |c_n(f')|^2\right)$.`,
r`Les deux termes de ce majorant donnent des séries convergentes (Riemann, puis Bessel pour $f'$), donc $\sum |c_n(f)|$ converge.`,
r`Comme $|c_n(f)e^{int}| = |c_n(f)|$, la série de Fourier converge alors normalement sur $\mathbb{R}$, vers une fonction continue $g$.`,
r`Cette fonction $g$ a les mêmes coefficients de Fourier que $f$, et les deux sont continues : $g = f$.`
], r`l'inégalité de Bessel est appliquée à la dérivée $f'$, et non à $f$ : c'est ce qui donne la convergence de $\sum |c_n(f)|$.`, r`Le point de départ est le lien entre les coefficients de $f$ et ceux de $f'$.`)
])();
const fouEquation = () => {
const cr = Math.random() < 0.5, k = rnd(2, 12, [4, 9]) * pick([1, -1]), n = cr ? pick([1, 3, 5]) : rnd(1, 5), A = rnd(1, 4);
const D = n * (k - n * n), num = cr ? 4 * A : 2 * A * (n % 2 ? 1 : -1);
return exo({
title: 'Solution périodique d\'une équation différentielle', skill: 'Résoudre une équation différentielle terme à terme',
statement: r`Soit $f$ la fonction $2\pi$-périodique ${cr ? r`impaire égale à $${A}$ sur $\left]0 ; \pi\right[$` : r`telle que $f(t) = ${lin([A], ['t'])}$ sur $\left]-\pi ; \pi\right[$`}. On cherche la fonction $y$, $2\pi$-périodique et de classe $\mathcal{C}^{\,1}$, telle que
$$y'' ${k < 0 ? '-' : '+'} ${Math.abs(k)}y = f$$
en tout point où $f$ est continue. On l'écrit sous la forme $y(t) = \displaystyle\sum_{n \ge 1} \beta_n\sin(nt)$.

${cr ? r`Le coefficient $\beta_{${n}}$ s'écrit $\dfrac{q}{\pi}$ avec $q$ rationnel. **Donner $q$.**` : r`**Calculer $\beta_{${n}}$.**`}

${REEL}`,
answer: qa(num, D), placeholder: 'Ex. : -4/21',
hint1: r`Calcule d'abord $b_n(f)$. Que devient $\beta_n\sin(nt)$ quand on lui applique le membre de gauche ?`, hint2: r`$(\sin(nt))'' = -n^2\sin(nt)$ : l'équation devient $(${k} - n^2)\,\beta_n = b_n(f)$ pour chaque $n$.`,
solution: r`**Coefficients de $f$.** $f$ est impaire, donc $a_n = 0$. ${cr ? r`$b_n = \dfrac{2}{\pi}\displaystyle\int_0^\pi ${A}\sin(nt)\,dt = \dfrac{${2 * A}(1 - (-1)^n)}{n\pi}$. Pour $n = ${n}$ : $b_{${n}} = ${n === 1 ? r`\dfrac{${4 * A}}{\pi}` : r`\dfrac{${4 * A}}{${n}\pi}`}$.` : r`Une intégration par parties donne $b_n = \dfrac{${2 * A}(-1)^{n+1}}{n}$. Pour $n = ${n}$ : $b_{${n}} = ${ff(num, n)}$.`}

**Équation.** $y$ et $y'$ sont continues : deux intégrations par parties montrent que le coefficient de $\sin(nt)$ dans $y''$ est $-n^2\beta_n$. On identifie : $(${k} - n^2)\,\beta_n = b_n$. Aucun facteur $${k} - n^2$ n'est nul : il y a une seule solution périodique.

Pour $n = ${n}$, $${k} - ${n * n} = ${k - n * n}$. Donc $${cr ? 'q' : `\\beta_{${n}}`} = ${n === 1 && !cr ? num : ff(num, n)} \times ${pf(1, k - n * n)} = ${ff(num, D)}$.

**Justification.** $\beta_n$ est de l'ordre de $\dfrac{1}{n^3}$ : la série et sa série dérivée convergent normalement, donc $y$ est bien de classe $\mathcal{C}^{\,1}$. On ne peut pas en dire autant de $y''$, qui a les mêmes sauts que $f$.`
});
};
const fouImpulsion = () => {
const k = rnd(3, 12), p = rnd(1, k - 1); if (pgcd(p, k) > 1 || 2 * p === k) return fouImpulsion();
const a = p === 1 ? r`\frac{\pi}{${k}}` : r`\frac{${p}\pi}{${k}}`, s = r`\sin^2\left(${p === 1 ? r`\frac{n\pi}{${k}}` : r`\frac{${p}n\pi}{${k}}`}\right)`;
return exo({
title: 'Égalité de Parseval pour une impulsion', skill: 'Calculer une somme par l\'égalité de Parseval',
statement: r`$f$ est $2\pi$-périodique. Sur $\left]-\pi ; \pi\right]$, elle vaut $1$ si $|t| \le ${a}$, et $0$ sinon.

1. Calculer ses coefficients de Fourier.
2. En déduire $S = \displaystyle\sum_{n \ge 1} \dfrac{${s}}{n^2}$.

La somme s'écrit $S = q\,\pi^2$ avec $q$ rationnel. **Donner $q$.**`,
answer: qa(p * (k - p), 2 * k * k), placeholder: 'Ex. : 3/32',
hint1: r`$f$ est paire : calcule $a_0$, puis $a_n$. Où vois-tu apparaître $\sin^2$ ?`, hint2: r`$\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi} f(t)^2\,dt = a_0^2 + \dfrac{1}{2}\sum_{n \ge 1} a_n^2$, et ici $f^2 = f$.`,
solution: r`**1.** $f$ est paire, donc $b_n = 0$. On intègre entre $-${a}$ et $${a}$ :
$$a_0 = \dfrac{1}{2\pi} \times 2 \times ${a} = ${ff(p, k)}, \qquad a_n = \dfrac{1}{\pi}\int_{-${a}}^{${a}} \cos(nt)\,dt = \dfrac{2}{n\pi}\sin\left(${p === 1 ? r`\frac{n\pi}{${k}}` : r`\frac{${p}n\pi}{${k}}`}\right).$$

**2.** Comme $f^2 = f$, la moyenne de $f^2$ est aussi $${ff(p, k)}$. L'égalité de Parseval donne
$$${ff(p, k)} = ${ff(p * p, k * k)} + \dfrac{1}{2}\sum_{n \ge 1} \dfrac{4\,${s}}{n^2\pi^2} = ${ff(p * p, k * k)} + \dfrac{2S}{\pi^2}.$$

Donc $S = \dfrac{\pi^2}{2}\left(${ff(p, k)} - ${ff(p * p, k * k)}\right) = ${ff(p * (k - p), 2 * k * k)}\,\pi^2$, et $q = ${ff(p * (k - p), 2 * k * k)}$.`
});
};
const fouMinimum = () => {
const a = rnd(1, 4), N = rnd(1, 3), H = [[1, 1], [5, 4], [49, 36]][N - 1], noms = [r`\alpha`, r`\beta`, r`\gamma`].slice(0, N), g = lin([a], ['t']);
return exo({
title: 'Minimiser une moyenne quadratique', skill: 'Reconnaître une projection dans un problème de minimum',
statement: r`Pour ${N > 1 ? 'des réels' : 'un réel'} ${noms.map((x) => `$${x}$`).join(', ')}, on pose
$$M = \dfrac{1}{2\pi}\int_{-\pi}^{\pi} \left(${g} - ${noms.map((x, i) => r`${x}${onde('sin', i + 1)}`).join(' - ')}\right)^2 dt.$$

Le minimum de $M$ s'écrit $u\,\pi^2 - v$ avec $u$ et $v$ rationnels. **Donner le couple $(u ; v)$.**`,
answer: rep([qa(a * a, 3), qa(2 * a * a * H[0], H[1])]), placeholder: '(1/3 ; 5/2)',
hint1: r`$M$ est le carré d'une distance entre $t \mapsto ${g}$ et une combinaison de sinus. Quelle combinaison est la plus proche ?`, hint2: r`Le minimum est atteint pour les coefficients de Fourier $b_n$. Il vaut $\|f\|_2^2 - \dfrac{1}{2}\sum b_n^2$, où la somme porte sur les fréquences utilisées.`,
solution: r`Soit $f$ la fonction $2\pi$-périodique égale à $${g}$ sur $]-\pi ; \pi[$. Elle est impaire. Les fonctions $\sin(nt)$ sont orthogonales : le minimum est atteint pour la projection orthogonale de $f$, donc pour $b_n(f) = \dfrac{${2 * a}(-1)^{n+1}}{n}$.

D'après le théorème de Pythagore, ce minimum vaut $\|f\|_2^2 - \dfrac{1}{2}\left(${noms.map((x, i) => `b_${i + 1}^2`).join(' + ')}\right)$.

• $\|f\|_2^2 = \dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi} ${a === 1 ? '' : a * a}t^2\,dt = ${a === 1 ? r`\dfrac{\pi^2}{3}` : r`${ff(a * a, 3)}\,\pi^2`}$.

• $\dfrac{1}{2}\left(${noms.map((x, i) => ff(4 * a * a, (i + 1) ** 2)).join(' + ')}\right) = ${ff(2 * a * a * H[0], H[1])}$.

Le minimum est donc $${ff(a * a, 3)}\,\pi^2 - ${ff(2 * a * a * H[0], H[1])}$, et $(u ; v) = \left(${ff(a * a, 3)} ; ${ff(2 * a * a * H[0], H[1])}\right)$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-FOU'(tier) {
return tire(tier, {
1: [fouComplexes, fouMoyenne, fouParite],
2: [fouSomme, fouCreneau, fouDistance],
3: [fouChoisir, fouRegularite, fouJuger, fouOrdre],
4: [fouEquation, fouImpulsion, fouMinimum, fouOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-FOU"] = "5b0c22";
