// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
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
const parf = (a) => (a[0] < 0 ? r`\left(${fq(a)}\right)` : fq(a));
const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
const rep = (l) => `(${l.join(';')})`;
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
const tableau = (tete, lignes) => `\n\n| ${tete.join(' | ')} |\n|${tete.map(() => ':---:').join('|')}|\n${lignes.map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
const surN = (n, N) => (n ? r`\frac{${n}}{${N}}` : '0');
const conjointe = (xs, ys, t, N, cache = null) => tableau(['', ...xs.map((x) => `$X = ${x}$`)], ys.map((y, i) => [`$Y = ${y}$`, ...xs.map((_, j) => (cache && cache[0] === i && cache[1] === j ? '$a$' : `$${surN(t[i][j], N)}$`))]));
const tirageConjoint = (l, c, N) => { const t = Array.from({ length: l }, () => Array(c).fill(1)); for (let k = l * c; k < N; k++) t[rnd(0, l - 1)][rnd(0, c - 1)]++; return t; };
const somme = (l) => l.reduce((a, b) => a + b, 0);
const pct = (n) => String(n).replace('.', '{,}');
const mille = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\\,');
const prbMarginale = () => {
const N = pick([12, 15, 20, 24]), x0 = rnd(-1, 1), xs = [x0, x0 + 1, x0 + 2], ys = [0, 1], t = tirageConjoint(2, 3, N), i = rnd(0, 1), j = rnd(0, 2), k = rnd(0, 2), a = t[i][j], m = t[0][k] + t[1][k];
return exo({
title: 'Loi conjointe : case effacée et loi marginale', skill: 'Lire une loi marginale dans un tableau',
statement: r`Le tableau donne la loi du couple $(X, Y)$. Une case, notée $a$, a été effacée.${conjointe(xs, ys, t, N, [i, j])}**Donner le couple $\big(a ; P(X = ${xs[k]})\big)$.**`,
answer: rep([rq(sim(a, N)), rq(sim(m, N))]), placeholder: 'Ex. : (1/12 ; 5/12)',
hint1: 'Quelle est la somme de toutes les cases d\'une loi conjointe ?', hint2: r`$P(X = ${xs[k]})$ est la somme de la colonne $X = ${xs[k]}$ : on additionne sur toutes les valeurs de $Y$.`,
solution: r`**Case effacée.** La somme des six cases vaut $1$. Les cinq autres ont pour somme $${surN(N - a, N)}$, donc $a = ${surN(a, N)}${sim(a, N)[1] === N ? '' : ` = ${ff(a, N)}`}$.

**Loi marginale.** $P(X = ${xs[k]}) = P(X = ${xs[k]}, Y = 0) + P(X = ${xs[k]}, Y = 1) = ${surN(t[0][k], N)} + ${surN(t[1][k], N)} = ${ff(m, N)}$.`
});
};
const prbIndep = () => {
const d = rnd(3, 8), n = rnd(1, d - 1), e = rnd(3, 8), m = rnd(1, e - 1), A = sim(n, d), B = sim(m, e), U = plus(plus(A, B), fois([-1, 1], fois(A, B)));
return exo({
title: 'Événements indépendants : retrouver une probabilité', skill: 'Traduire l\'indépendance de deux événements',
statement: r`$A$ et $B$ sont deux événements **indépendants**, avec $P(A) = ${fq(A)}$ et $P(A \cup B) = ${fq(U)}$.

**Calculer $P(B)$.**`,
answer: rq(B), placeholder: 'Une fraction',
hint1: r`Écris $P(A \cup B)$ avec $P(A)$, $P(B)$ et $P(A \cap B)$.`, hint2: r`Par indépendance, $P(A \cap B) = P(A)\,P(B)$. Il reste une équation du premier degré.`,
solution: r`Avec $x = P(B)$ : $P(A \cup B) = P(A) + x - P(A)\,x$, donc
$$${fq(U)} = ${fq(A)} + ${fq(moins([1, 1], A))}x.$$

Donc $x = \left(${fq(U)} - ${fq(A)}\right) \div ${fq(moins([1, 1], A))} = ${fq(B)}$.

