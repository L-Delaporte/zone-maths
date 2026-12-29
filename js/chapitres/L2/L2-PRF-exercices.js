// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L1in(x) {
if (!Array.isArray(x)) return String(x);
let [n, d] = x;
if (d < 0) { n = -n; d = -d; }
const g = this.gcd(Math.abs(n), d) || 1;
n /= g; d /= g;
return d === 1 ? String(n) : `${n}/${d}`;
},
_PRF_in(n, d = 1) {
return this._L1in([n, d]);
},
_PRF_sym2() {
for (;;) {
const a = this.randInt(-5, 5), d = this.randInt(-5, 5), b = this.randNonZero(-4, 4);
const disc = (a - d) ** 2 + 4 * b * b;
const s = Math.round(Math.sqrt(disc));
if (s * s !== disc || (a + d + s) % 2 !== 0) continue;
return { a, b, d, l1: (a + d - s) / 2, l2: (a + d + s) / 2 };
}
},
_PRF_qf(a, b, d, c) {
const t = [[a, 'x^2'], [2 * b, 'xy'], [d, 'y^2']];
if (c !== undefined) t.push([c, 'z^2']);
return this.poly(t);
},
_PRF_chi3(M) {
const t = M[0][0] + M[1][1] + M[2][2];
const m2 = (i, j) => M[i][i] * M[j][j] - M[i][j] * M[j][i];
return [t, m2(0, 1) + m2(0, 2) + m2(1, 2), this._L2_det3(M)];
},
generateL2_PRF(tier) {
const fams = {
1: [this._L2PRF_csMax, this._L2PRF_eig2, this._L2PRF_ch2],
2: [this._L2PRF_csMin, this._L2PRF_rayleigh, this._L2PRF_cube, this._L2PRF_dsi0],
3: [this._L2PRF_ch3, this._L2PRF_sig3, this._L2PRF_abel, this._L2PRF_dsiN],
4: [this._L2PRF_pow, this._L2PRF_dsiLap, this._L2PRF_minmax3]
}[tier] || [this._L2PRF_csMax];
return this.randChoice(fams).call(this);
},
_L2PRF_csMax() {
const V2 = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25]];
const V3 = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9]];
const three = Math.random() < 0.5;
const base = this.randChoice(three ? V3 : V2);
const N = base[base.length - 1];
const u = this.shuffleArray(base.slice(0, -1)).map((x) => (Math.random() < 0.5 ? -x : x));
const vars = three ? ['x', 'y', 'z'] : ['x', 'y'];
const r = this.randInt(1, 4);
const sph = this.poly(vars.map((v) => [1, `${v}^2`]));
const sumAbs = u.reduce((s, x) => s + Math.abs(x), 0);
const args = vars.join(', ');
return this._L23_mcq('L2-PRF', 1, 'Cauchy-Schwarz : maximum d\'une forme linéaire sur une sphère euclidienne',
'Appliquer l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
`On munit $\\mathbb{R}^{${vars.length}}$ du produit scalaire canonique. Déterminer le maximum de $f(${args}) = ${this._L23_lin(u, vars)}$ sur ${three ? 'la sphère' : 'le cercle'} d'équation $${sph} = ${r * r}$.`,
`$\\max f = ${N * r}$`,
[[N, 'C\'est la norme du vecteur des coefficients : le rayon intervient aussi dans l\'inégalité de Cauchy-Schwarz.'], [r * sumAbs, 'Chaque terme est majoré séparément, mais ces majorants ne sont pas tous atteints en un même point.'], [N * N * r, 'Le carré de la norme du vecteur des coefficients a été utilisé, au lieu de la norme elle-même.'], [N * r * r, 'Le second membre de l\'équation est le carré du rayon : c\'est le rayon qui intervient.'], [sumAbs, 'C\'est la somme des valeurs absolues des coefficients : il faut utiliser la norme euclidienne de ce vecteur.'], [r * Math.max(...u.map(Math.abs)), 'C\'est la plus grande valeur de $f$ aux points situés sur les axes : un autre point donne davantage.']].map(([x, m]) => [`$\\max f = ${x}$`, m]),
'Écris $f(X) = \\langle u, X \\rangle$ et utilise $|\\langle u, X \\rangle| \\leq \\|u\\| \\, \\|X\\|$.',
'Le cas d\'égalité de Cauchy-Schwarz est atteint pour $X$ colinéaire à $u$ et de même sens.',
`Avec $u = ${this._L23_tup(u)}$, $\\|u\\| = \\sqrt{${u.map((x) => x * x).join(' + ')}} = ${N}$ et $\\|X\\| = ${r}$. Cauchy-Schwarz donne $f(X) \\leq ${N} \\times ${r} = ${N * r}$, avec égalité pour $X = ${this.frac(r, N)} \\, u$, point de la sphère. Donc $\\max f = ${N * r}$.`,
String(N * r), 'Saisir un nombre entier.');
},
_L2PRF_csMin() {
let u;
do { u = [this.randNonZero(-3, 3), this.randNonZero(-3, 3), this.randInt(-3, 3)]; } while (u[2] === 0 && Math.random() < 0.7);
const d = this.randInt(1, 9);
const S = u.reduce((s, x) => s + x * x, 0);
const ans = this.frac(d * d, S);
return this._L23_mcq('L2-PRF', 2, 'Cauchy-Schwarz : distance minimale sous une contrainte linéaire',
'Minimiser une norme sous contrainte par Cauchy-Schwarz',
`Déterminer le minimum de $x^2 + y^2 + z^2$ lorsque $(x, y, z)$ décrit le plan d'équation $${this._L23_lin(u)} = ${d}$.`,
`$\\min = ${ans}$`,
[this.frac(d, S), this.frac(d * d, S * S), this.frac(d, Math.round(Math.sqrt(S)) || 1), this.frac(d * d, u.reduce((s, x) => s + Math.abs(x), 0)), this.frac(S, d * d)].map((x) => `$\\min = ${x}$`),
'Avec $u$ le vecteur des coefficients, la contrainte s\'écrit $\\langle u, X \\rangle = d$ : applique Cauchy-Schwarz.',
'On obtient $d^2 \\leq \\|u\\|^2 \\|X\\|^2$ ; l\'égalité a lieu pour $X$ colinéaire à $u$.',
`Soit $u = ${this._L23_tup(u)}$, $\\|u\\|^2 = ${S}$. Pour $X$ dans le plan, $${d * d} = \\langle u, X \\rangle^2 \\leq ${S} \\, \\|X\\|^2$, donc $\\|X\\|^2 \\geq ${ans}$. Le point $X = ${this.frac(d, S)} \\, u$ est dans le plan et réalise l'égalité : le minimum vaut $${ans}$ (carré de la distance de l'origine au plan).`,
this._PRF_in(d * d, S));
},
_L2PRF_eig2() {
const { a, b, d, l1, l2 } = this._PRF_sym2();
const T = (x, y) => `$(\\lambda_1 ; \\lambda_2) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L2-PRF', 1, 'Théorème spectral : valeurs propres d\'une matrice symétrique 2x2',
'Calculer le spectre réel d\'une matrice symétrique',
`Soit $A = ${this._L2_pm([[a, b], [b, d]])} \\in \\mathcal{S}_2(\\mathbb{R})$. D'après le théorème spectral, $A$ est diagonalisable dans une base orthonormée. Donner ses valeurs propres $\\lambda_1 < \\lambda_2$.`,
T(l1, l2),
[T(Math.min(a, d), Math.max(a, d) + (a === d ? 1 : 0)), T(-l2, -l1), T(l1 - 1, l2 + 1), T(l1 + b, l2 - b), T(a + d, a * d - b * b)],
'Les valeurs propres sont les racines de $\\chi_A(\\lambda) = \\lambda^2 - \\mathrm{Tr}(A)\\lambda + \\det(A)$.',
'Calcule $\\mathrm{Tr}(A)$ et $\\det(A)$, puis résous l\'équation du second degré (son discriminant est positif car $A$ est symétrique réelle).',
`$\\mathrm{Tr}(A) = ${a + d}$ et $\\det(A) = ${a * d - b * b}$, donc $\\chi_A(\\lambda) = ${this.polyX([1, -(a + d), a * d - b * b], '\\lambda')}$, de racines $${l1}$ et $${l2}$. Les sous-espaces propres associés sont deux droites orthogonales.`,
`(${l1};${l2})`, 'Saisir (λ1;λ2) avec λ1 < λ2, par exemple (-1;4).');
},
_L2PRF_rayleigh() {
const { a, b, d, l1, l2 } = this._PRF_sym2();
const isMax = Math.random() < 0.5;
const ans = isMax ? l2 : l1;
const w = isMax ? 'maximum' : 'minimum';
return this._L23_mcq('L2-PRF', 2, 'Théorème spectral : extremum d\'une forme quadratique sur le cercle unité',
'Relier les extremums d\'une forme quadratique sur la sphère aux valeurs propres',
`Déterminer le ${w} de $q(x, y) = ${this._PRF_qf(a, b, d)}$ sur le cercle unité $x^2 + y^2 = 1$.`,
`$\\${isMax ? 'max' : 'min'} q = ${ans}$`,
[[isMax ? l1 : l2, 'C\'est bien une valeur propre de la matrice de $q$, mais elle donne l\'autre extremum de $q$ sur le cercle.'], [isMax ? Math.max(a, d) : Math.min(a, d), 'C\'est la valeur de $q$ en un vecteur de la base canonique : à cause du terme en $xy$, l\'extremum est atteint ailleurs.'], [a + d, 'C\'est la trace de la matrice de $q$, c\'est-à-dire la somme de ses deux valeurs propres.'], [isMax ? l2 + Math.abs(b) : l1 - Math.abs(b), 'Cette valeur n\'est jamais atteinte sur le cercle : elle n\'est pas une valeur propre de la matrice de $q$.'], [-ans, 'Erreur de signe : les valeurs propres sont les racines de $X^2 - \\mathrm{Tr}(A) X + \\det(A)$, où $A$ est la matrice de $q$.']].map(([x, m]) => [`$\\${isMax ? 'max' : 'min'} q = ${x}$`, m]),
'Écris $q(X) = {}^{t}X A X$ avec $A$ symétrique, puis diagonalise $A$ en base orthonormée.',
'Dans une base orthonormée de vecteurs propres, $q = \\lambda_1 X_1^2 + \\lambda_2 X_2^2$ avec $X_1^2 + X_2^2 = 1$.',
`La matrice de $q$ est $A = ${this._L2_pm([[a, b], [b, d]])}$, de valeurs propres $${l1}$ et $${l2}$ ($\\mathrm{Tr} = ${a + d}$, $\\det = ${a * d - b * b}$). En base orthonormée propre, $q = ${this.poly([[l1, 'X_1^2'], [l2, 'X_2^2']])}$ avec $X_1^2 + X_2^2 = 1$ : $q$ varie entre $${l1}$ et $${l2}$, valeurs atteintes en des vecteurs propres unitaires. Le ${w} vaut $${ans}$.`,
String(ans), 'Saisir un nombre entier.');
},
_L2PRF_ch2() {
let M;
do { M = [[this.randInt(-5, 5), this.randNonZero(-5, 5)], [this.randNonZero(-5, 5), this.randInt(-5, 5)]]; } while (M[0][0] + M[1][1] === 0 || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
const t = M[0][0] + M[1][1], d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
const T = (x, y) => `$(\\alpha ; \\beta) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L2-PRF', 1, 'Cayley-Hamilton : relation $A^2 = \\alpha A + \\beta I_2$',
'Appliquer le théorème de Cayley-Hamilton en dimension 2',
`Soit $A = ${this._L2_pm(M)}$. D'après le théorème de Cayley-Hamilton, il existe des réels $\\alpha, \\beta$ tels que $A^2 = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
T(t, -d), [T(t, d), T(-t, d), T(-t, -d), T(d, -t)],
'Le polynôme caractéristique annule la matrice : $\\chi_A(A) = 0$.',
'En dimension 2, $\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$.',
`$\\mathrm{Tr}(A) = ${t}$, $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ et $\\chi_A(A) = 0$ donne $A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$ : $(\\alpha ; \\beta) = ${this._L23_tup([t, -d])}$.`,
`(${t};${-d})`, 'Saisir (α;β), par exemple (3;-2).');
},
_L2PRF_cube() {
let M;
do { M = [[this.randInt(-3, 3), this.randNonZero(-3, 3)], [this.randNonZero(-3, 3), this.randInt(-3, 3)]]; } while (M[0][0] + M[1][1] === 0 || M[0][0] * M[1][1] - M[0][1] * M[1][0] === 0);
const t = M[0][0] + M[1][1], d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
const p = t * t - d, q = -t * d;
const T = (x, y) => `$(p ; q) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L2-PRF', 2, 'Cayley-Hamilton : réduction de $A^3$',
'Exprimer une puissance de $A$ à l\'aide de Cayley-Hamilton',
`Soit $A = ${this._L2_pm(M)}$. Déterminer les réels $p, q$ tels que $A^3 = pA + qI_2$.`,
T(p, q), [T(t * t, q), T(t * t + d, -q), T(t, -d), T(p, -q), T(q, p)],
'Commence par écrire $A^2$ comme combinaison de $A$ et $I_2$ grâce à Cayley-Hamilton.',
'Multiplie ensuite la relation obtenue par $A$ et remplace à nouveau $A^2$.',
`$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, donc $A^2 = ${this.poly([[t, 'A'], [-d, 'I_2']])}$. Alors $A^3 = ${this.poly([[t, 'A^2'], [-d, 'A']])} = ${t === 1 ? '' : t === -1 ? '-' : t}(${this.poly([[t, 'A'], [-d, 'I_2']])}) ${d < 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}A = ${this.poly([[p, 'A'], [q, 'I_2']])}$ : $(p ; q) = ${this._L23_tup([p, q])}$.`,
`(${p};${q})`, 'Saisir (p;q), par exemple (7;-6).');
},
_L2PRF_dsiF(tier) {
const k = this.randInt(0, 4);
const a = this.randNonZero(tier === 2 ? -5 : -3, tier === 2 ? 5 : 3);
const n = tier === 2 ? 1 : this.randInt(2, 3);
const tk = this.pow('t', k);
const F = `\\int_0^1 ${tk === '1' ? '' : tk + ' '}e^{${this.coefStr(a, 'xt')}} \\, dt`;
const ansN = a ** n, ansD = k + n + 1;
const der = n === 1 ? "F'(0)" : n === 2 ? "F''(0)" : 'F^{(3)}(0)';
const fact = n === 3 ? 6 : n;
const lab = (x) => `$${der} = ${x}$`;
return this._L23_mcq('L2-PRF', tier, n === 1 ? 'Dérivation sous le signe intégrale' : 'Dérivées successives sous le signe intégrale',
'Justifier et appliquer la dérivation sous le signe intégrale',
`On pose, pour $x \\in \\mathbb{R}$, $F(x) = ${F}$. Après avoir justifié que $F$ est de classe $\\mathcal{C}^{${n === 1 ? 1 : '\\infty'}}$, calculer $${der}$.`,
lab(this.frac(ansN, ansD)),
[[this.frac(ansN, k + n), n === 1 ? 'Deux points à contrôler : la dérivation par rapport à $x$ fait sortir un facteur $t$, et une primitive de $t^m$ est $\\frac{t^{m+1}}{m+1}$.' : 'La fonction à intégrer est juste. Contrôler la primitive : celle de $t^m$ est $\\frac{t^{m+1}}{m+1}$.'], [this.frac(ansN, k + 1), `Dériver $e^{${this.coefStr(a, 'xt')}}$ par rapport à $x$ fait aussi sortir un facteur $t$ : il change l'exposant à intégrer.`], [this.frac(1, ansD), `Dériver $e^{${this.coefStr(a, 'xt')}}$ par rapport à $x$ fait sortir $${this.coefStr(a, 't')}$, et pas seulement $t$.`], [this.frac(fact * ansN, ansD), 'Aucune factorielle n\'apparaît ici : elle interviendrait dans un développement en série, pas dans les dérivées successives.'], [this.frac(a ** (n - 1) || 1, ansD), `Une dérivation a été oubliée dans la puissance du coefficient : chaque dérivation par rapport à $x$ fait sortir $${this.coefStr(a, 't')}$.`], [this.frac(-ansN, ansD), 'La valeur est bonne au signe près : reprendre le facteur que chaque dérivation par rapport à $x$ fait sortir.']].map(([x, m]) => [lab(x), m]),
'Sur $[-M ; M]$, la dérivée partielle par rapport à $x$ est dominée par une constante (intégrable sur $[0 ; 1]$).',
`Dérive sous l'intégrale${n === 1 ? '' : ` $${n}$ fois`} : chaque dérivation en $x$ fait apparaître un facteur $${this.coefStr(a, 't')}$.`,
`Pour $|x| \\leq M$ et $t \\in [0 ; 1]$, $\\left|\\frac{\\partial^{j}}{\\partial x^{j}} \\left(${tk === '1' ? '' : tk}e^{${this.coefStr(a, 'xt')}}\\right)\\right| \\leq ${Math.abs(a) === 1 ? '' : Math.abs(a) + '^j '}e^{${Math.abs(a) === 1 ? '' : Math.abs(a)}M}$ : la domination est uniforme, donc on peut dériver sous l'intégrale. $${der} = \\int_0^1 ${a ** n === 1 ? '' : a ** n === -1 ? '-' : a ** n + ' '}${this.pow('t', k + n)} \\, dt = ${this.frac(ansN, ansD)}$.`,
this._PRF_in(ansN, ansD));
},
_L2PRF_dsi0() { return this._L2PRF_dsiF(2); },
_L2PRF_dsiN() { return this._L2PRF_dsiF(3); },
_L2PRF_ch3() {
let M;
do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-2, 3))); } while (M.flat().filter((x) => x === 0).length > 4 || this._L2_det3(M) === 0);
const [t, s, D] = this._PRF_chi3(M);
const T = (x, y, z) => `$(a ; b ; c) = ${this._L23_tup([x, y, z])}$`;
return this._L23_mcq('L2-PRF', 3, 'Cayley-Hamilton en dimension 3',
'Calculer le polynôme caractéristique d\'une matrice 3x3 et l\'utiliser comme annulateur',
`Soit $A = ${this._L2_pm(M)}$. D'après le théorème de Cayley-Hamilton, $A^3 = aA^2 + bA + cI_3$ pour des réels $a, b, c$. Donner $(a ; b ; c)$.`,
T(t, -s, D), [T(t, s, D), T(t, -s, -D), T(-t, s, -D), T(t, s, -D), T(D, -s, t)],
'$\\chi_A(X) = X^3 - \\mathrm{Tr}(A) X^2 + s_2 X - \\det(A)$, où $s_2$ est la somme des trois mineurs principaux d\'ordre 2.',
'Calcule séparément $\\mathrm{Tr}(A)$, $s_2$ et $\\det(A)$, puis écris $\\chi_A(A) = 0$.',
`$\\mathrm{Tr}(A) = ${t}$, $s_2 = ${s}$ et $\\det(A) = ${D}$, donc $\\chi_A(X) = ${this.polyX([1, -t, s, -D], 'X')}$. Le théorème de Cayley-Hamilton donne $A^3 = ${this.poly([[t, 'A^2'], [-s, 'A'], [D, 'I_3']])}$ : $(a ; b ; c) = ${this._L23_tup([t, -s, D])}$.`,
`(${t};${-s};${D})`, 'Saisir (a;b;c), par exemple (2;-1;3).');
},
_L2PRF_sig3() {
let a, b, d, c;
do { a = this.randInt(-4, 4); b = this.randNonZero(-3, 3); d = this.randInt(-4, 4); c = this.randNonZero(-4, 4); } while (a === 0 && d === 0);
const det = a * d - b * b, tr = a + d;
let p = 0, n = 0;
if (det > 0) { if (tr > 0) p += 2; else n += 2; } else if (det < 0) { p++; n++; } else if (tr > 0) p++; else n++;
if (c > 0) p++; else n++;
const pairs = [];
for (let i = 0; i <= 3; i++) for (let j = 0; i + j <= 3; j++) if (i !== p || j !== n) pairs.push([i, j]);
const T = (x, y) => `$(s ; t) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L2-PRF', 3, 'Théorème spectral : signature d\'une forme quadratique',
'Lire la signature sur le signe des valeurs propres',
`Déterminer la signature $(s ; t)$ de la forme quadratique $q(x, y, z) = ${this._PRF_qf(a, b, d, c)}$ sur $\\mathbb{R}^3$ ($s$ : nombre de valeurs propres strictement positives de sa matrice, $t$ : nombre de valeurs propres strictement négatives).`,
T(p, n), this.shuffleArray(pairs).slice(0, 5).map(([x, y]) => T(x, y)),
'Dans une base orthonormée de vecteurs propres de la matrice symétrique de $q$, $q = \\lambda_1 X_1^2 + \\lambda_2 X_2^2 + \\lambda_3 X_3^2$.',
'La matrice est diagonale par blocs : étudie le bloc en $(x, y)$ par le signe de son déterminant et de sa trace.',
`La matrice de $q$ est $${this._L2_pm([[a, b, 0], [b, d, 0], [0, 0, c]])}$. Le bloc $${this._L2_pm([[a, b], [b, d]])}$ a pour déterminant $${det}$ (produit des deux valeurs propres) et pour trace $${tr}$ (leur somme) ; la troisième valeur propre est $${c}$. D'où $(s ; t) = ${this._L23_tup([p, n])}$.`,
`(${p};${n})`, 'Saisir (s;t), par exemple (2;1).');
},
_L2PRF_abel() {
const k = this.randChoice([2, 3]);
const m = k === 2 ? this.randInt(2, 6) : this.randInt(2, 4);
const c = m ** k, j = this.randInt(0, 2);
const num = j === 0 ? '' : j === 1 ? 'n ' : 'n^2 ';
return this._L23_mcq('L2-PRF', 3, 'Lemme d\'Abel : rayon d\'une série lacunaire',
'Déterminer un rayon de convergence par le lemme d\'Abel',
`Déterminer le rayon de convergence $R$ de la série entière $\\displaystyle\\sum_{n \\geq 1} \\frac{${num}z^{${k}n}}{${c}^n}$.`,
`$R = ${m}$`,
[c, this.frac(1, m), this.frac(1, c), k * m, m * m === c ? m + 1 : m * m].map((x) => `$R = ${x}$`),
'Lemme d\'Abel : si la suite $(a_n r^n)$ est bornée, la série $\\sum a_n z^n$ converge absolument pour $|z| < r$.',
`Étudie, pour $z$ fixé, la suite $\\left(\\frac{|z|^{${k}}}{${c}}\\right)^n$ : est-elle bornée ?`,
`Pour $|z|^{${k}} < ${c}$, le terme général vaut $${j ? num : ''}q^n$ avec $q = \\frac{|z|^{${k}}}{${c}} < 1$ : la série converge absolument. Pour $|z|^{${k}} > ${c}$, le terme général ne tend pas vers $0$. Le rayon vérifie donc $R^{${k}} = ${c}$, soit $R = ${m}$.`,
String(m), 'Saisir un nombre entier.');
},
_L2PRF_pow() {
let l, u, P, A;
do {
l = this.randInt(-3, 3); u = this.randInt(-3, 3);
const p = this.randInt(-2, 2), q = this.randInt(-2, 2);
P = [[1 + p * q, p], [q, 1]];
const Pi = [[1, -p], [-q, 1 + p * q]];
const PD = [[P[0][0] * l, P[0][1] * u], [P[1][0] * l, P[1][1] * u]];
A = [[PD[0][0] * Pi[0][0] + PD[0][1] * Pi[1][0], PD[0][0] * Pi[0][1] + PD[0][1] * Pi[1][1]], [PD[1][0] * Pi[0][0] + PD[1][1] * Pi[1][0], PD[1][0] * Pi[0][1] + PD[1][1] * Pi[1][1]]];
} while (l >= u || l === 0 || u === 0 || A[0][1] === 0 || A[1][0] === 0 || A.flat().some((x) => Math.abs(x) > 9));
const n = this.randInt(4, 6);
const al = (u ** n - l ** n) / (u - l), be = (u * l ** n - l * u ** n) / (u - l);
const T = (x, y) => `$(\\alpha ; \\beta) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L2-PRF', 4, 'Cayley-Hamilton : puissance $n$-ième d\'une matrice 2x2',
'Calculer $A^n$ par division euclidienne de $X^n$ par $\\chi_A$',
`Soit $A = ${this._L2_pm(A)}$. On écrit $A^{${n}} = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
T(al, be), [T(be, al), T(al, -be), T(u ** n + l ** n, be), T(al, l * u ** n - u * l ** n), T(u ** n - l ** n, be)],
`Divise $X^{${n}}$ par $\\chi_A$ : le reste $\\alpha X + \\beta$ donne $A^{${n}}$ puisque $\\chi_A(A) = 0$.`,
'Évalue l\'égalité $X^n = Q(X) \\chi_A(X) + \\alpha X + \\beta$ en les deux racines (distinctes) de $\\chi_A$.',
`$\\chi_A(X) = ${this.polyX([1, -(l + u), l * u], 'X')} = (X ${l < 0 ? '+' : '-'} ${Math.abs(l)})(X ${u < 0 ? '+' : '-'} ${Math.abs(u)})$. En évaluant en $${l}$ et $${u}$ : $${this.coefStr(l, '\\alpha')} + \\beta = ${l ** n}$ et $${this.coefStr(u, '\\alpha')} + \\beta = ${u ** n}$, d'où $\\alpha = ${al}$ et $\\beta = ${be}$. Cayley-Hamilton donne $A^{${n}} = ${this.poly([[al, 'A'], [be, 'I_2']])}$.`,
`(${al};${be})`, 'Saisir (α;β), par exemple (31;-30).');
},
_L2PRF_dsiLap() {
const k = this.randInt(0, 3), x0 = this.randInt(1, 4);
const fa = [1, 1, 2, 6, 24, 120];
const tk = this.pow('t', k);
const ans = this.frac(-fa[k + 1], x0 ** (k + 2));
const lab = (x) => `$F'(${x0}) = ${x}$`;
return this._L23_mcq('L2-PRF', 4, 'Dérivation sous l\'intégrale sur un intervalle non borné',
'Dominer localement pour dériver une intégrale à paramètre',
`Pour $x > 0$, on pose $F(x) = \\int_0^{+\\infty} ${tk === '1' ? '' : tk + ' '}e^{-xt} \\, dt$. Justifier que $F$ est dérivable sur $]0 ; +\\infty[$ et calculer $F'(${x0})$.`,
lab(ans),
[this.frac(fa[k + 1], x0 ** (k + 2)), this.frac(-fa[k], x0 ** (k + 1)), this.frac(-fa[k + 1], x0 ** (k + 1)), this.frac(-fa[k], x0 ** (k + 2)), this.frac(-fa[k + 1] * (k + 2), x0 ** (k + 3))].map(lab),
'La domination doit être locale : on se place sur $[a ; +\\infty[$ avec $a > 0$.',
`Pour $x \\geq a$, $\\left|\\frac{\\partial}{\\partial x} ${tk === '1' ? '' : tk}e^{-xt}\\right| \\leq ${this.pow('t', k + 1)} e^{-at}$, intégrable sur $[0 ; +\\infty[$.`,
`La domination sur tout $[a ; +\\infty[$ ($a > 0$) permet de dériver sous l'intégrale : $F'(x) = -\\int_0^{+\\infty} ${this.pow('t', k + 1)} e^{-xt} \\, dt = -\\frac{${fa[k + 1]}}{x^{${k + 2}}}$ (intégrations par parties successives, ou $\\int_0^{+\\infty} t^m e^{-xt} \\, dt = \\frac{m!}{x^{m+1}}$). Donc $F'(${x0}) = ${ans}$.`,
this._PRF_in(-fa[k + 1], x0 ** (k + 2)));
},
_L2PRF_minmax3() {
const { a, b, d, l1, l2 } = this._PRF_sym2();
let c;
do { c = this.randInt(-6, 6); } while (c === l1 || c === l2);
const lo = Math.min(l1, c), hi = Math.max(l2, c);
const T = (x, y) => `$(m ; M) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L2-PRF', 4, 'Théorème spectral : bornes d\'une forme quadratique sur la sphère unité',
'Encadrer une forme quadratique par ses valeurs propres extrêmes',
`Soit $q(x, y, z) = ${this._PRF_qf(a, b, d, c)}$. Déterminer le minimum $m$ et le maximum $M$ de $q$ sur la sphère unité $x^2 + y^2 + z^2 = 1$.`,
T(lo, hi), [T(Math.min(a, d, c), Math.max(a, d, c)), T(l1, l2), T(Math.min(l1, c), l2), T(l1, Math.max(l2, c)), T(-hi, -lo), T(lo - Math.abs(b), hi + Math.abs(b))].filter((x) => x !== T(lo, hi)),
'Sur la sphère unité, une forme quadratique est comprise entre la plus petite et la plus grande valeur propre de sa matrice.',
'La matrice est diagonale par blocs : cherche les valeurs propres du bloc en $(x, y)$ puis ajoute le coefficient de $z^2$.',
`La matrice de $q$ est $${this._L2_pm([[a, b, 0], [b, d, 0], [0, 0, c]])}$. Le bloc $2 \\times 2$ a pour trace $${a + d}$ et déterminant $${a * d - b * b}$, donc pour valeurs propres $${l1}$ et $${l2}$ ; la troisième est $${c}$. En base orthonormée propre, $q = \\sum \\lambda_i X_i^2$ avec $\\sum X_i^2 = 1$ : $m = ${lo}$ et $M = ${hi}$, atteints en des vecteurs propres unitaires.`,
`(${lo};${hi})`, 'Saisir (m;M), par exemple (-2;5).');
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
const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const rep = (l) => `(${l.join(';')})`;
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
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const grand = (A) => Math.max(...A.flat().map(Math.abs));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const nom = (P, v, s, c) => { const n = Math.hypot(v[0], v[1]); return T(P.X(v[0]) + 13 * v[0] / n, P.Y(v[1]) - 13 * v[1] / n + 5, s, { c, s: 14 }); };
const plus = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}` : '');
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
const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
const PREUVES = {
cs: { nom: 'inégalité de Cauchy-Schwarz', th: r`Soit $x$ et $y$ deux vecteurs d'un espace préhilbertien réel, avec $x \neq 0_E$. On veut démontrer que $|\langle x, y \rangle| \le \|x\|\,\|y\|$.`, e: [
r`Pour $t \in \mathbb{R}$, on pose $P(t) = \|tx + y\|^2$.`,
r`On développe ce carré par bilinéarité et symétrie : $P(t) = \|x\|^2t^2 + 2\langle x, y \rangle t + \|y\|^2$.`,
r`Comme $\|x\|^2 \neq 0$, cette expression développée est un trinôme du second degré en $t$.`,
r`Ce trinôme est le carré d'une norme : il est positif ou nul pour tout $t$.`,
r`Un trinôme qui ne change pas de signe a un discriminant négatif ou nul : $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$.`,
r`On simplifie par $4$ et on prend la racine carrée : $|\langle x, y \rangle| \le \|x\|\,\|y\|$.`
], r: r`L'idée à retenir : une expression en $t$ toujours positive donne une inégalité grâce à son discriminant.` },
proj: { nom: 'le projeté est le point le plus proche', th: r`Soit $p(x)$ le projeté orthogonal de $x$ sur un sous-espace $F$ de dimension finie, et $y \in F$. On veut démontrer que $\|x - y\| \ge \|x - p(x)\|$.`, e: [
r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z \in F^{\perp}$.`,
r`On fait apparaître ce vecteur $z$ : $x - y = z + (p(x) - y)$.`,
r`Le second vecteur de cette somme est dans $F$, car $p(x)$ et $y$ y sont. Il est donc orthogonal à $z$.`,
r`On applique le théorème de Pythagore à ces deux vecteurs orthogonaux : $\|x - y\|^2 = \|z\|^2 + \|p(x) - y\|^2$.`,
r`Dans cette égalité, le dernier terme est positif : $\|x - y\|^2 \ge \|z\|^2 = \|x - p(x)\|^2$, d'où le résultat.`
], r: r`Il y a égalité seulement si $y = p(x)$ : le point le plus proche est unique.` },
reel: { nom: 'une matrice symétrique réelle a des valeurs propres réelles', th: r`Soit $A$ une matrice symétrique réelle, $\lambda \in \mathbb{C}$ et $X \in \mathbb{C}^n$ non nul tels que $AX = \lambda X$. On veut démontrer que $\lambda$ est réel, en calculant de deux façons $s = \,{}^t\overline{X}AX$.`, e: [
r`On remplace d'abord $AX$ par $\lambda X$ dans $s$ : $s = \lambda\,{}^t\overline{X}X$.`,
r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $A$ est réelle, $A\overline{X} = \overline{\lambda}\,\overline{X}$.`,
r`On transpose l'égalité conjuguée. Comme $A$ est symétrique, $\,{}^t\overline{X}A = \overline{\lambda}\,{}^t\overline{X}$.`,
r`On multiplie cette égalité transposée à droite par $X$ : $s = \overline{\lambda}\,{}^t\overline{X}X$.`,
r`On compare les deux expressions de $s$ : $(\lambda - \overline{\lambda})\,{}^t\overline{X}X = 0$.`,
r`Comme $X \neq 0$, le facteur $\,{}^t\overline{X}X = \sum |x_i|^2$ est strictement positif : $\lambda = \overline{\lambda}$, donc $\lambda$ est réel.`
], r: r`Les deux hypothèses « réelle » et « symétrique » servent chacune à une étape précise.` },
rec: { nom: 'hérédité dans le théorème spectral', th: r`Soit $u$ un endomorphisme symétrique d'un espace euclidien $E$ de dimension $n \ge 2$. On suppose le théorème spectral vrai en dimension $n - 1$, et on admet que $u$ a une valeur propre réelle. On veut démontrer que $E$ a une base orthonormée de vecteurs propres de $u$.`, e: [
r`Soit $\lambda_1$ une valeur propre réelle de $u$ et $e_1$ un vecteur propre associé, de norme $1$.`,
r`On note $H$ l'orthogonal de ce vecteur $e_1$ : c'est un sous-espace de dimension $n - 1$.`,
r`$H$ est stable par $u$. En effet, si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle = \lambda_1\langle y, e_1 \rangle = 0$.`,
r`Grâce à cette stabilité, $u$ induit sur $H$ un endomorphisme symétrique. Le résultat en dimension $n - 1$ donne une base orthonormée $(e_2, \dots, e_n)$ de $H$, formée de vecteurs propres.`,
r`On ajoute $e_1$, de norme $1$ et orthogonal à $H$, à la base de $H$ obtenue : on a une base orthonormée de $E$ formée de vecteurs propres.`
], r: r`Un vecteur propre, un orthogonal stable, une dimension de moins : ce plan de récurrence sert dans beaucoup de démonstrations.` },
noy: { nom: 'lemme des noyaux', th: r`Soit $P$ et $Q$ deux polynômes premiers entre eux et $x \in E$ tel que $(PQ)(u)(x) = 0_E$. On veut démontrer que $x$ est la somme d'un vecteur de $\text{Ker}\,Q(u)$ et d'un vecteur de $\text{Ker}\,P(u)$.`, e: [
r`$P$ et $Q$ sont premiers entre eux : il existe des polynômes $U$ et $V$ tels que $UP + VQ = 1$.`,
r`On remplace $X$ par $u$ dans cette relation, puis on applique le résultat à $x$ : $x = (UP)(u)(x) + (VQ)(u)(x)$.`,
r`On note $z$ et $y$ les deux termes de cette somme, dans cet ordre : $x = z + y$.`,
r`Les polynômes en $u$ commutent, donc $Q(u)(z) = U(u)\big((PQ)(u)(x)\big) = 0_E$. De même, $P(u)(y) = 0_E$.`,
r`Ces deux égalités signifient que $z \in \text{Ker}\,Q(u)$ et $y \in \text{Ker}\,P(u)$ : c'est la décomposition cherchée.`
], r: r`La relation de Bézout fournit une formule explicite pour les deux morceaux de $x$.` },
ch: { nom: 'théorème de Cayley-Hamilton', th: r`Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $\chi_A = a_0 + a_1X + \dots + a_nX^n$. On veut démontrer que $\chi_A(A) = 0$.`, e: [
r`On note $B(X)$ la transposée de la comatrice de $XI_n - A$. La formule de la comatrice donne $(XI_n - A)B(X) = \chi_A(X)\,I_n$.`,
r`Les coefficients de $B(X)$ sont, au signe près, des déterminants de taille $n - 1$. On peut donc écrire $B(X) = B_0 + XB_1 + \dots + X^{n-1}B_{n-1}$, avec des matrices $B_k$ constantes.`,
r`On reporte cette écriture de $B(X)$ dans la formule de la comatrice et on identifie les coefficients de $X^k$ : $B_{k-1} - AB_k = a_kI_n$ (avec $B_{-1} = B_n = 0$).`,
r`On multiplie à gauche chacune des relations obtenues par $A^k$ : $A^kB_{k-1} - A^{k+1}B_k = a_kA^k$.`,
r`On additionne ces nouvelles égalités pour $k$ de $0$ à $n$. À gauche, la somme est télescopique et vaut $0$. À droite, on reconnaît $\chi_A(A)$.`
], r: r`On ne remplace jamais $X$ par $A$ dans un déterminant : on travaille avec les coefficients.` },
abel: { nom: 'lemme d\'Abel', th: r`Soit $z_0 \neq 0$ tel que la suite $(a_nz_0^n)$ soit bornée, et $z$ tel que $|z| < |z_0|$. On veut démontrer que $\sum a_nz^n$ converge absolument.`, e: [
r`La suite $(a_nz_0^n)$ est bornée : il existe $M$ tel que $|a_nz_0^n| \le M$ pour tout $n$.`,
r`Pour utiliser ce majorant $M$, on pose $q = \dfrac{|z|}{|z_0|}$ et on écrit $|a_nz^n| = |a_nz_0^n|\,q^n$.`,
r`Dans ce produit, on majore le premier facteur : $|a_nz^n| \le Mq^n$.`,
r`Comme $|z| < |z_0|$, on a $0 \le q < 1$ : la série géométrique $\sum Mq^n$, qui sert de majorant, converge.`,
r`Par comparaison avec cette série géométrique convergente, $\sum |a_nz^n|$ converge.`
], r: r`S'éloigner un peu du bord fait gagner un facteur $q^n$ : c'est ce qui permet de comparer à une série géométrique.` },
der: { nom: 'dérivation sous le signe intégrale', th: r`Soit $F(x) = \displaystyle\int_I f(x, t)\,dt$. On suppose les intégrales bien définies, $\dfrac{\partial f}{\partial x}$ continue, et $\left|\dfrac{\partial f}{\partial x}(x, t)\right| \le \psi(t)$ pour tous $x$ et $t$, avec $\psi$ intégrable sur $I$. On veut démontrer que $F$ est dérivable en $x$.`, e: [
r`Soit $(x_n)$ une suite qui tend vers $x$, avec $x_n \neq x$. On pose $g_n(t) = \dfrac{f(x_n, t) - f(x, t)}{x_n - x}$.`,
r`Par linéarité de l'intégrale, le taux d'accroissement de $F$ s'écrit avec ces fonctions $g_n$ : $\dfrac{F(x_n) - F(x)}{x_n - x} = \displaystyle\int_I g_n(t)\,dt$.`,
r`On veut passer à la limite dans cette dernière intégrale. D'abord, pour $t$ fixé, $g_n(t) \to \dfrac{\partial f}{\partial x}(x, t)$ par définition de la dérivée partielle.`,
r`En plus de cette convergence simple, il faut une domination. L'inégalité des accroissements finis, avec $\left|\dfrac{\partial f}{\partial x}\right| \le \psi$, donne $|g_n(t)| \le \psi(t)$.`,
r`La fonction $\psi$ qui domine les $g_n$ est intégrable : le théorème de convergence dominée donne $\displaystyle\int_I g_n(t)\,dt \to \int_I \dfrac{\partial f}{\partial x}(x, t)\,dt$.`,
r`Cette limite est la même pour toute suite $(x_n)$ : $F$ est dérivable en $x$, et cette limite est $F'(x)$.`
], r: r`Taux d'accroissement, convergence simple, domination, conclusion : c'est le plan type d'une preuve par convergence dominée.` }
};
const numerote = (l) => l.map((x, i) => `**Étape ${i + 1}** : ${x}`).join('\n\n');
const ordrePrf = () => { const p = PREUVES[pick(['cs', 'proj', 'reel', 'rec', 'noy', 'ch', 'abel', 'der'])]; return preuve(p.nom, p.th, p.e, p.r); };
const HYP_PRF = [
['cs', r`$x \neq 0_E$`, 3, r`Sans elle, le coefficient de $t^2$ serait nul : il n'y aurait pas de trinôme du second degré, donc pas de discriminant. C'est pour cela que le cas $x = 0_E$ se traite à part.`],
['cs', r`le produit scalaire est symétrique`, 2, r`On réunit $\langle tx, y \rangle$ et $\langle y, tx \rangle$ en un seul terme $2\langle x, y \rangle t$.`],
['cs', r`le produit scalaire est positif : $\langle a, a \rangle \ge 0$ pour tout vecteur $a$`, 4, r`Elle donne $P(t) \ge 0$ pour tout $t$, avec $a = tx + y$.`],
['proj', r`$y$ appartient à $F$`, 3, r`Il faut que $p(x) - y$ soit dans $F$ pour qu'il soit orthogonal à $z$.`],
['proj', r`la projection est **orthogonale**`, 1, r`C'est la définition du projeté orthogonal qui donne $x - p(x) \in F^{\perp}$.`],
['reel', r`$A$ est à coefficients **réels**`, 2, r`En conjuguant $AX = \lambda X$, on obtient $\overline{A}\,\overline{X} = \overline{\lambda}\,\overline{X}$. Il faut $\overline{A} = A$ pour retrouver $A$.`],
['reel', r`$A$ est **symétrique**`, 3, r`En transposant, on obtient $\,{}^t\overline{X}\,{}^tA$. Il faut $\,{}^tA = A$ pour retrouver $A$.`],
['reel', r`le vecteur $X$ n'est pas nul`, 6, r`Elle permet de diviser par $\sum |x_i|^2$, qui est alors strictement positif.`],
['rec', r`le théorème est vrai en dimension $n - 1$ (hypothèse de récurrence)`, 4, r`On l'applique à $H$, qui est de dimension $n - 1$.`],
['rec', r`$u$ est symétrique (première utilisation, l'existence d'une valeur propre réelle étant admise)`, 3, r`Elle permet d'écrire $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle$.`],
['noy', r`$P$ et $Q$ sont premiers entre eux`, 1, r`C'est elle qui donne la relation de Bézout. Tout le reste en découle.`],
['noy', r`$(PQ)(u)(x) = 0_E$`, 4, r`Elle annule $U(u)\big((PQ)(u)(x)\big)$, donc $Q(u)(z)$. La décomposition de l'étape $2$, elle, est vraie pour tout $x$.`],
['abel', r`la suite $(a_nz_0^n)$ est bornée`, 1, r`Elle fournit le majorant $M$. On n'a pas besoin de savoir que la série converge en $z_0$.`],
['abel', r`$|z| < |z_0|$, avec une inégalité **stricte**`, 4, r`Elle donne $q < 1$. Si $q = 1$, la série $\sum Mq^n$ diverge dès que $M \neq 0$.`],
['der', r`la dérivée partielle est dominée par $\psi$`, 4, r`Avec l'inégalité des accroissements finis, elle donne la domination des taux d'accroissement.`],
['der', r`$\psi$ est **intégrable** sur $I$`, 5, r`C'est l'hypothèse du théorème de convergence dominée. Une majoration par une fonction non intégrable ne suffirait pas.`]
];
const hypothesePrf = () => {
const [id, h, n, p] = pick(HYP_PRF), P = PREUVES[id];
return exo({
title: 'Où sert l\'hypothèse ?', skill: 'Repérer l\'étape qui utilise une hypothèse',
statement: `${P.th}\n\n${numerote(P.e)}\n\n**À quelle étape utilise-t-on l'hypothèse suivante :** ${h} ?\n\n*Écrire seulement le numéro de l'étape.*`,
answer: String(n), placeholder: 'Un numéro',
hint1: 'Imagine que cette hypothèse est fausse : quelle phrase ne pourrais-tu plus écrire ?', hint2: 'Cherche l\'étape dont la justification disparaît la première, et non celles qui reprennent seulement son résultat.',
solution: `L'hypothèse sert à l'étape $${n}$ :\n\n« ${P.e[n - 1]} »\n\n${p}`
});
};
const PHRASES = [
['cs', 5, [r`Un trinôme qui ne change pas de signe a un discriminant positif ou nul : $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \ge 0$.`, r`Un trinôme positif a deux racines réelles distinctes, donc $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 > 0$.`, r`Un trinôme positif a un discriminant nul : $4\langle x, y \rangle^2 = 4\|x\|^2\|y\|^2$.`], r`Si le discriminant était strictement positif, le trinôme aurait deux racines et prendrait des valeurs négatives entre elles. Il peut être nul, mais ce n'est pas toujours le cas.`,
[r`Prends $t^2 + 1$ : il est toujours positif, et son discriminant vaut $-4$. Quel est donc le signe à écrire ?`,
r`Un trinôme qui a deux racines distinctes change de signe entre elles : ce n'est pas le cas de $P$.`,
r`Le discriminant peut être nul, mais il ne l'est pas toujours : $t^2 + 1$ est positif et son discriminant vaut $-4$.`]],
['cs', 3, [r`Comme $\|y\|^2 \neq 0$, cette expression développée est un trinôme du second degré en $t$.`, r`Comme $\langle x, y \rangle \neq 0$, cette expression développée est un trinôme du second degré en $t$.`, r`Pour tout vecteur $x$, cette expression développée est un trinôme du second degré en $t$.`], r`Le coefficient de $t^2$ est $\|x\|^2$ : c'est lui qui doit être non nul, et il l'est car $x \neq 0_E$.`,
[r`Quel est le coefficient de $t^2$ dans l'expression développée ? Ce n'est pas $\|y\|^2$.`,
r`$\langle x, y \rangle$ est dans le coefficient de $t$, pas dans celui de $t^2$ : ce n'est pas lui qui donne le degré.`,
r`Pour $x = 0_E$, le terme en $t^2$ disparaît : il faut une hypothèse sur $x$.`]],
['proj', 3, [r`Le second vecteur de cette somme est dans $F^{\perp}$, car $p(x)$ et $y$ y sont. Il est donc orthogonal à $z$.`, r`Le second vecteur de cette somme est nul, car $p(x)$ et $y$ sont dans $F$. Il est donc orthogonal à $z$.`, r`Le second vecteur de cette somme est colinéaire à $z$, car $p(x)$ et $y$ sont dans $F$.`], r`$F$ est un sous-espace : la différence de deux de ses vecteurs est dans $F$. Et $z \in F^{\perp}$.`,
[r`$p(x)$ et $y$ sont deux vecteurs de $F$, pas de $F^{\perp}$. Où est alors leur différence ?`,
r`Deux vecteurs de $F$ ne sont pas toujours égaux : $p(x) - y$ n'est nul que si $y = p(x)$.`,
r`Si ce vecteur était colinéaire à $z$, il ne lui serait pas orthogonal en général. Or l'étape suivante utilise le théorème de Pythagore.`]],
['proj', 1, [r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z \in F$.`, r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z$ est de norme $1$.`, r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z$ est colinéaire à $p(x)$.`], r`$p(x)$ est dans $F$, et c'est la différence $x - p(x)$ qui est orthogonale à $F$.`,
[r`C'est $p(x)$ qui est dans $F$. La différence $x - p(x)$ est nulle ou en dehors de $F$.`,
r`Rien n'impose la longueur de $x - p(x)$ : elle est égale à la distance de $x$ à $F$.`,
r`Fais un dessin dans le plan, avec une droite $F$ : quelle est la direction de $x - p(x)$ par rapport à $p(x)$ ?`]],
['reel', 2, [r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $A$ est réelle, $A\overline{X} = \lambda\overline{X}$.`, r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $A$ est réelle, $AX = \overline{\lambda}X$.`, r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $X$ est réel, $AX = \overline{\lambda}X$.`], r`On conjugue chaque facteur : $\overline{A} = A$, mais $X$ et $\lambda$ sont complexes et deviennent $\overline{X}$ et $\overline{\lambda}$.`,
[r`On conjugue tous les facteurs : que devient $\lambda$, qui est un nombre complexe ?`,
r`On conjugue tous les facteurs : que devient $X$, dont les coordonnées sont complexes ?`,
r`$X$ est un vecteur de $\mathbb{C}^n$ : l'énoncé ne dit pas que ses coordonnées sont réelles.`]],
['reel', 6, [r`Comme $X \neq 0$, le facteur $\,{}^t\overline{X}X = \sum x_i^2$ est non nul : $\lambda = \overline{\lambda}$, donc $\lambda$ est réel.`, r`Comme $X \neq 0$, le facteur $\,{}^t\overline{X}X = \sum |x_i|^2$ est strictement positif : $\lambda = 0$, donc $\lambda$ est réel.`, r`Comme $\lambda \neq \overline{\lambda}$, le facteur $\,{}^t\overline{X}X$ est nul : $X = 0$, donc $\lambda$ est réel.`], r`Avec des modules, la somme est strictement positive. La somme des $x_i^2$, sans modules, peut être nulle : c'est le cas pour $X = (1, i)$.`,
[r`Une somme de carrés de nombres complexes peut être nulle : c'est le cas pour $X = (1, i)$.`,
r`Le facteur non nul est $\,{}^t\overline{X}X$. L'égalité $(\lambda - \overline{\lambda})\,{}^t\overline{X}X = 0$ ne dit pas que $\lambda$ est nul.`,
r`Cette phrase contredit l'énoncé : $X$ n'est pas nul. Lequel des deux facteurs du produit est donc nul ?`]],
['rec', 3, [r`$H$ est stable par $u$. En effet, si $y \in H$, alors $u(y) = \lambda_1y$.`, r`$H$ est stable par $u$, car tout sous-espace de dimension $n - 1$ est stable par $u$.`, r`$H$ est stable par $u$. En effet, si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle u(y), u(e_1) \rangle = \langle y, e_1 \rangle = 0$.`], r`On utilise que $u$ est symétrique, puis que $e_1$ est propre. Rien ne dit que $y$ est propre, ni que $u$ conserve le produit scalaire.`,
[r`$y$ est un vecteur quelconque de $H$ : rien ne dit qu'il est un vecteur propre.`,
r`C'est faux dès le plan : si $u$ a pour matrice $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, la droite dirigée par $(1, 1)$ n'est pas stable, car $u(1, 1) = (1, 2)$.`,
r`$\langle u(y), u(e_1) \rangle = \langle y, e_1 \rangle$ est vrai pour une isométrie. Ici, $u$ est symétrique : quelle égalité a-t-on ?`]],
['rec', 2, [r`On note $H$ l'orthogonal de ce vecteur $e_1$ : c'est un sous-espace de dimension $1$.`, r`On note $H$ la droite dirigée par ce vecteur $e_1$ : c'est un sous-espace de dimension $n - 1$.`, r`On note $H$ un supplémentaire quelconque de la droite dirigée par ce vecteur $e_1$.`], r`On a besoin de l'orthogonal, et non d'un supplémentaire quelconque : c'est ce qui rend $H$ stable et la base finale orthonormée.`,
[r`Les vecteurs orthogonaux à un vecteur non nul vérifient une seule équation : combien de dimensions perd-on ?`,
r`Une droite est de dimension $1$, pas $n - 1$ en général. Il faut un sous-espace où il reste $n - 1$ vecteurs à trouver.`,
r`Un supplémentaire quelconque n'est pas toujours stable par $u$, et la base obtenue ne serait pas orthonormée.`]],
['noy', 1, [r`$P$ et $Q$ sont premiers entre eux : il existe des polynômes $U$ et $V$ tels que $UP + VQ = 0$.`, r`$P$ et $Q$ sont premiers entre eux : il existe un polynôme $U$ tel que $Q = UP$.`, r`$P$ et $Q$ sont premiers entre eux : ils n'ont pas de racine réelle.`], r`C'est la relation de Bézout. La relation $UP + VQ = 0$ existe toujours, avec $U = Q$ et $V = -P$ : elle ne donne rien.`,
[r`Cette relation est toujours possible, avec $U = Q$ et $V = -P$ : elle n'apporte rien. Que faut-il au second membre pour retrouver $x$ ?`,
r`Cela voudrait dire que $P$ divise $Q$ : pour des polynômes premiers entre eux, c'est le contraire, sauf si $P$ est constant.`,
r`$X$ et $X - 1$ sont premiers entre eux et ont pourtant des racines réelles : ils n'ont pas de racine commune.`]],
['noy', 4, [r`Le vecteur $z$ est un multiple de $x$, donc $Q(u)(z) = 0_E$. De même, $P(u)(y) = 0_E$.`, r`Les polynômes en $u$ commutent, donc $P(u)(z) = U(u)\big(P(u)(x)\big) = 0_E$. De même, $Q(u)(y) = 0_E$.`, r`Les polynômes en $u$ sont injectifs, donc $z = 0_E$ et $y = 0_E$.`], r`$Q(u)(z) = (QUP)(u)(x)$ : on regroupe $P$ et $Q$ pour utiliser $(PQ)(u)(x) = 0_E$. Rien ne dit que $P(u)(x)$ est nul.`,
[r`$z = (UP)(u)(x)$ n'est pas en général un multiple de $x$. Et même si c'était le cas, $Q(u)(x)$ n'est pas forcément nul.`,
r`L'énoncé donne $(PQ)(u)(x) = 0_E$, pas $P(u)(x) = 0_E$. Quel polynôme faut-il appliquer à $z$ pour faire apparaître $PQ$ ?`,
r`Un polynôme en $u$ n'est pas toujours injectif : son noyau est justement ce que l'on étudie.`]],
['ch', 4, [r`On remplace $X$ par $A$ dans chacune des relations obtenues : $B_{k-1} - AB_k = a_kI_n$ devient $\chi_A(A) = 0$.`, r`On multiplie chacune des relations obtenues, à gauche, par $A$ : $AB_{k-1} - A^2B_k = a_kA$.`, r`On additionne les relations obtenues sans les modifier : la somme des $a_kI_n$ est $\chi_A(A)$.`], r`On multiplie la relation de rang $k$ par $A^k$ : le second membre devient $a_kA^k$, un terme de $\chi_A(A)$, et la somme des premiers membres est télescopique. Avec le même facteur $A$ partout, la somme des seconds membres serait $(a_0 + \dots + a_n)A$.`,
[r`$X$ n'est plus dans ces relations, qui sont des égalités entre matrices constantes : il n'y a plus rien à remplacer.`,
r`Avec le même facteur $A$ partout, la somme des seconds membres serait $(a_0 + \dots + a_n)A$. Que faut-il pour faire apparaître $a_kA^k$ ?`,
r`La somme des $a_kI_n$ est $\chi_A(1)I_n$, et non $\chi_A(A)$ : il manque les puissances de $A$.`]],
['abel', 4, [r`Comme $|z| < |z_0|$, on a $q > 1$ : la série géométrique $\sum Mq^n$, qui sert de majorant, converge.`, r`Comme $M$ est fini, la série géométrique $\sum Mq^n$, qui sert de majorant, converge, quel que soit $q$.`, r`Comme $q^n \to 0$, la série géométrique $\sum Mq^n$ converge : un terme général qui tend vers $0$ suffit toujours.`], r`Une série géométrique de raison $q \ge 0$ converge si et seulement si $q < 1$. Un terme général qui tend vers $0$ ne suffit pas en général.`,
[r`$q$ est le quotient de $|z|$ par $|z_0|$ : est-il plus grand ou plus petit que $1$ ? Et une série géométrique de raison $q > 1$ diverge.`,
r`Pour $q = 1$ et $M \neq 0$, la série $\sum Mq^n$ diverge : la valeur de $q$ compte.`,
r`Un terme général qui tend vers $0$ ne suffit pas : pense à la série $\sum \frac{1}{n}$.`]],
['abel', 3, [r`Dans ce produit, on majore le second facteur : $|a_nz^n| \le M$.`, r`Dans ce produit, on majore le premier facteur : $|a_nz^n| \le Mq$.`, r`Dans ce produit, le premier facteur tend vers $0$ : $|a_nz^n| \le q^n$.`], r`On garde le facteur $q^n$ : la majoration par $M$ seule est vraie, mais $\sum M$ diverge. Et rien ne dit que $a_nz_0^n$ tend vers $0$.`,
[r`Cette majoration est vraie, mais on perd le facteur $q^n$ : la série $\sum M$ ne converge pas si $M \neq 0$.`,
r`Le facteur $q^n$ dépend de $n$ : il ne devient pas $q$ quand on majore l'autre facteur.`,
r`La suite $(a_nz_0^n)$ est bornée, mais rien ne dit qu'elle tend vers $0$, ni que son majorant est $1$.`]],
['der', 4, [r`En plus de cette convergence simple, il faut une domination. L'égalité $g_n(t) = \dfrac{\partial f}{\partial x}(x, t)$ donne $|g_n(t)| \le \psi(t)$.`, r`En plus de cette convergence simple, il faut une domination. Comme $g_n(t)$ converge pour tout $t$, on a $|g_n(t)| \le 1$.`, r`Cette convergence simple suffit : on peut toujours échanger une limite simple et une intégrale.`], r`$g_n(t)$ n'est pas égal à la dérivée partielle en $x$, il tend seulement vers elle. C'est l'inégalité des accroissements finis qui donne la majoration.`,
[r`$g_n(t)$ est un taux d'accroissement : il tend vers la dérivée partielle, mais il ne lui est pas égal.`,
r`Une suite convergente est bornée, mais par un nombre qui dépend de $t$, et qui n'est pas toujours $1$.`,
r`La convergence simple ne suffit pas : l'intégrale de $n\,\mathbf{1}_{]0 ; 1/n]}$ vaut $1$, et cette suite tend vers $0$ en tout point.`]]
];
const phrasePrf = () => {
const [id, k, faux, p, mess] = pick(PHRASES), P = PREUVES[id];
return qcm({
title: 'Phrase manquante d\'une démonstration', skill: 'Compléter une démonstration',
statement: `${P.th}\n\n${numerote(P.e.map((x, i) => (i === k - 1 ? '[phrase manquante]' : x)))}\n\n**Quelle phrase faut-il écrire à l'étape ${k} ?**`,
options: [P.e[k - 1], ...faux], explanations: ['', ...mess],
hint1: 'Lis l\'étape qui suit : de quoi a-t-elle besoin ?', hint2: 'Élimine les phrases qui affirment quelque chose de faux ou qui utilisent une hypothèse absente de l\'énoncé.',
solution: `La phrase manquante est :\n\n« ${P.e[k - 1]} »\n\n${p}`
});
};
const FAUSSES = [
{ i: r`**Énoncé à démontrer :** pour toute matrice $A \in \mathcal{M}_n(\mathbb{K})$, $\chi_A(A) = 0$.`, f: 2, l: [r`Par définition, $\chi_A(X) = \det(XI_n - A)$.`, r`On remplace $X$ par la matrice $A$ dans cette égalité : $\chi_A(A) = \det(AI_n - A)$.`, r`Or $AI_n - A = 0$, et le déterminant de la matrice nulle est $0$.`, r`Donc $\chi_A(A) = 0$.`], p: r`Le membre de gauche serait une matrice et celui de droite un nombre : cette égalité n'a pas de sens. On ne peut pas remplacer $X$ par une matrice à l'intérieur d'un déterminant.`, c: r`L'énoncé est vrai, mais il faut passer par la formule de la comatrice $(XI_n - A)B(X) = \chi_A(X)I_n$, identifier les coefficients et multiplier chaque relation à gauche par $A^k$.` },
{ i: r`**Énoncé à démontrer :** pour tous vecteurs $x$ et $y$ d'un espace préhilbertien réel, $|\langle x, y \rangle| \le \|x\|\,\|y\|$.`, f: 3, l: [r`Soit $x, y \in E$. Pour tout $t \in \mathbb{R}$, $P(t) = \|tx + y\|^2$ est positif ou nul.`, r`En développant, $P(t) = \|x\|^2t^2 + 2\langle x, y \rangle t + \|y\|^2$.`, r`Pour tous $x$ et $y$, $P$ est donc un trinôme du second degré.`, r`Comme il ne change pas de signe, $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$, d'où l'inégalité.`], p: r`Si $x = 0_E$, le coefficient de $t^2$ est nul : $P$ est constant et n'a pas de discriminant.`, c: r`On traite d'abord le cas $x = 0_E$ : les deux membres sont nuls. On suppose ensuite $x \neq 0_E$, et le raisonnement est valable.` },
{ i: r`**Énoncé à démontrer :** si la suite $(a_nz_0^n)$ est bornée, alors $\sum a_nz^n$ converge absolument pour tout $z$ tel que $|z| \le |z_0|$ (avec $z_0 \neq 0$).`, f: 4, l: [r`Il existe $M$ tel que $|a_nz_0^n| \le M$ pour tout $n$.`, r`Soit $z$ tel que $|z| \le |z_0|$. On pose $q = \dfrac{|z|}{|z_0|}$, donc $0 \le q \le 1$.`, r`Alors $|a_nz^n| = |a_nz_0^n|\,q^n \le Mq^n$.`, r`La série géométrique $\sum Mq^n$ converge, car $0 \le q \le 1$.`, r`Par comparaison, $\sum |a_nz^n|$ converge.`], p: r`Pour $q = 1$, la série $\sum M$ diverge dès que $M \neq 0$. Il faut $q < 1$.`, c: r`L'énoncé lui-même est faux : avec $a_n = 1$ et $z = z_0 = 1$, la suite est bornée et $\sum 1$ diverge. Il devient vrai avec l'inégalité stricte $|z| < |z_0|$.` },
{ i: r`**Énoncé à démontrer :** si $A$ est une matrice symétrique à coefficients **complexes**, toutes ses valeurs propres sont réelles.`, f: 2, l: [r`Soit $X \neq 0$ tel que $AX = \lambda X$, et $s = \,{}^t\overline{X}AX$. Alors $s = \lambda\,{}^t\overline{X}X$.`, r`On conjugue $AX = \lambda X$ : on obtient $A\overline{X} = \overline{\lambda}\,\overline{X}$.`, r`On transpose, avec $\,{}^tA = A$ : $\,{}^t\overline{X}A = \overline{\lambda}\,{}^t\overline{X}$, donc $s = \overline{\lambda}\,{}^t\overline{X}X$.`, r`Comme $\,{}^t\overline{X}X > 0$, on en déduit $\lambda = \overline{\lambda}$.`], p: r`La conjugaison donne $\overline{A}\,\overline{X} = \overline{\lambda}\,\overline{X}$. On ne peut remplacer $\overline{A}$ par $A$ que si $A$ est réelle.`, c: r`L'énoncé est faux : la matrice $iI_n$ est symétrique et sa valeur propre est $i$. Il devient vrai si $A$ est symétrique **réelle**.` },
{ i: r`**Énoncé à démontrer :** si $P$ et $Q$ sont deux polynômes distincts, alors $\text{Ker}\,P(u) \cap \text{Ker}\,Q(u) = \{0_E\}$.`, f: 1, l: [r`Comme $P \neq Q$, il existe deux polynômes $U$ et $V$ tels que $UP + VQ = 1$.`, r`On remplace $X$ par $u$ dans cette relation : pour tout $x \in E$, $x = (UP)(u)(x) + (VQ)(u)(x)$.`, r`Si $x$ est dans les deux noyaux, alors $(UP)(u)(x) = U(u)(P(u)(x)) = 0_E$, et de même $(VQ)(u)(x) = 0_E$.`, r`Donc $x = 0_E$ : l'intersection est réduite à $\{0_E\}$.`], p: r`La relation de Bézout demande que $P$ et $Q$ soient **premiers entre eux**. Deux polynômes distincts peuvent avoir une racine commune.`, c: r`L'énoncé est faux : $P = X$ et $Q = X^2$ sont distincts, et pour $u = 0$ les deux noyaux sont égaux à $E$. Il devient vrai si $P$ et $Q$ sont premiers entre eux.` },
{ i: r`**Énoncé à démontrer :** si $(e_1, \dots, e_p)$ est une base d'un sous-espace $F$, le projeté orthogonal de $x$ sur $F$ est $p(x) = \sum_i \langle x, e_i \rangle e_i$.`, f: 3, l: [r`On pose $y = \sum_i \langle x, e_i \rangle e_i$ : c'est un vecteur de $F$.`, r`Pour montrer que $y$ est le projeté, il suffit de vérifier que $x - y$ est orthogonal à chaque $e_j$.`, r`Pour chaque $j$, on a $\langle y, e_j \rangle = \sum_i \langle x, e_i \rangle\langle e_i, e_j \rangle = \langle x, e_j \rangle$.`, r`Donc $\langle x - y, e_j \rangle = 0$ pour tout $j$, et $y = p(x)$.`], p: r`La simplification de la somme utilise $\langle e_i, e_j \rangle = 0$ pour $i \neq j$ et $\langle e_j, e_j \rangle = 1$ : il faut une base **orthonormée**.`, c: r`L'énoncé est faux : pour $F = \text{Vect}(e_1)$ avec $e_1 = (2, 0)$ dans $\mathbb{R}^2$ et $x = (1, 0)$, la formule donne $(4, 0)$ au lieu de $(1, 0)$. Il devient vrai pour une base orthonormée.` },
{ i: r`**Énoncé à démontrer :** soit $f(x, t)$ à valeurs **complexes**, avec $\left|\dfrac{\partial f}{\partial x}\right| \le \psi(t)$. Alors les taux d'accroissement $g_n(t) = \dfrac{f(x_n, t) - f(x, t)}{x_n - x}$ sont dominés par $\psi$.`, f: 2, l: [r`On fixe $t$. La fonction $h : y \mapsto f(y, t)$ est dérivable, de dérivée $h'(y) = \dfrac{\partial f}{\partial x}(y, t)$.`, r`D'après l'égalité des accroissements finis, il existe $\theta$ entre $x$ et $x_n$ tel que $h(x_n) - h(x) = (x_n - x)h'(\theta)$.`, r`Donc $|g_n(t)| = |h'(\theta)|$.`, r`Comme $|h'(\theta)| \le \psi(t)$, on a $|g_n(t)| \le \psi(t)$.`], p: r`L'**égalité** des accroissements finis est fausse pour une fonction à valeurs complexes. Par exemple, $h(y) = e^{iy}$ prend la même valeur en $0$ et en $2\pi$, mais sa dérivée ne s'annule jamais.`, c: r`La conclusion est vraie, avec l'**inégalité** des accroissements finis : $|h(x_n) - h(x)| \le \psi(t)\,|x_n - x|$. Elle est valable aussi pour les fonctions à valeurs complexes.` },
{ i: r`**Énoncé à démontrer :** pour tout sous-espace $F$ d'un espace préhilbertien réel $E$, on a $E = F \oplus F^{\perp}$.`, f: 2, l: [r`Si $x \in F \cap F^{\perp}$, alors $\langle x, x \rangle = 0$, donc $x = 0_E$ : la somme est directe.`, r`Soit $(e_1, \dots, e_p)$ une base orthonormée de $F$, qui existe toujours.`, r`Pour $x \in E$, on pose $y = \sum_i \langle x, e_i \rangle e_i$ : c'est un vecteur de $F$, et $x - y$ est orthogonal à chaque $e_j$.`, r`Donc $x = y + (x - y)$, avec $y \in F$ et $x - y \in F^{\perp}$ : $E = F \oplus F^{\perp}$.`], p: r`Une base orthonormée finie n'existe que si $F$ est de **dimension finie**.`, c: r`L'énoncé est faux en général : dans l'espace des fonctions continues sur $[0 ; 1]$, le sous-espace des fonctions nulles en $0$ a un orthogonal réduit à $\{0\}$. Il devient vrai si $F$ est de dimension finie.` },
{ i: r`**Énoncé à démontrer :** si un endomorphisme $u$ d'un plan euclidien a une valeur propre réelle $\lambda_1$, alors ce plan a une base orthonormée de vecteurs propres de $u$.`, f: 3, l: [r`Soit $e_1$ un vecteur propre de norme $1$ : $u(e_1) = \lambda_1e_1$.`, r`On note $H$ l'orthogonal de $e_1$ : c'est une droite, dirigée par un vecteur $e_2$ de norme $1$.`, r`$H$ est stable par $u$ : si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle = \lambda_1\langle y, e_1 \rangle = 0$.`, r`Donc $u(e_2)$ est colinéaire à $e_2$ : $e_2$ est un vecteur propre.`, r`$(e_1, e_2)$ est une base orthonormée de vecteurs propres.`], p: r`L'égalité $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle$ demande que $u$ soit **symétrique**. L'énoncé ne le dit pas.`, c: r`L'énoncé est faux : l'endomorphisme de matrice $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a la valeur propre $1$, mais il n'est pas diagonalisable. Il devient vrai si $u$ est symétrique.` }
];
const erreurPrf = () => {
const e = pick(FAUSSES);
return G._errorQuestion({ sujet: 'une démonstration', competence: 'Contrôler chaque étape d\'une démonstration', intro: e.i, lignes: e.l, fausse: e.f, pourquoi: e.p, correction: e.c, indice: 'À chaque ligne, demande-toi quelle hypothèse ou quel théorème la justifie, et si cette hypothèse est dans l\'énoncé.', indice2: 'Teste la démonstration sur un cas particulier simple : à quelle ligne le résultat annoncé devient-il faux ?' }, 'L2-PRF', 3);
};
const N0 = r`\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}`;
const CONTRE = [
{ t: r`Si $P$ et $Q$ sont premiers entre eux, $\text{Ker}\,(PQ)(u) = \text{Ker}\,P(u) \oplus \text{Ker}\,Q(u)$.`, h: r`« premiers entre eux »`, o: [r`$P = Q = X$ et $u$ de matrice $${N0}$.`, r`$P = X$, $Q = X - 1$ et $u$ de matrice $${N0}$.`, r`$P = Q = X$ et $u$ de matrice $I_2$.`, r`$P = X$, $Q = X + 1$ et $u = 0$.`],
f: [
r`$X$ et $X - 1$ sont premiers entre eux : le théorème s'applique, la conclusion est vraie.`,
r`Avec $u = \text{Id}$, tous ces noyaux sont réduits à $\{0\}$ : l'égalité est vraie.`,
r`$X$ et $X + 1$ sont premiers entre eux : le théorème s'applique, la conclusion est vraie.`
], p: r`Ici, $(PQ)(u) = u^2 = 0$ : son noyau est de dimension $2$. Mais $\text{Ker}\,P(u) = \text{Ker}\,Q(u)$ est une droite : la somme n'est pas directe et ne donne pas tout.

Avec $u$ de matrice $I_2$, tous les noyaux sont nuls et la formule reste vraie. Dans les deux autres réponses, $P$ et $Q$ sont premiers entre eux : le théorème s'applique.` },
{ t: r`Toute matrice symétrique **réelle** est diagonalisable.`, h: r`« réelle »`, o: [r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$`, r`$${N0}$`, r`$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} i & 0 \\ 0 & 1 \end{pmatrix}$`],
f: [
r`Cette matrice n'est pas symétrique : elle ne vérifie pas l'hypothèse qui reste.`,
r`Cette matrice est réelle et symétrique : le théorème s'applique, elle est diagonalisable.`,
r`Cette matrice est symétrique et complexe, mais elle est déjà diagonale : la conclusion est vraie.`
], p: r`Cette matrice $S$ est symétrique, et $S^2 = 0$ avec $S \neq 0$ : elle est nilpotente et non nulle, donc non diagonalisable.

La matrice $${N0}$ n'est pas symétrique : elle ne vérifie pas les autres hypothèses. $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ est réelle. $\begin{pmatrix} i & 0 \\ 0 & 1 \end{pmatrix}$ est déjà diagonale.` },
{ t: r`Toute matrice réelle **symétrique** est diagonalisable sur $\mathbb{R}$.`, h: r`« symétrique »`, o: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`],
f: [
r`Cette matrice est symétrique réelle : le théorème s'applique, elle est diagonalisable.`,
r`Cette matrice n'est pas symétrique, mais elle a deux valeurs propres distinctes, $1$ et $2$ : elle est diagonalisable.`,
r`Cette matrice est symétrique réelle, de valeurs propres $1$ et $-1$ : elle est diagonalisable.`
], p: r`Sa seule valeur propre est $1$ et elle est différente de $I_2$ : elle n'est pas diagonalisable.

$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ n'est pas symétrique non plus, mais elle a deux valeurs propres distinctes : elle est diagonalisable. Les deux autres matrices sont symétriques.` },
{ t: r`Si $(a_nz_0^n)$ est bornée et $|z| < |z_0|$, la série $\sum a_nz^n$ converge.`, h: r`l'inégalité **stricte** (on accepte $|z| = |z_0|$)`, o: [r`$a_n = 1$, $z_0 = 1$ et $z = 1$.`, r`$a_n = \dfrac{1}{(n + 1)^2}$, $z_0 = 1$ et $z = 1$.`, r`$a_n = n$, $z_0 = 1$ et $z = 1$.`, r`$a_n = 1$, $z_0 = 1$ et $z = \dfrac{1}{2}$.`],
f: [
r`La série $\sum \frac{1}{(n + 1)^2}$ converge : la conclusion est vraie pour cet exemple.`,
r`La suite $(a_nz_0^n)$ est ici la suite $(n)$, qui n'est pas bornée : l'hypothèse qui reste n'est pas vérifiée.`,
r`Ici, $|z| < |z_0|$ : toutes les hypothèses du théorème sont vraies, et la série converge.`
], p: r`La suite constante égale à $1$ est bornée, mais $\sum 1$ diverge.

Avec $\frac{1}{(n + 1)^2}$, la série converge. Avec $a_n = n$, la suite $(a_nz_0^n)$ n'est pas bornée : l'autre hypothèse n'est pas vérifiée. Avec $z = \frac{1}{2}$, le théorème s'applique.` },
{ t: r`Pour un produit scalaire, si $|\langle x, y \rangle| = \|x\|\,\|y\|$, alors $x$ et $y$ sont colinéaires.`, h: r`« défini » (on garde une forme bilinéaire, symétrique et positive, avec $\|x\|^2 = \langle x, x \rangle$)`, o: [r`$\langle x, y \rangle = x_{1}y_{1}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (1, 1)$.`, r`$\langle x, y \rangle = x_{1}y_{1}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (2, 0)$.`, r`$\langle x, y \rangle = x_{1}y_{1} + x_{2}y_{2}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (1, 1)$.`, r`$\langle x, y \rangle = x_{1}y_{1} - x_{2}y_{2}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (0, 1)$.`],
f: [
r`$(1, 0)$ et $(2, 0)$ sont colinéaires : la conclusion est vraie pour cet exemple.`,
r`C'est le produit scalaire canonique, qui est défini. De plus, $\langle x, y \rangle = 1$ et $\|x\|\,\|y\| = \sqrt{2}$ : il n'y a pas égalité.`,
r`Cette forme n'est pas positive : pour $y = (0, 1)$, $\langle y, y \rangle = -1$. L'hypothèse qui reste n'est pas vérifiée.`
], p: r`$\langle x, y \rangle = 1$ et $\|x\| = \|y\| = 1$ : il y a égalité, mais $x$ et $y$ ne sont pas colinéaires.

Avec $y = (2, 0)$, les vecteurs sont colinéaires. Avec le produit scalaire canonique, $\langle x, y \rangle = 1$ et $\|x\|\,\|y\| = \sqrt{2}$ : il n'y a pas égalité. La dernière forme n'est pas positive.` },
{ t: r`Si $(e_1, e_2)$ est une base orthonormée de $F = \mathbb{R}^2$, alors $x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2$ pour tout $x$.`, h: r`« orthonormée »`, o: [r`$e_1 = (1, 0)$, $e_2 = (1, 1)$ et $x = (1, 0)$.`, r`$e_1 = (0, 1)$, $e_2 = (-1, 0)$ et $x = (1, 0)$.`, r`$e_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $e_2 = \left(-\frac{4}{5}, \frac{3}{5}\right)$ et $x = (1, 0)$.`, r`$e_1 = (1, 0)$, $e_2 = (2, 0)$ et $x = (0, 1)$.`],
f: [
r`Ces deux vecteurs sont orthogonaux et de norme $1$ : la base est orthonormée, et la formule est vraie.`,
r`Calcule les normes et le produit scalaire : cette base est orthonormée, et la formule est vraie.`,
r`Ces deux vecteurs sont colinéaires : ils ne forment pas une base de $\mathbb{R}^2$, l'hypothèse qui reste n'est pas vérifiée.`
], p: r`La formule donne $1 \times (1, 0) + 1 \times (1, 1) = (2, 1)$, et non $(1, 0)$.

Les deux bases suivantes sont orthonormées : la formule est vraie. La famille $\big((1, 0), (2, 0)\big)$ n'est pas une base : elle ne vérifie pas les hypothèses qui restent.` },
{ t: r`Si $F$ est un sous-espace de dimension finie d'un espace préhilbertien $E$, alors $E = F \oplus F^{\perp}$.`, h: r`« de dimension finie »`, o: [r`$E = \mathcal{C}([0 ; 1])$ et $F$ le sous-espace des fonctions nulles en $0$.`, r`$E = \mathcal{C}([0 ; 1])$ et $F$ le sous-espace des fonctions constantes.`, r`$E = \mathcal{C}([0 ; 1])$ et $F = E$.`, r`$E = \mathcal{C}([0 ; 1])$ et $F$ le sous-espace des fonctions affines.`],
f: [
r`Les fonctions constantes forment un sous-espace de dimension $1$ : le théorème s'applique.`,
r`Ce sous-espace est de dimension infinie, mais $F^{\perp} = \{0\}$ et $F = E$ : l'égalité est vraie.`,
r`Les fonctions affines forment un sous-espace de dimension $2$ : le théorème s'applique.`
], p: r`On utilise le produit scalaire $\langle f, g \rangle = \int_0^{\,1} f(t)g(t)\,dt$. Une fonction $g$ orthogonale à $F$ est orthogonale à $t \mapsto tg(t)$, qui est nulle en $0$ : $\int_0^{\,1} tg(t)^2\,dt = 0$, donc $g = 0$. Ainsi $F^{\perp} = \{0\}$, alors que $F \neq E$.

Les fonctions constantes et les fonctions affines forment des sous-espaces de dimension finie. Pour $F = E$, la dimension est infinie, mais $F^{\perp} = \{0\}$ et l'égalité est vraie.` },
{ t: r`Si $P_1$, $P_2$, $P_3$ sont **deux à deux** premiers entre eux, $\text{Ker}\,(P_1P_2P_3)(u)$ est la somme directe des trois noyaux $\text{Ker}\,P_i(u)$.`, h: r`« deux à deux » (on suppose seulement qu'aucun polynôme non constant ne divise les trois)`, o: [r`$P_1 = P_2 = X$, $P_3 = X - 1$ et $u$ de matrice $${N0}$.`, r`$P_1 = X$, $P_2 = X + 1$, $P_3 = X - 1$ et $u$ de matrice $${N0}$.`, r`$P_1 = P_2 = P_3 = X$ et $u$ de matrice $${N0}$.`, r`$P_1 = X$, $P_2 = X - 2$, $P_3 = X - 1$ et $u$ de matrice $I_2$.`],
f: [
r`Ces trois polynômes sont premiers entre eux deux à deux : le théorème s'applique, la conclusion est vraie.`,
r`$X$ divise les trois polynômes : l'hypothèse affaiblie n'est pas vérifiée.`,
r`Ces trois polynômes sont premiers entre eux deux à deux : le théorème s'applique, la conclusion est vraie.`
], p: r`Aucun polynôme non constant ne divise à la fois $X$ et $X - 1$. Pourtant $\text{Ker}\,P_1(u) = \text{Ker}\,P_2(u)$ est une droite : la somme n'est pas directe.

Avec $P_1 = P_2 = P_3 = X$, le polynôme $X$ divise les trois : l'hypothèse affaiblie n'est pas vérifiée. Dans les deux autres réponses, les polynômes sont premiers entre eux deux à deux.` }
];
const contreExemplePrf = () => {
const c = pick(CONTRE);
return qcm({
title: 'Contre-exemple quand on retire une hypothèse', skill: 'Montrer qu\'une hypothèse est nécessaire',
statement: `**Théorème.** ${c.t}\n\nOn retire l'hypothèse ${c.h}.\n\n**Quel exemple prouve que le résultat devient faux ?**`,
options: c.o, explanations: ['', ...c.f], hint1: 'Un bon contre-exemple vérifie toutes les hypothèses qui restent, mais pas la conclusion.', hint2: 'Pour chaque réponse, pose deux questions : les hypothèses restantes sont-elles vraies ? La conclusion est-elle fausse ?',
solution: `Le contre-exemple est : ${c.o[0]}\n\n${c.p}`
});
};
const PRF_VRAI = [
propo(r`Dans la preuve de Cauchy-Schwarz, le cas $x = 0_E$ se traite à part, car $t \mapsto \|tx + y\|^2$ n'est alors plus un trinôme du second degré.`, true, r`Le coefficient de $t^2$ est $\|x\|^2$ : il est nul pour $x = 0_E$.`),
propo(r`Le lemme des noyaux reste vrai si $E$ est de dimension infinie.`, true, r`La preuve utilise seulement la relation de Bézout et la commutation des polynômes en $u$.`),
propo(r`Si la suite $(a_n3^n)$ est bornée, alors $\sum a_n2^n$ converge absolument.`, true, r`C'est le lemme d'Abel avec $z_0 = 3$ et $z = 2$.`),
propo(r`Si $u \circ u = u$, alors $E = \text{Ker}\,u \oplus \text{Ker}(u - \text{Id}_E)$.`, true, r`$X$ et $X - 1$ sont premiers entre eux et leur produit annule $u$.`),
propo(r`On peut projeter orthogonalement sur un sous-espace de dimension finie, même si $E$ est de dimension infinie.`, true, r`Seul $F$ doit être de dimension finie, pour avoir une base orthonormée finie.`),
propo(r`Si $A$ est inversible, le théorème de Cayley-Hamilton permet d'écrire $A^{-1}$ comme un polynôme en $A$.`, true, r`Le terme constant de $\chi_A$ est $(-1)^n\det(A) \neq 0$ : on isole $I_n$ dans $\chi_A(A) = 0$.`)
];
const PRF_FAUX = [
propo(r`L'égalité $\chi_A(A) = \det(A - A) = 0$ est une preuve correcte du théorème de Cayley-Hamilton.`, false, r`$\chi_A(A)$ est une matrice et un déterminant est un nombre.`),
propo(r`Pour dériver sous le signe intégrale, la fonction qui domine $\frac{\partial f}{\partial x}(x, t)$ peut dépendre de $x$.`, false, r`Elle ne doit dépendre que de $t$, au moins pour $x$ dans chaque segment.`),
propo(r`Si $\sum a_nz^n$ converge pour $z = 3$, son rayon de convergence est $3$.`, false, r`On sait seulement que $R \ge 3$. Pour $a_n = \frac{1}{n!}$, le rayon est infini.`),
propo(r`Une matrice symétrique complexe est toujours diagonalisable.`, false, r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est nilpotente et non nulle.`),
propo(r`Dans la preuve du théorème spectral par récurrence, on peut remplacer l'orthogonal de $e_1$ par un supplémentaire quelconque.`, false, r`Un supplémentaire quelconque n'est pas toujours stable par $u$, et la base finale ne serait pas orthonormée.`),
propo(r`Si $x \neq 0_E$ et si $|\langle x, y \rangle| = \|x\|\,\|y\|$, on peut seulement dire que $y = x$ ou $y = -x$.`, false, r`Le discriminant est nul, donc $y$ est un multiple quelconque de $x$. Par exemple, $y = 2x$ convient.`)
];
const jugerPrf = () => juger({
titre: 'Démonstrations : juger des affirmations', competence: 'Connaître la portée d\'un théorème et de sa preuve', sujet: r`$E$ est un espace vectoriel (préhilbertien réel quand on utilise un produit scalaire), $u$ un endomorphisme de $E$ et $A \in \mathcal{M}_n(\mathbb{C})$.`,
vrai: PRF_VRAI, faux: PRF_FAUX, indice: 'Pour chaque affirmation, retrouve la preuve du cours et l\'étape où l\'hypothèse est utilisée.', indice2: r`Pour réfuter, un seul exemple suffit : pense à $${N0}$, à $\sum z^n$ et au vecteur nul.`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-PRF'(tier) {
return tire(tier, {
1: [phrasePrf, hypothesePrf],
2: [phrasePrf, hypothesePrf, ordrePrf],
3: [erreurPrf, hypothesePrf, ordrePrf, jugerPrf],
4: [contreExemplePrf, erreurPrf, ordrePrf, jugerPrf]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-PRF"] = "9b4ae3";
