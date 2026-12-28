// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN5(tier = 1, mastery = 0) {
return this._h3a_run('N5', tier, mastery, {
1: ['L', 'rest1', 'star1', 'divlist1'],
2: ['L', 'decomp2', 'smallp2', 'euclid2'],
3: ['L', 'pgcd3', 'carre3', 'ppcm3'],
4: ['L', 'share4', 'ndiv4', 'vf4']
});
},
_h3a_factTex(n) {
const f = this._h3a_factors(n);
const c = {};
for (const p of f) c[p] = (c[p] || 0) + 1;
return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => (c[p] > 1 ? `${p}^{${c[p]}}` : `${p}`)).join(' \\times ');
},
_h3a_lcm(a, b) {
return Math.abs(a * b) / this.gcd(a, b);
},
_h3a_N5_rest1(t) {
const b = this.randInt(3, 15), q = this.randInt(4, 40), r = this.randInt(0, b - 1);
const a = b * q + r;
return {
title: 'Reste d\'une division euclidienne',
statement: `Quel est le reste de la division euclidienne de $${a}$ par $${b}$ ?`,
answer: `${r}`,
hint1: `Cherche le plus grand multiple de $${b}$ inférieur ou égal à $${a}$, puis calcule l'écart.`,
hint2: "Rappel : effectuer la division euclidienne de $a$ par $b$, c'est trouver les entiers $q$ et $r$ tels que $a = b \\times q + r$ avec $0 \\leq r < b$.",
solution: `$$${a} = ${b} \\times ${q} + ${r}$$ avec $0 \\leq ${r} < ${b}$.\n**Conclusion** : le quotient est ${q} et le reste est ${r}.`,
_v: { k: '3N5.rest', a, b }
};
},
_h3a_N5_star1(t) {
const n9 = Math.random() < 0.5;
const a = this.randInt(1, 9), c = this.randInt(0, 9), e = this.randInt(0, 9);
const s = a + c + e;
const m = n9 ? 9 : 3;
if (n9 && s % 9 === 0) return this._h3a_N5_star1(t);
const d = (m - (s % m)) % m;
return {
title: n9 ? 'Critère de divisibilité par 9' : 'Critère de divisibilité par 3',
statement: `Dans le nombre $${a}\\,${c}\\,\\star\\,${e}$, l'étoile remplace un chiffre.\n**${n9 ? 'Quel chiffre faut-il écrire à la place de l\'étoile pour que ce nombre soit divisible par 9 ?' : 'Quel est le plus petit chiffre que l\'on peut écrire à la place de l\'étoile pour que ce nombre soit divisible par 3 ?'}**`,
answer: `${d}`,
hint1: `Calcule la somme des chiffres connus ${a}, ${c} et ${e}, puis cherche le chiffre à ajouter pour obtenir un multiple de ${m}.`,
hint2: `Rappel : un nombre est divisible par ${m} si et seulement si la somme de ses chiffres est divisible par ${m}.`,
solution: `Somme des chiffres connus : $${a} + ${c} + ${e} = ${s}$.\nIl faut que $${s} + \\star$ soit un multiple de ${m}${n9 ? '' : ' ; on cherche le plus petit chiffre possible'} : $${s} + ${d} = ${s + d}$.\n**Conclusion** : on écrit le chiffre ${d} (nombre $${a}${c}${d}${e}$).`,
_v: { k: '3N5.star', a, c, e, m }
};
},
_h3a_N5_divlist1(t) {
const N = this.randChoice([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60, 64, 72, 75, 80, 84, 90, 96, 100]);
const D = [];
for (let d = 1; d <= N; d++) if (N % d === 0) D.push(d);
const pairs = D.filter(d => d * d <= N).map(d => `${d} \\times ${N / d}`);
return {
title: 'Liste des diviseurs',
statement: `Combien le nombre $${N}$ a-t-il de diviseurs (1 et ${N} compris) ?`,
answer: `${D.length}`,
hint1: `Écris $${N}$ comme produit de deux entiers de toutes les façons possibles, en testant les diviseurs dans l'ordre croissant.`,
hint2: "Rappel : $d$ est un diviseur de $n$ si le reste de la division euclidienne de $n$ par $d$ est nul ; les diviseurs vont par paires $d$ et $\\dfrac{n}{d}$.",
solution: `Produits : $${pairs.join(' ; ')}$.\nDiviseurs de ${N} : ${D.join(' ; ')}.\n**Conclusion** : ${N} a ${D.length} diviseurs.`,
_v: { k: '3N5.ndiv', N }
};
},
_h3a_N5_decomp2(t) {
let e2, e3, e5, e7, N;
do { e2 = this.randInt(0, 5); e3 = this.randInt(0, 3); e5 = this.randInt(0, 2); e7 = this.randInt(0, 1); N = 2 ** e2 * 3 ** e3 * 5 ** e5 * 7 ** e7; }
while (N < 40 || N > 3000 || e2 + e3 + e5 + e7 < 3);
const p = this.randChoice([2, 3, 5].filter(x => (x === 2 ? e2 : x === 3 ? e3 : e5) > 0));
const ex = p === 2 ? e2 : p === 3 ? e3 : e5;
const steps = []; let m = N;
for (const q of [2, 3, 5, 7]) while (m % q === 0) { steps.push(`${m} = ${q} \\times ${m / q}`); m /= q; }
return {
title: 'Exposant dans une décomposition en facteurs premiers',
statement: `On décompose $${this.formatThousands(N)}$ en produit de facteurs premiers.\n**Quel est l'exposant du facteur premier ${p} dans cette décomposition ?**`,
answer: `${ex}`,
hint1: `Divise $${N}$ par ${p} autant de fois que possible (tant que le quotient reste un entier) en comptant le nombre de divisions.`,
hint2: "Rappel : on décompose un entier en le divisant successivement par les nombres premiers 2, 3, 5, 7… ; la décomposition est unique.",
solution: `Divisions successives : $${steps.join(' ;\\ ')}$.\nDonc $${this.formatThousands(N)} = ${this._h3a_factTex(N)}$.\n**Conclusion** : l'exposant de ${p} est ${ex}.`,
_v: { k: '3N5.exp', N, p }
};
},
_h3a_N5_smallp2(t) {
const P = [7, 11, 13, 17, 19, 23];
const kind = this.randInt(0, 2);
let N;
if (kind === 0) N = this.randChoice([53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137]);
else if (kind === 1) { const p = this.randChoice(P); N = p * this.randChoice(P.filter(x => x >= p)); }
else N = this.randChoice([3, 5]) * this.randChoice([13, 17, 19, 23, 29, 31]);
const f = this._h3a_factors(N);
const sp = f[0];
return {
title: 'Plus petit diviseur premier',
statement: `Quel est le plus petit diviseur premier de $${N}$ ?\n*(Si $${N}$ est un nombre premier, répondre $${N}$.)*`,
answer: `${sp}`,
hint1: `Teste la divisibilité de $${N}$ par les nombres premiers dans l'ordre croissant ; il suffit d'aller jusqu'à ceux dont le carré ne dépasse pas $${N}$.`,
hint2: "Rappel : un nombre premier a exactement deux diviseurs, 1 et lui-même. Si un entier $n$ n'a aucun diviseur premier $p$ tel que $p^2 \\leq n$, alors il est premier.",
solution: sp === N
? `$${N}$ n'est divisible par aucun nombre premier dont le carré est inférieur ou égal à $${N}$ : il est premier.\n**Conclusion** : son plus petit diviseur premier est ${N} lui-même.`
: `$${N}$ n'est divisible par aucun nombre premier plus petit que ${sp}, et $${N} = ${sp} \\times ${N / sp}$.\n**Conclusion** : son plus petit diviseur premier est ${sp}.`,
_v: { k: '3N5.smallp', N }
};
},
_h3a_N5_euclid2(t) {
const ctx = this.randChoice([['œufs', 'boîtes', 6], ['œufs', 'boîtes', 12], ['élèves', 'cabines', 4], ['bouteilles', 'caisses', 6], ['crayons', 'pochettes', 8], ['livres', 'caisses', 15]]);
const b = ctx[2], q = this.randInt(8, 60), r = this.randInt(1, b - 1);
const a = b * q + r;
const ask = this.randChoice(['q', 'r']);
return {
title: 'Problème de division euclidienne',
statement: `On répartit ${a} ${ctx[0]} dans des ${ctx[1]} pouvant contenir chacune ${b} ${ctx[0]}.\n**${ask === 'q' ? `Combien de ${ctx[1]} complètes obtient-on ?` : `Combien ${/^[aeiouyœé]/.test(ctx[0]) ? 'd\'' : 'de '}${ctx[0]} restent hors des ${ctx[1]} complètes ?`}**`,
answer: `${ask === 'q' ? q : r}`,
hint1: `Effectue la division euclidienne de ${a} par ${b} : ${ask === 'q' ? 'le quotient' : 'le reste'} répond à la question.`,
hint2: "Rappel : $a = b \\times q + r$ avec $0 \\leq r < b$ ; $q$ est le quotient et $r$ le reste.",
solution: `$$${a} = ${b} \\times ${q} + ${r}$$\n**Conclusion** : ${ask === 'q' ? `on obtient ${q} ${ctx[1]} complètes` : `il reste ${r} ${ctx[0]}`}.`,
_v: { k: '3N5.euclid', a, b, ask }
};
},
_h3a_N5_pgcd3(t) {
let g, p, q;
do { g = this.randChoice([6, 12, 14, 15, 18, 21, 24, 28, 30, 36, 45]); p = this.randInt(2, 13); q = this.randInt(2, 13); } while (p === q || this.gcd(p, q) !== 1);
const a = g * p, b = g * q;
return {
title: 'Plus grand diviseur commun par décomposition',
statement: `Décomposer $${a}$ et $${b}$ en produits de facteurs premiers, puis en déduire leur plus grand diviseur commun.`,
answer: `${g}`,
hint1: `Écris les deux décompositions l'une sous l'autre et repère les facteurs premiers présents dans les deux, avec le plus petit exposant.`,
hint2: "Rappel : le plus grand diviseur commun de deux entiers est le produit des facteurs premiers communs à leurs deux décompositions, chacun avec le plus petit des deux exposants.",
solution: `$${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\nFacteurs communs : $${this._h3a_factTex(g)} = ${g}$.\n**Conclusion** : le plus grand diviseur commun de ${a} et ${b} est ${g}.`,
_v: { k: '3N5.pgcd', a, b }
};
},
_h3a_N5_carre3(t) {
let N, k;
do {
const base = this.randChoice([2, 3, 6, 10, 4, 5, 12]);
k = this.randChoice([2, 3, 5, 6, 7, 10, 14, 15]);
N = base * base * k;
} while (N > 2000);
const f = this._h3a_factors(N), c = {};
for (const p of f) c[p] = (c[p] || 0) + 1;
const odd = Object.keys(c).filter(p => c[p] % 2 === 1).map(Number);
const kk = odd.reduce((x, y) => x * y, 1);
return {
title: 'Compléter pour obtenir un carré parfait',
statement: `Quel est le plus petit entier $k \\geq 1$ tel que $${N} \\times k$ soit le carré d'un entier ?`,
answer: `${kk}`,
hint1: `Décompose $${N}$ en facteurs premiers et regarde quels exposants sont impairs.`,
hint2: "Rappel : un entier est un carré parfait si et seulement si, dans sa décomposition en facteurs premiers, tous les exposants sont pairs.",
solution: `$${N} = ${this._h3a_factTex(N)}$. Les facteurs premiers d'exposant impair sont : ${odd.join(', ')}.\nIl faut multiplier par chacun d'eux une fois : $k = ${odd.length > 1 ? `${odd.join(' \\times ')} = ` : ''}${kk}$.\nAlors $${N} \\times ${kk} = ${N * kk} = ${Math.round(Math.sqrt(N * kk))}^2$.\n**Conclusion** : $k = ${kk}$.`,
_v: { k: '3N5.carre', N }
};
},
_h3a_N5_ppcm3(t) {
let a, b;
do { a = this.randChoice([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]); b = this.randChoice([8, 9, 10, 12, 15, 18, 20, 25, 30]); } while (a === b || a % b === 0 || b % a === 0);
const L = this._h3a_lcm(a, b);
const ctx = this.randChoice([['Deux bus', 'partent ensemble d\'un même arrêt', 'part', 'minutes'], ['Deux phares', 's\'allument en même temps', 's\'allume', 'secondes'], ['Deux coureurs tournent sur une piste ; ils', 'passent ensemble sur la ligne de départ', 'repasse sur cette ligne', 'minutes']]);
return {
title: 'Problème de multiples communs',
statement: `${ctx[0]} ${ctx[1]} à l'instant 0. Ensuite, le premier ${ctx[2]} toutes les ${a} ${ctx[3]} et le second toutes les ${b} ${ctx[3]}.\n**Au bout de combien de ${ctx[3]} cela se reproduira-t-il pour la première fois ?**`,
answer: `${L}`,
hint1: `Écris la liste des premiers multiples de ${a} et celle des premiers multiples de ${b}, et cherche le plus petit nombre commun (non nul).`,
hint2: "Rappel : on cherche le plus petit multiple commun non nul ; avec les décompositions en facteurs premiers, on prend chaque facteur premier avec le plus grand exposant.",
solution: `$${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\nLe plus petit multiple commun non nul est $${this._h3a_factTex(L)} = ${L}$.\n**Conclusion** : cela se reproduit au bout de ${L} ${ctx[3]}.`,
_v: { k: '3N5.ppcm', a, b }
};
},
_h3a_N5_share4(t) {
let g, p, q;
do { g = this.randChoice([12, 15, 18, 21, 24, 28, 30, 35, 36, 42, 45]); p = this.randInt(2, 9); q = this.randInt(2, 11); } while (p === q || this.gcd(p, q) !== 1);
const A = g * p, B = g * q;
const ctx = this.randChoice([['dragées', 'chocolats', 'sachets', 'tous'], ['billes rouges', 'billes bleues', 'lots', 'toutes'], ['roses', 'tulipes', 'bouquets', 'toutes']]);
const ask = this.randChoice(['A', 'B']);
return {
title: 'Défi type brevet : partage équitable',
statement: `Un commerçant dispose de ${A} ${ctx[0]} et de ${B} ${ctx[1]}. Il veut réaliser le plus grand nombre possible de ${ctx[2]} identiques (même composition), en utilisant toutes ses ${ctx[0]} et ${ctx[3]} ses ${ctx[1]}.\n**Combien de ${ask === 'A' ? ctx[0] : ctx[1]} y aura-t-il dans chaque ${ctx[2].slice(0, -1)} ?**`,
answer: `${ask === 'A' ? p : q}`,
hint1: `Le nombre de ${ctx[2]} doit diviser à la fois ${A} et ${B} ; commence par trouver le plus grand nombre possible de ${ctx[2]}, puis répartis.`,
hint2: "Rappel : le plus grand nombre de groupes identiques utilisant tout est le plus grand diviseur commun des deux quantités.",
solution: `**Étape 1** : $${A} = ${this._h3a_factTex(A)}$ et $${B} = ${this._h3a_factTex(B)}$ ; leur plus grand diviseur commun est ${g} : on réalise ${g} ${ctx[2]}.\n**Étape 2** : $${ask === 'A' ? A : B} \\div ${g} = ${ask === 'A' ? p : q}$.\n**Conclusion** : chaque ${ctx[2].slice(0, -1)} contient ${ask === 'A' ? p : q} ${ask === 'A' ? ctx[0] : ctx[1]}.`,
_v: { k: '3N5.share', A, B, ask }
};
},
_h3a_N5_ndiv4(t) {
let e2, e3, e5, N;
do { e2 = this.randInt(1, 4); e3 = this.randInt(0, 3); e5 = this.randInt(0, 2); N = 2 ** e2 * 3 ** e3 * 5 ** e5; } while (N < 60 || N > 2000 || e3 + e5 === 0);
const n = (e2 + 1) * (e3 + 1) * (e5 + 1);
const fac = [[2, e2], [3, e3], [5, e5]].filter(x => x[1] > 0);
return {
title: 'Défi : compter les diviseurs grâce à la décomposition',
statement: `Combien le nombre $${this.formatThousands(N)}$ a-t-il de diviseurs (1 et lui-même compris) ?`,
answer: `${n}`,
hint1: `Décompose $${N}$ en facteurs premiers. Un diviseur s'obtient en choisissant, pour chaque facteur premier, un exposant entre 0 et l'exposant de la décomposition.`,
hint2: "Rappel : les diviseurs de $p^a \\times q^b$ ($p$, $q$ premiers distincts) sont les nombres $p^i \\times q^j$ avec $0 \\leq i \\leq a$ et $0 \\leq j \\leq b$.",
solution: `$${this.formatThousands(N)} = ${this._h3a_factTex(N)}$.\nChoix possibles des exposants : ${fac.map(([p, e]) => `${e + 1} pour ${p}`).join(', ')}.\nNombre de diviseurs : $${fac.map(([p, e]) => e + 1).join(' \\times ')} = ${n}$.\n**Conclusion** : $${this.formatThousands(N)}$ a ${n} diviseurs.`,
_v: { k: '3N5.ndiv', N }
};
},
_h3a_N5_vf4(t) {
const L = [
['La somme de trois nombres entiers consécutifs est toujours divisible par 3.', true, "Si $n$ est le plus petit, la somme vaut $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$ : c'est un multiple de 3."],
['Le produit de deux nombres entiers consécutifs est toujours pair.', true, "Parmi deux entiers consécutifs, l'un est pair ; le produit contient donc le facteur 2."],
['La somme de deux nombres premiers est toujours paire.', false, "Contre-exemple : $2 + 3 = 5$ est impair (2 est un nombre premier pair)."],
['Tout nombre divisible par 4 et par 6 est divisible par 24.', false, "Contre-exemple : 12 est divisible par 4 et par 6, mais pas par 24."],
['Le carré d\'un nombre impair est toujours impair.', true, "Un impair s'écrit $2k + 1$ ; $(2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair."],
['Tous les nombres premiers sont impairs.', false, "Contre-exemple : 2 est premier et pair."],
['Si le produit de deux entiers est divisible par 9, alors l\'un des deux est divisible par 9.', false, "Contre-exemple : $3 \\times 6 = 18$ est divisible par 9, mais ni 3 ni 6 ne le sont."],
['La somme de deux nombres impairs est toujours paire.', true, "$(2k + 1) + (2m + 1) = 2(k + m + 1)$ est un multiple de 2."],
['Si un nombre est divisible par 6, alors il est divisible par 3.', true, "Si $n = 6k$, alors $n = 3 \\times (2k)$ : c'est un multiple de 3."],
['Pour tout entier $n$, le nombre $n^2 + n + 41$ est premier.', false, "Contre-exemple : pour $n = 41$, $41^2 + 41 + 41 = 41 \\times 43$ n'est pas premier."]
];
const i = this.randInt(0, L.length - 1);
const [aff, truth, why] = L[i];
return {
title: 'Défi : vrai ou faux en arithmétique',
statement: `**Affirmation** : « ${aff} »\nCette affirmation est-elle vraie ou fausse ? (Répondre par vrai ou faux et justifier sur une feuille : preuve générale si c'est vrai, contre-exemple si c'est faux.)`,
answer: truth ? 'vrai' : 'faux',
placeholder: 'vrai ou faux',
hint1: "Teste d'abord l'affirmation sur plusieurs exemples, y compris des cas particuliers (petits nombres, le nombre 2…). Si elle semble toujours vraie, cherche une écriture littérale qui la prouve.",
hint2: "Rappel : un seul contre-exemple suffit pour prouver qu'une affirmation est fausse ; pour prouver qu'elle est vraie, il faut un raisonnement valable pour tous les entiers (par exemple un pair s'écrit $2k$, un impair $2k + 1$).",
solution: `${why}\n**Conclusion** : l'affirmation est **${truth ? 'vraie' : 'fausse'}**.`,
_v: { k: '3N5.vf', i }
};
},
_h3a_origN5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['is_prime', 'not_prime', 'divisibility_rule']);
if (vtype === 'is_prime') {
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const p = this.randChoice(primes);
const comps = [15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 69, 75, 77, 81, 85, 87, 91, 93, 95];
const shuffledComps = this.shuffle(comps).slice(0, 2);
const correct = `$${p}$`;
const allOpts = this.shuffle([correct, `$${shuffledComps[0]}$`, `$${shuffledComps[1]}$`, `$1$`]);
const spf = n => [3, 5, 7].find(d => n % d === 0);
return {
chapterId: 'N5',
tier: 1,
title: "Reconnaissance d'un nombre premier",
statement: `Parmi les nombres ${allOpts.join(' ; ')}, lequel est un **nombre premier** ?`,
type: 'mcq',
options: allOpts,
answer: correct,
correctIndex: allOpts.indexOf(correct),
hint1: "Un nombre premier a exactement deux diviseurs : 1 et lui-même (attention, 1 n'est pas premier).",
solution: `Le nombre **$${p}$** n'admet que deux diviseurs (1 et lui-même), c'est un nombre premier.\nLes autres ne le sont pas : $1$ n'a qu'un seul diviseur, ${shuffledComps.map(c => `$${c} = ${spf(c)} \\times ${c / spf(c)}$`).join(' et ')}.`
};
} else if (vtype === 'not_prime') {
const comps = [
{ n: 27, div: "3 et 9" },
{ n: 33, div: "3 et 11" },
{ n: 35, div: "5 et 7" },
{ n: 39, div: "3 et 13" },
{ n: 49, div: "7" },
{ n: 51, div: "3 et 17" },
{ n: 57, div: "3 et 19" },
{ n: 65, div: "5 et 13" },
{ n: 77, div: "7 et 11" },
{ n: 85, div: "5 et 17" },
{ n: 91, div: "7 et 13" },
{ n: 93, div: "3 et 31" }
];
const c = this.randChoice(comps);
const primes = this.shuffle([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]).slice(0, 3);
const correct = `$${c.n}$`;
const allOpts = this.shuffle([correct, ...primes.map(p => `$${p}$`)]);
return {
chapterId: 'N5',
tier: 1,
title: "Reconnaissance d'un nombre composé",
statement: `Parmi les nombres ${allOpts.join(' ; ')}, lequel **n'est pas** un nombre premier (nombre composé) ?`,
type: 'mcq',
options: allOpts,
answer: correct,
correctIndex: allOpts.indexOf(correct),
hint1: "Cherche le nombre qui a d'autres diviseurs que 1 et lui-même.",
solution: `Le nombre **$${c.n}$** n'est pas premier car il est divisible par ${c.div}.`
};
} else {
const digits = n => String(n).split('').map(Number);
const why = (n, d) => {
const s = digits(n), u = n % 10, sum = s.reduce((a, b) => a + b, 0);
if (d === 2) return `son chiffre des unités (${u}) est pair`;
if (d === 5) return `son chiffre des unités est ${u}`;
if (d === 10) return 'son chiffre des unités est 0';
if (d === 4) return `le nombre formé par ses deux derniers chiffres (${n % 100}) est un multiple de 4`;
return `la somme de ses chiffres (${s.join('+')} = ${sum}) est un multiple de ${d}`;
};
let n, d, wrong;
do {
d = this.randChoice([2, 3, 4, 5, 9, 10]); n = d * this.randInt(Math.ceil(100 / d), Math.floor(9999 / d));
wrong = [2, 3, 4, 5, 9, 10].filter(x => n % x !== 0);
} while (wrong.length < 3);
const r = { n, div: String(d), why: why(n, d) };
const wrongDivs = this.shuffle(wrong).slice(0, 3).map(String);
const opts = this.shuffle([r.div, ...wrongDivs]);
return {
chapterId: 'N5',
tier: 1,
title: "Critères de divisibilité",
statement: `Par quel nombre parmi les suivants l'entier $${r.n}$ est-il divisible ?`,
type: 'mcq',
options: opts,
answer: r.div,
correctIndex: opts.indexOf(r.div),
hint1: `Vérifie les critères usuels (chiffre des unités, somme des chiffres).`,
solution: `$${r.n}$ est divisible par ${r.div} car ${r.why}.`
};
}
} else if (t === 2) {
const list = [
{ n: 24, decomp: "2^3 \\times 3", wrong: ["2^2 \\times 6", "2 \\times 12", "3 \\times 8"] },
{ n: 28, decomp: "2^2 \\times 7", wrong: ["4 \\times 7", "2 \\times 14", "2^3 \\times 7"] },
{ n: 30, decomp: "2 \\times 3 \\times 5", wrong: ["6 \\times 5", "3 \\times 10", "2 \\times 15"] },
{ n: 36, decomp: "2^2 \\times 3^2", wrong: ["4 \\times 9", "2^3 \\times 3", "6^2"] },
{ n: 40, decomp: "2^3 \\times 5", wrong: ["2^2 \\times 10", "4 \\times 10", "5 \\times 8"] },
{ n: 42, decomp: "2 \\times 3 \\times 7", wrong: ["6 \\times 7", "2 \\times 21", "3 \\times 14"] },
{ n: 45, decomp: "3^2 \\times 5", wrong: ["9 \\times 5", "3 \\times 15", "3^3 \\times 5"] },
{ n: 48, decomp: "2^4 \\times 3", wrong: ["2^3 \\times 6", "16 \\times 3", "2^2 \\times 12"] },
{ n: 50, decomp: "2 \\times 5^2", wrong: ["2 \\times 25", "10 \\times 5", "4 \\times 25"] },
{ n: 54, decomp: "2 \\times 3^3", wrong: ["6 \\times 9", "2 \\times 27", "2^2 \\times 3^2"] },
{ n: 56, decomp: "2^3 \\times 7", wrong: ["4 \\times 14", "2^2 \\times 14", "8 \\times 7"] },
{ n: 60, decomp: "2^2 \\times 3 \\times 5", wrong: ["4 \\times 15", "6 \\times 10", "2 \\times 30"] },
{ n: 72, decomp: "2^3 \\times 3^2", wrong: ["8 \\times 9", "2^4 \\times 3", "6 \\times 12"] },
{ n: 75, decomp: "3 \\times 5^2", wrong: ["3 \\times 25", "15 \\times 5", "9 \\times 5"] },
{ n: 80, decomp: "2^4 \\times 5", wrong: ["16 \\times 5", "2^3 \\times 10", "4 \\times 20"] },
{ n: 84, decomp: "2^2 \\times 3 \\times 7", wrong: ["4 \\times 21", "2 \\times 42", "6 \\times 14"] },
{ n: 90, decomp: "2 \\times 3^2 \\times 5", wrong: ["9 \\times 10", "2 \\times 45", "3 \\times 30"] },
{ n: 96, decomp: "2^5 \\times 3", wrong: ["32 \\times 3", "2^4 \\times 6", "4 \\times 24"] },
{ n: 100, decomp: "2^2 \\times 5^2", wrong: ["4 \\times 25", "10^2", "2 \\times 50"] },
{ n: 108, decomp: "2^2 \\times 3^3", wrong: ["4 \\times 27", "2 \\times 54", "6 \\times 18"] },
{ n: 120, decomp: "2^3 \\times 3 \\times 5", wrong: ["8 \\times 15", "4 \\times 30", "2^2 \\times 30"] },
{ n: 140, decomp: "2^2 \\times 5 \\times 7", wrong: ["4 \\times 35", "10 \\times 14", "2 \\times 70"] },
{ n: 144, decomp: "2^4 \\times 3^2", wrong: ["16 \\times 9", "12^2", "2^3 \\times 3^3"] },
{ n: 150, decomp: "2 \\times 3 \\times 5^2", wrong: ["6 \\times 25", "10 \\times 15", "2 \\times 75"] },
{ n: 180, decomp: "2^2 \\times 3^2 \\times 5", wrong: ["4 \\times 45", "9 \\times 20", "6 \\times 30"] },
{ n: 200, decomp: "2^3 \\times 5^2", wrong: ["8 \\times 25", "4 \\times 50", "2 \\times 100"] }
];
const build = () => {
const P = [2, 3, 5, 7, 11];
let e, n;
do { e = [this.randInt(0, 4), this.randInt(0, 3), this.randInt(0, 2), this.randInt(0, 1), this.randInt(0, 1)]; n = P.reduce((a, p, i) => a * p ** e[i], 1); }
while (n < 20 || n > 400 || e.filter(x => x > 0).length < 2 || e.reduce((a, b) => a + b, 0) < 3);
const tex = ex => P.map((p, i) => (ex[i] ? (ex[i] > 1 ? `${p}^${ex[i]}` : `${p}`) : null)).filter(Boolean).join(' \\times ');
const used = P.map((p, i) => i).filter(i => e[i] > 0);
const i0 = used.find(i => e[i] >= 2) ?? used[0], i1 = used.find(i => i !== i0);
const merged = [...e]; merged[i0]--; merged[i1]--;
const w1 = `${P[i0] * P[i1]}${merged.some(x => x > 0) ? ' \\times ' + tex(merged) : ''}`;
const bump = [...e]; const j = this.randChoice(used); bump[j] += e[j] > 1 && this.randInt(0, 1) ? -1 : 1;
const w2 = tex(bump);
const a = P[used[0]] ** e[used[0]], b = n / a;
const w3 = `${a * P[used[1]]} \\times ${b / P[used[1]]}`;
const wrong = [...new Set([w1, w2, w3])].filter(w => w !== tex(e) && !/\\times 1$/.test(w));
return wrong.length === 3 ? { n, decomp: tex(e), wrong } : build();
};
const item = this.randInt(0, 1) ? this.randChoice(list) : build();
const correct = `$${item.decomp}$`;
const opts = this.shuffle([correct, ...item.wrong.map(w => `$${w}$`)]);
return {
chapterId: 'N5',
tier: 2,
title: "Décomposition en facteurs premiers",
statement: `Quelle est la décomposition en produit de facteurs premiers de $${item.n}$ ?`,
type: 'mcq',
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: "Divise successivement par 2, puis par 3, 5... Tous les facteurs doivent être des nombres premiers.",
solution: `On divise successivement par les plus petits nombres premiers possibles : ${(() => { const s = []; let m = item.n; for (const p of [2, 3, 5, 7, 11]) while (m % p === 0) { s.push(`$${m} \\div ${p} = ${m / p}$`); m /= p; } return s.join(' ; '); })()}.\n$$${item.n} = ${item.decomp}$$\nLes autres propositions contiennent un facteur qui n'est pas premier, ou ne sont pas égales à $${item.n}$.`
};
} else if (t === 3) {
const coprimePairs = [
[2, 3], [3, 4], [2, 5], [3, 5], [4, 5],
[3, 7], [4, 7], [5, 7], [3, 8], [5, 8],
[4, 9], [5, 9], [7, 9], [5, 11], [7, 11]
];
const [sN, sD] = this.randChoice(coprimePairs);
const pgcd = this.randChoice([12, 14, 15, 18, 20, 24, 28, 30, 36, 42, 45, 50, 60]);
const num = sN * pgcd;
const den = sD * pgcd;
return {
chapterId: 'N5',
tier: 3,
title: "Fraction irréductible via décomposition",
statement: `Rendre irréductible la fraction suivante en décomposant en facteurs premiers :\n$$F = \\frac{${num}}{${den}}$$`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 2/3",
hint1: `Décompose ${num} et ${den} en facteurs premiers puis simplifie les facteurs communs (ou divise par leur plus grand diviseur commun, ${pgcd}).`,
solution: `$${num} = ${this._h3a_factTex(num)}$ et $${den} = ${this._h3a_factTex(den)}$.\nLe produit des facteurs premiers communs est $${this._h3a_factTex(pgcd)} = ${pgcd}$ : c'est le plus grand diviseur commun.\n$$F = \\frac{${num} \\div ${pgcd}}{${den} \\div ${pgcd}} = \\frac{${sN}}{${sD}}$$`
};
} else {
const vtype = this.randChoice(['pavage', 'fleuriste']);
if (vtype === 'pavage') {
const mults = [12, 14, 15, 18, 20, 24, 25, 30, 36];
const g = this.randChoice(mults);
const [a, b] = this.randChoice([[3, 4], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [5, 6], [5, 8], [7, 8], [3, 8], [4, 9], [5, 9], [7, 9], [8, 9], [6, 7], [3, 10], [7, 10], [3, 11], [4, 11], [5, 11]]);
const L = a * g;
const l = b * g;
const tilesCount = a * b;
return {
chapterId: 'N5',
tier: 4,
title: "Défi Seconde : Pavage d'un rectangle par des dalles maximales",
statement: `Un panneau rectangulaire de dimensions $L = ${Math.max(L, l)}\\text{ cm}$ et $l = ${Math.min(L, l)}\\text{ cm}$ doit être recouvert entièrement de dalles carrées identiques, les plus grandes possibles, sans découpe.\nLe côté maximal d'une dalle est le plus grand diviseur commun de $${Math.max(L, l)}$ et $${Math.min(L, l)}$, soit $${g}\\text{ cm}$.\n**Combien de dalles faudra-t-il au total pour couvrir tout le panneau ?**`,
type: 'exact',
answer: String(tilesCount),
hint1: `En longueur, on place $\\frac{${Math.max(L, l)}}{${g}} = ${Math.max(a, b)}$ dalles. En largeur, on place $\\frac{${Math.min(L, l)}}{${g}} = ${Math.min(a, b)}$ dalles. Multiplie les deux.`,
solution: `1. Côté d'une dalle : $${g}\\text{ cm}$, le plus grand diviseur commun des deux dimensions.\n2. Nombre de dalles : $\\frac{${Math.max(L, l)}}{${g}} \\times \\frac{${Math.min(L, l)}}{${g}} = ${Math.max(a, b)} \\times ${Math.min(a, b)} = ${tilesCount}\\text{ dalles}$.`
};
} else {
const g = this.randChoice([12, 14, 15, 18, 20, 24, 28, 30]);
const [p1, p2] = this.randChoice([[3, 4], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [5, 6], [5, 8], [7, 8], [3, 8], [4, 9], [5, 9], [7, 9], [8, 9]]);
const [a, b] = this.randChoice([true, false]) ? [p1, p2] : [p2, p1];
const nRoses = a * g;
const nTulipes = b * g;
return {
chapterId: 'N5',
tier: 4,
title: "Défi : composition de bouquets identiques",
statement: `Un fleuriste dispose de $${nRoses}$ roses et $${nTulipes}$ tulipes. Il souhaite composer le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs.\n**Quel est le nombre maximal de bouquets qu'il peut réaliser ?**`,
type: 'exact',
answer: String(g),
hint1: `Le nombre de bouquets doit diviser à la fois $${nRoses}$ et $${nTulipes}$ : cherche leur plus grand diviseur commun.`,
solution: `Le nombre de bouquets doit diviser $${nRoses}$ et $${nTulipes}$. Or $${nRoses} = ${g} \\times ${a}$ et $${nTulipes} = ${g} \\times ${b}$, et $${a}$ et $${b}$ n'ont pas d'autre diviseur commun que $1$ : le plus grand diviseur commun est $${g}$.\nChaque bouquet contiendra alors $${a}$ roses et $${b}$ tulipes.`
};
}
}
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N5() {
const cas = rnd(1, 3), produit = (n) => { const l = []; for (let d = 2; n > 1; d++) { let j = 0; while (n % d === 0) { n /= d; j++; } if (j) l.push(j > 1 ? `${d}^${j}` : `${d}`); } return l.join(' \\times '); };
if (cas === 1) {
const n = pick([78, 98, 110, 114, 130, 138, 154, 170, 174, 190, 230, 290]), h = n / 2, f = h - 5;
return {
type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${n}$ en produit de facteurs premiers.`, fausse: 1,
lignes: [`$${n} = 2 \\times ${f}$`, `$${f} = ${produit(f)}$`, `La décomposition est $${n} = ${produit(2 * f)}$.`],
pourquoi: `$2 \\times ${f} = ${2 * f}$, et non $${n}$ : une retenue a été oubliée dans la division par $2$.`,
correction: `$${n} = 2 \\times ${h} = ${produit(n)}$.`,
demande: `Quel est le plus grand facteur premier de $${n}$ ?`, reponse: parseInt(produit(n).split(' ').pop(), 10), cible: `grandPremier(${n})`,
indice: 'Vérifie chaque égalité : effectue le produit de droite.', indice2: `Combien font $2 \\times ${f}$ ?`
};
}
if (cas === 3) {
const [a, b, r] = pick([[2, 3, 3], [2, 3, 5], [2, 3, 7], [2, 3, 11], [3, 3, 3], [3, 3, 5], [2, 4, 3], [2, 4, 5]]), n = 2 ** (a + b) * r;
return {
type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${n}$ en produit de facteurs premiers.`, fausse: 3,
lignes: [`$${n} = ${2 ** a} \\times ${2 ** b * r}$`, `$${n} = 2^${a} \\times 2^${b} \\times ${r}$`, `La décomposition est $${n} = 2^${a * b} \\times ${r}$.`],
pourquoi: `$2^${a} \\times 2^${b}$ contient $${a}$ facteurs $2$, puis encore $${b}$ : cela fait $${a + b}$ facteurs $2$, et non $${a * b}$.`,
correction: `$${n} = 2^${a + b} \\times ${r}$.`,
demande: `Quel est l'exposant du facteur premier $2$ dans la décomposition de $${n}$ ?`, reponse: a + b, cible: `${a} + ${b}`,
indice: 'Compte les facteurs $2$ un par un à chaque ligne.', indice2: `Combien de facteurs $2$ y a-t-il dans $2^${a}$ ? Et dans $2^${b}$ ?`
};
}
const [m, p, q] = pick([[21, 3, 7], [51, 3, 17], [57, 3, 19], [39, 3, 13], [91, 7, 13], [49, 7, 7], [33, 3, 11], [87, 3, 29]]);
const k = pick([2, 4, 8]), e = Math.log2(k), N = k * m;
return {
type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${N}$ en produit de facteurs premiers.`, fausse: 2,
lignes: [`$${N} = ${k} \\times ${m}$`, { t: `$${m}$ est un nombre premier, car il n'est pas dans les tables de $2$ et de $5$.`, c: `premier(${m}) = 1` }, { t: `La décomposition est $${N} = 2${e > 1 ? `^${e}` : ''} \\times ${m}$.`, c: `premier(${m}) = 1` }],
pourquoi: `$${m} = ${p} \\times ${q}$ : il faut essayer **tous** les nombres premiers dont le carré ne dépasse pas $${m}$.`,
correction: `$${N} = 2${e > 1 ? `^${e}` : ''} \\times ${p === q ? `${p}^2` : `${p} \\times ${q}`}$.`,
demande: `Quel est le plus grand facteur premier de $${N}$ ?`, reponse: q, cible: `grandPremier(${N})`,
indice: 'Essaie les divisions par $3$, par $7$, par $11$…', indice2: 'Critère : un nombre est divisible par $3$ si la somme de ses chiffres l\'est.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const p = (n) => (n < 0 ? `(${n})` : `${n}`);
const ordre = (o) => {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_N5(tier) {
if (tier < 2 || tier > 3) return null;
return tier === 2 ? ordre({
sujet: 'On veut démontrer que la somme de trois entiers consécutifs est toujours un multiple de $3$. Les étapes sont mélangées.',
etapes: ['On note $n$ le plus petit des trois entiers.', 'Les deux entiers suivants sont alors $n + 1$ et $n + 2$.', 'La somme des trois entiers est $n + (n + 1) + (n + 2) = 3n + 3$.', 'On factorise ce résultat par $3$ : on obtient $3(n + 1)$.', '$n + 1$ est un entier, donc la somme est bien un multiple de $3$.'],
retenir: 'Pour démontrer qu\'un nombre est un multiple de $3$, on l\'écrit sous la forme $3 \\times$ (un entier).'
}) : ordre({
sujet: 'On veut démontrer que la somme de deux nombres impairs est toujours paire. Les étapes sont mélangées.',
etapes: ['On choisit deux nombres impairs quelconques.', 'Comme ils sont impairs, ils s\'écrivent $2n + 1$ et $2p + 1$, où $n$ et $p$ sont des entiers.', 'Leur somme est $(2n + 1) + (2p + 1) = 2n + 2p + 2$.', 'On factorise cette somme par $2$ : on obtient $2(n + p + 1)$.', '$n + p + 1$ est un entier, donc la somme est un multiple de $2$ : elle est paire.'],
retenir: 'Des exemples ne suffisent pas : le calcul littéral traite tous les nombres impairs à la fois. On prend deux lettres, car les deux nombres peuvent être différents.'
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const nb = G.atelier.nb;
const liste = G.atelier.liste;
const exo = G.atelier.exo;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const cercle = G.atelierFigures.cercle;
const fleche = G.atelierFigures.fleche;
const polygone = G.atelierFigures.polygone;
const cote = G.atelierFigures.cote;
const plan = G.atelierFigures.plan;
const milieu = G.atelierFigures.milieu;
const pgcd = (a, b) => G.gcd(a, b), ppcm = (a, b) => a * b / pgcd(a, b);
const diviseurs = (n) => { const D = []; for (let d = 1; d <= n; d++) if (n % d === 0) D.push(d); return D; };
const ppd = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
const premier = (n) => n > 1 && ppd(n) === n;
const facteurs = (n) => { const F = []; while (n > 1) { const p = ppd(n), f = F.find((x) => x[0] === p); if (f) f[1]++; else F.push([p, 1]); n /= p; } return F; };
const dec = (F) => F.map(([p, k]) => (k > 1 ? `${p}^${k}` : `${p}`)).join(' \\times ');
const enumerer = (l) => liste(l.map((x) => `$${x}$`));
const trier = (juste, L) => { const vus = new Set([String(juste)]); return L.map((f) => ({ a: [].concat(f.a).map(String).filter((x) => !vus.has(x) && vus.add(x)), m: f.m })).filter((f) => f.a.length); };
const choix = (t) => new RegExp(`^${t.replace(/\$/g, '').replace(/[\\^{}]/g, '\\$&')}$`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_N5(q, o) {
const N = o.nombres(q.statement), [a, b] = N, rep = Number(q.answer), e = Math.floor(a / b), r = a % b;
if (/^Décomposition en (?:produit de )?facteurs premiers$/.test(q.title)) {
const n = N[N.length - 1];
return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
const F = t.replace(/[${}\s]/g, '').split('\\times').map((s) => s.split('^').map(Number)), v = F.reduce((s, [p, k]) => s * Math.pow(p, k || 1), 1), faux = F.find(([p]) => !premier(p));
return { a: choix(t), m: v !== n ? `Effectue ce produit : il vaut $${nb(v)}$, et non $${n}$.` : `Le produit est bon, mais $${faux[0]}$ n'est pas un nombre premier : on peut encore le décomposer.` };
});
}
const erreurs = () => {
switch (q.title) {
case 'Reste d\'une division euclidienne':
return [
{ a: e, m: `C'est le quotient : le nombre de fois où l'on peut prendre $${b}$. On demande ce qui reste ensuite.` },
{ a: r + b, m: `Un reste est toujours plus petit que le diviseur $${b}$. Ici, on peut encore prendre $${b}$ une fois.` },
{ a: r ? b - r : [], m: 'C\'est ce qui manque pour atteindre le multiple suivant. Le reste se compte à partir du multiple juste en dessous.' }
];
case 'Liste des diviseurs': case 'Défi : compter les diviseurs grâce à la décomposition': {
const E = facteurs(a).map((f) => f[1]), flou = /^Défi/.test(q.title) && [E.reduce((s, k) => s * k, 1), E.reduce((s, k) => s + k + 1, 0)].includes(Math.ceil(rep / 2));
return [
{ a: rep - 2, m: `Il en manque. As-tu pensé à $1$ et à $${nb(a)}$ ? Ils comptent parmi les diviseurs.` },
{ a: Math.ceil(rep / 2), m: flou ? 'Chaque facteur premier peut aussi être absent du diviseur : cela fait un choix de plus que son exposant. Multiplie ensuite ces nombres de choix entre eux.' : `Tu as compté les produits de deux nombres. Chaque produit donne deux diviseurs, ${rep % 2 ? 'sauf celui dont les deux facteurs sont égaux' : 'un de chaque côté du signe $\\times$'}.` },
{ a: rep % 2 ? rep + 1 : [], m: 'Un des produits est un carré : ses deux facteurs sont égaux, ce diviseur ne compte qu\'une fois.' },
...(/^Défi/.test(q.title) ? [
{ a: E.reduce((s, k) => s * k, 1), m: 'Tu as multiplié les exposants. Chaque facteur premier peut aussi être absent du diviseur : cela fait un choix de plus à chaque fois.' },
{ a: E.reduce((s, k) => s + k + 1, 0), m: 'Tu as additionné les nombres de choix. Chaque choix pour un facteur se combine avec tous les autres : ils se multiplient.' }
] : []),
{ a: rep - 1, m: rep % 2 ? `Il en manque. Un nombre multiplié par lui-même donne aussi $${nb(a)}$ : l'as-tu compté ?` : 'Il en manque. Range-les par deux : chaque diviseur va avec un autre, et leur produit redonne le nombre de départ.' }
];
}
case 'Critère de divisibilité par 3': case 'Critère de divisibilité par 9': {
if (q.options) return [];
const s = q.statement.match(/(\d)\\,(\d)\\,\\star\\,(\d)/).slice(1).reduce((t, c) => t + Number(c), 0), m = /9/.test(q.title) ? 9 : 3, chiffres = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
return [
{ a: chiffres.filter((d) => (s + d) % m === 0), m: 'Ce chiffre convient, mais ce n\'est pas le plus petit possible.' },
{ a: s, m: `C'est la somme des chiffres connus. Cherche ce qu'il faut lui ajouter pour tomber dans la table de $${m}$.` },
{ a: chiffres, m: `Ajoute ce chiffre aux trois autres : la somme obtenue n'est pas dans la table de $${m}$.` }
];
}
case 'Critères de divisibilité': {
const s = String(a).split('').reduce((t, c) => t + Number(c), 0), fin = `Ce nombre finit par $${a % 10}$. `;
return [
{ a: 2, m: `${fin}Un multiple de $2$ finit par $0$, $2$, $4$, $6$ ou $8$.` }, { a: 5, m: `${fin}Un multiple de $5$ finit par $0$ ou par $5$.` }, { a: 10, m: `${fin}Un multiple de $10$ finit par $0$.` },
...[3, 9].map((d) => ({ a: d, m: `La somme des chiffres vaut $${s}$ : elle n'est pas dans la table de $${d}$.` })),
{ a: 4, m: `Pour $4$, on regarde le nombre formé par les deux derniers chiffres${a % 100 === Number(q.options[q.correctIndex]) ? '' : `. Ici, c'est $${a % 100}$`} : il n'est pas dans la table de $4$.` }
];
}
case 'Reconnaissance d\'un nombre premier': case 'Reconnaissance d\'un nombre composé':
return q.options.map((t) => {
const lu = (s) => Number(s.replace(/\D/g, '')), n = lu(t), d = ppd(n), k = n / d, fait = k > 9 && k === lu(q.options[q.correctIndex]) ? `$${n}$ est dans la table de $${d}$` : `$${n} = ${d} \\times ${k}$`;
return { a: t, m: n === 1 ? '$1$ n\'a qu\'un seul diviseur, lui-même. Un nombre premier en a exactement deux.'
: premier(n) ? `Essaie de diviser $${n}$ par $2$, $3$, $5$ et $7$ : on ne trouve aucun autre diviseur que $1$ et lui-même. Il est premier.`
: `${fait} : ce nombre a d'autres diviseurs que $1$ et lui-même. Il n'est pas premier.` };
});
case 'Problème de division euclidienne':
return /complètes obtient/.test(q.statement)
? [{ a: e + 1, m: 'La dernière n\'est pas pleine. La question porte seulement sur celles qui sont complètes.' }, { a: r, m: 'C\'est ce qui reste à la fin. On demande combien sont complètes : c\'est le quotient.' },
{ a: [o.decimal(a / b, 1), o.decimal(a / b, 2)], m: 'Une division euclidienne s\'arrête à un quotient entier : on ne compte pas un morceau.' }]
: [{ a: e, m: 'C\'est le nombre de groupes complets, le quotient. On demande ce qui reste.' }, { a: b - r, m: 'C\'est ce qui manque pour en remplir encore une. On demande ce qui reste à la fin.' }];
case 'Exposant dans une décomposition en facteurs premiers':
return [
{ a: rep > 1 ? rep - 1 : [], m: `Le quotient obtenu est encore divisible par $${b}$ : la division n'est pas finie.` },
{ a: facteurs(a).map((f) => f[1]), m: `C'est l'exposant d'un autre facteur premier. On demande combien de fois $${b}$ apparaît.` },
{ a: Math.pow(b, rep), m: `C'est la valeur de la puissance. L'exposant est le nombre de facteurs $${b}$.` }
];
case 'Plus petit diviseur premier':
return [
{ a: 1, m: '$1$ divise tous les entiers, mais il n\'est pas premier : il n\'a qu\'un seul diviseur.' },
{ a: a, m: `$${a}$ n'est pas premier : continue les essais avec les nombres premiers suivants.` },
{ a: a / rep, m: `Ce nombre divise bien $${a}$, mais il existe un diviseur premier plus petit.` },
{ a: [2, 3, 5, 7, 11, 13, 17, 19, 23].filter((p) => a % p), m: 'Pose la division par ce nombre : elle ne tombe pas juste. Ce n\'est donc pas un diviseur.' }
];
case 'Trouver l\'erreur : décomposition en facteurs premiers':
return [1, 2, 3].filter((i) => i !== rep).map((i) => ({ a: [i, `ligne ${i}`], m: i < rep || (rep === 1 && i === 2) ? 'Refais le calcul de cette ligne : elle est juste. Vérifie les autres de la même façon.' : 'Cette ligne reprend une erreur faite plus haut. On demande la **première** ligne fausse.' }));
case 'Corriger l\'erreur : décomposition en facteurs premiers': {
const lu = (re) => (q.statement.match(re) || []).slice(1).map(Number), [i, j] = lu(/2\^(\d) \\times 2\^(\d)/), [c] = lu(/\$(\d+)\$ est un nombre premier/), [f] = lu(/= 2 \\times (\d+)\$/);
return i ? [
{ a: i * j, m: 'C\'est l\'exposant de la dernière ligne, qui est fausse. Compte les facteurs $2$ un par un.' },
{ a: [i, j], m: 'Il y a des facteurs $2$ dans les deux nombres de la première ligne : il faut tous les compter.' }
] : [
{ a: c || [], m: 'Ce nombre n\'est pas premier. Ne t\'arrête pas aux tables de $2$ et de $5$ : essaie les nombres premiers suivants.' },
{ a: facteurs(a).map((x) => x[0]), m: 'C\'est bien un facteur premier du nombre de départ, mais il en existe un plus grand.' },
{ a: facteurs(f || 1).map((x) => x[0]), m: 'Ce facteur vient d\'une ligne fausse. Vérifie chaque égalité en effectuant le produit.' }
];
}
case 'Fraction irréductible via décomposition': {
const [[n, d]] = o.fractions(q.statement);
return [{ a: pgcd(n, d), m: 'C\'est le plus grand diviseur commun. Il reste à diviser le numérateur et le dénominateur par ce nombre.' }];
}
case 'Problème de multiples communs': {
const [, x, y] = N, m = ppcm(x, y);
return [
{ a: x * y, m: 'Le produit est bien un multiple commun, mais il existe un multiple commun plus petit.' },
{ a: [2 * m, 3 * m], m: 'Cela se reproduit bien à ce moment-là, mais ce n\'est pas la première fois.' },
{ a: x + y, m: 'Tu as additionné les deux durées. Vérifie : ce nombre est-il dans la table de chacune ?' },
{ a: pgcd(x, y), m: 'C\'est un diviseur commun : il est plus petit que les deux durées. Ici, on cherche un multiple des deux.' }
];
}
case 'Plus grand diviseur commun par décomposition':
return [
{ a: diviseurs(rep), m: 'Ce nombre divise bien les deux, mais il reste au moins un facteur premier commun : il existe un diviseur commun plus grand.' },
{ a: ppcm(a, b), m: 'C\'est un multiple commun, plus grand que les deux nombres. Un diviseur commun ne peut pas les dépasser.' },
{ a: [a / rep, b / rep], m: 'C\'est ce qui reste quand on a enlevé les facteurs communs. On demande le produit des facteurs communs.' }
];
case 'Compléter pour obtenir un carré parfait': {
const n = N[1];
return [
{ a: 1, m: `$${n}$ n'est pas déjà un carré : dans sa décomposition, un exposant au moins est impair.` },
{ a: n, m: `$${n} \\times ${n}$ est bien un carré, mais un nombre plus petit suffit.` },
{ a: Math.round(Math.sqrt(n * rep)), m: 'C\'est le nombre dont on obtient le carré. On demande par combien il faut multiplier.' },
{ a: [4 * rep, 9 * rep], m: 'Avec ce nombre, on obtient bien un carré, mais un nombre plus petit suffit.' }
];
}
case 'Défi type brevet : partage équitable': {
const g = pgcd(a, b);
return [
{ a: g, m: 'C\'est le nombre de lots. On demande ce que contient chacun.' },
{ a: (a + b) / g - rep, m: 'Ce nombre est le contenu pour l\'autre sorte d\'objet. Relis la question.' },
{ a: (a + b) / g, m: 'C\'est le nombre total d\'objets dans un lot. La question porte sur une seule sorte.' },
{ a: g % 2 ? [] : 2 * rep, m: 'Avec ce contenu, on ferait moins de lots que possible : on peut encore partager chacun en deux.' }
];
}
case 'Défi : composition de bouquets identiques': case 'Problème de sachets identiques':
return [
{ a: diviseurs(rep).slice(1), m: 'Avec ce nombre, il ne reste rien : le partage est possible, mais on peut en faire davantage.' },
{ a: [a / rep, b / rep, (a + b) / rep], m: 'C\'est ce que contient chacun. On demande combien on peut en préparer.' },
{ a: [ppcm(a, b), a * b], m: 'C\'est un multiple commun, plus grand que les deux quantités. Pour partager, on cherche un diviseur commun.' }
];
case 'Défi Seconde : Pavage d\'un rectangle par des dalles maximales': {
const g = N[N.length - 1], x = a / g, y = b / g;
return [
{ a: x + y, m: `Tu as additionné. Il y a $${Math.min(x, y)}$ rangées, avec le même nombre de dalles dans chacune.` },
{ a: g, m: 'C\'est le côté d\'une dalle. On demande combien il en faut.' },
{ a: a * b / g, m: 'Tu as divisé l\'aire par le côté d\'une dalle. On divise par l\'aire d\'une dalle, ou on compte les rangées.' }
];
}
case 'Défi : vrai ou faux en arithmétique':
return [{ a: 'vrai', m: `Des exemples qui marchent ne suffisent pas. ${/41/.test(q.statement) ? 'Choisis $n$ pour que $n^2$, $n$ et $41$ aient un même facteur premier.' : 'Essaie des cas particuliers : le nombre $2$, un multiple commun, un nombre répété.'}` },
{ a: 'faux', m: 'Pour dire que c\'est faux, il faut un contre-exemple. En as-tu trouvé un ? Sinon, écris les nombres avec une lettre.' }];
case 'Défi : Une formule à nombres premiers ?':
return [{ a: 11, m: 'Pour $n = 11$, on obtient bien un multiple de $11$. Mais il existe un nombre $n$ plus petit qui convient.' },
{ a: 121, m: 'C\'est la valeur de l\'expression. On demande le nombre $n$ choisi au départ.' }];
default: return [];
}
};
return trier(q.options ? q.options[q.correctIndex] : q.answer, erreurs());
},
familles_N5() {
return {
1: [
() => {
const [p, k, r, s] = cherche(() => [pick([2, 3, 5, 7]), pick([2, 3, 5, 7]), pick([2, 3, 5, 7]), pick([2, 3, 5])],
([x, y, z, t]) => x * y !== z * t && x + y !== x * y && z + t !== z * t && x * y * z * t <= 450 && ![54, 90].includes(x * y * z * t));
const g = p * k, d = r * s, n = g * d, cache = pick(['haut', 'milieu', 'milieu', 'bas', 'bas']), col = rnd(0, 1), i = rnd(0, 1);
const etage = [g, d], bas = [[p, k], [r, s]], cle = (z, j, m) => cache === z && (j === undefined || j === col) && (m === undefined || m === i);
const mot = (z, v, j, m) => (cle(z, j, m) ? '?' : v), noeud = (x, y, z, v, j, m, t) => T(x, y, mot(z, v, j, m), { t, g: 800, c: cle(z, j, m) ? C.rouge : C.encre });
let f = noeud(120, 0, 'haut', n, undefined, undefined, 20);
etage.forEach((v, j) => {
const X = j ? 188 : 52;
f += L(120, 8, X, 44, { c: C.gris }) + noeud(X, 66, 'milieu', v, j, undefined, 18);
bas[j].forEach((w, m) => { const Y = X + (m ? 30 : -30); f += L(X, 74, Y, 104, { c: C.gris }) + cercle(Y, 122, 17, { fond: C.bleu, f: 0.2, c: C.bleu }) + noeud(Y, 128, 'bas', w, j, m, 17); });
});
const rep = cache === 'haut' ? n : cache === 'milieu' ? etage[col] : bas[col][i], M = etage[col], voisin = bas[col][1 - i];
return exo({
title: 'Compléter un arbre de facteurs', skill: 'Écrire un nombre comme un produit',
statement: `Dans cet arbre, chaque nombre est le **produit** des deux nombres placés juste en dessous.${fig(`Arbre de facteurs. En haut : ${mot('haut', n)}. En dessous, à gauche : ${mot('milieu', g, 0)}, à droite : ${mot('milieu', d, 1)}. Sous le nombre de gauche : ${mot('bas', p, 0, 0)} et ${mot('bas', k, 0, 1)}. Sous le nombre de droite : ${mot('bas', r, 1, 0)} et ${mot('bas', s, 1, 1)}.`, f)}Quel nombre faut-il écrire à la place du point d'interrogation ?`,
answer: String(rep), hint1: 'Repère les branches qui touchent le point d\'interrogation : elles relient un produit à ses deux facteurs.',
hint2: cache === 'haut' ? `Les deux nombres placés juste en dessous sont $${g}$ et $${d}$.` : cache === 'milieu' ? `Les deux nombres placés juste en dessous sont $${bas[col][0]}$ et $${bas[col][1]}$.` : `Par combien faut-il multiplier $${voisin}$ pour obtenir $${M}$ ?`,
solution: `${cache === 'haut' ? `$${g} \\times ${d} = ${n}$` : cache === 'milieu' ? `$${bas[col][0]} \\times ${bas[col][1]} = ${M}$` : `$${voisin} \\times ${rep} = ${M}$`} : le nombre caché est $${rep}$.\n\nLes nombres entourés sont premiers. L'arbre donne la décomposition $${n} = ${dec(facteurs(n))}$.`,
fautes: cache === 'bas' ? (M - voisin === rep ? [] : [{ a: String(M - voisin), m: `Tu as cherché une somme. Dans cet arbre, $${M}$ est le **produit** des deux nombres du dessous.` }])
: [{ a: String(cache === 'haut' ? g + d : bas[col][0] + bas[col][1]), m: 'Tu as additionné les deux nombres du dessous. Dans un arbre de facteurs, on les multiplie.' }]
});
},
() => {
const [a, b] = cherche(() => [rnd(4, 9), rnd(4, 12)], ([x, y]) => x !== y), n = a * b, c = pick([3, 4, 5, 6, 7, 8, 9].filter((k) => k !== a && k !== b));
const u = `$${n} = ${a} \\times ${b}$`, reste = n % c;
return multi({
titre: 'Multiple ou diviseur : juger des phrases', competence: 'Employer les mots multiple et diviseur', sujet: `On sait que ${u}.`,
question: 'Quelles phrases sont justes ?',
propositions: [
pick([{ t: `$${a}$ est un diviseur de $${n}$.`, v: 1, p: `Le produit ${u} le montre : le reste de la division de $${n}$ par $${a}$ est nul.` }, { t: `$${n}$ est un multiple de $${b}$.`, v: 1, p: `$${n}$ est dans la table de $${b}$, car ${u}.` }]),
pick([{ t: `$${n}$ est un diviseur de $${a}$.`, v: 0, p: `C'est $${a}$ qui est un diviseur de $${n}$. Un diviseur ne peut pas être plus grand que le nombre.` }, { t: `$${b}$ est un multiple de $${n}$.`, v: 0, p: `C'est $${n}$ qui est un multiple de $${b}$. Un multiple non nul ne peut pas être plus petit que le nombre.` }]),
pick([{ t: `$1$ est un diviseur de $${n}$.`, v: 1, p: `$${n} = 1 \\times ${n}$ : $1$ divise tous les entiers.` }, { t: `$${n}$ est un multiple de $${n}$.`, v: 1, p: `$${n} = ${n} \\times 1$ : un nombre est toujours un multiple de lui-même.` }, { t: `$${n}$ est un multiple de $1$ seulement.`, v: 0, p: `C'est aussi un multiple de $${a}$ et de $${b}$.` }]),
{ t: `$${c}$ est un diviseur de $${n}$.`, v: reste ? 0 : 1, p: reste ? `$${n} = ${c} \\times ${(n - reste) / c} + ${reste}$ : le reste n'est pas nul.` : `$${n} = ${c} \\times ${n / c}$ : le reste est nul.` }
],
indice: 'Lis chaque phrase en entier : quel nombre est dans la table de l\'autre ?', indice2: 'Un diviseur ne dépasse pas le nombre. Un multiple non nul est au moins aussi grand que lui.'
});
},
() => {
const m = pick([6, 8, 10, 14, 15]), nombre = pick([1, 1, 2, 2, 3, 3, 4, 4, 5]);
const n = pick([[], [7, 11, 13, 17, 19, 23, 29, 31], [9, 21, 22, 25, 26, 27, 33, 35], [12, 16, 18, 20, 28, 32, 45, 50], [24, 30, 42, 54, 56], [36, 48]][nombre]);
const produits = (x) => diviseurs(x).filter((d) => d * d <= x).map((d) => [d, x / d]), [, [h, l]] = produits(m), u = Math.min(20, 300 / m);
let f = '';
for (let i = 0; i < m; i++) f += rect(i * u, 0, u, u, { fond: C.bleu, f: 0.25, c: C.bleu, w: 1.4 }) + rect((i % l) * u, 34 + Math.floor(i / l) * u, u, u, { fond: C.orange, f: 0.3, c: C.orange, w: 1.4 });
const P = produits(n).map((x) => x.join(' \\times ')), carre = Number.isInteger(Math.sqrt(n));
return exo({
title: 'Former des rectangles avec des carreaux', skill: 'Trouver tous les diviseurs d\'un nombre',
statement: `Avec $${m}$ carreaux, on peut former deux rectangles pleins : $1 \\times ${m}$ et $${h} \\times ${l}$.${fig(`Deux rectangles formés de ${m} carreaux chacun : un bleu, 1 rangée de ${m} ; un orange, ${h} rangées de ${l}.`, f)}Combien de rectangles pleins différents peut-on former avec $${n}$ carreaux ? Il faut **tous** les utiliser. Un rectangle tourné compte pour le même.`,
answer: String(nombre), hint1: `Le nombre de rangées et le nombre de carreaux par rangée ont pour produit $${n}$.`,
hint2: `Commence par $1 \\times ${n}$. Puis essaie $2$ rangées, $3$ rangées, et ainsi de suite.`,
solution: `On cherche les produits égaux à $${n}$ : $${P.join('$, $')}$.\n\n${nombre === 1 ? `$${n}$ est un nombre premier : ses seuls diviseurs sont $1$ et $${n}$. On ne peut former qu'**un** rectangle, une seule rangée.` : `On peut former **$${nombre}$** rectangles différents${carre ? ', en comptant le carré : c\'est un rectangle particulier' : ''}.`}`,
fautes: [
{ a: String(nombre - 1), m: carre ? 'Il en manque. As-tu pensé à la rangée unique ? Et au carré ? C\'est un rectangle particulier.' : nombre === 1 ? `Une rangée unique, $1 \\times ${n}$, est aussi un rectangle.` : `Il en manque. As-tu compté la rangée unique, $1 \\times ${n}$ ? Si oui, essaie d'autres nombres de rangées, sans en sauter.` },
{ a: String(diviseurs(n).length), m: 'Tu as compté les rectangles debout et couchés. Un rectangle tourné compte pour le même.' }
]
});
}
],
2: [
() => {
const [d0, lignes] = pick([[1, 3], [21, 3], [51, 3], [71, 3], [1, 4], [11, 4], [21, 4], [41, 4], [61, 4], [1, 5], [11, 5], [21, 5], [31, 5], [51, 5]]);
const P = pick([[2, 3, 5], [2, 3, 5], [2, 3]]), fin = d0 + 10 * lignes - 1, u = 32, restent = [];
let f = '';
for (let n = d0; n <= fin; n++) {
const x = (n - 1) % 10 * u, y = Math.floor((n - d0) / 10) * u, barre = P.some((p) => n % p === 0 && n !== p);
if (!barre) restent.push(n);
f += rect(x, y, u, u, { c: C.gris, w: 0.8 }) + (barre ? L(x + 6, y + 27, x + 26, y + 5, { c: C.rouge, w: 1.8 }) : '') + T(x + 16, y + 21, n, barre ? { t: 13, g: 500, c: C.gris } : { t: 15, g: 800 });
}
const bons = restent.filter(premier), intrus = restent.filter((n) => !premier(n)), faux = intrus.filter((n) => n > 1), n = bons.length;
const tables = `${P.map((p) => `de $${p}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}`, encore = P.length === 3 ? 'la table de $7$' : 'les tables de $5$ et de $7$';
return exo({
title: 'Terminer un crible d\'Ératosthène', skill: 'Reconnaître les nombres premiers jusqu\'à 100',
statement: `On cherche les nombres premiers de $${d0}$ à $${fin}$. On a déjà barré les multiples ${tables}${d0 === 1 ? ', sauf ces nombres eux-mêmes' : ''}. Le crible n'est pas terminé.${fig(`Tableau des nombres de ${d0} à ${fin}, dix par ligne. Nombres non barrés : ${restent.join(', ')}.`, f)}Combien de nombres premiers y a-t-il de $${d0}$ à $${fin}$ ?`,
answer: String(n),
hint1: `Un nombre qui n'est pas barré n'est pas forcément premier. ${faux.length ? `Essaie encore ${encore}.` : 'Regarde chaque nombre du début du tableau : combien de diviseurs a-t-il ?'}`,
hint2: faux.length ? `Barre aussi ${liste(faux.map((x) => `$${ppd(x)} \\times ${x / ppd(x)}$`))}${d0 === 1 ? ', et regarde le nombre $1$' : ''}.` : '$1$ a un seul diviseur, $2$ en a deux.',
solution: `Il reste à barrer ${liste(intrus.map((x) => (x === 1 ? '$1$ (un seul diviseur)' : `$${x} = ${ppd(x)} \\times ${x / ppd(x)}$`)))}.\n\nLes nombres premiers sont ${liste(bons.map((x) => `$${x}$`))}. Il y en a **$${n}$**.\n\nOn s'arrête à la table de $7$ : si un nombre plus petit que $100$ est le produit de deux entiers autres que $1$, l'un des deux est plus petit que $10$. Il est donc multiple de $2$, $3$, $5$ ou $7$.`,
fautes: trier(n, [
{ a: restent.length, m: faux.length ? `Tu as compté tous les nombres non barrés. Au moins un d'eux n'est pas premier : essaie ${encore}.` : 'Tu as compté tous les nombres non barrés. L\'un d\'eux n\'a qu\'un seul diviseur : il n\'est pas premier.' },
{ a: d0 === 1 ? n + 1 : [], m: 'Regarde bien chaque nombre qui reste : a-t-il exactement **deux** diviseurs ? Commence par le tout premier.' },
{ a: faux.map((_, i) => n + i + 1), m: `Il reste dans ton compte au moins un nombre qui n'est pas premier. Essaie ${encore} sur chacun.` },
{ a: 10 * lignes - restent.length, m: 'Tu as compté les nombres barrés. Les nombres premiers sont parmi ceux qui ne le sont pas.' }
])
});
},
() => {
const COUL = [['R', C.rouge, 'rouges', 'rouge'], ['B', C.bleu, 'bleues', 'bleue'], ['V', C.vert, 'vertes', 'verte']], ordre3 = melange([0, 1, 2]), m = rnd(5, 7);
const quota = pick(m === 5 ? [[2, 2, 1], [3, 1, 1]] : m === 6 ? [[3, 2, 1], [2, 2, 2], [2, 3, 1]] : [[3, 2, 2], [2, 3, 2], [3, 3, 1]]), k = quota[0], c = ordre3[0];
const motif = cherche(() => melange(ordre3.flatMap((x, i) => Array(quota[i]).fill(x))), (M) => [1, 2, 3].every((p) => m % p || M.some((x, i) => x !== M[i % p])));
const debut = (r) => motif.slice(0, r).filter((x) => x === c).length;
const r = pick(cherche(() => [[1, 2, 3, 4, 5, 6].filter((x) => x < m && debut(x) >= 1 && debut(x) < k)], ([l]) => l.length)[0]), q = rnd(7, 18), n = m * q + r, x = debut(r), rep = q * k + x;
let f = '';
for (let i = 0; i < 2 * m; i++) { const co = COUL[motif[i % m]]; f += cercle(11 + 22 * i, 20, 10, { fond: co[1], f: 0.25, c: co[1] }) + T(11 + 22 * i, 25, co[0], { t: 13, g: 800 }); }
f += T(44 * m + 8, 25, '…', { t: 16 }) + L(2, 42, 22 * m - 3, 42, { c: C.gris }) + T(11 * m, 60, 'le motif', { t: 13, c: C.gris });
const [, , coul, une] = COUL[c];
return exo({
title: 'Une guirlande à motif répété', skill: 'Utiliser le quotient et le reste d\'une division euclidienne',
statement: `Une guirlande répète toujours le même motif de $${m}$ lampes : rouges (R), bleues (B) et vertes (V).${fig(`Début de la guirlande, deux motifs : ${motif.concat(motif).map((i) => COUL[i][3]).join(', ')}, puis des points de suspension. Le motif a ${m} lampes.`, f)}Elle compte $${n}$ lampes. Combien de lampes **${coul}** a-t-elle ?`,
answer: String(rep), hint1: 'Combien de motifs complets y a-t-il ? Combien de lampes restent après le dernier motif complet ?',
hint2: `$${n} = ${m} \\times ${q} + ${r}$ : $${q}$ motifs complets, puis ${r === 1 ? 'la première lampe' : `les $${r}$ premières lampes`} d'un motif.`,
solution: `$${n} = ${m} \\times ${q} + ${r}$ : il y a $${q}$ motifs complets, puis ${r === 1 ? 'la première lampe' : `les $${r}$ premières lampes`} d'un motif.\n\n• Un motif a $${k}$ lampes ${coul} : $${q} \\times ${k} = ${q * k}$.\n• Dans le morceau de motif, il y en a $${x}$.\n\n$${q * k} + ${x} = ${rep}$ : la guirlande a $${rep}$ lampes ${coul}.`,
fautes: [
{ a: String(q * k), m: `Tu as compté celles des motifs complets. Regarde aussi les dernières lampes : il y a au moins une lampe ${une} parmi elles.` },
{ a: String((q + 1) * k), m: 'Le dernier motif n\'est pas complet : compte seulement les lampes qui y sont vraiment.' },
{ a: String(q), m: 'C\'est le nombre de motifs complets. Combien de lampes de cette couleur y a-t-il dans un motif ?' },
...(r === x || r === k ? [] : [{ a: String(q * k + r), m: 'Les lampes du dernier morceau ne sont pas toutes de cette couleur. Regarde le début du motif.' }])
]
});
},
() => {
const [p, q, s] = tire([2, 2, 3, 5, 7, 11], 6).filter((x, i, l) => l.indexOf(x) === i).slice(0, 3).sort((x, y) => x - y), E = pick([[3, 1, 1], [2, 1, 1], [2, 2, 1], [1, 2, 1], [1, 3, 1], [2, 1, 2]]);
const F = [[p, E[0]], [q, E[1]], [s, E[2]]], N = F.reduce((t, [x, k]) => t * Math.pow(x, k), 1), D = diviseurs(N).filter((d) => !premier(d) && d > 1 && d <= 100 && facteurs(d).reduce((t, f) => t + f[1], 0) <= 3);
const non = []; for (let d = 4; d <= 100; d++) if (N % d && !premier(d) && facteurs(d).every(([x]) => x <= 11) && facteurs(d).filter(([x]) => N % x === 0).length) non.push(d);
const bons = rnd(2, 3), trop = non.filter((d) => facteurs(d).every(([x]) => N % x === 0)), autre = non.filter((d) => !trop.includes(d));
const proposes = tire(D, bons).concat(tire(trop, bons === 2 ? 2 : 1), tire(autre, 1)), combien = ['', 'qu\'un', 'que $2$', 'que $3$'];
return multi({
titre: 'Lire les diviseurs dans une décomposition', competence: 'Reconnaître un diviseur sans poser de division',
sujet: `Voici la décomposition d'un nombre $N$ en facteurs premiers :\n\n$$N = ${dec(F)}$$\n\nRépondre sans calculer $N$.`, question: 'Quelles affirmations sont justes ?',
propositions: proposes.map((d) => {
const f = facteurs(d), mal = f.find(([x, k]) => N % Math.pow(x, k)), e = mal ? (F.find(([x]) => x === mal[0]) || [0, 0])[1] : 0;
return { t: `$${d}$ est un diviseur de $N$.`, v: mal ? 0 : 1, p: `$${d} = ${dec(f)}$ : ${!mal ? 'tous ces facteurs sont dans la décomposition de $N$.' : e ? `il faut $${mal[1]}$ facteurs $${mal[0]}$, et $N$ n'en a ${combien[e]}.` : `le facteur $${mal[0]}$ n'est pas dans la décomposition de $N$.`}` };
}),
indice: 'Décompose chaque nombre proposé en facteurs premiers. Les retrouve-t-on tous dans $N$ ?', indice2: `Compte aussi les répétitions : ${[[2, 4], [3, 9], [5, 25], [7, 49]].filter(([, d]) => !proposes.includes(d)).slice(0, 1).map(([x, d]) => `$${d} = ${x} \\times ${x}$ demande deux facteurs $${x}$`)[0]} dans $N$.`
});
}
],
3: [
() => {
const [partage, G0, max, texte, phrase] = pick([
[1, [6, 8, 9, 12, 14, 15], 7, (a, b) => `Une association a $${a}$ cahiers et $${b}$ stylos. Elle prépare des paquets **tous identiques**, sans rien laisser. Combien de paquets peut-elle préparer au plus ?`, (x) => `Elle peut préparer $${x}$ paquets au plus.`],
[1, [6, 8, 9, 12, 14, 15], 7, (a, b) => `On coupe un ruban de $${a}$ cm et un ruban de $${b}$ cm en morceaux **tous de même longueur**, un nombre entier de centimètres, sans chute. Quelle est, en centimètres, la plus grande longueur possible pour un morceau ?`, (x) => `Un morceau mesure au plus $${x}$ cm.`],
[1, [4, 5, 6, 9, 12], 7, (a, b) => `Un plateau rectangulaire mesure $${b}$ cm sur $${a}$ cm. On le recouvre de carreaux carrés identiques, **sans en couper**. Leur côté est un nombre entier de centimètres. Quel est, en centimètres, le plus grand côté possible ?`, (x) => `Un carreau a au plus $${x}$ cm de côté.`],
[0, [3, 4, 5, 6, 8], 7, (a, b) => `Deux balises s'allument ensemble. Ensuite, l'une s'allume toutes les $${a}$ secondes et l'autre toutes les $${b}$ secondes. Au bout de combien de secondes s'allument-elles **de nouveau ensemble** pour la première fois ?`, (x) => `Elles s'allument de nouveau ensemble au bout de $${x}$ secondes.`],
[0, [7, 8, 9, 12], 5, (a, b) => `Une roue de $${a}$ dents entraîne une roue de $${b}$ dents. On marque les deux dents qui se touchent. Combien de dents doivent passer avant que ces deux dents se touchent **de nouveau** ?`, (x) => `Les deux dents se touchent de nouveau après le passage de $${x}$ dents.`],
[0, [2, 3, 4], 5, (a, b) => `Des petits pains sont vendus par paquets de $${a}$ et des steaks par paquets de $${b}$. On veut acheter **autant** de petits pains que de steaks. Combien de petits pains faut-il acheter au moins ?`, (x) => `Il faut acheter au moins $${x}$ petits pains.`],
[0, [4, 5, 6, 8], 5, (a, b) => `On empile des livres de $${a}$ mm d'épaisseur. À côté, on empile des livres de $${b}$ mm d'épaisseur. Quelle est, en millimètres, la plus petite hauteur pour laquelle les deux piles sont **aussi hautes** l'une que l'autre ?`, (x) => `Les deux piles ont la même hauteur pour la première fois à $${x}$ mm.`]
]);
const g = pick(G0), [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6], [4, 7]].filter((x) => x[1] <= max)), a = g * p, b = g * q, m = g * p * q, rep = partage ? g : m;
const D = `$${a} = ${dec(facteurs(a))}$ et $${b} = ${dec(facteurs(b))}$`;
return exo({
title: 'Choisir entre diviseur commun et multiple commun', skill: 'Reconnaître une situation de partage ou de rencontre',
statement: texte(a, b), answer: String(rep),
hint1: `Imagine la situation avant de calculer. Le nombre cherché sera-t-il plus petit que $${a}$ et $${b}$, ou plus grand ?`,
hint2: partage ? `Tout doit tomber juste : le nombre cherché divise $${a}$ et $${b}$. ${D}.` : `Le nombre cherché est dans la table de $${a}$ **et** dans celle de $${b}$. Écris les multiples de $${b}$.`,
solution: partage
? `On partage sans reste : le nombre cherché divise $${a}$ et $${b}$. C'est leur plus grand **diviseur commun**.\n\n${D}. ${premier(g) ? `Leur seul facteur premier commun est $${g}$` : `Le produit des facteurs premiers communs est $${dec(facteurs(g))} = ${g}$`}.\n\n${phrase(g)}\n\nContrôle : $${a} \\div ${g} = ${p}$ et $${b} \\div ${g} = ${q}$ tombent juste, et $${p}$ et $${q}$ n'ont plus aucun facteur premier commun.`
: `Le nombre cherché est dans la table de $${a}$ et dans celle de $${b}$. C'est leur plus petit **multiple commun**.\n\nOn écrit les multiples de $${b}$ : ${enumerer(Array.from({ length: p }, (_, i) => b * (i + 1)))}. Le premier qui est aussi un multiple de $${a}$ est $${m} = ${a} \\times ${q}$.\n\n${phrase(m)}`,
fautes: trier(rep, partage ? [
{ a: [m, a * b], m: `C'est un multiple commun, plus grand que $${a}$ et $${b}$. Ici, on partage : le nombre cherché doit les diviser tous les deux.` },
{ a: diviseurs(g).slice(1), m: 'Avec ce nombre, tout tombe juste, mais ce n\'est pas le plus grand possible : il reste un facteur premier commun.' },
{ a: [p, q, /carreaux/.test(texte(a, b)) ? p * q : p + q], m: 'C\'est ce que l\'on obtient après le partage. Relis la question : que demande-t-on exactement ?' }
] : [
{ a: diviseurs(g).slice(1), m: `C'est un diviseur commun, plus petit que $${a}$ et $${b}$. Ici, le nombre cherché doit être dans la table de chacun.` },
{ a: [a * b, 2 * m], m: 'C\'est bien un multiple commun, mais il en existe un plus petit. Écris les premiers multiples du plus grand nombre.' },
{ a: a + b, m: 'Tu as additionné les deux nombres. Vérifie : le résultat est-il dans la table de chacun ?' },
{ a: [p, q], m: `C'est combien de fois on prend $${a}$ ou $${b}$. On demande le total que l'on obtient alors.` }
])
});
},
() => {
const [x, y] = pick([[8, 10], [9, 12], [10, 14], [8, 14], [9, 15], [15, 18], [12, 16], [16, 20], [15, 25], [18, 24], [20, 25]]), [a, b] = rnd(0, 1) ? [x, y] : [y, x], m = ppcm(a, b);
const D = cherche(() => rnd(2, 9), (d) => 60 * d % m >= 5 && 60 * d > 2 * m), t = 60 * D, k = Math.floor(t / m), rep = k + 1, fin = m - Math.min(a, b), u = 296 / fin;
const instants = (pas) => { const l = []; for (let i = 0; i <= fin; i += pas) l.push(i); return l; };
const ligne = (pas, h, c, bas) => L(0, h, fin * u + 8, h, { c, w: 1.6 }) + instants(pas).map((i) => cercle(i * u, h, 6, { fond: c, f: 1, c }) + T(i * u, bas ? h + 24 : h - 14, i, { t: 14, c })).join('');
return exo({
title: 'Deux signaux sur une frise du temps', skill: 'Utiliser un multiple commun dans une situation périodique',
statement: `Deux signaux s'allument ensemble à l'instant $0$, puis chacun garde son rythme. Voici le début de la frise, en secondes.${fig(`Frise du temps, en secondes. En haut, le signal bleu s'allume aux instants ${instants(a).join(', ')}. En bas, le signal orange s'allume aux instants ${instants(b).join(', ')}.`, ligne(a, 0, C.bleu) + ligne(b, 40, C.orange, 1))}Combien de fois s'allument-ils **ensemble** pendant les $${D}$ premières minutes ? Compter aussi l'instant $0$.`,
answer: String(rep), hint1: 'Lis d\'abord sur la frise le temps qui sépare deux allumages de chaque signal.',
hint2: `Le signal bleu s'allume toutes les $${a}$ s et le signal orange toutes les $${b}$ s. Cherche leur plus petit multiple commun.`,
solution: `Le signal bleu s'allume toutes les $${a}$ s, le signal orange toutes les $${b}$ s. Ils s'allument ensemble aux instants qui sont des multiples de $${a}$ et de $${b}$ : toutes les $${m}$ s, car $${m}$ est leur plus petit multiple commun.\n\nEn $${D}$ minutes, il y a $${D} \\times 60 = ${t}$ s, et $${t} = ${m} \\times ${k} + ${t - m * k}$. Ils se retrouvent donc $${k}$ fois après l'instant $0$.\n\nAvec l'instant $0$, cela fait $${k} + 1 = ${rep}$ fois.`,
fautes: trier(rep, [
{ a: k, m: 'Ils s\'allument ensemble dès l\'instant $0$. Relis la fin de la question.' },
{ a: m, m: 'C\'est le nombre de secondes entre deux rencontres. On demande combien de fois ils s\'allument ensemble.' },
{ a: 1, m: 'Ils se retrouvent aussi après l\'instant $0$, et plus tôt que le produit des deux durées : continue la frise.' },
{ a: Math.floor(t / (a * b)) + 1, m: 'Tu as utilisé le produit des deux durées. C\'est un multiple commun, mais les signaux se retrouvent plus tôt.' },
{ a: [Math.floor(t / a) + 1, Math.floor(t / b) + 1], m: 'C\'est le nombre d\'allumages d\'un seul des deux signaux. On veut les moments où ils s\'allument ensemble.' }
])
});
},
() => {
const d = pick([3, 5, 5, 7, 7, 11, 11, 13]), n = rnd(1, 7) === 1 ? pick([17, 19, 23, 29, 31, 37]) : d * pick([3, 5, 7, 11, 13, 17, 19, 23, 29, 31].filter((x) => x >= d && x * d <= 260)), p = ppd(n), tours = p < n && rnd(1, 3) === 1, rep = tours ? p - 2 : p;
return exo({
title: 'Programme : le premier diviseur trouvé', skill: 'Lire un programme avec une boucle',
statement: `Dans ce programme, « le reste de N par d » est le reste de la division euclidienne de N par d.${programme(['demander un nombre N', 'mettre d à 2', 'répéter jusqu\'à ce que', '    le reste de N par d = 0 :', '        ajouter 1 à d', 'dire d'])}On entre $N = ${n}$. ${tours ? 'Combien de fois la ligne « ajouter 1 à d » est-elle exécutée ?' : 'Quel nombre le programme dit-il ?'}`,
answer: String(rep), hint1: 'Fais tourner le programme à la main : quel est le reste avec $d = 2$ ? avec $d = 3$ ? Que se passe-t-il ensuite ?',
hint2: 'La boucle s\'arrête dès que $d$ divise $N$. Tant que le reste n\'est pas nul, $d$ augmente de $1$.',
solution: `Le programme essaie $d = 2$, puis $3$, puis $4$, et ainsi de suite. Il s'arrête à la première valeur qui divise $N$ : c'est le plus petit diviseur de $N$ autre que $1$.\n\n${p === n ? `$${n}$ est premier : aucun nombre de $2$ à $${n - 1}$ ne le divise. Le programme dit donc $${n}$.\n\nQuand le programme dit le nombre entré, ce nombre est premier.` : `$${n} = ${p} \\times ${n / p}$, et aucun nombre plus petit que $${p}$, sauf $1$, ne divise $${n}$. Le programme s'arrête avec $d = ${p}$.\n\n${tours ? `$d$ est passé de $2$ à $${p}$ : la ligne a été exécutée $${p} - 2 = ${rep}$ fois.` : `Il dit donc $${p}$.`}`}`,
fautes: trier(rep, tours ? [
{ a: p, m: 'C\'est la valeur de $d$ à la fin. On demande combien de fois on lui a ajouté $1$.' },
{ a: p - 1, m: 'Au départ, $d$ vaut $2$, et non $1$. Compte les valeurs de $d$ pour lesquelles le reste n\'est pas nul.' }
] : [
{ a: 2, m: 'Avec $d = 2$, le reste n\'est pas nul : le programme ajoute $1$ à $d$ et recommence.' },
{ a: n, m: 'La boucle s\'arrête plus tôt : il y a un nombre plus petit qui divise $N$.' },
{ a: n / p, m: 'Ce nombre divise bien $N$, mais le programme s\'arrête au **premier** diviseur trouvé, en partant de $2$.' },
{ a: [3, 5, 7, 9, 11, 13].filter((x) => n % x), m: 'Fais la division euclidienne de $N$ par ce nombre : le reste n\'est pas nul, la boucle continue donc.' },
{ a: p - 1, m: 'Avec cette valeur de $d$, le reste n\'est pas encore nul : la boucle continue.' }
])
});
}
],
4: [
() => {
const [p, q, r] = cherche(() => [rnd(3, 9), rnd(3, 10), rnd(4, 11)], ([x, y, z]) => x < y && y < z && x + y > z + 1 && pgcd(pgcd(x, y), z) === 1 && (pgcd(x, y) > 1 || pgcd(y, z) > 1 || pgcd(x, z) > 1));
const g = pick([3, 4, 5, 6, 8, 9, 12]), [a, b, c] = [g * p, g * q, g * r], rep = p + q + r, P = a + b + c, x = (r * r + p * p - q * q) / (2 * r), y = Math.sqrt(p * p - x * x);
const { A, B, H } = plan({ A: [0, 0], B: [r, 0], H: [x, y] }, 230, 150), M = milieu(A, B, H);
const dessin = polygone([A, B, H], { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 }) + cote(A, B, `${c} m`, M) + cote(A, H, `${a} m`, M) + cote(B, H, `${b} m`, M) + [A, B, H].map((S) => cercle(S[0], S[1], 6, { fond: C.orange, f: 1, c: C.orange })).join('');
return exo({
title: 'Défi : des poteaux autour d\'un terrain', skill: 'Utiliser un diviseur commun à trois nombres',
statement: `Un terrain triangulaire a des côtés de $${a}$ m, $${b}$ m et $${c}$ m.${fig(`Terrain triangulaire. Côtés : ${a} m à gauche, ${b} m à droite et ${c} m en bas. Un poteau est dessiné à chaque coin.`, dessin)}On plante des poteaux sur tout le contour : un à chaque coin, et partout **le même écart** entre deux poteaux voisins. Cet écart est un nombre entier de mètres, le plus grand possible. Combien de poteaux faut-il ?`,
answer: String(rep), hint1: 'Entre deux coins, l\'écart doit tomber juste. Que doit vérifier ce nombre pour les trois côtés ?',
hint2: `L'écart divise $${a}$, $${b}$ et $${c}$ : cherche leur plus grand diviseur commun. Puis compte les intervalles sur chaque côté.`,
solution: `**L'écart.** Il doit diviser les trois côtés : $${a} = ${dec(facteurs(a))}$, $${b} = ${dec(facteurs(b))}$ et $${c} = ${dec(facteurs(c))}$. Leur plus grand diviseur commun est $${g}$ : l'écart est de $${g}$ m.\n\n**Les intervalles.** Il y en a $${a} \\div ${g} = ${p}$, $${b} \\div ${g} = ${q}$ et $${c} \\div ${g} = ${r}$, donc $${p} + ${q} + ${r} = ${rep}$ en tout.\n\n**Les poteaux.** Le contour est fermé : chaque intervalle commence par un poteau, et le dernier revient au premier. Il faut donc $${rep}$ poteaux.`,
fautes: trier(rep, [
{ a: g, m: 'C\'est l\'écart entre deux poteaux, en mètres. On demande le nombre de poteaux.' },
{ a: rep + 3, m: 'Tu as compté deux fois les poteaux des coins : chacun appartient à deux côtés.' },
{ a: rep + 1, m: 'Sur un contour fermé, le dernier intervalle ramène au premier poteau : il ne faut pas le compter deux fois.' },
{ a: rep - 3, m: 'As-tu compté les poteaux des trois coins ?' },
{ a: diviseurs(g).slice(0, -1).map((e) => P / e), m: 'Avec cet écart, tout tombe juste, mais un écart plus grand est possible : il faut donc moins de poteaux.' }
])
});
},
() => {
const [n, k] = cherche(() => [rnd(9, 24), rnd(3, 10)], ([x, y]) => 2 * y < x && x % y && (pgcd(x, y) > 1 || (y < 6 && rnd(1, 4) === 1))), m = ppcm(n, k), rep = m / k, tours = m / n;
const pos = (i, r) => [r * Math.sin(2 * Math.PI * i / n), -r * Math.cos(2 * Math.PI * i / n)], e = [0, k, 2 * k, 3 * k].map((i) => i % n);
let f = cercle(0, 0, 105, { c: C.gris, w: 1.2 });
for (let i = 0; i < n; i++) { const [x, y] = pos(i, 122), [X, Y] = pos(i, 105); f += cercle(X, Y, 3.5, { fond: C.encre, f: 1 }) + T(x, y + 5, i, { t: 14, g: i ? 600 : 800, c: i ? C.encre : C.rouge }); }
for (let i = 0; i < 3; i++) f += fleche(pos(e[i], 105), pos(e[i + 1], 105), { c: C.bleu, w: 2.2 });
return exo({
title: 'Défi : une étoile tracée sur un cercle', skill: 'Reconnaître un multiple commun dans une situation nouvelle',
statement: `Sur ce cercle, $${n}$ points sont numérotés de $0$ à $${n - 1}$. On part du point $0$ et, à chaque trait, on avance de $${k}$ points, toujours dans le même sens. Les trois premiers traits sont dessinés.${fig(`Cercle avec ${n} points régulièrement espacés, numérotés de 0 à ${n - 1}. Trois flèches : de ${e[0]} à ${e[1]}, de ${e[1]} à ${e[2]}, de ${e[2]} à ${e[3]}.`, f)}On continue jusqu'à revenir au point $0$. Combien de traits a-t-on tracés **en tout** ?`,
answer: String(rep), hint1: `Après un trait, on a avancé de $${k}$ points ; après deux traits, de $${2 * k}$. Quels totaux ramènent au point $0$ ?`,
hint2: `On est au point $0$ quand le total est un multiple de $${n}$. C'est aussi un multiple de $${k}$ : cherche le plus petit.`,
solution: `Le total des points parcourus est toujours un multiple de $${k}$. On est revenu au point $0$ quand c'est aussi un multiple de $${n}$. On cherche donc le plus petit multiple commun de $${n}$ et $${k}$.\n\nMultiples de $${n}$ : ${enumerer(Array.from({ length: tours }, (_, i) => n * (i + 1)))}. Le premier qui est aussi un multiple de $${k}$ est $${m} = ${k} \\times ${rep}$.\n\nIl faut donc **$${rep}$** traits. On a fait $${tours}$ tours du cercle.${rep < n ? ` On n'est pas passé par tous les points, car $${n}$ et $${k}$ ont un facteur premier commun.` : ` On est passé par tous les points, car $${n}$ et $${k}$ n'ont aucun facteur premier commun.`}`,
fautes: trier(rep, [
{ a: n, m: 'On ne passe pas forcément par tous les points. Continue le dessin pour voir quand on retombe sur le point $0$.' },
{ a: m, m: `C'est un nombre de points parcourus. Chaque trait en parcourt $${k}$ : combien de traits cela fait-il ?` },
{ a: n * k, m: 'C\'est un nombre de points parcourus, et on repasse au point $0$ plus tôt. Cherche un multiple commun plus petit, puis compte les traits.' },
{ a: tours, m: 'C\'est le nombre de tours du cercle. On demande le nombre de traits.' },
{ a: rep - 3, m: 'C\'est le nombre de traits qu\'il reste à tracer. On demande le nombre total.' }
])
});
},
() => {
const chiffres = (x) => [Math.floor(x / 10), x % 10], deux = Array.from({ length: 90 }, (_, i) => i + 10);
const COND = [
['Je ne suis pas un multiple de $2$.', (x) => x % 2 !== 0], ['Je suis un multiple de $2$.', (x) => x % 2 === 0], ['Je ne suis pas un multiple de $3$.', (x) => x % 3 !== 0], ['Je suis un multiple de $5$.', (x) => x % 5 === 0],
['Je suis plus petit que $50$.', (x) => x < 50], ['Je suis plus grand que $50$.', (x) => x > 50], ['Si on échange mes deux chiffres, on obtient un nombre premier à deux chiffres.', (x) => x % 10 > 0 && premier(10 * (x % 10) + Math.floor(x / 10))],
['La somme de mes chiffres est un nombre premier.', (x) => premier(chiffres(x)[0] + chiffres(x)[1])], ['Mon chiffre des dizaines est un nombre premier.', (x) => premier(chiffres(x)[0])],
['Mon chiffre des unités est un nombre premier.', (x) => premier(chiffres(x)[1])], ['Le nombre entier qui me suit est premier.', (x) => premier(x + 1)], ['Le nombre entier qui me précède est premier.', (x) => premier(x - 1)]
];
const { x, m, T3 } = cherche(() => {
const x = pick(deux.filter((n) => [6, 7, 8, 9, 11, 12, 13].some((k) => n % k === 0 && n > k))), m = pick([6, 7, 8, 9, 11, 12, 13].filter((k) => x % k === 0 && x > k));
return { x, m, T3: [[`Je suis un multiple de $${m}$.`, (n) => n % m === 0]].concat(tire(COND.filter((c) => c[1](x)), 2)) };
}, ({ T3 }) => T3.some((c) => /premier/.test(c[0])) && T3.length === 3 && deux.filter((n) => T3.every((c) => c[1](n))).length === 1 && T3.every((c) => deux.filter((n) => T3.every((d) => d === c || d[1](n))).length > 1));
const table = deux.filter((n) => n % m === 0), reste = table.filter(T3[1][1]);
return exo({
title: 'Défi : le nombre mystère', skill: 'Raisonner par élimination',
statement: `Je suis un nombre entier à deux chiffres.\n\n${T3.map((c) => `• ${c[0]}`).join('\n')}\n\nQui suis-je ?`,
answer: String(x), hint1: 'Commence par la condition qui laisse le moins de nombres possibles, puis élimine.',
hint2: `Écris les multiples de $${m}$ à deux chiffres : ${enumerer(table.slice(0, 3))}, et ainsi de suite. Garde ceux qui vérifient les deux autres conditions.`,
solution: `Les multiples de $${m}$ à deux chiffres sont ${enumerer(table)}.\n\n« ${T3[1][0].slice(0, -1)} » : il reste ${enumerer(reste)}.\n\n« ${T3[2][0].slice(0, -1)} » : il ne reste que **$${x}$**.${T3.some((c) => /^Mon chiffre/.test(c[0])) ? '\n\nAttention : ni $0$ ni $1$ ne sont des nombres premiers.' : ''}`,
fautes: trier(x, T3.map((c) => ({
a: deux.filter((n) => !c[1](n) && T3.every((d) => d === c || d[1](n))),
m: `Ce nombre vérifie deux conditions sur trois, mais pas celle-ci : « ${c[0].slice(0, -1)} ».${/^Mon chiffre/.test(c[0]) ? ' Rappel : $0$ et $1$ ne sont pas premiers.' : ''}`
})).concat(T3.map((c) => ({ a: deux.filter((n) => !c[1](n)), m: `Essaie chaque condition avec ce nombre. Celle-ci n'est pas vérifiée : « ${c[0].slice(0, -1)} ».` }))))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N5"] = "bcb9d3";
