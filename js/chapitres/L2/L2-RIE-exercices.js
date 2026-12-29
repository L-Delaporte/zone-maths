// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_RIE(tier) {
const more = this._L23_more('L2RIE', tier);
if (more) return more;
if (tier === 1 && this.randChoice([true, false])) {
const al = this.randInt(-2, 2), be = al + this.randInt(1, 3);
let p, q, r;
do { p = this.randInt(-3, 3); q = this.randInt(-4, 4); r = this.randInt(-4, 4); } while (p === 0);
const num = 2 * p * (be ** 3 - al ** 3) + 3 * q * (be ** 2 - al ** 2) + 6 * r * (be - al);
const f = this.polyX([p, q, r]);
const F = this.poly([[this.frac(p, 3), 'x^3'], [this.frac(q, 2), 'x^2'], [r, 'x']]);
return this._mcqMots("Recalcule la primitive à chaque borne, en faisant attention aux signes et aux fractions.", 'L2-RIE', 1, 'Intégrale d\'un polynôme',
'Utiliser le théorème fondamental de l\'analyse',
`Calculer $I = \\int_{${al}}^{${be}} \\left(${f}\\right) dx$.`,
`$I = ${this.frac(num, 6)}$`,
[
[this.frac(-num, 6), "Les bornes ont été prises dans l'ordre inverse. Quelle valeur de la primitive vient en premier ?"],
[this.frac(num + 4 * p * (be ** 3 - al ** 3), 6), "Vérifie la primitive du terme en $x^2$ : dérive-la pour retrouver l'intégrande. Une division manque."],
[this.frac(2 * p * (be ** 3 - al ** 3) + 6 * q * (be ** 2 - al ** 2) + 6 * r * (be - al), 6), "Vérifie la primitive du terme en $x$ : dérive-la pour retrouver l'intégrande. Une division manque."],
[this.frac(6 * p * (be ** 2 - al ** 2) + 6 * q * (be - al), 6), `C'est $f(${be}) - f(${al})$, avec la fonction à intégrer. Il faut d'abord en chercher une primitive.`],
[this.frac(num + 6, 6), "La méthode est peut-être bonne : recalcule la primitive à chaque borne, en faisant attention aux signes et aux fractions."]
].map(([x, m]) => [`$I = ${x}$`, m]),
'Cherche une primitive $F$ de l\'intégrande.',
'Intègre terme à terme : $x^k$ a pour primitive $\\frac{x^{k+1}}{k + 1}$.',
`$I = F(${be}) - F(${al}) = ${this.frac(num, 6)}$ avec $F(x) = ${F}$.`
);
}
if (tier === 1) {
const a = this.randInt(1, 6), p = this.randInt(1, 5), b = this.randInt(0, 4);
const kn = p === 1 ? '\\frac{k}{n}' : `\\left(\\frac{k}{n}\\right)^{${p}}`;
const inner = this.poly([[a, kn], [b, '']]);
const ans = this.frac(a + b * (p + 1), p + 1);
return this.makeMcq('L2-RIE', 1, 'Limite d\'une somme de Riemann',
'Reconnaître une somme de Riemann sur $[0 ; 1]$',
`Calculer $L = \\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} \\left(${inner}\\right)$.`,
`$L = ${ans}$`,
[this.frac(a, p), this.frac(a + b * p, p), this.frac(a, p + 1), this.frac(a + b, 1), this.frac(a + b * (p + 1), p + 2), this.frac(a + b * (p + 2), p + 2), this.frac(2 * a + b * (p + 1), p + 1), this.frac(a + b * (p + 1) + 1, p + 1), this.frac(a + 2 * b * (p + 1), 2 * (p + 1)), this.frac(-a - b * (p + 1), p + 1)].map((x) => `$L = ${x}$`),
'Pour $f$ continue sur $[0 ; 1]$ : $\\frac{1}{n}\\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right) \\to \\int_0^1 f(x) \\, dx$.',
`Ici $f(x) = ${this.poly([[a, this.pow('x', p)], [b, '']])}$.`,
`$L = \\int_0^1 \\left(${this.poly([[a, this.pow('x', p)], [b, '']])}\\right) dx = ${b === 0 ? ans : `${this.poly([[this.frac(a, p + 1), ''], [b, '']])} = ${ans}`}$.`
);
}
if (tier === 2) {
const a = this.randInt(1, 3), b = a + this.randInt(1, 3), m = b + this.randInt(1, 3);
const c = [this.randNonZero(-4, 5), this.randNonZero(-4, 5), this.randNonZero(-4, 5)];
const val = c[0] * a + c[1] * (b - a) + c[2] * (m - b);
return this.makeMcq('L2-RIE', 2, "Intégrale d'une fonction en escalier",
'Calculer l\'intégrale d\'une fonction en escalier',
`Soit $f$ définie sur $[0 ; ${m}]$ par $f(x) = \\begin{cases} ${c[0]} & \\text{si } 0 \\leq x < ${a} \\\\ ${c[1]} & \\text{si } ${a} \\leq x < ${b} \\\\ ${c[2]} & \\text{si } ${b} \\leq x \\leq ${m} \\end{cases}$. Calculer $\\int_0^{${m}} f(x) \\, dx$.`,
`$\\int_0^{${m}} f(x) \\, dx = ${val}$`,
[
[c[0] + c[1] + c[2], "Tu as additionné les trois valeurs de $f$. Il manque la longueur de chaque palier."],
[c[0] * a + c[1] * b + c[2] * m, "Chaque valeur est multipliée par la borne droite de son palier. Quelle est la longueur de chaque palier ?"],
[-val, "Vérifie les signes : un palier au-dessus de l'axe des abscisses compte positivement, un palier en dessous négativement."],
[val + c[1], "Recalcule la longueur du palier du milieu : borne droite moins borne gauche."],
[m * (c[0] + c[1] + c[2]), `Chaque valeur est multipliée par $${m}$, la longueur de tout l'intervalle. Quelle est la longueur de chaque palier ?`]
].map(([x, msg]) => [`$\\int_0^{${m}} f(x) \\, dx = ${x}$`, msg]),
'L\'intégrale d\'une fonction en escalier est la somme des (valeur × longueur) sur chaque palier.',
`Les longueurs des paliers sont $${a}$, $${b - a}$ et $${m - b}$.`,
`$\\int_0^{${m}} f = ${this.paren(c[0])} \\times ${a} + ${this.paren(c[1])} \\times ${b - a} + ${this.paren(c[2])} \\times ${m - b} = ${val}$.`
);
}
if (tier === 3) {
let a, b;
do { a = this.randInt(1, 5); b = this.randInt(1, 5); } while (a === b);
const lnq = (c, u, v) => {
const q = this.frac(u, v);
const lnPart = /^-?\d+$/.test(q) ? `\\ln ${q}` : `\\ln\\left(${q}\\right)`;
return { s: `${c === 1 ? '' : `\\frac{1}{${c}}`}${lnPart}`, v: Math.log(u / v) / c };
};
const good = lnq(b, a + b, a);
const cands = [{ ...lnq(1, a + b, a), m: `La dérivée de $x \\mapsto \\ln(${this.poly([[a, ''], [b, 'x']])})$ contient le coefficient de $x$ : un facteur manque pour que ce soit une primitive de $f$.` }, { ...lnq(a, a + b, a), m: `Le coefficient placé devant le logarithme se contrôle en dérivant : c'est le coefficient de $x$ dans $${this.poly([[a, ''], [b, 'x']])}$ qui intervient, pas le terme constant.` }, { ...lnq(b, a + b, b), m: `L'erreur est à la borne inférieure : que vaut $${this.poly([[a, ''], [b, 'x']])}$ en $x = 0$ ?` }, { s: this.frac(1, a + b), v: 1 / (a + b), m: `C'est la valeur de la fonction $f$ en $1$, comme si tous les termes étaient égaux au dernier. La somme tend vers l'intégrale de $f$ sur $[0 ; 1]$.` }, { s: `-${lnq(b, a + b, a).s}`, v: -good.v, m: `Tous les termes de la somme sont positifs : la limite peut-elle être négative ? Revoir l'ordre des bornes de l'intégrale.` }];
const distr = [];
for (const c of cands) if (Math.abs(c.v - good.v) > 1e-9 && !distr.some((d) => Math.abs(d.v - c.v) < 1e-9)) distr.push(c);
const den = this.poly([[a, 'n'], [b, 'k']]);
const fx = this.poly([[a, ''], [b, 'x']]);
return this.makeMcq('L2-RIE', 3, 'Somme de Riemann à faire apparaître',
'Factoriser pour reconnaître une somme de Riemann',
`Calculer $L = \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{1}{${den}}$.`,
`$L = ${good.s}$`,
distr.map((d) => [`$L = ${d.s}$`, d.m]),
'Factorise $n$ au dénominateur pour faire apparaître une somme de la forme $\\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$.',
`Ici $\\frac{1}{${den}} = \\frac{1}{n} \\times \\frac{1}{${this.poly([[a, ''], [b, '\\frac{k}{n}']])}}$ : identifie la fonction $f$ et vérifie qu'elle est continue sur $[0 ; 1]$.`,
`$\\sum_{k=1}^{n} \\frac{1}{${den}} = \\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$ avec $f(x) = \\frac{1}{${fx}}$, continue sur $[0 ; 1]$. Cette somme de Riemann tend vers $L = \\int_0^1 \\frac{dx}{${fx}} = \\left[${b === 1 ? '' : `\\frac{1}{${b}}`}\\ln(${fx})\\right]_0^1 = ${good.s}$.`
);
}
const k = this.randInt(2, 3), m = this.randInt(1, 3), s = this.randNonZero(-4, 4), c0 = this.randInt(0, 1);
const g = this.poly([[1, this.pow('t', m)], [s, '']]);
const ans = `$F'(x) = ${this.poly([[k, this.pow('x', k * m + k - 1)], [k * s, this.pow('x', k - 1)]])}$`;
return this.makeMcq('L2-RIE', 4, 'Dérivée d\'une intégrale fonction de sa borne',
'Combiner théorème fondamental et dérivation composée',
`Soit $F(x) = \\int_{${c0}}^{x^${k}} \\left(${g}\\right) dt$. Calculer $F'(x)$.`,
ans,
[
[`$F'(x) = ${this.poly([[1, this.pow('x', k * m)], [s, '']])}$`, `C'est la fonction intégrée, prise en $x^${k}$. La borne $x^${k}$ dépend elle-même de $x$ : sa dérivée doit intervenir aussi.`],
[`$F'(x) = ${this.poly([[k, this.pow('x', k * m)], [k * s, '']])}$`, `Le facteur dû à la borne est la dérivée de $x^${k}$ : ce n'est pas la constante $${k}$.`],
[`$F'(x) = ${this.poly([[1, this.pow('x', k * m + k - 1)], [s, this.pow('x', k - 1)]])}$`, `L'idée de la dérivée composée est là, mais la dérivée de $x^${k}$ est incomplète : l'exposant doit passer en facteur.`],
[`$F'(x) = ${this.poly([[k, this.pow('x', k * m + k - 1)], [s, this.pow('x', k - 1)]])}$`, `La dérivée de la borne multiplie toute la fonction intégrée : ici, le facteur $${k}$ n'a pas été distribué sur le second terme.`]
],
'Si $G$ est une primitive de $g$, alors $F(x) = G(x^' + k + ') - G(' + c0 + ')$.',
`$F'(x) = ${this.coefStr(k, this.pow('x', k - 1))} \\, g(x^${k})$ où $g(t) = ${g}$.`,
`$F'(x) = ${this.coefStr(k, this.pow('x', k - 1))} \\left(${this.poly([[1, `(x^${k})^${m}`.replace(/\^1$/, '')], [s, '']])}\\right) = ${ans.slice(9, -1)}$.`
);
},
_L2RIE_fams(tier) {
return {
1: [this._L2RIE_mean, this._L2RIE_leftSum],
2: [this._L2RIE_floor, this._L2RIE_unif],
3: [this._L2RIE_varBounds, this._L2RIE_limQuot],
4: [this._L2RIE_wallis, this._L2RIE_riemBeta, this._L2RIE_riemBeta]
}[tier];
},
_L2RIE_mean() {
const al = this.randNonZero(-3, 3) * 3, be = this.randInt(-4, 4), m = this.randInt(1, 4);
const ans = this.frac(al * m * m + 3 * be, 3);
const f = this.poly([[al, 'x^2'], [be, '']]);
return this.makeMcq('L2-RIE', 1, 'Valeur moyenne d\'une fonction',
'Calculer $\\frac{1}{b - a}\\int_a^b f$',
`Calculer la valeur moyenne $\\mu = \\frac{1}{${m}}\\int_0^{${m}} \\left(${f}\\right) dx$ de $f(x) = ${f}$ sur $[0 ; ${m}]$.`.replace('\\frac{1}{1}', ''),
`$\\mu = ${ans}$`,
[[this.frac(al * m * m * m + 3 * be * m, 3), 'C\'est l\'intégrale elle-même : il reste à la diviser par la longueur de l\'intervalle.'], [this.frac(al * m * m + be, 1), 'C\'est la valeur de $f$ à la borne de droite, et non une moyenne sur tout l\'intervalle.'], [this.frac(al * m * m + 2 * be, 2), 'C\'est la moyenne des valeurs de $f$ aux deux bornes : elle ne suffit que pour une fonction affine.'], [this.frac(-(al * m * m + 3 * be), 3), 'Erreur de signe : l\'intégrale est $F(b) - F(a)$, dans cet ordre, où $F$ est une primitive de $f$.'], [this.frac(al * m * m, 3), 'Le terme constant de $f$ est oublié : il a aussi une valeur moyenne.']].map(([x, t]) => [`$\\mu = ${x}$`, t]),
'La valeur moyenne de $f$ sur $[a ; b]$ est $\\frac{1}{b - a} \\int_a^b f(x) \\, dx$.',
`Une primitive de $f$ est $F(x) = ${this.poly([[al / 3, 'x^3'], [be, 'x']])}$.`,
`$\\int_0^{${m}} f = F(${m}) - F(0) = ${al / 3 * m ** 3 + be * m}$, donc $\\mu = \\frac{${al / 3 * m ** 3 + be * m}}{${m}} = ${ans}$.`.replace(`\\frac{${al / 3 * m ** 3 + be * m}}{1} = `, '')
);
},
_L2RIE_leftSum() {
const p = this.randChoice([1, 2]), n = this.randInt(2, 8);
let S = 0; for (let k = 0; k < n; k++) S += k ** p;
const den = n ** (p + 1);
const fx = p === 1 ? 'x' : 'x^2';
return this.makeMcq('L2-RIE', 1, 'Somme de Riemann à gauche',
'Calculer une somme de Riemann pour une subdivision régulière',
`Calculer la somme de Riemann à gauche $R_{${n}} = \\frac{1}{${n}} \\sum_{k=0}^{${n - 1}} f\\left(\\frac{k}{${n}}\\right)$ de $f(x) = ${fx}$ sur $[0 ; 1]$.`,
`$R_{${n}} = ${this.frac(S, den)}$`,
[[this.frac(S + n ** p, den), 'Le dernier point de la subdivision est compté, alors que la somme de Riemann à gauche s\'arrête juste avant.'], [this.frac(1, p + 1), 'C\'est la valeur exacte de l\'intégrale, dont la somme de Riemann n\'est qu\'une approximation.'], [this.frac(S, n ** p), 'C\'est la somme des valeurs de $f$ : il manque la largeur commune des rectangles.'], [this.frac(S, den * n), 'La largeur des rectangles est comptée deux fois.']].map(([x, m]) => [`$R_{${n}} = ${x}$`, m]),
`La somme porte sur les points $\\frac{k}{${n}}$ pour $k = 0, \\dots, ${n - 1}$ : le point $1$ (obtenu pour $k = ${n}$) est exclu.`,
p === 1 ? '$\\sum_{k=0}^{n-1} k = \\frac{n(n - 1)}{2}$.' : '$\\sum_{k=0}^{n-1} k^2 = \\frac{(n - 1)n(2n - 1)}{6}$.',
`$R_{${n}} = \\frac{1}{${n ** (p + 1)}} \\sum_{k=0}^{${n - 1}} k${p === 1 ? '' : '^2'} = \\frac{${S}}{${den}} = ${this.frac(S, den)}$ (à comparer avec $\\int_0^1 ${fx} \\, dx = ${this.frac(1, p + 1)}$).`.replace(`\\frac{${S}}{${den}} = ${this.frac(S, den)}`, this.frac(S, den) === `\\frac{${S}}{${den}}` ? this.frac(S, den) : `\\frac{${S}}{${den}} = ${this.frac(S, den)}`)
);
},
_L2RIE_floor() {
const a = this.randInt(-3, 2), half = Math.random() < 0.5;
const b = a + this.randInt(2, 5);
let num2 = 0; for (let k = a; k < b; k++) num2 += 2 * k;
if (half) num2 += b;
const up = half ? this.frac(2 * b + 1, 2) : String(b);
return this.makeMcq('L2-RIE', 2, 'Intégrale de la partie entière',
'Intégrer une fonction en escalier',
`Calculer $I = \\int_{${a}}^{${up}} \\lfloor x \\rfloor \\, dx$, où $\\lfloor x \\rfloor$ désigne la partie entière de $x$.`,
`$I = ${this.frac(num2, 2)}$`,
[[this.frac(num2 + 2 * (b - a) + (half ? 1 : 0), 2), 'Sur $[k ; k + 1[$, la partie entière vaut $k$, l\'entier de gauche, et non $k + 1$.'], [half ? this.frac((2 * b + 1) ** 2 - 4 * a * a, 8) : this.frac(b * b - a * a, 2), 'C\'est l\'intégrale de la fonction $x \\mapsto x$ : la partie entière n\'a pas été prise en compte.'], [this.frac(-num2, 2), 'Erreur de signe : $\\lfloor x \\rfloor$ est négatif sur les intervalles situés avant $0$ et positif ou nul après.'], half ? [this.frac(num2 - b, 2), 'Le dernier morceau, de longueur $\\frac{1}{2}$, est oublié.'] : [this.frac(num2 + 2 * b, 2), 'Un terme est de trop : la valeur de $\\lfloor x \\rfloor$ à la borne supérieure ne porte sur aucun intervalle.'], half ? [this.frac(num2 + b, 2), 'Le dernier morceau n\'a que $\\frac{1}{2}$ pour longueur : sa contribution est à diviser par deux.'] : [this.frac(num2 - 2 * a, 2), 'Le premier intervalle est oublié : la fonction y est constante, égale à la borne inférieure.']].map(([x, m]) => [`$I = ${x}$`, m]),
'$\\lfloor x \\rfloor$ est constante égale à $k$ sur chaque intervalle $[k ; k + 1[$ : c\'est une fonction en escalier.',
`Découpe $[${a} ; ${up}]$ selon les entiers et ajoute les contributions (valeur × longueur).`,
`$I = ${(() => { const s = `${Array.from({ length: b - a }, (_, i) => a + i).filter((x) => x !== 0).map((x) => this.paren(x)).join(' + ') || '0'}${half ? ` + ${this.paren(b)} \\times \\frac{1}{2}` : ''}`; return s === this.frac(num2, 2) ? s : `${s} = ${this.frac(num2, 2)}`; })()}$.`
);
},
_L2RIE_unif() {
const al = this.randNonZero(-3, 3), be = this.randInt(-3, 3), c = this.randInt(1, 6);
const p = this.poly([[al, 'x^2'], [be, 'x']]);
const ans = this.frac(2 * al + 3 * be, 6);
return this.makeMcq('L2-RIE', 2, 'Limite d\'intégrales par convergence uniforme',
'Intervertir limite et intégrale sous convergence uniforme sur un segment',
`Pour $n \\geq 1$, soit $f_n(x) = \\frac{n(${p}) + ${c}}{n + 1}$ sur $[0 ; 1]$. Calculer $L = \\lim_{n \\to +\\infty} \\int_0^1 f_n(x) \\, dx$.`,
`$L = ${ans}$`,
[this.frac(2 * al + 3 * be + 6 * c, 6), this.frac(al + be, 1), this.frac(3 * al + 2 * be, 6), '0'].map((x) => `$L = ${x}$`),
`Étudie la limite de $f_n$ et majore $|f_n(x) - (${p})|$ indépendamment de $x \\in [0 ; 1]$.`,
'Si $f_n \\to f$ uniformément sur $[a ; b]$, alors $\\int_a^b f_n \\to \\int_a^b f$.',
`$f_n(x) - (${p}) = \\frac{${c} - (${p})}{n + 1}$, majoré en valeur absolue par $\\frac{C}{n + 1}$ : la convergence est uniforme sur $[0 ; 1]$. Donc $L = \\int_0^1 (${p}) \\, dx = ${be === 0 ? '' : `${this.poly([[this.frac(al, 3), ''], [this.frac(be, 2), '']])} = `}${ans}$.`
);
},
_L2RIE_varBounds() {
const a = this.randNonZero(-3, 3), b = this.randInt(-4, 4);
const x0 = this.randChoice([-2, -1, 2, 3]);
const g = (t) => a * t + b;
const ans = 2 * x0 * g(x0 * x0) - g(x0);
const gs = this.poly([[a, 't'], [b, '']]);
return this.makeMcq('L2-RIE', 3, 'Dérivée d\'une intégrale à bornes variables',
'Dériver $\\int_{u(x)}^{v(x)} g(t) \\, dt$',
`Soit $F(x) = \\int_{x}^{x^2} (${gs}) \\, dt$. Calculer $F'(${x0})$.`,
`$F'(${x0}) = ${ans}$`,
[g(x0 * x0) - g(x0), 2 * x0 * g(x0 * x0) + g(x0), 2 * x0 * g(x0 * x0), -ans].map((x) => `$F'(${x0}) = ${x}$`),
'Si $G$ est une primitive de $g$, alors $F(x) = G(x^2) - G(x)$.',
'$F\'(x) = 2x \\, g(x^2) - g(x)$ (dérivation d\'une composée).',
`$g(${x0 * x0}) = ${g(x0 * x0)}$ et $g(${x0}) = ${g(x0)}$, donc $F'(${x0}) = 2 \\times ${this.paren(x0)} \\times ${this.paren(g(x0 * x0))}${g(x0) === 0 ? '' : ` - ${this.paren(g(x0))}`} = ${ans}$.`
);
},
_L2RIE_limQuot() {
const c0 = this.randInt(-3, 3), c1 = this.randNonZero(-6, 6), c2 = this.randInt(-3, 3);
const g = this.poly([[c2, 't^2'], [c1, 't'], [c0, '']]);
const ans = this.frac(c1, 2);
return this.makeMcq('L2-RIE', 3, 'Limite d\'une intégrale par développement limité',
'Calculer une limite d\'intégrale par encadrement ou développement',
`Soit $g(t) = ${g}$. Calculer $L = \\lim_{x \\to 0} \\frac{1}{x^2} \\int_0^x \\left(g(t) - g(0)\\right) dt$.`,
`$L = ${ans}$`,
[String(c1), this.frac(c0, 2), '0', this.frac(c1, 3)].map((x) => `$L = ${x}$`),
`Calcule $g(t) - g(0)$, puis intègre terme à terme sur $[0 ; x]$.`,
'Seul le terme de plus bas degré en $x$ compte dans la limite.',
`$g(t) - g(0) = ${this.poly([[c2, 't^2'], [c1, 't']])}$, donc $\\int_0^x (g(t) - g(0)) \\, dt = ${this.poly([[this.frac(c1, 2), 'x^2'], [this.frac(c2, 3), 'x^3']])}$ ; divisé par $x^2$, cela tend vers $${ans}$ (c'est $\\frac{g'(0)}{2}$).`
);
},
_L2RIE_wallis() {
const n = this.randChoice([3, 5, 7, 9, 11, 13]);
let num = 1, den = 1;
for (let k = n - 1; k >= 2; k -= 2) num *= k;
for (let k = n; k >= 1; k -= 2) den *= k;
const ans = this.frac(num, den);
return this.makeMcq('L2-RIE', 4, 'Intégrales de Wallis',
'Établir et utiliser la relation $W_n = \\frac{n - 1}{n} W_{n-2}$',
`On pose $W_n = \\int_0^{\\pi/2} \\sin^n t \\, dt$. Sachant que $W_n = \\frac{n - 1}{n} W_{n-2}$ pour $n \\geq 2$ (intégration par parties), calculer $W_{${n}}$.`,
`$W_{${n}} = ${ans}$`,
[this.frac(num, den * 2), this.frac(n - 1, n), this.frac(num * (n + 1), den * n), this.frac(den, num * (n + 1))].map((x) => `$W_{${n}} = ${x}$`),
`$${n}$ est impair : descends jusqu'à $W_1$.`,
'$W_1 = \\int_0^{\\pi/2} \\sin t \\, dt = 1$.',
`$W_{${n}} = ${Array.from({ length: (n - 1) / 2 }, (_, i) => `\\frac{${n - 1 - 2 * i}}{${n - 2 * i}}`).join(' \\times ')} \\times W_1 = ${ans}$.`
);
},
_L2RIE_riemBeta() {
const p = this.randInt(1, 5), q = this.randInt(1, 4), c = this.randChoice([1, 1, 1, 2, 3, 4, 5, 6]);
const f = (k) => [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800, 39916800][k];
const fr = (u, v) => this.frac(c * u, v);
const ans = fr(f(p) * f(q), f(p + q + 1));
const cs = c === 1 ? '' : String(c);
const term = `${cs}\\left(\\frac{k}{n}\\right)^{${p}}\\left(1 - \\frac{k}{n}\\right)^{${q}}`.replace(/\^\{1\}/g, '');
const bin = (m, j) => f(m) / (f(j) * f(m - j));
const dev = Array.from({ length: q + 1 }, (_, j) => `${j === 0 ? '' : j % 2 ? ' - ' : ' + '}${this.frac(bin(q, j), p + j + 1)}`).join('');
const distr = [fr(1, (p + 1) * (q + 1)), fr(f(p) * f(q), f(p + q)), fr(1, p + q + 1), fr(f(p) * f(q), f(p + q + 2))];
if (c > 1) distr.push(this.frac(f(p) * f(q), f(p + q + 1)));
return this.makeMcq('L2-RIE', 4, 'Limite de somme de Riemann (intégrale bêta)',
'Reconnaître une somme de Riemann puis intégrer',
`Calculer $L = \\lim_{n \\to +\\infty} \\frac{1}{n} \\sum_{k=1}^{n} ${term}$.`,
`$L = ${ans}$`,
distr.filter((x) => x !== ans).map((x) => `$L = ${x}$`),
`C'est une somme de Riemann de $f(x) = ${cs}${this.pow('x', p)}${this.pow('(1 - x)', q)}$ sur $[0 ; 1]$.`,
'Développe $(1 - x)^q$ et intègre terme à terme (ou intègre par parties).',
`$L = ${cs}\\int_0^1 ${this.pow('x', p)}${this.pow('(1 - x)', q)} \\, dx = ${c === 1 ? dev : `${c}\\left(${dev}\\right)`} = ${ans}$ (de manière générale $\\int_0^1 x^p(1 - x)^q \\, dx = \\frac{p! \\, q!}{(p + q + 1)!}$).`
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
const co = (k) => (k === 1 ? '' : k === -1 ? '-' : `${k}`);
const sim = (n, d = 1) => G.simplifyFraction(n, d);
const plus = (a, b) => sim(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fois = (a, b) => sim(a[0] * b[0], a[1] * b[1]);
const moins = (a, b) => plus(a, [-b[0], b[1]]);
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const fq = (a) => ff(a[0], a[1]);
const rq = (a) => qa(a[0], a[1]);
const vec = (l) => `(${l.join(', ')})`;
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
const rieNorme = () => {
const s = rnd(1, 3), g = rnd(1, 3), d = rnd(1, 4, [g]), k = rnd(-9, 6), e = pick([1, -1]), p = s - g, q = s + d, f = (x) => e * ((x - s) ** 2 + k);
const v = [f(p), f(s), f(q)], M = Math.max(...v.map(Math.abs));
return exo({
title: 'Norme uniforme d\'une fonction', skill: 'Calculer un maximum de valeur absolue',
statement: r`Soit $g(x) = ${lin([e, -2 * s * e, e * (s * s + k)], ['x^2', 'x', ''])}$ sur le segment $[${p} ; ${q}]$.

**Calculer $\|g\|_\infty = \sup_{x \in [${p} ; ${q}]} |g(x)|$.**`,
answer: String(M), placeholder: 'Un entier',
hint1: r`Étudie les variations de $g$ : où sa dérivée s'annule-t-elle ?`, hint2: r`Compare les valeurs absolues de $g$ aux deux extrémités et au point où $g'$ s'annule.`,
solution: r`$g'(x) = ${lin([2 * e, -2 * s * e], ['x', ''])}$ s'annule en $x = ${s}$, qui est dans le segment. $g$ est monotone de chaque côté de ce point : le plus grand écart à $0$ est atteint en $${p}$, en $${s}$ ou en $${q}$.

$g(${p}) = ${v[0]}$, $\;g(${s}) = ${v[1]}$, $\;g(${q}) = ${v[2]}$.

La plus grande **valeur absolue** est $${M}$, donc $\|g\|_\infty = ${M}$.`
});
};
const rieEncadrer = () => {
const a = rnd(0, 3), l = rnd(1, 4), b = a + l, dec = Math.random() < 0.5, m = rnd(1, 5), k = dec ? rnd(1, 12) : rnd(1, 4);
const f = dec ? (x) => sim(k, x * x + m) : (x) => sim(x ** 3 + k * x + m), F = dec ? r`\frac{${k}}{x^2 + ${m}}` : lin([1, k, m], ['x^3', 'x', '']);
const lo = f(dec ? b : a), hi = f(dec ? a : b), A = fois(lo, [l, 1]), B = fois(hi, [l, 1]);
return exo({
title: 'Encadrer une intégrale par le minimum et le maximum', skill: 'Encadrer une intégrale sans la calculer',
statement: r`Soit $f(x) = ${F}$ sur $[${a} ; ${b}]$. On note $m$ son minimum et $M$ son maximum sur ce segment. En intégrant $m \le f(x) \le M$, on obtient un encadrement
$$A \le \int_{${a}}^{${b}} f(x)\, dx \le B.$$

**Donner le couple $(A ; B)$.**`,
answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (1/2 ; 3)',
hint1: r`$f$ est-elle croissante ou décroissante sur $[${a} ; ${b}]$ ? En quels points $m$ et $M$ sont-ils atteints ?`, hint2: r`Si $m \le f \le M$ sur $[a ; b]$, alors $m(b - a) \le \int_a^b f \le M(b - a)$.`,
solution: r`Sur $[${a} ; ${b}]$, $f$ est ${dec ? 'décroissante (son dénominateur est croissant et positif)' : 'croissante (somme de fonctions croissantes)'}. Donc $m = f(${dec ? b : a}) = ${fq(lo)}$ et $M = f(${dec ? a : b}) = ${fq(hi)}$.

Le segment a pour longueur $${l}$ :
$$A = ${l} \times ${fq(lo)} = ${fq(A)}, \quad B = ${l} \times ${fq(hi)} = ${fq(B)}.$$

Cela revient à encadrer l'aire par celles de deux rectangles.`
});
};
const lisse = (v) => {
const n = v.length, d = v.slice(1).map((x, i) => x - v[i]), t = v.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
const out = [];
for (let i = 0; i < n - 1; i++) for (let j = 0; j < 12; j++) { const s = j / 12, s2 = s * s, s3 = s2 * s; out.push([i + s, v[i] * (2 * s3 - 3 * s2 + 1) + t[i] * (s3 - 2 * s2 + s) + v[i + 1] * (3 * s2 - 2 * s3) + t[i + 1] * (s3 - s2)]); }
out.push([n - 1, v[n - 1]]); return out;
};
const rieFigure = () => {
const n = rnd(4, 6), v = [rnd(1, 5)]; for (let i = 1; i <= n; i++) v.push(Math.max(1, Math.min(6, v[i - 1] + rnd(-2, 2, [0]))));
if (v[0] === v[n]) return rieFigure();
const g = Math.random() < 0.5, w = g ? v.slice(0, n) : v.slice(1), S = w.reduce((a, b) => a + b, 0), P = plan(0, n, 0, 7, 42, 24);
const fig = svg(P.w, P.h, `Courbe d'une fonction f sur le segment de 0 à ${n}, sur un quadrillage d'unité 1. Elle passe par les points ${v.map((y, x) => vec([x, y])).join(', ')}.`,
P.body + trace(lisse(v).map(([x, y]) => [P.X(x), P.Y(y)])) + v.map((y, x) => dot(P.X(x), P.Y(y), BLUE)).join(''));
return exo({
title: 'Somme de Riemann lue sur une courbe', skill: 'Approcher une intégrale par des rectangles',
statement: r`Voici la courbe d'une fonction $f$ sur $[0 ; ${n}]$.${fig}On découpe $[0 ; ${n}]$ en $${n}$ intervalles de longueur $1$. **Calculer la somme de Riemann de $f$ avec les valeurs ${g ? 'à gauche' : 'à droite'} de chaque intervalle.**`,
answer: String(S), placeholder: 'Un entier',
hint1: r`Chaque intervalle donne un rectangle de largeur $1$. Sa hauteur est la valeur de $f$ à l'extrémité ${g ? 'gauche' : 'droite'}.`, hint2: r`Il y a $${n}$ rectangles, donc $${n}$ valeurs à additionner, et non $${n + 1}$ : $f(${g ? n : 0})$ ne sert pas.`,
solution: r`Les rectangles ont pour largeur $1$ et pour hauteurs ${w.map((y, i) => `$f(${g ? i : i + 1}) = ${y}$`).join(', ')}.

La somme de Riemann vaut $1 \times (${w.join(' + ')}) = ${S}$.

Avec les valeurs ${g ? 'à droite' : 'à gauche'}, on aurait trouvé $${g ? S - v[0] + v[n] : S - v[n] + v[0]}$. Quand le pas tend vers $0$, les deux sommes ont la même limite, l'intégrale de $f$.`
});
};
const rieEscalier = () => {
let bornes, v, x0;
do { bornes = [0, rnd(1, 2), rnd(3, 4), 6]; v = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(-3, 3, [0])]; x0 = pick([3.5, 4.5, 5.5, 5, 4, 6, 2.5]); } while (v[0] === v[1] || v[1] === v[2] || x0 <= bornes[1]);
const used = v.map((c, i) => [c, Math.max(0, Math.min(x0, bornes[i + 1]) - bornes[i])]).filter(([, w]) => w > 0), F = sim(2 * used.reduce((s, [c, w]) => s + c * w, 0), 2), X0 = sim(2 * x0, 2), P = plan(0, 6, -4, 4, 40, 22);
const fig = svg(P.w, P.h, `Fonction en escalier f sur le segment de 0 à 6. ${v.map((c, i) => `Entre ${bornes[i]} et ${bornes[i + 1]}, elle vaut ${c}`).join('. ')}.`,
P.body + bornes.slice(1, 3).map((x) => L(P.X(x), P.Y(-4), P.X(x), P.Y(4), { c: SOFT, w: 1, d: '4 4' })).join('') + v.map((c, i) => L(P.X(bornes[i]), P.Y(c), P.X(bornes[i + 1]), P.Y(c), { c: BLUE, w: 3.4 })).join(''));
return exo({
title: 'Primitive d\'une fonction en escalier', skill: 'Calculer une intégrale fonction de sa borne à partir d\'un graphique',
statement: r`Voici une fonction en escalier $f$ sur $[0 ; 6]$ (ses valeurs aux points de rupture ne jouent aucun rôle).${fig}On pose $F(x) = \int_0^x f(t)\, dt$. **Calculer $F\left(${fq(X0)}\right)$.**`,
answer: rq(F), placeholder: 'Entier, fraction ou décimal',
hint1: r`Découpe $\left[0 ; ${fq(X0)}\right]$ aux points de rupture de $f$.`, hint2: r`Sur chaque morceau, l'intégrale est le produit de la valeur de $f$ par la longueur. Le dernier morceau s'arrête à $${fq(X0)}$.`,
solution: r`On additionne, morceau par morceau, la valeur de $f$ multipliée par la longueur :
$$F\left(${fq(X0)}\right) = ${used.map(([c, w], i) => r`${i ? pm(c) : c} \times ${fq(sim(2 * w, 2))}`).join(' ')} = ${fq(F)}.$$

$F$ est continue sur $[0 ; 6]$, même si $f$ a des sauts. Elle n'est pas dérivable aux points de rupture : la pente y change brusquement.`
});
};
const riePoint = () => {
const m = rnd(-4, 5, [0]), p = rnd(-5, 6), k = rnd(1, 4), b = rnd(1, 5), c = sim(b * (k + 1), k + 2), xk = pui('x', k), I = r`\int_0^{${b}}`;
return exo({
title: 'Point donné par la formule de la moyenne', skill: 'Appliquer la première formule de la moyenne',
statement: r`Soient $f(x) = ${lin([m, p], ['x', ''])}$ et $g(x) = ${xk}$ sur $[0 ; ${b}]$. La fonction $g$ est positive : il existe donc $c \in [0 ; ${b}]$ tel que
$$${I} f(x)\,g(x)\, dx = f(c) ${I} g(x)\, dx.$$

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`$f$ est affine. Exprime les deux membres avec $J_0 = ${I} g(x)\, dx$ et $J_1 = ${I} x\,g(x)\, dx$.`, hint2: r`Après simplification, l'égalité devient $J_1 = c\,J_0$.`,
solution: r`On calcule $J_0 = ${I} ${xk}\, dx = \frac{${b}^${k + 1}}{${k + 1}}$ et $J_1 = ${I} x^${k + 1}\, dx = \frac{${b}^${k + 2}}{${k + 2}}$.

L'égalité s'écrit $${lin([m, p], ['J_1', 'J_0'])} = (${lin([m, p], ['c', ''])})\,J_0$, c'est-à-dire $J_1 = c\,J_0$. Donc
$$c = \frac{J_1}{J_0} = ${b} \times \frac{${k + 1}}{${k + 2}} = ${fq(c)}.$$

Ce point est plus proche de $${b}$ que de $0$ : le poids $g(x) = ${xk}$ est plus grand à droite.`
});
};
const rieDistance = () => {
if (Math.random() < 0.5) {
const n = rnd(1, 4), k = rnd(1, 6), M = sim(k * n ** n, (n + 1) ** (n + 1)), z = r`\frac{${n}}{${n + 1}}`;
return exo({
title: 'Distance uniforme à la limite', skill: 'Calculer la norme uniforme d\'un écart',
statement: r`Pour $n \ge 1$, soit $f_n(x) = ${co(k)}x^n(1 - x)$ sur $[0 ; 1]$. Cette suite converge simplement vers la fonction nulle.

**Calculer $\|f_{${n}} - 0\|_\infty$**, c'est-à-dire la distance uniforme entre $f_{${n}}$ et cette limite.

*Écrire un entier ou une fraction irréductible.*`,
answer: rq(M), placeholder: 'Ex. : 5/27',
hint1: r`Étudie les variations de $f_{${n}}(x) = ${co(k)}${pui('x', n)}(1 - x)$ sur $[0 ; 1]$.`, hint2: r`La dérivée s'annule en $x = ${z}$.`,
solution: r`$f_{${n}}$ est positive sur $[0 ; 1]$ et nulle en $0$ et en $1$. Sa dérivée est $f_{${n}}'(x) = ${co(k)}${pui('x', n - 1)}(${n} - ${n + 1}x)$. Elle s'annule en $x = ${z}$, où $f_{${n}}$ atteint son maximum :
$$\|f_{${n}}\|_\infty = ${k === 1 ? '' : r`${k} \times `}${n === 1 ? z : r`\left(${z}\right)^${n}`} \times \frac{1}{${n + 1}} = ${fq(M)}.$$

Pour $n$ quelconque, ce maximum est inférieur à $\frac{${k}}{n + 1}$ : il tend vers $0$ et la convergence est **uniforme**.`
});
}
const a = rnd(1, 4), b = rnd(-6, 6, [0]), c = rnd(1, 4), l = rnd(1, 3), n = rnd(3, 9), e = [b, b - a * c * l].map(Math.abs), M = sim(Math.max(...e), n + c);
return exo({
title: 'Distance uniforme à la limite', skill: 'Calculer la norme uniforme d\'un écart',
statement: r`Pour $n \ge 1$, soit $f_n(x) = \frac{${co(a)}nx ${pm(b)}}{n + ${c}}$ sur $[0 ; ${l}]$. Cette suite converge simplement vers $f(x) = ${co(a)}x$.

**Calculer $\|f_{${n}} - f\|_\infty$.**

*Écrire un entier ou une fraction irréductible.*`,
answer: rq(M), placeholder: 'Ex. : 5/9',
hint1: r`Calcule $f_n(x) - f(x)$ en réduisant au même dénominateur.`, hint2: r`Tu obtiens une fonction affine de $x$ : sa valeur absolue est maximale à une extrémité du segment.`,
solution: r`$f_n(x) - f(x) = \frac{${co(a)}nx ${pm(b)} - ${co(a)}x(n + ${c})}{n + ${c}} = \frac{${lin([b, -a * c], ['', 'x'])}}{n + ${c}}$.

Le numérateur est affine : sa valeur absolue est maximale en $0$ ou en $${l}$. Elle vaut $${e[0]}$ en $0$ et $${e[1]}$ en $${l}$.

Pour $n = ${n}$, le dénominateur vaut $${n + c}$ : $\|f_{${n}} - f\|_\infty = ${fq(M)}$.

Cet écart tend vers $0$ quand $n \to +\infty$ : la convergence est **uniforme** sur $[0 ; ${l}]$.`
});
};
const rieReglees = () => {
const k = rnd(2, 7), a = rnd(2, 9), j = rnd(1, 3);
const oui = melange([
propo(r`$f(x) = \lfloor ${k}x \rfloor$ (partie entière)`, true, r`Elle est en escalier : elle ne prend que les valeurs entières de $0$ à $${k}$.`),
propo(r`$f(x) = x \sin\left(\frac{${a}}{x}\right)$ si $x > 0$, et $f(0) = 0$`, true, r`$|f(x)| \le x$, donc $f$ est continue sur $[0 ; 1]$.`),
propo(r`$f$ vaut $\frac{1}{n}$ en chaque point $\frac{1}{n}$ ($n \in \mathbb{N}^*$), et $0$ ailleurs`, true, r`Ses limites à gauche et à droite valent $0$ en tout point, y compris en $0$, car $\frac{1}{n} \to 0$.`),
propo(r`$f(x) = \frac{${a}}{1 + x}$ si $x < \frac{1}{2}$, et $f(x) = ${k}$ sinon`, true, r`Elle est continue avant $\frac{1}{2}$, puis constante : elle a partout des limites finies à gauche et à droite.`),
propo(r`$f$ est une fonction croissante quelconque sur $[0 ; 1]$`, true, r`Une fonction croissante a des limites finies à gauche et à droite en tout point.`)
]), non = melange([
propo(r`$f(x) = \cos\left(\frac{${a}}{x}\right)$ si $x > 0$, et $f(0) = 0$`, false, r`Elle n'a pas de limite à droite en $0$ : elle oscille entre $-1$ et $1$.`),
propo(r`$f(x) = \frac{${a}}{x}$ si $x > 0$, et $f(0) = 0$`, false, r`Sa limite à droite en $0$ est $+\infty$ : elle n'est pas finie.`),
propo(r`$f$ vaut $1$ si $x$ est rationnel, et $0$ sinon`, false, r`Tout intervalle contient des rationnels et des irrationnels : il n'y a de limite en aucun point.`),
propo(r`$f$ vaut $${k}$ en chaque point $\frac{1}{n}$ ($n \in \mathbb{N}^*$), et $0$ ailleurs`, false, r`Près de $0$, elle prend toujours les valeurs $0$ et $${k}$ : pas de limite à droite en $0$.`)
]);
return G._multiQuestion({
titre: 'Repérer les fonctions réglées', competence: 'Reconnaître une fonction réglée à ses limites latérales',
sujet: r`Voici quatre fonctions définies sur $[0 ; 1]$. Lesquelles sont **réglées** ?`,
propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
indice: r`Pour chaque fonction, cherche les points délicats (souvent $0$) et étudie les limites à gauche et à droite.`, indice2: 'Une fonction est réglée si et seulement si elle a une limite **finie** à droite et à gauche en tout point.'
});
};
const rieUniforme = () => {
const a = rnd(1, 6), k = rnd(2, 5), j = rnd(1, 3);
const oui = melange([
propo(r`$f_n(x) = x^n$ sur $\left[0 ; \frac{1}{${k}}\right]$`, true, r`$\|f_n\|_\infty = \frac{1}{${k}^n} \to 0$.`),
propo(r`$f_n(x) = \frac{\sin(nx)}{n}$ sur $[0 ; ${k}]$`, true, r`$\|f_n\|_\infty \le \frac{1}{n} \to 0$.`),
propo(r`$f_n(x) = \frac{${co(a)}x}{n + x}$ sur $[0 ; ${k}]$`, true, r`$0 \le f_n(x) \le \frac{${a * k}}{n}$ pour tout $x$ : cette borne ne dépend pas de $x$ et tend vers $0$.`),
propo(r`$f_n(x) = \frac{x}{1 + nx}$ sur $[0 ; 1]$`, true, r`Pour $x > 0$, $0 \le f_n(x) \le \frac{x}{nx} = \frac{1}{n}$. Donc $\|f_n\|_\infty \le \frac{1}{n}$.`)
]), non = melange([
propo(r`$f_n(x) = x^n$ sur $[0 ; 1]$`, false, r`La limite simple vaut $0$ sur $[0 ; 1[$ et $1$ en $1$. Elle n'est pas continue, alors que les $f_n$ le sont.`),
propo(r`$f_n(x) = \frac{nx}{1 + nx}$ sur $[0 ; ${k}]$`, false, r`La limite simple vaut $0$ en $0$ et $1$ ailleurs : elle n'est pas continue.`),
propo(r`$f_n(x) = \frac{${co(a)}nx}{1 + n^2x^2}$ sur $[0 ; 1]$`, false, r`La limite simple est nulle, mais $f_n\left(\frac{1}{n}\right) = ${ff(a, 2)}$ pour tout $n$ : l'écart ne tend pas vers $0$.`),
propo(r`$f_n(x) = nx(1 - x)^n$ sur $[0 ; 1]$`, false, r`La limite simple est nulle, mais $f_n\left(\frac{1}{n}\right) = \left(1 - \frac{1}{n}\right)^n \to \frac{1}{e}$ : l'écart ne tend pas vers $0$.`)
]);
return G._multiQuestion({
titre: 'Convergence uniforme : repérer les bonnes suites', competence: 'Décider si une convergence est uniforme',
sujet: r`Chacune de ces suites de fonctions converge simplement. Lesquelles convergent **uniformément** sur le segment indiqué ?`,
propositions: oui.slice(0, j).concat(non.slice(0, 4 - j)),
indice: r`Cherche d'abord la limite simple $f$, puis majore $|f_n(x) - f(x)|$ par une quantité qui ne dépend pas de $x$.`, indice2: r`Si les $f_n$ sont continues et si la limite ne l'est pas, la convergence n'est pas uniforme. Sinon, évalue $f_n - f$ en un point qui dépend de $n$, par exemple $\frac{1}{n}$.`
});
};
const rieBosse = () => {
const a = rnd(1, 8), b = rnd(-5, 5), type = rnd(0, 1), B = sim(b, 2), A = plus(type ? [a, 1] : [a, 2], B);
const e = type ? r`${co(a)}n^2x(1 - x)^n` : r`${co(a)}nx(1 - x^2)^n`, bx = b ? ` ${lin([1, b], ['Z', 'x']).slice(2)}` : '';
const I = type ? r`\int_0^1 n^2x(1 - x)^n\, dx = \frac{n^2}{(n + 1)(n + 2)} \to 1` : r`\int_0^1 nx(1 - x^2)^n\, dx = \frac{n}{2(n + 1)} \to \frac{1}{2}`;
return exo({
title: 'Limite des intégrales et intégrale de la limite', skill: 'Constater qu\'une convergence simple ne suffit pas',
statement: r`Pour $n \ge 1$, soit $f_n(x) = ${e}${bx}$ sur $[0 ; 1]$. On note $f$ la limite simple de $(f_n)$.

**Calculer $A = \lim_{n \to +\infty} \int_0^1 f_n(x)\, dx$ et $B = \int_0^1 f(x)\, dx$.**

*Écrire le couple $(A ; B)$.*`,
answer: rep([rq(A), rq(B)]), placeholder: 'Ex. : (7/2 ; 1)',
hint1: r`Calcule les deux nombres séparément, sans supposer qu'ils sont égaux. Pour $f$, fixe $x$ avant de faire tendre $n$ vers $+\infty$.`, hint2: type ? r`Pour l'intégrale de $x(1 - x)^n$, pose $u = 1 - x$.` : r`Une primitive de $x(1 - x^2)^n$ est $-\frac{(1 - x^2)^{n+1}}{2(n + 1)}$.`,
solution: r`**Limite simple.** Pour $x \in {]0 ; 1]}$ fixé, une puissance de base dans $[0 ; 1[$ l'emporte sur ${type ? '$n^2$' : '$n$'}. En $x = 0$, tout est nul. Donc $f(x) = ${b ? `${co(b)}x` : '0'}$ et $B = ${fq(B)}$.

**Limite des intégrales.** $${I}$. ${a > 1 ? `On multiplie par $${a}$${b ? '' : '.'}` : ''}${b ? r`${a > 1 ? ' et on' : 'On'} ajoute $\int_0^1 ${co(b)}x\, dx = ${fq(B)}$.` : ''} Donc $A = ${fq(A)}$.

**Conclusion.** $A \neq B$ : la convergence simple ne permet pas d'échanger limite et intégrale. La convergence n'est pas uniforme : la bosse de $f_n$ se resserre vers $0$ sans que son aire disparaisse.`
});
};
const rieRectangles = () => {
const E = pick([10, 100, 100, 1000]), k = rnd(1, 6), l = rnd(1, 4);
const [F, a, b, K, why] = pick([
[r`e^{-${co(k)}x}`, 0, l, [k, 1], r`$|f'(x)| = ${co(k)}e^{-${co(k)}x} \le ${k}$ sur $[0 ; ${l}]$, avec égalité en $0$`],
[r`\sin(${co(k)}x)`, 0, l, [k, 1], r`$|f'(x)| = ${co(k)}|\cos(${co(k)}x)| \le ${k}$, avec égalité en $0$`],
[r`${co(k)}\ln(x)`, 1, 1 + l, [k, 1], r`$f'(x) = \frac{${k}}{x}$ est décroissante et positive : elle est maximale en $1$ et vaut $${k}$`],
[r`\frac{${k}}{1 + x}`, 0, l, [k, 1], r`$|f'(x)| = \frac{${k}}{(1 + x)^2} \le ${k}$, avec égalité en $0$`],
[r`${co(k)}\sqrt{x}`, 1, 1 + l, [k, 2], r`$f'(x) = \frac{${k}}{2\sqrt{x}}$ est décroissante et positive : elle est maximale en $1$ et vaut $${ff(k, 2)}$`]
]);
const N = sim(K[0] * l * l * E, 2 * K[1]), n = Math.ceil(N[0] / N[1]), eps = E === 10 ? '0{,}1' : E === 100 ? '0{,}01' : '0{,}001';
return exo({
title: 'Nombre de rectangles pour une précision donnée', skill: 'Majorer l\'erreur de la méthode des rectangles',
statement: r`On approche $\int_{${a}}^{${b}} f(x)\, dx$, avec $f(x) = ${F}$, par une somme de Riemann à $n$ rectangles de même largeur. Si $|f'| \le K$ sur $[a ; b]$, l'erreur est au plus $\frac{K(b - a)^2}{2n}$. On prend pour $K$ le maximum de $|f'|$ sur $[${a} ; ${b}]$.

**Quel est le plus petit $n$ pour lequel cette formule garantit une erreur d'au plus $${eps}$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Commence par calculer $f'$ et son maximum en valeur absolue sur $[${a} ; ${b}]$.`, hint2: r`Résous ensuite $\frac{K(b - a)^2}{2n} \le ${eps}$, d'inconnue $n$.`,
solution: r`**Valeur de $K$.** ${why}. Donc $K = ${fq(K)}$.

**Inéquation.** $b - a = ${l}$. On veut $\frac{${fq(sim(K[0] * l * l, K[1]))}}{2n} \le ${eps}$, c'est-à-dire
$$n \ge \frac{${fq(sim(K[0] * l * l, K[1]))}}{2 \times ${eps}} = ${fq(N)}.$$

Le plus petit entier est $n = ${n}$.

Cette majoration est souvent pessimiste : en pratique, l'erreur est plus petite.`
});
};
const rieErreur = () => {
const a = rnd(2, 6), bad = rnd(1, 4), c = bad === 1 ? 1 : a, hi = bad === 2 ? a : 1, g = `1 + ${co(c)}x`;
const nu = bad === 3 || c === 1, fin = bad === 4 ? a : 1 + c * hi;
return G._errorQuestion({
sujet: 'limite d\'une somme de Riemann', competence: 'Contrôler chaque étape du passage à l\'intégrale',
intro: r`Un étudiant calcule la limite de $S_n = \sum_{k=1}^{n} \frac{1}{n + ${a}k}$ quand $n \to +\infty$.`,
lignes: [
r`On factorise $n$ au dénominateur : $S_n = \frac{1}{n} \sum_{k=1}^{n} \frac{1}{1 + ${co(c)}k/n}$.`,
r`C'est une somme de Riemann, donc $S_n \to \int_0^{${hi}} \frac{dx}{${g}}$.`,
r`Une primitive de $\frac{1}{${g}}$ sur l'intervalle d'intégration est $${nu ? '' : r`\frac{1}{${a}}`}\ln(${g})$.`,
r`Donc $\lim S_n = ${nu ? '' : r`\frac{1}{${a}}`}\ln(${fin})$.`
],
fausse: bad,
pourquoi: [r`$n + ${a}k = n\left(1 + ${a}\frac{k}{n}\right)$ : le facteur $${a}$ a disparu.`, r`Les points $\frac{k}{n}$, pour $k$ de $1$ à $n$, parcourent $[0 ; 1]$ : les bornes sont $0$ et $1$.`, r`La dérivée de $\ln(1 + ${a}x)$ est $\frac{${a}}{1 + ${a}x}$ : il manque le facteur $\frac{1}{${a}}$.`, r`En $x = 1$, $1 + ${a}x$ vaut $${a + 1}$, et non $${a}$.`][bad - 1],
correction: r`$$S_n = \frac{1}{n} \sum_{k=1}^{n} \frac{1}{1 + ${a}k/n} \longrightarrow \int_0^1 \frac{dx}{1 + ${a}x} = \left[\frac{\ln(1 + ${a}x)}{${a}}\right]_0^1 = \frac{\ln(${a + 1})}{${a}}.$$`,
indice: 'Refais le calcul ligne par ligne. Dérive la primitive proposée pour la contrôler.', indice2: r`Une somme de Riemann sur $[0 ; 1]$ s'écrit $\frac{1}{n} \sum_{k=1}^{n} f\left(\frac{k}{n}\right)$ et tend vers $\int_0^1 f$.`
}, 'L2-RIE', 3);
};
const rieManque = () => manque([
{ s: r`$f$ est continue sur $[a ; b]$ et $\int_a^b f = 0$.`, c: r`$f$ est nulle sur $[a ; b]$.`, h: [r`$f$ est positive sur $[a ; b]$.`, r`$f(a) = f(b) = 0$.`, r`$f$ est bornée.`, r`$f$ est dérivable.`],
f: [
r`La fonction sinus sur $[0 ; 2\pi]$ est nulle aux deux bornes et son intégrale est nulle, sans être la fonction nulle.`,
r`Une fonction continue sur un segment est toujours bornée : cela n'apporte rien.`,
r`La fonction sinus sur $[0 ; 2\pi]$ est dérivable et son intégrale est nulle : les aires positives et négatives se compensent.`
], p: r`Une fonction continue, positive et d'intégrale nulle est nulle : une seule valeur strictement positive donnerait une aire strictement positive.

Les autres hypothèses ne suffisent pas : la fonction sinus sur $[0 ; 2\pi]$ les vérifie toutes, et son intégrale est nulle.` },
{ s: r`$f$ est réglée et positive sur $[a ; b]$, et $\int_a^b f = 0$.`, c: r`$f$ est nulle sur $[a ; b]$.`, h: [r`$f$ est continue.`, r`$f$ est bornée.`, r`$f$ est en escalier.`, r`$f(a) = f(b) = 0$.`],
f: [
r`Une fonction réglée est toujours bornée : cela n'apporte rien.`,
r`Une fonction en escalier peut valoir $1$ en un seul point et $0$ ailleurs : son intégrale est nulle.`,
r`Contrôler les bornes ne suffit pas : $f$ peut valoir $1$ au milieu du segment et $0$ partout ailleurs.`
], p: r`C'est la continuité qui propage une valeur strictement positive à tout un petit intervalle.

Les autres hypothèses ne suffisent pas : la fonction nulle partout, sauf en $\frac{a + b}{2}$ où elle vaut $1$, les vérifie toutes.` },
{ s: r`$(f_n)$ est une suite de fonctions continues qui converge simplement vers $f$ continue sur $[a ; b]$.`, c: r`$\int_a^b f_n \to \int_a^b f$.`, h: [r`$\|f_n - f\|_\infty \to 0$.`, r`Les fonctions $f_n$ sont positives.`, r`Chaque fonction $f_n$ est bornée.`, r`$f_n(a) = f(a)$ et $f_n(b) = f(b)$ pour tout $n$.`],
f: [
r`Sur $[0 ; 1]$, $f_n(x) = n^2x(1 - x)^n$ est positive et converge simplement vers $0$, mais son intégrale tend vers $1$.`,
r`Une fonction continue sur un segment est toujours bornée : cela n'apporte rien. Il faudrait un contrôle commun à toutes les $f_n$.`,
r`Sur $[0 ; 1]$, $f_n(x) = n^2x(1 - x)^n$ est nulle aux deux bornes et converge simplement vers $0$, mais son intégrale tend vers $1$.`
], p: r`$\left|\int_a^b f_n - \int_a^b f\right| \le (b - a)\|f_n - f\|_\infty$ : la convergence uniforme suffit.

Les autres hypothèses ne suffisent pas : sur $[0 ; 1]$, $f_n(x) = n^2x(1 - x)^n$ converge simplement vers $0$ et les vérifie toutes, mais son intégrale tend vers $1$.` },
{ s: r`$f$ est réglée sur $[a ; b]$, $F(x) = \int_a^x f(t)\, dt$ et $x_0 \in {]a ; b[}$.`, c: r`$F$ est dérivable en $x_0$ et $F'(x_0) = f(x_0)$.`, h: [r`$f$ est continue en $x_0$.`, r`$F$ est continue en $x_0$.`, r`$f$ est croissante.`, r`$f$ est positive.`],
f: [
r`$F$ est toujours continue, même si $f$ a un saut en $x_0$ : cela n'apporte rien.`,
r`Une fonction croissante peut avoir un saut en $x_0$ : $F$ a alors deux pentes différentes à gauche et à droite.`,
r`Une fonction positive peut avoir un saut en $x_0$ : $F$ a alors deux pentes différentes à gauche et à droite.`
], p: r`La continuité de $f$ en $x_0$ donne la limite du taux d'accroissement de $F$. La continuité de $F$, elle, est toujours vraie.

Les autres hypothèses ne suffisent pas : si $f$ vaut $0$ avant $x_0$ et $1$ à partir de $x_0$, elles sont vraies, mais $F$ a une pente $0$ à gauche et une pente $1$ à droite de $x_0$.` },
{ s: r`$f$ et $g$ sont continues sur $[a ; b]$.`, c: r`Il existe $c \in [a ; b]$ tel que $\int_a^b fg = f(c)\int_a^b g$.`, h: [r`$g$ garde un signe constant sur $[a ; b]$.`, r`$f$ garde un signe constant sur $[a ; b]$.`, r`$\int_a^b g \neq 0$.`, r`$f$ est croissante sur $[a ; b]$.`],
f: [
r`Le signe utile est celui de la fonction par laquelle on multiplie l'inégalité $m \le f \le M$. Est-ce $f$ ?`,
r`Pouvoir diviser par $\int_a^b g$ ne suffit pas : avec $f(t) = t$ et $g(t) = t - \frac{2}{5}$ sur $[0 ; 1]$, il faudrait $f(c) = \frac{4}{3}$.`,
r`$f(t) = t$ est croissante sur $[0 ; 1]$, mais avec $g(t) = t - \frac{2}{5}$, il faudrait $f(c) = \frac{4}{3}$, ce qui est impossible.`
], p: r`C'est la première formule de la moyenne : le signe de $g$ permet d'intégrer $m\,g \le fg \le M\,g$.

Les autres hypothèses ne suffisent pas : sur $[0 ; 1]$, avec $f(t) = t$ et $g(t) = t - \frac{2}{5}$, on trouve $\int fg = \frac{2}{15}$ et $\int g = \frac{1}{10}$. Il faudrait $f(c) = \frac{4}{3}$, ce qui est impossible.` }
], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', 'Élimine les hypothèses déjà vraies ou inutiles, puis cherche un contre-exemple simple : sinus, une fonction en escalier, une bosse qui se resserre.');
const RIE_VRAI = [
propo(r`Toute fonction croissante sur $[a ; b]$ est réglée.`, true, r`Elle a des limites finies à gauche et à droite en tout point.`),
propo(r`Si $f$ est réglée, $F(x) = \int_a^x f$ est continue, même si $f$ a des sauts.`, true, r`$|F(x) - F(y)| \le \|f\|_\infty\,|x - y|$.`),
propo(r`La limite uniforme d'une suite de fonctions continues est continue.`, true, r`C'est une propriété de la convergence uniforme ; elle est fausse pour la convergence simple.`),
propo(r`Si $f$ est réglée, alors $\left|\int_a^b f\right| \le \int_a^b |f|$.`, true, r`On intègre $-|f| \le f \le |f|$.`),
propo(r`Si $f$ est réglée, changer sa valeur en un seul point ne change pas $\int_a^b f$.`, true, r`La différence est nulle sauf en un point : c'est une fonction en escalier d'intégrale nulle.`),
propo(r`Si $f$ est continue, $F(x) = \int_a^x f$ est de classe $\mathcal{C}^1$.`, true, r`D'après le théorème fondamental de l'analyse, $F' = f$, qui est continue.`)
], RIE_FAUX = [
propo(r`Pour $f$ et $g$ continues, $\int_a^b fg = \int_a^b f \times \int_a^b g$.`, false, r`Contre-exemple sur $[0 ; 1]$ : $f(t) = g(t) = t$ donne $\frac{1}{3}$ et $\frac{1}{4}$.`),
propo(r`Si $(f_n)$ converge simplement vers $f$, alors $\int_a^b f_n \to \int_a^b f$.`, false, r`Contre-exemple sur $[0 ; 1]$ : $f_n(x) = n^2x(1 - x)^n$ tend vers $0$, mais son intégrale tend vers $1$.`),
propo(r`Si $f$ et $g$ sont continues et si $\int_a^b f = \int_a^b g$, alors $f = g$.`, false, r`Contre-exemple sur $[0 ; 1]$ : $f(t) = t$ et $g(t) = 1 - t$.`),
propo(r`Toute fonction bornée sur $[a ; b]$ est réglée.`, false, r`Contre-exemple : la fonction qui vaut $1$ sur les rationnels et $0$ ailleurs.`),
propo(r`Si $|f|$ est réglée, alors $f$ est réglée.`, false, r`Contre-exemple : $f$ vaut $1$ sur les rationnels et $-1$ ailleurs ; $|f|$ est constante.`),
propo(r`Si $f$ est réglée, $F(x) = \int_a^x f$ est dérivable sur $[a ; b]$.`, false, r`Contre-exemple : si $f$ a un saut en $x_0$, $F$ a deux pentes différentes en $x_0$.`)
];
const rieJuger = () => juger({
titre: 'Intégrale sur un segment : juger des affirmations', competence: 'Tester une affirmation sur des fonctions simples', sujet: r`Les fonctions sont définies sur un segment $[a ; b]$, avec $a < b$, et à valeurs réelles.`,
vrai: RIE_VRAI, faux: RIE_FAUX, indice: r`Teste sur des fonctions simples de $[0 ; 1]$ : $t$, $1 - t$, une fonction en escalier, la fonction indicatrice des rationnels.`, indice2: 'Demande-toi chaque fois si l\'énoncé parle de convergence simple ou uniforme, de fonction continue ou seulement réglée.'
});
const rieOrdre = () => pick([
() => preuve('intégrale nulle d\'une fonction continue positive', r`Soit $f$ continue et positive sur $[a ; b]$ avec $\int_a^b f = 0$. On veut démontrer que $f$ est nulle.`, [
r`On suppose, par l'absurde, qu'il existe $x_0 \in [a ; b]$ tel que $f(x_0) > 0$.`,
r`Par continuité en ce point $x_0$, il existe un segment $[c ; d] \subset [a ; b]$, avec $c < d$, sur lequel $f \ge \frac{f(x_0)}{2}$.`,
r`Comme $f$ est positive en dehors de $[c ; d]$, on a $\int_a^b f \ge \int_c^d f$.`,
r`Cette dernière intégrale est au moins égale à $(d - c)\,\frac{f(x_0)}{2}$, qui est strictement positif.`,
r`Donc $\int_a^b f > 0$, ce qui contredit l'hypothèse $\int_a^b f = 0$.`
], r`La continuité donne tout un segment où $f$ est grande ; la positivité empêche les autres aires de compenser.`),
() => preuve('échanger limite et intégrale sur un segment', r`Soit $(f_n)$ une suite de fonctions réglées qui converge uniformément vers $f$ sur $[a ; b]$. On veut démontrer que $\int_a^b f_n \to \int_a^b f$.`, [
r`Soit $\varepsilon > 0$. Par convergence uniforme, il existe $N$ tel que $\|f_n - f\|_\infty \le \varepsilon$ pour $n \ge N$.`,
r`Pour un tel $n$, on a donc $|f_n(t) - f(t)| \le \varepsilon$ pour **tout** $t \in [a ; b]$.`,
r`On intègre cette inégalité entre $a$ et $b$ : $\int_a^b |f_n - f| \le \varepsilon(b - a)$.`,
r`L'écart $\left|\int_a^b f_n - \int_a^b f\right|$ est inférieur à cette intégrale, donc à $\varepsilon(b - a)$.`,
r`Comme $\varepsilon$ est aussi petit qu'on veut, cet écart tend vers $0$.`
], r`La longueur $b - a$ est finie : c'est ce qui fait fonctionner la preuve, et elle échoue sur $[0 ; +\infty[$.`),
() => preuve('théorème fondamental de l\'analyse', r`Soit $f$ continue sur un intervalle $I$, $a \in I$ et $F(x) = \int_a^x f$. On veut démontrer que $F'(x_0) = f(x_0)$ pour $x_0 \in I$.`, [
r`Soit $h \neq 0$ avec $x_0 + h \in I$. Par la relation de Chasles, $F(x_0 + h) - F(x_0) = \int_{x_0}^{x_0 + h} f(t)\, dt$.`,
r`On retranche $h f(x_0) = \int_{x_0}^{x_0 + h} f(x_0)\, dt$ : l'écart devient $\int_{x_0}^{x_0 + h} \big(f(t) - f(x_0)\big)\, dt$.`,
r`Soit $\varepsilon > 0$. Par continuité de $f$ en $x_0$, la fonction à intégrer est inférieure à $\varepsilon$ en valeur absolue dès que $h$ est assez petit.`,
r`Avec cette majoration, l'écart est au plus $\varepsilon\,|h|$ en valeur absolue.`,
r`On divise par $|h|$ : le taux d'accroissement de $F$ est à une distance au plus $\varepsilon$ de $f(x_0)$. Donc $F'(x_0) = f(x_0)$.`
], r`On compare toujours le taux d'accroissement à sa limite supposée, en l'écrivant lui aussi comme une intégrale.`),
() => preuve('première formule de la moyenne', r`Soient $f$ continue et $g$ réglée positive sur $[a ; b]$, avec $\int_a^b g > 0$. On veut trouver $c \in [a ; b]$ tel que $\int_a^b fg = f(c)\int_a^b g$.`, [
r`$f$ est continue sur un segment : elle a un minimum $m$ et un maximum $M$, qui sont atteints.`,
r`On multiplie l'encadrement $m \le f(t) \le M$ par $g(t) \ge 0$, puis on intègre : $m\int_a^b g \le \int_a^b fg \le M\int_a^b g$.`,
r`On divise par $\int_a^b g > 0$ : le quotient $q = \frac{\int_a^b fg}{\int_a^b g}$ est compris entre $m$ et $M$.`,
r`D'après le théorème des valeurs intermédiaires, $f$ prend cette valeur $q$ en un point $c$.`,
r`L'égalité $f(c) = q$ s'écrit $\int_a^b fg = f(c)\int_a^b g$.`
], r`Chaque hypothèse sert une fois : le signe de $g$ pour intégrer l'encadrement, la continuité de $f$ pour trouver $c$.`)
])();
const rieTaylor = () => {
const k = rnd(1, 6), n = rnd(1, 3), x = rnd(1, 3), sg = (n + 1) % 2 ? -1 : 1, R = sim(k * sg * x ** (n + 1), 1 + x), al = (i) => k * (i % 2 ? -1 : 1);
let P = 0; for (let i = 0; i <= n; i++) P += al(i) * x ** i;
const der = ['', "f'", "f''", 'f^{(3)}', 'f^{(4)}'][n + 1], poids = n === 1 ? `(${x} - t)` : r`\frac{(${x} - t)^${n}}{${n === 2 ? 2 : 6}}`;
return exo({
title: 'Calculer un reste intégral sans intégrer', skill: 'Utiliser la formule de Taylor avec reste intégral',
statement: r`Soit $f(t) = \frac{${k}}{1 + t}$ sur $[0 ; ${x}]$. À l'aide de la formule de Taylor avec reste intégral, calculer
$$R = \int_0^{${x}} ${poids}\,${der}(t)\, dt.$$

*Écrire un entier ou une fraction irréductible.*`,
answer: rq(R), placeholder: 'Entier ou fraction',
hint1: r`Cette intégrale est l'écart entre $f(${x})$ et la valeur en $${x}$ d'un polynôme de Taylor de $f$ en $0$ : de quel degré ?`, hint2: r`La formule est $f(x) = \sum_{j=0}^{${n}} \frac{f^{(j)}(0)}{j!}x^j + \int_0^x ${n === 1 ? '(x - t)' : r`\frac{(x - t)^{${n}}}{${n}!}`}\,${der}(t)\, dt$, avec ici $\frac{f^{(j)}(0)}{j!} = ${k === 1 ? '' : r`${k} \times `}(-1)^j$.`,
solution: r`La formule de Taylor avec reste intégral, à l'ordre $${n}$ en $0$, donne $R = f(${x}) - P(${x})$, où $P$ est le polynôme de Taylor de degré $${n}$.

Comme $\frac{1}{1 + t} = 1 - t + t^2 - \dots$ au voisinage de $0$, on a $P(t) = ${lin([0, 1, 2, 3].slice(0, n + 1).map(al), ['', 't', 't^2', 't^3'])}$, et $P(${x}) = ${P}$.

Donc $R = ${fq(sim(k, 1 + x))} - ${par(P)} = ${fq(R)}$.

**Contrôle du signe.** $${der}$ est ${sg < 0 ? 'négative' : 'positive'} sur $[0 ; ${x}]$ et le facteur devant est positif : $R$ est bien ${sg < 0 ? 'négatif' : 'positif'}.`
});
};
const rieRecurrence = () => {
const kind = rnd(0, 2), n = rnd(2, 4), c = rnd(1, 4);
let A = 1, B = -1; const tab = [[A, B]];
for (let j = 1; j <= n; j++) { if (kind === 2) { A = j * A; B = j * B - 1; } else { A = 1 - j * A; B = -j * B; } tab.push([A, B]); }
const f = ['x^n e^x', r`(\ln x)^n`, 'x^n e^{-x}'][kind], bo = kind === 1 ? ['1', 'e'] : ['0', '1'], ecr = ([a, b]) => (kind === 2 ? r`${a} - \frac{${-b}}{e}` : lin([a, b], ['e', '']));
const rel = kind === 2 ? r`I_n = n\,I_{n-1} - \frac{1}{e}` : r`I_n = e - n\,I_{n-1}`;
return exo({
title: 'Suite d\'intégrales : établir et utiliser une récurrence', skill: 'Trouver une relation de récurrence par parties',
statement: r`Pour $n \in \mathbb{N}$, on pose $I_n = \int_{${bo[0]}}^{${bo[1]}} ${f}\, dx$. Il existe des entiers $a$ et $b$ tels que
$$${co(c)}I_{${n}} = ${kind === 2 ? r`a + \frac{b}{e}` : 'a\\,e + b'}.$$

**Donner le couple $(a ; b)$.**`,
answer: rep([c * tab[n][0], c * tab[n][1]]), placeholder: 'Ex. : (3 ; -5)',
hint1: kind === 1 ? r`Intègre par parties en dérivant $(\ln x)^n$ et en intégrant $1$.` : r`Intègre par parties en dérivant $x^n$ et en intégrant l'exponentielle.`, hint2: r`Tu dois trouver $${rel}$ pour $n \ge 1$. Calcule $I_0$, puis avance pas à pas.`,
solution: r`**Récurrence.** Pour $n \ge 1$, une intégration par parties donne
$$${kind === 0 ? r`I_n = \big[x^n e^x\big]_0^1 - n\int_0^1 x^{n-1}e^x\, dx = e - n\,I_{n-1}` : kind === 1 ? r`I_n = \big[x(\ln x)^n\big]_1^e - n\int_1^e (\ln x)^{n-1}\, dx = e - n\,I_{n-1}` : r`I_n = \big[-x^n e^{-x}\big]_0^1 + n\int_0^1 x^{n-1}e^{-x}\, dx = n\,I_{n-1} - \frac{1}{e}`}.$$

**Calcul.** ${tab.map((t, j) => `$I_${j} = ${ecr(t)}$`).join(', puis ')}.

${c === 1 ? 'Donc' : `On multiplie par $${c}$ :`} $a = ${c * tab[n][0]}$ et $b = ${c * tab[n][1]}$.

**Contrôle.** La fonction intégrée est positive sur l'intervalle : $I_{${n}}$ doit être positif. Vérifie-le avec $e \approx 2{,}718$.`
});
};
const rieCachee = () => {
const s = rnd(1, 4), a = rnd(-2, 3), b = 2 * rnd(-3, 3), c = rnd(-5, 6), v = 2 * a * s * s + 3 * b / 2 * s + c;
if (!a && !b) return rieCachee();
return exo({
title: 'Retrouver une fonction à partir de son intégrale', skill: 'Dériver une intégrale à borne variable',
statement: r`Soit $f$ une fonction continue sur $[0 ; +\infty[$ telle que, pour tout $x \ge 0$,
$$\int_0^{x^2} f(t)\, dt = ${lin([a, b, c], ['x^4', 'x^3', 'x^2'])}.$$

**Calculer $f(${s * s})$.**`,
answer: String(v), placeholder: 'Un entier',
hint1: 'Dérive les deux membres par rapport à $x$, sans oublier la borne $x^2$.', hint2: r`La dérivée du membre de gauche est $2x\,f(x^2)$. Quelle valeur de $x$ donne $f(${s * s})$ ?`,
solution: r`$f$ est continue, donc le membre de gauche est dérivable : sa dérivée est la dérivée de la borne, $2x$, multipliée par la valeur de $f$ à la borne, $f(x^2)$. On dérive l'égalité :
$$2x\,f(x^2) = ${lin([4 * a, 3 * b, 2 * c], ['x^3', 'x^2', 'x'])}.$$

Pour $x > 0$, on divise par $2x$ : $f(x^2) = ${lin([2 * a, 3 * b / 2, c], ['x^2', 'x', ''])}$.

Avec $x = ${s}$, on obtient $f(${s * s}) = ${v}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-RIE'(tier) {
return tire(tier, {
1: [rieNorme, rieEncadrer, rieFigure],
2: [rieEscalier, riePoint, rieDistance, rieReglees],
3: [rieUniforme, rieBosse, rieRectangles, rieErreur, rieManque, rieJuger, rieOrdre],
4: [rieTaylor, rieRecurrence, rieCachee, rieOrdre]
});
}
});
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const erreur = (sujet, competence, banque, indice, indice2) => {
const e = pick(banque)(), j = rnd(0, Math.max(0, Math.min(e.k - 1, e.l.length - 2)));
return Object.assign(G._errorQuestion({ sujet, competence, intro: j ? `${e.i}\n\n**Déjà vérifié, sans erreur.** ${e.l.slice(0, j).join(' ')}` : e.i, lignes: e.l.slice(j), fausse: e.k - j, pourquoi: e.p, correction: e.c, indice: e.h || indice, indice2: e.h2 || indice2 }), { fautes: autresLignes(e.k - j) });
};
const somme = (l) => l.reduce((a, b) => a + b, 0);
const dx = (l) => l.filter((t) => t[1]).map(([c, i, j]) => [c * i, i - 1, j]);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-RIE"] = "9b4ae3";
