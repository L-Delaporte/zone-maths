// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2nd_sqrtParts(n) {
let a = 1;
let b = n;
for (let k = 2; k * k <= b; k++) {
while (b % (k * k) === 0) { b /= k * k; a *= k; }
}
return [a, b];
},
_2nd_sqrtTex(n) {
const [a, b] = this._2nd_sqrtParts(n);
if (b === 1) return String(a);
return (a === 1 ? '' : a) + `\\sqrt{${b}}`;
},
gen_2G1(tier) {
const xq = this._lyX('2G1', tier, [1, 1, 1, 2][tier - 1]);
if (xq) return xq;
const pt = (n, x, y) => `${n}(${x} ; ${y})`;
if (tier === 1) {
const x1 = this.randNonZero(-9, 9);
const y1 = this.randNonZero(-9, 9);
const x2 = this.randNonZero(-9, 9);
const y2 = this.randNonZero(-9, 9);
if (x1 === x2 && y1 === y2) return this.gen_2G1(1);
const mx = this.dec((x1 + x2) / 2);
const my = this.dec((y1 + y2) / 2);
return this.makeMcq('2G1', 1, 'Coordonnées du milieu',
'Appliquer la formule du milieu d\'un segment',
`Dans un repère, on donne $${pt('A', x1, y1)}$ et $${pt('B', x2, y2)}$. Quelles sont les coordonnées du milieu $I$ de $[AB]$ ?`,
`$I(${mx} ; ${my})$`,
[`$I(${this.dec((x2 - x1) / 2)} ; ${this.dec((y2 - y1) / 2)})$`, `$I(${x1 + x2} ; ${y1 + y2})$`, `$I(${my} ; ${mx})$`, `$I(${this.dec((x1 + y1) / 2)} ; ${this.dec((x2 + y2) / 2)})$`],
'Le milieu a pour coordonnées les moyennes des coordonnées des extrémités.',
'$x_I = \\frac{x_A + x_B}{2}$ et $y_I = \\frac{y_A + y_B}{2}$.',
`$x_I = \\frac{${x1} + ${this.paren(x2)}}{2} = ${mx}$ et $y_I = \\frac{${y1} + ${this.paren(y2)}}{2} = ${my}$.`
.replace(/\\frac\{([^}]*)\}\{2\}/g, '($1) \\div 2')
);
}
if (tier === 2) {
const x1 = this.randInt(-8, 8);
const y1 = this.randInt(-8, 8);
const dx = this.randNonZero(-7, 7);
const dy = this.randInt(-7, 7);
const x2 = x1 + dx;
const y2 = y1 + dy;
const d2 = dx * dx + dy * dy;
const t = this._2nd_sqrtTex(d2);
const ansTex = t === `\\sqrt{${d2}}` ? `\\sqrt{${d2}}` : (Number.isInteger(Math.sqrt(d2)) ? t : `\\sqrt{${d2}} = ${t}`);
const s2 = Math.abs(dx) + Math.abs(dy);
return this.makeMcq('2G1', 2, 'Distance entre deux points',
'Calculer une distance dans un repère orthonormé',
`Dans un repère orthonormé, on donne $${pt('A', x1, y1)}$ et $${pt('B', x2, y2)}$. Calculer la distance $AB$ (forme simplifiée).`,
`$AB = ${ansTex}$`,
[`$AB = ${this._2nd_sqrtTex(Math.abs(dx * dx - dy * dy) || 3)}$`, `$AB = ${s2}$`, `$AB = ${d2}$`, `$AB = ${this._2nd_sqrtTex((x1 + x2) ** 2 + (y1 + y2) ** 2 || 5)}$`].map((s) => (s === `$AB = ${ansTex}$` ? `$AB = ${d2 + 1}$` : s)),
'Applique $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, puis simplifie la racine en cherchant un facteur carré.',
`$x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$.`,
`$AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = ${ansTex}$.`
);
}
if (tier === 3) {
const type = this.randInt(0, 3);
const A = [this.randInt(-5, 5), this.randInt(-5, 5)];
let B;
let C;
const p = this.randNonZero(-4, 4);
const q = this.randNonZero(-4, 4);
if (type === 0) {
let k = this.randChoice([2, 3, -2, -3]);
B = [A[0] + p, A[1] + q];
C = [A[0] - k * q, A[1] + k * p];
} else if (type === 1) {
B = [A[0] + p, A[1] + q];
C = [A[0] - q, A[1] + p];
} else if (type === 2) {
B = [A[0] + p, A[1] + q];
C = [A[0] - p, A[1] + q];
if (q === 0 || p === 0 || Math.abs(p) === Math.abs(q)) return this.gen_2G1(3);
} else {
B = [A[0] + p, A[1] + q];
C = [A[0] + this.randNonZero(-5, 5), A[1] + this.randNonZero(-5, 5)];
}
const P = { A, B, C };
const d2 = (U, W) => (P[U][0] - P[W][0]) ** 2 + (P[U][1] - P[W][1]) ** 2;
const AB = d2('A', 'B');
const AC = d2('A', 'C');
const BC = d2('B', 'C');
if (!AB || !AC || !BC) return this.gen_2G1(3);
if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) === 0) return this.gen_2G1(3);
const right = AB + AC === BC ? 'A' : AB + BC === AC ? 'B' : AC + BC === AB ? 'C' : null;
const iso = AB === AC ? 'A' : AB === BC ? 'B' : AC === BC ? 'C' : null;
if (AB === AC && AC === BC) return this.gen_2G1(3);
let ans;
if (right && iso) ans = `Rectangle et isocèle en ${right}`;
else if (right) ans = `Rectangle en ${right} (non isocèle)`;
else if (iso) ans = `Isocèle en ${iso} (non rectangle)`;
else ans = 'Ni rectangle ni isocèle';
if (type === 3 && ans !== 'Ni rectangle ni isocèle' && Math.random() < 0.5) return this.gen_2G1(3);
const v = right || iso || 'A';
const others = ['A', 'B', 'C'].filter((x) => x !== v);
const pool = [`Rectangle et isocèle en ${v}`, `Rectangle en ${v} (non isocèle)`, `Isocèle en ${v} (non rectangle)`, 'Ni rectangle ni isocèle', `Rectangle en ${others[0]} (non isocèle)`, 'Équilatéral'];
return this.makeMcq('2G1', 3, 'Nature d\'un triangle',
'Utiliser les distances et la réciproque du théorème de Pythagore',
`Dans un repère orthonormé, on donne $${pt('A', A[0], A[1])}$, $${pt('B', B[0], B[1])}$ et $${pt('C', C[0], C[1])}$. Quelle est la nature du triangle $ABC$ ?`,
ans, pool.filter((s) => s !== ans),
'Calcule $AB^2$, $AC^2$ et $BC^2$.',
'Compare les longueurs (isocèle) et teste l\'égalité de Pythagore (rectangle).',
`$AB^2 = ${AB}$, $AC^2 = ${AC}$ et $BC^2 = ${BC}$. ${right ? `On a $${right === 'A' ? 'AB^2 + AC^2 = BC^2' : right === 'B' ? 'AB^2 + BC^2 = AC^2' : 'AC^2 + BC^2 = AB^2'}$ : le triangle est rectangle en ${right} (réciproque de Pythagore).` : 'Aucune égalité de Pythagore n\'est vérifiée : le triangle n\'est pas rectangle.'} ${iso ? `Deux côtés issus de ${iso} ont la même longueur : il est isocèle en ${iso}.` : 'Les trois longueurs sont différentes : il n\'est pas isocèle.'}`
);
}
const A = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
const B = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
const C = [this.randNonZero(-7, 7), this.randNonZero(-7, 7)];
if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) === 0) return this.gen_2G1(4);
if (Math.random() < 0.6) {
const D = [A[0] - B[0] + C[0], A[1] - B[1] + C[1]];
return this.makeMcq('2G1', 4, 'Quatrième sommet d\'un parallélogramme',
'Utiliser le milieu commun des diagonales',
`On donne $${pt('A', A[0], A[1])}$, $${pt('B', B[0], B[1])}$ et $${pt('C', C[0], C[1])}$. Quelles sont les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme ?`,
`$D(${D[0]} ; ${D[1]})$`,
[`$D(${A[0] + B[0] - C[0]} ; ${A[1] + B[1] - C[1]})$`, `$D(${B[0] + C[0] - A[0]} ; ${B[1] + C[1] - A[1]})$`, `$D(${C[0] - A[0] + B[0]} ; ${C[1] - A[1] - B[1]})$`, `$D(${-D[0]} ; ${-D[1]})$`],
'$ABCD$ est un parallélogramme si et seulement si $[AC]$ et $[BD]$ ont le même milieu.',
'Calcule le milieu $I$ de $[AC]$, puis $D$ est le symétrique de $B$ par rapport à $I$.',
`Le milieu de $[AC]$ est $I(${this.dec((A[0] + C[0]) / 2)} ; ${this.dec((A[1] + C[1]) / 2)})$. C'est aussi le milieu de $[BD]$, donc $x_D = 2x_I - x_B = ${D[0]}$ et $y_D = 2y_I - y_B = ${D[1]}$. Ainsi $D(${D[0]} ; ${D[1]})$.`
);
}
const S = [2 * B[0] - A[0], 2 * B[1] - A[1]];
return this.makeMcq('2G1', 4, 'Symétrique d\'un point',
'Utiliser la formule du milieu « à l\'envers »',
`On donne $${pt('A', A[0], A[1])}$ et $${pt('B', B[0], B[1])}$. Quelles sont les coordonnées du point $A'$, symétrique de $A$ par rapport à $B$ ?`,
`$A'(${S[0]} ; ${S[1]})$`,
[`$A'(${this.dec((A[0] + B[0]) / 2)} ; ${this.dec((A[1] + B[1]) / 2)})$`, `$A'(${2 * A[0] - B[0]} ; ${2 * A[1] - B[1]})$`, `$A'(${B[0] - A[0]} ; ${B[1] - A[1]})$`, `$A'(${-A[0]} ; ${-A[1]})$`],
'$B$ est le milieu de $[AA\']$.',
'$x_B = \\frac{x_A + x_{A\'}}{2}$ donc $x_{A\'} = 2x_B - x_A$.',
`$x_{A'} = 2 \\times ${this.paren(B[0])} - ${this.paren(A[0])} = ${S[0]}$ et $y_{A'} = 2 \\times ${this.paren(B[1])} - ${this.paren(A[1])} = ${S[1]}$.`
);
},
_XQ: 'Saisir la valeur exacte (entier ou fraction irréductible).',
_x2G1per(tier) {
const [a, b, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]]);
const sx = this.randChoice([-1, 1]); const sy = this.randChoice([-1, 1]);
const A = [this.randInt(-5, 5), this.randInt(-5, 5)];
const B = [A[0] + sx * a, A[1]]; const C = [A[0], A[1] + sy * b];
const pt = (n, P) => `${n}(${P[0]} ; ${P[1]})`;
return this.makeExact('2G1', tier, 'Périmètre d\'un triangle dans un repère',
'Calculer des distances dans un repère orthonormé',
`Dans un repère orthonormé, on donne les points $${pt('A', A)}$, $${pt('B', B)}$ et $${pt('C', C)}$. Calculer le périmètre du triangle $ABC$.`,
String(a + b + c),
'Calcule chacune des trois longueurs avec la formule $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, puis additionne-les.',
`$AB = \\sqrt{${this.paren(B[0] - A[0])}^2 + 0^2} = ${a}$ et $AC = ${b}$ ; il reste à calculer $BC$.`,
`$AB = \\sqrt{${this.paren(B[0] - A[0])}^2 + 0^2} = ${a}$, $AC = \\sqrt{0^2 + ${this.paren(C[1] - A[1])}^2} = ${b}$ et $BC = \\sqrt{${this.paren(C[0] - B[0])}^2 + ${this.paren(C[1] - B[1])}^2} = \\sqrt{${a * a + b * b}} = ${c}$. Le périmètre vaut $${a} + ${b} + ${c} = ${a + b + c}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2G1aire(tier) {
const a = this.randInt(1, 3) * this.randChoice([-1, 1]); const b = this.randInt(1, 3) * this.randChoice([-1, 1]);
const k = this.randInt(1, 3); const s = this.randChoice([-1, 1]);
const A = [this.randInt(-4, 4), this.randInt(-4, 4)];
const B = [A[0] + a, A[1] + b]; const C = [A[0] - s * k * b, A[1] + s * k * a];
const m = a * a + b * b;
const pt = (n, P) => `${n}(${P[0]} ; ${P[1]})`;
const D2 = (P, Q) => `${this.paren(Q[0] - P[0])}^2 + ${this.paren(Q[1] - P[1])}^2`;
return this.makeExact('2G1', tier, 'Aire d\'un triangle rectangle dans un repère',
'Calculer des distances et utiliser la réciproque du théorème de Pythagore',
`Dans un repère orthonormé, on donne les points $${pt('A', A)}$, $${pt('B', B)}$ et $${pt('C', C)}$. Justifier que le triangle $ABC$ est rectangle, puis calculer son aire.`,
this._xf(k * m, 2),
'Calcule $AB^2$, $AC^2$ et $BC^2$, puis utilise la réciproque du théorème de Pythagore ; l\'aire d\'un triangle rectangle est le demi-produit des côtés de l\'angle droit.',
`$AB^2 = ${m}$ et $AC^2 = ${k * k * m}$ ; calcule $BC^2$ et compare avec $AB^2 + AC^2$.`,
`$AB^2 = ${D2(A, B)} = ${m}$, $AC^2 = ${D2(A, C)} = ${k * k * m}$ et $BC^2 = ${D2(B, C)} = ${(1 + k * k) * m}$. Comme $AB^2 + AC^2 = BC^2$, le triangle $ABC$ est rectangle en $A$ (réciproque du théorème de Pythagore). Son aire vaut $\\frac{AB \\times AC}{2} = \\frac{\\sqrt{${m}} \\times \\sqrt{${k * k * m}}}{2} = \\frac{${k * m}}{2}${k * m % 2 === 0 ? ` = ${k * m / 2}` : ''}$.`,
{ instruction: this._XQ });
},
_xsq(k, m) {
if (m === 1 || k === 0) return String(k);
return `${k === 1 ? '' : k === -1 ? '-' : k}√${m}`;
},
_x2G1pyt() {
const [p, q, h] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]);
const sw = Math.random() < 0.5;
const dx = (sw ? p : q) * this.randChoice([1, -1]);
const dy = (sw ? q : p) * this.randChoice([1, -1]);
const A = [this.randInt(-9, 9), this.randInt(-9, 9)];
const B = [A[0] + dx, A[1] + dy];
return this.makeExact('2G1', 2, 'Distance entière entre deux points',
'Calculer une distance dans un repère orthonormé',
`Dans un repère orthonormé, on donne $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$. Calculer la distance $AB$.`,
String(h),
'Applique $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ : ici, la somme des carrés est un carré parfait.',
'Calcule d\'abord les différences des abscisses et des ordonnées.',
`$x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$, donc $AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${h * h}} = ${h}$.`,
{ instruction: 'Saisir la distance (nombre entier).' });
},
_x2G1cc() {
const R = [this.randInt(-5, 5), this.randInt(-5, 5)];
const p = this.randNonZero(-4, 4);
const q = this.randNonZero(-4, 4);
const k = this.randChoice([1, 2, -2, 3]);
const S = [R[0] + p, R[1] + q];
const T = [R[0] - k * q, R[1] + k * p];
const [right, n1, n2] = this.shuffleArray(['A', 'B', 'C']);
const [U, V] = [n1, n2].sort();
const P = { [right]: R, [n1]: S, [n2]: T };
const d2 = (a, b) => (P[a][0] - P[b][0]) ** 2 + (P[a][1] - P[b][1]) ** 2;
const I = [(P[U][0] + P[V][0]) / 2, (P[U][1] + P[V][1]) / 2];
const seg = (a, b) => [a, b].sort().join('');
return this.makeExact('2G1', 3, 'Centre du cercle circonscrit (triangle rectangle)',
'Démontrer qu\'un triangle est rectangle et utiliser le milieu de l\'hypoténuse',
`On donne $A(${P.A[0]} ; ${P.A[1]})$, $B(${P.B[0]} ; ${P.B[1]})$ et $C(${P.C[0]} ; ${P.C[1]})$ dans un repère orthonormé. Démontrer, au brouillon, que le triangle $ABC$ est rectangle, puis déterminer les coordonnées du centre $K$ de son cercle circonscrit.`,
`(${this._xd(I[0])};${this._xd(I[1])})`,
'Calcule $AB^2$, $AC^2$ et $BC^2$ : la réciproque du théorème de Pythagore indique quel côté est l\'hypoténuse.',
`$AB^2 = ${d2('A', 'B')}$. Le cercle circonscrit à un triangle rectangle a pour diamètre son hypoténuse.`,
`$AB^2 = ${d2('A', 'B')}$, $AC^2 = ${d2('A', 'C')}$ et $BC^2 = ${d2('B', 'C')}$. On a $${seg(right, U)}^2 + ${seg(right, V)}^2 = ${d2(right, U)} + ${d2(right, V)} = ${d2(U, V)} = ${U}${V}^2$ : d'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $${right}$. Le centre $K$ de son cercle circonscrit est le milieu de l'hypoténuse $[${U}${V}]$ : $x_K = \\dfrac{${P[U][0]} + ${this.paren(P[V][0])}}{2} = ${this.dec(I[0])}$ et $y_K = \\dfrac{${P[U][1]} + ${this.paren(P[V][1])}}{2} = ${this.dec(I[1])}$.`,
{ instruction: 'Saisir les coordonnées sous la forme (x ; y), par exemple (1,5;-2).' });
},
_x2G1eq() {
const A = [this.randInt(-6, 6), this.randInt(-6, 6)];
const B = [this.randInt(-6, 6), this.randInt(-6, 6)];
if (A[0] === B[0] || A[1] ** 2 === B[1] ** 2 || A[0] ** 2 + A[1] ** 2 === B[0] ** 2 + B[1] ** 2) return this._x2G1eq();
const num = B[0] ** 2 + B[1] ** 2 - A[0] ** 2 - A[1] ** 2;
const den = 2 * (B[0] - A[0]);
return this.makeExact('2G1', 4, 'Point équidistant sur un axe',
'Traduire une égalité de distances par une équation',
`Dans un repère orthonormé, on donne $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$. Déterminer l'abscisse $x$ du point $M(x ; 0)$ de l'axe des abscisses tel que $MA = MB$.`,
this._xf(num, den),
'$MA = MB \\iff MA^2 = MB^2$ (distances positives).',
'Écris $MA^2 = MB^2$ avec la formule de la distance, puis développe : les termes en $x^2$ se simplifient.',
`$MA^2 = MB^2 \\iff x^2 ${this.formatSign(-2 * A[0])}x + ${A[0] ** 2 + A[1] ** 2} = x^2 ${this.formatSign(-2 * B[0])}x + ${B[0] ** 2 + B[1] ** 2} \\iff ${this.coefStr(2 * (B[0] - A[0]), 'x')} = ${num} \\iff x = ${this.frac(num, den)}$.`.replace(/\+ -/g, '- ').replace(/ \+ 0x/g, '').replace(/ - 0x/g, '').replace(/ \+ 0 =/g, ' =').replace(/ \+ 0\$/g, '$'));
},
_x2G1seg() {
const kind = this.randInt(0, 2);
if (kind === 2) {
const x = this.randNonZero(-9, 9);
const y = this.randNonZero(-9, 9);
if (Math.abs(x) === Math.abs(y)) return this._x2G1seg();
const axeAbs = Math.random() < 0.5;
const res = Math.abs(axeAbs ? y : x);
return this.makeExact('2G1', 1, 'Distance d\'un point à un axe',
'Interpréter les coordonnées d\'un point dans un repère orthonormé',
`Dans un repère orthonormé, on donne le point $A(${x} ; ${y})$. Quelle est la distance du point $A$ à l'axe des ${axeAbs ? 'abscisses' : 'ordonnées'} ?`,
String(res),
'La distance d\'un point à un axe se mesure perpendiculairement à cet axe.',
`Regarde ${axeAbs ? 'l\'ordonnée' : 'l\'abscisse'} de $A$. Une distance est toujours positive.`,
`La distance de $A$ à l'axe des ${axeAbs ? 'abscisses' : 'ordonnées'} est la valeur absolue de ${axeAbs ? 'son ordonnée' : 'son abscisse'} : $|${axeAbs ? y : x}| = ${res}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const horiz = kind === 0;
const u1 = this.randInt(-9, 9);
const u2 = u1 + this.randNonZero(-9, 9);
const fixe = this.randInt(-9, 9);
const A = horiz ? `A(${u1} ; ${fixe})` : `A(${fixe} ; ${u1})`;
const B = horiz ? `B(${u2} ; ${fixe})` : `B(${fixe} ; ${u2})`;
const res = Math.abs(u2 - u1);
if (res === Math.abs(fixe) || res === Math.abs(u1 + u2)) return this._x2G1seg();
return this.makeExact('2G1', 1, 'Longueur d\'un segment parallèle à un axe',
'Calculer une longueur à partir des coordonnées, sans formule',
`Dans un repère orthonormé, on donne $${A}$ et $${B}$. Calculer la longueur $AB$.`,
String(res),
`Les deux points ont la même ${horiz ? 'ordonnée' : 'abscisse'} : le segment est parallèle à l'axe des ${horiz ? 'abscisses' : 'ordonnées'}.`,
`Calcule la différence de leurs ${horiz ? 'abscisses' : 'ordonnées'} ; une longueur est toujours positive.`,
`$AB = |${u2} - ${this.paren(u1)}| = ${res}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2G1': { 1: ['_x2G1seg'], 2: ['_x2G1pyt', '_x2G1per'], 3: ['_x2G1cc', '_x2G1aire'], 4: ['_x2G1eq'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
const list = (t[tier] = t[tier] || []);
if (!list.includes(name)) list.push(name);
};
const BLUE = 'var(--primary, #2563eb)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G2COORD: 'Saisir les coordonnées sous la forme (x ; y).',
_g2Plane(win, label, draw) {
return this._figPlane(Object.assign({ label }, win), draw);
},
_g2Win(pts) {
const xs = pts.map((p) => p.x);
const ys = pts.map((p) => p.y);
return { xmin: Math.min(-1, ...xs) - 1, xmax: Math.max(1, ...xs) + 1, ymin: Math.min(-1, ...ys) - 1, ymax: Math.max(1, ...ys) + 1 };
},
_g2Pts(pts, shape) {
const win = this._g2Win(pts);
const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
const seg = shape === 'polygon'
? pts.map((p, i) => `[${p.n}${pts[(i + 1) % pts.length].n}]`).join(', ')
: shape === 'segment' ? `[${pts[0].n}${pts[1].n}]` : '';
const label = `Repère orthonormé gradué de 1 en 1. Points marqués : ${pts.map((p) => `${p.n} (${p.x} ; ${p.y})`).join(', ')}${seg ? `. ${shape === 'polygon' ? 'Côtés tracés' : 'Segment tracé'} : ${seg}` : ''}.`;
return this._g2Plane(win, label, (X, Y) => {
let s = '';
if (shape) s += `<polygon points="${pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="none" stroke="${BLUE}" stroke-width="2" stroke-linejoin="round"/>`;
pts.forEach((p) => {
const right = (!shape && p.x === 0) || ((shape || p.y !== 0) && (p.x > cx || (p.x === cx && p.y >= cy)));
const up = (!shape && p.y === 0) || ((shape || p.x !== 0) && (p.y > cy || (p.y === cy && p.x >= cx)));
s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.4" fill="${this._FIG_INK}"/>`;
s += this._figT(X(p.x) + (right ? 7 : -7), Y(p.y) + (up ? -7 : 16), p.n, { size: 13, weight: 700, anchor: right ? 'start' : 'end' });
});
return s;
});
},
_g2PickPts(names, R = 5, gap = 2) {
for (;;) {
const pts = [];
for (let g = 0; g < 80 && pts.length < names.length; g++) {
const p = { n: names[pts.length], x: this.randInt(-R, R), y: this.randInt(-R, R) };
if (pts.every((q) => Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y)) >= gap)) pts.push(p);
}
if (pts.length === names.length) return pts;
}
},
_g2G1lec(tier) {
const pts = this._g2PickPts(['A', 'B', 'C']);
if (Math.random() < 0.35) {
const p = this.randChoice(pts);
if (Math.random() < 0.5) p.x = 0; else p.y = 0;
if (pts.some((q) => q !== p && Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y)) < 2) || (p.x === 0 && p.y === 0)) return this._g2G1lec(tier);
}
const P = this.randChoice(pts);
const axe = P.x === 0 ? ' Il est sur l\'axe des ordonnées : son abscisse est nulle.' : P.y === 0 ? ' Il est sur l\'axe des abscisses : son ordonnée est nulle.' : '';
return this.makeExact('2G1', tier, 'Lire les coordonnées d\'un point dans un repère',
'Lire graphiquement les coordonnées d\'un point',
`Dans le repère orthonormé ci-dessous, on a placé les points $A$, $B$ et $C$.\n${this._g2Pts(pts)}Lire les coordonnées du point $${P.n}$.`,
`(${P.x};${P.y})`,
'Un point a deux coordonnées : d\'abord l\'abscisse (lue sur l\'axe horizontal), puis l\'ordonnée (lue sur l\'axe vertical).',
`Depuis le point $${P.n}$, suis la verticale jusqu'à l'axe des abscisses, puis l'horizontale jusqu'à l'axe des ordonnées.`,
`Le point $${P.n}$ est sur la verticale passant par la graduation $${P.x}$ de l'axe des abscisses et sur l'horizontale passant par la graduation $${P.y}$ de l'axe des ordonnées.${axe} Donc $${P.n}(${P.x} ; ${P.y})$.`,
{ instruction: this._G2COORD });
},
_g2G1mil(tier) {
let pts;
do { pts = this._g2PickPts(['A', 'B'], 5, 3); } while (pts[0].x === pts[1].x && pts[0].y === pts[1].y);
const [A, B] = pts;
const mx = (A.x + B.x) / 2;
const my = (A.y + B.y) / 2;
const d = (v) => this.dec(v);
const half = !Number.isInteger(mx) || !Number.isInteger(my);
return this.makeExact('2G1', tier, 'Milieu d\'un segment lu sur une figure',
'Lire des coordonnées puis calculer celles d\'un milieu',
`On a tracé le segment $[AB]$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'segment')}Lire les coordonnées des points $A$ et $B$, puis calculer les coordonnées du milieu $I$ du segment $[AB]$.`,
`(${this.decText(mx)};${this.decText(my)})`,
'Les coordonnées du milieu sont les moyennes des coordonnées des extrémités : $x_I = \\frac{x_A + x_B}{2}$ et $y_I = \\frac{y_A + y_B}{2}$.',
`Commence par lire $A$ et $B$ sur la figure, puis applique la formule du milieu.${half ? ' Le résultat peut être un nombre décimal.' : ''}`,
`On lit $A(${A.x} ; ${A.y})$ et $B(${B.x} ; ${B.y})$. Alors $x_I = \\dfrac{${A.x} + ${this.paren(B.x)}}{2} = ${d(mx)}$ et $y_I = \\dfrac{${A.y} + ${this.paren(B.y)}}{2} = ${d(my)}$. Donc $I(${d(mx)} ; ${d(my)})$.`,
{ instruction: 'Saisir les coordonnées sous la forme (x ; y), avec une virgule pour un nombre décimal, par exemple (1,5 ; -2).' });
},
_g2G1dist(tier) {
let pts;
do { pts = this._g2PickPts(['A', 'B'], 5, 2); } while (pts[0].x === pts[1].x || pts[0].y === pts[1].y || pts[0].x * pts[1].x + pts[0].y * pts[1].y === 0);
const [A, B] = pts;
const dx = B.x - A.x;
const dy = B.y - A.y;
const d2 = dx * dx + dy * dy;
const [k, m] = this._2nd_sqrtParts(d2);
const tex = this._2nd_sqrtTex(d2);
const simp = m === 1 ? ` = ${k}` : k > 1 ? ` = ${tex}` : '';
return this.makeExact('2G1', tier, 'Distance lue dans un repère orthonormé',
'Calculer une distance à partir de coordonnées lues sur une figure',
`On a tracé le segment $[AB]$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'segment')}Lire les coordonnées des points $A$ et $B$, puis calculer la valeur exacte de la longueur $AB$, sous forme simplifiée.`,
this._xsq(k, m),
'Dans un repère orthonormé, $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.',
'Lis $A$ et $B$, calcule les écarts d\'abscisses et d\'ordonnées (en carreaux), puis simplifie la racine carrée si possible.',
`On lit $A(${A.x} ; ${A.y})$ et $B(${B.x} ; ${B.y})$, donc $x_B - x_A = ${dx}$ et $y_B - y_A = ${dy}$. Ainsi $AB = \\sqrt{${this.paren(dx)}^2 + ${this.paren(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${d2}}${simp}$.`,
{ instruction: m === 1 ? 'Saisir la valeur exacte (nombre entier).' : 'Saisir la valeur exacte, par exemple 2√5 (touche √ ou « sqrt »).' });
},
_g2G1quad(tier) {
const O = {
carre: 'Un carré',
rect: 'Un rectangle qui n\'est pas un carré',
los: 'Un losange qui n\'est pas un carré',
par: 'Un parallélogramme qui n\'est ni un rectangle ni un losange',
non: 'Un quadrilatère qui n\'est pas un parallélogramme'
};
const type = this.randChoice(['carre', 'rect', 'los', 'par', 'non']);
const nz = () => this.randNonZero(-3, 3);
let u;
let v;
for (;;) {
const p = nz();
const q = this.randInt(-3, 3);
if (type === 'carre') { u = [p, q]; v = [-q, p]; }
else if (type === 'rect') { const k = this.randChoice([2, -2]); u = [p, q]; v = Math.random() < 0.4 ? [0, this.randNonZero(-4, 4)] : [-q * k, p * k]; if (v[0] === 0) u = [p, 0]; }
else if (type === 'los') { if (!q || Math.abs(p) === Math.abs(q)) continue; u = [p, q]; v = Math.random() < 0.5 ? [q, p] : [p, -q]; }
else { u = [p, q]; v = [this.randInt(-3, 3), nz()]; }
const det = u[0] * v[1] - u[1] * v[0];
const dot = u[0] * v[0] + u[1] * v[1];
const nu = u[0] * u[0] + u[1] * u[1];
const nv = v[0] * v[0] + v[1] * v[1];
if (!det || nu < 2 || nv < 2) continue;
if ((type === 'par' || type === 'non') && (dot === 0 || nu === nv)) continue;
if (type === 'rect' && nu === nv) continue;
const raw = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
if (type === 'non') {
const sh = this.randChoice([[1, 0], [-1, 0], [0, 1], [0, -1]]);
raw[2] = [raw[2][0] + sh[0], raw[2][1] + sh[1]];
const cr = raw.map((P, i) => {
const Q = raw[(i + 1) % 4];
const R = raw[(i + 2) % 4];
return (Q[0] - P[0]) * (R[1] - Q[1]) - (Q[1] - P[1]) * (R[0] - Q[0]);
});
if (!(cr.every((c) => c > 0) || cr.every((c) => c < 0))) continue;
}
const xs = raw.map((P) => P[0]);
const ys = raw.map((P) => P[1]);
const w = Math.max(...xs) - Math.min(...xs);
const h = Math.max(...ys) - Math.min(...ys);
if (w > 9 || h > 9) continue;
const ox = this.randInt(-5 - Math.min(...xs), 5 - Math.max(...xs));
const oy = this.randInt(-5 - Math.min(...ys), 5 - Math.max(...ys));
const pts = raw.map((P, i) => ({ n: 'ABCD'[i], x: P[0] + ox, y: P[1] + oy }));
const [A, B, C, D] = pts;
const d2 = (P, Q) => (P.x - Q.x) ** 2 + (P.y - Q.y) ** 2;
const mid = (P, Q) => `(${this.dec((P.x + Q.x) / 2)} ; ${this.dec((P.y + Q.y) / 2)})`;
const lec = `On lit $A(${A.x} ; ${A.y})$, $B(${B.x} ; ${B.y})$, $C(${C.x} ; ${C.y})$ et $D(${D.x} ; ${D.y})$.`;
const mids = `Le milieu de $[AC]$ est $${mid(A, C)}$ et celui de $[BD]$ est $${mid(B, D)}$`;
let sol;
if (type === 'non') sol = `${lec} ${mids} : les diagonales n'ont pas le même milieu, donc $ABCD$ n'est pas un parallélogramme.`;
else {
const AC = d2(A, C);
const BD = d2(B, D);
const AB = d2(A, B);
const BC = d2(B, C);
sol = `${lec} ${mids} : les diagonales ont le même milieu, donc $ABCD$ est un parallélogramme. `
+ `De plus $AC^2 = ${AC}$ et $BD^2 = ${BD}$ : ${AC === BD ? 'les diagonales ont la même longueur, c\'est un rectangle' : 'les diagonales n\'ont pas la même longueur, ce n\'est pas un rectangle'}. `
+ `Enfin $AB^2 = ${AB}$ et $BC^2 = ${BC}$ : ${AB === BC ? 'deux côtés consécutifs ont la même longueur, c\'est un losange' : 'deux côtés consécutifs ont des longueurs différentes, ce n\'est pas un losange'}. `
+ `Donc $ABCD$ est ${O[type].charAt(0).toLowerCase() + O[type].slice(1)}.`;
}
return this._xa('keep', '2G1', tier, 'Nature d\'un quadrilatère lue dans un repère',
'Démontrer la nature d\'un quadrilatère à l\'aide de coordonnées lues',
`On a tracé le quadrilatère $ABCD$ dans le repère orthonormé ci-dessous.\n${this._g2Pts(pts, 'polygon')}Après avoir lu les coordonnées des sommets, déterminer la nature exacte du quadrilatère $ABCD$.`,
O[type], Object.keys(O).filter((t) => t !== type).map((t) => O[t]),
'Un quadrilatère est un parallélogramme si et seulement si ses diagonales ont le même milieu.',
'Pour un parallélogramme : diagonales de même longueur ⇔ rectangle ; deux côtés consécutifs de même longueur ⇔ losange ; les deux à la fois ⇔ carré.',
sol);
}
}
});
reg('2G1', 1, '_g2G1lec');
reg('2G1', 2, '_g2G1mil');
reg('2G1', 3, '_g2G1dist');
reg('2G1', 4, '_g2G1quad');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2G1() {
const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]]);
const x1 = -rnd(1, 5), y1 = rnd(-4, 5), x2 = x1 + a, y2 = y1 + b;
if (x2 === 0) return this.erreur_2G1();
const v = { AB: c }, k = rnd(1, 3), dx = `(${x2} - ${par(x1)})^2`, dy = `(${y2} - ${par(y1)})^2`, intro = `Dans un repère orthonormé, $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} calcule $AB$.`, commun = { type: 'relations', intro, fausse: k, v, demande: 'Combien vaut $AB$ ?', reponse: c, cible: 'AB' };
if (Math.random() < 0.5) {
const [lignes, pourquoi] = [
[[`$AB = ${dx} + ${dy}$`, `$AB = ${a}^2 + ${b}^2$`, `$AB = ${c * c}$`], 'Cette somme est égale à $AB^2$, et non à $AB$ : il manque la racine carrée.'],
[[`$AB = \\sqrt{${dx} + ${dy}}$`, `$AB = \\sqrt{${a} + ${b}}$`, `$AB = \\sqrt{${a + b}}$`], 'Les carrés ont disparu : sous la racine, on additionne les carrés des deux écarts.'],
[[`$AB = \\sqrt{${dx} + ${dy}}$`, `$AB = \\sqrt{${a}^2 + ${b}^2}$`, `$AB = ${a} + ${b}$`, `$AB = ${a + b}$`], 'La racine carrée d\'une somme n\'est pas la somme des racines carrées.']][k - 1];
return { ...commun, sujet: 'distance entre deux points', lignes, pourquoi, correction: `$AB = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${c * c}} = ${c}$.`,
indice: 'Retrouve les étapes de la formule : les écarts, leurs carrés, la somme, puis la racine carrée.', indice2: 'Les deux écarts sont les côtés de l\'angle droit d\'un triangle rectangle d\'hypoténuse $[AB]$.' };
}
const [lignes, pourquoi] = [
[[`$AB^2 = (${x2} - ${-x1})^2 + ${dy}$`, `$AB^2 = ${par(x2 + x1)}^2 + ${b}^2$`, `$AB^2 = ${(x2 + x1) ** 2 + b * b}$`], `L'abscisse de $A$ est $${x1}$, et non $${-x1}$ : on écrit $${x2} - ${par(x1)}$, avec des parenthèses.`],
[[`$AB^2 = ${dx} + ${dy}$`, `$AB^2 = ${par(x2 + x1)}^2 + ${b}^2$`, `$AB^2 = ${(x2 + x1) ** 2 + b * b}$`], `$${x2} - ${par(x1)} = ${x2} + ${-x1} = ${a}$ : soustraire un nombre négatif, c'est ajouter son opposé.`],
a < b ? [[`$AB^2 = (${x1} - ${par(x2)})^2 + ${dy}$`, `$AB^2 = (-${a})^2 + ${b}^2$`, `$AB^2 = ${b * b - a * a}$`], `Le carré d'un nombre négatif est positif : $(-${a})^2 = ${a * a}$.`]
: [[`$AB^2 = ${dx} + (${y1} - ${par(y2)})^2$`, `$AB^2 = ${a}^2 + (-${b})^2$`, `$AB^2 = ${a * a - b * b}$`], `Le carré d'un nombre négatif est positif : $(-${b})^2 = ${b * b}$.`]][k - 1];
return { ...commun, sujet: 'soustraire une coordonnée négative', lignes, pourquoi, correction: `$AB^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $AB = ${c}$.`,
indice: 'Refais chaque soustraction en plaçant les nombres sur une droite graduée.', indice2: 'Attention aux signes : $a - (-b) = a + b$ et $(-a)^2 = a^2$.' };
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_2G1(tier) {
const figThales = svg(280, 200, 'Triangle ABC ; M est sur le segment [AB], N est sur le segment [AC], les droites (MN) et (BC) sont parallèles. Figure non à l\'échelle.',
L(110, 22, 30, 176) + L(110, 22, 250, 176) + L(30, 176, 250, 176, { c: BLUE, w: 2.4 }) + L(62, 114.4, 194, 114.4, { c: BLUE, w: 2.4 })
+ T(110, 16, 'A') + T(18, 186, 'B') + T(264, 186, 'C') + T(48, 114, 'M') + T(208, 114, 'N'));
const figRectangle = svg(260, 180, 'Triangle ABC rectangle en A. Figure non à l\'échelle.',
L(40, 150, 220, 150) + L(40, 150, 40, 30) + L(40, 30, 220, 150, { c: BLUE, w: 2.4 }) + L(54, 150, 54, 136, { c: RED }) + L(40, 136, 54, 136, { c: RED }) + T(28, 162, 'A') + T(234, 160, 'B') + T(30, 24, 'C'));
const NOM = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' };
const cotes = (s) => (s === 'B' ? ['AB', 'AC'] : ['AC', 'AB']);
const quotient = (s, f) => { const [adj, opp] = cotes(s); return { cos: [adj, 'BC'], sin: [opp, 'BC'], tan: [opp, adj] }[f]; };
const rad = (t) => t * Math.PI / 180;
const net = (x, d) => Math.abs(x * 10 ** d % 1 - 0.5) > 0.04;
const thales = () => {
const [p, q] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 4]]), c = rnd(2, 5), AM = p * c, AB = q * c, donneMB = tier === 2;
const [petit, grand] = pick([['AN', 'AC'], ['MN', 'BC']]), s = rnd(2, 7, [c]), u = p * s, v = q * s, versGrand = Math.random() < 0.5, x = versGrand ? v : u;
return exo({
title: 'Calculer une longueur avec le théorème de Thalès', skill: 'Réinvestir le théorème de Thalès',
statement: `${figThales}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}$ cm, $${donneMB ? 'MB' : 'AB'} = ${donneMB ? AB - AM : AB}$ cm et $${versGrand ? petit : grand} = ${versGrand ? u : v}$ cm.\n\nCalculer $${versGrand ? grand : petit}$, en cm.`, answer: String(x),
hint1: donneMB ? 'Attention : la longueur $MB$ ne figure pas dans les rapports de Thalès. Calcule d\'abord $AB$.' : 'Écris les trois rapports égaux du théorème de Thalès.', hint2: 'Dans chaque rapport, le numérateur est un côté du triangle $AMN$ et le dénominateur est le côté correspondant du triangle $ABC$.',
solution: `${donneMB ? `$M$ est sur le segment $[AB]$ : $AB = AM + MB = ${AM} + ${AB - AM} = ${AB}$ cm.\n\n` : ''}Les droites $(MN)$ et $(BC)$ sont parallèles : d'après le théorème de Thalès, $\\dfrac{AM}{AB} = \\dfrac{${petit}}{${grand}}$, soit $${fr(AM, AB)} = ${versGrand ? fr(u, grand) : fr(petit, v)}$.\n\nDonc $${versGrand ? grand : petit} = ${versGrand ? fr(`${u} \\times ${AB}`, AM) : fr(`${v} \\times ${AM}`, AB)} = ${x}$ cm.`
});
};
const rapport = () => {
const [s1, s2, h] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), k = h > 5 ? 1 : rnd(1, 4), l = { AB: s1 * k, AC: s2 * k, BC: h * k };
const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [adj, opp] = cotes(s), [n, d] = quotient(s, f);
return exo({
title: 'Cosinus, sinus ou tangente d\'un angle aigu', skill: 'Écrire un rapport trigonométrique dans un triangle rectangle',
statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $AB = ${l.AB}$ cm, $AC = ${l.AC}$ cm et $BC = ${l.BC}$ cm.\n\nCalculer $\\${f} \\widehat{${s}}$.${IRR}`, answer: qa(l[n], l[d]),
hint1: `Repère l'hypoténuse, puis le côté opposé et le côté adjacent à l'angle $\\widehat{${s}}$.`, hint2: { cos: 'Le cosinus est le quotient du côté adjacent par l\'hypoténuse.', sin: 'Le sinus est le quotient du côté opposé par l\'hypoténuse.', tan: 'La tangente est le quotient du côté opposé par le côté adjacent.' }[f],
solution: `L'hypoténuse est $[BC]$. Pour l'angle $\\widehat{${s}}$, le côté adjacent est $[${adj}]$ et le côté opposé est $[${opp}]$.\n\n$\\${f} \\widehat{${s}} = ${fr(n, d)} = ${fr(l[n], l[d])}${G.gcd(l[n], l[d]) > 1 ? ` = ${ff(l[n], l[d])}` : ''}$.`
});
};
const cote = () => {
const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [n, d] = quotient(s, f), diviser = tier > 2, [connu, cherche] = diviser ? [n, d] : [d, n];
let t, c, x;
do { t = rnd(20, 70, [30, 45, 60]); c = rnd(4, 15); x = diviser ? c / Math[f](rad(t)) : c * Math[f](rad(t)); } while (!net(x, 1) || Number.isInteger(+x.toFixed(1)));
return exo({
title: 'Calculer une longueur par la trigonométrie', skill: 'Réinvestir la trigonométrie du triangle rectangle',
statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $${connu} = ${c}$ cm et $\\widehat{${s}} = ${t}^\\circ$.\n\nCalculer $${cherche}$, en cm. Arrondir au dixième.`, answer: txt(+x.toFixed(1)),
hint1: `Par rapport à l'angle $\\widehat{${s}}$, quel est le rôle du côté connu et celui du côté cherché : adjacent, opposé ou hypoténuse ?`, hint2: `Le rapport qui relie ces deux côtés est ${NOM[f]}. Vérifie que la calculatrice est en degrés.`,
solution: `Dans le triangle $ABC$ rectangle en $A$ : $\\${f} \\widehat{${s}} = ${fr(n, d)}$.\n\nDonc $${cherche} = ${diviser ? `\\dfrac{${connu}}{\\${f} \\widehat{${s}}} = \\dfrac{${c}}{\\${f} ${t}^\\circ}` : `${connu} \\times \\${f} \\widehat{${s}} = ${c} \\times \\${f} ${t}^\\circ`} \\approx ${nb(+x.toFixed(1))}$ cm.`
});
};
const angle = () => {
const s = pick(['B', 'C']), f = pick(['cos', 'sin', 'tan']), [n, d] = quotient(s, f);
let a, b, x;
do { a = rnd(3, 12); b = f === 'tan' ? rnd(3, 12, [a]) : a + rnd(1, 9); x = { cos: Math.acos, sin: Math.asin, tan: Math.atan }[f](a / b) * 180 / Math.PI; } while (!net(x, 0) || Math.abs(x - Math.round(x)) < 1e-6);
return exo({
title: 'Calculer un angle par la trigonométrie', skill: 'Réinvestir la trigonométrie du triangle rectangle',
statement: `${figRectangle}Le triangle $ABC$ est rectangle en $A$, avec $${n} = ${a}$ cm et $${d} = ${b}$ cm.\n\nCalculer la mesure de l'angle $\\widehat{${s}}$, en degrés. Arrondir au degré.`, answer: String(Math.round(x)),
hint1: `Par rapport à l'angle $\\widehat{${s}}$, quels sont les deux côtés connus : adjacent, opposé, hypoténuse ?`, hint2: `Écris ${NOM[f]} de l'angle, puis utilise la touche inverse de la calculatrice, réglée en degrés.`,
solution: `$\\${f} \\widehat{${s}} = ${fr(n, d)} = ${fr(a, b)}$.\n\nÀ la calculatrice, on obtient $\\widehat{${s}} \\approx ${Math.round(x)}^\\circ$.`
});
};
const volume = () => {
const r = rnd(3, 6), h = rnd(3, 12), H = 3 * rnd(1, 5), s = 3 * rnd(2, 5);
const [de, donnees, k, formule, indice] = pick([
['du cylindre', `Un cylindre a pour rayon $${r}$ cm et pour hauteur $${h}$ cm.`, r * r * h, `\\pi r^2 h = \\pi \\times ${r}^2 \\times ${h}`, 'Le volume d\'un cylindre est le produit de l\'aire de sa base par sa hauteur.'],
['du cône', `Un cône de révolution a pour rayon $${r}$ cm et pour hauteur $${H}$ cm.`, r * r * H / 3, `\\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${H}`, 'Un cône occupe le tiers du cylindre de même base et de même hauteur.'],
['de la boule', `Une boule a pour rayon $${s}$ cm.`, 4 * s ** 3 / 3, `\\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3} \\times \\pi \\times ${s}^3`, 'Le volume d\'une boule dépend du cube de son rayon.']
]);
return exo({
title: 'Volume d\'un solide usuel', skill: 'Calculer le volume d\'un cylindre, d\'un cône ou d\'une boule', statement: `${donnees} Donner la valeur exacte de son volume, en cm³, en fonction de $\\pi$.\n\n*Par exemple : 5π.*`, answer: `${k}π`,
hint1: indice, hint2: `Écris la formule du volume ${de}, remplace les lettres par les longueurs et garde $\\pi$ dans le résultat.`,
solution: `Le volume ${de}, en cm³, est $\\mathcal{V} = ${formule} = ${k}\\pi$.`
});
};
const agrandir = () => {
const [k, z] = pick([[2, 1], [3, 1], [5, 1], [10, 1], [1.5, 8], [0.5, 8], [0.1, 1000]]), aire = k !== 2 && Math.random() < 0.5, x = z === 1 ? rnd(4, 30) : z === 8 ? 8 * rnd(2, 15) : 1000 * rnd(2, 9), e = aire ? 2 : 3, y = x * k ** e, u = aire ? 'cm²' : 'cm³';
return exo({
title: 'Effet d\'un agrandissement ou d\'une réduction', skill: 'Connaître l\'effet d\'un agrandissement sur les aires et les volumes',
statement: `Un solide a ${aire ? 'une aire totale' : 'un volume'} de $${nb(x)}$ ${u}. On en fabrique ${k > 1 ? 'un agrandissement' : 'une réduction'} de rapport $${nb(k)}$.\n\nCalculer ${aire ? 'l\'aire totale' : 'le volume'} du nouveau solide, en ${u}.`, answer: txt(y),
hint1: `Le rapport $${nb(k)}$ multiplie les longueurs. ${aire ? 'Une aire s\'obtient en multipliant deux longueurs.' : 'Un volume s\'obtient en multipliant trois longueurs.'}`, hint2: `Dans un agrandissement ou une réduction de rapport $k$, ${aire ? 'les aires sont multipliées par $k^2$' : 'les volumes sont multipliés par $k^3$'}.`,
solution: `Dans un agrandissement ou une réduction de rapport $k$, ${aire ? 'les aires sont multipliées par $k^2$' : 'les volumes sont multipliés par $k^3$'}.\n\nIci, $${nb(k)}^${e} = ${nb(k ** e)}$, puis $${nb(x)} \\times ${nb(k ** e)} = ${nb(y)}$. On trouve $${nb(y)}$ ${u}.`
});
};
const retrouver = () => {
const k = pick([2, 3, 4, 5]), S = rnd(3, 20) * 5, V = rnd(2, 12) * 5, versAire = Math.random() < 0.5;
const [x1, u1, x2, u2, e1, e2] = versAire ? [V, 'cm³', S, 'cm²', 3, 2] : [S, 'cm²', V, 'cm³', 2, 3];
return exo({
title: 'Effet d\'un agrandissement ou d\'une réduction', skill: 'Relier l\'effet d\'un agrandissement sur les aires et sur les volumes',
statement: `Un solide a ${versAire ? 'un volume' : 'une aire totale'} de $${x1}$ ${u1}. Un agrandissement de ce solide a ${versAire ? 'un volume' : 'une aire totale'} de $${nb(x1 * k ** e1)}$ ${u1}.\n\n${versAire ? 'L\'aire totale' : 'Le volume'} du solide de départ est $${x2}$ ${u2}. Calculer ${versAire ? 'l\'aire totale' : 'le volume'} de l'agrandissement, en ${u2}.`, answer: String(x2 * k ** e2),
hint1: `Par quel nombre ${versAire ? 'le volume a-t-il été multiplié' : 'l\'aire a-t-elle été multipliée'} ? Déduis-en d'abord le rapport $k$ de l'agrandissement.`, hint2: 'Les longueurs sont multipliées par $k$, les aires par $k^2$ et les volumes par $k^3$.',
solution: `${versAire ? 'Le volume a été multiplié' : 'L\'aire a été multipliée'} par $${nb(x1 * k ** e1)} \\div ${x1} = ${k ** e1}$. Or $${k}^${e1} = ${k ** e1}$ : le rapport de l'agrandissement est donc $${k}$.\n\n${versAire ? 'L\'aire est multipliée' : 'Le volume est multiplié'} par $${k}^${e2} = ${k ** e2}$, et $${x2} \\times ${k ** e2} = ${nb(x2 * k ** e2)}$. On trouve $${nb(x2 * k ** e2)}$ ${u2}.`
});
};
return tire(tier, { 1: [thales, rapport], 2: [thales, cote, volume], 3: [cote, angle, agrandir], 4: [retrouver] });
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
const par = G.atelier.par;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const fleche = G.atelierFigures.fleche;
const cercle = G.atelierFigures.cercle;
const polygone = G.atelierFigures.polygone;
const pt = (n, [x, y]) => `$${n}(${nb(x)} ; ${nb(y)})$`;
const cpl = ([x, y]) => `(${rep(x)};${rep(y)})`;
const mil = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
const ORTHO = 'Dans un repère orthonormé, ', COUPLE = '\n\n*Saisir les coordonnées sous la forme (x ; y).*';
const rac = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return [k, n]; };
const texRac = (n) => { const [k, m] = rac(n); return m === 1 ? `${k}` : `${k > 1 ? k : ''}\\sqrt{${m}}`; };
const repRac = (n) => { const [k, m] = rac(n); return m === 1 ? `${k}` : `${k > 1 ? k : ''}√${m}`; };
const moins = (a, b) => `${nb(a)} - ${par(b)}`;
const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
const signe = () => pick([-1, 1]);
const seg = (X, Y, P, Q, o) => L(X(P[0]), Y(P[1]), X(Q[0]), Y(Q[1]), o);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2G1(q, o) {
const s = q.statement.replace(/<text[\s\S]*?<\/text>/g, '').replace(/−/g, '-').replace(/\{,\}/g, ','), P = {}, num = (t) => Number(t.replace(',', '.'));
for (const [, n, x, y] of s.matchAll(/([A-Z]'?) ?\((-?[\d,]+) ; (-?[\d,]+)\)/g)) P[n] = [num(x), num(y)];
const d = (x) => o.decimal(x), c = ([x, y]) => `(${d(x)};${d(y)})`, { A, B, C: K, D } = P, R = (n) => repRac(n);
const val = (n) => { const m = s.match(new RegExp(`\\$${n} = ([\\d,]+)`)); return m && num(m[1]); };
const choix = (f) => q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const lu = t.replace(/\{,\}/g, ','); return { a: t, m: f(lu, (lu.match(/-?\d+(?:,\d+)?/g) || []).map(num)) }; });
const meme = ([x, y], [u, v]) => x === u && y === v;
const REPRENDS = 'Additionne les deux abscisses, puis divise par $2$. Fais de même avec les deux ordonnées, sans les mélanger.';
const milieuFaux = (U, V) => [
{ p: [U[0] + V[0], U[1] + V[1]], m: 'Tu as additionné les coordonnées sans diviser par $2$. Le milieu est entre les deux points : c\'est une moyenne.' },
{ p: [(V[0] - U[0]) / 2, (V[1] - U[1]) / 2], m: 'Tu as soustrait les coordonnées : c\'est la moitié de l\'écart. Pour une position à mi-chemin, on additionne, puis on divise par $2$.' },
{ p: [(U[0] - V[0]) / 2, (U[1] - V[1]) / 2], m: 'Tu as soustrait les coordonnées : c\'est la moitié de l\'écart. Pour une position à mi-chemin, on additionne, puis on divise par $2$.' },
{ p: [(U[0] + U[1]) / 2, (V[0] + V[1]) / 2], m: 'Tu as mélangé l\'abscisse et l\'ordonnée d\'un même point. On fait la moyenne des deux abscisses, puis celle des deux ordonnées.' }
];
const longueurFausse = (U, V) => {
const x = Math.abs(U[0] - V[0]), y = Math.abs(U[1] - V[1]);
const carre = { n: (x * x + y * y) ** 2, m: 'C\'est le carré de la distance : il reste à prendre la racine carrée.' };
return !x || !y ? [carre] : [
carre,
{ n: (x + y) ** 2, m: 'Tu as ajouté les deux écarts : c\'est la longueur du trajet le long du quadrillage. En ligne droite, utilise le théorème de Pythagore.' },
{ n: (U[0] + V[0]) ** 2 + (U[1] + V[1]) ** 2, m: 'C\'est ce qu\'on obtient en additionnant les coordonnées. Un écart est une différence : garde les parenthèses autour des nombres négatifs.' },
...(Math.abs(x - y) === 1 ? [{ n: x + y, m: 'Vérifie ce qui est sous la racine : il faut la somme des carrés des deux écarts.' }] : [{ n: Math.abs(x * x - y * y), m: 'Tu as soustrait les carrés des écarts. Dans le théorème de Pythagore, on les additionne.' }, { n: x + y, m: 'Tu as oublié d\'élever les écarts au carré avant de les additionner.' }])
];
};
const ecrit = (n) => { const r = Math.sqrt(n); return Number.isInteger(r) ? String(r) : n > 0 ? R(n) : '0'; };
const natureTriangle = () => {
const S = { A, B, C: K }, a2 = (u, v) => d2(S[u], S[v]);
return choix((t) => {
const v = (t.match(/\b([ABC])\b/) || [])[1], [u, w] = ['A', 'B', 'C'].filter((k) => k !== v);
if (/quilat/.test(t)) return 'Calcule les trois carrés : un triangle est équilatéral seulement s\'ils sont tous les trois égaux.';
if (/^Rectangle/.test(t)) return a2(v, u) + a2(v, w) === a2(u, w) ? 'L\'angle droit est bien placé. Compare maintenant les deux côtés de cet angle droit : ont-ils la même longueur ?' : `Un angle droit en $${v}$ demanderait $${u}${w}^2 = ${v}${u}^2 + ${v}${w}^2$. Vérifie cette égalité.`;
if (/^Isocèle/.test(t)) return 'Vérifie les deux propriétés avec les carrés : y a-t-il deux côtés égaux ? Le plus grand carré est-il la somme des deux autres ?';
return 'Calcule les trois carrés. Compare-les deux à deux, puis compare le plus grand à la somme des deux autres.';
});
};
switch (q.title) {
case 'Lire les coordonnées d\'un point dans un repère': {
const n = (s.match(/du point \$(\w)\$/) || [])[1];
return Object.keys(P).filter((k) => k !== n && P[n]).map((k) => ({ a: c(P[k]), m: `Ce sont les coordonnées du point $${k}$. La question porte sur $${n}$.` }));
}
case 'Coordonnées du milieu': case 'Milieu d\'un segment lu sur une figure': {
const [U, V] = Object.values(P), F = milieuFaux(U, V), I = mil(U, V);
if (q.options) return choix((t, v) => (meme(v, [I[1], I[0]]) ? 'Tu as échangé les deux nombres : l\'abscisse s\'écrit en premier.' : (F.find((f) => meme(f.p, v)) || { m: REPRENDS }).m));
return F.filter(({ p }) => p[0] !== I[0] && p[1] !== I[1]).map(({ p, m }) => ({ a: c(p), m }));
}
case 'Longueur d\'un segment parallèle à un axe': {
const i = A[0] === B[0] ? 1 : 0;
return [{ a: d(Math.abs(A[i] + B[i])), m: 'C\'est ce qu\'on obtient en ajoutant les deux nombres. Une longueur est un écart : on soustrait, en gardant les signes.' },
{ a: d(Math.abs(A[1 - i])), m: 'Tu as regardé la coordonnée que les deux points ont en commun. Regarde celle qui change.' }];
}
case 'Distance d\'un point à un axe':
return [{ a: d(Math.abs(A[/axe des abscisses/.test(s) ? 0 : 1])), m: 'C\'est la distance à l\'autre axe. Place le point à main levée et trace la perpendiculaire à l\'axe demandé.' }];
case 'Calculer une longueur avec le théorème de Thalès': {
const AM = val('AM'), MB = val('MB'), AB = val('AB') || AM + MB, petit = val('AN') || val('MN'), k = petit || val('AC') || val('BC'), x = (n, m) => o.fraction(n, m);
return [
...(MB ? [{ a: petit ? x(k * MB, AM) : x(k * AM, MB), m: 'Tu as utilisé $MB$ dans le rapport. Les côtés du grand triangle partent de $A$ : calcule d\'abord $AB$.' }] : []),
{ a: petit ? x(k * AM, AB) : x(k * AB, AM), m: petit ? 'Le rapport est à l\'envers : le côté cherché est dans le grand triangle, il est plus long que le côté connu du petit.' : 'Le rapport est à l\'envers : le côté cherché est dans le petit triangle, il est plus court que le côté connu du grand.' },
{ a: d(petit ? k + AB - AM : Math.abs(k - AB + AM)), m: 'Tu as ajouté ou retiré la même longueur. Les côtés des deux triangles sont proportionnels : on multiplie par un même nombre.' }];
}
case 'Cosinus, sinus ou tangente d\'un angle aigu': {
const v = (s.match(/\\widehat\{(\w)\}/) || [])[1], l = { AB: val('AB'), AC: val('AC'), BC: val('BC') }, [adj, opp] = v === 'B' ? ['AB', 'AC'] : ['AC', 'AB'];
const dit = (n, m) => (m === 'BC' ? (n === adj ? 'le cosinus' : 'le sinus') : n === 'BC' ? '' : n === opp ? 'la tangente' : '');
return [['AB', 'AC'], ['AC', 'AB'], ['AB', 'BC'], ['AC', 'BC'], ['BC', 'AB'], ['BC', 'AC']].filter(([n, m]) => o.fraction(l[n], l[m]) !== q.answer).map(([n, m]) => ({
a: o.fraction(l[n], l[m]), m: dit(n, m) ? `Tu as calculé $\\dfrac{${n}}{${m}}$. Pour l'angle $\\widehat{${v}}$, c'est ${dit(n, m)}. Relis ce qui est demandé.` : `Tu as calculé $\\dfrac{${n}}{${m}}$ : le quotient est à l'envers. Quel côté doit être au dénominateur ?`
}));
}
case 'Périmètre d\'un triangle dans un repère': {
const a = Math.sqrt(d2(A, B)), b = Math.sqrt(d2(A, K));
return [{ a: d(a + b), m: 'Tu as additionné deux côtés seulement. Il manque la longueur $BC$.' }, { a: d(2 * (a + b)), m: 'Tu as pris $BC = AB + AC$. Ce serait vrai si $A$ était sur le segment $[BC]$ : utilise la formule de la distance.' },
{ a: d(a + b + a * a + b * b), m: 'Tu as pris $BC^2$ pour $BC$ : il reste à prendre la racine carrée avant d\'additionner.' }];
}
case 'Distance entière entre deux points': case 'Distance lue dans un repère orthonormé': case 'Distance entre deux points': {
const [U, V] = Object.values(P), F = longueurFausse(U, V);
if (q.options) return choix((t) => { const z = t.split('=').pop(), m = z.match(/(\d*)\\sqrt\{(\d+)\}/), n = m ? (Number(m[1]) || 1) ** 2 * Number(m[2]) : num((z.match(/\d+/) || ['0'])[0]) ** 2; return (F.find((f) => f.n === n) || { m: 'Calcule d\'abord les deux écarts, en gardant les signes. Élève chacun au carré, additionne, puis prends la racine carrée.' }).m; });
return F.map(({ n, m }) => ({ a: ecrit(n), m }));
}
case 'Volume d\'un solide usuel': {
const r = num(s.match(/rayon \$(\d+)/)[1]), h = num((s.match(/hauteur \$(\d+)/) || ['', '0'])[1]), v = (n) => (Number.isInteger(n) ? `${n}π` : `${o.fraction(Math.round(3 * n), 3)}π`);
if (/boule/.test(s)) return [{ a: v(4 * r ** 3), m: 'Tu as oublié de diviser par $3$. Le volume d\'une boule est $\\dfrac{4}{3}\\pi r^3$.' }, { a: v(4 * r * r), m: 'C\'est l\'aire de la sphère. Pour un volume, le rayon est au cube.' }, { a: v(4 * r * r / 3), m: 'Tu as pris $r^2$. Dans le volume de la boule, le rayon est au cube.' }, { a: v(r ** 3 / 3), m: 'Il manque le facteur $4$ : le volume d\'une boule est $\\dfrac{4}{3}\\pi r^3$.' }];
const cone = /cône/.test(s), z = cone ? 3 : 1;
return [cone ? { a: v(r * r * h), m: 'C\'est le volume du cylindre de même base et de même hauteur. Un cône en occupe le tiers.' } : r % 3 ? { a: v(r * r * h / 3), m: 'Tu as pris le tiers : c\'est la formule du cône. Pour un cylindre, on multiplie l\'aire de la base par la hauteur.' } : null,
{ a: v(r * h / z), m: 'Tu as oublié le carré du rayon : l\'aire de la base est $\\pi r^2$.' }, { a: v(2 * r * h / z), m: 'Tu as calculé $2 \\times r$ au lieu de $r^2$ : l\'aire de la base est $\\pi \\times r \\times r$.' }].filter((x, i) => x && (r > 2 || i < 2));
}
case 'Calculer une longueur par la trigonométrie': {
const [, connu, l] = s.match(/avec \$(\w\w) = (\d+)\$/), [, v, t] = s.match(/\\widehat\{(\w)\} = (\d+)/), ch = s.match(/Calculer \$(\w\w)\$/)[1], [adj, opp] = v === 'B' ? ['AB', 'AC'] : ['AC', 'AB'];
const Q = { cos: [adj, 'BC'], sin: [opp, 'BC'], tan: [opp, adj] }, NOM = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' }, LIE = { cos: 'le côté adjacent et l\'hypoténuse', sin: 'le côté opposé et l\'hypoténuse', tan: 'le côté opposé et le côté adjacent' };
const f = Object.keys(Q).find((k) => Q[k].includes(connu) && Q[k].includes(ch)), foisJuste = Q[f][0] === ch, x = (k, fois, a) => { const y = Math[k](a); return d(+(fois ? l * y : l / y).toFixed(1)); }, a = t * Math.PI / 180;
return [{ a: x(f, !foisJuste, a), m: `Le bon rapport est choisi, mais l'opération est à l'envers. Compare ta réponse à $${connu} = ${l}$ cm : l'hypoténuse est toujours le plus grand côté.`.replace(/ : l'hypoténuse.*$/, f === 'tan' ? ' et reprends l\'égalité : quel côté est au numérateur ?' : '$&') },
...['cos', 'sin', 'tan'].filter((k) => k !== f).flatMap((k) => [true, false].map((fois) => ({ a: x(k, fois, a), m: `C'est ce qu'on obtient avec ${NOM[k]}, qui relie ${LIE[k]}. Est-ce bien ce que l'on a ici ?` }))),
{ a: x(f, foisJuste, Number(t)), m: 'Ta calculatrice est peut-être en radians. Règle-la en degrés, puis recommence le même calcul.' }];
}
case 'Calculer un angle par la trigonométrie': {
const [[, n, a], [, m, b]] = [...s.matchAll(/\$(\w\w) = (\d+)\$/g)], v = s.match(/\\widehat\{(\w)\}/)[1], adj = v === 'B' ? 'AB' : 'AC', f = m !== 'BC' ? 'atan' : n === adj ? 'acos' : 'asin', NOM = { acos: 'le cosinus', asin: 'le sinus', atan: 'la tangente' }, r = a / b;
return ['acos', 'asin', 'atan'].filter((k) => k !== f && r <= 1).map((k) => ({ a: d(Math.round(Math[k](r) * 180 / Math.PI)), m: `C'est ce qu'on obtient avec ${NOM[k]}. Repère d'abord si $[${n}]$ et $[${m}]$ sont adjacent, opposé ou hypoténuse pour l'angle $\\widehat{${v}}$.` }))
.concat([...(f === 'atan' ? [{ a: d(Math.round(90 - Math[f](r) * 180 / Math.PI)), m: 'C\'est la mesure de l\'autre angle aigu du triangle. Vérifie quel côté est adjacent à l\'angle demandé.' }] : []), { a: [d(+Math[f](r).toFixed(2)), d(+Math[f](r).toFixed(1)), d(Math.round(Math[f](r)))], m: 'Ta calculatrice est peut-être en radians. Règle-la en degrés, puis recommence le même calcul.' }]);
}
case 'Trouver l\'erreur : distance entre deux points': case 'Trouver l\'erreur : soustraire une coordonnée négative':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: 'Refais le calcul ligne par ligne, à partir des coordonnées. La première ligne fausse est la première qui ne se déduit pas correctement de ce qui la précède.' }];
case 'Corriger l\'erreur : distance entre deux points': case 'Corriger l\'erreur : soustraire une coordonnée négative': {
const h = Number(q.answer), fin = s.split('Ce travail')[0].match(/(\d+)\$\s*$/);
return [...(fin && Number(fin[1]) !== h * h ? [{ a: fin[1], m: 'C\'est le dernier nombre écrit dans le travail, qui contient une erreur. Refais le calcul à partir des coordonnées.' }] : []),
{ a: d(h * h), m: 'C\'est la valeur de $AB^2$ : il reste à prendre la racine carrée.' }, { a: d(Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1])), m: 'Tu as ajouté les deux écarts. On ajoute leurs carrés, puis on prend la racine carrée.' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i);
}
case 'Nature d\'un triangle': case 'Nature d\'un triangle par les longueurs': return natureTriangle();
case 'Aire d\'un triangle rectangle dans un repère': {
const u = d2(A, B), v = d2(A, K), k = Math.round(Math.sqrt(u * v));
return [{ a: d(k), m: 'C\'est l\'aire d\'un rectangle. Le triangle rectangle en est la moitié.' }, { a: o.fraction(u * v, 2), m: 'Tu as multiplié $AB^2$ et $AC^2$. L\'aire utilise les longueurs : prends d\'abord les racines carrées.' },
{ a: d(u + v), m: 'C\'est $BC^2$. L\'aire est la moitié du produit des deux côtés de l\'angle droit.' }];
}
case 'Centre du cercle circonscrit (triangle rectangle)':
return [['A', 'B'], ['A', 'C'], ['B', 'C']].filter(([u, v]) => c(mil(P[u], P[v])) !== q.answer).map(([u, v]) => ({ a: c(mil(P[u], P[v])), m: `C'est le milieu de $[${u}${v}]$. Ce côté est-il l'hypoténuse ? Compare les trois carrés.` }))
.concat([{ a: `(${[0, 1].map((i) => o.fraction(A[i] + B[i] + K[i], 3)).join(';')})`, m: 'Tu as fait la moyenne des trois sommets : c\'est un autre point du triangle. Le centre cherché est à égale distance des trois sommets.' }]);
case 'Effet d\'un agrandissement ou d\'une réduction': {
const N = o.nombres(s.replace(/cm[²³]/g, '')), aire = /une aire totale/.test(s.split('.')[0]);
if (/rapport/.test(s)) { const [x, k] = N, e = aire ? 2 : 3; return [{ a: d(x * k), m: `Tu as multiplié par $${nb(k)}$ : c'est l'effet sur les longueurs, pas sur ${aire ? 'les aires' : 'les volumes'}.` }, { a: d(x * k ** (5 - e)), m: aire ? 'C\'est ce qu\'on obtient avec l\'effet sur les volumes. Une aire se calcule avec deux longueurs seulement.' : 'C\'est ce qu\'on obtient avec l\'effet sur les aires. Un volume se calcule avec trois longueurs.' }, { a: d(x * k * e), m: `Tu as multiplié $${nb(k)}$ par $${e}$ : il faut une puissance, pas un produit.` }]; }
const [x1, y1, x2] = N, z = y1 / x1, k = Math.round(z ** (1 / (aire ? 2 : 3)));
return [{ a: d(x2 * z), m: `Tu as utilisé le même multiplicateur pour l'aire et pour le volume. Cherche d'abord par quel nombre les longueurs sont multipliées.` }, { a: d(x2 * k), m: 'Tu as bien trouvé le rapport des longueurs. Une aire ou un volume n\'est pas multiplié par ce nombre, mais par une de ses puissances.' }];
}
case 'Quatrième sommet d\'un parallélogramme': {
const x = (u, v, w) => [u[0] + v[0] - w[0], u[1] + v[1] - w[1]], F = [[x(B, K, A), 'Avec ce point, c\'est $ABDC$ qui est un parallélogramme. Dans $ABCD$, les diagonales sont $[AC]$ et $[BD]$.'], [x(A, B, K), 'Avec ce point, c\'est $ADBC$ qui est un parallélogramme. Dans $ABCD$, les diagonales sont $[AC]$ et $[BD]$.'],
[mil(A, K), 'C\'est le milieu de $[AC]$, le centre du parallélogramme. Il reste à trouver le symétrique de $B$ par rapport à ce point.']];
if (q.options) return choix((t, v) => (F.find(([p]) => meme(p, v)) || ['', 'Calcule le milieu de $[AC]$, puis celui de $[BD]$ avec ce point : ces deux milieux doivent être confondus.'])[1]);
return F.map(([p, m]) => ({ a: c(p), m }));
}
case 'Symétrique d\'un point': {
const F = [[mil(A, B), 'C\'est le milieu de $[AB]$. Ici, c\'est $B$ qui est au milieu : le symétrique est de l\'autre côté de $B$.'], [[2 * A[0] - B[0], 2 * A[1] - B[1]], 'C\'est le symétrique de $B$ par rapport à $A$. Relis lequel des deux points est le centre.'],
[[B[0] - A[0], B[1] - A[1]], 'Ce sont les écarts entre $A$ et $B$. Il reste à repartir de $B$ en ajoutant ces écarts.'], [[-A[0], -A[1]], 'C\'est le symétrique de $A$ par rapport à l\'origine. Ici, le centre est $B$.']];
if (q.options) return choix((t, v) => (F.find(([p]) => meme(p, v)) || ['', 'Vérifie : le milieu de $[AA\']$ doit être $B$.'])[1]);
return F.map(([p, m]) => ({ a: c(p), m }));
}
case 'Point équidistant sur un axe': {
const n = d2(B, [0, 0]) - d2(A, [0, 0]), k = B[0] - A[0];
return [{ a: o.fraction(A[0] + B[0], 2), m: 'C\'est l\'abscisse du milieu de $[AB]$. Le point cherché est sur l\'axe des abscisses : n\'oublie pas les ordonnées de $A$ et de $B$ dans l\'équation.' },
{ a: o.fraction(n, k), m: 'Le double produit a sans doute été oublié : $(x - a)^2 = x^2 - 2ax + a^2$.' }, { a: o.fraction(-n, 2 * k), m: 'Il y a sans doute une erreur de signe en regroupant les termes : un terme qui change de membre change de signe. Contrôle en calculant $MA^2$ et $MB^2$.' }];
}
case 'Nature d\'un quadrilatère lue dans un repère': {
const para = meme(mil(A, K), mil(B, D));
return choix((t) => (/n'est pas un parall/.test(t) ? 'Calcule les milieux de $[AC]$ et de $[BD]$ : sont-ils confondus ?'
: !para ? 'Commence par comparer les milieux de $[AC]$ et de $[BD]$ : la figure ne suffit pas.'
: /carré$/.test(t) && !/qui/.test(t) ? 'Un carré demande deux égalités : $AC = BD$ et $AB = BC$. Vérifie les deux.'
: 'C\'est bien un parallélogramme. Compare ensuite $AC$ et $BD$, puis $AB$ et $BC$, à l\'aide de leurs carrés.'));
}
default: return [];
}
},
familles_2G1() {
return {
1: [
() => {
const [a, b] = cherche(() => [rnd(2, 7), rnd(2, 6)], ([u, v]) => u !== v && (u + 1) !== v), A = [rnd(-4, 3 - a), rnd(-3, 3 - b)].map((x) => x + 1), h = pick([0, 1]), B = [A[0] + a, h ? A[1] + b : A[1]], D = [A[0], h ? A[1] : A[1] + b], H = [B[0], D[1]], P = [A, B, D, H];
const [U, V, S] = h ? [A, B, [B[0], A[1]]] : [D, B, [D[0], B[1]]], x = [Math.min(-1, ...P.map((p) => p[0])) - 1, Math.max(1, ...P.map((p) => p[0])) + 1], y = [Math.min(-1, ...P.map((p) => p[1])) - 1, Math.max(1, ...P.map((p) => p[1])) + 1];
const r = (t) => `$\\sqrt{${t}}$`;
return qcm({
title: 'Choisir le calcul d\'une longueur sur une figure', skill: 'Reconnaître le théorème de Pythagore dans un repère',
statement: `On a tracé le segment $[AB]$ dans un repère orthonormé. Les traits en pointillés sont parallèles aux axes.${repere({ x, y, pasX: 1, pasY: 1, norme: true, l: 280, points: [[...U, 'A', C.bleu], [...V, 'B', C.bleu]], plus: ({ X, Y }) => seg(X, Y, U, V, { c: C.bleu, w: 2.4 }) + seg(X, Y, U, S, { c: C.orange, w: 1.8, d: '5 4' }) + seg(X, Y, S, V, { c: C.orange, w: 1.8, d: '5 4' }) })}Quel calcul donne la longueur $AB$ ?`,
bon: r(`${a}^2 + ${b}^2`),
faux: melange([[`$${a} + ${b}$`, 'C\'est la longueur du trajet en pointillés. Le segment $[AB]$ est plus court.'], [r(`${a} + ${b}`), 'Dans le théorème de Pythagore, ce sont les carrés des côtés que l\'on additionne.'], [`$${a}^2 + ${b}^2$`, 'Ce calcul donne $AB^2$, et non $AB$.']]).slice(0, 2)
.concat([[r(`${a + 1}^2 + ${b + 1}^2`), 'Pour mesurer un écart, on compte les intervalles, pas les traits du quadrillage.']]),
hint1: 'Regarde le triangle formé par $[AB]$ et les deux traits en pointillés. Quelle est sa nature ?', hint2: `Les côtés de l'angle droit mesurent $${a}$ et $${b}$ unités.`,
solution: `Les traits en pointillés sont perpendiculaires : avec $[AB]$, ils forment un triangle rectangle d'hypoténuse $[AB]$. Ses autres côtés mesurent $${a}$ et $${b}$.\n\nD'après le théorème de Pythagore, $AB^2 = ${a}^2 + ${b}^2$, donc la longueur cherchée est ${r(`${a}^2 + ${b}^2`)}.`
});
},
() => {
const u = pick([24, 27]), w = pick([42, 45]), sortes = melange([['orthonormé', 1, u, u], ['orthogonal', 1, ...pick([[u, w], [w, u]])], ['oblique', 0, u, u], ['quelconque', 0, ...pick([[u, w], [w, u]])]]);
const but = pick(['orthonormé', 'orthonormé', 'orthogonal']), k = sortes.findIndex((z) => z[0] === but);
const un = (i) => {
const [, droit, a, b] = sortes[i], O = [22 + 165 * (i % 2), 118 + 142 * (i > 1)], t = droit ? Math.PI / 2 : 1.05, v = [Math.cos(t), -Math.sin(t)], J = (n) => [O[0] + n * b * v[0], O[1] + n * b * v[1]];
let s = fleche(O, [O[0] + 128, O[1]], { w: 1.6 }) + fleche(O, [O[0] + 104 * v[0], O[1] + 104 * v[1]], { w: 1.6 });
for (let n = 1; n * a < 116; n++) s += L(O[0] + n * a, O[1] - 4, O[0] + n * a, O[1] + 4, { c: C.bleu, w: 2 });
for (let n = 1; n * b < 92; n++) s += L(J(n)[0] - 4, J(n)[1], J(n)[0] + 4, J(n)[1], { c: C.bleu, w: 2 });
return s + (droit ? L(O[0] + 9, O[1], O[0] + 9, O[1] - 9, { c: C.rouge, w: 1.6 }) + L(O[0], O[1] - 9, O[0] + 9, O[1] - 9, { c: C.rouge, w: 1.6 }) : '') + T(O[0] + a, O[1] + 18, '1', { t: 13 }) + T(J(1)[0] - 10, J(1)[1] + 4, '1', { t: 13 }) + T(O[0] + 92, O[1] - 74, `n° ${i + 1}`, { t: 15, g: 700 });
};
const dit = `Quatre repères numérotés. ${sortes.map(([, droit, a, b], i) => `N° ${i + 1} : axes ${droit ? 'perpendiculaires' : 'non perpendiculaires'}, unité de ${a} pixels sur l'axe des abscisses et de ${b} pixels sur l'axe des ordonnées.`).join(' ')}`;
const [phrase, pourquoi] = but === 'orthogonal' ? ['Quel repère est orthogonal, mais pas orthonormé ?', 'Ses axes sont perpendiculaires, mais l\'unité n\'est pas la même sur les deux axes : il est orthogonal sans être orthonormé.']
: pick([['Quel repère est orthonormé ?', 'Ses axes sont perpendiculaires et l\'unité est la même sur les deux axes : il est orthonormé.'], ['Dans quel repère peut-on utiliser la formule $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ ?', 'Cette formule demande un repère orthonormé : des axes perpendiculaires et la même unité sur les deux axes.']]);
return qcm({
title: 'Reconnaître un type de repère', skill: 'Distinguer un repère orthogonal et un repère orthonormé',
statement: `Voici quatre repères. Sur chaque axe, la première graduation est $1$.${fig(dit, [0, 1, 2, 3].map(un).join(''))}${phrase}`, bon: `Le repère n° ${k + 1}`,
faux: sortes.map((z, i) => [`Le repère n° ${i + 1}`, z[1] ? 'Ses axes sont bien perpendiculaires. Compare maintenant l\'unité sur les deux axes, puis relis la question.' : 'Regarde l\'angle entre les deux axes de ce repère : est-ce un angle droit ?', i]).filter((z) => z[2] !== k).map(([a, b]) => [a, b]),
hint1: 'Pose-toi deux questions pour chaque repère : les axes sont-ils perpendiculaires ? L\'unité est-elle la même sur les deux axes ?', hint2: 'Orthogonal : axes perpendiculaires. Orthonormé : axes perpendiculaires et même unité.',
solution: `C'est le repère n° ${k + 1}. ${pourquoi}`
});
},
() => {
const [x1, x2, y1, y2] = cherche(() => [rnd(-7, 7), rnd(-7, 7), rnd(-7, 7), rnd(-7, 7)], ([a, b, c, d]) => Math.abs(a - b) > 1 && Math.abs(c - d) > 1 && Math.abs(a - b) !== Math.abs(c - d) && a !== d && new Set([a, b, c, d]).size === 4);
const A = [x1, y1], S = [x2, y2], h = pick([0, 1]), B = h ? [x2, y1] : [x1, y2], D = h ? [x1, y2] : [x2, y1];
return exo({
title: 'Dernier sommet d\'un rectangle', skill: 'Repérer des points alignés sur une parallèle à un axe',
statement: `$ABCD$ est un rectangle dont les côtés sont parallèles aux axes d'un repère orthonormé. On donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', S)}. Quelles sont les coordonnées du sommet $D$ ?${COUPLE}`, answer: cpl(D),
hint1: 'Fais un dessin à main levée. Deux points sur une même verticale ont la même abscisse, deux points sur une même horizontale ont la même ordonnée.', hint2: `$D$ est relié à $A$ et à $C$. Le côté $[AB]$ est ${h ? 'horizontal' : 'vertical'}, donc $[AD]$ est ${h ? 'vertical' : 'horizontal'}.`,
solution: h ? `Le côté $[AD]$ est vertical : $D$ a la même abscisse que $A$, soit $${x1}$. Le côté $[CD]$ est horizontal : $D$ a la même ordonnée que $C$, soit $${y2}$. Donc ${pt('D', D)}.` : `Le côté $[AD]$ est horizontal : $D$ a la même ordonnée que $A$, soit $${y1}$. Le côté $[CD]$ est vertical : $D$ a la même abscisse que $C$, soit $${x2}$. Donc ${pt('D', D)}.`,
fautes: [{ a: cpl(mil(A, S)), m: 'C\'est le centre du rectangle, le milieu de $[AC]$. On demande un sommet.' }, { a: [cpl(A), cpl(B), cpl(S)], m: 'C\'est un des trois sommets déjà donnés. Le sommet $D$ est en face de $B$.' }, { a: cpl([D[1], D[0]]), m: 'Tu as échangé les deux nombres : l\'abscisse, lue sur l\'axe horizontal, s\'écrit en premier.' }]
});
}
],
2: [
() => {
const p = prenom(), E = (A, B) => [
['soustraire les coordonnées au lieu de les additionner', [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2]],
['oublier de diviser par $2$', [A[0] + B[0], A[1] + B[1]]],
['faire la moyenne de l\'abscisse et de l\'ordonnée d\'un même point', [(A[0] + A[1]) / 2, (B[0] + B[1]) / 2]],
['perdre le signe $-$ de l\'abscisse de $A$', [(-A[0] + B[0]) / 2, (A[1] + B[1]) / 2]],
['échanger l\'abscisse et l\'ordonnée du milieu', [(A[1] + B[1]) / 2, (A[0] + B[0]) / 2]]];
const [A, B] = cherche(() => [[-rnd(1, 8), rnd(-7, 8, [0])], [rnd(-6, 9, [0]), rnd(-7, 8, [0])]], ([U, V]) => { const I = mil(U, V); return new Set([I, ...E(U, V).map((e) => e[1])].map(String)).size === 6; });
const e = E(A, B), k = rnd(0, 4);
return qcm({
title: 'Retrouver l\'erreur dans un calcul de milieu', skill: 'Contrôler les coordonnées d\'un milieu',
statement: `On donne ${pt('A', A)} et ${pt('B', B)}. ${p.nom} annonce que le milieu de $[AB]$ est ${pt('I', e[k][1])}. C'est faux.\n\nQuelle erreur donne ce résultat ?`,
bon: e[k][0][0].toUpperCase() + e[k][0].slice(1), faux: melange(e.filter((z, i) => i !== k)).map(([t, v]) => [t[0].toUpperCase() + t.slice(1), `Avec cette erreur, on obtiendrait $(${nb(v[0])} ; ${nb(v[1])})$. Compare avec le résultat annoncé.`]),
hint1: 'Calcule d\'abord le vrai milieu, puis compare.', hint2: `Le vrai milieu est $(${nb(mil(A, B)[0])} ; ${nb(mil(A, B)[1])})$. Teste chaque erreur proposée sur les abscisses.`,
solution: `Le milieu est $(${nb(mil(A, B)[0])} ; ${nb(mil(A, B)[1])})$ : on additionne les abscisses et on divise par $2$, puis on fait de même avec les ordonnées.\n\nLe résultat annoncé, $(${nb(e[k][1][0])} ; ${nb(e[k][1][1])})$, s'obtient si on se trompe ainsi : ${e[k][0]}.`
});
},
() => {
const [r, sur, dans, hors] = pick([[5, [[3, 4], [4, 3]], [[4, 2], [3, 3], [2, 4], [1, 4]], [[4, 4], [5, 1], [3, 5], [5, 2]]], [10, [[6, 8], [8, 6]], [[7, 7], [9, 4], [5, 8], [4, 9]], [[9, 5], [8, 7], [10, 1], [6, 9]]]]);
const n = rnd(1, 2), W = [rnd(-4, 4, [0]), rnd(-4, 4, [0])], choix = melange([pick(sur), ...melange(dans).slice(0, n), ...melange(hors).slice(0, 3 - n)]), lieux = melange(['Le refuge', 'La ferme', 'Le port', 'Le moulin', 'La gare', 'Le phare', 'Le château', 'Le barrage']);
return multi({
titre: 'Zone couverte par une antenne', competence: 'Comparer des distances à un rayon',
sujet: `Sur une carte, le repère est orthonormé et l'unité est le kilomètre. Une antenne est placée en ${pt('A', W)}. Elle couvre tous les lieux situés à $${r}$ km ou moins.`, question: 'Quels lieux sont couverts ?',
propositions: choix.map(([a, b], i) => { const e = [a * signe(), b * signe()], D = a * a + b * b; return { t: `${lieux[i]}, en $(${W[0] + e[0]} ; ${W[1] + e[1]})$`, v: D <= r * r, p: `Le carré de la distance est $${par(e[0])}^2 + ${par(e[1])}^2 = ${D}$, ${D < r * r ? `plus petit que $${r * r}$` : D > r * r ? `plus grand que $${r * r}$` : `égal à $${r}^2$ : ce lieu est à la limite, il est couvert`}.` }; }),
indice: 'Un lieu est couvert si sa distance à l\'antenne ne dépasse pas le rayon. Un écart plus petit que le rayon ne suffit pas.', indice2: `Compare le carré de chaque distance à $${r}^2 = ${r * r}$.`
});
},
() => {
const [a, b, h] = pick(TRIPLETS), u = pick([50, 60, 80, 100]), [x, y] = pick([[a, b], [b, a]]), S = [rnd(-6, 5), rnd(-6, 5)], F = [S[0] + x * signe(), S[1] + y * signe()], p = prenom(), g = (a + b - h) * u;
return exo({
title: 'Raccourci en ligne droite', skill: 'Comparer deux trajets dans un repère orthonormé',
statement: `Sur le plan d'une ville, les rues sont parallèles aux axes d'un repère orthonormé. L'unité représente $${u}$ m. La gare est en ${pt('G', S)} et le stade en ${pt('S', F)}.\n\n${p.nom} suit les rues sans faire de détour. Un drone va de $G$ à $S$ en ligne droite. Combien de mètres le drone parcourt-il en moins ?`, answer: String(g),
hint1: 'Calcule les deux trajets en unités du repère : les deux écarts bout à bout, puis la distance $GS$.', hint2: `Par les rues, il y a $${a + b}$ unités. Pour la ligne droite, $GS^2 = ${x}^2 + ${y}^2$.`,
solution: `**Par les rues** : l'écart des abscisses est $${x}$ et celui des ordonnées est $${y}$, soit $${a + b}$ unités.\n\n**En ligne droite** : $GS^2 = ${x}^2 + ${y}^2 = ${h * h}$, donc $GS = ${h}$ unités.\n\nLa différence est de $${a + b - h}$ unités, soit $${a + b - h} \\times ${u} = ${g}$ m.`,
fautes: [{ a: String(h * u), m: 'C\'est la longueur du trajet du drone. On demande la différence entre les deux trajets.' }, { a: String((a + b) * u), m: 'C\'est la longueur du trajet par les rues. On demande la différence entre les deux trajets.' }, { a: String(a + b - h), m: 'La différence est juste en unités du repère. Il reste à la convertir en mètres.' }, { a: '0', m: 'La ligne droite est toujours plus courte qu\'un trajet qui tourne : $GS$ n\'est pas la somme des deux écarts.' }]
});
},
() => {
const [M, N, P, Q] = melange('EFGHJKLMNPRSTU'.split('')).slice(0, 4), n = M + N + P + Q;
const COTES = 'Cette égalité est vraie dans tous les parallélogrammes : elle n\'apporte rien de nouveau.';
const [quoi, bon, faux, h1, h2, sol] = pick([
[`$${n}$ est un parallélogramme. Quelle égalité suffit pour prouver que c'est un **rectangle** ?`, `$${M}${P} = ${N}${Q}$`, [[`$${M}${N} = ${P}${Q}$`, COTES], [`$${N}${P} = ${M}${Q}$`, COTES], [`$${M}${N} = ${N}${P}$`, 'Avec deux côtés consécutifs égaux, un parallélogramme est un losange, pas forcément un rectangle.']], 'Qu\'ont de particulier les diagonales d\'un rectangle ?', `Les diagonales de $${n}$ sont $[${M}${P}]$ et $[${N}${Q}]$.`, `Un parallélogramme dont les diagonales ont la même longueur est un rectangle. Les diagonales de $${n}$ sont $[${M}${P}]$ et $[${N}${Q}]$.`],
[`$${n}$ est un parallélogramme. Quelle égalité suffit pour prouver que c'est un **losange** ?`, `$${M}${N} = ${N}${P}$`, [[`$${M}${N} = ${P}${Q}$`, COTES], [`$${N}${P} = ${M}${Q}$`, COTES], [`$${M}${P} = ${N}${Q}$`, 'Avec des diagonales de même longueur, un parallélogramme est un rectangle, pas forcément un losange.']], 'Qu\'ont de particulier les côtés d\'un losange ?', 'Dans un parallélogramme, les côtés opposés sont déjà égaux. Quels côtés faut-il comparer ?', 'Un parallélogramme qui a deux côtés **consécutifs** de même longueur est un losange.'],
[`Quelle égalité prouve que le triangle $${M}${N}${P}$ est **rectangle en $${N}$** ?`, `$${M}${P}^2 = ${M}${N}^2 + ${N}${P}^2$`, [[`$${M}${N}^2 = ${M}${P}^2 + ${N}${P}^2$`, `Avec cette égalité, l'hypoténuse serait $[${M}${N}]$. Où serait alors l'angle droit ?`], [`$${N}${P}^2 = ${M}${N}^2 + ${M}${P}^2$`, `Avec cette égalité, l'hypoténuse serait $[${N}${P}]$. Où serait alors l'angle droit ?`], [`$${M}${P} = ${M}${N} + ${N}${P}$`, 'Cette égalité sans carrés dit que les trois points sont alignés.']], 'Quel côté serait l\'hypoténuse ?', `L'hypoténuse est le côté en face de $${N}$.`, `Si le triangle est rectangle en $${N}$, l'hypoténuse est le côté opposé, $[${M}${P}]$. La réciproque du théorème de Pythagore demande donc cette égalité.`],
[`$O$ est le milieu de $[${M}${N}]$. Quelle égalité prouve que $${P}$ est sur le **cercle de diamètre $[${M}${N}]$** ?`, `$O${P} = O${M}$`, [[`$O${M} = O${N}$`, `Cette égalité est vraie dès que $O$ est le milieu. Elle ne dit rien de $${P}$.`], [`$O${P} = ${M}${N}$`, `$${M}${N}$ est le diamètre. Un point du cercle est à une distance égale au rayon du centre.`], [`$${P}${M} = ${P}${N}$`, `Cette égalité place $${P}$ sur la médiatrice de $[${M}${N}]$, pas sur le cercle.`]], 'Quel est le centre de ce cercle ? Quel est son rayon ?', 'Un point est sur un cercle quand sa distance au centre est égale au rayon.', `Le centre est $O$ et le rayon est $O${M}$. Le point $${P}$ est sur le cercle quand sa distance au centre est égale au rayon.`],
[`Quelle information suffit pour prouver que $${n}$ est un **parallélogramme** ? On sait que $${M}$, $${N}$ et $${P}$ ne sont pas alignés.`, `$[${M}${P}]$ et $[${N}${Q}]$ ont le même milieu`, [[`$[${M}${N}]$ et $[${P}${Q}]$ ont le même milieu`, `$[${M}${N}]$ et $[${P}${Q}]$ sont des côtés de $${n}$, pas ses diagonales.`], [`$[${N}${P}]$ et $[${M}${Q}]$ ont le même milieu`, `$[${N}${P}]$ et $[${M}${Q}]$ sont des côtés de $${n}$, pas ses diagonales.`], [`$${M}${P} = ${N}${Q}$`, 'Des diagonales de même longueur ne suffisent pas : certains trapèzes en ont aussi.']], 'Quelle propriété des diagonales caractérise un parallélogramme ?', `Pour trouver les diagonales de $${n}$, on prend une lettre sur deux.`, `Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme. Les diagonales de $${n}$ sont $[${M}${P}]$ et $[${N}${Q}]$.`]
]);
return qcm({ title: 'Choisir l\'égalité qui permet de conclure', skill: 'Choisir la propriété utile à une démonstration', statement: quoi, bon, faux, hint1: h1, hint2: h2, solution: `${sol}\n\nLa bonne réponse est : ${bon}.` });
}
],
3: [
() => {
const type = pick(['rectangle', 'losange', 'cercle']), [p, q] = cherche(() => [rnd(1, 4), rnd(1, 4)], ([a, b]) => a !== b), A = [rnd(-4, 3), rnd(-4, 3)], k = pick([-2, 2]);
const u = [p, q], v = type === 'losange' ? pick([[q, p], [p, -q]]) : [-k * q, k * p], B = [A[0] + u[0], A[1] + u[1]], F = [A[0] + v[0], A[1] + v[1]], S = [B[0] + v[0], B[1] + v[1]], c = (M) => `$(${nb(M[0])} ; ${nb(M[1])})$`;
if (type === 'cercle') return ordre({
titre: 'Démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des coordonnées', redaction: true,
sujet: `${ORTHO}on donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', F)}. On veut trouver le centre du cercle qui passe par $A$, $B$ et $C$.`,
etapes: ['On calcule les carrés des trois longueurs avec les coordonnées.', `On trouve $AB^2 = ${d2(A, B)}$, $AC^2 = ${d2(A, F)}$ et $BC^2 = ${d2(B, F)}$ : on remarque que $AB^2 + AC^2 = BC^2$.`, 'D\'après la réciproque du théorème de Pythagore, le triangle $ABC$ est donc rectangle en $A$.', 'Le cercle qui passe par les sommets de ce triangle rectangle a donc pour diamètre l\'hypoténuse $[BC]$.', `Le centre du cercle est le milieu de ce diamètre : c'est le point de coordonnées ${c(mil(B, F))}.`],
retenir: 'On prouve d\'abord l\'angle droit ; c\'est lui qui permet de placer le centre au milieu de l\'hypoténuse.', indice: 'Aucune propriété du triangle rectangle ne s\'utilise avant d\'avoir prouvé l\'angle droit.'
});
const rect = type === 'rectangle';
return ordre({
titre: 'Démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des coordonnées', redaction: true,
sujet: `${ORTHO}on donne ${pt('A', A)}, ${pt('B', B)}, ${pt('C', S)} et ${pt('D', F)}. On veut prouver que $ABCD$ est un ${type}.`,
etapes: [`Le milieu de la diagonale $[AC]$ a pour coordonnées ${c(mil(A, S))}.`, `L'autre diagonale $[BD]$ a aussi pour milieu ${c(mil(B, F))}, le même point.`, 'Les diagonales ont donc le même milieu : $ABCD$ est un parallélogramme.',
rect ? `On compare les diagonales de ce parallélogramme : $AC^2 = ${d2(A, S)}$ et $BD^2 = ${d2(B, F)}$.` : `On compare deux côtés consécutifs de ce parallélogramme : $AB^2 = ${d2(A, B)}$ et $BC^2 = ${d2(B, S)}$.`,
rect ? 'Ce parallélogramme a des diagonales de même longueur : $ABCD$ est donc un rectangle.' : 'Ce parallélogramme a deux côtés consécutifs de même longueur : $ABCD$ est donc un losange.'],
retenir: `Des ${rect ? 'diagonales' : 'côtés consécutifs'} de même longueur ne ${rect ? 'prouvent un rectangle' : 'prouvent un losange'} que si l'on sait déjà que $ABCD$ est un parallélogramme.`, indice: 'Repère les mots « aussi », « donc » et « ce parallélogramme » : ils renvoient à une étape déjà écrite.'
});
},
() => {
const [a0, b0, h] = pick(TRIPLETS), [e, f] = pick([[a0, b0], [b0, a0]]), abs = pick([0, 1]), g = signe();
const [m, n] = cherche(() => [rnd(-6, 6, [0]), rnd(-6, 6)], ([u]) => u + g * e !== 0 && ![e, h].includes(Math.abs(u + g * e)) && new Set([g * e, g * h, g * (h - f), g * e * e, -g * e].map((k) => u + k).concat(g * e)).size === 6), t = m + g * e, n2 = n + f * signe();
const A = abs ? [m, n] : [n, m], z = abs ? 'x' : 'y', carre = m > 0 ? `(${z} - ${m})^2` : `(${z} + ${-m})^2`;
return exo({
title: 'Retrouver une coordonnée avec une distance', skill: 'Résoudre une équation issue d\'une distance',
statement: `${ORTHO}on donne ${pt('A', A)} et $B(${abs ? `x ; ${n2}` : `${n2} ; y`})$. On sait que $AB = ${h}$ et que $${z} ${g > 0 ? '>' : '<'} ${m}$. Combien vaut $${z}$ ?`, answer: String(t),
hint1: `Écris $AB^2$ avec la formule de la distance : c'est une équation d'inconnue $${z}$.`, hint2: `On obtient $${carre} + ${f}^2 = ${h}^2$. Isole le carré qui contient $${z}$.`,
solution: `On élève la distance au carré : $${carre} + ${f}^2 = ${h}^2$, donc $${carre} = ${h * h} - ${f * f} = ${e * e}$.\n\nLe nombre au carré vaut donc $${e}$ ou $-${e}$. Comme $${z} ${g > 0 ? '>' : '<'} ${m}$, c'est $${g * e}$ : $${z} = ${m} ${g > 0 ? '+' : '-'} ${e} = ${t}$.`,
fautes: [{ a: String(m - g * e), m: `Cette valeur donne la bonne distance, mais elle ne respecte pas la condition $${z} ${g > 0 ? '>' : '<'} ${m}$.` }, { a: String(g * e), m: `C'est l'écart entre les deux ${abs ? 'abscisses' : 'ordonnées'}. Il reste à en déduire $${z}$, à partir de la coordonnée de $A$.` }, { a: String(m + g * (h - f)), m: 'Tu as soustrait les longueurs. Dans la formule de la distance, ce sont les carrés qui s\'ajoutent.' }, { a: String(m + g * h), m: `Tu as avancé de $${h}$ unités le long d'un axe. Mais les deux points n'ont pas la même ${abs ? 'ordonnée' : 'abscisse'}.` }, { a: String(m + g * e * e), m: `C'est le carré de l'écart que tu as utilisé : il reste à prendre une racine carrée.` }]
});
},
() => {
const k = rnd(0, 2), [a, b, h] = pick(k === 1 ? [[6, 8, 10], [3, 4, 5], [12, 16, 20], [5, 12, 13], [10, 24, 26], [9, 12, 15]] : [[2, 3], [1, 4], [2, 5], [3, 5], [4, 5], [1, 6]]), [u, v] = pick([[a, b], [b, a]]);
const [A, B] = cherche(() => { const U = [rnd(-6, 6, [0]), rnd(-6, 6, [0])]; return [U, [U[0] + u * signe(), U[1] + v * signe()]]; }, ([U, V]) => { const x = 2 * V[0] - U[0], y = 2 * V[1] - U[1], z = V[0] - U[0] + V[1] - U[1]; return z !== 2 && new Set([x, y, x + y, 2 * (U[0] + U[1]) - V[0] - V[1]]).size === 4; }), e = [B[0] - A[0], B[1] - A[1]];
const [lignes, r, sens, calc, F] = [
[['def f(xA, yA, xB, yB):', '    u = xB - xA', '    v = yB - yA', '    return u**2 + v**2'], u * u + v * v, 'le carré de la distance $AB$, dans un repère orthonormé', `\`u\` vaut $${e[0]}$ et \`v\` vaut $${e[1]}$. La fonction renvoie $${par(e[0])}^2 + ${par(e[1])}^2 = ${u * u + v * v}$`,
[{ a: repRac(u * u + v * v), m: 'Tu as pris la racine carrée. Relis la dernière ligne : la fonction ne la calcule pas.' }, { a: String((e[0] + e[1]) ** 2), m: 'Tu as élevé la somme au carré. La fonction ajoute les deux carrés.' }, { a: String(2 * (e[0] + e[1])), m: 'En Python, `u**2` est le carré de `u`, pas son double.' }]],
[['from math import sqrt', '', 'def f(xA, yA, xB, yB):', '    u = xB - xA', '    v = yB - yA', '    return sqrt(u**2 + v**2) / 2'], h / 2, 'le rayon du cercle de diamètre $[AB]$, dans un repère orthonormé', `\`u\` vaut $${e[0]}$ et \`v\` vaut $${e[1]}$. La racine carrée de $${a * a + b * b}$ est $${h}$, et la fonction renvoie $${h} \\div 2 = ${nb(h / 2)}$`,
[{ a: String(h), m: 'Tu as calculé la distance $AB$. Relis la fin de la dernière ligne.' }, { a: rep(h * h / 2), m: 'Tu n\'as pas pris la racine carrée : c\'est le rôle de `sqrt`.' }, { a: rep((a + b) / 2), m: 'La racine carrée d\'une somme de carrés n\'est pas la somme des deux nombres.' }]],
[['def f(xA, yA, xB, yB):', '    x = 2 * xB - xA', '    y = 2 * yB - yA', '    return x + y'], 2 * (B[0] + B[1]) - A[0] - A[1], 'la somme des coordonnées du symétrique de $A$ par rapport à $B$', `\`x\` vaut $2 \\times ${par(B[0])} - ${par(A[0])} = ${2 * B[0] - A[0]}$ et \`y\` vaut $2 \\times ${par(B[1])} - ${par(A[1])} = ${2 * B[1] - A[1]}$. La fonction renvoie leur somme, $${2 * (B[0] + B[1]) - A[0] - A[1]}$`,
[{ a: String(2 * B[0] - A[0]), m: 'C\'est la valeur de la variable `x`. Relis ce que renvoie la fonction.' }, { a: String(2 * B[1] - A[1]), m: 'C\'est la valeur de la variable `y`. Relis ce que renvoie la fonction.' }, { a: String(2 * (A[0] + A[1]) - B[0] - B[1]), m: 'Tu as échangé les deux points. Les valeurs de l\'appel sont prises dans l\'ordre des paramètres.' }]]][k];
return exo({
title: 'Lire une fonction Python de géométrie', skill: 'Reconnaître une formule de géométrie dans un programme',
statement: `Voici une fonction Python. Ses paramètres sont les coordonnées de deux points $A$ et $B$.\n\n${programme(lignes, 'python')}\n\nQuel nombre renvoie l'appel \`f(${[...A, ...B].join(', ')})\` ?`, answer: rep(r),
hint1: `Associe d'abord chaque nombre de l'appel à son paramètre : \`xA\` vaut $${A[0]}$, \`yA\` vaut $${A[1]}$, etc.`, hint2: `Calcule les deux premières variables de la fonction, l'une après l'autre. La première vaut $${k === 2 ? 2 * B[0] - A[0] : e[0]}$.`,
solution: `L'appel concerne ${pt('A', A)} et ${pt('B', B)}.\n\n${calc}.\n\nCette fonction calcule ${sens}.`, fautes: F
});
}
],
4: [
() => {
const [dx, s, h] = pick([[6, 8, 10], [8, 6, 10], [12, 5, 13], [5, 12, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17]]), ya = cherche(() => rnd(2, s - 2), (y) => 2 * y !== s && Math.max(y, s - y) < 10), yb = s - ya, xa = rnd(-Math.ceil(dx / 2) - 1, -1), g = signe(), A = [g * xa, ya], B = [g * (xa + dx), yb], u = pick([50, 100]);
const y1 = Math.max(ya, yb) + 1, X0 = [Math.min(A[0], B[0], 0) - 1, Math.max(A[0], B[0], 0) + 1], N = [A[0], -ya], zero = A[0] + (B[0] - A[0]) * ya / s;
const entier = (n) => (Number.isInteger(Math.sqrt(n)) ? Math.sqrt(n) : null), parA = entier(dx * dx + yb * yb), parB = entier(dx * dx + ya * ya), direct = entier(dx * dx + (ya - yb) ** 2);
const grand = y1 > 6 || dx > 6 ? 2 : 1, carte = (o) => repere({ x: X0, y: [o.bas, y1], pasX: grand, pasY: grand, norme: true, l: o.l, dit: o.dit, points: [[...A, 'A', C.bleu], [...B, 'B', C.bleu], ...(o.p || [])], plus: ({ X, Y }) => L(X(X0[0]), Y(0), X(X0[1]), Y(0), { c: C.bleu, w: 5 }) + (o.plus ? o.plus(X, Y) : '') });
return exo({
title: 'Le plus court chemin par la rivière', skill: 'Résoudre un problème d\'optimisation avec un symétrique',
statement: `Sur une carte, l'axe des abscisses représente une rivière et l'unité représente $${u}$ m.${carte({ bas: -1, l: 280, dit: `Repère orthonormé. L'axe des abscisses est la rivière. A est en (${A[0]} ; ${A[1]}), B en (${B[0]} ; ${B[1]}).`.replace(/-/g, '−') })}Un cheval part de ${pt('A', A)}, va boire au bord de la rivière, puis rejoint ${pt('B', B)}. Il choisit l'endroit où il boit pour marcher le moins possible.\n\nQuelle est, en mètres, la longueur de ce chemin le plus court ?`, answer: String(h * u),
hint1: 'Place le point $A\'$, symétrique de $A$ par rapport à l\'axe des abscisses. Pour un point $M$ de la rivière, que dire de $MA$ et de $MA\'$ ?', hint2: `Le chemin $A \\to M \\to B$ a la même longueur que le chemin $A' \\to M \\to B$, avec $A'(${N[0]} ; ${N[1]})$. Quand ce deuxième chemin est-il le plus court ?`,
solution: `Soit $A'(${N[0]} ; ${N[1]})$ le symétrique de $A$ par rapport à la rivière. Pour tout point $M$ de la rivière, $MA = MA'$, donc $MA + MB = MA' + MB$.${carte({ bas: -ya - 1, l: 230, p: [[...N, 'A\'', C.rouge], [zero, 0, 'M', C.vert]], dit: 'Le point A\' est le symétrique de A par rapport à la rivière. Le segment [A\'B] coupe la rivière en M ; le chemin de A à M, puis de M à B, est tracé.', plus: (X, Y) => seg(X, Y, N, [zero, 0], { c: C.rouge, w: 2, d: '5 4' }) + seg(X, Y, A, [zero, 0], { c: C.vert, w: 2.4 }) + seg(X, Y, [zero, 0], B, { c: C.vert, w: 2.4 }) })}Ce trajet est le plus court quand $A'$, $M$ et $B$ sont alignés : il vaut alors $A'B$.\n\n$A'B = \\sqrt{(${moins(B[0], A[0])})^2 + (${moins(yb, -ya)})^2} = \\sqrt{${dx * dx} + ${s * s}} = ${h}$ unités, soit $${h} \\times ${u} = ${h * u}$ m.`,
fautes: [{ a: String(h), m: 'La longueur est juste en unités du repère. Il reste à la convertir en mètres.' }, { a: String((dx + s) * u), m: 'Tu as suivi les axes : aller droit à la rivière, la longer, puis repartir. On peut couper en biais.' }, ...(direct ? [{ a: String(direct * u), m: 'C\'est la longueur $AB$ en ligne droite : ce chemin ne passe pas par la rivière.' }] : []),
...(parA ? [{ a: String((ya + parA) * u), m: 'Tu as fait boire le cheval juste en face de $A$. Un autre endroit donne un chemin plus court.' }] : []), ...(parB ? [{ a: String((yb + parB) * u), m: 'Tu as fait boire le cheval juste en face de $B$. Un autre endroit donne un chemin plus court.' }] : [])]
});
},
() => {
const [A, B, K] = cherche(() => [0, 1, 2].map(() => [rnd(-5, 5), rnd(-5, 5)]), ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 5 && new Set([a[0], b[0], c[0]]).size === 3 && new Set([a[1], b[1], c[1]]).size === 3);
const S = [[A, B, K, 'ACBD'], [A, K, B, 'ABCD'], [B, K, A, 'ABDC']].map(([u, v, w, n]) => ({ p: [u[0] + v[0] - w[0], u[1] + v[1] - w[1]], n })), i = pick([0, 1]), max = pick([0, 1]);
const tri = [...S].sort((u, v) => (max ? v.p[i] - u.p[i] : u.p[i] - v.p[i])), bon = tri[0], quoi = `la plus ${max ? 'grande' : 'petite'} ${i ? 'ordonnée' : 'abscisse'}`, tous = [A, B, K, ...S.map((z) => z.p)], borne = (j) => [Math.min(-1, ...tous.map((p) => p[j])) - 1, Math.max(1, ...tous.map((p) => p[j])) + 1];
return exo({
title: 'Trois parallélogrammes possibles', skill: 'Chercher tous les cas dans un problème de géométrie repérée',
statement: `On donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', K)}. On cherche un point $D$ tel que $A$, $B$, $C$ et $D$ soient les quatre sommets d'un parallélogramme, **dans un ordre quelconque**.\n\nIl y a trois points possibles. Donner celui qui a ${quoi}.${COUPLE}`, answer: cpl(bon.p),
hint1: 'Dans un parallélogramme, une diagonale passe par $D$. L\'autre peut être $[AB]$, $[AC]$ ou $[BC]$ : étudie les trois cas.', hint2: `Si $[${S[1].n[0]}${S[1].n[2]}]$ est une diagonale, $D$ est le symétrique de $B$ par rapport au milieu de $[AC]$. Fais de même dans les deux autres cas.`,
solution: `On cherche $D$ pour chaque diagonale possible :\n\n- diagonale $[AB]$ : $D$ est le symétrique de $C$ par rapport au milieu de $[AB]$, soit $(${S[0].p.join(' ; ')})$ ;\n- diagonale $[AC]$ : symétrique de $B$, soit $(${S[1].p.join(' ; ')})$ ;\n- diagonale $[BC]$ : symétrique de $A$, soit $(${S[2].p.join(' ; ')})$.${repere({ x: borne(0), y: borne(1), norme: true, l: 240, dit: 'Triangle ABC et les trois positions possibles de D, qui forment un grand triangle autour de ABC.', points: [[...A, 'A', C.bleu], [...B, 'B', C.bleu], [...K, 'C', C.bleu], ...S.map((z) => [...z.p, '', C.rouge])], plus: ({ X, Y }) => polygone(S.map((z) => [X(z.p[0]), Y(z.p[1])]), { c: C.rouge, w: 1.4, d: '5 4' }) + polygone([A, B, K].map((p) => [X(p[0]), Y(p[1])]), { c: C.bleu, w: 2, fond: C.bleu, f: 0.12 }) })}Le point qui a ${quoi} est ${pt('D', bon.p)}.`,
fautes: [...tri.slice(1).map((z) => ({ a: cpl(z.p), m: `Ce point convient : $${z.n}$ est un parallélogramme. Mais un autre point possible a une ${i ? 'ordonnée' : 'abscisse'} plus ${max ? 'grande' : 'petite'}.` })), { a: [cpl(mil(A, B)), cpl(mil(A, K)), cpl(mil(B, K))], m: 'C\'est le milieu d\'un côté du triangle $ABC$ : il peut servir de centre au parallélogramme. Il reste à prendre un symétrique.' }]
});
},
() => {
const [r, b, but] = cherche(() => [rnd(3, 13), rnd(1, 12), rnd(0, 2)], ([u, v, e]) => v < u && 3 * v > u && 5 * v !== 3 * u && u * u - v * v > 5 && (e ? Number.isInteger(Math.sqrt(u * u - v * v)) : rac(u * u - v * v)[0] > 1 && rac(u * u - v * v)[1] > 1)), n = r * r - b * b, sg = signe(), W = [rnd(-3, 3), sg * b], e = Math.sqrt(n), pas = r > 6 ? 5 : r > 3 ? 2 : 1;
const y = sg > 0 ? [Math.min(-1, b - r) - 1, b + r + 1] : [-b - r - 1, Math.max(1, r - b) + 1];
const dessin = (l, fini) => repere({ x: [Math.min(W[0] - r, 0) - 1, Math.max(W[0] + r, 0) + 1], y, pasX: pas, pasY: pas, norme: true, l, points: [[...W, 'A', C.rouge], ...(fini ? [[W[0], 0, 'H', C.vert], [W[0] + e, 0, 'M', C.vert]] : [])], dit: `Repère orthonormé, unité : le kilomètre. L'axe des abscisses est la route. Cercle de centre A (${W[0]} ; ${W[1]}) et de rayon ${r}.${fini ? ' H est le point de la route le plus proche de A ; le triangle rectangle formé par A, H et une extrémité de la portion couverte est tracé.' : ''}`.replace(/\(-|; -/g, (t) => t.replace('-', '−')),
plus: ({ X, Y }) => cercle(X(W[0]), Y(W[1]), X(r) - X(0), { c: C.rouge, w: 2 }) + L(X(W[0] - e), Y(0), X(W[0] + e), Y(0), { c: C.bleu, w: 5 }) + (fini ? seg(X, Y, W, [W[0], 0], { c: C.vert, w: 2 }) + seg(X, Y, W, [W[0] + e, 0], { c: C.rouge, w: 2 }) : '') });
return exo({
title: 'Longueur de route couverte', skill: 'Calculer l\'intersection d\'un cercle et d\'un axe',
statement: `Sur une carte en repère orthonormé, l'unité est le kilomètre et l'axe des abscisses représente une route rectiligne. Une antenne placée en ${pt('A', W)} couvre tous les lieux situés à $${r}$ km ou moins.${dessin(270)}Quelle longueur de route est couverte, en km ? Donner la valeur exacte.`, answer: repRac(4 * n),
hint1: 'Les extrémités de la portion couverte sont sur la route **et** sur le cercle. À quelle distance de $A$ sont-elles ?', hint2: `Soit $M(x ; 0)$ une extrémité : $AM = ${r}$. L'antenne est à $${b}$ km de la route.`,
solution: `Soit $H(${W[0]} ; 0)$ le point de la route le plus proche de $A$ : $AH = ${b}$. Soit $M$ une extrémité de la portion couverte : $AM = ${r}$, et le triangle $AHM$ est rectangle en $H$.${dessin(230, 1)}D'après le théorème de Pythagore, $HM^2 = ${r}^2 - ${b}^2 = ${n}$, donc $HM = ${rac(n)[0] === 1 || rac(n)[1] === 1 ? texRac(n) : `\\sqrt{${n}} = ${texRac(n)}`}$.\n\nLa portion s'étend de part et d'autre de $H$ : sa longueur est $2 \\times ${texRac(n)} = ${texRac(4 * n)}$ km.`,
fautes: [{ a: repRac(n), m: 'C\'est la longueur d\'un seul côté. La route est couverte des deux côtés du point le plus proche de l\'antenne.' }, { a: String(2 * r), m: 'C\'est le diamètre du cercle. Il conviendrait si l\'antenne était au bord de la route.' }, { a: String(2 * (r - b)), m: 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les carrés que l\'on soustrait.' }, { a: repRac(4 * (r * r + b * b)), m: 'Tu as additionné les carrés. Ici, le rayon est l\'hypoténuse : on cherche un côté de l\'angle droit.' }]
});
},
() => {
const [n, u] = pick(pick([[[2, [1, 1]], [8, [2, 2]], [18, [3, 3]]], [[5, [2, 1]], [10, [3, 1]], [13, [3, 2]], [17, [4, 1]], [20, [4, 2]]], [[25, pick([[4, 3], [5, 0]])], [50, pick([[5, 5], [7, 1]])]], [[65, pick([[8, 1], [7, 4]])], [85, pick([[9, 2], [7, 6]])]]]));
const W = [rnd(-4, 4), rnd(-4, 4)], A = pick([u, [u[1], u[0]]]).map((x, i) => W[i] + x * signe()), S = []; for (let x = 0; x * x <= n; x++) { const y = Math.sqrt(n - x * x); if (Number.isInteger(y)) S.push([x, y]); }
const compte = ([x, y]) => (x ? 2 : 1) * (y ? 2 : 1), N = S.reduce((t, z) => t + compte(z), 0);
return exo({
title: 'Points à coordonnées entières d\'un cercle', skill: 'Organiser une recherche de tous les cas',
statement: `${ORTHO}le cercle de centre ${pt('K', W)} passe par le point ${pt('A', A)}. Combien de points de ce cercle, $A$ compris, ont deux coordonnées entières ?`, answer: String(N),
hint1: 'Calcule $KA^2$. Un point du cercle à coordonnées entières est décalé de $K$ d\'un nombre entier d\'unités horizontalement, et d\'un nombre entier verticalement.', hint2: `$KA^2 = ${n}$. Cherche toutes les façons d'écrire $${n}$ comme somme de deux carrés d'entiers, puis pense aux signes et à l'ordre.`,
solution: `$KA^2 = (${moins(A[0], W[0])})^2 + (${moins(A[1], W[1])})^2 = ${n}$. Pour un point du cercle à coordonnées entières, les deux écarts avec $K$ sont des entiers dont la somme des carrés vaut $${n}$.\n\nÉcarts possibles, sans les signes :\n\n${S.map((z) => `- $${z[0]}$ et $${z[1]}$, car $${z.filter((x) => x).map((x) => `${x}^2`).join(' + ')} = ${n}$ : $${compte(z)}$ points avec les signes`).join(' ;\n')}.\n\nEn tout, il y a $${N}$ points.`,
fautes: [{ a: [2, 4, 6, 8, 10, 12, 14, 16, 20, 24].filter((x) => x !== N && x !== n).map(String), m: `Procède dans l'ordre : essaie un écart horizontal de $0$, puis $1$, puis $2$, etc. Pour chacun, l'écart vertical est-il entier ? Compte ensuite les signes possibles.` }, { a: String(n), m: 'C\'est le carré du rayon. On demande un nombre de points.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2G1"] = "722aea";