**Autre méthode.** Les contraires sont aussi indépendants : $1 - ${fq(U)} = P(\overline{A})\,P(\overline{B})$, d'où $P(\overline{B}) = ${fq(moins([1, 1], B))}$.`
});
};
const prbUniforme = () => {
const a = rnd(-6, 9), n = rnd(2, 12), b = a + n - 1, E = sim(a + b, 2), V = sim(n * n - 1, 12);
return exo({
title: 'Loi uniforme sur des entiers consécutifs', skill: 'Calculer l\'espérance et la variance d\'une loi uniforme',
statement: r`$X$ suit la loi uniforme sur l'ensemble des entiers de $${a}$ à $${b}$, bornes comprises.

**Donner le couple $\big(E(X) ; V(X)\big)$.**`,
answer: rep([rq(E), rq(V)]), placeholder: 'Ex. : (7/2 ; 35/12)',
hint1: 'Combien y a-t-il de valeurs ? Où est leur milieu ?', hint2: r`Écris $X = ${a - 1} + U$, avec $U$ uniforme sur $\{1, \dots, n\}$. On sait que $V(U) = \frac{n^2 - 1}{12}$.`,
solution: r`Il y a $${b} - ${par(a)} + 1 = ${n}$ valeurs, toutes de probabilité $${ff(1, n)}$.

**Espérance.** Par symétrie, c'est le milieu : $E(X) = \frac{${a}${b ? ` ${pm(b)}` : ''}}{2} = ${fq(E)}$.

**Variance.** Un décalage ne change pas la variance : c'est celle de la loi uniforme sur $\{1, \dots, ${n}\}$, soit $\frac{${n}^2 - 1}{12} = ${fq(V)}$.`
});
};
const prbMarkov = () => {
const m = rnd(2, 15), k = pick([2, 4, 5, 10, 20, 25]), a = m * k, z = rnd(0, 1), qui = pick(['le nombre de messages reçus en une heure', 'le nombre de pannes d\'un réseau en un an', 'le nombre de clients d\'une boutique en une matinée', 'le nombre de fautes d\'un texte']);
return exo({
title: 'Seuil donné par l\'inégalité de Markov', skill: 'Majorer une probabilité à partir de l\'espérance seule',
statement: r`$X$ est ${qui}. On sait seulement que $X \ge 0$ et $E(X) = ${m}$.

**Quel est le plus petit réel $a > 0$ pour lequel l'inégalité de Markov garantit $P(X \ge a) \le ${z ? ff(1, k) : pct(1 / k)}$ ?**`,
answer: String(a), placeholder: 'Un nombre',
hint1: r`Écris l'inégalité de Markov pour une variable positive : elle fait intervenir $E(X)$ et $a$.`, hint2: r`On veut $\frac{E(X)}{a} \le ${z ? ff(1, k) : pct(1 / k)}$.`,
solution: r`L'inégalité de Markov donne $P(X \ge a) \le \frac{E(X)}{a} = \frac{${m}}{a}$, pour tout $a > 0$.

Elle garantit la majoration voulue dès que $\frac{${m}}{a} \le ${ff(1, k)}$, c'est-à-dire $a \ge ${m} \times ${k} = ${a}$.

C'est une garantie valable pour **toutes** les lois positives d'espérance $${m}$. Pour une loi connue, le vrai seuil est souvent bien plus petit.`
});
};
const prbCondition = () => {
const N = pick([12, 15, 20, 24]), x0 = rnd(-1, 1), xs = [x0, x0 + 1, x0 + 2], ys = [0, 1], t = tirageConjoint(2, 3, N), i = rnd(0, 1), k = rnd(0, 2), S = somme(t[i]), E = sim(somme(xs.map((x, j) => x * t[i][j])), S);
return exo({
title: 'Loi conditionnelle lue dans un tableau', skill: 'Passer d\'une loi conjointe à une loi conditionnelle',
statement: r`Voici la loi du couple $(X, Y)$.${conjointe(xs, ys, t, N)}**Donner le couple $\big(P(X = ${xs[k]} \mid Y = ${i}) ; E(X \mid Y = ${i})\big)$.**`,
answer: rep([rq(sim(t[i][k], S)), rq(E)]), placeholder: 'Ex. : (2/5 ; 7/5)',
hint1: r`Savoir que $Y = ${i}$, c'est ne garder que la ligne $Y = ${i}$. Quelle est sa somme ?`, hint2: r`Divise chaque case de cette ligne par $P(Y = ${i}) = ${surN(S, N)}$ : tu obtiens la loi conditionnelle, dont la somme vaut $1$.`,
solution: r`**Marginale.** $P(Y = ${i}) = ${surN(S, N)}$.

**Loi conditionnelle.** On divise la ligne $Y = ${i}$ par cette valeur :
$$${xs.map((x, j) => r`P(X = ${x} \mid Y = ${i}) = ${ff(t[i][j], S)}`).join(r`, \quad `)}.$$

**Espérance conditionnelle.** $E(X \mid Y = ${i}) = ${xs.map((x, j) => (x ? r`${par(x)} \times ${ff(t[i][j], S)}` : '')).filter(Boolean).join(' + ')} = ${fq(E)}$${xs.includes(0) ? ' (la valeur $0$ ne compte pas)' : ''}.`
});
};
const prbBayes = () => {
const [a, b, c] = pick([[5, 3, 2], [4, 4, 2], [6, 3, 1], [5, 4, 1], [2, 3, 5], [7, 2, 1]]), d = melange([1, 2, 3, 4, 5, 6]).slice(0, 3), z = rnd(0, 2), w = [a * d[0], b * d[1], c * d[2]], S = somme(w), nom = ['A', 'B', 'C'][z];
const [obj, mach, def] = pick([['pièces', 'machines', 'défectueuse'], ['colis', 'dépôts', 'abîmé'], ['ampoules', 'usines', 'défectueuse']]), fem = obj !== 'colis';
return exo({
title: 'Formule de Bayes avec trois causes', skill: 'Remonter de l\'effet à la cause',
statement: r`Des ${obj} viennent de trois ${mach} $A$, $B$ et $C$, dans les proportions $${a * 10}\,\%$, $${b * 10}\,\%$ et $${c * 10}\,\%$. Parmi ${fem ? 'celles' : 'ceux'} de $A$, $${d[0]}\,\%$ sont ${def}s. Pour $B$, c'est $${d[1]}\,\%$, et pour $C$, $${d[2]}\,\%$.

On en choisit ${fem ? 'une' : 'un'} au hasard : ${fem ? 'elle' : 'il'} est ${def}. **Quelle est la probabilité qu'${fem ? 'elle' : 'il'} vienne de $${nom}$ ?**`,
answer: rq(sim(w[z], S)), placeholder: 'Une fraction',
hint1: r`Calcule d'abord la probabilité de l'événement observé avec la formule des probabilités totales.`, hint2: r`$P(${nom} \mid D) = \frac{P(${nom})\,P(D \mid ${nom})}{P(D)}$. Les facteurs $\frac{1}{1\,000}$ se simplifient.`,
solution: r`On note $D$ l'événement « ${fem ? 'elle' : 'il'} est ${def} ».

**Probabilités totales.** $P(D) = \frac{${a} \times ${d[0]} + ${b} \times ${d[1]} + ${c} \times ${d[2]}}{1\,000} = \frac{${S}}{1\,000}$.

**Bayes.** $P(${nom} \mid D) = \frac{${w[z]}}{1\,000} \div \frac{${S}}{1\,000} = ${ff(w[z], S)}$.

**Contrôle.** Les trois probabilités a posteriori, $${w.map((x) => surN(x, S)).join('$, $')}$, ont bien pour somme $1$.`
});
};
const bin = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return k < 0 || k > n ? 0 : Math.round(c); };
const prbHyper = () => {
const R = rnd(2, 6), B = rnd(2, 6), n = rnd(2, 4), k = rnd(0, n); if (k > R || n - k > B || (R + B) < n + 1) return prbHyper();
const N = R + B, z = rnd(0, 1), v = sim(bin(R, k) * bin(B, n - k), bin(N, n)), E = sim(n * R, N);
return exo({
title: 'Tirage sans remise', skill: 'Reconnaître une loi hypergéométrique et dénombrer',
statement: r`Une urne contient $${R}$ boules rouges et $${B}$ boules bleues. On tire $${n}$ boules **sans remise**. Soit $X$ le nombre de boules rouges tirées.

**${z ? r`Donner le couple $\big(P(X = ${k}) ; E(X)\big)$` : r`Calculer $P(X = ${k})$`}.**`,
answer: z ? rep([rq(v), rq(E)]) : rq(v), placeholder: z ? 'Ex. : (3/7 ; 6/7)' : 'Une fraction',
hint1: 'Les tirages ne sont pas indépendants : ce n\'est pas une loi binomiale. Combien y a-t-il de tirages possibles, sans tenir compte de l\'ordre ?', hint2: r`On choisit $${k}$ rouge${k > 1 ? 's' : ''} parmi $${R}$ et $${n - k}$ bleue${n - k > 1 ? 's' : ''} parmi $${B}$, sur $\binom{${N}}{${n}}$ tirages.`,
solution: r`**Dénombrement.** Les $\binom{${N}}{${n}} = ${bin(N, n)}$ ensembles de $${n}$ boules sont équiprobables. Donc
$$P(X = ${k}) = \frac{\binom{${R}}{${k}} \times \binom{${B}}{${n - k}}}{\binom{${N}}{${n}}} = \frac{${bin(R, k)} \times ${bin(B, n - k)}}{${bin(N, n)}} = ${fq(v)}.$$

**Espérance.** $X$ est la somme de $${n}$ indicatrices, une par tirage. Chacune a pour espérance $\frac{${R}}{${N}}$, même sans remise : $E(X) = ${n} \times \frac{${R}}{${N}} = ${fq(E)}$. La loi binomiale donne la même espérance, mais pas les mêmes probabilités.`
});
};
const prbCase = () => {
let p, q;
do { p = sim(rnd(1, 4), 5 + rnd(0, 1)); q = sim(rnd(1, 4), 5 + rnd(0, 2)); } while (p[0] >= p[1] || q[0] >= q[1]);
const p1 = moins([1, 1], p), q1 = moins([1, 1], q), A = fois(p, q), B = fois(p, q1), C = fois(p1, q), D = fois(p1, q1);
return exo({
title: 'Compléter un tableau de variables indépendantes', skill: 'Exploiter l\'indépendance dans une loi conjointe',
statement: r`$X$ et $Y$ sont **indépendantes** et ne prennent que les valeurs $0$ et $1$. On connaît deux cases de la loi du couple.${tableau(['', '$X = 0$', '$X = 1$'], [['$Y = 0$', `$${fq(A)}$`, '$c$'], ['$Y = 1$', `$${fq(B)}$`, '$d$']])}**Donner le couple $(c ; d)$.**`,
answer: rep([rq(C), rq(D)]), placeholder: 'Ex. : (1/5 ; 2/5)',
hint1: r`La première colonne donne $P(X = 0)$. Que vaut alors $P(X = 1)$ ?`, hint2: r`Par indépendance, la loi de $Y$ est la même dans chaque colonne : les deux colonnes sont proportionnelles.`,
solution: r`**Loi de $X$.** $P(X = 0) = ${fq(A)} + ${fq(B)} = ${fq(p)}$, donc $P(X = 1) = ${fq(p1)}$.

**Loi de $Y$.** Par indépendance, $P(Y = 0) = P(Y = 0 \mid X = 0) = ${fq(A)} \div ${fq(p)} = ${fq(q)}$, et $P(Y = 1) = ${fq(q1)}$.

**Cases.** $c = ${fq(p1)} \times ${fq(q)} = ${fq(C)}$ et $d = ${fq(p1)} \times ${fq(q1)} = ${fq(D)}$.

**Contrôle.** La somme des quatre cases vaut bien $1$. Sans l'indépendance, on connaîtrait seulement $c + d$.`
});
};
const prbMaximum = () => {
const m = rnd(4, 8), n = rnd(2, 3), k = rnd(2, m), z = rnd(0, 1), v = z ? sim(k ** n - (k - 1) ** n, m ** n) : sim((m - k + 1) ** n - (m - k) ** n, m ** n);
return exo({
title: 'Loi du plus grand ou du plus petit résultat', skill: 'Passer par la fonction de répartition',
statement: r`On lance $${n}$ fois un dé équilibré à $${m}$ faces, numérotées de $1$ à $${m}$. Soit $M$ le plus ${z ? 'grand' : 'petit'} des $${n}$ résultats.

**Calculer $P(M = ${k})$.**`,
answer: rq(v), placeholder: 'Une fraction',
hint1: z ? r`$P(M = ${k})$ n'est pas facile à trouver directement. Commence par $P(M \le ${k})$.` : r`$P(M = ${k})$ n'est pas facile à trouver directement. Commence par $P(M \ge ${k})$.`, hint2: z ? r`$M \le ${k}$ signifie que **tous** les résultats sont inférieurs ou égaux à $${k}$. Puis $P(M = ${k}) = P(M \le ${k}) - P(M \le ${k - 1})$.` : r`$M \ge ${k}$ signifie que **tous** les résultats sont supérieurs ou égaux à $${k}$. Puis $P(M = ${k}) = P(M \ge ${k}) - P(M \ge ${k + 1})$.`,
solution: z ? r`Les lancers sont indépendants : $P(M \le j) = \left(\frac{j}{${m}}\right)^${n}$ pour $1 \le j \le ${m}$. Donc
$$P(M = ${k}) = P(M \le ${k}) - P(M \le ${k - 1}) = \frac{${k ** n}}{${m ** n}} - \frac{${(k - 1) ** n}}{${m ** n}} = ${fq(v)}.$$` : r`Les lancers sont indépendants : $P(M \ge j) = \left(\frac{${m + 1} - j}{${m}}\right)^${n}$ pour $1 \le j \le ${m}$. Donc
$$P(M = ${k}) = P(M \ge ${k}) - P(M \ge ${k + 1}) = \frac{${(m - k + 1) ** n}}{${m ** n}} - \frac{${(m - k) ** n}}{${m ** n}} = ${fq(v)}.$$`
});
};
const prbCovariance = () => {
const N = pick([10, 12, 15, 20]), xs = [-1, 0, 1], t = tirageConjoint(2, 3, N), ys = pick([[0, 1], [-1, 1], [0, 2]]);
let ex = 0, ey = 0, exy = 0; t.forEach((l, i) => l.forEach((n, j) => { ex += xs[j] * n; ey += ys[i] * n; exy += xs[j] * ys[i] * n; }));
const c = sim(exy * N - ex * ey, N * N);
return exo({
title: 'Covariance calculée sur un tableau', skill: 'Calculer une covariance à partir de la loi conjointe',
statement: r`Voici la loi du couple $(X, Y)$.${conjointe(xs, ys, t, N)}**Calculer $\text{Cov}(X, Y)$.**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Il faut trois espérances : $E(X)$, $E(Y)$ et $E(XY)$. Pour la dernière, on parcourt toutes les cases.`, hint2: r`$\text{Cov}(X, Y) = E(XY) - E(X)\,E(Y)$. Les cases où $X = 0$${ys.includes(0) ? ' ou $Y = 0$' : ''} ne comptent pas dans $E(XY)$.`,
solution: r`**Marginales.** $E(X) = P(X = 1) - P(X = -1) = ${surN(t[0][2] + t[1][2], N)} - ${surN(t[0][0] + t[1][0], N)} = ${ff(ex, N)}$ et $E(Y) = ${ff(ey, N)}$.

**Produit.** $E(XY) = \sum_{x, y} xy\,P(X = x, Y = y) = ${ff(exy, N)}$.

**Covariance.** $\text{Cov}(X, Y) = ${ff(exy, N)} - ${parf(sim(ex, N))} \times ${parf(sim(ey, N))} = ${fq(c)}$.

${c[0] ? 'Elle n\'est pas nulle : $X$ et $Y$ ne sont pas indépendantes.' : 'Elle est nulle, mais cela ne prouve pas que $X$ et $Y$ sont indépendantes.'}`
});
};
const prbTaille = () => {
const V = rnd(1, 9), k = pick([1, 2, 4, 5, 10]), al = pick([1, 2, 4, 5, 10]), n = V * k * k * 100 / al; if (n !== Math.round(n) || n < 20) return prbTaille();
return exo({
title: 'Taille d\'échantillon garantie', skill: 'Utiliser l\'inégalité de Bienaymé-Tchebychev',
statement: r`Des variables indépendantes $X_1, X_2, \dots$ ont la même loi, d'espérance $m$ inconnue et de variance $${V}$. On note $\overline{X}_n$ la moyenne des $n$ premières.

**Quel est le plus petit $n$ pour lequel l'inégalité de Bienaymé-Tchebychev garantit $P\left(\left|\overline{X}_n - m\right| \ge ${pct(1 / k)}\right) \le ${pct(al / 100)}$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Quelle est la variance de $\overline{X}_n$ ?`, hint2: r`$V\left(\overline{X}_n\right) = \frac{${V}}{n}$. L'inégalité donne $P\left(\left|\overline{X}_n - m\right| \ge \varepsilon\right) \le \frac{${V}}{n\varepsilon^2}$.`,
solution: r`Par indépendance, $V\left(\overline{X}_n\right) = \frac{1}{n^2} \times n \times ${V} = \frac{${V}}{n}$. Avec $\varepsilon = ${pct(1 / k)}$ :
$$P\left(\left|\overline{X}_n - m\right| \ge \varepsilon\right) \le \frac{${V}}{n\varepsilon^2} = \frac{${V * k * k}}{n}.$$

On veut $\frac{${V * k * k}}{n} \le ${pct(al / 100)}$, c'est-à-dire $n \ge \frac{${V * k * k}}{${pct(al / 100)}} = ${mille(n)}$.

Diviser $\varepsilon$ par $2$ multiplie la taille par $4$. Cette garantie est valable pour toutes les lois : elle est souvent très prudente.`
});
};
const prbGeneratrice = () => {
const z = rnd(0, 1), l = rnd(1, 6), n = rnd(2, 8), p = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]), k = rnd(2, 6), s = rnd(1, 4), q = moins([1, 1], p);
const E = z ? [s * k, 1] : plus([l, 1], fois([n, 1], p)), V = z ? [s * k * (k - 1), 1] : plus([l, 1], fois([n, 1], fois(p, q)));
const e = r`\frac{t}{${k} - ${co(k - 1)}t}`;
return exo({
title: 'Reconnaître une loi par sa fonction génératrice', skill: 'Factoriser une fonction génératrice et identifier des lois usuelles',
statement: r`$X$ a pour fonction génératrice $G_X(t) = ${z ? (s > 1 ? r`\left(${e}\right)^${s}` : e) : r`e^{${l}(t - 1)}\left(${fq(q)} + ${cf(p)}t\right)^${n}`.replace('e^{1(t - 1)}', 'e^{t - 1}')}$.

**Donner le couple $\big(E(X) ; V(X)\big)$.**`,
answer: rep([rq(E), rq(V)]), placeholder: 'Ex. : (7/2 ; 11/4)',
hint1: z && s === 1 ? r`Mets $${k}$ en facteur au dénominateur : tu reconnais une loi usuelle.` : 'Un produit de fonctions génératrices correspond à une somme de variables indépendantes. Quelles lois reconnais-tu ?', hint2: z ? r`$${e} = \frac{pt}{1 - (1 - p)t}$ avec $p = ${ff(1, k)}$ : c'est une loi géométrique, d'espérance $\frac{1}{p}$ et de variance $\frac{1 - p}{p^2}$.` : r`Le premier facteur est celui de la loi de Poisson de paramètre $${l}$, le second celui de la loi $\mathcal{B}\left(${n} ; ${fq(p)}\right)$.`,
solution: z ? r`On a $${e} = \frac{\frac{1}{${k}}t}{1 - ${ff(k - 1, k)}t}$ : c'est la fonction génératrice de la loi géométrique de paramètre $p = ${ff(1, k)}$, d'espérance $${k}$ et de variance $\frac{1 - p}{p^2} = ${k * (k - 1)}$.

${s > 1 ? r`La puissance $${s}$ signifie que $X$ a la loi d'une somme de $${s}$ variables indépendantes de cette loi. Les espérances s'ajoutent, et les variances aussi : $E(X) = ${s} \times ${k} = ${s * k}$ et $V(X) = ${s} \times ${k * (k - 1)} = ${s * k * (k - 1)}$.` : r`Donc $E(X) = ${k}$ et $V(X) = ${k * (k - 1)}$.`}

La fonction génératrice caractérise la loi : c'est ce qui permet de conclure.` : r`Le facteur $e^{${l === 1 ? '' : l}${l === 1 ? 't - 1' : '(t - 1)'}}$ correspond à la loi de Poisson de paramètre $${l}$ (espérance et variance $${l}$). L'autre correspond à la loi binomiale $\mathcal{B}\left(${n} ; ${fq(p)}\right)$, d'espérance $${fq(fois([n, 1], p))}$ et de variance $${fq(fois([n, 1], fois(p, q)))}$.

$X$ a donc la loi d'une somme de deux variables **indépendantes** de ces lois :
$$E(X) = ${l} + ${fq(fois([n, 1], p))} = ${fq(E)}, \qquad V(X) = ${l} + ${fq(fois([n, 1], fois(p, q)))} = ${fq(V)}.$$`
});
};
const prbIndicatrices = () => {
const z = rnd(0, 2);
if (z === 0) {
const m = rnd(3, 8), n = rnd(2, 3), E = fois([m, 1], moins([1, 1], sim((m - 1) ** n, m ** n)));
return indicatrices(r`On lance $${n}$ fois un dé équilibré à $${m}$ faces. Soit $X$ le nombre de faces **différentes** obtenues au moins une fois.`, E, r`Pour chaque face $i$, soit $A_i$ l'indicatrice de « la face $i$ sort au moins une fois ».`, r`$E(A_i) = 1 - \left(\frac{${m - 1}}{${m}}\right)^${n}$, et il y a $${m}$ faces.`, r`$P(\text{la face } i \text{ ne sort pas}) = \left(\frac{${m - 1}}{${m}}\right)^${n}$, donc $E(A_i) = ${fq(sim(m ** n - (m - 1) ** n, m ** n))}$. Il y a $${m}$ faces : $E(X) = ${m} \times ${fq(sim(m ** n - (m - 1) ** n, m ** n))} = ${fq(E)}$.`);
}
if (z === 1) {
const n = rnd(3, 12), p = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), u = fois([2, 1], fois(p, moins([1, 1], p))), E = fois([n - 1, 1], u);
return indicatrices(r`On lance $${n}$ fois une pièce qui donne « pile » avec la probabilité $${fq(p)}$, les lancers étant indépendants. Soit $X$ le nombre de **changements** : les rangs $i \ge 2$ où le résultat diffère du précédent.`, E, r`Pour chaque $i$ de $2$ à $${n}$, soit $A_i$ l'indicatrice de « le lancer $i$ diffère du précédent ».`, r`Deux lancers successifs diffèrent avec la probabilité $2p(1 - p)$. Combien y a-t-il d'indicatrices ?`, r`$E(A_i) = 2 \times ${fq(p)} \times ${fq(moins([1, 1], p))} = ${fq(u)}$. Il y a $${n - 1}$ indicatrices : $E(X) = ${n - 1} \times ${fq(u)} = ${fq(E)}$.`);
}
const n = rnd(3, 6); let E = [0, 1]; for (let i = 1; i <= n; i++) E = plus(E, [1, i]);
return indicatrices(r`On range au hasard $${n}$ livres d'épaisseurs différentes, tous les ordres étant équiprobables. Soit $X$ le nombre de livres plus épais que **tous** ceux placés avant eux (le premier compte toujours).`, E, r`Pour chaque position $i$, soit $A_i$ l'indicatrice de « le livre $i$ est plus épais que tous les précédents ».`, r`Parmi les $i$ premiers livres, le plus épais a autant de chances d'être à chaque place : $E(A_i) = \frac{1}{i}$.`, r`Parmi les $i$ premiers livres, le plus épais est à la place $i$ avec la probabilité $\frac{1}{i}$. Donc $E(X) = ${[...Array(n)].map((_, i) => ff(1, i + 1)).join(' + ')} = ${fq(E)}$.`);
};
const indicatrices = (sujet, E, pose, indice, calcul) => exo({
title: 'Espérance par une somme d\'indicatrices', skill: 'Décomposer une variable en indicatrices',
statement: sujet + '\n\n**Calculer $E(X)$.**', answer: rq(E), placeholder: 'Entier ou fraction',
hint1: 'Ne cherche pas la loi de $X$ : écris $X$ comme une somme de variables qui valent $0$ ou $1$. ' + pose, hint2: indice,
solution: r`**Décomposition.** ${pose} Alors $X$ est la somme de ces indicatrices.

**Linéarité.** L'espérance d'une indicatrice est la probabilité de l'événement. ${calcul}

La linéarité de l'espérance est vraie même si les indicatrices ne sont pas indépendantes : c'est tout l'intérêt de la méthode.`
});
const prbErreur = () => erreur('couples et variances', 'Contrôler l\'usage de l\'indépendance et de la variance', [
() => { const [V, a] = pick([[1, 2], [4, 4], [9, 6], [1, 3], [4, 6], [9, 9], [2, 4], [3, 6], [5, 5], [4, 8]]), m = rnd(10, 60); return { i: r`$X$ a pour espérance $${m}$ et pour variance $${V}$. On ne sait rien d'autre de sa loi. Un étudiant majore $P(X \ge ${m + a})$.`, k: 4, l: [
r`L'inégalité de Bienaymé-Tchebychev donne $P(|X - ${m}| \ge ${a}) \le \frac{${V}}{${a}^2} = ${ff(V, a * a)}$.`, r`Si $X \ge ${m + a}$, alors $|X - ${m}| \ge ${a}$.`, r`Donc $P(X \ge ${m + a}) \le ${ff(V, a * a)}$.`, r`Les écarts vers le haut et vers le bas ont la même probabilité, donc $P(X \ge ${m + a}) \le ${ff(V, 2 * a * a)}$.`, r`On a ainsi divisé la majoration par $2$.`],
p: r`Rien ne dit que la loi de $X$ est symétrique autour de $${m}$.`, c: r`On garde $P(X \ge ${m + a}) \le ${ff(V, a * a)}$. La moitié peut être dépassée : si $X$ prend la valeur $${m + a}$ avec la probabilité $p = ${ff(V, V + a * a)}$ et la valeur $${m} - ${ff(V, a)}$ sinon, on retrouve la même espérance et la même variance, et $p > ${ff(V, 2 * a * a)}$.` }; },
() => { const n = pick([4, 6, 8, 10, 12, 20]); return { i: r`On lance deux dés équilibrés à $${n}$ faces, numérotées de $1$ à $${n}$. $M$ est le plus grand des deux résultats $X$ et $Y$. Un étudiant cherche $P(M = ${n - 1})$.`, k: 4, l: [
r`$X$ et $Y$ sont indépendantes et suivent la loi uniforme sur les entiers de $1$ à $${n}$.`,
r`L'événement $\{M \le k\}$ est l'intersection de $\{X \le k\}$ et de $\{Y \le k\}$.`, r`Par indépendance, $P(M \le k) = \left(\frac{k}{${n}}\right)^2$ pour $1 \le k \le ${n}$.`, r`L'événement $\{M = k\}$ est, lui aussi, l'intersection de $\{X = k\}$ et de $\{Y = k\}$.`, r`Donc $P(M = ${n - 1}) = ${ff(1, n * n)}$.`],
p: r`$M = k$ demande que **l'un** des résultats soit $k$ et que l'autre soit au plus $k$. L'intersection oublie par exemple $X = ${n - 1}$ et $Y = 1$.`, c: r`$P(M = ${n - 1}) = P(M \le ${n - 1}) - P(M \le ${n - 2}) = \frac{${(n - 1) ** 2} - ${(n - 2) ** 2}}{${n * n}} = ${ff(2 * n - 3, n * n)}$.` }; },
() => { const a = rnd(2, 5); return { i: r`$X$ est uniforme sur $\{-${a}, 0, ${a}\}$ et $Y = X^2$. Un étudiant étudie leur indépendance.`, k: 3, l: [
r`$E(X) = 0$ et $E(XY) = E(X^3) = 0$.`, r`Donc $\text{Cov}(X, Y) = E(XY) - E(X)\,E(Y) = 0$.`, r`La covariance est nulle, donc $X$ et $Y$ sont indépendantes.`, r`En particulier, $P(X = 0, Y = 0) = P(X = 0)\,P(Y = 0)$.`],
p: r`La réciproque est fausse : une covariance nulle ne donne pas l'indépendance.`, c: r`$P(X = 0, Y = 0) = \frac{1}{3}$, alors que $P(X = 0)\,P(Y = 0) = \frac{1}{9}$ : $X$ et $Y$ ne sont pas indépendantes. D'ailleurs, $X$ détermine $Y$.` }; },
() => { const a = rnd(2, 9), b = rnd(1, a - 1); return { i: r`$X$ et $Y$ sont indépendantes, avec $V(X) = ${a}$ et $V(Y) = ${b}$. Un étudiant calcule $V(X - Y)$.`, k: 2, l: [
r`Les variables sont indépendantes, donc $\text{Cov}(X, Y) = 0$.`, r`On en déduit $V(X - Y) = V(X) - V(Y)$.`, r`Donc $V(X - Y) = ${a - b}$.`],
p: r`$V(-Y) = (-1)^2\,V(Y) = V(Y)$ : les variances s'**ajoutent**, même pour une différence.`, c: r`$V(X - Y) = V(X) + V(Y) - 2\,\text{Cov}(X, Y) = ${a} + ${b} = ${a + b}$.` }; },
() => { const n = rnd(3, 9), V = rnd(2, 6); return { i: r`$X$ a pour variance $${V}$. Un étudiant compare $${n}X$ et la somme $S$ de $${n}$ variables indépendantes de même loi que $X$.`, k: 3, l: [
r`Par linéarité, $E(${n}X) = E(S) = ${n}\,E(X)$.`, r`Par indépendance, $V(S) = ${n} \times ${V} = ${n * V}$.`, r`De même, $V(${n}X) = ${n} \times ${V} = ${n * V}$.`, r`Les variables $${n}X$ et $S$ ont donc la même espérance et la même variance.`],
p: r`Dans $${n}X$, c'est la **même** variable qui est répétée. Le coefficient sort au carré.`, c: r`$V(${n}X) = ${n}^2 \times ${V} = ${n * n * V}$. Répéter la même mesure amplifie les écarts, alors que des mesures indépendantes se compensent en partie.` }; },
() => { const k = pick([2, 4, 5, 10]); return { i: r`Un étudiant calcule $E\left(\frac{1}{X}\right)$ pour $X$ uniforme sur $\{1, ${k}\}$.`, k: 2, l: [
r`On a $E(X) = \frac{1 + ${k}}{2} = ${ff(k + 1, 2)}$.`, r`Donc $E\left(\frac{1}{X}\right) = \frac{1}{E(X)}$.`, r`On trouve $E\left(\frac{1}{X}\right) = ${ff(2, k + 1)}$.`],
p: r`L'espérance est linéaire, mais elle ne se comporte pas ainsi avec une fonction quelconque.`, c: r`Par la formule de transfert, $E\left(\frac{1}{X}\right) = \frac{1}{2}\left(1 + \frac{1}{${k}}\right) = ${ff(k + 1, 2 * k)}$.` }; },
() => { const l = rnd(2, 5), m = rnd(1, 4); return { i: r`$X$ et $Y$ sont indépendantes, de lois de Poisson de paramètres $${l}$ et $${m}$. Un étudiant étudie $Z = X + 2Y$.`, k: 2, l: [
r`Par linéarité, $E(Z) = ${l} + 2 \times ${m} = ${l + 2 * m}$.`, r`Une combinaison de variables de Poisson indépendantes suit une loi de Poisson : $Z$ suit $\mathcal{P}(${l + 2 * m})$.`, r`Donc $V(Z) = ${l + 2 * m}$.`],
p: r`C'est vrai pour la **somme** $X + Y$, mais pas pour $X + 2Y$.`, c: r`$V(Z) = V(X) + 4\,V(Y) = ${l} + 4 \times ${m} = ${l + 4 * m}$, différent de $E(Z)$ : ce n'est donc pas une loi de Poisson.` }; }
], 'À chaque ligne, demande-toi si la règle utilisée exige l\'indépendance, et si elle est vraie pour une différence, un multiple ou une fonction.', 'Teste la règle douteuse sur un cas très simple : une variable qui prend deux valeurs, ou $Y = X$.');
const prbManque = () => manque([
{ s: r`$X$ et $Y$ ont une variance.`, c: r`$V(X + Y) = V(X) + V(Y)$.`, h: [r`$\text{Cov}(X, Y) = 0$.`, r`$X$ et $Y$ ont la même loi.`, r`$E(X) = E(Y) = 0$.`, r`$X$ et $Y$ prennent un nombre fini de valeurs.`],
f: [
r`Avec $Y = X$, les lois sont les mêmes, mais $V(X + Y) = V(2X) = 4V(X)$, et non $2V(X)$.`,
r`Avec $Y = X$, de moyenne nulle, $V(X + Y) = 4V(X)$, et non $2V(X)$ : les espérances n'interviennent pas.`,
r`Le nombre de valeurs ne compte pas : avec $Y = X$ uniforme sur $\{-1, 1\}$, $V(X + Y) = 4$, et non $2$.`
],
p: r`$V(X + Y) = V(X) + V(Y) + 2\,\text{Cov}(X, Y)$ : il faut exactement une covariance nulle. L'indépendance suffit, mais elle n'est pas nécessaire.

Contre-exemple pour les autres : $Y = X$, avec $X$ uniforme sur $\{-1, 1\}$. On trouve $V(2X) = 4$, et non $2$.` },
{ s: r`$X$ et $Y$ sont à valeurs dans $\mathbb{N}$.`, c: r`$G_{X+Y}(t) = G_X(t)\,G_Y(t)$ pour tout $t \in [-1 ; 1]$.`, h: [r`$X$ et $Y$ sont indépendantes.`, r`$X$ et $Y$ ont la même loi.`, r`$\text{Cov}(X, Y) = 0$.`, r`$X$ et $Y$ sont bornées.`],
f: [
r`Avec $Y = X$, les lois sont les mêmes, mais $X + Y = 2X$ ne prend que des valeurs paires : teste avec une loi de Bernoulli.`,
r`Une covariance nulle ne suffit pas : pense à $X$ uniforme sur $\{0, 1, 2\}$ et $Y = (X - 1)^2$. Quelle propriété donne $E(t^Xt^Y) = E(t^X)E(t^Y)$ ?`,
r`Être bornées ne dit rien du lien entre $X$ et $Y$ : teste avec $Y = X$ de loi de Bernoulli.`
],
p: r`Par indépendance, $E(t^Xt^Y) = E(t^X)\,E(t^Y)$.

Une covariance nulle ne suffit pas : si $X$ est uniforme sur $\{0, 1, 2\}$ et $Y = (X - 1)^2$, alors $\text{Cov}(X, Y) = 0$, mais $X + Y$ ne vaut jamais $0$ alors que $G_X(0)\,G_Y(0) = \frac{1}{9}$. Pour les deux autres, prends $Y = X$ avec $X$ de Bernoulli.` },
{ s: r`$X_1, X_2, \dots$ ont la même loi, d'espérance $m$ et de variance finie.`, c: r`La moyenne $\overline{X}_n$ tend vers $m$ en probabilité.`, h: [r`Les $X_i$ sont deux à deux indépendantes.`, r`Les $X_i$ sont bornées.`, r`Les $X_i$ sont positives.`, r`Les $X_i$ ont une fonction génératrice.`],
f: [
r`Si toutes les $X_i$ sont égales à une même variable de Bernoulli, elles sont bornées, mais $\overline{X}_n = X_1$ ne se rapproche pas de $m$.`,
r`Si toutes les $X_i$ sont égales à une même variable de Bernoulli, elles sont positives, mais $\overline{X}_n = X_1$ ne se rapproche pas de $m$.`,
r`Une fonction génératrice décrit la loi de chaque $X_i$, pas le lien entre elles : que se passe-t-il si elles sont toutes égales ?`
],
p: r`On a alors $V\left(\overline{X}_n\right) = \frac{V(X_1)}{n} \to 0$, et l'inégalité de Bienaymé-Tchebychev conclut.

Contre-exemple pour les autres : toutes les $X_i$ sont égales à une même variable de Bernoulli de paramètre $\frac{1}{2}$. Alors $\overline{X}_n = X_1$ ne se rapproche pas de $\frac{1}{2}$.` },
{ s: r`$X$ admet une espérance et $a > 0$.`, c: r`$P(X \ge a) \le \frac{E(X)}{a}$.`, h: [r`$X$ est à valeurs positives.`, r`$X$ est bornée.`, r`$X$ a une variance.`, r`$E(X)$ est positive ou nulle.`],
f: [
r`$X$ uniforme sur $\{-1, 1\}$ est bornée et $E(X) = 0$, mais $P(X \ge 1) = \frac{1}{2}$.`,
r`La variance sert dans l'inégalité de Bienaymé-Tchebychev. Ici, teste $X$ uniforme sur $\{-1, 1\}$ avec $a = 1$.`,
r`$X$ uniforme sur $\{-1, 1\}$ a une espérance nulle, donc positive ou nulle, mais $P(X \ge 1) = \frac{1}{2}$.`
],
p: r`C'est l'inégalité de Markov. Sa preuve utilise $X \ge a$ sur l'événement et $X \ge 0$ ailleurs.

Contre-exemple pour les autres : $X$ uniforme sur $\{-1, 1\}$, d'espérance $0$. On a $P(X \ge 1) = \frac{1}{2}$, plus grand que $0$.` },
{ s: r`$(A_1, A_2, A_3)$ sont trois événements deux à deux incompatibles, de probabilités non nulles.`, c: r`Pour tout événement $B$, $P(B) = \sum_{i=1}^{3} P(A_i)\,P(B \mid A_i)$.`, h: [r`$P(A_1) + P(A_2) + P(A_3) = 1$.`, r`$A_1$, $A_2$ et $A_3$ sont équiprobables.`, r`$B$ est indépendant de chaque $A_i$.`, r`$B$ rencontre chacun des $A_i$.`],
f: [
r`Sur un dé, « obtenir $1$ », « obtenir $2$ » et « obtenir $3$ » sont équiprobables, mais ils n'épuisent pas l'univers.`,
r`Si $B$ est l'événement certain, il est indépendant de tout, et la somme de droite vaut $P(A_1) + P(A_2) + P(A_3)$ : est-ce $P(B)$ ?`,
r`$B$ peut rencontrer chaque $A_i$ et contenir aussi des issues hors des trois : elles seraient oubliées dans la somme.`
],
p: r`Les $A_i$ doivent former un système complet d'événements, à un événement de probabilité nulle près.

Contre-exemple pour les autres : on lance un dé équilibré à six faces, avec $A_i$ = « obtenir $i$ » et $B$ l'événement certain. $B$ est indépendant de chaque $A_i$ et la somme vaut $\frac{1}{2}$, alors que $P(B) = 1$.` }
], 'Quelle formule ou quel théorème donne cette conclusion ? Où utilise-t-on une hypothèse sur la dépendance, sur le signe ou sur l\'univers ?', 'Teste les propositions avec un cas extrême : $Y = X$, une variable qui vaut $-1$ ou $1$, ou l\'événement certain.');
const prbJuger = () => juger({
titre: 'Probabilités : juger des affirmations', competence: 'Connaître les propriétés de l\'espérance, de la variance et de l\'indépendance',
sujet: r`$X$ et $Y$ sont des variables aléatoires discrètes qui ont une variance.`,
vrai: [
propo(r`$E(X + Y) = E(X) + E(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.`, true, r`La linéarité de l'espérance est toujours vraie.`),
propo(r`$V(X - Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes.`, true, r`$V(-Y) = V(Y)$ et la covariance est nulle.`),
propo(r`$\text{Cov}(X, X) = V(X)$.`, true, r`C'est la définition : $E(X^2) - \big(E(X)\big)^2$.`),
propo(r`Si $X$ et $Y$ sont indépendantes, alors $X^2$ et $Y^2$ le sont aussi.`, true, r`Des fonctions de deux variables indépendantes sont indépendantes.`),
propo(r`Si $V(X) = 0$, alors $X$ est constante, sauf sur un événement de probabilité nulle.`, true, r`Une somme de termes positifs nulle : chaque valeur de probabilité non nulle est égale à $E(X)$.`),
propo(r`Une loi géométrique est sans mémoire : $P(X > m + n \mid X > m) = P(X > n)$.`, true, r`$P(X > k) = (1 - p)^k$, et le quotient se simplifie.`)
],
faux: [
propo(r`Si $\text{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, false, r`Contre-exemple : $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$.`),
propo(r`$E(XY) = E(X)\,E(Y)$ pour toutes variables $X$ et $Y$.`, false, r`Contre-exemple : $Y = X$, avec $V(X) \neq 0$.`),
propo(r`Les lois marginales de $X$ et de $Y$ déterminent la loi du couple $(X, Y)$.`, false, r`Avec deux pièces équilibrées, on peut avoir $Y = X$ ou $X$ et $Y$ indépendantes : mêmes marginales, couples différents.`),
propo(r`Si $X$ et $Y$ suivent la même loi, alors $X = Y$.`, false, r`Contre-exemple : $X$ de Bernoulli de paramètre $\frac{1}{2}$ et $Y = 1 - X$.`),
propo(r`$V(3X) = 3\,V(X)$ pour toute variable $X$.`, false, r`Le coefficient sort au carré : $V(3X) = 9\,V(X)$, différent de $3\,V(X)$ dès que $V(X) \neq 0$.`),
propo(r`Deux événements incompatibles de probabilités non nulles sont indépendants.`, false, r`$P(A \cap B) = 0$, alors que $P(A)\,P(B) > 0$.`),
propo(r`$P(A \mid B) = P(B \mid A)$ pour tous événements $A$ et $B$ de probabilités non nulles.`, false, r`D'après la formule de Bayes, il faut en général multiplier par $\frac{P(A)}{P(B)}$.`)
],
indice: r`Teste chaque affirmation sur des cas simples : $Y = X$, $Y = -X$, ou une variable qui prend deux valeurs.`, indice2: r`Distingue ce qui est toujours vrai (linéarité de l'espérance) et ce qui demande l'indépendance.`
});
const prbOrdre = () => pick([
() => preuve('inégalité de Bienaymé-Tchebychev', r`Soit $X$ une variable de moyenne $m$, qui a une variance, et $\varepsilon > 0$. On admet l'inégalité de Markov. On veut démontrer que $P(|X - m| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`, [
r`On pose $Z = (X - m)^2$ : cette variable est positive.`, r`On applique l'inégalité de Markov à $Z$ avec le seuil $\varepsilon^2$ : $P(Z \ge \varepsilon^2) \le \frac{E(Z)}{\varepsilon^2}$.`,
r`Dans cette inégalité, on reconnaît $E(Z) = V(X)$, d'où $P(Z \ge \varepsilon^2) \le \frac{V(X)}{\varepsilon^2}$.`, r`Enfin, $Z \ge \varepsilon^2$ équivaut à $|X - m| \ge \varepsilon$ : on remplace l'événement dans la dernière majoration obtenue.`
], r`C'est l'inégalité de Markov appliquée au carré de l'écart.`, r`Pars de la nouvelle variable. L'inégalité de Markov s'applique à elle.`),
() => preuve('inégalité de Markov', r`Soit $X \ge 0$ une variable discrète qui a une espérance, et $a > 0$. On veut démontrer que $P(X \ge a) \le \frac{E(X)}{a}$.`, [
r`Par définition, $E(X) = \sum_{x} x\,P(X = x)$, où tous les termes sont positifs.`, r`On ne garde dans cette somme que les termes où $x \ge a$ : $E(X) \ge \sum_{x \ge a} x\,P(X = x)$.`,
r`Dans la somme restante, on minore $x$ par $a$ : $E(X) \ge a\sum_{x \ge a} P(X = x)$.`, r`Cette dernière somme de probabilités est $P(X \ge a)$, donc $E(X) \ge a\,P(X \ge a)$.`, r`On divise par $a > 0$ pour conclure.`
], r`L'hypothèse $X \ge 0$ sert au moment où l'on supprime des termes.`),
() => preuve('somme de deux lois de Poisson', r`$X$ et $Y$ sont indépendantes, de lois $\mathcal{P}(\lambda)$ et $\mathcal{P}(\mu)$. On veut démontrer, sans fonction génératrice, que $X + Y$ suit $\mathcal{P}(\lambda + \mu)$.`, [
r`Pour $n \in \mathbb{N}$, on décompose selon la valeur de $X$ : $P(X + Y = n) = \sum_{k=0}^{n} P(X = k, Y = n - k)$.`, r`L'indépendance transforme chaque terme en un produit $P(X = k)\,P(Y = n - k)$.`,
r`On remplace ces deux facteurs par leurs expressions : le terme devient $e^{-(\lambda + \mu)}\frac{\lambda^k\mu^{n-k}}{k!\,(n - k)!}$.`, r`On met $\frac{e^{-(\lambda + \mu)}}{n!}$ en facteur : il reste $\sum_{k=0}^{n} \binom{n}{k}\lambda^k\mu^{n-k}$.`,
r`D'après la formule du binôme, cette somme vaut $(\lambda + \mu)^n$. Donc $P(X + Y = n) = e^{-(\lambda + \mu)}\frac{(\lambda + \mu)^n}{n!}$.`
], r`La décomposition suivant la valeur de $X$ s'appelle une convolution. Avec les fonctions génératrices, la preuve tient en une ligne.`),
() => preuve('indépendance et covariance', r`$X$ et $Y$ sont indépendantes et prennent un nombre fini de valeurs. On veut démontrer que $\text{Cov}(X, Y) = 0$.`, [
r`Par la formule de transfert, $E(XY) = \sum_{x, y} xy\,P(X = x, Y = y)$.`, r`Par indépendance, on remplace $P(X = x, Y = y)$ par $P(X = x)\,P(Y = y)$ dans cette somme.`,
r`La somme double se sépare alors en un produit de deux sommes : $\left(\sum_x x\,P(X = x)\right)\left(\sum_y y\,P(Y = y)\right)$.`, r`On reconnaît $E(X)\,E(Y)$, donc $E(XY) = E(X)\,E(Y)$.`, r`Donc $\text{Cov}(X, Y) = E(XY) - E(X)\,E(Y) = 0$.`
], r`La réciproque est fausse : $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$.`),
() => preuve('une loi de Poisson triée', r`Le nombre $N$ de clients suit $\mathcal{P}(\lambda)$. Chacun achète avec la probabilité $p$, indépendamment du reste. On veut démontrer que le nombre $X$ d'acheteurs suit $\mathcal{P}(\lambda p)$.`, [
r`Sachant $N = n$, $X$ suit la loi binomiale $\mathcal{B}(n, p)$.`, r`On utilise cette loi conditionnelle dans la formule des probabilités totales : $P(X = k) = \sum_{n \ge k} e^{-\lambda}\frac{\lambda^n}{n!}\binom{n}{k}p^k(1 - p)^{n-k}$.`,
r`On simplifie les factorielles et on sort ce qui ne dépend pas de $n$ : $P(X = k) = e^{-\lambda}\frac{(\lambda p)^k}{k!}\sum_{n \ge k} \frac{\big(\lambda(1 - p)\big)^{n-k}}{(n - k)!}$.`, r`On reconnaît la série de l'exponentielle : la somme vaut $e^{\lambda(1 - p)}$.`, r`Il reste $P(X = k) = e^{-\lambda p}\frac{(\lambda p)^k}{k!}$.`
], r`Le nombre de clients qui n'achètent pas suit de même $\mathcal{P}\big(\lambda(1 - p)\big)$.`)
])();
const prbConstante = () => {
const a = rnd(0, 3), b = rnd(0, 3), e = rnd(0, 3), m = rnd(1, 2), n = rnd(1, 3); if (!a || !b || a === b && !e) return prbConstante();
let S = 0, ex = 0; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const w = a * i + b * j + e; S += w; ex += i * w; }
const ens = (k) => r`\{${[...Array(k + 1).keys()].join(', ')}\}`;
return exo({
title: 'Loi conjointe avec une constante', skill: 'Normaliser une loi conjointe, puis en tirer une marginale',
statement: r`Le couple $(X, Y)$ prend ses valeurs dans $${ens(m)} \times ${ens(n)}$, et $P(X = i, Y = j) = c\,(${lin([a, b, e], ['i', 'j', ''])})$.

**Donner le couple $\big(c ; E(X)\big)$.**`,
answer: rep([rq(sim(1, S)), rq(sim(ex, S))]), placeholder: 'Ex. : (1/18 ; 5/6)',
hint1: r`Dresse le tableau des valeurs de $${lin([a, b, e], ['i', 'j', ''])}$. Quelle est la somme de toutes les probabilités ?`, hint2: r`Une fois $c$ connu, additionne sur $j$ pour obtenir la loi de $X$.`,
solution: r`**Constante.** La somme des $${(m + 1) * (n + 1)}$ valeurs de $${lin([a, b, e], ['i', 'j', ''])}$ est $${S}$, donc $c = \frac{1}{${S}}$.

**Loi de $X$.** On additionne sur $j$ :
$$${[...Array(m + 1).keys()].map((i) => { let w = 0; for (let j = 0; j <= n; j++) w += a * i + b * j + e; return r`P(X = ${i}) = ${surN(w, S)}`; }).join(r`, \quad `)}.$$

**Espérance.** $E(X) = ${ff(ex, S)}$.

Ici, $${lin([a, b, e], ['i', 'j', ''])}$ n'est pas un produit d'une fonction de $i$ par une fonction de $j$ : $X$ et $Y$ ne sont pas indépendantes.`
});
};
const prbDecorreler = () => {
const vx = rnd(1, 6), vy = rnd(1, 6), c = rnd(-2, 2, [0]), p = rnd(-2, 3, [0]), q = rnd(-2, 3, [0]), D = p * c + q * vy, Nn = -(p * vx + q * c); if (c * c >= vx * vy || !D || !Nn) return prbDecorreler();
const l = sim(Nn, D);
return exo({
title: 'Rendre deux variables non corrélées', skill: 'Utiliser la bilinéarité de la covariance',
statement: r`On sait que $V(X) = ${vx}$, $V(Y) = ${vy}$ et $\text{Cov}(X, Y) = ${c}$. On cherche $\lambda$ tel que
$$\text{Cov}(X + \lambda Y, ${lin([p, q], ['X', 'Y'])}) = 0.$$

**Que vaut $\lambda$ ?**`,
answer: rq(l), placeholder: 'Entier ou fraction',
hint1: 'La covariance se développe comme un produit. Rappelle-toi que $\\text{Cov}(X, X) = V(X)$.', hint2: r`Calcule $\text{Cov}(X, ${lin([p, q], ['X', 'Y'])})$ et $\text{Cov}(Y, ${lin([p, q], ['X', 'Y'])})$, puis résous une équation du premier degré.`,
solution: r`**Bilinéarité.**
• $\text{Cov}(X, ${lin([p, q], ['X', 'Y'])}) = ${p} \times ${vx} ${q < 0 ? '-' : '+'} ${Math.abs(q)} \times ${par(c)} = ${-Nn}$ ;
• $\text{Cov}(Y, ${lin([p, q], ['X', 'Y'])}) = ${p} \times ${par(c)} ${q < 0 ? '-' : '+'} ${Math.abs(q)} \times ${vy} = ${D}$.

**Équation.** $${-Nn} ${D < 0 ? '-' : '+'} ${co(Math.abs(D))}\lambda = 0$, donc $\lambda = ${fq(l)}$.

Non corrélées ne veut pas dire indépendantes. C'est l'idée de la projection orthogonale, avec la covariance comme produit scalaire.`
});
};
const prbEtapes = () => {
const n = rnd(3, 6), k = rnd(1, n - 1), z = rnd(0, 1); let P = [0, 1];
if (z) { for (let i = k; i <= n; i++) P = plus(P, sim(1, n * i)); } else for (let i = Math.max(1, k); i <= n; i++) P = plus(P, sim(bin(i, k), n * 2 ** i));
const E = z ? sim(n + 3, 4) : sim(n + 1, 4);
return exo({
title: 'Expérience en deux étapes', skill: 'Conditionner par le résultat de la première étape',
statement: r`On tire un entier $N$ au hasard entre $1$ et $${n}$ (loi uniforme). ${z ? r`On tire ensuite un entier $X$ au hasard entre $1$ et $N$ (loi uniforme).` : r`On lance ensuite $N$ fois une pièce équilibrée, et on note $X$ le nombre de « pile ».`}

**Donner le couple $\big(P(X = ${k}) ; E(X)\big)$.**`,
answer: rep([rq(P), rq(E)]), placeholder: 'Ex. : (13/36 ; 3/2)',
hint1: r`Quelle est la loi de $X$ sachant $N = i$ ? Utilise ensuite la formule des probabilités totales.`, hint2: z ? r`$P(X = ${k} \mid N = i) = \frac{1}{i}$ si $i \ge ${k}$, et $0$ sinon. Et $E(X \mid N = i) = \frac{i + 1}{2}$.` : r`Sachant $N = i$, $X$ suit $\mathcal{B}\left(i ; \frac{1}{2}\right)$. Et $E(X \mid N = i) = \frac{i}{2}$.`,
solution: r`**Probabilité.** Sachant $N = i$, $X$ suit ${z ? r`la loi uniforme sur $\{1, \dots, i\}$` : r`la loi $\mathcal{B}\left(i ; \frac{1}{2}\right)$`}. ${k > 1 ? `Les valeurs $i < ${k}$ ne contribuent pas` : 'On moyenne sur $i$'} :
$$P(X = ${k}) = \frac{1}{${n}}\left(${[...Array(n - k + 1)].map((_, j) => (z ? ff(1, k + j) : ff(bin(k + j, k), 2 ** (k + j)))).join(' + ')}\right) = ${fq(P)}.$$

**Espérance.** On moyenne les espérances conditionnelles :
$$E(X) = \sum_{i=1}^{${n}} \frac{1}{${n}} \times ${z ? r`\frac{i + 1}{2}` : r`\frac{i}{2}`} = ${z ? r`\frac{E(N) + 1}{2}` : r`\frac{E(N)}{2}`} = ${fq(E)},$$
car $E(N) = ${ff(n + 1, 2)}$.`
});
};
const prbBernoulli = () => {
const d = pick([2, 3, 4, 5]), e = pick([2, 3, 4, 5]), p = sim(rnd(1, d - 1), d), q = sim(rnd(1, e - 1), e), pq = fois(p, q), D = d * e * pick([1, 2]), c = sim(rnd(-3, 3, [0]), D), a = plus(pq, c), b = moins(p, a), f = moins(q, a), g = moins(moins([1, 1], p), f);
if ([a, b, f, g].some((x) => x[0] < 0)) return prbBernoulli();
const z = rnd(0, 2), v = [a, g, plus(b, f)][z], but = [r`P(X = 1, Y = 1)`, r`P(X = 0, Y = 0)`, r`P(X \neq Y)`][z];
return exo({
title: 'Deux variables de Bernoulli de covariance donnée', skill: 'Retrouver une loi conjointe à partir des marginales et de la covariance',
statement: r`$X$ et $Y$ suivent des lois de Bernoulli de paramètres $${fq(p)}$ et $${fq(q)}$, et $\text{Cov}(X, Y) = ${fq(c)}$.

**Calculer $${but}$.**`,
answer: rq(v), placeholder: 'Entier ou fraction',
hint1: r`Que vaut le produit $XY$ quand $X$ et $Y$ valent $0$ ou $1$ ? Interprète $E(XY)$.`, hint2: r`$E(XY) = P(X = 1, Y = 1) = \text{Cov}(X, Y) + E(X)\,E(Y)$. Complète ensuite le tableau avec les marginales.`,
solution: r`**Première case.** $XY$ vaut $1$ si $X = Y = 1$, et $0$ sinon. Donc
$$P(X = 1, Y = 1) = E(XY) = ${fq(c)} + ${fq(p)} \times ${fq(q)} = ${fq(a)}.$$

**Autres cases, par les marginales.**
• $P(X = 1, Y = 0) = ${fq(p)} - ${fq(a)} = ${fq(b)}$ ;
• $P(X = 0, Y = 1) = ${fq(q)} - ${fq(a)} = ${fq(f)}$ ;
• $P(X = 0, Y = 0) = 1 - ${fq(p)} - ${fq(f)} = ${fq(g)}$.

Donc $${but} = ${fq(v)}$. Pour deux variables de Bernoulli, la covariance détermine la loi du couple. En particulier, covariance nulle et indépendance sont alors équivalentes.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-PRB'(tier) {
return tire(tier, {
1: [prbMarginale, prbIndep, prbUniforme, prbMarkov],
2: [prbCondition, prbBayes, prbHyper, prbCase, prbMaximum],
3: [prbCovariance, prbTaille, prbGeneratrice, prbIndicatrices, prbErreur, prbManque, prbJuger, prbOrdre],
4: [prbConstante, prbDecorreler, prbEtapes, prbBernoulli, prbOrdre]
});
}
});
const pt = (a, b) => `(${a} ; ${b})`;
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-PRB"] = "9b4ae3";
