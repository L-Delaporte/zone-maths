// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_PRC(tier) {
const more = this._L23_more('L3PRC', tier);
if (more) return more;
const C = 'L3-PRC';
if (tier === 1) {
if (Math.random() < 0.55) {
const l = this.randInt(1, 8);
const le = l === 1 ? '' : l;
const which = this.randInt(0, 2);
if (which === 2) {
const t = this.randInt(1, 4);
return this.makeMcq(C, 1, 'Loi exponentielle : fonction de survie',
'Calculer $P(X > t)$ pour une loi exponentielle',
`Soit $X$ une variable aléatoire de loi exponentielle de paramètre $\\lambda = ${l}$. Calculer $P(X > ${t})$.`,
`$e^{-${l * t}}$`,
[`$1 - e^{-${l * t}}$`, `$e^{-${t}}$`, `$${l === 1 ? 2 : l}e^{-${l * t}}$`, `$e^{-${this.frac(t, l)}}$`, `$e^{-${l + t}}$`, `$1 - e^{-${t}}$`].filter((x) => x !== `$e^{-${l * t}}$`),
'La densité est $f(x) = \\lambda e^{-\\lambda x}$ sur $[0 ; +\\infty[$.',
'$P(X > t) = \\int_t^{+\\infty} \\lambda e^{-\\lambda x}\\,dx$.',
`$P(X > ${t}) = \\int_{${t}}^{+\\infty} ${le}e^{-${le}x}\\,dx = e^{-${l * t}}$.`);
}
if (which === 0) {
const m = this.randInt(1, 6);
const me = m === 1 ? '' : m;
const ans = this.frac(1, l + m);
return this.makeMcq(C, 1, 'Minimum de deux lois exponentielles indépendantes',
'Déterminer la loi du minimum de variables exponentielles indépendantes',
`Soient $X \\sim \\mathcal{E}(${l})$ et $Y \\sim \\mathcal{E}(${m})$ indépendantes, et $T = \\min(X, Y)$. Que vaut $E(T)$ ?`,
`$E(T) = ${ans}$`,
[this.frac(1, l * m), this.frac(l + m, l * m), this.frac(1, Math.min(l, m)), this.frac(1, 2 * (l + m)), this.frac(2, l + m)].filter((w) => w !== ans).map((w) => `$E(T) = ${w}$`),
'Calcule la fonction de survie $P(T > t)$ : l\'événement $\\{T > t\\}$ est l\'intersection de $\\{X > t\\}$ et $\\{Y > t\\}$, et tu peux utiliser l\'indépendance.',
`Pour $t \\geq 0$, $P(T > t) = P(X > t)\\,P(Y > t) = e^{-${le}t} \\times e^{-${me}t}$ : reconnais une loi usuelle.`,
`Pour $t \\geq 0$, par indépendance, $P(T > t) = P(X > t)\\,P(Y > t) = e^{-${le}t}\\,e^{-${me}t} = e^{-${l + m}t}$. Donc $T \\sim \\mathcal{E}(${l + m})$ et $E(T) = ${ans}$ (et non la somme ou le minimum des espérances).`);
}
const s = this.randInt(1, 4), t = this.randInt(1, 4);
const ans = `e^{-${l * t}}`;
return this.makeMcq(C, 1, 'Loi exponentielle : absence de mémoire',
'Utiliser la propriété d\'absence de mémoire',
`Soit $X$ une variable aléatoire de loi exponentielle de paramètre $\\lambda = ${l}$. Calculer la probabilité conditionnelle $P(X > ${s + t} \\mid X > ${s})$.`,
`$${ans}$`,
[[`e^{-${l * (s + t)}}`, `C'est $P(X > ${s + t})$ : la condition $X > ${s}$ n'a pas été prise en compte.`], [`e^{-${l * s}}`, `C'est $P(X > ${s})$, la probabilité de la condition : ce n'est pas elle qui est demandée.`], [`1 - e^{-${l * t}}`, `C'est la probabilité de l'événement contraire, $X \\leq ${s + t}$, sachant la même condition.`], [`e^{-${l * s * t}}`, 'Les deux durées ont été multipliées : dans un quotient d\'exponentielles, les exposants se soustraient.'], [`e^{-${t}}`, `Le paramètre $\\lambda = ${l}$ a été oublié dans l'exposant.`], ...(l === 1 && s === t && s < 3 ? [[`1 - e^{-${s + t}}`, `C'est $P(X \\leq ${s + t})$ : ni l'événement demandé, ni la condition.`]] : [])].filter(([w]) => w !== ans).map(([w, m]) => [`$${w}$`, m]),
`Écris la définition $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ et remarque que $\\{X > ${s + t}\\} \\subset \\{X > ${s}\\}$ ; utilise $P(X > u) = e^{-\\lambda u}$.`,
`$P(X > ${s + t} \\mid X > ${s}) = \\frac{P(X > ${s + t})}{P(X > ${s})} = \\frac{e^{-${l * (s + t)}}}{e^{-${l * s}}}$.`,
`Comme $\\{X > ${s + t}\\} \\subset \\{X > ${s}\\}$, $P(X > ${s + t} \\mid X > ${s}) = \\frac{e^{-${l * (s + t)}}}{e^{-${l * s}}} = e^{-${l * t}} = P(X > ${t})$ : la loi exponentielle est sans mémoire.`);
}
const a = this.randInt(-5, 4);
const b = a + this.randInt(1, 8);
const ans = this.frac(a * a + a * b + b * b, 3);
const P = (v) => (v < 0 ? `(${v})` : `${v}`);
const k = b - a === 1 ? '' : `${this.frac(1, b - a)} \\times `;
const raw = `\\frac{${b ** 3 - a ** 3}}{${3 * (b - a)}}`;
const step = raw === ans ? '' : ` = ${raw}`;
return this.makeMcq(C, 1, 'Loi uniforme continue : moment d\'ordre 2',
'Calculer un moment par la formule de transfert',
`Soit $X$ une variable aléatoire de loi uniforme sur $[${a} ; ${b}]$. Que vaut $E(X^2)$ ?`,
`$E(X^2) = ${ans}$`,
[this.frac((a + b) ** 2, 4), this.frac((b - a) ** 2, 12), this.frac(a * a + b * b, 2), this.frac(b ** 3 - a ** 3, 3), this.frac((b - a) ** 2, 3)].filter((w) => w !== ans).map((w) => `$E(X^2) = ${w}$`),
'Formule de transfert : $E(X^2) = \\int x^2 f(x)\\,dx$, où $f$ est la densité de $X$ (constante sur le segment, nulle ailleurs).',
`Ici $f = ${this.frac(1, b - a)}$ sur $[${a} ; ${b}]$, donc $E(X^2) = ${k}\\int_{${a}}^{${b}} x^2\\,dx = ${k}\\frac{${P(b)}^3 - ${P(a)}^3}{3}$.`,
`$E(X^2) = ${k}\\frac{${P(b)}^3 - ${P(a)}^3}{3}${step} = ${ans}$. Contrôle : $E(X^2) = \\text{Var}(X) + E(X)^2 = ${this.frac((b - a) ** 2, 12)} + \\left(${this.frac(a + b, 2)}\\right)^2$.`);
}
const N = (m, v) => `$\\mathcal{N}(${m}, ${v})$`;
if (tier === 2) {
if (Math.random() < 0.5) {
const mu = this.randInt(-5, 8);
const s2 = this.randInt(1, 9);
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
return this._L23_mcq(C, 2, 'Transformation affine d\'une variable gaussienne',
'Déterminer la loi de $aX + b$ pour $X$ gaussienne',
`Soit $X \\sim \\mathcal{N}(${mu}, ${s2})$ (moyenne $${mu}$, variance $${s2}$). Quelle est la loi de $Y = ${this.poly([[a, 'X'], [b, '']])}$ ?`,
N(a * mu + b, a * a * s2),
[[N(a * mu + b, Math.abs(a) * s2), 'L\'espérance est juste. Pour la variance, l\'effet d\'un coefficient multiplicateur n\'est pas simplement proportionnel : il s\'élève au carré.'], [N(a * mu, a * a * s2), 'La variance est juste, mais l\'espérance ne tient pas compte du terme constant de $Y$.'], [N(a * mu + b, a * a * s2 + b * b), 'L\'espérance est juste. Ajouter une constante décale toutes les valeurs : la dispersion change-t-elle ?'], [N(mu + b, a * a * s2), 'La variance est juste, mais le coefficient de $X$ doit aussi multiplier l\'espérance.'], [N(a * mu + b, s2), 'L\'espérance est juste, mais la variance de $X$ a été recopiée : multiplier $X$ par un nombre change la dispersion.'], [N(a * mu - b, a * a * s2), 'La variance est juste. Pour l\'espérance, contrôler le signe du terme constant de $Y$.'], [N(a * mu + b, a * a * s2 + 1), 'L\'espérance est juste. Contrôler la variance : seul le coefficient de $X$ y intervient, rien ne s\'ajoute.'], [N(a * mu + b + 1, a * a * s2), `La variance est juste. Pour l'espérance, remplacer $X$ par sa moyenne $${mu}$ dans l'expression de $Y$.`]],
'Une transformation affine d\'une gaussienne est gaussienne : il suffit de calculer son espérance avec $E(aX + b) = aE(X) + b$ et sa variance avec $\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$.',
`$E(Y) = ${a} \\times ${this.paren(mu)}${b ? ' ' + this.formatSign(b) : ''} = ${a * mu + b}$ ; reste la variance, où le terme constant n'intervient pas.`,
`$Y$ est gaussienne, d'espérance $${a} \\times ${this.paren(mu)}${b ? ' ' + this.formatSign(b) : ''} = ${a * mu + b}$ et de variance $${this.paren(a)}^2 \\times ${s2} = ${a * a * s2}$.`,
`(${a * mu + b};${a * a * s2})`, 'La loi de $Y$ est une loi normale $\\mathcal{N}(m, v)$ : saisir (m;v), moyenne puis variance, par exemple (3;8).');
}
const m1 = this.randInt(-5, 6);
const m2 = this.randInt(-5, 6);
const v1 = this.randInt(1, 9);
const v2 = this.randInt(1, 9);
const minus = Math.random() < 0.5;
return this._L23_mcq(C, 2, 'Somme de variables gaussiennes indépendantes',
'Additionner moyennes et variances de gaussiennes indépendantes',
`Soient $X \\sim \\mathcal{N}(${m1}, ${v1})$ et $Y \\sim \\mathcal{N}(${m2}, ${v2})$ indépendantes (paramètres : moyenne, variance). Quelle est la loi de $X ${minus ? '-' : '+'} Y$ ?`,
N(minus ? m1 - m2 : m1 + m2, v1 + v2),
[N(minus ? m1 - m2 : m1 + m2, Math.abs(v1 - v2)), N(minus ? m1 + m2 : m1 - m2, v1 + v2), N(minus ? m1 - m2 : m1 + m2, (v1 + v2) ** 2), N(minus ? m1 - m2 : m1 + m2, v1 * v2), N(minus ? m1 - m2 : m1 + m2, v1 + v2 + 1), N(m2 - m1 === m1 - m2 ? m1 + m2 + 1 : (minus ? m2 - m1 : m1 + m2 + 1), v1 + v2)],
'La somme ou la différence de deux gaussiennes indépendantes est gaussienne : calcule son espérance par linéarité, puis sa variance grâce à l\'indépendance.',
`$E(X ${minus ? '-' : '+'} Y) = ${m1 && m2 ? `${m1} ${minus ? '-' : '+'} ${this.paren(m2)} = ` : ''}${minus ? m1 - m2 : m1 + m2}$ ; pour la variance, les variances s'ajoutent pour des variables indépendantes, même pour une différence.`,
`$X ${minus ? '-' : '+'} Y$ est gaussienne d'espérance $${m1 && m2 ? `${m1} ${minus ? '-' : '+'} ${this.paren(m2)} = ` : ''}${minus ? m1 - m2 : m1 + m2}$ et de variance $${v1} + ${v2} = ${v1 + v2}$ (indépendance).`,
`(${minus ? m1 - m2 : m1 + m2};${v1 + v2})`, `La loi de $X ${minus ? '-' : '+'} Y$ est une loi normale $\\mathcal{N}(m, v)$ : saisir (m;v), moyenne puis variance, par exemple (3;8).`);
}
if (tier === 3) {
let s1;
let s2;
let c;
do { s1 = this.randInt(1, 9); s2 = this.randInt(1, 9); c = this.randInt(-4, 4); } while (s1 * s2 <= c * c || c === 0);
const cov = this._L3pm([[s1, c], [c, s2]]);
const a = this.randNonZero(-3, 3);
const b = this.randNonZero(-3, 3);
if (Math.random() < 0.6) {
const ans = a * a * s1 + 2 * a * b * c + b * b * s2;
return this.makeMcq(C, 3, 'Vecteur gaussien : variance d\'une combinaison linéaire',
'Utiliser la matrice de covariance $\\Sigma$ : $\\text{Var}({}^tu\\,Z) = {}^tu\\,\\Sigma u$',
`Soit $(X, Y)$ un vecteur gaussien centré de matrice de covariance $\\Sigma = ${cov}$. Que vaut $\\text{Var}(${this.poly([[a, 'X'], [b, 'Y']])})$ ?`,
`$${ans}$`,
[a * a * s1 + b * b * s2, a * a * s1 + a * b * c + b * b * s2, a * a * s1 - 2 * a * b * c + b * b * s2, a * s1 + b * s2, ans + 2 * c].map((v) => `$${v}$`),
'$\\text{Var}(aX + bY) = a^2\\text{Var}(X) + 2ab\\,\\mathrm{Cov}(X, Y) + b^2\\text{Var}(Y)$.',
`Ici $\\text{Var}(X) = ${s1}$, $\\text{Var}(Y) = ${s2}$, $\\mathrm{Cov}(X, Y) = ${c}$.`,
`$V = ${this.paren(a)}^2 \\times ${s1} + 2 \\times ${this.paren(a)} \\times ${this.paren(b)} \\times ${this.paren(c)} + ${this.paren(b)}^2 \\times ${s2} = ${ans}$.`);
}
const ans = a * s1 + b * c;
return this.makeMcq(C, 3, 'Vecteur gaussien : covariance',
'Calculer une covariance par bilinéarité',
`Soit $(X, Y)$ un vecteur gaussien centré de matrice de covariance $\\Sigma = ${cov}$. Que vaut $\\mathrm{Cov}(${this.poly([[a, 'X'], [b, 'Y']])}, X)$ ?`,
`$${ans}$`,
[a * s1, a * s1 + b * s2, a * c + b * s1, ans + c, -ans].map((v) => `$${v}$`),
'La covariance est bilinéaire.',
'$\\mathrm{Cov}(X, X) = \\text{Var}(X)$.',
`$\\mathrm{Cov}(aX + bY, X) = a \\text{Var}(X) + b\\,\\mathrm{Cov}(Y, X) = ${this.paren(a)} \\times ${s1} + ${this.paren(b)} \\times ${this.paren(c)} = ${ans}$. ${ans === 0 ? 'Ces deux variables, conjointement gaussiennes et non corrélées, sont indépendantes.' : ''}`);
}
const m = this.randChoice([6, 8, 10, 12, 16, 20]);
const n = m * m;
const mu = this.randInt(1, 9);
const sigma = this.randInt(1, 6);
const z = this.randChoice([-2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]);
const s = n * mu + z * sigma * m;
const Phi = (v) => `$\\Phi(${this.dec(v)})$`;
return this.makeMcq(C, 4, 'Théorème central limite : approximation gaussienne',
'Centrer et réduire une somme de variables i.i.d.',
`Soient $X_1, \\dots, X_{${n}}$ des variables i.i.d. d'espérance $${mu}$ et d'écart-type $${sigma}$, et $S = X_1 + \\dots + X_{${n}}$. D'après le théorème central limite, $P(S \\le ${s})$ est approximativement égale à (où $\\Phi$ est la fonction de répartition de $\\mathcal{N}(0, 1)$) :`,
Phi(z),
[[Phi(-z), `Contrôler le signe : $${s}$ est-il au-dessus ou au-dessous de l'espérance de $S$ ?`], [Phi(z * m), 'Le centrage est juste, mais l\'écart-type d\'une somme de $n$ variables n\'est pas celui d\'une seule : il manque un facteur qui dépend de $n$.'], [Phi(z * sigma), 'Le centrage et le facteur $\\sqrt{n}$ sont justes, mais l\'écart-type $\\sigma$ de chaque variable a été oublié.'], [Phi((z * m) / 2), `L'écart $${s} - n\\mu$ vaut $${this.dec(z * sigma * m)}$ : par quel écart-type, celui de $S$, faut-il le diviser ?`], [Phi(z * sigma * m), 'La somme a été centrée, mais pas réduite : il reste à diviser par son écart-type.']],
'$\\frac{S - n\\mu}{\\sigma\\sqrt{n}}$ suit approximativement $\\mathcal{N}(0, 1)$.',
`Ici $n\\mu = ${n * mu}$ et $\\sigma\\sqrt{n} = ${sigma * m}$.`,
`$P(S \\le ${s}) = P\\left(\\frac{S - ${n * mu}}{${sigma * m}} \\le \\frac{${s} - ${n * mu}}{${sigma * m}}\\right) \\approx \\Phi(${this.dec(z)})$.`);
},
_L3PRC_fams(tier) {
return {
1: [this._L3PRC_risk, this._L3PRC_bias],
2: [this._L3PRC_norm, this._L3PRC_ciHalf],
3: [this._L3PRC_test, this._L3PRC_gaussIndep],
4: [this._L3PRC_tclParams, this._L3PRC_ciProp, this._L3PRC_emv]
}[tier];
},
_L3PRC_risk() {
const n = this.randChoice([4, 5, 8, 10, 16, 20, 25, 50, 100]);
const v = this.randInt(1, 20);
if (v === n) return this._L3PRC_risk();
const T = (x) => `$R = ${x}$`;
const ans = this.frac(v, n);
return this.makeMcq('L3-PRC', 1, 'Risque quadratique de la moyenne empirique',
'Calculer le risque d\'un estimateur sans biais',
`Soit $(X_1, \\dots, X_{${n}})$ un échantillon i.i.d. d'espérance $\\mu$ et de variance $\\sigma^2 = ${v}$. Calculer le risque quadratique $R = \\mathbb{E}\\left[(\\bar{X}_n - \\mu)^2\\right]$ de la moyenne empirique.`,
T(ans),
[[this.frac(v * v, n), 'La valeur donnée est déjà la variance $\\sigma^2$ : elle n\'est pas à élever de nouveau au carré.'], [this.frac(v, n * n), 'Le facteur $\\frac{1}{n}$ de la moyenne sort bien au carré, mais il multiplie la variance de la somme des $X_i$, qui contient elle-même un facteur $n$.'], [String(v), 'C\'est la variance d\'une seule observation : la moyenne de plusieurs observations fluctue moins.'], [this.frac(n, v), 'Le quotient est renversé : le risque doit diminuer quand la taille de l\'échantillon augmente.']].filter(([x]) => x !== ans).map(([x, m]) => [T(x), m]),
'Le risque quadratique est la somme de la variance et du carré du biais.',
'La moyenne empirique est sans biais : il reste à calculer sa variance.',
`$\\bar{X}_n$ est sans biais, donc $R = \\text{Var}(\\bar{X}_n) = \\frac{\\sigma^2}{n} = ${ans === `\\frac{${v}}{${n}}` ? ans : `\\frac{${v}}{${n}} = ${ans}`}$.`
);
},
_L3PRC_bias() {
const p = this.randInt(1, 5);
const q = this.randInt(2, 5);
if (this.gcd(p, q) !== 1) return this._L3PRC_bias();
const m = this.randNonZero(-12, 12);
const T = (x) => `$b = ${x}$`;
const ans = this.frac((p - q) * m, q);
return this.makeMcq('L3-PRC', 1, 'Biais d\'un estimateur',
'Calculer le biais d\'un estimateur',
`Soit $\\bar{X}_n$ la moyenne empirique d'un échantillon d'espérance $\\mu = ${m}$. On estime $\\mu$ par $T = ${this.frac(p, q)}\\,\\bar{X}_n$. Calculer le biais $b = \\mathbb{E}[T] - \\mu$.`,
T(ans),
[this.frac(p * m, q), this.frac((q - p) * m, q), this.frac(p - q, q), this.frac((p + q) * m, q)].filter((x) => x !== ans).map(T),
'Utilise la linéarité de l\'espérance et $\\mathbb{E}[\\bar{X}_n] = \\mu$.',
`Ici $\\mathbb{E}[T] = ${this.frac(p, q)}\\,\\mu$.`,
`$\\mathbb{E}[T] = ${this.frac(p, q)} \\times ${this.paren(m)} = ${this.frac(p * m, q)}$, donc $b = ${this.frac(p * m, q)} - ${this.paren(m)} = ${ans}$.`
);
},
_L3PRC_ciHalf() {
const k = this.randChoice([4, 5, 8, 10, 16, 20, 25]);
const s = this.randInt(1, 9);
const T = (x) => `$\\delta = ${x}$`;
const dv = (x) => this.dec(x, 4);
const ans = 1.96 * s / k;
const dist = [[1.96 * s * s / k, 'La variance $\\sigma^2$ a été prise à la place de l\'écart type $\\sigma$.'], [1.96 * s / (k * k), 'Il faut diviser par $\\sqrt{n}$, et non par $n$.'], [1.96 * s / (2 * k), 'Une division par $2$ est de trop : $1{,}96\\,\\frac{\\sigma}{\\sqrt{n}}$ mesure déjà la moitié de l\'intervalle.'], [1.645 * s / k, 'Le quantile $1{,}645$ correspond à un niveau de confiance de $90\\,\\%$.']];
return this.makeMcq('L3-PRC', 2, 'Demi-largeur d\'un intervalle de confiance',
'Construire un intervalle de confiance sur une moyenne',
`Pour un échantillon de taille $n = ${k * k}$ d'une loi gaussienne d'écart type connu $\\sigma = ${s}$, on construit l'intervalle de confiance de niveau $95\\,\\%$ de la moyenne, avec le quantile $1{,}96$. Calculer sa demi-largeur $\\delta$.`,
T(dv(ans)),
dist.filter(([x]) => Math.abs(x - ans) > 1e-9).map(([x, m]) => [T(dv(x)), m]),
'L\'intervalle est $\\bar{x} \\pm 1{,}96\\,\\frac{\\sigma}{\\sqrt{n}}$.',
`Ici $\\sqrt{n} = ${k}$.`,
`$\\delta = 1{,}96 \\times \\frac{${s}}{${k}} = ${dv(ans)}$.`
);
},
_L3PRC_test() {
const k = this.randChoice([4, 5, 10, 20]);
const s = this.randChoice([2, 4, 5, 10]);
const m0 = this.randInt(10, 50);
const z = this.randChoice([-3, -2.5, -2, -1.75, -1.5, -1.25, -1, -0.5, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]);
const xb = m0 + z * s / k;
if (!this.isDecimal(xb, 4)) return this._L3PRC_test();
const decide = (u) => (Math.abs(u) > 1.96 ? 'on rejette $H_0$' : 'on ne rejette pas $H_0$');
const other = (u) => (Math.abs(u) > 1.96 ? 'on ne rejette pas $H_0$' : 'on rejette $H_0$');
const T = (u, d) => `$z = ${this.dec(u, 4)}$ : ${d}`;
const q = this.makeMcq('L3-PRC', 3, 'Test bilatéral sur une moyenne',
'Conduire un test sur une moyenne à variance connue',
`Sur un échantillon gaussien de taille $n = ${k * k}$, d'écart type connu $\\sigma = ${s}$, on observe $\\bar{x} = ${this.dec(xb, 4)}$. On teste au niveau $5\\,\\%$ l'hypothèse $H_0 : \\mu = ${m0}$ contre $H_1 : \\mu \\neq ${m0}$, avec la statistique $z = \\sqrt{n}\\,\\frac{\\bar{x} - ${m0}}{\\sigma}$ et le seuil $1{,}96$. Quelle est la bonne conclusion ?`,
T(z, decide(z)),
[[T(z, other(z)), 'La valeur de $z$ est juste, mais pas la décision : $H_0$ est rejetée quand $|z|$ dépasse le seuil.'], [T(z / k, decide(z / k)), 'Le facteur $\\sqrt{n}$ est oublié dans le calcul de $z$.'], [T(z * k, decide(z * k)), 'L\'écart a été multiplié par $n$ au lieu de $\\sqrt{n}$.'], [T(-z, other(z)), 'Le signe de $z$ est celui de la moyenne observée moins la moyenne testée, et la décision compare $|z|$ au seuil.']],
'Calcule $z$, puis compare $|z|$ au seuil.',
`Ici $\\sqrt{n} = ${k}$ : attention à ne pas utiliser $n$ à la place de $\\sqrt{n}$.`,
`$z = ${k} \\times \\frac{${this.dec(xb, 4)} - ${m0}}{${s}} = ${this.dec(z, 4)}$ et $|z| ${Math.abs(z) > 1.96 ? '>' : '<'} 1{,}96$, donc ${decide(z)} au niveau $5\\,\\%$.`
);
q.keepMcq = true;
return q;
},
_L3PRC_gaussIndep() {
const v1 = this.randInt(1, 9);
const v2 = this.randInt(1, 9);
const c = this.randNonZero(-8, 8);
if (c * c >= v1 * v2) return this._L3PRC_gaussIndep();
const T = (x) => `$a = ${x}$`;
const ans = this.frac(c, v1);
return this.makeMcq('L3-PRC', 3, 'Décorréler deux composantes gaussiennes',
'Utiliser le critère d\'indépendance dans un vecteur gaussien',
`Soit $(X, Y)$ un vecteur gaussien centré avec $\\text{Var}(X) = ${v1}$, $\\text{Var}(Y) = ${v2}$ et $\\text{Cov}(X, Y) = ${c}$. Pour quelle valeur de $a$ les variables $Y - aX$ et $X$ sont-elles indépendantes ?`,
T(ans),
[[this.frac(c, v2), 'La covariance a été divisée par la variance de $Y$ : dans $Y - aX$, laquelle des deux variables est multipliée par $a$ ?'], [this.frac(v1, c), 'Le quotient est renversé : écrire que $\\text{Cov}(Y - aX, X)$ est nulle, puis isoler $a$.'], [this.frac(c, v1 * v2), 'Une seule des deux variances intervient dans $\\text{Cov}(Y - aX, X)$ : développer cette covariance.'], [this.frac(-c, v1), 'Erreur de signe : avec cette valeur, $\\text{Cov}(Y - aX, X)$ est le double de $\\text{Cov}(X, Y)$, et non $0$.'], [0, 'Pour $a = 0$, il s\'agit de $Y$ et de $X$ : leur covariance n\'est pas nulle.']].filter(([x]) => x !== ans).map(([x, m]) => [T(x), m]),
'$(X, Y - aX)$ est l\'image linéaire d\'un vecteur gaussien : c\'est un vecteur gaussien, donc l\'indépendance équivaut à une covariance nulle.',
'Développe $\\text{Cov}(Y - aX, X)$ par bilinéarité.',
`$(X, Y - aX)$ est gaussien, et $\\text{Cov}(Y - aX, X) = \\text{Cov}(X, Y) - a\\,\\text{Var}(X) = ${c} - ${v1 === 1 ? '' : v1}a$. Cette covariance est nulle si et seulement si $a = ${ans}$.`
);
},
_L3PRC_ciProp() {
const m = this.randChoice([10, 20, 50, 100]);
const [p, s] = this.randChoice([[0.5, 0.5], [0.2, 0.4], [0.8, 0.4], [0.1, 0.3], [0.9, 0.3]]);
const T = (x) => `$\\delta = ${x}$`;
const dv = (x) => this.dec(x, 5);
const ans = 1.96 * s / m;
const dist = [1.96 * s * s / m, 1.96 * s / (m * m), 1.96 * s, 1.645 * s / m];
return this.makeMcq('L3-PRC', 4, 'Intervalle de confiance sur une proportion',
'Construire un intervalle de confiance asymptotique',
`Sur $n = ${m * m}$ observations d'une loi de Bernoulli, la fréquence observée est $\\hat{p} = ${this.dec(p, 1)}$. Calculer la demi-largeur $\\delta$ de l'intervalle de confiance asymptotique de niveau $95\\,\\%$, avec le quantile $1{,}96$.`,
T(dv(ans)),
dist.filter((x) => Math.abs(x - ans) > 1e-9).map((x) => T(dv(x))),
'L\'intervalle est $\\hat{p} \\pm 1{,}96\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$.',
`Ici $\\sqrt{n} = ${m}$ ; calcule $\\sqrt{\\hat{p}(1 - \\hat{p})}$.`,
`$\\sqrt{\\hat{p}(1 - \\hat{p})} = ${this.dec(s, 1)}$, donc $\\delta = 1{,}96 \\times \\frac{${this.dec(s, 1)}}{${m}} = ${dv(ans)}$.`
);
},
_L3PRC_emv() {
const n = this.randChoice([5, 8, 10, 12, 20]);
const S = this.randInt(10, 60);
const expo = Math.random() < 0.5;
const T = (x) => `$\\hat{\\lambda} = ${x}$`;
const ans = expo ? this.frac(n, S) : this.frac(S, n);
const dist = expo
? [this.frac(S, n), this.frac(n - 1, S), this.frac(1, S), this.frac(n * n, S)]
: [this.frac(n, S), this.frac(S, n - 1), this.frac(S, n * n), String(S)];
const lik = expo
? `\\ell(\\lambda) = ${n} \\ln \\lambda - ${S}\\lambda`
: `\\ell(\\lambda) = ${S} \\ln \\lambda - ${n}\\lambda + c`;
return this.makeMcq('L3-PRC', 4, 'Estimateur du maximum de vraisemblance',
'Déterminer un estimateur du maximum de vraisemblance',
`On dispose de $n = ${n}$ observations $x_1, \\dots, x_n$ de somme $\\sum_i x_i = ${S}$, modélisées par un échantillon de loi ${expo ? 'exponentielle $\\mathcal{E}(\\lambda)$' : 'de Poisson $\\mathcal{P}(\\lambda)$'}, $\\lambda > 0$. Déterminer l'estimation du maximum de vraisemblance $\\hat{\\lambda}$.`,
T(ans),
dist.filter((x) => x !== ans).map(T),
'Écris la log-vraisemblance $\\ell(\\lambda) = \\sum_i \\ln(\\ldots)$, puis annule sa dérivée.',
`On obtient $${lik}$${expo ? '' : ', où $c$ ne dépend pas de $\\lambda$'}.`,
`$${lik}$${expo ? '' : ' ($c$ ne dépend pas de $\\lambda$)'}. La fonction $\\ell$ est strictement concave, et $\\ell'(\\lambda) = ${expo ? `\\frac{${n}}{\\lambda} - ${S}` : `\\frac{${S}}{\\lambda} - ${n}`}$ s'annule en $\\hat{\\lambda} = ${ans}$.`
);
},
_L3PRC_norm() {
const k = this.randInt(1, 3), a = this.randInt(2, 3);
const ans = this.frac(k + 1, a ** (k + 1));
return this.makeMcq('L3-PRC', 2, 'Constante de normalisation d\'une densité',
'Imposer $\\int f = 1$',
`Pour quelle valeur de $c$ la fonction $f(x) = ${this.pow('cx', k).replace('cx^', 'cx^')}$ sur $[0 ; ${a}]$ (et $0$ ailleurs) est-elle une densité de probabilité ?`.replace(`cx^{${k}}`, `c x^{${k}}`),
`$c = ${ans}$`,
[[this.frac(1, a ** (k + 1)), 'Une primitive d\'une puissance de $x$ comporte un diviseur, le nouvel exposant : il est oublié ici.'], [this.frac(k + 1, a ** k), 'La borne est élevée à l\'exposant de la densité, au lieu de celui de la primitive.'], [this.frac(k, a ** (k + 1)), 'C\'est l\'exposant de la densité qui est au numérateur, au lieu de celui de la primitive.'], [this.frac(a ** (k + 1), k + 1), 'C\'est l\'intégrale obtenue pour $c = 1$ : que doit valoir l\'intégrale d\'une densité ?']].filter(([x]) => x !== ans).map(([x, m]) => [`$c = ${x}$`, m]),
'Une densité est positive et d\'intégrale égale à $1$.',
`$\\int_0^{${a}} ${this.pow('x', k)} \\, dx = \\frac{${a}^{${k + 1}}}{${k + 1}}$.`,
`$c \\times \\frac{${a ** (k + 1)}}{${k + 1}} = 1$, donc $c = ${ans}$ (et $f \\geq 0$).`
);
},
_L3PRC_tclParams() {
const n = this.randChoice([50, 100, 200, 400]), m = this.randInt(-3, 5), v = this.randInt(1, 9);
const T = (a, b) => `$(\\mu ; \\sigma^2) = ${this._L23_tup([a, b])}$`;
return this._L23_mcq('L3-PRC', 4, 'Théorème central limite : loi approchante d\'une somme',
'Identifier les paramètres de l\'approximation normale',
`Soit $S = X_1 + \\dots + X_{${n}}$ où les $X_i$ sont indépendantes, de même loi, d'espérance $${m}$ et de variance $${v}$. D'après le théorème central limite, la loi de $S$ est approchée par $\\mathcal{N}(\\mu, \\sigma^2)$. Donner $(\\mu ; \\sigma^2)$.`,
T(n * m, n * v), [T(m, v), T(n * m, v), T(n * m, n * n * v), T(m, this.frac(v, n))].filter((x) => x !== T(n * m, n * v)),
'Espérance et variance d\'une somme de variables indépendantes s\'additionnent.',
'Le théorème central limite dit que $\\frac{S - E(S)}{\\sqrt{\\text{Var}(S)}}$ converge en loi vers $\\mathcal{N}(0, 1)$.',
`$E(S) = ${n} \\times ${this.paren(m)} = ${n * m}$ et $\\text{Var}(S) = ${n} \\times ${v} = ${n * v}$, d'où $(\\mu ; \\sigma^2) = ${this._L23_tup([n * m, n * v])}$.`,
`(${n * m};${n * v})`, 'Saisir (μ;σ²).'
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
const pw = (x, k) => (k === 1 ? x : `${x}^{${k}}`);
const dec = (x) => G.formatDecimal(x);
const dt = (x) => G.formatDecimal(x, { text: true });
const mille = (n) => G.formatThousands(n);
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
const ligne = (pts, c, d) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const polygone = (pts, c) => `<polygon points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="2"/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const AR = (x) => +x.toFixed(8);
const prcMaximum = () => {
const a = rnd(2, 10), t = rnd(1, a - 1), n = rnd(2, 4), max = Math.random() < 0.55, sup = Math.random() < 0.5, base = max ? t : a - t, q = a ** n, p = base ** n;
const contraire = max === sup, num = contraire ? q - p : p, V = max ? 'M' : 'm';
return exo({
title: 'Maximum ou minimum de variables uniformes', skill: 'Trouver la loi d\'un maximum ou d\'un minimum',
statement: r`$X_{1}, \dots, X_{${n}}$ sont des variables indépendantes de loi uniforme sur $[0 ; ${a}]$. On note $${V} = ${max ? r`\max` : r`\min`}(X_{1}, \dots, X_{${n}})$.

**Calculer $\mathbb{P}(${V} ${sup ? '>' : r`\le`} ${t})$.**

${REEL}`,
answer: qa(num, q), placeholder: 'Ex. : 19/27',
hint1: max ? r`Traduis l'événement $\{M \le ${t}\}$ avec les variables $X_i$ : combien d'entre elles sont inférieures ou égales à $${t}$ ?` : r`Traduis l'événement $\{m > ${t}\}$ avec les variables $X_i$ : combien d'entre elles dépassent $${t}$ ?`,
hint2: max ? r`$\{M \le ${t}\}$ est l'intersection des $\{X_i \le ${t}\}$, qui sont indépendants.${contraire ? ' Passe ensuite à l\'événement contraire.' : ''}` : r`$\{m > ${t}\}$ est l'intersection des $\{X_i > ${t}\}$, qui sont indépendants.${contraire ? ' Passe ensuite à l\'événement contraire.' : ''}`,
solution: r`${max ? r`Le maximum est inférieur ou égal à $${t}$ si et seulement si **toutes** les variables le sont.` : r`Le minimum dépasse $${t}$ si et seulement si **toutes** les variables dépassent $${t}$.`} Par indépendance,
$$\mathbb{P}(${V} ${max ? r`\le` : '>'} ${t}) = \mathbb{P}(X_{1} ${max ? r`\le` : '>'} ${t})^{${n}} = \left(${ff(base, a)}\right)^{${n}} = ${ff(p, q)}.$$${contraire ? r`

L'événement demandé est le contraire : $\mathbb{P}(${V} ${sup ? '>' : r`\le`} ${t}) = 1 - ${ff(p, q)} = ${ff(num, q)}$.` : ''}

