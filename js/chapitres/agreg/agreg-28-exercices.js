// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const melange = (arr) => U.shuffleArray(arr);
const sum = (l) => l.reduce((x, y) => x + y, 0);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
function Q(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n = n / g + 0; d /= g;
return { n, d, tex: d === 1 ? String(n) : r`${n < 0 ? '-' : ''}\frac{${Math.abs(n)}}{${d}}`, txt: d === 1 ? String(n) : `${n}/${d}` };
}
const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const sub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
const mul = (x, y) => Q(x.n * y.n, x.d * y.d);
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
const nb = (n) => (n < 0 ? '-' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, () => (Math.abs(n) >= 10000 ? '\\,' : ''));
const ech = (x) => (x.d === 1 ? nb(x.n) : r`\frac{${nb(x.n)}}{${x.d}}`);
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
const DEDICATED = {
'agreg-28'(t, id) {
const ordre = (a, m) => { let k = 1; for (let x = a % m; x !== 1; x = (x * a) % m) k++; return k; };
const premiers = [2, 3, 5, 7, 11, 13];
const fam = {
cycles() {
const l = cherche(() => [R(2, 12), R(2, 12), R(2, 10)], (x) => new Set(x).size === 3), k = R(2, 12), n = sum(l), v = sum(l.map((x) => U.gcd(x, k)));
return saisie(id, t, {
titre: 'Cycles d\'une puissance de permutation', skill: 'Calculer dans le groupe symétrique', entier: true, v,
enonce: `Dans $\\mathfrak{S}_{${n}}$, $\\sigma$ est le produit de trois cycles à supports disjoints, de longueurs $${l.join('$, $')}$. Combien d'orbites la permutation $\\sigma^{${k}}$ a-t-elle dans $\\{1 ; \\dots ; ${n}\\}$ ? Un point fixe compte pour une orbite.`,
fautes: [[3, r`Une puissance d'un cycle n'est pas toujours un cycle : regardez le carré d'un cycle de longueur $4$.`], [3 * k, r`Un cycle de longueur $\ell$ ne se casse en $k$ morceaux que si $k$ divise $\ell$.`], [sum(l.map((x) => x / U.gcd(x, k))), r`Vous avez additionné les longueurs des nouveaux cycles, et non leur nombre.`]],
h1: r`Traitez chaque cycle à part : que devient un cycle de longueur $\ell$ quand on l'élève à la puissance $k$ ?`, h2: r`Il se casse en $\operatorname{pgcd}(\ell ; k)$ cycles de même longueur.`,
sol: `Un cycle de longueur $\\ell$, élevé à la puissance $${k}$, donne $\\operatorname{pgcd}(\\ell ; ${k})$ orbites. Le total est $${l.map((x) => U.gcd(x, k)).join(' + ')} = ${v}$.`
});
},
sommePgcd() {
const g = R(2, 9), [m, fac] = cherche(() => { const p = U.pickDistinct(premiers, R(2, 3)), f = p.map((x) => x ** (x < 4 ? R(1, 2) : 1)); return [f.reduce((x, y) => x * y, 1), f]; }, ([x]) => x <= 420 && !(g === 6 && x === 70));
const div = [...Array(m).keys()].map((x) => x + 1).filter((x) => m % x === 0 && U.gcd(x, m / x) === 1 && x * x <= m), x = Math.max(...div), y = m / x, v = g * (x + y);
return saisie(id, t, {
titre: 'PGCD et PPCM imposés : plus petite somme', skill: 'Utiliser PGCD et PPCM', entier: true, v,
enonce: `Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $${g}$ et pour PPCM $${nb(g * m)}$. Quelle est la plus petite valeur possible de $a + b$ ?`,
fautes: [[g + g * m, r`Ce couple convient, mais il donne la plus grande somme.`], [x + y, r`Avez-vous remultiplié par le PGCD ?`], [g * g * m, r`C'est le produit $ab$ : on demande la somme.`]],
h1: r`Écrivez $a = da'$ et $b = db'$, où $d$ est le PGCD. Que vaut $a'b'$, et que sait-on de $a'$ et $b'$ ?`, h2: `On a $a'b' = ${m}$, avec $a'$ et $b'$ premiers entre eux. Chaque facteur $${fac.join('$, $')}$ va donc entièrement dans $a'$ ou dans $b'$.`,
sol: `On écrit $a = ${g}a'$ et $b = ${g}b'$, avec $a'$ et $b'$ premiers entre eux et $a'b' = ${m}$. À produit fixé, la somme est la plus petite quand les facteurs sont les plus proches : $a' = ${x}$ et $b' = ${y}$. La somme vaut $${g} \\times ${x + y} = ${nb(v)}$.`
});
},
rang() {
const n = R(5, 9), k = R(2, 3), c = R(2, 5);
const [f, v, why, fx] = pick([
() => [`(i + j)^{${k}}`, k + 1, `Par la formule du binôme, la matrice est une somme de $${k + 1}$ matrices de rang $1$, de coefficients $\\binom{${k}}{s}i^sj^{${k}-s}$. Les vecteurs $(i^s)$, pour $0 \\leq s \\leq ${k}$, forment une famille libre (Vandermonde).`, [k, n]],
() => [`${c}ij`, 1, r`Les colonnes sont toutes proportionnelles à la colonne $(i)$.`, [n, 2]],
() => [`i^2 + ${c}j`, 2, `La matrice est la somme de deux matrices de rang $1$, et ses colonnes $(i^2 + ${c}j)$ engendrent le plan formé par $(i^2)$ et $(1)$.`, [1, n]],
() => [r`\min(i, j)`, n, r`En retranchant à chaque ligne la précédente, on obtient une matrice triangulaire supérieure dont tous les coefficients non nuls valent $1$.`, [1, n - 1]],
() => [`${c}^{i + j}`, 1, `Le coefficient s'écrit $${c}^i \\times ${c}^j$ : les colonnes sont proportionnelles.`, [n, 2]],
() => [r`|i - j|`, n, r`Les différences de deux lignes consécutives n'ont que des coefficients $1$ et $-1$ ; en recommençant, on obtient une matrice triangulaire à diagonale non nulle, à une permutation des lignes près.`, [n - 1, 2]],
() => [`ij + ${c}`, 2, r`La matrice est la somme de deux matrices de rang $1$ ; ses colonnes sont dans le plan engendré par $(i)$ et $(1)$, et deux d'entre elles ne sont pas proportionnelles.`, [1, n]],
() => [`(i - j)^2`, 3, r`On développe $i^2 - 2ij + j^2$ : l'espace des colonnes est engendré par $(i^2)$, $(i)$ et $(1)$, qui sont indépendants.`, [2, 1, n]]
])();
return saisie(id, t, {
titre: 'Rang d\'une matrice définie par une formule', skill: 'Calculer un rang', entier: true, v,
enonce: `Quel est le rang de la matrice $A = \\left(${f}\\right)_{1 \\leq i, j \\leq ${n}}$ ?`,
fautes: fx.map((x) => [x, r`Écrivez la matrice de taille $3$ ou $4$ : quelles relations voyez-vous entre ses colonnes ?`]),
h1: r`Essayez d'écrire le coefficient comme une somme de produits (fonction de $i$) $\times$ (fonction de $j$).`, h2: r`Chaque produit de ce type donne une matrice de rang $1$. Sinon, retranchez à chaque ligne la précédente.`, sol: `${why} Le rang est $${v}$.`
});
},
telescopique() {
const [a, d, c] = cherche(() => [R(0, 3), R(1, 4), R(1, 6)], ([x, y, z]) => !(x === 0 && y === 3 && z === 1));
const T = [...Array(d).keys()].map((i) => Q(1, a + 1 + i)), S = T.reduce(add), v = mul(Q(c, d), S), g = (k) => (k === 0 ? 'n' : `(n + ${k})`);
return saisie(id, t, {
titre: 'Somme télescopique', skill: 'Calculer la somme d\'une série', v,
enonce: `Calculez $\\displaystyle\\sum_{n=1}^{+\\infty}\\frac{${c}}{${g(a)}${g(a + d)}}$.`,
fautes: [[mul(Q(c), S), r`Vérifiez la décomposition en éléments simples en remettant tout au même dénominateur : il manque peut-être un facteur.`], [d > 1 ? mul(Q(c, d), T[0]) : null, r`Écrivez les premiers termes de la somme partielle : combien ne sont pas compensés ?`], [mul(Q(c, d), add(S, Q(1, a || 1))), r`La somme commence à $n = 1$ : quel est le premier dénominateur ?`]],
h1: r`Décomposez la fraction en éléments simples.`, h2: `Écrivez $\\frac{${c}}{${g(a)}${g(a + d)}}$ comme un multiple de $\\frac{1}{${a ? `n + ${a}` : 'n'}} - \\frac{1}{n + ${a + d}}$, puis repérez les termes qui ne se compensent pas.`,
sol: `On a $\\frac{${c}}{${g(a)}${g(a + d)}} = ${c === d ? '' : Q(c, d).tex}\\left(\\frac{1}{${a ? `n + ${a}` : 'n'}} - \\frac{1}{n + ${a + d}}\\right)$. Dans la somme partielle, il reste, à la limite, ${d === 1 ? 'le premier terme' : `les $${d}$ premiers termes`} : $${c === d && d === 1 ? '' : `${c === d ? '' : `${Q(c, d).tex} \\times `}${d === 1 ? T[0].tex : `\\left(${T.map((x) => x.tex).join(' + ')}\\right)`} = `}${v.tex}$.`
});
},
carres() {
const w = t === 1 ? [1, 1, 1] : cherche(() => [R(1, 4), R(1, 4), R(1, 3)], (x) => new Set(x).size > 1);
const P = cherche(() => [0, 1, 2].map(() => [R(-4, 6), R(-4, 6)]), ([A, B, C]) => (B[0] - A[0]) * (C[1] - A[1]) !== (B[1] - A[1]) * (C[0] - A[0]) && (t !== 1 || ((A[0] + B[0] + C[0]) % 3 === 0 && A[0] + B[0] + C[0] !== 0)));
const W = sum(w), sx = sum(P.map((p, i) => w[i] * p[0])), sy = sum(P.map((p, i) => w[i] * p[1])), K = sum(P.map((p, i) => w[i] * (p[0] ** 2 + p[1] ** 2)));
const v = Q(K * W - sx * sx - sy * sy, W), T = ['A', 'B', 'C'].map((x, i) => `${w[i] === 1 ? '' : w[i]}M${x}^2`).join(' + ');
return saisie(id, t, {
titre: 'Minimum d\'une somme de carrés de distances', skill: 'Utiliser un barycentre', v,
enonce: `Dans un repère orthonormé, on donne ${['A', 'B', 'C'].map((x, i) => `$${x}(${P[i].join(' ; ')})$`).join(', ')}. Quelle est la plus petite valeur de $${T}$ quand $M$ parcourt le plan ?`,
fautes: [[K, r`C'est la valeur à l'origine du repère : le minimum est atteint en un autre point.`], [new Set(w).size === 1 ? sum([[0, 1], [1, 2], [2, 0]].map(([i, j]) => (P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2)) : null, r`C'est la somme des carrés des trois côtés du triangle, et non des distances au point cherché.`], [new Set(w).size > 1 ? Q(3 * K - sum(P.map((p) => p[0])) ** 2 - sum(P.map((p) => p[1])) ** 2, 3) : null, r`Le minimum est atteint au barycentre affecté des coefficients de l'énoncé, pas à l'isobarycentre.`]],
h1: r`En quel point cette somme est-elle minimale ? Développez en introduisant ce point (formule de Leibniz).`, h2: `Le barycentre $G$ de $(A, ${w[0]})$, $(B, ${w[1]})$ et $(C, ${w[2]})$ a pour coordonnées $\\left(${Q(sx, W).tex} ; ${Q(sy, W).tex}\\right)$.`,
sol: `Soit $G$ le barycentre de $(A, ${w[0]})$, $(B, ${w[1]})$, $(C, ${w[2]})$ : $G\\left(${Q(sx, W).tex} ; ${Q(sy, W).tex}\\right)$. Pour tout point $M$, la somme vaut $${W}MG^2$ plus sa valeur en $G$ : elle est minimale en $G$, où elle vaut $${v.tex}$.`
});
},
independance() {
const [a, b] = cherche(() => [Q(R(1, 5), R(2, 6)), Q(R(1, 5), R(2, 6))], ([x, y]) => val(x) < 1 && val(y) < 1 && x.txt !== y.txt), un = Q(1);
const inter = mul(a, b), U1 = sub(add(a, b), inter), X = sub(U1, inter);
const [e, v, why, fx] = pick([
() => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(A \\cup B) = ${U1.tex}$. Calculez $\\mathbb{P}(B)$.`, b, `On a $\\mathbb{P}(A \\cup B) = \\mathbb{P}(A) + \\mathbb{P}(B) - \\mathbb{P}(A)\\,\\mathbb{P}(B)$. Donc $\\mathbb{P}(B) = \\frac{\\mathbb{P}(A \\cup B) - \\mathbb{P}(A)}{1 - \\mathbb{P}(A)}$.`, [[sub(U1, a), r`Ce serait vrai pour des événements incompatibles. Ici, l'intersection n'est pas vide.`], [Q(U1.n * a.d, U1.d * a.n), r`Ce quotient n'a pas de sens ici : c'est l'intersection, et non la réunion, qui est un produit.`]]],
() => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(B) = ${b.tex}$. Quelle est la probabilité qu'**un seul** des deux événements se réalise ?`, X, `C'est $\\mathbb{P}(A)(1 - \\mathbb{P}(B)) + \\mathbb{P}(B)(1 - \\mathbb{P}(A))$.`, [[U1, r`C'est la probabilité qu'au moins un des deux se réalise.`], [add(a, b), r`L'intersection est comptée deux fois dans cette somme, alors qu'il ne faut pas la compter.`], [inter, r`C'est la probabilité que les deux se réalisent.`]]],
() => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(\\overline{A} \\cap \\overline{B}) = ${sub(un, U1).tex}$. Calculez $\\mathbb{P}(B)$.`, b, `Les contraires de $A$ et $B$ sont aussi indépendants : $\\mathbb{P}(\\overline{A} \\cap \\overline{B}) = (1 - \\mathbb{P}(A))(1 - \\mathbb{P}(B))$.`, [[sub(un, b), r`On demande $\mathbb{P}(B)$ : à quel événement correspond le nombre que vous avez trouvé ?`], [Q(sub(un, U1).n * a.d, sub(un, U1).d * a.n), r`Le produit porte sur les contraires : quelle est la probabilité du contraire de $A$ ?`]]],
() => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(B) = ${b.tex}$. Sachant qu'au moins un des deux événements se réalise, quelle est la probabilité que $A$ se réalise ?`, Q(a.n * U1.d, a.d * U1.n), `L'événement $A$ est inclus dans $A \\cup B$ : la probabilité conditionnelle est $\\frac{\\mathbb{P}(A)}{\\mathbb{P}(A \\cup B)}$, avec $\\mathbb{P}(A \\cup B) = ${U1.tex}$.`, [[a, r`L'information donnée change la probabilité de $A$.`], [Q(a.n * add(a, b).d, a.d * add(a, b).n), r`La probabilité de la réunion n'est pas la somme : les deux événements peuvent se réaliser ensemble.`]]]
])();
return saisie(id, t, { titre: 'Probabilité retrouvée par indépendance', skill: 'Utiliser l\'indépendance', v, fautes: fx, enonce: `Deux événements $A$ et $B$ sont **indépendants**. On donne ${e}`,
h1: r`Écrivez la formule de l'événement cité, puis remplacez $\mathbb{P}(A \cap B)$ par un produit.`, h2: r`Les contraires de deux événements indépendants sont aussi indépendants.`, sol: `${why} On obtient $${v.tex}$.` });
},
melange() {
const [n, dehors] = cherche(() => [2 * R(4, 30), Math.random() < 0.5], ([x, y]) => !(x === 32 && y)), m = dehors ? n - 1 : n + 1, v = ordre(2, m);
return saisie(id, t, {
titre: 'Mélanges parfaits répétés', skill: 'Calculer l\'ordre d\'une permutation', entier: true, v,
enonce: dehors ? `On coupe un paquet de $${n}$ cartes en deux moitiés et on les intercale exactement, la carte du dessus **restant au-dessus**. Au bout de combien de mélanges identiques, au minimum, le paquet retrouve-t-il son ordre initial ?`
: `On coupe un paquet de $${n}$ cartes en deux moitiés et on les intercale exactement, la carte du dessus passant **en deuxième position**. Au bout de combien de mélanges identiques, au minimum, le paquet retrouve-t-il son ordre initial ?`,
fautes: [[ordre(2, dehors ? n + 1 : n - 1), r`Regardez où va la carte du dessus : le module n'est pas le même dans les deux façons d'intercaler.`], [n, r`Le nombre de cartes ne donne pas directement la réponse : suivez la position d'une carte.`], [n / 2, r`Suivez la position d'une carte au fil des mélanges : elle est multipliée par $2$ modulo un entier à trouver.`]],
h1: dehors ? `Numérotez les positions de $0$ à $${n - 1}$, du dessus vers le dessous. Où va la carte en position $i$ ?` : `Numérotez les positions de $1$ à $${n}$, du dessus vers le dessous. Où va la carte en position $i$ ?`,
h2: `La position est multipliée par $2$ modulo $${m}$. Cherchez l'ordre de $2$ modulo $${m}$.`,
sol: `La position $i$, comptée à partir de $${dehors ? 0 : 1}$, devient $2i$ modulo $${m}$${dehors ? ' (la dernière carte ne bouge pas)' : ''}. Le paquet retrouve son ordre après $k$ mélanges si et seulement si $2^k \\equiv 1 \\pmod{${m}}$. Le plus petit $k$ qui convient est $${v}$.`
});
},
jetons() {
const [a, b] = cherche(() => [R(3, 13), R(4, 17)], ([x, y]) => x < y && U.gcd(x, y) === 1 && !(x === 8 && y === 13)), max = Math.random() < 0.5;
const F = a * b - a - b, N = ((a - 1) * (b - 1)) / 2;
return saisie(id, t, {
titre: 'Montants impossibles avec deux jetons', skill: 'Résoudre une équation diophantienne', entier: true, v: max ? F : N,
enonce: `Un distributeur ne contient que des jetons de valeurs $${a}$ et $${b}$, en grand nombre. ${max ? 'Quel est le plus grand montant entier qu\'il ne peut pas rendre ?' : 'Combien de montants entiers strictement positifs ne peut-il pas rendre ?'}`,
fautes: [[max ? a * b : null, r`Ce montant est possible : avec des jetons d'une seule valeur.`], [max ? N : F, max ? r`C'est le nombre de montants impossibles : on demande le plus grand.` : r`C'est le plus grand montant impossible : on demande combien il y en a.`], [max ? a * b - 1 : null, r`Ce montant est possible : cherchez une écriture avec les deux valeurs.`], [F + 1, r`À partir de ce montant, tout est possible. Relisez la question.`]],
h1: `Pour chaque nombre de jetons de valeur $${b}$, regardez le reste du montant dans la division par $${a}$.`, h2: `Pour chaque reste modulo $${a}$, le plus petit montant possible est un multiple de $${b}$ : lequel ?`,
sol: `Les plus petits montants possibles, pour chaque reste modulo $${a}$, sont $0, ${b}, ${2 * b}${a > 4 ? ', \\dots' : ''}${a > 3 ? `, ${(a - 1) * b}` : ''}$. ${max ? `Le plus grand montant impossible est donc $${(a - 1) * b} - ${a} = ${F}$.` : `Le plus grand montant impossible est $${F}$. De plus, parmi $x$ et $${F} - x$, avec $0 \\leq x \\leq ${F}$, un seul est possible : la moitié des $${F + 1}$ montants de $0$ à $${F}$ est impossible, soit $${N}$.`}`
});
},
geometrique() {
const [p, q] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [3, 4], [-1, 2], [-1, 3]]), [a, b] = cherche(() => [R(0, 2), R(-3, 4)], ([x, y]) => x + Math.abs(y) > 1 && !(x === 1 && y === 0 && p === 1 && q === 3));
const s1 = Q(p * q, (q - p) ** 2), s2 = Q(p * q * (q + p), (q - p) ** 3), v = add(mul(Q(a), s2), mul(Q(b), s1));
const e = lin([[a, 'n^2'], [b, 'n']]), x = p < 0 ? `\\left(-\\frac{1}{${q}}\\right)` : `\\left(\\frac{${p}}{${q}}\\right)`;
return saisie(id, t, {
titre: 'Somme d\'une série dérivée', skill: 'Calculer la somme d\'une série entière', v,
enonce: `Calculez $\\displaystyle\\sum_{n=1}^{+\\infty}${a && b ? `(${e})` : e}${x}^n$.`,
fautes: [[add(mul(Q(a), Q(p * q, (q - p) ** 2)), mul(Q(b), Q(p, q - p))), r`La série de terme général $nx^n$ n'est pas la série géométrique : il faut dériver.`], [add(mul(Q(a), Q(2 * q ** 3, (q - p) ** 3)), mul(Q(b), Q(q * q, (q - p) ** 2))), r`Après avoir dérivé, multipliez par la bonne puissance de $x$ pour retrouver $x^n$.`]],
h1: r`Dérivez une ou deux fois l'égalité $\sum_{n \geq 0} x^n = \frac{1}{1 - x}$ sur $]-1 ; 1[$.`, h2: r`Pour $|x| < 1$ : $\sum nx^n = \frac{x}{(1 - x)^2}$ et $\sum n^2x^n = \frac{x(1 + x)}{(1 - x)^3}$.`,
sol: `Pour $|x| < 1$, $\\sum nx^n = \\frac{x}{(1 - x)^2}$ et $\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$. En $x = ${Q(p, q).tex}$, ces sommes valent $${s1.tex}$ et $${s2.tex}$. Le total est $${v.tex}$.`
});
},
relais() {
const [n, p, d, bon] = cherche(() => [R(2, 4), 1, R(3, 10), Math.random() < 0.6], ([x, , y, z]) => !(x === 2 && y === 4 && z)), u = Q(d - 2 * p, d), un = [...Array(n)].reduce((x) => mul(x, u), Q(1));
const v = mul(Q(1, 2), bon ? add(Q(1), un) : sub(Q(1), un)), sans = [...Array(n)].reduce((x) => mul(x, Q(d - 1, d)), Q(1));
return saisie(id, t, {
titre: 'Bit transmis par des relais', skill: 'Conditionner par étapes', v,
enonce: `Un bit traverse $${n}$ relais. Chacun l'inverse avec la probabilité $\\frac{1}{${d}}$, indépendamment des autres. Quelle est la probabilité que le bit reçu soit ${bon ? '**le même** que' : '**différent** de'} celui qui a été émis ?`,
fautes: [[bon ? sans : sub(Q(1), sans), r`Un nombre pair d'inversions redonne le bit de départ : l'avez-vous compté ?`], [mul(Q(1, 2), bon ? sub(Q(1), un) : add(Q(1), un)), r`Relisez la question : bit identique ou bit différent ?`], [Q(n, d), r`Les relais peuvent se tromper plusieurs fois : les probabilités d'erreur ne s'ajoutent pas simplement.`]],
h1: r`Notez $p_k$ la probabilité que le bit soit correct après $k$ relais, et cherchez une relation entre $p_{k+1}$ et $p_k$.`, h2: r`On trouve $p_{k+1} - \frac12 = (1 - 2p)\left(p_k - \frac12\right)$, où $p$ est la probabilité d'inversion.`,
sol: `La probabilité $p_k$ que le bit soit correct après $k$ relais vérifie $p_{k+1} - \\frac12 = ${u.tex}\\left(p_k - \\frac12\\right)$, avec $p_0 = 1$. Donc $p_{${n}} = \\frac12\\left(1 + \\left(${u.tex}\\right)^{${n}}\\right)$${bon ? '' : ', et l\'on prend le contraire'}. La probabilité demandée est $${v.tex}$.`
});
},
pas() {
const trap = Math.random() < 0.5, [K, L, k] = cherche(() => [R(1, 12), R(1, 3), R(2, 4)], ([x, y, z]) => !(x === 6 && y === 1 && !trap)), c = trap ? 12 : 24;
const N = (cc, kk, ll) => { let n = 1; while (kk * ll ** 3 * 10 ** k > cc * n * n) n++; return n; }, v = N(c, K, L);
return saisie(id, t, {
titre: 'Nombre de pas pour une précision donnée', skill: 'Utiliser une majoration d\'erreur', entier: true, v,
enonce: `On approche $\\displaystyle\\int_0^{${L}} f$ par la méthode des ${trap ? 'trapèzes' : 'points milieux'}, avec $n$ intervalles de même longueur. On sait que $|f''| \\leq ${K}$ sur $[0 ; ${L}]$, et que l'erreur est majorée par $\\frac{(b - a)^3}{${c}n^2}\\max|f''|$. Quel est le plus petit $n$ pour lequel cette majoration garantit une erreur d'au plus $10^{-${k}}$ ?`,
fautes: [[v - 1, r`Remplacez $n$ par votre valeur dans la majoration : la précision demandée est-elle garantie ?`], [N(36 - c, K, L), r`Vérifiez le dénominateur de la majoration donnée dans l'énoncé.`], [L > 1 ? N(c, K, 1) : null, r`La longueur de l'intervalle intervient aussi, à la puissance $3$.`]],
h1: r`Écrivez l'inéquation d'inconnue $n$, puis isolez $n^2$.`, h2: `On obtient $n^2 \\geq ${ech(Q(K * L ** 3 * 10 ** k, c))}$.`,
sol: `La condition s'écrit $\\frac{${L ** 3} \\times ${K}}{${c}n^2} \\leq 10^{-${k}}$, soit $n^2 \\geq ${ech(Q(K * L ** 3 * 10 ** k, c))}$. Comme $${v - 1}^2 = ${nb((v - 1) ** 2)}$ et $${v}^2 = ${nb(v * v)}$, le plus petit entier est $n = ${v}$.`
});
},
sphere() {
const max = Math.random() < 0.5;
if (t === 2 || Math.random() < 0.4) {
const n = R(3, 6), [a, b] = cherche(() => [R(-4, 6), R(-3, 4)], (x) => x[1] !== 0), l = [a - b, a + (n - 1) * b], v = max ? Math.max(...l) : Math.min(...l);
const e = lin([[a, `\\sum_{i=1}^{${n}} x_i^2`], [2 * b, r`\sum_{1 \leq i < j \leq ${n}} x_ix_j`]]);
return saisie(id, t, {
titre: 'Forme quadratique sur la sphère unité', skill: 'Utiliser le théorème spectral', entier: true, v,
enonce: `Quel est le ${max ? 'maximum' : 'minimum'}, sur la sphère unité de $\\mathbb{R}^{${n}}$, de $$q(x) = ${e}\\ ?$$`,
fautes: [[l.find((x) => x !== v), max ? r`C'est la plus petite valeur propre.` : r`C'est la plus grande valeur propre.`], [a, r`C'est la valeur sur un vecteur de la base canonique, qui n'est pas propre ici.`], [a + (n - 1) * 2 * b, r`Dans la matrice d'une forme quadratique, le coefficient de $x_ix_j$ est partagé en deux.`], [a - 2 * b, r`Dans la matrice d'une forme quadratique, le coefficient de $x_ix_j$ est partagé en deux.`]],
h1: r`Écrivez la matrice symétrique $S$ de $q$. Quel lien y a-t-il entre ses valeurs propres et les extremums cherchés ?`, h2: `On a $S = ${lin([[a - b, `I_{${n}}`], [b, 'J']])}$, où $J$ est la matrice dont tous les coefficients valent $1$, de valeurs propres $0$ et $${n}$.`,
sol: `La matrice de $q$ est $${lin([[a - b, `I_{${n}}`], [b, 'J']])}$, où $J$ n'a que des coefficients $1$. Ses valeurs propres sont $${a - b}$ et $${a - b} ${n * b < 0 ? '-' : '+'} ${Math.abs(n * b)} = ${a + (n - 1) * b}$. D'après le théorème spectral, $q(x)$ varie sur la sphère unité entre ces deux nombres. Le ${max ? 'maximum' : 'minimum'} est $${v}$.`
});
}
const [p, q, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), c = R(-4, 6), sg = pick([1, -1]), v = max ? c + h : c - h;
return saisie(id, t, {
titre: 'Forme quadratique sur la sphère unité', skill: 'Utiliser le théorème spectral', entier: true, v,
enonce: `Quel est le ${max ? 'maximum' : 'minimum'}, sur la sphère unité de $\\mathbb{R}^3$, de $$q(x, y, z) = ${c ? `${lin([[c, '(x^2 + y^2 + z^2)']])} ` : ''}${c ? '+ ' : ''}${2 * p}xy ${sg < 0 ? '-' : '+'} ${2 * q}yz\\ ?$$`,
fautes: [[max ? c - h : c + h, max ? r`C'est la plus petite valeur propre.` : r`C'est la plus grande valeur propre.`], [max ? c + 2 * h : c - 2 * h, r`Dans la matrice d'une forme quadratique, le coefficient de $xy$ est partagé en deux.`], [max ? c + p + q : c - p - q, r`Les deux produits ne peuvent pas être maximaux en même temps : cherchez les valeurs propres de la matrice.`], [c, r`C'est une valeur propre, mais ce n'est pas celle qui donne l'extremum demandé.`]],
h1: r`Écrivez la matrice symétrique de $q$, puis ses valeurs propres.`, h2: `Les valeurs propres sont $${c}$ et $${c === 0 ? '' : c} \\pm \\sqrt{${p}^2 + ${q}^2}$.`,
sol: `La matrice de $q$ est $${mat([[c, p, 0], [p, c, sg * q], [0, sg * q, c]])}$. Son polynôme caractéristique est $${c === 0 ? 'X' : `(X ${c < 0 ? `+ ${-c}` : `- ${c}`})`}\\left(${c === 0 ? 'X' : `(X ${c < 0 ? `+ ${-c}` : `- ${c}`})`}^2 - ${p * p + q * q}\\right)$ : ses valeurs propres sont $${c - h}$, $${c}$ et $${c + h}$. Sur la sphère unité, $q$ varie entre la plus petite et la plus grande. Le ${max ? 'maximum' : 'minimum'} est $${v}$.`
});
},
pgcdPoly() {
const s = pick([[-1, 1], [1, -1], [1, 1], [1, 1]]);
const deg = (a, b) => { const g = U.gcd(a, b), u = a / g, w = b / g; return s[0] < 0 && s[1] < 0 ? g : s[0] > 0 && s[1] > 0 ? (u % 2 && w % 2 ? g : 0) : (s[0] < 0 ? u : w) % 2 === 0 ? g : 0; };
const [a, b] = cherche(() => [R(4, 40), R(4, 40)], ([x, y]) => x !== y && U.gcd(x, y) > 1 && (deg(x, y) > 0 || Math.random() < (t === 4 ? 0.3 : 0.15))), v = deg(a, b), g = U.gcd(a, b), f = (n, e) => `X^{${n}} ${e > 0 ? '+' : '-'} 1`;
if (t === 4) {
return saisie(id, t, {
titre: 'Racines distinctes d\'un produit', skill: 'Compter des racines de l\'unité', entier: true, v: a + b - v,
enonce: `Combien de racines complexes **distinctes** le polynôme $(${f(a, s[0])})(${f(b, s[1])})$ a-t-il ?`,
fautes: [[a + b, r`C'est le degré du produit : les deux facteurs ont-ils une racine commune ?`], [a + b - g, r`Vous avez retiré le PGCD des deux exposants. Est-ce bien le nombre de racines communes ? Vérifiez sur $X + 1$ et $X^2 + 1$.`], [a + b - 2 * v, r`Une racine commune aux deux facteurs reste une racine du produit : combien de fois faut-il la compter ?`], [v || null, r`C'est le nombre de racines communes aux deux facteurs, et non celui des racines du produit.`]],
h1: r`Chaque facteur est à racines simples dans $\mathbb{C}$. Y a-t-il des racines comptées deux fois ? Si oui, combien ?`, h2: `Le PGCD de $${a}$ et $${b}$ est $${g}$. Si $z$ est une racine commune, une relation de Bézout donne $z^{${g}} = \\pm 1$. Testez les deux signes.`,
sol: `Les deux facteurs sont à racines simples : ils ont $${a}$ et $${b}$ racines. Une racine commune $z$ vérifie $z^{${g}} = \\pm 1$, par une relation de Bézout. On écrit $${a} = ${g} \\times ${a / g}$ et $${b} = ${g} \\times ${b / g}$. ${v ? `Le signe ${s[0] < 0 && s[1] < 0 ? '$+$' : '$-$'} convient, et lui seul : il y a $${g}$ racines communes, et $${a} + ${b} - ${g} = ${a + b - v}$ racines distinctes.` : `Aucun des deux signes ne donne à la fois les deux égalités : il n'y a pas de racine commune, et l'on compte $${a} + ${b} = ${a + b}$ racines distinctes.`}`
});
}
return saisie(id, t, {
titre: 'Degré d\'un PGCD de polynômes', skill: 'Calculer un PGCD de polynômes', entier: true, v,
enonce: `Quel est le degré du PGCD de $${f(a, s[0])}$ et de $${f(b, s[1])}$ dans $\\mathbb{Q}[X]$ ?`,
fautes: [[g, r`Une racine commune est une racine de l'unité, mais vérifiez avec un cas simple, $X + 1$ et $X^2 + 1$ : ont-ils une racine commune ?`], [0, r`Cherchez une racine complexe commune : un nombre $z$ de module $1$ dont vous connaissez deux puissances.`], [Math.min(a, b), r`Le plus petit des deux polynômes divise-t-il l'autre ?`], [2 * g, r`Comptez les racines communes : elles sont solutions d'une même équation $z^k = \pm 1$.`]],
h1: r`Ces polynômes sont à racines simples dans $\mathbb{C}$ : le degré cherché est le nombre de racines communes.`, h2: `Le PGCD de $${a}$ et $${b}$ est $${g}$. Si $z$ est une racine commune, une relation de Bézout donne $z^{${g}} = \\pm 1$. Testez les deux signes.`,
sol: `Une racine commune $z$ vérifie $z^{${g}} = \\pm 1$, par une relation de Bézout. On écrit $${a} = ${g} \\times ${a / g}$ et $${b} = ${g} \\times ${b / g}$. ${v ? `Le signe ${s[0] < 0 && s[1] < 0 ? '$+$' : '$-$'} convient, et lui seul : les racines communes sont les $${g}$ solutions de $z^{${g}} = ${s[0] < 0 && s[1] < 0 ? '' : '-'}1$.` : 'Aucun des deux signes ne donne à la fois les deux égalités : il n\'y a pas de racine commune, et le PGCD est constant.'} Le degré est $${v}$.`
});
},
explosion() {
const k = R(2, 4), c = R(1, 4), y0 = pick([Q(1), Q(2), Q(3), Q(1, 2), Q(1, 3), Q(2, 3), Q(3, 2)]), pu = (e) => Q(y0.n ** e, y0.d ** e), v = Q(pu(k - 1).d, (k - 1) * c * pu(k - 1).n);
return saisie(id, t, {
titre: 'Solution qui explose en temps fini', skill: 'Résoudre une équation différentielle à variables séparables', v,
enonce: `La solution maximale de $y' = ${c === 1 ? '' : c}y^{${k}}$, $y(0) = ${y0.tex}$, est définie sur un intervalle $]\\alpha ; T[$ avec $T$ réel. Calculez $T$.`,
fautes: [[Q(pu(k - 1).d, c * pu(k - 1).n), k > 2 ? `Vérifiez la primitive de $y^{-${k}}$ : un facteur apparaît.` : r`Reprenez la séparation des variables.`], [Q(pu(k).d, c * pu(k).n), r`Reprenez l'exposant de la primitive.`], [Q((k - 1) * c * pu(k - 1).n, pu(k - 1).d), r`Isolez $T$ : la durée diminue quand la condition initiale augmente.`]],
h1: r`La solution est strictement positive : séparez les variables.`, h2: `On intègre $\\frac{y'}{y^{${k}}} = ${c}$ : la fonction $y^{-${k - 1}}$ est affine. Quand s'annule-t-elle ?`,
sol: `La solution ne s'annule pas (unicité). En intégrant $y'y^{-${k}} = ${c}$, on obtient $y(x)^{-${k - 1}} = y(0)^{-${k - 1}} - ${(k - 1) * c === 1 ? '' : (k - 1) * c}x$. Le second membre s'annule en $T = ${(k - 1) * c === 1 ? '' : `\\frac{1}{${(k - 1) * c}} \\times ${Q(pu(k - 1).d, pu(k - 1).n).tex} = `}${v.tex}$, et $y$ tend vers $+\\infty$ en ce point.`
});
},
bouts() {
const l = R(1, 4), mixte = Math.random() < 0.5, S = R(5, 90), W = [];
for (let n = mixte ? 0 : 1; ; n++) { const x = mixte ? Q((2 * n + 1) ** 2, 4 * l * l) : Q(n * n, l * l); if (val(x) > S) break; W.push(x); }
const v = W.length, L = l === 1 ? r`\pi` : `${l}\\pi`;
return saisie(id, t, {
titre: 'Compter les solutions d\'un problème aux limites', skill: 'Résoudre un problème aux limites', entier: true, v,
enonce: `Pour combien de réels $\\lambda \\in ]0 ; ${S}]$ le problème $y'' + \\lambda y = 0$, $y(0) = 0$, $${mixte ? `y'(${L})` : `y(${L})`} = 0$, a-t-il une solution **non nulle** ?`,
fautes: [[Math.floor(Math.sqrt(S)), l > 1 ? r`La longueur de l'intervalle change les valeurs propres : reprenez la condition au bout droit.` : r`Quelle condition donne le bout droit : sur $y$ ou sur $y'$ ?`], [S, r`Seules certaines valeurs isolées de $\lambda$ conviennent.`], [mixte ? Math.floor(l * Math.sqrt(S)) : Math.floor(l * Math.sqrt(S) + 0.5), mixte ? r`La condition porte sur $y'$ : c'est un cosinus qui doit s'annuler.` : r`La condition porte sur $y$ : c'est un sinus qui doit s'annuler.`], [v + 1, r`La valeur $\lambda = 0$ ne compte pas, et la dernière valeur doit rester dans l'intervalle.`]],
h1: r`Avec $y(0) = 0$ et $\lambda = \omega^2$, $\omega > 0$, quelle est la forme des solutions ?`, h2: `Les solutions sont $y(x) = c\\sin(\\omega x)$. La condition s'écrit $${mixte ? '\\cos' : '\\sin'}(${l === 1 ? '' : l}\\omega\\pi) = 0$.`,
sol: `Avec $\\lambda = \\omega^2$, $y(x) = c\\sin(\\omega x)$, et la condition ${mixte ? `$\\cos(${l === 1 ? '' : l}\\omega\\pi) = 0$ donne $\\omega = \\frac{2n + 1}{${2 * l}}$, avec $n \\in \\mathbb{N}$` : `$\\sin(${l === 1 ? '' : l}\\omega\\pi) = 0$ donne $\\omega = ${l === 1 ? 'n' : `\\frac{n}{${l}}`}$, avec $n \\geq 1$`}. On veut $\\omega^2 \\leq ${S}$ : la dernière valeur est $\\lambda = ${W[v - 1].tex}$, et il y en a $${v}$.`
});
},
attente() {
const p = t === 3 ? pick([Q(1, 2), Q(1, 3), Q(2, 3)]) : pick([Q(1, 2), Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4)]), n = t === 3 ? R(2, 3) : R(3, 5);
const mot = cherche(() => [...Array(n)].map(() => pick(['P', 'F'])).join(''), (m) => !(m === 'PFP' && p.txt === '1/2') && (t === 3 || m.includes('P') && m.includes('F')));
const inv = (m) => [...m].reduce((x, c) => mul(x, c === 'P' ? Q(p.d, p.n) : Q(p.d, p.d - p.n)), Q(1));
const bords = [...Array(n).keys()].map((i) => i + 1).filter((k) => mot.slice(0, k) === mot.slice(n - k)), v = bords.map((k) => inv(mot.slice(0, k))).reduce(add);
const lettres = [...mot].join(', ');
return saisie(id, t, {
titre: 'Temps d\'attente d\'une séquence', skill: 'Calculer une espérance par conditionnement', v,
enonce: `On lance une pièce qui donne pile (P) avec la probabilité $${p.tex}$ et face (F) sinon, les lancers étant indépendants. On s'arrête dès que la séquence ${lettres} apparaît dans $${n}$ lancers consécutifs. Quelle est l'espérance du nombre de lancers ? On admet qu'elle est finie.`,
fautes: [[inv(mot), r`C'est l'inverse de la probabilité de la séquence : ce n'est l'espérance que si aucun début de la séquence n'est aussi une fin.`], [mul(Q(n), inv(mot)), r`On ne lance pas la pièce par blocs séparés : la séquence peut commencer à n'importe quel rang.`], [p.txt === '1/2' ? Q(2 ** n - 1) : null, r`Reprenez le système d'équations, un état par nombre de lettres déjà obtenues.`]],
h1: r`Prenez pour état le nombre de lettres de la séquence déjà obtenues à la fin des derniers lancers.`, h2: r`Écrivez une équation par état, pour l'espérance du nombre de lancers restants. Après une mauvaise lettre, on ne repart pas toujours de zéro.`,
sol: `On note $E_i$ le nombre moyen de lancers restants quand les $i$ premières lettres de la séquence viennent d'être obtenues : $E_{${n}} = 0$, et chaque lancer donne une équation. Le système a pour solution $E_0 = ${v.tex}$. Contrôle : on additionne les inverses des probabilités des débuts de la séquence qui sont aussi des fins. ${bords.length === 1 ? 'Ici, seule la séquence entière convient, et l\'on retrouve l\'inverse de sa probabilité.' : `Ici, ce sont les débuts de longueurs $${bords.join('$, $')}$ : $${bords.map((k) => inv(mot.slice(0, k)).tex).join(' + ')} = ${v.tex}$.`}`
});
},
tiroirs() {
const [n, k] = cherche(() => { const x = t === 3 ? R(4, 9) : R(6, 11); return [x, R(Math.max(Math.ceil(x / 2), x - 3), x - 1)];
}, ([x, y]) => !(x === 4 && y === 2)), echec = Math.random() < 0.5;
const S = [...Array(n - k).keys()].map((i) => Q(1, k + 1 + i)), E = S.reduce(add), v = echec ? E : sub(Q(1), E);
return saisie(id, t, {
titre: 'Joueurs et tiroirs : stratégie des cycles', skill: 'Dénombrer des permutations par leurs cycles', v,
enonce: `$${n}$ joueurs cherchent chacun leur numéro dans $${n}$ tiroirs, où les numéros $1$ à $${n}$ ont été rangés au hasard. Chacun ouvre au plus $${k}$ tiroirs : d'abord celui qui porte son numéro, puis celui que désigne le numéro trouvé, et ainsi de suite. L'équipe gagne si **tous** trouvent leur numéro. Quelle est la probabilité que l'équipe ${echec ? 'perde' : 'gagne'} ?`,
fautes: [[echec ? sub(Q(1), E) : E, r`Relisez la question : l'équipe gagne-t-elle ou perd-elle ?`], [Q(k ** n, n ** n), r`Avec cette stratégie, les réussites des joueurs ne sont pas indépendantes.`], [echec ? Q(n - k, n) : Q(k, n), r`C'est la probabilité pour un seul joueur : quand l'un échoue, d'autres échouent avec lui.`]],
h1: r`À quelle condition sur les cycles de la permutation tous les joueurs réussissent-ils ?`, h2: `Il faut qu'aucun cycle ne soit plus long que $${k}$. Comme $2 \\times ${k + 1} > ${n}$, il y a au plus un cycle trop long. Quelle est la probabilité d'avoir un cycle de longueur $j$ ?`,
sol: `L'équipe perd si et seulement si la permutation a un cycle de longueur $j > ${k}$, et il y en a alors un seul. La probabilité d'avoir un cycle de longueur $j$ est $\\frac{1}{${n}!}\\binom{${n}}{j}(j - 1)!\\,(${n} - j)! = \\frac1j$. Donc $\\mathbb{P}(\\text{perdre}) = ${S.map((x) => x.tex).join(' + ')}${S.length > 1 ? ` = ${E.tex}` : ''}$${echec ? '' : `, et $\\mathbb{P}(\\text{gagner}) = ${v.tex}$`}.`
});
},
ceviennes() {
const L = [Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(1, 5), Q(3, 4), Q(2, 5)], rap = (x) => Q(x.n, x.d - x.n);
const [a, b, c] = cherche(() => { const x = pick(L); return Math.random() < 0.5 ? [x, x, x] : [x, pick(L), pick(L)]; }, (l) => { const m = l.map(rap).reduce(mul); return m.n !== m.d && !l.every((x) => x.txt === '1/4') && l.every((x) => x.d <= 4 || l.every((y) => y.txt === x.txt)); });
const [x, y, z] = [a, b, c].map(rap), un = Q(1), num = sub(mul(mul(x, y), z), un), den = [[x, y], [y, z], [z, x]].map(([u, w]) => add(add(mul(u, w), w), un)).reduce(mul), d2 = [[x, y], [y, z], [z, x]].map(([u, w]) => add(add(mul(u, w), u), un)).reduce(mul);
const num2 = mul(num, num), v = Q(num2.n * d2.d, num2.d * d2.n);
return saisie(id, t, {
titre: 'Triangle formé par trois céviennes', skill: 'Calculer un rapport d\'aires', v,
enonce: `Dans un triangle $ABC$, on place $D$, $E$, $F$ tels que $\\overrightarrow{BD} = ${a.tex}\\overrightarrow{BC}$, $\\overrightarrow{CE} = ${b.tex}\\overrightarrow{CA}$ et $\\overrightarrow{AF} = ${c.tex}\\overrightarrow{AB}$. Les droites $(AD)$, $(BE)$ et $(CF)$ délimitent un triangle. Quel est le rapport de son aire à celle de $ABC$ ?`,
fautes: [[Q(num2.n * den.d, num2.d * den.n), r`Vérifiez dans quel sens chaque point partage son côté.`], [sub(un, add(add(a, b), c)), r`Les trois triangles retirés se recouvrent : leurs aires ne se retranchent pas simplement.`], [mul(mul(a, b), c), r`Un produit de rapports ne suffit pas : calculez les sommets du petit triangle.`]],
h1: r`Le rapport ne dépend pas du triangle (une application affine conserve les rapports d'aires) : choisissez des coordonnées simples.`, h2: r`Prenez $A(0 ; 0)$, $B(1 ; 0)$, $C(0 ; 1)$, écrivez les équations des trois droites, puis calculez leurs points d'intersection et un déterminant.`,
sol: `Avec $A(0 ; 0)$, $B(1 ; 0)$ et $C(0 ; 1)$, on a $D\\left(${sub(un, a).tex} ; ${a.tex}\\right)$, $E\\left(0 ; ${sub(un, b).tex}\\right)$ et $F\\left(${c.tex} ; 0\\right)$. Les trois intersections donnent un triangle dont l'aire, rapportée à celle de $ABC$, est la valeur absolue d'un déterminant. On retrouve la formule de Routh : avec $x = \\frac{BD}{DC} = ${x.tex}$, $y = \\frac{CE}{EA} = ${y.tex}$ et $z = \\frac{AF}{FB} = ${z.tex}$, le rapport est $$\\frac{(xyz - 1)^2}{(xy + x + 1)(yz + y + 1)(zx + z + 1)} = ${v.tex}.$$`
});
},
distance() {
const [E, k, c] = cherche(() => [pick([[0], [1], [0, 1], [0, 1], [0, 2], [1, 2], [0, 1, 2]]), R(1, 5), R(1, 3)], ([e, x, y]) => !e.includes(x) && !(e.join() === '0,1' && x === 3 && y === 1));
const v = E.reduce((x, p) => mul(x, Q((k - p) ** 2, (k + p + 1) ** 2)), Q(c * c, 2 * k + 1)), noms = ['a', 'b', 'c'];
const e = E.map((p, i) => ` - ${noms[i]}${p === 0 ? '' : xp(p, 't')}`).join(''), nm = E.map((p, i) => noms[i]).join(', ');
return saisie(id, t, {
titre: 'Meilleure approximation en moyenne quadratique', skill: 'Calculer une distance à un sous-espace', v,
enonce: `Calculez $\\displaystyle\\min_{${E.length > 1 ? `(${nm}) \\in \\mathbb{R}^{${E.length}}` : 'a \\in \\mathbb{R}'}}\\int_0^1\\left(${c === 1 ? '' : c}${xp(k, 't')}${e}\\right)^2\\,\\mathrm{d}t$.`,
fautes: [[Q(c * c, 2 * k + 1), r`C'est l'intégrale obtenue avec des coefficients nuls : le minimum est plus petit.`], [c > 1 ? E.reduce((x, p) => mul(x, Q((k - p) ** 2, (k + p + 1) ** 2)), Q(1, 2 * k + 1)) : null, r`Le coefficient du monôme compte aussi, et il est élevé au carré.`], [E.length > 1 ? mul(Q(c * c, 2 * k + 1), Q((k - E[0]) ** 2, (k + E[0] + 1) ** 2)) : null, r`Vous avez projeté sur une partie seulement du sous-espace.`]],
h1: r`C'est le carré d'une distance à un sous-espace, pour le produit scalaire $\langle f, g \rangle = \int_0^1 fg$.`, h2: `La différence cherchée est orthogonale à ${E.map((p) => `$${xp(p, 't')}$`).join(', ')} : écrivez ${E.length > 1 ? `ces $${E.length}$ équations` : 'cette équation'}, avec $\\int_0^1 t^m\\,\\mathrm{d}t = \\frac{1}{m + 1}$.`,
sol: `Le minimum est atteint au projeté orthogonal, déterminé par ${E.length > 1 ? `les $${E.length}$ équations d'orthogonalité` : 'l\'équation d\'orthogonalité'}. C'est le quotient de deux déterminants de Gram, calculables ici par la formule de Cauchy : $\\frac{${c * c}}{${2 * k + 1}} \\times ${E.map((p) => `\\left(\\frac{${k} - ${p}}{${k} + ${p} + 1}\\right)^2`).join(r` \times `)} = ${v.tex}$.`
});
}
};
const byTier = {
1: ['cycles', 'sommePgcd', 'rang', 'telescopique', 'carres', 'independance'],
2: ['melange', 'jetons', 'geometrique', 'relais', 'pas', 'sphere', 'carres'],
3: ['melange', 'sphere', 'pgcdPoly', 'explosion', 'bouts', 'attente', 'tiroirs'],
4: ['ceviennes', 'attente', 'distance', 'tiroirs', 'pgcdPoly']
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
'agreg-28': []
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-28"] = "a050aa";
