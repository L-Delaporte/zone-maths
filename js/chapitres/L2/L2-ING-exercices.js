// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_ING(tier) {
const more = this._L23_more('L2ING', tier);
if (more) return more;
if (tier === 1) {
const fam = this.randChoice(['inf', 'zero']);
let p, q;
if (fam === 'inf') {
do { q = this.randInt(1, 4); p = this.randInt(q + 1, 4 * q + 2); } while (this.gcd(p, q) !== 1);
} else {
do { q = this.randInt(2, 5); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
}
const alpha = this.frac(p, q);
const xa = q === 1 ? `x^${p}` : `x^{${alpha}}`;
const val = fam === 'inf' ? this.frac(q, p - q) : this.frac(q, q - p);
const I = fam === 'inf' ? `\\int_1^{+\\infty} \\frac{dx}{${xa}}` : `\\int_0^1 \\frac{dx}{${xa}}`;
return this.makeMcq('L2-ING', 1, 'Intégrale de Riemann de référence',
'Calculer $\\int \\frac{dx}{x^{\\alpha}}$ en $+\\infty$ ou en $0$',
`Justifier la convergence et calculer $I = ${I}$.`,
`$I = ${val}$`,
[fam === 'inf' ? this.frac(q, q - p) : this.frac(q, p - q), this.frac(p, q), this.frac(q, p), this.frac(q, p + q), 'Diverge'].map((x) => x === 'Diverge' ? 'L\'intégrale diverge' : `$I = ${x}$`),
fam === 'inf' ? '$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha > 1$.' : '$\\int_0^1 \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha < 1$.',
`Une primitive de $x^{-\\alpha}$ est $\\frac{x^{1 - \\alpha}}{1 - \\alpha}$ avec ici $\\alpha = ${alpha}$.`,
fam === 'inf'
? `$\\alpha = ${alpha} > 1$ : $\\int_1^{A} \\frac{dx}{${xa}} = \\frac{1 - A^{1 - \\alpha}}{\\alpha - 1} \\to \\frac{1}{\\alpha - 1} = ${val}$.`
: `$\\alpha = ${alpha} < 1$ : $\\int_{\\varepsilon}^{1} \\frac{dx}{${xa}} = \\frac{1 - \\varepsilon^{1 - \\alpha}}{1 - \\alpha} \\to \\frac{1}{1 - \\alpha} = ${val}$.`
);
}
if (tier === 2) {
const n = this.randInt(0, 3), a = this.randInt(1, 5);
const fact = [1, 1, 2, 6][n];
const ex = `e^{${this.coefStr(-a, 'x')}}`;
const integrand = n === 0 ? ex : `${this.pow('x', n)} ${ex}`;
const ans = this.frac(fact, a ** (n + 1));
return this.makeMcq('L2-ING', 2, 'Intégrale généralisée avec exponentielle',
'Calculer $\\int_0^{+\\infty} x^n e^{-ax} \\, dx$ par intégrations par parties',
`Calculer $I = \\int_0^{+\\infty} ${integrand} \\, dx$.`,
`$I = ${ans}$`,
[[this.frac(fact, a ** n), `Il manque un facteur $\\frac{1}{${a}}$ : chaque intégration de l'exponentielle en fournit un, y compris la toute dernière.`], [this.frac(1, a ** (n + 1)), `La puissance de $${a}$ est bonne, mais dériver $x^${n}$ à chaque intégration par parties fait sortir des facteurs qui ont disparu ici.`], [this.frac(fact * a, 1), `Plus le coefficient de $-x$ dans l'exponentielle est grand, plus l'intégrale est petite : ce nombre doit donc diviser, pas multiplier.`], [this.frac(n + 1, a ** (n + 1)), n === 1 ? 'Dériver $x$ une seule fois donne le facteur $1$ : d\'où viendrait le nombre $2$ ?' : `Les dérivations successives de $x^{${n}}$ font sortir les facteurs $${n}$, puis $${n - 1}$, etc. Le nombre $${n + 1}$, utilisé ici, n'en fait pas partie.`], [this.frac(fact, a ** (n + 2)), `Il y a un facteur $\\frac{1}{${a}}$ de trop. Contrôle sur un cas simple : que vaut l'intégrale de l'exponentielle seule ?`], ...(a === 1 ? [['+\\infty', `Un intervalle infini ne donne pas toujours une intégrale infinie : comment l'exponentielle se comporte-t-elle en $+\\infty$ face aux puissances de $x$ ?`], ['0', `La fonction intégrée est strictement positive sur $]0 ; +\\infty[$ : son intégrale peut-elle être nulle ?`], [`-${ans}`, `La fonction intégrée est positive, donc son intégrale aussi. Revoir le signe de la primitive de l'exponentielle.`]] : [])].map(([x, m]) => [`$I = ${x}$`, m]),
n === 0 ? `Une primitive de $${ex}$ est $${a === 1 ? '-' : this.frac(-1, a)}${ex}$.` : 'Intègre par parties en dérivant la puissance de $x$ (les termes de bord sont nuls).',
'$\\int_0^{+\\infty} x^n e^{-ax} \\, dx = \\frac{n!}{a^{n+1}}$ (récurrence sur $n$).',
`Par ${n === 0 ? 'calcul direct' : `$${n}$ intégration${n > 1 ? 's' : ''} par parties`}, $I = \\frac{${n}!}{${a}^{${n + 1}}} = ${ans}$.`.replace(`^{1}`, '')
);
}
if (tier === 3) {
const p = this.randInt(0, 3), q = this.randInt(Math.max(p, 1), p + 3), c = this.randInt(1, 5);
const d = q - p;
const numer = p === 0 ? '1' : this.pow('x', p);
const eq = d === 0 ? '1' : `\\frac{1}{${this.pow('x', d)}}`;
const S = {
conv: `Converge : $f(x) \\sim ${eq}$ en $+\\infty$, intégrable (Riemann, exposant $> 1$)`,
div: `Diverge : $f(x) \\sim ${eq}$ en $+\\infty$, non intégrable (exposant $\\leq 1$)`,
fake: 'Converge car $f(x) \\to 0$ en $+\\infty$',
cont: 'Converge car $f$ est continue sur $[1 ; +\\infty[$',
nc: 'On ne peut pas conclure sans calculer une primitive de $f$'
};
const kind = d >= 2 ? 'conv' : 'div';
return this.makeMcq('L2-ING', 3, 'Nature d\'une intégrale généralisée',
'Utiliser le critère d\'équivalence pour les fonctions positives',
`Quelle est la nature de $\\int_1^{+\\infty} f(x) \\, dx$ avec $f(x) = \\frac{${numer}}{${this.pow('x', q)} + ${c}}$ ?`,
S[kind], Object.keys(S).filter((k) => k !== kind && !(kind === 'div' && d === 0 && k === 'fake')).map((k) => [S[k], { conv: 'L\'équivalent est juste. Reste à lire l\'exposant de $x$ au dénominateur ($0$ pour une constante) : dépasse-t-il strictement $1$ ?', div: 'L\'équivalent est juste. Reste à lire l\'exposant de $x$ au dénominateur et à le comparer à $1$ : de quel côté est-il ?', fake: 'Tendre vers $0$ ne suffit pas : $\\frac{1}{\\sqrt{x}}$ tend vers $0$ et son intégrale sur $[1 ; +\\infty[$ diverge. C\'est la vitesse de décroissance qui compte.', cont: 'La continuité garantit l\'intégrale sur chaque segment $[1 ; A]$, pas une limite finie quand $A \\to +\\infty$ : penser à une fonction constante.', nc: 'Aucune primitive n\'est nécessaire : pour une fonction positive, un équivalent simple en $+\\infty$ suffit à conclure.' }[k]]),
'$f$ est continue et positive sur $[1 ; +\\infty[$ : cherche un équivalent en $+\\infty$.',
'$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha}}$ converge si et seulement si $\\alpha > 1$.',
`$f(x) \\sim ${eq}$ en $+\\infty$. ${d >= 2 ? `Exposant $${d} > 1$ : l'intégrale converge` : `Exposant $${d} \\leq 1$ : l'intégrale diverge`} (critère d'équivalence pour les fonctions positives).`
);
}
const cas = this.randInt(0, 3), toutBeta = [[-3, 1], [-2, 1], [-1, 1], [1, 2], [1, 1], [3, 2], [2, 1], [3, 1], [4, 1], [5, 1]];
const [ap, aq] = this.randChoice(cas === 0 ? [[2, 1], [3, 2], [3, 1], [4, 3], [5, 4], [6, 5]] : cas === 1 ? [[1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [9, 10]] : [[1, 1]]);
const [bp, bq] = this.randChoice(cas < 2 ? toutBeta : cas === 2 ? [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [3, 2], [4, 3], [5, 4], [5, 2], [11, 10]] : [[1, 1], [1, 2], [1, 3], [2, 3], [3, 4], [9, 10], [-1, 1], [-2, 1], [-3, 1], [-4, 1]]);
const al = ap / aq, be = bp / bq;
const aStr = this.frac(ap, aq), bStr = this.frac(bp, bq);
const xa = this.pow('x', aStr);
const lnPow = (e) => e === '1' ? '\\ln x' : `(\\ln x)^{${e}}`;
let fx;
if (be < 0) fx = `\\frac{${lnPow(this.frac(-bp, bq))}}{${xa}}`;
else fx = `\\frac{1}{${xa} ${lnPow(bStr)}}`;
const kind = al > 1 ? 'a' : al < 1 ? 'c' : be > 1 ? 'b' : 'd';
const S = {
a: 'Converge (car $\\alpha > 1$)',
b: 'Converge (car $\\alpha = 1$ et $\\beta > 1$)',
c: 'Diverge (car $\\alpha < 1$)',
d: 'Diverge (car $\\alpha = 1$ et $\\beta \\leq 1$)'
};
return Object.assign(this.makeMcq('L2-ING', 4, 'Intégrales de Bertrand',
'Discuter la nature de $\\int_2^{+\\infty} \\frac{dx}{x^{\\alpha}(\\ln x)^{\\beta}}$',
`Quelle est la nature de $\\int_2^{+\\infty} ${fx} \\, dx$ ? (On l'écrit sous la forme $\\frac{1}{x^{\\alpha}(\\ln x)^{\\beta}}$.)`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => S[k]),
`Identifie $\\alpha = ${aStr}$ et $\\beta = ${bStr}$.`,
'Si $\\alpha \\neq 1$, le logarithme est négligeable devant toute puissance ; si $\\alpha = 1$, le changement de variable $u = \\ln x$ ramène à une intégrale de Riemann en $u$.',
kind === 'a' ? `$\\alpha = ${aStr} > 1$ : on compare à $\\frac{1}{x^{\\gamma}}$ avec $1 < \\gamma < \\alpha$, l'intégrale converge.`
: kind === 'c' ? `$\\alpha = ${aStr} < 1$ : $\\frac{1}{x^{\\alpha}(\\ln x)^{\\beta}}$ domine $\\frac{1}{x}$ au voisinage de $+\\infty$, l'intégrale diverge.`
: `$\\alpha = 1$ : avec $u = \\ln x$, on obtient $\\int_{\\ln 2}^{+\\infty} \\frac{du}{u^{\\beta}}$, avec $\\beta = ${bStr}$ : ${kind === 'b' ? 'convergente car $\\beta > 1$' : 'divergente car $\\beta \\leq 1$'}.`
), {
fautes: Object.keys(S).filter((k) => k !== kind).map((k) => ({
a: S[k], m: k === 'a' || k === 'c' ? 'Lis de nouveau l\'exposant de $x$ au dénominateur, puis compare-le avec $1$.'
: al === 1 ? 'Compare de nouveau $\\beta$ avec $1$. Un logarithme au numérateur correspond à un exposant $\\beta$ négatif.'
: 'Le logarithme ne décide que dans le cas limite. Lis d\'abord l\'exposant de $x$ au dénominateur.'
}))
});
},
_L2ING_fams(tier) {
return {
1: [this._L2ING_shift, this._L2ING_alpha],
2: [this._L2ING_ippExp, this._L2ING_gaussOdd],
3: [this._L2ING_threshold, this._L2ING_finite],
4: [this._L2ING_bertrandVal, this._L2ING_count]
}[tier];
},
_L2ING_shift() {
const k = this.randInt(2, 4), a = this.randInt(0, 3), b = this.randInt(1, 3), c = this.randInt(1, 6);
const num = c, den = (k - 1) * (a + b) ** (k - 1);
return this.makeMcq('L2-ING', 1, 'Intégrale impropre d\'une puissance',
'Calculer une intégrale convergente sur $[a ; +\\infty[$',
`Calculer $I = \\int_{${a}}^{+\\infty} \\frac{${c}}{(x + ${b})^{${k}}} \\, dx$.`,
`$I = ${this.frac(num, den)}$`,
[[this.frac(c, k * (a + b) ** (k - 1)), 'Le facteur au dénominateur de la primitive est le nouvel exposant, en valeur absolue, et non l\'exposant de départ.'], [this.frac(c, (k - 1) * (a + b) ** k), 'La puissance n\'a pas changé : une primitive de $u^{-k}$ est proportionnelle à $u^{-k+1}$.'], [this.frac(c, (a + b) ** (k - 1)), 'La puissance est juste, mais le facteur $\\frac{1}{k - 1}$ de la primitive est oublié, où $k$ est l\'exposant du dénominateur.'], [this.frac(-num, den), 'La fonction intégrée est strictement positive : l\'intégrale ne peut pas être négative.'], ['0', 'La fonction intégrée est strictement positive : l\'intégrale ne peut pas être nulle.']].map(([x, m]) => [`$I = ${x}$`, m]),
`Une primitive de $(x + ${b})^{-${k}}$ est $\\frac{(x + ${b})^{-${k - 1}}}{-${k - 1}}$.`.replace('{-1}}{-1}', '{-1}}{-1}'),
'Calcule l\'intégrale sur $[a ; A]$, puis fais tendre $A$ vers $+\\infty$.',
`$\\int_{${a}}^{A} \\frac{${c} \\, dx}{(x + ${b})^{${k}}} = ${c === k - 1 ? '' : this.frac(c, k - 1)}\\left(${this.frac(1, (a + b) ** (k - 1))} - \\frac{1}{${this.pow(`(A + ${b})`, k - 1)}}\\right) \\to ${this.frac(num, den)}$ quand $A \\to +\\infty$.`
);
},
_L2ING_alpha() {
const p = this.randInt(0, 3), q = p + this.randInt(1, 4), c = this.randInt(1, 5), d = this.randInt(1, 5);
const N = p === 0 ? String(d + 1) : this.poly([[1, p === 1 ? 'x' : `x^${p}`], [d, '']]);
const D = this.poly([[1, q === 1 ? 'x' : `x^${q}`], [c, '']]);
const al = q - p;
return this.makeMcq('L2-ING', 1, 'Équivalent de Riemann en $+\\infty$',
'Trouver l\'exposant $\\alpha$ tel que $f(x) \\sim \\frac{C}{x^{\\alpha}}$',
`Soit $f(x) = \\frac{${N}}{${D}}$. Déterminer le réel $\\alpha$ tel que $f(x) \\sim \\frac{C}{x^{\\alpha}}$ en $+\\infty$ (avec $C > 0$).`,
`$\\alpha = ${al}$`,
[q + p, q, -al, al + 1].filter((x) => x !== al).map((x) => `$\\alpha = ${x}$`),
'Garde les termes dominants du numérateur et du dénominateur.',
'L\'intégrale $\\int_1^{+\\infty} f$ converge si et seulement si $\\alpha > 1$ (critère de Riemann par équivalence).',
`$f(x) \\sim ${p === 0 ? `\\frac{${d + 1}}{x^{${q}}}` : `\\frac{${this.pow('x', p)}}{x^{${q}}} = \\frac{1}{x^{${al}}}`}$ en $+\\infty$, donc $\\alpha = ${al}$ : l'intégrale $\\int_1^{+\\infty} f$ ${al > 1 ? 'converge' : 'diverge'}.`.replace(/x\^\{1\}/g, 'x')
);
},
_L2ING_ippExp() {
const a = this.randInt(-2, 3), b = this.randInt(-3, 3), c = this.randInt(-3, 4), k = this.randInt(1, 3);
if (a === 0 && b === 0) return this._L2ING_ippExp();
const num = 2 * a + b * k + c * k * k, den = k ** 3;
const P = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
const ex = `e^{${this.coefStr(-k, 'x')}}`;
return this.makeMcq('L2-ING', 2, 'Intégrale de polynôme × exponentielle',
'Intégrer par parties sur $[0 ; +\\infty[$',
`Calculer $I = \\int_0^{+\\infty} (${P}) ${ex} \\, dx$.`,
`$I = ${this.frac(num, den)}$`,
[[this.frac(a + b * k + c * k * k, den), 'Le facteur $2! = 2$ du terme en $x^2$ est oublié : ce terme demande deux intégrations par parties.'], [this.frac(2 * a + b + c, 1), 'Le coefficient de l\'exponentielle n\'est pas pris en compte : chaque primitive de $e^{-kx}$ fait apparaître une division par $k$.'], [this.frac(num, k * k), 'Il manque une division par le coefficient de l\'exponentielle : $\\int_0^{+\\infty} e^{-kx} \\, dx = \\frac{1}{k}$.'], [this.frac(-num, den), 'Erreur de signe : la primitive de $e^{-kx}$ contient un signe moins, et la borne $0$ en apporte un second.'], [this.frac(c, k), c === 0 ? 'Une valeur nulle demanderait que les intégrales des termes du polynôme se compensent : calculer chacune d\'elles.' : 'Seul le terme constant est pris en compte : le reste du polynôme contribue aussi à l\'intégrale.'], [this.frac(2 * a - b * k + c * k * k, den), 'Erreur de signe sur le terme en $x$ : $x e^{-kx}$ est positif sur $[0 ; +\\infty[$, son intégrale aussi.']].map(([x, m]) => [`$I = ${x}$`, m]),
'Utilise la linéarité et $\\int_0^{+\\infty} x^n e^{-kx} \\, dx = \\frac{n!}{k^{n+1}}$ (intégrations par parties successives).',
'Les termes de bord des intégrations par parties sont nuls en $0$ (facteur $x$) ou en $+\\infty$ (croissances comparées), sauf le terme constant.',
`$I = ${this.paren(a)} \\times ${this.frac(2, k ** 3)} + ${this.paren(b)} \\times ${this.frac(1, k ** 2)} + ${this.paren(c)} \\times ${this.frac(1, k)} = ${this.frac(num, den)}$.`
);
},
_L2ING_gaussOdd() {
const n = this.randInt(0, 2), a = this.randInt(1, 4);
const f = [1, 1, 2][n];
const ans = this.frac(f, 2 * a ** (n + 1));
const ex = `e^{${this.coefStr(-a, 'x^2')}}`;
return this.makeMcq('L2-ING', 2, 'Intégrale de type gaussien (puissance impaire)',
'Changement de variable $u = ax^2$',
`Calculer $I = \\int_0^{+\\infty} ${this.pow('x', 2 * n + 1)} ${ex} \\, dx$.`,
`$I = ${ans}$`,
[this.frac(f, a ** (n + 1)), this.frac(f, 2 * a ** n), this.frac(f * 2, a ** (n + 1)), this.frac(1, 2 * a)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
'Pose $u = ' + this.coefStr(a, 'x^2') + '$ : $du = ' + this.coefStr(2 * a, 'x') + ' \\, dx$.',
'On se ramène à $\\int_0^{+\\infty} u^n e^{-u} \\, du = n!$.',
`Avec $u = ${this.coefStr(a, 'x^2')}$ : $I = \\frac{1}{${2 * a ** (n + 1)}} \\int_0^{+\\infty} ${n === 0 ? '' : this.pow('u', n) + ' '}e^{-u} \\, du = \\frac{${n}!}{${2 * a ** (n + 1)}} = ${ans}$.`
);
},
_L2ING_threshold() {
const b = this.randInt(2, 7), c = this.randInt(1, 4);
const ans = b - 2;
return this._L23_mcq('L2-ING', 3, 'Seuil de convergence d\'une intégrale',
'Utiliser le critère de Riemann par équivalence',
`Quel est le plus grand entier $a \\geq 0$ pour lequel $\\int_1^{+\\infty} \\frac{x^a}{x^{${b}} + ${c}} \\, dx$ converge ?`,
`$a = ${ans}$`,
[b - 1, b, b + 1, ans - 1].filter((x) => x >= 0 && x !== ans).map((x) => `$a = ${x}$`),
'L\'intégrande est continu et positif sur $[1 ; +\\infty[$ : cherche un équivalent en $+\\infty$.',
`$\\frac{x^a}{x^{${b}} + ${c}} \\sim \\frac{1}{x^{${b} - a}}$ : critère de Riemann.`,
`L'intégrale converge si et seulement si $${b} - a > 1$, c'est-à-dire $a < ${b - 1}$. Le plus grand entier convenable est $a = ${ans}$ (pour $a = ${b - 1}$, l'intégrande est équivalent à $\\frac{1}{x}$ et l'intégrale diverge).`,
String(ans), 'Saisir la valeur de a.'
);
},
_L2ING_finite() {
const a = this.randInt(-3, 3), k = this.randInt(1, 4), c = this.randInt(1, 5);
const ans = 2 * c * k;
const xa = a === 0 ? 'x' : `x ${this.formatSign(-a)}`;
return this.makeMcq('L2-ING', 3, 'Intégrale impropre en une borne finie',
'Étudier une singularité intégrable en une borne finie',
`Justifier la convergence et calculer $I = \\int_{${a}}^{${a + k * k}} \\frac{${c}}{\\sqrt{${xa}}} \\, dx$.`,
`$I = ${ans}$`,
[c * k, 4 * c * k, 2 * c * k * k, c * k * k].map((x) => `$I = ${x}$`),
`En $${a}$, l'intégrande se comporte comme $\\frac{1}{(x - a)^{1/2}}$ : exposant $\\frac{1}{2} < 1$, c'est intégrable (critère de Riemann en une borne finie).`.replace('(x - a)', `(${xa})`),
`Une primitive de $\\frac{1}{\\sqrt{${xa}}}$ est $2\\sqrt{${xa}}$.`,
`$\\int_{${a} + \\varepsilon}^{${a + k * k}} \\frac{${c} \\, dx}{\\sqrt{${xa}}} = ${2 * c}\\left(${k} - \\sqrt{\\varepsilon}\\right) \\to ${ans}$ quand $\\varepsilon \\to 0^+$.`
);
},
_L2ING_bertrandVal() {
const k = this.randInt(2, 4), m = this.randInt(1, 3);
const ans = this.frac(1, (k - 1) * m ** (k - 1));
const lo = m === 1 ? 'e' : `e^{${m}}`;
return this.makeMcq('L2-ING', 4, 'Calcul d\'une intégrale de Bertrand',
'Changement de variable $u = \\ln x$',
`Calculer $I = \\int_{${lo}}^{+\\infty} \\frac{dx}{x (\\ln x)^{${k}}}$.`,
`$I = ${ans}$`,
[this.frac(1, k * m ** (k - 1)), this.frac(1, (k - 1) * m ** k), this.frac(1, m ** (k - 1)), this.frac(1, k - 1 + m)].filter((x) => x !== ans).map((x) => `$I = ${x}$`),
'Pose $u = \\ln x$, d\'où $du = \\frac{dx}{x}$.',
`On obtient l'intégrale d'une puissance, $\\int \\frac{du}{u^{${k}}}$ sur $[${m} ; +\\infty[$, à calculer à l'aide d'une primitive.`,
`Avec $u = \\ln x$ : $I = \\int_{${m}}^{+\\infty} \\frac{du}{u^{${k}}} = \\left[-\\frac{1}{${k === 2 ? '' : k - 1}${this.pow('u', k - 1)}}\\right]_{${m}}^{+\\infty} = ${ans}$.`
);
},
_L2ING_count() {
const be = this.randInt(2, 6), lo = this.randInt(-4, -1), hi = this.randInt(be, be + 4);
let cnt = 0; for (let a = lo; a <= hi; a++) if (a > -1 && a < be - 1) cnt++;
return this.makeMcq('L2-ING', 4, 'Convergence aux deux bornes',
'Étudier séparément la convergence en $0$ et en $+\\infty$',
`Combien d'entiers $a \\in \\{${lo}, \\dots, ${hi}\\}$ rendent convergente l'intégrale $\\int_0^{+\\infty} \\frac{x^a}{1 + x^{${be}}} \\, dx$ ?`,
`$${cnt}$`,
[cnt + 1, cnt - 1, be, hi - lo + 1, be - 2].filter((x) => x >= 0 && x !== cnt).map((x) => `$${x}$`),
'Coupe en $1$ : étudie le comportement en $0^+$ puis en $+\\infty$.',
`En $0^+$, l'intégrande est équivalent à $x^a$ ; en $+\\infty$, à $x^{a - ${be}}$.`,
`En $0$ : convergence si et seulement si $a > -1$. En $+\\infty$ : si et seulement si $${be} - a > 1$, soit $a < ${be - 1}$. Les entiers convenables sont ceux de $\\{0, \\dots, ${be - 2}\\}$ : il y en a $${cnt}$.`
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
const pf = (a) => (a[0] < 0 ? `- ${ff(-a[0], a[1])}` : `+ ${fq(a)}`);
const parf = (a) => (a[0] < 0 ? r`\left(${fq(a)}\right)` : fq(a));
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
const lisse = (v) => {
const n = v.length, d = v.slice(1).map((x, i) => x - v[i]), t = v.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
const out = [];
for (let i = 0; i < n - 1; i++) for (let j = 0; j < 12; j++) { const s = j / 12, s2 = s * s, s3 = s2 * s; out.push([i + s, v[i] * (2 * s3 - 3 * s2 + 1) + t[i] * (s3 - 2 * s2 + s) + v[i + 1] * (3 * s2 - 2 * s3) + t[i + 1] * (s3 - s2)]); }
out.push([n - 1, v[n - 1]]); return out;
};
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const erreur = (sujet, competence, banque, indice, indice2) => {
const e = pick(banque)(), j = rnd(0, Math.max(0, Math.min(e.k - 1, e.l.length - 2)));
return Object.assign(G._errorQuestion({ sujet, competence, intro: j ? `${e.i}\n\n**Déjà vérifié, sans erreur.** ${e.l.slice(0, j).join(' ')}` : e.i, lignes: e.l.slice(j), fausse: e.k - j, pourquoi: e.p, correction: e.c, indice: e.h || indice, indice2: e.h2 || indice2 }), { fautes: autresLignes(e.k - j) });
};
const reperer = (o, oui, non) => {
const j = rnd(1, 3);
return G._multiQuestion({ titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2, propositions: melange(oui.map(([t, p]) => propo(t, true, p))).slice(0, j).concat(melange(non.map(([t, p]) => propo(t, false, p))).slice(0, 4 - j)) });
};
const pis = (a, x = r`\pi`) => (a[1] === 1 ? `${co(a[0])}${x}` : `${a[0] < 0 ? '-' : ''}\\frac{${co(Math.abs(a[0]))}${x}}{${a[1]}}`);
const INF = r`+\infty`;
const ingReperer = () => {
const p = pick([[2, 1], [3, 1], [3, 2], [4, 3], [5, 2]]), s = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), P = pick([[2, 1], [3, 2], [4, 3], [3, 1]]), S = pick([[1, 2], [2, 3], [3, 4]]), k = rnd(1, 7), a = rnd(2, 5);
const f = (x) => (x[1] === 1 ? `t^${x[0]}` : `t^{${x[0]}/${x[1]}}`);
return reperer({
titre: 'Repérer les intégrales convergentes', competence: 'Utiliser les intégrales de référence',
sujet: 'Quelles intégrales convergent ?',
indice: 'Pour chaque intégrale, repère la borne qui pose problème : une borne infinie, ou un point où la fonction n\'est pas bornée.',
indice2: r`$\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$. En $0$, c'est l'inverse : il faut $\alpha < 1$.`
}, [
[r`$\int_{1}^{+\infty} \frac{1}{${f(p)}}\, dt$`, r`Intégrale de Riemann en $+\infty$ avec $\alpha = ${fq(p)} > 1$.`],
[r`$\int_{0}^{1} \frac{1}{${f(s)}}\, dt$`, r`Intégrale de Riemann en $0$ avec $\alpha = ${fq(s)} < 1$.`],
[r`$\int_{0}^{+\infty} e^{-${a}t}\, dt$`, r`Elle vaut $\frac{1}{${a}}$.`],
[r`$\int_{0}^{1} \ln(t)\, dt$`, r`Une primitive est $t\ln(t) - t$, qui a une limite finie en $0$. L'intégrale vaut $-1$.`],
[r`$\int_{0}^{+\infty} \frac{1}{t^2 + ${k}}\, dt$`, r`Pas de problème en $0$, et la fonction est équivalente à $\frac{1}{t^2}$ en $+\infty$.`]
], [
[r`$\int_{1}^{+\infty} \frac{1}{${f(S)}}\, dt$`, r`Intégrale de Riemann en $+\infty$ avec $\alpha = ${fq(S)} \le 1$ : elle diverge.`],
[r`$\int_{0}^{1} \frac{1}{${f(P)}}\, dt$`, r`Intégrale de Riemann en $0$ avec $\alpha = ${fq(P)} \ge 1$ : elle diverge.`],
[r`$\int_{1}^{+\infty} \frac{1}{t + ${k}}\, dt$`, r`$\int_1^X \frac{dt}{t + ${k}} = \ln(X + ${k}) - \ln(${k + 1}) \to +\infty$ : elle diverge.`],
[r`$\int_{0}^{+\infty} \frac{1}{${f(P)}}\, dt$`, r`Elle converge en $+\infty$, mais diverge en $0$, car $${fq(P)} \ge 1$. Il faut les deux.`],
[r`$\int_{0}^{+\infty} \frac{t}{t^2 + ${k}}\, dt$`, r`La fonction est équivalente à $\frac{1}{t}$ en $+\infty$ : l'intégrale diverge.`]
]);
};
const ingArctan = () => {
const a = rnd(1, 6), k = rnd(1, 9), z = rnd(0, 3), p = rnd(1, 4);
const [b0, b1, den, c, u0, u1] = [
['0', INF, `t^2 + ${a * a}`, sim(k, 2 * a), '0', r`\frac{\pi}{2}`], [r`-\infty`, INF, `t^2 + ${a * a}`, sim(k, a), r`-\frac{\pi}{2}`, r`\frac{\pi}{2}`],
[`${a}`, INF, `t^2 + ${a * a}`, sim(k, 4 * a), r`\frac{\pi}{4}`, r`\frac{\pi}{2}`], [`${-p}`, INF, `t^2 + ${2 * p}t + ${p * p + a * a}`, sim(k, 2 * a), '0', r`\frac{\pi}{2}`]
][z], u = z === 3 ? `t + ${p}` : 't', at = a === 1 ? r`\arctan(${u})` : r`\arctan\left(\frac{${u}}{${a}}\right)`;
return exo({
title: 'Intégrale avec une arctangente', skill: 'Calculer une intégrale généralisée avec une primitive',
statement: r`On écrit $I = \int_{${b0}}^{${b1}} \frac{${k}}{${den}}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: z === 3 ? r`Écris le dénominateur sous la forme $(${u})^2 + ${a * a}$.` : r`Quelle fonction a pour dérivée $\frac{1}{t^2 + ${a * a}}$ ?`, hint2: r`Une primitive de $\frac{1}{u^2 + a^2}$ est $\frac{1}{a}\arctan\left(\frac{u}{a}\right)$, et $\arctan$ tend vers $\frac{\pi}{2}$ en $+\infty$.`,
solution: r`${z === 3 ? r`On a $${den} = (${u})^2 + ${a * a}$. ` : ''}Une primitive de $\frac{${k}}{${den}}$ est $${cf(sim(k, a))}${at}$.

L'arctangente vaut $${u0}$ ${z === 1 ? 'à la limite ' : ''}en bas et tend vers $${u1}$ en haut. L'intégrale converge et
$$I = ${fq(sim(k, a))} \times \left(${u1} ${u0 === '0' ? '- 0' : u0[0] === '-' ? r`+ \frac{\pi}{2}` : `- ${u0}`}\right) = ${pis(c)}.$$

Donc $c = ${fq(c)}$.`
});
};
const ingAire = () => {
const c = rnd(1, 4), a = rnd(1, 3), p = rnd(2, 4), k = c * a ** p, I = sim(c * a * p, p - 1), P = plan(0, 8, 0, 5, 40, 30), pts = [];
for (let t = a; t <= 8.001; t += 0.1) pts.push([P.X(t), P.Y(k / t ** p)]);
const fig = svg(P.w, P.h, `Courbe d'une fonction f positive. De t = 0 à t = ${a}, c'est un segment horizontal à la hauteur ${c}. Ensuite, la courbe descend et se rapproche de l'axe des abscisses. L'aire sous la courbe est colorée.`,
P.body + aire([[P.X(0), P.Y(0)], [P.X(0), P.Y(c)], ...pts, [P.X(8), P.Y(0)]]) + trace([[P.X(0), P.Y(c)], ...pts]));
return exo({
title: 'Aire sous une courbe jusqu\'à l\'infini', skill: 'Découper une intégrale généralisée avec la relation de Chasles',
statement: r`La fonction $f$ est constante sur $[0 ; ${a}]$ (lire sa valeur sur la figure), puis $f(t) = \frac{${k}}{t^${p}}$ pour $t \ge ${a}$.${fig}**Calculer $\int_{0}^{+\infty} f(t)\, dt$.**`,
answer: rq(I), placeholder: 'Entier ou fraction',
hint1: r`Coupe l'intégrale en $t = ${a}$. La première partie est l'aire d'un rectangle.`, hint2: r`Sur $[${a} ; +\infty[$, une primitive de $\frac{1}{t^${p}}$ est $${p === 2 ? r`-\frac{1}{t}` : r`-\frac{1}{${p - 1}\,t^${p - 1}}`}$.`,
solution: r`**Rectangle.** $\int_0^{${a}} f = ${a} \times ${c} = ${a * c}$.

**Partie infinie.** $\int_{${a}}^{+\infty} \frac{${k}}{t^${p}}\, dt = \frac{${k}}{${p === 2 ? a : r`${p - 1} \times ${pui(a, p - 1)}`}} = ${ff(k, (p - 1) * a ** (p - 1))}$. Elle converge car $${p} > 1$.

**Total.** $${a * c} + ${ff(k, (p - 1) * a ** (p - 1))} = ${fq(I)}$.

Le domaine coloré est illimité vers la droite, et pourtant son aire est finie.`
});
};
const ingBorne = () => {
const p = rnd(2, 4), A = rnd(2, 6), j = rnd(1, 5), c = (p - 1) * j, v = sim(j, A ** (p - 1));
return exo({
title: 'Trouver la borne d\'une intégrale', skill: 'Calculer un reste d\'intégrale convergente',
statement: r`Soit $A > 0$ tel que
$$\int_{A}^{+\infty} \frac{${c}}{t^${p}}\, dt = ${fq(v)}.$$

**Que vaut $A$ ?**`,
answer: String(A), placeholder: 'Un entier',
hint1: r`Calcule d'abord l'intégrale en fonction de $A$.`, hint2: r`Une primitive de $\frac{${c}}{t^${p}}$ est $-\frac{${j}}{${pui('t', p - 1)}}$, qui tend vers $0$ en $+\infty$.`,
solution: r`$$\int_A^{X} \frac{${c}}{t^${p}}\, dt = \frac{${j}}{${pui('A', p - 1)}} - \frac{${j}}{${pui('X', p - 1)}} \longrightarrow \frac{${j}}{${pui('A', p - 1)}} \text{ quand } X \to +\infty.$$

On résout $\frac{${j}}{${pui('A', p - 1)}} = ${fq(v)}$, avec $A > 0$ : ${p === 2 ? '' : `$${pui('A', p - 1)} = ${A ** (p - 1)}$, donc `}$A = ${A}$.

Plus $A$ est grand, plus ce reste est petit : il tend vers $0$, car l'intégrale converge.`
});
};
const ingIPP = () => {
const z = rnd(0, 1), p = z ? rnd(1, 5) : rnd(2, 5), a = rnd(1, 6), b = rnd(-5, 6), n = z ? p + 1 : p - 1;
const v = z ? plus([-a, n * n], [b, n]) : plus([a, n * n], [b, n]), f = `${co(a)}\\ln(t)${b ? ` ${pm(b)}` : ''}`, P = z ? pui('t', p) : `t^${p}`;
const F = z ? (b ? `${P}(${f})` : `${co(a)}${P}\\ln(t)`) : r`\frac{${f}}{${P}}`, w = z ? r`\frac{t^${n}}{${n}}` : n === 1 ? r`-\frac{1}{t}` : r`-\frac{1}{${n}t^${n}}`;
return exo({
title: 'Intégration par parties avec un logarithme', skill: 'Intégrer par parties sur un intervalle ouvert',
statement: r`Justifier la convergence, puis **calculer** $I = \int_{${z ? 0 : 1}}^{${z ? 1 : INF}} ${F}\, dt$.`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Dérive le logarithme et intègre la puissance de $t$ : prends $u = ${f}$ et $v = ${w}$.`, hint2: r`Le produit $uv$ tend vers $0$ en $${z ? '0' : INF}$ (croissances comparées). Il reste à intégrer $u'v$, une simple puissance.`,
solution: r`**Convergence.** ${z ? r`Le seul problème est en $0$, où $t^${p === 1 ? '{1}' : p}\ln(t) \to 0$ : la fonction se prolonge par continuité.`.replace('t^{1}', 't') : r`En $+\infty$, $t^{\gamma} \times ${F} \to 0$ dès que $1 < \gamma < ${p}$ : l'intégrale converge.`}

**Calcul.** On intègre par parties avec $u = ${f}$ et $v = ${w}$, puis $u'v = ${z ? r`\frac{${co(a)}${pui('t', n - 1)}}{${n}}` : r`-\frac{${a}}{${n === 1 ? '' : n}t^${p}}`}$ :

• le crochet $\big[uv\big]$ vaut $${z ? r`${fq(sim(b, n))} - 0 = ${fq(sim(b, n))}` : r`0 - ${parf(sim(-b, n))} = ${fq(sim(b, n))}`}$ ;

• $-\int u'v = ${z ? r`-\frac{${a}}{${n}} \times \frac{1}{${n}}` : r`\frac{${a}}{${n}} \times \frac{1}{${n}}`} = ${fq(sim(z ? -a : a, n * n))}$.

Au total, $I = ${fq(v)}$.`
});
};
const ingZero = () => {
const c = rnd(1, 5), ct = `${co(c)}t`;
const [e, o, eq] = pick([
[r`\sin(${ct})`, [1, 1], ct], [r`1 - \cos(${ct})`, [2, 1], `${cf(sim(c * c, 2))}t^2`], [r`e^{${ct}} - 1`, [1, 1], ct], [r`\ln(1 + ${co(c)}t^2)`, [2, 1], `${co(c)}t^2`],
[r`${ct} - \sin(${ct})`, [3, 1], `${cf(sim(c ** 3, 6))}t^3`], [r`\sin(${co(c)}\sqrt{t})`, [1, 2], r`${co(c)}\sqrt{t}`], [r`1 - \cos(${co(c)}\sqrt{t})`, [1, 1], `${cf(sim(c * c, 2))}t`],
[r`e^{${ct}} - 1 - ${ct}`, [2, 1], `${cf(sim(c * c, 2))}t^2`], [r`\sqrt{1 + ${ct}} - 1`, [1, 1], r`\frac{${ct}}{2}`], [r`\ln(1 + ${co(c)}\sqrt{t})`, [1, 2], r`${co(c)}\sqrt{t}`]
]), m = plus(o, [1, 1]);
return exo({
title: 'Exposant limite en zéro', skill: 'Trouver un équivalent en $0$, puis comparer à une intégrale de Riemann',
statement: r`Soit $\alpha \in \mathbb{R}$. L'intégrale $\int_{0}^{1} \frac{${e}}{t^\alpha}\, dt$ converge si et seulement si $\alpha < m$.

**Que vaut $m$ ?**`,
answer: rq(m), placeholder: 'Entier ou fraction',
hint1: r`La seule borne à étudier est $0$. Cherche un équivalent du numérateur quand $t \to 0$.`, hint2: r`Le numérateur est équivalent à $${eq}$. Rappel : $\int_0^1 \frac{dt}{t^\beta}$ converge si et seulement si $\beta < 1$.`,
solution: r`Quand $t \to 0$, un développement limité donne $${e} \sim ${eq}$, positif sur un intervalle $]0 ; \varepsilon]$.

La fonction est donc équivalente à une constante strictement positive fois $\frac{1}{t^{\beta}}$, avec $\beta = \alpha - ${fq(o)}$.

L'intégrale converge si et seulement si $\beta < 1$, c'est-à-dire $\alpha < ${fq(o)} + 1 = ${fq(m)}$.

Remarque : la condition dépasse $\alpha < 1$, car le numérateur s'annule en $0$ et compense une partie du dénominateur.`
});
};
const ingElements = () => {
const c = rnd(0, 3), a = rnd(c ? 0 : 1, 4), b = a + rnd(1, 5), q = sim(c + b, c + a), A = a ? `(t + ${a})` : 't', Ai = a ? `t + ${a}` : 't';
return exo({
title: 'Éléments simples et logarithme', skill: 'Calculer une intégrale de fraction rationnelle',
statement: r`L'intégrale $I = \int_{${c}}^{+\infty} \frac{1}{${A}(t + ${b})}\, dt$ s'écrit $I = \frac{\ln(q)}{${b - a}}$${b - a === 1 ? r`, c'est-à-dire $I = \ln(q)$` : ''}, où $q$ est un nombre rationnel.

**Que vaut $q$ ?**`.replace(r`$I = \frac{\ln(q)}{1}$, c'est-à-dire $I = \ln(q)$`, r`$I = \ln(q)$`),
answer: rq(q), placeholder: 'Entier ou fraction',
hint1: r`Décompose la fraction : $\frac{1}{${A}(t + ${b})} = ${b - a === 1 ? r`\frac{1}{${Ai}} - \frac{1}{t + ${b}}` : r`\frac{1}{${b - a}}\left(\frac{1}{${Ai}} - \frac{1}{t + ${b}}\right)`}$.`, hint2: r`Sur $[${c} ; X]$, regroupe les deux logarithmes en un seul **avant** de faire tendre $X$ vers $+\infty$.`,
solution: r`**Primitive.** D'après la décomposition en éléments simples, une primitive est $${b - a === 1 ? '' : r`\frac{1}{${b - a}}`}\ln\left(\frac{${Ai}}{t + ${b}}\right)$.

**Limite.** Quand $X \to +\infty$, $\frac{${Ai.replace('t', 'X')}}{X + ${b}} \to 1$, et son logarithme tend vers $0$.

**Résultat.** $I = -${b - a === 1 ? '' : r`\frac{1}{${b - a}}`}\ln\left(\frac{${c + a}}{${c + b}}\right)$, donc $q = \frac{${c + b}}{${c + a}}${G.gcd(c + a, c + b) > 1 || c + a === 1 ? ` = ${fq(q)}` : ''}$.

Attention : séparer en deux intégrales est interdit, car $\int \frac{dt}{${Ai}}$ et $\int \frac{dt}{t + ${b}}$ divergent en $+\infty$.`
});
};
const ingAmorti = () => {
const a = rnd(1, 5), b = rnd(1, 5), s = rnd(0, 1), k = rnd(1, 6), D = a * a + b * b, v = sim(k * (s ? b : a), D), f = s ? r`\sin` : r`\cos`;
return exo({
title: 'Sinusoïde amortie', skill: 'Calculer une intégrale avec deux intégrations par parties ou en passant par $\\mathbb{C}$',
statement: r`**Calculer $I = \int_{0}^{+\infty} ${co(k)}e^{-${co(a)}t}${f}(${co(b)}t)\, dt$.**`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Écris $${f}(${co(b)}t)$ comme la partie ${s ? 'imaginaire' : 'réelle'} de $e^{${co(b)}it}$.`, hint2: r`$\int_0^{+\infty} e^{-(${a} - ${co(b)}i)t}\, dt = \frac{1}{${a} - ${co(b)}i}$. Multiplie en haut et en bas par le conjugué.`,
solution: r`**Convergence.** La fonction est majorée en valeur absolue par $${co(k)}e^{-${co(a)}t}$, d'intégrale finie : la convergence est absolue.

**Calcul.** On passe en complexe : $\int_0^{+\infty} e^{-(${a} - ${co(b)}i)t}\, dt = \frac{1}{${a} - ${co(b)}i} = \frac{${a} + ${co(b)}i}{${a}^2 + ${b}^2}$, car $\left|e^{-(${a} - ${co(b)}i)X}\right| = e^{-${co(a)}X} \to 0$.

On prend la partie ${s ? 'imaginaire' : 'réelle'}${k > 1 ? r` et on multiplie par $${k}$` : ''} : $I = ${fq(v)}$.`
});
};
const ingChangement = () => {
const z = rnd(0, 2), a = rnd(1, 6), k = rnd(1, 9), p = rnd(2, 6), T = `t^${p - 1}`.replace('t^1', 't');
const [b0, F, c, u, J, w] = [
['0', r`\frac{${k}}{\sqrt{t}\,(t + ${a * a})}`, sim(k, a), r`\sqrt{t}`, r`\int_0^{+\infty} \frac{${2 * k}}{u^2 + ${a * a}}\, du`, r`$t = u^2$ et $dt = 2u\, du$`],
['0', r`\frac{${k === 1 ? '' : k}${T}}{1 + t^${2 * p < 10 ? 2 * p : `{${2 * p}}`}}`, sim(k, 2 * p), `t^${p}`, r`\int_0^{+\infty} \frac{${ff(k, p)}}{1 + u^2}\, du`, r`$du = ${p}${T}\, dt$`],
[r`-\infty`, r`\frac{${k === 1 ? '' : k}e^t}{e^{2t} + ${a * a}}`, sim(k, 2 * a), 'e^t', r`\int_0^{+\infty} \frac{${k}}{u^2 + ${a * a}}\, du`, r`$du = e^t\, dt$ ; $u$ va de $0$ à $+\infty$`]
][z];
return exo({
title: 'Choisir un changement de variable', skill: 'Ramener une intégrale à une arctangente',
statement: r`On écrit $I = \int_{${b0}}^{+\infty} ${F}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: 'Cherche une nouvelle variable $u$ dont la dérivée apparaît déjà dans la fonction, à une constante près.', hint2: r`Pose $u = ${u}$. Tu dois arriver à une fonction de la forme $\frac{C}{u^2 + a^2}$.`,
solution: r`On pose $u = ${u}$, changement de variable de classe $\mathcal{C}^1$ et strictement croissant : ${w}. L'intégrale $I$ est de même nature que la nouvelle, et
$$I = ${J}.$$

Une primitive de $\frac{1}{u^2 + a^2}$ est $\frac{1}{a}\arctan\left(\frac{u}{a}\right)$, donc $\int_0^{+\infty} \frac{du}{u^2 + a^2} = \frac{\pi}{2a}$, avec ici $a = ${z === 1 ? 1 : a}$.

On obtient $I = ${pis(c)}$, donc $c = ${fq(c)}$.`
});
};
const ingExposants = () => {
const a = pick([[1, 1], [2, 1], [3, 1], [1, 2], [3, 2], [4, 1]]), T = a[1] === 1 ? pui('t', a[0]) : a[0] === 1 ? r`\sqrt{t}` : r`t\sqrt{t}`, k = rnd(1, 5), c = rnd(1, 4), U = `${co(k)}${T}`;
const [e, z, inf, sup] = pick([
[r`\arctan(${U})`, [0, 1], r`\frac{\pi}{2}`, ''], [r`1 - e^{-${U}}`, [0, 1], '1', ''], [r`\ln(1 + ${U})`, [0, 1], null, ''], [r`\frac{${U}}{${T} + ${c}}`, [0, 1], `${k}`, 'f'], [r`\frac{${U}}{${a[1] === 1 ? `(t + ${c})^${a[0] + 1}` : `(t + ${c})^2`}}`, a[1] === 1 ? [-1, 1] : moins(a, [2, 1]), 'p', 'f']
]), lo = plus(z, [1, 1]), hi = plus(a, [1, 1]);
return exo({
title: 'Intervalle des exposants qui font converger', skill: 'Étudier séparément chaque borne',
statement: r`Soit $\alpha \in \mathbb{R}$. **Pour quels réels $\alpha$ l'intégrale $\int_{0}^{+\infty} \frac{1}{t^\alpha} \times ${sup ? e : r`\big(${e}\big)`}\, dt$ converge-t-elle ?**

*Écrire un intervalle, par exemple $]1 ; 5/2[$.*`,
answer: `]${rq(lo)};${rq(hi)}[`, answerType: 'intervalle', placeholder: 'Ex. : ]1 ; 5/2[',
hint1: r`Coupe l'intégrale en $1$ : une condition vient de la borne $0$, une autre de la borne $+\infty$.`, hint2: r`En $0$, le facteur de $\frac{1}{t^\alpha}$ est équivalent à une constante fois $${T}$. En $+\infty$, ${inf === null ? 'il croît comme $\\ln(t)$, plus lentement que toute puissance' : inf === 'p' ? `il est équivalent à $${k === 1 ? '' : k + r` \times `}t^{${fq(z)}}$` : `il tend vers $${inf}$`}.`,
solution: r`**En $0$.** Le facteur de $\frac{1}{t^\alpha}$ est équivalent à une constante strictement positive fois $${T}$, donc la fonction se comporte comme $\frac{1}{t^\beta}$ avec $\beta = \alpha - ${fq(a)}$. Il faut $\beta < 1$, c'est-à-dire $\alpha < ${fq(hi)}$.

**En $+\infty$.** ${inf === null ? r`Le facteur se comporte comme $\ln(t)$, à une constante près. Par comparaison (intégrales de Bertrand), il faut et il suffit que $\alpha > 1$ : pour $\alpha = 1$, $\frac{\ln(t)}{t}$ a une intégrale divergente.` : inf === 'p' ? r`La fonction est équivalente à $${k === 1 ? '' : k + r` \times `}t^{${fq(z)} - \alpha}$. Il faut $\alpha ${pf([-z[0], z[1]])} > 1$, c'est-à-dire $\alpha > ${fq(lo)}$.` : r`Le facteur tend vers $${inf}$ : la fonction se comporte comme $\frac{1}{t^\alpha}$. Il faut $\alpha > 1$.`}

La fonction est positive : ces deux conditions sont nécessaires et suffisantes. L'intégrale converge si et seulement si $\alpha \in {]${fq(lo)} ; ${fq(hi)}[}$.`
});
};
const ingSemi = () => {
const s = pick([[1, 2], [1, 3], [2, 3], [3, 4]]), p = pick([[3, 2], [4, 3], [2, 1], [5, 4]]), k = rnd(2, 5), c = rnd(1, 6), f = (x) => (x[1] === 1 ? `t^${x[0]}` : `t^{${x[0]}/${x[1]}}`);
return reperer({
titre: 'Convergente, mais pas absolument', competence: 'Distinguer convergence absolue et semi-convergence',
sujet: r`Quelles intégrales sont **semi-convergentes** (convergentes, mais pas absolument convergentes) ?`,
indice: r`Commence par la valeur absolue : si $\int |f|$ converge, l'intégrale n'est pas semi-convergente.`,
indice2: r`Pour $0 < \alpha \le 1$, une intégration par parties montre que $\int_1^{+\infty} \frac{\sin(t)}{t^\alpha}\, dt$ converge, mais $\int_1^{+\infty} \frac{|\sin(t)|}{t^\alpha}\, dt$ diverge.`
}, [
[r`$\int_{1}^{+\infty} \frac{\sin(t)}{${f(s)}}\, dt$`, r`Elle converge (intégration par parties), mais pas absolument, car $${fq(s)} \le 1$.`],
[r`$\int_{1}^{+\infty} \frac{\cos(${k}t)}{t}\, dt$`, r`Elle converge (intégration par parties), mais $\int_1^{+\infty} \frac{|\cos(${k}t)|}{t}\, dt$ diverge.`],
[r`$\int_{1}^{+\infty} \frac{\sin(${k}t)}{t + ${c}}\, dt$`, r`Elle converge (intégration par parties), mais $\int_1^{+\infty} \frac{|\sin(${k}t)|}{t + ${c}}\, dt$ diverge.`],
[r`$\int_{1}^{+\infty} \cos(t^2)\, dt$`, r`Avec $u = t^2$, elle devient $\int_1^{+\infty} \frac{\cos(u)}{2\sqrt{u}}\, du$, qui est semi-convergente.`]
], [
[r`$\int_{1}^{+\infty} \frac{\sin(t)}{${f(p)}}\, dt$`, r`Elle converge **absolument** : $\left|\frac{\sin(t)}{${f(p)}}\right| \le \frac{1}{${f(p)}}$ et $${fq(p)} > 1$.`],
[r`$\int_{1}^{+\infty} \frac{\cos(${k}t)}{t^2 + ${c}}\, dt$`, r`Elle converge **absolument** : la valeur absolue est majorée par $\frac{1}{t^2}$.`],
[r`$\int_{1}^{+\infty} \cos(${k}t)\, dt$`, r`Elle **diverge** : $\frac{\sin(${k}X)}{${k}}$ n'a pas de limite quand $X \to +\infty$.`],
[r`$\int_{1}^{+\infty} \frac{\sin^2(t)}{t}\, dt$`, r`Elle **diverge** : $\sin^2(t) = \frac{1 - \cos(2t)}{2}$, et le terme $\frac{1}{2t}$ fait diverger l'intégrale.`],
[r`$\int_{1}^{+\infty} e^{-t}\sin(${k}t)\, dt$`, r`Elle converge **absolument** : la valeur absolue est majorée par $e^{-t}$.`]
]);
};
const ingErreur = () => erreur('intégrale généralisée', 'Contrôler les hypothèses d\'un calcul d\'intégrale', [
() => { const [p, q] = pick([[3, 2], [4, 3], [5, 2], [5, 3], [5, 4], [7, 4], [2, 1], [3, 1]]), A = ff(p, q); return { i: r`Un étudiant étudie $I = \int_{0}^{+\infty} \frac{dt}{t^{\alpha}}$ avec $\alpha = ${A}$.`, k: 4, l: [
r`La fonction est continue et positive sur $]0 ; +\infty[$ : il faut étudier séparément $0$ et $+\infty$.`, r`En $+\infty$, $\alpha > 1$ : l'intégrale $\int_{1}^{+\infty} \frac{dt}{t^{\alpha}}$ converge.`, r`En $0$, la fonction n'est pas bornée : il faut encore étudier $\int_{0}^{1} \frac{dt}{t^{\alpha}}$.`, r`Comme $\alpha > 1$, l'intégrale $\int_{0}^{1} \frac{dt}{t^{\alpha}}$ converge aussi.`, r`Les deux morceaux convergent, donc $I$ converge.`],
p: r`En $0$, la condition est inversée : $\int_0^1 \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$.`, c: r`$\int_0^1 \frac{dt}{t^{\alpha}}$ diverge pour $\alpha = ${A}$, donc $I$ **diverge**. Aucune valeur de $\alpha$ ne fait converger les deux morceaux à la fois.` }; },
() => { const k = rnd(1, 6); return { i: r`Un étudiant étudie $I = \int_{0}^{+\infty} \frac{dt}{\sqrt{t}\,(t + ${k * k})}$ en posant $u = \sqrt{t}$.`, k: 4, l: [
r`La fonction $t \mapsto \sqrt{t}$ est une bijection de classe $\mathcal{C}^1$ de $]0 ; +\infty[$ sur $]0 ; +\infty[$.`, r`On a $t = u^2$, donc $dt = 2u\, du$.`, r`Les bornes restent $0$ et $+\infty$.`, r`Donc $I$ est de même nature que $\int_{0}^{+\infty} \frac{2}{u(u^2 + ${k * k})}\, du$.`, r`Cette fonction est équivalente à $${k === 1 ? r`\frac{2}{u}` : r`\frac{${k % 2 ? 2 : 1}}{${k % 2 ? k * k : k * k / 2}u}`}$ en $0$ : $I$ diverge.`],
p: r`On a oublié de simplifier par $u$ : $\frac{1}{\sqrt{t}}\, dt = \frac{1}{u} \times 2u\, du = 2\, du$.`, c: r`$I = \int_0^{+\infty} \frac{2}{u^2 + ${k * k}}\, du = \frac{2}{${k}} \times \frac{\pi}{2} = ${k === 1 ? r`\pi` : r`\frac{\pi}{${k}}`}$ : $I$ **converge**.` }; },
() => { const a = rnd(1, 4); return { i: r`Un étudiant calcule $I = \int_{-${a}}^{${a}} \frac{1}{t^2}\, dt$.`, k: 2, l: [
r`Une primitive de $\frac{1}{t^2}$ sur $]0 ; +\infty[$, comme sur $]-\infty ; 0[$, est $-\frac{1}{t}$.`, r`Donc $I = \left[-\frac{1}{t}\right]_{-${a}}^{${a}}$.`, r`On trouve $I = -${ff(1, a)} - ${ff(1, a)} = -${ff(2, a)}$.`],
p: r`La fonction n'est pas bornée en $0$, qui est **dans** l'intervalle : il faut couper en $0$. Le résultat négatif, pour une fonction positive, aurait dû alerter.`, c: r`$\int_0^{${a}} \frac{dt}{t^2}$ est une intégrale de Riemann en $0$, d'exposant $2 \ge 1$ : elle diverge. Donc $I$ **diverge**.` }; },
() => { const k = rnd(1, 6); return { i: r`Un étudiant étudie $I = \int_{1}^{+\infty} \left(\frac{1}{t} - \frac{1}{t + ${k}}\right) dt$.`, k: 2, l: [
r`La fonction est continue et positive sur $[1 ; +\infty[$ : seule la borne $+\infty$ est à étudier.`, r`Par linéarité, $I = \int_{1}^{+\infty} \frac{dt}{t} - \int_{1}^{+\infty} \frac{dt}{t + ${k}}$.`, r`Or l'intégrale $\int_{1}^{+\infty} \frac{dt}{t}$ diverge.`, r`Donc $I$ diverge.`],
p: r`La linéarité ne s'applique qu'à des intégrales **convergentes**. Ici, les deux morceaux divergent, et leurs divergences se compensent.`, c: r`La fonction vaut $\frac{${k}}{t(t + ${k})} \sim \frac{${k}}{t^2}$ : $I$ converge. On trouve $I = \ln(${k + 1})$.` }; },
() => { const k = rnd(1, 9); return { i: r`Un étudiant étudie $I = \int_{0}^{+\infty} \frac{1}{\sqrt{t + ${k}}}\, dt$.`, k: 3, l: [
r`La fonction $f(t) = \frac{1}{\sqrt{t + ${k}}}$ est continue et positive sur $[0 ; +\infty[$.`, r`On a $f(t) \to 0$ quand $t \to +\infty$.`, r`Une fonction positive qui tend vers $0$ a une intégrale convergente, donc $I$ converge.`, r`En particulier, $\int_{X}^{+\infty} f(t)\, dt \to 0$ quand $X \to +\infty$.`],
p: r`Tendre vers $0$ ne suffit pas : il faut tendre vers $0$ **assez vite**.`, c: r`$f(t) \sim \frac{1}{t^{1/2}}$ en $+\infty$, avec $\frac{1}{2} \le 1$ : par équivalence de fonctions positives, $I$ **diverge**.` }; },
() => { const k = rnd(1, 9), a = rnd(2, 7); return { i: r`Un étudiant étudie $I = \int_{-\infty}^{+\infty} \frac{${a}t}{t^2 + ${k}}\, dt$.`, k: 3, l: [
r`La fonction est continue et impaire sur $\mathbb{R}$.`, r`Donc $\int_{-R}^{R} \frac{${a}t}{t^2 + ${k}}\, dt = 0$ pour tout $R > 0$.`, r`En faisant tendre $R$ vers $+\infty$, on conclut que $I$ converge et vaut $0$.`, r`L'intégrale sur $]-\infty ; 0]$ est donc finie, et opposée à l'intégrale sur $[0 ; +\infty[$.`],
p: r`Les deux bornes doivent être étudiées **séparément**. Une limite prise avec des bornes symétriques ne prouve pas la convergence.`, c: r`En $+\infty$, $\frac{${a}t}{t^2 + ${k}} \sim \frac{${a}}{t}$ : $\int_0^{+\infty}$ diverge, donc $I$ **diverge**.` }; },
() => { const k = rnd(2, 9); return { i: r`Un étudiant étudie $J = \int_{1}^{+\infty} \frac{|\sin(${k}t)|}{t}\, dt$.`, k: 3, l: [
r`Pour $t \ge 1$, on a $0 \le \frac{|\sin(${k}t)|}{t} \le \frac{1}{t}$.`, r`L'intégrale $\int_{1}^{+\infty} \frac{dt}{t}$ diverge.`, r`Par comparaison de fonctions positives, $J$ diverge.`, r`La fonction n'est donc pas intégrable sur $[1 ; +\infty[$.`],
p: r`Être **inférieur** à une fonction d'intégrale divergente ne prouve rien. La conclusion est juste, mais pas l'argument.`, c: r`On minore : $|\sin(x)| \ge \sin^2(x) = \frac{1 - \cos(2x)}{2}$. Or $\int_1^{+\infty} \frac{1 - \cos(${2 * k}t)}{2t}\, dt$ diverge (le terme $\frac{1}{2t}$ diverge, l'autre converge). Donc $J$ **diverge**.` }; }
], 'Où la fonction pose-t-elle problème ? Quel théorème chaque ligne utilise-t-elle, et avec quelles hypothèses ?', 'Un théorème de comparaison a un sens : majorer par une fonction d\'intégrale convergente, ou minorer par une fonction d\'intégrale divergente.');
const ingManque = () => manque([
{ s: r`$f$ et $g$ sont continues sur $[1 ; +\infty[$, $f(t) \sim g(t)$ en $+\infty$ et $\int_1^{+\infty} g$ converge.`, c: r`$\int_1^{+\infty} f$ converge.`, h: [r`$g$ est de signe constant au voisinage de $+\infty$.`, r`$f(t) \to 0$ en $+\infty$.`, r`$f$ et $g$ sont bornées.`, r`$f$ et $g$ sont dérivables.`],
f: [
r`Tendre vers $0$ ne dit rien de la convergence : $\frac{\sin(t)}{\sqrt{t}} + \frac{\sin^2(t)}{t}$ tend vers $0$ et son intégrale diverge.`,
r`$g(t) = \frac{\sin(t)}{\sqrt{t}}$ et $f(t) = g(t) + \frac{\sin^2(t)}{t}$ sont bornées et équivalentes, mais $\int f$ diverge alors que $\int g$ converge.`,
r`$g(t) = \frac{\sin(t)}{\sqrt{t}}$ et $f(t) = g(t) + \frac{\sin^2(t)}{t}$ sont dérivables et équivalentes, mais $\int f$ diverge alors que $\int g$ converge.`
],
p: r`Le critère d'équivalence ne vaut que pour des fonctions de signe constant.

Contre-exemple pour les autres : $g(t) = \frac{\sin(t)}{\sqrt{t}}$ et $f(t) = g(t)\left(1 + \frac{\sin(t)}{\sqrt{t}}\right) = \frac{\sin(t)}{\sqrt{t}} + \frac{\sin^2(t)}{t}$. Ici $\int g$ converge, mais $\int f$ diverge.` },
{ s: r`$f$ est continue sur $[0 ; +\infty[$ et $\int_0^{+\infty} f$ converge.`, c: r`$f(t) \to 0$ quand $t \to +\infty$.`, h: [r`$f$ a une limite, finie ou infinie, en $+\infty$.`, r`$f$ est positive.`, r`$f$ est bornée.`, r`$f$ est de classe $\mathcal{C}^1$.`],
f: [
r`Une fonction positive peut avoir des bosses de hauteur $1$ de plus en plus étroites : l'intégrale converge, mais $f$ ne tend pas vers $0$.`,
r`Des bosses de hauteur $1$ de plus en plus étroites donnent une fonction bornée, d'intégrale convergente, qui ne tend pas vers $0$.`,
r`Des bosses étroites peuvent être lisses : une fonction de classe $\mathcal{C}^1$ peut ne pas tendre vers $0$ avec une intégrale convergente.`
],
p: r`Si $f$ avait une limite non nulle, l'intégrale divergerait. Donc, si la limite existe, elle est nulle.

Contre-exemple pour les autres : une fonction nulle, sauf près de chaque entier $n \ge 1$, où elle fait une bosse lisse de hauteur $1$ et de largeur $\frac{1}{2n^2}$. Elle est positive, bornée et de classe $\mathcal{C}^1$, son intégrale converge, et pourtant elle ne tend pas vers $0$.` },
{ s: r`$f$ est continue et décroissante sur $[2 ; +\infty[$, et $t\,f(t) \to 0$ en $+\infty$.`, c: r`$\int_2^{+\infty} f$ converge.`, h: [r`Il existe $\gamma > 1$ tel que $t^\gamma f(t)$ soit bornée.`, r`$f$ est positive.`, r`$f(t) \to 0$ en $+\infty$.`, r`$\sqrt{t}\,f(t) \to 0$ en $+\infty$.`],
f: [
r`$f(t) = \frac{1}{t\ln(t)}$ est positive et vérifie les conditions de l'énoncé, mais son intégrale diverge.`,
r`C'est déjà vrai, puisque $t\,f(t) \to 0$ : cela n'apporte rien.`,
r`C'est moins fort que $t\,f(t) \to 0$, déjà connu : cela n'apporte rien. Il faut au contraire une puissance de $t$ plus grande.`
],
p: r`Avec un tel $\gamma$, $f(t) = O\left(\frac{1}{t^\gamma}\right)$ : on conclut par comparaison à une intégrale de Riemann.

Contre-exemple pour les autres : $f(t) = \frac{1}{t\ln(t)}$, dont une primitive est $\ln(\ln(t))$. Elle vérifie toutes les autres conditions, et son intégrale diverge.` },
{ s: r`$f$ est continue sur $[1 ; +\infty[$ et la fonction $X \mapsto \int_1^X f(t)\, dt$ est bornée.`, c: r`$\int_1^{+\infty} f$ converge.`, h: [r`$f$ est positive.`, r`$f(t) \to 0$ en $+\infty$.`, r`$f$ est bornée.`, r`$f$ est dérivable.`],
f: [
r`$f(t) = \frac{\cos(\ln(t))}{t}$ tend vers $0$, mais $\int_1^X f = \sin(\ln(X))$ n'a pas de limite.`,
r`$f(t) = \frac{\cos(\ln(t))}{t}$ est bornée, mais $\int_1^X f = \sin(\ln(X))$ n'a pas de limite.`,
r`$f(t) = \frac{\cos(\ln(t))}{t}$ est dérivable, mais $\int_1^X f = \sin(\ln(X))$ n'a pas de limite.`
],
p: r`Si $f \ge 0$, la fonction $X \mapsto \int_1^X f$ est croissante. Croissante et majorée, elle a une limite finie.

Contre-exemple pour les autres : $f(t) = \frac{\cos(\ln(t))}{t}$. Alors $\int_1^X f = \sin(\ln(X))$ est bornée, mais n'a pas de limite.` },
{ s: r`$f$ est continue sur $]0 ; 1]$ et $t\,f(t) \to 0$ quand $t \to 0$.`, c: r`$\int_0^1 f$ converge.`, h: [r`$\sqrt{t}\,f(t)$ a une limite finie en $0$.`, r`$f$ est positive.`, r`$f$ est décroissante.`, r`$t^2 f(t) \to 0$ quand $t \to 0$.`],
f: [
r`$f(t) = \frac{1}{t(1 - \ln(t))}$ est positive et $t\,f(t) \to 0$, mais son intégrale diverge en $0$.`,
r`$f(t) = \frac{1}{t(1 - \ln(t))}$ est décroissante et $t\,f(t) \to 0$, mais son intégrale diverge en $0$.`,
r`C'est déjà vrai, puisque $t\,f(t) \to 0$ : près de $0$, il faut une puissance de $t$ plus petite, pas plus grande.`
],
p: r`Si $\sqrt{t}\,f(t)$ a une limite finie, alors $f(t) = O\left(\frac{1}{\sqrt{t}}\right)$ en $0$ : on conclut par comparaison, car $\frac{1}{2} < 1$.

Contre-exemple pour les autres : $f(t) = \frac{1}{t(1 - \ln(t))}$, positive et décroissante sur $]0 ; 1]$. Une primitive est $-\ln(1 - \ln(t))$, qui tend vers $-\infty$ en $0$ : l'intégrale diverge.` }
], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', r`Élimine les hypothèses qui ne disent rien de la vitesse ou du signe. Pense à $\frac{1}{t\ln(t)}$, à $\frac{\sin(t)}{\sqrt{t}}$ et à une suite de bosses de plus en plus étroites.`);
const ingJuger = () => juger({
titre: 'Intégrales généralisées : juger des affirmations', competence: 'Connaître les énoncés exacts et leurs contre-exemples',
sujet: r`Les fonctions $f$ et $g$ sont continues sur $[0 ; +\infty[$, à valeurs réelles. « Converger » se rapporte à l'intégrale sur $[0 ; +\infty[$.`,
vrai: [
propo(r`Si $\int |f|$ converge, alors $\int f$ converge.`, true, r`La convergence absolue entraîne la convergence.`),
propo(r`Si $0 \le f \le g$ et si $\int f$ diverge, alors $\int g$ diverge.`, true, r`C'est la contraposée de la comparaison : si $\int g$ convergeait, $\int f$ convergerait.`),
propo(r`Si $\int f$ converge, alors $\int_x^{+\infty} f \to 0$ quand $x \to +\infty$.`, true, r`Ce reste vaut $\int_0^{+\infty} f - \int_0^x f$, qui tend vers $0$.`),
propo(r`Si $f$ est positive et décroissante et si $\int f$ converge, alors $f(t) \to 0$.`, true, r`$f$ décroissante et minorée a une limite $\ell \ge 0$. Si $\ell > 0$, alors $f \ge \ell$ et l'intégrale diverge.`),
propo(r`Si $\int f$ converge et si $\int g$ diverge, alors $\int (f + g)$ diverge.`, true, r`Sinon, $\int g = \int (f + g) - \int f$ convergerait.`),
propo(r`Si $f(t) \to 1$ en $+\infty$, alors $\int f$ diverge.`, true, r`Pour $t$ assez grand, $f(t) \ge \frac{1}{2}$ : l'intégrale tend vers $+\infty$.`)
],
faux: [
propo(r`Si $f(t) \to 0$ en $+\infty$, alors $\int f$ converge.`, false, r`Contre-exemple : $f(t) = \frac{1}{1 + t}$.`),
propo(r`Si $\int f$ converge, alors $f(t) \to 0$ en $+\infty$.`, false, r`Contre-exemple : $f(t) = \sin(t^2)$. C'est une différence importante avec les séries.`),
propo(r`Si $\int f$ converge, alors $\int f^2$ converge.`, false, r`Contre-exemple : $f(t) = \frac{\sin(t)}{\sqrt{t + 1}}$. Le carré contient le terme $\frac{1}{2(t + 1)}$.`),
propo(r`Si $f \le g$ et si $\int g$ converge, alors $\int f$ converge.`, false, r`Il manque $f \ge 0$. Contre-exemple : $f = -1$ et $g = 0$.`),
propo(r`Si $\int (f + g)$ converge, alors $\int f$ et $\int g$ convergent.`, false, r`Contre-exemple : $f = 1$ et $g = -1$.`),
propo(r`Si $0 \le f \le g$ et si $\int g$ diverge, alors $\int f$ diverge.`, false, r`Contre-exemple : $f = 0$ et $g = 1$.`)
],
indice: r`Teste chaque affirmation sur des fonctions simples : constantes, $\frac{1}{1 + t}$, $e^{-t}$, $\sin(t^2)$.`, indice2: 'Vérifie le sens des inégalités et le signe des fonctions. Une propriété des séries n\'est pas toujours vraie pour les intégrales.'
});
const ingOrdre = () => pick([
() => preuve('la convergence absolue entraîne la convergence', r`Soit $f$ continue sur $[a ; +\infty[$ telle que $\int_a^{+\infty} |f|$ converge. On veut démontrer que $\int_a^{+\infty} f$ converge.`, [
r`On introduit une fonction positive : $g = f + |f|$.`, r`Pour tout réel $x$, $0 \le x + |x| \le 2|x|$. Donc $0 \le g \le 2|f|$.`,
r`Par comparaison de fonctions positives, cet encadrement montre que $\int_a^{+\infty} g$ converge.`, r`On revient à $f = g - |f|$ : c'est la différence de deux fonctions d'intégrale convergente, donc $\int_a^{+\infty} f$ converge.`
], r`On ajoute $|f|$ pour se ramener à une fonction positive, seul cas où l'on sait comparer.`),
() => preuve('convergence de l\'intégrale de Dirichlet', r`On veut démontrer que $\int_1^{+\infty} \frac{\sin(t)}{t}\, dt$ converge.`, [
r`On fixe $X > 1$ et on intègre par parties sur $[1 ; X]$ : on dérive $\frac{1}{t}$ et on intègre $\sin(t)$.`, r`On obtient $\int_1^X \frac{\sin(t)}{t}\, dt = \cos(1) - \frac{\cos(X)}{X} - \int_1^X \frac{\cos(t)}{t^2}\, dt$.`,
r`Dans cette égalité, on traite d'abord le terme $\frac{\cos(X)}{X}$ : il tend vers $0$ quand $X \to +\infty$.`, r`On traite ensuite l'intégrale de droite : elle converge absolument sur $[1 ; +\infty[$, car $\left|\frac{\cos(t)}{t^2}\right| \le \frac{1}{t^2}$.`,
r`Tous les termes de droite ont donc une limite finie : l'intégrale de départ converge.`
], r`L'intégration par parties échange une convergence délicate, en $\frac{1}{t}$, contre une convergence absolue, en $\frac{1}{t^2}$.`),
() => preuve('l\'intégrale de Dirichlet ne converge pas absolument', r`On veut démontrer que $\int_\pi^{+\infty} \frac{|\sin(t)|}{t}\, dt$ diverge.`, [
r`On découpe $[\pi ; N\pi]$ en intervalles $[k\pi ; (k + 1)\pi]$, avec $1 \le k \le N - 1$.`, r`Sur un tel intervalle, $\frac{1}{t} \ge \frac{1}{(k + 1)\pi}$. On sort cette constante de l'intégrale.`,
r`Il reste l'intégrale de $|\sin(t)|$ sur une demi-période, qui vaut $2$. Chaque morceau est donc au moins égal à $\frac{2}{(k + 1)\pi}$.`, r`On additionne ces minorations pour $k$ de $1$ à $N - 1$ : $\int_\pi^{N\pi} \frac{|\sin(t)|}{t}\, dt \ge \frac{2}{\pi}\sum_{k=1}^{N-1} \frac{1}{k + 1}$.`,
r`Cette somme tend vers $+\infty$ avec $N$ (série harmonique) : l'intégrale diverge.`
], r`Pour prouver une divergence, on minore. Ici, la série harmonique sert de référence.`),
() => preuve('deux fonctions positives équivalentes', r`Soient $f$ et $g$ continues et strictement positives sur $[a ; +\infty[$, avec $f \sim g$ en $+\infty$. On veut démontrer que leurs intégrales sont de même nature.`, [
r`Le quotient $\frac{f}{g}$ tend vers $1$ : il existe $c \ge a$ tel que $\frac{1}{2} \le \frac{f(t)}{g(t)} \le 2$ pour $t \ge c$.`, r`On multiplie cet encadrement par $g(t) > 0$ : $\frac{1}{2}\,g(t) \le f(t) \le 2\,g(t)$ pour $t \ge c$.`,
r`Si $\int_a^{+\infty} g$ converge, l'inégalité de droite montre, par comparaison, que $\int_a^{+\infty} f$ converge.`, r`Réciproquement, si $\int_a^{+\infty} f$ converge, l'inégalité de gauche montre que $\int_a^{+\infty} g$ converge.`,
r`Les deux implications sont établies : les deux intégrales sont de même nature.`
], r`Le signe de $g$ sert à multiplier l'encadrement et à comparer. Sans lui, le résultat est faux.`)
])();
const ingConstante = () => {
const a = rnd(1, 6), p = rnd(1, 6), q = rnd(1, 9, [p]), R = sim(q, p);
return exo({
title: 'Constante qui rend une intégrale convergente', skill: 'Compenser deux divergences, puis calculer l\'intégrale',
statement: r`Soit $\lambda \in \mathbb{R}$. L'intégrale $\int_{0}^{+\infty} \left(\frac{${co(a)}t}{t^2 + ${p * p}} - \frac{\lambda}{t + ${q}}\right) dt$ converge pour une seule valeur de $\lambda$. Elle vaut alors $${co(a)}\ln(r)$.

**Donner le couple $(\lambda ; r)$.**`,
answer: rep([a, rq(R)]), placeholder: 'Ex. : (2 ; 5/3)',
hint1: r`Cherche un équivalent de la parenthèse en $+\infty$, selon la valeur de $\lambda$.`, hint2: r`Calcule sur $[0 ; X]$ et regroupe les logarithmes : $\frac{1}{2}\ln(X^2 + ${p * p}) = \ln\sqrt{X^2 + ${p * p}}$.`,
solution: r`**Valeur de $\lambda$.** En réduisant au même dénominateur, le numérateur est $(${a} - \lambda)t^2 ${a * q === 1 ? '+ t' : `+ ${a * q}t`} - ${p === 1 ? '' : p * p}\lambda$ et le dénominateur est équivalent à $t^3$. Si $\lambda \neq ${a}$, la fonction est équivalente à $\frac{${a} - \lambda}{t}$, de signe constant : divergence. Si $\lambda = ${a}$, elle est équivalente à $\frac{${a * q}}{t^2}$ : convergence.

**Calcul.** Pour $X > 0$,
$$\int_0^X = ${co(a)}\left[\ln\frac{\sqrt{t^2 + ${p * p}}}{t + ${q}}\right]_0^X = ${co(a)}\ln\frac{\sqrt{X^2 + ${p * p}}}{X + ${q}} - ${co(a)}\ln\frac{${p}}{${q}}.$$

Le premier logarithme tend vers $\ln(1) = 0$. L'intégrale vaut donc $${co(a)}\ln\left(\frac{${q}}{${p}}\right)$, et $r = ${fq(R)}$.`
});
};
const ingReste = () => {
const c = rnd(1, 6), d = rnd(1, 4), m = rnd(0, 2), n = m + rnd(2, 4), b = n - m - 1, e1 = rnd(1, 9), e2 = rnd(1, 9), C = sim(c, d * b);
return exo({
title: 'Équivalent d\'un reste d\'intégrale', skill: 'Intégrer un équivalent',
statement: r`Soit $f(t) = \frac{${m ? `${co(c)}${pui('t', m)} + ${e1}` : c}}{${co(d)}t^${n} + ${e2}}$ et $R(x) = \int_{x}^{+\infty} f(t)\, dt$ pour $x > 0$. Quand $x \to +\infty$, $R(x) \sim \frac{C}{x^\beta}$.

**Donner le couple $(C ; \beta)$.**`,
answer: rep([rq(C), b]), placeholder: 'Ex. : (3/4 ; 2)',
hint1: r`Trouve un équivalent simple de $f(t)$ en $+\infty$.`, hint2: r`Pour des fonctions positives équivalentes d'intégrales convergentes, les restes sont équivalents. Intègre alors la puissance de $t$.`,
solution: r`En $+\infty$, $f(t) \sim ${ff(c, d)} \times \frac{1}{t^${n - m}}$, avec $${n - m} > 1$ : l'intégrale converge.

Les fonctions sont positives, donc les restes sont équivalents :
$$R(x) \sim ${ff(c, d)}\int_x^{+\infty} \frac{dt}{t^${n - m}} = ${ff(c, d)} \times \frac{1}{${b === 1 ? 'x' : `${b}x^${b}`}} = \frac{${fq(C)}}{${pui('x', b)}}.$$

Donc $C = ${fq(C)}$ et $\beta = ${b}$.`
});
};
const ingWallis = () => {
const n = rnd(2, 4), a = n === 4 ? rnd(1, 2) : rnd(1, 3), k = rnd(1, 8); let J = [1, 2]; const pas = []; for (let j = 1; j < n; j++) { J = fois(J, [2 * j - 1, 2 * j]); pas.push([2 * j - 1, 2 * j]); }
const c = fois(J, sim(k, a ** (2 * n - 1)));
return exo({
title: 'Récurrence sur une famille d\'intégrales', skill: 'Établir et utiliser une relation de récurrence',
statement: r`Pour $n \ge 1$, on pose $J_n = \int_{0}^{+\infty} \frac{1}{(1 + u^2)^n}\, du$. On écrit $I = \int_{0}^{+\infty} \frac{${k}}{(t^2 + ${a * a})^${n}}\, dt$ sous la forme $I = c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: a === 1 ? r`Intègre $J_n$ par parties, en écrivant la fonction comme $1 \times \frac{1}{(1 + u^2)^n}$.` : r`Ramène-toi d'abord à $J_${n}$ avec $t = ${a}u$, puis intègre $J_n$ par parties.`, hint2: r`On trouve $J_{n+1} = \frac{2n - 1}{2n}\,J_n$, avec $J_1 = \frac{\pi}{2}$.`,
solution: r`**Récurrence.** Par parties, $J_n = \left[\frac{u}{(1 + u^2)^n}\right]_0^{+\infty} + 2n\int_0^{+\infty} \frac{u^2}{(1 + u^2)^{n+1}}\, du$. Le crochet est nul. Avec $u^2 = (1 + u^2) - 1$, on obtient $J_n = 2n(J_n - J_{n+1})$, donc $J_{n+1} = \frac{2n - 1}{2n}\,J_n$.

**Valeur de $J_${n}$.** $J_1 = \frac{\pi}{2}$, puis $J_${n} = ${pas.reverse().map((x) => ff(...x)).join(r` \times `)} \times \frac{\pi}{2} = ${pis(J)}$.

**Retour à $I$.** ${a === 1 ? '' : r`Avec $t = ${a}u$, $dt = ${a}\, du$ et $(t^2 + ${a * a})^${n} = ${a}^{${2 * n}}(1 + u^2)^${n}$. Donc $I = \frac{${k}}{${a}^${2 * n - 1}}\,J_${n}$. `}On trouve $c = ${a === 1 && k === 1 ? '' : r`${ff(k, a ** (2 * n - 1))} \times ${fq(J)} = `}${fq(c)}$.`
});
};
const ingInverse = () => {
const a = rnd(2, 9), k = rnd(1, 9), c = sim(k, 2 * a);
return exo({
title: 'Utiliser un changement de variable qui inverse', skill: 'Exploiter une symétrie cachée par $u \\mapsto \\frac{a^2}{u}$',
statement: r`L'intégrale $I = \int_{0}^{+\infty} \frac{${co(k)}\ln(t)}{t^2 + ${a * a}}\, dt$ converge et s'écrit $I = c\,\pi\ln(${a})$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Pose $t = \frac{${a * a}}{u}$ : que devient l'intégrale ?`, hint2: r`Tu dois trouver $I = 2 \times \int_0^{+\infty} \frac{${co(k)}\ln(${a})}{u^2 + ${a * a}}\, du - I$.`,
solution: r`**Changement de variable.** $t = \frac{${a * a}}{u}$ est une bijection de $]0 ; +\infty[$ sur lui-même, avec $dt = -\frac{${a * a}}{u^2}\, du$. On obtient
$$I = \int_0^{+\infty} \frac{${k === 1 ? r`2\ln(${a}) - \ln(u)` : r`${k}\big(2\ln(${a}) - \ln(u)\big)`}}{u^2 + ${a * a}}\, du = 2\ln(${a})\int_0^{+\infty} \frac{${k}}{u^2 + ${a * a}}\, du - I.$$

**Conclusion.** Donc $I = \ln(${a})\int_0^{+\infty} \frac{${k}}{u^2 + ${a * a}}\, du = \ln(${a}) \times ${pis(c)}$, et $c = ${fq(c)}$.

**Convergence.** En $0$, la fonction se comporte comme $\ln(t)$ ; en $+\infty$, elle est négligeable devant $\frac{1}{t^{3/2}}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-ING'(tier) {
return tire(tier, {
1: [ingReperer, ingArctan, ingAire, ingBorne],
2: [ingIPP, ingZero, ingElements, ingAmorti],
3: [ingChangement, ingExposants, ingSemi, ingErreur, ingManque, ingJuger, ingOrdre],
4: [ingConstante, ingReste, ingWallis, ingInverse, ingOrdre]
});
}
});
const domaine = (S, label, extra = null) => {
const xs = S.map((p) => p[0]), ys = S.map((p) => p[1]), P = plan(Math.min(0, ...xs) - 1, Math.max(0, ...xs) + 1, Math.min(0, ...ys) - 1, Math.max(0, ...ys) + 1, 34), M = S.map(([x, y]) => [P.X(x), P.Y(y)]);
return svg(P.w, P.h, label, P.body + aire(M) + trace(M.concat([M[0]])) + M.map(([x, y]) => dot(x, y, BLUE)).join('') + (extra ? extra(P) : ''));
};
const somme = (l) => l.reduce((a, b) => a + b, 0);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-ING"] = "9b4ae3";
