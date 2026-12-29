// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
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
_L2_fx(r, X = 'X') {
return r === 0 ? X : `(${X} ${this.formatSign(-r)})`;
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
const rep = (l) => `(${l.join(';')})`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const s_ = (n) => (n > 1 ? 's' : '');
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
const cercle = (x, y, ray, o = {}) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${R2(ray)}" fill="${o.f || 'none'}" stroke="${o.c || BLUE}" stroke-width="${o.w || 2.4}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const compose = (s, t) => t.map((x) => s[x - 1]);
const poly = (c, x = 'X') => lin(c, c.map((_, i) => { const d = c.length - 1 - i; return d > 1 ? `${x}^${d}` : d ? x : ''; }));
const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
const intervalle = (a, b, ga, gb) => r`${ga ? '[' : ']'}${a} ; ${b}${gb ? ']' : '['}`;
const repF = (l) => `(${l.map(([n, d]) => qa(n, d)).join(';')})`;
const valeursAdherence = () => {
const cas = rnd(1, 3), a = rnd(2, 6), c = rnd(1, 5); let u, n, expl, m;
if (cas === 1) { m = rnd(3, 9); u = r`u_n = ${a}\cos\left(\dfrac{n\pi}{${m}}\right) + \dfrac{${c}}{n + 1}`; n = m + 1; expl = r`$\cos\left(\dfrac{n\pi}{${m}}\right)$ est périodique, de période $${2 * m}$. Elle prend $${m + 1}$ valeurs distinctes pour $n = 0, 1, \dots, ${m}$, car $\cos$ est strictement décroissante sur $[0 ; \pi]$. Les rangs suivants redonnent les mêmes valeurs, puisque $\cos(2\pi - x) = \cos(x)$.`; }
else if (cas === 2) { m = rnd(5, 13); n = Math.floor(m / 2) + 1; u = r`u_n = ${a}\cos\left(\dfrac{2n\pi}{${m}}\right) - \dfrac{${c}}{n + 1}`; expl = r`$\cos\left(\dfrac{2n\pi}{${m}}\right)$ est périodique, de période $${m}$. Les rangs $n$ et $${m} - n$ donnent la même valeur. Il reste $n = 0, 1, \dots, ${Math.floor(m / 2)}$, qui donnent $${n}$ valeurs distinctes, car $\cos$ est strictement décroissante sur $[0 ; \pi]$.`; }
else { let p; do { m = rnd(4, 15); p = rnd(2, m - 1); } while (pgcd(p, m) === 1 && Math.random() < 0.7); const d = pgcd(p, m); n = m / d; u = r`u_n = ${a}e^{\frac{${2 * p}ni\pi}{${m}}} + \dfrac{${c}}{n + 1}`; expl = r`Le terme périodique ne dépend que de $${p}n$ modulo $${m}$. ${d === 1 ? r`Comme $${p}$ et $${m}$ sont premiers entre eux, $${p}n$ prend toutes les valeurs modulo $${m}$` : r`Le pgcd de $${p}$ et $${m}$ est $${d}$ : $${p}n$ prend $\dfrac{${m}}{${d}} = ${n}$ valeurs modulo $${m}$`}. On obtient $${n}$ valeurs distinctes.`; }
return exo({
title: 'Compter les valeurs d\'adhérence d\'une suite', skill: 'Déterminer les limites des suites extraites',
statement: r`Soit, pour $n \in \mathbb{N}$, $${u}$.

**Combien la suite $(u_n)$ a-t-elle de valeurs d'adhérence ?**

*Une valeur d'adhérence est la limite d'une suite extraite.*`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Sépare un terme périodique et un terme qui tend vers $0$.`, hint2: 'Les valeurs d\'adhérence sont les valeurs distinctes du terme périodique : compte-les sur une période.',
solution: r`$\dfrac{${c}}{n + 1} \to 0$ : ce terme ne change pas les limites des suites extraites. Les valeurs d'adhérence sont celles du terme périodique, dont chaque valeur est prise une infinité de fois.

${expl}

La suite est à valeurs dans un compact. Elle a **${n}** valeurs d'adhérence ; comme il y en a plus d'une, elle diverge.`
});
};
const imageSegment = () => {
let a, h, k, p, q; do { a = pick([-3, -2, -1, 1, 2, 3]); h = rnd(-3, 3); k = rnd(-6, 6); p = h - rnd(-1, 4); q = p + rnd(2, 5); } while (h - p === q - h);
const f = (x) => a * (x - h) ** 2 + k, dedans = p < h && h < q, v = [f(p), f(q)].concat(dedans ? [k] : []), M = [Math.min(...v), Math.max(...v)], P = poly([a, -2 * a * h, a * h * h + k], 'x');
return exo({
title: 'Image d\'un segment par une fonction continue', skill: 'Combiner compacité et connexité',
statement: r`Soit $f(x) = ${P}$ et $K = [${p} ; ${q}]$.

**L'image $f(K)$ est un segment $[m ; M]$. Lequel ?**

*Écrire le couple $(m ; M)$.*`,
answer: rep(M), placeholder: '(m ; M)',
hint1: r`Le minimum et le maximum sont atteints. En quels points de $K$ peuvent-ils l'être ?`, hint2: r`Compare $f(${p})$, $f(${q})$ et la valeur au point où $f'$ s'annule, si ce point est dans $K$.`,
solution: r`$K$ est compact et connexe, et $f$ est continue : $f(K)$ est compact et connexe dans $\mathbb{R}$. C'est donc un segment $[m ; M]$, où $m$ et $M$ sont le minimum et le maximum de $f$ sur $K$.

$f'(x) = ${poly([2 * a, -2 * a * h], 'x')}$ s'annule en $${h}$, qui ${dedans ? 'est' : 'n\'est pas'} à l'intérieur de $K$.${dedans ? '' : r` La fonction $f$ est donc monotone sur $K$.`}

Valeurs à comparer : $f(${p}) = ${f(p)}$, $f(${q}) = ${f(q)}$${dedans ? r` et $f(${h}) = ${k}$` : ''}.

Donc $f(K) = [${M[0]} ; ${M[1]}]$.${dedans ? r` L'image n'est pas le segment d'extrémités $f(${p})$ et $f(${q})$ : $f$ n'est pas monotone sur $K$.` : ''}`
});
};
const sousRecouvrement = () => {
let N, I, G0;
const glouton = () => { let c = 0; const out = []; while (c <= N) { const l = I.filter(([a, b]) => a < c && c < b).sort((x, y) => y[1] - x[1])[0]; if (!l) return null; out.push(l); c = l[1]; } return out; };
do { N = rnd(6, 9); I = suite(1, 7).map(() => { const a = rnd(-2, N - 1); return [a, a + rnd(2, 4)]; }); G0 = glouton(); } while (!G0 || G0.length < 3 || new Set(I.map(String)).size < 7);
const nom = (l) => r`U_${I.indexOf(l) + 1}`;
return exo({
title: 'Extraire un sous-recouvrement fini le plus petit possible', skill: 'Appliquer la propriété de Borel-Lebesgue',
statement: r`Le segment $K = [0 ; ${N}]$ est recouvert par les intervalles ouverts :

${I.map(([a, b], i) => r`$U_${i + 1} = ]${a} ; ${b}[$`).join(', ')}.

**Quel est le plus petit nombre de ces intervalles qui suffisent à recouvrir $K$ ?**`,
answer: String(G0.length), placeholder: 'Un entier',
hint1: r`Pars de $0$ : parmi les intervalles qui contiennent $0$, lequel va le plus loin ?`, hint2: r`L'extrémité droite d'un intervalle ouvert ne lui appartient pas : il faut un autre intervalle qui la contient. Recommence à partir d'elle.`,
solution: r`On avance de gauche à droite. À chaque étape, on prend l'intervalle qui contient le premier point non recouvert et qui va le plus loin.

${G0.map((l, i) => r`• Premier point à recouvrir : $${i ? G0[i - 1][1] : 0}$. On prend $${nom(l)} = ]${l[0]} ; ${l[1]}[$.`).join('\n\n')}

Comme $${G0[G0.length - 1][1]} > ${N}$, tout $K$ est recouvert par $${G0.length}$ intervalles.

**On ne peut pas faire mieux.** À chaque étape, aucun autre choix ne va plus loin : avec moins d'intervalles, on ne dépasse pas $${G0[G0.length - 2][1]}$.`
});
};
const complementCercles = () => {
let C, V, comp0;
const ecart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const secants = (a, b) => { const d = ecart(a, b); return d < a[2] + b[2] && d > Math.abs(a[2] - b[2]); };
const points = (a, b) => { const d = ecart(a, b), t = (a[2] ** 2 - b[2] ** 2 + d * d) / (2 * d), h = Math.sqrt(a[2] ** 2 - t * t), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return [1, -1].map((s) => [a[0] + t * ux - s * h * uy, a[1] + t * uy + s * h * ux]); };
const ok = () => { for (let i = 0; i < C.length; i++) for (let j = 0; j < i; j++) { const d = ecart(C[i], C[j]); if (d < 0.5 && C[i][2] === C[j][2]) return false; if (Math.abs(d - C[i][2] - C[j][2]) < 0.45 || Math.abs(d - Math.abs(C[i][2] - C[j][2])) < 0.45) return false; if (secants(C[i], C[j])) for (const p of points(C[i], C[j])) for (let k = 0; k < C.length; k++) if (k !== i && k !== j && Math.abs(ecart(p, C[k]) - C[k][2]) < 0.4) return false; } return true; };
do { C = suite(1, rnd(3, 4)).map(() => { const R = rnd(1, 3); return [rnd(-6 + R, 6 - R), rnd(-4 + R, 4 - R), R]; }); } while (!ok() || !C.some((a, i) => C.some((b, j) => j < i && secants(a, b))));
V = 0; const pere = C.map((_, i) => i), rac = (i) => (pere[i] === i ? i : rac(pere[i])); C.forEach((a, i) => C.forEach((b, j) => { if (j < i && secants(a, b)) { V += 2; pere[rac(i)] = rac(j); } }));
comp0 = C.filter((_, i) => rac(i) === i).length; const F = V + comp0 + 1, p = plan(-7, 7, -5, 5, 24);
const label = `${C.length} cercles dans un repère : ${C.map(([x, y, R], i) => `C${i + 1} de centre (${x} ; ${y}) et de rayon ${R}`).join(', ')}.`;
return exo({
title: 'Composantes connexes du plan privé de cercles', skill: 'Compter des composantes connexes sur une figure',
statement: r`Soit $A$ le plan $\mathbb{R}^2$ privé des $${C.length}$ cercles de la figure.${svg(p.w, p.h, label, p.body + C.map(([x, y, R], i) => cercle(p.X(x), p.Y(y), 24 * R, { c: i % 2 ? RED : BLUE })).join(''))}**Combien $A$ a-t-il de composantes connexes ?**`,
answer: String(F), placeholder: 'Un entier',
hint1: r`Les composantes connexes de $A$ sont les régions du plan délimitées par les cercles. N'oublie pas la région non bornée.`, hint2: 'Parcours la figure région par région, y compris les petites. Deux cercles sécants délimitent quatre régions.',
solution: r`$A$ est ouvert, donc ses composantes connexes sont connexes par arcs : deux points sont dans la même composante si un chemin les joint sans couper de cercle. Ce sont les régions de la figure.

**Comptage.** Les cercles se coupent en $${V}$ point${s_(V)}, et leur réunion est formée de $${comp0}$ morceau${comp0 > 1 ? 'x' : ''} d'un seul tenant. On trouve $${F}$ régions, dont une seule est non bornée.

**Contrôle par la formule d'Euler.** Le nombre de régions est (points d'intersection) + (morceaux de la réunion) + $1$, soit $${V} + ${comp0} + 1 = ${F}$.${comp0 > 1 ? '\n\nUn cercle qui n\'en coupe aucun autre ajoute une seule région : il sépare son intérieur de la région qui le contient.' : ''}`
});
};
const retirerPoint = () => {
const longs = melange([[5, 0], [4, 3], [3, 4], [0, 5], [-3, 4], [-4, 3], [-5, 0], [-4, -3], [-3, -4], [0, -5], [3, -4], [4, -3]]), dir = [], ang = (a, b) => { const d = Math.abs(Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])); return Math.min(d, 2 * Math.PI - d); };
const nl = rnd(1, 3), nc = rnd(1, 4); for (const v of longs) { if (dir.length === nl + nc) break; if (dir.every((w) => ang(v, w) > 0.6)) dir.push(v); }
const L0 = dir.slice(0, nl), S = dir.slice(nl).map(([x, y]) => (x % 5 === 0 && y % 5 === 0 ? [x * 3 / 5, y * 3 / 5] : [x / 2, y / 2])), n = 1 + S.length, p = plan(-6, 6, -6, 6, 22);
const nb = (v) => String(v).replace('.', ',').replace('-', '−'), pt = ([x, y]) => `(${nb(x)} ; ${nb(y)})`;
const label = `Cercle de centre O(0 ; 0) et de rayon 5. Segments d'extrémité O : ${dir.length} segments, vers les points ${L0.concat(S).map(pt).join(', ')}.`;
return exo({
title: 'Retirer un point pour distinguer des espaces', skill: 'Compter les composantes connexes après avoir retiré un point',
statement: r`$E$ est la réunion d'un cercle de centre $O$ et de rayon $5$, et de $${dir.length}$ segments d'extrémité $O$. Certains rejoignent le cercle, d'autres s'arrêtent avant.${svg(p.w, p.h, label, p.body + cercle(p.X(0), p.Y(0), 110) + dir.map((_, i) => { const e = i < nl ? L0[i] : S[i - nl]; return L(p.X(0), p.Y(0), p.X(e[0]), p.Y(e[1]), { c: BLUE, w: 3 }); }).join('') + `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="4.5" fill="${RED}"/>` + T(p.X(0) - 13, p.Y(0) + 17, 'O', { c: RED }))}**Combien $E \setminus \{O\}$ a-t-il de composantes connexes ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: r`Une fois $O$ retiré, quels segments restent reliés entre eux ? Par où passe-t-on ?`, hint2: 'Tous les segments qui atteignent le cercle sont dans la même composante que lui. Chacun des autres est isolé.',
solution: r`On retire $O$. Chaque segment devient un intervalle semi-ouvert, connexe.

• ${nl > 1 ? r`Les $${nl}$ segments qui atteignent le cercle sont reliés` : r`Le segment qui atteint le cercle est relié`} à ce cercle : ils forment avec lui **une** composante.

• ${S.length > 1 ? r`Les $${S.length}$ segments qui s'arrêtent avant le cercle ne touchent plus rien : ils donnent $${S.length}$ composantes.` : r`Le segment qui s'arrête avant le cercle ne touche plus rien : il donne $1$ composante.`}

Le total est $1 + ${S.length} = ${n}$.

**Conséquence.** Un cercle privé d'un point reste connexe. Donc $E$, qui se coupe en $${n}$ morceaux quand on retire $O$, n'est pas homéomorphe à un cercle.`
});
};
const CPT_VRAI = () => { const a = rnd(2, 6), b = rnd(2, 5); return [
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^2 + ${b}y^2 \le ${a}\}$`, true, r`Fermé, et borné car $x^2 \le ${a}$ et $y^2 \le ${ff(a, b)}$.`),
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid |x| + |y| = ${a}\}$`, true, r`C'est la sphère de rayon $${a}$ pour $\|\cdot\|_1$ : fermée et bornée.`),
propo(r`$\left\{\dfrac{${a}}{n} \mid n \ge 1\right\} \cup \{0\}$`, true, r`Borné, et fermé : on a ajouté la seule limite qui manquait.`),
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x \ge 0,\ y \ge 0,\ ${b}x + y \le ${a}\}$`, true, r`C'est un triangle, avec ses côtés : fermé et borné.`),
propo(r`$\{x \in \mathbb{Z} \mid x^2 \le ${a * 10}\}$`, true, r`C'est un ensemble fini, donc compact.`),
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^4 + y^4 = ${a}\}$`, true, r`Fermé, comme image réciproque de $\{${a}\}$ par une fonction continue, et borné, car $x^4 \le ${a}$ et $y^4 \le ${a}$.`)
]; }, CPT_FAUX = () => { const a = rnd(2, 6), b = rnd(2, 5); return [
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid xy = ${a}\}$`, false, r`Fermé, mais non borné : il contient $\left(n ; \dfrac{${a}}{n}\right)$ pour tout $n \ge 1$.`),
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^2 + y^2 < ${a}\}$`, false, r`Borné, mais non fermé : il ne contient pas les points du cercle, qui sont des limites de points du disque.`),
propo(r`$\left\{\dfrac{${a}}{n} \mid n \ge 1\right\}$`, false, r`Non fermé : la limite $0$ n'y est pas.`),
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x \ge 0,\ ${b}x + y \le ${a}\}$`, false, r`Non borné : il contient $(0 ; -n)$ pour tout $n \in \mathbb{N}$.`),
propo(r`$\{x \in \mathbb{Q} \mid 0 \le x \le ${a}\}$`, false, r`Non fermé dans $\mathbb{R}$ : une suite de rationnels peut tendre vers $\sqrt{2}$, qui est dans $[0 ; ${a}]$ mais pas dans $\mathbb{Q}$.`),
propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^2 - y^2 = ${a}\}$`, false, r`Fermé, mais non borné : il contient $\left(\sqrt{n^2 + ${a}} ; n\right)$ pour tout $n$.`)
]; };
const compactsParmi = () => juger({
titre: 'Reconnaître les parties compactes', competence: 'Utiliser le critère « fermé et borné »', sujet: r`Les propositions justes sont les parties **compactes** de $\mathbb{R}$ ou de $\mathbb{R}^2$.`, vrai: CPT_VRAI(), faux: CPT_FAUX(),
indice: 'En dimension finie, deux points à vérifier. Lesquels ?', indice2: 'Pour « fermé », cherche une suite de la partie dont la limite sort de la partie. Pour « borné », cherche des points de plus en plus loin.'
});
const UC_VRAI = () => { const k = rnd(2, 6); return [
propo(r`$f(x) = \sqrt{x}$ sur $[0 ; +\infty[$`, true, r`$|\sqrt{x} - \sqrt{y}| \le \sqrt{|x - y|}$. Elle n'est pourtant pas lipschitzienne.`),
propo(r`$f(x) = \sin(${k}x)$ sur $\mathbb{R}$`, true, r`$|f'| \le ${k}$ : $f$ est $${k}$-lipschitzienne.`),
propo(r`$f(x) = \dfrac{${k}}{x}$ sur $[1 ; +\infty[$`, true, r`$|f'(x)| = \dfrac{${k}}{x^2} \le ${k}$ : $f$ est lipschitzienne sur cet intervalle.`),
propo(r`$f(x) = \ln(x)$ sur $[1 ; +\infty[$`, true, r`$0 < f'(x) \le 1$ : $f$ est $1$-lipschitzienne.`),
propo(r`$f(x) = x\ln(x)$ sur $]0 ; 1]$`, true, r`$f(x) \to 0$ quand $x \to 0$ : $f$ se prolonge en une fonction continue sur le compact $[0 ; 1]$, et Heine s'applique.`),
propo(r`$f(x) = \dfrac{1}{1 + x^2}$ sur $\mathbb{R}$`, true, r`Elle est continue et a des limites finies en $\pm\infty$. On peut aussi borner sa dérivée.`)
]; }, UC_FAUX = () => { const k = rnd(2, 6); return [
propo(r`$f(x) = ${k}x^2$ sur $\mathbb{R}$`, false, r`Avec $x_n = n$ et $y_n = n + \dfrac{1}{n}$, l'écart tend vers $0$, mais $f(y_n) - f(x_n) = ${2 * k} + \dfrac{${k}}{n^2} \to ${2 * k}$.`),
propo(r`$f(x) = \cos(x^2)$ sur $\mathbb{R}$`, false, r`Avec $x_n = \sqrt{2n\pi}$ et $y_n = \sqrt{2n\pi + \pi}$, l'écart tend vers $0$, mais $f(x_n) - f(y_n) = 2$.`),
propo(r`$f(x) = \dfrac{${k}}{x}$ sur $]0 ; 1]$`, false, r`Avec $x_n = \dfrac{1}{n}$ et $y_n = \dfrac{1}{n + 1}$, l'écart tend vers $0$, mais $f(y_n) - f(x_n) = ${k}$.`),
propo(r`$f(x) = \ln(x)$ sur $]0 ; 1]$`, false, r`Avec $x_n = \dfrac{1}{n}$ et $y_n = \dfrac{1}{2n}$, l'écart tend vers $0$, mais $f(x_n) - f(y_n) = \ln(2)$.`),
propo(r`$f(x) = \sin\left(\dfrac{1}{x}\right)$ sur $]0 ; 1]$`, false, r`Si elle était uniformément continue, elle aurait une limite finie en $0$. Or elle prend les valeurs $1$ et $-1$ aussi près de $0$ que l'on veut.`),
propo(r`$f(x) = x\sin(x)$ sur $\mathbb{R}$`, false, r`Avec $x_n = 2n\pi$ et $y_n = 2n\pi + \dfrac{1}{n}$, l'écart tend vers $0$, mais $f(y_n) - f(x_n) = \left(2n\pi + \dfrac{1}{n}\right)\sin\left(\dfrac{1}{n}\right) \to 2\pi$.`)
]; };
const uniformementContinue = () => juger({
titre: 'Uniformément continue ou non', competence: 'Démontrer ou réfuter une continuité uniforme', sujet: r`Les propositions justes sont celles où $f$ est **uniformément continue** sur l'intervalle indiqué.`, vrai: UC_VRAI(), faux: UC_FAUX(),
indice: 'Trois outils pour dire oui : une dérivée bornée, le théorème de Heine sur un compact, ou des limites finies aux bords.', indice2: r`Pour dire non, cherche $x_n$ et $y_n$ avec $x_n - y_n \to 0$, et $f(x_n) - f(y_n)$ qui ne tend pas vers $0$.`
});
const MATC_VRAI = [
propo(r`$\text{O}_n(\mathbb{R}) = \{A \mid {}^tAA = I_n\}$`, true, r`Fermé, et borné car les colonnes de $A$ sont de norme $1$.`),
propo(r`L'ensemble des matrices à coefficients positifs dont chaque ligne a pour somme $1$.`, true, r`Ces conditions sont fermées, et tous les coefficients sont dans $[0 ; 1]$.`),
propo(r`$\{A \mid \text{tr}({}^tAA) \le 1 \text{ et } \det(A) = 0\}$`, true, r`$\text{tr}({}^tAA)$ est la somme des carrés des coefficients : l'ensemble est borné. Il est fermé, car la trace et le déterminant sont continus.`),
propo(r`L'ensemble des matrices de projections orthogonales.`, true, r`Elles vérifient ${''}$A^2 = A$ et ${''}${'$'}{}^tA = A$, conditions fermées, et leur norme subordonnée à la norme euclidienne est au plus $1$.`),
propo(r`L'ensemble des matrices symétriques dont les valeurs propres sont dans $[0 ; 1]$.`, true, r`Ce sont les matrices symétriques avec $0 \le {}^tXAX \le {}^tXX$ pour tout $X$ : conditions fermées, et la norme est au plus $1$.`)
], MATC_FAUX = [
propo(r`$\text{SL}_n(\mathbb{R}) = \{A \mid \det(A) = 1\}$`, false, r`Fermé, mais non borné : penser à $I_n$ où l'on place un coefficient $k$ quelconque hors de la diagonale.`),
propo(r`$\text{GL}_n(\mathbb{R})$`, false, r`Non fermé, car $\dfrac{1}{k}I_n \to 0$, et non borné.`),
propo(r`L'ensemble des matrices nilpotentes.`, false, r`Fermé ($A^n = 0$), mais non borné : si $A$ est nilpotente et non nulle, tous ses multiples $kA$ sont nilpotents.`),
propo(r`$\{A \mid A^2 = I_n\}$`, false, r`Non borné : en dimension $2$, $${mat([['1', 'k'], ['0', '-1']])}$ convient pour tout $k$. En dimension plus grande, on complète avec des $1$ sur la diagonale.`),
propo(r`$\{A \mid \text{tr}({}^tAA) \le 1 \text{ et } A \neq 0\}$`, false, r`Non fermé : si $A$ est dans l'ensemble, $\dfrac{1}{k}A$ aussi, et cette suite tend vers $0$.`)
];
const compactsMatrices = () => juger({
titre: 'Compacts dans un espace de matrices', competence: 'Étudier la compacité dans un espace de matrices', sujet: r`$n \ge 2$ et toutes les matrices sont dans $\mathcal{M}_n(\mathbb{R})$, muni d'une norme quelconque. Les propositions justes sont les parties **compactes**.`, vrai: MATC_VRAI, faux: MATC_FAUX,
indice: r`$\mathcal{M}_n(\mathbb{R})$ est de dimension finie : quel critère peut-on utiliser ?`, indice2: 'La partie est-elle définie par des égalités ou des inégalités larges entre fonctions continues ? Les coefficients sont-ils bornés ?'
});
const CMP_VRAI = [
propo(r`Une réunion finie de compacts est compacte.`, true, r`Une suite de la réunion a une infinité de termes dans l'un des compacts : on extrait dans celui-là.`),
propo(r`Une partie fermée d'un compact est compacte.`, true, r`Une suite du fermé a une suite extraite qui converge dans le compact, et la limite reste dans le fermé.`),
propo(r`Si $K$ est compact et $f : K \to F$ est continue et bijective, alors $f^{-1}$ est continue.`, true, r`$f$ envoie un fermé de $K$, qui est compact, sur un compact, donc sur un fermé.`),
propo(r`Si $K$ est compact et $f : K \to ]0 ; +\infty[$ est continue, alors il existe $m > 0$ tel que $f \ge m$ sur $K$.`, true, r`$f$ atteint son minimum en un point de $K$, et sa valeur y est strictement positive.`),
propo(r`Une fonction continue sur un connexe et à valeurs dans $\mathbb{Z}$ est constante.`, true, r`Son image est un intervalle contenu dans $\mathbb{Z}$ : elle est réduite à un point.`),
propo(r`$\mathbb{R}^2$ privé d'une partie finie est connexe.`, true, r`Entre deux points, une infinité de chemins ne se rencontrent qu'aux extrémités : l'un d'eux évite la partie finie.`)
], CMP_FAUX = [
propo(r`Toute partie fermée et bornée d'un espace métrique complet est compacte.`, false, r`La boule unité fermée de $\ell^2$ ne l'est pas : la suite $(e_n)$ des vecteurs de base vérifie $\|e_p - e_q\| = \sqrt{2}$ pour $p \neq q$.`),
propo(r`L'image réciproque d'un compact par une fonction continue est compacte.`, false, r`Avec $f(x) = \sin(x)$ sur $\mathbb{R}$, $f^{-1}([-1 ; 1]) = \mathbb{R}$.`),
propo(r`L'intersection de deux connexes de $\mathbb{R}^2$ est connexe.`, false, r`Un cercle et une droite sécante ont deux points communs isolés.`),
propo(r`Tout espace connexe est connexe par arcs.`, false, r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est un contre-exemple.`),
propo(r`L'image d'un fermé de $\mathbb{R}$ par une fonction continue est fermée.`, false, r`$\exp(\mathbb{R}) = ]0 ; +\infty[$. C'est vrai si le fermé est aussi borné, donc compact.`),
propo(r`Si $A$ et $B$ sont deux fermés disjoints non vides de $\mathbb{R}^2$, alors $d(A, B) > 0$.`, false, r`L'axe des abscisses et la courbe de l'exponentielle sont fermés et disjoints, à distance $0$. C'est vrai si l'un des deux est compact.`)
];
const jugerCmp = () => juger({
titre: 'Compact, connexe : juger des affirmations', competence: 'Manier la compacité et la connexité', sujet: 'Les espaces sont métriques et les compacts considérés ne sont pas vides.', vrai: CMP_VRAI, faux: CMP_FAUX,
indice: r`Teste chaque affirmation dans $\mathbb{R}$, avec $\sin$, $\exp$ et des intervalles, puis dans $\ell^2$.`, indice2: 'L\'image d\'un compact est compacte, l\'image d\'un connexe est connexe. Pour les images réciproques et les intersections, méfie-toi.'
});
const CMP_MANQUE = [
{ s: r`$f : E \to \mathbb{R}$ est continue sur l'espace métrique non vide $E$.`, c: r`$f$ atteint son maximum.`, h: [r`$E$ est compact.`, r`$E$ est complet.`, r`$E$ est connexe.`, r`$f$ est bornée.`],
f: [
r`$\mathbb{R}$ est complet, et $\arctan$ y est continue sans atteindre $\frac{\pi}{2}$.`,
r`$\mathbb{R}$ est connexe, et $\arctan$ y est continue sans atteindre $\frac{\pi}{2}$.`,
r`$\arctan$ est bornée sur $\mathbb{R}$ : sa borne supérieure $\frac{\pi}{2}$ existe, mais elle n'est pas atteinte.`
],
p: r`C'est le théorème des bornes atteintes. Sur $E = \mathbb{R}$, complet et connexe, $f(x) = \arctan(x)$ est bornée, mais n'atteint pas la borne $\dfrac{\pi}{2}$.` },
{ s: r`$f : E \to F$ est continue entre deux espaces métriques.`, c: r`$f$ est uniformément continue.`, h: [r`$E$ est compact.`, r`$f$ est bornée.`, r`$F$ est compact.`, r`$E$ est complet.`],
f: [
r`$x \mapsto \sin(x^2)$ est bornée sur $\mathbb{R}$, mais elle oscille de plus en plus vite.`,
r`$x \mapsto \sin(x^2)$ va de $\mathbb{R}$ dans le compact $[-1 ; 1]$, mais elle oscille de plus en plus vite. Regarde l'autre espace.`,
r`$\mathbb{R}$ est complet, et $x \mapsto \sin(x^2)$ y oscille de plus en plus vite : elle n'est pas uniformément continue.`
],
p: r`C'est le théorème de Heine. $f(x) = \sin(x^2)$ de $\mathbb{R}$, complet, dans le compact $[-1 ; 1]$ est bornée, mais n'est pas uniformément continue.` },
{ s: r`$f : E \to \mathbb{R}$ est continue et prend une valeur négative et une valeur positive.`, c: r`$f$ s'annule sur $E$.`, h: [r`$E$ est connexe.`, r`$E$ est compact.`, r`$f$ est bornée.`, r`$E$ est complet.`],
f: [
r`$[-2 ; -1] \cup [1 ; 2]$ est compact, et $f(x) = x$ n'y prend jamais la valeur $0$.`,
r`$f(x) = x$ est bornée sur $[-2 ; -1] \cup [1 ; 2]$ et n'y prend jamais la valeur $0$.`,
r`$[-2 ; -1] \cup [1 ; 2]$ est complet, et $f(x) = x$ n'y prend jamais la valeur $0$.`
],
p: r`L'image d'un connexe est un intervalle. Sur $E = [-2 ; -1] \cup [1 ; 2]$, compact, donc complet, $f(x) = x$ est bornée et ne s'annule pas.` },
{ s: r`$F$ est une partie fermée et bornée d'un espace normé $E$.`, c: r`$F$ est compacte.`, h: [r`$E$ est de dimension finie.`, r`$E$ est complet.`, r`$F$ est convexe.`, r`$F$ est connexe.`],
f: [
r`$\ell^2$ est complet, mais sa boule unité fermée n'est pas compacte : les vecteurs $e_n$ restent à distance $\sqrt{2}$ les uns des autres.`,
r`La boule unité fermée de $\ell^2$ est convexe, mais les vecteurs $e_n$ y restent à distance $\sqrt{2}$ les uns des autres.`,
r`La boule unité fermée de $\ell^2$ est connexe, mais les vecteurs $e_n$ y restent à distance $\sqrt{2}$ les uns des autres.`
],
p: r`Dans $\ell^2$, espace complet, la boule unité fermée est fermée, bornée, convexe et connexe, mais elle n'est pas compacte.` },
{ s: r`$f : E \to F$ est continue et bijective entre deux espaces métriques.`, c: r`$f$ est un homéomorphisme.`, h: [r`$E$ est compact.`, r`$F$ est compact.`, r`$F$ est complet.`, r`$E$ est connexe.`],
f: [
r`Le cercle est compact, et $t \mapsto (\cos(t) ; \sin(t))$ de $[0 ; 2\pi[$ dans le cercle est bijective, mais sa réciproque a un saut. Regarde l'autre espace.`,
r`Le cercle est complet, et $t \mapsto (\cos(t) ; \sin(t))$ de $[0 ; 2\pi[$ dans le cercle est bijective, mais sa réciproque a un saut.`,
r`$[0 ; 2\pi[$ est connexe, et $t \mapsto (\cos(t) ; \sin(t))$ est une bijection sur le cercle dont la réciproque a un saut.`
],
p: r`$f(t) = (\cos(t) ; \sin(t))$ va de $[0 ; 2\pi[$, connexe, dans le cercle, compact et complet. Elle est continue et bijective, mais $f^{-1}$ n'est pas continue en $(1 ; 0)$.` },
{ s: r`$A$ est une partie connexe d'un espace normé $E$.`, c: r`$A$ est connexe par arcs.`, h: [r`$A$ est ouverte.`, r`$A$ est fermée.`, r`$A$ est bornée.`, r`$E$ est de dimension finie.`],
f: [
r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est connexe et fermée, mais pas connexe par arcs.`,
r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est connexe et bornée, mais pas connexe par arcs.`,
r`Même dans $\mathbb{R}^2$, une partie connexe peut ne pas être connexe par arcs : pense au graphe de $\sin\left(\frac{1}{x}\right)$ et à son adhérence.`
],
p: r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est connexe, fermée et bornée dans $\mathbb{R}^2$. Elle n'est pas connexe par arcs.` },
{ s: r`$(K_n)$ est une suite décroissante de parties fermées et non vides d'un espace métrique $E$.`, c: r`$\bigcap_n K_n$ n'est pas vide.`, h: [r`$K_0$ est compacte.`, r`$K_0$ est bornée.`, r`Les $K_n$ sont connexes.`, r`$E$ est complet.`],
f: [
r`Dans $E = {]0 ; 1]}$, les ensembles $\left]0 ; \frac{1}{n + 1}\right]$ sont fermés et bornés, et leur intersection est vide.`,
r`Les intervalles $[n ; +\infty[$ sont fermés et connexes, et leur intersection est vide.`,
r`$\mathbb{R}$ est complet, mais les fermés $[n ; +\infty[$ ont une intersection vide : ils s'échappent à l'infini.`
],
p: r`On choisit $x_n \in K_n$ et l'on extrait une suite qui converge. Dans $\mathbb{R}$, complet, $K_n = [n ; +\infty[$ donne une intersection vide, avec des connexes. Dans $E = ]0 ; 1]$, borné, $K_n = \left]0 ; \frac{1}{n + 1}\right]$ aussi.` }
];
const manqueCmp = () => manque(CMP_MANQUE, 'Quel grand théorème donne cette conclusion ? Récite ses hypothèses.', r`Pour éliminer une hypothèse, cherche un contre-exemple simple qui la vérifie : $\mathbb{R}$, un intervalle, une réunion de deux intervalles, la boule unité de $\ell^2$.`);
const ordreCmpA = () => pick([
() => preuve('l\'image continue d\'un compact est compacte', r`Soit $K$ compact et $f : K \to F$ continue. On veut démontrer que $f(K)$ est compact.`, [
r`Soit $(y_n)$ une suite de $f(K)$. Pour chaque $n$, on choisit $x_n \in K$ tel que $f(x_n) = y_n$.`,
r`Cette suite $(x_n)$ est dans le compact $K$ : elle a une suite extraite $(x_{\varphi(n)})$ qui converge vers un $x \in K$.`,
r`$f$ est continue en ce point $x$, donc $f(x_{\varphi(n)}) \to f(x)$.`,
r`Cela s'écrit $y_{\varphi(n)} \to f(x)$, avec $f(x) \in f(K)$ : toute suite de $f(K)$ a une suite extraite convergente dans $f(K)$.`
], r`On remonte la suite dans $K$, on extrait, puis on redescend par $f$.`),
() => preuve('l\'image continue d\'un connexe est connexe', r`Soit $E$ connexe et $f : E \to F$ continue. On veut démontrer que $f(E)$ est connexe.`, [
r`Soit $g : f(E) \to \{0, 1\}$ une fonction continue. Il s'agit de montrer qu'elle est constante.`,
r`On la compose avec $f$ : $g \circ f$ est continue de $E$ dans $\{0, 1\}$.`,
r`$E$ est connexe, donc cette fonction composée est constante, égale à un nombre $c$.`,
r`Tout $y \in f(E)$ s'écrit $f(x)$, donc $g(y) = (g \circ f)(x) = c$ : $g$ est constante.`
], r`Tester la connexité avec des fonctions à valeurs dans $\{0, 1\}$ donne les preuves les plus courtes.`),
() => preuve('une fonction continue sur un compact atteint son maximum', r`Soit $K$ un compact non vide et $f : K \to \mathbb{R}$ continue. On veut démontrer que $f$ atteint son maximum. On note $M \in \mathbb{R} \cup \{+\infty\}$ la borne supérieure de $f$ sur $K$.`, [
r`Par définition de $M$, il existe une suite $(x_n)$ de $K$ telle que $f(x_n) \to M$.`,
r`On extrait de $(x_n)$ une suite $(x_{\varphi(n)})$ qui converge vers un point $a \in K$.`,
r`Par continuité en ce point $a$, $f(x_{\varphi(n)}) \to f(a)$.`,
r`Cette même suite $(f(x_{\varphi(n)}))$ tend aussi vers $M$, comme suite extraite de $(f(x_n))$.`,
r`Par unicité de la limite, $M = f(a)$ : la borne supérieure est finie et elle est atteinte.`
], r`La compacité fournit le point $a$, la continuité donne sa valeur.`),
() => preuve('connexe par arcs entraîne connexe', r`Soit $E$ un espace connexe par arcs. On veut démontrer que $E$ est connexe.`, [
r`Soit $f : E \to \{0, 1\}$ continue, et $x, y$ deux points quelconques de $E$.`,
r`Il existe un chemin continu $\gamma : [0 ; 1] \to E$ qui joint ces deux points : $\gamma(0) = x$ et $\gamma(1) = y$.`,
r`La fonction $f \circ \gamma$ est continue sur $[0 ; 1]$, qui est connexe, et à valeurs dans $\{0, 1\}$ : elle est constante.`,
r`On compare ses valeurs en $0$ et en $1$ : $f(x) = f(y)$. Donc $f$ est constante, et $E$ est connexe.`
], r`La réciproque est fausse en général, mais vraie pour les ouverts d'un espace normé.`)
])();
const ordreCmpB = () => pick([
() => preuve('théorème de Heine', r`Soit $K$ compact et $f : K \to F$ continue. On veut démontrer que $f$ est uniformément continue.`, [
r`On suppose que non : il existe $\varepsilon > 0$ et deux suites $(x_n)$, $(y_n)$ de $K$ telles que $d(x_n, y_n) \to 0$ et $d(f(x_n), f(y_n)) \ge \varepsilon$ pour tout $n$.`,
r`$K$ est compact : on extrait de la première suite une suite $(x_{\varphi(n)})$ qui converge vers un $a \in K$.`,
r`Comme $d(x_{\varphi(n)}, y_{\varphi(n)}) \to 0$, la suite $(y_{\varphi(n)})$ converge vers le même point $a$.`,
r`$f$ est continue en $a$ : les deux suites $(f(x_{\varphi(n)}))$ et $(f(y_{\varphi(n)}))$ tendent vers $f(a)$.`,
r`Leur distance tend donc vers $0$, alors qu'elle est toujours supérieure ou égale à $\varepsilon$ : contradiction.`
], r`La compacité remplace deux suites qui se rapprochent par deux suites de même limite.`),
() => preuve('l\'adhérence d\'un connexe est connexe', r`Soit $A$ une partie connexe de $E$. On veut démontrer que $\overline{A}$ est connexe.`, [
r`Soit $f : \overline{A} \to \{0, 1\}$ une fonction continue.`,
r`Restreinte à $A$, elle est encore continue. Comme $A$ est connexe, elle y est constante, égale à $c$.`,
r`Soit maintenant $b \in \overline{A}$ : il existe une suite $(a_n)$ de $A$ qui tend vers $b$.`,
r`Pour tout $n$, $f(a_n) = c$, et $f(a_n) \to f(b)$ par continuité en $b$. Donc $f(b) = c$.`,
r`Cela vaut pour tout $b \in \overline{A}$ : $f$ est constante, donc $\overline{A}$ est connexe.`
], r`Une fonction continue est déterminée par ses valeurs sur une partie dense.`),
() => preuve('existence d\'un minimum sans compacité', r`Soit $f : \mathbb{R}^n \to \mathbb{R}$ continue telle que $f(x) \to +\infty$ quand $\|x\| \to +\infty$. On veut démontrer que $f$ atteint son minimum.`, [
r`Par hypothèse, il existe $R > 0$ tel que $f(x) > f(0)$ dès que $\|x\| > R$.`,
r`Pour ce $R$, la boule fermée $B$ de centre $0$ et de rayon $R$ est fermée et bornée dans $\mathbb{R}^n$ : elle est compacte.`,
r`$f$ est continue sur ce compact non vide : elle y atteint un minimum en un point $x_0$. En particulier, $f(x_0) \le f(0)$, car $0 \in B$.`,
r`Hors de $B$, on a donc $f(x) > f(0) \ge f(x_0)$.`,
r`Dans $B$ comme en dehors, $f(x) \ge f(x_0)$ : c'est le minimum de $f$ sur $\mathbb{R}^n$.`
], r`On se ramène à un compact en écartant les points lointains, qui donnent de trop grandes valeurs.`),
() => preuve('compacts emboîtés', r`Soit $(K_n)$ une suite décroissante de compacts non vides. On veut démontrer que leur intersection n'est pas vide.`, [
r`Pour chaque $n$, on choisit $x_n \in K_n$. Par décroissance, toute la suite $(x_n)$ est dans $K_0$.`,
r`$K_0$ est compact : il existe une suite extraite $(x_{\varphi(n)})$ qui converge vers un $a \in K_0$.`,
r`On fixe un entier $p$. Dès que $\varphi(n) \ge p$, le terme $x_{\varphi(n)}$ de cette suite extraite est dans $K_{\varphi(n)} \subset K_p$.`,
r`$K_p$ est fermé, donc la limite $a$ est dans $K_p$.`,
r`Comme $p$ est quelconque, $a$ est dans tous les $K_p$ : l'intersection contient $a$.`
], r`Le résultat est faux pour des fermés seulement : $[n ; +\infty[$ donne une intersection vide.`)
])();
const CMP_ERREURS = [
{ intro: r`Dans $E = \mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_\infty$, un étudiant étudie la boule unité fermée $B$ et les fonctions $f_n(x) = x^n$.`,
l: [r`$B$ est une partie fermée et bornée de $E$.`, r`$B$ est donc une partie compacte de $E$.`, r`Une suite extraite de $(f_n)$ converge donc uniformément vers une fonction de $B$.`],
f: 2, p: r`« Fermé et borné entraîne compact » est vrai en dimension **finie**. $E$ est de dimension infinie.`, c: r`La limite simple de $(f_n)$ n'est pas continue en $1$ : aucune suite extraite ne converge uniformément. $B$ n'est pas compacte.`,
i: r`Quelle est la limite simple de $(f_n)$ ?`, i2: r`Dans quels espaces normés les parties compactes sont-elles les parties fermées et bornées ?` },
{ intro: r`Un étudiant étudie $f(x) = \dfrac{1}{x}$ sur $I = {]0 ; 1]}$.`,
l: [r`$f$ est continue sur $I$.`, r`$I$ est un intervalle borné, donc $f$ est uniformément continue sur $I$ d'après le théorème de Heine.`, r`Il existe donc $\delta > 0$ tel que $|f(x) - f(y)| \le \dfrac{1}{2}$ dès que $|x - y| \le \delta$.`],
f: 2, p: r`Le théorème de Heine demande que $I$ soit **compact**. $]0 ; 1]$ est borné, mais il n'est pas fermé.`, c: r`Avec $x_n = \dfrac{1}{n}$ et $y_n = \dfrac{1}{n + 1}$, l'écart $x_n - y_n$ tend vers $0$, alors que $f(y_n) - f(x_n) = 1$.`,
i: r`Calcule $f\left(\dfrac{1}{n + 1}\right) - f\left(\dfrac{1}{n}\right)$.`, i2: r`Quelle est l'hypothèse sur l'ensemble de départ dans le théorème de Heine ?` },
{ intro: r`Dans $\mathbb{R}^2$, un étudiant étudie $A = \{(x ; 0) \mid x \in \mathbb{R}\}$ et $B = \left\{\left(x ; \dfrac{1}{x}\right) \mid x > 0\right\}$.`,
l: [r`$A$ et $B$ sont deux parties fermées de $\mathbb{R}^2$.`, r`Elles sont disjointes, car $\dfrac{1}{x} \neq 0$.`, r`Il existe donc $a \in A$ et $b \in B$ tels que $\|a - b\| = d(A, B)$.`, r`Comme $a \neq b$, on en déduit $d(A, B) > 0$.`],
f: 3, p: r`La distance entre deux fermés n'est atteinte à coup sûr que si l'un des deux est **compact**. Ici, aucun n'est borné.`, c: r`$\left\|(n ; 0) - \left(n ; \dfrac{1}{n}\right)\right\| = \dfrac{1}{n} \to 0$, donc $d(A, B) = 0$, et cette distance n'est pas atteinte.`,
i: r`Calcule la distance entre $(n ; 0)$ et $\left(n ; \dfrac{1}{n}\right)$.`, i2: r`Pour obtenir un minimum, quelle propriété topologique utilise-t-on ?` },
{ intro: r`Un étudiant étudie $f(x) = e^x$ sur $\mathbb{R}$ et $K = [0 ; 1]$.`,
l: [r`$K$ est compact et $f$ est continue.`, r`$f^{-1}(K)$ est fermé, comme image réciproque d'un fermé par une fonction continue.`, r`$f^{-1}(K)$ est compact, comme image réciproque d'un compact par une fonction continue.`, r`En particulier, $f^{-1}(K)$ est borné.`],
f: 3, p: r`La continuité conserve la compacité pour les images **directes**, pas pour les images réciproques.`, c: r`$f^{-1}([0 ; 1]) = ]-\infty ; 0]$ : c'est un fermé, mais il n'est pas borné.`,
i: r`Résous $0 \le e^x \le 1$.`, i2: r`La continuité donne deux résultats différents : un sur les images de compacts, un sur les images réciproques de fermés.` },
{ intro: r`Un étudiant étudie $f(x) = x - \dfrac{3}{2}$ sur $E = [0 ; 1] \cup [2 ; 3]$.`,
l: [r`$f$ est continue sur $E$, qui est compact.`, r`$f$ est donc bornée et atteint ses bornes sur $E$.`, r`$f(0) < 0$ et $f(3) > 0$.`, r`D'après le théorème des valeurs intermédiaires, $f$ s'annule sur $E$.`],
f: 4, p: r`Le théorème des valeurs intermédiaires demande que $E$ soit **connexe**. Ici, $E$ a deux composantes connexes.`, c: r`$f$ ne s'annule qu'en $\dfrac{3}{2}$, qui n'est pas dans $E$.`,
i: r`Résous $f(x) = 0$.`, i2: r`Quelle propriété de $E$ oblige l'image $f(E)$ à être un intervalle ?` },
{ intro: r`Un étudiant veut démontrer que $E = {]0 ; 1[}$ est compact.`,
l: [r`L'intervalle ouvert $]-1 ; 2[$ recouvre $E$ à lui seul.`, r`On a donc trouvé un recouvrement de $E$ par un nombre fini d'ouverts.`, r`D'après la propriété de Borel-Lebesgue, $E$ est compact.`],
f: 3, p: r`La propriété porte sur **tout** recouvrement ouvert : de chacun, on doit pouvoir extraire un recouvrement fini. Trouver un recouvrement fini ne prouve rien.`, c: r`Les ouverts $\left]\dfrac{1}{n} ; 1\right[$, pour $n \ge 2$, recouvrent $E$, et aucun nombre fini d'entre eux ne suffit. $E$ n'est pas compact.`,
i: r`Avec cet argument, $\mathbb{R}$ serait compact aussi.`, i2: r`Relis la définition : « de tout recouvrement ouvert, on peut… ».` }
];
const erreurCmp = () => erreur('compacité et connexité', 'Repérer une hypothèse topologique non vérifiée', pick(CMP_ERREURS));
const HOMEO_VRAI = [
propo(r`$]0 ; 1[$ et $\mathbb{R}$`, true, r`$x \mapsto \tan\left(\pi x - \dfrac{\pi}{2}\right)$ est un homéomorphisme.`),
propo(r`$[0 ; 1[$ et $[0 ; +\infty[$`, true, r`$x \mapsto \dfrac{x}{1 - x}$ est un homéomorphisme.`),
propo(r`Un cercle privé d'un point et $\mathbb{R}$`, true, r`La projection stéréographique est un homéomorphisme.`),
propo(r`Un cercle et le bord d'un carré`, true, r`On place le centre du cercle au centre du carré, et l'on projette le long des rayons.`),
propo(r`Le disque ouvert $\{\|x\| < 1\}$ de $\mathbb{R}^2$ et $\mathbb{R}^2$`, true, r`$x \mapsto \dfrac{x}{1 - \|x\|}$ est un homéomorphisme.`),
propo(r`$\mathbb{R}^2 \setminus \{(0 ; 0)\}$ et la couronne $\{1 < \|x\| < 2\}$ de $\mathbb{R}^2$`, true, r`On garde la direction, et l'on envoie la longueur $\rho \in ]0 ; +\infty[$ sur $1 + \dfrac{\rho}{1 + \rho} \in ]1 ; 2[$.`)
], HOMEO_FAUX = [
propo(r`$]0 ; 1[$ et $[0 ; 1]$`, false, r`Le second est compact, pas le premier.`),
propo(r`Un cercle et $[0 ; 1]$`, false, r`Privé de $\dfrac{1}{2}$, le segment n'est plus connexe. Le cercle privé d'un point le reste toujours.`),
propo(r`$\mathbb{R}$ et $\mathbb{R}^2$`, false, r`$\mathbb{R}$ privé d'un point n'est pas connexe, alors que $\mathbb{R}^2$ privé d'un point l'est.`),
propo(r`$[0 ; 1[$ et $]0 ; 1[$`, false, r`On peut retirer $0$ au premier et garder un connexe. Retirer un point quelconque au second donne toujours deux morceaux.`),
propo(r`$\mathbb{R} \setminus \{0\}$ et $\mathbb{R}$`, false, r`Le premier a deux composantes connexes, le second une seule.`),
propo(r`Un cercle et la réunion de deux cercles tangents extérieurement`, false, r`Privée du point de contact, la réunion a deux composantes connexes. Un cercle privé d'un point est connexe.`)
];
const homeomorphes = () => juger({
titre: 'Espaces homéomorphes ou non', competence: 'Construire un homéomorphisme ou trouver un invariant', sujet: r`Les propositions justes sont les couples d'espaces **homéomorphes**.`, vrai: HOMEO_VRAI, faux: HOMEO_FAUX,
indice: 'Compare d\'abord la compacité, la connexité et le nombre de composantes connexes.', indice2: 'Si tout est pareil, retire un point bien choisi et recompte les composantes. Pour prouver un homéomorphisme, donne une bijection continue de réciproque continue.'
});
const constantesNorme = () => {
let a, b, c, d; do { a = rnd(-4, 4); b = rnd(-4, 4); c = rnd(-4, 4); d = rnd(-4, 4); } while ([a, b, c, d].filter((x) => !x).length > 1 || a * d === b * c || (!a && !b) || (!c && !d));
const N = (x, y) => Math.abs(a * x + b * y) + Math.abs(c * x + d * y);
const P = [[[1, 1], [1, 1]], [[1, 1], [-1, 1]]]; [[a, b], [c, d]].forEach(([u, v]) => { if (Math.abs(v) >= Math.abs(u)) P.push([[1, 1], [-u, v]]); else P.push([[-v, u], [1, 1]]); });
const val = P.map(([x, y]) => { const D = x[1] * y[1], n = Math.abs(a * x[0] * y[1] + b * y[0] * x[1]) + Math.abs(c * x[0] * y[1] + d * y[0] * x[1]); return [n, Math.abs(D)]; }), tri = val.slice().sort((u, v) => u[0] * v[1] - v[0] * u[1]), lo = tri[0], hi = tri[tri.length - 1];
const vu = new Set(), lignes = P.map((p, i) => [`(${ff(...p[0])} ; ${ff(...p[1])})`, ff(...val[i])]).filter(([k]) => !vu.has(k) && vu.add(k));
return exo({
title: 'Meilleures constantes d\'une équivalence de normes', skill: 'Chercher des extrema sur une sphère compacte',
statement: r`Sur $\mathbb{R}^2$, soit $N(x ; y) = |${lin([a, b], ['x', 'y'])}| + |${lin([c, d], ['x', 'y'])}|$.

**Donner la plus grande constante $\alpha$ et la plus petite constante $\beta$ telles que $\alpha\|v\|_\infty \le N(v) \le \beta\|v\|_\infty$ pour tout $v \in \mathbb{R}^2$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
answer: repF([lo, hi]), placeholder: '(α ; β)',
hint1: r`Par homogénéité, $\alpha$ et $\beta$ sont le minimum et le maximum de $N$ sur la sphère unité de $\|\cdot\|_\infty$ : quelle est sa forme ?`, hint2: r`Sur chaque côté du carré, $N$ est convexe et affine par morceaux. Ses extrema sont aux sommets ou aux points où l'une des deux valeurs absolues s'annule.`,
solution: r`$N$ est une norme, car les deux formes linéaires sont indépendantes. La sphère $S = \{\|v\|_\infty = 1\}$ est le bord d'un carré : c'est un compact, et $N$ est continue. Le minimum $\alpha$ et le maximum $\beta$ de $N$ sur $S$ sont donc atteints.

Sur chaque côté, $N$ est affine par morceaux : on compare ses valeurs aux sommets et aux points où l'une des deux valeurs absolues s'annule. Comme $N(-v) = N(v)$, il suffit d'un point sur deux.

${lignes.map(([k, v]) => r`• $N${k} = ${v}$`).join('\n\n')}

Donc $\alpha = ${ff(...lo)}$ et $\beta = ${ff(...hi)}$. Ces constantes sont les meilleures, puisqu'elles sont atteintes.`
});
};
const distanceParabole = () => {
const c = rnd(1, 4), a = rnd(1, 9), R = [4 * a * c - 1, 4 * c * c], cc = c === 1 ? '' : c, u0 = [2 * a * c - 1, 2 * c * c];
return exo({
title: 'Distance d\'un point à une parabole', skill: 'Justifier l\'existence d\'un minimum et le calculer',
statement: r`Dans $\mathbb{R}^2$ euclidien, soit $P$ la parabole d'équation $y = ${cc}x^2$ et $A = (0 ; ${a})$.

**Calculer $d(A, P)^2$.**`,
answer: qa(...R), placeholder: 'Une fraction',
hint1: r`$P$ n'est pas compacte. Pourquoi la distance est-elle quand même atteinte ? Exprime ensuite le carré de la distance avec $u = x^2$.`, hint2: r`On cherche le minimum de $g(u) = u + (${cc}u - ${a})^2$ pour $u \ge 0$.`,
solution: r`**Existence.** $P$ est fermée dans $\mathbb{R}^2$. On la coupe par une boule fermée de centre $A$ assez grande pour la rencontrer : l'intersection est un compact non vide, et la distance y est atteinte.

**Calcul.** Pour $M = (x ; ${cc}x^2)$ et $u = x^2 \ge 0$ : $AM^2 = g(u) = u + (${cc}u - ${a})^2$.

$g'(u) = 1 + ${2 * c === 1 ? '' : 2 * c}(${cc}u - ${a})$ s'annule pour $u_0 = ${ff(...u0)}$, qui est positif : c'est donc le minimum, car $g$ est un trinôme de coefficient dominant positif.

En ce point, $${cc}u_0 - ${a} = ${ff(-1, 2 * c)}$, donc $d(A, P)^2 = ${ff(...u0)} + ${ff(1, 4 * c * c)} = ${ff(...R)}$.

**Contrôle.** Le sommet $(0 ; 0)$ est à distance $${a}$ de $A$, et $${a}^2 = ${a * a}$ est bien ${R[0] === a * a * R[1] ? 'égal' : 'supérieur'} à $${ff(...R)}$. La distance est atteinte en deux points, $x = \pm\sqrt{u_0}$ : $P$ n'est pas convexe, et le point le plus proche n'est pas unique.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-CMP'(tier) {
return tire(tier, {
1: [valeursAdherence, imageSegment, sousRecouvrement],
2: [complementCercles, retirerPoint, compactsParmi],
3: [uniformementContinue, compactsMatrices, jugerCmp, manqueCmp, ordreCmpA, erreurCmp],
4: [homeomorphes, constantesNorme, distanceParabole, ordreCmpB]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-CMP"] = "5b0c22";
