// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_PROG(tier) {
const more = this._L23_more('L3PROG', tier);
if (more) return more;
const C = 'L3-PROG';
const pt = (x, y) => `(${x} ; ${y})`;
if (tier === 1) {
const c = this.randInt(4, 10);
const a1 = this.randInt(1, 3);
const a2 = this.randInt(1, 3);
const d = this.randInt(6, 18);
const adm = (x, y) => x >= 0 && y >= 0 && x + y <= c && a1 * x + a2 * y <= d;
const good = [];
const bad = [];
for (let x = -1; x <= 10; x++) for (let y = -1; y <= 10; y++) (adm(x, y) ? good : bad).push([x, y]);
const g = this.randChoice(good.filter(([x, y]) => x + y >= 2) .length ? good.filter(([x, y]) => x + y >= 2) : good);
const near = bad.filter(([x, y]) => x + y <= c + 2 && a1 * x + a2 * y <= d + 4);
const bs = this.pickDistinct(near.length >= 3 ? near : bad, 3);
return this.makeMcq(C, 1, 'Point admissible d\'un programme linéaire',
'Vérifier les contraintes d\'un problème d\'optimisation linéaire',
`On considère les contraintes $x + y \\le ${c}$, $${this.poly([[a1, 'x'], [a2, 'y']])} \\le ${d}$, $x \\geq 0$, $y \\geq 0$. Lequel des points suivants est admissible ?`,
`$${pt(...g)}$`,
bs.map((p) => [`$${pt(...p)}$`, p[0] < 0 || p[1] < 0 ? 'Une coordonnée est négative : relire les deux dernières contraintes, $x \\geq 0$ et $y \\geq 0$.' : p[0] + p[1] > c ? `La contrainte $x + y \\le ${c}$ est-elle vérifiée ? Ici, $x + y = ${p[0] + p[1]}$.` : `La première contrainte est vérifiée. Et la deuxième ? Ici, $${this.poly([[a1, 'x'], [a2, 'y']])} = ${a1 * p[0] + a2 * p[1]}$.`]),
'Un point est admissible s\'il vérifie toutes les contraintes, y compris la positivité.',
'Teste chaque contrainte une par une.',
`Pour $${pt(...g)}$ : $${g[0] + g[1]} \\le ${c}$ et $${a1 * g[0] + a2 * g[1]} \\le ${d}$, avec des coordonnées positives : il est admissible. Chacun des autres points viole au moins une contrainte.`);
}
if (tier === 2) {
const a = this.randInt(2, 8);
const b = this.randInt(2, 8);
const c = this.randInt(Math.max(a, b) + 1, a + b - 1);
const p = this.randInt(1, 9);
const q = this.randInt(1, 9);
const V = [[0, 0], [a, 0], [a, c - a], [c - b, b], [0, b]];
const vals = V.map(([x, y]) => p * x + q * y);
const opt = Math.max(...vals);
return this.makeMcq(C, 2, 'Résolution géométrique d\'un programme linéaire',
'Évaluer la fonction objectif aux sommets du polyèdre admissible',
`Résoudre le programme : maximiser $z = ${this.poly([[p, 'x'], [q, 'y']])}$ sous les contraintes $x \\le ${a}$, $y \\le ${b}$, $x + y \\le ${c}$, $x \\geq 0$, $y \\geq 0$. Quelle est la valeur optimale $z^*$ ?`,
`$z^* = ${opt}$`,
[...new Set([...vals, p * a + q * b, opt + 1])].filter((v) => v !== opt).map((v) => `$z^* = ${v}$`),
'L\'optimum d\'un programme linéaire borné est atteint en un sommet.',
`Les sommets sont $${V.map((v) => pt(...v)).join('$, $')}$.`,
`Valeurs de $z$ aux sommets : ${V.map((v, i) => `$z${pt(...v)} = ${vals[i]}$`).join(', ')}. Le maximum est $z^* = ${opt}$.`);
}
if (tier === 3) {
let A;
do { A = [[this.randInt(1, 5), this.randInt(1, 5)], [this.randInt(1, 5), this.randInt(1, 5)]]; } while (A[0][1] === A[1][0]);
const b = [this.randInt(4, 20), this.randInt(4, 20)];
let c;
do { c = [this.randInt(1, 9), this.randInt(1, 9)]; } while (c[0] === b[0] && c[1] === b[1]);
const u = (x, y) => this.poly([[x, 'y_1'], [y, 'y_2']]);
const dual = (obj, M, rel, rhs, kw) => `$\\${kw}\\ ${u(obj[0], obj[1])}$ sous $${u(M[0][0], M[0][1])} \\${rel} ${rhs[0]}$, $${u(M[1][0], M[1][1])} \\${rel} ${rhs[1]}$, $y_1, y_2 \\geq 0$`;
const AT = [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
return this.makeMcq(C, 3, 'Écriture du problème dual',
'Construire le dual d\'un programme linéaire sous forme canonique',
`Quel est le problème dual du programme : maximiser $${this.poly([[c[0], 'x_1'], [c[1], 'x_2']])}$ sous $${this.poly([[A[0][0], 'x_1'], [A[0][1], 'x_2']])} \\le ${b[0]}$, $${this.poly([[A[1][0], 'x_1'], [A[1][1], 'x_2']])} \\le ${b[1]}$, $x_1, x_2 \\geq 0$ ?`,
dual(b, AT, 'geq', c, 'min'),
[[dual(b, A, 'geq', c, 'min'), 'Les contraintes reprennent les lignes de la matrice du primal : dans le dual, chaque contrainte vient d\'une variable $x_j$, donc d\'une colonne.'], [dual(b, AT, 'leq', c, 'min'), 'Le sens des inégalités est à revoir : avec $y \\geq 0$ et des coefficients positifs, ce minimum serait simplement atteint en $y = 0$.'], [dual(b, AT, 'geq', c, 'max'), 'Les contraintes sont justes, mais ce maximum serait infini : le dual doit fournir un majorant du primal, le meilleur possible.'], [dual(c, AT, 'geq', b, 'min'), 'Les seconds membres et les coefficients de l\'objectif sont restés à leur place : dans le dual, ils échangent leurs rôles.']],
'Le dual de $\\max\\ {}^tc\\,x$ sous $Ax \\le b$, $x \\geq 0$ est $\\min\\ {}^tb\\,y$ sous $\\,{}^tA\\,y \\geq c$, $y \\geq 0$.',
'Chaque contrainte du primal donne une variable duale ; chaque variable primale donne une contrainte duale.',
`Avec $A = ${this._L3pm(A)}$, $b = (${b[0]}, ${b[1]})$ et $c = (${c[0]}, ${c[1]})$, le dual est : minimiser $${u(b[0], b[1])}$ sous $\\,{}^tA\\,y \\geq c$, soit $${u(AT[0][0], AT[0][1])} \\geq ${c[0]}$ et $${u(AT[1][0], AT[1][1])} \\geq ${c[1]}$, avec $y \\geq 0$.`);
}
let A;
do { A = [[this.randInt(1, 4), this.randInt(1, 4)], [this.randInt(1, 4), this.randInt(1, 4)]]; } while (A[0][0] * A[1][1] - A[0][1] * A[1][0] === 0);
const xs = [this.randInt(1, 5), this.randInt(1, 5)];
const us = [this.randInt(1, 4), this.randInt(1, 4)];
const b = [A[0][0] * xs[0] + A[0][1] * xs[1], A[1][0] * xs[0] + A[1][1] * xs[1]];
const c = [A[0][0] * us[0] + A[1][0] * us[1], A[0][1] * us[0] + A[1][1] * us[1]];
const z = c[0] * xs[0] + c[1] * xs[1];
const primal = `maximiser $${this.poly([[c[0], 'x_1'], [c[1], 'x_2']])}$ sous $${this.poly([[A[0][0], 'x_1'], [A[0][1], 'x_2']])} \\le ${b[0]}$, $${this.poly([[A[1][0], 'x_1'], [A[1][1], 'x_2']])} \\le ${b[1]}$, $x_1, x_2 \\geq 0$`;
if (Math.random() < 0.5) {
return this.makeMcq(C, 4, 'Dualité forte : valeur optimale',
'Résoudre un programme linéaire et utiliser la dualité forte',
`On considère le programme : ${primal}. Les deux contraintes sont saturées à l'optimum. Quelle est la valeur optimale commune du primal et de son dual ?`,
`$${z}$`,
[b[0] + b[1], c[0] * b[0] + c[1] * b[1] === z ? z + c[0] : c[0] * b[0] + c[1] * b[1], z + us[0], z - us[1], c[0] + c[1], z + 1, z - 1].map((v) => `$${v}$`),
'Résous le système formé par les deux contraintes saturées.',
'Par dualité forte, la valeur optimale du dual est égale à celle du primal.',
`Les contraintes saturées donnent $x^* = (${xs[0]}, ${xs[1]})$, admissible, de valeur $${c[0]} \\times ${xs[0]} + ${c[1]} \\times ${xs[1]} = ${z}$. Le système dual $\\,{}^tA\\,y = c$ donne $y^* = (${us[0]}, ${us[1]}) \\geq 0$, admissible, de valeur $${b[0]} \\times ${us[0]} + ${b[1]} \\times ${us[1]} = ${z}$. Les deux valeurs coïncident : par dualité faible, les deux points sont optimaux et $z^* = ${z}$.`);
}
const i = this.randInt(0, 1);
return this.makeMcq(C, 4, 'Écarts complémentaires : variable duale optimale',
'Utiliser les conditions des écarts complémentaires',
`On considère le programme : ${primal}. Sa solution optimale est $x^* = (${xs[0]}, ${xs[1]})$. À l'aide des écarts complémentaires, déterminer la valeur de la variable duale optimale $y_{${i + 1}}^*$ associée à la contrainte ${i + 1}.`,
`$y_{${i + 1}}^* = ${us[i]}$`,
[us[1 - i], us[i] + 1, Math.max(0, us[i] - 1) === us[i] ? us[i] + 2 : Math.max(0, us[i] - 1), xs[i], 0].map((v) => `$y_{${i + 1}}^* = ${v}$`),
'Comme $x_1^* > 0$ et $x_2^* > 0$, les deux contraintes duales sont saturées.',
'Résous le système $\\,{}^tA\\,y = c$.',
`Puisque $x_1^*, x_2^* > 0$, les écarts complémentaires imposent $${this.poly([[A[0][0], 'y_1'], [A[1][0], 'y_2']])} = ${c[0]}$ et $${this.poly([[A[0][1], 'y_1'], [A[1][1], 'y_2']])} = ${c[1]}$, d'où $y^* = (${us[0]}, ${us[1]})$ ; on vérifie $y^* \\geq 0$ et $\\,{}^tb\\,y^* = ${z} = {}^tc\\,x^*$.`);
},
_L3PROG_slack() {
let a1, b1, a2, b2, c1, c2, x, y, s1, s2;
do {
a1 = this.randInt(1, 4); b1 = this.randInt(1, 4); a2 = this.randInt(1, 4); b2 = this.randInt(1, 4);
c1 = this.randInt(8, 24); c2 = this.randInt(8, 24); x = this.randInt(0, 4); y = this.randInt(0, 4);
s1 = c1 - a1 * x - b1 * y; s2 = c2 - a2 * x - b2 * y;
} while (s1 < 0 || s2 < 0 || s1 === s2 || (x === 0 && y === 0));
const l1 = this.poly([[a1, 'x'], [b1, 'y']]), l2 = this.poly([[a2, 'x'], [b2, 'y']]);
return this.makeExact('L3-PROG', 1, 'Variables d\'écart en un point',
'Mettre un programme linéaire sous forme standard',
`Les contraintes $${l1} \\leq ${c1}$, $${l2} \\leq ${c2}$, $x, y \\geq 0$ sont mises sous forme standard avec des variables d'écart $s_1, s_2 \\geq 0$ : $${l1} + s_1 = ${c1}$ et $${l2} + s_2 = ${c2}$. Donner $(s_1 ; s_2)$ au point $(x ; y) = (${x} ; ${y})$.`,
`(${s1};${s2})`,
'Une variable d\'écart mesure ce qui manque pour saturer la contrainte : $s_i = c_i - (a_i x + b_i y)$.',
`Pour la première contrainte : $s_1 = ${c1} - (${a1} \\times ${x} + ${b1} \\times ${y})$ ; fais de même pour $s_2$.`,
`$s_1 = ${c1} - ${a1 * x + b1 * y} = ${s1}$ et $s_2 = ${c2} - ${a2 * x + b2 * y} = ${s2}$. Les deux écarts sont positifs ou nuls, donc le point est admissible${s1 === 0 || s2 === 0 ? ' (un écart nul signale une contrainte saturée)' : ''}. Réponse : $(${s1} ; ${s2})$.`,
{ instruction: 'Saisir le couple sous la forme (s1;s2), par exemple (3;0).' }
);
},
_L3PROG_gap() {
let A, b, cc, x, y;
for (;;) {
A = [[this.randInt(1, 4), this.randInt(1, 4)], [this.randInt(1, 4), this.randInt(1, 4)]];
b = [this.randInt(8, 20), this.randInt(8, 20)]; cc = [this.randInt(1, 5), this.randInt(1, 5)];
x = [this.randInt(0, 4), this.randInt(0, 4)]; y = [this.randInt(0, 3), this.randInt(0, 3)];
const okP = A.every((r, i) => r[0] * x[0] + r[1] * x[1] <= b[i]);
const okD = [0, 1].every((j) => A[0][j] * y[0] + A[1][j] * y[1] >= cc[j]);
if (okP && okD && (x[0] || x[1]) && (y[0] || y[1])) break;
}
const zx = cc[0] * x[0] + cc[1] * x[1], wy = b[0] * y[0] + b[1] * y[1];
const L = (r) => this.poly([[r[0], 'x_1'], [r[1], 'x_2']]);
return this.makeExact('L3-PROG', 3, 'Écart de dualité',
'Encadrer la valeur optimale par dualité faible',
`On considère le programme (P) : maximiser $${L(cc)}$ sous $${L(A[0])} \\leq ${b[0]}$, $${L(A[1])} \\leq ${b[1]}$, $x_1, x_2 \\geq 0$, de valeur optimale $z^*$. Le point $x = (${x[0]}, ${x[1]})$ est admissible pour (P) et $y = (${y[0]}, ${y[1]})$ est admissible pour le dual (minimiser $${this.poly([[b[0], 'y_1'], [b[1], 'y_2']])}$ sous $${this.poly([[A[0][0], 'y_1'], [A[1][0], 'y_2']])} \\geq ${cc[0]}$, $${this.poly([[A[0][1], 'y_1'], [A[1][1], 'y_2']])} \\geq ${cc[1]}$, $y \\geq 0$). On note $z(x)$ la valeur de l'objectif au point $x$. Quel majorant de $z^* - z(x)$ ce couple fournit-il ?`,
String(wy - zx),
'Dualité faible : pour $x$ admissible pour (P) et $y$ admissible pour le dual, $\\,{}^tc\\,x \\leq z^* \\leq {}^tb\\,y$.',
`Calcule la valeur du primal en $x$ : $${cc[0]} \\times ${x[0]} + ${cc[1]} \\times ${x[1]} = ${zx}$, puis la valeur du dual en $y$.`,
`$\\,{}^tc\\,x = ${zx}$ et $\\,{}^tb\\,y = ${b[0]} \\times ${y[0]} + ${b[1]} \\times ${y[1]} = ${wy}$. Par dualité faible, $${zx} \\leq z^* \\leq ${wy}$, donc $z^* - ${zx} \\leq ${wy} - ${zx} = ${wy - zx}$.${wy === zx ? ' L\'écart est nul : $x$ et $y$ sont optimaux.' : ''}`
);
},
_L3PROG_fams(tier) {
return { 1: [this._L3PROG_objVert, this._L3PROG_slack], 2: [this._L3PROG_vertex, this._L3PROG_pivot1], 3: [this._L3PROG_weak, this._L3PROG_gap], 4: [this._L3PROG_pivot2] }[tier];
},
_L3PROG_simplexData(m) {
for (let k = 0; k < 500; k++) {
const c = [this.randInt(1, 7), this.randInt(1, 7)];
if (c[0] === c[1]) continue;
const e = c[0] > c[1] ? 0 : 1, o = 1 - e;
const rows = [];
for (let i = 0; i < m; i++) {
const a = [this.randInt(0, 4), this.randInt(0, 4)];
if (a[0] + a[1] === 0) { i--; continue; }
rows.push({ a, b: this.randInt(4, 20) });
}
const pos = rows.map((r, i) => i).filter((i) => rows[i].a[e] > 0);
if (pos.length < 2) continue;
const ratios = pos.map((i) => rows[i].b / rows[i].a[e]);
const rmin = Math.min(...ratios);
if (ratios.filter((r) => Math.abs(r - rmin) < 1e-9).length !== 1) continue;
if (new Set(ratios.map((r) => r.toFixed(6))).size !== ratios.length) continue;
const iStar = pos[ratios.indexOf(rmin)];
const iMax = pos[ratios.indexOf(Math.max(...ratios))];
const piv = rows[iStar].a[e];
const cbN = c[o] * piv - c[e] * rows[iStar].a[o];
if (cbN === 0) continue;
return { c, e, o, rows, iStar, iMax, piv, cbN, m };
}
return null;
},
_L3PROG_simplexStatement(D) {
const cons = D.rows.map((r) => `$${this.poly([[r.a[0], 'x_1'], [r.a[1], 'x_2']])} \\le ${r.b}$`).join(', ');
return `On résout par le simplexe : $\\max\\, Z = ${this.poly([[D.c[0], 'x_1'], [D.c[1], 'x_2']])}$ sous ${cons}, $x_1, x_2 \\ge 0$, en partant de la base des variables d'écart $(${D.rows.map((r, i) => `s_${i + 1}`).join(', ')})$ et avec la règle de Dantzig.`;
},
_L3PROG_pivot1() {
const D = this._L3PROG_simplexData(this.randChoice([2, 3]));
if (!D) return this._L3PROG_vertex();
const xe = `x_${D.e + 1}`;
const r = D.rows[D.iStar];
const Z = this.frac(D.c[D.e] * r.b, D.piv);
const rMax = D.rows[D.iMax];
const T = (i, z) => `$s_${i + 1}$ sort et $Z = ${z}$`;
const other = D.rows.map((_, i) => i).filter((i) => i !== D.iStar && i !== D.iMax);
const dist = [
[T(D.iMax, this.frac(D.c[D.e] * rMax.b, rMax.a[D.e])), 'Cette ligne donne le plus grand rapport : en allant jusque-là, une autre variable d\'écart deviendrait négative.'],
[T(D.iStar, this.frac(r.b, D.piv)), 'La valeur donnée est celle de la variable entrante : il reste à la multiplier par son coefficient dans $Z$.'],
[T(D.iMax, Z), 'La variable sortante est à revoir : c\'est la première qui s\'annule quand la variable entrante augmente.'],
[T(D.iStar, this.frac(D.c[D.e] * D.piv, r.b)), 'Le rapport du test est renversé dans le calcul de $Z$ : c\'est le second membre que l\'on divise par le pivot.']
];
if (other.length) dist.push([T(other[0], Z), 'La variable sortante est à revoir : c\'est la première qui s\'annule quand la variable entrante augmente.']);
if (r.a[D.o] > 0) dist.push([T(D.iStar, this.frac(D.c[D.o] * r.b, r.a[D.o])), 'La valeur de $Z$ est calculée avec l\'autre variable : la règle de Dantzig fait entrer celle du plus grand coefficient de $Z$.']);
const ratioTxt = D.rows.map((row, i) => (row.a[D.e] > 0 ? `ligne ${i + 1} : $\\frac{${row.b}}{${row.a[D.e]}}${this.frac(row.b, row.a[D.e]) !== `\\frac{${row.b}}{${row.a[D.e]}}` ? ` = ${this.frac(row.b, row.a[D.e])}` : ''}$` : `ligne ${i + 1} : coefficient nul, pas de contrainte`)).join(' ; ');
return this.makeMcq('L3-PROG', 2, 'Simplexe : premier pivot',
'Choisir la variable entrante et la variable sortante (test du ratio)',
`${this._L3PROG_simplexStatement(D)} Au premier pivot, quelle variable sort de la base et quelle est la nouvelle valeur de $Z$ ?`,
T(D.iStar, Z),
dist,
'Règle de Dantzig : la variable entrante a le plus grand coût réduit positif ; la variable sortante réalise le plus petit rapport $\\frac{b_i}{a_{ie}}$ parmi les $a_{ie} > 0$.',
`Ici $${xe}$ entre (coût réduit $${D.c[D.e]}$) ; compare les rapports $\\frac{b_i}{a_{i${D.e + 1}}}$ des lignes où le coefficient de $${xe}$ est strictement positif.`,
`$${xe}$ entre car $${D.c[D.e]} > ${D.c[D.o]}$. Test du ratio : ${ratioTxt}. Le minimum est atteint en ligne ${D.iStar + 1} : $s_${D.iStar + 1}$ sort et $${xe}$ prend la valeur $${this.frac(r.b, D.piv)}$, l'autre variable restant nulle. Donc $Z = ${D.c[D.e]} \\times ${this.paren(this.frac(r.b, D.piv))} = ${Z}$.`
);
},
_L3PROG_pivot2() {
const want = Math.random() < 0.5;
let D = null;
for (let k = 0; k < 60; k++) { D = this._L3PROG_simplexData(3); if (D && (D.cbN > 0) === want) break; }
if (!D) return this._L3PROG_weak();
const term = (num, den, v) => { if (num === 0) return ''; const f = this.frac(Math.abs(num), den); return ` ${num < 0 ? '-' : '+'} ${f === '1' ? '' : f}${v}`; };
const xe = `x_${D.e + 1}`, xo = `x_${D.o + 1}`;
const r = D.rows[D.iStar];
const cb = this.frac(D.cbN, D.piv);
const Z = this.frac(D.c[D.e] * r.b, D.piv);
const concl = (v, pos) => (pos ? `$\\bar{c}_{${xo}} = ${v}$ : la base n'est pas optimale, $${xo}$ entre au pivot suivant` : `$\\bar{c}_{${xo}} = ${v}$ : la solution courante est optimale, avec $Z^{\\ast} = ${Z}$`);
const good = concl(cb, D.cbN * D.piv > 0);
const wrongRow = D.rows[D.iMax];
const cbWrong = this.frac(D.c[D.o] * wrongRow.a[D.e] - D.c[D.e] * wrongRow.a[D.o], wrongRow.a[D.e]);
const cbPlus = this.frac(D.c[D.o] * D.piv + D.c[D.e] * r.a[D.o], D.piv);
const dist = [
[concl(cb, D.cbN * D.piv <= 0), 'La valeur est juste, mais pas la conclusion : si un coût réduit est strictement positif, augmenter la variable augmente encore $Z$.'],
[concl(String(D.c[D.o]), true), 'C\'est le coût réduit avant le pivot : il change quand on remplace la variable entrante dans $Z$.'],
[concl(cbPlus, true), 'Erreur de signe dans la substitution : l\'autre variable apparaît avec un signe moins dans l\'expression de la variable entrante.'],
[concl(cbWrong, (D.c[D.o] * wrongRow.a[D.e] - D.c[D.e] * wrongRow.a[D.o]) > 0), 'La ligne pivot choisie n\'est pas la bonne : le test retient le plus petit rapport, et non le plus grand.'],
[concl(this.frac(-D.cbN, D.piv), D.cbN * D.piv < 0), 'Le signe du coût réduit est inversé : c\'est le coefficient de la variable dans l\'expression de $Z$, tel quel.']
];
return this.makeMcq('L3-PROG', 4, 'Simplexe : coût réduit après un pivot',
'Mettre à jour les coûts réduits et appliquer le critère d\'optimalité',
`${this._L3PROG_simplexStatement(D)} On effectue le premier pivot. Que vaut ensuite le coût réduit $\\bar{c}_{${xo}}$ de $${xo}$, et que conclure ?`,
good,
dist,
`Fais le premier pivot ($${xe}$ entre, test du ratio), exprime $${xe}$ à l'aide de la ligne pivot, puis substitue dans $Z$ : le coefficient de $${xo}$ obtenu est son nouveau coût réduit.`,
`Le test du ratio fait sortir $s_${D.iStar + 1}$ ; la ligne pivot donne $${xe} = ${this.frac(r.b, D.piv)}${r.a[D.o] ? ` - ${this.frac(r.a[D.o], D.piv) === '1' ? '' : this.frac(r.a[D.o], D.piv)}${xo}` : ''} - ${this.frac(1, D.piv) === '1' ? '' : this.frac(1, D.piv)}s_${D.iStar + 1}$.`,
`$${xe}$ entre ($${D.c[D.e]} > ${D.c[D.o]}$) et $s_${D.iStar + 1}$ sort (plus petit rapport, $${this.frac(r.b, D.piv)}$). La ligne pivot donne $${xe} = ${this.frac(r.b, D.piv)}${r.a[D.o] ? ` - ${this.frac(r.a[D.o], D.piv) === '1' ? '' : this.frac(r.a[D.o], D.piv)}${xo}` : ''} - ${this.frac(1, D.piv) === '1' ? '' : this.frac(1, D.piv)}s_${D.iStar + 1}$, d'où $Z = ${Z}${term(D.cbN, D.piv, xo)}${term(-D.c[D.e], D.piv, `s_${D.iStar + 1}`)}$. Le coût réduit de $${xo}$ est $${D.c[D.o]} - ${D.c[D.e]} \\times ${this.paren(this.frac(r.a[D.o], D.piv))} = ${cb}$. ${D.cbN > 0 ? `Il est strictement positif : $${xo}$ entre au pivot suivant.` : `Tous les coûts réduits sont négatifs : la solution courante est optimale et $Z^{\\ast} = ${Z}$.`}`
);
},
_L3PROG_sys() {
let a1, b1, a2, b2, x, y;
do { a1 = this.randInt(1, 4); b1 = this.randInt(1, 4); a2 = this.randInt(1, 4); b2 = this.randInt(1, 4); x = this.randInt(1, 6); y = this.randInt(1, 6); } while (a1 * b2 - a2 * b1 === 0);
return { a1, b1, a2, b2, x, y, c1: a1 * x + b1 * y, c2: a2 * x + b2 * y };
},
_L3PROG_objVert() {
const S = this._L3PROG_sys();
const p = this.randInt(1, 6), q = this.randInt(1, 6);
const z = p * S.x + q * S.y;
return this._L23_mcq('L3-PROG', 1, 'Valeur de l\'objectif en un sommet',
'Calculer un sommet du polyèdre admissible et y évaluer l\'objectif',
`On maximise $z = ${this.poly([[p, 'x'], [q, 'y']])}$ sous les contraintes $${this.poly([[S.a1, 'x'], [S.b1, 'y']])} \\leq ${S.c1}$, $${this.poly([[S.a2, 'x'], [S.b2, 'y']])} \\leq ${S.c2}$, $x, y \\geq 0$. Calculer la valeur de $z$ au sommet où les deux premières contraintes sont saturées.`,
`$z = ${z}$`,
[p * S.y + q * S.x, S.c1 + S.c2, z + p, p * S.x].filter((v) => v !== z).map((v) => `$z = ${v}$`),
'Un sommet où deux contraintes sont saturées est la solution du système formé par ces deux égalités.',
'Résous le système $2 \\times 2$ puis évalue $z$.',
`Le système $${this.poly([[S.a1, 'x'], [S.b1, 'y']])} = ${S.c1}$, $${this.poly([[S.a2, 'x'], [S.b2, 'y']])} = ${S.c2}$ donne $(x ; y) = (${S.x} ; ${S.y})$, d'où $z = ${p} \\times ${S.x} + ${q} \\times ${S.y} = ${z}$.`,
String(z), 'Saisir la valeur de z, par exemple 17.'
);
},
_L3PROG_vertex() {
const S = this._L3PROG_sys();
const T = (u, v) => `$(x ; y) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L3-PROG', 2, 'Sommet du domaine admissible',
'Déterminer un sommet comme intersection de deux contraintes saturées',
`Le domaine admissible $\\{x, y \\geq 0, \\ ${this.poly([[S.a1, 'x'], [S.b1, 'y']])} \\leq ${S.c1}, \\ ${this.poly([[S.a2, 'x'], [S.b2, 'y']])} \\leq ${S.c2}\\}$ a un sommet où les deux dernières contraintes sont saturées. Donner ses coordonnées $(x ; y)$.`,
T(S.x, S.y), [T(S.y, S.x), T(this.frac(S.c1, S.a1), 0), T(0, this.frac(S.c2, S.b2)), T(S.x + 1, S.y - 1)].filter((x) => x !== T(S.x, S.y)),
'Saturer une contrainte, c\'est la remplacer par une égalité.',
'Résous le système linéaire $2 \\times 2$ obtenu (combinaison ou Cramer).',
`$\\det = ${S.a1 * S.b2 - S.a2 * S.b1} \\neq 0$ ; la résolution donne $(x ; y) = ${this._L23_tup([S.x, S.y])}$, qui vérifie bien $x, y \\geq 0$.`,
`(${S.x};${S.y})`, 'Saisir (x;y).'
);
},
_L3PROG_weak() {
const S = this._L3PROG_sys();
const y1 = this.randInt(1, 4), y2 = this.randInt(1, 4);
const p = S.a1 * y1 + S.a2 * y2 - this.randInt(0, 2), q = S.b1 * y1 + S.b2 * y2 - this.randInt(0, 2);
const w = S.c1 * y1 + S.c2 * y2;
return this.makeMcq('L3-PROG', 3, 'Dualité faible : majorant de l\'optimum',
'Évaluer l\'objectif dual en un point dual admissible',
`Primal : maximiser $${this.poly([[p, 'x_1'], [q, 'x_2']])}$ sous $${this.poly([[S.a1, 'x_1'], [S.b1, 'x_2']])} \\leq ${S.c1}$, $${this.poly([[S.a2, 'x_1'], [S.b2, 'x_2']])} \\leq ${S.c2}$, $x \\geq 0$. Le point $(y_1, y_2) = (${y1}, ${y2})$ est admissible pour le dual. Quel majorant de l'optimum primal fournit-il ?`,
`$${w}$`,
[p * y1 + q * y2, S.c1 + S.c2, w + S.c1, S.c1 * y2 + S.c2 * y1].filter((v) => v !== w).map((v) => `$${v}$`),
'Dual : minimiser $\\,{}^tb\\,y$ sous $\\,{}^tA\\,y \\geq c$, $y \\geq 0$.',
'Dualité faible : pour $x$ primal admissible et $y$ dual admissible, $\\,{}^tc\\,x \\leq {}^tb\\,y$.',
`Vérification de l'admissibilité : $${S.a1} \\times ${y1} + ${S.a2} \\times ${y2} = ${S.a1 * y1 + S.a2 * y2} \\geq ${p}$ et $${S.b1} \\times ${y1} + ${S.b2} \\times ${y2} = ${S.b1 * y1 + S.b2 * y2} \\geq ${q}$. Le majorant est $\\,{}^tb\\,y = ${S.c1} \\times ${y1} + ${S.c2} \\times ${y2} = ${w}$.`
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
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const binom = (n, k) => { let b = 1; for (let i = 1; i <= k; i++) b = b * (n - k + i) / i; return Math.round(b); };
const rep = (l) => `(${l.join(';')})`;
const cpl = (l) => `(${l.join(' ; ')})`;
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
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir: retenir[0].toUpperCase() + retenir.slice(1), indice, competence: 'Organiser une démonstration' });
const REEL = '*Entier, décimal ou fraction irréductible.*';
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const vide = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="var(--bg-card, #ffffff)" stroke="${c}" stroke-width="2"/>`;
const ligne = (pts, c, d) => `<polyline points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const polygone = (pts, c) => `<polygon points="${pts.map((p) => `${R2(p[0])},${R2(p[1])}`).join(' ')}" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="2"/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const plTexte = (z, cs) => r`$$\max\ Z = ${z} \quad \text{sous} \quad \begin{cases} ${cs.map(([a, b, s, d]) => `${lin([a, b], ['x', 'y'])} ${s} ${d}`).join(r` \\ `)} \\ x \ge 0,\; y \ge 0 \end{cases}$$`;
const deuxContraintes = (max = 6) => {
let a, b, S; do { a = [rnd(1, 5), rnd(1, 5)]; b = [rnd(1, 5), rnd(1, 5)]; S = [rnd(1, max), rnd(1, max)]; } while (a[0] * b[1] >= b[0] * a[1] || pgcd(...a) > 1 || pgcd(...b) > 1);
return { a, b, S, ra: a[0] * S[0] + a[1] * S[1], rb: b[0] * S[0] + b[1] * S[1] };
};
const progBases = () => {
const n = rnd(2, 5), m = rnd(2, 6), v = binom(n + m, m);
return exo({
title: 'Majorer le nombre de sommets', skill: 'Compter les bases d\'un programme linéaire',
statement: r`Un programme linéaire a $${n}$ variables positives et $${m}$ contraintes de la forme $\,{}^ta_i\,x \le b_i$. On le met sous forme standard en ajoutant une variable d'écart par contrainte.