${max ? r`En remplaçant $${t}$ par $x$, on obtient la fonction de répartition de $M$, puis sa densité en dérivant.` : r`Pour un minimum, on passe par $\mathbb{P}(m > x)$. Pour un maximum, on utiliserait $\mathbb{P}(M \le x)$.`}`
});
};
const prcRepartition = () => {
const t = rnd(0, 1);
if (t) {
const a = rnd(-3, 3), l = rnd(2, 6), b = a + l, k = rnd(1, 3), u = rnd(a - 2, b - 1), v = rnd(Math.max(u, a) + 1, b + 2), F = (x) => (x <= a ? 0 : x >= b ? l ** k : (x - a) ** k), num = F(v) - F(u), X = a ? `(${lin([1, -a], ['x', ''])})` : 'x', J = pick([['<', r`\le`], [r`\le`, r`\le`], [r`\le`, '<']]);
return exo({
title: 'Lire une probabilité avec la fonction de répartition', skill: 'Utiliser une fonction de répartition',
statement: r`La variable $X$ a pour fonction de répartition
$$F(x) = \begin{cases} 0 & \text{si } x < ${a} \\ \dfrac{${pw(k === 1 ? X.replace(/^\((.*)\)$/, '$1') : X, k)}}{${l ** k}} & \text{si } ${a} \le x \le ${b} \\ 1 & \text{si } x > ${b} \end{cases}$$

