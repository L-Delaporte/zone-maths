// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TGSX_vec(v) {
return `(${v.join(' ; ')})`;
},
_TGSX_dot(u, v) {
return u.reduce((s, x, i) => s + x * v[i], 0);
},
_TGSX_cross(u, v) {
return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
},
_TGSX_colin(u, v) {
return this._TGSX_cross(u, v).every((x) => x === 0);
},
_TGSX_randVec(min = -3, max = 3) {
let v;
do { v = [this.randInt(min, max), this.randInt(min, max), this.randInt(min, max)]; } while (v.every((x) => x === 0));
return v;
},
_TGSX_sqrt(n) {
if (n === 0) return '0';
let k = 1; let m = n;
for (let d = 2; d * d <= m; d++) { while (m % (d * d) === 0) { m /= d * d; k *= d; } }
if (m === 1) return String(k);
return (k === 1 ? '' : k) + `\\sqrt{${m}}`;
},
_TGSX_cases(P, u, v = 't') {
return `\\begin{cases} x = ${this.poly([[P[0], ''], [u[0], v]])} \\\\ y = ${this.poly([[P[1], ''], [u[1], v]])} \\\\ z = ${this.poly([[P[2], ''], [u[2], v]])} \\end{cases}`;
},
_TGSX_sp(pairs) {
let out = '';
for (const [x, y] of pairs) {
if (x === 0 || y === 0) continue;
const t = `${Math.abs(x)} \\times ${this.paren(y)}`;
out += out ? (x < 0 ? ' - ' : ' + ') + t : (x < 0 ? '-' : '') + t;
}
return out || '0';
},
gen_TG2(tier) {
const xq = this._lyX('TG2', tier, [3, 4, 3, 2][tier - 1]); if (xq) return xq;
const V = (v) => this._TGSX_vec(v);
const planEq = (n, d) => `${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0`;
if (tier === 1) {
let n;
do { n = this._TGSX_randVec(-5, 5); } while (n.filter((x) => x !== 0).length < 2);
const d = this.randInt(-9, 9);
const r1 = Math.random();
if (r1 < 0.33) {
const i = [0, 1, 2].filter((j) => n[j] !== 0)[this.randInt(0, n.filter((x) => x !== 0).length - 1)];
const P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
P[i] = 0;
const rest = this._TGSX_dot(n, P) + d;
const m = this.frac(-rest, n[i]);
const Ps = P.map((x, j) => (j === i ? 'm' : String(x)));
const vn = ['x', 'y', 'z'];
return this.makeMcq('TG2', 1, 'Coordonnée manquante d\'un point d\'un plan',
'Utiliser une équation cartésienne pour compléter les coordonnées d\'un point',
`Le point $M(${Ps.join(' ; ')})$ appartient au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$. Déterminer $m$.`,
`$m = ${m}$`,
[this.frac(rest, n[i]), this.frac(-rest + 2 * d, n[i]), String(-rest), this.frac(-rest, n[i]) === String(-rest) ? String(rest) : this.frac(-rest - 1, n[i])].filter((x, j, arr) => x !== m && arr.indexOf(x) === j).map((x) => `$m = ${x}$`),
'Un point appartient au plan si et seulement si ses coordonnées vérifient l\'équation.',
`Remplace $x$, $y$, $z$ par les coordonnées de $M$ (avec $${vn[i]} = m$) et résous l'équation d'inconnue $m$.`,
`En remplaçant : $${this.poly([[n[i], 'm'], [rest, '']])} = 0$, donc $m = ${m}$.`
);
}
if (r1 < 0.66) {
const cands = [[n[1], n[0], n[2]], [n[0], n[1], d], [n[0] + 1, n[1], n[2]], [-n[0], n[1], n[2]], [n[2], n[1], n[0]]]
.filter((c) => !c.every((x) => x === 0) && !this._TGSX_colin(c, n)).map((c) => `$\\vec{n}${V(c)}$`);
return this.makeMcq('TG2', 1, 'Vecteur normal à un plan',
"Lire un vecteur normal sur une équation cartésienne",
`Quel vecteur normal au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$ lit-on directement sur cette équation ?`,
`$\\vec{n}${V(n)}$`, cands,
"Un plan d'équation $ax + by + cz + d = 0$ admet $\\vec{n}(a ; b ; c)$ comme vecteur normal.",
"Lis les coefficients de $x$, $y$ et $z$ (un coefficient absent vaut $0$).",
`Les coefficients de $x$, $y$, $z$ sont $${n[0]}$, $${n[1]}$ et $${n[2]}$ : $\\vec{n}${V(n)}$ est normal à $\\mathcal{P}$.`
);
}
const val = (P) => this._TGSX_dot(n, P) + d;
let P;
let guard = 0;
do {
P = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
const i = n.findIndex((x) => Math.abs(x) === 1);
if (i >= 0) { P[i] = 0; P[i] = -(this._TGSX_dot(n, P) + d) * n[i]; }
guard++;
} while (val(P) !== 0 && guard < 50);
if (val(P) !== 0) {
n[0] = 1; P[0] = 0; P[0] = -(this._TGSX_dot(n, P) + d);
}
const cands = [];
for (let k = 0; k < 400 && cands.length < 4; k++) {
const Q = P.map((x) => x + this.randInt(-3, 3));
const opt = `$${V(Q).replace(/^/, 'M')}$`;
if (val(Q) !== 0 && !cands.includes(opt)) cands.push(opt);
}
return this.makeMcq('TG2', 1, 'Point appartenant à un plan',
"Vérifier qu'un point appartient à un plan par substitution",
`Lequel de ces points appartient au plan $\\mathcal{P}$ d'équation $${planEq(n, d)}$ ?`,
`$M${V(P)}$`, cands,
"Remplace $x$, $y$, $z$ par les coordonnées du point.",
"Le point appartient au plan si et seulement si on obtient $0$.",
`$${this._TGSX_sp([[n[0], P[0]], [n[1], P[1]], [n[2], P[2]]])}${d ? ' ' + this.formatSign(d) : ''} = 0$ : le point $M${V(P)}$ appartient à $\\mathcal{P}$.`
);
}
if (tier === 2) {
const fam = this.randInt(1, 4);
const u = this._TGSX_randVec(-4, 4);
if (fam === 4) {
const variante = this.randInt(0, 2);
const uu = '\\|\\vec{u}\\|'; const vv = '\\|\\vec{v}\\|';
const pl = '\\|\\vec{u} + \\vec{v}\\|'; const mo = '\\|\\vec{u} - \\vec{v}\\|';
let a = 0; let b = 0; let c = 0; let q = 0;
if (variante === 2) {
c = this.randInt(2, 9);
do { q = this.randInt(2, 9); } while (q === c);
} else {
do {
a = this.randInt(2, 7); b = this.randInt(2, 7);
c = this.randInt(Math.abs(a - b) + 1, a + b - 1);
} while (c * c === a * a + b * b);
}
const num = [c * c - a * a - b * b, a * a + b * b - c * c, c * c - q * q][variante];
const den = variante === 2 ? 4 : 2;
const somme = variante === 2 ? c * c + q * q : a * a + b * b + c * c;
const sansCarres = [c - a - b, a + b - c, c - q][variante];
const res = `$\\vec{u} \\cdot \\vec{v} = ${this.frac(num, den)}$`;
const donnees = [
`$${uu} = ${a}$, $${vv} = ${b}$ et $${pl} = ${c}$`,
`$${uu} = ${a}$, $${vv} = ${b}$ et $${mo} = ${c}$`,
`$${pl} = ${c}$ et $${mo} = ${q}$`
][variante];
const formule = [
`\\vec{u} \\cdot \\vec{v} = \\frac{${pl}^2 - ${uu}^2 - ${vv}^2}{2}`,
`\\vec{u} \\cdot \\vec{v} = \\frac{${uu}^2 + ${vv}^2 - ${mo}^2}{2}`,
`\\vec{u} \\cdot \\vec{v} = \\frac{${pl}^2 - ${mo}^2}{4}`
][variante];
const calcul = [
`\\frac{1}{2}(${c * c} - ${a * a} - ${b * b})`,
`\\frac{1}{2}(${a * a} + ${b * b} - ${c * c})`,
`\\frac{1}{4}(${c * c} - ${q * q})`
][variante];
return this.makeMcq('TG2', 2, 'Formules de polarisation',
"Calculer un produit scalaire à partir de normes",
`Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs de l'espace tels que ${donnees}. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
res,
[num, this.frac(-num, den), this.frac(somme, den), this.frac(sansCarres, den), this.frac(num, den === 2 ? 4 : 2)].map((x) => `$\\vec{u} \\cdot \\vec{v} = ${x}$`),
`Choisis la formule de polarisation adaptée aux normes données : $${formule}$.`,
"Remplace chaque norme par sa valeur en pensant à l'élever au carré.",
`$${formule} = ${calcul} = ${this.frac(num, den)}$.`
);
}
if (fam === 1) {
const v = this._TGSX_randVec(-4, 4);
const dot = this._TGSX_dot(u, v);
return this.makeMcq('TG2', 2, 'Produit scalaire dans un repère orthonormé',
"Calculer $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$",
`Dans un repère orthonormé, calculer $\\vec{u} \\cdot \\vec{v}$ pour $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$.`,
`$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
[`$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${u[0] * v[0] + u[1] * v[1] - u[2] * v[2]}$`, `$\\vec{u} \\cdot \\vec{v} = ${u[0] + v[0] + u[1] + v[1] + u[2] + v[2]}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot + 2}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot - 3}$`],
"Formule : $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$.",
"Attention aux signes des produits.",
`$\\vec{u} \\cdot \\vec{v} = ${this._TGSX_sp([[u[0], v[0]], [u[1], v[1]], [u[2], v[2]]]) === '0' ? '0' : `${this._TGSX_sp([[u[0], v[0]], [u[1], v[1]], [u[2], v[2]]])} = ${dot}`}$.`
);
}
if (fam === 2) {
const c = this.randChoice([-2, -1, 1, 2]);
const uu = [u[0] || this.randNonZero(-4, 4), u[1], c];
let x; let y;
do { x = this.randInt(-4, 4); y = this.randInt(-4, 4); } while (uu[0] * x + uu[1] * y === 0);
const s = uu[0] * x + uu[1] * y;
const m = this.frac(-s, c);
return this.makeMcq('TG2', 2, 'Vecteurs orthogonaux',
"Traduire l'orthogonalité par un produit scalaire nul",
`Dans un repère orthonormé, on donne $\\vec{u}${V(uu)}$ et $\\vec{v}(${x} ; ${y} ; m)$. Pour quelle valeur de $m$ les vecteurs sont-ils orthogonaux ?`,
`$m = ${m}$`,
[`$m = ${this.frac(s, c)}$`, `$m = ${this.frac(-s, -c + (c === 1 ? 2 : 1))}$`, `$m = ${this.frac(-s + 1, c)}$`, `$m = ${s}$`],
"$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
"Écris le produit scalaire en fonction de $m$ et résous l'équation du premier degré.",
`$\\vec{u} \\cdot \\vec{v} = ${this._TGSX_sp([[uu[0], x], [uu[1], y]]).replace(/^0$/, '')}${(uu[0] * x || uu[1] * y) ? (c < 0 ? ' - ' : ' + ') + this.coefStr(Math.abs(c), 'm') : this.coefStr(c, 'm')} = ${this.poly([[s, ''], [c, 'm']])}$. Il est nul pour $m = ${m}$.`
);
}
const n2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
const r = this._TGSX_sqrt(n2);
return this.makeMcq('TG2', 2, 'Norme d\'un vecteur de l\'espace',
"Calculer $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$ en repère orthonormé",
`Dans un repère orthonormé, calculer la norme du vecteur $\\vec{u}${V(u)}$.`,
`$\\|\\vec{u}\\| = ${r}$`,
[`$\\|\\vec{u}\\| = ${n2}$`, `$\\|\\vec{u}\\| = ${this._TGSX_sqrt(Math.abs(u[0] + u[1] + u[2]) || 7)}$`, `$\\|\\vec{u}\\| = ${Math.abs(u[0]) + Math.abs(u[1]) + Math.abs(u[2])}$`, `$\\|\\vec{u}\\| = ${this._TGSX_sqrt(n2 + 1)}$`],
"$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$.",
"Simplifie la racine si possible.",
`$\\|\\vec{u}\\| = \\sqrt{${u.map((x) => this.paren(x) + '^2').join(' + ')}} = \\sqrt{${n2}}${r === `\\sqrt{${n2}}` ? '' : ' = ' + r}$.`
);
}
if (tier === 3) {
const r3 = Math.random();
if (r3 < 0.2) {
let w;
do { w = this._TGSX_randVec(-3, 3); } while (w.filter((x) => x !== 0).length < 2);
const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
const I = A.map((x, i) => x + w[i]);
const B = A.map((x, i) => x + 2 * w[i]);
const signe = w.find((x) => x !== 0) > 0 ? 1 : -1;
const pgcdW = Math.abs(w.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
const nm = w.map((x) => (signe * x) / pgcdW);
const cst = -this._TGSX_dot(nm, I);
const eq = (dd) => `$${planEq(nm, dd)}$`;
const cands = [eq(-this._TGSX_dot(nm, A)), eq(-this._TGSX_dot(nm, B)), eq(-cst), eq(cst + 1)];
if (!I.every((x) => x === 0) && !this._TGSX_colin(I, nm)) cands.push(`$${planEq(I, -this._TGSX_dot(I, nm))}$`);
const qMed = this.makeMcq('TG2', 3, 'Plan médiateur d\'un segment',
"Déterminer une équation du plan médiateur d'un segment",
`Dans un repère orthonormé, on donne $A${V(A)}$ et $B${V(B)}$. Déterminer une équation cartésienne du plan médiateur de $[AB]$.`,
eq(cst), cands,
"Le plan médiateur de $[AB]$ passe par le milieu de $[AB]$ et admet $\\overrightarrow{AB}$ comme vecteur normal.",
"Calcule le milieu $I$, prends un vecteur normal colinéaire à $\\overrightarrow{AB}$ à coordonnées simples, puis détermine $d$ avec $I$.",
`Le milieu de $[AB]$ est $I${V(I)}$ et $\\overrightarrow{AB}${V(w.map((x) => 2 * x))}$ est colinéaire à $\\vec{n}${V(nm)}$, normal au plan médiateur. Une équation est de la forme $${this.poly([[nm[0], 'x'], [nm[1], 'y'], [nm[2], 'z']])} + d = 0$, et $I$ appartient au plan : $${this._TGSX_dot(nm, I)} + d = 0$, donc $d = ${cst}$. D'où ${eq(cst)}.`
);
return cst === 0 ? qMed : this._Tx(qMed, cst, `Avec $\\vec{n}${V(nm)}$ (colinéaire à $\\overrightarrow{AB}$) comme vecteur normal, l'équation s'écrit $${this.poly([[nm[0], 'x'], [nm[1], 'y'], [nm[2], 'z']])} + d = 0$ : saisir $d$.`);
}
if (r3 < 0.4) {
let u;
do { u = this._TGSX_randVec(-2, 2); } while (u.filter((x) => x !== 0).length < 2);
const kind = this.randChoice(['perp', 'orth', 'sec', 'nc']);
let v;
if (kind === 'perp' || kind === 'orth') {
let r;
do { r = this._TGSX_randVec(-1, 1); v = this._TGSX_cross(u, r); } while (v.every((x) => x === 0));
const g = Math.abs(v.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
v = v.map((x) => x / g);
} else {
do { v = this._TGSX_randVec(-2, 2); } while (this._TGSX_colin(u, v) || this._TGSX_dot(u, v) === 0);
}
const P = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
const a = this.randChoice([-2, -1, 1, 2]);
const b = this.randChoice([-2, -1, 1, 2]);
const A = P.map((x, i) => x + a * u[i]);
let B = P.map((x, i) => x + b * v[i]);
if (kind === 'orth' || kind === 'nc') {
const c = this._TGSX_cross(u, v);
let delta;
do { delta = this._TGSX_randVec(-2, 2); } while (this._TGSX_dot(c, delta) === 0);
B = B.map((x, i) => x + delta[i]);
}
const D = B.map((x, i) => x - A[i]);
let i = 0; let j = 1;
const det = (p, q) => v[p] * u[q] - u[p] * v[q];
if (det(i, j) === 0) { j = 2; if (det(i, j) === 0) { i = 1; } }
const k = [0, 1, 2].find((m) => m !== i && m !== j);
const dt = det(i, j);
const tN = -D[i] * v[j] + v[i] * D[j];
const sN = u[i] * D[j] - u[j] * D[i];
const noms = ['x', 'y', 'z'];
const dot = this._TGSX_dot(u, v);
const L = { perp: 'Elles sont orthogonales et sécantes (donc perpendiculaires)', orth: 'Elles sont orthogonales et non coplanaires', sec: 'Elles sont sécantes et non orthogonales', nc: 'Elles sont non coplanaires et non orthogonales' };
const debut = `Des vecteurs directeurs sont $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$, non colinéaires : les droites ne sont pas parallèles. De plus $\\vec{u} \\cdot \\vec{v} = ${dot}` + (dot === 0 ? '$ : les droites sont orthogonales. ' : ' \\neq 0$ : les droites ne sont pas orthogonales. ');
const systeme = `En égalant les coordonnées, les équations en $${noms[i]}$ et $${noms[j]}$ donnent $t = ${this.frac(tN, dt)}$ et $s = ${this.frac(sN, dt)}$. `;
const fin = (kind === 'perp' || kind === 'sec')
? `L'équation en $${noms[k]}$ est alors vérifiée : les droites sont sécantes au point de coordonnées $${V(P)}$.`
: `L'équation en $${noms[k]}$ n'est alors pas vérifiée (d'un côté $${this.frac(A[k] * dt + tN * u[k], dt)}$, de l'autre $${this.frac(B[k] * dt + sN * v[k], dt)}$) : les droites n'ont aucun point commun. N'étant ni parallèles ni sécantes, elles sont non coplanaires.`;
return this.makeMcq('TG2', 3, 'Position relative de deux droites',
"Reconnaître des droites orthogonales, sécantes ou non coplanaires",
`Dans un repère orthonormé, on considère les droites $d : ${this._TGSX_cases(A, u, 't')}$ et $d' : ${this._TGSX_cases(B, v, 's')}$, où $t$ et $s$ sont des réels. Quelle est leur position relative ?`,
L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
"L'orthogonalité se lit sur le produit scalaire des vecteurs directeurs, que les droites se coupent ou non.",
"Pour chercher un point commun, égale les trois coordonnées et résous le système d'inconnues $t$ et $s$.",
debut + systeme + fin
);
}
if (this.randInt(0, 1) === 0) {
let n;
do { n = this._TGSX_randVec(-4, 4); } while (n.filter((x) => x !== 0).length < 2);
let A;
do { A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (this._TGSX_dot(n, A) === 0);
const d = -this._TGSX_dot(n, A);
const eq = (dd) => `$${planEq(n, dd)}$`;
const cands = [eq(-d), eq(d + 1), `$${planEq(A, -this._TGSX_dot(A, n))}$`, `$${planEq(n, 0)}$`, eq(d - 2)]
.filter((c) => c !== eq(d));
return this._Tx(this.makeMcq('TG2', 3, 'Équation cartésienne d\'un plan',
"Déterminer l'équation d'un plan connaissant un point et un vecteur normal",
`Déterminer une équation cartésienne du plan $\\mathcal{P}$ passant par $A${V(A)}$ et de vecteur normal $\\vec{n}${V(n)}$.`,
eq(d), cands,
"Le plan a une équation de la forme $ax + by + cz + d = 0$ où $(a ; b ; c)$ sont les coordonnées de $\\vec{n}$.",
"Détermine $d$ en écrivant que $A$ appartient au plan.",
`$\\mathcal{P} : ${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} + d = 0$. Comme $A \\in \\mathcal{P}$ : $${this._TGSX_dot(n, A)} + d = 0$, donc $d = ${d}$. D'où ${eq(d)}.`
), d, `Avec $\\vec{n}$ comme vecteur normal, l'équation s'écrit $${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} + d = 0$ : saisir $d$.`);
}
let n1;
do { n1 = this._TGSX_randVec(-3, 3); } while (n1.filter((x) => x !== 0).length < 2);
const d1 = this.randInt(-6, 6);
const kind = this.randChoice(['perp', 'par', 'sec', 'conf']);
let n2; let d2;
const k = this.randChoice([-2, 2, 3]);
if (kind === 'par' || kind === 'conf') {
n2 = n1.map((x) => k * x);
d2 = kind === 'conf' ? k * d1 : k * d1 + this.randChoice([-3, -1, 1, 2]);
} else if (kind === 'perp') {
let r;
do { r = this._TGSX_randVec(-2, 2); n2 = this._TGSX_cross(n1, r); } while (n2.every((x) => x === 0));
const g = Math.abs(n2.filter((x) => x !== 0).reduce((a, b) => this.gcd(a, b)));
n2 = n2.map((x) => x / g);
d2 = this.randInt(-6, 6);
} else {
do { n2 = this._TGSX_randVec(-3, 3); } while (this._TGSX_colin(n1, n2) || this._TGSX_dot(n1, n2) === 0);
d2 = this.randInt(-6, 6);
}
const L = { perp: 'Ils sont perpendiculaires', par: 'Ils sont strictement parallèles', sec: 'Ils sont sécants mais non perpendiculaires', conf: 'Ils sont confondus' };
const dot = this._TGSX_dot(n1, n2);
const sol = (kind === 'par' || kind === 'conf')
? `$\\vec{n_2} = ${k}\\vec{n_1}$ : les vecteurs normaux sont colinéaires, donc les plans sont parallèles. ` + (kind === 'conf' ? `De plus, l'équation de $\\mathcal{P}_2$ est celle de $\\mathcal{P}_1$ multipliée par $${k}$ : les plans sont confondus.` : `Mais l'équation de $\\mathcal{P}_2$ n'est pas celle de $\\mathcal{P}_1$ multipliée par $${k}$ (terme constant différent) : ils sont strictement parallèles.`)
: `Les vecteurs normaux $\\vec{n_1}${V(n1)}$ et $\\vec{n_2}${V(n2)}$ ne sont pas colinéaires : les plans sont sécants. De plus $\\vec{n_1} \\cdot \\vec{n_2} = ${dot}$` + (dot === 0 ? ' : ils sont perpendiculaires.' : ' $\\neq 0$ : ils ne sont pas perpendiculaires.');
return this.makeMcq('TG2', 3, 'Position relative de deux plans',
"Comparer les vecteurs normaux de deux plans",
`On considère les plans $\\mathcal{P}_1 : ${planEq(n1, d1)}$ et $\\mathcal{P}_2 : ${planEq(n2, d2)}$. Quelle est leur position relative ?`,
L[kind], Object.keys(L).filter((x) => x !== kind).map((x) => L[x]),
"Lis un vecteur normal de chaque plan.",
"Vecteurs normaux colinéaires : plans parallèles ; produit scalaire nul : plans perpendiculaires.",
sol
);
}
let n;
do { n = this._TGSX_randVec(-2, 2); } while (n.filter((x) => x !== 0).length < 2);
const H = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
const t = this.randChoice(n.reduce((s, x) => s + x * x, 0) === 9 ? [-5, -4, -2, -1, 1, 2, 4, 5] : [-2, -1, 1, 2]);
const A = H.map((x, i) => x + t * n[i]);
const d = -this._TGSX_dot(n, H);
const nn = this._TGSX_dot(n, n);
if (this.randInt(0, 1) === 0) {
const Hs = (P) => `$H${V(P)}$`;
return this.makeMcq('TG2', 4, 'Projeté orthogonal d\'un point sur un plan',
"Utiliser la droite orthogonale au plan passant par le point",
`Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${planEq(n, d)}$ et le point $A${V(A)}$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$.`,
Hs(H),
[Hs(H.map((x, i) => x - t * n[i])), Hs(A.map((x, i) => x + n[i] * t)), Hs(H.map((x, i) => x + n[i])), Hs(A.map((x, i) => (i === 0 ? x : x - t * n[i])))],
"$H$ est l'intersection de $\\mathcal{P}$ et de la droite passant par $A$ de vecteur directeur $\\vec{n}$, normal au plan.",
"Écris $H(x_A + k a ; y_A + k b ; z_A + k c)$ puis injecte dans l'équation du plan pour trouver $k$.",
`La droite $(AH)$ a pour représentation $${this._TGSX_cases(A, n, 'k')}$. En injectant dans l'équation de $\\mathcal{P}$ : $${this._TGSX_dot(n, A) + d} + ${nn}k = 0$, donc $k = ${-t}$. D'où $H${V(H)}$.`
);
}
const dist = this._TGSX_sqrt(t * t * nn);
return this.makeMcq('TG2', 4, 'Distance d\'un point à un plan',
"Calculer la distance $AH$ où $H$ est le projeté orthogonal de $A$",
`Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${planEq(n, d)}$ et le point $A${V(A)}$. En déterminant le projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$, calculer la distance $AH$ de $A$ au plan.`,
`$AH = ${dist}$`,
[`$AH = ${t * t * nn}$`, `$AH = ${this._TGSX_sqrt(Math.abs(t) === 1 ? 2 * nn : nn)}$`, `$AH = ${this._TGSX_sqrt(t * t * nn + 1)}$`, `$AH = ${Math.abs(t * (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2])))}$`, `$AH = ${Math.abs(this._TGSX_dot(n, A) + d)}$`],
"Le projeté $H$ s'obtient avec la droite passant par $A$ dirigée par $\\vec{n}$.",
"Puis $AH = \\|\\overrightarrow{AH}\\|$.",
`En paramétrant la droite $(AH)$ par $A + k\\vec{n}$ et en injectant dans l'équation du plan, on obtient $k = ${-t}$, d'où $H${V(H)}$ et $\\overrightarrow{AH}${V(n.map((x) => -t * x))}$. Ainsi $AH = \\sqrt{${t * t * nn}}${dist === `\\sqrt{${t * t * nn}}` ? '' : ' = ' + dist}$.`
);
},
_xTG2int(tier) {
let n; let u;
do { n = this._TGSX_randVec(-3, 3); u = this._TGSX_randVec(-2, 2); } while (n.filter((x) => x !== 0).length < 2 || this._TGSX_dot(n, u) === 0);
const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
const t0 = this.randNonZero(-3, 3);
const P = A.map((x, i) => x + t0 * u[i]);
const d = -this._TGSX_dot(n, P);
const nu = this._TGSX_dot(n, u); const c0 = this._TGSX_dot(n, A) + d;
return this.makeExact('TG2', tier, 'Intersection d\'une droite et d\'un plan',
'Déterminer le point d\'intersection d\'une droite et d\'un plan',
`Dans un repère orthonormé, on considère le plan $\\mathcal{P} : ${this.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0$ et la droite $\\Delta : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$). Déterminer les coordonnées du point d'intersection de $\\Delta$ et $\\mathcal{P}$.`,
`(${P.join(';')})`,
'Remplace $x$, $y$ et $z$ par leurs expressions en fonction de $t$ dans l\'équation du plan.',
`On obtient une équation du premier degré en $t$ : $${this.poly([[nu, 't'], [c0, '']])} = 0$.`,
`En remplaçant dans l'équation de $\\mathcal{P}$ : $${this.poly([[nu, 't'], [c0, '']])} = 0$, donc $t = ${t0}$. Le point d'intersection a pour coordonnées $${this._TGSX_vec(P)}$.`,
{ instruction: 'Saisir les coordonnées sous la forme (x;y;z).' });
},
_xTG2projd(tier) {
let u;
do { u = this._TGSX_randVec(-2, 2); } while (u.filter((x) => x !== 0).length < 2);
let w;
do { w = this._TGSX_cross(u, this._TGSX_randVec(-1, 1)); } while (w.every((x) => x === 0) || w.some((x) => Math.abs(x) > 4));
const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
const t0 = this.randNonZero(-2, 2);
const H = A.map((x, i) => x + t0 * u[i]); const M = H.map((x, i) => x + w[i]);
const AM = M.map((x, i) => x - A[i]);
const V = (z) => this._TGSX_vec(z);
return this.makeExact('TG2', tier, 'Projeté orthogonal d\'un point sur une droite',
'Déterminer le projeté orthogonal d\'un point sur une droite de l\'espace',
`Dans un repère orthonormé, on considère la droite $d : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$) et le point $M${V(M)}$. Déterminer les coordonnées du projeté orthogonal $H$ de $M$ sur $d$.`,
`(${H.join(';')})`,
'$H$ est le point de $d$ tel que $\\overrightarrow{HM}$ soit orthogonal au vecteur directeur $\\vec{u}$ : écris $H$ en fonction de $t$, puis résous $\\overrightarrow{HM} \\cdot \\vec{u} = 0$.',
`Avec $A${V(A)}$ et $\\vec{u}${V(u)}$ : $\\overrightarrow{AM} \\cdot \\vec{u} = ${this._TGSX_dot(AM, u)}$ et $\\|\\vec{u}\\|^2 = ${this._TGSX_dot(u, u)}$.`,
`Un point de $d$ s'écrit $H = A + t\\vec{u}$ avec $A${V(A)}$ et $\\vec{u}${V(u)}$. $\\overrightarrow{HM} \\cdot \\vec{u} = \\overrightarrow{AM} \\cdot \\vec{u} - t\\|\\vec{u}\\|^2 = ${this._TGSX_dot(AM, u)} - ${this._TGSX_dot(u, u)}t = 0$, donc $t = ${t0}$ et $H${V(H)}$. Vérification : $\\overrightarrow{HM}${V(w)}$ et $\\overrightarrow{HM} \\cdot \\vec{u} = 0$.`,
{ instruction: 'Saisir les coordonnées sous la forme (x;y;z).' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TG2: { 3: ['_xTG2int'], 4: ['_xTG2projd'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TG2() {
const cas = rnd(1, 3), n = [rnd(1, 4), rnd(-4, 4, [0]), rnd(1, 4)], p = [rnd(1, 5), rnd(1, 4), cas === 1 ? rnd(-4, -1) : rnd(-3, 5, [0])], l = n.map((x, i) => x * p[i]), S = l[0] + l[1] + l[2];
const m = cas === 1 ? [l[0], l[1], -l[2]] : l, s = m[0] + m[1] + m[2] + (cas === 2 ? pick([-2, 2]) : 0), d = cas === 3 ? s : -s;
if (!S || !s || S === -s) return this.erreur_TG2();
const tete = (n[0] === 1 ? 'x' : `${n[0]}x`) + ` ${G.formatSignedTerm(n[1], 'y')} ${G.formatSignedTerm(n[2], 'z')}`, trois = `${m[0]} ${pm(m[1])} ${pm(m[2])}`;
return {
type: 'relations', sujet: 'équation d\'un plan', intro: `Un plan a pour vecteur normal $\\vec{n}(${n.join(' ; ')})$ et passe par $A(${p.join(' ; ')})$. ${nom()} remplace $x$, $y$ et $z$ par les coordonnées de $A$ dans l'équation $${tete} + d = 0$.`, fausse: cas, v: { d: -S },
lignes: [`$${trois} + d = 0$`, { t: `$${s} + d = 0$`, c: `${trois} = ${s}` }, { t: `$d = ${d}$`, c: `${s} + ${par(d)} = 0` }],
pourquoi: cas === 1 ? `La troisième coordonnée de $A$ est négative : $${n[2]} \\times ${par(p[2])} = ${l[2]}$, et non $${-l[2]}$.` : cas === 2 ? `La somme est mal calculée : $${trois} = ${S}$.` : `La somme de $d$ et de $${S}$ doit être nulle. Or $${S} ${pm(S)}$ n'est pas égal à $0$.`,
correction: `$${l[0]} ${pm(l[1])} ${pm(l[2])} + d = 0$, donc $d = ${-S}$. Le plan a pour équation $${tete} ${pm(-S)} = 0$.`,
demande: 'Combien vaut $d$ ?', reponse: -S, cible: 'd',
indice: 'Refais chaque ligne à partir de la précédente, en commençant par les trois produits de l\'énoncé.', indice2: 'Contrôle dans l\'ordre : les signes des trois produits, leur somme, puis l\'équation à résoudre pour trouver $d$.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const arrow = (x1, y1, x2, y2, c) => {
const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 11 * Math.cos(a + t))},${R(y2 - 11 * Math.sin(a + t))}`;
return `${L(x1, y1, x2, y2, { c, w: 2.6 })}<polygon points="${R(x2)},${R(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const CUBE = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
const cube = (label, plus = '') => {
const e = (p, q, d) => { const [a, b] = pos(CUBE[p]), [c, f] = pos(CUBE[q]); return L(a, b, c, f, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
const dec = { A: [-12, 14], B: [6, 17], C: [14, 6], D: [-10, -6], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
return svg(260, 232, label, [['A', 'B'], ['B', 'C'], ['A', 'E'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']].map(([p, q]) => e(p, q)).join('')
+ [['A', 'D'], ['D', 'C'], ['D', 'H']].map(([p, q]) => e(p, q, true)).join('') + plus
+ Object.keys(CUBE).map((k) => { const [x, y] = pos(CUBE[k]); return T(x + dec[k][0], y + dec[k][1], k); }).join(''));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_TG2(tier) {
if (tier > 3) return null;
const a = rnd(2, 6), sub = (p, q) => CUBE[q].map((v, i) => v - CUBE[p][i]), K = Object.keys(CUBE);
const o = pick(K), p = pick(K.filter((k) => k !== o)), q = pick(K.filter((k) => k !== o && k !== p)), u = sub(o, p), v = sub(o, q), d = u.reduce((s, x, i) => s + x * v[i], 0);
const lu = u.reduce((s, x) => s + x * x, 0), lv = v.reduce((s, x) => s + x * x, 0);
if ((tier === 1 && (lu + lv > 3 || (d === 0 && rnd(1, 3) > 1))) || (tier > 1 && lu + lv < 3)) return this.schema_TG2(tier);
const [ox, oy] = pos(CUBE[o]), [px, py] = pos(CUBE[p]), [qx, qy] = pos(CUBE[q]);
const fig = cube(`Cube ABCDEFGH d'arête ${a}. Vecteurs ${o}${p} et ${o}${q}.`, arrow(ox, oy, px, py, BLUE) + arrow(ox, oy, qx, qy, RED));
return exo({
title: 'Produit scalaire dans un cube', skill: 'Calculer un produit scalaire dans l\'espace à partir d\'une figure',
statement: `${fig}$ABCDEFGH$ est un cube d'arête $${a}$. Calculer $\\overrightarrow{${o}${p}} \\cdot \\overrightarrow{${o}${q}}$.`, answer: String(d * a * a),
hint1: 'Décompose chaque vecteur le long des arêtes du cube, avec la relation de Chasles.', hint2: 'Deux arêtes perpendiculaires ont un produit scalaire nul ; une arête par elle-même donne le carré de sa longueur.',
solution: `Dans le repère orthonormé porté par les arêtes issues de $A$, l'unité étant $1$ : $\\overrightarrow{${o}${p}}(${u.map((x) => x * a).join(' ; ')})$ et $\\overrightarrow{${o}${q}}(${v.map((x) => x * a).join(' ; ')})$.\n\nLe produit scalaire est $${u.map((x, i) => `${x * a < 0 ? `(${x * a})` : x * a} \\times ${v[i] * a < 0 ? `(${v[i] * a})` : v[i] * a}`).join(' + ')} = ${d * a * a}$.${d === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`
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
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const point = G.atelierFigures.point;
const F = (s) => `\\overrightarrow{${s}}`, XYZ = ['x', 'y', 'z'], TRIPLET = '\n\n*Écrire (x ; y ; z), par exemple (2 ; -1/3 ; 0).*';
const som = (a, b, k = 1) => a.map((x, i) => x + k * b[i]), mul = (k, a) => a.map((x) => k * x), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const egal = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9), carre = (a) => dot(a, a), nuls = (a) => a.filter((x) => !x).length;
const croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], colin = (a, b) => nuls(croix(a, b)) === 3;
const reduit = (a) => { const g = a.reduce((x, y) => G.gcd(x, y), 0); return a.map((x) => x / Math.abs(g || 1) || 0); };
const alea = (n, zeros = 1) => cherche(() => [rnd(-n, n), rnd(-n, n), rnd(-n, n)], (v) => nuls(v) <= zeros);
const quot = (x) => { for (let d = 1; d <= 60; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return [Math.round(x * d), d]; return [x, 1]; };
const V = (v) => `(${v.map((x) => fr(...quot(x))).join(' ; ')})`, R3 = (v) => `(${v.map((x) => rep(...quot(x))).join(';')})`;
const detail = (a, b) => a.map((x, i) => (x ? [x, b[i]] : [b[i], x])).filter((x) => x[0]).map(([x, y], i) => `${i ? par(x) : x} \\times ${par(y)}`).join(' + ');
const somme = (l) => l.filter(([k]) => k).map(([k, x], i) => { const m = x ? (Math.abs(k) === 1 ? x : Math.abs(k) + x) : Math.abs(k); return i ? `${k < 0 ? '-' : '+'} ${m}` : (k < 0 ? '-' : '') + m; }).join(' ') || '0';
const PL = (n, d) => `${somme([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [d, '']])} = 0`;
const lin = (a, b, t = 't') => (b ? somme(a ? [[a, ''], [b, t]] : [[b, t]]) : `${a}`);
const cas = (A, u, t = 't') => `\\begin{cases} ${A.map((a, i) => `${XYZ[i]} = ${lin(a, u[i], t)}`).join(' \\\\ ')} \\end{cases}`;
const lu = (s) => {
const l = [...s.slice(s.indexOf('{cases}'), s.lastIndexOf('{cases}')).matchAll(/[xyz] = ([^\\$]*)/g)].map((m) => m[1].replace(/\s/g, '')), t = l.map((e) => (e.match(/([+-]?\d*)[tsk]/) || [0, '0'])[1]);
return { A: l.map((e) => Number(e.replace(/[+-]?\d*[tsk]/, '') || 0)), u: t.map((k) => (k === '' || k === '+' ? 1 : k === '-' ? -1 : Number(k))) };
};
const plans = (s) => [...s.matchAll(/([-+\d xyz]*[xyz][-+\d xyz]*) = 0/g)].map((m) => {
const p = [0, 0, 0, 0];
m[1].replace(/\s/g, '').match(/[+-]?[^+-]+/g).forEach((x) => { const i = 'xyz'.indexOf(x.slice(-1)), k = i < 0 ? x : x.slice(0, -1); p[i < 0 ? 3 : i] = k === '' || k === '+' ? 1 : k === '-' ? -1 : Number(k); });
return p;
});
const SOM = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], ABC = 'ABCDEFGH', MNP = 'MNPQRSTU';
const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
const ECART = [[-12, 14], [6, 18], [14, 6], [1, 20], [-13, 0], [-10, -8], [12, -4], [-6, -9]];
const cube = (K, dit, dessin) => fig(`Cube ${K} en perspective : ${K.slice(0, 4)} est la face du dessous, ${K.slice(4)} celle du dessus, et ${K[4]} est au-dessus de ${K[0]}. ${dit}`,
[[0, 3], [3, 2], [3, 7]].map(([a, b]) => L(...pos(SOM[a]), ...pos(SOM[b]), { d: '5 4', c: C.gris, w: 1.6 })).join('')
+ [[0, 1], [1, 2], [0, 4], [1, 5], [2, 6], [4, 5], [5, 6], [6, 7], [7, 4]].map(([a, b]) => L(...pos(SOM[a]), ...pos(SOM[b]))).join('') + dessin
+ SOM.map((s, i) => T(pos(s)[0] + ECART[i][0], pos(s)[1] + ECART[i][1], K[i], { h: 1 })).join(''));
const trace = (a, b, c) => L(...pos(SOM[a]), ...pos(SOM[b]), { c, w: 3.8 });
const vec = ([a, b]) => som(SOM[b], SOM[a], -1);
const PAIRES = SOM.flatMap((_, a) => SOM.map((__, b) => [a, b])).filter(([a, b]) => a < b && carre(vec([a, b])) < 3);
const lire = (t) => {
const s = t.replace(/\$/g, '').split('=').pop().trim(), a = s.match(/^(-?)\\d?frac\{(-?\d+)\}\{(\d+)\}$/), b = s.match(/^(-?\d*)\\sqrt\{(\d+)\}$/);
return a ? (a[1] ? -1 : 1) * a[2] / a[3] : b ? (b[1] === '' ? 1 : b[1] === '-' ? -1 : Number(b[1])) * Math.sqrt(b[2]) : Number(s);
};
const fautes = (q, o) => {
const s = q.statement, bon = String(q.answer), choix = q.options || null;
const point3 = (n) => (s.match(new RegExp(`${n}\\(([^()]*)\\)`)) || ['', '0;0;0'])[1].split(';').map(Number);
const ch = (re) => Number((s.match(re) || [0, NaN])[1]);
const coord = (t) => (t.replace(/\\[a-z]+\{[A-Za-z]+\}/g, '').match(/\(([^()]*)\)/) || ['', ''])[1].split(';').map(Number);
const val = (x, m) => (choix ? choix.filter((t) => Math.abs(lire(t) - x) < 1e-9).map((a) => ({ a, m })) : [{ a: x ? rep(...quot(x)) : '0', m }]);
const tri = (v, m) => (choix ? choix.filter((t) => egal(coord(t), v)).map((a) => ({ a, m })) : [{ a: R3(v), m }]);
const reste = (m) => (choix ? [{ a: /./, m }] : []);
const [P = [0, 0, 0, 0], Q = [0, 0, 0, 0]] = plans(s.replace(/\\begin\{cases\}[^]*?\\end\{cases\}/g, '')), n = P.slice(0, 3), d = P[3];
switch (q.title) {
case 'Coordonnée manquante d\'un point d\'un plan': {
const M = point3('M'), i = M.findIndex(Number.isNaN), M0 = M.map((x) => x || 0), r = dot(n, M0) + d;
return [...val(r / n[i], 'Un nombre qui change de membre change de signe. Remplace ta valeur de $m$ dans l\'équation du plan : obtiens-tu bien $0$ ?'),
...(Math.abs(n[i]) === 1 ? [] : val(-r, `C'est la valeur de $${somme([[n[i], 'm']])}$. Il reste à diviser par le coefficient de $m$.`)),
...(d ? val((r - d) / -n[i], 'As-tu oublié la constante de l\'équation ? Elle compte aussi dans le calcul.') : []),
...reste('Remplace $m$ par cette valeur dans l\'équation du plan : le premier membre doit valoir $0$.')];
}
case 'Point appartenant à un plan':
return choix.map((t) => [t, dot(n, coord(t)) + d]).filter((x) => x[1]).map(([a, x]) => ({ a, m: `Avec les coordonnées de ce point, le premier membre de l'équation vaut $${x}$. Il doit valoir $0$.` }));
case 'Vecteur normal à un plan': {
const l = P.filter((x) => x);
return [...(l.length > 2 && !nuls(n) ? [] : tri(l.concat(0).slice(0, 3), 'Une variable est absente de l\'équation : son coefficient est $0$, et il garde sa place dans les coordonnées du vecteur.')),
...(d && n[2] ? tri([n[0], n[1], d], 'Tu as pris la constante de l\'équation. Le vecteur normal n\'utilise que les coefficients de $x$, $y$ et $z$.') : []),
...(choix ? [] : tri(mul(-1, n), 'Ce vecteur est aussi normal au plan. On demande celui dont les coordonnées se **lisent** sur l\'équation.')),
...reste('La première coordonnée est le coefficient de $x$, la deuxième celui de $y$, la troisième celui de $z$, avec leurs signes ($0$ si la variable est absente).')];
}
case 'Produit scalaire dans un cube': {
const m = [...s.matchAll(/overrightarrow\{([A-H])([A-H])\}/g)].map((x) => vec([ABC.indexOf(x[1]), ABC.indexOf(x[2])])), a = ch(/arête \$(\d+)\$/), [u, v] = m, k = dot(u, v), l = Math.sqrt(carre(u) * carre(v));
return [...(k ? [{ a: String(k * a), m: 'Chaque vecteur a une longueur proportionnelle à l\'arête : elle intervient donc **deux fois** dans le produit scalaire.' },
...(k === a || a === 1 ? [] : [{ a: String(k), m: 'As-tu pris l\'arête comme unité ? Ici, les coordonnées des sommets dépendent de la longueur de l\'arête.' }]),
{ a: '0', m: 'Un produit scalaire nul veut dire que l\'angle des deux vecteurs est droit. Regarde le triangle formé par ces trois sommets : est-ce le cas ?' }]
: [{ a: String(a * a), m: 'C\'est le carré de l\'arête. Décompose chaque vecteur le long des arêtes : les deux vecteurs ont-ils une direction en commun ?' }]),
...(Math.abs(l - Math.round(l)) < 1e-9 && Math.round(l) !== (Math.abs(k) || 1) ? [{ a: String(Math.round(l) * a * a), m: 'Tu as multiplié les longueurs des deux vecteurs. Il manque le cosinus de leur angle.' }] : [])];
}
case 'Produit scalaire dans un repère orthonormé': {
const u = point3('u\\}'), v = point3('v\\}'), k = dot(u, v);
return [...val(u[0] * v[0] + u[1] * v[1] - u[2] * v[2], 'Vérifie le signe de chacun des trois produits, puis additionne-les : la formule ne contient que des additions.'),
...val(u.concat(v).reduce((x, y) => x + y, 0), 'Tu as additionné les coordonnées. On multiplie les coordonnées de même rang, puis on additionne les trois produits.'),
...(choix ? [] : [{ a: R3(u.map((x, i) => x * v[i])), m: 'Un produit scalaire est un **nombre**, pas un vecteur : additionne ces trois produits.' }, ...(u[2] * v[2] ? val(k - u[2] * v[2], 'As-tu oublié la troisième coordonnée ? Dans l\'espace, on additionne trois produits.') : []),
...val(u.reduce((x, y, i) => x + Math.abs(y * v[i]), 0), 'Vérifie les signes : le produit de deux nombres de signes contraires est négatif.')]),
...reste('Reprends les trois produits $xx\'$, $yy\'$ et $zz\'$ un par un, avec leurs signes, puis additionne-les.')];
}
case 'Vecteurs orthogonaux': {
const u = point3('u\\}'), v = point3('v\\}'), k = u[0] * v[0] + u[1] * v[1], c = u[2];
return [...val(k / c, 'Un nombre qui change de membre change de signe. Recalcule $\\vec{u} \\cdot \\vec{v}$ avec ta valeur de $m$ : trouves-tu $0$ ?'),
...(Math.abs(c) === 1 ? [] : val(-k, `C'est la valeur de $${somme([[c, 'm']])}$. Il reste à diviser par le coefficient de $m$.`)),
...reste('Remplace $m$ par cette valeur et calcule $\\vec{u} \\cdot \\vec{v}$ : tu dois trouver $0$.')];
}
case 'Norme d\'un vecteur de l\'espace': {
const u = point3('u\\}'), k = carre(u);
return [...val(k, 'C\'est le carré de la norme. Il reste à prendre la racine carrée.'),
...(nuls(u) > 1 ? [] : val(u.reduce((x, y) => x + Math.abs(y), 0), 'Tu as additionné les coordonnées sans leur signe. On additionne leurs **carrés**, puis on prend la racine carrée.')),
...reste('Calcule le carré de chaque coordonnée (il n\'est jamais négatif), additionne les trois carrés, puis prends la racine carrée.')];
}
case 'Formules de polarisation': {
const N = [...s.matchAll(/\\\|(\\vec\{[uv]\}(?: ([+-]) \\vec\{v\})?)\\\| = (\d+)/g)].map((m) => [m[2] || (m[1].includes('u') ? 'u' : 'v'), Number(m[3])]), g = (k) => (N.find((x) => x[0] === k) || [0, 0])[1], [a, b, p, r] = ['u', 'v', '+', '-'].map(g);
const deux = a ? 2 : 4, num = a ? (p ? p * p - a * a - b * b : a * a + b * b - r * r) : p * p - r * r, sc = a ? (p ? p - a - b : a + b - r) : p - r;
return [...val(num, `Il reste une division à faire : dans le développement, $\\vec{u} \\cdot \\vec{v}$ est multiplié par $${deux}$.`),
...val(-num / deux, 'Vérifie l\'ordre de la soustraction : développe le carré de la somme ou de la différence, puis isole $\\vec{u} \\cdot \\vec{v}$.'),
...val(sc / deux, 'Tu as utilisé les normes sans les élever au carré. Ce sont les **carrés** des normes qui apparaissent dans le développement.'),
...(a ? val(num / 4, 'On divise par $4$ quand on soustrait les carrés de la somme et de la différence. Ici, on n\'a qu\'un seul de ces deux carrés.') : []),
...reste('Développe le carré scalaire donné, puis isole $\\vec{u} \\cdot \\vec{v}$. Attention aux signes et à la dernière division.')];
}
case 'Trouver l\'erreur : équation d\'un plan':
return [{ a: ['1', '2', '3'].filter((k) => k !== bon), m: 'Refais le calcul de cette ligne à partir de la précédente (ou de l\'énoncé), avec les signes. Compare ensuite avec les deux autres lignes.' }];
case 'Corriger l\'erreur : équation d\'un plan': {
const x = (s.match(/\$d = (-?\d+)\$/) || [])[1];
return x ? [{ a: x, m: 'C\'est la valeur trouvée dans le travail faux. Remplace $x$, $y$, $z$ par les coordonnées de $A$, avec leurs signes, puis isole $d$.' }] : [];
}
case 'Position relative de deux plans':
return [{ a: /strictement/, m: 'Des plans parallèles ont des vecteurs normaux colinéaires. Si c\'est le cas, regarde si la constante est multipliée par le même nombre.' },
{ a: /confondus/, m: 'Deux plans sont confondus si les **quatre** nombres d\'une équation sont proportionnels à ceux de l\'autre, constante comprise.' },
{ a: /mais non/, m: 'Lis les deux vecteurs normaux. Sont-ils colinéaires ? Leur produit scalaire est-il nul ?' },
{ a: /sont perpendiculaires/, m: 'Calcule le produit scalaire des deux vecteurs normaux : il est nul si, et seulement si, les plans sont perpendiculaires.' }];
case 'Position relative de deux droites':
return [{ a: /donc perpendiculaires/, m: 'Fais les deux tests : le produit scalaire des vecteurs directeurs est-il nul ? Le système en $t$ et $s$ a-t-il une solution qui vérifie les **trois** équations ?' },
{ a: /orthogonales et non/, m: 'Fais les deux tests : le produit scalaire des vecteurs directeurs est-il nul ? Le système en $t$ et $s$ est-il vraiment sans solution ?' },
{ a: /sécantes et non/, m: 'Pour être sécantes, les droites doivent avoir un point commun : teste la troisième équation du système. Calcule aussi le produit scalaire des vecteurs directeurs.' },
{ a: /coplanaires et non/, m: 'Calcule le produit scalaire des vecteurs directeurs, puis cherche un point commun avec deux équations et teste la troisième.' }];
case 'Intersection d\'une droite et d\'un plan': {
const D = lu(s), t = -(dot(n, D.A) + d) / dot(n, D.u);
return [...tri(som(D.A, D.u, -t), 'Vérifie le signe de $t$ : ce point est sur la droite, mais ses coordonnées ne vérifient pas l\'équation du plan.'),
...tri(D.A, 'C\'est le point de la droite de paramètre $0$. Il faut d\'abord trouver la valeur de $t$ qui place le point dans le plan.'),
...tri(D.u, 'Ce sont les coordonnées du vecteur directeur. Le point cherché s\'obtient en remplaçant $t$ par sa valeur dans les trois lignes.'),
{ a: rep(...quot(t)), m: 'C\'est la valeur de $t$. Il reste à la remplacer dans les trois lignes de la représentation paramétrique.' }];
}
case 'Équation cartésienne d\'un plan': case 'Équation cartésienne de plan': {
const A = point3('A'), N = point3('n\\}'), k = dot(A, N), eq = (p) => choix.filter((t) => egal(plans(t)[0], p));
if (!choix) return [{ a: String(k), m: 'C\'est ce qu\'on trouve en remplaçant $x$, $y$, $z$ par les coordonnées de $A$. Il reste à isoler $d$ : la somme de ce nombre et de $d$ doit être nulle.' },
{ a: String(N[0] * A[0] + N[1] * A[1] - N[2] * A[2]), m: 'Vérifie les signes des trois produits quand tu remplaces $x$, $y$, $z$ par les coordonnées de $A$.' }, { a: '0', m: 'La constante est nulle seulement si le plan passe par l\'origine. Remplace $x$, $y$, $z$ par les coordonnées de $A$ dans l\'équation.' }];
return [...eq([...A, -k]).map((a) => ({ a, m: 'Tu as échangé les rôles : les coefficients de $x$, $y$, $z$ sont les coordonnées du vecteur **normal**, pas celles du point.' })),
...eq([...N, k]).map((a) => ({ a, m: 'Remplace $x$, $y$, $z$ par les coordonnées de $A$ dans cette équation : obtiens-tu $0$ ? Attention au signe quand tu isoles la constante.' })),
{ a: /./, m: 'Lis d\'abord les coefficients de $x$, $y$, $z$ : est-ce le vecteur normal donné ? Puis remplace par les coordonnées de $A$ : tu dois trouver $0$.' }];
}
case 'Plan médiateur d\'un segment': {
const A = point3('A'), B = point3('B'), N = choix ? plans(choix[q.correctIndex])[0].slice(0, 3) : point3('n\\}'), k = (X) => dot(N, X), I = mul(0.5, som(A, B));
if (choix) return [{ a: /./, m: 'Deux contrôles : les coefficients de $x$, $y$, $z$ sont-ils proportionnels aux coordonnées de $\\overrightarrow{AB}$ ? Les coordonnées du milieu vérifient-elles l\'équation ?' }];
return [{ a: String(-k(A)), m: 'Le plan médiateur ne passe pas par $A$. Utilise le milieu du segment pour calculer la constante.' }, { a: String(-k(B)), m: 'Le plan médiateur ne passe pas par $B$. Utilise le milieu du segment pour calculer la constante.' },
{ a: String(k(I)), m: 'Remplace $x$, $y$, $z$ par les coordonnées du milieu dans l\'équation, avec ta constante : obtiens-tu $0$ ?' }, { a: String(-2 * k(I)), m: 'As-tu oublié de diviser par $2$ dans le calcul du milieu ? On prend la moyenne des coordonnées de $A$ et de $B$.' }];
}
case 'Projeté orthogonal d\'un point sur un plan': case 'Projeté orthogonal sur un plan': {
const A = /l'origine/.test(s) ? [0, 0, 0] : point3('A'), t = -(dot(n, A) + d) / carre(n);
return [...tri(som(A, n, -t), 'Vérifie le signe du paramètre : ce point est sur la droite orthogonale au plan, mais pas dans le plan.'),
...tri(som(A, n, 2 * t), 'As-tu avancé deux fois trop loin ? Vérifie que les coordonnées de ton point vérifient l\'équation du plan.'),
...(choix ? [] : [{ a: R3(mul(t, n)), m: 'Ce sont les coordonnées du vecteur $\\overrightarrow{AH}$. Pour le point $H$, il reste à ajouter celles de $A$.' }, { a: rep(...quot(t)), m: 'C\'est la valeur du paramètre. Remplace-la dans la représentation paramétrique de la droite.' }]),
...reste('Le point $H$ passe deux tests : ses coordonnées vérifient l\'équation du plan, et $\\overrightarrow{AH}$ (ou $\\overrightarrow{OH}$) est colinéaire au vecteur normal.')];
}
case 'Distance d\'un point à un plan': {
const A = point3('A'), k = Math.abs(dot(n, A) + d), nn = carre(n), t = k / nn;
return [...(t === 1 ? val(nn, 'C\'est le carré de la distance. Il reste à prendre la racine carrée.') : [...val(t * k, 'C\'est le carré de la distance. Il reste à prendre la racine carrée.'),
...val(k, 'C\'est ce qu\'on obtient en remplaçant $x$, $y$, $z$ par les coordonnées de $A$ dans l\'équation : ce n\'est pas une longueur. Cherche le projeté orthogonal $H$.'),
...val(Math.sqrt(nn), 'C\'est la norme du vecteur normal lu sur l\'équation. Il faut la multiplier par la valeur du paramètre, sans son signe.'), ...val(t, 'C\'est la valeur du paramètre, sans son signe. Calcule maintenant les coordonnées de $H$, puis la longueur $AH$.')]),
...reste('Calcule d\'abord $H$, l\'intersection du plan et de la droite passant par $A$ et dirigée par le vecteur normal. Puis applique la formule de la norme à $\\overrightarrow{AH}$.')];
}
case 'Projeté orthogonal d\'un point sur une droite': {
const D = lu(s), M = point3('M'), k = dot(som(M, D.A, -1), D.u), t = k / carre(D.u);
return [...tri(som(D.A, D.u, -t), 'Vérifie le signe de $t$ : avec ce point, $\\overrightarrow{HM} \\cdot \\vec{u}$ n\'est pas nul.'),
...tri(D.A, 'C\'est le point de la droite de paramètre $0$. Cherche la valeur de $t$ qui rend $\\overrightarrow{HM}$ orthogonal à la droite.'),
...(k === t ? [] : tri(som(D.A, D.u, k), 'Il reste à diviser : quand on développe $\\overrightarrow{HM} \\cdot \\vec{u} = 0$, $t$ est multiplié par $\\|\\vec{u}\\|^2$.')),
{ a: rep(...quot(t)), m: 'C\'est la valeur de $t$. Il reste à la remplacer dans les trois lignes de la représentation paramétrique.' }];
}
case 'Plans perpendiculaires':
return [{ a: /16/, m: 'Vérifie les signes des trois produits : le deuxième est celui d\'un nombre négatif par un nombre positif.' }, { a: /parallèles/, m: 'Des plans parallèles ont des vecteurs normaux colinéaires. Est-ce le cas de $(3 ; -2 ; 1)$ et $(2 ; 4 ; 2)$ ?' },
{ a: /conclure/, m: 'Les deux équations donnent un vecteur normal à chaque plan. Leur produit scalaire suffit pour conclure.' }];
default: return [];
}
};
const IDEES = [
['secantes', 'Deux droites orthogonales peuvent n\'avoir aucun point commun.', true, 'Dans un cube, une arête du dessous et une arête verticale peuvent être orthogonales sans se couper.'],
['secantes', 'Deux droites orthogonales ont toujours un point commun.', false, 'Seules les droites **perpendiculaires** sont sécantes à coup sûr.'],
['droites', 'Deux droites orthogonales à une même droite sont toujours parallèles.', false, 'Dans un cube, trois arêtes issues d\'un même sommet sont orthogonales deux à deux.'],
['plan', 'Deux droites orthogonales à un même plan sont toujours parallèles.', true, 'Leurs vecteurs directeurs sont tous deux normaux au plan, donc colinéaires.'],
['droiteplans', 'Deux plans orthogonaux à une même droite sont toujours parallèles.', true, 'Un vecteur directeur de la droite est normal aux deux plans.'],
['plans', 'Deux plans perpendiculaires à un même troisième sont toujours parallèles.', false, 'Le sol et deux murs qui se coupent dans un coin de la pièce le montrent.'],
['critere', 'Une droite orthogonale à deux droites sécantes d\'un plan est toujours orthogonale à ce plan.', true, 'Deux droites sécantes donnent deux vecteurs non colinéaires du plan : c\'est le théorème du cours.'],
['critere', 'Une droite orthogonale à deux droites parallèles d\'un plan est toujours orthogonale à ce plan.', false, 'Deux droites parallèles ne donnent qu\'une seule direction. Il en faut deux.'],
['critere', 'Une droite orthogonale à une droite d\'un plan est toujours orthogonale à ce plan.', false, 'Il faut deux droites **sécantes** du plan.'],
['normal', 'Tout plan a une infinité de vecteurs normaux.', true, 'Si $\\vec{n}$ est normal au plan, $k\\vec{n}$ l\'est aussi pour tout réel $k$ non nul.'],
['nul', 'Si $\\vec{u}$ dirige la droite $\\Delta$, si $\\vec{n}$ est normal au plan $\\mathcal{P}$ et si $\\vec{u} \\cdot \\vec{n} = 0$, alors $\\Delta$ est orthogonale à $\\mathcal{P}$.', false, '$\\vec{u}$ est orthogonal à $\\vec{n}$ : c\'est une direction du plan, et $\\Delta$ est parallèle à $\\mathcal{P}$.'],
['nul', 'Si $\\vec{u}$ dirige la droite $\\Delta$, si $\\vec{n}$ est normal au plan $\\mathcal{P}$ et si $\\vec{u}$ et $\\vec{n}$ sont colinéaires, alors $\\Delta$ est orthogonale à $\\mathcal{P}$.', true, '$\\vec{u}$ est alors lui aussi normal au plan.'],
['proche', 'Si $H$ est le projeté orthogonal de $M$ sur un plan, aucun autre point du plan n\'est aussi proche de $M$.', true, 'Pour tout autre point $N$ du plan, $MN^2 = MH^2 + HN^2$, avec $HN \\neq 0$.'],
['mediateur', 'Tout plan passant par le milieu de $[AB]$ est formé de points à égale distance de $A$ et de $B$.', false, 'Il faut aussi que ce plan soit orthogonal à la droite $(AB)$.'],
['mediateur', 'Tout point $M$ tel que $MA = MB$ est dans le plan médiateur de $[AB]$.', true, '$MA^2 - MB^2 = 2\\,\\overrightarrow{AB} \\cdot \\overrightarrow{IM}$ : ce nombre est nul seulement dans ce plan.']
];
const PREUVES = [
() => ({
sujet: '$H$ est le projeté orthogonal d\'un point $M$ sur un plan $\\mathcal{P}$. On veut démontrer que $H$ est le point de $\\mathcal{P}$ le plus proche de $M$.',
etapes: ['Soit $N$ un point de $\\mathcal{P}$, autre que $H$ : $\\overrightarrow{HN}$ est un vecteur non nul du plan.', 'Or $\\overrightarrow{MH}$ est orthogonal au plan, donc aussi à ce vecteur : $\\overrightarrow{MH} \\cdot \\overrightarrow{HN} = 0$.', 'Grâce à ce produit nul, le développement de $\\|\\overrightarrow{MH} + \\overrightarrow{HN}\\|^2$ se réduit à $MN^2 = MH^2 + HN^2$.', 'Dans cette somme, $HN^2$ est strictement positif : $MN^2 > MH^2$.', 'On prend les racines carrées : $MN > MH$. Le point $H$ est le plus proche.'],
retenir: 'C\'est le théorème de Pythagore dans le triangle $MHN$, rectangle en $H$.'
}),
() => {
const n = [rnd(2, 5), rnd(2, 5), rnd(2, 5)], A = [rnd(1, 4), rnd(1, 4), rnd(1, 4)], k = dot(n, A);
return {
sujet: `$\\mathcal{P}$ est le plan passant par $A${V(A)}$ et de vecteur normal $\\vec{n}${V(n)}$. On veut démontrer que son équation est $${PL(n, -k)}$.`,
etapes: [`Soit $M(x ; y ; z)$ un point de l'espace. Alors $${F('AM')}(x - ${A[0]} ; y - ${A[1]} ; z - ${A[2]})$.`, `$M$ est dans $\\mathcal{P}$ si et seulement si ce vecteur est orthogonal à $\\vec{n}$, c'est-à-dire $${F('AM')} \\cdot \\vec{n} = 0$.`, `Avec les coordonnées, cette condition s'écrit $${n[0]}(x - ${A[0]}) + ${n[1]}(y - ${A[1]}) + ${n[2]}(z - ${A[2]}) = 0$.`, `On développe les trois parenthèses : $${n[0]}x - ${n[0] * A[0]} + ${n[1]}y - ${n[1] * A[1]} + ${n[2]}z - ${n[2] * A[2]} = 0$.`, 'On regroupe les trois constantes : on obtient l\'équation annoncée.'],
retenir: 'On traduit l\'orthogonalité par un produit scalaire nul, puis on calcule avec les coordonnées.'
};
},
() => ({
sujet: 'Une droite $\\Delta$, dirigée par $\\vec{n}$, est orthogonale à deux droites sécantes d\'un plan $\\mathcal{P}$, dirigées par $\\vec{u}$ et $\\vec{v}$. On veut démontrer que $\\Delta$ est orthogonale à $\\mathcal{P}$.',
etapes: ['Soit $\\vec{w}$ un vecteur directeur d\'une droite quelconque de $\\mathcal{P}$. Il existe des réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$.', 'On remplace $\\vec{w}$ par cette expression et on développe : $\\vec{n} \\cdot \\vec{w} = a\\,\\vec{n} \\cdot \\vec{u} + b\\,\\vec{n} \\cdot \\vec{v}$.', 'Dans cette somme, les deux produits scalaires sont nuls par hypothèse : $\\vec{n} \\cdot \\vec{w} = 0$.', 'Donc $\\Delta$ est orthogonale à la droite dirigée par $\\vec{w}$.', 'Cette droite était quelconque : $\\Delta$ est orthogonale à toutes les droites de $\\mathcal{P}$, donc à $\\mathcal{P}$.'],
retenir: 'La bilinéarité permet de passer de deux droites à toutes les droites du plan.'
}),
() => ({
sujet: '$I$ est le milieu d\'un segment $[AB]$. On veut démontrer que les points $M$ tels que $MA = MB$ forment le plan passant par $I$ et de vecteur normal $\\overrightarrow{AB}$.',
etapes: ['Deux longueurs sont égales si et seulement si leurs carrés le sont : $MA = MB$ équivaut à $MA^2 - MB^2 = 0$.', 'On factorise cette différence de carrés : $(\\overrightarrow{MA} - \\overrightarrow{MB}) \\cdot (\\overrightarrow{MA} + \\overrightarrow{MB}) = 0$.', 'Le premier facteur est $\\overrightarrow{BA}$ ; le second est $2\\overrightarrow{MI}$, car $I$ est le milieu de $[AB]$.', 'En remplaçant ces deux facteurs, la condition devient $\\overrightarrow{AB} \\cdot \\overrightarrow{IM} = 0$.', 'Cette dernière égalité caractérise le plan passant par $I$ et de vecteur normal $\\overrightarrow{AB}$.'],
retenir: 'On raisonne par équivalences : on obtient tous les points cherchés, et seulement eux.'
})
];
const HAUBANS = () => {
const S = [165, 24], O = [165, 152], A = [70, 172], B = [262, 134];
return fig('Mât vertical de pied O et de sommet S, planté sur un sol horizontal. Deux câbles vont de S à deux points d\'ancrage A et B du sol. L\'angle ASB est marqué. La figure n\'est pas en vraie grandeur.',
polygone([[14, 192], [250, 192], [320, 112], [84, 112]], { fond: C.vert, f: 0.12, c: C.gris, w: 1.2 }) + L(...S, ...O, { w: 4 }) + L(...S, ...A, { c: C.bleu, w: 2.4 }) + L(...S, ...B, { c: C.bleu, w: 2.4 })
+ `<path d="M${S[0] - 19.5} ${S[1] + 30.5} Q${S[0] + 2} ${S[1] + 47} ${S[0] + 23.8} ${S[1] + 27}" fill="none" stroke="${C.rouge}" stroke-width="2.2"/>` + point(A, C.bleu) + point(B, C.bleu) + point(S) + point(O)
+ T(S[0], S[1] - 9, 'S') + T(O[0] + 13, O[1] + 14, 'O') + T(A[0] - 4, A[1] + 17, 'A') + T(B[0] + 14, B[1] + 5, 'B', { h: 1 }));
};
const MIROIR = () => fig('Miroir plan vu par la tranche : un trait vertical. La lampe M est à gauche. Son reflet M′ est à droite, sur la perpendiculaire au miroir passant par M, à la même distance du miroir. H est le point du miroir sur cette perpendiculaire.',
L(160, 14, 160, 136, { c: C.bleu, w: 4 }) + L(50, 80, 270, 80, { c: C.gris, w: 1.8, d: '6 4' }) + ligne([[160, 68], [172, 68], [172, 80]], { w: 1.5 }) + [105, 215].map((x) => L(x - 5, 88, x + 1, 72, { w: 1.8 }) + L(x, 88, x + 6, 72, { w: 1.8 })).join('')
+ point([50, 80], C.orange) + point([270, 80], C.orange) + point([160, 80]) + T(50, 66, 'M') + T(272, 66, 'M′') + T(150, 97, 'H') + T(160, 154, 'miroir', { c: C.bleu, t: 13 }));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TG2: (q, o) => fautes(q, o),
familles_TG2() {
return {
1: [
() => {
const nm = (x) => MNP[x[0]] + MNP[x[1]], d = pick(PAIRES), u = vec(d), autres = PAIRES.filter((x) => x !== d), loin = rnd(0, 1);
const bon = pick(autres.filter((x) => dot(u, vec(x)) === 0 && x.some((k) => d.includes(k)) === !loin)), faux = cherche(() => tire(autres.filter((x) => dot(u, vec(x))), 3), (l) => l.some((x) => !colin(u, vec(x))) && l.some((x) => x.some((k) => d.includes(k))));
return qcm({
title: 'Droites orthogonales dans un cube', skill: 'Reconnaître deux droites orthogonales sur une figure de l\'espace',
statement: `$${MNP}$ est un cube.${cube(MNP, `La droite (${nm(d)}) est tracée.`, trace(...d, C.bleu))}Laquelle de ces droites est **orthogonale** à la droite $(${nm(d)})$ ?`,
bon: `La droite $(${nm(bon)})$`, faux: faux.map((x) => [`La droite $(${nm(x)})$`, colin(u, vec(x)) ? 'Cette droite a la même direction que la droite tracée : elles sont parallèles, l\'angle de leurs directions est nul.' : `Dans le repère du cube, l'arête étant l'unité, un vecteur directeur est $${V(vec(x))}$ pour cette droite et $${V(u)}$ pour la droite tracée. Leur produit scalaire est-il nul ?`]),
hint1: 'Deux droites orthogonales ne se coupent pas forcément : compare leurs **directions**.', hint2: `Choisis un repère porté par trois arêtes, par exemple $(M ; ${F('MN')}, ${F('MQ')}, ${F('MR')})$, et lis un vecteur directeur de chaque droite.`,
solution: `Dans le repère $(M ; ${F('MN')}, ${F('MQ')}, ${F('MR')})$ : $${F(nm(d))}${V(u)}$ et $${F(nm(bon))}${V(vec(bon))}$.\n\nLeur produit scalaire est $${detail(u, vec(bon))} = 0$ : les droites $(${nm(d)})$ et $(${nm(bon)})$ sont orthogonales${loin ? ', même si elles ne se coupent pas à un sommet du cube' : `. Elles se coupent en $${MNP[d.find((k) => bon.includes(k))]}$`}.`
});
},
() => {
const k = rnd(0, 2), { n, w } = cherche(() => { const v = reduit(alea(k ? 5 : 3)); return { n: v, w: k ? alea(6) : mul(pick([-3, -2, 2, 3]), v) }; }, (x) => (k === 0 ? true : k === 1 ? dot(x.n, x.w) === 0 : !colin(x.n, x.w) && dot(x.n, x.w) !== 0 && Math.abs(dot(x.n, x.w)) < 5)), d = rnd(-9, 9, [0]);
const X = ['Il est normal au plan', 'Il dirige une droite du plan', 'Ni l\'un ni l\'autre'], p = dot(n, w), i = n.findIndex((x) => x);
return qcm({
title: 'Vecteur normal ou vecteur du plan ?', skill: 'Distinguer un vecteur normal d\'un vecteur directeur du plan',
statement: `Soit $\\mathcal{P}$ le plan d'équation $${PL(n, d)}$. Que peut-on dire du vecteur $\\vec{w}${V(w)}$ ?`, bon: X[k],
faux: [[X[0], 'Un vecteur normal a des coordonnées proportionnelles aux coefficients de $x$, $y$ et $z$. Vérifie les trois rapports, avec les signes.'], [X[1], 'Un vecteur qui dirige une droite du plan est orthogonal au vecteur normal. Calcule ce produit scalaire.'], [X[2], 'Refais les deux tests avec le vecteur normal $\\vec{n}$ : $\\vec{w}$ lui est-il colinéaire ? Lui est-il orthogonal ?']].filter((_, j) => j !== k),
hint1: 'Lis d\'abord un vecteur normal $\\vec{n}$ sur l\'équation.', hint2: `Avec $\\vec{n}${V(n)}$, deux tests : $\\vec{w}$ est-il colinéaire à $\\vec{n}$ ? Que vaut $\\vec{w} \\cdot \\vec{n}$ ?`,
solution: `Un vecteur normal est $\\vec{n}${V(n)}$.\n\n${k === 0 ? `$\\vec{w} = ${somme([[w[i] / n[i], '\\vec{n}']])}$ : $\\vec{w}$ est colinéaire à $\\vec{n}$, il est donc **normal** au plan.` : `$\\vec{w} \\cdot \\vec{n} = ${detail(w, n)} = ${p}$. ${k === 1 ? '$\\vec{w}$ est orthogonal à $\\vec{n}$ : il **dirige une droite du plan**.' : 'Ce nombre n\'est pas nul : $\\vec{w}$ n\'est pas une direction du plan. Ses coordonnées ne sont pas proportionnelles à celles de $\\vec{n}$ : il n\'est pas normal non plus.'}`}`
});
},
() => {
const [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y && x * y % 2 === 0), z = pick([60, 120, 60, 120, 30, 150]), r = z === 30 || z === 150, s = z > 90 ? -1 : 1, p = s * a * b * (r ? 3 : 1) / 2, N = r ? `${b}\\sqrt{3}` : `${b}`, cosz = `${s < 0 ? '-' : ''}\\dfrac{${r ? '\\sqrt{3}' : 1}}{2}`, commun = { title: 'Produit scalaire et angle de deux vecteurs', skill: 'Utiliser la définition du produit scalaire' };
if (rnd(0, 1)) return exo({
...commun, statement: `Deux vecteurs $\\vec{u}$ et $\\vec{v}$ de l'espace ont pour normes $\\|\\vec{u}\\| = ${a}$ et $\\|\\vec{v}\\| = ${N}$. Leur angle mesure $${z}^\\circ$. Calculer $\\vec{u} \\cdot \\vec{v}$.`, answer: String(p),
hint1: 'Quelle formule relie un produit scalaire, deux normes et un angle ?', hint2: `$\\cos(${z}^\\circ) = ${cosz}$.`, solution: `Le produit scalaire est le produit des deux normes et du cosinus de l'angle :\n$$\\vec{u} \\cdot \\vec{v} = ${a} \\times ${N} \\times \\left(${cosz}\\right) = ${p}$$`,
fautes: [{ a: r ? `${a * b}√3` : String(a * b), m: 'C\'est le produit des deux normes. Il faut encore multiplier par le cosinus de l\'angle.' }, { a: String(-p), m: 'Vérifie le cosinus : il est positif pour un angle aigu, négatif pour un angle obtus.' }]
});
return exo({
...commun, statement: `Deux vecteurs $\\vec{u}$ et $\\vec{v}$ de l'espace vérifient $\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${N}$ et $\\vec{u} \\cdot \\vec{v} = ${p}$. Quelle est la mesure de leur angle, en degrés ?`, answer: String(z),
hint1: 'Isole le cosinus dans la définition du produit scalaire.', hint2: 'Divise le produit scalaire par le produit des deux normes, puis simplifie la fraction.', solution: `On isole le cosinus dans la définition du produit scalaire : $\\cos(\\widehat{\\vec{u}, \\vec{v}}) = \\dfrac{${p}}{${a} \\times ${N}}$, soit $${cosz}$ après simplification.\n\nL'angle mesure $${z}^\\circ$.`,
fautes: [{ a: String(180 - z), m: 'Regarde le signe du produit scalaire : l\'angle est-il aigu ou obtus ?' }, { a: String(r ? z === 30 ? 60 : 120 : z === 60 ? 30 : 150), m: 'As-tu confondu avec le sinus ? Cherche l\'angle dont le **cosinus** a cette valeur.' }, { a: r ? `${s < 0 ? '-' : ''}√3/2` : rep(s, 2), m: 'On demande l\'angle, en degrés, et non son cosinus.' }]
});
},
() => {
const i = rnd(0, 2), [j, k] = [0, 1, 2].filter((x) => x !== i), seule = rnd(0, 1), ax = (x) => `$(O${XYZ[x]})$`, coor = (a, b) => `$(${`O${XYZ[a]}${XYZ[b]}`})$`, n = [0, 0, 0], d = cherche(() => { n[i] = seule ? rnd(1, 5) : 0; n[j] = seule ? 0 : rnd(-7, 7, [0]); n[k] = seule ? 0 : rnd(-7, 7, [0]); return rnd(-12, 12, [0]); }, (x) => (seule ? true : G.gcd(G.gcd(n[j], n[k]), x) === 1 && n[j] !== n[k]));
const DROITE = 'Dans l\'espace, une seule équation de ce type décrit un plan. Une droite se décrit avec un paramètre.', NOR = `Lis un vecteur normal : c'est lui qui est orthogonal au plan. Est-il dirigé comme cet axe ?`;
return qcm({
title: 'Un plan et les axes du repère', skill: 'Reconnaître un plan donné par une équation cartésienne',
statement: `Dans l'espace muni d'un repère orthonormé d'origine $O$, on considère les points $M(x ; y ; z)$ tels que $${PL(n, d)}$. Quel ensemble forment-ils ?`,
bon: seule ? `Un plan orthogonal à l'axe ${ax(i)}` : `Un plan parallèle à l'axe ${ax(i)}`,
faux: melange(seule ? [[`Un plan parallèle à l'axe ${ax(i)}`, `Le vecteur normal lu sur l'équation est dirigé comme cet axe. Que peut-on dire alors du plan et de l'axe ?`], [`Un plan orthogonal à l'axe ${ax(pick([j, k]))}`, NOR], [`Une droite du plan ${coor(...[i, j].sort())}`, DROITE], [`Un seul point de l'axe ${ax(i)}`, `Seule l'une des coordonnées est imposée. Les deux autres peuvent prendre toutes les valeurs.`]]
: [[`Une droite du plan ${coor(j, k)}`, DROITE], [`Un plan orthogonal à l'axe ${ax(i)}`, NOR], [`Un plan parallèle à l'axe ${ax(pick([j, k]))}`, 'Un vecteur directeur de cet axe a deux coordonnées nulles. Calcule son produit scalaire avec le vecteur normal du plan.'], [`Une droite parallèle à l'axe ${ax(i)}`, DROITE]]),
hint1: 'Une équation de la forme $ax + by + cz + d = 0$ est toujours celle d\'un plan, même si certains coefficients sont nuls.', hint2: `Un vecteur normal a pour coordonnées $${V(n)}$. Compare-le avec un vecteur directeur de chaque axe.`,
solution: `C'est l'équation d'un plan, de vecteur normal $\\vec{n}${V(n)}$.\n\n` + (seule ? `$\\vec{n}$ est colinéaire au vecteur directeur de l'axe ${ax(i)} : le plan est **orthogonal à l'axe** ${ax(i)}.` : `La variable $${XYZ[i]}$ est absente : $\\vec{n}$ est orthogonal au vecteur directeur de l'axe ${ax(i)}, donc le plan est **parallèle à l'axe** ${ax(i)}.`)
});
}
],
2: [
() => {
const { n, d, k } = cherche(() => ({ n: alea(4, 0), d: rnd(-7, 7, [0]), k: pick([-3, -2, 2, 3]) }), (x) => new Set(x.n.map(Math.abs)).size > 1 && egal(reduit(x.n), x.n)), i = rnd(0, 2), kn = mul(k, n);
return qcm({
title: 'Deux équations d\'un même plan', skill: 'Reconnaître un plan donné par une équation cartésienne',
statement: `Le plan $\\mathcal{P}$ a pour équation $${PL(n, d)}$. Quelle autre équation est aussi celle de $\\mathcal{P}$ ?`, bon: `$${PL(kn, k * d)}$`,
faux: melange([[`$${PL(kn, d)}$`, 'La constante n\'a pas été multipliée comme les autres nombres. Cette équation est celle d\'un plan parallèle, mais distinct.'], [`$${PL(kn, -k * d)}$`, 'Vérifie la constante, signe compris : elle doit être multipliée par le même nombre que les coefficients.'],
[`$${PL(kn.map((x, j) => (j === i ? -x : x)), k * d)}$`, 'Vérifie les signes : par quel nombre chaque coefficient a-t-il été multiplié ? Ce doit être toujours le même.'], [`$${PL(n.map((x) => x + k), d + k || 1)}$`, 'Ajouter un même nombre partout change le plan. On peut seulement **multiplier** toute l\'équation par un nombre non nul.']]),
hint1: 'Que peut-on faire à une équation du type « … $= 0$ » sans changer ses solutions ?', hint2: 'Pour chaque proposition, cherche le nombre qui multiplie chaque coefficient, puis la constante.',
solution: `Si l'on multiplie les deux membres par $${k}$, les solutions ne changent pas : $${PL(n, d)}$ équivaut à $${PL(kn, k * d)}$.\n\nCes deux équations sont donc celles du même plan.`
});
},
() => {
const { A, u, v, n } = cherche(() => { const [a, b] = [alea(3), alea(3)]; return { A: alea(4, 1), u: a, v: b, n: reduit(croix(a, b)) }; }, (x) => !colin(x.u, x.v) && nuls(x.n) < 2 && Math.max(...x.n.map(Math.abs)) < 6);
const seul = (a, b) => cherche(() => alea(4), (w) => dot(w, a) === 0 && dot(w, b) !== 0), f1 = seul(u, v), f2 = seul(v, u), f3 = cherche(() => mul(1, n).map((x, i) => (i === rnd(0, 2) ? -x : x) + pick([0, 0, 1])), (w) => dot(w, u) && dot(w, v) && nuls(w) < 3);
return qcm({
title: 'Vecteur normal à un plan défini par trois points', skill: 'Vérifier qu\'un vecteur est normal à un plan',
statement: `Dans un repère orthonormé, on donne $A${V(A)}$, $B${V(som(A, u))}$ et $C${V(som(A, v))}$. Quel vecteur est **normal** au plan $(ABC)$ ?`, bon: `$${V(n)}$`,
faux: [[`$${V(f1)}$`, `Ce vecteur est orthogonal à $${F('AB')}$, mais son produit scalaire avec $${F('AC')}$ vaut $${dot(f1, v)}$. Il faut l'orthogonalité avec les deux.`], [`$${V(f2)}$`, `Ce vecteur est orthogonal à $${F('AC')}$, mais son produit scalaire avec $${F('AB')}$ vaut $${dot(f2, u)}$. Il faut l'orthogonalité avec les deux.`], [`$${V(f3)}$`, `Le produit scalaire de ce vecteur avec $${F('AB')}$ vaut $${dot(f3, u)}$ : il n'est pas orthogonal au plan.`]],
hint1: 'Calcule deux vecteurs du plan qui ne sont pas colinéaires.', hint2: `$${F('AB')}${V(u)}$ et $${F('AC')}${V(v)}$. Teste chaque proposition avec **les deux** vecteurs.`,
solution: `$${F('AB')}${V(u)}$ et $${F('AC')}${V(v)}$ ne sont pas colinéaires.\n\nAvec $\\vec{n}${V(n)}$ :\n\n- $\\vec{n} \\cdot ${F('AB')} = ${detail(n, u)} = 0$ ;\n- $\\vec{n} \\cdot ${F('AC')} = ${detail(n, v)} = 0$.\n\n$\\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan : il est normal à $(ABC)$.`
});
},
() => {
const t = rnd(0, 5), g = t >> 1, or = t % 2, [a, b, A, B] = cherche(() => [alea(5), alea(5), alea(6, 0), alea(6, 0)], (l) => l[0][2] !== l[2][2] && l[1][2] !== l[3][1] && l.every((x, i) => l.every((y, j) => i >= j || !colin(x, y)))), [d, e] = [A[2], B[1]];
const nul = (x, y) => `Le produit scalaire de $${V(x)}$ et $${V(y)}$ est-il nul\u202f?`, col = (x, y) => `Les vecteurs $${V(x)}$ et $${V(y)}$ sont-ils colinéaires\u202f?`;
const [sujet, but, fa, fb] = [
[`la droite $\\Delta$ : $${cas(A, a)}$ $(t \\in \\mathbb{R})$ et le plan $\\mathcal{P}$ : $${PL(b, e)}$`, ['si $\\Delta$ est **parallèle** à $\\mathcal{P}$', 'si $\\Delta$ est **orthogonale** à $\\mathcal{P}$'], A, b],
[`les plans $\\mathcal{P}$ : $${PL(a, d)}$ et $\\mathcal{Q}$ : $${PL(b, e)}$`, ['si $\\mathcal{P}$ et $\\mathcal{Q}$ sont **perpendiculaires**', 'si $\\mathcal{P}$ et $\\mathcal{Q}$ sont **parallèles**'], [a[0], a[1], d], [b[0], b[1], e]],
[`les droites $\\Delta$ : $${cas(A, a)}$ $(t \\in \\mathbb{R})$ et $\\Delta'$ : $${cas(B, b, 's')}$ $(s \\in \\mathbb{R})$`, ['si $\\Delta$ et $\\Delta\'$ sont **orthogonales**', 'si $\\Delta$ et $\\Delta\'$ sont **parallèles**'], A, B]][g];
const lecture = g === 1 ? 'Les constantes des équations ne font pas partie des vecteurs normaux. Lis les coefficients de $x$, $y$ et $z$.' : 'Dans une représentation paramétrique, les constantes donnent un **point** de la droite. La direction se lit devant le paramètre.';
const autre = g === 0 ? 'Le vecteur normal n\'est pas une direction du plan. Fais un dessin : comment sont placés $\\vec{u}$ et $\\vec{n}$ dans la situation demandée ?' : 'Imagine la situation demandée : les deux vecteurs ont-ils la même direction, ou font-ils un angle droit ?';
return qcm({
title: 'Quel test répond à la question ?', skill: 'Choisir entre produit scalaire nul et colinéarité',
statement: `Dans un repère orthonormé, on considère ${sujet}. On veut savoir ${but[or]}. Quel test répond à cette question ?`, bon: or ? col(a, b) : nul(a, b),
faux: [[or ? nul(a, b) : col(a, b), autre], [nul(fa, fb), lecture], [col(fa, fb), lecture]],
hint1: ['Une droite donne un vecteur directeur, un plan donne un vecteur **normal**.', 'Une équation de plan donne un vecteur **normal** à ce plan.', 'Une représentation paramétrique donne un vecteur directeur.'][g], hint2: 'Fais un schéma avec les deux vecteurs dans la situation demandée. Ont-ils la même direction, ou sont-ils orthogonaux ?',
solution: [`$\\vec{u}${V(a)}$ dirige $\\Delta$ et $\\vec{n}${V(b)}$ est normal à $\\mathcal{P}$.\n\n${or ? '$\\Delta$ est orthogonale au plan quand $\\vec{u}$ a la même direction que $\\vec{n}$ : on teste la **colinéarité**.' : '$\\Delta$ est parallèle au plan quand $\\vec{u}$ est une direction du plan, donc orthogonal à $\\vec{n}$ : on teste si le **produit scalaire** est nul.'}`,
`$${V(a)}$ est normal à $\\mathcal{P}$ et $${V(b)}$ est normal à $\\mathcal{Q}$.\n\n${or ? 'Les plans sont parallèles quand leurs vecteurs normaux sont **colinéaires**.' : 'Les plans sont perpendiculaires quand leurs vecteurs normaux sont orthogonaux : on teste si le **produit scalaire** est nul.'}`,
`$${V(a)}$ dirige $\\Delta$ et $${V(b)}$ dirige $\\Delta'$.\n\n${or ? 'Les droites sont parallèles quand ces vecteurs sont **colinéaires**.' : 'Les droites sont orthogonales quand ces vecteurs sont orthogonaux : on teste si le **produit scalaire** est nul. Peu importe qu\'elles se coupent ou non.'}`][g]
});
},
() => {
const l = cherche(() => tire(IDEES, 4), (x) => new Set(x.map((y) => y[0])).size === 4 && x.some((y) => y[2]) && x.some((y) => !y[2]));
return multi({ titre: 'Orthogonalité : démêler le vrai du faux', competence: 'Raisonner sur l\'orthogonalité dans l\'espace', sujet: 'Voici des affirmations sur les droites et les plans de l\'espace.', propositions: l.map(([, t, v, p]) => ({ t, v, p })), indice: 'Teste chaque affirmation dans une salle de classe : le sol, les murs, les arêtes entre les murs.', indice2: 'Un seul contre-exemple suffit pour rejeter une affirmation. Un cube en fournit beaucoup.' });
}
],
3: [
() => {
const x = cherche(() => { const h = rnd(8, 20), A = [rnd(-9, 9), rnd(-9, 9), 0], B = [rnd(-9, 9), rnd(-9, 9), 0], S = [0, 0, h], sa = som(A, S, -1), sb = som(B, S, -1), c = dot(sa, sb) / Math.sqrt(carre(sa) * carre(sb)); return { h, A, B, sa, sb, c, z: Math.acos(c) * 180 / Math.PI }; },
({ A, B, z, h }) => nuls(A) === 1 && nuls(B) === 1 && carre(A) > 24 && carre(B) > 24 && dot(A, B) < 0 && !colin(A, B) && z > 25 && z < 88 && Math.abs(z % 1 - 0.5) > 0.1 && carre(A) !== carre(B) && h * h + dot(A, B) > 0), { h, A, B, sa, sb, c, z } = x, p = dot(sa, sb), sol = Math.acos(dot(A, B) / Math.sqrt(carre(A) * carre(B))) * 180 / Math.PI;
return exo({
title: 'Angle entre deux câbles', skill: 'Calculer un angle avec le produit scalaire',
statement: `Un mât vertical $[OS]$ est tenu par deux câbles, fixés au sol en $A$ et en $B$.${HAUBANS()}Dans un repère orthonormé d'origine $O$, l'unité étant le mètre : $S(0 ; 0 ; ${h})$, $A${V(A)}$ et $B${V(B)}$. Calculer l'angle $\\widehat{ASB}$ entre les deux câbles, en degrés, arrondi à l'unité.`, answer: String(Math.round(z)),
hint1: 'L\'angle a pour sommet $S$ : quels sont les deux vecteurs à utiliser ?', hint2: `$${F('SA')}${V(sa)}$ et $${F('SB')}${V(sb)}$. Calcule leur produit scalaire et leurs normes, puis le cosinus.`,
solution: `Les vecteurs issus de $S$ sont $${F('SA')}${V(sa)}$ et $${F('SB')}${V(sb)}$.\n\n$${F('SA')} \\cdot ${F('SB')} = ${detail(sa, sb)} = ${p}$.\n\n$SA = \\sqrt{${carre(sa)}}$ et $SB = \\sqrt{${carre(sb)}}$, donc :\n$$\\cos\\widehat{ASB} = \\dfrac{${p}}{\\sqrt{${carre(sa)}} \\times \\sqrt{${carre(sb)}}}$$\n\nCe cosinus vaut environ $${c.toFixed(3).replace('.', '{,}')}$.\n\nÀ la calculatrice, l'angle entre les câbles mesure environ $${Math.round(z)}^\\circ$.`,
fautes: [{ a: String(Math.round(180 - z)), m: 'As-tu utilisé un vecteur qui part de $S$ et l\'autre qui y arrive ? Les deux vecteurs doivent partir du sommet de l\'angle.' }, { a: String(Math.round(sol)), m: 'C\'est l\'angle $\\widehat{AOB}$, mesuré au pied du mât. L\'angle demandé a pour sommet $S$.' }, { a: [rep(Math.round(c * 100) / 100), rep(Math.round(c * 1000) / 1000)], m: 'C\'est le cosinus de l\'angle. Utilise la touche $\\arccos$ pour obtenir l\'angle.' }, { a: ['1', rep(Math.round(z * Math.PI / 18) / 10), rep(Math.round(z * Math.PI / 1.8) / 100)], m: 'Ta calculatrice est sans doute réglée en radians. On demande l\'angle en degrés.' }]
});
},
() => ordre({ titre: 'Démonstration du cours à reconstituer', competence: 'Rédiger une démonstration sur l\'orthogonalité', indice: 'Commence par l\'étape qui n\'utilise que l\'énoncé. Puis cherche, dans chaque étape, le mot qui renvoie à la précédente.', redaction: true, ...pick(PREUVES)() }),
() => {
const { u, v, n } = cherche(() => { const a = alea(3), b = alea(3); return { u: a, v: b, n: mul(pick([-2, -1, 1, 2]), reduit(croix(a, b))) }; }, (x) => !colin(x.u, x.v) && n0(x.n) && x.u[0] * x.v[1] - x.u[1] * x.v[0] && Math.max(...x.n.map(Math.abs)) < 9 && Math.abs(x.n[0]) !== Math.abs(x.n[1]) && nuls(x.u) + nuls(x.v) < 2), [a, b, c] = n, e = (w) => `${somme([[w[0], 'a'], [w[1], 'b'], [w[2] * c, '']])} = 0`;
return exo({
title: 'Compléter un vecteur normal', skill: 'Trouver un vecteur orthogonal à deux vecteurs non colinéaires',
statement: `Un plan $\\mathcal{P}$ est dirigé par $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$. Le vecteur $\\vec{n}(a ; b ; ${c})$ est normal à $\\mathcal{P}$. Déterminer $a$ et $b$.\n\n*Écrire (a ; b), par exemple (4 ; -7).*`, answer: `(${a};${b})`,
hint1: 'Traduis par deux égalités le fait que $\\vec{n}$ est orthogonal à $\\vec{u}$ et à $\\vec{v}$.', hint2: `Résous le système formé par $${e(u)}$ et $${e(v)}$.`,
solution: `$\\vec{n} \\cdot \\vec{u} = 0$ et $\\vec{n} \\cdot \\vec{v} = 0$ donnent :\n$$\\begin{cases} ${e(u)} \\\\ ${e(v)} \\end{cases}$$\n\nPar combinaison ou substitution, on obtient $a = ${a}$ et $b = ${b}$.\n\nOn contrôle : $${detail(n, u)} = 0$ et $${detail(n, v)} = 0$. Le vecteur est $\\vec{n}${V(n)}$.`,
fautes: [{ a: `(${b};${a})`, m: 'Remplace $a$ et $b$ par tes deux nombres, dans l\'ordre demandé : $\\vec{n} \\cdot \\vec{u}$ et $\\vec{n} \\cdot \\vec{v}$ sont-ils nuls tous les deux ?' }, { a: `(${-a};${-b})`, m: `Vérifie les signes : la troisième coordonnée de $\\vec{n}$ est $${c}$. Avec tes valeurs, $\\vec{n} \\cdot \\vec{u}$ et $\\vec{n} \\cdot \\vec{v}$ sont-ils nuls tous les deux ?` }, { a: [`(${-a};${b})`, `(${a};${-b})`], m: 'Recalcule $\\vec{n} \\cdot \\vec{u}$ et $\\vec{n} \\cdot \\vec{v}$ avec tes deux nombres : les deux doivent être nuls.' }]
});
}
],
4: [
() => {
const x = cherche(() => { const u = [rnd(-5, 5, [0]), rnd(-5, 5, [0]), rnd(-1, 1)], t = rnd(3, 12), w = croix(u, alea(2)), H = [rnd(-20, 20), rnd(-20, 20), rnd(20, 45)]; return { u, t, w, H, A: som(H, u, -t), M: som(H, w) }; },
({ u, w, H, A, M, t }) => carre(u) > 8 && carre(w) > 20 && carre(w) < 260 && w[2] < 0 && M[2] > 4 && M[2] < 32 && A[2] > 12 && H[2] + t * u[2] > 12 && A.concat(M).every((k) => k && Math.abs(k) < 70)), { u, t, A, M } = x, D = som(A, M, -1), k = dot(D, u), c = carre(u), fx = -D[0] / u[0], fz = u[2] ? -D[2] / u[2] : 0;
return exo({
title: 'Un drone au plus près d\'une antenne', skill: 'Utiliser un projeté orthogonal sur une droite',
statement: `À l'instant $t$, en secondes, un drone est au point $P(t)$ de coordonnées $${cas(A, u)}$ dans un repère orthonormé dont l'unité est le mètre. Le sommet d'une antenne est le point $M${V(M)}$. À quel instant $t$ le drone est-il **le plus proche** de $M$ ?`, answer: String(t),
hint1: 'Le point d\'une droite le plus proche de $M$ est le projeté orthogonal de $M$ sur cette droite.', hint2: `Le vecteur $${F('MP(t)')}$ a pour coordonnées $(${D.map((a, i) => lin(a, u[i])).join(' ; ')})$. Il doit être orthogonal à la trajectoire.`,
solution: `La trajectoire est dirigée par $\\vec{u}${V(u)}$. Le drone est au plus près de $M$ quand $${F('MP(t)')} \\cdot \\vec{u} = 0$.\n\n$${F('MP(t)')}$ a pour coordonnées $(${D.map((a, i) => lin(a, u[i])).join(' ; ')})$, donc :\n$$${F('MP(t)')} \\cdot \\vec{u} = ${somme([[k, ''], [c, 't']])}$$\n\nCe produit est nul pour $t = ${t}$. Le drone est au plus près de l'antenne au bout de $${t}$ secondes.`,
fautes: [...(fx > 0 && fx !== t ? [{ a: rep(...quot(fx)), m: 'À cet instant, le drone et $M$ ont la même abscisse. Ce n\'est pas là que la distance est la plus petite : pense aux trois coordonnées.' }] : []), ...(fz > 0 && fz !== t && fz !== fx ? [{ a: rep(...quot(fz)), m: 'À cet instant, le drone et $M$ sont à la même altitude. La distance dépend aussi des deux autres coordonnées.' }] : []),
{ a: String(Math.abs(k)), m: 'Il reste une division : dans le produit scalaire, $t$ est multiplié par la somme des carrés des coordonnées du vecteur directeur.' }, { a: String(-t), m: 'Vérifie les signes quand tu isoles $t$ : ici, $t$ est une durée.' }]
});
},
() => {
const [e1, e2, e3] = cherche(() => melange([[1, 2, 2], [2, 1, -2], [2, -2, 1]]).map((v) => mul(pick([-1, 1]), v)), () => true), [a, b, h] = cherche(() => [rnd(1, 3), rnd(1, 3), rnd(1, 4)], (l) => l[0] * l[1] < 7), [p, q] = [pick([-1, 0, 1, 1]), pick([-1, 1])], A = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], B = som(A, e1, a), D = som(A, e2, b), S = som(som(som(A, e1, p), e2, q), e3, h), H = som(S, e3, -h), aire = 9 * a * b / 2, v = aire * h, d = -dot(e3, A), k = dot(e3, S) + d, sA = Math.sqrt(carre(som(S, A, -1)));
return exo({
title: 'Volume d\'un tétraèdre', skill: 'Utiliser une distance à un plan pour calculer un volume',
statement: `Dans un repère orthonormé, on donne $A${V(A)}$, $B${V(B)}$, $C${V(D)}$ et $S${V(S)}$. Le triangle $ABC$ est rectangle en $A$ et le plan $(ABC)$ a pour équation $${PL(e3, d)}$. Calculer le volume du tétraèdre $SABC$, en unités de volume.`, answer: rep(...quot(v)),
hint1: 'Prends $ABC$ pour base. À quelle distance la hauteur correspondante est-elle égale ?', hint2: `Un vecteur normal au plan est $\\vec{n}${V(e3)}$ : la hauteur issue de $S$ est dirigée par $\\vec{n}$. Cherche son point commun $H$ avec le plan.`,
solution: `**Base.** $AB = \\sqrt{${carre(mul(a, e1))}} = ${3 * a}$ et $AC = \\sqrt{${carre(mul(b, e2))}} = ${3 * b}$. L'aire de $ABC$ est $\\dfrac{${3 * a} \\times ${3 * b}}{2} = ${fr(...quot(aire))}$.\n\n**Hauteur.** La droite passant par $S$ et dirigée par $\\vec{n}${V(e3)}$ a pour représentation $${cas(S, e3)}$ $(t \\in \\mathbb{R})$. On remplace dans l'équation du plan : $${somme([[k, ''], [9, 't']])} = 0$, donc $t = ${-h}$ et $H${V(H)}$. Ainsi, $SH = ${h} \\times \\|\\vec{n}\\| = ${h} \\times 3 = ${3 * h}$.\n\n**Volume.** $V = \\dfrac{1}{3} \\times ${fr(...quot(aire))} \\times ${3 * h} = ${fr(...quot(v))}$.`,
fautes: [{ a: rep(...quot(3 * v)), m: 'Deux points à vérifier : le tiers dans la formule du volume, et la hauteur. C\'est la **longueur** $SH$, pas le nombre obtenu en remplaçant les coordonnées de $S$ dans l\'équation.' }, { a: rep(...quot(2 * v)), m: 'As-tu oublié de diviser par $2$ l\'aire du triangle rectangle ?' }, { a: rep(...quot(6 * v)), m: 'Il manque deux divisions : l\'aire du triangle, puis le volume du tétraèdre.' },
...(Number.isInteger(sA) && sA !== 3 * h ? [{ a: rep(...quot(aire * sA / 3)), m: 'As-tu pris $SA$ pour hauteur ? La hauteur est la distance de $S$ au plan de la base, plus courte que $SA$.' }] : [])]
});
},
() => {
const { n, k, H } = cherche(() => ({ n: reduit(alea(3)), k: rnd(-3, 3, [0]), H: alea(5) }), (x) => nuls(x.n) < 2 && carre(x.n) < 15), M = som(H, n, -k), R = som(H, n, k), d = -dot(n, H), c = carre(n);
return exo({
title: 'Le reflet d\'une lampe', skill: 'Trouver le symétrique d\'un point par rapport à un plan',
statement: `Un miroir est dans le plan $\\mathcal{P}$ : $${PL(n, d)}$, dans un repère orthonormé. Une lampe est au point $M${V(M)}$. Son reflet semble placé en $M'$, **symétrique** de $M$ par rapport à $\\mathcal{P}$.${MIROIR()}Déterminer les coordonnées de $M'$.${TRIPLET}`, answer: R3(R),
hint1: 'Que représente le point $H$ de la figure pour le point $M$ ? Et pour le segment $[MM\']$ ?', hint2: `La droite $(MM')$ est dirigée par $\\vec{n}${V(n)}$. Trouve le paramètre de $H$ : celui de $M'$ est le double.`,
solution: `La droite $(MM')$ passe par $M$ et est dirigée par $\\vec{n}${V(n)}$ : $${cas(M, n)}$ $(t \\in \\mathbb{R})$.\n\nElle coupe le miroir quand $${somme([[-k * c, ''], [c, 't']])} = 0$, soit $t = ${k}$ : c'est le projeté orthogonal $H${V(H)}$.\n\n$H$ est le milieu de $[MM']$, donc $${F('MM\'')} = 2${F('MH')}$ : $M'$ correspond à $t = ${2 * k}$. Le reflet est en $M'${V(R)}$.`,
fautes: [{ a: R3(H), m: 'C\'est le point $H$, projeté orthogonal de $M$ sur le miroir. Le reflet est de l\'autre côté du miroir.' }, { a: R3(som(M, n, -k)), m: 'Vérifie le signe du paramètre : ce point est du même côté du miroir que la lampe.' }, { a: R3(som(M, n, -2 * k)), m: 'Vérifie le signe du paramètre : ton point s\'éloigne du miroir au lieu de le traverser.' }, { a: R3(som(H, M, -1)), m: `Ce sont les coordonnées du vecteur $${F('MH')}$. Il faut les ajouter à celles de $H$ pour arriver au reflet.` }, { a: R3(mul(2, som(H, M, -1))), m: `Ce sont les coordonnées du vecteur $${F('MM\'')}$. Pour le point $M'$, ajoute celles de $M$.` }]
});
},
() => {
const x = cherche(() => { const m = alea(3), I = alea(4), u = alea(3), N = som(I, croix(m, alea(1))), t = rnd(-4, 4, [0]); return { m, I, u, N, t, A: som(I, m, -1), B: som(I, m), E: som(N, u, -t) }; }, ({ m, I, u, N, E }) => dot(m, u) && !egal(N, I) && !egal(N, E) && nuls(m) < 2 && N.concat(E).every((k) => Math.abs(k) < 13) && !egal(reduit(m), mul(-1, m))), { m, I, u, N, t, A, B, E } = x, s = m.find((k) => k) < 0 ? -1 : 1, n = mul(s, reduit(m)), d = -dot(n, I);
return exo({
title: 'À égale distance de deux balises', skill: 'Utiliser un plan médiateur dans un problème',
statement: `Un capteur se déplace sur un rail droit, représenté par $${cas(E, u)}$ $(t \\in \\mathbb{R})$ dans un repère orthonormé. Deux balises sont en $A${V(A)}$ et $B${V(B)}$. En quel point $N$ du rail le capteur est-il **à égale distance** des deux balises ?${TRIPLET}`, answer: R3(N),
hint1: 'Quel ensemble forment tous les points de l\'espace à égale distance de $A$ et de $B$ ?', hint2: `Le milieu de $[AB]$ est $I${V(I)}$, et $${F('AB')}${V(mul(2, m))}$. Écris l'équation du plan médiateur, puis cherche son point commun avec le rail.`,
solution: `Les points à égale distance de $A$ et de $B$ forment le **plan médiateur** de $[AB]$. Il passe par le milieu $I${V(I)}$ et $${F('AB')}${V(mul(2, m))}$ lui est normal, ou plus simplement $\\vec{n}${V(n)}$. Son équation est $${PL(n, d)}$.\n\nOn remplace $x$, $y$, $z$ par leurs expressions en $t$ : $${somme([[dot(n, E) + d, ''], [dot(n, u), 't']])} = 0$, donc $t = ${t}$.\n\nLe point cherché est $N${V(N)}$. On contrôle : $NA^2 = ${carre(som(A, N, -1))}$ et $NB^2 = ${carre(som(B, N, -1))}$.`,
fautes: [{ a: R3(I), m: 'C\'est le milieu de $[AB]$ : il est à égale distance des balises, mais est-il sur le rail ? Cherche un point du plan médiateur qui y soit.' }, { a: String(t), m: 'C\'est la valeur du paramètre. Remplace-la dans les trois lignes de la représentation du rail.' }, { a: R3(E), m: 'C\'est le point du rail de paramètre $0$. Compare ses distances à $A$ et à $B$.' }, { a: R3(som(E, u, -t)), m: 'Vérifie le signe de $t$ : calcule les distances de ce point à $A$ et à $B$, elles doivent être égales.' }]
});
},
() => {
const { r, s, b, e } = cherche(() => ({ r: rnd(-3, 7, [0]), s: rnd(-7, 5, [0]), b: rnd(-4, 4, [0]), e: rnd(-7, 7, [0]) }), (x) => x.r > x.s && x.r + x.s && x.r + x.s !== -1 && x.b * x.e === x.r * x.s), a = 1 + r + s, g = rnd(0, 2), k = [rnd(-9, 9, [0]), rnd(-9, 9, [0])], my = `(m ${plus(-a)})`, zz = (c) => `${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}z`, P = `mx + ${my}y ${zz(e)} ${plus(k[0])} = 0`, eq = `m^2 ${somme([[-(r + s), 'm']]).replace(/^-?/, (z) => (z ? '- ' : '+ '))} ${plus(r * s)}`;
return exo({
title: 'Régler un paramètre', skill: 'Traduire une position relative par une équation',
statement: `Dans un repère orthonormé, $m$ est un réel. ${[`On considère les plans $\\mathcal{P}$ : $${P}$ et $\\mathcal{Q}$ : $x + my ${zz(b)} ${plus(k[1])} = 0$. Pour quelles valeurs de $m$ ces plans sont-ils **perpendiculaires** ?`,
                `On considère le plan $\\mathcal{P}$ : $${P}$ et une droite $\\Delta$ dirigée par $\\vec{u}(1 ; m ; ${b})$. Pour quelles valeurs de $m$ la droite $\\Delta$ est-elle **parallèle** au plan $\\mathcal{P}$ ?`,
                `Une droite $\\Delta$ est dirigée par $\\vec{u}(1 ; m ; ${b})$, une droite $\\Delta'$ par $\\vec{v}(m ; m ${plus(-a)} ; ${e})$. Pour quelles valeurs de $m$ ces droites sont-elles **orthogonales** ?`][g]}\n\n*Il y a deux valeurs : écrire la plus grande.*`, answer: String(r),
hint1: ['Deux plans perpendiculaires : que peut-on dire de leurs vecteurs normaux ?', 'Quel lien y a-t-il entre $\\vec{u}$ et un vecteur normal, quand la droite est parallèle au plan ?', 'Traduis l\'orthogonalité des droites avec leurs vecteurs directeurs.'][g], hint2: `Un produit scalaire est nul : $m + m${my} ${plus(b * e)} = 0$. Développe, puis résous l'équation du second degré.`,
solution: `${['Les plans sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux', 'La droite est parallèle au plan si et seulement si $\\vec{u}$ est orthogonal à un vecteur normal au plan', 'Les droites sont orthogonales si et seulement si leurs vecteurs directeurs le sont'][g]} :\n$$1 \\times m + m${my} + ${par(b)} \\times ${par(e)} = 0$$\n\nOn développe : $${eq} = 0$.\n\nLe discriminant est $${(r + s) ** 2} - 4 \\times ${par(r * s)} = ${(r - s) ** 2}$, et les solutions sont $${s}$ et $${r}$. La plus grande est $m = ${r}$.`,
fautes: [{ a: String(s), m: 'Cette valeur est bien une solution. Relis la consigne : laquelle des deux solutions demande-t-on ?' }, { a: [String(-s), String(-r)], m: 'Remplace $m$ par cette valeur dans le produit scalaire : est-il nul ? Vérifie les signes dans la résolution de l\'équation.' }]
});
},
() => {
const k = rnd(0, 4), { n, d } = cherche(() => ({ n: alea(5, 0), d: rnd(-9, 9, [0]) }), (x) => new Set(x.n.map(Math.abs)).size > 1), deux = rnd(0, 1);
const X = ['Les coordonnées du projeté orthogonal de $M$ sur $\\mathcal{P}$', 'Les coordonnées du symétrique de $M$ par rapport à $\\mathcal{P}$', 'La distance du point $M$ au plan $\\mathcal{P}$', 'Un booléen, qui dit si le point $M$ est dans $\\mathcal{P}$', 'La distance de $M$ au point $(' + n.join(' ; ') + ')$'];
const M5 = ['Le projeté orthogonal est obtenu en ajoutant à $M$ un multiple de $\\vec{n}$, pour arriver exactement **dans** le plan. Quel multiple le programme ajoute-t-il, s\'il en ajoute un ?', 'Pour le symétrique, on parcourt **deux fois** le chemin de $M$ au plan. Où ce doublement apparaîtrait-il ?', k === 4 ? 'La distance à un plan dépend de la constante de son équation. Où le programme utilise-t-il cette constante ?' : 'Une distance est un seul nombre positif, obtenu avec une racine carrée. Regarde la dernière ligne.', 'Un booléen vaut `True` ou `False` : il vient d\'une comparaison. Regarde ce que renvoie la dernière ligne.', 'La distance entre deux points utilise des différences de coordonnées. En vois-tu dans la boucle ?'];
const debut = [`n = [${n.join(', ')}]`, 'def f(M):'], boucle = ['    for i in range(3):', '        s = s + n[i] * M[i]', '        c = c + n[i] ** 2'], tete = [`    s = ${d}`, '    c = 0'];
const fin = [['    k = -s / c', '    return [M[i] + k * n[i]', '            for i in range(3)]'], deux ? ['    k = -2 * s / c', '    return [M[i] + k * n[i]', '            for i in range(3)]'] : ['    k = -s / c', '    return [M[i] + 2 * k * n[i]', '            for i in range(3)]'], deux ? ['    k = -s / c', '    return abs(k) * sqrt(c)'] : ['    return abs(s) / sqrt(c)'], ['    return s == 0'], ['    return sqrt(s)']][k];
const lignes = k === 4 ? [...debut, '    s = 0', '    for i in range(3):', '        s = s + (M[i] - n[i]) ** 2', ...fin] : k === 3 ? [...debut, tete[0], ...boucle.slice(0, 2), ...fin] : [...debut, ...tete, ...boucle, ...fin];
return qcm({
title: 'Que renvoie ce programme ?', skill: 'Relier un programme Python à un calcul de géométrie',
statement: `$\\mathcal{P}$ est le plan d'équation $${PL(n, d)}$. $M$ est une liste de trois nombres : les coordonnées d'un point, dans un repère orthonormé. La fonction \`sqrt\` (racine carrée) est importée.${programme(lignes, 'python')}Que renvoie \`f(M)\` ?`, bon: X[k], faux: melange([0, 1, 2, 3, 4].filter((i) => i !== k)).map((i) => [X[i], M5[i]]),
hint1: 'Regarde d\'abord la dernière instruction : renvoie-t-elle un nombre, une liste ou un booléen ?', hint2: 'Écris ce que vaut `s` à la fin de la boucle, avec $M(x ; y ; z)$, et compare avec l\'équation du plan.',
solution: [`À la fin de la boucle, \`s\` est le premier membre de l'équation du plan et \`c\` vaut $\\|\\vec{n}\\|^2$, avec $\\vec{n}${V(n)}$.\n\nLe point $M + k\\vec{n}$ est dans le plan quand $s + kc = 0$, soit $k = -\\dfrac{s}{c}$. Le programme renvoie donc les coordonnées du **projeté orthogonal** de $M$ sur $\\mathcal{P}$.`,
`À la fin de la boucle, \`s\` est le premier membre de l'équation du plan et \`c\` vaut $\\|\\vec{n}\\|^2$, avec $\\vec{n}${V(n)}$.\n\nPour arriver dans le plan, il faut ajouter $-\\dfrac{s}{c}\\vec{n}$ à $M$. Le programme en ajoute **le double** : il renvoie les coordonnées du **symétrique** de $M$.`,
`À la fin de la boucle, \`s\` est le premier membre de l'équation du plan et \`c\` vaut $\\|\\vec{n}\\|^2$, avec $\\vec{n}${V(n)}$.\n\nLe projeté orthogonal de $M$ est $H = M + k\\vec{n}$ avec $k = -\\dfrac{s}{c}$. Donc $MH = |k| \\times \\|\\vec{n}\\| = \\dfrac{|s|}{\\sqrt{c}}$ : c'est la **distance** de $M$ au plan.`,
'À la fin de la boucle, `s` est le premier membre de l\'équation du plan, calculé avec les coordonnées de $M$.\n\nLe programme compare ce nombre à $0$ : il renvoie `True` si $M$ **est dans le plan**, `False` sinon.',
`La boucle additionne les carrés des différences entre les coordonnées de $M$ et les nombres de la liste \`n\`.\n\nLa racine carrée de cette somme est la **distance de $M$ au point** $${V(n)}$. La constante de l'équation n'est jamais utilisée.`][k]
});
}
]
};
}
});
function n0(v) { return nuls(v) === 0; }
})();
(window.MathsChapitres = window.MathsChapitres || {})["TG2"] = "c4dcac";
