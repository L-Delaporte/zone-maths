// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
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
const divi = (a, b) => sim(a[0] * b[1], a[1] * b[0]);
const val = (a) => a[0] / a[1];
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const fq = (a) => ff(a[0], a[1]);
const rq = (a) => qa(a[0], a[1]);
const pf = (a) => (a[0] < 0 ? `- ${ff(-a[0], a[1])}` : `+ ${fq(a)}`);
const parf = (a) => (a[0] < 0 ? r`\left(${fq(a)}\right)` : fq(a));
const cf = (a) => (a[1] === 1 ? co(a[0]) : fq(a));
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
const domaine = (S, label, extra = null) => {
const xs = S.map((p) => p[0]), ys = S.map((p) => p[1]), P = plan(Math.min(0, ...xs) - 1, Math.max(0, ...xs) + 1, Math.min(0, ...ys) - 1, Math.max(0, ...ys) + 1, 34), M = S.map(([x, y]) => [P.X(x), P.Y(y)]);
return svg(P.w, P.h, label, P.body + aire(M) + trace(M.concat([M[0]])) + M.map(([x, y]) => dot(x, y, BLUE)).join('') + (extra ? extra(P) : ''));
};
const mono = (c, x, i, y, j) => lin([c], [pui(x, i) + pui(y, j)]);
const mulBornes = () => {
const v = rnd(0, 1), a = rnd(3, 5); let l0, l1, u0, u1, x0;
do { l0 = rnd(-2, 2); l1 = rnd(-2, 2); u0 = rnd(l0, 5); u1 = rnd(l1, 5); } while (u0 - l0 + u1 - l1 < 4 || (l0 === l1 && u0 === u1));
x0 = rnd(1, a - 1);
const at = (p, q) => sim(p * a + (q - p) * x0, a), lo = at(l0, l1), hi = at(u0, u1);
let S = [[0, l0], [a, l1], [a, u1], [0, u0]].filter((p, i, t) => t.findIndex((s) => s[0] === p[0] && s[1] === p[1]) === i); if (v) S = S.map(([x, y]) => [y, x]);
const [f, g] = v ? ['y', 'x'] : ['x', 'y'];
const fig = domaine(S, `Domaine D colorié : polygone de sommets ${S.map(vec).join(', ')}.`, (P) => (v ? L(P.X(val(lo)), P.Y(x0), P.X(val(hi)), P.Y(x0), { c: RED, w: 3 }) : L(P.X(x0), P.Y(val(lo)), P.X(x0), P.Y(val(hi)), { c: RED, w: 3 })));
return exo({
title: 'Lire les bornes d\'une intégrale double', skill: 'Décrire un domaine par tranches à partir d\'une figure',
statement: r`Voici un domaine $D$ du plan. On veut écrire $\iint_D f(x, y)\, dx\, dy$ en intégrant d'abord par rapport à $${g}$, à $${f}$ fixé.${fig}**Pour $${f} = ${x0}$ (segment rouge), entre quelles valeurs varie $${g}$ ?**

*Écrire le couple (plus petite valeur ; plus grande valeur).*`,
answer: rep([rq(lo), rq(hi)]), placeholder: 'Ex. : (1/2 ; 3)',
hint1: v ? 'À $y$ fixé, on parcourt une ligne horizontale : cherche où elle entre dans $D$ et où elle en sort.' : 'À $x$ fixé, on parcourt une ligne verticale : cherche où elle entre dans $D$ et où elle en sort.', hint2: r`Écris l'équation des deux côtés traversés, sous la forme $${g} = \alpha ${f} + \beta$, à partir de deux sommets.`,
solution: r`Les deux côtés traversés ont pour équations $${g} = ${cote(l0, l1, a, f)}$ et $${g} = ${cote(u0, u1, a, f)}$ (on les trouve avec les sommets situés en $${f} = 0$ et $${f} = ${a}$).

Pour $${f} = ${x0}$, $${g}$ va donc de $${fq(lo)}$ à $${fq(hi)}$.

En général, pour $0 \le ${f} \le ${a}$ :
$$\iint_D f = \int_0^{${a}} \left(\int_{${cote(l0, l1, a, f)}}^{${cote(u0, u1, a, f)}} f(x, y)\, d${g}\right) d${f}.$$`
});
};
const cote = (p, q, a, x) => { const m = sim(q - p, a); return m[0] ? `${cf(m)}${x}${p ? ` ${pm(p)}` : ''}` : `${p}`; };
const mulSecteur = () => {
const r1 = rnd(0, 3), r2 = r1 + rnd(1, 3), [n, d, cond, th] = pick([[1, 4, r`0 \le y \le x`, r`0 \le \theta \le \frac{\pi}{4}`], [1, 2, r`x \ge 0 \text{ et } y \ge 0`, r`0 \le \theta \le \frac{\pi}{2}`], [1, 1, r`y \ge 0`, r`0 \le \theta \le \pi`], [1, 4, r`0 \le x \le y`, r`\frac{\pi}{4} \le \theta \le \frac{\pi}{2}`], [1, 2, r`y \ge |x|`, r`\frac{\pi}{4} \le \theta \le \frac{3\pi}{4}`], [3, 4, r`y \ge 0 \text{ et } y \ge -x`, r`0 \le \theta \le \frac{3\pi}{4}`]]);
const c = sim((r2 * r2 - r1 * r1) * n, 2 * d);
return exo({
title: 'Aire d\'un secteur de couronne', skill: 'Traduire un domaine en coordonnées polaires',
statement: r`Soit $D$ l'ensemble des points $(x, y)$ tels que $${r1 ? `${r1 * r1} \\le ` : ''}x^2 + y^2 \le ${r2 * r2}$ et $${cond}$. L'aire de $D$ s'écrit $c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Fais un dessin, puis écris les conditions sur $r$ et sur $\theta$.`, hint2: r`$dx\, dy = r\, dr\, d\theta$, avec $${r1} \le r \le ${r2}$. Quel est l'angle total balayé ?`,
solution: r`En polaires, $D$ correspond à $${r1} \le r \le ${r2}$ et $${th}$ : l'angle total vaut $${pis([n, d])}$.

$$\text{Aire}(D) = \iint_D dx\, dy = ${pis([n, d])} \times \int_{${r1}}^{${r2}} r\, dr = ${pis([n, d])} \times ${ff(r2 * r2 - r1 * r1, 2)} = ${pis(c)}.$$

**Contrôle.** C'est la fraction $${ff(n, 2 * d)}$ de l'aire ${r1 ? 'de la couronne' : 'du disque'}, qui vaut $${r2 * r2 - r1 * r1 === 1 ? '' : r2 * r2 - r1 * r1}\pi$.`
});
};
const mulPave = () => {
const a = rnd(1, 3), b = rnd(1, 3), c = rnd(1, 3), k = rnd(1, 6), i = rnd(1, 2), j = rnd(1, 2), m = rnd(-4, 6, [0]), A = sim(k * a ** (i + 1) * b ** (j + 1) * c, (i + 1) * (j + 1)), B = sim(m * a * b * c * c, 2), I = plus(A, B);
return exo({
title: 'Intégrale triple sur un pavé', skill: 'Appliquer le théorème de Fubini en dimension 3',
statement: r`Soit $P = [0 ; ${a}] \times [0 ; ${b}] \times [0 ; ${c}]$. **Calculer** $I = \iiint_P (${mono(k, 'x', i, 'y', j)} ${m < 0 ? '-' : '+'} ${co(Math.abs(m))}z)\, dx\, dy\, dz$.`,
answer: rq(I), placeholder: 'Entier ou fraction',
hint1: 'Sépare la somme en deux intégrales. Dans chacune, la fonction est un produit de fonctions d\'une seule variable.', hint2: r`N'oublie pas les variables absentes : $\int_0^{${c}} dz = ${c}$ pour le premier terme, et $${a} \times ${b}$ pour le second.`,
solution: r`**Premier terme.** $${k > 1 ? `${k} \\times ` : ''}\int_0^{${a}} ${pui('x', i)}\, dx \times \int_0^{${b}} ${pui('y', j)}\, dy \times \int_0^{${c}} dz = ${k > 1 ? `${k} \\times ` : ''}${ff(a ** (i + 1), i + 1)} \times ${ff(b ** (j + 1), j + 1)} \times ${c} = ${fq(A)}$.

**Second terme.** $${m} \times ${a} \times ${b} \times \int_0^{${c}} z\, dz = ${m * a * b} \times ${ff(c * c, 2)} = ${fq(B)}$.

Donc $I = ${fq(A)} ${pf(B)} = ${fq(I)}$.`
});
};
const mulInverser = () => {
const a = rnd(1, 4), p = pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3]]), z = rnd(0, 1), A = p[1] > 1 ? a * p[1] : a, B = A * p[0] / p[1]; if (A > 6 || B > 6) return mulInverser();
const q = sim(p[1], p[0]), S = z ? [[0, 0], [A, B], [0, B]] : [[0, 0], [A, 0], [A, B]], fig = domaine(S, `Domaine D colorié : triangle de sommets ${S.map(vec).join(', ')}.`), lig = `${cf(p)}x`;
return exo({
title: 'Nouvelles bornes après inversion', skill: 'Échanger l\'ordre d\'intégration en s\'aidant d\'un dessin',
statement: r`On considère
$$I = \int_{0}^{${A}} \left(\int_{${z ? lig : 0}}^{${z ? B : lig}} f(x, y)\, dy\right) dx,$$
intégrale de $f$ sur le domaine $D$ de la figure.${fig}En échangeant l'ordre, on peut écrire $\displaystyle I = \int_{0}^{B} \left(\int_{${z ? '0' : 'my'}}^{${z ? 'my' : 'M'}} f(x, y)\, dx\right) dy$.

**Donner ${z ? 'le couple $(B ; m)$' : 'le triplet $(B ; m ; M)$'}.**`,
answer: rep(z ? [B, rq(q)] : [B, rq(q), A]), placeholder: z ? 'Ex. : (4 ; 1/2)' : 'Ex. : (4 ; 1/2 ; 2)',
hint1: r`Fixe $y$ et parcours une ligne horizontale de gauche à droite : où entre-t-elle dans le triangle, où en sort-elle ?`, hint2: r`La droite oblique a pour équation $y = ${lig}$. Exprime $x$ en fonction de $y$.`,
solution: r`Le domaine est $D = \{(x, y) : 0 \le x \le ${A},\ ${z ? `${lig} \\le y \\le ${B}` : `0 \\le y \\le ${lig}`}\}$.

**Bornes en $y$.** Sur la figure, $y$ varie de $0$ à $${B}$ : $B = ${B}$.

**Bornes en $x$.** Pour $y$ fixé, la droite oblique donne $x = ${cf(q)}y$. ${z ? r`On va de l'axe vertical ($x = 0$) à la droite : $0 \le x \le ${cf(q)}y$.` : r`On va de la droite au côté vertical $x = ${A}$ : $${cf(q)}y \le x \le ${A}$.`}

Donc ${z ? `$(B ; m) = (${B} ; ${fq(q)})$` : `$(B ; m ; M) = (${B} ; ${fq(q)} ; ${A})$`}. Les bornes extérieures sont toujours des constantes.`
});
};
const mulTriangle = () => {
let S, D; do { S = [[rnd(-2, 3), rnd(-1, 3)], [rnd(-2, 4), rnd(-1, 4)], [rnd(-2, 4), rnd(-1, 4)]]; if (rnd(0, 1)) S[1][0] = S[0][0]; else S[1][1] = S[0][1]; D = Math.abs((S[1][0] - S[0][0]) * (S[2][1] - S[0][1]) - (S[2][0] - S[0][0]) * (S[1][1] - S[0][1])); } while (D < 3 || D > 16);
const a = rnd(-3, 4), b = rnd(-3, 4, [0]), c = rnd(-4, 6), sx = S[0][0] + S[1][0] + S[2][0], sy = S[0][1] + S[1][1] + S[2][1], m = sim(a * sx + b * sy + 3 * c, 3), I = fois([D, 2], m);
if (!a && !c) return mulTriangle();
return exo({
title: 'Intégrale sur un triangle lu sur une figure', skill: 'Calculer une intégrale double sur un triangle',
statement: r`Le triangle $T$ colorié a ses sommets sur le quadrillage.${domaine(S, `Triangle T colorié, de sommets ${S.map(vec).join(', ')}.`)}**Calculer $\iint_T (${lin([a, b, c], ['x', 'y', ''])})\, dx\, dy$.**`,
answer: rq(I), placeholder: 'Entier ou fraction',
hint1: r`La fonction est affine : son intégrale est l'aire de $T$ multipliée par sa valeur au centre de gravité.`, hint2: r`Les coordonnées du centre de gravité sont les moyennes de celles des sommets. L'aire est la moitié de base × hauteur.`,
solution: r`**Lecture.** Les sommets sont $${S.map((s) => `(${s[0]} ; ${s[1]})`).join('$, $')}$. L'aire vaut $${ff(D, 2)}$.

**Centre de gravité.** $G = \left(${fq(sim(sx, 3))} ; ${fq(sim(sy, 3))}\right)$, et la fonction y vaut $${fq(m)}$.

**Résultat.** $\iint_T = ${ff(D, 2)} \times ${parf(m)} = ${fq(I)}$.

Pourquoi ? Par linéarité, $\iint_T x\, dx\, dy = \text{Aire}(T) \times x_G$, et de même pour $y$. On peut aussi intégrer par tranches, mais le calcul est plus long.`
});
};
const mulTranches = () => {
const h = rnd(1, 4), a = rnd(1, 4), b = rnd(0, 3), c = rnd(0, 3), d = rnd(1, 4), z = rnd(0, 1);
const [s1, s2, q] = z ? [`${co(a)}(${h} - z)`, `${co(a)}(${h} - z) + ${d}`, [a * a * h * h + a * h * d, -2 * a * a * h - a * d, a * a]] : [lin([a, b], ['z', '']), lin([c, d], ['z', '']), [b * d, a * d + b * c, a * c]];
const V = plus(plus([q[0] * h, 1], sim(q[1] * h * h, 2)), sim(q[2] * h ** 3, 3));
return exo({
title: 'Volume par tranches horizontales', skill: 'Calculer un volume comme intégrale de l\'aire des sections',
statement: r`Un solide est compris entre les plans $z = 0$ et $z = ${h}$. À la hauteur $z$, sa section horizontale est un rectangle de côtés $${s1}$ et $${s2}$.

**Calculer son volume.**`,
answer: rq(V), placeholder: 'Entier ou fraction',
hint1: r`Quelle est l'aire $A(z)$ de la section à la hauteur $z$ ?`, hint2: r`Le volume est $\int_0^{${h}} A(z)\, dz$. Développe $A(z)$ avant d'intégrer.`,
solution: r`L'aire de la section est $A(z) = ${z ? s1 : `(${s1})`}(${s2}) = ${lin(q, ['', 'z', 'z^2'])}$.

D'après Fubini, on intègre d'abord sur $(x, y)$, à $z$ fixé, ce qui donne cette aire, puis sur $z$ :
$$V = \int_0^{${h}} \left(${lin(q, ['', 'z', 'z^2'])}\right) dz = ${fq(V)}.$$

**Contrôle.** Le volume doit être compris entre $${h}$ fois la plus petite section, soit $${h * Math.min(q[0], q[0] + q[1] * h + q[2] * h * h)}$, et $${h}$ fois la plus grande, soit $${h * Math.max(q[0], q[0] + q[1] * h + q[2] * h * h)}$.`
});
};
const mulSymetrie = () => {
const R = rnd(1, 4), a = rnd(1, 4), b = rnd(1, 4), z = rnd(0, 1), D = z ? r`le rectangle $[-${a} ; ${a}] \times [-${b} ; ${b}]$` : r`le disque de centre $(0, 0)$ et de rayon $${R}$`, k = rnd(2, 5), i = pick([1, 3]), j = pick([0, 2]);
return reperer({
titre: 'Repérer les intégrales nulles par symétrie', competence: 'Utiliser les symétries d\'un domaine',
sujet: r`$D$ est ${D}. Quelles fonctions ont une intégrale **nulle** sur $D$ ?`,
indice: r`$D$ ne change pas quand on remplace $x$ par $-x$, ou $y$ par $-y$. Que devient la fonction ?`, indice2: r`Si $f(-x, y) = -f(x, y)$, ou si $f(x, -y) = -f(x, y)$, les contributions se compensent deux à deux.`
}, [
[r`$f(x, y) = ${mono(1, 'x', i, 'y', j)}$`, r`Elle est impaire en $x$ et $D$ est symétrique : l'intégrale est nulle.`],
[r`$f(x, y) = ${k}xy$`, r`Elle est impaire en $x$ (et aussi en $y$) : l'intégrale est nulle.`],
[r`$f(x, y) = \sin(y)\,e^{x}$`, r`Elle est impaire en $y$ : l'intégrale est nulle.`],
[r`$f(x, y) = \frac{y}{x^2 + y^2 + ${k}}$`, r`Elle est impaire en $y$ : l'intégrale est nulle.`]
], [
[r`$f(x, y) = ${k}x^2$`, r`Elle est positive et non nulle : son intégrale est strictement positive.`],
[r`$f(x, y) = x + ${k}$`, r`Le terme $x$ a une intégrale nulle, mais la constante $${k}$ donne $${k}$ fois l'aire de $D$.`],
[r`$f(x, y) = |x|$`, r`Elle est paire en $x$ et positive : son intégrale est strictement positive.`],
[r`$f(x, y) = (x + y)^2$`, r`Elle est positive et non nulle. En développant, seul le terme $2xy$ a une intégrale nulle.`],
[r`$f(x, y) = x\sin(x)$`, r`Le produit de deux fonctions impaires en $x$ est **pair** : rien ne se compense. Sur chaque tranche horizontale $[-c ; c]$, on trouve $2\big(\sin(c) - c\cos(c)\big)$, strictement positif ici car $0 < c \le 4$.`]
]);
};
const mulPolaires = () => {
const r1 = rnd(0, 2), r2 = r1 + rnd(1, 2), k = rnd(1, 6), z = rnd(0, 3);
const [f, g, n, tr, ti] = [['xy', r`r^2\cos(\theta)\sin(\theta)`, 3, [1, 2], r`\cos(\theta)\sin(\theta)`], ['x', r`r\cos(\theta)`, 2, [1, 1], r`\cos(\theta)`], [r`\frac{xy}{x^2 + y^2}`, r`\cos(\theta)\sin(\theta)`, 1, [1, 2], r`\cos(\theta)\sin(\theta)`], [r`\frac{y}{\sqrt{x^2 + y^2}}`, r`\sin(\theta)`, 1, [1, 1], r`\sin(\theta)`]][z];
const rad = sim(r2 ** (n + 1) - r1 ** (n + 1), n + 1), I = fois([k, 1], fois(rad, tr));
return exo({
title: 'Quart de couronne en polaires', skill: 'Choisir les coordonnées polaires et séparer les variables',
statement: r`Soit $D = \{(x, y) : x > 0,\ y > 0,\ ${r1 ? `${r1 * r1} \\le` : '0 <'} x^2 + y^2 \le ${r2 * r2}\}$. **Calculer** $I = \iint_D ${k > 1 ? (z > 1 ? f.replace(r`\frac{`, r`\frac{${k}`) : k + f) : f}\, dx\, dy$.`,
answer: rq(I), placeholder: 'Entier ou fraction',
hint1: r`Écris $D$ et la fonction avec $r$ et $\theta$. N'oublie pas le facteur $r$ de $dx\, dy$.`, hint2: r`L'intégrale se sépare : $\int_0^{\pi/2} ${ti}\, d\theta \times \int_{${r1}}^{${r2}} ${k > 1 ? k : ''}${pui('r', n)}\, dr$.`,
solution: r`**Domaine.** $${r1} ${r1 ? r`\le` : '<'} r \le ${r2}$ et $0 < \theta < \frac{\pi}{2}$.

**Fonction.** Elle s'écrit $${k > 1 ? k + r`\,` : ''}${g}$, et $dx\, dy = r\, dr\, d\theta$.

**Calcul.** $\int_0^{\pi/2} ${ti}\, d\theta = ${fq(tr)}$ et $\int_{${r1}}^{${r2}} ${pui('r', n)}\, dr = ${fq(rad)}$. Donc
$$I = ${k > 1 ? r`${k} \times ` : ''}${fq(tr)} \times ${fq(rad)} = ${fq(I)}.$$`
});
};
const mulCylindre = () => {
const h = rnd(1, 4), R = rnd(1, 3), k = rnd(1, 6), z = rnd(0, 3);
const [D, f, c, calc] = [
[r`x^2 + y^2 \le z^2 \text{ et } 0 \le z \le ${h}`, 'z', sim(k * h ** 4, 4), r`\int_0^{${h}} z \times \left(2\pi\int_0^{z} r\, dr\right) dz = \int_0^{${h}} \pi z^3\, dz = ${pis(sim(h ** 4, 4))}`],
[r`x^2 + y^2 \le z^2 \text{ et } 0 \le z \le ${h}`, 'x^2 + y^2', sim(k * h ** 5, 10), r`\int_0^{${h}} \left(2\pi\int_0^{z} r^3\, dr\right) dz = \int_0^{${h}} \frac{\pi z^4}{2}\, dz = ${pis(sim(h ** 5, 10))}`],
[r`x^2 + y^2 \le ${R * R} \text{ et } 0 \le z \le ${h}`, 'x^2 + y^2', sim(k * h * R ** 4, 2), r`${h > 1 ? r`${h} \times ` : ''}2\pi\int_0^{${R}} r^3\, dr = ${pis(sim(h * R ** 4, 2))}`],
[r`x^2 + y^2 \le z \le ${h}`, '1', sim(k * h * h, 2), r`\int_0^{${h}} \pi(\sqrt{z})^2\, dz = \pi\int_0^{${h}} z\, dz = ${pis(sim(h * h, 2))}`]
][z], F = k === 1 ? (f.length > 3 ? `(${f})` : f) : f === '1' ? `${k}` : f === 'z' ? `${k}z` : `${k}(${f})`;
return exo({
title: 'Intégrale triple en coordonnées cylindriques', skill: 'Décrire un solide de révolution en cylindriques',
statement: r`Soit $V$ l'ensemble des points $(x, y, z)$ tels que $${D}$. On écrit $\iiint_V ${F}\, dx\, dy\, dz = c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Pour $z$ fixé, quelle est la section de $V$ ? Avec quel rayon ?`, hint2: r`$dx\, dy\, dz = r\, dr\, d\theta\, dz$ et $x^2 + y^2 = r^2$. Intègre d'abord sur la section, puis sur $z$.`,
solution: r`Pour $z$ fixé, la section est un disque de rayon $${z === 2 ? R : z === 3 ? r`\sqrt{z}` : 'z'}$. En cylindriques, $dx\, dy\, dz = r\, dr\, d\theta\, dz$. Sans le facteur constant, l'intégrale vaut
$$${calc}.$$

${k > 1 ? `On multiplie par $${k}$ : ` : 'Donc '}$c = ${fq(c)}$.`
});
};
const mulDecentre = () => {
const a = rnd(-3, 4), b = rnd(-3, 4), R = rnd(1, 4), z = rnd(0, 1); if (!a && !b) return mulDecentre();
const c0 = a * a + b * b - R * R, eq = `${lin([1, 1, -2 * a, -2 * b, c0], ['x^2', 'y^2', 'x', 'y', ''])} \\le 0`, u = rnd(-3, 4), v = rnd(-3, 4), w = rnd(-5, 6), m = u * a + v * b + w; if (!z && (!m || (!u && !v))) return mulDecentre();
const c = z ? sim(R ** 4 + 2 * R * R * (a * a + b * b), 2) : [R * R * m, 1], X = a ? (r`${a} + r\cos(\theta)`) : r`r\cos(\theta)`, Y = b ? r`${b} + r\sin(\theta)` : r`r\sin(\theta)`;
return exo({
title: 'Disque décentré', skill: 'Centrer les coordonnées polaires au bon endroit',
statement: r`Soit $D = \{(x, y) : ${eq}\}$. On écrit $\iint_D (${z ? 'x^2 + y^2' : lin([u, v, w], ['x', 'y', ''])})\, dx\, dy = c\,\pi$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Mets l'inégalité sous la forme $(x - a)^2 + (y - b)^2 \le R^2$.`, hint2: r`$D$ est le disque de centre $(${a} ; ${b})$ et de rayon $${R}$. Pose $x = ${X}$ et $y = ${Y}$.`,
solution: r`**Domaine.** En complétant les carrés, on trouve le disque de centre $(${a} ; ${b})$ et de rayon $${R}$.

**Changement de variables.** $x = ${X}$, $y = ${Y}$, avec $0 \le r \le ${R}$ : le jacobien vaut toujours $r$.

**Calcul.** Les termes en $\cos(\theta)$ et en $\sin(\theta)$ ont une intégrale nulle sur un tour complet. ${z ? r`Il reste $r^2 + ${a * a + b * b}$ :
$$\iint_D = 2\pi\int_0^{${R}} (r^2 + ${a * a + b * b})\,r\, dr = 2\pi\left(${ff(R ** 4, 4)} + ${ff((a * a + b * b) * R * R, 2)}\right) = ${pis(c)}.$$` : r`Il reste la valeur au centre, $${m}$, multipliée par l'aire $${R > 1 ? R * R : ''}\pi$ : on trouve $${pis(c)}$.`}

Donc $c = ${fq(c)}$.`
});
};
const mulErreur = () => erreur('intégrale double', 'Contrôler le domaine, l\'élément d\'aire et l\'ordre d\'intégration', [
() => { const R = rnd(2, 6); return { i: r`Un étudiant calcule le volume $V$ compris entre le plan $z = 0$ et la surface $z = ${R * R} - x^2 - y^2$.`, k: 4, l: [
r`La surface est au-dessus du plan sur le disque $D$ de centre $(0, 0)$ et de rayon $${R}$.`, r`Donc $V = \iint_D (${R * R} - x^2 - y^2)\, dx\, dy$.`, r`En polaires, $V = 2\pi\int_0^{${R}} (${R * R} - r^2)\,r\, dr$.`, r`Or $\int_0^{${R}} (${R * R} - r^2)\,r\, dr = ${R * R} \times ${ff(R * R, 2)} - ${ff(R ** 3, 3)}$.`, r`On obtient $V = ${pis(sim(3 * R ** 4 - 2 * R ** 3, 3))}$.`],
p: r`Le second terme à intégrer est $r^2 \times r = r^3$, dont une primitive est $\frac{r^4}{4}$ et non $\frac{r^3}{3}$.`, c: r`$\int_0^{${R}} (${R * R}r - r^3)\, dr = ${ff(R ** 4, 2)} - ${ff(R ** 4, 4)} = ${ff(R ** 4, 4)}$, donc $V = ${pis(sim(R ** 4, 2))}$.` }; },
() => { const R = rnd(1, 6); return { i: r`Un étudiant calcule $I = \iint_D x\, dx\, dy$, où $D$ est le demi-disque $x^2 + y^2 \le ${R * R}$, $x \ge 0$.`, k: 3, l: [
r`On passe en polaires : $x = r\cos(\theta)$, $y = r\sin(\theta)$ et $dx\, dy = r\, dr\, d\theta$, avec $0 \le r \le ${R}$.`, r`Pour $r > 0$, la condition $x \ge 0$ s'écrit $\cos(\theta) \ge 0$.`, r`Le demi-disque est donc décrit par $0 \le \theta \le \pi$.`, r`On trouve $I = \int_0^{${R}} r^2\, dr \times \int_0^{\pi} \cos(\theta)\, d\theta = 0$.`],
p: r`$\cos(\theta) \ge 0$ correspond à $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$. L'intervalle $[0 ; \pi]$ décrit le demi-disque $y \ge 0$.`, c: r`$I = \int_0^{${R}} r^2\, dr \times \int_{-\pi/2}^{\pi/2} \cos(\theta)\, d\theta = ${ff(R ** 3, 3)} \times 2 = ${ff(2 * R ** 3, 3)}$, qui est bien strictement positif.` }; },
() => { const a = rnd(2, 6); return { i: r`Un étudiant calcule $I = \iint_T y\, dx\, dy$, où $T$ est le triangle $x \ge 0$, $y \ge 0$, $x + y \le ${a}$.`, k: 4, l: [
r`Sur $T$, $x$ varie de $0$ à $${a}$.`, r`Pour $x$ fixé, $y$ varie de $0$ à $${a} - x$.`, r`Donc $I = \int_0^{${a}} \left(\int_0^{${a} - x} y\, dy\right) dx = \int_0^{${a}} \frac{(${a} - x)^2}{2}\, dx$.`, r`Une primitive de $\frac{(${a} - x)^2}{2}$ est $\frac{(${a} - x)^3}{6}$.`, r`On obtient $I = 0 - ${ff(a ** 3, 6)} = -${ff(a ** 3, 6)}$.`],
p: r`En dérivant $\frac{(${a} - x)^3}{6}$, on trouve $-\frac{(${a} - x)^2}{2}$ : il manque le signe moins de la fonction intérieure.`, c: r`Une primitive est $-\frac{(${a} - x)^3}{6}$, donc $I = ${ff(a ** 3, 6)}$. Le signe négatif était impossible, car $y \ge 0$ sur $T$.` }; },
() => { const R = rnd(2, 5); return { i: r`Un étudiant calcule $I = \iint_D (x^2 + y^2)\, dx\, dy$, où $D$ est le disque de centre $(0, 0)$ et de rayon $${R}$.`, k: 2, l: [
r`En polaires, $D$ correspond à $0 \le r \le ${R}$ et $0 \le \theta \le 2\pi$.`, r`On remplace $x^2 + y^2$ par $r^2$ et $dx\, dy$ par $dr\, d\theta$.`, r`Donc $I = 2\pi\int_0^{${R}} r^2\, dr = ${pis(sim(2 * R ** 3, 3))}$.`],
p: r`L'élément d'aire est $dx\, dy = r\, dr\, d\theta$ : il manque le jacobien $r$.`, c: r`$I = 2\pi\int_0^{${R}} r^3\, dr = ${pis(sim(R ** 4, 2))}$.` }; },
() => { const a = rnd(2, 6); return { i: r`Un étudiant échange l'ordre d'intégration dans $I = \int_0^{${a}} \left(\int_0^x f(x, y)\, dy\right) dx$.`, k: 2, l: [
r`Le domaine est $0 \le y \le x \le ${a}$.`, r`On échange les deux intégrales : $I = \int_0^x \left(\int_0^{${a}} f(x, y)\, dx\right) dy$.`, r`On calcule d'abord l'intégrale en $x$, puis celle en $y$.`],
p: r`Les bornes de l'intégrale extérieure doivent être des **constantes** : $x$ n'a plus de sens à l'extérieur. Il faut redécrire le domaine.`, c: r`Pour $y$ fixé entre $0$ et $${a}$, $x$ varie de $y$ à $${a}$ : $I = \int_0^{${a}} \left(\int_y^{${a}} f(x, y)\, dx\right) dy$.` }; },
() => { const R = rnd(1, 4); return { i: r`Un étudiant calcule $I = \iint_D y\, dx\, dy$, où $D$ est le demi-disque $x^2 + y^2 \le ${R * R}$, $y \ge 0$.`, k: 3, l: [
r`La fonction $f(x, y) = y$ vérifie $f(x, -y) = -f(x, y)$.`, r`Le disque de rayon $${R}$ est symétrique par rapport à l'axe des abscisses.`, r`Donc, par symétrie, $I = 0$.`, r`La valeur moyenne de $y$ sur $D$ est donc $0$.`],
p: r`Il faut que le domaine d'intégration $D$ soit lui-même symétrique. Or le **demi**-disque ne l'est pas par rapport à l'axe des abscisses. D'ailleurs, $y \ge 0$ sur $D$ : $I$ est strictement positive.`, c: r`$I = \int_0^{\pi} \sin(\theta)\, d\theta \times \int_0^{${R}} r^2\, dr = 2 \times ${ff(R ** 3, 3)} = ${ff(2 * R ** 3, 3)}$.` }; },
() => { const a = 2 * rnd(1, 3); return { i: r`Un étudiant calcule $I = \iint_T xy\, dx\, dy$, où $T$ est le triangle $0 \le y \le x \le ${a}$.`, k: 2, l: [
r`La fonction est le produit d'une fonction de $x$ et d'une fonction de $y$.`, r`Donc $I = \left(\int_0^{${a}} x\, dx\right) \times \left(\int_0^{${a}} y\, dy\right)$.`, r`On trouve $I = ${a * a / 2} \times ${a * a / 2} = ${a ** 4 / 4}$.`],
p: r`On ne peut séparer que si le **domaine** est un rectangle. Ce produit est l'intégrale sur le carré $[0 ; ${a}]^2$.`, c: r`$I = \int_0^{${a}} x\left(\int_0^x y\, dy\right) dx = \int_0^{${a}} \frac{x^3}{2}\, dx = ${a ** 4 / 8}$.` }; },
() => { const a = rnd(1, 5), b = rnd(1, 5); return { i: r`Un étudiant calcule l'aire de $D = \{(x, y) : |x + y| \le ${a},\ |x - y| \le ${b}\}$.`, k: 3, l: [
r`On pose $u = x + y$ et $v = x - y$ : le domaine devient $|u| \le ${a}$, $|v| \le ${b}$.`, r`Le jacobien de $(x, y) \mapsto (u, v)$ vaut $-2$.`, r`On en déduit $dx\, dy = 2\, du\, dv$.`, r`L'aire vaut donc $2 \times ${2 * a} \times ${2 * b} = ${8 * a * b}$.`],
p: r`C'est l'inverse : $du\, dv = |-2|\, dx\, dy$, donc $dx\, dy = \frac{1}{2}\, du\, dv$.`, c: r`L'aire vaut $\frac{1}{2} \times ${2 * a} \times ${2 * b} = ${2 * a * b}$. On peut le contrôler : $D$ est un rectangle de côtés $${a === 1 ? '' : a}\sqrt{2}$ et $${b === 1 ? '' : b}\sqrt{2}$.` }; }
], 'Fais un dessin du domaine. Vérifie ensuite l\'élément d\'aire, les bornes et les symétries.', 'Estime le signe et l\'ordre de grandeur du résultat : une fonction positive ne peut pas avoir une intégrale nulle.');
const mulManque = () => manque([
{ s: r`$f$ est continue sur $[1 ; +\infty[^2$ et les deux intégrales itérées de $f$, « d'abord en $x$ » et « d'abord en $y$ », existent.`, c: r`Ces deux intégrales itérées sont égales.`, h: [r`$f$ est positive.`, r`$f$ est bornée.`, r`$f$ est de classe $\mathcal{C}^1$.`, r`$f(x, y)$ tend vers $0$ quand $x^2 + y^2 \to +\infty$.`],
f: [
r`$\frac{x^2 - y^2}{(x^2 + y^2)^2}$ est bornée sur $[1 ; +\infty[^2$, mais ses deux intégrales itérées sont opposées.`,
r`$\frac{x^2 - y^2}{(x^2 + y^2)^2}$ est de classe $\mathcal{C}^1$ sur $[1 ; +\infty[^2$, mais ses deux intégrales itérées sont opposées.`,
r`$\frac{x^2 - y^2}{(x^2 + y^2)^2}$ tend vers $0$ à l'infini, mais ses deux intégrales itérées sont opposées : les parties positives et négatives se compensent mal.`
],
p: r`C'est le théorème de Fubini-Tonelli : pour une fonction positive, l'ordre ne compte pas.

Contre-exemple pour les autres : $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$. Une primitive en $y$ est $\frac{y}{x^2 + y^2}$. En intégrant d'abord en $y$, on trouve $-\frac{\pi}{4}$ ; dans l'autre ordre, $\frac{\pi}{4}$.` },
{ s: r`$\varphi$ est de classe $\mathcal{C}^1$ sur un ouvert $U$ du plan et son jacobien ne s'annule pas.`, c: r`L'aire de $\varphi(U)$ vaut $\iint_U |\det J_\varphi|$.`, h: [r`$\varphi$ est injective.`, r`$U$ est borné.`, r`$U$ est connexe.`, r`$\det J_\varphi$ est positif.`],
f: [
r`Un ouvert borné peut recouvrir deux fois la même région : en coordonnées polaires, prends $\theta$ dans $]0 ; 4\pi[$.`,
r`Un ouvert d'un seul tenant peut recouvrir deux fois la même région : en coordonnées polaires, prends $\theta$ dans $]0 ; 4\pi[$.`,
r`Le signe du jacobien n'empêche pas de compter une région deux fois : en coordonnées polaires, il vaut $r > 0$, même si $\theta$ parcourt $]0 ; 4\pi[$.`
],
p: r`Il faut que chaque point de $\varphi(U)$ soit atteint une seule fois.

Contre-exemple pour les autres : $\varphi(r, \theta) = (r\cos(\theta), r\sin(\theta))$ sur $U = {]1 ; 2[} \times {]0 ; 4\pi[}$. La couronne est parcourue deux fois : l'intégrale donne $6\pi$ au lieu de $3\pi$.` },
{ s: r`$f$ est continue sur un disque $D$ et $\iint_D f = 0$.`, c: r`$f$ est nulle sur $D$.`, h: [r`$f$ est positive sur $D$.`, r`$f$ s'annule au centre de $D$.`, r`$f$ est de classe $\mathcal{C}^1$.`, r`$f$ est bornée.`],
f: [
r`$f(x, y) = x$ s'annule au centre du disque unité et son intégrale est nulle, sans être la fonction nulle.`,
r`$f(x, y) = x$ est de classe $\mathcal{C}^1$, et son intégrale sur le disque unité est nulle : les deux moitiés se compensent.`,
r`Une fonction continue sur un disque fermé est déjà bornée. $f(x, y) = x$ sur le disque unité montre que cela ne suffit pas.`
],
p: r`Si $f$ est positive et strictement positive en un point, elle l'est, par continuité, sur tout un petit disque : l'intégrale serait strictement positive.

Contre-exemple pour les autres : $f(x, y) = x$ sur le disque unité.` },
{ s: r`$f(x, y) = g(x)\,h(y)$, avec $g$ et $h$ continues, et $D$ est un domaine contenu dans $[a ; b] \times [c ; d]$.`, c: r`$\iint_D f = \int_a^b g(x)\, dx \times \int_c^d h(y)\, dy$.`, h: [r`$D = [a ; b] \times [c ; d]$.`, r`$D$ est convexe.`, r`$g$ et $h$ sont positives.`, r`$D$ touche les quatre côtés du rectangle.`],
f: [
r`Le triangle $0 \le y \le x \le 1$ est convexe, mais avec $g = h = 1$, l'aire vaut $\frac{1}{2}$ et le produit vaut $1$.`,
r`Le signe des fonctions ne change pas la forme du domaine : avec $g = h = 1$ sur le triangle $0 \le y \le x \le 1$, on trouve $\frac{1}{2}$ et $1$.`,
r`Le triangle $0 \le y \le x \le 1$ touche les quatre côtés du carré, mais son aire n'en est que la moitié.`
],
p: r`On ne sépare les variables que si les bornes de l'une ne dépendent pas de l'autre.

Contre-exemple pour les autres : $D$ est le triangle $0 \le y \le x \le 1$, contenu dans $[0 ; 1]^2$, avec $g = h = 1$. L'aire vaut $\frac{1}{2}$, et le produit vaut $1$.` }
], 'Quel théorème donne cette conclusion ? Fais un dessin du domaine pour tester les hypothèses.', 'Cherche une hypothèse sur le signe, sur la forme du domaine ou sur l\'injectivité. La régularité de la fonction suffit rarement.');
const mulJuger = () => juger({
titre: 'Intégrales multiples : juger des affirmations', competence: 'Connaître les règles de calcul et leurs limites',
sujet: r`$f$ est continue et $D$ est un domaine borné du plan, limité par des courbes simples.`,
vrai: [
propo(r`L'image de $D$ par $(x, y) \mapsto (2x, 3y)$ a une aire $6$ fois plus grande.`, true, r`Le jacobien est constant et vaut $2 \times 3 = 6$.`),
propo(r`Si $D$ est le disque unité, $\iint_D x^3y^2\, dx\, dy = 0$.`, true, r`La fonction est impaire en $x$ et le disque est symétrique.`),
propo(r`Une rotation ne change pas l'aire d'un domaine.`, true, r`Son jacobien vaut $\cos^2(\theta) + \sin^2(\theta) = 1$.`),
propo(r`Pour une fonction continue positive sur $[0 ; +\infty[^2$, on peut intégrer dans l'ordre que l'on veut, même si le résultat est infini.`, true, r`C'est le théorème de Fubini-Tonelli.`),
propo(r`Si $m \le f \le M$ sur $D$, alors $m\,\text{Aire}(D) \le \iint_D f \le M\,\text{Aire}(D)$.`, true, r`On intègre l'encadrement, et l'intégrale de la constante $1$ est l'aire de $D$.`)
],
faux: [
propo(r`En coordonnées polaires, $dx\, dy = dr\, d\theta$.`, false, r`Il manque le jacobien : $dx\, dy = r\, dr\, d\theta$.`),
propo(r`Si $u = x + y$ et $v = x - y$, alors $dx\, dy = du\, dv$.`, false, r`Le jacobien de $(x, y) \mapsto (u, v)$ vaut $-2$, donc $dx\, dy = \frac{1}{2}\, du\, dv$.`),
propo(r`Si $\iint_D f = 0$, alors $f$ est nulle sur $D$.`, false, r`Contre-exemple : $f(x, y) = x$ sur le disque unité.`),
propo(r`Quand on double le rayon d'une boule, son volume double.`, false, r`Le jacobien de $(x, y, z) \mapsto (2x, 2y, 2z)$ vaut $8$ : le volume est multiplié par $8$.`),
propo(r`Pour toutes fonctions continues, $\iint_D fg = \iint_D f \times \iint_D g$.`, false, r`Contre-exemple : $f = g = 1$ sur le disque unité. On trouve $\pi$ à gauche et $\pi^2$ à droite.`),
propo(r`Pour toute fonction $f$ continue, $\int_0^1 \left(\int_0^x f(x, y)\, dy\right) dx = \int_0^1 \left(\int_0^y f(x, y)\, dx\right) dy$.`, false, r`Les deux domaines sont des triangles différents : pour $f(x, y) = x$, on trouve $\frac{1}{3}$ et $\frac{1}{6}$. Le bon échange donne $\int_0^1 \left(\int_y^1 f(x, y)\, dx\right) dy$.`)
],
indice: r`Teste chaque affirmation avec $f = 1$ : l'intégrale devient une aire, que tu peux calculer autrement.`, indice2: r`Pour un changement de variables, calcule le jacobien et regarde dans quel sens il s'applique.`
});
const mulOrdre = () => pick([
() => preuve('valeur de l\'intégrale de Gauss', r`Soit $I = \int_0^{+\infty} e^{-x^2}\, dx$. On veut démontrer que $I = \frac{\sqrt{\pi}}{2}$.`, [
r`On écrit $I^2$ comme un produit de deux intégrales, avec deux noms de variables : $I^2 = \int_0^{+\infty} e^{-x^2}\, dx \times \int_0^{+\infty} e^{-y^2}\, dy$.`, r`La fonction étant positive, Fubini-Tonelli transforme ce produit en une intégrale double sur le quart de plan : $I^2 = \iint e^{-(x^2 + y^2)}\, dx\, dy$.`,
r`On passe en polaires dans cette intégrale double : $I^2 = \int_0^{\pi/2} \left(\int_0^{+\infty} e^{-r^2}\,r\, dr\right) d\theta$.`, r`Grâce au facteur $r$, l'intégrale intérieure se calcule : elle vaut $\left[-\frac{1}{2}e^{-r^2}\right]_0^{+\infty} = \frac{1}{2}$.`,
r`Donc $I^2 = \frac{\pi}{4}$. Comme $I > 0$, on conclut que $I = \frac{\sqrt{\pi}}{2}$.`
], r`$e^{-x^2}$ n'a pas de primitive usuelle. C'est le jacobien $r$ qui rend le calcul possible en dimension $2$.`),
() => preuve('volume de la boule par tranches', r`On veut démontrer que la boule de centre $O$ et de rayon $R$ a pour volume $\frac{4}{3}\pi R^3$.`, [
r`On coupe la boule $x^2 + y^2 + z^2 \le R^2$ par le plan horizontal de hauteur $z$, avec $-R \le z \le R$.`, r`Cette section est le disque $x^2 + y^2 \le R^2 - z^2$ : son rayon est $\sqrt{R^2 - z^2}$.`,
r`Son aire est donc $A(z) = \pi(R^2 - z^2)$.`, r`D'après Fubini, le volume est l'intégrale de ces aires : $V = \int_{-R}^{R} \pi(R^2 - z^2)\, dz$.`, r`On trouve $V = \pi\left(2R^3 - \frac{2R^3}{3}\right) = \frac{4}{3}\pi R^3$.`
], r`Intégrer l'aire des sections, c'est appliquer Fubini en commençant par deux variables.`),
() => preuve('une intégrale nulle par symétrie', r`Soit $D$ un domaine symétrique par rapport à l'axe des ordonnées et $f$ continue avec $f(-x, y) = -f(x, y)$. On veut démontrer que $I = \iint_D f = 0$.`, [
r`On fait le changement de variables $x = -u$, $y = v$.`, r`Son jacobien vaut $-1$, de valeur absolue $1$, et il transforme $D$ en lui-même, car $D$ est symétrique.`, r`La formule du changement de variables donne donc $I = \iint_D f(-u, v)\, du\, dv$.`,
r`Dans cette dernière intégrale, on remplace $f(-u, v)$ par $-f(u, v)$.`, r`On obtient $I = -I$, donc $2I = 0$ et $I = 0$.`
], r`Les deux hypothèses servent : la symétrie du domaine et l'imparité de la fonction.`),
() => preuve('intégrale d\'une fonction du rayon', r`Soit $g$ continue sur $[0 ; R]$ et $D$ le disque de centre $O$ et de rayon $R$. On veut démontrer que $\iint_D g\left(\sqrt{x^2 + y^2}\right) dx\, dy = 2\pi\int_0^R g(r)\,r\, dr$.`, [
r`On utilise l'application $\varphi(r, \theta) = (r\cos(\theta), r\sin(\theta))$ sur $]0 ; R[ \times {]0 ; 2\pi[}$.`, r`On vérifie d'abord qu'elle est injective et de classe $\mathcal{C}^1$. Son image est l'intérieur du disque, privé d'un rayon : la partie oubliée a une aire nulle.`,
r`On calcule ensuite le déterminant de sa matrice jacobienne : il vaut $r\cos^2(\theta) + r\sin^2(\theta) = r$.`, r`La formule du changement de variables donne alors $\int_0^{2\pi} \left(\int_0^R g(r)\,r\, dr\right) d\theta$.`,
r`L'intégrale intérieure ne dépend pas de $\theta$ : il reste à la multiplier par $2\pi$.`
], r`Avec $g = 1$, on retrouve l'aire $\pi R^2$ du disque.`)
])();
const mulTetraedre = () => {
const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 4), k = rnd(1, 12), z = rnd(0, 2), [u, n] = pick([['x', a], ['y', b], ['z', c]]), I = z === 2 ? sim(k * a * b * c * n * n, 60) : z === 1 ? sim(k * a * b * c * n, 24) : sim(k * a * b * c, 6);
const T = (v, m) => (m === 1 ? v : r`\frac{${v}}{${m}}`), F = z === 0 ? `${k}` : `${co(k)}${pui(u, z)}`, S = a * b * c / n;
return exo({
title: 'Intégrale triple sur un tétraèdre', skill: 'Calculer une intégrale triple par tranches parallèles à une face',
statement: r`Soit $T$ l'ensemble des points $(x, y, z)$ tels que $x \ge 0$, $y \ge 0$, $z \ge 0$ et $${T('x', a)} + ${T('y', b)} + ${T('z', c)} \le 1$. **Calculer** $I = \iiint_T ${F}\, dx\, dy\, dz$.`,
answer: rq(I), placeholder: 'Entier ou fraction',
hint1: z ? r`Fixe $${u}$ : la fonction est alors constante. Quelle est la section de $T$ ?` : r`Reconnais un solide simple dont le volume est connu, ou coupe-le par des plans parallèles à une face.`, hint2: r`Pour $${u}$ fixé, la section est un triangle rectangle d'aire $${ff(S, 2)}\left(1 - ${T(u, n)}\right)^2$.`,
solution: r`**Section.** Pour $${u}$ fixé dans $[0 ; ${n}]$, les deux autres variables décrivent un triangle rectangle, réduction de la face $${u} = 0$ dans le rapport $1 - ${T(u, n)}$. Son aire est $${ff(S, 2)}\left(1 - ${T(u, n)}\right)^2$.

**Fubini.** $\displaystyle I = \int_0^{${n}} ${z ? F : k} \times ${ff(S, 2)}\left(1 - ${T(u, n)}\right)^2 d${u}$. On pose ${n === 1 ? r`$s = ${u}$` : r`$${u} = ${n}s$`} :
$$I = ${fq(sim(k * S * n ** (z + 1), 2))}\int_0^1 ${z ? pui('s', z) : ''}(1 - s)^2\, ds = ${fq(sim(k * S * n ** (z + 1), 2))} \times ${ff(1, [3, 12, 30][z])} = ${fq(I)}.$$`
});
};
const mulHyperboles = () => {
const p = rnd(1, 3), q = p + rnd(1, 3), m = rnd(1, 3), n = m + rnd(1, 4), s = rnd(0, 2), k = rnd(1, 5), c = sim(k * (q ** (s + 1) - p ** (s + 1)), 2 * (s + 1)), f = s === 0 ? `${k}` : s === 1 ? `${co(k)}xy` : `${co(k)}(xy)^2`;
return exo({
title: 'Changement de variables non linéaire', skill: 'Choisir de nouvelles variables qui transforment le domaine en rectangle',
statement: r`Soit $D = \{(x, y) : x > 0,\ ${p} \le xy \le ${q},\ ${co(m)}x \le y \le ${n}x\}$. On écrit $I = \iint_D ${f}\, dx\, dy = c\,\ln\left(${ff(n, m)}\right)$.

**Que vaut $c$ ?**`,
answer: rq(c), placeholder: 'Entier ou fraction',
hint1: r`Quelles quantités sont encadrées par des constantes dans la définition de $D$ ? Prends-les comme nouvelles variables.`, hint2: r`Avec $u = xy$ et $v = \frac{y}{x}$, le jacobien de $(x, y) \mapsto (u, v)$ vaut $2v$, donc $dx\, dy = \frac{1}{2v}\, du\, dv$.`,
solution: r`**Nouvelles variables.** On pose $u = xy$ et $v = \frac{y}{x}$. $D$ devient le rectangle $${p} \le u \le ${q}$, $${m} \le v \le ${n}$. L'application est injective, car $x = \sqrt{\frac{u}{v}}$ et $y = \sqrt{uv}$.

**Jacobien.** $\det\begin{pmatrix} y & x \\ -\frac{y}{x^2} & \frac{1}{x} \end{pmatrix} = \frac{2y}{x} = 2v$, donc $dx\, dy = \frac{1}{2v}\, du\, dv$.

**Calcul.** Les variables se séparent :
$$I = \int_{${p}}^{${q}} ${s ? `${co(k)}${pui('u', s)}` : k}\, du \times \int_{${m}}^{${n}} \frac{1}{2v}\, dv = ${fq(sim(k * (q ** (s + 1) - p ** (s + 1)), s + 1))} \times \frac{1}{2}\ln\left(${ff(n, m)}\right).$$

Donc $c = ${fq(c)}$.`
});
};
const mulImpossible = () => {
const a = rnd(1, 3), p = pick([[1, 1], [2, 1], [3, 1], [1, 2], [1, 3]]), k = rnd(1, 6), A = a, c = sim(k * p[0], 2 * p[1]), B = fois(p, [A, 1]), q = [p[1], p[0]], w = rnd(0, 1);
const F = w ? r`\cos(x^2)` : 'e^{x^2}';
return exo({
title: 'Inverser l\'ordre pour rendre le calcul possible', skill: 'Échanger l\'ordre d\'intégration quand la primitive n\'est pas usuelle',
statement: r`On considère $\displaystyle I = \int_{0}^{${fq(B)}} \left(\int_{${cf(sim(...q))}y}^{${A === 1 ? '\\,1' : A}} ${co(k)}${F}\, dx\right) dy$. Elle s'écrit $I = ${w ? r`c\sin(m)` : r`c\left(e^{m} - 1\right)`}$, où $c$ est un rationnel et $m$ un entier.

**Donner le couple $(c ; m)$.**`,
answer: rep([rq(c), A * A]), placeholder: 'Ex. : (3/2 ; 4)',
hint1: r`$${F}$ n'a pas de primitive usuelle en $x$. Dessine le domaine et intègre d'abord par rapport à $y$.`, hint2: r`Le domaine est le triangle $0 \le x \le ${A}$, $0 \le y \le ${cf(p)}x$. L'intégrale en $y$ fait apparaître un facteur $x$.`,
solution: r`**Domaine.** Les conditions $0 \le y \le ${fq(B)}$ et $${cf(sim(...q))}y \le x \le ${A}$ décrivent le triangle $0 \le x \le ${A}$, $0 \le y \le ${cf(p)}x$.

**Inversion.** La fonction est continue sur ce triangle, donc
$$I = \int_0^{${A}} \left(\int_0^{${cf(p)}x} ${co(k)}${F}\, dy\right) dx = \int_0^{${A}} ${cf(sim(k * p[0], p[1]))}x\,${F}\, dx.$$

**Primitive.** Une primitive de $x\,${F}$ est $\frac{1}{2}${w ? r`\sin(x^2)` : 'e^{x^2}'}$. Donc $I = ${cf(c)}${w ? `\\sin(${A * A})` : `\\left(e^{${A * A}} - 1\\right)`}$ et $(c ; m) = \left(${fq(c)} ; ${A * A}\right)$.`
});
};
const mulConstante = () => {
const i = rnd(0, 2), j = rnd(0, 2), a = rnd(1, 3), z = rnd(0, 1), N = z ? sim(a ** (i + j + 2), (j + 1) * (i + j + 2)) : sim(a ** (i + j + 2), (i + 1) * (i + j + 2)), K = divi([1, 1], N), f = i + j ? pui('x', i) + pui('y', j) : '';
return exo({
title: 'Constante qui donne une intégrale égale à 1', skill: 'Normaliser une densité sur un triangle',
statement: r`Soit $T$ le triangle $${z ? `0 \\le y \\le x \\le ${a}` : `0 \\le x \\le y \\le ${a}`}$ et $K$ un réel tel que $\iint_T K${f ? r`\,` + f : ''}\, dx\, dy = 1$.

**Que vaut $K$ ?**`,
answer: rq(K), placeholder: 'Entier ou fraction',
hint1: r`Calcule d'abord l'intégrale sans $K$. Quelle variable intègres-tu en premier ?`, hint2: z ? r`Pour $x$ fixé dans $[0 ; ${a}]$, $y$ varie de $0$ à $x$.` : r`Pour $y$ fixé dans $[0 ; ${a}]$, $x$ varie de $0$ à $y$.`,
solution: r`On intègre d'abord en $${z ? 'y' : 'x'}$, de $0$ à $${z ? 'x' : 'y'}$ :
$$\iint_T ${f || '1'}\, dx\, dy = \int_0^{${a}} ${pui(z ? 'x' : 'y', z ? i : j) || ''}${(z ? i : j) ? r` \times ` : ''}${(z ? j : i) ? r`\frac{${pui(z ? 'x' : 'y', (z ? j : i) + 1)}}{${(z ? j : i) + 1}}` : z ? 'x' : 'y'}\, d${z ? 'x' : 'y'} = ${fq(N)}.$$

Donc $K = ${K[1] === 1 && N[0] === 1 ? K[0] : r`1 \div ${fq(N)} = ${fq(K)}`}$.

C'est le calcul à faire pour qu'une fonction positive soit la densité d'un couple de variables aléatoires.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-MUL'(tier) {
return tire(tier, {
1: [mulBornes, mulSecteur, mulPave],
2: [mulInverser, mulTriangle, mulTranches, mulSymetrie],
3: [mulPolaires, mulCylindre, mulDecentre, mulErreur, mulManque, mulJuger, mulOrdre],
4: [mulTetraedre, mulHyperboles, mulImpossible, mulConstante, mulOrdre]
});
}
});
const somme = (l) => l.reduce((a, b) => a + b, 0);
const dx = (l) => l.filter((t) => t[1]).map(([c, i, j]) => [c * i, i - 1, j]);
const dy = (l) => l.filter((t) => t[2]).map(([c, i, j]) => [c * j, i, j - 1]);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-MUL"] = "9b4ae3";
