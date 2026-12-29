// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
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
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const RANGS6 = [
{ p: 3, nom: 'milliers' }, { p: 2, nom: 'centaines' }, { p: 1, nom: 'dizaines' }, { p: 0, nom: 'unités' },
{ p: -1, nom: 'dixièmes' }, { p: -2, nom: 'centièmes' }, { p: -3, nom: 'millièmes' }
];
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const JOURS6 = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_money(c) {
return `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
},
generate6N1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N1';
const sk = 'Chercher';
if (t === 1) {
const sub = this.randChoice(['chiffre', 'decomposition', 'frac_dec']);
if (sub === 'chiffre') {
const digits = [this.randInt(1, 9)];
for (let i = 0; i < 5; i++) digits.push(this.randInt(0, 9));
digits.push(this.randInt(1, 9));
const m = parseInt(digits.join(''), 10);
const r = this.randChoice(RANGS6);
const d = digits[3 - r.p];
return this._6A_q(id, t, sk, {
title: 'Valeur d\'un chiffre selon son rang',
statement: `On considère le nombre $${this._6tex(m / 1000)}$.\n**Quel est le chiffre des ${r.nom} ?**`,
type: 'exact', answer: String(d), placeholder: PH_INT,
hint1: 'Repère la virgule : le chiffre des unités est juste à sa gauche, celui des dixièmes juste à sa droite.',
hint2: 'À gauche de la virgule : unités, dizaines, centaines, milliers… À droite : dixièmes, centièmes, millièmes.',
solution: `Dans $${this._6tex(m / 1000)}$, le chiffre des ${r.nom} est **${d}**.`,
_v: { k: '6N1.chiffre', m, p: r.p }
});
}
if (sub === 'decomposition') {
const powers = this.shuffle([2, 1, 0, -1, -2, -3]).slice(0, this.randInt(3, 4)).sort((a, b) => b - a);
const terms = powers.map(p => [this.randInt(1, 9), p]);
const texP = p => (p >= 0 ? this._6tex(Math.pow(10, p)) : `\\frac{1}{${this._6tex(Math.pow(10, -p))}}`);
const expr = terms.map(([c, p]) => `${c} \\times ${texP(p)}`).join(' + ');
const val = terms.reduce((s, [c, p]) => s + c * Math.pow(10, p + 3), 0) / 1000;
return this._6A_q(id, t, sk, {
title: 'Décomposition d\'un nombre décimal',
statement: `Donner l'écriture décimale du nombre :\n$$${expr}$$`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Chaque produit donne la valeur d\'un chiffre placé au bon rang.',
hint2: '$\\frac{1}{10}$ correspond au rang des dixièmes, $\\frac{1}{100}$ aux centièmes, $\\frac{1}{1\\,000}$ aux millièmes. Les rangs absents valent 0.',
solution: `On place chaque chiffre à son rang (les rangs absents valent 0) :\n$$${expr} = ${this._6tex(val)}$$`,
_v: { k: '6N1.decomp', terms }
});
}
const d = this.randChoice([10, 100, 1000]);
let n = this.randInt(1, 99999);
if (n % 10 === 0) n += this.randInt(1, 9);
const val = this._6r(n / d);
return this._6A_q(id, t, sk, {
title: 'Fraction décimale et écriture à virgule',
statement: `Donner l'écriture décimale (à virgule) de la fraction décimale :\n$$\\frac{${this._6tex(n)}}{${this._6tex(d)}}$$`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `Diviser par $${this._6tex(d)}$ revient à « décaler » les chiffres de ${String(d).length - 1} rang${String(d).length > 2 ? 's' : ''} vers la droite.`,
hint2: `Le dernier chiffre du numérateur doit se retrouver au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}.`,
solution: `Diviser par $${this._6tex(d)}$ rend chaque chiffre $${this._6tex(d)}$ fois plus petit : le chiffre des unités de $${this._6tex(n)}$ passe au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}.\n$$\\frac{${this._6tex(n)}}{${this._6tex(d)}} = ${this._6tex(val)}$$`,
_v: { k: '6N1.fracdec', n, d }
});
}
if (t === 2) {
const sub = this.randChoice(['total', 'pct', 'grand', 'dec_frac']);
if (sub === 'total') {
const m = this.randInt(1001, 99999);
const u = this.randChoice([{ nom: 'dixièmes', q: 10 }, { nom: 'centièmes', q: 1 }, { nom: 'unités', q: 100 }, { nom: 'dizaines', q: 1000 }]);
const ans = Math.floor(m / u.q);
return this._6A_q(id, t, sk, {
title: 'Nombre total d\'unités d\'un rang',
statement: `Combien y a-t-il ${this._6D1de(u.nom)} **en tout** dans le nombre $${this._6tex(m / 100)}$ ?\n*(On compte uniquement les ${u.nom} ${u.q >= 100 ? 'entières' : 'entiers'}.)*`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Ne pas confondre « le chiffre des ${u.nom} » et « le nombre ${u.nom === 'unités' ? "d'" : 'de '}${u.nom} ».`,
hint2: `On lit tous les chiffres situés à gauche du rang des ${u.nom}, ce rang compris.`,
solution: `On garde les chiffres jusqu'au rang des ${u.nom} inclus : $${this._6tex(m / 100)}$ contient **${ans}** ${u.nom}.`,
_v: { k: '6N1.total', m, q: u.q }
});
}
if (sub === 'pct') {
const p = this.randInt(1, 199, [100]);
if (Math.random() < 0.5) {
return this._6A_q(id, t, sk, {
title: 'Pourcentage et écriture décimale',
statement: `Écrire $${p}\\,\\%$ sous la forme d'un nombre décimal.`,
type: 'exact', answer: this._6ans(p / 100), placeholder: PH_DEC,
hint1: `$${p}\\,\\%$ signifie « ${p} pour 100 », c'est-à-dire $\\frac{${p}}{100}$.`,
hint2: 'Diviser par 100 : le chiffre des unités passe au rang des centièmes.',
solution: `Un pourcentage est une fraction de dénominateur 100 :\n$$${p}\\,\\% = \\frac{${p}}{100} = ${this._6tex(p / 100)}$$\nDiviser par 100 décale les chiffres de deux rangs vers la droite.`,
_v: { k: '6N1.pct', p, dir: 'to_dec' }
});
}
return this._6A_q(id, t, sk, {
title: 'Écriture décimale et pourcentage',
statement: `Écrire $${this._6tex(p / 100)}$ sous la forme d'un pourcentage.\n*(Donner seulement le nombre placé devant le symbole %.)*`,
type: 'exact', answer: String(p), placeholder: PH_INT,
hint1: 'Écris le nombre sous la forme d\'une fraction de dénominateur 100.',
hint2: `$${this._6tex(p / 100)} = \\frac{\\dots}{100}$.`,
solution: `Le dernier chiffre de $${this._6tex(p / 100)}$ est au rang des centièmes, donc :\n$$${this._6tex(p / 100)} = \\frac{${p}}{100} = ${p}\\,\\%$$\nLe nombre cherché est **${p}**.`,
_v: { k: '6N1.pct', p, dir: 'to_pct' }
});
}
if (sub === 'grand') {
const a = this.randInt(1, 9);
const b = Math.random() < 0.2 ? 0 : this.randInt(1, 999);
const c = Math.random() < 0.2 ? 0 : this.randInt(1, 999);
const d = Math.random() < 0.3 ? 0 : this.randInt(1, 999);
const n = a * 1e9 + b * 1e6 + c * 1e3 + d;
const parts = [`$${a}$ milliard${a > 1 ? 's' : ''}`];
if (b) parts.push(`$${b}$ million${b > 1 ? 's' : ''}`);
if (c) parts.push(`$${c}$ mille`);
if (d) parts.push(`$${d}$ unité${d > 1 ? 's' : ''}`);
return this._6A_q(id, t, sk, {
title: 'Écrire un grand nombre en chiffres',
statement: `Écrire en chiffres le nombre :\n**${parts.join(' ')}**\n*(Saisir le nombre sans espace.)*`,
type: 'exact', answer: String(n), placeholder: 'Ex : 2005000000',
hint1: 'Un milliard s\'écrit avec 9 zéros, un million avec 6 zéros, mille avec 3 zéros.',
hint2: 'Remplis les classes de trois chiffres : milliards | millions | milliers | unités, en complétant par des zéros.',
solution: `Classe par classe (milliards | millions | milliers | unités) :\n$$${this._6tex(n)}$$`,
_v: { k: '6N1.grand', a, b, c, d }
});
}
const d = this.randChoice([100, 1000]);
let n = this.randInt(d + 1, 9 * d);
if (n % 10 === 0) n += 1;
const f = (num, den) => `$\\frac{${this._6tex(num)}}{${this._6tex(den)}}$`;
const correct = f(n, d);
const q = this._6A_q(id, t, sk, {
title: 'Écrire un décimal sous forme de fraction décimale',
statement: `Quelle fraction décimale est égale à $${this._6tex(n / d)}$ ?`,
hint1: 'Compte le nombre de chiffres après la virgule : il donne le nombre de zéros du dénominateur.',
hint2: `Le dernier chiffre est au rang des ${d === 100 ? 'centièmes' : 'millièmes'}.`,
solution: `$${this._6tex(n / d)}$ a ${d === 100 ? 'deux' : 'trois'} chiffres après la virgule, donc $${this._6tex(n / d)} = \\frac{${this._6tex(n)}}{${this._6tex(d)}}$.`,
_v: { k: '6N1.decfrac', n, d }
});
return this._6mcq(q, correct, [f(n, d * 10), f(n, d / 10), f(Math.floor(n / d), n % d)]);
}
if (t === 3) {
const sub = this.randChoice(['mixte', 'frac_mixte', 'ecriture', 'pct_frac', 'numeration']);
if (sub === 'mixte') {
const b = this.randInt(2, 12), a = this.randInt(1, b - 1), e = this.randInt(1, 9);
return this._6A_q(id, t, sk, {
title: 'Nombre mixte et fraction',
statement: `Compléter l'égalité :\n$$${e} + \\frac{${a}}{${b}} = \\frac{\\dots}{${b}}$$\nQuel est le numérateur manquant ?`,
type: 'exact', answer: String(e * b + a), placeholder: PH_INT,
hint1: `Écris d'abord $${e}$ sous la forme d'une fraction de dénominateur $${b}$.`,
hint2: `Une unité s'écrit $\\frac{${b}}{${b}}$ : chaque unité apporte donc $${b}$ parts au numérateur.`,
solution: `$$${e} + \\frac{${a}}{${b}} = \\frac{${e * b}}{${b}} + \\frac{${a}}{${b}} = \\frac{${e * b + a}}{${b}}$$`,
_v: { k: '6N1.mixte', e, a, b }
});
}
if (sub === 'frac_mixte') {
const b = this.randInt(2, 10), e = this.randInt(1, 9), r = this.randInt(1, b - 1);
const n = e * b + r;
const ask = this.randChoice(['e', 'r']);
return this._6A_q(id, t, sk, {
title: 'Écrire une fraction sous forme de nombre mixte',
statement: `On écrit $\\frac{${n}}{${b}}$ sous la forme $e + \\frac{r}{${b}}$ avec $e$ entier et $r < ${b}$.\n**Que vaut ${ask === 'e' ? 'la partie entière $e$' : 'le numérateur $r$'} ?**`,
type: 'exact', answer: String(ask === 'e' ? e : r), placeholder: PH_INT,
hint1: `Cherche combien de fois $${b}$ « rentre » dans $${n}$ : c'est la division euclidienne de $${n}$ par $${b}$.`,
hint2: `Dans la division euclidienne de $${n}$ par $${b}$, le quotient donne la partie entière $e$ et le reste donne le numérateur $r$.`,
solution: `**Étape 1 :** division euclidienne de $${n}$ par $${b}$ : $${n} = ${b} \\times ${e} + ${r}$ avec $${r} < ${b}$.\n**Étape 2 :** donc $\\frac{${n}}{${b}} = \\frac{${b} \\times ${e}}{${b}} + \\frac{${r}}{${b}} = ${e} + \\frac{${r}}{${b}}$.\nAinsi ${ask === 'e' ? `**$e = ${e}$**` : `**$r = ${r}$**`}.`,
_v: { k: '6N1.fracmixte', n, b, ask }
});
}
if (sub === 'ecriture') {
const u = this.randInt(1, 99), d1 = this.randInt(1, 9);
const d2 = this.randInt(1, 9, [d1]);
const val = (u * 100 + d1 * 10 + d2) / 100;
const correct = `$${u} + \\frac{${d1}}{10} + \\frac{${d2}}{100}$`;
const q = this._6A_q(id, t, sk, {
title: 'Différentes écritures d\'un nombre décimal',
statement: `Quelle écriture est égale à $${this._6tex(val)}$ ?`,
hint1: 'Le premier chiffre après la virgule est celui des dixièmes, le deuxième celui des centièmes.',
hint2: 'Un dixième s\'écrit $\\frac{1}{10}$ et un centième s\'écrit $\\frac{1}{100}$.',
solution: `$${this._6tex(val)} = ${u} + \\frac{${d1}}{10} + \\frac{${d2}}{100}$ : ${d1} dixième${d1 > 1 ? 's' : ''} et ${d2} centième${d2 > 1 ? 's' : ''}.`,
_v: { k: '6N1.ecriture', u, d1, d2 }
});
return this._6mcq(q, correct, [
`$${u} + \\frac{${d2}}{10} + \\frac{${d1}}{100}$`,
`$\\frac{${this._6tex(u * 100 + d1 * 10 + d2)}}{10}$`,
`$${u} + \\frac{${d1 * 10 + d2}}{10}$`
]);
}
if (sub === 'pct_frac') {
const b = this.randChoice([2, 4, 5, 10, 20, 25, 50]);
const a = this.randInt(1, b - 1);
const p = a * 100 / b;
return this._6A_q(id, t, sk, {
title: 'Fraction et pourcentage',
statement: `Écrire $\\frac{${a}}{${b}}$ sous la forme d'un pourcentage.\n*(Donner seulement le nombre placé devant le symbole %.)*`,
type: 'exact', answer: String(p), placeholder: PH_INT,
hint1: 'Cherche une fraction égale de dénominateur 100.',
hint2: 'Un pourcentage est une fraction de dénominateur 100 ; on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre.',
solution: `$$\\frac{${a}}{${b}} = \\frac{${a} \\times ${100 / b}}{${b} \\times ${100 / b}} = \\frac{${p}}{100} = ${p}\\,\\%$$`,
_v: { k: '6N1.pctfrac', a, b }
});
}
const x = Math.random() < 0.5 ? this.randInt(21, 999, [100]) / 10 : this.randInt(201, 999) / 100;
const u = this.randChoice([...(Number.isInteger(Math.round(x * 100) / 10) ? [{ nom: 'dizaines', un: 'Une dizaine', m: 10 }] : []), { nom: 'centaines', un: 'Une centaine', m: 100 }, { nom: 'milliers', un: 'Un millier', m: 1000 }]);
const ans = this._6r(x * u.m);
return this._6A_q(id, t, sk, {
title: 'Changer d\'unité de numération',
statement: `Combien d'unités représentent $${this._6tex(x)}$ ${u.nom} ?`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_INT,
hint1: `${u.un} vaut $${this._6tex(u.m)}$ unités.`,
hint2: `Calcule $${this._6tex(x)} \\times ${this._6tex(u.m)}$.`,
solution: `${u.un} vaut $${this._6tex(u.m)}$ unités, donc $${this._6tex(x)}$ ${u.nom} valent :\n$$${this._6tex(x)} \\times ${this._6tex(u.m)} = ${this._6tex(ans)}$$\nCela représente **${this._6txt(ans)}** unités.`,
_v: { k: '6N1.numeration', x100: Math.round(x * 100), m: u.m }
});
}
const sub = this.randChoice(['devinette', 'somme_frac', 'conversion', 'plus_grand']);
if (sub === 'devinette') {
let u, m, p, s, d, c;
do {
u = this.randInt(1, 6);
[m, p] = this.randChoice([[2, 0], [3, 0], [1, 2], [1, 3], [1, 4]]);
s = this.randChoice([1, 2, -1]);
d = m * u + p; c = d + s;
} while (d > 9 || c > 9 || c <= u);
const f = this.randInt(0, 9), g = this.randInt(1, 9), e = c - u, mot = { 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre' };
const val = (c * 100000 + d * 10000 + u * 1000 + e * 100 + f * 10 + g) / 1000;
return this._6A_q(id, t, 'Raisonner', {
title: 'Nombre mystère',
statement: `Je suis un nombre décimal avec trois chiffres avant la virgule et trois chiffres après.\n• Mon chiffre des unités est $${u}$.\n• Mon chiffre des dizaines ${p ? `vaut ${mot[p]} de plus que` : `est le ${m === 2 ? 'double' : 'triple'} de`} mon chiffre des unités.\n• Mon chiffre des centaines vaut ${s < 0 ? 'un de moins' : `${mot[s]} de plus`} que mon chiffre des dizaines.\n• Mon chiffre des dixièmes est la différence entre mon chiffre des centaines et celui des unités.\n• Mon chiffre des centièmes est $${f}$ et mon chiffre des millièmes est $${g}$.\n**Qui suis-je ?**`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Trouve les chiffres dans l\'ordre des indices : unités, dizaines, centaines, puis dixièmes.',
hint2: `Dizaines : $${p ? `${u} + ${p}` : `${m} \\times ${u}`} = ${d}$ ; centaines : $${d} ${s < 0 ? '- 1' : `+ ${s}`} = ${c}$.`,
solution: `Unités ${u}, dizaines ${d}, centaines ${c}, dixièmes $${c} - ${u} = ${e}$, centièmes ${f}, millièmes ${g}.\nLe nombre est **$${this._6tex(val)}$**.`,
_v: { k: '6N1.devinette', u, f, g, m, p, s }
});
}
if (sub === 'somme_frac') {
const a = this.randInt(1, 99), b = this.randInt(1, 99), c = this.randInt(1, 999);
const val = (a * 100 + b * 10 + c) / 1000;
return this._6A_q(id, t, 'Calculer', {
title: 'Somme de fractions décimales',
statement: `Donner l'écriture décimale de :\n$$\\frac{${a}}{10} + \\frac{${b}}{100} + \\frac{${c}}{1\\,000}$$`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Écris chaque fraction sous forme décimale, puis additionne en alignant les virgules.',
hint2: 'Diviser par 10, 100 ou 1 000 décale les chiffres d\'un, deux ou trois rangs vers la droite.',
solution: `**Étape 1 :** on écrit chaque fraction décimale à virgule : $\\frac{${a}}{10} = ${this._6tex(a / 10)}$ ; $\\frac{${b}}{100} = ${this._6tex(b / 100)}$ ; $\\frac{${c}}{1\\,000} = ${this._6tex(c / 1000)}$.\n**Étape 2 :** on additionne en alignant les virgules :\n$$${this._6tex(a / 10)} + ${this._6tex(b / 100)} + ${this._6tex(c / 1000)} = ${this._6tex(val)}$$`,
_v: { k: '6N1.sommefrac', a, b, c }
});
}
if (sub === 'conversion') {
const a = this.randInt(1, 20), b = this.randInt(1, 9);
const tgt = this.randChoice([{ nom: 'centièmes', m: 100 }, { nom: 'millièmes', m: 1000 }]);
const ans = a * tgt.m + b * tgt.m / 10;
return this._6A_q(id, t, 'Raisonner', {
title: 'Unités de numération',
statement: `Combien faut-il de ${tgt.nom} pour faire $${a}$ unité${a > 1 ? 's' : ''} et $${b}$ dixième${b > 1 ? 's' : ''} ?`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Convertis séparément les unités puis les dixièmes en ${tgt.nom}, puis additionne.`,
hint2: `Une unité vaut $${this._6tex(tgt.m)}$ ${tgt.nom} et un dixième vaut $${tgt.m / 10}$ ${tgt.nom}.`,
solution: `$$${a} \\times ${this._6tex(tgt.m)} + ${b} \\times ${tgt.m / 10} = ${this._6tex(ans)}$$ Il faut **${ans}** ${tgt.nom}.`,
_v: { k: '6N1.conversion', a, b, m: tgt.m }
});
}
const FR = [[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [1, 2]];
let vals, fr, p, dec, n;
do {
fr = this.randChoice(FR);
p = this.randInt(30, 95);
dec = Math.random() < 0.35 ? 100 * this.randInt(3, 9) : this.randInt(300, 950);
n = this.randInt(300, 999);
vals = [1000 * fr[0] / fr[1], 10 * p, dec, n];
} while (new Set(vals).size < 4);
const sDec = `$${this._6tex(dec / 1000)}$`, sPct = `$${p}\\,\\%$`, sFr = `$\\frac{${fr[0]}}{${fr[1]}}$`, sN = `$\\frac{${n}}{1\\,000}$`;
const strs = [sFr, sPct, sDec, sN];
const imax = vals.indexOf(Math.max(...vals));
const noms = this.shuffle(PRENOMS6).slice(0, 4);
const ctx = this.randChoice([
['ont rempli leur gourde. Chacun indique la part de la gourde qui est remplie', 'Quelle part est la plus grande ?'],
['ont répondu à un quiz. Chacun indique la proportion de bonnes réponses obtenue', 'Quelle proportion est la plus grande ?'],
['ont lu le même roman. Chacun indique la part du livre déjà lue', 'Quelle part est la plus grande ?'],
['chargent leur tablette. Chacun indique la part de la batterie déjà chargée', 'Quelle part est la plus grande ?']
]);
const ordre = this.shuffle([0, 1, 2, 3]);
const stmt = Math.random() < 0.3
? `Parmi les nombres ${ordre.map(i => strs[i]).join(' ; ')}, lequel est **le plus grand** ?`
: `${noms.slice(0, 3).join(', ')} et ${noms[3]} ${ctx[0]} :\n${ordre.map((i, j) => `• ${noms[j]} : ${strs[i]}`).join('\n')}\n**${ctx[1]}**`;
const q = this._6A_q(id, t, 'Raisonner', {
title: 'Comparer des écritures différentes',
statement: stmt,
hint1: 'Convertis chaque nombre en écriture décimale.',
hint2: 'Un pourcentage est une fraction de dénominateur 100 ; une fraction $\\frac{a}{b}$ est égale au quotient $a \\div b$.',
solution: `En écriture décimale : $\\frac{${fr[0]}}{${fr[1]}} = ${this._6tex(vals[0] / 1000)}$ ; $${p}\\,\\% = ${this._6tex(vals[1] / 1000)}$ ; $${this._6tex(dec / 1000)}$ ; $\\frac{${n}}{1\\,000} = ${this._6tex(n / 1000)}$.\nLe plus grand est **${strs[imax]}**.`,
_v: { k: '6N1.plusgrand', fa: fr[0], fb: fr[1], p, dec, n }
});
return this._6mcq(q, strs[imax], strs.filter((s, i) => i !== imax));
},
generate6N5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N5';
const sk = 'Calculer';
const tx = v => this._6tex(v);
const euclide = (a, b, ask, title) => {
const q0 = Math.floor(a / b), r = a % b;
return this._6A_q(id, t, sk, {
title,
statement: `Effectuer la division euclidienne de $${tx(a)}$ par $${b}$.\n**Quel est le ${ask === 'q' ? 'quotient' : 'reste'} ?**`,
type: 'exact', answer: String(ask === 'q' ? q0 : r), placeholder: PH_INT,
hint1: `Cherche le plus grand multiple de $${b}$ inférieur ou égal à $${tx(a)}$.`,
hint2: 'Le reste doit être strictement inférieur au diviseur.',
solution: `$$${tx(a)} = ${b} \\times ${tx(q0)} + ${r} \\quad \\text{avec} \\quad ${r} < ${b}$$ Le quotient est $${tx(q0)}$ et le reste est $${r}$.`,
_v: { k: '6N5.euclide', a, b, ask }
});
};
if (t === 1) {
const sub = this.randChoice(['euclide', 'diviseur', 'critere']);
if (sub === 'euclide') {
const b = this.randInt(2, 12), q0 = this.randInt(3, 60), r = this.randInt(0, b - 1);
return euclide(b * q0 + r, b, this.randChoice(['q', 'r']), 'Division euclidienne');
}
if (sub === 'diviseur') {
const d = this.randInt(2, 12);
const yes = Math.random() < 0.5;
let n = d * this.randInt(3, 25);
if (!yes) n += this.randInt(1, d - 1);
const correct = n % d === 0 ? 'Oui' : 'Non';
const word = this.randChoice(['diviseur', 'multiple']);
const st = word === 'diviseur' ? `Le nombre $${d}$ est-il un diviseur de $${n}$ ?` : `Le nombre $${n}$ est-il un multiple de $${d}$ ?`;
const q = this._6A_q(id, t, 'Raisonner', {
title: word === 'diviseur' ? 'Reconnaître un diviseur' : 'Reconnaître un multiple',
statement: st,
hint1: `Effectue la division euclidienne de $${n}$ par $${d}$ et regarde le reste.`,
hint2: 'Si le reste est nul, alors la réponse est oui.',
solution: `$${n} = ${d} \\times ${Math.floor(n / d)} + ${n % d}$. Le reste ${n % d === 0 ? 'est nul' : 'n\'est pas nul'} : la réponse est **${correct.toLowerCase()}**.`,
_v: { k: '6N5.diviseur', n, d }
});
return this._6mcq(q, correct, ['Oui', 'Non']);
}
const k = this.randChoice([2, 5, 10]);
const good = k * this.randInt(12, 1111);
const nums = [good];
const sumDig = c => String(c).split('').reduce((a, b) => a + +b, 0);
const trap = {
2: c => c % 2 === 1 && +String(c)[0] % 2 === 0,
5: c => sumDig(c) % 5 === 0 || String(c).includes('5'),
10: c => c % 5 === 0
}[k];
for (let tries = 0; nums.length < 3 && tries < 500; tries++) {
const c = this.randInt(100, 9999);
if (c % k !== 0 && trap(c) && !nums.includes(c)) nums.push(c);
}
while (nums.length < 4) {
const c = this.randInt(100, 9999);
if (c % k !== 0 && !nums.includes(c)) nums.push(c);
}
const crit = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0' }[k];
const q = this._6A_q(id, t, 'Raisonner', {
title: `Critère de divisibilité par ${k}`,
statement: this.randChoice([
`Parmi ces nombres, lequel est divisible par $${k}$ ?`,
`Lequel de ces nombres est un multiple de $${k}$ ?`,
`Pour lequel de ces nombres la division euclidienne par $${k}$ a-t-elle un reste nul ?`,
`Lequel de ces nombres admet $${k}$ comme diviseur ?`,
`${this.randChoice(PRENOMS6)} veut répartir des ${this.randChoice(['billes', 'cartes', 'bonbons', 'images', 'perles'])} en $${k}$ paquets identiques, sans qu'il en reste. Quel nombre d'objets le permet ?`,
`${this.randChoice(PRENOMS6)} veut coller sa collection de timbres dans $${k}$ albums, avec le même nombre de timbres dans chacun. Quel nombre de timbres le permet ?`
]),
hint1: `Un nombre entier est divisible par ${k} si ${crit}.`,
hint2: 'Teste le critère sur chacun des nombres.',
solution: `Un nombre est divisible par ${k} si ${crit}. Seul **$${tx(good)}$** vérifie ce critère.`,
_v: { k: '6N5.critere', k6: k, nums }
});
return this._6mcq(q, `$${tx(good)}$`, nums.slice(1).map(n => `$${tx(n)}$`));
}
if (t === 2) {
const sub = this.randChoice(['div_dec', 'euclide_grand', 'boites']);
if (sub === 'div_dec') {
const d = this.randInt(2, 9), qv = this.randInt(11, 999);
const scale = this.randChoice([10, 100]);
const x = qv * d;
return this._6A_q(id, t, sk, {
title: 'Diviser un décimal par un entier',
statement: `Calculer :\n$$${tx(x / scale)} \\div ${d}$$`,
type: 'exact', answer: this._6ans(qv / scale), placeholder: PH_DEC,
hint1: 'Pose la division : quand tu « abaisses » le premier chiffre après la virgule, place la virgule au quotient.',
hint2: `Vérifie en multipliant ton résultat par $${d}$.`,
solution: `$$${tx(x / scale)} \\div ${d} = ${tx(qv / scale)} \\quad \\text{car} \\quad ${d} \\times ${tx(qv / scale)} = ${tx(x / scale)}$$`,
_v: { k: '6N5.div', num: x, den: d * scale }
});
}
if (sub === 'euclide_grand') {
const b = this.randInt(11, 99), q0 = this.randInt(12, 99), r = this.randInt(0, b - 1);
return euclide(b * q0 + r, b, this.randChoice(['q', 'r']), 'Division euclidienne par un nombre à deux chiffres');
}
const b = this.randChoice([6, 8, 10, 12, 15, 20, 24, 25, 30]);
let n = this.randInt(70, 600);
if (n % b === 0) n += this.randInt(1, b - 1);
const ask = this.randChoice(['min', 'pleines']);
const obj = this.randChoice([['œufs', 'boîtes', 'une boîte', 'complètement remplies'], ['balles', 'caisses', 'une caisse', 'complètement remplies'], ['bouteilles', 'cartons', 'un carton', 'complètement remplis'], ['photos', 'pages d\'album', 'une page', 'complètement remplies']]);
const ans = ask === 'min' ? Math.ceil(n / b) : Math.floor(n / b);
return this._6A_q(id, t, 'Modéliser', {
title: 'Problème de rangement',
statement: `On range ${n} ${obj[0]} dans des ${obj[1]} de ${b}.\n**${ask === 'min' ? `Combien faut-il de ${obj[1]} au minimum pour tout ranger ?` : `Combien de ${obj[1]} seront ${obj[3]} ?`}**`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Effectue la division euclidienne de ${n} par ${b}.`,
hint2: ask === 'min' ? `S'il y a un reste, il faut ${obj[2]} de plus pour ce qui n'est pas encore rangé.` : `Le quotient donne le nombre de ${obj[1]} ${obj[3]}.`,
solution: `$${n} = ${b} \\times ${Math.floor(n / b)} + ${n % b}$.\n${ask === 'min' ? `Le reste n'est pas nul : il faut ${obj[2]} de plus pour finir de ranger. Il faut donc **${ans}** ${obj[1]}.` : `**${ans}** ${obj[1]} seront ${obj[3]}.`}`,
_v: { k: '6N5.boites', n, b, ask }
});
}
if (t === 3) {
const sub = this.randChoice(['egalite', 'nb_div', 'div_term', 'partage']);
if (sub === 'egalite') {
const b = this.randInt(3, 25), q0 = this.randInt(5, 150), r = this.randInt(1, b - 1);
return this._6A_q(id, t, 'Raisonner', {
title: 'Retrouver le dividende',
statement: `Dans une division euclidienne, le diviseur est $${b}$, le quotient est $${q0}$ et le reste est $${r}$.\n**Quel est le dividende ?**`,
type: 'exact', answer: String(b * q0 + r), placeholder: PH_INT,
hint1: 'Dividende = diviseur × quotient + reste.',
hint2: `Calcule $${b} \\times ${q0} + ${r}$.`,
solution: `L'égalité de la division euclidienne s'écrit : dividende = diviseur × quotient + reste (avec reste < diviseur).\n$$${b} \\times ${q0} + ${r} = ${tx(b * q0)} + ${r} = ${tx(b * q0 + r)}$$\nLe dividende est **${b * q0 + r}**.`,
_v: { k: '6N5.dividende', b, q0, r }
});
}
if (sub === 'nb_div') {
const n = this.randInt(12, 100);
const divs = [];
for (let i = 1; i <= n; i++) if (n % i === 0) divs.push(i);
return this._6A_q(id, t, 'Chercher', {
title: 'Liste des diviseurs',
statement: `Combien le nombre $${n}$ a-t-il de diviseurs ? *(1 et ${n} compris)*`,
type: 'exact', answer: String(divs.length), placeholder: PH_INT,
hint1: 'Cherche les diviseurs par paires : si $a \\times b = ' + n + '$, alors $a$ et $b$ sont deux diviseurs.',
hint2: 'Un diviseur d\'un nombre est un entier par lequel la division tombe juste (reste nul). Teste les entiers dans l\'ordre croissant jusqu\'à ce que les paires se répètent.',
solution: `Les diviseurs de $${n}$ sont : ${divs.join(' ; ')}. Il y en a **${divs.length}**.`,
_v: { k: '6N5.nbdiv', n }
});
}
if (sub === 'div_term') {
const d = this.randChoice([2, 4, 5, 8]);
let n = this.randInt(3, 99);
if (n % d === 0) n += 1;
return this._6A_q(id, t, sk, {
title: 'Quotient décimal exact',
statement: `Calculer le quotient décimal exact :\n$$${n} \\div ${d}$$`,
type: 'exact', answer: this._6ans(n / d), placeholder: PH_DEC,
hint1: `Écris $${n}$ sous la forme $${n}{,}000$ et continue la division après la virgule.`,
hint2: 'Arrête-toi lorsque le reste devient nul.',
solution: `On pose la division de $${n}$ par $${d}$ ; quand il reste un reste non nul après les unités, on place la virgule au quotient et on continue avec des zéros ($${n} = ${n}{,}000$) jusqu'à obtenir un reste nul.\n$$${n} \\div ${d} = ${tx(n / d)} \\quad \\text{car} \\quad ${d} \\times ${tx(n / d)} = ${n}$$`,
_v: { k: '6N5.div', num: n, den: d }
});
}
const d = this.randInt(3, 9), part = this.randInt(105, 2500);
const total = part * d;
const names = this.shuffle(PRENOMS6).slice(0, 2);
return this._6A_q(id, t, 'Modéliser', {
title: 'Problème de partage équitable',
statement: `${names[0]}, ${names[1]} et ${d - 2} autre${d - 2 > 1 ? 's' : ''} ami${d - 2 > 1 ? 's' : ''} se partagent équitablement ${this._6A_money(total)} €, soit ${d} personnes en tout.\n**Quelle somme reçoit chacun ?** (en euros)`,
type: 'exact', answer: this._6ans(part / 100), placeholder: PH_DEC,
hint1: `Partager équitablement entre ${d} personnes, c'est diviser par ${d}.`,
hint2: `Calcule $${tx(total / 100)} \\div ${d}$.`,
solution: `Partager équitablement entre ${d} personnes revient à diviser par ${d} :\n$$${tx(total / 100)} \\div ${d} = ${tx(part / 100)}$$\nVérification : $${d} \\times ${tx(part / 100)} = ${tx(total / 100)}$. Chacun reçoit **${this._6A_money(part)} €**.`,
_v: { k: '6N5.div', num: total, den: d * 100 }
});
}
const sub = this.randChoice(['ppcm', 'commun', 'chiffre9', 'jour']);
if (sub === 'ppcm') {
const L = [4, 6, 8, 9, 10, 12, 15, 18, 20];
const a = this.randChoice(L), b = this.randChoice(L.filter(x => x % a && a % x && this.gcd(a, x) > 1));
const g = this.gcd(a, b), l = a * b / g;
const listeM = x => Array.from({ length: l / x }, (_, i) => x * (i + 1)).map(v => (v === l ? `**${v}**` : v)).join(', ');
const ctx = this.randChoice([
['Deux bus partent ensemble du terminus à 7 h. Le premier repasse toutes les', 'minutes et le second toutes les', 'Dans combien de minutes repartiront-ils de nouveau ensemble pour la première fois ?'],
['Deux phares s\'allument en même temps. Le premier s\'allume toutes les', 'secondes et le second toutes les', 'Au bout de combien de secondes s\'allumeront-ils de nouveau ensemble pour la première fois ?'],
['Deux coureurs partent ensemble de la ligne de départ. L\'un fait un tour de piste en', 'minutes, l\'autre en', 'Au bout de combien de minutes se retrouveront-ils ensemble sur la ligne pour la première fois ?']
]);
return this._6A_q(id, t, 'Chercher', {
title: 'Premier multiple commun',
statement: `${ctx[0]} ${a} ${ctx[1]} ${b}.\n**${ctx[2]}**`,
type: 'exact', answer: String(l), placeholder: PH_INT,
hint1: `Écris la liste des multiples de ${a} et celle des multiples de ${b}.`,
hint2: 'Cherche le plus petit nombre (non nul) présent dans les deux listes.',
solution: `Multiples de ${a} : ${listeM(a)}…\nMultiples de ${b} : ${listeM(b)}…\nLe premier nombre présent dans les deux listes est **${l}** : c'est le premier multiple commun ($${l} = ${a} \\times ${l / a} = ${b} \\times ${l / b}$).`,
_v: { k: '6N5.ppcm', a, b }
});
}
if (sub === 'commun') {
const pairs = [[2, 5], [4, 5], [2, 7], [5, 7], [4, 7], [5, 6], [5, 8], [7, 8]];
const [a, b] = this.randChoice(pairs);
const N = this.randInt(100, 999);
const l = a * b;
const ans = (Math.floor(N / l) + 1) * l;
return this._6A_q(id, t, 'Raisonner', {
title: 'Divisible par deux nombres',
statement: `Quel est le plus petit nombre entier **strictement supérieur à $${N}$** qui est divisible à la fois par $${a}$ et par $${b}$ ?`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Calcule d'abord le plus petit nombre non nul divisible à la fois par ${a} et par ${b}, puis cherche ses multiples après ${N}.`,
hint2: `Comme ${a} et ${b} n'ont pas d'autre diviseur commun que 1, un nombre divisible par les deux est un multiple de leur produit.`,
solution: `Les nombres divisibles par ${a} et par ${b} sont les multiples de ${l}. $${N} = ${l} \\times ${Math.floor(N / l)} + ${N % l}$, donc le suivant est $${l} \\times ${Math.floor(N / l) + 1} = ${ans}$.`,
_v: { k: '6N5.commun', a, b, N }
});
}
if (sub === 'chiffre9') {
let digits, pos, missing;
do {
const len = this.randInt(3, 5);
digits = [this.randInt(1, 9)];
for (let i = 1; i < len; i++) digits.push(this.randInt(0, 9));
pos = this.randInt(1, len - 1);
const s = digits.reduce((acc, d, i) => acc + (i === pos ? 0 : d), 0);
missing = (9 - (s % 9)) % 9;
} while (missing === 0);
const shown = digits.map((d, i) => (i === pos ? '\\square' : String(d))).join('');
const known = digits.reduce((a2, d, i) => a2 + (i === pos ? 0 : d), 0);
return this._6A_q(id, t, 'Raisonner', {
title: 'Chiffre manquant et divisibilité par 9',
statement: `**Pour aller plus loin** (critère étudié en 5e) : un nombre est divisible par $9$ si la somme de ses chiffres est un multiple de $9$.\nQuel chiffre faut-il écrire à la place de $\\square$ pour que le nombre $${shown}$ soit divisible par $9$ ?`,
type: 'exact', answer: String(missing), placeholder: 'Ex : 4',
hint1: 'Calcule la somme des chiffres connus, puis cherche ce qu\'il manque pour atteindre un multiple de 9.',
hint2: `Les chiffres connus donnent l'addition $${digits.filter((d, i) => i !== pos).join(' + ')}$. Calcule-la, puis cherche le multiple de $9$ immédiatement supérieur.`,
solution: `Somme des chiffres connus : $${digits.filter((d, i) => i !== pos).join(' + ')} = ${known}$. Le multiple de $9$ suivant est $${known + missing}$ : il faut ajouter **${missing}**.`,
_hintLeakOk: true,
_v: { k: '6N5.chiffre9', digits, pos }
});
}
const start = this.randInt(0, 6), N = 7 * this.randInt(2, 56) + this.randInt(1, 6);
const correct = JOURS6[(start + N) % 7];
const q = this._6A_q(id, t, 'Modéliser', {
title: 'Calendrier et division euclidienne',
statement: `Aujourd'hui, nous sommes ${JOURS6[start]}.\n**Quel jour de la semaine serons-nous dans ${N} jours ?**`,
hint1: 'Une semaine compte 7 jours : tous les 7 jours, on retombe sur le même jour.',
hint2: `Effectue la division euclidienne de ${N} par 7 et utilise le reste.`,
solution: `$${N} = 7 \\times ${Math.floor(N / 7)} + ${N % 7}$. Après ${Math.floor(N / 7)} semaines complètes, on est encore ${JOURS6[start]} ; on avance ensuite de ${N % 7} jour${N % 7 > 1 ? 's' : ''} : ce sera **${correct}**.`,
_v: { k: '6N5.jour', start, N }
});
return this._6mcq(q, correct, this.shuffle(JOURS6.filter(j => j !== correct)));
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N1', '6N5'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
delete REG[id];
const orig = G['generate' + id];
if (typeof orig !== 'function') continue;
G['generate' + id] = function (tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const s = REG[id] && REG[id][t];
if (!s || !s.fams.length) return orig.call(this, t, mastery);
const r = Math.random() * (s.w + s.fams.length);
if (r >= s.w) {
const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
if (q) return q;
}
for (let i = 0; i < 40; i++) {
const q = orig.call(this, t, mastery);
if (!q || !q._v || !s.drop.has(q._v.k)) return q;
}
return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
};
}
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
const w99 = (n, fin) => {
if (n < 17) return UNITS[n];
if (n < 20) return 'dix-' + UNITS[n - 10];
if (n < 70) {
const d = Math.floor(n / 10), u = n % 10;
return u === 0 ? TENS[d] : u === 1 ? `${TENS[d]}-et-un` : `${TENS[d]}-${UNITS[u]}`;
}
if (n < 80) return n === 71 ? 'soixante-et-onze' : 'soixante-' + w99(n - 60, true);
if (n === 80) return fin ? 'quatre-vingts' : 'quatre-vingt';
return 'quatre-vingt-' + w99(n - 80, true);
};
const w999 = (n, fin) => {
const h = Math.floor(n / 100), r = n % 100;
let s = '';
if (h === 1) s = 'cent';
else if (h > 1) s = UNITS[h] + '-cent' + (r === 0 && fin ? 's' : '');
if (r) s += (s ? '-' : '') + w99(r, fin);
return s;
};
const enLettres = (n) => {
const M = Math.floor(n / 1e6), K = Math.floor(n / 1000) % 1000, U = n % 1000;
const parts = [];
if (M) parts.push(M === 1 ? 'un million' : `${w999(M, true)} millions`);
const low = [];
if (K) low.push(K === 1 ? 'mille' : `${w999(K, false)}-mille`);
if (U) low.push(w999(U, true));
if (low.length) parts.push(low.join('-'));
return parts.join(' ');
};
G._6X_add('6N1', 1, function () {
const RANKS = [[3, 'milliers', 1000], [2, 'centaines', 100], [1, 'dizaines', 10], [0, 'unités', 1], [-1, 'dixièmes', 0.1], [-2, 'centièmes', 0.01], [-3, 'millièmes', 0.001]];
let digits, p, d;
do {
digits = [this.randInt(1, 9)];
for (let i = 0; i < 6; i++) digits.push(this.randInt(0, 9));
p = this.randChoice(RANKS);
d = digits[3 - p[0]];
} while (d < 2 || digits.filter(x => x === d).length > 1);
const m = parseInt(digits.join(''), 10);
const val = this._6r(d * p[2]);
return this._6A_q('6N1', 1, 'Chercher', {
title: 'Valeur d\'un chiffre dans un nombre',
statement: `Dans le nombre $${this._6tex(m / 1000)}$, **quelle valeur représente le chiffre $${d}$ ?**\n*(Exemple : dans $352$, le chiffre $5$ représente $50$.)*`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `Repère d'abord le rang du chiffre $${d}$ (unités, dizaines, dixièmes…).`,
hint2: 'Un chiffre au rang des dizaines vaut ce chiffre × 10 ; au rang des dixièmes, ce chiffre × 0,1 ; au rang des centièmes, ce chiffre × 0,01, etc.',
solution: `**Étape 1 :** dans $${this._6tex(m / 1000)}$, le chiffre $${d}$ est au rang des **${p[1]}**.\n**Étape 2 :** il représente donc $${d}$ ${p[1]}, c'est-à-dire $${d} \\times ${this._6tex(p[2])} = ${this._6tex(val)}$.`,
_v: { k: '6N1.valeur', m, d }
});
});
G._6X_add('6N1', 1, function () {
let n;
const r = Math.random();
if (r < 0.35) n = this.randInt(1001, 99999);
else if (r < 0.75) n = this.randInt(100001, 999999);
else n = this.randInt(1, 9) * 1e6 + this.randInt(0, 999) * 1000 + this.randInt(0, 999);
if (Math.random() < 0.4) n = n - (n % 1000) + this.randChoice([0, 7, 80, 71, 91, 200]);
const words = enLettres(n);
return this._6A_q('6N1', 1, 'Chercher', {
title: 'Écrire en chiffres un nombre donné en lettres',
statement: `Écrire en chiffres le nombre :\n**${words}**\n*(Saisir le nombre sans espace.)*`,
type: 'exact', answer: String(n), placeholder: 'Ex : 205030',
hint1: 'Découpe l\'écriture en lettres autour des mots « million » et « mille » : chaque morceau remplit une classe de trois chiffres.',
hint2: 'Classes de trois chiffres : millions | milliers | unités. Une classe vide ou incomplète se complète avec des zéros.',
solution: `On remplit les classes de trois chiffres de gauche à droite (millions | milliers | unités), en complétant par des zéros :\n$$${this._6tex(n)}$$\nRéponse : **${n}**.`,
_v: { k: '6N1.lettres', words }
});
});
G._6X_origWeight('6N1', 1, 3);
G._6X_add('6N1', 2, function () {
const k = this.randInt(2, 9), u = this.randChoice([80, 200, 300, 280, 500, 180, 700, 380, 81, 205, 480, 900]);
const n = k * 1000 + u;
const ok = enLettres(n);
const agree = /cents/.test(ok) ? ok.replace('cents', 'cent') : /vingts/.test(ok) ? ok.replace('vingts', 'vingt') : /-cent-/.test(ok) ? ok.replace('-cent-', '-cents-') : ok.replace('quatre-vingt-', 'quatre-vingts-');
const wrongs = [ok.replace('-mille', '-milles'), agree, enLettres(k * 1e6 + u)];
const q = this._6A_q('6N1', 2, 'Chercher', {
title: 'Écrire un nombre en lettres',
statement: `Quelle est l'écriture en lettres correcte du nombre $${this._6tex(n)}$ ?`,
hint1: 'Lis le nombre classe par classe : d\'abord la classe des milliers, puis celle des unités simples.',
hint2: '« Mille » est invariable ; « cent » et « vingt » prennent un s quand ils sont multipliés et terminent le nombre ; on relie les mots-nombres par des traits d\'union.',
solution: `$${this._6tex(n)}$ = ${k} milliers et ${u} unités. On écrit : **${ok}**.\n« Mille » ne prend jamais de s ; « cent » et « vingt » ne prennent un s que s'ils sont multipliés et terminent le nombre.`,
_v: { k: '6N1.enlettres', n }
});
return this._6mcq(q, ok, wrongs);
});
G._6X_origWeight('6N1', 2, 4);
G._6X_add('6N1', 4, function () {
const ds = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
const fmt = this.randChoice([[2, 2], [1, 3], [3, 1]]);
const ask = this.randChoice(['grand', 'petit']);
const sorted = ds.slice().sort((x, y) => (ask === 'grand' ? y - x : x - y));
const str = sorted.join('');
const val = parseInt(str, 10) / Math.pow(10, fmt[1]);
return this._6A_q('6N1', 4, 'Raisonner', {
title: 'Former le plus grand ou le plus petit décimal',
statement: `Avec les chiffres $${ds.join('$ ; $')}$, utilisés **chacun une seule fois**, on écrit un nombre ayant ${fmt[0]} chiffre${fmt[0] > 1 ? 's' : ''} avant la virgule et ${fmt[1]} chiffre${fmt[1] > 1 ? 's' : ''} après la virgule.\n**Quel est le plus ${ask} nombre que l'on peut écrire ?**`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `Le chiffre placé le plus à gauche a le plus de poids : choisis-le en premier, puis le suivant, etc.`,
hint2: 'Pour comparer deux décimaux, on compare les chiffres de même rang en partant de la gauche.',
solution: `Pour obtenir le plus ${ask} nombre, on place les chiffres du plus ${ask} au plus ${ask === 'grand' ? 'petit' : 'grand'}, du rang le plus fort au rang le plus faible : ${sorted.join(', ')}.\nOn place la virgule après ${fmt[0]} chiffre${fmt[0] > 1 ? 's' : ''} : **$${this._6tex(val)}$**.`,
_v: { k: '6N1.chiffres', ds, ent: fmt[0], dec: fmt[1], ask }
});
});
G._6X_origWeight('6N1', 4, 4);
G._6X_add('6N5', 1, function () {
const d = this.randInt(2, 9), q0 = this.randInt(2, 12);
const n = d * q0;
const form = this.randChoice(['div', 'trou']);
return this._6A_q('6N5', 1, 'Calculer', {
title: form === 'div' ? 'Quotient exact (tables de multiplication)' : 'Facteur manquant',
statement: form === 'div' ? `Calculer mentalement :\n$$${n} \\div ${d}$$` : `Compléter :\n$$${d} \\times \\dots = ${n}$$`,
type: 'exact', answer: String(q0), placeholder: PH_INT,
hint1: `Cherche dans la table de ${d} le nombre qui donne $${n}$.`,
hint2: `Diviser $${n}$ par $${d}$, c'est chercher le nombre qui, multiplié par $${d}$, donne $${n}$.`,
solution: `Dans la table de ${d} : $${d} \\times ${q0} = ${n}$.\n${form === 'div' ? `Donc $${n} \\div ${d} = ${q0}$.` : `Le facteur manquant est **${q0}**.`}`,
_v: { k: '6N5.tables', n, d }
});
});
G._6X_origWeight('6N5', 1, 3);
G._6X_add('6N5', 2, function () {
const d = this.randInt(3, 15), N = this.randInt(40, 300);
const ans = Math.floor(N / d);
return this._6A_q('6N5', 2, 'Raisonner', {
title: 'Compter des multiples',
statement: `Combien y a-t-il de multiples de $${d}$ compris entre $1$ et $${N}$ (inclus) ?`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Écris les multiples de $${d}$ dans l'ordre : jusqu'à quel facteur peut-on aller sans dépasser $${N}$ ?`,
hint2: 'Dans une division euclidienne, le quotient indique combien de fois le diviseur « rentre » dans le dividende.',
solution: `Division euclidienne : $${N} = ${d} \\times ${ans} + ${N % d}$ avec $${N % d} < ${d}$.\nLes multiples cherchés sont $${d} \\times 1$, …, $${d} \\times ${ans} = ${d * ans}$ : il y en a **${ans}**.`,
_v: { k: '6N5.nbmult', d, N }
});
});
G._6X_add('6N5', 2, function () {
const k = this.randChoice([2, 5, 10]);
const want = this.randChoice([1, 2, 4, 5]);
const list = k === 5 && want > 1 ? [10 * this.randInt(12, 990), 10 * this.randInt(12, 990) + 5] : [];
while (list.length < want) { const c = k * this.randInt(12, Math.floor(9999 / k)); if (!list.includes(c)) list.push(c); }
if (k === 10) list.push(10 * this.randInt(12, 990) + 5);
while (list.length < 6) { const c = this.randInt(100, 9999); if (c % k !== 0 && !list.includes(c)) list.push(c); }
const nums = this.shuffle(list);
const tx = v => this._6tex(v);
const crit = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0' }[k];
return this._6A_q('6N5', 2, 'Raisonner', {
title: 'Critères de divisibilité',
statement: `On considère les nombres : ${nums.map(c => `$${tx(c)}$`).join(' ; ')}.\n**Combien de ces nombres sont divisibles par $${k}$ ?**`,
type: 'exact', answer: String(want), placeholder: PH_INT,
hint1: `Un nombre est divisible par ${k} si ${crit}.`,
hint2: `Regarde le chiffre des unités de chaque nombre : pour $${tx(nums[0])}$, c'est $${nums[0] % 10}$, donc ce nombre ${nums[0] % k === 0 ? 'est' : 'n\'est pas'} divisible par ${k}.`,
solution: `Un nombre est divisible par ${k} si ${crit}.\n${nums.map(c => `• $${tx(c)}$ : chiffre des unités $${c % 10}$, ${c % k === 0 ? 'divisible' : 'non divisible'} par ${k}`).join('\n')}\nIl y en a **${want}**.`,
_hintLeakOk: true,
_v: { k: '6N5.criteres', k6: k, nums }
});
});
G._6X_origWeight('6N5', 2, 3);
G._6X_add('6N5', 3, function () {
let n, d;
do { n = this.randInt(10, 400); d = this.randChoice([3, 6, 7, 9]); } while ((n * 1000) % d === 0 || Math.round(10 * (n % d) / d) === n % d);
const prec = this.randChoice([['au dixième', 10], ['au centième', 100]]);
const ans = Math.round(n / d * prec[1]) / prec[1];
const tr = Math.floor(n / d * prec[1] * 10) / (prec[1] * 10);
return this._6A_q('6N5', 3, 'Calculer', {
title: 'Valeur approchée d\'un quotient',
statement: `Donner l'arrondi ${prec[0]} du quotient :\n$$${n} \\div ${d}$$`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
hint1: `Pose la division et calcule un chiffre de plus que la précision demandée.`,
hint2: `Pour arrondir ${prec[0]}, on regarde le chiffre suivant : de 0 à 4 on garde, de 5 à 9 on augmente d'un.`,
solution: `**Étape 1 :** la division ne s'arrête pas ; on calcule $${n} \\div ${d} \\approx ${this._6tex(tr)}\\dots$\n**Étape 2 :** on regarde le chiffre ${prec[1] === 10 ? 'des centièmes' : 'des millièmes'} pour arrondir ${prec[0]}.\nL'arrondi ${prec[0]} est **$${this._6tex(ans)}$**.`,
_v: { k: '6N5.approche', n, d, p: prec[1] }
});
});
G._6X_origWeight('6N5', 3, 4);
G._6X_add('6N5', 4, function () {
const pairs = [[3, 4], [4, 5], [3, 5], [5, 6], [4, 7], [3, 7], [5, 7], [2, 9]];
const [a, b] = this.randChoice(pairs);
const L = a * b;
const lo = this.randInt(2, 8) * 10;
let n;
do { n = this.randInt(lo, lo + L - 1); } while (n % a === 0 || n % b === 0);
const ra = n % a, rb = n % b;
const obj = this.randChoice(['billes', 'cartes', 'perles', 'timbres']);
return this._6A_q('6N5', 4, 'Chercher', {
title: 'Énigme des restes',
statement: `Une collection compte entre $${lo}$ et $${lo + L - 1}$ ${obj}.\n• Si on les range par paquets de $${a}$, il en reste $${ra}$.\n• Si on les range par paquets de $${b}$, il en reste $${rb}$.\n**Combien y a-t-il de ${obj} ?**`,
type: 'exact', answer: String(n), placeholder: PH_INT,
hint1: `Écris les nombres de l'intervalle dont le reste dans la division par $${b}$ est $${rb}$, puis teste-les avec $${a}$.`,
hint2: 'Dans une division euclidienne : dividende = diviseur × quotient + reste, avec reste < diviseur.',
solution: `**Étape 1 :** nombres entre $${lo}$ et $${lo + L - 1}$ de la forme $${b} \\times q + ${rb}$ : ${(() => { const l = []; for (let m = lo; m < lo + L; m++) if (m % b === rb) l.push(m); return l.join(' ; '); })()}.\n**Étape 2 :** parmi eux, seul $${n}$ a pour reste $${ra}$ dans la division par $${a}$ : $${n} = ${a} \\times ${Math.floor(n / a)} + ${ra}$.\nIl y a **${n}** ${obj}.`,
_v: { k: '6N5.restes', a, b, lo, ra, rb }
});
});
G._6X_origWeight('6N5', 4, 4);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-01': ['6N5', 'N5', '6N1']
};
const STATIC_SHARE = { 1: 0.1, 2: 0.15, 3: 0.4, 4: 0.55 };
const TITLE_FIXES = [
[/^Pour aller plus loin\s*:\s*/, ''],
[/^Défi,\s*pour aller plus loin\s*:\s*/, 'Défi : '],
[/\s*\(pour aller plus loin\)/gi, ''],
[/^Complément \(utile en seconde\)\s*:\s*/, ''],
[/^Défi\s+(?:[3-6](?:ème|e)|Seconde|seconde)\s*:\s*/, 'Défi : '],
[/^Problème type [Bb]revet\s*:\s*/, 'Problème en plusieurs étapes : '],
[/^Défi type [Bb]revet\s*:\s*/, 'Défi : '],
[/\s*\((?:[3-6](?:ème|e)|[Bb]revet|[Ss]econde)\)/g, ''],
[/\s+type [Bb]revet\b/g, ''],
[/\s+(?:en|de) [3-6](?:ème|e)\b/g, '']
];
const upperFirst = s => s.replace(/^([a-zàâçéèêëîïôûù])/, c => c.toUpperCase());
const adaptTitle = s => upperFirst(TITLE_FIXES.reduce((acc, [re, by]) => acc.replace(re, by), String(s)).trim());
const adaptStatement = s => {
const out = String(s)
.replace(/^\*\*Pour aller plus loin — Complément \(utile en seconde\)\.\*\*\s*/, '')
.replace(/^\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*(?:[.:]\s*)?/, '');
return out === s ? s : upperFirst(out);
};
const adaptText = s => String(s)
.replace(/\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*:\s*([a-zàâçéèêëîïôûù])/g, (m, c) => c.toUpperCase())
.replace(/\(relation démontrée dans le cours, rubrique « Pour aller plus loin »\)/g, '(conséquence du théorème de Pythagore dans le triangle rectangle)')
.replace(/Formule directe de Seconde\s*:/g, 'Formule directe :');
const VOUS_ER = ('abaisse additionne affiche ajoute analyse applique arrête arrange associe barre calcule cherche colorie commence compare '
+ 'compte confronte considère continue contrôle coche cumule décale décide découpe décompose démontre dessine détermine '
+ 'développe distribue divise échange écarte effectue élimine encadre enlève essaie estime étudie évalue examine exécute exprime '
+ 'factorise ferme garde identifie imagine indique interprète inverse isole justifie laisse liste marque mesure mime multiplie nomme note '
+ 'observe oublie ouvre partage passe pense place plie pose précise procède raisonne ramène range rappelle rapporte rassemble recompte '
+ 'recopie recommence recule regarde regroupe relève remarque remonte remplace renverse repère répète reporte représente respecte '
+ 'retire retourne retrouve sépare simplifie situe souligne superpose supprime tape termine teste trace transforme travaille traite '
+ 'trie trouve utilise vérifie appelle avance cite complète déplace déroule donne double entoure explique forme cache monte montre '
+ 'parle prolonge prouve récite tourne visualise amène élève classe occupe demande dresse aide concentre').split(' ');
const VOUS = { rappelle: 'rappelez', appelle: 'appelez', essaie: 'essayez', élève: 'élevez' };
VOUS_ER.forEach(v => { if (!VOUS[v]) VOUS[v] = v.replace(/è([a-z]+)e$/, (m, c) => (/^(?:enl|rel|ram|am)/.test(v) ? 'e' : 'é') + c + 'e') + 'z'; });
('fais faites|refais refaites|défais défaites|dis dites|écris écrivez|réécris réécrivez|décris décrivez|inscris inscrivez|lis lisez|relis relisez|'
+ 'choisis choisissez|convertis convertissez|remplis remplissez|réfléchis réfléchissez|rétablis rétablissez|arrondis arrondissez|agrandis agrandissez|'
+ 'définis définissez|établis établissez|réunis réunissez|finis finissez|traduis traduisez|réduis réduisez|déduis déduisez|construis construisez|'
+ 'reconstruis reconstruisez|soustrais soustrayez|reconnais reconnaissez|résous résolvez|mets mettez|suis suivez|parcours parcourez|rends rendez|'
+ 'descends descendez|réponds répondez|confonds confondez|étends étendez|prends prenez|reprends reprenez|pars partez|repars repartez|souviens souvenez|retiens retenez|'
+ 'reviens revenez|obtiens obtenez|sers servez|vois voyez|rabats rabattez|joins joignez|conclus concluez').split('|').forEach(p => { const [a, b] = p.split(' '); VOUS[a] = b; });
const VOUS_NOM = /^(?:note|compte|trace|place|range|marque|liste|double|forme|mesure|remarque|partage|échange|passe|pose|monte|garde|barre|tape|coche|cache|estime|rabats|suis|recule|élève|classe|demande|aide|contrôle)$/;
const VOUS_DET = /^(?:[ -](?:l[ae]s?|une?|vos|votre|t(?:on|a|es|oi)|chaque|cet?|cett?e|ces|combien|que|tous|toutes?|sur|dans|deux|trois|à|au|aux|en|entre|bien|par|jusqu'au|jusqu'à|de combien|pos|ceux|celui|celles?|direction|d'abord|ensuite|[a-zéèê]+ment|ainsi|comme|plutôt|son|sa|ses|leurs?)(?![a-zà-ÿ])| (?:l'|«|\(|\u0001|\d|[A-Z]\b))/;
const vousVerb = (verb, after, strict) => {
const low = verb.toLowerCase(), out = Object.prototype.hasOwnProperty.call(VOUS, low) ? VOUS[low] : null;
if (!out || /^-tu/.test(after) || (/^\s*:/.test(after) && VOUS_NOM.test(low)) || ((strict || VOUS_NOM.test(low)) && !VOUS_DET.test(after))) return null;
if (low === 'note' && /^ (?:\d|\u0001\d+\u0002(?! (?:l[ae]s? |l'|une? )))/.test(after)) return null;
return verb[0] === low[0] ? out : out[0].toUpperCase() + out.slice(1);
};
const vousTu = v => {
const known = { as: 'avez', es: 'êtes', peux: 'pouvez', veux: 'voulez', dois: 'devez', sais: 'savez', vas: 'allez', connais: 'connaissez', arrives: 'arrivez', lis: 'lisez', saurais: 'sauriez' };
if (Object.prototype.hasOwnProperty.call(known, v)) return known[v];
if (Object.prototype.hasOwnProperty.call(VOUS, v)) return VOUS[v];
const er = v.replace(/s$/, '');
return Object.prototype.hasOwnProperty.call(VOUS, er) ? VOUS[er] : null;
};
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿ';
const vouvoie = s => {
const kept = [];
const masked = String(s).replace(/<svg[\s\S]*?<\/svg>|```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|<[^>]+>/g, m => { kept.push(m); return '\u0001' + (kept.length - 1) + '\u0002'; });
let lost = false;
const out = masked.split(/((?:[.!?…]+(?=[\s*]|$)|\n)[\s*•)]*)/).map((part, i) => {
if (i % 2) return part;
let imp = false;
let t = part.replace(new RegExp(`^([\\s*•(–—-]*(?:(?:Puis|Ensuite|Enfin|D'abord|ou|et|Étape \\d+|Astuce|Méthode|Conseil|Rappel)\\s*(?:\\*\\*)?\\s*[,:]?\\s+(?:\\*\\*)?)?)((?:N[e'] ?)?)([${LETTRE}]+)`), (m, pre, neg, verb, pos, all) => {
const v = vousVerb(verb, all.slice(pos + m.length));
if (!v) return m;
imp = true;
return pre + neg + v;
});
const next = new RegExp(`((?:\\b(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord),? (?:ne |n')?|[,;:»)] ?(?:\\*\\*)?(?:(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord) )?(?:ne |n')?))([${LETTRE}]+)`, 'g');
const opened = imp || new RegExp('^[\\s*•(]*(?:Pour|Si|Quand|Avant|Après|Puis|Ensuite|Enfin|D\'abord|Dans|Avec|Au|À|Sur|Sous|Ici|Une fois|Lorsque)(?=[\\s,])').test(t);
t = t.replace(next, (m, pre, verb, pos, all) => {
if (verb[0] !== verb[0].toLowerCase()) { const w = /:/.test(pre) && vousVerb(verb, all.slice(pos + m.length)); return w ? pre + w : m; }
if (!(imp || /[:;]|donc/.test(pre) || (opened && /^,/.test(pre)))) return m;
const v = vousVerb(verb, all.slice(pos + m.length), !imp);
if (!v) return m;
imp = true;
return pre + v;
});
return t
.replace(new RegExp(`([${LETTRE}]+)-toi(?![${LETTRE}])`, 'g'), (m, verb) => { const v = VOUS[verb.toLowerCase()]; if (!v) { if (!/ez$/.test(verb)) lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
.replace(new RegExp(`(^|[^${LETTRE}'-])([Tt])u ((?:ne |n'|le |la |les |l'|en |y )*)((?:t'|te )?(?:en )?)(« )?([${LETTRE}]+)`, 'g'), (m, a, T, neg, refl, guil, verb) => {
const v = vousTu(verb);
if (!v) { lost = true; return m; }
return `${a}${T === 'T' ? 'V' : 'v'}ous ${neg}${refl ? 'vous ' + refl.replace(/^(?:t'|te )/, '') : ''}${guil || ''}${v}`;
})
.replace(new RegExp(`([${LETTRE}]+)-tu(?![${LETTRE}])`, 'g'), (m, verb) => { const v = vousTu(verb.toLowerCase()); if (!v) { lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
.replace(new RegExp(`(^|[^${LETTRE}'])(ton|ta|tes|te|toi|Ton|Ta|Tes)(?![${LETTRE}'\u2019])`, 'g'), (m, a, w) => a + { ton: 'votre', ta: 'votre', tes: 'vos', te: 'vous', toi: 'vous', Ton: 'Votre', Ta: 'Votre', Tes: 'Vos' }[w])
.replace(new RegExp(`(^|[^${LETTRE}'-])t'(?=[aeiouyhéèê])`, 'g'), '$1vous ');
}).join('');
return lost ? String(s) : out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[Number(i)]);
};
const api = {
CRPE_SOURCES: Object.assign({}, window.MathsGenerators.CRPE_SOURCES, SOURCES),
_crpeFromCollege(chapterId, tier, mastery) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const sources = (SOURCES[chapterId] || []).filter(s => typeof this['generate' + s] === 'function');
if (!sources.length) return null;
const src = sources[Math.floor(Math.random() * sources.length)];
const srcTier = t < 4 && Math.random() < 0.5 ? t + 1 : t;
let q = null;
try {
q = this['generate' + src](srcTier, mastery);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (q.title) q.title = adaptTitle(q.title);
q.statement = vouvoie(adaptStatement(q.statement));
['hint1', 'hint2', 'solution'].forEach(k => { if (typeof q[k] === 'string') q[k] = vouvoie(adaptText(q[k])); });
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${src}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach(id => {
api['generate' + id] = function (tier, mastery) {
return api._crpeFromCollege.call(this, id, tier, mastery);
};
});
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const casEleve = (sujets) => {
const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
for (let k = 0; k < 20000 && p.length < 3; k++) {
const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
p.push(d);
}
if (p.length < 3) throw new Error('règle fausse : données introuvables');
const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
return { s, regle, voir, p, lignes, calcul };
};
const analyser = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), autres = s.regles.filter((x) => x !== regle);
return qcm({
title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
options: [regle.t, ...autres.map((x) => x.t)],
explanations: ['', ...autres.map((x) => `Avec cette règle, l'élève aurait répondu $${voir(x.f(p[0]))}$, puis $${voir(x.f(p[1]))}$. Comparez avec ses réponses : $${voir(regle.f(p[0]))}$ et $${voir(regle.f(p[1]))}$.`)],
hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const prevoir = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
return exo({
title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const juger = (b, tier) => {
const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
});
};
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const ELEVE_01 = [
{
consigne: 'On demande **combien de dizaines, en tout**, contient un nombre.', tirer: () => rnd(1201, 9899), valide: (n) => !/0/.test(String(n)),
montre: (n) => nb(n), juste: { f: (n) => Math.floor(n / 10), t: 'On lit tous les chiffres situés à gauche des unités : une centaine contient déjà $10$ dizaines.' },
regles: [
{ t: 'Il donne le chiffre des dizaines.', f: (n) => Math.floor(n / 10) % 10, o: 'Il confond le chiffre et le nombre de dizaines. On peut lui faire échanger les centaines contre des dizaines avec du matériel.' },
{ t: 'Il donne le nombre de centaines.', f: (n) => Math.floor(n / 100), o: 'Il se trompe d\'une colonne. Un tableau de numération et la question « Combien de paquets de dix ? » l\'aident à se repérer.' },
{ t: 'Il donne le nombre formé par les deux derniers chiffres.', f: (n) => n % 100, o: 'Il lit les dizaines et les unités ensemble, sans tenir compte des centaines et des milliers. On peut lui faire décomposer le nombre.' },
{ t: 'Il donne le chiffre des centaines.', f: (n) => Math.floor(n / 100) % 10, o: 'Il se trompe de colonne et ne voit qu\'un chiffre. On reprend le nom de chaque rang, puis les échanges entre rangs.' }
], piste: 'Écrivez le nombre dans un tableau : milliers, centaines, dizaines, unités.'
},
{
consigne: 'On demande **combien de minibus** il faut pour transporter tous les élèves.', tirer: () => [rnd(31, 98), pick([6, 7, 8, 9])], valide: ([a, b]) => a % b > 1 && a / b > 4,
texte: true, montre: ([a, b]) => r`$${a}$ élèves, $${b}$ places par minibus`, juste: { f: ([a, b]) => Math.ceil(a / b), t: 'Le reste compte : il faut un minibus de plus pour les derniers élèves.' },
regles: [
{ t: 'Il donne le quotient de la division et oublie le reste.', f: ([a, b]) => Math.floor(a / b), o: 'La division est bien faite, mais son résultat n\'est pas replacé dans la situation. On lui demande : « Où sont assis les élèves du reste ? »' },
{ t: 'Il donne le reste de la division.', f: ([a, b]) => a % b, o: 'Il ne sait plus ce que désigne chaque nombre de la division. On lui fait nommer « nombre de minibus pleins » et « élèves restants ».' },
{ t: 'Il additionne le quotient et le reste.', f: ([a, b]) => Math.floor(a / b) + a % b, o: 'Il compte un minibus par élève restant. Un dessin montre que ces élèves tiennent dans un seul minibus.' },
{ t: 'Il soustrait le nombre de places du nombre d\'élèves.', f: ([a, b]) => a - b, o: 'Il choisit une opération sans se représenter la situation. On peut lui faire remplir les minibus un par un.' }
], piste: 'Posez la division euclidienne, puis regardez ce que l\'élève fait du quotient et du reste.'
}
];
const AFFIRM_01 = {
titre: 'Nombres entiers : juger des affirmations', sujet: 'On considère des nombres entiers strictement positifs.',
indice2: 'Testez de petits nombres : 2, 3, 6, 12. Pour les sommes, notez $n$ le premier entier.',
vrais: [
[r`La somme de trois entiers consécutifs est toujours un multiple de $3$.`, r`$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$.`],
[r`Le produit de deux entiers consécutifs est toujours pair.`, r`De deux entiers consécutifs, l'un est pair, donc le produit est pair.`],
[r`Un nombre divisible par $9$ est toujours divisible par $3$.`, r`$9k = 3 \times 3k$.`],
[r`La somme de deux nombres impairs est toujours paire.`, r`$(2a + 1) + (2b + 1) = 2(a + b + 1)$.`],
[r`Si un entier en divise deux autres, alors il divise aussi leur somme.`, r`$da + db = d(a + b)$.`],
[r`Un nombre divisible par $2$ et par $3$ est toujours divisible par $6$.`, r`Sa décomposition en facteurs premiers contient un facteur $2$ et un facteur $3$, donc le produit $6$.`]
],
faux: [
[r`La somme de quatre entiers consécutifs est toujours un multiple de $4$.`, r`Contre-exemple : $1 + 2 + 3 + 4 = 10$.`],
[r`Un nombre divisible par $3$ est toujours divisible par $9$.`, r`Contre-exemple : $6$.`],
[r`Tous les nombres premiers sont impairs.`, r`Contre-exemple : $2$ est premier et pair.`],
[r`Un nombre dont le chiffre des unités est $3$ est toujours divisible par $3$.`, r`Contre-exemple : $13$. Pour $3$, on regarde la somme des chiffres.`],
[r`La somme de deux nombres premiers n'est jamais un nombre premier.`, r`Contre-exemple : $2 + 3 = 5$.`],
[r`De deux entiers, le plus grand a toujours le plus de diviseurs.`, r`Contre-exemple : $12$ a six diviseurs, $13$ n'en a que deux.`]
]
};
const PREUVES_01 = [
{
titre: 'Ordonner une preuve : critère de divisibilité par 9', sujet: r`On veut démontrer que si la somme des chiffres d'un nombre de trois chiffres est un multiple de $9$, alors ce nombre est un multiple de $9$.`,
etapes: [
r`On note $a$, $b$ et $c$ les chiffres des centaines, des dizaines et des unités du nombre $N$.`,
r`D'après la numération de position, $N = 100a + 10b + c$.`,
r`On fait apparaître la somme des chiffres dans cette écriture : $N = 99a + 9b + (a + b + c)$.`,
r`Or, par hypothèse, cette parenthèse est un multiple de $9$ : elle s'écrit $9k$, avec $k$ entier.`,
r`En remplaçant, $N = 99a + 9b + 9k = 9(11a + b + k)$ : c'est un multiple de $9$.`
],
retenir: r`$100 = 99 + 1$ et $10 = 9 + 1$ : c'est ce qui fait apparaître la somme des chiffres. La même preuve sert pour $3$.`
},
{
titre: 'Ordonner une preuve : le carré d\'un nombre impair', sujet: r`On veut démontrer que le carré d'un nombre impair est impair.`,
etapes: [
r`Soit $n$ un nombre impair : il existe un entier $k$ tel que $n = 2k + 1$.`,
r`On élève cette expression au carré : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.`,
r`On met $2$ en facteur dans les deux premiers termes du résultat : $n^2 = 2(2k^2 + 2k) + 1$.`,
r`Le nombre $m = 2k^2 + 2k$, lu dans cette parenthèse, est un entier.`,
r`Donc $n^2 = 2m + 1$ : le carré est impair.`
],
retenir: r`Pour prouver qu'un nombre est impair, on l'écrit sous la forme $2m + 1$, avec $m$ entier.`
},
{
titre: 'Ordonner une preuve : somme de cinq entiers consécutifs', sujet: r`On veut démontrer que la somme de cinq entiers consécutifs est un multiple de $5$.`,
etapes: [
r`On note $n$ l'entier du milieu.`,
r`Les cinq entiers sont donc $n - 2$, $n - 1$, $n$, $n + 1$ et $n + 2$.`,
r`On les additionne : $S = (n - 2) + (n - 1) + n + (n + 1) + (n + 2)$.`,
r`Dans cette somme, les nombres $-2$, $-1$, $1$ et $2$ se compensent : il reste $S = 5n$.`,
r`Comme $n$ est entier, $S$ est un multiple de $5$ : c'est cinq fois le nombre du milieu.`
],
retenir: r`Choisir l'entier du milieu simplifie le calcul. Avec le plus petit entier $n$, on trouverait $5n + 10 = 5(n + 2)$.`
}
];
const resteEleve = () => {
const b = rnd(4, 12), q = rnd(6, 16), re = rnd(1, b - 1), k = rnd(1, 2), a = b * q + re;
return exo({
title: 'Corriger une division euclidienne', skill: 'Contrôler le reste d\'une division euclidienne',
statement: r`Un élève divise $${a}$ par $${b}$. Il écrit : $${a} = ${b} \times ${q - k} + ${re + k * b}$.

L'égalité est juste, mais ce n'est pas la division euclidienne.

**Quel est le reste de la division euclidienne de $${a}$ par $${b}$ ?**`,
answer: String(re), placeholder: 'Un entier', hint1: r`Comparez $${re + k * b}$ et $${b}$ : peut-on encore former un paquet ?`, hint2: 'Le reste doit être strictement inférieur au diviseur.',
solution: r`Le nombre $${re + k * b}$ est supérieur ou égal à $${b}$ : on peut encore retirer $${k === 1 ? `${b}$, une fois` : `${b}$, deux fois`}.

$${re + k * b} = ${b} \times ${k} + ${re}$, donc $${a} = ${b} \times ${q} + ${re}$, avec $${re} < ${b}$. Le reste est $${re}$ et le quotient $${q}$.`
});
};
const paquets = () => {
const [u, quoi, lot] = pick([[10, 'de $N$ crayons, vendus', 'boîtes'], [100, 'de $N$ enveloppes, vendues', 'paquets'], [100, 'de $N$ gommettes, vendues', 'planches'], [1000, 'de $N$ feuilles, vendues', 'cartons']]), n = u === 1000 ? rnd(12, 98) * 1000 + rnd(1, 9) * 100 : rnd(11, 99) * u + rnd(1, u - 1);
return exo({
title: 'Commander par paquets de 10, 100 ou 1 000', skill: 'Utiliser le nombre de dizaines, de centaines ou de milliers',
statement: r`Une école a besoin ${quoi.replace('N', nb(n))} par ${lot} de $${nb(u)}$.

**Quel est le nombre minimal de ${lot} à commander ?**`,
answer: String(Math.ceil(n / u)), placeholder: 'Un entier', hint1: r`Combien de fois $${nb(u)}$ y a-t-il, en tout, dans $${nb(n)}$ ?`, hint2: 'Lisez les chiffres situés à gauche du rang concerné, puis pensez à ce qui reste.',
solution: r`Il y a $${Math.floor(n / u)}$ fois $${nb(u)}$ dans $${nb(n)}$, et il reste $${n % u}$. En effet, $${nb(n)} = ${Math.floor(n / u)} \times ${nb(u)} + ${n % u}$.

$${Math.floor(n / u)}$ ${lot} ne suffisent pas, à cause du reste : il faut commander $${Math.ceil(n / u)}$ ${lot}.`
});
};
const arbre = (tier) => {
const P = [2, 3, 5, 7], p = [pick(P), pick(P), pick(P), pick([2, 3, 5, 7, 11])], A = p[0] * p[1], B = p[2] * p[3], N = A * B;
const cache = tier === 1 ? pick(['N', 'A', 'B']) : pick([2, 3]);
const v = (k, x) => (cache === k ? '?' : tier > 1 && k === 'B' ? '…' : String(x)), f = p.map((x, i) => v(i, x)), n = v('N', N), a = v('A', A), b = v('B', B);
const rond = (x, s) => `<circle cx="${x}" cy="134" r="15" fill="${C.v}" fill-opacity="0.15" stroke="${C.v}" stroke-width="1.8"/>` + tx(x, 139.5, s, s === '?' ? C.r : C.v, 'middle', 16);
const fig = svg(300, 160, `Arbre de décomposition. En haut : ${n}. En dessous : ${a} et ${b}. Sous ${a} : ${f[0]} et ${f[1]}. Sous ${b} : ${f[2]} et ${f[3]}.`,
ln(136, 30, 100, 60, C.m) + ln(164, 30, 200, 60, C.m) + ln(80, 84, 58, 120, C.m) + ln(98, 84, 116, 120, C.m) + ln(202, 84, 184, 120, C.m) + ln(220, 84, 242, 120, C.m)
+ tx(150, 26, n, n === '?' ? C.r : C.t, 'middle', 17) + tx(88, 78, a, a === '?' ? C.r : C.t, 'middle', 17) + tx(212, 78, b, b === '?' ? C.r : C.t, 'middle', 17) + rond(52, f[0]) + rond(122, f[1]) + rond(178, f[2]) + rond(248, f[3]));
const val = cache === 'N' ? N : cache === 'A' ? A : cache === 'B' ? B : p[cache];
return exo({
title: 'Compléter un arbre de décomposition', skill: 'Lire une décomposition en facteurs premiers',
statement: `Chaque nombre de l'arbre est le produit des deux nombres placés juste en dessous.${tier > 1 ? ' Un nombre a été effacé (…).' : ''}${fig}**Quel nombre se cache derrière le point d'interrogation ?**`,
answer: String(val), placeholder: 'Un entier', hint1: tier === 1 ? 'Repérez les nombres reliés au point d\'interrogation.' : 'Retrouvez d\'abord le nombre effacé, à partir du nombre du haut.', hint2: tier === 1 ? 'Un nombre est le produit des deux nombres placés dessous.' : `Le nombre du haut, $${nb(N)}$, est le produit de $${A}$ par le nombre effacé.`,
solution: cache === 'N' ? r`Le nombre du haut est le produit des deux nombres placés dessous : $${A} \times ${B} = ${nb(N)}$.` : typeof cache === 'string' ? r`Ce nombre est le produit des deux nombres premiers placés dessous : $${cache === 'A' ? `${p[0]} \\times ${p[1]} = ${A}` : `${p[2]} \\times ${p[3]} = ${B}`}$.

**Contrôle.** $${A} \times ${B} = ${nb(N)}$.` : r`Le nombre effacé vaut $${nb(N)} \div ${A} = ${B}$. Il est le produit des deux nombres placés dessous, dont l'un vaut $${p[5 - cache]}$ : l'autre est $${B} \div ${p[5 - cache]} = ${val}$.

**Contrôle.** $${p.join(' \\times ')} = ${nb(N)}$.`
});
};
const multipleProche = () => {
let d, n; do { d = pick([6, 7, 8, 9, 11, 12, 13, 15]); n = rnd(150, 990); } while (n % d === 0 || 2 * (n % d) === d);
const bas = n - (n % d), haut = bas + d, res = n - bas < haut - n ? bas : haut;
return exo({
title: 'Le multiple le plus proche', skill: 'Encadrer un nombre par deux multiples consécutifs',
statement: r`**Quel est le multiple de $${d}$ le plus proche de $${n}$ ?**`,
answer: String(res), placeholder: 'Un entier', hint1: r`Encadrez $${n}$ par deux multiples de $${d}$ qui se suivent.`, hint2: r`Le reste de la division de $${n}$ par $${d}$ dit de combien on dépasse le multiple du dessous.`,
solution: r`$${n} = ${d} \times ${bas / d} + ${n % d}$. Donc $${bas} < ${n} < ${haut}$, où $${bas}$ et $${haut}$ sont deux multiples de $${d}$ qui se suivent.

$${n}$ est à $${n - bas}$ de $${bas}$ et à $${haut - n}$ de $${haut}$ : le plus proche est $${res}$.`
});
};
const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
const jusquOu = () => {
let n; do { n = rnd(101, 899); } while (PREMIERS.some((p) => n % p === 0));
const p = PREMIERS.filter((x) => x * x <= n).pop(), s = PREMIERS[PREMIERS.indexOf(p) + 1];
return exo({
title: 'Nombre premier : jusqu\'où essayer ?', skill: 'Organiser un test de primalité',
statement: r`Pour savoir si $${n}$ est premier, on le divise par les nombres premiers, dans l'ordre : $2$, $3$, $5$, etc. Aucune division ne tombe juste.

**Quel est le dernier nombre premier qu'il faut essayer avant de pouvoir conclure que $${n}$ est premier ?**`,
answer: String(p), placeholder: 'Un nombre premier', hint1: r`Si $${n}$ était un produit de deux facteurs, que pourrait-on dire du plus petit des deux ?`, hint2: r`On s'arrête dès que le carré du nombre premier essayé dépasse $${n}$.`,
solution: r`Si $${n} = a \times b$ avec $a \leq b$, alors $a^2 \leq ${n}$. Il suffit donc d'essayer les nombres premiers dont le carré ne dépasse pas $${n}$.

$${p}^2 = ${p * p} \leq ${n}$, mais $${s}^2 = ${s * s} > ${n}$. Le dernier essai utile est $${p}$.`
});
};
const contreExemple = () => {
const [a, b] = pick([[4, 6], [6, 9], [6, 8], [4, 10], [6, 10], [8, 12], [9, 12], [10, 15], [6, 15], [9, 15], [10, 12], [12, 18], [8, 20], [14, 21], [12, 15], [8, 10]]), m = a * b / pgcd(a, b);
return exo({
title: 'Le plus petit contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
statement: r`Un élève affirme : « Si un nombre est divisible par $${a}$ et par $${b}$, alors il est divisible par $${a} \times ${b} = ${a * b}$. » C'est faux.

**Quel est le plus petit entier strictement positif qui le prouve ?**`,
answer: String(m), placeholder: 'Un entier', hint1: r`Un contre-exemple est divisible par $${a}$ et par $${b}$, mais pas par $${a * b}$.`, hint2: r`Cherchez le plus petit multiple commun non nul de $${a}$ et $${b}$.`,
solution: r`Un contre-exemple doit être un multiple commun de $${a}$ et $${b}$. Le plus petit est $${m} = ${a} \times ${m / a} = ${b} \times ${m / b}$.

Il n'est pas divisible par $${a * b}$, puisqu'il est plus petit que $${a * b}$ et non nul : l'affirmation est fausse.

**À retenir.** On ne multiplie deux critères que pour des nombres premiers entre eux. Ici, $${a}$ et $${b}$ ont $${pgcd(a, b)}$ comme diviseur commun.`
});
};
const bus = () => {
let p, q, m; do { p = pick([6, 8, 9, 10, 12, 15, 16, 18, 20]); q = pick([10, 12, 14, 15, 18, 20, 24, 25]); m = p * q / pgcd(p, q); } while (p === q || m > 150 || m === Math.max(p, q));
const h = rnd(6, 8), d = rnd(4, 6), n = Math.floor(60 * d / m) + 1;
return exo({
title: 'Compter les départs communs de deux bus', skill: 'Modéliser par des multiples communs',
statement: r`Deux bus partent ensemble de la gare à $${h}$ h. Ensuite, le premier part toutes les $${p}$ minutes et le second toutes les $${q}$ minutes.

**Combien de fois partent-ils ensemble entre $${h}$ h et $${h + d}$ h, ces deux heures comprises ?**`,
answer: String(n), placeholder: 'Un entier', hint1: 'Cherchez au bout de combien de minutes les deux bus partent de nouveau ensemble.', hint2: r`Décomposez $${p}$ et $${q}$ en facteurs premiers. N'oubliez pas le premier départ, celui de $${h}$ h.`,
solution: r`Les bus repartent ensemble au bout d'un nombre de minutes multiple de $${p}$ et de $${q}$. Le plus petit multiple commun non nul est $${m}$.

De $${h}$ h à $${h + d}$ h, il s'écoule $${60 * d}$ minutes, et $${60 * d} = ${m} \times ${n - 1}${60 * d % m ? ` + ${60 * d % m}` : ''}$. Il y a donc $${n - 1}$ départ${n > 2 ? 's' : ''} commun${n > 2 ? 's' : ''} après celui de $${h}$ h, soit $${n}$ en tout.`
});
};
const memeReste = () => {
const d = rnd(12, 36), re = rnd(2, 9); let u, v; do { u = rnd(3, 11); v = rnd(3, 11); } while (u >= v || pgcd(u, v) > 1);
return exo({
title: 'Retrouver un diviseur à partir des restes', skill: 'Se ramener à un plus grand diviseur commun',
statement: r`Une directrice partage $${d * u + re}$ cahiers et $${d * v + re}$ stylos entre plusieurs classes. Toutes les classes reçoivent le même nombre de cahiers et le même nombre de stylos. Il reste $${re}$ cahiers et $${re}$ stylos.

**Quel est le plus grand nombre de classes possible ?**`,
answer: String(d), placeholder: 'Un entier', hint1: 'Combien de cahiers et combien de stylos ont été réellement distribués ?', hint2: 'Le nombre de classes divise les deux quantités distribuées : cherchez leur plus grand diviseur commun.',
solution: r`On a distribué $${d * u + re} - ${re} = ${d * u}$ cahiers et $${d * v + re} - ${re} = ${d * v}$ stylos. Le nombre de classes divise ces deux nombres.

$${d * u} = ${d} \times ${u}$ et $${d * v} = ${d} \times ${v}$, et $${u}$ et $${v}$ n'ont pas d'autre diviseur commun que $1$. Le plus grand diviseur commun est $${d}$ : au plus $${d}$ classes.

**Contrôle.** Le reste $${re}$ est bien inférieur à $${d}$.`
});
};
const retourne = () => {
const a = rnd(4, 9), c = rnd(1, a - 1), D = 99 * (a - c);
return exo({
title: 'Retourner un nombre de trois chiffres', skill: 'Utiliser une écriture littérale en base dix',
statement: r`On choisit un nombre de trois chiffres, dont le chiffre des centaines est $${a}$. On écrit ses chiffres dans l'ordre inverse, puis on soustrait ce nouveau nombre du premier. On trouve $${D}$.

**Quel était le chiffre des unités du nombre choisi ?**`,
answer: String(c), placeholder: 'Un chiffre', hint1: r`Notez $a$, $b$ et $c$ les trois chiffres : le nombre choisi s'écrit $100a + 10b + c$.`, hint2: r`Écrivez aussi le nombre retourné, puis calculez la différence : le chiffre des dizaines disparaît.`,
solution: r`Le nombre choisi est $100a + 10b + c$, le nombre retourné $100c + 10b + a$. Leur différence est $99a - 99c = 99(a - c)$ : c'est toujours un multiple de $99$.

$99(a - c) = ${D}$ donne $a - c = ${a - c}$. Comme $a = ${a}$, on a $c = ${a} - ${a - c} = ${c}$.

**Contrôle.** Avec $0$ pour chiffre des dizaines : $${a}0${c} - ${c}0${a} = ${D}$.`
});
};
const quotient = () => {
const [f, u, v] = pick([
() => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
() => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
() => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
])();
return exo({
title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-01'(tier) {
return tire(tier, {
1: [resteEleve, paquets, arbre], 2: [arbre, multipleProche, jusquOu, () => prevoir(ELEVE_01)],
3: [() => analyser(ELEVE_01), () => juger(AFFIRM_01, 3), () => ordonner(pick(PREUVES_01)), contreExemple], 4: [bus, memeReste, retourne, () => juger(AFFIRM_01, 4), () => ordonner(pick(PREUVES_01))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-01"] = "af9d8d";
