// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_MET(tier) {
const more = this._L23_more('L3MET', tier);
if (more) return more;
const C = 'L3-MET';
if (tier === 1) {
let ax;
let ay;
let bx;
let by;
do {
ax = this.randInt(-6, 6); ay = this.randInt(-6, 6); bx = this.randInt(-6, 6); by = this.randInt(-6, 6);
} while (ax === bx || ay === by || Math.abs(ax - bx) === Math.abs(ay - by));
const dx = Math.abs(bx - ax);
const dy = Math.abs(by - ay);
const which = this.randChoice(['1', '2', '\\infty']);
const pre = `$d_{${which}}(A, B) = `;
const d1 = `${pre}${dx + dy}$`;
const dinf = `${pre}${Math.max(dx, dy)}$`;
const d2 = `${pre}${this._L3sqrt(dx * dx + dy * dy)}$`;
const ans = which === '1' ? d1 : which === '2' ? d2 : dinf;
return this.makeMcq(C, 1, 'Distances usuelles dans $\\mathbb{R}^2$',
'Calculer les distances associées aux normes $N_1$, $N_2$, $N_\\infty$',
`Dans $\\mathbb{R}^2$, on considère $A = (${ax}, ${ay})$ et $B = (${bx}, ${by})$. Calculer $d_{${which}}(A, B)$, distance associée à la norme $N_{${which}}$.`,
ans,
[
[d1, "C'est la somme des écarts entre les coordonnées : elle est associée à $N_1$."],
[d2, "C'est la racine carrée de la somme des carrés des écarts : elle est associée à $N_2$."],
[dinf, "C'est le plus grand des deux écarts entre les coordonnées : il est associé à $N_\\infty$."],
[`${pre}${dx * dx + dy * dy}$`, "C'est la somme des carrés des écarts, donc le carré de la distance euclidienne."],
[`${pre}${Math.min(dx, dy)}$`, "C'est le plus petit des deux écarts entre les coordonnées : aucune des trois normes ne le donne."]
],
'$N_1(x, y) = |x| + |y|$, $N_2(x, y) = \\sqrt{x^2 + y^2}$, $N_\\infty(x, y) = \\max(|x|, |y|)$.',
`Calcule d'abord $B - A = (${bx - ax}, ${by - ay})$.`,
`On a $B - A = (${bx - ax}, ${by - ay})$. Donc $d_1(A, B) = ${dx} + ${dy} = ${dx + dy}$, $d_2(A, B) = \\sqrt{${dx * dx} + ${dy * dy}} = ${this._L3sqrt(dx * dx + dy * dy)}$ et $d_\\infty(A, B) = \\max(${dx}, ${dy}) = ${Math.max(dx, dy)}$.`);
}
if (tier === 2) {
let a;
let b;
let r;
let kase;
for (;;) {
a = this.randNonZero(-7, 7); b = this.randNonZero(-7, 7);
const ninf = Math.max(Math.abs(a), Math.abs(b));
const n2 = Math.sqrt(a * a + b * b);
const n1 = Math.abs(a) + Math.abs(b);
kase = this.randInt(0, 3);
const lo = [n1, n2, ninf, 1][kase];
const hi = [n1 + 3, n1, n2, ninf][kase];
const cands = [];
for (let k = Math.ceil(lo - 1e-9); k < hi - 1e-9 || (kase === 0 && k <= hi); k++) if (k >= 1 && (kase === 0 || k < hi - 1e-9)) cands.push(k);
if (cands.length) { r = this.randChoice(cands); break; }
}
const opts = ['Pour les trois normes $N_1$, $N_2$ et $N_\\infty$', 'Pour $N_2$ et $N_\\infty$ seulement', 'Pour $N_\\infty$ seulement', 'Pour aucune des trois normes'];
const n2s = this._L3sqrt(a * a + b * b);
return this.makeMcq(C, 2, 'Boules fermées pour les normes usuelles',
'Comparer $N_1$, $N_2$ et $N_\\infty$ sur un exemple',
`Dans $\\mathbb{R}^2$, pour quelle(s) norme(s) le vecteur $u = (${a}, ${b})$ appartient-il à la boule fermée $\\overline{B}(0, ${r})$ ?`,
opts[kase],
opts.map((o, i) => [o, `Le vecteur est dans la boule quand sa norme est inférieure ou égale à $${r}$. Vérifier en particulier ${[`$N_1(u) = |${a}| + |${b}|$`, `$N_2(u) = \\sqrt{${a * a} + ${b * b}}$`, `$N_\\infty(u) = \\max(|${a}|, |${b}|)$`][[0, kase ? 1 : 0, kase === 3 ? 2 : 1, 2][i]]}.`]).filter((o, i) => i !== kase),
'Calcule $N_1(u)$, $N_2(u)$ et $N_\\infty(u)$ puis compare-les au rayon.',
'On a toujours $N_\\infty \\le N_2 \\le N_1$.',
`$N_1(u) = ${Math.abs(a) + Math.abs(b)}$, $N_2(u) = ${n2s}$ et $N_\\infty(u) = ${Math.max(Math.abs(a), Math.abs(b))}$. Le vecteur est dans $\\overline{B}(0, ${r})$ pour une norme $N$ si et seulement si $N(u) \\le ${r}$ : ${['les trois normes conviennent', 'seules $N_2$ et $N_\\infty$ conviennent', 'seule $N_\\infty$ convient', 'aucune ne convient'][kase]}.`);
}
if (tier === 3) {
const n = this.randInt(2, 12);
const fam = this.randInt(0, 3);
const P = [
['N_1', 'N_\\infty', String(n), `atteinte pour $x = (1, \\dots, 1)$`],
['N_2', 'N_\\infty', this._L3sqrt(n), `atteinte pour $x = (1, \\dots, 1)$`],
['N_1', 'N_2', this._L3sqrt(n), `par Cauchy-Schwarz, atteinte pour $x = (1, \\dots, 1)$`],
['N_2', 'N_1', '1', `atteinte pour $x = (1, 0, \\dots, 0)$`]
][fam];
return this.makeMcq(C, 3, 'Constantes d\'équivalence des normes',
'Déterminer la meilleure constante entre deux normes usuelles de $\\mathbb{R}^n$',
`Dans $\\mathbb{R}^{${n}}$, quelle est la plus petite constante $c > 0$ telle que pour tout $x$, $${P[0]}(x) \\le c\\, ${P[1]}(x)$ ?`,
`$c = ${P[2]}$`,
[[n, n], [this._L3sqrt(n), Math.sqrt(n)], ['1', 1], [n * n, n * n], [this._L3fs(1, n), 1 / n], [2 * n, 2 * n]].map(([v, x]) => [`$c = ${v}$`, x < [n, Math.sqrt(n), Math.sqrt(n), 1][fam] ? `Cette constante est trop petite : comparer $${P[0]}(x)$ et $${P[1]}(x)$ pour le vecteur ${fam === 3 ? '$x = (1, 0, \\dots, 0)$' : '$x = (1, \\dots, 1)$'}.` : 'L\'inégalité est vraie avec cette constante, mais une plus petite convient encore : chercher un vecteur pour lequel il y a égalité.']),
'Majore chaque $|x_i|$ par $N_\\infty(x)$, ou utilise l\'inégalité de Cauchy-Schwarz.',
'Cherche un vecteur pour lequel l\'inégalité est une égalité.',
`On a $${P[0]}(x) \\le ${P[2] === '1' ? '' : P[2] + '\\, '}${P[1]}(x)$ pour tout $x \\in \\mathbb{R}^{${n}}$, et la constante est optimale (${P[3]}). Donc $c = ${P[2]}$.`);
}
const a = this.randInt(-5, 0);
const b = a + this.randInt(1, 4);
const c = b + this.randInt(1, 3);
const d = c + this.randInt(1, 2);
const e = d + this.randInt(1, 4);
const A = `[${a} ; ${b}[ \\cup \\{${c}\\} \\cup (]${d} ; ${e}[ \\cap \\mathbb{Q})`;
const kind = this.randInt(0, 2);
const ans = [`[${a} ; ${b}] \\cup \\{${c}\\} \\cup [${d} ; ${e}]`, `]${a} ; ${b}[`, `\\{${a}, ${b}, ${c}\\} \\cup [${d} ; ${e}]`][kind];
const dist = [
[`[${a} ; ${b}[ \\cup \\{${c}\\} \\cup [${d} ; ${e}]`, `[${a} ; ${b}] \\cup [${d} ; ${e}]`, `[${a} ; ${b}] \\cup \\{${c}\\} \\cup (]${d} ; ${e}[ \\cap \\mathbb{Q})`, `[${a} ; ${e}]`],
[`]${a} ; ${b}[ \\cup ]${d} ; ${e}[`, `]${a} ; ${b}[ \\cup \\{${c}\\}`, `[${a} ; ${b}[`, '\\emptyset'],
[`\\{${a}, ${b}, ${c}, ${d}, ${e}\\}`, `\\{${a}, ${b}\\}`, `\\{${a}, ${b}, ${c}\\}`, `\\{${a}, ${b}\\} \\cup [${d} ; ${e}]`]
][kind];
const nm = ['l\'adhérence $\\overline{A}$', 'l\'intérieur $\\mathring{A}$', 'la frontière $\\partial A = \\overline{A} \\setminus \\mathring{A}$'][kind];
return this.makeMcq(C, 4, 'Adhérence, intérieur et frontière dans $\\mathbb{R}$',
'Déterminer la topologie d\'une partie de $\\mathbb{R}$ (densité de $\\mathbb{Q}$, points isolés)',
`Dans $\\mathbb{R}$ muni de la distance usuelle, on pose $A = ${A}$. Déterminer ${nm}.`,
`$${ans}$`,
dist.map((s, i) => [`$${s}$`, [
[`Le point $${b}$ n'est pas dans $A$, mais existe-t-il une suite de points de $A$ qui tend vers lui ?`, `Le point $${c}$ appartient à $A$. Une partie est-elle contenue dans son adhérence ?`,
`Entre $${d}$ et $${e}$, un irrationnel est-il limite d'une suite de rationnels ? Pense à la densité de $\\mathbb{Q}$.`, `Un réel strictement compris entre $${b}$ et $${c}$ est-il limite d'une suite de points de $A$ ?`],
[`Un intervalle ouvert contenu dans $]${d} ; ${e}[$ contient des irrationnels, qui ne sont pas dans $A$. Ces points sont-ils intérieurs ?`, `Existe-t-il un intervalle ouvert contenant $${c}$ et inclus dans $A$ ?`,
`Existe-t-il un intervalle ouvert contenant $${a}$ et inclus dans $A$ ? Regarde à gauche de $${a}$.`, `Prends un réel strictement compris entre $${a}$ et $${b}$ : existe-t-il un intervalle ouvert qui le contient et qui est inclus dans $A$ ?`],
[`Un réel strictement compris entre $${d}$ et $${e}$ est-il adhérent à $A$ ? Est-il intérieur à $A$ ?`, `As-tu étudié le point isolé $${c}$ et les rationnels compris entre $${d}$ et $${e}$ ? Sont-ils intérieurs à $A$ ?`,
`Un réel compris entre $${d}$ et $${e}$ est-il adhérent à $A$ ? Est-il intérieur à $A$ ?`, `Le point $${c}$ est dans $A$. Est-il intérieur à $A$ ?`]
][kind][i]]),
'$\\mathbb{Q}$ et $\\mathbb{R} \\setminus \\mathbb{Q}$ sont denses dans $\\mathbb{R}$.',
`Le point $${c}$ est isolé ; aucun intervalle ouvert n'est inclus dans $]${d} ; ${e}[ \\cap \\mathbb{Q}$.`,
`Par densité de $\\mathbb{Q}$, $\\overline{]${d} ; ${e}[ \\cap \\mathbb{Q}} = [${d} ; ${e}]$ et cette partie est d'intérieur vide (densité des irrationnels). Le point $${c}$ est isolé : il est adhérent mais non intérieur. Ainsi $\\overline{A} = [${a} ; ${b}] \\cup \\{${c}\\} \\cup [${d} ; ${e}]$, $\\mathring{A} = ]${a} ; ${b}[$ et $\\partial A = \\{${a}, ${b}, ${c}\\} \\cup [${d} ; ${e}]$.`);
},
_L3sqrt(n) {
let a = 1;
let b = n;
for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) {
if (n % (k * k) === 0) { a = k; b = n / (k * k); break; }
}
if (b === 1) return String(a);
return (a === 1 ? '' : a) + `\\sqrt{${b}}`;
},
_L3MET_fams(tier) {
return { 1: [this._L3MET_norms, this._L3MET_affL1], 2: [this._L3MET_diam, this._L3MET_distBall], 3: [this._L3MET_opnorm, this._L3MET_padic], 4: [this._L3MET_infsup, this._L3MET_distDroite, this._L3MET_distDroite] }[tier];
},
_L3MET_distDroite() {
let a, b, c, x0, y0, num;
do {
a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); c = this.randInt(-6, 6);
x0 = this.randInt(-3, 3); y0 = this.randInt(-3, 3);
num = Math.abs(a * x0 + b * y0 - c);
} while (num === 0 || Math.abs(a) === Math.abs(b));
const inf = Math.random() < 0.5;
const den = inf ? Math.abs(a) + Math.abs(b) : Math.max(Math.abs(a), Math.abs(b));
const other = inf ? Math.max(Math.abs(a), Math.abs(b)) : Math.abs(a) + Math.abs(b);
const ans = this.frac(num, den);
const N = inf ? '\\|\\cdot\\|_\\infty' : '\\|\\cdot\\|_1';
const D = this.poly([[a, 'x'], [b, 'y']]);
const wrong = [this.frac(num, other), String(num), this.frac(num, Math.abs(a)), this.frac(num, Math.abs(b)), this.frac(num, a * a + b * b)];
let px, py;
if (inf) {
const s = Math.sign(a * x0 + b * y0 - c);
px = this.frac(x0 * den - s * Math.sign(a) * num, den); py = this.frac(y0 * den - s * Math.sign(b) * num, den);
} else if (Math.abs(a) > Math.abs(b)) {
px = this.frac(c - b * y0, a); py = String(y0);
} else {
px = String(x0); py = this.frac(c - a * x0, b);
}
return this._L23_mcq('L3-MET', 4, 'Distance d\'un point à une droite pour une norme non euclidienne',
'Calculer une distance à une partie fermée dans $(\\mathbb{R}^2, \\|\\cdot\\|_1)$ ou $(\\mathbb{R}^2, \\|\\cdot\\|_\\infty)$',
`Dans $\\mathbb{R}^2$ muni de la norme $${N}$, on considère la droite $D : ${D} = ${c}$ et le point $P = (${x0} ; ${y0})$. Calculer $d(P, D) = \\inf_{M \\in D} \\|M - P\\|${inf ? '_\\infty' : '_1'}$.`,
`$d(P, D) = ${ans}$`,
[...new Set(wrong)].filter((x) => x !== ans).map((x) => `$d(P, D) = ${x}$`),
`Pour $M = P + (u ; v)$, la condition $M \\in D$ s'écrit $${this.poly([[a, 'u'], [b, 'v']])} = ${c - a * x0 - b * y0}$ : minimise $${inf ? '\\max(|u|, |v|)' : '|u| + |v|'}$ sous cette contrainte.`,
`On a $|${this.poly([[a, 'u'], [b, 'v']])}| \\leq ${inf ? `(|${a}| + |${b}|)\\max(|u|, |v|)` : `\\max(|${a}|, |${b}|)(|u| + |v|)`}$ : cela donne un minorant de la distance ; cherche un point qui l'atteint.`,
`Pour tout $M = P + (u ; v) \\in D$ : $${num} = |${this.poly([[a, 'u'], [b, 'v']])}| \\leq ${den} \\, \\|(u ; v)\\|${inf ? '_\\infty' : '_1'}$, donc $\\|M - P\\| \\geq ${ans}$. Le point $M = \\left(${px} ; ${py}\\right)$ appartient à $D$ et réalise l'égalité. Donc $d(P, D) = \\frac{|${a} \\times ${x0 < 0 ? `(${x0})` : x0} + ${b < 0 ? `(${b})` : b} \\times ${y0 < 0 ? `(${y0})` : y0} - ${c < 0 ? `(${c})` : c}|}{${den}} = ${ans}$ (la norme duale de $${N}$ est $${inf ? '\\|\\cdot\\|_1' : '\\|\\cdot\\|_\\infty'}$).`,
this._L23_fin(num, den), 'Saisir un entier ou une fraction irréductible.'
);
},
_L3MET_norms() {
let v;
do { v = [this.randInt(-6, 6), this.randInt(-6, 6), this.randInt(-6, 6)]; } while (v.filter((x) => x !== 0).length < 2);
const n1 = v.reduce((s, x) => s + Math.abs(x), 0), ni = Math.max(...v.map(Math.abs));
const T = (a, b) => `$(\\|x\\|_1 ; \\|x\\|_\\infty) = ${this._L23_tup([a, b])}$`;
return this._L23_mcq('L3-MET', 1, 'Normes usuelles d\'un vecteur',
'Calculer les normes $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$',
`Dans $\\mathbb{R}^3$, soit $x = ${this._L2_tuple(v)}$. Donner $(\\|x\\|_1 ; \\|x\\|_\\infty)$.`,
T(n1, ni), [T(ni, n1), T(v.reduce((s, y) => s + y, 0), ni), T(n1, Math.max(...v)), T(n1 * n1, ni)].filter((x) => x !== T(n1, ni)),
'$\\|x\\|_1 = \\sum_i |x_i|$ et $\\|x\\|_\\infty = \\max_i |x_i|$.',
'Attention aux valeurs absolues des composantes négatives.',
`$\\|x\\|_1 = ${v.filter((x) => x !== 0).map((x) => Math.abs(x)).join(' + ')} = ${n1}$ et $\\|x\\|_\\infty = ${ni}$. On vérifie $\\|x\\|_\\infty \\leq \\|x\\|_1 \\leq 3\\|x\\|_\\infty$.`,
`(${n1};${ni})`, 'Saisir (‖x‖₁;‖x‖∞).'
);
},
_L3MET_diam() {
const a = this.randInt(1, 7), b = this.randInt(1, 7), nrm = this.randChoice(['1', '\\infty']);
const ans = nrm === '1' ? a + b : Math.max(a, b);
return this.makeMcq('L3-MET', 2, 'Diamètre d\'une partie pour une norme',
'Calculer $\\mathrm{diam}(A) = \\sup_{x, y \\in A} \\|x - y\\|$',
`Dans $\\mathbb{R}^2$ muni de la norme $\\|\\cdot\\|_{${nrm}}$, calculer le diamètre du rectangle $A = [0 ; ${a}] \\times [0 ; ${b}]$.`,
`$\\mathrm{diam}(A) = ${ans}$`,
[nrm === '1' ? [Math.max(a, b), 'C\'est le diamètre pour la norme $\\|\\cdot\\|_{\\infty}$. Pour la norme $\\|\\cdot\\|_{1}$, les écarts sur les deux coordonnées s\'ajoutent.'] : [a + b, 'C\'est le diamètre pour la norme $\\|\\cdot\\|_{1}$. Pour la norme $\\|\\cdot\\|_{\\infty}$, seul compte le plus grand des deux écarts.'], [a * b, 'C\'est l\'aire du rectangle, et non une distance entre deux points.'], [Math.min(a, b), 'C\'est la longueur du plus petit côté : deux points du rectangle peuvent être plus éloignés.'], [a * a + b * b, 'C\'est le carré de la diagonale pour la norme euclidienne, qui n\'est pas la norme choisie ici.']].filter(([x]) => x !== ans).map(([x, m]) => [`$\\mathrm{diam}(A) = ${x}$`, m]),
'Pour $x, y \\in A$, $|x_1 - y_1| \\leq ' + a + '$ et $|x_2 - y_2| \\leq ' + b + '$.',
'Le diamètre est atteint entre deux sommets opposés du rectangle.',
`Pour $x, y \\in A$ : $\\|x - y\\|_{${nrm}} \\leq ${nrm === '1' ? `${a} + ${b}` : `\\max(${a}, ${b})`} = ${ans}$, avec égalité pour $x = (0 ; 0)$ et $y = (${a} ; ${b})$. Donc $\\mathrm{diam}(A) = ${ans}$.`
);
},
_L3MET_opnorm() {
const M = [[this.randInt(-5, 5), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-5, 5)]];
if (M.flat().filter((x) => x !== 0).length < 3) return this._L3MET_opnorm();
const nrm = this.randChoice(['1', '\\infty']);
const rows = M.map((r) => Math.abs(r[0]) + Math.abs(r[1]));
const cols = [0, 1].map((j) => Math.abs(M[0][j]) + Math.abs(M[1][j]));
const ans = nrm === '1' ? Math.max(...cols) : Math.max(...rows);
return this.makeMcq('L3-MET', 3, 'Norme subordonnée d\'une matrice',
'Calculer une norme d\'opérateur sur $\\mathbb{R}^2$',
`Calculer la norme subordonnée $\\|A\\|_{${nrm}} = \\sup_{x \\neq 0} \\frac{\\|Ax\\|_{${nrm}}}{\\|x\\|_{${nrm}}}$ de $A = ${this._L3pm(M)}$.`,
`$\\|A\\|_{${nrm}} = ${ans}$`,
[nrm === '1' ? [Math.max(...rows), 'C\'est la plus grande somme prise sur les lignes : elle correspond à la norme $\\|\\cdot\\|_\\infty$.'] : [Math.max(...cols), 'C\'est la plus grande somme prise sur les colonnes : elle correspond à la norme $\\|\\cdot\\|_1$.'], [M.flat().reduce((s, x) => s + Math.abs(x), 0), 'C\'est la somme des valeurs absolues de tous les coefficients : elle majore la norme subordonnée, sans être atteinte.'], [Math.max(...M.flat().map(Math.abs)), 'C\'est le plus grand coefficient en valeur absolue : l\'image d\'un vecteur de norme $1$ peut avoir une norme plus grande.'], [Math.min(...(nrm === '1' ? cols : rows)), 'C\'est la plus petite des deux sommes, alors que la norme subordonnée est une borne supérieure.'], [Math.max(...(nrm === '1' ? [0, 1].map((j) => Math.abs(M[0][j] + M[1][j])) : M.map((r) => Math.abs(r[0] + r[1])))), 'Les coefficients sont additionnés avec leur signe : la valeur absolue doit porter sur chacun d\'eux.']].filter(([x]) => x !== ans).map(([x, m]) => [`$\\|A\\|_{${nrm}} = ${x}$`, m]),
nrm === '1' ? 'La norme subordonnée à $\\|\\cdot\\|_1$ est le maximum des sommes des valeurs absolues sur les colonnes.' : 'La norme subordonnée à $\\|\\cdot\\|_\\infty$ est le maximum des sommes des valeurs absolues sur les lignes.',
'La borne est atteinte : pour $\\|\\cdot\\|_1$ en un vecteur de base, pour $\\|\\cdot\\|_\\infty$ en un vecteur de coordonnées $\\pm 1$.',
nrm === '1' ? `Sommes par colonne : $${cols.join('$ et $')}$, d'où $\\|A\\|_1 = ${ans}$.` : `Sommes par ligne : $${rows.join('$ et $')}$, d'où $\\|A\\|_\\infty = ${ans}$.`
);
},
_L3MET_infsup() {
const c = this.randInt(1, 4), d = this.randInt(1, 6);
const T = (u, v) => `$(\\inf A ; \\sup A) = ${this._L23_tup([u, v])}$`;
const s = this.frac(2 * c + d, 2), i = -(c + d);
return this._L23_mcq('L3-MET', 4, 'Bornes et points adhérents d\'une partie de $\\mathbb{R}$',
'Déterminer bornes et adhérence d\'un ensemble défini par une suite',
`Soit $A = \\left\\{(-1)^n\\left(${c} + \\frac{${d}}{n}\\right) : n \\geq 1\\right\\}$. Donner $(\\inf A ; \\sup A)$.`,
T(i, s), [T(-c, c), T(i, c + d), T(this.frac(-(2 * c + d), 2), s), T(-c, s)].filter((x) => x !== T(i, s)),
'Sépare les indices pairs (termes positifs) et impairs (termes négatifs).',
`$n \\mapsto ${c} + \\frac{${d}}{n}$ est décroissante : les extrémums sont atteints pour les plus petits indices de chaque parité.`,
`Pour $n$ pair, le plus grand terme est obtenu pour $n = 2$ : $${c} + \\frac{${d}}{2} = ${s}$. Pour $n$ impair, le plus petit est obtenu pour $n = 1$ : $-${c + d}$. Donc $(\\inf A ; \\sup A) = ${this._L23_tup([i, s])}$ (bornes atteintes) ; $\\overline{A} = A \\cup \\{-${c}, ${c}\\}$.`,
`(${i};${this._L23_fin(2 * c + d, 2)})`, 'Saisir (inf A;sup A), fractions acceptées.'
);
},
_L3MET_affL1() {
let a, b;
do { a = this.randNonZero(-6, 6); b = this.randNonZero(-6, 6); } while (a + b === 0);
const change = b * (a + b) < 0;
const N = change ? b * b + (a + b) ** 2 : Math.abs(a + 2 * b), D = change ? 2 * Math.abs(a) : 2;
const f = this.poly([[a, 't'], [b, '']]);
return this.makeExact('L3-MET', 1, 'Norme $\\|\\cdot\\|_1$ d\'une fonction affine',
'Calculer une norme intégrale sur $\\mathcal{C}([0 ; 1])$',
`Sur $E = \\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de la norme $\\|f\\|_1 = \\int_0^1 |f(t)| \\, dt$, calculer $\\|f\\|_1$ pour $f(t) = ${f}$.`,
this._cp_q(N, D),
`Étudie le signe de $f$ sur $[0 ; 1]$ : $f(0) = ${b}$ et $f(1) = ${a + b}$.`,
change
? `$f$ s'annule en $t_0 = ${this.frac(-b, a)}$ : découpe l'intégrale en $t_0$, ou additionne les aires des deux triangles.`
: '$f$ garde un signe constant sur $[0 ; 1]$, donc $\\|f\\|_1 = \\left|\\int_0^1 f(t) \\, dt\\right|$.',
change
? `$f$ change de signe en $t_0 = ${this.frac(-b, a)}$. Les deux triangles ont pour aires $\\frac{1}{2} \\times ${this.frac(-b, a)} \\times ${Math.abs(b)} = ${this.frac(b * b, 2 * Math.abs(a))}$ et $\\frac{1}{2} \\times ${this.frac(a + b, a)} \\times ${Math.abs(a + b)} = ${this.frac((a + b) ** 2, 2 * Math.abs(a))}$, d'où $\\|f\\|_1 = ${this.frac(N, D)}$.`
: `$f$ garde le signe de $${b}$ sur $[0 ; 1]$, donc $\\|f\\|_1 = \\left|\\int_0^1 (${f}) \\, dt\\right| = \\left|${this.frac(a, 2)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\right| = ${this.frac(N, D)}$.`
);
},
_L3MET_distBall() {
const inf = Math.random() < 0.5;
let a1, a2, x1, x2, r, d1, d2, nr;
do {
a1 = this.randInt(-4, 4); a2 = this.randInt(-4, 4); x1 = this.randInt(-6, 6); x2 = this.randInt(-6, 6); r = this.randInt(1, 4);
d1 = x1 - a1; d2 = x2 - a2; nr = inf ? Math.max(Math.abs(d1), Math.abs(d2)) : Math.abs(d1) + Math.abs(d2);
} while (nr <= r || d1 === 0 || d2 === 0 || Math.abs(d1) === Math.abs(d2));
const nm = inf ? '\\infty' : '1';
const calc = inf ? `\\max(${Math.abs(d1)}, ${Math.abs(d2)})` : `${Math.abs(d1)} + ${Math.abs(d2)}`;
return this.makeExact('L3-MET', 2, 'Distance d\'un point à une boule fermée',
'Calculer la distance à une boule dans un espace vectoriel normé',
`Dans $\\mathbb{R}^2$ muni de la norme $\\|\\cdot\\|_{${nm}}$, on note $B$ la boule fermée de centre $A(${a1} ; ${a2})$ et de rayon $${r}$. Calculer la distance $d(M, B)$ du point $M(${x1} ; ${x2})$ à $B$.`,
String(nr - r),
'Dans un espace vectoriel normé, pour la boule fermée $B(A, r)$ : $d(M, B) = \\max(0, \\|M - A\\| - r)$ ; le minimum est atteint sur le segment $[A, M]$.',
`Calcule d'abord $\\|M - A\\|_{${nm}}$ avec $M - A = (${d1} ; ${d2})$.`,
`$\\|M - A\\|_{${nm}} = ${calc} = ${nr} > ${r}$, donc $M \\notin B$ et $d(M, B) = ${nr} - ${r} = ${nr - r}$ : si $P \\in B$, $\\|M - P\\| \\geq \\|M - A\\| - \\|A - P\\| \\geq ${nr - r}$, avec égalité pour $P = A + ${this.frac(r, nr)}(M - A)$.`
);
},
_L3MET_padic() {
let p, v, u, x, y;
do {
p = this.randChoice([2, 3, 5]); v = this.randInt(1, p === 2 ? 5 : p === 3 ? 4 : 3);
u = this.randNonZero(-9, 9); y = this.randInt(-60, 60); x = y + u * p ** v;
} while (u % p === 0 || Math.abs(x) > 400 || x === 0 || y === 0);
const diff = x - y;
return this.makeExact('L3-MET', 3, 'Distance $p$-adique entre deux entiers',
'Calculer une distance ultramétrique',
`On munit $\\mathbb{Z}$ de la distance $${p}$-adique $d_{${p}}(x, y) = ${p}^{-v_{${p}}(x - y)}$ si $x \\neq y$ (et $d_{${p}}(x, x) = 0$), où $v_{${p}}(m)$ est l'exposant de $${p}$ dans la décomposition de $m$. Calculer $d_{${p}}(${x}, ${y})$.`,
this._cp_q(1, p ** v),
`Pour cette distance, $x$ et $y$ sont d'autant plus proches que $x - y$ est divisible par une grande puissance de $${p}$.`,
`Calcule $${x} - ${this.paren(y)} = ${diff}$, puis cherche la plus grande puissance de $${p}$ qui divise ce nombre.`,
`$${x} - ${this.paren(y)} = ${diff} = ${p}^{${v}} \\times ${this.paren(u)}$ avec $${p} \\nmid ${Math.abs(u)}$, donc $v_{${p}}(${diff}) = ${v}$ et $d_{${p}}(${x}, ${y}) = ${p}^{-${v}} = ${this.frac(1, p ** v)}$.`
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
const suite = (a, b) => [...Array(b - a + 1)].map((_, i) => a + i);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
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
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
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
const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;
const ZxZ = (a, b) => r`${ZZ(a)} \times ${ZZ(b)}`, U = (n) => r`(${ZZ(n)})^{\times}`;
const poly = (c, x = 'X') => lin(c, c.map((_, i) => { const d = c.length - 1 - i; return d > 1 ? `${x}^${d}` : d ? x : ''; }));
const intervalle = (a, b, ga, gb) => r`${ga ? '[' : ']'}${a} ; ${b}${gb ? ']' : '['}`;
const reconnaitreNorme = () => {
const a = rnd(2, 5), b = rnd(2, 5), c = rnd(1, 3), d = rnd(1, 4), v = (k, x) => lin([k], [x]);
const V = [
propo(r`$N(x ; y) = ${v(a, '|x|')} + ${v(b, '|y|')}$`, true, r`C'est la norme $\|\cdot\|_1$ du vecteur $(${a}x ; ${b}y)$, et cette application linéaire est injective.`),
propo(r`$N(x ; y) = \max(${v(a, '|x|')}, |y|)$`, true, r`C'est la norme $\|\cdot\|_\infty$ du vecteur $(${a}x ; y)$.`),
propo(r`$N(x ; y) = \sqrt{x^2 + ${a}y^2}$`, true, r`C'est la norme associée au produit scalaire $xx' + ${a}yy'$.`),
propo(r`$N(x ; y) = |x + ${v(c, 'y')}| + |x - ${v(d, 'y')}|$`, true, r`Si $N(x ; y) = 0$, alors $x + ${v(c, 'y')} = 0$ et $x - ${v(d, 'y')} = 0$, donc $x = y = 0$. Les deux autres axiomes viennent de la valeur absolue.`),
propo(r`$N(x ; y) = \max(|x|, |x + ${v(b, 'y')}|)$`, true, r`Si $N(x ; y) = 0$, alors $x = 0$, puis $y = 0$. Les deux autres axiomes viennent de la valeur absolue.`)
], F = [
propo(r`$N(x ; y) = |x - ${v(b, 'y')}|$`, false, r`$N(${b} ; 1) = 0$, alors que $(${b} ; 1)$ n'est pas le vecteur nul.`),
propo(r`$N(x ; y) = ${v(a, 'x^2')} + y^2$`, false, r`En doublant le vecteur, on multiplie $N$ par $4$ au lieu de $2$.`),
propo(r`$N(x ; y) = \sqrt{|x|} + \sqrt{|y|}$`, false, r`En multipliant le vecteur par $4$, on multiplie $N$ par $2$ au lieu de $4$.`),
propo(r`$N(x ; y) = \min(|x|, ${v(b, '|y|')})$`, false, r`$N(1 ; 0) = 0$, alors que $(1 ; 0)$ n'est pas le vecteur nul.`),
propo(r`$N(x ; y) = |x + ${v(b, 'y')}| + |${v(a, 'x')} + ${v(a * b, 'y')}|$`, false, r`Les deux termes s'annulent ensemble : $N(${b} ; -1) = 0$.`),
propo(r`$N(x ; y) = |x| + ${v(a, '|y|')} + 1$`, false, r`$N(0 ; 0) = 1$, alors que la norme du vecteur nul doit être $0$.`),
propo(r`$N(x ; y) = \left(\sqrt{|x|} + \sqrt{|y|}\right)^2$`, false, r`L'inégalité triangulaire est fausse : $N(1 ; 0) + N(0 ; 1) = 2$, mais $N(1 ; 1) = 4$.`)
];
return juger({
titre: 'Reconnaître une norme sur le plan', competence: 'Vérifier les trois axiomes d\'une norme', sujet: r`Les propositions justes sont celles qui définissent une **norme** sur $\mathbb{R}^2$.`, vrai: V, faux: F,
indice: r`Teste les axiomes dans l'ordre : $N(v) = 0$ seulement pour $v = 0$, puis $N(\lambda v) = |\lambda|N(v)$, puis l'inégalité triangulaire.`, indice2: r`Pour réfuter, un seul vecteur suffit : essaie $(1 ; 0)$, $(0 ; 1)$, et un vecteur qui annule l'expression.`
});
};
const rayonBoule = () => {
let b;
do { b = [rnd(-9, -3)]; while (b.length < 6) b.push(b[b.length - 1] + rnd(b.length % 2 ? 3 : 0, b.length % 2 ? 7 : 2)); } while (b[1] === b[2] && b[3] === b[4]);
const i = pick([0, 2, 4]), x = rnd(b[i] + 1, b[i + 1] - 1), ro = Math.min(x - b[i], b[i + 1] - x), U = [0, 2, 4].map((j) => intervalle(b[j], b[j + 1])).join(r` \cup `);
return exo({
title: 'Rayon de la plus grande boule contenue dans un ouvert', skill: 'Appliquer la définition d\'un ouvert',
statement: r`Dans $\mathbb{R}$ muni de la distance usuelle, soit $U = ${U}$.

**Quel est le plus grand réel $\rho$ tel que la boule ouverte $B(${x}, \rho)$ soit contenue dans $U$ ?**`,
answer: String(ro), placeholder: 'Un nombre',
hint1: r`Dans $\mathbb{R}$, la boule ouverte $B(x, \rho)$ est un intervalle. Lequel ?`, hint2: r`$B(x, \rho) = {]x - \rho ; x + \rho[}$. Cherche les deux bornes de $U$ les plus proches de $${x}$, une de chaque côté.`,
solution: r`$B(${x}, \rho) = \left]${x} - \rho ; ${x} + \rho\right[$ est un intervalle qui contient $${x}$. Pour rester dans $U$, il doit rester dans $${intervalle(b[i], b[i + 1])}$.

Les distances de $${x}$ aux deux bornes sont $${x - b[i]}$ et $${b[i + 1] - x}$. La plus petite donne le rayon : $\rho = ${ro}$.

**Contrôle.** $B(${x}, ${ro}) = ${intervalle(x - ro, x + ro)}$ est bien contenue dans $U$, et une boule plus grande contiendrait $${x - b[i] === ro ? b[i] : b[i + 1]}$, qui n'est pas dans $U$.`
});
};
const normeInfTrinome = () => {
let a, s, c, m, M, f, V;
do { a = pick([1, -1, 2, -2]); s = rnd(-1, 3); c = rnd(-9, 9); m = rnd(-3, 0); M = rnd(2, 5); f = (t) => a * (t - s) ** 2 + c; V = [f(m), f(s), f(M)]; } while (s <= m || s >= M || Math.abs(c) === Math.max(...V.map(Math.abs)) || !c || !(a * s * s + c) || Math.max(...V) > 30 || Math.min(...V) < -30 || (Math.min(...V) >= 0 && Math.random() < 0.8));
if (Math.random() < 0.5) { do { c = -a * rnd(4, 20); V = [f(m), f(s), f(M)]; } while (!(a * s * s + c)); }
const N = Math.max(...V.map(Math.abs));
return exo({
title: 'Norme uniforme d\'un trinôme sur un segment', skill: 'Calculer une borne supérieure de |f|',
statement: r`Sur $E = \mathcal{C}([${m} ; ${M}], \mathbb{R})$, on prend la norme $\|f\|_\infty = \sup |f|$. Soit $f(t) = ${poly([a, -2 * a * s, a * s * s + c], 't')}$.

**Calculer $\|f\|_\infty$.**`,
answer: String(N), placeholder: 'Un nombre',
hint1: r`Étudie les variations de $f$ sur $[${m} ; ${M}]$ : ses valeurs extrêmes sont atteintes aux bornes ou là où $f'$ s'annule.`, hint2: r`$\|f\|_\infty$ est le plus grand des nombres $|\max f|$ et $|\min f|$ : n'oublie pas la valeur absolue.`,
solution: r`$f'(t) = ${poly([2 * a, -2 * a * s], 't')}$ s'annule en $t = ${s}$, qui est dans $[${m} ; ${M}]$.

$f(${m}) = ${f(m)}$, $f(${s}) = ${f(s)}$ et $f(${M}) = ${f(M)}$. Le minimum de $f$ est donc $${Math.min(...V)}$ et son maximum $${Math.max(...V)}$.

$\|f\|_\infty = \max(|${Math.min(...V)}|, |${Math.max(...V)}|) = ${N}$.`
});
};
const PARTIES = () => {
const R = rnd(1, 9), a = rnd(1, 5);
return [
[r`\{(x ; y) \mid x^2 + y^2 < ${R}\}`, 1, 0, r`Image réciproque de l'ouvert $]-\infty ; ${R}[$ par une fonction continue. Son complémentaire n'est pas ouvert : le point $(\sqrt{${R}} ; 0)$ est limite de points de l'ensemble.`],
[r`\{(x ; y) \mid xy > ${a}\}`, 1, 0, r`Image réciproque de l'ouvert $]${a} ; +\infty[$ par la fonction continue $(x ; y) \mapsto xy$. Il n'est pas fermé : $(1 ; ${a})$ est limite de points de l'ensemble.`],
[r`\{(x ; y) \mid y > x^2\}`, 1, 0, r`Image réciproque de l'ouvert $]0 ; +\infty[$ par $(x ; y) \mapsto y - x^2$, continue. Il n'est pas fermé : $(0 ; 0)$ est limite des points $\left(0 ; \frac{1}{n}\right)$.`],
[r`\{(x ; y) \mid x \neq ${a}\}`, 1, 0, r`C'est le complémentaire de la droite d'équation $x = ${a}$, qui est fermée. Il n'est pas fermé : $(${a} ; 0)$ est limite des points $\left(${a} + \frac{1}{n} ; 0\right)$.`],
[r`\{(x ; y) \mid xy = ${a}\}`, 0, 1, r`Image réciproque du fermé $\{${a}\}$ par une fonction continue. Aucune boule n'est contenue dans cette courbe : l'ensemble n'est pas ouvert.`],
[r`\{(x ; y) \mid |x| + |y| \le ${R}\}`, 0, 1, r`C'est une boule fermée pour la norme $\|\cdot\|_1$. Aucune boule centrée en $(${R} ; 0)$ n'y est contenue.`],
[r`\{(x ; y) \mid y \ge x^2\}`, 0, 1, r`Image réciproque du fermé $[0 ; +\infty[$ par $(x ; y) \mapsto y - x^2$. Toute boule centrée en $(0 ; 0)$ en sort.`],
[r`\mathbb{Z} \times \mathbb{Z}`, 0, 1, r`Une suite convergente de points à coordonnées entières est constante à partir d'un certain rang : sa limite est dans l'ensemble. Aucune boule n'y est contenue.`],
[r`\mathbb{R} \times \{0\}`, 0, 1, r`Image réciproque du fermé $\{0\}$ par $(x ; y) \mapsto y$. Aucune boule n'est contenue dans cette droite.`],
[r`{]0 ; ${a}]} \times {]0 ; ${a}]}`, 0, 0, r`Toute boule centrée en $(${a} ; ${a})$ en sort, donc il n'est pas ouvert. $\left(\frac{1}{n} ; ${a}\right)$ tend vers $(0 ; ${a})$, qui n'y est pas : il n'est pas fermé.`],
[r`\{(x ; y) \mid x > 0 \text{ et } y \ge 0\}`, 0, 0, r`Toute boule centrée en $(1 ; 0)$ en sort, donc il n'est pas ouvert. $\left(\frac{1}{n} ; 0\right)$ tend vers $(0 ; 0)$, qui n'y est pas : il n'est pas fermé.`],
[r`\left\{\left(\tfrac{1}{n} ; 0\right) \mid n \ge 1\right\}`, 0, 0, r`La suite de ses points tend vers $(0 ; 0)$, qui n'y est pas : il n'est pas fermé. Aucune boule n'y est contenue : il n'est pas ouvert.`],
[r`\mathbb{Q} \times \mathbb{Q}`, 0, 0, r`Toute boule contient un point à coordonnées rationnelles et un point à coordonnées irrationnelles : il n'est ni ouvert ni fermé.`]
];
};
const ouvertsFermes = () => {
const o = Math.random() < 0.5, mot = o ? 'ouvertes' : 'fermées', l = PARTIES().map(([e, x, y, p]) => propo(`$${e}$`, !!(o ? x : y), p));
return juger({
titre: 'Reconnaître des ouverts et des fermés du plan', competence: 'Justifier qu\'une partie est ouverte ou fermée', sujet: r`On travaille dans $\mathbb{R}^2$ avec une norme quelconque. Les propositions justes sont les parties **${mot}** de $\mathbb{R}^2$.`,
vrai: l.filter((x) => x.v), faux: l.filter((x) => !x.v),
indice: r`Peux-tu écrire la partie comme image réciproque d'un ouvert ou d'un fermé de $\mathbb{R}$ par une fonction continue ?`, indice2: o ? 'Pour réfuter, trouve un point dont toute boule sort de la partie. Attention : une partie peut n\'être ni ouverte ni fermée.' : 'Pour réfuter, trouve une suite de points de la partie dont la limite n\'est pas dans la partie. Attention : une partie peut n\'être ni ouverte ni fermée.'
});
};
const frontierePoints = () => {
const a = rnd(-8, -4), b = a + rnd(2, 4), colle = Math.random() < 0.5, c = colle ? b : b + rnd(1, 2), d = c + rnd(2, 4), P = [], g = [0, 1, 2, 3].map(() => Math.random() < 0.5);
if (colle) { g[1] = false; g[2] = false; }
let x = d; suite(1, rnd(1, 3)).forEach(() => { x += rnd(1, 3); P.push(x); });
const F = [...new Set([a, b, c, d, ...P])];
return exo({
title: 'Compter les points de la frontière', skill: 'Déterminer intérieur, adhérence et points isolés',
statement: r`Dans $\mathbb{R}$, soit $A = ${intervalle(a, b, g[0], g[1])} \cup ${intervalle(c, d, g[2], g[3])} \cup \{${P.join(' ; ')}\}$.

**Donner le nombre $f$ de points de la frontière $\partial A$, puis le nombre $i$ de points isolés de $A$.**

*Écrire le couple $(f ; i)$.*`,
answer: rep([F.length, P.length]), placeholder: '(f ; i)',
hint1: r`Détermine $\overline{A}$ et $\mathring{A}$, puis enlève le second du premier.`, hint2: r`$\partial A = \overline{A} \setminus \mathring{A}$ : un point est dans la frontière si toute boule centrée en ce point rencontre à la fois $A$ et son complémentaire.`,
solution: r`**Intérieur.** $\mathring{A} = ${intervalle(a, b)} \cup ${intervalle(c, d)}$ : autour d'une borne ou d'un point seul, toute boule sort de $A$.

**Adhérence.** $\overline{A} = ${colle ? intervalle(a, d, 1, 1) : r`${intervalle(a, b, 1, 1)} \cup ${intervalle(c, d, 1, 1)}`} \cup \{${P.join(' ; ')}\}$.

**Frontière.** $\partial A = \{${F.join(' ; ')}\}$, donc $f = ${F.length}$.${colle ? ` Le point $${b}$ compte une seule fois. Il n'est pas dans $A$, mais il est limite de points de $A$ des deux côtés.` : ''}

**Points isolés.** Ce sont les points de $A$ qui ont une boule où ils sont seuls : $${P.join(', ')}$. Donc $i = ${P.length}$. Les bornes des intervalles ne sont pas isolées.`
});
};
const parametreNonNorme = () => {
let a, b, c; do { a = rnd(-4, 4); b = rnd(2, 5); c = pick([1, 1, 2]); } while (!a || pgcd(b, c) > 1 || (c > 1 && a % c === 0));
const f = pick([(u, v) => r`|${u}| + |${v}|`, (u, v) => r`\max(|${u}|, |${v}|)`, (u, v) => r`\sqrt{(${u})^2 + (${v})^2}`]), u = lin([c, a], ['x', 'y']);
return exo({
title: 'Paramètre pour lequel on n\'a pas une norme', skill: 'Exploiter l\'axiome de séparation',
statement: r`Pour $t \in \mathbb{R}$, on pose $N_t(x ; y) = ${f(u, `${b}x + ty`)}$ sur $\mathbb{R}^2$.

**Pour quelle valeur de $t$ l'application $N_t$ n'est-elle pas une norme ?**`,
answer: qa(a * b, c), placeholder: 'Un nombre',
hint1: r`L'homogénéité et l'inégalité triangulaire sont toujours vraies. Il reste à savoir quand $N_t(x ; y) = 0$ entraîne $x = y = 0$.`, hint2: r`$N_t(x ; y) = 0$ équivaut à un système de deux équations linéaires. Quand a-t-il une solution non nulle ?`,
solution: r`$N_t(x ; y)$ est une norme usuelle du vecteur $(${u} ; ${b}x + ty)$ : l'homogénéité et l'inégalité triangulaire sont vraies pour tout $t$.

**Séparation.** $N_t(x ; y) = 0$ équivaut à $${u} = 0$ et $${b}x + ty = 0$. Ce système a une solution non nulle si et seulement si son déterminant est nul : $${c === 1 ? '' : c}t - ${a < 0 ? `(${a * b})` : a * b} = 0$.

Donc $t = ${ff(a * b, c)}$. Pour cette valeur, $N_t(${-a} ; ${c}) = 0$, alors que ce vecteur n'est pas nul. Pour toute autre valeur de $t$, $N_t$ est une norme.`
});
};
const normeForme = () => {
let a, b, c; do { a = rnd(-5, 5); b = rnd(-5, 5); c = rnd(-6, 6); } while (!a || !b || !c || (a > 0) === (b > 0) && (b > 0) === (c > 0));
const N = Math.abs(a) + Math.abs(b) + Math.abs(c), sg = [a, b, c].map((x) => (x > 0 ? 1 : -1));
return exo({
title: 'Norme d\'une forme linéaire sur les fonctions continues', skill: 'Majorer, puis montrer que la constante est la meilleure',
statement: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $\displaystyle\varphi(f) = ${lin([a, b, c], ['f(0)', 'f(1)', r`\int_0^{\,1} f(t)\,dt`])}$.

**Calculer la norme $\|\varphi\| = \sup\limits_{\|f\|_\infty \le 1} |\varphi(f)|$.**`,
answer: String(N), placeholder: 'Un nombre',
hint1: r`Commence par majorer $|\varphi(f)|$ quand $\|f\|_\infty \le 1$, avec l'inégalité triangulaire.`, hint2: r`Pour s'approcher du majorant, choisis une fonction continue qui vaut $1$ ou $-1$ selon le signe de chaque coefficient, sauf sur de tout petits intervalles.`,
solution: r`**Majoration.** Si $\|f\|_\infty \le 1$, alors $|f(0)| \le 1$, $|f(1)| \le 1$ et $\left|\displaystyle\int_0^{\,1} f(t)\,dt\right| \le 1$. Donc $|\varphi(f)| \le ${Math.abs(a)} + ${Math.abs(b)} + ${Math.abs(c)} = ${N}$.

**La constante est la meilleure.** Soit $f_n$ la fonction continue, affine par morceaux, qui vaut $${sg[0]}$ en $0$, $${sg[2]}$ sur $\left[\frac{1}{n} ; 1 - \frac{1}{n}\right]$ et $${sg[1]}$ en $1$. Alors $\|f_n\|_\infty = 1$, et $\displaystyle\int_0^{\,1} f_n(t)\,dt$ tend vers $${sg[2]}$, car on ne perd qu'une aire inférieure ou égale à $\dfrac{2}{n}$. Donc $\varphi(f_n) \to ${N}$.

Ainsi $\|\varphi\| = ${N}$.${` Cette borne n'est pas atteinte : il faudrait que $f$ vaille $${sg[2]}$ partout sur $]0 ; 1[$ et une autre valeur à une borne, ce qui est impossible pour une fonction continue.`}`
});
};
const normeIntegrale = () => {
let al, be; do { al = rnd(-6, 6); be = rnd(-5, 5); } while (!al || !be || -be / al <= 0 || -be / al >= 1);
const n = be * be + (al + be) ** 2, d = 2 * Math.abs(al);
return exo({
title: 'Norme d\'une forme linéaire donnée par une intégrale', skill: 'Reconnaître une norme subordonnée comme une intégrale',
statement: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $\displaystyle\varphi(f) = \int_0^{\,1} (${lin([al, be], ['t', ''])})f(t)\,dt$.

**Calculer la norme $\|\varphi\| = \sup\limits_{\|f\|_\infty \le 1} |\varphi(f)|$.**

*Écrire une fraction irréductible ou un entier.*`,
answer: qa(n, d), placeholder: 'Une fraction',
hint1: r`Pour rendre $\varphi(f)$ le plus grand possible, quel signe $f(t)$ doit-elle avoir en chaque point ?`, hint2: r`$\|\varphi\| = \displaystyle\int_0^{\,1} |${lin([al, be], ['t', ''])}|\,dt$. La fonction change de signe en $t = ${ff(-be, al)}$.`,
solution: r`**Majoration.** Si $\|f\|_\infty \le 1$, alors $|\varphi(f)| \le \displaystyle\int_0^{\,1} |${lin([al, be], ['t', ''])}|\,dt$.

**Meilleure constante.** On approche la fonction « signe de $${lin([al, be], ['t', ''])}$ » par des fonctions continues $f_n$ à valeurs dans $[-1 ; 1]$, égales à ce signe sauf sur un intervalle de longueur $\dfrac{1}{n}$. Alors $\varphi(f_n)$ tend vers cette intégrale, donc $\|\varphi\|$ lui est égale.

**Calcul.** $${lin([al, be], ['t', ''])}$ s'annule en $t = ${ff(-be, al)}$. L'intégrale est la somme des aires de deux triangles rectangles, de hauteurs $|${be}|$ et $|${al + be}|$ :

$\dfrac{1}{2} \times ${ff(-be, al)} \times ${Math.abs(be)} + \dfrac{1}{2} \times ${ff(al + be, al)} \times ${Math.abs(al + be)} = ${ff(n, d)}$.

Calculer $\left|\displaystyle\int_0^{\,1} (${lin([al, be], ['t', ''])})\,dt\right| = ${ff(Math.abs(al + 2 * be), 2)}$ donnerait une valeur trop petite : c'est seulement $|\varphi(1)|$.`
});
};
const constantesMax = () => {
let a, b; do { a = rnd(1, 9); b = rnd(1, 9); } while (a === b);
const M = Math.max(a, b), v = (k, x) => (k === 1 ? `|${x}|` : `${k}|${x}|`);
return exo({
title: 'Meilleures constantes entre deux normes', skill: 'Encadrer une norme par une autre',
statement: r`Sur $\mathbb{R}^2$, on pose $N(x ; y) = \max(${v(a, 'x')}, ${v(b, 'y')})$ et $\|(x ; y)\|_1 = |x| + |y|$.

**Donner le plus grand réel $\alpha$ et le plus petit réel $\beta$ tels que $\alpha\|v\|_1 \le N(v) \le \beta\|v\|_1$ pour tout $v \in \mathbb{R}^2$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
answer: `(${qa(a * b, a + b)};${M})`, placeholder: '(α ; β)',
hint1: r`Par homogénéité, il suffit d'étudier $N$ sur les vecteurs tels que $|x| + |y| = 1$.`, hint2: r`Pose $|x| = s$ et $|y| = 1 - s$. $N$ est le maximum de deux fonctions affines de $s$, l'une croissante, l'autre décroissante : où est-il minimal ?`,
solution: r`Par homogénéité, on prend $|x| = s$ et $|y| = 1 - s$ avec $s \in [0 ; 1]$. Alors $N = \max(${a === 1 ? '' : a}s, ${b === 1 ? '1 - s' : `${b}(1 - s)`})$.

**Maximum.** Il est atteint à une extrémité : $N = ${b}$ pour $s = 0$ et $N = ${a}$ pour $s = 1$. Donc $\beta = ${M}$, atteint pour $v = ${a > b ? '(1 ; 0)' : '(0 ; 1)'}$.

**Minimum.** La première fonction croît, la seconde décroît : le maximum des deux est minimal quand elles sont égales. $${a === 1 ? '' : a}s = ${b === 1 ? '1 - s' : `${b}(1 - s)`}$ donne $s = ${ff(b, a + b)}$, et $N = ${ff(a * b, a + b)}$. Donc $\alpha = ${ff(a * b, a + b)}$, atteint pour $v$ proportionnel à $(${b} ; ${a})$.

**Contrôle.** $N(${b} ; ${a}) = ${a * b}$ et $\|(${b} ; ${a})\|_1 = ${a + b}$.`
});
};
const bosses = () => {
let a, b; do { a = pick([-2, 1, 2, 3, 4, 6]); b = rnd(1, 4); } while (a > 2 * b);
const ht = { '-2': r`\dfrac{1}{n}`, 1: r`\sqrt{n}`, 2: 'n', 3: r`n\sqrt{n}`, 4: 'n^2', 6: 'n^3' }[a], w = b === 1 ? r`\dfrac{1}{n}` : r`\dfrac{1}{n^${b}}`;
const pw = (e) => (e === 0 ? '1' : e % 2 ? r`n^{${e}/2}` : e === 2 ? 'n' : `n^{${e / 2}}`), lim = (e) => (e < 0 ? 'tend vers $0$' : e === 0 ? 'est constant' : r`tend vers $+\infty$`);
const fig = svg(300, 150, 'Courbe en forme de triangle isocèle de base [0 ; w] et de hauteur h, nulle ensuite', L(20, 120, 290, 120) + L(30, 140, 30, 10) + L(30, 120, 75, 30, { c: BLUE, w: 3 }) + L(75, 30, 120, 120, { c: BLUE, w: 3 }) + L(120, 120, 285, 120, { c: BLUE, w: 3 }) + L(30, 30, 75, 30, { c: SOFT, d: '4 4', w: 1.2 }) + T(18, 35, 'h') + T(120, 138, 'w') + T(18, 137, '0', { w: 500 }));
const e1 = a - 2 * b, e2 = 2 * a - 2 * b;
return G._multiQuestion({
titre: 'Une suite de bosses et plusieurs normes', competence: 'Comparer des convergences pour plusieurs normes',
sujet: r`Sur $[0 ; 1]$, $f_n$ est la fonction continue dont la courbe est un triangle isocèle de base $[0 ; w_n]$ et de hauteur $h_n$, et qui est nulle ensuite, avec $h_n = ${ht}$ et $w_n = ${w}$.${fig}On admet que $\|f_n\|_2^2 = \dfrac{h_n^2\,w_n}{3}$.`,
propositions: [
propo(r`$(f_n)$ tend vers la fonction nulle pour $\|\cdot\|_1$.`, e1 < 0, r`$\|f_n\|_1$ est l'aire du triangle : $\dfrac{h_nw_n}{2} = \dfrac{1}{2} \times ${pw(e1)}$, qui ${lim(e1)}.`),
propo(r`$(f_n)$ tend vers la fonction nulle pour $\|\cdot\|_2$.`, e2 < 0, r`$\|f_n\|_2^2 = \dfrac{1}{3} \times ${pw(e2)}$, qui ${lim(e2)}.`),
propo(r`$(f_n)$ tend vers la fonction nulle pour $\|\cdot\|_\infty$.`, a < 0, r`$\|f_n\|_\infty = h_n = ${ht}$, qui ${lim(a)}.`),
propo(r`La suite $(\|f_n\|_2)$ est bornée.`, e2 <= 0, r`$\|f_n\|_2^2 = \dfrac{1}{3} \times ${pw(e2)}$, qui ${lim(e2)}.`),
propo(r`Pour tout $t \in [0 ; 1]$, $f_n(t)$ tend vers $0$.`, true, r`$f_n(0) = 0$, et si $t > 0$, alors $w_n < t$ à partir d'un certain rang, donc $f_n(t) = 0$.`)
],
indice: r`Écris $\|f_n\|_\infty$, $\|f_n\|_1$ et $\|f_n\|_2$ en fonction de $h_n$ et $w_n$ avant de juger.`, indice2: r`$\|f_n\|_\infty = h_n$, et $\|f_n\|_1$ est l'aire du triangle, c'est-à-dire $\dfrac{h_nw_n}{2}$.`
});
};
const MET_VRAI = [
propo(r`Une partie complète d'un espace métrique est toujours fermée.`, true, r`Si une suite de la partie converge, elle est de Cauchy. Elle a donc une limite dans la partie, et la limite est unique.`),
propo(r`Toute suite de Cauchy est bornée.`, true, r`À partir d'un rang $N$, tous les termes sont à distance au plus $1$ de $x_N$. Les premiers termes sont en nombre fini.`),
propo(r`Dans $E$, $\varnothing$ et $E$ sont à la fois ouverts et fermés.`, true, r`Ils sont tous les deux ouverts, et chacun est le complémentaire de l'autre.`),
propo(r`Une application linéaire de source $\mathbb{R}^n$ est toujours continue.`, true, r`Les normes sur $\mathbb{R}^n$ sont équivalentes. Avec $\|\cdot\|_1$, on a $\|u(x)\| \le \max_i \|u(e_i)\| \times \|x\|_1$.`),
propo(r`Si $f : E \to F$ est continue, l'image réciproque d'un fermé de $F$ est un fermé de $E$.`, true, r`C'est l'une des caractérisations de la continuité.`),
propo(r`Une réunion quelconque d'ouverts est un ouvert.`, true, r`Tout point de la réunion est dans l'un des ouverts, qui contient une boule centrée en ce point.`)
], MET_FAUX = [
propo(r`Une partie qui n'est pas ouverte est fermée.`, false, r`$[0 ; 1[$, dans $\mathbb{R}$, n'est ni ouvert ni fermé.`),
propo(r`Si $d(x_n, x_{n+1}) \to 0$, alors $(x_n)$ est de Cauchy.`, false, r`$x_n = \sqrt{n}$ : $x_{n+1} - x_n \to 0$, mais la suite n'est pas bornée.`),
propo(r`Une réunion quelconque de fermés est un fermé.`, false, r`La réunion des $\left[\frac{1}{n} ; 1\right]$, pour $n \ge 1$, est $]0 ; 1]$.`),
propo(r`L'image d'un fermé par une fonction continue est un fermé.`, false, r`L'image de $\mathbb{R}$ par la fonction $\arctan$ est $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$.`),
propo(r`Deux normes sur un même espace vectoriel sont toujours équivalentes.`, false, r`C'est vrai en dimension finie. Sur $\mathcal{C}([0 ; 1])$, $t \mapsto t^n$ a pour norme $1$ pour $\|\cdot\|_\infty$ et $\frac{1}{n + 1}$ pour $\|\cdot\|_1$.`),
propo(r`Si $F$ est complet et si $f : E \to F$ est un homéomorphisme, alors $E$ est complet.`, false, r`$\mathbb{R}$ est complet et homéomorphe à $]-1 ; 1[$, qui ne l'est pas.`)
];
const jugerMet = () => juger({
titre: 'Espaces métriques : juger des affirmations', competence: 'Trouver un contre-exemple topologique', sujet: r`$E$ et $F$ sont des espaces métriques, ou des espaces normés quand on parle de normes.`, vrai: MET_VRAI, faux: MET_FAUX,
indice: r`Teste chaque affirmation sur $\mathbb{R}$, sur $[0 ; 1[$ et sur $\mathcal{C}([0 ; 1])$.`, indice2: 'Vérifie les mots « finie », « quelconque », « réciproque » et « directe » : ce sont eux qui font la différence.'
});
const MET_MANQUE = [
{ s: r`$A$ est une partie fermée d'un espace métrique $E$.`, c: r`$A$ est complète.`, h: [r`$E$ est complet.`, r`$E$ est borné.`, r`$A$ est bornée.`, r`$A$ n'est pas ouverte.`],
f: [
r`$E = {]0 ; 1]}$ est borné et fermé dans lui-même, mais la suite $\left(\frac{1}{n}\right)$ y est de Cauchy sans limite.`,
r`Dans $E = {]0 ; 1]}$, l'ensemble des $\frac{1}{n}$ est fermé et borné, mais la suite de Cauchy $\left(\frac{1}{n}\right)$ n'y a pas de limite.`,
r`Ne pas être ouverte ne donne aucune limite : dans $E = {]0 ; 1]}$, l'ensemble des $\frac{1}{n}$ est fermé, non ouvert et non complet.`
],
p: r`Une suite de Cauchy de $A$ converge alors dans $E$, et sa limite est dans $A$ car $A$ est fermée. Sans cette hypothèse, c'est faux : dans l'espace $E = {]0 ; 1]}$, $A = \left\{\frac{1}{n} \mid n \ge 1\right\}$ est fermée, bornée et n'est pas ouverte, mais la suite de Cauchy $\left(\frac{1}{n}\right)$ n'a pas de limite dans $A$.` },
{ s: r`$(x_n)$ est une suite de Cauchy de $E$.`, c: r`$(x_n)$ converge dans $E$.`, h: [r`$(x_n)$ a une suite extraite qui converge dans $E$.`, r`$(x_n)$ est bornée.`, r`$d(x_n, x_{n+1}) \to 0$.`, r`$E$ est borné.`],
f: [
r`Une suite de Cauchy est toujours bornée : cela n'apporte rien. Pense à $\left(\frac{1}{n}\right)$ dans $]0 ; 1]$.`,
r`C'est une conséquence de la définition d'une suite de Cauchy : cela n'apporte rien.`,
r`$]0 ; 1]$ est borné, et $\left(\frac{1}{n}\right)$ y est de Cauchy sans limite. D'où pourrait venir la limite ?`
],
p: r`Une suite de Cauchy qui a une valeur d'adhérence converge vers elle. Les trois autres propriétés sont insuffisantes : elles sont vraies pour $\left(\frac{1}{n}\right)$ dans $]0 ; 1]$, qui ne converge pas dans cet espace.` },
{ s: r`$u : E \to F$ est linéaire, entre deux espaces normés.`, c: r`$u$ est continue.`, h: [r`$E$ est de dimension finie.`, r`$F$ est de dimension finie.`, r`$F$ est complet.`, r`$u$ est surjective.`],
f: [
r`Sur $\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$, $u(f) = f(0)$ est à valeurs dans $\mathbb{R}$, mais n'est pas continue. Regarde l'autre espace.`,
r`$\mathbb{R}$ est complet, mais $u(f) = f(0)$, sur $\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$, n'est pas continue.`,
r`$u(f) = f(0)$ est surjective de $\mathcal{C}([0 ; 1])$ sur $\mathbb{R}$, mais n'est pas continue pour $\|\cdot\|_1$.`
],
p: r`C'est la dimension de l'espace de départ qui compte. Sur $E = \mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$, $u(f) = f(0)$ est linéaire, surjective, à valeurs dans $\mathbb{R}$ qui est complet et de dimension $1$, mais elle n'est pas continue.` },
{ s: r`$f, g : E \to F$ sont continues, et $f(x) = g(x)$ pour tout $x$ dans une partie $A$ de $E$.`, c: r`$f = g$ sur $E$.`, h: [r`$A$ est dense dans $E$.`, r`$A$ est infinie.`, r`$A$ est fermée dans $E$.`, r`$A$ est ouverte et non vide.`],
f: [
r`Une partie infinie peut laisser de côté toute une région : $0$ et $\max(0, x)$ sont égales sur $]-\infty ; 0]$, mais pas sur $\mathbb{R}$.`,
r`$]-\infty ; 0]$ est fermée, et $0$ et $\max(0, x)$ y sont égales sans l'être sur $\mathbb{R}$. Il faut pouvoir approcher tout point de $E$.`,
r`$]-\infty ; 0[$ est ouverte, et $0$ et $\max(0, x)$ y sont égales sans l'être sur $\mathbb{R}$. Il faut pouvoir approcher tout point de $E$.`
],
p: r`Tout $x \in E$ est alors limite d'une suite $(a_n)$ de $A$, et $f(x) = \lim f(a_n) = \lim g(a_n) = g(x)$. Avec $f(x) = 0$ et $g(x) = \max(0, x)$, l'égalité est vraie sur $]-\infty ; 0]$ et sur $]-\infty ; 0[$, mais pas sur $\mathbb{R}$.` },
{ s: r`$(U_i)_{i \in I}$ est une famille d'ouverts de $E$.`, c: r`$\displaystyle\bigcap_{i \in I} U_i$ est un ouvert.`, h: [r`$I$ est un ensemble fini.`, r`$I$ est un ensemble dénombrable.`, r`Chaque $U_i$ est borné.`, r`L'intersection n'est pas vide.`],
f: [
r`Les ouverts $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ forment une famille dénombrable, d'intersection $\{0\}$, qui n'est pas ouverte.`,
r`Les ouverts $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ sont bornés, et leur intersection est $\{0\}$, qui n'est pas ouverte.`,
r`L'intersection des $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ est $\{0\}$ : elle n'est pas vide, et elle n'est pas ouverte.`
],
p: r`Avec un nombre fini d'ouverts, on prend le plus petit des rayons, qui reste strictement positif. Les ouverts bornés $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ ont pour intersection $\{0\}$, qui n'est ni vide ni ouverte.` },
{ s: r`$N_1$ et $N_2$ sont deux normes sur un même espace vectoriel $E$.`, c: r`$N_1$ et $N_2$ sont équivalentes.`, h: [r`$E$ est de dimension finie.`, r`$N_1(x) \le N_2(x)$ pour tout $x \in E$.`, r`$E$ est un espace de fonctions continues.`, r`$E$ est complet pour $N_1$.`],
f: [
r`C'est une seule des deux inégalités : $\|f\|_1 \le \|f\|_\infty$ sur $\mathcal{C}([0 ; 1])$, mais ces normes ne sont pas équivalentes.`,
r`C'est justement dans un tel espace que l'on trouve deux normes non équivalentes, comme $\|\cdot\|_1$ et $\|\cdot\|_\infty$ sur $\mathcal{C}([0 ; 1])$.`,
r`$\mathcal{C}([0 ; 1])$ est complet pour $\|\cdot\|_\infty$, et cette norme n'est pas équivalente à $\|\cdot\|_1$.`
],
p: r`C'est un théorème en dimension finie. Sur $\mathcal{C}([0 ; 1])$, $\|f\|_1 \le \|f\|_\infty$, l'espace est complet pour $\|\cdot\|_\infty$, et pourtant ces deux normes ne sont pas équivalentes.` },
{ s: r`$A$ est une partie non vide de $E$, $x \in E$ et $d(x, A) = 0$.`, c: r`$x \in A$.`, h: [r`$A$ est fermée.`, r`$A$ est ouverte.`, r`$A$ est bornée.`, r`$E$ est complet.`],
f: [
r`Avec $A = {]0 ; 1[}$, ouverte, et $x = 0$, $d(x, A) = 0$, mais $x \notin A$.`,
r`Avec $A = {]0 ; 1[}$, bornée, et $x = 0$, $d(x, A) = 0$, mais $x \notin A$.`,
r`$\mathbb{R}$ est complet, mais avec $A = {]0 ; 1[}$ et $x = 0$, $d(x, A) = 0$ et $x \notin A$. La condition doit porter sur $A$.`
],
p: r`$d(x, A) = 0$ signifie $x \in \overline{A}$. Si $A$ est fermée, $\overline{A} = A$. Avec $A = {]0 ; 1[}$ et $x = 0$ dans $\mathbb{R}$, les trois autres hypothèses sont vraies, mais $x \notin A$.` },
{ s: r`$f : E \to F$ est continue et $(x_n)$ est une suite de Cauchy de $E$.`, c: r`$(f(x_n))$ est une suite de Cauchy de $F$.`, h: [r`$f$ est uniformément continue.`, r`$f$ est bijective.`, r`$F$ est complet.`, r`$(x_n)$ est bornée.`],
f: [
r`$x \mapsto \frac{1}{x}$ est bijective de $]0 ; +\infty[$ sur lui-même, mais l'image de $\left(\frac{1}{n}\right)$ est $(n)$.`,
r`Avec $f(x) = \frac{1}{x}$ de $]0 ; +\infty[$ dans $\mathbb{R}$, complet, l'image de la suite de Cauchy $\left(\frac{1}{n}\right)$ est $(n)$.`,
r`Une suite de Cauchy est toujours bornée : cela n'apporte rien. Teste $f(x) = \frac{1}{x}$ sur $\left(\frac{1}{n}\right)$.`
],
p: r`Le même $\eta$ sert alors pour tous les points. Avec $f(x) = \dfrac{1}{x}$ de $]0 ; +\infty[$ dans $]0 ; +\infty[$, bijective, la suite $\left(\frac{1}{n}\right)$ est de Cauchy et bornée, mais son image $(n)$ n'est pas de Cauchy. C'est encore vrai si l'on prend pour espace d'arrivée $\mathbb{R}$, qui est complet.` }
];
const manqueMet = () => manque(MET_MANQUE, 'Cherche dans quelle démonstration du cours cette conclusion apparaît, et ce qui la rend possible.', r`Essaie chaque hypothèse sur un exemple simple : $]0 ; 1]$, $\mathbb{R}$, ou $\mathcal{C}([0 ; 1])$ avec $\|\cdot\|_1$.`);
const ordreMetA = () => pick([
() => preuve('un fermé contient les limites de ses suites', r`Soit $F$ un fermé de $E$ et $(x_n)$ une suite d'éléments de $F$ qui converge vers $\ell \in E$. On veut démontrer que $\ell \in F$.`, [
r`On raisonne par l'absurde : on suppose que $\ell$ appartient au complémentaire $U = E \setminus F$.`,
r`Comme $F$ est fermé, cet ensemble $U$ est ouvert : il existe $\rho > 0$ tel que $B(\ell, \rho) \subset U$.`,
r`Comme $x_n \to \ell$, il existe un rang à partir duquel $x_n$ est dans cette boule.`,
r`Pour ces indices, $x_n \in U$, donc $x_n \notin F$ : c'est impossible.`
], r`La réciproque est vraie aussi : c'est la caractérisation des fermés par les suites.`),
() => preuve('une suite de Cauchy qui a une valeur d\'adhérence converge', r`Soit $(x_n)$ une suite de Cauchy et $(x_{\varphi(n)})$ une suite extraite de limite $\ell$. On veut démontrer que $x_n \to \ell$. Soit $\varepsilon > 0$.`, [
r`La suite est de Cauchy : il existe $N$ tel que $d(x_p, x_q) < \dfrac{\varepsilon}{2}$ pour tous $p, q \ge N$.`,
r`On fixe ensuite $n \ge N$ assez grand pour que $d(x_{\varphi(n)}, \ell) < \dfrac{\varepsilon}{2}$, ce qui est possible car $x_{\varphi(n)} \to \ell$.`,
r`L'indice $\varphi(n)$ ainsi choisi vérifie $\varphi(n) \ge n \ge N$. On peut donc l'utiliser comme indice $q$ : $d(x_p, x_{\varphi(n)}) < \dfrac{\varepsilon}{2}$ pour tout $p \ge N$.`,
r`On ajoute ces deux majorations grâce à l'inégalité triangulaire : $d(x_p, \ell) < \varepsilon$ pour tout $p \ge N$.`
], r`C'est l'argument qui montre qu'un espace compact est complet.`),
() => preuve('une partie complète est fermée', r`Soit $A$ une partie complète d'un espace métrique $E$. On veut démontrer que $A$ est fermée.`, [
r`Soit $(a_n)$ une suite d'éléments de $A$ qui converge vers un point $x \in E$.`,
r`Cette suite converge dans $E$ : elle est donc de Cauchy.`,
r`Puisqu'elle est de Cauchy et que $A$ est complète, elle a une limite $a$ dans $A$.`,
r`La suite a donc deux limites dans $E$, $x$ et $a$. Par unicité, $x = a \in A$.`
], r`Aucune hypothèse sur $E$ n'est nécessaire. Pour l'autre sens (fermé donne complet), il faut que $E$ soit complet.`)
])();
const ordreMetB = () => pick([
() => preuve('une application linéaire continue en 0 est lipschitzienne', r`Soit $u : E \to F$ linéaire entre espaces normés, continue en $0$. On veut démontrer que $u$ est lipschitzienne.`, [
r`La continuité en $0$, avec $\varepsilon = 1$, donne $\eta > 0$ tel que $\|x\| \le \eta$ entraîne $\|u(x)\| \le 1$.`,
r`Soit $x \neq 0$ quelconque. Le vecteur $y = \dfrac{\eta}{\|x\|}x$ est de norme $\eta$ : la propriété précédente donne $\|u(y)\| \le 1$.`,
r`Par linéarité, $u(y) = \dfrac{\eta}{\|x\|}u(x)$. On obtient $\|u(x)\| \le \dfrac{1}{\eta}\|x\|$.`,
r`On applique cette majoration à la différence de deux vecteurs : $\|u(x) - u(x')\| = \|u(x - x')\| \le \dfrac{1}{\eta}\|x - x'\|$.`
], r`Pour une application linéaire, « continue en $0$ », « continue » et « lipschitzienne » veulent dire la même chose.`),
() => preuve('un sous-espace vectoriel ouvert est l\'espace entier', r`Soit $V$ un sous-espace vectoriel d'un espace normé $E$. On suppose que $V$ est ouvert, et l'on veut démontrer que $V = E$.`, [
r`Le vecteur nul est dans $V$. Comme $V$ est ouvert, il existe $\rho > 0$ tel que $B(0, \rho) \subset V$.`,
r`Soit $x \in E$ non nul. On pose $y = \dfrac{\rho}{2\|x\|}x$, qui est de norme $\dfrac{\rho}{2}$.`,
r`Ce vecteur $y$ est dans la boule $B(0, \rho)$, donc dans $V$.`,
r`Or $x = \dfrac{2\|x\|}{\rho}y$ est un multiple de $y$. Comme $V$ est un sous-espace, $x \in V$.`
], r`Un sous-espace vectoriel différent de $E$ est donc toujours d'intérieur vide.`),
() => preuve('image réciproque d\'un ouvert et continuité', r`Soit $f : E \to F$ telle que l'image réciproque de tout ouvert soit ouverte. On veut démontrer que $f$ est continue en $a \in E$. Soit $\varepsilon > 0$.`, [
r`La boule $B(f(a), \varepsilon)$ est un ouvert de $F$.`,
r`Par hypothèse, son image réciproque $U$ est un ouvert de $E$.`,
r`Cet ouvert $U$ contient $a$, car $f(a)$ est le centre de la boule. Il existe donc $\eta > 0$ tel que $B(a, \eta) \subset U$.`,
r`Pour $x$ dans cette nouvelle boule, c'est-à-dire $d(x, a) < \eta$, on a $x \in U$, donc $d(f(x), f(a)) < \varepsilon$.`
], r`La continuité se lit donc sur les seuls ouverts, sans parler de distance.`),
() => preuve('l\'espace des fonctions continues n\'est pas complet pour la norme 1', r`On munit $\mathcal{C}([0 ; 1])$ de $\|f\|_1 = \displaystyle\int_0^{\,1} |f|$. Soit $f_n$ la fonction continue nulle sur $\left[0 ; \frac{1}{2}\right]$, égale à $1$ sur $\left[\frac{1}{2} + \frac{1}{n} ; 1\right]$ et affine entre les deux ($n \ge 3$). On veut démontrer que $(f_n)$ est de Cauchy sans converger.`, [
r`Pour $p \ge q$, $f_p - f_q$ est nulle hors d'un intervalle de longueur $\dfrac{1}{q}$, et $|f_p - f_q| \le 1$. Donc $\|f_p - f_q\|_1 \le \dfrac{1}{q}$.`,
r`Cette majoration montre que $(f_n)$ est de Cauchy. On suppose maintenant qu'elle converge vers une fonction continue $f$.`,
r`Sur $\left[0 ; \frac{1}{2}\right]$, $\displaystyle\int_0^{1/2} |f| \le \|f - f_n\|_1 \to 0$ : cette limite $f$ y est nulle, car elle est continue.`,
r`Le même argument sur $[c ; 1]$, pour tout $c > \dfrac{1}{2}$, montre que $f = 1$ sur $\left]\frac{1}{2} ; 1\right]$.`,
r`Ces deux égalités sont incompatibles avec la continuité de $f$ en $\dfrac{1}{2}$ : la suite ne converge pas.`
], r`Pour $\|\cdot\|_\infty$, ce même espace est complet : la complétude dépend de la norme.`)
])();
const MET_ERREURS = [
{ intro: r`Un étudiant étudie $A = [0 ; 1[$ dans $\mathbb{R}$.`,
l: [r`Toute boule centrée en $0$ contient des nombres négatifs.`, r`Donc $A$ n'est pas ouverte dans $\mathbb{R}$.`, r`Comme $A$ n'est pas ouverte, $A$ est fermée.`, r`$A$ est fermée dans $\mathbb{R}$, qui est complet : $A$ est complète.`],
f: 3, p: r`« Fermé » veut dire « de complémentaire ouvert », et non « pas ouvert ».`, c: r`$1 - \dfrac{1}{n}$ est une suite de $A$ qui tend vers $1 \notin A$ : $A$ n'est ni ouverte ni fermée, et elle n'est pas complète.`,
i: r`Relis la définition d'un fermé : elle ne porte pas sur $A$, mais sur un autre ensemble.`, i2: r`La suite $1 - \dfrac{1}{n}$ a-t-elle sa limite dans $A$ ?` },
{ intro: r`Un étudiant étudie l'intersection $I$ des intervalles $U_n = \left]-\dfrac{1}{n} ; 1 + \dfrac{1}{n}\right[$, pour $n \ge 1$.`,
l: [r`Chaque $U_n$ est un ouvert de $\mathbb{R}$.`, r`Une intersection d'ouverts est un ouvert, donc $I$ est un ouvert.`, r`$x \in I$ équivaut à $0 \le x \le 1$.`, r`Donc $[0 ; 1]$ est un ouvert de $\mathbb{R}$.`],
f: 2, p: r`Seule une intersection **finie** d'ouverts est toujours ouverte. Ici, il y en a une infinité.`, c: r`$I = [0 ; 1]$, qui n'est pas ouvert : toute boule centrée en $0$ en sort.`,
i: r`Combien y a-t-il d'ouverts dans cette intersection ?`, i2: r`Récite la propriété sur les réunions et les intersections d'ouverts, sans oublier l'adjectif.` },
{ intro: r`Un étudiant étudie la suite de réels $x_n = \sqrt{n}$.`,
l: [r`$x_{n+1} - x_n = \dfrac{1}{\sqrt{n + 1} + \sqrt{n}}$.`, r`Donc $|x_{n+1} - x_n| \to 0$.`, r`Les termes se rapprochent les uns des autres : $(x_n)$ est une suite de Cauchy.`, r`$\mathbb{R}$ est complet, donc $(x_n)$ converge.`],
f: 3, p: r`Une suite de Cauchy demande que $|x_p - x_q|$ soit petit pour **tous** les $p, q$ assez grands, pas seulement pour deux indices consécutifs.`, c: r`$x_{4n} - x_n = 2\sqrt{n} - \sqrt{n} = \sqrt{n}$, qui tend vers $+\infty$ : la suite n'est pas de Cauchy.`,
i: r`Calcule $x_{4n} - x_n$.`, i2: r`Dans la définition d'une suite de Cauchy, quels sont les indices $p$ et $q$ autorisés ?` },
{ intro: r`Sur $E = \mathcal{C}([0 ; 1])$, un étudiant étudie $f_n(t) = t^n$.`,
l: [r`$\|f_n\|_1 = \displaystyle\int_0^{\,1} t^n\,dt = \dfrac{1}{n + 1}$.`, r`Les normes de $E$ sont équivalentes : il existe $C > 0$ tel que $\|f\|_\infty \le C\|f\|_1$ pour toute $f \in E$.`, r`Donc $\|f_n\|_\infty \le \dfrac{C}{n + 1}$.`, r`Donc $(f_n)$ tend vers $0$ pour $\|\cdot\|_\infty$.`],
f: 2, p: r`L'équivalence des normes est un théorème en dimension **finie**. $E$ est de dimension infinie.`, c: r`$\|f_n\|_\infty = f_n(1) = 1$ : la suite ne tend pas vers $0$ pour cette norme. Le rapport $\dfrac{\|f_n\|_\infty}{\|f_n\|_1} = n + 1$ n'est pas borné.`,
i: r`Calcule directement $\|f_n\|_\infty$.`, i2: r`Dans quels espaces toutes les normes sont-elles équivalentes ?` },
{ intro: r`Sur $E = \mathcal{C}([0 ; 1])$, un étudiant étudie la forme linéaire $\varphi(f) = f(0)$.`,
l: [r`Pour toute $f \in E$, $|\varphi(f)| \le \|f\|_\infty$.`, r`Donc $\varphi$ est continue sur $E$ muni de $\|\cdot\|_\infty$.`, r`Une application linéaire continue le reste pour toute autre norme : $\varphi$ est continue pour $\|\cdot\|_1$.`, r`Il existe donc $C > 0$ tel que $|f(0)| \le C\displaystyle\int_0^{\,1} |f(t)|\,dt$ pour toute $f \in E$.`],
f: 3, p: r`La continuité dépend de la norme choisie, sauf si les deux normes sont équivalentes. Ce n'est pas le cas ici.`, c: r`Soit $f_n(t) = \max(0, 1 - nt)$. Alors $f_n(0) = 1$ et $\|f_n\|_1 = \dfrac{1}{2n} \to 0$ : aucune constante $C$ ne convient, et $\varphi$ n'est pas continue pour $\|\cdot\|_1$.`,
i: r`Cherche des fonctions qui valent $1$ en $0$ et dont l'intégrale est très petite.`, i2: r`À quelle condition peut-on changer de norme sans changer la continuité ?` }
];
const erreurMet = () => erreur('topologie et normes', 'Repérer l\'argument faux dans une preuve de topologie', pick(MET_ERREURS));
const distanceConstantes = () => {
let a, s, c, m, M, f, V;
do { a = pick([1, -1, 2, -2]); s = rnd(-1, 3); c = rnd(-6, 6); m = rnd(-3, 0); M = rnd(1, 5); f = (t) => a * (t - s) ** 2 + c; V = [f(m), f(s), f(M)]; } while (s <= m || s >= M || !(a * s * s + c));
const hi = Math.max(...V), lo = Math.min(...V);
return exo({
title: 'Distance d\'une fonction aux fonctions constantes', skill: 'Calculer une distance à un sous-espace pour la norme uniforme',
statement: r`Sur $E = \mathcal{C}([${m} ; ${M}], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $D$ le sous-espace des fonctions constantes et $f(t) = ${poly([a, -2 * a * s, a * s * s + c], 't')}$.

**Calculer $d(f, D) = \inf\limits_{k \in \mathbb{R}} \|f - k\|_\infty$.**`,
answer: qa(hi - lo, 2), placeholder: 'Un nombre',
hint1: r`Pour une constante $k$, exprime $\|f - k\|_\infty$ à l'aide du maximum et du minimum de $f$.`, hint2: r`$\|f - k\|_\infty = \max(\max f - k, \; k - \min f)$. Quelle valeur de $k$ équilibre ces deux nombres ?`,
solution: r`**Extrêmes de $f$.** $f'(t) = ${poly([2 * a, -2 * a * s], 't')}$ s'annule en $${s}$. On compare $f(${m}) = ${f(m)}$, $f(${s}) = ${f(s)}$ et $f(${M}) = ${f(M)}$ : $\min f = ${lo}$ et $\max f = ${hi}$.

**Minoration.** Pour tout $k$, $\max f - \min f = (\max f - k) + (k - \min f) \le 2\|f - k\|_\infty$. Donc $\|f - k\|_\infty \ge \dfrac{${hi} - ${par(lo)}}{2} = ${ff(hi - lo, 2)}$.

**Égalité.** Pour $k = \dfrac{\max f + \min f}{2} = ${ff(hi + lo, 2)}$, les deux écarts sont égaux et $\|f - k\|_\infty = ${ff(hi - lo, 2)}$.

Donc $d(f, D) = ${ff(hi - lo, 2)}$, et cette distance est atteinte.`
});
};
const normeInfVers1 = () => {
const S = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1]], abs = (l) => l.reduce((t, x) => t + Math.abs(x), 0);
let A; do A = [0, 1].map(() => [0, 1, 2].map(() => rnd(-4, 4))); while (A.flat().filter((x) => !x).length > 1 || S.some((s) => abs(A.map((l) => l.reduce((t, x, j) => t + x * s[j], 0))) === abs(A.flat())));
const im = S.map((s) => A.map((l) => l.reduce((t, x, j) => t + x * s[j], 0))), N = im.map((v) => Math.abs(v[0]) + Math.abs(v[1])), M = Math.max(...N), i = N.indexOf(M);
return exo({
title: 'Norme subordonnée entre deux normes différentes', skill: 'Trouver où une norme subordonnée est atteinte',
statement: r`Soit $u : \mathbb{R}^3 \to \mathbb{R}^2$ l'application linéaire de matrice $A = ${mat(A)}$. On munit $\mathbb{R}^3$ de $\|\cdot\|_\infty$ et $\mathbb{R}^2$ de $\|\cdot\|_1$.

**Calculer $\|u\| = \sup\limits_{\|x\|_\infty \le 1} \|u(x)\|_1$.**`,
answer: String(M), placeholder: 'Un entier',
hint1: r`La boule unité de $\|\cdot\|_\infty$ est un cube, et $x \mapsto \|u(x)\|_1$ est convexe : en quels points du cube son maximum est-il atteint ?`, hint2: r`Il suffit de tester les sommets $(\pm 1 ; \pm 1 ; \pm 1)$. Deux sommets opposés donnent la même valeur : il en reste quatre à étudier.`,
solution: r`$x \mapsto \|u(x)\|_1$ est convexe. Quand on fixe deux coordonnées, elle est convexe en la troisième, donc maximale à une extrémité de $[-1 ; 1]$. Le maximum sur le cube est ainsi atteint en un sommet. Comme $\|u(-x)\|_1 = \|u(x)\|_1$, quatre sommets suffisent :

| $x$ | $u(x)$ | norme $1$ de $u(x)$ |
|---|---|---|
${S.map((s, k) => `| $${vec(s)}$ | $${vec(im[k])}$ | $${N[k]}$ |`).join('\n')}

Le plus grand résultat est $\|u\| = ${M}$, atteint en $${vec(S[i])}$.

La somme des valeurs absolues des coefficients, $${abs(A.flat())}$, est un majorant, mais il n'est pas atteint.`
});
};
const parametreEuclidien = () => {
const a = rnd(1, 6), c = rnd(2, 12), n = Math.ceil(Math.sqrt(a * c)) - 1, carre = Number.isInteger(Math.sqrt(a * c));
return exo({
title: 'Valeurs du paramètre qui donnent une norme euclidienne', skill: 'Reconnaître un produit scalaire',
statement: r`Pour $t \in \mathbb{R}$, on pose $q_t(x ; y) = ${lin([a, 1, c], ['x^2', '2txy', 'y^2'])}$ sur $\mathbb{R}^2$.

**Pour combien d'entiers $t$ l'application $v \mapsto \sqrt{q_t(v)}$ est-elle une norme sur $\mathbb{R}^2$ ?**`,
answer: String(2 * n + 1), placeholder: 'Un entier',
hint1: r`Il faut d'abord que $q_t(v) > 0$ pour tout $v \neq 0$. Mets $q_t$ sous forme canonique.`, hint2: r`Si $q_t$ est définie positive, $\sqrt{q_t}$ est la norme associée à un produit scalaire. La condition porte sur $${a * c} - t^2$.`,
solution: r`**Condition nécessaire.** Si $\sqrt{q_t}$ est une norme, alors $q_t(v) > 0$ pour tout $v \neq 0$. On écrit

$q_t(x ; y) = ${a === 1 ? r`(x + ty)^2 + (${c} - t^2)y^2` : r`${a}\left(x + \dfrac{t}{${a}}y\right)^2 + \dfrac{${a * c} - t^2}{${a}}y^2`}$.

En annulant la première parenthèse avec $y \neq 0$, on voit qu'il faut $${a * c} - t^2 > 0$.

**Condition suffisante.** Si $t^2 < ${a * c}$, cette écriture montre que $q_t(v) > 0$ pour $v \neq 0$. Alors $q_t(v) = \langle v, v \rangle$ pour le produit scalaire $${a === 1 ? '' : a}xx' + t(xy' + x'y) + ${c}yy'$, et $\sqrt{q_t}$ est la norme associée.

**Compter.** Les entiers tels que $t^2 < ${a * c}$ sont ceux de $${-n}$ à $${n}$ : il y en a $${2 * n + 1}$.${carre ? ` Les valeurs $t = \\pm ${n + 1}$ sont exclues : $q_t$ s'annule alors sur une droite.` : ''}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-MET'(tier) {
return tire(tier, {
1: [reconnaitreNorme, rayonBoule, normeInfTrinome],
2: [ouvertsFermes, frontierePoints, parametreNonNorme, normeForme],
3: [normeIntegrale, constantesMax, bosses, jugerMet, manqueMet, ordreMetA, erreurMet],
4: [distanceConstantes, normeInfVers1, parametreEuclidien, ordreMetB]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-MET"] = "5b0c22";
