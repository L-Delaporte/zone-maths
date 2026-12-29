// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_PRB(tier) {
const more = this._L23_more('L2PRB', tier);
if (more) return more;
if (tier === 1) {
let xs;
do { xs = [this.randInt(-5, 10), this.randInt(-5, 10), this.randInt(-5, 10)].sort((a, b) => a - b); } while (new Set(xs).size < 3);
const p1 = this.randInt(1, 7), p2 = this.randInt(1, 8 - p1), p3 = 10 - p1 - p2;
const ps = [p1, p2, p3];
const e10 = xs[0] * p1 + xs[1] * p2 + xs[2] * p3;
const ans = this.dec(e10 / 10);
return this.makeMcq('L2-PRB', 1, 'Espérance d\'une variable aléatoire discrète',
'Calculer $E(X) = \\sum x_i P(X = x_i)$',
`Une variable aléatoire $X$ suit la loi : $\\begin{array}{c|c:c:c} x_i & ${xs.join(' & ')} \\\\ \\hline P(X = x_i) & ${ps.map((p) => this.dec(p / 10)).join(' & ')} \\end{array}$. Calculer $E(X)$.`,
`$E(X) = ${ans}$`,
[[this.dec((xs[0] + xs[1] + xs[2]) / 3, 2), 'C\'est la moyenne simple des trois valeurs, comme si elles étaient équiprobables : chacune compte selon sa probabilité.'], [this.dec(e10), 'Les probabilités ont été comptées en dixièmes, $3$ au lieu de $0{,}3$ par exemple : il reste à diviser.'], [this.dec(-e10 / 10), 'Le signe du résultat est à revoir : reprendre la somme des produits en gardant le signe de chaque valeur.'], [this.dec((xs[0] * p3 + xs[1] * p2 + xs[2] * p1) / 10), 'Les probabilités ont été associées aux valeurs dans l\'ordre inverse : relire le tableau colonne par colonne.'], [this.dec((e10 - (xs[0] ? xs[0] * p1 : xs[2] * p3)) / 10), `Il manque un terme dans la somme : le produit de $${xs[0] || xs[2]}$ par sa probabilité.`]].map(([x, m]) => [`$E(X) = ${x}$`, m]),
'$E(X) = \\sum_i x_i \\, P(X = x_i)$.',
'Vérifie d\'abord que les probabilités somment à $1$.',
`$E(X) = ${xs.map((x, i) => `${this.paren(x)} \\times ${this.dec(ps[i] / 10)}`).join(' + ')} = ${ans}$.`
);
}
if (tier === 2) {
const n = this.randInt(2, 20) * 5, p10 = this.randInt(1, 9);
const ask = this.randChoice(['E', 'V']);
const E = n * p10 / 10, Vv = n * p10 * (10 - p10) / 100;
const val = ask === 'E' ? E : Vv;
const lab = ask === 'E' ? 'E(X)' : 'V(X)';
return this.makeMcq('L2-PRB', 2, 'Loi binomiale : espérance et variance',
'Utiliser $E(X) = np$ et $V(X) = np(1 - p)$',
`$X$ suit la loi binomiale $\\mathcal{B}(${n}, ${this.dec(p10 / 10)})$. Calculer $${lab}$.`,
`$${lab} = ${this.dec(val)}$`,
[ask === 'E' ? Vv : E, n * (p10 / 10) ** 2, n * p10 * (10 - p10) ** 2 / 1000, val + 1, n * (10 - p10) / 10].map((x) => `$${lab} = ${this.dec(x)}$`),
'$X$ compte les succès de $n$ épreuves de Bernoulli indépendantes de paramètre $p$.',
'$E(X) = np$ et $V(X) = np(1 - p)$.',
ask === 'E' ? `$E(X) = ${n} \\times ${this.dec(p10 / 10)} = ${this.dec(E)}$.` : `$V(X) = ${n} \\times ${this.dec(p10 / 10)} \\times ${this.dec((10 - p10) / 10)} = ${this.dec(Vv)}$.`
);
}
if (tier === 3) {
let a, b;
do { b = this.randInt(2, 10); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const ask = this.randChoice(['E2', 'Y', 'mem']);
const pS = this.frac(a, b), qS = this.frac(b - a, b);
const ctx = `On répète une épreuve de Bernoulli de paramètre $p = ${pS}$ de façon indépendante, et on note $X$ le rang du premier succès, de sorte que $X$ suit la loi géométrique $\\mathcal{G}\\left(${pS}\\right)$.`;
if (ask === 'E2') {
const ans = this.frac(b * (2 * b - a), a * a);
return this.makeMcq('L2-PRB', 3, 'Loi géométrique : moment d\'ordre 2',
'Relier $E(X^2)$ à l\'espérance et à la variance',
`${ctx} Calculer $E(X^2)$.`,
`$E(X^2) = ${ans}$`,
[this.frac(b * b, a * a), this.frac(b * (b - a), a * a), this.frac(2 * b * b, a * a), this.frac(2 * b - a, a)].filter((x) => x !== ans).map((x) => `$E(X^2) = ${x}$`),
'$E(X) = \\frac{1}{p}$ et $V(X) = \\frac{1 - p}{p^2}$.',
'La formule de König-Huygens $V(X) = E(X^2) - E(X)^2$ donne $E(X^2)$ à partir de $V(X)$ et de $E(X)$.',
`$E(X^2) = V(X) + E(X)^2 = \\frac{1 - p}{p^2} + \\frac{1}{p^2} = \\frac{2 - p}{p^2}$. Avec $p = ${pS}$ : $E(X^2) = \\frac{${this.frac(2 * b - a, b)}}{${this.frac(a * a, b * b)}} = ${ans}$.`
);
}
if (ask === 'Y') {
const T = (e, v) => `$E(Y) = ${e}$ et $V(Y) = ${v}$`;
const eY = this.frac(b - a, a), vY = this.frac(b * (b - a), a * a);
const ans = T(eY, vY);
return this.makeMcq('L2-PRB', 3, 'Nombre d\'échecs avant le premier succès',
'Transférer espérance et variance par une transformation affine',
`${ctx} On note $Y = X - 1$ le nombre d'échecs avant le premier succès. Calculer $E(Y)$ et $V(Y)$.`,
ans,
[[T(this.frac(b, a), vY), 'La variance est juste, mais cette espérance est celle de $X$ : que devient-elle quand on retranche $1$ à la variable ?'], [T(eY, this.frac(b - a, a * a)), `L'espérance est juste. Pour la variance, reprendre le quotient $\\frac{1 - p}{p^2}$ avec $p = ${pS}$ : une simplification est fausse.`], [T(eY, this.frac((b - a) * (b - a), a * a)), 'L\'espérance est juste, mais son carré n\'est pas la variance : comparer plutôt $V(X - 1)$ et $V(X)$.'], [T(this.frac(b - a, b), vY), 'La variance est juste, mais $1 - p$ est la probabilité d\'un échec, pas le nombre moyen d\'échecs.'], [T(this.frac(b, a), this.frac(b - a, a * a)), `Cette espérance est celle de $X$, pas de $Y$. Et le quotient $\\frac{1 - p}{p^2}$, avec $p = ${pS}$, est mal simplifié.`]].filter(([x]) => x !== ans),
'Pour des réels $\\alpha$ et $\\beta$ : $E(\\alpha X + \\beta) = \\alpha E(X) + \\beta$ et $V(\\alpha X + \\beta) = \\alpha^2 V(X)$.',
'$E(X) = \\frac{1}{p}$ et $V(X) = \\frac{1 - p}{p^2}$ ; une translation ne change pas la variance.',
`$E(Y) = E(X) - 1 = \\frac{1}{p} - 1 = \\frac{1 - p}{p} = ${eY}$ et $V(Y) = V(X) = \\frac{1 - p}{p^2} = ${vY}$.`
);
}
const m = this.randInt(2, 6), k = this.randInt(2, 3);
const pw = (x) => this.frac((b - a) ** x, b ** x);
const ans = pw(k);
const lab = `P(X > ${m + k} \\mid X > ${m})`;
return this.makeMcq('L2-PRB', 3, 'Loi géométrique : absence de mémoire',
'Calculer $P(X > n)$ et utiliser l\'absence de mémoire',
`${ctx} Calculer $${lab}$.`,
`$${lab} = ${ans}$`,
[[pw(m + k), `C'est $P(X > ${m + k})$ : la condition $X > ${m}$ n'a pas été prise en compte.`], [pw(m), `C'est $P(X > ${m})$, la probabilité de la condition : ce n'est pas elle qui est demandée.`], [this.frac((b - a) ** (k - 1) * a, b ** k), `C'est la probabilité que le premier succès arrive exactement à la $${k}$-ième épreuve supplémentaire, et non après.`], [this.frac(b ** k - (b - a) ** k, b ** k), `C'est la probabilité de l'événement contraire : au moins un succès au cours des $${k}$ épreuves supplémentaires.`], [this.frac(a ** k, b ** k), `C'est la probabilité de $${k}$ succès de suite : l'événement étudié impose-t-il des succès ou des échecs ?`], ...(2 * a === b && m === k ? [[pw(1), `Une seule épreuve supplémentaire a été comptée : combien y en a-t-il entre la $${m}$-ième et la $${m + k}$-ième ?`]] : [])].filter(([x]) => x !== ans).map(([x, m]) => [`$${lab} = ${x}$`, m]),
`L'événement $X > n$ signifie que les $n$ premières épreuves sont des échecs : $P(X > n) = (1 - p)^n$.`,
`$P(X > ${m + k} \\mid X > ${m}) = \\frac{P(X > ${m + k})}{P(X > ${m})}$, car l'événement $X > ${m + k}$ est inclus dans $X > ${m}$.`,
`Comme $\\{X > ${m + k}\\} \\subset \\{X > ${m}\\}$ : $${lab} = \\frac{(1 - p)^{${m + k}}}{(1 - p)^{${m}}} = (1 - p)^{${k}} = \\left(${qS}\\right)^{${k}} = ${ans}$. C'est $P(X > ${k})$ : la loi géométrique est sans mémoire.`
);
}
const l1 = this.randInt(1, 3), l2 = this.randInt(1, 3), k = this.randInt(0, 4);
const lam = l1 + l2;
const fact = [1, 1, 2, 6, 24][k];
const f = (num, den, lm) => { const c = this.frac(num, den); return `${c === '1' ? '' : c}e^{-${lm}}`; };
const ans = `$P(X + Y = ${k}) = ${f(lam ** k, fact, lam)}$`;
return this.makeMcq('L2-PRB', 4, 'Somme de variables de Poisson indépendantes',
'Utiliser la stabilité de la loi de Poisson par somme indépendante',
`$X$ et $Y$ sont indépendantes, $X \\sim \\mathcal{P}(${l1})$ et $Y \\sim \\mathcal{P}(${l2})$. Calculer $P(X + Y = ${k})$.`,
ans,
[[f((l1 * l2) ** k, fact, l1 * l2), 'Les deux paramètres ont été multipliés : comment se combinent les espérances de $X$ et de $Y$ dans celle de $X + Y$ ?'], [f(lam ** k, fact, l1 * l2), 'Le même paramètre doit figurer dans la puissance et dans l\'exponentielle : ici, ce sont deux nombres différents.'], [f(lam ** k, 1, lam), `Le paramètre est juste, mais la division par $${k}!$ a été oubliée.`], [f(l1 ** k * l2 ** k, fact * fact, lam), `C'est $P(X = ${k})\\,P(Y = ${k})$ : la somme $X + Y$ vaudrait alors $${2 * k}$, et non $${k}$.`], [f(lam ** (k + 1), fact * (k + 1), lam), `C'est la probabilité que $X + Y$ soit égale à $${k + 1}$ : relire l'événement demandé.`], ...(k === 0 ? [[`1 - e^{-${lam}}`, 'C\'est la probabilité de l\'événement contraire : au moins une des deux variables n\'est pas nulle.'], [`e^{-${l1}}`, 'C\'est $P(X = 0)$ : la variable $Y$ doit être nulle elle aussi.']] : (k === 1 || k === 3) && l1 * l2 === lam ? [[f(l1 ** k, fact, l1), `C'est $P(X = ${k})$ : la variable $Y$ n'a pas été prise en compte.`], [f(2 * l1 ** k, fact, l1), `Les probabilités $P(X = ${k})$ et $P(Y = ${k})$ ont été ajoutées : si une variable vaut $${k}$, combien doit valoir l'autre ?`]] : [])].map(([x, m]) => [`$P(X + Y = ${k}) = ${x}$`, m]),
'$X + Y \\sim \\mathcal{P}(\\lambda_1 + \\lambda_2)$ (fonctions génératrices ou produit de convolution).',
'$P(Z = k) = e^{-\\lambda}\\frac{\\lambda^k}{k!}$.',
`$X + Y \\sim \\mathcal{P}(${lam})$, donc $P(X + Y = ${k}) = e^{-${lam}} \\frac{${lam}^{${k}}}{${k}!} = ${f(lam ** k, fact, lam)}$.`
);
},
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
_L3pm(rows) {
return `\\begin{pmatrix} ${rows.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
},
_L2PRB_fams(tier) {
return {
1: [this._L2PRB_geoP, this._L2PRB_total],
2: [this._L2PRB_genE, this._L2PRB_poisVar],
3: [this._L2PRB_minGeo, this._L2PRB_cov],
4: [this._L2PRB_binSum, this._L2PRB_poisCond]
}[tier];
},
_L2PRB_geoP() {
let a, b;
do { b = this.randInt(2, 6); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const k = this.randInt(2, 4);
const num = (b - a) ** (k - 1) * a, den = b ** k;
return this.makeMcq('L2-PRB', 1, 'Probabilité pour une loi géométrique',
'Utiliser $P(X = k) = (1 - p)^{k-1} p$',
`$X$ suit la loi géométrique de paramètre $p = ${this.frac(a, b)}$ (rang du premier succès). Calculer $P(X = ${k})$.`,
`$P(X = ${k}) = ${this.frac(num, den)}$`,
[[this.frac(a ** (k - 1) * (b - a), den), 'Les rôles sont échangés : il faut des échecs, puis un seul succès.'], [this.frac((b - a) ** k * a, b ** (k + 1)), 'Un échec est compté en trop : le succès arrive au rang demandé, et non juste après.'], [this.frac((b - a) ** (k - 1), b ** (k - 1)), 'C\'est la probabilité de n\'avoir que des échecs avant ce rang : il manque le succès qui suit.'], [this.frac(a ** k, b ** k), 'C\'est la probabilité de n\'obtenir que des succès : ici, le premier succès n\'arrive qu\'au rang demandé.'], [this.frac(b ** k - (b - a) ** k, den), 'C\'est la probabilité que le premier succès arrive à ce rang ou avant.']].filter(([v]) => v !== this.frac(num, den)).map(([v, m]) => [`$P(X = ${k}) = ${v}$`, m]),
`$X = ${k}$ signifie : $${k - 1}$ échec${k > 2 ? 's' : ''} puis un succès.`,
'Les épreuves sont indépendantes : multiplie les probabilités.',
`$P(X = ${k}) = \\left(${this.frac(b - a, b)}\\right)^{${k - 1}} \\times ${this.frac(a, b)} = ${this.frac(num, den)}$.`.replace('^{1}', '')
);
},
_L2PRB_total() {
let pA; let u; let v; let num;
do {
pA = this.randInt(1, 9); u = this.randInt(1, 9); v = this.randInt(1, 9); num = pA * u + (10 - pA) * v;
} while (pA * (u + v) > 100 || new Set([num, pA * u, 5 * (u + v), pA * (u + v), pA * v + (10 - pA) * u]).size < 4);
return this.makeMcq('L2-PRB', 1, 'Formule des probabilités totales',
'Décomposer selon un système complet d\'événements',
`On a $P(A) = ${this.dec(pA / 10)}$, $P(B \\mid A) = ${this.dec(u / 10)}$ et $P(B \\mid \\overline{A}) = ${this.dec(v / 10)}$. Calculer $P(B)$.`,
`$P(B) = ${this.dec(num / 100)}$`,
[[this.dec(pA * u / 100), 'C\'est $P(A \\cap B)$ : l\'événement $B$ peut aussi se produire quand $A$ n\'est pas réalisé.'], [this.dec((u + v) / 20), 'C\'est la moyenne simple des deux probabilités conditionnelles : il faut tenir compte des probabilités de $A$ et de $\\overline{A}$.'], [this.dec((pA * u + pA * v) / 100), 'Les deux probabilités conditionnelles ont été multipliées par $P(A)$ : la seconde est conditionnée par $\\overline{A}$.'], [this.dec((pA * v + (10 - pA) * u) / 100), 'Les deux branches de l\'arbre ont été échangées : associer à chaque probabilité conditionnelle l\'événement qui la conditionne.']].filter(([x]) => x !== this.dec(num / 100)).map(([x, m]) => [`$P(B) = ${x}$`, m]),
'$(A, \\overline{A})$ est un système complet d\'événements.',
'$P(B) = P(A)P(B \\mid A) + P(\\overline{A})P(B \\mid \\overline{A})$.',
`$P(B) = ${this.dec(pA / 10)} \\times ${this.dec(u / 10)} + ${this.dec(1 - pA / 10)} \\times ${this.dec(v / 10)} = ${this.dec(num / 100)}$.`
);
},
_L2PRB_genE() {
const p = [this.randInt(1, 4), this.randInt(0, 4), this.randInt(1, 4)];
const S = p[0] + p[1] + p[2];
const G = this.poly([[this.frac(p[2], S), 't^2'], [this.frac(p[1], S), 't'], [this.frac(p[0], S), '']]);
const ask = this.randChoice(['E', 'V']);
const E = this.frac(p[1] + 2 * p[2], S);
const E2n = p[1] + 4 * p[2];
const Vn = E2n * S - (p[1] + 2 * p[2]) ** 2, Vd = S * S;
const ans = ask === 'E' ? E : this.frac(Vn, Vd);
const lab = ask === 'E' ? 'E(X)' : 'V(X)';
return this.makeMcq('L2-PRB', 2, 'Fonction génératrice : espérance et variance',
'Utiliser $E(X) = G_X\'(1)$ et $V(X) = G_X\'\'(1) + G_X\'(1) - G_X\'(1)^2$',
`La variable $X$ a pour fonction génératrice $G_X(t) = ${G}$. Calculer $${lab}$.`,
`$${lab} = ${ans}$`,
[ask === 'E' ? [this.frac(Vn, Vd), 'C\'est la variance de $X$, et non son espérance.'] : [E, 'C\'est l\'espérance de $X$, et non sa variance.'], [this.frac(2 * p[2], S), 'C\'est $G_X\'\'(1) = E(X(X - 1))$, qui n\'est qu\'une étape du calcul de la variance.'], [this.frac(E2n, S), 'C\'est $E(X^2)$, le moment d\'ordre $2$ de $X$.'], [this.frac(p[1] + p[2], S), 'C\'est $P(X \\geq 1)$ : les valeurs prises par $X$ n\'ont pas été multipliées par leurs probabilités.'], [this.frac(p[0] + p[1] + p[2], S), 'C\'est $G_X(1)$, la somme des probabilités, qui vaut $1$ pour toute variable.']].filter(([v]) => v !== ans).map(([v, m]) => [`$${lab} = ${v}$`, m]),
'$G_X(t) = \\sum_k P(X = k) t^k$ : on lit la loi de $X$ sur les coefficients.',
ask === 'E' ? '$E(X) = G_X\'(1)$.' : '$G_X\'\'(1) = E(X(X - 1))$, donc $V(X) = G_X\'\'(1) + G_X\'(1) - G_X\'(1)^2$.',
ask === 'E'
? `$G_X'(t) = ${this.poly([[this.frac(2 * p[2], S), 't'], [this.frac(p[1], S), '']])}$, donc $E(X) = G_X'(1) = ${E}$.`
: `$G_X'(1) = ${E}$ et $G_X''(1) = ${this.frac(2 * p[2], S)}$, donc $V(X) = ${this.frac(2 * p[2], S)} + ${E} - \\left(${E}\\right)^2 = ${ans}$.`
);
},
_L2PRB_poisVar() {
const l = this.randInt(1, 5), m = this.randInt(1, 5), a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3), c = this.randInt(-5, 5);
const ans = a * a * l + b * b * m;
const Z = this.poly([[a, 'X'], [b, 'Y'], [c, '']]);
return this.makeMcq('L2-PRB', 2, 'Variance d\'une combinaison de variables de Poisson',
'Utiliser $V(aX + bY) = a^2V(X) + b^2V(Y)$ pour $X, Y$ indépendantes',
`$X \\sim \\mathcal{P}(${l})$ et $Y \\sim \\mathcal{P}(${m})$ sont indépendantes. Calculer $V(${Z})$.`,
`$V(${Z}) = ${ans}$`,
[a * l + b * m, a * a * l + b * b * m + c * c, (a + b) ** 2 * (l + m), a * a * l - b * b * m].filter((v) => v !== ans).map((v) => `$V(${Z}) = ${v}$`),
'Pour une loi de Poisson $\\mathcal{P}(\\lambda)$, la variance vaut $\\lambda$.',
'Une constante ajoutée ne change pas la variance ; l\'indépendance annule la covariance.',
`$V(${Z}) = ${this.paren(a)}^2 \\times ${l} + ${this.paren(b)}^2 \\times ${m} = ${ans}$.`
);
},
_L2PRB_minGeo() {
let a, b, c, d;
do { b = this.randInt(2, 6); a = this.randInt(1, b - 1); d = this.randInt(2, 6); c = this.randInt(1, d - 1); } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
const num = b * d - (b - a) * (d - c), den = b * d;
const ans = this.frac(num, den);
return this.makeMcq('L2-PRB', 3, 'Loi du minimum de deux variables géométriques',
'Utiliser $P(\\min(X, Y) > k) = P(X > k)P(Y > k)$',
`$X \\sim \\mathcal{G}\\left(${this.frac(a, b)}\\right)$ et $Y \\sim \\mathcal{G}\\left(${this.frac(c, d)}\\right)$ sont indépendantes. On admet que $Z = \\min(X, Y)$ suit une loi géométrique : calculer son paramètre $r$.`,
`$r = ${ans}$`,
[[this.frac(a * c, b * d), 'C\'est la probabilité que les deux succès tombent au même essai. Or le minimum est atteint dès que l\'un des deux arrive.'], [this.frac(a * d + b * c, 2 * b * d), 'C\'est la moyenne des deux paramètres. Or le minimum arrive plus tôt que $X$ et que $Y$ : son paramètre dépasse les deux autres.'], [this.frac((b - a) * (d - c), b * d), 'C\'est la probabilité que les deux essais échouent, $P(Z > 1)$ : il reste à passer à l\'événement contraire.'], [this.frac(a * d + c * b, b * d), 'La somme des deux paramètres compte deux fois le cas où les deux succès tombent au même essai.']].filter(([v]) => v !== ans).map(([v, m]) => [`$r = ${v}$`, m]),
'Pour $T \\sim \\mathcal{G}(p)$ : $P(T > k) = (1 - p)^k$.',
'$\\min(X, Y) > k \\iff (X > k \\text{ et } Y > k)$.',
`$P(Z > k) = \\left(${this.frac(b - a, b)}\\right)^k \\left(${this.frac(d - c, d)}\\right)^k = \\left(${this.frac((b - a) * (d - c), b * d)}\\right)^k$, donc $Z \\sim \\mathcal{G}(r)$ avec $r = 1 - ${this.frac((b - a) * (d - c), b * d)} = ${ans}$.`
);
},
_L2PRB_cov() {
const vx = this.randInt(1, 9), vy = this.randInt(1, 9), c = this.randInt(-3, 3), a = this.randNonZero(-3, 3), b = this.randNonZero(-3, 3);
if (c * c > vx * vy) return this._L2PRB_cov();
const ans = a * a * vx + b * b * vy + 2 * a * b * c;
const Z = this.poly([[a, 'X'], [b, 'Y']]);
return this.makeMcq('L2-PRB', 3, 'Variance d\'une combinaison avec covariance',
'Développer $V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\\,\\mathrm{Cov}(X, Y)$',
`On a $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\\mathrm{Cov}(X, Y) = ${c}$. Calculer $V(${Z})$.`,
`$V(${Z}) = ${ans}$`,
[a * a * vx + b * b * vy, a * vx + b * vy + 2 * c, a * a * vx + b * b * vy + a * b * c, a * a * vx + b * b * vy - 2 * a * b * c].filter((v) => v !== ans).map((v) => `$V(${Z}) = ${v}$`),
'La variance est une forme quadratique : $V(U + W) = V(U) + V(W) + 2\\,\\mathrm{Cov}(U, W)$.',
'$V(aX) = a^2V(X)$ et $\\mathrm{Cov}(aX, bY) = ab\\,\\mathrm{Cov}(X, Y)$.',
`$V(${Z}) = ${this.paren(a)}^2 \\times ${vx} + ${this.paren(b)}^2 \\times ${vy} + 2 \\times ${this.paren(a)} \\times ${this.paren(b)} \\times ${this.paren(c)} = ${ans}$.`
);
},
_L2PRB_binSum() {
const n = this.randInt(1, 3), m = this.randInt(1, 3);
let a, b;
do { b = this.randInt(2, 5); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const N = n + m, k = this.randInt(0, 1);
const num = (k === 0 ? 1 : N * a) * (b - a) ** (N - k), den = b ** N;
const ans = this.frac(num, den);
return this.makeMcq('L2-PRB', 4, 'Somme de binomiales indépendantes (fonction génératrice)',
'Utiliser $G_{X+Y} = G_X G_Y$',
`$X \\sim \\mathcal{B}\\left(${n}, ${this.frac(a, b)}\\right)$ et $Y \\sim \\mathcal{B}\\left(${m}, ${this.frac(a, b)}\\right)$ sont indépendantes. Calculer $P(X + Y = ${k})$.`,
`$P(X + Y = ${k}) = ${ans}$`,
[this.frac((k === 0 ? 1 : a) * (b - a) ** (N - k), den), this.frac((k === 0 ? 1 : N * a) * (b - a) ** (N - k), b ** (N + 1)), this.frac(k === 0 ? (b - a) ** n : n * a * (b - a) ** (n - 1), b ** n), this.frac(a ** (N - k) * (k === 0 ? 1 : N * (b - a)), den)].filter((v) => v !== ans).map((v) => `$P(X + Y = ${k}) = ${v}$`),
'Fonction génératrice de $\\mathcal{B}(n, p)$ : $G(t) = (1 - p + pt)^n$.',
'Le produit $G_X G_Y$ est la fonction génératrice d\'une loi binomiale : laquelle ?',
`$G_{X+Y}(t) = (1 - p + pt)^{${n}}(1 - p + pt)^{${m}} = (1 - p + pt)^{${N}}$, donc $X + Y \\sim \\mathcal{B}\\left(${N}, ${this.frac(a, b)}\\right)$ et $P(X + Y = ${k}) = ${k === 0 ? `\\left(${this.frac(b - a, b)}\\right)^{${N}}` : `${N} \\times ${this.frac(a, b)} \\times \\left(${this.frac(b - a, b)}\\right)^{${N - 1}}`} = ${ans}$.`.replace(/\^\{1\}/g, '')
);
},
_L2PRB_poisCond() {
const l = this.randInt(1, 4), mu = this.randInt(1, 4), n = this.randInt(2, 4);
const k = this.randInt(0, n);
const C = [1, n, n * (n - 1) / 2, n * (n - 1) * (n - 2) / 6, 1][Math.min(k, n - k)];
const num = C * l ** k * mu ** (n - k), den = (l + mu) ** n;
const ans = this.frac(num, den);
const gq = this.gcd(num, den);
return this._L23_mcq('L2-PRB', 4, 'Loi conditionnelle pour des variables de Poisson',
'Montrer que la loi de $X$ sachant $X + Y = n$ est binomiale',
`$X \\sim \\mathcal{P}(${l})$ et $Y \\sim \\mathcal{P}(${mu})$ sont indépendantes. Calculer $P(X = ${k} \\mid X + Y = ${n})$.`,
`$P(X = ${k} \\mid X + Y = ${n}) = ${ans}$`,
[this.frac(l ** k * mu ** (n - k), den), this.frac(C * mu ** k * l ** (n - k), den), this.frac(C * l ** k, (l + mu) ** k), this.frac(1, n + 1)].filter((v) => v !== ans).map((v) => `$P(X = ${k} \\mid X + Y = ${n}) = ${v}$`),
`$P(X = ${k} \\mid X + Y = ${n}) = \\frac{P(X = ${k}) P(Y = ${n - k})}{P(X + Y = ${n})}$ et $X + Y \\sim \\mathcal{P}(${l + mu})$.`,
'Les exponentielles se simplifient : il reste une probabilité binomiale.',
`On trouve $\\binom{${n}}{${k}} ${k === 0 ? '' : this.pow(`\\left(${this.frac(l, l + mu)}\\right)`, k)} ${n - k === 0 ? '' : this.pow(`\\left(${this.frac(mu, l + mu)}\\right)`, n - k)}$ : la loi conditionnelle est $\\mathcal{B}\\left(${n}, ${this.frac(l, l + mu)}\\right)$, d'où $${ans}$.`,
den / gq === 1 ? String(num / gq) : `${num / gq}/${den / gq}`, 'Saisir la probabilité sous forme de fraction irréductible.'
);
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
function Q(n, d) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n /= g; d /= g;
return { n, d, tex: U.frac(n, d), txt: d === 1 ? String(n) : `${n}/${d}` };
}
const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const sub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
const mul = (x, y) => Q(x.n * y.n, x.d * y.d);
const div = (x, y) => Q(x.n * y.d, x.d * y.n);
const $ = (x) => `$${x.tex}$`;
const wrong = (list, lo, hi) => list.map((x) => (Array.isArray(x) ? x : [x])).filter(([x]) => (lo === undefined || x.n / x.d > lo) && (hi === undefined || x.n / x.d < hi)).map(([x, m]) => (m ? [$(x), m] : $(x)));
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const bin = (n, k) => fact(n) / (fact(k) * fact(n - k));
const sum = (l) => l.reduce((x, y) => x + y, 0);
const DEDICATED = {
'agreg-20'(t, id) {
const fam = {
bayes() {
const p1 = R(2, 6), p2 = R(1, 8 - p1), p3 = 10 - p1 - p2;
const p = [p1, p2, p3], d = [R(1, 8), R(1, 8), R(1, 8)], j = R(0, 2);
const S = p[0] * d[0] + p[1] * d[1] + p[2] * d[2];
const v = Q(p[j] * d[j], S);
return ask(id, t, 'Origine d\'une pièce défectueuse', 'Appliquer la formule de Bayes',
r`Trois machines $M_1$, $M_2$, $M_3$ assurent respectivement $${p1}0\,\%$, $${p2}0\,\%$ et $${p3}0\,\%$ de la production. Leurs taux de pièces défectueuses sont respectivement $${d[0]}\,\%$, $${d[1]}\,\%$ et $${d[2]}\,\%$. Une pièce prise au hasard est défectueuse. Quelle est la probabilité qu'elle provienne de $M_${j + 1}$ ?`,
$(v), wrong([Q(p[j], 10), Q(d[j], sum(d)), Q(S - p[j] * d[j], S), Q(p[j] * d[j], S + 1)], 0, 1),
r`Quel est le système complet d'événements ? Quelles probabilités conditionnelles l'énoncé donne-t-il ?`,
r`Calculez d'abord la probabilité qu'une pièce soit défectueuse, par la formule des probabilités totales.`,
r`Probabilités totales : $\mathbb{P}(D) = \frac{${p[0]} \times ${d[0]} + ${p[1]} \times ${d[1]} + ${p[2]} \times ${d[2]}}{1000} = \frac{${S}}{1000}$. Formule de Bayes : $\mathbb{P}(M_${j + 1} \mid D) = \frac{${p[j]} \times ${d[j]}}{${S}} = ${v.tex}$.`, v.txt);
},
moments() {
const forms = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4], [4, 1], [1, 4]];
const [[a, b], [c, d]] = U.pickDistinct(forms, 2);
const m = R(2, 4), n = R(1, 3), varq = t >= 2;
const lin = (x, y) => `${x} + ${y === 1 ? '' : y}s`;
const E = add(Q(m * b, a + b), Q(n * d, c + d));
const V = add(Q(m * a * b, (a + b) ** 2), Q(n * c * d, (c + d) ** 2));
const v = varq ? V : E;
const autres = varq
? [[E, r`C'est l'espérance de $X$ : l'énoncé demande la variance.`], [add(Q(m * m * a * b, (a + b) ** 2), Q(n * n * c * d, (c + d) ** 2)), r`Pour une somme de variables indépendantes de même loi, la variance est multipliée par leur nombre, et non par son carré.`],
[add(Q(a * b, (a + b) ** 2), Q(c * d, (c + d) ** 2)), r`Vous avez oublié les exposants : chacun donne le nombre de variables de Bernoulli que l'on ajoute.`], [add(V, sub(mul(E, E), E)), r`C'est $G_X''(1) = \mathbb{E}(X(X - 1))$. Il reste à en déduire la variance.`]]
: [[V, r`C'est la variance de $X$ : l'énoncé demande l'espérance.`], [add(Q(m * a, a + b), Q(n * c, c + d)), r`Vous avez utilisé les probabilités d'échec : c'est le coefficient de $s$ qui donne la probabilité de succès.`],
[add(Q(b, a + b), Q(d, c + d)), r`Vous avez oublié les exposants : chacun donne le nombre de variables de Bernoulli que l'on ajoute.`], [mul(Q(m * b, a + b), Q(n * d, c + d)), r`Vous avez multiplié les deux espérances : un produit de fonctions génératrices correspond à une somme de variables indépendantes.`]];
return ask(id, t, 'Moments par une fonction génératrice', 'Utiliser une fonction génératrice',
r`Une variable $X$ à valeurs dans $\mathbb{N}$ a pour fonction génératrice $$G_X(s) = \Big(\frac{${lin(a, b)}}{${a + b}}\Big)^{${m}}\Big(\frac{${lin(c, d)}}{${c + d}}\Big)^{${n}}.$$ Calculez ${varq ? 'la variance' : 'l\'espérance'} de $X$.`,
$(v), wrong(autres, 0),
r`Un produit de fonctions génératrices : que peut-on dire d'une variable ayant cette loi ?`,
r`$X$ a la loi d'une somme de deux variables binomiales indépendantes : identifiez leurs paramètres.`,
r`$X$ a la loi de $Y + Z$ avec $Y \sim \mathcal{B}\big(${m}, ${U.frac(b, a + b)}\big)$ et $Z \sim \mathcal{B}\big(${n}, ${U.frac(d, c + d)}\big)$ indépendantes. ${varq
              ? r`Donc $\operatorname{Var}(X) = ${m} \times ${U.frac(b, a + b)} \times ${U.frac(a, a + b)} + ${n} \times ${U.frac(d, c + d)} \times ${U.frac(c, c + d)} = ${v.tex}$.`
              : r`Donc $\mathbb{E}(X) = ${m} \times ${U.frac(b, a + b)} + ${n} \times ${U.frac(d, c + d)} = ${v.tex}$.`}`, v.txt);
},
densite() {
const a = R(0, 5), b = R(a === 0 ? 1 : 0, 4);
const al = a + 1, be = b + 1, s = al + be, varq = t >= 2;
const E = Q(al, s), V = Q(al * be, s * s * (s + 1)), v = varq ? V : E;
const mono = [U.pow('x', a), b === 0 ? '1' : b === 1 ? '(1 - x)' : `(1 - x)^{${b}}`].filter((x) => x !== '1').join('');
return ask(id, t, 'Moment d\'une densité polynomiale', 'Calculer avec une loi à densité',
r`Soit $X$ une variable de densité $f(x) = c\,${mono}$ sur $[0 ; 1]$ (nulle ailleurs), où $c$ est la constante qui convient. Calculez ${varq ? 'la variance' : 'l\'espérance'} de $X$.`,
$(v), wrong([varq ? E : V, Q(1, 2), Q(be, s), Q(al, s + 1), Q(1, 12)], 0, 1),
r`Commencez par déterminer $c$, en écrivant que l'intégrale de $f$ vaut $1$.`,
r`On a $\int_0^1x^p(1-x)^q\,dx = \frac{p!\,q!}{(p+q+1)!}$ pour $p, q$ entiers naturels.`,
r`$\int_0^1x^{${a}}(1-x)^{${b}}\,dx = \frac{${a}!\,${b}!}{${a + b + 1}!}$, donc $c = ${fact(a + b + 1) / (fact(a) * fact(b))}$. Alors $\mathbb{E}(X) = c\,\frac{${a + 1}!\,${b}!}{${a + b + 2}!} = ${E.tex}$${varq ? r`, $\mathbb{E}(X^2) = c\,\frac{${a + 2}!\,${b}!}{${a + b + 3}!} = ${U.frac(al * (al + 1), s * (s + 1))}$ et $\operatorname{Var}(X) = ${U.frac(al * (al + 1), s * (s + 1))} - \big(${E.tex}\big)^2 = ${V.tex}$` : ''}.`, v.txt);
},
covariance() {
const n = R(4, 12), [pn, pd] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), l = R(1, 5);
const a = NZ(-3, 3), b = NZ(-3, 3), c = NZ(-3, 3), d = NZ(-3, 3);
const vx = Q(n * pn * (pd - pn), pd * pd);
const v = add(mul(Q(a * c, 1), vx), Q(b * d * l, 1));
const comb = (x, y) => U.poly([[x, 'X'], [y, 'Y']]);
return ask(id, t, 'Covariance de deux combinaisons linéaires', 'Calculer une covariance',
r`$X$ et $Y$ sont indépendantes, $X \sim \mathcal{B}\big(${n}, \frac{${pn}}{${pd}}\big)$ et $Y \sim \mathcal{P}(${l})$. Calculez $\operatorname{Cov}(${comb(a, b)}, ${comb(c, d)})$.`,
$(v), ['$0$', $(Q(-v.n, v.d)), $(add(v, Q((a * d + b * c), 1))), $(add(mul(Q(a * c, 1), Q(n * pn, pd)), Q(b * d * l, 1)))],
r`Développez par bilinéarité. Que vaut $\operatorname{Cov}(X, Y)$ ?`,
r`Il ne reste que les termes en $\operatorname{Var}(X)$ et $\operatorname{Var}(Y)$ : donnez leurs valeurs.`,
r`Par bilinéarité et comme $\operatorname{Cov}(X, Y) = 0$, la covariance vaut $${U.paren(a)} \times ${U.paren(c)} \times \operatorname{Var}(X) + ${U.paren(b)} \times ${U.paren(d)} \times \operatorname{Var}(Y)$, avec $\operatorname{Var}(X) = ${n} \times \frac{${pn}}{${pd}} \times \frac{${pd - pn}}{${pd}} = ${vx.tex}$ et $\operatorname{Var}(Y) = ${l}$. On obtient $${v.tex}$.`, v.txt);
},
boites() {
const m = R(3, 7), n = R(2, m > 5 ? 4 : 5);
const v = Q((m - 1) ** n, m ** (n - 1));
return ask(id, t, 'Nombre moyen de boîtes vides', 'Utiliser la linéarité de l\'espérance',
r`On range $${n}$ boules dans $${m}$ boîtes, chaque boule étant placée au hasard, uniformément et indépendamment des autres. Quelle est l'espérance du nombre de boîtes vides ?`,
$(v), wrong([Q((m - 1) ** n, m ** n), Q(m - n, 1), sub(Q(m, 1), v), Q((m - 1) ** (n - 1), m ** (n - 2) || 1)], 0),
r`Écrivez le nombre de boîtes vides comme une somme d'indicatrices.`,
r`Ces indicatrices ne sont pas indépendantes, mais l'espérance est linéaire. Quelle est la probabilité qu'une boîte donnée soit vide ?`,
r`Une boîte donnée est vide avec la probabilité $\big(\frac{${m - 1}}{${m}}\big)^{${n}}$. Par linéarité de l'espérance (sans indépendance des indicatrices), le nombre moyen de boîtes vides est $${m}\big(\frac{${m - 1}}{${m}}\big)^{${n}} = ${v.tex}$.`, v.txt);
},
pointsFixes() {
const n = R(4, 7), k = R(0, 3);
const der = (j) => (j === 0 ? 1 : j === 1 ? 0 : (j - 1) * (der(j - 1) + der(j - 2)));
const m = n - k;
if (m === 1) return fam.pointsFixes();
const v = Q(der(m), fact(k) * fact(m));
return ask(id, t, 'Loi du nombre de points fixes', 'Dénombrer dans le groupe symétrique',
r`On tire une permutation au hasard, uniformément, dans $\mathfrak{S}_{${n}}$. Quelle est la probabilité qu'elle ait exactement $${k}$ point${k > 1 ? 's' : ''} fixe${k > 1 ? 's' : ''} ?`,
$(v), wrong([Q(1, fact(k + 1)), Q(der(m), fact(n)), Q(bin(n, k) * fact(m), fact(n)), Q(der(m) + 1, fact(k) * fact(m)), Q(1, n)], 0, 1),
r`Choisissez les points fixes, puis comptez les permutations sans point fixe des éléments restants.`,
r`Le nombre $d_m$ de permutations sans point fixe de $m$ éléments vérifie $d_m = (m-1)(d_{m-1} + d_{m-2})$, avec $d_0 = 1$ et $d_1 = 0$.`,
r`${k === 0 ? 'Aucun point fixe à choisir' : `On choisit ${k === 1 ? 'le point fixe' : `les $${k}$ points fixes`}`} ($\binom{${n}}{${k}} = ${bin(n, k)}$), puis une permutation sans point fixe des $${m}$ ${k === 0 ? '' : 'autres '}éléments : il y en a $d_{${m}} = ${der(m)}$. La probabilité est $\frac{${bin(n, k)} \times ${der(m)}}{${n}!} = ${v.tex}$.`, v.txt);
},
extinction() {
let w0 = R(1, 5), w2 = R(1, 6);
if (w0 === w2) w2++;
if (w0 > w2 && Math.random() < 0.75) [w0, w2] = [w2, w0];
const w1 = R(1, 4), W = w0 + w1 + w2, z = R(1, 3), surv = w0 < w2;
const q = surv ? Q(w0, w2) : Q(1, 1), v = Q(q.n ** z, q.d ** z);
const mm = Q(w1 + 2 * w2, W);
return ask(id, t, 'Extinction d\'une population', 'Étudier un processus de branchement',
r`Dans un processus de Galton-Watson, chaque individu a $0$, $1$ ou $2$ descendants avec les probabilités respectives $\frac{${w0}}{${W}}$, $\frac{${w1}}{${W}}$ et $\frac{${w2}}{${W}}$. La population initiale compte $${z}$ individu${z > 1 ? 's' : ''}. Quelle est la probabilité d'extinction ?`,
$(v), wrong([Q(w0, W), Q(w0 ** z, W ** z), Q(1, 1), Q(w2 > w0 ? w2 - w0 : w0 - w2, W), Q(1, 2)], 0, 1.01),
r`Comparez d'abord à $1$ le nombre moyen de descendants d'un individu.`,
r`La probabilité d'extinction depuis un individu est le plus petit point fixe dans $[0 ; 1]$ de la fonction génératrice ; les lignées sont indépendantes.`,
r`Le nombre moyen de descendants est $${mm.tex}$${surv ? r` $> 1$. L'équation $G(s) = s$ s'écrit $${w2}s^2 - ${w0 + w2}s + ${w0} = 0$, de racines $1$ et $${q.tex}$ : la probabilité d'extinction depuis un individu est $${q.tex}$. ${z > 1 ? `Les $${z}$ lignées sont indépendantes : la réponse est $\\big(${q.tex}\\big)^{${z}} = ${v.tex}$.` : ''}`
              : r` $< 1$ : chaque lignée s'éteint presque sûrement. La probabilité d'extinction vaut $1$ (l'autre point fixe de $G$, $${U.frac(w0, w2)}$, est supérieur à $1$).`}`, v.txt);
},
pannes() {
const [a, b, c] = [R(1, 6), R(1, 6), R(1, 6)];
const s = a + b + c;
const v = Q(a * b, s * (b + c));
return ask(id, t, 'Ordre des pannes de trois composants', 'Utiliser des lois exponentielles indépendantes',
r`Trois composants ont des durées de vie indépendantes $X$, $Y$, $Z$ de lois exponentielles de paramètres respectifs $${a}$, $${b}$ et $${c}$. Quelle est la probabilité $\mathbb{P}(X < Y < Z)$ ?`,
$(v), wrong([Q(1, 6), Q(a, s), Q(a * b, s * s), Q(c * b, s * (a + b)), Q(b, b + c)], 0, 1),
r`Quelle est la probabilité que le premier composant en panne soit celui de durée $X$ ?`,
r`Après la première panne, l'absence de mémoire permet de recommencer avec les deux composants restants.`,
r`Le minimum est atteint par $X$ avec la probabilité $\frac{${a}}{${a} + ${b} + ${c}} = ${U.frac(a, s)}$. Par absence de mémoire, les deux durées restantes sont encore exponentielles et indépendantes : $Y < Z$ avec la probabilité $\frac{${b}}{${b} + ${c}} = ${U.frac(b, b + c)}$. Le produit vaut $${v.tex}$.`, v.txt);
}
};
const byTier = {
1: ['bayes', 'moments', 'densite'],
2: ['bayes', 'moments', 'covariance', 'boites', 'densite'],
3: ['extinction', 'pointsFixes', 'pannes', 'covariance', 'boites'],
4: ['extinction', 'pointsFixes', 'pannes']
};
return fam[pick(byTier[t])]();
},
'agreg-21'(t, id) {
const fam = {
tchebychev() {
const f = R(3, 12), eps = pick([[1, 2], [1, 1], [1, 4]]);
const vx = Q(f * f - 1, 12);
let n, v, i = 0;
do {
n = pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 1000]) * (eps[1] === 4 ? 10 : 1);
v = Q(vx.n * eps[1] ** 2, vx.d * n * eps[0] ** 2);
i++;
} while (v.n >= v.d && i < 50);
const e = U.frac(eps[0], eps[1]);
return ask(id, t, 'Majoration d\'un écart à la moyenne', 'Appliquer l\'inégalité de Bienaymé-Tchebychev',
r`On lance $${n}$ fois un dé équilibré à $${f}$ faces, numérotées de $1$ à $${f}$. Soit $\overline{X}$ la moyenne des résultats et $m$ l'espérance d'un lancer. Quelle majoration de $\mathbb{P}\big(|\overline{X} - m| \geq ${e}\big)$ l'inégalité de Bienaymé-Tchebychev fournit-elle ?`,
$(v), wrong([mul(v, Q(eps[0], eps[1])), mul(v, Q(1, 2)), Q(eps[1] ** 2, n), Q(v.n + 1, v.d + 1), mul(v, Q(2, 1))], 0),
r`Il faut la variance d'un seul lancer, puis celle de la moyenne.`,
r`La variance de la loi uniforme sur $\{1, \dots, f\}$ est $\frac{f^2-1}{12}$ ; celle de la moyenne est $n$ fois plus petite.`,
r`$\operatorname{Var}(X_1) = \frac{${f}^2 - 1}{12} = ${vx.tex}$, donc $\operatorname{Var}(\overline{X}) = \frac{1}{${n}} \times ${vx.tex}$ par indépendance. On divise par $\varepsilon^2 = ${U.frac(eps[0] ** 2, eps[1] ** 2)}$ : la majoration est $${v.tex}$.`, v.txt);
},
taille() {
const s = R(1, 12), e = pick([10, 20, 25, 40, 50, 80]);
const num = (196 * s) ** 2, den = e * e;
const v = Math.ceil(num / den - 1e-12);
const ed = U.dec(e / 100);
return ask(id, t, 'Taille minimale d\'un échantillon', 'Dimensionner un échantillon',
r`On observe un échantillon d'une loi d'écart type connu $\sigma = ${s}$ et d'espérance inconnue $m$. Quelle est la plus petite taille $n$ pour laquelle l'intervalle de confiance asymptotique $\Big[\overline{X}_n \pm 1{,}96\,\frac{\sigma}{\sqrt{n}}\Big]$ a une demi-largeur au plus égale à $${ed}$ ?`,
`$${v}$`, [`$${Math.ceil(196 * s / e)}$`, `$${Math.max(1, v - 1)}$`, `$${Math.ceil(num * s / den) + 1}$`, `$${4 * v}$`],
r`Écrivez l'inégalité que doit vérifier $\sqrt{n}$.`,
r`Il faut $n \geq \Big(\frac{1{,}96 \times ${s}}{${ed}}\Big)^2$, et $n$ est entier.`,
r`$1{,}96\frac{${s}}{\sqrt{n}} \leq ${ed}$ équivaut à $n \geq \Big(\frac{1{,}96 \times ${s}}{${ed}}\Big)^2 ${U.isDecimal(num / den, 2) ? '=' : r`\approx`} ${U.dec(num / den, 2)}$. Le plus petit entier convenable est $${v}$.`, v);
},
regression() {
const x0 = R(0, 3), xs = pick([[0, 1, 2, 3], [0, 1, 2, 5], [0, 2, 3, 3], [0, 1, 3, 4], [0, 2, 4, 6]]).map((x) => x + x0);
const s = pick([-2, -1, 1, 2, 3]), k = R(0, 9);
const ys = xs.map((x) => s * x + k + R(-2, 2));
const n = 4, sx = sum(xs), sy = sum(ys), sxy = sum(xs.map((x, i) => x * ys[i])), sxx = sum(xs.map((x) => x * x)), syy = sum(ys.map((y) => y * y));
const v = Q(n * sxy - sx * sy, n * sxx - sx * sx);
const vyy = n * syy - sy * sy;
return ask(id, t, 'Pente d\'une droite de régression', 'Calculer une droite de régression',
r`On observe les points $${xs.map((x, i) => `(${x} ; ${ys[i]})`).join('$, $')}$. Calculez le coefficient directeur de la droite de régression de $y$ en $x$ (méthode des moindres carrés).`,
$(v), [[$(Q(ys[3] - ys[0], xs[3] - xs[0])), r`C'est la pente de la droite qui joint le premier point au dernier : les deux autres points comptent aussi.`],
vyy ? [$(Q(n * sxy - sx * sy, vyy)), r`Vous avez divisé par la variance de $y$ : ce serait la régression de $x$ en $y$.`] : '',
sx ? [$(Q(sy, sx)), r`C'est $\frac{\bar{y}}{\bar{x}}$, la pente de la droite qui joint l'origine au point moyen. La droite de régression passe-t-elle par l'origine ?`] : '',
[$(Q(sxy, sxx)), r`C'est $\frac{\sum x_iy_i}{\sum x_i^2}$ : vous n'avez pas retranché les moyennes.`]],
r`Calculez les moyennes $\bar{x}$ et $\bar{y}$, puis la covariance des deux séries.`,
r`Le coefficient directeur est $\frac{\sum(x_i - \bar{x})(y_i - \bar{y})}{\sum(x_i - \bar{x})^2}$.`,
r`$\bar{x} = ${U.frac(sx, n)}$ et $\bar{y} = ${U.frac(sy, n)}$. $\sum(x_i - \bar{x})(y_i - \bar{y}) = ${sxy} - 4\bar{x}\bar{y} = ${U.frac(n * sxy - sx * sy, n)}$ et $\sum(x_i - \bar{x})^2 = ${sxx} - 4\bar{x}^2 = ${U.frac(n * sxx - sx * sx, n)}$. Le quotient vaut $${v.tex}$.`, v.txt);
},
minimum() {
const a = R(1, 6), b = R(0, 6), c = R(b === 0 ? 1 : 0, 6);
const v = Q(6 * a, 6 * a + 3 * b + 2 * c);
const poly = U.poly([[a, ''], [b, 'x'], [c, 'x^2']]);
return ask(id, t, 'Loi limite d\'un minimum', 'Étudier une convergence en loi',
r`Soit $X_1, X_2, \dots$ des variables indépendantes de même densité $f(x) = \kappa(${poly})$ sur $[0 ; 1]$ (nulle ailleurs), où $\kappa$ est la constante qui convient. La suite $n\min(X_1, \dots, X_n)$ converge en loi vers une loi exponentielle. Quel est son paramètre ?`,
$(v), wrong([[Q(a, 1), r`Vous avez oublié la constante $\kappa$ : pour que $f$ soit une densité, son intégrale doit valoir $1$.`], [Q(v.d, v.n), r`C'est l'espérance de la loi limite, c'est-à-dire l'inverse de son paramètre.`],
[Q(6 * (a + b + c), 6 * a + 3 * b + 2 * c), r`C'est $f(1)$. Près de quel point de $[0 ; 1]$ le minimum se trouve-t-il quand $n$ est grand ?`],
[Q(a + b + c, 1), r`Vous avez pris la valeur du polynôme en $1$, sans la constante $\kappa$. Près de quel point le minimum se trouve-t-il quand $n$ est grand ?`]], 0),
r`Calculez $\mathbb{P}(n\min(X_1, \dots, X_n) > u)$ pour $u > 0$ fixé.`,
r`Cette probabilité est $\big(1 - F\big(\frac{u}{n}\big)\big)^n$ : quel est le développement limité de $F$ en $0^+$ ?`,
r`$\mathbb{P}(n\min X_i > u) = \big(1 - F\big(\frac{u}{n}\big)\big)^n$ et $F\big(\frac{u}{n}\big) = \frac{f(0)u}{n} + o\big(\frac{1}{n}\big)$ : la limite est $e^{-f(0)u}$. Or $\frac{1}{\kappa} = \int_0^1(${poly})\,dx = ${U.frac(6 * a + 3 * b + 2 * c, 6)}$, donc le paramètre est $f(0) = ${a === 1 ? '' : a}\kappa = ${v.tex}$.`, v.txt);
},
delta() {
const law = pick(['P', 'E', 'B']);
let m, s2, txt;
if (law === 'P') { const l = R(1, 6); m = Q(l, 1); s2 = Q(l, 1); txt = r`de Poisson de paramètre $${l}$`; }
if (law === 'E') { const l = R(1, 4); m = Q(1, l); s2 = Q(1, l * l); txt = r`exponentielle de paramètre $${l}$`; }
if (law === 'B') { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]); m = Q(a, b); s2 = Q(a * (b - a), b * b); txt = r`de Bernoulli de paramètre $\frac{${a}}{${b}}$`; }
const [g, gp, gpt] = pick([
['x^2', mul(Q(2, 1), m), '2x'],
['x^3', mul(Q(3, 1), mul(m, m)), '3x^2'],
[r`\frac{1}{x}`, div(Q(-1, 1), mul(m, m)), r`-\frac{1}{x^2}`]
]);
const v = mul(mul(gp, gp), s2);
return ask(id, t, 'Variance asymptotique d\'une fonction de la moyenne', 'Utiliser la méthode delta',
r`(Externe.) Soit $\overline{X}_n$ la moyenne empirique d'un $n$-échantillon de la loi ${txt}, d'espérance $m$, et $g(x) = ${g}$${/frac/.test(g) ? ', avec une valeur arbitraire en 0' : ''}. La suite $\sqrt{n}\,\big(g(\overline{X}_n) - g(m)\big)$ converge en loi vers une loi normale centrée. Quelle est la variance de cette loi ?`,
$(v), wrong([s2, mul(Q(Math.abs(gp.n), gp.d), s2), mul(gp, gp), add(v, s2)], 0),
r`Le théorème central limite donne la limite en loi de $\sqrt{n}(\overline{X}_n - m)$ : avec quelle variance ?`,
r`On écrit $g(\overline{X}_n) - g(m) \approx g'(m)(\overline{X}_n - m)$, ce que justifie le lemme de Slutsky.`,
r`Ici $m = ${m.tex}$ et $\sigma^2 = ${s2.tex}$. Avec $g'(x) = ${gpt}$, $g'(m) = ${gp.tex}$. Par la méthode delta, la variance limite est $g'(m)^2\sigma^2 = ${mul(gp, gp).tex} \times ${s2.tex} = ${v.tex}$.`, v.txt);
},
risque() {
const n = R(3, 12), a = R(1, 3), b = 2 * a, [pn, pd] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]);
const p = Q(pn, pd);
const vr = Q(n * pn * (pd - pn), pd * pd * (n + b) ** 2);
const bi = Q(a * pd - b * pn, pd * (n + b));
const v = add(vr, mul(bi, bi));
return ask(id, t, 'Risque quadratique d\'un estimateur', 'Calculer un risque quadratique',
r`Soit $X_1, \dots, X_{${n}}$ un échantillon de la loi de Bernoulli de paramètre $p$, $S = X_1 + \dots + X_{${n}}$, et $T = \dfrac{S + ${a}}{${n + b}}$, estimateur de $p$. Calculez le risque quadratique $\mathbb{E}\big((T - p)^2\big)$ lorsque $p = ${p.tex}$.`,
$(v), wrong([[vr, r`C'est la variance de $T$. L'estimateur est-il sans biais ?`], [Q(pn * (pd - pn), pd * pd * n), r`C'est le risque de la moyenne empirique $\frac{S}{${n}}$, et non celui de $T$.`],
[add(vr, Q(Math.abs(bi.n), bi.d)), r`Vous avez ajouté le biais à la variance : dans la décomposition du risque, il est élevé au carré.`], [mul(bi, bi), r`C'est le carré du biais. La variance de $T$ compte aussi.`],
[Q(n * pn * (pd - pn), pd * pd), r`C'est la variance de $S$ : que devient-elle quand on divise par $${n + b}$ ?`],
[Q(n * pn * (pd - pn), pd * pd * (n + b)), r`Dans la variance de $T$, le facteur $\frac{1}{${n + b}}$ sort-il tel quel ?`]], 0),
r`Décomposez le risque en variance et carré du biais.`,
r`$\mathbb{E}(S) = ${n}p$ et $\operatorname{Var}(S) = ${n}p(1-p)$. Attention : une constante ajoutée ne change pas la variance, mais le facteur $\frac{1}{${n + b}}$ la divise par son carré.`,
r`Biais : $\frac{${n}p + ${a}}{${n + b}} - p = \frac{${a} - ${b}p}{${n + b}} = ${bi.tex}$. Variance : $\frac{${n}p(1-p)}{${n + b}^2} = ${vr.tex}$. Risque : $${vr.tex} + \big(${bi.tex}\big)^2 = ${v.tex}$.`, v.txt);
},
exposants() {
let u, w, be, v;
do {
[u, w] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [3, 4], [1, 1], [2, 7], [3, 5]]);
be = R(1, 5);
v = Math.ceil((be * w) / u - 1e-9) - 1;
} while (v < 1);
const al = u === w ? '' : `^{${u}/${w}}`;
const bt = be === 1 ? 'n' : `n^{${be}}`;
return ask(id, t, 'Exposants de convergence dans Lᵖ', 'Comparer les modes de convergence',
r`Pour $n \geq 2$, soit $X_n$ une variable telle que $\mathbb{P}(X_n = n${al}) = \frac{1}{${bt}}$ et $\mathbb{P}(X_n = 0) = 1 - \frac{1}{${bt}}$. Combien y a-t-il d'entiers $p \geq 1$ tels que $X_n$ tende vers $0$ dans $L^p$ ?`,
`$${v}$`, [`$${v + 1}$`, `$${v + 2}$`, `$${Math.max(0, v - 1)}$`, `$${be}$`],
r`Calculez $\mathbb{E}(|X_n|^p)$ : c'est une puissance de $n$.`,
r`Cette puissance doit avoir un exposant **strictement** négatif.`,
r`$\mathbb{E}(|X_n|^p) = n^{${u === w ? 'p' : r`\frac{${u === 1 ? '' : u}p}{${w}}`} - ${be}}$ tend vers $0$ si et seulement si $p < ${U.frac(be * w, u)}$. Il y a donc $${v}$ entier${v > 1 ? 's' : ''} $p \geq 1$ convenable${v > 1 ? 's' : ''}. La convergence en probabilité, elle, a toujours lieu.`, v);
},
quotient() {
const b = R(1, 6), a = b + R(1, 6), k = R(1, 3);
const v = Q(k * (b + 1), a + 1);
const pw = (i, e) => (e === 1 ? `x_${i}` : `x_${i}^{${e}}`);
return ask(id, t, 'Limite d\'une intégrale sur un cube', 'Utiliser la loi des grands nombres en analyse',
r`Calculez $$\lim_{n \to +\infty}\int_{[0 ; 1]^n}\frac{${k === 1 ? '' : `${k}(`}${pw(1, a)} + \dots + ${pw('n', a)}${k === 1 ? '' : ')'}}{${pw(1, b)} + \dots + ${pw('n', b)}}\,dx_1 \cdots dx_n.$$`,
$(v), wrong([Q(k * b, a), Q(k, a - b + 1), Q(a + 1, b + 1), Q(k, a + 1), Q(k * (b + 1), a + 2)], 0),
r`Écrivez cette intégrale comme l'espérance d'un quotient de moyennes empiriques de variables uniformes.`,
r`La loi forte des grands nombres donne la limite du quotient ; comme $x^{${a}} \leq x^{${b}}$ sur $[0 ; 1]$, il est borné.`,
r`Avec $U_1, U_2, \dots$ indépendantes uniformes sur $[0 ; 1]$, l'intégrale est l'espérance de $R_n = ${k === 1 ? '' : r`${k}\,`}\frac{\frac{1}{n}\sum U_i^{${a}}}{\frac{1}{n}\sum U_i${b === 1 ? '' : `^{${b}}`}}$. Presque sûrement, $R_n \to ${k === 1 ? '' : r`${k} \times `}\frac{1/${a + 1}}{1/${b + 1}} = ${v.tex}$. Comme $0 \leq R_n \leq ${k}$, la convergence dominée donne la limite $${v.tex}$.`, v.txt);
}
};
const byTier = {
1: ['tchebychev', 'taille', 'regression'],
2: ['taille', 'regression', 'risque', 'exposants'],
3: ['minimum', 'delta', 'quotient', 'exposants'],
4: ['minimum', 'delta', 'quotient', 'risque']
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
'agreg-20': ['L2-PRB'],
'agreg-21': ['L3-PRC']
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
const NOTATIONS = {
'agreg-20': (s) => s.replace(/\\[a-zA-Z]+|[EVP](?=\()/g, (m) => ({ E: '\\mathbb{E}', V: '\\operatorname{Var}', P: '\\mathbb{P}' }[m] || m)).replace(/\\(?:text|mathrm)\{Var\}/g, '\\operatorname{Var}')
};
NOTATIONS['agreg-21'] = NOTATIONS['agreg-20'];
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-21"] = "a050aa";
