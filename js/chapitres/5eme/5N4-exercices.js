// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N4(tier = 1, mastery = 0) {
return this._h5_run('5N4', tier, mastery);
},
_h5_old5N4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice([
'ecriture_seule_puissance',
'tableau_base_exposant',
'cas_particuliers_0_1',
'calcul_puissance_base',
'carre_cube_vocabulaire'
]);
if (subType === 'ecriture_seule_puissance') {
const cases = [
{ base: '6', count: 4, ans: '6^4', str: '6 \\times 6 \\times 6 \\times 6' },
{ base: '9', count: 5, ans: '9^5', str: '9 \\times 9 \\times 9 \\times 9 \\times 9' },
{ base: '1,5', count: 3, ans: '1,5^3', str: '1{,}5 \\times 1{,}5 \\times 1{,}5' },
{ base: '2', count: 7, ans: '2^7', str: '2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2' },
{ base: '8', count: 2, ans: '8^2', str: '8 \\times 8' },
{ base: '10', count: 4, ans: '10^4', str: '10 \\times 10 \\times 10 \\times 10' },
{ base: '3', count: 3, ans: '3^3', str: '3 \\times 3 \\times 3' },
{ base: '4', count: 3, ans: '4^3', str: '4 \\times 4 \\times 4' }
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 1,
title: "Écrire un produit sous la forme d'une seule puissance",
statement: `Écrire le produit suivant sous la forme d'une seule puissance (saisir par exemple \`7^4\` pour $7^4$) :\n$$P = ${item.str}$$`,
type: "exact",
answer: item.ans,
hint1: `Le facteur $${item.base.replace(',', '{,}')}$ est répété $${item.count}$ fois : la notation s'écrit $${item.base.replace(',', '{,}')}^{${item.count}}$.`,
solution: `Le facteur $${item.base.replace(',', '{,}')}$ apparaît $${item.count}$ fois dans la multiplication, donc :\n$$${item.str} = ${item.ans}$$`
};
} else if (subType === 'tableau_base_exposant') {
const items = [
{ base: 5, exp: 3 },
{ base: 2, exp: 3 },
{ base: 10, exp: 3 },
{ base: 7, exp: 2 },
{ base: 4, exp: 3 },
{ base: 3, exp: 3 },
{ base: 8, exp: 2 },
{ base: 9, exp: 2 }
];
const choice = this.randChoice(items);
const askBase = Math.random() < 0.5;
const ans = askBase ? String(choice.base) : String(choice.exp);
return {
chapterId: '5N4',
tier: 1,
title: askBase ? "Identifier la base d'une puissance" : "Identifier l'exposant d'une puissance",
statement: askBase
? `Dans l'écriture $${choice.base}^{${choice.exp}}$ :\n**Quelle est la base de cette puissance ?**`
: `Dans l'écriture $${choice.base}^{${choice.exp}}$ :\n**Quel est l'exposant de cette puissance ?**`,
type: "exact",
answer: ans,
hint1: askBase
? "La base est le nombre principal que l'on multiplie par lui-même (en bas)."
: "L'exposant est le petit nombre situé en haut à droite indiquant le nombre de répétitions du facteur.",
solution: `Dans $${choice.base}^{${choice.exp}}$, la base est **${choice.base}** et l'exposant est **${choice.exp}**.`
};
} else if (subType === 'cas_particuliers_0_1') {
const items = [
{ expr: '0^2', prod: '0 \\times 0', ans: 0 },
{ expr: '0^3', prod: '0 \\times 0 \\times 0', ans: 0 },
{ expr: '1^2', prod: '1 \\times 1', ans: 1 },
{ expr: '1^3', prod: '1 \\times 1 \\times 1', ans: 1 },
{ expr: '10^2', prod: '10 \\times 10', ans: 100 },
{ expr: '10^3', prod: '10 \\times 10 \\times 10', ans: 1000 }
];
const choice = this.randChoice(items);
return {
chapterId: '5N4',
tier: 1,
title: "Carrés et cubes à connaître",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$V = ${choice.expr}$$`,
type: "exact",
answer: String(choice.ans),
hint1: `Écris le produit : $${choice.expr} = ${choice.prod}$.`,
solution: `$$${choice.expr} = ${choice.prod} = ${this._h5_n(choice.ans)}$$`
};
} else if (subType === 'calcul_puissance_base') {
const items = [
{ b: 3, e: 2, ans: 9, prod: '3 \\times 3' },
{ b: 2, e: 3, ans: 8, prod: '2 \\times 2 \\times 2' },
{ b: 4, e: 2, ans: 16, prod: '4 \\times 4' },
{ b: 4, e: 3, ans: 64, prod: '4 \\times 4 \\times 4' },
{ b: 10, e: 2, ans: 100, prod: '10 \\times 10' },
{ b: 10, e: 3, ans: 1000, prod: '10 \\times 10 \\times 10' },
{ b: 3, e: 3, ans: 27, prod: '3 \\times 3 \\times 3' },
{ b: 5, e: 2, ans: 25, prod: '5 \\times 5' }
];
const choice = this.randChoice(items);
return {
chapterId: '5N4',
tier: 1,
title: "Calcul de base d'une puissance",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$A = ${choice.b}^{${choice.e}}$$`,
type: "exact",
answer: String(choice.ans),
hint1: `Écris la multiplication répétée : $${choice.b}^{${choice.e}} = ${choice.prod}$.`,
solution: `$$${choice.b}^{${choice.e}} = ${choice.prod} = ${this._h5_n(choice.ans)}$$`
};
} else {
const items = [
{ phrase: "le carré de 6", expr: "6^2", prod: "6 \\times 6", ans: 36 },
{ phrase: "le cube de 5", expr: "5^3", prod: "5 \\times 5 \\times 5", ans: 125 },
{ phrase: "le carré de 9", expr: "9^2", prod: "9 \\times 9", ans: 81 },
{ phrase: "le carré de 7", expr: "7^2", prod: "7 \\times 7", ans: 49 },
{ phrase: "le cube de 2", expr: "2^3", prod: "2 \\times 2 \\times 2", ans: 8 },
{ phrase: "le carré de 8", expr: "8^2", prod: "8 \\times 8", ans: 64 },
{ phrase: "le cube de 3", expr: "3^3", prod: "3 \\times 3 \\times 3", ans: 27 },
{ phrase: "le carré de 11", expr: "11^2", prod: "11 \\times 11", ans: 121 }
];
const choice = this.randChoice(items);
return {
chapterId: '5N4',
tier: 1,
title: "Écrire sous forme de puissance puis calculer",
statement: `Écrire sous la forme d'une puissance, puis calculer la valeur exacte :\n**Calculer ${choice.phrase} :**`,
type: "exact",
answer: String(choice.ans),
hint1: `« Le carré » correspond à l'exposant 2, « le cube » correspond à l'exposant 3 : $${choice.expr} = ${choice.prod}$.`,
solution: `1. Écriture : $${choice.expr}$.\n2. Calcul : $${choice.expr} = ${choice.prod} = ${choice.ans}$.`
};
}
} else if (t === 2) {
const subType = this.randChoice([
'carre_1_a_12',
'retrouver_nombre_carre',
'priorite_carre_somme',
'priorite_puiss2_3'
]);
if (subType === 'carre_1_a_12') {
const n = this.randInt(0, 12);
const ans = n * n;
return {
chapterId: '5N4',
tier: 2,
title: "Table des carrés de 0 à 12 (à connaître par cœur)",
statement: `Calculer de tête la valeur exacte du carré de $${n}$ :\n$$C = ${n}^2$$`,
type: "exact",
answer: String(ans),
hint1: `Multiplie $${n}$ par lui-même : $${n} \\times ${n}$.`,
solution: `D'après la table des carrés de 0 à 12 :\n$$${n}^2 = ${n} \\times ${n} = ${ans}$$`
};
} else if (subType === 'retrouver_nombre_carre') {
const cases = [
{ sq: 36, ans: 6 },
{ sq: 64, ans: 8 },
{ sq: 81, ans: 9 },
{ sq: 121, ans: 11 },
{ sq: 144, ans: 12 },
{ sq: 25, ans: 5 },
{ sq: 49, ans: 7 },
{ sq: 100, ans: 10 },
{ sq: 16, ans: 4 },
{ sq: 9, ans: 3 },
{ sq: 4, ans: 2 }
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 2,
title: "Retrouver le nombre positif dont le carré est donné",
statement: `Retrouver le nombre positif $x$ dont le carré est $${item.sq}$ :\n$$x^2 = ${item.sq}$$`,
type: "exact",
answer: String(item.ans),
hint1: `Quel nombre positif multiplié par lui-même donne $${item.sq}$ ? Regarde la table des carrés de 0 à 12.`,
solution: `Comme $${item.ans} \\times ${item.ans} = ${item.sq}$, le nombre positif cherché est :\n$$x = ${item.ans}$$`
};
} else if (subType === 'priorite_carre_somme') {
const a = this.randInt(2, 9);
const b = this.randInt(2, 6);
const ans = a + b * b;
return {
chapterId: '5N4',
tier: 2,
title: "Priorités opératoires avec les puissances : a + b²",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$E = ${a} + ${b}^2$$`,
type: "exact",
answer: String(ans),
hint1: `La puissance est prioritaire sur l'addition : calcule d'abord $${b}^2 = ${b * b}$, puis additionne $${a}$.`,
solution: `1. Puissance prioritaire : $${b}^2 = ${b * b}$.\n2. Somme : $E = ${a} + ${b * b} = ${ans}$.`
};
} else {
const k = this.randInt(2, 5);
const base = this.randInt(2, 5);
const exp = this.randChoice([2, 3]);
const pVal = Math.pow(base, exp);
const ans = k * pVal;
return {
chapterId: '5N4',
tier: 2,
title: "Priorités : produit avec un carré ou un cube",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$P = ${k} \\times ${base}^${exp}$$`,
type: "exact",
answer: String(ans),
hint1: `Attention : la puissance s'applique avant la multiplication ! Calcule d'abord $${base}^${exp} = ${pVal}$, puis multiplie par $${k}$.`,
solution: `$$P = ${k} \\times ${base}^${exp} = ${k} \\times ${pVal} = ${ans}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice([
'comparaison_puissances',
'vrai_faux_puissances',
'calcul_combine_puissances'
]);
if (subType === 'comparaison_puissances') {
const cases = [
{ leftExpr: '2^3', leftVal: 8, rightExpr: '3^2', rightVal: 9, comp: '<' },
{ leftExpr: '4^2', leftVal: 16, rightExpr: '2 \\times 8', rightVal: 16, comp: '=' },
{ leftExpr: '5^2', leftVal: 25, rightExpr: '2 \\times 5', rightVal: 10, comp: '>' },
{ leftExpr: '10^2', leftVal: 100, rightExpr: '100', rightVal: 100, comp: '=' },
{ leftExpr: '6^2', leftVal: 36, rightExpr: '6 \\times 2', rightVal: 12, comp: '>' },
{ leftExpr: '3^3', leftVal: 27, rightExpr: '3 \\times 3', rightVal: 9, comp: '>' },
{ leftExpr: '4^3', leftVal: 64, rightExpr: '8^2', rightVal: 64, comp: '=' },
{ leftExpr: '1^3', leftVal: 1, rightExpr: '1^2', rightVal: 1, comp: '=' }
];
const rn = (a, b) => this.randInt(a, b), F = x => this._h5_n(x);
const cmp = (l, r) => (l < r ? '<' : l > r ? '>' : '=');
const mk = (le, lv, re, rv) => (this.randInt(0, 1)
? { leftExpr: le, leftVal: F(lv), rightExpr: re, rightVal: F(rv), comp: cmp(lv, rv) }
: { leftExpr: re, leftVal: F(rv), rightExpr: le, rightVal: F(lv), comp: cmp(rv, lv) });
const gen = [
() => cases[rn(0, cases.length - 1)],
() => { const a = rn(2, 7), b = rn(2, 7), n = rn(2, 3), m = rn(2, 3); return mk(`${a}^${n}`, a ** n, `${b}^${m}`, b ** m); },
() => { const a = rn(2, 12); return mk(`${a}^2`, a * a, `2 \\times ${a}`, 2 * a); },
() => { const a = rn(2, 6); return mk(`${a}^3`, a ** 3, `3 \\times ${a}`, 3 * a); },
() => { const k = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]); return mk(`${F(k / 10)}^2`, k * k / 100, F(k / 10), k / 10); },
() => { const n = rn(2, 3), z = n + rn(-1, 1); return mk(`10^${n}`, 10 ** n, F(10 ** z), 10 ** z); },
() => { const a = rn(0, 6); return mk(`${a}^2`, a * a, `${a}^3`, a ** 3); }
];
const item = this.randChoice(gen)();
const correctSymbol = item.comp === '<' ? '$<$' : (item.comp === '>' ? '$>$' : '$=$');
const opts = ['$<$', '$>$', '$=$'];
return {
chapterId: '5N4',
tier: 3,
title: "Comparer deux puissances avec <, > ou =",
statement: `Comparer les deux nombres suivants. Choisir le bon symbole pour compléter :\n$$${item.leftExpr} \\dots ${item.rightExpr}$$`,
type: "mcq",
options: opts,
answer: correctSymbol,
correctIndex: opts.indexOf(correctSymbol),
hint1: `Calcule la valeur de gauche ($${item.leftExpr}$) et la valeur de droite ($${item.rightExpr}$) séparément.`,
solution: `1. Membre de gauche : $${item.leftExpr} = ${item.leftVal}$.\n2. Membre de droite : $${item.rightExpr} = ${item.rightVal}$.\nComme $${item.leftVal} ${item.comp} ${item.rightVal}$, on a : **$${item.leftExpr} ${item.comp} ${item.rightExpr}$**.`
};
} else if (subType === 'vrai_faux_puissances') {
const cases = [
{
aff: "« $2^3 = 6$ »",
ans: "faux",
just: "$2^3 = 2 \\times 2 \\times 2 = 8 \\neq 6$ (on ne multiplie pas la base par l'exposant !)."
},
{
aff: "« $0^2 = 0$ »",
ans: "vrai",
just: "$0^2 = 0 \\times 0 = 0$."
},
{
aff: "« Le carré de 8 est égal au double de 8 »",
ans: "faux",
just: "Le carré de 8 vaut $8^2 = 64$, alors que le double de 8 vaut $2 \\times 8 = 16$. Or $64 \\neq 16$."
},
{
aff: "« $10^3 = 1\\,000$ »",
ans: "vrai",
just: "$10^3 = 10 \\times 10 \\times 10 = 1\\,000$."
},
{
aff: "« $3^2 = 6$ »",
ans: "faux",
just: "$3^2 = 3 \\times 3 = 9 \\neq 6$."
},
{
aff: "« Le cube de 4 vaut 64 »",
ans: "vrai",
just: "$4^3 = 4 \\times 4 \\times 4 = 64$."
}
];
const rn = (a, b) => this.randInt(a, b), F = x => this._h5_n(x);
const vf = (aff, ok, just) => ({ aff, ans: ok ? 'vrai' : 'faux', just });
const gen = [
() => cases[rn(0, cases.length - 1)],
() => { const a = rn(2, 6), n = rn(2, 3), w = this.randInt(0, 1) ? a ** n : a * n;
return vf(`$${a}^${n} = ${F(w)}$`, w === a ** n, `$${a}^${n} = ${Array(n).fill(a).join(' \\times ')} = ${F(a ** n)}$${w === a ** n ? '' : ` et non $${a} \\times ${n} = ${F(a * n)}$`}.`); },
() => { const a = rn(3, 12), w = this.randInt(0, 1) ? a * a : 2 * a;
return vf(`Le carré de ${a} est égal à ${F(w)}`, w === a * a, `Le carré de ${a} vaut $${a}^2 = ${a} \\times ${a} = ${F(a * a)}$${w === a * a ? '' : ` ; $${F(2 * a)}$ est le double de ${a}`}.`); },
() => { const n = rn(2, 3), z = n + this.randChoice([0, 0, -1, 1]);
return vf(`$10^${n} = ${F(10 ** z)}$`, z === n, `$10^${n}$ s'écrit avec un 1 suivi de ${n} zéros : $10^${n} = ${F(10 ** n)}$.`); },
() => { const a = rn(0, 1), e = rn(2, 3), w = this.randChoice([0, 1, e]);
return vf(`$${a}^${e} = ${w}$`, w === a ** e, `$${a}^${e} = ${Array(e).fill(a).join(' \\times ')} = ${a ** e}$.`); },
() => { const a = rn(2, 5), w = this.randInt(0, 1) ? a ** 3 : 3 * a;
return vf(`Le cube de ${a} vaut ${F(w)}`, w === a ** 3, `Le cube de ${a} vaut $${a}^3 = ${a} \\times ${a} \\times ${a} = ${F(a ** 3)}$.`); }
];
const item = this.randChoice(gen)();
const correctText = item.ans === 'vrai' ? 'Vrai' : 'Faux';
const opts = ['Vrai', 'Faux'];
return {
chapterId: '5N4',
tier: 3,
title: "Vrai ou Faux ? (Justification par le calcul)",
statement: `L'affirmation suivante est-elle vraie ou fausse ?\n> **« ${item.aff.replace(/^« | »$/g, '')} »**`,
type: "mcq",
options: opts,
answer: correctText,
correctIndex: opts.indexOf(correctText),
hint1: "Effectue le calcul exact au brouillon avant de répondre.",
solution: `L'affirmation est **${item.ans === 'vrai' ? 'VRAIE' : 'FAUSSE'}**.\n*Justification* : ${item.just}`
};
} else {
const cases = [
{ expr: '2^3 + 3^2', step: '8 + 9', ans: 17 },
{ expr: '5^2 - 4^2', step: '25 - 16', ans: 9 },
{ expr: '2^3 \\times 5 - 10', step: '8 \\times 5 - 10 = 40 - 10', ans: 30 },
{ expr: '3^3 - 4^2', step: '27 - 16', ans: 11 },
{ expr: '10^2 - 6^2', step: '100 - 36', ans: 64 },
{ expr: '2^3 + 5^2', step: '8 + 25', ans: 33 }
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 3,
title: "Calcul combiné avec des puissances",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$C = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Calcule chaque puissance en priorité, puis effectue les multiplications/additions/soustractions.",
solution: `1. Calcul des puissances : $${item.step}$.\n2. Résultat final : $$C = ${item.ans}$$`
};
}
} else {
const subType = this.randChoice([
'priorite_parentheses_carre',
'priorite_double_produit',
'priorite_quotient_fraction',
'priorite_imbriquee'
]);
if (subType === 'priorite_parentheses_carre') {
const cases = [
{
expr: '(15 - 3^2)^2 + 2 \\times 4^2',
ans: 68,
steps: [
"Puissance intérieure : $3^2 = 9$.",
"Parenthèses : $15 - 9 = 6$.",
"Puissances : $6^2 = 36$ et $4^2 = 16$.",
"Multiplication : $2 \\times 16 = 32$.",
"Addition finale : $36 + 32 = 68$."
]
},
{
expr: '(10 - 2^3)^3 + 5 \\times 3^2',
ans: 53,
steps: [
"Puissance intérieure : $2^3 = 8$.",
"Parenthèses : $10 - 8 = 2$.",
"Puissances : $2^3 = 8$ et $3^2 = 9$.",
"Multiplication : $5 \\times 9 = 45$.",
"Addition finale : $8 + 45 = 53$."
]
},
{
expr: '4 \\times (2 + 3)^2 - 3 \\times 2^3',
ans: 76,
steps: [
"Parenthèses : $2 + 3 = 5$.",
"Puissances : $5^2 = 25$ et $2^3 = 8$.",
"Multiplications : $4 \\times 25 = 100$ et $3 \\times 8 = 24$.",
"Soustraction finale : $100 - 24 = 76$."
]
},
{
expr: '(7 - 2^2)^3 - 2 \\times 3^2',
ans: 9,
steps: [
"Puissance intérieure : $2^2 = 4$.",
"Parenthèses : $7 - 4 = 3$.",
"Puissances : $3^3 = 27$ et $3^2 = 9$.",
"Multiplication : $2 \\times 9 = 18$.",
"Soustraction finale : $27 - 18 = 9$."
]
}
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 4,
title: "Priorités opératoires : parenthèses et puissances",
statement: `Calculer la valeur exacte de l'expression suivante en respectant scrupuleusement les priorités opératoires :\n$$A = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Rappel des priorités : 1) Parenthèses (en calculant les puissances à l'intérieur), 2) Puissances extérieures, 3) Multiplications, 4) Additions/Soustractions.",
solution: `Détail étape par étape :\n${item.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}\n**Résultat final : $A = ${item.ans}$**`
};
} else if (subType === 'priorite_double_produit') {
const cases = [
{
expr: '7 \\times 2^3 - 3 \\times 4^2',
ans: 8,
steps: "1. Puissances prioritaires : $2^3 = 8$ et $4^2 = 16$.\n2. Multiplications : $7 \\times 8 = 56$ et $3 \\times 16 = 48$.\n3. Soustraction : $56 - 48 = 8$."
},
{
expr: '4 \\times 3^3 - 2 \\times 5^2',
ans: 58,
steps: "1. Puissances prioritaires : $3^3 = 27$ et $5^2 = 25$.\n2. Multiplications : $4 \\times 27 = 108$ et $2 \\times 25 = 50$.\n3. Soustraction : $108 - 50 = 58$."
},
{
expr: '2^3 \\times 3^2 - 4 \\times 2^3',
ans: 40,
steps: "1. Puissances prioritaires : $2^3 = 8$ et $3^2 = 9$.\n2. Multiplications : $8 \\times 9 = 72$ et $4 \\times 8 = 32$.\n3. Soustraction : $72 - 32 = 40$."
},
{
expr: '7 \\times 2^3 + 3 \\times 4^2',
ans: 104,
steps: "1. Puissances prioritaires : $2^3 = 8$ et $4^2 = 16$.\n2. Multiplications : $7 \\times 8 = 56$ et $3 \\times 16 = 48$.\n3. Addition : $56 + 48 = 104$."
},
{
expr: '10^3 - 4 \\times 5^3',
ans: 500,
steps: "1. Puissances prioritaires : $10^3 = 1\\,000$ et $5^3 = 125$.\n2. Multiplication : $4 \\times 125 = 500$.\n3. Soustraction : $1\\,000 - 500 = 500$."
},
{
expr: '3 \\times 10^2 - 2 \\times 4^3',
ans: 172,
steps: "1. Puissances prioritaires : $10^2 = 100$ et $4^3 = 64$.\n2. Multiplications : $3 \\times 100 = 300$ et $2 \\times 64 = 128$.\n3. Soustraction : $300 - 128 = 172$."
}
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 4,
title: "Priorités opératoires : produits de puissances",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$B = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Calcule d'abord TOUTES les puissances, puis effectue les multiplications, et termine par la soustraction ou l'addition.",
solution: `${item.steps}\n**Résultat final : $B = ${item.ans}$**`
};
} else if (subType === 'priorite_quotient_fraction') {
const cases = [
{
expr: '\\frac{6^2 + 8^2}{5 \\times 2^2}',
ans: 5,
steps: "$$C = \\frac{6^2 + 8^2}{5 \\times 2^2} = \\frac{36 + 64}{5 \\times 4} = \\frac{100}{20} = 5$$"
},
{
expr: '\\frac{5^2 - 3^2}{2^3}',
ans: 2,
steps: "$$C = \\frac{5^2 - 3^2}{2^3} = \\frac{25 - 9}{8} = \\frac{16}{8} = 2$$"
},
{
expr: '\\frac{10^2 - 4^3}{3 \\times 2^2}',
ans: 3,
steps: "$$C = \\frac{10^2 - 4^3}{3 \\times 2^2} = \\frac{100 - 64}{3 \\times 4} = \\frac{36}{12} = 3$$"
},
{
expr: '\\frac{7^2 - 1}{4^2}',
ans: 3,
steps: "$$C = \\frac{7^2 - 1}{4^2} = \\frac{49 - 1}{16} = \\frac{48}{16} = 3$$"
},
{
expr: '\\frac{9^2 - 1}{2 \\times 5}',
ans: 8,
steps: "$$C = \\frac{9^2 - 1}{2 \\times 5} = \\frac{81 - 1}{10} = \\frac{80}{10} = 8$$"
},
{
expr: '\\frac{4^3 - 4}{2 \\times 3}',
ans: 10,
steps: "$$C = \\frac{4^3 - 4}{2 \\times 3} = \\frac{64 - 4}{6} = \\frac{60}{6} = 10$$"
}
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 4,
title: "Écriture fractionnaire et puissances",
statement: `Calculer la valeur exacte du quotient suivant :\n$$C = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Le trait de fraction agit comme des parenthèses : calcule en gardant la fraction entière à chaque étape.",
solution: `${item.steps}\n**Résultat final : $C = ${item.ans}$**`
};
} else {
const cases = [
{
expr: '100 - 2 \\times (5^2 - 3^2) + 3 \\times 2^3',
ans: 92,
steps: "1. Parenthèses : $(5^2 - 3^2) = (25 - 9) = 16$.\n2. Puissance isolée : $2^3 = 8$.\n3. Multiplications : $2 \\times 16 = 32$ et $3 \\times 8 = 24$.\n4. Calcul de gauche à droite : $100 - 32 + 24 = 68 + 24 = 92$."
},
{
expr: '4 \\times (4^2 - 2^3) - (3^2 - 2^2)^2',
ans: 7,
steps: "1. Première parenthèse : $4^2 - 2^3 = 16 - 8 = 8$.\n2. Seconde parenthèse : $3^2 - 2^2 = 9 - 4 = 5$, puis au carré : $5^2 = 25$.\n3. Multiplication : $4 \\times 8 = 32$.\n4. Soustraction : $32 - 25 = 7$."
},
{
expr: '(4^2 - 6) \\times (3^3 - 5^2)',
ans: 20,
steps: "1. Première parenthèse : $4^2 - 6 = 16 - 6 = 10$.\n2. Deuxième parenthèse : $3^3 - 5^2 = 27 - 25 = 2$.\n3. Multiplication : $10 \\times 2 = 20$."
},
{
expr: '2 \\times (11^2 - 10^2) - 3 \\times 2^3',
ans: 18,
steps: "1. Parenthèses : $11^2 - 10^2 = 121 - 100 = 21$.\n2. Puissance isolée : $2^3 = 8$.\n3. Multiplications : $2 \\times 21 = 42$ et $3 \\times 8 = 24$.\n4. Soustraction : $42 - 24 = 18$."
},
{
expr: '5 \\times (2^3 + 1) - 2 \\times (3^2 + 1)',
ans: 25,
steps: "1. Parenthèses : $(2^3 + 1) = (8 + 1) = 9$ et $(3^2 + 1) = (9 + 1) = 10$.\n2. Multiplications : $5 \\times 9 = 45$ et $2 \\times 10 = 20$.\n3. Soustraction : $45 - 20 = 25$."
},
{
expr: '(10^2 - 6^2) \\div (2^3 - 4) + 5^2',
ans: 41,
steps: "1. Parenthèses : $10^2 - 6^2 = 100 - 36 = 64$ et $2^3 - 4 = 8 - 4 = 4$.\n2. Division prioritaire : $64 \\div 4 = 16$.\n3. Puissance : $5^2 = 25$.\n4. Addition : $16 + 25 = 41$."
}
];
const item = this.randChoice(cases);
return {
chapterId: '5N4',
tier: 4,
title: "Enchaînement complexe avec puissances et parenthèses",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$D = ${item.expr}$$`,
type: "exact",
answer: String(item.ans),
hint1: "Respecte l'ordre : 1) Parenthèses, 2) Puissances, 3) Multiplications et Divisions, 4) Additions et Soustractions de gauche à droite.",
solution: `${item.steps}\n**Résultat final : $D = ${item.ans}$**`
};
}
}
},
_h5_cfg5N4() {
const DEF = "**Définition** : $a^2 = a \\times a$ se lit « $a$ au carré » et $a^3 = a \\times a \\times a$ se lit « $a$ au cube » ; $a$ est la base, le petit nombre écrit en haut à droite est l'exposant.";
const PRI = "**Priorités** : on calcule d'abord les parenthèses, puis les **carrés et les cubes**, puis les multiplications et divisions, enfin les additions et soustractions.";
return {
old: [3, 3, 2, 2],
ban: /seule puissance/,
force1: /Retrouver le nombre positif|Vrai ou Faux/,
h1: [
[/Écrire sous forme de puissance puis calculer/, "« Le carré » correspond à l'exposant 2 et « le cube » à l'exposant 3 : écris la multiplication répétée."],
[/Carrés et cubes à connaître/, "Écris le produit de facteurs égaux, puis calcule-le."],
[/Calcul de base/, "Écris la multiplication répétée correspondant à la puissance, puis calcule-la de proche en proche."],
[/exposant/, "L'exposant est le petit nombre écrit en haut à droite."],
[/base/, "La base est le nombre qui est multiplié par lui-même."],
[/Table des carrés/, "Multiplie le nombre par lui-même (table de multiplication)."],
[/Retrouver le nombre positif/, "Parcours mentalement la table des carrés : quel nombre, multiplié par lui-même, donne le nombre de l'énoncé ?"],
[/produit avec un carré ou un cube/, "Calcule d'abord la puissance, puis effectue la multiplication."],
[/a \+ b²/, "Calcule d'abord le carré, puis effectue l'addition."],
[/Calcul combiné/, "Calcule chaque puissance séparément, puis effectue l'opération qui les relie."],
[/Comparer deux puissances/, "Calcule séparément chacun des deux membres, puis compare les résultats."],
[/Vrai ou Faux/, "Effectue le calcul au brouillon en écrivant la multiplication répétée, puis compare avec l'affirmation."],
[/produits de puissances/, "Calcule d'abord toutes les puissances, puis les multiplications, et termine par l'addition ou la soustraction."],
[/parenthèses et puissances/, "Commence par les parenthèses, élève ensuite au carré, puis calcule les autres puissances avant les multiplications."],
[/Enchaînement complexe/, "Calcule le contenu de chaque parenthèse (puissances d'abord), puis termine en respectant les priorités."],
[/Écriture fractionnaire/, "Calcule séparément le numérateur et le dénominateur, puis divise."]
],
h2: [
[/Retrouver le nombre positif|Table des carrés/, "**Carré d'un nombre** : $a^2 = a \\times a$. Les carrés des entiers jusqu'à douze sont à connaître par cœur (on les retrouve grâce aux tables de multiplication)."],
[/Carrés et cubes à connaître/, "Dans le produit écrit à l'indice 1 : si un facteur vaut $0$, le produit vaut $0$ ; multiplier par $1$ ne change pas un nombre ; multiplier par $10$ ajoute un zéro à droite d'un entier."],
[/Priorités|Calcul combiné|Enchaînement|fractionnaire/, PRI]
],
h2def: [DEF, DEF, DEF, PRI],
f: {
1: ['carre_cube_calc', 'ecrire_carre_cube'],
2: ['ecrire_carre_cube', 'decimal_carre', 'aire_carre', 'cube_volume'],
3: ['carre_ou_cube', 'valeur_litterale', 'somme_carres', 'encadrer_carre', 'decimal_carre'],
4: ['cubes', 'encadrer_carre', 'parentheses_puissance', 'decimal_cube', 'deux_ecritures', 'papl']
}
};
},
_h5_gen5N4(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const DEF = "**Définition** : $a^2 = a \\times a$ (« $a$ au carré ») et $a^3 = a \\times a \\times a$ (« $a$ au cube »).";
const rep = (a, n) => Array(n).fill(a).join(' \\times ');
const virgule2 = k => `Calcule $${k} \\times ${k}$ sans la virgule, puis place la virgule : le résultat a deux chiffres après la virgule.`;
const virgule3 = k => `Calcule $${k} \\times ${k} \\times ${k}$ sans la virgule, puis place la virgule : le résultat a trois chiffres après la virgule.`;
if (fam === 'papl') fam = this.randChoice(['doublement', 'triplement', 'seuil_puissance']);
if (fam === 'carre_cube_calc') {
const cube = R(0, 2) === 0, a = cube ? this.randChoice([0, 1, 2, 3, 4, 5, 10]) : R(0, 12), n = cube ? 3 : 2, v = a ** n;
return this._h5_q({
title: cube ? 'Calculer un cube' : 'Calculer un carré',
statement: `Calculer :\n$$${a}^{${n}}$$`,
answer: String(v),
hint1: `Écris $${a}^{${n}}$ comme un produit de $${n}$ facteurs égaux à $${a}$.`,
hint2: DEF + " Attention : on ne multiplie pas le nombre par l'exposant.",
solution: `**Étape 1** : $${a}^{${n}} = ${rep(a, n)}$.\n${cube ? `**Étape 2** : de proche en proche : $${a} \\times ${a} = ${a * a}$, puis $${a * a} \\times ${a} = ${N(v)}$.\n` : ''}**Conclusion** : $${a}^{${n}} = ${N(v)}$.`,
_v: { k: '5N4.pow', a, n }
});
}
if (fam === 'ecrire_carre_cube') {
const cube = R(0, 2) === 0, b = cube ? this.randChoice([2, 3, 4, 5, 10]) : R(2, 12), n = cube ? 3 : 2, v = b ** n;
return this._h5_q({
title: cube ? 'Écrire un nombre comme un cube' : 'Écrire un nombre comme un carré',
statement: `Compléter avec le nombre positif $x$ :\n$$${N(v)} = x^{${n}}$$`,
answer: String(b),
hint1: `Cherche le nombre positif $x$ tel que $${cube ? 'x \\times x \\times x' : 'x \\times x'} = ${N(v)}$.`,
hint2: cube ? `Essaie des valeurs de $x$ : calcule $x^3$ et compare le résultat à $${N(v)}$.` : `Récite la table des carrés jusqu'à trouver $${N(v)}$.`,
solution: `**Étape 1** : $${rep(b, n)} = ${N(v)}$.\n**Conclusion** : $${N(v)} = ${b}^{${n}}$, donc $x = ${b}$.`,
_v: cube ? { k: '5N4.cbrt', V: v } : { k: '5N4.side', A: v }
});
}
if (fam === 'decimal_carre') {
const k = this.randChoice([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]), a = k / 10, v = k * k / 100;
return this._h5_q({
title: "Carré d'un nombre décimal",
statement: `Calculer :\n$$${N(a)}^2$$`,
answer: this._h5_a(v),
hint1: `Écris le produit $${N(a)} \\times ${N(a)}$.`,
hint2: virgule2(k),
solution: `**Étape 1** : $${N(a)}^2 = ${N(a)} \\times ${N(a)}$.\n**Étape 2** : $${k} \\times ${k} = ${k * k}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a deux.\n**Conclusion** : $${N(a)}^2 = ${N(v)}$.`,
_v: { k: '5N4.decp', K: k, n: 2 }
});
}
if (fam === 'decimal_cube') {
const k = this.randChoice([1, 2, 3, 4, 5, 6, 11, 12, 15]), a = k / 10, v = k * k * k / 1000;
return this._h5_q({
title: "Cube d'un nombre décimal",
statement: `Calculer :\n$$${N(a)}^3$$`,
answer: this._h5_a(v),
hint1: `Écris le produit $${N(a)} \\times ${N(a)} \\times ${N(a)}$.`,
hint2: virgule3(k),
solution: `**Étape 1** : $${N(a)}^3 = ${rep(N(a), 3)}$.\n**Étape 2** : $${rep(k, 3)} = ${N(k * k * k)}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a trois.\n**Conclusion** : $${N(a)}^3 = ${N(v)}$.`,
_v: { k: '5N4.decp', K: k, n: 3 }
});
}
if (fam === 'carre_ou_cube') {
const T = { carre: [4, 9, 16, 25, 36, 49, 81, 100, 121, 144], cube: [8, 27, 125, 216, 1000], deux: [64], aucun: [12, 18, 20, 30, 32, 45, 50, 60, 72, 80, 90, 150] };
const n = this.randChoice(T[this.randChoice(['carre', 'carre', 'cube', 'cube', 'aucun', 'aucun', 'deux'])]);
let s = 0; while ((s + 1) ** 2 <= n) s++;
let c = 0; while ((c + 1) ** 3 <= n) c++;
const isC = s * s === n, isK = c ** 3 === n;
const lc = isC ? `$${N(n)} = ${s}^2$ : c'est un carré.` : `$${s}^2 = ${N(s * s)}$ et $${s + 1}^2 = ${N((s + 1) ** 2)}$ : $${N(n)}$ est strictement compris entre deux carrés consécutifs, ce n'est pas le carré d'un entier.`;
const lk = isK ? `$${N(n)} = ${c}^3$ : c'est un cube.` : `$${c}^3 = ${N(c ** 3)}$ et $${c + 1}^3 = ${N((c + 1) ** 3)}$ : $${N(n)}$ est strictement compris entre deux cubes consécutifs, ce n'est pas le cube d'un entier.`;
const O = ['Un carré seulement', 'Un cube seulement', 'À la fois un carré et un cube', 'Ni un carré, ni un cube'];
const good = isC && isK ? O[2] : isC ? O[0] : isK ? O[1] : O[3];
return this._h5_mcq({
title: 'Un carré, un cube, ou les deux ?',
statement: `Le nombre $${N(n)}$ est-il le carré d'un nombre entier, le cube d'un nombre entier, les deux, ou aucun des deux ?`,
hint1: 'Récite la liste des carrés de 0 à 12, puis calcule les cubes de 2, 3, 4, 5, 6 et 10.',
hint2: `Essaie d'écrire $${N(n)}$ comme un produit de deux facteurs égaux, puis comme un produit de trois facteurs égaux.`,
solution: `**Étape 1** : ${lc}\n**Étape 2** : ${lk}\n**Conclusion** : ${good.charAt(0).toLowerCase() + good.slice(1)}.`,
_v: { k: '5N4.ccq', n }
}, good, O.filter(o => o !== good), 4);
}
if (fam === 'valeur_litterale') {
const n = R(0, 2) === 0 ? 3 : 2, a = R(2, 5), x = n === 3 ? R(2, 4) : R(2, 6), p = x ** n, s = R(0, 1) ? 1 : -1;
let c; do { c = R(1, 9); } while (a * p + s * c <= 0);
const v = a * p + s * c, op = s > 0 ? '+' : '-';
return this._h5_q({
title: "Valeur d'une expression avec un carré ou un cube",
statement: `Calculer la valeur de l'expression suivante pour $x = ${x}$ :\n$$A = ${a}x^{${n}} ${op} ${c}$$`,
answer: String(v),
hint1: `Remplace $x$ par $${x}$ : la puissance se calcule avant la multiplication.`,
hint2: `$${x}^{${n}} = ${p}$ : il reste à multiplier par $${a}$, puis à ${s > 0 ? 'ajouter' : 'soustraire'} $${c}$.`,
solution: `**Étape 1** : on remplace $x$ par $${x}$ : $A = ${a} \\times ${x}^{${n}} ${op} ${c}$.\n**Étape 2** : la puissance d'abord : $${x}^{${n}} = ${p}$.\n**Étape 3** : $A = ${a} \\times ${p} ${op} ${c} = ${a * p} ${op} ${c} = ${N(v)}$.\n**Conclusion** : $A = ${N(v)}$.`,
_v: { k: '5N4.litt', a, x, n, c, s }
});
}
if (fam === 'parentheses_puissance') {
const a = R(2, 5), b = R(2, 5), par = R(0, 1) === 1;
let c; do { c = R(1, 9); } while ((par ? (a * b) ** 2 : a * b * b) - c <= 0);
const v = (par ? (a * b) ** 2 : a * b * b) - c;
return this._h5_q({
title: 'Priorités : carré et parenthèses',
statement: `Calculer :\n$$E = ${par ? `(${a} \\times ${b})^2` : `${a} \\times ${b}^2`} - ${c}$$`,
answer: String(v),
hint1: par ? 'Les parenthèses d\'abord : calcule le produit, puis élève le résultat au carré.' : `Le carré d'abord : il ne porte que sur $${b}$, pas sur le produit.`,
hint2: par ? `$${a} \\times ${b} = ${a * b}$ : il reste à élever ce nombre au carré, puis à soustraire $${c}$.` : `$${b}^2 = ${b * b}$ : il reste à multiplier par $${a}$, puis à soustraire $${c}$.`,
solution: par
? `**Étape 1** : parenthèses : $${a} \\times ${b} = ${a * b}$.\n**Étape 2** : carré : $${a * b}^2 = ${N((a * b) ** 2)}$.\n**Étape 3** : $E = ${N((a * b) ** 2)} - ${c} = ${N(v)}$.\n**Conclusion** : $E = ${N(v)}$.`
: `**Étape 1** : carré : $${b}^2 = ${b * b}$.\n**Étape 2** : produit : $${a} \\times ${b * b} = ${a * b * b}$.\n**Étape 3** : $E = ${a * b * b} - ${c} = ${N(v)}$.\n**Conclusion** : $E = ${N(v)}$.`,
_v: { k: '5N4.par', a, b, c, p: par }
});
}
if (fam === 'deux_ecritures') {
const [v, s, c] = this.randChoice([[64, 8, 4], [729, 27, 9], [4096, 64, 16]]), askY = R(0, 1) === 1, V = N(v), L = askY ? 'y' : 'x';
return this._h5_q({
title: 'Un nombre à la fois carré et cube',
statement: askY ? `Compléter avec le nombre positif $y$ :\n$$${V} = ${s}^2 = y^3$$` : `Compléter avec le nombre positif $x$ :\n$$${V} = x^2 = ${c}^3$$`,
answer: String(askY ? c : s),
hint1: `Cherche le nombre positif $${L}$ tel que $${askY ? 'y \\times y \\times y' : 'x \\times x'} = ${V}$.`,
hint2: `Essaie des valeurs de $${L}$ : calcule $${L}^${askY ? 3 : 2}$, puis augmente ou diminue $${L}$ selon le résultat.`,
solution: `**Étape 1** : $${s} \\times ${s} = ${V}$, donc $${V} = ${s}^2$.\n**Étape 2** : $${c} \\times ${c} \\times ${c} = ${V}$, donc $${V} = ${c}^3$.\n**Conclusion** : $${L} = ${askY ? c : s}$.`,
_v: askY ? { k: '5N4.cbrt', V: v } : { k: '5N4.side', A: v }
});
}
if (fam === 'aire_carre') {
if (Math.random() < 0.35) {
const k = this.randChoice([3, 5, 6, 8, 11, 12, 15, 25]), l = k / 10, A = k * k / 100;
return this._h5_q({
title: "Aire d'un carré de côté décimal",
statement: `Un carreau de faïence carré a un côté de $${N(l)}$ dm.\n**Quelle est son aire (en dm²) ?**`,
answer: this._h5_a(A),
hint1: "L'aire d'un carré s'obtient en multipliant le côté par lui-même.",
hint2: virgule2(k),
solution: `**Étape 1** : $\\mathcal{A} = ${N(l)}^2 = ${N(l)} \\times ${N(l)}$.\n**Étape 2** : $${k} \\times ${k} = ${k * k}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a deux.\n**Conclusion** : $\\mathcal{A} = ${N(A)}$ dm².`,
_v: { k: '5N4.decp', K: k, n: 2 }
});
}
const c = R(2, 12);
if (Math.random() < 0.5) return this._h5_q({
title: "Aire d'un carré",
statement: `Un carreau de faïence carré a un côté de $${c}$ cm.\n**Quelle est son aire (en cm²) ?**`,
answer: String(c * c),
hint1: "L'aire d'un carré s'obtient en multipliant le côté par lui-même.",
hint2: "**Aire du carré** : $\\mathcal{A} = c \\times c = c^2$.",
solution: `**Étape 1** : $\\mathcal{A} = ${c}^2 = ${c} \\times ${c}$.\n**Conclusion** : $\\mathcal{A} = ${c * c}$ cm².`,
_v: { k: '5N4.sq', c }
});
return this._h5_q({
title: "Côté d'un carré d'aire donnée",
statement: `Un jardin carré a une aire de $${c * c}$ m².\n**Quelle est la longueur de son côté (en m) ?**`,
answer: String(c),
hint1: "Cherche le nombre positif qui, multiplié par lui-même, donne l'aire.",
hint2: "**Aire du carré** : $\\mathcal{A} = c^2$. Les carrés des entiers jusqu'à douze sont à connaître par cœur.",
solution: `**Étape 1** : on cherche $c$ tel que $c^2 = ${c * c}$.\n**Étape 2** : $${c} \\times ${c} = ${c * c}$.\n**Conclusion** : le côté mesure $${c}$ m.`,
_v: { k: '5N4.side', A: c * c }
});
}
if (fam === 'cube_volume') {
if (Math.random() < 0.3) {
const k = this.randChoice([2, 3, 5, 11, 12, 15]), l = k / 10, V = k * k * k / 1000;
return this._h5_q({
title: "Volume d'un cube d'arête décimale",
statement: `Une boîte a la forme d'un cube d'arête $${N(l)}$ m.\n**Quel est son volume (en m³) ?**`,
answer: this._h5_a(V),
hint1: "Le volume d'un cube est le produit de trois facteurs égaux à l'arête.",
hint2: virgule3(k),
solution: `**Étape 1** : $V = ${N(l)}^3 = ${rep(N(l), 3)}$.\n**Étape 2** : $${rep(k, 3)} = ${N(k * k * k)}$ ; chaque facteur a un chiffre après la virgule, donc le produit en a trois.\n**Conclusion** : $V = ${N(V)}$ m³.`,
_v: { k: '5N4.decp', K: k, n: 3 }
});
}
const a = R(2, 6);
return this._h5_q({
title: "Volume d'un cube",
statement: `Un dé géant a la forme d'un cube d'arête $${a}$ dm.\n**Quel est son volume (en dm³) ?**`,
answer: String(a * a * a),
hint1: "Le volume d'un cube est le produit de trois facteurs égaux à l'arête.",
hint2: "**Volume du cube** : $V = a \\times a \\times a = a^3$ (« $a$ au cube »).",
solution: `**Étape 1** : $V = ${a}^3 = ${a} \\times ${a} \\times ${a}$.\n**Étape 2** : $${a} \\times ${a} = ${a * a}$, puis $${a * a} \\times ${a} = ${a * a * a}$.\n**Conclusion** : $V = ${a * a * a}$ dm³.`,
_v: { k: '5N4.cube', a }
});
}
if (fam === 'doublement') {
const n0 = this.randChoice([3, 5, 10, 25, 50]), n = R(3, 6), v = n0 * Math.pow(2, n);
return this._h5_q({
title: 'Pour aller plus loin : doublement',
statement: `Dans une culture, le nombre de bactéries **double toutes les heures**. Au départ, il y en a $${n0}$.\n**Combien y en a-t-il au bout de $${n}$ heures ?**`,
answer: String(v),
hint1: `Chaque heure, on multiplie par 2. Au bout de $${n}$ heures, on a multiplié $${n}$ fois par 2.`,
hint2: "Multiplier $n$ fois de suite par 2 revient à multiplier par $2^n$.",
solution: `**Étape 1** : nombre de bactéries $= ${n0} \\times 2^{${n}}$.\n**Étape 2** : $2^{${n}} = ${Math.pow(2, n)}$.\n**Étape 3** : $${n0} \\times ${Math.pow(2, n)} = ${N(v)}$.\n**Conclusion** : il y a $${N(v)}$ bactéries.`,
_v: { k: '5N4.dbl', n0, n, b: 2 }
});
}
if (fam === 'triplement') {
const n = R(2, 5), v = Math.pow(3, n);
return this._h5_q({
title: 'Pour aller plus loin : chaîne de messages',
statement: `Lundi, Léo envoie un message à 3 amis. Mardi, chacun de ces amis l'envoie à 3 nouvelles personnes, et ainsi de suite chaque jour.\n**Combien de personnes reçoivent le message le ${['', '', 'mardi', 'mercredi', 'jeudi', 'vendredi'][n]} ?** (le ${['', '', 'mardi', 'mercredi', 'jeudi', 'vendredi'][n]} seulement)`,
answer: String(v),
hint1: 'Compte jour après jour : le nombre de personnes qui reçoivent le message est multiplié par 3 chaque jour.',
hint2: "Multiplier plusieurs fois de suite par 3 s'écrit avec une puissance de 3 : $3 \\times 3 \\times \\dots \\times 3 = 3^n$.",
solution: `**Étape 1** : lundi : $3$ personnes ; chaque jour suivant, on multiplie par 3.\n**Étape 2** : le jour demandé est le jour numéro $${n}$, donc $3^{${n}} = ${rep(3, n)} = ${v}$.\n**Conclusion** : $${v}$ personnes reçoivent le message ce jour-là.`,
_v: { k: '5N4.dbl', n0: 1, n, b: 3 }
});
}
if (fam === 'somme_carres') {
let a, b, c; do { a = R(2, 12); b = R(2, 12); c = R(2, 9); } while (a * a + b * b - c * c <= 0);
const v = a * a + b * b - c * c;
return this._h5_q({
title: 'Calcul avec des carrés',
statement: `Calculer :\n$$E = ${a}^2 + ${b}^2 - ${c}^2$$`,
answer: String(v),
hint1: 'Calcule chacun des trois carrés séparément avant d\'additionner et de soustraire.',
hint2: "**Priorités** : les carrés se calculent avant les additions et soustractions ; attention, $a^2 + b^2$ n'est pas égal à $(a + b)^2$.",
solution: `**Étape 1** : $${a}^2 = ${a * a}$, $${b}^2 = ${b * b}$, $${c}^2 = ${c * c}$.\n**Étape 2** : $E = ${a * a} + ${b * b} - ${c * c} = ${v}$.\n**Conclusion** : $E = ${v}$.`,
_v: { k: '5N4.ssq', a, b, c }
});
}
if (fam === 'encadrer_carre') {
const n = t === 3 ? R(3, 8) : R(8, 11), X = R(n * n + 1, (n + 1) * (n + 1) - 1);
return this._h5_q({
title: 'Encadrer par deux carrés consécutifs',
statement: `Trouver l'entier $n$ tel que :\n$$n^2 < ${X} < (n + 1)^2$$`,
answer: String(n),
hint1: `Récite la liste des carrés et cherche les deux carrés consécutifs entre lesquels se trouve $${X}$.`,
hint2: "**Carrés consécutifs** : si $n^2 < X < (n + 1)^2$, alors $X$ est compris entre deux carrés consécutifs. Les carrés des entiers jusqu'à douze sont à connaître par cœur.",
solution: `**Étape 1** : $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$.\n**Étape 2** : $${n * n} < ${X} < ${(n + 1) * (n + 1)}$.\n**Conclusion** : $n = ${n}$.`,
_v: { k: '5N4.enc', X }
});
}
if (fam === 'seuil_puissance') {
const S = this.randChoice([100, 500, 1000, 2000, 5000]); let n = 0; while (Math.pow(2, n) <= S) n++;
return this._h5_q({
title: 'Pour aller plus loin : dépasser un seuil',
statement: `Une feuille de papier est pliée en deux, puis encore en deux, et ainsi de suite : à chaque pliage, l'épaisseur double.\n**Combien de pliages faut-il au minimum pour que l'épaisseur soit plus de $${N(S)}$ fois celle de la feuille ?**`,
answer: String(n),
hint1: "Après chaque pliage, l'épaisseur est multipliée par 2 : calcule les puissances de 2 successives jusqu'à dépasser le seuil.",
hint2: "Après $n$ pliages, l'épaisseur est multipliée par $2^n$ ; on cherche le plus petit $n$ tel que $2^n$ dépasse le seuil.",
solution: `**Étape 1** : $2^{${n - 1}} = ${N(Math.pow(2, n - 1))}$, ce qui ne dépasse pas $${N(S)}$.\n**Étape 2** : $2^{${n}} = ${N(Math.pow(2, n))}$, qui dépasse $${N(S)}$.\n**Conclusion** : il faut au minimum $${n}$ pliages.`,
_v: { k: '5N4.seuil', S }
});
}
const b = this.randChoice([1, 2, 5]), k = R(2, 6), a = b * k;
return this._h5_q({
title: 'Défi : construire un grand cube',
statement: `On veut construire un grand cube plein d'arête $${a}$ cm en empilant de petits cubes d'arête $${b}$ cm.\n**Combien de petits cubes faut-il ?**`,
answer: String(k * k * k),
hint1: `Cherche d'abord combien de petits cubes on aligne sur une arête du grand cube.`,
hint2: "Le grand cube compte autant de « couches » que de petits cubes sur une arête, et chaque couche est un carré : nombre total $= n \\times n \\times n = n^3$.",
solution: `**Étape 1** : sur une arête : $${a} \\div ${b} = ${k}$ petits cubes.\n**Étape 2** : nombre total : $${k}^3 = ${k} \\times ${k} \\times ${k} = ${k * k * k}$.\n**Conclusion** : il faut $${k * k * k}$ petits cubes.`,
_v: { k: '5N4.cubes', a, b }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N4() {
const a = rnd(2, 9), b = rnd(3, 9), cas = Math.random();
if (cas < 0.2) {
const m = rnd(2, 5), c = rnd(2, 9);
return {
type: 'calcul', sujet: 'carré et priorité', intro: calculDe(), fausse: 3,
lignes: [`$${m} \\times ${b}^2 + ${c}$`, `$= ${m} \\times ${b * b} + ${c}$`, `$= ${m} \\times ${b * b + c}$`, `$= ${m * (b * b + c)}$`],
pourquoi: `Le carré est juste. Ensuite, la multiplication passe avant l'addition : on calcule d'abord $${m} \\times ${b * b}$.`,
correction: `$${m * b * b} + ${c} = ${m * b * b + c}$.`,
demande: NOMBRE, reponse: m * b * b + c,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Après les carrés, quelle opération est prioritaire ?'
};
}
if (cas < 0.4) {
const c = rnd(3, 6);
return {
type: 'calcul', sujet: 'carré d\'un nombre', intro: calculDe(), fausse: 3,
lignes: [`$${a} + ${c}^2$`, `$= ${a} + ${c} \\times ${c}$`, `$= ${a} + ${2 * c}$`, `$= ${a + 2 * c}$`],
pourquoi: `$${c} \\times ${c} = ${c * c}$, et non $${2 * c}$, qui est le double de $${c}$.`,
correction: `$${a} + ${c * c} = ${a + c * c}$.`,
demande: NOMBRE, reponse: a + c * c,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Un carré n\'est pas un double.'
};
}
if (cas < 0.6) {
const c = rnd(2, 6);
if (cas < 0.5) {
const s = b + c;
return {
type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 3,
lignes: [`$(${b} + ${c})^2$`, `$= ${s}^2$`, `$= ${2 * s}$`],
pourquoi: `La parenthèse est bien calculée. Mais $${s}^2$ signifie $${s} \\times ${s}$, et non $${s} \\times 2$.`,
correction: `$${s} \\times ${s} = ${s * s}$.`,
demande: NOMBRE, reponse: s * s,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Un carré n\'est pas un double.'
};
}
return {
type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 2,
lignes: [`$(${b} + ${c})^2$`, `$= ${b}^2 + ${c}^2$`, `$= ${b * b} + ${c * c}$`, `$= ${b * b + c * c}$`],
pourquoi: 'Ce qui est entre parenthèses se calcule en premier : le carré porte sur toute la somme.',
correction: `$${b + c}^2 = ${(b + c) ** 2}$.`,
demande: NOMBRE, reponse: (b + c) ** 2,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Que calcule-t-on en premier quand il y a des parenthèses ?'
};
}
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'carré d\'un nombre', intro: calculDe(), fausse: 2,
lignes: [`$${a} + ${b}^2$`, `$= ${a} + ${2 * b}$`, `$= ${a + 2 * b}$`],
pourquoi: `$${b}^2$ signifie $${b} \\times ${b}$, et non $${b} \\times 2$.`,
correction: `$${a} + ${b * b} = ${a + b * b}$.`,
demande: NOMBRE, reponse: a + b * b,
indice: 'Que veut dire le petit $2$ ?', indice2: 'Pense à l\'aire d\'un carré.'
};
}
return {
type: 'calcul', sujet: 'carré et priorité', intro: calculDe(), fausse: 2,
lignes: [`$${a} \\times ${b}^2$`, `$= ${a * b}^2$`, `$= ${a * b * a * b}$`],
pourquoi: `Le carré ne porte que sur $${b}$ : la puissance est prioritaire sur la multiplication.`,
correction: `$${a} \\times ${b * b} = ${a * b * b}$.`,
demande: NOMBRE, reponse: a * b * b,
indice: 'Sur quel nombre l\'exposant porte-t-il ?', indice2: 'Écris la puissance comme un produit avant de calculer.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const cote = G.atelierFigures.cote;
const suite = (n) => Array.from({ length: n }, (_, k) => k);
const rond = (x) => Math.round(x * 1e6) / 1e6;
const jetons = (s) => s.replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/\\frac\{([^}]*(?:\{\d\}[^}]*)*)\}\{([^}]*(?:\{\d\}[^}]*)*)\}/g, '(($1)÷($2))').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\{|\}/g, '').match(/[\d.]+|[+\-×÷()^]/g) || [];
const PUIS = (a, n) => a ** n, FOIS = (a, n) => a * n;
const lit = (J, { p = PUIS, bloc = false, gauche = false } = {}) => {
let i = 0;
const base = () => { if (J[i] === '(') { i++; const v = somme(); i++; return v; } return Number(J[i++]); };
const facteur = () => { let v = base(); while (J[i] === '^' && !bloc) { i++; v = p(v, Number(J[i++])); } return v; };
const produit = () => { let v = facteur(); while (J[i] === '×' || J[i] === '÷' || (bloc && J[i] === '^')) { const s = J[i++]; v = s === '^' ? p(v, Number(J[i++])) : s === '×' ? v * facteur() : v / facteur(); } return v; };
const terme = () => (gauche ? facteur() : produit());
const somme = () => { let v = terme(); while (gauche ? /[+\-×÷]/.test(J[i] || '') : J[i] === '+' || J[i] === '-') { const s = J[i++], w = terme(); v = s === '+' ? v + w : s === '-' ? v - w : s === '×' ? v * w : v / w; } return v; };
return rond(somme());
};
const juste = (q) => Number(String(q.answer).replace(',', '.'));
const utiles = (q, l) => { const vu = new Set([juste(q)]); return l.filter(({ a }) => Number.isFinite(a) && a >= 0 && Number.isInteger(rond(a * 1e4)) && !vu.has(rond(a)) && vu.add(rond(a))).map(({ a, m }) => ({ a: rep(rond(a)), m })); };
const BLOC = 'C\'est ce qu\'on obtient en élevant tout le produit au carré ou au cube. Sans parenthèses, l\'exposant ne porte que sur le nombre qu\'il touche.';
const formule = (q, texte, plus = []) => {
const f = texte || (q.statement.match(/\$\$([^$]*)\$\$/) || [])[1]; if (!f) return [];
const J = jetons(f.replace(/^[^=]*=/, '')), nu = J.filter((j) => !/[()]/.test(j));
return utiles(q, plus.concat([
{ a: lit(J, { p: FOIS }), m: 'C\'est ce qu\'on obtient en multipliant chaque nombre par son exposant. L\'exposant compte les facteurs : $a^2 = a \\times a$ et $a^3 = a \\times a \\times a$.' },
{ a: lit(J, { bloc: true }), m: BLOC },
{ a: lit(J, { gauche: true }), m: 'Les carrés et les cubes sont bons. Ensuite, les multiplications et les divisions passent avant les additions et les soustractions.' }
], nu.length < J.length ? [{ a: lit(nu), m: /frac/.test(f) ? 'Le trait de fraction regroupe : calcule tout le haut, puis tout le bas, et divise à la fin.' : 'C\'est ce qu\'on obtient sans les parenthèses. Ce qu\'elles contiennent se calcule en premier.' }] : []));
};
const puissance = (q, a, n) => utiles(q, [
{ a: a * n, m: `C'est $${nb(a)} \\times ${n}$. L'exposant $${n}$ n'est pas un facteur : il dit combien de fois écrire le facteur $${nb(a)}$.` },
...(n === 3 ? [{ a: a * a, m: `C'est le carré de $${nb(a)}$, avec deux facteurs seulement. Un cube en a trois.` }] : [{ a: a ** 3, m: `C'est le cube de $${nb(a)}$, avec trois facteurs. Un carré n'en a que deux.` }]),
...(Number.isInteger(a) ? [] : [10, 100].map((k) => ({ a: rond(a ** n * k), m: 'Les chiffres sont bons, mais pas la place de la virgule. Compte les chiffres après la virgule de **tous** les facteurs.' })))
]);
const racine = (q, v, n, autres = []) => utiles(q, [{ a: v / n, m: `Tu as divisé $${nb(v)}$ par $${n}$. On cherche un nombre qui, écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur, donne $${nb(v)}$.` }].concat(autres));
const faux = (q, f) => q.options.filter((_, i) => i !== q.correctIndex).map((x) => ({ a: x, m: f(x) })).filter((x) => x.m);
const grille = (l, c, u, fond, x = 0, y = 0) => suite(l).map((i) => suite(c).map((j) => rect(x + j * u, y + i * u, u, u, { fond, w: 1.2 })).join('')).join('');
const cube = (n, u, fond = C.bleu) => {
const d = u * 0.42, P = (x, y, z) => [x * u + z * d, y * u - z * d]; let s = '';
suite(n).forEach((i) => suite(n).forEach((j) => {
s += polygone([P(j, i, 0), P(j + 1, i, 0), P(j + 1, i + 1, 0), P(j, i + 1, 0)], { fond, w: 1.2 }) + polygone([P(j, 0, i), P(j + 1, 0, i), P(j + 1, 0, i + 1), P(j, 0, i + 1)], { fond, w: 1.2 }) + polygone([P(n, i, j), P(n, i, j + 1), P(n, i + 1, j + 1), P(n, i + 1, j)], { fond, w: 1.2 });
}));
return s;
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5N4(q, o) {
const N = o.nombres(q.statement), s = q.statement, t = q.title;
switch (t) {
case 'Calculer un carré': case 'Calculer un cube': case 'Calcul de base d\'une puissance': case 'Carrés et cubes à connaître': case 'Carré d\'un nombre décimal': case 'Cube d\'un nombre décimal': {
const J = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')); return puissance(q, Number(J[0]), Number(J[2]));
}
case 'Table des carrés de 0 à 12 (à connaître par cœur)': return puissance(q, N[0], 2);
case 'Écrire sous forme de puissance puis calculer': return puissance(q, N[0], /cube/.test(s) ? 3 : 2);
case 'Identifier la base d\'une puissance': case 'Identifier l\'exposant d\'une puissance': {
const [a, n] = jetons(s.match(/\$([^$]*)\$/)[1]).filter((x) => x !== '^').map(Number), base = /base/.test(t);
return utiles(q, [{ a: base ? n : a, m: base ? 'C\'est l\'exposant, le petit nombre écrit en haut. La base est le nombre que l\'on multiplie par lui-même.' : 'C\'est la base, le nombre que l\'on multiplie par lui-même. L\'exposant est écrit en petit, en haut.' },
{ a: a ** n, m: 'C\'est la valeur de cette puissance. On demande seulement de lire l\'écriture.' }, { a: a * n, m: 'Tu as multiplié les deux nombres. On demande seulement de lire l\'écriture.' }]);
}
case 'Écrire un nombre comme un carré': case 'Retrouver le nombre positif dont le carré est donné': return racine(q, N[0] === 2 ? N[1] : N[0], 2);
case 'Écrire un nombre comme un cube': return racine(q, N[0], 3, N[0] === 64 ? [{ a: 8, m: '$8$ est le nombre dont le carré est $64$. Ici, l\'exposant est $3$ : il faut trois facteurs égaux.' }] : []);
case 'Côté d\'un carré d\'aire donnée': return utiles(q, [{ a: N[0] / 4, m: 'Tu as divisé par $4$ : ce serait juste avec le périmètre. Ici, on connaît l\'aire, qui est le côté multiplié par lui-même.' }, { a: N[0] / 2, m: 'Tu as divisé par $2$. L\'aire est le côté multiplié par lui-même, pas le double du côté.' }]);
case 'Aire d\'un carré': case 'Aire d\'un carré de côté décimal': return utiles(q, [{ a: rond(4 * N[0]), m: 'C\'est le périmètre du carré, la longueur de son contour. L\'aire est le produit de deux côtés.' }]).concat(puissance(q, N[0], 2));
case 'Volume d\'un cube': case 'Volume d\'un cube d\'arête décimale': return puissance(q, N[0], 3).concat(utiles(q, [{ a: rond(6 * N[0] ** 2), m: 'C\'est l\'aire des six faces du cube. Le volume est le produit de trois arêtes.' }]));
case 'Priorités : produit avec un carré ou un cube': { const [k, a, n] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number); return formule(q).concat(utiles(q, [{ a: a ** n, m: `C'est la valeur de $${a}^${n}$, et elle est juste. Il reste à multiplier par $${k}$.` }])); }
case 'Priorités opératoires avec les puissances : a + b²': { const [a, b] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number); return formule(q, '', [{ a: (a + b) ** 2, m: 'Tu as additionné avant d\'élever au carré. Sans parenthèses, le carré ne porte que sur le nombre qu\'il touche.' }]).concat(utiles(q, [{ a: b * b, m: 'Le carré est juste. Il reste une addition à faire.' }])); }
case 'Calcul avec des carrés': { const [a, b, c] = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, '')).filter((x) => /\d/.test(x)).map(Number).filter((_, i) => i % 2 === 0); return formule(q, '', [{ a: (a + b - c) ** 2, m: 'Tu as calculé $' + `${a} + ${b} - ${c}` + '$, puis élevé au carré. Chaque nombre a son propre carré : calcule-les un par un.' }, { a: a * a + b * b, m: 'C\'est la somme des deux premiers carrés. As-tu soustrait le dernier ?' }, { a: a * a + b * b + c * c, m: 'Tu as ajouté les trois carrés. Regarde le dernier signe.' }]); }
case 'Valeur d\'une expression avec un carré ou un cube': {
const x = N[0], [, a, n, g, c] = s.match(/A = (\d+)x\^\{?(\d)\}? ([+-]) (\d+)/); return formule(q, `${a} \\times ${x}^${n} ${g} ${c}`).concat(utiles(q, [{ a: a * x ** n, m: 'La puissance et la multiplication sont justes. Il reste la dernière opération.' }, { a: Number(`${a}${x ** n}`) + (g === '+' ? 1 : -1) * c, m: 'Entre un nombre et une lettre, il y a une multiplication cachée : $' + a + 'x$ signifie $' + a + ' \\times x$.' }]));
}
case 'Encadrer par deux carrés consécutifs': { const n = juste(q), X = N.find((x) => x > 2); return utiles(q, [{ a: n + 1, m: `Le carré de ce nombre dépasse $${X}$. On cherche $n$, le plus petit des deux entiers qui se suivent.` }, { a: n * n, m: 'C\'est le carré de $n$. On demande $n$ lui-même.' }]); }
case 'Un nombre à la fois carré et cube': { const J = jetons(s.match(/\$\$([^$]*)\$\$/)[1].replace(/[xy]\^/, '').replace(/=/g, '+')).filter((x) => /\d/.test(x)).map(Number), v = J[0], cubeCherche = /y\^/.test(s), b = J.find((x) => x > 3 && x !== v); return racine(q, v, cubeCherche ? 3 : 2, [{ a: b, m: 'C\'est la base de l\'autre puissance. L\'exposant n\'est pas le même : il faut un autre nombre.' }]); }
case 'Défi : construire un grand cube': { const [A, a] = N, n = A / a; return utiles(q, [{ a: n * n, m: 'C\'est le nombre de petits cubes d\'une seule couche. Combien y a-t-il de couches ?' }, { a: n, m: 'C\'est le nombre de petits cubes alignés sur une arête. Il faut remplir tout le grand cube.' }, { a: 3 * n, m: 'Tu as multiplié par $3$. Un volume est un produit de trois longueurs.' }, { a: 6 * n * n, m: 'Tu as compté les carrés visibles sur les six faces. Il faut aussi les petits cubes de l\'intérieur.' }]); }
case 'Pour aller plus loin : doublement': { const [d, n] = N.filter((x) => x > 2); return utiles(q, [{ a: 2 * d * n, m: 'Tu as multiplié par $2$, puis par le nombre d\'heures. Le nombre de bactéries double **chaque** heure : avance heure par heure.' }, { a: d + 2 * n, m: 'Tu as ajouté $2$ à chaque heure. Doubler, c\'est multiplier par $2$.' }, { a: 2 ** n, m: 'As-tu tenu compte du nombre de bactéries au départ ?' }, { a: d * 2 ** (n - 1), m: 'Compte de nouveau les heures : il y a un doublement par heure.' }]); }
case 'Pour aller plus loin : chaîne de messages': { const v = juste(q), n = Math.round(Math.log(v) / Math.log(3)); return utiles(q, [{ a: 3 * n, m: 'Tu as ajouté $3$ personnes chaque jour. Mais **chacun** de ceux qui reçoivent le message l\'envoie à $3$ personnes.' }, { a: v / 3, m: 'Compte de nouveau les jours à partir du lundi, où $3$ personnes reçoivent le message.' }, { a: (3 * v - 3) / 2, m: 'C\'est le total depuis lundi. On demande seulement ce jour-là.' }]); }
case 'Pour aller plus loin : dépasser un seuil': { const n = juste(q), S = N[N.length - 1]; return utiles(q, [{ a: S / 2, m: 'Tu as divisé par $2$ une seule fois. À chaque pliage, l\'épaisseur est de nouveau multipliée par $2$.' }]).concat([{ a: [String(n - 1), String(n + 1), String(n - 2), String(n + 2)], m: 'Continue la liste $2$, $4$, $8$, $16$… et compte les pliages. À quel moment dépasse-t-on le seuil pour la première fois ?' }]); }
case 'Écriture sous la forme d\'un carré ou d\'un cube': return [{ a: '3^6', m: 'Tu as échangé la base et l\'exposant. La base est le nombre qui se répète.' }, { a: '6^2', m: 'Compte les facteurs, pas les signes $\\times$.' }];
case 'Trouver l\'erreur : carré d\'un nombre': case 'Trouver l\'erreur : carré et priorité': case 'Trouver l\'erreur : carré d\'une somme':
return ['1', '2', '3', '4'].filter((x) => x !== q.answer).map((x) => ({ a: x, m: x === '1' ? 'La ligne 1 est le calcul donné. Cherche la première ligne qui n\'a pas la même valeur.' : 'Calcule toi-même la valeur de la ligne 1, puis celle de chaque ligne. Laquelle change la première ?' }));
case 'Corriger l\'erreur : carré d\'un nombre': case 'Corriger l\'erreur : carré et priorité': case 'Corriger l\'erreur : carré d\'une somme':
return utiles(q, [{ a: Number(((s.match(/= ([\d\\,]+)\$\s*\n\nCe travail/) || [])[1] || '').replace(/\\,/g, '') || NaN), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais le calcul depuis la ligne 1.' }]);
case 'Un carré, un cube, ou les deux ?': {
const n = N[0], c = Number.isInteger(Math.sqrt(n)), k = Number.isInteger(rond(Math.cbrt(n)));
return faux(q, (x) => (/^Un carré/.test(x) ? (c ? 'Le carré est bon. As-tu essayé les cubes $2^3$, $3^3$, $4^3$, $5^3$ ?' : 'Place ce nombre dans la liste des carrés : tombe-t-il exactement sur l\'un d\'eux ?')
: /^Un cube/.test(x) ? (k ? 'Le cube est bon. As-tu aussi regardé la liste des carrés ?' : 'Essaie $2^3$, $3^3$, $4^3$, $5^3$, $6^3$ : l\'un d\'eux donne-t-il exactement ce nombre ?')
: /^Ni/.test(x) ? 'Cherche encore : essaie deux facteurs égaux, puis trois facteurs égaux.' : 'Il faudrait l\'écrire avec deux facteurs égaux, et aussi avec trois facteurs égaux. As-tu vérifié les deux ?'));
}
case 'Comparer deux puissances avec <, > ou =': case 'Comparaison de deux puissances : 2³ et 3²':
return faux(q, () => 'Écris chaque puissance comme un produit et calcule les deux résultats avant de comparer. L\'exposant compte les facteurs, il ne multiplie pas.');
case 'Vrai ou Faux ? (Justification par le calcul)':
return faux(q, () => 'Calcule séparément chaque côté. Rappel : $a^2 = a \\times a$, et ce qui est entre parenthèses se calcule en premier.');
default: return /mcq/.test(q.type) ? [] : formule(q);
}
},
familles_5N4() {
return {
1: [
() => {
const k = rnd(0, 2), n = k === 2 ? pick([4, 5, 7]) : rnd(3, 8, [4]), u = Math.min(28, 190 / n);
const X = { carre: `$${n}^2$`, deux: `$2 \\times ${n}$`, cube: `$${n}^3$`, quatre: `$4 \\times ${n}$`, plus: `$${n} + 2$`, trois: `$3 \\times ${n}$`, faces: `$6 \\times ${n}^2$` };
const dit = [`Carré formé de ${n} rangées de ${n} carreaux.`, `Rectangle formé de 2 rangées de ${n} carreaux.`, `Grand cube plein formé de petits cubes, avec ${n} petits cubes le long de chaque arête.`][k];
const L3 = [[X.deux, 'Ce calcul compte seulement deux rangées. Combien y en a-t-il ?'], [X.cube, 'Un cube a trois facteurs égaux. Ici, la figure est plate : compte les rangées et les carreaux d\'une rangée.'], [X.quatre, 'Ce calcul ajoute les quatre côtés. On compte tous les carreaux, ceux de l\'intérieur aussi.']];
const F = [L3, [[X.carre, `Il faudrait $${n}$ rangées de $${n}$ carreaux. Combien y a-t-il de rangées ?`], [X.cube, 'Un cube a trois facteurs égaux. Ici, compte les rangées et les carreaux d\'une rangée.'], [X.plus, `On ajoute $2$ carreaux à une rangée. Ici, il y a plusieurs rangées de $${n}$.`]],
[[X.carre, 'Ce calcul compte une seule couche. Combien y a-t-il de couches ?'], [X.trois, 'Ce calcul additionne trois arêtes. Compte les petits cubes d\'une couche, puis les couches.'], [X.faces, 'Ce calcul compte les carrés dessinés sur les six faces, pas les petits cubes de l\'intérieur.']]][k];
const mot = k === 2 ? 'petits cubes' : 'carreaux';
return qcm({
title: 'Quel calcul compte ces carreaux ?', skill: 'Relier une figure à un carré ou à un cube',
statement: `Observer la figure${k === 2 ? ' : ce grand cube est plein' : ''}.${fig(dit, k === 2 ? cube(n, Math.min(30, 120 / n)) : grille(k ? 2 : n, n, u, C.bleu))}Quel calcul donne le nombre de ${mot} ?`,
bon: [X.carre, X.deux, X.cube][k], faux: F, hint1: k === 2 ? 'Compte d\'abord les petits cubes d\'une seule couche.' : 'Compte les rangées, puis les carreaux d\'une rangée.',
hint2: [`Il y a $${n}$ rangées, et chacune compte $${n}$ carreaux.`, `Il y a $2$ rangées, et chacune compte $${n}$ carreaux.`, `Une couche contient $${n} \\times ${n}$ petits cubes, et il y a $${n}$ couches.`][k],
solution: [`Il y a $${n}$ rangées de $${n}$ carreaux : $${n} \\times ${n} = ${n}^2$. Le calcul $${n}^2$ donne le nombre de carreaux, soit $${n * n}$.`, `Il y a $2$ rangées de $${n}$ carreaux : c'est le double de $${n}$. Le calcul $2 \\times ${n}$ donne le nombre de carreaux, soit $${2 * n}$.`, `Il y a $${n}$ couches de $${n} \\times ${n}$ petits cubes : $${n} \\times ${n} \\times ${n} = ${n}^3$. Le calcul $${n}^3$ donne le nombre de petits cubes, soit $${n ** 3}$.`][k]
});
},
() => {
const a = rnd(4, 15), k = rnd(0, 3), nom = ['Le double', 'Le carré', 'Le triple', 'Le cube'].map((x) => `${x} de $${a}$`), n = k < 2 ? 2 : 3, add = k % 2 === 0, w = add && rnd(0, 1);
const calcul = w ? `${n} \\times ${a}` : Array(n).fill(a).join(add ? ' + ' : ' \\times ');
const M = [`Le double de $${a}$, c'est deux fois $${a}$ : on ajoute $${a}$ à lui-même.`, `Le carré de $${a}$ est un produit de deux facteurs, tous les deux égaux à $${a}$.`, `Le triple de $${a}$, c'est trois fois $${a}$ : on ajoute trois nombres égaux à $${a}$.`, `Le cube de $${a}$ est un produit de trois facteurs, tous égaux à $${a}$.`];
return qcm({
title: 'Double, carré, triple ou cube ?', skill: 'Connaître le vocabulaire des carrés et des cubes',
statement: `Que calcule-t-on en effectuant $${calcul}$ ?`, bon: nom[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [nom[i], M[i] + ' Compare avec le calcul donné.']),
hint1: 'Est-ce une somme de nombres égaux ou un produit de facteurs égaux ?', hint2: 'Combien de fois le nombre est-il répété ? Double et triple parlent d\'additions répétées, carré et cube de multiplications répétées.',
solution: `${M[k]}\n\n$${calcul}$ est donc ${nom[k][0].toLowerCase()}${nom[k].slice(1)}, soit $${nb([2 * a, a * a, 3 * a, a ** 3][k])}$.`
});
},
() => {
const n = rnd(6, 12), u = Math.min(24, 220 / n), [lieu, objet, cache] = pick([['Un mur carré est couvert de', 'carreaux', 'Une affiche'], ['Une terrasse carrée est couverte de', 'dalles', 'Une bâche'], ['Une grande mosaïque carrée est faite de', 'carreaux', 'Un drap']]);
return exo({
title: 'Un carré en partie caché', skill: 'Utiliser un carré pour dénombrer',
statement: `${lieu} ${objet} identiques. ${cache} en cache une partie.${fig(`Carré vu de face. On voit toute la première rangée, de ${n} cases, et toute la première colonne, de ${n} cases. Le reste est caché.`, grille(1, n, u, C.bleu) + suite(n - 1).map((i) => rect(0, (i + 1) * u, u, u, { fond: C.bleu, w: 1.2 })).join('') + rect(u, u, (n - 1) * u, (n - 1) * u, { fond: C.gris, w: 1.5 }) + T((n + 1) * u / 2, (n + 1) * u / 2 + 5, 'caché', { t: 15 }))}Combien y a-t-il de ${objet} **en tout**, en comptant aussi ce qui est caché ?`, answer: String(n * n),
hint1: `Compte les ${objet} de la première rangée. Combien y a-t-il de rangées ?`, hint2: `Il y a $${n}$ rangées de $${n}$ ${objet}.`,
solution: `On compte $${n}$ ${objet} dans la première rangée et $${n}$ rangées : $${n}^2 = ${n} \\times ${n} = ${n * n}$.\n\nIl y a $${n * n}$ ${objet} en tout.`,
fautes: [{ a: String(2 * n - 1), m: `Tu as compté ce que l'on voit. Il faut aussi compter ce qui est caché.` }, { a: String(2 * n), m: 'Tu as ajouté une rangée et une colonne. Compte plutôt combien il y a de rangées, toutes pareilles.' }, { a: [String(4 * n), String(4 * n - 4)], m: 'Tu as compté seulement le tour du carré. Il faut aussi l\'intérieur.' }, { a: String((n - 1) ** 2), m: 'Tu as compté seulement la partie cachée. Il faut ajouter ce que l\'on voit.' }]
});
}
],
2: [
() => {
const p = prenom(), [b, k, mot] = pick([[2, 3, 'deux'], [3, 2, 'trois']]), v = b ** k, h = rnd(3, 9, b === 2 ? [4, 8] : [3]);
return exo({
title: 'Des trous dans un papier plié', skill: 'Reconnaître une multiplication répétée',
statement: `${p.nom} plie une feuille en ${mot} parts égales${k === 3 ? ', puis encore en deux, puis encore en deux' : ', puis encore en trois parts égales'}. Ensuite, ${p.il} perce $${h}$ trous à travers toutes les épaisseurs, loin des plis. Combien de trous compte-t-on dans la feuille dépliée ?`, answer: String(h * v),
hint1: 'Cherche d\'abord combien il y a d\'épaisseurs de papier après chaque pliage.', hint2: `Après le premier pliage, il y a $${b}$ épaisseurs. Au pliage suivant, **chacune** en donne $${b}$.`,
solution: `À chaque pliage, le nombre d'épaisseurs est multiplié par $${b}$ : il y a $${Array(k).fill(b).join(' \\times ')} = ${b}^${k} = ${v}$ épaisseurs.\n\nChaque trou traverse $${v}$ épaisseurs : $${h} \\times ${v} = ${h * v}$.\n\nOn compte $${h * v}$ trous dans la feuille dépliée.`,
fautes: [{ a: String(h * b * k), m: `C'est ce qu'on obtient avec $${b * k}$ épaisseurs. Au deuxième pliage, combien d'épaisseurs chaque épaisseur donne-t-elle ?` }, { a: String(h * b), m: 'C\'est le nombre de trous après un seul pliage. Relis combien de fois la feuille est pliée.' }, { a: String(v), m: 'C\'est le nombre d\'épaisseurs de papier. Combien de trous a-t-on percés dans chacune ?' }].concat(k === 3 ? [{ a: String(h * 4), m: 'C\'est le nombre de trous après deux pliages. Relis combien de fois la feuille est pliée.' }] : [], [{ a: String(h + v), m: 'Tu as additionné. Chaque épaisseur contient tous les trous percés.' }]).filter((x) => x.a !== String(h * v))
});
},
() => {
const [n, k] = cherche(() => [pick([3, 4, 5, 6, 7, 10]), rnd(2, 3)], ([x, y]) => x > 3 || y > 2), [A, B, D, a1, b1, e] = pick([['cartons', 'boîtes', 'crayons', 'carton', 'boîte', 'e'], ['bureaux', 'tiroirs', 'dossiers', 'bureau', 'tiroir', ''], ['classeurs', 'pochettes', 'photos', 'classeur', 'pochette', 'e'], ['cageots', 'sacs', 'oranges', 'cageot', 'sac', '']]);
const u = Math.min(30, 214 / n), X = (i) => u * (i + 0.5), col = [C.bleu, C.orange, C.vert]; let d = '';
suite(3).forEach((l) => { suite(n).forEach((i) => { if (l) d += L(X(0), 52 * (l - 1), X(i), 52 * l, { c: C.gris, w: 1.3 }); }); });
suite(3).forEach((l) => { suite(n).forEach((i) => { d += cercle(X(i), 52 * l, 8, { fond: col[l], f: 1, c: col[l] }); }); d += T(n * u + 12, 52 * l + 5, [A, B, D][l], { a: 'start', c: col[l], g: 700, t: 14 }); });
const v = n ** k, mot = k === 2 ? B : D, de = (x) => (/^o/.test(x) ? `d'${x}` : `de ${x}`), deGras = /^o/.test(mot) ? `d'**${mot}**` : `de **${mot}**`;
return exo({
title: 'Des paquets dans des paquets', skill: 'Reconnaître un carré ou un cube dans une situation',
statement: `Il y a $${n}$ ${A}. Dans chaque ${a1}, il y a $${n}$ ${B}. Dans chaque ${b1}, il y a $${n}$ ${D}. Le schéma détaille **un seul** ${a1} et **un${e ? 'e seule' : ' seul'}** ${b1}.${fig(`Schéma en trois lignes. En haut, ${n} ${A}. Le premier est relié à ${n} ${B}. Au milieu, le premier rond est relié à ${n} ${D}.`, d)}Combien y a-t-il ${deGras} en tout ?`, answer: String(v),
hint1: `Combien y a-t-il ${de(B)} dans les $${n}$ ${A} réunis ?`, hint2: k === 2 ? `Chacun des $${n}$ ${A} contient $${n}$ ${B} : c'est $${n}$ fois $${n}$.` : `Il y a $${n} \\times ${n} = ${n * n}$ ${B}, et $${n}$ ${D} dans chaque ${b1}.`,
solution: k === 2 ? `Il y a $${n}$ ${A}, et $${n}$ ${B} dans chacun : $${n} \\times ${n} = ${n}^2 = ${v}$.\n\nIl y a $${v}$ ${B} en tout.` : `Il y a $${n} \\times ${n} = ${n * n}$ ${B}. Chaque ${b1} contient $${n}$ ${D} : $${n} \\times ${n} \\times ${n} = ${n}^3 = ${nb(v)}$.\n\nIl y a $${nb(v)}$ ${D} en tout.`,
fautes: (k === 2 ? [{ a: String(n ** 3), m: `C'est le nombre ${de(D)}. Relis la question.` }, { a: String(2 * n), m: `Tu as additionné. Chacun des $${n}$ ${A} contient $${n}$ ${B}.` }] : [{ a: String(n * n), m: `C'est le nombre ${de(B)}. Dans chaque ${b1}, il y a encore $${n}$ ${D}.` }, { a: String(n * n * 2), m: 'Tu as pris deux produits au lieu de continuer à multiplier. Avance ligne par ligne.' }, { a: String(n + n * n + n ** 3), m: `Tu as tout ajouté. On demande seulement les ${D}.` }]).concat(n === 3 ? [] : [{ a: String(3 * n), m: 'Tu as additionné ce qui est dessiné. Le schéma ne détaille qu\'une petite partie de la situation.' }])
});
},
() => {
const [a, b] = cherche(() => [rnd(5, 12), rnd(2, 9)], ([x, y]) => x - y > 2 && x - y !== 4 && x !== 2 * y), trou = rnd(0, 1), A = a * a, B = b * b, S = 116, h = S * b / a, v = trou ? A - B : A + B;
const dit = trou ? `Carré bleu de côté ${a} m. À l'intérieur, un carré non colorié de côté ${b} m.` : `Deux carrés bleus posés côte à côte, de côtés ${a} m et ${b} m.`, x0 = (S - h) / 2;
const s = trou ? `<path d="M0 0H${S}V${S}H0Z M${x0} ${x0}V${x0 + h}H${x0 + h}V${x0}Z" fill="${C.bleu}" fill-opacity="0.2" fill-rule="evenodd" stroke="${C.encre}" stroke-width="1.8"/>` + cote([0, S], [S, S], `${a} m`, [S / 2, S / 2]) + (h > 50 ? T(S / 2, x0 + h - 8, `${b} m`) : T(S / 2, x0 + h + 17, `${b} m`))
: rect(0, 0, S, S, { fond: C.bleu }) + rect(S, S - h, h, h, { fond: C.bleu }) + cote([0, S], [S, S], `${a} m`, [S / 2, S / 2]) + cote([S, S], [S + h, S], `${b} m`, [S + h / 2, S / 2]);
const st = trou ? pick([`Une place carrée de côté $${a}$ m contient un bassin carré de côté $${b}$ m. Le reste de la place est pavé. Quelle est l'aire de la **partie pavée**, en m² ?`, `Un jardin carré de côté $${a}$ m contient un potager carré de côté $${b}$ m. Le reste est en herbe. Quelle est l'aire de la **partie en herbe**, en m² ?`])
: pick([`Une terrasse est faite de deux carrés, de côtés $${a}$ m et $${b}$ m. Quelle est l'aire **totale** de la terrasse, en m² ?`, `On sème du gazon sur deux parcelles carrées, de côtés $${a}$ m et $${b}$ m. Quelle est l'aire **totale** à semer, en m² ?`]);
return exo({
title: 'Une figure faite de deux carrés', skill: 'Calculer avec deux carrés',
statement: `${st}${fig(dit, s)}`, answer: String(v),
hint1: 'Calcule séparément l\'aire de chaque carré.', hint2: `Les deux aires sont $${a}^2$ et $${b}^2$, en m². ${trou ? 'Une partie du grand carré est enlevée.' : 'On réunit les deux carrés.'}`,
solution: `Grand carré : $${a}^2 = ${A}$. Petit carré : $${b}^2 = ${B}$.\n\n$${A} ${trou ? '-' : '+'} ${B} = ${v}$ : l'aire cherchée est $${v}$ m².`,
fautes: [{ a: String(trou ? (a - b) ** 2 : (a + b) ** 2), m: `C'est l'aire d'un seul carré, de côté $${trou ? a - b : a + b}$ m. Regarde la figure : est-ce bien sa forme ?` }, { a: String(trou ? A + B : A - B), m: trou ? 'Tu as ajouté les deux aires. Le petit carré est à l\'intérieur du grand.' : 'Tu as soustrait les deux aires. Ici, les deux carrés sont côte à côte.' }, { a: String(A), m: 'C\'est l\'aire du grand carré. Que faut-il faire du petit ?' }, { a: String(trou ? 4 * a - 4 * b : 4 * a + 4 * b), m: 'Tu as utilisé les périmètres. L\'aire d\'un carré est le côté multiplié par lui-même.' }, { a: String(trou ? 2 * a - 2 * b : 2 * a + 2 * b), m: 'Tu as multiplié chaque côté par $2$. Un carré, c\'est le nombre multiplié par lui-même.' }]
});
}
],
3: [
() => {
const i = rnd(0, 4), [n, k] = cherche(() => [rnd(3, 9), rnd(2, 6)], ([x, y]) => x !== y), x = (s) => `$${s}$`;
const D = [
{ s: `On prépare $${k}$ plateaux. Sur chaque plateau, on range $${n}$ rangées de $${n}$ gâteaux. Quel calcul donne le nombre total de gâteaux ?`, b: `${k} \\times ${n}^2`, h: 'Combien de gâteaux y a-t-il sur un seul plateau ?', p: `Un plateau porte $${n}^2$ gâteaux. Il y a $${k}$ plateaux identiques : on multiplie par $${k}$.`,
f: [[`(${k} \\times ${n})^2`, `Avec ces parenthèses, $${k}$ serait aussi élevé au carré. Les rangées d'un plateau ne comptent que $${n}$ gâteaux.`], [`${k} + ${n}^2`, 'Ce calcul ajoute quelques gâteaux à un seul plateau.'], [`${k}^2 \\times ${n}`, 'Le carré porte sur le mauvais nombre. Lequel est à la fois le nombre de rangées et la taille d\'une rangée ?']] },
{ s: `On remplit $${k}$ boîtes cubiques avec de petits cubes. Dans chaque boîte, on aligne $${n}$ petits cubes sur chaque arête. Quel calcul donne le nombre total de petits cubes ?`, b: `${k} \\times ${n}^3`, h: 'Combien de petits cubes y a-t-il dans une seule boîte ?', p: `Une boîte contient $${n}$ couches de $${n} \\times ${n}$ petits cubes, donc $${n}^3$. Il y a $${k}$ boîtes : on multiplie par $${k}$.`,
f: [[`(${k} \\times ${n})^3`, `Avec ces parenthèses, on remplirait une seule boîte géante, avec $${k * n}$ petits cubes par arête.`], [`${k} \\times ${n}^2`, 'Ce calcul ne compte qu\'une couche dans chaque boîte.'], [`${k} + ${n}^3`, 'Ce calcul ajoute quelques petits cubes à une seule boîte.']] },
{ s: `Un carré a un côté de $${n}$ cm. On allonge tous ses côtés de $${k}$ cm pour obtenir un carré plus grand. Quel calcul donne l'aire du **grand** carré, en cm² ?`, b: `(${n} + ${k})^2`, h: 'Quelle est la longueur du côté du grand carré ?', p: `Le côté du grand carré mesure $${n} + ${k}$ cm. On élève toute cette somme au carré : il faut des parenthèses.`,
f: [[`${n}^2 + ${k}^2`, 'Ce calcul donne l\'aire de deux carrés séparés. Fais un dessin : le grand carré contient aussi deux rectangles.'], [`${n}^2 + ${k}`, 'Ce calcul ajoute une longueur à une aire. C\'est le côté qui augmente.'], [`${n} + ${k}^2`, 'Sans parenthèses, le carré ne porte que sur le dernier nombre.']] },
{ s: `Dans une salle, des chaises forment un carré de $${n}$ rangées de $${n}$ chaises. On ajoute $${k}$ chaises contre le mur. Quel calcul donne le nombre total de chaises ?`, b: `${n}^2 + ${k}`, h: 'Combien de chaises forment le carré ?', p: `Le carré compte $${n}^2$ chaises. On en ajoute $${k}$ : l'addition se fait après le carré.`,
f: [[`(${n} + ${k})^2`, `Avec ces parenthèses, il y aurait $${n + k}$ rangées de $${n + k}$ chaises.`], [`${n}^2 + ${k}^2`, 'Les chaises ajoutées ne forment pas un deuxième carré : combien y en a-t-il exactement ?'], [`2 \\times ${n} + ${k}`, `Il n'y a pas $2$ rangées de $${n}$ chaises : relis le nombre de rangées.`]] },
{ s: `Un carreleur pose deux carrés séparés : l'un a $${n}$ rangées de $${n}$ carreaux, l'autre a $${k}$ rangées de $${k}$ carreaux. Quel calcul donne le nombre total de carreaux ?`, b: `${n}^2 + ${k}^2`, h: 'Compte les carreaux de chaque carré séparément.', p: `Le premier carré compte $${n}^2$ carreaux, le deuxième $${k}^2$. On les ajoute.`,
f: [[`(${n} + ${k})^2`, `Ce calcul donne un seul grand carré de $${n + k}$ rangées. Il compte trop de carreaux.`], [`2 \\times ${n} + 2 \\times ${k}`, 'Ce calcul compte deux rangées de chaque sorte. Relis le nombre de rangées de chaque carré.'], [`${n}^2 \\times ${k}^2`, 'On réunit deux quantités de carreaux : quelle opération faut-il ?']] }][i];
return qcm({ title: 'Quelle expression pour cette situation ?', skill: 'Traduire une situation avec un carré ou un cube', statement: D.s, bon: x(D.b), faux: D.f.map(([e, m]) => [x(e), m]), hint1: D.h, hint2: 'L\'exposant ne porte que sur le nombre qu\'il touche. S\'il doit porter sur tout un calcul, il faut des parenthèses.', solution: `${D.p}\n\nLe calcul est ${x(D.b)}.` });
},
() => {
const [n, k] = cherche(() => [rnd(3, 11), rnd(1, 3)], ([x, y]) => x + y <= 12 && x !== y), m = n + k, u = 170 / m, v = m * m - n * n;
return exo({
title: 'Agrandir un carré de carreaux', skill: 'Calculer une différence de deux carrés',
statement: `Une mosaïque carrée a $${n}$ carreaux par côté (en bleu). On veut l'agrandir pour obtenir une mosaïque carrée de $${m}$ carreaux par côté. Combien de carreaux faut-il **ajouter** ?${fig(`Carré de ${m} rangées de ${m} carreaux. Dans un coin, ${n} rangées de ${n} carreaux sont en bleu. Les autres carreaux sont en orange.`, suite(m).map((i) => suite(m).map((j) => rect(j * u, i * u, u, u, { fond: i < n && j < n ? C.bleu : C.orange, w: 1.1 })).join('')).join(''))}`, answer: String(v),
hint1: 'Combien de carreaux y a-t-il avant ? Combien y en aura-t-il après ?', hint2: `Avant, il y a $${n}^2 = ${n * n}$ carreaux. Après, il y en a $${m}^2$.`,
solution: `Après : $${m}^2 = ${m * m}$ carreaux. Avant : $${n}^2 = ${n * n}$ carreaux.\n\n$${m * m} - ${n * n} = ${v}$ : il faut ajouter $${v}$ carreaux.`,
fautes: [{ a: k === 2 ? '4' : [String(k * k), String(2 * k)], m: `Tu es parti de la différence $${m} - ${n}$. Cherche plutôt le nombre de carreaux de chaque mosaïque, puis soustrais.` }, { a: String(2 * k * n), m: 'Regarde le coin où les deux bandes orange se rencontrent : as-tu compté ses carreaux ?' }, { a: String(m * m), m: 'C\'est le nombre total de carreaux de la grande mosaïque. Certains sont déjà posés.' }, { a: String(2 * k * m), m: 'Les carreaux du coin orange sont dans les deux bandes : tu les as comptés deux fois.' }]
});
},
() => {
const [n, X] = cherche(() => { const a = rnd(4, 11); return [a, rnd(a * a + 2, a * a + 2 * a - 1)]; }, ([a, x]) => x - a * a !== a && x - a * a !== a + 1), reste = rnd(0, 1), R = X - n * n, M = (n + 1) ** 2 - X;
const [obj, il, e] = pick([['chaises', 'elles', 'es'], ['jetons', 'ils', 's'], ['photos', 'elles', 'es'], ['pots de fleurs', 'ils', 's']]);
return exo({
title: 'Ranger en carré', skill: 'Placer un nombre entre deux carrés',
statement: `On a $${X}$ ${obj}, à ranger en carré : autant de rangées que d'objets dans une rangée. ${reste ? `On forme le plus grand carré possible. Combien de ${obj} ne sont pas utilisé${e} ?` : `On veut utiliser **tous** les ${obj}. Combien faut-il en ajouter, au minimum, pour former un carré complet ?`}`.replace('**tous** les chaises', '**toutes** les chaises').replace('**tous** les photos', '**toutes** les photos'), answer: String(reste ? R : M),
hint1: `Entre quels carrés qui se suivent le nombre $${X}$ se place-t-il ?`, hint2: reste ? `Le plus grand carré qui ne dépasse pas $${X}$ est $${n}^2 = ${n * n}$.` : `Le premier carré plus grand que $${X}$ est $${n + 1}^2 = ${(n + 1) ** 2}$.`,
solution: `$${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) ** 2}$, donc $${n}^2 < ${X} < ${n + 1}^2$.\n\n${reste ? `Le plus grand carré possible a $${n}$ rangées. $${X} - ${n * n} = ${R}$ : il reste $${R}$ ${obj}.` : `Il faut au moins $${n + 1}$ rangées. $${(n + 1) ** 2} - ${X} = ${M}$ : il faut ajouter $${M}$ ${obj}.`}`,
fautes: [{ a: String(reste ? M : R), m: reste ? 'C\'est ce qu\'il faudrait ajouter pour former le carré suivant. On demande ce qui reste.' : `C'est ce qui dépasse du plus grand carré possible. Ici, on veut tout utiliser : il faut un carré plus grand.` }, { a: [String(n), String(n + 1)], m: 'C\'est un nombre de rangées. Relis ce que l\'on demande.' }, { a: [String(n * n), String((n + 1) ** 2)], m: 'C\'est le nombre d\'objets d\'un carré complet. Relis ce que l\'on demande.' }]
});
}
],
4: [
() => {
const f = rnd(0, 2), a = rnd(2, 5), b = rnd(2, 9), x = f === 2 ? rnd(2, 5) : f ? cherche(() => rnd(3, 10), (y) => y + b <= 12) : rnd(3, 12), n = f === 2 ? 3 : 2;
const [E, R, S, F] = f === 1
? [[`Lui ajouter $${b}$.`, 'Élever le résultat au carré.', `Multiplier par $${a}$.`], a * (x + b) ** 2, [`Avant de multiplier par $${a}$, on avait $${a * (x + b) ** 2} \\div ${a} = ${(x + b) ** 2}$.`, `Le nombre positif dont le carré est $${(x + b) ** 2}$ est $${x + b}$.`, `Avant d'ajouter $${b}$, on avait $${x + b} - ${b} = ${x}$.`],
[{ a: String(x + b), m: `C'est le nombre obtenu après la première étape. Il reste à défaire l'addition de $${b}$.` }, { a: String((x + b) ** 2), m: 'C\'est le nombre juste après le carré. Il reste deux étapes à défaire.' }, { a: rep((x + b) ** 2 / 2 - b), m: 'Pour défaire un carré, on ne divise pas par $2$ : on cherche le nombre qui, multiplié par lui-même, donne ce résultat.' }, { a: String(x + 2 * b), m: 'Pour défaire une addition, on soustrait.' }]]
: [[`L'élever au ${n === 2 ? 'carré' : 'cube'}.`, `Multiplier le résultat par $${a}$.`, `Ajouter $${b}$.`], a * x ** n + b, [`Avant d'ajouter $${b}$, on avait $${a * x ** n + b} - ${b} = ${a * x ** n}$.`, `Avant de multiplier par $${a}$, on avait $${a * x ** n} \\div ${a} = ${x ** n}$.`, `Le nombre positif dont le ${n === 2 ? 'carré' : 'cube'} est $${x ** n}$ est $${x}$.`],
[{ a: String(x ** n), m: `C'est le nombre juste après le ${n === 2 ? 'carré' : 'cube'}. Il reste une étape à défaire.` }, { a: rep(x ** n / n), m: `Pour défaire un ${n === 2 ? 'carré' : 'cube'}, on ne divise pas par $${n}$ : on cherche le nombre écrit ${n === 2 ? 'deux' : 'trois'} fois comme facteur.` }, { a: String(a * x ** n), m: 'Tu as défait la dernière étape. Il en reste deux.' }].filter((z) => /^\d+(,\d)?$/.test(z.a))];
return exo({
title: 'Remonter un programme avec un carré ou un cube', skill: 'Retrouver un nombre de départ',
statement: `Voici un programme de calcul.\n\n- Choisir un nombre positif.\n${E.map((z) => `- ${z}`).join('\n')}\n\nOn obtient $${nb(R)}$. Quel nombre a-t-on choisi ?`, answer: String(x),
hint1: 'Pars du résultat et défais les étapes, de la dernière à la première.', hint2: S[0],
solution: `On remonte le programme à partir du résultat.\n\n${S.map((z, i) => `${i + 1}. ${z}`).join('\n')}\n\nLe nombre choisi est $${x}$. On vérifie : $${f === 1 ? `(${x} + ${b})^2 \\times ${a} = ${(x + b) ** 2} \\times ${a} = ${nb(R)}` : `${x}^${n} \\times ${a} + ${b} = ${x ** n} \\times ${a} + ${b} = ${nb(R)}`}$.`,
fautes: F.filter((z, i) => z.a !== String(x) && F.findIndex((y) => y.a === z.a) === i)
});
},
() => {
const som = (v) => [...String(v)].reduce((s, c) => s + Number(c), 0), carres = suite(13).map((i) => i * i);
const [t, A, B, I] = cherche(() => {
const r = rnd(3, 12), v = r * r, i = rnd(0, 4), a = 10 * rnd(1, 11) + 5, b = a + 10 * rnd(4, 8);
const T0 = [[v % 2 ? 'Je suis impair.' : 'Je suis pair.', (z) => z % 2 === v % 2], [v % 3 ? 'Je ne suis pas un multiple de $3$.' : 'Je suis un multiple de $3$.', (z) => (z % 3 === 0) === (v % 3 === 0)], [`La somme de mes chiffres est $${som(v)}$.`, (z) => som(z) === som(v)], [`Mon chiffre des unités est $${v % 10}$.`, (z) => z % 10 === v % 10], [v % 5 ? 'Je ne suis pas un multiple de $5$.' : 'Je suis un multiple de $5$.', (z) => (z % 5 === 0) === (v % 5 === 0)]][i];
return [v, a, b, T0];
}, ([v, a, b, [, f]]) => { const E = carres.filter((c) => c > a && c < b); return b < 165 && E.includes(v) && E.length >= 3 && E.filter(f).length === 1; });
const E = carres.filter((c) => c > A && c < B), autres = E.filter((c) => c !== t), r = Math.sqrt(t);
return exo({
title: 'Le nombre mystère', skill: 'Utiliser la liste des carrés avec d\'autres indices',
statement: `Je suis le carré d'un nombre entier.\n\nJe suis compris entre $${A}$ et $${B}$.\n\n${I[0]}\n\nQuel nombre suis-je ?`, answer: String(t),
hint1: `Écris tous les carrés compris entre $${A}$ et $${B}$.`, hint2: `Il y a $${E.length}$ carrés possibles : utilise le dernier indice pour choisir.`,
solution: `Les carrés compris entre $${A}$ et $${B}$ sont ${E.map((c) => `$${c}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nUn seul convient au dernier indice (« ${I[0].replace(/\.$/, '')} ») : $${t} = ${r}^2$.\n\nLe nombre mystère est $${t}$.`,
fautes: [{ a: autres.map(String), m: 'C\'est bien un carré de la bonne taille. Mais vérifie le dernier indice.' }, { a: String(r), m: 'C\'est le nombre que l\'on élève au carré. On demande le carré lui-même.' }, { a: carres.filter((c) => c > 9 && !E.includes(c) && c !== r).map(String), m: `C'est bien un carré, mais est-il compris entre $${A}$ et $${B}$ ?` }, { a: suite(B - A - 1).map((i) => A + 1 + i).filter((c) => I[1](c) && !carres.includes(c)).map(String), m: 'Ce nombre est entre les deux bornes et convient au dernier indice. Mais est-ce le carré d\'un nombre entier ?' }].filter((z) => z.a.length)
});
},
() => {
const n = rnd(4, 7), i = n - 2, k = rnd(0, 2), p = prenom(), v = [i ** 3, n ** 3 - i ** 3, 6 * i * i][k];
const Q = ['n\'ont **aucune** face peinte', 'ont **au moins une** face peinte', 'ont **exactement une** face peinte'][k], int = `$${n} - 2 = ${i}$`;
return exo({
title: 'Le grand cube peint', skill: 'Dénombrer avec des carrés et des cubes',
statement: `${p.nom} assemble de petits cubes blancs pour former un grand cube plein, avec $${n}$ petits cubes par arête. ${p.il === 'elle' ? 'Elle' : 'Il'} peint les six faces du grand cube, puis le démonte.${fig(`Grand cube formé de petits cubes, avec ${n} petits cubes le long de chaque arête.`, cube(n, 128 / n, C.orange))}Combien de petits cubes ${Q} ?`, answer: String(v),
hint1: ['Imagine qu\'on enlève toute la couche extérieure. Que reste-t-il ?', 'Compte plutôt les petits cubes qui n\'ont aucune face peinte, puis retire-les du total.', 'Sur une face du grand cube, lesquels ne touchent aucune arête ?'][k],
hint2: [`Le bloc intérieur est un cube : on enlève un petit cube à chaque bout, il en reste ${int} par arête.`, `Au total, il y a $${n}^3 = ${n ** 3}$ petits cubes. Le bloc intérieur a ${int} petits cubes par arête.`, `Sur une face, ils forment un carré de ${int} petits cubes de côté.`][k],
solution: [`On enlève la couche peinte : un petit cube à chaque bout d'une arête. Le bloc intérieur est un cube de ${int} petits cubes par arête.\n\n$${i}^3 = ${i ** 3}$ : $${v}$ petits cubes n'ont aucune face peinte.`,
`Au total, il y a $${n}^3 = ${n ** 3}$ petits cubes. Ceux qui n'ont aucune face peinte forment un cube intérieur de ${int} par arête : $${i}^3 = ${i ** 3}$.\n\n$${n ** 3} - ${i ** 3} = ${v}$ : $${v}$ petits cubes ont au moins une face peinte.`,
`Un petit cube a une seule face peinte s'il est sur une face, sans toucher une arête du grand cube. Sur chaque face, ils forment un carré de ${int} de côté : $${i}^2 = ${i * i}$.\n\nIl y a six faces : $6 \\times ${i * i} = ${v}$ petits cubes ont exactement une face peinte.`][k],
fautes: [{ a: String(n ** 3), m: 'C\'est le nombre total de petits cubes. Relis la question.' }, { a: String(6 * n * n), m: 'C\'est le nombre de petits carrés peints. Un petit cube placé au bord en a plusieurs.' }, { a: String(i ** 3), m: 'C\'est le nombre de petits cubes du bloc intérieur, sans peinture. Relis la question.' }, { a: String(n ** 3 - i ** 3), m: 'C\'est le nombre de petits cubes qui ont de la peinture, sur une ou plusieurs faces. Relis la question.' }, { a: String(6 * i * i), m: 'C\'est le nombre de petits cubes peints sur une seule face. Relis la question.' }, { a: String((n - 1) ** 3), m: 'La peinture touche les **deux** bouts de chaque arête, pas un seul.' }, { a: String(i * i), m: 'Tu as calculé un carré : c\'est une seule couche, ou une seule face. Continue le calcul.' }].filter((z, j, l) => z.a !== String(v) && l.findIndex((y) => y.a === z.a) === j)
});
},
() => {
const k = rnd(1, 3), D = cherche(() => rnd(10, 40), (d) => d % 8 !== 0 || k === 0), part = ['', 'la moitié', 'un quart', 'un huitième'][k], c = pick([['Des nénuphars envahissent un étang', 'Chaque jour, la surface couverte **double**', 'jours', 'l\'étang est entièrement couvert', 'jour', 'de l\'étang'], ['Des bactéries se développent dans un bocal', 'Chaque heure, la place occupée **double**', 'heures', 'le bocal est plein', 'heure', 'du bocal'], ['Une algue recouvre la vitre d\'un aquarium', 'Chaque semaine, la surface couverte **double**', 'semaines', 'la vitre est entièrement couverte', 'semaine', 'de la vitre']]);
const v = D - k, F = D / 2 ** k, u = c[2], un = c[4], e = un === 'jour' ? '' : 'e', L0 = suite(k).map((i) => `- ${i ? `$${i + 1}$ ${u} plus tôt` : `un${e} ${un} plus tôt`} : ${['la moitié', 'un quart', 'un huitième'][i]} ;`).join('\n').replace(/ ;$/, '.');
return exo({
title: 'La surface qui double', skill: 'Raisonner sur une quantité qui double',
statement: `${c[0]}. ${c[1]}. Au bout de $${D}$ ${u}, ${c[3]}. Au bout de combien ${/^h/.test(u) ? 'd\'' : 'de '}${u} ${part} ${c[5]} était-${k === 1 ? 'elle' : 'il'} ${c[3].includes('plein') ? 'occupé' : 'couvert'}${k === 1 ? 'e' : ''} ?`, answer: String(v),
hint1: `Pars de la fin et recule d'un${e} ${un} : quelle part était couverte ou occupée ?`, hint2: `Un${e} ${un} avant la fin, c'était la moitié. Et l${e ? 'a précédente' : 'e précédent'} ?`,
solution: `La quantité double, donc on la divise par $2$ chaque fois qu'on recule d'un${e} ${un}.\n\n${L0}\n\n$${D} - ${k} = ${v}$ : c'était au bout de $${v}$ ${u}.`,
fautes: [{ a: Number.isInteger(F) ? String(F) : rep(F), m: `Tu as partagé la durée. Mais la croissance n'est pas régulière : la quantité double d'un${e} ${un} à l'autre.` }, ...(k > 1 ? [{ a: String(D - 2 ** k), m: `Tu as retiré $${2 ** k}$. Recule pas à pas : que devient la part chaque fois que l'on recule d'un${e} ${un} ?` }] : []), { a: [D - 3, D - 2, D - 1].filter((z) => z !== v && (k === 1 || z !== D - 2 ** k)).map(String), m: 'L\'idée de reculer est bonne. Reprends étape par étape, à partir de la fin, en écrivant la part à chaque fois.' }, { a: String(D + 1), m: 'Ce moment vient après la fin. La part demandée est plus petite que le tout : était-ce avant ou après ?' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N4"] = "5e7d5b";
