// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const inp = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
const F = (n, d) => `$${U.frac(n, d)}$`;
const sup = (e) => (e === 1 ? '' : `^{${e}}`);
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const NORMS = {
1: { tex: r`\|\cdot\|_1`, dual: (a) => Math.max(...a.map(Math.abs)), why: r`\max_i |a_i|` },
2: { tex: r`\|\cdot\|_2`, dual: (a) => Math.round(Math.sqrt(a.reduce((s, x) => s + x * x, 0))), why: r`\sqrt{a_1^2 + a_2^2 + a_3^2}` },
3: { tex: r`\|\cdot\|_\infty`, dual: (a) => a.reduce((s, x) => s + Math.abs(x), 0), why: r`|a_1| + |a_2| + |a_3|` }
};
const QUADS = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 4, 4]];
const vector = (p) => (p === 2 ? U.shuffleArray(pick(QUADS)).map((x) => pick([-1, 1]) * x) : [NZ(-6, 6), NZ(-6, 6), NZ(-6, 6)]);
const form = (a) => U.poly(a.map((c, i) => [c, `x_${i + 1}`]));
const DEDICATED = {
'agreg-13'(t, id) {
const fam = {
forme() {
const p = pick([1, 2, 3]), a = vector(p), N = NORMS[p], v = N.dual(a);
const abs = a.map(Math.abs);
const all = [NORMS[1].dual(a), NORMS[3].dual(a), Math.abs(a[0] + a[1] + a[2])];
return ask(id, t, 'Norme d\'une forme linéaire en dimension finie', 'Calculer une norme subordonnée',
r`$\mathbb{R}^3$ est muni de la norme $${N.tex}$. Quelle est la norme de la forme linéaire $\varphi(x) = ${form(a)}$ ?`,
`$${v}$`, all.concat([v + 1, Math.min(...abs)]).map((x) => `$${x}$`),
r`Majorez $|\varphi(x)|$ en fonction de $\|x\|$, puis cherchez un vecteur qui réalise l'égalité.`,
p === 2 ? r`Utilisez l'inégalité de Cauchy-Schwarz et son cas d'égalité.` : p === 1 ? r`La boule unité de $\|\cdot\|_1$ a pour sommets les vecteurs $\pm e_i$ : que valent $|\varphi(e_i)|$ ?` : r`La boule unité de $\|\cdot\|_\infty$ a pour sommets les vecteurs à coordonnées $\pm 1$.`,
r`Pour $\varphi(x) = a_1x_1 + a_2x_2 + a_3x_3$, on a $\|\varphi\| = ${N.why}$, soit $${v}$ ici. ${p === 2 ? r`C'est l'inégalité de Cauchy-Schwarz, avec égalité pour $x = a$.` : p === 1 ? r`En effet $|\varphi(x)| \leq \max|a_i| \sum|x_i|$, avec égalité pour le vecteur de base $e_i$ où $|a_i|$ est maximal.` : r`En effet $|\varphi(x)| \leq \left(\sum|a_i|\right)\|x\|_\infty$, avec égalité pour le vecteur dont les coordonnées sont les signes des $a_i$.`}`, v);
},
matrice() {
const n = R(2, 3), m = R(2, 3), inf = Math.random() < 0.5;
const A = Array.from({ length: n }, () => Array.from({ length: m }, () => R(-6, 6)));
const rows = A.map((l) => l.reduce((s, x) => s + Math.abs(x), 0));
const cols = A[0].map((_, j) => A.reduce((s, l) => s + Math.abs(l[j]), 0));
const v = inf ? Math.max(...rows) : Math.max(...cols);
if (v === 0) return fam.matrice();
const s = inf ? r`\|\cdot\|_\infty` : r`\|\cdot\|_1`;
return ask(id, t, 'Norme subordonnée d\'une matrice', 'Calculer une norme subordonnée',
r`$\mathbb{R}^{${m}}$ et $\mathbb{R}^{${n}}$ sont munis de la norme $${s}$. Quelle est la norme subordonnée de $A = ${mat(A)}$ ?`,
`$${v}$`, [Math.max(...rows), Math.max(...cols), Math.max(...A.flat().map(Math.abs)), v + 1, A.flat().reduce((x, y) => x + Math.abs(y), 0)].map((x) => `$${x}$`),
r`Pour cette norme, faut-il sommer les valeurs absolues par lignes ou par colonnes ?`,
inf ? r`$|(Ax)_i| \leq \sum_j |a_{ij}|\,\|x\|_\infty$ : c'est la plus grande somme par ligne.` : r`$\|Ax\|_1 \leq \sum_j |x_j|\,\|C_j\|_1$, où $C_j$ est la $j$-ième colonne.`,
inf ? r`La norme subordonnée à $\|\cdot\|_\infty$ est le maximum des sommes de valeurs absolues par **ligne** : ces sommes sont $${rows.join(' ; ')}$, donc $\|A\| = ${v}$. Elle est atteinte sur un vecteur de coordonnées $\pm 1$ choisies selon les signes de la ligne correspondante.` : r`La norme subordonnée à $\|\cdot\|_1$ est le maximum des sommes de valeurs absolues par **colonne** : ces sommes sont $${cols.join(' ; ')}$, donc $\|A\| = ${v}$. Elle est atteinte sur le vecteur de base correspondant.`, v);
},
poids() {
const m = R(1, 5), L = R(1, 3), n = R(1, Math.max(1, m * L - 1));
if (n >= m * L) return fam.poids();
const g = U.polyX([m, -n], 't'), un = Math.random() < 0.35;
if (un) {
const v = Math.max(n, m * L - n);
return ask(id, t, 'Norme d\'une forme linéaire définie par un poids', 'Calculer une norme subordonnée',
r`Sur $\mathcal{C}([0 ; ${L}], \mathbb{R})$ muni de la norme $\|f\|_1 = \int_0^{${L}} |f(t)|\,dt$, soit $\varphi(f) = \displaystyle\int_0^{${L}} (${g})f(t)\,dt$. Quelle est la norme de $\varphi$ ?`,
`$${v}$`, [[F(n * n + (m * L - n) * (m * L - n), 2 * m), r`C'est $\int_0^{${L}}|g|$, où $g$ est le poids : ce serait la norme de $\varphi$ si l'espace était muni de la norme uniforme.`],
[F(Math.abs(m * L * L - 2 * n * L), 2), r`C'est $|\varphi(1)|$, la valeur en une seule fonction, dont la norme $\|1\|_1$ vaut $${L}$. Cherchez plutôt la borne supérieure de $|\varphi(f)|$ quand $\|f\|_1 = 1$.`],
[`$${m * L}$`, r`C'est l'écart entre les valeurs du poids aux deux extrémités. Cherchez plutôt où sa valeur absolue est maximale.`],
[`$${m * L + n}$`, r`C'est une majoration trop grossière du poids, $${m * L} + ${n}$ : cette valeur est-elle atteinte sur $[0 ; ${L}]$ ?`]],
r`Pour la norme $\|\cdot\|_1$, comparez $|\varphi(f)|$ à $\max|g| \times \|f\|_1$, où $g$ est le poids.`,
r`Testez $\varphi$ sur des fonctions positives d'intégrale $1$ concentrées près d'un point où $|g|$ est maximal.`,
r`$|\varphi(f)| \leq \max_{[0 ; ${L}]}|g|\,\|f\|_1$ avec $g(t) = ${g}$. Des fonctions continues positives, d'intégrale $1$, concentrées près d'un point où $|g|$ est maximal montrent que cette constante est optimale. Comme $g$ est affine, avec $g(0) = ${-n}$ et $g(${L}) = ${m * L - n}$, la norme vaut $${v}$.`, v);
}
const N = n * n + (m * L - n) * (m * L - n);
return ask(id, t, 'Norme d\'une forme linéaire définie par un poids', 'Calculer une norme subordonnée',
r`Sur $\mathcal{C}([0 ; ${L}], \mathbb{R})$ muni de la norme uniforme, soit $\varphi(f) = \displaystyle\int_0^{${L}} (${g})f(t)\,dt$. Quelle est la norme de $\varphi$ ?`,
F(N, 2 * m), [[F(Math.abs(m * L * L - 2 * n * L), 2), r`C'est $|\varphi(1)|$. Le poids change de signe : une fonction qui change de signe en même temps que lui donne davantage.`],
[`$${Math.max(n, m * L - n)}$`, r`C'est le maximum de la valeur absolue du poids : ce serait la norme de $\varphi$ si l'espace était muni de $\|\cdot\|_1$.`],
[F(m * L * L + 2 * n * L, 2), r`C'est $\int_0^{${L}}(${U.polyX([m, n], 't')})\,dt$ : cette majoration est trop grossière, car $|${g}| < ${U.polyX([m, n], 't')}$ dès que $t > 0$.`],
[`$${m * L}$`, r`C'est l'écart entre les valeurs du poids aux deux extrémités. Pour la norme uniforme, c'est une intégrale qu'il faut calculer.`]],
r`La norme est $\int_0^{${L}} |${g}|\,dt$ : où le poids change-t-il de signe ?`,
r`Le poids s'annule en $t = ${U.frac(n, m)}$ : calculez l'aire de deux triangles.`,
r`$\|\varphi\| = \int_0^{${L}} |${g}|\,dt$ : on approche le signe du poids par des fonctions continues. Le poids s'annule en $${U.frac(n, m)}$. Les deux triangles ont pour aires $\frac12 \times ${U.frac(n, m)} \times ${n} = ${U.frac(n * n, 2 * m)}$ et $\frac12 \times ${U.frac(m * L - n, m)} \times ${m * L - n} = ${U.frac((m * L - n) * (m * L - n), 2 * m)}$. La norme vaut $${U.frac(N, 2 * m)}$ ; elle n'est pas atteinte.`, inp(N, 2 * m));
},
constantes() {
const a = R(-2, 2), L = R(1, 4), p = NZ(-5, 5), q = R(-6, 6);
const N = p * p * L * L * L;
return ask(id, t, 'Distance quadratique aux constantes', 'Calculer une distance par projection orthogonale',
r`Calculez $\displaystyle\min_{b \in \mathbb{R}} \int_{${a}}^{${a + L}} (${U.polyX([p, q], 't')} - b)^2\,dt$.`,
F(N, 12), [F(N, 3), F(N, 4), F(N * L, 12), F(p * p * L * L, 12)],
r`C'est le carré d'une distance à la droite des fonctions constantes, pour le produit scalaire $\int fg$.`,
r`La meilleure constante est la valeur moyenne de la fonction sur l'intervalle.`,
r`Le projeté de $f(t) = ${U.polyX([p, q], 't')}$ sur les constantes est sa valeur moyenne, égale à $f(c)$ où $c = ${U.frac(2 * a + L, 2)}$ est le milieu de l'intervalle. Alors $f(t) - f(c) = ${U.coefStr(p, 2 * a + L === 0 ? 't' : `(t ${2 * a + L < 0 ? '+' : '-'} ${U.frac(Math.abs(2 * a + L), 2)})`)}$, et l'intégrale de son carré est $${p * p} \times \frac{${L}^3}{12} = ${U.frac(N, 12)}$.`, inp(N, 12));
},
affines() {
const u = R(-2, 1), L = R(1, 3), p = NZ(-6, 6), q = R(-5, 5), s = R(-5, 5);
const N = p * p * Math.pow(L, 5);
return ask(id, t, 'Distance quadratique aux fonctions affines', 'Calculer une distance par projection orthogonale',
r`Calculez $\displaystyle\min_{(a, b) \in \mathbb{R}^2} \int_{${u}}^{${u + L}} (${U.polyX([p, q, s], 't')} - at - b)^2\,dt$.`,
F(N, 180), [F(N, 80), F(N, 45), F(p * p * L * L * L, 12), F(N, 5)],
r`Les termes de degré au plus $1$ sont absorbés par $at + b$ : seule la partie en $t^2$ compte.`,
r`Centrez l'intervalle : avec $h$ la demi-longueur, le polynôme unitaire de degré $2$ orthogonal aux fonctions affines sur $[-h ; h]$ est $x^2 - \frac{h^2}{3}$.`,
r`La distance au carré est $${p * p}$ fois celle de $t^2$ aux fonctions affines. Avec $x = t - c$, où $c$ est le milieu et $h = ${U.frac(L, 2)}$ la demi-longueur, l'écart minimal est $x^2 - \frac{h^2}{3}$, et $\int_{-h}^{h}\left(x^2 - \frac{h^2}{3}\right)^2dx = \frac{2h^5}{5} - \frac{4h^5}{9} + \frac{2h^5}{9} = \frac{8h^5}{45}$. Le minimum vaut $${p * p} \times \frac{8}{45} \times ${L === 2 ? '1' : r`\left(${U.frac(L, 2)}\right)^5`} = ${U.frac(N, 180)}$.`, inp(N, 180));
},
hyperplan() {
const p = pick([1, 2, 3]), a = vector(p), N = NORMS[p], x = [R(-4, 4), R(-4, 4), R(-4, 4)];
const c = R(-9, 9), num = Math.abs(a[0] * x[0] + a[1] * x[1] + a[2] * x[2] - c), v = N.dual(a);
if (num === 0) return fam.hyperplan();
return ask(id, t, 'Distance à un hyperplan', 'Relier norme d\'une forme linéaire et distance',
r`$\mathbb{R}^3$ est muni de la norme $${N.tex}$. Quelle est la distance du point $M = (${x.join(' ; ')})$ au plan d'équation $${form(a)} = ${c}$ ?`,
F(num, v), [F(num, NORMS[1].dual(a)), F(num, NORMS[3].dual(a)), `$${num}$`, F(num, v + 1)],
r`Si $\varphi$ est une forme linéaire continue non nulle, la distance de $M$ à $\{\varphi = c\}$ est $\frac{|\varphi(M) - c|}{\|\varphi\|}$.`,
r`La norme de $\varphi$ dépend de la norme choisie sur $\mathbb{R}^3$ : ici, $\|\varphi\| = ${N.why}$.`,
r`Notons $\varphi(x) = ${form(a)}$. On a $|\varphi(M) - c| = ${num}$ et, pour cette norme, $\|\varphi\| = ${N.why} = ${v}$. Si $\varphi(h) = c - \varphi(M)$, alors $\|h\| \geq \frac{${num}}{${v}}$, avec égalité pour un $h$ bien choisi, car $\|\varphi\|$ est atteinte en dimension finie. La distance est $${U.frac(num, v)}$.`, inp(num, v));
},
orthogonal() {
const L = R(1, 4), w = Math.random() < 0.5, c = R(-3, 4);
if (w) {
const N = 10 * c * c - 12 * L * c + 3 * L * L;
return ask(id, t, 'Polynôme orthogonal de degré 2', 'Construire des polynômes orthogonaux',
r`$\mathbb{R}[X]$ est muni du produit scalaire $\langle P, Q\rangle = \displaystyle\int_0^{${L}} P(t)Q(t)\,t\,dt$. Soit $P_2$ le polynôme unitaire de degré $2$ orthogonal à $\mathbb{R}_1[X]$. Calculez $P_2(${c})$.`,
F(N, 10), [F(6 * c * c - 6 * L * c + L * L, 6), F(N + 10, 10), F(-N, 10), F(10 * c * c - 12 * L * c - 3 * L * L, 10)],
r`Cherchez $P_2 = X^2 + aX + b$ en écrivant deux conditions d'orthogonalité, à $1$ et à $X$.`,
r`Les moments sont $\int_0^{${L}} t^k \cdot t\,dt = \frac{${L}^{k+2}}{k + 2}$ : n'oubliez pas le poids $t$.`,
r`On écrit $P_2 = X^2 + aX + b$. L'orthogonalité à $1$ et à $X$ donne $\frac{${L}^4}{4} + a\frac{${L}^3}{3} + b\frac{${L}^2}{2} = 0$ et $\frac{${L}^5}{5} + a\frac{${L}^4}{4} + b\frac{${L}^3}{3} = 0$. On trouve $a = ${U.frac(-6 * L, 5)}$ et $b = ${U.frac(3 * L * L, 10)}$, d'où $P_2(${c}) = ${U.frac(N, 10)}$.`, inp(N, 10));
}
const u = R(-2, 2), M = 2 * u + L;
const N = 3 * (2 * c - M) * (2 * c - M) - L * L;
return ask(id, t, 'Polynôme orthogonal de degré 2', 'Construire des polynômes orthogonaux',
r`$\mathbb{R}[X]$ est muni du produit scalaire $\langle P, Q\rangle = \displaystyle\int_{${u}}^{${u + L}} P(t)Q(t)\,dt$. Soit $P_2$ le polynôme unitaire de degré $2$ orthogonal à $\mathbb{R}_1[X]$. Calculez $P_2(${c})$.`,
F(N, 12), [F(N + 2 * L * L, 12), F((2 * c - M) * (2 * c - M), 4), F(-N, 12), F(3 * c * c - 1, 3)],
r`Centrez l'intervalle : posez $x = t - m$, où $m$ est le milieu.`,
r`Sur $[-h ; h]$, le polynôme cherché est $x^2 - \frac{h^2}{3}$ : il est pair, donc orthogonal à $x$.`,
r`Soit $m = ${U.frac(M, 2)}$ le milieu et $h = ${U.frac(L, 2)}$ la demi-longueur. Le polynôme $(X - m)^2 - \beta$ est orthogonal à $X - m$ par parité, et à $1$ si $\beta = \frac{1}{2h}\int_{-h}^h x^2\,dx = \frac{h^2}{3} = ${U.frac(L * L, 12)}$. Donc $P_2(${c}) = \left(${U.frac(2 * c - M, 2)}\right)^2 - ${U.frac(L * L, 12)} = ${U.frac(N, 12)}$.`, inp(N, 12));
},
diagonal() {
const a = NZ(-6, 6), b = NZ(-9, 9), c = R(1, 4), d = R(1, 5);
const first = Math.abs(b) / d, lim = Math.abs(a) / c;
if (a * d === b * c) return fam.diagonal();
const top = first >= lim, N = top ? Math.abs(b) : Math.abs(a), D = top ? d : c;
return ask(id, t, 'Norme d\'un opérateur diagonal', 'Calculer une norme subordonnée',
r`Sur $\ell^2(\mathbb{N})$, soit $u$ l'opérateur défini par $(u(x))_n = \lambda_n x_n$, avec $\lambda_n = \dfrac{${U.polyX([a, b], 'n')}}{${U.polyX([c, d], 'n')}}$ pour $n \in \mathbb{N}$. Quelle est la norme de $u$ ?`,
F(N, D), [top ? [F(Math.abs(a), c), r`C'est la limite de $|\lambda_n|$. Comparez-la avec le premier coefficient.`] : [F(Math.abs(b), d), r`C'est $|\lambda_0|$. Comparez ce nombre avec la limite de $|\lambda_n|$.`],
[F(Math.abs(a + b), c + d), r`C'est $|\lambda_1|$ : la norme est la borne supérieure de tous les $|\lambda_n|$.`],
[F(Math.abs(a) + Math.abs(b), c + d), r`Vous avez ajouté des valeurs absolues au numérateur : $\lambda_1$ a pour module $\frac{|${a} ${U.formatSign(b)}|}{${c + d}}$. Et la norme tient compte de tous les $\lambda_n$.`],
[F(Math.abs(a) * d + Math.abs(b) * c, c * d), r`Vous avez ajouté $|\lambda_0|$ et la limite de $|\lambda_n|$ : la norme est une borne supérieure, et non une somme.`]],
r`La norme d'un opérateur diagonal est la borne supérieure des modules de ses coefficients.`,
r`La suite $(\lambda_n)$ est monotone : comparez $|\lambda_0|$ et la limite de $|\lambda_n|$.`,
r`$\|u\| = \sup_n|\lambda_n|$ : majoration immédiate, et $\|u(e_n)\| = |\lambda_n|$. La suite $(\lambda_n)$ est monotone, comprise entre $\lambda_0 = ${U.frac(b, d)}$ et sa limite $${U.frac(a, c)}$. La borne supérieure de $|\lambda_n|$ est donc le plus grand des modules de ces deux nombres : $\|u\| = ${U.frac(N, D)}$. ${top ? r`Elle est atteinte sur $e_0$.` : r`C'est la limite de $|\lambda_n|$ : elle n'est pas atteinte.`}`, inp(N, D));
}
};
const byTier = {
1: ['forme', 'matrice', 'diagonal'],
2: ['matrice', 'poids', 'hyperplan', 'constantes'],
3: ['poids', 'affines', 'hyperplan', 'orthogonal'],
4: ['orthogonal', 'affines', 'poids', 'diagonal']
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
'agreg-13': ['L3-BAN']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-13"] = "a050aa";
