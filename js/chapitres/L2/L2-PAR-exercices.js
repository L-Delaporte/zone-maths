// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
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
const pf = (a) => (a[0] < 0 ? `- ${ff(-a[0], a[1])}` : `+ ${fq(a)}`);
const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
const rep = (l) => `(${l.join(';')})`;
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
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const aire = (pts, c = BLUE) => `<polygon points="${pts.map((p) => p.map(R2).join(',')).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="none"/>`;
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const erreur = (sujet, competence, banque, indice, indice2) => {
const e = pick(banque)(), j = rnd(0, Math.max(0, Math.min(e.k - 1, e.l.length - 2)));
return Object.assign(G._errorQuestion({ sujet, competence, intro: j ? `${e.i}\n\n**Déjà vérifié, sans erreur.** ${e.l.slice(0, j).join(' ')}` : e.i, lignes: e.l.slice(j), fausse: e.k - j, pourquoi: e.p, correction: e.c, indice: e.h || indice, indice2: e.h2 || indice2 }), { fautes: autresLignes(e.k - j) });
};
const reperer = (o, oui, non) => {
const j = rnd(1, 3);
return G._multiQuestion({ titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2, propositions: melange(oui.map(([t, p]) => propo(t, true, p))).slice(0, j).concat(melange(non.map(([t, p]) => propo(t, false, p))).slice(0, 4 - j)) });
};
const INF = r`+\infty`;
const parDomaine = () => {
const a = rnd(1, 4), b = rnd(-5, 6, [0]), z = rnd(0, 3), e = lin([a, b], ['x', '']), m = z === 2 ? sim(1 - b, a) : z === 1 ? sim(-b, a) : sim(-1 - b, a);
const [I, cond, why] = [
[r`\int_{0}^{1} t^{${e}}\, dt`, r`${e} > -1`, r`Le seul problème est en $0$, où $t^\beta$ est intégrable si et seulement si $\beta > -1$`],
[r`\int_{0}^{+\infty} e^{-(${e})t}\, dt`, r`${e} > 0`, r`Le seul problème est en $+\infty$, où $e^{-ct}$ est intégrable si et seulement si $c > 0$`],
[r`\int_{1}^{+\infty} \frac{1}{t^{${e}}}\, dt`, r`${e} > 1`, r`Le seul problème est en $+\infty$ : c'est une intégrale de Riemann, qui converge si et seulement si l'exposant est strictement supérieur à $1$`],
[r`\int_{0}^{+\infty} t^{${e}}e^{-t}\, dt`, r`${e} > -1`, r`En $+\infty$, l'exponentielle l'emporte toujours. En $0$, la fonction est équivalente à $t^{${e}}$, intégrable si et seulement si l'exposant est strictement supérieur à $-1$`]
][z];
return exo({
title: 'Domaine de définition d\'une intégrale à paramètre', skill: 'Trouver pour quels paramètres l\'intégrale converge',
statement: r`On pose $F(x) = ${I}$. Cette intégrale converge si et seulement si $x > m$.

**Que vaut $m$ ?**`,
answer: rq(m), placeholder: 'Entier ou fraction',
hint1: r`Fixe $x$ : la variable d'intégration est $t$. Quelle borne pose problème ?`, hint2: r`La condition à résoudre est $${cond}$.`,
solution: r`${why}.

La condition est donc $${cond}$, c'est-à-dire $x > ${fq(m)}$.

C'est toujours la première étape : avant de parler de continuité ou de dérivée, on vérifie que $F(x)$ existe.`
});
};
const parSimple = () => {
const a = rnd(2, 7), b = rnd(1, 9), c = rnd(1, 5), z = rnd(0, 4), u = pick([[1, 2], [1, 3], [2, 1], [3, 1], [3, 2], [2, 3]]);
const [f, l, why] = [
[r`\frac{${a}n + ${b}t}{${co(c)}n + t^2}`, sim(a, c), r`$t$ est fixé : on divise en haut et en bas par $n$, et $\frac{t}{n} \to 0$, $\frac{t^2}{n} \to 0$`],
[r`n\ln\left(1 + \frac{${a}t}{n}\right)`, fois([a, 1], u), r`$\ln(1 + h) \sim h$ quand $h \to 0$, avec $h = \frac{${a}t}{n}$. La limite est donc $${a}t$`],
[r`n\sin\left(\frac{${a}t}{n}\right)`, fois([a, 1], u), r`$\sin(h) \sim h$ quand $h \to 0$, avec $h = \frac{${a}t}{n}$. La limite est donc $${a}t$`],
[r`\frac{${a}t^n + ${b}}{t^n + ${c}}`, val(u) < 1 ? sim(b, c) : [a, 1], val(u) < 1 ? r`$0 < t < 1$, donc $t^n \to 0$ et le quotient tend vers $${ff(b, c)}$` : r`$t > 1$, donc $t^n \to +\infty$. On divise en haut et en bas par $t^n$ : le quotient tend vers $${a}$`],
[r`\frac{${a}t + ${b}e^{-nt}}{1 + ${c}e^{-nt}}`, fois([a, 1], u), r`$t > 0$, donc $e^{-nt} \to 0$. La limite est donc $${a}t$`]
][z];
return exo({
title: 'Limite simple en un point fixé', skill: 'Fixer $t$ avant de faire tendre $n$ vers l\'infini',
statement: r`Pour $n \ge 1$ et $t > 0$, on pose $f_n(t) = ${f}$. La suite $(f_n)$ converge simplement vers une fonction $f$.

**Calculer $f\left(${fq(u)}\right)$.**`,
answer: rq(l), placeholder: 'Entier ou fraction',
hint1: r`Remplace $t$ par $${fq(u)}$ : il reste une suite de nombres qui dépend de $n$.`, hint2: z === 1 || z === 2 ? 'Utilise un équivalent en $0$.' : z === 0 ? 'Repère les termes qui dominent quand $n$ est grand.' : 'Que devient la puissance ou l\'exponentielle quand $n \\to +\\infty$ ?',
solution: r`${why}.

En $t = ${fq(u)}$, on obtient $f\left(${fq(u)}\right) = ${fq(l)}$.

Dans le théorème de convergence dominée, la première hypothèse est cette limite, calculée à $t$ fixé.`
});
};
const parGamma = () => {
const h = rnd(0, 1), n = rnd(1, 9), x = h ? sim(2 * n - 1, 2) : [n, 1], k = fois(x, plus(x, [1, 1]));
return exo({
title: 'Retrouver x avec la fonction Gamma', skill: 'Utiliser l\'équation $\\Gamma(x + 1) = x\\,\\Gamma(x)$',
statement: r`Soit $x > 0$ tel que $\Gamma(x + 2) = ${fq(k)} \times \Gamma(x)$.

**Que vaut $x$ ?**`,
answer: rq(x), placeholder: 'Entier ou fraction',
hint1: r`Applique deux fois $\Gamma(z + 1) = z\,\Gamma(z)$.`, hint2: r`$\Gamma(x + 2) = (x + 1)\,\Gamma(x + 1) = x(x + 1)\,\Gamma(x)$, et $\Gamma(x) > 0$.`,
solution: r`On a $\Gamma(x + 2) = (x + 1)\,\Gamma(x + 1) = (x + 1)x\,\Gamma(x)$. Comme $\Gamma(x) > 0$, on peut simplifier :
$$x(x + 1) = ${fq(k)}.$$

Les solutions de $x^2 + x - ${fq(k)} = 0$ sont $${fq(x)}$ et $${fq(moins([-1, 1], x))}$. Comme $x > 0$, on garde $x = ${fq(x)}$.`
});
};
const parDominantes = () => {
const k = rnd(1, 5), c = rnd(2, 5), z = rnd(0, 2), N = [r`\cos(xt)`, r`\sin(xt)`, 'e^{-xt}'][z], ou = z === 2 ? r`x \in [0 ; +\infty[` : r`x \in \mathbb{R}`;
return reperer({
titre: 'Reconnaître une bonne fonction dominante', competence: 'Vérifier l\'hypothèse de domination',
sujet: r`On étudie $F(x) = \int_0^{+\infty} \frac{${N}}{t^2 + ${k}}\, dt$ pour $${ou}$. Quelles fonctions $\varphi$ permettent d'appliquer le théorème de continuité, avec la **même** fonction $\varphi$ pour tous ces $x$ ?`,
indice: r`Une fonction dominante doit majorer la valeur absolue pour tous les $x$, ne pas dépendre de $x$ et être intégrable sur $[0 ; +\infty[$.`,
indice2: r`On a $\left|${N}\right| \le 1$. Pense à vérifier l'intégrabilité en $+\infty$, et aussi en $0$.`
}, [
[r`$\varphi(t) = \frac{1}{t^2 + ${k}}$`, r`C'est la majoration la plus directe, et cette fonction est intégrable.`],
[r`$\varphi(t) = \frac{${c}}{t^2 + ${k}}$`, r`Elle est plus grande que nécessaire, mais elle majore et elle est intégrable : cela suffit.`],
[r`$\varphi(t) = \frac{${k + c}}{${k}(t^2 + 1)}$`, r`On a $\frac{1}{t^2 + ${k}} \le \frac{1}{t^2 + 1}$, et le facteur $\frac{${k + c}}{${k}}$ est supérieur à $1$. Elle est intégrable.`]
], [
[r`$\varphi(t) = \frac{1}{${k + c}(t^2 + ${k})}$`, r`Elle est trop petite : pour $x$ proche de $0$ ou bien choisi, la fonction étudiée la dépasse.`],
[r`$\varphi(t) = \frac{1}{${k}}$`, r`Elle majore, mais une constante non nulle n'est pas intégrable sur $[0 ; +\infty[$.`],
[r`$\varphi(t) = \frac{1}{t + ${k}}$`, r`Elle n'est pas intégrable en $+\infty$ : elle est équivalente à $\frac{1}{t}$.`],
[r`$\varphi(t) = \frac{1}{t^2}$`, r`Elle majore, mais elle n'est pas intégrable en $0$.`],
[r`$\varphi(t) = \frac{${z === 2 ? N : `|${N}|`}}{t^2 + ${k}}$`, r`Elle dépend de $x$ : ce n'est pas une fonction dominante.`]
]);
};
const parMeilleure = () => {
const p = rnd(1, 3), a = rnd(1, 4), b = a + rnd(1, 3), c = rnd(1, 4), f = [r`\cos(t)`, r`\sin(xt)`, ''][rnd(0, 2)], g = `${co(c)}${pui('x', p)}`, C = c * b ** p;
return exo({
title: 'Dominer sur un segment de paramètres', skill: 'Construire une fonction dominante indépendante du paramètre',
statement: r`Pour $x \in [${a} ; ${b}]$ et $t \ge 0$, soit $f(x, t) = ${g}e^{-xt}${f}$. On majore ${f === r`\cos(t)` ? r`$|\cos(t)|$ par $1$` : f ? r`$|\sin(xt)|$ par $1$` : 'chaque facteur séparément'}, et on cherche une domination
$$|f(x, t)| \le C\,e^{-kt} \text{ pour tous } x \in [${a} ; ${b}] \text{ et } t \ge 0,$$
avec la plus petite constante $C$ et le plus grand $k$ que donne cette méthode.

**Donner le couple $(C ; k)$.**`,
answer: rep([C, a]), placeholder: 'Ex. : (9 ; 1)',
hint1: r`Les deux facteurs qui contiennent $x$ ne sont pas maximaux pour la même valeur de $x$.`, hint2: r`$${g}$ augmente avec $x$, alors que $e^{-xt}$ diminue quand $x$ augmente.`,
solution: r`• Sur $[${a} ; ${b}]$, $${g} \le ${c > 1 ? `${c} \\times ` : ''}${pui(b, p)}${c > 1 || p > 1 ? ` = ${C}` : ''}$, atteint en $x = ${b}$.

• Pour $t \ge 0$, $e^{-xt} \le e^{-${co(a)}t}$, avec égalité en $x = ${a}$.

Donc $|f(x, t)| \le ${C}e^{-${co(a)}t}$, et $(C ; k) = (${C} ; ${a})$. Cette fonction ne dépend plus de $x$ et elle est intégrable, car $${a} > 0$.

Sur $]0 ; +\infty[$ tout entier, on ne pourrait pas choisir un $k > 0$ : c'est pourquoi on domine **segment par segment**.`
});
};
const parMorceaux = () => {
const a = rnd(1, 9), b = rnd(-6, 9, [0, a]), p = rnd(2, 5), c = rnd(2, 5), z = rnd(0, 1), v = z ? [a + b * (c - 1), 1] : plus([a, 1], [b, p - 1]);
return exo({
title: 'Limite d\'intégrales avec des puissances', skill: 'Appliquer le théorème de convergence dominée en coupant l\'intervalle',
statement: r`**Calculer** $\displaystyle \lim_{n \to +\infty} \int_{0}^{${z ? c : INF}} ${z ? r`\frac{${a} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t^n}{1 + t^n}` : r`\frac{${a} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}t^n}{1 + t^{n + ${p}}}`}\, dt$.`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Fixe $t$ : la limite n'est pas la même selon que $t < 1$ ou $t > 1$.`, hint2: r`Pour $t < 1$, la limite est $${a}$. Pour $t > 1$, divise en haut et en bas par $t^n$.`,
solution: r`**Limite simple.** Pour $0 \le t < 1$, $t^n \to 0$ et la fonction tend vers $${a}$. Pour $t > 1$, elle tend vers $${z ? b : r`\frac{${b}}{t^${p}}`.replace(r`\frac{-`, r`-\frac{`)}$. La valeur en $t = 1$ ne compte pas.

**Domination.** ${z ? r`Sur le segment $[0 ; ${c}]$, la valeur absolue est majorée par la constante $${Math.max(a, Math.abs(b))}$, qui est intégrable.` : r`Sur $[0 ; 1]$, la valeur absolue est majorée par $${a + Math.abs(b)}$ ; sur $[1 ; +\infty[$, elle est majorée par $\frac{${a + Math.abs(b)}}{t^${p}}$. Ces fonctions sont intégrables et ne dépendent pas de $n$.`}

**Conclusion.** La limite vaut ${z ? r`$${a} \times 1 ${b < 0 ? '-' : '+'} ${Math.abs(b)} \times ${c - 1} = ${fq(v)}$` : r`$\int_0^1 ${a}\, dt + \int_1^{+\infty} ${b < 0 ? '-' : ''}\frac{${Math.abs(b)}}{t^${p}}\, dt = ${a} ${pf(sim(b, p - 1))} = ${fq(v)}$`}.`
});
};
const parSeconde = () => {
const a = rnd(1, 3), b = rnd(-3, 4), c = rnd(1, 5), w = rnd(1, 3), g = lin([b, c], ['t', '']), v = fois([-w * w, 1], plus(sim(6 * b, a ** 4), sim(2 * c, a ** 3)));
if (!v[0]) return parSeconde();
return exo({
title: 'Dériver deux fois sous l\'intégrale', skill: 'Dériver par rapport au paramètre, puis calculer en un point',
statement: r`Soit $F(x) = \int_{0}^{+\infty} ${b ? `(${g})` : co(c)}\,e^{-${co(a)}t}\cos(${co(w)}xt)\, dt$ pour $x \in \mathbb{R}$. **Calculer $F''(0)$.**`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Dérive deux fois $\cos(${co(w)}xt)$ **par rapport à $x$**, à $t$ fixé.`, hint2: r`En $x = 0$, il reste $-${w > 1 ? `${w * w}` : ''}\int_0^{+\infty} t^2 ${b ? `(${g})` : r`\times ${c}`.replace(String.raw`\times 1`, '')}\,e^{-${co(a)}t}\, dt$. Rappel : $\int_0^{+\infty} t^ne^{-at}\, dt = \frac{n!}{a^{n+1}}$.`,
solution: r`**Justification.** Les dérivées partielles par rapport à $x$ sont majorées, en valeur absolue, par $${b ? `${co(w)}t\\,|${g}|` : `${co(c * w)}t`}\,e^{-${co(a)}t}$ et $${b ? `${co(w * w)}t^2|${g}|` : `${co(c * w * w)}t^2`}\,e^{-${co(a)}t}$. Ces fonctions sont intégrables et ne dépendent pas de $x$ : $F$ est deux fois dérivable et on dérive sous l'intégrale.

**Calcul.** $F''(x) = -${w > 1 ? w * w : ''}\int_0^{+\infty} t^2${b ? `(${g})` : r` \times ${c}`.replace(String.raw` \times 1`, '')}\,e^{-${co(a)}t}\cos(${co(w)}xt)\, dt$. En $0$, le cosinus vaut $1$ :
$$F''(0) = -${w > 1 ? r`${w * w}\left(` : r`\left(`}${b ? r`${b < 0 ? '-' : ''}${Math.abs(b) > 1 ? r`${Math.abs(b)} \times ` : ''}${ff(6, a ** 4)} + ` : ''}${c > 1 ? r`${c} \times ` : ''}${ff(2, a ** 3)}\right) = ${fq(v)}.$$`
});
};
const parBornes = () => {
const a = rnd(-5, 9), b = rnd(-5, 9, [a]), m = rnd(0, 4), c = rnd(1, 4), z = rnd(0, 1), n = m + 1, A = sim(a, n), B = sim(b, n);
const f = z ? r`\frac{${lin([a], [''])} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}xt}{1 + xt}` : `(${lin([b, a - b], ['', 'e^{-xt}']).replace(/^0/, '')})`;
if (!a || !b || (z ? 0 : a === b)) return parBornes();
return exo({
title: 'Limites d\'une intégrale à paramètre', skill: 'Utiliser la convergence dominée avec un paramètre réel',
statement: r`Pour $x > 0$, on pose $F(x) = \int_{0}^{1} ${co(c)}${m ? pui('t', m) : c > 1 ? r` \times ` : ''}${f}\, dt$.

**Donner le couple $\left(\lim_{x \to 0} F(x) ; \lim_{x \to +\infty} F(x)\right)$.**`,
answer: rep([rq(sim(c * a, n)), rq(sim(c * b, n))]), placeholder: 'Ex. : (3/2 ; 1)',
hint1: r`Fixe $t \in {]0 ; 1]}$ et cherche la limite de la fonction à intégrer quand $x \to 0$, puis quand $x \to +\infty$.`, hint2: z ? r`Le quotient tend vers $${a}$ quand $x \to 0$. Pour $x \to +\infty$, divise en haut et en bas par $xt$.` : r`$e^{-xt}$ tend vers $1$ quand $x \to 0$, et vers $0$ quand $x \to +\infty$ (pour $t > 0$).`,
solution: r`**Domination.** Pour $x > 0$ et $t \in {]0 ; 1]}$, ${z ? r`le quotient est compris entre $${Math.min(a, b)}$ et $${Math.max(a, b)}$ : c'est une moyenne de $${a}$ et $${b}$ avec les poids $\frac{1}{1 + xt}$ et $\frac{xt}{1 + xt}$` : r`$0 \le e^{-xt} \le 1$, donc la parenthèse est comprise entre $${Math.min(a, b)}$ et $${Math.max(a, b)}$`}. La fonction est dominée par $${c * Math.max(Math.abs(a), Math.abs(b))}$, intégrable sur $[0 ; 1]$.

