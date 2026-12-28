// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xpi(k) {
const m = String(k).match(/^(-?)(\d+)(?:\/(\d+))?$/);
if (!m) return null;
if (m[2] === '0') return '0';
return `${m[1]}${m[2] === '1' ? '' : m[2]}π${m[3] ? '/' + m[3] : ''}`;
},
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
_1re_radFrac(num, den, r = 1) {
if (num === 0) return '0';
const [k, m] = this._1re_rad(r);
num *= k;
if (den < 0) { num = -num; den = -den; }
const g = this.gcd(num, den);
num /= g;
den /= g;
const sgn = num < 0 ? '-' : '';
const a = Math.abs(num);
const top = m === 1 ? String(a) : (a === 1 ? '' : a) + `\\sqrt{${m}}`;
return den === 1 ? sgn + top : `${sgn}\\frac{${top}}{${den}}`;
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
_1re_pz(v) {
return v <= 0 ? `(${v})` : String(v);
},
_xTri3() {
let a; let b; let c;
do { a = this.randInt(2, 12); b = this.randInt(2, 12); c = this.randInt(2, 12); }
while (a >= b + c || b >= a + c || c >= a + b || (a === b && b === c));
return [a, b, c];
},
_x1G2col() {
const a = this.randInt(2, 12);
let c = this.randInt(2, 12);
const same = Math.random() < 0.5;
if (same) while (c === a) c = this.randInt(2, 12);
const u = Math.random() < 0.6 ? 'AB' : 'BA';
const sg = (same ? 1 : -1) * (u === 'AB' ? 1 : -1);
const pos = same ? 'le point $C$ appartient à la demi-droite $[AB)$' : 'le point $A$ appartient au segment $[BC]$';
const sens = sg > 0 ? 'de même sens' : 'de sens contraires';
return this.makeExact('1G2', 1, 'Produit scalaire de vecteurs colinéaires',
'Calculer le produit scalaire de deux vecteurs colinéaires',
`Les points $A$, $B$ et $C$ sont alignés, avec $AB = ${a}$ et $AC = ${c}$ ; de plus, ${pos}. Calculer $\\overrightarrow{${u}} \\cdot \\overrightarrow{AC}$.`,
String(sg * a * c),
'Pour deux vecteurs colinéaires, $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\|$ s\'ils sont de même sens et $\\vec{u} \\cdot \\vec{v} = -\\|\\vec{u}\\| \\times \\|\\vec{v}\\|$ s\'ils sont de sens contraires.',
`Fais une figure : les vecteurs $\\overrightarrow{${u}}$ et $\\overrightarrow{AC}$ sont ${sens}.`,
`${same ? '$C$ est sur la demi-droite $[AB)$, donc $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont de même sens' : '$A$ est entre $B$ et $C$, donc $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont de sens contraires'}${u === 'BA' ? `. Comme $\\overrightarrow{BA} = -\\overrightarrow{AB}$, les vecteurs $\\overrightarrow{BA}$ et $\\overrightarrow{AC}$ sont ${sens}` : ''}. Ainsi $\\overrightarrow{${u}} \\cdot \\overrightarrow{AC} = ${sg < 0 ? '-' : ''}${u === 'BA' ? 'BA' : 'AB'} \\times AC = ${sg < 0 ? '-' : ''}${a} \\times ${c} = ${sg * a * c}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1G2pol() {
const [a, b, c] = this._xTri3();
const L = { AB: c, AC: b, BC: a };
const len = (X, Y) => L[[X, Y].sort().join('')];
const [S, P, Q] = this.randChoice([['A', 'B', 'C'], ['B', 'A', 'C'], ['C', 'A', 'B']]);
const sp = len(S, P); const sq = len(S, Q); const pq = len(P, Q);
const num = sp * sp + sq * sq - pq * pq;
const v = `\\overrightarrow{${S}${P}} \\cdot \\overrightarrow{${S}${Q}}`;
return this.makeExact('1G2', 2, 'Produit scalaire à partir des longueurs',
'Calculer un produit scalaire à partir des trois longueurs d\'un triangle',
`Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. Calculer $${v}$.`,
this._xf(num, 2),
`Comme $\\overrightarrow{${Q}${P}} = \\overrightarrow{${S}${P}} - \\overrightarrow{${S}${Q}}$, on a $${v} = \\dfrac{1}{2}\\left(${S}${P}^2 + ${S}${Q}^2 - ${P}${Q}^2\\right)$.`,
`Ici $${S}${P}^2 = ${sp * sp}$, $${S}${Q}^2 = ${sq * sq}$ et $${P}${Q}^2 = ${pq * pq}$.`,
`$${v} = \\dfrac{1}{2}\\left(${S}${P}^2 + ${S}${Q}^2 - ${P}${Q}^2\\right) = \\dfrac{1}{2}\\left(${sp * sp} + ${sq * sq} - ${pq * pq}\\right) = ${num === 0 ? '0' : `${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{2}${num % 2 === 0 ? ` = ${num / 2}` : ''}`}$.`,
{ instruction: this._XQ });
},
_1G1_exact(v) {
const table = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT2 / 2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1']];
for (const [x, s] of table) {
if (Math.abs(Math.abs(v) - x) < 1e-9) return (v < 0 && x !== 0 ? '-' : '') + s;
}
return null;
},
gen_1G2(tier) {
const xq = this._lyX('1G2', tier, [2, 2, 4, 4][tier - 1]);
if (xq) return xq;
const V = (x, y) => `(${x} ; ${y})`;
if (tier === 1) {
if (this.randInt(0, 1) === 0) {
const x1 = this.randNonZero(-6, 6); const y1 = this.randInt(-6, 6);
const x2 = this.randInt(-6, 6); const y2 = this.randNonZero(-6, 6);
const dot = x1 * x2 + y1 * y2;
return this.makeMcq('1G2', 1, 'Produit scalaire en repère orthonormé',
"Calculer $\\vec{u} \\cdot \\vec{v} = xx' + yy'$",
`Dans un repère orthonormé, on donne $\\vec{u}${V(x1, y1)}$ et $\\vec{v}${V(x2, y2)}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
`$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
[`$\\vec{u} \\cdot \\vec{v} = ${x1 * y2 - y1 * x2}$`, `$\\vec{u} \\cdot \\vec{v} = ${x1 * y1 + x2 * y2}$`, `$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${x1 * x2 - y1 * y2}$`, `$\\vec{u} \\cdot \\vec{v} = ${dot + 1}$`],
"Dans un repère orthonormé : $\\vec{u} \\cdot \\vec{v} = xx' + yy'$.",
`Calcule $${this.paren(x1)} \\times ${this.paren(x2)} + ${this._1re_pz(y1)} \\times ${this.paren(y2)}$.`,
`$\\vec{u} \\cdot \\vec{v} = ${this.paren(x1)} \\times ${this.paren(x2)} + ${this._1re_pz(y1)} \\times ${this.paren(y2)} = ${x1 * x2} + ${this._1re_pz(y1 * y2)} = ${dot}$.`
);
}
const A = [this.randInt(-5, 5), this.randInt(-5, 5)];
const B = [this.randInt(-5, 5), this.randInt(-5, 5)];
const C = [this.randInt(-5, 5), this.randInt(-5, 5)];
if (B[0] === A[0] && B[1] === A[1]) B[0] += 2;
if (C[0] === A[0] && C[1] === A[1]) C[1] += 3;
const u = [B[0] - A[0], B[1] - A[1]];
const v = [C[0] - A[0], C[1] - A[1]];
const dot = u[0] * v[0] + u[1] * v[1];
return this.makeMcq('1G2', 1, 'Produit scalaire à partir de points',
"Calculer les coordonnées des vecteurs puis $xx' + yy'$",
`Dans un repère orthonormé, on donne $A${V(A[0], A[1])}$, $B${V(B[0], B[1])}$ et $C${V(C[0], C[1])}$. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
`$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${dot}$`,
[(B[0] + A[0]) * (C[0] + A[0]) + (B[1] + A[1]) * (C[1] + A[1]), -dot, u[0] * v[1] - u[1] * v[0], B[0] * C[0] + B[1] * C[1], dot + 2].map((w) => `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${w}$`),
"$\\overrightarrow{AB}(x_B - x_A ; y_B - y_A)$.",
`$\\overrightarrow{AB}${V(u[0], u[1])}$ et $\\overrightarrow{AC}${V(v[0], v[1])}$.`,
`$\\overrightarrow{AB}${V(u[0], u[1])}$, $\\overrightarrow{AC}${V(v[0], v[1])}$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${this.paren(u[0])} \\times ${this.paren(v[0])} + ${this._1re_pz(u[1])} \\times ${this.paren(v[1])} = ${dot}$.`
);
}
if (tier === 2) {
if (this.randInt(0, 1) === 0) {
const a = this.randInt(2, 9); const b = this.randInt(2, 9);
const angs = [[1, 3, 1, 2, 1], [2, 3, -1, 2, 1], [1, 4, 1, 2, 2], [3, 4, -1, 2, 2], [1, 6, 1, 2, 3], [5, 6, -1, 2, 3], [1, 2, 0, 1, 1], [0, 1, 1, 1, 1], [1, 1, -1, 1, 1]];
const [p, d, cn, cd, rr] = this.randChoice(angs);
const ans = this._1re_radFrac(a * b * cn, cd, rr);
const theta = p === 0 ? '0' : this._1re_pi(p, d);
const cosS = cn === 0 ? '0' : this._1re_radFrac(cn, cd, rr);
return this.makeMcq('1G2', 2, 'Produit scalaire avec normes et angle',
"Appliquer $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\vec{u}, \\vec{v})$",
`On donne $\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $(\\vec{u}, \\vec{v}) = ${theta}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
`$\\vec{u} \\cdot \\vec{v} = ${ans}$`,
[`$\\vec{u} \\cdot \\vec{v} = ${a * b}$`, `$\\vec{u} \\cdot \\vec{v} = ${this._1re_radFrac(-a * b * cn, cd, rr)}$`, `$\\vec{u} \\cdot \\vec{v} = ${this._1re_radFrac(a * b * (cn === 0 ? 1 : cn), cd * 2, rr === 1 ? 3 : 1)}$`, `$\\vec{u} \\cdot \\vec{v} = ${a + b}$`, `$\\vec{u} \\cdot \\vec{v} = ${this._1re_radFrac(a * b, 2, rr === 3 ? 1 : 3)}$`],
"$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\theta)$.",
`$\\cos\\left(${theta}\\right) = ${cosS}$.`,
`$\\vec{u} \\cdot \\vec{v} = ${a} \\times ${b} \\times \\cos\\left(${theta}\\right) = ${a * b} \\times ${this.paren(cosS)} = ${ans}$.`
);
}
const a = this.randNonZero(-6, 6); const b = this.randNonZero(-6, 6); const c = this.randNonZero(-6, 6);
const m = this.frac(-a * b, c);
return this.makeMcq('1G2', 2, 'Orthogonalité et paramètre',
"Traduire l'orthogonalité par $\\vec{u} \\cdot \\vec{v} = 0$",
`Dans un repère orthonormé, on donne $\\vec{u}${V(a, 'm')}$ et $\\vec{v}${V(b, c)}$. Pour quelle valeur de $m$ les vecteurs sont-ils orthogonaux ?`,
`$m = ${m}$`,
[`$m = ${this.frac(a * b, c)}$`, `$m = ${this.frac(-a * c, b)}$`, `$m = ${this.frac(-c, a * b)}$`, `$m = ${this.frac(a * c, b)}$`],
"$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
`$\\vec{u} \\cdot \\vec{v} = ${a} \\times ${this.paren(b)} + m \\times ${this.paren(c)}$.`,
`$${this._iffChain(`\\vec{u} \\cdot \\vec{v} = ${a * b} ${c > 0 ? '+' : '-'} ${this.coefStr(Math.abs(c), 'm')} = 0`, `${this.coefStr(c, 'm')} = ${-a * b}`, `m = ${m}`)}$.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 2);
if (fam === 0) {
const ab = this.randInt(2, 12); const ah = this.randInt(1, 10);
const same = this.randInt(0, 1) === 1;
const val = (same ? 1 : -1) * ab * ah;
return this.makeMcq('1G2', 3, 'Produit scalaire et projection orthogonale',
"Utiliser $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$",
`$H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. On sait que $AB = ${ab}$, $AH = ${ah}$ et que ${same ? '$H$ appartient à la demi-droite $[AB)$' : '$A$ est situé entre $H$ et $B$'}. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
`$${val}$`,
[`$${-val}$`, `$${ab + ah}$`, `$${ab * ab}$`, `$${ab * ah * 2}$`],
"Le produit scalaire ne change pas si on remplace $C$ par son projeté orthogonal $H$ sur $(AB)$.",
`${same ? 'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AH}$ sont de même sens.' : 'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AH}$ sont de sens contraires.'}`,
`$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH} = ${same ? '' : '-'}AB \\times AH = ${val}$.`
);
}
if (fam === 1) {
const nu = this.randInt(2, 8); const nv = this.randInt(2, 8);
const dot = this.randInt(-nu * nv + 1, nu * nv - 1);
const plus = this.randInt(0, 1) === 1;
const s2 = nu * nu + nv * nv + (plus ? 2 : -2) * dot;
if (s2 === nu * nu || s2 === nv * nv) return this.gen_1G2(3);
const target = this.randInt(0, 1) === 1;
if (target) {
return this.makeMcq('1G2', 3, 'Norme d\'une somme et produit scalaire',
`Développer $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2$`,
`On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\vec{u} \\cdot \\vec{v} = ${dot}$. Calculer $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2$.`,
`$${s2}$`,
[`$${nu * nu + nv * nv}$`, `$${nu * nu + nv * nv + (plus ? -2 : 2) * dot}$`, `$${(nu + nv) ** 2}$`, `$${nu * nu + nv * nv + (plus ? 1 : -1) * dot}$`],
`$\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 ${plus ? '+' : '-'} 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.`,
`$\\|\\vec{u}\\|^2 = ${nu * nu}$ et $\\|\\vec{v}\\|^2 = ${nv * nv}$.`,
`$\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = ${nu * nu} ${plus ? '+' : '-'} 2 \\times ${this.paren(dot)} + ${nv * nv} = ${s2}$.`
);
}
return this.makeMcq('1G2', 3, 'Produit scalaire par polarisation',
"Utiliser $\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right)$",
`On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = ${s2}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
`$\\vec{u} \\cdot \\vec{v} = ${dot}$`,
[`$\\vec{u} \\cdot \\vec{v} = ${-dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${2 * dot}$`, `$\\vec{u} \\cdot \\vec{v} = ${s2 - nu * nu - nv * nv}$`, `$\\vec{u} \\cdot \\vec{v} = ${s2 - nu - nv}$`],
`Développe $\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2$.`,
`$\\|\\vec{u} ${plus ? '+' : '-'} \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 ${plus ? '+' : '-'} 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.`,
`$${s2} = ${nu * nu} ${plus ? '+' : '-'} 2\\vec{u} \\cdot \\vec{v} + ${nv * nv}$, donc $${plus ? '' : '-'}2\\vec{u} \\cdot \\vec{v} = ${s2 - nu * nu - nv * nv}$ et $\\vec{u} \\cdot \\vec{v} = ${dot}$.`
);
}
const nu = this.randInt(1, 5); const nv = this.randInt(1, 5);
const dMax = Math.min(6, nu * nv); const d = this.randInt(-dMax, dMax);
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-3, 3); const c = this.randNonZero(-3, 3); const e = this.randNonZero(-3, 3);
const val = a * c * nu * nu + (a * e + b * c) * d + b * e * nv * nv;
const L = this.poly([[a, '\\vec{u}'], [b, '\\vec{v}']]);
const Rr = this.poly([[c, '\\vec{u}'], [e, '\\vec{v}']]);
return this.makeMcq('1G2', 3, 'Bilinéarité du produit scalaire',
"Développer un produit scalaire par bilinéarité",
`On sait que $\\|\\vec{u}\\| = ${nu}$, $\\|\\vec{v}\\| = ${nv}$ et $\\vec{u} \\cdot \\vec{v} = ${d}$. Calculer $(${L}) \\cdot (${Rr})$.`,
`$${val}$`,
[`$${a * c * nu * nu + b * e * nv * nv}$`, `$${a * c * nu + (a * e + b * c) * d + b * e * nv}$`, `$${a * c * nu * nu + (a * e - b * c) * d + b * e * nv * nv}$`, `$${-val}$`, `$${val + d}$`],
"Développe comme un produit, avec $\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$ et $\\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u}$.",
`$(${L}) \\cdot (${Rr}) = ${this.poly([[a * c, '\\|\\vec{u}\\|^2'], [a * e + b * c, '\\,\\vec{u} \\cdot \\vec{v}'], [b * e, '\\|\\vec{v}\\|^2']])}$.`,
`$(${L}) \\cdot (${Rr}) = ${a * c} \\times ${nu * nu}${a * e + b * c === 0 ? '' : ' ' + this.formatSign(a * e + b * c) + ' \\times ' + this.paren(d)} ${this.formatSign(b * e)} \\times ${nv * nv} = ${val}$.`
);
}
if (this.randInt(0, 1) === 0) {
const pairs = [[[1, 0], [1, 1], 1, 4], [[2, 1], [1, 3], 1, 4], [[3, 1], [1, 2], 1, 4], [[1, 0], [0, 1], 1, 2], [[2, 1], [-1, 2], 1, 2], [[3, 1], [-1, 3], 1, 2], [[1, 0], [-1, 1], 3, 4], [[2, 1], [-3, 1], 3, 4], [[3, 1], [-2, 1], 3, 4], [[1, 0], [-1, 0], 1, 1], [[0, 1], [0, -1], 1, 1]];
let [u, v, p, d] = this.randChoice(pairs);
const ku = this.randInt(1, 3); const kv = this.randInt(1, 3);
const rot = this.randInt(0, 3);
const R = (w) => { let [x, y] = w; for (let i = 0; i < rot; i++) [x, y] = [-y, x]; return [x, y]; };
u = R(u).map((t) => t * ku); v = R(v).map((t) => t * kv);
if (this.randInt(0, 1)) [u, v] = [v, u];
const dot = u[0] * v[0] + u[1] * v[1];
const n2u = u[0] ** 2 + u[1] ** 2; const n2v = v[0] ** 2 + v[1] ** 2;
const ang = this._1re_pi(p, d);
return this._xa([this._xf(p, d), 'La mesure s\'écrit $k\\pi$ avec $0 \\le k \\le 1$ : la saisir, par exemple 3π/4 (touche π ou « pi »), ou saisir seulement $k$ (par exemple 3/4).', [this._xpi(this._xf(p, d))]], '1G2', 4, 'Angle entre deux vecteurs',
"Calculer $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\times \\|\\vec{v}\\|}$",
`Dans un repère orthonormé, on donne $\\vec{u}${V(u[0], u[1])}$ et $\\vec{v}${V(v[0], v[1])}$. Quelle est la mesure dans $[0 ; \\pi]$ de l'angle géométrique entre $\\vec{u}$ et $\\vec{v}$ ?`,
`$${ang}$`,
['\\frac{\\pi}{4}', '\\frac{\\pi}{2}', '\\frac{3\\pi}{4}', '\\frac{\\pi}{3}', '\\frac{2\\pi}{3}', '\\frac{\\pi}{6}', '\\pi'].filter((s) => s !== ang).map((s) => `$${s}$`),
"Calcule le produit scalaire et les normes.",
`$\\vec{u} \\cdot \\vec{v} = ${dot}$, $\\|\\vec{u}\\| = ${this._1re_sqrt(n2u)}$ et $\\|\\vec{v}\\| = ${this._1re_sqrt(n2v)}$.`,
`$\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\times \\|\\vec{v}\\|} = \\frac{${dot}}{${this._1re_sqrt(n2u)} \\times ${this._1re_sqrt(n2v)}} = ${this._1G1_exact(dot / Math.sqrt(n2u * n2v))}$, donc $\\theta = ${ang}$.`
);
}
const a = this.randInt(2, 9);
const fig = this.randInt(0, 3);
if (fig === 0) {
const asks = [['\\overrightarrow{AB} \\cdot \\overrightarrow{AC}', a * a, 'Le projeté de $C$ sur $(AB)$ est $B$.'], ['\\overrightarrow{AC} \\cdot \\overrightarrow{CD}', -a * a, 'Le projeté de $A$ sur $(CD)$ est $D$ : on calcule $\\overrightarrow{DC} \\cdot \\overrightarrow{CD}$.'], ['\\overrightarrow{AC} \\cdot \\overrightarrow{BD}', 0, 'Les diagonales d\'un carré sont perpendiculaires.'], ['\\overrightarrow{AB} \\cdot \\overrightarrow{CD}', -a * a, '$\\overrightarrow{CD} = -\\overrightarrow{AB}$.'], ['\\overrightarrow{AC} \\cdot \\overrightarrow{AC}', 2 * a * a, '$AC^2 = 2a^2$ (diagonale du carré).']];
const [e, v, why] = this.randChoice(asks);
return this.makeMcq('1G2', 4, 'Produit scalaire dans un carré',
"Choisir la bonne méthode (projection, orthogonalité, colinéarité)",
`$ABCD$ est un carré de côté $${a}$. Calculer $${e}$.`,
`$${e} = ${v}$`,
[a * a, -a * a, 0, 2 * a * a, a, 2 * a].filter((w) => w !== v).map((w) => `$${e} = ${w}$`),
"Place $A$ à l'origine d'un repère orthonormé, avec $B(" + a + " ; 0)$ et $D(0 ; " + a + ")$.",
why,
`Avec $A(0 ; 0)$, $B(${a} ; 0)$, $C(${a} ; ${a})$, $D(0 ; ${a})$ : ${why} Donc $${e} = ${v}$.`
);
}
if (fig === 1) {
const asks = [['\\overrightarrow{AB} \\cdot \\overrightarrow{AC}', a * a, 2], ['\\overrightarrow{AB} \\cdot \\overrightarrow{BC}', -a * a, 2], ['\\overrightarrow{BA} \\cdot \\overrightarrow{BC}', a * a, 2]];
const [e, n, dd] = this.randChoice(asks);
const v = this.frac(n, dd);
return this.makeMcq('1G2', 4, 'Produit scalaire dans un triangle équilatéral',
"Utiliser $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\vec{u}, \\vec{v})$",
`$ABC$ est un triangle équilatéral de côté $${a}$. Calculer $${e}$.`,
`$${e} = ${v}$`,
[this.frac(-n, dd), String(a * a), this._1re_radFrac(a * a, 2, 3), '0', this.frac(n, 4)].map((w) => `$${e} = ${w}$`),
"Les angles d'un triangle équilatéral mesurent $\\frac{\\pi}{3}$.",
n < 0 ? "Attention : l'angle entre $\\overrightarrow{AB}$ et $\\overrightarrow{BC}$ vaut $\\frac{2\\pi}{3}$ (mets les vecteurs bout à bout depuis la même origine)." : "$\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$.",
`$${e} = ${a} \\times ${a} \\times \\cos\\left(${n < 0 ? '\\frac{2\\pi}{3}' : '\\frac{\\pi}{3}'}\\right) = ${a * a} \\times ${n < 0 ? '\\left(-\\frac{1}{2}\\right)' : '\\frac{1}{2}'} = ${v}$.`
);
}
let L = this.randInt(2, 9); let l = this.randInt(1, 8);
if (L === l) L++;
const asks = [['\\overrightarrow{AB} \\cdot \\overrightarrow{AC}', L * L, `Le projeté de $C$ sur $(AB)$ est $B$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB^2 = ${L * L}$.`], ['\\overrightarrow{AD} \\cdot \\overrightarrow{AC}', l * l, `Le projeté de $C$ sur $(AD)$ est $D$, donc $\\overrightarrow{AD} \\cdot \\overrightarrow{AC} = AD^2 = ${l * l}$.`], ['\\overrightarrow{AC} \\cdot \\overrightarrow{BD}', l * l - L * L, `En repère : $\\overrightarrow{AC}(${L} ; ${l})$ et $\\overrightarrow{BD}(${-L} ; ${l})$, donc $\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = ${-L * L} + ${l * l} = ${l * l - L * L}$.`]];
const [e, v, sol] = this.randChoice(asks);
return this.makeMcq('1G2', 4, 'Produit scalaire dans un rectangle',
"Choisir la bonne méthode (projection ou coordonnées)",
`$ABCD$ est un rectangle tel que $AB = ${L}$ et $AD = ${l}$. Calculer $${e}$.`,
`$${e} = ${v}$`,
[L * L, l * l, L * l, L * L - l * l, L * L + l * l, 0].filter((w) => w !== v).map((w) => `$${e} = ${w}$`),
"Utilise un projeté orthogonal ou un repère orthonormé d'origine $A$.",
`Prends $A(0 ; 0)$, $B(${L} ; 0)$, $C(${L} ; ${l})$ et $D(0 ; ${l})$.`,
sol
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1G2': { 1: ['_x1G2col'], 2: ['_x1G2pol'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1G2() {
const forme = rnd(1, 3);
let a, b, c, d;
do { a = rnd(2, 7); b = rnd(1, 6); c = rnd(2, 7); d = rnd(1, 6); } while (c === d || a * c === b * d);
const p = a * c, r = b * d, x = forme === 1 ? a * d : p, y = forme === 1 ? b * c : r, z = forme === 2 ? x + y : forme === 3 ? y - x : x - y;
return {
type: 'relations', sujet: 'produit scalaire en coordonnées', intro: `Dans un repère orthonormé, $\\vec{u}(${a} ; -${b})$ et $\\vec{v}(${c} ; ${d})$. ${nom()} calcule leur produit scalaire.`, fausse: forme, v: { S: p - r },
lignes: [[forme === 1 ? `${a} \\times ${d} + (-${b}) \\times ${c}` : `${a} \\times ${c} + (-${b}) \\times ${d}`], [`${x} ${forme === 2 ? '+' : '-'} ${y}`], [String(z)]].map(([e]) => ({ t: `$\\vec{u} \\cdot \\vec{v} = ${e}$`, c: `S = ${e}` })),
pourquoi: [`On multiplie les abscisses entre elles et les ordonnées entre elles : $${a} \\times ${c}$ et $(-${b}) \\times ${d}$.`, `$(-${b}) \\times ${d} = -${r}$ : le produit de deux nombres de signes contraires est négatif.`, `$${p} - ${r} = ${p - r}$ : le résultat est ${p > r ? 'positif' : 'négatif'}, car $${p}$ est plus ${p > r ? 'grand' : 'petit'} que $${r}$.`][forme - 1],
correction: `$\\vec{u} \\cdot \\vec{v} = ${p} - ${r} = ${p - r}$.`,
demande: 'Combien vaut $\\vec{u} \\cdot \\vec{v}$ ?', reponse: a * c - b * d, cible: 'S',
indice: 'Refais le calcul toi-même, puis compare chaque ligne avec la tienne.', indice2: '$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$, avec les signes des coordonnées.'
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
const plane = (xmin, xmax, ymin, ymax, u, origine = '0') => {
const X = (x) => 16 + (x - xmin) * u, Y = (y) => 12 + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
body += T(X(0) - 8, Y(0) + 15, origine, { s: 12 }) + T(X(1), Y(0) + 15, '1', { s: 12 }) + T(X(0) - 9, Y(1) + 4, '1', { s: 12 });
return { X, Y, body, w: 32 + (xmax - xmin) * u, h: 24 + (ymax - ymin) * u };
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1G2(tier) {
if (tier > 3) return null;
const horizontal = tier === 1;
const u = horizontal ? [rnd(2, 5), 0] : [rnd(1, 5), rnd(-2, 3, [0])], v = [rnd(-3, 5, [0]), rnd(1, 4)];
if (u[0] * v[1] === u[1] * v[0]) return this.schema_1G2(tier);
const { X, Y, body, w, h } = plane(-4, 6, -3, 5, 26, 'A'), s = u[0] * v[0] + u[1] * v[1];
const lab = ([x, y], n) => { const l = Math.hypot(x, y); return T(X(x + 0.45 * x / l) + 4, Y(y + 0.45 * y / l) + (y ? 5 : -7), n); };
const fig = svg(w, h, `Repère orthonormé quadrillé. A(0 ; 0), B(${u.join(' ; ')}), C(${v.join(' ; ')}). Vecteurs AB et AC.`, body + arrow(X(0), Y(0), X(u[0]), Y(u[1]), BLUE) + arrow(X(0), Y(0), X(v[0]), Y(v[1]), RED) + lab(u, 'B') + lab(v, 'C'));
return exo({
title: horizontal ? 'Produit scalaire par projection sur un quadrillage' : 'Produit scalaire lu sur un quadrillage', skill: 'Calculer un produit scalaire à partir d\'une figure',
statement: `${fig}Le repère est orthonormé et les points sont sur des nœuds du quadrillage. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`, answer: String(s),
hint1: horizontal ? 'Projette $C$ sur la droite $(AB)$ : où tombe le projeté $H$ ?' : 'Lis les coordonnées des deux vecteurs.', hint2: horizontal ? '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$ : le signe dépend du sens des deux vecteurs.' : 'Dans un repère orthonormé, $\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.',
solution: horizontal ? `Le projeté orthogonal de $C$ sur $(AB)$ est $H(${v[0]} ; 0)$, et $\\overrightarrow{AH}$ est ${v[0] > 0 ? 'de même sens que' : 'de sens contraire à'} $\\overrightarrow{AB}$.\n\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${v[0] < 0 ? '-' : ''}${u[0]} \\times ${Math.abs(v[0])} = ${s}$.`
: `On lit $\\overrightarrow{AB}(${u.join(' ; ')})$ et $\\overrightarrow{AC}(${v.join(' ; ')})$.\n\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${u[0]} \\times ${v[0] < 0 ? `(${v[0]})` : v[0]} + ${u[1] < 0 ? `(${u[1]})` : u[1]} \\times ${v[1]} = ${s}$.${s === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const triangle = G.atelierFigures.triangle;
const plan = G.atelierFigures.plan;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const fleche = G.atelierFigures.fleche;
const polygone = G.atelierFigures.polygone;
const point = G.atelierFigures.point;
const nom = G.atelierFigures.nom;
const droit = G.atelierFigures.droit;
const angle = G.atelierFigures.angle;
const cote = G.atelierFigures.cote;
const U = '\\vec{u}', W = '\\vec{v}', Z = '\\vec{w}', UV = '\\vec{u} \\cdot \\vec{v}';
const N = (x) => `\\|${x}\\|`, F = (s) => `\\overrightarrow{${s}}`, D = (s, t) => `${F(s)} \\cdot ${F(t)}`;
const co = (x, y) => `(${x} ; ${y})`, tr = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
const AIDE = { c: C.gris, w: 1.5, d: '5 4' }, S3 = Math.sqrt(3);
const SENS = 'Sur une figure, compare le sens des deux vecteurs : même sens, produit scalaire positif ; sens contraires, produit scalaire négatif.';
const ORIGINE = 'Trace deux flèches qui partent du même point : l\'angle est-il aigu, droit ou obtus ? Le signe du produit scalaire en dépend.';
const dist = (...l) => new Set(l.map((x) => Math.round(x * 1e6))).size === l.length;
const lire = (t) => {
const s = String(t).replace(/\$/g, '').replace(/^.*= /, '').replace(/[{}]/g, ' ').trim(), m = s.match(/^(-?)(?:\\d?frac )?\s*(\d*)(?:\\sqrt (\d+)\s*)?\s*(\d+)?\s*$/);
if (!m) return NaN;
const f = /frac/.test(s), h = m[2] === '' ? 1 : +m[2];
return (m[1] ? -1 : 1) * h * Math.sqrt(m[3] || 1) / (f ? +m[4] : 1);
};
const dire = (q, o, liste, reste) => {
const v = ([x]) => { const y = Array.isArray(x) ? x[0] / x[1] : x; return Math.abs(y) < 1e-9 ? 0 : y; }, b = (([n, d]) => n / (d || 1))(String(q.answer).split('/'));
if (!q.options) return liste.filter((e, i) => Number.isFinite(v(e)) && Math.abs(v(e) - b) > 1e-9 && liste.findIndex((x) => Math.abs(v(x) - v(e)) < 1e-9) === i).map((e) => ({ a: v(e) === 0 ? '0' : Array.isArray(e[0]) ? o.fraction(...e[0]) : e[0], m: e[1] }));
return q.options.map((t) => { const e = liste.find((x) => Math.abs(v(x) - lire(t)) < 1e-9), m = e ? e[1] : reste; return m && { a: t, m }; }).filter(Boolean);
};
const REFAIS = 'Refais les deux multiplications une par une, avec leur signe, puis additionne les deux résultats.';
const coords = (x, y, a, b) => [
[x * b - y * a, 'C\'est la valeur du déterminant $xy\' - yx\'$, qui teste la colinéarité. Dans un produit scalaire, on multiplie les abscisses entre elles et les ordonnées entre elles.'],
[x * b + y * a, 'C\'est ce qu\'on obtient en multipliant chaque abscisse par une ordonnée. On multiplie les abscisses entre elles, puis les ordonnées entre elles.'],
[x * y + a * b, 'C\'est ce qu\'on obtient en multipliant les deux coordonnées d\'un même vecteur. Chaque produit utilise une coordonnée de chaque vecteur.'],
[x * a - y * b, 'Regarde le second produit, celui des ordonnées : son signe, puis l\'addition des deux produits.'],
[-x * a + y * b, 'Regarde le premier produit, celui des abscisses : son signe est à revoir.'],
[-x * a - y * b, 'Revois le signe de chacun des deux produits avant de les additionner.'],
[x * a, 'C\'est ce que donnent les abscisses seules. Que devient le produit des ordonnées ?'], [y * b, 'C\'est ce que donnent les ordonnées seules. Que devient le produit des abscisses ?']];
const vec = (s, n) => (s.match(new RegExp(`\\\\vec\\{${n}\\}\\((-?\\d+) ; (-?\\d+)\\)`)) || []).slice(1).map(Number);
const pt = (s, n) => (s.match(new RegExp(`${n}\\((-?\\d+) ; (-?\\d+)\\)`)) || []).slice(1).map(Number);
const norme = (s, n) => Number((s.match(new RegExp(`\\\\\\|\\\\vec\\{${n}\\}\\\\\\| = (\\d+)`)) || [])[1]);
const lg = (s, n) => Number((s.match(new RegExp(`${n} = (\\d+)`)) || [])[1]);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1G2(q, o) {
const s = q.statement, nu = norme(s, 'u'), nv = norme(s, 'v'), ps = Number((s.match(/\\vec\{u\} \\cdot \\vec\{v\} = (-?\d+)/) || [])[1]);
switch (q.title) {
case 'Produit scalaire de vecteurs colinéaires': {
const a = lg(s, 'AB'), c = lg(s, 'AC'), v = Number(q.answer);
return dire(q, o, [[-v, SENS], [a + c, 'Tu as additionné les deux longueurs. Pour deux vecteurs colinéaires, on multiplie les longueurs, puis on regarde le sens.'], [-a - c, 'Tu as additionné les deux longueurs : pour un produit scalaire, on les multiplie.']]);
}
case 'Produit scalaire en repère orthonormé': case 'Produit scalaire analytique':
return dire(q, o, coords(...vec(s, 'u'), ...vec(s, 'v')), REFAIS);
case 'Produit scalaire à partir de points': {
const A = pt(s, 'A'), B = pt(s, 'B'), K = pt(s, 'C'), c = coords(B[0] - A[0], B[1] - A[1], K[0] - A[0], K[1] - A[1]);
return dire(q, o, [...(A[0] || A[1] ? [[B[0] * K[0] + B[1] * K[1], 'Tu as utilisé les coordonnées des points $B$ et $C$. Calcule d\'abord celles des vecteurs : arrivée moins départ.'], [(B[0] + A[0]) * (K[0] + A[0]) + (B[1] + A[1]) * (K[1] + A[1]), 'Pour les coordonnées d\'un vecteur, on soustrait celles du point de départ : on ne les ajoute pas.']] : []), ...c], 'Vérifie les coordonnées des deux vecteurs (arrivée moins départ), puis refais les deux multiplications avec leur signe.');
}
case 'Produit scalaire par projection sur un quadrillage': case 'Produit scalaire lu sur un quadrillage': {
const [x, y] = pt(s, 'B'), [a, b] = pt(s, 'C');
if (/projection/.test(q.title)) return dire(q, o, [[-x * a, SENS], [x * b, 'Tu as multiplié par la hauteur du point $C$. C\'est la longueur $AH$, mesurée sur la droite $(AB)$, qui compte.'], [Math.abs(x - a) * x, 'Tu as multiplié par la distance entre $B$ et le projeté $H$. La longueur utile est $AH$, à partir du point $A$.'], [a, 'C\'est l\'abscisse du projeté. Il reste à tenir compte de la longueur $AB$.']]);
return dire(q, o, coords(x, y, a, b));
}
case 'Produit scalaire avec normes et angle': case 'Produit scalaire géométrique': {
const m = s.match(/(?:\(\\vec\{u\}, \\vec\{v\}\) = |angle de \$)(?:\\frac\{(\d*)\\pi\}\{(\d)\}|(0)|\\pi)/) || [], t = m[3] ? 0 : m[2] ? (m[1] || 1) * Math.PI / m[2] : Math.PI, c = Math.cos(t), p = nu * nv;
return dire(q, o, [...(Math.abs(c - 1) < 1e-9 ? [] : [[p, 'Tu as multiplié les deux normes. Il manque un facteur : le cosinus de l\'angle.']]),
[Math.round(-p * c * 2) / 2 === -p * c ? Math.round(-p * c * 2) / 2 : -p * c, 'Revois le signe du cosinus : il est positif pour un angle aigu, négatif pour un angle obtus.'],
[p * Math.sin(t), 'C\'est ce qu\'on obtient avec le sinus de l\'angle. La formule utilise le cosinus.'], [nu + nv, 'Tu as additionné les normes. On les multiplie, puis on multiplie par le cosinus de l\'angle.']],
'Ce résultat ne correspond pas au cosinus de cet angle. Retrouve sa valeur sur le cercle trigonométrique, puis multiplie-la par les deux normes.');
}
case 'Orthogonalité et paramètre': {
if (/k - 1/.test(s)) return q.options.map((t) => ({ a: t, m: `Remplace $k$ par cette valeur : le produit scalaire vaut $${-lire(t) - 2}$, et non $0$.` }));
const a = Number((s.match(/\((-?\d+) ; m\)/) || [])[1]), [b, c] = vec(s, 'v');
return dire(q, o, [[[a * b, c], 'Vérifie le signe quand tu isoles $m$ : le produit des abscisses change de membre.'], [[a * c, b], 'C\'est la valeur qui rend les vecteurs colinéaires. Pour l\'orthogonalité, c\'est $xx\' + yy\'$ qui doit être nul.'],
[[-a * c, b], 'Tu as multiplié $m$ par l\'abscisse de $\\vec{v}$. Dans $xx\' + yy\'$, l\'ordonnée $m$ multiplie l\'autre ordonnée.'], [[-c, a * b], 'Le quotient est à l\'envers : à la dernière étape, on divise par le coefficient de $m$.'], [-a * b, 'Il reste une étape : $m$ est encore multiplié par un nombre dans ton équation.']], 'Remplace $m$ par cette valeur et calcule $xx\' + yy\'$ : on ne trouve pas $0$.');
}
case 'Produit scalaire à partir des longueurs': {
const [, S, P, , Q] = s.match(/\\overrightarrow\{(\w)(\w)\} \\cdot \\overrightarrow\{(\w)(\w)\}/), l = (x, y) => lg(s, [x, y].sort().join('')), p = l(S, P), r = l(S, Q), t = l(P, Q), n = p * p + r * r - t * t;
return dire(q, o, [[n, `Il manque le facteur $\\dfrac{1}{2}$ : la parenthèse $${S}${P}^2 + ${S}${Q}^2 - ${P}${Q}^2$ est le double du produit scalaire.`], [[-n, 2], `Regarde quel carré on soustrait : c'est celui du côté opposé au point commun, $${S}$.`], [[p * p + r * r + t * t, 2], `Tu as additionné les trois carrés. Celui du côté opposé au point commun, $${S}$, se soustrait.`],
[[p * p + t * t - r * r, 2], `C'est le produit scalaire calculé à partir de $${P}$. Ici, les deux vecteurs partent de $${S}$.`], [[r * r + t * t - p * p, 2], `C'est le produit scalaire calculé à partir de $${Q}$. Ici, les deux vecteurs partent de $${S}$.`], [p * r, 'Tu as multiplié les deux longueurs. Il manquerait le cosinus de l\'angle, qui n\'est pas donné : utilise les trois longueurs.'], [[p + r - t, 2], 'La formule utilise les carrés des longueurs.']]);
}
case 'Corriger l\'erreur : produit scalaire en coordonnées': {
const f = [...s.matchAll(/= (-?\d+)\$/g)].pop();
return dire(q, o, [...(f ? [[+f[1], 'C\'est le résultat du travail proposé, qui contient une erreur. Refais chaque étape toi-même, avec les signes.']] : []), ...coords(...vec(s, 'u'), ...vec(s, 'v'))]);
}
case 'Trouver l\'erreur : produit scalaire en coordonnées':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Compare chaque ligne avec celle qui la précède, et la première avec l\'énoncé. Une ligne qui découle bien de la précédente n\'est pas la première ligne fausse.' }];
case 'Produit scalaire et projection orthogonale': {
const a = lg(s, 'AB'), h = lg(s, 'AH'), v = (/demi-droite/.test(s) ? 1 : -1) * a * h;
return dire(q, o, [[-v, SENS], [a + h, 'Tu as additionné les deux longueurs. Un produit scalaire se calcule avec le produit $AB \\times AH$.'], [a * a, 'C\'est $AB^2$. Le second facteur est $AH$, où $H$ est le projeté de $C$.'], [2 * a * h, 'Il n\'y a rien à doubler : le produit scalaire vaut $AB \\times AH$ ou son opposé, selon le sens.']]);
}
case 'Bilinéarité du produit scalaire': {
const m = s.match(/Calculer \$\((.*?)\) \\cdot \((.*?)\)\$/), k = (t, n) => { const x = t.match(new RegExp(`([+-]?) ?(\\d*)\\\\vec\\{${n}\\}`)); return (x[1] === '-' ? -1 : 1) * (x[2] || 1); };
const [a, b, c, e] = [k(m[1], 'u'), k(m[1], 'v'), k(m[2], 'u'), k(m[2], 'v')], A = a * c * nu * nu, B = b * e * nv * nv, v = A + (a * e + b * c) * ps + B;
return dire(q, o, [[A + B, 'Il manque les deux termes en $\\vec{u} \\cdot \\vec{v}$ : comme pour un double produit, le développement a quatre termes.'], [a * c * nu + (a * e + b * c) * ps + b * e * nv, 'Les normes ne sont pas au carré : $\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$.'],
[A + (a * e - b * c) * ps + B, 'Regarde les deux termes en $\\vec{u} \\cdot \\vec{v}$ : l\'un d\'eux a un mauvais signe.'], [A + a * e * ps + B, 'Il manque un terme : le développement en contient deux en $\\vec{u} \\cdot \\vec{v}$.'], [A + b * c * ps + B, 'Il manque un terme : le développement en contient deux en $\\vec{u} \\cdot \\vec{v}$.'],
[-v, 'Vérifie le signe de chaque terme du développement, un par un.'], [v + ps, 'Compte bien les termes en $\\vec{u} \\cdot \\vec{v}$ : additionne leurs deux coefficients.']], 'Écris les quatre termes du développement, puis calcule-les un par un avec leur signe.');
}
case 'Norme d\'une somme et produit scalaire': {
const e = /\\vec\{u\} - \\vec\{v\}\\\|\^2/.test(s) ? -1 : 1, t = nu * nu + nv * nv;
return dire(q, o, [[t, `Il manque le double produit : ce carré se développe comme $(a ${e > 0 ? '+' : '-'} b)^2$.`], [t - 2 * e * ps, `Vérifie le signe du double produit : dans l'énoncé, il y a une ${e > 0 ? 'somme' : 'différence'}.`], [(nu + e * nv) ** 2, `Tu as ${e > 0 ? 'additionné' : 'soustrait'} les normes avant d'élever au carré. Développe : le produit scalaire intervient.`], [t + e * ps, 'Tu as compté le produit scalaire une seule fois : dans le développement, il est doublé.'], [nu + nv + 2 * e * ps, 'Les normes doivent être élevées au carré.']], 'Écris le développement, puis calcule ses trois termes un par un.');
}
case 'Produit scalaire par polarisation': {
const s2 = Number(s.match(/\\\|\^2 = (\d+)/)[1]), e = /\\vec\{u\} - \\vec\{v\}\\\|\^2/.test(s) ? -1 : 1, d = s2 - nu * nu - nv * nv;
return dire(q, o, [[[-e * d, 2], 'Vérifie le signe : que devient le double produit dans le développement, et que faut-il isoler ?'], [d, 'Il reste une étape : dans le développement, le produit scalaire est multiplié par un coefficient.'], [-d, 'Il reste une étape : dans le développement, le produit scalaire est multiplié par un coefficient.'],
[s2 - nu - nv, 'Les normes sont à élever au carré avant d\'être soustraites. Relis le développement du carré.'], [[e * (s2 - nu - nv), 2], 'Les normes sont à élever au carré avant d\'être soustraites.']]);
}
case 'Angle entre deux vecteurs': {
const [x, y] = vec(s, 'u'), [a, b] = vec(s, 'v'), d = x * a + y * b, CO = 'Calcule le quotient du produit scalaire par le produit des normes, puis cherche quel angle remarquable a ce cosinus.';
const m = (k) => (d > 0 && k >= 0.5 ? 'Calcule le produit scalaire : il est positif. L\'angle ne peut pas être droit, obtus ou plat.' : d < 0 && k <= 0.5 ? 'Calcule le produit scalaire : il est négatif. L\'angle ne peut pas être aigu ou droit.' : CO);
if (q.options) return q.options.map((t) => { const f = t.match(/\\frac\{(\d*)\\pi\}\{(\d)\}/); return { a: t, m: m(f ? (f[1] || 1) / f[2] : 1) }; });
return [[1, 4], [1, 2], [3, 4], [1, 3], [2, 3], [1, 6], [5, 6], [1, 1]].filter(([n, k]) => String(q.answer) !== (k > 1 ? `${n}/${k}` : '1')).map(([n, k]) => ({ a: [`${k > 1 ? `${n}/${k}` : n}`, `${n > 1 ? n : ''}π${k > 1 ? `/${k}` : ''}`], m: m(n / k) }));
}
case 'Produit scalaire dans un carré': {
const a = lg(s.replace(/côté \$/, 'c = '), 'c');
return dire(q, o, [[0, 'Un produit scalaire est nul quand les directions sont perpendiculaires, ou quand un vecteur est nul. Est-ce le cas ici ?'], [a * a, 'C\'est l\'aire du carré. Trace les deux vecteurs : quel est leur angle, et vont-ils dans le même sens ?'], [-a * a, ORIGINE], [2 * a * a, 'C\'est le carré de la diagonale. Projette l\'un des vecteurs sur l\'autre pour voir quelle longueur compte.'], [-2 * a * a, ORIGINE],
[a, 'C\'est une longueur. Un produit scalaire se calcule avec le produit de deux longueurs.'], [2 * a, 'Tu as additionné deux côtés. Un produit scalaire se calcule avec le produit de deux longueurs.']]);
}
case 'Produit scalaire dans un triangle équilatéral': {
const a = lg(s.replace(/côté \$/, 'c = '), 'c'), v = /\{AB\} \\cdot \\overrightarrow\{BC\}/.test(s) ? -1 : 1;
return dire(q, o, [[[-v * a * a, 2], ORIGINE], [a * a, 'Tu as multiplié les deux longueurs. Il manque le cosinus de l\'angle des deux vecteurs.'], [a * a * S3 / 2, 'C\'est ce qu\'on obtient avec le sinus. La formule utilise le cosinus.'], [0, 'Aucun angle d\'un triangle équilatéral n\'est droit : ces vecteurs ne sont pas orthogonaux.']], 'Cherche l\'angle des deux vecteurs quand ils partent du même point, puis son cosinus.');
}
case 'Produit scalaire dans un rectangle': {
const a = lg(s, 'AB'), b = lg(s, 'AD'), dg = /\{AC\} \\cdot \\overrightarrow\{BD\}/.test(s), P = 'Ce n\'est pas le bon côté : sur quelle droite projettes-tu, et quel est le premier vecteur ?', X = 'Les deux vecteurs sont les diagonales : place un repère et calcule leurs coordonnées.';
return dire(q, o, [[a * b, 'C\'est l\'aire du rectangle, ou le produit des deux côtés. Le produit scalaire se calcule autrement : projette, ou place un repère.'], [a * a + b * b, 'C\'est le carré de la diagonale. Projette $C$ sur l\'un des côtés, ou calcule les coordonnées des deux vecteurs.'], [0, dg ? 'Les diagonales d\'un rectangle ne sont perpendiculaires que si c\'est un carré.' : 'Le premier vecteur est un côté, le second une diagonale : ils ne sont pas perpendiculaires.'],
[a * a, dg ? X : P], [b * b, dg ? X : P], [a * a - b * b, dg ? 'Vérifie le signe des coordonnées de $\\overrightarrow{BD}$ : arrivée moins départ.' : 'Un seul côté intervient : cherche le projeté de $C$ sur la droite qui porte le premier vecteur.']]);
}
case 'Longueur d\'un côté par le produit scalaire':
return [{ a: /89/, m: 'C\'est le résultat du théorème de Pythagore, qui ne vaut que dans un triangle rectangle. Il manque ici le double produit.' }, { a: /129/, m: 'Vérifie le signe du double produit : on développe le carré d\'une différence.' }, { a: /69/, m: 'Tu as compté le produit scalaire une seule fois : dans le développement, il est doublé.' }];
case 'Peut-on simplifier un produit scalaire ?':
return [{ a: /simplifier/, m: 'On ne divise pas par un vecteur. Cherche deux vecteurs différents, tous deux orthogonaux à $\\vec{u}$.' }, { a: /bilinéaire/, m: 'La bilinéarité permet de tout regrouper dans $\\vec{u} \\cdot (\\vec{v} - \\vec{w}) = 0$. Un produit scalaire nul impose-t-il un vecteur nul ?' }, { a: /jamais nul/, m: 'La raison donnée est fausse : deux vecteurs non nuls peuvent être orthogonaux, et leur produit scalaire est alors nul.' }];
default: return [];
}
},
familles_1G2() {
const vn = (x, y, s, c) => T(x, y, s, { c, g: 700, h: 1 }) + L(x - 7, y - 13, x + 5, y - 13, { c, w: 1.3 }) + polygone([[x + 9, y - 13], [x + 4, y - 16], [x + 4, y - 10]], { fond: c, f: 1, c, w: 0.5 });
const rectangle = (a, b, pts, segs, cotes, dit, plusFig) => {
const P = plan(Object.assign({ A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }, pts), 230, 170), g = [(P.A[0] + P.C[0]) / 2, (P.A[1] + P.C[1]) / 2];
return fig(dit, polygone([P.A, P.B, P.C, P.D], { w: 1.8 }) + segs.map(([x, y]) => tr(P[x], P[y], { c: C.bleu, w: 2.4 })).join('') + (plusFig ? plusFig(P) : '') + ['A', 'B', 'C', 'D', ...Object.keys(pts)].map((k) => point(P[k], pts[k] ? C.rouge : C.encre) + nom(P[k], k, g, { c: pts[k] ? C.rouge : C.encre })).join('') + cotes.map(([x, y, t]) => cote(P[x], P[y], t, g)).join(''));
};
return {
1: [
() => {
const [h, p, d, ext] = cherche(() => { const [k, l] = pick([[12, [5, 9, 16]], [24, [7, 10, 18, 32]], [8, [6, 15]], [15, [8, 20, 36]]]), x = rnd(0, 1), [m, n] = tire(l, 2); return [k, m, x ? Math.max(m, n) - m : m + n, x]; }, ([k, m, n]) => n >= 0.4 * k && n > 3 && n !== m && n + m <= 5 * k && n !== Math.hypot(k, m));
const c = Math.hypot(h, p), S = pick(['A', 'B']), R = S === 'A' ? 'B' : 'A', g = S === 'A' ? 1 : -1, x = ext ? -p : p, v = d * x;
const P = plan({ [S]: [0, 0], [R]: [g * d, 0], C: [g * x, h], H: [g * x, 0] }, 230, 130), o = [(P[S][0] + P[R][0]) / 2, P.C[1] + 30], y = P.A[1] + 48;
const f = fig(`H est le projeté orthogonal de C sur la droite (AB). ${ext ? `${S} est entre H et ${R}.` : `H est entre A et B.`} AB = ${d}, ${S}H = ${p}, ${S}C = ${c}.`,
tr(P.H, P[R], { c: C.gris, w: 1.2 }) + tr(P.C, P.H, AIDE) + droit(P.H, P.C, P[S]) + fleche(P[S], P[R], { c: C.bleu, w: 2.6 }) + fleche(P[S], P.C, { c: C.vert, w: 2.6 }) + point(P.H, C.rouge) + T(P.H[0], P.A[1] + 20, 'H', { c: C.rouge, g: 700 }) + T(P[S][0], P.A[1] + 20, S, { g: 700 }) + T(P[R][0], P.A[1] + 20, R, { g: 700 }) + nom(P.C, 'C', o)
+ cote(P[S], P.C, String(c), [P.H[0], P.H[1] - (ext ? 0 : 1)], { c: C.vert }) + L(P.A[0], y, P.B[0], y, { c: C.bleu }) + T((P.A[0] + P.B[0]) / 2, y + 17, d, { c: C.bleu, t: 14 }) + L(P[S][0], y + 26, P.H[0], y + 26, { c: C.rouge }) + T((P[S][0] + P.H[0]) / 2, y + 43, p, { c: C.rouge, t: 14 }));
return exo({
title: 'Produit scalaire et projeté sur une figure cotée', skill: 'Choisir la longueur utile dans une projection orthogonale',
statement: `$H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. Les longueurs $AB$ et $${S}H$ sont reportées sous la figure.${f}Calculer $${D(S + R, S + 'C')}$.`, answer: String(v),
hint1: 'Laquelle des trois longueurs mesure le projeté du second vecteur sur le premier ?', hint2: `Multiplie $AB$ par $${S}H$, puis compare le sens de $${F(S + R)}$ et celui de $${F(S + 'H')}$.`,
solution: `On remplace $C$ par son projeté $H$. Les vecteurs $${F(S + R)}$ et $${F(S + 'H')}$ sont ${ext ? 'de sens contraires' : 'de même sens'}.\n\nLe produit scalaire vaut donc $${ext ? '-' : ''}${d} \\times ${p} = ${v}$. La longueur $${S}C = ${c}$ ne sert pas.`,
fautes: [{ a: String(-v), m: SENS }, { a: [String(d * c), String(-d * c)], m: `Tu as utilisé la longueur $${S}C$. Il faudrait alors le cosinus de l'angle. Avec le projeté, c'est une autre longueur qui sert.` }, { a: String(p * c), m: 'La longueur du premier vecteur n\'est pas utilisée. Quel est ce vecteur ?' }]
});
},
() => {
const u = pick([[4, 1], [4, -1], [3, 2], [-4, 1], [-3, 2], [1, 4], [2, 3], [4, 2], [-4, -2]]), n2 = ([x, y]) => x * x + y * y, dot = (a, b) => a[0] * b[0] + a[1] * b[1], cs = (a, b) => dot(a, b) / Math.sqrt(n2(a) * n2(b));
const B = []; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) { const a = [x, y]; if (n2(a) >= 8 && n2(a) <= 20 && (dot(a, u) === 0 || Math.abs(cs(a, u)) > 0.3) && cs(a, u) < 0.85) B.push(a); }
const V = cherche(() => melange([pick(B.filter((a) => dot(a, u) === 0)), ...tire(B, 3)]), (l) => l.some((a) => dot(a, u) > 0) && l.some((a) => dot(a, u) < 0) && l.every((a, i) => l.every((b, j) => i === j || cs(a, b) < 0.8)));
const m = V.map((a) => Math.sign(dot(a, u))), e = cherche(() => V.map(() => rnd(-1, 1)), (l) => { const k = l.filter((x, i) => x === m[i]).length; return k > 0 && k < 4 && new Set(l).size > 1; });
const k = 27, X = ([x, y]) => [x * k, -y * k], K = [C.vert, C.rouge, C.violet, C.orange]; let s = '';
for (let i = -5; i <= 5; i++) s += L(i * k, -5 * k, i * k, 5 * k, { c: C.gris, w: 0.4 }) + L(-5 * k, i * k, 5 * k, i * k, { c: C.gris, w: 0.4 });
const fl = (a, l, c) => { const Q = X(a), r = Math.hypot(...Q); return fleche([0, 0], Q, { c, w: 2.6 }) + vn(Q[0] + 15 * Q[0] / r, Q[1] + 15 * Q[1] / r + 6, l, c); };
const mot = ([x, y]) => [x ? `${Math.abs(x)} vers la ${x > 0 ? 'droite' : 'gauche'}` : '', y ? `${Math.abs(y)} vers le ${y > 0 ? 'haut' : 'bas'}` : ''].filter(Boolean).join(' et ');
const f = fig(`Quadrillage. Cinq vecteurs partent du même point. En carreaux : ${[u, ...V].map((a, i) => `${'uabcd'[i]} : ${mot(a)}`).join(' ; ')}.`, s + fl(u, 'u', C.bleu) + V.map((a, i) => fl(a, 'abcd'[i], K[i])).join('') + point([0, 0]));
return multi({
titre: 'Signe d\'un produit scalaire sur une figure', competence: 'Lire le signe d\'un produit scalaire',
sujet: `Les cinq vecteurs partent du même point.${f}`, question: 'Quelles relations sont justes ?',
propositions: V.map((a, i) => ({ t: `$${U} \\cdot \\vec{${'abcd'[i]}} ${'<=>'[e[i] + 1]} 0$`, v: e[i] === m[i], p: `L'angle entre $${U}$ et $\\vec{${'abcd'[i]}}$ est ${['obtus : le produit scalaire est négatif', 'droit : le produit scalaire est nul', 'aigu : le produit scalaire est positif'][m[i] + 1]}.` })),
indice: 'Pour chaque vecteur, l\'angle avec $\\vec{u}$ est-il aigu, droit ou obtus ?', indice2: 'Imagine la perpendiculaire à $\\vec{u}$ passant par le point commun. Elle sépare les angles aigus des angles obtus.'
});
},
() => {
const k = rnd(2, 9), n = rnd(2, 5), O = 'on ne peut ni ajouter ni soustraire un nombre et un vecteur';
const A = [[`(${UV})^2`, 'le produit scalaire est un nombre, son carré aussi'], [`${N(U)} \\times ${N(W)}`, 'c\'est le produit de deux longueurs'], [`${n}\\,(${UV}) - ${k}`, 'le produit scalaire est un nombre, on peut le multiplier et lui soustraire un nombre'], [`${U} \\cdot (${W} + ${Z})`, 'c\'est le produit scalaire de deux vecteurs'], [`(${UV}) \\times (${U} \\cdot ${Z})`, 'c\'est le produit de deux nombres'], [`${N(`${U} + ${W}`)}^2`, 'c\'est le carré d\'une longueur']];
const B = [[`(${UV})\\,${Z}`, 'c\'est un nombre qui multiplie un vecteur : on obtient un vecteur'], [`${n}${U} - ${k}${W}`, 'c\'est une différence de vecteurs : on obtient un vecteur'], [`${N(U)}\\,${W}`, 'c\'est un nombre qui multiplie un vecteur : on obtient un vecteur'], [`${UV} + ${Z}`, O], [`${U} + ${k}`, O], [`${N(U)} - ${n}${W}`, O]];
const v = rnd(2, 3), V = [...tire(A, v).map((x) => [x, true]), ...tire(B, 5 - v).map((x) => [x, false])];
return multi({
titre: 'Nombre, vecteur ou écriture impossible', competence: 'Reconnaître la nature d\'une expression avec des vecteurs',
sujet: `$${U}$, $${W}$ et $${Z}$ sont trois vecteurs du plan.`, question: 'Quelles écritures désignent un nombre ?',
propositions: melange(V).map(([[t, p], b]) => ({ t: `$${t}$`, v: b, p: `${p[0].toUpperCase()}${p.slice(1)}.` })),
indice: 'Un produit scalaire est-il un nombre ou un vecteur ? Et une norme ?', indice2: 'Un nombre fois un vecteur donne un vecteur. Un nombre et un vecteur ne s\'additionnent pas.'
});
},
() => {
const [a, b, c] = cherche(() => { const x = rnd(38, 85), y = rnd(38, 85); return [x, y, 180 - x - y]; }, (l) => l[2] >= 38 && l[2] <= 85 && new Set(l).size === 3 && !l.includes(60)), an = { A: a, B: b, C: c };
const [S, Q, R] = melange(['A', 'B', 'C']), cas = pick([0, 1, 1, 2, 3]), [x, y] = [[S + Q, S + R], [Q + S, S + R], [Q + S, R + S], [S + Q, R + S]][cas], v = cas % 2 ? 180 - an[S] : an[S], t = Math.PI / 180, r = Math.sin(b * t) / Math.sin(c * t);
return exo({
title: 'Angle entre deux vecteurs portés par un triangle', skill: 'Ramener deux vecteurs à la même origine',
statement: `Voici un triangle $ABC$ et ses angles.${triangle({ A: [0, 0], B: [1, 0], C: [r * Math.cos(a * t), r * Math.sin(a * t)] }, { angles: { A: `${a}°`, B: `${b}°`, C: `${c}°` }, l: 210, h: 150 })}Quel est l'angle entre les vecteurs $${F(x)}$ et $${F(y)}$ ? Répondre en degrés, entre $0$ et $180$.`, answer: String(v),
hint1: 'Trace les deux flèches. Partent-elles du même point ?', hint2: ['Regarde le point de départ commun des deux flèches.', `Prolonge le premier vecteur au-delà de $${S}$, ou remplace $${F(x)}$ par un vecteur égal qui part de $${S}$.`, `Remplace chaque vecteur par son opposé : ils partent alors tous les deux de $${S}$, et leur angle n'a pas changé.`, `Prolonge le second vecteur au-delà de $${S}$, ou remplace $${F(y)}$ par un vecteur égal qui part de $${S}$.`][cas],
solution: [`Les deux vecteurs partent de $${S}$ : leur angle est celui du triangle, $${v}^\\circ$.`, `Le premier vecteur arrive en $${S}$, le second en part. Prolongé au-delà de $${S}$, le premier forme avec le second l'angle $180^\\circ - ${an[S]}^\\circ = ${v}^\\circ$.`, `Les deux vecteurs arrivent en $${S}$. Leurs opposés, $${F(S + Q)}$ et $${F(S + R)}$, partent de $${S}$ et forment le même angle : $${v}^\\circ$.`, `Le second vecteur arrive en $${S}$, le premier en part. Prolongé au-delà de $${S}$, le second forme avec le premier l'angle $180^\\circ - ${an[S]}^\\circ = ${v}^\\circ$.`][cas],
fautes: [{ a: String(180 - v), m: 'Trace deux flèches égales à ces vecteurs, à partir d\'un même point. L\'angle que tu vois est-il aigu ou obtus ?' }, { a: [an[Q], an[R], 180 - an[Q], 180 - an[R]].map(String), m: 'Regarde quel sommet appartient aux deux vecteurs : c\'est autour de ce point que l\'angle se lit.' }]
});
}
],
2: [
() => {
const [t, n, r] = pick([[30, 1, 3], [45, 1, 2], [60, 1, 1], [120, -1, 1], [135, -1, 2], [150, -1, 3]]), [a, b] = cherche(() => [rnd(2, 12), rnd(2, 12)], ([x, y]) => x * y % 2 === 0 && x !== y && x * y > 6), k = n * a * b / 2, p = r === 1 ? String(k) : `${k}\\sqrt{${r}}`.replace(/^(-?)1\\/, '$1\\'), co2 = `${n < 0 ? '-' : ''}\\dfrac{${r === 1 ? 1 : `\\sqrt{${r}}`}}{2}`;
return exo({
title: 'Retrouver un angle à partir du produit scalaire', skill: 'Utiliser la formule du produit scalaire pour trouver un angle',
statement: `Deux vecteurs vérifient $${N(U)} = ${a}$, $${N(W)} = ${b}$ et $${UV} = ${p}$. Quel est l'angle entre ces vecteurs ? Répondre en degrés, entre $0$ et $180$.`, answer: String(t),
hint1: 'Quelle formule relie le produit scalaire, les deux normes et l\'angle ?', hint2: `Résous $${p} = ${a} \\times ${b} \\times \\cos(\\theta)$, puis cherche $\\theta$ parmi les angles remarquables.`,
solution: `On note $\\theta$ l'angle cherché. La formule donne $\\cos(\\theta) = \\dfrac{${p}}{${a} \\times ${b}} = ${co2}$.\n\nEntre $0^\\circ$ et $180^\\circ$, un seul angle a ce cosinus : $\\theta = ${t}^\\circ$.`,
fautes: [{ a: String(180 - t), m: 'Compare le signe du produit scalaire avec ton angle : aigu ou obtus ?' }, ...(t === 30 || t === 60 ? [{ a: String(90 - t), m: 'As-tu confondu deux cosinus remarquables, ou utilisé le sinus ? Relis la valeur de $\\cos(\\theta)$.' }] : t === 120 || t === 150 ? [{ a: String(270 - t), m: 'L\'angle est bien obtus, mais relis la valeur de $\\cos(\\theta)$ : quel angle remarquable lui correspond ?' }] : [])]
});
},
() => {
const [a, b] = cherche(() => [rnd(4, 9), rnd(4, 9)], ([x, y]) => x !== y), t = pick([35, 40, 50, 55, 65, 70]), c = cherche(() => rnd(3, 14), (x) => x > Math.abs(a - b) && x < a + b && x * x !== a * a + b * b && x !== a && x !== b), h = rnd(2, Math.min(a, b) - 1), cas = rnd(0, 4), e = rnd(0, 1);
const cos = (x) => `\\cos(${x}^\\circ)`, SIN = 'Un produit scalaire se calcule avec le cosinus de l\'angle, pas avec le sinus.', NU = 'Le produit des deux longueurs ne suffit pas : l\'angle des deux vecteurs doit intervenir.', M = '\\frac{1}{2}';
const [enonce, bon, faux, why] = [
() => [`Dans un triangle $ABC$, $AB = ${a}$, $AC = ${b}$ et $\\widehat{BAC} = ${t}^\\circ$. Quel calcul donne $${D('AB', 'AC')}$ ?`, `${a} \\times ${b} \\times ${cos(t)}`, [[`${a} \\times ${b} \\times \\sin(${t}^\\circ)`, SIN], [`${a} \\times ${b}`, NU], [`${a} \\times ${b} \\times ${cos(180 - t)}`, 'Les deux vecteurs partent du même point $A$ : quel est leur angle ?'], [`(${a} + ${b}) \\times ${cos(t)}`, 'Les deux longueurs se multiplient, elles ne s\'additionnent pas.']], 'On connaît deux longueurs et l\'angle des deux vecteurs, qui partent de $A$ : on utilise la formule avec le cosinus.'],
() => [`Dans un triangle $ABC$, $AB = ${a}$, $BC = ${b}$ et $\\widehat{ABC} = ${t}^\\circ$. Quel calcul donne $${D('AB', 'BC')}$ ?`, `${a} \\times ${b} \\times ${cos(180 - t)}`, [[`${a} \\times ${b} \\times ${cos(t)}`, 'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{BC}$ ne partent pas du même point : leur angle n\'est pas celui du triangle.'], [`${a} \\times ${b} \\times \\sin(${t}^\\circ)`, SIN], [`${a} \\times ${b}`, NU]], `Le premier vecteur arrive en $B$, le second en part : leur angle est $180^\\circ - ${t}^\\circ = ${180 - t}^\\circ$.`],
() => [`Dans un triangle $ABC$, $AB = ${a}$, $AC = ${b}$ et $BC = ${c}$. Quel calcul donne $${D('AB', 'AC')}$ ?`, `${M}(${a}^2 + ${b}^2 - ${c}^2)`, [[`${M}(${c}^2 - ${a}^2 - ${b}^2)`, 'Regarde quels carrés on ajoute : ceux des deux côtés issus du point commun $A$.'], [`${a}^2 + ${b}^2 - ${c}^2`, 'Ce calcul donne le double du produit scalaire.'], [`${a} \\times ${b}`, NU], [`${M}(${a}^2 + ${b}^2 + ${c}^2)`, 'Dans la formule, l\'un des trois carrés est soustrait.']], 'On connaît seulement trois longueurs : on utilise la formule des trois longueurs. Le côté opposé à $A$ est $[BC]$ : c\'est son carré qu\'on soustrait.'],
() => [`$H$ est le projeté orthogonal de $C$ sur la droite $(AB)$, et ${e ? '$H$ appartient au segment $[AB]$' : '$A$ est entre $H$ et $B$'}. On donne $AB = ${a}$, $AH = ${h}$ et $AC = ${b}$. Quel calcul donne $${D('AB', 'AC')}$ ?`, `${e ? '' : '-'}${a} \\times ${h}`, [[`${e ? '-' : ''}${a} \\times ${h}`, SENS], [`${a} \\times ${b}`, 'Ce produit utilise la longueur $AC$. Avec un projeté, quelle longueur la remplace ?'], [`${e ? '' : '-'}${h} \\times ${b}`, 'La longueur $AB$ du premier vecteur doit intervenir.']], `On remplace $C$ par son projeté $H$. $${F('AB')}$ et $${F('AH')}$ sont ${e ? 'de même sens' : 'de sens contraires'}.`],
() => [`$ABCD$ est un rectangle avec $AB = ${a}$ et $AD = ${b}$. Quel calcul donne $${e ? D('AB', 'AC') : D('AD', 'AC')}$ ?`, `${e ? a : b}^2`, [[`${e ? b : a}^2`, 'Sur quelle droite projette-t-on $C$ ? C\'est celle qui porte le premier vecteur.'], [`${a} \\times ${b}`, 'C\'est l\'aire du rectangle. Cherche plutôt le projeté de $C$ sur la droite qui porte le premier vecteur.'], [`${a}^2 + ${b}^2`, 'C\'est le carré de la diagonale $AC$. Ici, un seul des deux vecteurs est la diagonale.']], `Le projeté orthogonal de $C$ sur $(${e ? 'AB' : 'AD'})$ est $${e ? 'B' : 'D'}$ : le produit scalaire est $${e ? 'AB' : 'AD'}^2$.`]
][cas]();
return qcm({
title: 'Choisir le calcul adapté aux données', skill: 'Choisir une expression du produit scalaire',
statement: enonce, bon: `$${bon}$`, faux: melange(faux).map(([x, m]) => [`$${x}$`, m]),
hint1: 'Que connaît-on : un angle, trois longueurs, un projeté, des angles droits ?', hint2: 'Fais une figure et trace les deux vecteurs : partent-ils du même point ? Vont-ils dans le même sens ?', solution: `${why}\n\nLe bon calcul est $${bon}$.`
});
},
() => {
const [txt1, f, d, t] = cherche(() => pick([() => ['une luge avec une corde', 10 * rnd(3, 9), 10 * rnd(3, 20), pick([20, 25, 35, 40])], () => ['une valise à roulettes par sa poignée', 5 * rnd(4, 9), 10 * rnd(5, 30), pick([35, 40, 50, 55])], () => ['une barque avec une corde, depuis la berge,', 50 * rnd(3, 8), 10 * rnd(5, 30), pick([15, 20, 25])]])(), ([, x, y, z]) => { const w = x * y * Math.cos(z * Math.PI / 180) % 1; return Math.abs(w - 0.5) > 0.05; });
const w = (g) => Math.round(f * d * g), r = t * Math.PI / 180, p = prenom();
return exo({
title: 'Travail d\'une force', skill: 'Utiliser un produit scalaire en physique',
statement: `${p.nom} tire ${txt1} sur $${d}$ m, en ligne droite. La force a une norme constante de $${f}$ N et fait un angle de $${t}^\\circ$ avec le déplacement. Le travail de cette force, en joules, est le produit scalaire du vecteur force et du vecteur déplacement.\n\nCalculer ce travail, arrondi au joule.`, answer: String(w(Math.cos(r))),
hint1: 'On connaît deux normes et un angle : quelle expression du produit scalaire utiliser ?', hint2: `Calcule $${f} \\times ${d} \\times \\cos(${t}^\\circ)$, avec la calculatrice en mode degrés.`,
solution: `On connaît les deux normes et l'angle : le travail vaut $${f} \\times ${d} \\times \\cos(${t}^\\circ) \\approx ${nb(w(Math.cos(r)))}$.\n\nLe travail de la force est d'environ $${nb(w(Math.cos(r)))}$ joules.`,
fautes: [{ a: String(f * d), m: 'C\'est le travail qu\'aurait la force si elle était dans le sens du déplacement. Il faut tenir compte de l\'angle.' }, { a: String(w(Math.sin(r))), m: 'C\'est ce qu\'on obtient avec le sinus. Un produit scalaire utilise le cosinus.' }, { a: String(w(Math.cos(t))), m: 'La calculatrice semble être en mode radians. Passe en mode degrés, car l\'angle est donné en degrés.' }, { a: String(Math.round(Math.round(100 * Math.cos(r)) / 100 * f * d)), m: 'As-tu arrondi le cosinus avant de multiplier ? Garde sa valeur exacte et n\'arrondis qu\'à la fin.' }]
});
},
() => {
const base = 'Le plan est muni d\'une base orthonormée $(\\vec{\\imath}, \\vec{\\jmath})$.', I = '\\vec{\\imath}', J = '\\vec{\\jmath}';
const o = { title: 'Coordonnées et vecteurs de la base', skill: 'Relier les coordonnées aux produits scalaires avec les vecteurs de la base' };
if (rnd(1, 5) < 3) {
const n = 2 * rnd(2, 12), y = rnd(0, 1), t = pick([60, 120]), v = t === 60 ? n / 2 : -n / 2, K = y ? J : I;
return exo({ ...o, statement: `${base} Le vecteur $${U}$ a pour norme $${n}$ et fait un angle de $${t}^\\circ$ avec $${K}$. Quelle est ${y ? 'l\'ordonnée' : 'l\'abscisse'} de $${U}$ ?`, answer: String(v),
hint1: `Avec quel produit scalaire obtient-on ${y ? 'l\'ordonnée' : 'l\'abscisse'} d'un vecteur ?`, hint2: `${y ? 'L\'ordonnée' : 'L\'abscisse'} est $${U} \\cdot ${K}$. Calcule ce produit scalaire avec les normes et l'angle.`,
solution: `${y ? 'L\'ordonnée' : 'L\'abscisse'} de $${U}$ est le produit scalaire $${U} \\cdot ${K}$. Comme $${N(K)} = 1$, elle vaut $${n} \\times 1 \\times \\cos(${t}^\\circ) = ${v}$.`,
fautes: [{ a: String(-v), m: 'Vérifie le signe : le cosinus est positif pour un angle aigu, négatif pour un angle obtus.' }, { a: [String(n), String(-n)], m: 'C\'est la norme du vecteur, ou son opposé. Il manque le cosinus de l\'angle.' }] });
}
const [p, r, a, b] = cherche(() => [rnd(-6, 6, [0]), rnd(-6, 6, [0]), rnd(-5, 5, [0, 1, -1]), rnd(-5, 5, [0, 1, -1])], ([x, y, z, t]) => Math.abs(x) !== Math.abs(y) && Math.abs(z) !== Math.abs(t) && dist(x * z + y * t, ...coords(x, y, z, t).map((e) => e[0]))), v = p * a + r * b;
return exo({ ...o, statement: `${base} On sait que $${U} \\cdot ${I} = ${p}$ et $${U} \\cdot ${J} = ${r}$. Soit $${W} = ${a}${I} ${plus(b)}${J}$. Calculer $${UV}$.`, answer: String(v),
hint1: `Que représentent $${U} \\cdot ${I}$ et $${U} \\cdot ${J}$ pour le vecteur $${U}$ ?`, hint2: `On lit $${U}${co(p, r)}$ et $${W}${co(a, b)}$.`,
solution: `Dans une base orthonormée, ces deux produits scalaires sont les coordonnées de $${U}$ : on a $${U}${co(p, r)}$. De plus, $${W}${co(a, b)}$.\n\nLe produit scalaire vaut $${par(p)} \\times ${par(a)} + ${par(r)} \\times ${par(b)} = ${v}$.`,
fautes: coords(p, r, a, b).map(([x, m]) => ({ a: String(x), m })) });
}
],
3: [
() => {
const x = rnd(0, 1), [a, b, p] = cherche(() => [rnd(2, 7), rnd(2, 7), rnd(-12, 12, [0, 1, -1])], ([i, j, k]) => Math.abs(k) < i * j && (x ? i * i % k : k % (j * j)) && i !== j && Math.abs(k) !== i && Math.abs(k) !== j && Math.abs(k) !== i * i && Math.abs(k) !== j * j && dist(-k / j / j, k / j / j, -j * j / k, -i * i / k, i * i / k, -k / i / i, -i / k, -k / j)), [n, d] = x ? [-a * a, p] : [-p, b * b], Q = x ? U : W;
return exo({
title: 'Un coefficient pour rendre deux vecteurs orthogonaux', skill: 'Traduire une orthogonalité avec la bilinéarité',
statement: `On sait que $${N(U)} = ${a}$, $${N(W)} = ${b}$ et $${UV} = ${p}$. Pour quel réel $k$ les vecteurs $${U} + k${W}$ et $${Q}$ sont-ils orthogonaux ?${IRR}`, answer: rep(n, d),
hint1: 'Traduis l\'orthogonalité par un produit scalaire nul, puis développe.', hint2: `On obtient $${x ? `${N(U)}^2 + k\\,${UV}` : `${UV} + k\\,${N(W)}^2`} = 0$.`,
solution: `Les vecteurs sont orthogonaux si et seulement si $(${U} + k${W}) \\cdot ${Q} = 0$.\n\nOn développe : $${x ? `${N(U)}^2 + k\\,${UV}` : `${UV} + k\\,${N(W)}^2`} = 0$, soit $${x ? `${a * a} ${plus(p)}k` : `${p} + ${b * b}k`} = 0$.\n\nDonc $k = ${fr(n, d)}$.`,
fautes: [{ a: rep(-n, d), m: 'Vérifie le signe au moment d\'isoler $k$ : l\'un des termes change de membre.' }, { a: rep(d, n), m: 'Le quotient est à l\'envers : on divise par le coefficient de $k$.' }, { a: x ? rep(-p, b * b) : rep(-a * a, p), m: `Ce nombre rend le vecteur orthogonal à $${x ? W : U}$. Relis l'énoncé : à quel vecteur doit-il être orthogonal ?` }, { a: x ? rep(-a, p) : rep(-p, b), m: 'La norme doit être au carré : le produit scalaire d\'un vecteur par lui-même est le carré de sa norme.' }]
});
},
() => {
const nul = rnd(1, 4) === 1, K = ['R', 'S', 'T'], dot = (P, A, B) => (A[0] - P[0]) * (B[0] - P[0]) + (A[1] - P[1]) * (B[1] - P[1]);
const [P, p] = cherche(() => { const [x, y, i, j] = [rnd(1, 4), rnd(1, 4), rnd(1, 2), pick([-2, -1, 1, 2])], S = [rnd(-3, 3), rnd(-3, 3)], A = [S[0] + i * x, S[1] + i * y], B = [S[0] - j * y + (nul ? pick([-1, 1]) : 0), S[1] + j * x], l = melange([S, A, B]); return [l, l.map((_, k) => dot(l[k], l[(k + 1) % 3], l[(k + 2) % 3]))]; }, ([l, d]) => d.filter((z) => z === 0).length === (nul ? 0 : 1) && l.flat().every((z) => Math.abs(z) < 8) && [0, 1].every((c) => new Set(l.map((z) => z[c])).size === 3) && d.every((z) => z >= 0));
const i = p.indexOf(0), aut = (k) => K.filter((_, j) => j !== k), ch = (k) => `Le triangle est rectangle en $${K[k]}$.`, NON = 'Le triangle n\'est pas rectangle.', pr = (k) => D(K[k] + aut(k)[0], K[k] + aut(k)[1]);
const pc = (k) => { const [A, B] = [0, 1, 2].filter((j) => j !== k).map((j) => P[j].map((z, c) => par(z - P[k][c]))); return `${A[0]} \\times ${B[0]} + ${A[1]} \\times ${B[1]}`; };
return qcm({
title: 'En quel sommet le triangle est-il rectangle ?', skill: 'Tester une orthogonalité avec les coordonnées',
statement: `Dans un repère orthonormé, on donne $R${co(...P[0])}$, $S${co(...P[1])}$ et $T${co(...P[2])}$. Quelle affirmation est vraie ?`,
bon: i < 0 ? NON : ch(i), faux: [...[0, 1, 2].filter((k) => k !== i).map((k) => [ch(k), `Calcule $${pr(k)}$ : on trouve $${p[k]}$, et non $0$. L'angle en $${K[k]}$ n'est pas droit.`]), ...(i < 0 ? [] : [[NON, 'As-tu calculé un produit scalaire pour chacun des trois sommets ? Vérifie les coordonnées des vecteurs, arrivée moins départ.']])],
hint1: 'Un angle droit en un sommet donne un produit scalaire nul entre les deux vecteurs qui partent de ce sommet.', hint2: `Commence par les coordonnées de $${F('RS')}$, $${F('RT')}$ et $${F('ST')}$.`,
solution: `On calcule un produit scalaire pour chaque sommet :\n${[0, 1, 2].map((k) => `• $${pr(k)} = ${pc(k)} = ${p[k]}$`).join('\n')}\n\n${i < 0 ? 'Aucun n\'est nul : le triangle n\'est pas rectangle.' : `Seul celui du sommet $${K[i]}$ est nul : le triangle est rectangle en $${K[i]}$.`}`
});
},
() => {
const [a, b, h] = cherche(() => [rnd(4, 15), rnd(4, 15), rnd(2, 10)], ([x, y, z]) => { const k = x * z / y; return x !== y && z < 0.85 * y && z > 0.3 * y && z < x && k < y && Number.isInteger(2 * k) && k !== z && x / y < 2 && y / x < 2 && Math.abs(k - y * z / x) > 0.01 && Math.abs(x - z) > 1 && y - k > 1 && dist(k, y - k, z, y * z / x, x * z); });
const k = a * h / b, cx = h, cy = Math.sqrt(b * b - h * h), P = plan({ A: [0, 0], B: [a, 0], C: [cx, cy], H: [h, 0], K: [k * cx / b, k * cy / b] }, 240, 170), g = [(P.A[0] + P.B[0] + P.C[0]) / 3, (P.A[1] + P.B[1] + P.C[1]) / 3];
const f = fig('Triangle ABC. H est le pied de la perpendiculaire à (AB) menée par C. K est le pied de la perpendiculaire à (AC) menée par B. H est sur [AB], K est sur [AC].', polygone([P.A, P.B, P.C], { w: 2 }) + tr(P.C, P.H, AIDE) + tr(P.B, P.K, AIDE) + droit(P.H, P.C, P.B) + droit(P.K, P.B, P.C) + point(P.H, C.rouge) + point(P.K, C.rouge) + ['A', 'B', 'C'].map((x) => nom(P[x], x, g)).join('') + nom(P.H, 'H', g, { c: C.rouge }) + nom(P.K, 'K', g, { c: C.rouge }));
return exo({
title: 'Deux projections pour un même produit scalaire', skill: 'Calculer un produit scalaire de deux façons pour trouver une longueur',
statement: `Dans un triangle $ABC$, $H$ est le projeté orthogonal de $C$ sur $(AB)$, et $K$ celui de $B$ sur $(AC)$.${f}On donne $AB = ${a}$, $AC = ${b}$ et $AH = ${h}$. Calculer la longueur $AK$.`, answer: rep(k),
hint1: `Écris $${D('AB', 'AC')}$ de deux façons, en projetant $C$, puis en projetant $B$.`, hint2: 'On obtient $AB \\times AH = AC \\times AK$.',
solution: `On projette $C$ sur $(AB)$ : le produit scalaire de $${F('AB')}$ et $${F('AC')}$ est $AB \\times AH = ${a} \\times ${h} = ${a * h}$.\n\nOn projette $B$ sur $(AC)$ : ce même produit scalaire est $AC \\times AK = ${b} \\times AK$.\n\nDonc $AK = \\dfrac{${a * h}}{${b}} = ${nb(k)}$.`,
fautes: [{ a: rep(b * h, a), m: 'Le quotient est à revoir : $AB$ va avec $AH$, et $AC$ va avec $AK$.' }, { a: String(a * h), m: 'C\'est la valeur du produit scalaire. Il reste à l\'écrire avec $AK$.' }, { a: String(h), m: 'C\'est la longueur $AH$. Les deux projetés ne sont pas à la même distance de $A$.' }, { a: rep(b - k), m: 'C\'est la longueur $KC$. On demande la distance de $K$ au point $A$.' }]
});
}
],
4: [
() => {
const [a, b, e] = cherche(() => [rnd(6, 14), rnd(4, 10), rnd(2, 11)], ([x, y, z]) => { const v = z * (x - z) / y; return z < x - 1 && x > y && v <= 0.85 * y && v >= 0.2 * y && Number.isInteger(20 * v) && ![z, x - z, y, y - v].includes(v) && 2 * z !== x && dist(v, y * (x - z) / z, z * y / (x - z), z * (x - z), z * x / y, y - v); }), v = e * (a - e) / b;
const f = rectangle(a, b, { E: [e, 0], F: [a, v] }, [['D', 'E'], ['E', 'F']], [], 'Rectangle ABCD. E est un point du côté [AB], F un point du côté [BC]. Les segments [DE] et [EF] sont perpendiculaires.', (P) => droit(P.E, P.D, P.F));
return exo({
title: 'Un angle droit dans un rectangle', skill: 'Traduire une perpendicularité pour trouver une longueur',
statement: `$ABCD$ est un rectangle avec $AB = ${a}$ et $AD = ${b}$. Le point $E$ de $[AB]$ vérifie $AE = ${e}$. Le point $F$ de $[BC]$ est placé pour que $(DE) \\perp (EF)$.${f}Calculer $BF$. Ne pas arrondir.`, answer: rep(v), acceptedAnswers: [rep(e * (a - e), b)],
hint1: 'Place un repère orthonormé d\'origine $A$, avec $B$ sur l\'axe des abscisses. Note $F' + `(${a} ; y)$.`, hint2: `On a $${F('ED')}${co(-e, b)}$ et $${F('EF')}${co(a - e, 'y')}$. Leur produit scalaire est nul.`,
solution: `Dans un repère orthonormé d'origine $A$ : $D(0 ; ${b})$, $E(${e} ; 0)$ et $F(${a} ; y)$, avec $y = BF$.\n\nDonc $${F('ED')}${co(-e, b)}$ et $${F('EF')}${co(a - e, 'y')}$. L'angle est droit : le produit scalaire est nul.\n\nOn résout $-${e} \\times ${a - e} + ${b}y = 0$ : $y = \\dfrac{${e * (a - e)}}{${b}} = ${nb(v)}$.\n\nOn trouve $BF = ${nb(v)}$.`,
fautes: [{ a: rep(b * (a - e), e), m: 'C\'est ce qu\'on obtient avec des quotients mal associés. Écris les coordonnées des deux vecteurs qui partent de $E$, puis leur produit scalaire.' }, { a: rep(e * b, a - e), m: 'Vérifie ton équation : dans le produit scalaire, on multiplie les abscisses entre elles et les ordonnées entre elles.' }, { a: String(e * (a - e)), m: 'Il reste une division : l\'inconnue $y$ est encore multipliée par un nombre.' }, { a: rep(b - v), m: 'C\'est la longueur $CF$. On demande $BF$.' }]
});
},
() => {
const K = pick(['A', 'E', 'F']), vu = (Q, k) => 'AEF'.replace(k, '').split('').map((z) => [Q[z][0] - Q[k][0], Q[z][1] - Q[k][1]]), ps2 = (M, R) => M[0] * R[0] + M[1] * R[1], n2 = (M) => ps2(M, M);
const an = (Q, k) => { const [M, R] = vu(Q, k); return Math.acos(ps2(M, R) / Math.sqrt(n2(M) * n2(R))) * 180 / Math.PI; };
const [a, b, p, r] = cherche(() => [rnd(5, 12), rnd(4, 10), rnd(1, 8), rnd(1, 10)], ([x, y, i, j]) => { const t = ['A', 'E', 'F'].map((k) => an({ A: [0, 0], E: [x, i], F: [j, y] }, k)), v = an({ A: [0, 0], E: [x, i], F: [j, y] }, K); return x !== y && y - i > 1 && x - j > 1 && v > 15 && v < 125 && Math.abs(v % 1 - 0.5) > 0.06 && dist(...t.map(Math.round), 90, 45); });
const Q = { A: [0, 0], E: [a, p], F: [r, b] }, [m, n] = 'AEF'.replace(K, ''), [M, R] = vu(Q, K), ps = ps2(M, R), v = Math.round(an(Q, K)), rac = (z) => { const k = Math.sqrt(n2(z)); return Number.isInteger(k) ? k : `\\sqrt{${n2(z)}}`; };
const f = rectangle(a, b, { E: [a, p], F: [r, b] }, [[K, m], [K, n]], [], `Rectangle ABCD. E est sur le côté [BC], F est sur le côté [CD]. On a tracé [${K}${m}] et [${K}${n}], et marqué l'angle de sommet ${K}.`, (P) => angle(P[K], P[m], P[n], '?'));
return exo({
title: 'Mesurer un angle dans un rectangle', skill: 'Choisir un repère et calculer un angle',
statement: `$ABCD$ est un rectangle avec $AB = ${a}$ et $AD = ${b}$. Le point $E$ de $[BC]$ vérifie $BE = ${p}$. Le point $F$ de $[CD]$ vérifie $DF = ${r}$.${f}Quelle est la mesure de l'angle $\\widehat{${m}${K}${n}}$, arrondie au degré ?`, answer: String(v),
hint1: 'Choisis un repère orthonormé d\'origine $A$ et calcule les coordonnées des deux vecteurs qui partent du sommet de l\'angle.', hint2: `On trouve $${F(K + m)}${co(...M)}$ et $${F(K + n)}${co(...R)}$. Calcule leur produit scalaire et leurs normes.`,
solution: `Dans un repère orthonormé d'origine $A$, on a $E(${a} ; ${p})$ et $F(${r} ; ${b})$. Donc $${F(K + m)}${co(...M)}$ et $${F(K + n)}${co(...R)}$.\n\nLe produit scalaire est $${par(M[0])} \\times ${par(R[0])} + ${par(M[1])} \\times ${par(R[1])} = ${ps}$. Les normes sont $${rac(M)}$ et $${rac(R)}$.\n\nLe cosinus de l'angle est $\\dfrac{${ps}}{${rac(M)} \\times ${rac(R)}}$, et la calculatrice donne un angle d'environ $${v}^\\circ$.`,
fautes: [{ a: String(180 - v), m: 'Vérifie le signe du produit scalaire : les deux vecteurs partent-ils bien du sommet de l\'angle ?' }, { a: [m, n].map((k) => String(Math.round(an(Q, k)))), m: `C'est un autre angle du triangle $AEF$. Ici, le sommet est $${K}$ : les deux vecteurs partent de ce point.` }]
});
},
() => {
const [A, B, K, I] = pick([['A', 'B', 'C', 'I'], ['M', 'N', 'P', 'J'], ['R', 'S', 'T', 'K'], ['E', 'F', 'G', 'H']]), b = F(A + B), c = F(A + K), z = F(B + K), m = F(A + I);
const o = pick([
{ sujet: `$${A}${B}${K}$ est un triangle isocèle en $${A}$, et $${I}$ est le milieu de $[${B}${K}]$. On veut démontrer que $(${A}${I}) \\perp (${B}${K})$.`, retenir: 'Pour prouver une perpendicularité sans repère, on décompose les deux vecteurs, on développe leur produit scalaire et on montre qu\'il est nul.',
etapes: [`On décompose les deux vecteurs : $${m} = \\dfrac{1}{2}(${b} + ${c})$, car $${I}$ est un milieu, et $${z} = ${c} - ${b}$.`, `Avec ces deux égalités, $${m} \\cdot ${z} = \\dfrac{1}{2}(${b} + ${c}) \\cdot (${c} - ${b})$.`, `On développe le membre de droite : on obtient $\\dfrac{1}{2}(${A}${K}^2 - ${A}${B}^2)$.`, `Cette différence de carrés est nulle, car $${A}${B} = ${A}${K}$.`, `Le produit scalaire $${m} \\cdot ${z}$ est donc nul : les droites sont perpendiculaires.`] },
{ sujet: `$${A}${B}${K}$ est un triangle rectangle en $${A}$. On veut retrouver le théorème de Pythagore avec le produit scalaire.`, retenir: 'Le théorème de Pythagore est le cas où le double produit du développement est nul.',
etapes: [`Avec la relation de Chasles, on écrit $${z} = ${c} - ${b}$.`, `On prend le carré des normes dans cette égalité : $${B}${K}^2 = \\|${c} - ${b}\\|^2$.`, `On développe ce carré : il vaut $${A}${K}^2 - 2\\,${c} \\cdot ${b} + ${A}${B}^2$.`, `Dans ce développement, le terme $${c} \\cdot ${b}$ est nul, car l'angle en $${A}$ est droit.`, `Il reste $${B}${K}^2 = ${A}${K}^2 + ${A}${B}^2$.`] },
{ sujet: `$${A}${B}${K}${I}$ est un parallélogramme dont les diagonales ont la même longueur. On veut démontrer que c'est un rectangle. On pose $${U} = ${b}$ et $${W} = ${F(A + I)}$.`, retenir: 'Une égalité de longueurs se traduit par une égalité de carrés de normes, qu\'on sait développer.',
etapes: [`On exprime les diagonales avec $${U}$ et $${W}$ : $${c} = ${U} + ${W}$ et $${F(I + B)} = ${U} - ${W}$.`, `Ces deux vecteurs ont la même norme, donc $${N(`${U} + ${W}`)}^2 = ${N(`${U} - ${W}`)}^2$.`, `On développe les deux membres, puis on simplifie : $2\\,${UV} = -2\\,${UV}$.`, `Cette dernière égalité n'est possible que si $${UV} = 0$.`, `Deux côtés consécutifs sont donc perpendiculaires : le parallélogramme est un rectangle.`] }
]);
return ordre({ titre: 'Remettre dans l\'ordre une démonstration vectorielle', competence: 'Démontrer avec le produit scalaire', indice: 'Commence par l\'étape qui exprime des vecteurs. Puis cherche, pour chaque étape, ce qu\'elle utilise.', ...o });
},
() => {
const a = rnd(2, 6), b = rnd(2, 6, [a]), k = rnd(2, 5), sg = pick([-1, 1]), BORNE = `Le cosinus reste entre $-1$ et $1$ : le produit scalaire peut prendre toutes les valeurs de $${-a * b}$ à $${a * b}$, et aucune autre.`, H = [
[[`Si $${UV} = 0$, alors $${N(`${U} + ${W}`)} = ${N(`${U} - ${W}`)}$.`, true, 'Les deux carrés de normes ne diffèrent que par le signe du double produit, ici nul.'], [`Si $${UV} = 0$, alors $${N(`${U} + ${W}`)} = ${N(U)} + ${N(W)}$.`, false, `Ce sont les carrés qui s'ajoutent : la diagonale d'un rectangle est plus courte que la somme de deux côtés.`]],
[[`Si $${N(U)} = ${a}$ et $${N(W)} = ${b}$, alors $${UV}$ peut valoir $${sg * (a * b - 1)}$.`, true, BORNE], [`Si $${N(U)} = ${a}$ et $${N(W)} = ${b}$, alors $${UV}$ peut valoir $${sg * (a * b + 1)}$.`, false, BORNE]],
[[`Si $${U}$ et $${W}$ sont orthogonaux à $${Z}$, alors $${U} + ${W}$ l'est aussi.`, true, 'Par bilinéarité, le produit scalaire de la somme est la somme de deux produits scalaires nuls.'], [`Si $${U} \\cdot ${W} > 0$ et $${W} \\cdot ${Z} > 0$, alors $${U} \\cdot ${Z} > 0$.`, false, 'Avec $\\vec{u}(1 ; -2)$, $\\vec{v}(1 ; 0)$ et $\\vec{w}(1 ; 2)$, les deux premiers valent $1$ et le dernier $-3$.']],
[[`$(${k}${U}) \\cdot (${k}${W}) = ${k * k}\\,${UV}$`, true, `Chacun des deux facteurs $${k}$ sort du produit scalaire.`], [`$(${k}${U}) \\cdot (${k}${W}) = ${k}\\,${UV}$`, false, `Chacun des deux facteurs $${k}$ sort du produit scalaire : on multiplie par $${k * k}$.`]],
[[`Si $${UV} = -${N(U)} \\times ${N(W)}$, alors $${U}$ et $${W}$ sont colinéaires.`, true, 'Si aucun n\'est nul, le cosinus vaut $-1$ : ils sont de sens contraires. Et le vecteur nul est colinéaire à tout vecteur.'], [`$(${UV})^2 = ${N(U)}^2 \\times ${N(W)}^2$`, false, 'Il manque le carré du cosinus. L\'égalité est fausse pour deux vecteurs non nuls et orthogonaux.']],
[[`$(${U} + ${W}) \\cdot (${U} - ${W}) = ${N(U)}^2 - ${N(W)}^2$`, true, 'Quand on développe, les deux termes en $\\vec{u} \\cdot \\vec{v}$ s\'annulent.'], [`$(${U} - ${W}) \\cdot (${U} - ${W}) = ${N(U)}^2 - ${N(W)}^2$`, false, `En développant, on obtient $${N(U)}^2 - 2\\,${UV} + ${N(W)}^2$.`]]
];
const V = cherche(() => tire(H, 5).map((c) => pick(c)), (l) => l.some((x) => x[1]) && l.filter((x) => !x[1]).length >= 2 && l.filter((x) => x[1]).length >= 1);
return multi({
titre: 'Juger des affirmations sur le produit scalaire', competence: 'Raisonner avec les propriétés du produit scalaire',
sujet: `$${U}$, $${W}$ et $${Z}$ sont des vecteurs quelconques du plan. Une affirmation est juste si elle est vraie pour tous les vecteurs possibles.`, question: 'Quelles affirmations sont justes ?',
propositions: V.map(([t, v, p]) => ({ t, v, p })), indice: 'Développe quand c\'est possible. Sinon, essaie avec des vecteurs simples, par exemple perpendiculaires.', indice2: 'Pour montrer qu\'une affirmation est fausse, un seul contre-exemple suffit.'
});
},
() => {
const [x, y, r, t] = pick([[3, 5, 7, 60], [7, 8, 13, 60], [5, 16, 19, 60], [6, 10, 14, 60], [9, 15, 21, 60], [14, 16, 26, 60], [11, 24, 31, 60], [3, 8, 7, 120], [5, 8, 7, 120], [6, 16, 14, 120], [10, 16, 14, 120], [8, 15, 13, 120], [7, 15, 13, 120], [5, 21, 19, 120], [16, 21, 19, 120], [9, 24, 21, 120], [15, 24, 21, 120], [12, 20, 28, 60], [15, 25, 35, 60], [10, 32, 38, 60], [12, 32, 28, 120], [20, 32, 28, 120], [11, 35, 31, 120], [24, 35, 31, 120], [16, 30, 26, 120], [14, 30, 26, 120]]), [a, b] = melange([x, y]), p = t === 60 ? a * b / 2 : -a * b / 2, R = t * Math.PI / 180;
const f = triangle({ A: [0, 0], B: [a, 0], C: [b * Math.cos(R), b * Math.sin(R)] }, { cotes: { AB: String(a), AC: String(b) }, l: 230, h: 150, dit: `Triangle ABC. AB = ${a}, AC = ${b}, angle A : ${t} degrés. I est le milieu du côté [BC], et le segment [AI] est tracé en pointillés.`,
plus: (P) => { const I = [(P.B[0] + P.C[0]) / 2, (P.B[1] + P.C[1]) / 2]; return tr(P.A, I, { c: C.rouge, w: 2, d: '6 4' }) + point(I, C.rouge) + nom(I, 'I', P.A, { c: C.rouge }); } });
return exo({
title: 'Longueur d\'une médiane', skill: 'Calculer une longueur avec le carré scalaire',
statement: `Dans le triangle $ABC$, $AB = ${a}$, $AC = ${b}$ et $\\widehat{BAC} = ${t}^\\circ$. Le point $I$ est le milieu de $[BC]$.${f}Calculer la longueur $AI$. Ne pas arrondir.`, answer: rep(r / 2),
hint1: `Exprime $${F('AI')}$ avec $${F('AB')}$ et $${F('AC')}$.`, hint2: `$${F('AB')} + ${F('AC')} = 2\\,${F('AI')}$. Développe le carré de la norme de cette somme.`,
solution: `Comme $I$ est le milieu de $[BC]$, on a $2\\,${F('AI')} = ${F('AB')} + ${F('AC')}$. On prend le carré des normes et on développe :\n$$4AI^2 = AB^2 + 2\\,${D('AB', 'AC')} + AC^2$$\n\nLe produit scalaire vaut $${a} \\times ${b} \\times \\cos(${t}^\\circ) = ${nb(p)}$.\n\nDonc :\n$$4AI^2 = ${a * a} ${plus(2 * p)} + ${b * b} = ${r * r}$$\n\nAinsi $2AI = ${r}$, et $AI = ${nb(r / 2)}$.`,
fautes: [{ a: String(r), m: 'C\'est la norme de la somme des deux vecteurs, soit $2AI$. Il reste une étape.' }, { a: String(r * r), m: 'C\'est la valeur de $4AI^2$. Il reste deux étapes pour obtenir la longueur.' }, { a: rep((a + b) / 2), m: 'La longueur de la médiane n\'est pas la moyenne des deux côtés : ce sont les vecteurs qu\'on additionne.' }, { a: rep(r * r / 4), m: 'C\'est le carré de $AI$. Il reste à prendre la racine carrée.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1G2"] = "816ee0";
