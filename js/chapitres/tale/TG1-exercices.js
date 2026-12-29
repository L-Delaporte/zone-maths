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
_TGSX_cases(P, u, v = 't') {
return `\\begin{cases} x = ${this.poly([[P[0], ''], [u[0], v]])} \\\\ y = ${this.poly([[P[1], ''], [u[1], v]])} \\\\ z = ${this.poly([[P[2], ''], [u[2], v]])} \\end{cases}`;
},
_TGSX_minus(v, x0) {
return x0 === 0 ? v : `${v} - ${this.paren(x0)}`;
},
gen_TG1(tier) {
const xq = this._lyX('TG1', tier, [4, 3, 2, 2][tier - 1]); if (xq) return xq;
const V = (v) => this._TGSX_vec(v);
if (tier === 1) {
const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
let u;
do { u = this._TGSX_randVec(-4, 4); } while (u.filter((x) => x !== 0).length < 2);
const onLine = (P) => this._TGSX_colin([P[0] - A[0], P[1] - A[1], P[2] - A[2]], u);
const fam = this.randInt(1, 4);
if (fam === 1) {
const ans = `$${this._TGSX_cases(A, u)}$`;
const cands = [];
if (!(this._TGSX_colin(A, u) && onLine(u))) cands.push(`$${this._TGSX_cases(u, A)}$`);
const i = u.findIndex((x) => x !== 0);
const u2 = [...u]; u2[i] = -u2[i];
if (!this._TGSX_colin(u2, u)) cands.push(`$${this._TGSX_cases(A, u2)}$`);
const P3 = [A[1], A[0], A[2]];
if (!onLine(P3)) cands.push(`$${this._TGSX_cases(P3, u)}$`);
const P4 = [-A[0], -A[1], -A[2]];
if (!onLine(P4)) cands.push(`$${this._TGSX_cases(P4, u)}$`);
const u5 = [u[1], u[0], u[2]];
if (!this._TGSX_colin(u5, u)) cands.push(`$${this._TGSX_cases(A, u5)}$`);
cands.push(`$${this.poly([[u[0], 'x'], [u[1], 'y'], [u[2], 'z']])} = 0$`);
return this.makeMcq('TG1', 1, 'Représentation paramétrique d\'une droite de l\'espace',
"Écrire une représentation paramétrique à partir d'un point et d'un vecteur directeur",
`Dans un repère de l'espace, on considère la droite $D$ passant par $A${V(A)}$ et de vecteur directeur $\\vec{u}${V(u)}$. Laquelle de ces écritures est une représentation paramétrique de $D$ (avec $t \\in \\mathbb{R}$) ?`,
ans, cands,
"$M(x ; y ; z) \\in D$ si et seulement s'il existe un réel $t$ tel que $\\overrightarrow{AM} = t\\vec{u}$.",
"Les termes constants sont les coordonnées de $A$, les coefficients de $t$ celles de $\\vec{u}$.",
`$\\overrightarrow{AM} = t\\vec{u}$ donne $x - x_A = t x_u$, etc. D'où ${ans} avec $t \\in \\mathbb{R}$.`
);
}
if (fam === 2) {
const t0 = this.randChoice([-3, -2, -1, 2, 3]);
const P = A.map((x, i) => x + t0 * u[i]);
const cands = [
V(A.map((x, i) => x - t0 * u[i])),
V(u.map((x, i) => x + t0 * A[i])),
V(A.map((x, i) => x + (t0 + 1) * u[i])),
V(A.map((x, i) => t0 * x + u[i]))
].map((s) => `$M${s}$`);
return this.makeMcq('TG1', 1, 'Point d\'une droite de paramètre donné',
"Calculer les coordonnées d'un point à partir d'une représentation paramétrique",
`La droite $D$ admet pour représentation paramétrique $${this._TGSX_cases(A, u)}$, $t \\in \\mathbb{R}$. Quelles sont les coordonnées du point $M$ de $D$ de paramètre $t = ${t0}$ ?`,
`$M${V(P)}$`, cands,
"Remplace $t$ par sa valeur dans chacune des trois équations.",
`Calcule par exemple $y = ${this.poly([[A[1], ''], [u[1], 't']])}$ pour $t = ${t0}$.`,
`Avec $t = ${t0}$ : ` + ['x', 'y', 'z'].map((c, i) => (u[i] === 0 ? `$${c} = ${P[i]}$` : `$${c} = ${(A[i] === 0 ? '' : A[i] + ' + ') + this.paren(u[i]) + ' \\times ' + this.paren(t0)} = ${P[i]}$`)).join(', ') + `. Donc $M${V(P)}$.`
);
}
if (fam === 4) {
const Mp = A.map((x, i) => x + u[i]);
const c = ['x', 'y', 'z'];
const j = u.findIndex((x) => x !== 0);
const Ms = (P) => `$M'${V(P)}$`;
const cands = [A.map((x, i) => x - u[i]), u.map((x, i) => x - A[i]), [A[0] + u[0], A[1] + u[1], A[2] - u[2]], [A[1] + u[0], A[0] + u[1], A[2] + u[2]], A.map((x, i) => x + 2 * u[i])]
.filter((P) => P.some((x, i) => x !== Mp[i])).map(Ms);
return this.makeMcq('TG1', 1, 'Image d\'un point par une translation de l\'espace',
"Calculer les coordonnées de l'image d'un point par une translation",
`Dans un repère de l'espace, on donne le point $M${V(A)}$ et le vecteur $\\vec{u}${V(u)}$. Quelles sont les coordonnées de l'image $M'$ de $M$ par la translation de vecteur $\\vec{u}$ ?`,
Ms(Mp), cands,
"$M'$ est défini par l'égalité $\\overrightarrow{MM'} = \\vec{u}$.",
`Par exemple, $${c[j]}_{M'} = ${A[j]} + ${this.paren(u[j])}$ ; fais de même pour les autres coordonnées.`,
`$\\overrightarrow{MM'} = \\vec{u}$ donne ${[0, 1, 2].map((i) => `$${c[i]}_{M'} = ${A[i]}${u[i] === 0 ? '' : ` + ${this.paren(u[i])} = ${Mp[i]}`}$`).join(', ')}. Donc $M'${V(Mp)}$.`
);
}
const B = [this.randInt(-5, 5), this.randInt(-5, 5), this.randInt(-5, 5)];
if (B.every((x, i) => x === A[i])) B[0] += 1;
const AB = B.map((x, i) => x - A[i]);
return this.makeMcq('TG1', 1, 'Coordonnées d\'un vecteur de l\'espace',
"Calculer $\\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$",
`Dans un repère de l'espace, on donne $A${V(A)}$ et $B${V(B)}$. Quelles sont les coordonnées du vecteur $\\overrightarrow{AB}$ ?`,
`$\\overrightarrow{AB}${V(AB)}$`,
[`$\\overrightarrow{AB}${V(AB.map((x) => -x))}$`, `$\\overrightarrow{AB}${V(A.map((x, i) => x + B[i]))}$`, `$\\overrightarrow{AB}${V([AB[0], AB[1], -AB[2]])}$`, `$\\overrightarrow{AB}${V([AB[1], AB[0], AB[2]])}$`],
"On soustrait les coordonnées de l'origine $A$ à celles de l'extrémité $B$.",
"$\\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$.",
`$\\overrightarrow{AB}(${[0, 1, 2].map((i) => this._TGSX_minus(String(B[i]), A[i])).join(' ; ')})$, soit $\\overrightarrow{AB}${V(AB)}$.`
);
}
if (tier === 2) {
const r2 = Math.random();
if (r2 < 0.34) {
const [kn, kd] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 2], [-1, 2], [2, 1], [-1, 1], [3, 4]]);
const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
let AB;
do { AB = [this.randInt(-2, 2) * kd, this.randInt(-2, 2) * kd, this.randInt(-2, 2) * kd]; } while (AB.filter((x) => x !== 0).length < 2);
const B = A.map((x, i) => x + AB[i]);
const M = A.map((x, i) => x + kn * AB[i] / kd);
const kt = kd === 1 ? (kn === 1 ? '' : kn === -1 ? '-' : String(kn)) : this.frac(kn, kd);
const Ms = (P) => `$M${V(P)}$`;
return this.makeMcq('TG1', 2, 'Point défini par une égalité vectorielle',
'Traduire une égalité vectorielle en coordonnées',
`Dans un repère de l'espace, on donne $A${V(A)}$ et $B${V(B)}$. Déterminer les coordonnées du point $M$ tel que $\\overrightarrow{AM} = ${kt}\\overrightarrow{AB}$.`,
Ms(M),
[B.map((x, i) => x + kn * AB[i] / kd), A.map((x, i) => kn * AB[i] / kd + 0 * x), A.map((x, i) => x - kn * AB[i] / kd), B.map((x, i) => x - kn * AB[i] / kd)]
.filter((P) => P.some((x, i) => x !== M[i])).map(Ms),
'Calcule d\'abord les coordonnées de $\\overrightarrow{AB}$.',
`$\\overrightarrow{AM} = ${kt}\\overrightarrow{AB}$ s'écrit $x_M - x_A = ${kt === '-' ? '-' : kt + ' \\times '}(x_B - x_A)$, et de même pour $y$ et $z$.`,
`$\\overrightarrow{AB}${V(AB)}$, donc $\\overrightarrow{AM}${V(AB.map((x) => kn * x / kd))}$. On ajoute ces coordonnées à celles de $A$ : $M${V(M)}$.`
);
}
if (r2 < 0.67) {
let u;
do { u = this._TGSX_randVec(-4, 4); } while (u.some((x) => x === 0));
const k = this.randChoice([-3, -2, 2, 3]);
const pos = this.randInt(0, 2);
const v = u.map((x) => k * x);
const m = v[pos];
const vs = v.map((x, i) => (i === pos ? 'm' : String(x)));
return this.makeMcq('TG1', 2, 'Vecteurs colinéaires de l\'espace',
"Déterminer un paramètre pour que deux vecteurs soient colinéaires",
`On donne $\\vec{u}${V(u)}$ et $\\vec{v}(${vs.join(' ; ')})$. Pour quelle valeur du réel $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires ?`,
`$m = ${m}$`,
[`$m = ${u[pos]}$`, `$m = ${-m}$`, `$m = ${m + k}$`, `$m = ${k}$`],
"Deux vecteurs sont colinéaires s'il existe un réel $k$ tel que $\\vec{v} = k\\vec{u}$.",
"Détermine $k$ grâce aux coordonnées connues, puis déduis $m$.",
`Les coordonnées connues donnent $k = ${k}$ (par exemple $${v[(pos + 1) % 3]} = ${k} \\times ${this.paren(u[(pos + 1) % 3])}$). Il faut donc $m = ${k} \\times ${this.paren(u[pos])} = ${m}$.`
);
}
const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
let AB;
do { AB = this._TGSX_randVec(-3, 3); } while (AB.filter((x) => x !== 0).length < 2);
const B = A.map((x, i) => x + AB[i]);
const aligned = this.randInt(0, 1) === 1;
const k = this.randChoice([-2, -1, 2, 3]);
let AC = AB.map((x) => k * x);
if (!aligned) {
const i = this.randInt(0, 2);
AC = [...AC]; AC[i] += this.randChoice([-1, 1]);
if (this._TGSX_colin(AC, AB)) AC[(i + 1) % 3] += 1;
}
const C = A.map((x, i) => x + AC[i]);
const no = 'Non, les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires';
const yes = (kk) => `Oui, car $\\overrightarrow{AC} = ${this.coefStr(kk, '\\overrightarrow{AB}')}$`;
const ans = aligned ? yes(k) : no;
const others = [-2, -1, 2, 3, -3].filter((x) => !aligned || x !== k).map(yes);
if (aligned) others.unshift(no);
return this.makeMcq('TG1', 2, 'Alignement de trois points de l\'espace',
"Tester la colinéarité de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$",
`On donne $A${V(A)}$, $B${V(B)}$ et $C${V(C)}$. Les points $A$, $B$ et $C$ sont-ils alignés ?`,
ans, others.slice(0, 4),
"Calcule les coordonnées de $\\overrightarrow{AB}$ et de $\\overrightarrow{AC}$.",
"Cherche un réel $k$ tel que $\\overrightarrow{AC} = k\\overrightarrow{AB}$ pour les trois coordonnées à la fois.",
`$\\overrightarrow{AB}${V(AB)}$ et $\\overrightarrow{AC}${V(AC)}$. ` + (aligned
? `On constate que $\\overrightarrow{AC} = ${this.coefStr(k, '\\overrightarrow{AB}')}$ : les vecteurs sont colinéaires et les points $A$, $B$, $C$ sont alignés.`
: 'Aucun réel $k$ ne vérifie $\\overrightarrow{AC} = k\\overrightarrow{AB}$ pour les trois coordonnées : les points ne sont pas alignés.')
);
}
if (tier === 3) {
if (Math.random() < 0.45) {
const i = this.randInt(0, 2);
const names = ['(yOz)', '(xOz)', '(xOy)']; const vn = ['x', 'y', 'z'];
let u;
do { u = this._TGSX_randVec(-3, 3); } while (u[i] === 0 || u.filter((x) => x !== 0).length < 2);
const t0 = this.randNonZero(-3, 3);
const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
A[i] = -t0 * u[i];
const P = A.map((x, j) => x + t0 * u[j]);
const Is = (Q) => `$I${V(Q)}$`;
const ds = [A.map((x, j) => x - t0 * u[j]), A.map((x, j) => (j === i ? 0 : x)), A.map((x, j) => x + (t0 + 1) * u[j]), u.map((x, j) => x + t0 * A[j])]
.filter((Q) => Q.some((x, j) => x !== P[j]));
return this.makeMcq('TG1', 3, 'Intersection d\'une droite et d\'un plan de coordonnées',
'Utiliser une représentation paramétrique pour trouver un point d\'intersection',
`La droite $D$ admet pour représentation paramétrique $${this._TGSX_cases(A, u)}$, $t \\in \\mathbb{R}$. Déterminer les coordonnées du point d'intersection $I$ de $D$ avec le plan ${names[i]} d'équation $${vn[i]} = 0$.`,
Is(P), ds.map(Is),
`Un point de $D$ appartient au plan ${names[i]} lorsque sa coordonnée $${vn[i]}$ est nulle.`,
`Résous $${this.poly([[A[i], ''], [u[i], 't']])} = 0$ pour trouver le paramètre $t$.`,
`$${this.poly([[A[i], ''], [u[i], 't']])} = 0 \\iff t = ${t0}$. En remplaçant $t$ par $${t0}$ dans la représentation paramétrique, on obtient $I${V(P)}$.`
);
}
let u; let v;
do { u = this._TGSX_randVec(-2, 3); v = this._TGSX_randVec(-2, 3); } while (this._TGSX_colin(u, v));
const al = this.randChoice([-3, -2, -1, 1, 2, 3]);
let be;
do { be = this.randChoice([-3, -2, -1, 1, 2, 3]); } while (be === al);
const w = u.map((x, i) => al * x + be * v[i]);
const comb = (a, b) => `$\\vec{w} = ${this.poly([[a, '\\vec{u}'], [b, '\\vec{v}']])}$`;
return this._Tx(this.makeMcq('TG1', 3, 'Décomposition d\'un vecteur : coplanarité',
"Exprimer un vecteur comme combinaison linéaire de deux autres",
`On donne $\\vec{u}${V(u)}$, $\\vec{v}${V(v)}$ et $\\vec{w}${V(w)}$. Les vecteurs $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires. Trouver les réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$ (ce qui prouve que $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ sont coplanaires).`,
comb(al, be),
[comb(be, al), comb(-al, be), comb(al, -be), comb(al + 1, be), comb(al, be - 1)],
"Écris le système de trois équations à deux inconnues $a$ et $b$.",
"Résous avec deux équations, puis vérifie la troisième.",
`On cherche $a$, $b$ tels que ${[0, 1, 2].filter((i) => u[i] || v[i]).map((i) => `$${w[i]} = ${this.poly([[u[i], 'a'], [v[i], 'b']])}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}${[0, 1, 2].some((i) => !u[i] && !v[i]) ? ' (la coordonnée nulle pour les trois vecteurs n\'impose aucune condition)' : ''}. On trouve $a = ${al}$ et $b = ${be}$, qui vérifient ${[0, 1, 2].filter((i) => u[i] || v[i]).length === 3 ? 'les trois équations' : 'ces équations'} : ${comb(al, be)}. Les trois vecteurs sont donc coplanaires.`
), [al, be], 'Saisir le couple (a ; b).');
}
if (Math.random() < 0.4) {
let u; let v; let i; let det;
do {
u = this._TGSX_randVec(-3, 3); v = this._TGSX_randVec(-3, 3); i = this.randInt(0, 2);
const [j, k] = [0, 1, 2].filter((x) => x !== i);
det = u[j] * v[k] - u[k] * v[j];
} while (this._TGSX_colin(u, v) || det === 0);
const al = this.randNonZero(-3, 3); const be = this.randNonZero(-3, 3);
const w = u.map((x, j) => al * x + be * v[j]);
const ws = w.map((x, j) => (j === i ? 'm' : String(x)));
const [j, k] = [0, 1, 2].filter((x) => x !== i);
const c = ['x', 'y', 'z'];
return this.makeMcq('TG1', 4, 'Coplanarité de trois vecteurs : paramètre',
'Déterminer un paramètre pour que trois vecteurs soient coplanaires',
`On donne $\\vec{u}${V(u)}$, $\\vec{v}${V(v)}$ et $\\vec{w}(${ws.join(' ; ')})$, où $m$ est un réel. Les vecteurs $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires. Pour quelle valeur de $m$ les vecteurs $\\vec{u}$, $\\vec{v}$ et $\\vec{w}$ sont-ils coplanaires ?`,
`$m = ${w[i]}$`,
[al * u[i] - be * v[i], be * u[i] + al * v[i], -w[i], w[i] + 1].filter((x, n, arr) => x !== w[i] && arr.indexOf(x) === n).map((x) => `$m = ${x}$`),
'Les trois vecteurs sont coplanaires si et seulement s\'il existe des réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$.',
`Détermine $a$ et $b$ avec les coordonnées $${c[j]}$ et $${c[k]}$, puis calcule $m$.`,
`Le système $${w[j]} = ${this.poly([[u[j], 'a'], [v[j], 'b']])}$, $${w[k]} = ${this.poly([[u[k], 'a'], [v[k], 'b']])}$ a pour unique solution $a = ${al}$, $b = ${be}$. La coordonnée $${c[i]}$ impose alors $m = ${al} \\times ${this.paren(u[i])} + ${this.paren(be)} \\times ${this.paren(v[i])} = ${w[i]}$.`
);
}
let u;
do { u = this._TGSX_randVec(-2, 3); } while (u.filter((x) => x !== 0).length < 2);
const kind = this.randChoice(['sec', 'sec', 'par', 'gau']);
const P = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
let v; let A; let B;
const t0 = this.randChoice([-2, -1, 1, 2]);
const s0 = this.randChoice([-2, -1, 1, 2]);
if (kind === 'par') {
const kp = this.randChoice([-1, 2, -2]);
v = u.map((x) => kp * x);
A = P;
let w;
do { w = this._TGSX_randVec(-2, 2); } while (this._TGSX_colin(w, u));
B = A.map((x, i) => x + w[i]);
} else {
do { v = this._TGSX_randVec(-2, 3); } while (this._TGSX_colin(u, v) || v.filter((x) => x !== 0).length < 2);
A = P.map((x, i) => x - t0 * u[i]);
if (kind === 'sec') {
B = P.map((x, i) => x - s0 * v[i]);
} else {
let w;
do { w = this._TGSX_randVec(-2, 2); } while (this._TGSX_dot(this._TGSX_cross(u, v), w) === 0);
B = P.map((x, i) => x - s0 * v[i] + w[i]);
}
}
const SEC = (Q) => `Elles sont sécantes en $I${V(Q)}$`;
const PAR = 'Elles sont strictement parallèles';
const GAU = 'Elles sont non coplanaires';
const CONF = 'Elles sont confondues';
const ans = kind === 'sec' ? SEC(P) : kind === 'par' ? PAR : GAU;
const wrongP = P.map((x, i) => x + (i === 0 ? 1 : 0));
const dists = [SEC(kind === 'sec' ? wrongP : A), PAR, GAU, CONF].filter((d) => d !== ans);
let sol;
if (kind === 'par') {
sol = `Les vecteurs directeurs $${this._TGSX_vec(u)}$ et $${this._TGSX_vec(v)}$ sont colinéaires : les droites sont parallèles. Le point $B${V(B)}$ de $D_2$ n'appartient pas à $D_1$ (le système $\\overrightarrow{AB} = t\\vec{u}$ n'a pas de solution), donc elles sont strictement parallèles.`;
} else {
const cc = ['x', 'y', 'z'];
const dd = B.map((x, n) => x - A[n]);
const prs = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => {
const det = v[i] * u[j] - u[i] * v[j];
if (det === 0) return null;
const tn = v[i] * dd[j] - dd[i] * v[j]; const sn = u[i] * dd[j] - u[j] * dd[i];
return { i, j, det, tn, sn, ent: tn % det === 0 && sn % det === 0 };
}).filter(Boolean);
const pr = prs.find((p) => p.ent) || prs[0];
const k = 3 - pr.i - pr.j;
const eqT = (n) => `${this.poly([[u[n], 't'], [-v[n], 's']])} = ${dd[n]}`;
const z1 = this.frac(A[k] * pr.det + pr.tn * u[k], pr.det); const z2 = this.frac(B[k] * pr.det + pr.sn * v[k], pr.det);
const debut = `Les vecteurs directeurs $${this._TGSX_vec(u)}$ et $${this._TGSX_vec(v)}$ ne sont pas colinéaires, donc les droites ne sont pas parallèles. On égale les coordonnées : les équations en $${cc[pr.i]}$ et en $${cc[pr.j]}$ donnent le système $${eqT(pr.i)}$ et $${eqT(pr.j)}$, dont l'unique solution est $t = ${this.frac(pr.tn, pr.det)}$ et $s = ${this.frac(pr.sn, pr.det)}$.`;
if (kind === 'sec') sol = `${debut} Pour ces valeurs, la coordonnée $${cc[k]}$ vaut $${z1}$ sur $D_1$ et $${z2}$ sur $D_2$ : l'équation en $${cc[k]}$ est vérifiée. Les droites sont donc sécantes, au point de paramètre $t = ${t0}$ sur $D_1$, c'est-à-dire en $I${V(P)}$.`;
else sol = `${debut} Pour ces valeurs, la coordonnée $${cc[k]}$ vaut $${z1}$ sur $D_1$ et $${z2}$ sur $D_2$ : l'équation en $${cc[k]}$ n'est pas vérifiée, donc les droites n'ont aucun point commun. Elles ne sont ni parallèles ni sécantes : elles sont non coplanaires.`;
}
const q = this.makeMcq('TG1', 4, 'Position relative de deux droites de l\'espace',
"Étudier parallélisme et intersection de deux droites données par des représentations paramétriques",
`On considère les droites $D_1 : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$) et $D_2 : ${this._TGSX_cases(B, v, 's')}$ ($s \\in \\mathbb{R}$). Quelle est leur position relative ?`,
ans, dists,
"Compare d'abord les vecteurs directeurs : sont-ils colinéaires ?",
"S'ils ne le sont pas, résous le système $x_1(t) = x_2(s)$, $y_1(t) = y_2(s)$, $z_1(t) = z_2(s)$.",
sol
);
const ins = 'Si les droites sont sécantes, saisir les coordonnées de leur point d\'intersection sous la forme (x;y;z) ; sinon, saisir « parallèles » ou « non coplanaires ».';
if (kind === 'sec') return this._Tx(q, P, ins);
if (kind === 'par') return this._Tx(q, 'parallèles', ins, ['strictement parallèles', 'parallèles et non confondues', 'parallèles et distinctes', 'parallèles distinctes']);
return this._Tx(q, 'non coplanaires', ins, ['ni parallèles ni sécantes']);
},
_xTG1app(tier) {
let u;
do { u = this._TGSX_randVec(-3, 3); } while (u.filter((x) => x !== 0).length < 2);
const A = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)];
const t0 = this.randNonZero(-3, 3);
const M = A.map((x, i) => x + t0 * u[i]);
const i = this.randInt(0, 2);
const j = [0, 1, 2].find((m) => m !== i && u[m] !== 0);
const nm = ['x', 'y', 'z'];
const Ms = M.map((x, m) => (m === i ? 'm' : String(x)));
return this.makeExact('TG1', tier, 'Appartenance d\'un point à une droite : coordonnée manquante',
'Utiliser une représentation paramétrique pour compléter les coordonnées d\'un point',
`On considère la droite $d : ${this._TGSX_cases(A, u, 't')}$ ($t \\in \\mathbb{R}$). Le point $M(${Ms.join(' ; ')})$ appartient à $d$. Déterminer $m$.`,
String(M[i]),
'Cherche le paramètre $t$ associé à $M$ grâce à une coordonnée connue, puis déduis-en la coordonnée manquante.',
`L'équation en $${nm[j]}$ s'écrit $${this.poly([[A[j], ''], [u[j], 't']])} = ${M[j]}$.`,
`L'équation en $${nm[j]}$ donne $${this.poly([[A[j], ''], [u[j], 't']])} = ${M[j]}$, soit $t = ${t0}$ (on vérifie que la troisième coordonnée est cohérente). ${u[i] === 0 ? `La coordonnée en $${nm[i]}$ des points de $d$ est constante : $m = ${M[i]}$.` : `Alors $m = ${A[i]} + ${this.paren(u[i])} \\times ${this.paren(t0)} = ${M[i]}$.`}`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTG1plan(tier) {
let u; let v;
do { u = this._TGSX_randVec(-2, 2); v = this._TGSX_randVec(-2, 2); } while (u[0] * v[1] - u[1] * v[0] === 0);
const A = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
const s = this.randNonZero(-2, 2); const t = this.randNonZero(-2, 2);
const M = A.map((x, i) => x + s * u[i] + t * v[i]);
const V = (w) => this._TGSX_vec(w);
const eq = (i) => `${this.poly([[u[i], 's'], [v[i], 't']])} = ${M[i] - A[i]}`;
return this.makeExact('TG1', tier, 'Point d\'un plan défini par un point et deux vecteurs : coordonnée manquante',
'Caractériser l\'appartenance d\'un point à un plan par une décomposition vectorielle',
`Le plan $\\mathcal{P}$ passe par $A${V(A)}$ et a pour vecteurs directeurs $\\vec{u}${V(u)}$ et $\\vec{v}${V(v)}$. Le point $M(${M[0]} ; ${M[1]} ; m)$ appartient à $\\mathcal{P}$. Déterminer $m$.`,
String(M[2]),
'$M \\in \\mathcal{P}$ équivaut à l\'existence de réels $s$ et $t$ tels que $\\overrightarrow{AM} = s\\vec{u} + t\\vec{v}$.',
`Les coordonnées en $x$ et en $y$ donnent le système $${eq(0)}$ et $${eq(1)}$.`,
`Les coordonnées en $x$ et en $y$ donnent $${eq(0)}$ et $${eq(1)}$, d'où $s = ${s}$ et $t = ${t}$. Alors $m = ${A[2]} + ${this.paren(s)} \\times ${this.paren(u[2])} + ${this.paren(t)} \\times ${this.paren(v[2])} = ${M[2]}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TG1: { 3: ['_xTG1app'], 4: ['_xTG1plan'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TG1() {
const cas = rnd(1, 3), A = [rnd(-3, 3), rnd(-3, 3), rnd(-4, -1)], u = [rnd(1, 4), rnd(1, 4), rnd(1, 4)], k = rnd(2, 3), e = cas === 3 ? pick([-2, -1, 1, 2]) : 0;
const B = A.map((a, j) => a + u[j]), C = A.map((a, j) => a + k * u[j] + (j === 2 ? e : 0)), w = u[2] + (cas === 1 ? 2 * A[2] : 0), z = C[2] - A[2] + (cas === 2 ? 2 * A[2] : 0);
const pt = (n, v) => `$${n}(${v.join(' ; ')})$`, V = (n, v) => `$\\overrightarrow{${n}}(${v.join(' ; ')})$`, deux = `Les deux premières coordonnées de $\\overrightarrow{AC}$ sont $${k}$ fois celles de $\\overrightarrow{AB}$`;
return {
type: 'relations', sujet: 'points alignés dans l\'espace', intro: `On donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', C)}. ${nom()} étudie l'alignement de ces trois points.`, fausse: cas,
lignes: [{ t: V('AB', [u[0], u[1], w]), c: `${B[2]} - ${par(A[2])} = ${w}` }, { t: V('AC', [k * u[0], k * u[1], z]), c: `${C[2]} - ${par(A[2])} = ${z}` },
cas === 3 ? { t: `${deux}, donc $\\overrightarrow{AC} = ${k}\\overrightarrow{AB}$.`, c: `${z} = ${k}*${w}` } : { t: `${deux}, mais $${z} \\neq ${k} \\times ${par(w)}$.`, c: `${z} \\neq ${k}*${par(w)}` },
{ t: cas === 3 ? 'Les points $A$, $B$ et $C$ sont alignés.' : 'Les points $A$, $B$ et $C$ ne sont pas alignés.', c: `${C[2] - A[2]} ${cas === 3 ? '=' : '\\neq'} ${k}*${u[2]}` }],
pourquoi: cas === 3 ? `Il faut vérifier les **trois** coordonnées : $${k} \\times ${w} = ${k * w}$, et non $${z}$.` : `La troisième coordonnée de $A$ est négative, et on la soustrait : $${cas === 1 ? B[2] : C[2]} - ${par(A[2])} = ${cas === 1 ? u[2] : k * u[2]}$.`,
correction: cas === 3 ? 'Les vecteurs ne sont pas colinéaires : $A$, $B$ et $C$ ne sont pas alignés.' : `${V('AB', u)} et ${V('AC', u.map((x) => k * x))}. Donc $\\overrightarrow{AC} = ${k}\\overrightarrow{AB}$ : les points $A$, $B$ et $C$ sont alignés.`,
demande: cas === 3 ? 'Quelle devrait être la troisième coordonnée de $\\overrightarrow{AC}$ pour que les points soient alignés, sans changer les deux autres ?' : `Quelle est la troisième coordonnée de $\\overrightarrow{${cas === 1 ? 'AB' : 'AC'}}$ ?`,
reponse: cas === 1 ? u[2] : k * u[2], cible: cas === 1 ? `${B[2]} - ${par(A[2])}` : `${k}*${u[2]}`,
indice: 'Refais les soustractions, coordonnée par coordonnée : arrivée moins départ.', indice2: 'Deux vecteurs sont colinéaires si un **même** nombre fait passer de toutes les coordonnées de l\'un à celles de l\'autre.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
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
schema_TG1(tier) {
if (tier > 2) return null;
const edges = ['AB', 'BC', 'CD', 'AD', 'AE', 'BF', 'CG', 'DH', 'EF', 'FG', 'GH', 'EH'], e = pick(tier === 1 ? [...edges, 'AC', 'BD', 'BE', 'BG', 'CF', 'CH', 'DG', 'AH', 'EG', 'FH', 'BH', 'CE', 'DF'] : edges), p1 = pos(CUBE[e[0]]), p2 = pos(CUBE[e[1]]), diag = !edges.includes(e), vu = ['BE', 'BG', 'CF', 'EG', 'FH'].includes(e);
const I = CUBE[e[0]].map((v, i) => (v + CUBE[e[1]][i]) / 2), [ix, iy] = pos(I);
const from = pick('ABCDEFGH'.split('').filter((k) => tier === 1 || !e.includes(k))), P = tier === 1 ? [0, 0, 0] : CUBE[from], V = I.map((v, i) => v - P[i]);
const s = (x) => (Number.isInteger(x) ? String(x) : `${x < 0 ? '-' : ''}1/2`), tx = (x) => (Number.isInteger(x) ? String(x) : `${x < 0 ? '-' : ''}\\frac{1}{2}`);
const fig = cube(`Cube ABCDEFGH. I est le milieu de [${e}].${diag ? ` Ce segment est tracé${vu ? '' : ' en pointillés'}.` : ''}`, `${diag ? `<line x1="${R(p1[0])}" y1="${R(p1[1])}" x2="${R(p2[0])}" y2="${R(p2[1])}" stroke="${RED}" stroke-width="1.8"${vu ? '' : ' stroke-dasharray="6 4"'}/>` : ''}<circle cx="${R(ix)}" cy="${R(iy)}" r="4.5" fill="${RED}"/>` + T(ix + 11, iy + ((p2[0] - p1[0]) * (p2[1] - p1[1]) < 0 ? 16 : -7), 'I', { c: RED }));
return exo({
title: tier === 1 ? 'Coordonnées d\'un milieu dans un cube' : 'Coordonnées d\'un vecteur dans un cube', skill: 'Se repérer dans un cube',
statement: `${fig}$ABCDEFGH$ est un cube et $I$ est le milieu de $[${e}]$. Dans le repère $(A ; \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$, quelles sont les coordonnées ${tier === 1 ? 'du point $I$' : `du vecteur $\\overrightarrow{${from}I}$`} ?\n\n*Écrire (x;y;z), par exemple (1;0;1/2).*`, answer: `(${V.map(s).join(';')})`, placeholder: '(x;y;z)',
hint1: `Pour aller de $${tier === 1 ? 'A' : from}$ à $I$, quels chemins parallèles aux trois arêtes issues de $A$ faut-il suivre ?`, hint2: tier === 1 ? `Écris d'abord les coordonnées de $${e[0]}$ et de $${e[1]}$.` : `Écris les coordonnées de $I$ et de $${from}$, puis soustrais.`,
solution: `$${e[0]}(${CUBE[e[0]].join(' ; ')})$ et $${e[1]}(${CUBE[e[1]].join(' ; ')})$, donc $I\\left(${I.map(tx).join(' ; ')}\\right)$.${tier === 1 ? '' : `\n\n$${from}(${P.join(' ; ')})$, donc $\\overrightarrow{${from}I}\\left(${V.map(tx).join(' ; ')}\\right)$.`}`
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
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const nom = G.atelierFigures.nom;
const F = (s) => `\\overrightarrow{${s}}`, XYZ = ['x', 'y', 'z'];
const TRIPLET = '\n\n*Écrire (x ; y ; z), par exemple (2 ; -1/3 ; 0).*';
const som = (a, b, k = 1) => a.map((x, i) => x + k * b[i]), mul = (k, a) => a.map((x) => k * x), egal = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const det = (a, b, c) => croix(a, b).reduce((s, x, i) => s + x * c[i], 0), colin = (a, b) => croix(a, b).every((x) => Math.abs(x) < 1e-9);
const quot = (x) => { for (let d = 1; d <= 60; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return [Math.round(x * d), d]; return [x, 1]; };
const f = (x) => fr(...quot(x)), V = (v) => { const s = v.map(f).join(' ; '); return s.includes('frac') ? `\\left(${s}\\right)` : `(${s})`; }, R3 = (v) => `(${v.map((x) => rep(...quot(x))).join(';')})`;
const alea = (n, zeros = 1) => cherche(() => [rnd(-n, n), rnd(-n, n), rnd(-n, n)], (v) => v.filter((x) => !x).length <= zeros);
const ter = (k, v) => (k === 1 ? v : k === -1 ? `-${v}` : `${k}${v}`);
const lin = (a, b, t = 't') => (!b ? `${a}` : !a ? ter(b, t) : `${a} ${b < 0 ? '-' : '+'} ${ter(Math.abs(b), t)}`);
const sys = (l) => `\\begin{cases} ${l.map((e, i) => `${XYZ[i]} = ${e}`).join(' \\\\ ')} \\end{cases}`;
const cas = (A, u, t = 't') => sys(A.map((a, i) => lin(a, u[i], t)));
const lu = (s) => {
const l = [...s.matchAll(/[xyz] = ([^\\$]*)/g)].map((m) => m[1].replace(/\s/g, '')), t = l.map((e) => (e.match(/([+-]?\d*)[ts]/) || [0, '0'])[1]);
return { A: l.map((e) => Number(e.replace(/[+-]?\d*[ts]/, '') || 0)), u: t.map((k) => (k === '' || k === '+' ? 1 : k === '-' ? -1 : Number(k))) };
};
const SOM = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
const ECART = [[-12, 14], [6, 18], [14, 6], [13, -7], [-13, 0], [-10, -8], [12, -4], [-6, -9]];
const ABC = 'ABCDEFGH', MNP = 'MNPQRSTU';
const cube = (K, dit, plusieurs, fond = '') => fig(`Cube ${K} en perspective : ${K.slice(0, 4)} est la face du dessous, ${K.slice(4)} celle du dessus, et ${K[4]} est au-dessus de ${K[0]}. ${dit}`,
fond + [[0, 3], [3, 2], [3, 7]].map(([a, b]) => L(...pos(SOM[a]), ...pos(SOM[b]), { d: '5 4', c: C.gris, w: 1.6 })).join('')
+ [[0, 1], [1, 2], [0, 4], [1, 5], [2, 6], [4, 5], [5, 6], [6, 7], [7, 4]].map(([a, b]) => L(...pos(SOM[a]), ...pos(SOM[b]))).join('') + plusieurs
+ SOM.map((s, i) => T(pos(s)[0] + ECART[i][0], pos(s)[1] + ECART[i][1], K[i], { h: 1 })).join(''));
const trace = (a, b, c) => { const [p, q] = [pos(SOM[a]), pos(SOM[b])], u = [(q[0] - p[0]) * 0.12, (q[1] - p[1]) * 0.12]; return L(p[0] - u[0], p[1] - u[1], q[0] + u[0], q[1] + u[1], { c, w: 3.4 }); };
const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]];
const PAIRES = SOM.flatMap((_, a) => SOM.map((__, b) => [a, b])).filter(([a, b]) => a < b);
const vec = ([a, b]) => som(SOM[b], SOM[a], -1), taille = (v) => v.reduce((s, x) => s + x * x, 0);
const TET = { A: [20, 150], B: [150, 190], C: [250, 128], D: [130, 20] }, BASE = { A: [0, 0, 0], B: [1, 0, 0], C: [0, 1, 0], D: [0, 0, 1] };
const surT = (v) => [0, 1].map((i) => TET.A[i] + 'BCD'.split('').reduce((s, k, n) => s + v[n] * (TET[k][i] - TET.A[i]), 0));
const tetra = (dit, dessin) => fig(`Tétraèdre ABCD en perspective, D est en haut. ${dit}`, L(...TET.A, ...TET.C, { d: '5 4', c: C.gris, w: 1.6 })
+ ['AB', 'BC', 'AD', 'BD', 'CD'].map((e) => L(...TET[e[0]], ...TET[e[1]])).join('') + dessin + Object.keys(TET).map((k) => nom(TET[k], k, [140, 115])).join(''));
const fautes = (q, o) => {
const s = q.statement, bon = String(q.answer), trois = (re) => { const m = s.match(re); return m ? m[1].split(';').map((x) => Number(x)) : [0, 0, 0]; };
const point3 = (n) => trois(new RegExp(`${n}\\(([^()]*)\\)`)), D = lu(s), ch = (re) => Number((s.match(re) || [0, NaN])[1]);
const coord = (t) => (t.replace(/\\[a-z]+\{[A-Z]+\}/g, '').match(/\(([^()]*)\)/) || ['', ''])[1].split(';').map(Number);
const tri = (v, m) => (q.options ? q.options.filter((t) => egal(coord(t), v)).map((a) => ({ a, m })) : [{ a: R3(v), m }]);
const val = (x, m) => (q.options ? [{ a: `$m = ${x}$`, m }] : [{ a: String(x), m }]);
const reste = (m) => (q.options ? [{ a: /./, m }] : []);
switch (q.title) {
case 'Représentation paramétrique d\'une droite de l\'espace': {
const A = point3('A'), u = point3('u\\}');
return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => {
const d = lu(t);
return { a: t, m: /= 0\$$/.test(t) ? 'Une droite de l\'espace se décrit avec trois équations et un paramètre $t$. Ici, il n\'y a pas de paramètre.'
: egal(d.A, u) && egal(d.u, A) ? 'Tu as échangé les rôles : les coordonnées du point sont les constantes, celles du vecteur directeur multiplient $t$.'
: !egal(d.A, A) ? 'Remplace $t$ par $0$ dans ce système : obtiens-tu les coordonnées de $A$ ?' : 'Lis les coefficients de $t$, dans l\'ordre $x$, $y$, $z$ : forment-ils un vecteur colinéaire à $\\vec{u}$ ?' };
});
}
case 'Coordonnées d\'un vecteur de l\'espace': {
const A = point3('A'), B = point3('B');
return [...tri(som(A, B, -1), 'Tu as calculé départ moins arrivée : c\'est le vecteur $\\overrightarrow{BA}$. On soustrait les coordonnées de $A$ à celles de $B$.'),
...tri(som(A, B), 'Tu as additionné les coordonnées des deux points. Un vecteur se calcule par une différence : arrivée moins départ.'),
...reste('Reprends les trois soustractions dans l\'ordre $x$, $y$, $z$ : coordonnée de $B$ moins coordonnée de $A$, avec leurs signes.')];
}
case 'Image d\'un point par une translation de l\'espace': {
const A = point3('M'), u = point3('u\\}');
return [...tri(som(A, u, -1), 'Tu as soustrait les coordonnées du vecteur : c\'est la translation dans l\'autre sens. Pour avancer de $\\vec{u}$, on les ajoute.'),
...tri(som(u, A, -1), 'Tu as soustrait les coordonnées de $M$ à celles du vecteur. On part de $M$ et on ajoute $\\vec{u}$.'),
...tri(som(A, u, 2), 'Tu as ajouté deux fois le vecteur. La translation l\'ajoute une seule fois.'),
...reste('Ajoute les coordonnées une par une : celles de $M$, plus celles de $\\vec{u}$, dans l\'ordre $x$, $y$, $z$ et avec leurs signes.')];
}
case 'Point d\'une droite de paramètre donné': {
const t = ch(/paramètre \$t = (-?\d+)\$/);
return [...tri(mul(t, D.u), 'Tu as multiplié le vecteur directeur par $t$, sans ajouter les constantes : il manque le point de départ.'),
...tri(som(D.A, D.u, -t), `Vérifie les signes : on remplace $t$ par $${t}$, ${t < 0 ? 'avec des parenthèses autour de ce nombre négatif' : 'et chaque coefficient garde son signe'}.`),
...tri(som(D.u, D.A, t), 'Tu as multiplié les constantes par $t$. Seuls les nombres placés devant $t$ sont multipliés.'),
...(t === -1 ? [] : tri(som(D.A, D.u), 'C\'est le point de paramètre $1$ : tu as ajouté les coefficients sans les multiplier par la valeur de $t$.')),
...reste(`Remplace $t$ par $${t}$ dans chaque ligne. La multiplication passe avant l'addition.`)];
}
case 'Coordonnées d\'un milieu dans un cube': case 'Coordonnées d\'un vecteur dans un cube': {
const e = (s.match(/milieu de \$\[([A-H])([A-H])\]/) || []).slice(1).map((k) => SOM[ABC.indexOf(k)]), I = mul(0.5, som(e[0], e[1])), P = s.match(/\{([A-H])I\}/);
const X = P ? SOM[ABC.indexOf(P[1])] : [0, 0, 0];
return [...(P && P[1] !== 'A' ? [{ a: R3(I), m: `Ce sont les coordonnées du point $I$. Pour un vecteur, il faut encore soustraire celles de l'origine $${P[1]}$.` }, { a: R3(som(X, I, -1)), m: `C'est le vecteur qui va de $I$ à $${P[1]}$. On demande l'autre sens : arrivée moins départ.` }] : []),
{ a: e.map((v) => R3(som(v, X, -1))), m: 'Tu t\'es arrêté à un sommet du cube. Le point $I$ est au milieu du segment : fais la moyenne des coordonnées des deux extrémités.' },
e.some((v) => egal(v, SOM[0])) ? null : { a: R3(som(e[0], e[1])), m: 'Tu as additionné les coordonnées des deux extrémités. Pour un milieu, on divise ensuite par $2$.' }].filter(Boolean);
}
case 'Vecteurs colinéaires de l\'espace': {
const u = point3('u\\}'), v = (s.match(/v\}\(([^()]*)\)/) || ['', ''])[1].split(';').map(Number), i = v.findIndex(Number.isNaN), j = (i + 1) % 3, k = v[j] / u[j];
return [...(k === u[i] ? [] : val(k, 'C\'est le coefficient $k$ tel que $\\vec{v} = k\\vec{u}$. Il reste à multiplier par lui la bonne coordonnée de $\\vec{u}$.')),
...val(u[i], 'Tu as recopié la coordonnée de $\\vec{u}$. Il faut encore la multiplier par le coefficient $k$.'),
...val(u[i] + v[j] - u[j], 'As-tu ajouté un même nombre à chaque coordonnée ? Deux vecteurs colinéaires ont des coordonnées **proportionnelles** : on multiplie.'),
...reste('Trouve le nombre par lequel on multiplie les deux coordonnées connues de $\\vec{u}$, signe compris, puis applique-le à la troisième.')];
}
case 'Alignement de trois points de l\'espace':
return [{ a: /Non/, m: 'Recalcule les deux vecteurs : pour chaque coordonnée, cherche par quel nombre on passe de $\\overrightarrow{AB}$ à $\\overrightarrow{AC}$. Est-ce toujours le même ?' },
{ a: /Oui/, m: 'Teste ce coefficient sur les **trois** coordonnées : il doit donner chacune des coordonnées de $\\overrightarrow{AC}$, signe compris.' }];
case 'Point défini par une égalité vectorielle': {
const A = point3('A'), B = point3('B'), AB = som(B, A, -1), M = bon.match(/-?\d+/g).map(Number), AM = som(M, A, -1);
return [...tri(AM, 'Ce sont les coordonnées du vecteur $\\overrightarrow{AM}$. Pour le point $M$, il reste à ajouter celles de $A$.'),
...tri(som(A, AB), 'C\'est le point $B$. As-tu oublié de multiplier $\\overrightarrow{AB}$ par le coefficient ?'),
...(egal(som(A, AM, -1), B) ? [] : tri(som(A, AM, -1), 'Tu es parti dans l\'autre sens. Ajoute les coordonnées de $\\overrightarrow{AM}$ à celles de $A$, avec leur signe.')),
...(egal(som(B, AM), som(A, AM, -1)) ? [] : tri(som(B, AM), 'Tu as ajouté le vecteur aux coordonnées de $B$. L\'égalité porte sur $\\overrightarrow{AM}$ : on part de $A$.')),
...reste('Calcule $\\overrightarrow{AB}$, multiplie-le par le coefficient, puis ajoute le résultat aux coordonnées de $A$.')];
}
case 'Décomposition d\'un vecteur : coplanarité': {
if (q.options) return [{ a: /./, m: 'Effectue cette combinaison coordonnée par coordonnée : redonne-t-elle les trois coordonnées de $\\vec{w}$ ?' }];
const [a, b] = bon.match(/-?\d+/g).map(Number);
return [{ a: `(${b};${a})`, m: a === -b ? 'Remplace $a$ et $b$ par tes deux nombres, dans l\'ordre, puis calcule la première coordonnée de $a\\vec{u} + b\\vec{v}$.' : 'As-tu échangé les deux nombres ? Le premier multiplie $\\vec{u}$, le second multiplie $\\vec{v}$.' },
{ a: [`(${-a};${b})`, `(${a};${-b})`].concat(a === -b ? [] : `(${-a};${-b})`), m: 'Vérifie les signes : calcule $a\\vec{u} + b\\vec{v}$ avec tes deux nombres, coordonnée par coordonnée.' }];
}
case 'Appartenance d\'un point à une droite : coordonnée manquante': {
const M = (s.match(/M\(([^()]*)\)/) || ['', ''])[1].split(';').map(Number), i = M.findIndex(Number.isNaN), j = [0, 1, 2].find((n) => n !== i && D.u[n]), t = (M[j] - D.A[j]) / D.u[j];
return [{ a: rep(t), m: 'C\'est la valeur du paramètre $t$. Il reste à la remplacer dans l\'équation qui contient $m$.' },
...(D.u[i] === 1 ? [] : [{ a: rep(t * D.u[i]), m: 'As-tu oublié la constante ? L\'équation a deux termes : la constante, et le produit par $t$.' }])].filter((f) => String(f.a) !== bon);
}
case 'Intersection d\'une droite et d\'un plan de coordonnées': {
const i = XYZ.indexOf((s.match(/équation \$([xyz]) = 0/) || [])[1]), t = -D.A[i] / D.u[i];
return [...tri(D.A.map((x, n) => (n === i ? 0 : x)), 'Tu as remplacé une coordonnée par $0$ sans changer les autres. Il faut d\'abord trouver la valeur de $t$ qui donne ce zéro.'),
...tri(som(D.A, D.u, -t), 'Vérifie le signe de $t$ : avec ce point, la coordonnée qui doit être nulle ne l\'est pas.'),
...reste('Contrôle ce point : la coordonnée demandée doit être nulle, et les deux autres viennent de la même valeur de $t$.')];
}
case 'Coplanarité de trois vecteurs : paramètre':
return [...(q.options ? [] : [{ a: String(-Number(bon)), m: 'Vérifie les signes : reprends les valeurs de $a$ et de $b$, puis la ligne qui contient $m$.' }]),
...reste('Avec les deux lignes sans $m$, trouve $a$ et $b$. Vérifie-les, puis calcule la dernière ligne avec les signes.')];
case 'Point d\'un plan défini par un point et deux vecteurs : coordonnée manquante':
return [{ a: String(Number(bon) - point3('A')[2]), m: 'C\'est la troisième coordonnée du vecteur $\\overrightarrow{AM}$. Pour le point $M$, il reste à ajouter celle de $A$.' }].filter((f) => f.a !== bon);
case 'Position relative de deux droites de l\'espace':
return [{ a: q.options ? /strictement/ : ['parallèles', 'strictement parallèles'], m: 'Des droites parallèles ont des vecteurs directeurs colinéaires. Compare les coefficients de $t$ et ceux de $s$. Ne pas se couper ne suffit pas.' },
{ a: q.options ? /non coplanaires/ : 'non coplanaires', m: 'Cela veut dire qu\'aucun plan ne contient les deux droites. Vérifie les vecteurs directeurs, puis le système avec $t$ et $s$.' },
{ a: q.options ? /confondues/ : 'confondues', m: 'Des droites confondues ont tous leurs points en commun. Prends un point de $D_1$ : est-il sur $D_2$ ?' },
{ a: q.options ? /sécantes/ : 'sécantes', m: q.options ? 'Teste ce point dans les deux systèmes : trouves-tu une valeur de $t$ et une valeur de $s$ qui conviennent aux trois lignes ?' : 'Si tu penses qu\'elles sont sécantes, donne les coordonnées du point commun : elles doivent vérifier les deux systèmes.' },
...(q.options ? [] : [{ a: [R3(D.A.slice(0, 3)), R3(D.A.slice(3))], m: 'Ce point est sur l\'une des droites : c\'est celui de paramètre $0$. Est-il aussi sur l\'autre ?' }])].filter((x) => q.options || ![].concat(x.a).includes(bon));
case 'Trouver l\'erreur : points alignés dans l\'espace':
return [{ a: ['1', '2', '3', '4', '5'].filter((k) => k !== bon), m: 'Refais ce que dit cette ligne à partir de l\'énoncé, coordonnée par coordonnée et avec les signes. Compare ensuite avec les autres lignes.' }];
case 'Représentation paramétrique de droite 3D':
return [{ a: /2 ; 1 ; 0/, m: 'Ce sont les constantes : elles donnent un point de la droite. Le vecteur directeur se lit devant $t$.' },
{ a: /3 ; -4 ; 5/, m: 'Lis chaque coefficient avec son signe, puis cherche si ce vecteur convient vraiment pour les trois lignes.' }, { a: /4 ; 0\)/, m: 'Dans la troisième ligne, regarde ce qui est écrit devant $t$.' }];
case 'Appartenance d\'un point à une droite 3D':
return [{ a: 'Non', m: 'Résous l\'équation en $x$ pour trouver $t$, puis teste cette valeur dans les deux autres lignes.' }, { a: /Oui/, m: 'Remplace $t$ par cette valeur dans la première ligne : retrouves-tu l\'abscisse de $A$ ?' }];
case 'Positions relatives de deux droites de l\'espace':
return [{ a: /^Strictement/, m: 'Dans un cube, regarde une arête du dessous et une arête verticale qui ne la touche pas : elles ne se coupent pas. Sont-elles parallèles ?' },
{ a: /confondues/i, m: 'Des droites confondues ont tous leurs points en commun : ce cas ne convient pas ici.' }, { a: /perpendiculaires/i, m: 'Des droites perpendiculaires se coupent : ce cas ne convient pas ici.' }];
case 'Intersection d\'une droite et d\'un plan':
return [{ a: /parallèle/, m: 'Le vecteur directeur de la droite est-il une combinaison linéaire de $\\vec{u}$ et $\\vec{v}$ ? Si ce n\'est pas le cas, la droite coupe le plan.' },
{ a: /./, m: 'Ce point est bien sur la droite. Mais $\\overrightarrow{AM}$ s\'écrit-il $a\\vec{u} + b\\vec{v}$ ? Teste les trois coordonnées.' }];
default: return [];
}
};
const TROIS = ['Sécantes', 'Strictement parallèles', 'Non coplanaires'];
const secantes = (P, u, v, t, s) => ({ A: som(P, u, -t), B: som(P, v, -s) });
const INCL = ['La droite est incluse dans le plan', 'La droite est strictement parallèle au plan', 'La droite coupe le plan en un seul point'];
const INCLm = ['Une droite incluse dans le plan a **tous** ses points dedans. Prends-en deux et vérifie qu\'ils y sont.', 'Une droite strictement parallèle au plan n\'a **aucun** point commun avec lui. Prolonge la droite et le plan avant de conclure.', 'Pour couper le plan en un seul point, la direction de la droite ne doit pas être celle d\'une droite du plan. Est-ce le cas ici ?'];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TG1: (q, o) => fautes(q, o),
familles_TG1() {
return {
1: [
() => {
const k = rnd(0, 2), [d, e] = cherche(() => tire(PAIRES, 2), ([a, b]) => {
const [u, v] = [vec(a), vec(b)], w = som(SOM[b[0]], SOM[a[0]], -1);
return Math.min(taille(u), taille(v)) === 1 && taille(u) + taille(v) < 5 && (colin(u, v) ? 1 : det(u, v, w) ? 2 : 0) === k;
}), n = (x) => MNP[x[0]] + MNP[x[1]], u = vec(d), v = vec(e), commun = d.find((x) => e.includes(x)), e2 = egal(u, mul(-1, v)) ? [e[1], e[0]] : e;
const M = ['Des droites sécantes ont un vrai point commun : lequel ? Un croisement vu sur le dessin peut venir de la perspective.', 'Des droites parallèles ont des vecteurs directeurs colinéaires. Ne pas se couper ne suffit pas.', 'Non coplanaires veut dire qu\'aucun plan ne contient les deux droites. Cherche une face, ou un plan passant par quatre sommets.'];
return qcm({
title: 'Position de deux droites dans un cube', skill: 'Lire la position relative de deux droites sur une figure',
statement: `$${MNP}$ est un cube.${cube(MNP, `Deux droites sont tracées : (${n(d)}) et (${n(e)}).`, trace(...d, C.bleu) + trace(...e, C.rouge))}Quelle est la position relative des droites $(${n(d)})$ et $(${n(e)})$ ?`,
bon: TROIS[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [TROIS[i], M[i]]),
hint1: 'Compare d\'abord les directions. Si elles sont différentes, cherche un point commun.', hint2: `Place-toi dans une face du cube, ou dans un plan, qui contient $(${n(d)})$. Contient-il aussi $(${n(e)})$ ?`,
solution: [`Les deux droites passent par le sommet $${MNP[commun]}$, et elles n'ont pas la même direction : elles sont **sécantes** en $${MNP[commun]}$.`,
`$${F(n(d))} = ${F(n(e2))}$ : les droites ont la même direction. Elles n'ont aucun point commun, donc elles sont **strictement parallèles**.`,
`Les deux droites n'ont pas la même direction : elles ne sont pas parallèles.\n\nLe plan qui contient $(${n(d)})$ et le point $${MNP[e[0]]}$ ne contient pas le point $${MNP[e[1]]}$. Aucun plan ne contient donc les deux droites : elles sont **non coplanaires**.`][k]
});
},
() => {
const [p, z, r] = cherche(() => [melange(pick(PAIRES)), rnd(0, 7)], ([a, x]) => taille(vec(a)) < 3 && x !== a[0] && SOM.some((s) => egal(s, som(SOM[x], vec(a))))).concat(0).slice(0, 3), u = vec(p), i = SOM.findIndex((s) => egal(s, som(SOM[z], u))) + r, [X, Y, Z, W] = [p[0], p[1], z, i].map((j) => ABC[j]);
return exo({
title: 'Image d\'un sommet par une translation', skill: 'Utiliser une translation de l\'espace sur une figure',
statement: `$ABCDEFGH$ est un cube.${cube(ABC, `Une flèche va de ${X} à ${Y}. Le point ${Z} est marqué.`, fleche(pos(SOM[p[0]]), pos(SOM[p[1]]), { c: C.bleu, w: 3 }) + point(pos(SOM[z]), C.rouge))}Quelle est l'image du point $${Z}$ par la translation de vecteur $${F(X + Y)}$ ?\n\n*Écrire seulement la lettre du sommet.*`, answer: W,
hint1: `Pars de $${Z}$ et fais le même déplacement que pour aller de $${X}$ à $${Y}$.`, hint2: `On cherche le point $M$ tel que $${F(Z + 'M')} = ${F(X + Y)}$ : direction, sens et longueur sont les mêmes.`,
solution: `On cherche le point $M$ tel que $${F(Z + 'M')} = ${F(X + Y)}$.\n\nDans le cube, $${F(Z + W)} = ${F(X + Y)}$ : l'image de $${Z}$ est $${W}$.`,
fautes: [{ a: Y, m: `C'est l'image du point $${X}$. Ici, le déplacement part de $${Z}$.` }, { a: Z, m: 'Le vecteur n\'est pas nul : le point change de place.' },
{ a: ABC.split('').filter((k) => ![W, Y, Z].includes(k)), m: `Compare le déplacement de $${Z}$ vers ton point et celui de $${X}$ vers $${Y}$ : même direction, même sens, même longueur ?` }]
});
},
() => {
const { A, u, l, g } = cherche(() => {
const a = [rnd(-9, 9, [0, 1, -1]), rnd(-9, 9, [0, 1, -1]), rnd(-9, 9, [0, 1, -1])], w = melange([0, pick([1, -1]), rnd(-7, 7, [0, 1, -1])]), inv = w.map((k, i) => k && k * k > 1 && a[i] > 0);
return { A: a, u: w, l: a.map((x, i) => (inv[i] ? `${w[i]}t + ${x}` : lin(x, w[i]))), g: a.map((x, i) => (inv[i] ? w[i] : x)) };
}, (x) => x.g.some((k, i) => k !== x.A[i]) && new Set(x.A).size === 3 && !x.A.some((a, i) => a === x.u[i]));
const z = u.map((k, i) => k || A[i]);
return exo({
title: 'Vecteur directeur lu sur une représentation paramétrique', skill: 'Reconnaître une droite donnée par une représentation paramétrique',
statement: `Une droite a pour représentation paramétrique $${sys(l)}$ $(t \\in \\mathbb{R})$. Quelles sont les coordonnées du vecteur directeur formé par les coefficients de $t$ ?${TRIPLET}`, answer: R3(u),
hint1: 'Dans chaque ligne, repère d\'abord où est $t$ : il n\'est pas toujours au même endroit.', hint2: 'Que vaut le coefficient de $t$ quand la ligne ne contient pas $t$ ? Et quand on lit seulement $t$ ou $-t$ ?',
solution: `On lit le coefficient de $t$ dans chaque ligne :\n\n${XYZ.map((c, i) => `- $${c} = ${l[i]}$ : ${u[i] ? `coefficient $${u[i]}$` : 'pas de $t$, coefficient $0$'}`).join('\n')}\n\nLe vecteur directeur a pour coordonnées $${V(u)}$.`,
fautes: [{ a: R3(A), m: 'Ce sont les constantes : elles donnent le point de paramètre $0$. Le vecteur directeur se lit devant $t$.' },
{ a: R3(z), m: 'Une ligne ne contient pas $t$ : le nombre qu\'on y lit est une constante, pas un coefficient de $t$.' },
{ a: R3(g), m: 'Tu as pris le premier nombre de chaque ligne. Regarde lequel est multiplié par $t$ : l\'ordre des termes change.' }]
});
},
() => {
const k = rnd(0, 2), [d, P] = cherche(() => [pick(PAIRES), pick(FACES)], ([a, p]) => { const n = a.filter((x) => p.includes(x)).length; return taille(vec(a)) < 3 && [2, 0, 1][k] === n; }), n = MNP[d[0]] + MNP[d[1]], pl = P.map((i) => MNP[i]).join(''), S = d.find((x) => P.includes(x));
const auD = P.map((i) => pos(SOM[i]));
return qcm({
title: 'Position d\'une droite et d\'une face d\'un cube', skill: 'Lire la position relative d\'une droite et d\'un plan sur une figure',
statement: `$${MNP}$ est un cube.${cube(MNP, `La face ${pl} est coloriée et la droite (${n}) est tracée.`, trace(...d, C.rouge), polygone(auD, { fond: C.bleu, f: 0.28, w: 0 }))}Quelle est la position de la droite $(${n})$ par rapport au **plan** de la face $${pl}$ ?`,
bon: INCL[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [INCL[i], INCLm[i]]),
hint1: `Regarde les deux points $${n[0]}$ et $${n[1]}$ : sont-ils dans le plan de la face ?`, hint2: 'Deux points dans le plan, un seul, ou aucun : cela donne trois situations différentes.',
solution: [`$${n[0]}$ et $${n[1]}$ sont deux sommets de la face $${pl}$. La droite qui les joint est donc **incluse** dans ce plan.`,
`$${n[0]}$ et $${n[1]}$ sont dans la face opposée, dont le plan est parallèle à celui de $${pl}$. La droite n'a aucun point commun avec le plan : elle lui est **strictement parallèle**.`,
`$${MNP[S]}$ est dans le plan, mais pas $${n.replace(MNP[S], '')}$. La droite **coupe** donc le plan en un seul point, $${MNP[S]}$.`][k]
});
}
],
2: [
() => {
const AR = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'], ou = (e, k) => som(mul(1 - k, BASE[e[0]]), mul(k, BASE[e[1]]));
const [e, g] = tire(AR, 2), k = pick([1 / 2, 1 / 3, 2 / 3, 1 / 4]), I = ou(e, k), J = ou(g, 1 / 2), u = som(J, I, -1), [pi, pj] = [surT(I), surT(J)];
const di = k === 0.5 ? `$I$ est le milieu de $[${e}]$` : `$I$ est le point tel que $${F(e[0] + 'I')} = ${f(k)}${F(e)}$`, dec = (v) => { const t = ['AB', 'AC', 'AD'].map((b, i) => [v[i], F(b)]).filter(([x]) => x); return t.map(([x, b], i) => `${i ? (x < 0 ? '- ' : '+ ') : x < 0 ? '-' : ''}${Math.abs(x) === 1 ? '' : f(Math.abs(x))}${b}`).join(' '); };
return exo({
title: 'Décomposer un vecteur dans un tétraèdre', skill: 'Décomposer un vecteur dans une base de l\'espace',
statement: `$ABCD$ est un tétraèdre. ${di}, et $J$ est le milieu de $[${g}]$.${tetra(`I est sur l'arête [${e}] et J sur l'arête [${g}]. Une flèche va de I à J.`, fleche(pi, pj, { c: C.rouge, w: 3 }) + point(pi, C.bleu) + point(pj, C.bleu) + nom(pi, 'I', pj, { c: C.bleu }) + nom(pj, 'J', pi, { c: C.bleu }))}Quelles sont les coordonnées de $${F('IJ')}$ dans la base $(${F('AB')}, ${F('AC')}, ${F('AD')})$ ?${TRIPLET}`, answer: R3(u),
hint1: `Exprime séparément $${F('AI')}$ et $${F('AJ')}$ avec les trois vecteurs de la base.`, hint2: `$${F('IJ')} = ${F('AJ')} - ${F('AI')}$, et $${F('AI')} = ${dec(I)}$.`,
solution: `On part de $A$ : $${F('AI')} = ${dec(I)}$ et $${F('AJ')} = ${dec(J)}$.\n\nPar la relation de Chasles, $${F('IJ')} = ${F('AJ')} - ${F('AI')}$ :\n$$${F('IJ')} = ${dec(u)}$$\n\nSes coordonnées sont $${V(u)}$.`,
fautes: [{ a: R3(mul(-1, u)), m: 'C\'est le vecteur $\\overrightarrow{JI}$ : tu as pris le chemin dans l\'autre sens.' }, { a: R3(J), m: 'Ce sont les coordonnées de $\\overrightarrow{AJ}$. Le vecteur demandé part de $I$, pas de $A$.' },
{ a: R3(som(I, J)), m: 'Tu as additionné $\\overrightarrow{AI}$ et $\\overrightarrow{AJ}$. Or $\\overrightarrow{IJ} = \\overrightarrow{IA} + \\overrightarrow{AJ}$ : le premier vecteur change de sens.' }]
});
},
() => {
const { A, u, i, k, m, h } = cherche(() => ({ A: alea(5, 0), u: alea(3, 0), i: rnd(0, 2), k: pick([-2, -1, 1, 2]), m: pick([-1, 2, -2]), h: pick([-1, 1]) }), (x) => !colin(x.A, x.u) && new Set(x.u.map(Math.abs)).size > 1 && som(x.A, x.u, x.k).every((z) => z));
const B = som(A, u, k), e = [0, 1, 2].map((j) => (j === i ? h : 0)), v = mul(m, u), v2 = v.map((x, j) => (j === i ? -x : x));
return qcm({
title: 'Deux écritures de la même droite', skill: 'Reconnaître une droite donnée par une représentation paramétrique',
statement: `Soit $d$ la droite de représentation paramétrique $${cas(A, u)}$ $(t \\in \\mathbb{R})$. Quelle autre représentation, avec un paramètre réel $s$, décrit **la même droite** $d$ ?`,
bon: `$${cas(B, v, 's')}$`,
faux: melange([[`$${cas(som(B, e), v, 's')}$`, 'La direction convient. Mais prends $s = 0$ : le point obtenu est-il sur $d$ ? Teste-le dans les trois lignes.'],
[`$${cas(A, v2, 's')}$`, 'Cette droite passe bien par un point de $d$. Mais ses coefficients devant $s$ sont-ils proportionnels à ceux de $t$, signes compris ?'],
[`$${cas(u, A, 's')}$`, 'Les rôles sont échangés : les nombres devant $s$ doivent former un vecteur colinéaire à celui de $d$.']]),
hint1: 'Une même droite peut partir d\'un autre point et utiliser un autre vecteur directeur.', hint2: `Garde les systèmes dont les coefficients de $s$ sont proportionnels à $${V(u)}$, puis teste le point obtenu pour $s = 0$.`,
solution: `**Direction.** $d$ est dirigée par $\\vec{u}${V(u)}$. Le vecteur $${V(v)}$ est égal à $${ter(m, '\\vec{u}')}$ : il dirige aussi $d$.\n\n**Point.** Pour $s = 0$, on obtient $${V(B)}$. C'est le point de $d$ de paramètre $t = ${k}$.\n\nMême direction et un point commun : c'est la même droite.`
});
},
() => {
const nomme = ([a, b]) => F(MNP[a] + MNP[b]), D = PAIRES.filter((p) => taille(vec(p)) < 3).flatMap(([a, b]) => [[a, b], [b, a]]);
const comb = (u, v, w) => { for (const a of [-1, 0, 1, 2, 0.5, -2, -0.5]) for (const b of [-1, 0, 1, 2, 0.5, -2, -0.5]) if (egal(w, som(mul(a, u), mul(b, v)))) return [a, b]; return null; };
const un = (base) => cherche(() => tire(D, 3), (t) => { const [u, v, w] = t.map(vec); return !colin(u, v) && !colin(u, w) && !colin(v, w) && Boolean(det(u, v, w)) === base && (base || comb(u, v, w)) && taille(u) + taille(v) + taille(w) < 6; });
const nb = rnd(1, 3), L4 = melange([0, 1, 2, 3].map((i) => un(i < nb)));
const ec = ([a, b], [x, y]) => [[a, x], [b, y]].filter(([k]) => k).map(([k, n], i) => `${i ? (k < 0 ? '- ' : '+ ') : k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : f(Math.abs(k))}${n}`).join(' ');
return multi({
titre: 'Trois vecteurs d\'un cube : une base ou non ?', competence: 'Reconnaître une base de l\'espace sur une figure',
sujet: `$${MNP}$ est un cube.${cube(MNP, 'Aucun autre trait n\'est ajouté.', '')}On considère quatre groupes de trois vecteurs.`, question: 'Quels groupes forment une base de l\'espace ?',
propositions: L4.map((t) => { const [x, y, z] = t.map(nomme), [u, v, w] = t.map(vec), b = Boolean(det(u, v, w)); return { t: `$${x}$, $${y}$ et $${z}$`, v: b, p: b ? `Aucune combinaison linéaire de $${x}$ et $${y}$ ne donne $${z}$ : les trois vecteurs ne sont pas coplanaires.` : `$${z} = ${ec(comb(u, v, w), [x, y])}$ : les trois vecteurs sont coplanaires.` }; }),
indice: 'Trace les trois vecteurs à partir d\'un même sommet : sont-ils dans un même plan ?', indice2: `Dans le repère $(M ; ${F('MN')}, ${F('MQ')}, ${F('MR')})$, écris les coordonnées des vecteurs et cherche si l'un est combinaison linéaire des deux autres.`
});
},
() => {
const P = [
[['Deux droites de l\'espace sans point commun sont toujours parallèles.', false, 'Elles peuvent aussi être non coplanaires.'], ['Deux droites parallèles sont toujours contenues dans un même plan.', true, 'Deux droites strictement parallèles définissent un plan ; deux droites confondues sont dans une infinité de plans.']],
[['Deux droites parallèles à un même plan sont toujours parallèles entre elles.', false, 'Dans un cube, deux arêtes sécantes du dessus sont parallèles au plan du dessous.'], ['Deux droites parallèles à une même droite sont toujours parallèles entre elles.', true, 'Leurs vecteurs directeurs sont colinéaires à ceux de cette droite, donc colinéaires entre eux.']],
[['Deux plans distincts qui ont un point commun ont toute une droite en commun.', true, 'Ils ne sont pas parallèles : ils se coupent suivant une droite.'], ['Deux plans distincts peuvent avoir un seul point commun.', false, 'S\'ils ont un point commun sans être confondus, ils se coupent suivant une droite.']],
[['Trois points de l\'espace sont toujours dans un même plan.', true, 'S\'ils ne sont pas alignés, ils définissent un plan ; s\'ils sont alignés, tout plan contenant leur droite convient.'], ['Quatre points de l\'espace sont toujours dans un même plan.', false, 'Les quatre sommets d\'un tétraèdre ne sont pas coplanaires.']],
[['Une droite parallèle à un plan est parallèle à toutes les droites de ce plan.', false, 'Un plan contient des droites de plusieurs directions.'], ['Une droite parallèle à une droite d\'un plan est parallèle à ce plan.', true, 'Son vecteur directeur est aussi un vecteur de la direction du plan.']],
[['Deux plans parallèles sont coupés par un troisième plan, non parallèle, suivant deux droites parallèles.', true, 'C\'est une propriété du cours.'], ['Si deux plans sont parallèles, toute droite de l\'un est parallèle à toute droite de l\'autre.', false, 'Dans un cube, une arête du dessus et une diagonale de la face du dessous ont des directions différentes.']],
[['Trois vecteurs non colinéaires deux à deux forment toujours une base de l\'espace.', false, 'Ils peuvent être coplanaires : deux côtés et une diagonale d\'un parallélogramme.'], ['Trois vecteurs coplanaires ne forment jamais une base de l\'espace.', true, 'Une base est formée de trois vecteurs non coplanaires.']],
[['Une droite qui a deux points distincts dans un plan est incluse dans ce plan.', true, 'Le vecteur qui joint ces points est dans la direction du plan, et la droite passe par un point du plan.'], ['Une droite qui a un point dans un plan est incluse dans ce plan.', false, 'Elle peut le couper en ce seul point.']]
];
const l = cherche(() => tire(P, 4).map(pick), (x) => x.some((a) => a[1]) && x.some((a) => !a[1]));
return multi({ titre: 'Droites et plans : démêler le vrai du faux', competence: 'Connaître les positions relatives dans l\'espace', sujet: 'Voici quatre affirmations sur la géométrie de l\'espace.', question: 'Quelles affirmations sont vraies ?', propositions: l.map(([t, v, p]) => ({ t, v, p })),
indice: 'Pour chaque phrase, cherche un contre-exemple dans un cube ou dans la salle de classe.', indice2: 'Pense aux droites non coplanaires, et aux différentes directions qu\'on trouve dans un même plan.' });
}
],
3: [
() => {
const d = cherche(() => {
const P = [rnd(-30, 30), rnd(-30, 30), rnd(20, 60)], u = [rnd(-6, 6), rnd(-6, 6), rnd(-2, 2)], v = [rnd(-6, 6), rnd(-6, 6), rnd(-2, 2)], t = rnd(2, 12), s = rnd(2, 12);
return { P, u, v, t, s, ...secantes(P, u, v, t, s) };
}, (x) => x.t !== x.s && x.t !== 2 * x.s && x.s !== 2 * x.t && x.u[0] * x.u[1] * x.v[0] * x.v[1] && taille(x.u) > 8 && taille(x.v) > 8 && x.u[0] * x.v[1] - x.u[1] * x.v[0] && x.u[2] !== x.v[2] && x.A[2] > 4 && x.B[2] > 4);
const { P, u, v, t, s, A, B } = d, e = Math.abs(t - s);
return exo({
title: 'Deux drones, deux trajectoires', skill: 'Distinguer trajectoire et paramètre',
statement: `Deux drones volent en ligne droite. À l'instant $t$ (en secondes, $t \\geqslant 0$), leurs coordonnées, en mètres, sont :\n\n- premier drone : $${cas(A, u)}$\n- second drone : $${cas(B, v)}$\n\nLeurs trajectoires se coupent en un point. Combien de secondes s'écoulent entre les passages des deux drones en ce point ?`, answer: String(e),
hint1: 'Les deux drones passent-ils forcément au point commun au même instant ? Combien de paramètres faut-il ?', hint2: `Note $t$ l'instant pour le premier drone et $s$ pour le second. La première ligne donne $${lin(A[0], u[0])} = ${lin(B[0], v[0], 's')}$.`,
solution: `On note $t$ l'instant de passage du premier drone et $s$ celui du second.\n$$${sys(A.map((a, i) => `${lin(a, u[i])} = ${lin(B[i], v[i], 's')}`)).replace(/[xyz] = /g, '')}$$\n\nLes deux premières équations donnent $t = ${t}$ et $s = ${s}$. La troisième est vérifiée : les deux membres valent $${P[2]}$.\n\nLe premier drone passe au point $${V(P)}$ à l'instant $${t}$ s, le second à l'instant $${s}$ s. Il s'écoule donc $${e}$ s : les drones ne se rencontrent pas.`,
fautes: [{ a: '0', m: 'Tu supposes que les drones se rencontrent. Remplace $t$ par un même nombre dans les deux systèmes : obtiens-tu le même point ?' }, { a: [String(t), String(s)], m: 'C\'est l\'instant de passage de l\'un des drones. On demande la durée entre les deux passages.' }, { a: String(t + s), m: 'Tu as ajouté les deux instants. Une durée entre deux instants se calcule par une différence.' }]
});
},
() => {
const k = rnd(0, 2), d = cherche(() => {
const [i, j, l] = melange([0, 1, 2]), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0]), E = (n, a, b) => { const z = [0, 0, 0]; z[n] = a; z[l] = b; return z; }, u = E(i, 1, p), v = E(j, 1, q), A = alea(4), a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), c = rnd(-3, 3), g = rnd(-3, 3), h = [0, 0, 0], h2 = [0, 0, 0];
h[l] = rnd(-2, 2, [0]); h2[l] = k === 2 ? rnd(-1, 1) : 1;
const w0 = som(mul(a, u), mul(b, v)), B0 = som(A, som(mul(c, u), mul(g, v)));
return { i, j, l, u, v, A, a, b, c, g, w: k === 2 ? som(w0, h) : w0, w0, B: k === 0 ? B0 : som(B0, h2), B0 };
}, (x) => x.w.filter((z) => !z).length < 2 && x.w0[x.l] && (x.c || x.g) && !egal(x.B, x.A) && x.B.every((z) => Math.abs(z) < 10)), X = XYZ[d.l], AB = som(d.B, d.A, -1), AB0 = som(d.B0, d.A, -1);
const dir = `Pour $\\vec{w}${V(d.w)}$, on cherche $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$. Les coordonnées en $${XYZ[d.i]}$ et en $${XYZ[d.j]}$ donnent $a = ${d.a}$ et $b = ${d.b}$.`;
const calc = (a, b) => `${a} \\times ${par(d.u[d.l])} ${plus(b)} \\times ${par(d.v[d.l])}`;
return qcm({
title: 'Position d\'une droite et d\'un plan par le calcul', skill: 'Étudier la position relative d\'une droite et d\'un plan',
statement: `Le plan $\\mathcal{P}$ passe par $A${V(d.A)}$ et est dirigé par $\\vec{u}${V(d.u)}$ et $\\vec{v}${V(d.v)}$. La droite $d$ a pour représentation paramétrique $${cas(d.B, d.w)}$ $(t \\in \\mathbb{R})$.\n\nQuelle est la position de $d$ par rapport à $\\mathcal{P}$ ?`,
bon: INCL[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [INCL[i], ['Une droite incluse vérifie deux conditions : sa direction est dans celle du plan, et l\'un de ses points est dans le plan. Teste les deux.', 'Une droite strictement parallèle vérifie deux conditions : sa direction est dans celle du plan, et aucun de ses points n\'est dans le plan. Teste les deux.', 'La droite coupe le plan en un seul point quand son vecteur directeur n\'est pas combinaison linéaire de $\\vec{u}$ et $\\vec{v}$. Teste les trois coordonnées.'][i]]),
hint1: 'Commence par la direction : le vecteur directeur de $d$ est-il une combinaison linéaire de $\\vec{u}$ et $\\vec{v}$ ?', hint2: `Les zéros de $\\vec{u}$ et $\\vec{v}$ aident : les coordonnées en $${XYZ[d.i]}$ et en $${XYZ[d.j]}$ donnent directement les deux coefficients. Vérifie ensuite la troisième.`,
solution: `**Direction.** ${dir} Alors $${calc(d.a, d.b)} = ${d.w0[d.l]}$, ${k === 2 ? `alors que la coordonnée en $${X}$ de $\\vec{w}$ est $${d.w[d.l]}$. Les trois vecteurs ne sont pas coplanaires : la droite **coupe** le plan en un seul point.`
                : `la coordonnée en $${X}$ de $\\vec{w}$ : la droite est parallèle au plan.\n\n**Un point.** Pour $t = 0$, on obtient $B${V(d.B)}$, et $${F('AB')}${V(AB)}$. De même, $${F('AB')} = a\\vec{u} + b\\vec{v}$ imposerait $a = ${d.c}$ et $b = ${d.g}$, ce qui donne $${AB0[d.l]}$ en $${X}$. ${k === 0 ? 'C\'est bien la bonne coordonnée : $B$ est dans le plan, et la droite est **incluse** dans le plan.' : `Or cette coordonnée vaut $${AB[d.l]}$ : $B$ n'est pas dans le plan. La droite est **strictement parallèle** au plan.`}`}`
});
},
() => {
const [A, B, K, D, I, J] = pick(['ABCDIJ', 'EFGHMN', 'PQRTKL']).split(''), t = rnd(2, 5), s = cherche(() => rnd(1, 6), (x) => x !== t), a = rnd(1, 5), z = rnd(1, 5), z2 = z + t + s + rnd(1, 4);
const o = pick([
{ sujet: `$${A}${B}${K}${D}$ est un tétraèdre, $${I}$ est le milieu de $[${A}${B}]$ et $${J}$ celui de $[${A}${K}]$. On veut démontrer que la droite $(${I}${J})$ est strictement parallèle au plan $(${B}${K}${D})$.`, retenir: 'Pour prouver qu\'une droite est parallèle à un plan, on montre que son vecteur directeur est dans la direction du plan.',
etapes: [`Les deux milieux donnent $${F(A + I)} = \\dfrac{1}{2}${F(A + B)}$ et $${F(A + J)} = \\dfrac{1}{2}${F(A + K)}$.`, `En soustrayant ces deux égalités, $${F(I + J)} = \\dfrac{1}{2}(${F(A + K)} - ${F(A + B)})$, c'est-à-dire $\\dfrac{1}{2}${F(B + K)}$.`, `Ce vecteur est donc colinéaire à $${F(B + K)}$, un vecteur de la direction du plan $(${B}${K}${D})$ : la droite est parallèle au plan.`, `De plus, $${I}$ n'est pas dans ce plan : cette droite parallèle au plan n'y est pas incluse, elle lui est strictement parallèle.`] },
{ sujet: `Soit $d$ : $x = ${a} + t$, $y = ${t}$, $z = ${z} + t$ et $d'$ : $x = ${a + t}$, $y = ${lin(t - s, 1, 's')}$, $z = ${z2} - s$. On veut démontrer que ces droites sont non coplanaires.`, retenir: 'Non coplanaires veut dire ni parallèles, ni sécantes : il faut écarter les deux cas.',
etapes: ['Les vecteurs directeurs $(1 ; 0 ; 1)$ et $(0 ; 1 ; -1)$ ne sont pas colinéaires.', 'Les deux droites ne sont donc pas parallèles : il reste à savoir si elles ont un point commun.', `Un tel point donnerait $${a} + t = ${a + t}$, $${t} = ${lin(t - s, 1, 's')}$ et $${z} + t = ${z2} - s$.`, `Les deux premières de ces équations donnent $t = ${t}$ et $s = ${s}$.`, `Pour ces valeurs, la troisième s'écrit $${z + t} = ${z2 - s}$ : c'est faux, il n'y a pas de point commun.`, 'Ni parallèles ni sécantes, les droites sont non coplanaires.'] },
{ sujet: `$S${A}${B}${K}${D}$ est une pyramide de sommet $S$ dont la base $${A}${B}${K}${D}$ est un parallélogramme. On cherche l'intersection des plans $(S${A}${B})$ et $(S${K}${D})$.`, retenir: 'Le théorème du toit donne la direction de l\'intersection ; un point commun suffit ensuite à la tracer.',
etapes: [`La base est un parallélogramme, donc $(${A}${B})$ et $(${K}${D})$ sont parallèles.`, `Ces deux droites parallèles sont contenues l'une dans le plan $(S${A}${B})$, l'autre dans le plan $(S${K}${D})$.`, 'Or ces deux plans sont distincts et ont le point $S$ en commun : ils se coupent suivant une droite $\\Delta$.', `Toutes les conditions du théorème du toit sont réunies : $\\Delta$ est parallèle à $(${A}${B})$.`, `Avec cette direction et le point $S$, on conclut : $\\Delta$ est la parallèle à $(${A}${B})$ passant par $S$.`] }
]);
return ordre({ titre: 'Démonstration de géométrie à reconstituer', competence: 'Rédiger une démonstration dans l\'espace', indice: 'Commence par l\'étape qui n\'utilise que les données. Puis cherche, pour chaque étape, ce qu\'elle reprend de la précédente.', ...o });
},
() => {
const n = rnd(1, 5), x = cherche(() => {
const u = alea(3), v = alea(3), P = alea(4, 3), t = rnd(-3, 3, [0]), s = rnd(-3, 3, [0]);
return { u, v, P, t, s, e: n === 2 || n === 3 ? 0 : n === 1 ? pick([0, 1, -2]) : pick([-2, -1, 1, 2]), ...secantes(P, u, v, t, s) };
}, ({ u, v, A, B, t, s, e }) => t !== s && u[0] * u[1] * v[0] * v[1] && u[2] && v[2] === 0 && u[0] * v[1] - u[1] * v[0] && u[0] !== v[0] && (B[0] - A[0]) % (u[0] - v[0]) === 0 && B[2] && B[2] + e && A.concat(B).every((z) => Math.abs(z) < 12));
const { u, v, P, t, s, A, e } = x, B = som(x.B, [0, 0, e]), q = (B[0] - A[0]) / (u[0] - v[0]), y1 = A[1] + q * u[1], y2 = B[1] + q * v[1], z1 = P[2], z2 = P[2] + e;
const T3 = t + v[0], S3 = s + u[0], zf = A[2] + T3 * u[2];
const eq = (i, l) => `$${lin(A[i], u[i])} = ${lin(B[i], v[i], l)}$`, SEC = 'Les droites sont sécantes.', NON = 'Les droites sont non coplanaires.', p = prenom();
const l4 = (a, b) => (a === b ? 'La troisième est alors vérifiée : il y a un point commun.' : `La troisième n'est pas vérifiée, car $${a} \\neq ${b}$ : il n'y a pas de point commun.`);
const lignes = [
`Les vecteurs directeurs $\\vec{u}${V(u)}$ et $\\vec{v}${V(n === 1 ? [v[0], v[1], B[2]] : v)}$ ne sont pas colinéaires.`,
n === 2 ? `Pour un point commun, on cherche $t$ tel que ${eq(0, 't')}, ${eq(1, 't')} et ${eq(2, 't')}.` : `Pour un point commun, on cherche $t$ et $s$ tels que ${eq(0, 's')}, ${eq(1, 's')} et ${eq(2, 's')}.`,
n === 2 ? `La première équation donne $t = ${q}$.` : `Les deux premières équations donnent $t = ${n === 3 ? T3 : t}$ et $s = ${n === 3 ? S3 : s}$.`,
n === 2 ? `La deuxième n'est pas vérifiée, car $${y1} \\neq ${y2}$ : il n'y a pas de point commun.` : n === 3 ? l4(zf, z2) : n === 4 ? 'La troisième est alors vérifiée : il y a un point commun.' : l4(z1, z2),
n === 2 ? NON : n === 3 ? (zf === z2 ? SEC : NON) : n === 4 ? SEC : n === 5 ? 'Les droites sont strictement parallèles.' : e ? NON : SEC];
const vrai = `Avec $t = ${t}$ et $s = ${s}$, la troisième équation ${e ? `s'écrit $${z1} = ${z2}$ : elle est fausse. Les droites sont non coplanaires.` : 'est vérifiée. Les droites sont sécantes.'}`;
return exo({
title: 'Trouver l\'erreur : position de deux droites', skill: 'Contrôler un raisonnement sur deux droites de l\'espace',
statement: `${p.nom} étudie la position relative de $d$ : $${cas(A, u)}$ $(t \\in \\mathbb{R})$ et $d'$ : $${cas(B, v, 's')}$ $(s \\in \\mathbb{R})$.\n\n${lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(n),
hint1: 'Contrôle chaque ligne avec les deux systèmes de l\'énoncé, sans te fier à la suivante.', hint2: 'Vérifie dans l\'ordre : les coefficients des paramètres, le nombre de paramètres, la solution des deux premières équations, la troisième équation, puis la conclusion.',
solution: `La première ligne fausse est la **ligne ${n}**. ${[`Dans $d'$, la ligne $z = ${B[2]}$ ne contient pas $s$ : la troisième coordonnée de $\\vec{v}$ est $0$, donc $\\vec{v}${V(v)}$.`, `Un point commun n'a pas forcément le même paramètre sur les deux droites. On cherche $t$ **et** $s$.`, `Avec $t = ${T3}$ et $s = ${S3}$, la deuxième équation n'est pas vérifiée. La solution des deux premières équations est $t = ${t}$ et $s = ${s}$.`, `Pour $t = ${t}$ et $s = ${s}$, les deux membres valent $${z1}$ et $${z2}$ : la troisième équation n'est pas vérifiée.`, 'Les vecteurs directeurs ne sont pas colinéaires : les droites ne sont pas parallèles. Dans l\'espace, ne pas se couper ne suffit pas.'][n - 1]}\n\n**Travail corrigé.** ${vrai}`,
fautes: [{ a: [1, 2, 3, 4, 5].filter((i) => i !== n).map(String), m: 'Refais ce que dit cette ligne avec les deux systèmes de l\'énoncé, puis compare avec les autres : ce n\'est pas ici que le raisonnement se trompe en premier.' }]
});
},
() => {
const [h, m, n, d] = pick([[4, 2, 2, 1], [6, 3, 2, 1], [8, 4, 2, 1], [6, 2, 3, 2], [9, 3, 3, 2], [6, 4, 3, 1], [9, 6, 3, 1], [8, 6, 4, 1]]), { S, w } = cherche(() => ({ S: [rnd(-6, 6), rnd(-6, 6)], w: [rnd(-4, 4, [0]) * d, rnd(-4, 4, [0]) * d] }), (x) => Math.abs(x.w[0]) !== Math.abs(x.w[1]) && x.S[0] !== x.S[1] && Math.abs(x.w[0]) + Math.abs(x.w[1]) < 8);
const L0 = [...S, h], M = [S[0] + w[0], S[1] + w[1], m], O = [S[0] + w[0] * n / d, S[1] + w[1] * n / d, 0], u = som(M, L0, -1);
return exo({
title: 'Ombre d\'un mât sur le sol', skill: 'Modéliser par une droite et la couper par un plan',
statement: `Dans un repère dont l'unité est le mètre, le sol est le plan d'équation $z = 0$. Une lampe est placée en $L${V(L0)}$. Le sommet d'un mât vertical est en $M${V(M)}$.\n\nQuelles sont les coordonnées de l'ombre du point $M$ sur le sol ?${TRIPLET}`, answer: R3(O),
hint1: 'L\'ombre est sur la droite qui passe par la lampe et par le sommet du mât.', hint2: `Un vecteur directeur est $${F('LM')}${V(u)}$. Écris une représentation paramétrique de $(LM)$, puis cherche le point de cote nulle.`,
solution: `L'ombre est le point commun à la droite $(LM)$ et au sol. $${F('LM')}${V(u)}$, donc :\n$$(LM) : ${cas(L0, u)} \\quad (t \\in \\mathbb{R})$$\n\nSur le sol, $z = 0$ : $${lin(h, u[2])} = 0$, donc $t = ${fr(n, d)}$.\n\nOn remplace : l'ombre est au point $${V(O)}$.`,
fautes: [{ a: R3([M[0], M[1], 0]), m: 'C\'est le pied du mât. L\'ombre du sommet est plus loin, dans l\'alignement de la lampe et du sommet.' }, { a: R3([S[0], S[1], 0]), m: 'C\'est le point du sol situé juste sous la lampe. La lumière part de la lampe et passe par le sommet du mât.' },
{ a: R3([...[0, 1].map((i) => M[i] + w[i] * n / d), 0]), m: 'Tu as peut-être utilisé $M$ comme point de départ avec la valeur de $t$ trouvée en partant de $L$. Garde le même point du début à la fin.' }]
});
}
],
4: [
() => {
const x = cherche(() => {
const [i, j, l] = melange([0, 1, 2]), E = (n, a, b) => { const z = [0, 0, 0]; z[n] = a; z[l] = b; return z; }, u = E(i, rnd(1, 2), rnd(-3, 3, [0])), v = E(j, rnd(1, 2), rnd(-3, 3, [0])), A = alea(4), a = rnd(-2, 2), b = rnd(-2, 2), w = alea(3), t = pick([2, 3, 4]), P = som(A, som(mul(a, u), mul(b, v)));
return { i, j, l, u, v, A, w, t, P, a, b, S: som(P, w, -t), k: det(u, v, w) };
}, (y) => y.k && Math.abs(y.k) < 8 && y.a * y.b && y.S.concat(som(y.A, y.u), som(y.A, y.v), y.P).every((z) => Math.abs(z) < 11) && !egal(y.P, som(y.A, y.u)) && !egal(y.P, som(y.A, y.v)));
const { i, j, l, u, v, A, S, w, t, P, a, b } = x, B = som(A, u), D = som(A, v), AS = som(S, A, -1), sur = (n, k) => (!w[n] ? f(AS[n] / k) : k === 1 ? lin(AS[n], w[n]) : `\\dfrac{${lin(AS[n], w[n])}}{${k}}`), eq = (n) => `${lin(AS[n], w[n])} = ${[ter(u[n], 'a'), ter(v[n], 'b')].filter((_, m) => [u[n], v[n]][m]).join(' + ').replace(/\+ -/, '- ')}`;
return exo({
title: 'Un rayon laser et un panneau', skill: 'Calculer l\'intersection d\'une droite et d\'un plan',
statement: `Dans un repère de l'espace, un panneau plan contient les points $A${V(A)}$, $B${V(B)}$ et $C${V(D)}$. Un rayon laser part de $S${V(S)}$ dans la direction de $\\vec{w}${V(w)}$.\n\nEn quel point rencontre-t-il le plan $(ABC)$ ?${TRIPLET}`, answer: R3(P),
hint1: 'Écris les coordonnées d\'un point $M$ du rayon avec un paramètre $t$. Que faut-il pour que $M$ soit dans le plan $(ABC)$ ?', hint2: `$${F('AB')}${V(u)}$, $${F('AC')}${V(v)}$, et $${F('AM')} = a${F('AB')} + b${F('AC')}$ donne trois équations.`,
solution: `**Un point du rayon.** $M(${S.map((z, n) => lin(z, w[n])).join(' ; ')})$, avec $t \\geqslant 0$.\n\n**Un point du plan.** $${F('AB')}${V(u)}$ et $${F('AC')}${V(v)}$. $M$ est dans $(ABC)$ si $${F('AM')} = a${F('AB')} + b${F('AC')}$, c'est-à-dire :\n$$\\begin{cases} ${[0, 1, 2].map(eq).join(' \\\\ ')} \\end{cases}$$\n\n**Résolution.** Les équations en $${XYZ[i]}$ et en $${XYZ[j]}$ donnent $a = ${sur(i, u[i])}$ et $b = ${sur(j, v[j])}$. On les remplace dans l'équation en $${XYZ[l]}$ : on trouve $t = ${t}$, puis $a = ${a}$ et $b = ${b}$.\n\nLe point cherché est $${V(P)}$.`,
fautes: [{ a: R3(som(S, w)), m: 'C\'est le point du rayon de paramètre $1$. Vérifie s\'il est dans le plan $(ABC)$ : le paramètre se calcule.' }, { a: R3(som(S, w, -t)), m: 'Vérifie le signe de $t$ : le rayon part de $S$ dans le sens de $\\vec{w}$.' }, { a: R3(som(P, A, -1)), m: 'Ce sont les coordonnées du vecteur qui part de $A$. Pour le point, il reste à ajouter les coordonnées de $A$.' }]
});
},
() => {
const x = cherche(() => { const u = alea(3, 0), v = alea(3, 0), P = alea(5, 3), t = rnd(-3, 3, [0]), s = rnd(-3, 3, [0]); return { u, v, P, t, s, i: rnd(0, 2), ...secantes(P, u, v, t, s) }; },
({ u, v, t, s, i, P, B }) => { const [j, k] = [0, 1, 2].filter((n) => n !== i); return t !== s && u[j] * v[k] - u[k] * v[j] && P[i] && B[i] && new Set([B[i], P[i], t, s, P[i] - t * v[i], P[i] + s * v[i]]).size === 6; });
const { u, v, P, t, s, i, A, B } = x, [j, k] = [0, 1, 2].filter((n) => n !== i), c = XYZ[i], l2 = B.map((b, n) => (n === i ? lin('m', v[n], 's') : lin(b, v[n], 's')));
return exo({
title: 'Rendre deux droites sécantes', skill: 'Résoudre un système pour deux droites sécantes',
statement: `Soit $m$ un réel, $d$ : $${cas(A, u)}$ $(t \\in \\mathbb{R})$ et $d'$ : $${sys(l2)}$ $(s \\in \\mathbb{R})$. Pour quelle valeur de $m$ les droites $d$ et $d'$ sont-elles sécantes ?`, answer: String(B[i]),
hint1: 'Deux lignes ne contiennent pas $m$. Que donnent-elles pour un éventuel point commun ?', hint2: `Résous le système $${lin(A[j], u[j])} = ${lin(B[j], v[j], 's')}$ et $${lin(A[k], u[k])} = ${lin(B[k], v[k], 's')}$, puis utilise la ligne en $${c}$.`,
solution: `Les vecteurs directeurs $${V(u)}$ et $${V(v)}$ ne sont pas colinéaires : les droites sont sécantes si et seulement si elles ont un point commun.\n\nLes lignes en $${XYZ[j]}$ et en $${XYZ[k]}$ donnent $${lin(A[j], u[j])} = ${lin(B[j], v[j], 's')}$ et $${lin(A[k], u[k])} = ${lin(B[k], v[k], 's')}$, d'où $t = ${t}$ et $s = ${s}$.\n\nEn $${c}$ : la droite $d$ donne $${P[i]}$, et $d'$ donne $${'m ' + plus(v[i] * s)}$. Il faut donc $m = ${B[i]}$. Les droites se coupent alors en $${V(P)}$.`,
fautes: [{ a: String(P[i] - t * v[i]), m: `As-tu remplacé $s$ par la valeur de $t$ ? Les deux paramètres sont différents : dans $d'$, on utilise la valeur de $s$.` }, { a: String(P[i]), m: `C'est la coordonnée en $${c}$ du point commun. Il reste à résoudre l'équation qui contient $m$.` },
{ a: [String(t), String(s)], m: 'C\'est la valeur d\'un paramètre. Remplace-la dans la ligne qui contient $m$.' }, { a: String(P[i] + s * v[i]), m: 'Vérifie le signe en isolant $m$ : le terme en $s$ change de membre.' }]
});
},
() => {
const n = pick([6, 7, 8, 9, 10]), z = rnd(0, 3), ar = [0, 1, 2, 3].map((k) => (z + k) % 4), P2 = (h) => ar.map((k, i) => pos([SOM[k][0], SOM[k][1], h[i] / n])), aire = ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])), H = cherche(() => { const a = [rnd(1, n - 1), rnd(1, n - 1), rnd(1, n - 1)]; return [...a, a[0] + a[2] - a[1]]; }, (h) => h[3] > 0 && h[3] < n && new Set(h).size === 4 && new Set([h[3], h[1], h[0] + h[1] - h[2], h[1] + h[2] - h[0], (h[0] + h[1] + h[2]) / 3]).size === 5 && aire(P2(h)) > 3500), pts = 'IJKL'.split('').map((N, k) => [N, ar[k], H[k] / n]), P = P2(H);
const [a, b, c, d] = H, g = (k) => ABC[k], q = (v) => rep(v, n);
return exo({
title: 'Section d\'un cube par un plan', skill: 'Trouver un point d\'une section plane',
statement: `$ABCDEFGH$ est un cube. ${pts.slice(0, 3).map(([N, k, h], i) => `${i === 2 ? 'et ' : ''}$${N}$ est le point de $[${g(k)}${g(k + 4)}]$ tel que $${F(g(k) + N)} = ${f(h)}${F(g(k) + g(k + 4))}$`).join(', ')}.${cube(ABC, `Les points I, J, K, L sont sur les arêtes ${pts.map(([, k]) => `[${g(k) + g(k + 4)}]`).join(', ')}. Le quadrilatère IJKL est colorié.`, polygone(P, { fond: C.bleu, f: 0.22, c: C.bleu }) + P.map((p) => point(p, C.bleu)).join('') + pts.map(([N, k], i) => T(P[i][0] + [-12, 13, 13, -11][k], P[i][1] + [5, 14, 5, -6][k], N, { c: C.bleu, h: 1 })).join(''))}Le plan $(IJK)$ coupe l'arête $[${g(ar[3])}${g(ar[3] + 4)}]$ en $L$. Quel est le réel $k$ tel que $${F(g(ar[3]) + 'L')} = k\\,${F(g(ar[3]) + g(ar[3] + 4))}$ ?\n\n*Donner un entier ou une fraction irréductible, par exemple 5/7.*`, answer: q(d),
hint1: 'Le plan $(IJK)$ coupe deux faces opposées du cube, qui sont parallèles. Que dire des deux segments obtenus ?', hint2: `$IJKL$ est un parallélogramme, donc $${F('IL')} = ${F('JK')}$. De combien monte-t-on en allant de $J$ à $K$ ?`,
solution: `On se place dans le repère $(A ; ${F('AB')}, ${F('AD')}, ${F('AE')})$. Les faces opposées du cube sont dans des plans parallèles : le plan $(IJK)$ les coupe suivant des droites parallèles. Donc $(IJ)$ est parallèle à $(LK)$ et $(JK)$ à $(IL)$ : $IJKL$ est un parallélogramme.\n\nAinsi $${F('IL')} = ${F('JK')}$. Les cotes de $I$, $J$, $K$ sont $${f(a / n)}$, $${f(b / n)}$ et $${f(c / n)}$. La cote de $L$ est donc :\n$$${f(a / n)} + ${f(c / n)} - ${f(b / n)} = ${f(d / n)}$$\n\nOn trouve $k = ${f(d / n)}$.`,
fautes: [{ a: q(b), m: `Les points $J$ et $L$ n'ont pas de raison d'être à la même hauteur : ils sont opposés dans le quadrilatère.` }, { a: [q(a + b - c), q(b + c - a)].filter((y) => !/^-|^0/.test(y)), m: 'Vérifie l\'ordre des points : $\\overrightarrow{IL}$ est égal au vecteur du côté opposé, pas à un autre côté.' }, { a: rep(a + b + c, 3 * n), m: 'Tu as pris la moyenne des trois hauteurs. Utilise plutôt des côtés parallèles.' }]
});
},
() => {
const x = cherche(() => { const u = alea(3), v = alea(3), P = alea(5, 3), t = rnd(-4, 4), s = rnd(-4, 4); return { u, v, P, t, s, ...secantes(P, u, v, t, s) }; }, ({ u, v, A, B, t, s }) => t !== s && t * s && !colin(u, v) && A.concat(B).every((z) => Math.abs(z) < 10) && t !== -s);
const { u, v, P, t, s, A, B } = x, py = (a, k, z) => lin(a, k, `*${z}`).replace(/\s/g, '').replace(/(^|[+-])\*/, '$1'), ret = (K, w, z) => `    return (${K.map((a, i) => py(a, w[i], z)).join(', ')})`;
return exo({
title: 'Que cherche ce programme ?', skill: 'Relier un programme Python à l\'intersection de deux droites',
statement: `Ce programme Python affiche deux nombres.${programme(['def M(t):', ret(A, u, 't'), 'def N(s):', ret(B, v, 's'), 'for t in range(-5, 6):', '    for s in range(-5, 6):', '        if M(t) == N(s):', '            print(t, s)'], 'python')}Quels sont ces deux nombres, dans l'ordre d'affichage ?\n\n*Saisir la réponse sous la forme (a ; b).*`, answer: `(${t};${s})`, acceptedAnswers: [`${t} ${s}`],
hint1: 'Que décrivent les points $M(t)$ quand $t$ varie ? Et que signifie l\'égalité testée par le programme ?', hint2: `L'égalité des premières coordonnées s'écrit $${lin(A[0], u[0])} = ${lin(B[0], v[0], 's')}$. Écris aussi les deux autres.`,
solution: `Le programme essaie des entiers $t$ et $s$, et cherche un point commun à deux droites : celle des points $M(t)$ et celle des points $N(s)$.\n\nOn résout :\n$$\\begin{cases} ${[0, 1, 2].map((i) => `${lin(A[i], u[i])} = ${lin(B[i], v[i], 's')}`).join(' \\\\ ')} \\end{cases}$$\n\nLa seule solution est $t = ${t}$ et $s = ${s}$ : les trois équations sont vérifiées, au point $${V(P)}$. Le programme affiche donc $${t}$ puis $${s}$.`,
fautes: [{ a: `(${s};${t})`, m: 'Relis la dernière ligne du programme : dans quel ordre les deux nombres sont-ils affichés ?' }, { a: [`(${t};${t})`, `(${s};${s})`], m: 'Les deux boucles sont indépendantes : $t$ et $s$ n\'ont pas de raison d\'être égaux.' }]
});
},
() => {
const [p, r, w, n] = cherche(() => [rnd(1, 4), rnd(1, 4), rnd(1, 4), rnd(5, 12)], ([a, b, c, m]) => a + b + c < m && new Set([a, b, c]).size > 1 && G.gcd(G.gcd(a, b), G.gcd(c, m)) === 1 && G.gcd(G.gcd(a, b), c) === 1), S = p + r + w, g = [p / n, r / n, w / n], h = [p / S, r / S, w / S], [pg, ph] = [surT(g), surT(h)];
const bs = ['AB', 'AC', 'AD'].map(F), dec = (v, k) => v.map((x, i) => `${k(x)}${bs[i]}`).join(' + ');
return exo({
title: 'Percer une face d\'un tétraèdre', skill: 'Utiliser une base de l\'espace pour une intersection',
statement: `$ABCD$ est un tétraèdre et $G$ est le point tel que $${F('AG')} = ${dec(g, f)}$. La droite $(AG)$ coupe le plan $(BCD)$ en un point $H$.${tetra('Une droite issue de A passe par G, puis par H, situé dans la face BCD.', L(...TET.A, ...ph, { c: C.rouge, w: 3 }) + point(pg, C.rouge) + point(ph, C.bleu) + T(pg[0], pg[1] - 9, 'G', { c: C.rouge, h: 1 }) + T(ph[0] + 12, ph[1] + 14, 'H', { c: C.bleu, h: 1 }))}Quelles sont les coordonnées de $H$ dans le repère $(A ; ${bs.join(', ')})$ ? (La figure n'est pas à l'échelle.)${TRIPLET}`, answer: R3(h),
hint1: `$H$ est sur $(AG)$ : que peut-on dire de $${F('AH')}$ et de $${F('AG')}$ ? Que vérifient les coordonnées des points du plan $(BCD)$ ?`, hint2: `$B(1 ; 0 ; 0)$, $C(0 ; 1 ; 0)$ et $D(0 ; 0 ; 1)$. Un point de $(BCD)$ s'écrit $(1 - s - t ; s ; t)$ : la somme de ses coordonnées vaut $1$.`,
solution: `**Points du plan $(BCD)$.** Ils vérifient $${F('BM')} = s${F('BC')} + t${F('BD')}$, donc leurs coordonnées sont $(1 - s - t ; s ; t)$. Leur somme vaut $1$.\n\n**Points de la droite $(AG)$.** $${F('AH')} = k${F('AG')}$, donc $H\\left(${[p, r, w].map((x) => fr(x, n) + 'k').join(' ; ')}\\right)$. La somme des coordonnées est $${fr(S, n)}k$.\n\n**Conclusion.** Il faut $${fr(S, n)}k = 1$, donc $k = ${fr(n, S)}$. On obtient $H${V(h)}$.`,
fautes: [{ a: R3(g), m: 'Ce sont les coordonnées de $G$. Vérifie s\'il est dans le plan $(BCD)$.' }, { a: '(1/3;1/3;1/3)', m: 'C\'est le centre de gravité de $BCD$. Ici, les trois coefficients de l\'énoncé ne sont pas égaux.' }, { a: R3([p, r, w]), m: 'Ce point est bien sur la droite $(AG)$. Mais pour être dans le plan $(BCD)$, la somme des coordonnées doit être égale à $1$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TG1"] = "e7edd9";