Une base s'obtient en choisissant $${m}$ variables parmi toutes les variables. **Quel est le nombre de choix possibles ?** Ce nombre majore le nombre de sommets du polyèdre des contraintes.`,
answer: String(v), placeholder: 'Un entier',
hint1: r`Combien de variables y a-t-il en tout, une fois les variables d'écart ajoutées ?`, hint2: r`On choisit sans ordre : c'est un coefficient binomial.`,
solution: r`Il y a $${m}$ variables d'écart, donc $${n} + ${m} = ${n + m}$ variables en tout. Une base en contient $${m}$, une par contrainte.

Le nombre de choix est $\dbinom{${n + m}}{${m}} = ${v}$.

Certains choix donnent une matrice non inversible ou une solution avec une coordonnée négative : il y a souvent bien moins de sommets. Mais ce nombre reste fini, et c'est ce qui permet au simplexe de s'arrêter.`
});
};
const progRapports = () => {
let a, b, q, k; do { a = Array.from({ length: 4 }, () => rnd(-4, 6)); b = a.map(() => rnd(1, 24)); q = a.map((x, i) => (x > 0 ? b[i] / x : Infinity)); k = q.indexOf(Math.min(...q)); } while (a.filter((x) => x > 0).length < 2 || !a.some((x) => x < 0) || q.filter((x) => x === q[k]).length > 1);
return exo({
title: 'Test des rapports', skill: 'Choisir la variable sortante du simplexe',
statement: r`Au cours de l'algorithme du simplexe, les variables de base s'expriment ainsi en fonction de la variable entrante $x_1$, les autres variables hors base restant nulles :
$$\begin{cases} ${b.map((d, i) => `s_${i + 1} = ${lin([d, -a[i]], ['', 'x_{1}'])}`).join(r` \\ `)} \end{cases}$$

**Quelle est la plus grande valeur que l'on peut donner à $x_1$ ?**

${REEL}`,
answer: qa(b[k], a[k]), placeholder: 'Ex. : 7/2',
hint1: r`Toutes les variables doivent rester positives. Lesquelles diminuent quand $x_1$ augmente ?`, hint2: r`Seules les lignes où $x_1$ a un coefficient négatif limitent $x_1$. Pour chacune, cherche quand la variable s'annule, puis prends la plus petite valeur.`,
solution: r`${b.map((d, i) => r`• $s_${i + 1} \ge 0$ : ${a[i] > 0 ? `il faut $x_1 \\le ${ff(d, a[i])}$` : a[i] < 0 ? `$s_${i + 1}$ augmente avec $x_1$, donc il n'y a aucune limite` : `$s_${i + 1}$ ne dépend pas de $x_1$, donc il n'y a aucune limite`}.`).join('\n\n')}

La condition la plus forte vient de $s_${k + 1}$ : la plus grande valeur est $x_1 = ${ff(b[k], a[k])}$. La variable $s_${k + 1}$ s'annule et sort de la base.

Un rapport calculé avec un coefficient du mauvais signe n'aurait aucun sens : il ne faut jamais le retenir.`
});
};
const progDual = () => {
const n = 3, base = rnd(1, 3), num = [1, 2, 3].map((i) => (i === base ? 0 : 1)), y = num.map((t) => { if (!t) return [0, 1]; const d = rnd(1, 5), a = rnd(1, 9), g = pgcd(a, d); return [a / g, d / g]; }), Z = rnd(20, 180);
const hors = [1, 2, 3].filter((i) => i !== base);
return exo({
title: 'Lire la solution duale à la fin du simplexe', skill: 'Lire les prix marginaux dans la dernière expression de Z',
statement: r`Un programme linéaire a deux variables $x_1, x_2$ et trois contraintes de type $\le$, de variables d'écart $s_1$, $s_2$ et $s_3$. À la fin de l'algorithme du simplexe, on obtient
$$Z = ${Z} ${hors.map((i) => `- ${y[i - 1][0] === y[i - 1][1] ? '' : ff(...y[i - 1]) + r`\,`}s_${i}`).join(' ')}.$$

**Donner la solution optimale $(y_1 ; y_2 ; y_3)$ du programme dual.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep(y.map((t) => qa(...t))), placeholder: '(1/2 ; 0 ; 3)',
hint1: r`Chaque contrainte a une variable d'écart et une variable duale. Quel lien y a-t-il entre les deux à l'optimum ?`, hint2: r`$y_i$ est l'opposé du coût réduit de $s_i$. Une variable d'écart absente de l'expression a un coût réduit nul.`,
solution: r`À l'optimum, $y_i$ est l'opposé du coefficient de $s_i$ dans $Z$.

${hors.map((i) => r`• $s_${i}$ a pour coefficient $${ff(-y[i - 1][0], y[i - 1][1])}$ : $y_${i} = ${ff(...y[i - 1])}$.`).join('\n\n')}

• $s_${base}$ n'apparaît pas : elle est dans la base, donc $y_${base} = 0$. La contrainte $${base}$ n'est pas saturée en général, et en desserrer le second membre ne rapporte rien.

Ces nombres sont les prix marginaux : une petite augmentation du second membre $b_i$ augmente l'optimum $${Z}$ de $y_i$ par unité.`
});
};
const progFigure = () => {
let V, c, z, k; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
do {
V = [[0, 0], [rnd(3, 7), 0], [rnd(3, 8), rnd(1, 4)], [rnd(1, 6), rnd(3, 6)], [0, rnd(2, 6)]]; c = [rnd(1, 5), rnd(1, 5)]; z = V.map((p) => c[0] * p[0] + c[1] * p[1]); k = z.indexOf(Math.max(...z));
} while (V.some((p, i) => cr(p, V[(i + 1) % 5], V[(i + 2) % 5]) <= 0) || z.filter((t) => t === z[k]).length > 1 || Math.random() < 0.6 && (k === 1 || k === 4));
const P = plan(0, 8, 0, 7, 38, 34), fig = svg(P.w, P.h, `Repère, quadrillage d'unité 1. Polygone des contraintes, bleu, de sommets ${points(V)}.`, P.body + polygone(V.map(([x, y]) => [P.X(x), P.Y(y)]), BLUE) + V.map(([x, y]) => dot(P.X(x), P.Y(y), BLUE, 4)).join(''));
const Z = lin(c, ['x', 'y']);
return exo({
title: 'Optimum lu sur le polygone des contraintes', skill: 'Résoudre graphiquement un programme linéaire',
statement: r`Voici le polygone des points admissibles d'un programme linéaire. On veut rendre maximale la fonction $Z = ${Z}$ sur ce polygone.${fig}**En quel point $(x ; y)$ le maximum est-il atteint ?**`,
answer: rep(V[k]), placeholder: '(x ; y)',
hint1: r`Un programme linéaire qui a une solution optimale en a une en un sommet. Combien de points faut-il tester ?`, hint2: r`Fais glisser une droite de la forme $${Z} = z$ quand $z$ augmente : le dernier point touché est l'optimum. Vérifie en calculant $Z$ aux sommets voisins.`,
solution: r`Le polygone est borné et non vide : le maximum existe, et il est atteint en un sommet. On calcule $Z$ en chaque sommet :

| Sommet | ${V.map((p) => `$${cpl(p)}$`).join(' | ')} |
| --- | ${V.map(() => '---').join(' | ')} |
| $Z$ | ${z.map((t) => `$${t}$`).join(' | ')} |

La plus grande valeur est $${z[k]}$, atteinte seulement en $${cpl(V[k])}$.

Le sommet le plus haut ou le plus à droite n'est pas toujours le bon : c'est la direction de $(${c.join(', ')})$ qui décide.`
});
};
const progPivot = () => {
let A, b, c, i; do { A = [[rnd(1, 5), rnd(-2, 5)], [rnd(1, 5), rnd(-2, 5)]]; b = [rnd(4, 24), rnd(4, 24)]; c = [rnd(3, 9), rnd(1, 9)]; i = b[0] * A[1][0] < b[1] * A[0][0] ? 0 : 1; } while (b[0] * A[1][0] === b[1] * A[0][0] || c[1] > c[0] || !A[0][1] || !A[1][1] || c[1] * A[i][0] === c[0] * A[i][1]);
const p = A[i][0], q = A[i][1], n = c[1] * p - c[0] * q;
return exo({
title: 'Effectuer un pivot complet', skill: 'Changer de base dans le simplexe',
statement: r`On maximise $Z = ${lin(c, ['x_{1}', 'x_2'])}$. Avec les variables d'écart, on part de
$$\begin{cases} s_1 = ${lin([b[0], -A[0][0], -A[0][1]], ['', 'x_{1}', 'x_2'])} \\ s_2 = ${lin([b[1], -A[1][0], -A[1][1]], ['', 'x_{1}', 'x_2'])} \end{cases}$$

On fait entrer $x_1$ dans la base. La variable d'écart $s$ qui s'annule la première en sort. Après ce pivot, on écrit $Z = z_0 + \alpha\,x_2 + \beta\,s$. **Donner le triplet $(z_0 ; \alpha ; \beta)$.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep([qa(c[0] * b[i], p), qa(n, p), qa(-c[0], p)]), placeholder: '(15 ; 1/2 ; -3/2)',
hint1: r`Compare les rapports pour savoir si c'est $s_1$ ou $s_2$ qui sort.`, hint2: r`Dans la ligne de la variable sortante, isole $x_1$, puis remplace $x_1$ dans l'expression de $Z$.`,
solution: r`**Variable sortante.** $s_1$ s'annule pour $x_1 = ${ff(b[0], A[0][0])}$ et $s_2$ pour $x_1 = ${ff(b[1], A[1][0])}$. La plus petite valeur est la seconde limite atteinte en premier : c'est $s_${i + 1}$ qui sort.

**Pivot.** On isole $x_1$ : $x_1 = ${p === 1 ? `${lin([b[i], -q], ['', 'x_2'])} - s_${i + 1}` : `\\dfrac{${lin([b[i], -q], ['', 'x_2'])} - s_${i + 1}}{${p}}`}$.

**Substitution.** $Z = ${c[0]}x_1 + ${lin([c[1]], ['x_2'])}$ devient
$$Z = ${ff(c[0] * b[i], p)} + \left(${c[1]} - ${ff(c[0], p)} \times ${par(q)}\right)x_2 - ${c[0] === p ? '' : ff(c[0], p) + r`\,`}s_${i + 1}.$$

Donc $(z_0 ; \alpha ; \beta) = \left(${ff(c[0] * b[i], p)} ; ${ff(n, p)} ; ${ff(-c[0], p)}\right)$.

${n > 0 ? r`Comme $\alpha > 0$, la solution n'est pas encore optimale : on ferait ensuite entrer $x_2$.` : r`Tous les coûts réduits sont négatifs : la solution obtenue, avec $x_2 = 0$, est optimale.`}`.replace('La plus petite valeur est la seconde limite atteinte en premier : c\'est', 'La plus petite de ces deux valeurs décide : c\'est')
});
};
const progAdmissible = () => {
const A = [[rnd(1, 4), rnd(1, 4)], [rnd(1, 4), rnd(1, 4)]], c = [rnd(3, 9), rnd(3, 9)], b = [rnd(4, 20), rnd(4, 20)], bon = (y) => y.every((t) => t >= 0) && c.every((d, j) => A[0][j] * y[0] + A[1][j] * y[1] >= d);
const tous = []; for (let i = -1; i <= 6; i++) for (let j = -1; j <= 6; j++) tous.push([i, j]);
const V = melange(tous.filter((y) => bon(y) && y[0] + y[1] < 8)), F = melange(tous.filter((y) => !bon(y) && y[0] + y[1] > 0 && (Math.min(...y) >= 0 ? c.some((d, j) => A[0][j] * y[0] + A[1][j] * y[1] >= d - 3) : c.every((d, j) => A[0][j] * y[0] + A[1][j] * y[1] >= d)))), v = rnd(1, 3);
if (V.length < 3 || F.length < 3) return progAdmissible();
return G._multiQuestion({
titre: 'Points admissibles du dual', competence: 'Vérifier l\'admissibilité dans le programme dual',
sujet: r`On considère le programme linéaire
${plTexte(lin(c, ['x', 'y']), [[...A[0], r`\le`, b[0]], [...A[1], r`\le`, b[1]]])}
Une proposition est juste si le couple $(y_1, y_2)$ est admissible pour le programme **dual**.`,
indice: r`Écris d'abord le dual : une variable par contrainte du primal, une contrainte par variable du primal.`, indice2: r`Les contraintes du dual sont $\,{}^tA\,y \ge c$ et $y \ge 0$ : ce sont les **colonnes** de $A$ qui servent.`,
propositions: [...V.slice(0, v).map((y) => [y, 1]), ...F.slice(0, 4 - v).map((y) => [y, 0])].map(([y, ok]) => {
const l = c.map((d, j) => A[0][j] * y[0] + A[1][j] * y[1]), neg = y.some((t) => t < 0), k = l.findIndex((t, j) => t < c[j]);
return propo(`$(y_1, y_2) = (${y.join(', ')})$`, ok, ok ? r`Les contraintes $${lin([A[0][0], A[1][0]], ['y_1', 'y_2'])} \ge ${c[0]}$ et $${lin([A[0][1], A[1][1]], ['y_1', 'y_2'])} \ge ${c[1]}$ sont vérifiées, avec $${l[0]}$ et $${l[1]}$. Donc $${b[0] * y[0] + b[1] * y[1]}$ majore $Z$.` : neg ? r`Une variable duale est négative : on ne peut pas multiplier une inégalité $\le$ par un nombre négatif sans la retourner.` : r`La contrainte $${lin([A[0][k], A[1][k]], ['y_1', 'y_2'])} \ge ${c[k]}$ n'est pas vérifiée : on trouve $${l[k]}$.`);
})
});
};
const progParametre = () => {
const { a, b, ra, rb } = deuxContraintes(), i = rnd(0, 1), l = [a, b][i], k = rnd(1, 9), px = Math.random() < 0.5;
return exo({
title: 'Paramètre donnant une infinité d\'optimums', skill: 'Reconnaître un objectif parallèle à une contrainte',
statement: r`Soit $m > 0$. On considère le programme linéaire
${plTexte(px ? `m\\,x + ${lin([k], ['y'])}` : `${lin([k], ['x'])} + m\\,y`, [[...a, r`\le`, ra], [...b, r`\le`, rb]])}
On admet que chacune des deux contraintes porte un côté du polygone.

**Pour quelle valeur de $m$ tous les points du côté porté par la ${i ? 'seconde' : 'première'} contrainte sont-ils optimaux ?**

${REEL}`,
answer: px ? qa(k * l[0], l[1]) : qa(k * l[1], l[0]), placeholder: 'Ex. : 9/2',
hint1: r`Que vaut $Z$ le long de ce côté, si tous ses points sont optimaux ?`, hint2: r`$Z$ doit être constante sur le côté : la droite $Z = z$ est parallèle à la droite de la contrainte. Les coefficients sont alors proportionnels.`,
solution: r`Tous les points du côté donnent la même valeur de $Z$. Les droites $Z = z$ sont donc parallèles à la droite $${lin(l, ['x', 'y'])} = ${i ? rb : ra}$ : les coefficients sont proportionnels.
$$\dfrac{${px ? 'm' : k}}{${l[0]}} = \dfrac{${px ? k : 'm'}}{${l[1]}}, \quad \text{d'où } m = ${px ? ff(k * l[0], l[1]) : ff(k * l[1], l[0])}.$$

**Vérification.** Pour cette valeur, $Z = ${px ? ff(k, l[1]) : ff(k, l[0])}\,(${lin(l, ['x', 'y'])})$. La contrainte donne donc $Z \le ${ff(k * (i ? rb : ra), px ? l[1] : l[0])}$, avec égalité exactement sur ce côté.

Dans le simplexe, cela se voit à un coût réduit nul pour une variable hors base.`
});
};
const progDiagnostic = () => {
const O = [r`Il a une seule solution optimale`, r`Il a une infinité de solutions optimales`, r`$Z$ n'est pas majorée : il n'y a pas de maximum`, r`Aucun point ne vérifie toutes les contraintes`], le = r`\le`, ge = r`\ge`;
const p = rnd(1, 4), q = rnd(1, 4), a = rnd(1, 8), b = rnd(1, 8), k = rnd(1, 3), coin = [[-p, 1, le, a], [1, -q, le, b]];
const [t, z, cs, why] = pick([
() => { const u = rnd(2, 5), v = rnd(2, 5), s = p * u + q * v, d = s - rnd(1, 3); return [3, [rnd(1, 6), rnd(1, 6)], melange([[p, q, le, d], [1, 0, ge, u], [0, 1, ge, v]]), r`Si $x \ge ${u}$ et $y \ge ${v}$, alors $${lin([p, q], ['x', 'y'])} \ge ${s}$, ce qui dépasse $${d}$. Les contraintes sont incompatibles.`]; },
() => [2, [rnd(1, 5), rnd(1, 5)], coin, r`Pour tout $t \ge 0$, le point $(t, t)$ est admissible : $${lin([-p, 1], ['t', 't'])} \le ${a}$ et $${lin([1, -q], ['t', 't'])} \le ${b}$, car les membres de gauche sont négatifs ou nuls. Or $Z$ tend vers $+\infty$ le long de ces points.`],
() => { const e = rnd(1, 3); return [0, [k, -k * (q + e)], coin, r`Le domaine n'est pas borné, mais cela ne suffit pas pour que $Z$ le soit. D'après la seconde contrainte, $x \le ${lin([b, q], ['', 'y'])}$, donc $Z \le ${lin([k * b, -k * e], ['', 'y'])} \le ${k * b}$. L'égalité demande $y = 0$ et $x = ${b}$ : un seul point.`]; },
() => [1, [k, -k * q], coin, r`$Z = ${k === 1 ? '' : k + r`\,`}(${lin([1, -q], ['x', 'y'])})$ : la seconde contrainte donne $Z \le ${k * b}$, avec égalité pour tous les points $\left(${lin([b, q], ['', 'y'])},\, y\right)$, qui sont admissibles pour $y \ge 0$.`],
() => { const u = rnd(1, 5), v = rnd(1, 5), d = p * u + q * v, U = u + rnd(1, 4); return [1, [k * p, k * q], [[p, q, le, d], [1, 0, le, U]], r`$Z = ${k === 1 ? '' : k + r`\,`}(${lin([p, q], ['x', 'y'])})$ : la première contrainte donne $Z \le ${k * d}$, avec égalité sur tout un côté du polygone, qui contient par exemple $(${u}, ${v})$ et $\left(0, ${ff(d, q)}\right)$.`]; },
() => { const e = rnd(1, 4), f = rnd(1, 4); return [0, [e, f], [[1, 0, le, a], [0, 1, le, b], [1, 1, le, a + b + rnd(1, 3)]], r`Les deux premières contraintes donnent $Z \le ${e * a + f * b}$, avec égalité seulement pour $x = ${a}$ et $y = ${b}$. Ce point vérifie la troisième contrainte : c'est l'unique optimum.`]; }
])();
return qcm({
title: 'Diagnostiquer un programme linéaire', skill: 'Distinguer les quatre issues possibles',
statement: r`On considère le programme linéaire
${plTexte(lin(z, ['x', 'y']), cs)}
**Quelle affirmation décrit ce programme ?**`,
options: [O[t], ...O.filter((_, i) => i !== t)],
explanations: ['', ...O.map((_, i) => (t === 3 ? r`Avant de parler d'optimum, cherche un point qui vérifie toutes les contraintes à la fois. En trouves-tu un ?`
: i === 3 ? r`Teste l'origine : $(0, 0)$ vérifie-t-elle toutes les contraintes ?`
: t === 2 ? r`Regarde d'abord si $Z$ peut augmenter sans fin : essaie les points $(t, t)$ avec $t$ de plus en plus grand.`
: [r`Compare les coefficients de $Z$ avec ceux des contraintes : $Z$ peut-elle garder la même valeur tout le long d'un côté du domaine ?`, r`Il faudrait que $Z$ soit constante sur tout un côté du domaine. Compare ses coefficients avec ceux des contraintes atteintes à l'optimum.`, r`Cherche à majorer $Z$ à l'aide des contraintes : y a-t-il un nombre qu'elle ne peut pas dépasser ?`][i])).filter((_, i) => i !== t)],
hint1: r`Fais un dessin rapide. Le domaine est-il vide ? Est-il borné ?`, hint2: r`Un domaine non borné n'empêche pas forcément un maximum : regarde si $Z$ augmente dans les directions qui partent à l'infini.`,
solution: r`**${O[t]}.** ${why}`
});
};
const progMarginal = () => {
const { a, b, S, ra, rb } = deuxContraintes(); let y1, y2, c; const D = a[0] * b[1] - a[1] * b[0];
let n = 0; do { c = [rnd(1, 9), rnd(1, 9)]; y1 = c[0] * b[1] - c[1] * b[0]; y2 = a[0] * c[1] - a[1] * c[0]; n++; } while ((y1 >= 0 || y2 >= 0) && n < 200);
if (y1 >= 0 || y2 >= 0) return progMarginal();
return exo({
title: 'Prix marginaux de deux ressources', skill: 'Calculer la solution duale par les écarts complémentaires',
statement: r`Un atelier fabrique $x$ lots d'un produit A et $y$ lots d'un produit B. Le bénéfice est $Z$, en centaines d'euros. Les deux contraintes viennent des heures disponibles sur deux machines :
${plTexte(lin(c, ['x', 'y']), [[...a, r`\le`, ra], [...b, r`\le`, rb]])}
L'optimum est atteint en $(x, y) = (${S.join(', ')})$, où les deux machines sont pleinement utilisées.

**Donner le couple $(y_1 ; y_2)$ des prix marginaux, c'est-à-dire le gain sur $Z$ pour une petite augmentation d'une heure de chaque machine.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep([qa(y1, D), qa(y2, D)]), placeholder: '(1/3 ; 4/3)',
hint1: r`Les prix marginaux sont les solutions du programme dual. À l'optimum, $x > 0$ et $y > 0$ : que disent les écarts complémentaires ?`, hint2: r`Comme $x$ et $y$ sont strictement positifs, les deux contraintes du dual sont des égalités : résous $\,{}^tA\,\begin{pmatrix} y_1 \\ y_2 \end{pmatrix} = c$.`,
solution: r`Comme $x > 0$ et $y > 0$ à l'optimum, les écarts complémentaires imposent l'égalité dans les deux contraintes du dual :
$$\begin{cases} ${lin([a[0], b[0]], ['y_1', 'y_2'])} = ${c[0]} \\ ${lin([a[1], b[1]], ['y_1', 'y_2'])} = ${c[1]} \end{cases}$$

La résolution donne $y_1 = ${ff(y1, D)}$ et $y_2 = ${ff(y2, D)}$. Ces nombres sont positifs : la solution duale est admissible, ce qui confirme que le point est optimal.

**Contrôle par dualité forte.** $${ra} \times ${ff(y1, D)} + ${rb} \times ${ff(y2, D)} = ${c[0] * S[0] + c[1] * S[1]}$, et $Z(${S.join(', ')}) = ${c[0] * S[0] + c[1] * S[1]}$.

Ce prix n'est valable que pour de petites variations, tant que les deux mêmes contraintes restent saturées à l'optimum.`
});
};
const progJuger = () => juger({
titre: 'Simplexe et dualité : juger des affirmations', competence: 'Connaître les résultats de la programmation linéaire',
sujet: r`$(P)$ est un programme linéaire de maximisation, et $(D)$ est son dual.`,
indice: r`Pour chaque affirmation, essaie un programme à une ou deux variables, facile à dessiner.`,
vrai: [
propo(r`Si $(P)$ a une solution optimale et si son domaine a des sommets, alors un sommet est optimal.`, 1, r`C'est le théorème qui justifie le simplexe : on peut se limiter aux sommets.`),
propo(r`Si $x$ est admissible pour $(P)$ et $y$ pour $(D)$, avec la même valeur, alors les deux sont optimaux.`, 1, r`Par dualité faible, chaque valeur du dual majore chaque valeur du primal. L'égalité interdit toute amélioration.`),
propo(r`Si $(P)$ n'est pas majoré, alors $(D)$ n'a aucun point admissible.`, 1, r`Un point admissible du dual donnerait un majorant de $Z$, d'après la dualité faible.`),
propo(r`L'ensemble des solutions optimales de $(P)$ est convexe.`, 1, r`C'est l'intersection du domaine avec l'ensemble d'équation $Z = z^{\ast}$. Tous deux sont convexes.`),
propo(r`Si une contrainte de $(P)$ n'est pas saturée à l'optimum, sa variable duale est nulle.`, 1, r`C'est un écart complémentaire : le produit de l'écart et de la variable duale est nul.`),
propo(r`Avec la règle de Bland, l'algorithme du simplexe s'arrête toujours.`, 1, r`Cette règle empêche de cycler sur des bases dégénérées, et il n'y a qu'un nombre fini de bases.`)
],
faux: [
propo(r`Si le domaine de $(P)$ n'est pas borné, alors $Z$ n'est pas majorée.`, 0, r`Pour $\max(-x)$ avec $x \ge 0$, le domaine n'est pas borné, et le maximum est $0$.`),
propo(r`Une solution optimale est toujours unique.`, 0, r`Si $Z$ est parallèle à un côté du polygone, tout ce côté peut être optimal.`),
propo(r`Si $(P)$ n'a aucun point admissible, alors $(D)$ n'est pas minoré.`, 0, r`Il se peut aussi que $(D)$ n'ait aucun point admissible.`),
propo(r`Toute solution optimale de $(P)$ est un sommet du domaine.`, 0, r`S'il y a plusieurs solutions optimales, les points situés entre deux d'entre elles le sont aussi, sans être des sommets.`),
propo(r`Augmenter le second membre d'une contrainte $\le$ augmente toujours strictement l'optimum.`, 0, r`Si la contrainte n'est pas saturée, l'optimum ne change pas : son prix marginal est nul.`),
propo(r`À chaque pivot du simplexe, la valeur de $Z$ augmente strictement.`, 0, r`Sur une base dégénérée, la variable entrante peut prendre la valeur $0$ : $Z$ ne change pas.`)
]
});
const progOrdre = () => pick([
() => preuve('dualité faible', r`$x$ est admissible pour $\max\,{}^tc\,x$, $Ax \le b$, $x \ge 0$, et $y$ est admissible pour $\min\,{}^tb\,y$, $\,{}^tA\,y \ge c$, $y \ge 0$. On veut montrer que $\,{}^tc\,x \le {}^tb\,y$.`, [
r`Comme $y$ est admissible pour le dual, $c \le {}^tA\,y$. On multiplie par $x \ge 0$ : $\,{}^tc\,x \le {}^t({}^tA\,y)\,x$.`,
r`On transpose le membre de droite de cette inégalité : c'est ${'$'}\,{}^ty\,(Ax)$.`,
r`On utilise alors l'admissibilité de $x$ pour majorer $Ax$ par $b$. Comme $y \ge 0$, on obtient $\,{}^ty\,(Ax) \le {}^ty\,b$.`,
r`On enchaîne les deux inégalités : $\,{}^tc\,x \le {}^ty\,(Ax) \le {}^ty\,b = {}^tb\,y$.`
], r`chaque contrainte de signe sert une fois : $x \ge 0$ pour la première inégalité, $y \ge 0$ pour la seconde.`, r`La première étape utilise la contrainte du dual.`),
() => preuve('critère d\'arrêt du simplexe', r`Pour une base réalisable $B$, on a écrit $Z = z_0 + \sum_{j \notin B} \overline{c}_j x_j$, égalité vraie pour tout point qui vérifie les contraintes d'égalité. On suppose $\overline{c}_j \le 0$ pour tout $j \notin B$. On veut montrer que la solution de base est optimale.`, [
r`Soit $x$ un point admissible quelconque. Toutes ses coordonnées sont positives.`,
r`Pour ce point, chaque produit $\overline{c}_jx_j$ est donc négatif ou nul, car $\overline{c}_j \le 0$.`,
r`En remplaçant dans l'expression de $Z$, on obtient $Z(x) \le z_0$.`,
r`Ce majorant $z_0$ est atteint : la solution de base a toutes ses variables hors base nulles, donc $Z$ y vaut $z_0$.`,
r`Aucun point admissible ne fait donc mieux que la solution de base : elle est optimale.`
], r`l'expression de $Z$ avec les variables hors base est à elle seule une preuve d'optimalité.`),
() => preuve('KKT suffit dans le cas convexe', r`$f$ et $g$ sont convexes et différentiables sur $\mathbb{R}^n$. Le point $x^{\ast}$ vérifie $g(x^{\ast}) \le 0$, et il existe $\mu \ge 0$ tel que $\nabla f(x^{\ast}) + \mu\nabla g(x^{\ast}) = 0$ et $\mu g(x^{\ast}) = 0$. On veut montrer que $x^{\ast}$ minimise $f$ sous la contrainte $g \le 0$.`, [
r`On pose $L(x) = f(x) + \mu g(x)$. Comme $\mu \ge 0$, cette fonction est convexe.`,
r`Le gradient de $L$ s'annule en $x^{\ast}$ : par convexité, $x^{\ast}$ minimise donc $L$ sur $\mathbb{R}^n$.`,
r`Pour tout $x$ admissible, ce minimum donne $f(x^{\ast}) + \mu g(x^{\ast}) \le f(x) + \mu g(x)$.`,
r`Dans cette inégalité, le terme $\mu g(x^{\ast})$ est nul, et $\mu g(x) \le 0$ car $\mu \ge 0$ et $g(x) \le 0$.`,
r`Il reste $f(x^{\ast}) \le f(x)$ pour tout $x$ admissible.`
], r`le multiplicateur transforme un problème avec contrainte en un problème sans contrainte.`)
])();
const progSensibilite = () => {
const { a, b, S, ra, rb } = deuxContraintes(), c = rnd(1, 9), px = Math.random() < 0.5;
const lo = px ? [c * a[0], a[1]] : [c * b[1], b[0]], hi = px ? [c * b[0], b[1]] : [c * a[1], a[0]];
return exo({
title: 'Analyse de sensibilité sur l\'objectif', skill: 'Étudier la stabilité d\'un sommet optimal',
statement: r`Soit $m > 0$ un prix qui peut varier. On considère le programme linéaire
${plTexte(px ? `m\\,x + ${lin([c], ['y'])}` : `${lin([c], ['x'])} + m\\,y`, [[...a, r`\le`, ra], [...b, r`\le`, rb]])}
Les deux droites des contraintes se coupent en $S(${S.join(', ')})$.

**Pour quelles valeurs de $m$ le point $S$ est-il une solution optimale ?**

*Écrire un intervalle, par exemple [3/2 ; 4].*`,
answer: `[${qa(...lo)};${qa(...hi)}]`, placeholder: '[… ; …]',
hint1: r`Quand $m$ varie, la droite $Z = z$ tourne autour de $S$. Entre quelles positions $S$ reste-t-il le meilleur point ?`, hint2: r`La pente de cette droite doit rester entre celles des deux contraintes. Autre méthode : cherche quand la solution du dual reste positive.`,
solution: r`$S$ est optimal si et seulement si on peut écrire $Z$ comme une combinaison des deux contraintes à coefficients $y_1, y_2 \ge 0$ :
$$\begin{cases} ${lin([a[0], b[0]], ['y_1', 'y_2'])} = ${px ? 'm' : c} \\ ${lin([a[1], b[1]], ['y_1', 'y_2'])} = ${px ? c : 'm'} \end{cases}$$

Cela revient à demander que le rapport des coefficients de $x$ et de $y$ dans $Z$ soit compris entre ceux des deux contraintes :
$$${ff(...a)} \le ${px ? `\\dfrac{m}{${c}}` : `\\dfrac{${c}}{m}`} \le ${ff(...b)}.$$

On obtient $m \in \left[${ff(...lo)} ; ${ff(...hi)}\right]$.

Aux deux bornes, $S$ reste optimal, mais il n'est plus le seul : tout un côté l'est aussi. En dehors, l'optimum saute à un autre sommet.`
});
};
const progProjection = () => {
let a, b, c, P, n, N; do { a = rnd(-4, 4); b = rnd(-4, 4); P = [rnd(-5, 7), rnd(-5, 7)]; c = rnd(-6, 12); N = a * a + b * b; n = a * P[0] + b * P[1] - c; } while (!a || !b || n <= 0 || pgcd(a, b) > 1 || n % N && (N / pgcd(n, N) > 5));
const g = lin([a, b], ['x', 'y']), T = [[P[0] * N - n * a, N], [P[1] * N - n * b, N], [2 * n, N]];
return exo({
title: 'Minimiser une distance avec les conditions KKT', skill: 'Résoudre un problème convexe avec une contrainte',
statement: r`On veut minimiser $f(x, y) = ${P[0] ? `(x ${pm(-P[0])})^2` : 'x^2'} + ${P[1] ? `(y ${pm(-P[1])})^2` : 'y^2'}$ sous la contrainte $${g} \le ${c}$. On note $\mu$ le multiplicateur, avec la condition
$$\nabla f(x, y) + \mu\,\nabla g(x, y) = 0, \quad \text{où } g(x, y) = ${lin([a, b, -c], ['x', 'y', ''])}.$$

**Donner le triplet $(x ; y ; \mu)$ de la solution.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep(T.map((t) => qa(...t))), placeholder: '(1 ; 5/2 ; 3)',
hint1: r`Le minimum sans contrainte est-il admissible ? Si non, que peux-tu dire de la contrainte à l'optimum ?`, hint2: r`La contrainte est saturée. Exprime $x$ et $y$ en fonction de $\mu$, puis remplace dans $${g} = ${c}$.`,
solution: r`**La contrainte est active.** Sans contrainte, le minimum est en $(${P.join(', ')})$, où $${g} = ${n + c} > ${c}$ : ce point n'est pas admissible. Donc $\mu > 0$ et $${g} = ${c}$.

**Équations.** $2${P[0] ? `(x ${pm(-P[0])})` : 'x'} ${lin([1, a], ['', r`\mu`]).slice(1).trim()} = 0$ et $2${P[1] ? `(y ${pm(-P[1])})` : 'y'} ${lin([1, b], ['', r`\mu`]).slice(1).trim()} = 0$. Donc
$$x = ${P[0] ? P[0] : ''} ${a > 0 ? '-' : P[0] ? '+' : ''} \dfrac{${Math.abs(a) === 1 ? '' : Math.abs(a)}\mu}{2}, \qquad y = ${P[1] ? P[1] : ''} ${b > 0 ? '-' : P[1] ? '+' : ''} \dfrac{${Math.abs(b) === 1 ? '' : Math.abs(b)}\mu}{2}.$$

**Multiplicateur.** On remplace dans $${g} = ${c}$ : $${n + c} - \dfrac{${N}\mu}{2} = ${c}$, donc $\mu = ${ff(2 * n, N)} \ge 0$.

D'où $x = ${ff(...T[0])}$ et $y = ${ff(...T[1])}$.

$f$ et $g$ sont convexes : les conditions KKT suffisent, c'est bien le minimum. C'est la projection orthogonale du point $(${P.join(', ')})$ sur la droite $${g} = ${c}$.`
});
};
const progChangement = () => {
const { a, b, S, rb } = deuxContraintes(5), ra = a[0] * S[0] + a[1] * S[1];
let c, n = 0; do { c = [rnd(1, 9), rnd(1, 9)]; n++; } while (!(c[0] * a[1] > c[1] * a[0] && c[0] * b[1] < c[1] * b[0]) && n < 200); if (n >= 200) return progChangement();
const h = S[1] + rnd(1, 4), y0 = rb / b[1], lim = y0 <= h ? null : h; if (lim === null || (rb - b[1] * h) % b[0]) return progChangement();
const xh = (rb - b[1] * h) / b[0], rmax = a[0] * xh + a[1] * h, zmax = c[0] * xh + c[1] * h; if (rmax <= ra) return progChangement();
const D = a[0] * b[1] - a[1] * b[0], y1 = [c[0] * b[1] - c[1] * b[0], D];
return exo({
title: 'Jusqu\'où augmenter une ressource', skill: 'Déterminer la zone de validité d\'un prix marginal',
statement: r`On considère le programme linéaire
${plTexte(lin(c, ['x', 'y']), [[...a, r`\le`, 'b_1'], [...b, r`\le`, rb], [0, 1, r`\le`, h]])}
Pour $b_1 = ${ra}$, l'optimum est en $(${S.join(', ')})$, où les deux premières contraintes sont saturées. On augmente peu à peu $b_1$.

**Donner le couple $(\beta ; Z^{\ast})$, où $\beta$ est la plus grande valeur de $b_1$ pour laquelle ces deux contraintes restent saturées à l'optimum, et $Z^{\ast}$ la valeur optimale correspondante.**`,
answer: rep([rmax, zmax]), placeholder: '(β ; Z*)',
hint1: r`Quand $b_1$ augmente, le sommet optimal glisse le long de la droite de la deuxième contrainte. Dans quel sens ?`, hint2: r`Ce sommet reste admissible tant que $y \le ${h}$ et $x \ge 0$. Cherche laquelle de ces deux limites est atteinte la première.`,
solution: r`Le sommet reste sur la droite $${lin(b, ['x', 'y'])} = ${rb}$. Quand $b_1$ augmente, $y$ augmente et $x$ diminue, car $${ff(...a)} < ${ff(...b)}$.

**Limite.** Avec $x = 0$, on aurait $y = ${ff(rb, b[1])} > ${h}$ : c'est donc $y = ${h}$ qui est atteint en premier. Alors $x = \dfrac{${rb} - ${b[1]} \times ${h}}{${b[0]}} = ${xh}$.

En ce point, $\beta = ${a[0]} \times ${xh} + ${a[1]} \times ${h} = ${rmax}$ et $Z^{\ast} = ${c[0]} \times ${xh} + ${c[1]} \times ${h} = ${zmax}$.

**Contrôle avec le prix marginal.** Le prix marginal de la première ressource est $y_1 = ${ff(...y1)}$. L'optimum passe de $${c[0] * S[0] + c[1] * S[1]}$ à $${c[0] * S[0] + c[1] * S[1]} + ${ff(...y1)} \times ${rmax - ra} = ${zmax}$.

Au-delà de $${rmax}$, la première contrainte n'est plus saturée : l'augmenter encore ne rapporte plus rien.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-PROG'(tier) {
return tire(tier, {
1: [progBases, progRapports, progDual],
2: [progFigure, progPivot, progAdmissible],
3: [progParametre, progDiagnostic, progMarginal, progJuger, progOrdre],
4: [progSensibilite, progProjection, progChangement, progOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-PROG"] = "5b0c22";
