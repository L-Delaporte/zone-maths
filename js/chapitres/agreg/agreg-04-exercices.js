// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const sum = (l) => l.reduce((x, y) => x + y, 0);
const prod = (l) => l.reduce((x, y) => x * y, 1);
const plain = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
const tupTex = (l) => `(${l.map(([n, d]) => U.frac(n, d)).join(' ; ')})`;
const tupIn = (l) => `(${l.map(([n, d]) => plain(n, d)).join(';')})`;
const vec = (l) => `(${l.join(' ; ')})`;
const divisors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const phi = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => U.gcd(k, n) === 1).length;
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction || /\bprès/.test(statement)) q.exactInstruction = instruction || 'Saisir un nombre entier.';
}
return U.applyExactPolicy(q, t);
}
const cpx = (a, b) => (b === 0 ? String(a) : U.poly([[a, ''], [b, 'i']]));
const SOLIDS = [
{ nom: r`les faces d'un cube`, n: 6, types: [[1, 6], [6, 3], [3, 4], [6, 3], [8, 2]], ordre: 24 },
{ nom: r`les sommets d'un cube`, n: 8, types: [[1, 8], [6, 2], [3, 4], [6, 4], [8, 4]], ordre: 24 },
{ nom: r`les arêtes d'un cube`, n: 12, types: [[1, 12], [6, 3], [3, 6], [6, 7], [8, 4]], ordre: 24 },
{ nom: r`les faces d'un tétraèdre régulier`, n: 4, types: [[1, 4], [8, 2], [3, 2]], ordre: 12 },
{ nom: r`les arêtes d'un tétraèdre régulier`, n: 6, types: [[1, 6], [8, 2], [3, 4]], ordre: 12 }
];
const DEDICATED = {
'agreg-04'(t, id) {
const fam = {
diedral() {
const n = R(5, 30), d = pick(divisors(n).concat(2).filter((x) => x > 1));
const v = d === 2 ? (n % 2 ? n : n + 1) : phi(d);
return ask(id, t, 'Éléments d\'ordre donné dans un groupe diédral', 'Déterminer le groupe des isométries d\'une figure',
r`Parmi les isométries du plan qui laissent stable un polygone régulier à $${n}$ côtés, combien sont d'ordre $${d}$ ?`,
`$${v}$`, [`$${d === 2 ? phi(d) : v + n}$`, `$${n}$`, `$${2 * n}$`, `$${d}$`, `$${v + 2}$`],
r`Le groupe est formé de $${n}$ rotations et de $${n}$ réflexions.`,
d === 2 ? r`Toutes les réflexions sont d'ordre $2$. Une rotation du groupe peut-elle l'être aussi ?` : r`Une réflexion est d'ordre $2$ : il reste à compter les rotations d'ordre $${d}$, dans un groupe cyclique d'ordre $${n}$.`,
d === 2 ? r`Les $${n}$ réflexions sont d'ordre $2$. ${n % 2 ? r`Comme $${n}$ est impair, aucune rotation du groupe n'est d'ordre $2$.` : r`Comme $${n}$ est pair, la symétrie centrale est la seule rotation d'ordre $2$ du groupe.`} Le total est $${v}$.`
: r`Les réflexions sont d'ordre $2$. Les rotations forment un groupe cyclique d'ordre $${n}$, qui contient $\varphi(${d}) = ${v}$ éléments d'ordre $${d}$.`, v);
},
centreSimilitude() {
let a, b;
do { a = R(-3, 3); b = R(-3, 3); } while ((a === 1 && b === 0) || (a === 0 && b === 0));
const x = R(-5, 5), y = R(-5, 5);
const p = x * (1 - a) + y * b, q = y * (1 - a) - x * b;
const A = b === 0 ? (a === -1 ? '-' : String(a)) : a === 0 ? cpx(0, b) : `(${cpx(a, b)})`;
const tail = p === 0 && q === 0 ? '' : q === 0 ? ` ${U.formatSign(p)}` : p === 0 ? ` ${q < 0 ? '-' : '+'} ${cpx(0, Math.abs(q))}` : ` ${p < 0 ? '-' : '+'} ${Math.abs(p)} ${q < 0 ? '-' : '+'} ${cpx(0, Math.abs(q))}`;
return ask(id, t, 'Centre d\'une similitude directe', 'Étudier une similitude directe',
r`Dans le plan complexe, soit $f$ la similitude directe $z \mapsto ${A}z${tail}$. Donnez les coordonnées de son centre.`,
`$${vec([x, y])}$`, [[`$${vec([p, q])}$`, r`Ce sont les coordonnées de l'image de l'origine, $f(0)$. Le centre est le point fixe de $f$.`],
[`$${vec([-x, -y])}$`, r`Reprenez les signes en résolvant $\alpha z + \beta = z$ : de quel côté faut-il regrouper les termes en $z$ ?`],
[`$${vec([y, x])}$`, r`Dans l'affixe du centre, quelle partie donne l'abscisse, et laquelle donne l'ordonnée ?`],
[`$${vec([p * (1 - a) + q * b, q * (1 - a) - p * b])}$`, r`Vous avez multiplié $\beta$ par $1 - \alpha$ : reprenez la résolution de $\alpha z + \beta = z$.`],
[`$${vec([a, b])}$`, r`Ce sont les coordonnées du point d'affixe $\alpha$, le coefficient de $z$. Il donne le rapport et l'angle, pas le centre.`],
[`$${vec([1 - a, -b])}$`, r`C'est $1 - \alpha$, le coefficient de $z$ dans l'équation $(1 - \alpha)z = \beta$ : il reste à la résoudre.`],
[`$${vec([1, 0])}$`, r`Remplacez $z$ par $1$ dans la formule : obtenez-vous $1$ ? Le centre est le point fixe de $f$.`]],
r`Le centre est l'unique point fixe de $f$.`,
r`Résolvez $f(z) = z$ : son affixe est $\frac{\beta}{1 - \alpha}$ si $f(z) = \alpha z + \beta$.`,
r`$f(z) = \alpha z + \beta$ avec $\alpha = ${cpx(a, b)}$ et $\beta = ${cpx(p, q)}$. Le centre a pour affixe $\frac{\beta}{1 - \alpha} = \frac{${cpx(p, q)}}{${cpx(1 - a, -b)}} = ${cpx(x, y)}$, donc pour coordonnées $${vec([x, y])}$.`, `(${x};${y})`);
},
nature() {
const LABELS = {
'1|-1': 'Un demi-tour', '1|0': r`Une rotation d'angle $\pm\frac{2\pi}{3}$`, '1|1': r`Une rotation d'angle $\pm\frac{\pi}{2}$`,
'-1|1': 'Une réflexion', '-1|0': r`La composée d'une rotation d'angle $\pm\frac{\pi}{3}$ et d'une réflexion de plan orthogonal à l'axe`,
'-1|-1': r`La composée d'une rotation d'angle $\pm\frac{\pi}{2}$ et d'une réflexion de plan orthogonal à l'axe`
};
const low = (s) => s[0].toLowerCase() + s.slice(1);
let M, tr, d;
do {
const p =U.shuffleArray([0, 1, 2]), s = [0, 1, 2].map(() => pick([-1, 1]));
M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (p[i] === j ? s[i] : 0)));
tr = M[0][0] + M[1][1] + M[2][2];
const inv = (p[0] > p[1]) + (p[0] > p[2]) + (p[1] > p[2]);
d = (inv % 2 ? -1 : 1) * prod(s);
} while (Math.abs(tr) === 3);
const key = `${d}|${tr}`;
const dit = (k) => {
const [dk, tk] = k.split('|').map(Number);
if (dk !== d) return dk === 1 ? r`Cette isométrie est une rotation : son déterminant vaut $1$. Calculez celui de la matrice donnée.` : r`Cette isométrie change l'orientation : son déterminant vaut $-1$. Calculez celui de la matrice donnée.`;
return r`Le déterminant convient, mais la trace d'une telle isométrie vaut $${tk}$. Calculez celle de la matrice donnée.`;
};
return ask(id, t, 'Nature d\'une isométrie vectorielle', 'Classer une isométrie vectorielle',
r`Dans une base orthonormée de l'espace, un endomorphisme $u$ a pour matrice $${mat(M)}$. Quelle est sa nature ?`,
LABELS[key], Object.keys(LABELS).filter((k) => k !== key).map((k) => [LABELS[k], dit(k)]),
r`Les colonnes forment une base orthonormée : calculez le déterminant et la trace.`,
d === 1 ? r`Le déterminant vaut $1$ : $u$ est une rotation, et $\operatorname{tr} u = 1 + 2\cos\theta$.` : r`Le déterminant vaut $-1$ : $\operatorname{tr} u = -1 + 2\cos\theta$, où $\theta$ est l'angle de la rotation associée.`,
d === 1 ? r`$\det u = 1$ et $\operatorname{tr} u = ${tr} = 1 + 2\cos\theta$, donc $\cos\theta = ${U.frac(tr - 1, 2)}$ : $u$ est ${low(LABELS[key])}.`
: r`$\det u = -1$ et $\operatorname{tr} u = ${tr} = -1 + 2\cos\theta$, donc $\cos\theta = ${U.frac(tr + 1, 2)}$ : $u$ est ${low(LABELS[key])}.`, null);
},
angle() {
let q, N;
do { q = [R(0, 3), R(-3, 3), R(-3, 3), R(-3, 3)]; N = sum(q.map((x) => x * x)); } while (N < 3 || N > 15 || q.slice(1).filter((x) => x).length < 2 || q.reduce((x, y) => U.gcd(x, y) * (x || y ? 1 : 0), 0) > 1);
const [a, b, c, d] = q;
let M = [
[a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)],
[2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)],
[2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d]
];
const g = M.flat().reduce((x, y) => (x || y ? U.gcd(x, y) : 0), N), D = N / g;
M = M.map((l) => l.map((x) => x / g));
const tr = M[0][0] + M[1][1] + M[2][2];
return ask(id, t, 'Cosinus de l\'angle d\'une rotation', 'Déterminer les éléments d\'une rotation',
r`La matrice $${D === 1 ? '' : `\\frac{1}{${D}}`}${mat(M)}$ est celle, dans une base orthonormée, d'une rotation d'angle $\theta$. Calculez $\cos\theta$.`,
`$${U.frac(tr - D, 2 * D)}$`, [[`$${U.frac(tr, D)}$`, r`C'est la trace de la matrice. Quel est son lien avec $\cos\theta$ ?`],
[`$${U.frac(tr + D, 2 * D)}$`, r`Vous avez utilisé la formule des isométries qui changent l'orientation. Pour une rotation, quelle est la valeur propre associée à l'axe ?`],
[`$${U.frac(-(tr - D), 2 * D)}$`, r`Reprenez les signes en résolvant l'équation qui relie la trace à $\cos\theta$.`],
[`$${U.frac(tr, 2 * D)}$`, r`La trace vaut $2\cos\theta$ pour une rotation du plan. Dans l'espace, l'axe apporte une valeur propre de plus.`]],
r`Quel invariant de la matrice ne dépend pas de la base ?`,
r`Dans une base orthonormée adaptée, la trace vaut $1 + 2\cos\theta$.`,
r`La trace vaut $${U.frac(tr, D)}$ et est égale à $1 + 2\cos\theta$. Donc $\cos\theta = ${U.frac(tr - D, 2 * D)}$.`, plain(tr - D, 2 * D));
},
reflexions() {
const p = R(0, 3), q = R(0, 3), s = R(1, 3), n = p + q + 2 * s, v = q + 2 * s;
const ang = Array.from({ length: s }, () => pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6], [1, 2], [2, 7]]));
const rot = ang.map(([a, b]) => `$\\frac{${a === 1 ? '' : a}\\pi}{${b}}$`).join(', ');
const parts = [];
const coefs = (k, v0) => (k > 1 ? r`$${k}$ coefficients égaux à $${v0}$` : r`un coefficient égal à $${v0}$`);
if (p) parts.push(coefs(p, 1));
if (q) parts.push(coefs(q, -1));
parts.push(s > 1 ? r`$${s}$ blocs de rotation plane d'angles ${rot}` : r`un bloc de rotation plane d'angle ${rot}`);
return ask(id, t, 'Nombre minimal de réflexions', 'Écrire une isométrie comme composée de réflexions',
r`Dans un espace euclidien de dimension $${n}$, une isométrie vectorielle $u$ a, dans une base orthonormée, une matrice diagonale par blocs : ${parts.join(', ')}. Quel est le plus petit nombre de réflexions dont $u$ est la composée ?`,
`$${v}$`, [[`$${n}$`, r`C'est le maximum, atteint quand $u$ ne fixe aucun vecteur non nul. Ici, $u$ en fixe : comptez les coefficients égaux à $1$.`],
[`$${q + s}$`, r`Vous avez compté une réflexion par bloc de rotation : le déterminant d'un tel bloc vaut $1$, et celui d'une réflexion $-1$.`],
[`$${p + q}$`, r`Les coefficients égaux à $1$ ne demandent aucune réflexion, contrairement aux blocs de rotation.`],
[`$${n + 1}$`, r`Dans un espace de dimension $${n}$, $${n}$ réflexions suffisent toujours. Combien de directions $u$ laisse-t-elle fixes ?`],
...[v + 1, v - 1].map((x) => [`$${x}$`, r`Une composée de $${x}$ réflexion${x > 1 ? 's' : ''} a pour déterminant $${x % 2 ? -1 : 1}$. Que vaut $\det u$ ?`])],
r`Une composée de $k$ réflexions fixe au moins un sous-espace de dimension $${n} - k$.`,
r`Le nombre minimal est $\operatorname{rg}(u - \mathrm{id})$, c'est-à-dire $${n} - \dim\ker(u - \mathrm{id})$.`,
r`Le sous-espace des vecteurs fixes est de dimension $${p}$. Une composée de $k$ réflexions fixe l'intersection de $k$ hyperplans, donc $${p} \geq ${n} - k$ et $k \geq ${v}$. Ce nombre suffit : une réflexion par coefficient $-1$ et deux par bloc de rotation, soit $${q} + 2 \times ${s} = ${v}$.`, v);
},
imageReflexion() {
const n = pick([[1, 1, 0], [1, 0, -1], [0, 1, 1], [1, 1, 1], [1, -1, 1], [1, 1, -1], [2, 1, 2], [1, 2, 2], [2, -2, 1], [1, 2, 1], [2, 1, -1], [1, -1, 2]]);
const N = sum(n.map((x) => x * x));
let M, d, k;
do {
M = [R(-4, 4), R(-4, 4), R(-4, 4)]; d = R(-6, 6);
k = 2 * (sum(n.map((x, i) => x * M[i])) - d) / N;
} while (!Number.isInteger(k) || k === 0);
const I = M.map((x, i) => x - k * n[i]);
const eq = `${U.poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = ${d}`;
return ask(id, t, 'Image d\'un point par une réflexion', 'Calculer avec une réflexion',
r`Dans l'espace euclidien $\mathbb{R}^3$, soit $s$ la réflexion par rapport au plan d'équation $${eq}$. Donnez les coordonnées de l'image du point $M${vec(M)}$.`,
`$${vec(I)}$`, [`$${vec(I.map((x) => -x))}$`, `$${vec(M.map((x, i) => x + k * n[i]))}$`, `$${vec(M.map((x, i) => x - 2 * k * n[i]))}$`, `$${vec(M.map((x) => -x))}$`],
r`$\overrightarrow{Ms(M)}$ est orthogonal au plan, et le milieu de $[Ms(M)]$ appartient au plan.`,
r`Écrivez $s(M) = M - \lambda n$ avec $n = ${vec(n)}$, et déterminez $\lambda$ avec le milieu.`,
r`Avec $n = ${vec(n)}$, normal au plan et de norme au carré $${N}$, $s(M) = M - 2\,\frac{\langle n, M \rangle ${U.formatSign(-d)}}{${N}}\,n$. Ici $\langle n, M \rangle = ${sum(n.map((x, i) => x * M[i]))}$, d'où $s(M) = M ${k < 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}n = ${vec(I)}$.`, `(${I.join(';')})`);
},
symetrieGlissee() {
const [an, proj] = pick([
[r`\bar z`, (x, y) => [[x, 1], [0, 1]]], [r`-\bar z`, (x, y) => [[0, 1], [y, 1]]],
[r`i\bar z`, (x, y) => [[x + y, 2], [x + y, 2]]], [r`-i\bar z`, (x, y) => [[x - y, 2], [y - x, 2]]]
]);
let x, y, v;
do { x = R(-6, 6); y = R(-6, 6); v = proj(x, y); } while (v.every(([n]) => n === 0));
const tail = `${x ? ` ${U.formatSign(x)}` : ''}${y ? ` ${y < 0 ? '-' : '+'} ${cpx(0, Math.abs(y))}` : ''}`;
const dbl = v.map(([n, d]) => (2 * n) / d);
return ask(id, t, 'Vecteur d\'une symétrie glissée', 'Étudier une isométrie affine sans point fixe',
r`Dans le plan complexe, l'application $f : z \mapsto ${an}${tail}$ est une symétrie glissée, composée d'une réflexion et d'une translation de vecteur $v$ dirigeant son axe. Donnez les coordonnées de $v$.`,
`$${tupTex(v)}$`, [`$${vec([x, y])}$`, `$${vec(dbl)}$`, `$${tupTex(v.map(([n, d]) => [-n, d]))}$`, `$${tupTex([v[1], [v[0][0] + v[0][1], v[0][1]]])}$`, `$${vec([y, x])}$`],
r`Calculez $f \circ f$.`,
r`La translation et la réflexion commutent, donc $f \circ f$ est la translation de vecteur $2v$.`,
r`On calcule $f(f(z)) = z ${dbl[0] ? U.formatSign(dbl[0]) : ''} ${dbl[1] ? `${dbl[1] < 0 ? '-' : '+'} ${cpx(0, Math.abs(dbl[1]))}` : ''}$ : c'est la translation de vecteur $2v = ${vec(dbl)}$. Donc $v = ${tupTex(v)}$.`, tupIn(v));
},
composee() {
const ROT = [[r`\frac{\pi}{2}`, 0, 1], [r`\pi`, -1, 0], [r`-\frac{\pi}{2}`, 0, -1]];
let A, B, a, b;
do {
A = pick(ROT); B = pick(ROT);
a = [R(-4, 4), R(-4, 4)]; b = [R(-4, 4), R(-4, 4)];
} while ((a[0] === b[0] && a[1] === b[1]) || (A[1] * B[1] - A[2] * B[2] === 1));
const mul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
const al = [A[1], A[2]], be = [B[1], B[2]];
const shift = (w, c) => mul([1 - w[0], -w[1]], c);
const s1 = shift(al, a), s2 = shift(be, b);
const w = mul(al, be), m = mul(be, s1), c = [m[0] + s2[0], m[1] + s2[1]];
const D = (1 - w[0]) ** 2 + w[1] ** 2, num = mul(c, [1 - w[0], w[1]]);
const O = [[num[0], D], [num[1], D]];
const W = w[0] === -1 ? '-z' : w[1] === 1 ? 'iz' : '-iz';
const tail = `${c[0] ? ` ${U.formatSign(c[0])}` : ''}${c[1] ? ` ${c[1] < 0 ? '-' : '+'} ${cpx(0, Math.abs(c[1]))}` : ''}`;
return ask(id, t, 'Centre d\'une composée de rotations', 'Composer des isométries du plan',
r`Dans le plan orienté, soit $r$ la rotation de centre $A${vec(a)}$ et d'angle $${A[0]}$, et $r'$ la rotation de centre $B${vec(b)}$ et d'angle $${B[0]}$. Donnez les coordonnées du centre de la rotation $r' \circ r$.`,
`$${tupTex(O)}$`, [`$${tupTex([[a[0] + b[0], 2], [a[1] + b[1], 2]])}$`, `$${tupTex([[a[0], 1], [b[1], 1]])}$`, `$${tupTex([O[1], O[0]])}$`, `$${tupTex([[num[0] + D, D], [num[1], D]])}$`, `$${tupTex([[num[0], D], [num[1] - D, D]])}$`],
r`La somme des angles n'est pas un multiple de $2\pi$ : la composée est bien une rotation. Utilisez les nombres complexes.`,
r`$r(z) = \alpha(z - a) + a$ et $r'(z) = \beta(z - b) + b$, avec $\alpha, \beta \in \{i, -1, -i\}$. Cherchez le point fixe de $r' \circ r$.`,
r`Avec les affixes, $r'(r(z)) = ${W}${tail}$. En résolvant $z = ${W}${tail}$, on trouve le centre $${tupTex(O)}$.`, tupIn(O));
},
coloriages() {
const S = pick(SOLIDS), k = R(2, S.n > 8 ? 3 : 5);
const tot = sum(S.types.map(([m, c]) => m * k ** c)), v = tot / S.ordre;
return ask(id, t, 'Coloriages d\'un solide à rotation près', 'Appliquer la formule de Burnside en géométrie',
r`On colorie ${S.nom} avec $${k}$ couleurs (toutes ne sont pas forcément utilisées). Combien y a-t-il de coloriages différents, à **rotation** du solide près ?`,
`$${v}$`, [`$${Math.floor(k ** S.n / S.ordre)}$`, `$${v + 1}$`, `$${v - 1}$`, `$${k ** S.n}$`],
r`Le groupe des rotations de ce solide est d'ordre $${S.ordre}$ : appliquez la formule de Burnside.`,
r`Classez les rotations selon leur axe et comptez, pour chaque type, le nombre de cycles sur les ${S.n} emplacements.`,
S.ordre === 24
? r`Nombre de cycles : identité $${S.types[0][1]}$ ; $6$ rotations de $\pm 90^\circ$ (axes de faces) $${S.types[1][1]}$ ; $3$ demi-tours (axes de faces) $${S.types[2][1]}$ ; $6$ demi-tours (axes d'arêtes) $${S.types[3][1]}$ ; $8$ rotations de $\pm 120^\circ$ $${S.types[4][1]}$. Le nombre cherché est $\frac{1}{24}\big(${S.types.map(([m, c]) => `${m === 1 ? '' : `${m} \\times `}${k}^{${c}}`).join(' + ')}\big) = \frac{${tot}}{24} = ${v}$.`
: r`Nombre de cycles : identité $${S.types[0][1]}$ ; $8$ rotations de $\pm 120^\circ$ autour d'une hauteur $${S.types[1][1]}$ ; $3$ demi-tours $${S.types[2][1]}$. Le nombre cherché est $\frac{1}{12}\big(${S.types.map(([m, c]) => `${m === 1 ? '' : `${m} \\times `}${k}^{${c}}`).join(' + ')}\big) = \frac{${tot}}{12} = ${v}$.`, v);
}
};
const byTier = {
1: ['diedral', 'centreSimilitude', 'nature'],
2: ['angle', 'reflexions', 'imageReflexion', 'nature'],
3: ['composee', 'angle', 'symetrieGlissee', 'coloriages'],
4: ['coloriages', 'composee', 'reflexions', 'symetrieGlissee']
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
'agreg-04': []
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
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
const NOTATIONS = {};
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-04"] = "a050aa";
