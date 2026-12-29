// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L2_pm(M) {
return '\\begin{pmatrix} ' + M.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
},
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
generateL3_PRF(tier) {
const fams = {
1: [this._L3PRF_sylOrder, this._L3PRF_jac, this._L3PRF_tcd01],
2: [this._L3PRF_fatou, this._L3PRF_sylCount, this._L3PRF_bsNorm],
3: [this._L3PRF_sylElem, this._L3PRF_invJac, this._L3PRF_tcdLap, this._L3PRF_opNorm],
4: [this._L3PRF_implicit, this._L3PRF_cyclic, this._L3PRF_tcdSin]
}[tier] || [this._L3PRF_sylOrder];
return this.randChoice(fams).call(this);
},
_L3PRF_order(maxN = 2000) {
for (;;) {
const p = this.randChoice([2, 3, 5, 7, 11]);
const a = this.randInt(1, p === 2 ? 5 : p === 3 ? 3 : 2);
const m = this.randInt(2, 40);
if (m % p === 0 || p ** a * m > maxN) continue;
return { p, a, m, n: p ** a * m };
}
},
_L3PRF_sylOrder() {
const { p, a, m, n } = this._L3PRF_order();
return this._L23_mcq('L3-PRF', 1, 'Sylow : ordre d\'un $p$-sous-groupe de Sylow',
'Identifier l\'ordre des $p$-Sylow à partir de l\'ordre du groupe',
`Soit $G$ un groupe d'ordre $${n}$. Quel est l'ordre d'un $${p}$-sous-groupe de Sylow de $G$ ?`,
`$${p ** a}$`,
[p, a > 1 ? p ** (a - 1) : p * p * p, p ** (a + 1), m, n / p].map((x) => `$${x}$`),
'Si $|G| = p^{\\alpha} m$ avec $p \\nmid m$, un $p$-Sylow est un sous-groupe d\'ordre $p^{\\alpha}$.',
`Décompose $${n}$ en facteurs premiers et isole la plus grande puissance de $${p}$ qui le divise.`,
`$${n} = ${a === 1 ? p : `${p}^{${a}}`} \\times ${m}$ avec $${p} \\nmid ${m}$. Le premier théorème de Sylow assure l'existence de sous-groupes d'ordre $${p ** a}$ : ce sont les $${p}$-Sylow.`,
String(p ** a), 'Saisir un nombre entier.');
},
_L3PRF_map() {
for (;;) {
const a = this.randNonZero(-3, 3), b = this.randNonZero(-4, 4), c = this.randNonZero(-4, 4), d = this.randNonZero(-3, 3);
const x0 = this.randNonZero(-2, 2), y0 = this.randNonZero(-2, 2);
const J = [[2 * a * x0, b], [c, 2 * d * y0]];
const D = J[0][0] * J[1][1] - J[0][1] * J[1][0];
if (D === 0) continue;
const f = `f(x, y) = \\left(${this.poly([[a, 'x^2'], [b, 'y']])} ; ${this.poly([[c, 'x'], [d, 'y^2']])}\\right)`;
return { a, b, c, d, x0, y0, J, D, f };
}
},
_L3PRF_jac() {
const { x0, y0, J, D, f } = this._L3PRF_map();
return this._L23_mcq('L3-PRF', 1, 'Inversion locale : jacobien en un point',
'Vérifier l\'hypothèse du théorème d\'inversion locale',
`Soit $${f}$. Calculer le jacobien $\\det J_f(${x0}, ${y0})$ ; le théorème d'inversion locale s'applique en ce point lorsqu'il est non nul.`,
`$\\det J_f(${x0}, ${y0}) = ${D}$`,
[J[0][0] * J[1][1] + J[0][1] * J[1][0], -D, J[0][0] + J[1][1], J[0][0] * J[1][1], (J[0][0] / 2) * J[1][1] - J[0][1] * J[1][0]].map((x) => `$\\det J_f(${x0}, ${y0}) = ${x}$`),
'La matrice jacobienne a pour lignes les gradients des deux composantes de $f$.',
'Dérive chaque composante par rapport à $x$ puis à $y$, évalue au point, puis calcule le déterminant $2 \\times 2$.',
`$J_f(${x0}, ${y0}) = ${this._L2_pm(J)}$, donc $\\det J_f(${x0}, ${y0}) = ${this.paren(J[0][0])} \\times ${this.paren(J[1][1])} - ${this.paren(J[0][1])} \\times ${this.paren(J[1][0])} = ${D} \\neq 0$ : $f$ est un $\\mathcal{C}^1$-difféomorphisme d'un voisinage de $(${x0}, ${y0})$ sur un voisinage de son image.`,
String(D), 'Saisir un nombre entier.');
},
_L3PRF_tcd01() {
const c = this.randInt(1, 3), k = this.randInt(0, 3);
const sinV = Math.random() < 0.5;
const xk = this.pow('x', k);
const pre = xk === '1' ? '' : xk + ' ';
const e = sinV ? k + 2 : k + 1;
const ansN = c ** e, ansD = e;
const fn = sinV ? `n ${pre}\\sin\\left(\\frac{x}{n}\\right)` : `${pre}\\left(1 + \\frac{x}{n}\\right)^{n} e^{-x}`;
const lim = sinV ? this.pow('x', k + 1) : (xk === '1' ? '1' : xk);
const dom = sinV ? this.pow('x', k + 1) : (xk === '1' ? '1' : xk);
return this.makeMcq('L3-PRF', 1, 'Convergence dominée sur un segment',
'Appliquer le théorème de convergence dominée',
`Calculer $\\displaystyle\\ell = \\lim_{n \\to +\\infty} \\int_0^{${c}} ${fn} \\, dx$.`,
`$\\ell = ${this.frac(ansN, ansD)}$`,
[this.frac(c ** (e - 1), e - 1 || 1), this.frac(ansN, e + 1), this.frac(2 * ansN, ansD), this.frac(c ** (e + 1), e + 1), sinV ? this.frac(c ** (k + 1), k + 1) : this.frac(c ** (k + 2), k + 2)].map((x) => `$\\ell = ${x}$`),
`Cherche la limite simple de l'intégrande puis une fonction dominante intégrable sur $[0 ; ${c}]$.`,
sinV ? '$|\\sin u| \\leq |u|$ pour tout réel $u$.' : '$\\left(1 + \\frac{x}{n}\\right)^n \\leq e^{x}$ pour $x \\geq 0$ (car $\\ln(1 + u) \\leq u$).',
`Pour tout $x \\in [0 ; ${c}]$, l'intégrande tend vers $${lim}$ et est majorée en valeur absolue par $${dom}$, intégrable sur $[0 ; ${c}]$. Par convergence dominée, la limite vaut $\\int_0^{${c}} ${lim === '1' ? '1' : lim} \\, dx = ${this.frac(ansN, ansD)}$.`);
},
_L3PRF_fatou() {
const a = this.randInt(1, 6), b = this.randInt(1, 5), c = this.randInt(1, 4);
const T = (x, y) => `$(I ; J) = ${this._L23_tup([x, y])}$`;
return this._L23_mcq('L3-PRF', 2, 'Lemme de Fatou : inégalité stricte',
'Calculer les deux membres de l\'inégalité de Fatou',
`Sur $[0 ; ${c}]$ muni de la mesure de Lebesgue, on pose $f_n = ${this.coefStr(a, 'n')} \\, \\mathbf{1}_{]0 ; 1/n]} + ${b}$ pour $n \\geq 1$. Calculer $I = \\int_0^{${c}} \\liminf_{n} f_n$ et $J = \\liminf_{n} \\int_0^{${c}} f_n$.`,
T(b * c, a + b * c), [T(a + b * c, b * c), T(b * c, b * c), T(0, a + b * c), T(b * c, a), T(a * c + b * c, a + b * c)],
'Pour $x > 0$ fixé, $x \\notin\\, ]0 ; 1/n]$ dès que $n$ est assez grand.',
'L\'intégrale de $n \\, \\mathbf{1}_{]0 ; 1/n]}$ vaut $1$ pour tout $n$.',
`Pour tout $x \\in\\, ]0 ; ${c}]$, $f_n(x) = ${b}$ à partir d'un certain rang, donc $\\liminf f_n = ${b}$ presque partout et $I = ${b * c}$. Pour tout $n$, $\\int_0^{${c}} f_n = ${a} + ${b * c} = ${a + b * c}$, donc $J = ${a + b * c}$. On a bien $I \\leq J$ (Fatou), avec inégalité stricte : la masse $${a}$ « s'échappe » en $0$.`,
`(${b * c};${a + b * c})`, 'Saisir (I;J), par exemple (2;5).');
},
_L3PRF_sylCount() {
const { p, a, m, n } = this._L3PRF_order(1500);
const divs = [];
for (let d = 1; d <= m; d++) if (m % d === 0 && d % p === 1 % p) divs.push(d);
const cnt = divs.length;
return this.makeMcq('L3-PRF', 2, 'Sylow : valeurs possibles du nombre de $p$-Sylow',
'Appliquer les congruences de Sylow',
`Soit $G$ un groupe d'ordre $${n}$ et $n_{${p}}$ le nombre de ses $${p}$-sous-groupes de Sylow. Combien de valeurs les théorèmes de Sylow autorisent-ils pour $n_{${p}}$ ?`,
`$${cnt}$`, [cnt + 1, cnt + 2, Math.max(1, cnt - 1) === cnt ? cnt + 3 : cnt - 1, divs.length === 1 ? 4 : 1].map((x) => `$${x}$`),
`Écris $${n} = ${p}^{\\alpha} m$ avec $${p} \\nmid m$ : $n_{${p}}$ divise $m$ et $n_{${p}} \\equiv 1 \\pmod{${p}}$.`,
'Liste les diviseurs de $m$ et garde ceux qui sont congrus à $1$ modulo $p$.',
`$${n} = ${a === 1 ? p : `${p}^{${a}}`} \\times ${m}$. Les diviseurs de $${m}$ congrus à $1$ modulo $${p}$ sont : $${divs.join(', ')}$. Il y a donc $${cnt}$ valeur${cnt > 1 ? 's' : ''} possible${cnt > 1 ? 's' : ''} pour $n_{${p}}$.${cnt === 1 ? ` Ainsi $n_{${p}} = 1$ : le $${p}$-Sylow est distingué dans $G$.` : ''}`);
},
_L3PRF_bsNorm() {
const N = this.randInt(3, 5);
let c;
do { c = Array.from({ length: N }, () => this.randInt(-6, 6)); } while (c.filter((x) => x !== 0).length < 3 || new Set(c.map(Math.abs)).size < 2);
const inf = Math.random() < 0.5;
const sAbs = c.reduce((s, x) => s + Math.abs(x), 0), mx = Math.max(...c.map(Math.abs)), sum = c.reduce((s, x) => s + x, 0);
const ans = inf ? sAbs : mx;
const vars = c.map((_, i) => `x_{${i + 1}}`);
return this.makeMcq('L3-PRF', 2, 'Norme d\'une forme linéaire (Banach-Steinhaus)',
'Calculer une norme subordonnée',
`On munit $\\mathbb{R}^{${N}}$ de la norme $\\|\\cdot\\|_{${inf ? '\\infty' : 1}}$. Calculer la norme subordonnée $\\|\\varphi\\| = \\sup_{\\|x\\|_{${inf ? '\\infty' : 1}} \\leq 1} |\\varphi(x)|$ de la forme linéaire $\\varphi(x) = ${this.poly(c.map((x, i) => [x, vars[i]]))}$.`,
`$\\|\\varphi\\| = ${ans}$`,
[inf ? mx : sAbs, Math.abs(sum), sAbs * N, mx * N, c.reduce((s, x) => s + x * x, 0)].map((x) => `$\\|\\varphi\\| = ${x}$`),
`Majore $|\\varphi(x)|$ par l'inégalité triangulaire en fonction de $\\|x\\|_{${inf ? '\\infty' : 1}}$.`,
inf ? 'Pour l\'égalité, choisis $x_i$ égal au signe du coefficient de $x_i$.' : 'Pour l\'égalité, choisis un vecteur de la base canonique bien placé.',
inf
? `$|\\varphi(x)| \\leq \\sum |c_i| \\, |x_i| \\leq ${sAbs} \\, \\|x\\|_\\infty$, et l'égalité a lieu pour $x_i = \\pm 1$ du signe de $c_i$. Donc $\\|\\varphi\\| = ${sAbs}$. (Le théorème de Banach-Steinhaus porte sur des familles de telles normes : bornées ponctuellement implique bornées uniformément.)`
: `$|\\varphi(x)| \\leq \\max |c_i| \\sum |x_i| = ${mx} \\, \\|x\\|_1$, et l'égalité a lieu pour $x = e_j$ où $|c_j| = ${mx}$. Donc $\\|\\varphi\\| = ${mx}$.`);
},
_L3PRF_sylElem() {
for (;;) {
const p = this.randChoice([2, 3, 5, 7, 11, 13]);
const m = this.randInt(3, 60);
if (m % p === 0) continue;
const ds = [];
for (let d = 2; d <= m; d++) if (m % d === 0 && this._L3factor(d).every(([q, k]) => q ** k % p === 1)) ds.push(d);
if (!ds.length) continue;
const d = this.randChoice(ds), n = p * m, ans = d * (p - 1);
return this.makeMcq('L3-PRF', 3, 'Sylow : dénombrement des éléments d\'ordre $p$',
'Utiliser l\'intersection triviale de Sylow d\'ordre premier',
`Soit $G$ un groupe d'ordre $${n}$. On suppose que $G$ possède exactement $${d}$ sous-groupes de Sylow d'ordre $${p}$ (une telle situation est réalisée par au moins un groupe). Combien $G$ possède-t-il d'éléments d'ordre $${p}$ ?`,
`$${ans}$`, [d * p, d, p - 1, d * (p - 1) + 1, n - d * (p - 1)].map((x) => `$${x}$`),
`Un groupe d'ordre $${p}$ premier est cyclique : tous ses éléments différents du neutre engendrent le groupe.`,
`Deux sous-groupes distincts d'ordre $${p}$ ont une intersection réduite au neutre (ordre divisant $${p}$).`,
`Chaque $${p}$-Sylow contient $${p - 1}$ élément${p - 1 > 1 ? 's' : ''} d'ordre $${p}$, ces ensembles sont deux à deux disjoints, et tout élément d'ordre $${p}$ engendre un sous-groupe d'ordre $${p}$, donc un $${p}$-Sylow. Il y a donc $${d} \\times ${p - 1} = ${ans}$ éléments d'ordre $${p}$.`);
}
},
_L3PRF_invJac() {
const { x0, y0, J, D, f } = this._L3PRF_map();
const inv = [[J[1][1], -J[0][1]], [-J[1][0], J[0][0]]];
const fx = (v) => this.frac(v, D);
const T = (M) => `$(\\alpha ; \\beta ; \\gamma ; \\delta) = ${this._L23_tup(M.flat().map(fx))}$`;
const flip = [[J[1][1], J[0][1]], [J[1][0], J[0][0]]];
const tr = [[J[1][1], -J[1][0]], [-J[0][1], J[0][0]]];
return this._L23_mcq('L3-PRF', 3, 'Inversion locale : différentielle de la réciproque',
'Calculer $d(f^{-1})_{f(a)} = (df_a)^{-1}$',
`Soit $${f}$, et $g$ la réciproque locale de $f$ au voisinage de $A = (${x0}, ${y0})$ fournie par le théorème d'inversion locale. On note $J_g(f(A)) = \\begin{pmatrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{pmatrix}$. Donner $(\\alpha ; \\beta ; \\gamma ; \\delta)$.`,
T(inv), [T(flip), T(tr), T(inv.map((r) => r.map((x) => -x))), `$(\\alpha ; \\beta ; \\gamma ; \\delta) = ${this._L23_tup(J.flat())}$`],
'En dérivant $g \\circ f = \\mathrm{Id}$ au point $A$ : $J_g(f(A)) \\, J_f(A) = I_2$.',
'Calcule $J_f(A)$, puis son inverse par la formule $\\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
`$J_f(A) = ${this._L2_pm(J)}$, de déterminant $${D} \\neq 0$. Donc $J_g(f(A)) = J_f(A)^{-1} = ${this.frac(1, D)} ${this._L2_pm(inv)}$, soit $(\\alpha ; \\beta ; \\gamma ; \\delta) = ${this._L23_tup(inv.flat().map(fx))}$.`,
`(${inv.flat().map((v) => this._PRF_in(v, D)).join(';')})`, 'Saisir (α;β;γ;δ), par exemple (1/2;-1;0;3/4).');
},
_L3PRF_tcdLap() {
const k = this.randInt(0, 3), a = this.randInt(1, 6);
const fa = [1, 1, 2, 6, 24, 120];
const xk = this.pow('x', k);
const pre = xk === '1' ? '' : xk + ' ';
const ansN = fa[k], ansD = (a + 1) ** (k + 1);
return this.makeMcq('L3-PRF', 3, 'Convergence dominée sur $[0 ; +\\infty[$',
'Appliquer le théorème de convergence dominée sur un intervalle non borné',
`Calculer $\\displaystyle\\ell = \\lim_{n \\to +\\infty} \\int_0^{+\\infty} ${pre}\\left(1 + \\frac{x}{n}\\right)^{-n} e^{${this.coefStr(-a, 'x')}} \\, dx$.`,
`$\\ell = ${this.frac(ansN, ansD)}$`,
[this.frac(fa[k], a ** (k + 1)), this.frac(fa[k + 1] || 24, ansD), this.frac(1, a + 1), this.frac(fa[k], (a + 1) ** (k + 2)), this.frac(fa[k], a ** k)].map((x) => `$\\ell = ${x}$`),
'Pour $x \\geq 0$, $\\left(1 + \\frac{x}{n}\\right)^{-n} \\to e^{-x}$ et $0 \\leq \\left(1 + \\frac{x}{n}\\right)^{-n} \\leq 1$.',
`La limite est une intégrale de la forme $\\int_0^{+\\infty} x^{m} e^{-sx} \\, dx = \\frac{m!}{s^{m+1}}$.`,
`L'intégrande converge simplement vers $${pre}e^{${this.coefStr(-(a + 1), 'x')}}$ et est dominé par $${pre}e^{${this.coefStr(-a, 'x')}}$, intégrable sur $[0 ; +\\infty[$. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} ${pre}e^{${this.coefStr(-(a + 1), 'x')}} \\, dx = ${this.frac(ansN, ansD)}$.`);
},
_L3PRF_opNorm() {
let M;
do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => this.randInt(-4, 4))); } while (M.flat().filter((x) => x === 0).length > 3);
const rows = M.map((r) => r.reduce((s, x) => s + Math.abs(x), 0));
const cols = [0, 1, 2].map((j) => M.reduce((s, r) => s + Math.abs(r[j]), 0));
const inf = Math.random() < 0.5;
const ans = inf ? Math.max(...rows) : Math.max(...cols);
const other = inf ? Math.max(...cols) : Math.max(...rows);
return this.makeMcq('L3-PRF', 3, 'Norme subordonnée d\'une matrice',
'Calculer une norme d\'opérateur en dimension finie',
`On munit $\\mathbb{R}^3$ de la norme $\\|\\cdot\\|_{${inf ? '\\infty' : 1}}$. Calculer la norme subordonnée $\\|A\\| = \\sup_{\\|x\\| \\leq 1} \\|Ax\\|$ de $A = ${this._L2_pm(M)}$.`,
`$\\|A\\| = ${ans}$`,
[[other, inf ? 'C\'est la plus grande somme prise sur les colonnes : elle correspond à la norme $\\|\\cdot\\|_1$.' : 'C\'est la plus grande somme prise sur les lignes : elle correspond à la norme $\\|\\cdot\\|_\\infty$.'], [Math.max(...M.flat().map(Math.abs)), 'C\'est le plus grand coefficient en valeur absolue : l\'image d\'un vecteur de norme $1$ peut avoir une norme plus grande.'], [rows.reduce((s, x) => s + x, 0), 'C\'est la somme des valeurs absolues de tous les coefficients : elle majore la norme subordonnée, sans être atteinte.'], [Math.min(...(inf ? rows : cols)), 'C\'est la plus petite des sommes, alors que la norme subordonnée est une borne supérieure.'], [Math.abs(M.flat().reduce((s, x) => s + x, 0)), 'Tous les coefficients ont été additionnés avec leur signe : ce sont leurs valeurs absolues qui comptent.']].map(([x, m]) => [`$\\|A\\| = ${x}$`, m]),
`Majore chaque ${inf ? 'coordonnée de $Ax$' : 'terme de $\\|Ax\\|_1$'} par l'inégalité triangulaire.`,
inf ? 'L\'égalité s\'obtient avec un vecteur de coordonnées $\\pm 1$ adapté à la ligne qui réalise le maximum.' : 'L\'égalité s\'obtient avec un vecteur de la base canonique adapté à la colonne qui réalise le maximum.',
inf
? `$\\|A\\|_\\infty$ est le maximum des sommes des valeurs absolues des lignes : $${rows.join(', ')}$. Donc $\\|A\\| = ${ans}$.`
: `$\\|A\\|_1$ est le maximum des sommes des valeurs absolues des colonnes : $${cols.join(', ')}$. Donc $\\|A\\| = ${ans}$.`);
},
_L3PRF_implicit() {
for (;;) {
const a = this.randNonZero(-3, 3), b = this.randInt(-3, 3), c = this.randNonZero(-2, 2), d = this.randInt(-4, 4), e = this.randInt(-4, 4);
const x0 = this.randInt(-2, 2), y0 = this.randInt(-2, 2);
const K = -(a * x0 * x0 + b * x0 * y0 + c * y0 ** 3 + d * x0 + e * y0);
const Fx = 2 * a * x0 + b * y0 + d, Fy = b * x0 + 3 * c * y0 * y0 + e;
if (Fy === 0 || Fx === 0 || Math.abs(K) > 30) continue;
const F = this.poly([[a, 'x^2'], [b, 'xy'], [c, 'y^3'], [d, 'x'], [e, 'y'], [K, '']]);
const ans = this.frac(-Fx, Fy);
return this._L23_mcq('L3-PRF', 4, 'Fonctions implicites : dérivée de la fonction implicite',
'Appliquer le théorème des fonctions implicites (conséquence de l\'inversion locale)',
`Soit $F(x, y) = ${F}$. On a $F(${x0}, ${y0}) = 0$. Le théorème des fonctions implicites fournit $\\varphi$ de classe $\\mathcal{C}^1$ au voisinage de $${x0}$ avec $\\varphi(${x0}) = ${y0}$ et $F(x, \\varphi(x)) = 0$. Calculer $\\varphi'(${x0})$.`,
`$\\varphi'(${x0}) = ${ans}$`,
[this.frac(Fx, Fy), this.frac(-Fy, Fx), this.frac(Fy, Fx), String(-Fx)].map((x) => `$\\varphi'(${x0}) = ${x}$`),
'Dérive la relation $F(x, \\varphi(x)) = 0$ par rapport à $x$.',
'On obtient $\\partial_x F + \\varphi\'(x) \\, \\partial_y F = 0$ ; l\'hypothèse du théorème est $\\partial_y F \\neq 0$ au point.',
`$\\partial_x F = ${this.poly([[2 * a, 'x'], [b, 'y'], [d, '']])}$ et $\\partial_y F = ${this.poly([[b, 'x'], [3 * c, 'y^2'], [e, '']])}$. Au point $(${x0}, ${y0})$ : $\\partial_x F = ${Fx}$ et $\\partial_y F = ${Fy} \\neq 0$. Donc $\\varphi'(${x0}) = -\\frac{\\partial_x F}{\\partial_y F} = ${ans}$.`,
this._PRF_in(-Fx, Fy));
}
},
_L3PRF_cyclic() {
const P = [3, 5, 7, 11, 13, 17, 19, 23];
for (;;) {
const [p, q] = this.pickDistinct(P, 2).sort((x, y) => x - y);
if ((q - 1) % p === 0 || p * q > 300) continue;
const which = this.randInt(0, 2);
const ord = [p * q, p, q][which];
const ans = [(p - 1) * (q - 1), p - 1, q - 1][which];
return this.makeMcq('L3-PRF', 4, 'Sylow : groupe d\'ordre $pq$',
'Montrer qu\'un groupe d\'ordre $pq$ est cyclique lorsque $p \\nmid q - 1$',
`Soit $G$ un groupe d'ordre $${p * q} = ${p} \\times ${q}$. Combien $G$ possède-t-il d'éléments d'ordre $${ord}$ ?`,
`$${ans}$`,
[(p - 1) * (q - 1), p - 1, q - 1, p * q - 1, p + q - 2, q * (p - 1)].filter((x) => x !== ans).map((x) => `$${x}$`),
`Calcule $n_{${p}}$ et $n_{${q}}$ par les congruences de Sylow.`,
'Si les deux Sylow sont distingués, d\'intersection triviale, $G$ est isomorphe à leur produit direct.',
`$n_{${q}}$ divise $${p}$ et vaut $1$ modulo $${q}$ : $n_{${q}} = 1$. $n_{${p}}$ divise $${q}$ et vaut $1$ modulo $${p}$ ; comme $${p} \\nmid ${q - 1}$, $n_{${p}} = 1$. Les deux Sylow sont distingués, donc $G \\simeq \\mathbb{Z}/${p}\\mathbb{Z} \\times \\mathbb{Z}/${q}\\mathbb{Z} \\simeq \\mathbb{Z}/${p * q}\\mathbb{Z}$ (lemme chinois). Le nombre d'éléments d'ordre $${ord}$ est $\\varphi(${ord}) = ${ans}$.`);
}
},
_L3PRF_tcdSin() {
const k = this.randInt(0, 2), a = this.randInt(1, 5);
const fa = [1, 1, 2, 6, 24, 120];
const xk = this.pow('x', k);
const pre = xk === '1' ? '' : xk + ' ';
const ansN = fa[k + 1], ansD = a ** (k + 2);
return this.makeMcq('L3-PRF', 4, 'Convergence dominée : limite d\'intégrales à paramètre entier',
'Trouver la limite simple et une domination intégrable',
`Calculer $\\displaystyle\\ell = \\lim_{n \\to +\\infty} \\int_0^{+\\infty} n ${pre}\\sin\\left(\\frac{x}{n}\\right) e^{${this.coefStr(-a, 'x')}} \\, dx$.`,
`$\\ell = ${this.frac(ansN, ansD)}$`,
[this.frac(fa[k], a ** (k + 1)), this.frac(ansN, a ** (k + 1)), this.frac(fa[k + 2], a ** (k + 3)), this.frac(fa[k], a ** (k + 2)), this.frac(ansN + 1, ansD)].map((x) => `$\\ell = ${x}$`),
'Utilise $|\\sin u| \\leq |u|$ pour obtenir à la fois la limite simple et la domination.',
'On rappelle $\\int_0^{+\\infty} x^m e^{-ax} \\, dx = \\frac{m!}{a^{m+1}}$ pour $a > 0$.',
`Pour $x \\geq 0$, $n \\sin\\left(\\frac{x}{n}\\right) \\to x$ et $\\left|n ${pre}\\sin\\left(\\frac{x}{n}\\right) e^{${this.coefStr(-a, 'x')}}\\right| \\leq ${this.pow('x', k + 1)} e^{${this.coefStr(-a, 'x')}}$, intégrable sur $[0 ; +\\infty[$. Par convergence dominée, la limite vaut $\\int_0^{+\\infty} ${this.pow('x', k + 1)} e^{${this.coefStr(-a, 'x')}} \\, dx = ${this.frac(ansN, ansD)}$.`);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const suite = (a, b) => [...Array(b - a + 1)].map((_, i) => a + i);
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const lin = (c, v) => {
let s = '';
c.forEach((k, i) => {
if (!k) return;
const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
});
return s || '0';
};
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const diviseurs = (n) => suite(1, n).filter((d) => n % d === 0);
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
const erreur = (sujet, competence, b) => G._errorQuestion({ sujet, competence, intro: b.intro, lignes: b.l, fausse: b.f, pourquoi: b.p, correction: b.c, indice: b.i, indice2: b.i2 });
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
const cl = (k) => (String(k).length > 1 ? r`\overline{${k}}` : r`\bar{${k}}`);
const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;
const ZxZ = (a, b) => r`${ZZ(a)} \times ${ZZ(b)}`, U = (n) => r`(${ZZ(n)})^{\times}`;
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const binom = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / fact(k) / fact(n - k)));
const facteurs = (n) => { const out = []; for (let p = 2; n > 1; p++) { let a = 0; while (n % p === 0) { n /= p; a++; } if (a) out.push([p, a]); } return out; };
const intervalle = (a, b, ga, gb) => r`${ga ? '[' : ']'}${a} ; ${b}${gb ? ']' : '['}`;
const repF = (l) => `(${l.map(([n, d]) => qa(n, d)).join(';')})`;
const PREUVES_ETAPES = [
{ t: r`**Convergence dominée.** Si $f_n \to f$ presque partout et s'il existe $g$ intégrable telle que $|f_n| \le g$ presque partout pour tout $n$, alors $\int |f_n - f|\,d\mu \to 0$.`,
l: [r`À la limite dans $|f_n| \le g$, on obtient $|f| \le g$ presque partout.`, r`On pose $h_n = 2g - |f_n - f|$. On a $|f_n - f| \le |f_n| + |f| \le 2g$, donc $h_n \ge 0$, et $h_n \to 2g$ presque partout.`, r`Le lemme de Fatou donne $\int 2g\,d\mu \le \liminf \int h_n\,d\mu$.`, r`On soustrait $\int 2g\,d\mu$ des deux côtés, avec $\int h_n\,d\mu = \int 2g\,d\mu - \int |f_n - f|\,d\mu$ : il reste $\limsup \int |f_n - f|\,d\mu \le 0$.`],
h: [[r`la fonction $g$ est d'intégrale finie`, 4, r`Développer $\int h_n\,d\mu$, puis soustraire $\int 2g\,d\mu$ des deux côtés, demande que ce nombre soit fini. Avec $+\infty$ des deux côtés, l'inégalité ne dirait rien.`], [r`les fonctions auxquelles on applique le lemme de Fatou sont positives`, 3, r`Le lemme de Fatou est utilisé à l'étape $3$. Sa condition de positivité a été préparée à l'étape précédente.`]] },
{ t: r`**Théorème de Baire.** Dans un espace métrique complet $E$, toute intersection d'une suite $(U_n)$ d'ouverts denses est dense. On part d'une boule ouverte $B$, et l'on cherche un point commun à $B$ et à tous les $U_n$.`,
l: [r`$U_0 \cap B$ est un ouvert non vide : il contient une boule fermée $B_f(x_0, r_0)$ avec $0 < r_0 \le 1$.`, r`De proche en proche, $U_{n+1} \cap B(x_n, r_n)$ contient une boule fermée $B_f(x_{n+1}, r_{n+1})$ avec $0 < r_{n+1} \le 2^{-(n+1)}$.`, r`Pour $p, q \ge n$, $x_p$ et $x_q$ sont dans $B_f(x_n, r_n)$, donc $d(x_p, x_q) \le 2r_n \le 2 \times 2^{-n}$ : la suite $(x_n)$ est de Cauchy.`, r`Cette suite converge donc vers un point $x$ de $E$.`, r`Pour $n$ fixé, $x$ est limite de points de $B_f(x_n, r_n)$, donc $x \in B_f(x_n, r_n) \subset U_n$. De même, $x \in B$.`],
h: [[r`$E$ est complet`, 4, r`L'étape $3$ montre que la suite est de Cauchy. La complétude permet d'en déduire qu'elle converge.`], [r`chaque ouvert de la suite est dense`, 1, r`Dès la première étape, la densité de $U_0$ assure que $U_0 \cap B$ n'est pas vide. Elle sert de nouveau à l'étape $2$ pour les ouverts suivants.`], [r`les boules choisies sont fermées`, 5, r`Une limite de points d'une boule fermée reste dans cette boule. Avec des boules ouvertes, $x$ pourrait être sur le bord, donc hors de $U_n$.`], [r`les rayons tendent vers $0$`, 3, r`C'est ce qui rend la suite des centres de Cauchy : $d(x_p, x_q) \le 2r_n$, qui tend vers $0$.`]] },
{ t: r`**Théorème de Banach-Steinhaus.** Soit $E$ un espace de Banach et $(T_i)$ une famille d'applications linéaires continues de $E$ dans $F$, bornée en chaque point : $\sup_i \|T_i(x)\| < +\infty$ pour tout $x$. Alors $\sup_i \|T_i\| < +\infty$.`,
l: [r`Pour $n \ge 1$, soit $F_n = \{x \in E \mid \|T_i(x)\| \le n \text{ pour tout } i\}$. C'est une intersection d'images réciproques de fermés, donc un fermé.`, r`Tout $x \in E$ est dans l'un de ces ensembles : $E = \bigcup_n F_n$.`, r`D'après le théorème de Baire, l'un d'eux, $F_{n_0}$, contient une boule fermée $B_f(x_0, \rho)$ avec $\rho > 0$.`, r`Pour $\|u\| \le 1$ et pour tout $i$ : $\rho\,\|T_i(u)\| = \|T_i(x_0 + \rho u) - T_i(x_0)\| \le 2n_0$.`, r`Donc $\|T_i\| \le \dfrac{2n_0}{\rho}$ pour tout $i$.`],
h: [[r`$E$ est complet`, 3, r`C'est l'hypothèse du théorème de Baire, que l'on applique à cette étape.`], [r`chaque $T_i$ est continue`, 1, r`Les $x \mapsto \|T_i(x)\|$ sont alors continues, et les ensembles $F_n$ sont fermés.`], [r`la famille est bornée en chaque point`, 2, r`Pour $x$ fixé, $\sup_i \|T_i(x)\|$ est fini : il est inférieur à un entier $n$, donc $x \in F_n$.`], [r`chaque $T_i$ est linéaire`, 4, r`On écrit $\rho T_i(u) = T_i(x_0 + \rho u) - T_i(x_0)$ : c'est la linéarité. Elle ramène la boule en $0$.`]] },
{ t: r`**Inversion locale, première partie.** Soit $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^{{1}}$, avec $f(0) = 0$ et $df(0) = \text{Id}$. Alors, pour $y$ assez proche de $0$, l'équation $f(x) = y$ a une unique solution $x$ dans une boule de centre $0$.`,
l: [r`On pose $\varphi_y(x) = x - f(x) + y$ : résoudre $f(x) = y$, c'est chercher un point fixe de $\varphi_y$. On a $d\varphi_y(0) = \text{Id} - df(0) = 0$.`, r`Il existe donc $\rho > 0$ tel que $\|d\varphi_y(x)\| \le \dfrac{1}{2}$ sur toute la boule $B_f(0, \rho)$.`, r`Par l'inégalité des accroissements finis, $\|\varphi_y(x) - \varphi_y(x')\| \le \dfrac{1}{2}\|x - x'\|$ sur cette boule.`, r`On en déduit $\|\varphi_y(x)\| \le \dfrac{\rho}{2} + \|y\| < \rho$ : la boule est envoyée dans elle-même.`, r`Le théorème du point fixe de Picard donne un unique $x \in B_f(0, \rho)$ tel que $\varphi_y(x) = x$.`],
h: [[r`$df$ est continue en $0$`, 2, r`On sait seulement que $d\varphi_y(0) = 0$. La continuité de $df$ permet de passer du point $0$ à une boule entière.`], [r`$df(0) = \text{Id}$`, 1, r`C'est ce qui donne $d\varphi_y(0) = 0$, point de départ de la contraction.`], [r`$\|y\| < \dfrac{\rho}{2}$`, 4, r`Cette condition assure que $\varphi_y$ envoie la boule dans elle-même. Sans elle, le théorème de Picard ne s'applique pas.`], [r`une boule est convexe`, 3, r`L'inégalité des accroissements finis demande que le segment $[x ; x']$ reste dans le domaine où la différentielle est majorée.`], [r`la boule fermée est complète`, 5, r`C'est une hypothèse du théorème de Picard, appliqué à cette étape.`]] },
{ t: r`**Existence d'un $p$-Sylow.** Soit $G$ un groupe d'ordre $p^\alpha m$, avec $p$ premier et $p \nmid m$. Alors $G$ a un sous-groupe d'ordre $p^\alpha$. On sait que $p$ ne divise pas $N = \binom{p^\alpha m}{p^\alpha}$.`,
l: [r`$G$ agit par translation sur l'ensemble de ses parties à $p^\alpha$ éléments, qui a $N$ éléments.`, r`L'une des orbites, celle d'une partie $A$, a un cardinal non divisible par $p$.`, r`Soit $H$ le stabilisateur de $A$. On a $|G| = |\mathcal{O}_A| \times |H|$. Comme $p^\alpha$ est premier avec $|\mathcal{O}_A|$, il divise $|H|$.`, r`Soit $a \in A$. Pour tout $h \in H$, $ha \in A$, et l'application $h \mapsto ha$ est injective. Donc $|H| \le p^\alpha$.`, r`Finalement, $|H| = p^\alpha$ : $H$ est un $p$-Sylow.`],
h: [[r`$p$ ne divise pas $N$`, 2, r`$N$ est la somme des cardinaux des orbites. S'ils étaient tous divisibles par $p$, $N$ le serait aussi.`], [r`on peut simplifier par $a$ dans un groupe`, 4, r`$ha = h'a$ entraîne $h = h'$ : c'est l'injectivité, qui donne $|H| \le |A|$.`], [r`$\mathcal{O}_A$ a un cardinal non divisible par $p$`, 3, r`L'étape $2$ l'établit. L'étape $3$ l'utilise : $p^\alpha$ divise $|\mathcal{O}_A| \times |H|$ et est premier avec $|\mathcal{O}_A|$, donc il divise $|H|$ (théorème de Gauss).`]] }
];
const etapeHypothese = () => {
const P = pick(PREUVES_ETAPES), [h, n, p] = pick(P.h);
return exo({
title: 'À quelle étape sert l\'hypothèse', skill: 'Repérer où une hypothèse intervient dans une démonstration',
statement: `${P.t}\n\n${P.l.map((s, i) => `**Étape ${i + 1}.** ${s}`).join('\n\n')}\n\n**À quelle étape utilise-t-on pour la première fois le fait suivant : ${h} ?**\n\n*Écrire le numéro de l'étape.*`,
answer: String(n), placeholder: 'Un numéro',
hint1: 'Pour chaque étape, demande-toi quel théorème ou quelle propriété justifie le passage à la ligne suivante.', hint2: 'Supprime le fait en question, et relis la preuve depuis le début : quelle est la première phrase que tu ne peux plus justifier ?',
solution: `Le fait « ${h} » sert à l'**étape ${n}**.\n\n${p}`
});
};
const IDEES = [
[r`le théorème de convergence dominée, à partir du lemme de Fatou`, r`Travailler avec les fonctions positives $2g - |f_n - f|$`, r`Le lemme de Fatou demande des fonctions positives. La domination donne $|f_n - f| \le 2g$.`],
[r`le théorème de Baire`, r`Emboîter des boules fermées dont les rayons tendent vers $0$`, r`Les centres forment une suite de Cauchy, et la limite est dans toutes les boules.`],
[r`le théorème de Banach-Steinhaus`, r`Appliquer le théorème de Baire aux fermés $F_n = \{x \mid \|T_i(x)\| \le n \text{ pour tout } i\}$`, r`Une boule entière où la même borne convient, puis la linéarité : on obtient une borne sur la boule unité.`, [1, 8]],
[r`qu'une fonction $f$ de classe $\mathcal{C}^{{1}}$ avec $df(0) = \text{Id}$ est bijective près de $0$`, r`Chercher un point fixe de $x \mapsto x - f(x) + y$`, r`Cette application est contractante près de $0$, car sa différentielle y est nulle.`],
[r`qu'un groupe d'ordre $p^\alpha m$, avec $p \nmid m$, a un sous-groupe d'ordre $p^\alpha$`, r`Faire agir $G$ par translation sur ses parties à $p^\alpha$ éléments`, r`Une orbite a un cardinal non divisible par $p$. Le stabilisateur correspondant est le sous-groupe cherché.`],
[r`que deux $p$-Sylow $P$ et $Q$ sont conjugués`, r`Faire agir $Q$ par translation sur l'ensemble $G/P$`, r`Le nombre de classes n'est pas divisible par $p$ : il y a un point fixe $gP$, qui donne $Q = gPg^{-1}$.`, [6]],
[r`que le nombre de $p$-Sylow est congru à $1$ modulo $p$`, r`Faire agir un $p$-Sylow $P$ par conjugaison sur l'ensemble des $p$-Sylow`, r`Le nombre de points fixes est congru au nombre de $p$-Sylow, et $P$ est le seul point fixe.`, [4, 5]],
[r`que $p$ ne divise pas $\binom{p^\alpha m}{p^\alpha}$ quand $p \nmid m$`, r`Écrire ce nombre comme un produit de quotients et comparer les exposants de $p$`, r`Dans chaque quotient $\dfrac{p^\alpha m - j}{p^\alpha - j}$ avec $j \ge 1$, le numérateur et le dénominateur ont le même exposant de $p$.`],
[r`qu'une limite simple d'applications linéaires continues sur un espace de Banach est continue`, r`Montrer que la suite des normes est bornée, puis passer à la limite dans $\|T_k(x)\| \le M\|x\|$`, r`La suite converge en chaque point, donc elle est bornée en chaque point : Banach-Steinhaus donne $M$.`, [1, 2]]
];
const ideeDeDepart = () => {
const b = pick(IDEES), f = melange(IDEES.filter((x, i) => x !== b && !(b[3] || []).includes(i)));
return qcm({
title: 'Retrouver l\'idée d\'une démonstration', skill: 'Associer un théorème à l\'idée de sa preuve',
statement: `On veut démontrer ${b[0]}.\n\n**Quelle est l'idée de départ ?**`, options: [b[1], ...f.slice(0, 3).map((x) => x[1])],
explanations: ['', ...f.slice(0, 3).map((x) => `Cette idée sert à démontrer ${x[0]}. Compare avec ce que l'on cherche ici.`)],
hint1: 'De quels objets parle l\'énoncé : des fonctions, des boules, des applications linéaires, un groupe ?', hint2: 'Pour chaque idée proposée, demande-toi quel théorème elle permet d\'appliquer, et ce que l\'on obtient à la fin.',
solution: `L'idée est la suivante. ${b[1]}.\n\n${b[2]}`
});
};
const ordrePrfCourt = () => pick([
() => preuve('corollaire du théorème de Baire', r`Soit $E$ un espace métrique complet non vide, réunion d'une suite de fermés $(F_n)$. On veut démontrer que l'un des $F_n$ contient une boule ouverte.`, [
r`On suppose le contraire : aucun $F_n$ ne contient de boule ouverte. On pose $U_n = E \setminus F_n$.`,
r`Chaque $U_n$ est ouvert, et toute boule ouverte le rencontre : les $U_n$ sont des ouverts denses.`,
r`On applique le théorème de Baire à ces ouverts denses : leur intersection est dense, donc elle contient un point $x$.`,
r`Ce point $x$ n'est dans aucun $F_n$ : cela contredit $E = \bigcup F_n$.`
], r`Passer au complémentaire échange « ouvert dense » et « fermé sans boule ouverte ».`),
() => preuve('une limite simple d\'applications linéaires continues', r`Soit $E$ un espace de Banach et $(T_k)$ une suite d'applications linéaires continues telle que $T_k(x) \to T(x)$ pour tout $x \in E$. On veut démontrer que $T$ est linéaire et continue.`, [
r`On fixe $x$. La suite $(T_k(x))$ converge, donc elle est bornée.`,
r`Cela vaut pour chaque $x$ et $E$ est un espace de Banach : le théorème de Banach-Steinhaus donne $M = \sup_k \|T_k\| < +\infty$.`,
r`Avec ce nombre $M$, on a $\|T_k(x)\| \le M\|x\|$ pour tout $k$ et tout $x$.`,
r`On fait tendre $k$ vers $+\infty$ dans cette inégalité : $\|T(x)\| \le M\|x\|$.`,
r`Comme $T$ est linéaire, par passage à la limite, cette dernière majoration signifie qu'elle est continue, avec $\|T\| \le M$.`
], r`Pour des fonctions quelconques, une limite simple de fonctions continues n'est pas toujours continue.`),
() => preuve('un p-Sylow unique est distingué', r`Soit $G$ un groupe fini qui a un unique $p$-Sylow $P$. On veut démontrer que $P$ est distingué.`, [
r`Soit $g \in G$. On considère $gPg^{-1}$.`,
r`La conjugaison par $g$ est un automorphisme de $G$ : $gPg^{-1}$ est donc un sous-groupe de même cardinal que $P$.`,
r`Par ce calcul de cardinal, $gPg^{-1}$ est aussi un $p$-Sylow de $G$.`,
r`Il n'y en a qu'un, donc $gPg^{-1} = P$. Comme $g$ est quelconque, $P$ est distingué.`
], r`C'est l'outil principal pour montrer qu'un groupe n'est pas simple.`),
() => preuve('la réciproque locale est lipschitzienne', r`On suppose que $\varphi(x) = x - f(x)$ est $\frac{1}{2}$-lipschitzienne sur une boule où $f$ est injective, de réciproque $g$. On veut démontrer que $g$ est $2$-lipschitzienne.`, [
r`Pour $x$ et $x'$ dans la boule, on écrit $x - x' = \big(\varphi(x) - \varphi(x')\big) + \big(f(x) - f(x')\big)$.`,
r`On prend les normes dans cette égalité : $\|x - x'\| \le \dfrac{1}{2}\|x - x'\| + \|f(x) - f(x')\|$.`,
r`On retranche $\dfrac{1}{2}\|x - x'\|$ des deux côtés, puis on double : $\|x - x'\| \le 2\|f(x) - f(x')\|$.`,
r`On choisit $x = g(y)$ et $x' = g(y')$ dans cette dernière inégalité : $\|g(y) - g(y')\| \le 2\|y - y'\|$.`
], r`Une application proche de l'identité ne peut pas écraser les distances : sa réciproque les contrôle.`)
])();
const DOM_VRAI = [
propo(r`$f_n(x) = \cos(nx)e^{-x}$ sur $[0 ; +\infty[$, avec $g(x) = e^{-x}$`, true, r`$|\cos| \le 1$, et $e^{-x}$ est intégrable sur $[0 ; +\infty[$. (Les $f_n$ ne convergent pas, mais la domination est correcte.)`),
propo(r`$f_n(x) = x^n$ sur $[0 ; 1]$, avec $g(x) = 1$`, true, r`$0 \le x^n \le 1$, et une constante est intégrable sur un intervalle borné.`),
propo(r`$f_n(x) = \dfrac{n\sin(x/n)}{1 + x^4}$ sur $[0 ; +\infty[$, avec $g(x) = \dfrac{x}{1 + x^4}$`, true, r`$|\sin(t)| \le t$ pour $t \ge 0$, donc $|n\sin(x/n)| \le x$. En $+\infty$, $g(x)$ est équivalente à $\dfrac{1}{x^3}$ : $g$ est intégrable.`),
propo(r`$f_n(x) = \dfrac{1}{1 + nx^2}$ sur $[1 ; +\infty[$, avec $g(x) = \dfrac{1}{x^2}$`, true, r`$1 + nx^2 \ge x^2$ pour $n \ge 1$, et $\dfrac{1}{x^2}$ est intégrable sur $[1 ; +\infty[$.`),
propo(r`$f_n(x) = \dfrac{\sin(nx)}{\sqrt{x}}$ sur $]0 ; 1]$, avec $g(x) = \dfrac{1}{\sqrt{x}}$`, true, r`$|\sin| \le 1$, et $\dfrac{1}{\sqrt{x}}$ est intégrable sur $]0 ; 1]$ : son intégrale vaut $2$.`),
propo(r`$f_n(x) = \dfrac{e^{-x^2/n}}{1 + x^2}$ sur $\mathbb{R}$, avec $g(x) = \dfrac{1}{1 + x^2}$`, true, r`L'exponentielle est au plus $1$, et $g$ est intégrable, d'intégrale $\pi$.`)
], DOM_FAUX = [
propo(r`$f_n(x) = \dfrac{\cos(nx)}{x}$ sur $[1 ; +\infty[$, avec $g(x) = \dfrac{1}{x}$`, false, r`La majoration est vraie, mais $\dfrac{1}{x}$ n'est pas intégrable sur $[1 ; +\infty[$.`),
propo(r`$f_n(x) = nx^n$ sur $[0 ; 1]$, avec $g(x) = n$`, false, r`Cette « domination » dépend de $n$. Il faut une seule fonction $g$ pour tous les $n$.`),
propo(r`$f_n(x) = ne^{-nx}$ sur $]0 ; 1]$, avec $g(x) = 1$`, false, r`La majoration est fausse : $f_2\left(\frac{1}{10}\right) = 2e^{-0{,}2} > 1$.`),
propo(r`$f_n = \mathbf{1}_{[n ; n+1]}$ sur $\mathbb{R}$, avec $g(x) = 1$`, false, r`$g = 1$ n'est pas intégrable sur $\mathbb{R}$. D'ailleurs, $f_n \to 0$, mais $\int f_n = 1$.`),
propo(r`$f_n(x) = \dfrac{\sin(nx)}{x}$ sur $]0 ; 1]$, avec $g(x) = \dfrac{1}{x}$`, false, r`$\dfrac{1}{x}$ n'est pas intégrable sur $]0 ; 1]$.`),
propo(r`$f_n(x) = \left(1 + \dfrac{x}{n}\right)^ne^{-x}$ sur $[0 ; +\infty[$, avec $g(x) = 1$`, false, r`On a bien $0 \le f_n \le 1$, mais $1$ n'est pas intégrable sur $[0 ; +\infty[$.`)
];
const domination = () => juger({
titre: 'Reconnaître une domination correcte', competence: 'Vérifier l\'hypothèse de domination', sujet: r`Pour $n \ge 1$, les propositions justes sont celles où la fonction $g$ vérifie **l'hypothèse de domination** du théorème de convergence dominée.`, vrai: DOM_VRAI, faux: DOM_FAUX,
indice: r`Trois points à contrôler : $|f_n| \le g$ pour tout $n$, $g$ ne dépend pas de $n$, et un troisième. Lequel ?`, indice2: r`$g$ doit être intégrable : $\dfrac{1}{x^a}$ l'est sur $[1 ; +\infty[$ si $a > 1$, et sur $]0 ; 1]$ si $a < 1$.`
});
const constanteInversion = () => {
let a, b; do { b = rnd(3, 9); a = rnd(1, b - 1); } while (pgcd(a, b) > 1); const rho = rnd(1, 6), R = [[(b - a) * rho, b], [b, b - a]];
return exo({
title: 'Refaire la preuve de l\'inversion locale avec un autre rapport', skill: 'Suivre une constante dans une démonstration',
statement: r`Soit $f$ de classe $\mathcal{C}^{{1}}$ avec $f(0) = 0$. On suppose que $\|\text{Id} - df(x)\| \le ${ff(a, b)}$ pour tout $x \in B_f(0, ${rho})$. On reprend la preuve du théorème d'inversion locale avec $\varphi_y(x) = x - f(x) + y$.

**Donner le plus grand rayon $s$ pour lequel la preuve montre que $f(x) = y$ a une unique solution dans $B_f(0, ${rho})$ dès que $\|y\| < s$, puis la constante de Lipschitz $C$ qu'elle donne pour la réciproque.**

*Écrire le couple $(s ; C)$.*`,
answer: repF(R), placeholder: '(s ; C)',
hint1: r`À quelle condition sur $\|y\|$ la boule est-elle envoyée dans elle-même par $\varphi_y$ ?`, hint2: r`$\|\varphi_y(x)\| \le k\rho + \|y\|$ avec $k = ${ff(a, b)}$ et $\rho = ${rho}$. Pour la réciproque : $\|x - x'\| \le k\|x - x'\| + \|f(x) - f(x')\|$.`,
solution: r`On note $k = ${ff(a, b)}$ et $\rho = ${rho}$.

**Contraction.** La boule est convexe. L'inégalité des accroissements finis montre que $\varphi_y$ est $k$-lipschitzienne, et $k < 1$.

**Boule stable.** $\|\varphi_y(x)\| \le \|\varphi_y(x) - \varphi_y(0)\| + \|\varphi_y(0)\| \le k\rho + \|y\|$. C'est inférieur à $\rho$ dès que $\|y\| < (1 - k)\rho = ${ff(...R[0])}$. La boule fermée est complète : le théorème de Picard donne une unique solution. Donc $s = ${ff(...R[0])}$.

**Réciproque.** De $x - x' = \big(\varphi_y(x) - \varphi_y(x')\big) + \big(f(x) - f(x')\big)$, on tire $(1 - k)\|x - x'\| \le \|f(x) - f(x')\|$. Donc $C = \dfrac{1}{1 - k} = ${ff(...R[1])}$.

**Contrôle.** Avec $k = \dfrac{1}{2}$, on retrouve les constantes du cours : $\dfrac{\rho}{2}$ et $2$.`
});
};
const borneSteinhaus = () => {
let n0, m0, p, q; do { n0 = rnd(2, 12); m0 = rnd(1, n0 - 1); p = rnd(1, 4); q = rnd(2, 9); } while (pgcd(p, q) > 1 || p >= q);
const R = [(n0 + m0) * q, p];
return exo({
title: 'Suivre la constante dans la preuve de Banach-Steinhaus', skill: 'Reproduire l\'étape de linéarité',
statement: r`Soit $(T_i)$ une famille d'applications linéaires continues sur un espace de Banach $E$. On sait que, pour tout $i$ :

• $\|T_i(x)\| \le ${n0}$ pour tout $x$ de la boule fermée $B_f(x_0, \rho)$, avec $\rho = ${ff(p, q)}$ ;

• $\|T_i(x_0)\| \le ${m0}$.

**Quelle majoration de $\|T_i\|$ obtient-on en adaptant la fin de la preuve du théorème de Banach-Steinhaus ?**

*Écrire le nombre $C$ tel que $\|T_i\| \le C$.*`,
answer: qa(...R), placeholder: 'Un nombre',
hint1: r`Pour $\|u\| \le 1$, écris $\rho T_i(u)$ comme une différence de deux valeurs de $T_i$ dans la boule.`, hint2: r`$\rho T_i(u) = T_i(x_0 + \rho u) - T_i(x_0)$. Les deux termes n'ont pas la même majoration.`,
solution: r`Soit $\|u\| \le 1$. Le point $x_0 + \rho u$ est dans la boule $B_f(x_0, \rho)$. Par linéarité,

$\rho\,\|T_i(u)\| = \|T_i(x_0 + \rho u) - T_i(x_0)\| \le \|T_i(x_0 + \rho u)\| + \|T_i(x_0)\| \le ${n0} + ${m0} = ${n0 + m0}$.

Donc $\|T_i(u)\| \le ${n0 + m0} \div ${ff(p, q)} = ${ff(...R)}$ pour tout $u$ de la boule unité : $C = ${ff(...R)}$.

Dans le cours, on majore aussi $\|T_i(x_0)\|$ par $n_0$, ce qui donne $\dfrac{2n_0}{\rho}$. Ici, on a une information plus précise au centre, donc une meilleure constante. L'essentiel reste que $C$ ne dépend pas de $i$.`
});
};
const rangBaire = () => {
const b = rnd(2, 5), a = rnd(1, 4), M = pick([10, 20, 50, 100, 200, 500, 1000]); let n = 0; while (2 * a * M > b ** n) n++;
const g3 = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, r`\,`);
return exo({
title: 'Contrôler les boules emboîtées de la preuve de Baire', skill: 'Démontrer qu\'une suite est de Cauchy',
statement: r`Dans la preuve du théorème de Baire, on construit des boules fermées emboîtées $B_f(x_n, r_n)$ avec, cette fois, $r_n = \dfrac{${a}}{${b}^n}$.

**Quel est le plus petit rang $n$ pour lequel la preuve garantit $d(x_p, x_q) \le \dfrac{1}{${g3(M)}}$ pour tous $p, q \ge n$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Si $p, q \ge n$, dans quelle boule sont les deux centres $x_p$ et $x_q$ ?`, hint2: r`Deux points de $B_f(x_n, r_n)$ sont à distance au plus $2r_n$, d'après l'inégalité triangulaire.`,
solution: r`Les boules sont emboîtées : pour $p, q \ge n$, $x_p$ et $x_q$ sont dans $B_f(x_n, r_n)$. En passant par le centre,

$d(x_p, x_q) \le d(x_p, x_n) + d(x_n, x_q) \le 2r_n = \dfrac{${2 * a}}{${b}^n}$.

On cherche le premier $n$ tel que $\dfrac{${2 * a}}{${b}^n} \le \dfrac{1}{${g3(M)}}$, c'est-à-dire $${b}^n \ge ${g3(2 * a * M)}$.

$${b}${n > 2 ? `^{${n - 1}}` : ''} = ${g3(b ** (n - 1))}$ ne suffit pas, et $${b}^${n > 9 ? `{${n}}` : n} = ${g3(b ** n)}$ suffit : $n = ${n}$.

**Ce qui compte.** Un tel rang existe pour toute précision, car $r_n \to 0$ : la suite des centres est de Cauchy. C'est ensuite la complétude qui donne la limite.`
});
};
const valuationBinomiale = () => {
let p, al, be, m; do { p = pick([2, 2, 3, 3, 5, 7]); al = rnd(2, 5); be = rnd(1, al); m = rnd(2, 11); } while (m % p === 0 || p ** al * m > 3000 || p ** be < 3);
const n = p ** al * m, k = p ** be;
return exo({
title: 'Adapter le lemme arithmétique de Sylow', skill: 'Réutiliser l\'argument d\'une démonstration',
statement: r`On note $v_p(k)$ l'exposant de $p$ dans la décomposition de $k$ en facteurs premiers. Soit $N = \dbinom{${n}}{${k}}$, où $${n} = ${p}^${al} \times ${m}$${be > 1 ? ` et $${k} = ${p}^${be}$` : ''}.

**En adaptant la preuve du lemme arithmétique, calculer $v_{${p}}(N)$.**`,
answer: String(al - be), placeholder: 'Un entier',
hint1: r`Écris $N$ comme le produit des quotients $\dfrac{${n} - j}{${k} - j}$ pour $j$ de $0$ à $${k - 1}$.`, hint2: r`Pour $1 \le j < ${k}$, compare $v_{${p}}(${n} - j)$ et $v_{${p}}(${k} - j)$ avec $v_{${p}}(j)$. Il reste le quotient $j = 0$.`,
solution: r`$N = \displaystyle\prod_{j=0}^{${k - 1}} \dfrac{${n} - j}{${k} - j}$.

**Pour $j \ge 1$.** Comme $1 \le j < ${k}$, $v_{${p}}(j) < ${be}$. Donc $v_{${p}}(${n} - j) = v_{${p}}(j)$ et $v_{${p}}(${k} - j) = v_{${p}}(j)$ : dans ces quotients, les puissances de $${p}$ se compensent.

**Pour $j = 0$.** Le quotient est $\dfrac{${n}}{${k}} = ${n / k}$${al === be ? '' : r`, avec $${n / k} = ${al - be > 1 ? `${p}^${al - be}` : p} \times ${m}$`}, d'exposant $${al - be}$.

**Conclusion.** $v_{${p}}(N) = ${al - be}$. ${al === be ? r`C'est le cas du lemme : $${p}$ ne divise pas $N$, et la preuve d'existence d'un $${p}$-Sylow peut commencer.` : r`$${p}$ divise $N$ : le début de la preuve de Sylow, qui cherche une orbite de cardinal non divisible par $${p}$, ne s'applique donc pas tel quel aux parties à $${k}$ éléments.`}`
});
};
const CONTRE = [
[r`Si $f_n \to f$ en tout point de $[0 ; 1]$, avec des fonctions intégrables, alors $\int f_n \to \int f$.`, r`$f_n$ égale à $n$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs`, [r`$f_n(x) = x^n$`, r`$f_n$ égale à $1$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs`, r`$f_n(x) = \dfrac{\cos(nx)}{n}$`],
r`$f_n \to 0$ en tout point, mais $\int f_n = 1$ : il manque la domination. Dans les autres exemples, les intégrales tendent bien vers $0$, et l'on peut dominer par $1$.`,
[r`Les intégrales valent $\frac{1}{n + 1}$ et tendent vers $0$ : elles tendent bien vers l'intégrale de la limite.`,
r`Les intégrales valent $\frac{1}{n}$ et tendent vers $0$, comme la suite $(f_n)$ en tout point : la conclusion est vraie.`,
r`$|f_n| \le \frac{1}{n}$ : les intégrales tendent vers $0$, et la conclusion est vraie.`]],
[r`Si $|f_n| \le 1$ et $f_n \to f$ en tout point de $\mathbb{R}$, avec des fonctions intégrables, alors $\int f_n \to \int f$.`, r`$f_n = \mathbf{1}_{[n ; n+1]}$`, [r`$f_n = \dfrac{1}{n^2}\mathbf{1}_{[0 ; n]}$`, r`$f_n = \mathbf{1}_{[0 ; 1/n]}$`, r`$f_n = \dfrac{1}{n}\mathbf{1}_{[0 ; 1]}$`],
r`$f_n \to 0$ en tout point, mais $\int f_n = 1$. Une constante ne domine pas correctement sur $\mathbb{R}$ : elle n'est pas intégrable. Pour les trois autres suites, $\int f_n = \dfrac{1}{n} \to 0$.`,
[r`L'intégrale vaut $\frac{1}{n}$ et tend vers $0$ : la conclusion est vraie, même si le support s'étale.`,
r`L'intégrale vaut $\frac{1}{n}$ et tend vers $0$ : la conclusion est vraie pour cette suite.`,
r`L'intégrale vaut $\frac{1}{n}$ et tend vers $0$ : la conclusion est vraie pour cette suite.`]],
[r`Dans tout espace métrique, une intersection d'une suite d'ouverts denses est dense.`, r`$E = \mathbb{Q} = \{q_0, q_1, \dots\}$ et $U_n = \mathbb{Q} \setminus \{q_n\}$`, [r`$E = \mathbb{R}$ et $U_n = \mathbb{R} \setminus \{n\}$`, r`$E = ]0 ; 1[$ et $U_n = E \setminus \left\{\frac{1}{n + 2}\right\}$`, r`$E = \mathbb{Q}$ et $U_n = \mathbb{Q} \setminus \{n\}$`],
r`L'intersection est vide : il manque la complétude. Dans les autres exemples, l'intersection reste dense, même quand $E$ n'est pas complet : le théorème donne une condition suffisante.`,
[r`On retire de $\mathbb{R}$ les entiers naturels : ce qui reste est encore dense. La conclusion est vraie.`,
r`On retire de $]0 ; 1[$ les points $\frac{1}{n + 2}$ : ce qui reste est encore dense. La conclusion est vraie.`,
r`On retire de $\mathbb{Q}$ les entiers naturels : ce qui reste est encore dense dans $\mathbb{Q}$. La conclusion est vraie.`]],
[r`Une famille d'applications linéaires continues bornée en chaque point d'un espace normé est bornée en norme.`, r`$E = \mathbb{R}[X]$ avec $\|P\| = \max |a_k|$, et $T_n(P) = na_n$`, [r`$E = \mathbb{R}[X]$ avec $\|P\| = \max |a_k|$, et $T_n(P) = a_n$`, r`$E = \ell^2$, et $T_n(x) = nx_n$`, r`$E = \ell^2$, et $T_n(x) = x_n$`],
r`Pour $P$ fixé, $na_n = 0$ dès que $n > \deg P$, mais $\|T_n\| = n$ : il manque la complétude. Sur $\ell^2$, $T_n(x) = nx_n$ n'est pas bornée en chaque point : prendre $x_n = n^{-3/4}$ pour $n \ge 1$. Les deux autres familles sont bornées en norme par $1$.`,
[r`Ici, $|a_n| \le \|P\|$ : la famille est bornée en norme par $1$. La conclusion est vraie.`,
r`Cette famille n'est pas bornée en chaque point : prends $x_n = n^{-3/4}$. L'hypothèse n'est pas vérifiée.`,
r`Ici, $|x_n| \le \|x\|$ : la famille est bornée en norme par $1$. La conclusion est vraie.`]],
[r`Si $f : \mathbb{R}^2 \to \mathbb{R}^2$ est de classe $\mathcal{C}^{{1}}$ et si $df$ est inversible en tout point, alors $f$ est injective.`, r`$f(x, y) = (e^x\cos y ; e^x\sin y)$`, [r`$f(x, y) = (x^3 ; y)$`, r`$f(x, y) = (x + y ; x - y)$`, r`$f(x, y) = (x^2 ; y^2)$`],
r`Son jacobien est $e^{2x} \neq 0$, mais $f(x, y + 2\pi) = f(x, y)$ : le théorème d'inversion locale est seulement local. $(x^3 ; y)$ et $(x^2 ; y^2)$ ont une différentielle non inversible en $(0 ; 0)$, et $(x + y ; x - y)$ est bijective.`,
[r`La différentielle n'est pas inversible en $(0 ; 0)$, car $3x^2$ s'annule : l'hypothèse n'est pas vérifiée.`,
r`C'est une application linéaire bijective : elle est injective. La conclusion est vraie.`,
r`Cette application n'est pas injective, mais sa différentielle est nulle en $(0 ; 0)$ : l'hypothèse n'est pas vérifiée.`]],
[r`Si $f : \mathbb{R} \to \mathbb{R}$ est dérivable et si $f'(0) \neq 0$, alors $f$ est injective sur un intervalle ouvert contenant $0$.`, r`$f(x) = \dfrac{x}{2} + x^2\sin\left(\dfrac{1}{x}\right)$, avec $f(0) = 0$`, [r`$f(x) = x^3$`, r`$f(x) = |x|$`, r`$f(x) = x + x^2$`],
r`$f'(0) = \dfrac{1}{2}$, mais $f'$ change de signe aussi près de $0$ que l'on veut : il manque la continuité de $f'$. $x^3$ a une dérivée nulle en $0$, $|x|$ n'y est pas dérivable, et $x + x^2$ est injective près de $0$.`,
[r`$f'(0) = 0$ : l'hypothèse n'est pas vérifiée. De plus, cette fonction est injective.`,
r`Cette fonction n'est pas dérivable en $0$ : l'hypothèse n'est pas vérifiée.`,
r`$f'(0) = 1$ et $f$ est strictement croissante près de $0$ : la conclusion est vraie.`]],
[r`Si $d$ divise l'ordre d'un groupe fini $G$, alors $G$ a un sous-groupe d'ordre $d$.`, r`$G = \mathfrak{A}_4$ et $d = 6$`, [r`$G = \mathfrak{S}_3$ et $d = 2$`, r`$G = \mathbb{Z}/12\mathbb{Z}$ et $d = 6$`, r`$G = \mathfrak{A}_4$ et $d = 4$`],
r`$\mathfrak{A}_4$ est d'ordre $12$ et n'a pas de sous-groupe d'ordre $6$. Sylow ne garantit que les puissances d'un nombre premier : $\mathfrak{A}_4$ a bien un sous-groupe d'ordre $4$.`,
[r`Une transposition engendre un sous-groupe d'ordre $2$ : la conclusion est vraie.`,
r`Un groupe cyclique a un sous-groupe pour chaque diviseur de son ordre : la conclusion est vraie.`,
r`Ce groupe a un sous-groupe d'ordre $4$, formé de l'identité et des doubles transpositions : la conclusion est vraie.`]],
[r`Dans un espace métrique complet, une intersection quelconque d'ouverts denses est dense.`, r`Les ouverts $\mathbb{R} \setminus \{x\}$, pour $x \in \mathbb{R}$`, [r`Les ouverts $\mathbb{R} \setminus \{q\}$, pour $q \in \mathbb{Q}$`, r`Les ouverts $\mathbb{R} \setminus \{n\}$, pour $n \in \mathbb{N}$`, r`Les ouverts $\left]-\frac{1}{n} ; \frac{1}{n}\right[$, pour $n \ge 1$`],
r`L'intersection est vide : le théorème de Baire ne parle que d'intersections **dénombrables**. En retirant $\mathbb{Q}$ ou $\mathbb{N}$, l'intersection reste dense. Les intervalles $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ ne sont pas denses.`,
[r`L'intersection est l'ensemble des irrationnels, qui est dense : la conclusion est vraie.`,
r`L'intersection est $\mathbb{R}$ privé des entiers naturels, qui est dense : la conclusion est vraie.`,
r`Ces intervalles ne sont pas denses dans $\mathbb{R}$ : l'hypothèse n'est pas vérifiée.`]]
];
const contreExemple = () => {
const [s, b, f, p, mess] = pick(CONTRE);
return qcm({
title: 'Choisir le contre-exemple', skill: 'Montrer qu\'une hypothèse est indispensable',
statement: r`L'énoncé suivant est **faux** : il manque une hypothèse.

« ${s} »

**Quel exemple le prouve ?**`, options: [b, ...f], explanations: ['', ...mess],
hint1: 'Un contre-exemple vérifie toutes les hypothèses de l\'énoncé, mais pas sa conclusion.', hint2: 'Pour chaque exemple, vérifie d\'abord les hypothèses. S\'il en manque une, il ne prouve rien. Regarde ensuite la conclusion.',
solution: `**${b}** convient.\n\n${p}`
});
};
const VAR_VRAI = [
propo(r`Dans la preuve de Baire, on peut imposer $r_n \le \dfrac{1}{n + 1}$ au lieu de $r_n \le 2^{-n}$.`, true, r`Il suffit que $r_n \to 0$ : la suite des centres est encore de Cauchy, car $d(x_p, x_q) \le 2r_n$ pour $p, q \ge n$.`),
propo(r`Dans la preuve de l'inversion locale, on peut remplacer la constante $\dfrac{1}{2}$ par $\dfrac{9}{10}$.`, true, r`Toute constante $k < 1$ convient. On prend alors $\|y\| < (1 - k)\rho$, et la réciproque est $\dfrac{1}{1 - k}$-lipschitzienne.`),
propo(r`La convergence dominée reste vraie si la domination $|f_n| \le g$ n'a lieu qu'à partir d'un certain rang.`, true, r`Les premiers termes d'une suite ne changent pas sa limite : on applique le théorème à la suite $(f_n)_{n \ge N}$.`),
propo(r`Dans le théorème de Banach-Steinhaus, l'espace d'arrivée $F$ n'a pas besoin d'être complet.`, true, r`La complétude ne sert que dans $E$, pour appliquer le théorème de Baire.`),
propo(r`La preuve du théorème d'inversion locale s'adapte à une fonction $f : U \to E$ de classe $\mathcal{C}^{{1}}$ sur un ouvert d'un espace de Banach $E$, si $df(a)$ est inversible de réciproque continue.`, true, r`Elle utilise le théorème du point fixe dans une boule fermée, qui est complète, et la série géométrique d'applications linéaires.`),
propo(r`Dans la preuve du premier théorème de Sylow, le stabilisateur de toute partie à $p^\alpha$ éléments a au plus $p^\alpha$ éléments.`, true, r`L'application $h \mapsto ha$ est injective du stabilisateur dans la partie, quelle que soit cette partie.`)
], VAR_FAUX = [
propo(r`La convergence dominée reste vraie si l'on a seulement $|f_n| \le g_n$, avec des $g_n$ intégrables et $\int g_n \le 1$.`, false, r`Sur $[0 ; 1]$, avec $f_n = g_n$ égale à $n$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs, $f_n \to 0$ mais $\int f_n = 1$.`),
propo(r`Le théorème de Banach-Steinhaus reste vrai si l'on suppose $F$ complet au lieu de $E$.`, false, r`Sur $\mathbb{R}[X]$, à valeurs dans $\mathbb{R}$ complet, $T_n(P) = na_n$ est un contre-exemple.`),
propo(r`Dans la preuve du premier théorème de Sylow, le stabilisateur de n'importe quelle partie à $p^\alpha$ éléments est un $p$-Sylow.`, false, r`Il faut une partie dont l'orbite a un cardinal non divisible par $p$. Dans $\mathbb{Z}/6\mathbb{Z}$, la partie $\{\bar{0}, \bar{1}\}$ a pour stabilisateur $\{\bar{0}\}$, alors qu'un $2$-Sylow a $2$ éléments.`),
propo(r`Dans la preuve de l'inversion locale, il est inutile de vérifier que la boule est envoyée dans elle-même, car $\varphi_y$ est contractante.`, false, r`Le théorème de Picard concerne une application d'un espace complet **dans lui-même**. Pour $f = \text{Id}$ et $\|y\| > \rho$, il n'y a pas de solution dans la boule.`),
propo(r`Si les conditions $n_p \mid m$ et $n_p \equiv 1 \pmod p$ autorisent plusieurs valeurs, chacune est le nombre de $p$-Sylow de tout groupe de cet ordre.`, false, r`Pour $|G| = 12$ et $p = 3$, les valeurs $1$ et $4$ sont autorisées. $\mathbb{Z}/12\mathbb{Z}$ a un seul $3$-Sylow, et $\mathfrak{A}_4$ en a quatre.`),
propo(r`Dans la preuve de Baire, on peut remplacer les boules fermées par des boules ouvertes $B(x_n, r_n) \subset U_n$ sans rien changer d'autre.`, false, r`La limite des centres peut alors se trouver sur le bord de toutes les boules, donc hors de $U_n$.`)
];
const variantes = () => juger({
titre: 'Modifier une preuve : ce qui reste vrai', competence: 'Comprendre le rôle de chaque choix dans une preuve', sujet: r`Les notations sont celles des preuves du cours : boules $B_f(x_n, r_n)$ pour Baire, $\varphi_y(x) = x - f(x) + y$ pour l'inversion locale, $|G| = p^\alpha m$ avec $p \nmid m$ pour Sylow.`, vrai: VAR_VRAI, faux: VAR_FAUX,
indice: 'Retrouve la ligne de la preuve où intervient l\'élément modifié. Que doit-elle fournir à la ligne suivante ?', indice2: 'Si tu penses qu\'une modification est interdite, cherche un contre-exemple. Sinon, réécris la ligne avec la nouvelle hypothèse.'
});
const PRF_ERREURS = [
{ intro: r`Sur $]0 ; 1]$, soit $f_n$ la fonction égale à $n$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs.`,
l: [r`Pour tout $x \in ]0 ; 1]$, $f_n(x) \to 0$, car $f_n(x) = 0$ dès que $n > \dfrac{1}{x}$.`, r`On pose $g_n = f_n$. On a $|f_n| \le g_n$, et chaque $g_n$ est intégrable.`, r`L'hypothèse de domination est donc vérifiée, et $\int f_n \to 0$.`],
f: 3, p: r`Une domination est **une seule** fonction $g$ intégrable, valable pour tous les $n$. Ici, $g_n$ dépend de $n$.`, c: r`$\int f_n = n \times \dfrac{1}{n} = 1$ pour tout $n$ : les intégrales ne tendent pas vers $0$.`,
i: r`Calcule directement $\int f_n$.`, i2: r`Relis l'hypothèse de domination : que faut-il dire de la dépendance en $n$ ?` },
{ intro: r`Un étudiant étudie $f_n = \mathbf{1}_{[n ; n+1]}$ sur $\mathbb{R}$.`,
l: [r`Pour $x$ fixé, $f_n(x) = 0$ dès que $n > x$, donc $f_n \to 0$ en tout point.`, r`On a $|f_n| \le g$ avec $g = 1$, qui ne dépend pas de $n$.`, r`$g$ est continue et bornée, donc intégrable sur $\mathbb{R}$.`, r`Par convergence dominée, $\int f_n \to 0$.`],
f: 3, p: r`Une fonction continue et bornée est intégrable sur un segment, mais pas toujours sur $\mathbb{R}$. Ici, $\int_{\mathbb{R}} 1 = +\infty$.`, c: r`$\int f_n = 1$ pour tout $n$. Aucune fonction intégrable ne domine toutes les $f_n$, car elle serait supérieure ou égale à $1$ sur $[1 ; +\infty[$.`,
i: r`Quelle est la valeur de $\int f_n$ ?`, i2: r`Calcule $\int_{\mathbb{R}} g$.` },
{ intro: r`Un étudiant veut démontrer que $\mathbb{R}$ n'est pas complet.`,
l: [r`Pour $x \in \mathbb{R}$, $\{x\}$ est un fermé qui ne contient aucune boule ouverte.`, r`$\mathbb{R}$ est la réunion de tous les singletons $\{x\}$, pour $x \in \mathbb{R}$.`, r`D'après le théorème de Baire, dans un espace complet, l'un de ces fermés contiendrait une boule ouverte.`, r`Ce n'est pas le cas, donc $\mathbb{R}$ n'est pas complet.`],
f: 3, p: r`Le théorème de Baire concerne une réunion **dénombrable** de fermés. Les singletons $\{x\}$, pour $x \in \mathbb{R}$, sont en quantité non dénombrable.`, c: r`$\mathbb{R}$ est complet. Baire montre au contraire que $\mathbb{R}$ n'est pas dénombrable.`,
i: r`Tu sais que $\mathbb{R}$ est complet : l'une des lignes est donc fausse.`, i2: r`Combien de fermés le théorème de Baire autorise-t-il ?` },
{ intro: r`Sur $E = \mathbb{R}[X]$ muni de $\left\|\sum a_kX^k\right\| = \max |a_k|$, soit $T_n(P) = na_n$.`,
l: [r`Chaque $T_n$ est linéaire et continue sur $E$, avec $\|T_n\| = n$.`, r`Pour $P$ fixé, $T_n(P) = 0$ dès que $n > \deg P$ : la suite $(T_n(P))$ est bornée.`, r`D'après le théorème de Banach-Steinhaus, $\sup_n \|T_n\| < +\infty$.`],
f: 3, p: r`Le théorème de Banach-Steinhaus demande que $E$ soit un espace de **Banach**. $\mathbb{R}[X]$ n'est pas complet pour cette norme.`, c: r`La ligne $1$ montre que $\sup_n \|T_n\| = +\infty$. Cet exemple prouve que la complétude est indispensable.`,
i: r`Compare la conclusion avec la ligne $1$.`, i2: r`Quelle hypothèse sur $E$ n'a pas été vérifiée ?` },
{ intro: r`Un étudiant étudie un groupe $G$ d'ordre $12 = 2^2 \times 3$.`,
l: [r`$n_3$ divise $4$ et $n_3 \equiv 1 \pmod 3$.`, r`Les diviseurs de $4$ sont $1$, $2$ et $4$, et $4 \equiv 1 \pmod 3$.`, r`On en déduit $n_3 = 4$.`, r`$G$ a donc $4 \times 2 = 8$ éléments d'ordre $3$.`],
f: 3, p: r`Les deux conditions donnent les valeurs **possibles** : $1$ convient aussi.`, c: r`On a $n_3 \in \{1, 4\}$. Les deux cas existent : $n_3 = 1$ pour $\mathbb{Z}/12\mathbb{Z}$, et $n_3 = 4$ pour $\mathfrak{A}_4$.`,
i: r`Combien $\mathbb{Z}/12\mathbb{Z}$ a-t-il d'éléments d'ordre $3$ ?`, i2: r`Parmi $1$, $2$ et $4$, lesquels sont congrus à $1$ modulo $3$ ?` },
{ intro: r`Un groupe $G$ d'ordre $36 = 2^2 \times 3^2$ a quatre $3$-Sylow.`,
l: [r`Chaque $3$-Sylow est d'ordre $9$.`, r`Deux $3$-Sylow distincts n'ont que l'élément neutre en commun.`, r`Les quatre $3$-Sylow contiennent donc $4 \times 8 = 32$ éléments différents du neutre.`],
f: 2, p: r`C'est vrai pour des sous-groupes d'ordre **premier**. Ici, l'ordre est $9$ : l'intersection peut être d'ordre $3$.`, c: r`Dans $\mathfrak{A}_4 \times \mathbb{Z}/3\mathbb{Z}$, qui a quatre $3$-Sylow, ils contiennent tous $\{\text{id}\} \times \mathbb{Z}/3\mathbb{Z}$.`,
i: r`Quels sont les ordres possibles de l'intersection de deux sous-groupes d'ordre $9$ ?`, i2: r`Utilise le théorème de Lagrange pour l'intersection : elle est d'ordre $1$, $3$ ou $9$.` },
{ intro: r`Soit $f$ telle que $f(0) = 0$ et $\|\text{Id} - df(x)\| \le \dfrac{1}{2}$ sur $B_f(0, \rho)$. Un étudiant pose $\varphi_y(x) = x - f(x) + y$.`,
l: [r`Sur cette boule, $\varphi_y$ est $\dfrac{1}{2}$-lipschitzienne.`, r`$B_f(0, \rho)$ est fermée dans $\mathbb{R}^n$, donc complète.`, r`Pour tout $y \in \mathbb{R}^n$, le théorème de Picard donne donc un point fixe de $\varphi_y$ dans $B_f(0, \rho)$.`, r`Ce point $x$ vérifie $f(x) = y$ : $f$ atteint donc tout $y \in \mathbb{R}^n$.`],
f: 3, p: r`Il faut vérifier que $\varphi_y$ envoie la boule **dans elle-même**. Ce n'est assuré que si $\|y\| \le \dfrac{\rho}{2}$.`, c: r`Avec $f = \text{Id}$, $\varphi_y$ est constante, égale à $y$. Si $\|y\| > \rho$, elle n'a pas de point fixe dans la boule.`,
i: r`Teste le raisonnement avec $f = \text{Id}$.`, i2: r`Quelles sont les trois hypothèses du théorème de Picard ?` },
{ intro: r`Dans une preuve du théorème de Baire, un étudiant choisit des boules **ouvertes** $B(x_n, r_n) \subset U_n$, avec $B(x_{n+1}, r_{n+1}) \subset B(x_n, r_n)$ et $r_n \to 0$.`,
l: [r`Si $p, q \ge n$, alors $d(x_p, x_q) \le 2r_n$ : la suite $(x_n)$ est de Cauchy.`, r`L'espace est complet, donc $x_n \to x$.`, r`Pour $n$ fixé, $x_p \in B(x_n, r_n)$ pour tout $p \ge n$, donc $x \in B(x_n, r_n)$.`, r`Ainsi, $x \in U_n$ pour tout $n$.`],
f: 3, p: r`Une limite de points d'une boule ouverte peut être sur son bord. On obtient seulement que $x$ est dans la boule **fermée** $B_f(x_n, r_n)$.`, c: r`Il faut choisir les boules de sorte que $B_f(x_n, r_n) \subset U_n$. Dans $\mathbb{R}$, les intervalles $\left]0 ; \frac{1}{n + 1}\right[$ sont emboîtés, et leurs centres tendent vers $0$, qui n'est dans aucun d'eux.`,
i: r`Regarde les intervalles $\left]0 ; \frac{1}{n + 1}\right[$ : vers quoi tendent leurs centres ?`, i2: r`Quelles parties contiennent les limites de leurs suites convergentes ?` }
];
const PRF_ERREURS_VARIABLES = [
() => { const [n, g, simple] = pick([[12, r`\mathfrak{A}_4`, false], [60, r`\mathfrak{A}_5`, true], [168, r`\mathrm{GL}_3(\mathbb{F}_2)`, true], [360, r`\mathfrak{A}_6`, true]]); return {
intro: r`Un étudiant étudie un groupe $G$ de cardinal $${n}$.`,
l: [r`$${n / 2}$ divise $${n}$ : d'après les théorèmes de Sylow, $G$ a un sous-groupe $H$ d'ordre $${n / 2}$.`, r`$H$ est alors d'indice $2$ dans $G$.`, r`Un sous-groupe d'indice $2$ est distingué, donc $H$ est distingué dans $G$.`, r`$H$ n'est ni $\{e\}$ ni $G$ : $G$ n'est donc pas simple.`],
f: 1, p: r`Les théorèmes de Sylow ne garantissent que des sous-groupes dont l'ordre est une puissance d'un nombre premier. $${n / 2}$ n'en est pas une.`, c: r`$${g}$ est d'ordre $${n}$ et n'a pas de sous-groupe d'ordre $${n / 2}$.${simple ? ' Ce groupe est même simple.' : ' Il n\'est pas simple pour autant : il a un sous-groupe distingué d\'ordre $4$.'}`,
i: r`Relis l'énoncé exact du théorème cité : quels ordres de sous-groupes concerne-t-il ?`, i2: r`Teste chaque ligne avec $G = ${g}$.` }; },
() => ({
intro: r`Soit $(U_n)$ une suite d'ouverts denses de $\mathbb{R}$. Une étudiante veut démontrer que $\bigcap U_n$ est non vide.`,
l: [r`Le complémentaire $F_n$ d'un ouvert dense $U_n$ est fini ou dénombrable.`, r`Une réunion dénombrable d'ensembles finis ou dénombrables est finie ou dénombrable.`, r`Le complémentaire de $\bigcap U_n$ est $\bigcup F_n$ : il est donc fini ou dénombrable.`, r`$\mathbb{R}$ n'est pas dénombrable, donc $\bigcap U_n$ n'est pas vide.`],
f: 1, p: r`Un fermé d'intérieur vide peut être non dénombrable : c'est le cas de l'ensemble triadique de Cantor.`, c: r`Le résultat est vrai, mais il vient du théorème de Baire : $\mathbb{R}$ est complet, donc $\bigcap U_n$ est dense, en particulier non vide.`,
i: r`Le résultat annoncé est vrai. Cherche l'affirmation qui n'est pas justifiée.`, i2: r`Connais-tu un fermé d'intérieur vide « gros » au sens du cardinal ?` }),
() => { const m = pick([3, 5, 7]), a = pick([1, 2, 3]), k = a === 1 ? '' : a; return {
intro: r`Un étudiant étudie $f : \mathbb{R} \to \mathbb{R}$, $f(x) = ${k}x^{${m}}$. On note $g$ sa réciproque éventuelle.`,
l: [r`$f$ est bijective et de classe $\mathcal{C}^{{1}}$, donc $g$ est de classe $\mathcal{C}^{{1}}$ sur $\mathbb{R}$.`, r`On dérive l'égalité $f(g(y)) = y$ : pour tout $y$, $f'(g(y))\,g'(y) = 1$.`, r`En $y = 0$, on a $g(0) = 0$ et $f'(0) = 0$, donc $0 \times g'(0) = 1$.`, r`C'est absurde : $f$ n'est donc pas bijective.`],
f: 1, p: r`Le théorème d'inversion demande que $f'$ ne s'annule pas. Or $f'(0) = 0$.`, c: r`$f$ est bien bijective, et $g$ est continue, mais $g$ n'est pas dérivable en $0$. Le calcul des lignes suivantes démontre justement que $g'(0)$ n'existe pas.`,
i: r`$x \mapsto ${k}x^{${m}}$ est strictement croissante, de limites infinies : est-elle bijective ?`, i2: r`Quelle hypothèse du théorème d'inversion porte sur la différentielle ?` }; },
() => { const c = rnd(1, 6), k = c === 1 ? '' : c; return {
intro: r`Sur l'espace de Hilbert $\ell^2$, soit $T_n$ la forme linéaire définie par $T_n(x) = ${k}x_n$, où $x_n$ est la coordonnée d'indice $n$ de $x$.`,
l: [r`Pour tout $x \in \ell^2$, $x_n \to 0$, donc $T_n(x) \to 0$.`, r`$\ell^2$ est complet : d'après le théorème de Banach-Steinhaus, on en déduit $\|T_n\| \to 0$.`, r`Or $|T_n(x)| \le ${k}\|x\|$, avec égalité pour le $n$-ième vecteur de base : $\|T_n\| = ${c}$.`, r`On obtient $${c} = 0$ : $\ell^2$ n'est donc pas complet.`],
f: 2, p: r`Le théorème de Banach-Steinhaus donne seulement que la suite $(\|T_n\|)$ est **bornée**, pas qu'elle tend vers $0$.`, c: r`$T_n(x) \to 0$ pour chaque $x$, et $\|T_n\| = ${c}$ pour tout $n$ : la suite converge simplement, mais pas en norme. Il n'y a aucune contradiction avec la complétude de $\ell^2$.`,
i: r`Tu sais que $\ell^2$ est complet : l'une des lignes est donc fausse.`, i2: r`Écris la conclusion exacte de chaque théorème cité.` }; },
() => { const c = rnd(1, 6), k = c === 1 ? '' : c; return {
intro: r`Une étudiante étudie $f_n(x) = ${k}n^2xe^{-nx}$ sur $[0 ; +\infty[$, pour $n \ge 1$.`,
l: [r`$f_n(0) = 0$ et, pour $x > 0$ fixé, $n^2e^{-nx} \to 0$ : la suite $(f_n)$ tend vers $0$ en tout point.`, r`Chaque $f_n$ est intégrable, et les $f_n$ tendent vers $0$ en tout point : cela suffit pour appliquer la convergence dominée.`, r`On en déduit $\displaystyle\int_0^{+\infty} f_n(x)\,dx \to 0$.`],
f: 2, p: r`Que chaque $f_n$ soit intégrable ne suffit pas : il faut **une même** fonction intégrable $g$ avec $|f_n| \le g$ pour tout $n$.`, c: r`Avec $t = nx$, $\displaystyle\int_0^{+\infty} f_n(x)\,dx = ${k}\int_0^{+\infty} te^{-t}\,dt = ${c}$ pour tout $n$ : les intégrales ne tendent pas vers $0$.`,
i: r`Calcule $\displaystyle\int_0^{+\infty} f_n$ avec le changement de variable $t = nx$.`, i2: r`Quelles sont les deux hypothèses du théorème de convergence dominée ?` }; },
() => { const m = rnd(1, 4), u = m === 1 ? '' : m, per = ['2\\pi', '\\pi', r`\frac{2\pi}{3}`, r`\frac{\pi}{2}`][m - 1]; return {
intro: r`Un étudiant étudie $f(x, y) = (e^x\cos(${u}y) ; e^x\sin(${u}y))$ sur $\mathbb{R}^2$.`,
l: [r`$f$ est de classe $\mathcal{C}^{{1}}$, et son jacobien en $(x ; y)$ vaut $${u}e^{2x}$ : il n'est jamais nul.`, r`D'après le théorème d'inversion locale, $f$ est donc injective sur $\mathbb{R}^2$.`, r`Or $f(0, 0) = (1 ; 0)$ : le point $(1 ; 0)$ a donc $(0 ; 0)$ pour seul antécédent.`],
f: 2, p: r`Le théorème d'inversion locale donne l'injectivité **au voisinage** de chaque point, pas sur $\mathbb{R}^2$ tout entier.`, c: r`$f(x, y + ${per}) = f(x, y)$. Par exemple, $\left(0 ; ${per}\right)$ est un autre antécédent de $(1 ; 0)$.`,
i: r`Les fonctions $\cos$ et $\sin$ ont une propriété qui permet de tester la conclusion. Laquelle ?`, i2: r`Le mot « locale » est important : où l'injectivité est-elle garantie ?` }; },
() => { const [p, q] = pick([[2, 5], [2, 7], [3, 7], [3, 13], [5, 11], [3, 19], [7, 29], [5, 31]]), n = p * q; return {
intro: r`Une étudiante étudie un groupe $G$ d'ordre $${n} = ${p} \times ${q}$.`,
l: [r`$n_{${q}}$ divise $${p}$ et $n_{${q}} \equiv 1 \pmod{${q}}$, donc $n_{${q}} = 1$.`, r`$G$ a donc un unique sous-groupe $Q$ d'ordre $${q}$, et $Q$ est distingué.`, r`Soit $P$ un $${p}$-Sylow : $P \cap Q = \{e\}$ et $PQ = G$, car les ordres sont premiers entre eux.`, r`Comme $Q$ est distingué, $G$ est isomorphe au produit direct $P \times Q$, donc à $\mathbb{Z}/${n}\mathbb{Z}$.`],
f: 4, p: r`Pour obtenir un produit direct, il faut que $P$ **et** $Q$ soient distingués. Avec $Q$ seul, on n'a qu'un produit semi-direct.`, c: r`$${q} \equiv 1 \pmod{${p}}$, donc $n_{${p}} = ${q}$ est possible : il existe un groupe non commutatif d'ordre $${n}$${p === 2 ? ', le groupe diédral' : ''}.`,
i: r`Existe-t-il des groupes non commutatifs d'ordre $${n}$ ?`, i2: r`Relis les hypothèses du théorème utilisé à chaque ligne : portent-elles sur un seul sous-groupe ou sur les deux ?` }; },
() => { const k = pick([2, 3, 5, 6, 7, 10]); return {
intro: r`Soit $D$ l'ensemble des réels de la forme $\dfrac{m}{${k}^j}$, avec $m \in \mathbb{Z}$ et $j \in \mathbb{N}$. Un étudiant étudie $\mathbb{R} \setminus D$.`,
l: [r`Pour tout $d \in D$, $\mathbb{R} \setminus \{d\}$ est un ouvert dense de $\mathbb{R}$.`, r`$D$ est dénombrable et $\mathbb{R}$ est complet : d'après le théorème de Baire, l'intersection de ces ouverts est dense.`, r`Cette intersection est $\mathbb{R} \setminus D$, qui est donc dense dans $\mathbb{R}$.`, r`Comme $\mathbb{R} \setminus D$ est dense, son complémentaire $D$ ne l'est pas.`],
f: 4, p: r`Une partie et son complémentaire peuvent être denses tous les deux, comme $\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$.`, c: r`$D$ est dense : deux éléments consécutifs de la forme $\dfrac{m}{${k}^j}$ sont à distance $\dfrac{1}{${k}^j}$, aussi petite que l'on veut.`,
i: r`Compare $D$ à l'ensemble des nombres décimaux, ou à $\mathbb{Q}$.`, i2: r`Dans chaque ligne, remplace $D$ par $\mathbb{Q}$ : l'affirmation est-elle encore vraie ?` }; },
() => { const c = rnd(1, 6); return {
intro: r`Une étudiante étudie $f_n = \dfrac{${c}}{n}\mathbf{1}_{[0 ; n]}$ sur $[0 ; +\infty[$, pour $n \ge 1$.`,
l: [r`$0 \le f_n \le \dfrac{${c}}{n}$, donc $(f_n)$ converge uniformément vers $0$ sur $[0 ; +\infty[$.`, r`$\displaystyle\int_0^{+\infty} f_n = n \times \dfrac{${c}}{n} = ${c}$ pour tout $n$.`, r`Les intégrales ne tendent pas vers $0$ : aucune fonction intégrable ne domine toutes les $f_n$.`, r`Pour la même raison, si $A > 0$ est fixé, $\displaystyle\int_0^A f_n$ ne tend pas vers $0$.`],
f: 4, p: r`Sur $[0 ; A]$, qui est de longueur finie, la constante $${c}$ est intégrable et domine toutes les $f_n$.`, c: r`Pour $n \ge A$, $\displaystyle\int_0^A f_n = \dfrac{${c === 1 ? '' : c}A}{n} \to 0$. Sur un segment, la convergence uniforme suffit ; sur $[0 ; +\infty[$, elle ne suffit pas.`,
i: r`Dessine $f_1$, $f_2$ et $f_3$ : comment évoluent la hauteur et la largeur ?`, i2: r`Calcule chacune des intégrales écrites.` }; },
() => ({
intro: r`Soit $E$ un espace de Banach et $(T_n)$ une suite d'applications linéaires continues de $E$ dans un espace normé $F$. On suppose que, pour tout $x \in E$, $T_n(x)$ converge vers une limite notée $T(x)$.`,
l: [r`Pour chaque $x$, la suite $(T_n(x))$ converge, donc elle est bornée.`, r`D'après le théorème de Banach-Steinhaus, $M = \sup_n \|T_n\|$ est fini.`, r`$T$ est linéaire et $\|T(x)\| \le M\|x\|$ pour tout $x$ : $T$ est continue.`, r`Par conséquent, $\|T_n - T\| \to 0$.`],
f: 4, p: r`La convergence en chaque point n'entraîne pas la convergence en norme.`, c: r`Sur $\ell^2$, $T_n(x) = x_n$ tend vers $0$ pour chaque $x$, mais $\|T_n\| = 1$ pour tout $n$. On peut seulement conclure que $T$ est linéaire et continue.`,
i: r`Teste chaque ligne sur $E = \ell^2$ et $T_n(x) = x_n$.`, i2: r`Distingue la limite pour $x$ fixé et la limite du maximum sur la boule unité.` })
];
const erreurPrf = () => {
const banque = PRF_ERREURS.concat(PRF_ERREURS_VARIABLES.map((f) => f())), k = pick([1, 2, 3, 4]);
return erreur('grands théorèmes de L3', 'Repérer une hypothèse oubliée dans une démonstration', pick(banque.filter((b) => b.f === k)));
};
const ordrePrfA = () => pick([
() => preuve('deux Sylow sont conjugués', r`Soit $|G| = p^\alpha m$ avec $p \nmid m$, et $P$, $Q$ deux $p$-Sylow de $G$. On veut démontrer qu'il existe $g$ tel que $Q = gPg^{-1}$.`, [
r`On fait agir $Q$ par translation sur l'ensemble $G/P$, qui a $m$ éléments.`,
r`$Q$ est un $p$-groupe : le nombre de points fixes de cette action est congru à $m$ modulo $p$.`,
r`Comme $p \nmid m$, ce nombre n'est pas nul : il existe un point fixe $gP$.`,
r`Pour tout $q \in Q$, on a donc $qgP = gP$, c'est-à-dire $q \in gPg^{-1}$. Ainsi $Q \subset gPg^{-1}$.`,
r`Les deux groupes de cette inclusion ont $p^\alpha$ éléments : ils sont égaux.`
], r`Un point fixe d'une action bien choisie donne l'inclusion cherchée.`),
() => preuve('le nombre de Sylow est congru à un', r`Soit $\mathcal{S}$ l'ensemble des $p$-Sylow de $G$, et $n_p$ leur nombre. On veut démontrer que $n_p \equiv 1 \pmod p$.`, [
r`On choisit $P \in \mathcal{S}$ et on le fait agir sur $\mathcal{S}$ par conjugaison.`,
r`$P$ est un $p$-groupe : $n_p$ est congru, modulo $p$, au nombre de points fixes de cette action. $P$ en est un ; montrons que c'est le seul.`,
r`Soit donc $Q$ un point fixe : $gQg^{-1} = Q$ pour tout $g \in P$. Autrement dit, $P$ est contenu dans $N = \{g \in G \mid gQg^{-1} = Q\}$.`,
r`Dans ce groupe $N$, $P$ et $Q$ sont deux $p$-Sylow : il existe $h \in N$ tel que $P = hQh^{-1}$.`,
r`Or $h \in N$ signifie $hQh^{-1} = Q$, donc $P = Q$. Il y a un seul point fixe, et $n_p \equiv 1 \pmod p$.`
], r`On utilise le théorème de conjugaison dans un groupe plus petit, le normalisateur.`),
() => preuve('lemme arithmétique de Sylow', r`Soit $p$ premier, $p \nmid m$ et $N = \dbinom{p^\alpha m}{p^\alpha}$. On veut démontrer que $p$ ne divise pas $N$. On note $v_p(k)$ l'exposant de $p$ dans $k$.`, [
r`On écrit $N$ comme le produit des quotients $\dfrac{p^\alpha m - j}{p^\alpha - j}$, pour $j$ de $0$ à $p^\alpha - 1$.`,
r`On met à part, dans ce produit, le quotient $j = 0$ : il vaut $m$, qui n'est pas divisible par $p$.`,
r`Dans les quotients restants, $1 \le j < p^\alpha$, donc $v_p(j) < \alpha$.`,
r`Cette inégalité stricte entraîne $v_p(p^\alpha m - j) = v_p(j)$ et $v_p(p^\alpha - j) = v_p(j)$.`,
r`Dans chacun de ces quotients, les puissances de $p$ se compensent donc. Il reste $v_p(N) = v_p(m) = 0$.`
], r`On ne calcule pas $N$ : on suit seulement l'exposant de $p$.`),
() => preuve('un groupe d\'ordre 30 n\'est pas simple', r`Soit $G$ un groupe d'ordre $30 = 2 \times 3 \times 5$. On veut démontrer que l'un de ses Sylow est distingué.`, [
r`Les théorèmes de Sylow donnent $n_5 \in \{1, 6\}$ et $n_3 \in \{1, 10\}$.`,
r`Si aucun de ces deux nombres ne vaut $1$, alors $n_5 = 6$ et $n_3 = 10$.`,
r`Dans ce cas, comme deux Sylow distincts d'ordre premier n'ont que le neutre en commun, $G$ a $6 \times 4 = 24$ éléments d'ordre $5$ et $10 \times 2 = 20$ éléments d'ordre $3$.`,
r`Cela fait $24 + 20 = 44$ éléments, alors que $G$ n'en a que $30$ : c'est impossible.`,
r`Donc $n_5 = 1$ ou $n_3 = 1$ : le Sylow unique correspondant est distingué, et $G$ n'est pas simple.`
], r`Compter des éléments est un moyen simple d'obtenir une contradiction.`),
() => preuve('convergence dominée, variante avec deux inégalités', r`On suppose que $f_n \to f$ presque partout et que $|f_n| \le g$ presque partout, avec $g$ intégrable. On veut démontrer que $\int f_n \to \int f$ en appliquant le lemme de Fatou à $g + f_n$, puis à $g - f_n$.`, [
r`La domination donne $-g \le f_n \le g$ : les fonctions $g + f_n$ et $g - f_n$ sont positives.`,
r`Le lemme de Fatou s'applique à la première de ces suites positives : $\int g + \int f \le \int g + \liminf \int f_n$.`,
r`Comme $\int g$ est finie, on la soustrait dans cette inégalité : $\int f \le \liminf \int f_n$.`,
r`On recommence de même avec la seconde suite, $g - f_n$ : $\limsup \int f_n \le \int f$.`,
r`En réunissant ces deux inégalités, $\limsup \int f_n \le \int f \le \liminf \int f_n$ : la suite $\left(\int f_n\right)$ converge vers $\int f$.`
], r`Cette variante donne la limite des intégrales, mais pas directement $\int |f_n - f| \to 0$.`)
])();
const ordrePrfB = () => pick([
() => preuve('théorème de convergence dominée', r`On suppose que $f_n \to f$ presque partout et que $|f_n| \le g$ presque partout pour tout $n$, avec $g$ intégrable. On veut démontrer que $\int |f_n - f| \to 0$ à l'aide du lemme de Fatou.`, [
r`En passant à la limite dans $|f_n| \le g$, on obtient $|f| \le g$ presque partout.`,
r`On a donc $|f_n - f| \le |f_n| + |f| \le 2g$ : la fonction $h_n = 2g - |f_n - f|$ est positive.`,
r`Comme $h_n \to 2g$ presque partout, le lemme de Fatou appliqué à $(h_n)$ donne $\int 2g \le \liminf \int h_n = \int 2g - \limsup \int |f_n - f|$.`,
r`$\int 2g$ est finie : on la soustrait des deux côtés de cette inégalité, et il reste $\limsup \int |f_n - f| \le 0$.`,
r`Ces intégrales sont positives, donc cette limite supérieure est nulle : $\int |f_n - f| \to 0$.`
], r`La domination sert deux fois : pour la positivité, et pour pouvoir soustraire une intégrale finie.`),
() => preuve('théorème de Baire', r`Soit $E$ complet, $(U_n)$ une suite d'ouverts denses et $B$ une boule ouverte. On veut trouver un point de $B$ qui est dans tous les $U_n$.`, [
r`$U_0$ est ouvert et dense, donc $U_0 \cap B$ contient une boule fermée $B_f(x_0, r_0)$, avec $0 < r_0 \le 1$.`,
r`On continue à partir de cette première boule : $U_{n+1} \cap B(x_n, r_n)$ contient une boule fermée $B_f(x_{n+1}, r_{n+1})$, avec $0 < r_{n+1} \le 2^{-(n+1)}$.`,
r`Ces boules sont emboîtées : pour $p, q \ge n$, $d(x_p, x_q) \le 2r_n$. La suite des centres est donc de Cauchy.`,
r`$E$ est complet : cette suite de Cauchy converge vers un point $x$.`,
r`Chaque boule fermée contient tous les centres à partir d'un certain rang, donc elle contient cette limite $x$. Ainsi $x \in B$ et $x \in U_n$ pour tout $n$.`
], r`La même construction donne beaucoup de résultats d'existence en analyse.`),
() => preuve('théorème de Banach-Steinhaus', r`Soit $E$ un espace de Banach et $(T_i)$ une famille d'applications linéaires continues, telle que $\sup_i \|T_i(x)\| < +\infty$ pour chaque $x \in E$. On veut démontrer que $\sup_i \|T_i\| < +\infty$.`, [
r`Pour $n \ge 1$, on pose $F_n = \{x \in E \mid \|T_i(x)\| \le n \text{ pour tout } i\}$ : c'est un fermé, car les $T_i$ sont continues.`,
r`Par hypothèse, chaque $x$ est dans l'un de ces fermés : $E = \bigcup_n F_n$.`,
r`$E$ est complet : d'après Baire, l'un des fermés de cette réunion, $F_{n_0}$, contient une boule fermée $B_f(x_0, \rho)$, avec $\rho > 0$.`,
r`Soit $\|u\| \le 1$. Comme $x_0$ et $x_0 + \rho u$ sont dans cette boule, $\rho\,\|T_i(u)\| = \|T_i(x_0 + \rho u) - T_i(x_0)\| \le 2n_0$ pour tout $i$.`,
r`On divise par $\rho$ et on prend la borne supérieure sur $u$ : $\|T_i\| \le \dfrac{2n_0}{\rho}$, qui ne dépend pas de $i$.`
], r`Baire donne une boule, la linéarité la transporte et l'agrandit.`),
() => preuve('inversion locale, existence et unicité', r`Soit $f$ de classe $\mathcal{C}^{{1}}$ avec $f(0) = 0$ et $df(0) = \text{Id}$. On veut démontrer que, pour $y$ assez petit, $f(x) = y$ a une unique solution dans une boule fermée de centre $0$.`, [
r`On pose $\varphi_y(x) = x - f(x) + y$ : résoudre $f(x) = y$ revient à trouver un point fixe de $\varphi_y$.`,
r`La différentielle de cette fonction $\varphi_y$ est $\text{Id} - df(x)$, nulle en $0$. Par continuité de $df$, il existe $\rho > 0$ tel que sa norme soit au plus $\dfrac{1}{2}$ sur $B_f(0, \rho)$.`,
r`Cette boule est convexe : l'inégalité des accroissements finis montre que $\varphi_y$ y est $\dfrac{1}{2}$-lipschitzienne.`,
r`On en déduit $\|\varphi_y(x)\| \le \|\varphi_y(x) - \varphi_y(0)\| + \|y\| \le \dfrac{\rho}{2} + \|y\|$. Si $\|y\| < \dfrac{\rho}{2}$, la boule est donc envoyée dans elle-même.`,
r`La boule fermée est complète et $\varphi_y$ est contractante de cette boule dans elle-même : le théorème de Picard donne un unique point fixe.`
], r`On vérifie les trois hypothèses de Picard avant de l'appliquer : complet, contractante, stable.`),
() => preuve('existence d\'un p-Sylow', r`Soit $|G| = p^\alpha m$, avec $p \nmid m$. On sait que $N = \dbinom{p^\alpha m}{p^\alpha}$ n'est pas divisible par $p$. On veut trouver un sous-groupe d'ordre $p^\alpha$.`, [
r`On fait agir $G$ par translation sur l'ensemble de ses parties à $p^\alpha$ éléments, qui a $N$ éléments.`,
r`Les orbites de cette action forment une partition, et $p \nmid N$ : l'une d'elles, l'orbite d'une partie $A$, a un cardinal non divisible par $p$.`,
r`Soit $H$ le stabilisateur de cette partie $A$. De $|G| = |\mathcal{O}_A| \times |H|$, on déduit que $p^\alpha$ divise $|H|$.`,
r`D'autre part, si $a \in A$, l'application $h \mapsto ha$ est injective de ce stabilisateur $H$ dans $A$ : $|H| \le p^\alpha$.`,
r`Des deux résultats précédents sur $|H|$, on tire $|H| = p^\alpha$.`
], r`On encadre $|H|$ : un argument de divisibilité donne « au moins », une injection donne « au plus ».`),
() => preuve('différentiabilité de la réciproque locale', r`Soit $g$ la réciproque locale de $f$, avec $f$ de classe $\mathcal{C}^{{1}}$. On sait que $g$ est $2$-lipschitzienne et que $df(x)$ est inversible. On veut démontrer que $g$ est différentiable en $y = f(x)$.`, [
r`Pour $h$ petit, on pose $k = g(y + h) - g(y)$. Alors $f(x + k) = y + h$.`,
r`On écrit que $f$ est différentiable en $x$, avec cet accroissement $k$ : $h = f(x + k) - f(x) = df(x)k + o(\|k\|)$.`,
r`On applique $df(x)^{-1}$ à cette égalité : $k = df(x)^{-1}h + o(\|k\|)$.`,
r`Comme $g$ est $2$-lipschitzienne, $\|k\| \le 2\|h\|$ : dans la dernière égalité, on peut remplacer $o(\|k\|)$ par $o(\|h\|)$.`,
r`On obtient $g(y + h) = g(y) + df(x)^{-1}h + o(\|h\|)$ : $g$ est différentiable en $y$ et $dg(y) = df(x)^{-1}$.`
], r`L'inégalité $\|k\| \le 2\|h\|$ est l'étape clé : elle permet de changer de variable dans le reste.`)
])();
let ORDRES = null;
const ordresImpossibles = () => {
if (ORDRES) return ORDRES;
ORDRES = [];
for (let n = 12; n <= 1000; n++) {
const F = []; let m = n; for (let p = 2; p * p <= m; p++) if (m % p === 0) { let a = 0; while (m % p === 0) { m /= p; a++; } F.push([p, a]); } if (m > 1) F.push([m, 1]);
const S = F.filter(([, a]) => a === 1).map(([p]) => { const d = []; for (let k = p + 1; k <= n / p; k += p) if (n / p % k === 0) d.push(k); return [p, d[0]]; }).filter(([, k]) => k);
if (S.length < 2) continue; const [u, v] = S.map(([p, k]) => [p, k, k * (p - 1)]).sort((x, y) => y[2] - x[2]); if (u[2] + v[2] + 1 > n) ORDRES.push([n, u[0], u[1], v[0], v[1]]);
}
return ORDRES;
};
const compterElements = () => {
const [n, p, np, q, nq] = pick(ordresImpossibles()), t = np * (p - 1) + nq * (q - 1), D = (x) => diviseurs(n / x);
const liste = (x) => { const d = D(x); return d.length > 10 ? `${d.slice(0, 9).join(', ')}, …` : d.join(', '); };
return exo({
title: 'Compter les éléments pour une preuve de non-simplicité', skill: 'Obtenir une contradiction avec les théorèmes de Sylow',
statement: r`Soit $G$ un groupe d'ordre $${n} = ${facteurs(n).map(([a, e]) => (e > 1 ? `${a}^${e}` : a)).join(r` \times `)}$. On veut démontrer qu'il n'est pas simple. On suppose, par l'absurde, que $n_{${p}} > 1$ et $n_{${q}} > 1$.

**Combien $G$ aurait-il, au minimum, d'éléments d'ordre $${p}$ ou $${q}$ ?**`,
answer: String(t), placeholder: 'Un entier',
hint1: r`Cherche d'abord la plus petite valeur autorisée de $n_{${p}}$, puis de $n_{${q}}$, en dehors de $1$.`, hint2: r`Deux Sylow distincts d'ordre premier $p$ n'ont que le neutre en commun : $n_p$ sous-groupes d'ordre $p$ donnent $n_p(p - 1)$ éléments d'ordre $p$.`,
solution: r`**$${p}$-Sylow.** $n_{${p}}$ divise $${n / p}$ et $n_{${p}} \equiv 1 \pmod{${p}}$. Les diviseurs de $${n / p}$ sont $${liste(p)}$. La plus petite valeur autorisée supérieure à $1$ est $${np}$.

**$${q}$-Sylow.** De même, $n_{${q}}$ divise $${n / q}$ et $n_{${q}} \equiv 1 \pmod{${q}}$ : au moins $${nq}$.

**Éléments.** Ces Sylow sont d'ordre premier : deux d'entre eux, distincts, n'ont que $e$ en commun. Il y a donc au moins $${np} \times ${p - 1} = ${np * (p - 1)}$ éléments d'ordre $${p}$ et $${nq} \times ${q - 1} = ${nq * (q - 1)}$ éléments d'ordre $${q}$, soit $${t}$ en tout.

**Contradiction.** ${t > n ? r`$${t} > ${n}$` : r`Avec l'élément neutre, cela fait $${t + 1} > ${n}$`}. Donc $n_{${p}} = 1$ ou $n_{${q}} = 1$ : le Sylow unique correspondant est distingué, et $G$ n'est pas simple.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-PRF'(tier) {
return tire(tier, {
1: [etapeHypothese, ideeDeDepart, ordrePrfCourt],
2: [etapeHypothese, domination, constanteInversion, rangBaire, ordrePrfA],
3: [contreExemple, borneSteinhaus, variantes, erreurPrf, ordrePrfA],
4: [valuationBinomiale, compterElements, variantes, ordrePrfB, ordrePrfB]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-PRF"] = "5b0c22";
