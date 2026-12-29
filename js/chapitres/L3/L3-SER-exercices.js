// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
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
const pw = (x, k) => (k === 1 ? x : `${x}^{${k}}`);
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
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
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const module2 = (a, b) => `\\sqrt{${par(a)}^2 + ${par(b)}^2}`;
const serEncadrer = () => {
const tri = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13], [8, 15, 17]], signe = () => pick([1, -1]);
const complexe = () => { const [a, b, m] = pick(tri); return [a * signe(), b * signe(), m]; }, simple = () => { const m = rnd(1, 16) * signe(); return Math.random() < 0.5 ? [m, 0, Math.abs(m)] : [0, m, Math.abs(m)]; };
let u, v; do { u = Math.random() < 0.6 ? complexe() : simple(); v = Math.random() < 0.6 ? complexe() : simple(); } while (u[2] >= v[2] || (!(u[0] && u[1]) && !(v[0] && v[1])));
const mod = (w) => (w[0] && w[1] ? r`${module2(w[0], w[1])} = ${w[2]}` : w[2]);
return exo({
title: 'Encadrer un rayon de convergence', skill: 'Utiliser les trois zones du plan',
statement: r`Une série entière $\sum a_n z^n$ converge en $z = ${cx(u[0], u[1])}$ et diverge en $z = ${cx(v[0], v[1])}$.

Soit $R$ son rayon de convergence. **Donner le meilleur encadrement $m \le R \le M$ que l'on peut en déduire.**

*Écrire le couple (m ; M).*`,
answer: rep([u[2], v[2]]), placeholder: '(m ; M)',
hint1: r`Place ces deux nombres par rapport au disque de convergence : que dit la convergence en un point ? et la divergence ?`, hint2: r`Seul le module compte. Si $|z| > R$, la série diverge ; si $|z| < R$, elle converge.`,
solution: r`• $|${cx(u[0], u[1])}| = ${mod(u)}$. Si $R$ était strictement plus petit que $${u[2]}$, la série divergerait en ce point. Donc $R \ge ${u[2]}$.

• $|${cx(v[0], v[1])}| = ${mod(v)}$. Si $R$ était strictement plus grand que $${v[2]}$, la série convergerait en ce point. Donc $R \le ${v[2]}$.

Ainsi $${u[2]} \le R \le ${v[2]}$. On ne peut pas faire mieux : chacun de ces deux points peut être exactement sur le bord du disque, où tout peut arriver.`
});
};
const serDerivee = () => {
const p = rnd(1, 3), n = p + rnd(1, 5 - p), k = rnd(-3, 3, [0, 1]), c = rnd(1, 4), ex = Math.random() < 0.5, m = n - p, co = c * k ** m;
const f = ex ? `${lin([c], [pw('x', p)])}\\,e^{${lin([k], ['x'])}}` : r`\dfrac{${lin([c], [pw('x', p)])}}{${lin([1, -k], ['', 'x'])}}`;
const an = ex ? ff(co, fact(m)) : `${co}`, val = ex ? fact(n) / fact(m) * co : fact(n) * co;
return exo({
title: 'Dérivée n-ième en 0 lue sur une série', skill: 'Relier coefficient et dérivée en 0',
statement: r`Soit $f(x) = ${f}$.

**Sans dériver $f$, calculer $f^{(${n})}(0)$.**`,
answer: String(val), placeholder: 'Un entier',
hint1: r`Développe $f$ en série entière à partir d'un développement usuel. Quel est le coefficient de $x^{${n}}$ ?`, hint2: r`$f^{(n)}(0) = n! \times a_n$, où $a_n$ est le coefficient de $x^n$.`,
solution: r`${ex ? r`$e^{${lin([k], ['x'])}} = \displaystyle\sum_{j \ge 0} \dfrac{${k < 0 ? `(${k})` : k}^j}{j!}x^j$` : r`$\dfrac{1}{${lin([1, -k], ['', 'x'])}} = \displaystyle\sum_{j \ge 0} ${k < 0 ? `(${k})` : k}^jx^j$ pour $|x| < ${ff(1, Math.abs(k))}$`}. On multiplie par $${lin([c], [pw('x', p)])}$ : le terme en $x^{${n}}$ vient de $j = ${m}$.

Son coefficient est $a_{${n}} = ${c === 1 ? '' : `${c} \\times `}${ex ? m === 1 ? par(k) : r`\dfrac{${par(k)}^{${m}}}{${m}!}` : m === 1 ? par(k) : `${par(k)}^{${m}}`} = ${an}$.

Par unicité du développement, $a_{${n}} = \dfrac{f^{(${n})}(0)}{${n}!}$. Donc $f^{(${n})}(0) = ${fact(n)} \times ${co < 0 ? r`\left(${an}\right)` : an} = ${val}$.`
});
};
const serProduit = () => {
const a = rnd(-4, 4, [0]), b = rnd(-3, 3, [0]), num = a * a + 2 * a * b + 2 * b * b;
return exo({
title: 'Produit de Cauchy : coefficient de degré 2', skill: 'Calculer un coefficient d\'un produit de Cauchy',
statement: r`Au voisinage de $0$, on écrit $\dfrac{e^{${lin([a], ['x'])}}}{${lin([1, -b], ['', 'x'])}} = \displaystyle\sum_{n \ge 0} c_n x^n$.

**Calculer $c_2$.**

${REEL}`,
answer: qa(num, 2), placeholder: 'Ex. : 5/2',
hint1: r`Écris les trois premiers termes du développement de $e^{${lin([a], ['x'])}}$ et de $\dfrac{1}{${lin([1, -b], ['', 'x'])}}$.`, hint2: r`$c_2 = a_0b_2 + a_1b_1 + a_2b_0$ : on regroupe tous les produits de degré $2$.`,
solution: r`$e^{${lin([a], ['x'])}} = 1 ${lin([a], ['x']).startsWith('-') ? '- ' + lin([-a], ['x']) : '+ ' + lin([a], ['x'])} + ${ff(a * a, 2)}x^2 + \dots$

$\dfrac{1}{${lin([1, -b], ['', 'x'])}} = 1 ${b < 0 ? '- ' + lin([-b], ['x']) : '+ ' + lin([b], ['x'])} + ${lin([b * b], ['x^2'])} + \dots$ pour $|x| < ${ff(1, Math.abs(b))}$.

On regroupe les termes de degré $2$ :
$$c_2 = 1 \times ${b * b} + ${par(a)} \times ${par(b)} + ${ff(a * a, 2)} \times 1 = ${ff(num, 2)}.$$`
});
};
const serFactorielles = () => {
const k = rnd(2, 9), inv = Math.random() < 0.5;
const [a, L, rap, extra] = pick([
[r`\dfrac{(n!)^2}{(2n)!}`, [1, 4], r`\dfrac{(n + 1)^2}{(2n + 2)(2n + 1)}`, r`le quotient des termes de plus haut degré est $\dfrac{n^2}{4n^2}$`],
[r`\dfrac{n!\,(2n)!}{(3n)!}`, [4, 27], r`\dfrac{(n + 1)(2n + 2)(2n + 1)}{(3n + 3)(3n + 2)(3n + 1)}`, r`le quotient des termes de plus haut degré est $\dfrac{4n^3}{27n^3}$`],
[r`\dfrac{(n!)^3}{(3n)!}`, [1, 27], r`\dfrac{(n + 1)^3}{(3n + 3)(3n + 2)(3n + 1)}`, r`le quotient des termes de plus haut degré est $\dfrac{n^3}{27n^3}$`],
[r`\dfrac{(4n)!}{((2n)!)^2}`, [16, 1], r`\dfrac{(4n + 4)(4n + 3)(4n + 2)(4n + 1)}{\big((2n + 2)(2n + 1)\big)^2}`, r`le quotient des termes de plus haut degré est $\dfrac{256n^4}{16n^4}$`]
]);
const l = inv ? [L[0], L[1] * k] : [L[0] * k, L[1]], g = pgcd(...l), [p, q] = [l[0] / g, l[1] / g];
return exo({
title: 'Rayon d\'une série à factorielles', skill: 'Appliquer la règle de d\'Alembert avec des factorielles',
statement: r`Déterminer le rayon de convergence de la série entière $\displaystyle\sum_{n \ge 0} ${inv ? r`\dfrac{1}{${k}^n} \times ${a}` : `${k}^n \\times ${a}`}\,z^n$.

${REEL}`,
answer: qa(q, p), placeholder: 'Ex. : 27/4',
hint1: r`Les coefficients contiennent des factorielles : quelle règle les simplifie bien ?`, hint2: r`$(2n + 2)! = (2n + 2)(2n + 1)\,(2n)!$. Écris ainsi $\dfrac{a_{n+1}}{a_n}$, puis cherche sa limite.`,
solution: r`Tous les coefficients sont non nuls. On simplifie les factorielles :
$$\frac{a_{n+1}}{a_n} = ${inv ? r`\frac{1}{${k}}` : k} \times ${rap}.$$

Pour la seconde fraction, ${extra} : elle tend vers $${ff(...L)}$. Donc $\left|\dfrac{a_{n+1}}{a_n}\right| \to \ell = ${ff(p, q)}$.

D'après la règle de d'Alembert, $R = \dfrac{1}{\ell} = ${ff(q, p)}$.`
});
};
const serPoles = () => {
let c, z, d;
do {
c = rnd(-3, 3); z = [[rnd(-4, 4), rnd(1, 4)], Math.random() < 0.5 ? [rnd(-4, 4), rnd(1, 4)] : [rnd(-4, 4), 0]];
d = z.map(([a, b]) => (a - c) ** 2 + b * b);
} while (d[0] === d[1] || Math.min(...d) < 1);
const liste = z.flatMap(([a, b]) => (b ? [[a, b], [a, -b]] : [[a, 0]])), R2min = Math.min(...d), k = d.indexOf(R2min), P = plan(-5, 5, -5, 5, 28);
const croix = ([a, b]) => L(P.X(a) - 6, P.Y(b) - 6, P.X(a) + 6, P.Y(b) + 6, { c: RED, w: 3 }) + L(P.X(a) - 6, P.Y(b) + 6, P.X(a) + 6, P.Y(b) - 6, { c: RED, w: 3 });
const fig = svg(P.w, P.h, `Plan complexe, quadrillage d'unité 1, axe réel horizontal. Croix rouges aux points ${points(liste)}. Point bleu, centre du développement, au point (${c}, 0).`, P.body + liste.map(croix).join('') + dot(P.X(c), P.Y(0), BLUE, 5));
return exo({
title: 'Rayon lu dans le plan complexe', skill: 'Relier le rayon à la singularité la plus proche',
statement: r`$f$ est une fraction rationnelle, écrite sous forme irréductible. Les croix rouges marquent tous ses pôles dans le plan complexe. On développe $f$ en série entière autour du point bleu $x_0 = ${c}$ :
$$f(x) = \sum_{n \ge 0} a_n${c ? `(x ${pm(-c)})` : 'x'}^n.$$${fig}**Quel est le carré $R^2$ du rayon de convergence de cette série ?**`,
answer: String(R2min), placeholder: 'Un entier',
hint1: r`Imagine un disque centré au point bleu, que l'on agrandit. Qu'est-ce qui l'arrête ?`, hint2: r`$f$ est holomorphe sur le plus grand disque ouvert centré en $x_0$ qui ne contient aucun pôle. Son rayon est la distance de $x_0$ au pôle le plus proche.`,
solution: r`$f$ est holomorphe partout sauf aux pôles. Son développement en $x_0$ converge donc sur le plus grand disque ouvert sans pôle, et pas au-delà, car $|f|$ tend vers $+\infty$ en un pôle.

Distances au carré entre $x_0 = ${c}$ et les pôles : ${z.map(([a, b], i) => r`$${d[i]}$ pour $${b ? cx(a, b).replace(/(.*)([+-]) (.*)/, (m, x, s, y) => `${x}\\pm ${y}`).replace(/^(\d*i)$/, '\\pm $1') : a}$`).join(', ')}.

La plus petite est $R^2 = ${R2min}$${Number.isInteger(Math.sqrt(R2min)) ? `, soit $R = ${Math.sqrt(R2min)}$` : r`, soit $R = \sqrt{${R2min}}$`}.${z[k][1] ? r` Le pôle responsable n'est pas réel : sur $\mathbb{R}$ seul, on ne le verrait pas.` : ''}`
});
};
const serBord = () => {
const k = rnd(2, 7), s = pick([1, -1]), den = [[0, ''], [0.5, r`\sqrt{n}`], [1, 'n'], [1.5, r`n\sqrt{n}`], [2, 'n^2'], [3, 'n^3']];
let l; const conv = ([e, a]) => (s * e > 0 ? a > 1 : a > 0);
do { l = melange(den.flatMap(([a, t]) => [[1, a, t], [-1, a, t]])).slice(0, 4); } while (!l.some(conv) || l.every(conv));
const nomA = (a) => (a === 0.5 ? r`\frac{1}{2}` : a === 1.5 ? r`\frac{3}{2}` : a);
return G._multiQuestion({
titre: 'Convergence en un point du bord', competence: 'Étudier une série entière sur le bord du disque',
sujet: r`Ces quatre séries entières ont toutes pour rayon de convergence $${k}$. On se place au point $z = ${s * k}$, sur le bord du disque. Une proposition est juste si la série converge en ce point.`,
indice: r`Remplace $z$ par $${s * k}$ dans chaque série : que reste-t-il ?`, indice2: r`Si les signes sont constants, c'est une série de Riemann. S'ils alternent, pense au critère des séries alternées, et vérifie que le terme général tend vers $0$.`,
propositions: l.map((x) => {
const [e, a, t] = x, alt = s * e < 0, v = conv(x), reste = t ? r`\dfrac{${alt ? '(-1)^n' : '1'}}{${t}}` : alt ? '(-1)^n' : '1';
return propo(r`$\displaystyle\sum_{n \ge 1} \dfrac{${e < 0 ? '(-1)^n' : ''}z^n}{${t ? t + r`\,` : ''}${k}^n}$`, v, r`En $z = ${s * k}$, le terme général est $${reste}$. ${a === 0 ? 'Il ne tend pas vers $0$ : la série diverge grossièrement.' : alt ? r`Sa valeur absolue décroît vers $0$ : la série alternée converge.` : r`C'est une série de Riemann d'exposant $${nomA(a)}$ : elle ${v ? 'converge' : 'diverge'}.`}`);
})
});
};
const serEdo = () => {
let a, b, A, B, pair, c2, v;
do { a = rnd(-3, 3, [0]); b = rnd(-6, 6, [0]); A = rnd(-3, 4, [0]); B = rnd(-3, 4, [0]); pair = Math.random() < 0.5; c2 = pair ? [b * A, 2] : [(a + b) * B, 6]; v = pair ? [(2 * a + b) * b * A, 24] : [(3 * a + b) * (a + b) * B, 120]; } while (!v[0]);
const n = pair ? 4 : 5;
return exo({
title: 'Équation différentielle d\'ordre 2 : relation de récurrence', skill: 'Résoudre une équation différentielle par série entière',
statement: r`On cherche la solution sur $\mathbb{R}$ de $y'' = ${lin([a, b], ["xy'", 'y'])}$ telle que $y(0) = ${A}$ et $y'(0) = ${B}$, sous la forme $y(x) = \displaystyle\sum_{n \ge 0} c_n x^n$.

**Calculer $c_{${n}}$.**

${REEL}`,
answer: qa(...v), placeholder: 'Ex. : -3/8',
hint1: r`Écris $y'$ et $y''$ comme séries entières, puis identifie le coefficient de $x^n$ dans les deux membres.`, hint2: r`$y'' = \displaystyle\sum_{n \ge 0} (n + 2)(n + 1)c_{n+2}x^n$ et $xy' = \displaystyle\sum_{n \ge 0} n\,c_nx^n$.`,
solution: r`On identifie les coefficients de $x^n$ : pour tout $n \ge 0$,
$$(n + 2)(n + 1)c_{n+2} = (${lin([a, b], ['n', ''])})\,c_n.$$

Les conditions initiales donnent $c_0 = ${A}$ et $c_1 = ${B}$.

${pair ? r`• $n = 0$ : $2c_2 = ${b} \times ${par(A)}$, donc $c_2 = ${ff(...c2)}$.

• $n = 2$ : $12c_4 = ${2 * a + b} \times ${pf(...c2)}$, donc $c_4 = ${ff(...v)}$.` : r`• $n = 1$ : $6c_3 = ${a + b} \times ${par(B)}$, donc $c_3 = ${ff(...c2)}$.

• $n = 3$ : $20c_5 = ${3 * a + b} \times ${pf(...c2)}$, donc $c_5 = ${ff(...v)}$.`}

La relation relie $c_{n+2}$ à $c_n$ seulement. Le facteur $\dfrac{${lin([a, b], ['n', ''])}}{(n + 2)(n + 1)}$ qui fait passer de l'un à l'autre tend vers $0$, donc le rayon est infini : la série est bien solution sur $\mathbb{R}$.`
});
};
const serAutre = () => {
const x0 = rnd(-4, 5, [0]), e = rnd(-4, 4, [0]), a = x0 + e, c = rnd(1, 6), h = `x ${pm(-x0)}`;
if (!a) return serAutre();
return exo({
title: 'Développer autour d\'un autre point', skill: 'Changer le centre d\'un développement en série entière',
statement: r`Soit $f(x) = \dfrac{${c}}{${lin([a, -1], ['', 'x'])}}$. Autour de $x_0 = ${x0}$, on écrit $f(x) = \displaystyle\sum_{n \ge 0} a_n(${h})^n$.

**Donner le couple $(R ; a_2)$, où $R$ est le rayon de convergence de cette série.**

*Écrire les fractions sous forme irréductible.*`,
answer: rep([Math.abs(e), qa(c, e ** 3)]), placeholder: '(R ; a₂)',
hint1: r`Pose $h = ${h}$ et écris le dénominateur en fonction de $h$.`, hint2: r`Mets le terme constant en facteur pour faire apparaître $\dfrac{1}{1 - q}$ avec $q$ proportionnel à $h$.`,
solution: r`On pose $x = ${x0} + h$. Alors $${lin([a, -1], ['', 'x'])} = ${lin([e, -1], ['', 'h'])}$, d'où
$$f(x) = \dfrac{${c}}{${lin([e, -1], ['', 'h'])}} = ${ff(c, e)} \times \dfrac{1}{1 - \frac{h}{${e}}} = \sum_{n \ge 0} \dfrac{${c}}{${par(e)}^{n+1}}\,h^n.$$

Cette série géométrique converge si et seulement si $\left|\dfrac{h}{${e}}\right| < 1$, donc $R = ${Math.abs(e)}$. C'est la distance de $x_0$ au point $${a}$, où $f$ n'est pas définie.

Pour $n = 2$ : $a_2 = \dfrac{${c}}{${par(e)}^3} = ${ff(c, e ** 3)}$.`
});
};
const serCauchyRiemann = () => {
const p = rnd(-5, 5), q = rnd(-5, 5, p ? [] : [0]), s = rnd(-4, 5, [0]);
return exo({
title: 'Conditions de Cauchy-Riemann : partie imaginaire', skill: 'Retrouver une fonction holomorphe à partir de sa partie réelle',
statement: r`Une fonction $f$, holomorphe sur $\mathbb{C}$, a pour partie réelle $P(x, y) = ${lin([p, -2 * q, -p, s], ['x^2', 'xy', 'y^2', 'x'])}$. Sa partie imaginaire est de la forme
$$Q(x, y) = m\,x^2 + n\,xy - m\,y^2 ${pm(s).replace(/ 1$/, ' ')}y.$$

**Donner le couple $(m ; n)$.**`,
answer: rep([q, 2 * p]), placeholder: '(m ; n)',
hint1: r`Écris les deux conditions de Cauchy-Riemann et calcule les dérivées partielles de $P$ et de $Q$.`, hint2: r`$\dfrac{\partial P}{\partial x} = \dfrac{\partial Q}{\partial y}$ et $\dfrac{\partial P}{\partial y} = -\dfrac{\partial Q}{\partial x}$, pour tous $x$ et $y$.`,
solution: r`$\dfrac{\partial P}{\partial x} = ${lin([2 * p, -2 * q, s], ['x', 'y', ''])}$ et $\dfrac{\partial Q}{\partial y} = nx - 2my ${pm(s)}$. En identifiant : $n = ${2 * p}$ et $m = ${q}$.

La seconde condition le confirme : $\dfrac{\partial P}{\partial y} = ${lin([-2 * q, -2 * p], ['x', 'y'])}$ et $-\dfrac{\partial Q}{\partial x} = -2mx - ny$.

Donc $(m ; n) = (${q} ; ${2 * p})$.

**Contrôle.** $f(z) = (${cx(p, q)})z^2 ${s < 0 ? '- ' + lin([-s], ['z']) : '+ ' + lin([s], ['z'])}$, à une constante imaginaire près.`
});
};
const serJuger = () => juger({
titre: 'Rayon et bord : juger des affirmations', competence: 'Raisonner sur le disque de convergence',
sujet: r`$\sum a_n z^n$ et $\sum b_n z^n$ sont deux séries entières, de rayons $R_a$ et $R_b$.`,
indice: r`Teste chaque affirmation avec $\sum z^n$, $\sum \frac{z^n}{n}$ et une série qui n'a que des termes de degré pair.`,
vrai: [
propo(r`$\sum n^2a_n z^n$ a pour rayon $R_a$.`, 1, r`Multiplier les coefficients par un polynôme non nul en $n$ ne change pas le rayon.`),
propo(r`Si $\sum a_n 2^n$ converge, alors $\sum a_n(-1)^n$ converge absolument.`, 1, r`La convergence en $2$ donne $R_a \ge 2$, et $|-1| = 1 < 2$.`),
propo(r`Si $|a_n| \le 5$ pour tout $n$, alors $R_a \ge 1$.`, 1, r`La suite $(a_n \times 1^n)$ est bornée, donc $1$ appartient à l'ensemble dont $R_a$ est la borne supérieure.`),
propo(r`Si $R_a < R_b$, alors $\sum (a_n + b_n)z^n$ a pour rayon $R_a$.`, 1, r`Pour $R_a < |z| < R_b$, une série diverge et l'autre converge : la somme diverge. Le rayon est donc exactement $R_a$.`),
propo(r`Le développement en $0$ de $\frac{1}{1 + x^2}$ a pour rayon $1$, bien que cette fonction soit $\mathcal{C}^\infty$ sur $\mathbb{R}$.`, 1, r`$\sum (-1)^n x^{2n}$ a pour rayon $1$ : les pôles complexes $\pm i$ sont à la distance $1$ de $0$.`),
propo(r`Si $a_n = \frac{f^{(n)}(0)}{n!}$ et si $f$ est la somme de $\sum b_n x^n$ sur $]-1 ; 1[$, alors $a_n = b_n$ pour tout $n$.`, 1, r`Une fonction développable en série entière n'a qu'un seul développement : sa série de Taylor.`)
],
faux: [
propo(r`Si $0 < R_a < +\infty$, alors $\sum a_n z^n$ converge en au moins un point du cercle $|z| = R_a$.`, 0, r`$\sum z^n$ diverge en tout point du cercle $|z| = 1$.`),
propo(r`Si $\sum a_n 3^n$ converge, alors $\sum a_n(-3)^n$ converge.`, 0, r`Avec $a_n = \frac{(-1)^n}{n\,3^n}$, la série converge en $3$ (série alternée) et diverge en $-3$ (série harmonique).`),
propo(r`Toute fonction $\mathcal{C}^\infty$ sur $\mathbb{R}$ est développable en série entière en $0$.`, 0, r`$e^{-1/x^2}$, prolongée par $0$ en $0$, a une série de Taylor nulle sans être nulle près de $0$.`),
propo(r`Si $R_a = 1$ et si $\sum a_n x^n$ a une limite finie quand $x \to 1^-$, alors $\sum a_n$ converge.`, 0, r`$\sum (-1)^n x^n = \frac{1}{1 + x} \to \frac{1}{2}$, mais $\sum (-1)^n$ diverge : la réciproque du théorème radial d'Abel est fausse.`),
propo(r`$\sum a_n z^{2n}$ a pour rayon $R_a$.`, 0, r`On pose $u = z^2$ : la série converge pour $|z|^2 < R_a$, donc le rayon est $\sqrt{R_a}$.`),
propo(r`Si $R_a = R_b$, alors $\sum (a_n + b_n)z^n$ a pour rayon $R_a$.`, 0, r`Avec $b_n = -a_n$, la somme est la série nulle, de rayon $+\infty$.`)
]
});
const serOrdre = () => pick([
() => preuve('lemme d\'Abel', r`Soit $z_0 \neq 0$ tel que la suite $(a_n z_0^n)$ soit bornée, et $0 \le \rho < |z_0|$. On veut montrer que $\sum a_n z^n$ converge normalement sur le disque fermé de centre $0$ et de rayon $\rho$.`, [
r`Par hypothèse, il existe $M$ tel que $|a_n|\,|z_0|^n \le M$ pour tout $n$.`,
r`Avec ce nombre $M$, soit $z$ tel que $|z| \le \rho$. On fait apparaître $z_0$ : $|a_n z^n| = |a_n|\,|z_0|^n \times \left(\dfrac{|z|}{|z_0|}\right)^n \le M\left(\dfrac{|z|}{|z_0|}\right)^n$.`,
r`Ce majorant est lui-même au plus $M\,q^n$, où $q = \dfrac{\rho}{|z_0|}$ ne dépend pas de $z$.`,
r`Comme $0 \le q < 1$, la série géométrique $\sum M\,q^n$ converge.`,
r`Le terme général est majoré, indépendamment de $z$, par celui de cette série convergente : la convergence est normale sur le disque.`
], r`une simple borne en un point donne une convergence géométrique dans tout disque strictement plus petit.`),
() => preuve('principe des zéros isolés en 0', r`Soit $f(x) = \sum a_n x^n$ sur $]-R ; R[$, avec $f(0) = 0$ et des coefficients non tous nuls. On veut montrer que $f$ ne s'annule qu'en $0$ sur un petit intervalle centré en $0$.`, [
r`Les coefficients ne sont pas tous nuls : soit $p$ le plus petit indice tel que $a_p \neq 0$.`,
r`Tous les termes d'indice inférieur à $p$ sont nuls, donc on peut factoriser : $f(x) = x^p g(x)$, avec $g(x) = \sum_{n \ge 0} a_{n+p}x^n$.`,
r`Cette fonction $g$ est la somme d'une série entière de même rayon : elle est continue en $0$, et $g(0) = a_p \neq 0$.`,
r`Par continuité, il existe donc $\eta > 0$ tel que $g(x) \neq 0$ pour $|x| < \eta$.`,
r`Pour $0 < |x| < \eta$, on a alors $x^p \neq 0$ et $g(x) \neq 0$, donc $f(x) \neq 0$.`
], r`le premier coefficient non nul commande le comportement près de $0$, comme pour un développement limité.`),
() => preuve('la série dérivée a le même rayon', r`Soit $R > 0$ le rayon de $\sum a_n z^n$. On veut montrer que $\sum n a_n z^{n}$ converge absolument pour tout $z$ tel que $|z| < R$.`, [
r`Soit $z$ tel que $|z| < R$. On choisit un réel $\rho$ tel que $|z| < \rho < R$.`,
r`Comme $\rho < R$, la suite $(a_n\rho^n)$ est bornée : il existe $M$ tel que $|a_n|\rho^n \le M$ pour tout $n$.`,
r`Avec cette borne, $|n a_n z^n| = |a_n|\rho^n \times n\left(\dfrac{|z|}{\rho}\right)^n \le M\,n\,q^n$, où $q = \dfrac{|z|}{\rho}$.`,
r`Or ce nombre $q$ vérifie $0 \le q < 1$, donc $\sum n\,q^n$ converge, par exemple avec la règle de d'Alembert.`,
r`Par comparaison avec $\sum M\,n\,q^n$, la série $\sum n a_n z^n$ converge absolument.`
], r`le facteur $n$ est absorbé par la petite marge laissée entre $|z|$ et $\rho$.`)
])();
const serPolynome = () => {
let a, b, c; do { a = rnd(0, 3); b = rnd(-4, 4); c = rnd(-3, 5); } while (!a && !b);
const k = rnd(2, 5), s = pick([1, 1, -1]), d = k - s;
const num = 2 * a * k + (a + b) * s * k * d + c * k * d * d, den = d ** 3, x = ff(s, k), P = lin([a, b, c], ['n^2', 'n', '']);
return exo({
title: 'Somme à coefficients polynomiaux', skill: 'Décomposer un polynôme pour sommer une série',
statement: r`Calculer $S = \displaystyle\sum_{n \ge 0} \dfrac{${s < 0 ? '(-1)^n' : ''}${[a, b, c].filter(Boolean).length > 1 || P[0] === '-' ? `(${P})` : P}}{${k}^n}$.

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 27/4',
hint1: r`C'est la valeur en $x = ${x}$ de $\displaystyle\sum (${P})x^n$. ${a ? 'Écris $n^2 = n(n - 1) + n$ : quelles dérivées reconnais-tu ?' : 'Quelle dérivée reconnais-tu ?'}`, hint2: r`Pour $|x| < 1$ : $\sum nx^n = \dfrac{x}{(1 - x)^2}$${a ? r` et $\sum n(n - 1)x^n = \dfrac{2x^2}{(1 - x)^3}$` : ''}.`,
solution: r`Le rayon est $1$ et $|x| < 1$ pour $x = ${x}$ : tout converge, et on dérive terme à terme $\sum x^n = \dfrac{1}{1 - x}$.

${a ? r`On écrit $${P} = ${lin([a, a + b, c], ['n(n - 1)', 'n', ''])}$. Pour $x = ${x}$ :

• $\displaystyle\sum n(n - 1)x^n = \dfrac{2x^2}{(1 - x)^3} = ${ff(2 * k, d ** 3)}$ ;

` : r`Pour $x = ${x}$ :

`}• $\displaystyle\sum nx^n = \dfrac{x}{(1 - x)^2} = ${ff(s * k, d * d)}$ ;

• $\displaystyle\sum x^n = \dfrac{1}{1 - x} = ${ff(k, d)}$.

On additionne avec les coefficients ${a ? `$${a}$, ` : ''}$${a + b}$ et $${c}$ : $S = ${ff(num, den)}$.`
});
};
const serRecurrence = () => {
let r1, r2, u0, u1, k; do { r1 = rnd(-3, 4, [0]); r2 = rnd(-3, 4, [0]); u0 = rnd(0, 4); u1 = rnd(-3, 5); k = Math.max(Math.abs(r1), Math.abs(r2)) + rnd(1, 3); } while (r1 === r2 || r1 === -r2 || u1 === r1 * u0 || u1 === r2 * u0);
const a = r1 + r2, b = -r1 * r2, N = k * (u0 * k + u1 - a * u0), D = k * k - a * k - b, R = Math.max(Math.abs(r1), Math.abs(r2));
return exo({
title: 'Série génératrice d\'une suite récurrente', skill: 'Traduire une récurrence par une équation sur la somme',
statement: r`Soit $(u_n)$ la suite telle que $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_{n+2} = ${lin([a, b], ['u_{n+1}', 'u_n'])}$ pour tout $n \ge 0$. On pose $f(x) = \displaystyle\sum_{n \ge 0} u_n x^n$, dont on admet que le rayon est $${ff(1, R)}$.

**Calculer $\displaystyle\sum_{n \ge 0} \dfrac{u_n}{${k}^n}$.**

${REEL}`,
answer: qa(N, D), placeholder: 'Ex. : 9/2',
hint1: r`Multiplie la relation de récurrence par $x^{n+2}$, puis additionne pour tous les $n \ge 0$.`, hint2: r`$\displaystyle\sum_{n \ge 0} u_{n+2}x^{n+2} = f(x) - u_0 - x\,u_1$ et $\displaystyle\sum_{n \ge 0} u_{n+1}x^{n+2} = x\,(f(x) - u_0)$.`,
solution: r`On multiplie la relation par $x^{n+2}$ et on additionne :
$$f(x) - u_0 - x\,u_1 = ${lin([a, b], ['x\\,(f(x) - u_0)', 'x^2f(x)'])}.$$

On isole $f(x)$ : $\left(${lin([1, -a, -b], ['', 'x', 'x^2'])}\right)f(x) = ${lin([u0, u1 - a * u0], ['', 'x'])}$, donc
$$f(x) = \dfrac{${lin([u0, u1 - a * u0], ['', 'x'])}}{${lin([1, -a, -b], ['', 'x', 'x^2'])}}.$$

Le point $x = \dfrac{1}{${k}}$ est dans le disque de convergence, car $${ff(1, k)} < ${ff(1, R)}$. On remplace :
$$f\left(\tfrac{1}{${k}}\right) = ${ff(N, D)}.$$`
});
};
const serAbel = () => {
let p, q; do { p = rnd(0, 3); q = rnd(-3, 6); } while ((!p && !q) || 2 * q === 3 * p || q === 2 * p || q === p);
const A = q - p, B = 2 * p - q;
return exo({
title: 'Somme alternée avec le théorème radial d\'Abel', skill: 'Atteindre le bord du disque de convergence',
statement: r`On pose $S = \displaystyle\sum_{n \ge 0} (-1)^n\,\dfrac{${lin([p, q], ['n', ''])}}{(n + 1)(n + 2)}$.

On peut écrire $S = a\ln 2 + b$ avec $a$ et $b$ entiers. **Donner le couple $(a ; b)$.**`,
answer: rep([A - B, B]), placeholder: '(a ; b)',
hint1: r`Décompose la fraction en éléments simples, puis reconnais des séries liées à $\ln(1 + x)$ prises en $x = 1$.`, hint2: r`$\displaystyle\sum_{n \ge 0} \dfrac{(-1)^n}{n + 1} = \ln 2$ : le théorème radial d'Abel s'applique, car la série converge.`,
solution: r`**Décomposition.** $\dfrac{${lin([p, q], ['n', ''])}}{(n + 1)(n + 2)} = \dfrac{${A}}{n + 1} ${B < 0 ? '-' : '+'} \dfrac{${Math.abs(B)}}{n + 2}$.

**Au bord.** Pour $x \in \left[0 ; 1\right[$, $\ln(1 + x) = \displaystyle\sum_{n \ge 0} \dfrac{(-1)^n x^{n+1}}{n + 1}$. En $x = 1$, la série converge (série alternée). Le théorème radial d'Abel donne donc $\displaystyle\sum_{n \ge 0} \dfrac{(-1)^n}{n + 1} = \ln 2$.

En décalant l'indice, $\displaystyle\sum_{n \ge 0} \dfrac{(-1)^n}{n + 2} = 1 - \ln 2$.

**Conclusion.** Les deux séries convergent, donc on peut additionner : $S = ${lin([A], [r`\ln 2`])} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}(1 - \ln 2) = ${lin([A - B, B], [r`\ln 2`, ''])}$.

Donc $(a ; b) = (${A - B} ; ${B})$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-SER'(tier) {
return tire(tier, {
1: [serEncadrer, serDerivee, serProduit],
2: [serFactorielles, serPoles, serBord],
3: [serEdo, serAutre, serCauchyRiemann, serJuger, serOrdre],
4: [serPolynome, serRecurrence, serAbel, serOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-SER"] = "5b0c22";
