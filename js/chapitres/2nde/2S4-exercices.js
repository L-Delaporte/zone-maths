// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2S4_py(lines) {
return '\n```python\n' + lines.join('\n') + '\n```\n';
},
_2S4_n(v) {
return `$${Number.isInteger(v) ? v : this.dec(v, 6)}$`;
},
_2S4_c(s) {
return '`' + s + '`';
},
_2S4_r(a, b) {
return 'Remplacer `' + a + '` par `' + b + '`';
},
_2S4_w(tier, title, skill, statement, ans, wrongs, h1, h2, sol) {
return this._xa('keep', '2S4', tier, title, skill, statement, ans, wrongs, h1, h2, sol);
},
_2S4_st(goal, exp, question, lines) {
return `On veut ${goal}. Le programme doit afficher ${exp}.\n${question}${this._2S4_py(lines)}`;
},
_2S4_ste(goal, exp, defect, lines) {
return `Ce programme doit ${goal}. Il doit afficher ${exp}, mais ${defect}.\nQuelle correction faut-il faire ?${this._2S4_py(lines)}`;
},
_x2S4type() {
const C = (s) => this._2S4_c(s);
const ty = ['int', 'float', 'str', 'bool'];
if (Math.random() < 0.35) {
const [txt, t, why] = this.randChoice([
['le nombre d\'élèves d\'une classe', 'int', 'c\'est un nombre entier'],
['le nombre de buts marqués pendant un match', 'int', 'c\'est un nombre entier'],
['le nombre de pages d\'un livre', 'int', 'c\'est un nombre entier'],
['la taille d\'une personne en mètres', 'float', 'c\'est un nombre à virgule, comme $1{,}72$'],
['le prix d\'un article en euros et en centimes', 'float', 'c\'est un nombre à virgule, comme $12{,}90$'],
['une température mesurée au dixième de degré', 'float', 'c\'est un nombre à virgule, comme $18{,}5$'],
['le prénom d\'un élève', 'str', 'c\'est du texte'],
['le titre d\'un film', 'str', 'c\'est du texte'],
['le nom d\'une ville', 'str', 'c\'est du texte'],
['le fait qu\'un nombre soit pair ou non', 'bool', 'la réponse est vraie ou fausse'],
['le fait qu\'un élève soit présent ou absent', 'bool', 'il n\'y a que deux réponses possibles, vrai ou faux'],
['le résultat d\'un test d\'égalité entre deux nombres', 'bool', 'un test vaut `True` ou `False`']
]);
return this._2S4_w(1, 'Choisir un type', 'Choisir le type adapté à une donnée',
`Quel type de variable convient pour stocker ${txt} ?`,
C(t), ty.filter((x) => x !== t).map(C),
'Demande-toi quelle sorte de valeur il faut conserver : un entier, un nombre à virgule, du texte, ou une réponse vrai ou faux.',
'Un entier s\'écrit sans point, un texte se met entre guillemets, et seuls `True` et `False` sont des booléens.',
`Pour stocker ${txt}, on choisit le type ${C(t)} : ${why}.`
);
}
const a = this.randInt(2, 30);
const b = this.randChoice([2, 3, 4, 5]);
const d = this.randInt(1, 9);
const LIT = 'Regarde la façon dont la valeur est écrite : avec des guillemets ? avec un point ?';
const OP = '`/` donne toujours un flottant ; `//`, `%` et `**` entre deux entiers donnent un entier.';
const CMP = 'Une comparaison ne vaut qu\'une de ces deux valeurs : `True` ou `False`.';
const [code, t, why, h2] = this.randChoice([
[`x = ${a}`, 'int', 'la valeur est écrite sans point ni guillemets', LIT],
[`x = -${a}`, 'int', 'la valeur est un nombre entier négatif, sans point', LIT],
[`x = ${a}.${d}`, 'float', 'la valeur est écrite avec un point', LIT],
[`x = "${a}"`, 'str', 'les guillemets en font une chaîne, même si elle ne contient que des chiffres', LIT],
['x = "Bonjour"', 'str', 'la valeur est écrite entre guillemets', LIT],
['x = True', 'bool', '`True` est l\'une des deux valeurs booléennes', CMP],
['x = False', 'bool', '`False` est l\'une des deux valeurs booléennes', CMP],
[`x = ${a} < ${a + b}`, 'bool', 'une comparaison vaut `True` ou `False`', CMP],
[`x = ${a} == ${a + b}`, 'bool', 'un test d\'égalité vaut `True` ou `False`', CMP],
[`x = ${a * b} / ${b}`, 'float', '`/` donne toujours un flottant, même lorsque la division tombe juste', OP],
[`x = ${a} // ${b}`, 'int', '`//` entre deux entiers donne un entier', OP],
[`x = ${a} % ${b}`, 'int', '`%` entre deux entiers donne un entier', OP],
[`x = ${b} ** 3`, 'int', '`**` entre deux entiers (exposant positif) donne un entier', OP],
[`x = ${a}.${d} * 2`, 'float', 'un calcul avec un flottant donne un flottant', OP]
]);
return this._2S4_w(1, 'Déterminer un type', 'Déterminer le type d\'une variable',
`Quel est le type de la variable \`x\` après l'instruction suivante ?${this._2S4_py([code])}`,
C(t), ty.filter((x) => x !== t).map(C),
'Le type de `x` est celui de la valeur rangée à droite du signe `=`.',
h2,
`Après \`${code}\`, la variable \`x\` est de type ${C(t)} : ${why}.`
);
},
_x2S4aff() {
const N = (v) => this._2S4_n(v);
const C = (s) => this._2S4_c(s);
const k = this.randInt(2, 9);
const base = this.randInt(3, 40);
const sq = this.randInt(3, 12);
const [t, coef, dx] = this.randChoice([[5, '1.05', '0.05'], [10, '1.1', '0.1'], [20, '1.2', '0.2'], [25, '1.25', '0.25'], [50, '1.5', '0.5']]);
let p = 20 * this.randInt(1, 10);
while (p * parseFloat(coef) !== p * (100 + t) / 100) p = 20 * this.randInt(1, 10);
const a1 = 2 * this.randInt(2, 9);
const b1 = 2 * this.randInt(2, 9) + 1;
const dv = this.randChoice([2, 3, 4, 5, 7]);
const qt = this.randInt(dv + 1, dv + 6);
const rt = this.randInt(1, dv - 1);
const dd = dv * qt + rt;
const prec = 'Sans parenthèses, `/` serait calculé avant `+`.';
const S = [
{ goal: `ajouter ${k} au contenu de \`score\``, init: [`score = ${base}`], v: 'score', ans: `score = score + ${k}`, exp: base + k, wr: [`score + ${k} = score`, `score == score + ${k}`, `score + ${k}`] },
{ goal: 'doubler le contenu de `prix`', init: [`prix = ${base}`], v: 'prix', ans: 'prix = 2 * prix', exp: 2 * base, wr: ['2 * prix = prix', 'prix == 2 * prix', '2 * prix'] },
{ goal: `augmenter de $${t}\\,\\%$ le contenu de \`prix\``, init: [`prix = ${p}`], v: 'prix', ans: `prix = prix * ${coef}`, exp: p * (100 + t) / 100, expT: `$${p * (100 + t) / 100}{,}0$`, wr: [`prix = prix + ${dx}`, `prix = ${dx} * prix`, `prix == prix * ${coef}`], note: `Augmenter de $${t}\\,\\%$ revient à multiplier par $${coef.replace('.', '{,}')}$.` },
{ goal: 'ajouter 1 au compteur `n`', init: [`n = ${base}`], v: 'n', ans: 'n = n + 1', exp: base + 1, wr: ['n + 1 = n', 'n == n + 1', 'n = 1'] },
{ goal: 'ranger dans `moy` la moyenne de `a` et de `b`', init: [`a = ${a1}`, `b = ${b1}`], v: 'moy', ans: 'moy = (a + b) / 2', exp: (a1 + b1) / 2, wr: ['moy = a + b / 2', '(a + b) / 2 = moy', 'moy == (a + b) / 2'], note: prec },
{ goal: 'élever au carré le contenu de `x`', init: [`x = ${sq}`], v: 'x', ans: 'x = x ** 2', exp: sq * sq, wr: ['x = x * 2', 'x ** 2 = x', 'x == x ** 2'], note: '`**` est la puissance, `*` la multiplication.' },
{ goal: 'ranger dans `q` le quotient entier de `a` par `b`', init: [`a = ${dd}`, `b = ${dv}`], v: 'q', ans: 'q = a // b', exp: qt, wr: ['q = a / b', 'q = a % b', 'q == a // b'], note: '`//` donne le quotient entier et `%` le reste.' },
{ goal: 'ranger dans `r` le reste de la division euclidienne de `a` par `b`', init: [`a = ${dd}`, `b = ${dv}`], v: 'r', ans: 'r = a % b', exp: rt, wr: ['r = a // b', 'r = a / b', 'r == a % b'], note: '`//` donne le quotient entier et `%` le reste.' }
];
const s = this.randChoice(S);
const et = s.expT || N(s.exp);
return this._2S4_w(1, 'Écrire une affectation', 'Écrire une instruction d\'affectation',
this._2S4_st(s.goal, et, 'Par quelle instruction faut-il remplacer `___` ?', [...s.init, '___', `print(${s.v})`]),
C(s.ans), s.wr.map(C),
'Une affectation s\'écrit `variable = expression` : la variable qui reçoit la valeur est **à gauche** du signe `=`.',
'Le signe `==` compare sans rien ranger, et un calcul écrit seul n\'est rangé nulle part.',
`Il faut calculer la nouvelle valeur puis la ranger dans \`${s.v}\` : ${C(s.ans)}. ${s.note ? `${s.note} ` : ''}Le programme affiche alors ${et}.`
);
},
_x2S4err1() {
const N = (v) => this._2S4_n(v);
const R = (a, b) => this._2S4_r(a, b);
const v = this.randInt(2, 30);
const k = this.randInt(2, 9);
const base = this.randInt(3, 40);
const a = this.randInt(1, 9);
const b = this.randChoice([1, 2, 3, 4, 6, 7, 8, 9]);
const age = this.randInt(11, 19);
const SYN = 'il provoque une erreur';
const S = [
{ goal: `tester si \`x\` vaut ${v}`, exp: '« Égal »', defect: SYN,
lines: [`x = ${v}`, `if x = ${v}:`, '    print("Égal")', 'else:', '    print("Différent")'],
ans: R(`if x = ${v}:`, `if x == ${v}:`),
wr: [R(`if x = ${v}:`, `if x = ${v}`), R(`if x = ${v}:`, `if x === ${v}:`), R(`if x = ${v}:`, `if x != ${v}:`)],
h2: 'Dans un test, on compare : quel opérateur compare deux valeurs ?',
sol: `\`=\` est l'affectation : pour tester une égalité il faut \`==\`, soit \`if x == ${v}:\`, sans oublier les deux-points.` },
{ goal: `tester si \`x\` dépasse ${k}`, exp: '« Grand »', defect: SYN,
lines: [`x = ${k + v}`, `if x > ${k}`, '    print("Grand")'],
ans: R(`if x > ${k}`, `if x > ${k}:`),
wr: [R(`if x > ${k}`, `if x > ${k};`), R(`if x > ${k}`, `if x > ${k} then:`), R(`if x > ${k}`, `if: x > ${k}`)],
h2: 'Regarde la fin de la ligne qui contient le test.',
sol: `La ligne d'un test se termine par \`:\`. Il faut écrire \`if x > ${k}:\`.` },
{ goal: `calculer le double de $${a}{,}${b}$`, exp: N((2 * (10 * a + b)) / 10), defect: 'il n\'affiche pas ce résultat',
lines: [`x = ${a},${b}`, 'print(2 * x)'],
ans: R(`x = ${a},${b}`, `x = ${a}.${b}`),
wr: [R(`x = ${a},${b}`, `x = "${a},${b}"`), R(`x = ${a},${b}`, `x = ${a};${b}`), R(`x = ${a},${b}`, `x == ${a}.${b}`)],
h2: 'Comment écrit-on un nombre à virgule en Python ?',
sol: `En Python, un nombre décimal s'écrit avec un **point** : \`x = ${a}.${b}\`. Avec une virgule, \`x\` ne contient pas le nombre $${a}{,}${b}$, et avec des guillemets ce serait du texte.` },
{ goal: `ajouter ${k} au contenu de \`s\``, exp: N(base + k), defect: SYN,
lines: [`s = ${base}`, `s + ${k} = s`, 'print(s)'],
ans: R(`s + ${k} = s`, `s = s + ${k}`),
wr: [R(`s + ${k} = s`, `s == s + ${k}`), R(`s + ${k} = s`, `s + ${k} == s`), R(`s + ${k} = s`, `s = ${k}`)],
h2: 'Quelle variable doit recevoir la nouvelle valeur ? Elle se place à gauche de `=`.',
sol: `La variable qui reçoit la valeur se place à gauche du signe \`=\` : il faut écrire \`s = s + ${k}\`.` },
{ goal: 'calculer l\'âge qu\'aura une personne l\'an prochain', exp: N(age + 1), defect: SYN,
lines: [`age = "${age}"`, 'print(age + 1)'],
ans: R(`age = "${age}"`, `age = ${age}`),
wr: [R(`age = "${age}"`, `age = "${age + 1}"`), R('print(age + 1)', 'print(age + "1")'), R(`age = "${age}"`, `age == ${age}`)],
h2: 'Quel est le type de `age` ? Peut-on lui ajouter un entier ?',
sol: `\`"${age}"\` est une chaîne de caractères : on ne peut pas lui ajouter un entier. Il faut ranger le nombre lui-même : \`age = ${age}\`.` }
];
const s = this.randChoice(S);
return this._2S4_w(1, 'Corriger une erreur', 'Repérer et corriger une erreur dans un programme',
this._2S4_ste(s.goal, s.exp, s.defect, s.lines),
s.ans, s.wr,
'Lis le programme ligne par ligne et demande-toi ce que Python attend à chaque ligne.',
s.h2,
`${s.sol} Le programme affiche alors ${s.exp}.`
);
},
_x2S4rng() {
const N = (v) => this._2S4_n(v);
const H1 = {
'Compléter un range': '`range(a, b)` s\'arrête à `b - 1` : la borne de droite est **exclue**.',
'Nombre de tours d\'une boucle': '`range(p)` fait exactement `p` tours, la variable allant de $0$ à $p - 1$.',
'Choisir le pas d\'un range': '`range(a, b, p)` part de `a` et ajoute `p` à chaque tour.'
};
const Q = 'Par quel nombre faut-il remplacer `___` ?';
const kind = this.randInt(0, 3);
const mk = (title, skill, goal, exp, lines, ans, wr, h2, sol) => this.makeMcq('2S4', 2, title, skill,
this._2S4_st(goal, N(exp), Q, lines), N(ans), wr.map(N), H1[title], h2, `${sol} Le programme affiche ${N(exp)}.`);
if (kind === 0) {
const n = this.randInt(5, 15);
return mk('Compléter un range', 'Choisir les bornes d\'une boucle bornée',
`calculer la somme des entiers de 1 à ${n}`, n * (n + 1) / 2,
['s = 0', 'for i in range(1, ___):', '    s = s + i', 'print(s)'], n + 1, [n, n - 1, n + 2],
`Le dernier entier à ajouter est ${n}.`,
`La borne de droite étant exclue, il faut \`range(1, ${n + 1})\` pour que \`i\` aille jusqu'à ${n}.`);
}
if (kind === 1) {
const m = this.randInt(3, 9);
const c = this.randChoice([2, 3]);
return mk('Nombre de tours d\'une boucle', 'Choisir le nombre de répétitions d\'une boucle bornée',
`multiplier ${m} fois de suite \`x\` par ${c}, en partant de 1`, c ** m,
['x = 1', 'for k in range(___):', `    x = ${c} * x`, 'print(x)'], m, [m + 1, m - 1, 2 * m],
'Chaque tour de boucle effectue une seule multiplication.',
`\`range(${m})\` fait exactement ${m} tours, donc ${m} multiplications par ${c}.`);
}
if (kind === 2) {
const a = this.randInt(2, 8);
const b = a + this.randInt(3, 7);
let s = 0;
for (let i = a; i <= b; i++) s += i;
return mk('Compléter un range', 'Choisir les bornes d\'une boucle bornée',
`calculer la somme des entiers de ${a} à ${b}`, s,
['s = 0', `for i in range(${a}, ___):`, '    s = s + i', 'print(s)'], b + 1, [b, b - 1, b + 2],
`La boucle doit encore s'exécuter pour \`i\` égal à ${b}.`,
`La borne de droite étant exclue, il faut \`range(${a}, ${b + 1})\` pour que \`i\` aille jusqu'à ${b}.`);
}
const sum = (M, p) => { let s = 0; for (let i = 0; i < M; i += p) s += i; return s; };
let d; let M;
do {
d = this.randInt(3, 7);
M = d * this.randInt(3, 8) + this.randInt(1, d - 1);
} while (Array.from({ length: M }, (_, i) => i + 1).some((p) => p !== d && sum(M, p) === sum(M, d)));
return mk('Choisir le pas d\'un range', 'Choisir le pas d\'une boucle bornée',
`calculer la somme des multiples de ${d} strictement inférieurs à ${M}`, sum(M, d),
['s = 0', `for i in range(0, ${M}, ___):`, '    s = s + i', 'print(s)'], d, [d - 1, d + 1, 2 * d],
`Quel est l'écart entre deux multiples consécutifs de ${d} ?`,
`Pour parcourir les multiples de ${d}, \`i\` doit avancer de ${d} en ${d} : le pas vaut ${d}.`);
},
_x2S4cnd() {
const C = (s) => this._2S4_c(s);
const N = (v) => this._2S4_n(v);
const kind = this.randInt(0, 5);
const [k0, m] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
const d = this.randChoice([3, 4, 5, 6, 7]);
const fl = Math.floor;
const S = [
{ txt: 'pairs', ans: ['i % 2 == 0', (i) => i % 2 === 0], wr: [['i % 2 == 1', (i) => i % 2 === 1], ['i // 2 == 0', (i) => fl(i / 2) === 0], ['i / 2 == 0', () => false]] },
{ txt: 'impairs', ans: ['i % 2 == 1', (i) => i % 2 === 1], wr: [['i % 2 == 0', (i) => i % 2 === 0], ['i // 2 == 1', (i) => fl(i / 2) === 1], ['i == 1', (i) => i === 1]] },
{ txt: `multiples de ${d}`, ans: [`i % ${d} == 0`, (i) => i % d === 0], wr: [[`i % ${d} != 0`, (i) => i % d !== 0], [`i // ${d} == 0`, (i) => fl(i / d) === 0], [`i == ${d}`, (i) => i === d]] },
{ txt: `multiples à la fois de ${k0} et de ${m}`, ans: [`i % ${k0} == 0 and i % ${m} == 0`, (i) => i % k0 === 0 && i % m === 0], wr: [[`i % ${k0} == 0 or i % ${m} == 0`, (i) => i % k0 === 0 || i % m === 0], [`i % ${k0} == 0 and i % ${m} != 0`, (i) => i % k0 === 0 && i % m !== 0], [`i % ${k0} != 0 and i % ${m} != 0`, (i) => i % k0 !== 0 && i % m !== 0]] },
{ txt: `multiples de ${k0} ou de ${m}`, ans: [`i % ${k0} == 0 or i % ${m} == 0`, (i) => i % k0 === 0 || i % m === 0], wr: [[`i % ${k0} == 0 and i % ${m} == 0`, (i) => i % k0 === 0 && i % m === 0], [`i % ${k0} == 0 or i % ${m} != 0`, (i) => i % k0 === 0 || i % m !== 0], [`i % ${k0} != 0 or i % ${m} != 0`, (i) => i % k0 !== 0 || i % m !== 0]] },
{ txt: `qui ne sont pas multiples de ${d}`, ans: [`i % ${d} != 0`, (i) => i % d !== 0], wr: [[`i % ${d} == 0`, (i) => i % d === 0], [`i // ${d} != 0`, (i) => fl(i / d) !== 0], [`i != ${d}`, (i) => i !== d]] }
];
const s = S[kind];
const cnt = (N0, f) => { let c = 0; for (let i = 1; i <= N0; i++) if (f(i)) c++; return c; };
let N0; let c;
do {
N0 = this.randInt(20, 60);
c = cnt(N0, s.ans[1]);
} while (s.wr.some(([, f]) => cnt(N0, f) === c));
return this._2S4_w(2, 'Écrire une condition', 'Écrire la condition d\'une instruction if',
this._2S4_st(`compter les entiers de 1 à ${N0} ${kind === 5 ? '' : 'qui sont '}${s.txt}`, N(c), 'Quelle condition faut-il écrire à la place de `___` ?',
['c = 0', `for i in range(1, ${N0 + 1}):`, '    if ___:', '        c = c + 1', 'print(c)']),
C(s.ans[0]), s.wr.map((w) => C(w[0])),
'`i % d` est le reste de la division de `i` par `d` : `i` est multiple de `d` lorsque ce reste est nul.',
kind === 3 || kind === 4 ? 'Faut-il que les deux conditions soient vraies, ou qu\'au moins l\'une le soit ?' : 'Le quotient entier `//` ne renseigne pas sur la divisibilité ; c\'est le reste qu\'il faut tester.',
`La condition à écrire est ${C(s.ans[0])}. Il y a ${c} entiers de 1 à ${N0} qui la vérifient : le programme affiche ${N(c)}.`
);
},
_x2S4acc() {
const C = (s) => this._2S4_c(s);
const N = (v) => this._2S4_n(v);
const kind = this.randInt(0, 2);
if (kind === 1) {
const pow = Math.random() < 0.4, n = pow ? this.randInt(3, 5) : this.randInt(3, 6), b = this.randInt(2, 3), f = Array.from({ length: n }, (_, i) => (pow ? b : i + 1));
let k = Math.random() < 0.25 ? 1 : this.randInt(2, 9);
while (k === (pow ? b : n)) k = this.randInt(2, 9);
const p = f.reduce((a, x) => a * x, k), but = pow ? `$${k > 1 ? `${k} \\times ` : ''}${b}^{${n}}$` : `le produit des entiers de 1 à ${n}${k > 1 ? `, multiplié par ${k}` : ''}`;
return this.makeMcq('2S4', 2, 'Initialiser un produit', 'Initialiser une variable avant une boucle',
this._2S4_st(`calculer ${but}`, N(p), 'Par quel nombre faut-il remplacer `___` ?',
['p = ___', pow ? `for i in range(${n}):` : `for i in range(1, ${n + 1}):`, `    p = p * ${pow ? b : 'i'}`, 'print(p)']),
N(k), [N(0), N(pow ? b : n), N(k > 1 ? 1 : 4 + n)],
'Écris les nombres par lesquels la boucle multiplie `p`, tour après tour. Obtient-on déjà le nombre voulu ?',
'Si `p` valait $0$ au départ, que vaudrait-il à la fin ? Et si `p` valait $1$ ?',
`La boucle multiplie \`p\` par $${f.join(' \\times ')} = ${p / k}$. ${k > 1 ? `Le résultat doit être $${k}$ fois plus grand : on part de $${k}$.` : 'Il faut partir de $1$, qui ne change pas un produit.'} On obtient $${k} \\times ${p / k} = ${p}$. Avec $0$, le produit resterait nul.`
);
}
const n = this.randInt(4, 8), k = this.randInt(3, 9), a = this.randInt(5, 20), r = this.randInt(2, 5);
const [quoi, terme, val, faux, aide, zero] = this.randChoice([
[`la somme des entiers de 1 à ${n + 4}`, 'i', (i) => i, 's = s * i', 'La valeur actuelle de `s` doit être conservée : elle apparaît à droite du signe `=`.'],
[`la somme des carrés des entiers de 1 à ${n}`, 'i ** 2', (i) => i * i, 's = s + 2 * i', 'Le terme à ajouter est le carré de `i` : en Python, la puissance s\'écrit `**`.'],
[`la somme des cubes des entiers de 1 à ${n}`, 'i ** 3', (i) => i ** 3, 's = s + 3 * i', 'Le terme à ajouter est le cube de `i` : en Python, la puissance s\'écrit `**`.'],
[`la somme des nombres pairs de 2 à ${2 * n}`, '2 * i', (i) => 2 * i, 's = s + i ** 2', 'Quand `i` vaut $1$, puis $2$, puis $3$, quel nombre faut-il ajouter ?'],
[`la somme des nombres impairs de 1 à ${2 * n - 1}`, '2 * i - 1', (i) => 2 * i - 1, 's = s + 2 * i + 1', 'Quand `i` vaut $1$, puis $2$, puis $3$, quel nombre faut-il ajouter ?'],
[`la somme des multiples de ${k}, de ${k} à ${k * n}`, `${k} * i`, (i) => k * i, `s = s + ${k}`, 'Quand `i` vaut $1$, puis $2$, puis $3$, quel nombre faut-il ajouter ?'],
[`la somme économisée en ${n} semaines : ${a} € la première semaine, puis chaque semaine ${r} € de plus que la précédente`, `${a} + ${r} * i`, (i) => a + r * i, `s = s + ${a + r} * i`, 'Au premier tour, `i` vaut $0$ : combien économise-t-on la première semaine ? Et la suivante ?', true]
]);
const tours = terme === 'i' ? n + 4 : n, T = Array.from({ length: tours }, (_, i) => val(zero ? i : i + 1)), s = T.reduce((x, y) => x + y, 0), ans = `s = s + ${terme}`;
return this._2S4_w(2, 'Écrire l\'accumulateur', 'Écrire l\'instruction d\'une boucle d\'accumulation',
this._2S4_st(`calculer ${quoi}`, N(s), 'Quelle instruction faut-il écrire à la place de `___` ?',
['s = 0', zero ? `for i in range(${tours}):` : `for i in range(1, ${tours + 1}):`, '    ___', 'print(s)']),
C(ans), [`s = ${terme}`, `s + ${terme}`, faux].map(C),
'À chaque tour, on ajoute un nouveau terme à ce qui a déjà été accumulé dans `s`.',
aide,
`L'accumulateur doit garder l'ancienne valeur de \`s\` et lui ajouter le nouveau terme : ${C(ans)}. On obtient $s = ${T.join(' + ')} = ${s}$ : le programme affiche ${N(s)}.`
);
},
_x2S4err2() {
const N = (v) => this._2S4_n(v);
const R = (a, b) => this._2S4_r(a, b);
const kind = this.randInt(0, 3);
const H1 = 'Fais tourner mentalement le programme sur les deux premiers tours de boucle.';
const n = kind === 3 ? this.randInt(4, 6) : this.randInt(6, 12);
const sum = n * (n + 1) / 2;
const DEF = 'il affiche un autre résultat';
let s;
if (kind === 0) {
s = { goal: `calculer la somme des entiers de 1 à ${n}`, exp: sum, defect: DEF,
lines: ['s = 0', `for i in range(1, ${n}):`, '    s = s + i', 'print(s)'],
ans: R(`for i in range(1, ${n}):`, `for i in range(1, ${n + 1}):`),
wr: [R(`for i in range(1, ${n}):`, `for i in range(0, ${n}):`), R(`for i in range(1, ${n}):`, `for i in range(2, ${n + 1}):`), R(`for i in range(1, ${n}):`, `for i in range(1, ${n - 1}):`)],
h2: 'Quelle est la dernière valeur prise par `i` ?',
sol: `\`range(1, ${n})\` s'arrête à ${n - 1} : la borne de droite est exclue. Il faut \`range(1, ${n + 1})\`.` };
} else if (kind === 1) {
s = { goal: `calculer la somme des entiers de 1 à ${n}`, exp: sum, defect: DEF,
lines: [`for i in range(1, ${n + 1}):`, '    s = 0', '    s = s + i', 'print(s)'],
ans: 'Placer `s = 0` avant la boucle',
wr: ['Placer `s = 0` après la boucle', R('s = 0', 's = 1'), R('s = s + i', 's = s * i')],
h2: 'Que devient la valeur de `s` au début de chaque tour ?',
sol: `\`s = 0\` est exécutée à chaque tour : \`s\` est remise à zéro et, à la fin, ne contient que ${n}. L'initialisation doit se faire une seule fois, **avant** la boucle.` };
} else if (kind === 2) {
s = { goal: `calculer la somme des entiers de 1 à ${n} et afficher seulement le résultat final`, exp: sum, defect: 'il affiche une valeur à chaque tour',
lines: ['s = 0', `for i in range(1, ${n + 1}):`, '    s = s + i', '    print(s)'],
ans: 'Décaler `print(s)` d\'un niveau vers la gauche',
wr: ['Décaler `s = s + i` d\'un niveau vers la gauche', 'Placer `print(s)` avant la boucle', R('s = s + i', 's = s * i')],
h2: 'Une instruction indentée sous `for` est répétée à chaque tour.',
sol: '`print(s)` est indentée : elle fait partie de la boucle et s\'exécute à chaque tour. En la décalant d\'un niveau vers la gauche, elle n\'est exécutée qu\'une fois, après la boucle.' };
} else {
let p = 1;
for (let i = 2; i <= n; i++) p *= i;
s = { goal: `calculer le produit des entiers de 1 à ${n}`, exp: p, defect: 'il affiche $0$',
lines: ['p = 0', `for i in range(1, ${n + 1}):`, '    p = p * i', 'print(p)'],
ans: R('p = 0', 'p = 1'),
wr: [R('p = p * i', 'p = p + i'), R('p = 0', 'p = -1'), R(`for i in range(1, ${n + 1}):`, `for i in range(0, ${n + 1}):`)],
h2: 'Que vaut `p` après le premier tour ?',
sol: 'En partant de $0$, le produit reste nul à chaque tour. Il faut initialiser à $1$, qui ne modifie pas un produit.' };
}
return this._2S4_w(2, 'Corriger une boucle', 'Corriger une erreur dans une boucle bornée',
this._2S4_ste(s.goal, N(s.exp), s.defect, s.lines),
s.ans, s.wr, H1, s.h2, `${s.sol} Le programme affiche alors ${N(s.exp)}.`
);
},
_x2S4sl() {
const C = (s) => this._2S4_c(s);
const N = (v) => this._2S4_n(v);
const kind = this.randInt(0, 2);
const strict = Math.random() < 0.5;
const m = this.randInt(4, 10);
const TH = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
let v; let v0; let S; let upd; let ctx; let unit; let reach;
if (kind === 0) {
v = 'c'; v0 = 10 * this.randInt(2, 30);
const r = this.randChoice([5, 10, 15, 20, 25, 50]);
S = v0 + r * m; upd = `c = c + ${r}`; unit = 'années';
ctx = `Un capital de $${v0}$ euros augmente de $${r}$ euros par an`;
reach = strict ? `dépasse strictement $${TH(S)}$ euros` : `atteigne ou dépasse $${TH(S)}$ euros`;
} else if (kind === 1) {
v = 'p'; v0 = this.randChoice([3, 5, 10, 25, 50, 100]);
S = v0 * 2 ** m; upd = 'p = 2 * p'; unit = 'heures';
ctx = `Une population de $${v0}$ individus double chaque heure`;
reach = strict ? `dépasse strictement $${TH(S)}$ individus` : `atteigne ou dépasse $${TH(S)}$ individus`;
} else {
v = 't'; S = this.randInt(1, 30);
const r = this.randInt(2, 9);
v0 = S + r * m; upd = `t = t - ${r}`; unit = 'minutes';
ctx = `La température d'un liquide vaut $${v0}$ °C et baisse de $${r}$ °C par minute`;
reach = strict ? `passe strictement sous $${S}$ °C` : `atteigne $${S}$ °C ou moins`;
}
const inc = kind !== 2;
const ans = inc ? `${v} ${strict ? '<=' : '<'} ${S}` : `${v} ${strict ? '>=' : '>'} ${S}`;
const other = inc ? `${v} ${strict ? '<' : '<='} ${S}` : `${v} ${strict ? '>' : '>='} ${S}`;
const wr = inc ? [other, `${v} > ${S}`, `${v} >= ${S}`] : [other, `${v} < ${S}`, `${v} <= ${S}`];
const exp = strict ? m + 1 : m;
return this._2S4_w(3, 'Écrire la condition d\'un while', 'Écrire la condition d\'une boucle non bornée',
`${ctx}. Le programme doit donner le nombre ${unit === 'minutes' ? 'de minutes' : `d'${unit}`} nécessaires pour que cette grandeur ${reach}. Il doit afficher ${N(exp)}.\nQuelle condition faut-il écrire à la place de \`___\` ?${this._2S4_py([`${v} = ${v0}`, 'n = 0', 'while ___:', `    ${upd}`, '    n = n + 1', 'print(n)'])}`,
C(ans), wr.map(C),
'La condition écrite après `while` est celle pour **continuer**, pas celle pour s\'arrêter.',
`Que doit faire la boucle lorsque \`${v}\` vaut exactement $${TH(S)}$ : continuer ou s'arrêter ?`,
`Après ${m} tours, \`${v}\` vaut exactement $${TH(S)}$. ${strict ? `La grandeur n'a pas encore franchi le seuil : la boucle doit continuer, donc la condition contient l'égalité.` : `La grandeur a atteint le seuil : la boucle doit s'arrêter, donc la condition est stricte.`} On écrit ${C(ans)} et le programme affiche ${N(exp)}.`
);
},
_x2S4upd() {
const C = (s) => this._2S4_c(s);
const N = (v) => this._2S4_n(v);
const kind = this.randInt(0, 2);
if (kind === 1) {
const x = this.randInt(100, 99999);
const exp = String(x).length;
return this._2S4_w(3, 'Compléter une boucle while', 'Écrire l\'instruction qui fait progresser une boucle',
this._2S4_st(`compter le nombre de chiffres de l'entier ${x}`, N(exp), 'Quelle instruction faut-il écrire à la place de `___` ?',
[`x = ${x}`, 'c = 0', 'while x > 0:', '    ___', '    c = c + 1', 'print(c)']),
C('x = x // 10'), ['x = x - 10', 'x = x // 2', 'x = x / 10'].map(C),
'À chaque tour, il faut supprimer un chiffre de `x`.',
'Le quotient entier par $10$ retire le chiffre des unités ; la division décimale `/`, elle, n\'en retire aucun.',
`\`x // 10\` supprime le chiffre des unités : au bout de ${exp} tours, \`x\` vaut $0$ et la boucle s'arrête. Le programme affiche ${N(exp)}.`
);
}
const sim = (f, s0, stop) => { let u = s0; let n = 0; while (!stop(u, n) && n < 5000) { n++; u = f(u, n); } return n; };
if (kind === 0) {
const q = this.randChoice([2, 3]);
let p0; let S; let exp;
const bad = [(u) => u + q, (u, h) => q * (h - 1), (u) => u ** q];
do {
p0 = this.randInt(2, 9);
S = this.randInt(50, 900);
exp = sim((u) => q * u, p0, (u) => u >= S);
} while (bad.some((f) => sim(f, p0, (u) => u >= S) === exp));
return this._2S4_w(3, 'Compléter une boucle while', 'Écrire l\'instruction qui fait progresser une boucle',
this._2S4_st(`déterminer au bout de combien d'heures une population de ${p0} individus, multipliée par ${q} chaque heure, atteint au moins ${S} individus`, N(exp), 'Quelle instruction faut-il écrire à la place de `___` ?',
[`p = ${p0}`, 'h = 0', `while p < ${S}:`, '    ___', '    h = h + 1', 'print(h)']),
C(`p = ${q} * p`), [`p = p + ${q}`, `p = ${q} * h`, `p = p ** ${q}`].map(C),
'Chaque tour de boucle correspond à une heure : comment la population évolue-t-elle en une heure ?',
`La nouvelle population se calcule à partir de l'ancienne, avec une multiplication par ${q}.`,
`En une heure, la population est multipliée par ${q} : \`p = ${q} * p\`. La condition devient fausse au bout de ${exp} tours : le programme affiche ${N(exp)}.`
);
}
let S; let exp;
const bad = [(u, k) => k, (u) => u + 1, (u, k) => u + 2 * k];
do {
S = this.randInt(20, 300);
exp = sim((u, k) => u + k, 0, (u) => u >= S);
} while (bad.some((f) => sim(f, 0, (u) => u >= S) === exp));
return this._2S4_w(3, 'Compléter une boucle while', 'Écrire l\'instruction qui fait progresser une boucle',
this._2S4_st(`trouver le plus petit entier $k$ tel que $1 + 2 + \\dots + k$ atteigne au moins ${S}`, N(exp), 'Quelle instruction faut-il écrire à la place de `___` ?',
['s = 0', 'k = 0', `while s < ${S}:`, '    k = k + 1', '    ___', 'print(k)']),
C('s = s + k'), ['s = k', 's = s + 1', 's = s + 2 * k'].map(C),
'La variable `s` doit contenir à chaque tour la somme $1 + 2 + \\dots + k$.',
'Il faut ajouter à `s` le nouvel entier `k`, sans perdre ce qui a déjà été accumulé.',
`À chaque tour, on ajoute \`k\` à la somme déjà calculée : \`s = s + k\`. La somme atteint ${S} pour \`k = ${exp}\` : le programme affiche ${N(exp)}.`
);
},
_x2S4boucle() {
const FOR_OK = 'Une boucle bornée `for`, car on connaît à l\'avance le nombre de répétitions';
const WHILE_OK = 'Une boucle non bornée `while`, car on ne connaît pas à l\'avance le nombre de répétitions';
const FOR_KO = 'Une boucle bornée `for`, car on ne connaît pas à l\'avance le nombre de répétitions';
const WHILE_KO = 'Une boucle non bornée `while`, car on connaît à l\'avance le nombre de répétitions';
const SANS = 'Aucune boucle : un calcul ou un test, fait une seule fois, suffit';
const cas = this.randInt(0, 2), r = (a, b, p = 1) => p * this.randInt(a, b);
const txt = this.randChoice([[
`afficher la table de multiplication de $${r(3, 12)}$, jusqu'à $10$ fois ce nombre`,
`calculer la somme des inverses des entiers de $1$ à $${r(3, 20, 10)}$`,
`simuler $${r(2, 20, 50)}$ lancers d'un dé et compter les « 6 »`,
`afficher la valeur d'un capital à la fin de chaque mois, pendant $${r(6, 24)}$ mois`,
`afficher les carrés des entiers de $1$ à $${r(3, 10, 5)}$`,
`afficher tous les multiples de $${r(6, 13)}$ compris entre $1$ et $500$`,
`demander les notes des $${r(24, 35)}$ élèves d'une classe, puis calculer leur moyenne`,
`dessiner un polygone régulier à $${r(5, 12)}$ côtés, côté après côté`,
`afficher les températures relevées chaque jour pendant $${r(10, 50)}$ jours, avec une ligne par jour`,
`afficher la population prévue d'une ville, année par année, pendant $${r(5, 20)}$ ans`
], [
`déterminer au bout de combien d'années un capital dépasse $${r(2, 9)}\\,000$ euros`,
`lancer un dé jusqu'à obtenir un $${r(1, 6)}$`,
`trouver le plus petit entier $n$ tel que $2^n$ dépasse $${r(1, 9)}\\,000$`,
'remplacer un entier donné par son quotient dans la division euclidienne par $2$, et recommencer jusqu\'à obtenir $0$',
`retirer de l'eau d'une cuve, par seaux de $${r(8, 15)}$ L, jusqu'à ce qu'elle soit vide`,
'redemander un mot de passe tant qu\'il est faux',
`ajouter les entiers $1$, $2$, $3$, etc. jusqu'à ce que la somme dépasse $${r(5, 20, 50)}$`,
`tirer des nombres au hasard entre $1$ et $${r(2, 10, 10)}$ jusqu'à retomber sur le premier nombre tiré`,
'faire deviner un nombre secret tant que le joueur ne l\'a pas trouvé',
`chercher en quelle année une population, qui baisse de $${r(1, 5)}\\,\\%$ par an, passera sous la moitié de sa valeur`
], [
`dire si un entier donné est un multiple de $${r(3, 13)}$`,
'calculer l\'aire d\'un disque dont on donne le rayon',
'afficher le plus grand de deux nombres donnés',
`afficher le prix à payer, avec une remise de $${r(1, 6, 5)}\\,\\%$ si l'achat dépasse $${r(4, 15, 10)}$ €`,
`convertir $${r(90, 400)}$ minutes en heures et minutes`,
'calculer la longueur de l\'hypoténuse d\'un triangle rectangle dont on donne les deux autres côtés',
`choisir le tarif d'une entrée : réduit avant $${r(12, 18)}$ ans, plein ensuite`,
`calculer l'image de $${r(2, 30)}$ par une fonction affine`,
'calculer les coordonnées du milieu d\'un segment dont on donne les extrémités',
`calculer le nouveau prix d'un article après une hausse de $${r(2, 25)}\\,\\%$`
]][cas]);
const bon = [FOR_OK, WHILE_OK, SANS][cas];
return this._2S4_w(3, 'Choisir sa boucle', 'Choisir entre une boucle bornée et une boucle non bornée',
`On veut écrire un programme pour ${txt}. Que faut-il choisir ?`,
bon, [...[FOR_OK, WHILE_OK, SANS].filter((x) => x !== bon), this.randChoice([FOR_KO, WHILE_KO])],
'Le programme doit-il refaire plusieurs fois la même chose ? Si oui, sait-on combien de fois avant de le lancer ?',
'Une répétition jusqu\'à ce qu\'une condition soit réalisée n\'a pas un nombre de tours fixé d\'avance.',
[
'Le nombre de répétitions est connu dès le départ : on choisit une boucle bornée `for`.',
'On répète tant qu\'une condition est vraie, sans savoir à l\'avance combien de fois : on choisit une boucle non bornée `while`.',
'Rien n\'est à répéter : le programme fait son calcul, ou son test avec `if`, une seule fois. Une boucle serait inutile.'
][cas]
);
},
_x2S4err3() {
const N = (v) => this._2S4_n(v);
const R = (a, b) => this._2S4_r(a, b);
const kind = this.randInt(0, 2);
const c0 = 10 * this.randInt(2, 30);
const r = this.randChoice([5, 10, 20, 25]);
const m = this.randInt(4, 10);
const S = c0 + r * m;
const W0 = `while c > ${S}:`;
const W1 = `while c < ${S}:`;
const H1 = 'Fais tourner mentalement le programme : la boucle démarre-t-elle ? s\'arrête-t-elle ?';
let s;
if (kind === 0) {
s = { goal: `compter les années nécessaires pour qu'un capital de ${c0} euros, augmentant de ${r} euros par an, dépasse strictement ${S} euros`, exp: m + 1, defect: 'il affiche $0$',
lines: [`c = ${c0}`, 'n = 0', W0, `    c = c + ${r}`, '    n = n + 1', 'print(n)'],
ans: R(W0, `while c <= ${S}:`),
wr: [R(W0, `while c >= ${S}:`), R(W0, W1), R(W0, `while c == ${S}:`)],
h2: 'La condition du `while` est celle pour continuer. Que se passe-t-il au premier test ?',
sol: `Au départ \`c > ${S}\` est faux : la boucle ne démarre pas. Il faut continuer tant que le seuil n'est pas strictement dépassé, donc \`while c <= ${S}:\` (avec \`c < ${S}\`, on s'arrêterait dès que \`c\` vaut ${S}, sans l'avoir dépassé).` };
} else if (kind === 1) {
s = { goal: `compter les années nécessaires pour qu'un capital de ${c0} euros, augmentant de ${r} euros par an, atteigne ${S} euros`, exp: m, defect: 'il ne s\'arrête jamais',
lines: [`c = ${c0}`, 'n = 0', W1, '    n = n + 1', 'print(n)'],
ans: `Ajouter \`c = c + ${r}\` dans la boucle`,
wr: ['Ajouter `n = n - 1` dans la boucle', R(W1, W0), `Ajouter \`c = ${r}\` dans la boucle`],
h2: 'Quelle variable intervient dans la condition ? Est-elle modifiée dans la boucle ?',
sol: `\`c\` n'est jamais modifiée dans la boucle : la condition reste vraie et la boucle est infinie. Il faut ajouter dans la boucle \`c = c + ${r}\`, qui fait progresser \`c\`.` };
} else {
s = { goal: `compter les années nécessaires pour qu'un capital de ${c0} euros, augmentant de ${r} euros par an, atteigne ${S} euros`, exp: m, defect: 'il affiche un résultat trop grand',
lines: [`c = ${c0}`, 'n = 1', W1, `    c = c + ${r}`, '    n = n + 1', 'print(n)'],
ans: R('n = 1', 'n = 0'),
wr: [R('n = 1', 'n = 2'), R(W1, `while c <= ${S}:`), R('n = n + 1', 'n = n + 2')],
h2: 'Que vaut `n` si la boucle ne fait aucun tour ?',
sol: 'Le compteur `n` doit partir de $0$ : il compte les années écoulées, et au départ aucune ne l\'est.' };
}
return this._2S4_w(3, 'Corriger une boucle while', 'Corriger une erreur dans une boucle non bornée',
this._2S4_ste(s.goal, N(s.exp), s.defect, s.lines),
s.ans, s.wr, H1, s.h2, `${s.sol} Le programme affiche alors ${N(s.exp)}.`
);
},
_x2S4ret() {
const C = (s) => this._2S4_c(s);
const N = (v) => this._2S4_n(v);
const P = (l) => this._2S4_py(l);
const kind = this.randInt(0, 4);
const H1 = 'Une fonction renvoie un résultat avec le mot-clé `return`.';
const H2 = '`print` affiche seulement : la valeur n\'est pas renvoyée. Et en Python, une multiplication s\'écrit toujours avec `*`.';
if (kind === 3) {
const p = this.randInt(3, 9);
const q = this.randInt(2, 7);
const exp = p * q;
return this._2S4_w(4, 'Écrire une fonction', 'Écrire une fonction à plusieurs paramètres',
`Compléter la fonction pour qu'elle renvoie l'aire d'un rectangle de longueur \`L\` et de largeur \`l\`. Le programme doit afficher ${N(exp)}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P(['def aire_rectangle(L, l):', '    ___', '', `print(aire_rectangle(${p}, ${q}))`])}`,
C('return L * l'), ['return L + l', 'print(L * l)', 'return L'].map(C), H1, H2,
`L'aire d'un rectangle est le produit de ses dimensions : \`return L * l\`. L'appel \`aire_rectangle(${p}, ${q})\` renvoie ${N(exp)}.`
);
}
if (kind === 4) {
const a = this.randInt(2, 20);
const b = 2 * this.randInt(1, 9) + (a % 2 === 0 ? 1 : 0);
const exp = (a + b) / 2;
return this._2S4_w(4, 'Écrire une fonction', 'Écrire une fonction à plusieurs paramètres',
`Compléter la fonction pour qu'elle renvoie la moyenne des nombres \`a\` et \`b\`. Le programme doit afficher ${N(exp)}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P(['def moyenne(a, b):', '    ___', '', `print(moyenne(${a}, ${b}))`])}`,
C('return (a + b) / 2'), ['return a + b / 2', 'print((a + b) / 2)', 'return (a + b) * 2'].map(C), H1,
'Pense aux priorités : sans parenthèses, la division serait effectuée en premier.',
`La moyenne est $\\dfrac{a + b}{2}$ : les parenthèses sont nécessaires, d'où \`return (a + b) / 2\`. L'appel \`moyenne(${a}, ${b})\` renvoie ${N(exp)}.`
);
}
const a = this.randInt(2, 5);
const b0 = this.randNonZero(-9, 9);
const sg = b0 > 0 ? '+' : '-';
const ab = Math.abs(b0);
const v = this.randNonZero(-4, 6);
const u = this.randInt(1, 6);
const w = this.randInt(1, 6);
const S = [
[`${a} * x ** 2 ${sg} ${ab}`, `${a}x ** 2 ${sg} ${ab}`, `${a}x^2 ${sg} ${ab}`, (x) => a * x * x + b0],
[`${a} * x ${sg} ${ab}`, `${a}x ${sg} ${ab}`, `${a}x ${sg} ${ab}`, (x) => a * x + b0],
[`(x + ${u}) * (x - ${w})`, `(x + ${u})(x - ${w})`, `(x + ${u})(x - ${w})`, (x) => (x + u) * (x - w)]
][kind];
const [e, badE, tex, f] = S;
return this._2S4_w(4, 'Écrire une fonction', 'Écrire une fonction qui renvoie une valeur',
`Compléter la fonction pour qu'elle renvoie l'image de \`x\` par $f : x \\mapsto ${tex}$. Le programme doit afficher ${N(f(v))}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P(['def f(x):', '    ___', '', `print(f(${v}))`])}`,
C(`return ${e}`), [`print(${e})`, `return ${badE}`, `f = ${e}`].map(C), H1, H2,
`Il faut renvoyer l'expression avec \`return\`, en écrivant les multiplications avec \`*\` : ${C(`return ${e}`)}. L'appel \`f(${v})\` renvoie ${N(f(v))}.`
);
},
_x2S4bl() {
const C = (s) => this._2S4_c(s);
const P = (l) => this._2S4_py(l);
const kind = this.randInt(0, 3);
let name; let desc; let ans; let wr; let calls; let exp; let h2;
if (kind === 0) {
const a = 2 * this.randInt(1, 30);
const b = 2 * this.randInt(1, 30) + 1;
name = 'est_pair(n)'; desc = 'renvoie `True` si `n` est pair et `False` sinon';
ans = 'return n % 2 == 0'; wr = ['return n % 2', 'return n // 2 == 0', 'return n % 2 = 0'];
calls = [`est_pair(${a})`, `est_pair(${b})`]; exp = 'True False';
h2 = 'Le reste de la division par $2$ doit être comparé à $0$ avec l\'opérateur de test.';
} else if (kind === 1) {
const d = this.randInt(3, 9);
const n1 = d * this.randInt(2, 12);
const n2 = d * this.randInt(2, 12) + this.randInt(1, d - 1);
name = 'est_multiple(n, d)'; desc = 'renvoie `True` si `n` est un multiple de `d` et `False` sinon';
ans = 'return n % d == 0'; wr = ['return d % n == 0', 'return n // d == 0', 'return n % d != 0'];
calls = [`est_multiple(${n1}, ${d})`, `est_multiple(${n2}, ${d})`]; exp = 'True False';
h2 = '`n` est un multiple de `d` lorsque le reste de la division de `n` par `d` est nul.';
} else if (kind === 2) {
const a = this.randInt(-5, 5);
const b = a + this.randInt(3, 9);
const mid = this.randInt(a + 1, b - 1);
name = 'dans_intervalle(x, a, b)'; desc = `renvoie \`True\` si \`x\` appartient à l'intervalle $[a ; b]$ et \`False\` sinon`;
ans = 'return a <= x and x <= b'; wr = ['return a <= x or x <= b', 'return a < x and x < b', 'return a <= x and x >= b'];
calls = [`dans_intervalle(${a}, ${a}, ${b})`, `dans_intervalle(${mid}, ${a}, ${b})`, `dans_intervalle(${b + 1}, ${a}, ${b})`]; exp = 'True True False';
h2 = 'Les bornes sont incluses dans $[a ; b]$, et les deux inégalités doivent être vraies en même temps.';
} else {
const [nom, para, K, txt] = this.randChoice([['est_majeur', 'age', 18, 'l\'âge `age` est d\'au moins 18 ans'], ['a_la_moyenne', 'note', 10, 'la note `note` est d\'au moins 10'], ['est_senior', 'age', 65, 'l\'âge `age` est d\'au moins 65 ans']]);
const d = this.randInt(1, 5);
name = `${nom}(${para})`; desc = `renvoie \`True\` si ${txt} et \`False\` sinon`;
ans = `return ${para} >= ${K}`; wr = [`return ${para} > ${K}`, `return ${para} == ${K}`, `return ${para} <= ${K}`];
calls = [`${nom}(${K})`, `${nom}(${K - d})`, `${nom}(${K + d})`]; exp = 'True False True';
h2 = `« Au moins ${K} » inclut la valeur ${K} elle-même.`;
}
const expT = `« ${exp} »`;
return this._2S4_w(4, 'Écrire un test dans une fonction', 'Écrire une fonction qui renvoie un booléen',
`La fonction \`${name}\` ${desc}. Le programme doit afficher ${expT}.\nQuelle instruction faut-il écrire à la place de \`___\` ?${P([`def ${name}:`, '    ___', '', ...calls.map((c, i) => `${'uvw'[i]} = ${c}`), `print(${calls.map((c, i) => 'uvw'[i]).join(', ')})`])}`,
C(ans), wr.map(C),
'Une comparaison vaut `True` ou `False` : il suffit de renvoyer son résultat avec `return`.',
h2,
`La fonction renvoie directement le résultat du test : ${C(ans)}. Les appels donnent ${expT}.`
);
},
_x2S4tar() {
const C = (s) => this._2S4_c(s);
const K1 = this.randChoice([10, 12, 14, 16]);
const K2 = this.randChoice([18, 21, 25, 26]);
const p1 = this.randInt(3, 6);
const p2 = p1 + this.randInt(1, 3);
const p3 = p2 + this.randInt(1, 4);
const elif = Math.random() < 0.5;
const ans = elif ? `age <= ${K2}` : `age < ${K1}`;
const wr = elif ? [`age < ${K2}`, `age >= ${K2}`, `age == ${K2}`] : [`age <= ${K1}`, `age > ${K1}`, `age >= ${K1}`];
const calls = elif ? [K1, K2, K2 + 1] : [K1 - 1, K1, K2 + 1];
const out = elif ? [p2, p2, p3] : [p1, p2, p3];
const expT = `« ${out.join(' ')} »`;
return this._2S4_w(4, 'Compléter un test en cascade', 'Écrire la condition d\'une instruction if … elif … else',
`Un cinéma fait payer $${p1}$ euros avant ${K1} ans, $${p2}$ euros de ${K1} à ${K2} ans inclus et $${p3}$ euros au-delà. Le programme doit afficher ${expT}.\nQuelle condition faut-il écrire à la place de \`___\` ?${this._2S4_py(['def tarif(age):', `    if ${elif ? `age < ${K1}` : '___'}:`, `        return ${p1}`, `    elif ${elif ? '___' : `age <= ${K2}`}:`, `        return ${p2}`, '    else:', `        return ${p3}`, '', ...calls.map((c, i) => `${'uvw'[i]} = tarif(${c})`), 'print(u, v, w)'])}`,
C(ans), wr.map(C),
'Les conditions sont testées dans l\'ordre, et une borne incluse demande `<=` ou `>=`.',
elif ? `Pour \`age = ${K2}\`, on doit encore obtenir le tarif de $${p2}$ euros.` : `Pour \`age = ${K1}\`, on ne doit plus obtenir le tarif de $${p1}$ euros.`,
`${elif ? `La borne ${K2} est incluse : on écrit` : `La borne ${K1} est exclue du premier tarif : on écrit`} ${C(ans)}. Les trois appels donnent ${expT}.`
);
},
_x2S4err4() {
const N = (v) => this._2S4_n(v);
const R = (a, b) => this._2S4_r(a, b);
const kind = this.randInt(0, 2);
const H1 = 'Suis ce que renvoie la fonction lors de l\'appel, puis ce qu\'en fait le programme.';
let s;
if (kind === 0) {
const v = this.randInt(3, 9);
s = { goal: `calculer le carré de ${v} augmenté de 1`, exp: v * v + 1, defect: 'il provoque une erreur',
lines: ['def carre(x):', '    print(x ** 2)', '', `y = carre(${v}) + 1`, 'print(y)'],
ans: R('print(x ** 2)', 'return x ** 2'),
wr: [R('print(x ** 2)', 'return x * 2'), R('print(x ** 2)', 'print(x ** 2 + 1)'), R(`y = carre(${v}) + 1`, `y = carre(${v})`)],
h2: 'Une fonction qui se contente d\'afficher ne renvoie aucune valeur utilisable dans un calcul.',
sol: `\`print\` affiche la valeur mais ne la renvoie pas : \`carre(${v})\` ne vaut rien et on ne peut pas lui ajouter 1. Il faut \`return x ** 2\`.` };
} else if (kind === 1) {
const n = this.randInt(4, 9);
s = { goal: `calculer la somme des entiers de 1 à ${n}`, exp: n * (n + 1) / 2, defect: 'il affiche $1$',
lines: ['def somme(n):', '    s = 0', '    for k in range(1, n + 1):', '        s = s + k', '        return s', '', `print(somme(${n}))`],
ans: 'Décaler `return s` d\'un niveau vers la gauche',
wr: ['Décaler `s = s + k` d\'un niveau vers la gauche', R('return s', 'print(s)'), R('for k in range(1, n + 1):', 'for k in range(1, n):')],
h2: 'À quel moment `return` est-il exécuté ? Que devient la boucle à cet instant ?',
sol: '`return` termine immédiatement la fonction : indenté dans la boucle, il l\'interrompt dès le premier tour. Il doit être placé après la boucle, au niveau de `for`.' };
} else {
const a = this.randInt(2, 9);
const b = this.randInt(1, 9);
const v = this.randInt(2, 9);
s = { goal: `calculer l'image de ${v} par la fonction $x \\mapsto ${a}x + ${b}$`, exp: a * v + b, defect: 'il provoque une erreur',
lines: ['def f(x):', `    return ${a} * n + ${b}`, '', `print(f(${v}))`],
ans: R(`return ${a} * n + ${b}`, `return ${a} * x + ${b}`),
wr: [R('def f(x):', 'def f():'), R(`return ${a} * n + ${b}`, `return ${a} * x`), R(`print(f(${v}))`, 'print(f(n))')],
h2: 'Quel est le nom du paramètre de la fonction ? Quel nom est utilisé dans le calcul ?',
sol: `Le paramètre s'appelle \`x\`, mais le calcul utilise \`n\`, qui n'existe pas. Il faut écrire \`return ${a} * x + ${b}\`.` };
}
return this._2S4_w(4, 'Corriger une fonction', 'Corriger une erreur dans une fonction',
this._2S4_ste(s.goal, N(s.exp), s.defect, s.lines),
s.ans, s.wr, H1, s.h2, `${s.sol} Le programme affiche alors ${N(s.exp)}.`
);
},
gen_2S4(tier) {
const xq2S4 = this._lyX('2S4', tier, [4, 3, 4, 5][tier - 1]);
if (xq2S4) return xq2S4;
const T = '2S4';
const P = (l) => this._2S4_py(l);
const N = (v) => this._2S4_n(v);
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const pool = [
['a = a + b', (s) => { s.a = s.a + s.b; }],
['b = a - b', (s) => { s.b = s.a - s.b; }],
['a = 2 * a', (s) => { s.a = 2 * s.a; }],
['b = b + 3', (s) => { s.b = s.b + 3; }],
['a = a * b', (s) => { s.a = s.a * s.b; }],
['b = a + 1', (s) => { s.b = s.a + 1; }],
['a = b - a', (s) => { s.a = s.b - s.a; }],
['b = 3 * b - a', (s) => { s.b = 3 * s.b - s.a; }]
];
const a0 = this.randInt(1, 9);
const b0 = this.randInt(1, 9);
const ops = this.pickDistinct(pool, 3);
const v = this.randChoice(['a', 'b']);
const s = { a: a0, b: b0 };
const trace = [];
ops.forEach(([txt, f]) => { f(s); trace.push(`après \`${txt}\` : \`a = ${s.a}\`, \`b = ${s.b}\``); });
const naive = { a: a0, b: b0 };
ops.forEach(([, f]) => { const c = { a: a0, b: b0 }; f(c); if (c.a !== a0) naive.a = c.a; if (c.b !== b0) naive.b = c.b; });
const other = v === 'a' ? 'b' : 'a';
const prev = { a: a0, b: b0 };
ops.slice(0, 2).forEach(([, f]) => f(prev));
return this.makeMcq(T, 1, 'Suite d\'affectations',
'Exécuter pas à pas une suite d\'affectations',
`Qu'affiche le programme Python suivant ?${P([`a = ${a0}`, `b = ${b0}`, ...ops.map((o) => o[0]), `print(${v})`])}`,
N(s[v]),
[N(naive[v]), N(s[other]), N(prev[v]), N(s[v] + 1)],
'Les instructions s\'exécutent de haut en bas : chaque affectation utilise les valeurs **actuelles** des variables.',
'Tiens à jour un tableau des valeurs de `a` et `b` après chaque ligne.',
`Au départ \`a = ${a0}\` et \`b = ${b0}\`. ${trace.join(' ; ').replace(/^a/, 'A')}. Le programme affiche donc ${N(s[v])}.`
);
}
if (fam === 1) {
const x = this.randInt(1, 20);
let y = this.randInt(1, 20);
while (y === x) y = this.randInt(1, 20);
const kind = this.randInt(0, 2);
const code = kind === 0 ? ['a = b', 'b = a'] : kind === 1 ? ['c = a', 'a = b', 'b = c'] : ['a, b = b, a'];
const res = kind === 0 ? [y, y] : [y, x];
const fmt = (p, q) => `« ${p} ${q} »`;
const ans = fmt(res[0], res[1]);
return this._xa([`(${res[0]};${res[1]})`, 'Saisir les deux nombres affichés, dans l\'ordre, sous la forme (a ; b).'], T, 1, 'Échanger deux variables',
'Comprendre l\'échange du contenu de deux variables',
`Qu'affiche le programme Python suivant ?${P([`a = ${x}`, `b = ${y}`, ...code, 'print(a, b)'])}`,
ans,
[fmt(y, x), fmt(x, y), fmt(y, y), fmt(x, x)],
'`print(a, b)` affiche les deux valeurs séparées par une espace.',
kind === 0 ? 'Après `a = b`, l\'ancienne valeur de `a` est perdue.' : 'Suis le contenu de chaque variable ligne par ligne.',
kind === 0
? `\`a = b\` donne \`a = ${y}\` : l'ancienne valeur ${x} est écrasée. Puis \`b = a\` donne \`b = ${y}\`. Affichage : ${ans}. Pour échanger, il faut une variable auxiliaire ou l'affectation simultanée \`a, b = b, a\`.`
: kind === 1
? `\`c = a\` sauvegarde ${x}, \`a = b\` donne \`a = ${y}\`, puis \`b = c\` donne \`b = ${x}\` : les valeurs sont échangées. Affichage : ${ans}.`
: `L'affectation simultanée évalue d'abord le membre de droite \`(${y}, ${x})\`, puis l'affecte à \`(a, b)\` : les valeurs sont échangées. Affichage : ${ans}.`
);
}
if (fam === 2) {
const x = this.randInt(2, 30);
const k = this.randInt(5, 25);
const conds = [
[`x % 2 == 0`, (z) => z % 2 === 0, `${x} est-il pair`],
[`x % 3 == 0`, (z) => z % 3 === 0, `${x} est-il multiple de 3`],
[`x > ${k}`, (z) => z > k, `${x} > ${k}`],
[`x >= ${k}`, (z) => z >= k, `${x} \\ge ${k}`]
];
const bodies = [
[['y = x // 2', (z) => Math.floor(z / 2)], ['y = 3 * x + 1', (z) => 3 * z + 1]],
[[`y = x - ${k}`, (z) => z - k], [`y = ${k} - x`, (z) => k - z]],
[['y = 2 * x', (z) => 2 * z], ['y = x + 10', (z) => z + 10]]
];
const [ct, cf] = this.randChoice(conds);
const [[t1, f1], [t2, f2]] = this.randChoice(bodies);
const ok = cf(x);
const y = ok ? f1(x) : f2(x);
return this.makeMcq(T, 1, 'Instruction conditionnelle',
'Exécuter une instruction conditionnelle if … else',
`Qu'affiche le programme Python suivant ?${P([`x = ${x}`, `if ${ct}:`, `    ${t1}`, 'else:', `    ${t2}`, 'print(y)'])}`,
N(y),
[N(ok ? f2(x) : f1(x)), N(y + 1), N(x)],
`Commence par tester la condition \`${ct}\` avec \`x = ${x}\`.`,
'Seul le bloc correspondant au résultat du test est exécuté.',
`Avec \`x = ${x}\`, la condition \`${ct}\` est ${ok ? 'vraie' : 'fausse'} : on exécute \`${ok ? t1 : t2}\`, d'où \`y = ${y}\`. Le programme affiche ${N(y)}.`
);
}
const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
const a = this.randInt(b + 1, 99);
if (a % b === 0 || Math.random() < 0.5) {
const q = Math.floor(a / b);
const r = a % b;
const ans = `« ${q} ${r} »`;
return this._xa([`(${q};${r})`, 'Saisir les deux nombres affichés, dans l\'ordre, sous la forme (a ; b).'], T, 1, 'Quotient et reste en Python',
'Utiliser les opérateurs // et %',
`Qu'affiche l'instruction Python suivante ?${P([`print(${a} // ${b}, ${a} % ${b})`])}`,
ans,
[`« ${r} ${q} »`, `« ${q + 1} ${r} »`, `« ${this.decText(a / b, 6).replace(',', '.')} ${r} »`, `« ${q} ${b - r} »`],
'`//` donne le quotient entier et `%` le reste de la division euclidienne.',
`Écris ${a} sous la forme ${b} × q + r avec 0 ≤ r < ${b}.`,
`${r ? `$${a} = ${b} \\times ${q} + ${r}$ avec $0 \\le ${r} < ${b}$` : `$${a} = ${b} \\times ${q}$`} : le quotient est ${q} et le reste ${r}. Affichage : ${ans}.`
);
}
const bb = this.randChoice([2, 4, 5, 8]);
let aa = this.randInt(3, 60);
while (aa % bb === 0) aa = this.randInt(3, 60);
return this.makeMcq(T, 1, 'Division décimale en Python',
'Distinguer / et //',
`Qu'affiche l'instruction Python suivante ?${P([`print(${aa} / ${bb})`])}`,
N(aa / bb),
[N(Math.floor(aa / bb)), N(aa % bb), N(Math.floor(aa / bb) + (aa % bb) / 10), N(bb / 10 + Math.floor(aa / bb))],
'En Python, `/` est la division décimale (le résultat est un flottant).',
'`//` serait la division entière : ce n\'est pas l\'opérateur utilisé ici.',
`\`${aa} / ${bb}\` est la division décimale : $${aa} \\div ${bb} = ${this.dec(aa / bb, 6)}$. Python affiche ${this.decText(aa / bb, 6).replace(',', '.')}, c'est-à-dire ${N(aa / bb)}.`
);
}
if (tier === 2) {
const fam = this.randInt(0, 2);
if (fam === 0) {
const forms = [
['i', (i) => i, '$i$'],
['i * i', (i) => i * i, '$i^2$'],
['2 * i + 1', (i) => 2 * i + 1, '$2i + 1$']
];
const [ft, ff, fm] = this.randChoice(forms);
const kind = this.randInt(0, 2);
let a; let b; let st = 1; let rng;
if (kind === 0) { a = 0; b = this.randInt(4, 9); rng = `range(${b})`; } else if (kind === 1) { a = this.randInt(1, 5); b = a + this.randInt(3, 6); rng = `range(${a}, ${b})`; } else { a = this.randInt(0, 3); st = this.randChoice([2, 3]); b = a + st * this.randInt(3, 5) + this.randInt(0, 1); rng = `range(${a}, ${b}, ${st})`; }
const vals = [];
for (let i = a; i < b; i += st) vals.push(i);
const s = vals.reduce((acc, i) => acc + ff(i), 0);
const withEnd = vals[vals.length - 1] + st === b ? s + ff(b) : s + ff(vals[vals.length - 1] + st);
return this.makeMcq(T, 2, 'Somme avec une boucle for',
'Exécuter une boucle bornée et un accumulateur',
`Qu'affiche le programme Python suivant ?${P(['s = 0', `for i in ${rng}:`, `    s = s + ${ft}`, 'print(s)'])}`,
N(s),
[N(withEnd), N(s - ff(vals[0]) + (vals[0] === 0 ? ff(b) : 0)), N(s - ff(vals[vals.length - 1])), N(vals.length)],
`\`${rng}\` parcourt les entiers ${vals.length > 1 ? `${vals[0]}, ${vals[1]}, …` : vals[0]} **sans atteindre** ${b}.`,
`La variable \`i\` prend les valeurs ${vals.join(', ')}.`,
`\`i\` prend successivement les valeurs ${vals.join(', ')} (la borne ${b} est exclue). On ajoute à chaque tour ${fm} : $s = ${vals.map(ff).join(' + ')} = ${s}$. Le programme affiche ${N(s)}.`
);
}
if (fam === 1) {
const forms = [
['x = 2 * x - 3', (x) => 2 * x - 3],
['x = 3 * x + 1', (x) => 3 * x + 1],
['x = x * x - 2', (x) => x * x - 2],
['x = 10 - 2 * x', (x) => 10 - 2 * x],
['x = x + 2 * k', null]
];
const idx = this.randInt(0, forms.length - 1);
const [ft] = forms[idx];
const n = idx === 2 ? this.randInt(2, 3) : this.randInt(3, 6);
const x0 = idx === 2 ? this.randInt(-2, 3) : this.randInt(-5, 9);
const xs = [x0];
for (let k = 0; k < n + 1; k++) {
const x = xs[xs.length - 1];
xs.push(idx === 4 ? x + 2 * k : forms[idx][1](x));
}
const ans = xs[n];
return this.makeMcq(T, 2, 'Itérer une affectation',
'Exécuter une boucle bornée qui met à jour une variable',
`Qu'affiche le programme Python suivant ?${P([`x = ${x0}`, `for k in range(${n}):`, `    ${ft}`, 'print(x)'])}`,
N(ans),
[N(xs[n - 1]), N(xs[n + 1]), N(ans + 2)],
`La boucle s'exécute exactement ${n} fois (pour \`k\` = 0, 1, …, ${n - 1}).`,
'Note la valeur de `x` après chaque tour.',
`Valeurs successives de \`x\` : ${xs.slice(0, n + 1).join(' → ')}. Après ${n} tours, le programme affiche ${N(ans)}.`
);
}
const N0 = this.randInt(20, 80);
const k = this.randChoice([3, 4, 5, 6, 7]);
let m = this.randChoice([2, 3, 4, 5]);
while (m === k) m = this.randChoice([2, 3, 4, 5]);
const kind = this.randInt(0, 2);
const cond = kind === 0 ? `i % ${k} == 0` : kind === 1 ? `i % ${k} == 0 or i % ${m} == 0` : `i % ${k} == 0 and i % ${m} != 0`;
const test = (i) => (kind === 0 ? i % k === 0 : kind === 1 ? (i % k === 0 || i % m === 0) : (i % k === 0 && i % m !== 0));
let c = 0; let cIncl = 0;
for (let i = 1; i < N0; i++) if (test(i)) c++;
cIncl = c + (test(N0) ? 1 : 0);
let cAnd = 0;
for (let i = 1; i < N0; i++) if (kind === 1 ? (i % k === 0 && i % m === 0) : kind === 2 ? i % k === 0 : (i % k !== 0)) cAnd++;
return this.makeMcq(T, 2, 'Compter avec une boucle',
'Combiner boucle bornée et instruction conditionnelle',
`Qu'affiche le programme Python suivant ?${P(['c = 0', `for i in range(1, ${N0}):`, `    if ${cond}:`, '        c = c + 1', 'print(c)'])}`,
N(c),
[N(cIncl === c ? c + 1 : cIncl), N(cAnd), N(c - 1)],
`\`range(1, ${N0})\` parcourt les entiers de 1 à ${N0 - 1}.`,
`\`c\` compte les entiers \`i\` pour lesquels \`${cond}\` est vrai.`,
`On compte les entiers de 1 à ${N0 - 1} vérifiant \`${cond}\`${kind === 0 ? ` (les multiples de ${k})` : kind === 1 ? ` (multiples de ${k} ou de ${m})` : ` (multiples de ${k} qui ne sont pas multiples de ${m})`} : il y en a ${c}. Le programme affiche ${N(c)}.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const geo = Math.random() < 0.5;
const u0 = this.randInt(1, 9);
const q = geo ? this.randChoice([2, 3]) : this.randInt(3, 12);
const S = geo ? this.randInt(30, 900) : this.randInt(40, 150);
let u = u0; let n = 0; const tr = [`(${n} ; ${u})`];
while (u < S) { u = geo ? q * u : u + q; n++; tr.push(`(${n} ; ${u})`); }
const askU = Math.random() < 0.4;
const prevU = geo ? u / q : u - q;
return this.makeMcq(T, 3, 'Boucle non bornée (seuil)',
'Exécuter une boucle while',
`Qu'affiche le programme Python suivant ?${P([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = ${geo ? `${q} * u` : `u + ${q}`}`, '    n = n + 1', `print(${askU ? 'u' : 'n'})`])}`,
N(askU ? u : n),
askU ? [N(prevU), N(S), N(geo ? q * u : u + q)] : [N(n - 1), N(n + 1), N(u)],
`La boucle continue **tant que** \`u < ${S}\` ; elle s'arrête dès que \`u\` atteint ou dépasse ${S}.`,
'Dresse la liste des couples (`n` ; `u`) tour après tour.',
`Couples (\`n\` ; \`u\`) successifs : ${tr.join(', ')}. Pour \`u = ${u}\`, la condition \`u < ${S}\` est fausse : la boucle s'arrête avec \`n = ${n}\` et \`u = ${u}\`. Le programme affiche ${N(askU ? u : n)}.`
);
}
if (fam === 1) {
const x = this.randInt(100, 99999);
const digits = String(x).split('').map(Number);
const sumDig = digits.reduce((a, b) => a + b, 0);
if (Math.random() < 0.5) {
return this.makeMcq(T, 3, 'Somme des chiffres',
'Utiliser // et % dans une boucle while',
`Qu'affiche le programme Python suivant ?${P([`x = ${x}`, 's = 0', 'while x > 0:', '    s = s + x % 10', '    x = x // 10', 'print(s)'])}`,
N(sumDig),
[N(digits.length), N(sumDig - digits[0]), N(x % 10), N(sumDig + 1)],
'`x % 10` est le chiffre des unités de `x` et `x // 10` supprime ce chiffre.',
'À chaque tour, on ajoute à `s` le dernier chiffre de `x`.',
`La boucle ajoute successivement les chiffres ${digits.slice().reverse().join(', ')} puis \`x\` devient 0 : \`s = ${digits.slice().reverse().join(' + ')} = ${sumDig}\`. Le programme affiche ${N(sumDig)}.`
);
}
const b = this.randChoice([2, 3, 10]);
let y = x; let c = 0; const tr = [y];
while (y >= b) { y = Math.floor(y / b); c++; tr.push(y); }
return this.makeMcq(T, 3, 'Divisions successives',
'Compter les tours d\'une boucle while',
`Qu'affiche le programme Python suivant ?${P([`x = ${x}`, 'c = 0', `while x >= ${b}:`, `    x = x // ${b}`, '    c = c + 1', 'print(c)'])}`,
N(c),
[N(c + 1), N(c - 1), N(y)],
`À chaque tour, \`x\` est remplacé par le quotient entier de \`x\` par ${b}.`,
`La boucle s'arrête dès que \`x < ${b}\`.`,
`Valeurs successives de \`x\` : ${tr.join(' → ')}. Il y a eu ${c} tours de boucle : le programme affiche ${N(c)}.`
);
}
if (fam === 2) {
const S = this.randInt(20, 300);
const sq = Math.random() < 0.5;
let s = 0; let k = 0;
while (s < S) { k++; s += sq ? 2 * k - 1 : k; }
const askS = Math.random() < 0.4;
return this.makeMcq(T, 3, 'Accumuler jusqu\'à un seuil',
'Exécuter une boucle while avec accumulateur',
`Qu'affiche le programme Python suivant ?${P(['s = 0', 'k = 0', `while s < ${S}:`, '    k = k + 1', `    s = s + ${sq ? '2 * k - 1' : 'k'}`, `print(${askS ? 's' : 'k'})`])}`,
N(askS ? s : k),
askS ? [N(s - (sq ? 2 * k - 1 : k)), N(S), N(s + (sq ? 2 * k + 1 : k + 1))] : [N(k - 1), N(k + 1), N(s)],
sq ? 'Remarque : $1 + 3 + 5 + \\dots + (2k - 1) = k^2$.' : 'Remarque : $1 + 2 + \\dots + k = \\frac{k(k + 1)}{2}$.',
`Cherche le premier \`k\` pour lequel \`s\` atteint ou dépasse ${S}.`,
`Après le tour où \`k\` vaut $k$, on a \`s\` $= ${sq ? 'k^2' : '\\frac{k(k + 1)}{2}'}$. ${k > 1 ? `Pour \`k = ${k - 1}\`, \`s = ${sq ? (k - 1) ** 2 : (k - 1) * k / 2}\` < ${S} ; ` : ''}pour \`k = ${k}\`, \`s = ${s}\` ≥ ${S} : la boucle s'arrête. Le programme affiche ${N(askS ? s : k)}.`
);
}
const x0 = this.randInt(3, 40);
let x = x0; let n = 0; const tr = [x];
while (x !== 1) { x = x % 2 === 0 ? x / 2 : 3 * x + 1; n++; tr.push(x); }
const mx = Math.max(...tr);
return this.makeMcq(T, 3, 'Suite de Syracuse',
'Combiner boucle while et instruction conditionnelle',
`Qu'affiche le programme Python suivant ?${P([`x = ${x0}`, 'n = 0', 'while x != 1:', '    if x % 2 == 0:', '        x = x // 2', '    else:', '        x = 3 * x + 1', '    n = n + 1', 'print(n)'])}`,
N(n),
[N(n + 1), N(n - 1), N(mx)],
'Si `x` est pair on le divise par 2, sinon on le remplace par 3x + 1.',
'`n` compte le nombre de tours effectués avant d\'atteindre 1.',
`Valeurs successives de \`x\` : ${tr.join(' → ')}. Il faut ${n} tours pour atteindre 1 : le programme affiche ${N(n)}.`
);
}
const fam = this.randInt(0, 4);
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const b = this.randInt(-6, 6);
const c = this.randInt(-9, 9);
const v = this.randNonZero(-3, 3);
let k;
do { k = this.randNonZero(-3, 3); } while (v + k === 0);
const w = v + k;
const f = (x) => a * x * x + b * x + c;
const terms = [`${a === 1 ? '' : a === -1 ? '-' : a + ' * '}x ** 2`];
if (b) terms.push(`${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + ' * '}x`);
if (c) terms.push(`${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
return this.makeMcq(T, 4, 'Enchaîner deux fonctions',
'Calculer la valeur renvoyée par des fonctions Python qui s\'enchaînent',
`Qu'affiche le programme Python suivant ?${P(['def g(x):', `    return x ${k > 0 ? '+' : '-'} ${Math.abs(k)}`, '', 'def f(x):', `    return ${terms.join(' ')}`, '', `print(f(g(${v})))`])}`,
N(f(w)),
[N(f(v)), N(f(v) + k), N(-a * w * w + b * w + c), N(a * w * w - b * w + c), N(f(w) + 1)],
'Python évalue d\'abord l\'appel le plus intérieur. `x ** 2` signifie $x^2$ en Python.',
`Calcule \`g(${v})\`, puis remplace \`x\` par ce résultat dans l'expression renvoyée par \`f\`.`,
`\`g(${v})\` renvoie $${w}$. Puis \`f(${w})\` renvoie $${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${this.paren(w)}^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} \\times `}${this.paren(w)}` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${f(w)}$ (la puissance est calculée avant la multiplication). Le programme affiche ${N(f(w))}.`
);
}
if (fam === 1) {
const K = this.randInt(-2, 4);
const a = this.randNonZero(-3, 4);
const b = this.randInt(-5, 5);
const c = this.randInt(0, 9);
const f = (x) => (x < K ? a * x + b : x * x - c);
const u = this.randInt(K - 5, K - 1);
const w = this.randInt(K, K + 4);
const lin = `${a === 1 ? '' : a === -1 ? '-' : a + ' * '}x${b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : ''}`;
const ans = f(u) + f(w);
const swapped = (a * w + b) + (u * u - c);
return this.makeMcq(T, 4, 'Fonction avec test',
'Exécuter une fonction contenant une instruction conditionnelle',
`Qu'affiche le programme Python suivant ?${P(['def f(x):', `    if x < ${K}:`, `        return ${lin}`, '    else:', `        return x * x${c ? ` - ${c}` : ''}`, '', `print(f(${u}) + f(${w}))`])}`,
N(ans),
[N(swapped), N(2 * f(u)), N(2 * f(w)), N(ans + 1)],
`Pour chaque appel, teste d'abord si l'argument est strictement inférieur à ${K}.`,
'Calcule séparément les deux valeurs renvoyées, puis additionne-les.',
`${u} < ${K}, donc \`f(${u})\` renvoie ${N(f(u))} (première branche) ; ${w} ≥ ${K}, donc \`f(${w})\` renvoie $${this.paren(w)}^2${c ? ` - ${c}` : ''} = ${f(w)}$ (seconde branche). Le programme affiche la somme de ces deux valeurs : ${N(ans)}.`
);
}
if (fam === 2) {
const forms = [
['k', (k) => k, '$1 + 2 + \\dots + n$'],
['k * k', (k) => k * k, '$1^2 + 2^2 + \\dots + n^2$'],
['2 * k - 1', (k) => 2 * k - 1, 'la somme des $n$ premiers entiers impairs'],
['k ** 3', (k) => k ** 3, '$1^3 + 2^3 + \\dots + n^3$']
];
const [ft, ff, fm] = this.randChoice(forms);
const n = this.randInt(3, 9);
let s = 0; for (let k = 1; k <= n; k++) s += ff(k);
return this.makeMcq(T, 4, 'Fonction et boucle bornée',
'Calculer la valeur renvoyée par une fonction contenant une boucle',
`Qu'affiche le programme Python suivant ?${P(['def somme(n):', '    s = 0', '    for k in range(1, n + 1):', `        s = s + ${ft}`, '    return s', '', `print(somme(${n}))`])}`,
N(s),
[N(s - ff(n)), N(s + ff(n + 1)), N(ff(n))],
`\`range(1, n + 1)\` parcourt les entiers de 1 à $n$ inclus.`,
`La fonction calcule ${fm}.`,
`\`somme(${n})\` calcule $${Array.from({ length: n }, (_, i) => ff(i + 1)).join(' + ')} = ${s}$. Le programme affiche ${N(s)}.`
);
}
if (fam === 3) {
const sets = [[16, 14, 12, 10], [15, 13, 11, 9], [17, 14, 12, 10]];
const th = this.randChoice(sets);
const labels = ['Excellent', 'Très bien', 'Bien', 'Assez bien', 'Insuffisant'];
const note = this.randInt(5, 20);
const idx = note >= th[0] ? 0 : note >= th[1] ? 1 : note >= th[2] ? 2 : note >= th[3] ? 3 : 4;
const op = Math.random() < 0.5 ? '>=' : '>';
const idx2 = op === '>=' ? idx : (note > th[0] ? 0 : note > th[1] ? 1 : note > th[2] ? 2 : note > th[3] ? 3 : 4);
const ans = `« ${labels[idx2]} »`;
return this._Tx(this.makeMcq(T, 4, 'Fonction et tests en cascade',
'Exécuter une instruction if … elif … else',
`Qu'affiche le programme Python suivant ?${P(['def appreciation(note):', `    if note ${op} ${th[0]}:`, `        return "${labels[0]}"`, `    elif note ${op} ${th[1]}:`, `        return "${labels[1]}"`, `    elif note ${op} ${th[2]}:`, `        return "${labels[2]}"`, `    elif note ${op} ${th[3]}:`, `        return "${labels[3]}"`, '    else:', `        return "${labels[4]}"`, '', `print(appreciation(${note}))`])}`,
ans,
labels.filter((l, i) => i !== idx2).map((l) => `« ${l} »`),
'Les conditions sont testées dans l\'ordre ; dès qu\'une est vraie, `return` termine la fonction.',
`Attention à l'opérateur \`${op}\` : ${op === '>=' ? 'l\'égalité est acceptée' : 'l\'inégalité est stricte'}.`,
`Avec \`note = ${note}\`, ${idx2 === 0 ? `le premier test \`note ${op} ${th[0]}\` est vrai` : `les tests ${th.slice(0, idx2).map((t) => `\`note ${op} ${t}\``).join(', ')} sont faux${idx2 < 4 ? ` et \`note ${op} ${th[idx2]}\` est vrai` : ''}`} : la fonction renvoie ${ans}.`
), labels[idx2], 'Saisir le texte affiché, sans les guillemets.');
}
const isMin = Math.random() < 0.5;
const sg = isMin ? 1 : -1;
const debut = this.randInt(-3, 1);
const fin = debut + this.randInt(4, 6);
const sommet = this.randInt(debut + 1, fin - 1);
const hauteur = this.randInt(-6, 6);
const fx = (x) => sg * (x - sommet) * (x - sommet) + hauteur;
const coefB = -2 * sg * sommet;
const coefC = sg * sommet * sommet + hauteur;
const expr = `${sg < 0 ? '-' : ''}x * x${coefB ? ` ${coefB < 0 ? '-' : '+'} ${Math.abs(coefB)} * x` : ''}${coefC ? ` ${coefC < 0 ? '-' : '+'} ${Math.abs(coefC)}` : ''}`;
const xs = Array.from({ length: fin - debut + 1 }, (_, i) => debut + i);
const ys = xs.map(fx);
const r = fx(sommet);
const other = isMin ? Math.max(...ys) : Math.min(...ys);
const parAbs = Math.random() < 0.4;
const code = ['def f(x):', `    return ${expr}`, '', 'def mystere(a, b):', '    m = f(a)', ...(parAbs ? ['    xm = a'] : []), '    for x in range(a + 1, b + 1):', `        if f(x) ${isMin ? '<' : '>'} m:`, '            m = f(x)', ...(parAbs ? ['            xm = x'] : []), `    return ${parAbs ? 'xm' : 'm'}`, '', `print(mystere(${debut}, ${fin}))`];
const suiteM = (() => { let m = ys[0]; const t = [m]; ys.forEach((y) => { if (isMin ? y < m : y > m) { m = y; t.push(m); } }); return t.join(' → '); })();
const valeurs = xs.map((x, i) => `$f(${x}) = ${ys[i]}$`).join(' ; ');
return this.makeMcq(T, 4, 'Recherche d\'un extremum par balayage',
'Comprendre une fonction qui cherche un extremum par balayage',
`Qu'affiche le programme Python suivant ?${P(code)}`,
N(parAbs ? sommet : r),
parAbs ? [N(r), N(debut), N(fin), N(sommet + 1), N(sommet - 1)] : [N(other), N(ys[0]), N(ys[ys.length - 1]), N(sommet), N(r + 1)],
'`m` contient la meilleure valeur rencontrée jusqu\'ici : commence par calculer `f(x)` pour chaque entier `x` de `a` à `b`.',
`Au départ, \`m\` vaut $f(${debut}) = ${ys[0]}$ ; il est remplacé chaque fois qu'on rencontre une valeur ${isMin ? 'plus petite' : 'plus grande'}.${parAbs ? ' `xm` garde en mémoire l\'abscisse correspondante.' : ''}`,
`Les valeurs sont : ${valeurs}. Valeurs successives de \`m\` : ${suiteM}. ${parAbs ? `La fonction renvoie l'abscisse pour laquelle le ${isMin ? 'minimum' : 'maximum'} est atteint : ${N(sommet)}.` : `La fonction renvoie le ${isMin ? 'minimum' : 'maximum'} des valeurs de $f$ aux entiers de $${debut}$ à $${fin}$ : ${N(r)}.`}`
);
},
_x2S4expr() {
const a = this.randInt(2, 15); const b = this.randInt(2, 9); const c = this.randInt(2, 9);
const n = this.randInt(3, 8); const A = this.randInt(20, 99);
const q = Math.floor(A / b); const r = A % b;
const eu = (x, d) => `$${x} = ${d} \\times ${Math.floor(x / d)}${x % d ? ` + ${x % d}` : ''}$`;
const M = this.randChoice([
[`${a} + ${b} * ${c}`, a + b * c, `La multiplication est prioritaire : on calcule d'abord \`${b} * ${c}\`.`, `\`${b} * ${c}\` vaut ${b * c}, puis \`${a} + ${b * c}\` vaut ${a + b * c}.`],
[`(${a} + ${b}) * ${c}`, (a + b) * c, 'Les parenthèses sont calculées en premier.', `\`${a} + ${b}\` vaut ${a + b}, puis \`${a + b} * ${c}\` vaut ${(a + b) * c}.`],
[`${a} ** 2 - ${b}`, a * a - b, `\`**\` désigne la puissance et passe avant la soustraction : on calcule d'abord \`${a} ** 2\`.`, `\`${a} ** 2\` vaut ${a * a}, puis \`${a * a} - ${b}\` vaut ${a * a - b}.`],
[`2 ** ${n} + ${b}`, 2 ** n + b, `\`**\` désigne la puissance et passe avant l'addition : on calcule d'abord \`2 ** ${n}\`.`, `\`2 ** ${n}\` vaut ${2 ** n}, puis \`${2 ** n} + ${b}\` vaut ${2 ** n + b}.`],
[`${A} // ${b} + ${A} % ${b}`, q + r, `\`//\` donne le quotient de la division euclidienne et \`%\` son reste ; ils passent avant l'addition. Ici ${eu(A, b)}.`, `\`${A} // ${b}\` vaut ${q} et \`${A} % ${b}\` vaut ${r}, donc l'expression vaut ${q} + ${r} = ${q + r}.`],
[`${A} % ${b} * ${c}`, r * c, `\`%\` et \`*\` ont la même priorité : on calcule de gauche à droite, d'abord \`${A} % ${b}\`, reste de la division de ${A} par ${b}.`, `${eu(A, b)}, donc \`${A} % ${b}\` vaut ${r}, puis \`${r} * ${c}\` vaut ${r * c}.`],
[`${c} * ${A} // ${b}`, Math.floor((c * A) / b), `\`*\` et \`//\` ont la même priorité : on calcule de gauche à droite, d'abord \`${c} * ${A}\`.`, `\`${c} * ${A}\` vaut ${c * A}, puis ${eu(c * A, b)}, donc \`${c * A} // ${b}\` vaut ${Math.floor((c * A) / b)}.`]
]);
return this.makeExact('2S4', 1, 'Évaluer une expression Python',
'Connaître les opérateurs de Python et leurs priorités',
`Qu'affiche le programme Python suivant ?${this._2S4_py([`print(${M[0]})`])}`,
String(M[1]),
'En Python, `**` (puissance) passe avant `*`, `/`, `//` (quotient entier) et `%` (reste), qui passent avant `+` et `-` ; à priorité égale, on calcule de gauche à droite.',
M[2],
`${M[3]} Le programme affiche ${M[1]}.`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S4': { 1: ['_x2S4type', '_x2S4aff', '_x2S4err1', '_x2S4expr'], 2: ['_x2S4rng', '_x2S4cnd', '_x2S4acc', '_x2S4err2'], 3: ['_x2S4sl', '_x2S4upd', '_x2S4boucle', '_x2S4err3'], 4: ['_x2S4ret', '_x2S4bl', '_x2S4tar', '_x2S4err4'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2S4() {
const d = rnd(1, 9), n = rnd(4, 6), t = n * (n - 1) / 2, v = rnd(1, 3), suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i).join(' + ');
const [a, b, s] = [[0, n - 2, d + t - n + 1], [1, n, d + t + n], [0, n - 1, t]][v - 1], tours = v === 1 ? n - 1 : n;
return {
type: 'relations', sujet: 'valeurs d\'un range', intro: `Voici un programme.${python([`s = ${d}`, `for i in range(${n}):`, '    s = s + i', 'print(s)'])}${nom()} cherche ce qu'il affiche.`, fausse: v,
lignes: [{ t: `La boucle fait $${tours}$ tours.`, c: `${tours} = ${n}` }, { t: `i prend les valeurs entières de $${a}$ à $${b}$.`, c: `${b} = ${n - 1}` }, { t: `s vaut à la fin $${v === 3 ? '' : `${d} + `}${suite(a, b)} = ${s}$.`, c: `${s} = ${d + t}` }],
pourquoi: v === 3 ? `Avant la boucle, s vaut déjà $${d}$ : ce nombre s'ajoute à la somme des valeurs de i.` : `range(${n}) donne $${n}$ valeurs en partant de $0$ : de $0$ à $${n - 1}$.`,
correction: `s vaut à la fin $${d} + ${suite(0, n - 1)} = ${d + t}$.`,
demande: 'Quel nombre le programme affiche-t-il ?', reponse: d + t, cible: `${d}+${n}*(${n}-1)/2`,
indice: 'Écris la liste des valeurs de i, une par tour, et la valeur de s après chaque tour.', indice2: 'Quelle est la première valeur donnée par range ? Combien de valeurs donne-t-il ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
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
methode_2S4(tier) {
if (tier < 2 || tier > 3) return null;
const s = pick([100, 200, 500, 1000]), u = rnd(2, 9), k = pick([2, 3]);
return ordre({
code: true, sujet: `On veut afficher le premier entier $n$ pour lequel $${u} \\times ${k}^n$ dépasse $${s}$. Les lignes du programme Python sont mélangées ; dans la boucle, on met à jour $u$ avant $n$.`,
etapes: [`u, n = ${u}, 0`, `while u <= ${s}:`, `    u = ${k} * u`, '    n = n + 1', 'print(n)'],
indice: 'Les variables doivent avoir une valeur avant le premier test de la boucle.',
retenir: 'Dans une boucle `while`, on initialise, on teste, on met à jour ; l\'affichage du résultat n\'est pas décalé, car il se fait après la boucle.'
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const fleche = G.atelierFigures.fleche;
const T = G.atelierFigures.T;
const py = (...l) => programme(l, 'python'), mono = (s) => `\`${s}\``, range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const mult = (a, b, d) => Math.floor((b - 1) / d) - Math.floor((a - 1) / d);
const ecarts = (r, l) => { const vu = new Set([r]); return l.filter((x) => x && Number.isFinite(x[0]) && !vu.has(x[0]) && vu.add(x[0])).map(([a, m]) => ({ a: String(rep(Math.round(a * 1e6) / 1e6)), m })); };
const lire = (s) => ((s.match(/```python\n([\s\S]*?)```/) || [])[1] || '').trimEnd().split('\n');
const val = (e, v = {}) => {
const t = e.match(/\d+\.?\d*|\w+|\*\*|\/\/|[-+*/%()]/g) || []; let i = 0;
const atome = () => { const x = t[i++]; if (x === '(') { const y = somme(); i++; return y; } return x in v ? v[x] : Number(x); };
const puis = () => { const a = atome(); return t[i] === '**' ? (i++, a ** signe()) : a; };
const signe = () => (t[i] === '-' ? (i++, -signe()) : puis());
const produit = () => { let a = signe(); while (['*', '/', '//', '%'].includes(t[i])) { const o = t[i++], b = signe(); a = o === '*' ? a * b : o === '/' ? a / b : o === '//' ? Math.floor(a / b) : a - b * Math.floor(a / b); } return a; };
const somme = () => { let a = produit(); while (t[i] === '+' || t[i] === '-') a = t[i++] === '+' ? a + produit() : a - produit(); return a; };
return somme();
};
const vrai = (c, v) => c.split(' or ').some((x) => x.split(' and ').every((y) => { const [, a, o, b] = y.match(/^(.*?) ([<>=!]=?) (.*)$/), p = val(a, v), q = val(b, v); return { '<': p < q, '<=': p <= q, '>': p > q, '>=': p >= q, '==': p === q, '!=': p !== q }[o]; }));
const bornes = (l) => { const n = l.match(/range\((.*?)\):/)[1].split(', ').map(Number), [a, b, p] = n.length > 1 ? [n[0], n[1], n[2] || 1] : [0, n[0], 1]; return { a, b, p, L: Array.from({ length: Math.max(0, Math.ceil((b - a) / p)) }, (_, i) => a + p * i) }; };
const code = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="700" fill="${C.encre}">${s.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text>`;
const boite = (x, y, w, l) => rect(x - w / 2, y, w, 14 + 20 * l.length, { fond: C.bleu, f: 0.12, c: C.bleu, w: 1.5 }) + l.map((s, i) => code(x, y + 22 + 20 * i, s)).join('');
const organigramme = (debut, test, oui, non, fin) => fig(`Organigramme. Départ : ${debut}. Test : ${test.replace('<', 'plus petit que').replace('>=', 'supérieur ou égal à').replace('%', 'modulo').replace('==', 'égal à')}. Si le test est vrai : ${oui}. Si le test est faux : ${non}. Ensuite, dans les deux cas : ${fin.join(', puis ')}.`,
boite(150, 0, 100, [debut]) + fleche([150, 34], [150, 58]) + polygone([[70, 94], [150, 60], [230, 94], [150, 128]], { fond: C.orange, f: 0.12, c: C.orange, w: 1.5 }) + code(150, 99, test)
+ ligne([[70, 94], [56, 94]]) + fleche([56, 94], [56, 146]) + ligne([[230, 94], [244, 94]]) + fleche([244, 94], [244, 146]) + T(38, 88, 'vrai', { c: C.vert }) + T(262, 88, 'faux', { c: C.rouge })
+ boite(56, 148, 112, [oui]) + boite(244, 148, 112, [non]) + ligne([[56, 182], [56, 229]]) + fleche([56, 229], [92, 229]) + ligne([[244, 182], [244, 229]]) + fleche([244, 229], [208, 229]) + boite(150, 202, 114, fin));
const FORMULES = [
() => { const a = rnd(3, 7), p = pick([2, 3]), d = rnd(5, 18); return ['Un taxi demande `a` euros au départ, puis `p` euros par kilomètre. Le trajet mesure `d` kilomètres. On veut ranger dans `prix` le prix du trajet, en euros.', 'prix = a + p * d', { a, p, d }, a + p * d,
[['prix = (a + p) * d', (a + p) * d, 'Avec ces parenthèses, la somme demandée au départ serait payée à chaque kilomètre.'], ['prix = a * d + p', a * d + p, 'Regarde quel nombre est payé à chaque kilomètre, et lequel n\'est payé qu\'une fois.'], ['prix = a + p + d', a + p + d, 'Des euros par kilomètre et des kilomètres ne s\'additionnent pas.']],
'Le trajet coûte `p * d`, auquel on ajoute une seule fois `a`.']; },
() => { const l = rnd(3, 9), L = l + rnd(2, 8); return ['Un terrain rectangulaire a pour longueur `L` et pour largeur `l`, en mètres. On veut ranger dans `p` son périmètre, en mètres.', 'p = 2 * (L + l)', { L, l }, 2 * (L + l),
[['p = 2 * L + l', 2 * L + l, 'Sans parenthèses, une seule des deux dimensions est doublée.'], ['p = L * l', L * l, 'Ce produit donne l\'aire du terrain. On veut la longueur de son contour.'], ['p = L + l', L + l, 'Suis le contour du terrain : combien de côtés faut-il compter ?']],
'Le contour est formé de deux longueurs et de deux largeurs.']; },
() => { const [a, b, c] = cherche(() => [rnd(6, 19), rnd(6, 19), rnd(6, 19)], ([x, y, z]) => (x + y + z) % 3 === 0 && x !== y && y !== z && (x + y + z) % 2 === 0); return ['Une élève a eu les notes `a`, `b` et `c`. On veut ranger dans `m` leur moyenne.', 'm = (a + b + c) / 3', { a, b, c }, (a + b + c) / 3,
[['m = a + b + c / 3', a + b + c / 3, 'La division est calculée avant les additions : ici, seule la dernière note est divisée.'], ['m = (a + b + c) / 2', (a + b + c) / 2, 'Compte les notes : c\'est par ce nombre qu\'on divise leur somme.'], ['m = (a + b + c) * 3', 3 * (a + b + c), 'Une moyenne est comprise entre la plus petite et la plus grande note. Ce résultat est bien plus grand.']],
'On calcule la somme des trois notes, entre parenthèses, puis on divise par $3$.']; },
() => { const p = rnd(2, 4), n = rnd(2, 4); return ['On achète `n` cahiers à `p` euros l\'un et on paie avec un billet de $20$ €. On veut ranger dans `r` la monnaie rendue, en euros.', 'r = 20 - n * p', { n, p }, 20 - n * p,
[['r = (20 - n) * p', (20 - n) * p, 'Un nombre de cahiers ne se retire pas d\'un nombre d\'euros. Calcule d\'abord le prix des cahiers.'], ['r = 20 - n + p', 20 - n + p, 'Pour trouver le prix des cahiers, on multiplie leur nombre par le prix d\'un cahier.'], ['r = n * p - 20', n * p - 20, 'La monnaie rendue serait négative. De quel nombre part-on ?']],
'Les cahiers coûtent `n * p` euros, qu\'on retire de $20$.']; },
() => { const b = 2 * rnd(2, 6), h = rnd(3, 9, [b, b / 2]); return ['Un triangle a une base de longueur `b` et une hauteur `h` associée à cette base, en centimètres. On veut ranger dans `s` son aire, en cm².', 's = b * h / 2', { b, h }, b * h / 2,
[['s = b * h', b * h, 'C\'est l\'aire d\'un rectangle de côtés `b` et `h`. Le triangle n\'en occupe qu\'une partie.'], ['s = (b + h) / 2', (b + h) / 2, 'Une aire se calcule avec un produit de deux longueurs, et non avec leur somme.'], ['s = 2 * b * h', 2 * b * h, 'Cette aire dépasse celle du rectangle de côtés `b` et `h`, qui contient le triangle.']],
'L\'aire d\'un triangle est la moitié du produit de la base par la hauteur.']; },
() => { const h = rnd(2, 5), m = 5 * rnd(2, 11); return ['Un film dure `h` heures et `m` minutes. On veut ranger dans `t` sa durée, en minutes.', 't = 60 * h + m', { h, m }, 60 * h + m,
[['t = h + 60 * m', h + 60 * m, 'Lequel des deux nombres est donné en heures ? C\'est lui qu\'il faut convertir.'], ['t = 60 * (h + m)', 60 * (h + m), 'Avec ces parenthèses, les minutes seraient converties elles aussi.'], ['t = h * m', h * m, 'Une heure contient toujours $60$ minutes : ce nombre doit apparaître dans la formule.']],
'Les `h` heures font `60 * h` minutes, auxquelles on ajoute `m`.']; },
() => { const c = pick([6, 8, 12]), q = rnd(3, 8, [c]), n = c * q + rnd(1, c - 1); return [`On range \`n\` œufs dans des boîtes de $${c}$. On veut ranger dans \`b\` le nombre de boîtes **pleines**.`, `b = n // ${c}`, { n }, q,
[[`b = n % ${c}`, n % c, '`%` donne le reste : c\'est le nombre d\'œufs qui n\'entrent pas dans une boîte pleine.'], [`b = n / ${c}`, n / c, 'Avec `/`, on obtient un nombre à virgule. Un nombre de boîtes pleines est entier.'], [`b = ${c} // n`, 0, 'Les deux nombres sont dans le mauvais ordre : c\'est le nombre d\'œufs qu\'on partage.']],
'Le nombre de boîtes pleines est le quotient entier : on écrit `//`.']; },
() => { const c = pick([5, 7, 9]), r = rnd(1, c - 1), q = cherche(() => rnd(3, 9), (x) => x !== r), n = c * q + r; return [`On distribue \`n\` cartes à $${c}$ joueurs. Chacun en reçoit autant que possible, et tous en ont le même nombre. On veut ranger dans \`r\` le nombre de cartes qui restent.`, `r = n % ${c}`, { n }, r,
[[`r = n // ${c}`, q, '`//` donne le quotient : c\'est le nombre de cartes reçues par chaque joueur.'], [`r = n / ${c}`, n / c, 'Avec `/`, on obtient un nombre à virgule. Un nombre de cartes est entier.'], [`r = ${c} % n`, c, 'Les deux nombres sont dans le mauvais ordre : ce sont les cartes qu\'on partage.']],
'Les cartes qui restent forment le reste de la division : on écrit `%`.']; },
() => { const a = pick([2, 4, 5, 6, 7]); return ['Un cube a des arêtes de longueur `a`, en centimètres. On veut ranger dans `v` son volume, en cm³.', 'v = a ** 3', { a }, a ** 3,
[['v = 3 * a', 3 * a, 'Trois fois `a`, ce n\'est pas `a` au cube. La puissance s\'écrit avec deux étoiles.'], ['v = a ** 2', a * a, 'C\'est l\'aire d\'une face du cube. Combien de dimensions faut-il multiplier ?'], ['v = 3 ** a', 3 ** a, 'Tu as échangé les deux nombres : l\'exposant est écrit après les deux étoiles.']],
'Le volume est `a` au cube : la puissance s\'écrit `**`.']; },
() => { const t = pick([2, 3, 4]), v = 5 * rnd(10, 18), d = v * t; return [`${pick(['Un train régional', 'Une voiture', 'Un autocar'])} parcourt \`d\` kilomètres en \`t\` heures. On veut ranger dans \`v\` sa vitesse moyenne, en km/h.`, 'v = d / t', { d, t }, v,
[['v = t / d', t / d, 'Des km/h, ce sont des kilomètres divisés par des heures. Vérifie l\'ordre.'], ['v = d * t', d * t, 'En une heure, on parcourt moins de kilomètres qu\'en plusieurs heures. Ce produit est trop grand.'], ['v = d - t', d - t, 'Des kilomètres et des heures ne se soustraient pas.']],
'La vitesse moyenne est la distance divisée par la durée.']; }
];
const vf = (b) => (b ? 'True' : 'False');
const FAUSSES = [
() => { const K = pick([4, 6, 12, 18]), p = rnd(3, 9); return [`La fonction \`prix(age)\` doit renvoyer $0$ avant $${K}$ ans, et $${p}$ à partir de $${K}$ ans.`, ['def prix(age):', `    if age <= ${K}:`, '        return 0', '    else:', `        return ${p}`], (x) => `prix(${x})`,
K, [K - 1, K + 1, K + rnd(5, 20), K - rnd(2, 3)], (x) => (x < K ? 0 : p), (x) => (x <= K ? 0 : p), `Le test \`age <= ${K}\` accepte aussi l'âge limite. Il fallait écrire \`age < ${K}\`.`]; },
() => { const [a, b, c] = [rnd(5, 8), rnd(1, 4), rnd(10, 15)]; return ['La fonction `maxi(a, b, c)` doit renvoyer le plus grand des trois nombres.', ['def maxi(a, b, c):', '    if a > b:', '        return a', '    elif b > c:', '        return b', '    else:', '        return c'], (x) => `maxi(${x.join(', ')})`,
[a, b, c], [[c, a, b], [c, b, a], [b, c, a], [a, c, b], [b, a, c]], (x) => Math.max(...x), ([x, y, z]) => (x > y ? x : y > z ? y : z), 'Quand `a > b`, la fonction renvoie `a` sans l\'avoir comparé à `c`.']; },
() => { const bas = pick([true, false]); return ['La fonction `test(n)` doit renvoyer `True` si l\'entier positif `n` s\'écrit avec exactement deux chiffres, et `False` sinon.', ['def test(n):', bas ? '    return n > 10 and n < 100' : '    return n >= 10 and n <= 100'], (x) => `test(${x})`,
bas ? 10 : 100, [rnd(2, 8), 9, rnd(11, 30), 99, 101, bas ? 100 : 10, rnd(120, 400)], (x) => vf(x > 9 && x < 100), (x) => vf(bas ? x > 10 && x < 100 : x > 9 && x < 101), bas ? 'Le premier test, `n > 10`, est faux pour $n = 10$, qui a pourtant deux chiffres.' : 'Le second test, `n <= 100`, est vrai pour $n = 100$, qui a trois chiffres.']; },
() => ['Une année est bissextile si elle est multiple de $4$ sans être multiple de $100$, ou si elle est multiple de $400$. La fonction `biss(n)` doit renvoyer `True` si l\'année `n` est bissextile, et `False` sinon.', ['def biss(n):', '    return n % 4 == 0'], (x) => `biss(${x})`,
pick([1700, 1800, 1900, 2100, 2200, 2300]), [2000, 2400, 4 * rnd(481, 499), 4 * rnd(501, 520), 4 * rnd(481, 520) + rnd(1, 3)], (x) => vf((x % 4 === 0 && x % 100 !== 0) || x % 400 === 0), (x) => vf(x % 4 === 0), 'Une année multiple de $100$ est toujours multiple de $4$, mais elle n\'est bissextile que si elle est multiple de $400$. La fonction ne le teste pas.'],
() => { const k = rnd(2, 9); return ['La fonction `test(n)` doit renvoyer `True` si `n` est un multiple de $6$, et `False` sinon.', ['def test(n):', '    a = n % 2 == 0', '    b = n % 3 == 0', '    return a or b'], (x) => `test(${x})`,
6 * k + pick([2, 3, 4]), [6 * rnd(2, 5), 6 * rnd(6, 9), 6 * rnd(2, 9) + 1, 6 * rnd(2, 9) + 5], (x) => vf(x % 6 === 0), (x) => vf(x % 2 === 0 || x % 3 === 0), 'Un multiple de $6$ est multiple de $2$ **et** de $3$. Avec `or`, un seul des deux tests suffit.']; },
() => { const [a, b, c] = [rnd(-6, -1), rnd(1, 4), rnd(5, 12)], P = [[a, b], [a, c], [b, c]], x = pick(P); return ['La fonction `dist(a, b)` doit renvoyer la distance entre les nombres `a` et `b` sur une droite graduée.', ['def dist(a, b):', '    return a - b'], (y) => `dist(${y.join(', ')})`,
x, [...P.map(([u, v]) => [v, u]), [b, b]], ([u, v]) => Math.abs(u - v), ([u, v]) => u - v, 'Une distance n\'est jamais négative. Quand `a` est plus petit que `b`, la fonction renvoie un nombre négatif.']; }
];
const ALGOS = [
() => {
const a = rnd(2, 5), b = a + rnd(4, 7), [m, p] = pick([['i', 'i'], ['i²', 'i ** 2'], ['2 × i', '2 * i'], ['3 × i', '3 * i']]), f = (x, y) => `for i in range(${x}, ${y}):`, g = (x, y) => `Pour i allant de ${x} à ${y} :`;
return { l: [['s ← 0', 's = 0'], [g(a, b), f(a, b + 1)], [`    s ← s + ${m}`, `    s = s + ${p}`], ['Afficher s', 'print(s)']], k: 1,
py: [[f(a, b), 'Quelle est la dernière valeur prise par `i` avec ce `range` ? La borne de droite est exclue.'], [f(a - 1, b), 'Avec ce `range`, quelle est la première valeur de `i` ? Et la dernière ?'], [f(a + 1, b + 1), 'Avec ce `range`, `i` ne commence pas à la bonne valeur.'], [f(a, b + 2), 'Écris la dernière valeur prise par `i` avec ce `range`.']],
nl: [[g(a, b + 1), 'Tu as recopié les deux nombres écrits dans `range`. La borne de droite est exclue.'], [g(a + 1, b + 1), 'Quelle est la première valeur donnée par ce `range` ? Et la dernière ?'], [g(a, b - 1), 'Écris toutes les valeurs prises par `i` : la dernière est à revoir.'], [g(0, b), '`range` commence au premier nombre écrit, s\'il y en a deux.']],
ok: `\`range(${a}, ${b + 1})\` donne les entiers de $${a}$ à $${b}$ : la borne de droite est exclue.` };
},
() => {
const u = rnd(2, 9), m = pick([2, 3]), S = u * m ** rnd(3, 4), i = rnd(0, 3), N = ['<', '≤', '>', '≥'], O = ['<', '<=', '>', '>='], bas = i > 1, d = bas ? u + 7 * rnd(3, 6, [u, u - 1]) : u, s = bas ? u : S, f = (o) => `while u ${o} ${s}:`, g = (o) => `Tant que u ${o} ${s} :`, E = 'L\'égalité est-elle acceptée ? Compare les deux signes.', V = 'Le sens de l\'inégalité a changé.';
return { l: [[`u ← ${d}`, `u = ${d}`], ['n ← 0', 'n = 0'], [g(N[i]), f(O[i])], [bas ? '    u ← u − 7' : `    u ← ${m} × u`, bas ? '    u = u - 7' : `    u = ${m} * u`], ['    n ← n + 1', '    n = n + 1'], ['Afficher n', 'print(n)']], k: 2,
py: [[f(O[i ^ 1]), E], [f(O[3 - i]), V], [`if u ${O[i]} ${s}:`, '`if` fait un seul test : les lignes décalées ne seraient pas répétées.'], [`while u == ${s}:`, 'Cette condition teste une égalité. L\'algorithme compare avec une inégalité.']],
nl: [[g(N[i ^ 1]), E], [g(N[3 - i]), V], [`Si u ${N[i]} ${s}, alors :`, '« Si » ne fait qu\'un seul test. `while` répète les lignes décalées.'], [`Répéter ${s} fois :`, 'Ce nombre n\'est pas un nombre de tours : `u` lui est comparé.']],
ok: `« Tant que » se traduit par \`while\`, avec la même condition : le signe ${N[i]} s'écrit \`${O[i]}\`.` };
},
() => {
const d = rnd(3, 7), n = cherche(() => d * rnd(4, 7) + rnd(0, d - 1), (x) => ![d - 1, mult(1, d + 1, d), range(d).filter((i) => d % i === 0).length].includes(mult(1, x + 1, d)));
return { l: [['c ← 0', 'c = 0'], [`Pour i allant de 1 à ${n} :`, `for i in range(1, ${n + 1}):`], [`    Si i est multiple de ${d}, alors :`, `    if i % ${d} == 0:`], ['        c ← c + 1', '        c = c + 1'], ['Afficher c', 'print(c)']], k: 2,
py: [[`if i // ${d} == 0:`, '`//` donne le quotient. Pour savoir si un nombre est multiple d\'un autre, on regarde le reste.'], [`if ${d} % i == 0:`, 'Les nombres sont dans le mauvais ordre : ce test cherche les diviseurs, et non les multiples.'], [`if i == ${d}:`, 'Un nombre a beaucoup de multiples. Ce test n\'en accepte qu\'un seul.'], [`if i % ${d} != 0:`, '`!=` signifie « différent de ». Quand un nombre est multiple d\'un autre, que vaut le reste ?']],
nl: [[`Si i est diviseur de ${d}, alors :`, 'Le test divise `i` par ce nombre, et non l\'inverse.'], [`Si i est égal à ${d}, alors :`, 'Ce n\'est pas `i` qu\'on compare, mais le reste d\'une division.'], [`Si i n'est pas multiple de ${d}, alors :`, 'Un reste nul signifie que la division tombe juste.'], [`Si i est plus petit que ${d}, alors :`, '`%` donne le reste de la division, et non le quotient.']],
ok: `Un entier est multiple de $${d}$ quand le reste de sa division par $${d}$ est nul : \`i % ${d} == 0\`.` };
}
];
const PREMIERS_TROUVES = [
() => { const n = pick([15, 21, 25, 27, 33, 35, 39, 49, 55, 65, 77, 85, 91, 119, 121, 143]), d = [2, 3, 5, 7, 11].find((x) => n % x === 0); return { p: ['def f(n):', '    for k in range(2, n + 1):', '        if n % k == 0:', '            return k', `print(f(${n}))`], r: d, s: `On cherche le premier entier \`k\`, à partir de $2$, qui divise $${n}$. Aucun entier de $2$ à $${d - 1}$ ne convient${d === 3 ? ' (il n\'y a que $2$)' : ''}, et $${n} = ${d} \\times ${n / d}$.`, c: 'le plus petit diviseur de `n` autre que $1$',
f: [[n, 'C\'est la dernière valeur de `k`. La fonction s\'arrête bien avant : dès le premier `return`.'], [n / d, 'Ce nombre divise aussi `n`, mais la boucle a rencontré un autre diviseur avant lui.'], [2, 'C\'est la première valeur de `k`. Le test est-il vrai pour elle ?'], [1, 'La boucle ne commence pas à cette valeur : lis les bornes de `range`.']] }; },
() => { const d = rnd(6, 13), a = cherche(() => rnd(20, 90), (x) => x % d > 1), r = a + d - a % d; return { p: ['def f(a, d):', '    for k in range(a, a + d):', '        if k % d == 0:', '            return k', `print(f(${a}, ${d}))`], r, s: `On cherche le premier multiple de $${d}$ à partir de $${a}$. On a $${r - d} < ${a}$ et $${r} = ${d} \\times ${r / d}$ : c'est $${r}$.`, c: 'le premier multiple de `d` à partir de `a`',
f: [[a, 'C\'est la première valeur de `k`. Le test est-il vrai pour elle ?'], [r - d, 'C\'est un multiple de `d`, mais la boucle commence après lui.'], [a + d - 1, 'C\'est la dernière valeur de `k`. La fonction s\'arrête avant : dès le premier `return`.'], [r / d, 'C\'est le quotient. La fonction renvoie `k` lui-même.']] }; },
() => { const r = rnd(5, 14), s = rnd((r - 1) ** 2, r * r - 1), e = s === (r - 1) ** 2; return { p: ['def f(s):', '    for k in range(1, s + 2):', '        if k ** 2 > s:', '            return k', `print(f(${s}))`], r, s: `On cherche le premier entier dont le carré dépasse $${s}$. On a $${r - 1}^2 = ${(r - 1) ** 2}$, ${e ? 'qui ne dépasse pas ce nombre' : 'trop petit'}, et $${r}^2 = ${r * r}$.`, c: 'le premier entier dont le carré dépasse `s`',
f: [[r - 1, e ? 'Le carré de ce nombre est égal à `s`. Le test demande qu\'il le dépasse strictement.' : 'Calcule le carré de ce nombre : il ne dépasse pas encore `s`.'], [r * r, 'C\'est le carré du nombre cherché. La fonction renvoie `k`, et non `k ** 2`.'], [Math.floor(s / 2) + 1, '`k ** 2` est le carré de `k`, et non son double.'], [s + 1, 'C\'est la dernière valeur de `k`. La fonction s\'arrête avant : dès le premier `return`.']] }; }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2S4(q, o) {
const P = lire(q.statement), t = P.join('\n'), bon = String(q.answer).replace(/\$/g, ''), r = Number(bon.replace(/[\s`]/g, '').replace(/\{,\}|,/, '.')), N = (s) => (s.match(/\d+/g) || []).map(Number);
const E = (...l) => ecarts(r, l), choix = (q.options || []).filter((x) => x !== q.answer), pris = new Set();
const M = (...l) => l.map(([re, m]) => ({ a: choix.filter((x) => !pris.has(x) && re.test(x) && pris.add(x)), m })).filter((x) => x.a.length);
const couple = (x, y, m) => ({ a: [`(${x};${y})`, `« ${x} ${y} »`], m }), faux = (l) => l.filter((x) => !x.a.includes(q.answer)), v0 = {}, dans = (l) => l.trim().split(' = ');
const tours = (fin) => { const v = {}, S = []; let n = 0; const i = P.findIndex((l) => /^while/.test(l)); P.slice(0, i).forEach((l) => { const [x, e] = dans(l); v[x] = val(e, v); }); S.push({ ...v }); while (vrai(P[i].slice(6, -1), v) && n++ < 500) { P.slice(i + 1, fin).forEach((l) => { const [x, e] = dans(l); v[x] = val(e, v); }); S.push({ ...v }); } return S; };
const TABLEAU = 'Refais un tableau, avec une ligne par tour. La condition est testée avant chaque tour.', EXCLU = 'La borne de droite de `range` est exclue.';
const l = (() => { switch (q.title) {
case 'Évaluer une expression Python': {
const e = t.slice(6, -1), n = N(e), [a, b, c] = n;
if (/^\(/.test(e)) return E([a + b * c, 'Les parenthèses sont calculées en premier : commence par la somme.'], [a + b + c, 'Relis les signes : `*` est une multiplication.']);
if (/ \*\* 2 - /.test(e)) return E([2 * a - c, '`**` est la puissance : élever au carré, ce n\'est pas multiplier par $2$.'], [(a - c) ** 2, 'La puissance est calculée avant la soustraction.'], [a * a, 'La puissance est calculée. Il reste une soustraction.']);
if (/^2 \*\*/.test(e)) return E([2 * b + c, '`**` est la puissance, et non la multiplication : $2$ est multiplié plusieurs fois par lui-même.'], [2 ** (b + c), 'La puissance est calculée avant l\'addition.'], [b * b + c, 'Dans une puissance, l\'exposant est le nombre écrit après `**`.'], [2 ** b, 'La puissance est calculée. Il reste une addition.']);
if (/\/\/.*%/.test(e)) return E([Math.floor(a / b), 'C\'est le quotient. L\'expression lui ajoute aussi le reste, donné par `%`.'], [a % b, 'C\'est le reste. L\'expression lui ajoute aussi le quotient, donné par `//`.'], [a / b + (a % b), '`//` donne le quotient entier, sans virgule.']);
if (/%/.test(e)) return E([a % (b * c), '`%` et `*` ont la même priorité : on calcule de gauche à droite.'], [Math.floor(a / b) * c, '`%` donne le reste de la division, et non le quotient.'], [a % b, 'C\'est le reste. Il faut encore le multiplier.']);
if (/\/\//.test(e)) return E([a * Math.floor(b / c), '`*` et `//` ont la même priorité : on calcule de gauche à droite, donc la multiplication d\'abord.'], [a * b, 'La multiplication est faite. Il reste à calculer le quotient entier.'], [a * b / c, '`//` donne le quotient entier : on garde seulement la partie entière.']);
return E([(a + b) * c, 'Tu as calculé de gauche à droite. La multiplication est prioritaire sur l\'addition.'], [a + b + c, 'Relis les signes : `*` est une multiplication.'], [b * c, 'La multiplication est faite. Il reste une addition.']);
}
case 'Écrire une affectation':
return M([/==/, '`==` compare deux valeurs, sans rien ranger. Pour changer une variable, on écrit un seul signe `=`.'], [/^`[^=]+`$/, 'Ce calcul est fait, puis oublié : son résultat n\'est rangé dans aucune variable.'], [/^`[^=]*[+*/][^=]*=/, 'La variable qui reçoit la valeur s\'écrit à gauche du signe `=`.'], [/^`n = 1`$/, 'Cette ligne remplace le compteur, quelle que soit sa valeur. Il faut partir de son ancienne valeur.'],
[/x \* 2/, 'Cette ligne multiplie par $2$. Le carré d\'un nombre est ce nombre multiplié par lui-même.'], [/a \+ b \/ 2/, 'La division est calculée avant l\'addition : seul `b` serait divisé.'], [/a \/ b/, '`/` donne un résultat à virgule. On demande ici un nombre entier.'], [/[qr] = a % b/, '`%` donne le reste de la division, et non le quotient.'], [/[qr] = a \/\/ b/, '`//` donne le quotient de la division, et non le reste.'],
[/prix \+ 0/, 'Un pourcentage du prix, ce n\'est pas un nombre fixe d\'euros : il dépend du prix.'], [/= 0\.\d+ \* prix/, 'Tu calcules seulement l\'augmentation. Le nouveau prix contient aussi l\'ancien.']);
case 'Échanger deux variables': {
const [x, y] = N(t);
return (/c = a/.test(t) || /a, b = b, a/.test(t) ? [couple(x, y, /c/.test(t) ? 'Ce sont les valeurs de départ. Suis chaque ligne : les deux variables changent.' : 'Ce sont les valeurs de départ. La troisième ligne change les deux variables en même temps.'), couple(y, y, /c = a/.test(t) ? 'La variable `c` a gardé l\'ancienne valeur de `a` : elle n\'est pas perdue.' : 'Python lit les deux valeurs de droite **avant** de les ranger : aucune n\'est perdue.'), couple(x, x, 'Suis chaque ligne : `a` change en premier.')]
: [couple(y, x, 'Tu penses à un échange. Que contient `a` au moment où la dernière affectation la lit ?'), couple(x, y, 'Ce sont les valeurs de départ. Suis chaque ligne.'), couple(x, x, 'Dans `a = b`, c\'est `a`, écrite à gauche, qui reçoit la valeur de `b`.')]);
}
case 'Corriger une erreur':
return M([/par `if .*[^:]`$/, 'La ligne d\'un test se termine toujours par deux-points.'], [/===/, 'Ce signe n\'existe pas en Python. Une comparaison s\'écrit avec deux signes `=`.'], [/!=/, '`!=` signifie « différent de » : le programme testerait le contraire.'], [/then/, 'Le mot `then` n\'existe pas en Python : les deux-points jouent ce rôle.'], [/if: /, 'Les deux-points se placent à la fin de la ligne, après la condition.'],
[/par `x = "/, 'Avec des guillemets, c\'est un texte : on ne peut pas calculer son double.'], [/par `x = \d+;/, 'Le point-virgule sépare deux instructions. Comment écrit-on un nombre à virgule en Python ?'], [/par `[^`]*==/, '`==` compare deux valeurs. Pour donner une valeur à une variable, on écrit un seul signe `=`.'], [/par `s = \d+`/, 'L\'ancienne valeur de `s` serait perdue : il faut partir d\'elle.'],
[/par `age = "/, 'Avec des guillemets, l\'âge reste un texte : Python refuse encore de lui ajouter $1$.'], [/"1"/, 'Python mettrait deux textes bout à bout, au lieu de faire une addition.']);
case 'Instruction conditionnelle': {
const x = N(P[0])[0], c = P[1].slice(3, -1), [f1, f2] = [P[2], P[4]].map((l) => val(dans(l)[1], { x })), ok = vrai(c, { x });
return E([ok ? f2 : f1, 'Tu as exécuté l\'autre bloc. Remplace `x` par sa valeur dans le test, puis relis-le.'], [x, 'C\'est la valeur de `x`. Le programme affiche `y`.']);
}
case 'Suite d\'affectations': case 'Suivre des affectations': {
if (/print\(a, b\)/.test(t)) return M([/10 3/, 'À la dernière affectation, `a` a déjà changé : utilise sa nouvelle valeur.'], [/5 2/, 'Ce sont les valeurs de départ. Suis les deux affectations suivantes.'], [/10 2/, '`a` est juste. La quatrième ligne change aussi `b`.']);
const x = t.slice(-2, -1), S = [];
P.slice(0, -1).forEach((l) => { const [w, e] = dans(l); v0[w] = val(e, v0); S.push({ ...v0 }); });
const d = S[1], z = { ...d }, y = x === 'a' ? 'b' : 'a';
P.slice(2, -1).forEach((l) => { const [w, e] = dans(l); z[w] = val(e, d); });
return E([v0[y], `C'est la valeur finale de \`${y}\`. Le programme affiche \`${x}\`.`], [z[x], 'Tu as calculé avec les valeurs de départ. Chaque ligne utilise les valeurs laissées par la ligne précédente.'], [S[S.length - 2][x], 'Il reste une ligne à exécuter avant d\'arriver à l\'affichage.'], [d[x], `C'est la valeur de départ de \`${x}\`. Elle change ensuite.`]);
}
case 'Quotient et reste en Python': {
const [a, b] = N(t), u = Math.floor(a / b), w = a % b;
return faux([couple(w, u, '`//` donne le quotient et `%` le reste : regarde l\'ordre dans `print`.'), couple(u + 1, w, `Vérifie ce quotient : $${u + 1} \\times ${b} = ${(u + 1) * b}$ dépasse $${a}$.`), w && { a: [`(${rep(Math.round(a / b * 1e6) / 1e6)};${w})`, ...choix.filter((x) => /\d\.\d/.test(x))], m: '`//` donne le quotient **entier**. C\'est `/` qui donne un nombre à virgule.' }, couple(u, b - w, 'Le quotient est juste. Le reste est ce qui reste après avoir retiré les multiples, et non ce qui manque.')].filter((x) => x));
}
case 'Division décimale en Python': {
const [a, b] = N(t), u = Math.floor(a / b);
return E([u, '`//` donnerait ce quotient entier. Ici, `/` donne le résultat complet, avec sa partie décimale.'], [a % b, 'C\'est le reste de la division, donné par `%`. `/` calcule un quotient.'], [u + (a % b) / 10, 'Tu as écrit le reste après la virgule. Il faut continuer la division.'], [u + b / 10, 'Le diviseur ne s\'écrit pas après la virgule : pose la division jusqu\'au bout.']);
}
case 'Déterminer un type': case 'Choisir un type': {
const l = P[0];
return M([/^`str`$/, l ? 'Un texte s\'écrit entre guillemets. Y en a-t-il autour de cette valeur ?' : 'Un texte sert à garder des mots. Demande-toi si on veut calculer avec cette donnée, ou répondre par vrai ou faux.'], [/^`bool`$/, l ? 'Un booléen vaut `True` ou `False`. Est-ce le cas ici ?' : 'Un booléen ne prend que deux valeurs, `True` ou `False`. Est-ce suffisant pour cette donnée ?'],
[/^`int`$/, /"/.test(l) ? 'Regarde les guillemets : la valeur est un texte, même s\'il est formé de chiffres.' : /\//.test(l) ? 'L\'opérateur `/` ne donne jamais un `int`, même quand la division tombe juste.' : l ? 'Un `int` est un nombre entier, écrit sans point. Relis la valeur rangée dans `x`.' : 'Un `int` est un nombre entier. Cette donnée est-elle toujours un nombre entier ?'],
[/^`float`$/, /\/\/|%|\*\*/.test(l) ? 'Entre deux entiers, cet opérateur donne un résultat entier. Seul `/` donne toujours un `float`.' : l ? 'Un `float` s\'écrit avec un point. En vois-tu un dans la valeur rangée ?' : 'Un `float` est un nombre à virgule. Cette donnée peut-elle avoir une partie décimale ?']);
}
case 'Écrire une condition':
return M([/ or .*!=/, 'Un seul des deux restes non nul suffirait : ce test accepte presque tous les nombres.'], [/ and .*!=/, 'Un reste non nul signifie que le nombre n\'est **pas** un multiple.'], [/ and /, 'Avec `and`, les deux conditions doivent être vraies en même temps. Est-ce ce que dit l\'énoncé ?'], [/ or /, 'Avec `or`, une seule condition vraie suffit. Est-ce ce que dit l\'énoncé ?'],
[/\/\//, '`//` donne le quotient. C\'est le reste, donné par `%`, qui renseigne sur les multiples.'], [/i \/ /, 'Ce quotient n\'est jamais nul pour les nombres de la boucle : rien ne serait retenu.'], [/^`i [!=]= \d+`$/, 'Ce test compare `i` à un seul nombre. Il ne parle ni de multiple, ni de parité.'], [/% \d+ == 1/, 'Un reste égal à $1$ : quels sont les premiers nombres retenus par ce test ?'], [/% \d+ == 0/, 'Un reste nul : quels sont les premiers nombres retenus par ce test ?'], [/% \d+ != 0/, 'Un reste non nul : quels sont les premiers nombres retenus par ce test ?']);
case 'Compter avec une boucle': {
const { b, L } = bornes(P[1]), c = P[2].trim().slice(3, -1), n = (f) => L.filter((i) => vrai(f, { i })).length, B = [...L, b].filter((i) => vrai(c, { i })).length, [x, y] = c.split(/ and | or /);
return E([B, `Tu as compté aussi $${b}$. ${EXCLU}`], y && / or /.test(c) && [n(x) + n(y), 'Certains nombres vérifient les deux conditions : tu les as comptés deux fois.'], y && / or /.test(c) && [n(`${x} and ${y}`), 'Avec `or`, une seule des deux conditions suffit.'], y && [n(x), 'Tu n\'as utilisé que la première condition.'], y && [n(y), 'Tu n\'as utilisé que la seconde condition.'], !y && [L.length - r, 'Tu as compté les nombres qui ne vérifient pas la condition.'], [L.length, 'C\'est le nombre de tours. Le compteur n\'augmente que si la condition est vraie.'],
q.options && [r - 1, 'Refais la liste des nombres retenus, sans oublier le premier ni le dernier.']);
}
case 'Itérer une affectation': {
const x = val(dans(P[0])[1]), n = N(P[1])[0], e = dans(P[2])[1], S = [x]; for (let k = 0; k <= n; k++) S.push(val(e, { x: S[k], k }));
const d = [x]; for (let k = 1; k <= n; k++) d.push(val(e, { x: d[k - 1], k }));
return E([S[1], 'Tu as fait un seul tour. La ligne décalée est répétée à chaque tour de la boucle.'], / k$/.test(e) && [d[n], `\`k\` commence à $0$ : au premier tour, on ajoute $2 \\times 0$.`], [S[n - 1], `Compte les tours : \`range(${n})\` donne $${n}$ valeurs, de $0$ à $${n - 1}$.`], [S[n + 1], `Compte les tours : \`range(${n})\` donne $${n}$ valeurs, de $0$ à $${n - 1}$.`], [x, 'C\'est la valeur de départ de `x`. La boucle la change à chaque tour.']);
}
case 'Somme avec une boucle for': case 'Boucle bornée et accumulateur': {
const { a, b, p, L } = bornes(P[1]), e = dans(P[2])[1].slice(4), f = (i) => val(e, { i }), S = (l) => l.reduce((s, i) => s + f(i), 0), z = L[L.length - 1] + p;
return E([S([...L, z]), z === b ? `Tu as ajouté aussi le terme obtenu pour $i = ${b}$. ${EXCLU}` : `\`i\` ne peut pas atteindre $${b}$ : quelle est sa dernière valeur ?`], !a && [S([...L.slice(1), b]), `Tu es parti de $1$. \`range(${b})\` donne $${b}$ valeurs à partir de $0$.`], [S(L.slice(0, -1)), 'Il manque le dernier terme. Écris toutes les valeurs prises par `i`.'], [S(L.slice(1)), 'Il manque le premier terme. Écris toutes les valeurs prises par `i`.'], [L.length, 'C\'est le nombre de tours. `s` additionne un terme à chaque tour.'],
[f(L[L.length - 1]), 'C\'est le dernier terme ajouté. `s` garde aussi tous les précédents.'], e !== 'i' && [L.reduce((s, i) => s + i, 0), `Tu as additionné les valeurs de \`i\`. À chaque tour, on ajoute \`${e}\`.`]);
}
case 'Corriger une boucle':
return M([/range\(0, .*par.*|par `for i in range\(0/, /^p/.test(t) ? 'Avec $0$ parmi les facteurs, le produit serait nul.' : 'Ajouter $0$ ne change pas une somme. Quel nombre manque-t-il ?'], [/par `for i in range\(2/, 'Écris les nombres additionnés avec ce `range` : lequel n\'y est pas ?'], [/par `for/, 'Écris les nombres additionnés avec ce `range`. En manque-t-il ?'], [/^Placer `s = 0` après/, 'Après la boucle, cette ligne effacerait la somme qui vient d\'être calculée.'], [/par `s = 1`/, 'Une somme part de $0$. Et cette ligne serait encore exécutée à chaque tour.'],
[/par `s = s \* i`/, 'En partant de $0$, un produit reste nul. On demande une somme.'], [/^Décaler `s = s/, 'Hors de la boucle, cette addition ne serait faite qu\'une seule fois.'], [/^Placer `print/, 'Avant la boucle, `s` vaut encore $0$ : la somme n\'est pas calculée.'], [/par `p = p \+ i`/, 'Le programme calculerait une somme, et non un produit.'], [/par `p = -1`/, 'Le résultat serait négatif. Quel nombre ne change pas un produit ?']);
case 'Corriger l\'erreur : valeurs d\'un range': case 'Trouver l\'erreur : valeurs d\'un range': {
const d = N(P[0])[0], n = bornes(P[1]).b, s = n * (n - 1) / 2, k = N(q.statement.split('Ligne 3')[1] || '');
return /^Trouver/.test(q.title) ? [1, 2, 3].filter((i) => i !== r).map((i) => ({ a: String(i), m: 'Écris les valeurs de `i`, tour après tour, puis relis les lignes de haut en bas. On demande la première qui est fausse.' }))
: E([d + s + n, `Tu as ajouté $1$, $2$, … jusqu'à $${n}$. \`range(${n})\` commence à $0$ et s'arrête avant $${n}$.`], [s, 'Tu as oublié la valeur de départ de `s`.'], [k[k.length - 1], 'C\'est le résultat écrit dans le travail, où il y a une erreur.'], [d + s - n + 1, `Compte les tours : \`range(${n})\` donne $${n}$ valeurs.`]);
}
case 'Écrire l\'accumulateur':
return M([/^`s \+/, 'Ce calcul est fait, puis oublié : son résultat n\'est rangé dans aucune variable.'], [/^`s = (?!s )/, 'À chaque tour, `s` perdrait ce qui a déjà été additionné.'], [/s \* i/, 'En partant de $0$, un produit reste nul. On demande une somme.'], [/./, 'Calcule ce que cette ligne ajoute aux deux premiers tours : sont-ce les deux premiers termes de la somme demandée ?']);
case 'Compléter un range': case 'Nombre de tours d\'une boucle': case 'Choisir le pas d\'un range': {
if (/pas/.test(q.title)) { const M0 = N(P[1])[1]; return E([2 * r, 'Avec ce pas, un multiple sur deux serait oublié.'], [1, 'Avec ce pas, tous les entiers seraient additionnés.'], [0, 'Un pas nul est impossible : `i` n\'avancerait jamais.'], [M0, 'C\'est la borne à ne pas atteindre. On cherche l\'écart entre deux valeurs de `i`.']); }
if (/tours/.test(q.title)) return E([r - 1, 'La variable s\'arrête à ce nombre, mais elle commence à $0$. Compte les valeurs.'], [r + 1, 'Compte les valeurs données par ce `range`, en partant de $0$.'], [2 * r, 'Le nombre de tours est le nombre de multiplications à faire.'], [N(q.statement.split('afficher')[1])[0], 'C\'est le nombre affiché à la fin. On cherche le nombre de tours.']);
const a = N(P[1])[0]; return E([r - 1, `Avec ce nombre, le dernier terme manquerait. ${EXCLU}`], [r - a, 'C\'est le nombre d\'entiers à additionner. On cherche la borne de droite.'], [N(q.statement.split('afficher')[1])[0], 'C\'est la somme affichée. On cherche la borne de droite.'], [r + 1, 'Quelle serait la dernière valeur de `i` avec cette borne ?'], [r - 2, 'Quelle serait la dernière valeur de `i` avec cette borne ?']);
}
case 'Initialiser un produit': {
const n = N(P[1])[1] - 1;
return E([N(P[2])[0], 'C\'est le nombre par lequel on multiplie à chaque tour. On cherche la valeur de `p` avant le premier tour.'], [0, 'Multiplier par $0$ donne toujours $0$ : le produit resterait nul.'], [n, 'C\'est le dernier facteur. On cherche la valeur de `p` avant le premier tour.'], [1, 'En partant de $1$, on obtient seulement le produit des facteurs de la boucle. Compare avec le nombre à afficher.'], [N(q.statement.split('afficher')[1])[0], 'C\'est le nombre affiché à la fin. On cherche la valeur de départ.']);
}
case 'Écrire la condition d\'un while': case 'Corriger une boucle while': {
if (/Ajouter|`n = /.test(bon)) return M([/n - 1/, 'Le compteur ne change pas la condition : la boucle ne s\'arrêterait toujours pas.'], [/par `while c >/, 'La boucle ne démarrerait pas : au départ, cette condition est fausse.'], [/^Ajouter `c = \d/, 'Le capital serait remplacé par l\'augmentation. Il faut partir de l\'ancienne valeur.'], [/par `n = 2`/, 'Le compteur partirait encore plus loin. Combien d\'années sont écoulées avant le premier tour ?'], [/par `while c <=/, 'La boucle ferait un tour de plus : le résultat serait encore plus grand.'], [/n \+ 2/, 'Chaque tour représente une seule année : le compteur avancerait trop vite.']);
const g = bon.match(/([<>])=?(?= \d+:?`?$)/)[1], c = g === '<' ? '>' : '<';
return M([/par.* ==|^`\w ==/, 'Au départ, cette égalité est fausse : la boucle ne ferait aucun tour.'], [new RegExp(`(?:par.*|^\`\\w) ${c}`), 'C\'est une condition d\'arrêt. Au départ elle est fausse : la boucle ne ferait aucun tour.'], [new RegExp(`(?:par.*|^\`\\w) ${g}`), 'Que doit faire la boucle quand la variable est exactement égale au seuil ? Relis « atteindre » ou « dépasser » dans l\'énoncé.']);
}
case 'Boucle non bornée (seuil)': case 'Accumuler jusqu\'à un seuil': case 'Divisions successives': case 'Boucle while et seuil': {
const S = tours(-1), x = t.match(/print\((\w)\)/)[1], u = /^x/.test(t) ? 'x' : /^s/.test(t) ? 's' : /^c/.test(t) ? 'c' : 'u', c = Object.keys(S[0]).find((k) => k !== u), F = S[S.length - 1], av = S[S.length - 2] || F, m = N(P[2])[0], autre = x === u ? c : u;
return E([F[autre], `C'est la valeur finale de \`${autre}\`. Le programme affiche \`${x}\`.`], x === u && [av[u], 'Pour cette valeur, la condition est encore vraie : la boucle continue.'], x === u && [m, 'C\'est le seuil. La variable peut le dépasser sans jamais lui être égale.'], x !== u && [av[c], TABLEAU], x !== u && [F[c] + 1, TABLEAU], x === u && q.options && [/./, TABLEAU]);
}
case 'Compléter une boucle while':
return M([/x - 10/, 'Soustraire $10$ ne supprime pas un chiffre. Essaie avec un petit nombre.'], [/x \/ 10/, 'Avec `/`, `x` reste un nombre à virgule : la boucle fait beaucoup trop de tours.'], [/x \/\/ 2/, 'Cette ligne divise par $2$. Par quel nombre divise-t-on pour supprimer un chiffre ?'], [/p \+/, 'La population est multipliée chaque heure, et non augmentée d\'un nombre fixe.'], [/\* h/, 'Cette ligne ne dépend plus de l\'ancienne population.'], [/p \*\*/, '`**` est la puissance. Ici, on multiplie par le même nombre à chaque heure.'],
[/^`s = k`/, 'À chaque tour, `s` perdrait la somme déjà calculée.'], [/s \+ 1/, 'On ajoute l\'entier `k`, qui change à chaque tour, et non toujours $1$.'], [/2 \* k/, 'Chaque entier est ajouté une seule fois.']);
case 'Suite de Syracuse': {
let x = N(t)[0], m = x, n = 0; const S = [x]; while (x !== 1 && n++ < 500) { x = x % 2 ? 3 * x + 1 : x / 2; m = Math.max(m, x); S.push(x); }
return E([m, 'C\'est la plus grande valeur prise par `x`. Le programme affiche `n`, le nombre de tours.'], [1, 'C\'est la valeur finale de `x`. Le programme affiche `n`.'], [n + 1, 'On compte les tours, c\'est-à-dire les flèches entre les valeurs, et non les valeurs elles-mêmes.'], [n - 1, 'Compte une flèche pour chaque changement de `x`, jusqu\'à la valeur $1$.']);
}
case 'Somme des chiffres': {
const D = String(N(t)[0]).split('').map(Number);
return E([D.length, 'C\'est le nombre de chiffres. `s` additionne les chiffres eux-mêmes.'], [r - D[0], 'La boucle continue tant que `x` est positif : le dernier chiffre lu compte aussi.'], [D[D.length - 1], 'C\'est le chiffre ajouté au premier tour. La boucle continue.'], [r + 1, 'Refais l\'addition des chiffres, en notant chaque valeur de `s`.'], [r - D[D.length - 1], 'Au premier tour, `x % 10` donne le chiffre des unités : il compte aussi.']);
}
case 'Choisir sa boucle':
if (/^Aucune/.test(bon)) return M([/./, 'Relis la tâche : quelle instruction le programme devrait-il exécuter plusieurs fois ?']);
return M([/^Aucune/, 'Imagine le programme écrit sans boucle : quelle ligne faudrait-il recopier ?'], [/`for`.*ne connaît pas/, 'Une boucle `for` exige de connaître le nombre de tours : cette raison ne va pas avec ce choix.'], [/`while`, car on connaît/, 'Quand le nombre de tours est connu, une autre boucle est plus simple.'], [/`for`/, 'Peux-tu dire, avant de lancer le programme, combien de tours il fera ?'], [/`while`/, 'Relis l\'énoncé : le nombre de répétitions n\'y est-il pas donné ?']);
case 'Compléter un test en cascade':
return M([/==/, 'Ce test n\'accepte qu\'un seul âge. Il doit accepter toute une tranche.'], [/age > /, 'Le sens est inversé : quels âges doivent payer ce tarif ?'], [/age >= /, 'Le sens est inversé : quels âges doivent payer ce tarif ?'], [/age <=? /, 'Teste l\'âge limite : paie-t-il ce tarif d\'après l\'énoncé ?']);
case 'Écrire un test dans une fonction':
return M([/% 2 = 0/, 'Un seul signe `=` range une valeur. Pour comparer, on en écrit deux.'], [/n % 2`$/, 'Cette fonction renvoie le reste, un nombre, et non `True` ou `False`.'], [/\/\//, '`//` donne le quotient. C\'est le reste qui dit si un nombre est un multiple.'], [/d % n/, 'Les deux nombres sont dans le mauvais ordre : on divise `n` par `d`.'], [/!=/, 'La réponse serait inversée : `True` pour les nombres qui ne conviennent pas.'],
[/ or /, 'Avec `or`, une seule condition suffit : un nombre trop grand serait accepté.'], [/a < x/, 'Avec ces signes, les bornes de l\'intervalle seraient refusées.'], [/x >= b/, 'Aucun nombre placé entre les deux bornes ne vérifie la seconde condition.'], [/== \d+`$/, 'Ce test n\'accepte qu\'une seule valeur de la variable.'], [/> \d+`$/, '« Au moins » accepte aussi la valeur limite elle-même.'], [/<= \d+`$/, 'Le sens est inversé : relis « au moins ».']);
case 'Recherche d\'un extremum par balayage': {
const f = P[1].trim().slice(7), n = t.match(/mystere\((-?\d+), (-?\d+)\)\)/).slice(1).map(Number), X = Array.from({ length: n[1] - n[0] + 1 }, (_, i) => n[0] + i), Y = X.map((x) => val(f, { x })), min = / < m:/.test(t), B = Math[min ? 'min' : 'max'](...Y), xm = X[Y.indexOf(B)], ab = /return xm/.test(t);
return E(ab ? [B, 'C\'est la valeur de `m`. La fonction renvoie `xm`, le nombre pour lequel elle est atteinte.'] : [xm, 'C\'est le nombre `x` pour lequel cette valeur est atteinte. La fonction renvoie `m`.'], !ab && [Math[min ? 'max' : 'min'](...Y), `Regarde le signe dans \`if\` : \`m\` est remplacé quand \`f(x)\` est plus ${min ? 'petit' : 'grand'}.`], [ab ? X[0] : Y[0], ab ? 'C\'est la valeur de départ de `xm`. Elle change quand on trouve mieux.' : 'C\'est la valeur de départ de `m`. Elle change quand on trouve mieux.'], [ab ? X[X.length - 1] : Y[Y.length - 1], ab ? 'C\'est la dernière valeur de `x`. `xm` ne change que si le test est vrai.' : 'C\'est la dernière valeur calculée. `m` ne change que si le test est vrai.']);
}
case 'Enchaîner deux fonctions': {
const g = P[1].trim().slice(7), f = P[4].trim().slice(7), x = Number(t.match(/g\((-?\d+)\)\)\)/)[1]), y = val(g, { x }), F = (z) => val(f, { x: z }), k = y - x, c = f.match(/^(-?)(\d*)/), a = (c[1] ? -1 : 1) * (Number(c[2]) || 1);
return E([F(x), '`g` n\'a pas servi. Calcule d\'abord la valeur renvoyée par `g`, puis donne-la à `f`.'], [F(x) + k, 'Tu as appliqué `f` avant `g`. L\'appel écrit à l\'intérieur est exécuté en premier.'], [y, 'C\'est la valeur renvoyée par `g`. Il reste à lui appliquer `f`.'], y < 0 && [F(y) - 2 * a * y * y, 'Le carré d\'un nombre négatif est positif.'], [F(-y), 'Refais le calcul en vérifiant le signe du terme en `x`.']);
}
case 'Fonction et tests en cascade': {
const n = N(t.split('print(')[1])[0], S = [...t.matchAll(/note (>=?) (\d+):\n\s+return "([^"]+)"/g)].map((m) => [m[1], +m[2], m[3]]), k = S.findIndex((x) => x[1] === n), eg = k >= 0 && S[k][0] === '>=' ? (S[k + 1] || [])[2] || 'Insuffisant' : k >= 0 && S[k][2], bord = 'Regarde le cas d\'égalité : `>` refuse le nombre écrit dans le test, `>=` l\'accepte.', bas = 'Python s\'arrête au premier test vrai. Reprends les tests dans l\'ordre, en partant du premier.';
return [...(eg && eg !== q.answer ? [[eg, bord]] : []), ...['Excellent', 'Très bien', 'Bien', 'Assez bien', 'Insuffisant'].filter((x) => x !== eg).map((x) => [x, bas])].filter(([x]) => !String(q.answer).replace(/[«»\s]/g, '').match(`^${x.replace(' ', '')}$`)).map(([x, m]) => ({ a: [x, `« ${x} »`], m }));
}
case 'Fonction et boucle bornée': case 'Fonction et boucle': {
const n = N(t.split('print(')[1] || '')[0];
if (!n) return E([6, 'Il manque un facteur. Jusqu\'où va `k` dans `range(1, n + 1)` ?'], [10, 'Tu as additionné. La ligne `p = p * k` multiplie.'], [120, `\`k\` ne va pas jusqu'à $5$. ${EXCLU}`]);
const e = dans(P[3])[1].slice(4), f = (k) => val(e, { k });
return E([r - f(n), 'Il manque le dernier terme : avec `range(1, n + 1)`, `k` atteint `n`.'], [r + f(n + 1), `\`k\` s'arrête à \`n\`. ${EXCLU}`], [f(n), 'C\'est le dernier terme. `s` additionne tous les termes.'], [n * (n + 1) / 2, `Tu as additionné les valeurs de \`k\`. À chaque tour, on ajoute \`${e}\`.`], [f(1), 'Tu as fait un seul tour. `return` n\'est pas dans la boucle : il est exécuté à la fin.'], /\*\* 3/.test(e) && [3 * n * (n + 1) / 2, '`k ** 3` est une puissance, et non le triple de `k`.']);
}
case 'Écrire une fonction':
return M([/print/, '`print` affiche la valeur, mais la fonction ne renvoie rien.'], [/f = /, 'Cette ligne range une valeur dans une variable. Avec quel mot une fonction renvoie-t-elle son résultat ?'], [/a \+ b \/ 2/, 'La division est calculée avant l\'addition : seul `b` serait divisé.'], [/\* 2`/, 'Une moyenne est comprise entre les deux nombres. Ici, le résultat serait plus grand.'], [/L \+ l/, 'Cette somme de deux longueurs ne donne pas une aire.'], [/return L`/, 'La largeur `l` n\'est pas utilisée dans ce calcul.'], [/\dx|\)\(/, 'En Python, une multiplication s\'écrit toujours avec `*`.']);
case 'Fonction avec test': {
const K = Number(P[1].match(/< (-?\d+)/)[1]), [e, f] = [P[2], P[4]].map((l) => l.trim().slice(7)), [u, w] = [...t.split('print')[1].matchAll(/f\((-?\d+)\)/g)].map((m) => +m[1]), F = (x) => val(x < K ? e : f, { x });
return E([val(f, { x: u }) + val(e, { x: w }), 'Tu as inversé les deux branches. Teste chaque nombre avant de choisir le calcul.'], [val(e, { x: u }) + val(e, { x: w }), 'Tu as utilisé la première branche pour les deux appels. Refais le test pour chacun.'], [val(f, { x: u }) + val(f, { x: w }), 'Tu as utilisé la seconde branche pour les deux appels. Refais le test pour chacun.'], [F(u), 'C\'est le résultat du premier appel seulement. Le programme additionne les deux.'], [F(w), 'C\'est le résultat du second appel seulement. Le programme additionne les deux.']);
}
case 'Corriger une fonction':
return M([/par `print\(f\(n\)/, '`n` n\'existe pas non plus à cet endroit du programme.'], [/par `print\(s\)/, 'La fonction ne renverrait plus rien, et `print` serait exécuté à chaque tour de la boucle.'], [/par `print/, '`print` affiche encore au lieu de renvoyer : la fonction ne donne rien au programme.'], [/par `y =/, 'La fonction ne renvoie toujours rien : corrige-la d\'abord.'], [/return x \* 2/, 'Le carré d\'un nombre n\'est pas son double : il reste une erreur.'], [/return 3 \+ x/, 'Tripler un nombre, c\'est le multiplier par $3$.'], [/^Décaler `s/, 'La somme ne serait plus calculée dans la boucle.'], [/range\(1, n\)/, 'Le programme s\'arrêterait encore dès le premier tour.'], [/f\(\)/, 'La fonction a besoin d\'un paramètre : l\'appel lui donne un nombre.'], [/par `return \d+ \* x`/, 'Le terme constant de la fonction a disparu.']);
case 'Fonction booléenne':
return M([/pair/, 'Essaie avec $n = 9$ : ce nombre est impair, et la fonction renvoie pourtant `False`.'], [/carré/, 'Essaie avec $n = 9$, qui est un carré : que renvoie la fonction quand $d = 3$ ?'], [/divisible/, 'Un seul diviseur trouvé suffit pour renvoyer `False`.']);
default: return [];
} })();
const num = (x) => String(x).replace(/[$\s]/g, '').replace('{,}', ','), autres = /^\$-?[\d{,}]+\$$/.test(String(q.answer)) && P[0] ? choix.filter((x) => !l.some((e) => [].concat(e.a).some((a) => num(a) === num(x)))) : [];
return autres.length ? [...l, { a: autres, m: /___/.test(t) ? 'Remplace `___` par ce nombre et fais tourner le programme : obtiens-tu le résultat annoncé ?' : 'Fais tourner le programme à la main : un tableau, avec une ligne par instruction exécutée.' }] : l;
},
familles_2S4() {
return {
1: [
() => {
const [a, b, c, k, v] = cherche(() => [rnd(3, 9), rnd(2, 12), rnd(2, 6), rnd(2, 4), rnd(0, 3)], ([x, y, z, m]) => new Set([x, y, x + z, m * x, m * (x + z), m * y, m * (x + y)]).size === 7 && y !== z && m !== z && y !== x + z);
const [l1, l2, q, r, F] = [
[`b = ${k} * a`, `a = a + ${c}`, 'b', k * a, [[k * (a + c), '`b` est calculé avec la valeur de `a` au moment de la ligne 3. Changer `a` ensuite ne recalcule pas `b`.'], [b, 'C\'est l\'ancienne valeur de `b`. La ligne 3 l\'a remplacée.'], [a + c, 'C\'est la nouvelle valeur de `a`. La case demandée est dans la colonne `b`.']]],
['a = a + b', `b = ${k} * a`, 'b', k * (a + b), [[k * a, 'À la ligne 4, `a` a déjà changé : utilise sa nouvelle valeur.'], [a + b, 'C\'est la valeur de `a`. La case demandée est dans la colonne `b`.'], [b, 'C\'est l\'ancienne valeur de `b`. La ligne 4 la remplace.']]],
[`a = a + ${c}`, `a = ${k} * a`, 'a', k * (a + c), [[k * a, 'La ligne 3 a déjà changé `a` : la ligne 4 part de cette nouvelle valeur.'], [a + c, 'C\'est la valeur de `a` après la ligne 3. Il reste une ligne à exécuter.'], [k * a + c, 'Tu as multiplié avant d\'ajouter. Les lignes s\'exécutent de haut en bas.']]],
[`b = a + ${c}`, `a = ${k} * b`, 'a', k * (a + c), [[k * b, 'À la ligne 4, `b` a déjà changé : utilise sa nouvelle valeur.'], [a + c, 'C\'est la valeur de `b`. La case demandée est dans la colonne `a`.'], [a, 'C\'est l\'ancienne valeur de `a`. La ligne 4 la remplace.']]]
][v], P = [`a = ${a}`, `b = ${b}`, l1, l2];
const E = [[a, ''], [a, b]], x = (s) => (s === `a = a + ${c}` ? a + c : s === 'a = a + b' ? a + b : s === `b = ${k} * a` ? k * a : a + c);
E.push(l1[0] === 'a' ? [x(l1), b] : [a, x(l1)]); E.push(v === 0 ? [a + c, k * a] : v === 1 ? [a + b, r] : v === 2 ? [r, b] : [r, a + c]);
const T1 = (plein) => tableau([['Ligne', '`a`', '`b`'], ...P.map((s, i) => [`${i + 1}. \`${s}\``, ...(plein || i < 2 ? E[i] : i === 2 ? ['$\\ldots$', '$\\ldots$'] : [q === 'a' ? '$\\mathbf{?}$' : '$\\ldots$', q === 'b' ? '$\\mathbf{?}$' : '$\\ldots$'])])]);
return exo({
title: 'Compléter un tableau d\'exécution', skill: 'Suivre l\'évolution des variables ligne après ligne',
statement: `Le tableau donne la valeur de \`a\` et de \`b\` après chaque ligne d'un programme.${T1()}Quel nombre faut-il écrire à la place du point d'interrogation ?`, answer: String(r),
hint1: 'Complète d\'abord la ligne 3 du tableau. Quelle variable change ? Laquelle garde sa valeur ?', hint2: v ? `Après la ligne 3, \`a\` vaut $${E[2][0]}$ et \`b\` vaut $${E[2][1]}$.` : 'La ligne 4 ne change qu\'une seule variable. Laquelle ?',
solution: `On complète le tableau de haut en bas. À chaque ligne, seule la variable écrite à gauche du signe \`=\` change.${T1(true)}La case demandée contient $${r}$.`, fautes: ecarts(r, F)
});
},
() => {
const [x, K, c, m, i, j] = cherche(() => { const s = rnd(4, 15); return [s, Math.random() < 0.35 ? s : rnd(4, 15), rnd(2, 9), rnd(0, 2), rnd(0, 3), rnd(0, 3)]; }, ([s, k, d, , u, v]) => u !== v && new Set([2 * s, s + 10, 3 * s, s - 1, s, 2 * s + d, s + 10 + d, 3 * s + d, s - 1 + d]).size === 9 && s + d !== k);
const A = [['y = 2 * x', 2 * x], ['y = x + 10', x + 10], ['y = 3 * x', 3 * x], ['y = x - 1', x - 1]], [test, vrai, dit] = [[`x < ${K}`, x < K, `$${x} < ${K}$`], [`x >= ${K}`, x >= K, `$${x} \\geqslant ${K}$`], ['x % 2 == 0', x % 2 === 0, `« $${x}$ est pair »`]][m];
const [o, n] = vrai ? [A[i], A[j]] : [A[j], A[i]];
return exo({
title: 'Suivre un organigramme', skill: 'Lire une instruction conditionnelle sur un organigramme',
statement: `Quel nombre est affiché à la fin ?${organigramme(`x = ${x}`, test, A[i][0], A[j][0], [`y = y + ${c}`, 'print(y)'])}`, answer: String(o[1] + c),
hint1: 'Commence par le losange : le test est-il vrai ou faux ? Suis ensuite un seul chemin.', hint2: 'Les deux chemins se rejoignent : la dernière boîte est toujours exécutée.',
solution: `On teste : ${dit} est ${vrai ? 'vrai' : 'faux'}. On suit le chemin « ${vrai ? 'vrai' : 'faux'} » : \`${o[0]}\`, donc \`y\` vaut $${o[1]}$.\n\nOn exécute ensuite \`y = y + ${c}\` : \`y\` vaut $${o[1]} + ${c} = ${o[1] + c}$. Le nombre affiché est $${o[1] + c}$.`,
fautes: ecarts(o[1] + c, [[n[1] + c, 'Tu as suivi l\'autre chemin. Remplace `x` par sa valeur dans le losange, puis relis le test.'], [o[1], 'Il reste une boîte à exécuter : `y` change encore avant l\'affichage.'], [n[1], 'Relis le test, puis va jusqu\'à la dernière boîte : `y` change encore avant l\'affichage.'], [x, 'C\'est la valeur de départ de `x`. Le programme affiche `y`.'], [x + c, 'Avant la dernière boîte, `y` a reçu une valeur sur l\'un des deux chemins.']])
});
},
() => {
const [quoi, bon, v, r, F, s] = cherche(() => pick(FORMULES)(), (f) => new Set([f[3], ...f[4].map((x) => x[1])]).size === 4), val = Object.entries(v).map(([n, x]) => `\`${n} = ${x}\``);
return qcm({
title: 'Écrire une formule avec des variables', skill: 'Écrire une affectation qui calcule avec plusieurs variables',
statement: `${quoi}\n\nPar exemple, avec ${liste(val)}, on doit trouver $${nb(r)}$. Quelle instruction convient ?`, bon: `\`${bon}\``, faux: F.map(([t, , m]) => [`\`${t}\``, m]),
hint1: 'Fais d\'abord le calcul de l\'exemple à la main, en notant les opérations.', hint2: 'Remplace les variables par les valeurs de l\'exemple dans chaque proposition.',
solution: `${s}\n\nOn écrit \`${bon}\`. Avec l'exemple, on trouve bien $${nb(r)}$.`
});
}
],
2: [
() => {
const [a, p, m] = cherche(() => [rnd(1, 9), rnd(2, 6), rnd(4, 5)], ([x, y]) => x !== y && x !== 2 * y), L = Array.from({ length: m }, (_, i) => a + p * i), z = L[m - 1], b = z + rnd(1, p), un = Math.random() < 0.5;
const R = (...x) => `\`range(${x.join(', ')})\``, X = (s) => `\`${s}\``;
const faux = un ? [[R(a, z, p), 'La borne de droite est exclue : écris la dernière valeur donnée par ce `range`.'], [R(a, b), 'Sans troisième nombre, `i` avance de $1$ en $1$.'], [R(p, b, a), 'Le premier nombre est la valeur de départ, le troisième est l\'écart entre deux valeurs. Vérifie leur place.'], [R(a, m, p), 'Avec trois nombres, le deuxième est une borne à ne pas atteindre, et non le nombre de valeurs.']]
: [[X(`${a} * k + ${p}`), 'Calcule la valeur affichée pour $k = 0$, puis l\'écart entre deux valeurs.'], [X(`${p} * k + ${a + p}`), `\`range(${m})\` commence à $0$. Quel nombre serait affiché en premier ?`], [X(`k + ${a}`), 'Avec cette écriture, les nombres affichés augmentent de $1$ à chaque tour.'], [X(`${p} * k`), 'Calcule la valeur affichée pour $k = 0$ : est-ce le premier nombre demandé ?']];
const bon = un ? R(a, b, p) : X(`${p} * k + ${a}`);
return qcm({
title: 'Reconnaître une boucle d\'après son affichage', skill: 'Choisir les valeurs prises par la variable d\'une boucle',
statement: `Ce programme doit afficher, dans cet ordre, les nombres ${liste(L.map((x) => `$${x}$`))}.${py(...(un ? ['for i in ___:', '    print(i)'] : [`for k in range(${m}):`, '    print(___)']))}Par quoi faut-il remplacer \`___\` ?`, bon, faux: melange(faux),
hint1: 'Quel est le premier nombre affiché ? De combien augmente-t-on à chaque tour ?', hint2: un ? '`range(a, b, p)` part de `a` et avance de `p` en `p`, sans atteindre `b`.' : `Au premier tour, \`k\` vaut $0$. Au dernier, \`k\` vaut $${m - 1}$.`,
solution: `Le premier nombre est $${a}$ et on avance de $${p}$ en $${p}$.\n\n` + (un ? `Il faut donc partir de $${a}$, avec un pas de $${p}$, et aller jusqu'à $${z}$ sans atteindre $${z + p}$ : ${bon} convient.` : `Pour $k = 0$, on doit obtenir $${a}$, puis $${p}$ de plus à chaque tour : ${bon} convient. Au dernier tour, $${p} \\times ${m - 1} + ${a} = ${z}$.`)
});
},
() => {
const op = (t, k) => ({ t: t === '*' ? `x = ${k} * x` : `x = x ${t} ${k}`, f: (x) => (t === '*' ? k * x : t === '+' ? x + k : x - k), g: (x) => (t === '*' ? x / k : t === '+' ? x - k : x + k), d: t === '*' ? `on divise par $${k}$` : t === '+' ? `on soustrait $${k}$` : `on ajoute $${k}$` });
const boucle = Math.random() < 0.4;
const d = cherche(() => {
const x = rnd(3, 12), n = rnd(3, 4), O = boucle ? Array(n).fill(pick([op('+', rnd(4, 15)), op('-', rnd(2, 9)), op('*', 2), op('*', 3)])) : pick([[op(pick(['+', '-']), rnd(2, 9)), op('*', rnd(2, 5)), op(pick(['+', '-']), rnd(2, 9))], [op('*', rnd(2, 4)), op(pick(['+', '-']), rnd(2, 9)), op('*', rnd(2, 3))]]);
const S = O.reduce((s, o) => [...s, o.f(s[s.length - 1])], [x]), r = S[S.length - 1];
return { x, n, O, S, r, u: O.reduce((s, o) => o.g(s), r), w: O.reduce((s, o) => o.f(s), r) };
}, (e) => e.S.every((s) => Math.abs(s) < 400) && new Set(e.S).size === e.S.length && (boucle || (e.u !== e.x && !e.S.includes(e.u))) && e.S.every((s) => s > 0));
const { x, n, O, S, r, u, w } = d, R = S.slice().reverse();
return exo({
title: 'Retrouver la valeur de départ', skill: 'Remonter un programme à partir de son résultat',
statement: `Ce programme affiche $${r}$. Un nombre de la première ligne est effacé.${py('x = ___', ...(boucle ? [`for k in range(${n}):`, `    ${O[0].t}`] : O.map((o) => o.t)), 'print(x)')}Quel nombre a été effacé ?`, answer: String(x),
hint1: 'Pars du nombre affiché et remonte le programme, de la dernière instruction à la première.', hint2: `La dernière instruction exécutée sur \`x\` est \`${O[O.length - 1].t}\`. Quelle était la valeur de \`x\` juste avant ?`,
solution: `On remonte le programme en défaisant chaque opération.${boucle ? ` La boucle fait $${n}$ tours. Pour défaire chacun d'eux, ${O[0].d}.` : ` En partant de la fin, ${liste(O.slice().reverse().map((o) => o.d), 'puis')}.`}\n\nLes valeurs de \`x\`, de la dernière à la première, sont ${liste(R.map((s) => `$${s}$`))}.\n\nLe nombre effacé est $${x}$. On contrôle en exécutant le programme avec ce nombre : il affiche bien $${r}$.`,
fautes: ecarts(x, [[r, 'C\'est le nombre affiché à la fin. On cherche la valeur de `x` avant toutes les opérations.'], [S[S.length - 2], boucle ? 'Tu as défait un seul tour. La ligne décalée est exécutée plusieurs fois.' : 'Tu as défait seulement la dernière opération. Continue à remonter.'], [S[1], boucle ? 'Compte les tours de la boucle : il faut défaire l\'opération à chacun d\'eux.' : 'C\'est la valeur de `x` après la première opération. Il reste à la défaire.'], !boucle && Number.isInteger(u) && [u, 'Tu as défait les opérations dans l\'ordre du programme. Il faut commencer par la dernière.'], [w, 'Tu as exécuté le programme à partir du nombre affiché. Il faut faire le chemin contraire.']])
});
},
() => {
const v = rnd(0, 3), [a, b, d] = cherche(() => { const x = rnd(1, 5), t = rnd(6, 14); return [x, x + t, rnd(2, 4)]; }, ([x, y, z]) => { const M = mult(x, y, z); return M > 1 && mult(x, y + 1, z) >= M && 2 * M !== y - x; });
const t = b - a, M = mult(a, b, d), r = [M, M + t, M + 1, t + 1][v], ens = (l) => liste(l.map((k) => `$${k}$`)), oui = Array.from({ length: t }, (_, i) => a + i).filter((k) => k % d === 0);
const P = [`for i in range(${a}, ${b}):`, ...(v < 3 ? [`    if i % ${d} == 0:`, '        print(i)'] : ['    print(i)']), ...(v === 1 ? ['    print("suivant")'] : v > 1 ? ['print("fin")'] : [])];
return exo({
title: 'Compter les lignes affichées', skill: 'Savoir ce que l\'indentation fait répéter',
statement: `Chaque \`print\` écrit une ligne à l'écran.${py(...P)}Combien de lignes ce programme affiche-t-il ?`, answer: String(r),
hint1: 'Combien de tours la boucle fait-elle ? Pour chaque `print`, demande-toi s\'il est dans la boucle, et s\'il dépend du test.', hint2: `La variable \`i\` prend les valeurs entières de $${a}$ à $${b - 1}$.`,
solution: `La boucle fait $${t}$ tours : \`i\` va de $${a}$ à $${b - 1}$.\n\n${v < 3 ? `\`print(i)\` dépend du test : il est exécuté pour ${ens(oui)}, donc $${M}$ fois.` : `\`print(i)\` est décalé : il est exécuté à chaque tour, donc $${t}$ fois.`}${v === 1 ? ` \`print("suivant")\` est aligné avec \`if\` : il est exécuté à chaque tour, donc $${t}$ fois.` : v > 1 ? ' `print("fin")` n\'est pas décalé : il est exécuté une seule fois, après la boucle.' : ''}\n\nLe programme affiche ${v ? `$${v === 1 ? `${M} + ${t}` : v === 2 ? `${M} + 1` : `${t} + 1`} = ${r}$` : `$${M}$`} lignes.`,
fautes: ecarts(r, [v > 1 && [2, 'Tu as compté les `print` écrits dans le programme. Celui qui est dans la boucle est exécuté plusieurs fois.'], v < 3 && [v === 1 ? 2 * t : v === 2 ? t + 1 : t, 'As-tu tenu compte du test ? Une ligne placée sous `if` n\'est pas exécutée à chaque tour.'], v === 1 && [M + 1, 'Regarde le décalage du second `print` : est-il dans la boucle ou après elle ?'], v === 2 && [M + t, 'Regarde le décalage du second `print` : est-il dans la boucle ou après elle ?'], v === 3 && [2 * t, 'Regarde le décalage du second `print` : est-il dans la boucle ou après elle ?'], v > 1 && [r - 1, 'N\'oublie aucun `print`, même après la boucle.'], v === 1 && [M, 'Tu as compté les affichages d\'un seul `print`. Il y en a deux.'], v && [t, 'Le nombre de tours ne suffit pas : regarde, pour chaque `print`, combien de fois il est exécuté.'], [[mult(a, b + 1, d), mult(a, b + 1, d) + t + 1, mult(a, b + 1, d) + 1, t + 2][v], `Quelle est la dernière valeur de \`i\` ? \`range(${a}, ${b})\` exclut la borne de droite.`]])
});
}
],
3: [
() => {
const g = Math.random() < 0.45, [u, k, s, i] = cherche(() => { const x = rnd(2, 12), y = g ? 2 : rnd(4, 15), m = rnd(3, 5), z = g ? x * y ** m : x + y * m; return [x, y, Math.random() < 0.5 ? z : z - rnd(1, 3), m]; }, ([x, y]) => x !== y);
const l = g ? `u = ${k} * u` : `u = u + ${k}`, f = (x) => (g ? k * x : x + k), S = [u]; while (S[S.length - 1] < s) S.push(f(S[S.length - 1]));
const n = S.length - 1, fin = S[n], pile = fin === s, [V, W, X, Y] = cherche(() => [pick([0, 0, 1, -1]), pick([true, false]), pick([true, false]), pick([true, false])], (x) => new Set([!x[0], x[1], x[2], x[3], !pile]).size === 2);
const pool = [
{ t: `La boucle fait $${n + V}$ tours.`, v: !V, p: `Après chaque tour, \`u\` vaut ${liste(S.slice(1).map((x) => `$${x}$`))} : la boucle fait $${n}$ tours.` },
{ t: `À la fin, \`u\` vaut $${W ? fin : S[n - 1]}$.`, v: W, p: `Pour \`u\` égal à $${S[n - 1]}$, la condition est encore vraie, et on fait un tour de plus : \`u\` vaut $${fin}$ à la fin.` },
X ? { t: `Sans la ligne \`${l}\`, la boucle ne s'arrêterait jamais.`, v: true, p: `\`u\` garderait toujours la valeur $${u}$ : la condition resterait vraie.` } : { t: 'Sans la ligne `n = n + 1`, la boucle ne s\'arrêterait jamais.', v: false, p: 'La condition dépend de `u`, qui change toujours. Seul le compteur `n` resterait à $0$.' },
{ t: `Avec \`while u <= ${s}:\`, le programme afficherait le même nombre.`, v: !pile, p: pile ? `\`u\` prend exactement la valeur $${s}$ : avec \`<=\`, il y aurait un tour de plus.` : `\`u\` ne prend jamais la valeur $${s}$ : les deux conditions donnent le même nombre de tours.` },
Y ? { t: `Avec \`u = ${s}\` au départ, le programme afficherait $0$.`, v: true, p: `$${s} < ${s}$ est faux dès le premier test : la boucle ne fait aucun tour.` } : { t: `Avec \`u = ${s}\` au départ, la boucle ferait un tour.`, v: false, p: `La condition est testée avant le premier tour, et $${s} < ${s}$ est faux : aucun tour.` }
];
const P = cherche(() => tire(pool, 4), (x) => x.some((y) => y.v) && x.some((y) => !y.v));
return multi({
titre: 'Juger une boucle while', competence: 'Analyser une boucle non bornée', sujet: `Voici un programme.${py(`u = ${u}`, 'n = 0', `while u < ${s}:`, `    ${l}`, '    n = n + 1', 'print(n)')}`, propositions: P,
indice: 'Fais un tableau : une ligne par tour, avec les valeurs de `u` et de `n`.', indice2: 'La condition est testée avant chaque tour. Juge chaque affirmation séparément, en partant du programme d\'origine.'
});
},
() => {
const A = pick(ALGOS)(), nl = Math.random() < 0.35, [de, vers] = nl ? [1, 0] : [0, 1], bloc = (c, trou) => programme(A.l.map((x, i) => (trou && i === A.k ? `${x[c].match(/^ */)[0]}___` : x[c])), c ? 'python' : 'text'), t = (s) => (nl ? `« ${s.replace(/ :$/, '')} »` : `\`${s}\``), bon = t(A.l[A.k][vers].trim());
return qcm({
title: 'Du langage naturel à Python', skill: 'Traduire un algorithme en langage naturel ou en Python',
statement: `Voici ${nl ? 'un programme en Python' : 'un algorithme en langage naturel'}.${bloc(de)}On le traduit ${nl ? 'en langage naturel' : 'en Python'}.${bloc(vers, true)}Par quoi faut-il remplacer \`___\` ?`, bon, faux: melange(A[nl ? 'nl' : 'py']).map(([s, m]) => [t(s), m]),
hint1: 'Repère la ligne correspondante dans la première version. Que doit-elle faire exactement ?', hint2: ['', 'Écris la première et la dernière valeur prises par `i`.', 'Compare les conditions, puis essaie sur un petit nombre.'][A.k],
solution: `${A.ok}\n\nLa ligne manquante est ${bon}.`
});
},
() => {
const o = Math.random() < 0.35, D = o ? [12, 6, 1] : pick([[20, 10, 5], [50, 20, 10]]), r = cherche(() => D[2] * (o ? rnd(20, 70) : rnd(9, 38)), (x) => x % D[0] >= D[1] && x % D[0] % D[1] > 0 && x >= D[0]);
const a = Math.floor(r / D[0]), r1 = r % D[0], b = Math.floor(r1 / D[1]), r2 = r1 % D[1], c = r2 / D[2], p = prenom();
return exo({
title: 'Répartir avec des quotients et des restes', skill: 'Suivre les changements d\'une variable',
statement: `${o ? `Une ferme emballe $${r}$ œufs dans des boîtes de $12$, puis de $6$. Les derniers œufs sont vendus à l'unité.` : `Un distributeur rend $${r}$ € avec des billets de $${D[0]}$ €, $${D[1]}$ € et $${D[2]}$ €. Il utilise d'abord les plus gros billets.`} ${p.nom} écrit ce programme.${py(`r = ${r}`, `a = r // ${D[0]}`, `r = r % ${D[0]}`, `b = r // ${D[1]}`, `r = r % ${D[1]}`, ...(o ? ['c = r'] : [`c = r // ${D[2]}`]), 'print(a + b + c)')}Quel nombre le programme affiche-t-il ?`, answer: String(a + b + c),
hint1: 'Suis la valeur de `r` : elle change deux fois.', hint2: `\`a\` vaut $${a}$. Il reste ensuite $${r1}$ ${o ? 'œufs à ranger' : '€ à rendre'} : c'est la nouvelle valeur de \`r\`.`,
solution: `On suit \`r\` pas à pas.\n\n• $${r} = ${D[0]} \\times ${a} + ${r1}$ : \`a\` vaut $${a}$, puis \`r\` vaut $${r1}$.\n• $${r1} = ${D[1]} \\times ${b} + ${r2}$ : \`b\` vaut $${b}$, puis \`r\` vaut $${r2}$.\n• \`c\` vaut $${c}$.\n\nLe programme affiche $${a} + ${b} + ${c} = ${a + b + c}$. ${o ? `Il y a $${a}$ ${pl(a, 'boîte')} de $12$, $${b}$ ${pl(b, 'boîte')} de $6$ et $${c}$ ${pl(c, 'œuf')} à l'unité.` : `C'est le nombre de billets rendus.`}`,
fautes: ecarts(a + b + c, [[a + Math.floor(r / D[1]) + Math.floor(r / D[2]), 'Tu as gardé la valeur de départ de `r` dans les trois divisions. `r` est remplacé par un reste, deux fois.'], [a, `C'est la valeur de \`a\`. Le programme affiche la somme de trois nombres.`], [a + b, 'Il manque une valeur : le programme affiche `a + b + c`.'], [r1, 'C\'est une valeur de `r` pendant le calcul. Le programme affiche `a + b + c`.'], [r2, 'C\'est la dernière valeur de `r`. Le programme affiche `a + b + c`.'], [r, `C'est le nombre de départ. Le programme affiche \`a + b + c\`.`], [a + b + Math.floor(r1 / D[2]), 'Avant de calculer `c`, le programme change `r` une deuxième fois.']])
});
}
],
4: [
() => {
const g = Math.random() < 0.5, e = Math.random() < 0.5, M = Math.random() < 0.5, [u, k, n] = cherche(() => [rnd(2, 9), g ? pick([2, 3]) : rnd(6, 15), rnd(3, 5)], ([x, y, z]) => x !== y && (!g || x * y ** z < 1000));
const S = Array.from({ length: n + 1 }, (_, i) => (g ? u * k ** i : u + k * i)), [av, ap] = [S[n - 1], S[n]], r = M ? (e ? ap - 1 : ap) : (e ? av : av + 1), autre = M ? (e ? av : av + 1) : (e ? ap - 1 : ap), o = e ? '<=' : '<', bord = M ? (e ? ap : ap - 1) : (e ? av + 1 : av);
return exo({
title: 'Retrouver le seuil d\'une boucle', skill: 'Raisonner sur la condition d\'arrêt d\'une boucle',
statement: `Dans ce programme, \`S\` est un nombre entier. Le programme affiche $${n}$.${py(`u = ${u}`, 'n = 0', `while u ${o} S:`, `    u = ${g ? `${k} * u` : `u + ${k}`}`, '    n = n + 1', 'print(n)')}Quelle est la plus ${M ? 'grande' : 'petite'} valeur possible de \`S\` ?`, answer: String(r),
hint1: 'Écris les valeurs de `u` tour après tour. Pour quelle valeur de `u` la condition est-elle vraie une dernière fois ? Pour laquelle est-elle fausse ?', hint2: `Après $${n - 1}$ tours, \`u\` vaut $${av}$. Après $${n}$ tours, \`u\` vaut $${ap}$.`,
solution: `Les valeurs de \`u\` sont ${liste(S.map((x) => `$${x}$`))}.\n\n• La boucle a fait le dernier tour : la condition était vraie quand \`u\` valait $${av}$. On a donc $${av} ${e ? '\\leqslant' : '<'} S$.\n• Elle s'est ensuite arrêtée : la condition est fausse quand \`u\` vaut $${ap}$. On a donc $S ${e ? '<' : '\\leqslant'} ${ap}$.\n\nLes entiers possibles vont de $${e ? av : av + 1}$ à $${e ? ap - 1 : ap}$. La plus ${M ? 'grande' : 'petite'} valeur de \`S\` est $${r}$.`,
fautes: ecarts(r, [[autre, `Avec ce seuil, le programme affiche bien $${n}$. Existe-t-il un seuil plus ${M ? 'grand' : 'petit'} qui convient aussi ?`], [bord, `Que se passe-t-il quand \`u\` est exactement égal à \`S\` ? Regarde le signe \`${o}\`.`], [M ? (g ? k * ap : ap + k) : (g ? av / k : av - k), 'Compte de nouveau les tours : au départ, `n` vaut $0$ et aucun tour n\'est encore fait.']])
});
},
() => {
const t = rnd(0, 2), M = Math.random() < 0.5;
const d = cherche(() => {
if (t === 0) { const m = pick([4, 6, 8]), q = pick([4, 6, 8, 10]), p = rnd(2, 5); return { l: [`    a = randint(1, ${m})`, `    b = randint(1, ${q})`, `    return ${p} * a - b`], V: range(m).flatMap((a) => range(q).map((b) => p * a - b)), F: M ? [[p * m - q, 'Tu as pris la plus grande valeur de `a` et celle de `b`. Quand `b` augmente, le résultat diminue.'], [p * m, 'As-tu soustrait `b` ? Sa plus petite valeur n\'est pas $0$.'], [m * p - p, 'On soustrait `b`, qui est tiré à part. Quelle valeur de `b` donne le plus grand résultat ?']] : [[p - 1, 'Tu as pris la plus petite valeur de `a` et celle de `b`. Quand `b` augmente, le résultat diminue.'], [0, 'Le résultat peut être négatif : essaie avec une grande valeur de `b`.'], [-q, 'La plus petite valeur de `a` n\'est pas $0$.']], s: M ? `Le résultat est le plus grand quand \`a\` est le plus grand possible et \`b\` le plus petit possible : \`a\` vaut $${m}$ et \`b\` vaut $1$. On obtient $${p} \\times ${m} - 1 = ${p * m - 1}$.` : `Le résultat est le plus petit quand \`a\` est le plus petit possible et \`b\` le plus grand possible : \`a\` vaut $1$ et \`b\` vaut $${q}$. On obtient $${p} \\times 1 - ${q} = ${p - q}$.`, h: 'Faut-il une grande ou une petite valeur de `a` ? Et de `b` ?' }; }
if (t === 1) { const m = rnd(3, 5) * 2 - pick([0, 1]), k = rnd(2, 4), c = rnd(5, 12), f = (a) => (a % 2 ? a + c : k * a), V = range(m).map(f); return { l: [`    a = randint(1, ${m})`, '    if a % 2 == 0:', `        return ${k} * a`, '    else:', `        return a + ${c}`], V, F: M ? [[f(m), 'Tu as calculé le résultat pour la plus grande valeur de `a`. L\'autre branche peut donner davantage.'], [k * (m % 2 ? m : m - 1), 'Pour cette valeur de `a`, quelle branche est exécutée ? Teste sa parité.'], [m, 'C\'est la plus grande valeur de `a`. La fonction renvoie un résultat calculé à partir de `a`.'], [m % 2 ? m - 1 + c : m + c, 'Pour cette valeur de `a`, quelle branche est exécutée ? Teste sa parité.']] : [[f(1), 'Tu as calculé le résultat pour $a = 1$. L\'autre branche peut donner moins.'], [k, 'Pour $a = 1$, quelle branche est exécutée ? Teste sa parité.'], [1, 'C\'est la plus petite valeur de `a`. La fonction renvoie un résultat calculé à partir de `a`.']], s: `On calcule le résultat pour chaque valeur de \`a\`.${tableau([['`a`', ...range(m)], ['résultat', ...V]])}Le plus ${M ? 'grand' : 'petit'} est $${Math[M ? 'max' : 'min'](...V)}$.`, h: 'Sépare les valeurs paires et les valeurs impaires de `a`.' }; }
const m = rnd(3, 6), q = rnd(3, 8), k = pick([1, 1, 2]); return { n: true, l: [`    a = randint(1, ${m})`, `    b = randint(1, ${q})`, `    return ${k === 1 ? 'a' : '2 * a'} + b`], V: range(m).flatMap((a) => range(q).map((b) => k * a + b)), F: [[m * q, 'C\'est le nombre de tirages (`a`, `b`). Plusieurs tirages donnent le même résultat.'], [k * m + q, 'C\'est le plus grand résultat possible. Le plus petit n\'est pas $1$.'], [m + q, 'Tu as additionné le nombre de valeurs de `a` et celui de `b`. Écris plutôt le plus petit et le plus grand résultat.'], [k * m + q - k - 1, 'C\'est l\'écart entre le plus grand et le plus petit résultat. Compte les entiers, les deux compris.']], s: `Le plus petit résultat est $${k + 1}$, le plus grand est $${k === 1 ? '' : '2 \\times '}${m} + ${q} = ${k * m + q}$. Tous les entiers entre les deux sont possibles.\n\nDe $${k + 1}$ à $${k * m + q}$, il y a $${k * m + q} - ${k + 1} + 1 = ${k * m + q - k}$ entiers.`, h: 'Quel est le plus petit résultat possible ? Et le plus grand ? Tous les entiers entre les deux sont-ils possibles ?' };
}, (x) => { const V = x.V, w = x.n ? new Set(V).size : Math[M ? 'max' : 'min'](...V); return !x.n && t === 1 ? w !== V[M ? V.length - 1 : 0] : true; });
const r = d.n ? new Set(d.V).size : Math[M ? 'max' : 'min'](...d.V);
return exo({
title: 'Une fonction qui tire au hasard', skill: 'Prévoir les valeurs renvoyées par une fonction aléatoire',
statement: `L'instruction \`randint(1, n)\` donne un entier au hasard de $1$ à $n$, bornes comprises.${py('from random import randint', '', 'def jeu():', ...d.l)}${d.n ? 'On appelle `jeu()` un grand nombre de fois. Combien de résultats **différents** peut-on obtenir ?' : `Quel est le plus ${M ? 'grand' : 'petit'} nombre que l'appel \`jeu()\` peut renvoyer ?`}`, answer: String(r),
hint1: 'Écris les valeurs que `randint` peut donner. À chaque appel, le tirage recommence.', hint2: d.h, solution: d.s, fautes: ecarts(r, d.F)
});
},
() => {
const [but, prog, appel, x, ok, juste, rendu, pourquoi] = pick(FAUSSES)(), t = (y) => `\`${appel(y)}\``;
return qcm({
title: 'Choisir un essai qui révèle l\'erreur', skill: 'Tester une fonction sur des cas bien choisis',
statement: `${but}${py(...prog)}Cette fonction contient une erreur. Quel appel permet de s'en rendre compte, parce que son résultat est faux ?`, bon: t(x), faux: tire(ok, 3).map((y) => [t(y), `Compare ce que la fonction devrait renvoyer et ce qu'elle renvoie. Pour cet appel, les deux résultats sont égaux : l'erreur reste cachée.`]),
hint1: 'Pour chaque appel, trouve d\'abord le résultat attendu, sans regarder le programme.', hint2: 'Exécute ensuite la fonction ligne par ligne, et compare. Pense aux cas limites.',
solution: `${t(x)} devrait renvoyer ${mono(juste(x))}, mais la fonction renvoie ${mono(rendu(x))}.\n\n${pourquoi}\n\nLes autres appels donnent un résultat juste : ils ne montrent pas l'erreur. Un essai réussi ne prouve pas qu'un programme est correct.`
});
},
() => {
const d = cherche(() => pick(PREMIERS_TROUVES)(), (x) => x.r > 2 || Math.random() < 0.3);
return exo({
title: 'Chercher la première valeur qui convient', skill: 'Comprendre qu\'un return arrête la boucle et la fonction',
statement: `Qu'affiche ce programme ?${py(...d.p)}`, answer: String(d.r),
hint1: 'Que fait `return` dès qu\'il est exécuté ? La boucle continue-t-elle ?', hint2: 'Donne à `k` ses valeurs dans l\'ordre, et arrête-toi à la première qui rend le test vrai.',
solution: `\`return\` arrête la fonction dès que le test est vrai. La fonction renvoie donc ${d.c}.\n\n${d.s}\n\nLe programme affiche $${d.r}$.`, fautes: ecarts(d.r, d.f)
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S4"] = "e264e4";
