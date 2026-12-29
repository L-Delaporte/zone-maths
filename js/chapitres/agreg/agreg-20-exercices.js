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
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-20': ['L2-PRB']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-20"] = "a050aa";
