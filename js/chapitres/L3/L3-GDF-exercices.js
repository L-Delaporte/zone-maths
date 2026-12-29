// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_GDF(tier) {
const more = this._L23_more('L3GDF', tier);
if (more) return more;
const C = 'L3-GDF';
if (tier === 1) {
const [p, q] = this.randChoice([[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [10, 1], [1, 2], [3, 2], [2, 3], [5, 2]]);
const R = this.frac(p, q);
const fam = this.randInt(0, 2);
let ans;
let wrong;
let st;
let sol;
let pre;
if (fam === 0) {
pre = 'K';
st = `Quelle est la courbure de Gauss $K$ d'une sphère de rayon $R = ${R}$ ?`;
ans = this.frac(q * q, p * p); wrong = [[this.frac(q, p), 'C\'est la valeur de chacune des deux courbures principales : comment se combinent-elles dans $K$ ?'], [this.frac(2 * q, p), 'C\'est la somme des deux courbures principales : la courbure de Gauss est leur produit.'], [this.frac(p * p, q * q), 'C\'est $R^2$ : plus une sphère est grande, plus sa courbure est faible.'], ['0', 'Une courbure de Gauss nulle est celle d\'un plan ou d\'un cylindre : sur une sphère, aucune courbure principale ne s\'annule.'], [this.frac(q * q, 2 * p * p), 'Le facteur $\\frac{1}{2}$ vient de la définition de la courbure moyenne : il n\'intervient pas dans $K$.'], [this.frac(4 * q * q, p * p), 'Ce serait la courbure d\'une sphère de diamètre $R$ : ici, $R$ est le rayon.']];
sol = `Les deux courbures principales valent $\\frac{1}{R}$ (au signe près), donc $K = \\frac{1}{R^2} = ${ans}$.`;
} else if (fam === 1) {
pre = '|H|';
st = `Quelle est la valeur absolue de la courbure moyenne $H = \\frac{k_1 + k_2}{2}$ d'une sphère de rayon $R = ${R}$ ?`;
ans = this.frac(q, p); wrong = [[this.frac(q * q, p * p), 'C\'est la courbure de Gauss, produit des courbures principales : ici, il faut leur moyenne.'], [this.frac(2 * q, p), 'C\'est la somme des deux courbures principales : il reste à la diviser par $2$.'], [this.frac(q, 2 * p), 'Une seule courbure principale a été comptée, comme pour un cylindre : combien valent-elles l\'une et l\'autre sur une sphère ?'], ['0', 'Les deux courbures principales d\'une sphère sont de même signe : elles ne se compensent pas.'], [this.frac(q * q, 2 * p * p), 'La courbure moyenne est une moyenne de courbures, chacune inverse d\'un rayon : le carré de $R$ n\'intervient pas.'], [this.frac(4 * q, p), 'Contrôle : une moyenne est comprise entre les deux nombres dont elle est la moyenne. Que valent les deux courbures principales ?']];
sol = `Les deux courbures principales valent $\\frac{1}{R}$ en valeur absolue (même signe), donc $|H| = \\frac{1}{R} = ${ans}$.`;
} else {
pre = '|H|';
st = `Quelle est la valeur absolue de la courbure moyenne $H = \\frac{k_1 + k_2}{2}$ d'un cylindre de révolution de rayon $R = ${R}$ ?`;
ans = this.frac(q, 2 * p); wrong = [[this.frac(q, p), 'C\'est la courbure le long d\'un cercle : il reste à faire la moyenne avec celle le long d\'une génératrice, qui est une droite.'], [this.frac(q * q, p * p), 'C\'est la courbure de Gauss d\'une sphère de rayon $R$ : ici, la surface est un cylindre et il faut une moyenne.'], ['0', 'C\'est la courbure de Gauss du cylindre, produit des courbures principales : la courbure moyenne est leur moyenne.'], [this.frac(2 * q, p), 'Les deux courbures principales ne valent pas toutes deux $\\frac{1}{R}$ : les génératrices sont des droites. Et une moyenne se divise par $2$.'], [this.frac(q * q, 2 * p * p), 'La courbure moyenne est une moyenne de courbures, chacune inverse d\'un rayon : le carré de $R$ n\'intervient pas.'], [this.frac(4 * q, p), 'Contrôle : une moyenne est comprise entre les deux nombres dont elle est la moyenne. Que valent les deux courbures principales ?']];
sol = `Les courbures principales sont $\\frac{1}{R}$ (le long d'un cercle) et $0$ (le long d'une génératrice), donc $|H| = \\frac{1}{2R} = ${ans}$ et $K = 0$.`;
}
return this.makeMcq(C, 1, 'Courbures de surfaces usuelles',
'Relier courbures principales, courbure de Gauss et courbure moyenne',
st,
`$${pre} = ${ans}$`,
wrong.map(([w, m]) => [`$${pre} = ${w}$`, m]),
'$K = k_1 k_2$ et $H = \\frac{k_1 + k_2}{2}$.',
'Pour une sphère de rayon $R$, toutes les sections normales sont des grands cercles.',
sol);
}
if (tier === 2) {
const a = this.randNonZero(-3, 3);
const b = this.randNonZero(-3, 3);
const x0 = this.randNonZero(-2, 2);
const y0 = this.randNonZero(-2, 2);
const fx = 2 * a * x0;
const fy = 2 * b * y0;
const E = 1 + fx * fx;
const F = fx * fy;
const G = 1 + fy * fy;
const which = this.randInt(0, 2);
const name = ['E', 'F', 'G'][which];
const ans = [E, F, G][which];
return this.makeMcq(C, 2, 'Première forme fondamentale d\'un graphe',
'Calculer $E$, $F$, $G$ pour une surface $z = f(x, y)$',
`On paramètre la surface $z = ${this.poly([[a, 'x^2'], [b, 'y^2']])}$ par $X(x, y) = (x, y, f(x, y))$. Que vaut le coefficient $${name}$ de la première forme fondamentale au point de paramètres $(${x0}, ${y0})$ ?`,
`$${name} = ${ans}$`,
[E, F, G, fx * fx, 1 + Math.abs(fx), 1 + Math.abs(fy), -ans].map((v) => `$${name} = ${v}$`),
'$X_x = (1, 0, f_x)$ et $X_y = (0, 1, f_y)$.',
'$E = \\|X_x\\|^2 = 1 + f_x^2$, $F = X_x \\cdot X_y = f_x f_y$, $G = 1 + f_y^2$.',
`$f_x = ${this.coefStr(2 * a, 'x')}$ et $f_y = ${this.coefStr(2 * b, 'y')}$, soit au point $(${x0}, ${y0})$ : $f_x = ${fx}$, $f_y = ${fy}$. Donc $E = ${E}$, $F = ${F}$, $G = ${G}$.`);
}
if (tier === 3) {
const a = this.randNonZero(-4, 4);
const b = this.randNonZero(-4, 4);
const c = this.randInt(-5, 5);
const K = 4 * a * b - c * c;
const type = K > 0 ? 'elliptique' : K < 0 ? 'hyperbolique' : 'parabolique';
return this.makeMcq(C, 3, 'Courbure de Gauss d\'un graphe en un point critique',
'Calculer $K = \\frac{f_{xx}f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}$',
`Quelle est la courbure de Gauss à l'origine de la surface d'équation $z = ${this.poly([[a, 'x^2'], [c, 'xy'], [b, 'y^2']])}$ ?`,
`$K = ${K}$`,
[a * b - c * c, 4 * a * b + c * c, 2 * a + 2 * b, 4 * a * b - 2 * c, -K].map((v) => `$K = ${v}$`),
'À l\'origine, $f_x = f_y = 0$.',
`$f_{xx} = ${2 * a}$, $f_{xy} = ${c}$, $f_{yy} = ${2 * b}$.`,
`En un point où $f_x = f_y = 0$, $K = f_{xx}f_{yy} - f_{xy}^2 = ${2 * a} \\times ${this.paren(2 * b)} - ${this.paren(c)}^2 = ${K}$. Le point est ${type}.`);
}
if (Math.random() < 0.5) {
const g = this.randInt(0, 7);
const ans = this._L3fs(4 * (1 - g), 1, '\\pi');
return this.makeMcq(C, 4, 'Théorème de Gauss-Bonnet global',
'Relier courbure totale et caractéristique d\'Euler',
`Soit $S$ une surface compacte orientable sans bord de genre $g = ${g}$${g === 0 ? ' (difféomorphe à une sphère)' : g === 1 ? ' (difféomorphe à un tore)' : ''}. Que vaut la courbure totale $\\iint_S K \\, dA$ ?`,
`$\\iint_S K \\, dA = ${ans}$`,
[[2 * (1 - g), 'Il manque un facteur $2$ : reprendre $2\\pi\\chi(S)$ en calculant d\'abord $\\chi(S)$.'], [4 * g, g ? 'Le genre est utilisé, mais la caractéristique d\'Euler n\'est pas $2g$ : la calculer d\'abord pour une sphère ($g = 0$).' : 'Une sphère ronde a une courbure strictement positive partout : son intégrale peut-elle être nulle ?'], [-4 * g, 'La caractéristique d\'Euler ne vaut pas $-2g$ : avec cette formule, la courbure totale d\'une sphère serait nulle.'], [2 * (2 - g), 'Chaque anse ajoutée fait baisser la caractéristique d\'Euler de $2$, et non de $1$.'], [4 * (g - 1), 'La valeur est bonne au signe près : pour une sphère, la courbure totale est positive.'], [8 * (1 - g) || 2, g === 1 ? 'Pour un tore, que donne la formule $\\chi(S) = 2 - 2g$ ?' : 'Un facteur $2$ de trop : dans $2\\pi\\chi(S)$, la caractéristique d\'Euler contient déjà le facteur $2$ de $2 - 2g$.']].map(([w, m]) => [`$\\iint_S K \\, dA = ${this._L3fs(w, 1, '\\pi')}$`, m]),
'Gauss-Bonnet : $\\iint_S K\\,dA = 2\\pi\\chi(S)$.',
'Pour une surface orientable de genre $g$, $\\chi(S) = 2 - 2g$.',
`$\\chi(S) = 2 - 2 \\times ${g} = ${2 - 2 * g}$, donc $\\iint_S K\\,dA = 2\\pi \\times ${this.paren(2 - 2 * g)} = ${ans}$, indépendamment de la métrique.`);
}
let k;
do { k = [this.randInt(2, 10), this.randInt(2, 10), this.randInt(2, 10)]; } while (k[0] + k[1] + k[2] <= 12 || k[0] + k[1] - k[2] >= 12 || k[0] + k[2] - k[1] >= 12 || k[1] + k[2] - k[0] >= 12);
const R = this.randInt(1, 5);
const ex = k[0] + k[1] + k[2] - 12;
const ans = this._L3fs(R * R * ex, 12, '\\pi');
const ang = k.map((x) => this._L3fs(x, 12, '\\pi'));
return this.makeMcq(C, 4, 'Aire d\'un triangle géodésique sphérique',
'Appliquer Gauss-Bonnet local sur une sphère',
`Sur une sphère de rayon $R = ${R}$, un triangle géodésique a pour angles $${ang[0]}$, $${ang[1]}$ et $${ang[2]}$. Quelle est son aire ?`,
`$${ans}$`,
[[ex, 12, `C'est l'excès angulaire, somme des angles moins $\\pi$ : ce serait l'aire sur une sphère de rayon $1$.`], [R * R * (k[0] + k[1] + k[2]), 12, 'La somme des angles a été utilisée telle quelle : sur une sphère, c\'est son excès par rapport à un triangle plan qui compte.'], [R * ex, 12, 'L\'excès angulaire est juste, mais une aire est proportionnelle au carré du rayon.'], [R * R * ex, 6, 'Un facteur $2$ de trop. Contrôle : un triangle à trois angles droits occupe un huitième de la sphère : quelle est alors son aire ?'], [R * R * ex, 24, 'Un facteur $\\frac{1}{2}$ de trop. Contrôle : un triangle à trois angles droits occupe un huitième de la sphère : quelle est alors son aire ?'], [4 * R * R * ex, 12, 'Le facteur $4$ vient de l\'aire de la sphère entière : il n\'a pas sa place ici. Contrôle : un triangle à trois angles droits occupe un huitième de la sphère.']].map(([u, v, m]) => [`$${this._L3fs(u, v, '\\pi')}$`, m]),
'Gauss-Bonnet : $\\iint_T K\\,dA = \\alpha + \\beta + \\gamma - \\pi$ pour un triangle géodésique.',
`Sur la sphère, $K = \\frac{1}{R^2} = ${this.frac(1, R * R)}$ est constante.`,
`L'excès angulaire vaut $${ang.join(' + ')} - \\pi = ${this._L3fs(ex, 12, '\\pi')}$. Comme $K = \\frac{1}{R^2}$, l'aire vaut $R^2 \\times ${this._L3fs(ex, 12, '\\pi')} = ${ans}$.`);
},
_L3GDF_fams(tier) {
return { 1: [this._L3GDF_planeI, this._L3GDF_dim], 2: [this._L3GDF_area, this._L3GDF_tangent], 3: [this._L3GDF_second, this._L3GDF_lagrange], 4: [this._L3GDF_green, this._L3GDF_dform] }[tier];
},
_L3GDF_dim() {
const n = this.randInt(3, 7), m = this.randInt(2, 5), p = this.randInt(2, 6), q = this.randInt(1, 4), r = this.randInt(1, 6);
const Rn = `\\mathbb{R}^{${n}}`;
const items = [
{ set: `\\{x \\in ${Rn} : x_1^2 + \\dots + x_{${n}}^2 = ${r * r}\\}`, d: n - 1, N: n, extra: [n - 2],
h: 'Écris $M = f^{-1}(\\{c\\})$ avec $f(x) = \\|x\\|^2$, puis calcule $df_x$.',
sol: `Avec $f(x) = \\|x\\|^2$, on a $df_x(h) = 2\\langle x, h \\rangle$, forme linéaire non nulle sur $M$ car $x \\neq 0$. Donc $${r * r}$ est une valeur régulière de $f$, et $M$ est de dimension $${n} - 1 = ${n - 1}$.` },
{ set: `\\{x \\in ${Rn} : x_1^2 + x_2^2 = ${r * r}\\}`, d: n - 1, N: n, extra: [2, n - 2],
h: 'Une seule équation réelle : vérifie que son gradient ne s\'annule pas sur $M$.',
sol: `Avec $f(x) = x_1^2 + x_2^2$, on a $\\nabla f(x) = (2x_1, 2x_2, 0, \\dots, 0)$, non nul sur $M$ car $x_1^2 + x_2^2 = ${r * r} \\neq 0$. Donc $M$ est de dimension $${n} - 1 = ${n - 1}$ (c'est un cylindre).` },
{ set: `\\{x \\in ${Rn} : x_1^2 + \\dots + x_{${n}}^2 = 1 \\text{ et } x_1 + \\dots + x_{${n}} = 0\\}`, d: n - 2, N: n, extra: [n - 1],
h: 'Deux équations réelles : vérifie que les deux gradients sont linéairement indépendants en tout point de $M$.',
sol: `Les gradients en $x \\in M$ sont $2x$ et $(1, \\dots, 1)$. La seconde équation dit que $x$ est orthogonal à $(1, \\dots, 1)$ : ces deux vecteurs non nuls et orthogonaux forment une famille libre. L'application de $${Rn}$ dans $\\mathbb{R}^2$ est donc une submersion aux points de $M$, qui est de dimension $${n} - 2 = ${n - 2}$.` },
{ set: `SL_{${m}}(\\mathbb{R}) = \\{A \\in \\mathcal{M}_{${m}}(\\mathbb{R}) : \\det A = 1\\}`, d: m * m - 1, N: m * m, extra: [m, m * (m - 1) / 2],
h: 'Calcule la dérivée de $t \\mapsto \\det((1 + t)A)$ en $t = 0$.',
sol: `$\\det((1 + t)A) = (1 + t)^{${m}}$ pour $A \\in SL_{${m}}(\\mathbb{R})$, donc $d(\\det)_A(A) = ${m} \\neq 0$. Ainsi $1$ est une valeur régulière de $\\det$ sur un espace de dimension $${m * m}$, et $M$ est de dimension $${m * m} - 1 = ${m * m - 1}$.` },
{ set: `O_{${m}}(\\mathbb{R}) = \\{A \\in \\mathcal{M}_{${m}}(\\mathbb{R}) : {}^t\\!A\\,A = I_{${m}}\\}`, d: m * (m - 1) / 2, N: m * m, extra: [m * (m + 1) / 2, m * m - 1],
h: 'Prends $f(A) = {}^t\\!A\\,A - I$ à valeurs dans les matrices symétriques, et résous $df_A(H) = S$ en cherchant $H = \\frac{1}{2}AS$.',
sol: `$f : A \\mapsto {}^t\\!A\\,A - I$ va de $\\mathcal{M}_{${m}}(\\mathbb{R})$ dans l'espace $\\mathcal{S}_{${m}}(\\mathbb{R})$, de dimension $${m * (m + 1) / 2}$. On a $df_A(H) = {}^t\\!A\\,H + {}^t\\!H\\,A$, et pour $S$ symétrique, $H = \\frac{1}{2}AS$ donne $df_A(H) = S$ lorsque $A$ est orthogonale. Donc $f$ est une submersion aux points de $M$, et $\\dim M = ${m * m} - ${m * (m + 1) / 2} = ${m * (m - 1) / 2}$.` },
{ set: `\\{(x, f(x)) : x \\in \\mathbb{R}^{${p}}\\}`, intro: `$f : \\mathbb{R}^{${p}} \\to \\mathbb{R}^{${q}}$ de classe $C^\\infty$`, d: p, N: p + q, extra: [q],
h: 'Un graphe est l\'ensemble des zéros de $(x, y) \\mapsto y - f(x)$ : détermine l\'espace d\'arrivée de cette application.',
sol: `$(x, y) \\mapsto y - f(x)$ est une submersion de $\\mathbb{R}^{${p + q}}$ dans $\\mathbb{R}^{${q}}$, car sa différentielle par rapport à $y$ est l'identité. Le graphe est donc de dimension $${p + q} - ${q} = ${p}$.` }
];
const it = this.randChoice(items);
const debut = it.intro ? `Soit ${it.intro}. Quelle est la dimension de la sous-variété` : 'Quelle est la dimension de la sous-variété';
return this._L23_mcq('L3-GDF', 1, 'Dimension d\'une sous-variété',
'Calculer une dimension à l\'aide d\'une submersion',
`${debut} $M = ${it.set}$ ?`,
`$${it.d}$`,
[...it.extra, it.d + 1, it.d + 2, it.d - 1, it.N].filter((x) => x >= 1 && x !== it.d).map((x) => [`$${x}$`, x === it.N ? 'C\'est la dimension de l\'espace ambiant : les équations qui définissent $M$ font baisser la dimension.' : it.intro ? 'Un graphe est paramétré par la variable $x$ : dans quel espace varie-t-elle ?' : it.d === n - 2 && it.N === n ? 'Combien d\'équations réelles indépendantes définissent $M$ ? Chacune retire une dimension à l\'espace ambiant.' : it.d === it.N - 1 ? (it.N === n && !it.set.startsWith('SL') ? 'Une seule équation réelle définit $M$ : combien de dimensions retire-t-elle à l\'espace ambiant ?' : 'Une seule équation réelle définit $M$ dans l\'espace de toutes les matrices carrées. Quelle est la dimension de cet espace ?') : 'L\'égalité ${}^t\\!A\\,A = I$ est une égalité entre matrices symétriques : combien d\'équations indépendantes donne-t-elle ?']),
'Si $M = f^{-1}(\\{c\\})$ où $f : \\mathbb{R}^N \\to \\mathbb{R}^k$ est une submersion aux points de $M$, alors $\\dim M = N - k$.',
it.h,
it.sol,
String(it.d), 'Saisir un nombre entier.'
);
},
_L3GDF_tangent() {
const norm = (v) => {
const g = v.filter((t) => t !== 0).map(Math.abs).reduce((s, t) => this.gcd(s, t));
const lead = v.slice(0, 3).find((t) => t !== 0);
const s = lead < 0 ? -1 : 1;
return v.map((t) => (s * t) / g);
};
const eq = (v) => {
const w = norm(v);
return `$${this.poly([[w[0], 'x'], [w[1], 'y'], [w[2], 'z']])} = ${w[3]}$`;
};
const brut = (v) => `$${this.poly([[v[0], 'x'], [v[1], 'y'], [v[2], 'z']])} = ${v[3]}$`;
let surf, pt, G, plan, distr, h2, calc;
if (Math.random() < 0.7) {
let a, b, c, d;
do {
[a, b, c] = [this.randNonZero(-4, 4), this.randNonZero(-4, 4), this.randNonZero(-4, 4)];
pt = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
d = a * pt[0] * pt[0] + b * pt[1] * pt[1] + c * pt[2] * pt[2];
} while (d === 0 || pt.filter((t) => t !== 0).length < 2);
surf = `${this.poly([[a, 'x^2'], [b, 'y^2'], [c, 'z^2']])} = ${d}`;
G = [a * pt[0], b * pt[1], c * pt[2]];
plan = [...G, d];
distr = [[[...G, 2 * d], 'Le gradient a été divisé par $2$, mais pas l\'autre membre : le point $p$ ne vérifie pas cette équation.'], [[...G, 0], 'Ce plan passe par l\'origine, mais pas par $p$ : il est seulement parallèle au plan tangent.'], [[...G, -d], 'Erreur de signe sur le second membre : le point $p$ ne vérifie pas cette équation.'], [[pt[0], pt[1], pt[2], d], 'Les coefficients pris sont les coordonnées de $p$ : ce sont les dérivées partielles au point $p$ qu\'il faut utiliser.'], [[2 * G[0], 2 * G[1], 2 * G[2], d], 'Le second membre est à revoir : le point $p$ ne vérifie pas cette équation.'], [[G[1], G[0], G[2], d], 'Deux coordonnées du vecteur normal sont échangées : la première est la dérivée partielle par rapport à $x$.']];
h2 = `Ici $\\nabla g(${pt[0]} ; ${pt[1]} ; ${pt[2]}) = ${this._L23_tup(G.map((t) => 2 * t))}$ : écris que le vecteur $(x ; y ; z) - p$ lui est orthogonal.`;
calc = `Avec $g(x, y, z) = ${this.poly([[a, 'x^2'], [b, 'y^2'], [c, 'z^2']])}$, on a $\\nabla g = (${this.coefStr(2 * a, 'x')} ; ${this.coefStr(2 * b, 'y')} ; ${this.coefStr(2 * c, 'z')})$, non nul sur la surface (car $${d} \\neq 0$ impose $(x, y, z) \\neq 0$). L'équation $\\nabla g(p) \\cdot (X - p) = 0$, divisée par $2$, s'écrit ${brut(plan)}, car $p$ est sur la surface.`;
} else {
pt = [this.randNonZero(-3, 3), this.randNonZero(-3, 3), this.randNonZero(-3, 3)];
const k = pt[0] * pt[1] * pt[2];
surf = `xyz = ${k}`;
G = [pt[1] * pt[2], pt[0] * pt[2], pt[0] * pt[1]];
plan = [...G, 3 * k];
distr = [[[...G, k], 'Le second membre est celui de l\'équation de la surface : le point $p$ ne vérifie pas cette équation de plan.'], [[...G, 0], 'Ce plan passe par l\'origine, mais pas par $p$ : il est seulement parallèle au plan tangent.'], [[...G, -3 * k], 'Erreur de signe sur le second membre : le point $p$ ne vérifie pas cette équation.'], [[pt[0], pt[1], pt[2], 3 * k], 'Les coefficients pris sont les coordonnées de $p$ : ce sont les dérivées partielles au point $p$ qu\'il faut utiliser.'], [[G[2], G[1], G[0], 3 * k], 'Deux coordonnées du vecteur normal sont échangées : la première est la dérivée partielle par rapport à $x$.']];
h2 = `Ici $\\nabla g(${pt[0]} ; ${pt[1]} ; ${pt[2]}) = ${this._L23_tup(G)}$ : le second membre de l'équation s'obtient en remplaçant $(x, y, z)$ par les coordonnées du point.`;
calc = `Avec $g(x, y, z) = xyz$, on a $\\nabla g = (yz ; xz ; xy)$, non nul sur la surface (les trois coordonnées y sont non nulles). L'équation $\\nabla g(p) \\cdot (X - p) = 0$ s'écrit ${brut(plan)}, car chacun des trois produits vaut $${k}$ au point $p$.`;
}
const juste = eq(plan);
const options = distr.map(([v, m]) => [eq(v), m]).filter(([x]) => x !== juste);
if (new Set(options.map(([x]) => x)).size < 3) return this._L3GDF_tangent();
const final = brut(plan) === juste ? '' : ` Après simplification : ${juste}.`;
return this.makeMcq('L3-GDF', 2, 'Plan tangent à une surface de niveau',
'Déterminer l\'espace tangent à l\'aide du gradient',
`Déterminer une équation du plan tangent à la surface d'équation $${surf}$ au point $p = (${pt[0]} ; ${pt[1]} ; ${pt[2]})$.`,
juste,
options,
'Pour une surface $\\{g = c\\}$ de gradient non nul en $p$, le plan tangent en $p$ est orthogonal à $\\nabla g(p)$ et passe par $p$.',
h2,
`${calc}${final}`
);
},
_L3GDF_lagrange() {
const v = this.randChoice(['cercle', 'cercle', 'droite', 'somme']);
const h1 = 'Justifie d\'abord que l\'extremum existe (compacité ou coercivité). En un extremum sur $\\{g = c\\}$ où $\\nabla g \\neq 0$, on a $\\nabla f = \\lambda \\nabla g$.';
const nb = (x) => `$${x}$`;
if (v === 'cercle') {
const [p, q, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
const a = this.randChoice([1, -1]) * p, b = this.randChoice([1, -1]) * q, r = this.randInt(1, 5);
const max = Math.random() < 0.5;
const s = max ? 1 : -1, ans = s * r * c;
return this._L23_mcq('L3-GDF', 3, 'Extrema liés',
'Appliquer le théorème des extrema liés',
`Déterminer le ${max ? 'maximum' : 'minimum'} de $f(x, y) = ${this.poly([[a, 'x'], [b, 'y']])}$ sur le cercle d'équation $x^2 + y^2 = ${r * r}$.`,
nb(ans),
[-ans, s * r * (p + q), s * c, s * r * r * c, 0].filter((x) => x !== ans).map(nb),
h1,
`La condition s'écrit $(${a} ; ${b}) = 2\\lambda (x ; y)$ : le point cherché est colinéaire à $(${a} ; ${b})$ et de norme $${r}$.`,
`Le cercle est compact et $f$ est continue : les extrema sont atteints. Sur le cercle, $\\nabla g = 2(x ; y) \\neq 0$. La condition de Lagrange donne $(x ; y) = \\pm ${this.frac(r, c)}(${a} ; ${b})$, car $\\|(${a} ; ${b})\\| = ${c}$. En ces deux points, $f = \\pm ${this.frac(r, c)} \\times ${c * c} = \\pm ${r * c}$. Le ${max ? 'maximum' : 'minimum'} vaut donc $${ans}$.`,
String(ans), 'Saisir un nombre entier.'
);
}
if (v === 'droite') {
const a = this.randNonZero(-4, 4), b = this.randNonZero(-4, 4), d = this.randNonZero(-8, 8), S = a * a + b * b;
const D = d * d, g = this.gcd(D, S), exact = S / g === 1 ? String(D / g) : `${D / g}/${S / g}`;
const ans = this.frac(D, S);
return this._L23_mcq('L3-GDF', 3, 'Extrema liés',
'Appliquer le théorème des extrema liés',
`Déterminer le minimum de $f(x, y) = x^2 + y^2$ sur la droite d'équation $${this.poly([[a, 'x'], [b, 'y']])} = ${d}$.`,
nb(ans),
[this.frac(D, 2 * S), this.frac(2 * D, S), this.frac(D, (Math.abs(a) + Math.abs(b)) ** 2), this.frac(Math.abs(d), S), this.frac(D, S + 2), this.frac(S, D)].filter((x) => x !== ans && (/frac/.test(x) || !/frac/.test(ans))).map(nb),
h1,
`La condition s'écrit $2(x ; y) = \\lambda(${a} ; ${b})$ : pose $(x ; y) = \\mu(${a} ; ${b})$ et reporte dans l'équation de la droite.`,
`La droite est fermée, non vide, et $f$ tend vers $+\\infty$ à l'infini : le minimum est atteint. Le gradient de la contrainte vaut $(${a} ; ${b}) \\neq 0$. La condition de Lagrange donne $(x ; y) = \\mu(${a} ; ${b})$, et la contrainte impose $${S}\\mu = ${d}$. Donc le minimum vaut $\\mu^2 \\times ${S} = ${g === 1 ? ans : `\\frac{${D}}{${S}} = ${ans}`}$ (c'est le carré de la distance de l'origine à la droite).`,
exact, 'Saisir un entier ou une fraction a/b.'
);
}
const k = this.randInt(1, 6), ans = k * k * k;
return this._L23_mcq('L3-GDF', 3, 'Extrema liés',
'Appliquer le théorème des extrema liés',
`Déterminer le maximum de $f(x, y, z) = xyz$ sur l'ensemble $\\{(x, y, z) \\in \\mathbb{R}^3 : x, y, z \\ge 0 \\text{ et } x + y + z = ${3 * k}\\}$.`,
nb(ans),
[3 * ans, 27 * ans, k * k, 3 * k, 9 * k * k, ans + 1].filter((x) => x !== ans).map(nb),
h1,
'Sur le bord de l\'ensemble, le produit est nul : traite le cas $x, y, z > 0$, où la condition de Lagrange s\'écrit $yz = xz = xy$.',
`L'ensemble est fermé et borné, donc compact, et $f$ est continue : le maximum est atteint. Si l'une des variables est nulle, $f = 0 < ${ans} = f(${k}, ${k}, ${k})$ : le maximum est donc atteint en un point où $x, y, z > 0$. La condition de Lagrange donne $yz = xz = xy$, d'où $x = y = z$ (en simplifiant par les variables, non nulles), soit $x = y = z = ${k}$. Le maximum vaut $${k}^3 = ${ans}$.`,
String(ans), 'Saisir un nombre entier.'
);
},
_L3GDF_green() {
const a = this.randNonZero(-5, 5);
let b;
do { b = this.randNonZero(-5, 5); } while (b === a);
const p = this.randInt(-4, 4), q = this.randInt(-4, 4);
const P = this.poly([[a, 'y'], [p, 'x']]), Q = this.poly([[b, 'x'], [q, 'y']]);
const direct = Math.random() < 0.5;
const s = direct ? 1 : -1, w = b - a;
const sens = direct ? 'direct (trigonométrique)' : 'indirect (horaire)';
const om = `$\\omega = (${P})\\,dx + (${Q})\\,dy$`;
const h1 = 'Formule de Green-Riemann, pour le bord parcouru dans le sens direct : $\\oint_{\\partial D} P\\,dx + Q\\,dy = \\iint_D (\\partial_x Q - \\partial_y P)\\,dx\\,dy$.';
const h2 = `Ici $\\partial_x Q - \\partial_y P = ${w}$ est constant : il reste à faire intervenir l'aire du domaine et le sens de parcours.`;
const fin = direct ? 'Le sens est direct, la formule s\'applique telle quelle.' : 'Le sens est indirect, ce qui change le signe.';
if (Math.random() < 0.5) {
let m, n;
do { m = this.randInt(1, 6); n = this.randInt(1, 6); } while (m * n === 1);
const ans = s * w * m * n;
return this._L23_mcq('L3-GDF', 4, 'Formule de Green-Riemann',
'Calculer une circulation par la formule de Green-Riemann',
`Soient ${om} et $\\gamma$ le bord du rectangle $[0 ; ${m}] \\times [0 ; ${n}]$, parcouru dans le sens ${sens}. Calculer $\\oint_\\gamma \\omega$.`,
`$${ans}$`,
[[-ans, 'Erreur de signe : à vérifier dans la différence $\\partial_x Q - \\partial_y P$, puis dans le sens de parcours.'], [s * (a + b) * m * n, 'Les deux dérivées partielles sont ajoutées, alors que la formule contient leur différence.'], [s * w * (m + n), 'Les deux dimensions du rectangle ont été ajoutées, alors que l\'aire est leur produit.'], [2 * ans, 'Un facteur $2$ est de trop : la circulation est égale à l\'intégrale double, sans autre coefficient.'], [s * w, 'C\'est la valeur de l\'intégrande, au signe du parcours près : il reste à la multiplier par l\'aire du domaine.'], [ans + m * n, 'La différence $\\partial_x Q - \\partial_y P$ est fausse d\'une unité : relire les coefficients de $x$ et de $y$ dans $\\omega$.']].filter(([x]) => x !== ans).map(([x, t]) => [`$${x}$`, t]),
h1, h2,
`$\\partial_x Q - \\partial_y P = ${b} - ${this.paren(a)} = ${w}$ et le rectangle a pour aire $${m * n}$. ${fin} Donc $\\oint_\\gamma \\omega = ${s === 1 ? '' : '-'}${this.paren(w)} \\times ${m * n} = ${ans}$.`,
String(ans), 'Saisir un nombre entier.'
);
}
const R = this.randInt(1, 5), R2 = R * R, c = s * w * R2;
const pi = (x) => (x === 0 ? '0' : x === 1 ? '\\pi' : x === -1 ? '-\\pi' : `${x}\\pi`);
return this.makeMcq('L3-GDF', 4, 'Formule de Green-Riemann',
'Calculer une circulation par la formule de Green-Riemann',
`Soient ${om} et $\\gamma$ le cercle de centre $O$ et de rayon $${R}$, parcouru dans le sens ${sens}. Calculer $\\oint_\\gamma \\omega$.`,
`$${pi(c)}$`,
[[-c, 'Erreur de signe : à vérifier dans la différence $\\partial_x Q - \\partial_y P$, puis dans le sens de parcours.'], [s * (a + b) * R2, 'Les deux dérivées partielles sont ajoutées, alors que la formule contient leur différence.'], [s * w * R, 'Le rayon n\'a pas été élevé au carré dans l\'aire du disque.'], [2 * c, 'Un facteur $2$ est de trop : la circulation est égale à l\'intégrale double, sans autre coefficient.'], [s * w * 2 * R, 'Le périmètre du cercle a été pris à la place de l\'aire du disque.'], [R === 1 && (b === -a || b === 3 * a) ? s * b : c, 'Seule la dérivée partielle $\\partial_x Q$ est prise en compte : la formule contient aussi $\\partial_y P$.']].filter(([x]) => x !== c && x !== 0).map(([x, t]) => [`$${pi(x)}$`, t]),
h1, h2,
`$\\partial_x Q - \\partial_y P = ${b} - ${this.paren(a)} = ${w}$ et le disque a pour aire $${pi(R2)}$. ${fin} Donc $\\oint_\\gamma \\omega = ${s === 1 ? '' : '-'}${this.paren(w)} \\times ${pi(R2)} = ${pi(c)}$.`
);
},
_L3GDF_dform() {
const a = this.randNonZero(-5, 5), b = this.randNonZero(-5, 5);
const p = this.randInt(0, 3), q = this.randInt(1, 3), r = this.randInt(1, 3), s = this.randInt(0, 3);
const x0 = this.randNonZero(-2, 2), y0 = this.randNonZero(-2, 2);
const pow = (v, e) => (e === 0 ? '' : e === 1 ? v : `${v}^${e}`);
const mono = (c, e1, e2) => this.poly([[c, pow('x', e1) + pow('y', e2)]]);
const dxQ = b * r * x0 ** (r - 1) * y0 ** s, dyP = a * q * x0 ** p * y0 ** (q - 1);
const ans = dxQ - dyP;
const faux = s > 0 || p > 0 ? b * s * (s > 0 ? x0 ** r * y0 ** (s - 1) : 0) - a * p * (p > 0 ? x0 ** (p - 1) * y0 ** q : 0) : ans + 2;
const dist = [dxQ + dyP, -ans, dxQ, -dyP, faux].filter((x) => x !== ans);
if (new Set(dist).size < 3) return this._L3GDF_dform();
if ([b * r, a * q].some((c) => Math.abs(c) === Math.abs(ans))) return this._L3GDF_dform();
return this._L23_mcq('L3-GDF', 4, 'Différentielle extérieure d\'une 1-forme',
'Calculer $d\\omega = (\\partial_x Q - \\partial_y P)\\,dx \\wedge dy$',
`Sur $\\mathbb{R}^2$, soit la $1$-forme $\\omega = (${mono(a, p, q)})\\,dx + (${mono(b, r, s)})\\,dy$. On écrit $d\\omega = h(x, y)\\,dx \\wedge dy$. Que vaut $h(${x0}, ${y0})$ ?`,
`$${ans}$`,
dist.map((x) => `$${x}$`),
'Pour $\\omega = P\\,dx + Q\\,dy$, on a $d\\omega = (\\partial_x Q - \\partial_y P)\\,dx \\wedge dy$, car $dx \\wedge dx = dy \\wedge dy = 0$ et $dy \\wedge dx = -dx \\wedge dy$.',
`Ici $\\partial_x Q = ${mono(b * r, r - 1, s)}$ et $\\partial_y P = ${mono(a * q, p, q - 1)}$ : il reste à évaluer au point demandé.`,
`$\\partial_x Q = ${mono(b * r, r - 1, s)}$ et $\\partial_y P = ${mono(a * q, p, q - 1)}$. Au point $(${x0} ; ${y0})$, ces dérivées valent $${dxQ}$ et $${dyP}$, donc $h(${x0}, ${y0}) = ${dxQ} - ${this.paren(dyP)} = ${ans}$.`,
String(ans), 'Saisir un nombre entier.'
);
},
_L3GDF_planeI() {
const u = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)], v = [this.randInt(-2, 2), this.randInt(-2, 2), this.randInt(-2, 2)];
if (u.every((x) => x === 0) || v.every((x) => x === 0)) return this._L3GDF_planeI();
const d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const E = d(u, u), F = d(u, v), G = d(v, v);
if (E * G - F * F === 0) return this._L3GDF_planeI();
const comp = [0, 1, 2].map((i) => this.poly([[u[i], 'u'], [v[i], 'v']]));
const T = (a) => `$(E ; F ; G) = ${this._L23_tup(a)}$`;
return this._L23_mcq('L3-GDF', 1, 'Première forme fondamentale d\'un plan paramétré',
'Calculer $E = \\|X_u\\|^2$, $F = \\langle X_u, X_v \\rangle$, $G = \\|X_v\\|^2$',
`Soit la nappe $X(u, v) = (${comp.join(', ')})$. Calculer les coefficients $(E ; F ; G)$ de sa première forme fondamentale.`,
T([E, F, G]), [T([G, F, E]), T([E, 2 * F, G]), T([E, -F, G]), T([E + 1, F, G])].filter((x) => x !== T([E, F, G])),
'$X_u$ et $X_v$ sont les dérivées partielles de $X$ ; ici elles sont constantes.',
'$I = E \\, du^2 + 2F \\, du \\, dv + G \\, dv^2$.',
`$X_u = ${this._L2_tuple(u)}$, $X_v = ${this._L2_tuple(v)}$ : $E = ${E}$, $F = ${F}$, $G = ${G}$.`,
`(${E};${F};${G})`, 'Saisir (E;F;G).'
);
},
_L3GDF_area() {
const [a0, b0, r] = this.randChoice([[2, 2, 3], [4, 8, 9], [8, 4, 9], [2, 4, 0], [4, 2, 0]]).map((x) => x);
if (r === 0) return this._L3GDF_area();
const a = a0 * this.randChoice([1, -1]), b = b0 * this.randChoice([1, -1]);
const m = this.randInt(1, 4), n = this.randInt(1, 4);
const ans = m * n * r;
return this.makeMcq('L3-GDF', 2, 'Aire d\'un morceau de surface',
'Calculer $\\iint \\sqrt{EG - F^2} \\, du \\, dv$',
`Calculer l'aire de la portion du plan $z = ${this.poly([[a, 'x'], [b, 'y']])}$ située au-dessus du rectangle $[0 ; ${m}] \\times [0 ; ${n}]$.`,
`$\\mathcal{A} = ${ans}$`,
[m * n, m * n * r * r, m * n * (Math.abs(a) + Math.abs(b) + 1), m * n * (r + 1)].filter((x) => x !== ans).map((x) => `$\\mathcal{A} = ${x}$`),
'Pour un graphe $z = f(x, y)$ : $EG - F^2 = 1 + f_x^2 + f_y^2$.',
`Ici $1 + f_x^2 + f_y^2 = 1 + ${a * a} + ${b * b}$ est constant.`,
`$\\sqrt{1 + ${a * a} + ${b * b}} = ${r}$, donc $\\mathcal{A} = ${r} \\times ${m} \\times ${n} = ${ans}$.`
);
},
_L3GDF_second() {
const a = this.randNonZero(-3, 3), b = this.randInt(-4, 4), c = this.randNonZero(-3, 3);
const T = (v) => `$(L ; M ; N) = ${this._L23_tup(v)}$`;
return this._L23_mcq('L3-GDF', 3, 'Deuxième forme fondamentale en un point critique',
'Calculer $L, M, N$ pour un graphe en un point où le plan tangent est horizontal',
`Soit la surface $z = ${this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2']])}$, paramétrée par $X(x, y) = (x, y, z(x, y))$, et $n$ la normale unitaire orientée vers les $z$ croissants. Donner les coefficients $(L ; M ; N)$ de la deuxième forme fondamentale à l'origine.`,
T([2 * a, b, 2 * c]), [T([a, b, c]), T([2 * a, 2 * b, 2 * c]), T([2 * c, b, 2 * a]), T([-2 * a, -b, -2 * c])].filter((x) => x !== T([2 * a, b, 2 * c])),
'À l\'origine, $\\nabla z = 0$ : $n = (0 ; 0 ; 1)$ et $E = G = 1$, $F = 0$.',
'$L = \\langle X_{xx}, n \\rangle = z_{xx}$, $M = z_{xy}$, $N = z_{yy}$.',
`$z_{xx} = ${2 * a}$, $z_{xy} = ${b}$, $z_{yy} = ${2 * c}$, donc $(L ; M ; N) = ${this._L23_tup([2 * a, b, 2 * c])}$ ; la courbure de Gauss en $0$ vaut $LN - M^2 = ${4 * a * c - b * b}$.`,
`(${2 * a};${b};${2 * c})`, 'Saisir (L;M;N).'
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
const suite = (a, b) => [...Array(b - a + 1)].map((_, i) => a + i);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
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
const erreur = (sujet, competence, b) => G._errorQuestion({ sujet, competence, intro: b.intro, lignes: b.l, fausse: b.f, pourquoi: b.p, correction: b.c, indice: b.i, indice2: b.i2 });
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const cercle = (x, y, ray, o = {}) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${R2(ray)}" fill="${o.f || 'none'}" stroke="${o.c || BLUE}" stroke-width="${o.w || 2.4}"/>`;
const fleche = (x1, y1, x2, y2, c, w = 2.6) => {
const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 11 * Math.cos(a + t))},${R2(y2 - 11 * Math.sin(a + t))}`;
return `${L(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), { c, w })}<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
};
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;
const ZxZ = (a, b) => r`${ZZ(a)} \times ${ZZ(b)}`, U = (n) => r`(${ZZ(n)})^{\times}`;
const poly = (c, x = 'X') => lin(c, c.map((_, i) => { const d = c.length - 1 - i; return d > 1 ? `${x}^${d}` : d ? x : ''; }));
const repF = (l) => `(${l.map(([n, d]) => qa(n, d)).join(';')})`;
const mono = (m, n) => (m ? (m > 1 ? `x^${m}` : 'x') : '') + (n ? (n > 1 ? `y^${n}` : 'y') : '');
const scal = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const formeFermee = () => {
const m = rnd(1, 3), n = rnd(1, 4), a = rnd(-6, 6, [0, 1, -1]), b = rnd(1, 5), d = rnd(-5, 5, [0]), R = [a * n, m + 1], M1 = mono(m, n), M2 = mono(m + 1, n - 1);
return exo({
title: 'Paramètre rendant une forme différentielle fermée', skill: 'Calculer une dérivée extérieure',
statement: r`Sur $\mathbb{R}^2$, soit $\omega = (${lin([a, b], [M1, 'x'])})\,dx + (\alpha ${M2} ${pm(d).replace(/ 1$/, ' ')}y)\,dy$.

**Pour quelle valeur de $\alpha$ la forme $\omega$ est-elle fermée ?**`,
answer: qa(...R), placeholder: 'Un nombre',
hint1: r`Traduis $d\omega = 0$ avec les dérivées partielles des deux coefficients.`, hint2: r`$d(P\,dx + Q\,dy) = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx \wedge dy$.`,
solution: r`$\dfrac{\partial Q}{\partial x} = ${m + 1}\alpha ${mono(m, n - 1)}$ et $\dfrac{\partial P}{\partial y} = ${lin([a * n], [mono(m, n - 1)])}$.

$\omega$ est fermée si et seulement si ces deux fonctions sont égales : $${m + 1}\alpha = ${a * n}$, donc $\alpha = ${ff(...R)}$.

Les termes $${lin([b], ['x'])}$ et $${lin([d], ['y'])}$ ne jouent aucun rôle : leurs dérivées croisées sont nulles.

**Remarque.** $\mathbb{R}^2$ est étoilé. D'après le lemme de Poincaré, $\omega$ est alors exacte.`
});
};
const vecteursTangents = () => {
let A, p, g, V; const produit3 = (u) => [[0, u[2], -u[1]], [-u[2], 0, u[0]], [u[1], -u[0], 0]];
do {
A = [rnd(1, 3), rnd(-3, 3, [0]), rnd(-3, 3, [0])]; p = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(-3, 3, [0])]; const h = A.map((x, i) => x * p[i]), dv = pgcd(pgcd(h[0], h[1]), h[2]); g = h.map((x) => x / dv);
const T0 = produit3(g), k = rnd(1, 3); V = suite(1, k).map(() => { const a = rnd(-2, 2), b = rnd(-2, 2), c = rnd(-2, 2); return [0, 1, 2].map((i) => a * T0[0][i] + b * T0[1][i] + c * T0[2][i]); });
V = V.map((v) => { const e = pgcd(pgcd(v[0], v[1]), v[2]) || 1; return v.map((x) => x / e); });
while (V.length < 4) V.push(V.length === 3 ? g.slice() : [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)]);
} while (new Set(V.map(String)).size < 4 || V.some((v) => v.every((x) => !x) || v.some((x) => Math.abs(x) > 9)) || !V.some((v) => scal(v, g) !== 0));
const c = scal(A, p.map((x) => x * x)), grad = A.map((x, i) => 2 * x * p[i]);
return G._multiQuestion({
titre: 'Vecteurs tangents à une surface de niveau', competence: 'Reconnaître un espace tangent',
sujet: r`Soit $S$ la surface de $\mathbb{R}^3$ d'équation $${lin(A, ['x^2', 'y^2', 'z^2'])} = ${c}$ et $p = ${vec(p)} \in S$. Les propositions justes sont les vecteurs **tangents** à $S$ en $p$.`,
propositions: melange(V).map((v) => propo(`$v = ${vec(v)}$`, scal(v, grad) === 0, r`$\langle \nabla f(p), v \rangle = ${grad.map((x, i) => `${i ? (x < 0 ? '- ' : '+ ') + Math.abs(x) : x} \\times ${par(v[i])}`).join(' ')} = ${scal(v, grad)}$.${scal(v, grad) && v.every((x, i) => x === g[i]) ? ' Ce vecteur est normal à la surface.' : ''}`)),
indice: r`$S$ est une surface de niveau de $f(x, y, z) = ${lin(A, ['x^2', 'y^2', 'z^2'])}$. Quel est son espace tangent en $p$ ?`, indice2: r`$T_pS = \text{Ker}\,df(p)$ : ce sont les vecteurs orthogonaux à $\nabla f(p) = ${vec(grad)}$.`
});
};
const longueurHelice = () => {
const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), k = rnd(2, 8), kt = rnd(1, 2);
return exo({
title: 'Longueur d\'une hélice', skill: 'Calculer une longueur avec la première forme fondamentale',
statement: r`Sur le cylindre $X(\theta, z) = (${a}\cos\theta ; ${a}\sin\theta ; z)$, on parcourt l'hélice $\theta = ${kt === 1 ? '' : kt}t$, $z = ${b * kt}t$, pour $t \in [0 ; ${k}\pi]$.

**Sa longueur s'écrit $\ell = m\pi$. Quelle est la valeur de $m$ ?**`,
answer: String(c * k * kt), placeholder: 'Un entier',
hint1: r`Calcule d'abord la première forme fondamentale $E\,d\theta^2 + 2F\,d\theta\,dz + G\,dz^2$ du cylindre.`, hint2: r`$\ell = \displaystyle\int_0^{${k}\pi} \sqrt{E\theta'^2 + 2F\theta'z' + Gz'^2}\,dt$, avec $\theta' = ${kt}$ et $z' = ${b * kt}$.`,
solution: r`$X_\theta = (-${a}\sin\theta ; ${a}\cos\theta ; 0)$ et $X_z = (0 ; 0 ; 1)$, donc $E = ${a * a}$, $F = 0$ et $G = 1$.

$\ell = \displaystyle\int_0^{${k}\pi} \sqrt{${a * a} \times ${kt * kt} + ${b * b * kt * kt}}\,dt = \int_0^{${k}\pi} ${c * kt}\,dt = ${c * k * kt}\pi$.

**Contrôle.** On déroule le cylindre : l'hélice devient un segment. Ses côtés sont $${a} \times ${kt * k}\pi$ et $${b * kt * k}\pi$. Par Pythagore, sa longueur est $${kt * k}\pi\sqrt{${a * a} + ${b * b}} = ${c * k * kt}\pi$.`
});
};
const droiteIntersection = () => {
let A, B, p, g1, g2, c; do { A = [rnd(1, 3), rnd(1, 3), rnd(-2, 3, [0])]; B = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; p = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; g1 = A.map((x, i) => 2 * x * p[i]); g2 = B; c = [g1[1] * g2[2] - g1[2] * g2[1], g1[2] * g2[0] - g1[0] * g2[2], g1[0] * g2[1] - g1[1] * g2[0]]; } while (!c[0] || (!c[1] && !c[2]) || B.filter((x) => x).length < 2 || Math.abs(c[0] / pgcd(pgcd(c[0], c[1]), c[2])) > 6);
return exo({
title: 'Droite tangente à l\'intersection de deux surfaces', skill: 'Calculer l\'espace tangent d\'une courbe donnée par deux équations',
statement: r`Soit $C$ la courbe de $\mathbb{R}^3$ d'équations $${lin(A, ['x^2', 'y^2', 'z^2'])} = ${scal(A, p.map((x) => x * x))}$ et $${lin(B, ['x', 'y', 'z'])} = ${scal(B, p)}$, et $p = ${vec(p)} \in C$.

**La tangente à $C$ en $p$ est dirigée par un vecteur $(1 ; \beta ; \gamma)$. Donner le couple $(\beta ; \gamma)$.**`,
answer: repF([[c[1], c[0]], [c[2], c[0]]]), placeholder: '(β ; γ)',
hint1: r`Un vecteur tangent à $C$ est tangent aux deux surfaces à la fois.`, hint2: r`Il est orthogonal aux deux gradients en $p$ : on peut calculer leur produit vectoriel, puis le diviser par sa première coordonnée.`,
solution: r`Les gradients en $p$ sont $g_1 = ${vec(g1)}$ et $g_2 = ${vec(g2)}$. Ils ne sont pas colinéaires : $C$ est une sous-variété de dimension $3 - 2 = 1$ au voisinage de $p$.

$T_pC$ est l'ensemble des vecteurs orthogonaux à $g_1$ et à $g_2$ : c'est la droite dirigée par $g_1 \wedge g_2 = ${vec(c)}$.

On divise par $${c[0]}$ : la direction est $\left(1 ; ${ff(c[1], c[0])} ; ${ff(c[2], c[0])}\right)$.

**Contrôle.** $\langle g_1, g_1 \wedge g_2 \rangle = ${g1.map((x, i) => [x, c[i]]).filter(([x, y]) => x && y).map(([x, y]) => `${par(x)} \\times ${par(y)}`).join(' + ') || '0'} = 0$, et de même avec $g_2$.`
});
};
const integraleExacte = () => {
let a, b, c, x, y, f, A, B; do {
a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); c = rnd(-4, 4); x = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)]; y = [rnd(-2, 2), rnd(-3, 3), rnd(-2, 2)];
f = ([u, v]) => a * u * u * v + b * v * v + c * u; A = [x[0], y[0]]; B = [x[0] + x[1] + x[2], y[0] + y[1] + y[2]];
} while (!x[2] || !y[2] || String(A) === String(B) || f(B) === f(A) || Math.abs(f(B) - f(A)) > 99);
return exo({
title: 'Intégrer une forme exacte sur un chemin', skill: 'Reconnaître une forme exacte pour éviter un long calcul',
statement: r`Soit $\omega = (${lin([2 * a, c], ['xy', ''])})\,dx + (${lin([a, 2 * b], ['x^2', 'y'])})\,dy$ et $\gamma(t) = \left(${lin([x[2], x[1], x[0]], ['t^2', 't', ''])} ; ${lin([y[2], y[1], y[0]], ['t^3', 't', ''])}\right)$ pour $t \in [0 ; 1]$.

**Calculer $\displaystyle\int_\gamma \omega$.**`,
answer: String(f(B) - f(A)), placeholder: 'Un entier',
hint1: r`$\omega$ est-elle fermée ? Sur $\mathbb{R}^2$, que peut-on en déduire ?`, hint2: r`Cherche $f$ telle que $\dfrac{\partial f}{\partial x} = ${lin([2 * a, c], ['xy', ''])}$ et $\dfrac{\partial f}{\partial y} = ${lin([a, 2 * b], ['x^2', 'y'])}$. Alors $\displaystyle\int_\gamma \omega = f(\gamma(1)) - f(\gamma(0))$.`,
solution: r`**Fermée.** Les dérivées croisées sont toutes deux égales à $${lin([2 * a], ['x'])}$. Comme $\mathbb{R}^2$ est étoilé, $\omega$ est exacte.

**Primitive.** On intègre $${lin([2 * a, c], ['xy', ''])}$ par rapport à $x$ : $f(x, y) = ${lin([a, c], ['x^2y', 'x'])} + g(y)$. En dérivant par rapport à $y$, on trouve $g'(y) = ${lin([2 * b], ['y'])}$. Donc $f(x, y) = ${lin([a, b, c], ['x^2y', 'y^2', 'x'])}$ convient.

**Extrémités.** $\gamma(0) = ${vec(A)}$ et $\gamma(1) = ${vec(B)}$.

$\displaystyle\int_\gamma \omega = f${vec(B)} - f${vec(A)} = ${f(B)} - ${par(f(A))} = ${f(B) - f(A)}$.

Le résultat ne dépend pas du chemin, mais seulement de ses extrémités.`
});
};
const courburesKH = () => {
let E, F, Gc, L1, M, N, D; do { E = rnd(1, 6); F = rnd(-3, 3); Gc = rnd(1, 6); L1 = rnd(-5, 5); M = rnd(-4, 4); N = rnd(-5, 5); D = E * Gc - F * F; } while (D < 2 || D > 20 || (!F && !M) || (!L1 && !N) || !(E * N - 2 * F * M + Gc * L1));
const K = [L1 * N - M * M, D], H = [E * N - 2 * F * M + Gc * L1, 2 * D];
return exo({
title: 'Courbure de Gauss et courbure moyenne', skill: 'Utiliser les deux formes fondamentales',
statement: r`En un point d'une surface, les formes fondamentales ont pour coefficients $(E ; F ; G) = ${vec([E, F, Gc])}$ et $(L ; M ; N) = ${vec([L1, M, N])}$.

**Calculer la courbure de Gauss $K$ et la courbure moyenne $H$ en ce point.**

*Écrire le couple $(K ; H)$.*`,
answer: repF([K, H]), placeholder: '(K ; H)',
hint1: r`Commence par $EG - F^2$, qui doit être strictement positif.`, hint2: r`$K = \dfrac{LN - M^2}{EG - F^2}$ et $H = \dfrac{EN - 2FM + GL}{2(EG - F^2)}$.`,
solution: r`$EG - F^2 = ${E} \times ${Gc} - ${par(F)}^2 = ${D}$.

$LN - M^2 = ${par(L1)} \times ${par(N)} - ${par(M)}^2 = ${K[0]}$, donc $K = ${ff(...K)}$.

$EN - 2FM + GL = ${E} \times ${par(N)} - 2 \times ${par(F)} \times ${par(M)} + ${Gc} \times ${par(L1)} = ${H[0]}$, donc $H = ${ff(...H)}$.

**Contrôle.** Les courbures principales sont réelles, donc $H^2 \ge K$ : ici, $H^2 - K = ${ff(H[0] ** 2 - 4 * K[0] * D, 4 * D * D)} \ge 0$.

Le point est ${K[0] > 0 ? 'elliptique, car $K > 0$' : K[0] < 0 ? 'hyperbolique, car $K < 0$' : 'parabolique, car $K = 0$ et $H \\neq 0$'}.`
});
};
const bordPolygone = () => {
let P, S2, P1, Q1, k; const n = rnd(3, 4);
const croix = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
do { P = suite(1, n).map(() => [rnd(-3, 4), rnd(-2, 4)]); const s = P.map((p, i) => croix(p, P[(i + 1) % n], P[(i + 2) % n])); S2 = P.reduce((t, p, i) => t + p[0] * P[(i + 1) % n][1] - p[1] * P[(i + 1) % n][0], 0); if (Math.abs(S2) < 8 || !(s.every((x) => x > 2) || s.every((x) => x < -2))) S2 = 0; } while (!S2);
do { P1 = [rnd(-4, 4), rnd(-5, 5, [0])]; Q1 = [rnd(-5, 5, [0]), rnd(-4, 4)]; k = Q1[0] - P1[1]; } while (!k);
const nom = ['A', 'B', 'C', 'D'].slice(0, n), pl = plan(-4, 5, -3, 5, 30), cx = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n;
const label = `Polygone parcouru dans l'ordre ${nom.join(', ')}, puis ${nom[0]} : ${P.map((p, i) => `${nom[i]}(${p[0]} ; ${p[1]})`).join(', ')}. Une flèche sur chaque côté indique le sens.`;
const corps = P.map((p, i) => { const q = P[(i + 1) % n], a = [pl.X(p[0]), pl.Y(p[1])], b = [pl.X(q[0]), pl.Y(q[1])], m = [a[0] + 0.6 * (b[0] - a[0]), a[1] + 0.6 * (b[1] - a[1])]; return L(...a, ...b, { c: BLUE, w: 2.6 }) + fleche(...a, ...m, BLUE); }).join('') + P.map((p, i) => { const d = Math.hypot(p[0] - cx, p[1] - cy) || 1; return `<circle cx="${pl.X(p[0])}" cy="${pl.Y(p[1])}" r="3.5" fill="${RED}"/>` + T(pl.X(p[0] + 0.5 * (p[0] - cx) / d), pl.Y(p[1] + 0.5 * (p[1] - cy) / d) + 5, nom[i], { c: RED }); }).join('');
const aire = Math.abs(S2), dir = S2 > 0;
return exo({
title: 'Intégrer sur le bord d\'un polygone orienté', skill: 'Appliquer la formule de Stokes dans le plan',
statement: r`Soit $\gamma$ le bord du polygone de la figure, parcouru dans le sens des flèches.${svg(pl.w, pl.h, label, pl.body + corps)}Soit $\omega = (${lin(P1, ['x', 'y'])})\,dx + (${lin(Q1, ['x', 'y'])})\,dy$. **Calculer $\displaystyle\int_\gamma \omega$.**`,
answer: qa(k * S2, 2), placeholder: 'Un nombre',
hint1: r`Calcule $d\omega$ : c'est une constante multipliée par $dx \wedge dy$. Il reste une aire et un signe.`, hint2: r`La formule de Green-Riemann vaut quand on parcourt le bord en gardant le domaine à gauche. Dans l'autre sens, le signe change.`,
solution: r`$d\omega = (${Q1[0]} - ${par(P1[1])})\,dx \wedge dy = ${lin([k], ['\\,dx \\wedge dy']).replace(/^1/, '')}$.

**Aire.** Avec les coordonnées des sommets dans l'ordre, $\dfrac{1}{2}\left|\sum (x_iy_{i+1} - x_{i+1}y_i)\right| = ${ff(aire, 2)}$.

**Sens.** En suivant les flèches, le domaine est ${dir ? 'à gauche : c\'est le sens direct' : 'à droite : c\'est le sens indirect, et l\'on change le signe'}.

$\displaystyle\int_\gamma \omega = ${dir ? '' : '-'}${k < 0 && !dir ? `(${k})` : k} \times ${ff(aire, 2)} = ${ff(k * S2, 2)}$.`
});
};
const genreTriangulation = () => {
const g = rnd(0, 5), s = rnd(12, 34), f = 2 * (s - 2 + 2 * g);
return exo({
title: 'Genre d\'une surface triangulée', skill: 'Calculer une caractéristique d\'Euler',
statement: r`Une surface compacte, connexe, orientable et sans bord est découpée en $${f}$ triangles. Cette triangulation a $${s}$ sommets.

**Quel est le genre $g$ de la surface ?**`,
answer: String(g), placeholder: 'Un entier',
hint1: r`Le nombre d'arêtes n'est pas donné. Combien de triangles contiennent une arête donnée ?`, hint2: r`Chaque arête est commune à deux triangles : $3f = 2a$. Ensuite, $s - a + f = 2 - 2g$.`,
solution: r`**Arêtes.** Chaque triangle a $3$ arêtes, et chaque arête est commune à $2$ triangles, car la surface n'a pas de bord. Donc $a = \dfrac{3 \times ${f}}{2} = ${3 * f / 2}$.

**Caractéristique d'Euler.** $\chi = ${s} - ${3 * f / 2} + ${f} = ${s - f / 2}$.

**Genre.** $2 - 2g = ${s - f / 2}$, donc $g = ${g}$. ${g === 0 ? 'La surface est homéomorphe à une sphère.' : g === 1 ? 'La surface est homéomorphe à un tore.' : `La surface a $${g}$ anses.`}

**Conséquence.** D'après le théorème de Gauss-Bonnet, sa courbure totale est $2\pi\chi = ${s - f / 2 ? `${2 * (s - f / 2)}\\pi` : '0'}$, quelle que soit sa forme.`
});
};
const valeursCritiques = () => {
const a = rnd(1, 3), b = rnd(1, 5) * pick([1, -1]), d = rnd(-9, 9), C = [d - 2 * a ** 3, d + 2 * a ** 3], F = lin([1, -3 * a * a, b, d], ['x^3', 'x', 'y^2', '']);
return exo({
title: 'Niveaux qui ne sont pas des sous-variétés', skill: 'Appliquer le critère des valeurs régulières',
statement: r`Soit $f(x, y) = ${F}$. L'ensemble $M_c = \{(x ; y) \in \mathbb{R}^2 \mid f(x, y) = c\}$ est une sous-variété de dimension $1$ de $\mathbb{R}^2$ pour tout réel $c$, sauf deux.

**Donner ces deux valeurs, de la plus petite à la plus grande.**

*Écrire le couple $(c_1 ; c_2)$.*`,
answer: rep(C), placeholder: '(c₁ ; c₂)',
hint1: r`En quels points $df$ n'est-elle pas surjective ?`, hint2: r`Une forme linéaire est surjective dès qu'elle n'est pas nulle. Cherche les points où $\nabla f = 0$, puis la valeur de $f$ en ces points.`,
solution: r`$\nabla f(x, y) = (3x^2 - ${3 * a * a} ; ${2 * b}y)$. Il s'annule si $x = \pm ${a}$ et $y = 0$.

$f(${a}, 0) = ${a ** 3} - ${3 * a ** 3} ${d ? pm(d) + ' ' : ''}= ${C[0]}$ et $f(-${a}, 0) = -${a ** 3} + ${3 * a ** 3} ${d ? pm(d) + ' ' : ''}= ${C[1]}$.

**Autres valeurs.** Si $c$ n'est ni $${C[0]}$ ni $${C[1]}$, $df$ est surjective en tout point de $M_c$. Ce niveau est une sous-variété de dimension $2 - 1 = 1$ : il n'est pas vide, car $f$ prend toutes les valeurs réelles.

**Ces deux valeurs.** La matrice hessienne en $(\pm ${a} ; 0)$ est diagonale, de coefficients $\pm ${6 * a}$ et $${2 * b}$. En $(${b > 0 ? a : -a} ; 0)$, les signes sont les mêmes : c'est un point isolé de son niveau. En $(${b > 0 ? -a : a} ; 0)$, ils sont contraires : deux branches de courbe s'y croisent. Dans les deux cas, le niveau n'est pas une courbe régulière près de ce point.`
});
};
const extremaQuadratique = () => {
let l1, l2, a, b, c; do { a = rnd(-5, 6); c = rnd(-5, 6); b = rnd(-6, 6, [0]); const D = Math.sqrt((a - c) ** 2 + 4 * b * b); l1 = (a + c - D) / 2; l2 = (a + c + D) / 2; } while (!Number.isInteger(l1) || !Number.isInteger(l2) || a === c);
const R = rnd(1, 4), F = lin([a, 2 * b, c], ['x^2', 'xy', 'y^2']);
return exo({
title: 'Extrema d\'une forme quadratique sur un cercle', skill: 'Relier multiplicateurs de Lagrange et valeurs propres',
statement: r`Soit $F(x, y) = ${F}$ et $C$ le cercle d'équation $x^2 + y^2 = ${R}$.

**Donner le minimum $m$ et le maximum $M$ de $F$ sur $C$.**

*Écrire le couple $(m ; M)$.*`,
answer: rep([l1 * R, l2 * R]), placeholder: '(m ; M)',
hint1: r`Écris $F(X) = \langle AX, X \rangle$ avec $A$ symétrique. Que devient la condition de Lagrange ?`, hint2: r`$\nabla F = \lambda\nabla g$ s'écrit $AX = \lambda X$ : les candidats sont des vecteurs propres, et alors $F(X) = \lambda\|X\|^2$.`,
solution: r`$F(X) = \langle AX, X \rangle$ avec $A = ${mat([[a, b], [b, c]])}$ : le coefficient de $xy$ se partage en deux.

**Existence.** $C$ est compact et $F$ est continue : le minimum et le maximum sont atteints.

**Lagrange.** Avec $g(X) = \|X\|^2 - ${R}$, $\nabla g = 2X \neq 0$ sur $C$. Un extremum vérifie $2AX = 2\lambda X$ : $X$ est un vecteur propre, et $F(X) = \lambda\|X\|^2 = ${R === 1 ? '' : R}\lambda$.

**Valeurs propres.** La trace est $${a + c}$ et le déterminant est $${a} \times ${par(c)} - ${par(b)}^2 = ${a * c - b * b}$. Le polynôme caractéristique $${poly([1, -(a + c), a * c - b * b], 'X')}$ a pour racines $${l1}$ et $${l2}$.

Donc $m = ${l1 * R}$ et $M = ${l2 * R}$.`
});
};
const signeCourbure = () => {
let a, b, c, P, K; do {
a = rnd(1, 2) * pick([1, -1]); b = rnd(-3, 3); c = rnd(1, 3) * pick([1, -1]); K = ([x]) => 6 * a * x * 2 * c - b * b;
P = [[rnd(1, 4), rnd(-4, 4)], [-rnd(1, 4), rnd(-4, 4)], [rnd(-4, 4), rnd(-4, 4)], [0, rnd(-4, 4)]];
} while (!b || new Set(P.map(String)).size < 4 || P.some((p) => !K(p)) || P.every((p) => K(p) < 0) || new Set(P.map((p) => p[0])).size < 4);
return G._multiQuestion({
titre: 'Trouver les points en selle de cheval', competence: 'Déterminer le signe de la courbure de Gauss',
sujet: r`Soit $S$ la surface $z = ${lin([a, b, c], ['x^3', 'xy', 'y^2'])}$. Les propositions justes sont les points $(x ; y)$ au-dessus desquels $S$ ressemble à une **selle de cheval** ($K < 0$).`,
propositions: melange(P).map((p) => propo(`$${vec(p)}$`, K(p) < 0, r`$f_{xx}f_{yy} - f_{xy}^2 = ${par(6 * a * p[0])} \times ${par(2 * c)} - ${par(b)}^2 = ${K(p)}$ : ${K(p) < 0 ? 'point hyperbolique' : 'point elliptique, la surface ressemble à un bol'}.`)),
indice: 'Pour un graphe, le signe de la courbure de Gauss est celui d\'un déterminant. Lequel ?', indice2: r`$K$ a le signe de $f_{xx}f_{yy} - f_{xy}^2$, avec ici $f_{xx} = ${lin([6 * a], ['x'])}$, $f_{xy} = ${b}$ et $f_{yy} = ${2 * c}$.`
});
};
const courburesPrincipales = () => {
let a, b, c, l; do { a = rnd(-6, 6); c = rnd(-6, 6); b = rnd(-6, 6, [0]); const D = Math.sqrt((a - c) ** 2 + 4 * b * b); l = [(a + c - D) / 2, (a + c + D) / 2]; } while (!l.every(Number.isInteger) || (!a && !c));
const demi = (n) => (n % 2 ? r`\dfrac{${Math.abs(n)}}{2}` : Math.abs(n / 2) === 1 ? '' : String(Math.abs(n / 2))), t = (n, x) => (n ? [(n < 0 ? '-' : '+'), `${demi(n)}${x}`] : null);
const termes = [t(a, 'x^2'), t(2 * b, 'xy'), t(c, 'y^2')].filter(Boolean), Z = termes.map(([s, x], i) => (i ? ` ${s} ` : s === '-' ? '-' : '') + x).join('');
return exo({
title: 'Courbures principales à l\'origine', skill: 'Diagonaliser l\'application de Weingarten',
statement: r`Soit $S$ la surface $z = ${Z}$, avec la normale unitaire orientée vers les $z$ croissants.

**Donner ses courbures principales à l'origine, $k_1 \le k_2$.**

*Écrire le couple $(k_1 ; k_2)$.*`,
answer: rep(l), placeholder: '(k₁ ; k₂)',
hint1: r`À l'origine, les deux dérivées premières de $f$ sont nulles. Que vaut la première forme fondamentale ?`, hint2: r`En un point critique, la première forme est $dx^2 + dy^2$, et la matrice de Weingarten est la matrice hessienne de $f$. Les courbures principales sont ses valeurs propres.`,
solution: r`À l'origine, $f_x = f_y = 0$ : $E = G = 1$, $F = 0$ et $n = (0 ; 0 ; 1)$. Donc $W = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{pmatrix} = ${mat([[a, b], [b, c]])}$.

La trace est $${a + c}$ et le déterminant est $${a * c - b * b}$. Les valeurs propres sont les racines de $${poly([1, -(a + c), a * c - b * b], 'X')}$ : $k_1 = ${l[0]}$ et $k_2 = ${l[1]}$.

**Lecture.** $K = k_1k_2 = ${l[0] * l[1]}$ ${l[0] * l[1] > 0 ? ': la surface ressemble à un bol' : l[0] * l[1] < 0 ? ': la surface ressemble à une selle de cheval' : ': la surface ressemble à une gouttière'}. La courbure moyenne est $H = ${ff(a + c, 2)}$${a + c ? '' : ' : à l\'origine, les deux courbures se compensent'}.`
});
};
const GDF_VRAI = [
propo(r`Deux surfaces localement isométriques ont la même courbure de Gauss aux points qui se correspondent.`, true, r`C'est le Theorema Egregium : $K$ ne dépend que de la première forme fondamentale.`),
propo(r`Une $1$-forme fermée de classe $\mathcal{C}^{{1}}$ sur un disque ouvert est exacte.`, true, r`Un disque est étoilé : c'est le lemme de Poincaré.`),
propo(r`Si une fonction $F$ de classe $\mathcal{C}^{{1}}$ a un extremum en $x_0$ sur la sphère $\|x\| = 1$, alors $\nabla F(x_0)$ est colinéaire à $x_0$.`, true, r`C'est la condition de Lagrange avec $g(x) = \|x\|^2 - 1$, dont le gradient est $2x_0 \neq 0$.`),
propo(r`Une surface compacte, connexe, orientable, sans bord, avec $K > 0$ partout, est de genre $0$.`, true, r`D'après Gauss-Bonnet, $2\pi(2 - 2g) = \displaystyle\iint_S K\,dA > 0$, donc $g < 1$.`),
propo(r`L'intégrale d'une forme exacte sur un chemin fermé est nulle.`, true, r`Si $\omega = df$, elle vaut $f(B) - f(A)$ avec $A = B$.`),
propo(r`Quand on remplace la normale $n$ par $-n$, la courbure de Gauss ne change pas.`, true, r`Les deux courbures principales changent de signe, et leur produit reste le même.`)
], GDF_FAUX = [
propo(r`Toute $1$-forme fermée de classe $\mathcal{C}^{{1}}$ sur un ouvert de $\mathbb{R}^2$ est exacte.`, false, r`$\dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ est fermée sur $\mathbb{R}^2 \setminus \{0\}$, mais son intégrale sur le cercle unité est $2\pi \neq 0$.`),
propo(r`Deux surfaces localement isométriques ont la même courbure moyenne, au signe près.`, false, r`Le plan et le cylindre sont localement isométriques, mais $H = 0$ pour le plan et $|H| = \dfrac{1}{2R}$ pour le cylindre.`),
propo(r`Si $f(p) = 0$ et $\nabla f(p) = 0$, alors $\{f = 0\}$ n'est pas une sous-variété près de $p$.`, false, r`Avec $f(x, y) = x^2$, le niveau $0$ est la droite $x = 0$, et pourtant $\nabla f$ y est nul. Le critère est suffisant, pas nécessaire.`),
propo(r`Tout point qui vérifie la condition de Lagrange est un extremum local de $F$ sur la contrainte.`, false, r`Pour $F(x, y) = x^3$ sur le cercle unité, $(0 ; 1)$ convient avec $\lambda = 0$, mais $x^3$ change de signe près de ce point.`),
propo(r`Une surface dont la courbure de Gauss est nulle partout est contenue dans un plan.`, false, r`Un cylindre a une courbure de Gauss nulle partout.`),
propo(r`Il existe une carte plane d'un petit morceau de sphère qui conserve toutes les distances.`, false, r`Elle conserverait $K$. Or $K = 0$ pour le plan et $K = \dfrac{1}{R^2}$ pour la sphère.`)
];
const jugerGdf = () => juger({
titre: 'Surfaces et formes : juger des affirmations', competence: 'Distinguer ce que chaque théorème affirme', sujet: r`Les fonctions, les formes et les surfaces sont de classe $\mathcal{C}^\infty$, sauf mention contraire.`, vrai: GDF_VRAI, faux: GDF_FAUX,
indice: 'Teste les affirmations sur les surfaces que tu connais bien : plan, cylindre, sphère, tore.', indice2: 'Quel théorème est cité, et quelles sont ses hypothèses ? Est-ce une condition nécessaire ou suffisante ?'
});
const GDF_MANQUE = [
{ s: r`$f : U \subset \mathbb{R}^n \to \mathbb{R}^k$ est de classe $\mathcal{C}^{{1}}$, avec $k \ge 2$, et $M = f^{-1}(\{0\})$ n'est pas vide.`, c: r`$M$ est une sous-variété de dimension $n - k$.`, h: [r`$df(x)$ est surjective en tout point $x$ de $M$.`, r`$df(x)$ n'est nulle en aucun point $x$ de $M$.`, r`$f$ est de classe $\mathcal{C}^\infty$.`, r`$M$ est connexe.`],
f: [
r`Pour $k \ge 2$, « non nulle » ne donne qu'un rang au moins égal à $1$. Quel rang faut-il pour arriver dans $\mathbb{R}^k$ tout entier ?`,
r`$f(x, y, z) = (x ; x + y^2 - z^2)$ est de classe $\mathcal{C}^\infty$, mais $f^{-1}(\{0\})$ est formé de deux droites sécantes.`,
r`Deux droites sécantes forment un ensemble connexe, mais ce n'est pas une sous-variété à leur point commun.`
],
p: r`Pour $k \ge 2$, « non nulle » ne suffit pas. $f(x, y, z) = (x ; x + y^2 - z^2)$ est de classe $\mathcal{C}^\infty$ et $df$ n'est jamais nulle, mais $f^{-1}(\{0\})$ est formé de deux droites sécantes du plan $x = 0$ : c'est connexe, et ce n'est pas une sous-variété.` },
{ s: r`$\omega$ est une $1$-forme fermée de classe $\mathcal{C}^{{1}}$ sur un ouvert $U$ de $\mathbb{R}^2$.`, c: r`$\omega$ est exacte sur $U$.`, h: [r`$U$ est étoilé.`, r`$U$ est connexe.`, r`$U$ est borné.`, r`$\omega$ ne s'annule pas sur $U$.`],
f: [
r`La couronne $1 < x^2 + y^2 < 4$ est connexe, et la forme $\frac{-y\,dx + x\,dy}{x^2 + y^2}$ y est fermée sans être exacte.`,
r`La couronne $1 < x^2 + y^2 < 4$ est bornée, et la forme $\frac{-y\,dx + x\,dy}{x^2 + y^2}$ y est fermée sans être exacte.`,
r`$\frac{-y\,dx + x\,dy}{x^2 + y^2}$ ne s'annule pas sur la couronne $1 < x^2 + y^2 < 4$, mais son intégrale sur un cercle centré en $0$ vaut $2\pi$.`
],
p: r`C'est le lemme de Poincaré. Sur la couronne $1 < x^2 + y^2 < 4$, connexe et bornée, $\dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ est fermée et ne s'annule pas, mais son intégrale sur un cercle de centre $0$ est $2\pi$ : elle n'est pas exacte.` },
{ s: r`$F$ et $g$ sont de classe $\mathcal{C}^{{1}}$ sur $\mathbb{R}^2$, et $F$ a un minimum en $x_0$ sur la courbe $g = 0$.`, c: r`Il existe $\lambda$ tel que $\nabla F(x_0) = \lambda\nabla g(x_0)$.`, h: [r`$\nabla g(x_0) \neq 0$.`, r`$\nabla F(x_0) \neq 0$.`, r`$F$ est linéaire.`, r`$g$ est un polynôme.`],
f: [
r`Un gradient de $F$ non nul ne garantit rien : avec $F = x$ et $g = y^2 - x^3$ en $(0 ; 0)$, l'autre gradient est nul.`,
r`$F(x, y) = x$ est linéaire, mais avec $g = y^2 - x^3$, le minimum est en $(0 ; 0)$, où aucun $\lambda$ ne convient.`,
r`$g = y^2 - x^3$ est un polynôme, mais la courbe a un point de rebroussement en $(0 ; 0)$, où $\nabla g = 0$.`
],
p: r`C'est la qualification de la contrainte. Avec $F(x, y) = x$ et $g(x, y) = y^2 - x^3$, le minimum est en $(0 ; 0)$, où $\nabla F = (1 ; 0)$ et $\nabla g = (0 ; 0)$ : aucun $\lambda$ ne convient.` },
{ s: r`$f : \mathbb{R}^2 \to \mathbb{R}^2$ est de classe $\mathcal{C}^{{1}}$ et $a \in \mathbb{R}^2$.`, c: r`$f$ est un difféomorphisme d'un voisinage de $a$ sur un voisinage de $f(a)$.`, h: [r`$df(a)$ est inversible.`, r`$df(a)$ n'est pas nulle.`, r`$f$ est bijective.`, r`$f$ est de classe $\mathcal{C}^\infty$.`],
f: [
r`Non nulle ne veut pas dire inversible : la différentielle de $(x ; y^3)$ en $(0 ; 0)$ est de rang $1$.`,
r`$(x ; y^3)$ est bijective, mais sa réciproque $(x ; \sqrt[3]{y})$ n'est pas dérivable en $(0 ; 0)$.`,
r`$(x ; y^3)$ est de classe $\mathcal{C}^\infty$, mais sa réciproque $(x ; \sqrt[3]{y})$ n'est pas dérivable en $(0 ; 0)$.`
],
p: r`C'est le théorème d'inversion locale. $f(x, y) = (x ; y^3)$ est bijective, de classe $\mathcal{C}^\infty$ et $df(0, 0) \neq 0$, mais sa réciproque $(x ; \sqrt[3]{y})$ n'est pas dérivable en $(0 ; 0)$.` },
{ s: r`$f : U \to \mathbb{R}^2$ est de classe $\mathcal{C}^{{1}}$ sur un ouvert $U$ de $\mathbb{R}^2$, et $df(x)$ est inversible pour tout $x \in U$.`, c: r`$f$ est un difféomorphisme de $U$ sur $f(U)$.`, h: [r`$f$ est injective.`, r`$U$ est convexe.`, r`$U$ est borné.`, r`$f$ est de classe $\mathcal{C}^\infty$.`],
f: [
r`$(e^x\cos y ; e^x\sin y)$ sur le carré convexe $]-9 ; 9[^2$ prend la même valeur en $y$ et en $y + 2\pi$.`,
r`$(e^x\cos y ; e^x\sin y)$ sur le carré borné $]-9 ; 9[^2$ prend la même valeur en $y$ et en $y + 2\pi$.`,
r`La régularité ne règle pas le problème global : $(e^x\cos y ; e^x\sin y)$ prend la même valeur en $y$ et en $y + 2\pi$.`
],
p: r`L'inversion locale donne tout, sauf l'injectivité globale. $f(x, y) = (e^x\cos y ; e^x\sin y)$ sur $U = ]-9 ; 9[^2$, convexe et borné, a une différentielle toujours inversible. Pourtant, $f(x, y + 2\pi) = f(x, y)$.` },
{ s: r`$S$ est une surface compacte, connexe, orientable et sans bord de $\mathbb{R}^3$.`, c: r`$S$ est homéomorphe à une sphère.`, h: [r`$K > 0$ en tout point de $S$.`, r`$K > 0$ en au moins un point de $S$.`, r`L'aire de $S$ est $4\pi$.`, r`$S$ est de classe $\mathcal{C}^\infty$.`],
f: [
r`Un tore de $\mathbb{R}^3$ a aussi des points où $K > 0$, du côté extérieur. La formule de Gauss-Bonnet fait intervenir toute la surface.`,
r`L'aire ne décide pas de la forme : on peut choisir les dimensions d'un tore pour que son aire soit $4\pi$.`,
r`Un tore est aussi de classe $\mathcal{C}^\infty$ : la régularité ne dit rien du genre de la surface.`
],
p: r`Gauss-Bonnet donne alors $2 - 2g > 0$, donc $g = 0$. Un tore de $\mathbb{R}^3$ a des points où $K > 0$, du côté extérieur, et l'on peut choisir ses dimensions pour que son aire soit $4\pi$.` },
{ s: r`$M$ est une surface compacte orientée, éventuellement à bord, et $\omega$ est une $1$-forme de classe $\mathcal{C}^{{1}}$ au voisinage de $M$.`, c: r`$\displaystyle\int_M d\omega = 0$.`, h: [r`$M$ est sans bord.`, r`$M$ est connexe.`, r`$\omega$ s'annule en un point de $M$.`, r`$M$ est contenue dans un plan.`],
f: [
r`Le disque unité fermé est connexe, mais avec $\omega = x\,dy$, l'intégrale de $d\omega$ vaut $\pi$. Que dit le théorème de Stokes ?`,
r`$\omega = x\,dy$ s'annule au centre du disque unité, mais l'intégrale de $d\omega$ sur ce disque vaut $\pi$.`,
r`Le disque unité est contenu dans un plan, mais avec $\omega = x\,dy$, l'intégrale de $d\omega$ vaut $\pi$.`
],
p: r`D'après Stokes, l'intégrale est $\displaystyle\int_{\partial M} \omega$. Sur le disque unité fermé, plan et connexe, $\omega = x\,dy$ s'annule au centre, mais $\displaystyle\int_M dx \wedge dy = \pi$.` }
];
const manqueGdf = () => manque(GDF_MANQUE, 'Quel théorème donne cette conclusion ? Récite ses hypothèses.', 'Élimine une hypothèse en cherchant un contre-exemple qui la vérifie : deux droites sécantes, une couronne, un tore.');
const ordreGdfA = () => pick([
() => preuve('l\'espace tangent est le noyau de la différentielle', r`Soit $M = f^{-1}(\{0\})$ avec $f : U \subset \mathbb{R}^n \to \mathbb{R}^k$ une submersion de classe $\mathcal{C}^{{1}}$, et $x \in M$. On veut démontrer que $T_xM = \text{Ker}\,df(x)$.`, [
r`Soit $v = \gamma'(0)$ un vecteur tangent, où $\gamma$ est une courbe tracée sur $M$ avec $\gamma(0) = x$. On a $f(\gamma(t)) = 0$ pour tout $t$.`,
r`On dérive cette égalité en $0$ : $df(x)(v) = 0$. Donc $T_xM \subset \text{Ker}\,df(x)$.`,
r`Il reste à montrer l'inclusion contraire. Comme $df(x)$ est surjective, ce noyau est de dimension $n - k$.`,
r`Par le théorème des fonctions implicites, $M$ est, près de $x$, le graphe d'une fonction de $n - k$ variables. Les courbes tracées sur ce graphe donnent un espace de vecteurs tangents de dimension $n - k$.`,
r`Cet espace de vecteurs tangents est contenu dans $\text{Ker}\,df(x)$ et a la même dimension : ils sont égaux, donc $\text{Ker}\,df(x) \subset T_xM$.`
], r`Une inclusion par dérivation, l'autre par un calcul de dimension.`),
() => preuve('intégrale d\'une forme exacte sur un chemin', r`Soit $\omega = df$ sur un ouvert $U$ de $\mathbb{R}^2$, avec $f$ de classe $\mathcal{C}^{{1}}$, et $\gamma = (x, y) : [0 ; 1] \to U$ un chemin de classe $\mathcal{C}^{{1}}$ de $A$ à $B$. On veut démontrer que $\int_\gamma \omega = f(B) - f(A)$.`, [
r`On pose $\varphi(t) = f(\gamma(t))$ pour $t \in [0 ; 1]$.`,
r`Cette fonction $\varphi$ est de classe $\mathcal{C}^{{1}}$, et la règle de la chaîne donne $\varphi'(t) = \dfrac{\partial f}{\partial x}(\gamma(t))\,x'(t) + \dfrac{\partial f}{\partial y}(\gamma(t))\,y'(t)$.`,
r`On reconnaît dans $\varphi'(t)$ la fonction que l'on intègre pour calculer $\int_\gamma \omega$. Donc $\int_\gamma \omega = \displaystyle\int_0^{\,1} \varphi'(t)\,dt$.`,
r`Cette dernière intégrale vaut $\varphi(1) - \varphi(0) = f(B) - f(A)$.`
], r`C'est la formule de Stokes en dimension $1$ : l'intégrale ne dépend que du bord.`),
() => preuve('une forme exacte du plan est fermée', r`Soit $\omega = P\,dx + Q\,dy$ une forme exacte de classe $\mathcal{C}^{{1}}$ sur un ouvert de $\mathbb{R}^2$. On veut démontrer que $d\omega = 0$.`, [
r`Par définition, il existe une fonction $f$ telle que $\omega = df$, c'est-à-dire $P = \dfrac{\partial f}{\partial x}$ et $Q = \dfrac{\partial f}{\partial y}$.`,
r`Comme $P$ et $Q$ sont de classe $\mathcal{C}^{{1}}$, cette fonction $f$ est de classe $\mathcal{C}^2$.`,
r`On peut donc lui appliquer le lemme de Schwarz : $\dfrac{\partial}{\partial x}\left(\dfrac{\partial f}{\partial y}\right) = \dfrac{\partial}{\partial y}\left(\dfrac{\partial f}{\partial x}\right)$.`,
r`Cette égalité s'écrit $\dfrac{\partial Q}{\partial x} = \dfrac{\partial P}{\partial y}$, donc $d\omega = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx \wedge dy = 0$.`
], r`La réciproque demande une hypothèse sur l'ouvert : c'est le lemme de Poincaré.`),
() => preuve('le groupe spécial linéaire est une sous-variété', r`On veut démontrer que $M = \{A \in \mathcal{M}_n(\mathbb{R}) \mid \det A = 1\}$ est une sous-variété de dimension $n^2 - 1$.`, [
r`On pose $f(A) = \det A - 1$, polynomiale donc de classe $\mathcal{C}^\infty$ : $M = f^{-1}(\{0\})$.`,
r`Soit $A \in M$. Pour montrer que la forme linéaire $df(A)$ est surjective, il suffit de trouver une direction où elle n'est pas nulle.`,
r`On choisit la direction $A$ elle-même : $f(A + tA) = (1 + t)^n\det A - 1 = (1 + t)^n - 1$.`,
r`On dérive cette expression en $t = 0$ : $df(A)(A) = n \neq 0$.`,
r`Donc $df(A)$ est surjective en tout point de $M$, défini par une seule équation dans un espace de dimension $n^2$ : la dimension de $M$ est $n^2 - 1$.`
], r`Pour une seule équation, « submersion » veut dire « différentielle non nulle ». Une direction bien choisie suffit.`)
])();
const ordreGdfB = () => pick([
() => preuve('multiplicateurs de Lagrange', r`Soit $M = \{g = 0\}$ avec $g : \mathbb{R}^n \to \mathbb{R}$ de classe $\mathcal{C}^{{1}}$, et $x_0 \in M$ un extremum local de $F$ sur $M$, avec $\nabla g(x_0) \neq 0$. On veut démontrer que $\nabla F(x_0) = \lambda\nabla g(x_0)$.`, [
r`Comme $\nabla g(x_0) \neq 0$, $M$ est une sous-variété près de $x_0$, et $T_{x_0}M$ est l'hyperplan orthogonal à $\nabla g(x_0)$.`,
r`Soit $v$ un vecteur de cet espace tangent : c'est la vitesse $\gamma'(0)$ d'une courbe $\gamma$ tracée sur $M$ avec $\gamma(0) = x_0$.`,
r`Le long de cette courbe, la fonction $t \mapsto F(\gamma(t))$ a un extremum local en $0$ : sa dérivée y est nulle.`,
r`On calcule cette dérivée : $\langle \nabla F(x_0), v \rangle = 0$, et cela pour tout $v \in T_{x_0}M$.`,
r`Donc $\nabla F(x_0)$ est orthogonal à l'hyperplan $T_{x_0}M$ : il est colinéaire à $\nabla g(x_0)$.`
], r`L'hypothèse $\nabla g(x_0) \neq 0$ sert dès la première étape.`),
() => preuve('une surface compacte a un point où la courbure est strictement positive', r`Soit $S$ une surface compacte sans bord de $\mathbb{R}^3$. On veut démontrer qu'il existe $p \in S$ où $K(p) > 0$.`, [
r`$S$ est compacte : la fonction continue $x \mapsto \|x\|^2$ atteint son maximum sur $S$ en un point $p$. On note $R = \|p\| > 0$.`,
r`Soit $\gamma$ une courbe de $S$ avec $\gamma(0) = p$ et $\|\gamma'(0)\| = 1$. La fonction $\varphi(t) = \|\gamma(t)\|^2$ est maximale en $0$, donc $\varphi'(0) = 0$ et $\varphi''(0) \le 0$.`,
r`L'égalité $\varphi'(0) = 0$ donne $\langle p, \gamma'(0) \rangle = 0$ : $p$ est normal à la surface. On choisit la normale $n = -\dfrac{p}{R}$.`,
r`L'inégalité $\varphi''(0) = 2 + 2\langle p, \gamma''(0) \rangle \le 0$ devient, avec cette normale $n$, $\langle \gamma''(0), n \rangle \ge \dfrac{1}{R}$.`,
r`Ce produit scalaire est la courbure normale dans la direction $\gamma'(0)$. Les deux courbures principales sont donc supérieures ou égales à $\dfrac{1}{R}$, et $K(p) \ge \dfrac{1}{R^2} > 0$.`
], r`Au point le plus éloigné de l'origine, la surface est plus courbée que la sphère de rayon $R$ qui la contient.`),
() => preuve('une matrice symétrique réelle a une valeur propre réelle', r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ symétrique. On veut démontrer, sans utiliser les nombres complexes, qu'elle a une valeur propre réelle.`, [
r`On considère $F(x) = \langle Ax, x \rangle$ sur la sphère unité $\mathbb{S}$. Comme $\mathbb{S}$ est compacte et $F$ continue, $F$ y atteint un maximum en un point $x_0$.`,
r`La contrainte est $g(x) = \|x\|^2 - 1 = 0$, avec $\nabla g(x_0) = 2x_0 \neq 0$ : le théorème de Lagrange s'applique en ce point $x_0$.`,
r`Il existe donc $\lambda \in \mathbb{R}$ tel que $\nabla F(x_0) = 2\lambda x_0$.`,
r`Or $A$ est symétrique, donc $\nabla F(x_0) = 2Ax_0$. La relation précédente devient $Ax_0 = \lambda x_0$.`,
r`Comme $x_0 \neq 0$, ce réel $\lambda$ est une valeur propre de $A$.`
], r`Compacité pour l'existence, Lagrange pour l'équation : c'est le départ d'une preuve du théorème spectral.`),
() => preuve('une forme fermée qui n\'est pas exacte', r`Sur $U = \mathbb{R}^2 \setminus \{(0 ; 0)\}$, soit $\omega = \dfrac{-y\,dx + x\,dy}{x^2 + y^2}$. On sait que $\omega$ est fermée. On veut démontrer qu'elle n'est pas exacte.`, [
r`On raisonne par l'absurde : on suppose que $\omega = df$, avec $f$ de classe $\mathcal{C}^{{1}}$ sur $U$.`,
r`Alors l'intégrale de $\omega$ sur tout chemin fermé de $U$ est nulle, car elle vaut $f(B) - f(A)$ avec $A = B$.`,
r`On teste cette conséquence sur le cercle unité $\gamma(t) = (\cos t ; \sin t)$, pour $t \in [0 ; 2\pi]$, qui est un chemin fermé de $U$.`,
r`Sur ce cercle, $x^2 + y^2 = 1$, donc $\displaystyle\int_\gamma \omega = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi$.`,
r`Or $2\pi \neq 0$ : c'est une contradiction, et $\omega$ n'est pas exacte.`
], r`Une seule intégrale non nulle sur un chemin fermé suffit pour prouver qu'une forme n'est pas exacte.`)
])();
const GDF_ERREURS = [
{ intro: r`Un étudiant étudie $\omega = \dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ sur $U = \mathbb{R}^2 \setminus \{(0 ; 0)\}$.`,
l: [r`Un calcul de dérivées partielles montre que $d\omega = 0$ sur $U$.`, r`D'après le lemme de Poincaré, $\omega$ est exacte sur $U$ : $\omega = df$.`, r`L'intégrale de $\omega$ sur le cercle unité est donc nulle.`],
f: 2, p: r`Le lemme de Poincaré demande un ouvert **étoilé**. $U$ est privé d'un point : il ne l'est pas.`, c: r`Sur le cercle unité, l'intégrale vaut $\displaystyle\int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi$. $\omega$ est fermée, mais pas exacte.`,
i: r`Calcule directement l'intégrale sur $\gamma(t) = (\cos t ; \sin t)$.`, i2: r`Quelle est l'hypothèse sur l'ouvert dans le lemme de Poincaré ?` },
{ intro: r`Un étudiant étudie le cône $C$ d'équation $x^2 + y^2 - z^2 = 0$.`,
l: [r`$C = f^{-1}(\{0\})$ avec $f(x, y, z) = x^2 + y^2 - z^2$, de classe $\mathcal{C}^\infty$.`, r`$\nabla f(x, y, z) = (2x ; 2y ; -2z)$.`, r`Ce gradient ne s'annule en aucun point de $C$, donc $f$ est une submersion en tout point de $C$.`, r`$C$ est donc une sous-variété de dimension $2$ de $\mathbb{R}^3$.`],
f: 3, p: r`Le gradient s'annule en $(0 ; 0 ; 0)$, qui **est** un point du cône.`, c: r`$C$ privé de son sommet est une sous-variété de dimension $2$. Au sommet, les vecteurs tangents ne forment pas un espace vectoriel : $C$ n'est pas une sous-variété près de ce point.`,
i: r`Résous $\nabla f = 0$, puis regarde si le point trouvé est sur $C$.`, i2: r`Dessine le cône près de l'origine : ressemble-t-il à un plan ?` },
{ intro: r`Un étudiant cherche les extrema de $F(x, y) = x^3$ sur le cercle unité $C$.`,
l: [r`$C$ est compact et $F$ est continue : le minimum et le maximum existent.`, r`Avec $g(x, y) = x^2 + y^2 - 1$, la condition de Lagrange est $(3x^2 ; 0) = \lambda(2x ; 2y)$.`, r`Ses solutions sont les quatre points $(1 ; 0)$, $(-1 ; 0)$, $(0 ; 1)$ et $(0 ; -1)$.`, r`$F$ a donc un extremum local sur $C$ en chacun de ces quatre points.`],
f: 4, p: r`La condition de Lagrange est **nécessaire**, pas suffisante. Elle donne des candidats.`, c: r`$F(1, 0) = 1$ est le maximum et $F(-1, 0) = -1$ le minimum. Près de $(0 ; 1)$, $x^3$ prend des valeurs des deux signes : ce n'est pas un extremum.`,
i: r`Quel est le signe de $F$ sur $C$ près de $(0 ; 1)$ ?`, i2: r`Le théorème dit : « si $x_0$ est un extremum, alors… ». Que dit-il de la réciproque ?` },
{ intro: r`Un étudiant compare le plan $P$ et un cylindre $C$ de rayon $R$.`,
l: [r`En déroulant le cylindre, on obtient une isométrie locale entre $C$ et $P$.`, r`$C$ et $P$ ont donc la même première forme fondamentale dans de bons paramètres.`, r`D'après le Theorema Egregium, $C$ et $P$ ont la même courbure de Gauss et la même courbure moyenne.`, r`Comme $H = 0$ pour le plan, $H = 0$ pour le cylindre.`],
f: 3, p: r`Le Theorema Egregium concerne la courbure de Gauss $K$, pas la courbure moyenne $H$.`, c: r`On a bien $K = 0$ pour les deux surfaces. Mais les courbures principales du cylindre sont $0$ et $\pm\dfrac{1}{R}$, donc $|H| = \dfrac{1}{2R}$.`,
i: r`Quelles sont les courbures principales d'un cylindre ?`, i2: r`Que conserve exactement une isométrie locale ?` },
{ intro: r`Un étudiant étudie un tore $T$ de $\mathbb{R}^3$, avec le théorème de Gauss-Bonnet.`,
l: [r`Le genre du tore est $1$, donc $\chi(T) = 2 - 2 \times 1 = 0$.`, r`D'après Gauss-Bonnet, $\displaystyle\iint_T K\,dA = 2\pi\chi(T) = 0$.`, r`L'intégrale de $K$ est nulle, donc $K = 0$ en tout point de $T$.`],
f: 3, p: r`Une intégrale nulle n'entraîne une fonction nulle que si la fonction, continue, est de **signe constant**.`, c: r`Sur un tore de $\mathbb{R}^3$, $K > 0$ du côté extérieur et $K < 0$ du côté intérieur. Les deux contributions se compensent.`,
i: r`À quoi ressemble la surface d'une bouée près d'un point du trou central ?`, i2: r`Si l'intégrale d'une fonction est nulle, la fonction est-elle nulle ? Pense à $\sin$ sur $[0 ; 2\pi]$.` },
{ intro: r`Un étudiant calcule les courbures de la sphère de rayon $R$, avec la normale intérieure.`,
l: [r`La normale intérieure en $p$ est $n(p) = -\dfrac{p}{R}$, donc $W_p = -dn_p = \dfrac{1}{R}\text{Id}$.`, r`Les deux courbures principales sont égales à $\dfrac{1}{R}$.`, r`La courbure de Gauss est leur somme : $K = \dfrac{2}{R}$.`, r`$K$ est donc constante sur la sphère.`],
f: 3, p: r`La courbure de Gauss est le **produit** des courbures principales, c'est-à-dire le déterminant de $W_p$.`, c: r`$K = \dfrac{1}{R} \times \dfrac{1}{R} = \dfrac{1}{R^2}$. La demi-somme donne la courbure moyenne $H = \dfrac{1}{R}$.`,
i: r`Compare le résultat avec le théorème de Gauss-Bonnet : $\displaystyle\iint K\,dA$ doit valoir $4\pi$.`, i2: r`$K$ et $H$ sont le déterminant et la demi-trace de $W_p$.` }
];
const erreurGdf = () => erreur('sous-variétés, formes et courbures', 'Contrôler l\'emploi d\'un théorème de géométrie', pick(GDF_ERREURS));
const courbureRevolution = () => {
let c, u, g, g2; do { c = [rnd(0, 2), rnd(0, 3), rnd(-3, 5), rnd(1, 6)]; u = rnd(1, 3); g = c[0] * u ** 3 + c[1] * u * u + c[2] * u + c[3]; g2 = 6 * c[0] * u + 2 * c[1]; } while ((!c[0] && !c[1]) || g < 1 || g > 40 || [0.1, 0.5, 1, 1.5, 2, 2.5, 3, 4].some((x) => c[0] * x ** 3 + c[1] * x * x + c[2] * x + c[3] <= 0));
const P = poly(c, 'u'), d1 = poly([3 * c[0], 2 * c[1], c[2]], 'u'), d2 = poly([6 * c[0], 2 * c[1]], 'u');
return exo({
title: 'Courbure calculée avec la première forme seulement', skill: 'Appliquer le Theorema Egregium',
statement: r`Une nappe a pour première forme fondamentale $\mathrm{I} = du^2 + g(u)^2\,dv^2$, avec $g(u) = ${P}$ et $u > 0$.

**Calculer sa courbure de Gauss aux points où $u = ${u}$.**`,
answer: qa(-g2, g), placeholder: 'Une fraction',
hint1: r`Ici, $E = 1$, $F = 0$ et $G = g(u)^2$. La formule du cours quand $F = 0$ se simplifie beaucoup.`, hint2: r`Avec $\sqrt{EG} = g$ et $G_u = 2gg'$, montre que $K = -\dfrac{g''(u)}{g(u)}$.`,
solution: r`$g$ est strictement positive. Avec $E = 1$, $F = 0$ et $G = g^2$, on a $D = \sqrt{EG} = g$, $E_v = 0$ et $G_u = 2gg'$. Donc

$K = -\dfrac{1}{2g}\left(\dfrac{2gg'}{g}\right)' = -\dfrac{(2g')'}{2g} = -\dfrac{g''}{g}$.

Ici, $g'(u) = ${d1}$ et $g''(u) = ${d2}$. En $u = ${u}$, $g(${u}) = ${g}$ et $g''(${u}) = ${g2}$, donc $K = ${ff(-g2, g)}$.

**Contrôle de la formule.** Avec $g(u) = u$, on trouve $K = 0$ : c'est le plan en coordonnées polaires. Avec $g(u) = \sin u$, on trouve $K = 1$ : c'est la sphère de rayon $1$.`
});
};
const courbureGraphe = () => {
let a, b, c, x, y, d, p, q, D, h; do { a = rnd(-3, 3); b = rnd(-4, 4); c = rnd(-3, 3); d = rnd(-3, 3); x = rnd(-2, 2); y = rnd(-2, 2); p = 2 * a * x + b * y + d; q = b * x + 2 * c * y; D = 1 + p * p + q * q; h = 4 * a * c - b * b; } while (!h || (!p && !q) || D > 21 || (!a && !c));
const R = [h, D * D];
return exo({
title: 'Courbure de Gauss en un point non critique', skill: 'Calculer la courbure d\'un graphe',
statement: r`Soit $S$ la surface $z = f(x, y)$ avec $f(x, y) = ${lin([a, b, c, d], ['x^2', 'xy', 'y^2', 'x'])}$.

**Calculer sa courbure de Gauss au-dessus du point $(x ; y) = ${vec([x, y])}$.**`,
answer: qa(...R), placeholder: 'Une fraction',
hint1: r`Calcule d'abord $f_x$ et $f_y$ au point donné : le point est-il critique ?`, hint2: r`$K = \dfrac{f_{xx}f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}$.`,
solution: r`**Dérivées premières.** $f_x = ${lin([2 * a, b, d], ['x', 'y', ''])}$ et $f_y = ${lin([b, 2 * c], ['x', 'y'])}$. Au point donné, $f_x = ${p}$ et $f_y = ${q}$ : le point n'est pas critique, et le dénominateur compte.

**Dérivées secondes.** $f_{xx} = ${2 * a}$, $f_{xy} = ${b}$ et $f_{yy} = ${2 * c}$, donc $f_{xx}f_{yy} - f_{xy}^2 = ${par(2 * a)} \times ${par(2 * c)} - ${par(b)}^2 = ${h}$.

**Résultat.** $1 + f_x^2 + f_y^2 = 1 + ${[p, q].filter(Boolean).map((v) => `${par(v)}^2`).join(' + ')} = ${D}$, donc $K = \dfrac{${h}}{${D}^2} = ${ff(...R)}$.

Le signe de $K$ est celui du déterminant hessien : la surface ressemble à ${h > 0 ? 'un bol' : 'une selle de cheval'} près de ce point.`
});
};
const produitMaximal = () => {
const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 5), k = rnd(1, 4), S = 3 * k, R = [k ** 3, a * b * c];
return exo({
title: 'Maximum d\'un produit sous contrainte', skill: 'Mener une recherche d\'extremum lié du début à la fin',
statement: r`Sur l'ensemble $T$ des $(x ; y ; z)$ tels que $x \ge 0$, $y \ge 0$, $z \ge 0$ et $${lin([a, b, c], ['x', 'y', 'z'])} = ${S}$, soit $F(x, y, z) = xyz$.

**Quel est le maximum de $F$ sur $T$ ?**`,
answer: qa(...R), placeholder: 'Un nombre',
hint1: r`Pourquoi le maximum existe-t-il, et pourquoi n'est-il pas atteint sur le bord de $T$ ? Écris ensuite la condition de Lagrange.`, hint2: r`$(yz ; xz ; xy) = \lambda${vec([a, b, c])}$. Multiplie la première égalité par $x$, la deuxième par $y$, la troisième par $z$.`,
solution: r`**Existence.** $T$ est un triangle fermé et borné de $\mathbb{R}^3$, donc compact. $F$ est continue : elle atteint son maximum. Il est strictement positif, donc il n'est pas atteint sur le bord de $T$, où l'une des coordonnées est nulle.

**Lagrange.** Le gradient de la contrainte est $${vec([a, b, c])} \neq 0$. Au maximum, $yz = ${a === 1 ? '' : a}\lambda$, $xz = ${b === 1 ? '' : b}\lambda$ et $xy = ${c === 1 ? '' : c}\lambda$. On multiplie par $x$, $y$ et $z$ : $xyz = \lambda \times ${lin([a], ['x'])} = \lambda \times ${lin([b], ['y'])} = \lambda \times ${lin([c], ['z'])}$.

Comme $xyz \neq 0$, $\lambda \neq 0$, et donc $${lin([a], ['x'])} = ${lin([b], ['y'])} = ${lin([c], ['z'])}$. Leur somme est $${S}$ : chacun vaut $${k}$.

**Résultat.** $x = ${ff(k, a)}$, $y = ${ff(k, b)}$, $z = ${ff(k, c)}$, et le maximum est $xyz = ${ff(...R)}$. C'est le seul candidat, et le maximum existe : c'est bien lui.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-GDF'(tier) {
return tire(tier, {
1: [formeFermee, vecteursTangents, longueurHelice],
2: [droiteIntersection, integraleExacte, courburesKH, bordPolygone, genreTriangulation],
3: [valeursCritiques, extremaQuadratique, signeCourbure, courburesPrincipales, jugerGdf, manqueGdf, ordreGdfA, erreurGdf],
4: [courbureRevolution, courbureGraphe, produitMaximal, ordreGdfB]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-GDF"] = "5b0c22";
