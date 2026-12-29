// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_NUM(tier) {
const more = this._L23_more('L3NUM', tier);
if (more) return more;
const C = 'L3-NUM';
if (tier === 1) {
let a;
let m;
let b;
let d;
do { a = this.randNonZero(-5, 5); m = this.randNonZero(-3, 3); b = this.randInt(-6, 6); d = this.randInt(-9, 9); } while (d - b * m === 0);
const c = m * a;
const u22 = d - b * m;
const A = this._L3pm([[a, b], [c, d]]);
if (Math.random() < 0.5) {
return this.makeMcq(C, 1, 'Factorisation LU d\'une matrice 2×2 : coefficient de $L$',
'Effectuer une étape d\'élimination de Gauss',
`On cherche la factorisation $A = LU$ (avec $L$ triangulaire inférieure à diagonale unité) de $A = ${A}$. Que vaut le coefficient $\\ell_{21}$ de $L$ ?`,
`$\\ell_{21} = ${m}$`,
[-m, c, this.frac(a, c), u22, m + 1, a, m - 1].map((v) => `$\\ell_{21} = ${v}$`),
'$\\ell_{21}$ est le multiplicateur de l\'élimination : $\\ell_{21} = \\frac{a_{21}}{a_{11}}$.',
`On effectue $L_2 \\leftarrow L_2 - \\ell_{21} L_1$ pour annuler $a_{21} = ${c}$.`,
`$\\ell_{21} = ${c} / ${this.paren(a)} = ${m}$, puis $u_{22} = ${d} - ${this.paren(m)} \\times ${this.paren(b)} = ${u22}$.`);
}
return this.makeMcq(C, 1, 'Factorisation LU d\'une matrice 2×2 : coefficient de $U$',
'Effectuer une étape d\'élimination de Gauss',
`On cherche la factorisation $A = LU$ (avec $L$ triangulaire inférieure à diagonale unité) de $A = ${A}$. Que vaut le coefficient $u_{22}$ de $U$ ?`,
`$u_{22} = ${u22}$`,
[d + b * m, d, a * d - b * c, d - m, d - b, b * m - d, u22 + 1].map((v) => `$u_{22} = ${v}$`),
'$u_{22} = a_{22} - \\ell_{21} a_{12}$ avec $\\ell_{21} = \\frac{a_{21}}{a_{11}}$.',
'Calcule d\'abord le multiplicateur $\\ell_{21}$, puis effectue l\'élimination sur la deuxième ligne.',
`$\\ell_{21} = ${m}$ et $u_{22} = ${d} - ${this.paren(m)} \\times ${this.paren(b)} = ${u22}$. On vérifie que $\\det A = u_{11}u_{22} = ${a} \\times ${this.paren(u22)} = ${a * u22}$.`);
}
if (tier === 2 && Math.random() < 0.5) {
const p = this.randInt(1, 4);
const q = this.randInt(-4, 4);
const r = this.randInt(1, 4);
const A = this._L3pm([[p * p, p * q], [p * q, q * q + r * r]]);
const L = (rows) => `$L = ${this._L3pm(rows)}$`;
return this.makeMcq(C, 2, 'Factorisation de Cholesky 2×2',
'Calculer $L$ triangulaire inférieure à diagonale positive avec $A = L\\,{}^tL$',
`La matrice symétrique définie positive $A = ${A}$ admet une factorisation de Cholesky $A = L\\,{}^tL$. Que vaut $L$ ?`,
L([[p, 0], [q, r]]),
[[L([[p, 0], [q, r * r]]), 'La première colonne est juste. Le dernier coefficient de $L\\,{}^tL$ est $\\ell_{21}^2 + \\ell_{22}^2$ : une racine carrée a été oubliée.'], [L([[p * p, 0], [p * q, r]]), 'La première colonne de $A$ a été recopiée : dans $L\\,{}^tL$, le premier coefficient est $\\ell_{11}^2$.'], [L([[p, 0], [-q, r]]), `Contrôler le signe de $\\ell_{21}$ : le produit $\\ell_{11}\\ell_{21}$ doit redonner $a_{21} = ${p * q}$.`], [L([[p, q], [0, r]]), 'Cette matrice est triangulaire supérieure : c\'est ${}^tL$, alors que l\'on demande $L$.'], [L([[p, 0], [q, q * q + r * r]]), `La première colonne est juste, mais $${q * q + r * r}$ est le coefficient $a_{22}$ recopié, alors que $a_{22} = \\ell_{21}^2 + \\ell_{22}^2$.`], [L([[p, 0], [q + 1, r]]), `Contrôle : le produit $\\ell_{11}\\ell_{21}$ doit redonner $a_{21} = ${p * q}$. Est-ce le cas ?`], [L([[p, 0], [2 * q + 1, r]]), `Contrôle : le produit $\\ell_{11}\\ell_{21}$ doit redonner $a_{21} = ${p * q}$. Est-ce le cas ?`], [L([[p + 1, 0], [q, r]]), `Contrôle : le carré de $\\ell_{11}$ doit redonner $a_{11} = ${p * p}$. Est-ce le cas ?`]],
'$\\ell_{11} = \\sqrt{a_{11}}$, $\\ell_{21} = \\frac{a_{21}}{\\ell_{11}}$, $\\ell_{22} = \\sqrt{a_{22} - \\ell_{21}^2}$.',
`$\\ell_{11} = \\sqrt{${p * p}} = ${p}$.`,
`$\\ell_{11} = ${p}$, $\\ell_{21} = ${p * q} / ${p} = ${q}$, $\\ell_{22} = \\sqrt{${q * q + r * r} - ${q * q}} = ${r}$. On vérifie $L\\,{}^tL = A$.`);
}
if (tier === 3 && Math.random() < 0.5) {
let a;
let b;
let c;
let d;
do { a = this.randInt(-5, 5); b = this.randInt(-5, 5); c = this.randInt(-5, 5); d = this.randInt(-5, 5); } while (a * d - b * c === 0 || [a, b, c, d].filter((x) => x === 0).length > 1);
const det = a * d - b * c;
const nA = Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(d));
const nI = Math.max(Math.abs(d) + Math.abs(b), Math.abs(c) + Math.abs(a));
const ans = this.frac(nA * nI, Math.abs(det));
return this.makeMcq(C, 3, 'Conditionnement d\'une matrice 2×2',
'Calculer $\\operatorname{cond}_\\infty(A) = \\|A\\|_\\infty \\|A^{-1}\\|_\\infty$',
`Calculer le conditionnement $\\operatorname{cond}_\\infty(A) = \\|A\\|_\\infty \\|A^{-1}\\|_\\infty$ de $A = ${this._L3pm([[a, b], [c, d]])}$, où $\\|\\cdot\\|_\\infty$ est la norme subordonnée (maximum des sommes des valeurs absolues sur les lignes).`,
`$\\operatorname{cond}_\\infty(A) = ${ans}$`,
[String(nA), this.frac(nA, Math.abs(det)), String(nA * nI), String(Math.abs(det)), this.frac(nI, Math.abs(det))].map((v) => `$\\operatorname{cond}_\\infty(A) = ${v}$`),
'$A^{-1} = \\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
'Calcule $\\det A$ et $\\|A\\|_\\infty$, puis $\\|A^{-1}\\|_\\infty$ à partir des sommes $|d| + |b|$ et $|c| + |a|$.',
`$\\|A\\|_\\infty = ${nA}$, $\\det A = ${det}$ et $\\|A^{-1}\\|_\\infty = ${this.frac(nI, Math.abs(det))}$. Donc $\\operatorname{cond}_\\infty(A) = ${nA} \\times ${this.frac(nI, Math.abs(det))} = ${ans}$.`);
}
if (tier === 3) return this._L3NUM_lu3();
if (tier === 4) return Math.random() < 0.5 ? this._L3NUM_chol3() : this._L3NUM_gs3();
const a11 = this.randInt(3, 8);
const a22 = this.randInt(3, 8);
const a12 = this.randNonZero(-2, 2);
const a21 = this.randNonZero(-2, 2);
const b1 = this.randNonZero(-9, 9);
const b2 = this.randNonZero(-9, 9);
const sys = `\\begin{cases} ${this.poly([[a11, 'x'], [a12, 'y']])} = ${b1} \\\\ ${this.poly([[a21, 'x'], [a22, 'y']])} = ${b2} \\end{cases}`;
const pt = (x, y) => `\\left(${x} ; ${y}\\right)`;
const det = a11 * a22 - a12 * a21;
const exact = pt(this.frac(b1 * a22 - a12 * b2, det), this.frac(a11 * b2 - a21 * b1, det));
const x1 = pt(this.frac(b1, a11), this.frac(b2, a22));
if (Math.random() < 0.5) {
const ans = pt(this.frac(b1 * a22 - a12 * b2, a11 * a22), this.frac(b2 * a11 - a21 * b1, a11 * a22));
return this.makeMcq(C, 2, 'Méthode de Jacobi : deux itérations',
'Appliquer la méthode itérative de Jacobi',
`On résout le système $${sys}$ par la méthode de Jacobi en partant de $(x^{(0)}, y^{(0)}) = (0 ; 0)$. Que vaut $(x^{(2)}, y^{(2)})$ ?`,
`$${ans}$`,
[`$${x1}$`, `$${exact}$`, `$${pt(this.frac(b1 * a22 + a12 * b2, a11 * a22), this.frac(b2 * a11 + a21 * b1, a11 * a22))}$`, `$${pt(this.frac(b2 * a11 - a21 * b1, a11 * a22), this.frac(b1 * a22 - a12 * b2, a11 * a22))}$`],
'Jacobi : $x^{(k+1)} = \\frac{b_1 - a_{12}y^{(k)}}{a_{11}}$ et $y^{(k+1)} = \\frac{b_2 - a_{21}x^{(k)}}{a_{22}}$.',
`Première itération : $(x^{(1)}, y^{(1)}) = ${x1}$.`,
`$(x^{(1)}, y^{(1)}) = ${x1}$, puis $x^{(2)} = \\frac{${b1} - ${this.paren(a12)} \\times ${this.paren(this.frac(b2, a22))}}{${a11}} = ${this.frac(b1 * a22 - a12 * b2, a11 * a22)}$ et $y^{(2)} = \\frac{${b2} - ${this.paren(a21)} \\times ${this.paren(this.frac(b1, a11))}}{${a22}} = ${this.frac(b2 * a11 - a21 * b1, a11 * a22)}$. La matrice est à diagonale strictement dominante, la méthode converge vers $${exact}$.`);
}
const ans = pt(this.frac(b1, a11), this.frac(b2 * a11 - a21 * b1, a11 * a22));
return this.makeMcq(C, 2, 'Méthode de Gauss-Seidel : une itération',
'Appliquer la méthode itérative de Gauss-Seidel',
`On résout le système $${sys}$ par la méthode de Gauss-Seidel en partant de $(x^{(0)}, y^{(0)}) = (0 ; 0)$. Que vaut $(x^{(1)}, y^{(1)})$ ?`,
`$${ans}$`,
[`$${x1}$`, `$${exact}$`, `$${pt(this.frac(b1, a11), this.frac(b2 * a11 + a21 * b1, a11 * a22))}$`, `$${pt(this.frac(b2, a22), this.frac(b1, a11))}$`],
'Gauss-Seidel utilise immédiatement la nouvelle valeur $x^{(1)}$ pour calculer $y^{(1)}$.',
`$x^{(1)} = ${this.frac(b1, a11)}$.`,
`$x^{(1)} = \\frac{b_1 - a_{12} y^{(0)}}{a_{11}} = ${this.frac(b1, a11)}$, puis $y^{(1)} = \\frac{${b2} - ${this.paren(a21)} \\times ${this.paren(this.frac(b1, a11))}}{${a22}} = ${this.frac(b2 * a11 - a21 * b1, a11 * a22)}$.`);
},
_L3pm(rows) {
return `\\begin{pmatrix} ${rows.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
},
_L3NUM_fams(tier) {
return {
1: [this._L3NUM_newton, this._L3NUM_euler],
2: [this._L3NUM_jacobiRho, this._L3NUM_lagrange, this._L3NUM_trapeze],
3: [this._L3NUM_gsRho, this._L3NUM_simpson, this._L3NUM_divdiff],
4: [this._L3NUM_ntrap, this._L3NUM_gradStep]
}[tier];
},
_L3NUM_lu3() {
const C = 'L3-NUM';
const l21 = this.randNonZero(-3, 3), l31 = this.randNonZero(-3, 3), l32 = this.randNonZero(-2, 2);
const u11 = this.randNonZero(-3, 3), u12 = this.randInt(-3, 3), u13 = this.randInt(-3, 3);
const u22 = this.randNonZero(-3, 3), u23 = this.randNonZero(-3, 3), u33 = this.randNonZero(-5, 5);
const L = [[1, 0, 0], [l21, 1, 0], [l31, l32, 1]];
const U = [[u11, u12, u13], [0, u22, u23], [0, 0, u33]];
const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => L[i][0] * U[0][j] + L[i][1] * U[1][j] + L[i][2] * U[2][j]));
const a33p = A[2][2] - l31 * u13;
const T = (v) => `$u_{33} = ${v}$`;
return this.makeMcq(C, 3, 'Factorisation LU d\'une matrice 3×3',
'Enchaîner deux étapes d\'élimination de Gauss',
`On cherche la factorisation $A = LU$ ($L$ triangulaire inférieure à diagonale unité, $U$ triangulaire supérieure) de $A = ${this._L3pm(A)}$. Que vaut le coefficient $u_{33}$ de $U$ ?`,
T(u33),
[a33p, A[2][2], u33 + 2 * l32 * u23, A[2][2] - l31 * u13 + l32 * u23, u11 * u22 * u33, -u33].map(T),
'Première étape : $L_2 \\leftarrow L_2 - \\ell_{21} L_1$ et $L_3 \\leftarrow L_3 - \\ell_{31} L_1$ avec $\\ell_{i1} = \\frac{a_{i1}}{a_{11}}$ ; deuxième étape sur la sous-matrice $2 \\times 2$ restante.',
`Ici $\\ell_{21} = ${l21}$ et $\\ell_{31} = ${l31}$ : après la première étape, la deuxième ligne devient $(0, ${u22}, ${u23})$ et la troisième $(0, ${l32 * u22}, ${a33p})$.`,
`Première étape : $\\ell_{21} = ${A[1][0]} \\div ${this.paren(u11)} = ${l21}$, $\\ell_{31} = ${A[2][0]} \\div ${this.paren(u11)} = ${l31}$ ; les lignes $2$ et $3$ deviennent $(0, ${u22}, ${u23})$ et $(0, ${l32 * u22}, ${a33p})$. Deuxième étape : $\\ell_{32} = ${l32 * u22} \\div ${this.paren(u22)} = ${l32}$, puis $u_{33} = ${a33p} - ${this.paren(l32)} \\times ${this.paren(u23)} = ${u33}$. Contrôle : $\\det A = u_{11}u_{22}u_{33} = ${u11 * u22 * u33}$.`
);
},
_L3NUM_chol3() {
const C = 'L3-NUM';
const p = this.randInt(1, 3), r = this.randInt(1, 3), u = this.randInt(1, 3);
const q = this.randNonZero(-3, 3), s = this.randNonZero(-3, 3), t = this.randInt(-3, 3);
const L = [[p, 0, 0], [q, r, 0], [s, t, u]];
const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => L[i][0] * L[j][0] + L[i][1] * L[j][1] + L[i][2] * L[j][2]));
const T = (a, b, c) => `$(\\ell_{31} ; \\ell_{32} ; \\ell_{33}) = (${a} ; ${b} ; ${c})$`;
const t2 = this.frac(A[2][1], r);
return this.makeMcq(C, 4, 'Factorisation de Cholesky 3×3',
'Calculer la factorisation de Cholesky $A = L\\,{}^tL$ colonne par colonne',
`La matrice symétrique définie positive $A = ${this._L3pm(A)}$ admet une factorisation de Cholesky $A = L\\,{}^tL$, avec $L$ triangulaire inférieure à diagonale strictement positive. Que vaut la troisième ligne $(\\ell_{31} ; \\ell_{32} ; \\ell_{33})$ de $L$ ?`,
T(s, t, u),
[T(s, t, u * u), T(s, t2, u), T(-s, t, u), T(s, -t, u), T(this.frac(A[2][0], p * p), t, u), T(t, s, u)],
'Colonne par colonne : $\\ell_{11} = \\sqrt{a_{11}}$, $\\ell_{i1} = \\frac{a_{i1}}{\\ell_{11}}$, puis $\\ell_{22} = \\sqrt{a_{22} - \\ell_{21}^2}$, $\\ell_{32} = \\frac{a_{32} - \\ell_{31}\\ell_{21}}{\\ell_{22}}$ et $\\ell_{33} = \\sqrt{a_{33} - \\ell_{31}^2 - \\ell_{32}^2}$.',
`Ici $\\ell_{11} = ${p}$, $\\ell_{21} = ${q}$ et $\\ell_{22} = ${r}$ ; calcule $\\ell_{31} = \\frac{a_{31}}{\\ell_{11}}$, puis $\\ell_{32}$.`,
`$\\ell_{11} = \\sqrt{${A[0][0]}} = ${p}$, $\\ell_{21} = \\frac{${A[1][0]}}{${p}} = ${q}$, $\\ell_{31} = \\frac{${A[2][0]}}{${p}} = ${s}$, $\\ell_{22} = \\sqrt{${A[1][1]} - ${q * q}} = ${r}$, $\\ell_{32} = \\frac{${A[2][1]} - ${this.paren(s)} \\times ${this.paren(q)}}{${r}} = ${t}$, $\\ell_{33} = \\sqrt{${A[2][2]} - ${s * s} - ${t * t}} = ${u}$.`
);
},
_L3NUM_gs3() {
const C = 'L3-NUM';
const d = [this.randInt(3, 6), this.randInt(3, 6), this.randInt(3, 6)];
const o = () => this.randChoice([-1, 1]);
const M = [[d[0], o(), this.randInt(-1, 1)], [o(), d[1], this.randInt(-1, 1)], [this.randInt(-1, 1), o(), d[2]]];
const b = [this.randNonZero(-9, 9), this.randNonZero(-9, 9), this.randInt(-9, 9)];
const v = ['x', 'y', 'z'];
const sys = `\\begin{cases} ${M.map((row, i) => `${this.poly(row.map((c, j) => [c, v[j]]))} = ${b[i]}`).join(' \\\\ ')} \\end{cases}`;
const F = (n, dd) => { const g = this.gcd(Math.abs(n), Math.abs(dd)) || 1; return [n / g * Math.sign(dd), Math.abs(dd) / g]; };
const sub = (x, y) => F(x[0] * y[1] - y[0] * x[1], x[1] * y[1]);
const mulI = (k, x) => F(k * x[0], x[1]);
const divI = (x, k) => F(x[0], x[1] * k);
const tex = (x) => this.frac(x[0], x[1]);
const x1 = F(b[0], d[0]);
const y1 = divI(sub([b[1], 1], mulI(M[1][0], x1)), d[1]);
const z1 = divI(sub(sub([b[2], 1], mulI(M[2][0], x1)), mulI(M[2][1], y1)), d[2]);
const yJ = F(b[1], d[1]);
const zJ = F(b[2], d[2]);
const zMix = divI(sub(sub([b[2], 1], mulI(M[2][0], x1)), mulI(M[2][1], yJ)), d[2]);
if (z1[0] === x1[0] && z1[1] === x1[1]) return this._L3NUM_gs3();
const zSign = divI(sub([b[2], 1], [-(mulI(M[2][0], x1)[0] * mulI(M[2][1], y1)[1] + mulI(M[2][1], y1)[0] * mulI(M[2][0], x1)[1]), mulI(M[2][0], x1)[1] * mulI(M[2][1], y1)[1]]), d[2]);
const T = (x) => `$z^{(1)} = ${tex(x)}$`;
return this.makeMcq(C, 4, 'Méthode de Gauss-Seidel sur un système 3×3',
'Appliquer une itération de Gauss-Seidel en réutilisant les valeurs mises à jour',
`On résout le système $${sys}$ par la méthode de Gauss-Seidel en partant de $(x^{(0)}, y^{(0)}, z^{(0)}) = (0 ; 0 ; 0)$. Que vaut $z^{(1)}$ ?`,
T(z1),
[T(zJ), T(zMix), T(zSign), T(F(z1[0] + z1[1], z1[1]))],
'Gauss-Seidel : chaque nouvelle composante est calculée avec les composantes déjà mises à jour de la même itération.',
`$x^{(1)} = ${tex(x1)}$, puis $y^{(1)} = \\frac{${b[1]} - ${this.paren(M[1][0])} \\times ${this.paren(tex(x1))}}{${d[1]}}$ ; utilise ces deux valeurs dans la troisième équation.`,
`$x^{(1)} = ${tex(x1) === `\\frac{${b[0]}}{${d[0]}}` ? tex(x1) : `\\frac{${b[0]}}{${d[0]}} = ${tex(x1)}`}$ ; $y^{(1)} = \\frac{${b[1]} - ${this.paren(M[1][0])} \\times ${this.paren(tex(x1))}}{${d[1]}} = ${tex(y1)}$ ; $z^{(1)} = \\frac{${b[2]}${M[2][0] === 0 ? '' : ` - ${this.paren(M[2][0])} \\times ${this.paren(tex(x1))}`} - ${this.paren(M[2][1])} \\times ${this.paren(tex(y1))}}{${d[2]}} = ${tex(z1)}$. La matrice est à diagonale strictement dominante, la méthode converge.`
);
},
_L3NUM_newton() {
const cube = Math.random() < 0.4;
const n = cube ? 3 : 2;
const x0 = this.randInt(1, 6);
const a = this.randInt(2, cube ? 40 : 30);
if (x0 ** n === a) return this._L3NUM_newton();
const p = x0 ** n, d = n * x0 ** (n - 1);
const T = (v) => `$x_1 = ${v}$`;
const ans = this.frac((n - 1) * p + a, d);
const dist = cube
? [this.frac(4 * p - a, d), String(x0 - p + a), this.frac(a, x0 * x0), this.frac(p + a, d)]
: [this.frac(3 * p - a, d), String(x0 - p + a), this.frac(a, x0), this.frac(p + a, x0)];
return this.makeMcq('L3-NUM', 1, 'Méthode de Newton : une itération',
'Appliquer la méthode de Newton',
`On cherche un zéro de $f(x) = x^${n} - ${a}$ par la méthode de Newton, en partant de $x_0 = ${x0}$. Calculer $x_1$ sous forme de fraction irréductible.`,
T(ans),
dist.filter((x) => x !== ans).map(T),
'La méthode de Newton s\'écrit $x_{k+1} = x_k - \\frac{f(x_k)}{f\'(x_k)}$.',
`Ici $f(x_0) = ${p - a}$ ; calcule $f'(x_0)$.`,
`$f'(x) = ${n === 2 ? '2x' : '3x^2'}$, donc $f'(x_0) = ${d}$ et $x_1 = ${x0} - ${this.paren(this.frac(p - a, d))} = ${ans}$.`
);
},
_L3NUM_euler() {
const p = this.randChoice([2, 4, 5, 10]);
const a = this.randNonZero(-4, 4);
const b = this.randInt(-5, 5);
const y0 = this.randInt(-5, 5);
if (a * y0 + b === 0 || p + a === 0) return this._L3NUM_euler();
const q = p + a;
const T = (v) => `$y_2 = ${v}$`;
const y1 = this.frac(q * y0 + b, p);
const ans = this.frac(q * q * y0 + q * b + p * b, p * p);
if (ans === y1) return this._L3NUM_euler();
const r = p - a;
const dist = [y1, this.frac(p * y0 + 2 * a * y0 + 2 * b, p), this.frac(r * r * y0 + r * b + p * b, p * p), this.frac(q * q * y0 + q * b, p * p)];
const eq = this.poly([[a, 'y'], [b, '']]);
return this.makeMcq('L3-NUM', 1, 'Schéma d\'Euler explicite : deux pas',
'Appliquer le schéma d\'Euler explicite',
`Pour le problème $y' = ${eq}$, $y(0) = ${y0}$, on applique le schéma d'Euler explicite de pas $h = \\frac{1}{${p}}$. Calculer $y_2$.`,
T(ans),
dist.filter((x) => x !== ans).map(T),
`Le schéma s'écrit $y_{n+1} = y_n + h\\,(${eq.replace(/y/g, 'y_n')})$.`,
`On trouve $y_1 = ${y1}$ ; recommence à partir de $y_1$.`,
`Avec $g(y) = ${eq}$ : $g(y_0) = ${a * y0 + b}$, donc $y_1 = ${y0} + \\frac{1}{${p}} \\times ${this.paren(a * y0 + b)} = ${y1}$. Puis $g(y_1) = ${this.frac(a * (q * y0 + b) + b * p, p)}$, donc $y_2 = ${y1} + \\frac{1}{${p}} \\times ${this.paren(this.frac(a * (q * y0 + b) + b * p, p))} = ${ans}$.`
);
},
_L3NUM_lagrange() {
const x0 = this.randInt(-3, 1);
const x1 = x0 + this.randInt(1, 2);
const x2 = x1 + this.randInt(1, 3);
const xs = [x0, x1, x2];
const ys = [this.randInt(-5, 5), this.randInt(-5, 5), this.randInt(-5, 5)];
const t = this.randInt(x0 - 1, x2 + 1);
if (xs.includes(t) || (ys[0] === ys[1] && ys[1] === ys[2])) return this._L3NUM_lagrange();
const Di = xs.map((xi, i) => xs.reduce((pr, xj, j) => (j === i ? pr : pr * (xi - xj)), 1));
const Ni = xs.map((_, i) => xs.reduce((pr, xj, j) => (j === i ? pr : pr * (t - xj)), 1));
const D = Di[0] * Di[1] * Di[2];
const co = Ni.map((nv, i) => nv * D / Di[i]);
const num = co.reduce((s, c, i) => s + c * ys[i], 0);
const T = (v) => `$P(${t}) = ${v}$`;
const ans = this.frac(num, D);
const dist = [
[this.frac(ys[0] * (x1 - x0) + (ys[1] - ys[0]) * (t - x0), x1 - x0), 'C\'est la valeur donnée par la droite qui passe par les deux premiers points : le troisième n\'est pas utilisé.'],
[this.frac(ys[0] + ys[1] + ys[2], 3), 'C\'est la moyenne des trois valeurs données : les polynômes $L_i$ ne valent pas tous $\\frac{1}{3}$ en ce point.'],
[this.frac(num - 2 * co[1] * ys[1], D), 'Le terme en $L_1$ a le mauvais signe : revoir le signe de chaque facteur de $L_1$ en ce point.'],
[this.frac(co.reduce((s, c, i) => s + Math.abs(c) * ys[i], 0), Math.abs(D)), 'Les valeurs des $L_i$ ont toutes été prises positives : certaines sont négatives en ce point.'],
[this.frac(co[0] * ys[0], D), 'Seul le terme $y_0 L_0$ est compté : il reste à ajouter les deux autres.']
];
const L = (i) => this.frac(Ni[i], Di[i]);
if (L(0) === ans) return this._L3NUM_lagrange();
return this.makeMcq('L3-NUM', 2, 'Polynôme d\'interpolation de Lagrange',
'Évaluer un polynôme d\'interpolation',
`Soit $P$ le polynôme de degré au plus $2$ tel que $P(${x0}) = ${ys[0]}$, $P(${x1}) = ${ys[1]}$ et $P(${x2}) = ${ys[2]}$. Calculer $P(${t})$.`,
T(ans),
dist.filter(([x]) => x !== ans).map(([x, m]) => [T(x), m]),
'Utilise $P = y_0 L_0 + y_1 L_1 + y_2 L_2$, où $L_i(x) = \\prod_{j \\neq i} \\frac{x - x_j}{x_i - x_j}$.',
`Par exemple, $L_0(${t}) = ${L(0)}$ ; calcule de même $L_1(${t})$ et $L_2(${t})$.`,
`$L_0(${t}) = ${L(0)}$, $L_1(${t}) = ${L(1)}$, $L_2(${t}) = ${L(2)}$. Donc $P(${t}) = y_0\\,L_0(${t}) + y_1\\,L_1(${t}) + y_2\\,L_2(${t}) = ${ans}$.`
);
},
_L3NUM_trapeze() {
const al = this.randNonZero(-3, 3);
const be = this.randInt(-4, 4);
const ga = this.randInt(-4, 4);
const a = this.randInt(-2, 2);
const q = this.randChoice([1, 2]);
const Len = q === 1 ? this.randChoice([2, 3]) : this.randChoice([1, 2]);
const b = a + Len, N = Len * q;
const V = [];
for (let i = 0; i <= N; i++) { const n = a * q + i; V.push(al * n * n + be * n * q + ga * q * q); }
const inner = V.slice(1, N).reduce((s, v) => s + v, 0);
const all = V.reduce((s, v) => s + v, 0);
const T = (v) => `$T = ${v}$`;
const ans = this.frac(V[0] + V[N] + 2 * inner, 2 * q ** 3);
const dist = [
[this.frac(2 * al * (b ** 3 - a ** 3) + 3 * be * (b * b - a * a) + 6 * ga * (b - a), 6), 'C\'est la valeur exacte de l\'intégrale : la méthode des trapèzes n\'en donne qu\'une approximation.'],
[this.frac(all - V[N], q ** 3), 'C\'est la méthode des rectangles à gauche : la première valeur compte en entier et la dernière est ignorée.'],
[this.frac(all, q ** 3), 'Les deux valeurs extrêmes comptent en entier, alors que chacune n\'appartient qu\'à un seul trapèze.'],
[this.frac(V[0] + V[N] + 2 * inner, 2 * q * q), 'La somme pondérée des valeurs est juste, mais il manque la multiplication par le pas $h$.'],
[this.frac((V[0] + V[N]) * Len, 2 * q * q), 'C\'est l\'aire d\'un seul trapèze sur tout l\'intervalle : les points intérieurs sont oubliés.']
];
const fx = this.poly([[al, 'x^2'], [be, 'x'], [ga, '']]);
const hT = q === 1 ? '1' : '\\frac{1}{2}';
const vals = V.map((v, i) => `f(${this.frac(a * q + i, q)}) = ${this.frac(v, q * q)}`).join(', \\; ');
return this.makeMcq('L3-NUM', 2, 'Méthode composite des trapèzes',
'Appliquer la formule composite des trapèzes',
`Calculer l'approximation $T$ de $\\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$ donnée par la méthode composite des trapèzes, avec $f(x) = ${fx}$ et le pas $h = ${hT}$.`,
T(ans),
dist.filter(([x]) => x !== ans).map(([x, m]) => [T(x), m]),
'$T = h\\left(\\frac{f(a) + f(b)}{2} + \\sum_{i=1}^{N-1} f(x_i)\\right)$, avec $x_i = a + ih$.',
`Il y a ici $N = ${N}$ sous-intervalles : commence par calculer $f$ aux points $x_i$.`,
`$${vals}$. Les valeurs extrêmes comptant pour moitié, la somme pondérée vaut $${this.frac(V[0] + V[N] + 2 * inner, 2 * q * q)}$, donc $T = ${q === 1 ? '' : `${hT} \\times ${this.paren(this.frac(V[0] + V[N] + 2 * inner, 2 * q * q))} = `}${ans}$.`
);
},
_L3NUM_simpson() {
const c3 = this.randNonZero(-2, 2);
const c2 = this.randInt(-3, 3);
const c1 = this.randInt(-4, 4);
const c0 = this.randInt(-5, 5);
const a = this.randInt(-3, 1);
const b = a + this.randChoice([2, 4]);
const m = (a + b) / 2;
const f = (x) => c3 * x ** 3 + c2 * x * x + c1 * x + c0;
const [fa, fm, fb] = [f(a), f(m), f(b)];
const w = fa + 4 * fm + fb;
const T = (v) => `$S = ${v}$`;
const ans = this.frac((b - a) * w, 6);
const dist = [this.frac((b - a) * (fa + fb), 2), String((b - a) * fm), this.frac((b - a) * w, 3), this.frac((b - a) * (fa + fm + fb), 6)];
const fx = this.poly([[c3, 'x^3'], [c2, 'x^2'], [c1, 'x'], [c0, '']]);
return this.makeMcq('L3-NUM', 3, 'Formule de Simpson',
'Appliquer la formule de Simpson et connaître son degré d\'exactitude',
`Calculer l'approximation $S$ de $\\displaystyle\\int_{${a}}^{${b}} f(x)\\,dx$ donnée par la formule de Simpson simple, avec $f(x) = ${fx}$.`,
T(ans),
dist.filter((x) => x !== ans).map(T),
'$S = \\frac{b - a}{6}\\left(f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right)$.',
`Le milieu de l'intervalle est $${m}$, et $f(${m}) = ${fm}$.`,
`$f(${a}) = ${fa}$, $f(${m}) = ${fm}$, $f(${b}) = ${fb}$, donc $f(a) + 4f(m) + f(b) = ${w}$ et $S = ${this.frac(b - a, 6)} \\times ${this.paren(w)} = ${ans}$. Comme $f$ est de degré $3$ et que la formule est de degré d'exactitude $3$, $S$ est la valeur exacte de l'intégrale.`
);
},
_L3NUM_divdiff() {
const x0 = this.randInt(-3, 3);
const x1 = this.randInt(-3, 3);
const x2 = this.randInt(-3, 3);
if (x0 === x1 || x1 === x2 || x0 === x2) return this._L3NUM_divdiff();
const y0 = this.randInt(-6, 6), y1 = this.randInt(-6, 6), y2 = this.randInt(-6, 6);
const num = (y2 - y1) * (x1 - x0) - (y1 - y0) * (x2 - x1);
const den = (x2 - x1) * (x1 - x0);
if (num === 0) return this._L3NUM_divdiff();
const T = (v) => `$f[x_0, x_1, x_2] = ${v}$`;
const ans = this.frac(num, den * (x2 - x0));
if (ans === this.frac(y1 - y0, x1 - x0)) return this._L3NUM_divdiff();
const dist = [this.frac(num, den), this.frac(num, den * (x2 - x1)), this.frac(-num, den * (x2 - x0)), this.frac(num, den * (x1 - x0))];
return this.makeMcq('L3-NUM', 3, 'Différence divisée d\'ordre 2',
'Calculer des différences divisées',
`Soit $f$ une fonction telle que $f(${x0}) = ${y0}$, $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. On pose $x_0 = ${x0}$, $x_1 = ${x1}$, $x_2 = ${x2}$. Calculer la différence divisée $f[x_0, x_1, x_2]$.`,
T(ans),
dist.filter((x) => x !== ans).map(T),
'$f[x_0, x_1] = \\frac{f(x_1) - f(x_0)}{x_1 - x_0}$ et $f[x_0, x_1, x_2] = \\frac{f[x_1, x_2] - f[x_0, x_1]}{x_2 - x_0}$.',
`On trouve $f[x_0, x_1] = ${this.frac(y1 - y0, x1 - x0)}$ ; calcule $f[x_1, x_2]$.`,
`$f[x_0, x_1] = ${this.frac(y1 - y0, x1 - x0)}$ et $f[x_1, x_2] = ${this.frac(y2 - y1, x2 - x1)}$. Donc $f[x_0, x_1, x_2] = \\frac{${this.frac(y2 - y1, x2 - x1)} - ${this.paren(this.frac(y1 - y0, x1 - x0))}}{${x2 - x0}} = ${ans}$.`
);
},
_L3NUM_ntrap() {
const Len = this.randInt(1, 4);
const M = this.randChoice([1, 2, 3, 4, 6, 8]);
const k = this.randChoice([2, 3, 4]);
const K = Len ** 3 * M * 10 ** k;
const minN = (c) => { let n = 1; while (c * n * n < K) n++; return n; };
const N = minN(12);
const T = (v) => `$N = ${v}$`;
const dist = [[N + 1, 'Cette valeur convient, mais un entier plus petit convient aussi.'], [N - 1, 'Pour cette valeur, le majorant de l\'erreur dépasse encore la précision demandée.'], [minN(8), 'Cette valeur convient, mais ce n\'est pas la plus petite : le dénominateur du majorant est $12$, et non $8$.'], [minN(24), 'Le dénominateur $24$ est celui de la méthode du point milieu : pour les trapèzes, le majorant est deux fois plus grand.']];
return this.makeMcq('L3-NUM', 4, 'Méthode des trapèzes : nombre de sous-intervalles',
'Choisir le pas à partir de la majoration d\'erreur',
`Soit $f$ de classe $\\mathcal{C}^2$ sur $[0 ; ${Len}]$ avec $|f''| \\le ${M}$. Pour la méthode composite des trapèzes à $N$ sous-intervalles, de pas $h$, l'erreur est majorée par $\\frac{(b - a)h^2}{12}\\sup|f''|$, donc ici par $\\frac{(b - a)h^2}{12} \\times ${M}$. Quel est le plus petit entier $N$ pour lequel ce majorant $\\frac{(b - a)h^2}{12} \\times ${M}$ est inférieur ou égal à $10^{-${k}}$ ?`,
T(N),
dist.filter(([x]) => x !== N && x > 0).map(([x, m]) => [T(x), m]),
`Remplace $h$ par $\\frac{${Len}}{N}$ dans la majoration.`,
`La condition équivaut à $12N^2 \\ge ${K}$.`,
`La majoration vaut $\\frac{${Len ** 3 * M}}{12N^2}$. La condition équivaut à $12N^2 \\ge ${K}$. Or $12 \\times ${N - 1}^2 = ${12 * (N - 1) ** 2} < ${K}$ et $12 \\times ${N}^2 = ${12 * N * N} \\ge ${K}$, donc le plus petit entier convenable est $N = ${N}$.`
);
},
_L3NUM_gradStep() {
const s = this.randInt(2, 12);
const t = this.randNonZero(1 - s, s - 1);
const at = Math.abs(t);
const A = this._L3pm([[s, t], [t, s]]);
const lam = `Les valeurs propres de $A$ sont $${s} - ${at} = ${s - at}$ et $${s} + ${at} = ${s + at}$.`;
const v = this.randInt(0, 2);
const title = 'Méthode du gradient : pas et convergence';
const skill = 'Étudier la méthode du gradient à pas fixe';
const start = `Soit $A = ${A}$, symétrique définie positive. On résout $Ax = b$ par la méthode du gradient à pas fixe $\\alpha$.`;
const h1 = 'Le facteur d\'erreur est $\\rho(I - \\alpha A) = \\max_i |1 - \\alpha\\lambda_i|$ : commence par les valeurs propres de $A$.';
if (v === 0) {
const T = (x) => `$\\alpha^* = ${x}$`;
const ans = this.frac(1, s);
return this.makeMcq('L3-NUM', 4, title, skill, `${start} Déterminer le pas $\\alpha^*$ qui minimise le facteur de convergence.`,
T(ans), [this.frac(1, s + at), this.frac(2, s), this.frac(2, s + at), this.frac(1, s - at)].filter((x) => x !== ans).map(T),
h1, 'Le meilleur pas fixe est $\\alpha^* = \\frac{2}{\\lambda_{\\min} + \\lambda_{\\max}}$.',
`${lam} Donc $\\alpha^* = \\frac{2}{${s - at} + ${s + at}} = ${ans}$.`);
}
if (v === 1) {
const T = (x) => `$\\rho^* = ${x}$`;
const ans = this.frac(at, s);
return this.makeMcq('L3-NUM', 4, title, skill, `${start} Avec le meilleur pas fixe, que vaut le facteur de convergence $\\rho^*$ ?`,
T(ans), [this.frac(s - at, s + at), this.frac(at, s + at), this.frac(2 * at, s), this.frac(s - at, s)].filter((x) => x !== ans).map(T),
h1, 'Le facteur optimal est $\\frac{\\kappa_2(A) - 1}{\\kappa_2(A) + 1} = \\frac{\\lambda_{\\max} - \\lambda_{\\min}}{\\lambda_{\\max} + \\lambda_{\\min}}$.',
`${lam} Donc $\\rho^* = \\frac{${s + at} - ${s - at}}{${s + at} + ${s - at}} = \\frac{${2 * at}}{${2 * s}} = ${ans}$.`);
}
const T = (x) => `$B = ${x}$`;
const ans = this.frac(2, s + at);
return this.makeMcq('L3-NUM', 4, title, skill, `${start} La méthode converge pour tout $x_0$ si et seulement si $0 < \\alpha < B$. Déterminer $B$.`,
T(ans), [this.frac(2, s - at), this.frac(1, s + at), this.frac(2, s), this.frac(1, s)].filter((x) => x !== ans).map(T),
h1, 'On doit avoir $|1 - \\alpha\\lambda| < 1$ pour **chaque** valeur propre $\\lambda$ : laquelle est la plus contraignante ?',
`${lam} La condition $|1 - \\alpha\\lambda| < 1$ équivaut à $0 < \\alpha < \\frac{2}{\\lambda}$ ; la plus contraignante est celle de $\\lambda_{\\max}$, donc $B = ${ans === `\\frac{2}{${s + at}}` ? ans : `\\frac{2}{${s + at}} = ${ans}`}$.`);
},
_L3NUM_jrho() {
let a, b, c, d;
do { a = this.randNonZero(-6, 6); d = this.randNonZero(-6, 6); b = this.randNonZero(-4, 4); c = this.randNonZero(-4, 4); } while (Math.abs(b * c) >= Math.abs(a * d) || this.gcd(Math.abs(b * c), Math.abs(a * d)) === Math.abs(a * d));
return { a, b, c, d, r2: this.frac(Math.abs(b * c), Math.abs(a * d)) };
},
_L3NUM_jacobiRho() {
const { a, b, c, d, r2 } = this._L3NUM_jrho();
return this.makeMcq('L3-NUM', 2, 'Rayon spectral de la matrice de Jacobi',
'Étudier la convergence de la méthode de Jacobi',
`Soit $A = ${this._L3pm([[a, b], [c, d]])}$ et $J = D^{-1}(D - A)$ la matrice d'itération de Jacobi ($D$ = diagonale de $A$). Calculer $\\rho(J)^2$.`,
`$\\rho(J)^2 = ${r2}$`,
[this.frac(Math.abs(b * c), a * a + d * d), this.frac(Math.abs(b) + Math.abs(c), Math.abs(a) + Math.abs(d)), this.frac(Math.abs(a * d), Math.abs(b * c)), this.frac(b * b * c * c, a * a * d * d)].filter((x) => x !== r2).map((x) => `$\\rho(J)^2 = ${x}$`),
`$J = \\begin{pmatrix} 0 & -\\frac{a_{12}}{a_{11}} \\\\ -\\frac{a_{21}}{a_{22}} & 0 \\end{pmatrix}$.`,
'Les valeurs propres $\\mu$ de $J$ vérifient $\\mu^2 = \\frac{a_{12}a_{21}}{a_{11}a_{22}}$.',
`$\\mu^2 = \\frac{${b} \\times ${this.paren(c)}}{${a} \\times ${this.paren(d)}}$, donc $\\rho(J)^2 = ${r2} < 1$ : la méthode de Jacobi converge.`
);
},
_L3NUM_gsRho() {
const { a, b, c, d, r2 } = this._L3NUM_jrho();
return this.makeMcq('L3-NUM', 3, 'Rayon spectral de la matrice de Gauss-Seidel',
'Comparer Jacobi et Gauss-Seidel pour une matrice $2 \\times 2$',
`Soit $A = ${this._L3pm([[a, b], [c, d]])}$. Calculer le rayon spectral $\\rho(G)$ de la matrice d'itération de Gauss-Seidel $G = (D - E)^{-1}F$ (où $A = D - E - F$, $D$ diagonale, $-E$ strictement inférieure, $-F$ strictement supérieure).`,
`$\\rho(G) = ${r2}$`,
[this.frac(Math.abs(b), Math.abs(a)), this.frac(Math.abs(c), Math.abs(d)), this.frac(Math.abs(a * d), Math.abs(b * c)), this.frac(Math.abs(b * c), a * a + d * d)].filter((x) => x !== r2).map((x) => `$\\rho(G) = ${x}$`),
'Écris la première itération : $x_1$ est calculé avec l\'ancien $x_2$, puis $x_2$ avec le nouveau $x_1$.',
'$G = \\begin{pmatrix} 0 & -\\frac{a_{12}}{a_{11}} \\\\ 0 & \\frac{a_{12}a_{21}}{a_{11}a_{22}} \\end{pmatrix}$ est triangulaire.',
`$G$ a pour valeurs propres $0$ et $\\frac{${b} \\times ${this.paren(c)}}{${a} \\times ${this.paren(d)}}$, donc $\\rho(G) = ${r2}$, le carré du rayon spectral de Jacobi : Gauss-Seidel converge deux fois plus vite.`
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const sum = (l) => l.reduce((x, y) => x + y, 0);
const $ = (x) => `$${x}$`;
const txt = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const FRAC = 'Donnez un entier ou une fraction irréductible.';
const askFrac = (id, t, title, skill, statement, n, d, distractors, h1, h2, sol) =>
ask(id, t, title, skill, statement, $(U.frac(n, d)), distractors.map((x) => (Array.isArray(x) ? (x[2] ? [$(U.frac(x[0], x[1])), x[2]] : $(U.frac(x[0], x[1]))) : $(x))), h1, h2, sol, txt(n, d), FRAC);
const DEDICATED = {
'agreg-22'(t, id) {
const fam = {
norme() {
const A = [0, 1, 2].map(() => [0, 1, 2].map(() => R(-6, 6)));
const inf = Math.random() < 0.5;
const rows = A.map((l) => sum(l.map(Math.abs)));
const cols = [0, 1, 2].map((j) => sum(A.map((l) => Math.abs(l[j]))));
const v = Math.max(...(inf ? rows : cols));
return ask(id, t, 'Norme subordonnée d\'une matrice', 'Calculer une norme matricielle',
r`Soit $A = ${mat(A)}$. Calculez $\|A\|_{${inf ? r`\infty` : '1'}}$, norme subordonnée à la norme $\|\cdot\|_{${inf ? r`\infty` : '1'}}$ de $\mathbb{R}^3$.`,
$(v), [$(Math.max(...(inf ? cols : rows))), $(Math.max(...A.flat().map(Math.abs))), $(sum(rows)), $(v + 1)],
r`Il s'agit d'un maximum de sommes de valeurs absolues : sur les lignes ou sur les colonnes ?`,
inf ? r`$\|A\|_\infty = \max_i\sum_j|a_{ij}|$ : on additionne sur chaque ligne.` : r`$\|A\|_1 = \max_j\sum_i|a_{ij}|$ : on additionne sur chaque colonne.`,
r`Les sommes des valeurs absolues sur les ${inf ? 'lignes' : 'colonnes'} sont $${(inf ? rows : cols).join(', ')}$. Le maximum est $${v}$.`, v);
},
dichotomie() {
const a = R(-4, 6), L = R(1, 12), k = R(2, 8);
let n = 0;
while (L * 10 ** k > 2 ** n) n++;
return ask(id, t, 'Nombre d\'étapes d\'une dichotomie', 'Prévoir le coût d\'une méthode itérative',
r`Une fonction continue change de signe sur $[${a} ; ${a + L}]$. On applique la méthode de dichotomie. Quel est le plus petit nombre d'étapes $n$ qui garantit un encadrement d'une racine de longueur au plus $10^{-${k}}$ ?`,
$(n), [$(n - 1), $(n + 1), $(k), $(2 * n)],
r`Que devient la longueur de l'intervalle à chaque étape ?`,
r`Après $n$ étapes, la longueur est $\frac{${L}}{2^n}$. Résolvez $2^n \geq ${L === 1 ? '' : r`${L} \times `}10^{${k}}$.`,
r`Il faut $\frac{${L}}{2^n} \leq 10^{-${k}}$, soit $n \geq \log_2(${L === 1 ? '' : r`${L} \times `}10^{${k}}) \approx ${U.dec(Math.log2(L * 10 ** k), 2)}$. Le plus petit entier est $n = ${n}$.`, n);
},
disques() {
const A = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === j ? R(5, 14) : R(-4, 4))));
const lows = A.map((l, i) => l[i] - sum(l.map((x, j) => (i === j ? 0 : Math.abs(x)))));
const m = Math.min(...lows);
return ask(id, t, 'Localiser un spectre avec les disques', 'Localiser les valeurs propres',
r`Soit $A = ${mat(A)}$. Quelle est la meilleure minoration $m$ de la partie réelle des valeurs propres de $A$ que donnent les disques de Gershgorin associés aux **lignes** de $A$ ?`,
$(m), [$(Math.max(...lows)), $(Math.min(...A.map((l, i) => l[i]))), $(m - 1), $(m + 2)],
r`Le disque numéro $i$ a pour centre le coefficient diagonal $a_{ii}$.`,
r`Le rayon du disque $i$ est $\sum_{j \neq i}|a_{ij}|$ ; cherchez le point le plus à gauche des trois disques.`,
r`Toute valeur propre est dans l'un des disques. Le point le plus à gauche du disque $i$ est $a_{ii} - \sum_{j \neq i}|a_{ij}|$, ce qui donne $${lows.join(', ')}$. Le minimum est $m = ${m}$.${m > 0 ? r` En particulier, $A$ est inversible.` : ''}`, m);
},
pivot() {
const L = [[1, 0, 0], [NZ(-3, 3), 1, 0], [R(-3, 3), NZ(-3, 3), 1]];
const V = [[NZ(-3, 4), R(-4, 4), R(-4, 4)], [0, NZ(-4, 4), R(-4, 4)], [0, 0, NZ(-6, 6)]];
const A = L.map((l) => [0, 1, 2].map((j) => sum(l.map((x, k) => x * V[k][j]))));
const u = V[2][2];
const l2 = [0, 1, 2].map((j) => A[1][j] - L[1][0] * A[0][j]), l3 = [0, 1, 2].map((j) => A[2][j] - L[2][0] * A[0][j]);
return ask(id, t, 'Dernier pivot d\'une factorisation LU', 'Factoriser une matrice',
r`Soit $A = ${mat(A)} = LU$, avec $L$ triangulaire inférieure à diagonale unité et $U$ triangulaire supérieure. Calculez $u_{33}$.`,
$(u), [[$(A[2][2]), r`C'est le coefficient $a_{33}$ de départ : l'élimination l'a modifié.`],
[$(l3[2]), r`C'est la valeur après la première étape de l'élimination. Il reste à utiliser la deuxième ligne.`],
[$(l3[2] + L[2][1] * l2[2]), r`À la seconde étape, reprenez les signes : on retranche un multiple de la deuxième ligne.`],
[$(V[0][0] * V[1][1] * u), r`C'est $\det A$, le produit des trois pivots. L'énoncé demande seulement le dernier.`]],
r`Appliquez l'élimination de Gauss sans échange de lignes.`,
r`On peut aussi remarquer que $u_{33}$ est le quotient de $\det A$ par le mineur principal d'ordre $2$.`,
r`On retranche à la ligne $2$ la ligne $1$ multipliée par $${L[1][0]}$, et à la ligne $3$ la ligne $1$ multipliée par $${L[2][0]}$ : on obtient $(${l2.join(' ; ')})$ et $(${l3.join(' ; ')})$. On retranche enfin à la troisième la deuxième multipliée par $${L[2][1]}$ : il reste $(0 ; 0 ; ${u})$, donc $u_{33} = ${u}$.`, u);
},
cond() {
let a, b, c, d, D;
do { a = R(-6, 6); b = R(-6, 6); c = R(-6, 6); d = R(-6, 6); D = a * d - b * c; } while (D === 0 || Math.abs(D) > 12 || !a || !d || (!b && !c));
const na = Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(d));
const ni = Math.max(Math.abs(d) + Math.abs(b), Math.abs(c) + Math.abs(a));
const AD = Math.abs(D);
return askFrac(id, t, 'Conditionnement pour la norme infinie', 'Mesurer la sensibilité d\'un système linéaire',
r`Soit $A = ${mat([[a, b], [c, d]])}$. Calculez son conditionnement $\operatorname{cond}_\infty(A) = \|A\|_\infty\|A^{-1}\|_\infty$.`,
na * ni, AD, [[na * ni, 1], [na, 1], [na * na, AD], [ni, AD]],
r`Il faut l'inverse de $A$ : quel est son déterminant ?`,
r`$\det A = ${D}$ et $\|M\|_\infty$ est la plus grande somme de valeurs absolues sur une ligne.`,
r`$\|A\|_\infty = ${na}$. $A^{-1} = ${D === 1 ? '' : D === -1 ? '-' : U.frac(1, D)}${mat([[d, -b], [-c, a]])}$, donc $\|A^{-1}\|_\infty = ${U.frac(ni, AD)}$. Le conditionnement est $${na} \times ${U.frac(ni, AD)} = ${U.frac(na * ni, AD)}$.`);
},
interpolation() {
const X = pick([[0, 1, 2], [-1, 0, 1], [0, 1, 3], [-1, 0, 2], [0, 2, 3]]);
const Y = [0, 1, 2].map(() => R(-6, 9));
let x = R(-3, 6);
while (X.includes(x)) x = R(-3, 6);
const d1 = [Y[1] - Y[0], X[1] - X[0]], d2 = [Y[2] - Y[1], X[2] - X[1]];
const nn = d2[0] * d1[1] - d1[0] * d2[1], dd = d1[1] * d2[1] * (X[2] - X[0]);
const D = d1[1] * dd;
const N = Y[0] * D + d1[0] * dd * (x - X[0]) + nn * d1[1] * (x - X[0]) * (x - X[1]);
return askFrac(id, t, 'Extrapoler avec trois mesures', 'Interpoler une fonction',
r`On a mesuré $f(${X[0]}) = ${Y[0]}$, $f(${X[1]}) = ${Y[1]}$ et $f(${X[2]}) = ${Y[2]}$. Soit $P$ le polynôme de degré au plus $2$ qui interpole ces valeurs. Calculez $P(${x})$.`,
N, D, [[Y[0] * d1[1] + d1[0] * (x - X[0]), d1[1], r`C'est la valeur en $${x}$ de la droite qui passe par les deux premières mesures : la troisième n'est pas utilisée.`],
[Y[1] * d2[1] + d2[0] * (x - X[1]), d2[1], r`C'est la valeur en $${x}$ de la droite qui passe par les deux dernières mesures : la première n'est pas utilisée.`],
[Y[0] * D + d1[0] * dd * (x - X[0]) + nn * d1[1] * (X[2] - X[0]) * (x - X[0]) * (x - X[1]), D, r`Pour la différence divisée d'ordre $2$, il faut diviser par $${X[2] - X[0]}$, l'écart entre les abscisses extrêmes.`],
[Y[0] * D + d1[0] * dd * (x - X[0]) + nn * d1[1] * (x - X[0]) * (x - X[2]), D, r`Dans la base de Newton, le dernier produit s'annule aux deux premiers points de mesure, pas au troisième.`],
[-N, D, r`Reprenez les signes des différences divisées, puis contrôlez votre polynôme aux trois points de mesure.`]],
r`Écrivez $P$ dans la base de Newton : $P = \alpha + \beta(X ${U.formatSign(-X[0])}) + \gamma(X ${U.formatSign(-X[0])})(X ${U.formatSign(-X[1])})$.`.replace(/\(X \+ 0\)/g, ' X'),
r`$\alpha = ${Y[0]}$ et $\beta = ${U.frac(...d1)}$. La troisième mesure donne $\gamma$.`,
r`Avec les différences divisées : $\alpha = ${Y[0]}$, $\beta = ${U.frac(...d1)}$ et $\gamma = ${U.frac(nn, dd)}$. Donc $P(${x}) = ${Y[0]} + ${U.paren(U.frac(...d1))} \times ${U.paren(x - X[0])} + ${U.paren(U.frac(nn, dd))} \times ${U.paren(x - X[0])} \times ${U.paren(x - X[1])} = ${U.frac(N, D)}$.`);
},
puissanceInverse() {
let L, m, d;
do {
L = U.pickDistinct([-9, -7, -6, -4, -3, -1, 1, 2, 4, 5, 7, 8, 10, 12], 3).sort((x, y) => x - y);
m = R(-8, 11);
d = L.map((l) => Math.abs(l - m)).sort((x, y) => x - y);
} while (d[0] === 0 || d[0] === d[1]);
const near = L.find((l) => Math.abs(l - m) === d[0]);
return askFrac(id, t, 'Facteur de convergence de la puissance inverse', 'Approcher une valeur propre',
r`Une matrice symétrique réelle $A$ de taille $3$ a pour valeurs propres $${L.join(', ')}$. On itère $x_{n+1} = \frac{(A - \mu I_3)^{-1}x_n}{\|(A - \mu I_3)^{-1}x_n\|}$ avec $\mu = ${m}$ et un vecteur $x_0$ ayant une composante non nulle sur chaque direction propre. Par quel facteur l'écart entre la droite $\mathbb{R}x_n$ et la droite propre limite est-il asymptotiquement multiplié à chaque étape ?`,
d[0], d[1], [[d[0], d[2]], [d[1], d[2]], [1, d[0] * d[1] + 1], [d[0] + d[1], d[0] + d[1] + d[2]]],
r`Quelles sont les valeurs propres de $(A - \mu I_3)^{-1}$ ?`,
r`C'est la méthode de la puissance pour $(A - \mu I_3)^{-1}$ : le facteur est le quotient des deux plus grandes valeurs propres en module.`,
r`Les valeurs propres de $(A - \mu I_3)^{-1}$ sont les $\frac{1}{\lambda - \mu}$. Les distances de $\mu = ${m}$ aux valeurs propres sont, dans l'ordre, $${d.join(', ')}$. La droite limite est celle de $\lambda = ${near}$, la plus proche de $\mu$, et le facteur est $\frac{1/${d[1]}}{1/${d[0]}} = ${U.frac(d[0], d[1])}$.`);
},
gaussSeidel() {
let a, b, N, D;
do {
a = [R(3, 9), R(5, 12), R(3, 9)];
b = [NZ(-3, 3), NZ(-3, 3), NZ(-3, 3), NZ(-3, 3)];
D = a[0] * a[1] * a[2];
N = b[0] * b[1] * a[2] + b[2] * b[3] * a[0];
} while (N === 0 || Math.abs(N) >= D);
const s = [[a[0], b[0], 0], [b[1], a[1], b[2]], [0, b[3], a[2]]];
return askFrac(id, t, 'Gauss-Seidel pour une matrice tridiagonale', 'Étudier une méthode itérative',
r`Quel est le rayon spectral de la matrice d'itération de la méthode de Gauss-Seidel pour $A = ${mat(s)}$ ?`,
Math.abs(N), D, [[Math.abs(N) + 1, D], [Math.abs(b[0] * b[1]), a[0] * a[1]], [Math.abs(b[2] * b[3]), a[1] * a[2]], [Math.abs(N), 2 * D]],
r`La matrice est tridiagonale : comparez avec la méthode de Jacobi.`,
r`$\rho(\mathcal{L}_1) = \rho(J)^2$, et le polynôme caractéristique de $J$ est $X^3 - \Big(\frac{a_{12}a_{21}}{a_{11}a_{22}} + \frac{a_{23}a_{32}}{a_{22}a_{33}}\Big)X$.`,
r`Le polynôme caractéristique de la matrice de Jacobi est $X(X^2 - s)$, avec $s = \frac{a_{12}a_{21}}{a_{11}a_{22}} + \frac{a_{23}a_{32}}{a_{22}a_{33}} = ${U.frac(b[0] * b[1], a[0] * a[1])} + ${U.paren(U.frac(b[2] * b[3], a[1] * a[2]))} = ${U.frac(N, D)}$. Comme $A$ est tridiagonale, les valeurs propres non nulles de Gauss-Seidel sont les carrés de celles de Jacobi : $\rho = |s| = ${U.frac(Math.abs(N), D)}$.`);
},
richardson() {
const b = R(1, 6), a = R(b + 1, b + 9);
return askFrac(id, t, 'Meilleur facteur de contraction', 'Étudier une méthode itérative',
r`Pour résoudre $Ax = c$ avec $A = ${mat([[a, b, b], [b, a, b], [b, b, a]])}$, on itère $x_{n+1} = x_n - \alpha(Ax_n - c)$, avec $\alpha > 0$. Quelle est la plus petite valeur possible du rayon spectral de $I_3 - \alpha A$ quand $\alpha$ varie ?`,
3 * b, 2 * a + b, [[2, 2 * a + b], [a - b, a + 2 * b], [3 * b, a + 2 * b], [b, a]],
r`Déterminez les valeurs propres de $A = ${a - b}I_3 + ${b === 1 ? '' : b}J$, où $J$ est la matrice dont tous les coefficients valent $1$.`,
r`Les valeurs propres de $A$ sont $${a - b}$ et $${a + 2 * b}$. Minimisez $\max(|1 - ${a - b === 1 ? '' : a - b}\alpha|, |1 - ${a + 2 * b}\alpha|)$.`,
r`Les valeurs propres de $A$ sont $\lambda = ${a - b}$ (double) et $\Lambda = ${a + 2 * b}$. Le maximum de $|1 - \alpha\lambda|$ et $|1 - \alpha\Lambda|$ est minimal quand $1 - \alpha\lambda = \alpha\Lambda - 1$, soit $\alpha = \frac{2}{\lambda + \Lambda} = ${U.frac(2, 2 * a + b)}$. Il vaut alors $\frac{\Lambda - \lambda}{\Lambda + \lambda} = ${U.frac(3 * b, 2 * a + b)}$.`);
},
acceleration() {
const m = R(1, 3), s = R(-6, 4), g = s + R(2, 8);
const f = U.polyX([m, -m * (g + s), m * g * s]);
return askFrac(id, t, 'Régler une itération pour la rendre quadratique', 'Résoudre une équation numérique',
r`Soit $f(x) = ${f}$ et $x_*$ sa **plus grande** racine. Pour quelle valeur de $\lambda$ l'itération $x_{n+1} = x_n - \lambda f(x_n)$ converge-t-elle au moins quadratiquement vers $x_*$, si $x_0$ est assez proche de $x_*$ ?`,
1, m * (g - s), [[-1, m * (g - s)], [1, m * (g - s) + 1], [2, m * (g - s)], [1, 2 * m * (g - s)]],
r`Posez $g(x) = x - \lambda f(x)$. Quelle condition sur $g'(x_*)$ donne une convergence quadratique ?`,
r`Il faut $1 - \lambda f'(x_*) = 0$. Ici $x_* = ${g}$.`,
r`Les racines de $f$ sont $${s}$ et $x_* = ${g}$. La convergence est au moins quadratique si $g'(x_*) = 1 - \lambda f'(x_*) = 0$. Or $f'(x_*) = ${m === 1 ? '' : r`${m} \times `}(${g} - ${U.paren(s)}) = ${m * (g - s)}$, donc $\lambda = ${U.frac(1, m * (g - s))}$. La méthode de Newton fait ce réglage automatiquement, à chaque étape.`);
}
};
const byTier = {
1: ['norme', 'dichotomie', 'disques'],
2: ['pivot', 'cond', 'interpolation'],
3: ['puissanceInverse', 'gaussSeidel', 'interpolation'],
4: ['richardson', 'acceleration', 'gaussSeidel']
};
return fam[pick(byTier[t])]();
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-22': ['L3-NUM']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {
'agreg-22': ['Conditionnement d\'une matrice 2×2', 'Factorisation LU d\'une matrice 3×3', 'Méthode du gradient : pas et convergence']
};
const VOUS_SURS = {
fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
};
const VOUS_VERBES = Object.assign({
essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
}, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
+ 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
+ 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
const kept = [];
const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
.replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
let start = true, link = 0, imperative = false, subject = false;
const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
if (!/^\p{L}/u.test(tok)) {
if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
else if (tok[0] === '\uE000') { start = false; link = 0; }
else if (/[,(]/.test(tok)) link = 2;
return tok;
}
const w = tok.toLowerCase();
const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
if (SUJETS.has(w)) subject = true;
link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
start = false;
return tok;
});
return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
}
const NOTATIONS = {
'agreg-22': (s) => s.replace(/L\\,\{\}\^t\s*L/g, 'LL^{\\mathsf T}')
};
function licence(chapterId, sources, t) {
const skipped = SKIPPED[chapterId] || [];
let q = null;
for (let i = 0; i < 20 && !q; i++) {
q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
if (q && skipped.includes(q.title)) q = null;
}
if (!q) return null;
const notation = NOTATIONS[chapterId];
if (notation) {
const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
}
['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
if (typeof q[k] !== 'string') return;
q[k] = vouvoyer(q[k]);
if (chapterId === 'agreg-08') {
q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
}
});
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
return q;
}
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
_agregGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
if (!ded && !sources.length) return null;
if (Math.random() < STATIC_SHARE[t]) return null;
const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
let q = null;
try {
q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._agregGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-22"] = "a050aa";