**Calculer $\mathbb{P}(${u} ${J[0]} X ${J[1]} ${v})$.**

${REEL}`,
answer: qa(num, l ** k), placeholder: 'Ex. : 7/9',
hint1: r`Exprime cette probabilité avec $F(${v})$ et $F(${u})$.`, hint2: r`$\mathbb{P}(u < X \le v) = F(v) - F(u)$. Regarde bien dans quel cas de la définition tombe chaque borne.`,
solution: r`$F$ est continue : chaque valeur a une probabilité nulle, et les inégalités larges ou strictes donnent le même résultat.
$$\mathbb{P}(${u} ${J[0]} X ${J[1]} ${v}) = F(${v}) - F(${u}).$$

• ${v >= b ? r`$${v} \ge ${b}$, donc $F(${v}) = 1$` : r`$F(${v}) = ${ff(F(v), l ** k)}$`} ;

• ${u <= a ? r`$${u} \le ${a}$, donc $F(${u}) = 0$` : r`$F(${u}) = ${ff(F(u), l ** k)}$`}.

La probabilité est $${ff(num, l ** k)}$.`
});
}
const k = rnd(1, 2), c = rnd(1, 4), u = c + rnd(1, 3), v = u + rnd(1, k === 1 ? 5 : 3), sup = Math.random() < 0.4, C = c ** k, num = sup ? C : C * (v ** k - u ** k), den = sup ? u ** k : u ** k * v ** k;
return exo({
title: 'Lire une probabilité avec la fonction de répartition', skill: 'Utiliser une fonction de répartition',
statement: r`La variable $X$ a pour fonction de répartition
$$F(x) = \begin{cases} 0 & \text{si } x < ${c} \\ 1 - \dfrac{${C}}{${pw('x', k)}} & \text{si } x \ge ${c} \end{cases}$$

