// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_PAR(tier) {
const more = this._L23_more('L2PAR', tier);
if (more) return more;
if (tier === 1) {
const n = this.randInt(2, 5), a = this.randInt(1, 3), x0 = this.randInt(-3, 3);
const num = (a + x0) ** n - x0 ** n;
const at = this.coefStr(a, 't');
const ans = this.frac(num, a);
return this.makeMcq('L2-PAR', 1, 'Dérivation sous le signe intégrale',
'Appliquer le théorème de dérivation d\'une intégrale à paramètre',
`Soit $F(x) = \\int_0^1 (${at} + x)^${n} \\, dt$. Calculer $F'(${x0})$ en dérivant sous le signe intégrale.`,
`$F'(${x0}) = ${ans}$`,
[[this.frac(num, 1), `Une primitive en $t$ de $${this.pow(`(${at} + x)`, n - 1)}$ demande de diviser par le coefficient de $t$ : c'est cette division qui manque.`], [this.frac(n * num, a), `Le facteur $${n}$ venu de la dérivation se simplifie avec celui de la primitive en $t$ : ici, il est resté.`], ...(x0 === 0 ? [[this.frac(num, n * a), `Le facteur $${n}$ venu de la dérivation par rapport à $x$ a été oublié.`]] : []), [this.frac((a + x0) ** n, a), `Seule la borne $t = 1$ a été prise en compte. Que vaut la primitive en $t = 0$ ?`], [this.frac(-num, a), `Le signe est inversé : c'est la valeur de la primitive en $t = 1$ moins sa valeur en $t = 0$.`], [this.frac(n * (a + x0) ** (n - 1), 1), `C'est la dérivée de la fonction intégrée, prise en $t = 1$ : il reste à l'intégrer par rapport à $t$ sur $[0 ; 1]$.`], ...(num === 0 ? [[this.frac((a + x0) ** n + x0 ** n, a), `Les valeurs de la primitive aux deux bornes ont été ajoutées : il faut les soustraire.`]] : [])].map(([x, m]) => [`$F'(${x0}) = ${x}$`, m]),
`L'intégrande est de classe $\\mathcal{C}^1$ sur $[0 ; 1] \\times \\mathbb{R}$ : $F'(x) = \\int_0^1 ${n}${this.pow(`(${at} + x)`, n - 1)} \\, dt$.`,
`Une primitive en $t$ de $${this.pow(`(${at} + x)`, n - 1)}$ est $\\frac{(${at} + x)^${n}}{${n * a}}$.`,
`$F'(x) = ${a === 1 ? `\\left[(t + x)^${n}\\right]_0^1 = (1 + x)^${n} - x^${n}` : `\\left[\\frac{(${at} + x)^${n}}{${a}}\\right]_0^1 = \\frac{(${a} + x)^${n} - x^${n}}{${a}}`}$, donc $F'(${x0}) = ${ans}$.`
);
}
if (tier === 2) {
const a = this.randInt(0, 9), k = this.randInt(1, 2);
const sgn = k % 2 ? -1 : 1;
const fact = k === 1 ? 1 : 2;
const ans = this.frac(sgn * fact, (a + 1) ** (k + 1));
const ta = a === 0 ? '' : `${this.pow('t', a)} `;
const ln = k === 1 ? '\\ln t' : '(\\ln t)^2';
return this.makeMcq('L2-PAR', 2, 'Dérivées successives d\'une intégrale à paramètre',
'Dériver $F(x) = \\int_0^1 t^x \\, dt$ par rapport à $x$',
`Sachant que $F(x) = \\int_0^1 t^x \\, dt = \\frac{1}{x + 1}$ pour $x > -1$, calculer $\\int_0^1 ${ta}${ln} \\, dt$ en dérivant $F$ sous le signe intégrale.`,
`$\\int_0^1 ${ta}${ln} \\, dt = ${ans}$`,
[this.frac(-sgn * fact, (a + 1) ** (k + 1)), this.frac(sgn, (a + 1) ** k), this.frac(sgn * fact, (a + 1) ** k), this.frac(sgn * fact, (a + 2) ** (k + 1)), this.frac(sgn * fact * 2, (a + 1) ** (k + 1))].map((x) => `$\\int_0^1 ${ta}${ln} \\, dt = ${x}$`),
'$\\frac{\\partial}{\\partial x} t^x = t^x \\ln t$.',
`$F^{(${k})}(x) = \\int_0^1 t^x ${ln} \\, dt$ et $F^{(${k})}(x) = ${k === 1 ? '-\\frac{1}{(x + 1)^2}' : '\\frac{2}{(x + 1)^3}'}$.`,
`En dérivant ${k === 1 ? 'une fois' : 'deux fois'}, $\\int_0^1 t^x ${ln} \\, dt = ${k === 1 ? '-\\frac{1}{(x + 1)^2}' : '\\frac{2}{(x + 1)^3}'}$ ; pour $x = ${a}$ : $\\int_0^1 ${ta}${ln} \\, dt = ${ans}$.`
);
}
if (tier === 3) {
const a = this.randInt(1, 6), p = this.randInt(0, 5);
const numer = p === 0 ? String(a) : this.coefStr(a, this.pow('x', p));
const ans = this.frac(a, p + 1);
return this.makeMcq('L2-PAR', 3, 'Théorème de convergence dominée',
'Passer à la limite sous l\'intégrale',
`Calculer $L = \\lim_{n \\to +\\infty} \\int_0^1 \\frac{${numer}}{1 + x^n} \\, dx$.`,
`$L = ${ans}$`,
[[this.frac(a, 2 * (p + 1)), `Le facteur $\\frac{1}{2}$ est la limite de $\\frac{1}{1 + x^n}$ au seul point $x = 1$. Et pour $0 \\le x < 1$ ?`], [this.frac(a, p + 2), `Contrôler la primitive de $${this.pow('x', p)}$ en la dérivant : de combien l'exposant doit-il augmenter ?`], ['0', `$x^n$ tend bien vers $0$ sur $[0 ; 1[$, mais il est ajouté à $1$ au dénominateur : la fonction intégrée ne tend donc pas vers $0$.`], p === 0 ? [this.coefStr(a, '\\ln 2'), `C'est la valeur de l'intégrale pour $n = 1$. Vers quoi tend $x^n$ quand $n \\to +\\infty$, pour $0 \\le x < 1$ ?`] : [this.frac(a, p), `Pour une primitive de $${this.pow('x', p)}$, on divise par le nouvel exposant, pas par l'ancien.`], [String(a + 1), `Sur $[0 ; 1]$, la fonction intégrée reste comprise entre $0$ et $${a}$ : son intégrale peut-elle valoir $${a + 1}$ ?`]].map(([x, m]) => [`$L = ${x}$`, m]),
'Pour $x \\in [0 ; 1[$, $x^n \\to 0$ : étudie la limite simple de l\'intégrande.',
`Domination : $\\left|\\frac{${numer}}{1 + x^n}\\right| \\leq ${numer}$, intégrable sur $[0 ; 1]$.`,
`L'intégrande tend vers $${numer}$ pour $x \\in [0 ; 1[$ et vers $${this.frac(a, 2)}$ en $x = 1$ : il converge simplement vers une fonction continue par morceaux. Il est dominé par $${numer}$, intégrable et indépendant de $n$. La valeur au seul point $1$ ne change pas l'intégrale : par convergence dominée, $L = \\int_0^1 ${numer} \\, dx = ${ans}$.`
);
}
const fam = this.randChoice(['int', 'half', 'fact']);
if (fam === 'int') {
const n = this.randInt(2, 8);
const f = [1, 1, 1, 2, 6, 24, 120, 720, 5040][n];
return this.makeMcq('L2-PAR', 4, 'Fonction Gamma d\'Euler',
'Utiliser $\\Gamma(x + 1) = x\\Gamma(x)$',
`On rappelle $\\Gamma(x) = \\int_0^{+\\infty} t^{x-1} e^{-t} \\, dt$. Calculer $\\Gamma(${n})$.`,
`$\\Gamma(${n}) = ${f}$`,
[f * n, f * (n - 1) || 2, [1, 1, 2, 6, 24, 120, 720, 5040, 40320][n] / 2 + 1, n].map((x) => `$\\Gamma(${n}) = ${x}$`),
'$\\Gamma(1) = 1$ et, par intégration par parties, $\\Gamma(x + 1) = x\\Gamma(x)$.',
'Donc $\\Gamma(n) = (n - 1)!$ pour $n \\geq 1$ entier.',
`$\\Gamma(${n}) = ${n - 1}! = ${f}$.`
);
}
if (fam === 'half') {
const k = this.randInt(1, 4);
let num = 1;
for (let j = 1; j <= k; j++) num *= (2 * j - 1);
const den = 2 ** k;
const coef = (n, d) => { const f = this.frac(n, d); return f === '1' ? '' : f; };
const ans = `${coef(num, den)}\\sqrt{\\pi}`;
return this.makeMcq('L2-PAR', 4, 'Fonction Gamma aux demi-entiers',
'Utiliser $\\Gamma(x + 1) = x\\Gamma(x)$ et $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$',
`Sachant que $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$, calculer $\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right)$.`,
`$\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${ans}$`,
[[`${coef(num, den * 2)}\\sqrt{\\pi}`, `Un facteur $\\frac{1}{2}$ de trop : combien de fois faut-il appliquer $\\Gamma(x + 1) = x\\Gamma(x)$ pour descendre jusqu'à $\\frac{1}{2}$ ?`], [`${coef(num * (2 * k + 1), den * 2)}\\sqrt{\\pi}`, `C'est la valeur de $\\Gamma\\left(\\frac{${2 * k + 3}}{2}\\right)$. Dans $\\Gamma(x + 1) = x\\Gamma(x)$, le facteur est $x$, pas $x + 1$.`], [`${coef(num, 1)}\\sqrt{\\pi}`, `Les facteurs successifs sont des demi-entiers, pas des entiers : leurs dénominateurs ont été oubliés.`], [`${coef(num, den)}\\pi`, `Les facteurs sont justes, mais relire la valeur donnée de $\\Gamma\\left(\\frac{1}{2}\\right)$.`]].map(([x, m]) => [`$\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${x}$`, m]),
'$\\Gamma(x + 1) = x\\Gamma(x)$ pour $x > 0$.',
`Descends jusqu'à $\\Gamma\\left(\\frac{1}{2}\\right)$ : $\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${Array.from({ length: k }, (_, j) => `\\frac{${2 * (k - j) - 1}}{2}`).join(' \\times ')} \\times \\Gamma\\left(\\frac{1}{2}\\right)$.`,
`$\\Gamma\\left(\\frac{${2 * k + 1}}{2}\\right) = ${Array.from({ length: k }, (_, j) => `\\frac{${2 * (k - j) - 1}}{2}`).join(' \\times ')} \\sqrt{\\pi}${k === 1 ? '' : ` = ${ans}`}$.`
);
}
const n = this.randInt(2, 6), a = this.randInt(1, 3);
const f = [1, 1, 2, 6, 24, 120, 720][n];
const ans = this.frac(f, a ** (n + 1));
const ex = `e^{${this.coefStr(-a, 't')}}`;
return this.makeMcq('L2-PAR', 4, 'Intégrale se ramenant à la fonction Gamma',
'Changement de variable $u = at$ dans $\\Gamma(n + 1)$',
`Calculer $I = \\int_0^{+\\infty} t^${n} ${ex} \\, dt$ à l'aide de la fonction $\\Gamma$.`,
`$I = ${ans}$`,
[this.frac(f, a ** n), this.frac([1, 1, 2, 6, 24, 120, 720][n - 1], a ** (n + 1)), this.frac(f * 2, a ** (n + 1)), this.frac(f, (a + 1) ** (n + 1))].map((x) => `$I = ${x}$`),
'$\\Gamma(n + 1) = \\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.',
a === 1 ? 'Reconnais directement $\\Gamma(n + 1)$.' : `Pose $u = ${a}t$.`,
a === 1 ? `$I = \\Gamma(${n + 1}) = ${n}! = ${f}$.` : `Avec $u = ${a}t$ : $I = \\frac{1}{${a}^{${n + 1}}}\\Gamma(${n + 1}) = \\frac{${n}!}{${a ** (n + 1)}} = ${ans}$.`
);
},
generateL2_MUL(tier) {
const more = this._L23_more('L2MUL', tier);
if (more) return more;
if (tier === 1) {
let a, b, p, q;
do { a = this.randInt(1, 3); b = this.randInt(1, 3); p = this.randInt(0, 3); q = this.randInt(0, 3); } while (p + q === 0);
const integ = [p ? this.pow('x', p) : '', q ? this.pow('y', q) : ''].filter(Boolean).join(' ');
const num = a ** (p + 1) * b ** (q + 1), den = (p + 1) * (q + 1);
const ans = this.frac(num, den);
return this.makeMcq('L2-MUL', 1, 'Théorème de Fubini sur un rectangle',
'Séparer les variables dans une intégrale double',
`Calculer $I = \\iint_{[0 ; ${a}] \\times [0 ; ${b}]} ${integ} \\, dx \\, dy$.`,
`$I = ${ans}$`,
[[this.frac(num, (p + 2) * (q + 2)), 'Les primitives sont à revoir : en intégrant $t^k$, l\'exposant augmente de $1$, et c\'est ce nouvel exposant qui divise.'], [this.frac(a ** p * b ** q, 1), `C'est la valeur de la fonction au coin $(${a}, ${b})$ du rectangle : elle n'a pas été intégrée.`], [this.frac(num, p + q + 2), 'L\'intégrale double est ici un produit de deux intégrales simples : leurs dénominateurs se multiplient, ils ne s\'ajoutent pas.'], [this.frac(a ** (p + 1) * b ** (q + 1), 1), 'Les puissances sont justes, mais les dénominateurs des deux primitives ont été oubliés.'], [this.frac(num, 2 * den), 'D\'où vient le facteur $\\frac{1}{2}$ ? Le domaine est le rectangle entier, pas un triangle.']].map(([x, m]) => [`$I = ${x}$`, m]),
'Fubini : l\'intégrande est un produit $f(x)g(y)$, l\'intégrale double est le produit des intégrales simples.',
'$\\int_0^{c} t^k \\, dt = \\frac{c^{k+1}}{k + 1}$.',
`$I = \\left(\\int_0^{${a}} ${p ? this.pow('x', p) : '1'} \\, dx\\right)\\left(\\int_0^{${b}} ${q ? this.pow('y', q) : '1'} \\, dy\\right) = ${this.frac(a ** (p + 1), p + 1)} \\times ${this.frac(b ** (q + 1), q + 1)} = ${ans}$.`
);
}
if (tier === 2) {
let c, d;
do { c = this.randInt(-3, 4); d = this.randInt(-3, 4); } while (c === 0 || d === 0 || 2 * c + d === 0);
const a = this.randInt(1, 4);
const ans = this.frac((2 * c + d) * a ** 3, 6);
return this.makeMcq('L2-MUL', 2, 'Intégrale double sur un triangle',
'Appliquer Fubini sur un domaine non rectangulaire',
`Calculer $I = \\iint_{T} (${this.poly([[c, 'x'], [d, 'y']])}) \\, dx \\, dy$ où $T = \\{(x, y) \\in \\mathbb{R}^2 : 0 \\leq y \\leq x \\leq ${a}\\}$.`,
`$I = ${ans}$`,
[this.frac((c + d) * a ** 3, 3), this.frac((2 * c + d) * a ** 3, 3), this.frac((c + d) * a ** 3, 2), this.frac((2 * c + d) * a ** 2, 4), this.frac((c + 2 * d) * a ** 3, 6)].map((x) => `$I = ${x}$`),
`Pour $x \\in [0 ; ${a}]$ fixé, $y$ varie dans $[0 ; x]$.`,
`$I = \\int_0^{${a}} \\left(\\int_0^{x} (${this.poly([[c, 'x'], [d, 'y']])}) \\, dy\\right) dx$.`,
`$\\int_0^{x} (${this.poly([[c, 'x'], [d, 'y']])}) \\, dy = ${this.poly([[this.frac(2 * c + d, 2), 'x^2']])}$, puis $I = \\int_0^{${a}} ${this.poly([[this.frac(2 * c + d, 2), 'x^2']])} \\, dx = ${ans}$.`
);
}
if (tier === 3) {
const k = this.randInt(0, 2);
const ann = Math.random() < 0.4;
const R2 = this.randInt(1, 3), R1 = ann ? this.randInt(1, R2 - 1 || 1) : 0;
if (ann && R1 >= R2) return this.generateL2_MUL(3);
const e = 2 * k + 2;
const num = R2 ** e - R1 ** e;
const ans = this._L2_piCoef(num, k + 1);
const integ = k === 0 ? '1' : k === 1 ? '(x^2 + y^2)' : '(x^2 + y^2)^2';
const dom = ann ? `D = \\{(x, y) : ${R1 * R1} \\leq x^2 + y^2 \\leq ${R2 * R2}\\}` : `D = \\{(x, y) : x^2 + y^2 \\leq ${R2 * R2}\\}`;
return this.makeMcq('L2-MUL', 3, 'Passage en coordonnées polaires',
'Utiliser $dx \\, dy = r \\, dr \\, d\\theta$',
`Calculer $I = \\iint_{D} ${integ} \\, dx \\, dy$ où $${dom}$.`,
`$I = ${ans}$`,
[[this._L2_piCoef(2 * (R2 ** (e - 1) - R1 ** (e - 1)), e - 1), 'Le facteur $r$ de $dx \\, dy = r \\, dr \\, d\\theta$ a été oublié.'], [this._L2_piCoef(2 * num, k + 1), k === 0 ? 'La primitive de $r$ n\'a pas été divisée par le nouvel exposant.' : `La primitive de $${this.pow('r', e - 1)}$ est à revoir : ici, elle a été divisée par $${k + 1}$, et non par le nouvel exposant.`], [this._L2_piCoef(num, 2 * (k + 1)), 'L\'angle n\'a parcouru qu\'un demi-tour : entre quelles valeurs $\\theta$ varie-t-il pour décrire tout le domaine ?'], ann ? [this._L2_piCoef(R2 ** e, k + 1), 'C\'est l\'intégrale sur le disque entier : à partir de quelle valeur de $r$ est-on dans le domaine ?'] : [this._L2_piCoef(R2 ** (2 * e), k + 1), `La condition porte sur $r^2$ : $r^2 \\leq ${R2 * R2}$. Ici, $${R2 * R2}$ a été pris pour le rayon.`], [this._L2_piCoef(2 * num, 1), `La primitive de $${this.pow('r', e - 1)}$ n'a pas été divisée par le nouvel exposant.`], [this.frac(num, k + 1), 'Le nombre $\\pi$ a disparu : sur quelle longueur l\'angle $\\theta$ varie-t-il ?']].map(([x, m]) => [`$I = ${x}$`, m]),
'En polaires : $x^2 + y^2 = r^2$ et $dx \\, dy = r \\, dr \\, d\\theta$.',
`$I = \\int_0^{2\\pi} \\int_{${R1}}^{${R2}} r^{${2 * k}} \\cdot r \\, dr \\, d\\theta$.`.replace('r^{0} \\cdot ', '').replace('r^{2} \\cdot r', 'r^2 \\cdot r'),
`$I = 2\\pi \\int_{${R1}}^{${R2}} ${this.pow('r', 2 * k + 1)} \\, dr = 2\\pi \\left[\\frac{r^{${e}}}{${e}}\\right]_{${R1}}^{${R2}} = ${ans}$.`.replace('r^{2}}', 'r^2}')
);
}
let a, b, c, d, det;
do { a = this.randInt(-3, 3); b = this.randInt(-3, 3); c = this.randInt(-3, 3); d = this.randInt(-3, 3); det = a * d - b * c; } while (det === 0 || [a, b, c, d].filter((x) => x === 0).length > 1 || (a === 0 && b === 0) || (c === 0 && d === 0));
const m = this.randInt(1, 4), n = this.randInt(1, 4);
const fam = this.randChoice(['aire', 'int']);
const U = this.poly([[a, 'x'], [b, 'y']]), Vv = this.poly([[c, 'x'], [d, 'y']]);
const ad = Math.abs(det);
const val = fam === 'aire' ? this.frac(m * n, ad) : this.frac(m * m * n, 2 * ad);
const lab = fam === 'aire' ? '\\mathcal{A}(D)' : `\\iint_D (${U}) \\, dx \\, dy`;
return this.makeMcq('L2-MUL', 4, 'Changement de variables affine',
'Utiliser le jacobien d\'un changement de variables linéaire',
`Soit $D = \\{(x, y) : 0 \\leq ${U} \\leq ${m}, \\ 0 \\leq ${Vv} \\leq ${n}\\}$. Calculer $${lab}$ à l'aide du changement de variables $u = ${U}$, $v = ${Vv}$.`,
`$${lab} = ${val}$`,
(fam === 'aire' ? [this.frac(m * n * ad, 1), this.frac(m * n, 1), this.frac(m * n, ad * 2), this.frac(m + n, ad), this.frac(m * n + 1, ad), this.frac(2 * m * n, ad)] : [this.frac(m * m * n * ad, 2), this.frac(m * m * n, 2), this.frac(m * n, 2 * ad), this.frac(m * m * n, ad), this.frac(m * n * n, 2 * ad), this.frac(m * m * n + 1, 2 * ad), this.frac(m * m * n, 4 * ad)]).map((x) => `$${lab} = ${x}$`),
`Le jacobien de $(x, y) \\mapsto (u, v)$ vaut $J = \\det${this._L2_pm([[a, b], [c, d]])} = ${det}$.`,
'$du \\, dv = |J| \\, dx \\, dy$, donc $dx \\, dy = \\frac{du \\, dv}{|J|}$.',
`$|J| = ${ad}$ et le domaine devient le rectangle $[0 ; ${m}] \\times [0 ; ${n}]$ en $(u, v)$. ${fam === 'aire' ? `$\\mathcal{A}(D) = ${ad === 1 ? '' : `\\frac{1}{${ad}}`}\\iint_{[0 ; ${m}] \\times [0 ; ${n}]} du \\, dv` : `$\\iint_D u \\, dx \\, dy = ${ad === 1 ? '' : `\\frac{1}{${ad}}`}\\int_0^{${m}} u \\, du \\int_0^{${n}} dv`} = ${val}$.`
);
},
_L2_piCoef(n, d) {
const g = this.gcd(n, d);
n /= g; d /= g;
if (d === 1) return n === 1 ? '\\pi' : `${n}\\pi`;
return `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`;
},
_L2PAR_fams(tier) {
return {
1: [this._L2PAR_cont, this._L2PAR_deriv0],
2: [this._L2PAR_laplaceCos, this._L2PAR_gammaRatio],
3: [this._L2PAR_domExp, this._L2PAR_gaussMom],
4: [this._L2PAR_beta, this._L2PAR_laplace]
}[tier];
},
_L2PAR_cont() {
const a = this.randNonZero(-4, 4), b = this.randInt(-4, 4), c = this.randInt(1, 3);
const g = this.poly([[a, 't'], [b, '']]);
const ans = this.frac(a + 2 * b, 2);
return this.makeMcq('L2-PAR', 1, 'Continuité d\'une intégrale à paramètre',
'Passer à la limite grâce à la continuité de $F$',
`Soit $F(x) = \\int_0^1 (${g}) e^{${this.coefStr(c, 'xt')}} \\, dt$. Calculer $\\lim_{x \\to 0} F(x)$.`,
`$\\lim_{x \\to 0} F(x) = ${ans}$`,
[[String(a + b), 'C\'est la valeur du facteur polynomial en $t = 1$ : il reste à intégrer sur $[0 ; 1]$.'], [this.frac(a, 2), 'L\'intégrale du terme constant du polynôme est oubliée.'], ['0', 'Quand $x$ tend vers $0$, l\'exponentielle tend vers $1$, et non vers $0$.'], [this.frac(a + 2 * b, 2 * c), 'Le coefficient de l\'exponentielle n\'intervient plus à la limite, puisque l\'exponentielle tend vers $1$.'], [String(b), 'C\'est la valeur du facteur polynomial en $t = 0$. C\'est $x$ qui tend vers $0$ : $t$ reste la variable d\'intégration.']].filter(([x]) => x !== ans).map(([x, m]) => [`$\\lim_{x \\to 0} F(x) = ${x}$`, m]),
'L\'intégrande est continu sur $\\mathbb{R} \\times [0 ; 1]$ et $[0 ; 1]$ est un segment : $F$ est continue.',
'Donc $\\lim_{x \\to 0} F(x) = F(0)$.',
`$F$ est continue (domination sur $[-1 ; 1] \\times [0 ; 1]$ par une constante), donc la limite vaut $F(0) = \\int_0^1 (${g}) \\, dt = ${ans}$.`
);
},
_L2PAR_deriv0() {
const a = this.randNonZero(-3, 3), b = this.randInt(-4, 4);
const g = this.poly([[a, 't^2'], [b, '']]);
const ans = this.frac(a * 2 + b * 4, 8);
return this.makeMcq('L2-PAR', 1, 'Dérivée en 0 d\'une intégrale à paramètre',
'Dériver sous le signe intégrale',
`Soit $F(x) = \\int_0^1 (${g}) e^{xt} \\, dt$. Calculer $F'(0)$.`,
`$F'(0) = ${ans}$`,
[this.frac(a + 3 * b, 3), this.frac(a + 2 * b, 2), this.frac(a + b, 1), this.frac(-(a * 2 + b * 4), 8)].filter((x) => x !== ans).map((x) => `$F'(0) = ${x}$`),
`En notant $g(t) = ${g}$, la dérivée partielle $\\frac{\\partial}{\\partial x}\\left(g(t) e^{xt}\\right) = t \\, g(t) e^{xt}$ est continue sur $\\mathbb{R} \\times [0 ; 1]$ : tu peux dériver sous le signe intégrale.`,
'Tu obtiens $F\'(0) = \\int_0^1 t \\, g(t) \\, dt$ : développe $t \\, g(t)$ avant d\'intégrer.',
`$F'(0) = \\int_0^1 (${this.poly([[a, 't^3'], [b, 't']])}) \\, dt = ${b === 0 ? '' : `${this.poly([[this.frac(a, 4), ''], [this.frac(b, 2), '']])} = `}${ans}$.`
);
},
_L2PAR_laplaceCos() {
const a = this.randInt(1, 4), x0 = this.randInt(-3, 3);
const ans = this.frac(a, a * a + x0 * x0);
return this.makeMcq('L2-PAR', 2, 'Intégrale à paramètre calculée explicitement',
'Calculer $\\int_0^{+\\infty} e^{-at}\\cos(xt) \\, dt$',
`On admet que $F(x) = \\int_0^{+\\infty} e^{${this.coefStr(-a, 't')}} \\cos(xt) \\, dt$ vaut $\\frac{${a}}{${a * a} + x^2}$ (deux intégrations par parties, ou partie réelle de $\\int_0^{+\\infty} e^{(-${a} + ix)t} dt$). Calculer $F(${x0})$, puis vérifier le résultat.`.replace('(-1 +', '(-1 +'),
`$F(${x0}) = ${ans}$`,
[[this.frac(1, a * a + x0 * x0), 'Le dénominateur est juste, mais le numérateur de $F$ a été oublié.'], x0 === a ? [this.frac(1, a), 'C\'est $F(0)$ : il faut remplacer $x$ par la valeur demandée.'] : [this.frac(x0, a * a + x0 * x0), 'Le numérateur est $x$ au lieu du coefficient constant : ce serait l\'intégrale avec un sinus à la place du cosinus.'], [a * a === x0 * x0 ? null : this.frac(a, a * a - x0 * x0), 'Le carré de $x$ est retranché au dénominateur, alors qu\'il doit être ajouté.'], [this.frac(a, a + x0 * x0), 'Le terme constant du dénominateur est à revoir : c\'est un carré.'], [a + x0 === 0 ? null : this.frac(a, (a + x0) ** 2), 'Le dénominateur est une somme de deux carrés, et non le carré d\'une somme.'], [this.frac(2 * a, a * a + x0 * x0), 'Un facteur $2$ est de trop au numérateur : il suffit de remplacer $x$ dans l\'expression donnée.']].filter(([x]) => x !== null && x !== ans).map(([x, m]) => [`$F(${x0}) = ${x}$`, m]),
`La domination $|e^{${this.coefStr(-a, 't')}} \\cos(xt)| \\leq e^{${this.coefStr(-a, 't')}}$ assure l'existence de $F(x)$.`,
'Remplace $x$ par sa valeur dans l\'expression de $F$.',
`$F(${x0}) = \\frac{${a}}{${a * a} + ${x0 * x0}} = ${ans}$.${x0 === 0 ? ` Vérification directe : $\\int_0^{+\\infty} e^{${this.coefStr(-a, 't')}} \\, dt = ${this.frac(1, a)}$.` : ''}`
);
},
_L2PAR_gaussMom() {
const n = this.randInt(1, 3), s = this.randInt(1, 4);
let df = 1; for (let k = 2 * n - 1; k > 1; k -= 2) df *= k;
const ans = df * s ** (2 * n);
const ex = `e^{-\\frac{x^2}{${2 * s * s}}}`;
return this.makeMcq('L2-PAR', 3, 'Moments gaussiens',
'Établir une relation de récurrence par intégration par parties',
`Sachant que $\\int_{-\\infty}^{+\\infty} e^{-\\frac{x^2}{2\\sigma^2}} \\, dx = \\sigma\\sqrt{2\\pi}$, calculer $M = \\frac{1}{${s === 1 ? '' : s}\\sqrt{2\\pi}} \\int_{-\\infty}^{+\\infty} x^{${2 * n}} ${ex} \\, dx$.`,
`$M = ${ans}$`,
[s ** (2 * n), df * s ** n, (2 * n - 1) * s ** (2 * n), ans * 2, df * (2 * n + 1) * s ** (2 * n), df * s ** (2 * n + 2)].filter((x) => x !== ans).map((x) => `$M = ${x}$`),
'Note $I_{2k} = \\int_{-\\infty}^{+\\infty} x^{2k} e^{-\\frac{x^2}{2\\sigma^2}} \\, dx$ et intègre par parties en écrivant $x^{2k} e^{-\\frac{x^2}{2\\sigma^2}} = x^{2k-1} \\times x \\, e^{-\\frac{x^2}{2\\sigma^2}}$ : une primitive de $x \\, e^{-\\frac{x^2}{2\\sigma^2}}$ est $-\\sigma^2 e^{-\\frac{x^2}{2\\sigma^2}}$.',
'Le crochet est nul, car l\'exponentielle l\'emporte sur toute puissance de $x$ : on obtient $I_{2k} = (2k - 1)\\,\\sigma^2 \\, I_{2k-2}$ pour $k \\geq 1$, avec $I_0 = \\sigma\\sqrt{2\\pi}$.',
`Ici $\\sigma = ${s}$. Pour $k \\geq 1$, une intégration par parties (crochet nul aux bornes) donne $I_{2k} = (2k - 1)\\,\\sigma^2 \\, I_{2k-2}$, d'où $I_{${2 * n}} = ${n === 1 ? '' : `${Array.from({ length: n }, (_, i) => 2 * i + 1).join(' \\times ')} \\times `}\\sigma^{${2 * n}} \\, I_0$ et $M = \\frac{I_{${2 * n}}}{\\sigma\\sqrt{2\\pi}} = ${df === 1 ? '' : `${Array.from({ length: n }, (_, i) => 2 * i + 1).join(' \\times ')} \\times `}${s}^{${2 * n}} = ${ans}$. Interprétation : $M$ est le moment d'ordre $${2 * n}$ d'une variable de loi normale $\\mathcal{N}(0, ${s * s})$, loi étudiée en L3-PRC.`
);
},
_L2PAR_domExp() {
const a = this.randInt(2, 5);
const ans = this.frac(1, a - 1);
return this.makeMcq('L2-PAR', 3, 'Convergence dominée sur un intervalle non borné',
'Majorer $\\left(1 + \\frac{x}{n}\\right)^n \\leq e^x$ pour dominer',
`Calculer $L = \\lim_{n \\to +\\infty} \\int_0^{+\\infty} \\left(1 + \\frac{x}{n}\\right)^n e^{${this.coefStr(-a, 'x')}} \\, dx$.`,
`$L = ${ans}$`,
[[this.frac(1, a), 'Le facteur $\\left(1 + \\frac{x}{n}\\right)^n$ ne tend pas vers $1$ : quelle est sa limite quand $x$ est fixé ?'], [this.frac(1, a + 1), 'Erreur de signe en réunissant les exponentielles : la limite de $\\left(1 + \\frac{x}{n}\\right)^n$ est une fonction croissante de $x$.'], ['1', 'C\'est la valeur de l\'intégrande en $x = 0$ : l\'intégrale dépend du coefficient de l\'exponentielle.'], [this.frac(a, a - 1), 'Le numérateur est de trop : pour $c > 0$, $\\int_0^{+\\infty} e^{-cx} \\, dx = \\frac{1}{c}$.']].filter(([x]) => x !== ans).map(([x, m]) => [`$L = ${x}$`, m]),
'Pour $x \\geq 0$, $\\left(1 + \\frac{x}{n}\\right)^n \\to e^x$ et $\\ln(1 + u) \\leq u$.',
`Domination : $\\left(1 + \\frac{x}{n}\\right)^n e^{${this.coefStr(-a, 'x')}} \\leq e^{${this.coefStr(1 - a, 'x')}}$, intégrable sur $[0 ; +\\infty[$.`,
`Par convergence dominée, $L = \\int_0^{+\\infty} e^{${this.coefStr(1 - a, 'x')}} \\, dx = ${ans}$.`
);
},
_L2PAR_gammaRatio() {
const k = this.randInt(1, 4), m = this.randInt(1, 2);
let num = 1, den = 1;
for (let j = 0; j < m; j++) { num *= 2 * (k + j) + 1; den *= 2; }
const A = this.frac(2 * (k + m) + 1, 2), B = this.frac(2 * k + 1, 2);
const ans = this.frac(num, den);
return this.makeMcq('L2-PAR', 2, 'Quotient de valeurs de la fonction Gamma',
'Utiliser $\\Gamma(x + 1) = x\\Gamma(x)$',
`Calculer $Q = \\frac{\\Gamma\\left(${A}\\right)}{\\Gamma\\left(${B}\\right)}$.`,
`$Q = ${ans}$`,
[[this.frac(num * (2 * (k + m) + 1), den * 2), 'Un facteur est de trop : dans $\\Gamma(x + 1) = x\\Gamma(x)$, le facteur est $x$, et non $x + 1$.'], [this.frac(2 * k + 1, 2), 'Un seul facteur est pris en compte : de combien d\'unités les deux arguments diffèrent-ils ?'], [this.frac(2 * (k + m) + 1, 2 * k + 1), 'C\'est le quotient des arguments : les valeurs de $\\Gamma$ ne sont pas proportionnelles à leurs arguments.'], [this.frac(num, den * 2), 'Une division par $2$ est de trop : compter le nombre de facteurs donnés par $\\Gamma(x + 1) = x\\Gamma(x)$.']].filter(([x]) => x !== ans).map(([x, t]) => [`$Q = ${x}$`, t]),
'$\\Gamma(x + 1) = x \\, \\Gamma(x)$ pour tout $x > 0$.',
`Applique la relation ${m === 1 ? 'une fois' : 'deux fois'} en partant de $\\Gamma\\left(${A}\\right)$.`,
`$\\Gamma\\left(${A}\\right) = ${Array.from({ length: m }, (_, j) => `\\frac{${2 * (k + m - 1 - j) + 1}}{2}`).join(' \\times ')} \\times \\Gamma\\left(${B}\\right)$, donc $Q = ${ans}$ (inutile de connaître $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$).`
);
},
_L2PAR_beta() {
const p = this.randInt(1, 4), q = this.randInt(1, 4);
const f = (k) => [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][k];
const ans = this.frac(f(p - 1) * f(q - 1), f(p + q - 1));
return this.makeMcq('L2-PAR', 4, 'Fonction Bêta',
'Utiliser $B(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p + q)}$',
`On pose $B(p, q) = \\int_0^1 t^{p-1}(1 - t)^{q-1} \\, dt$ et l'on admet $B(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p + q)}$. Calculer $B(${p}, ${q})$.`,
`$B(${p}, ${q}) = ${ans}$`,
[this.frac(f(p) * f(q), f(p + q)), this.frac(f(p - 1) * f(q - 1), f(p + q)), this.frac(1, p * q), this.frac(f(p) * f(q), f(p + q + 1))].filter((x) => x !== ans).map((x) => `$B(${p}, ${q}) = ${x}$`),
'Pour $n$ entier $\\geq 1$, $\\Gamma(n) = (n - 1)!$.',
`$B(${p}, ${q}) = \\frac{(${p} - 1)! \\, (${q} - 1)!}{(${p} + ${q} - 1)!}$.`,
`$B(${p}, ${q}) = \\frac{${p - 1}! \\times ${q - 1}!}{${p + q - 1}!} = \\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}} = ${ans}$.`.replace(`\\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}} = ${ans}`, this.frac(f(p - 1) * f(q - 1), f(p + q - 1)) === `\\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}}` ? ans : `\\frac{${f(p - 1) * f(q - 1)}}{${f(p + q - 1)}} = ${ans}`)
);
},
_L2PAR_laplace() {
const n = this.randInt(0, 3), b = this.randInt(-2, 2);
const s = Math.max(b, 0) + this.randInt(1, 3);
const f = [1, 1, 2, 6][n];
const ans = this.frac(f, (s - b) ** (n + 1));
const g = `${n === 0 ? '' : this.pow('t', n) + ' '}${b === 0 ? '' : `e^{${this.coefStr(b, 't')}}`}`.trim() || '1';
return this.makeMcq('L2-PAR', 4, 'Transformée de Laplace',
'Calculer $\\mathcal{L}f(s) = \\int_0^{+\\infty} f(t) e^{-st} \\, dt$',
`Pour $f(t) = ${g}$, calculer $\\mathcal{L}f(${s}) = \\int_0^{+\\infty} f(t) e^{-${s === 1 ? '' : s}t} \\, dt$.`,
`$\\mathcal{L}f(${s}) = ${ans}$`,
[[this.frac(f, s ** (n + 1)), 'Le facteur exponentiel de $f$ n\'est pas pris en compte : il se réunit avec $e^{-st}$.'], [this.frac(f, (s - b) ** n), 'L\'exposant du dénominateur est trop petit d\'une unité : la primitive de l\'exponentielle seule donne déjà une division.'], [this.frac(f, (s - b + 1) ** (n + 1)), 'Le coefficient de l\'exponentielle est décalé d\'une unité : réunir de nouveau les exponentielles de l\'intégrande.'], [this.frac(n + 1, (s - b) ** (n + 1)), 'Le numérateur est à revoir : des intégrations par parties successives font apparaître une factorielle.'], [this.frac(-f, (s - b) ** (n + 1)), 'La fonction intégrée est positive sur $[0 ; +\\infty[$ : l\'intégrale ne peut pas être négative.'], [this.frac(2 * f, (s - b) ** (n + 1)), 'Un facteur $2$ est de trop : chaque intégration par parties apporte l\'exposant du moment, et rien d\'autre.']].filter(([x]) => x !== ans).map(([x, m]) => [`$\\mathcal{L}f(${s}) = ${x}$`, m]),
`${b === 0 ? 'L\'intégrande est' : 'Regroupe les exponentielles : l\'intégrande est'} $${n === 0 ? '' : this.pow('t', n) + ' '}e^{-${this.coefStr(s - b, 't')}}$.`,
'Pour $c > 0$ et $k$ entier naturel, $\\int_0^{+\\infty} t^k e^{-ct} \\, dt = \\frac{k!}{c^{k+1}}$ (dérivations successives par rapport à $c$). Identifie ici $c$ et $k$.',
`Ici $k = ${n}$ et $c = ${b === 0 ? s : `${s} ${this.formatSign(-b)} = ${s - b}`} > 0$, donc $\\mathcal{L}f(${s}) = \\frac{${n}!}{${s - b}^{${n + 1}}} = ${ans}$.`
);
},
_L2MUL_fams(tier) {
return {
1: [this._L2MUL_rectLin, this._L2MUL_area],
2: [this._L2MUL_swap, this._L2MUL_parab],
3: [this._L2MUL_centroid, this._L2MUL_shell, this._L2MUL_tri],
4: [this._L2MUL_moment, this._L2MUL_gauss2]
}[tier];
},
_L2MUL_rectLin() {
const a = this.randInt(1, 4), b = this.randInt(1, 4), al = this.randNonZero(-4, 4), be = this.randNonZero(-4, 4);
const num = al * a * a * b + be * a * b * b;
const ans = this.frac(num, 2);
return this.makeMcq('L2-MUL', 1, 'Intégrale double d\'une fonction affine sur un rectangle',
'Appliquer le théorème de Fubini sur un rectangle',
`Calculer $I = \\iint_{[0 ; ${a}] \\times [0 ; ${b}]} (${this.poly([[al, 'x'], [be, 'y']])}) \\, dx \\, dy$.`,
`$I = ${ans}$`,
[[this.frac(al * a * a + be * b * b, 2), 'Chaque intégrale simple doit encore être multipliée par la longueur de l\'autre côté du rectangle.'], [this.frac(al * a + be * b, 1), 'C\'est la valeur de la fonction au sommet opposé à l\'origine, et non une intégrale.'], [String(num), 'Le facteur $\\frac{1}{2}$ des primitives de $x$ et de $y$ est oublié.'], [this.frac(al * a * a * b + be * a * b * b, 4), 'Le facteur $\\frac{1}{2}$ est appliqué deux fois : une seule des deux intégrations fait apparaître un carré.'], [this.frac(al * a * a * b - be * a * b * b, 2), 'Erreur de signe sur le terme en $y$ : par linéarité, chaque terme garde le signe de son coefficient.'], [this.frac(al * a * a * b, 2), 'L\'intégrale du terme en $y$ est oubliée : elle s\'ajoute à celle du terme en $x$.']].map(([x, m]) => [`$I = ${x}$`, m]),
'Par linéarité, sépare l\'intégrale de $x$ et celle de $y$.',
`$\\iint_{[0 ; ${a}] \\times [0 ; ${b}]} x \\, dx \\, dy = \\left(\\int_0^{${a}} x \\, dx\\right) \\times ${b}$.`,
`$I = ${this.paren(al)} \\times ${this.frac(a * a, 2)} \\times ${b} + ${this.paren(be)} \\times ${a} \\times ${this.frac(b * b, 2)} = ${ans}$.`
);
},
_L2MUL_area() {
const k = this.randInt(1, 5);
const ans = this.frac(k ** 3, 6);
return this.makeMcq('L2-MUL', 1, 'Aire d\'un domaine plan',
'Calculer une aire comme intégrale double $\\iint_D dx \\, dy$',
`Calculer l'aire du domaine $D = \\{(x, y) \\in \\mathbb{R}^2 : x^2 \\leq y \\leq ${this.coefStr(k, 'x')}\\}$.`,
`$\\mathcal{A}(D) = ${ans}$`,
[[this.frac(k ** 3, 3), 'C\'est l\'aire située sous la parabole : le domaine est compris entre la parabole et la droite.'], [this.frac(k ** 3, 2), 'C\'est l\'aire située sous la droite : il reste à retirer l\'aire sous la parabole.'], [this.frac(k ** 2, 6), 'La puissance est à revoir : une primitive de $x^2$ fait apparaître un cube.'], [this.frac(k ** 3, 12), 'Une division par $2$ est de trop : l\'aire est l\'intégrale de la différence des deux fonctions, sans autre facteur.'], [this.frac(5 * k ** 3, 6), 'Les deux aires sont additionnées : le domaine est compris entre les deux courbes.']].map(([x, m]) => [`$\\mathcal{A}(D) = ${x}$`, m]),
`Les deux courbes se coupent en $x = 0$ et $x = ${k}$.`,
`$\\mathcal{A}(D) = \\int_0^{${k}} \\left(\\int_{x^2}^{${this.coefStr(k, 'x')}} dy\\right) dx$.`,
`$\\mathcal{A}(D) = \\int_0^{${k}} (${this.poly([[k, 'x'], [-1, 'x^2']])}) \\, dx = ${this.frac(k ** 3, 2)} - ${this.frac(k ** 3, 3)} = ${ans}$.`
);
},
_L2MUL_swap() {
const a = this.randInt(2, 3), n = this.randInt(0, 3), c = this.randInt(1, 6);
const ans = this.frac(c * a ** (n + 2), n + 2);
const fx = n === 0 ? String(c) : this.coefStr(c, n === 1 ? 'x' : `x^${n}`);
return this.makeMcq('L2-MUL', 2, 'Inversion de l\'ordre d\'intégration',
'Réécrire le domaine pour intervertir les intégrales (Fubini)',
`Calculer $I = \\int_0^${a} \\left(\\int_y^${a} ${fx} \\, dx\\right) dy$ en intervertissant l'ordre d'intégration.`,
`$I = ${ans}$`,
[[this.frac(c * a ** (n + 1), n + 1), 'La longueur de l\'intervalle décrit par $y$ est oubliée : pour $x$ fixé, $y$ varie de $0$ à $x$.'], [this.frac(c * a ** (n + 2), (n + 1) * (n + 2)), 'C\'est l\'intégrale sur l\'autre triangle, celui où $x \\leq y$ : bien regarder les bornes de $x$ dans l\'énoncé.'], [this.frac(c * a ** (n + 2), n + 1), 'C\'est l\'intégrale sur le carré entier : pour $x$ fixé, $y$ ne va pas jusqu\'à la borne supérieure du carré.'], [this.frac(c * a ** (n + 1), n + 2), 'La puissance est à revoir : une primitive de $x^p$ est $\\frac{x^{p+1}}{p+1}$, avec le même nombre $p + 1$ aux deux endroits.']].filter(([x]) => x !== ans).map(([x, m]) => [`$I = ${x}$`, m]),
`Le domaine est $\\{(x, y) : 0 \\leq y \\leq x \\leq ${a}\\}$ : décris-le avec $x$ à l'extérieur.`,
`Pour $x \\in [0 ; ${a}]$ fixé, $y$ varie de $0$ à $x$ : l'intégrale intérieure en $y$ vaut $x \\times ${fx}$.`,
`$I = \\int_0^{${a}} \\left(\\int_0^{x} dy\\right) ${fx} \\, dx = \\int_0^{${a}} ${this.coefStr(c, this.pow('x', n + 1))} \\, dx = ${ans}$.`
);
},
_L2MUL_parab() {
const R = this.randInt(1, 3), h = this.randInt(1, 6);
const al = this.frac(h * R * R, 2);
return this._L23_mcq('L2-MUL', 2, 'Volume sous un paraboloïde',
'Calculer un volume en coordonnées polaires',
`Calculer le volume $V$ du solide $\\{(x, y, z) : x^2 + y^2 \\leq ${R * R}, \\ 0 \\leq z \\leq ${h}\\left(1 - \\frac{x^2 + y^2}{${R * R}}\\right)\\}$. On écrit $V = \\alpha\\pi$ ; donner $\\alpha$.`.replace('\\frac{x^2 + y^2}{1}', '(x^2 + y^2)'),
`$\\alpha = ${al}$`,
[[this.frac(h * R * R, 1), 'C\'est le volume du cylindre de même base et de même hauteur : le solide n\'en occupe qu\'une partie.'], [this.frac(h * R * R, 4), 'Il manque un facteur $2$ : l\'angle $\\theta$ décrit un tour complet, de $0$ à $2\\pi$.'], [this.frac(h * R * R, 3), 'C\'est le volume du cône de même base et de même hauteur : le paraboloïde est plus bombé.'], [this.frac(h * R, 2), 'Le rayon doit intervenir au carré, comme dans l\'aire de la base.']].filter(([x]) => x !== al).map(([x, m]) => [`$\\alpha = ${x}$`, m]),
`$V = \\iint_{x^2 + y^2 \\leq ${R * R}} ${h}\\left(1 - \\frac{x^2 + y^2}{${R * R}}\\right) dx \\, dy$ ; passe en polaires.`.replace('\\frac{x^2 + y^2}{1}', '(x^2 + y^2)'),
'$dx \\, dy = r \\, dr \\, d\\theta$.',
`$V = 2\\pi \\int_0^{${R}} ${h}\\left(1 - \\frac{r^2}{${R * R}}\\right) r \\, dr = 2\\pi \\times ${h} \\times \\left(${this.frac(R * R, 2)} - ${this.frac(R * R, 4)}\\right) = ${al === '1' ? '' : al}\\pi$, donc $\\alpha = ${al}$.`.replace('\\frac{r^2}{1}', 'r^2')
);
},
_L2MUL_centroid() {
const n = this.randInt(1, 3), k = this.randInt(1, 4), a = this.randInt(1, 4);
const xg = this.frac((n + 1) * a, n + 2);
const ygN = k * a ** n * (n + 1), ygD = 2 * (2 * n + 1);
const yg = this.frac(ygN, ygD);
const T = (u, v) => `$(x_G ; y_G) = ${this._L23_tup([u, v])}$`;
const fx = this.coefStr(k, this.pow('x', n));
return this._L23_mcq('L2-MUL', 3, 'Centre de gravité d\'une plaque homogène',
'Calculer un centre de gravité par intégrales doubles',
`Déterminer le centre de gravité $G = (x_G, y_G)$ de la plaque homogène $D = \\{(x, y) : 0 \\leq x \\leq ${a}, \\ 0 \\leq y \\leq ${fx}\\}$. Donner $(x_G ; y_G)$.`,
T(xg, yg),
[[T(this.frac(a, 2), yg), 'L\'abscisse prise est le milieu de la base : ce serait juste pour une hauteur constante, mais la plaque est plus haute à droite.'], [T(xg, this.frac(ygN, 2 * ygD)), 'L\'ordonnée est divisée par $2$ une fois de trop : l\'intégrale intérieure de $y$ ne fait apparaître ce facteur qu\'une fois.'], [T(yg, xg), 'Les deux coordonnées sont échangées : $x_G$ se calcule avec l\'intégrale double de $x$, et $y_G$ avec celle de $y$.'], [T(this.frac(a * (n + 1), n + 2), this.frac(k * a ** n, 2)), 'L\'ordonnée prise est la moitié de la hauteur maximale : ce serait juste pour un rectangle, mais la plaque est moins haute à gauche.'], [T(this.frac(a, 2), this.frac(k * a ** n, 2)), 'C\'est le centre du rectangle qui contient la plaque, et non celui de la plaque.']],
'$x_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D x \\, dx \\, dy$ et $y_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D y \\, dx \\, dy$.',
`$\\mathcal{A}(D) = \\int_0^{${a}} ${fx} \\, dx$ ; pour $y_G$, l'intégrale intérieure $\\int_0^{${fx}} y \\, dy$ vaut $\\frac{(${fx})^2}{2}$.`,
`$\\mathcal{A}(D) = ${this.frac(k * a ** (n + 1), n + 1)}$, $\\iint_D x = ${this.frac(k * a ** (n + 2), n + 2)}$, $\\iint_D y = ${this.frac(k * k * a ** (2 * n + 1), 2 * (2 * n + 1))}$. Donc $x_G = ${xg}$ et $y_G = ${yg}$.`,
`(${this._L23_fin((n + 1) * a, n + 2)};${this._L23_fin(ygN, ygD)})`, 'Saisir (xG;yG), fractions acceptées.'
);
},
_L2MUL_shell() {
const R1 = this.randInt(0, 3), R2 = R1 + this.randInt(1, 3);
const al = this.frac(4 * (R2 ** 3 - R1 ** 3), 3);
return this._L23_mcq('L2-MUL', 3, 'Volume en coordonnées sphériques',
'Utiliser $dx \\, dy \\, dz = r^2 \\sin\\varphi \\, dr \\, d\\varphi \\, d\\theta$',
`Calculer le volume $V$ de ${R1 === 0 ? `la boule $\\{x^2 + y^2 + z^2 \\leq ${R2 * R2}\\}$` : `la coquille $\\{${R1 * R1} \\leq x^2 + y^2 + z^2 \\leq ${R2 * R2}\\}$`} par un passage en coordonnées sphériques. On écrit $V = \\alpha\\pi$ ; donner $\\alpha$.`,
`$\\alpha = ${al}$`,
[this.frac(4 * (R2 ** 2 - R1 ** 2), 3), this.frac(2 * (R2 ** 3 - R1 ** 3), 3), this.frac(4 * (R2 - R1) ** 3, 3), this.frac(R2 ** 3 - R1 ** 3, 3)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
'En sphériques, le jacobien vaut $r^2 \\sin\\varphi$ avec $\\varphi \\in [0 ; \\pi]$ et $\\theta \\in [0 ; 2\\pi]$.',
'$\\int_0^{\\pi} \\sin\\varphi \\, d\\varphi = 2$.',
`$V = \\int_0^{2\\pi} \\int_0^{\\pi} \\int_{${R1}}^{${R2}} r^2 \\sin\\varphi \\, dr \\, d\\varphi \\, d\\theta = 2\\pi \\times 2 \\times \\frac{${R2 ** 3} - ${R1 ** 3}}{3} = ${al}\\pi$.`.replace(' - 0}{3}', '}{3}')
);
},
_L2MUL_tri() {
const n = this.randInt(1, 2), k = this.randInt(1, 3), d = this.randInt(1, 3), a = this.randInt(1, 3);
const An = k * a ** (n + 1) + d * a * (n + 1);
const xN = (2 * k * a ** (n + 2) + d * a * a * (n + 2)) * (n + 1), xD = 2 * (n + 2) * An;
const yN = k * k * a ** (2 * n + 1) * (n + 1) + 2 * k * d * a ** (n + 1) * (2 * n + 1) + d * d * a * (2 * n + 1) * (n + 1);
const yD = 2 * (2 * n + 1) * An;
const xg = this.frac(xN, xD), yg = this.frac(yN, yD);
const T = (u, v) => `$(x_G ; y_G) = ${this._L23_tup([u, v])}$`;
const gx = `${this.coefStr(k, this.pow('x', n))} + ${d}`;
const good = T(xg, yg);
const distr = [[T(this.frac(a, 2), yg), 'L\'abscisse prise est le milieu de la base : ce serait juste pour une hauteur constante, mais la plaque est plus haute à droite.'], [T(xg, this.frac(yN, 2 * yD)), 'L\'ordonnée est divisée par $2$ une fois de trop : l\'intégrale intérieure de $y$ ne fait apparaître ce facteur qu\'une fois.'], [T(yg, xg), 'Les deux coordonnées sont échangées : $x_G$ se calcule avec l\'intégrale double de $x$, et $y_G$ avec celle de $y$.'], [T(this.frac((n + 1) * a, n + 2), yg), 'L\'abscisse est celle d\'une plaque dont le bord supérieur partirait de l\'origine : la constante de ce bord a été oubliée.'], [T(xg, this.frac(k * a ** n + d, 2)), 'L\'ordonnée prise est la moitié de la hauteur maximale : ce serait juste pour un rectangle, mais la plaque est moins haute à gauche.']];
return this._L23_mcq('L2-MUL', 3, 'Centre de gravité d\'une plaque homogène',
'Calculer un centre de gravité par intégrales doubles',
`Déterminer le centre de gravité $G = (x_G, y_G)$ de la plaque homogène $D = \\{(x, y) : 0 \\leq x \\leq ${a}, \\ 0 \\leq y \\leq ${gx}\\}$. Donner $(x_G ; y_G)$.`,
good,
distr.filter(([x]) => x !== good),
'$x_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D x \\, dx \\, dy$ et $y_G = \\frac{1}{\\mathcal{A}(D)} \\iint_D y \\, dx \\, dy$.',
`L'intégrale intérieure $\\int_0^{${gx}} y \\, dy$ vaut $\\frac{(${gx})^2}{2}$ : développe ce carré avant d'intégrer en $x$.`,
`$\\mathcal{A}(D) = \\int_0^{${a}} (${gx}) \\, dx = ${this.frac(An, n + 1)}$, $\\iint_D x = ${this.frac(2 * k * a ** (n + 2) + d * a * a * (n + 2), 2 * (n + 2))}$, $\\iint_D y = ${this.frac(yN, 2 * (2 * n + 1) * (n + 1))}$. Donc $x_G = ${xg}$ et $y_G = ${yg}$.`,
`(${this._L23_fin(xN, xD)};${this._L23_fin(yN, yD)})`, 'Saisir (xG;yG), fractions acceptées.'
);
},
_L2MUL_moment() {
const R = this.randInt(1, 3), a = this.randInt(1, 4), b = this.randInt(0, 4);
const al = this.frac((a + b) * R ** 4, 4);
const f = this.poly([[a, 'x^2'], [b, 'y^2']]);
return this._L23_mcq('L2-MUL', 4, 'Intégrale d\'une fonction du second degré sur un disque',
'Exploiter les symétries et les coordonnées polaires',
`Calculer $I = \\iint_{x^2 + y^2 \\leq ${R * R}} (${f}) \\, dx \\, dy$. On écrit $I = \\alpha\\pi$ ; donner $\\alpha$.`,
`$\\alpha = ${al}$`,
[this.frac((a + b) * R ** 4, 2), this.frac((a + b) * R ** 3, 3), this.frac(a * R ** 4, 4), this.frac((a + b) * R ** 4, 8)].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
'Par symétrie du disque, $\\iint x^2 \\, dx \\, dy$ et $\\iint y^2 \\, dx \\, dy$ sont égales, chacune à la moitié de $\\iint (x^2 + y^2) \\, dx \\, dy$.',
'$\\iint_{r \\leq R} (x^2 + y^2) \\, dx \\, dy = 2\\pi \\int_0^{R} r^3 \\, dr$.',
`$\\iint (x^2 + y^2) = 2\\pi \\times \\frac{${R ** 4}}{4} = ${this._L2_piCoef(R ** 4, 2)}$, donc $\\iint x^2 = \\iint y^2 = ${this._L2_piCoef(R ** 4, 4)}$ et $I = ${a + b} \\times ${this._L2_piCoef(R ** 4, 4)} = ${al === '1' ? '' : al}\\pi$.`
);
},
_L2MUL_gauss2() {
const k = this.randInt(0, 2), a = this.randInt(1, 3);
const f = [1, 1, 2][k];
const al = this.frac(f, a ** (k + 1));
const w = k === 0 ? '' : k === 1 ? '(x^2 + y^2) ' : '(x^2 + y^2)^2 ';
return this._L23_mcq('L2-MUL', 4, 'Intégrale gaussienne sur le plan',
'Intégrer sur $\\mathbb{R}^2$ en coordonnées polaires',
`Calculer $I = \\iint_{\\mathbb{R}^2} ${w}e^{-${a === 1 ? '' : a}(x^2 + y^2)} \\, dx \\, dy$. On écrit $I = \\alpha\\pi$ ; donner $\\alpha$.`,
`$\\alpha = ${al}$`,
[this.frac(f, 2 * a ** (k + 1)), this.frac(f * 2, a ** (k + 1)), this.frac(f, a ** k), this.frac(k + 1, a ** (k + 1))].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
'Passe en polaires : $\\iint_{\\mathbb{R}^2} g(x^2 + y^2) \\, dx \\, dy = 2\\pi \\int_0^{+\\infty} g(r^2) \\, r \\, dr$.',
`Pose ensuite $u = ${this.coefStr(a, 'r^2')}$ pour te ramener à $\\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.`,
`$I = 2\\pi \\int_0^{+\\infty} ${this.pow('r', 2 * k + 1)} e^{-${a === 1 ? '' : a}r^2} \\, dr = ${a === 1 ? '\\pi' : `\\frac{\\pi}{${a ** (k + 1)}}`} \\int_0^{+\\infty} ${k === 0 ? '' : this.pow('u', k) + ' '}e^{-u} \\, du$, donc $\\alpha = ${al}$.`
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
const fact = (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; };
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
const DEDICATED = {
'agreg-17'(t, id) {
const pw = (v, e) => (e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`);
const co = (a, v) => (a === 1 ? v : `${a}${v}`);
const fam = {
dominee() {
const k = R(0, 4), a = R(1, 3), plus = Math.random() < 0.5;
const b = plus ? a + R(1, 3) : R(0, 3), s = plus ? b - a : a + b;
const E = b === 0 ? '' : `e^{-${co(b, 't')}}`;
const N = fact(k), D = Math.pow(s, k + 1);
const up = plus ? r`+\infty` : a === 1 ? 'n' : `n/${a}`;
const wrong = plus ? a + b : Math.abs(b - a) || b + a + 1;
return ask(id, t, 'Limite par convergence dominée', 'Justifier une interversion de limite et d\'intégrale',
r`Calculez $\displaystyle\lim_{n \to +\infty} \int_0^{${up}} \left(1 ${plus ? '+' : '-'} \frac{${co(a, 't')}}{n}\right)^n ${pw('t', k)}${E}\,dt$.`,
F(N, D), [F(N, Math.pow(wrong, k + 1)), F(N, Math.pow(s, Math.max(1, k))), F(N * (k + 1), D), F(1, D), F(N * s, D)].filter((x) => x !== F(N, D)),
r`À $t$ fixé, quelle est la limite de $\left(1 ${plus ? '+' : '-'} \frac{${co(a, 't')}}{n}\right)^n$ ?`,
plus ? r`L'inégalité $\ln(1 + u) \leq u$ donne $\left(1 + \frac{${co(a, 't')}}{n}\right)^n \leq e^{${co(a, 't')}}$, indépendant de $n$.` : r`Prolongez l'intégrande par $0$ au-delà de la borne ; l'inégalité $\ln(1 - u) \leq -u$ donne la domination par $e^{-${co(a, 't')}}$.`,
r`${plus ? '' : r`On prolonge l'intégrande par $0$ au-delà de la borne supérieure. `}À $t$ fixé, $\left(1 ${plus ? '+' : '-'} \frac{${co(a, 't')}}{n}\right)^n \to e^{${plus ? '' : '-'}${co(a, 't')}}$, et cette puissance est majorée par sa limite, car $\ln(1 + u) \leq u$. L'intégrande est donc dominé par la fonction $${pw('t', k)}e^{-${co(s, 't')}}$, intégrable sur $[0 ; +\infty[$ et indépendante de $n$. La limite est $\int_0^{+\infty} ${pw('t', k)}e^{-${co(s, 't')}}\,dt = \frac{${k}!}{${s}^{${k + 1}}} = ${U.frac(N, D)}$.`, inp(N, D));
},
gammaDemi() {
const s = R(1, 3), m = R(0, 5 - s), carre =Math.random() < 0.5;
let N = fact(2 * m), D = Math.pow(4, m) * fact(m) * Math.pow(s, 2 * m + 1);
if (carre) D *= 2;
const e2 = s === 1 ? '' : s * s;
const integ = carre ? r`${pw('t', 2 * m)}e^{-${e2}t^2}` : r`t^{${2 * m - 1 < 0 ? '-1/2' : `${2 * m - 1}/2`}}e^{-${e2}t}`;
return ask(id, t, 'Intégrale eulérienne demi-entière', 'Calculer avec la fonction Gamma',
r`L'intégrale $\displaystyle\int_0^{+\infty} ${integ}\,dt$ est égale à $k\sqrt{\pi}$. Donnez $k$.`,
F(N, D), [F(N * 2, D), F(N, D * 2), F(N * s, D), F(N * (2 * m + 1), 2 * D), F(fact(m), Math.pow(s, 2 * m + 1))],
carre ? r`Ramenez-vous à la fonction $\Gamma$ par le changement de variable $u = ${e2}t^2$, ou intégrez par parties.` : s === 1 ? r`C'est une valeur de $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\,dt$ : laquelle ?` : r`Ramenez-vous à la fonction $\Gamma$ par un changement de variable linéaire.`,
r`$\Gamma\left(\frac12\right) = \sqrt\pi$ et $\Gamma(x + 1) = x\Gamma(x)$.`,
r`${carre ? r`Avec $u = ${e2}t^2$, l'intégrale vaut $${U.frac(1, 2 * Math.pow(s, 2 * m + 1))}\,\Gamma\left(\frac{${2 * m + 1}}{2}\right)$.` : s === 1 ? r`L'intégrale est égale à $\Gamma\left(\frac{${2 * m + 1}}{2}\right)$.` : r`Avec $u = ${e2}t$, l'intégrale vaut $\frac{1}{${s * s}^{${2 * m + 1}/2}}\Gamma\left(\frac{${2 * m + 1}}{2}\right)$, et $${s * s}^{${2 * m + 1}/2} = ${Math.pow(s, 2 * m + 1)}$.`} Or $\Gamma\left(\frac{${2 * m + 1}}{2}\right) = ${U.frac(fact(2 * m), Math.pow(4, m) * fact(m)) === '1' ? '' : U.frac(fact(2 * m), Math.pow(4, m) * fact(m))}\sqrt\pi$. Donc $k = ${U.frac(N, D)}$.`, inp(N, D));
},
triangle() {
const a = R(1, 3), b = R(1, 3), p = R(0, 3), q = R(p === 0 ? 1 : 0, 3);
const N = Math.pow(a, p + 1) * Math.pow(b, q + 1) * fact(p) * fact(q), D = fact(p + q + 2);
return ask(id, t, 'Intégrale sur un triangle', 'Calculer une intégrale multiple',
r`Soit $T$ le triangle de sommets $(0 ; 0)$, $(${a} ; 0)$ et $(0 ; ${b})$. Calculez $\displaystyle\iint_T ${pw('x', p)}${pw('y', q)}\,dx\,dy$.`,
F(N, D), [[F(Math.pow(a, p + 1) * Math.pow(b, q + 1), (p + 1) * (q + 1)), r`C'est l'intégrale sur le rectangle $[0 ; ${a}] \times [0 ; ${b}]$. Dans le triangle, la borne supérieure pour $y$ dépend de $x$.`],
[F(Math.pow(a, p + 1) * Math.pow(b, q + 1), 2 * (p + 1) * (q + 1)), r`Vous avez pris la moitié de l'intégrale sur le rectangle : c'est permis pour une fonction constante, pas pour celle-ci.`],
[F(N, fact(p + q + 1)), r`Reprenez l'exposant après l'intégration en $y$ : $y^{${q}}$ se primitive en $\frac{y^{${q + 1}}}{${q + 1}}$, à prendre entre $0$ et une borne qui dépend de $x$.`],
[F(N, D * a * b), r`Dans le changement de variables $x = ${co(a, 'u')}$, $y = ${co(b, 'v')}$, avez-vous tenu compte du jacobien ?`],
[F(N, 2 * D), r`Vous avez divisé par $2$ en trop : les bornes de l'intégrale tiennent déjà compte de la forme du triangle.`]],
r`À $x$ fixé dans $[0 ; ${a}]$, entre quelles valeurs $y$ varie-t-il ?`,
r`Le changement de variables $x = ${co(a, 'u')}$, $y = ${co(b, 'v')}$ ramène au triangle $u, v \geq 0$, $u + v \leq 1$.`,
r`Avec $x = ${co(a, 'u')}$ et $y = ${co(b, 'v')}$, l'intégrale vaut $${a}^{${p + 1}} \times ${b}^{${q + 1}}\iint_{u + v \leq 1} ${pw('u', p)}${pw('v', q)}\,du\,dv$. En intégrant d'abord en $v$ de $0$ à $1 - u$, on obtient $\int_0^1 ${pw('u', p)}\frac{(1 - u)^{${q + 1}}}{${q + 1}}\,du = \frac{${p}!\,${q}!}{${p + q + 2}!}$ (fonction bêta). Le résultat est $${U.frac(N, D)}$.`, inp(N, D));
},
couronne() {
const r1 = R(0, 2), r2 = r1 + R(1, 2);
const P = (e) => Math.pow(r2, e) - Math.pow(r1, e);
const kind = pick(['pow', 'pow', 'x2', 'y2', 'xy']);
let f, N, D, ang, e;
if (kind === 'pow') { const k = R(1, 3); f = k === 1 ? '(x^2 + y^2)' : `(x^2 + y^2)^{${k}}`; e = 2 * k + 2; N = P(e); D = k + 1; ang = r`2\pi`; }
else if (kind === 'xy') { f = 'x^2y^2'; e = 6; N = P(6); D = 24; ang = r`\int_0^{2\pi} \cos^2\theta\sin^2\theta\,d\theta = \frac{\pi}{4}`; }
else { f = kind === 'x2' ? 'x^2' : 'y^2'; e = 4; N = P(4); D = 4; ang = r`\int_0^{2\pi} ${kind === 'x2' ? r`\cos` : r`\sin`}^2\theta\,d\theta = \pi`; }
const dom = r1 === 0 ? `x^2 + y^2 \\leq ${r2 * r2}` : `${r1 * r1} \\leq x^2 + y^2 \\leq ${r2 * r2}`;
return ask(id, t, 'Intégrale en coordonnées polaires', 'Calculer une intégrale multiple',
r`Soit $D = \{(x, y) \in \mathbb{R}^2 : ${dom}\}$. L'intégrale $\displaystyle\iint_D ${f}\,dx\,dy$ est égale à $k\pi$. Donnez $k$.`,
F(N, D), [F(N * 2, D), F(N, 2 * D), F(P(e - 1) * e, D * (e - 1)), F(N, D * 2 + 1)],
r`Passez en coordonnées polaires, sans oublier le facteur $r$ du jacobien.`,
r`L'intégrale en $r$ est $\int_{${r1}}^{${r2}} r^{${e - 1}}\,dr$.`,
r`En coordonnées polaires, $dx\,dy = r\,dr\,d\theta$. L'intégrale est le produit de l'intégrale en $\theta$, soit $${ang}$, par $\int_{${r1}}^{${r2}} r^{${e - 1}}\,dr = ${U.frac(N, e)}$. Donc $k = ${U.frac(N, D)}$.`, inp(N, D));
},
derivee() {
const a = R(1, 4), x = R(1, 5), kind = pick(['cos', 'sin', 'exp', 'frullani']);
const ea = `e^{-${co(a, 't')}}`;
let f, N, D, d, val;
if (kind === 'cos') { f = r`\frac{1 - \cos(xt)}{t}${ea}`; d = r`\sin(xt)${ea}`; N = x; D = x * x + a * a; val = r`\frac{x}{x^2 + ${a * a}}`; }
else if (kind === 'sin') { f = r`\frac{\sin(xt)}{t}${ea}`; d = r`\cos(xt)${ea}`; N = a; D = x * x + a * a; val = r`\frac{${a}}{x^2 + ${a * a}}`; }
else if (kind === 'exp') { f = r`\frac{1 - e^{-xt}}{t}${ea}`; d = r`e^{-(x + ${a})t}`; N = 1; D = x + a; val = r`\frac{1}{x + ${a}}`; }
else { f = r`\frac{${ea} - e^{-xt}}{t}`; d = r`e^{-xt}`; N = 1; D = x; val = r`\frac{1}{x}`; }
return ask(id, t, 'Dérivée d\'une intégrale à paramètre', 'Étudier une fonction définie par une intégrale',
r`Pour $x > 0$, soit $F(x) = \displaystyle\int_0^{+\infty} ${f}\,dt$. Calculez $F'(${x})$.`,
F(N, D), [F(N + 1, D), F(N, D + 1), F(kind === 'cos' ? a : x, D), F(-N, D), F(N, D * D)],
r`Dérivez l'intégrande par rapport à $x$ : le facteur $\frac1t$ disparaît.`,
r`Dominez la dérivée partielle au voisinage de $x = ${x}$, puis calculez $\int_0^{+\infty} ${d}\,dt$.`,
r`La dérivée partielle de l'intégrande est $${d}$, dominée ${kind === 'frullani' ? r`pour $x \geq c > 0$ par la fonction $e^{-ct}$` : `par la fonction $${ea}$`}, intégrable et indépendante de $x$. Donc $F'(x) = \int_0^{+\infty} ${d}\,dt = ${val}$ et $F'(${x}) = ${U.frac(N, D)}$.`, inp(N, D));
},
exposants() {
const fr = [[1, 6], [1, 5], [1, 4], [1, 3], [2, 5], [1, 2], [3, 5], [2, 3], [3, 4], [4, 5], [5, 6], [1, 1]];
const i = R(0, fr.length - 2), j = R(i + 1, fr.length - 1);
const [a, b] = fr[i], [c, d] = fr[j], haut = Math.random() < 0.5;
const ex = (u, v) => (v === 1 ? 'x' : `x^{${u}/${v}}`);
const N = haut ? b : d, D = haut ? a : c;
return ask(id, t, 'Exposants d\'intégrabilité', 'Déterminer l\'appartenance à un espace de puissances intégrables',
r`Soit $f(x) = \dfrac{1}{${ex(a, b)} + ${ex(c, d)}}$ pour $x > 0$. L'ensemble des réels $p > 0$ tels que $f^p$ soit intégrable sur $]0 ; +\infty[$ est un intervalle ouvert. Quelle est sa borne ${haut ? 'supérieure' : 'inférieure'} ?`,
F(N, D), [F(D, N), haut ? F(d, c) : F(b, a), F(b * d, a * d + b * c), F(N + D, D)],
r`Cherchez un équivalent de $f$ en $0$ et un autre en $+\infty$ : le terme dominant n'est pas le même.`,
r`$x^{-s}$ est intégrable près de $0$ si et seulement si $s < 1$, et près de $+\infty$ si et seulement si $s > 1$.`,
r`En $0$, la plus petite puissance domine : $f(x)^p \sim x^{-${a === 1 && b === 1 ? '' : `${U.frac(a, b)}`}p}$, intégrable si et seulement si $p < ${U.frac(b, a)}$. En $+\infty$, la plus grande domine : $f(x)^p \sim x^{-${c === 1 && d === 1 ? '' : `${U.frac(c, d)}`}p}$, intégrable si et seulement si $p > ${U.frac(d, c)}$. L'ensemble cherché est $\left]${U.frac(d, c)} ; ${U.frac(b, a)}\right[$, de borne ${haut ? 'supérieure' : 'inférieure'} $${U.frac(N, D)}$.`, inp(N, D));
},
convolution() {
const a = R(-3, 1), b = a + R(1, 4), c = R(-3, 1), d = c + R(1, 4), h = R(1, 4), g = R(1, 3);
const x2 = R(2 * (a + c) + 1, 2 * (b + d) - 1);
const lo = Math.max(2 * a, x2 - 2 * d), hi = Math.min(2 * b, x2 - 2 * c), N = h * g * (hi - lo);
const ind = (k, u, v) => r`${k === 1 ? '' : k}\mathbf{1}_{[${u} ; ${v}]}`;
const x = U.frac(x2, 2);
return ask(id, t, 'Convolution de deux fonctions en escalier', 'Calculer un produit de convolution',
r`Soit $f = ${ind(h, a, b)}$ et $g = ${ind(g, c, d)}$ sur $\mathbb{R}$. Calculez $(f * g)\left(${x}\right)$.`,
F(N, 2), [[F(h * g * 2 * (b - a), 2), r`Vous avez intégré sur tout $[${a} ; ${b}]$ : pour certains de ces $y$, $g(x - y)$ est nul.`],
[F(h * g * 2 * (d - c), 2), r`Vous avez pris toute la longueur du support de $g$ : pour certaines de ces valeurs, $f(y)$ est nul.`],
[F(hi - lo, 2), r`C'est la longueur de l'intervalle où les deux facteurs sont non nuls. Quelle est la valeur du produit sur cet intervalle ?`],
[F(h * g * Math.max(0, Math.min(b, d) - Math.max(a, c)), 1), r`Vous avez croisé les supports de $f$ et de $g$. Or il faut $g(x - y) \neq 0$, et non $g(y) \neq 0$ : quels sont les $y$ possibles ?`],
[F(h * g * (b - a) * (d - c), 1), r`C'est le produit des intégrales de $f$ et de $g$, donc l'intégrale de $f * g$ sur $\mathbb{R}$, et non sa valeur en un point.`],
[F((h + g) * (hi - lo), 2), r`Vous avez ajouté les valeurs de $f$ et de $g$ : l'intégrale porte sur leur produit.`]],
r`$(f * g)(x) = \int_{\mathbb{R}} f(y)g(x - y)\,dy$ : pour quels $y$ l'intégrande est-il non nul ?`,
r`$g(x - y) \neq 0$ équivaut à $${U.poly([[1, 'x'], [-d, '']])} \leq y \leq ${U.poly([[1, 'x'], [-c, '']])}$. Intersectez avec $[${a} ; ${b}]$.`,
r`$f(y)g\left(${x} - y\right)$ vaut $${h * g}$ si $y \in [${a} ; ${b}] \cap \left[${U.frac(x2 - 2 * d, 2)} ; ${U.frac(x2 - 2 * c, 2)}\right]$, et $0$ sinon. Cette intersection est $\left[${U.frac(lo, 2)} ; ${U.frac(hi, 2)}\right]$, de longueur $${U.frac(hi - lo, 2)}$. Donc $(f * g)\left(${x}\right) = ${U.frac(N, 2)}$.`, inp(N, 2));
},
gauss() {
let a, b, c, D, s;
do { a = R(1, 6); c = R(1, 6); b = NZ(-4, 4); D = a * c - b * b; s = Math.round(Math.sqrt(D)); } while (D <= 0 || s * s !== D);
const Qf = U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']]);
return ask(id, t, 'Intégrale gaussienne du plan', 'Calculer une intégrale multiple',
r`L'intégrale $\displaystyle\iint_{\mathbb{R}^2} e^{-(${Qf})}\,dx\,dy$ est égale à $k\pi$. Donnez $k$.`,
F(1, s), [F(1, D), `$${s}$`, F(1, a * c), F(1, a + c), F(2, s)],
r`Écrivez la forme quadratique avec une matrice symétrique $S$ : l'intégrale ne dépend que de $\det S$.`,
r`Mettez la forme quadratique en somme de carrés, ou diagonalisez $S$ dans une base orthonormée. Le coefficient de $xy$ vaut $2s_{12}$.`,
r`La forme quadratique a pour matrice $S = ${mat([[a, b], [b, c]])}$, de déterminant $${D} > 0$ et de trace strictement positive : elle est définie positive. Dans une base orthonormée de vecteurs propres, l'intégrale devient $\int_{\mathbb{R}} e^{-\lambda u^2}\,du \int_{\mathbb{R}} e^{-\mu v^2}\,dv = \frac{\pi}{\sqrt{\lambda\mu}} = \frac{\pi}{\sqrt{\det S}}$. Donc $k = \frac{1}{\sqrt{${D}}} = ${U.frac(1, s)}$.`, inp(1, s));
}
};
const byTier = {
1: ['gammaDemi', 'convolution', 'triangle', 'couronne'],
2: ['dominee', 'triangle', 'couronne', 'derivee'],
3: ['dominee', 'derivee', 'exposants', 'gauss'],
4: ['exposants', 'gauss', 'derivee', 'dominee']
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
'agreg-17': ['L2-PAR', 'L2-MUL']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-17': ['Intégrale double sur un triangle', 'Intégrale gaussienne sur le plan']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-17"] = "a050aa";