**Quand $x \to 0$.** La fonction tend vers $${m ? lin([c * a], [pui('t', m)]) : c * a}$, et $F(x) \to ${m ? r`${c * a} \times ${ff(1, n)} = ` : ''}${fq(sim(c * a, n))}$.

**Quand $x \to +\infty$.** Pour $t > 0$ fixé, la fonction tend vers $${m ? lin([c * b], [pui('t', m)]) : c * b}$, et $F(x) \to ${m ? r`${c * b} \times ${ff(1, n)} = ` : ''}${fq(sim(c * b, n))}$.

On passe d'un paramètre réel à une suite en prenant une suite $(x_n)$ quelconque qui tend vers la limite voulue.`
});
};
const parDefaut = () => {
const a = rnd(1, 7), b = rnd(1, 9), c = rnd(1, 5), z = rnd(0, 2), B = sim(b, c), A = plus([a, 1], B), av = a === 1 ? '' : r`On multiplie par $${a}$. `;
const [f, why, pq] = [
[r`\frac{${a === 1 ? '' : a}n}{(n + t)^2}`, r`\int_0^{+\infty} \frac{n}{(n + t)^2}\, dt = \left[-\frac{n}{n + t}\right]_0^{+\infty} = 1`, 'La courbe s\'étale vers l\'infini en gardant la même aire.'],
[r`${co(a)}ne^{-nt}`, r`\int_0^{+\infty} ne^{-nt}\, dt = \left[-e^{-nt}\right]_0^{+\infty} = 1`, 'La courbe se concentre près de $0$ en gardant la même aire.'],
[r`\frac{${a}}{n}e^{-t/n}`, r`\int_0^{+\infty} \frac{1}{n}e^{-t/n}\, dt = \left[-e^{-t/n}\right]_0^{+\infty} = 1`, 'La courbe s\'étale vers l\'infini en gardant la même aire.']
][z];
return exo({
title: 'Quand la domination est impossible', skill: 'Comparer la limite des intégrales et l\'intégrale de la limite',
statement: r`Pour $n \ge 1$ et $t > 0$, soit $f_n(t) = ${f} + ${co(b)}e^{-${co(c)}t}$, et $f$ la limite simple de $(f_n)$.

**Donner le couple $(L ; I)$, avec $L = \lim_{n \to +\infty} \int_{0}^{+\infty} f_n(t)\, dt$ et $I = \int_{0}^{+\infty} f(t)\, dt$.**`,
answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (7/2 ; 3/2)',
hint1: r`Calcule séparément l'intégrale de chaque terme. Le second ne dépend pas de $n$.`, hint2: r`Le premier terme tend vers $0$ pour chaque $t > 0$, mais son intégrale ne dépend pas de $n$.`,
solution: r`**Limite simple.** Pour $t > 0$ fixé, le premier terme tend vers $0$. Donc $f(t) = ${co(b)}e^{-${co(c)}t}$ et $I = ${fq(B)}$.

**Limite des intégrales.** $${why}$. ${av}Donc $\int_0^{+\infty} f_n = ${a} + ${fq(B)} = ${fq(A)}$ pour tout $n$, et $L = ${fq(A)}$.

**Conclusion.** $L \neq I$ : aucune fonction intégrable ne domine toutes les $f_n$, sinon le théorème donnerait l'égalité. ${pq}`
});
};
const parLog = () => {
const n = rnd(1, 3), a = rnd(0, 4), k = rnd(1, 6), F = [0, 1, 2, 6][n], v = sim((n % 2 ? -1 : 1) * F * k, (a + 1) ** (n + 1));
return exo({
title: 'Puissance de logarithme par dérivation', skill: 'Obtenir une intégrale en dérivant par rapport à un paramètre',
statement: r`Pour $x > -1$, on rappelle que $\int_0^1 t^x\, dt = \frac{1}{x + 1}$.

**En déduire $I = \int_{0}^{1} ${co(k)}${pui('t', a)}${n === 1 ? r`\ln(t)` : `\\big(\\ln(t)\\big)^${n}`}\, dt$.**`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Quelle est la dérivée de $x \mapsto t^x = e^{x\ln(t)}$ ? Combien de fois faut-il dériver ?`, hint2: r`En dérivant $${n}$ fois, $\int_0^1 t^x\big(\ln(t)\big)^{${n}}\, dt = \frac{${n % 2 ? '-' : ''}${F}}{(x + 1)^${n + 1}}$. Quelle valeur de $x$ faut-il prendre ?`.replace('^{1}', ''),
solution: r`**Dérivation.** On a $\frac{\partial}{\partial x}t^x = t^x\ln(t)$ : chaque dérivation fait apparaître un facteur $\ln(t)$. Sur $[c ; +\infty[$ avec $c > -1$, on domine par $t^c|\ln(t)|^j$, intégrable sur $]0 ; 1]$ : on peut dériver sous l'intégrale.

**Autre membre.** ${n === 1 ? r`La dérivée de $\frac{1}{x + 1}$ est $-\frac{1}{(x + 1)^2}$.` : r`La dérivée d'ordre $${n}$ de $\frac{1}{x + 1}$ est $\frac{${n % 2 ? '-' : ''}${F}}{(x + 1)^${n + 1}}$.`}

**En $x = ${a}$.** $I = ${k > 1 ? r`${k} \times ` : ''}\left(${n % 2 ? '-' : ''}\frac{${F}}{${a + 1}^${n + 1}}\right) = ${fq(v)}$.

**Contrôle du signe.** Sur $]0 ; 1[$, $\ln(t) < 0$ : l'intégrale est ${n % 2 ? 'négative' : 'positive'}.`
});
};
const parErreur = () => erreur('intégrale à paramètre', 'Contrôler les hypothèses de domination et de dérivation', [
() => { const k = rnd(1, 8); return { i: r`Un étudiant étudie $I_n = \int_0^1 \frac{t^n}{t + ${k}}\, dt$ quand $n \to +\infty$.`, k: 4, l: [
r`Pour chaque $t \in [0 ; 1[$, $\frac{t^n}{t + ${k}} \to 0$ quand $n \to +\infty$.`, r`Pour tous $n$ et $t \in [0 ; 1]$, on a $0 \le \frac{t^n}{t + ${k}} \le ${ff(1, k)}$, et cette constante est intégrable sur $[0 ; 1]$.`, r`D'après le théorème de convergence dominée, $I_n \to 0$.`, r`Comme $I_n \to 0$, on a aussi $nI_n \to 0$.`, r`Donc $I_n$ est négligeable devant $\frac{1}{n}$.`],
p: r`$nI_n$ est un produit de la forme « $\infty \times 0$ » : sa limite ne se déduit pas de celle de $I_n$.`, c: r`En intégrant par parties, $I_n = \frac{1}{n + 1}\left(${ff(1, k + 1)} + \int_0^1 \frac{t^{n+1}}{(t + ${k})^2}\, dt\right)$, et la dernière intégrale tend vers $0$. Donc $nI_n \to ${ff(1, k + 1)}$.` }; },
() => { const a = rnd(1, 6); return { i: r`Un étudiant cherche la limite de $I_n = \int_0^{+\infty} f_n(t)\, dt$, avec $f_n(t) = \frac{${a}}{n}e^{-t/n}$.`, k: 3, l: [
r`Pour chaque $t \ge 0$, $f_n(t) \to 0$ quand $n \to +\infty$.`, r`Pour $n \ge 1$ et $t \ge 0$, on a $0 \le f_n(t) \le ${a}$.`, r`La constante $${a}$ ne dépend pas de $n$ : le théorème de convergence dominée donne $I_n \to 0$.`, r`En particulier, $I_n \le \frac{1}{10}$ à partir d'un certain rang.`],
p: r`La fonction dominante doit être **intégrable** sur $[0 ; +\infty[$. Une constante non nulle ne l'est pas.`, c: r`On calcule directement : $I_n = \left[-${co(a)}e^{-t/n}\right]_0^{+\infty} = ${a}$ pour tout $n$. La limite est $${a}$, pas $0$.` }; },
() => { const k = rnd(1, 5); return { i: r`Un étudiant étudie la continuité de $F(x) = \int_0^{+\infty} \frac{e^{-xt}}{t + ${k}}\, dt$ sur $]0 ; +\infty[$.`, k: 3, l: [
r`Pour chaque $t \ge 0$, la fonction $x \mapsto \frac{e^{-xt}}{t + ${k}}$ est continue.`, r`Pour $x > 0$ et $t \ge 0$, on a $\left|\frac{e^{-xt}}{t + ${k}}\right| \le ${k === 1 ? '' : r`\frac{1}{${k}}`}e^{-xt}$.`, r`La fonction $\varphi(t) = ${k === 1 ? '' : r`\frac{1}{${k}}`}e^{-xt}$ est intégrable : l'hypothèse de domination est vérifiée, donc $F$ est continue.`, r`En particulier, $F(x) \to F(1)$ quand $x \to 1$.`],
p: r`Cette fonction $\varphi$ **dépend de $x$** : ce n'est pas une domination. La conclusion est juste, mais pas l'argument.`, c: r`Soit $a > 0$. Pour $x \ge a$, $\frac{e^{-xt}}{t + ${k}} \le ${k === 1 ? '' : r`\frac{1}{${k}}`}e^{-at}$, intégrable et indépendante de $x$. Donc $F$ est continue sur $[a ; +\infty[$ pour tout $a > 0$, donc sur $]0 ; +\infty[$.` }; },
() => { const k = rnd(2, 6); return { i: r`Un étudiant dérive $F(x) = \int_0^1 e^{-${k}xt^2}\, dt$ sur $\mathbb{R}$.`, k: 2, l: [
r`La fonction $(x, t) \mapsto e^{-${k}xt^2}$ est de classe $\mathcal{C}^1$ sur $\mathbb{R} \times [0 ; 1]$.`, r`La dérivée partielle par rapport à $x$ de la fonction à intégrer est $-${2 * k}xt\,e^{-${k}xt^2}$.`, r`Elle est continue sur $\mathbb{R} \times [0 ; 1]$, donc on peut dériver sous l'intégrale.`, r`Donc $F'(x) = -${2 * k}x\int_0^1 t\,e^{-${k}xt^2}\, dt$.`],
p: r`Il a dérivé par rapport à $t$. Le paramètre est $x$ : la dérivée partielle est $-${k}t^2e^{-${k}xt^2}$.`, c: r`$F'(x) = -${k}\int_0^1 t^2e^{-${k}xt^2}\, dt$. L'argument de continuité sur un segment est correct.` }; },
() => { const k = rnd(4, 7); return { i: r`Un étudiant calcule $\Gamma(${k})$.`, k: 3, l: [
r`Pour tout $x > 0$, $\Gamma(x + 1) = x\,\Gamma(x)$.`, r`On a $\Gamma(1) = \int_0^{+\infty} e^{-t}\, dt = 1$.`, r`Par récurrence, $\Gamma(n) = n!$ pour tout entier $n \ge 1$.`, r`Donc $\Gamma(${k}) = ${G.factorial ? G.factorial(k) : [24, 120, 720, 5040][k - 4]}$.`],
p: r`Il y a un décalage : $\Gamma(2) = 1 \times \Gamma(1) = 1 = 1!$, donc $\Gamma(n) = (n - 1)!$.`, c: r`$\Gamma(${k}) = ${k - 1}! = ${[6, 24, 120, 720][k - 4]}$.` }; },
() => { const k = rnd(2, 7); return { i: r`Un étudiant dérive $F(x) = \int_0^{x} \cos(${k}xt)\, dt$ sur $\mathbb{R}$.`, k: 2, l: [
r`La fonction $(x, t) \mapsto \cos(${k}xt)$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$.`, r`On dérive sous l'intégrale : $F'(x) = -\int_0^{x} ${k}t\sin(${k}xt)\, dt$.`, r`En particulier, $F'(0) = 0$.`],
p: r`La borne dépend aussi de $x$ : il manque le terme $\cos(${k}x^2)$, qui vient de la variation de la borne.`, c: r`$F'(x) = \cos(${k}x^2) - \int_0^x ${k}t\sin(${k}xt)\, dt$, donc $F'(0) = 1$. On le retrouve en calculant $F(x) = \frac{\sin(${k}x^2)}{${k}x} \sim x$.` }; }
], 'Pour chaque majoration, pose trois questions : est-elle vraie pour tous les paramètres ? dépend-elle du paramètre ? est-elle intégrable ?', 'Contrôle aussi les calculs sur un cas simple : une petite valeur de $n$, ou $x = 0$.');
const parManque = () => manque([
{ s: r`Les $f_n$ sont continues et intégrables sur $[0 ; +\infty[$ et $(f_n)$ converge simplement vers une fonction continue intégrable $f$.`, c: r`$\int_0^{+\infty} f_n \to \int_0^{+\infty} f$.`, h: [r`Il existe $\varphi$ intégrable telle que $|f_n(t)| \le \varphi(t)$ pour tous $n$ et $t$.`, r`$(f_n)$ converge uniformément vers $f$ sur $[0 ; +\infty[$.`, r`Les $f_n$ sont positives.`, r`Pour tous $n$ et $t$, $|f_n(t)| \le 1$.`],
f: [
r`Sur $[0 ; +\infty[$, une aire peut s'étaler : $\frac{1}{n}e^{-t/n}$ converge uniformément vers $0$, mais son intégrale vaut toujours $1$.`,
r`$\frac{1}{n}e^{-t/n}$ est positive et converge vers $0$, mais son intégrale vaut toujours $1$.`,
r`La constante $1$ n'est pas intégrable sur $[0 ; +\infty[$. Teste avec $\frac{1}{n}e^{-t/n}$, dont l'intégrale vaut toujours $1$.`
],
p: r`C'est exactement l'hypothèse du théorème de convergence dominée.

Contre-exemple pour les autres : $f_n(t) = \frac{1}{n}e^{-t/n}$, pour $n \ge 1$. Elle est positive, majorée par $1$ et converge uniformément vers $0$, mais son intégrale vaut toujours $1$.` },
{ s: r`$f$ est continue sur $\mathbb{R} \times [0 ; +\infty[$ et, pour chaque $x$, $t \mapsto f(x, t)$ est intégrable. On pose $F(x) = \int_0^{+\infty} f(x, t)\, dt$.`, c: r`$F$ est continue sur $\mathbb{R}$.`, h: [r`Sur chaque segment $[a ; b]$ de valeurs de $x$, $|f(x, t)|$ est majoré par une fonction intégrable de $t$ seul.`, r`$f$ est bornée.`, r`$f$ est positive.`, r`$f$ est de classe $\mathcal{C}^1$.`],
f: [
r`Une constante n'est pas intégrable sur $[0 ; +\infty[$ : borner $f$ ne permet pas d'appliquer le théorème de convergence dominée.`,
r`Le signe de $f$ ne contrôle pas la façon dont l'aire s'étale quand $x$ varie : teste avec $f(x, t) = x^2e^{-x^2(t + 1)}$ en $0$.`,
r`La régularité de $f$ ne suffit pas : $f(x, t) = x^2e^{-x^2(t + 1)}$ est de classe $\mathcal{C}^1$, mais $F(0) = 0$ et $F(x) = e^{-x^2}$ sinon.`
],
p: r`C'est la domination locale : elle donne la continuité sur chaque segment, donc sur $\mathbb{R}$.

Contre-exemple pour les autres : $f(x, t) = x^2e^{-x^2(t + 1)}$, positive, bornée et de classe $\mathcal{C}^1$. On trouve $F(0) = 0$ et $F(x) = e^{-x^2}$ si $x \neq 0$ : $F$ n'est pas continue en $0$.` },
{ s: r`$f$ et $\frac{\partial f}{\partial x}$ sont continues sur $\mathbb{R} \times [0 ; +\infty[$, et $F(x) = \int_0^{+\infty} f(x, t)\, dt$ existe pour tout $x$.`, c: r`$F'(x) = \int_0^{+\infty} \frac{\partial f}{\partial x}(x, t)\, dt$ pour tout $x$.`, h: [r`Sur chaque segment de valeurs de $x$, $\left|\frac{\partial f}{\partial x}(x, t)\right|$ est majoré par une fonction intégrable de $t$ seul.`, r`Sur chaque segment de valeurs de $x$, $|f(x, t)|$ est majoré par une fonction intégrable de $t$ seul.`, r`Pour chaque $x$, $t \mapsto \frac{\partial f}{\partial x}(x, t)$ est intégrable.`, r`$F$ est dérivable.`],
f: [
r`Cette domination donne la continuité de $F$. Pour dériver, quelle fonction passe sous l'intégrale ?`,
r`Cela permet seulement d'écrire l'intégrale de droite. Avec $f(x, t) = x^3e^{-x^2t}$, elle vaut $0$ en $x = 0$, alors que $F'(0) = 1$.`,
r`$F$ peut être dérivable sans que la formule soit vraie : pour $f(x, t) = x^3e^{-x^2t}$, $F(x) = x$, mais l'intégrale de droite vaut $0$ en $x = 0$.`
],
p: r`Pour dériver, c'est la **dérivée partielle** qu'il faut dominer.

Contre-exemple pour les autres : $f(x, t) = x^3e^{-x^2t}$. On trouve $F(x) = x$, donc $F'(0) = 1$. Mais $\frac{\partial f}{\partial x}(0, t) = 0$ pour tout $t$, et l'intégrale de droite vaut $0$ en $x = 0$.` },
{ s: r`Les $u_n$ sont continues sur $[0 ; 1]$ et la série $\sum u_n(t)$ converge pour chaque $t$ vers $S(t)$.`, c: r`$\int_0^1 S = \sum_{n=0}^{+\infty} \int_0^1 u_n$.`, h: [r`La série $\sum \int_0^1 |u_n|$ converge et $S$ est continue.`, r`$S$ est continue.`, r`La série $\sum \int_0^1 u_n$ converge et $S$ est continue.`, r`Chaque $u_n$ est bornée et $S$ est continue.`],
f: [
r`La continuité de $S$ assure que son intégrale existe, pas qu'elle est égale à la somme des intégrales.`,
r`Avec $u_n = f_{n+1} - f_n$ et $f_n(t) = n^2t(1 - t)^n$, on a $S = 0$ sur $[0 ; 1]$, mais la somme des intégrales vaut $1$.`,
r`Une fonction continue sur $[0 ; 1]$ est toujours bornée : cela n'apporte rien. Il faut un contrôle sur toute la série.`
],
p: r`C'est le théorème d'intégration terme à terme : il demande la convergence de la série des intégrales des **valeurs absolues**.

Contre-exemple pour les autres : $u_n = f_{n+1} - f_n$ avec $f_n(t) = n^2t(1 - t)^n$. La somme $S$ est nulle, mais $\sum \int_0^1 u_n = \lim \int_0^1 f_n = 1$.` }
], 'Quel théorème donne cette conclusion ? Que faut-il majorer, et par quoi ?', r`Teste sur des fonctions dont l'aire reste constante en s'étalant ou en se concentrant, comme $\frac{1}{n}e^{-t/n}$.`);
const parJuger = () => juger({
titre: 'Intégrales à paramètre : juger des affirmations', competence: 'Connaître les hypothèses exactes des théorèmes',
sujet: r`On note $F(x) = \int_0^{+\infty} f(x, t)\, dt$, avec $f$ continue, et $\Gamma$ la fonction Gamma d'Euler.`,
vrai: [
propo(r`Pour montrer que $F$ est continue sur $]0 ; +\infty[$, il suffit de dominer $f$ sur chaque segment $[a ; b]$ contenu dans $]0 ; +\infty[$.`, true, r`La continuité est une propriété locale : tout $x > 0$ est à l'intérieur d'un tel segment.`),
propo(r`Pour tout $x > 0$, $\Gamma(x + 1) = x\,\Gamma(x)$.`, true, r`C'est une intégration par parties.`),
propo(r`Si $f(x, t)$ est croissante en $x$ pour chaque $t$, alors $F$ est croissante là où elle est définie.`, true, r`On intègre l'inégalité $f(x, t) \le f(x', t)$ : aucune domination n'est nécessaire.`),
propo(r`$\Gamma$ est convexe sur $]0 ; +\infty[$.`, true, r`En dérivant deux fois sous l'intégrale, $\Gamma''(x) = \int_0^{+\infty} \big(\ln(t)\big)^2t^{x-1}e^{-t}\, dt > 0$.`),
propo(r`Sur un segment, si des fonctions continues $f_n$ sont toutes majorées en valeur absolue par une même constante et convergent simplement vers $f$ continue, on peut échanger limite et intégrale.`, true, r`Une constante est intégrable sur un segment : le théorème de convergence dominée s'applique.`)
],
faux: [
propo(r`Si $(f_n)$ converge uniformément vers $f$ sur $[0 ; +\infty[$, alors $\int_0^{+\infty} f_n \to \int_0^{+\infty} f$.`, false, r`C'est vrai sur un segment, faux ici. Contre-exemple : $f_n(t) = \frac{1}{n}e^{-t/n}$.`),
propo(r`Si on ne peut pas dominer $f$, alors $F$ n'est pas continue.`, false, r`La domination est une condition **suffisante**. Quand elle échoue, on ne peut rien conclure sans autre étude.`),
propo(r`Pour tout entier $n \ge 1$, $\Gamma(n) = n!$.`, false, r`On a $\Gamma(n) = (n - 1)!$. Par exemple, $\Gamma(3) = 2$.`),
propo(r`$\varphi(t) = e^{-xt}$ est une fonction dominante acceptable pour étudier $F$ sur $]0 ; +\infty[$.`, false, r`Elle dépend du paramètre $x$ : ce n'est pas une domination.`),
propo(r`Pour dériver sous l'intégrale, il suffit de dominer $f$ elle-même.`, false, r`C'est la dérivée partielle $\frac{\partial f}{\partial x}$ qu'il faut dominer.`),
propo(r`L'intégrale $\int_0^{+\infty} t^{x-1}e^{-t}\, dt$ converge pour $x = 0$.`, false, r`En $0$, la fonction est équivalente à $\frac{1}{t}$, qui n'est pas intégrable.`)
],
indice: r`Récite les hypothèses de chaque théorème. Une condition suffisante n'est pas forcément nécessaire.`, indice2: r`Contre-exemple utile : $\frac{1}{n}e^{-t/n}$ sur $[0 ; +\infty[$. Pour $\Gamma$, calcule $\Gamma(1)$, $\Gamma(2)$ et $\Gamma(3)$.`
});
const parOrdre = () => pick([
() => preuve('continuité sous le signe intégrale', r`Soit $f$ continue sur $I \times J$, avec $|f(x, t)| \le \varphi(t)$ et $\varphi$ intégrable sur $J$. On admet le théorème de convergence dominée. On veut démontrer que $F(x) = \int_J f(x, t)\, dt$ est continue en $x_0 \in I$.`, [
r`Soit $(x_n)$ une suite quelconque de $I$ qui tend vers $x_0$. On pose $g_n(t) = f(x_n, t)$.`, r`Pour chaque $t$, la continuité de $f$ donne $g_n(t) \to f(x_0, t)$ : la suite de fonctions $(g_n)$ converge simplement.`,
r`De plus, $|g_n(t)| \le \varphi(t)$ pour tout $n$, et cette majoration ne dépend pas de $n$.`, r`Ces deux points sont les hypothèses de la convergence dominée : $\int_J g_n \to \int_J f(x_0, t)\, dt$, c'est-à-dire $F(x_n) \to F(x_0)$.`,
r`La suite $(x_n)$ était quelconque : par caractérisation séquentielle, $F$ est continue en $x_0$.`
], r`On passe d'un paramètre réel à une suite, car le théorème de convergence dominée parle de suites.`),
() => preuve('équation fonctionnelle de Gamma', r`Soit $x > 0$. On veut démontrer que $\Gamma(x + 1) = x\,\Gamma(x)$, avec $\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\, dt$.`, [
r`On part de $\Gamma(x + 1) = \int_0^{+\infty} t^xe^{-t}\, dt$, qui converge.`, r`On l'intègre par parties : on dérive $t^x$ en $xt^{x-1}$ et on intègre $e^{-t}$ en $-e^{-t}$.`,
r`Le crochet qui apparaît est $\left[-t^xe^{-t}\right]_0^{+\infty}$. Il est nul, car $x > 0$ en $0$ et par croissances comparées en $+\infty$.`, r`Il reste $\Gamma(x + 1) = \int_0^{+\infty} xt^{x-1}e^{-t}\, dt$.`, r`On sort la constante $x$ : on reconnaît $x\,\Gamma(x)$.`
], r`L'hypothèse $x > 0$ sert deux fois : pour la convergence de $\Gamma(x)$ et pour la valeur du crochet en $0$.`),
() => preuve('limite nulle d\'une transformée de Laplace', r`Soit $f$ continue et bornée sur $[0 ; +\infty[$ et $F(x) = \int_0^{+\infty} f(t)\,e^{-xt}\, dt$ pour $x > 0$. On veut démontrer que $F(x) \to 0$ quand $x \to +\infty$.`, [
r`$f$ est bornée : il existe $M$ tel que $|f(t)| \le M$ pour tout $t \ge 0$.`, r`On multiplie cette inégalité par $e^{-xt} > 0$ : $|f(t)\,e^{-xt}| \le Me^{-xt}$. Donc $F(x)$ existe.`,
r`On intègre cette nouvelle majoration sur $[0 ; +\infty[$ : $|F(x)| \le M\int_0^{+\infty} e^{-xt}\, dt$.`, r`Cette dernière intégrale vaut $\frac{1}{x}$, donc $|F(x)| \le \frac{M}{x}$.`, r`On fait tendre $x$ vers $+\infty$ : par encadrement, $F(x) \to 0$.`
], r`Ici, une majoration directe suffit : il n'est pas toujours nécessaire d'utiliser un grand théorème.`),
() => preuve('dériver l\'intégrale de Gauss avec un paramètre', r`Soit $F(x) = \int_0^{+\infty} e^{-t^2}\cos(xt)\, dt$. On veut démontrer que $F'(x) = -\frac{x}{2}F(x)$.`, [
r`La dérivée partielle par rapport à $x$ de la fonction à intégrer est $-te^{-t^2}\sin(xt)$.`, r`Elle est majorée en valeur absolue par $te^{-t^2}$, intégrable et indépendante de $x$.`,
r`Cette domination permet de dériver sous l'intégrale : $F'(x) = \int_0^{+\infty} -te^{-t^2}\sin(xt)\, dt$.`, r`On intègre par parties cette expression de $F'(x)$, en remarquant que $-te^{-t^2}$ est la dérivée de $\frac{1}{2}e^{-t^2}$.`,
r`Le crochet est nul et il reste $-\int_0^{+\infty} \frac{1}{2}e^{-t^2} \times x\cos(xt)\, dt = -\frac{x}{2}F(x)$.`
], r`On trouve une équation différentielle. Avec $F(0) = \frac{\sqrt{\pi}}{2}$, elle donne $F(x) = \frac{\sqrt{\pi}}{2}e^{-x^2/4}$.`)
])();
const parEquation = () => {
const a = rnd(1, 6), b = rnd(1, 5), k = rnd(1, 5), m = sim(-b * b, 2 * a);
return exo({
title: 'Équation différentielle vérifiée par F', skill: 'Dériver sous l\'intégrale, puis intégrer par parties',
statement: r`Soit $F(x) = \int_{0}^{+\infty} ${co(k)}e^{-${co(a)}t^2}\cos(${co(b)}xt)\, dt$ pour $x \in \mathbb{R}$. Il existe un réel $m$ tel que, pour tout $x$, $F'(x) = m\,x\,F(x)$.

**Que vaut $m$ ?**`,
answer: rq(m), placeholder: 'Entier ou fraction',
hint1: r`Dérive sous l'intégrale : tu obtiens un facteur $t\,e^{-${co(a)}t^2}$, qui se primitive facilement.`, hint2: r`Intègre par parties : $-t\,e^{-${co(a)}t^2}$ est la dérivée de $\frac{1}{${2 * a}}e^{-${co(a)}t^2}$, et le crochet est nul.`,
solution: r`**Dérivation.** $\left|${k * b === 1 ? '' : k * b}t\,e^{-${co(a)}t^2}\sin(${co(b)}xt)\right| \le ${k * b === 1 ? '' : k * b}t\,e^{-${co(a)}t^2}$, intégrable et indépendante de $x$. Donc
$$F'(x) = -\int_0^{+\infty} ${k * b === 1 ? '' : k * b}t\,e^{-${co(a)}t^2}\sin(${co(b)}xt)\, dt.$$

**Intégration par parties.** On intègre $-t\,e^{-${co(a)}t^2}$ en $\frac{1}{${2 * a}}e^{-${co(a)}t^2}$ et on dérive $\sin(${co(b)}xt)$ en $${co(b)}x\cos(${co(b)}xt)$. Le crochet est nul en $0$ et en $+\infty$ :
$$F'(x) = -\frac{${b}}{${2 * a}} \times ${co(b)}x\,F(x) = ${cf(m)}x\,F(x).$$

Donc $m = ${fq(m)}$. On en déduit $F(x) = F(0)\,e^{${cf(sim(m[0], 2 * m[1]))}x^2}$.`
});
};
const parSerie = () => {
const a = rnd(1, 4), k = rnd(1, 9), z = rnd(0, 2), c = [sim(k, 6 * a * a), sim(k, 12 * a * a), sim(k, 6 * a * a)][z];
const [b0, b1, F, dev, terme, som] = [
['0', INF, r`\frac{${co(k)}t}{e^{${co(a)}t} - 1}`, r`\frac{1}{e^{${co(a)}t} - 1} = \sum_{n=1}^{+\infty} e^{-${co(a)}nt} \text{ pour } t > 0`, r`\int_0^{+\infty} t\,e^{-${co(a)}nt}\, dt = \frac{1}{${a > 1 ? a * a : ''}n^2}`, r`\sum_{n=1}^{+\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`],
['0', INF, r`\frac{${co(k)}t}{e^{${co(a)}t} + 1}`, r`\frac{1}{e^{${co(a)}t} + 1} = \sum_{n=1}^{+\infty} (-1)^{n-1}e^{-${co(a)}nt} \text{ pour } t > 0`, r`\int_0^{+\infty} t\,e^{-${co(a)}nt}\, dt = \frac{1}{${a > 1 ? a * a : ''}n^2}`, r`\sum_{n=1}^{+\infty} \frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}`],
['0', '1', r`\frac{-${co(k)}t^{${a - 1}}\ln(t)}{1 - ${pui('t', a)}}`.replace('t^{0}', '').replace('t^{1}', 't'), r`\frac{${a > 1 ? pui('t', a - 1) : '1'}}{1 - ${pui('t', a)}} = \sum_{n=1}^{+\infty} t^{${co(a)}n - 1} \text{ pour } 0 < t < 1`, r`\int_0^1 -t^{${co(a)}n - 1}\ln(t)\, dt = \frac{1}{${a > 1 ? a * a : ''}n^2}`, r`\sum_{n=1}^{+\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`]
][z];
return exo({
title: 'Intégrer une série terme à terme', skill: 'Développer en série, puis échanger somme et intégrale',
statement: r`On rappelle que $${som}$. On écrit $I = \int_{${b0}}^{${b1}} ${F}\, dt$ sous la forme $I = c\,\pi^2$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: z === 2 ? r`Développe $\frac{1}{1 - ${pui('t', a)}}$ comme une série géométrique.` : r`Mets $e^{-${co(a)}t}$ en facteur en haut et en bas : une série géométrique apparaît.`, hint2: r`Pour chaque $n \ge 1$, $${terme}$.`,
solution: r`**Série.** $${dev}$.

**Chaque terme.** Par parties, $${terme}$.

**Échange.** La série des intégrales des valeurs absolues est, à un facteur près, $\sum \frac{1}{n^2}$, qui converge : on peut intégrer terme à terme.

**Résultat.** $I = ${k > 1 || a > 1 ? `${ff(k, a * a)} \\times ` : ''}${z === 1 ? r`\frac{\pi^2}{12}` : r`\frac{\pi^2}{6}`}$, donc $c = ${fq(c)}$.`
});
};
const parFrullani = () => {
const a = rnd(0, 4), b = rnd(0, 7, [a]), q = sim(b + 1, a + 1), P = (n) => (n ? pui('t', n) : '1');
return exo({
title: 'Introduire un paramètre pour calculer une intégrale', skill: 'Dériver par rapport à un paramètre bien choisi',
statement: r`L'intégrale $I = \int_{0}^{1} \frac{${P(b)} - ${P(a)}}{\ln(t)}\, dt$ converge et s'écrit $I = \ln(q)$.

**Que vaut $q$ ?**`,
answer: rq(q), placeholder: 'Entier ou fraction',
hint1: r`Pose $G(x) = \int_0^1 \frac{t^x - ${P(a)}}{\ln(t)}\, dt$ pour $x \ge 0$. Que vaut $G(${a})$ ? Quelle est la dérivée de $t^x$ par rapport à $x$ ?`, hint2: r`$G'(x) = \int_0^1 t^x\, dt = \frac{1}{x + 1}$ : le logarithme disparaît.`,
solution: r`**Paramètre.** Pour $x \ge 0$, soit $G(x) = \int_0^1 \frac{t^x - ${P(a)}}{\ln(t)}\, dt$. On a $G(${a}) = 0$ et $I = G(${b})$.

**Dérivation.** $\frac{\partial}{\partial x}\left(\frac{t^x - ${P(a)}}{\ln(t)}\right) = t^x$, majorée par $1$ sur $]0 ; 1[$, qui est intégrable. Donc $G'(x) = \int_0^1 t^x\, dt = \frac{1}{x + 1}$.

**Conclusion.** $I = G(${b}) - G(${a}) = \int_{${a}}^{${b}} \frac{dx}{x + 1} = \ln(${b + 1})${a ? ` - \\ln(${a + 1})` : ''}$, donc $q = ${fq(q)}$.

**Contrôle du signe.** ${b > a ? 'Sur $]0 ; 1[$, le numérateur et $\\ln(t)$ sont négatifs : $I > 0$, et $q > 1$.' : 'Sur $]0 ; 1[$, le numérateur est positif et $\\ln(t)$ est négatif : $I < 0$, et $q < 1$.'}`
});
};
const parSinus = () => {
const m = rnd(1, 4), z = rnd(0, 2), k = rnd(1, 7), rac = r`${m === 1 ? '' : m}\sqrt{3}`, c = sim(k, [4, 6, 3][z]);
const [x, b, t, an] = [[`${m}`, `${m}`, '1', r`\frac{\pi}{4}`], [rac, `${m}`, r`\frac{1}{\sqrt{3}}`, r`\frac{\pi}{6}`], [`${m}`, rac, r`\sqrt{3}`, r`\frac{\pi}{3}`]][z], C = (s) => (s === '1' ? '' : s);
return exo({
title: 'Sinus sur t avec un facteur exponentiel', skill: 'Calculer une intégrale en dérivant, puis en utilisant une limite',
statement: r`On écrit $I = \int_{0}^{+\infty} \frac{${co(k)}e^{-${C(x)}t}\sin(${C(b)}t)}{t}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Remplace $${x}$ par un paramètre $x > 0$ : $F(x) = \int_0^{+\infty} \frac{e^{-xt}\sin(${C(b)}t)}{t}\, dt$, puis dérive.`, hint2: r`$F'(x) = -\int_0^{+\infty} e^{-xt}\sin(\omega t)\, dt = -\frac{\omega}{x^2 + \omega^2}$, avec $\omega = ${b}$, et $F(x) \to 0$ quand $x \to +\infty$.`,
solution: r`**Dérivation.** On note $\omega = ${b}$. Pour $x \ge a > 0$, la dérivée partielle $-e^{-xt}\sin(\omega t)$ est dominée par $e^{-at}$, intégrable. Donc
$$F'(x) = -\int_0^{+\infty} e^{-xt}\sin(\omega t)\, dt = -\frac{\omega}{x^2 + \omega^2}.$$

**Primitive.** $F(x) = K - \arctan\left(\frac{x}{\omega}\right)$. Comme $|\sin(\omega t)| \le \omega t$, $|F(x)| \le \frac{\omega}{x} \to 0$ en $+\infty$, donc $K = \frac{\pi}{2}$. Pour $x > 0$, on obtient $F(x) = \arctan\left(\frac{\omega}{x}\right)$.

**Valeur.** Ici $\frac{\omega}{x} = ${t}$, donc $F(x) = ${an}$. ${k > 1 ? `On multiplie par $${k}$ : ` : 'Donc '}$c = ${fq(c)}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-PAR'(tier) {
return tire(tier, {
1: [parDomaine, parSimple, parGamma],
2: [parDominantes, parMeilleure, parMorceaux, parSeconde],
3: [parBornes, parDefaut, parLog, parErreur, parManque, parJuger, parOrdre],
4: [parEquation, parSerie, parFrullani, parSinus, parOrdre]
});
}
});
const somme = (l) => l.reduce((a, b) => a + b, 0);
const dx = (l) => l.filter((t) => t[1]).map(([c, i, j]) => [c * i, i - 1, j]);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-PAR"] = "9b4ae3";
