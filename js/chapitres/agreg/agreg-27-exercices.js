// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const melange = (arr) => U.shuffleArray(arr);
const sum = (l) => l.reduce((x, y) => x + y, 0);
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
function Q(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n = n / g + 0; d /= g;
return { n, d, tex: d === 1 ? String(n) : r`${n < 0 ? '-' : ''}\frac{${Math.abs(n)}}{${d}}`, txt: d === 1 ? String(n) : `${n}/${d}` };
}
const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const sub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
const val = (x) => x.n / x.d;
function lin(T) {
let s = '';
for (const [c, v] of T) {
if (!c) continue;
const a = Math.abs(c), u = v ? (a === 1 ? v : a + v) : String(a);
s += s ? (c < 0 ? ' - ' : ' + ') + u : (c < 0 ? '-' : '') + u;
}
return s || '0';
}
const xp = (k, v = 'x') => (k === 0 ? '1' : k === 1 ? v : `${v}^{${k}}`);
function cherche(tirage, convient) {
for (let i = 0; i < 2000; i++) { const x = tirage(); if (convient(x)) return x; }
throw new Error('aucun tirage ne convient');
}
function saisie(id, t, o) {
const v = typeof o.v === 'number' ? Q(o.v) : o.v, vus = new Set([v.txt]), fautes = [];
for (const [a, m] of o.fautes || []) {
const x = typeof a === 'number' ? (Number.isInteger(a) ? Q(a) : null) : a;
if (!x || !Number.isFinite(x.n) || !x.d || vus.has(x.txt)) continue;
vus.add(x.txt);
fautes.push({ a: x.txt, m });
}
if (v.d > 1 && Math.abs(val(v)) < 0.1 && !vus.has('0')) fautes.push({ a: '0', m: 'La valeur cherchée est petite, mais elle n\'est pas nulle : donnez sa valeur exacte.' });
return {
type: 'exact', chapterId: id, tier: t, title: o.titre, skill: o.skill,
statement: `${o.enonce}\n\n*${o.consigne || (o.entier ? 'Saisir un nombre entier.' : 'Saisir un entier ou une fraction irréductible, par exemple 5/7.')}*`,
answer: v.txt, fautes, hint1: o.h1, hint2: o.h2, solution: o.sol
};
}
function choix(id, t, o) {
const all = melange([[o.bon, 'C\'est la réponse attendue.'], ...melange(o.faux).slice(0, 3)]);
return {
type: 'mcq', chapterId: id, tier: t, title: o.titre, skill: o.skill, statement: o.enonce,
options: all.map((x) => x[0]), explanations: all.map((x) => x[1]), answer: o.bon, correctIndex: all.findIndex((x) => x[0] === o.bon),
hint1: o.h1, hint2: o.h2, solution: o.sol
};
}
function ordonner(id, t, titre, banque) {
const p = pick(banque);
return Object.assign(window.MathsGenerators._orderQuestion({
titre, competence: 'Organiser une démonstration', sujet: p.sujet, etapes: p.etapes, retenir: p.retenir, indice: p.indice
}), { chapterId: id, tier: t });
}
const DEDICATED = {
'agreg-27'(t, id) {
const parts = (n, max = n) => (n === 0 ? [[]] : [...Array(Math.min(n, max)).keys()].flatMap((i) => parts(n - i - 1, i + 1).map((p) => [i + 1, ...p])));
const ppcm = (l) => l.reduce((x, y) => U.lcm(x, y), 1);
const fam = {
ordreMax() {
const kind = pick(['S', 'A', 'P', 'P', 'M']);
if (kind === 'S' || kind === 'A') {
const n = kind === 'S' ? pick([4, 6, 7, 8, 9, 10, 11, 12]) : R(4, 11);
const L = parts(n).filter((p) => kind === 'S' || p.filter((x) => x % 2 === 0).length % 2 === 0).map((p) => [ppcm(p), p]).sort((x, y) => y[0] - x[0] || x[1].length - y[1].length);
const [v, p] = L[0], G = kind === 'S' ? r`symétrique $\mathfrak{S}_{${n}}$` : r`alterné $\mathfrak{A}_{${n}}$`, sup = kind === 'A' ? Math.max(...parts(n).map(ppcm)) : null;
return saisie(id, t, {
titre: 'Plus grand ordre dans un groupe', skill: 'Calculer l\'ordre d\'un élément', entier: true, v,
enonce: `Le jury demande : « Quel est le plus grand ordre d'un élément du groupe ${G} ? »`,
fautes: [[sup, r`Cette permutation est-elle paire ? Un cycle de longueur $\ell$ a pour signature $(-1)^{\ell - 1}$.`], [n, r`Un cycle n'est pas la seule possibilité : que donne un produit de cycles à supports disjoints ?`], [fact(n), r`C'est le nombre d'éléments du groupe symétrique : l'ordre d'un élément est bien plus petit.`], [n - 1, r`Comparez toutes les décompositions possibles en cycles à supports disjoints, sans oublier celles qui n'ont qu'un cycle.`]],
h1: r`L'ordre d'une permutation est le PPCM des longueurs de ses cycles à supports disjoints.`, h2: `Parcourez les partitions de $${n}$${kind === 'A' ? ' qui correspondent à des permutations paires (un nombre pair de cycles de longueur paire)' : ''} et cherchez le plus grand PPCM.`,
sol: `L'ordre est le PPCM des longueurs des cycles, dont la somme est $${n}$ (points fixes compris).${kind === 'A' ? ' La permutation doit être paire.' : ''} Le plus grand PPCM est $${v}$, obtenu avec ${p.filter((x) => x > 1).length > 1 ? 'des cycles de longueurs' : 'un cycle de longueur'} $${p.filter((x) => x > 1).join('$, $')}$.`
});
}
const [a, b, c] = cherche(() => [R(4, 24), R(4, 24), kind === 'M' ? R(3, 15) : 1], ([x, y, w]) => U.gcd(x, y) > 1 && ppcm([x, y, w]) < x * y * w);
const l = [a, b, c].filter((x) => x > 1), v = ppcm(l);
return saisie(id, t, {
titre: 'Plus grand ordre dans un groupe', skill: 'Calculer l\'ordre d\'un élément', entier: true, v,
enonce: `Le jury demande : « Quel est le plus grand ordre d'un élément du groupe $${l.map((x) => r`\mathbb{Z}/${x}\mathbb{Z}`).join(r` \times `)}$ ? »`,
fautes: [[a * b * c, r`C'est le nombre d'éléments du groupe. Il n'est atteint que si le groupe est cyclique : est-ce le cas ?`], [Math.max(...l), r`Un couple peut avoir un ordre plus grand que chacune de ses coordonnées.`], [l.reduce((x, y) => U.gcd(x, y)), r`Le PGCD mesure ce qui empêche le groupe d'être cyclique. Quel entier annule toutes les coordonnées ?`], [sum(l), r`Les ordres ne s'additionnent pas : cherchez le plus petit entier qui annule toutes les coordonnées.`]],
h1: r`Quel est l'ordre d'un élément d'un produit direct, en fonction des ordres de ses coordonnées ?`, h2: r`C'est le PPCM de ces ordres. Il est maximal pour l'élément dont toutes les coordonnées sont égales à $\bar 1$.`,
sol: `L'ordre d'un élément est le PPCM des ordres de ses coordonnées. Il divise donc $\\operatorname{ppcm}(${l.join(' ; ')}) = ${v}$, et l'élément $(${l.map(() => r`\bar 1`).join(' ; ')})$ a exactement cet ordre.`
});
},
dimension() {
const n = R(3, 7), p = R(1, n - 1), q = R(2, 4), m = R(4, 9);
const N2 = n * n;
const E = t === 1 ? [
[r`l'espace des matrices symétriques de $\mathcal{M}_{${n}}(\mathbb{R})$`, (n * (n + 1)) / 2, r`On choisit librement les coefficients de la diagonale et ceux placés au-dessus : $${n} + \frac{${n} \times ${n - 1}}{2}$.`, [(n * (n - 1)) / 2, N2]],
[r`l'espace des matrices antisymétriques de $\mathcal{M}_{${n + 2}}(\mathbb{R})$`, ((n + 2) * (n + 1)) / 2, r`La diagonale est nulle, et les coefficients placés au-dessus sont libres : $\frac{${n + 2} \times ${n + 1}}{2}$.`, [((n + 2) * (n + 3)) / 2, (n + 2) ** 2]],
[r`l'espace des matrices de trace nulle de $\mathcal{M}_{${n}}(\mathbb{R})$`, N2 - 1, r`C'est le noyau de la trace, forme linéaire non nulle : un hyperplan de $\mathcal{M}_{${n}}(\mathbb{R})$.`, [N2, N2 - n]],
[r`l'espace des matrices triangulaires supérieures de $\mathcal{M}_{${n}}(\mathbb{R})$ de trace nulle`, (n * (n + 1)) / 2 - 1, r`Les matrices triangulaires supérieures forment un espace de dimension $\frac{${n} \times ${n + 1}}{2}$, et la trace y est une forme linéaire non nulle.`, [(n * (n + 1)) / 2, (n * (n - 1)) / 2]],
[`l'espace des polynômes $P \\in \\mathbb{R}_{${m}}[X]$ divisibles par $(X - 1)^{${q}}$`, m + 1 - q, `Ces polynômes s'écrivent $(X - 1)^{${q}}Q$, avec $\\deg Q \\leq ${m - q}$.`, [m - q, m + 1]],
[`l'espace des polynômes $P \\in \\mathbb{R}_{${m}}[X]$ pairs`, Math.floor(m / 2) + 1, `Une base est formée des $X^{2k}$, avec $0 \\leq 2k \\leq ${m}$.`, [Math.floor(m / 2), m + 1]]
] : [
[`l'espace des matrices $M \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ telles que $AM = 0$, où $A \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ est de rang $${p}$`, n * (n - p), `Chaque colonne de $M$ est dans $\\operatorname{Ker} A$, de dimension $${n - p}$ : il y a $${n}$ colonnes.`, [n * p, n - p, N2 - p]],
[`l'espace des endomorphismes $u$ d'un espace $E$ de dimension $${n}$ tels que $u(F) \\subset F$, où $F$ est un sous-espace de dimension $${p}$`, N2 - p * (n - p), `Dans une base adaptée à $F$, la matrice est triangulaire par blocs : un bloc de taille $${n - p} \\times ${p}$ est nul.`, [N2 - p, p * p, p * (n - p)]],
[`l'espace des endomorphismes $u$ d'un espace $E$ de dimension $${n}$ tels que $F \\subset \\operatorname{Ker} u$, où $F$ est un sous-espace de dimension $${p}$`, n * (n - p), `On choisit librement les images des $${n - p}$ vecteurs qui complètent une base de $F$ en une base de $E$.`, [n * p, N2 - p, n - p]],
[`l'espace des endomorphismes $u$ d'un espace $E$ de dimension $${n}$ tels que $\\operatorname{Im} u \\subset F$, où $F$ est un sous-espace de dimension $${p}$`, n * p, `C'est l'espace des applications linéaires de $E$ dans $F$.`, [p * p, n * (n - p), p]],
[`l'espace des formes quadratiques sur $\\mathbb{R}^{${n}}$ qui s'annulent en un vecteur $e$ non nul fixé`, (n * (n + 1)) / 2 - 1, `L'espace des formes quadratiques est de dimension $\\frac{${n} \\times ${n + 1}}{2}$, et $q \\mapsto q(e)$ y est une forme linéaire non nulle.`, [(n * (n + 1)) / 2, (n * (n - 1)) / 2]],
[`l'espace des matrices de $\\mathcal{M}_{${n}}(\\mathbb{R})$ dont la somme de chaque ligne est nulle`, N2 - n, `Chaque ligne vérifie une équation linéaire non nulle, et les $${n}$ lignes sont indépendantes les unes des autres.`, [N2 - 1, N2 - 2 * n]]
];
const [e, v, why, fx] = pick(E);
return saisie(id, t, {
titre: 'Dimension, question courte', skill: 'Calculer une dimension', entier: true, v, enonce: `Le jury demande : « Quelle est la dimension de ${e} ? »`,
fautes: fx.map((x, i) => [x, i === 0 ? r`Refaites le décompte sur le plus petit cas possible, où l'on peut écrire une base à la main.` : r`Comptez les coefficients que l'on choisit librement, puis les relations qui les lient.`]),
h1: r`Écrivez un élément quelconque de cet espace : quels coefficients choisit-on librement ?`, h2: r`On peut aussi voir l'espace comme un noyau, et compter les équations indépendantes.`, sol: `${why} La dimension est $${v}$.`
});
},
rayon() {
const a = R(2, 7), b = cherche(() => R(1, 6), (x) => x < a && !(a === 3 && x === 1)), k = R(1, 4), d = cherche(() => R(2, 7), (x) => U.gcd(x, a) === 1);
const F = t === 1 ? [
() => [`\\left(${a} + ${b === 1 ? '' : `${b} \\times `}(-1)^n\\right)^nx^n`, Q(1, a + b), `La suite des racines $n$-ièmes des coefficients prend les valeurs $${a + b}$ et $${a - b}$ : la plus grande impose le rayon.`, [[Q(1, a - b), r`Quand les coefficients ont deux comportements, c'est le plus gros qui fait diverger la série.`], [Q(1, a), r`Le terme alterné ne disparaît pas à la limite : regardez à part les indices pairs et les indices impairs.`], [a + b, r`Un coefficient de l'ordre de $c^n$ donne un rayon égal à l'inverse de $c$.`]]],
() => [`\\left(${a}^n + ${d}^n\\right)x^n`, Q(1, Math.max(a, d)), `Le coefficient est équivalent à $${Math.max(a, d)}^n$.`, [[Q(1, Math.min(a, d)), r`Une somme de deux séries entières de rayons différents a pour rayon le plus petit des deux.`], [Q(1, a + d), r`La somme de deux puissances $n$-ièmes n'est pas la puissance $n$-ième de la somme.`], [Math.max(a, d), r`Un coefficient de l'ordre de $c^n$ donne un rayon égal à l'inverse de $c$.`]]],
() => [`\\frac{${xp(k, 'n')}\\,${a}^n}{${d}^n}x^n`, Q(d, a), `Le facteur $${xp(k, 'n')}$ ne change pas le rayon : il reste $\\left(\\frac{${a}}{${d}}\\right)^n$.`, [[Q(a, d), r`Appliquez la règle de d'Alembert au terme général entier : pour quels $x$ la limite du quotient est-elle inférieure à $1$ ?`], [Q(d, a * k), r`Une puissance de $n$ ne change pas un rayon de convergence.`], [1, r`Le facteur géométrique, lui, change le rayon.`]]],
() => [`\\frac{${a}^n(n! + ${k})}{n!}x^n`, Q(1, a), `Le coefficient vaut $${a}^n\\left(1 + \\frac{${k}}{n!}\\right)$, équivalent à $${a}^n$.`, [[a, r`Un coefficient de l'ordre de $c^n$ donne un rayon égal à l'inverse de $c$.`], [1, r`Simplifiez le coefficient par $n!$ : que reste-t-il ?`]]]
] : [
() => [`\\frac{1}{${a}^n}\\binom{2n}{n}x^n`, Q(a, 4), `Le quotient $\\binom{2n+2}{n+1} \\big/ \\binom{2n}{n} = \\frac{2(2n+1)}{n+1}$ tend vers $4$.`, [[Q(a, 2), r`Écrivez le quotient de deux coefficients consécutifs : $\frac{(2n+2)(2n+1)}{(n+1)^2}$.`], [Q(4, a), r`La série converge quand le quotient de deux termes consécutifs, $|x|$ compris, a une limite inférieure à $1$ : écrivez cette condition.`], [a, r`Le coefficient binomial $\binom{2n}{n}$ croît lui aussi de façon géométrique.`]]],
() => [`\\frac{(3n)!}{${a}^n\\,(n!)^3}x^n`, Q(a, 27), `Le quotient de deux coefficients consécutifs est $\\frac{(3n+3)(3n+2)(3n+1)}{${a}(n+1)^3}$, de limite $\\frac{27}{${a}}$.`, [[Q(27, a), r`La série converge quand le quotient de deux termes consécutifs, $|x|$ compris, a une limite inférieure à $1$ : écrivez cette condition.`], [Q(a, 3), r`$(3n+3)!$ contient trois facteurs de plus que $(3n)!$, et non un seul.`], [Q(a, 9), r`Chacun des trois facteurs nouveaux de $(3n+3)!$ est équivalent à $3n$.`]]],
() => [`\\frac{n!\\,(2n)!}{(3n)!}\\,${a}^nx^n`, Q(27, 4 * a), `Le quotient de deux coefficients consécutifs est $\\frac{${a}(n+1)(2n+2)(2n+1)}{(3n+3)(3n+2)(3n+1)}$, de limite $\\frac{${4 * a}}{27}$.`, [[Q(4 * a, 27), r`La série converge quand le quotient de deux termes consécutifs, $|x|$ compris, a une limite inférieure à $1$ : écrivez cette condition.`], [Q(27, 2 * a), r`$(2n+2)!$ contient deux facteurs de plus que $(2n)!$, chacun équivalent à $2n$.`]]],
() => [`\\left(\\frac{${a * a}}{${d * d}}\\right)^nx^{2n}`, Q(d, a), `La série converge si et seulement si $\\frac{${a * a}}{${d * d}}x^2 < 1$ : la variable apparaît au carré.`, [[Q(d * d, a * a), r`La série est en $x^{2n}$ : on a trouvé une condition sur $x^2$, pas encore sur $x$.`], [Q(a, d), r`Isolez $|x|$ dans la condition de convergence.`]]],
() => [`\\left(\\sum_{k=0}^n ${a}^k\\,${d}^{n-k}\\right)x^n`, Q(1, Math.max(a, d)), `C'est le produit de Cauchy des séries $\\sum ${a}^nx^n$ et $\\sum ${d}^nx^n$ ; le coefficient vaut $${Math.abs(a - d) === 1 ? `${Math.max(a, d)}^{n+1} - ${Math.min(a, d)}^{n+1}` : `\\frac{${Math.max(a, d)}^{n+1} - ${Math.min(a, d)}^{n+1}}{${Math.abs(a - d)}}`}$, équivalent à une constante fois $${Math.max(a, d)}^n$.`, [[Q(1, Math.min(a, d)), r`Un produit de Cauchy converge au moins sur le plus petit des deux disques ; au-delà, le coefficient explicite tranche.`], [Q(1, a * d), r`Calculez la somme géométrique pour obtenir le coefficient.`], [Q(1, a + d), r`Le coefficient n'est pas la puissance $n$-ième d'une somme : aucun coefficient binomial n'y figure.`]]]
];
const [e, v, why, fautes] = pick(F)();
return saisie(id, t, {
titre: 'Rayon de convergence au tableau', skill: 'Calculer un rayon de convergence', v, fautes, enonce: `Le jury écrit au tableau la série entière $$\\sum ${e}$$ et demande son rayon de convergence.`,
h1: r`Quel est l'ordre de grandeur géométrique du coefficient ? Une puissance de $n$ ne compte pas.`, h2: r`Règle de d'Alembert si le quotient de deux termes consécutifs a une limite ; sinon, étudiez pour quels $x$ le terme général est borné.`,
sol: `${why} Le rayon est $${v.tex}$.`
});
},
oscillante() {
const g = pick([r`\sin`, r`\cos`]), b = R(1, 4), kind = pick(['disc', 'cont', 'der', 'C1']);
const c = pick([1, 2, 3, 5]);
const f = (a) => `${c === 1 ? '' : c}${a === 0 ? '' : xp(a)}${c === 1 && a === 0 ? '' : r`\,`}${g}\\left(\\frac{1}{${xp(b)}}\\right)`;
if (t === 2) {
const a = kind === 'disc' ? 0 : kind === 'cont' ? 1 : kind === 'der' ? R(2, b + 1) : b + 1 + R(1, 3);
const O = { disc: 'Elle n\'est pas continue en $0$', cont: 'Elle est continue en $0$, mais pas dérivable en $0$', der: 'Elle est dérivable sur $\\mathbb{R}$, mais sa dérivée n\'est pas continue en $0$', C1: 'Elle est de classe $\\mathcal{C}^1$ sur $\\mathbb{R}$' };
const M = { disc: r`Encadrez $|f(x)|$ : tend-il vers $0$ avec $x$ ?`, cont: r`Étudiez la limite du taux d'accroissement $\frac{f(x)}{x}$ en $0$.`, der: r`Écrivez $f'(x)$ pour $x \neq 0$ et cherchez sa limite en $0$, terme par terme.`, C1: r`Trois questions dans l'ordre : $f$ est-elle continue en $0$ ? dérivable en $0$ ? sa dérivée est-elle continue en $0$ ?` };
return choix(id, t, {
titre: 'Régularité d\'une fonction oscillante', skill: 'Étudier la régularité en un point',
enonce: `Le jury demande : « On pose $f(x) = ${f(a)}$ pour $x \\neq 0$, et $f(0) = 0$. Quelle est la régularité de $f$ ? »`, bon: O[kind], faux: Object.keys(O).filter((x) => x !== kind).map((x) => [O[x], M[x]]),
h1: r`Le facteur trigonométrique est borné et n'a pas de limite en $0$. Que fait la puissance de $x$ devant lui ?`, h2: `Pour $x \\neq 0$, dériver fait apparaître un facteur $\\frac{1}{${xp(b + 1)}}$. Comparez-le à la puissance de $x$.`,
sol: `$f$ est continue en $0$ si et seulement si l'exposant de $x$ devant le facteur trigonométrique est strictement positif ; il vaut ici $${a}$. Elle est dérivable en $0$ si et seulement s'il dépasse $1$ (taux d'accroissement). Dans $f'(x)$, le terme dominant est le produit d'une fonction bornée sans limite en $0$ et d'une puissance de $x$ d'exposant $${a - b - 1}$ : $f'$ est continue en $0$ si et seulement si cet exposant est strictement positif, c'est-à-dire si l'exposant de départ dépasse $${b + 1}$. ${O[kind]}.`
});
}
const k = R(0, 4), a = k * (b + 1) + R(1, b + 1);
return saisie(id, t, {
titre: 'Classe d\'une fonction oscillante', skill: 'Étudier la régularité en un point', entier: true, v: k,
enonce: `Le jury demande : « On pose $f(x) = ${f(a)}$ pour $x \\neq 0$, et $f(0) = 0$. Quel est le plus grand entier $k \\geq 0$ tel que $f$ soit de classe $\\mathcal{C}^k$ sur $\\mathbb{R}$ ? »`,
fautes: [[a - 1, `Chaque dérivation ne fait pas perdre un seul degré : le facteur trigonométrique, dérivé, apporte $\\frac{1}{${xp(b + 1)}}$.`], [Math.ceil(a / b) - 1, r`Quand on dérive le facteur trigonométrique, l'exposant baisse d'un cran de plus que celui de la fraction intérieure.`], [k + 1, r`Votre dernière dérivée a-t-elle vraiment une limite en $0$ ? Regardez l'exposant de $x$ qui reste devant le terme oscillant.`], [a, r`C'est l'exposant de départ : combien en perd-on à chaque dérivation ?`]],
h1: r`Pour $x \neq 0$, dérivez une fois : quelle est la plus petite puissance de $x$ devant un terme oscillant ?`, h2: `À chaque dérivation, cet exposant baisse de $${b + 1}$. La dérivée est continue en $0$ tant qu'il reste strictement positif.`,
sol: `À chaque dérivation, le terme dominant perd $${b + 1}$ degrés : dans $f^{(k)}(x)$, il est, à une constante près, $x^{${a} - ${b + 1}k}$ fois une fonction bornée sans limite en $0$. La fonction est de classe $\\mathcal{C}^k$ si et seulement si $${a} - ${b + 1}k > 0$. Le plus grand entier possible est $k = ${k}$.`
});
},
congruences() {
const n = t === 1 ? cherche(() => R(8, 60), (x) => [2, 3, 5, 7].some((p) => x % p === 0)) : pick([24, 30, 36, 40, 42, 45, 48, 56, 60, 63, 66, 70, 72, 75, 80, 84, 90, 96, 100, 108, 110, 112, 120, 126, 130, 132, 140, 144, 150, 165, 168, 180]);
const a = R(2, n - 1), g = U.gcd(a, n), fac = []; let m = n;
for (let p = 2; m > 1; p++) if (m % p === 0) { let e = 0; while (m % p === 0) { m /= p; e++; } fac.push([p, e]); }
const K = t === 1 ? ['lin', 'lin', 'inv', 'idem'] : ['carre', 'idem', 'nil', 'lin2', 'carre', 'nil'];
const decomp = `$${n} = ${fac.map(([p, e]) => (e === 1 ? p : `${p}^{${e}}`)).join(r` \times `)}$`;
const F = {
lin: () => [`$${a}x = \\bar 0$`, g, `$${a}x \\equiv 0 \\pmod{${n}}$ équivaut à : $x$ est multiple de $${n / g}$, car $\\operatorname{pgcd}(${a} ; ${n}) = ${g}$. Il y a $${g}$ classes possibles.`, [[1, r`Dans un anneau non intègre, un produit peut être nul sans qu'aucun facteur le soit.`], [n / g, r`C'est le plus petit multiple utile : combien de fois tient-il dans un tour ?`], [n, r`Toutes les classes ne conviennent pas : essayez $x = \bar 1$.`]]],
inv: () => { const v = fac.reduce((x, [p, e]) => x * p ** (e - 1) * (p - 1), 1); return [`$xy = \\bar 1$ pour au moins un $y$ de l'anneau`, v, `Ces $x$ sont les éléments inversibles, c'est-à-dire les classes des entiers premiers avec $${n}$ : il y en a $\\varphi(${n}) = ${v}$.`, [[n - 1, r`Toutes les classes non nulles ne sont inversibles que si l'anneau est un corps.`], [n - v, r`C'est le nombre d'éléments non inversibles.`], [n - 1 - v, r`C'est le nombre de diviseurs de zéro non nuls.`]]]; },
idem: () => [`$x^2 = x$`, 2 ** fac.length, `Dans chaque $\\mathbb{Z}/p^k\\mathbb{Z}$, $x(x - 1) = 0$ impose $x = 0$ ou $x = 1$, car $x$ et $x - 1$ sont premiers entre eux. Comme ${decomp}, le théorème chinois donne $2^{${fac.length}}$ solutions.`, [[2, r`$\bar 0$ et $\bar 1$ conviennent, mais d'autres peuvent apparaître quand l'anneau n'est pas intègre.`], [fac.length, r`Les choix faits modulo chaque puissance de nombre premier se multiplient, ils ne s'ajoutent pas.`], [2 * fac.length, r`Les choix faits modulo chaque puissance de nombre premier se multiplient, ils ne s'ajoutent pas.`]]],
carre: () => { const v = fac.reduce((x, [p, e]) => x * (p === 2 ? (e === 1 ? 1 : e === 2 ? 2 : 4) : 2), 1); return [`$x^2 = \\bar 1$`, v, `Comme ${decomp}, on compte les solutions modulo chaque facteur, puis on multiplie (théorème chinois). Modulo une puissance d'un nombre premier impair, il y en a $2$ ; modulo $2$, une seule ; modulo $4$, deux ; modulo $2^k$ avec $k \\geq 3$, quatre.`, [[2, r`$\bar 1$ et $-\bar 1$ conviennent, mais un polynôme de degré $2$ peut avoir plus de deux racines dans un anneau non intègre.`], [2 ** fac.length, r`Attention au facteur $2$ : modulo $2$, $4$ ou $8$, le nombre de solutions n'est pas toujours $2$.`], [2 * fac.length, r`Les choix faits modulo chaque facteur se multiplient.`]]]; },
nil: () => { const v = fac.reduce((x, [p, e]) => x * p ** Math.floor(e / 2), 1); return [`$x^2 = \\bar 0$`, v, `Comme ${decomp}, $x^2$ est nul si et seulement si $x$ est multiple de $${fac.map(([p, e]) => (Math.ceil(e / 2) === 1 ? p : `${p}^{${Math.ceil(e / 2)}}`)).join(r` \times `)} = ${n / v}$ : cela fait $${v}$ classes.`, [[0, r`$x = \bar 0$ convient toujours.`], [n / v, r`C'est le plus petit entier dont le carré est nul : combien de multiples a-t-il modulo $n$ ?`], [2, r`Regardez les exposants dans la décomposition de l'entier $n$ en facteurs premiers.`]]]; },
lin2: () => { const b = pick([...Array(n).keys()].filter((x) => x % g === 0 || Math.random() < 0.06)), v = b % g === 0 ? g : 0; return [`$${a}x = \\overline{${b}}$`, v, v ? `$\\operatorname{pgcd}(${a} ; ${n}) = ${g}$ divise $${b}$ : il y a des solutions, et deux d'entre elles diffèrent d'un multiple de $${n / g}$. Cela fait $${g}$ classes.` : `$\\operatorname{pgcd}(${a} ; ${n}) = ${g}$ ne divise pas $${b}$ : il n'y a aucune solution.`, [[1, r`Le coefficient de $x$ est-il inversible ? Sinon, la solution, quand elle existe, n'est pas unique.`], [n / g, r`C'est l'écart entre deux solutions consécutives, pas leur nombre.`], [0, r`Le PGCD du coefficient et du module divise-t-il le second membre ?`]]]; }
};
const draw = () => F[pick(K)]();
let [e, v, why, fautes] = draw();
for (let i = 0; i < 6 && v === 1; i++) [e, v, why, fautes] = draw();
return saisie(id, t, {
titre: 'Compter dans un anneau de congruences', skill: 'Dénombrer dans un anneau non intègre', entier: true, v, fautes,
enonce: `Le jury demande : « Combien d'éléments $x$ de l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ vérifient ${e} ? »`,
h1: r`L'anneau n'est pas forcément intègre : ne simplifiez pas, et traduisez l'égalité par une divisibilité.`, h2: `Utilisez la décomposition ${decomp}.`, sol: why
});
},
contreExemple() {
const M = (rows) => `$${mat(rows)}$`, D2 = r`$x \mapsto `;
const [m, u, v, w] = cherche(() => { const n = R(6, 15), a = R(2, n - 1), b = R(1, n - 1); return [n, a, b, R(1, n - 1)]; }, ([n, a, b, c]) => b < c && (a * b - a * c) % n === 0);
const [m2, u2, v2, w2] = cherche(() => { const n = R(6, 15), a = R(2, n - 1), b = R(1, n - 1); return [n, a, b, R(1, n - 1)]; }, ([n, a, b, c]) => b < c && (a * b - a * c) % n === 0 && n !== m);
const non = () => { const [n, a, b, c] = cherche(() => [R(6, 15), R(2, 9), R(1, 9), R(1, 9)], ([N, x, y, z]) => x < N && y < z && z < N && (x * y - x * z) % N !== 0); return [`$n = ${n}$, $(a, b, c) = (${a}, ${b}, ${c})$`, `$${a} \\times ${b} = ${a * b}$ et $${a} \\times ${c} = ${a * c}$ ne sont pas congrus modulo $${n}$, donc l'hypothèse $ab = ac$ n'est pas vérifiée`]; };
const B = [
{ l: [1], s: r`Toute fonction continue et bornée sur $\mathbb{R}$ a un maximum.`, o: [[r`$x \mapsto \arctan x$`, r`elle est bornée, de borne supérieure $\frac{\pi}{2}$, jamais atteinte`], [r`$x \mapsto -\frac{1}{1 + x^2}$`, r`sa borne supérieure est $0$, jamais atteinte`]], n: [[r`$x \mapsto \cos x$`, r`elle atteint son maximum $1$ en $0$`], [r`$x \mapsto \frac{1}{1 + x^2}$`, r`elle atteint son maximum $1$ en $0$`], [r`$x \mapsto x^2$`, r`elle n'est pas bornée, donc l'hypothèse n'est pas vérifiée`]] },
{ l: [1], s: r`Si $f : \mathbb{R} \to \mathbb{R}$ est dérivable et si $f'(0) = 0$, alors $f$ a un extremum local en $0$.`, o: [[r`$x \mapsto x^3$`, r`sa dérivée est nulle en $0$, et elle est strictement croissante`], [r`$x \mapsto x - \sin x$`, r`sa dérivée $1 - \cos x$ est positive et nulle en $0$ : la fonction est strictement croissante`]], n: [[r`$x \mapsto x^4$`, r`elle a un minimum en $0$`], [r`$x \mapsto |x|$`, r`elle n'est pas dérivable en $0$`], [r`$x \mapsto \cos x$`, r`elle a un maximum en $0$`]] },
{ l: [1], s: r`Si la suite $(u_{2n})$ converge, alors la suite $(u_n)$ converge.`, o: [[r`$u_n = (-1)^n$`, r`$u_{2n} = 1$, et la suite diverge`], [r`$u_n = \sin\frac{n\pi}{2}$`, r`$u_{2n} = 0$, et $u_{4n+1} = 1$ : la suite diverge`]], n: [[r`$u_n = \frac{(-1)^n}{n + 1}$`, r`la suite converge vers $0$`], [r`$u_n = n(-1)^n$`, r`$u_{2n} = 2n$ diverge, donc l'hypothèse n'est pas vérifiée`], [r`$u_n = \cos(2n\pi)$`, r`la suite est constante, égale à $1$`]] },
{ l: [1], s: r`Si $u_n \to 0$, alors la série $\sum u_n$ converge.`, o: [[r`$u_n = \frac{1}{\sqrt n}$`, r`c'est une série de Riemann divergente, et $u_n \to 0$`], [r`$u_n = \ln\left(1 + \frac1n\right)$`, r`$u_n \to 0$, et les sommes partielles valent $\ln(n + 1)$`]], n: [[r`$u_n = \frac{1}{n^2}$`, r`la série converge`], [r`$u_n = \frac{(-1)^n}{n}$`, r`la série converge, d'après le critère des séries alternées`], [r`$u_n = 1 + \frac1n$`, r`$u_n \to 1$, donc l'hypothèse n'est pas vérifiée`]] },
{ l: [1, 2], s: r`Toute matrice de $\mathcal{M}_2(\mathbb{R})$ est trigonalisable dans $\mathcal{M}_2(\mathbb{R})$.`, o: [[M([[0, -1], [1, 0]]), r`son polynôme caractéristique $X^2 + 1$ n'a pas de racine réelle`], [M([[1, -2], [1, -1]]), r`son polynôme caractéristique $X^2 + 1$ n'a pas de racine réelle`]], n: [[M([[0, 1], [0, 0]]), r`elle est déjà triangulaire`], [M([[1, 1], [1, 1]]), r`elle est symétrique réelle, donc diagonalisable`], [M([[0, 4], [1, 0]]), r`elle a deux valeurs propres réelles, $2$ et $-2$`]] },
{ l: [1, 2], s: r`Toute matrice inversible de $\mathcal{M}_2(\mathbb{C})$ est diagonalisable.`, o: [[M([[1, 1], [0, 1]]), r`sa seule valeur propre est $1$, et elle n'est pas égale à $I_2$`], [M([[3, -1], [1, 1]]), r`sa seule valeur propre est $2$, et elle n'est pas égale à $2I_2$`]], n: [[M([[0, 1], [0, 0]]), r`elle n'est pas inversible, donc l'hypothèse n'est pas vérifiée`], [M([[0, -1], [1, 0]]), r`elle a deux valeurs propres complexes distinctes, $i$ et $-i$`], [M([[1, 0], [0, 2]]), r`elle est diagonale`]] },
{ l: [1], s: r`Tout groupe d'ordre $8$ est abélien.`, o: [[r`le groupe des isométries du carré`, r`il a $8$ éléments, et une rotation d'un quart de tour ne commute pas avec une réflexion`], [r`le groupe des quaternions $\{\pm 1, \pm i, \pm j, \pm k\}$`, r`il a $8$ éléments, et $ij = k$, $ji = -k$`]], n: [[r`$\mathbb{Z}/8\mathbb{Z}$`, r`il est abélien`], [r`$(\mathbb{Z}/2\mathbb{Z})^3$`, r`il est abélien`], [r`$\mathfrak{S}_3$`, r`il n'est pas abélien, mais il a $6$ éléments`]] },
{ l: [1, 2], s: r`Tout groupe abélien fini est cyclique.`, o: [[r`$(\mathbb{Z}/2\mathbb{Z})^2$`, r`il a $4$ éléments, et aucun d'ordre $4$`], [r`$\mathbb{Z}/6\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$`, r`il a $24$ éléments, et l'ordre de chacun divise $12$`]], n: [[r`$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$`, r`il est cyclique, d'après le théorème chinois`], [r`$\mathfrak{S}_3$`, r`il n'est pas abélien, donc l'hypothèse n'est pas vérifiée`], [r`le groupe des racines sixièmes de l'unité dans $\mathbb{C}$`, r`il est engendré par $e^{i\pi/3}$`]] },
{ l: [1, 2], s: r`Dans $\mathbb{Z}/n\mathbb{Z}$, si $\bar a \neq \bar 0$ et $\bar a\,\bar b = \bar a\,\bar c$, alors $\bar b = \bar c$.`, o: [[`$n = ${m}$, $(a, b, c) = (${u}, ${v}, ${w})$`, `$${m}$ divise $${u} \\times ${w - v} = ${u * (w - v)}$, sans que $b$ et $c$ soient congrus`], [`$n = ${m2}$, $(a, b, c) = (${u2}, ${v2}, ${w2})$`, `$${m2}$ divise $${u2} \\times ${w2 - v2} = ${u2 * (w2 - v2)}$, sans que $b$ et $c$ soient congrus`]], n: [non(), non(), non()] },
{ l: [1], s: r`La réunion de deux sous-espaces vectoriels de $\mathbb{R}^2$ est un sous-espace vectoriel.`, o: [[r`$\operatorname{Vect}(1, 0)$ et $\operatorname{Vect}(0, 1)$`, r`la réunion contient $(1, 0)$ et $(0, 1)$, mais pas leur somme`], [r`$\operatorname{Vect}(1, 1)$ et $\operatorname{Vect}(1, -1)$`, r`la réunion contient $(1, 1)$ et $(1, -1)$, mais pas leur somme $(2, 0)$`]], n: [[r`$\{0\}$ et $\operatorname{Vect}(1, 1)$`, r`la réunion est $\operatorname{Vect}(1, 1)$`], [r`$\operatorname{Vect}(1, 2)$ et $\operatorname{Vect}(2, 4)$`, r`ces deux droites sont confondues`], [r`$\operatorname{Vect}(1, 0)$ et $\mathbb{R}^2$`, r`la réunion est $\mathbb{R}^2$`]] },
{ l: [1, 2], s: r`Une partie de $\mathbb{R}$ qui n'est pas ouverte est fermée.`, o: [[r`$[0 ; 1[$`, r`elle n'est ni ouverte (en $0$) ni fermée (en $1$)`], [r`$\mathbb{Q}$`, r`elle n'est ni ouverte ni fermée : $\mathbb{Q}$ et son complémentaire sont denses`]], n: [[r`$]0 ; 1[$`, r`elle est ouverte, donc l'hypothèse n'est pas vérifiée`], [r`$[0 ; 1]$`, r`elle est fermée`], [r`$\mathbb{Z}$`, r`elle est fermée`]] },
{ l: [2, 3], s: r`Si $f$ est dérivable sur $[1 ; +\infty[$ et tend vers $0$ en $+\infty$, alors $f'$ tend vers $0$ en $+\infty$.`, o: [[r`$x \mapsto \frac{\sin(x^2)}{x}$`, r`$f'(x) = 2\cos(x^2) - \frac{\sin(x^2)}{x^2}$ n'a pas de limite`], [r`$x \mapsto e^{-x}\sin(e^{2x})$`, r`$f'(x) = 2e^{x}\cos(e^{2x}) - e^{-x}\sin(e^{2x})$ n'est même pas bornée`]], n: [[r`$x \mapsto \frac{\sin x}{x}$`, r`sa dérivée tend vers $0$`], [r`$x \mapsto e^{-x}$`, r`sa dérivée tend vers $0$`], [r`$x \mapsto \sin x$`, r`elle ne tend pas vers $0$, donc l'hypothèse n'est pas vérifiée`]] },
{ l: [3, 4], s: r`Si $f : [0 ; +\infty[ \to \mathbb{R}$ est continue, positive et intégrable, alors $f$ est bornée.`, o: [[r`des triangles de hauteur $n$ et de base $\frac{1}{n^3}$, centrés en chaque entier $n \geq 1$, et $f = 0$ ailleurs`, r`les aires $\frac{1}{2n^2}$ ont une somme finie, et $f(n) = n$`], [r`$x \mapsto \frac{x}{1 + x^6\sin^2x}$`, r`$f(k\pi) = k\pi$, et l'aire autour de $k\pi$ est de l'ordre de $\frac{1}{k^2}$`]], n: [[r`$x \mapsto e^{-x}$`, r`elle est bornée par $1$`], [r`$x \mapsto \frac{x^2}{1 + x^2}$`, r`elle n'est pas intégrable, et elle est bornée`], [r`$x \mapsto xe^{-x}$`, r`elle est intégrable, et bornée par $\frac1e$`]] },
{ l: [2, 3], s: r`Sur $[0 ; 1]$, la limite simple d'une suite de fonctions continues est continue.`, o: [[r`$f_n(x) = x^n$`, r`la limite vaut $0$ sur $[0 ; 1[$ et $1$ en $1$`], [r`$f_n(x) = \frac{1}{1 + nx}$`, r`la limite vaut $1$ en $0$ et $0$ ailleurs`]], n: [[r`$f_n(x) = \frac{x}{n}$`, r`la limite est nulle, donc continue`], [r`$f_n(x) = x^n(1 - x)$`, r`la limite est nulle, donc continue`], [r`$f_n(x) = \left(1 + \frac{x}{n}\right)^n$`, r`la limite est $e^x$, continue`]] },
{ l: [3, 4], s: r`Sur $[0 ; 1]$, si $f_n \to f$ uniformément et si toutes ces fonctions sont dérivables, alors $f_n' \to f'$ simplement.`, o: [[r`$f_n(x) = \frac{\sin(nx)}{n}$`, r`$f_n \to 0$ uniformément, et $f_n'(0) = 1$`], [r`$f_n(x) = \frac{x^n}{n}$`, r`$f_n \to 0$ uniformément, et $f_n'(1) = 1$`]], n: [[r`$f_n(x) = \frac{x}{n}$`, r`$f_n' = \frac1n$ tend vers $0$`], [r`$f_n(x) = \frac{e^{-x}}{n}$`, r`$f_n'$ tend vers $0$`], [r`$f_n(x) = x^n$`, r`la convergence n'est pas uniforme, donc l'hypothèse n'est pas vérifiée`]] },
{ l: [2, 3, 4], s: r`Si $A$ et $B$ sont deux matrices diagonalisables de $\mathcal{M}_2(\mathbb{R})$, alors $A + B$ est diagonalisable.`, o: [[`$A = ${mat([[1, 1], [0, 0]])}$ et $B = ${mat([[-1, 0], [0, 0]])}$`, r`$A$ et $B$ sont diagonalisables, et leur somme est nilpotente non nulle`], [`$A = ${mat([[2, 1], [0, 1]])}$ et $B = ${mat([[0, 0], [0, 1]])}$`, r`$A$ et $B$ sont diagonalisables ; leur somme a $2$ pour seule valeur propre, sans être égale à $2I_2$`]], n: [[`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 0], [0, 1]])}$`, r`la somme est $I_2$`], [`$A = ${mat([[1, 1], [0, 1]])}$ et $B = ${mat([[1, 0], [0, 1]])}$`, r`$A$ n'est pas diagonalisable, donc l'hypothèse n'est pas vérifiée`], [`$A = ${mat([[0, 1], [1, 0]])}$ et $B = ${mat([[1, 0], [0, -1]])}$`, r`la somme est symétrique réelle, donc diagonalisable`]] },
{ l: [2, 3], s: r`Une matrice de $\mathcal{M}_3(\mathbb{R})$ de trace nulle et de déterminant nul est nilpotente.`, o: [[r`$\operatorname{diag}(1, -1, 0)$`, r`elle a des valeurs propres non nulles`], [`$${mat([[0, 1, 0], [1, 0, 0], [0, 0, 0]])}$`, r`ses valeurs propres sont $1$, $-1$ et $0$`]], n: [[r`$\operatorname{diag}(1, 1, 0)$`, r`sa trace vaut $2$, donc l'hypothèse n'est pas vérifiée`], [r`$\operatorname{diag}(1, 1, -2)$`, r`son déterminant vaut $-2$, donc l'hypothèse n'est pas vérifiée`], [`$${mat([[0, 1, 0], [0, 0, 1], [0, 0, 0]])}$`, r`elle est nilpotente`]] },
{ l: [2, 3], s: r`Pour $A$ et $B$ dans $\mathcal{M}_2(\mathbb{R})$, si $AB = 0$, alors $BA = 0$.`, o: [[`$A = ${mat([[0, 1], [0, 0]])}$ et $B = ${mat([[1, 0], [0, 0]])}$`, r`$AB = 0$, et $BA = A$ n'est pas nulle`], [`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 0], [1, 0]])}$`, r`$AB = 0$, et $BA = B$ n'est pas nulle`]], n: [[`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 0], [0, 1]])}$`, r`les deux produits sont nuls`], [`$A = ${mat([[0, 1], [0, 0]])}$ et $B = ${mat([[0, 2], [0, 0]])}$`, r`les deux produits sont nuls`], [`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 1], [0, 0]])}$`, r`$AB = B$ n'est pas nulle, donc l'hypothèse n'est pas vérifiée`]] },
{ l: [3, 4], s: r`Deux matrices de $\mathcal{M}_2(\mathbb{R})$ qui ont le même polynôme caractéristique sont semblables.`, o: [[`$${mat([[1, 0], [0, 1]])}$ et $${mat([[1, 1], [0, 1]])}$`, r`même polynôme $(X - 1)^2$, mais $I_2$ n'est semblable qu'à elle-même`], [`$${mat([[0, 0], [0, 0]])}$ et $${mat([[0, 1], [0, 0]])}$`, r`même polynôme $X^2$, mais les rangs sont différents`]], n: [[`$${mat([[1, 0], [0, 2]])}$ et $${mat([[2, 0], [0, 1]])}$`, r`elles sont semblables : on échange les vecteurs de la base`], [`$${mat([[1, 0], [0, 2]])}$ et $${mat([[1, 1], [0, 2]])}$`, r`elles ont les deux mêmes valeurs propres distinctes : elles sont semblables`], [`$${mat([[1, 0], [0, 1]])}$ et $${mat([[2, 0], [0, 2]])}$`, r`leurs polynômes caractéristiques sont différents`]] },
{ l: [4], s: r`Si $H$ est distingué dans $K$ et si $K$ est distingué dans $G$, alors $H$ est distingué dans $G$.`, o: [[r`$G = \mathfrak{S}_4$, $K = \{\mathrm{id}, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$ et $H = \{\mathrm{id}, (1\ 2)(3\ 4)\}$`, r`$K$ est distingué et abélien ; un conjugué de $(1\ 2)(3\ 4)$ est $(1\ 3)(2\ 4)$, hors de $H$`], [r`$G$ groupe des isométries du carré, $K$ engendré par les deux réflexions d'axes diagonaux, $H$ engendré par une seule de ces réflexions`, r`$K$ est d'indice $2$ et abélien ; le quart de tour échange les deux diagonales`]], n: [[r`$G = \mathfrak{S}_3$, $K = G$ et $H = \mathfrak{A}_3$`, r`$H$ est distingué dans $G$`], [r`$G = \mathfrak{S}_4$, $K = \mathfrak{A}_4$ et $H = \{\mathrm{id}, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$`, r`$H$ est stable par conjugaison dans $\mathfrak{S}_4$ : il est distingué`], [r`$G = \mathbb{Z}/8\mathbb{Z}$, $K = 2G$ et $H = 4G$`, r`dans un groupe abélien, tout sous-groupe est distingué`]] },
{ l: [3, 4], s: r`Si $f : \mathbb{R}^2 \to \mathbb{R}$, avec $f(0, 0) = 0$, est continue sur chaque droite passant par l'origine, alors $f$ est continue en $(0, 0)$.`, o: [[r`$f(x, y) = \frac{x^2y}{x^4 + y^2}$ hors de l'origine`, r`la limite est nulle le long de chaque droite, et $f(x, x^2) = \frac12$`], [r`$f(x, y) = \frac{xy^3}{x^2 + y^6}$ hors de l'origine`, r`la limite est nulle le long de chaque droite, et $f(y^3, y) = \frac12$`]], n: [[r`$f(x, y) = \frac{x^2y}{x^2 + y^2}$ hors de l'origine`, r`$|f(x, y)| \leq |y|$ : elle est continue`], [r`$f(x, y) = \frac{xy}{x^2 + y^2}$ hors de l'origine`, r`elle vaut $\frac12$ sur la droite $y = x$, sauf en l'origine, donc l'hypothèse n'est pas vérifiée`], [r`$f(x, y) = \frac{x^3}{x^2 + y^2}$ hors de l'origine`, r`$|f(x, y)| \leq |x|$ : elle est continue`]] },
{ l: [2, 3, 4], s: r`Une fonction continue et bornée sur $]0 ; 1[$ y est uniformément continue.`, o: [[D2 + r`\sin\frac1x$`, r`elle prend les valeurs $1$ et $-1$ en des points aussi proches que l'on veut`], [D2 + r`\cos(\ln x)$`, r`elle n'a pas de limite en $0$ : elle ne se prolonge pas par continuité sur $[0 ; 1]$`]], n: [[D2 + r`\frac1x$`, r`elle n'est pas bornée, donc l'hypothèse n'est pas vérifiée`], [D2 + r`\sqrt x$`, r`elle se prolonge par continuité à $[0 ; 1]$, compact`], [D2 + r`x\sin\frac1x$`, r`elle se prolonge par continuité à $[0 ; 1]$, compact`]] },
{ l: [2, 3, 4], s: r`Si une série entière $\sum a_nx^n$, de rayon $1$, converge en $x = -1$, alors elle converge en $x = 1$.`, o: [[r`$a_n = \frac1n$`, r`en $-1$, série alternée convergente ; en $1$, série harmonique`], [r`$a_n = \frac{1}{\ln n}$ (pour $n \geq 2$)`, r`en $-1$, le critère des séries alternées s'applique ; en $1$, $\frac{1}{\ln n} \geq \frac1n$`]], n: [[r`$a_n = \frac{1}{n^2}$`, r`la série converge aux deux points`], [r`$a_n = \frac{(-1)^n}{n}$`, r`en $-1$, on obtient la série harmonique, donc l'hypothèse n'est pas vérifiée`], [r`$a_n = n$`, r`la série diverge aux deux points`]] },
{ l: [2, 3, 4], s: r`Une variable aléatoire à densité qui a une espérance a aussi une variance.`, o: [[r`densité $\frac{2}{x^3}$ sur $[1 ; +\infty[$`, r`$\mathbb{E}(X) = 2$, et $x^2 \times \frac{2}{x^3} = \frac2x$ n'est pas intégrable`], [r`densité $\frac{3}{2x^{5/2}}$ sur $[1 ; +\infty[$`, r`$\mathbb{E}(X) = 3$, et $x^2 \times \frac{3}{2x^{5/2}} = \frac{3}{2\sqrt x}$ n'est pas intégrable`]], n: [[r`densité $\frac{1}{x^2}$ sur $[1 ; +\infty[$`, r`$\frac1x$ n'est pas intégrable : il n'y a pas d'espérance`], [r`densité $\frac{4}{x^5}$ sur $[1 ; +\infty[$`, r`elle a une espérance et une variance`], [r`densité $e^{-x}$ sur $[0 ; +\infty[$`, r`l'espérance et la variance valent $1$`]] },
{ l: [2, 3], s: r`Deux variables aléatoires bornées de covariance nulle sont indépendantes.`, o: [[r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$`, r`$\mathbb{E}(XY) = \mathbb{E}(X) = 0$, et $Y$ est une fonction de $X$`], [r`$X = \cos\Theta$ et $Y = \sin\Theta$, avec $\Theta$ uniforme sur $[0 ; 2\pi]$`, r`$\mathbb{E}(XY) = \mathbb{E}(X) = \mathbb{E}(Y) = 0$, et $X^2 + Y^2 = 1$`]], n: [[r`$X$ et $Y$ les résultats de deux dés lancés séparément`, r`elles sont indépendantes`], [r`$X$ uniforme sur $\{-1 ; 1\}$ et $Y = X$`, r`la covariance vaut $1$, donc l'hypothèse n'est pas vérifiée`], [r`$X$ uniforme sur $\{0 ; 1\}$ et $Y = 1 - X$`, r`la covariance vaut $-\frac14$, donc l'hypothèse n'est pas vérifiée`]] }
].filter((x) => x.l.includes(t));
const x = pick(B), k = R(1, 2);
return Object.assign(window.MathsGenerators._multiQuestion({
titre: 'Exemples qui réfutent une affirmation', competence: 'Choisir un contre-exemple',
sujet: `Le jury dit : « ${x.s} » C'est faux. Un contre-exemple vérifie l'hypothèse, mais pas la conclusion.`, question: 'Quels exemples réfutent cette affirmation ?',
propositions: [...melange(x.o).slice(0, k).map(([e, p]) => ({ t: `${e}.`, v: true, p: `C'est un contre-exemple : ${p}.` })), ...melange(x.n).slice(0, 4 - k).map(([e, p]) => ({ t: `${e}.`, v: false, p: `Ce n'est pas un contre-exemple : ${p}.` }))],
indice: r`Pour chaque exemple, deux questions : l'hypothèse est-elle vérifiée ? La conclusion est-elle fausse ?`, indice2: r`Éliminez d'abord les exemples qui ne vérifient pas l'hypothèse, puis ceux pour lesquels la conclusion est vraie.`
}), { chapterId: id, tier: t });
},
ordreDev() {
const B = [
{ l: [3, 4], sujet: r`Développement : tout polynôme complexe non constant $P$ a une racine (théorème de d'Alembert-Gauss).`, indice: r`On montre d'abord que $|P|$ atteint un minimum, puis que ce minimum est nul.`, retenir: r`La compacité donne le minimum ; le choix d'une racine $k$-ième donne une direction dans laquelle $|P|$ diminue.`,
etapes: [r`Comme $|P(z)| \to +\infty$ quand $|z| \to +\infty$, la fonction continue $|P|$ atteint son minimum sur $\mathbb{C}$, en un point $z_0$.`, r`Supposons $P(z_0) \neq 0$ et posons $Q(z) = \frac{P(z_0 + z)}{P(z_0)}$ : alors $|Q| \geq 1 = |Q(0)|$.`, r`On isole le premier terme non constant de $Q$ : $Q(z) = 1 + bz^k + z^{k+1}S(z)$, avec $b \neq 0$, $k \geq 1$ et $S$ polynôme.`, r`On choisit $w$ tel que $bw^k = -1$ : pour $s \in ]0 ; 1[$, $Q(sw) = 1 - s^k + O(s^{k+1})$ quand $s \to 0$.`, r`Pour $s$ assez petit, on a donc $|Q(sw)| < 1$ : contradiction, et $P(z_0) = 0$.`] },
{ l: [2], sujet: r`Développement : le nombre $e = \displaystyle\sum_{k=0}^{+\infty}\frac{1}{k!}$ est irrationnel.`, indice: r`On suppose $e = \frac pq$ et on fabrique un entier strictement compris entre $0$ et $1$.`, retenir: r`Un entier strictement compris entre $0$ et $1$ : c'est la contradiction de la plupart des preuves d'irrationalité.`,
etapes: [r`Supposons $e = \frac pq$, avec $p, q \in \mathbb{N}^*$, et posons $a = q!\left(e - \sum_{k=0}^q\frac{1}{k!}\right)$.`, r`Ce nombre $a$ est la somme des $\frac{q!}{k!}$ pour $k > q$, tous strictement positifs : donc $a > 0$.`, r`Chaque terme de cette dernière somme vérifie $\frac{q!}{k!} \leq \frac{1}{(q+1)^{k-q}}$ ; en sommant, $a \leq \frac1q$, et l'inégalité est stricte.`, r`Le nombre $a$ appartient donc à $]0 ; 1[$.`, r`Or $q!\,e$ et les $\frac{q!}{k!}$, pour $k \leq q$, sont entiers : $a$ serait un entier de cet intervalle, ce qui est impossible.`] },
{ l: [2, 3], sujet: r`Développement : une application $k$-contractante $f$ ($k < 1$) d'un espace métrique complet non vide $E$ dans lui-même a un unique point fixe.`, indice: r`On majore d'abord la distance de deux termes consécutifs de la suite des itérées.`, retenir: r`La série géométrique donne à la fois la convergence et la vitesse : $d(x_n, a) \leq \frac{k^n}{1 - k}\,d(x_0, x_1)$.`,
etapes: [r`On choisit $x_0 \in E$ et on pose $x_{n+1} = f(x_n)$. Par récurrence, $d(x_n, x_{n+1}) \leq k^n\,d(x_0, x_1)$.`, r`On somme ces majorations : $d(x_n, x_{n+p}) \leq \frac{k^n}{1 - k}\,d(x_0, x_1)$ pour tout $p \geq 1$.`, r`La suite $(x_n)$ est donc de Cauchy : comme $E$ est complet, elle converge vers un point $a$.`, r`On passe à la limite dans $x_{n+1} = f(x_n)$ : $f$ est continue, donc $f(a) = a$.`, r`Si $b$ est un point fixe, alors $d(a, b) = d(f(a), f(b)) \leq k\,d(a, b)$, donc $b = a$ : le point fixe trouvé est le seul.`] },
{ l: [3, 4], sujet: r`Développement : si un nombre premier $p$ divise l'ordre d'un groupe fini $G$, de neutre $e$, alors $G$ a un élément d'ordre $p$ (théorème de Cauchy).`, indice: r`On fait agir $\mathbb{Z}/p\mathbb{Z}$ sur un ensemble bien choisi, puis on compte modulo $p$.`, retenir: r`L'équation aux classes d'un groupe d'ordre $p$ : le nombre de points fixes est congru au cardinal de l'ensemble.`,
etapes: [r`Soit $X$ l'ensemble des $p$-uplets d'éléments de $G$ dont le produit est $e$. On choisit librement les $p - 1$ premiers, donc $|X| = |G|^{p-1}$.`, r`Le groupe $\mathbb{Z}/p\mathbb{Z}$ agit sur $X$ par permutation circulaire.`, r`Les orbites de cette action ont $1$ ou $p$ éléments : le nombre $N$ de points fixes vérifie $N \equiv |X| \equiv 0 \pmod p$.`, r`Ces points fixes sont les $p$-uplets constants $(x, \dots, x)$ avec $x^p = e$ : $N$ est donc le nombre de solutions de $x^p = e$.`, r`Comme $x = e$ est solution, ce nombre est au moins $p \geq 2$ : il existe $x \neq e$ tel que $x^p = e$.`] },
{ l: [2, 3, 4], sujet: r`Développement (programme de l'externe) : toute matrice $A \in GL_n(\mathbb{R})$ s'écrit $A = OH$, avec $O$ orthogonale et $H$ symétrique définie positive (existence).`, indice: r`Si $A = OH$, que vaut $A^{\mathsf T}A$ ? Cela dit par où commencer.`, retenir: r`On trouve $H$ en premier, comme racine carrée de $A^{\mathsf T}A$ ; $O$ est alors imposée.`,
etapes: [r`La matrice $S = A^{\mathsf T}A$ est symétrique définie positive, car $A$ est inversible.`, r`On la diagonalise dans une base orthonormée : $S = PDP^{\mathsf T}$, avec $P$ orthogonale et $D$ diagonale à coefficients strictement positifs.`, r`On remplace chaque coefficient de cette matrice $D$ par sa racine carrée pour obtenir $\Delta$, et on pose $H = P\Delta P^{\mathsf T}$ : alors $H^2 = S$.`, r`La matrice $H$ ainsi construite est symétrique définie positive, donc inversible : on pose $O = AH^{-1}$.`, r`On vérifie que $O^{\mathsf T}O = H^{-1}SH^{-1} = I_n$ : $O$ est orthogonale, et $A = OH$.`] },
{ l: [4], sujet: r`Développement : toute fonction $f$ continue sur $[0 ; 1]$ est limite uniforme de polynômes (théorème de Weierstrass, par les polynômes de Bernstein).`, indice: r`Le polynôme s'écrit comme une espérance ; on découpe ensuite selon l'écart entre $\frac{S_n}{n}$ et $x$.`, retenir: r`La majoration finale ne dépend pas de $x$ : c'est ce qui rend la convergence uniforme.`,
etapes: [r`Pour $x \in [0 ; 1]$, soit $S_n$ de loi $\mathcal{B}(n, x)$. On pose $B_n(x) = \mathbb{E}\left(f\left(\frac{S_n}{n}\right)\right)$, qui est un polynôme en $x$.`, r`On a $|B_n(x) - f(x)| \leq \mathbb{E}\left|f\left(\frac{S_n}{n}\right) - f(x)\right|$. Soit $\varepsilon > 0$, et $\eta > 0$ donné par la continuité uniforme de $f$.`, r`On découpe cette espérance selon que $\left|\frac{S_n}{n} - x\right|$ dépasse ou non $\eta$ : elle est majorée par $\varepsilon + 2\|f\|_\infty\,\mathbb{P}\left(\left|\frac{S_n}{n} - x\right| > \eta\right)$.`, r`L'inégalité de Bienaymé-Tchebychev majore cette dernière probabilité par $\frac{1}{4n\eta^2}$, indépendant de $x$.`, r`Pour $n$ assez grand, on obtient $|B_n(x) - f(x)| \leq 2\varepsilon$ pour tout $x \in [0 ; 1]$.`] },
{ l: [3, 4], sujet: r`Développement : un sous-groupe fini $G$, d'ordre $n$, du groupe multiplicatif d'un corps $K$ est cyclique.`, indice: r`On compte les éléments d'ordre $d$, pour chaque diviseur $d$ de $n$.`, retenir: r`Deux décomptes de $n$ se comparent terme à terme : $\sum_{d \mid n}\psi(d) = \sum_{d \mid n}\varphi(d)$.`,
etapes: [r`Soit $d$ un diviseur de $n$. On suppose que $G$ contient un élément $x$ d'ordre $d$.`, r`Les $d$ puissances de cet élément $x$ sont des racines de $X^d - 1$, qui en a au plus $d$ dans $K$ : ce sont donc toutes ses racines.`, r`Tout élément d'ordre $d$ de $G$ est ainsi une puissance de $x$ : il y en a exactement $\varphi(d)$.`, r`Par conséquent, le nombre $\psi(d)$ d'éléments d'ordre $d$ de $G$ vaut $0$ ou $\varphi(d)$, pour chaque diviseur $d$ de $n$.`, r`Or $\sum_{d \mid n}\psi(d) = n = \sum_{d \mid n}\varphi(d)$ : aucun $\psi(d)$ n'est nul. Donc $\psi(n) \neq 0$, et $G$ est cyclique.`] },
{ l: [2, 3], sujet: r`Développement : si $f$ est continue par morceaux sur $[a ; b]$, alors $\displaystyle\int_a^b f(t)e^{ixt}\,\mathrm{d}t \to 0$ quand $x \to +\infty$ (lemme de Riemann-Lebesgue).`, indice: r`On commence par les fonctions en escalier, qui approchent toutes les autres.`, retenir: r`Schéma à retenir : un cas simple par le calcul, puis l'approximation, puis l'inégalité triangulaire.`,
etapes: [r`On traite d'abord les fonctions en escalier : sur un intervalle où la fonction est constante, une primitive montre que l'intégrale est majorée par une constante divisée par $x$.`, r`Soit maintenant $f$ continue par morceaux et $\varepsilon > 0$ : il existe une telle fonction en escalier $g$ vérifiant $\int_a^b|f - g| \leq \varepsilon$.`, r`On écrit $f = (f - g) + g$, d'où $\left|\int_a^b f(t)e^{ixt}\,\mathrm{d}t\right| \leq \varepsilon + \left|\int_a^b g(t)e^{ixt}\,\mathrm{d}t\right|$.`, r`Le dernier terme de cette majoration tend vers $0$ quand $x \to +\infty$ : le tout est inférieur à $2\varepsilon$ pour $x$ assez grand.`] }
];
return ordonner(id, t, 'Étapes d\'un développement', B.filter((x) => x.l.includes(t)));
},
commutant() {
const vp = U.pickDistinct([-3, -2, -1, 0, 1, 2, 3, 4, 5], 3);
if (t === 3) {
const m = cherche(() => [R(1, 5), R(1, 4), R(0, 3)], (x) => sum(x) >= 4 && sum(x) <= 9).filter((x) => x), n = sum(m), v = sum(m.map((x) => x * x));
return saisie(id, t, {
titre: 'Dimension d\'un commutant', skill: 'Étudier les matrices qui commutent avec une matrice donnée', entier: true, v,
enonce: `$A \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ est diagonalisable, de polynôme caractéristique $${m.map((x, i) => { const f = vp[i] === 0 ? 'X' : `(X ${vp[i] < 0 ? `+ ${-vp[i]}` : `- ${vp[i]}`})`; return x === 1 ? f : `${f}^{${x}}`; }).join('')}$. Quelle est la dimension du commutant $\\{M \\in \\mathcal{M}_{${n}}(\\mathbb{R}) : AM = MA\\}$ ?`,
fautes: [[n, r`C'est la dimension de l'espace des polynômes en $A$ seulement si $A$ a des valeurs propres toutes distinctes : ici, le commutant est plus gros.`], [m.length, r`C'est la dimension de l'espace des polynômes en $A$ ; d'autres matrices commutent avec $A$.`], [n * n, r`Toutes les matrices ne commutent avec $A$ que si $A$ est une homothétie.`], [m.reduce((x, y) => x * y), r`Une matrice du commutant est diagonale par blocs : les dimensions des blocs s'ajoutent.`]],
h1: r`Une matrice qui commute avec $A$ laisse stables les sous-espaces propres de $A$. Et réciproquement ?`, h2: r`Dans une base de vecteurs propres, elle est diagonale par blocs, avec un bloc quelconque par valeur propre.`,
sol: `$M$ commute avec $A$ si et seulement si elle laisse stable chaque sous-espace propre. Elle est donc formée de blocs quelconques de tailles $${m.join('$, $')}$, et la dimension est $${m.map((x) => `${x}^2`).join(' + ')} = ${v}$.`
});
}
const J = cherche(() => [0, 1].slice(0, R(1, 2)).map(() => [...Array(R(1, 3))].map(() => R(1, 4)).sort((x, y) => y - x)), (x) => sum(x.map(sum)) >= 4 && sum(x.map(sum)) <= 8 && x.some((y) => y.length > 1));
const n = sum(J.map(sum)), dimJ = (l) => sum(l.map((x) => sum(l.map((y) => Math.min(x, y))))), v = sum(J.map(dimJ));
return saisie(id, t, {
titre: 'Commutant et blocs de Jordan', skill: 'Étudier les matrices qui commutent avec une matrice donnée', entier: true, v,
enonce: `$A \\in \\mathcal{M}_{${n}}(\\mathbb{C})$ a pour réduite de Jordan une matrice formée des blocs suivants :\n${J.map((l, i) => `• valeur propre $${vp[i]}$ : ${l.length > 1 ? `$${l.length}$ blocs, de tailles $${l.join('$, $')}$` : `un bloc de taille $${l[0]}$`}`).join(' ;\n')}.\n\nQuelle est la dimension du commutant $\\{M \\in \\mathcal{M}_{${n}}(\\mathbb{C}) : AM = MA\\}$ ?`,
fautes: [[n, r`C'est le minimum possible, atteint quand il y a un seul bloc par valeur propre.`], [sum(J.map((l) => sum(l) ** 2)), r`Ce serait la réponse si $A$ était diagonalisable : ici, les blocs de taille supérieure à $1$ réduisent le commutant.`], [sum(J.map((l) => sum(l.map((x) => x * x)))), r`Un bloc de Jordan de taille $k$ ne commute qu'avec un espace de dimension $k$. Et n'oubliez pas les blocs hors de la diagonale.`], [sum(J.map((l) => l.length)), r`C'est la somme des dimensions des sous-espaces propres.`]],
h1: r`Entre deux valeurs propres différentes, les blocs de $M$ sont nuls. On traite donc chaque valeur propre à part.`, h2: r`Entre deux blocs de tailles $p$ et $q$ de même valeur propre, les blocs possibles de $M$ forment un espace de dimension $\min(p, q)$, y compris pour un bloc avec lui-même.`,
sol: `Pour une valeur propre dont les blocs ont pour tailles $n_1, \\dots, n_r$, la contribution est $\\sum_{i, j}\\min(n_i, n_j)$. ${J.map((l, i) => `Pour $${vp[i]}$ : $${dimJ(l)}$.`).join(' ')} La dimension est $${v}$.`
});
},
modes() {
const A = [[1, 2], [1, 1], [3, 2], [2, 1], [5, 2], [3, 1], [4, 1]], B0 = [[1, 4], [1, 3], [1, 2], [3, 4], [1, 1], [3, 2], [2, 1]];
const lie = t === 4 && Math.random() < 0.5;
const [a, b] = cherche(() => [Q(...pick(A)), Q(...pick(B0))], ([x, y]) => (lie || val(x) > 1 || val(x) > val(y)) && !(val(x) > 1 && val(x) > 2 * val(y) && Math.random() < 0.7));
const va = val(a), vb = val(b), p = (x) => (x.txt === '1' ? 'n' : `n^{${x.txt}}`), moins = (x, y) => { const d = sub(x, y); return d.n === 0 ? '1' : d.txt === '1' ? 'n' : `n^{${d.txt}}`; };
const inv = `\\frac{1}{${p(a)}}`;
const props = [
{ t: r`$(X_n)$ converge presque sûrement vers $0$.`, v: lie || va > 1, p: lie ? r`Si $U > 0$, alors $U > \frac{1}{` + p(a) + r`}$ pour $n$ assez grand : $X_n$ s'annule à partir d'un certain rang.` : va > 1 ? r`La série des probabilités $\mathbb{P}(X_n \neq 0)$ converge : d'après le lemme de Borel-Cantelli, presque sûrement, $X_n$ s'annule à partir d'un certain rang.` : r`La série des probabilités $\mathbb{P}(X_n \neq 0)$ diverge et les variables sont indépendantes : presque sûrement, $X_n \geq 1$ pour une infinité de $n$.` },
{ t: r`$\mathbb{E}(|X_n|) \to 0$.`, v: va > vb, p: `$\\mathbb{E}(X_n) = ${moins(b, a)}$.` },
{ t: r`$\mathbb{E}(X_n^2) \to 0$.`, v: va > 2 * vb, p: `$\\mathbb{E}(X_n^2) = ${moins(Q(2 * b.n, b.d), a)}$.` },
{ t: r`La suite $(\operatorname{Var}(X_n))$ est bornée.`, v: va >= 2 * vb, p: `$\\operatorname{Var}(X_n) \\leq \\mathbb{E}(X_n^2) = ${moins(Q(2 * b.n, b.d), a)}$${va >= 2 * vb ? ', qui est bornée' : `, et $\\mathbb{E}(X_n)^2$ est négligeable devant $\\mathbb{E}(X_n^2)$ : la variance tend vers $+\\infty$`}.` }
];
return Object.assign(window.MathsGenerators._multiQuestion({
titre: 'Comparer des modes de convergence', competence: 'Distinguer les modes de convergence',
sujet: lie ? `Soit $U$ une variable de loi uniforme sur $]0 ; 1[$. Pour tout $n \\geq 1$, on pose $X_n = ${p(b)}$ si $U \\leq ${inv}$, et $X_n = 0$ sinon. Le jury fait remarquer que $(X_n)$ converge en probabilité vers $0$, puis demande ce que l'on peut dire de plus.`
: `Les variables $X_n$, pour $n \\geq 1$, sont **indépendantes**. $X_n$ vaut $${p(b)}$ avec la probabilité $${inv}$, et $0$ sinon. Le jury fait remarquer que $(X_n)$ converge en probabilité vers $0$, puis demande ce que l'on peut dire de plus.`,
propositions: props, indice: r`Calculez $\mathbb{E}(X_n)$ et $\mathbb{E}(X_n^2)$ comme puissances de $n$.`,
indice2: lie ? r`Pour la convergence presque sûre, fixez une valeur de $U$ et regardez $X_n$ quand $n$ grandit.` : r`Pour la convergence presque sûre, étudiez la série des probabilités $\mathbb{P}(X_n \neq 0)$ et utilisez l'indépendance.`
}), { chapterId: id, tier: t });
},
extension() {
const cub = Math.random() < 0.4, L = [2, 3, 5, 6, 7, 8, 10, 12, 15, 18, 20, 24, 27, 14, 21, 32, 45, 50];
const sf = (n) => { for (let p = 2; p * p <= n; p++) while (n % (p * p) === 0) n /= p * p; return n; };
const rang = (l) => { const E = new Set([1]); l.forEach((x) => { if (!E.has(sf(x))) [...E].forEach((y) => E.add(sf(x * y))); }); return Math.log2(E.size); };
const but = pick([1, 2, 3]);
const l = cherche(() => U.pickDistinct(L, cub ? R(1, 2) : R(2, 3)), (x) => cub || rang(x) === but);
const c = pick([2, 3, 5, 6, 7, 10]), d = 2 ** rang(l), v = d * (cub ? 3 : 1), gens = [...(cub ? [`\\sqrt[3]{${c}}`] : []), ...l.map((x) => `\\sqrt{${x}}`)].join(', ');
return saisie(id, t, {
titre: 'Degré d\'une extension de corps', skill: 'Calculer le degré d\'une extension', entier: true, v,
enonce: `Le jury demande : « Quel est le degré de l'extension $\\mathbb{Q}(${gens})$ sur $\\mathbb{Q}$ ? »`,
fautes: [[2 ** l.length * (cub ? 3 : 1), r`Chaque racine carrée double-t-elle vraiment le degré ? L'une peut déjà être dans le corps engendré par les autres.`], [2 * l.length + (cub ? 3 : 0), r`Les degrés se multiplient le long d'une tour d'extensions.`], [cub ? d : null, r`La racine cubique compte aussi : quel est le degré de son polynôme minimal ?`], [cub ? 2 * d : null, r`Le polynôme minimal d'une racine cubique non entière est de degré $3$.`], [l.length + (cub ? 1 : 0), r`C'est le nombre de générateurs, pas la dimension du corps comme espace vectoriel sur $\mathbb{Q}$.`]],
h1: r`Ajoutez les racines une à une, et utilisez la multiplicativité des degrés.`, h2: r`Simplifiez chaque racine carrée, puis cherchez si un produit de ces racines est rationnel : dans ce cas, l'une d'elles est déjà obtenue avec les autres.`,
sol: `Après simplification, les racines carrées sont, à un facteur entier près, ${l.map((x) => `$\\sqrt{${sf(x)}}$`).join(', ')} : elles engendrent une extension de degré $${d}$${d < 2 ** l.length ? ', car certaines s\'obtiennent à partir des autres' : ''}.${cub ? ` La racine cubique a un polynôme minimal de degré $3$. Comme $3$ et $${d}$ sont premiers entre eux, le degré total est leur produit.` : ''} Le degré est $${v}$.`
});
},
quotient() {
const [a, b, c, d] = cherche(() => { const g = pick([1, 2, 2, 3, 3, 4]); return [g * R(1, 4), g * R(-4, 4), g * R(-4, 4), g * R(1, 5)]; }, ([x, y, z, w]) => { const D = Math.abs(x * w - y * z); return D > 3 && D < 90 && !(y === 0 && z === 0); });
const D = Math.abs(a * d - b * c), g = [a, b, c, d].reduce((x, y) => U.gcd(x, y), 0), v = D / g;
return saisie(id, t, {
titre: 'Exposant d\'un groupe quotient', skill: 'Décrire un quotient de groupes abéliens', entier: true, v,
enonce: `Soit $H$ le sous-groupe de $\\mathbb{Z}^2$ engendré par $(${a}, ${b})$ et $(${c}, ${d})$. Le jury demande : « Quel est le plus petit entier $m \\geq 1$ tel que $mx = 0$ pour tout élément $x$ du groupe quotient $\\mathbb{Z}^2/H$ ? »`,
fautes: [[D, r`C'est l'ordre du groupe quotient : il n'est égal à son exposant que si le quotient est cyclique.`], [g, r`C'est le premier facteur invariant. L'exposant est le plus grand, un multiple de celui-ci.`], [a * d + b * c, r`Vérifiez le calcul du déterminant.`]],
h1: r`L'ordre du quotient est la valeur absolue d'un déterminant. Le quotient est-il cyclique ?`, h2: r`Calculez le PGCD des quatre coordonnées : c'est le premier facteur invariant. Le produit des deux facteurs invariants est l'ordre du quotient.`,
sol: `Le déterminant des deux générateurs vaut $${a * d - b * c}$ : le quotient a $${D}$ éléments. Le PGCD des coordonnées est $${g}$. Donc $\\mathbb{Z}^2/H \\simeq ${g === 1 ? '' : `\\mathbb{Z}/${g}\\mathbb{Z} \\times `}\\mathbb{Z}/${v}\\mathbb{Z}$, d'exposant $${v}$.`
});
}
};
const byTier = {
1: ['ordreMax', 'dimension', 'rayon', 'congruences', 'contreExemple'],
2: ['dimension', 'rayon', 'oscillante', 'congruences', 'contreExemple', 'ordreDev'],
3: ['oscillante', 'contreExemple', 'ordreDev', 'commutant', 'modes', 'extension'],
4: ['contreExemple', 'ordreDev', 'commutant', 'modes', 'quotient']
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
'agreg-27': []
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-27"] = "a050aa";
