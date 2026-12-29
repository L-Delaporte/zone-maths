// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_BAN(tier) {
const more = this._L23_more('L3BAN', tier);
if (more) return more;
const C = 'L3-BAN';
if (tier === 1) {
const fam = this.randInt(0, 2);
const a = this.randInt(2, 9);
if (fam === 0) {
const b = this.randNonZero(-6, 6);
return this.makeMcq(C, 1, 'Constante de Lipschitz d\'une fonction affine',
'Déterminer la meilleure constante de Lipschitz',
`Quelle est la plus petite constante $k$ telle que $f : x \\mapsto \\frac{x}{${a}} ${this.formatSign(b)}$ soit $k$-lipschitzienne sur $\\mathbb{R}$ ?`,
`$k = ${this.frac(1, a)}$`,
[`$k = ${a}$`, `$k = ${this.frac(1, a * a)}$`, `$k = ${Math.abs(b)}$`, '$k = 1$'],
'Pour une fonction affine $x \\mapsto mx + p$, on a $|f(x) - f(y)| = |m|\\,|x - y|$.',
'Pour une fonction dérivable, la meilleure constante est $\\sup |f\'|$.',
`$|f(x) - f(y)| = \\frac{1}{${a}}|x - y|$, donc la meilleure constante est $k = ${this.frac(1, a)} < 1$ : $f$ est contractante.`);
}
if (fam === 1) {
let c;
do { c = this.randInt(1, 12); } while (c === a);
const k = this.frac(c, a);
const coef = k === '1' ? '' : k;
return this.makeMcq(C, 1, 'Constante de Lipschitz d\'une fonction trigonométrique',
'Utiliser l\'inégalité des accroissements finis',
`Quelle est la plus petite constante $k$ telle que $f : x \\mapsto ${coef}\\sin(x)$ soit $k$-lipschitzienne sur $\\mathbb{R}$ ?`,
`$k = ${k}$`,
[`$k = ${this.frac(a, c)}$`, `$k = ${this.frac(c * c, a * a)}$`, '$k = 1$', `$k = ${this.frac(2 * c, a)}$`],
'Inégalité des accroissements finis : $|f(x) - f(y)| \\le \\sup|f\'|\\,|x - y|$.',
'Dérive $f$, puis majore $|\\cos|$ par $1$ (en remarquant que cette borne est atteinte).',
`$\\sup_{\\mathbb{R}} |f'| = ${k}$ (atteint en $x = 0$) : par les accroissements finis $f$ est $${k}$-lipschitzienne, et aucune constante plus petite ne convient car $\\frac{f(h) - f(0)}{h} \\to ${k}$ quand $h \\to 0$.`);
}
const m = this.randInt(1, 6);
return this.makeMcq(C, 1, 'Constante de Lipschitz sur un segment',
'Majorer la dérivée sur un segment',
`Quelle est la plus petite constante $k$ telle que $f : x \\mapsto \\frac{x^2}{${a}}$ soit $k$-lipschitzienne sur $[0 ; ${m}]$ ?`,
`$k = ${this.frac(2 * m, a)}$`,
[[this.frac(m, a), 'Le facteur $2$ de la dérivée de $x^2$ a été oublié.'], [this.frac(m * m, a), `C'est la valeur de $f$ en $${m}$ : la constante dépend des valeurs de la dérivée, pas de celles de $f$.`], [this.frac(2, a), `C'est la valeur de la dérivée en $x = 1$ : est-elle maximale en ce point sur $[0 ; ${m}]$ ?`], [String(2 * m), `La dérivée de $x^2$ est bien utilisée, mais le coefficient $\\frac{1}{${a}}$ a disparu.`], [this.frac(m * m, 2 * a), 'La dérivée de $x^2$ est à revoir : ce choix utilise $\\frac{x^2}{2}$.'], [this.frac(2 * m, a * a), `Le coefficient $\\frac{1}{${a}}$ a été compté deux fois : il reste simplement en facteur quand on dérive.`], [this.frac(4 * m, a), 'L\'inégalité est vraie avec cette constante, mais le facteur $2$ de la dérivée est compté deux fois : une constante plus petite convient.']].map(([v, msg]) => [`$k = ${v}$`, msg]),
`La meilleure constante est $\\sup_{[0 ; ${m}]} |f'|$.`,
`$f'(x) = \\frac{2x}{${a}}$ est croissante sur $[0 ; ${m}]$.`,
`$\\sup_{[0 ; ${m}]} |f'| = f'(${m}) = ${this.frac(2 * m, a)}$, d'où $k = ${this.frac(2 * m, a)}$ ; $f$ ${2 * m < a ? 'est' : 'n\'est pas'} contractante sur ce segment.`);
}
if (tier === 2) {
const a = this.randInt(2, 9);
const b = this.randNonZero(-9, 9);
const fam = this.randInt(0, 2);
let f;
let num;
let den;
let wrong;
if (fam === 0) { f = `\\frac{x}{${a}} ${this.formatSign(b)}`; num = a * b; den = a - 1; wrong = [[this.frac(a * b, a + 1), 'Une erreur de signe en regroupant les termes en $x$ : passer $\\frac{x}{' + a + '}$ dans l\'autre membre donne une soustraction.'], [String(b), 'C\'est $f(0)$, pas un point fixe : que vaut $f$ en ce nombre ?'], [this.frac(b, a - 1), `En multipliant l'équation par $${a}$, tous les termes sont concernés, y compris $${b}$.`], [String(a * b), 'Après réduction, il reste un coefficient devant $x$ : la dernière division a été oubliée.']]; }
else if (fam === 1) { f = `-\\frac{x}{${a}} ${this.formatSign(b)}`; num = a * b; den = a + 1; wrong = [[this.frac(a * b, a - 1), 'Une erreur de signe en regroupant les termes en $x$ : passer $-\\frac{x}{' + a + '}$ dans l\'autre membre donne une addition.'], [String(b), 'C\'est $f(0)$, pas un point fixe : que vaut $f$ en ce nombre ?'], [this.frac(-a * b, a + 1), 'La valeur est bonne au signe près : reprendre l\'équation $f(x) = x$ en suivant le signe du terme constant.'], [this.frac(b, a + 1), `En multipliant l'équation par $${a}$, tous les termes sont concernés, y compris $${b}$.`]]; }
else { f = `\\frac{x ${this.formatSign(b)}}{${a}}`; num = b; den = a - 1; wrong = [[this.frac(b, a), 'C\'est $f(0)$, pas un point fixe : que vaut $f$ en ce nombre ?'], [this.frac(b, a + 1), `Une erreur de signe en regroupant les termes en $x$ : partir de $${a}x = x ${this.formatSign(b)}$.`], [String(b), 'Après réduction, il reste un coefficient devant $x$ : la dernière division a été oubliée.'], [this.frac(-b, a - 1), 'La valeur est bonne au signe près : reprendre l\'équation $f(x) = x$ en suivant le signe du terme constant.']]; }
const ans = this.frac(num, den);
return this.makeMcq(C, 2, 'Point fixe d\'une contraction affine',
'Appliquer le théorème de Picard et calculer le point fixe',
`L'application $f : x \\mapsto ${f}$ est contractante sur $\\mathbb{R}$ complet. Quelle est la limite de toute suite définie par $x_{n+1} = f(x_n)$ ?`,
`$x^* = ${ans}$`,
[...wrong, [this.frac(num + den, den), 'Contrôle : remplacer $x$ par cette valeur dans $f(x)$. Retrouve-t-on la même valeur ?'], [this.frac(num, den + 1), 'Contrôle : remplacer $x$ par cette valeur dans $f(x)$. Retrouve-t-on la même valeur ?'], [this.frac(-num, den), 'La valeur est bonne au signe près : reprendre l\'équation $f(x) = x$ en suivant le signe du terme constant.']].map(([w, msg]) => [`$x^* = ${w}$`, msg]),
'D\'après le théorème de Picard, la suite converge vers l\'unique point fixe de $f$.',
'Résous l\'équation $f(x) = x$.',
`$f$ est $${this.frac(1, a)}$-lipschitzienne avec $${this.frac(1, a)} < 1$, et $\\mathbb{R}$ est complet : la suite converge vers l'unique point fixe. L'équation $f(x) = x$ donne $x = ${ans}$.`);
}
if (tier === 3) {
const q = this.randChoice([2, 3, 4, 5, 10]);
const d = this.randInt(1, 5);
const p = this.randInt(2, 6);
let n = 0;
const lhs = BigInt(d) * BigInt(q) * 10n ** BigInt(p);
while (BigInt(q - 1) * BigInt(q) ** BigInt(n) < lhs) n++;
return this.makeMcq(C, 3, 'Estimation a priori de l\'erreur dans le théorème de Picard',
'Utiliser $|x_n - x^*| \\le \\frac{k^n}{1 - k}|x_1 - x_0|$',
`Soit $f$ une application $k$-contractante d'un espace métrique complet, avec $k = ${this.frac(1, q)}$, et $(x_n)$ définie par $x_{n+1} = f(x_n)$ avec $d(x_1, x_0) = ${d}$. D'après l'estimation $d(x_n, x^*) \\le \\frac{k^n}{1 - k} d(x_1, x_0)$, quel est le plus petit entier $n$ garantissant $d(x_n, x^*) \\le 10^{-${p}}$ ?`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`, `$${Math.max(1, n - 2)}$`, `$${p}$`],
'Remplace $k$ et $d(x_1, x_0)$ par leurs valeurs dans le majorant $\\frac{k^n}{1 - k} d(x_1, x_0)$, puis cherche le plus petit $n$ pour lequel ce majorant est inférieur ou égal à la précision demandée.',
`Il faut $${this.frac(q * d, q - 1)} \\times \\left(${this.frac(1, q)}\\right)^n \\le 10^{-${p}}$, soit $${q}^n \\ge ${this.frac(q * d, q - 1)} \\times 10^{${p}}$.`,
`Ici $\\frac{1}{1 - k} = ${this.frac(q, q - 1)}$, donc $\\frac{k^n}{1 - k} d(x_1, x_0) = ${this.frac(q * d, q - 1)} \\times \\left(${this.frac(1, q)}\\right)^n$. La condition $${this.frac(q * d, q - 1)} \\times \\left(${this.frac(1, q)}\\right)^n \\le 10^{-${p}}$ s'écrit $${q}^n \\ge ${this.frac(q * d, q - 1)} \\times 10^{${p}}$. On a $${q}^{${n - 1}} = ${(BigInt(q) ** BigInt(n - 1)).toString()}$, insuffisant, et $${q}^{${n}} = ${(BigInt(q) ** BigInt(n)).toString()}$, qui convient : $n = ${n}$.`);
}
const a = this.randNonZero(-3, 3);
const b = this.randNonZero(-4, 4);
const k = this.randInt(2, 3);
const term = (j, aa, withFact = true) => [this.frac(b * aa ** j, withFact ? this._L3fact(j) : 1), j === 0 ? '' : j === 1 ? 't' : `t^${j}`];
const it = (kk, aa, wf) => this.poly([...Array(kk + 1).keys()].map((j) => term(j, aa, wf)));
const ans = it(k, a, true);
return this.makeMcq(C, 4, 'Itérées de Picard pour une équation différentielle linéaire',
'Calculer les itérées $y_{k+1}(t) = y_0 + \\int_0^t F(s, y_k(s))\\,ds$',
`On considère le problème de Cauchy $y' = ${this.coefStr(a, 'y')}$, $y(0) = ${b}$. Les itérées de Picard sont $y_0(t) = ${b}$ et $y_{k+1}(t) = ${b} + \\int_0^t ${a === 1 ? '' : a === -1 ? '-' : a + '\\,'}y_k(s)\\,ds$. Que vaut $y_{${k}}(t)$ ?`,
`$y_{${k}}(t) = ${ans}$`,
[[`$y_{${k}}(t) = ${it(k, a, false)}$`, 'Les puissances de $t$ sont justes, mais intégrer $s^j$ donne $\\frac{t^{j+1}}{j+1}$ : ces dénominateurs ont été oubliés.'], [`$y_{${k}}(t) = ${it(k - 1, a, true)}$`, `C'est $y_{${k - 1}}(t)$ : il reste une intégration à effectuer.`], [`$y_{${k}}(t) = ${it(k + 1, a, true)}$`, `C'est $y_{${k + 1}}(t)$ : une itération de trop. Le degré en $t$ augmente de $1$ à chaque étape, à partir de $y_0$ constante.`], [`$y_{${k}}(t) = ${it(k, -a, true)}$`, `Cette itérée correspond à l'équation $y' = ${this.coefStr(-a, 'y')}$ : contrôler le signe devant l'intégrale.`]],
'Intègre terme à terme : $\\int_0^t s^j\\,ds = \\frac{t^{j+1}}{j+1}$.',
`Les itérées sont les sommes partielles du développement de la solution $${b === 1 ? '' : b === -1 ? '-' : b}e^{${this.coefStr(a, 't')}}$.`,
`$y_1(t) = ${it(1, a, true)}$${k >= 2 ? `, $y_2(t) = ${it(2, a, true)}$` : ''}${k >= 3 ? `, $y_3(t) = ${it(3, a, true)}$` : ''}. En général $y_k(t) = ${b === 1 ? '' : b === -1 ? '-' : b}\\sum_{j=0}^{k} \\frac{(${this.coefStr(a, 't')})^j}{j!}$, qui converge vers la solution $y(t) = ${b === 1 ? '' : b === -1 ? '-' : b}e^{${this.coefStr(a, 't')}}$.`);
},
_L3BAN_fams(tier) {
return { 2: [this._L3BAN_iter, this._L3BAN_fix2], 3: [this._L3BAN_nIter, this._L3BAN_post], 4: [this._L3BAN_opK, this._L3BAN_maxSol, this._L3BAN_picardVal, this._L3BAN_picardVal] }[tier];
},
_L3BAN_picardVal() {
const a = this.randNonZero(-3, 3), c = this.randInt(-3, 3), b = this.randInt(-3, 3), k = this.randInt(2, 3);
if (b === 0 && c === 0) return this._L3BAN_picardVal();
const R = (n, d) => { const g = this.gcd(Math.abs(n), Math.abs(d)) || 1; return [n / g, d / g]; };
const add = (x, y) => R(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const iter = (kk, aa, cc) => {
let y = [[b, 1]];
for (let s = 0; s < kk; s++) {
const nx = [[b, 1]];
y.forEach((co, j) => nx.push(R(aa * co[0] + (j === 0 ? cc * co[1] : 0), co[1] * (j + 1))));
y = nx;
}
return y;
};
const at1 = (y) => y.reduce((s, co) => add(s, co), [0, 1]);
const tex = (y) => this.poly(y.map((co, j) => [this.frac(co[0], co[1]), j === 0 ? '' : j === 1 ? 't' : `t^${j}`]));
const V = at1(iter(k, a, c));
const ans = this.frac(V[0], V[1]);
const alt = [at1(iter(k - 1, a, c)), at1(iter(k + 1, a, c)), at1(iter(k, a, 0)), at1(iter(k, -a, c))].map((v) => this.frac(v[0], v[1]));
const F = this.poly([[a, 'y'], [c, '']]);
const Fs = this.poly([[a, 'y_k(s)'], [c, '']]);
const steps = [1, 2, 3].filter((j) => j <= k).map((j) => `$y_${j}(t) = ${tex(iter(j, a, c))}$`).join(', ');
return this._L23_mcq('L3-BAN', 4, 'Valeur d\'une itérée de Picard',
'Calculer les itérées $y_{k+1}(t) = y_0 + \\int_0^t F(s, y_k(s))\\,ds$',
`On considère le problème de Cauchy $y' = ${F}$, $y(0) = ${b}$. Les itérées de Picard sont $y_0(t) = ${b}$ et $y_{k+1}(t) = ${b} + \\int_0^t \\left(${Fs}\\right) ds$. Calculer $y_${k}(1)$.`,
`$y_${k}(1) = ${ans}$`,
[...new Set(alt)].filter((x) => x !== ans).map((x) => `$y_${k}(1) = ${x}$`),
'Calcule les itérées l\'une après l\'autre en intégrant terme à terme : $\\int_0^t s^j\\,ds = \\frac{t^{j+1}}{j+1}$.',
`$y_1(t) = ${tex(iter(1, a, c))}$ ; recommence avec $y_1$ pour obtenir $y_2$${k === 3 ? ', puis $y_3$' : ''}, et remplace enfin $t$ par $1$.`,
`${steps}. En $t = 1$ : $y_${k}(1) = ${ans}$.`,
this._L23_fin(V[0], V[1]), 'Saisir un entier ou une fraction irréductible.'
);
},
_L3BAN_iter() {
let p, q;
do { q = this.randInt(2, 5); p = this.randNonZero(-(q - 1), q - 1); } while (this.gcd(p, q) !== 1);
const b = this.randInt(-4, 4), x0 = this.randInt(-3, 3);
const x1n = p * x0 + b * q, x1d = q;
const x2n = p * x1n + b * q * q, x2d = q * q;
return this.makeMcq('L3-BAN', 2, 'Itérées d\'une contraction',
'Calculer les premiers termes de la suite des itérées de Picard',
`Soit $g(x) = ${this.poly([[this.frac(p, q), 'x'], [b, '']])}$, contractante sur $\\mathbb{R}$, et la suite $x_{n+1} = g(x_n)$ avec $x_0 = ${x0}$. Calculer $x_2$.`,
`$x_2 = ${this.frac(x2n, x2d)}$`,
[this.frac(x1n, x1d), this.frac(p * p * x0, q * q), this.frac(x2n + b * q * q, x2d), this.frac(b * q, q - p)].filter((x) => x !== this.frac(x2n, x2d)).map((x) => `$x_2 = ${x}$`),
'Calcule d\'abord $x_1 = g(x_0)$.',
`$g$ est $${this.frac(Math.abs(p), q)}$-lipschitzienne : la suite converge vers l'unique point fixe, mais on demande seulement $x_2 = g(g(x_0))$.`,
`$x_1 = g(${x0}) = ${this.frac(x1n, x1d)}$, puis $x_2 = g(x_1) = ${this.frac(x2n, x2d)}$.`
);
},
_L3BAN_nIter() {
const k = this.randChoice([2, 4, 10]), d0 = this.randChoice([1, 2, 5]), m = this.randInt(2, 4);
const bound = (n) => d0 / (k ** n) / (1 - 1 / k);
let n = 0; while (bound(n) > 10 ** -m + 1e-15) n++;
return this.makeMcq('L3-BAN', 3, 'Nombre d\'itérations pour une précision donnée',
'Utiliser l\'estimation a priori $|x_n - \\ell| \\leq \\frac{k^n}{1 - k}|x_1 - x_0|$',
`Une application $${this.frac(1, k)}$-contractante d'un espace complet vérifie $|x_1 - x_0| = ${d0}$. Quel est le plus petit $n$ pour lequel l'estimation a priori garantit $|x_n - \\ell| \\leq 10^{-${m}}$ ?`,
`$n = ${n}$`,
[[n - 1, 'Pour ce rang, le majorant dépasse encore la précision demandée : ne pas oublier le facteur $\\frac{1}{1 - k}$, où $k$ est le rapport de contraction.'], [n + 1, 'La précision est garantie pour ce rang, mais elle l\'est déjà pour un rang plus petit.'], [m, 'C\'est l\'exposant de la précision demandée : le majorant dépend aussi du rapport de contraction et de $|x_1 - x_0|$.'], [n + 2, 'La précision est garantie pour ce rang, mais elle l\'est déjà pour un rang plus petit.']].filter(([x]) => x >= 0 && x !== n).map(([x, t]) => [`$n = ${x}$`, t]),
`Écris $\\frac{k^n}{1 - k} \\times ${d0} \\leq 10^{-${m}}$ avec $k = ${this.frac(1, k)}$.`,
`$1 - k = ${this.frac(k - 1, k)}$ : il s'agit de trouver le plus petit $n$ tel que $${k}^n \\geq ${this.frac(d0 * k * 10 ** m, k - 1)}$.`,
`L'inégalité équivaut à $${k}^n \\geq ${this.frac(d0 * k * 10 ** m, k - 1)}$. On a $${k}^{${n - 1}} = ${k ** (n - 1)}$ (insuffisant) et $${k}^{${n}} = ${k ** n}$ (suffisant), donc $n = ${n}$.`
);
},
_L3BAN_maxSol() {
const a = this.randNonZero(-6, 6), c = this.randInt(1, 5);
const T = this.frac(1, a * c), Tm = this.frac(-1, a * c);
const left = (x) => `]-\\infty ; ${x}[`, right = (x) => `]${x} ; +\\infty[`;
const good = a > 0 ? left(T) : right(T);
const cs = c === 1 ? '' : c;
const inv = this.poly([[this.frac(1, a), ''], [-c, 't']]);
const den = this.poly([[1, ''], [-a * c, 't']]);
return this.makeMcq('L3-BAN', 4, 'Solution maximale d\'un problème de Cauchy',
'Déterminer l\'intervalle de définition d\'une solution maximale',
`On considère le problème de Cauchy $y' = ${cs}y^2$, $y(0) = ${a}$. La fonction $(t, y) \\mapsto ${cs}y^2$ étant de classe $\\mathcal{C}^1$ sur $\\mathbb{R}^2$, ce problème admet une unique solution maximale. Sur quel intervalle est-elle définie ?`,
`$${good}$`,
[[a > 0 ? right(T) : left(T), 'Cet intervalle ne contient pas $0$, où la condition initiale est donnée.'], ['\\mathbb{R}', 'Le théorème de Cauchy-Lipschitz ne garantit qu\'une solution locale : ici, $\\frac{1}{y(t)}$ s\'annule en un point, et $y$ y explose.'], [a > 0 ? left(Tm) : right(Tm), 'Erreur de signe sur la borne : cet intervalle ne contient pas $0$, où la condition initiale est donnée.'], [a > 0 ? `]${Tm} ; ${T}[` : `]${T} ; ${Tm}[`, 'Rien n\'impose un intervalle symétrique : $\\frac{1}{y(t)}$ est ici une fonction affine de $t$, qui ne s\'annule qu\'une fois.']].map(([x, m]) => [`$${x}$`, m]),
'La fonction nulle est solution, donc par unicité $y$ ne s\'annule pas. Divise par $y^2$ et intègre, en remarquant que $\\left(-\\frac{1}{y}\\right)\' = \\frac{y\'}{y^2}$.',
`Tu dois obtenir $\\frac{1}{y(t)} = ${inv}$ : cherche en quel point cette expression s'annule.`,
`On obtient $\\frac{1}{y(t)} = ${inv}$, soit $y(t) = ${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${den}}$. Le dénominateur s'annule en $t = ${T}$ et $|y(t)| \\to +\\infty$ en ce point, donc la solution ne se prolonge pas au-delà. Comme l'intervalle contient $0$, la solution maximale est définie sur $${good}$.`
);
},
_L3BAN_opK() {
const lam = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 2]]);
const kind = this.randChoice(['one', 'xy', 'x']);
const K = { one: '1', xy: 'xt', x: 't' }[kind];
const supInt = { one: [1, 1], xy: [1, 2], x: [1, 2] }[kind];
const kn = lam[0] * supInt[0], kd = lam[1] * supInt[1];
const ans = this.frac(kn, kd);
return this.makeMcq('L3-BAN', 4, 'Constante de contraction d\'un opérateur intégral',
'Majorer $\\|Tf - Tg\\|_\\infty$ sur $(\\mathcal{C}([0 ; 1]), \\|\\cdot\\|_\\infty)$',
`Sur $\\mathcal{C}([0 ; 1])$ muni de $\\|\\cdot\\|_\\infty$, soit $T(f)(x) = ${this.frac(lam[0], lam[1])}\\int_0^1 ${K === '1' ? '' : K + ' \\,'} f(t) \\, dt + \\sin x$. Quelle est la meilleure constante $k$ telle que $\\|T(f) - T(g)\\|_\\infty \\leq k\\|f - g\\|_\\infty$ ?`,
`$k = ${ans}$`,
[this.frac(lam[0], lam[1]), this.frac(lam[0], 2 * lam[1]), this.frac(lam[0], 3 * lam[1]), '1'].filter((x) => x !== ans).map((x) => `$k = ${x}$`),
`$T(f)(x) - T(g)(x) = ${this.frac(lam[0], lam[1])}\\int_0^1 ${K === '1' ? '' : K + ' \\,'}(f - g)(t) \\, dt$.`,
`Majore $|f - g|$ par $\\|f - g\\|_\\infty$, puis prends le sup en $x \\in [0 ; 1]$ de $\\int_0^1 ${K === '1' ? '1' : `|${K}|`} \\, dt$.`,
`$\\sup_{x \\in [0 ; 1]} \\int_0^1 ${K === '1' ? '1' : `|${K}|`} \\, dt = ${this.frac(supInt[0], supInt[1])}$, et la borne est atteinte pour $f - g$ constante : $k = ${this.frac(lam[0], lam[1])} \\times ${this.frac(supInt[0], supInt[1])} = ${ans}$. ${kn < kd ? 'Comme $k < 1$, $T$ est contractante et admet un unique point fixe (Picard).' : 'Ici $k \\geq 1$ : le théorème de Picard ne s\'applique pas directement.'}`
);
},
_L3BAN_fix2() {
let k, M, X, c;
for (;;) {
k = this.randInt(4, 6);
M = [0, 1].map(() => [0, 1].map(() => this.randInt(-2, 2)));
if (M.some((r) => Math.abs(r[0]) + Math.abs(r[1]) >= k || (r[0] === 0 && r[1] === 0))) continue;
X = [this.randInt(-4, 4), this.randInt(-4, 4)];
c = [0, 1].map((i) => k * X[i] - M[i][0] * X[0] - M[i][1] * X[1]);
if (c.every((v) => v !== 0) && (X[0] !== 0 || X[1] !== 0)) break;
}
const L = (i) => this.poly([[M[i][0], 'x'], [M[i][1], 'y'], [c[i], '']]);
const K = Math.max(...M.map((r) => Math.abs(r[0]) + Math.abs(r[1])));
const sys = (i) => `${this.poly([[i === 0 ? k - M[0][0] : -M[1][0], 'x'], [i === 0 ? -M[0][1] : k - M[1][1], 'y']])} = ${c[i]}`;
return this.makeExact('L3-BAN', 2, 'Point fixe d\'une contraction affine du plan',
'Appliquer le théorème du point fixe de Picard dans $(\\mathbb{R}^2, \\|\\cdot\\|_\\infty)$',
`Dans $\\mathbb{R}^2$ muni de $\\|\\cdot\\|_\\infty$, on pose $F(x, y) = \\left(\\frac{${L(0)}}{${k}} ; \\frac{${L(1)}}{${k}}\\right)$. Justifier que $F$ est contractante, puis donner son unique point fixe $(x ; y)$.`,
`(${X[0]};${X[1]})`,
`$F$ est affine, de partie linéaire $A = \\frac{1}{${k}}\\begin{pmatrix} ${M[0][0]} & ${M[0][1]} \\\\ ${M[1][0]} & ${M[1][1]} \\end{pmatrix}$ ; pour $\\|\\cdot\\|_\\infty$, sa constante de Lipschitz est la plus grande somme des valeurs absolues d'une ligne de $A$.`,
`Cette constante vaut $${this.frac(K, k)} < 1$. Le point fixe vérifie $${k}x = ${L(0)}$ et $${k}y = ${L(1)}$ : résous ce système.`,
`$\\|F(u) - F(v)\\|_\\infty \\leq ${this.frac(K, k)}\\,\\|u - v\\|_\\infty$ avec $${this.frac(K, k)} < 1$, et $\\mathbb{R}^2$ est complet : $F$ a un unique point fixe (Picard). Il vérifie $${sys(0)}$ et $${sys(1)}$, d'où $(x ; y) = (${X[0]} ; ${X[1]})$. Vérification : $F(${X[0]}, ${X[1]}) = (${X[0]} ; ${X[1]})$.`,
{ instruction: 'Saisir le point fixe sous la forme (x;y), par exemple (2;-1).' }
);
},
_L3BAN_post() {
const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]]);
const n = this.randInt(3, 9);
const d = (q - p) * this.randInt(1, 9), x0 = this.randInt(1000, 2999) / 1000, sg = this.randChoice([-1, 1]);
const x1 = x0 + sg * d / 1000;
const tx = (v) => String(Math.round(v * 1000) / 1000).replace('.', '{,}');
const ansN = p * d, ansD = (q - p) * 1000, ansT = tx(ansN / ansD);
return this.makeExact('L3-BAN', 3, 'Estimation a posteriori de l\'erreur',
'Majorer l\'erreur d\'une itérée à partir de deux itérées consécutives',
`Soit $f$ une application $${this.frac(p, q)}$-contractante d'un intervalle fermé $I$ dans lui-même, de point fixe $\\ell$, et $(x_n)$ définie par $x_{k+1} = f(x_k)$. On a obtenu $x_{${n - 1}} = ${tx(x0)}$ et $x_{${n}} = ${tx(x1)}$. Quel majorant de $|x_{${n}} - \\ell|$ l'estimation a posteriori fournit-elle ?`,
ansT.replace('{,}', ','),
'Estimation a posteriori : $|x_n - \\ell| \\leq \\frac{k}{1 - k}\\,|x_n - x_{n-1}|$, qui découle de $|x_n - \\ell| \\leq k\\,|x_{n-1} - \\ell|$ et de l\'inégalité triangulaire.',
`Ici $\\frac{k}{1 - k} = ${this.frac(p, q - p)}$ et $|x_{${n}} - x_{${n - 1}}| = ${tx(d / 1000)}$.`,
`$|x_{${n}} - \\ell| \\leq ${this.frac(p, q - p)} \\times ${tx(d / 1000)} = ${ansT}$. Cette majoration n'utilise que les itérées déjà calculées, contrairement à l'estimation a priori.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,012.' }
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
const suite = (a, b) => [...Array(b - a + 1)].map((_, i) => a + i);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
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
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const erreur = (sujet, competence, b) => G._errorQuestion({ sujet, competence, intro: b.intro, lignes: b.l, fausse: b.f, pourquoi: b.p, correction: b.c, indice: b.i, indice2: b.i2 });
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const cercle = (x, y, ray, o = {}) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${R2(ray)}" fill="${o.f || 'none'}" stroke="${o.c || BLUE}" stroke-width="${o.w || 2.4}"/>`;
const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
const cl = (k) => (String(k).length > 1 ? r`\overline{${k}}` : r`\bar{${k}}`);
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const poly = (c, x = 'X') => lin(c, c.map((_, i) => { const d = c.length - 1 - i; return d > 1 ? `${x}^${d}` : d ? x : ''; }));
const intervalle = (a, b, ga, gb) => r`${ga ? '[' : ']'}${a} ; ${b}${gb ? ']' : '['}`;
const I01 = r`\displaystyle\int_0^{\,1}`;
const repF = (l) => `(${l.map(([n, d]) => qa(n, d)).join(';')})`;
const projectionConvexe = () => {
if (Math.random() < 0.5) {
let a, b, c, d, x, y; do { a = rnd(-5, 1); b = a + rnd(2, 5); c = rnd(-5, 1); d = c + rnd(2, 5); x = rnd(-9, 9); y = rnd(-9, 9); } while (x >= a && x <= b && y >= c && y <= d);
const p = [Math.min(b, Math.max(a, x)), Math.min(d, Math.max(c, y))];
return exo({
title: 'Projeter un point sur un convexe fermé', skill: 'Déterminer et contrôler une projection',
statement: r`Dans $\mathbb{R}^2$ euclidien, soit $C = [${a} ; ${b}] \times [${c} ; ${d}]$ et $x = ${vec([x, y])}$.

**Donner les coordonnées du projeté $p(x)$ de $x$ sur le convexe fermé $C$.**`,
answer: rep(p), placeholder: '(… ; …)',
hint1: r`On cherche le point de $C$ le plus proche de $x$. Que peut-on dire de chaque coordonnée séparément ?`, hint2: r`$\|x - y\|^2$ est la somme de deux carrés, et les deux coordonnées de $y \in C$ se choisissent indépendamment.`,
solution: r`Pour $y = (y_1 ; y_2) \in C$, $\|x - y\|^2 = (${x} - y_1)^2 + (${y} - y_2)^2$. On rend chaque carré minimal séparément.

Le nombre de $[${a} ; ${b}]$ le plus proche de $${x}$ est $${p[0]}$. Le nombre de $[${c} ; ${d}]$ le plus proche de $${y}$ est $${p[1]}$. Donc $p(x) = ${vec(p)}$.

**Contrôle.** $x - p(x) = ${vec([x - p[0], y - p[1]])}$. Pour tout $y \in C$, $\langle x - p(x), y - p(x) \rangle \le 0$ : c'est la caractérisation du projeté.`
});
}
const [u, v, w] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), s = pick([1, -1]), t = pick([1, -1]), cx = rnd(-3, 3), cy = rnd(-3, 3), R = rnd(1, 4), P = [[cx * w + R * s * u, w], [cy * w + R * t * v, w]];
return exo({
title: 'Projeter un point sur un convexe fermé', skill: 'Déterminer et contrôler une projection',
statement: r`Dans $\mathbb{R}^2$ euclidien, soit $C$ le disque fermé de centre $\Omega${vec([cx, cy])}$ et de rayon $${R}$, et $x = ${vec([cx + s * u, cy + t * v])}$.

**Donner les coordonnées du projeté $p(x)$ de $x$ sur le convexe fermé $C$.**

*Écrire des fractions irréductibles, par exemple (7/5 ; -9/5).*`,
answer: repF(P), placeholder: '(… ; …)',
hint1: r`Le projeté est sur le segment qui joint $\Omega$ à $x$. À quelle distance de $\Omega$ ?`, hint2: r`$p(x) = \Omega + ${R === 1 ? '' : R}\,\dfrac{x - \Omega}{\|x - \Omega\|}$.`,
solution: r`$x - \Omega = ${vec([s * u, t * v])}$, de norme $\sqrt{${u * u} + ${v * v}} = ${w}$. Comme $${w} > ${R}$, $x$ est hors du disque.

Le point du disque le plus proche de $x$ est sur le segment $[\Omega x]$, à distance $${R}$ de $\Omega$ :

$p(x) = ${vec([cx, cy])} + \dfrac{${R}}{${w}}${vec([s * u, t * v])} = \left(${ff(...P[0])} ; ${ff(...P[1])}\right)$.

**Contrôle.** $\|x - p(x)\| = ${w} - ${R} = ${w - R}$. L'inégalité triangulaire montre qu'aucun point du disque n'est plus proche.`
});
};
const parallelogramme = () => {
let x, y; const n2 = (v) => v.reduce((s, a) => s + a * a, 0);
do { x = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)]; y = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)]; } while (!n2(x) || !n2(y) || n2(x) === n2(y) || !x.reduce((s, a, i) => s + a * y[i], 0) || !n2(x.map((a, i) => a + y[i])) || !n2(x.map((a, i) => a - y[i])));
const A = n2(x), B = n2(y), S = n2(x.map((a, i) => a + y[i])), D = 2 * (A + B) - S;
return exo({
title: 'Identité du parallélogramme', skill: 'Calculer avec une norme associée à un produit scalaire',
statement: r`Dans un espace de Hilbert réel, deux vecteurs $x$ et $y$ vérifient $\|x\|^2 = ${A}$, $\|y\|^2 = ${B}$ et $\|x + y\|^2 = ${S}$.

**Calculer $\|x - y\|^2$.**`,
answer: String(D), placeholder: 'Un entier',
hint1: r`Développe $\|x + y\|^2$ et $\|x - y\|^2$ : quel terme disparaît quand on les additionne ?`, hint2: r`$\|x + y\|^2 + \|x - y\|^2 = 2\left(\|x\|^2 + \|y\|^2\right)$.`,
solution: r`L'identité du parallélogramme donne $\|x - y\|^2 = 2(${A} + ${B}) - ${S} = ${D}$.

**Autre méthode.** $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$, donc $\langle x, y \rangle = \dfrac{${S} - ${A} - ${B}}{2} = ${ff(S - A - B, 2)}$. Alors $\|x - y\|^2 = ${A} + ${B} - 2 \times ${S - A - B < 0 ? `\\left(${ff(S - A - B, 2)}\\right)` : ff(S - A - B, 2)} = ${D}$.`
});
};
const rieszSuite = () => {
const [p, q] = pick([[1, 2], [1, 3], [-1, 2], [2, 3], [-1, 3], [1, 4], [3, 5], [-2, 3], [3, 4]]), c = rnd(1, 5), N = [c * c * q * q, q * q - p * p], qn = p < 0 ? r`\left(${ff(p, q)}\right)^n` : p === 1 ? r`\dfrac{1}{${q}^n}` : r`\left(${ff(p, q)}\right)^n`;
return exo({
title: 'Norme d\'une forme linéaire sur l\'espace des suites de carré sommable', skill: 'Appliquer le théorème de représentation de Riesz',
statement: r`Sur l'espace de Hilbert $\ell^2$ des suites réelles $(x_n)_{n \ge 0}$ de carré sommable, soit $\varphi(x) = \displaystyle\sum_{n=0}^{+\infty} ${c === 1 ? '' : c}${c > 1 && p === 1 ? r` \times ` : ''}${qn}\,x_n$.

**Calculer $\|\varphi\|^2$.**`,
answer: qa(...N), placeholder: 'Une fraction',
hint1: r`Écris $\varphi(x) = \langle x, y \rangle$ : quelle est la suite $y$ ?`, hint2: r`$\|\varphi\| = \|y\|$, et $\|y\|^2$ est la somme d'une série géométrique de raison $\left(${ff(p, q)}\right)^2$.`,
solution: r`$\varphi(x) = \langle x, y \rangle$ avec $y_n = ${c === 1 ? '' : c}${c > 1 && p === 1 ? r` \times ` : ''}${qn}$. Cette suite est dans $\ell^2$, car $\sum y_n^2$ est une série géométrique de raison $${ff(p * p, q * q)} < 1$.

D'après le théorème de Riesz, $\|\varphi\| = \|y\|$. Donc

$\|\varphi\|^2 = \displaystyle\sum_{n=0}^{+\infty} y_n^2 = \dfrac{${c * c}}{1 - ${ff(p * p, q * q)}} = ${ff(...N)}$.

La borne est atteinte : pour $x = \dfrac{y}{\|y\|}$, de norme $1$, on a $\varphi(x) = \|y\|$.`
});
};
const projectionConstantes = () => {
const carre = Math.random() < 0.5; let a = rnd(1, 6) * pick([1, -1]), b = rnd(-5, 5); if (!b) b = 2;
const f = carre ? poly([a, 0, b], 't') : poly([a, b], 't'), m = carre ? [a + 3 * b, 3] : [a + 2 * b, 2], D = carre ? [4 * a * a, 45] : [a * a, 12];
return exo({
title: 'Projeter une fonction sur les constantes', skill: 'Calculer une projection et une distance dans un espace de fonctions',
statement: r`Dans $H = L^2([0 ; 1])$ réel, avec $\langle f, g \rangle = ${I01} f(t)g(t)\,dt$, soit $f(t) = ${f}$ et $D$ la droite des fonctions constantes.

**Donner la valeur $m$ de la constante $p_D(f)$, puis $\delta = d(f, D)^2$.**

*Écrire le couple $(m ; \delta)$.*`,
answer: repF([m, D]), placeholder: '(m ; δ)',
hint1: r`La fonction constante $e = 1$ est de norme $1$ dans $H$. Quelle est la formule du projeté sur la droite qu'elle engendre ?`, hint2: r`$m = \langle f, e \rangle = ${I01} f(t)\,dt$. Pour la distance, Pythagore donne $\|f\|^2 = m^2 + d(f, D)^2$.`,
solution: r`**Projeté.** $e = 1$ est de norme $1$, donc $p_D(f) = \langle f, e \rangle\,e$ : $m = ${I01} (${f})\,dt = ${carre ? ff(a, 3) : ff(a, 2)} ${pm(b)} = ${ff(...m)}$. C'est la valeur moyenne de $f$.

**Distance.** $f - m = ${carre ? r`${a === 1 ? '' : a === -1 ? '-' : a}\left(t^2 - \dfrac{1}{3}\right)` : r`${a === 1 ? '' : a === -1 ? '-' : a}\left(t - \dfrac{1}{2}\right)`}$, donc

$\delta = ${a * a === 1 ? '' : a * a + r` \times `}${carre ? r`${I01} \left(t^2 - \dfrac{1}{3}\right)^2 dt = ${a * a === 1 ? '' : a * a + r` \times `}\left(\dfrac{1}{5} - \dfrac{2}{9} + \dfrac{1}{9}\right)` : r`${I01} \left(t - \dfrac{1}{2}\right)^2 dt = ${a * a === 1 ? '' : a * a + r` \times `}\dfrac{1}{12}`} = ${ff(...D)}$.

**Contrôle.** $f - m$ est d'intégrale nulle : elle est bien orthogonale aux constantes.`
});
};
const contractionNorme = () => {
let A, d, c, l;
do { d = pick([4, 5, 6, 8, 10]); A = [0, 1].map(() => [0, 1].map(() => rnd(-6, 6))); c = [0, 1].map((j) => Math.abs(A[0][j]) + Math.abs(A[1][j])); l = A.map((r0) => Math.abs(r0[0]) + Math.abs(r0[1])); } while (A.flat().filter((x) => !x).length > 1 || (Math.max(...c) < d) === (Math.max(...l) < d));
const k1 = Math.max(...c), ki = Math.max(...l), b = [rnd(-5, 5), rnd(1, 5)];
return exo({
title: 'Une contraction pour une norme, pas pour l\'autre', skill: 'Choisir la norme pour appliquer le point fixe',
statement: r`Sur $\mathbb{R}^2$, soit $f(v) = Av + b$ avec $A = \dfrac{1}{${d}}${mat(A)}$ et $b = ${mat([[b[0]], [b[1]]])}$.

**Donner les plus petites constantes $k_1$ et $k_\infty$ telles que $f$ soit $k_1$-lipschitzienne pour $\|\cdot\|_1$ et $k_\infty$-lipschitzienne pour $\|\cdot\|_\infty$.**

*Écrire le couple $(k_1 ; k_\infty)$.*`,
answer: repF([[k1, d], [ki, d]]), placeholder: '(k₁ ; k∞)',
hint1: r`$f(v) - f(w) = A(v - w)$ : la meilleure constante est la norme subordonnée de $A$.`, hint2: r`Pour $\|\cdot\|_1$, c'est la plus grande somme des valeurs absolues sur une **colonne** ; pour $\|\cdot\|_\infty$, la plus grande somme sur une **ligne**.`,
solution: r`$f(v) - f(w) = A(v - w)$, donc la meilleure constante est la norme subordonnée de $A$. Le vecteur $b$ ne joue aucun rôle.

**Norme $1$ : colonnes.** $\dfrac{${c[0]}}{${d}}$ et $\dfrac{${c[1]}}{${d}}$ : $k_1 = ${ff(k1, d)}$.

**Norme infinie : lignes.** $\dfrac{${l[0]}}{${d}}$ et $\dfrac{${l[1]}}{${d}}$ : $k_\infty = ${ff(ki, d)}$.

**Conséquence.** $f$ est contractante pour $${k1 < d ? r`\|\cdot\|_1` : r`\|\cdot\|_\infty`}$, mais pas pour $${k1 < d ? r`\|\cdot\|_\infty` : r`\|\cdot\|_1`}$. Une seule norme suffit : $\mathbb{R}^2$ est complet pour les deux, donc $f$ a un unique point fixe, et la suite des itérées converge vers lui pour les deux normes, qui sont équivalentes.`
});
};
const PICARD_VRAI = () => { const k = rnd(2, 5), b = rnd(1, 6); return [
propo(r`$f(x) = \dfrac{x}{${k}} + ${b}$ sur $X = \mathbb{R}$`, true, r`$\mathbb{R}$ est complet et $f$ est contractante de rapport $\dfrac{1}{${k}}$.`),
propo(r`$f(x) = \dfrac{\cos(x)}{${k}}$ sur $X = \mathbb{R}$`, true, r`$|f'(x)| \le \dfrac{1}{${k}}$, donc $f$ est contractante, et $\mathbb{R}$ est complet.`),
propo(r`$f(x) = \sqrt{x + ${b + 1}}$ sur $X = [0 ; +\infty[$`, true, r`$X$ est fermé dans $\mathbb{R}$, donc complet, et $f(X) \subset X$. De plus, $0 < f'(x) \le \dfrac{1}{2\sqrt{${b + 1}}} < 1$.`),
propo(r`$f(x) = \cos(x)$ sur $X = [0 ; 1]$`, true, r`$\cos$ envoie $[0 ; 1]$ dans $[\cos 1 ; 1] \subset [0 ; 1]$, et $|\cos'(x)| \le \sin 1 < 1$ sur ce segment.`),
propo(r`$f(x) = \dfrac{x}{2} + \dfrac{1}{x}$ sur $X = [1 ; 2]$`, true, r`$f'(x) = \dfrac{1}{2} - \dfrac{1}{x^2}$ est comprise entre $-\dfrac{1}{2}$ et $\dfrac{1}{4}$, et $f(X) \subset \left[1 ; \dfrac{3}{2}\right] \subset X$.`)
]; }, PICARD_FAUX = () => { const k = rnd(2, 5); return [
propo(r`$f(x) = \dfrac{x}{${k}}$ sur $X = ]0 ; 1]$`, false, r`$f$ est contractante, mais $]0 ; 1]$ n'est pas complet. Il n'y a d'ailleurs pas de point fixe.`),
propo(r`$f(x) = x + \dfrac{1}{x}$ sur $X = [1 ; +\infty[$`, false, r`$f'(x) = 1 - \dfrac{1}{x^2}$ tend vers $1$ : aucune constante $k < 1$ ne convient. Il n'y a pas de point fixe, car $f(x) > x$.`),
propo(r`$f(x) = \sin(x)$ sur $X = \mathbb{R}$`, false, r`$f'(0) = 1$ : la meilleure constante de Lipschitz est $1$. Le point fixe $0$ existe, mais ce théorème ne le donne pas.`),
propo(r`$f(x) = \dfrac{x^2}{4} + 1$ sur $X = [0 ; 1]$`, false, r`$f(1) = \dfrac{5}{4} \notin X$ : $f$ n'envoie pas $X$ dans $X$.`),
propo(r`$f(x) = ${k}x + 1$ sur $X = \mathbb{R}$`, false, r`$f$ est lipschitzienne de rapport $${k} > 1$. Elle a un point fixe, mais ce théorème ne s'applique pas.`),
propo(r`$f(x) = \dfrac{x}{2} + 1$ sur $X = [0 ; 1]$`, false, r`$f(1) = \dfrac{3}{2} \notin X$ : $f$ n'envoie pas $X$ dans $X$.`)
]; };
const hypothesesPicard = () => juger({
titre: 'Vérifier les hypothèses du théorème du point fixe', competence: 'Contrôler les trois hypothèses de Picard',
sujet: r`Les propositions justes sont celles où le théorème du point fixe de Picard **s'applique directement** à $f$ sur $X$.`, vrai: PICARD_VRAI(), faux: PICARD_FAUX(),
indice: r`Trois points à contrôler : $X$ est complet, $f$ envoie $X$ dans $X$, $f$ est contractante.`, indice2: r`Pour la contraction, il faut un même $k < 1$ tel que $|f'(x)| \le k$ sur tout l'intervalle.`
});
const serieNeumann = () => {
let M, d, s, v;
do {
d = pick([3, 4, 5, 6]); M = [0, 1].map(() => [0, 1].map(() => rnd(-3, 3))); s = [rnd(-6, 6), rnd(-6, 6)];
v = M.map((l, i) => s[i] - (l[0] * s[0] + l[1] * s[1]) / d);
} while (M.flat().filter((x) => !x).length > 1 || M.some((l) => Math.abs(l[0]) + Math.abs(l[1]) >= d) || v.some((x) => !Number.isInteger(x)) || !s[0] || !s[1] || (!v[0] && !v[1]));
const I = [[d - M[0][0], -M[0][1]], [-M[1][0], d - M[1][1]]], D = I[0][0] * I[1][1] - I[0][1] * I[1][0];
return exo({
title: 'Somme d\'une série de Neumann', skill: 'Sommer une série absolument convergente de matrices',
statement: r`Soit $A = \dfrac{1}{${d}}${mat(M)}$ et $v = ${mat([[v[0]], [v[1]]])}$.

**Calculer le vecteur $s = \displaystyle\sum_{n=0}^{+\infty} A^nv$.**

*Écrire ses deux coordonnées sous la forme $(s_1 ; s_2)$.*`,
answer: rep(s), placeholder: '(s₁ ; s₂)',
hint1: r`Montre que la série converge avec la norme subordonnée à $\|\cdot\|_\infty$, puis cherche une équation vérifiée par $s$.`, hint2: r`$s = v + As$, c'est-à-dire $(I - A)s = v$.`,
solution: r`**Convergence.** Pour la norme subordonnée à $\|\cdot\|_\infty$ (somme maximale sur une ligne), $\|A\| = ${ff(Math.max(...M.map((l) => Math.abs(l[0]) + Math.abs(l[1]))), d)} < 1$. Comme $\|A^nv\| \le \|A\|^n\,\|v\|$, la série est absolument convergente, et $\mathbb{R}^2$ est complet : elle converge.

**Somme.** On isole le premier terme : $s = v + A\displaystyle\sum_{n=0}^{+\infty} A^nv = v + As$. Donc $(I - A)s = v$. En multipliant par $${d}$ :

$${mat(I)}s = ${mat([[d * v[0]], [d * v[1]]])}$.

Le déterminant est $${D}$, et la résolution donne $s = ${vec(s)}$.

**Contrôle.** $As = ${vec([s[0] - v[0], s[1] - v[1]])}$ et $v + As = ${vec(s)}$.`
});
};
const parametreOperateur = () => {
const a = rnd(1, 6), m = rnd(1, 2), n = rnd(1, 3), b = rnd(0, 4), K = [a + b * (n + 1), n + 1];
const pw = (x, e) => (e === 1 ? x : `${x}^${e}`), noyau = `${a === 1 ? '' : a}${pw('x', m)}${pw('t', n)}${b ? ` + ${b}` : ''}`;
return exo({
title: 'Paramètre rendant un opérateur intégral contractant', skill: 'Majorer un opérateur intégral',
statement: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit, pour $\lambda \in \mathbb{R}$ :

$T_\lambda(f)(x) = \sin(x) + \lambda${I01} ${b ? `(${noyau})` : noyau}f(t)\,dt$.

**Quel est le plus grand réel $\Lambda$ tel que $T_\lambda$ soit contractante dès que $|\lambda| < \Lambda$ ?**`,
answer: qa(K[1], K[0]), placeholder: 'Une fraction',
hint1: r`Majore $|T_\lambda(f)(x) - T_\lambda(g)(x)|$ pour $x$ fixé, puis prends la borne supérieure sur $x$.`, hint2: r`La meilleure constante est $|\lambda| \sup\limits_{x} ${I01} ${b ? `(${noyau})` : noyau}\,dt$, car le noyau est positif.`,
solution: r`Pour $x \in [0 ; 1]$, le noyau est positif, donc

$|T_\lambda(f)(x) - T_\lambda(g)(x)| \le |\lambda|\,\|f - g\|_\infty ${I01} ${b ? `(${noyau})` : noyau}\,dt = |\lambda|\,\|f - g\|_\infty\left(${n + 1 === 1 ? '' : a === 1 && n + 1 > 1 ? r`\dfrac{${pw('x', m)}}{${n + 1}}` : a % (n + 1) === 0 ? `${a / (n + 1) === 1 ? '' : a / (n + 1)}${pw('x', m)}` : r`\dfrac{${a}${pw('x', m)}}{${n + 1}}`}${b ? ` + ${b}` : ''}\right)$.

Cette parenthèse est maximale pour $x = 1$ : elle vaut alors $${ff(...K)}$. La constante $|\lambda| \times ${ff(...K)}$ est la meilleure, car elle est atteinte avec $f - g = 1$.

$T_\lambda$ est contractante si et seulement si $|\lambda| \times ${ff(...K)} < 1$, donc $\Lambda = ${ff(K[1], K[0])}$.

Pour ces valeurs, $E$ étant complet, l'équation $T_\lambda(f) = f$ a une unique solution continue.`
});
};
const projectionAffine = () => {
const cube = Math.random() < 0.4; let a, b, c; do { a = rnd(-3, 3) * (cube ? 10 : pick([1, 2, 3, 6])); b = rnd(-5, 5); c = rnd(-5, 5); } while (!a || Math.abs(a) > 30);
const u = cube ? [9 * a, 10] : [a, 1], w = cube ? [-a, 5] : [-a, 6], P = [[u[0] + b * u[1], u[1]], [w[0] + c * w[1], w[1]]], e = cube ? 3 : 2, f = poly(cube ? [a, 0, b, c] : [a, b, c], 't');
const m0 = [1, e + 1], m1 = [1, e + 2];
return exo({
title: 'Projeter un polynôme sur les fonctions affines', skill: 'Écrire et résoudre les conditions d\'orthogonalité',
statement: r`Dans $H = L^2([0 ; 1])$ réel, avec $\langle f, g \rangle = ${I01} f(t)g(t)\,dt$, soit $f(t) = ${f}$ et $F = \text{Vect}(1, t)$.

**Donner les nombres $p$ et $q$ tels que le projeté de $f$ sur $F$ soit $pt + q$.**

*Écrire le couple $(p ; q)$.*`,
answer: repF(P), placeholder: '(p ; q)',
hint1: r`La partie affine de $f$ est déjà dans $F$ : il suffit de projeter $t^${e}$, puis d'utiliser la linéarité.`, hint2: r`On cherche $\alpha, \beta$ tels que $t^${e} - \alpha t - \beta$ soit orthogonal à $1$ et à $t$. Attention : sur $[0 ; 1]$, $1$ et $t$ ne sont pas orthogonaux.`,
solution: r`La projection $p_F$ est linéaire, et $${poly([b, c], 't')}$ est déjà dans $F$. Il suffit de projeter $t^${e}$ sur $F$.

On cherche $\alpha t + \beta$ tel que $t^${e} - \alpha t - \beta$ soit orthogonal à $1$ et à $t$ :

• avec $1$ : $${ff(...m0)} - \dfrac{\alpha}{2} - \beta = 0$ ;

• avec $t$ : $${ff(...m1)} - \dfrac{\alpha}{3} - \dfrac{\beta}{2} = 0$.

On retire la moitié de la première égalité à la seconde : $${ff(...m1)} - ${ff(1, 2 * (e + 1))} = \dfrac{\alpha}{12}$, donc $\alpha = ${cube ? ff(9, 10) : 1}$, puis $\beta = ${cube ? ff(-1, 5) : ff(-1, 6)}$.

**Conclusion.** $p_F(f) = ${a} \times \left(${cube ? r`\dfrac{9}{10}t - \dfrac{1}{5}` : r`t - \dfrac{1}{6}`}\right)${b || c ? ` ${b < 0 || (!b && c < 0) ? '-' : '+'} ${poly([Math.abs(b), b < 0 || (!b && c < 0) ? -c : c], 't').startsWith('-') || (b && c) ? `(${poly([Math.abs(b), b < 0 ? -c : c], 't')})` : poly([Math.abs(b), Math.abs(c)], 't')}` : ''}$ : $p = ${ff(...P[0])}$ et $q = ${ff(...P[1])}$.`
});
};
const TH = {
pic: 'Le théorème du point fixe de Picard', bai: 'Le théorème de Baire', bs: 'Le théorème de Banach-Steinhaus', ao: 'Le théorème de l\'application ouverte', rie: 'Le théorème de représentation de Riesz',
pro: 'Le théorème de prolongement des applications uniformément continues', hil: 'Le théorème de projection sur un convexe fermé', ser: 'Le critère des séries absolument convergentes', cl: 'Le théorème de Cauchy-Lipschitz'
};
const TH_MESS = {
pic: r`Ce théorème donne l'existence et l'unicité d'un point fixe pour une application contractante. Y a-t-il ici une contraction ?`,
bai: r`Ce théorème dit qu'un espace complet n'est pas une réunion dénombrable de fermés d'intérieur vide. Quels fermés prendrais-tu ici ?`,
bs: r`Ce théorème part d'une famille d'applications linéaires continues, bornée en chaque point, et donne une borne sur les normes. Est-ce ce que l'on cherche ?`,
ao: r`Ce théorème dit qu'une application linéaire continue et surjective entre deux espaces de Banach est ouverte. Est-ce utile pour ce que l'on cherche ici ?`,
rie: r`Ce théorème écrit une forme linéaire continue sur un espace de Hilbert comme un produit scalaire. Est-ce ce que l'on cherche ici ?`,
pro: r`Ce théorème étend une application uniformément continue, définie sur une partie dense. Qu'y aurait-il à prolonger ici ?`,
hil: r`Ce théorème donne le point d'un convexe fermé le plus proche d'un point donné. Cherche-t-on ici une distance minimale ?`,
ser: r`Ce critère prouve la convergence d'une série dans un espace complet. Y a-t-il ici une série dont on étudie la convergence ?`,
cl: r`Ce théorème concerne les équations différentielles $y' = F(t, y)$. L'inconnue vérifie-t-elle ici une équation de ce type ?`
};
const CHOIX_TH = [
[r`$E$ est complet pour deux normes $N_1$ et $N_2$, et $N_2 \le 5N_1$. On veut montrer qu'il existe $C$ tel que $N_1 \le CN_2$.`, 'ao', ['bs', 'bai', 'pro'], r`L'application $x \mapsto x$ de $(E, N_1)$ dans $(E, N_2)$ est linéaire, continue et bijective entre deux espaces de Banach. Sa réciproque est donc continue.`],
[r`$(T_n)$ est une suite d'applications linéaires continues sur un espace de Banach, et $(T_n(x))$ converge pour chaque $x$. On veut montrer que la suite $(\|T_n\|)$ est bornée.`, 'bs', ['ao', 'ser', 'pic'], r`Pour chaque $x$, la suite convergente $(T_n(x))$ est bornée. Le théorème passe d'une borne en chaque point à une borne sur les normes.`],
[r`On veut montrer qu'un espace de Banach de dimension infinie n'a pas de base algébrique dénombrable.`, 'bai', ['bs', 'ser', 'hil'], r`Si $(e_n)$ était une telle base, l'espace serait la réunion des $\text{Vect}(e_0, \dots, e_n)$. Ce sont des fermés d'intérieur vide : le théorème l'interdit.`],
[r`$K$ est une fonction continue sur $[0 ; 1]^2$ avec $|K| \le \dfrac{1}{3}$. On veut montrer que l'équation $f(x) = e^x + ${I01} K(x, t)f(t)\,dt$ a une unique solution continue sur $[0 ; 1]$.`, 'pic', ['cl', 'rie', 'ser'], r`Le membre de droite définit une application contractante de rapport $\dfrac{1}{3}$ sur $\mathcal{C}([0 ; 1])$, complet pour $\|\cdot\|_\infty$.`],
[r`On sait calculer l'intégrale des fonctions en escalier sur $[0 ; 1]$, et elle vérifie $\left|${I01} f\right| \le \|f\|_\infty$. On veut définir l'intégrale des fonctions continues.`, 'pro', ['rie', 'pic', 'bs'], r`L'intégrale est lipschitzienne, donc uniformément continue, sur une partie dense, et elle est à valeurs dans $\mathbb{R}$, qui est complet.`],
[r`$\varphi$ est une forme linéaire continue sur $L^2([0 ; 1])$. On veut montrer qu'il existe $g \in L^2([0 ; 1])$ telle que $\varphi(f) = ${I01} f(t)g(t)\,dt$ pour toute $f$.`, 'rie', ['hil', 'pro', 'ao'], r`$L^2([0 ; 1])$ est un espace de Hilbert et $\varphi$ est continue : elle s'écrit $f \mapsto \langle f, g \rangle$.`],
[r`$C$ est l'ensemble des fonctions positives de $L^2([0 ; 1])$ et $f \in L^2([0 ; 1])$. On veut montrer qu'il existe une unique $g \in C$ qui minimise $\|f - g\|$ sur $C$.`, 'hil', ['rie', 'bai', 'pic'], r`$C$ est convexe, fermé et non vide dans un espace de Hilbert.`],
[r`$A$ est une matrice carrée quelconque. On veut montrer que $\displaystyle\sum_{n \ge 0} \dfrac{A^n}{n!}$ converge.`, 'ser', ['pic', 'bai', 'bs'], r`Pour une norme subordonnée, $\left\|\dfrac{A^n}{n!}\right\| \le \dfrac{\|A\|^n}{n!}$, et l'espace des matrices est complet, car il est de dimension finie.`],
[r`$f$ est une fonction dérivable sur $\mathbb{R}$. On veut montrer que $f'$, limite simple d'une suite de fonctions continues, est continue sur une partie dense de $\mathbb{R}$.`, 'bai', ['pro', 'bs', 'pic'], r`On écrit l'ensemble des points de continuité comme une intersection dénombrable d'ouverts denses de $\mathbb{R}$, qui est complet.`],
[r`$y$ et $z$ sont deux solutions de $y' = t^2 + \sin(y)$ sur $\mathbb{R}$, égales en un point. On veut montrer qu'elles sont égales partout.`, 'cl', ['pro', 'ao', 'ser'], r`$(t, y) \mapsto t^2 + \sin(y)$ est continue et $1$-lipschitzienne en $y$ : il y a une unique solution pour chaque condition initiale.`]
];
const choisirTheoreme = () => {
const [s, b, f, p] = pick(CHOIX_TH);
return qcm({
title: 'Choisir le théorème à utiliser', skill: 'Reconnaître la situation où un grand théorème s\'applique',
statement: s + '\n\n**Quel théorème donne le résultat le plus directement ?**', options: [b, ...f].map((k) => TH[k]), explanations: ['', ...f.map((k) => TH_MESS[k])],
hint1: 'Repère ce que l\'on cherche à prouver : une existence, une unicité, une borne, une continuité, ou qu\'un ensemble est assez gros.', hint2: 'Repère ensuite les hypothèses données : espace complet, espace de Hilbert, partie dense, contraction, famille d\'applications linéaires.',
solution: `**${TH[b]}** convient. ${p}`
});
};
const BAN_VRAI = [
propo(r`Tout sous-espace vectoriel de dimension finie d'un espace normé est fermé.`, true, r`Il est complet, car il est de dimension finie, et une partie complète est toujours fermée.`),
propo(r`Si $X$ est complet, non vide, et si $f \circ f$ est contractante sur $X$, alors $f$ a un unique point fixe.`, true, r`Si $a$ est l'unique point fixe de $f \circ f$, $f(a)$ en est un aussi, donc $f(a) = a$. Et un point fixe de $f$ est fixe par $f \circ f$.`),
propo(r`Le dual topologique d'un espace normé est toujours un espace de Banach.`, true, r`$\mathcal{L}_c(E, F)$ est complet dès que $F$ l'est, et ici $F = \mathbb{K}$.`),
propo(r`Si $F$ est un sous-espace fermé d'un espace de Hilbert, alors $(F^\perp)^\perp = F$.`, true, r`On a $H = F \oplus F^\perp$. Si $x = a + b$ est orthogonal à $F^\perp$, alors $0 = \langle x, b \rangle = \|b\|^2$, donc $x \in F$.`),
propo(r`Si $\sum \|x_n\|$ converge dans un espace de Banach, alors $\sum x_n$ converge.`, true, r`Les sommes partielles forment une suite de Cauchy, et l'espace est complet.`),
propo(r`$\mathbb{R}$ n'est pas la réunion d'une suite de fermés d'intérieur vide.`, true, r`C'est le théorème de Baire, car $\mathbb{R}$ est complet.`)
], BAN_FAUX = [
propo(r`Tout sous-espace vectoriel d'un espace de Banach est un espace de Banach.`, false, r`Les fonctions polynomiales forment un sous-espace non fermé de $\mathcal{C}([0 ; 1])$ : la fonction exponentielle est limite uniforme de polynômes.`),
propo(r`Si $X$ est complet et si $|f(x) - f(y)| < |x - y|$ pour $x \neq y$, alors $f : X \to X$ a un point fixe.`, false, r`$f(x) = x + \dfrac{1}{x}$ sur $[1 ; +\infty[$ n'en a pas. Il faut un même $k < 1$ pour tous les couples.`),
propo(r`$\mathcal{C}([0 ; 1])$ est complet pour $\|f\|_1 = ${I01} |f|$.`, false, r`Des fonctions continues qui approchent un saut en $\dfrac{1}{2}$ forment une suite de Cauchy sans limite continue.`),
propo(r`Pour tout sous-espace $F$ d'un espace de Hilbert $H$, on a $H = F \oplus F^\perp$.`, false, r`Il faut que $F$ soit fermé. Dans $\ell^2$, les suites à support fini forment un sous-espace dense $F \neq \ell^2$, avec $F^\perp = \{0\}$.`),
propo(r`La norme $\|\cdot\|_\infty$ de $\mathcal{C}([0 ; 1])$ provient d'un produit scalaire.`, false, r`Avec $f = 1$ et $g(t) = t$ : $\|f + g\|^2 + \|f - g\|^2 = 4 + 1 = 5$, alors que $2(\|f\|^2 + \|g\|^2) = 4$.`),
propo(r`Une réunion dénombrable de fermés d'intérieur vide est toujours fermée.`, false, r`$\mathbb{Q}$ est la réunion dénombrable des singletons $\{q\}$, et il n'est pas fermé dans $\mathbb{R}$. Le théorème de Baire dit seulement que la réunion est d'intérieur vide.`)
];
const jugerBan = () => juger({
titre: 'Espaces complets : juger des affirmations', competence: 'Vérifier les hypothèses des grands théorèmes', sujet: r`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.`, vrai: BAN_VRAI, faux: BAN_FAUX,
indice: r`Teste chaque affirmation sur $\mathbb{R}$, sur $\mathcal{C}([0 ; 1])$ et sur les suites à support fini de $\ell^2$.`, indice2: 'Pour chaque affirmation, cherche l\'hypothèse oubliée : complet, fermé, ou une même constante pour tous les points.'
});
const BAN_MANQUE = [
{ s: r`$f : X \to X$ est contractante, et $X$ est un espace métrique non vide.`, c: r`$f$ a un point fixe.`, h: [r`$X$ est complet.`, r`$X$ est borné.`, r`$X$ est connexe.`, r`$f$ est injective.`],
f: [
r`$x \mapsto \frac{x}{2}$ est contractante sur $]0 ; 1]$, qui est borné, mais n'y a pas de point fixe.`,
r`$x \mapsto \frac{x}{2}$ est contractante sur $]0 ; 1]$, qui est connexe, mais n'y a pas de point fixe.`,
r`$x \mapsto \frac{x}{2}$ est contractante et injective sur $]0 ; 1]$, mais n'y a pas de point fixe.`
],
p: r`La suite des itérées est toujours de Cauchy : il faut qu'elle converge dans $X$. Sur $]0 ; 1]$, borné et connexe, $f(x) = \dfrac{x}{2}$ est contractante et injective, sans point fixe.` },
{ s: r`$A$ est une partie dense de $E$, $f : A \to F$ est continue et $F$ est complet.`, c: r`$f$ se prolonge en une application continue sur $E$.`, h: [r`$f$ est uniformément continue.`, r`$f$ est bornée.`, r`$A$ est ouverte dans $E$.`, r`$E$ est complet.`],
f: [
r`$\sin\left(\frac{1}{x}\right)$ est continue et bornée sur $]0 ; 1]$, mais n'a pas de limite en $0$.`,
r`$]0 ; 1]$ est ouvert dans $[0 ; 1]$, et $\sin\left(\frac{1}{x}\right)$ n'a pas de limite en $0$. La condition doit porter sur $f$.`,
r`$[0 ; 1]$ est complet, mais $\sin\left(\frac{1}{x}\right)$, continue sur $]0 ; 1]$, n'a pas de limite en $0$.`
],
p: r`La continuité uniforme transforme les suites de Cauchy en suites de Cauchy. Sur $A = {]0 ; 1]}$, ouvert dans $E = [0 ; 1]$ qui est complet, $f(x) = \sin\left(\frac{1}{x}\right)$ est bornée, mais n'a pas de limite en $0$.` },
{ s: r`$F$ est un sous-espace vectoriel d'un espace de Hilbert $H$.`, c: r`$H = F \oplus F^\perp$.`, h: [r`$F$ est fermé.`, r`$F$ est dense dans $H$.`, r`$F$ est de dimension infinie.`, r`$F$ n'est pas réduit à $\{0\}$.`],
f: [
r`Si $F$ est dense, $F^\perp = \{0\}$ : la somme se réduit à $F$, qui peut être différent de $H$.`,
r`Dans $\ell^2$, les suites à support fini forment un sous-espace de dimension infinie, d'orthogonal nul, différent de $\ell^2$.`,
r`Dans $\ell^2$, les suites à support fini forment un sous-espace non nul, d'orthogonal nul, différent de $\ell^2$.`
],
p: r`On peut alors projeter tout vecteur de $H$ sur $F$. Dans $\ell^2$, les suites à support fini forment un sous-espace dense, de dimension infinie, avec $F^\perp = \{0\}$, mais $F \neq \ell^2$.` },
{ s: r`$C$ est une partie fermée non vide d'un espace de Hilbert $H$, et $x \in H$.`, c: r`Il existe un unique point de $C$ à distance minimale de $x$.`, h: [r`$C$ est convexe.`, r`$C$ est bornée.`, r`$C$ est connexe.`, r`$x \notin C$.`],
f: [
r`Le cercle unité est borné et fermé, mais tous ses points sont à la même distance du centre : où est l'unicité ?`,
r`Le cercle unité est connexe et fermé, mais tous ses points sont à la même distance du centre : où est l'unicité ?`,
r`Le centre du cercle unité n'est pas sur le cercle, et tous les points du cercle en sont à distance $1$ : où est l'unicité ?`
],
p: r`La convexité permet d'utiliser le milieu de deux points de $C$. Dans $\mathbb{R}^2$, le cercle unité est fermé, borné et connexe, et son centre n'y est pas : pourtant, tous les points du cercle sont à distance $1$ du centre.` },
{ s: r`$E$ et $F$ sont deux espaces normés non réduits à $\{0\}$.`, c: r`$\mathcal{L}_c(E, F)$ est un espace de Banach.`, h: [r`$F$ est complet.`, r`$E$ est complet.`, r`$E$ est de dimension finie.`, r`$F$ est de dimension infinie.`],
f: [
r`Avec $E = \mathbb{R}$, complet, $\mathcal{L}_c(E, F)$ s'identifie à $F$, qui n'est pas toujours complet.`,
r`Avec $E = \mathbb{R}$, de dimension $1$, $\mathcal{L}_c(E, F)$ s'identifie à $F$, qui n'est pas toujours complet.`,
r`La dimension de $F$ ne donne pas de limite aux suites de Cauchy : avec $E = \mathbb{R}$, $\mathcal{L}_c(E, F)$ s'identifie à $F$.`
],
p: r`On construit la limite en chaque point $x$, dans $F$. Avec $E = \mathbb{R}$, complet et de dimension $1$, $\mathcal{L}_c(E, F)$ est isomorphe à $F$ : il n'est complet que si $F$ l'est.` },
{ s: r`$(u_n)$ est une suite d'applications linéaires continues de $E$ dans $F$, et $\sup_n \|u_n(x)\| < +\infty$ pour chaque $x \in E$.`, c: r`$\sup_n \|u_n\| < +\infty$.`, h: [r`$E$ est complet.`, r`$F$ est complet.`, r`$E$ est de dimension infinie.`, r`Chaque $u_n$ est surjective.`],
f: [
r`$\mathbb{R}$ est complet, mais sur les suites à support fini, $u_n(x) = nx_n$ est bornée en chaque $x$ avec $\|u_n\| = n$. Regarde l'autre espace.`,
r`L'espace des suites à support fini est de dimension infinie, et $u_n(x) = nx_n$ y est bornée en chaque $x$ avec $\|u_n\| = n$.`,
r`Sur les suites à support fini, $u_n(x) = nx_n$ est surjective sur $\mathbb{R}$ et bornée en chaque $x$, mais $\|u_n\| = n$.`
],
p: r`C'est le théorème de Banach-Steinhaus, qui repose sur le théorème de Baire dans $E$. Sur l'espace $E$ des suites à support fini, muni de $\|\cdot\|_\infty$, $u_n(x) = nx_n$ (avec $n \ge 1$) est surjective sur $\mathbb{R}$. La suite $(u_n(x))$ est bornée pour chaque $x$, mais $\|u_n\| = n$.` },
{ s: r`$E$ est un espace métrique non vide, réunion d'une suite de fermés $(F_n)$.`, c: r`L'un des $F_n$ est d'intérieur non vide.`, h: [r`$E$ est complet.`, r`$E$ est borné.`, r`Les $F_n$ sont deux à deux disjoints.`, r`Les $F_n$ ne sont pas vides.`],
f: [
r`$\mathbb{Q} \cap [0 ; 1]$ est borné, et c'est la réunion dénombrable de ses points, tous d'intérieur vide.`,
r`Les singletons de $\mathbb{Q} \cap [0 ; 1]$ sont fermés et disjoints, et tous d'intérieur vide.`,
r`Les singletons de $\mathbb{Q} \cap [0 ; 1]$ sont fermés et non vides, et tous d'intérieur vide.`
],
p: r`C'est une conséquence du théorème de Baire. L'espace $E = \mathbb{Q} \cap [0 ; 1]$ est borné, et c'est la réunion dénombrable de ses singletons, fermés, non vides, disjoints et d'intérieur vide.` },
{ s: r`$\varphi$ est une forme linéaire sur un espace de Hilbert $H$.`, c: r`Il existe $y \in H$ tel que $\varphi(x) = \langle x, y \rangle$ pour tout $x \in H$.`, h: [r`$\varphi$ est continue.`, r`$\varphi$ est surjective.`, r`$\text{Ker}\,\varphi$ est dense dans $H$.`, r`$H$ est de dimension infinie.`],
f: [
r`Toute forme linéaire non nulle est surjective sur le corps des scalaires : cela n'apporte presque rien.`,
r`Un noyau dense, pour une forme non nulle, empêche au contraire la représentation : $x \mapsto \langle x, y \rangle$ a un noyau fermé.`,
r`En dimension finie, le résultat est toujours vrai : c'est en dimension infinie qu'une condition sur $\varphi$ devient nécessaire.`
],
p: r`C'est nécessaire : d'après l'inégalité de Cauchy-Schwarz, $x \mapsto \langle x, y \rangle$ est continue. C'est aussi suffisant : c'est le théorème de Riesz. Une forme linéaire non nulle dont le noyau est dense n'est jamais continue.` }
];
const manqueBan = () => manque(BAN_MANQUE, 'Cherche quel grand théorème donne cette conclusion, et récite toutes ses hypothèses.', r`Où la démonstration a-t-elle besoin d'une limite, d'un milieu ou d'une projection ? C'est là que l'hypothèse sert.`);
const ordreBanA = () => pick([
() => preuve('théorème du point fixe de Picard', r`Soit $X$ un espace complet non vide, et $f : X \to X$ contractante de rapport $k < 1$. On veut démontrer que $f$ a un point fixe. Soit $x_0 \in X$ et $x_{n+1} = f(x_n)$.`, [
r`Par récurrence, la contraction donne $d(x_n, x_{n+1}) \le k^n\,d(x_0, x_1)$.`,
r`On additionne ces majorations de $n$ à $n + p - 1$ : $d(x_n, x_{n+p}) \le \dfrac{k^n}{1 - k}\,d(x_0, x_1)$.`,
r`Ce majorant tend vers $0$ et ne dépend pas de $p$ : la suite $(x_n)$ est de Cauchy.`,
r`Comme $X$ est complet, elle converge vers un point $a \in X$.`,
r`$f$ est continue, car elle est lipschitzienne : en passant à la limite dans $x_{n+1} = f(x_n)$, on obtient $a = f(a)$.`
], r`La complétude sert une seule fois, pour passer de « de Cauchy » à « convergente ».`),
() => preuve('point fixe quand une itérée est contractante', r`Soit $X$ un espace complet non vide et $f : X \to X$ telle que $g = f \circ f$ soit contractante. On veut démontrer que $f$ a un unique point fixe.`, [
r`Le théorème de Picard s'applique à $g$ : elle a un unique point fixe $a$.`,
r`On calcule $g(f(a)) = f(f(f(a))) = f(g(a)) = f(a)$, puisque ce point $a$ est fixe par $g$.`,
r`Ainsi $f(a)$ est aussi un point fixe de $g$. Par unicité, $f(a) = a$ : on a trouvé un point fixe de $f$.`,
r`Il reste à voir que c'est le seul : si $f(b) = b$, alors $g(b) = f(f(b)) = b$.`,
r`Donc $b$ est, lui aussi, un point fixe de $g$ : $b = a$.`
], r`Le même argument vaut pour $f^p$. Il sert pour les équations intégrales de Volterra.`),
() => preuve('un sous-espace fermé d\'un espace de Banach est complet', r`Soit $F$ un sous-espace vectoriel fermé d'un espace de Banach $E$. On veut démontrer que $F$ est complet.`, [
r`Soit $(x_n)$ une suite de Cauchy d'éléments de $F$.`,
r`C'est aussi une suite de Cauchy de $E$, car la norme est la même.`,
r`$E$ est complet : cette suite converge donc vers un vecteur $x \in E$.`,
r`Cette limite $x$ est limite d'éléments de $F$, qui est fermé. Donc $x \in F$, et la suite converge dans $F$.`
], r`La réciproque est vraie : un sous-espace complet est fermé.`)
])();
const ordreBanB = () => pick([
() => preuve('les fonctions continues sur un segment forment un espace complet', r`Soit $(f_n)$ une suite de Cauchy de $\mathcal{C}([a ; b])$ pour $\|\cdot\|_\infty$. On veut démontrer qu'elle converge dans cet espace.`, [
r`Pour chaque $t$, $|f_p(t) - f_q(t)| \le \|f_p - f_q\|_\infty$ : la suite de nombres $(f_n(t))_n$ est de Cauchy.`,
r`Elle converge donc dans $\mathbb{K}$, qui est complet. On note $f(t)$ sa limite.`,
r`Soit $\varepsilon > 0$ et $N$ tel que $\|f_p - f_q\|_\infty \le \varepsilon$ pour $p, q \ge N$. On fixe $t$ et $p$, et l'on fait tendre $q$ vers $+\infty$ : $|f_p(t) - f(t)| \le \varepsilon$.`,
r`Le rang $N$ ne dépend pas de $t$ : cette inégalité donne $\|f_p - f\|_\infty \le \varepsilon$ pour $p \ge N$. La convergence est uniforme.`,
r`Une limite uniforme de fonctions continues est continue : $f$ est dans l'espace, et $f_n \to f$.`
], r`Trois temps : un candidat, la convergence pour la norme, l'appartenance à l'espace.`),
() => preuve('existence du projeté sur un convexe fermé', r`Soit $C$ une partie convexe, fermée et non vide d'un espace de Hilbert, et $x$ un vecteur. On pose $\delta = d(x, C)$. On veut démontrer qu'il existe $p \in C$ tel que $\|x - p\| = \delta$.`, [
r`Par définition de $\delta$, il existe une suite $(c_n)$ de $C$ telle que $\|x - c_n\| \to \delta$.`,
r`On applique l'identité du parallélogramme aux vecteurs $x - c_n$ et $x - c_m$ : $\|c_n - c_m\|^2 = 2\|x - c_n\|^2 + 2\|x - c_m\|^2 - 4\left\|x - \dfrac{c_n + c_m}{2}\right\|^2$.`,
r`Dans cette égalité, le milieu $\dfrac{c_n + c_m}{2}$ est dans $C$ par convexité : le dernier carré est supérieur ou égal à $\delta^2$.`,
r`Donc $\|c_n - c_m\|^2 \le 2\|x - c_n\|^2 + 2\|x - c_m\|^2 - 4\delta^2$, qui tend vers $0$ quand $n$ et $m$ tendent vers $+\infty$ : $(c_n)$ est de Cauchy.`,
r`L'espace est complet et $C$ est fermé : la suite converge vers un $p \in C$, et $\|x - p\| = \lim \|x - c_n\| = \delta$.`
], r`Chaque hypothèse a sa place : convexe pour le milieu, complet et fermé pour la limite.`),
() => preuve('une série absolument convergente converge', r`Soit $E$ un espace de Banach et $(x_n)$ une suite de $E$ telle que $\sum \|x_n\|$ converge. On veut démontrer que $\sum x_n$ converge. On note $S_n = x_0 + \dots + x_n$.`, [
r`Soit $p < q$. Par l'inégalité triangulaire, $\|S_q - S_p\| \le \displaystyle\sum_{k=p+1}^{q} \|x_k\|$.`,
r`Cette somme est majorée par le reste $R_p = \displaystyle\sum_{k > p} \|x_k\|$ de la série convergente $\sum \|x_n\|$.`,
r`Ce reste $R_p$ tend vers $0$ quand $p$ tend vers $+\infty$ : la suite $(S_n)$ est de Cauchy.`,
r`Puisque $(S_n)$ est de Cauchy et que $E$ est complet, elle converge : c'est la convergence de $\sum x_n$.`
], r`La réciproque est vraie aussi : si toute série absolument convergente converge, l'espace est complet.`),
() => preuve('théorème de représentation de Riesz', r`Soit $H$ un espace de Hilbert réel et $\varphi \neq 0$ une forme linéaire continue. On veut trouver $y \in H$ tel que $\varphi(x) = \langle x, y \rangle$ pour tout $x$.`, [
r`$N = \text{Ker}\,\varphi$ est un sous-espace fermé, car $\varphi$ est continue. Il est différent de $H$, car $\varphi \neq 0$.`,
r`On a donc $H = N \oplus N^\perp$ avec $N^\perp \neq \{0\}$ : on choisit $z \in N^\perp$ de norme $1$. Alors $\varphi(z) \neq 0$.`,
r`Pour $x \in H$, le vecteur $w = x - \dfrac{\varphi(x)}{\varphi(z)}z$ vérifie $\varphi(w) = 0$ : il est dans $N$.`,
r`Ce vecteur $w$ est donc orthogonal à $z$ : $\langle x, z \rangle - \dfrac{\varphi(x)}{\varphi(z)} = 0$.`,
r`On obtient $\varphi(x) = \varphi(z)\langle x, z \rangle = \langle x, y \rangle$ avec $y = \varphi(z)z$.`
], r`La continuité de $\varphi$ sert à la première étape : elle rend le noyau fermé, ce qui permet de projeter.`)
])();
const BAN_ERREURS = [
{ intro: r`Un étudiant étudie $f(x) = x + \dfrac{1}{x}$ sur $X = [1 ; +\infty[$, à valeurs dans $X$.`,
l: [r`Pour $x \neq y$ dans $X$, $|f(x) - f(y)| = |x - y|\left(1 - \dfrac{1}{xy}\right)$.`, r`Donc $|f(x) - f(y)| < |x - y|$ dès que $x \neq y$.`, r`$f$ est donc contractante sur $X$, qui est complet.`, r`Par le théorème de Picard, $f$ a un unique point fixe.`],
f: 3, p: r`« Contractante » demande une constante $k < 1$ valable pour tous les couples. Ici, le facteur $1 - \dfrac{1}{xy}$ est aussi proche de $1$ que l'on veut.`, c: r`$f(x) = x$ donnerait $\dfrac{1}{x} = 0$ : $f$ n'a aucun point fixe.`,
i: r`Résous directement l'équation $f(x) = x$.`, i2: r`Quelle est la borne supérieure de $1 - \dfrac{1}{xy}$ sur $X$ ?` },
{ intro: r`Un étudiant étudie $f(x) = \dfrac{x}{2}$ sur $X = {]0 ; 1]}$, à valeurs dans $X$.`,
l: [r`$|f(x) - f(y)| = \dfrac{1}{2}|x - y|$, donc $f$ est contractante.`, r`$X$ est une partie bornée de $\mathbb{R}$, donc $X$ est complet.`, r`Par le théorème de Picard, $f$ a un unique point fixe dans $X$.`],
f: 2, p: r`Une partie de $\mathbb{R}$ est complète si et seulement si elle est **fermée**. $]0 ; 1]$ ne l'est pas : $\left(\dfrac{1}{n}\right)$ y est de Cauchy sans y converger.`, c: r`La seule solution réelle de $\dfrac{x}{2} = x$ est $0$, qui n'est pas dans $X$ : $f$ n'a pas de point fixe dans $X$.`,
i: r`Résous l'équation $f(x) = x$.`, i2: r`Quelles sont les parties complètes de $\mathbb{R}$ ?` },
{ intro: r`Un étudiant étudie le sous-espace $P$ des fonctions polynomiales de $E = \mathcal{C}([0 ; 1])$, muni de $\|\cdot\|_\infty$.`,
l: [r`$E$ est complet pour $\|\cdot\|_\infty$.`, r`$P$ est un sous-espace vectoriel de $E$.`, r`Un sous-espace d'un espace complet est complet, donc $P$ est complet.`, r`La suite de Cauchy $p_n(t) = \displaystyle\sum_{k=0}^n \dfrac{t^k}{k!}$ a donc sa limite dans $P$.`],
f: 3, p: r`Il manque une hypothèse : un sous-espace d'un espace de Banach est complet si et seulement s'il est **fermé**.`, c: r`$(p_n)$ converge uniformément vers la fonction exponentielle, qui n'est pas polynomiale. Donc $P$ n'est pas fermé dans $E$, et il n'est pas complet.`,
i: r`Vers quelle fonction la suite $(p_n)$ converge-t-elle ?`, i2: r`À quelle condition un sous-espace d'un espace complet est-il complet ?` },
{ intro: r`Dans $\mathbb{R}^2$ euclidien, un étudiant cherche le point du cercle unité $C$ le plus proche de l'origine $O$.`,
l: [r`$C$ est une partie fermée et non vide de $\mathbb{R}^2$, qui est un espace de Hilbert.`, r`D'après le théorème de projection, il existe un unique point $p$ de $C$ à distance minimale de $O$.`, r`Comme $p \in C$, cette distance minimale est $1$.`, r`$p$ est donc le seul point de $C$ à distance $1$ de $O$.`],
f: 2, p: r`Le théorème de projection demande que $C$ soit **convexe**. Un cercle ne l'est pas : le milieu de deux points du cercle est à l'intérieur.`, c: r`Tous les points du cercle sont à distance $1$ de $O$. Le minimum existe, mais il est atteint partout.`,
i: r`Quels sont les points de $C$ à distance $1$ de $O$ ?`, i2: r`Récite les trois adjectifs du théorème de projection.` },
{ intro: r`Un étudiant étudie l'espace métrique $E = \mathbb{Q}$, avec la distance usuelle.`,
l: [r`$\mathbb{Q}$ est dénombrable : c'est la réunion d'une suite de singletons.`, r`Chaque singleton est un fermé d'intérieur vide de $\mathbb{Q}$.`, r`D'après le théorème de Baire, leur réunion est d'intérieur vide dans $\mathbb{Q}$.`, r`$\mathbb{Q}$ est donc d'intérieur vide dans lui-même.`],
f: 3, p: r`Le théorème de Baire suppose que l'espace est **complet**. $\mathbb{Q}$ ne l'est pas.`, c: r`$\mathbb{Q}$ est ouvert dans lui-même : son intérieur est $\mathbb{Q}$. Le raisonnement montre plutôt, par l'absurde, que $\mathbb{Q}$ n'est pas complet.`,
i: r`Un espace est toujours ouvert dans lui-même : la conclusion est absurde.`, i2: r`Quelle est l'hypothèse sur l'espace dans le théorème de Baire ?` },
{ intro: r`Dans $\ell^2$, un étudiant étudie le sous-espace $F$ des suites qui n'ont qu'un nombre fini de termes non nuls.`,
l: [r`Pour tout $n$, la suite $e_n$, qui vaut $1$ au rang $n$ et $0$ ailleurs, est dans $F$.`, r`Si $x \in F^\perp$, alors $x_n = \langle x, e_n \rangle = 0$ pour tout $n$. Donc $F^\perp = \{0\}$.`, r`$\ell^2$ est un espace de Hilbert, donc $\ell^2 = F \oplus F^\perp$.`, r`On en déduit $F = \ell^2$.`],
f: 3, p: r`Cette décomposition demande que $F$ soit **fermé**. Ici, $F$ est dense et différent de $\ell^2$ : il n'est pas fermé.`, c: r`La suite $\left(\dfrac{1}{n + 1}\right)$ est dans $\ell^2$, mais pas dans $F$. De $F^\perp = \{0\}$, on déduit seulement que $F$ est dense.`,
i: r`La suite $\left(\dfrac{1}{n + 1}\right)$ est-elle dans $\ell^2$ ? dans $F$ ?`, i2: r`Quelle hypothèse sur $F$ faut-il pour projeter tout vecteur sur $F$ ?` }
];
const erreurBan = () => erreur('complétude et point fixe', 'Repérer une hypothèse non vérifiée', pick(BAN_ERREURS));
const equationIntegrale = () => {
let p, q; const c = rnd(1, 6) * pick([1, 1, -1]); do { p = rnd(-5, 5); q = rnd(1, 4); } while (!p || pgcd(p, q) > 1 || Math.abs(p) >= 2 * q);
const S = [3 * p * c, 2 * (3 * q - p)], l = ff(p, q);
return exo({
title: 'Résoudre une équation intégrale à noyau produit', skill: 'Combiner point fixe et calcul explicite',
statement: r`On cherche les fonctions continues $f$ sur $[0 ; 1]$ telles que, pour tout $x \in [0 ; 1]$ :

$f(x) = ${c} ${p < 0 ? '-' : '+'} ${Math.abs(p) === q ? '' : ff(Math.abs(p), q)}${I01} x\,t\,f(t)\,dt$.

**L'unique solution est de la forme $f(x) = ${c} + sx$. Quelle est la valeur de $s$ ?**`,
answer: qa(...S), placeholder: 'Une fraction',
hint1: r`Sors $x$ de l'intégrale : il reste une constante. Quelle équation $s$ doit-il vérifier ?`, hint2: r`$s = ${l === '1' ? '' : l === '-1' ? '-' : l}${I01} t(${c} + st)\,dt$ : c'est une équation du premier degré en $s$.`,
solution: r`**Existence et unicité.** Le second membre définit une application $T$ de $\mathcal{C}([0 ; 1])$ dans lui-même, avec $\|T(f) - T(g)\|_\infty \le ${ff(Math.abs(p), q)} \times ${I01} t\,dt \times \|f - g\|_\infty = ${ff(Math.abs(p), 2 * q)}\,\|f - g\|_\infty$. Elle est contractante et l'espace est complet : il y a une seule solution.

**Forme.** On sort $x$ de l'intégrale : $f(x) = ${c} + sx$ avec $s = ${l === '1' ? '' : l === '-1' ? '-' : l}${I01} t\,f(t)\,dt$.

**Équation.** $${I01} t(${c} + st)\,dt = ${ff(c, 2)} + \dfrac{s}{3}$. Donc $s = ${l === '1' ? '' : l === '-1' ? '-' : l}\left(${ff(c, 2)} + \dfrac{s}{3}\right)$.

On isole $s$ : $s\left(1 ${p < 0 ? '+' : '-'} ${ff(Math.abs(p), 3 * q)}\right) = ${ff(p * c, 2 * q)}$, d'où $s = ${ff(...S)}$.`
});
};
const distanceNoyau = () => {
let a, b, u, v, F, N; do { a = rnd(-3, 3); b = rnd(-3, 3); u = rnd(-4, 4); v = rnd(-4, 4); F = 2 * a * u + 3 * (a * v + b * u) + 6 * b * v; N = a * a + 3 * a * b + 3 * b * b; } while (!a || !F || !u);
const R = [F * F, 12 * N], y = poly([a, b], 't'), g = poly([u, v], 't'), co = !/ /.test(y);
return exo({
title: 'Distance au noyau d\'une forme linéaire', skill: 'Calculer une distance avec le vecteur orthogonal',
statement: r`Dans $H = L^2([0 ; 1])$ réel, avec $\langle f, g \rangle = ${I01} f(t)g(t)\,dt$, soit $\varphi(f) = ${I01} ${co ? y : `(${y})`}f(t)\,dt$ et $g(t) = ${g}$.

**Calculer $d(g, \text{Ker}\,\varphi)^2$.**`,
answer: qa(...R), placeholder: 'Une fraction',
hint1: r`$\varphi(f) = \langle f, y \rangle$ avec $y(t) = ${y}$. Que représente $y$ par rapport à $\text{Ker}\,\varphi$ ?`, hint2: r`$\text{Ker}\,\varphi$ est l'orthogonal de la droite engendrée par $y$. La distance est la longueur du projeté de $g$ sur cette droite : $\dfrac{|\langle g, y \rangle|}{\|y\|}$.`,
solution: r`$\varphi(f) = \langle f, y \rangle$ avec $y(t) = ${y}$, donc $\text{Ker}\,\varphi = y^\perp$, sous-espace fermé. La partie de $g$ orthogonale à $\text{Ker}\,\varphi$ est son projeté sur la droite engendrée par $y$ :

$d(g, \text{Ker}\,\varphi)^2 = \dfrac{\langle g, y \rangle^2}{\|y\|^2}$.

**Produit scalaire.** $\langle g, y \rangle = ${I01} (${poly([a * u, a * v + b * u, b * v], 't')})\,dt = ${ff(F, 6)}$.

**Norme.** $\|y\|^2 = ${I01} (${poly([a * a, 2 * a * b, b * b], 't')})\,dt = ${ff(N, 3)}$.

**Résultat.** $d(g, \text{Ker}\,\varphi)^2 = ${ff(F * F, 36)} \div ${ff(N, 3)} = ${ff(...R)}$.`
});
};
const itereeContractante = () => {
let L, a; do { L = rnd(1, 6); a = rnd(1, 4); } while (L * a < 2 || L * a > 7);
const M = L * a; let p = 1, v = M; while (v >= 1) { p++; v = v * M / p; }
const kl = L === 1 ? '' : L;
return exo({
title: 'Première itérée contractante d\'un opérateur de Volterra', skill: 'Appliquer le point fixe à une itérée',
statement: r`Sur $E = \mathcal{C}([0 ; ${a}], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $T(f)(x) = 1 + ${kl}\displaystyle\int_0^x f(t)\,dt$.

On montre par récurrence que, pour tous $f, g \in E$ et tout $x \in [0 ; ${a}]$ : $|T^p(f)(x) - T^p(g)(x)| \le \dfrac{${L === 1 ? 'x' : `(${L}x)`}^p}{p!}\,\|f - g\|_\infty$, et cette majoration est la meilleure possible.

**Quel est le plus petit entier $p \ge 1$ tel que $T^p$ soit contractante ?**`,
answer: String(p), placeholder: 'Un entier',
hint1: r`Prends la borne supérieure sur $x$ : quelle est la meilleure constante de Lipschitz de $T^p$ ?`, hint2: r`On cherche le premier $p$ tel que $\dfrac{${M}^p}{p!} < 1$, c'est-à-dire $${M}^p < p!$.`,
solution: r`Le majorant est maximal pour $x = ${a}$ : la meilleure constante de Lipschitz de $T^p$ est $\dfrac{${M}^p}{p!}$.

On compare $${M}^p$ et $p!$ :

${suite(Math.max(1, p - 2), p).map((k) => `• $p = ${k}$ : $${M}^${k > 9 ? `{${k}}` : k} = ${String(M ** k).replace(/\B(?=(\d{3})+(?!\d))/g, r`\,`)}$ et $${k}! = ${String(fact(k)).replace(/\B(?=(\d{3})+(?!\d))/g, r`\,`)}$ ${k < p ? ';' : '.'}`).join('\n\n')}

Pour les $p$ plus petits, la constante est aussi supérieure à $1$ : elle ne diminue pas tant que $p \le ${M}$, puis elle diminue. Le premier entier qui convient est $p = ${p}$.

**Conséquence.** $E$ est complet et $T^{${p}}$ est contractante : $T$ a un unique point fixe, bien qu'elle ne soit pas contractante. C'est la solution de $f' = ${kl}f$, $f(0) = 1$, c'est-à-dire $f(x) = e^{${kl}x}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-BAN'(tier) {
return tire(tier, {
1: [projectionConvexe, parallelogramme, rieszSuite],
2: [projectionConstantes, contractionNorme, hypothesesPicard, serieNeumann],
3: [parametreOperateur, projectionAffine, choisirTheoreme, jugerBan, manqueBan, ordreBanA, erreurBan],
4: [equationIntegrale, distanceNoyau, itereeContractante, ordreBanB]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-BAN"] = "5b0c22";
