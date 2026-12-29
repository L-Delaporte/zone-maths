// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_CMP(tier) {
const more = this._L23_more('L3CMP', tier);
if (more) return more;
const C = 'L3-CMP';
if (tier === 1) {
const a = this.randInt(2, 5);
let b;
do { b = this.randInt(1, 5); } while (b === a);
const r = this.randInt(2, 9), rho = this.randInt(1, 4), rr = rho + this.randInt(1, 3);
const xa = this.randInt(-4, 2), xb = xa + this.randInt(1, 5), ya = this.randInt(-4, 2), yb = ya + this.randInt(1, 5);
const k = this.randNonZero(-6, 6);
const ell = this.poly([[a, 'x^2'], [b, 'y^2']]);
const hyp = this.poly([[a, 'x^2'], [-b, 'y^2']]);
const diam = this.poly([[1, '|x|'], [b, '|y|']]);
const S = (pred) => `\\{(x, y) \\in \\mathbb{R}^2 : ${pred}\\}`;
const compact = [
{ tex: S(`${ell} \\le ${r}`), why: `est fermée (image réciproque du fermé $]-\\infty ; ${r}]$ par une fonction continue) et bornée ($x^2 \\le ${this.frac(r, a)}$ et $y^2 \\le ${this.frac(r, b)}$), donc compacte` },
{ tex: S(`${diam} \\le ${r}`), why: `est fermée (inégalité large sur une fonction continue) et bornée ($|x| \\le ${r}$ et $|y| \\le ${this.frac(r, b)}$), donc compacte` },
{ tex: S(`${rho * rho} \\le x^2 + y^2 \\le ${rr * rr}`), why: `est une couronne fermée : fermée (image réciproque d'un segment par une fonction continue) et bornée (par $${rr}$ pour la norme euclidienne), donc compacte` },
{ tex: S(`x^2 + y^2 = ${r}`), why: `est un cercle : fermé (image réciproque d'un singleton par une fonction continue) et borné, donc compact` },
{ tex: S(`x^2 + y^4 \\le ${r}`), why: `est fermée (inégalité large sur une fonction continue) et bornée ($x^2 \\le ${r}$ et $y^4 \\le ${r}$), donc compacte` },
{ tex: `[${xa} ; ${xb}] \\times [${ya} ; ${yb}]`, why: 'est un produit de deux segments, donc un produit de deux compacts : elle est compacte' },
{ tex: S(`x^2 + y^2 \\le ${r},\\ y \\ge 0`), why: 'est un demi-disque fermé : fermée (intersection de deux fermés) et bornée, donc compacte' },
{ tex: `\\{(0, 0)\\} \\cup \\left\\{\\left(\\frac{1}{n}, \\frac{${Math.abs(k)}}{n}\\right) : n \\geq 1\\right\\}`, why: 'est formée d\'une suite convergente et de sa limite : fermée et bornée, donc compacte' }
];
const non = [
{ tex: S(`${ell} < ${r}`), why: `n'est pas fermée : un point de l'ellipse d'équation $${ell} = ${r}$ est adhérent à cette partie sans lui appartenir` },
{ tex: S(`${hyp} \\le ${r}`), why: `n'est pas bornée : elle contient tous les points $(0, y)$, $y \\in \\mathbb{R}$` },
{ tex: S(`xy = ${k}`), why: `n'est pas bornée : elle contient les points $\\left(t, \\frac{${k}}{t}\\right)$ pour tout $t > 0$` },
{ tex: S(`x^2 \\le ${r}`), why: 'n\'est pas bornée : c\'est une bande verticale, où $y$ n\'est pas contraint' },
{ tex: S(`0 < x^2 + y^2 \\le ${r}`), why: 'n\'est pas fermée : $(0, 0)$ y est adhérent sans lui appartenir' },
{ tex: S(`y = ${this.poly([[a, 'x^2']])}`), why: `n'est pas bornée : elle contient les points $(t, ${this.poly([[a, 't^2']])})$ pour tout réel $t$` },
{ tex: `\\left\\{\\left(x, \\sin\\frac{1}{x}\\right) : 0 < x \\le ${r}\\right\\}`, why: 'n\'est pas fermée : les points d\'abscisse $\\frac{1}{n\\pi}$ y tendent vers $(0, 0)$, qui n\'y appartient pas' },
{ tex: `[${xa} ; ${xb}] \\times ]${ya} ; ${yb}]`, why: `n'est pas fermée : le point $(${xa}, ${ya})$ y est adhérent sans lui appartenir` }
];
const askNon = Math.random() < 0.3;
const good = askNon ? this.randChoice(non) : this.randChoice(compact);
const bad = this.pickDistinct(askNon ? compact : non, 3);
const parts = this.pickDistinct([good, ...bad], 4);
const names = ['A', 'B', 'C', 'D'];
const goodName = names[parts.indexOf(good)];
return this.makeMcq(C, 1, 'Reconnaître une partie compacte de $\\mathbb{R}^2$',
'Appliquer le théorème de Heine-Borel (fermé borné)',
`On considère les parties suivantes de $\\mathbb{R}^2$ :\n${parts.map((p, i) => `- $${names[i]} = ${p.tex}$${i < parts.length - 1 ? ' ;' : '.'}`).join('\n')}\nLaquelle de ces parties ${askNon ? 'n\'est pas compacte' : 'est compacte'} ?`,
`$${goodName}$`,
names.filter((n) => n !== goodName).map((n) => [`$${n}$`, `La partie $${n}$ ${parts[names.indexOf(n)].why}.`]),
'Dans $\\mathbb{R}^2$, une partie est compacte si et seulement si elle est fermée et bornée (théorème de Heine-Borel).',
'Une partie définie par des égalités ou des inégalités larges sur des fonctions continues est fermée. Cherche ensuite si elle contient des points arbitrairement loin de l\'origine, ou s\'il lui manque un point adhérent.',
`En dimension finie, compact équivaut à fermé et borné (théorème de Heine-Borel). ${parts.map((p, i) => `$${names[i]} = ${p.tex}$ ${p.why}.`).join(' ')} La réponse est donc $${goodName}$.`);
}
if (tier === 2) {
const variant = this.randChoice(['point', 'point', 'disques', 'normes']);
if (variant === 'normes') {
const a = this.randInt(1, 9);
let b;
do { b = this.randInt(1, 9); } while (b === a);
const al = Math.min(a, b), be = a + b;
const N = this.poly([[a, '|x|'], [b, '|y|']]);
const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq(C, 2, 'Équivalence des normes : meilleures constantes',
'Utiliser la compacité de la sphère unité en dimension finie',
`Sur $\\mathbb{R}^2$, on pose $N(x, y) = ${N}$ et $\\|(x, y)\\|_\\infty = \\max(|x|, |y|)$. Déterminer le plus grand réel $\\alpha$ et le plus petit réel $\\beta$ tels que $\\alpha \\|v\\|_\\infty \\le N(v) \\le \\beta \\|v\\|_\\infty$ pour tout $v \\in \\mathbb{R}^2$.`,
T(al, be),
[[T(Math.max(a, b), be), 'La valeur de $\\beta$ est juste. Pour $\\alpha$, comparer $N(1, 0)$ et $N(0, 1)$ : l\'inégalité doit être vraie pour les deux vecteurs.'], [T(al, Math.max(a, b)), 'La valeur de $\\alpha$ est juste. Pour $\\beta$, tester le vecteur $(1, 1)$ : l\'inégalité est-elle vérifiée ?'], [T(a, b), 'Ici $\\alpha > \\beta$ : la double inégalité est alors impossible. Calculer $N(1, 0)$, $N(0, 1)$ et $N(1, 1)$.'], [T(b, a), 'Ici $\\alpha > \\beta$ : la double inégalité est alors impossible. Calculer $N(1, 0)$, $N(0, 1)$ et $N(1, 1)$.'], [T(al, a * b), 'La valeur de $\\alpha$ est juste. Pour $\\beta$, les deux coefficients n\'ont pas à être multipliés : calculer $N(1, 1)$.']].filter(([x]) => x !== T(al, be)),
'La sphère unité de $\\|\\cdot\\|_\\infty$ est compacte et $N$ y est continue : $\\alpha$ et $\\beta$ sont le minimum et le maximum de $N$ sur cette sphère.',
'Sur cette sphère, $\\max(|x|, |y|) = 1$ : traite séparément le cas $|x| = 1$, $|y| \\le 1$ et le cas $|y| = 1$, $|x| \\le 1$.',
`Sur la sphère unité de $\\|\\cdot\\|_\\infty$, qui est compacte, $N$ continue atteint ses bornes. Si $|x| = 1$ et $|y| \\le 1$, $N = ${this.poly([[a, ''], [b, '|y|']])}$ décrit $[${a} ; ${a + b}]$ ; si $|y| = 1$ et $|x| \\le 1$, $N = ${this.poly([[b, ''], [a, '|x|']])}$ décrit $[${b} ; ${a + b}]$. Par homogénéité, les meilleures constantes sont $\\alpha = \\min(${a}, ${b}) = ${al}$ et $\\beta = ${be}$.`,
`(${al};${be})`, 'Saisir (alpha;beta).');
}
const [p, q, h] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
const sx = this.randChoice([1, -1]), sy = this.randChoice([1, -1]);
const cx = this.randInt(-5, 5), cy = this.randInt(-5, 5);
const ex = cx + sx * p, ey = cy + sy * q;
const dist = `\\sqrt{${p * p} + ${q * q}} = ${h}`;
if (variant === 'point') {
const r = this.randInt(1, h + 3);
const d = Math.max(0, h - r);
return this._L23_mcq(C, 2, 'Distance d\'un point à un compact',
'Utiliser qu\'une fonction continue sur un compact atteint ses bornes',
`Dans $\\mathbb{R}^2$ euclidien, soit $K$ le disque fermé de centre $C(${cx}, ${cy})$ et de rayon $${r}$, et $P(${ex}, ${ey})$. La distance $d(P, K) = \\min_{x \\in K} \\|P - x\\|_2$ est atteinte car $K$ est compact. Que vaut-elle ?`,
`$${d}$`,
[[h, 'C\'est la distance de $P$ au centre $C$ : le point du disque le plus proche de $P$ n\'est pas le centre.'], [h + r, 'C\'est la distance de $P$ au point du disque le plus éloigné : on cherche ici un minimum.'], [r, 'C\'est le rayon du disque : la position du point $P$ n\'a pas été prise en compte.'], [Math.abs(h - r), 'C\'est la distance de $P$ au cercle qui borde $K$. Mais $P$ est-il à l\'extérieur ou à l\'intérieur du disque ?'], [p + q, 'Les écarts des coordonnées ont été ajoutés : ce n\'est pas la norme euclidienne, et le rayon n\'intervient pas.'], [Math.max(p, q), 'C\'est le plus grand écart entre les coordonnées de $P$ et de $C$ : ce n\'est pas la norme euclidienne, et le rayon n\'intervient pas.']].filter(([v]) => v !== d).map(([v, m]) => [`$${v}$`, m]),
'Pour $x \\in K$, l\'inégalité triangulaire donne $\\|P - x\\|_2 \\ge \\|P - C\\|_2 - \\|C - x\\|_2$.',
`Calcule $\\|P - C\\|_2$, puis compare ce nombre au rayon $${r}$ : le point $P$ est-il dans $K$ ?`,
h > r
? `$\\|P - C\\|_2 = ${dist} > ${r}$ : $P$ est extérieur à $K$. Pour $x \\in K$, $\\|P - x\\|_2 \\ge ${h} - ${r} = ${d}$, avec égalité au point de $K$ situé sur le segment $[C ; P]$ à la distance $${r}$ de $C$. Donc $d(P, K) = ${d}$.`
: `$\\|P - C\\|_2 = ${dist} \\le ${r}$ : $P$ appartient à $K$, donc $d(P, K) = 0$.`,
String(d), 'Saisir un nombre entier.');
}
const r1 = this.randInt(1, h - 2), r2 = this.randInt(1, h - 2);
const d = Math.max(0, h - r1 - r2);
return this._L23_mcq(C, 2, 'Distance entre deux compacts',
'Utiliser qu\'une fonction continue sur un produit de compacts atteint ses bornes',
`Dans $\\mathbb{R}^2$ euclidien, soient $K_1$ le disque fermé de centre $(${cx}, ${cy})$ et de rayon $${r1}$, et $K_2$ le disque fermé de centre $(${ex}, ${ey})$ et de rayon $${r2}$. La distance $d(K_1, K_2) = \\min_{(x, y) \\in K_1 \\times K_2} \\|x - y\\|_2$ est atteinte par compacité. Que vaut-elle ?`,
`$${d}$`,
[h, h - r1, h - r2, h + r1 + r2, Math.abs(h - r1 - r2), d + 1].filter((v) => v !== d).map((v) => `$${v}$`),
'$K_1 \\times K_2$ est compact et $(x, y) \\mapsto \\|x - y\\|_2$ est continue : le minimum existe.',
`Calcule la distance des centres et compare-la à la somme des rayons $${r1} + ${r2}$.`,
h > r1 + r2
? `La distance des centres vaut $${dist} > ${r1} + ${r2}$ : les disques sont disjoints. L'inégalité triangulaire donne $\\|x - y\\|_2 \\ge ${h} - ${r1} - ${r2} = ${d}$, avec égalité pour les points des disques situés sur le segment joignant les centres. Donc $d(K_1, K_2) = ${d}$.`
: `La distance des centres vaut $${dist} \\le ${r1} + ${r2}$ : le point du segment joignant les centres situé à la distance $${Math.min(r1, h)}$ du premier centre appartient aux deux disques. Ils se rencontrent, donc $d(K_1, K_2) = 0$.`,
String(d), 'Saisir un nombre entier.');
}
if (tier === 3) {
const fam = this.randInt(0, 2);
const m = this.randChoice([10, 100, 1000, 4, 5, 20, 50]);
const eps = this.frac(1, m);
let L;
let fx;
let I;
let Ltex;
if (fam === 0) { const M = this.randInt(2, 9); L = [2 * M, 1]; fx = 'x^2'; I = `[0 ; ${M}]`; Ltex = `|x^2 - y^2| = |x + y|\\,|x - y| \\le ${2 * M}|x - y|`; }
else if (fam === 1) { const M = this.randInt(2, 5); L = [3 * M * M, 1]; fx = 'x^3'; I = `[0 ; ${M}]`; Ltex = `|x^3 - y^3| \\le \\sup_{[0 ; ${M}]} 3t^2\\,|x - y| = ${3 * M * M}|x - y|`; }
else { const A = this.randChoice([1, 4, 9, 16, 25]); const r = Math.sqrt(A); L = [1, 2 * r]; fx = '\\sqrt{x}'; I = `[${A} ; +\\infty[`; Ltex = `|\\sqrt{x} - \\sqrt{y}| = \\frac{|x - y|}{\\sqrt{x} + \\sqrt{y}} \\le ${this.frac(1, 2 * r)}|x - y|`; }
const ans = this.frac(L[1], m * L[0]);
return this.makeMcq(C, 3, 'Continuité uniforme : choix explicite de $\\delta$',
'Expliciter le module de continuité uniforme (théorème de Heine)',
`Soit $f(x) = ${fx}$ sur $I = ${I}$ et $\\varepsilon = ${eps}$. En utilisant la meilleure constante $L$ telle que $|f(x) - f(y)| \\le L|x - y|$ sur $I$, quel $\\delta = \\frac{\\varepsilon}{L}$ obtient-on pour que $|x - y| \\le \\delta \\Rightarrow |f(x) - f(y)| \\le \\varepsilon$ ?`,
`$\\delta = ${ans}$`,
[
[`$\\delta = ${this.frac(L[0], m * L[1])}$`, 'C\'est le produit $\\varepsilon L$. Pour que $L|x - y| \\le \\varepsilon$, que doit vérifier $|x - y|$ ?'],
[`$\\delta = ${this.frac(L[1], m * L[0] * 2)}$`, 'Ce $\\delta$ conviendrait, mais il est plus petit que nécessaire : la constante $L$ utilisée n\'est pas la meilleure.'],
[`$\\delta = ${eps}$`, 'Prendre $\\delta = \\varepsilon$ revient à supposer $L = 1$. Quelle est la plus grande valeur de $|f\'|$ sur $I$ ?'],
[`$\\delta = ${this.frac(L[1] * L[1], m * L[0] * L[0])}$`, 'La constante $L$ a été utilisée deux fois : c\'est $\\frac{\\varepsilon}{L^2}$.']
],
'Une fonction lipschitzienne est uniformément continue.',
`Majore $|f(x) - f(y)|$ en fonction de $|x - y|$ sur $${I}$.`,
`On a $${Ltex}$, donc $L = ${this.frac(L[0], L[1])}$ et $\\delta = \\frac{\\varepsilon}{L} = ${ans}$ convient, uniformément en $x$ et $y$.`);
}
const a = this.randInt(1, 4), b = a + this.randInt(1, 4), r = this.randInt(1, 6), m = this.randInt(2, 7);
const kP = this.randInt(1, 9), kN = this.randNonZero(-9, 9), c0 = this.randInt(-5, 5);
const [u, v, w] = this.pickDistinct([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], 3).sort((x, y) => x - y);
const R2 = (p) => `\\{(x, y) \\in \\mathbb{R}^2 : ${p}\\}`;
const R3 = (p) => `\\{(x, y, z) \\in \\mathbb{R}^3 : ${p}\\}`;
const rho2 = 'x^2 + y^2';
const polar = (lo) => `image de $]${lo} ; +\\infty[ \\times \\mathbb{R}$ par l'application continue $(\\rho, \\theta) \\mapsto (\\rho\\cos\\theta, \\rho\\sin\\theta)$`;
const items = [
{ set: R2(`xy > ${kP}`), n: 2,
h: 'La fonction $(x, y) \\mapsto x$ ne s\'annule pas sur $A$ : que dire de son signe sur une partie connexe de $A$ ?',
sol: `$x$ ne s'annule pas sur $A$, donc toute partie connexe de $A$ est contenue dans $\\{x > 0\\}$ ou dans $\\{x < 0\\}$. Chacun des deux morceaux ($y > \\frac{${kP}}{x}$ avec $x > 0$, ou $y < \\frac{${kP}}{x}$ avec $x < 0$) est situé d'un côté du graphe d'une fonction continue, donc connexe par arcs.` },
{ set: R2(`xy \\neq ${kN}`), n: 3,
h: `Sépare $A$ selon le signe de la fonction continue $xy ${this.formatSign(-kN)}$, puis étudie séparément chacun des deux ensembles obtenus.`,
sol: `La fonction continue $xy ${this.formatSign(-kN)}$ ne s'annule pas sur $A$. L'ensemble $\\{xy ${kN > 0 ? '<' : '>'} ${kN}\\}$ est étoilé par rapport à $(0, 0)$, donc connexe. L'ensemble $\\{xy ${kN > 0 ? '>' : '<'} ${kN}\\}$ n'est pas connexe : $x$ n'y s'annule pas et il a deux morceaux, $x > 0$ et $x < 0$, chacun situé d'un côté du graphe d'une fonction continue. Cela fait $1 + 2 = 3$ composantes.` },
kN > 0
? { set: R2(`x^2 - y^2 > ${kN}`), n: 2,
h: 'Montre que $x$ ne peut pas s\'annuler sur $A$.',
sol: `Sur $A$, $x^2 > ${kN} + y^2 > 0$, donc $x$ ne s'annule pas : $\\{x > 0\\}$ et $\\{x < 0\\}$ séparent $A$. Chaque morceau ($x > \\sqrt{${kN} + y^2}$ ou $x < -\\sqrt{${kN} + y^2}$) est situé d'un côté du graphe d'une fonction continue de $y$, donc connexe par arcs.` }
: { set: R2(`x^2 - y^2 > ${kN}`), n: 1,
h: 'Montre que $A$ est étoilée par rapport à l\'origine.',
sol: `$(0, 0) \\in A$ car $0 > ${kN}$. Si $(x, y) \\in A$ et $t \\in [0 ; 1]$, alors $t^2(x^2 - y^2) > ${kN}$ (distinguer le signe de $x^2 - y^2$). $A$ est étoilée par rapport à l'origine, donc connexe par arcs.` },
{ set: R2(`(${rho2} - ${a * a})(${rho2} - ${b * b}) > 0`), n: 2,
h: 'Pose $\\rho^2 = x^2 + y^2$ et résous l\'inéquation en $\\rho^2$.',
sol: `La condition équivaut à $\\rho < ${a}$ ou $\\rho > ${b}$. Le disque ouvert est convexe. L'extérieur du disque fermé de rayon $${b}$ est connexe par arcs : c'est l'${polar(b)}. La fonction continue $\\rho$ sépare ces deux morceaux car elle évite $[${a} ; ${b}]$ sur $A$.` },
{ set: R2(`(${rho2} - ${a * a})(${rho2} - ${b * b}) < 0`), n: 1,
h: 'Pose $\\rho^2 = x^2 + y^2$ et résous l\'inéquation en $\\rho^2$.',
sol: `La condition équivaut à $${a} < \\rho < ${b}$ : $A$ est une couronne ouverte, image de $]${a} ; ${b}[ \\times \\mathbb{R}$ par l'application continue $(\\rho, \\theta) \\mapsto (\\rho\\cos\\theta, \\rho\\sin\\theta)$, donc connexe par arcs.` },
{ set: R2(`${rho2} \\neq ${r * r}`), n: 2,
h: `La fonction continue $${rho2} - ${r * r}$ ne s'annule pas sur $A$ : décris les parties où elle est positive et négative.`,
sol: `La fonction continue $${rho2} - ${r * r}$ ne s'annule pas sur $A$ : le disque ouvert (où elle est négative) et l'extérieur du disque fermé (où elle est positive) sont séparés. Le disque est convexe, l'extérieur est l'${polar(r)}.` },
{ set: R2(`|x| > ${a},\\ |y| > ${b}`), n: 4,
h: 'Quel est le signe de $x$ et de $y$ sur une partie connexe de $A$ ?',
sol: `$x$ et $y$ ne s'annulent pas sur $A$, donc le couple de leurs signes est constant sur toute partie connexe. Les quatre morceaux obtenus sont des produits d'intervalles, donc convexes.` },
{ set: R2(`${this._L2_fx(u, 'y')}${this._L2_fx(v, 'y')}${this._L2_fx(w, 'y')} \\neq 0`), n: 4,
h: 'Trois droites horizontales ont été retirées du plan.',
sol: `Le plan est privé des droites $y = ${u}$, $y = ${v}$ et $y = ${w}$. Il reste quatre bandes convexes, séparées par la fonction continue $(x, y) \\mapsto y$ qui évite $${u}$, $${v}$ et $${w}$ sur $A$.` },
{ set: R2(`${this._L2_fx(u, 'x')}${this._L2_fx(v, 'y')} \\neq 0`), n: 4,
h: 'Une droite verticale et une droite horizontale ont été retirées du plan.',
sol: `Le plan est privé des droites $x = ${u}$ et $y = ${v}$. Il reste quatre quadrants ouverts, convexes, séparés par le couple des signes de $${this.poly([[1, 'x'], [-u, '']])}$ et de $${this.poly([[1, 'y'], [-v, '']])}$.` },
{ set: R2(`y \\neq ${this.poly([[1, 'x^2'], [c0, '']])}`), n: 2,
h: 'Considère le signe de la fonction continue $y - x^2$ corrigée de la constante.',
sol: `La fonction continue $(x, y) \\mapsto y - (${this.poly([[1, 'x^2'], [c0, '']])})$ ne s'annule pas sur $A$. Les deux morceaux, au-dessus et au-dessous du graphe d'une fonction continue, sont connexes par arcs.` },
{ set: `\\mathbb{R}^2 \\setminus \\{P_1, \\dots, P_{${m}}\\}`, extra: `, où $P_1, \\dots, P_{${m}}$ sont $${m}$ points distincts du plan,`, n: 1,
h: 'Relie deux points de $A$ par une ligne brisée à deux segments : combien de choix as-tu pour le sommet intermédiaire ?',
sol: 'Deux points de $A$ peuvent être joints par une ligne brisée à deux segments dont le sommet décrit la médiatrice du segment qui les joint : il y a une infinité de telles lignes, deux à deux disjointes hors des extrémités, et seul un nombre fini d\'entre elles rencontre un $P_i$. $A$ est connexe par arcs. (Dans $\\mathbb{R}$, retirer un point déconnecterait.)' },
{ set: R2(`|x| + |y| > ${r}`), n: 1,
h: 'Écris $A$ en coordonnées polaires : la condition devient $\\rho > g(\\theta)$.',
sol: `En coordonnées polaires, la condition s'écrit $\\rho > g(\\theta) = \\frac{${r}}{|\\cos\\theta| + |\\sin\\theta|}$, avec $g$ continue. L'ensemble $\\{(\\rho, \\theta) : \\rho > g(\\theta)\\}$ est connexe par arcs et $A$ en est l'image continue.` },
{ set: R3(`x^2 + y^2 + z^2 \\neq ${r * r}`), n: 2,
h: `La fonction continue $x^2 + y^2 + z^2 - ${r * r}$ ne s'annule pas sur $A$ : que dire de son signe sur une partie connexe ?`,
sol: 'La boule ouverte (convexe) et l\'extérieur de la boule fermée (connexe par arcs, en coordonnées sphériques) sont séparés par le signe d\'une fonction continue qui ne s\'annule pas.' },
{ set: R3(`z \\neq xy`), n: 2,
h: 'Le signe de la fonction continue $z - xy$ est constant sur toute partie connexe de $A$.',
sol: 'La fonction continue $z - xy$ ne s\'annule pas sur $A$. Les ensembles $\\{z > xy\\}$ et $\\{z < xy\\}$ sont situés de part et d\'autre du graphe d\'une fonction continue, donc connexes par arcs.' },
{ set: R3(`x^2 + y^2 - z^2 > ${kP}`), n: 1,
h: 'Passe en coordonnées cylindriques $(\\rho, \\theta, z)$ et écris la condition sur $\\rho$.',
sol: `La condition s'écrit $\\rho > \\sqrt{${kP} + z^2}$ en coordonnées cylindriques. L'ensemble des $(\\rho, \\theta, z)$ correspondant est connexe par arcs (situé d'un côté d'un graphe continu) et $A$ en est l'image continue.` },
{ set: R3(`x^2 + y^2 - z^2 < -${kP}`), n: 2,
h: 'Montre que $z$ ne peut pas s\'annuler sur $A$.',
sol: `Sur $A$, $z^2 > ${kP} + x^2 + y^2 > 0$, donc $z$ ne s'annule pas. Les deux morceaux $z > \\sqrt{${kP} + x^2 + y^2}$ et $z < -\\sqrt{${kP} + x^2 + y^2}$ sont situés d'un côté d'un graphe continu, donc connexes par arcs.` }
];
const it = this.randChoice(items);
return this._L23_mcq(C, 4, 'Composantes connexes d\'une partie de $\\mathbb{R}^2$ ou $\\mathbb{R}^3$',
'Séparer par le signe d\'une fonction continue et construire des chemins',
`Combien la partie $A = ${it.set}$${it.extra || ''} possède-t-elle de composantes connexes ?`,
`$${it.n}$`,
[1, 2, 3, 4, 5, 6].filter((x) => x !== it.n).map((x) => `$${x}$`),
'Une fonction continue qui ne s\'annule pas sur une partie connexe y garde un signe constant : cela sépare les morceaux. Pour montrer qu\'un morceau est connexe, construis des chemins (partie convexe ou étoilée, côté d\'un graphe, coordonnées polaires).',
it.h,
`${it.sol} Donc $A$ a $${it.n}$ composante${it.n > 1 ? 's' : ''} connexe${it.n > 1 ? 's' : ''}.`,
String(it.n), 'Saisir un nombre entier.');
},
_L3CMP_fams(tier) {
return { 1: [this._L3CMP_image, this._L3CMP_union], 3: [this._L3CMP_delta, this._L3CMP_lebesgue], 4: [this._L3CMP_comp, this._L3CMP_square] }[tier];
},
_L3CMP_image() {
const T = (u, v) => `$(m ; M) = ${this._L23_tup([u, v])}$`;
const variant = this.randChoice(['lin', 'lin', 'quad', 'prod']);
let st, m, M, distr, h2, sol;
if (variant === 'lin') {
const [p, q, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
const a = this.randChoice([1, -1]) * p, b = this.randChoice([1, -1]) * q;
const r = this.randInt(1, 4);
const F = this.poly([[a, 'x'], [b, 'y']]);
M = r * c; m = -M;
st = `Soient $K = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 \\le ${r * r}\\}$ et $f(x, y) = ${F}$. L'image $f(K)$ est un segment $[m ; M]$. Donner $(m ; M)$.`;
distr = [T(-r * (p + q), r * (p + q)), T(0, M), T(-c, c), T(-M, 0), T(-r * r * c, r * r * c)];
h2 = `Applique l'inégalité de Cauchy-Schwarz aux vecteurs $(${a} ; ${b})$ et $(x ; y)$, puis cherche un point de $K$ où il y a égalité.`;
sol = `$K$ est compact (fermé borné) et convexe, donc connexe, et $f$ est continue : $f(K)$ est un segment $[m ; M]$. Par Cauchy-Schwarz, $|f(x, y)| \\le \\sqrt{${a * a} + ${b * b}}\\,\\sqrt{x^2 + y^2} \\le ${c} \\times ${r} = ${M}$, avec égalité au point $\\left(${this.frac(r * a, c)} ; ${this.frac(r * b, c)}\\right)$ de $K$ où $f = ${M}$, et au point opposé où $f = ${m}$.`;
} else if (variant === 'quad') {
const a = this.randNonZero(-5, 5);
let b;
do { b = this.randNonZero(-5, 5); } while (b === a);
const r = this.randInt(1, 4), R2 = r * r;
const F = this.poly([[a, 'x^2'], [b, 'y^2']]);
const lo = Math.min(a, b), hi = Math.max(a, b);
m = R2 * lo; M = R2 * hi;
st = `Soient $K = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = ${R2}\\}$ et $f(x, y) = ${F}$. L'image $f(K)$ est un segment $[m ; M]$. Donner $(m ; M)$.`;
distr = [T(0, M), T(m, R2 * (a + b)), T(r * lo, r * hi), T(lo, hi), T(R2 * (lo - 1), M)];
const ck = r === 1 ? '' : `${r}`;
h2 = `Paramètre le cercle : $x = ${ck}\\cos t$, $y = ${ck}\\sin t$, puis exprime $f$ à l'aide de $\\cos^2 t$ et de $\\sin^2 t$.`;
sol = `Le cercle est compact (fermé borné) et connexe (image de $[0 ; 2\\pi]$ par un paramétrage continu) : $f(K)$ est un segment. Avec $x = ${ck}\\cos t$ et $y = ${ck}\\sin t$, on a $f = ${R2 === 1 ? this.poly([[a, '\\cos^2 t'], [b, '\\sin^2 t']]) : `${R2}\\left(${this.poly([[a, '\\cos^2 t'], [b, '\\sin^2 t']])}\\right)`}$. Comme $\\cos^2 t + \\sin^2 t = 1$, ${R2 === 1 ? 'cette expression' : 'la parenthèse'} décrit exactement $[${lo} ; ${hi}]$. Donc $m = ${m}$ et $M = ${M}$.`;
} else {
const k = this.randNonZero(-6, 6), r = this.randChoice([2, 4, 6]), R2 = r * r;
const F = this.poly([[k, 'xy']]);
M = Math.abs(k) * R2 / 2; m = -M;
st = `Soient $K = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = ${R2}\\}$ et $f(x, y) = ${F}$. L'image $f(K)$ est un segment $[m ; M]$. Donner $(m ; M)$.`;
distr = [T(0, M), T(-Math.abs(k) * R2, Math.abs(k) * R2), T(-Math.abs(k) * R2 / 4, Math.abs(k) * R2 / 4), T(-Math.abs(k) * r / 2, Math.abs(k) * r / 2)];
h2 = `Paramètre le cercle par $x = ${r}\\cos t$, $y = ${r}\\sin t$, puis utilise $\\sin t \\cos t = \\frac{1}{2}\\sin(2t)$.`;
sol = `Le cercle est compact et connexe, donc $f(K)$ est un segment. Avec $x = ${r}\\cos t$ et $y = ${r}\\sin t$, on a $f = ${k * R2}\\cos t \\sin t = ${k * R2 / 2}\\sin(2t)$, qui décrit $[${m} ; ${M}]$ (les valeurs $\\pm 1$ de $\\sin(2t)$ sont atteintes).`;
}
return this._L23_mcq('L3-CMP', 1, 'Image continue d\'un compact connexe de $\\mathbb{R}^2$',
'Utiliser l\'image continue d\'un compact connexe',
st,
T(m, M), distr.filter((x) => x !== T(m, M)),
'L\'image d\'un compact connexe par une fonction continue à valeurs réelles est un segment : ses extrémités sont le minimum et le maximum de la fonction, atteints.',
h2, sol,
`(${m};${M})`, 'Saisir (m;M).'
);
},
_L3CMP_union() {
const k = this.randInt(3, 5);
const ivs = [];
let s = this.randInt(-6, 0), allonge = false;
for (let i = 0; i < k; i++) {
const e = s + this.randInt(allonge ? 2 : 1, 3);
ivs.push({ s, e, lc: Math.random() < 0.5, rc: Math.random() < 0.5 });
allonge = e - s >= 2 && Math.random() < 0.25;
s = allonge ? e - 1 : e + this.randChoice([0, 0, 1, 2]);
}
const J = (I) => `${I.lc ? '[' : ']'}${I.s} ; ${I.e}${I.rc ? ']' : '['}`;
const comps = [];
for (const I of ivs) {
const last = comps[comps.length - 1];
if (last && (I.s < last.e || (I.s === last.e && (last.rc || I.lc)))) {
last.e = I.e; last.rc = I.rc;
} else comps.push({ ...I });
}
const cnt = comps.length;
return this._L23_mcq('L3-CMP', 1, 'Composantes connexes d\'une réunion d\'intervalles',
'Utiliser que les connexes de $\\mathbb{R}$ sont les intervalles',
`Combien la partie $A = ${ivs.map(J).join(' \\cup ')}$ de $\\mathbb{R}$ possède-t-elle de composantes connexes ?`,
`$${cnt}$`,
[k, cnt + 1, cnt > 1 ? cnt - 1 : cnt + 2, 1, k + 1].filter((x) => x !== cnt).map((x) => `$${x}$`),
'Les parties connexes de $\\mathbb{R}$ sont les intervalles : les composantes connexes de $A$ sont ses intervalles maximaux.',
'Deux intervalles qui se chevauchent, ou qui se touchent en un point appartenant à l\'un d\'eux, fusionnent ; $]u ; v[ \\cup ]v ; w[$ ne fusionne pas car $v$ n\'appartient pas à la réunion.',
`En fusionnant les intervalles qui se chevauchent ou se raccordent en un point de $A$, on obtient $A = ${comps.map(J).join(' \\cup ')}$, réunion disjointe de $${cnt}$ intervalle${cnt > 1 ? 's' : ''} maxima${cnt > 1 ? 'ux' : 'l'} : $A$ a $${cnt}$ composante${cnt > 1 ? 's' : ''} connexe${cnt > 1 ? 's' : ''}.`,
String(cnt), 'Saisir un nombre entier.'
);
},
_L3CMP_delta() {
const k = this.randInt(2, 9), e = this.randChoice([10, 100, 1000]);
const ans = this.frac(1, k * e);
return this.makeMcq('L3-CMP', 3, 'Continuité uniforme d\'une fonction lipschitzienne',
'Expliciter $\\delta$ en fonction de $\\varepsilon$',
`La fonction $f$ est $${k}$-lipschitzienne sur $\\mathbb{R}$. Quel est le plus grand $\\delta$ garanti par cette seule information pour que $|x - y| \\leq \\delta \\Rightarrow |f(x) - f(y)| \\leq ${this.frac(1, e)}$ ?`,
`$\\delta = ${ans}$`,
[[this.frac(k, e), 'Le nombre $\\varepsilon$ a été multiplié par la constante de Lipschitz : l\'écart entre les images pourrait alors dépasser largement $\\varepsilon$.'], [this.frac(1, e), 'C\'est $\\varepsilon$ lui-même : ce nombre ne suffirait que pour une fonction $1$-lipschitzienne.'], [this.frac(1, k * k * e), 'Cette valeur convient, mais ce n\'est pas la plus grande : la constante de Lipschitz n\'intervient qu\'une fois.'], [this.frac(2, k * e), 'Avec cette valeur, l\'écart entre les images peut atteindre $2\\varepsilon$.']].map(([x, m]) => [`$\\delta = ${x}$`, m]),
'$|f(x) - f(y)| \\leq k|x - y|$.',
'Il suffit que $k\\delta \\leq \\varepsilon$.',
`Avec $\\delta = \\frac{\\varepsilon}{${k}}$ : $|f(x) - f(y)| \\leq ${k}\\delta = \\varepsilon$. Ici $\\varepsilon = ${this.frac(1, e)}$, donc $\\delta = ${ans}$ (pour $f(x) = ${k}x$, aucun $\\delta$ plus grand ne convient).`
);
},
_L3CMP_comp() {
const pool = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
let n, r, mult, sgn, kind, runs, signs, pieces;
do {
n = this.randInt(2, 5);
r = this.pickDistinct(pool, n).sort((x, y) => x - y);
mult = r.map(() => this.randChoice([1, 1, 2]));
sgn = this.randChoice([1, -1]);
kind = this.randChoice(['>', '<', 'ne', 'ge']);
signs = new Array(n + 1);
signs[n] = sgn;
for (let i = n - 1; i >= 0; i--) signs[i] = mult[i] % 2 ? -signs[i + 1] : signs[i + 1];
pieces = [];
for (let i = 0; i <= n; i++) {
const s = signs[i];
pieces.push({ type: 'I', i, in: kind === 'ne' || (kind === '<' ? s < 0 : s > 0) });
if (i < n) pieces.push({ type: 'R', i, in: kind === 'ge' });
}
runs = [];
let cur = null;
for (const p of pieces) {
if (p.in) {
if (cur) cur.end = p; else cur = { start: p, end: p };
} else if (cur) { runs.push(cur); cur = null; }
}
if (cur) runs.push(cur);
} while (runs.length === 0);
const P = (sgn === -1 ? '-' : '') + r.map((x, i) => (mult[i] === 2 ? `${this._L2_fx(x, 'x')}^2` : this._L2_fx(x, 'x'))).join('');
const sym = { '>': '>', '<': '<', ne: '\\neq', ge: '\\geq' }[kind];
const tex = (run) => {
const p = run.start, q = run.end;
if (p === q && p.type === 'R') return `\\{${r[p.i]}\\}`;
const left = p.type === 'R' ? `[${r[p.i]}` : p.i === 0 ? ']-\\infty' : `]${r[p.i - 1]}`;
const right = q.type === 'R' ? `${r[q.i]}]` : q.i === n ? '+\\infty[' : `${r[q.i]}[`;
if (p.i === 0 && p.type === 'I' && q.type === 'I' && q.i === n) return '\\mathbb{R}';
return `${left} ; ${right}`;
};
const cnt = runs.length;
const listeR = r.map((x, i) => (mult[i] === 2 ? `${x}$ (double)` : `${x}$`)).join(', $');
return this._L23_mcq('L3-CMP', 4, 'Composantes connexes d\'une partie de $\\mathbb{R}$ définie par un polynôme',
'Décrire une partie de $\\mathbb{R}$ comme réunion d\'intervalles maximaux disjoints',
`Soit $P(x) = ${P}$. Combien la partie $A = \\{x \\in \\mathbb{R} : P(x) ${sym} 0\\}$ possède-t-elle de composantes connexes ?`,
`$${cnt}$`,
[1, 2, 3, 4, 5, 6, 7].filter((x) => x !== cnt).map((x) => `$${x}$`),
'Les composantes connexes d\'une partie de $\\mathbb{R}$ sont ses intervalles maximaux : dresse le tableau de signes de $P$.',
`Les racines de $P$ sont $${listeR} ; le signe de $P$ ne change qu'aux racines de multiplicité impaire, et $P$ est ${sgn > 0 ? 'positif' : 'négatif'} au voisinage de $+\\infty$.`,
`Les racines sont $${listeR}. Le tableau de signes de $P$ donne $A = ${runs.map(tex).join(' \\cup ')}$, réunion disjointe de $${cnt}$ intervalle${cnt > 1 ? 's' : ''} maxima${cnt > 1 ? 'ux' : 'l'} : $A$ a $${cnt}$ composante${cnt > 1 ? 's' : ''} connexe${cnt > 1 ? 's' : ''}.`,
String(cnt), 'Saisir un nombre entier.'
);
},
_L3CMP_lebesgue() {
const k = this.randChoice([3, 3, 4]), ans = this.randInt(1, 8), D = this.randInt(-6, 4);
const rang = this.randInt(0, k - 2), o = [];
for (let i = 0; i < k - 1; i++) { let x; do { x = i === rang ? ans : ans + this.randInt(1, 5); } while (o.includes(x)); o.push(x); }
const U = []; let a = D - this.randInt(1, 3), b = D + this.randInt(1, 3);
for (let i = 0; i < k - 1; i++) { const debut = b; b = debut + o[i]; U.push([a, b]); a = debut; b += this.randInt(0, 3); }
const L = b + this.randInt(1, 3); U.push([a, L + this.randInt(1, 2)]);
const noms = Math.random() < 0.5 ? U.map((_, i) => i + 1) : this.shuffleArray(U.map((_, i) => i + 1));
const iv = ([x, y]) => `\\left]${x} ; ${y}\\right[`;
const cap = (i) => { const [x, y] = [noms[i], noms[i + 1]].sort((s, t) => s - t); return `U_${x} \\cap U_${y} = ${iv([U[i + 1][0], U[i][1]])}`; };
const liste = noms.map((_, i) => i + 1).map((n) => `$U_${n} = ${iv(U[noms.indexOf(n)])}$`);
const j = [U[rang + 1][0], U[rang][1]], autre = rang ? 0 : 1;
return this.makeExact('L3-CMP', 3, 'Nombre de Lebesgue d\'un recouvrement',
'Déterminer un nombre de Lebesgue explicite',
`Le segment $K = [${D} ; ${L}]$ est recouvert par les ouverts ${liste.slice(0, -1).join(', ')} et ${liste[k - 1]}. Déterminer le plus grand réel $\\delta > 0$ tel que toute partie de $K$ de diamètre strictement inférieur à $\\delta$ soit incluse dans l'un des $U_i$.`,
String(ans),
'Repère l\'ordre des intervalles, de gauche à droite. Une partie de $K$ pose problème si elle dépasse d\'un intervalle sans tenir dans le suivant : regarde les zones de chevauchement.',
`Calcule la longueur de chaque zone de chevauchement. Par exemple, $${cap(autre)}$ est de longueur $${o[autre]}$.`,
`Les chevauchements, de gauche à droite, sont ${o.map((x, i) => `$${cap(i)}$, de longueur $${x}$`).join(' ; ')}. Le plus court a pour longueur $${ans}$.\n\nSoit une partie de diamètre strictement inférieur à $${ans}$, de borne inférieure $s$. Parmi les $U_i$ qui contiennent $s$, prenons celui qui va le plus loin à droite. Si la partie en dépassait, elle traverserait tout le chevauchement suivant, donc son diamètre serait supérieur ou égal à $${ans}$ : c'est impossible. Elle est donc incluse dans ce $U_i$.\n\nEn revanche, le segment $[${j[0]} ; ${j[1]}]$ est de diamètre $${ans}$ et n'est inclus dans aucun $U_i$ : aucun $\\delta > ${ans}$ ne convient. Le plus grand $\\delta$ vaut donc $${ans}$.`
);
},
_L3CMP_square() {
let c, p, q;
do { c = this.randInt(1, 3); p = this.randInt(-5, 5); q = this.randInt(-5, 5); } while (Math.abs(p) <= c && Math.abs(q) <= c && Math.random() < 0.6);
const sq = (v, t) => (v === 0 ? `${t}^2` : `(${t} ${v > 0 ? '-' : '+'} ${Math.abs(v)})^2`);
const Mx = (c + Math.abs(p)) ** 2 + (c + Math.abs(q)) ** 2;
const cl = (v) => Math.max(-c, Math.min(c, v));
const m = (p - cl(p)) ** 2 + (q - cl(q)) ** 2;
const sx = p > 0 ? -c : c, sy = q > 0 ? -c : c;
return this.makeExact('L3-CMP', 4, 'Extremums sur un carré compact',
'Utiliser la compacité et l\'interprétation géométrique d\'une fonction',
`Soit $K = [-${c} ; ${c}]^2$ et $f(x, y) = ${sq(p, 'x')} + ${sq(q, 'y')}$. Justifier que $f$ admet sur $K$ un maximum $M$ et un minimum $m$, puis donner $(M ; m)$.`,
`(${Mx};${m})`,
`$K$ est compact et $f$ est continue, donc les bornes sont atteintes. $f(x, y)$ est le carré de la distance euclidienne de $(x, y)$ au point $\\Omega(${p} ; ${q})$.`,
`Le maximum est atteint au sommet de $K$ le plus éloigné de $\\Omega$, le minimum au point de $K$ le plus proche de $\\Omega$ (obtenu en ramenant chaque coordonnée de $\\Omega$ dans $[-${c} ; ${c}]$).`,
`Le point de $K$ le plus proche de $\\Omega$ est $(${cl(p)} ; ${cl(q)})$, d'où $m = f(${cl(p)}, ${cl(q)}) = ${m}$. Le sommet le plus éloigné est $(${sx} ; ${sy})$, d'où $M = (${c + Math.abs(p)})^2 + (${c + Math.abs(q)})^2 = ${Mx}$. Donc $(M ; m) = (${Mx} ; ${m})$.`,
{ instruction: 'Saisir le couple sous la forme (M;m), par exemple (25;4).' }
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
const inp = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
const F = (n, d) => `$${U.frac(n, d)}$`;
const sup = (e) => (e === 1 ? '' : `^{${e}}`);
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const DEDICATED = {
'agreg-12'(t, id) {
const fam = {
lipschitz() {
const a = R(0, 3), b = a + R(1, 4);
if (Math.random() < 0.5) {
const p = R(1, 6), q = R(1, 4), s = a + q;
return ask(id, t, 'Constante de Lipschitz sur un segment', 'Montrer qu\'une application est lipschitzienne',
r`Quelle est la plus petite constante $k$ telle que la fonction $f : x \mapsto \dfrac{${p}}{x + ${q}}$ soit $k$-lipschitzienne sur $[${a} ; ${b}]$ ?`,
F(p, s * s), [F(p, (b + q) * (b + q)), F(p, s), F(p, q * q), F(p, s * (b + q))],
r`Pour une fonction de classe $\mathcal{C}^1$ sur un segment, cette constante est le maximum de $|f'|$.`,
r`$|f'(x)| = \frac{${p}}{(x + ${q})^2}$ est décroissante sur $[${a} ; ${b}]$.`,
r`$|f'(x)| = \frac{${p}}{(x + ${q})^2}$ est maximale en $x = ${a}$, où elle vaut $\frac{${p}}{${s}^2} = ${U.frac(p, s * s)}$. L'inégalité des accroissements finis montre que cette constante convient ; le taux d'accroissement en $${a}$ tend vers $f'(${a})$, donc aucune constante plus petite ne convient.`, inp(p, s * s));
}
const m = NZ(-4, 4), n = NZ(-9, 9);
const da = 2 * m * a + n, db = 2 * m * b + n, v = Math.max(Math.abs(da), Math.abs(db));
return ask(id, t, 'Constante de Lipschitz sur un segment', 'Montrer qu\'une application est lipschitzienne',
r`Quelle est la plus petite constante $k$ telle que la fonction $f : x \mapsto ${U.polyX([m, n, 0])}$ soit $k$-lipschitzienne sur $[${a} ; ${b}]$ ?`,
`$${v}$`, [`$${Math.min(Math.abs(da), Math.abs(db))}$`, `$${Math.abs(m * (a + b) + n)}$`, `$${2 * Math.abs(m) * b + Math.abs(n)}$`, `$${v + 1}$`],
r`Pour une fonction de classe $\mathcal{C}^1$ sur un segment, cette constante est le maximum de $|f'|$.`,
r`$f'$ est affine : $|f'|$ atteint son maximum en une extrémité du segment.`,
r`$f'(x) = ${U.polyX([2 * m, n])}$ est affine, donc $|f'|$ est maximale en une extrémité. $f'(${a}) = ${da}$ et $f'(${b}) = ${db}$ : la meilleure constante est $${v}$.`, v);
},
iterations() {
const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [7, 10], [9, 10]]);
const d = pick([1, 2, 3, 4, 5]), p = R(2, 6);
const k = a / b;
const n = Math.ceil(Math.log(Math.pow(10, -p) * (1 - k) / d) / Math.log(k) - 1e-12);
const naive = Math.ceil(Math.log(Math.pow(10, -p) / d) / Math.log(k) - 1e-12);
return ask(id, t, 'Nombre d\'itérations garanti', 'Estimer l\'erreur dans une méthode de point fixe',
r`Soit $f$ une contraction de rapport $\frac{${a}}{${b}}$ d'un espace métrique complet, $x_{n+1} = f(x_n)$ et $\ell$ son point fixe. On sait que $d(x_0, x_1) = ${d}$. Quel est le plus petit entier $n$ pour lequel l'estimation a priori garantit que $d(x_n, \ell) \leq 10^{-${p}}$ ?`,
`$${n}$`, [`$${n - 1}$`, `$${n + 1}$`, `$${naive === n ? n + 3 : naive}$`, `$${n + 2}$`],
r`L'estimation a priori est $d(x_n, \ell) \leq \frac{k^n}{1-k}\,d(x_0, x_1)$.`,
r`Il faut résoudre $\left(\frac{${a}}{${b}}\right)^n \times ${U.frac(b * d, b - a)} \leq 10^{-${p}}$ ; prenez le logarithme, en faisant attention au signe de $\ln\frac{${a}}{${b}}$.`,
r`On cherche le plus petit $n$ tel que $\frac{k^n}{1-k} \times ${d} \leq 10^{-${p}}$ avec $k = \frac{${a}}{${b}}$, c'est-à-dire $k^n \leq ${U.frac(b - a, b * d)} \times 10^{-${p}}$. Comme $\ln k < 0$, cela équivaut à $n \geq \frac{\ln\left(${U.frac(b - a, b * d)} \times 10^{-${p}}\right)}{\ln\frac{${a}}{${b}}} \approx ${U.dec(Math.log(Math.pow(10, -p) * (1 - k) / d) / Math.log(k), 2)}$. Donc $n = ${n}$.`, n);
},
affine() {
const m = R(3, 7);
const row = () => { let u, v; do { u = NZ(-4, 4); v = NZ(-4, 4); } while (Math.abs(u) + Math.abs(v) >= m); return [u, v]; };
const [a, b] = row(), [c, d] = row();
const X = NZ(-5, 5), Y = NZ(-5, 5);
const E = m * X - a * X - b * Y, G = m * Y - c * X - d * Y;
const k = Math.max(Math.abs(a) + Math.abs(b), Math.abs(c) + Math.abs(d));
return ask(id, t, 'Limite d\'une suite récurrente affine du plan', 'Appliquer le théorème du point fixe',
r`Soit $(x_0, y_0) \in \mathbb{R}^2$ et, pour tout $n \in \mathbb{N}$,
$$x_{n+1} = \frac{1}{${m}}\left(${U.poly([[a, 'x_n'], [b, 'y_n'], [E, '']])}\right), \qquad y_{n+1} = \frac{1}{${m}}\left(${U.poly([[c, 'x_n'], [d, 'y_n'], [G, '']])}\right).$$
Quelle est la limite de la suite $(x_n)$ ?`,
`$${X}$`, [`$${Y === X ? X + 2 : Y}$`, `$${-X}$`, `$${X + 1}$`, `$${E === X ? X - 2 : E}$`],
r`Montrez que l'application affine associée est contractante pour la norme $\|\cdot\|_\infty$.`,
r`La limite est le point fixe $(x, y)$ : résolvez le système linéaire de deux équations obtenu en supprimant les indices.`,
r`Pour $\|\cdot\|_\infty$, l'application est lipschitzienne de rapport $\frac{${k}}{${m}} < 1$ et $\mathbb{R}^2$ est complet : la suite converge vers l'unique point fixe, pour tout $(x_0, y_0)$. Ce point vérifie $${U.poly([[m - a, 'x'], [-b, 'y']])} = ${E}$ et $${U.poly([[-c, 'x'], [m - d, 'y']])} = ${G}$, dont l'unique solution est $(x, y) = (${X} ; ${Y})$. Donc $x_n \to ${X}$.`, X);
},
composantes() {
const s = R(3, 5);
const roots = U.pickDistinct([-4, -3, -2, -1, 0, 1, 2, 3, 4], s).sort((x, y) => x - y);
const mult = roots.map(() => pick([1, 1, 2, 3]));
const sg = pick([1, -1]), large = Math.random() < 0.5;
const sign = Array(s + 1);
sign[s] = sg;
for (let i = s - 1; i >= 0; i--) sign[i] = mult[i] % 2 ? -sign[i + 1] : sign[i + 1];
const pos = sign.filter((x) => x > 0).length;
let v;
if (!large) v = pos;
else {
const glued = roots.filter((_, i) => sign[i] > 0 && sign[i + 1] > 0).length;
const isolated = roots.filter((_, i) => sign[i] < 0 && sign[i + 1] < 0).length;
v = pos - glued + isolated;
}
if (v === 0) return fam.composantes();
const P = (sg < 0 ? '-' : '') + roots.map((x, i) => `${x === 0 ? 'x' : `(x ${U.formatSign(-x)})`}${sup(mult[i])}`).join('');
const ends = [r`-\infty`, ...roots.map(String), r`+\infty`];
const list = sign.map((x, i) => (x > 0 ? `$]${ends[i]} ; ${ends[i + 1]}[$` : null)).filter(Boolean).join(', ') || 'aucun';
return ask(id, t, 'Composantes connexes d\'une partie de la droite', 'Compter des composantes connexes',
r`Soit $P(x) = ${P}$. Combien de composantes connexes a l'ensemble $\{x \in \mathbb{R} : P(x) ${large ? r`\geq` : '>'} 0\}$ ?`,
`$${v}$`, [`$${v + 1}$`, `$${Math.max(1, v - 1) === v ? v + 2 : v - 1}$`, `$${s + 1}$`, `$${pos}$`],
r`Faites un tableau de signes : une racine de multiplicité paire ne change pas le signe.`,
large ? r`Les racines appartiennent à l'ensemble : elles peuvent relier deux intervalles, ou former des points isolés.` : r`Les racines n'appartiennent pas à l'ensemble : deux intervalles voisins où $P > 0$ restent séparés.`,
r`$P > 0$ exactement sur les intervalles suivants : ${list}. ${large ? r`On ajoute les racines : celles qui séparent deux intervalles où $P > 0$ les relient ; celles qui sont entourées de deux intervalles où $P < 0$ forment des singletons.` : r`Les racines sont exclues, donc ces intervalles sont les composantes connexes.`} Le nombre de composantes connexes est $${v}$.`, v);
},
droites() {
const L = R(3, 6), lines = [];
while (lines.length < L) {
const l = [pick(['v', 'h', 'p', 'm']), R(-3, 3)];
if (!lines.some((x) => x[0] === l[0] && x[1] === l[1])) lines.push(l);
}
lines.sort((x, y) => 'vhpm'.indexOf(x[0]) - 'vhpm'.indexOf(y[0]) || x[1] - y[1]);
const co = { v: [1, 0], h: [0, 1], p: [-1, 1], m: [1, 1] };
const pts = {};
for (let i = 0; i < L; i++) for (let j = i + 1; j < L; j++) {
const [a, b] = co[lines[i][0]], [c, d] = co[lines[j][0]], e = lines[i][1], f = lines[j][1], D = a * d - b * c;
if (D === 0) continue;
const key = `${2 * (e * d - b * f) / D};${2 * (a * f - e * c) / D}`.replace(/-0(?!\d)/g, '0');
(pts[key] = pts[key] || new Set()).add(i).add(j);
}
const mu = Object.values(pts).map((s) => s.size);
const v = 1 + L + mu.reduce((s, x) => s + x - 1, 0);
const eq = { v: (c) => `x = ${c}`, h: (c) => `y = ${c}`, p: (c) => `y = ${U.poly([[1, 'x'], [c, '']])}`, m: (c) => `y = ${U.poly([[-1, 'x'], [c, '']])}` };
const list = lines.map((l) => `$${eq[l[0]](l[1])}$`).join(' ; ');
const multi = mu.filter((x) => x > 2).length;
return ask(id, t, 'Régions découpées par des droites', 'Compter des composantes connexes',
r`Combien de composantes connexes a le complémentaire dans $\mathbb{R}^2$ de la réunion des $${L}$ droites d'équations ${list} ?`,
`$${v}$`, [`$${1 + L + L * (L - 1) / 2}$`, `$${v - 1}$`, `$${v + 1}$`, `$${2 * L}$`, `$${Math.pow(2, L)}$`],
r`Ajoutez les droites une par une : une nouvelle droite crée autant de régions qu'elle a de tronçons.`,
r`Une droite coupée en $j$ points distincts par les précédentes a $j + 1$ tronçons. Attention aux droites parallèles et aux points communs à plus de deux droites.`,
r`Chaque région est une intersection de demi-plans ouverts, donc convexe, donc connexe : il suffit de compter les régions. Ajouter une droite qui coupe les précédentes en $j$ points distincts crée $j + 1$ régions. Au total, le nombre de régions est $1 + ${L} + \sum_M (\mu(M) - 1)$, où $\mu(M)$ est le nombre de droites passant par le point d'intersection $M$. Il y a ici $${mu.length}$ point${mu.length > 1 ? 's' : ''} d'intersection, ${multi ? `dont $${multi}$ où passent au moins trois droites` : 'tous communs à deux droites seulement'}, et la somme vaut $${v - 1 - L}$. Le nombre de composantes connexes est $${v}$.`, v);
},
adherence() {
const a = NZ(-4, 4), b = NZ(-4, 4), c = NZ(-3, 3);
const T = pick([
[r`\cos\left(\frac{n\pi}{2}\right)`, [2, 0, -2, 0]], [r`\sin\left(\frac{n\pi}{2}\right)`, [0, 2, 0, -2]],
[r`\cos\left(\frac{2n\pi}{3}\right)`, [2, -1, -1]], [r`\cos\left(\frac{n\pi}{3}\right)`, [2, 1, -1, -2, -1, 1]]
]);
const per = T[1].length % 2 ? 2 * T[1].length : T[1].length;
const vals = [];
for (let n = 0; n < per; n++) vals.push(2 * a * (n % 2 ? -1 : 1) + b * T[1][n % T[1].length]);
const uniq = [...new Set(vals)].sort((x, y) => x - y);
const v = uniq.length;
return ask(id, t, 'Nombre de valeurs d\'adhérence', 'Déterminer des valeurs d\'adhérence',
r`Combien de valeurs d'adhérence a la suite de terme général $u_n = ${U.poly([[a, '(-1)^n'], [b, T[0]]])} ${c < 0 ? '-' : '+'} \dfrac{${Math.abs(c)}}{n + 1}$ ?`,
`$${v}$`, [[`$${per}$`, r`C'est une période de la partie périodique. Certaines valeurs sont-elles prises plusieurs fois au cours d'une période ?`],
[`$${T[1].length}$`, r`C'est la période du terme trigonométrique seul : il faut aussi tenir compte de $(-1)^n$, puis des valeurs répétées.`],
[`$${new Set(T[1]).size}$`, r`C'est le nombre de valeurs prises par le terme trigonométrique seul : il faut aussi tenir compte de $(-1)^n$.`],
[`$${2 * new Set(T[1]).size}$`, r`Vous avez multiplié les nombres de valeurs des deux termes : toutes les combinaisons sont-elles atteintes, et donnent-elles des sommes différentes ?`],
[`$${v + 1}$`, r`Le terme $\frac{${Math.abs(c)}}{n + 1}$ tend vers $0$ : il n'ajoute pas de valeur d'adhérence.`],
[`$${v - 1}$`, r`Il manque une valeur : dressez la liste complète pour $n = 0, \dots, ${per - 1}$ avant de retirer les répétitions.`]],
r`Le dernier terme tend vers $0$ : il ne change pas les valeurs d'adhérence.`,
r`Le reste est périodique, de période $${per}$ : calculez ses valeurs sur une période et retirez les répétitions.`,
r`Une suite périodique a pour valeurs d'adhérence les valeurs qu'elle prend, et ajouter une suite de limite nulle ne change rien. Sur une période, pour $n = 0, \dots, ${per - 1}$, les valeurs sont $${vals.map((x) => U.frac(x, 2)).join(' ; ')}$. Les valeurs distinctes sont $${uniq.map((x) => U.frac(x, 2)).join(' ; ')}$ : il y en a $${v}$.`, v);
},
boules() {
const n = t >= 4 ? 3 : 2;
const L = Array.from({ length: n }, () => R(1, 6));
const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 1], [3, 5], [2, 5], [5, 4], [4, 5]]);
const parts = L.map((x) => Math.ceil(x * q / (2 * p) - 1e-9));
const v = parts.reduce((x, y) => x * y, 1);
const pave = L.map((x) => `[0 ; ${x}]`).join(r` \times `);
return ask(id, t, 'Recouvrement d\'un pavé par des boules', 'Utiliser la précompacité',
r`$\mathbb{R}^{${n}}$ est muni de la norme $\|\cdot\|_\infty$. Quel est le nombre minimal de boules **fermées** de rayon $${U.frac(p, q)}$ nécessaires pour recouvrir le pavé $${pave}$ ?`,
`$${v}$`, [`$${L.map((x) => Math.ceil(x * q / p - 1e-9)).reduce((x, y) => x * y, 1)}$`, `$${parts.reduce((x, y) => x + y, 0)}$`, `$${v + 1}$`, `$${L.map((x) => Math.floor(x * q / (2 * p) + 1e-9) + 1).reduce((x, y) => x * y, 1)}$`],
r`À quoi ressemble une boule fermée pour la norme $\|\cdot\|_\infty$ ? Quelle est la longueur de son côté ?`,
r`Une boule a pour côté $${U.frac(2 * p, q)}$. Traitez chaque direction séparément ; pour la minoration, cherchez des points deux à deux distants de plus de $${U.frac(2 * p, q)}$.`,
r`Une boule fermée est un pavé de côté $${U.frac(2 * p, q)}$. Il faut $${parts.join(' ; ')}$ intervalles de cette longueur pour recouvrir les côtés de longueurs $${L.join(' ; ')}$ : $${parts.join(r` \times `)} = ${v}$ boules suffisent. Ce nombre est minimal : si un côté de longueur $L$ exige $m$ intervalles, on peut y placer $m$ points deux à deux distants de plus de $${U.frac(2 * p, q)}$ ; le produit de ces familles donne $${v}$ points dont deux quelconques ne sont jamais dans une même boule.`, v);
}
};
const byTier = {
1: ['lipschitz', 'adherence', 'composantes'],
2: ['lipschitz', 'affine', 'iterations', 'composantes'],
3: ['iterations', 'affine', 'droites', 'boules'],
4: ['droites', 'boules', 'iterations', 'adherence']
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
'agreg-12': ['L3-CMP']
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-12"] = "a050aa";
