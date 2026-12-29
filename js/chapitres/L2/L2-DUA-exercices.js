// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_DUA(tier) {
const more = this._L23_more('L2DUA', tier);
if (more) return more;
if (tier === 1) {
let c;
do { c = [this.randInt(-4, 4), this.randInt(-4, 4), this.randInt(-4, 4)]; } while (c.filter((x) => x !== 0).length < 2);
const u = [this.randInt(-3, 4), this.randInt(-3, 4), this.randInt(-3, 4)];
const val = c[0] * u[0] + c[1] * u[1] + c[2] * u[2];
const phi = this.poly([[c[0], 'e_1^*'], [c[1], 'e_2^*'], [c[2], 'e_3^*']]);
return this._mcqMots("Recalcule un par un les produits d'un coefficient de $\\varphi$ par la coordonnée correspondante de $u$.", 'L2-DUA', 1, "Évaluation d'une forme linéaire",
'Utiliser les formes coordonnées de la base duale',
`Dans $\\mathbb{R}^3$ muni de la base canonique $(e_1, e_2, e_3)$ et de sa base duale $(e_1^*, e_2^*, e_3^*)$, on pose $\\varphi = ${phi}$. Calculer $\\varphi(u)$ pour $u = ${this._L2_tuple(u)}$.`,
`$\\varphi(u) = ${val}$`,
[
[`$\\varphi(u) = ${-val}$`, "Reprends les signes de chaque produit, coefficient de $\\varphi$ par coordonnée de $u$, avant d'additionner."],
[`$\\varphi(u) = ${c[0] + c[1] + c[2] + u[0] + u[1] + u[2]}$`, "Tu as additionné les coefficients de $\\varphi$ et les coordonnées de $u$. Que fait $e_1^*(u)$ : quel nombre donne-t-il, et par quoi est-il multiplié ?"],
[`$\\varphi(u) = ${c[0] * u[2] + c[1] * u[1] + c[2] * u[0]}$`, "Les coordonnées de $u$ ont été prises dans l'ordre inverse. Quelle coordonnée donne $e_1^*(u)$ ?"],
[`$\\varphi(u) = ${val + 1}$`, "Recalcule un par un les produits d'un coefficient de $\\varphi$ par la coordonnée correspondante de $u$."]
],
'$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
'$\\varphi(x, y, z) = ' + this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]) + '$.',
`$\\varphi(u) = ${c.map((x, i) => [x, i]).filter(([x]) => x !== 0).map(([x, i], j) => `${j === 0 ? x : this.formatSign(x)} \\times ${this.paren(u[i])}`).join(' ')} = ${val}$.`
);
}
if (tier === 2) {
const P = this._L2_unimod(3);
const d = this._L2_det2(P);
const e1 = [P[0][0], P[1][0]];
const e2 = [P[0][1], P[1][1]];
const which = this.randChoice([1, 2]);
const row1 = [P[1][1] * d, -P[0][1] * d];
const row2 = [-P[1][0] * d, P[0][0] * d];
const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
const target = which === 1 ? row1 : row2;
const other = which === 1 ? row2 : row1;
const ans = `$e_${which}^*(x, y) = ${f(target)}$`;
const bad = [
[other, "C'est l'autre forme de la base duale. Calculer ses valeurs en $e_1$ et en $e_2$."],
[which === 1 ? e1 : e2, `Ce sont les coordonnées de $e_${which}$. Cette forme vaut-elle $1$ en $e_${which}$ et $0$ sur l'autre vecteur ?`],
[[-target[0], -target[1]], `Calculer la valeur de cette forme en $e_${which}$ : est-ce $1$ ? Vérifier le déterminant.`],
[[target[1], target[0]], "Les coefficients de $x$ et de $y$ ont été échangés. Calculer les valeurs de cette forme en $e_1$ et en $e_2$."],
[[P[0][0], P[0][1]], "C'est une ligne de la matrice $P$ dont les colonnes sont $e_1$ et $e_2$. Quelle matrice faut-il utiliser à la place de $P$ ?"]
];
const isDual = (r) => (r[0] * e1[0] + r[1] * e1[1]) === (which === 1 ? 1 : 0) && (r[0] * e2[0] + r[1] * e2[1]) === (which === 2 ? 1 : 0);
return this._L23_mcq('L2-DUA', 2, 'Calcul d\'une base duale',
'Déterminer les formes coordonnées dans une base de $\\mathbb{R}^2$',
`Dans $\\mathbb{R}^2$, on considère la base $\\mathcal{B} = (e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. Déterminer la forme linéaire $e_${which}^*$ de la base duale.`,
ans, bad.filter(([r]) => !isDual(r) && (r[0] !== 0 || r[1] !== 0)).map(([r, m]) => [`$e_${which}^*(x, y) = ${f(r)}$`, m]),
'$e_i^*(e_j) = \\delta_{ij}$ (1 si $i = j$, 0 sinon).',
'Les formes duales sont les lignes de $P^{-1}$, où $P$ a pour colonnes $e_1$ et $e_2$.',
`$P = ${this._L2_pm(P)}$, $\\det(P) = ${d}$, $P^{-1} = ${this._L2_pm([row1, row2])}$. La ligne ${which} donne ${ans} ; on vérifie $e_${which}^*(e_1) = ${which === 1 ? 1 : 0}$ et $e_${which}^*(e_2) = ${which === 2 ? 1 : 0}$.`,
`(${target[0]};${target[1]})`, 'Saisir le couple (a;b) des coefficients de la forme cherchée, écrite ax + by.'
);
}
if (tier === 3) {
let n, p, q, r;
do { n = this.randInt(4, 9); p = this.randInt(1, n - 1); q = this.randInt(1, n - 1); r = this.randInt(1, Math.min(p, q)); } while (p + q - r > n || r === Math.min(p, q));
const fam = this.randChoice(['sum', 'inter']);
const val = fam === 'sum' ? n - (p + q - r) : n - r;
const target = fam === 'sum' ? 'F^{\\circ} \\cap G^{\\circ}' : 'F^{\\circ} + G^{\\circ}';
return this.makeMcq('L2-DUA', 3, "Dimension d'orthogonaux dans le dual",
'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$ et les relations avec somme et intersection',
`Soit $E$ un espace vectoriel de dimension $${n}$, $F$ et $G$ deux sous-espaces avec $\\dim F = ${p}$, $\\dim G = ${q}$ et $\\dim(F \\cap G) = ${r}$. Que vaut $\\dim(${target})$ ? (On note $H^{\\circ}$ l'orthogonal de $H$ dans $E^*$.)`,
`$${val}$`,
[`$${p + q - r}$`, `$${Math.max(n - p - q, 0) === val ? n - p : Math.max(n - p - q, 0)}$`, `$${fam === 'sum' ? n - r : n - (p + q - r)}$`, `$${2 * n - p - q}$`, `$${r}$`],
'$\\dim H^{\\circ} = \\dim E - \\dim H$.',
fam === 'sum' ? '$F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ et Grassmann donne $\\dim(F + G)$.' : '$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$.',
fam === 'sum'
? `$\\dim(F + G) = ${p} + ${q} - ${r} = ${p + q - r}$, et $F^{\\circ} \\cap G^{\\circ} = (F + G)^{\\circ}$ donc sa dimension vaut $${n} - ${p + q - r} = ${val}$.`
: `$F^{\\circ} + G^{\\circ} = (F \\cap G)^{\\circ}$, de dimension $${n} - ${r} = ${val}$.`
);
}
let u, v, nrm;
do {
u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
nrm = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
} while (nrm.every((x) => x === 0) || nrm.filter((x) => x !== 0).length < 2);
const g = nrm.reduce((s, x) => this.gcd(s, x), 0);
nrm = nrm.map((x) => x / g);
const fnz = nrm.find((x) => x !== 0);
if (fnz < 0) nrm = nrm.map((x) => -x);
const F = (c) => `$\\varphi(x, y, z) = ${this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']])}$`;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const bad = [[nrm[0], -nrm[1], nrm[2]], [nrm[2], nrm[1], nrm[0]], u, v, [nrm[1], nrm[0], nrm[2]], [-nrm[0], nrm[1], nrm[2]]]
.filter((c) => c.some((x) => x !== 0) && !(dot(c, u) === 0 && dot(c, v) === 0));
return this.makeMcq('L2-DUA', 4, "Hyperplan comme noyau d'une forme linéaire",
'Déterminer une forme linéaire de noyau donné',
`Dans $\\mathbb{R}^3$, soit $H = \\mathrm{Vect}(u, v)$ avec $u = ${this._L2_tuple(u)}$ et $v = ${this._L2_tuple(v)}$. Laquelle de ces formes linéaires vérifie $\\ker \\varphi = H$ ?`,
F(nrm), bad.map((c) => [F(c), c === u || c === v ? `Les coefficients de cette forme sont les coordonnées de $${c === u ? 'u' : 'v'}$, un vecteur de $H$. Il faut au contraire un vecteur orthogonal à $H$.`
: `Pour cette forme, $\\varphi(${dot(c, u) ? 'u' : 'v'}) = ${dot(c, u) || dot(c, v)}$. Or $${dot(c, u) ? 'u' : 'v'}$ appartient à $H$ : combien cela devrait-il valoir ?`]),
'Une forme non nulle $\\varphi(x, y, z) = ax + by + cz$ a pour noyau $H$ si et seulement si $\\varphi(u) = \\varphi(v) = 0$.',
'Le vecteur $(a, b, c)$ est orthogonal à $u$ et à $v$ : pense au produit vectoriel $u \\wedge v = (u_2 v_3 - u_3 v_2, u_3 v_1 - u_1 v_3, u_1 v_2 - u_2 v_1)$.',
`$u \\wedge v = ${this._L2_tuple(nrm.map((x) => x * g * (fnz < 0 ? -1 : 1)))}$, proportionnel à $${this._L2_tuple(nrm)}$. La forme ${F(nrm)} vérifie $\\varphi(u) = 0$ et $\\varphi(v) = 0$ ; comme $\\dim \\ker \\varphi = 2 = \\dim H$, on a $\\ker \\varphi = H$.`
);
},
_L1rank(M) {
const A = M.map((r) => r.slice());
let rank = 0;
const rows = A.length; const cols = A[0].length;
for (let c = 0; c < cols && rank < rows; c++) {
let p = rank;
while (p < rows && A[p][c] === 0) p++;
if (p === rows) continue;
[A[rank], A[p]] = [A[p], A[rank]];
for (let r = 0; r < rows; r++) {
if (r !== rank && A[r][c] !== 0) {
const f = A[r][c]; const g = A[rank][c];
A[r] = A[r].map((x, j) => x * g - A[rank][j] * f);
}
}
rank++;
}
return rank;
},
_L2DUA_fams(tier) {
return {
1: [this._L2DUA_dimOrth, this._L2DUA_kerParam],
2: [this._L2DUA_prescribed, this._L2DUA_transp],
3: [this._L2DUA_orthLine, this._L2DUA_planEq],
4: [this._L2DUA_antedual, this._L2DUA_dimEq]
}[tier];
},
_L2DUA_transp() {
const R = () => this.randInt(-3, 3);
let M;
do { M = [[R(), R()], [R(), R()]]; } while (M.some((r) => r[0] === 0 && r[1] === 0) || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
const al = this.randNonZero(-3, 3), be = this.randNonZero(-3, 3);
const a = al * M[0][0] + be * M[1][0], b = al * M[0][1] + be * M[1][1];
const r0 = this.poly([[M[0][0], 'x'], [M[0][1], 'y']]), r1 = this.poly([[M[1][0], 'x'], [M[1][1], 'y']]);
const cA = al === 1 ? '' : al === -1 ? '-' : String(al);
const cB = `${be < 0 ? '-' : '+'} ${Math.abs(be) === 1 ? '' : Math.abs(be)}`;
return this.makeExact('L2-DUA', 2, 'Transposée : composée d\'une forme linéaire', 'Calculer une transposée',
`Soit $u$ l'endomorphisme de $\\mathbb{R}^2$ défini par $u(x, y) = (${r0}, \\ ${r1})$ et $\\varphi$ la forme linéaire $\\varphi(x, y) = ${this.poly([[al, 'x'], [be, 'y']])}$. On écrit ${'$'}{}^{t}u(\\varphi)(x, y) = ax + by$.\n**Déterminer $(a ; b)$.**`,
`(${a};${b})`,
'Par définition de la transposée, ${}^{t}u(\\varphi) = \\varphi \\circ u$ : remplace $(x, y)$ par $u(x, y)$ dans l\'expression de $\\varphi$.',
`${'$'}{}^{t}u(\\varphi)(x, y) = \\varphi(u(x, y)) = ${cA}(${r0}) ${cB}(${r1})$ ; il reste à développer.`,
`${'$'}{}^{t}u(\\varphi)(x, y) = ${cA}(${r0}) ${cB}(${r1}) = ${this.poly([[a, 'x'], [b, 'y']])}$, donc $(a ; b) = (${a} ; ${b})$. Matriciellement, le vecteur des coefficients est ${'$'}{}^{t}\\!M$ appliquée à $(${al} ; ${be})$.`,
{ instruction: 'Saisir le couple (a;b), par exemple (2;-3).' });
},
_L2DUA_planEq() {
let a, b;
do { a = this.randInt(-3, 3); b = this.randInt(-3, 3); } while (a === 0 && b === 0);
let p1, q1, p2, q2;
do { p1 = this.randInt(-2, 2); q1 = this.randInt(-2, 2); p2 = this.randInt(-2, 2); q2 = this.randInt(-2, 2); } while (p1 * q2 - p2 * q1 === 0);
const u = [p1, q1, -a * p1 - b * q1], v = [p2, q2, -a * p2 - b * q2];
const P = this.poly.bind(this);
return this.makeExact('L2-DUA', 3, 'Équation cartésienne d\'un plan vectoriel', 'Décrire un hyperplan comme noyau d\'une forme linéaire',
`Dans $\\mathbb{R}^3$, soit $\\Pi = \\operatorname{Vect}(u, v)$ avec $u = ${this._L23_tup(u)}$ et $v = ${this._L23_tup(v)}$. Il existe un unique couple $(a ; b)$ tel que $\\Pi = \\ker \\varphi$, où $\\varphi(x, y, z) = ax + by + z$.\n**Déterminer $(a ; b)$.**`,
`(${a};${b})`,
'La forme linéaire $\\varphi$ doit s\'annuler sur les deux vecteurs générateurs $u$ et $v$ du plan.',
`$\\varphi(u) = 0$ et $\\varphi(v) = 0$ donnent le système $\\begin{cases} ${P([[u[0], 'a'], [u[1], 'b']])} = ${-u[2]} \\\\ ${P([[v[0], 'a'], [v[1], 'b']])} = ${-v[2]} \\end{cases}$.`,
`Le système (de déterminant $${p1 * q2 - p2 * q1} \\neq 0$) donne $a = ${a}$ et $b = ${b}$. Alors $\\ker \\varphi$ est un plan contenant $u$ et $v$, non colinéaires : c'est $\\Pi$.`,
{ instruction: 'Saisir le couple (a;b), par exemple (2;-1).' });
},
_L2DUA_dimEq() {
const rank = (rows) => {
const M = rows.map((r) => r.slice());
let rk = 0;
for (let c = 0; c < 4 && rk < M.length; c++) {
const p = M.findIndex((r, i) => i >= rk && Math.abs(r[c]) > 1e-9);
if (p < 0) continue;
[M[rk], M[p]] = [M[p], M[rk]];
for (let i = 0; i < M.length; i++) if (i !== rk) { const f = M[i][c] / M[rk][c]; for (let j = 0; j < 4; j++) M[i][j] -= f * M[rk][j]; }
rk++;
}
return rk;
};
const r = this.randChoice([1, 2, 2, 3, 3]);
let rows;
for (;;) {
const base = [];
while (base.length < r) {
const row = [0, 0, 0, 0].map(() => this.randInt(-2, 2));
if (row.filter((x) => x !== 0).length >= 2 && rank([...base, row]) === base.length + 1) base.push(row);
}
rows = base.slice();
while (rows.length < 3) {
const lam = base.map(() => this.randChoice([-2, -1, 0, 1, 1, 2]));
const row = [0, 1, 2, 3].map((j) => base.reduce((s, b, i) => s + lam[i] * b[j], 0));
if (row.some((x) => x !== 0) && row.every((x) => Math.abs(x) <= 6)) rows.push(row);
}
if (rank(rows) === r) break;
}
for (let i = rows.length - 1; i > 0; i--) { const j = this.randInt(0, i); [rows[i], rows[j]] = [rows[j], rows[i]]; }
const V = ['x', 'y', 'z', 't'];
const eq = (row) => `${this.poly(row.map((c, j) => [c, V[j]]))} = 0`;
return this.makeExact('L2-DUA', 4, 'Dimension d\'un sous-espace défini par des équations', 'Relier dimension et rang d\'une famille de formes linéaires',
`Dans $\\mathbb{R}^4$, on considère le sous-espace $F$ défini par le système $\\begin{cases} ${rows.map(eq).join(' \\\\ ')} \\end{cases}$\n**Quelle est la dimension de $F$ ?**`,
String(4 - r),
'$F$ est l\'intersection des noyaux de trois formes linéaires sur $\\mathbb{R}^4$ : sa dimension vaut $4 - r$, où $r$ est le rang de ces formes.',
`La matrice des coefficients est $${this._L2_pm(rows)}$ : détermine son rang par la méthode du pivot.`,
`La matrice des coefficients est de rang $${r}$${r < 3 ? ` (${r === 1 ? 'les trois lignes sont proportionnelles' : 'une ligne est combinaison linéaire des deux autres'})` : ''}. Donc $\\dim F = 4 - ${r} = ${4 - r}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_L2DUA_dimOrth() {
const r = this.randInt(1, 3), nb = r === 3 || this.randInt(0, 2) ? 3 : 2, ans = 4 - r;
const coef = () => this.randChoice([-2, -1, 2, 3]);
let F; let k;
do {
const u = [0, 0, 0, 0].map(() => this.randInt(-3, 3)), v = [0, 0, 0, 0].map(() => this.randInt(-3, 3));
k = [coef(), coef()];
if (r === 1) F = [u, u.map((x) => k[0] * x), u.map((x) => k[1] * x)].slice(0, nb);
else if (r === 2) F = [u, v, u.map((x, i) => k[0] * x + k[1] * v[i])].slice(0, nb);
else F = this.shuffleArray([[this.randNonZero(-3, 3), ...v.slice(1)], [0, this.randNonZero(-3, 3), ...u.slice(2)], [0, 0, this.randNonZero(-3, 3), v[0]]]);
} while (this._L1rank(F) !== r || new Set(F.map(String)).size < nb || F.some((w) => w.some((x) => Math.abs(x) > 12)));
const nom = ['u', 'v', 'w'].slice(0, nb), R = (x, y) => this.poly([[x, 'u'], [y, 'v']]);
const pourquoi = r === 3 ? '$u$, $v$ et $w$, rangés selon le nombre de zéros au début, forment un système échelonné : la famille est libre'
: r === 2 ? `$u$ et $v$ ne sont pas colinéaires${nb === 3 ? ` et $w = ${R(k[0], k[1])}$` : ''}` : `$v = ${R(k[0], 0)}$${nb === 3 ? ` et $w = ${R(k[1], 0)}$` : ''}`;
return Object.assign(this.makeMcq('L2-DUA', 1, "Dimension de l'orthogonal d'un sous-espace",
'Utiliser $\\dim F^{\\circ} = \\dim E - \\dim F$',
`Dans $E = \\mathbb{R}^4$, soit $F = \\mathrm{Vect}(${nom.join(', ')})$ avec ${nom.map((x, i) => `${i ? (i === nb - 1 ? ' et ' : ', ') : ''}$${x} = ${this._L2_tuple(F[i])}$`).join('')}. Quelle est la dimension de l'orthogonal $F^{\\circ} = \\{\\varphi \\in E^* : \\varphi_{|F} = 0\\}$ ?`,
`$\\dim F^{\\circ} = ${ans}$`,
[1, 2, 3, 4].filter((x) => x !== ans).map((x) => `$\\dim F^{\\circ} = ${x}$`),
'$\\dim F^{\\circ} = \\dim E - \\dim F$.',
`Commence par déterminer $\\dim F$ : les vecteurs ${nb === 2 ? '$u$ et $v$ sont-ils colinéaires' : '$u$, $v$ et $w$ forment-ils une famille libre'} ?`,
`${pourquoi}, donc $\\dim F = ${r}$ et $\\dim F^{\\circ} = 4 - ${r} = ${ans}$.`
), {
fautes: r === ans ? [] : [{ a: `$\\dim F^{\\circ} = ${r}$`, m: 'C\'est la dimension de $F$, et non celle de $F^{\\circ}$. Quelle égalité relie ces deux dimensions à celle de $E$ ?' }]
});
},
_L2DUA_kerParam() {
let c, p, r, m;
do {
c = [this.randInt(-4, 4), this.randNonZero(-3, 3), this.randInt(-4, 4)];
p = this.randInt(-3, 3); r = this.randInt(-3, 3);
m = -(c[0] * p + c[2] * r) / c[1];
} while (!Number.isInteger(m) || (c[0] === 0 && c[2] === 0) || (p === 0 && r === 0));
const phi = this.poly([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']]);
return this.makeMcq('L2-DUA', 1, "Vecteur du noyau d'une forme linéaire",
'Écrire $\\ker \\varphi$ comme un hyperplan d\'équation $\\varphi = 0$',
`Soit $\\varphi \\in (\\mathbb{R}^3)^*$ définie par $\\varphi(x, y, z) = ${phi}$. Pour quelle valeur de $m$ le vecteur $u = (${p}, m, ${r})$ appartient-il à $\\ker \\varphi$ ?`,
`$m = ${m}$`,
[[-m, 'Erreur de signe : en isolant $m$ dans $\\varphi(u) = 0$, les termes en $x$ et en $z$ changent de membre, donc de signe.'], [m + 1, 'Avec cette valeur, $\\varphi(u)$ est égal au coefficient de $y$ dans $\\varphi$, et non à $0$.'], [this.frac(c[0] * p + c[2] * r, 1), 'C\'est la contribution des termes en $x$ et en $z$ : il reste à résoudre $\\varphi(u) = 0$ avec le terme en $m$.'], [c[1], 'C\'est le coefficient de $y$ dans $\\varphi$, pas la valeur de $y$ qui annule $\\varphi(u)$.'], [m - 1, 'Avec cette valeur, $\\varphi(u)$ est l\'opposé du coefficient de $y$ dans $\\varphi$, et non $0$.']].map(([x, t]) => [`$m = ${x}$`, t]),
'$u \\in \\ker \\varphi \\iff \\varphi(u) = 0$.',
`Remplace $x = ${p}$ et $z = ${r}$ dans $\\varphi(x, y, z) = 0$, puis isole $y = m$.`,
`$\\varphi(u) = ${c[0] * p + c[2] * r} ${c[1] > 0 ? '+' : '-'} ${Math.abs(c[1]) === 1 ? '' : Math.abs(c[1])}m = 0$, donc $m = ${m}$.`
);
},
_L2DUA_prescribed() {
const P = this._L2_unimod(3);
const e1 = [P[0][0], P[1][0]], e2 = [P[0][1], P[1][1]];
let al, be;
do { al = this.randInt(-5, 5); be = this.randInt(-5, 5); } while (al === 0 && be === 0);
const d = this._L2_det2(P);
const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
const p = al * Pi[0][0] + be * Pi[1][0], q = al * Pi[0][1] + be * Pi[1][1];
const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-DUA', 2, 'Forme linéaire prescrite sur une base',
'Déterminer une forme linéaire par ses valeurs sur une base',
`Dans $\\mathbb{R}^2$, soit la base $(e_1, e_2)$ avec $e_1 = ${this._L2_tuple(e1)}$ et $e_2 = ${this._L2_tuple(e2)}$. On cherche la forme linéaire $\\varphi(x, y) = px + qy$ telle que $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$. Donner $(p ; q)$.`,
T(p, q), [[T(q, p), 'Les deux coefficients sont échangés : $p$ multiplie la première coordonnée et $q$ la seconde.'], [T(al, be), 'Ce sont les valeurs de $\\varphi(e_1)$ et de $\\varphi(e_2)$. Elles ne donneraient $p$ et $q$ que si $(e_1, e_2)$ était la base canonique.'], [T(-p, -q), 'Avec ces coefficients, $\\varphi(e_1)$ et $\\varphi(e_2)$ sont les opposés des valeurs demandées.'], [T(p, -q), 'Erreur de signe sur $q$ : remplacer $p$ et $q$ dans les deux conditions, sur $e_1$ et sur $e_2$, pour le voir.'], [T(p + 1, q), 'Ces coefficients ne redonnent pas les deux valeurs demandées : calculer $\\varphi(e_1)$ et $\\varphi(e_2)$ pour le voir.']],
'Écris les deux conditions $\\varphi(e_1)$ et $\\varphi(e_2)$ : c\'est un système linéaire d\'inconnues $p$ et $q$.',
`Le système est $${this._L23_lin([e1[0], e1[1]], ['p', 'q'])} = ${al}$, $${this._L23_lin([e2[0], e2[1]], ['p', 'q'])} = ${be}$.`,
`On résout : $p = ${p}$, $q = ${q}$, donc $\\varphi = ${this.poly([[p, '\\varepsilon_1^*'], [q, '\\varepsilon_2^*']])}$, où $(\\varepsilon_1^*, \\varepsilon_2^*)$ est la base duale de la base canonique $(\\varepsilon_1, \\varepsilon_2)$ de $\\mathbb{R}^2$, soit $\\varphi(x, y) = ${this.poly([[p, 'x'], [q, 'y']])}$. Vérification : $\\varphi(e_1) = ${al}$ et $\\varphi(e_2) = ${be}$.`,
`(${p};${q})`, 'Saisir (p;q).'
);
},
_L2DUA_orthLine() {
let u, a, b, c;
do {
u = [this.randInt(-3, 3), this.randInt(-3, 3), this.randChoice([-1, 1])];
a = this.randInt(-4, 4); b = this.randInt(-4, 4);
c = -(a * u[0] + b * u[1]) / u[2];
} while ((a === 0 && b === 0) || (u[0] === 0 && u[1] === 0) || c === 0);
const phi = this.poly([[a, 'e_1^*'], [b, 'e_2^*'], [1, 'c \\, e_3^*']]);
return this.makeMcq('L2-DUA', 3, "Forme linéaire de l'orthogonal d'une droite",
'Représenter un sous-espace par des équations duales',
`Dans $\\mathbb{R}^3$, soit $D = \\mathrm{Vect}(u)$ avec $u = ${this._L2_tuple(u)}$. Pour quelle valeur de $c$ la forme $\\varphi = ${phi}$ appartient-elle à l'orthogonal $D^{\\circ}$ ?`,
`$c = ${c}$`,
[[-c, 'Erreur de signe : isoler $c$ dans $\\varphi(u) = 0$, en tenant compte du signe de la troisième coordonnée de $u$.'], [-(a * u[1] + b * u[0]) / u[2], 'Les coordonnées de $u$ sont croisées : $e_1^*(u)$ est la première coordonnée de $u$ et $e_2^*(u)$ la deuxième.'], [c + 1, 'Avec cette valeur, $\\varphi(u)$ vaut $1$ ou $-1$, et non $0$ : remplacer dans $\\varphi(u)$ pour le voir.'], [a + b, 'C\'est la somme des deux premiers coefficients de $\\varphi$ : les coordonnées de $u$ n\'interviennent pas.']].map(([x, m]) => [`$c = ${x + 0}$`, m]),
'$\\varphi \\in D^{\\circ} \\iff \\varphi(u) = 0$.',
'$e_i^*(u)$ est la $i$-ème coordonnée de $u$.',
`$\\varphi(u) = ${[[a, u[0]], [b, u[1]]].filter(([x, y]) => x !== 0 && y !== 0).map(([x, y]) => `${this.paren(x)} \\times ${this.paren(y)} + `).join('')}c \\times ${this.paren(u[2])} = ${this.poly([[a * u[0] + b * u[1], ''], [u[2], 'c']])}$, nul pour $c = ${c}$. ($D^{\\circ}$ est un plan de $(\\mathbb{R}^3)^*$ : $\\dim D^{\\circ} = 3 - 1 = 2$.)`
);
},
_L2DUA_antedual() {
let M, d;
do { M = [[this.randInt(-3, 3), this.randInt(-3, 3)], [this.randInt(-3, 3), this.randInt(-3, 3)]]; d = this._L2_det2(M); } while (Math.abs(d) !== 1 || M.flat().filter((x) => x === 0).length > 1);
const which = this.randChoice([1, 2]);
const Mi = [[M[1][1] * d, -M[0][1] * d], [-M[1][0] * d, M[0][0] * d]];
const e = [Mi[0][which - 1], Mi[1][which - 1]];
const other = [Mi[0][2 - which], Mi[1][2 - which]];
const T = (v) => `$e_${which} = ${this._L23_tup(v)}$`;
const f = (r) => this.poly([[r[0], 'x'], [r[1], 'y']]);
return this._L23_mcq('L2-DUA', 4, 'Base antéduale',
'Déterminer la base dont une base de formes donnée est la duale',
`Dans $\\mathbb{R}^2$, on considère les formes $\\varphi_1(x, y) = ${f(M[0])}$ et $\\varphi_2(x, y) = ${f(M[1])}$, qui forment une base de $(\\mathbb{R}^2)^*$. Déterminer le vecteur $e_${which}$ de la base antéduale $(e_1, e_2)$, c'est-à-dire tel que $\\varphi_i(e_j) = \\delta_{ij}$.`,
T(e), [T(other), T([M[which - 1][0], M[which - 1][1]]), T(e.map((x) => -x)), T([e[1], e[0]])].filter((x) => x !== T(e)),
`$e_${which}$ vérifie $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
'Les vecteurs de la base antéduale sont les colonnes de l\'inverse de la matrice dont les lignes sont les coefficients des formes.',
`$M = ${this._L2_pm(M)}$, $\\det(M) = ${d}$, $M^{-1} = ${this._L2_pm(Mi)}$. La colonne ${which} donne $e_${which} = ${this._L2_tuple(e)}$ ; vérification : $\\varphi_${which}(e_${which}) = 1$ et $\\varphi_${3 - which}(e_${which}) = 0$.`,
`(${e.join(';')})`, `Saisir les coordonnées de e${which} : (x;y).`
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
const XYZ = ['x', 'y', 'z', 't'], DEG2 = ['X^2', 'X', ''];
const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(', ')})`;
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const pdt = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const img = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
const ps = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const colinS = (u, v) => u.every((x, i) => u.every((y, j) => x * v[j] === y * v[i]));
const exo = (o) => Object.assign({ type: 'exact' }, o);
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
const inv3 = (P) => {
const m = (i, j) => { const l = [0, 1, 2].filter((k) => k !== i), c = [0, 1, 2].filter((k) => k !== j); return (P[l[0]][c[0]] * P[l[1]][c[1]] - P[l[0]][c[1]] * P[l[1]][c[0]]) * ((i + j) % 2 ? -1 : 1); };
return [0, 1, 2].map((i) => [0, 1, 2].map((j) => m(j, i)));
};
const pass3 = () => pdt([[1, 0, 0], [rnd(-1, 1), 1, 0], [rnd(-1, 1), rnd(-1, 1), 1]], [[1, rnd(-1, 1), rnd(-1, 1)], [0, 1, rnd(-1, 1)], [0, 0, 1]]);
const colonne = (A, j) => A.map((l) => l[j]);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const plus = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}` : '');
const FORMES_OUI = [
propo(r`$(x, y, z) \mapsto 2x - y$, sur $\mathbb{R}^3$.`, true, 'Elle est de la forme $ax + by + cz$, avec $c = 0$.'),
propo(r`$P \mapsto P(2)$, sur $\mathbb{R}[X]$.`, true, r`$(P + \lambda Q)(2) = P(2) + \lambda Q(2)$, et le résultat est un nombre.`),
propo(r`$P \mapsto P'(1)$, sur $\mathbb{R}[X]$.`, true, 'La dérivation et l\'évaluation sont linéaires, et le résultat est un nombre.'),
propo(r`$A \mapsto \text{tr}(A)$, sur $\mathcal{M}_2(\mathbb{R})$.`, true, r`$\text{tr}(A + \lambda B) = \text{tr}(A) + \lambda\,\text{tr}(B)$.`),
propo(r`$f \mapsto \displaystyle\int_0^{\,1} tf(t)\,dt$, sur les fonctions continues de $[0 ; 1]$ dans $\mathbb{R}$.`, true, 'L\'intégrale est linéaire, et le résultat est un nombre.'),
propo(r`$f \mapsto f(0) - 3f(1)$, sur les fonctions de $[0 ; 1]$ dans $\mathbb{R}$.`, true, 'C\'est une combinaison linéaire de deux évaluations.')
];
const FORMES_NON = [
propo(r`$(x, y) \mapsto x + y + 1$, sur $\mathbb{R}^2$.`, false, 'Elle vaut $1$ en $(0, 0)$, au lieu de $0$.'),
propo(r`$(x, y) \mapsto xy$, sur $\mathbb{R}^2$.`, false, 'Si on double le vecteur, le résultat est multiplié par $4$.'),
propo(r`$A \mapsto \det(A)$, sur $\mathcal{M}_2(\mathbb{R})$.`, false, r`$\det(2A) = 4\det(A)$, et non $2\det(A)$.`),
propo(r`$f \mapsto \displaystyle\int_0^{\,1} f(t)^2\,dt$, sur les fonctions continues de $[0 ; 1]$ dans $\mathbb{R}$.`, false, 'Si on double $f$, le résultat est multiplié par $4$.'),
propo(r`$P \mapsto P'$, sur $\mathbb{R}[X]$.`, false, 'Elle est linéaire, mais le résultat est un polynôme, pas un nombre.'),
propo(r`$(x, y) \mapsto |x|$, sur $\mathbb{R}^2$.`, false, r`L'image de $(-1, 0)$ est $1$ : ce n'est pas l'opposé de l'image de $(1, 0)$.`)
];
const formeOuPas = () => juger({
titre: 'Reconnaître une forme linéaire', competence: 'Vérifier la linéarité et l\'espace d\'arrivée', sujet: 'On cherche, parmi les applications suivantes, celles qui sont des **formes linéaires**.',
vrai: FORMES_OUI, faux: FORMES_NON, indice: 'Deux questions à chaque fois : le résultat est-il un nombre ? L\'application est-elle linéaire ?', indice2: 'Test rapide : l\'image du vecteur nul doit être $0$, et doubler le vecteur doit doubler le résultat.'
});
const valeurBase = () => {
const v = [rnd(-5, 6, [0]), rnd(-5, 6, [0]), rnd(-5, 6, [0])], c = [rnd(-3, 4, [0]), rnd(-3, 4, [0]), rnd(-3, 4, [0])], s = ps(v, c);
return exo({
title: 'Forme linéaire connue sur une base', skill: 'Calculer avec la linéarité',
statement: r`Soit $(e_1, e_2, e_3)$ une base de $E$ et $\varphi$ la forme linéaire telle que $\varphi(e_1) = ${v[0]}$, $\varphi(e_2) = ${v[1]}$ et $\varphi(e_3) = ${v[2]}$.

**Que vaut $\varphi(${lin(c, ['e_1', 'e_2', 'e_3'])})$ ?**`,
answer: String(s), placeholder: 'Un entier',
hint1: 'Une forme linéaire est entièrement déterminée par les images des vecteurs d\'une base.', hint2: r`Développe : $\varphi(ae_1 + be_2 + ce_3) = a\varphi(e_1) + b\varphi(e_2) + c\varphi(e_3)$.`,
solution: r`Par linéarité, on remplace chaque $e_i$ par son image :
$$${par(c[0])} \times ${par(v[0])} + ${par(c[1])} \times ${par(v[1])} + ${par(c[2])} \times ${par(v[2])} = ${s}.$$

Dans la base duale, cette forme s'écrit $\varphi = ${lin(v, ['e_1^{\\ast}', 'e_2^{\\ast}', 'e_3^{\\ast}'])}$.`
});
};
const memeNoyau = () => {
const f = [rnd(-4, 5, [0]), rnd(-4, 5, [0]), rnd(-4, 5, [0])], k = rnd(-4, 4, [0, 1]), g = f.map((x) => k * x);
return exo({
title: 'Deux équations d\'un même plan', skill: 'Utiliser des formes linéaires proportionnelles',
statement: r`Dans $\mathbb{R}^3$, les équations $${lin(f, XYZ)} = 0$ et $ax + by${plus(g[2], 'z')} = 0$ décrivent le **même** plan.

**Donner $(a ; b)$.**`,
answer: rep(g.slice(0, 2)), placeholder: '(a ; b)',
hint1: 'Deux formes linéaires non nulles qui ont le même noyau sont liées par une relation simple. Laquelle ?', hint2: 'Compare les coefficients de $z$ pour trouver le facteur de proportionnalité.',
solution: r`Deux formes linéaires non nulles ont le même noyau si et seulement si elles sont proportionnelles.

Le facteur se lit sur $z$ : $${g[2]} = ${par(k)} \times ${par(f[2])}$. On multiplie donc toute la première équation par $${k}$ : $a = ${g[0]}$ et $b = ${g[1]}$.`
});
};
const niveaux = () => {
const [a, b, k] = pick([[1, 2, 4], [2, 1, 4], [1, 1, 3], [2, 3, 6], [3, 2, 6], [1, 3, 3], [3, 1, 3], [2, 2, 4], [1, 4, 4], [4, 1, 4], [3, 3, 6], [1, 2, 2], [2, 1, 2]]), s = pick([1, -1]), t = pick([1, -1]), f = [a * s, b * t];
const P = plan(-5, 5, -4, 4, 26, 26, 12), px = k / f[0], py = k / f[1];
const bouts = (v) => {
const pts = [];
for (const x of [-5, 5]) { const y = (v - f[0] * x) / f[1]; if (Math.abs(y) <= 4) pts.push([x, y]); }
for (const y of [-4, 4]) { const x = (v - f[1] * y) / f[0]; if (Math.abs(x) < 5) pts.push([x, y]); }
return pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
};
let body = P.body;
[[0, INK], [k, RED], [-k, BLUE]].forEach(([v, c]) => {
const p = bouts(v), [g, e] = [p[0], p[p.length - 1]], h = [g[0] + 0.14 * (e[0] - g[0]), g[1] + 0.14 * (e[1] - g[1])];
body += L(P.X(g[0]), P.Y(g[1]), P.X(e[0]), P.Y(e[1]), { c, w: v ? 2.2 : 2.8 });
body += `<circle cx="${R2(P.X(h[0]))}" cy="${R2(P.Y(h[1]))}" r="11" fill="var(--bg-card, #ffffff)" stroke="${c}" stroke-width="1.4"/>` + T(P.X(h[0]), P.Y(h[1]) + 4.5, String(v), { c, s: 12.5 });
});
body += dot(P.X(px), P.Y(0), RED) + dot(P.X(0), P.Y(py), RED);
return exo({
title: 'Lire une forme linéaire sur ses lignes de niveau', skill: 'Relier une forme linéaire à ses lignes de niveau',
statement: r`Soit $\varphi$ une forme linéaire sur $\mathbb{R}^2$. La figure montre trois de ses lignes de niveau : sur chaque droite, $\varphi$ garde la valeur écrite dans le rond.${svg(P.w, P.h, `Quadrillage d'unité 1 avec trois droites parallèles. La droite de niveau 0 passe par l'origine. La droite de niveau ${k} passe par les points ${vec([px, 0])} et ${vec([0, py])}. La droite de niveau ${-k} passe par les points ${vec([-px, 0])} et ${vec([0, -py])}.`, body)}On écrit $\varphi(x, y) = ax + by$. **Donner $(a ; b)$.**`,
answer: rep(f), placeholder: '(a ; b)',
hint1: 'Choisis une droite de niveau non nul et lis ses points d\'intersection avec les axes.', hint2: r`Sur l'axe des abscisses, $y = 0$ : si la droite de niveau $k$ passe par $(p, 0)$, alors $ap = k$.`,
solution: r`La droite de niveau $${k}$ coupe l'axe des abscisses en $${vec([px, 0])}$. Donc $${lin([px], ['a'])} = ${k}$${px === 1 ? '' : `, et $a = ${f[0]}$`}.

Elle coupe l'axe des ordonnées en $${vec([0, py])}$. Donc $${lin([py], ['b'])} = ${k}$${py === 1 ? '' : `, et $b = ${f[1]}$`}.

Ainsi $\varphi(x, y) = ${lin(f, XYZ)}$. Son noyau est la droite de niveau $0$, et toutes les lignes de niveau lui sont parallèles.`
});
};
const transRang = () => {
const p = rnd(3, 7), n = rnd(3, 7), k = rnd(Math.max(1, p - n), p - 1), rg = p - k;
return exo({
title: 'Noyau et rang de la transposée', skill: 'Appliquer Ker ᵗu = (Im u)°',
statement: r`Soit $u \in \mathcal{L}(E, F)$, avec $\dim E = ${p}$, $\dim F = ${n}$ et $\dim \text{Ker}\,u = ${k}$.

**Donner $(\dim \text{Ker}(\,{}^tu) ; \text{rg}(\,{}^tu))$.**`,
answer: rep([n - rg, rg]), placeholder: '(dim Ker ; rang)',
hint1: 'Commence par le rang de $u$, avec le théorème du rang.', hint2: r`$\,{}^tu$ a le même rang que $u$, mais elle est définie sur $F^{\ast}$, qui est de dimension $${n}$.`,
solution: r`Le théorème du rang donne $\text{rg}(u) = ${p} - ${k} = ${rg}$, donc $\text{rg}(\,{}^tu) = ${rg}$.

$\,{}^tu$ va de $F^{\ast}$ dans $E^{\ast}$, et $\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$. Sa dimension est donc $\dim F - \text{rg}(u) = ${n} - ${rg} = ${n - rg}$.${n === rg ? r` La transposée est injective : c'est normal, car $u$ est surjective.` : ''}`
});
};
const nbEquations = () => {
const n = rnd(4, 5), v = () => [...Array(n)].map(() => rnd(-2, 3)), lie = Math.random() < 0.6, a = pick([1, 2, -1]), b = pick([1, -1, -2]);
let u, w, z, libre;
const mineur = (i, j, k) => u[i] * (w[j] * z[k] - w[k] * z[j]) - u[j] * (w[i] * z[k] - w[k] * z[i]) + u[k] * (w[i] * z[j] - w[j] * z[i]);
do { u = v(); w = v(); z = lie ? u.map((x, i) => a * x + b * w[i]) : v(); libre = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].some((t) => mineur(...t)); } while (libre === lie || colinS(u, w));
const rk = lie ? 2 : 3;
return exo({
title: 'Nombre d\'équations d\'un sous-espace', skill: 'Calculer la dimension de l\'orthogonal d\'une famille',
statement: r`Dans $\mathbb{R}^${n}$, soit $F = \text{Vect}(u, v, w)$ avec $u = ${vec(u)}$, $v = ${vec(w)}$ et $w = ${vec(z)}$.

**Combien faut-il d'équations linéaires indépendantes pour décrire $F$ ?**`,
answer: String(n - rk), placeholder: 'Un entier',
hint1: r`Le nombre cherché est $\dim F^{\circ} = ${n} - \dim F$.`, hint2: r`Trois vecteurs n'engendrent pas toujours un espace de dimension $3$ : cherche d'abord le rang de la famille.`,
solution: r`${lie ? r`On remarque que $w = ${lin([a, b], ['u', 'v'])}$, et que $u$ et $v$ ne sont pas colinéaires. Donc $\dim F = 2$.` : r`Le pivot de Gauss montre que les trois vecteurs sont libres. Donc $\dim F = 3$.`}

Les équations de $F$ sont les éléments de $F^{\circ}$, de dimension $${n} - ${rk} = ${n - rk}$. Une base de $F^{\circ}$ donne $${n - rk}$ équation${n - rk > 1 ? 's indépendantes' : ''}, et on ne peut pas faire avec moins.`
});
};
const baseDuale3 = () => {
let P, z; do { P = pass3(); z = P.flat().filter((x) => !x).length; } while (z > 4 || z < 1);
const Q = inv3(P), k = rnd(0, 2), e = [0, 1, 2].map((j) => colonne(P, j));
return exo({
title: 'Base duale en dimension 3', skill: 'Déterminer une forme coordonnée',
statement: r`Dans $\mathbb{R}^3$, on considère la base formée de $e_1 = ${vec(e[0])}$, $e_2 = ${vec(e[1])}$ et $e_3 = ${vec(e[2])}$.

On écrit $e_${k + 1}^{\ast}(x, y, z) = ax + by + cz$. **Donner $(a ; b ; c)$.**`,
answer: rep(Q[k]), placeholder: '(a ; b ; c)',
hint1: r`Traduis la définition : $e_${k + 1}^{\ast}$ vaut $1$ sur $e_${k + 1}$ et $0$ sur les deux autres vecteurs.`, hint2: r`Tu obtiens trois équations en $a$, $b$, $c$. On peut aussi lire la ligne $${k + 1}$ de $P^{-1}$, où $P$ a pour colonnes $e_1$, $e_2$, $e_3$.`,
solution: r`On traduit les trois conditions :
$$\begin{cases} ${e.map((x, j) => `${lin(x, ['a', 'b', 'c'])} = ${j === k ? 1 : 0}`).join(r` \\ `)} \end{cases}$$

On résout : $(a ; b ; c) = ${cpl(Q[k])}$, donc $e_${k + 1}^{\ast}(x, y, z) = ${lin(Q[k], XYZ)}$.

**Contrôle.** Les valeurs sur $e_1$, $e_2$ et $e_3$ sont $${e.map((x) => ps(x, Q[k])).join('$, $')}$. Cette forme dépend des trois vecteurs de la base, pas seulement de $e_${k + 1}$.`
});
};
const anteduale3 = () => {
let M, z; do { M = pass3(); z = M.flat().filter((x) => !x).length; } while (z > 4 || z < 1);
const Q = inv3(M), k = rnd(0, 2), f = colonne(Q, k);
return exo({
title: 'Base antéduale en dimension 3', skill: 'Retrouver une base à partir de ses formes coordonnées',
statement: r`Sur $\mathbb{R}^3$, on considère les formes linéaires
$$\begin{aligned} ${M.map((l, i) => r`\varphi_${i + 1}(x, y, z) & = ${lin(l, XYZ)}`).join(r`, \\ `)}. \end{aligned}$$

Elles forment une base du dual, de base antéduale $(f_1, f_2, f_3)$. **Donner les coordonnées de $f_${k + 1}$.**`,
answer: rep(f), placeholder: '(x ; y ; z)',
hint1: r`Quelles valeurs doivent prendre $\varphi_1$, $\varphi_2$ et $\varphi_3$ sur le vecteur $f_${k + 1}$ ?`, hint2: r`Il faut $\varphi_${k + 1}(f_${k + 1}) = 1$ et $0$ pour les deux autres formes. C'est un système dont les inconnues sont les coordonnées de $f_${k + 1}$.`,
solution: r`On cherche $f_${k + 1} = (x, y, z)$ tel que
$$\begin{cases} ${M.map((l, i) => `${lin(l, XYZ)} = ${i === k ? 1 : 0}`).join(r` \\ `)} \end{cases}$$

On résout : $f_${k + 1} = ${vec(f)}$. C'est la **colonne** $${k + 1}$ de l'inverse de la matrice des coefficients.

**Contrôle.** $\varphi_1$, $\varphi_2$ et $\varphi_3$ prennent sur ce vecteur les valeurs $${M.map((l) => ps(l, f)).join('$, $')}$.`
});
};
const poids = (a, forme) => a.map((x, i) => {
const [p, q] = a.filter((_, j) => j !== i), D = (x - p) * (x - q);
if (forme.t === 'val') return [(forme.c - p) * (forme.c - q), D];
if (forme.t === 'der') return [2 * forme.c - p - q, D];
const [A, B] = forme.b; return [2 * (B ** 3 - A ** 3) - 3 * (p + q) * (B * B - A * A) + 6 * p * q * (B - A), 6 * D];
});
const trois = (titre, competence, a, forme, but, hint) => {
const w = poids(a, forme), t3 = w.map(([n, d]) => ff(n, d)), D0 = (a[0] - a[1]) * (a[0] - a[2]);
return exo({
title: titre, skill: competence,
statement: r`Il existe un unique triplet de réels $(\alpha ; \beta ; \gamma)$ tel que, pour tout $P \in \mathbb{R}_2[X]$,
$$${but} = ${[r`\alpha`, r`\beta`, r`\gamma`].map((l, i) => `${l}\\,P(${a[i]})`).join(' + ')}.$$

**Donner $(\alpha ; \beta ; \gamma)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; 3 ; -1).*`,
answer: rep(w.map(([n, d]) => qa(n, d))), placeholder: '(α ; β ; γ)',
hint1: 'On peut remplacer $P$ par $1$, $X$ et $X^2$, ou utiliser les polynômes de Lagrange.', hint2: hint,
solution: r`Les évaluations en $${a[0]}$, $${a[1]}$ et $${a[2]}$ forment une base du dual de $\mathbb{R}_2[X]$. C'est la base duale des polynômes de Lagrange $(L_0, L_1, L_2)$. Le premier est
$$L_0 = \frac{1}{${D0}}${fac(a[1])}${fac(a[2])}.$$

On remplace $P$ par $L_0$ : il vaut $1$ en $${a[0]}$ et $0$ en $${a[1]}$ et $${a[2]}$. Le membre de droite devient $\alpha$, et le membre de gauche se calcule : $\alpha = ${t3[0]}$.

On fait de même avec $L_1$ et $L_2$ : $\beta = ${t3[1]}$ et $\gamma = ${t3[2]}$.

**Contrôle.** Pour $P = 1$, la somme $\alpha + \beta + \gamma$ doit être égale à $${forme.t === 'val' ? 1 : forme.t === 'der' ? 0 : forme.b[1] - forme.b[0]}$ : c'est bien le cas.`.replace(r`\frac{1}{1}`, '').replace(r`\frac{1}{-1}`, '-')
});
};
const lagrangeVal = () => {
const s = rnd(-2, 2), a = pick([[s, s + 1, s + 2], [s, s + 1, s + 3], [s, s + 2, s + 3]]), c = rnd(-4, 6, a);
return trois('Prévoir une valeur avec trois autres', 'Décomposer une évaluation dans une base duale', a, { t: 'val', c }, `P(${c})`, r`Avec les polynômes de Lagrange, $\alpha = L_0(${c})$, où $L_0$ vaut $1$ en $${a[0]}$ et $0$ en $${a[1]}$ et $${a[2]}$.`);
};
const lagrangeDer = () => {
const s = rnd(-2, 2), a = pick([[s, s + 1, s + 2], [s, s + 1, s + 3], [s, s + 2, s + 4]]), c = rnd(-3, 4);
return trois('Une dérivée calculée avec trois valeurs', 'Décomposer P ↦ P\'(c) dans une base duale', a, { t: 'der', c }, `P'(${c})`, r`Avec $P = 1$, $X$ et $X^2$, tu obtiens trois équations. La première est $\alpha + \beta + \gamma = 0$.`);
};
const quadrature = () => {
const h = rnd(1, 3), [a, b] = pick([[[-h, 0, h], [-h, h]], [[0, h, 2 * h], [0, 2 * h]], [[-1, 0, 1], [0, 1]], [[0, 1, 2], [0, 1]], [[-1, 0, 1], [0, 2]], [[0, 1, 2], [0, 3]], [[0, 1, 3], [0, 3]], [[-1, 0, 2], [0, 2]], [[-1, 1, 2], [0, 3]], [[-2, 0, 2], [0, 1]], [[-2, 0, 1], [-1, 1]]]);
return trois('Une intégrale calculée avec trois valeurs', 'Construire une formule de quadrature par dualité', a, { t: 'int', b }, r`\int_{${b[0]}}^{\,${b[1]}} P(t)\,dt`, r`Avec $P = 1$, $X$ et $X^2$, tu obtiens trois équations. La première est $\alpha + \beta + \gamma = ${b[1] - b[0]}$.`);
};
const equationsR4 = () => {
const [a, b, c, d] = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], [m, n] = pick([[1, 2], [2, 1], [-1, 1], [1, -1], [1, 0], [0, 1]]), e = [1, 0, a, c], f = [0, 1, b, d], u = e.map((x, i) => x + m * f[i]), v = f.map((x, i) => x + n * e[i]);
if ([a, b, c, d].filter((x) => !x).length > 1) return equationsR4();
return exo({
title: 'Équations d\'un plan de ℝ⁴', skill: 'Passer d\'une famille génératrice à un système d\'équations',
statement: r`Dans $\mathbb{R}^4$, soit $F = \text{Vect}(u, v)$ avec $u = ${vec(u)}$ et $v = ${vec(v)}$.

$F$ est l'ensemble des vecteurs $(x, y, z, t)$ tels que $z = ax + by$ et $t = cx + dy$. **Donner $(a ; b ; c ; d)$.**`,
answer: rep([a, b, c, d]), placeholder: '(a ; b ; c ; d)',
hint1: 'Écris que $u$ et $v$ vérifient les deux équations.', hint2: r`Tu obtiens un système de deux équations pour $(a, b)$, et un autre pour $(c, d)$, avec les mêmes coefficients.`,
solution: r`$u$ et $v$ doivent vérifier $z = ax + by$, puis $t = cx + dy$ :
$$\begin{cases} ${lin(u.slice(0, 2), ['a', 'b'])} = ${u[2]} \\ ${lin(v.slice(0, 2), ['a', 'b'])} = ${v[2]} \end{cases} \quad \text{et} \quad \begin{cases} ${lin(u.slice(0, 2), ['c', 'd'])} = ${u[3]} \\ ${lin(v.slice(0, 2), ['c', 'd'])} = ${v[3]} \end{cases}$$

On résout : $a = ${a}$, $b = ${b}$, $c = ${c}$ et $d = ${d}$.

Les deux équations sont indépendantes : l'espace des solutions est de dimension $4 - 2 = 2$. Il contient $F$, qui est aussi de dimension $2$ : les deux sont égaux.`
});
};
const combNoyaux = () => {
let f, g, a, b, h;
do { f = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; g = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); h = f.map((x, i) => a * x + b * g[i]); } while (f[0] * g[1] === f[1] * g[0] || !h[0] || !h[1] || [...f, ...g].filter((x) => !x).length > 2);
return exo({
title: 'Une troisième équation inutile', skill: 'Reconnaître une forme combinaison linéaire de deux autres',
statement: r`Dans $\mathbb{R}^3$, soit $D$ la droite d'équations
$$\begin{cases} ${lin(f, XYZ)} = 0 \\ ${lin(g, XYZ)} = 0 \end{cases}$$

**Pour quelle valeur de $m$ la droite $D$ est-elle contenue dans le plan d'équation $${lin([h[0], h[1]], XYZ)} + mz = 0$ ?**`,
answer: String(h[2]), placeholder: 'Un entier',
hint1: 'La troisième forme linéaire doit être nulle dès que les deux premières le sont.', hint2: r`Elle doit donc être une combinaison $\alpha\varphi_1 + \beta\varphi_2$. Trouve $\alpha$ et $\beta$ avec les coefficients de $x$ et de $y$.`,
solution: r`On note $\varphi_1$, $\varphi_2$ et $\varphi$ les trois formes. $D \subset \text{Ker}\,\varphi$ signifie que $\varphi$ est dans $D^{\circ}$, qui est de dimension $3 - 1 = 2$ et engendré par $\varphi_1$ et $\varphi_2$. Donc $\varphi = \alpha\varphi_1 + \beta\varphi_2$.

Les coefficients de $x$ et de $y$ donnent
$$\begin{cases} ${lin([f[0], g[0]], [r`\alpha`, r`\beta`])} = ${h[0]} \\ ${lin([f[1], g[1]], [r`\alpha`, r`\beta`])} = ${h[1]} \end{cases} \quad \text{d'où} \quad \alpha = ${a}, \ \beta = ${b}.$$

Le coefficient de $z$ est donc $m = ${par(a)} \times ${par(f[2])} + ${par(b)} \times ${par(g[2])} = ${h[2]}$.`
});
};
const DUA_VRAI = [
propo(r`Toute forme linéaire non nulle sur $E$ est surjective sur $\mathbb{K}$.`, true, r`Son image est un sous-espace non nul de $\mathbb{K}$, qui est de dimension $1$.`),
propo(r`Si toutes les formes linéaires s'annulent en $x$, alors $x = 0_E$.`, true, r`En particulier, toutes les coordonnées de $x$ dans une base sont nulles.`),
propo(r`Si $u$ est surjective, alors $\,{}^tu$ est injective.`, true, r`$\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ} = E^{\circ} = \{0\}$.`),
propo(r`Si $F \subset G$, alors $G^{\circ} \subset F^{\circ}$.`, true, r`Une forme nulle sur $G$ est nulle sur toute partie de $G$.`),
propo(r`Deux formes linéaires non nulles de même noyau sont proportionnelles.`, true, r`Si $\varphi(a) = 1$, alors $\psi = \psi(a)\,\varphi$.`)
];
const DUA_FAUX = [
propo(r`Dans une base duale, $e_1^{\ast}$ ne dépend que du vecteur $e_1$.`, false, r`Dans $\mathbb{R}^2$ avec $e_1 = (1, 0)$ : si $e_2 = (0, 1)$, $e_1^{\ast}(x, y) = x$ ; si $e_2 = (1, 1)$, $e_1^{\ast}(x, y) = x - y$.`),
propo(r`Un sous-espace décrit par $2$ équations linéaires est toujours de dimension $n - 2$.`, false, r`Ses équations peuvent être proportionnelles. C'est le rang du système qui compte.`),
propo(r`$(F \cap G)^{\circ} = F^{\circ} \cap G^{\circ}$.`, false, r`Pour deux droites distinctes de $\mathbb{K}^2$, l'orthogonal de $F \cap G = \{0\}$ est $E^{\ast}$ entier, alors que $F^{\circ} \cap G^{\circ} = \{0\}$.`),
propo(r`$\,{}^t(v \circ u) = {}^tv \circ {}^tu$.`, false, r`L'ordre est inversé : $\,{}^t(v \circ u) = {}^tu \circ {}^tv$.`),
propo(r`Une forme linéaire non nulle ne s'annule qu'en $0_E$.`, false, r`Son noyau est de dimension $n - 1 \ge 1$ : il contient des vecteurs non nuls.`)
];
const jugerDua = () => juger({
titre: 'Dualité : juger des affirmations', competence: 'Manier le dual, l\'orthogonal et la transposée', sujet: r`Soit $E$ un espace vectoriel de dimension finie $n \ge 2$, $F$ et $G$ deux sous-espaces de $E$, $u$ et $v$ deux endomorphismes de $E$.`,
vrai: DUA_VRAI, faux: DUA_FAUX, indice: r`Teste les affirmations dans $\mathbb{R}^2$, avec deux droites distinctes ou deux bases qui ont un vecteur commun.`, indice2: r`L'orthogonal et la transposée renversent l'ordre : inclusions, composées, injectif et surjectif.`
});
const ordreDua = () => pick([
() => preuve('la famille duale est une base', r`Soit $(e_1, \dots, e_n)$ une base de $E$ et $e_i^{\ast}$ les formes définies par $e_i^{\ast}(e_j) = \delta_{ij}$. On veut démontrer que $(e_1^{\ast}, \dots, e_n^{\ast})$ est une base de $E^{\ast}$.`, [
r`Soient $a_1, \dots, a_n$ des scalaires tels que $a_1e_1^{\ast} + \dots + a_ne_n^{\ast} = 0$.`,
r`On applique cette forme nulle au vecteur $e_j$ : il ne reste que le terme $a_j$, donc $a_j = 0$.`,
r`C'est vrai pour tout $j$ : tous les coefficients sont nuls et la famille est libre.`,
r`Cette famille libre a $n$ éléments, et $\dim E^{\ast} = \dim E = n$ : c'est une base de $E^{\ast}$.`
], r`Pour étudier une relation entre formes, on l'applique à des vecteurs bien choisis.`),
() => preuve('deux formes de même noyau', r`Soit $\varphi$ et $\psi$ deux formes linéaires non nulles de même noyau $H$. On veut démontrer que $\psi$ est proportionnelle à $\varphi$.`, [
r`$\varphi$ n'est pas nulle : il existe un vecteur $a$ tel que $\varphi(a) = 1$.`,
r`Soit $x \in E$. Avec ce vecteur $a$, on pose $y = x - \varphi(x)\,a$.`,
r`On calcule $\varphi(y) = \varphi(x) - \varphi(x)\varphi(a) = 0$, donc $y \in H$.`,
r`$H$ est aussi le noyau de $\psi$, donc $\psi(y) = 0$, c'est-à-dire $\psi(x) = \varphi(x)\,\psi(a)$.`,
r`Cette égalité est vraie pour tout $x$ : $\psi = \psi(a)\,\varphi$.`
], r`Le vecteur $a$ sert de repère : tout $x$ s'écrit comme un vecteur de $H$ plus un multiple de $a$.`),
() => preuve('noyau de la transposée', r`Soit $u \in \mathcal{L}(E, F)$. On veut démontrer que $\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$, en raisonnant par équivalences.`, [
r`Soit $\psi \in F^{\ast}$. Par définition du noyau, $\psi \in \text{Ker}(\,{}^tu)$ équivaut à $\,{}^tu(\psi) = 0$, soit $\psi \circ u = 0$.`,
r`Cette composée est nulle si et seulement si $\psi(u(x)) = 0$ pour tout $x \in E$.`,
r`Quand $x$ décrit $E$, le vecteur $u(x)$ décrit $\text{Im}\,u$ : la condition précédente équivaut à « $\psi$ est nulle sur $\text{Im}\,u$ ».`,
r`Être nulle sur $\text{Im}\,u$, c'est appartenir à $(\text{Im}\,u)^{\circ}$ : les deux ensembles sont égaux.`
], r`On en déduit la dimension du noyau, puis l'égalité des rangs de $u$ et de $\,{}^tu$.`),
() => preuve('dimension de l\'orthogonal', r`Soit $F$ un sous-espace de dimension $p$ de $E$, avec $\dim E = n$. On veut démontrer que $\dim F^{\circ} = n - p$.`, [
r`On choisit une base $(e_1, \dots, e_p)$ de $F$ et on la complète en une base $(e_1, \dots, e_n)$ de $E$.`,
r`Dans la base duale de cette base, une forme s'écrit $\varphi = \varphi(e_1)\,e_1^{\ast} + \dots + \varphi(e_n)\,e_n^{\ast}$.`,
r`Une telle forme est nulle sur $F$ si et seulement si ses $p$ premiers coefficients $\varphi(e_1), \dots, \varphi(e_p)$ sont nuls.`,
r`Donc $F^{\circ} = \text{Vect}(e_{p+1}^{\ast}, \dots, e_n^{\ast})$ : cette famille est libre et a $n - p$ éléments.`
], r`On choisit la base qui rend la condition la plus simple à écrire.`)
])();
const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-DUA'(tier) {
return tire(tier, {
1: [formeOuPas, valeurBase, memeNoyau],
2: [niveaux, transRang, nbEquations],
3: [baseDuale3, lagrangeVal, equationsR4, jugerDua, ordreDua],
4: [anteduale3, lagrangeDer, quadrature, combNoyaux, ordreDua]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-DUA"] = "9b4ae3";
