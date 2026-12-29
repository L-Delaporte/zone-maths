// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_1re_rad(n) {
let k = 1;
let m = n;
for (let d = 2; d * d <= m; d++) {
while (m % (d * d) === 0) { m /= d * d; k *= d; }
}
return [k, m];
},
_1re_sqrt(n) {
if (n === 0) return '0';
const [k, m] = this._1re_rad(n);
if (m === 1) return String(k);
return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
},
_x1G3proj() {
const [a, b] = this.randChoice([[1, 1], [1, -1], [1, 2], [2, 1], [3, 4], [1, 3], [2, -1], [3, -1]]);
const xA = this.randInt(-6, 6); const yA = this.randInt(-6, 6);
let c;
do { c = this.randInt(-10, 10); } while (a * xA + b * yA + c === 0);
const n2 = a * a + b * b;
const t = a * xA + b * yA + c;
const H = [[xA * n2 - t * a, n2], [yA * n2 - t * b, n2]];
const eq = `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
const hx = this.poly([[xA, ''], [a, 't']]) || '0';
const hy = this.poly([[yA, ''], [b, 't']]) || '0';
return this.makeExact('1G3', 4, 'Projeté orthogonal d\'un point sur une droite',
'Déterminer les coordonnées du projeté orthogonal d\'un point sur une droite',
`Dans un repère orthonormé, on donne $A(${xA} ; ${yA})$ et la droite $D : ${eq}$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $D$.`,
`(${this._xf(H[0][0], H[0][1])};${this._xf(H[1][0], H[1][1])})`,
`$\\vec{n}(${a} ; ${b})$ est normal à $D$, donc c'est un vecteur directeur de la droite $(AH)$, perpendiculaire à $D$ : il existe un réel $t$ tel que $\\overrightarrow{AH} = t\\,\\vec{n}$.`,
`On en déduit $H(${hx} ; ${hy})$. Remplace $x$ et $y$ par ces expressions dans l'équation de $D$.`,
`$\\vec{n}$ est un vecteur directeur de la droite $(AH)$ : il existe un réel $t$ tel que $\\overrightarrow{AH} = t\\,\\vec{n}$, soit $H(${hx} ; ${hy})$. Comme $H \\in D$, en remplaçant $x$ par $${hx}$ et $y$ par $${hy}$ dans l'équation de $D$, on obtient $${this.coefStr(n2, 't')} = ${-t}$${n2 === 1 ? '' : `, soit $t = ${this.frac(-t, n2)}$`}. Donc $H\\left(${this.frac(H[0][0], H[0][1])} ; ${this.frac(H[1][0], H[1][1])}\\right)$.`,
{ instruction: 'Saisir les coordonnées sous la forme (x ; y), par exemple (3/5;-1).' });
},
_xTri3() {
let a; let b; let c;
do { a = this.randInt(2, 12); b = this.randInt(2, 12); c = this.randInt(2, 12); }
while (a >= b + c || b >= a + c || c >= a + b || (a === b && b === c));
return [a, b, c];
},
_x1G3cos() {
const [a, b, c] = this._xTri3();
const num = b * b + c * c - a * a;
const den = 2 * b * c;
return this.makeExact('1G3', 1, 'Cosinus d\'un angle à partir des trois côtés',
'Calculer $\\cos\\widehat{A}$ avec la formule d\'Al-Kashi',
`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Calculer la valeur exacte de $\\cos\\widehat{BAC}$.`,
this._xf(num, den),
'Formule d\'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$. Isole $\\cos\\widehat{A}$.',
`$${a * a} = ${c * c} + ${b * b} - 2 \\times ${c} \\times ${b} \\times \\cos\\widehat{A}$, donc $${den}\\cos\\widehat{A} = ${c * c} + ${b * b} - ${a * a}$.`,
`D'après la formule d'Al-Kashi, $\\cos\\widehat{A} = \\dfrac{AB^2 + AC^2 - BC^2}{2 \\times AB \\times AC} = \\dfrac{${c * c} + ${b * b} - ${a * a}}{2 \\times ${c} \\times ${b}} = ${(() => { const raw = num === 0 ? '0' : `${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{${den}}`; const red = this.frac(num, den).replace('\\frac', '\\dfrac'); return raw === red ? raw : `${raw} = ${red}`; })()}$.${num === 0 ? ' Le triangle est rectangle en $A$.' : num < 0 ? ' Le cosinus est négatif : l\'angle est obtus.' : ''}`,
{ instruction: this._XQ });
},
gen_1G3(tier) {
const xq = this._lyX('1G3', tier, [2, 2, 3, 2][tier - 1]);
if (xq) return xq;
if (tier === 1) {
if (this.randInt(0, 1) === 0) {
const b = this.randInt(2, 10); const c = this.randInt(2, 10);
const obtuse = this.randInt(0, 1) === 1;
const a2 = b * b + c * c + (obtuse ? 1 : -1) * b * c;
return this._xa([String(a2), 'Saisir la valeur exacte de $BC^2$.'], '1G3', 1, 'Formule d\'Al-Kashi : calcul d\'une longueur',
"Appliquer $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$",
`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${obtuse ? 120 : 60}^\\circ$. Calculer $BC^2$.`,
`$BC^2 = ${a2}$`,
[`$BC^2 = ${b * b + c * c + (obtuse ? -1 : 1) * b * c}$`, `$BC^2 = ${b * b + c * c}$`, `$BC^2 = ${(b + c) * (b + c)}$`, `$BC^2 = ${a2 + b * c}$`],
"Formule d'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$.",
`$\\cos(${obtuse ? 120 : 60}^\\circ) = ${obtuse ? '-' : ''}\\frac{1}{2}$.`,
`$BC^2 = ${c * c} + ${b * b} - 2 \\times ${c} \\times ${b} \\times ${obtuse ? '\\left(-\\frac{1}{2}\\right)' : '\\frac{1}{2}'} = ${a2}$, donc $BC = \\sqrt{${a2}}${this._1re_sqrt(a2) === `\\sqrt{${a2}}` ? '' : ' = ' + this._1re_sqrt(a2)}$.`
);
}
const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
const c = this.randInt(-9, 9);
const candidats = [[-b, a], [b, a], [a, -b], [b, -a]];
if (Math.abs(a) === Math.abs(b)) candidats.push([a + 1, b], [a, b + 1]);
const distracteurs = candidats.filter(([u, v]) => a * v - b * u !== 0).map(([u, v]) => `$\\vec{n}(${u} ; ${v})$`);
return this.makeMcq('1G3', 1, 'Vecteur normal à une droite',
"Lire un vecteur normal $\\vec{n}(a ; b)$ sur l'équation $ax + by + c = 0$",
`Parmi les vecteurs suivants, lequel est un vecteur normal à la droite d'équation $${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0$ ?`,
`$\\vec{n}(${a} ; ${b})$`,
distracteurs,
"Une droite d'équation $ax + by + c = 0$ admet $\\vec{n}(a ; b)$ comme vecteur normal.",
"Ne confonds pas avec le vecteur directeur $\\vec{u}(-b ; a)$.",
`Un vecteur normal est $\\vec{n}(${a} ; ${b})$ (coefficients de $x$ et de $y$). Les vecteurs $(${-b} ; ${a})$ et $(${b} ; ${-a})$ sont directeurs.`
);
}
if (tier === 2) {
const sub2 = this.randInt(0, 3);
if (sub2 === 1) {
const tri = this.randChoice([[7, 3, 8, 60], [7, 5, 8, 60], [13, 7, 15, 60], [13, 8, 15, 60], [7, 3, 5, 120], [19, 5, 16, 120], [14, 6, 10, 120], [13, 7, 8, 120], [13, 5, 12, 90], [17, 8, 15, 90], [25, 7, 24, 90]]);
const k = this.randInt(1, 3);
const angle = (x, y, z) => Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180 / Math.PI;
const exact = this.randInt(0, 5) === 0;
let [a, b, c] = tri.slice(0, 3).map((t) => t * k); let w = tri[3];
if (!exact) {
const nette = () => {
if (new Set([a, b, c]).size < 3 || a >= b + c || b >= a + c || c >= a + b) return false;
w = angle(a, b, c);
const autres = [angle(b, a, c), angle(c, a, b), 180 - w];
return w > 20 && w < 150 && Math.abs(w - 90) > 3 && Math.abs(w % 1 - 0.5) > 0.08 && Math.abs(w - Math.round(w)) > 0.06 && autres.every((x) => Math.abs(x - w) > 3);
};
do { a = this.randInt(4, 15); b = this.randInt(4, 15); c = this.randInt(4, 15); } while (!nette());
}
const ang = Math.round(w);
const [V, P, Q] = this.randChoice([['A', 'B', 'C'], ['B', 'A', 'C'], ['C', 'A', 'B']]);
const nom = (x, y) => [x, y].sort().join('');
const VP = nom(V, P); const VQ = nom(V, Q); const PQ = nom(P, Q); const W = `\\widehat{${P}${V}${Q}}`;
const donnees = [[PQ, a], [VQ, b], [VP, c]]; const cotes = this.randChoice([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).map((i) => donnees[i]).map(([n, x]) => `$${n} = ${x}$`);
return this._xa([String(ang), 'Saisir la mesure en degrés (nombre seul).'], '1G3', 2, 'Mesure d\'un angle avec Al-Kashi',
"Calculer un cosinus avec la formule d'Al-Kashi, puis trouver l'angle",
`Dans un triangle $ABC$, ${cotes[0]}, ${cotes[1]} et ${cotes[2]}.\nQuelle est la mesure de l'angle $${W}$, en degrés ? Arrondir au degré si besoin.`,
`$${ang}^\\circ$`,
[...new Set([180 - ang, Math.round(angle(b, a, c)), Math.round(angle(c, a, b)), 90, 30, 45])].filter((x) => x !== ang).slice(0, 4).map((x) => `$${x}^\\circ$`),
`Repère le côté opposé à l'angle cherché : c'est $[${PQ}]$. Écris la formule d'Al-Kashi qui commence par $${PQ}^2$.`,
`$\\cos${W} = \\dfrac{${VP}^2 + ${VQ}^2 - ${PQ}^2}{2 \\times ${VP} \\times ${VQ}}$.`,
`Le côté opposé à l'angle cherché est $[${PQ}]$, donc $\\cos${W} = \\dfrac{${VP}^2 + ${VQ}^2 - ${PQ}^2}{2 \\times ${VP} \\times ${VQ}}$.\n\nOn remplace : $\\cos${W} = \\dfrac{${c * c} + ${b * b} - ${a * a}}{2 \\times ${c} \\times ${b}} = ${this.frac(c * c + b * b - a * a, 2 * b * c)}$.\n\n${exact ? `C'est un cosinus connu : $${W} = ${ang}^\\circ$.` : `La touche $\\cos^{-1}$ (ou arccos) de la calculatrice donne $${W} \\approx ${w.toFixed(1).replace('.', '{,}')}^\\circ$, soit $${ang}^\\circ$ au degré près.`}`
);
}
if (sub2 === 0) {
let a; let b; let c;
do { a = this.randInt(3, 12); b = this.randInt(3, 12); c = this.randInt(3, 12); } while (a >= b + c || b >= a + c || c >= a + b);
const num = b * b + c * c - a * a;
const cs = this.frac(num, 2 * b * c);
return this.makeMcq('1G3', 2, 'Formule d\'Al-Kashi : cosinus d\'un angle',
"Isoler $\\cos\\widehat{A}$ dans la formule d'Al-Kashi",
`Dans un triangle $ABC$, $BC = ${a}$, $AC = ${b}$ et $AB = ${c}$. Calculer $\\cos\\widehat{BAC}$.`,
`$\\cos\\widehat{BAC} = ${cs}$`,
[`$\\cos\\widehat{BAC} = ${this.frac(-num, 2 * b * c)}$`, `$\\cos\\widehat{BAC} = ${this.frac(a * a + b * b - c * c, 2 * a * b)}$`, `$\\cos\\widehat{BAC} = ${this.frac(num, b * c)}$`, `$\\cos\\widehat{BAC} = ${this.frac(b * b + c * c + a * a, 2 * b * c)}$`],
"$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{A}$.",
"Isole $\\cos\\widehat{A} = \\frac{AB^2 + AC^2 - BC^2}{2 \\times AB \\times AC}$.",
`$\\cos\\widehat{BAC} = \\frac{${c}^2 + ${b}^2 - ${a}^2}{2 \\times ${c} \\times ${b}} = ${cs}$.`
);
}
const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6);
const xA = this.randInt(-5, 5); const yA = this.randInt(-5, 5);
const c = -(a * xA + b * yA);
const eq = (cc) => `$${this.poly([[a, 'x'], [b, 'y'], [cc, '']])} = 0$`;
return this._xa([`(${a};${b};${c})`, 'Avec le vecteur normal $\\vec{n}$ donné, l\'équation s\'écrit $ax + by + c = 0$ : saisir (a ; b ; c).'], '1G3', 2, 'Équation d\'une droite de vecteur normal donné',
"Utiliser $\\overrightarrow{AM} \\cdot \\vec{n} = 0$",
`Déterminer une équation cartésienne de la droite passant par $A(${xA} ; ${yA})$ et de vecteur normal $\\vec{n}(${a} ; ${b})$.`,
eq(c),
[eq(-c), `$${this.poly([[-b, 'x'], [a, 'y'], [b * xA - a * yA, '']])} = 0$`, eq(c + 1), `$${this.poly([[a, 'x'], [b, 'y']])} = ${-c === 0 ? 1 : -c + 1}$`].filter(Boolean),
"$M(x ; y)$ appartient à la droite si et seulement si $\\overrightarrow{AM} \\cdot \\vec{n} = 0$.",
`$\\overrightarrow{AM}(x ${this.formatSign(-xA)} ; y ${this.formatSign(-yA)})$.`.replace(/x \+ 0|x - 0/, 'x').replace(/y \+ 0|y - 0/, 'y'),
`$\\overrightarrow{AM} \\cdot \\vec{n} = ${this.poly([[a, xA === 0 ? 'x' : `(x ${this.formatSign(-xA)})`], [b, yA === 0 ? 'y' : `(y ${this.formatSign(-yA)})`]])} = 0 \\iff ${eq(c).slice(1, -1)}$.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 2);
const h = this.randInt(-6, 6); const k = this.randInt(-6, 6); const r = this.randInt(1, 8);
const sq = (v, t) => (t === 0 ? `${v}^2` : `(${v} ${this.formatSign(-t)})^2`);
if (fam === 0) {
const e = (hh, kk, rr) => `$${sq('x', hh)} + ${sq('y', kk)} = ${rr}$`;
return this._xa([`(${h};${k};${r * r})`, 'L\'équation s\'écrit $(x - a)^2 + (y - b)^2 = R$ : saisir (a ; b ; R).'], '1G3', 3, 'Équation d\'un cercle',
"Écrire $(x - x_\\Omega)^2 + (y - y_\\Omega)^2 = r^2$",
`Quelle est une équation du cercle de centre $\\Omega(${h} ; ${k})$ et de rayon $${r}$ ?`,
e(h, k, r * r),
[e(-h, -k, r * r), e(h, k, r), e(k, h, r * r), e(h, k, 2 * r)],
"$M(x ; y)$ est sur le cercle si et seulement si $\\Omega M^2 = r^2$.",
`Le rayon vaut $${r}$ : le membre de droite est $r^2$, et non $r$.`,
`$\\Omega M^2 = r^2 \\iff ${e(h, k, r * r).slice(1, -1)}$.`
);
}
if (fam === 1) {
const D = -2 * h; const E = -2 * k; const F = h * h + k * k - r * r;
return this._xa([`(${h};${k};${r})`, 'Saisir (a ; b ; r), où $\\Omega(a ; b)$ est le centre et $r$ le rayon.'], '1G3', 3, 'Centre et rayon d\'un cercle',
"Retrouver la forme $(x - a)^2 + (y - b)^2 = r^2$ en complétant les carrés",
`L'ensemble des points $M(x ; y)$ tels que $${this.poly([[1, 'x^2'], [1, 'y^2'], [D, 'x'], [E, 'y'], [F, '']])} = 0$ est un cercle. Quels sont son centre et son rayon ?`,
`$\\Omega(${h} ; ${k})$ et $r = ${r}$`,
[`$\\Omega(${-h} ; ${-k})$ et $r = ${r}$`, `$\\Omega(${h} ; ${k})$ et $r = ${r * r}$`, `$\\Omega(${D} ; ${E})$ et $r = ${r}$`, `$\\Omega(${-h} ; ${-k})$ et $r = ${this._1re_sqrt(Math.abs(F)) }$`],
"Complète les carrés : $x^2 - 2ax = (x - a)^2 - a^2$.",
h !== 0 ? `$${this.poly([[1, 'x^2'], [D, 'x']])} = ${sq('x', h)} - ${h * h}$.` : k !== 0 ? `$${this.poly([[1, 'y^2'], [E, 'y']])} = ${sq('y', k)} - ${k * k}$.` : 'Ici il n\'y a pas de terme du premier degré.',
`On obtient $${sq('x', h)} + ${sq('y', k)} = ${r * r}$ : centre $\\Omega(${h} ; ${k})$, rayon $\\sqrt{${r * r}} = ${r}$.`
);
}
let A; let B;
do {
A = [this.randInt(-6, 6), this.randInt(-6, 6)];
B = [this.randInt(-6, 6), this.randInt(-6, 6)];
} while ((A[0] + B[0]) % 2 !== 0 || (A[1] + B[1]) % 2 !== 0 || (A[0] === B[0] && A[1] === B[1]));
const cx = (A[0] + B[0]) / 2; const cy = (A[1] + B[1]) / 2;
const r2 = ((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2) / 4;
const e = (hh, kk, rr) => `$${sq('x', hh)} + ${sq('y', kk)} = ${rr}$`;
return this._xa([`(${cx};${cy};${r2})`, 'L\'équation s\'écrit $(x - a)^2 + (y - b)^2 = R$ : saisir (a ; b ; R).'], '1G3', 3, 'Cercle de diamètre $[AB]$',
"Utiliser $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ ou le milieu de $[AB]$",
`Soit $A(${A[0]} ; ${A[1]})$ et $B(${B[0]} ; ${B[1]})$. Quelle est une équation du cercle de diamètre $[AB]$ ?`,
e(cx, cy, r2),
[e(cx, cy, 4 * r2), e(-cx, -cy, r2), e(cx, cy, Math.round(Math.sqrt(r2)) ** 2 === r2 ? Math.sqrt(r2) : 2 * r2), e(B[0] - A[0], B[1] - A[1], r2)],
"Le centre est le milieu de $[AB]$ et le rayon vaut $\\frac{AB}{2}$.",
`Le milieu de $[AB]$ est $I(${cx} ; ${cy})$.`,
`$I(${cx} ; ${cy})$ et $AB^2 = ${4 * r2}$, donc $r^2 = \\frac{AB^2}{4} = ${r2}$. Équation : ${e(cx, cy, r2)}.`
);
}
if (this.randInt(0, 1) === 0) {
const tri = this.randChoice([[7, 3, 8, 60], [7, 5, 8, 60], [13, 7, 15, 60], [13, 8, 15, 60], [7, 3, 5, 120], [19, 5, 16, 120], [14, 6, 10, 120], [13, 7, 8, 120]]);
const k = this.randInt(1, 3);
const [a, b, c, ang] = tri.map((t, i) => (i < 3 ? t * k : t));
const atB = this.randInt(0, 1) === 0;
const V = atB ? 'B' : 'C';
const adj = atB ? c : b;
const opp = atB ? b : c;
const adjN = atB ? 'AB' : 'AC'; const oppN = atB ? 'AC' : 'AB';
const ang2 = atB ? '\\widehat{ABC}' : '\\widehat{ACB}';
const num = adj * adj + a * a - opp * opp; const den = 2 * adj * a;
const g = (x, y) => (y === 0 ? Math.abs(x) : g(y, x % y));
const d = g(Math.abs(num), den);
const ansIn = den / d === 1 ? String(num / d) : `${num / d}/${den / d}`;
const cosA = ang === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}';
return this.makeExact('1G3', 4, 'Défi : Al-Kashi en deux temps',
"Enchaîner deux applications de la formule d'Al-Kashi",
`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${ang}^\\circ$.\n1. Calculer $BC$.\n2. En déduire la valeur exacte de $\\cos${ang2}$.`,
ansIn,
`Calcule d'abord $BC$ avec la formule d'Al-Kashi appliquée à l'angle $\\widehat{A}$. Applique ensuite la formule une seconde fois, à l'angle de sommet $${V}$, et isole son cosinus.`,
`Ici, $BC^2 = ${b}^2 + ${c}^2 - 2 \\times ${b} \\times ${c} \\times \\cos(${ang}^\\circ)$ avec $\\cos(${ang}^\\circ) = ${cosA}$. Puis $${oppN}^2 = ${adjN}^2 + BC^2 - 2 \\times ${adjN} \\times BC \\times \\cos${ang2}$.`,
`1. $BC^2 = ${b * b} + ${c * c} - 2 \\times ${b} \\times ${c} \\times ${ang === 60 ? cosA : `\\left(${cosA}\\right)`} = ${a * a}$, donc $BC = ${a}$.\n2. $\\cos${ang2} = \\frac{${adjN}^2 + BC^2 - ${oppN}^2}{2 \\times ${adjN} \\times BC} = \\frac{${adj * adj} + ${a * a} - ${opp * opp}}{2 \\times ${adj} \\times ${a}} = ${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}${d === 1 ? '' : ` = ${this.frac(num, den)}`}$.`,
{ instruction: 'Saisir la valeur exacte de ce cosinus, par exemple -1/7.' });
}
{
let AB; let AC; let BC;
do { AB = this.randInt(2, 10); AC = this.randInt(2, 10); BC = 2 * this.randInt(1, 8); } while (AB >= AC + BC || AC >= AB + BC || BC >= AB + AC);
const ai2 = (AB * AB + AC * AC) / 2 - BC * BC / 4;
const ai2s = this.isDecimal(ai2) ? this.dec(ai2) : this.frac(2 * (AB * AB + AC * AC) - BC * BC, 4);
return this.makeMcq('1G3', 4, 'Théorème de la médiane',
"Utiliser $AB^2 + AC^2 = 2AI^2 + \\frac{BC^2}{2}$",
`**Pour aller plus loin** (non exigible).\n\nDans un triangle $ABC$, $AB = ${AB}$, $AC = ${AC}$ et $BC = ${BC}$. On note $I$ le milieu de $[BC]$. On rappelle le théorème de la médiane : $AB^2 + AC^2 = 2AI^2 + \\frac{BC^2}{2}$. Calculer $AI^2$.`,
`$AI^2 = ${ai2s}$`,
[`$AI^2 = ${this.dec((AB * AB + AC * AC) / 2 + BC * BC / 4)}$`, `$AI^2 = ${this.dec(AB * AB + AC * AC - BC * BC / 2)}$`, `$AI^2 = ${this.dec((AB * AB + AC * AC - BC * BC) / 2)}$`, `$AI^2 = ${this.dec(ai2 + 1)}$`],
"Isole $AI^2$ dans la formule rappelée : $2AI^2 = AB^2 + AC^2 - \\frac{BC^2}{2}$.",
`$\\frac{BC^2}{2} = ${BC * BC / 2}$.`,
`$2AI^2 = AB^2 + AC^2 - \\frac{BC^2}{2} = ${AB * AB} + ${AC * AC} - ${BC * BC / 2} = ${AB * AB + AC * AC - BC * BC / 2}$, donc $AI^2 = ${ai2s}$.`
);
}
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1G3': { 1: ['_x1G3cos'], 4: ['_x1G3proj'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1G3() {
const forme = rnd(1, 3), b = rnd(2, 8), c = rnd(2, 8, [b]), t = forme === 2 || (forme === 1 && Math.random() < 0.4) ? 120 : 60, S = b * b + c * c, p = b * c, R = t === 60 ? S - p : S + p;
const k = forme === 1 ? p : 2 * p, co = t === 120 && forme !== 2 ? -0.5 : 0.5, z = forme === 3 ? (S - k) / 2 : S - k * co;
return {
type: 'relations', sujet: 'formule d\'Al-Kashi', intro: `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${t}^\\circ$. ${nom()} calcule $BC^2$.`, fausse: forme, v: { BC: Math.sqrt(R), AB: c, AC: b, BAC: t },
lignes: [`$BC^2 = AB^2 + AC^2 - ${forme === 1 ? '' : '2 \\times '}AB \\times AC \\times \\cos(\\widehat{BAC})$`, `$BC^2 = ${c * c} + ${b * b} - ${k} \\times ${co < 0 ? '(-0{,}5)' : '0{,}5'}$`, forme === 3 ? `$BC^2 = ${S - k} \\times 0{,}5$` : `$BC^2 = ${S} ${co < 0 ? '+' : '-'} ${dec(k / 2)}$`, `$BC^2 = ${dec(z)}$`],
pourquoi: ['Il manque un facteur $2$ dans le dernier terme : la formule d\'Al-Kashi vient de $\\|\\vec{u} - \\vec{v}\\|^2$, qui contient un double produit.', '$\\cos(120^\\circ) = -0{,}5$ : le cosinus d\'un angle obtus est négatif.', `La multiplication est prioritaire : $0{,}5$ ne multiplie que $${2 * p}$.`][forme - 1],
correction: `$BC^2 = ${S} ${t === 60 ? '-' : '+'} ${p} = ${R}$.`,
demande: 'Combien vaut $BC^2$ ?', reponse: R, cible: 'BC^2',
indice: 'Écris toi-même la formule d\'Al-Kashi, puis compare chaque ligne avec ton calcul.', indice2: 'Vérifie dans l\'ordre : la formule, la valeur du cosinus, puis la priorité des opérations.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1G3(tier) {
if (tier > 3) return null;
const obtus = tier > 1 && Math.random() < 0.6, t = obtus ? 120 : 60, b = rnd(2, 9), c = rnd(3, 9, [b]), S = b * b + c * c + (obtus ? b * c : -b * c);
const m = 120 / Math.max(b, c), dx = c * m, ax = obtus ? 90 : 45, ay = 150, cx = ax + b * m * Math.cos(t * Math.PI / 180), cy = ay - b * m * Math.sin(t * Math.PI / 180);
const nb = Math.hypot(cy - ay, cx - ax);
const fig = svg(280, 196, `Triangle ABC. AB = ${c}, AC = ${b}, angle A : ${t} degrés.`, `<polygon points="${R(ax)},${ay} ${R(ax + dx)},${ay} ${R(cx)},${R(cy)}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>`
+ `<path d="M ${R(ax + 22)} ${ay} A 22 22 0 0 0 ${R(ax + 22 * (cx - ax) / nb)} ${R(ay + 22 * (cy - ay) / nb)}" fill="none" stroke="${RED}" stroke-width="2"/>`
+ T(ax - 12, ay + 10, 'A') + T(ax + dx + 12, ay + 10, 'B') + T(cx, cy - 9, 'C') + T(ax + dx / 2, ay + 19, String(c)) + T((ax + cx) / 2 - 13, (ay + cy) / 2 + (obtus ? 12 : -2), String(b)) + (obtus || dx < 75 ? T(ax + dx / 2, ay + 38, `angle A : ${t}°`, { s: 13, c: RED }) : T(ax + 40, ay - 12, `${t}°`, { s: 13, c: RED })));
return exo({
title: 'Al-Kashi sur une figure', skill: 'Appliquer la formule d\'Al-Kashi à partir d\'une figure',
statement: `${fig}Calculer $BC^2$.`, answer: String(S),
hint1: 'Quels côtés encadrent l\'angle donné ?', hint2: `$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos(\\widehat{A})$, avec $\\cos(${t}^\\circ) = ${obtus ? '-0{,}5' : '0{,}5'}$.`,
solution: `$BC^2 = ${c}^2 + ${b}^2 - 2 \\times ${c} \\times ${b} \\times ${obtus ? '(-0{,}5)' : '0{,}5'} = ${b * b + c * c} ${obtus ? '+' : '-'} ${b * c} = ${S}$.${obtus ? ' L\'angle est obtus : $BC$ est plus long que dans un triangle rectangle.' : ''}`
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_1G3(tier) {
if (tier < 2 || tier > 3) return null;
return ordre({
sujet: 'On veut démontrer la formule d\'Al-Kashi dans un triangle $ABC$ : $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos(\\widehat{A})$. Les étapes sont mélangées.',
etapes: ['On décompose le vecteur $\\overrightarrow{BC}$ avec la relation de Chasles : $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.', 'On prend le carré scalaire de cette différence : $BC^2 = \\left(\\overrightarrow{AC} - \\overrightarrow{AB}\\right)^2$.', 'On développe ce carré : $BC^2 = AC^2 - 2\\,\\overrightarrow{AC} \\cdot \\overrightarrow{AB} + AB^2$.', 'On remplace enfin le produit scalaire obtenu par $AB \\times AC \\times \\cos(\\widehat{A})$, ce qui donne la formule.'],
retenir: 'Al-Kashi est le développement d\'un carré scalaire. Si l\'angle $\\widehat{A}$ est droit, on retrouve le théorème de Pythagore.'
});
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
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const triangle = G.atelierFigures.triangle;
const repere = G.atelierFigures.repere;
const plan = G.atelierFigures.plan;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const nom = G.atelierFigures.nom;
const droit = G.atelierFigures.droit;
const cote = G.atelierFigures.cote;
const F = (s) => `\\overrightarrow{${s}}`, D = (s, t) => `${F(s)} \\cdot ${F(t)}`, N = '\\vec{n}', DEG = Math.PI / 180;
const IRR = '*La réponse est un entier ou une fraction irréductible.*';
const MAB = D('MA', 'MB'), tr = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
const carre = (v, t) => (t === 0 ? `${v}^2` : `(${v} ${plus(-t)})^2`);
const cer = (a, b, K) => `${carre('x', a)} + ${carre('y', b)} = ${K}`;
const som = (l) => l.filter(([k]) => k !== 0).map(([k, x], i) => `${i ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${Math.abs(k) === 1 && x ? '' : Math.abs(k)}${x}`).join('') || '0';
const enT = (a, b, c, X, Y) => { const f = (k, l) => (Math.abs(k) === 1 ? '' : Math.abs(k)) + (l.length > 1 || Math.abs(k) === 1 ? `(${l})` : l); return `${a < 0 ? '-' : ''}${f(a, som([[X, ''], [a, 't']]))} ${b < 0 ? '-' : '+'} ${f(b, som([[Y, ''], [b, 't']]))} ${plus(c)}`; };
const lin = (a, b, c) => `${som([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
const rac = (n) => { let k = 1, m = n; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; } return [k, m]; };
const racT = (n) => { const [k, m] = rac(n); return m === 1 ? String(k) : `${k === 1 ? '' : k}√${m}`; };
const racL = (n) => { const [k, m] = rac(n); return m === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${m}}`; };
const racD = (n) => (rac(n)[0] === 1 ? `\\sqrt{${n}}` : `\\sqrt{${n}} = ${racL(n)}`);
const dist = (...l) => new Set(l.map((x) => Math.round(x * 1e6))).size === l.length;
const valeur = (t) => { const m = String(t).replace(',', '.').match(/^(-?)([\d.]*)(?:√(\d+))?(?:\/(\d+))?$/); return m ? String(Math.round((m[1] ? -1 : 1) * (m[2] || 1) * Math.sqrt(m[3] || 1) / (m[4] || 1) * 1e6)) : t; };
const net = (o) => { const l = o.fautes.map((f) => [].concat(f.a).map(valeur)), v = l.flatMap((x) => [...new Set(x)]); return new Set(v).size === v.length && !v.includes(valeur(o.answer)) ? exo(o) : null; };
const refait = (f) => () => { for (let i = 0; i < 20000; i++) { const q = f(); if (q) return q; } throw new Error('1G3 : aucun tirage ne convient'); };
const trip = (a, b, c) => `(${a};${b};${c})`;
const dire = (o, liste) => {
const vus = new Set();
return liste.map(([x, m]) => ({ a: Array.isArray(x) ? (x[1] ? o.fraction(...x) : null) : typeof x === 'number' ? (Number.isFinite(x) ? o.decimal(x, 6) : null) : x, m }))
.filter(({ a }) => a !== null && !vus.has(a) && vus.add(a));
};
const nombre = (s, re) => Number((s.match(re) || [])[1]);
const pt = (s, n) => (s.match(new RegExp(`${n}\\((-?\\d+) ; (-?\\d+)\\)`)) || []).slice(1).map(Number);
const coef = (s) => {
const e = s.replace(/\s/g, ''), k = (x) => (x === undefined ? 0 : x === '' || x === '+' ? 1 : x === '-' ? -1 : Number(x));
return [k((e.match(/([+-]?\d*)x/) || [])[1]), k((e.match(/([+-]?\d*)y/) || [])[1]), Number((e.match(/([+-]?\d+)=0/) || [0, 0])[1])];
};
const OPP = 'Dans $(x - a)^2$, on soustrait l\'abscisse du centre. Pour quelle valeur de $x$ ce carré est-il nul ?';
const OPP2 = 'Dans $(x - a)^2 + (y - b)^2$, on soustrait les coordonnées du centre. Quelles valeurs de $x$ et de $y$ annulent les deux carrés ?';
const kashi = (o, b, c, t) => {
const s = t === 120 ? 1 : -1, S = b * b + c * c;
return dire(o, [
[S - s * b * c, 'Regarde le signe du cosinus : il est positif pour un angle aigu, négatif pour un angle obtus. La formule contient aussi un signe moins.'],
[S, 'C\'est ce que donnerait le théorème de Pythagore, valable pour un angle droit. Il manque le terme avec le cosinus.'],
[S + s * b * c / 2, 'Vérifie le dernier terme : il contient un facteur $2$ **et** le cosinus de l\'angle.'],
[S + 2 * s * b * c, 'Il manque le cosinus de l\'angle dans le dernier terme.'],
[(b - c) ** 2, 'Il manque le cosinus de l\'angle dans le dernier terme.'],
[-s * (b - c) * (b - c) / 2, 'La multiplication est prioritaire : le cosinus multiplie seulement le produit $2 \\times AB \\times AC$.'],
[(b + c) * (b + c) / 2, 'La multiplication est prioritaire : le cosinus multiplie seulement le produit $2 \\times AB \\times AC$.'],
[racT(S + s * b * c), 'C\'est la longueur $BC$. L\'énoncé demande son carré, $BC^2$.'],
[2 * b + 2 * c + s * b * c, 'Au début de la formule, les longueurs sont élevées au carré, pas doublées.'],
[b * c, 'Tu as multiplié les deux longueurs. La formule d\'Al-Kashi commence par la somme de leurs carrés.']]);
};
const cosinus = (o, a, b, c) => {
const n = b * b + c * c - a * a;
return dire(o, [
[[-n, 2 * b * c], 'Vérifie l\'ordre de la soustraction : on retire le carré du côté opposé à l\'angle cherché.'],
[[n, b * c], 'Vérifie le dénominateur : dans la formule d\'Al-Kashi, le produit des deux longueurs a un coefficient.'],
[[a * a + c * c - b * b, 2 * a * c], 'C\'est le cosinus d\'un autre angle du triangle, celui de sommet $B$. Quel côté est en face de $\\widehat{BAC}$ ?'],
[[a * a + b * b - c * c, 2 * a * b], 'C\'est le cosinus d\'un autre angle du triangle, celui de sommet $C$. Quel côté est en face de $\\widehat{BAC}$ ?'],
[[b * b + c * c + a * a, 2 * b * c], 'Tu as additionné les trois carrés. L\'un d\'eux se soustrait. D\'ailleurs, un cosinus ne dépasse jamais $1$.'],
[n, 'Il reste une étape : ce nombre est égal à $2 \\times AB \\times AC \\times \\cos\\widehat{BAC}$.'],
[[b + c - a, 2 * b * c], 'La formule utilise les carrés des trois longueurs.']]);
};
const cle = (t) => {
const s = t.replace(/\$|\\left|\\right/g, ''), m = s.match(/Omega\((-?\d+) ; (-?\d+)\).*?= (\d+)/); if (m) return trip(m[1], m[2], m[3]);
if (/x.*y/.test(s)) {
const [g, d] = s.split(' = '); if (!/\^2/.test(s)) { const [a, b, c] = coef(d === '0' ? s : `${g} ${plus(-Number(d))} = 0`); return trip(a, b, c); }
const k = (z) => { const n = g.match(new RegExp(`\\(${z} ([+-]) (\\d+)\\)`)); return n ? (n[1] === '-' ? Number(n[2]) : -n[2]) : 0; }; return trip(k('x'), k('y'), d);
}
return s.replace(/^.*= /, '').replace(/\^\\circ/, '').replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/, '$1/$2').replace('{,}', ',');
};
const accorde = (q, l) => {
const K = (q.options || []).map((t) => valeur(cle(t))), juste = q.options ? K[q.correctIndex] : valeur(q.answer);
return l.flatMap(({ a, m }) => {
if (a instanceof RegExp || (q.options && q.options.includes(a))) return [{ a, m }];
const v = [].concat(a).filter((x) => valeur(x) !== juste), c = q.options ? q.options.filter((_, i) => v.some((x) => valeur(x) === K[i])) : v;
return c.length ? [{ a: c, m }] : [];
});
};
const anciennes = (q, o) => {
const s = q.statement;
switch (q.title) {
case 'Vecteur normal à une droite': case 'Vecteur normal et droite': {
const [a, b] = coef(s.match(/équation (?:cartésienne )?\$(.*?)\$/)[1]);
return q.options.map((t) => {
const [u, v] = pt(t, 'n\\}'); if (u === a && v === b) return null;
return { a: t, m: a * u + b * v === 0 ? 'Ce vecteur a la même direction que la droite : c\'est un vecteur directeur. Un vecteur normal lui est perpendiculaire.'
: u === b && v === a ? 'Tu as échangé les deux coefficients. Le premier nombre du vecteur est le coefficient de $x$.' : 'Relis les deux coefficients de l\'équation, chacun avec son signe.' };
}).filter(Boolean);
}
case 'Formule d\'Al-Kashi : calcul d\'une longueur': case 'Corriger l\'erreur : formule d\'Al-Kashi': {
const c = nombre(s, /AB = (\d+)/), b = nombre(s, /AC = (\d+)/), t = nombre(s, /= (\d+)\^\\circ/), l = kashi(o, b, c, t);
if (/^Corriger/.test(q.title)) { const f = [...s.matchAll(/BC\^2 = (-?[\d{},]+)\$/g)].pop(); if (f) { const x = f[1].replace(/[{}]/g, ''); return [{ a: x, m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais le calcul ligne par ligne.' }, ...l.filter((e) => e.a !== x)]; } }
return l;
}
case 'Al-Kashi sur une figure': {
const d = s.match(/aria-label="([^"]*)"/)[1]; return kashi(o, nombre(d, /AC = (\d+)/), nombre(d, /AB = (\d+)/), nombre(d, /A : (\d+)/));
}
case 'Cosinus d\'un angle à partir des trois côtés': case 'Formule d\'Al-Kashi : cosinus d\'un angle':
return cosinus(o, nombre(s, /BC = (\d+)/), nombre(s, /AC = (\d+)/), nombre(s, /AB = (\d+)/));
case 'Mesure d\'un angle avec Al-Kashi': {
const L = (x, y) => nombre(s, new RegExp(`\\$${[x, y].sort().join('')} = (\\d+)\\$`)), [, P, V, Q] = s.match(/widehat\{(\w)(\w)(\w)\}/) || [];
const a = L(P, Q), b = L(V, Q), c = L(V, P), n = b * b + c * c - a * a, cos = n / (2 * b * c);
const deg = (x) => Math.round(Math.acos(x) * 180 / Math.PI), juste = deg(cos), arr = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const face = `Quel côté est en face de $\\widehat{${P}${V}${Q}}$ ? C'est son carré que l'on soustrait.`, COS = 'C\'est une valeur de cosinus. Il reste à trouver l\'angle, en degrés.', RAD = 'Vérifie l\'unité de ta calculatrice : elle semble réglée en radians.';
return dire(o, [
[180 - juste, 'Regarde le signe du numérateur. Un cosinus positif correspond à un angle aigu, un cosinus négatif à un angle obtus.'],
[deg((a * a + c * c - b * b) / (2 * a * c)), face], [deg((a * a + b * b - c * c) / (2 * a * b)), face],
[deg(n / (b * c)), 'Vérifie le dénominateur : dans la formule d\'Al-Kashi, le produit des deux longueurs a un coefficient.'],
[90 - juste, 'La formule d\'Al-Kashi donne un cosinus. As-tu utilisé la touche du sinus ?'],
[90, `Un angle droit demanderait que le carré de $${[P, Q].sort().join('')}$ soit égal à la somme des deux autres carrés. Calcule les trois carrés.`],
[[n, 2 * b * c], COS], ...[1, 2, 3, 4].map((d) => [arr(cos, d), COS]), ...[1, 2, 3].map((d) => [arr(Math.acos(cos), d), RAD]),
[n, 'Il reste à diviser par $2$ fois le produit des deux côtés de l\'angle, puis à trouver l\'angle.'],
...[30, 45, 60, 150].map((x) => [x, 'Calcule le cosinus de cet angle, puis compare-le à celui que donnent les trois longueurs.'])]).filter(({ a: x }) => x !== String(juste));
}
case 'Équation d\'une droite de vecteur normal donné': {
const A = pt(s, 'A'), [a, b] = pt(s, 'n\\}'), k = a * A[0] + b * A[1], c = b * A[0] - a * A[1];
return dire(o, [[trip(a, b, k), 'Remplace $x$ et $y$ par les coordonnées de $A$ : ton équation est-elle vérifiée ? Regarde le signe de la constante.'],
[trip(-b, a, c), 'Cette droite passe par $A$, mais tu as utilisé $\\vec{n}$ comme vecteur directeur. Les coordonnées d\'un vecteur normal sont les coefficients de $x$ et de $y$.'],
[trip(b, -a, -c), 'Cette droite passe par $A$, mais tu as utilisé $\\vec{n}$ comme vecteur directeur. Les coordonnées d\'un vecteur normal sont les coefficients de $x$ et de $y$.'],
[trip(a, b, 0), 'Avec cette constante, la droite passe par l\'origine. Utilise les coordonnées de $A$ pour trouver $c$.'], [trip(A[0], A[1], -k), 'Tu as échangé les rôles du point et du vecteur : les coefficients de $x$ et de $y$ viennent du vecteur normal.'],
[trip(a, b, -a * A[0] + b * A[1]), 'Développe de nouveau $a(x - x_A) + b(y - y_A)$ : un des deux produits qui forment la constante a un mauvais signe.'], [trip(a, b, a * A[0] - b * A[1]), 'Développe de nouveau $a(x - x_A) + b(y - y_A)$ : un des deux produits qui forment la constante a un mauvais signe.']]);
}
case 'Équation d\'un cercle': case 'Équation cartésienne de cercle': {
const [a, b] = pt(s, 'Omega'), R = nombre(s, /rayon \$(?:R = )?(\d+)/);
if (/cartésienne/.test(q.title)) return [{ a: /\(x \+ 2\)/, m: OPP }, { a: /= 4$/, m: 'Tu as laissé le rayon tel quel. L\'équation traduit $\\Omega M^2$ : quel est le nombre de droite ?' }, { a: /^x\^2/, m: 'Ce cercle a pour centre l\'origine du repère. Place les coordonnées de $\\Omega$ dans l\'équation.' }];
return dire(o, [[trip(a, b, R), 'Le nombre de droite n\'est pas le rayon : l\'équation traduit $\\Omega M^2$, un **carré** de longueur.'], [trip(-a, -b, R * R), OPP2],
[trip(a, b, 2 * R), 'Tu as doublé le rayon. L\'équation traduit $\\Omega M^2$, un **carré** de longueur.'], [trip(-a, -b, R), 'Deux points à revoir : le signe des coordonnées du centre, et le nombre de droite, qui est un carré de longueur.'], [trip(b, a, R * R), 'Tu as échangé l\'abscisse et l\'ordonnée du centre.']]);
}
case 'Centre et rayon d\'un cercle': {
const e = s.match(/x\^2 \+ y\^2(.*?) = 0/)[1].replace(/\s/g, ''), k = (n) => { const m = e.match(new RegExp(`([+-]\\d+)${n}`)); return m ? Number(m[1]) : 0; }, c = Number((e.match(/([+-]\d+)$/) || [0, 0])[1]);
const a = -k('x') / 2, b = -k('y') / 2, K = a * a + b * b - c, R = Math.sqrt(K), h = Math.abs(a) === 7 ? 16 : 14;
return dire(o, [[trip(-a, -b, R), `Regarde les signes du centre : par exemple, $x^2 + ${h}x = (x + ${h / 2})^2 - ${h * h / 4}$, et ce carré est nul pour $x = ${-h / 2}$.`], [trip(a, b, K), 'Tu as donné le nombre de droite. C\'est le carré du rayon : il reste une étape.'],
[trip(2 * a, 2 * b, R), 'Pour compléter un carré, on prend la **moitié** du coefficient de $x$, puis celle du coefficient de $y$.'], [trip(-2 * a, -2 * b, R), 'Tu as recopié les coefficients de $x$ et de $y$. On prend leur moitié, puis on regarde le signe dans le carré.'],
[trip(-a, -b, K), 'Deux points à revoir : le signe des coordonnées du centre, et le nombre de droite, qui est le carré du rayon.'], ...(c < 0 ? [[trip(a, b, racT(-c)), 'Tu as pris la racine de la constante. En complétant les carrés, on retire aussi $a^2$ et $b^2$ : ils changent de membre.']] : [])]);
}
case 'Cercle de diamètre $[AB]$': case 'Cercle défini par un diamètre': {
if (/défini/.test(q.title)) return [{ a: /32/, m: 'Le nombre de droite est $AB^2$, le carré du **diamètre**. L\'équation demande le carré du rayon.' }, { a: /\(x \+ 1\)/, m: OPP }, { a: /\(x - 2\)/, m: 'Le centre est le milieu de $[AB]$. Calcule la moyenne des abscisses, puis celle des ordonnées.' }];
const A = pt(s, 'A'), B = pt(s, 'B'), a = (A[0] + B[0]) / 2, b = (A[1] + B[1]) / 2, d = (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2;
return dire(o, [[trip(a, b, d), 'Le nombre de droite est $AB^2$, le carré du **diamètre**. L\'équation demande le carré du rayon.'], [trip(a, b, d / 2), 'Le rayon est la moitié du diamètre. Quand on divise une longueur par $2$, par combien son carré est-il divisé ?'],
[trip(-a, -b, d / 4), OPP2], [trip(2 * a, 2 * b, d / 4), 'Le milieu s\'obtient avec la **moyenne** des coordonnées : après l\'addition, on divise par $2$.'],
[trip((B[0] - A[0]) / 2, (B[1] - A[1]) / 2, d / 4), 'Pour le milieu, on additionne les coordonnées des deux points avant de diviser par $2$ : on ne les soustrait pas.'], ...(Number.isInteger(Math.sqrt(d / 4)) ? [[trip(a, b, Math.sqrt(d / 4)), 'Tu as donné le rayon. Le nombre de droite est le carré du rayon.']] : [])]);
}
case 'Projeté orthogonal d\'un point sur une droite': {
const A = pt(s, 'A'), [a, b, c] = coef(s.match(/D : (.*?)\$/)[1]), n = a * a + b * b, k = a * A[0] + b * A[1] + c, v = (x, y) => `(${o.fraction(x, n)};${o.fraction(y, n)})`;
const u = -a * b + b * a;
return dire(o, [[v(A[0] * n + k * a, A[1] * n + k * b), 'Ce point est bien sur la perpendiculaire à $D$ passant par $A$, mais vérifie s\'il est sur $D$ : regarde le signe de $t$.'], [`(${A[0]};${A[1]})`, 'C\'est le point $A$. Vérifie avec l\'équation : $A$ n\'est pas sur $D$.'],
[v(A[0] * n - 2 * k * a, A[1] * n - 2 * k * b), 'Tu es allé deux fois trop loin : ce point est le symétrique de $A$ par rapport à $D$.'], [v(-k * a, -k * b), 'Tu as donné les coordonnées de $\\overrightarrow{AH}$. Ajoute-les à celles de $A$.'], [`(${a};${b})`, 'C\'est le vecteur normal $\\vec{n}$. Il donne la direction de $(AH)$, pas le point $H$.'],
...(u === 0 && b ? [[`(${A[0]};${o.fraction(-a * A[0] - c, b)})`, 'Ce point de $D$ a la même abscisse que $A$. La droite $(AH)$ est perpendiculaire à $D$, pas à l\'axe des abscisses.']] : [])]);
}
case 'Théorème de la médiane': {
const c = nombre(s, /AB = (\d+)/), b = nombre(s, /AC = (\d+)/), a = nombre(s, /BC = (\d+)/), S = b * b + c * c;
return dire(o, [[S - a * a / 2, 'C\'est $2AI^2$ : il reste à diviser par $2$.'], [(S - a * a) / 2, 'Vérifie le terme retiré : le rappel donne $\\dfrac{BC^2}{2}$, et non $BC^2$.'], [S / 2 + a * a / 4, 'Quand on isole $2AI^2$, le terme $\\dfrac{BC^2}{2}$ change de membre : on le soustrait.'],
[S / 2 - a * a / 2, 'On divise par $2$ **tout** le membre, y compris le terme en $BC^2$.'], [(S - a / 2) / 2, 'La longueur $BC$ doit être élevée au carré avant d\'être divisée par $2$.'], [(S - a * a / 4) / 2, 'Tu as utilisé $\\left(\\dfrac{BC}{2}\\right)^2$. Dans le rappel, c\'est le carré de $BC$ qui est divisé par $2$.'],
[S - a * a, 'Relis le rappel : $BC^2$ est divisé par $2$, et $AI^2$ est multiplié par $2$.']]);
}
case 'Défi : Al-Kashi en deux temps': {
const c = nombre(s, /AB = (\d+)/), b = nombre(s, /AC = (\d+)/), t = nombre(s, /= (\d+)\^\\circ/), a = Math.round(Math.sqrt(b * b + c * c + (t === 120 ? b * c : -b * c))), enB = /widehat\{ABC\}/.test(s), x = enB ? c : b, y = enB ? b : c, n = x * x + a * a - y * y;
return dire(o, [[a, 'C\'est la longueur $BC$, réponse à la première question. Il reste à calculer le cosinus.'], [[-n, 2 * x * a], 'Vérifie l\'ordre de la soustraction : on retire le carré du côté opposé à l\'angle cherché.'], [[n, x * a], 'Vérifie le dénominateur : le produit des deux longueurs a un coefficient dans la formule.'],
[[y * y + a * a - x * x, 2 * y * a], 'C\'est le cosinus du troisième angle. Quel côté est en face de l\'angle demandé ?'], [[1, 2], 'Est-ce le cosinus de $\\widehat{BAC}$ ? On demande celui d\'un autre angle.'], [[-1, 2], 'Est-ce le cosinus de $\\widehat{BAC}$ ? On demande celui d\'un autre angle.']]);
}
case 'Trouver l\'erreur : formule d\'Al-Kashi':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Compare chaque ligne avec celle qui la précède, et la première avec la formule du cours. Une ligne qui découle bien de la précédente n\'est pas la première ligne fausse.' }];
case 'Équation d\'une droite perpendiculaire':
return [{ a: /^2x \+ 3y/, m: 'Cette droite est **parallèle** à celle de l\'énoncé : elle a le même vecteur normal.' }, { a: /^3x \+ 2y/, m: 'Calcule le produit scalaire des vecteurs normaux $(2 ; 3)$ et $(3 ; 2)$ : est-il nul ?' }, { a: /^-2x/, m: 'Calcule le produit scalaire des vecteurs normaux $(2 ; 3)$ et $(-2 ; 3)$ : est-il nul ?' }];
case 'Justifier que deux droites sont perpendiculaires':
return [{ a: /échangés/, m: 'Essaie cet argument sur $2x + 3y = 0$ et $3x + 2y = 0$ : les coefficients sont échangés, mais les droites ne sont pas perpendiculaires.' }, { a: /colinéaires/, m: 'Des vecteurs normaux non colinéaires montrent que les droites se coupent. Cela ne dit rien de leur angle.' }, { a: /se coupent en un point/, m: 'Deux droites peuvent se couper avec n\'importe quel angle.' }];
default: return [];
}
};
const VERIF = {
'Formule d\'Al-Kashi : calcul d\'une longueur': 'Refais le calcul dans l\'ordre : les deux carrés, puis le produit $2 \\times AB \\times AC \\times \\cos(\\widehat{BAC})$ avec son signe, et enfin la soustraction.',
'Équation d\'une droite de vecteur normal donné': 'Fais deux vérifications : les coordonnées de $A$ vérifient-elles ton équation ? Ses coefficients de $x$ et de $y$ sont-ils les coordonnées de $\\vec{n}$ ?',
'Centre et rayon d\'un cercle': 'Écris l\'équation du cercle que tu as choisi, puis développe-la : retrouves-tu l\'équation de l\'énoncé ?',
'Cercle de diamètre $[AB]$': 'Remplace $x$ et $y$ par les coordonnées de $A$, puis de $B$, dans ton équation : ce cercle passe-t-il par les deux points ?',
'Équation d\'un cercle': 'Quelles valeurs de $x$ et de $y$ annulent les deux carrés ? Ce sont les coordonnées du centre. Le nombre de droite est le carré du rayon.',
'Théorème de la médiane': 'Remplace $AI^2$ par ta réponse dans la formule rappelée : les deux membres sont-ils égaux ?'
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1G3(q, o) {
const l = accorde(q, anciennes(q, o)), m = q.options && VERIF[q.title];
if (!m) return l;
const reste = q.options.filter((t, i) => i !== q.correctIndex && !l.some(({ a }) => (a instanceof RegExp ? a.test(t.replace(/\$/g, '')) : [].concat(a).includes(t))));
return reste.length ? [...l, { a: reste, m }] : l;
},
familles_1G3() {
const T = {
1: [
() => {
const [S, P, Q] = melange(pick(['EFG', 'KLM', 'RST', 'DEF', 'PQR']).split('')), inv = pick([false, false, true]);
const [p, q, t] = cherche(() => [rnd(4, 9), rnd(4, 9), 5 * rnd(8, 25)], ([a, b, x]) => a !== b && (x < 80 || x > 100) && Math.hypot(a - b * Math.cos(x * DEG), b * Math.sin(x * DEG)) > 3.5), r = Math.hypot(p - q * Math.cos(t * DEG), q * Math.sin(t * DEG));
const pos = { [S]: [0, 0], [P]: [p, 0], [Q]: [q * Math.cos(t * DEG), q * Math.sin(t * DEG)] };
if (inv) {
const [x, y, z] = cherche(() => [rnd(4, 9), rnd(4, 9), rnd(4, 12)], ([a, b, c]) => new Set([a, b, c]).size === 3 && a + b > c + 1 && Math.abs(a - b) + 1 < c && a * a + b * b !== c * c), k = (x * x + y * y - z * z) / (2 * x), W = `\\widehat{${P}${S}${Q}}`;
const T3 = { [S]: [0, 0], [P]: [x, 0], [Q]: [k, Math.sqrt(y * y - k * k)] }, f = triangle(T3, { cotes: { [S + P]: String(x), [S + Q]: String(y), [P + Q]: String(z) }, angles: { [S]: '?' }, l: 230, h: 150, dit: `Triangle ${S}${P}${Q}. ${S}${P} = ${x}, ${S}${Q} = ${y}, ${P}${Q} = ${z}. L'angle cherché est en ${S}.` });
const e = (a, b, c, s = '-') => `$${c}^2 = ${a}^2 + ${b}^2 ${s} 2 \\times ${a} \\times ${b} \\times \\cos(${W})$`;
return qcm({
title: 'Choisir l\'égalité d\'Al-Kashi', skill: 'Écrire la formule d\'Al-Kashi dans un triangle quelconque', statement: `On cherche l'angle $${W}$ de ce triangle.${f}Quelle égalité peut-on utiliser ?`, bon: e(x, y, z),
faux: [[e(z, y, x), `Le côté isolé à gauche doit être en face de l'angle $${W}$.`], [e(z, x, y), `Le côté isolé à gauche doit être en face de l'angle $${W}$.`], [e(x, y, z, '+'), 'Vérifie le signe devant le dernier terme : il vient du développement de $\\|\\vec{u} - \\vec{v}\\|^2$.']],
hint1: `Quel côté est en face de l'angle $${W}$ ?`, hint2: `Le côté $[${P}${Q}]$ ne touche pas le sommet $${S}$ : son carré est seul d'un côté de l'égalité.`,
solution: `L'angle de sommet $${S}$ est entre $[${S}${P}]$ et $[${S}${Q}]$, en face de $[${P}${Q}]$. La formule d'Al-Kashi s'écrit donc ${e(x, y, z)}. On peut ensuite isoler le cosinus.`
});
}
const f = triangle(pos, { cotes: { [S + P]: String(p), [S + Q]: String(q), [P + Q]: '?' }, angles: { [S]: `${t}°` }, l: 230, h: 150, dit: `Triangle ${S}${P}${Q}. ${S}${P} = ${p}, ${S}${Q} = ${q}, angle ${S} : ${t} degrés. Le côté [${P}${Q}] est cherché.` });
const c = `\\cos(${t}^\\circ)`, g = [P, Q].sort().join('');
return qcm({
title: 'Choisir l\'égalité d\'Al-Kashi', skill: 'Écrire la formule d\'Al-Kashi dans un triangle quelconque', statement: `On cherche la longueur $${g}$.${f}Quelle égalité est juste ?`,
bon: `$${g}^2 = ${p}^2 + ${q}^2 - 2 \\times ${p} \\times ${q} \\times ${c}$`,
faux: melange([[`$${g}^2 = ${p}^2 + ${q}^2 + 2 \\times ${p} \\times ${q} \\times ${c}$`, 'Vérifie le signe devant le dernier terme : il vient du développement de $\\|\\vec{u} - \\vec{v}\\|^2$.'], [`$${g}^2 = ${p}^2 + ${q}^2 - ${p} \\times ${q} \\times ${c}$`, 'Il manque un facteur dans le dernier terme, celui du double produit.'],
[`$${g} = ${p} + ${q} - 2 \\times ${p} \\times ${q} \\times ${c}$`, 'La formule relie les **carrés** des longueurs.'], [`$${g}^2 = ${p}^2 + ${q}^2$`, 'C\'est le théorème de Pythagore, valable pour un angle droit.'], [`$${g}^2 = (${p} + ${q})^2 \\times ${c}$`, 'Le cosinus ne multiplie que le double produit des deux longueurs.']]),
hint1: 'L\'angle connu est-il droit ? Est-il entre les deux côtés connus ?', hint2: 'La formule d\'Al-Kashi ressemble à une identité remarquable : deux carrés, puis un double produit avec un cosinus.',
solution: `L'angle de $${t}^\\circ$ est entre les deux côtés connus, en face de $[${P}${Q}]$. La formule d'Al-Kashi donne :\n\n$$${g}^2 = ${p}^2 + ${q}^2 - 2 \\times ${p} \\times ${q} \\times ${c}$$\n\nDonc $${g} \\approx ${nb(Math.round(r * 10) / 10)}$.`
});
},
() => {
const [a, b, x, y] = cherche(() => [rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(-3, 3, [0])], ([p, q, u, v]) => Math.abs(p) !== Math.abs(q) && p * u + q * v !== 0 && Math.abs(p * u + q * v) < 13 && Math.abs(u + p) < 5 && Math.abs(v + q) < 5 && q * u - p * v !== 0), c = -a * x - b * y;
const f = repere({ x: [-5, 5], y: [-5, 5], l: 280, norme: true, pasX: 1, pasY: 1, courbes: [{ f: (t) => y - a / b * (t - x), nom: 'd', c: C.bleu }], points: [[x, y, 'A']], vecteurs: [[[x, y], [x + a, y + b], 'n', C.rouge]],
dit: `Repère orthonormé. La droite d passe par A(${x} ; ${y}). Une flèche perpendiculaire à d part de A : c'est le vecteur n(${a} ; ${b}).`.replace(/-/g, '−') });
return qcm({
title: 'Droite et vecteur normal lus sur une figure', skill: 'Trouver l\'équation d\'une droite avec un point et un vecteur normal', statement: `La droite $d$ passe par $A$. Le vecteur $${N}$ est normal à $d$.${f}Quelle est une équation de $d$ ?`, bon: `$${lin(a, b, c)}$`,
faux: melange([[`$${lin(-b, a, b * x - a * y)}$`, `Cette équation utilise $${N}$ comme vecteur directeur. Or $${N}$ est perpendiculaire à $d$ : ses coordonnées sont les coefficients de $x$ et de $y$.`], [`$${lin(a, b, -c)}$`, 'Remplace $x$ et $y$ par les coordonnées de $A$ : cette équation n\'est pas vérifiée.'], [`$${lin(a, -b, b * y - a * x)}$`, `Relis les coordonnées de $${N}$ sur la figure, avec leurs signes, puis compare avec les coefficients.`]]),
hint1: `Lis les coordonnées de $${N}$ : quel est leur rôle dans l'équation $ax + by + c = 0$ ?`, hint2: `$${N}(${a} ; ${b})$, donc $d$ a une équation de la forme $${som([[a, 'x'], [b, 'y']])} + c = 0$. Le point $A$ donne $c$.`,
solution: `On lit $A(${x} ; ${y})$ et $${N}(${a} ; ${b})$. Une équation de $d$ est de la forme $${som([[a, 'x'], [b, 'y']])} + c = 0$.\n\n$A$ est sur $d$ : $${a} \\times ${par(x)} ${plus(b)} \\times ${par(y)} + c = 0$, donc $c = ${c}$.\n\nUne équation de $d$ est $${lin(a, b, c)}$.`
});
},
() => {
const [a, b, R] = cherche(() => [rnd(-7, 7, [0]), rnd(-7, 7, [0]), rnd(2, 9)], ([x, y]) => Math.abs(x) !== Math.abs(y) && (x < 0 || y < 0));
return net({
title: 'Lire le centre et le rayon sur une équation', skill: 'Reconnaître le centre et le rayon d\'un cercle', statement: `Dans un repère orthonormé, un cercle a pour équation $${cer(a, b, R * R)}$. Quels sont son centre $\\Omega(a ; b)$ et son rayon $r$ ?\n\n*Saisir (a ; b ; r).*`, answer: trip(a, b, R),
fautes: [{ a: trip(-a, -b, R), m: 'Pour quelle valeur de $x$ le premier carré est-il nul ? C\'est l\'abscisse du centre.' }, { a: trip(a, b, R * R), m: 'Le nombre de droite est le carré du rayon. Il reste une étape.' }, { a: trip(-a, -b, R * R), m: 'Deux points à revoir : le signe des coordonnées du centre, et le rayon, dont le carré est à droite.' },
{ a: [trip(-a, b, R), trip(a, -b, R)], m: 'L\'une des coordonnées du centre a un mauvais signe : cherche la valeur qui annule chaque carré.' }, { a: [trip(a, b, rep(R * R, 2)), trip(-a, -b, rep(R * R, 2))], m: 'Pour le rayon, tu as divisé par $2$. Quel nombre positif a pour carré le membre de droite ?' }],
hint1: 'Compare avec $(x - a)^2 + (y - b)^2 = r^2$. Attention au signe **moins** dans chaque carré.', hint2: `$${a < 0 ? carre('x', a) : carre('y', b)}$ s'écrit $(${a < 0 ? 'x' : 'y'} - (${a < 0 ? a : b}))^2$. Et le membre de droite est $r^2 = ${R * R}$.`,
solution: `L'équation s'écrit $(x - ${par(a)})^2 + (y - ${par(b)})^2 = ${R}^2$.\n\nLe centre est $\\Omega(${a} ; ${b})$ et le rayon est $${R}$.`
});
},
() => {
const [m, d] = cherche(() => [rnd(2, 12), rnd(1, 14)], ([x, y]) => x !== y && dist(y * y - x * x, x * x - y * y, y * y - 4 * x * x, y * y + x * x, y * y - x, y - x, 0) && y !== 2 * x), v = d * d - m * m;
const cas = d < m ? 'à l\'intérieur' : 'à l\'extérieur';
return net({
title: 'Un produit scalaire avec le milieu', skill: 'Utiliser le milieu d\'un segment dans un produit scalaire', statement: `$I$ est le milieu d'un segment $[AB]$ de longueur $${2 * m}$. $M$ est un point tel que $MI = ${d}$. Calculer $${MAB}$.`, answer: String(v),
fautes: [{ a: String(d * d - 4 * m * m), m: 'Tu as retiré $AB^2$ en entier. On retire $IA^2$, et $IA$ est la moitié de $AB$.' }, { a: String(-v), m: `Vérifie l'ordre de la soustraction. Le point $M$ est ${cas} du cercle de diamètre $[AB]$ : l'angle $\\widehat{AMB}$ est-il aigu ou obtus ?` }, { a: String(d * d + m * m), m: 'Les deux carrés se soustraient : le développement est de la forme $(u + v) \\cdot (u - v)$.' },
{ a: String(d * d - m), m: 'Les deux longueurs de la formule sont élevées au carré : $MI$, et aussi $IA$.' }, { a: String(d * d), m: 'C\'est $MI^2$. Il reste à retirer un autre carré.' }, { a: String((d - m) ** 2), m: 'La différence des carrés n\'est pas le carré de la différence.' }],
hint1: 'Décompose avec le point $I$ : $\\overrightarrow{MA} = \\overrightarrow{MI} + \\overrightarrow{IA}$ et $\\overrightarrow{MB} = \\overrightarrow{MI} - \\overrightarrow{IA}$.', hint2: `$${MAB} = MI^2 - IA^2$, avec $IA = \\dfrac{AB}{2}$.`,
solution: `$I$ est le milieu de $[AB]$, donc $IA = ${m}$. On a :\n\n$$${MAB} = MI^2 - IA^2 = ${d * d} - ${m * m} = ${v}$$\n\nCe nombre est ${v < 0 ? 'négatif : l\'angle $\\widehat{AMB}$ est obtus (ou plat)' : 'positif : l\'angle $\\widehat{AMB}$ est aigu (ou nul)'}.`
});
}
],
2: [
() => {
const T3 = (s) => cherche(() => [rnd(3, 11), rnd(3, 11), rnd(4, 15)], ([a, b, c]) => a <= b && b < c && c < a + b && Math.sign(c * c - a * a - b * b) === s && (s <= 0 || c < a + b - 0.5));
const R = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), sg = cherche(() => [pick([1, -1]), pick([1, -1]), 1, -1, pick([0, 1, -1])], (l) => l.filter((x) => x > 0).length < 4);
const V = cherche(() => sg.map((s) => (s === 0 ? R : T3(s))), (l) => new Set(l.map(String)).size === 5);
return multi({
titre: 'Triangles qui ont un angle obtus', competence: 'Reconnaître un angle obtus avec les trois longueurs', sujet: 'Chaque proposition donne les trois côtés d\'un triangle, dans la même unité.', question: 'Quels triangles ont un angle obtus ?',
propositions: melange(V).map((t) => { const [a, b, c] = t, e = c * c - a * a - b * b, [x, y, z] = melange(t); return { t: `$${x}$, $${y}$ et $${z}$`, v: e > 0, p: `$${c}^2 = ${c * c}$ et $${a}^2 + ${b}^2 = ${a * a + b * b}$. Le plus grand angle est ${e > 0 ? 'obtus' : e < 0 ? 'aigu, les deux autres aussi' : 'droit'}.` }; }),
indice: 'Un seul angle est à tester dans chaque triangle. Lequel ?', indice2: 'Le plus grand angle est en face du plus grand côté. Compare le carré de ce côté à la somme des deux autres carrés.'
});
},
() => {
const [a, b, R] = cherche(() => [rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(2, 4)], ([x, y, r]) => Math.abs(x) !== Math.abs(y) && Math.abs(x) + r <= 6 && Math.abs(y) + r <= 6), P = pick([[a + R, b], [a - R, b], [a, b + R], [a, b - R]]);
const f = repere({ x: [-6, 6], y: [-6, 6], l: 290, norme: true, pasX: 1, pasY: 1, points: [[a, b, 'Ω'], [...P, 'A']], plus: ({ X, Y }) => cercle(X(a), Y(b), X(R) - X(0), { c: C.bleu, w: 2.4 }),
dit: `Repère orthonormé. Cercle de centre Ω(${a} ; ${b}), qui passe par le point A(${P[0]} ; ${P[1]}).`.replace(/-/g, '−') });
return qcm({
title: 'Équation d\'un cercle tracé', skill: 'Écrire l\'équation d\'un cercle', statement: `Le cercle tracé a pour centre $\\Omega$ et passe par $A$.${f}Quelle est son équation ?`, bon: `$${cer(a, b, R * R)}$`,
faux: melange([[`$${cer(-a, -b, R * R)}$`, OPP], [`$${cer(a, b, R)}$`, 'Vérifie avec le point $A$ : remplace $x$ et $y$ par ses coordonnées. Le nombre de droite est le carré d\'une longueur.'], [`$${cer(a, b, 4 * R * R)}$`, 'Tu as utilisé le diamètre. L\'équation contient le carré du rayon.'], [`$${cer(b, a, R * R)}$`, 'Le centre de ce cercle a ses deux coordonnées échangées. Relis l\'abscisse de $\\Omega$ sur l\'axe horizontal.']]),
hint1: 'Lis les coordonnées du centre, puis compte les carreaux entre $\\Omega$ et $A$.', hint2: `$\\Omega(${a} ; ${b})$. L'équation est de la forme $(x - a)^2 + (y - b)^2 = R^2$.`,
solution: `On lit $\\Omega(${a} ; ${b})$ et $\\Omega A = ${R}$. L'équation est $(x - ${par(a)})^2 + (y - ${par(b)})^2 = ${R}^2$, soit :\n\n$$${cer(a, b, R * R)}$$`
});
},
() => {
const [a, b, c, e, g, enX] = cherche(() => [rnd(-7, 7, [0]), rnd(-7, 7, [0]), rnd(-9, 9, [0]), rnd(-9, 9, [0]), rnd(-9, 9, [0]), pick([true, false])], ([x, y, , z, , h]) => { const v = h ? -y * z / x : -x * z / y, w = h ? x * z / y : y * z / x; return Math.abs(x) > 1 && Math.abs(y) > 1 && Math.abs(x) !== Math.abs(y) && dist(v, -v, w, -w, z, 0) && Math.abs(v) < 13 && (Number.isInteger(v) || Math.random() < 0.35); });
const [p, q] = enX ? [a, b] : [b, a], d = `${enX ? 'm' : e === 1 ? '' : e === -1 ? '-' : e}x ${enX ? plus(e).replace(/1$/, (m, i, s) => (s.length === 3 ? '' : m)) : '+ m'}y ${plus(g)} = 0`;
const pr = enX ? `$${a} \\times m ${plus(b)} \\times ${par(e)} = 0$` : `$${a} \\times ${par(e)} ${plus(b)} \\times m = 0$`;
return net({
title: 'Deux droites à rendre perpendiculaires', skill: 'Traduire la perpendicularité de deux droites avec leurs vecteurs normaux', statement: `Dans un repère orthonormé, on donne $d : ${lin(a, b, c)}$ et $d' : ${d}$. Pour quel nombre $m$ ces deux droites sont-elles perpendiculaires ?\n\n${IRR}`, answer: rep(-q * e, p),
fautes: [{ a: rep(q * e, p), m: 'Vérifie le signe quand tu isoles $m$ : l\'autre produit change de membre.' }, { a: rep(p * e, q), m: 'Avec cette valeur, les vecteurs normaux sont colinéaires : les droites sont parallèles.' }, { a: rep(-p * e, q), m: 'Relis l\'équation : quel coefficient multiplie $m$ dans le produit scalaire ? Les coefficients de $x$ vont ensemble, ceux de $y$ aussi.' },
{ a: rep(-p, q * e), m: 'Le quotient est à l\'envers : à la dernière étape, on divise par le coefficient de $m$.' }, { a: String(-q * e), m: 'Il reste une étape : $m$ est encore multiplié par un nombre.' }],
hint1: 'Donne un vecteur normal à chaque droite. Quand les droites sont-elles perpendiculaires ?', hint2: `Les vecteurs normaux sont $${N}(${a} ; ${b})$ et $\\vec{n'}(${enX ? `m ; ${e}` : `${e} ; m`})$. Leur produit scalaire doit être nul.`,
solution: `Un vecteur normal à $d$ est $${N}(${a} ; ${b})$, un vecteur normal à $d'$ est $\\vec{n'}(${enX ? `m ; ${e}` : `${e} ; m`})$.\n\nLes droites sont perpendiculaires si et seulement si $${N} \\cdot \\vec{n'} = 0$, c'est-à-dire ${pr}.\n\nDonc $${p === 1 ? '' : p}m = ${-q * e}$ et $m = ${fr(-q * e, p)}$.`
});
}
],
3: [
() => {
const cas = pick([0, 1, 2]), u = cas === 1 ? 'km' : 'm', [p, q, t] = cherche(() => { const x = cas === 0 ? [5 * rnd(8, 24), 5 * rnd(8, 24)] : cas === 1 ? [rnd(9, 30), rnd(9, 30)] : [10 * rnd(12, 45), 10 * rnd(12, 45)]; return [...x, rnd(38, 130)]; }, ([x, y, a]) => {
const S = x * x + y * y, P = 2 * x * y * Math.cos(a * DEG), r = Math.sqrt(S - P), f = r - Math.floor(r), l = [r, Math.sqrt(S), Math.sqrt(S + P), Math.sqrt(Math.abs(S - P / 2)), x + y].map(Math.round);
return x !== y && x < 2 * y && y < 2 * x && (a < 82 || a > 98) && Math.abs(f - 0.5) > 0.05 && f > 0.02 && f < 0.98 && dist(...l) && !l.slice(1).includes(l[0]);
}), S = p * p + q * q, P = 2 * p * q * Math.cos(t * DEG), r = Math.round(Math.sqrt(S - P)), w = prenom(), k = Math.cos(t * DEG);
const [S0, A, B, txt] = [
['C', 'A', 'B', `Un étang sépare deux arbres $A$ et $B$. D'un point $C$ de la rive, ${w.nom} mesure $CA = ${p}$ m, $CB = ${q}$ m et $\\widehat{ACB} = ${t}^\\circ$.`],
['P', 'E', 'F', `Deux voiliers quittent le port $P$ en même temps, en ligne droite. Deux heures plus tard, le premier est en $E$ et le second en $F$, avec $PE = ${p}$ km, $PF = ${q}$ km et $\\widehat{EPF} = ${t}^\\circ$.`],
['O', 'R', 'S', `${w.nom} observe deux rochers $R$ et $S$ depuis un point $O$ de la plage. Avec un télémètre et une boussole, on obtient $OR = ${p}$ m, $OS = ${q}$ m et $\\widehat{ROS} = ${t}^\\circ$.`]][cas];
const f = triangle({ [S0]: [0, 0], [A]: [p, 0], [B]: [q * k, q * Math.sin(t * DEG)] }, { cotes: { [S0 + A]: `${p} ${u}`, [S0 + B]: `${q} ${u}`, [A + B]: '?' }, angles: { [S0]: `${t}°` }, l: 230, h: 160, dit: `Triangle ${S0}${A}${B}. ${S0}${A} = ${p} ${u}, ${S0}${B} = ${q} ${u}, angle ${S0} : ${t} degrés. Le côté [${A}${B}] est cherché.` });
const g = [['A', 'B'], ['E', 'F'], ['R', 'S']][cas].join(''), rad = Math.sqrt(S - 2 * p * q * Math.cos(t));
return net({
title: 'Une distance qu\'on ne peut pas mesurer', skill: 'Utiliser la formule d\'Al-Kashi dans une situation réelle', statement: `${txt}${f}Quelle distance sépare ${['les deux arbres', 'les deux voiliers', 'les deux rochers'][cas]} ? Arrondir ${u === 'm' ? 'au mètre' : 'au kilomètre'}.`, answer: String(r),
fautes: [{ a: String(Math.round(Math.sqrt(S))), m: 'C\'est ce que donnerait le théorème de Pythagore. L\'angle entre les deux directions n\'est pas droit.' }, { a: String(Math.round(Math.sqrt(S + P))), m: 'Vérifie le signe devant le dernier terme de la formule d\'Al-Kashi, puis celui du cosinus.' }, { a: String(Math.round(Math.sqrt(S - P / 2))), m: 'Vérifie le dernier terme de la formule : il manque un facteur.' },
{ a: [String(Math.round(S - P)), txtD(S - P)], m: 'C\'est le carré de la distance. Il reste une étape.' }, { a: String(p + q), m: 'Tu as additionné les deux longueurs. Ce trajet passe par le point d\'observation ou de départ : il n\'est pas en ligne droite.' }, { a: String(Math.round(rad)), m: 'Ta calculatrice est-elle en mode degrés ? Ce résultat est celui du mode radians.' },
...(S - 2 * p * q > 0 && k > 0 ? [{ a: String(Math.round(Math.sqrt((S - 2 * p * q) * k))), m: 'La multiplication est prioritaire : le cosinus ne multiplie que le double produit.' }] : [])],
hint1: 'On connaît deux côtés et l\'angle qu\'ils forment. Quelle formule relie ces données au troisième côté ?', hint2: `Avec la calculatrice en mode degrés, calcule d'abord le carré :\n\n$$\\begin{aligned} ${g}^2 = {}& ${nb(p)}^2 + ${nb(q)}^2 \\\\ & - 2 \\times ${p} \\times ${q} \\times \\cos(${t}^\\circ) \\end{aligned}$$`,
solution: `D'après la formule d'Al-Kashi :\n\n$$\\begin{aligned} ${g}^2 = {}& ${nb(p)}^2 + ${nb(q)}^2 \\\\ & - 2 \\times ${p} \\times ${q} \\times \\cos(${t}^\\circ) \\end{aligned}$$\n\nLa calculatrice donne $${g}^2 \\approx ${nb(Math.round(S - P))}$, donc $${g} \\approx ${r}$. La distance est d'environ $${r}$ ${u}.`
});
},
() => {
const un = (s) => cherche(() => { const a = rnd(-5, 5), b = rnd(-5, 5), K = s === 0 ? 0 : s > 0 ? rnd(1, 30) : -rnd(1, 14); return [a, b, K, a * a + b * b - K]; }, ([a, b, , c]) => (a || b) && c !== 0 && Math.abs(c) < 45 && (s < 0 || c > 0 || Math.random() < 0.3));
const sg = cherche(() => [1, pick([1, -1]), pick([1, -1]), pick([0, 0, -1]), 1], (l) => l.filter((x) => x > 0).length < 5), V = cherche(() => sg.map(un), (l) => new Set(l.map(([a, b]) => `${a},${b}`)).size === 5);
return multi({
titre: 'Cercle ou non ?', competence: 'Reconnaître une équation de cercle', sujet: 'Chaque proposition est l\'équation d\'un ensemble de points, dans un repère orthonormé.', question: 'Quelles équations sont celles d\'un cercle (de rayon strictement positif) ?',
propositions: melange(V).map(([a, b, K, c]) => ({ t: `$${som([[1, 'x^2'], [1, 'y^2'], [-2 * a, 'x'], [-2 * b, 'y'], [c, '']])} = 0$`, v: K > 0, p: `L'équation s'écrit $${cer(a, b, K)}$. ${K > 0 ? `C'est un cercle de centre $(${a} ; ${b})$.` : K === 0 ? `Elle n'est vérifiée que par le point $(${a} ; ${b})$.` : 'Une somme de carrés n\'est jamais négative : l\'ensemble est vide.'}` })),
indice: 'Complète les carrés dans chaque équation. Quel nombre obtient-on à droite ?', indice2: 'Par exemple, $x^2 - 6x = (x - 3)^2 - 9$. Le nombre isolé à droite est un carré de rayon : quel doit être son signe ?'
});
},
() => {
const [m, R] = cherche(() => [rnd(2, 10), rnd(2, 13)], ([x, y]) => x !== y && y !== 2 * x && !(x === 3 && y === 5) && dist(y, y * y, Math.sqrt(Math.abs(y * y - x * x)), x)), k = R * R - m * m, w = k + 4 * m * m;
return net({
title: 'Rayon d\'un ensemble de points', skill: 'Déterminer un ensemble de points avec le produit scalaire', statement: `$A$ et $B$ sont deux points tels que $AB = ${2 * m}$. L'ensemble des points $M$ tels que $${MAB} = ${k}$ est un cercle. Quel est son rayon ?`, answer: String(R),
fautes: [{ a: String(R * R), m: 'C\'est $MI^2$, le carré du rayon. Il reste une étape.' }, { a: String(m), m: 'C\'est le rayon du cercle de diamètre $[AB]$. Il correspond à un produit scalaire nul.' }, ...(w > 0 ? [{ a: racT(w), m: 'Tu as ajouté $AB^2$ en entier. Dans la transformation, on trouve $IA^2$, où $IA$ est la moitié de $AB$.' }] : []), ...(k > 0 ? [{ a: racT(k), m: 'Tu as pris la racine du produit scalaire. Il faut d\'abord faire apparaître $MI^2$, où $I$ est le milieu de $[AB]$.' }] : []), { a: String(2 * R), m: 'C\'est le diamètre. L\'énoncé demande le rayon.' }],
hint1: 'Introduis le milieu $I$ de $[AB]$ : que devient $\\overrightarrow{MA} \\cdot \\overrightarrow{MB}$ ?', hint2: `$${MAB} = MI^2 - IA^2$, avec $IA = ${m}$. Isole $MI^2$.`,
solution: `Soit $I$ le milieu de $[AB]$ : $IA = ${m}$ et $${MAB} = MI^2 - ${m * m}$.\n\nL'égalité $${MAB} = ${k}$ équivaut à $MI^2 = ${m * m} ${plus(k)} = ${R * R}$, donc à $MI = ${R}$.\n\nC'est le cercle de centre $I$ et de rayon $${R}$.`
});
},
() => {
const o = pick([
{ sujet: `$I$ est le milieu de $[AB]$. On veut démontrer que l'ensemble des points $M$ tels que $${MAB} = 0$ est un cercle.`,
etapes: [`On fait apparaître $I$ avec la relation de Chasles : $${MAB} = (${F('MI')} + ${F('IA')}) \\cdot (${F('MI')} + ${F('IB')})$.`, `Dans cette expression, on remplace $${F('IB')}$ par $-${F('IA')}$, car $I$ est le milieu de $[AB]$.`, 'On développe le produit $(\\overrightarrow{MI} + \\overrightarrow{IA}) \\cdot (\\overrightarrow{MI} - \\overrightarrow{IA})$ ainsi obtenu : il vaut $MI^2 - IA^2$.', 'Cette différence de carrés est nulle si et seulement si $MI = IA$, car des longueurs sont positives.', '$M$ est donc à une distance fixe du point $I$ : l\'ensemble est le cercle de centre $I$ et de rayon $IA$.'], retenir: 'Le cercle de diamètre $[AB]$ est l\'ensemble des points $M$ tels que $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.' },
{ sujet: 'Un point $A$ n\'est pas sur la droite $d$. $H$ est son projeté orthogonal sur $d$, et $M$ est un autre point de $d$. On veut démontrer que $AM > AH$.',
etapes: ['Par définition du projeté orthogonal, la droite $(AH)$ est perpendiculaire à $d$, qui passe par $H$ et $M$.', 'Cette perpendicularité montre que le triangle $AHM$ est rectangle en $H$.', 'Dans ce triangle rectangle, le théorème de Pythagore donne $AM^2 = AH^2 + HM^2$.', 'Or $HM^2 > 0$, car $M$ est distinct de $H$. L\'égalité précédente donne donc $AM^2 > AH^2$.', 'Les longueurs sont positives : elles sont rangées comme leurs carrés, ce qui donne $AM > AH$.'], retenir: '$H$ est le point de $d$ le plus proche de $A$ : $AH$ est la distance de $A$ à $d$.' },
{ sujet: `Dans un repère orthonormé, $d$ est la droite d'équation $ax + by + c = 0$. On veut démontrer que $${N}(a ; b)$ est normal à $d$.`,
etapes: ['On prend deux points distincts de $d$, notés $P(x ; y)$ et $Q(x\' ; y\')$.', 'Les coordonnées de ces deux points vérifient l\'équation : $ax + by + c = 0$ et $ax\' + by\' + c = 0$.', 'On soustrait ces deux égalités : $a(x\' - x) + b(y\' - y) = 0$.', `Le membre de gauche obtenu est le produit scalaire $${N} \\cdot ${F('PQ')}$ : il est donc nul.`, `Ce produit scalaire nul montre que $${N}$ est orthogonal à $${F('PQ')}$, qui dirige $d$ : il est normal à $d$.`], retenir: 'Les coefficients de $x$ et de $y$ sont les coordonnées d\'un vecteur normal.' }
]);
return ordre({ titre: 'Reconstituer une démonstration du chapitre', competence: 'Démontrer avec le produit scalaire', indice: 'Commence par l\'étape qui introduit les objets, puis cherche, pour chaque étape, ce qu\'elle réutilise.', ...o });
}
],
4: [
() => {
const [a, b, X, Y, t] = cherche(() => [...pick([[1, 1], [1, -1], [1, 2], [2, 1], [2, -1], [1, -2], [1, 3], [3, -1], [3, 1], [3, 2], [2, -3], [3, 4], [4, -3]]), rnd(-6, 6), rnd(-6, 6), rnd(-4, 4, [0])], ([p, q, x, y, k]) => { const c = -(p * (x + k * p) + q * (y + k * q)); return Math.abs(c) < 30 && Math.abs(k) + (p * p + q * q > 13 ? 2 : 0) < 5 && x + k * p !== x && (x + k * p || y + k * q) && c !== 0; });
const n = a * a + b * b, H = [X + t * a, Y + t * b], c = -(a * H[0] + b * H[1]), d2 = t * t * n, cx = pick([true, false]), v = Math.abs(t) * n;
return net({
title: 'Distance d\'un point à une droite', skill: 'Calculer la distance d\'un point à une droite avec le projeté orthogonal',
statement: cx ? `Sur un plan muni d'un repère orthonormé d'unité $1$ km, une route suit la droite $d : ${lin(a, b, c)}$. Une ferme est au point $A(${X} ; ${Y})$. Quelle est la longueur, en km, du plus court chemin en ligne droite de la ferme à la route ?\n\n*Donner la valeur exacte.*`
: `Dans un repère orthonormé, on donne $A(${X} ; ${Y})$ et la droite $d : ${lin(a, b, c)}$. Calculer la distance du point $A$ à la droite $d$.\n\n*Donner la valeur exacte.*`, answer: racT(d2),
fautes: [{ a: String(d2), m: 'C\'est le carré de la distance. Il reste une étape.' }, ...(v !== d2 ? [{ a: String(v), m: 'C\'est, au signe près, ce qu\'on trouve en remplaçant $x$ et $y$ par les coordonnées de $A$ dans l\'équation. Ce nombre n\'est pas encore une longueur : cherche le projeté $H$ de $A$.' }] : []), ...(Math.abs(t) !== 1 || n === 1 ? [{ a: racT(n), m: 'C\'est la norme du vecteur normal. Combien de fois faut-il le reporter pour aller de $A$ à la droite ?' }] : []),
...(Math.abs(b) > 1 ? [{ a: rep(Math.abs(a * X + b * Y + c), Math.abs(b)), m: 'Tu as mesuré parallèlement à l\'axe des ordonnées. Le plus court chemin est perpendiculaire à la droite.' }] : []), { a: racT(H[0] ** 2 + H[1] ** 2), m: 'As-tu calculé la distance entre l\'origine et le projeté $H$ ? C\'est $AH$ qui est demandée.' }],
hint1: 'Le point de la droite le plus proche de $A$ est son projeté orthogonal $H$. Quel vecteur dirige $(AH)$ ?', hint2: `$${N}(${a} ; ${b})$ dirige $(AH)$ : $H$ a pour coordonnées $(${som([[X, ''], [a, 't']])} ; ${som([[Y, ''], [b, 't']])})$. Écris que $H$ est sur $d$ pour trouver $t$.`,
solution: `La distance cherchée est $AH$, où $H$ est le projeté orthogonal de $A$ sur $d$.\n\n$${N}(${a} ; ${b})$ est normal à $d$, donc ${`$${F('AH')} = t\\,${N}$`} et $H(${som([[X, ''], [a, 't']])} ; ${som([[Y, ''], [b, 't']])})$.\n\n$H$ est sur $d$ : $${enT(a, b, c, X, Y)} = 0$, soit $${n}t ${plus(-t * n)} = 0$. Donc $t = ${t}$ et $H(${H[0]} ; ${H[1]})$.\n\nAinsi $${F('AH')}(${t * a} ; ${t * b})$ et $AH = ${racD(d2)}${cx ? '$ km.' : '$.'}`
});
},
() => {
const [a, b, X, Y, t, q] = cherche(() => [...pick([[1, 1], [1, -1], [1, 2], [2, 1], [2, -1], [1, -2], [1, 3], [3, -1]]), rnd(-5, 5), rnd(-5, 5), pick([-2, -1, 1, 2]), rnd(2, 25)], ([p, r, x, y, k, z]) => { const h = (p * p + r * r) * k * k, c = -(p * (x + k * p) + r * (y + k * r)); return x && y && c !== 0 && Math.abs(c) < 30 && h !== z && h < 25; });
const n = a * a + b * b, h2 = n * t * t, K = h2 + q, c = -(a * (X + t * a) + b * (Y + t * b));
return net({
title: 'Longueur d\'une corde', skill: 'Étudier l\'intersection d\'un cercle et d\'une droite avec un projeté orthogonal', statement: `Dans un repère orthonormé, $\\Omega(${X} ; ${Y})$ est le centre du cercle $\\mathcal{C} : ${cer(X, Y, K)}$. La droite $d : ${lin(a, b, c)}$ coupe $\\mathcal{C}$ en deux points $E$ et $F$. Calculer la longueur $EF$.\n\n*Donner la valeur exacte.*`, answer: racT(4 * q),
fautes: [{ a: racT(q), m: 'C\'est la distance entre le projeté de $\\Omega$ et un des deux points. Quelle est la position de ce projeté sur $[EF]$ ?' }, { a: racT(4 * K), m: 'C\'est le diamètre du cercle. La droite $d$ passe-t-elle par le centre ?' }, { a: racT(h2), m: 'C\'est la distance du centre à la droite $d$. Elle sert à trouver $EF$ avec le théorème de Pythagore.' }, { a: racT(4 * (K + h2)), m: 'Dans le triangle rectangle utile, le rayon est l\'hypoténuse : son carré est le plus grand des trois.' }, { a: String(q), m: 'C\'est le carré de la moitié de $EF$. Il reste deux étapes.' }],
hint1: 'Fais une figure. Le projeté $H$ du centre $\\Omega$ sur $d$ est le milieu de $[EF]$.', hint2: `Calcule $\\Omega H$ en cherchant $H(${som([[X, ''], [a, 't']])} ; ${som([[Y, ''], [b, 't']])})$ sur $d$. Le triangle $\\Omega HE$ est rectangle en $H$, et $\\Omega E^2 = ${K}$.`,
solution: `Soit $H$ le projeté orthogonal de $\\Omega$ sur $d$. Comme $\\Omega E = \\Omega F$, c'est le milieu de $[EF]$.\n\n$${N}(${a} ; ${b})$ est normal à $d$, donc $H(${som([[X, ''], [a, 't']])} ; ${som([[Y, ''], [b, 't']])})$. $H$ est sur $d$ : $${enT(a, b, c, X, Y)} = 0$, soit $${n}t ${plus(-t * n)} = 0$ et $t = ${t}$.\n\nDonc $\\overrightarrow{\\Omega H}(${t * a} ; ${t * b})$ et $\\Omega H^2 = ${h2}$.\n\nLe triangle $\\Omega HE$ est rectangle en $H$ : $HE^2 = \\Omega E^2 - \\Omega H^2 = ${K} - ${h2} = ${q}$.\n\nDonc $EF = 2HE = 2\\sqrt{${q}}${rac(q)[0] === 1 ? '' : ` = ${racL(4 * q)}`}$.`
});
},
() => {
const cas = pick([0, 0, 1, 2]), m = rnd(2, 6), l = 2 * m;
const dr0 = (h) => `la perpendiculaire à $(AB)$ passant par le point $H$ de $[AB)$ tel que $AH = ${h}$`, ce = (o, r) => `le cercle de centre $${o}$ et de rayon $${r}$`;
const base = { title: 'Quel ensemble de points ?', skill: 'Déterminer un ensemble de points avec le produit scalaire' };
if (cas === 0) {
const h = cherche(() => rnd(1, l + 5), (x) => x !== l && x !== m), k = h * l;
return qcm({ ...base, statement: `$A$ et $B$ sont deux points tels que $AB = ${l}$. Quel est l'ensemble des points $M$ du plan tels que $${D('AB', 'AM')} = ${k}$ ?`, bon: dr0(h),
faux: melange([[ce('A', h), 'Sur ce cercle, la longueur $AM$ est fixe, mais l\'angle $\\widehat{BAM}$ change : le produit scalaire change aussi.'], [`le seul point $H$ de $[AB)$ tel que $AH = ${h}$`, 'Ce point convient, mais d\'autres points ont le même projeté orthogonal sur $(AB)$.'], ['la droite $(AB)$', 'Prends $M = A$ : le produit scalaire vaut $0$.'], ['le cercle de diamètre $[AB]$', 'Ce cercle correspond à $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$. Ici, les deux vecteurs partent de $A$.']]),
hint1: 'Introduis le projeté orthogonal $H$ de $M$ sur $(AB)$ : que vaut le produit scalaire ?', hint2: `$${D('AB', 'AM')} = ${D('AB', 'AH')}$. Ce nombre est positif : que peut-on dire du sens de $${F('AH')}$ et de sa longueur ?`,
solution: `Soit $H$ le projeté orthogonal de $M$ sur $(AB)$. Alors $${D('AB', 'AM')} = ${D('AB', 'AH')}$.\n\nCe nombre est positif : $${F('AH')}$ a le sens de $${F('AB')}$, et $${l} \\times AH = ${k}$, donc $AH = ${h}$.\n\nLe point $H$ est donc toujours le même. L'ensemble est ${dr0(h)}.` });
}
const R = cherche(() => rnd(2, 9), (x) => x !== m && x !== l), k = cas === 1 ? R * R - m * m : 2 * R * R + 2 * m * m, e = cas === 1 ? MAB : 'MA^2 + MB^2';
return qcm({ ...base, statement: `$A$ et $B$ sont deux points tels que $AB = ${l}$. On note $I$ le milieu de $[AB]$. Quel est l'ensemble des points $M$ du plan tels que $${e} = ${k}$ ?`, bon: ce('I', R),
faux: melange([['le cercle de diamètre $[AB]$', cas === 1 ? 'Sur ce cercle, le produit scalaire est nul.' : `Sur ce cercle, le triangle $AMB$ est rectangle : $MA^2 + MB^2 = AB^2$. Compare avec l'énoncé.`], [ce('I', R * R), 'Vérifie la dernière étape : tu as trouvé $MI^2$, et non $MI$.'], [ce('A', R), 'Remplace les vecteurs $\\overrightarrow{MA}$ et $\\overrightarrow{MB}$ en passant par $I$ : c\'est la distance à ce point qui apparaît.'], ['la médiatrice de $[AB]$', 'Sur la médiatrice, $MA = MB$, mais ces longueurs peuvent être aussi grandes qu\'on veut.']]),
hint1: `Décompose : $${F('MA')} = ${F('MI')} + ${F('IA')}$ et $${F('MB')} = ${F('MI')} - ${F('IA')}$.`, hint2: cas === 1 ? `Le produit scalaire vaut $MI^2 - IA^2$, avec $IA = ${m}$.` : `Développe les deux carrés, puis additionne : on obtient $2MI^2 + 2IA^2$, avec $IA = ${m}$.`,
solution: (cas === 1 ? `Avec $I$ milieu de $[AB]$ : $${MAB} = MI^2 - IA^2 = MI^2 - ${m * m}$.\n\nLa condition équivaut à $MI^2 = ${k < 0 ? `${m * m} - ${-k}` : `${m * m} + ${k}`} = ${R * R}$` : `$MA^2 = MI^2 + 2\\,${D('MI', 'IA')} + IA^2$ et $MB^2 = MI^2 - 2\\,${D('MI', 'IA')} + IA^2$.\n\nEn additionnant, $MA^2 + MB^2 = 2MI^2 + 2IA^2 = 2MI^2 + ${2 * m * m}$.\n\nLa condition équivaut à $2MI^2 = ${k} - ${2 * m * m} = ${2 * R * R}$, soit $MI^2 = ${R * R}$`) + `, donc à $MI = ${R}$.\n\nC'est ${ce('I', R)}.` });
},
() => {
const [X, Y, p, q, enX] = cherche(() => [rnd(-5, 5), rnd(-5, 5), rnd(-4, 4, [0]), rnd(-4, 4, [0]), pick([true, false])], ([x, y, u, v, h]) => {
const A = [x + u, y + v], [i, j, k, l] = h ? [A[0], A[1], u, v] : [A[1], A[0], v, u], r = i + l * j / k, e = i - k * j / l;
return Math.abs(u) !== Math.abs(v) && (x || y) && A[0] && A[1] && dist(r, e, i - l * j / k, i, h ? x : y, 0) && Math.abs(r) < 20 && (Number.isInteger(r) || Math.random() < 0.3);
}), A = [X + p, Y + q], K = p * p + q * q, [i, j, k, l] = enX ? [A[0], A[1], p, q] : [A[1], A[0], q, p], n = i * k + l * j, c = -(p * A[0] + q * A[1]);
return net({
title: 'Où la tangente coupe-t-elle un axe ?', skill: 'Déterminer une équation de la tangente à un cercle', statement: `Dans un repère orthonormé, $\\mathcal{C}$ est le cercle d'équation $${cer(X, Y, K)}$. Le point $A(${A[0]} ; ${A[1]})$ est sur $\\mathcal{C}$. La tangente à $\\mathcal{C}$ en $A$ coupe l'axe des ${enX ? 'abscisses' : 'ordonnées'} en un point $P$. Quelle est l'${enX ? 'abscisse' : 'ordonnée'} de $P$ ?\n\n${IRR}`, answer: rep(n, k),
fautes: [{ a: rep(i * l - k * j, l), m: 'C\'est la droite $(\\Omega A)$ qui passe par ce point : le vecteur $\\overrightarrow{\\Omega A}$ est **normal** à la tangente, il ne la dirige pas.' }, { a: rep(i * k - l * j, k), m: 'Vérifie les signes dans ton équation de la tangente : remplace $x$ et $y$ par les coordonnées de $A$.' }, { a: rep(-n, k), m: 'Vérifie le signe de la constante dans ton équation de la tangente : les coordonnées de $A$ doivent la vérifier.' },
{ a: String(i), m: `C'est l'${enX ? 'abscisse' : 'ordonnée'} du point $A$. Le point $P$ est sur la tangente **et** sur l'axe.` }, { a: rep(n, l), m: `Sur l'axe des ${enX ? 'abscisses' : 'ordonnées'}, quelle coordonnée est nulle ? Remplace-la par $0$ dans l'équation.` }],
hint1: 'Lis le centre $\\Omega$ sur l\'équation. Quel vecteur est normal à la tangente en $A$ ?', hint2: `$\\overrightarrow{\\Omega A}(${p} ; ${q})$ est normal à la tangente, qui passe par $A$. Écris son équation, puis remplace $${enX ? 'y' : 'x'}$ par $0$.`,
solution: `Le centre est $\\Omega(${X} ; ${Y})$, donc $\\overrightarrow{\\Omega A}(${p} ; ${q})$. Ce vecteur est normal à la tangente en $A$.\n\nSon équation est de la forme $${som([[p, 'x'], [q, 'y']])} + c = 0$. Elle passe par $A$, donc $c = ${c}$ : $${lin(p, q, c)}$.\n\nSur l'axe des ${enX ? 'abscisses' : 'ordonnées'}, $${enX ? 'y' : 'x'} = 0$ : $${lin(enX ? p : 0, enX ? 0 : q, c)}$, donc $${enX ? 'x' : 'y'} = ${fr(n, k)}$.`
});
},
() => {
const T3 = G._triplets1G3 || (G._triplets1G3 = (() => { const l = []; for (let c = 15; c <= 48; c++) for (let b = 3; b < c / 2; b++) { const a = Math.sqrt(b * b + c * c - b * c); if (Number.isInteger(a) && a !== c) l.push([a, c, b, c - b]); } return l; })());
const [a, c, p, g] = pick(T3), obt = pick([false, false, true]);
if (obt) {
const u = pick([p, g]), v = u === p ? g : p;
return net({
title: 'Un côté de l\'angle est inconnu', skill: 'Résoudre une équation issue de la formule d\'Al-Kashi', statement: `Dans un triangle $ABC$, $\\widehat{BAC} = 120^\\circ$, $AB = ${u}$ et $BC = ${a}$. Calculer $AC$.`, answer: String(v),
fautes: [{ a: String(c), m: 'Vérifie le signe du terme en $AC$ dans ton équation, puis celui des solutions : le cosinus de $120^\\circ$ est négatif.' }, { a: [String(a - u)], m: 'Tu as soustrait les deux longueurs. Les trois côtés sont reliés par la formule d\'Al-Kashi.' }, { a: racT(a * a - u * u), m: 'Tu as utilisé le théorème de Pythagore, valable pour un angle droit.' }],
hint1: 'Note $x = AC$ et écris la formule d\'Al-Kashi qui donne $BC^2$. Quelle équation obtient-on ?', hint2: `$${a}^2 = ${u}^2 + x^2 - 2 \\times ${u} \\times x \\times \\left(-\\dfrac{1}{2}\\right)$. Mets tout dans un seul membre, puis résous.`,
solution: `On note $x = AC$. La formule d'Al-Kashi donne :\n\n$$${a * a} = ${u * u} + x^2 + ${u}x$$\n\nOn regroupe tout dans un membre :\n\n$$x^2 + ${u}x - ${a * a - u * u} = 0$$\n\nLe discriminant vaut $${u}^2 + 4 \\times ${a * a - u * u} = ${nb(u * u + 4 * (a * a - u * u))}$, le carré de $${2 * v + u}$. Les solutions sont $${v}$ et $${-(v + u)}$.\n\nUne longueur est positive : $AC = ${v}$.`
});
}
const gd = pick([true, false]), v = gd ? g : p, w = gd ? p : g;
return net({
title: 'Un côté de l\'angle est inconnu', skill: 'Résoudre une équation issue de la formule d\'Al-Kashi', statement: `Un triangle $ABC$ vérifie $\\widehat{BAC} = 60^\\circ$, $AB = ${c}$ et $BC = ${a}$. Deux longueurs $AC$ sont possibles. Quelle est la plus ${gd ? 'grande' : 'petite'} ?`, answer: String(v),
fautes: [{ a: String(w), m: 'Cette longueur est possible, mais relis la question : laquelle demande-t-on ?' }, { a: String(c), m: 'Vérifie ton équation : la somme de ses deux solutions vaut $AB$, donc aucune des deux n\'est égale à $AB$.' }, { a: [String(c - a)], m: 'Tu as soustrait les deux longueurs. Les trois côtés sont reliés par la formule d\'Al-Kashi.' }, { a: racT(c * c - a * a), m: 'Tu as utilisé le théorème de Pythagore, valable pour un angle droit.' }],
hint1: 'Note $x = AC$ et écris la formule d\'Al-Kashi qui donne $BC^2$. Quelle équation obtient-on ?', hint2: `$${a}^2 = ${c}^2 + x^2 - 2 \\times ${c} \\times x \\times \\dfrac{1}{2}$. Mets tout dans un seul membre, puis résous.`,
solution: `On note $x = AC$. La formule d'Al-Kashi donne :\n\n$$${a * a} = ${c * c} + x^2 - ${c}x$$\n\nOn regroupe tout dans un membre :\n\n$$x^2 - ${c}x + ${c * c - a * a} = 0$$\n\nLe discriminant vaut $${c}^2 - 4 \\times ${c * c - a * a} = ${(g - p) ** 2} = ${g - p}^2$. Les solutions sont $${p}$ et $${g}$.\n\nLa plus ${gd ? 'grande' : 'petite'} est $AC = ${v}$.`
});
},
() => {
const [a, e, h, b] = cherche(() => [...pick([[4, 3, 5], [3, 4, 5], [8, 6, 10], [6, 8, 10], [12, 9, 15], [9, 12, 15], [12, 5, 13], [15, 8, 17], [16, 12, 20], [12, 16, 20], [20, 15, 25]]), rnd(4, 18)], ([x, y, z, w]) => w > y && w !== x && w * y < z * z && w <= 1.6 * x + 1 && w >= x / 2 && dist(x * w / z, w * y / z, w, x, y, z)), v = a * b / h;
const P = plan({ A: [0, 0], B: [a, 0], K: [a, b], D: [0, b], E: [a, e], H: [b * e / (h * h) * a, b * e / (h * h) * e] }, 220, 180), g = [(P.A[0] + P.K[0]) / 2, (P.A[1] + P.K[1]) / 2];
const f = fig(`Rectangle ABCD, avec AB = ${a} et AD = ${b}. E est le point du côté [BC] tel que BE = ${e}. Le segment [AE] est tracé, et H est le projeté orthogonal de D sur (AE).`, polygone([P.A, P.B, P.K, P.D], { w: 2 }) + tr(P.A, P.E, { c: C.bleu, w: 2.4 }) + tr(P.D, P.H, { c: C.rouge, w: 2.2 }) + droit(P.H, P.D, P.A, { c: C.rouge })
+ [['A', 'A'], ['B', 'B'], ['K', 'C'], ['D', 'D']].map(([k, s]) => nom(P[k], s, g)).join('') + nom(P.E, 'E', g) + point(P.E) + point(P.H, C.rouge) + nom(P.H, 'H', P.D, { c: C.rouge }) + cote(P.A, P.B, String(a), P.K) + cote(P.A, P.D, String(b), P.K));
return net({
title: 'Une distance dans un rectangle', skill: 'Choisir un repère pour étudier une figure', statement: `$ABCD$ est un rectangle avec $AB = ${a}$ et $AD = ${b}$. $E$ est le point de $[BC]$ tel que $BE = ${e}$. $H$ est le projeté orthogonal de $D$ sur $(AE)$.${f}Calculer $DH$.\n\n*La réponse est un entier, un décimal ou une fraction irréductible.*`, answer: rep(a * b, h).replace(/^(\d+)\/(\d+)$/, (z) => (Number.isInteger(v * 10) ? String(Math.round(v * 10) / 10).replace('.', ',') : z)),
fautes: [{ a: rep(b * e, h), m: 'C\'est la longueur $AH$. L\'énoncé demande la distance entre $D$ et $H$.' }, { a: String(b), m: 'C\'est la longueur $AD$. Le projeté $H$ est plus proche de $D$ que le point $A$.' }, { a: rep(a * b, h * h), m: 'C\'est la valeur du réel $t$ tel que $\\overrightarrow{DH} = t\\,\\vec{n}$, au signe près. Il reste à calculer la norme de $\\overrightarrow{DH}$.' }, { a: String(a * b), m: 'C\'est l\'aire du rectangle. On peut l\'utiliser, mais il reste une étape.' }, { a: String(h), m: 'C\'est la longueur $AE$. Elle est utile, mais ce n\'est pas la distance demandée.' }],
hint1: 'Choisis un repère orthonormé d\'origine $A$, avec un axe le long de $(AB)$ et l\'autre le long de $(AD)$.', hint2: `Dans ce repère, $D(0 ; ${b})$ et $E(${a} ; ${e})$. Un vecteur normal à $(AE)$ est $${N}(${e} ; ${-a})$, et sa norme est $${h}$.`,
solution: `On prend l'origine en $A$, l'axe des abscisses le long de $(AB)$ et celui des ordonnées le long de $(AD)$ : $D(0 ; ${b})$ et $E(${a} ; ${e})$.\n\nLa droite $(AE)$ passe par l'origine et a pour équation $${lin(e, -a, 0)}$. Le vecteur $${N}(${e} ; ${-a})$ lui est normal, donc $H(${e}t ; ${b} - ${a}t)$.\n\n$H$ est sur $(AE)$ : $${e * e}t - ${a}(${b} - ${a}t) = 0$, soit $${h * h}t = ${a * b}$ et $t = ${fr(a * b, h * h)}$.\n\nDonc $DH = t \\times \\|${N}\\|$ :\n\n$$DH = ${fr(a * b, h * h)} \\times ${h} = ${fr(a * b, h)}${!Number.isInteger(v) && Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? ` = ${nb(Math.round(v * 10) / 10)}` : ''}$$`
});
}
]
};
return Object.fromEntries(Object.entries(T).map(([k, l]) => [k, l.map(refait)]));
}
});
function txtD(x) { return String(Math.round(x * 100) / 100).replace('.', ','); }
})();
(window.MathsChapitres = window.MathsChapitres || {})["1G3"] = "b1e55b";