**Calculer $\mathbb{P}(${sup ? `X > ${u}` : r`${u} < X \le ${v}`})$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 7/9',
hint1: r`Quelle probabilité donne $F(${u})$ ?`, hint2: sup ? r`$\mathbb{P}(X > ${u}) = 1 - F(${u})$.` : r`$\mathbb{P}(${u} < X \le ${v}) = F(${v}) - F(${u})$.`,
solution: sup ? r`$F(${u}) = \mathbb{P}(X \le ${u}) = 1 - ${ff(C, u ** k)}$. Par l'événement contraire,
$$\mathbb{P}(X > ${u}) = 1 - F(${u}) = ${ff(C, u ** k)}.$$` : r`$$\mathbb{P}(${u} < X \le ${v}) = F(${v}) - F(${u}) = \left(1 - ${ff(C, v ** k)}\right) - \left(1 - ${ff(C, u ** k)}\right) = ${ff(C, u ** k)} - ${ff(C, v ** k)} = ${ff(num, den)}.$$

**Contrôle.** $F$ est croissante, donc le résultat est positif.`
});
};
const prcTchebychev = () => {
const m = rnd(5, 60), s2 = rnd(1, 24), moy = Math.random() < 0.6, n = moy ? pick([10, 20, 25, 40, 50, 80, 100, 200]) : 1; let d; do { d = moy ? rnd(1, 4) : rnd(2, 12); } while (s2 >= n * d * d);
const V = moy ? r`\overline{X}_{${n}}` : 'X', dans = Math.random() < 0.4, num = dans ? n * d * d - s2 : s2, den = n * d * d;
return exo({
title: 'Borne de Bienaymé-Tchebychev', skill: 'Encadrer une probabilité sans connaître la loi',
statement: r`${moy ? r`$X_{1}, \dots, X_{${n}}$ sont des variables indépendantes et de même loi, d'espérance $${m}$ et de variance $${s2}$. On note $\overline{X}_{${n}}$ leur moyenne.` : r`$X$ est une variable d'espérance $${m}$ et de variance $${s2}$. On ne connaît pas sa loi.`}

**Quel ${dans ? 'minorant' : 'majorant'} de $\mathbb{P}(${dans ? `${m - d} < ${V} < ${m + d}` : r`|${V} - ${m}| \ge ${d}`})$ l'inégalité de Bienaymé-Tchebychev donne-t-elle ?**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 3/16',
hint1: dans ? r`Écris l'événement contraire avec une valeur absolue.` : moy ? r`Commence par la variance de la moyenne, et non celle d'une seule variable.` : r`L'inégalité utilise la variance et l'écart $${d}$.`,
hint2: r`$\mathbb{P}(|Y - \mathbb{E}[Y]| \ge a) \le \dfrac{\text{Var}(Y)}{a^2}$${moy ? r`, et la variance d'une moyenne de $n$ variables indépendantes est divisée par $n$` : ''}.`,
solution: r`${moy ? r`Par linéarité, $\mathbb{E}\left[${V}\right] = ${m}$. Par indépendance, $\text{Var}\left(${V}\right) = \dfrac{${s2}}{${n}}${pgcd(s2, n) > 1 ? ` = ${ff(s2, n)}` : ''}$.

` : ''}L'inégalité de Bienaymé-Tchebychev donne
$$\mathbb{P}(|${V} - ${m}| \ge ${d}) \le \dfrac{${moy ? ff(s2, n) : s2}}{${d}^2} = ${ff(s2, den)}.$$${dans ? r`

L'événement $\{${m - d} < ${V} < ${m + d}\}$ est le contraire : sa probabilité est au moins $1 - ${ff(s2, den)} = ${ff(num, den)}$.` : ''}

Cette borne est valable pour toute loi de variance $${s2}$ : elle est souvent très large.`
});
};
const prcFigure = () => {
let f, a, b, S, p; const A = (x, y) => { let s = 0; for (let i = x; i < y; i++) s += f[i] + f[i + 1]; return s; };
do { f = [pick([0, 0, 1, 2]), ...Array.from({ length: 5 }, () => rnd(0, 5)), pick([0, 0, 1])]; a = rnd(0, 4); b = rnd(a + 1, 6); S = A(0, 6); p = A(a, b); } while (p < 3 || p >= S || S < 12 || S > 40 || f.every((y, i) => !i || y === f[i - 1]));
const P = plan(0, 6, 0, 5, 44, 30), Q = f.map((y, x) => [x, y]), Z = [[a, 0], ...Q.filter(([x]) => x >= a && x <= b), [b, 0]];
const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La courbe de g, bleue, est la ligne brisée qui joint les points ${points(Q)}. La partie du plan sous la courbe, entre x = ${a} et x = ${b}, est coloriée en vert.`, P.body + polygone(Z.map(([x, y]) => [P.X(x), P.Y(y)]), GREEN) + ligne(Q.map(([x, y]) => [P.X(x), P.Y(y)]), BLUE) + Q.map(([x, y]) => dot(P.X(x), P.Y(y), BLUE, 3)).join(''));
return exo({
title: 'Lire une probabilité sur une courbe', skill: 'Relier une densité à une aire',
statement: r`Une variable $X$, à valeurs dans $[0 ; 6]$, a pour densité $f = c\,g$, où $c$ est une constante et où $g$ est la fonction représentée ci-dessous.${fig}**Calculer $\mathbb{P}(${a} \le X \le ${b})$.**

${REEL}`,
answer: qa(p, S), placeholder: 'Ex. : 5/12',
hint1: r`Quelle doit être l'aire totale sous la courbe d'une densité ? Que vaut-elle pour $g$ ?`, hint2: r`$\mathbb{P}(${a} \le X \le ${b})$ est le quotient de l'aire verte par l'aire totale sous la courbe de $g$. Découpe en trapèzes de largeur $1$.`,
solution: r`**Aire totale.** On découpe en trapèzes de largeur $1$ :
$$\int_0^6 g = ${Array.from({ length: 6 }, (_, i) => r`\frac{${lin([f[i], f[i + 1]], ['', ''])}}{2}`).join(' + ')} = ${ff(S, 2)}.$$

Une densité a une intégrale égale à $1$, donc $c = ${ff(2, S)}$.

**Aire verte.** Entre $${a}$ et $${b}$, l'aire sous la courbe de $g$ vaut $${ff(p, 2)}$. Donc
$$\mathbb{P}(${a} \le X \le ${b}) = c \times ${ff(p, 2)} = ${ff(2, S)} \times ${ff(p, 2)} = ${ff(p, S)}.$$`
});
};
const prcTransformee = () => {
const t = rnd(0, 4); let loi, Y, y0, num, den, sol, X0;
if (t === 0) { const a = rnd(2, 7), k = rnd(2, 3), s = rnd(1, a - 1); loi = r`$X$ suit la loi uniforme sur $[0 ; ${a}]$`; Y = `X^${k}`; y0 = s ** k; num = 1; den = a * k * s ** (k - 1); X0 = r`[0 ; ${a ** k}]`;
sol = r`Pour $y \in ]0 ; ${a ** k}[$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le y^{1/${k}}) = \dfrac{y^{1/${k}}}{${a}}$. On dérive : $f_Y(y) = \dfrac{1}{${a}} \times \dfrac{1}{${k}\,x^{${k - 1}}}$ avec $x = y^{1/${k}}$. Pour $y = ${y0}$, $x = ${s}$.`; }
if (t === 1) { const l = rnd(1, 4), y = rnd(2, 4); loi = r`$X$ suit la loi exponentielle $\mathcal{E}(${l})$`; Y = 'e^X'; y0 = y; num = l; den = y ** (l + 1);
sol = r`Pour $y > 1$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le \ln y) = 1 - e^{-${l === 1 ? '' : l}\ln y} = 1 - \dfrac{1}{${pw('y', l)}}$. On dérive : $f_Y(y) = \dfrac{${l}}{y^{${l + 1}}}$.`; }
if (t === 2) { const a = rnd(1, 3), b = rnd(a + 1, 6), dbl = Math.random() < 0.5, s = dbl ? rnd(1, a) : rnd(a, b); if (s === a || s === b) return prcTransformee(); loi = r`$X$ suit la loi uniforme sur $[-${a} ; ${b}]$`; Y = 'X^2'; y0 = s * s; const n = s < a ? 2 : 1; num = n; den = (a + b) * 2 * s;
sol = r`Pour $y > 0$, $\mathbb{P}(Y \le y) = \mathbb{P}(-\sqrt{y} \le X \le \sqrt{y})$. Pour $y = ${y0}$, $\sqrt{y} = ${s}$ : ${n === 2 ? r`les deux nombres $-${s}$ et $${s}$ sont dans $[-${a} ; ${b}]$. Autour de cette valeur, $\mathbb{P}(Y \le y) = \dfrac{2\sqrt{y}}{${a + b}}$` : r`seul $${s}$ est dans $[-${a} ; ${b}]$, car $-${s} < -${a}$. Autour de cette valeur, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le \sqrt{y}) = \dfrac{\sqrt{y} + ${a}}{${a + b}}$`}. On dérive : $f_Y(y) = \dfrac{${n}}{${a + b}} \times \dfrac{1}{2\sqrt{y}}$.`; }
if (t === 3) { const a = rnd(2, 6), c = rnd(1, 4), y = rnd(1, 5); if (c / y >= a) return prcTransformee(); loi = r`$X$ suit la loi uniforme sur $\left]0 ; ${a}\right]$`; Y = r`\dfrac{${c}}{X}`; y0 = y; num = c; den = a * y * y;
sol = r`Pour $y > ${ff(c, a)}$, $\mathbb{P}(Y \le y) = \mathbb{P}\left(X \ge \dfrac{${c}}{y}\right) = 1 - \dfrac{${c}}{${a}y}$ : la fonction $x \mapsto \frac{${c}}{x}$ est décroissante, donc l'inégalité change de sens. On dérive : $f_Y(y) = \dfrac{${c}}{${a}y^2}$.`; }
if (t === 4) { const a = rnd(2, 6), k = rnd(2, 4), s = rnd(1, a - 1), y = s; loi = r`$X$ a pour densité $f(x) = \dfrac{${k}${pw('x', k - 1)}}{${a ** k}}$ sur $[0 ; ${a}]$`; Y = r`${a} - X`; y0 = a - y; num = k * s ** (k - 1); den = a ** k;
sol = r`Pour $y \in [0 ; ${a}]$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \ge ${a} - y) = 1 - F_X(${a} - y)$. On dérive : $f_Y(y) = f(${a} - y)$, qui est bien positive. Pour $y = ${y0}$, on calcule $f(${s})$.`; }
return exo({
title: 'Densité d\'une variable transformée', skill: 'Trouver la densité de g(X)',
statement: r`${loi}. On pose $Y = ${Y}$ et on note $f_Y$ sa densité.

**Calculer $f_Y(${y0})$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 3/16',
hint1: r`Écris d'abord la fonction de répartition : $\mathbb{P}(Y \le y)$, puis ramène-toi à un événement sur $X$.`, hint2: r`La densité s'obtient en dérivant la fonction de répartition. Vérifie si plusieurs valeurs de $X$ donnent la même valeur de $Y$.`,
solution: r`On passe par la fonction de répartition.

${sol}

Donc $f_Y(${y0}) = ${ff(num, den)}$.

${t === 4 ? r`Ici, $f_Y(y)$ est simplement $f$ calculée à l'antécédent, car la dérivée de $x \mapsto ${Y.replace('X', 'x')}$ vaut $-1$. En général, il faut diviser par la valeur absolue de la dérivée.` : r`Attention : $f_Y(y)$ n'est pas la densité de $X$ calculée à l'antécédent. Il faut tenir compte de la dérivée.`}`
});
};
const prcCaracteristique = () => {
const t = rnd(0, 4), a = rnd(2, 6), k = rnd(2, 5), m = rnd(-6, 6, [0]), v = rnd(1, 9), n = rnd(3, 9), q = rnd(2, 5), p = rnd(1, q - 1);
const c = [
[r`e^{${lin([m], ['it'])} - ${v === 1 ? '' : v}t^2}`, m, 1, 2 * v, 1, r`\ln\varphi(t) = ${lin([m], ['it'])} - ${v === 1 ? '' : v}t^2`, r`C'est la loi $\mathcal{N}(${m}, ${2 * v})$ : l'exposant est $i\mu t - \frac{\sigma^2t^2}{2}$.`],
[r`e^{${a}(e^{it} - 1)}`, a, 1, a, 1, r`\ln\varphi(t) = ${a}(e^{it} - 1) = ${a}it - ${ff(a, 2)}t^2 + o(t^2)`, r`C'est la loi de Poisson de paramètre $${a}$.`],
[r`\dfrac{1}{(1 - ${a}it)^{${k}}}`, a * k, 1, a * a * k, 1, r`\ln\varphi(t) = -${k}\ln(1 - ${a}it) = ${a * k}it - ${ff(a * a * k, 2)}t^2 + o(t^2)`, r`C'est la loi de la somme de $${k}$ variables indépendantes de loi $\mathcal{E}\left(\frac{1}{${a}}\right)$.`],
[r`\left(${ff(q - p, q)} + ${ff(p, q)}e^{it}\right)^{${n}}`, n * p, q, n * p * (q - p), q * q, r`\ln\varphi(t) = ${n}\ln\left(1 + ${ff(p, q)}(e^{it} - 1)\right) = ${ff(n * p, q)}it - ${ff(n * p * (q - p), 2 * q * q)}t^2 + o(t^2)`, r`C'est la loi binomiale de paramètres $${n}$ et $${ff(p, q)}$.`],
[r`\dfrac{e^{${lin([m], ['it'])}}}{1 + ${v === 1 ? '' : v}t^2}`, m, 1, 2 * v, 1, r`\ln\varphi(t) = ${lin([m], ['it'])} - \ln(1 + ${v === 1 ? '' : v}t^2) = ${lin([m], ['it'])} - ${v === 1 ? '' : v}t^2 + o(t^2)`, r`C'est une loi à deux exponentielles symétriques autour de $${m}$.`]
][t];
return exo({
title: 'Moments lus sur une fonction caractéristique', skill: 'Tirer l\'espérance et la variance d\'une fonction caractéristique',
statement: r`La variable $X$ a pour fonction caractéristique
$$\varphi(t) = \mathbb{E}\left[e^{itX}\right] = ${c[0]}.$$

**Donner l'espérance et la variance de $X$.**

*Écrire un couple (espérance ; variance), par exemple (2 ; 5/3).*`,
answer: rep([qa(c[1], c[2]), qa(c[3], c[4])]), placeholder: '(… ; …)',
hint1: r`Développe $\varphi$, ou plutôt $\ln\varphi$, à l'ordre $2$ en $0$.`, hint2: r`$\ln\varphi(t) = i\,\mathbb{E}[X]\,t - \dfrac{\text{Var}(X)}{2}\,t^2 + o(t^2)$ quand $\mathbb{E}[X^2]$ est finie.`,
solution: r`On utilise le développement en $0$ : $\ln\varphi(t) = i\,\mathbb{E}[X]\,t - \dfrac{\text{Var}(X)}{2}\,t^2 + o(t^2)$.

Ici, $$${c[5]}.$$

Le coefficient de $it$ donne $\mathbb{E}[X] = ${ff(c[1], c[2])}$. Le coefficient de $-t^2$ est la moitié de la variance : $\text{Var}(X) = ${ff(c[3], c[4])}$.

**Contrôle.** ${c[6]}`
});
};
const prcCorriger = () => {
const n = rnd(2, 12), k = rnd(1, 4), t = rnd(0, 2), d = k === 1 ? r`de loi uniforme sur $[0 ; \theta]$` : r`de densité $f(x) = \dfrac{${k}${pw('x', k - 1)}}{\theta^{${k}}}$ sur $[0 ; \theta]$`;
if (t === 2) return exo({
title: 'Corriger le biais d\'un estimateur', skill: 'Rendre un estimateur sans biais',
statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, de loi uniforme sur $[0 ; \theta]$, avec $\theta > 0$ inconnu. On note $m = \min(X_{1}, \dots, X_{${n}})$.

**Pour quelle constante $c$ l'estimateur $T = c\,m$ de $\theta$ est-il sans biais ?**

${REEL}`,
answer: String(n + 1), placeholder: 'Un nombre',
hint1: r`Il faut $\mathbb{E}[T] = \theta$. Quelle est l'espérance de $m$ ? Cherche d'abord sa loi.`, hint2: r`$\mathbb{P}(m > x) = \left(1 - \dfrac{x}{\theta}\right)^{${n}}$ pour $0 \le x \le \theta$, et $\mathbb{E}[m] = \displaystyle\int_0^{\theta} \mathbb{P}(m > x)\,dx$.`,
solution: r`Pour $0 \le x \le \theta$, par indépendance, $\mathbb{P}(m > x) = \left(1 - \dfrac{x}{\theta}\right)^{${n}}$. Comme $m$ est positive,
$$\mathbb{E}[m] = \int_0^{\theta} \mathbb{P}(m > x)\,dx = \int_0^{\theta} \left(1 - \frac{x}{\theta}\right)^{${n}} dx = \dfrac{\theta}{${n + 1}}.$$

On veut $c\,\mathbb{E}[m] = \theta$, donc $c = ${n + 1}$.

Cet estimateur est sans biais, mais mauvais : il ne dépend que de la plus petite valeur, et son risque ne tend pas vers $0$ quand la taille de l'échantillon augmente.`
});
const N = t ? k : n * k;
return exo({
title: 'Corriger le biais d\'un estimateur', skill: 'Rendre un estimateur sans biais',
statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, ${d}, avec $\theta > 0$ inconnu. On note ${t ? r`$\overline{X}$ leur moyenne` : r`$M = \max(X_{1}, \dots, X_{${n}})$`}.

**Pour quelle constante $c$ l'estimateur $T = c\,${t ? r`\overline{X}` : 'M'}$ de $\theta$ est-il sans biais ?**

${REEL}`,
answer: qa(N + 1, N), placeholder: 'Ex. : 7/6',
hint1: t ? r`Il faut $\mathbb{E}[T] = \theta$. Quelle est l'espérance de la moyenne ?` : r`Il faut $\mathbb{E}[T] = \theta$. Quelle est l'espérance de $M$ ? Cherche d'abord sa loi.`,
hint2: t ? r`Par linéarité, $\mathbb{E}\left[\overline{X}\right] = \mathbb{E}[X_{1}]$. Calcule cette espérance avec la densité.` : r`$\mathbb{P}(M \le x) = \left(\dfrac{x}{\theta}\right)^{${N}}$ pour $0 \le x \le \theta$. La densité de $M$ s'obtient en dérivant.`,
solution: (t ? r`Par linéarité, $\mathbb{E}\left[\overline{X}\right] = \mathbb{E}[X_{1}] = \displaystyle\int_0^{\theta} x \times ${k === 1 ? r`\dfrac{1}{\theta}` : r`\dfrac{${k}${pw('x', k - 1)}}{\theta^{${k}}}`}\,dx = \dfrac{${k === 1 ? '' : k}\theta}{${k + 1}}$.

On veut $c\,\mathbb{E}\left[\overline{X}\right] = \theta$, donc $c = ${ff(N + 1, N)}$. La taille de l'échantillon ne joue aucun rôle ici.` : r`**Loi de $M$.** Pour $0 \le x \le \theta$, $\mathbb{P}(X_{1} \le x) = ${k === 1 ? r`\dfrac{x}{\theta}` : r`\left(\dfrac{x}{\theta}\right)^{${k}}`}$, donc par indépendance $\mathbb{P}(M \le x) = \left(\dfrac{x}{\theta}\right)^{${N}}$. La densité de $M$ est $\dfrac{${N}x^{${N - 1}}}{\theta^{${N}}}$.

**Espérance.** $$\mathbb{E}[M] = \int_0^{\theta} \dfrac{${N}x^{${N}}}{\theta^{${N}}}\,dx = \dfrac{${N}}{${N + 1}}\,\theta.$$

Le maximum sous-estime $\theta$ en moyenne. On veut $c\,\mathbb{E}[M] = \theta$, donc $c = ${ff(N + 1, N)}$.`).replace('{1}x', '{x')
});
};
const prcConjointe = () => {
const i = rnd(0, 2), j = rnd(0, 2), c = (j + 1) * (i + j + 2), mono = [i ? pw('x', i) : '', j ? pw('y', j) : ''].join(''), f = c + mono, t = rnd(0, 3), k = rnd(2, 5); let q, num, den, sol;
if (t === 0) { q = r`\mathbb{E}[X]`; num = i + j + 2; den = i + j + 3; sol = r`Avec cette densité marginale, $\mathbb{E}[X] = \displaystyle\int_0^{\,1} ${i + j + 2}${pw('x', i + j + 2)}\,dx = ${ff(num, den)}$.`; }
if (t === 1) { q = r`\mathbb{E}[Y]`; num = c; den = (j + 2) * (i + j + 3); sol = r`Pour l'espérance de $Y$, on intègre $y\,f(x, y)$ sur le triangle :
$$\mathbb{E}[Y] = \int_0^{\,1} \left(\int_0^x ${c}${i ? pw('x', i) : ''}${pw('y', j + 1)}\,dy\right)dx = \int_0^{\,1} ${ff(c, j + 2)}${pw('x', i + j + 2)}\,dx = ${ff(num, den)}.$$`; }
if (t === 2) { q = r`\mathbb{P}\left(X \le \dfrac{1}{${k}}\right)`; num = 1; den = k ** (i + j + 2); sol = r`Avec cette densité marginale, $\mathbb{P}\left(X \le \dfrac{1}{${k}}\right) = \displaystyle\int_0^{1/${k}} ${i + j + 2}${pw('x', i + j + 1)}\,dx = \left(\dfrac{1}{${k}}\right)^{${i + j + 2}} = ${ff(num, den)}$.`; }
if (t === 3) { q = r`\mathbb{P}\left(Y \le \dfrac{X}{${k}}\right)`; num = 1; den = k ** (j + 1); sol = r`L'événement impose $0 < y \le \frac{x}{${k}}$ :
$$\mathbb{P}\left(Y \le \dfrac{X}{${k}}\right) = \int_0^{\,1} \left(\int_0^{x/${k}} ${f}\,dy\right)dx = \int_0^{\,1} ${ff(i + j + 2, den)}${pw('x', i + j + 1)}\,dx = ${ff(num, den)}.$$`; }
return exo({
title: 'Couple de densité donnée sur un triangle', skill: 'Calculer avec une densité conjointe',
statement: r`Le couple $(X, Y)$ a pour densité
$$f(x, y) = \begin{cases} ${f} & \text{si } 0 < y < x < 1 \\ 0 & \text{sinon} \end{cases}$$

**Calculer $${q}$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 3/8',
hint1: r`Dessine le domaine où la densité n'est pas nulle : c'est un triangle, pas le carré.`, hint2: r`À $x$ fixé dans $]0 ; 1[$, $y$ ne varie que de $0$ à ${t === 3 ? r`$\frac{x}{${k}}$ pour l'événement étudié` : '$x$'}.`,
solution: r`Le domaine est le triangle $0 < y < x < 1$ : à $x$ fixé, $y$ varie de $0$ à $x$.

${t === 0 || t === 2 ? r`**Loi de $X$.** Pour $0 < x < 1$, $f_X(x) = \displaystyle\int_0^x ${f}\,dy = ${i + j + 2}${pw('x', i + j + 1)}$.

` : ''}${sol}

$X$ et $Y$ ne sont pas indépendantes : le domaine n'est pas un rectangle, et connaître $X$ limite les valeurs de $Y$.`
});
};
const prcRejet = () => {
const [al, z] = pick([[r`5\,\%`, 1.645], [r`1\,\%`, 2.326], [r`10\,\%`, 1.282]]), n = pick([4, 16, 25, 64, 100, 400]), s = rnd(1, 12), m = rnd(10, 90), haut = Math.random() < 0.6, e = AR(z * s / Math.sqrt(n)), c = AR(haut ? m + e : m - e), S = haut ? '>' : '<';
return exo({
title: 'Région de rejet d\'un test unilatéral', skill: 'Construire la région de rejet d\'un test',
statement: r`On mesure $${n}$ valeurs indépendantes de loi $\mathcal{N}(\mu, \sigma^2)$, avec $\sigma = ${s}$ connu. On teste
$$H_0 : \mu = ${m} \qquad \text{contre} \qquad H_1 : \mu ${S} ${m}$$
au niveau $${al}$. On rejette $H_0$ quand la moyenne observée $\overline{x}$ vérifie $\overline{x} ${haut ? r`\ge` : r`\le`} c$. On donne $\Phi(${dec(z)}) \approx ${dec({ 1.645: 0.95, 2.326: 0.99, 1.282: 0.9 }[z])}$.

**Calculer $c$.**

*Écrire la valeur décimale obtenue avec ce nombre, sans arrondir.*`,
answer: dt(c), placeholder: 'Ex. : 21,316',
hint1: r`Quelle est la loi de $\overline{X}$ si $H_0$ est vraie ? Quelles valeurs de $\overline{X}$ font penser à $H_1$ ?`, hint2: r`Sous $H_0$, $\dfrac{\overline{X} - ${m}}{${s}/\sqrt{${n}}}$ suit $\mathcal{N}(0, 1)$. Tout le risque est du même côté : on utilise $${dec(z)}$ et non le quantile d'un test bilatéral.`,
solution: r`Si $H_0$ est vraie, $\overline{X}$ suit la loi normale d'espérance $${m}$ et d'écart-type $\dfrac{${s}}{\sqrt{${n}}} = ${dec(AR(s / Math.sqrt(n)))}$.

On rejette pour les ${haut ? 'grandes' : 'petites'} valeurs, car elles sont en faveur de $H_1$. On veut $\mathbb{P}(\overline{X} ${haut ? r`\ge` : r`\le`} c) = ${al}$ sous $H_0$, donc
$$c = ${m} ${haut ? '+' : '-'} ${dec(z)} \times ${dec(AR(s / Math.sqrt(n)))} = ${dec(c)}.$$

Le quantile d'un test bilatéral serait plus grand : il partage le risque entre les deux côtés.`
});
};
const prcRisque = () => {
const m = rnd(1, 9), s = rnd(1, 9), n = rnd(2, 12), N = n * m * m, D = N + s * s;
if (Math.random() < 0.5) return exo({
title: 'Réduire le risque en acceptant un biais', skill: 'Comparer le biais et la variance d\'un estimateur',
statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, d'espérance $\mu$ et de variance $\sigma^2$. Pour estimer $\mu$, on étudie $T_c = c\,\overline{X}$, où $c$ est une constante.

**Quand $\mu = ${m}$ et $\sigma = ${s}$, pour quelle valeur de $c$ le risque quadratique $\mathbb{E}\left[(T_c - \mu)^2\right]$ est-il minimal ?**

${REEL}`,
answer: qa(N, D), placeholder: 'Ex. : 16/17',
hint1: r`Écris le risque comme somme de la variance et du carré du biais.`, hint2: r`$\text{Var}(T_c) = c^2\,\dfrac{\sigma^2}{n}$ et le biais vaut $(c - 1)\mu$. Le risque est un trinôme en $c$.`,
solution: r`Le biais de $T_c$ est $c\mu - \mu = (c - 1)\mu$, et sa variance est $c^2\,\dfrac{\sigma^2}{n}$. Le risque est donc
$$R(c) = c^2 \times ${ff(s * s, n)} + (c - 1)^2 \times ${m * m}.$$

Sa dérivée est $R'(c) = 2c \times ${ff(s * s, n)} + 2(c - 1) \times ${m * m}$. Elle s'annule pour
$$c = \dfrac{${m * m}}{${m * m} + ${ff(s * s, n)}} = ${ff(N, D)}.$$

Le trinôme a un coefficient dominant positif : c'est un minimum. Comme $c < 1$, l'estimateur le moins risqué est biaisé. Mais ce $c$ dépend de $\mu$, qui est inconnu : on ne peut pas l'utiliser tel quel.`
});
const q = rnd(2, 5), p = q - 1, num = p * p * s * s + n * m * m, den = q * q * n;
return exo({
title: 'Réduire le risque en acceptant un biais', skill: 'Comparer le biais et la variance d\'un estimateur',
statement: r`$X_{1}, \dots, X_{${n}}$ sont indépendantes, d'espérance $\mu$ et de variance $\sigma^2$. Pour estimer $\mu$, on utilise $T = ${ff(p, q)}\,\overline{X}$.

**Quand $\mu = ${m}$ et $\sigma = ${s}$, calculer le risque quadratique $\mathbb{E}\left[(T - \mu)^2\right]$.**

${REEL}`,
answer: qa(num, den), placeholder: 'Ex. : 16/17',
hint1: r`Ce risque n'est pas seulement une variance, car $T$ est biaisé.`, hint2: r`$\mathbb{E}\left[(T - \mu)^2\right] = \text{Var}(T) + (\mathbb{E}[T] - \mu)^2$.`,
solution: r`**Biais.** $\mathbb{E}[T] - \mu = ${ff(p, q)} \times ${m} - ${m} = ${ff(-m, q)}$.

**Variance.** $\text{Var}(T) = \left(${ff(p, q)}\right)^2 \times \dfrac{${s * s}}{${n}} = ${ff(p * p * s * s, den)}$.

**Risque.** $$\mathbb{E}\left[(T - \mu)^2\right] = ${ff(p * p * s * s, den)} + ${ff(m * m, q * q)} = ${ff(num, den)}.$$

Celui de $\overline{X}$ est $\dfrac{${s * s}}{${n}}${pgcd(s * s, n) > 1 ? ` = ${ff(s * s, n)}` : ''}$ : ici, l'estimateur biaisé $T$ est ${num * n < s * s * den ? 'meilleur' : num * n === s * s * den ? 'aussi bon' : 'moins bon'}.`
});
};
const prcErreur = () => {
const k = rnd(2, 6), n = pick([25, 36, 49, 64, 100]), m = rnd(5, 40), b = pick([
{ intro: r`Un étudiant cherche la densité de $Y = X^2$, où $X$ suit la loi uniforme sur $[-1 ; 1]$.`, fausse: 2,
lignes: [r`$X$ a pour densité $\dfrac{1}{2}$ sur $[-1 ; 1]$, et $Y$ prend ses valeurs dans $[0 ; 1]$.`, r`Pour $0 < y < 1$, $\mathbb{P}(Y \le y) = \mathbb{P}(X \le \sqrt{y}) = \dfrac{1 + \sqrt{y}}{2}$.`, r`En dérivant, $f_Y(y) = \dfrac{1}{4\sqrt{y}}$ sur $]0 ; 1[$.`],
pourquoi: r`$X^2 \le y$ équivaut à $-\sqrt{y} \le X \le \sqrt{y}$ : les valeurs négatives de $X$ sont oubliées.`, correction: r`$\mathbb{P}(Y \le y) = \mathbb{P}(-\sqrt{y} \le X \le \sqrt{y}) = \sqrt{y}$, donc $f_Y(y) = \frac{1}{2\sqrt{y}}$. Son intégrale sur $]0 ; 1[$ vaut bien $1$, alors que celle de l'étudiant vaut $\frac{1}{2}$.` },
{ intro: r`Avec $${n}$ mesures de loi $\mathcal{N}(\mu, ${k * k})$, une étudiante a trouvé une moyenne $\overline{x} = ${m}$. Elle construit un intervalle de confiance.`, fausse: 4,
lignes: [r`$\overline{X}$ suit la loi $\mathcal{N}\left(\mu, \dfrac{${k * k}}{${n}}\right)$.`, r`Donc $\mathbb{P}\left(|\overline{X} - \mu| \le 1{,}96 \times \dfrac{${k}}{${Math.sqrt(n)}}\right) \approx 0{,}95$.`, r`L'intervalle calculé est $I = \left[${m} - 1{,}96 \times \dfrac{${k}}{${Math.sqrt(n)}}\, ;\, ${m} + 1{,}96 \times \dfrac{${k}}{${Math.sqrt(n)}}\right]$.`, r`La probabilité que le nombre $\mu$ soit dans cet intervalle $I$ est donc $0{,}95$.`],
pourquoi: r`$I$ est un intervalle fixé et $\mu$ est un nombre : plus rien n'est aléatoire. Soit $\mu$ est dans $I$, soit il n'y est pas.`, correction: r`Le niveau $95\,\%$ décrit la méthode : sur un grand nombre d'échantillons, environ $95\,\%$ des intervalles ainsi calculés contiennent $\mu$.` },
{ intro: r`Un étudiant étudie $X$ de loi $\mathcal{N}(0, 1)$ et $Y = ${k}X^2$.`, fausse: 3,
lignes: [r`La densité de $X$ est paire, donc $\mathbb{E}[X] = 0$ et $\mathbb{E}[X^3] = 0$.`, r`$\text{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\,\mathbb{E}[Y] = ${k}\,\mathbb{E}[X^3] = 0$.`, r`La covariance est nulle, donc $X$ et $Y$ sont indépendantes.`, r`On en déduit $\mathbb{P}(|X| \le 1 \text{ et } Y \le ${k}) = \mathbb{P}(|X| \le 1)\,\mathbb{P}(Y \le ${k})$.`],
pourquoi: r`Une covariance nulle n'entraîne pas l'indépendance. L'implication est vraie si $(X, Y)$ est un vecteur gaussien, ce qui n'est pas le cas ici.`, correction: r`$Y$ est une fonction de $X$. Les événements $\{|X| \le 1\}$ et $\{Y \le ${k}\}$ sont égaux : la probabilité de leur intersection est $\mathbb{P}(|X| \le 1)$, et non son carré.` },
{ intro: r`Une étudiante teste $H_0 : \mu = ${m}$ contre $H_1 : \mu \neq ${m}$, au niveau $5\,\%$, avec $${n}$ mesures gaussiennes d'écart-type connu.`, fausse: 4,
lignes: [r`Sous $H_0$, la statistique $Z = \sqrt{${n}}\,\dfrac{\overline{X} - ${m}}{\sigma}$ suit la loi $\mathcal{N}(0, 1)$.`, r`On rejette $H_0$ si $|Z| \ge 1{,}96$.`, r`Les mesures donnent $z = 1{,}${k}$, donc on ne rejette pas $H_0$ au niveau $5\,\%$.`, r`On a donc démontré, avec un risque d'erreur de $5\,\%$, que $\mu = ${m}$.`],
pourquoi: r`Ne pas rejeter $H_0$ ne la démontre pas : une valeur de $\mu$ proche de $${m}$ donnerait souvent le même résultat.`, correction: r`On conclut seulement que les données ne contredisent pas $H_0$ au niveau $5\,\%$. Le nombre $5\,\%$ est la probabilité de rejeter $H_0$ quand elle est vraie.` },
{ intro: r`Un étudiant estime le paramètre $\lambda$ d'une loi exponentielle avec $${n}$ variables indépendantes $X_i$. Il étudie $T = \dfrac{1}{\overline{X}}$.`, fausse: 3,
lignes: [r`L'espérance de la loi $\mathcal{E}(\lambda)$ est $\dfrac{1}{\lambda}$.`, r`Par linéarité, $\mathbb{E}\left[\overline{X}\right] = \dfrac{1}{\lambda}$.`, r`Donc $\mathbb{E}[T] = \dfrac{1}{\mathbb{E}\left[\overline{X}\right]} = \lambda$.`, r`L'estimateur $T$ est donc sans biais.`],
pourquoi: r`L'espérance d'un inverse n'est pas l'inverse de l'espérance : seule une fonction affine se comporte ainsi en général.`, correction: r`La somme $\sum X_i$ suit une loi gamma, et le calcul donne $\mathbb{E}[T] = \frac{${n}}{${n - 1}}\lambda$ : $T$ surestime $\lambda$ en moyenne. Il reste convergent.` },
{ intro: r`Une étudiante cherche la loi approchée de $S = X_{1} + \dots + X_{${n}}$, où les $X_i$ sont indépendantes, de même loi que $X$, d'espérance $${m}$ et de variance $${k}$.`, fausse: 3,
lignes: [r`Par linéarité, $\mathbb{E}[S] = ${n} \times ${m} = ${n * m}$.`, r`Les variables sont indépendantes, de même loi et de variance finie : le théorème central limite s'applique.`, r`$S$ a la même loi que $${n}X$, donc $\text{Var}(S) = ${n}^2 \times ${k} = ${n * n * k}$.`, r`$S$ suit donc à peu près la loi $\mathcal{N}(${n * m}, ${n * n * k})$.`],
pourquoi: r`Additionner $${n}$ variables indépendantes n'est pas multiplier l'une d'elles par $${n}$ : les écarts se compensent en partie.`, correction: r`Par indépendance, les variances s'ajoutent : $\text{Var}(S) = ${n} \times ${k} = ${n * k}$, et $S$ suit à peu près $\mathcal{N}(${n * m}, ${n * k})$.` }
]);
return G._errorQuestion(Object.assign({ sujet: 'raisonner avec des variables aléatoires', competence: 'Contrôler un raisonnement probabiliste ou statistique', indice: 'Pour chaque ligne, demande-toi quelle propriété est utilisée et si ses hypothèses sont vérifiées.', indice2: 'Repère ce qui est aléatoire et ce qui est fixé, et les formules valables seulement pour des variables indépendantes ou pour une fonction affine.' }, b), 'L3-PRC', 3);
};
const prcJuger = () => juger({
titre: 'Probabilités et statistique : juger des affirmations', competence: 'Connaître les hypothèses et les contre-exemples en probabilités',
sujet: r`Les variables aléatoires sont réelles et définies sur un même espace.`,
indice: r`Teste chaque affirmation sur des cas simples : une loi uniforme sur un petit intervalle, $Y = X^2$, $Y = -X$, une moyenne empirique.`,
vrai: [
propo(r`Si $X$ a une fonction de répartition $F$ continue et strictement croissante sur $\mathbb{R}$, alors $F(X)$ suit la loi uniforme sur $]0 ; 1[$.`, 1, r`$\mathbb{P}(F(X) \le u) = \mathbb{P}(X \le F^{-1}(u)) = u$.`),
propo(r`Si $X_n \to X$ en probabilité, alors $X_n \to X$ en loi.`, 1, r`C'est une implication du cours. La réciproque est fausse en général, mais vraie si la limite est constante.`),
propo(r`Si $(X, Y)$ est un vecteur gaussien et si $\text{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, 1, r`La matrice de covariance est diagonale, donc la fonction caractéristique du couple est un produit.`),
propo(r`Un estimateur biaisé peut avoir un risque quadratique plus petit qu'un estimateur sans biais.`, 1, r`Le risque est la somme de la variance et du carré du biais : un petit biais peut faire beaucoup baisser la variance.`),
propo(r`Quand on multiplie la taille de l'échantillon par $4$, la largeur de l'intervalle de confiance d'une moyenne ($\sigma$ connu) est divisée par $2$.`, 1, r`La largeur est proportionnelle à $\frac{1}{\sqrt{n}}$.`),
propo(r`Si $\mathbb{E}[(T_n - \theta)^2] \to 0$, alors $T_n \to \theta$ en probabilité.`, 1, r`D'après l'inégalité de Markov, $\mathbb{P}(|T_n - \theta| \ge \varepsilon) \le \frac{1}{\varepsilon^2}\mathbb{E}[(T_n - \theta)^2]$.`)
],
faux: [
propo(r`Une densité ne prend que des valeurs inférieures ou égales à $1$.`, 0, r`La densité de la loi uniforme sur $\left[0 ; \frac{1}{2}\right]$ vaut $2$. C'est l'intégrale qui vaut $1$.`),
propo(r`Si $X$ et $Y$ suivent des lois normales, alors $X + Y$ suit une loi normale.`, 0, r`Il faut que le couple soit gaussien, par exemple par indépendance. Si $X$ est normale centrée et si $Y = \varepsilon X$, où $\varepsilon = \pm 1$ est un signe tiré à pile ou face, indépendamment de $X$, alors $Y$ est normale et $X + Y$ est nulle avec une probabilité $\frac{1}{2}$.`),
propo(r`Si $X_n \to X$ en loi, alors $X_n - X \to 0$ en loi.`, 0, r`Si $X$ suit $\mathcal{N}(0, 1)$ et $X_n = -X$, toutes les $X_n$ ont la loi de $X$, mais $X_n - X = -2X$.`),
propo(r`La $p$-valeur d'un test est la probabilité que $H_0$ soit vraie.`, 0, r`C'est la probabilité, calculée en supposant $H_0$ vraie, d'une valeur au moins aussi extrême que celle observée.`),
propo(r`Si $T$ est un estimateur sans biais de $\theta$, alors $T^2$ est un estimateur sans biais de $\theta^2$.`, 0, r`$\mathbb{E}[T^2] = \theta^2 + \text{Var}(T)$, qui dépasse $\theta^2$ dès que $T$ n'est pas constante.`),
propo(r`Toute variable à densité a une espérance.`, 0, r`La loi de Cauchy, de densité $\frac{1}{\pi(1 + x^2)}$, n'en a pas : $\int \frac{|x|}{1 + x^2}\,dx$ diverge.`)
]
});
const prcOrdre = () => pick([
() => preuve('inégalité de Bienaymé-Tchebychev', r`$X$ admet une variance, et $a > 0$. On veut montrer que $\mathbb{P}(|X - \mathbb{E}[X]| \ge a) \le \dfrac{\text{Var}(X)}{a^2}$, sans admettre l'inégalité de Markov.`, [
r`On pose $Y = (X - \mathbb{E}[X])^2$. C'est une variable positive, d'espérance $\text{Var}(X)$.`,
r`On compare cette variable $Y$ à une indicatrice : $a^2\,\mathbf{1}_{\{Y \ge a^2\}} \le Y$, que $Y$ dépasse $a^2$ ou non.`,
r`En prenant l'espérance de cette inégalité, on obtient $a^2\,\mathbb{P}(Y \ge a^2) \le \mathbb{E}[Y] = \text{Var}(X)$.`,
r`Or les événements $\{Y \ge a^2\}$ et $\{|X - \mathbb{E}[X]| \ge a\}$ sont égaux. On remplace, puis on divise par $a^2$.`
], r`on majore une indicatrice, puis on prend l'espérance : c'est l'idée de toutes les inégalités de ce type.`),
() => preuve('loi faible des grands nombres', r`$X_{1}, X_{2}, \dots$ sont indépendantes, de même loi, d'espérance $\mu$ et de variance $\sigma^2$. On veut montrer que $\overline{X}_n \to \mu$ en probabilité.`, [
r`Par linéarité, $\mathbb{E}\left[\sum_{i=1}^n X_i\right] = n\mu$. Par indépendance, $\text{Var}\left(\sum_{i=1}^n X_i\right) = n\sigma^2$.`,
r`On divise cette somme par $n$ : $\mathbb{E}\left[\overline{X}_n\right] = \mu$ et $\text{Var}\left(\overline{X}_n\right) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$.`,
r`Soit $\varepsilon > 0$. Avec cette espérance et cette variance, l'inégalité de Bienaymé-Tchebychev donne $\mathbb{P}(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$.`,
r`À $\varepsilon$ fixé, ce majorant tend vers $0$ quand $n \to +\infty$ : c'est la convergence en probabilité.`
], r`l'indépendance sert une seule fois, pour additionner les variances.`),
() => preuve('théorème central limite', r`Les $X_i$ sont i.i.d., d'espérance $\mu$ et de variance $\sigma^2 > 0$. On pose $Z_n = \dfrac{X_{1} + \dots + X_n - n\mu}{\sigma\sqrt{n}}$. On veut montrer que $Z_n \to \mathcal{N}(0, 1)$ en loi.`, [
r`On centre et on réduit : $Y_i = \frac{X_i - \mu}{\sigma}$. Ces variables sont i.i.d., centrées, de variance $1$, et $Z_n = \frac{1}{\sqrt{n}}\sum_{i=1}^n Y_i$.`,
r`Soit $\varphi$ la fonction caractéristique commune des $Y_i$. Par indépendance, celle de $Z_n$ est $\varphi\left(\frac{t}{\sqrt{n}}\right)^n$.`,
r`Comme $\mathbb{E}[Y_{1}] = 0$ et $\mathbb{E}[Y_{1}^2] = 1$, cette fonction $\varphi$ vérifie $\varphi(u) = 1 - \frac{u^2}{2} + o(u^2)$ en $0$.`,
r`On remplace $u$ par $\frac{t}{\sqrt{n}}$ : $\varphi\left(\frac{t}{\sqrt{n}}\right)^n = \left(1 - \frac{t^2}{2n} + o\left(\frac{1}{n}\right)\right)^n \to e^{-t^2/2}$, à $t$ fixé.`,
r`Cette limite est la fonction caractéristique de $\mathcal{N}(0, 1)$. Le théorème de Lévy permet de conclure.`
], r`tout vient du développement limité à l'ordre $2$ : c'est pourquoi seules l'espérance et la variance comptent.`),
() => preuve('un risque qui tend vers zéro donne un estimateur convergent', r`$T_n$ est un estimateur de $\theta$, de biais $b_n$, avec $b_n \to 0$ et $\text{Var}(T_n) \to 0$. On veut montrer que $T_n \to \theta$ en probabilité.`, [
r`On note $m_n = \mathbb{E}[T_n]$ et on écrit $T_n - \theta = (T_n - m_n) + b_n$.`,
r`On élève cette égalité au carré, puis on prend l'espérance : $\mathbb{E}\left[(T_n - \theta)^2\right] = \text{Var}(T_n) + 2b_n\,\mathbb{E}[T_n - m_n] + b_n^2$.`,
r`Le terme du milieu est nul, car $\mathbb{E}[T_n] = m_n$. Le risque vaut donc $\text{Var}(T_n) + b_n^2$, et il tend vers $0$.`,
r`Soit $\varepsilon > 0$. L'inégalité de Markov, appliquée à $(T_n - \theta)^2$, donne $\mathbb{P}(|T_n - \theta| \ge \varepsilon) \le \frac{1}{\varepsilon^2}\mathbb{E}\left[(T_n - \theta)^2\right]$.`,
r`Le membre de droite est le risque divisé par $\varepsilon^2$ : il tend vers $0$, ce qui prouve la convergence en probabilité.`
], r`le risque se décompose en variance plus carré du biais. S'il tend vers $0$, l'estimateur est convergent.`),
() => preuve('variance empirique sans biais', r`Les $X_i$ sont i.i.d., d'espérance $\mu$ et de variance $\sigma^2$. On veut montrer que $S_n^2 = \dfrac{1}{n - 1}\displaystyle\sum_{i=1}^n \left(X_i - \overline{X}_n\right)^2$ est un estimateur sans biais de $\sigma^2$.`, [
r`On pose $Y_i = X_i - \mu$. Ces variables sont centrées, de variance $\sigma^2$, et $X_i - \overline{X}_n = Y_i - \overline{Y}_n$.`,
r`On développe les carrés avec ces $Y_i$ : $\sum\left(Y_i - \overline{Y}_n\right)^2 = \sum Y_i^2 - n\,\overline{Y}_n^{\,2}$.`,
r`On prend l'espérance de chacun de ces deux termes : $\mathbb{E}\left[\sum Y_i^2\right] = n\sigma^2$ et $\mathbb{E}\left[n\,\overline{Y}_n^{\,2}\right] = n \times \frac{\sigma^2}{n} = \sigma^2$.`,
r`Par différence, la somme des carrés des écarts a pour espérance $(n - 1)\sigma^2$.`,
r`En divisant par $n - 1$, on obtient $\mathbb{E}\left[S_n^2\right] = \sigma^2$.`
], r`on divise par $n - 1$ et non par $n$, car la moyenne empirique suit les données et réduit un peu les écarts.`)
])();
const prcVraisemblance = () => {
const n = rnd(3, 6), t = rnd(0, 6), D = (l) => l.join(r`\ ;\ `); let f, dom = 'x > 0', data, num, den = 1, ll, sol, x;
if (t === 0) { const N = rnd(8, 30), s = rnd(3, 40); f = r`\theta\,x^{\theta - 1}`; dom = '0 < x < 1'; data = r`$${N}$ observations, avec $\displaystyle\sum_{i=1}^{${N}} \ln x_i = -${s}$`; num = N; den = s; ll = r`${N}\ln\theta - ${s}(\theta - 1)`; sol = r`\dfrac{${N}}{\theta} - ${s}`; }
if (t === 1) { const N = rnd(8, 30), s = rnd(3, 40); f = r`\dfrac{\theta}{x^{\theta + 1}}`; dom = 'x > 1'; data = r`$${N}$ observations, avec $\displaystyle\sum_{i=1}^{${N}} \ln x_i = ${s}$`; num = N; den = s; ll = r`${N}\ln\theta - ${s}(\theta + 1)`; sol = r`\dfrac{${N}}{\theta} - ${s}`; }
if (t === 2) { x = Array.from({ length: n }, () => rnd(1, 7)); const s = x.reduce((a, b) => a + b * b, 0); f = r`\dfrac{x}{\theta}\,e^{-x^2/(2\theta)}`; data = `$${D(x)}$`; num = s; den = 2 * n; ll = r`-${n}\ln\theta - \dfrac{${s}}{2\theta} + \text{constante}`; sol = r`-\dfrac{${n}}{\theta} + \dfrac{${s}}{2\theta^2}`; }
if (t === 3) { x = Array.from({ length: n }, () => rnd(1, 9)); const s = x.reduce((a, b) => a + b, 0), k = rnd(2, 4); f = r`\dfrac{\theta^{${k}}${pw('x', k - 1)}}{${fact(k - 1)}}\,e^{-\theta x}`; if (k === 2) f = r`\theta^2x\,e^{-\theta x}`; data = `$${D(x)}$`; num = k * n; den = s; ll = r`${k * n}\ln\theta - ${s}\theta + \text{constante}`; sol = r`\dfrac{${k * n}}{\theta} - ${s}`; }
if (t === 4) { do { x = Array.from({ length: n }, () => rnd(1, 30)); } while (x.filter((y) => y === Math.max(...x)).length > 1); f = r`\dfrac{1}{\theta}`; dom = r`0 \le x \le \theta`; data = `$${D(x)}$`; num = Math.max(...x); }
if (t === 5) { do { x = Array.from({ length: pick([3, 5, 7]) }, () => rnd(1, 30)); } while (new Set(x).size < x.length); f = r`\dfrac{1}{2}\,e^{-|x - \theta|}`; dom = r`x \in \mathbb{R}`; data = `$${D(x)}$`; num = [...x].sort((a, b) => a - b)[(x.length - 1) / 2]; }
if (t === 6) { do { x = Array.from({ length: n }, () => rnd(1, 30)); } while (x.filter((y) => y === Math.min(...x)).length > 1); f = r`e^{-(x - \theta)}`; dom = r`x \ge \theta`; data = `$${D(x)}$`; num = Math.min(...x); }
const corr = t <= 3 ? r`**Log-vraisemblance.** $\ln L(\theta) = ${ll}$.

**Dérivée.** $(\ln L)'(\theta) = ${sol}$. Elle est positive avant sa seule racine $\theta = ${ff(num, den)}$ et négative après : c'est bien un maximum.

Donc $\hat{\theta} = ${ff(num, den)}$.` : t === 4 ? r`La vraisemblance vaut $L(\theta) = \dfrac{1}{\theta^{${n}}}$ si **toutes** les observations sont dans $[0 ; \theta]$, c'est-à-dire si $\theta \ge ${num}$, et $0$ sinon.

La fonction $\frac{1}{\theta^{${n}}}$ est décroissante : on prend le plus petit $\theta$ permis, $\hat{\theta} = \max(x_i) = ${num}$.

Dériver ne donnerait rien ici : la dérivée ne s'annule jamais, et le maximum est atteint au bord.` : t === 5 ? r`$\ln L(\theta) = -${x.length}\ln 2 - \displaystyle\sum_i |x_i - \theta|$. Il faut donc rendre minimale la somme des distances de $\theta$ aux observations.

Dans l'ordre croissant : $${D([...x].sort((a, b) => a - b))}$. Quand $\theta$ augmente un peu, la somme augmente de $1$ par observation située à gauche et diminue de $1$ par observation située à droite. Le minimum est atteint quand il y en a autant de chaque côté : c'est la **médiane**, $\hat{\theta} = ${num}$.

Avec une loi normale, on trouverait la moyenne : l'estimateur dépend du modèle choisi.` : r`La vraisemblance vaut $L(\theta) = e^{${n}\theta - ${x.reduce((a, b) => a + b, 0)}}$ si **toutes** les observations sont supérieures ou égales à $\theta$, c'est-à-dire si $\theta \le ${num}$, et $0$ sinon.

Cette expression est croissante en $\theta$ : on prend le plus grand $\theta$ permis, $\hat{\theta} = \min(x_i) = ${num}$.

Dériver ne donnerait rien ici : la dérivée ne s'annule jamais, et le maximum est atteint au bord.`;
return exo({
title: 'Maximum de vraisemblance : de la densité à l\'estimation', skill: 'Calculer une estimation du maximum de vraisemblance',
statement: r`On observe des valeurs indépendantes d'une loi de densité
$$f_\theta(x) = ${f} \quad \text{si } ${dom}, \qquad f_\theta(x) = 0 \quad \text{sinon},$$
où ${t === 5 || t === 6 ? r`$\theta \in \mathbb{R}$` : r`$\theta > 0$`} est inconnu. On a relevé ${data}.

**Calculer l'estimation $\hat{\theta}$ du maximum de vraisemblance.**

${REEL}`.replace(r`\quad \text{si } x \in \mathbb{R}, \qquad f_\theta(x) = 0 \quad \text{sinon},`, r`\quad \text{pour } x \in \mathbb{R},`),
answer: qa(num, den), placeholder: 'Ex. : 17/6',
hint1: r`Écris la vraisemblance : c'est le produit des densités $f_\theta(x_i)$, vu comme une fonction de $\theta$.${t === 4 || t === 6 ? r` Pour quels $\theta$ est-elle non nulle ?` : ''}`,
hint2: t <= 3 ? r`Prends le logarithme : le produit devient une somme. Dérive ensuite par rapport à $\theta$.` : t === 5 ? r`Maximiser $L$ revient à rendre minimale $\sum |x_i - \theta|$. Que se passe-t-il quand $\theta$ dépasse une observation ?` : r`Le domaine de la densité dépend de $\theta$. Étudie le sens de variation de $L$ là où elle n'est pas nulle.`,
solution: corr
});
};
const prcTaille = () => {
const [niv, z] = pick([[95, 196], [95, 196], [99, 258], [90, 164]]), prop = Math.random() < 0.5; let s, h, N, D;
do { h = prop ? pick([1, 2, 3, 4, 5]) : pick([1, 2, 5, 10, 20, 25, 50]); s = prop ? 1 : rnd(1, 15); N = prop ? z * z : (z * s) ** 2; D = prop ? 4 * h * h : h * h; } while (N / D > 20000 || N / D < 20 || N % D === 0);
const n = Math.ceil(N / D), H = h / 100, Z = z / 100;
return exo({
title: 'Taille d\'échantillon pour une précision donnée', skill: 'Choisir la taille d\'un échantillon',
statement: prop ? r`On veut estimer une proportion $p$ inconnue par un intervalle de confiance de niveau $${niv}\,\%$, de la forme $\hat{p} \pm ${dec(Z)}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$. La demi-largeur doit être au plus $${dec(H)}$, **quelle que soit** la proportion observée $\hat{p}$.

**Quelle est la plus petite taille $n$ qui convient ?**

*Écrire un entier.*` : r`Des mesures indépendantes suivent la loi $\mathcal{N}(\mu, \sigma^2)$, avec $\sigma = ${s}$ connu. On estime $\mu$ par l'intervalle de confiance de niveau $${niv}\,\%$ : $\overline{x} \pm ${dec(Z)}\,\dfrac{\sigma}{\sqrt{n}}$. La demi-largeur doit être au plus $${dec(H)}$.

**Quelle est la plus petite taille $n$ qui convient ?**

*Écrire un entier.*`,
answer: String(n), placeholder: 'Un entier',
hint1: prop ? r`Pour quelle valeur de $\hat{p}$ l'intervalle est-il le plus large ?` : r`Écris la condition sur la demi-largeur, puis isole $\sqrt{n}$.`,
hint2: prop ? r`$\hat{p}(1 - \hat{p}) \le \dfrac{1}{4}$, avec égalité pour $\hat{p} = \dfrac{1}{2}$. La condition devient $\dfrac{${dec(Z)}}{2\sqrt{n}} \le ${dec(H)}$.` : r`On trouve $\sqrt{n} \ge \dfrac{${dec(Z)}\,\sigma}{${dec(H)}}$. N'oublie pas d'élever au carré, puis d'arrondir à l'entier **supérieur**.`,
solution: prop ? r`La fonction $x \mapsto x(1 - x)$ est maximale en $\frac{1}{2}$, où elle vaut $\frac{1}{4}$. La demi-largeur est donc au plus $${dec(Z)}\sqrt{\dfrac{1}{4n}} = \dfrac{${dec(Z)}}{2\sqrt{n}}$, valeur atteinte si $\hat{p} = \frac{1}{2}$.

On veut $\dfrac{${dec(Z)}}{2\sqrt{n}} \le ${dec(H)}$, soit
$$n \ge \left(\dfrac{${dec(Z)}}{2 \times ${dec(H)}}\right)^2 \approx ${dec(+(N / D).toFixed(2))}.$$

Le plus petit entier est $${mille(n)}$. Pour une précision deux fois meilleure, il faudrait environ quatre fois plus d'observations.` : r`On veut $${dec(Z)} \times \dfrac{${s}}{\sqrt{n}} \le ${dec(H)}$, soit
$$n \ge \left(\dfrac{${dec(Z)} \times ${s}}{${dec(H)}}\right)^2 \approx ${dec(+(N / D).toFixed(2))}.$$

Le plus petit entier est $${mille(n)}$. Pour une précision deux fois meilleure, il faudrait environ quatre fois plus de mesures.`
});
};
const prcSeuil = () => {
let mu, s, C, n; const z = (k) => (C - k * mu) / (s * Math.sqrt(k)), k0 = rnd(30, 120);
const ctx = pick([
['Une charge de camion', r`Des colis ont des masses indépendantes et de même loi, d'espérance $%m$ kg et d'écart-type $%s$ kg. Un camion peut transporter $%C$ kg.`, 'colis peut-on charger', 'que la charge maximale soit respectée', [8, 40]],
['Une file', r`Les durées de traitement de dossiers sont indépendantes et de même loi, d'espérance $%m$ minutes et d'écart-type $%s$ minutes. On dispose de $%C$ minutes.`, 'dossiers peut-on accepter', 'que tout soit traité dans le temps disponible', [4, 15]],
['Un câble', r`Des piles ont des durées de vie indépendantes et de même loi, d'espérance $%m$ heures et d'écart-type $%s$ heures. On les utilise l'une après l'autre dans un appareil. On étudie leur durée totale, qui ne doit pas dépasser $%C$ heures.`, 'piles peut-on prévoir', 'que la durée totale ne dépasse pas cette limite', [10, 30]]
]);
do { mu = rnd(...ctx[4]); s = rnd(Math.max(2, Math.round(mu / 6)), Math.round(mu / 2)); C = Math.round((k0 * mu + 1.645 * s * Math.sqrt(k0)) / 10) * 10 + rnd(-1, 2) * 10; for (n = 1; z(n + 1) >= 1.645; n++); } while (n < 30 || z(n) - 1.645 < 0.04 || 1.645 - z(n + 1) < 0.04);
const racine = (-1.645 * s + Math.sqrt((1.645 * s) ** 2 + 4 * mu * C)) / (2 * mu), M = (x) => (x >= 1000 ? mille(x) : x);
return exo({
title: 'Théorème central limite à l\'envers : trouver l\'effectif', skill: 'Résoudre un problème inverse avec le théorème central limite',
statement: ctx[1].replace('%m', mu).replace('%s', s).replace('%C', M(C)) + r`

On utilise l'approximation du théorème central limite et $\Phi(1{,}645) \approx 0{,}95$.

**Combien de ${ctx[2]} au plus pour ${ctx[3]} avec une probabilité d'au moins $0{,}95$ ?**

*Écrire un entier.*`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Note $n$ l'effectif et $S_n$ le total. Quelles sont son espérance et sa variance ? Écris la condition sur la variable centrée réduite.`, hint2: r`On obtient $${mu}n + 1{,}645 \times ${s === 1 ? '' : s}\sqrt{n} \le ${M(C)}$. Pose $u = \sqrt{n}$ : c'est une inéquation du second degré.`.replace(r`\times \sqrt`, r`\sqrt`),
solution: r`Le total $S_n$ a pour espérance $${mu}n$ et pour écart-type $${s === 1 ? '' : s}\sqrt{n}$. D'après le théorème central limite,
$$\mathbb{P}(S_n \le ${M(C)}) \approx \Phi\left(\dfrac{${M(C)} - ${mu}n}{${s === 1 ? '' : s}\sqrt{n}}\right).$$

Il faut $\dfrac{${M(C)} - ${mu}n}{${s === 1 ? '' : s}\sqrt{n}} \ge 1{,}645$. Avec $u = \sqrt{n}$, cela s'écrit
$$${mu}u^2 + ${dec(AR(1.645 * s))}\,u - ${M(C)} \le 0.$$

La racine positive est $u \approx ${dec(+racine.toFixed(3))}$, donc $n \le u^2 \approx ${dec(+(racine * racine).toFixed(2))}$. Le plus grand entier est $${n}$.

**Contrôle.** Le quotient vaut environ $${dec(+z(n).toFixed(2))}$ pour $n = ${n}$ et $${dec(+z(n + 1).toFixed(2))}$ pour $n = ${n + 1}$. Diviser simplement $${M(C)}$ par $${mu}$ donnerait $${Math.floor(C / mu)}$, trop optimiste : la limite serait dépassée environ une fois sur deux.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-PRC'(tier) {
return tire(tier, {
1: [prcMaximum, prcRepartition, prcTchebychev],
2: [prcFigure, prcTransformee, prcCaracteristique],
3: [prcCorriger, prcConjointe, prcRejet, prcRisque, prcErreur, prcJuger, prcOrdre],
4: [prcVraisemblance, prcTaille, prcSeuil, prcOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-PRC"] = "5b0c22";
