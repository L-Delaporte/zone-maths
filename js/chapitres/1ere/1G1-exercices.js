// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_x1G1tour(tier) {
const k = this.randChoice([3, 4, 6, 8, 12]); let n;
do { n = this.randInt(1, k - 1); } while (this.gcd(n, k) !== 1 && Math.random() < 0.6);
const ans = this._xpi(this._Tq(2 * n, k));
const g = this.gcd(2 * n, k); const nu = (2 * n) / g; const de = k / g;
const tex = de === 1 ? (nu === 1 ? '\\pi' : `${nu}\\pi`) : `\\frac{${nu === 1 ? '' : nu}\\pi}{${de}}`;
const names = { 3: 'tiers', 4: 'quarts', 6: 'sixièmes', 8: 'huitièmes', 12: 'douzièmes' };
const one = { 3: 'tiers', 4: 'quart', 6: 'sixième', 8: 'huitième', 12: 'douzième' };
return this.makeExact('1G1', tier, 'Fraction de tour et radian',
'Associer un réel à un point du cercle trigonométrique',
`Sur le cercle trigonométrique, on part du point $I(1 ; 0)$ et on parcourt, dans le sens direct, ${n === 1 ? `un ${one[k]}` : `${n} ${names[k]}`} de tour. Quel réel de $[0 ; 2\\pi[$ est associé au point d'arrivée ?`,
ans,
'Un tour complet du cercle trigonométrique (de rayon 1) a pour longueur $2\\pi$.',
`Un ${one[k]} de tour correspond à un arc de longueur $\\frac{2\\pi}{${k}}${k === 3 ? '' : ` = ${this._TGSX_angle(2, k)}`}$.`,
`Un tour complet mesure $2\\pi$, donc ${n === 1 ? `un ${one[k]} de tour mesure $\\frac{2\\pi}{${k}}${k === 3 ? '' : ` = ${tex}`}` : `${n} ${names[k]} de tour mesurent $${n} \\times \\frac{2\\pi}{${k}} = ${tex}`}$, réel de $[0 ; 2\\pi[$.`,
{ instruction: 'Saisir le réel en radians (touche π ou « pi »), par exemple 3π/4.' });
},
_x1G1tri(tier) {
const [t, tex] = this.randChoice([[6, '\\frac{\\pi}{6}'], [4, '\\frac{\\pi}{4}'], [3, '\\frac{\\pi}{3}']]);
const side = this.randChoice(['AC', 'AB']);
const k = this.randInt(1, 6); const BC = 2 * k;
const useSin = side === 'AC';
const half = (t === 6 && useSin) || (t === 3 && !useSin);
const root = t === 4 ? 2 : 3;
const ans = half ? String(k) : this._xsq(k, root);
const val = half ? '\\frac{1}{2}' : `\\frac{\\sqrt{${root}}}{2}`;
return this.makeExact('1G1', tier, 'Cosinus et sinus dans un triangle rectangle',
'Faire le lien entre cosinus, sinus d\'un réel et triangle rectangle',
`Le triangle $ABC$ est rectangle en $A$, avec $BC = ${BC}$ et $\\widehat{ABC} = ${tex}$ radian. Calculer la valeur exacte de $${side}$.`,
ans,
`Dans le triangle rectangle, $${useSin ? 'AC = BC \\times \\sin\\widehat{ABC}' : 'AB = BC \\times \\cos\\widehat{ABC}'}$ (côté ${useSin ? 'opposé' : 'adjacent'} à l'angle $\\widehat{ABC}$).`,
`$${useSin ? `\\sin\\left(${tex}\\right)` : `\\cos\\left(${tex}\\right)`} = ${val}$.`,
`$${side} = BC \\times ${useSin ? `\\sin\\left(${tex}\\right)` : `\\cos\\left(${tex}\\right)`} = ${BC} \\times ${val} = ${half ? k : `${k === 1 ? '' : k}\\sqrt{${root}}`}$.`,
{ instruction: 'Saisir la valeur exacte, par exemple 3√2 (touche √ ou « sqrt »).' });
},
_x1G1assoc(tier) {
const [c0, s0] = this.randChoice([[60, 80], [80, 60], [28, 96], [96, 28]]);
const c = c0 * this.randChoice([-1, 1]) / 100; const s = s0 * this.randChoice([-1, 1]) / 100;
const forms = [
['\\cos(-x)', c, '\\cos(-x) = \\cos x'], ['\\sin(-x)', -s, '\\sin(-x) = -\\sin x'],
['\\cos(\\pi - x)', -c, '\\cos(\\pi - x) = -\\cos x'], ['\\sin(\\pi - x)', s, '\\sin(\\pi - x) = \\sin x'],
['\\cos(\\pi + x)', -c, '\\cos(\\pi + x) = -\\cos x'], ['\\sin(\\pi + x)', -s, '\\sin(\\pi + x) = -\\sin x'],
['\\cos\\left(\\frac{\\pi}{2} - x\\right)', s, '\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x'], ['\\sin\\left(\\frac{\\pi}{2} - x\\right)', c, '\\sin\\left(\\frac{\\pi}{2} - x\\right) = \\cos x'],
['\\cos\\left(\\frac{\\pi}{2} + x\\right)', -s, '\\cos\\left(\\frac{\\pi}{2} + x\\right) = -\\sin x'], ['\\sin\\left(\\frac{\\pi}{2} + x\\right)', c, '\\sin\\left(\\frac{\\pi}{2} + x\\right) = \\cos x']
];
const [e, v, rule] = this.randChoice(forms);
return this.makeExact('1G1', tier, 'Angles associés à partir de $\\cos x$ et $\\sin x$',
'Utiliser les formules des angles associés',
`Le réel $x$ vérifie $\\cos x = ${this.dec(c)}$ et $\\sin x = ${this.dec(s)}$. Calculer $${e}$.`,
this._xd(v),
'Place sur le cercle trigonométrique le point associé à $x$ et celui associé à l\'angle demandé : ils sont symétriques par rapport à un axe ou à l\'origine.',
`On a $${rule}$.`,
`$${rule}$, donc $${e} = ${this.dec(v)}$.`,
{ instruction: this._XDEC });
},
_x1G1arch(tier) {
const n = this.randChoice([3, 4, 6]); const R = this.randInt(1, 6);
const ang = { 3: '\\frac{\\pi}{3}', 4: '\\frac{\\pi}{4}', 6: '\\frac{\\pi}{6}' }[n];
const sinv = { 3: '\\frac{\\sqrt{3}}{2}', 4: '\\frac{\\sqrt{2}}{2}', 6: '\\frac{1}{2}' }[n];
const ans = n === 3 ? this._xsq(3 * R, 3) : n === 4 ? this._xsq(4 * R, 2) : String(6 * R);
const sideT = n === 3 ? `${R === 1 ? '' : R}\\sqrt{3}` : n === 4 ? `${R === 1 ? '' : R}\\sqrt{2}` : String(R);
const perT = n === 3 ? `${3 * R}\\sqrt{3}` : n === 4 ? `${4 * R}\\sqrt{2}` : String(6 * R);
const nom = { 3: 'le triangle équilatéral', 4: 'le carré', 6: 'l\'hexagone régulier' }[n];
return this.makeExact('1G1', tier, 'Méthode d\'Archimède : polygone régulier inscrit',
'Utiliser les valeurs remarquables du sinus dans une configuration',
`Méthode d'Archimède : on inscrit ${nom} (${n} côtés) dans un cercle de centre $O$ et de rayon $${R}$. Chaque côté $[AB]$ est vu depuis $O$ sous un angle $\\widehat{AOB} = ${this._TGSX_angle(2, n)}$, et le milieu $H$ de $[AB]$ vérifie $\\widehat{AOH} = ${ang}$ et $AH = ${R === 1 ? '' : `${R} `}\\sin\\left(${ang}\\right)$. Calculer la valeur exacte du périmètre du polygone.`,
ans,
`Le triangle $AOH$ est rectangle en $H$ : $AB = 2AH = 2 \\times ${R} \\times \\sin\\left(${ang}\\right)$.`,
`$\\sin\\left(${ang}\\right) = ${sinv}$, donc $AB = ${sideT}$.`,
`$AB = 2 \\times ${R} \\times ${sinv} = ${sideT}$, donc le périmètre vaut $${n} \\times ${sideT === '1' ? '1' : sideT} = ${perT}$. Ce périmètre est inférieur à la longueur $${2 * R}\\pi$ du cercle : c'est le principe de la minoration de $\\pi$ par Archimède.`,
{ instruction: 'Saisir la valeur exacte, par exemple 6√3 (touche √ ou « sqrt »).' });
},
_xpi(k) {
const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
if (!m) return null;
if (m[2] === '0') return '0';
return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
},
_xsq(k, m) {
if (m === 1 || k === 0) return String(k);
return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
},
_TGSX_angle(k, m) {
const g = this.gcd(k, m); k /= g; m /= g;
if (m < 0) { k = -k; m = -m; }
k = ((k % (2 * m)) + 2 * m) % (2 * m);
if (k > m) k -= 2 * m;
const g2 = this.gcd(k, m); k /= g2; m /= g2;
if (k === 0) return '0';
if (m === 1) return k === 1 ? '\\pi' : '-\\pi';
const ak = Math.abs(k);
return (k < 0 ? '-' : '') + `\\frac{${ak === 1 ? '' : ak}\\pi}{${m}}`;
},
_1re_pi(p, d) {
if (p === 0) return '0';
if (d < 0) { p = -p; d = -d; }
const g = this.gcd(p, d);
p /= g;
d /= g;
const sgn = p < 0 ? '-' : '';
const a = Math.abs(p);
const top = (a === 1 ? '' : a) + '\\pi';
return d === 1 ? sgn + top : `${sgn}\\frac{${top}}{${d}}`;
},
_x1G1arc(tier) {
const R = this.randInt(2, 12);
const d = this.randChoice([2, 3, 4, 6, 12]);
let p = this.randInt(1, 2 * d - 1);
while (this.gcd(p, d) !== 1) p = this.randInt(1, 2 * d - 1);
const th = this._1re_pi(p, d);
if (tier <= 2) {
return this.makeExact('1G1', tier, 'Longueur d\'un arc',
'Utiliser le radian : longueur d\'arc $L = R\\theta$',
`Sur un cercle de rayon $${R}$ cm, un arc intercepte un angle au centre de $${th}$ rad. Sa longueur s'écrit $k\\pi$ cm : saisir $k$.`,
this._xf(R * p, d),
'Un angle de 1 radian intercepte un arc de longueur égale au rayon.',
'La longueur de l\'arc est proportionnelle à l\'angle : $L = R \\times \\theta$.',
`$L = ${R} \\times ${th} = ${this._1re_pi(R * p, d)}$ cm, donc $k = ${this.frac(R * p, d)}$.`,
{ instruction: 'Saisir $k$ (entier ou fraction), par exemple 5/3.' });
}
return this.makeExact('1G1', tier, 'Angle interceptant un arc',
'Utiliser le radian : $\\theta = \\frac{L}{R}$',
`Sur un cercle de rayon $${R}$ cm, un arc a pour longueur $${this._1re_pi(R * p, d)}$ cm. L'angle au centre qui l'intercepte mesure $k\\pi$ rad : saisir $k$.`,
this._xf(p, d),
'$L = R \\times \\theta$ avec $\\theta$ en radians.',
`Divise la longueur par le rayon $${R}$.`,
`$\\theta = \\dfrac{L}{R} = ${this._1re_pi(R * p, d)} \\div ${R} = ${th}$ rad, donc $k = ${this.frac(p, d)}$.`,
{ instruction: 'Saisir $k$ (entier ou fraction), par exemple 3/4.' });
},
_x1G1sum() {
const cosA = [[0, 1, 1], [1, 3, 0.5], [1, 2, 0], [2, 3, -0.5], [1, 1, -1], [4, 3, -0.5], [-1, 3, 0.5], [-2, 3, -0.5]];
const sinA = [[1, 6, 0.5], [1, 2, 1], [5, 6, 0.5], [7, 6, -0.5], [-1, 6, -0.5], [-1, 2, -1], [3, 2, -1], [11, 6, -0.5]];
const [p1, d1, c1] = this.randChoice(cosA);
const [p2, d2, s2] = this.randChoice(sinA);
let p3; let d3; let c3;
do { [p3, d3, c3] = this.randChoice(cosA); } while ((p3 === p1 && d3 === d1) || c3 === 0);
const k = this.randChoice([2, 3, 4]);
const tot = c1 + k * s2 - c3;
const A1 = this._1re_pi(p1, d1); const A2 = this._1re_pi(p2, d2); const A3 = this._1re_pi(p3, d3);
const ex = (v) => this._1G1_exact(v);
return this.makeExact('1G1', 4, 'Calcul avec des valeurs remarquables',
'Lire sur le cercle trigonométrique les cosinus et sinus de valeurs remarquables',
`Calculer la valeur exacte de $A = \\cos\\left(${A1}\\right) + ${k}\\sin\\left(${A2}\\right) - \\cos\\left(${A3}\\right)$.`,
this._xf(Math.round(tot * 2), 2),
'Place chacun des trois points sur le cercle trigonométrique.',
'Le cosinus est l\'abscisse du point associé, le sinus son ordonnée ; ramène-toi si besoin à $]-\\pi ; \\pi]$.',
`$\\cos\\left(${A1}\\right) = ${ex(c1)}$, $\\sin\\left(${A2}\\right) = ${ex(s2)}$ et $\\cos\\left(${A3}\\right) = ${ex(c3)}$. Donc $A = ${ex(c1)} + ${k} \\times ${this.paren(ex(s2))} - ${this.paren(ex(c3))} = ${this.frac(Math.round(tot * 2), 2)}$.`,
{ instruction: 'Saisir la valeur exacte (entier ou fraction), par exemple -3/2.' });
},
_1G1_exact(v) {
const table = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT2 / 2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1']];
for (const [x, s] of table) {
if (Math.abs(Math.abs(v) - x) < 1e-9) return (v < 0 && x !== 0 ? '-' : '') + s;
}
return null;
},
_1G1_triples: [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]],
gen_1G1(tier) {
const xq = this._lyX('1G1', tier, [1, 2, 2, 0][tier - 1]);
if (xq) return xq;
const ALL = ['0', '\\frac{1}{2}', '-\\frac{1}{2}', '\\frac{\\sqrt{2}}{2}', '-\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{3}}{2}', '-\\frac{\\sqrt{3}}{2}', '1', '-1'];
if (tier === 1) {
const d = this.randChoice([1, 2, 3, 4, 6]);
let p;
do { p = this.randInt(-2 * d, 2 * d); } while (this.gcd(p, d) !== 1 && p !== 0 || (d === 1 && Math.abs(p) > 2));
if (p === 0 && d !== 1) p = 1;
const fn = this.randChoice(['cos', 'sin']);
const ang = p * Math.PI / d;
const v = fn === 'cos' ? Math.cos(ang) : Math.sin(ang);
const ex = this._1G1_exact(v);
const other = this._1G1_exact(fn === 'cos' ? Math.sin(ang) : Math.cos(ang));
const opp = this._1G1_exact(-v);
const A = this._1re_pi(p, d);
const wrong = [other, opp, ...this.shuffleArray(ALL)].filter((w) => w !== ex).slice(0, 5);
return this.makeMcq('1G1', 1, 'Valeurs remarquables du cercle trigonométrique',
"Lire le cosinus et le sinus d'un angle remarquable sur le cercle trigonométrique",
`Quelle est la valeur exacte de $\\${fn}\\left(${A}\\right)$ ?`,
`$\\${fn}\\left(${A}\\right) = ${ex}$`,
wrong.map((w) => `$\\${fn}\\left(${A}\\right) = ${w}$`),
"Place le point associé sur le cercle trigonométrique (en te ramenant si besoin à $]-\\pi ; \\pi]$).",
`Le ${fn === 'cos' ? 'cosinus est l\'abscisse' : 'sinus est l\'ordonnée'} du point du cercle associé au réel $${A}$.`,
`Le point du cercle trigonométrique associé à $${A}$ a pour coordonnées $\\left(${this._1G1_exact(Math.cos(ang))} ; ${this._1G1_exact(Math.sin(ang))}\\right)$. Donc $\\${fn}\\left(${A}\\right) = ${ex}$.`
);
}
if (tier === 2) {
if (this.randInt(0, 2) === 0) {
const toRad = this.randInt(0, 1) === 1;
let deg;
do { deg = this.randInt(-24, 24) * 15; } while (deg === 0);
const r = this._1re_pi(deg, 180);
if (toRad) {
return this._xa([this._xf(deg, 180), 'Le résultat s\'écrit $k\\pi$ rad : saisir la mesure, par exemple 3π/4 (touche π ou « pi »), ou seulement $k$ (entier ou fraction).', [this._xpi(this._xf(deg, 180))]], '1G1', 2, 'Conversion degrés-radians',
"Utiliser la proportionnalité $180^\\circ \\leftrightarrow \\pi$ rad",
`Convertir $${deg}^\\circ$ en radians.`,
`$${r}$ rad`,
[`$${this._1re_pi(deg, 360)}$ rad`, `$${this._1re_pi(deg, 90)}$ rad`, `$${this._1re_pi(180, deg)}$ rad`, `$${this._1re_pi(-deg, 180)}$ rad`],
"$180^\\circ$ correspondent à $\\pi$ radians.",
`Calcule $${deg} \\times \\frac{\\pi}{180}$.`,
`$${deg}^\\circ = ${deg} \\times \\frac{\\pi}{180} = ${r}$ rad.`
);
}
return this._xa([String(deg), 'Saisir la mesure en degrés (nombre seul).'], '1G1', 2, 'Conversion radians-degrés',
"Utiliser la proportionnalité $\\pi$ rad $\\leftrightarrow 180^\\circ$",
`Convertir $${r}$ rad en degrés.`,
`$${deg}^\\circ$`,
[`$${deg / 2}^\\circ$`, `$${2 * deg}^\\circ$`, `$${-deg}^\\circ$`, `$${deg + 180}^\\circ$`].map((s) => s.replace('.5', '{,}5')),
"$\\pi$ radians correspondent à $180^\\circ$.",
"Remplace $\\pi$ par $180^\\circ$.",
`$${r}$ rad $= ${deg}^\\circ$ (on remplace $\\pi$ par $180^\\circ$).`
);
}
const [p, q, r] = this.randChoice(this._1G1_triples);
const [s1, s2] = this.randInt(0, 1) ? [p, q] : [q, p];
const given = this.randChoice(['sin', 'cos']);
const quad = this.randChoice([0, 1, 2, 3]);
const intervals = ['\\left[0 ; \\frac{\\pi}{2}\\right]', '\\left[\\frac{\\pi}{2} ; \\pi\\right]', '\\left[-\\pi ; -\\frac{\\pi}{2}\\right]', '\\left[-\\frac{\\pi}{2} ; 0\\right]'];
const cosSign = quad === 0 || quad === 3 ? 1 : -1;
const sinSign = quad <= 1 ? 1 : -1;
const gv = (given === 'sin' ? sinSign : cosSign) * s1;
const ask = given === 'sin' ? 'cos' : 'sin';
const av = (ask === 'cos' ? cosSign : sinSign) * s2;
const sq = r * r - s1 * s1;
return this.makeMcq('1G1', 2, 'Relation $\\cos^2 x + \\sin^2 x = 1$',
"Calculer un cosinus (ou un sinus) connaissant l'autre et le quadrant",
`Sachant que $x \\in ${intervals[quad]}$ et que $\\${given}(x) = ${this.frac(gv, r)}$, calculer $\\${ask}(x)$.`,
`$\\${ask}(x) = ${this.frac(av, r)}$`,
[`$\\${ask}(x) = ${this.frac(-av, r)}$`, `$\\${ask}(x) = ${this.frac(sq, r * r)}$`, `$\\${ask}(x) = ${this.frac(r - Math.abs(gv), r)}$`, `$\\${ask}(x) = ${this.frac(gv, r)}$`],
"$\\cos^2(x) + \\sin^2(x) = 1$.",
`Le signe de $\\${ask}(x)$ se lit sur le cercle trigonométrique selon l'intervalle donné.`,
`$\\${ask}^2(x) = 1 - \\left(${this.frac(gv, r)}\\right)^2 = ${this.frac(sq, r * r)}$, donc $\\${ask}(x) = \\pm ${this.frac(s2, r)}$. Sur $${intervals[quad]}$, $\\${ask}(x)$ est ${(ask === 'cos' ? cosSign : sinSign) > 0 ? 'positif' : 'négatif'}, donc $\\${ask}(x) = ${this.frac(av, r)}$.`
);
}
if (tier === 3) {
if (this.randInt(0, 1) === 0) {
const d = this.randChoice([2, 3, 4, 6]);
let p;
do { p = this.randInt(-12 * d, 12 * d); } while (this.gcd(p, d) !== 1 || Math.abs(p) <= d);
let m = ((p % (2 * d)) + 2 * d) % (2 * d);
if (m > d) m -= 2 * d;
return this._xa([this._xf(m, d), 'Le réel cherché s\'écrit $k\\pi$ : le saisir, par exemple -π/3 (touche π ou « pi »), ou saisir seulement $k$ (entier ou fraction).', [this._xpi(this._xf(m, d))]], '1G1', 3, 'Réel associé dans $]-\\pi ; \\pi]$',
"Utiliser l'enroulement de la droite sur le cercle : $x$ et $x + 2k\\pi$ ont le même point image",
`Quel est le réel de $]-\\pi ; \\pi]$ associé au même point du cercle trigonométrique que le réel $${this._1re_pi(p, d)}$ ?`,
`$${this._1re_pi(m, d)}$`,
[`$${this._1re_pi(-m, d)}$`, `$${this._1re_pi(m + (m > 0 ? -d : d), d)}$`, `$${this._1re_pi(m + 2 * d, d)}$`, `$${this._1re_pi(m - 2 * d, d)}$`, `$${this._1re_pi(d - m, d)}$`],
"Deux réels qui diffèrent d'un multiple de $2\\pi$ ont le même point image sur le cercle trigonométrique.",
`Écris $2\\pi = \\frac{${2 * d}\\pi}{${d}}$, puis retranche ou ajoute ce multiple autant de fois que nécessaire.`,
`$${this._1re_pi(p, d)} = ${this._1re_pi(m, d)} ${(p - m) / (2 * d) > 0 ? '+' : '-'} ${Math.abs((p - m) / (2 * d)) === 1 ? '' : Math.abs((p - m) / (2 * d)) + ' \\times '}2\\pi$ et $${this._1re_pi(m, d)} \\in ]-\\pi ; \\pi]$ : les deux réels ont le même point image, et $${this._1re_pi(m, d)}$ est le réel cherché.`
);
}
const [p, q, r] = this.randChoice(this._1G1_triples);
const cs = this.randChoice([1, -1]) * p;
const sn = this.randChoice([1, -1]) * q;
const exprs = [
['\\cos(\\pi - x)', -cs], ['\\cos(\\pi + x)', -cs], ['\\sin(\\pi - x)', sn], ['\\sin(\\pi + x)', -sn],
['\\cos(-x)', cs], ['\\sin(-x)', -sn], ['\\cos\\left(\\frac{\\pi}{2} - x\\right)', sn], ['\\sin\\left(\\frac{\\pi}{2} - x\\right)', cs],
['\\cos\\left(\\frac{\\pi}{2} + x\\right)', -sn], ['\\sin\\left(\\frac{\\pi}{2} + x\\right)', cs]
];
const [e1, v1] = this.randChoice(exprs);
let e2; let v2;
do { [e2, v2] = this.randChoice(exprs); } while (e2 === e1 || v1 + v2 === 0);
const tot = v1 + v2;
return this.makeMcq('1G1', 3, 'Angles associés',
"Utiliser les formules des angles associés",
`On sait que $\\cos(x) = ${this.frac(cs, r)}$ et $\\sin(x) = ${this.frac(sn, r)}$. Calculer $A = ${e1} + ${e2}$.`,
`$A = ${this.frac(tot, r)}$`,
[`$A = ${this.frac(-tot, r)}$`, `$A = ${this.frac(v1 - v2, r)}$`, `$A = ${this.frac(-v1 + v2, r)}$`, `$A = ${this.frac(Math.abs(v1) + Math.abs(v2), r)}$`, `$A = ${this.frac(2 * v1, r)}$`, `$A = ${this.frac(2 * v2, r)}$`, `$A = ${this.frac(-2 * v1, r)}$`, `$A = ${this.frac(p + q, r)}$`, `$A = ${this.frac(-p - q, r)}$`],
"Visualise les symétries sur le cercle trigonométrique.",
"$\\cos(\\pi - x) = -\\cos(x)$, $\\sin(\\pi - x) = \\sin(x)$, $\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin(x)$…",
`$${e1} = ${this.frac(v1, r)}$ et $${e2} = ${this.frac(v2, r)}$, donc $A = ${this.frac(tot, r)}$.`
);
}
return null;
},
_Tq(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
if (n === 0) return '0';
const g = this.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1G1': { 1: ['_x1G1tour', '_x1G1tri'], 2: ['_x1G1arc'], 3: ['_x1G1assoc'], 4: ['_x1G1arc', '_x1G1sum', '_x1G1arch'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const COL = 'var(--primary, #2563eb)';
const COL2 = 'var(--fig-rouge, #dc2626)';
const R = (v) => Math.round(v * 100) / 100;
const par = (v) => (v < 0 ? `(${v})` : String(v));
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const piTex = (k, d) => {
if (k === 0) return '0';
const g = gcd(k, d); k /= g; d /= g;
const num = `${Math.abs(k) === 1 ? '' : Math.abs(k)}\\pi`;
return `${k < 0 ? '-' : ''}${d === 1 ? num : `\\frac{${num}}{${d}}`}`;
};
const piRaw = (k, d) => {
if (k === 0) return '0';
const g = gcd(k, d); k /= g; d /= g;
return `${k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}π${d === 1 ? '' : '/' + d}`;
};
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1Cercle(grad, marks, proj = false) {
const c = 125;
const r = 92;
const P = (k, rr = r) => [R(c + rr * Math.cos((2 * Math.PI * k) / grad)), R(c - rr * Math.sin((2 * Math.PI * k) / grad))];
let s = '';
s += this._figL(12, c, 238, c, this._FIG_INK, 1.3) + this._figTip(240, c, 0);
s += this._figL(c, 238, c, 12, this._FIG_INK, 1.3) + this._figTip(c, 10, -90);
s += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${this._FIG_INK}" stroke-width="1.6"/>`;
for (let k = 0; k < grad; k++) {
const [x1, y1] = P(k, r - 6);
const [x2, y2] = P(k, r + 6);
s += this._figL(x1, y1, x2, y2, this._FIG_INK, 1.4);
}
s += this._figT(c + r + 9, c + 15, 'I', { size: 12, weight: 700, anchor: 'start' });
s += this._figT(c - 7, c - r - 7, 'J', { size: 12, weight: 700, anchor: 'end' });
s += this._figT(c - 6, c + 15, 'O', { size: 12, weight: 700, anchor: 'end' });
s += this._figT(c + r - 3, c + 15, '1', { size: 10, anchor: 'end' });
s += this._figT(c - 5, c - r + 13, '1', { size: 10, anchor: 'end' });
if (proj && marks.length) {
const [x, y] = P(marks[0][0]);
s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${c}" stroke="${COL2}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
s += `<line x1="${x}" y1="${y}" x2="${c}" y2="${y}" stroke="${COL2}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
}
marks.forEach(([k, name]) => {
const [x, y] = P(k);
const [lx, ly] = P(k, r + 17);
s += `<circle cx="${x}" cy="${y}" r="4" fill="${COL}"/>`;
s += this._figT(lx, R(ly + 4.5), name, { size: 13, weight: 700, fill: COL });
});
const label = `Cercle trigonométrique de centre O, partagé en ${grad} arcs de même longueur à partir du point I(1 ; 0). `
+ `Points placés, graduations comptées dans le sens direct à partir de I : ${marks.map(([k, n]) => `${n} en ${k}`).join(', ')}.`;
return this._figWrap(250, 250, s, label, 300);
},
_g1G1k(grad) {
for (;;) { const k = this.randInt(1, grad - 1); if (k % (grad / 4) !== 0) return k; }
},
_g1G1lec() {
const grad = this.randChoice([8, 12]);
const k = this._g1G1k(grad);
const pos = Math.random() < 0.5;
const num = pos || 2 * k <= grad ? 2 * k : 2 * k - 2 * grad;
const fig = this._g1Cercle(grad, [[k, 'M']]);
const I = pos ? '[0 ; 2\\pi[' : ']-\\pi ; \\pi]';
const arc = piTex(2, grad);
return this.makeExact('1G1', 1, 'Lire le réel associé à un point du cercle',
'Associer un réel à un point du cercle trigonométrique',
`Le cercle trigonométrique ci-dessous est partagé en $${grad}$ arcs de même longueur à partir du point $I$.\n${fig}Quel réel de l'intervalle $${I}$ est associé au point $M$ ?`,
piRaw(num, grad),
`Le cercle trigonométrique a pour longueur $2\\pi$ : chacun des $${grad}$ arcs mesure $\\frac{2\\pi}{${grad}} = ${arc}$.`,
`Compte les arcs de $I$ à $M$ ${pos ? 'dans le sens direct (inverse des aiguilles d\'une montre)' : 'par le plus court chemin : sens direct si $M$ est au-dessus de l\'axe des abscisses, sens indirect (réel négatif) sinon'}.`,
`Chaque arc mesure $${arc}$. ${num > 0 ? `En partant de $I$ dans le sens direct, on atteint $M$ après $${num / 2}$ arcs` : `En partant de $I$ dans le sens indirect, on atteint $M$ après $${-num / 2}$ arcs`}, donc $M$ est associé au réel $${piTex(num, grad)}$, qui appartient bien à $${I}$.`,
{ instruction: 'Saisir le réel en radians (touche π ou « pi »), par exemple 3π/4.' });
},
_g1G1cs() {
const grad = this.randChoice([8, 12]);
const k = this._g1G1k(grad);
const useCos = Math.random() < 0.5;
const th = (2 * Math.PI * k) / grad;
const v = useCos ? Math.cos(th) : Math.sin(th);
const table = [[0.5, '1/2', '\\frac{1}{2}'], [Math.SQRT2 / 2, '√2/2', '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '√3/2', '\\frac{\\sqrt{3}}{2}']];
const [, raw, tex] = table.find(([w]) => Math.abs(Math.abs(v) - w) < 1e-9);
const neg = v < 0;
const fig = this._g1Cercle(grad, [[k, 'M']], true);
const num = 2 * k <= grad ? 2 * k : 2 * k - 2 * grad;
const fn = useCos ? '\\cos' : '\\sin';
return this.makeExact('1G1', 2, 'Cosinus ou sinus lu sur le cercle trigonométrique',
'Lire le cosinus et le sinus d\'un réel sur le cercle trigonométrique',
`Le cercle trigonométrique ci-dessous est partagé en $${grad}$ arcs de même longueur à partir du point $I$. Le réel $x$ est associé au point $M$.\n${fig}Donner la valeur exacte de $${fn} x$.`,
`${neg ? '-' : ''}${raw}`,
`$${fn} x$ est ${useCos ? 'l\'abscisse' : 'l\'ordonnée'} du point $M$ associé à $x$ sur le cercle trigonométrique.`,
`Commence par trouver un réel associé à $M$ (chaque arc mesure $${piTex(2, grad)}$), puis utilise les valeurs remarquables et le signe ${useCos ? 'de l\'abscisse' : 'de l\'ordonnée'} de $M$.`,
`Chaque arc mesure $${piTex(2, grad)}$ et $M$ est associé au réel $x = ${piTex(num, grad)}$. On a donc $${fn} x = ${fn}\\left(${piTex(num, grad)}\\right) = ${neg ? '-' : ''}${tex}$ : ${useCos ? 'l\'abscisse' : 'l\'ordonnée'} de $M$ est ${neg ? 'négative' : 'positive'}, comme on le voit sur la figure.`,
{ instruction: 'Saisir la valeur exacte, par exemple -√2/2 (touche √ ou « sqrt »).' });
},
_g1G1pt() {
const grad = this.randChoice([8, 12]);
const k = this._g1G1k(grad);
const ks = [k, grad - k, (grad / 2 - k + grad) % grad, (grad / 2 + k) % grad];
const names = this.shuffleArray(['A', 'B', 'C', 'D']);
const marks = ks.map((kk, i) => [kk, names[i]]).sort((u, w) => u[0] - w[0]);
const fig = this._g1Cercle(grad, marks);
const m = this.randChoice([-2, -1, 1, 2]);
const num = 2 * k + 2 * m * grad;
const good = `Le point $${names[0]}$`;
return this._xa('keep', '1G1', 3, 'Retrouver le point associé à un réel',
'Associer un réel quelconque à un point du cercle trigonométrique',
`Le cercle trigonométrique ci-dessous est partagé en $${grad}$ arcs de même longueur à partir du point $I$.\n${fig}Quel point est associé au réel $x = ${piTex(num, grad)}$ ?`,
good, names.slice(1).map((n) => `Le point $${n}$`),
'Deux réels qui diffèrent d\'un multiple de $2\\pi$ (un nombre entier de tours) sont associés au même point du cercle.',
`Ajoute ou retranche $2\\pi$ autant de fois que nécessaire pour obtenir un réel de $[0 ; 2\\pi[$, puis compte les arcs (chacun mesure $${piTex(2, grad)}$).`,
`$${piTex(num, grad)} = ${piTex(2 * k, grad)} ${m > 0 ? '+' : '-'} ${Math.abs(m) === 1 ? '' : `${Math.abs(m)} \\times `}2\\pi$, donc $x$ est associé au même point que $${piTex(2 * k, grad)}$. Chaque arc mesure $${piTex(2, grad)}$ : en partant de $I$ dans le sens direct, on compte $${k}$ arcs et on arrive au point $${names[0]}$.`);
}
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1G1', 1, '_g1G1lec');
reg('1G1', 2, '_g1G1cs');
reg('1G1', 3, '_g1G1pt');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1G1() {
const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
return {
type: 'relations', sujet: 'signe d\'un sinus', intro: `Un réel $x$ de $[-\\pi ; 0]$ vérifie $\\cos(x) = ${fr(a, c)}$. ${nom()} calcule $\\sin(x)$.`, fausse: 3, v: { x: -Math.acos(a / c), radians: true },
...((r, s, f) => ({ fausse: 2 + r + s, lignes: [r ? ['$\\cos^2(x) + \\sin^2(x) = 1$'] : [], s ? [`$\\sin^2(x) = 1 - ${fr(a * a, c * c)}$`, `$\\sin^2(x) = ${fr(b * b, c * c)}$`] : [`$\\sin^2(x) = 1 - ${fr(a * a, c * c)} = ${fr(b * b, c * c)}$`], [`$\\sin(x) = \\sqrt{${fr(b * b, c * c)}} = ${fr(b, c)}$`], f ? [`$\\sin(\\pi - x) = \\sin(x) = ${fr(b, c)}$`] : []].flat() }))(...pick([[0, 0], [0, 0], [0, 1], [1, 0], [1, 1], [1, 1]]), pick([0, 1])),
pourquoi: 'Sur $[-\\pi ; 0]$, le point du cercle est dans la moitié **inférieure** : son sinus est négatif.',
correction: `$\\sin(x) = -${fr(b, c)}$.`,
demande: `Combien vaut $\\sin(x)$ ?${FRACTION}`, reponse: `-${b}/${c}`, cible: `-${b}/${c}`,
indice: 'Place l\'intervalle donné sur le cercle trigonométrique.', indice2: 'Deux nombres ont le même carré : lequel convient ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const fig = G.atelierFigures.fig;
const ligne = G.atelierFigures.ligne;
const PI = Math.PI, pgcd = (a, b) => G.gcd(a, b);
const RAD = '\n\n*Écrire le réel en radians, par exemple 3π/4 (touche π ou « pi »).*';
const simp = (p, q) => { const g = pgcd(Math.abs(p), q) || 1; return [p / g, q / g]; };
const ang = (p, q = 1) => { const [a, b] = simp(p, q), n = Math.abs(a) === 1 ? '' : Math.abs(a); return a === 0 ? '0' : `${a < 0 ? '-' : ''}${b === 1 ? `${n}\\pi` : `\\dfrac{${n}\\pi}{${b}}`}`; };
const brut = (p, q = 1) => { const [a, b] = simp(p, q), n = Math.abs(a) === 1 ? '' : Math.abs(a); return a === 0 ? '0' : `${a < 0 ? '-' : ''}${n}π${b === 1 ? '' : `/${b}`}`; };
const fn = (f, x) => `\\${f}\\left(${x}\\right)`;
const pt = (t, r = 95) => [125 + r * Math.cos(t), 125 - r * Math.sin(t)];
const BASE = fleche([8, 125], [246, 125], { c: C.gris, w: 1.3 }) + fleche([125, 242], [125, 4], { c: C.gris, w: 1.3 }) + cercle(125, 125, 95, { w: 1.8 });
const NOM = (t, s, c) => { const [x, y] = pt(t, 113); return T(x, y + 5, s, { g: 700, c, t: 15, h: 1 }); };
const OU = ['en haut à droite', 'en haut à gauche', 'en bas à gauche', 'en bas à droite'];
const quart = (t) => Math.floor((((t % (2 * PI)) + 2 * PI) % (2 * PI)) / (PI / 2));
const lire = (t) => { let m = t.match(/(-?)\\d?frac\{(\d*)\\pi\}\{(\d+)\}/); if (m) return [(m[1] ? -1 : 1) * (m[2] || 1), +m[3]]; m = t.match(/(-?)(\d*)\\pi/); return m ? [(m[1] ? -1 : 1) * (m[2] || 1), 1] : [0, 1]; };
const valeur = (t) => { const m = t.match(/(-?)(?:\\d?frac\{(?:\\sqrt\{(\d+)\}|(\d+))\}\{(\d+)\}|(\d+))\$?$/); return m ? (m[1] ? -1 : 1) * (m[5] ? +m[5] : (m[2] ? Math.sqrt(m[2]) : +m[3]) / m[4]) : NaN; };
const pres = (a, b) => Math.abs(a - b) < 1e-9;
const ecrit = (v) => { const a = [[0, '0'], [0.5, '1/2'], [Math.SQRT1_2, '√2/2'], [Math.sqrt(3) / 2, '√3/2'], [1, '1']].find(([x]) => pres(x, Math.abs(v))); return a ? (v < -1e-9 ? '-' : '') + a[1] : txt(v); };
const fautes = (q, o) => {
const s = q.statement, sig = (t) => (t.match(/-?\\d?frac\{\d+\}\{\d+\}/g) || []).map((x) => { const [, m, a, b] = x.match(/(-?)\\d?frac\{(\d+)\}\{(\d+)\}/); return [(m ? -1 : 1) * a, +b]; });
const choix = (dire) => (q.options || []).filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dire(t.replace(/\$/g, '').trim()) })).filter((x) => x.m);
const P = (n, d) => [brut(n, d), o.fraction(n, d)];
const table = (l, reste) => l.map(([v, m]) => ({ a: ecrit(v), m })).concat(choix((t) => (l.find(([v]) => pres(v, valeur(t))) || [0, reste])[1]));
const COORD = 'Tu as sans doute lu l\'autre coordonnée du point. Le cosinus est l\'abscisse, le sinus est l\'ordonnée.';
const COTE = (f) => (f === 'cos' ? 'Place le point sur le cercle : est-il à gauche ou à droite de l\'axe des ordonnées ? C\'est ce qui donne le signe du cosinus.' : 'Place le point sur le cercle : est-il au-dessus ou en dessous de l\'axe des abscisses ? C\'est ce qui donne le signe du sinus.');
const REMARQ = 'Ramène-toi d\'abord au premier quart du cercle ($\\frac{\\pi}{6}$, $\\frac{\\pi}{4}$ ou $\\frac{\\pi}{3}$), puis lis le signe sur le cercle.';
const remarquable = (f, t) => { const v = Math[f](t), w = Math[f === 'cos' ? 'sin' : 'cos'](t); return table([...(pres(Math.abs(v), Math.abs(w)) ? [] : [[w, COORD], [-w, COORD]]), [-v, COTE(f)]], REMARQ); };
switch (q.title) {
case 'Valeurs remarquables du cercle trigonométrique': { const [p, d] = lire(s); return remarquable(/\\cos/.test(s) ? 'cos' : 'sin', p * PI / d); }
case 'Valeur trigonométrique remarquable': return remarquable('cos', 5 * PI / 6);
case 'Cosinus ou sinus lu sur le cercle trigonométrique': { const [, n, k] = s.match(/partagé en (\d+) arcs[^"]*M en (\d+)/); return remarquable(/exacte de \$\\cos/.test(s) ? 'cos' : 'sin', 2 * PI * k / n); }
case 'Point associé à un réel': return choix((t) => (/^M\\left\(\\frac\{1/.test(t) ? 'Place $\\frac{2\\pi}{3}$ : il est plus grand que $\\frac{\\pi}{2}$ et plus petit que $\\pi$. De quel côté de l\'axe des ordonnées est ce point ?' : 'Dans quel ordre écris-tu les coordonnées ? L\'abscisse est le cosinus, l\'ordonnée est le sinus. Pense aussi à lire les deux signes sur le cercle.'));
case 'Cosinus et sinus dans un triangle rectangle': {
const BC = +s.match(/BC = (\d+)/)[1], [p, d] = lire(s), sin = /exacte de \$AC/.test(s), rac = (n, x) => (pres(x, 0.5) ? String(n / 2) : `${n === 2 ? '' : n / 2}√${pres(x, Math.SQRT1_2) ? 2 : 3}`), t = p * PI / d;
return [...(d === 4 ? [] : [{ a: rac(BC, sin ? Math.cos(t) : Math.sin(t)), m: `Le côté $[${sin ? 'AC' : 'AB'}]$ est-il adjacent ou opposé à l'angle $\\widehat{ABC}$ ? L'adjacent va avec le cosinus, l'opposé avec le sinus.` }]),
{ a: ecrit(sin ? Math.sin(t) : Math.cos(t)), m: 'C\'est la valeur du cosinus ou du sinus. Il reste à la multiplier par l\'hypoténuse.' },
{ a: String(BC), m: 'C\'est la longueur de l\'hypoténuse. Un côté de l\'angle droit est toujours plus court.' }];
}
case 'Lire le réel associé à un point du cercle': {
const [, n, k] = s.match(/partagé en (\d+) arcs[^"]*M en (\d+)/).map(Number), pos = /\[0 ; 2/.test(s), a = pos || 2 * k <= n ? 2 * k : 2 * k - 2 * n;
return [{ a: P(a > 0 ? a - 2 * n : a + 2 * n, n), m: 'Ce réel est bien associé au point $M$, mais il n\'est pas dans l\'intervalle demandé. Ajoute ou retire un tour, $2\\pi$.' },
{ a: P(-a, n), m: 'Tu as tourné dans l\'autre sens. Le sens direct est le sens inverse des aiguilles d\'une montre.' },
{ a: P(a / 2, n), m: `C'est un tour complet qui mesure $2\\pi$, pas un demi-tour. Combien mesure alors un arc, s'il y en a $${n}$ dans le tour ?` },
{ a: [String(k), String(n - k)], m: `C'est un nombre d'arcs. Il reste à le multiplier par la longueur d'un arc, $\\frac{2\\pi}{${n}}$.` },
{ a: [P(a + 2, n), P(a - 2, n)].flat(), m: 'Compte les arcs, pas les traits : on part de $I$ avec le compte $0$.' }];
}
case 'Fraction de tour et radian': {
const N = { tiers: 3, quart: 4, 'sixième': 6, 'huitième': 8, 'douzième': 12 }, [, u, w] = s.match(/direct, (un|\d+) (\S+?)s? de tour/), d = N[w] || N[`${w}s`], n = u === 'un' ? 1 : +u;
return [{ a: P(n, d), m: 'As-tu compté $2\\pi$ pour un tour complet ? $\\pi$, c\'est un demi-tour.' }, { a: String(360 * n / d), m: 'C\'est la mesure de l\'angle en degrés. Le réel associé au point est une longueur d\'arc, en radians.' },
{ a: P(-2 * n, d), m: 'Ce réel est négatif : il correspond au sens des aiguilles d\'une montre. Ici, on tourne dans le sens direct.' }, { a: P(2 * (d - n), d), m: 'C\'est la partie du tour qui reste à parcourir. On demande le point où l\'on arrive.' }, ...(n > 1 ? [{ a: P(2, d), m: `C'est la longueur d'une seule part. On en parcourt $${n}$.` }] : [])];
}
case 'Relation $\\cos^2 x + \\sin^2 x = 1$': case 'Relation fondamentale de la trigonométrie': {
const [n, d] = sig(s.replace(/\\left\[[^\]]*\\right\]/g, '')).pop() || [3, 5], b = Math.round(Math.sqrt(d * d - n * n)), F = /(?:calculer|vaut) \$\\cos/.test(s) ? 'cos' : 'sin';
const l = [[b / d, b, d, COTE(F)], [-b / d, -b, d, COTE(F)], [b * b / d / d, b * b, d * d, `C'est le **carré** du ${F === 'cos' ? 'cosinus' : 'sinus'}. Il reste à prendre la racine carrée, puis à choisir le signe.`],
[1 - Math.abs(n) / d, d - Math.abs(n), d, 'La somme des **carrés** vaut $1$, pas la somme du cosinus et du sinus. Élève au carré la valeur donnée.'], [Math.abs(n) / d - 1, Math.abs(n) - d, d, 'La somme des **carrés** vaut $1$, pas la somme du cosinus et du sinus. Élève au carré la valeur donnée.'], [n / d, n, d, 'C\'est la valeur donnée dans l\'énoncé. Utilise la relation $\\cos^2(x) + \\sin^2(x) = 1$.']];
return l.map(([, a, c, m]) => ({ a: o.fraction(a, c), m })).concat(choix((t) => (l.find(([v]) => pres(v, valeur(t))) || [])[3]));
}
case 'Longueur d\'un arc': { const R = +s.match(/rayon \$(\d+)\$/)[1], [p, d] = lire(s.slice(s.indexOf('centre de'))); return [{ a: P(p, d), m: 'C\'est la mesure de l\'angle divisée par $\\pi$. Pour l\'arc, il faut aussi tenir compte du rayon.' }, { a: P(R * d, p), m: 'L\'angle se retrouve au dénominateur. Un angle plus grand donne un arc plus long : on multiplie le rayon par l\'angle.' }, { a: P(p, d * R), m: 'Tu as divisé par le rayon. Un rayon plus grand donne un arc plus long : on multiplie.' }, { a: P(2 * R * p, d), m: 'C\'est ce qu\'on obtient avec le diamètre. La formule $\\ell = R\\,\\theta$ utilise le rayon.' }]; }
case 'Longueur d\'arc': return choix((t) => (/pi/.test(t) ? 'Ce nombre contient encore $\\pi$ : c\'est le quotient de l\'arc par l\'angle en degrés, ou un quotient à l\'envers. Convertis l\'angle en radians, puis calcule $R = \\frac{\\ell}{\\theta}$.' : 'Vérifie avec $\\ell = R\\,\\theta$ : multiplie cette distance par l\'angle en radians. Retrouves-tu la longueur de l\'arc ?'));
case 'Conversion radians-degrés': {
const [p, d] = lire(s), v = 180 * p / d, m = { [2 * v]: 'Tu as remplacé $\\pi$ par $360^\\circ$. C\'est un demi-tour qui mesure $\\pi$ radians.', [v / 2]: 'Tu as remplacé $\\pi$ par $90^\\circ$. C\'est un demi-tour qui mesure $\\pi$ radians.', [-v]: 'Vérifie le signe : la conversion multiplie par un nombre positif, elle garde le signe de l\'angle.' }, A = 'On remplace $\\pi$ par $180^\\circ$, puis on calcule. Ajouter ou retirer un demi-tour change l\'angle.';
return Object.keys(m).map((k) => ({ a: o.decimal(+k), m: m[k] })).concat([{ a: o.decimal(v + 180), m: A }], choix((t) => m[Number(t.replace(/\^.*$/, '').replace('{,}', '.'))] || A));
}
case 'Conversion degrés-radians': {
const D = +s.match(/\$(-?\d+)\^/)[1], l = [[D, 360, 'Tu as divisé par $360$. C\'est $180^\\circ$, un demi-tour, qui correspond à $\\pi$ radians.'], [D, 90, 'Tu as divisé par $90$. C\'est $180^\\circ$, un demi-tour, qui correspond à $\\pi$ radians.'], [Math.sign(D) * 180, Math.abs(D), 'La fraction est à l\'envers : on multiplie les degrés par $\\frac{\\pi}{180}$.'], [-D, 180, 'Vérifie le signe : la conversion multiplie par un nombre positif, elle garde le signe de l\'angle.']];
return l.map(([a, b, m]) => ({ a: P(a, b), m })).concat(choix((t) => { const [p, d] = lire(t); return (l.find(([a, b]) => p * b === a * d) || [])[2]; }));
}
case 'Trouver l\'erreur : signe d\'un sinus': return ['1', '2', '3', '4', '5'].filter((a) => a !== q.answer).map((a) => ({ a, m: 'Refais le calcul depuis la première ligne. Pour chaque ligne, demande-toi aussi si l\'intervalle de $x$ a été utilisé.' }));
case 'Corriger l\'erreur : signe d\'un sinus': { const [n, d] = sig(s)[0], b = Math.round(Math.sqrt(d * d - n * n)); return [{ a: o.fraction(b, d), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Place l\'intervalle de $x$ sur le cercle.' }, { a: o.fraction(b * b, d * d), m: 'C\'est le carré du sinus. Il reste à prendre la racine carrée, puis à choisir le signe.' }, { a: o.fraction(n, d), m: 'C\'est la valeur du cosinus, donnée dans l\'énoncé.' }]; }
case 'Angles associés': {
const S = sig(s.slice(0, s.indexOf('Calculer'))), d = S[0][1], K = { cos: S[0][0], sin: S[1][0] }, E = s.slice(s.indexOf('A = ')).split(/ \+ (?=\\(?:cos|sin))/).map((e) => { const f = /^(?:A = )?\\cos/.test(e) ? 'cos' : 'sin', demi = /frac/.test(e), g = demi ? (f === 'cos' ? 'sin' : 'cos') : f, t = 0.7, x = demi ? PI / 2 + (/ - x/.test(e) ? -t : t) : /pi/.test(e) ? PI + (/ - x/.test(e) ? -t : t) : -t; return [Math.sign(Math[f](x)) * K[g], K[f], K[g]]; });
const [[a, a0, a1], [b, b0, b1]] = E, SI = 'As-tu lu le **signe** de chaque valeur ? Place les deux points sur le cercle, écris les deux valeurs, puis additionne-les.', UN = 'C\'est la valeur de l\'une des deux expressions. $A$ est leur somme.', R = [[a0 + b0, 'As-tu tenu compte des symétries, ou seulement remplacé par $\\cos(x)$ et $\\sin(x)$ ? Dessine le cercle et place chaque point.'], [a1 + b1, SI], [a - b, SI], [b - a, SI], [-a - b, SI], [a, UN], [b, UN]];
return R.map(([v, m]) => ({ a: v === 0 ? '0' : o.fraction(v, d), m })).concat(choix((t) => (R.find(([v]) => pres(v / d, valeur(t))) || [0, 'Calcule séparément les deux expressions : symétrie, puis signe. Un cosinus et un sinus ne s\'échangent qu\'avec $\\frac{\\pi}{2}$.'])[1]));
}
case 'Angles associés à partir de $\\cos x$ et $\\sin x$': {
const [c, z] = [...s.matchAll(/= (-?\d\{,\}\d+)/g)].map((m) => Number(m[1].replace('{,}', '.'))), e = s.slice(s.indexOf('Calculer')), g = /cos/.test(e) !== /frac/.test(e) ? c : z, h = g === c ? z : c;
return [{ a: [o.decimal(-g), o.decimal(g)], m: 'Place d\'abord $x$ dans le bon quart du cercle, d\'après les signes de $\\cos x$ et de $\\sin x$. Place ensuite l\'autre point et lis le signe de la coordonnée cherchée.' }, { a: [o.decimal(h), o.decimal(-h)], m: 'As-tu pris la bonne coordonnée ? Le cosinus et le sinus ne s\'échangent que pour $\\frac{\\pi}{2} - x$ et $\\frac{\\pi}{2} + x$.' }];
}
case 'Réel associé dans $]-\\pi ; \\pi]$': {
const [p, d] = lire(s.slice(s.indexOf('que le réel'))), m = ((p % (2 * d)) + 3 * d) % (2 * d) - d === -d ? d : ((p % (2 * d)) + 3 * d) % (2 * d) - d, DEMI = 'Tu as retiré ou ajouté un nombre impair de fois $\\pi$. Un tour mesure $2\\pi$ : avec un demi-tour de trop, on est au point opposé.', DEHORS = 'Ce réel est bien associé au même point, mais il n\'est pas dans $]-\\pi ; \\pi]$. Il reste un tour à ajouter ou à retirer.', SENS = 'Vérifie : la différence entre ce réel et celui de l\'énoncé est-elle un multiple de $2\\pi$ ?';
const M = (n, e) => { const r = n * d - m * e; return Number.isInteger(r / (2 * d * e)) ? DEHORS : Number.isInteger(r / (d * e)) ? DEMI : SENS; };
return [{ a: P(m + d, d), m: DEMI }, { a: P(m - d, d), m: DEMI }, { a: P(m + 2 * d, d), m: DEHORS }, { a: P(m - 2 * d, d), m: DEHORS }, { a: P(-m, d), m: SENS }].concat(choix((t) => M(...lire(t))));
}
case 'Retrouver le point associé à un réel': {
const n = +s.match(/partagé en (\d+) arcs/)[1], K = Object.fromEntries([...s.matchAll(/([A-D]) en (\d+)/g)].map((m) => [m[1], +m[2]])), [p, d] = lire(s.slice(s.indexOf('x = '))), k = ((p * n / d / 2) % n + n) % n;
return choix((t) => { const j = K[t.match(/[A-D]$/)[0]]; return pres((j - k + n) % n, n / 2) ? 'C\'est le point où l\'on arrive en se trompant d\'un demi-tour. As-tu bien retiré des tours complets, de $2\\pi$ chacun ?' : pres((j + k) % n, 0) ? 'C\'est le point où l\'on arrive en tournant dans l\'autre sens. Vérifie le signe du réel et le sens direct.' : 'Écris un tour, $2\\pi$, avec le même dénominateur que $x$. Combien de tours peut-on retirer ou ajouter ? Compte ensuite les arcs depuis $I$.'; });
}
case 'Angle interceptant un arc': { const R = +s.match(/rayon \$(\d+)\$/)[1], [p, d] = lire(s.slice(s.indexOf('longueur $'))); return [{ a: P(p * R, d), m: 'Tu as multiplié la longueur par le rayon. De $\\ell = R\\,\\theta$, on tire $\\theta$ par une division.' }, { a: P(R * d, p), m: 'Le quotient est à l\'envers : on cherche combien de rayons mesure l\'arc.' }, { a: P(p, d), m: 'C\'est la longueur de l\'arc divisée par $\\pi$. Il faut encore tenir compte du rayon.' }, { a: P(p, 2 * R * d), m: 'C\'est ce qu\'on obtient avec le diamètre. La formule $\\ell = R\\,\\theta$ utilise le rayon.' }]; }
case 'Calcul avec des valeurs remarquables': {
const [, x, k, y, z] = s.match(/\\cos\\left\((.*?)\\right\) \+ (\d)\\sin\\left\((.*?)\\right\) - \\cos\\left\((.*?)\\right\)/), v = (t, f) => { const [p, d] = lire(t); return Math.round(2 * Math[f](p * PI / d)); }, a = v(x, 'cos'), b = v(y, 'sin'), c = v(z, 'cos'), F = (n) => (n ? o.fraction(n, 2) : '0');
return [{ a: F(a + k * b + c), m: 'As-tu bien **soustrait** le dernier cosinus ? Soustraire un nombre négatif, c\'est ajouter son opposé.' }, { a: F(a - k * b - c), m: 'Vérifie le signe du sinus : le point est-il au-dessus ou en dessous de l\'axe des abscisses ?' }, { a: F(-a + k * b - c), m: 'Vérifie le signe du premier cosinus : le point est-il à droite ou à gauche de l\'axe des ordonnées ?' }, { a: F(a + b - c), m: `Le sinus est multiplié par $${k}$ : cette multiplication se fait avant d'additionner.` }, { a: F((a + k * b - c) * 2), m: 'As-tu gardé le dénominateur $2$ jusqu\'au bout ?' }];
}
case 'Méthode d\'Archimède : polygone régulier inscrit': {
const R = +s.match(/rayon \$(\d+)\$/)[1], n = +s.match(/\((\d) côtés\)/)[1], r = n === 3 ? 3 : 2, X = (c) => (n === 6 ? o.decimal(c) : `${c === 1 ? '' : o.decimal(c)}√${r}`);
return [{ a: X(R), m: 'C\'est la longueur d\'un seul côté. Le périmètre les additionne tous.' }, { a: X(n * R / 2), m: `Tu as utilisé $AH$, la moitié d'un côté. Un côté mesure $2 \\times AH$.` }, ...(n === 4 ? [] : [{ a: n === 3 ? String(3 * R) : `${6 * R}√3`, m: 'C\'est ce qu\'on obtient avec le cosinus. $[AH]$ est le côté **opposé** à l\'angle $\\widehat{AOH}$.' }]), { a: `${2 * R}π`, m: 'C\'est la longueur du cercle. On demande celle du polygone, un peu plus petite.' }];
}
default: return [];
}
};
const DEMOS = [
{ sujet: '$\\cos\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$ et $\\sin\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{\\sqrt{3}}{2}$', etapes: ['Soit $M$ le point associé à $\\dfrac{\\pi}{3}$ et $H$ son projeté orthogonal sur $(OI)$. Comme $OI = OM = 1$, le triangle $OIM$ est isocèle en $O$.', 'De plus, l\'angle en $O$ mesure $60^\\circ$, donc les deux autres aussi : ce triangle isocèle est équilatéral.', 'Dans ce triangle équilatéral, la hauteur $[MH]$ est aussi une médiane : $H$ est le milieu de $[OI]$.', 'Ainsi $OH = \\dfrac{1}{2}$ : c\'est l\'abscisse de $M$, donc le cosinus.', 'Avec ce cosinus, la relation $\\cos^2 + \\sin^2 = 1$ donne un sinus dont le carré est $\\dfrac{3}{4}$.', 'Or $M$ est au-dessus de l\'axe des abscisses : ce sinus est positif, il vaut $\\dfrac{\\sqrt{3}}{2}$.'], retenir: 'La clé est le triangle équilatéral $OIM$ : il donne le cosinus, et la relation donne le sinus.', indice: 'De quel triangle part-on ? Sa nature est prouvée avant d\'être utilisée.' },
{ sujet: '$\\cos\\left(\\dfrac{\\pi}{4}\\right)$ et $\\sin\\left(\\dfrac{\\pi}{4}\\right)$ sont égaux à $\\dfrac{\\sqrt{2}}{2}$', etapes: ['Le point $M$ associé à $\\dfrac{\\pi}{4}$ est au milieu de l\'arc qui va de $I$ à $J$ : il est sur la droite d\'équation $y = x$.', 'Par conséquent, son abscisse et son ordonnée sont égales. On note $c$ ce nombre.', 'Avec cette notation, la relation $\\cos^2 + \\sin^2 = 1$ s\'écrit $2c^2 = 1$.', 'On en tire $c^2 = \\dfrac{1}{2}$ : il y a deux valeurs possibles, $\\dfrac{\\sqrt{2}}{2}$ et $-\\dfrac{\\sqrt{2}}{2}$.', 'Or $M$ est à droite de l\'axe des ordonnées : on garde la valeur positive.'], retenir: 'La clé est la droite $y = x$ : elle donne deux coordonnées égales.', indice: 'Où se trouve le point ? C\'est de sa position que vient l\'égalité du cosinus et du sinus.' },
{ sujet: 'le périmètre d\'un polygone régulier à $n$ côtés, inscrit dans un cercle de centre $O$ et de rayon $R$, est $2nR\\sin\\left(\\dfrac{\\pi}{n}\\right)$', etapes: ['Soit $[AB]$ un côté. Les $n$ côtés sont vus de $O$ sous le même angle, donc $\\widehat{AOB} = \\dfrac{2\\pi}{n}$.', 'La hauteur $[OH]$ du triangle isocèle $OAB$ partage cet angle en deux angles égaux : $\\widehat{AOH} = \\dfrac{\\pi}{n}$.', 'Dans le triangle $OAH$ rectangle en $H$, ce demi-angle a pour côté opposé $[AH]$, donc $AH = R\\sin\\left(\\dfrac{\\pi}{n}\\right)$.', '$H$ est aussi le milieu de $[AB]$ : en doublant $AH$, on trouve $AB = 2R\\sin\\left(\\dfrac{\\pi}{n}\\right)$.', 'Il reste à multiplier la longueur de ce côté par le nombre de côtés.'], retenir: 'La clé est de couper le triangle isocèle $OAB$ en deux triangles rectangles.', indice: 'On cherche d\'abord un angle, puis une longueur, puis le périmètre.' }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1G1(q, o) { const vus = new Set([String(q.answer), String(q.answer).replace('.', ',')]); return fautes(q, o).map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(t) && vus.add(t)), m })).filter((x) => x.a.length); },
familles_1G1() {
return {
1: [
() => {
const l = pick([1, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 7.5]), sens = pick([1, 1, -1]), k = quart(sens * l), P = ['I', 'J', 'K', 'L'], arc = (i) => `Entre $${P[i]}$ et $${P[(i + 1) % 4]}$`, inv = quart(-sens * l);
const f = BASE + [0, 1, 2, 3].map((i) => point(pt(i * PI / 2)) + T(125 + [107, 12, -107, 12][i], 125 + [-8, -101, -8, 110][i], P[i], { g: 700, h: 1 })).join('') + T(114, 140, 'O', { g: 700 });
return qcm({
title: 'Enrouler un fil autour du cercle', skill: 'Associer un réel à un point du cercle trigonométrique',
statement: `On attache au point $I$ le bout d'un fil de longueur $${nb(l)}$, puis on l'enroule bien serré autour de ce cercle de rayon $1$, dans le sens ${sens > 0 ? 'direct (inverse des aiguilles d\'une montre)' : 'des aiguilles d\'une montre'}.${fig('Cercle de centre O et de rayon 1. Points placés tous les quarts de tour, dans le sens direct : I à droite, J en haut, K à gauche, L en bas.', f)}Sur quel quart du cercle se trouve l'autre bout du fil ?`,
bon: arc(k), faux: melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => [arc(i), i === inv ? 'On arrive ici en tournant dans l\'autre sens. Relis dans quel sens on enroule le fil, et retrouve ce sens sur la figure.' : `Un quart de tour mesure $\\frac{\\pi}{2} \\approx 1{,}57$. Combien de quarts de tour complets la longueur $${nb(l)}$ contient-elle ?`]),
hint1: 'Quelle est la longueur du cercle entier ? Et celle d\'un quart de cercle ?', hint2: 'En partant de $I$, un quart de tour mesure environ $1{,}57$, un demi-tour $3{,}14$, trois quarts de tour $4{,}71$ et un tour $6{,}28$.',
solution: `Le cercle a pour rayon $1$ : un quart de tour mesure $\\dfrac{\\pi}{2} \\approx 1{,}57$.\n\n${l > 2 * PI ? `Le fil fait d'abord un tour complet ($6{,}28$), et il en reste environ $${nb(Math.round((l - 6.28) * 100) / 100)}$.` : `La longueur $${nb(l)}$ est comprise entre $${nb([0, 1.57, 3.14, 4.71][Math.floor(l / (PI / 2))])}$ et $${nb([1.57, 3.14, 4.71, 6.28][Math.floor(l / (PI / 2))])}$.`} En tournant dans le sens ${sens > 0 ? 'direct' : 'des aiguilles d\'une montre'}, le bout du fil est ${arc(k).replace('Entre', 'entre')}.${sens < 0 ? ` C'est le point associé au réel $-${nb(l)}$.` : ` C'est le point associé au réel $${nb(l)}$.`}`
});
},
() => {
const [a, b] = pick([[3, 4], [4, 3]]), u = a * pick([-1, 1]), v = b * pick([-1, 1]), cos = pick([true, false]), M = [125 + 19 * u, 125 - 19 * v], r = cos ? u : v, w = cos ? v : u;
let g = ''; for (let i = -6; i <= 6; i++) g += L(125 + 19 * i, 11, 125 + 19 * i, 239, { c: C.gris, w: 0.5 }) + L(11, 125 + 19 * i, 239, 125 + 19 * i, { c: C.gris, w: 0.5 });
const N = (x) => txt(x / 5), car = (n) => `${Math.abs(n)} carreaux`;
return exo({
title: 'Cosinus et sinus lus sur un quadrillage', skill: 'Lire un cosinus ou un sinus comme une coordonnée',
statement: `Voici le cercle trigonométrique de centre $O$. Le point $M$ est associé à un réel $x$.${fig(`Cercle trigonométrique sur un quadrillage dont le carreau mesure 0,2. Le point M est à ${car(u)} à ${u > 0 ? 'droite' : 'gauche'} du centre O et ${car(v)} plus ${v > 0 ? 'haut' : 'bas'}.`, g + BASE + point(M, C.bleu) + T(M[0] + 14 * Math.sign(u), M[1] - 6 * Math.sign(v) + (v < 0 ? 9 : 0), 'M', { g: 700, c: C.bleu, t: 15, h: 1 }) + T(114, 140, 'O', { g: 700, h: 1 }) + T(231, 141, '1', { h: 1 }) + T(115, 24, '1', { h: 1 }))}Lire la valeur de $\\${cos ? 'cos' : 'sin'}(x)$.`, answer: rep(r / 5),
hint1: 'Une coordonnée se lit horizontalement, l\'autre verticalement. Laquelle est demandée ?', hint2: 'De $O$ à la graduation $1$, il y a $5$ carreaux. Combien vaut un carreau ?',
solution: `${cos ? 'Le cosinus de $x$ est l\'**abscisse**' : 'Le sinus de $x$ est l\'**ordonnée**'} de $M$.\n\nLe rayon mesure $1$ et compte $5$ carreaux : un carreau vaut $0{,}2$. Le point $M$ est à $${Math.abs(r)}$ carreaux ${cos ? `à ${u > 0 ? 'droite' : 'gauche'} de l'axe des ordonnées` : `${v > 0 ? 'au-dessus' : 'en dessous'} de l'axe des abscisses`}, donc $\\${cos ? 'cos' : 'sin'}(x) = ${nb(r / 5)}$.`,
fautes: [{ a: [N(w), N(-w)].map((t) => t.replace('−', '-')), m: 'As-tu lu la bonne coordonnée ? Le cosinus est l\'abscisse (horizontale), le sinus est l\'ordonnée (verticale).' }, { a: [String(r), String(-r)], m: 'C\'est un nombre de carreaux. Un cosinus et un sinus sont compris entre $-1$ et $1$ : combien vaut un carreau ?' }, { a: [rep(r / 10), rep(-r / 10)], m: 'Compte les carreaux entre $O$ et la graduation $1$ : il n\'y en a pas dix.' }, { a: rep(-r / 5), m: 'À gauche de $O$, les abscisses sont négatives ; en dessous de $O$, les ordonnées le sont. De quel côté est $M$ ?' }]
});
},
() => {
const [p, q] = cherche(() => { const d = pick([5, 7, 8, 9, 10]); return [pick([rnd(-d + 1, -1), rnd(1, d - 1), rnd(1, d - 1), rnd(d + 1, 2 * d - 1)]), d]; }, ([a, d]) => pgcd(Math.abs(a), d) === 1 && a && (2 * a) % d !== 0), k = quart(p * PI / q), S = ['$\\cos(x) > 0$ et $\\sin(x) > 0$', '$\\cos(x) < 0$ et $\\sin(x) > 0$', '$\\cos(x) < 0$ et $\\sin(x) < 0$', '$\\cos(x) > 0$ et $\\sin(x) < 0$'];
const B = p < 0 ? [[-1, 1], [-1, 2], [0, 1]] : [[0, 1], [1, 2], [1, 1], [3, 2], [2, 1]], i = B.findIndex(([a, b], j) => B[j + 1] && a / b < p / q && p / q < B[j + 1][0] / B[j + 1][1]);
const bornes = p < 0 ? [['-\\pi', '-\\dfrac{\\pi}{2}'], ['-\\dfrac{\\pi}{2}', '0']][p / q < -0.5 ? 0 : 1] : [ang(...B[i]), ang(...B[i + 1])];
return qcm({
title: 'Signes du cosinus et du sinus', skill: 'Lire des signes sur le cercle trigonométrique',
statement: `On pose $x = ${ang(p, q)}$. Quels sont les signes de $\\cos(x)$ et de $\\sin(x)$ ?`, bon: S[k],
faux: melange([0, 1, 2, 3].filter((j) => j !== k)).map((j) => [S[j], `Avec ces signes, le point serait ${OU[j]} du cercle. Compare $x$ à ${p < 0 ? '$-\\frac{\\pi}{2}$, puis à $-\\pi$' : '$\\frac{\\pi}{2}$, à $\\pi$ et à $\\frac{3\\pi}{2}$'}.`]),
hint1: 'Dans quel quart du cercle se trouve le point associé à $x$ ?', hint2: `Un ${p < 0 ? 'quart de tour dans le sens indirect correspond à $-\\dfrac{\\pi}{2}$, un demi-tour à $-\\pi$' : 'quart de tour correspond à $\\dfrac{\\pi}{2}$, un demi-tour à $\\pi$, trois quarts de tour à $\\dfrac{3\\pi}{2}$'}.`,
solution: `On a $${bornes[0]} < ${ang(p, q)} < ${bornes[1]}$ : le point associé à $x$ est ${OU[k]} du cercle.\n\nSon abscisse est ${k === 0 || k === 3 ? 'positive' : 'négative'} et son ordonnée est ${k < 2 ? 'positive' : 'négative'} : ${S[k]}.`
});
},
() => {
const f = pick(['cosinus', 'sinus']), V = [['-\\dfrac{7}{9}', -7 / 9], ['\\dfrac{\\sqrt{5}}{3}', Math.sqrt(5) / 3], ['\\dfrac{\\pi}{4}', PI / 4], ['-1', -1], ['0{,}003', 0.003], ['1 - \\sqrt{2}', 1 - Math.SQRT2], ['\\dfrac{2\\pi}{7}', 2 * PI / 7], ['-\\dfrac{\\sqrt{7}}{3}', -Math.sqrt(7) / 3]], F = [['\\dfrac{9}{7}', 9 / 7], ['-\\dfrac{5}{4}', -1.25], ['\\dfrac{\\pi}{3}', PI / 3], ['\\dfrac{\\sqrt{5}}{2}', Math.sqrt(5) / 2], ['-\\dfrac{\\pi}{2}', -PI / 2], ['1{,}02', 1.02], ['1 - \\sqrt{5}', 1 - Math.sqrt(5)], ['-\\dfrac{\\sqrt{10}}{3}', -Math.sqrt(10) / 3]];
const n = rnd(1, 3), l = melange([...melange(V).slice(0, n), ...melange(F).slice(0, 4 - n)]);
return multi({
titre: 'Ces nombres peuvent-ils être un cosinus ou un sinus ?', competence: 'Connaître l\'encadrement d\'un cosinus et d\'un sinus',
sujet: `Un réel $x$ a pour ${f} l'un des nombres ci-dessous. Trouver tous ceux qui sont possibles.`, question: `Quels nombres peuvent être le ${f} d'un réel ?`,
propositions: l.map(([t, v]) => ({ t: `$${t}$`, v: Math.abs(v) <= 1, p: Math.abs(v) === 1 ? `C'est une valeur limite, atteinte par ${f === 'cosinus' ? '$\\cos(\\pi)$' : '$\\sin\\left(-\\dfrac{\\pi}{2}\\right)$'}.` : `${/pi|sqrt|frac/.test(t) ? `Ce nombre vaut environ $${nb(Math.round(v * 100) / 100)}$ : il` : 'Ce nombre'} ${Math.abs(v) < 1 ? 'est compris entre $-1$ et $1$' : `est ${v > 0 ? 'plus grand que $1$' : 'plus petit que $-1$'}`}.` })),
indice: 'Un cosinus et un sinus sont des coordonnées d\'un point du cercle trigonométrique. Où ce point peut-il se trouver ?', indice2: 'Un nombre qui contient $\\pi$ n\'est pas forcément un angle : calcule une valeur approchée de chaque nombre.'
});
}
],
2: [
() => {
const F = [['-x', (t) => -t, 'par rapport à l\'axe des abscisses', 'Ce choix garde la même abscisse. Est-ce le cas de $M$ et de $N$ ?'], ['\\pi - x', (t) => PI - t, 'par rapport à l\'axe des ordonnées', 'Ce choix garde la même hauteur. Est-ce le cas de $M$ et de $N$ ?'], ['\\pi + x', (t) => PI + t, 'par rapport au centre $O$', 'Ce choix mène au point diamétralement opposé. Est-ce le cas de $M$ et de $N$ ?'], ['\\dfrac{\\pi}{2} - x', (t) => PI / 2 - t, 'par rapport à la droite d\'équation $y = x$', 'Ce choix échange l\'abscisse et l\'ordonnée. Est-ce le cas de $M$ et de $N$ ?']];
const i = rnd(0, 3), t = cherche(() => rnd(15, 340) * PI / 180, (x) => Math.min(...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => Math.abs(x - k * PI / 4))) > 0.2), n = F[i][1](t), J = i === 3 ? L(...pt(PI / 4, 112), ...pt(5 * PI / 4, 112), { c: C.gris, w: 1.3, d: '6 4' }) : '';
const sym = F[i][2].replace(/\$/g, '');
return qcm({
title: 'Reconnaître une symétrie sur le cercle', skill: 'Utiliser les symétries du cercle trigonométrique',
statement: `Sur ce cercle trigonométrique, le point $M$ est associé au réel $x$. Le point $N$ est son symétrique ${F[i][2]}.${fig(`Cercle trigonométrique de centre O. M est ${OU[quart(t)]}, N est ${OU[quart(n)]}. N est le symétrique de M ${sym}.`, BASE + J + L(...pt(t), ...pt(n), { c: C.gris, w: 1.4, d: '3 4' }) + point(pt(t), C.bleu) + point(pt(n), C.rouge) + NOM(t, 'M', C.bleu) + NOM(n, 'N', C.rouge) + T(114, i === 3 || (i === 2 && quart(t) % 2 === 0) ? 118 : 140, 'O', { g: 700, h: 1 }))}À quel réel le point $N$ est-il associé ?`,
bon: `$${F[i][0]}$`, faux: melange(F.filter((_, j) => j !== i)).map((x) => [`$${x[0]}$`, x[3]]),
hint1: 'Compare les coordonnées de $M$ et de $N$ : lesquelles sont égales, opposées ou échangées ?', hint2: ['$M$ et $N$ sont à la même distance de $I$ en suivant le cercle, mais de part et d\'autre.', 'Pour aller en $N$, on peut faire un demi-tour depuis $I$, puis repartir en arrière.', 'De $M$ à $N$, on fait un demi-tour.', 'De $J$ à $N$, on parcourt le même chemin que de $I$ à $M$, dans l\'autre sens.'][i],
solution: ['$M$ et $N$ ont la même abscisse et des ordonnées opposées. Depuis $I$, on parcourt le même arc dans l\'autre sens : le réel est $-x$.', '$M$ et $N$ ont la même ordonnée et des abscisses opposées. On fait un demi-tour, puis on recule de $x$ : le réel est $\\pi - x$.', '$M$ et $N$ sont diamétralement opposés. On ajoute un demi-tour à $x$ : le réel est $\\pi + x$.', 'La symétrie échange $I$ et $J$, donc l\'abscisse et l\'ordonnée. On part de $J$ et on recule de $x$ : le réel est $\\dfrac{\\pi}{2} - x$.'][i] + '\n\nLes réels obtenus en ajoutant des tours conviennent aussi, mais ils ne sont pas proposés.'
});
},
() => {
const D = (x) => x * PI / 180, r3 = (x) => Math.round(x * 1000) / 1000, p = prenom();
const [deg, a, f, k, V] = cherche(() => { const d = pick([true, false]), n = d ? 5 * rnd(3, 16) : pick([1, 2, 2.5, 3, 3.5, 4, 5, 6]), h = pick(['cos', 'sin']), g = h === 'cos' ? 'sin' : 'cos', x = d ? D(n) : n, y = d ? n : D(n); return [d, n, h, rnd(0, 2), [Math[h](x), Math[h](y), Math[g](x)].map(r3)]; }, ([, n, , , v]) => ![30, 45, 60].includes(n) && Math.abs(v[0] - v[1]) > 0.05 && Math.abs(v[0] - v[2]) > 0.05 && Math.abs(v[1] - v[2]) > 0.05 && v.every((x) => Math.abs(x) > 0.02));
const N = { cos: 'cosinus', sin: 'sinus' }, g = f === 'cos' ? 'sin' : 'cos', A = ['Ce résultat est juste.', `La calculatrice est réglée en ${deg ? 'radians' : 'degrés'}, il faut la régler en ${deg ? 'degrés' : 'radians'}.`, `Le réglage est bon, mais c'est le ${N[g]} qui a été calculé.`, `La calculatrice est réglée en ${deg ? 'degrés' : 'radians'}, il faut la régler en ${deg ? 'radians' : 'degrés'}.`];
const quoi = deg ? `d'un angle de $${a}^\\circ$` : `du réel $${nb(a)}$`, t = deg ? D(a) : a;
return qcm({
title: 'Une calculatrice bien réglée ?', skill: 'Distinguer degrés et radians',
statement: `${p.nom} cherche une valeur approchée du **${N[f]}** ${quoi}. Sa calculatrice affiche environ $${nb(V[k])}$. Que penser de ce résultat ?\n\n*Se servir d'une calculatrice pour vérifier.*`, bon: A[k],
faux: melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => [A[i], [`Place cet angle sur le cercle : son ${N[f]} peut-il être proche de $${nb(V[k])}$ ? Refais aussi le calcul après avoir vérifié le réglage.`, `Refais le calcul avec la calculatrice réglée en ${deg ? 'radians' : 'degrés'} : retrouves-tu $${nb(V[k])}$ ?`, `Calcule aussi le ${N[g]}, avec le bon réglage : retrouves-tu $${nb(V[k])}$ ?`, deg ? 'Un angle donné avec le signe $^\\circ$ est en degrés : quel réglage lui convient ?' : 'Un réel, sans le signe $^\\circ$, se lit en radians : quel réglage lui convient ?'][i]]),
hint1: deg ? 'Place cet angle sur le cercle. Quel réglage faut-il pour un angle en degrés ?' : 'Place ce réel sur le cercle. Quel réglage faut-il pour un réel ?', hint2: deg ? 'Fais trois essais : la bonne touche en degrés, puis en radians, puis l\'autre touche en degrés.' : 'Fais trois essais : la bonne touche en radians, puis en degrés, puis l\'autre touche en radians.',
solution: `${deg ? 'L\'angle est donné en degrés : la calculatrice doit être réglée en degrés' : 'Un réel se lit en radians : la calculatrice doit être réglée en radians'}. On trouve alors un ${N[f]} proche de $${nb(V[0])}$.\n\n${[`C'est ce qui est affiché : le résultat est juste. Le point est ${OU[quart(t)]} du cercle, ce qui confirme le signe.`, `Avec l'autre réglage, on obtient $${nb(V[1])}$ : c'est ce qui est affiché. Il faut changer le réglage.`, `Avec le même réglage, le ${N[g]} est proche de $${nb(V[2])}$ : c'est ce qui est affiché. La touche n'est pas la bonne.`][k]}`
});
},
() => {
const s = pick([true, false]), q = pick([5, 7, 8, 9, 10, 11, 12]), p = cherche(() => rnd(1, q - 1), (a) => pgcd(a, q) === 1 && 2 * a !== q), n = s ? q - p : 2 * q - p, x = ang(p, q), I = s ? '[0 ; \\pi]' : '[0 ; 2\\pi[';
return exo({
title: 'Deux réels de même sinus ou de même cosinus', skill: 'Utiliser une symétrie du cercle trigonométrique',
statement: `Deux réels différents de l'intervalle $${I}$ ont le même **${s ? 'sinus' : 'cosinus'}**. L'un est $${x}$. Quel est l'autre ?${RAD}`, answer: brut(n, q),
hint1: `Place le point associé au réel donné. Quel autre point du cercle a la même ${s ? 'ordonnée' : 'abscisse'} ?`, hint2: s ? 'Les deux points sont à la même hauteur : ils sont symétriques par rapport à l\'axe des ordonnées.' : 'Les deux points sont sur la même verticale : ils sont symétriques par rapport à l\'axe des abscisses. Choisis ensuite le réel dans le bon intervalle.',
solution: s ? `Deux points qui ont la même ordonnée sont symétriques par rapport à l'axe des ordonnées. L'autre réel est donc $\\pi - ${x} = ${ang(n, q)}$, qui est bien dans $[0 ; \\pi]$.` : `Deux points qui ont la même abscisse sont symétriques par rapport à l'axe des abscisses : l'autre point est associé à $-${x}$.\n\nDans $[0 ; 2\\pi[$, on ajoute un tour : $2\\pi - ${x} = ${ang(n, q)}$.`,
fautes: s ? [{ a: brut(q + p, q), m: 'Ce réel est associé au point diamétralement opposé : son sinus est l\'opposé de celui de l\'énoncé. Et il dépasse $\\pi$.' }, { a: [brut(-p, q), brut(2 * q - p, q)], m: 'Ce réel a le même cosinus, mais on cherche le même sinus : les deux points doivent être à la même hauteur.' }, { a: brut(q - 2 * p, 2 * q), m: 'Avec $\\frac{\\pi}{2} - x$, le sinus et le cosinus sont échangés. Quelle symétrie garde la même hauteur ?' }]
: [{ a: brut(-p, q), m: 'Ce réel a bien le même cosinus, mais il n\'est pas dans l\'intervalle demandé. Ajoute un tour.' }, { a: [brut(q - p, q), brut(q + p, q)], m: 'Le cosinus de ce réel est l\'opposé de celui de l\'énoncé. On cherche deux points sur la même verticale.' }]
});
}
],
3: [
() => {
const p = prenom(), K = [[-1, '\\pi - '], [1, '\\pi + '], [2, '2\\pi - ']], VAL = { 3: ['\\dfrac{1}{2}', '\\dfrac{\\sqrt{3}}{2}'], 4: ['\\dfrac{\\sqrt{2}}{2}', '\\dfrac{\\sqrt{2}}{2}'], 6: ['\\dfrac{\\sqrt{3}}{2}', '\\dfrac{1}{2}'] };
const num = (q, j) => [q - 1, q + 1, 2 * q - 1][j], sg = (f, j) => (f === 'cos' ? [-1, -1, 1] : [1, -1, -1])[j], e = rnd(1, 4), [f, q, j, z, k] = cherche(() => [pick(['cos', 'sin']), pick([3, 4, 6]), rnd(0, 2), rnd(0, 2), rnd(1, 3)], ([F, , a, b]) => sg(F, a) !== sg(F, b));
const N = num(q, j) + 2 * k * q, x = ang(N, q), a1 = e === 1 ? z : j, a2 = e === 2 ? z : a1, s3 = sg(f, a2) * (e === 3 ? -1 : 1), i = f === 'cos' ? 0 : 1, v = e === 4 ? (q === 4 ? '\\dfrac{1}{2}' : VAL[q][1 - i]) : VAL[q][i], m = (s) => (s < 0 ? '-' : ''), T2 = k === 1 ? '2\\pi' : `${k} \\times 2\\pi`, juste = sg(f, j);
const l = [`$${x} = ${ang(num(q, a1), q)} + ${T2}$`, `$${ang(num(q, a1), q)} = ${K[a2][1]}${ang(1, q)}$`, `$${fn(f, x)} = ${m(s3)}${fn(f, ang(1, q))}$`, `$${fn(f, x)} = ${m(s3)}${v}$`];
return exo({
title: 'Repérer la ligne fausse dans un calcul de valeur exacte', skill: 'Contrôler un calcul avec les angles associés',
statement: `${p.nom} calcule $${fn(f, x)}$. ${p.il === 'il' ? 'Il' : 'Elle'} se trompe une fois, puis continue sans s'en apercevoir.\n\n${l.map((t, n) => `**Ligne ${n + 1}** : ${t}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ? *Écrire seulement son numéro.*`, answer: String(e),
hint1: 'Contrôle une ligne à la fois : une égalité entre deux réels se vérifie avec un même dénominateur, un signe se lit sur le cercle.', hint2: `Un tour s'écrit $2\\pi = \\dfrac{${2 * q}\\pi}{${q}}$, et un demi-tour $\\pi = \\dfrac{${q}\\pi}{${q}}$.`,
solution: `La première ligne fausse est la ligne $${e}$. ${[`En effet, $${ang(num(q, a1), q)} + ${T2} = ${ang(num(q, a1) + 2 * k * q, q)}$.`, `En effet, $${K[a2][1]}${ang(1, q)} = ${ang(num(q, a2), q)}$.`, `Le point est ${OU[quart(num(q, j) * PI / q)]} du cercle : son ${f === 'cos' ? 'cosinus' : 'sinus'} est ${juste < 0 ? 'négatif' : 'positif'}.`, `En effet, $${fn(f, ang(1, q))} = ${VAL[q][i]}$.`][e - 1]}\n\n**Calcul corrigé.** $${x} = ${ang(num(q, j), q)} + ${T2}$ et $${ang(num(q, j), q)} = ${K[j][1]}${ang(1, q)}$. Donc
$$${fn(f, x)} = ${m(juste)}${fn(f, ang(1, q))} = ${m(juste)}${VAL[q][i]}$$`,
fautes: [1, 2, 3, 4].filter((n) => n !== e).map((n) => ({ a: String(n), m: 'Ce n\'est pas la première ligne fausse. Reprends depuis le début : refais chaque calcul toi-même, puis compare.' }))
});
},
() => {
const d = pick(DEMOS);
return ordre({ titre: 'Une démonstration à remettre dans l\'ordre', competence: 'Rédiger une démonstration du chapitre', sujet: `On veut démontrer que ${d.sujet}.`, etapes: d.etapes, retenir: d.retenir, indice: d.indice, redaction: true });
},
() => {
const [a, b, sud] = cherche(() => [rnd(20, 65), rnd(3, 45), pick([true, false])], ([u, v, z]) => { const D = z ? u + v : u - v, x = 640 * D * PI / 180; return D >= 8 && D !== 45 && D !== 90 && Math.abs(x - Math.floor(x) - 0.5) > 0.25 && Math.round(x) === Math.round(640 * D * 3.14 / 180); }), D = sud ? a + b : a - b, d = Math.round(640 * D * PI / 180) * 10, S = Math.round(640 * (sud ? Math.abs(a - b) : a + b) * PI / 180) * 10;
return exo({
title: 'Distance le long d\'un méridien', skill: 'Calculer une longueur d\'arc avec un angle en degrés',
statement: `Un avion part d'une ville de latitude $${a}^\\circ$ nord. Il suit un méridien, droit vers le sud, jusqu'à une ville de latitude $${b}^\\circ$ ${sud ? 'sud' : 'nord'}. On assimile la Terre à une sphère de rayon $6\\,400$ km, et on néglige l'altitude de l'avion. Quelle distance parcourt-il, en km ? Arrondir à la dizaine.`, answer: String(d),
hint1: 'Un méridien est un demi-cercle dont le centre est celui de la Terre. De quel angle l\'avion tourne-t-il autour de ce centre ?', hint2: `L'angle est de $${D}^\\circ$. Convertis-le en radians avant d'utiliser $\\ell = R\\,\\theta$.`,
solution: `${sud ? `Les deux villes sont de part et d'autre de l'équateur : l'angle au centre est $${a} + ${b} = ${D}$ degrés.` : `Les deux villes sont du même côté de l'équateur : l'angle au centre est $${a} - ${b} = ${D}$ degrés.`}\n\nEn radians, $\\theta = ${D} \\times \\dfrac{\\pi}{180}$. La distance est\n$$\\ell = 6\\,400 \\times ${D} \\times \\frac{\\pi}{180} \\approx ${nb(d)}$$\nL'avion parcourt environ $${nb(d)}$ km.`,
fautes: [{ a: String(6400 * D), m: 'La formule $\\ell = R\\,\\theta$ n\'est vraie qu\'avec un angle en radians. Le tour de la Terre mesure environ $40\\,000$ km : ce résultat est impossible.' }, { a: String(S), m: `As-tu bien l'angle entre les deux villes ? Fais un dessin avec l'équateur et les deux latitudes : ${sud ? 'sont-elles du même côté' : 'sont-elles de part et d\'autre'} ?` }, { a: String(Math.round(640 * a * PI / 180) * 10), m: 'C\'est la distance entre la ville de départ et l\'équateur. L\'avion s\'arrête-t-il là ?' }, { a: String(2 * d), m: 'C\'est ce qu\'on obtient avec le diamètre. La formule $\\ell = R\\,\\theta$ utilise le rayon.' }]
});
}
],
4: [
() => {
const [R, r, [a, b, c], m] = cherche(() => [pick([27, 30, 33, 36]), 2 * rnd(6, 11), pick([[1, 3, 0.5], [2, 3, -0.5], [1, 1, -1], [4, 3, -0.5], [5, 3, 0.5]]), rnd(0, 3)], ([u, v, [x, y, z], t]) => (u * x) % y === 0 && u - v >= 5 && (t > 0 || x > 1) && v * (1 - z) !== u && new Set([u - v * z, u + v * z, u * (1 - z), v * (1 - z), v / 2]).size === 5), d = R * a / b + 2 * m * R, h = R - r * c;
const y = 130 + 80 * r / R, f = L(20, 210, 240, 210, { w: 2.5 }) + cercle(130, 130, 80, { w: 3 }) + cercle(130, 130, 4, { fond: C.encre, f: 1 }) + L(130, 130, 130, y, { c: C.rouge, w: 1.8 }) + point([130, y], C.rouge) + T(140, (130 + y) / 2 + 8, `${r} cm`, { c: C.rouge, a: 'start', h: 1 }) + L(130, 130, 63, 87, { c: C.bleu, w: 1.8 }) + T(98, 92, `${R} cm`, { c: C.bleu, a: 'start', h: 1 }) + fleche([215, 60], [255, 60], { c: C.gris });
return exo({
title: 'Le réflecteur d\'une roue de vélo', skill: 'Modéliser une rotation avec le cercle trigonométrique',
statement: `Une roue de vélo a pour rayon $${R}$ cm. Un réflecteur est fixé sur un rayon, à $${r}$ cm de l'axe. Au départ, il est juste en dessous de l'axe.${fig(`Roue de rayon ${R} cm posée sur le sol. Le réflecteur est à la verticale sous l'axe, à ${r} cm de lui. Une flèche indique que le vélo part vers la droite.`, f)}Le vélo avance de $${d}\\pi$ cm, sans glisser. À quelle hauteur du sol se trouve alors le réflecteur, en cm ?`, answer: rep(h),
hint1: 'Quand la roue avance sans glisser, la distance parcourue est égale à la longueur d\'arc dont le bord de la roue a tourné. Quel est alors l\'angle, en radians ?', hint2: `Divise $${d}\\pi$ par $${R}$, puis retire les tours complets. Compare ensuite la hauteur du réflecteur à celle de l'axe.`,
solution: `**L'angle.** C'est le bord qui roule :
$$\\theta = \\dfrac{\\ell}{R} = \\dfrac{${d}\\pi}{${R}} = ${ang(d, R)}$$
${m ? `La roue a fait ${m === 1 ? 'un tour complet' : `$${m}$ tours complets`}, et il reste $${ang(a, b)}$.` : 'C\'est moins d\'un tour.'}\n\n**La hauteur.** L'axe est à $${R}$ cm du sol. ${b === 1 ? `Après un demi-tour, le réflecteur est juste au-dessus de l'axe : $${R} + ${r} = ${h}$.` : `Le réflecteur est parti du bas. Quand la roue a tourné de $${ang(a, b)}$, il est ${c > 0 ? 'en dessous' : 'au-dessus'} de l'axe, et le rayon qui le porte fait un angle de $\\dfrac{\\pi}{3}$ avec la verticale. L'écart vertical est $${r} \\times \\cos\\left(\\dfrac{\\pi}{3}\\right) = ${r / 2}$ cm : $${R} ${c > 0 ? '-' : '+'} ${r / 2} = ${h}$.`}\n\nLe réflecteur est à $${h}$ cm du sol.`,
fautes: [{ a: rep(R - r), m: 'C\'est la hauteur du réflecteur au départ. De quel angle la roue a-t-elle tourné, une fois les tours complets retirés ?' }, ...(b === 1 ? [] : [{ a: rep(R + r * c), m: 'C\'est ce qu\'on trouve quand le réflecteur part du point le plus haut. Où est-il au départ ?' }]), { a: rep(R * (1 - c)), m: 'C\'est la hauteur d\'un point du bord de la roue. À quelle distance de l\'axe est le réflecteur ?' }, { a: rep(r * (1 - c)), m: 'L\'axe est à une hauteur égale au rayon de la roue, pas à la distance entre l\'axe et le réflecteur.' }, { a: rep(r / 2), m: b === 1 ? 'Dessine la position du réflecteur après cette rotation : est-il au-dessus, en dessous ou à côté de l\'axe ?' : 'C\'est l\'écart vertical entre le réflecteur et l\'axe. Il reste à en déduire la hauteur au-dessus du sol.' }, { a: String(R), m: 'C\'est la hauteur de l\'axe. Le réflecteur est-il à cette hauteur après cette rotation ?' }]
});
},
() => {
const [a, b] = cherche(() => { const n = rnd(5, 15); return [rnd(2, n - 1), n]; }, ([u, v]) => pgcd(u, v) === 1), n = a % 2 ? 2 * b : b, tr = n * a / 2 / b, qs = pick([true, true, false]) || tr === 1;
return exo({
title: 'Des sauts réguliers autour du cercle', skill: 'Utiliser les multiples de 2π',
statement: `Une puce part du point $I(1 ; 0)$ du cercle trigonométrique. À chaque saut, elle avance d'un arc de longueur $${ang(a, b)}$, toujours dans le sens direct. ${qs ? 'Après combien de sauts revient-elle **pour la première fois** exactement en $I$ ?' : 'Quand elle revient **pour la première fois** exactement en $I$, combien de tours complets a-t-elle faits ?'}`, answer: String(qs ? n : tr),
hint1: 'Après $n$ sauts, quel réel est associé à sa position ? À quelle condition ce réel correspond-il au point $I$ ?', hint2: `On cherche le plus petit entier $n > 0$ tel que $n \\times ${ang(a, b)}$ soit un multiple de $2\\pi$. Il faut donc que $\\dfrac{${a}n}{${b}}$ soit un entier **pair**.`,
solution: `Après $n$ sauts, la position est associée à $n \\times ${ang(a, b)} = \\dfrac{${a}n}{${b}} \\times \\pi$. La puce est en $I$ quand c'est un multiple de $2\\pi$ : $\\dfrac{${a}n}{${b}}$ doit être un entier pair.\n\n$${a}$ et $${b}$ n'ont pas de diviseur commun autre que $1$, donc $n$ doit être un multiple de $${b}$. ${a % 2 ? `Avec $n = ${b}$, on trouve $${a}\\pi$ : c'est un nombre impair de demi-tours, la puce est à l'opposé de $I$. Avec $n = ${n}$, on trouve $${2 * a}\\pi$.` : `Avec $n = ${b}$, on trouve $${a}\\pi$, qui est bien un multiple de $2\\pi$.`}\n\nLa puce revient en $I$ après $${n}$ sauts, et elle a fait $${tr}$ ${tr > 1 ? 'tours' : 'tour'}.`,
fautes: qs ? [...(a % 2 ? [{ a: String(b), m: `Après ce nombre de sauts, elle a avancé de $${a}\\pi$. Est-ce un nombre entier de **tours** ?` }] : [{ a: String(2 * b), m: 'Elle est bien en $I$ à ce moment-là, mais ce n\'est pas la première fois.' }]), { a: String(tr), m: 'C\'est le nombre de tours complets. On demande le nombre de sauts.' }, { a: String(2 * a * b), m: 'Elle est bien en $I$ à ce moment-là, mais ce n\'est pas la première fois.' }]
: [{ a: String(n), m: 'C\'est le nombre de sauts. On demande le nombre de tours complets.' }, ...(tr === a ? [] : [{ a: String(a), m: 'Est-ce un nombre de tours ou de demi-tours ? Un tour mesure $2\\pi$.' }]), ...(tr === a ? [{ a: rep(a, 2), m: 'La puce ne serait pas en $I$ : il faut un nombre entier de tours.' }] : [])]
});
},
() => {
const [p, q, r] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), [c, s] = pick([[p, q], [q, p]]), g = pick([1, -1]), cos = g < 0 || pick([true, false]), aire = pick([true, false]), v = cos ? c : s, w = cos ? s : c, t = g > 0 ? 0.62 : 2.4, P = [t, PI - t, PI + t, -t].map((u) => pt(u)), I = g > 0 ? '\\left]0 ; \\dfrac{\\pi}{2}\\right[' : '\\left]\\dfrac{\\pi}{2} ; \\pi\\right[';
const n = aire ? 4 * c * s : 4 * (c + s), d = aire ? r * r : r;
return exo({
title: 'Un rectangle dans le cercle trigonométrique', skill: 'Combiner symétries et relation entre cosinus et sinus',
statement: `Le réel $x$ appartient à $${I}$ et $\\${cos ? 'cos' : 'sin'}(x) = ${frac(cos ? g * v : v, r)}$. Les points du cercle trigonométrique associés à $x$, $\\pi - x$, $\\pi + x$ et $-x$ sont les sommets d'un rectangle.${fig(`Cercle trigonométrique de centre O. Le point associé à x est ${OU[quart(t)]}. Les points associés à x, π − x, π + x et −x forment un rectangle aux côtés parallèles aux axes. La figure n'est pas en vraie grandeur.`, BASE + ligne([...P, P[0]], { c: C.vert, w: 2 }) + P.map((M) => point(M, C.vert)).join('') + NOM(t, 'x', C.bleu) + T(114, 140, 'O', { g: 700, h: 1 }))}*La figure n'est pas en vraie grandeur.*\n\nCalculer ${aire ? 'l\'aire' : 'le périmètre'} de ce rectangle.${IRR}`, answer: rep(n, d),
hint1: 'Écris les coordonnées des quatre sommets avec $\\cos(x)$ et $\\sin(x)$. Quelles sont les longueurs des côtés ?', hint2: `Calcule d'abord ${cos ? '$\\sin(x)$' : '$\\cos(x)$'} avec la relation $\\cos^2(x) + \\sin^2(x) = 1$. Un côté mesure le double d'une distance à un axe.`,
solution: `**L'autre coordonnée.**
$$\\${cos ? 'sin' : 'cos'}^2(x) = 1 - ${frac(v * v, r * r)} = ${frac(w * w, r * r)}$$
Sur $${I}$, le ${cos ? 'sinus' : 'cosinus'} est positif, donc $\\${cos ? 'sin' : 'cos'}(x) = ${frac(w, r)}$.\n\n**Les côtés.** Les sommets de $x$ et de $\\pi - x$ sont à la même hauteur, avec des abscisses opposées : le côté horizontal mesure $2 \\times ${frac(c, r)} = ${frac(2 * c, r)}$. Le côté vertical mesure $2 \\times ${frac(s, r)} = ${frac(2 * s, r)}$.\n\n**${aire ? 'L\'aire' : 'Le périmètre'}.** ${aire ? `$${frac(2 * c, r)} \\times ${frac(2 * s, r)} = ${fr(n, d)}$` : `$2 \\times \\left(${frac(2 * c, r)} + ${frac(2 * s, r)}\\right) = ${fr(n, d)}$`}.`,
fautes: aire ? [{ a: rep(c * s, d), m: 'Tu as multiplié $\\cos(x)$ par $\\sin(x)$. Un côté du rectangle va d\'un bord à l\'autre du cercle : quelle est sa longueur ?' }, { a: rep(2 * c * s, d), m: 'Un seul des deux côtés a été doublé. Regarde la figure : combien mesure chaque côté ?' }, { a: rep(4 * (c + s), r), m: 'C\'est le périmètre du rectangle. On demande son aire.' }, { a: rep(-n, d), m: 'Une aire est positive. Quand l\'abscisse est négative, la distance à l\'axe est son opposé.' }]
: [{ a: rep(2 * (c + s), r), m: 'Tu as sans doute additionné seulement deux côtés, ou oublié qu\'un côté va d\'un bord à l\'autre du cercle.' }, { a: rep(4 * c * s, r * r), m: 'C\'est l\'aire du rectangle. On demande son périmètre.' }, { a: rep(c + s, r), m: 'C\'est la somme des distances d\'un sommet aux deux axes. Le périmètre compte quatre côtés entiers.' }, ...(g < 0 ? [{ a: rep(4 * (s - c), r), m: 'Une longueur est positive. Quand l\'abscisse est négative, la distance à l\'axe est son opposé.' }] : [])]
});
},
() => {
const n = rnd(5, 14), f = pick(['cos', 'sin']), bord = pick([true, false]), z = bord && f === 'cos' ? 0 : 1, m = bord && f === 'sin' ? n : n - 1, t = (k) => (k === 0 ? `\\${f}^2(0)` : `\\${f}^2\\left(\\dfrac{${k === 1 ? '' : k}\\pi}{${2 * n}}\\right)`), base = n - 1, N = base + (bord ? 2 : 0), g = f === 'cos' ? 'sin' : 'cos';
return exo({
title: 'Une longue somme de carrés', skill: 'Regrouper des termes avec une symétrie du cercle',
statement: `Les angles augmentent de $\\dfrac{\\pi}{${2 * n}}$ à chaque terme de cette somme.\n$$\\begin{aligned} S = {} & ${t(z)} + ${t(z + 1)} \\\\ & + ${t(z + 2)} + \\dots + ${t(m)} \\end{aligned}$$\nCalculer la valeur exacte de $S$, sans calculatrice.\n\n*Écrire un entier ou un nombre décimal.*`, answer: rep(N / 2),
hint1: 'On ne connaît pas chaque terme. Peut-on les regrouper deux par deux, l\'un près du début de la somme, l\'autre près de la fin ?', hint2: `$\\dfrac{\\pi}{${2 * n}} + \\dfrac{${n - 1}\\pi}{${2 * n}} = \\dfrac{\\pi}{2}$. Si deux angles ont pour somme $\\dfrac{\\pi}{2}$, le ${f === 'cos' ? 'cosinus' : 'sinus'} de l'un est le ${f === 'cos' ? 'sinus' : 'cosinus'} de l'autre. Que vaut alors la somme de leurs carrés ?`,
solution: `**L'idée.** $\\dfrac{\\pi}{${2 * n}} + \\dfrac{${n - 1}\\pi}{${2 * n}} = \\dfrac{\\pi}{2}$, donc $\\${f}\\left(\\dfrac{${n - 1}\\pi}{${2 * n}}\\right) = \\${g}\\left(\\dfrac{\\pi}{${2 * n}}\\right)$. La somme des deux carrés est du type $\\cos^2 + \\sin^2$ : elle vaut $1$.\n\n**On compte.** De $\\dfrac{\\pi}{${2 * n}}$ à $\\dfrac{${n - 1}\\pi}{${2 * n}}$, il y a $${base}$ termes. ${base % 2 ? `Ils forment $${(base - 1) / 2}$ paires, et il reste le terme du milieu : $\\${f}^2\\left(\\dfrac{\\pi}{4}\\right) = \\dfrac{1}{2}$. Leur somme vaut $${nb(base / 2)}$.` : `Ils forment $${base / 2}$ paires : leur somme vaut $${base / 2}$.`}\n\n${bord ? `Il reste le ${f === 'cos' ? 'premier terme, $\\cos^2(0) = 1$' : 'dernier terme, $\\sin^2\\left(\\dfrac{\\pi}{2}\\right) = 1$'}. ` : ''}On trouve $S = ${nb(N / 2)}$.`,
fautes: [{ a: String(base), m: 'As-tu compté $1$ pour chaque terme ? C\'est la somme de **deux** termes bien choisis qui vaut $1$.' }, ...(N % 2 ? [{ a: [String((N - 1) / 2), String((N + 1) / 2)], m: 'Y a-t-il un terme qui n\'a pas de partenaire, au milieu de la somme ? Calcule sa valeur à part.' }] : []), ...(bord ? [{ a: rep(base / 2), m: `As-tu tenu compte du ${f === 'cos' ? 'premier' : 'dernier'} terme ? Il ne forme pas de paire, mais il ne vaut pas zéro.` }, ...(N % 2 ? [] : [{ a: rep(n / 2), m: `Le ${f === 'cos' ? 'premier' : 'dernier'} terme ne se met pas dans une paire comme les autres : calcule sa valeur exacte.` }])] : N % 2 ? [] : [{ a: [rep(n / 2), rep((n - 2) / 2)], m: 'Compte de nouveau les termes, du premier angle au dernier, puis les paires.' }])]
});
},
() => {
const V = [
[['\\sin(\\pi - x) = \\sin(x)', true, 'Les points de $x$ et de $\\pi - x$ sont symétriques par rapport à l\'axe des ordonnées : ils ont la même ordonnée.'], ['\\sin(\\pi - x) = -\\sin(x)', false, 'C\'est faux pour $x = \\dfrac{\\pi}{2}$ : à gauche on trouve $1$, à droite $-1$.']],
[['\\cos(-x) = \\cos(x)', true, 'Les points de $x$ et de $-x$ sont symétriques par rapport à l\'axe des abscisses : ils ont la même abscisse.'], ['\\cos(-x) = -\\cos(x)', false, 'C\'est faux pour $x = 0$ : à gauche on trouve $1$, à droite $-1$.']],
[['\\cos(x + 6\\pi) = \\cos(x)', true, 'On ajoute $3$ tours complets : c\'est le même point.'], ['\\cos(x + 5\\pi) = \\cos(x)', false, 'C\'est faux pour $x = 0$ : $\\cos(5\\pi) = \\cos(\\pi) = -1$, alors que $\\cos(0) = 1$.'], ['\\sin(x + 3\\pi) = -\\sin(x)', true, 'On ajoute un tour et un demi-tour : on arrive au point opposé, dont l\'ordonnée est opposée.'], ['\\sin(x + 7\\pi) = \\sin(x)', false, 'C\'est faux pour $x = \\dfrac{\\pi}{2}$ : $7\\pi$, c\'est trois tours et un demi-tour, donc on arrive au point opposé.']],
[['\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin(x)', true, 'La symétrie par rapport à la droite d\'équation $y = x$ échange l\'abscisse et l\'ordonnée.'], ['\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = \\sin(x)', false, 'C\'est faux pour $x = \\dfrac{\\pi}{2}$ : $\\cos(\\pi) = -1$, alors que $\\sin\\left(\\dfrac{\\pi}{2}\\right) = 1$.']],
[['\\cos(2x) = 2\\cos(x)', false, 'C\'est faux pour $x = 0$ : à gauche on trouve $1$, à droite $2$.'], ['\\cos(x) + \\sin(x) = 1', false, 'C\'est faux pour $x = \\pi$ : on trouve $-1$. Ce sont les **carrés** qui ont pour somme $1$.'], ['1 - \\sin^2(x) = \\cos^2(x)', true, 'C\'est la relation $\\cos^2(x) + \\sin^2(x) = 1$, écrite autrement.'], ['\\sin(x) \\leqslant 1', true, 'L\'ordonnée d\'un point du cercle de rayon $1$ est comprise entre $-1$ et $1$.']]];
const l = cherche(() => melange(V).slice(0, 4).map(pick), (P) => { const k = P.filter((p) => p[1]).length; return k > 0 && k < 4; });
return multi({
titre: 'Vrai pour tous les réels ?', competence: 'Justifier une égalité ou trouver un contre-exemple', sujet: 'Une égalité vraie pour quelques valeurs de $x$ ne l\'est pas forcément pour toutes.', question: 'Quelles relations sont vraies pour tous les réels $x$ ?',
propositions: l.map(([t, v, p]) => ({ t: `$${t}$`, v, p })), indice: 'Pour réfuter une relation, une seule valeur de $x$ suffit. Essaie $0$, $\\dfrac{\\pi}{2}$ et $\\pi$.', indice2: 'Une relation qui résiste aux essais n\'est pas encore prouvée : place les deux points sur le cercle, pour un $x$ quelconque.'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1G1"] = "b1e55b";
