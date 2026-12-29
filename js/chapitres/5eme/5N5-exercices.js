// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N5(tier = 1, mastery = 0) {
return this._h5_run('5N5', tier, mastery);
},
_h5_spec5N5({ M, m }) {
return [
[/Valeur d'une expression littérale \(b - ax\)/, () => { const f = m(/([A-Z]) = (\d+) - (\d+)x/), x = m(/x = (\d+)/)[1]; return f[0] && x ? `Remplace $x$ par sa valeur : $${f[1]} = ${f[2]} - ${f[3]} \\times ${x}$. Effectue d'abord le produit.` : null; }],
[/Résoudre ax \+ b = c/, () => { const f = m(/(\d+)x \+ (\d+) = (\d+)/); return f[0] ? `Cherche d'abord la valeur de $${f[1]}x$ : quel nombre, augmenté de $${f[2]}$, donne $${f[3]}$ ?` : null; }],
[/Trouver la solution parmi plusieurs nombres/, () => {
const a = m(/Parmi les nombres \$(-?[\d{},]+)/)[1], e = m(/égalité\*\* \$([^$]+)\$/)[1];
if (!a || !e) return null;
const l = (e.replace(/\\[a-zA-Z]+/g, '').match(/[a-zA-Z]/) || [])[0];
return l ? `Ici, commence par $${a}$ : remplace $${l}$ par $${a}$ dans $${e}$. Les deux membres sont-ils égaux ? Sinon, passe au nombre suivant.` : null;
}],
[/Signification d'une écriture littérale/, () => {
const e = M[0], f = '([a-z]|\\d+(?:\\{,\\}\\d+)?)';
if (!e) return null;
const pr = e.match(new RegExp(`^${f} \\\\times ${f}$`)), im = e.match(new RegExp(`^${f}([a-z])$`)), pw = e.match(/^([a-z])\^\{?(\d+)\}?$/);
const dbl = e.match(/^(\d+) \\times ([a-z]) \\times ([a-z])$/);
if (dbl && dbl[2] === dbl[3]) return `Ici, la lettre $${dbl[2]}$ est répétée : comment écrire $${dbl[2]} \\times ${dbl[2]}$ avec un exposant ? Vois ensuite quel signe $\\times$ tu peux supprimer.`;
if (pr) return pr[1] === pr[2] ? `Ici, le facteur $${pr[1]}$ est répété : comment écrire ce produit avec un exposant ?` : `Ici, dans $${e}$, peut-on supprimer le signe $\\times$ ? Rappelle-toi aussi dans quel ordre on écrit un nombre et une lettre.`;
if (im) return `Ici, aucun signe n'est écrit entre $${im[1]}$ et $${im[2]}$ : quelle opération est sous-entendue ? Réécris l'expression avec ce signe.`;
if (pw) return `Ici, l'exposant $${pw[2]}$ indique combien de fois $${pw[1]}$ est répété comme facteur : écris ce produit en entier.`;
return null;
}]
];
},
_h5_old5N5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['add_terms', 'sub_terms', 'single_x', 'three_terms', 'mult_terms']);
if (subType === 'add_terms') {
const a = this.randInt(2, 8);
const b = this.randInt(2, 8);
const sum = a + b;
return {
chapterId: '5N5',
tier: 1,
title: "Réduction d'une somme de termes en x",
statement: `Réduire l'expression littérale suivante :\n$$A = ${a}x + ${b}x$$`,
type: "exact",
answerType: 'developpement',
answer: `${sum}x`,
hint1: `Factorise par $x$ : $(${a} + ${b})x$.`,
solution: `$$A = (${a} + ${b})x = ${sum}x$$`
};
} else if (subType === 'sub_terms') {
const b = this.randInt(2, 5);
const a = b + this.randInt(1, 6);
const diff = a - b;
const ans = diff === 1 ? 'x' : `${diff}x`;
return {
chapterId: '5N5',
tier: 1,
title: "Réduction d'une différence de termes en x",
statement: `Réduire l'expression littérale suivante :\n$$B = ${a}x - ${b}x$$`,
type: "exact",
answerType: 'developpement',
answer: ans,
hint1: `Soustrais les coefficients : $(${a} - ${b})x$.`,
solution: `$$B = (${a} - ${b})x = ${ans}$$`
};
} else if (subType === 'single_x') {
const a = this.randInt(2, 7);
const isAdd = Math.random() > 0.5;
if (isAdd) {
return {
chapterId: '5N5',
tier: 1,
title: "Réduction avec le terme x seul",
statement: `Réduire l'expression littérale suivante :\n$$C = x + ${a}x$$`,
type: "exact",
answerType: 'developpement',
answer: `${1 + a}x`,
hint1: `Rappelle-toi que $x = 1 \\times x$. Donc $x + ${a}x = (1 + ${a})x$.`,
solution: `$$C = x + ${a}x = (1 + ${a})x = ${1 + a}x$$`
};
} else {
return {
chapterId: '5N5',
tier: 1,
title: "Réduction avec le terme x seul",
statement: `Réduire l'expression littérale suivante :\n$$C = ${a}x - x$$`,
type: "exact",
answerType: 'developpement',
answer: a === 2 ? 'x' : `${a - 1}x`,
hint1: `Rappelle-toi que $x = 1 \\times x$. Donc $${a}x - x = (${a} - 1)x$.`,
solution: `$$C = ${a}x - x = (${a} - 1)x = ${a === 2 ? '' : a - 1}x$$`
};
}
} else if (subType === 'three_terms') {
const a = this.randInt(2, 5);
const b = this.randInt(2, 4);
const c = this.randInt(1, 4);
const sum = a + b + c;
return {
chapterId: '5N5',
tier: 1,
title: "Réduction de trois termes en x",
statement: `Réduire l'expression littérale suivante :\n$$D = ${a}x + ${b}x + ${c}x$$`,
type: "exact",
answerType: 'developpement',
answer: `${sum}x`,
hint1: `Additionne les trois coefficients ensemble : $(${a} + ${b} + ${c})x$.`,
solution: `$$D = (${a} + ${b} + ${c})x = ${sum}x$$`
};
} else {
const a = this.randInt(2, 6);
const b = this.randInt(2, 7);
const prod = a * b;
return {
chapterId: '5N5',
tier: 1,
title: "Multiplication d'un entier par un monôme",
statement: `Simplifier l'expression littérale suivante :\n$$E = ${a} \\times (${b}x)$$`,
type: "exact",
answerType: 'developpement',
answer: `${prod}x`,
hint1: `Multiplie les deux nombres ensemble : $(${a} \\times ${b}) \\times x$.`,
solution: `$$E = (${a} \\times ${b})x = ${prod}x$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['ax_plus_b', 'ax_minus_b', 'b_minus_ax', 'factor_par', 'square_plus']);
if (subType === 'ax_plus_b') {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const x = this.randInt(2, 6);
const ans = a * x + b;
return {
chapterId: '5N5',
tier: 2,
title: "Valeur d'une expression littérale (ax + b)",
statement: `Calculer la valeur numérique de $B = ${a}x + ${b}$ pour $x = ${x}$ :`,
type: "exact",
answer: String(ans),
hint1: `Remplace $x$ par ${x} : calcule $${a} \\times ${x} + ${b}$.`,
solution: `$$B = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${ans}$$`
};
} else if (subType === 'ax_minus_b') {
const a = this.randInt(3, 7);
const x = this.randInt(3, 6);
const b = this.randInt(1, a * x - 1);
const ans = a * x - b;
return {
chapterId: '5N5',
tier: 2,
title: "Valeur d'une expression littérale (ax - b)",
statement: `Calculer la valeur numérique de $C = ${a}x - ${b}$ pour $x = ${x}$ :`,
type: "exact",
answer: String(ans),
hint1: `Remplace $x$ par ${x} : effectue d'abord la multiplication $${a} \\times ${x}$, puis soustrais ${b}.`,
solution: `$$C = ${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${ans}$$`
};
} else if (subType === 'b_minus_ax') {
const a = this.randInt(2, 5);
const x = this.randInt(2, 5);
let b = a * x + this.randInt(2, 10);
if (b === 2 * a * x) b += 1;
const ans = b - a * x;
return {
chapterId: '5N5',
tier: 2,
title: "Valeur d'une expression littérale (b - ax)",
statement: `Calculer la valeur numérique de $D = ${b} - ${a}x$ pour $x = ${x}$ :`,
type: "exact",
answer: String(ans),
hint1: `Attention aux priorités : calcule d'abord le produit $${a} \\times ${x}$, puis soustrais-le à $${b}$.`,
solution: `$$D = ${b} - (${a} \\times ${x}) = ${b} - ${a * x} = ${ans}$$`
};
} else if (subType === 'factor_par') {
const a = this.randInt(2, 5);
const b = this.randInt(1, 6);
const x = this.randInt(2, 6);
const ans = a * (x + b);
return {
chapterId: '5N5',
tier: 2,
title: "Valeur d'une expression avec parenthèses",
statement: `Calculer la valeur numérique de $E = ${a}(x + ${b})$ pour $x = ${x}$ :`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord l'opération entre parenthèses : $(${x} + ${b})$, puis multiplie par $${a}$.`,
solution: `$$E = ${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${ans}$$`
};
} else {
const a = this.randInt(1, 9);
const x = this.randInt(3, 9);
const ans = x * x + a;
return {
chapterId: '5N5',
tier: 2,
title: "Valeur d'une expression avec carré",
statement: `Calculer la valeur numérique de $F = x^2 + ${a}$ pour $x = ${x}$ :`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord le carré $${x}^2 = ${x} \\times ${x}$, puis ajoute $${a}$.`,
solution: `$$F = ${x}^2 + ${a} = ${x * x} + ${a} = ${ans}$$`
};
}
} else if (t === 3) {
const isSolution = Math.random() < 0.5;
const subType = this.randChoice(['add', 'sub', 'parentheses', 'both_sides']);
if (subType === 'add') {
const a = this.randInt(2, 6);
const x = this.randInt(2, 7);
const b = this.randInt(1, 9);
const leftVal = a * x + b;
const c = isSolution ? leftVal : leftVal + this.randChoice([-4, -3, -2, 2, 3, 4]);
let correctOption = '';
let options = [];
let solution = '';
if (isSolution) {
correctOption = `Oui, car $${a} \\times ${x} + ${b} = ${c}$`;
options = [
correctOption,
`Non, car le membre de gauche vaut $${c + 2}$`,
`Non, car $${a}${x} + ${b} = ${10 * a + x + b} \\neq ${c}$`,
`On ne peut pas savoir sans chercher toutes les solutions`
];
solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme les deux membres sont égaux ($${leftVal} = ${c}$), le nombre **${x} est bien solution** de l'égalité.`;
} else {
correctOption = `Non, car pour $x = ${x}$, $${a} \\times ${x} + ${b} = ${leftVal} \\neq ${c}$`;
options = [
correctOption,
`Oui, car $${a} \\times ${x} + ${b} = ${c}$`,
`Non, car $${a}${x} + ${b} = ${10 * a + x + b} \\neq ${c}$`,
`On ne peut pas savoir sans chercher toutes les solutions`
];
solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme $${leftVal} \\neq ${c}$, l'égalité n'est pas vérifiée : le nombre **${x} n'est pas solution** de l'égalité.`;
}
return {
chapterId: '5N5',
tier: 3,
title: "Tester si un nombre est solution (5ème)",
statement: `On considère l'égalité : $${a}x + ${b} = ${c}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
type: "mcq",
options,
answer: correctOption,
correctIndex: 0,
hint1: `Remplace $x$ par ${x} dans le membre de gauche ($${a} \\times ${x} + ${b}$) et compare le résultat avec ${c}.`,
solution
};
} else if (subType === 'sub') {
const a = this.randInt(3, 7);
const x = this.randInt(3, 8);
const b = this.randInt(1, 8);
const leftVal = a * x - b;
const c = isSolution ? leftVal : leftVal + this.randChoice(leftVal > 4 ? [-4, -2, 2, 4] : [2, 4]);
let correctOption = '';
let options = [];
let solution = '';
if (isSolution) {
correctOption = `Oui, car $${a} \\times ${x} - ${b} = ${c}$`;
options = [
correctOption,
`Non, car $${a} \\times ${x} - ${b} = ${c + 3}$`,
`Non, car le membre de gauche vaut $${a * x + b}$`,
`On ne peut pas savoir sans chercher toutes les solutions`
];
solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme les deux membres sont égaux ($${leftVal} = ${c}$), le nombre **${x} est bien solution** de l'égalité.`;
} else {
correctOption = `Non, car pour $x = ${x}$, $${a} \\times ${x} - ${b} = ${leftVal} \\neq ${c}$`;
options = [
correctOption,
`Oui, car $${a} \\times ${x} - ${b} = ${c}$`,
`Non, car $${a}${x} - ${b} = ${10 * a + x - b} \\neq ${c}$`,
`On ne peut pas savoir sans chercher toutes les solutions`
];
solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme $${leftVal} \\neq ${c}$, l'égalité n'est pas vérifiée : le nombre **${x} n'est pas solution** de l'égalité.`;
}
return {
chapterId: '5N5',
tier: 3,
title: "Tester si un nombre est solution (5ème)",
statement: `On considère l'égalité : $${a}x - ${b} = ${c}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
type: "mcq",
options,
answer: correctOption,
correctIndex: 0,
hint1: `Remplace $x$ par ${x} dans le membre de gauche : calcule $${a} \\times ${x} - ${b}$ et compare avec ${c}.`,
solution
};
} else if (subType === 'parentheses') {
const a = this.randInt(2, 5);
const x = this.randInt(2, 6);
const b = this.randInt(1, 5);
const leftVal = a * (x + b);
const c = isSolution ? leftVal : leftVal + this.randChoice([-3, -2, 2, 3]);
let correctOption = '';
let options = [];
let solution = '';
if (isSolution) {
correctOption = `Oui, car $${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${c}$`;
options = [
correctOption,
`Non, car $${a} \\times ${x} + ${b} = ${a * x + b} \\neq ${c}$`,
`Non, car $${a} + ${x} + ${b} = ${a + x + b} \\neq ${c}$`,
`On ne peut pas savoir sans développer`
];
solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a}(${x} + ${b}) = ${a} \\times ${x + b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme les deux membres sont égaux ($${leftVal} = ${c}$), le nombre **${x} est bien solution**.`;
} else {
correctOption = `Non, car pour $x = ${x}$, $${a} \\times (${x} + ${b}) = ${leftVal} \\neq ${c}$`;
options = [
correctOption,
`Oui, car $${a} \\times (${x} + ${b}) = ${c}$`,
a * x + b === c ? `Oui, car $${a} \\times ${x} + ${b} = ${c}$` : `Non, car $${a} \\times ${x} + ${b} = ${a * x + b} \\neq ${c}$`,
`On ne peut pas savoir sans développer`
];
solution = `• Pour $x = ${x}$, calculons le membre de gauche :\n$$${a}(${x} + ${b}) = ${a} \\times ${x + b} = ${leftVal}$$\n• Le membre de droite vaut $${c}$.\n• Comme $${leftVal} \\neq ${c}$, l'égalité n'est pas vérifiée : le nombre **${x} n'est pas solution**.`;
}
return {
chapterId: '5N5',
tier: 3,
title: "Tester une égalité avec parenthèses (5ème)",
statement: `On considère l'égalité : $${a}(x + ${b}) = ${c}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
type: "mcq",
options,
answer: correctOption,
correctIndex: 0,
hint1: `Remplace $x$ par ${x} dans le membre de gauche : calcule $${a} \\times (${x} + ${b})$ et compare le résultat avec ${c}.`,
solution
};
} else {
const a = this.randInt(3, 6);
const cCoeff = this.randInt(1, a - 1);
const x = this.randInt(2, 6);
const b = this.randInt(1, 8);
const leftVal = a * x + b;
const d = isSolution ? (leftVal - cCoeff * x) : Math.max(1, leftVal - cCoeff * x + this.randChoice([-3, -2, 2, 3]));
const rightVal = cCoeff * x + d;
let correctOption = '';
let options = [];
let solution = '';
if (isSolution) {
correctOption = `Oui, car les deux membres valent $${leftVal}$`;
options = [
correctOption,
`Non, car le membre de gauche vaut $${a + x + b}$`,
`Non, car il y a des $x$ des deux côtés`,
`On ne peut pas savoir sans chercher toutes les solutions`
];
solution = `• Membre de gauche pour $x = ${x}$ :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Membre de droite pour $x = ${x}$ :\n$$${cCoeff} \\times ${x} + ${d} = ${cCoeff * x} + ${d} = ${rightVal}$$\n• Comme $${leftVal} = ${rightVal}$, l'égalité est vérifiée : **${x} est solution**.`;
} else {
correctOption = `Non, car le membre de gauche vaut $${leftVal}$ et celui de droite vaut $${rightVal}$`;
options = [
correctOption,
`Oui, car en remplaçant $x$ par $${x}$ on trouve le même résultat`,
`Non, car il y a des $x$ des deux côtés`,
`On ne peut pas savoir sans chercher toutes les solutions`
];
solution = `• Membre de gauche pour $x = ${x}$ :\n$$${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${leftVal}$$\n• Membre de droite pour $x = ${x}$ :\n$$${cCoeff} \\times ${x} + ${d} = ${cCoeff * x} + ${d} = ${rightVal}$$\n• Comme $${leftVal} \\neq ${rightVal}$, l'égalité n'est pas vérifiée : **${x} n'est pas solution**.`;
}
return {
chapterId: '5N5',
tier: 3,
title: "Tester une égalité (5ème)",
statement: `On considère l'égalité : $${a}x + ${b} = ${cCoeff}x + ${d}$.\n**Le nombre $${x}$ est-il solution de cette égalité ?**`,
type: "mcq",
options,
answer: correctOption,
correctIndex: 0,
hint1: `Calcule séparément le membre de gauche ($${a} \\times ${x} + ${b}$) et le membre de droite ($${cCoeff} \\times ${x} + ${d}$) pour $x = ${x}$.`,
solution
};
}
} else {
const subType = this.randChoice(['ax_eq_b', 'ax_plus_b_eq_c', 'x_div_a_eq_b']);
if (subType === 'ax_eq_b') {
const a = this.randInt(3, 8);
const x = this.randInt(2, 9);
const b = a * x;
return {
chapterId: '5N5',
tier: 4,
title: "Défi : trouver x dans ax = b",
statement: `Trouver la valeur de $x$ :\n$$${a}x = ${b}$$`,
type: "exact",
answer: String(x),
hint1: `Quel nombre, multiplié par $${a}$, donne $${b}$ ? Utilise l'opération inverse de la multiplication.`,
solution: `$$x = ${b} \\div ${a} = ${x}$$`
};
} else if (subType === 'ax_plus_b_eq_c') {
const a = this.randInt(2, 6);
const x = this.randInt(2, 8);
const b = this.randInt(1, 9);
const c = a * x + b;
return {
chapterId: '5N5',
tier: 4,
title: "Pour aller plus loin : Résoudre ax + b = c",
statement: `**Pour aller plus loin** (notion étudiée en 4e). Trouver la valeur de $x$ :\n$$${a}x + ${b} = ${c}$$`,
type: "exact",
answer: String(x),
hint1: `Isole le terme en $x$ en soustrayant $${b}$ de chaque côté, puis divise par $${a}$.`,
solution: `$$${a}x = ${c} - ${b} = ${c - b} \\implies x = \\frac{${c - b}}{${a}} = ${x}$$`
};
} else {
const a = this.randInt(2, 6);
const b = this.randInt(3, 9);
const x = a * b;
return {
chapterId: '5N5',
tier: 4,
title: "Défi : trouver x dans x / a = b",
statement: `Trouver la valeur de $x$ :\n$$\\frac{x}{${a}} = ${b}$$`,
type: "exact",
answer: String(x),
hint1: `Quel nombre, divisé par $${a}$, donne $${b}$ ? Utilise l'opération inverse de la division.`,
solution: `$$x = ${b} \\times ${a} = ${x}$$`
};
}
}
},
_h5_cfg5N5() {
const RED = "**Réduire** une somme de termes en $x$ : on additionne (ou soustrait) les coefficients, $ax + bx = (a + b)x$. Rappel : $x = 1 \\times x$.";
const SUB = "**Substituer** : on remplace la lettre par sa valeur (en rétablissant le signe × sous-entendu, $3x = 3 \\times x$), puis on calcule en respectant les priorités.";
const TEST = "**Tester une égalité** : on calcule séparément les deux membres pour la valeur donnée ; l'égalité est vraie seulement si on obtient le même nombre.";
const EQ = "**Trouver une inconnue** : on utilise l'opération inverse. Si $x + b = c$, alors $x = c - b$ ; si $a \\times x = c$, alors $x = c \\div a$ ; puis on vérifie en remplaçant.";
const EQ2 = "**Pour aller plus loin** : on peut ajouter (ou soustraire) un même nombre aux deux membres d'une égalité, et les multiplier (ou diviser) par un même nombre non nul.";
return {
old: [2, 3, 2, 1],
h1: [
[/x seul/, "Le terme $x$ seul a pour coefficient 1 : additionne les coefficients."],
[/trois termes/, "Additionne les trois coefficients, puis écris le résultat devant $x$."],
[/Multiplication d'un entier/, "Multiplie les deux nombres entre eux et garde la lettre $x$."],
[/somme de termes/, "Additionne les deux coefficients et garde la lettre $x$."],
[/différence de termes/, "Soustrais les deux coefficients et garde la lettre $x$."],
[/\(b - ax\)/, "Remplace $x$ par sa valeur ; calcule d'abord le produit, puis la soustraction."],
[/avec carré/, "Remplace $x$ par sa valeur ; le carré se calcule avant l'addition."],
[/avec parenthèses/, "Remplace $x$ par sa valeur ; commence par la parenthèse, puis multiplie."],
[/\(ax \+ b\)/, "Remplace $x$ par sa valeur : calcule le produit, puis ajoute le nombre."],
[/\(ax - b\)/, "Remplace $x$ par sa valeur : calcule le produit, puis soustrais le nombre."],
[/égalité avec parenthèses/, "Remplace $x$ par le nombre proposé dans le membre de gauche, calcule-le (parenthèse d'abord) et compare au membre de droite."],
[/si un nombre est solution/, "Remplace $x$ par le nombre proposé dans le membre de gauche, calcule-le et compare avec le membre de droite."],
[/Tester une égalité/, "Calcule séparément le membre de gauche et le membre de droite pour la valeur proposée, puis compare-les."],
[/ax = b/, "Quel nombre multiplié par le coefficient donne le second membre ? Utilise l'opération inverse : la division."],
[/x \/ a = b/, "Quel nombre divisé par le diviseur donne le second membre ? Utilise l'opération inverse : la multiplication."],
[/ax \+ b = c/, "Commence par isoler le terme en $x$ (enlève le nombre ajouté), puis divise par le coefficient."]
],
h2: [
[/Réduction/, RED],
[/Valeur d'une expression/, SUB],
[/Tester/, TEST],
[/ax \+ b = c/, EQ2],
[/Résoudre/, EQ]
],
h2def: [RED, SUB, TEST, EQ],
f: {
1: ['subst1', 'convention', 'trou_simple', 'formule_carre', 'somme_ou_produit'],
2: ['formule_contexte', 'tester_liste', 'subst_deux', 'factoriser_simple', 'somme_ou_produit'],
3: ['resoudre_ax', 'resoudre_ax', 'subst_carre', 'tester_liste', 'factoriser_aire', 'factoriser_complet', 'contre_exemple', 'conjecture'],
4: ['eq_contexte', 'demontrer_multiple', 'demontrer_programme', 'formule_inverse', 'contre_exemple', 'plus_loin']
}
};
},
_h5_gen5N5(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const SUB = "**Substituer** : on remplace la lettre par sa valeur (en rétablissant le signe × sous-entendu, $3x = 3 \\times x$), puis on calcule en respectant les priorités.";
const EQ = "**Trouver une inconnue** : on utilise l'opération inverse. Si $x + b = c$, alors $x = c - b$ ; si $a \\times x = c$, alors $x = c \\div a$ ; puis on vérifie en remplaçant.";
const EQ2 = "**Pour aller plus loin** : on peut ajouter (ou soustraire) un même nombre aux deux membres d'une égalité, et les multiplier (ou diviser) par un même nombre non nul.";
const APL = '**Pour aller plus loin** (notion étudiée en 4e).';
const FAC = "**Factoriser** : on utilise $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$ de droite à gauche, en repérant un facteur commun à tous les termes.";
if (fam === 'plus_loin') fam = this.randChoice(['pense_nombre', 'ax_b_cx_d', 'plus_loin_axb']);
if (fam === 'somme_ou_produit') {
const a = R(2, 9), b = R(2, 9), c = R(2, 9);
const S = 'Une somme', D = 'Une différence', P = 'Un produit';
const simple = [
[`${a}x + ${b}`, S, `on multiplie $x$ par $${a}$, puis on ajoute $${b}$`, 'une addition', `termes $${a}x$ et $${b}$`],
[`${b} + ${a}x`, S, `on multiplie $x$ par $${a}$, puis on ajoute $${b}$`, 'une addition', `termes $${b}$ et $${a}x$`],
[`${a}x - ${b}`, D, `on multiplie $x$ par $${a}$, puis on soustrait $${b}$`, 'une soustraction', `termes $${a}x$ et $${b}$`],
[`${b} - ${a}x`, D, `on multiplie $x$ par $${a}$, puis on soustrait le résultat de $${b}$`, 'une soustraction', `termes $${b}$ et $${a}x$`],
[`x^2 - ${b}`, D, `on élève $x$ au carré, puis on soustrait $${b}$`, 'une soustraction', `termes $x^2$ et $${b}$`],
[`${a}(x + ${b})`, P, `on ajoute $${b}$ à $x$, puis on multiplie par $${a}$`, 'une multiplication', `facteurs $${a}$ et $x + ${b}$`],
[`${a}(x - ${b})`, P, `on soustrait $${b}$ à $x$, puis on multiplie par $${a}$`, 'une multiplication', `facteurs $${a}$ et $x - ${b}$`],
[`${a}x^2`, P, `on élève $x$ au carré, puis on multiplie par $${a}$`, 'une multiplication', `facteurs $${a}$ et $x^2$`]
];
const plus = [
[`x(x + ${b})`, P, `on ajoute $${b}$ à $x$, puis on multiplie le résultat par $x$`, 'une multiplication', `facteurs $x$ et $x + ${b}$`],
[`x^2 + ${b}`, S, `on élève $x$ au carré, puis on ajoute $${b}$`, 'une addition', `termes $x^2$ et $${b}$`],
[`${a}(x + ${b}) + ${c}`, S, `on ajoute $${b}$ à $x$, on multiplie par $${a}$, puis on ajoute $${c}$`, 'une addition', `termes $${a}(x + ${b})$ et $${c}$`],
[`${a}(x + ${b}) - ${c}`, D, `on ajoute $${b}$ à $x$, on multiplie par $${a}$, puis on soustrait $${c}$`, 'une soustraction', `termes $${a}(x + ${b})$ et $${c}$`],
[`(x + ${a})(x + ${b})`, P, 'on calcule chaque parenthèse, puis on multiplie les deux résultats', 'une multiplication', `facteurs $x + ${a}$ et $x + ${b}$`],
[`${c} + ${a}(x - ${b})`, S, `on soustrait $${b}$ à $x$, on multiplie par $${a}$, puis on ajoute le résultat à $${c}$`, 'une addition', `termes $${c}$ et $${a}(x - ${b})$`],
[`${c} - ${a}x`, D, `on multiplie $x$ par $${a}$, puis on soustrait le résultat de $${c}$`, 'une soustraction', `termes $${c}$ et $${a}x$`],
[`${a}xy`, P, `on multiplie $${a}$ par $x$, puis le résultat par $y$`, 'une multiplication', `facteurs $${a}$, $x$ et $y$`]
];
const [e, nat, ordre, op, noms] = this.randChoice(t === 1 ? simple : [...simple, ...plus, ...plus]);
return this._h5_mcq({
title: 'Somme, différence ou produit ?',
statement: `Quelle est la nature de l'expression $A = ${e}$ ?`,
hint1: "Choisis une valeur pour la lettre et suis les calculs dans l'ordre des priorités : quelle opération fais-tu en dernier ?",
hint2: "**Nature d'une expression** : on la nomme d'après la **dernière opération** effectuée (addition, soustraction ou multiplication), en respectant les priorités.",
solution: `**Étape 1** : on suit le calcul : ${ordre}.\n**Étape 2** : la dernière opération effectuée est ${op}.\n**Conclusion** : $A$ est ${nat.toLowerCase()}, de ${noms}.`,
_v: { k: '5N5.nature', e }
}, nat, [S, D, P, 'Un quotient'].filter(o => o !== nat));
}
if (fam === 'factoriser_simple') {
const k = R(2, 9), b = this.randChoice([1, 1, R(2, 9), R(2, 9), R(2, 9)]), s = this.randChoice(['+', '-']);
const E = `${k}x ${s} ${k * b}`, F = `${k}(x ${s} ${b})`;
return this._h5_q({
title: 'Factoriser une expression',
statement: `Factoriser complètement l'expression :\n$$${E}$$\n**Écrire la forme factorisée.**`,
answer: `${k}(x${s}${b})`,
answerType: 'factorisation',
hint1: "Cherche le plus grand nombre qui divise à la fois le coefficient de $x$ et l'autre nombre : c'est le facteur commun.",
hint2: `${FAC} Écris $${k}x$ comme un produit, puis fais de même pour l'autre terme avec le même facteur.${b === 1 ? ' Un terme égal au facteur commun se multiplie par $1$.' : ''}`,
solution: `**Étape 1** : $${k}x = ${k} \\times x$ et $${k * b} = ${k} \\times ${b}$.\n**Étape 2** : $${E} = ${k} \\times x ${s} ${k} \\times ${b} = ${F}$.\n**Vérification** : en développant $${F}$, on retrouve $${E}$.`,
_v: { k: '5N5.fact', a: k, b: s === '+' ? k * b : -k * b }
});
}
if (fam === 'factoriser_aire') {
let k, a, b;
do { k = R(2, 9); a = R(1, 4); b = R(2, 12); } while (this.gcd(a, b) !== 1);
const lx = a === 1 ? 'x' : `${a}x`, moins = R(0, 2) === 0, s = moins ? '-' : '+';
const E = `${k * a}x ${s} ${k * b}`, F = `${k}(${lx} ${s} ${b})`;
const st = 'stroke="var(--text-main, #334155)" stroke-width="2"';
const tx = (x, y, lab) => this._h5_tx(x, y, lab, { size: 14 });
const fig = moins
? this._h5_svg(300, 150, `<rect x="40" y="24" width="240" height="90" fill="rgba(59,130,246,0.10)" ${st}/><rect x="190" y="24" width="90" height="90" fill="rgba(220,38,38,0.12)" ${st} stroke-dasharray="6 4"/>${tx(22, 74, String(k))}${tx(160, 16, lx)}${tx(235, 136, String(b))}${this._h5_tx(235, 74, 'retiré', { size: 12 })}`)
: this._h5_svg(300, 150, `<rect x="40" y="24" width="150" height="90" fill="rgba(59,130,246,0.10)" ${st}/><rect x="190" y="24" width="90" height="90" fill="rgba(234,179,8,0.15)" ${st}/>${tx(22, 74, String(k))}${tx(115, 136, lx)}${tx(235, 136, String(b))}`);
return this._h5_q({
title: moins ? 'Factoriser avec une aire (rectangle découpé)' : 'Factoriser avec une aire (rectangles accolés)',
statement: moins
? `On retire d'un rectangle de largeur $${k}$ cm et de longueur $${lx}$ cm une bande de même largeur et de longueur $${b}$ cm (on suppose que $${lx}$ est plus grand que $${b}$).\n${fig}\nL'aire restante, en cm², est $A = ${E}$.\n**Écrire $A$ sous forme factorisée (factorisation complète).**`
: `Deux rectangles de même largeur $${k}$ cm sont accolés. Leurs longueurs sont $${lx}$ cm et $${b}$ cm, où $x$ désigne un nombre positif.\n${fig}\nL'aire totale, en cm², est $A = ${E}$.\n**Écrire $A$ sous forme factorisée (factorisation complète).**`,
answer: `${k}(${lx}${s}${b})`,
answerType: 'factorisation',
hint1: moins ? 'La partie restante est un rectangle : exprime sa largeur et sa longueur.' : 'Les deux rectangles accolés forment un grand rectangle : exprime sa largeur et sa longueur.',
hint2: moins
? `**Aire et factorisation** : si on retire d'un rectangle de largeur $k$ et de longueur $a$ une bande de largeur $k$ et de longueur $b$, il reste $ka - kb = k(a - b)$. Ici, la largeur commune est $${k}$.`
: `**Aire et factorisation** : deux rectangles de même largeur $k$, de longueurs $a$ et $b$, ont pour aire totale $ka + kb = k(a + b)$. Ici, la largeur commune est $${k}$.`,
solution: `**Étape 1** : ${moins ? `il reste un rectangle de largeur $${k}$ et de longueur $${lx} - ${b}$` : `les rectangles accolés forment un grand rectangle de largeur $${k}$ et de longueur $${lx} + ${b}$`}.\n**Étape 2** : son aire est donc $${F}$, d'où $A = ${E} = ${F}$.\n**Vérification** : en développant $${F}$, on retrouve $${E}$.`,
_v: { k: '5N5.fact', a: k * a, b: (moins ? -1 : 1) * k * b }
});
}
if (fam === 'factoriser_complet') {
let k, a, b;
do { k = R(2, 9); a = R(2, 7); b = R(1, 9); } while (this.gcd(a, b) !== 1);
const s = this.randChoice(['+', '+', '-']);
const E = `${k * a}x ${s} ${k * b}`, F = `${k}(${a}x ${s} ${b})`;
const dv = [];
for (let d = 1; d <= k; d++) if (k % d === 0) dv.push(d);
const divs = `${dv.slice(0, -1).map(d => `$${d}$`).join(', ')} et $${k}$`;
return this._h5_q({
title: 'Factoriser complètement',
statement: `Factoriser complètement l'expression :\n$$${E}$$\n**Écrire la forme factorisée.**`,
answer: `${k}(${a}x${s}${b})`,
answerType: 'factorisation',
hint1: "Cherche le **plus grand** nombre qui divise à la fois le coefficient de $x$ et l'autre nombre.",
hint2: `${FAC} Ici, les diviseurs communs à $${k * a}$ et $${k * b}$ sont ${divs}. Dans la parenthèse, les nombres restants ne doivent plus avoir de diviseur commun autre que $1$.`,
solution: `**Étape 1** : $${k * a}x = ${k} \\times ${a}x$ et $${k * b} = ${k} \\times ${b}$, et les nombres $${a}$ et $${b}$ n'ont plus de diviseur commun autre que $1$.\n**Étape 2** : $${E} = ${k} \\times ${a}x ${s} ${k} \\times ${b} = ${F}$.\n**Vérification** : en développant $${F}$, on retrouve $${E}$.`,
_v: { k: '5N5.fact', a: k * a, b: (s === '+' ? 1 : -1) * k * b }
});
}
if (fam === 'contre_exemple') {
const pr = this.randChoice(['Léa', 'Noé', 'Zoé', 'Tom', 'Inès', 'Malo']);
const NON = 'On ne peut pas le prouver sans essayer tous les nombres';
const H2 = "**Contre-exemple** : pour prouver qu'une affirmation générale est fausse, il suffit d'un seul cas où elle n'est pas vérifiée.";
if (R(0, 2) > 0) {
const a = R(1, 6);
let b = R(1, 6), c = R(0, 7);
while (b === a) b = R(1, 6);
while (c === a || c === b) c = R(0, 7);
const s = a + b, p = a * b;
const opt = z => `$x = ${z}$`;
return this._h5_mcq({
title: 'Réfuter avec un contre-exemple',
statement: `${pr} affirme : « Pour n'importe quel nombre $x$, on a $x^2 + ${p} = ${s}x$. » Cette égalité est vraie pour $x = ${a}$.\n**Quelle réponse prouve que cette affirmation est fausse ?**`,
hint1: 'Un contre-exemple est une valeur de $x$ pour laquelle les deux membres ne sont pas égaux : teste chaque proposition.',
hint2: `${H2} Calcule $x^2 + ${p}$ et $${s}x$ pour chaque valeur proposée.`,
solution: `On calcule les deux membres pour chaque valeur :\n${[a, b, c].map(z => `- pour $x = ${z}$ : $${z}^2 + ${p} = ${z * z + p}$ et $${s} \\times ${z} = ${s * z}$ : ${z * z + p === s * z ? 'les deux membres sont égaux' : 'les deux membres sont différents'}.`).join('\n')}\n**Conclusion** : $x = ${c}$ est un contre-exemple, donc l'affirmation est fausse. Il ne suffit pas qu'elle soit vraie pour quelques valeurs.`,
_v: { k: '5N5.contre', p, s, vals: [a, b, c] }
}, opt(c), [opt(a), opt(b), NON]);
}
const py = this.shuffle([[3, 4], [6, 8], [5, 12], [9, 12]]);
const bon = this.randChoice([[1, 2], [2, 3], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6], [1, 4]]);
const som = ([u, v]) => u * u + v * v;
const opt = ([u, v]) => `$${u * u} + ${v * v} = ${u * u + v * v}$`;
const r = Math.floor(Math.sqrt(som(bon)));
return this._h5_mcq({
title: 'Réfuter avec un contre-exemple',
statement: `Un **carré parfait** est le carré d'un nombre entier. ${pr} affirme : « La somme de deux carrés parfaits est toujours un carré parfait. » En effet, ${opt(py[0])} et $${som(py[0])} = ${Math.round(Math.sqrt(som(py[0])))}^2$.\n**Quel calcul prouve que cette affirmation est fausse ?**`,
hint1: 'Calcule chaque somme proposée et regarde si elle est le carré d\'un nombre entier.',
hint2: H2,
solution: `- ${opt(py[1])} et $${som(py[1])} = ${Math.round(Math.sqrt(som(py[1])))}^2$ : c'est un carré parfait.\n- ${opt(py[2])} et $${som(py[2])} = ${Math.round(Math.sqrt(som(py[2])))}^2$ : c'est un carré parfait.\n- ${opt(bon)} : $${r}^2 = ${r * r}$ et $${r + 1}^2 = ${(r + 1) * (r + 1)}$, donc $${som(bon)}$ n'est pas un carré parfait.\n**Conclusion** : ${opt(bon)} est un contre-exemple, donc l'affirmation est fausse.`,
_v: { k: '5N5.carres', pairs: [bon, py[1], py[2]] }
}, opt(bon), [opt(py[1]), opt(py[2]), NON]);
}
if (fam === 'conjecture') {
const mode = this.randChoice(['prog', 'prog', 'cons', 'dist']);
const tab = (h, rows) => `| ${h.join(' | ')} |\n|${h.map(() => ':---:').join('|')}|\n${rows.map(l => `| ${l.join(' | ')} |`).join('\n')}`;
const H2 = "**Conjecture** : c'est une affirmation qui semble vraie d'après des exemples, mais qui n'est pas encore démontrée. Elle doit convenir pour **tous** les exemples du tableau.";
const m = R(2, 6);
let a = R(2, 9);
while (a === m) a = R(2, 9);
const xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 4).sort((u, v) => u - v);
const fin = (o, cand) => this._h5_mcq(Object.assign(o, { hint2: H2, _v: Object.assign(o._v, { cand }) }), cand[0][2], cand.slice(1).map(c => c[2]));
if (mode === 'prog') {
const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', `dire (((réponse + ${a}) * ${m}) - ${m * a})`]);
return fin({
title: 'Conjecture avec un programme Scratch',
statement: `On exécute plusieurs fois ce programme :\n${html}\n\n${tab(['Nombre choisi', ...xs], [['Résultat affiché', ...xs.map(x => m * x)]])}\n\n**Quelle conjecture peut-on émettre ?**`,
hint1: 'Compare chaque résultat affiché au nombre choisi, puis teste chaque proposition sur toutes les colonnes du tableau.',
solution: `Chaque résultat vaut $${m}$ fois le nombre choisi : ${xs.map(x => `$${m} \\times ${x} = ${m * x}$`).join(' ; ')}.\n**Conclusion** : on peut conjecturer que le résultat est toujours égal à $${m}$ fois le nombre choisi.\n**Pour le démontrer** : si $x$ est le nombre choisi, le programme affiche $(x + ${a}) \\times ${m} - ${m * a} = ${m}x + ${m * a} - ${m * a} = ${m}x$.`,
_v: { k: '5N5.conj', mode, m, a, xs }
}, [[m, 0, `Le résultat est toujours égal à $${m}$ fois le nombre choisi`], [a, 0, `Le résultat est toujours égal à $${a}$ fois le nombre choisi`], [1, m, `Le résultat est toujours égal au nombre choisi augmenté de $${m}$`], [1, 0, 'Le résultat est toujours égal au nombre choisi']]);
}
if (mode === 'cons') {
const ns = [R(2, 9), R(10, 19), R(20, 29), R(30, 39)];
return fin({
title: 'Conjecture avec un tableur',
statement: `Dans un tableur, on écrit sur chaque ligne trois nombres entiers consécutifs, et on calcule leur somme en colonne D :\n\n${tab([' ', 'A', 'B', 'C', 'D'], [[1, 'Nombre 1', 'Nombre 2', 'Nombre 3', 'Somme'], ...ns.map((n, i) => [i + 2, n, n + 1, n + 2, 3 * n + 3])])}\n\n**Quelle conjecture peut-on émettre ?**`,
hint1: 'Compare la somme de chaque ligne aux trois nombres de la ligne, puis teste chaque proposition sur toutes les lignes.',
solution: `Sur chaque ligne, la somme vaut le triple du deuxième nombre : ${ns.map(n => `$3 \\times ${n + 1} = ${3 * n + 3}$`).join(' ; ')}.\n**Conclusion** : on peut conjecturer que la somme est toujours égale au triple du deuxième nombre.\n**Pour le démontrer** : si $n$ est le premier nombre, $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$, et $n + 1$ est le deuxième nombre.`,
_v: { k: '5N5.conj', mode, xs: ns }
}, [[3, 3, 'La somme est toujours égale au triple du deuxième nombre'], [3, 0, 'La somme est toujours égale au triple du premier nombre'], [2, 2, 'La somme est toujours égale au double du deuxième nombre'], [3, 6, 'La somme est toujours égale au triple du troisième nombre']]);
}
return fin({
title: 'Conjecture avec un tableur',
statement: `Dans un tableur, la colonne A contient des nombres. On saisit en B2 la formule \`=${m}*(A2+${a})\` et en C2 la formule \`=${m}*A2+${m * a}\`, puis on étire ces formules vers le bas :\n\n${tab([' ', 'A', 'B', 'C'], [[1, 'Nombre', 'Calcul 1', 'Calcul 2'], ...xs.map((x, i) => [i + 2, x, m * (x + a), m * x + m * a])])}\n\n**Quelle conjecture peut-on émettre ?**`,
hint1: 'Compare les colonnes B et C sur chaque ligne, puis teste chaque proposition sur toutes les lignes.',
solution: `Sur chaque ligne, les colonnes B et C contiennent le même nombre.\n**Conclusion** : on peut conjecturer que les deux formules donnent toujours le même résultat.\n**Pour le démontrer** : par distributivité, pour tout nombre $x$, $${m}(x + ${a}) = ${m}x + ${m * a}$.`,
_v: { k: '5N5.conj', mode, m, a, xs }
}, [[0, 0, 'Les colonnes B et C contiennent toujours les mêmes nombres'], [0, m, `La colonne C vaut toujours $${m}$ de plus que la colonne B`], [0, a, `La colonne C vaut toujours $${a}$ de plus que la colonne B`], [0, m + a, `La colonne C vaut toujours $${m + a}$ de plus que la colonne B`]]);
}
if (fam === 'demontrer_multiple') {
const [n, p] = this.randChoice([['n', 'p'], ['a', 'b'], ['m', 'p']]);
const mode = this.randChoice(['pair', 'mult', 'mult', 'impair', 'cons', 'pi']);
const k = R(3, 10), u = R(1, 5), v = R(1, 5);
let claim, setup, good, dis, sol, h2;
if (mode === 'pair') {
claim = 'la somme de deux nombres pairs est toujours un nombre pair';
setup = `On note $2${n}$ et $2${p}$ ces deux nombres, où $${n}$ et $${p}$ sont des nombres entiers.`;
good = `$2${n} + 2${p} = 2(${n} + ${p})$ : c'est le double d'un entier, donc c'est un nombre pair`;
dis = ['$2 + 4 = 6$ et $6$ est pair, donc c\'est toujours vrai', `$2${n} + 2${p} = 4${n}${p}$ : c'est un multiple de $4$, donc c'est un nombre pair`, `$2${n} + 2${p} = 2${n}${p}$ : c'est le double d'un entier, donc c'est un nombre pair`];
sol = `$2${n} + 2${p} = 2(${n} + ${p})$. Comme $${n} + ${p}$ est un entier, la somme est le double d'un entier : c'est un nombre pair.`;
h2 = 'Un nombre pair est le double d\'un entier : cherche à écrire la somme sous la forme $2 \\times$ (un entier).';
} else if (mode === 'mult') {
claim = `la somme de deux multiples de $${k}$ est toujours un multiple de $${k}$`;
setup = `On note $${k}${n}$ et $${k}${p}$ ces deux nombres, où $${n}$ et $${p}$ sont des nombres entiers.`;
good = `$${k}${n} + ${k}${p} = ${k}(${n} + ${p})$ : c'est $${k}$ multiplié par un entier, donc c'est un multiple de $${k}$`;
dis = [`$${k} \\times ${u} + ${k} \\times ${v} = ${k} \\times ${u + v}$ est un multiple de $${k}$, donc c'est toujours vrai`, `$${k}${n} + ${k}${p} = ${k}${n}${p}$ : c'est $${k}$ multiplié par un entier, donc c'est un multiple de $${k}$`, `$${k}${n} + ${k}${p} = ${2 * k}${n}${p}$ : c'est $${k}$ multiplié par un entier, donc c'est un multiple de $${k}$`];
sol = `$${k}${n} + ${k}${p} = ${k}(${n} + ${p})$. Comme $${n} + ${p}$ est un entier, la somme est $${k}$ multiplié par un entier : c'est un multiple de $${k}$.`;
h2 = `Un multiple de $${k}$ s'écrit $${k} \\times$ (un entier) : cherche un facteur commun aux deux termes.`;
} else if (mode === 'impair') {
claim = 'la somme de deux nombres impairs est toujours un nombre pair';
setup = `On note $2${n} + 1$ et $2${p} + 1$ ces deux nombres, où $${n}$ et $${p}$ sont des nombres entiers.`;
good = `$(2${n} + 1) + (2${p} + 1) = 2${n} + 2${p} + 2 = 2(${n} + ${p} + 1)$ : c'est le double d'un entier, donc c'est un nombre pair`;
dis = ['$3 + 5 = 8$ et $8$ est pair, donc c\'est toujours vrai', `$(2${n} + 1) + (2${p} + 1) = 2(${n} + ${p}) + 1$ : c'est le double d'un entier, donc c'est un nombre pair`, `$(2${n} + 1) + (2${p} + 1) = 4${n}${p} + 2$ : c'est le double d'un entier, donc c'est un nombre pair`];
sol = `$(2${n} + 1) + (2${p} + 1) = 2${n} + 2${p} + 2 = 2(${n} + ${p} + 1)$. Comme $${n} + ${p} + 1$ est un entier, la somme est le double d'un entier : c'est un nombre pair.`;
h2 = 'Réduis la somme, puis cherche à l\'écrire sous la forme $2 \\times$ (un entier).';
} else if (mode === 'cons') {
claim = 'la somme de trois nombres entiers consécutifs est toujours un multiple de $3$';
setup = `On note $${n}$, $${n} + 1$ et $${n} + 2$ ces trois nombres, où $${n}$ est un nombre entier.`;
good = `$${n} + (${n} + 1) + (${n} + 2) = 3${n} + 3 = 3(${n} + 1)$ : c'est le triple d'un entier, donc c'est un multiple de $3$`;
dis = ['$4 + 5 + 6 = 15$ et $15$ est un multiple de $3$, donc c\'est toujours vrai', `$${n} + (${n} + 1) + (${n} + 2) = 3${n}$ : c'est le triple d'un entier, donc c'est un multiple de $3$`, `$${n} + (${n} + 1) + (${n} + 2) = 3${n} + 2$ : c'est le triple d'un entier, donc c'est un multiple de $3$`];
sol = `$${n} + (${n} + 1) + (${n} + 2) = 3${n} + 3 = 3(${n} + 1)$. Comme $${n} + 1$ est un entier, la somme est le triple d'un entier : c'est un multiple de $3$.`;
h2 = 'Réduis la somme, puis cherche un facteur commun aux deux termes obtenus.';
} else {
claim = "la somme d'un nombre pair et d'un nombre impair est toujours un nombre impair";
setup = `On note $2${n}$ le nombre pair et $2${p} + 1$ le nombre impair, où $${n}$ et $${p}$ sont des nombres entiers.`;
good = `$2${n} + (2${p} + 1) = 2(${n} + ${p}) + 1$ : c'est le double d'un entier augmenté de $1$, donc c'est un nombre impair`;
dis = ['$4 + 7 = 11$ et $11$ est impair, donc c\'est toujours vrai', `$2${n} + (2${p} + 1) = 2(${n} + ${p})$ : c'est le double d'un entier, donc c'est un nombre impair`, `$2${n} + (2${p} + 1) = 4${n}${p} + 1$ : c'est le double d'un entier augmenté de $1$, donc c'est un nombre impair`];
sol = `$2${n} + (2${p} + 1) = 2(${n} + ${p}) + 1$. Comme $${n} + ${p}$ est un entier, la somme est le double d'un entier augmenté de $1$ : c'est un nombre impair.`;
h2 = 'Un nombre impair est le double d\'un entier augmenté de $1$ : cherche à écrire la somme sous cette forme.';
}
return this._h5_mcq({
title: 'Démontrer une propriété',
statement: `On veut démontrer que ${claim}. ${setup}\n**Quel raisonnement est correct ?**`,
hint1: 'Un exemple isolé ne suffit pas : écris la somme avec les lettres, réduis-la si besoin, puis fais apparaître un facteur commun.',
hint2: h2,
solution: `${sol}\nCe calcul littéral est valable pour tous les entiers, contrairement à un exemple isolé.`
}, good, dis);
}
if (fam === 'demontrer_programme') {
const m = R(2, 9), a = R(2, 9), cst = R(0, 2) === 0;
if (cst) return this._h5_q({
title: 'Démontrer avec un programme de calcul',
statement: `On considère le programme de calcul : choisir un nombre, lui ajouter $${a}$, multiplier le résultat par $${m}$, puis soustraire $${m}$ fois le nombre choisi.\nOn note $x$ le nombre choisi. On veut démontrer que le résultat ne dépend pas du nombre choisi. **Quel est ce résultat ?**`,
answer: String(m * a),
hint1: 'Traduis le programme étape par étape avec $x$, puis développe et réduis.',
hint2: `Le programme donne $${m}(x + ${a}) - ${m}x$. Développe d'abord le produit.`,
solution: `**Étape 1** : on traduit le programme : $${m}(x + ${a}) - ${m}x$.\n**Étape 2** : on développe : $${m}x + ${m * a} - ${m}x$.\n**Étape 3** : on réduit : les termes en $x$ se compensent, il reste $${m * a}$.\n**Conclusion** : quel que soit le nombre choisi, le résultat est $${m * a}$.`,
_v: { k: '5N5.prog', m, a, c: 0, dx: m }
});
return this._h5_q({
title: 'Démontrer avec un programme de calcul',
statement: `On considère le programme de calcul : choisir un nombre, lui ajouter $${a}$, multiplier le résultat par $${m}$, puis soustraire $${m * a}$.\nOn note $x$ le nombre choisi. Pour démontrer ce qu'on obtient à la fin, **écrire le résultat en fonction de $x$, sous forme réduite.**`,
answer: `${m}x`,
answerType: 'developpement',
hint1: 'Traduis le programme étape par étape avec $x$, puis développe et réduis.',
hint2: `Le programme donne $${m}(x + ${a}) - ${m * a}$. Développe d'abord le produit.`,
solution: `**Étape 1** : on traduit le programme : $${m}(x + ${a}) - ${m * a}$.\n**Étape 2** : on développe : $${m}x + ${m * a} - ${m * a}$.\n**Étape 3** : on réduit : $${m}x$.\n**Conclusion** : quel que soit le nombre choisi, on obtient $${m}$ fois ce nombre : c'est démontré pour tous les nombres, et non sur un seul exemple.`,
_v: { k: '5N5.prog', m, a, c: m * a, dx: 0 }
});
}
if (fam === 'eq_contexte') {
const v = this.randChoice(['ax', 'ax', 'xb', 'xdiv', 'cote']);
const fin = (eq, o) => this._h5_q(Object.assign({
title: 'Modéliser par une égalité',
hint1: "Traduis l'énoncé par une égalité contenant $x$, puis utilise l'opération inverse.",
hint2: `L'énoncé se traduit par $${eq}$. ${EQ}`
}, o));
if (v === 'ax') {
const a = R(2, 9), xT = R(6, 45), x = xT / 10, c = a * xT / 10;
const [txt, q, nom] = this.randChoice([
[`Un cahier coûte $x$ €. Lina en achète $${a}$ et paie $${N(c)}$ € en tout.`, "Quel est le prix d'un cahier (en €) ?", 'un cahier coûte', ' €'],
[`$${a}$ stylos identiques coûtent $${N(c)}$ € en tout. On note $x$ le prix d'un stylo, en €.`, "Quel est le prix d'un stylo (en €) ?", 'un stylo coûte', ' €'],
[`Mises bout à bout, $${a}$ bandes identiques de $x$ m mesurent $${N(c)}$ m.`, "Quelle est la longueur d'une bande (en m) ?", 'une bande mesure', ' m']
].map(l => [l[0], l[1], `${l[2]} $${N(x)}$${l[3]}`]));
return fin(`${a}x = ${N(c)}`, {
statement: `${txt}\n**${q}**`,
answer: this._h5_a(x),
solution: `**Étape 1** : l'énoncé se traduit par $${a}x = ${N(c)}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${N(c)} \\div ${a} = ${N(x)}$.\n**Vérification** : $${a} \\times ${N(x)} = ${N(c)}$.\n**Conclusion** : ${nom}.`,
_v: { k: '5N5.lin', a, b: 0, c }
});
}
if (v === 'xb') {
const bT = R(25, 120), xT = R(3, 19), b = bT / 10, x = xT / 10, c = (bT + xT) / 10;
return fin(`x + ${N(b)} = ${N(c)}`, {
statement: `Un colis vide pèse $x$ kg. Une fois rempli avec $${N(b)}$ kg de livres, il pèse $${N(c)}$ kg.\n**Quelle est la masse du colis vide (en kg) ?**`,
answer: this._h5_a(x),
solution: `**Étape 1** : l'énoncé se traduit par $x + ${N(b)} = ${N(c)}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${N(c)} - ${N(b)} = ${N(x)}$.\n**Vérification** : $${N(x)} + ${N(b)} = ${N(c)}$.\n**Conclusion** : le colis vide pèse $${N(x)}$ kg.`,
_v: { k: '5N5.lin', a: 1, b, c }
});
}
if (v === 'xdiv') {
const a = R(2, 9), cT = R(3, 40), c = cT / 2, x = a * c;
return fin(`\\frac{x}{${a}} = ${N(c)}`, {
statement: `On partage une somme de $x$ € en $${a}$ parts égales. Chaque part vaut $${N(c)}$ €.\n**Quelle est la somme partagée (en €) ?**`,
answer: this._h5_a(x),
solution: `**Étape 1** : l'énoncé se traduit par $\\frac{x}{${a}} = ${N(c)}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${N(c)} \\times ${a} = ${N(x)}$.\n**Vérification** : $${N(x)} \\div ${a} = ${N(c)}$.\n**Conclusion** : la somme partagée est de $${N(x)}$ €.`,
_v: { k: '5N5.xdiv', a, c }
});
}
const P = R(10, 70), x = P / 4;
return fin(`4x = ${P}`, {
statement: `Le périmètre d'un carré de côté $x$ cm est égal à $${P}$ cm.\n**Quelle est la longueur du côté (en cm) ?**`,
answer: this._h5_a(x),
solution: `**Étape 1** : le périmètre d'un carré vaut $4x$, donc $4x = ${P}$.\n**Étape 2** : on utilise l'opération inverse : $x = ${P} \\div 4 = ${N(x)}$.\n**Vérification** : $4 \\times ${N(x)} = ${P}$.\n**Conclusion** : le côté mesure $${N(x)}$ cm.`,
_v: { k: '5N5.lin', a: 4, b: 0, c: P }
});
}
if (fam === 'subst1') {
const a = R(2, 9), x = R(2, 12), v = R(0, 1);
const e = v ? `${a}x` : `x + ${a}`, val = v ? a * x : x + a;
return this._h5_q({
title: 'Calculer une expression pour une valeur',
statement: `Calculer $A = ${e}$ pour $x = ${x}$.`,
answer: String(val),
hint1: v ? `Rétablis le signe × caché entre $${a}$ et $x$, puis remplace $x$ par sa valeur.` : 'Remplace la lettre $x$ par sa valeur, puis effectue l\'addition.',
hint2: SUB,
solution: `**Étape 1** : on remplace $x$ par $${x}$ : $A = ${v ? `${a} \\times ${x}` : `${x} + ${a}`}$.\n**Étape 2** : $A = ${val}$.\n**Conclusion** : pour $x = ${x}$, $A = ${val}$.`,
_v: { k: '5N5.s1', a, x, v }
});
}
if (fam === 'convention') {
const a = R(2, 9), L = this.randChoice(['x', 'y', 'a', 'n', 't', 'z']);
const L2 = this.randChoice(['b', 'c', 'k', 'm', 'p', 'u'].filter(l => l !== L));
const mode = this.randChoice(['nb', 'nb', 'deux', 'carre', 'inv', 'inv2']);
let st, ans, dis, sol;
if (mode === 'nb') {
st = `Que signifie l'écriture $${a}${L}$ ?`; ans = `$${a} \\times ${L}$`;
dis = [`$${a} + ${L}$`, `$${L}^{${a}}$`, `$${a}0 + ${L}$`];
sol = `Le signe × est sous-entendu entre un nombre et une lettre : $${a}${L} = ${a} \\times ${L}$.`;
} else if (mode === 'deux') {
st = `Que signifie l'écriture $${L2}${L}$ ?`; ans = `$${L2} \\times ${L}$`;
dis = [`$${L2} + ${L}$`, `$${L2}^{${L}}$`, `$${L2} - ${L}$`];
sol = `Le signe × est sous-entendu entre deux lettres : $${L2}${L} = ${L2} \\times ${L}$.`;
} else if (mode === 'carre') {
st = `Que signifie l'écriture $${L}^2$ ?`; ans = `$${L} \\times ${L}$`;
dis = [`$2 \\times ${L}$`, `$${L} + ${L}$`, `$${L} + 2$`];
sol = `$${L}^2$ se lit « ${L} au carré » : c'est le produit $${L} \\times ${L}$ (et non $2 \\times ${L}$, qui vaut $${L} + ${L}$).`;
} else if (mode === 'inv') {
st = `Comment écrire plus simplement $${L} \\times ${a}$ ?`; ans = `$${a}${L}$`;
dis = [`$${L}${a}$`, `$${L}^{${a}}$`, `$${a} + ${L}$`];
sol = `On écrit le nombre devant la lettre et on supprime le signe × : $${L} \\times ${a} = ${a} \\times ${L} = ${a}${L}$.`;
} else {
st = `Comment écrire plus simplement $${a} \\times ${L} \\times ${L}$ ?`; ans = `$${a}${L}^2$`;
dis = [`$${2 * a}${L}$`, `$(${a}${L})^2$`, `$${a}${L}${L}^2$`];
sol = `$${L} \\times ${L} = ${L}^2$, donc $${a} \\times ${L} \\times ${L} = ${a}${L}^2$ (le carré ne porte que sur $${L}$).`;
}
return this._h5_mcq({
title: "Signification d'une écriture littérale",
statement: st,
hint1: 'Entre un nombre et une lettre, ou entre deux lettres, quel signe opératoire a-t-on le droit de ne pas écrire ?',
hint2: "**Convention d'écriture** : on peut supprimer le signe × entre un nombre et une lettre, ou entre deux lettres : $3 \\times a = 3a$, $a \\times b = ab$ ; et $a \\times a = a^2$.",
solution: `${sol}\n**Conclusion** : la bonne réponse est ${ans}.`,
_v: { k: '5N5.conv', a, ans }
}, ans, dis);
}
if (fam === 'trou_simple') {
const a = R(3, 30), x = R(2, 40), v = R(0, 2);
const eq = v === 0 ? `x + ${a} = ${x + a}` : v === 1 ? `x - ${a} = ${x}` : `${a} + x = ${x + a}`;
const ans = v === 1 ? x + a : x;
return this._h5_q({
title: 'Trouver le nombre manquant',
statement: `Quelle valeur de $x$ rend l'égalité vraie ?\n$$${eq}$$`,
answer: String(ans),
hint1: v === 1 ? `Quel nombre faut-il diminuer de $${a}$ pour obtenir le second membre ?` : `Quel nombre faut-il ajouter à $${a}$ pour obtenir le second membre ?`,
hint2: "L'addition et la soustraction sont des **opérations réciproques** : si $x + a = b$, alors $x = b - a$ ; si $x - a = b$, alors $x = b + a$.",
solution: `**Étape 1** : ${v === 1 ? `$x = ${x} + ${a}$` : `$x = ${x + a} - ${a}$`}.\n**Étape 2** : $x = ${ans}$.\n**Vérification** : en remplaçant, ${v === 0 ? `$${ans} + ${a} = ${x + a}$` : v === 1 ? `$${ans} - ${a} = ${x}$` : `$${a} + ${ans} = ${x + a}$`}.`,
_v: { k: '5N5.trou', a, b: v === 1 ? x : x + a, v }
});
}
if (fam === 'formule_carre') {
const c = R(3, 25), v = R(0, 1);
return this._h5_q({
title: 'Utiliser une formule',
statement: v ? `Le périmètre d'un carré de côté $c$ est donné par la formule $P = 4c$.\n**Calculer $P$ (en cm) pour $c = ${c}$ cm.**` : `Le périmètre d'un triangle équilatéral de côté $c$ est donné par $P = 3c$.\n**Calculer $P$ (en cm) pour $c = ${c}$ cm.**`,
answer: String((v ? 4 : 3) * c),
hint1: 'Remplace la lettre $c$ par la longueur donnée, sans oublier le signe × sous-entendu.',
hint2: "**Formule** : une formule est une égalité entre grandeurs ; on l'utilise en substituant à chaque lettre sa valeur.",
solution: `**Étape 1** : $P = ${v ? 4 : 3} \\times ${c}$.\n**Étape 2** : $P = ${(v ? 4 : 3) * c}$.\n**Conclusion** : le périmètre vaut $${(v ? 4 : 3) * c}$ cm.`,
_v: { k: '5N5.form', m: v ? 4 : 3, c }
});
}
if (fam === 'formule_contexte') {
const p = R(3, 9), f = R(5, 20), n = R(3, 15), v = R(0, 1);
if (v) return this._h5_q({
title: 'Formule en situation',
statement: `Un club facture l'inscription $${f}$ € puis $${p}$ € par séance. Le prix payé pour $n$ séances est $P = ${p}n + ${f}$.\n**Quel est le prix (en €) pour $${n}$ séances ?**`,
answer: String(p * n + f),
hint1: 'Remplace $n$ par le nombre de séances, puis calcule en respectant les priorités.',
hint2: SUB,
solution: `**Étape 1** : $P = ${p} \\times ${n} + ${f}$.\n**Étape 2** : $P = ${p * n} + ${f} = ${p * n + f}$.\n**Conclusion** : le prix est de $${p * n + f}$ €.`,
_v: { k: '5N5.ctx', p, f, n }
});
const L = R(5, 20), l = R(2, L - 1);
return this._h5_q({
title: 'Formule du périmètre du rectangle',
statement: `Le périmètre d'un rectangle de longueur $L$ et de largeur $\\ell$ est $P = 2 \\times (L + \\ell)$.\n**Calculer $P$ (en m) pour $L = ${L}$ m et $\\ell = ${l}$ m.**`,
answer: String(2 * (L + l)),
hint1: 'Remplace chaque lettre par sa valeur et commence par la parenthèse.',
hint2: SUB,
solution: `**Étape 1** : $P = 2 \\times (${L} + ${l})$.\n**Étape 2** : $P = 2 \\times ${L + l} = ${2 * (L + l)}$.\n**Conclusion** : $P = ${2 * (L + l)}$ m.`,
_v: { k: '5N5.ctx', p: 2, f: 2 * l, n: L }
});
}
if (fam === 'tester_liste') {
const a = R(2, 6), x = R(1, 9), b = R(1, 15), c = a * x + b;
const cand = this.shuffle([...new Set([x, x + 1, x - 1 > 0 ? x - 1 : x + 2, x + 3])]);
const z = cand.find(v => v !== x);
return this._h5_q({
title: 'Trouver la solution parmi plusieurs nombres',
statement: `Parmi les nombres $${cand.join(' \\; ; \\; ')}$, **lequel est solution de l'égalité** $${a}x + ${b} = ${c}$ ?`,
answer: String(x),
hint1: 'Teste chaque nombre : remplace $x$ par ce nombre dans le membre de gauche et compare avec le membre de droite.',
hint2: `**Solution d'une égalité** : un nombre est solution si, en remplaçant $x$ par ce nombre, l'égalité est vraie. Par exemple, pour $x = ${z}$ : $${a} \\times ${z} + ${b} = ${a * z + b}$, et non $${c}$ : ce nombre ne convient pas.`,
solution: `On teste chaque nombre :\n${cand.map(z => `- pour $x = ${z}$ : $${a} \\times ${z} + ${b} = ${a * z + b}$ ${a * z + b === c ? '✔' : `$\\neq ${c}$`}`).join('\n')}\n**Conclusion** : la solution est $${x}$.`,
_v: { k: '5N5.liste', a, b, c }
});
}
if (fam === 'subst_deux') {
const a = R(2, 9), b = R(1, 9), p = R(2, 5), q = R(2, 4);
const val = p * a - q * b + a * b;
return this._h5_q({
title: 'Expression à deux lettres',
statement: `Calculer $E = ${p}a - ${q}b + ab$ pour $a = ${a}$ et $b = ${b}$.`,
answer: String(val),
hint1: 'Rétablis tous les signes × sous-entendus ($ab = a \\times b$), puis remplace chaque lettre par sa valeur.',
hint2: SUB,
solution: `**Étape 1** : $E = ${p} \\times ${a} - ${q} \\times ${b} + ${a} \\times ${b}$.\n**Étape 2** : $E = ${p * a} - ${q * b} + ${a * b}$.\n**Étape 3** : $E = ${val}$.\n**Conclusion** : $E = ${val}$.`,
_v: { k: '5N5.ab', a, b, p, q }
});
}
if (fam === 'subst_carre') {
const x = R(3, 6), a = R(2, 4), b = R(1, 9), c = R(1, 20);
const val = a * x * x + b * x - c;
return this._h5_q({
title: 'Expression avec un carré',
statement: `Calculer $F = ${a}x^2 + ${b}x - ${c}$ pour $x = ${x}$.`,
answer: String(val),
hint1: 'Remplace $x$ par sa valeur, calcule d\'abord le carré, puis les produits, enfin l\'addition et la soustraction.',
hint2: "**Attention** : $a x^2 = a \\times x \\times x$ (seul $x$ est élevé au carré). Priorités : puissances, puis ×, puis + et −.",
solution: `**Étape 1** : $F = ${a} \\times ${x}^2 + ${b} \\times ${x} - ${c}$.\n**Étape 2** : $${x}^2 = ${x * x}$, donc $F = ${a} \\times ${x * x} + ${b * x} - ${c}$.\n**Étape 3** : $F = ${a * x * x} + ${b * x} - ${c} = ${val}$.\n**Conclusion** : $F = ${val}$.`,
_v: { k: '5N5.sq', x, a, b, c }
});
}
if (fam === 'resoudre_ax') {
const v = this.randChoice(['ent', 'ent', 'dec', 'xb', 'zero', 'div']);
const fin = o => this._h5_q(Object.assign({ hint2: EQ }, o));
if (v === 'ent' || v === 'dec') {
let a, c, x;
if (v === 'ent') { a = R(2, 12); x = R(2, 15); c = a * x; }
else if (R(0, 1)) { a = this.randChoice([2, 4, 5, 10]); do { c = R(3, 60); } while (c % a === 0); x = c / a; }
else { a = R(3, 9); let xT; do { xT = R(11, 99); } while (xT % 10 === 0); x = xT / 10; c = a * xT / 10; }
return fin({
title: "Trouver l'inconnue dans un produit",
statement: `Trouver la valeur de $x$ :\n$$${a}x = ${N(c)}$$`,
answer: this._h5_a(x),
hint1: `Quel nombre, multiplié par $${a}$, donne $${N(c)}$ ? Utilise l'opération inverse de la multiplication.`,
hint2: `${EQ} Ici, il reste à calculer $${N(c)} \\div ${a}$.`,
solution: `**Étape 1** : on utilise l'opération inverse : $x = ${N(c)} \\div ${a}$.\n**Étape 2** : $x = ${N(x)}$.\n**Vérification** : $${a} \\times ${N(x)} = ${N(c)}$.`,
_v: { k: '5N5.lin', a, b: 0, c }
});
}
if (v === 'xb') {
const bT = R(11, 89), xT = R(5, 60), b = bT / 10, x = xT / 10, c = (bT + xT) / 10;
return fin({
title: "Trouver l'inconnue dans une somme",
statement: `Trouver la valeur de $x$ :\n$$x + ${N(b)} = ${N(c)}$$`,
answer: this._h5_a(x),
hint1: `Quel nombre faut-il ajouter à $${N(b)}$ pour obtenir $${N(c)}$ ? Utilise l'opération inverse de l'addition.`,
hint2: `${EQ} Ici, il reste à calculer $${N(c)} - ${N(b)}$.`,
solution: `**Étape 1** : on utilise l'opération inverse : $x = ${N(c)} - ${N(b)}$.\n**Étape 2** : $x = ${N(x)}$.\n**Vérification** : $${N(x)} + ${N(b)} = ${N(c)}$.`,
_v: { k: '5N5.lin', a: 1, b, c }
});
}
if (v === 'zero') {
if (R(1, 3) > 1) {
const bb = R(1, 4) === 1 ? R(11, 95) / 10 : R(2, 20), moins = R(0, 1) === 1, sol = moins ? bb : -bb;
return fin({
title: 'Égalité dont le second membre est nul',
statement: `Trouver la valeur de $x$ :\n$$x ${moins ? '-' : '+'} ${N(bb)} = 0$$`,
answer: this._h5_a(sol),
hint1: moins ? `Quel nombre, diminué de $${N(bb)}$, donne $0$ ?` : `Quel nombre faut-il ajouter à $${N(bb)}$ pour obtenir $0$ ? Pense aux nombres relatifs.`,
hint2: `${EQ} Ici, il reste à calculer ${moins ? `$0 + ${N(bb)}$` : `$0 - ${N(bb)}$`}.`,
solution: `**Étape 1** : on utilise l'opération inverse : $x = 0 ${moins ? '+' : '-'} ${N(bb)}$.\n**Étape 2** : $x = ${N(sol)}$.\n**Vérification** : $${N(sol)} ${moins ? '-' : '+'} ${N(bb)} = 0$.`,
_v: { k: '5N5.lin', a: 1, b: moins ? -bb : bb, c: 0 }
});
}
const a = R(2, 9), prod = R(0, 1) === 1;
return fin({
title: 'Égalité dont le second membre est nul',
statement: prod ? `Trouver la valeur de $x$ :\n$$${a}x = 0$$` : `Trouver la valeur de $x$ :\n$$\\frac{x}{${a}} = 0$$`,
answer: '0',
hint1: prod ? `Quel nombre, multiplié par $${a}$, donne un résultat nul ?` : `Quel nombre, divisé par $${a}$, donne un résultat nul ?`,
hint2: `${EQ} Ici, il reste à calculer ${prod ? `$0 \\div ${a}$` : `$0 \\times ${a}$`}.`,
solution: prod
? `**Étape 1** : on utilise l'opération inverse : $x = 0 \\div ${a}$.\n**Étape 2** : $x = 0$.\n**Vérification** : $${a} \\times 0 = 0$.`
: `**Étape 1** : on utilise l'opération inverse : $x = 0 \\times ${a}$.\n**Étape 2** : $x = 0$.\n**Vérification** : $0 \\div ${a} = 0$.`,
_v: prod ? { k: '5N5.lin', a, b: 0, c: 0 } : { k: '5N5.xdiv', a, c: 0 }
});
}
const a = R(2, 9), cT = R(3, 30), c = cT / 2, x = a * c;
return fin({
title: "Trouver l'inconnue dans un quotient",
statement: `Trouver la valeur de $x$ :\n$$\\frac{x}{${a}} = ${N(c)}$$`,
answer: this._h5_a(x),
hint1: `Quel nombre, divisé par $${a}$, donne $${N(c)}$ ? Utilise l'opération inverse de la division.`,
hint2: `${EQ} Ici, il reste à calculer $${N(c)} \\times ${a}$.`,
solution: `**Étape 1** : on utilise l'opération inverse : $x = ${N(c)} \\times ${a}$.\n**Étape 2** : $x = ${N(x)}$.\n**Vérification** : $${N(x)} \\div ${a} = ${N(c)}$.`,
_v: { k: '5N5.xdiv', a, c }
});
}
if (fam === 'plus_loin_axb') {
const a = R(2, 12), x = R(2, 15), bb = R(1, 20);
return this._h5_q({
title: 'Pour aller plus loin : égalité du type ax + b = c',
statement: `${APL} Trouver la valeur de $x$ :\n$$${a}x + ${bb} = ${a * x + bb}$$`,
answer: String(x),
hint1: 'Enlève d\'abord le nombre ajouté dans les deux membres, puis divise par le coefficient de $x$.',
hint2: EQ2,
solution: `**Étape 1** : on soustrait $${bb}$ aux deux membres : $${a}x = ${a * x + bb} - ${bb} = ${a * x}$.\n**Étape 2** : on divise par $${a}$ : $x = ${x}$.\n**Vérification** : $${a} \\times ${x} + ${bb} = ${a * x + bb}$.`,
_v: { k: '5N5.lin', a, b: bb, c: a * x + bb }
});
}
if (fam === 'pense_nombre') {
const a = R(2, 9), b = R(2, 20), x = R(2, 15), c = a * x + b;
return this._h5_q({
title: 'Pour aller plus loin : le nombre pensé',
statement: `${APL} Je pense à un nombre. Je le multiplie par $${a}$, puis j'ajoute $${b}$ au résultat. J'obtiens $${c}$.\n**Quel est le nombre de départ ?**`,
answer: String(x),
hint1: `Appelle $x$ le nombre pensé et traduis l'énoncé par une égalité ; ou bien « remonte » les opérations à l'envers.`,
hint2: EQ2,
solution: `**Étape 1** : égalité : $${a}x + ${b} = ${c}$.\n**Étape 2** : $${a}x = ${c} - ${b} = ${c - b}$.\n**Étape 3** : $x = ${c - b} \\div ${a} = ${x}$.\n**Vérification** : $${a} \\times ${x} + ${b} = ${c}$.\n**Conclusion** : le nombre pensé est $${x}$.`,
_v: { k: '5N5.lin', a, b, c }
});
}
if (fam === 'ax_b_cx_d') {
const c = R(1, 5), a = c + R(1, 4), x = R(1, 9), b = R(1, 12), d = (a - c) * x + b;
const cx = c === 1 ? 'x' : `${c}x`;
return this._h5_q({
title: 'Pour aller plus loin : inconnue dans les deux membres',
statement: `${APL} Trouver la valeur de $x$ :\n$$${a}x + ${b} = ${cx} + ${d}$$`,
answer: String(x),
hint1: `Regroupe les termes en $x$ dans un même membre en soustrayant $${cx}$ des deux côtés.`,
hint2: EQ2,
solution: `**Étape 1** : on soustrait $${cx}$ aux deux membres : $${a - c === 1 ? '' : a - c}x + ${b} = ${d}$.\n**Étape 2** : on soustrait $${b}$ aux deux membres : $${a - c === 1 ? '' : a - c}x = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 3** : on divise les deux membres par $${a - c}$ : $x = ${x}$.`}\n**Vérification** : $${a} \\times ${x} + ${b} = ${a * x + b}$ et $${c === 1 ? '' : `${c} \\times `}${x} + ${d} = ${c * x + d}$.`,
_v: { k: '5N5.two', a, b, c, d }
});
}
const l = R(2, 12), L = l + R(1, 15), P = 2 * (L + l);
return this._h5_q({
title: 'Défi : utiliser une formule « à l\'envers »',
statement: `Le périmètre d'un rectangle est donné par $P = 2 \\times (L + \\ell)$ : la somme $L + \\ell$, appelée demi-périmètre, est donc la moitié du périmètre.\nUn rectangle a un périmètre de $${P}$ cm et une largeur $\\ell = ${l}$ cm. **Calculer d'abord le demi-périmètre $L + \\ell$, puis en déduire la longueur $L$ (en cm).**`,
answer: String(L),
hint1: 'Une étape à la fois : le demi-périmètre est la moitié du périmètre ; ensuite, on connaît la somme $L + \\ell$ et l\'un de ses deux termes.',
hint2: `Le demi-périmètre vaut $L + ${l} = ${P} \\div 2$. Cherche ensuite le nombre qui, ajouté à $${l}$, donne ce demi-périmètre.`,
solution: `**Étape 1** : $${P} = 2 \\times (L + ${l})$.\n**Étape 2** : on utilise l'opération inverse de la multiplication par $2$ : $L + ${l} = ${P} \\div 2 = ${P / 2}$.\n**Étape 3** : on utilise l'opération inverse de l'addition : $L = ${P / 2} - ${l} = ${L}$.\n**Conclusion** : $L = ${L}$ cm.`,
_v: { k: '5N5.inv', P, l }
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N5() {
const a = rnd(2, 6), b = rnd(2, 9), c = rnd(2, 7);
const juste = `${a + c}x+${a * b}`, cas = rnd(1, 6), d = rnd(2, 9);
if (cas <= 4) {
const base = { type: 'calcul', intro: calculDe(), demande: 'Quelle est l\'expression juste, développée et réduite ?', plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' } };
if (cas <= 2) return Object.assign(base, {
sujet: 'distributivité', fausse: 3, reponse: `${a + c}x+${a * b + c * d}`,
lignes: [`$${a}(x + ${b}) + ${c}(x + ${d})$`, `$= ${a}x + ${a * b} + ${c}(x + ${d})$`, `$= ${a}x + ${a * b} + ${c}x + ${d}$`, `$= ${a + c}x + ${a * b + d}$`],
pourquoi: `$${c}$ multiplie **toute** la deuxième parenthèse : $x$ et aussi $${d}$.`,
correction: `$${a}x + ${a * b} + ${c}x + ${c * d} = ${a + c}x + ${a * b + c * d}$.`,
indice: 'Teste les lignes avec $x = 1$ : donnent-elles le même nombre ?', indice2: '$k(a + b) = k \\times a + k \\times b$.'
});
const tot = { indice: 'Teste les lignes avec $x = 0$, puis avec $x = 1$.', indice2: 'On ne regroupe que des termes qui contiennent la même lettre, ou des nombres seuls.', sujet: 'réduire une expression' };
if (cas === 3) return Object.assign(base, tot, {
fausse: 2, reponse: `${a + c}x+${b}`,
lignes: [`$${a}x + ${b} + ${c}x$`, `$= ${a + b}x + ${c}x$`, `$= ${a + b + c}x$`],
pourquoi: `$${a}x$ et $${b}$ ne sont pas de même nature : on ne peut pas les regrouper.`, correction: `$${a}x + ${c}x + ${b} = ${a + c}x + ${b}$.`
});
return Object.assign(base, tot, {
fausse: 3, reponse: juste,
lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${a * b} + ${c}x$`, `$= ${a}x + ${a * b + c}x$`, `$= ${a + a * b + c}x$`],
pourquoi: `$${a * b}$ et $${c}x$ ne sont pas de même nature : on ne peut pas les regrouper.`, correction: `$${a}x + ${c}x + ${a * b} = ${a + c}x + ${a * b}$.`
});
}
const commun = {
type: 'calcul', intro: calculDe(), demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' }
};
if (Math.random() < 0.5) {
return Object.assign(commun, {
sujet: 'distributivité', fausse: 2,
lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${b} + ${c}x$`, `$= ${a + c}x + ${b}$`],
pourquoi: `$${a}$ multiplie **toute** la parenthèse : $x$ et aussi $${b}$.`,
correction: `$${a}x + ${a * b} + ${c}x = ${a + c}x + ${a * b}$.`,
indice: 'Teste les lignes avec $x = 1$ : donnent-elles le même nombre ?', indice2: '$k(a + b) = k \\times a + k \\times b$.'
});
}
return Object.assign(commun, {
sujet: 'réduire une expression', fausse: 4,
lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${a * b} + ${c}x$`, `$= ${a + c}x + ${a * b}$`, `$= ${a + c + a * b}x$`],
pourquoi: `$${a + c}x$ et $${a * b}$ ne sont pas de même nature : on ne peut pas les regrouper.`,
correction: `Le calcul s'arrête à $${a + c}x + ${a * b}$.`,
indice: 'Teste les lignes avec $x = 0$, puis avec $x = 1$.', indice2: 'On ne regroupe que des termes qui contiennent la même lettre, ou des nombres seuls.'
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, c = INK, size = 14) => `<text x="${R(x)}" y="${R(y)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5N5(tier) {
const a = rnd(2, 6), b = rnd(1, 7), n = rnd(8, 30);
const motif = (k) => { const cells = []; for (let i = 0; i < k; i++) for (let j = 0; j < a; j++) cells.push([b + i, j]); return cells; };
const dessin = (() => {
let body = '', x0 = 10; const s = 13;
for (let k = 1; k <= 3; k++) {
for (let i = 0; i < b; i++) body += `<rect x="${x0 + i * s}" y="${20 + (a - 1) * s}" width="${s}" height="${s}" fill="${RED}" fill-opacity="0.35" stroke="${INK}" stroke-width="1"/>`;
motif(k).forEach(([i, j]) => { body += `<rect x="${x0 + i * s}" y="${20 + (a - 1 - j) * s}" width="${s}" height="${s}" fill="${BLUE}" fill-opacity="0.35" stroke="${INK}" stroke-width="1"/>`; });
body += T(x0 + (b + k) * s / 2, 20 + a * s + 18, `étape ${k}`, INK, 12); x0 += (b + k) * s + 34;
}
return svg(x0, 50 + a * s, `Motif évolutif. Étape 1 : ${a + b} carrés ; étape 2 : ${2 * a + b} carrés ; étape 3 : ${3 * a + b} carrés.`, body);
})();
const suite = `Chaque étape ajoute une colonne de $${a}$ carrés bleus ; les carrés rouges ne changent pas.`;
if (tier === 1) {
const e = pick([4, 5, 6, 7]);
return exo({
title: 'Motif évolutif : une étape plus loin', skill: 'Prolonger un motif',
statement: `${dessin}Le motif continue de la même façon. Combien de carrés y aura-t-il à l'étape $${e}$ ?`, answer: String(a * e + b),
hint1: 'Combien de carrés ajoute-t-on d\'une étape à la suivante ?', hint2: suite,
solution: `${suite}\n\nÀ l'étape $3$, il y a $${3 * a + b}$ carrés. On ajoute encore $${e - 3}$ fois $${a}$ carrés : $${3 * a + b} + ${e - 3} \\times ${a} = ${a * e + b}$.`
});
}
if (tier === 2) {
const f = pick([['le successeur du double de $n$', '2n + 1', `$2n$ est le double de $n$. Le successeur d'un entier est l'entier qui le suit : on ajoute $1$.`], ['le prédécesseur du triple de $n$', '3n - 1', `$3n$ est le triple de $n$. Le prédécesseur d'un entier est l'entier qui le précède : on retire $1$.`], ['la somme de $n$ et de son successeur', '2n + 1', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1$.`], ['le double du successeur de $n$', '2n + 2', `Le successeur de $n$ est $n + 1$ : son double est $2(n + 1) = 2n + 2$.`], ['la somme de $n$ et de son prédécesseur', '2n - 1', `Le prédécesseur de $n$ est $n - 1$ : la somme est $n + n - 1$.`], ['le triple du successeur de $n$', '3n + 3', `Le successeur de $n$ est $n + 1$ : son triple est $3(n + 1) = 3n + 3$.`], ['le successeur du quadruple de $n$', '4n + 1', `$4n$ est le quadruple de $n$. Pour obtenir le successeur, on ajoute $1$.`], ['la somme de $n$, de son successeur et de $5$', '2n + 6', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 5$.`], ['le double du prédécesseur de $n$', '2n - 2', `Le prédécesseur de $n$ est $n - 1$ : son double est $2(n - 1) = 2n - 2$.`], ['le prédécesseur du double de $n$', '2n - 1', `$2n$ est le double de $n$. Pour obtenir le prédécesseur, on retire $1$.`], ['le triple du prédécesseur de $n$', '3n - 3', `Le prédécesseur de $n$ est $n - 1$ : son triple est $3(n - 1) = 3n - 3$.`], ['le successeur du triple de $n$', '3n + 1', `$3n$ est le triple de $n$. Pour obtenir le successeur, on ajoute $1$.`], ['le quadruple du successeur de $n$', '4n + 4', `Le successeur de $n$ est $n + 1$ : son quadruple est $4(n + 1) = 4n + 4$.`], ['le quadruple du prédécesseur de $n$', '4n - 4', `Le prédécesseur de $n$ est $n - 1$ : son quadruple est $4(n - 1) = 4n - 4$.`], ['le prédécesseur du quadruple de $n$', '4n - 1', `$4n$ est le quadruple de $n$. Pour obtenir le prédécesseur, on retire $1$.`], ['la somme de $n$, de son successeur et de $3$', '2n + 4', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 3$.`], ['la somme de $n$, de son successeur et de $7$', '2n + 8', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 7$.`], ['la somme de $n$, de son successeur et de $9$', '2n + 10', `Le successeur de $n$ est $n + 1$ : la somme est $n + n + 1 + 9$.`]]);
return exo({
title: 'Successeur, prédécesseur, double', skill: 'Produire une expression littérale', answerType: 'developpement', placeholder: 'Par exemple 5n + 4',
statement: `$n$ désigne un entier supérieur ou égal à $1$. Écrire, en fonction de $n$ et sous forme développée et réduite : ${f[0]}.`, answer: f[1],
hint1: 'Le successeur d\'un entier est celui qui vient juste après ; le prédécesseur, celui qui vient juste avant.', hint2: 'Essaie d\'abord avec un nombre, par exemple $n = 10$, puis remplace $10$ par $n$.',
solution: `${f[2]}\n\nL'expression est $${f[1]}$. Avec $n = 10$, on obtient $${f[1].replace(/(\d)n/, '$1 \\times 10')} = ${+f[1].split('n')[0] * 10 + +f[1].split('n')[1].replace(/ /g, '')}$.`
});
}
if (tier === 3) {
return exo({
title: 'Motif évolutif : écrire une formule', skill: 'Produire une expression littérale', answerType: 'developpement', placeholder: 'Par exemple 5n + 4',
statement: `${dessin}Le motif continue de la même façon. Écrire le nombre de carrés de l'étape $n$ en fonction de $n$.`, answer: `${a}n + ${b}`,
hint1: 'Quels carrés ne changent pas ? Combien en ajoute-t-on à chaque étape ?', hint2: `À l'étape $n$, il y a $n$ colonnes bleues de $${a}$ carrés.`,
solution: `${suite}\n\nÀ l'étape $n$, il y a $n$ colonnes de $${a}$ carrés bleus et $${b}$ ${b > 1 ? 'carrés rouges' : 'carré rouge'} : $${a}n + ${b}$ carrés.\n\nVérification à l'étape $3$ : $${a} \\times 3 + ${b} = ${3 * a + b}$.`
});
}
return exo({
title: 'Défi : retrouver l\'étape d\'un motif', skill: 'Utiliser une formule « à l\'envers »',
statement: `${dessin}Le motif continue de la même façon. À quelle étape y a-t-il exactement $${a * n + b}$ carrés ?`, answer: String(n),
hint1: 'Mets à part les carrés qui ne changent pas.', hint2: `Combien de colonnes de $${a}$ carrés peut-on former avec les carrés bleus ?`,
solution: `On retire les carrés rouges : $${a * n + b} - ${b} = ${a * n}$ carrés bleus, rangés en colonnes de $${a}$.\n\n$${a * n} \\div ${a} = ${n}$ : c'est l'étape $${n}$.`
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const cote = G.atelierFigures.cote;
const code = G.atelierFigures.code;
const bande = G.atelierFigures.bande;
const pgcd = (a, b) => G.gcd(a, b);
const DEV = { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' };
const colle = (c, b) => ({ a: `${rep(c + b)}x`, m: 'Tu as regroupé les $x$ avec un nombre seul. Ce ne sont pas les mêmes objets : on compte les $x$ d\'un côté, les nombres de l\'autre.' });
const CACHE = 'Quand un nombre est écrit devant une lettre, un signe $\\times$ est caché entre les deux.';
const COTE = `Tu as écrit les deux nombres côte à côte. ${CACHE}`;
const seuls = (l) => l.filter((x, i) => l.every((y, j) => i === j || y.a !== x.a));
const UN_CAS = 'Pas besoin de tout essayer : pour prouver qu\'une phrase générale est fausse, un seul cas bien choisi suffit.';
const balance = (dit, g, d) => {
const pose = (l, cx) => { const w = l.reduce((s, o) => s + o[1] + 3, -3); let x = cx - w / 2, s = ''; l.forEach(([t, k, c]) => { s += rect(x, -34, k, 32, { fond: c, f: 0.2, c }) + T(x + k / 2, -13, t, { t: 14 }); x += k + 3; }); return s; };
return fig(dit, L(-150, 0, -14, 0, { w: 4 }) + L(14, 0, 150, 0, { w: 4 }) + L(-82, 0, -82, 20, { w: 2.5 }) + L(82, 0, 82, 20, { w: 2.5 }) + L(-82, 20, 82, 20, { w: 3 }) + polygone([[0, 20], [-20, 54], [20, 54]], { fond: C.gris, f: 0.25 }) + pose(g, -82) + pose(d, 82));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5N5(q, o) {
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), n = o.nombres(s), D = (x) => o.decimal(x, 4), P = (c) => o.polynome(c);
switch (q.title) {
case 'Signification d\'une écriture littérale':
if (/\^2\$ \?/.test(s)) return [{ a: /\+ 2$/, m: 'Le petit $2$ en haut n\'est pas un nombre que l\'on ajoute.' }, { a: /./, m: 'C\'est l\'écriture du double. Le petit $2$ en haut ne veut pas dire « deux fois ».' }];
if (/times.*times/.test(s)) return [{ a: /^\d+[a-z]$/, m: 'Tu as remplacé « lettre $\\times$ lettre » par « $2$ fois la lettre ». C\'est vrai pour une somme, pas pour un produit.' }, { a: /^\(/, m: 'Avec cette parenthèse, le nombre serait lui aussi au carré. Combien de fois est-il écrit dans le produit ?' }, { a: /./, m: 'Compte les lettres : dans cette écriture, il y en a une de trop.' }];
return [
{ a: /^[a-z]\d$/, m: 'L\'idée est bonne, mais par convention, on écrit le nombre devant la lettre.' },
{ a: /\^/, m: 'Un exposant compte combien de fois un facteur est répété. Ici, la lettre n\'est écrite qu\'une fois.' },
{ a: /0 \+/, m: 'On ne lit pas des dizaines et des unités : la lettre n\'est pas un chiffre. Quel signe est caché ?' },
{ a: /./, m: 'Un signe $+$ ou $-$ s\'écrit toujours. Un seul signe peut être caché ou supprimé devant une lettre.' }
];
case 'Somme, différence ou produit ?': case 'Somme ou produit ?':
return [
{ a: 'Un quotient', m: 'Un quotient est le résultat d\'une division. Il n\'y a pas de division ici.' },
{ a: /./, m: 'Choisis un nombre pour $x$ et fais le calcul, étape par étape. Cette opération est-elle la **dernière** que tu fais ?' }
];
case 'Successeur, prédécesseur, double': {
const f = s.replace(/^[\s\S]*réduite : /, ''), k = /double/.test(f) ? 2 : /triple/.test(f) ? 3 : /quadruple/.test(f) ? 4 : 0, e = /successeur/.test(f) ? 1 : -1;
if (!k) return n.length > 1 && /de \$\d/.test(f) ? [{ a: P([2, n[n.length - 1]]).replace(/x/g, 'n'), m: 'Tu as ajouté le nombre donné, mais le successeur de $n$ n\'est pas $n$ : c\'est l\'entier juste après.' }] : [{ a: P([2, -e]).replace(/x/g, 'n'), m: 'Le successeur vient juste après, le prédécesseur juste avant. As-tu échangé ces deux mots ?' }, { a: '2n', m: 'Tu as compté deux fois $n$. L\'un des deux nombres est le voisin de $n$.' }];
const apres = /^le (successeur|prédécesseur)/.test(f);
return [
{ a: P([k, apres ? k * e : e]).replace(/x/g, 'n'), m: `L'ordre compte. Ici, on commence par ${apres ? 'multiplier $n$' : 'chercher le voisin de $n$'}, et on fait l'autre opération ensuite, sur le résultat.` },
{ a: P([k, apres ? -e : -k * e]).replace(/x/g, 'n'), m: 'Le successeur vient juste après, le prédécesseur juste avant. As-tu échangé ces deux mots ?' }
];
}
case 'Calculer une expression pour une valeur': {
const m = s.match(/A = (\d+)x\$/);
return m ? [{ a: `${m[1]}${n[n.length - 1]}`, m: COTE }, { a: D(n[0] + n[1]), m: `Tu as additionné. ${CACHE}` }] : [{ a: D(n[0] * n[1]), m: 'Tu as multiplié. Ici, le signe $+$ est écrit : on ajoute.' }];
}
case 'Utiliser une formule': {
const [k, , c] = n.length > 2 ? n : [n[0], 0, n[1]];
return [{ a: `${k}${c}`, m: COTE }, { a: D(k + c), m: `Tu as additionné. ${CACHE}` }, ...(k === 4 && c !== 4 ? [{ a: D(c * c), m: 'Tu as calculé l\'aire du carré. La question porte sur le périmètre : applique la formule donnée.' }] : [])];
}
case 'Expression à deux lettres': {
const [p, k, a, b] = n;
return [{ a: D(p * a - k * b + a + b), m: 'As-tu remplacé $ab$ par une somme ? Entre deux lettres, le signe caché est $\\times$.' }, { a: D(p * a - k * b), m: 'Tu as calculé les deux premiers termes. Il reste le terme $ab$.' }];
}
case 'Valeur d\'une expression avec parenthèses': { const [k, b, x] = n; return [{ a: D(k * x + b), m: `Tu as multiplié seulement $${x}$. La parenthèse se calcule en premier, puis on multiplie tout son résultat.` }, { a: D(x + b), m: 'C\'est la valeur de la parenthèse. Il reste une opération.' }]; }
case 'Formule du périmètre du rectangle': { const [, a, b] = n; return [{ a: D(a * b), m: 'Tu as multiplié les deux dimensions : cela donne l\'aire. Le périmètre est la longueur du tour.' }, { a: D(a + b), m: 'C\'est la valeur de la parenthèse. Il reste une opération.' }, { a: D(2 * a + b), m: 'Tu as doublé seulement la longueur. La parenthèse se calcule en premier, puis on multiplie tout son résultat.' }]; }
case 'Valeur d\'une expression littérale (b - ax)': { const [b, a, x] = n; return [{ a: D((b - a) * x), m: `Tu as commencé par $${b} - ${a}$. La multiplication est prioritaire : elle se fait avant la soustraction.` }, { a: D(a * x), m: 'C\'est la valeur du produit. Il reste la soustraction.' }]; }
case 'Valeur d\'une expression littérale (ax + b)': case 'Formule en situation': {
const club = /club/.test(s), [f, a, x, b] = club ? [n[0], n[1], n[n.length - 1], n[0]] : [0, n[0], n[2], n[1]];
return seuls([{ a: D(a * (x + b)), m: 'La multiplication est prioritaire : on calcule le produit avant d\'ajouter.' }, ...(club ? [{ a: D((a + f) * x), m: 'Tu as compté l\'inscription à chaque séance. On ne la paie qu\'une fois.' }] : [{ a: D(a + x + b), m: `Tu as tout additionné. ${CACHE}` }]), { a: D(a * x), m: 'C\'est la valeur du produit. Il reste une addition.' }]);
}
case 'Valeur d\'une expression littérale (ax - b)': case 'Calcul de la valeur d\'une expression': { const [a, b, x] = n; return [{ a: D(a * x), m: 'C\'est la valeur du produit. Il reste la soustraction.' }, { a: D(a * x + b), m: 'Tu as ajouté à la fin. Relis le signe écrit dans l\'expression.' }, { a: D(a + x - b), m: `Tu as additionné. ${CACHE}` }]; }
case 'Valeur d\'une expression avec carré': { const x = n[n.length - 1], b = n[n.length - 2]; return [{ a: D(2 * x + b), m: `$${x}^2$ n'est pas $2 \\times ${x}$. Un carré est un nombre multiplié par lui-même.` }, { a: D((x + b) * (x + b)), m: 'Tu as ajouté avant de mettre au carré. Le carré se calcule en premier et ne porte que sur $x$.' }]; }
case 'Expression avec un carré': {
const [, a, b, c, x] = s.match(/F = (\d+)x\^2 \+ (\d*)x - (\d+)\$ pour \$x = (\d+)/).map((t) => (t === '' ? 1 : +t));
return [{ a: D(a * a * x * x + b * x - c), m: `Tu as mis $${a}x$ au carré. Le petit $2$ ne porte que sur $x$ : on calcule $${x}^2$, puis on multiplie.` }, { a: D(2 * a * x + b * x - c), m: `$${x}^2$ n'est pas $2 \\times ${x}$. Un carré est un nombre multiplié par lui-même.` }];
}
case 'Réduction d\'une somme de termes en x': case 'Réduction d\'écriture littérale': case 'Réduction de trois termes en x': case 'Réduction avec le terme x seul': case 'Réduction d\'une différence de termes en x': {
const c = [...s.split('=')[1].matchAll(/([+-]?) ?(\d*)x/g)].map((m) => (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2])), t = c.reduce((u, v) => u + v, 0), l = [];
l.push({ a: t === 1 ? '1' : `${t}x^${c.length}`, m: t === 1 ? 'Tu as soustrait les nombres placés devant $x$. Mais ce sont des $x$ que l\'on compte : la lettre reste.' : 'Un exposant apparaît quand on **multiplie** des $x$ entre eux. Ici, on les ajoute ou on les soustrait.' });
if (t !== 1) l.push({ a: String(t), m: 'Ce sont des $x$ que l\'on compte : la lettre reste dans le résultat.' });
if (c.some((v) => v < 0)) l.push({ a: `${c.reduce((u, v) => u + Math.abs(v), 0)}x`, m: 'Tu as additionné. Relis le signe entre les deux termes.' });
else if (c.includes(1)) l.push({ a: t === 2 ? 'x' : `${t - 1}x`, m: 'Un $x$ écrit tout seul compte aussi : $x = 1 \\times x$.' });
else l.push({ a: `${c.reduce((u, v) => u * v, 1)}x`, m: 'Tu as multiplié les nombres placés devant $x$. Ici, les termes s\'ajoutent.' });
return l;
}
case 'Multiplication d\'un entier par un monôme': { const [a, b] = n; return [{ a: `${a + b === a * b ? 1 : a + b}x`, m: 'Tu as additionné les deux nombres. Le signe est $\\times$ : on a plusieurs fois le même paquet de $x$.' }, { a: `${a * b}`, m: 'Le nombre est bon, mais la lettre $x$ a disparu.' }, { a: `${a * b}x^2`, m: 'La lettre $x$ n\'est écrite qu\'une fois dans ce produit : elle n\'est pas au carré.' }]; }
case 'Corriger l\'erreur : distributivité': case 'Corriger l\'erreur : réduire une expression': {
const L1 = [...s.matchAll(/\*\*Ligne \d\*\* : \$=? ?([^$]+)\$/g)].map((m) => m[1].replace(/\s/g, ''));
return [{ a: L1[L1.length - 1], m: 'Tu as recopié la dernière ligne, mais elle est fausse. Remplace $x$ par $2$ dans la ligne 1, puis dans les suivantes.' }];
}
case 'Trouver l\'erreur : distributivité': case 'Trouver l\'erreur : réduire une expression':
return [{ a: '1', m: 'La ligne 1 est l\'expression de départ : l\'erreur vient après.' }, { a: ['2', '3', '4'].filter((k) => k !== String(q.answer)), m: 'Remplace $x$ par $2$ dans la ligne 1, puis dans chaque ligne. Laquelle est la première à donner un autre nombre ?' }];
case 'Factoriser une expression': case 'Factoriser complètement': case 'Factoriser avec une aire (rectangles accolés)': case 'Factoriser avec une aire (rectangle découpé)': {
const m = s.match(/(\d+)x ([+-]) (\d+)/), A = +m[1], B = +m[3], g = pgcd(A, B), S = m[2], f = (k, a, b) => `${k}(${a === 1 ? '' : a}x${S}${b})`, l = [];
l.push({ a: f(g, A / g, B), m: 'Tu as divisé seulement le terme en $x$. Développe ta réponse : retrouves-tu l\'expression de départ ?' }, { a: f(g, A, B / g), m: 'Tu as divisé seulement le nombre seul. Développe ta réponse : retrouves-tu l\'expression de départ ?' });
if (B / g === 1) l.push({ a: `${g}(${A / g === 1 ? '' : A / g}x)`, m: 'Un terme a disparu. Quand le facteur commun est le terme entier, il reste $1$ dans la parenthèse.' });
l.push({ a: f(g, A / g, B / g).replace(S, S === '+' ? '-' : '+'), m: 'Les nombres vont bien, mais regarde le signe entre les deux termes.' });
return l;
}
case 'Motif évolutif : une étape plus loin': case 'Motif évolutif : écrire une formule': case 'Défi : retrouver l\'étape d\'un motif': {
const [u, v, w] = q.statement.match(/Étape 1 : (\d+) carrés? ; étape 2 : (\d+) carrés ; étape 3 : (\d+)/).slice(1).map(Number), d = v - u, b = u - d, e = n[n.length - 1];
if (/une étape/.test(q.title)) return seuls([...(e > 4 ? [{ a: D(w + d), m: 'C\'est le nombre de carrés de l\'étape $4$. Le motif continue.' }] : []), { a: D(u * e), m: `Tu as multiplié l'étape $1$ par $${e}$. Mais les carrés rouges ne sont pas répétés à chaque étape.` }, { a: D(d * e), m: 'Tu as compté les carrés bleus. Il y a aussi des carrés rouges.' }, { a: D(w + d * e), m: `Tu as ajouté $${e}$ colonnes à l'étape $3$. Combien d'étapes y a-t-il vraiment de l'étape $3$ à l'étape $${e}$ ?` }]);
if (/formule/.test(q.title)) return seuls([{ a: `${d}n`, m: 'Tu as compté les carrés bleus. Il y a aussi des carrés rouges.' }, { a: `n+${d}`, m: `Avec $n = 2$, cette formule donne $${2 + d}$, et non $${v}$. Combien de **colonnes** bleues y a-t-il à l'étape $n$ ?` }, { a: `${d}n+${u}`, m: `Avec $n = 1$, cette formule donne $${d + u}$, et non $${u}$. Ne garde que les carrés qui ne changent pas.` }, { a: `${u}n`, m: `Avec $n = 2$, cette formule donne $${2 * u}$, et non $${v}$. Les carrés rouges ne sont pas répétés.` }, ...(b > 1 && b !== d ? [{ a: `${b}n+${d}`, m: 'As-tu échangé les deux nombres ? Celui qui est devant $n$ est celui que l\'on ajoute à chaque étape.' }] : [])]);
return [{ a: D(e - b), m: 'C\'est le nombre de carrés bleus. Combien de colonnes peut-on faire avec ?' }, { a: D((e - u) / d), m: 'Tu as retiré tous les carrés de l\'étape $1$. Retire seulement ceux qui ne changent pas, les rouges.' }, { a: D(e / d), m: 'Tu as divisé tous les carrés. Mets d\'abord à part ceux qui ne changent pas, les rouges.' }];
}
case 'Trouver la solution parmi plusieurs nombres': {
const m = s.match(/(\d+)x ([+-]) (\d+) = (\d+)/), f = (x) => +m[1] * x + (m[2] === '+' ? 1 : -1) * m[3];
return o.nombres(s.split('**')[0]).filter((x) => f(x) !== +m[4]).map((x) => ({ a: D(x), m: `Avec $x = ${x}$, le membre de gauche vaut $${f(x)}$, et non $${m[4]}$. Essaie un autre nombre de la liste.` }));
}
case 'Réfuter avec un contre-exemple': case 'Réfuter par un contre-exemple':
return [{ a: /^On ne/, m: UN_CAS }, { a: /./, m: /parfait/.test(s) ? 'Cette somme est bien un carré parfait : l\'exemple va dans le sens de la phrase. On en cherche un qui la contredit.' : 'Calcule les deux membres pour cette valeur : ils sont égaux. On cherche un cas où ils sont différents.' }];
case 'Démontrer une propriété': case 'Démontrer : somme de deux nombres pairs':
return [{ a: /toujours vrai/, m: 'Un exemple montre que c\'est vrai une fois. Il ne prouve pas que c\'est vrai pour tous les entiers.' }, { a: /./, m: 'Remplace les lettres par de petits entiers différents : la première égalité est fausse. Le raisonnement s\'écroule.' }];
case 'Conjecture avec un tableur': case 'Conjecture avec un programme Scratch':
return [{ a: /./, m: 'Relis tout le tableau : cette phrase est fausse pour au moins un des essais. Une conjecture doit convenir à tous.' }];
case 'Démontrer avec un programme de calcul': {
const [a, m] = n;
return /ne dépend pas/.test(s)
? [{ a: D(a), m: `Le nombre ajouté au début est lui aussi multiplié par $${m}$.` }, { a: `${m}x+${a * m}`, m: `Tu t'es arrêté avant la dernière étape : il reste à soustraire $${m}x$.` }]
: [{ a: `${m}x+${a * m}`, m: 'Tu as bien développé, mais il reste la dernière étape : la soustraction.' }, { a: 'x', m: 'Essaie avec $10$ : le résultat n\'est pas $10$. Par quoi a-t-on multiplié ?' }];
}
case 'Trouver le nombre manquant': { const [a, b] = n.slice(-2); return /- \d+ =/.test(s) ? [{ a: D(b - a), m: 'Tu as soustrait encore une fois. Pour défaire une soustraction, quelle opération faut-il faire ?' }] : [{ a: D(a + b), m: 'Tu as additionné les deux nombres. Remplace $x$ par ta réponse : l\'égalité est-elle vraie ?' }]; }
case 'Trouver l\'inconnue dans un produit': case 'Défi : trouver x dans ax = b': { const [a, c] = n.slice(-2); return [{ a: D(c - a), m: `Tu as soustrait $${a}$. Mais $x$ est **multiplié** par $${a}$ : quelle est l'opération inverse ?` }, { a: D(a * c), m: `Tu as multiplié par $${a}$. Il faut défaire la multiplication, pas la refaire.` }]; }
case 'Trouver l\'inconnue dans un quotient': case 'Défi : trouver x dans x / a = b': { const m = s.match(/frac\{x\}\{(\d+)\} = ([\d{},]+)\$/), a = +m[1], c = o.nombres(m[2])[0]; return [{ a: D(c / a), m: `Tu as divisé par $${a}$. Il faut défaire la division, pas la refaire.` }, { a: D(c + a), m: `Tu as ajouté $${a}$. Mais $x$ est **divisé** par $${a}$ : quelle est l'opération inverse ?` }]; }
case 'Trouver l\'inconnue dans une somme': { const [b, c] = n.slice(-2); return [{ a: D(b + c), m: 'Tu as additionné les deux nombres. Remplace $x$ par ta réponse : l\'égalité est-elle vraie ?' }]; }
case 'Égalité dont le second membre est nul': {
const m = s.match(/x ([+-]) ([\d{},]+) = 0/);
if (m) { const b = o.nombres(m[2])[0]; return [{ a: '0', m: `Si $x$ valait $0$, le membre de gauche ne serait pas nul.` }, { a: D(m[1] === '+' ? b : -b), m: 'Remplace $x$ par ta réponse dans le membre de gauche : trouves-tu $0$ ? Regarde bien le signe.' }]; }
return [{ a: D(n[0]), m: 'Remplace $x$ par ta réponse dans le membre de gauche : le résultat n\'est pas nul.' }];
}
case 'Modéliser par une égalité': {
if (/colis|sac|valise/.test(s)) return [{ a: D(n[0] + n[1]), m: 'Tu as additionné. La masse totale contient déjà celle des livres.' }];
if (/partage/.test(s)) return [{ a: D(n[1] / n[0]), m: 'Tu as partagé une nouvelle fois. On connaît une part, on cherche la somme entière.' }];
if (/carré/.test(s)) return [{ a: D(n[0] / 2), m: 'Tu as partagé le périmètre en deux. Combien de côtés un carré a-t-il ?' }, { a: D(n[0] * 4), m: 'Un côté est plus court que le tour entier : ton résultat est trop grand.' }];
return [{ a: D(n[0] * n[1]), m: 'Tu as multiplié. On connaît déjà le total : on cherche la valeur d\'un seul objet.' }, { a: D(Math.max(...n) - Math.min(...n)), m: 'Tu as soustrait. Mais le total est obtenu en répétant plusieurs fois la même valeur.' }];
}
case 'Défi : utiliser une formule « à l\'envers »': { const [, p, l] = n; return [{ a: D(p / 2), m: 'C\'est le demi-périmètre : la longueur et la largeur ensemble. Il reste une étape.' }, { a: D(p - l), m: 'Tu as retiré une largeur du périmètre entier. Commence par calculer le demi-périmètre.' }, { a: D(p - 2 * l), m: 'Ce sont les deux longueurs ensemble. On en demande une seule.' }]; }
case 'Pour aller plus loin : Résoudre ax + b = c': case 'Pour aller plus loin : égalité du type ax + b = c': case 'Pour aller plus loin : le nombre pensé': {
const [a, b, c] = n.slice(-3);
return [{ a: D(c - b), m: `C'est la valeur de $${a}x$. Il reste une division.` }, { a: D((c + b) / a), m: `Tu as ajouté $${b}$ au lieu de le retirer. On défait une addition par une soustraction.` }, { a: D(c - b - a), m: `Tu as soustrait $${a}$. Mais $x$ est **multiplié** par $${a}$ : on défait une multiplication par une division.` }];
}
case 'Pour aller plus loin : inconnue dans les deux membres': {
const m = s.match(/(\d+)x ([+-]) (\d+) = (\d*)x ([+-]) (\d+)/), [a, c] = [+m[1], +(m[4] || 1)], b = (m[2] === '-' ? -1 : 1) * m[3], d = (m[5] === '-' ? -1 : 1) * m[6];
return [...(a - c > 1 ? [{ a: D(d - b), m: `C'est la valeur de $${a - c}x$. Il reste une division.` }] : []), { a: D((d + b) / (a - c)), m: 'As-tu retiré le nombre seul au lieu de l\'ajouter, ou l\'inverse ? Fais la même opération dans les deux membres.' }, { a: D((d - b) / (a + c)), m: 'Tu as additionné les termes en $x$. On retire le même nombre de $x$ dans les deux membres.' }];
}
default:
if (/^Tester/.test(q.title)) return [
{ a: /On ne peut pas/, m: 'On peut toujours tester un nombre : on remplace $x$, on calcule chaque membre, puis on compare.' },
{ a: /deux côtés/, m: 'La lettre $x$ a le droit d\'être dans les deux membres. On la remplace partout par le même nombre.' },
{ a: /car \d\d+ [+-] \d/, m: 'Le nombre a été collé à celui qui est devant $x$. Un signe $\\times$ est caché entre les deux.' },
{ a: /./, m: 'Cette justification ne tient pas. Remplace $x$ partout, calcule en respectant les priorités, puis compare les deux membres.' }
];
return [];
}
},
familles_5N5() {
return {
1: [
() => {
const m = rnd(2, 4), N = m === 4 ? [rnd(2, 9)] : [rnd(2, 9), rnd(2, 9)], t = N.reduce((s, x) => s + x, 0), parts = melange([...Array(m).fill('x'), ...N.map(String)]);
return exo(Object.assign({
title: 'Longueur d\'une bande en morceaux', skill: 'Produire et réduire une expression littérale',
statement: `Voici une bande faite de plusieurs morceaux. Les longueurs sont en centimètres.${bande(parts.map((s) => ({ v: s === 'x' ? 3 : 2, t: s, c: s === 'x' ? C.bleu : C.orange })), { dit: `Bande formée de morceaux mis bout à bout. Longueurs, de gauche à droite : ${parts.join(', ')}.` })}Quelle est la longueur totale de la bande, en fonction de $x$ ? Donner une expression réduite.`,
answer: repPoly([m, t]), hint1: 'Compte à part les morceaux de longueur $x$ et les morceaux dont on connaît la longueur.', hint2: `Il y a $${m}$ morceaux de longueur $x$ : ensemble, ils mesurent $${m}x$.`,
solution: `Les $${m}$ morceaux de longueur $x$ mesurent ensemble $${m}x$. ${N.length > 1 ? `Les autres mesurent ensemble $${N.join(' + ')} = ${t}$.` : `L'autre morceau mesure $${t}$.`}\n\nLa longueur totale, en centimètres, est $${m}x + ${t}$. On ne peut pas réduire davantage.`,
fautes: [colle(m, t), { a: `x^${m}+${t}`, m: 'Les morceaux sont mis bout à bout : leurs longueurs s\'ajoutent. Un exposant viendrait d\'une multiplication.' }, { a: `x+${t}`, m: 'Plusieurs morceaux ont pour longueur $x$. Compte-les tous.' }, { a: `${m}x`, m: 'Tu as compté les morceaux de longueur $x$. Il y a aussi des morceaux dont la longueur est un nombre.' }]
}, DEV));
},
() => {
const v = rnd(1, 3); let x, st, dit, g, d, sol, fautes, h2;
if (v === 2) {
const n = rnd(2, 5); let c; [x, c] = cherche(() => { const k = rnd(3, 16) / 2; return [k, k * n]; }, ([k, t]) => Number.isInteger(t) && t - n !== k && t !== 2 * n);
g = Array(n).fill(['x', 24, C.bleu]); d = [[`${c} kg`, 56, C.orange]]; dit = `Plateau de gauche : ${n} boîtes identiques de masse x. Plateau de droite : un poids de ${c} kg.`;
st = 'Toutes les boîtes ont la même masse $x$, en kilogrammes.'; h2 = `L'équilibre s'écrit $${n}x = ${c}$.`;
sol = `L'équilibre s'écrit $${n}x = ${c}$. On divise : $x = ${c} \\div ${n} = ${nb(x)}$.\n\nUne boîte pèse $${nb(x)}$ kg. On contrôle : $${n} \\times ${nb(x)} = ${c}$.`;
fautes = [{ a: String(c), m: 'C\'est la masse de toutes les boîtes ensemble. On demande la masse d\'une seule.' }, { a: String(c - n), m: `Tu as soustrait le nombre de boîtes. La masse totale est partagée entre $${n}$ boîtes identiques.` }, { a: String(c * n), m: 'Une boîte est plus légère que toutes les boîtes réunies : ton résultat est trop grand.' }];
} else {
const [p, a, b] = cherche(() => [rnd(2, 9), rnd(4, 15), v === 3 ? rnd(2, 9) : 0], ([u, y, z]) => y + z - u > 0 && y + z !== 2 * u && y !== u && z !== u && y - u !== 0 && y !== z), c = a + b;
x = c - p; g = [['x', 34, C.bleu], [`${p} kg`, 50, C.orange]]; d = [[`${a} kg`, 54, C.orange]].concat(b ? [[`${b} kg`, 50, C.orange]] : []);
dit = `Plateau de gauche : une boîte de masse x et un poids de ${p} kg. Plateau de droite : ${b ? `un poids de ${a} kg et un poids de ${b} kg` : `un poids de ${a} kg`}.`;
st = 'La boîte a pour masse $x$, en kilogrammes.'; h2 = `L'équilibre s'écrit $x + ${p} = ${b ? `${a} + ${b}` : a}$.`;
sol = `L'équilibre s'écrit $x + ${p} = ${b ? `${a} + ${b}$, c'est-à-dire $x + ${p} = ${c}` : a}$. On soustrait : $x = ${c} - ${p} = ${x}$.\n\nLa boîte pèse $${x}$ kg. On contrôle : $${x} + ${p} = ${c}$.`;
fautes = [{ a: String(c), m: 'C\'est la masse posée sur le plateau de droite. À gauche, il n\'y a pas que la boîte.' }, { a: String(c + p), m: 'Tu as additionné tous les poids. Le plateau de droite pèse autant que la boîte **et** le poids posé à côté d\'elle.' }].concat(b && a > p ? [{ a: String(a - p), m: 'As-tu compté tous les poids du plateau de droite ?' }] : []);
}
return exo({
title: 'Balance en équilibre', skill: 'Donner à la lettre le statut d\'inconnue',
statement: `Cette balance est en équilibre. ${st}${balance(`Balance en équilibre. ${dit}`, g, d)}Quelle est la valeur de $x$ ?`, answer: rep(x),
hint1: 'En équilibre, les deux plateaux portent la même masse. Écris cette égalité avec $x$.', hint2: h2, solution: sol, fautes
});
},
() => {
const F = [
() => { const a = rnd(4, 9), b = rnd(3, 9, [a]), v = rnd(0, 1); return [`${v ? a + b : a + b + pick([-2, -1, 1, 2])} = ${a} + ${b}`]; },
() => { const a = rnd(6, 9), b = rnd(3, 5), k = rnd(1, 2); return [pick([`${a} + ${b} = ${a + k} + ${b - k}`, `${a} + ${b} = ${a + b} + ${k + 1}`])]; },
() => { const [a, b] = [rnd(3, 6), rnd(3, 6)], p = a * b, k = rnd(2, 5); return [pick([`${a} \\times ${b} = ${p - k} + ${k}`, `${a} \\times ${b} = ${p} + ${k}`])]; },
() => { const [a, b] = [rnd(2, 5), rnd(3, 7)], k = rnd(3, 9), t = a * b + pick([0, 0, 1, -1, a]); return [`${t + k} - ${k} = ${a} \\times ${b}`]; },
() => { const [a, b, c] = [rnd(2, 6), rnd(2, 5), rnd(2, 6)], e = pick([c, c, c + 1]); return [`${a * b} \\div ${b} = ${a + c} - ${e}`]; }
];
const val = (e) => { const m = e.trim().split(' '), a = +m[0], b = +m[2]; return m.length === 1 ? a : m[1] === '+' ? a + b : m[1] === '-' ? a - b : m[1] === '\\times' ? a * b : a / b; };
const P = cherche(() => tire(F, 4).map((f) => { const e = f()[0], [g, d] = e.split(' = ').map(val); return { t: `$${e}$`, v: g === d, p: `Le membre de gauche vaut $${g}$, celui de droite $${d}$.` }; }), (l) => { const k = l.filter((x) => x.v).length; return k > 0 && k < 4; });
return multi({
titre: 'Le signe égal : vrai ou faux ?', competence: 'Comprendre le sens du signe égal', sujet: 'Voici quatre égalités écrites par un élève. Il s\'est trompé au moins une fois.', question: 'Quelles égalités sont vraies ?', propositions: P,
indice: 'Le signe $=$ n\'annonce pas un résultat : il dit que les deux membres sont le même nombre.', indice2: 'Pour chaque égalité, calcule tout le membre de gauche, puis tout le membre de droite. Ne t\'arrête pas au premier nombre.'
});
}
],
2: [
() => {
const k = rnd(3, 9), b = rnd(2, 9, [k]), moins = rnd(1, 3) === 1, a = moins ? 1 : rnd(1, 3), X = a > 1 ? `${a}x` : 'x', h = 66, S = moins ? '-' : '+', inv = !moins && rnd(0, 1);
const w = moins ? [135, 75] : [150, 90], [g, d] = inv ? [w[1], w[0]] : w, [tg, td] = inv ? [String(b), X] : [X, String(b)];
const dessin = moins
? rect(0, 0, w[0], h, { fond: C.bleu, f: 0.2, c: C.bleu }) + rect(w[0], 0, w[1], h, { c: C.gris, d: '5 4' }) + T(w[0] + w[1] / 2, -8, b, { t: 15 }) + T(-14, h / 2 + 5, k, { t: 15 }) + L(0, h + 14, w[0] + w[1], h + 14, { w: 1.4 }) + L(0, h + 9, 0, h + 19, { w: 1.4 }) + L(w[0] + w[1], h + 9, w[0] + w[1], h + 19, { w: 1.4 }) + T((w[0] + w[1]) / 2, h + 34, 'x', { t: 15 })
: rect(0, 0, g, h, { fond: C.bleu, f: 0.2, c: C.bleu }) + rect(g, 0, d, h, { fond: C.orange, f: 0.2, c: C.orange }) + T(g / 2, -8, tg, { t: 15 }) + T(g + d / 2, -8, td, { t: 15 }) + T(-14, h / 2 + 5, k, { t: 15 });
const R = [k * a, (moins ? -1 : 1) * k * b], prod = `${k}(${X} ${S} ${b})`;
return exo(Object.assign({
title: 'Développer à l\'aide d\'une aire', skill: 'Développer avec k(a + b) ou k(a - b)',
statement: moins
? `Un rectangle a pour longueur $x$ et pour largeur $${k}$. On enlève la bande en pointillés, de longueur $${b}$ (on suppose $x$ plus grand que $${b}$). Les longueurs sont en centimètres.${fig(`Rectangle de largeur ${k} et de longueur totale x. À droite, une bande de longueur ${b}, en pointillés, est enlevée. La partie coloriée est celle qui reste.`, dessin)}Quelle est l'aire de la partie coloriée, en cm² ? Donner une expression **développée** et réduite.`
: `Deux rectangles sont accolés pour former un grand rectangle. Les longueurs sont en centimètres.${fig(`Grand rectangle de largeur ${k}, partagé en deux rectangles de longueurs ${tg} et ${td}.`, dessin)}Quelle est l'aire du grand rectangle, en cm² ? Donner une expression **développée** et réduite.`,
answer: repPoly(R), hint1: moins ? 'Calcule l\'aire du rectangle entier, puis celle de la bande enlevée.' : 'Calcule l\'aire de chacun des deux rectangles.', hint2: moins ? `Le rectangle entier a pour aire $${k} \\times x$.` : `L'un des deux a pour aire $${k} \\times ${X}${a > 1 ? ` = ${k * a}x` : ''}$.`,
solution: moins
? `Le rectangle entier a pour aire $${k}x$. La bande enlevée a pour aire $${k} \\times ${b} = ${k * b}$.\n\nL'aire coloriée, en cm², est donc $${poly(R)}$.\n\nAutre écriture : la partie coloriée a pour longueur $x - ${b}$, et $${prod} = ${poly(R)}$.`
: `Les deux rectangles ont pour aires $${k} \\times ${X} = ${k * a}x$ et $${k} \\times ${b} = ${k * b}$.\n\nL'aire totale, en cm², est donc $${poly(R)}$.\n\nAutre écriture : la longueur totale est $${X} + ${b}$, et $${prod} = ${poly(R)}$.`,
fautes: [{ a: repPoly([k * a, moins ? -b : b]), m: `La largeur $${k}$ multiplie les **deux** longueurs. L'un des deux rectangles n'a pas la bonne aire.` }].concat(moins ? [{ a: repPoly([k, k * b]), m: 'Tu as ajouté l\'aire de la bande. Relis l\'énoncé : cette bande est enlevée.' }] : [colle(k * a, k * b), { a: repPoly([2 * a, 2 * b + 2 * k]), m: 'C\'est le périmètre du grand rectangle. On demande son aire.' }, { a: repPoly([a, b + k]), m: 'Tu as additionné les longueurs. Pour une aire, on multiplie la longueur par la largeur.' }])
}, DEV));
},
() => {
const k = rnd(4, 9), b = rnd(2, 6), c = rnd(2, k - 2), dev = rnd(0, 1), cible = dev ? `${k}(x + ${b})` : `${k}x`, d = pick([2, 3].filter((u) => k % u === 0)) || 0;
const V = dev
? [[`${k}x + ${k * b}`, `$${k}$ multiplie les deux termes : $${k}x + ${k * b}$.`], [`(${b} + x) \\times ${k}`, 'On peut changer l\'ordre des termes, puis celui des facteurs.'], [`${c}x + ${k * b} + ${k - c}x`, `On réduit : $${c}x + ${k - c}x = ${k}x$. On trouve la forme développée $${k}x + ${k * b}$.`]]
: [[`${c}x + ${k - c}x`, `$${c} + ${k - c} = ${k}$ : on obtient bien $${k}x$.`], [`x \\times ${k}`, 'On peut changer l\'ordre des facteurs.'], [`${k - 1}x + x`, `$x = 1 \\times x$, donc on obtient $${k}x$.`], ...(d ? [[`${d} \\times ${k / d}x`, `$${d} \\times ${k / d} = ${k}$.`]] : [])];
const N = dev
? [[`${k}x + ${b}`, `$${k}$ multiplie aussi $${b}$. Pour $x = 0$, on trouve $${b}$ au lieu de $${k * b}$.`], [`x + ${k * b}`, `$${k}$ multiplie aussi $x$. Pour $x = 1$, on trouve $${1 + k * b}$ au lieu de $${k + k * b}$.`], [`${k * b}x`, `Pour $x = 0$, on trouve $0$ au lieu de $${k * b}$.`], [`${k}x + ${k + b}`, `$${k}$ et $${b}$ se multiplient. Pour $x = 0$, on trouve $${k + b}$ au lieu de $${k * b}$.`]]
: [[`${k} + x`, `Pour $x = 0$, on trouve $${k}$ au lieu de $0$.`], [`${c}x + ${k - c}`, `On ne regroupe pas des $x$ avec un nombre seul. Pour $x = 0$, on trouve $${k - c}$ au lieu de $0$.`], [`x^${k}`, `C'est un produit de $${k}$ facteurs $x$, pas une somme. Pour $x = 1$, on trouve $1$ au lieu de $${k}$.`], [`${k + 1}x - 1`, `Pour $x = 0$, le calcul ne donne pas $0$. On retire $1$, et non $x$.`]];
const v = rnd(1, 3), P = melange([...tire(V, v).map(([t, p]) => ({ t: `$${t}$`, v: true, p })), ...tire(N, 4 - v).map(([t, p]) => ({ t: `$${t}$`, v: false, p }))]);
return multi({
titre: 'Écritures égales à une expression', competence: 'Reconnaître des expressions égales pour tous les nombres', sujet: `On cherche les écritures égales à $${cible}$ pour **tous** les nombres $x$.`, question: 'Quelles écritures conviennent ?', propositions: P,
indice: 'Développe ou réduis chaque écriture quand c\'est possible.', indice2: 'Pour éliminer une écriture, essaie avec $x = 0$, puis avec $x = 1$ : un seul désaccord suffit.'
});
},
() => {
const [a, c, b, d] = cherche(() => [rnd(12, 65), rnd(11, 45), rnd(35, 95), rnd(11, 34)].map((x) => x / 10), (l) => l.every((x) => x % 1) && new Set(l).size === 4), moins = a > c + 1 && rnd(0, 1), s = moins ? -1 : 1;
const r1 = (x) => Math.round(x * 10) / 10, A = r1(a + s * c), B = r1(b - d), E = pick([`${nb(a)}x + ${nb(b)} ${moins ? '-' : '+'} ${nb(c)}x - ${nb(d)}`, `${nb(b)} + ${nb(a)}x - ${nb(d)} ${moins ? '-' : '+'} ${nb(c)}x`]);
const F = `$${nb(a)}x ${moins ? '-' : '+'} ${nb(c)}x = ${nb(A)}x$`;
return exo(Object.assign({
title: 'Réduire avec des nombres décimaux', skill: 'Réduire une expression de la forme ax + b',
statement: `Réduire l'expression :\n$$A = ${E}$$`, answer: repPoly([A, B]), hint1: 'Regroupe les termes qui contiennent $x$, puis les nombres seuls. Chaque terme garde le signe qui est devant lui.', hint2: `Pour les termes en $x$ : ${F}.`,
solution: `On regroupe les termes en $x$ : ${F}.\n\nOn regroupe les nombres seuls : $${nb(b)} - ${nb(d)} = ${nb(B)}$.\n\nL'expression réduite est $${nb(A)}x + ${nb(B)}$.`,
fautes: [{ a: repPoly([A, r1(b + d)]), m: 'Les termes en $x$ sont bons. Pour les nombres seuls, regarde le signe placé devant chacun.' }, { a: repPoly([r1(a - s * c), B]), m: 'Les nombres seuls sont bons. Pour les termes en $x$, regarde le signe placé devant chacun.' }, colle(A, B)]
}, DEV, { placeholder: 'Par exemple 5,3x + 8,1' }));
},
() => {
const v = pick([8, 12, 14, 16, 18]), a = cherche(() => rnd(3, 6), (x) => x !== 5 && x !== v / 2 && v !== 2 * x), X = [2, 3, ...pick([[5, 10], [4, 10], [6, 8], [4, 7]])];
const E = [[`$x + ${v - 2}$`, (x) => x + v - 2], [`$${poly([a, v - 2 * a])}$`, (x) => a * x + v - 2 * a], [`$x^2 + ${v - 4}$`, (x) => x * x + v - 4], [`$${v / 2}x$`, (x) => v / 2 * x]], k = rnd(0, 3), f = E[k][1];
const dit = E.filter((_, i) => i !== k).map(([t, h]) => [t, `Pour $x = 2$, cette expression donne bien $${v}$. Mais pour $x = 3$, elle donne $${h(3)}$ : compare avec le tableau.`]);
return qcm({
title: 'Expression cachée dans un tableau', skill: 'Relier une expression et un tableau de valeurs',
statement: `On a calculé une même expression pour plusieurs valeurs de $x$.${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['résultat', ...X.map((x) => `$${f(x)}$`)]])}Quelle est cette expression ?`,
bon: E[k][0], faux: dit, hint1: 'Remplace $x$ par $2$ dans chaque expression, puis essaie une autre colonne.', hint2: 'La première colonne ne permet pas de choisir : les quatre expressions y donnent le même résultat. Teste $x = 3$.',
solution: `On teste les expressions sur chaque colonne. Pour $x = 2$, elles donnent toutes $${v}$.\n\nPour $x = 3$, seule l'expression ${E[k][0]} donne $${f(3)}$. Elle convient aussi pour les autres colonnes : pour $x = ${X[3]}$, elle donne $${f(X[3])}$.`
});
}
],
3: [
() => {
const v = rnd(1, 3); let F, R, h1, h2, sol, fautes, cond = 'un nombre positif', dit;
if (v === 1) {
const b = rnd(2, 6), [h, g] = cherche(() => [rnd(6, 12), rnd(2, 8)], ([u, w]) => u - w >= 2 && u !== 2 * w && u - w !== b && b !== w), W = 190, X = 110, H = 100, Y = 45;
const P = [[0, 0], [X, 0], [X, H - Y], [W, H - Y], [W, H], [0, H]], ce = [60, 70];
dit = `Figure en forme de L à six côtés, tous ses angles sont droits. Côté horizontal du haut : x. Côté horizontal de la marche : ${b}. Côté vertical de gauche : ${h}. Petit côté vertical de droite : ${g}. Le grand côté du bas et le côté vertical de la marche n'ont pas de longueur écrite.`;
F = polygone(P, { fond: C.bleu, f: 0.15 }) + T(X / 2, -8, 'x', { t: 15 }) + T(X + (W - X) / 2, H - Y - 8, b, { t: 15 }) + T(-14, H / 2 + 5, h, { t: 15 }) + T(W + 13, H - Y / 2 + 5, g, { t: 15 });
R = [2, 2 * (b + h)]; h1 = 'Deux côtés n\'ont pas de longueur écrite. Commence par les trouver.'; h2 = `Le grand côté du bas mesure $x + ${b}$. L'autre côté sans longueur mesure $${h} - ${g} = ${h - g}$.`;
sol = `Le côté du bas mesure $x + ${b}$. Le côté vertical de la marche mesure $${h} - ${g} = ${h - g}$.\n\nOn additionne les six côtés :\n$$\\begin{gathered} x + ${h - g} + ${b} + ${g} + x + ${b} + ${h} \\\\ = 2x + ${2 * (b + h)} \\end{gathered}$$`;
fautes = [{ a: repPoly([1, b + h + g]), m: 'Tu as additionné les longueurs écrites. Deux côtés n\'ont pas de longueur écrite : il faut les compter aussi.' }, { a: repPoly([2, 2 * b + h + g]), m: 'Il manque le côté vertical de la marche. Sa longueur se trouve avec les deux autres longueurs verticales.' }];
} else if (v === 2) {
const a = rnd(2, 4), b = rnd(3, 9), P = [[80, 0], [0, 100], [160, 100]]; cond = `un nombre plus grand que $${b}$`;
dit = `Triangle isocèle. Un des deux côtés égaux mesure ${a}x. La base mesure ${b}. Les deux côtés égaux portent le même codage.`;
F = polygone(P, { fond: C.bleu, f: 0.15 }) + code(P[0], P[1], 2) + code(P[0], P[2], 2) + cote(P[0], P[1], `${a}x`, [80, 60]) + T(80, 122, b, { t: 15 });
R = [2 * a, b]; h1 = 'Que signifient les petits traits dessinés sur deux des côtés ?'; h2 = `Les deux côtés codés ont la même longueur, $${a}x$.`;
sol = `Les deux côtés codés ont la même longueur, $${a}x$. On additionne les trois côtés :\n\n$${a}x + ${a}x + ${b} = ${2 * a}x + ${b}$.`;
fautes = [{ a: repPoly([a, b]), m: 'Tu as additionné les longueurs écrites. Regarde le codage : un triangle a trois côtés.' }];
} else {
const b = rnd(2, 9), l = pick([190, 170]);
dit = `Rectangle. Largeur : x. Longueur : x + ${b}.`;
F = rect(0, 0, l, 80, { fond: C.bleu, f: 0.15 }) + T(l / 2, -8, `x + ${b}`, { t: 15 }) + T(-14, 45, 'x', { t: 15 });
R = [4, 2 * b]; h1 = 'Le périmètre est la longueur du tour. Combien de côtés faut-il additionner ?'; h2 = `Il y a deux longueurs égales à $x + ${b}$ et deux largeurs égales à $x$.`;
sol = `On additionne les quatre côtés :\n$$\\begin{aligned} &(x + ${b}) + x + (x + ${b}) + x \\\\ &= 4x + ${2 * b} \\end{aligned}$$`;
fautes = [{ a: repPoly([2, b]), m: 'Tu as additionné une longueur et une largeur : c\'est la moitié du tour.' }, { a: repPoly([4, b]), m: `Le nombre $${b}$ fait partie de la longueur. Combien de fois cette longueur est-elle dans le tour ?` }, { a: `x^2+${b}x`, m: 'C\'est l\'aire du rectangle. On demande son périmètre.' }];
}
return exo(Object.assign({
title: 'Périmètre d\'une figure avec une lettre', skill: 'Produire une expression littérale à partir d\'une figure',
statement: `Les longueurs sont en centimètres, et $x$ désigne ${cond}.${fig(dit, F)}Quel est le périmètre de cette figure, en fonction de $x$ ? Donner une expression réduite.`,
answer: repPoly(R), hint1: h1, hint2: h2, solution: `${sol}\n\nLe périmètre, en centimètres, est $${poly(R)}$.`, fautes: fautes.concat(colle(R[0], R[1]))
}, DEV));
},
() => {
const a = rnd(3, 9), c = a * rnd(4, 9), [p, q] = prenoms(2);
const E = { '+': `$x + ${a} = ${c}$`, '-': `$x - ${a} = ${c}$`, '*': `$${a}x = ${c}$`, '/': `$\\dfrac{x}{${a}} = ${c}$` };
const M = { '+': `Ici, tu ajoutes $${a}$ à $x$ pour trouver $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?`, '-': `Ici, tu retires $${a}$ à $x$ pour trouver $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?`, '*': `Ici, tu prends $${a}$ fois $x$ pour trouver $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?`, '/': `Ici, tu partages $x$ en $${a}$ parts égales de $${c}$. Vérifie dans l'histoire : est-ce bien ce qui se passe ?` };
const op = pick(['+', '-', '*', '/']), [t, tr] = pick({
'+': [[`${p.nom} a $${c}$ images. C'est $${a}$ de plus que ${q.nom}, qui en a $x$.`, `${p.nom} a $${a}$ images de plus : si on ajoute $${a}$ à $x$, on trouve $${c}$.`], [`Un plant de tomate mesurait $x$ cm. Il a grandi de $${a}$ cm et mesure maintenant $${c}$ cm.`, `La hauteur a augmenté : si on ajoute $${a}$ à $x$, on trouve $${c}$.`]],
'-': [[`${p.nom} a $${c}$ images. C'est $${a}$ de moins que ${q.nom}, qui en a $x$.`, `${p.nom} a $${a}$ images de moins : si on retire $${a}$ à $x$, on trouve $${c}$.`], [`Un bus transporte $x$ personnes. À l'arrêt, $${a}$ personnes descendent et personne ne monte. Il en reste $${c}$.`, `Des personnes descendent : si on retire $${a}$ à $x$, on trouve $${c}$.`]],
'*': [[`${p.nom} a $${c}$ images. C'est $${a}$ fois plus que ${q.nom}, qui en a $x$.`, `${p.nom} en a $${a}$ fois plus : si on multiplie $x$ par $${a}$, on trouve $${c}$.`], [`$${a}$ entrées identiques à la piscine coûtent $${c}$ € en tout. Une entrée coûte $x$ €.`, `On paie $${a}$ fois le prix $x$ : si on multiplie $x$ par $${a}$, on trouve $${c}$.`]],
'/': [[`On range $x$ bonbons dans $${a}$ bocaux, le même nombre dans chacun. Il y a $${c}$ bonbons par bocal.`, `On partage les $x$ bonbons entre $${a}$ bocaux : si on divise $x$ par $${a}$, on trouve $${c}$.`], [`${p.nom} a $${c}$ images. C'est $${a}$ fois moins que ${q.nom}, qui en a $x$.`, `${p.nom} en a $${a}$ fois moins : si on divise $x$ par $${a}$, on trouve $${c}$.`]]
}[op]);
return qcm({
title: 'Choisir l\'équation d\'un problème', skill: 'Modéliser un problème par une équation', statement: `${t}\n\nQuelle équation traduit cette situation ?`,
bon: E[op], faux: Object.keys(E).filter((k) => k !== op).map((k) => [E[k], M[k]]),
hint1: 'Qui a la plus grande valeur : $x$, ou le nombre obtenu à la fin ?', hint2: 'Raconte la situation en partant de $x$ : que fait-on à $x$ pour arriver à l\'autre quantité ?',
solution: `${tr}\n\nL'équation est ${E[op]}. Attention : les mots « de plus » ou « de moins » ne suffisent pas, il faut savoir **qui** en a le plus.`.replace(/ Attention[\s\S]*$/, (m) => (/ de (plus|moins) que/.test(t) ? m : ''))
});
},
() => {
const v = rnd(1, 3), k = rnd(2, 6), a = rnd(2, 9, [k]); let l, R, pas, fautes;
if (v === 1) {
const b = cherche(() => rnd(1, 9), (x) => x !== a && x !== k * a && x !== k * a - a && x < k * a); R = [k, k * a - b];
l = [`mettre r à (réponse + ${a})`, `mettre r à (r * ${k})`, `mettre r à (r - ${b})`]; pas = [`x + ${a}`, `${k}(x + ${a}) = ${k}x + ${k * a}`, `${k}x + ${k * a} - ${b} = ${poly(R)}`];
fautes = [{ a: repPoly([k, a - b]), m: `La deuxième étape multiplie **toute** la valeur de r par $${k}$, donc aussi le nombre ajouté juste avant.` }, { a: repPoly([k, k * a]), m: 'Tu t\'es arrêté avant la dernière étape du script.' }, { a: repPoly([k, k * a + b]), m: 'Relis la dernière étape du script : ajoute-t-on, ou soustrait-on ?' }];
} else if (v === 2) {
const j = cherche(() => rnd(2, 5), (x) => x !== k && x + k !== k * x); R = [k * j, a * j];
l = [`mettre r à (réponse * ${k})`, `mettre r à (r + ${a})`, `mettre r à (r * ${j})`]; pas = [`${k}x`, `${k}x + ${a}`, `${j}(${k}x + ${a}) = ${poly(R)}`];
fautes = [{ a: repPoly([k * j, a]), m: `La dernière étape multiplie **toute** la valeur de r par $${j}$, donc aussi le nombre ajouté juste avant.` }, { a: repPoly([k, a * j]), m: `La dernière étape multiplie **toute** la valeur de r par $${j}$, donc aussi le terme en $x$.` }, { a: repPoly([k, a]), m: 'Tu t\'es arrêté avant la dernière étape du script.' }];
} else {
R = [k + 1, a]; l = [`mettre r à (réponse * ${k})`, 'mettre r à (r + réponse)', `mettre r à (r + ${a})`]; pas = [`${k}x`, `${k}x + x = ${k + 1}x`, `${k + 1}x + ${a}`];
fautes = [{ a: repPoly([k, a]), m: 'À la deuxième étape, on ajoute encore une fois la réponse tapée au départ.' }, { a: `${k}x^2+${a}`, m: 'La deuxième étape est une addition. Des $x$ que l\'on ajoute ne donnent pas un carré.' }];
}
return exo(Object.assign({
title: 'Du script à l\'expression', skill: 'Traduire un programme par une expression littérale',
statement: `Voici un script, comme dans Scratch. La variable s'appelle r, et le signe * veut dire « multiplié par ».${programme(['quand drapeau vert cliqué', 'demander Quel nombre ? et attendre', ...l, 'dire r'], 'scratch')}On tape un nombre $x$. Que dit le lutin à la fin, en fonction de $x$ ? Donner une expression développée et réduite.`,
answer: repPoly(R), hint1: 'Après chaque étape, écris la valeur de r avec la lettre $x$. N\'attends pas la fin pour écrire.', hint2: `Après les deux premières étapes de calcul, r vaut $${pas[1].split(' = ').pop()}$.`,
solution: `On suit la valeur de r, une étape après l'autre.\n\n${['Première', 'Deuxième', 'Troisième'].map((s, i) => `- ${s} étape : r vaut $${pas[i]}$.`).join('\n')}\n\nLe lutin dit $${poly(R)}$. On contrôle avec $x = 1$ : le script donne $${R[0] + R[1]}$, et $${R[0]} + ${R[1]} = ${R[0] + R[1]}$.`,
fautes: fautes.concat(colle(R[0], R[1]))
}, DEV));
}
],
4: [
() => {
const c = cherche(() => { const l = [rnd(1, 9), rnd(1, 9), rnd(1, 9), rnd(1, 9)], X = pick([[0], [1], [2], [3], [0, 1], [1, 2], [0, 3], [1, 3], [0, 2]]); return l.map((n, i) => (X.includes(i) ? 'x' : n)); }, (l) => new Set(l.filter((n) => n !== 'x')).size > 1 && l[1] !== l[3] && l[0] !== l[2]);
const P = [1, 3, 3, 1], add = (u, v) => [u[0] + v[0], u[1] + v[1]], base = c.map((n) => (n === 'x' ? [1, 0] : [0, n])), rangs = [base]; while (rangs[rangs.length - 1].length > 1) { const r = rangs[rangs.length - 1]; rangs.push(r.slice(1).map((v, i) => add(r[i], v))); }
const e = ([u, v]) => (u ? poly([u, v]) : String(v)), R = rangs[3][0], S = base.reduce(add), M = base.map(([u, v], i) => [u * P[i], v * P[i]]).reduce(add), mur = (plein, w) => fig(plein ? 'La pyramide de briques complétée.' : `Pyramide de dix briques. Rangée du bas, de gauche à droite : ${c.join(', ')}. Au-dessus, une rangée de trois briques vides, une rangée de deux briques vides, puis une brique au sommet, marquée d'un point d'interrogation.`,
rangs.map((r, k) => r.map((b, i) => rect(i * w + k * w / 2, -k * 34, w, 34, { fond: k ? (k === 3 ? C.orange : null) : C.bleu, f: 0.18 }) + (plein || !k || k === 3 ? T(i * w + (k + 1) * w / 2, -k * 34 + 22, !plein && k === 3 ? '?' : e(b), { t: 14 }) : '')).join('')).join(''));
if (M[0] !== R[0] || M[1] !== R[1]) throw new Error('5N5 : pyramide');
return exo(Object.assign({
title: 'Défi : la brique du sommet', skill: 'Réduire des expressions en plusieurs étapes',
statement: `Dans cette pyramide, chaque brique contient la **somme** des deux briques placées juste en dessous.${mur(false, 60)}Quelle expression faut-il écrire au sommet ? La donner sous forme réduite.`,
answer: repPoly(R), hint1: 'Remplis d\'abord la deuxième rangée, en réduisant chaque expression.', hint2: `Deuxième rangée, de gauche à droite : ${rangs[1].map((b) => `$${e(b)}$`).join(' ; ')}.`,
solution: `On remplit la pyramide rangée par rangée, en réduisant à chaque fois.${mur(true, 68)}L'expression du sommet est $${poly(R)}$.`,
fautes: [{ a: repPoly(S), m: 'Tu as additionné les quatre briques du bas, une fois chacune. Mais les briques du milieu servent plusieurs fois : remplis les rangées une par une.' }, { a: [repPoly(rangs[2][0]), repPoly(rangs[2][1])], m: 'C\'est une brique de la troisième rangée. Il reste une addition à faire.' }, colle(R[0], R[1])]
}, DEV));
},
() => {
const v = rnd(1, 3), k = rnd(3, 9), a = rnd(2, 9, [k]), b = k * a, p = prenom(); let E, but, sol, h2, bon, fautes;
if (v === 1) {
bon = b; E = [`Lui ajouter $${a}$.`, `Multiplier le résultat par $${k}$.`, 'Soustraire **le nombre caché**.']; but = `à $${k}$ fois le nombre choisi`; h2 = `Avant la dernière étape, on a $${k}(x + ${a})$. Développe cette expression.`;
sol = `On note $x$ le nombre choisi. Avant la dernière étape, on a $${k}(x + ${a}) = ${k}x + ${b}$.\n\nPour obtenir $${k}x$, il faut soustraire $${b}$.`;
fautes = [{ a: String(a), m: `Tu veux annuler le nombre ajouté au début. Mais il a été multiplié par $${k}$ ensuite.` }, { a: String(a + k), m: 'As-tu additionné les deux nombres du programme ? Écris les étapes avec $x$, puis développe.' }];
} else if (v === 2) {
bon = a; E = [`Le multiplier par $${k}$.`, `Ajouter $${b}$ au résultat.`, `Diviser le résultat par $${k}$.`, 'Soustraire **le nombre caché**.']; but = 'au nombre choisi au départ'; h2 = `Avant la division, on a $${k}x + ${b}$. Factorise cette expression.`;
sol = `On note $x$ le nombre choisi. Avant la division, on a $${k}x + ${b} = ${k}(x + ${a})$.\n\nOn divise par $${k}$ : il reste $x + ${a}$. Pour obtenir $x$, il faut soustraire $${a}$.`;
fautes = [{ a: String(b), m: `Tu veux annuler le nombre ajouté. Mais il a été divisé par $${k}$ ensuite.` }, { a: String(b - k), m: `Quand on divise une somme par $${k}$, on divise chacun de ses termes : on ne soustrait pas $${k}$.` }];
} else {
bon = a; E = ['Lui ajouter **le nombre caché**.', `Multiplier le résultat par $${k}$.`, `Soustraire $${b}$.`]; but = `à $${k}$ fois le nombre choisi`; h2 = `Avant de soustraire, il faut avoir $${k}x + ${b}$. Factorise cette expression.`;
sol = `On note $x$ le nombre choisi. À la fin, on veut $${k}x$. Avant de soustraire $${b}$, il faut donc avoir $${k}x + ${b}$.\n\nOr $${k}x + ${b} = ${k}(x + ${a})$ : le nombre ajouté au début est $${a}$.`;
fautes = [{ a: String(b), m: `Avec ce nombre, on aurait $${k}$ fois trop : tout ce qu'on ajoute au début est ensuite multiplié par $${k}$.` }, { a: String(b - k), m: `Pour défaire une multiplication par $${k}$, on ne soustrait pas $${k}$.` }];
}
return exo({
title: 'Défi : compléter un tour de magie', skill: 'Démontrer avec le calcul littéral',
statement: `${p.nom} invente un tour de magie. Un nombre du programme est caché.\n\n- Choisir un nombre.\n${E.map((l) => `- ${l}`).join('\n')}\n\n${p.nom} veut que le résultat soit **toujours** égal ${but}. Quel est le nombre caché ?`, answer: String(bon),
hint1: 'Note $x$ le nombre choisi et écris le programme étape par étape.', hint2: h2, solution: `${sol}\n\nLe tour marche alors pour tous les nombres, car le calcul est fait avec une lettre.`, fautes
});
},
() => {
const a = rnd(2, 7), b = rnd(2, 9), k = rnd(2, 6), c = rnd(1, 9, [b]), cas = pick(['T', 'C', 'J']);
const [e, sol] = pick({
T: [[`${k}(x + ${b}) = ${k}x + ${k * b}`, `On développe le membre de gauche : $${k}(x + ${b}) = ${k}x + ${k * b}$. C'est le membre de droite.`], [`${a}x + x = ${a + 1}x`, `Comme $x = 1 \\times x$, on a $${a}x + x = ${a + 1}x$. C'est le membre de droite.`], [`${k}(x + ${b}) - ${k * b} = ${k}x`, `On développe : $${k}x + ${k * b} - ${k * b} = ${k}x$. C'est le membre de droite.`], [`${a}x + ${b} + x = ${b} + ${a + 1}x`, `On réduit le membre de gauche : $${a + 1}x + ${b}$. Dans une somme, l'ordre des termes ne compte pas : c'est le membre de droite.`]],
C: [[`x^2 = ${k}x`, `Pour $x = ${k}$, on a $${k}^2 = ${k * k}$ et $${k} \\times ${k} = ${k * k}$ : elle est vraie. Pour $x = 1$, on a $1^2 = 1$ et $${k} \\times 1 = ${k}$ : elle est fausse.`], [`${a}x + ${b} = ${a + b}x`, `Pour $x = 1$, les deux membres valent $${a + b}$ : elle est vraie. Pour $x = 0$, ils valent $${b}$ et $0$ : elle est fausse.`], [`${a}x = ${a + k}x`, `Pour $x = 0$, les deux membres valent $0$ : elle est vraie. Pour $x = 1$, ils valent $${a}$ et $${a + k}$ : elle est fausse.`], [`x + ${b} = ${b + a}`, `Pour $x = ${a}$, on a $${a} + ${b} = ${b + a}$ : elle est vraie. Pour $x = 0$, le membre de gauche vaut $${b}$ : elle est fausse.`]],
J: [[`x + ${b} = x + ${c}`, `Si on ajoute $${b}$ ou $${c}$ au **même** nombre, on n'obtient jamais le même résultat.`], [`${k}(x + ${b}) = ${k}x + ${b}`, `On développe le membre de gauche : $${k}x + ${k * b}$. À $${k}x$, on ajoute $${k * b}$ d'un côté et $${b}$ de l'autre : les résultats sont toujours différents.`], [`${a}x + ${b} = ${a}x + ${c}`, `Au même nombre $${a}x$, on ajoute $${b}$ d'un côté et $${c}$ de l'autre : les résultats sont toujours différents.`], [`${a}x + x + ${b} = ${a + 1}x`, `On réduit le membre de gauche : $${a + 1}x + ${b}$. Il dépasse toujours le membre de droite de $${b}$.`]]
}[cas]);
const O = { T: ['Oui, pour tous les nombres', 'Essaie un grand nombre, par exemple $x = 10$. Un seul désaccord suffit pour dire que ce n\'est pas vrai pour tous.'], C: ['Seulement pour certains nombres', 'Ces deux membres sont-ils vraiment égaux pour un nombre et différents pour un autre ? Réduis chaque membre, puis compare.'], J: ['Non, pour aucun nombre', 'Quelques essais ratés ne prouvent rien. Essaie d\'autres nombres simples, sans oublier $0$ et $1$.'] };
return qcm({
title: 'Toujours, parfois ou jamais vraie ?', skill: 'Prouver ou réfuter une égalité', statement: `On remplace $x$ par un nombre dans cette égalité :\n$$${e}$$\nCette égalité est-elle vraie ?`,
bon: O[cas][0], faux: Object.keys(O).filter((x) => x !== cas).map((x) => O[x]), hint1: 'Essaie quelques nombres simples. Puis développe ou réduis chaque membre, quand c\'est possible.', hint2: 'Des essais peuvent réfuter une phrase, mais pas la démontrer. Compare les formes réduites des deux membres.',
solution: `${sol}\n\n${{ T: 'L\'égalité est vraie pour tous les nombres : le calcul littéral le démontre.', C: 'L\'égalité est vraie seulement pour certains nombres.', J: 'L\'égalité n\'est vraie pour aucun nombre.' }[cas]}`
});
},
() => {
const v = rnd(0, 1), k = rnd(1, v ? 5 : 3), N = rnd(9, 20), f = v ? (n) => n * n + k : (n) => n * (n + k), u = [1, 2, 3].map(f), s = 13; let x0 = 0, body = '';
[1, 2, 3].forEach((n) => {
const l = v ? n + 0.5 + k : n + k;
for (let i = 0; i < n; i++) for (let j = 0; j < (v ? n : n + k); j++) body += rect(x0 + j * s, -(i + 1) * s, s, s, { fond: j < n ? C.bleu : C.orange, f: 0.3, w: 1 });
if (v) for (let j = 0; j < k; j++) body += rect(x0 + (n + 0.5 + j) * s, -s, s, s, { fond: C.orange, f: 0.3, w: 1 });
body += T(x0 + Math.max(l * s, 40) / 2, 18, `étape ${n}`, { t: 13 }); x0 += Math.max(l * s, 40) + 16;
});
const dit = v ? `À l'étape $n$, il y a $n$ lignes de $n$ carrés bleus et $${k}$ ${k > 1 ? 'carrés orange' : 'carré orange'} : $n^2 + ${k}$ carrés.` : `À l'étape $n$, il y a $n$ lignes de $n + ${k}$ carrés : $n(n + ${k})$ carrés.`;
return exo({
title: 'Défi : un motif qui grandit de plus en plus vite', skill: 'Repérer la structure d\'un motif et la traduire par une formule',
statement: `Voici les trois premières étapes d'un motif.${fig(`Motif évolutif fait de carrés. ${[1, 2, 3].map((n) => (v ? `Étape ${n} : ${n} ${n > 1 ? 'lignes' : 'ligne'} de ${n} ${n > 1 ? 'carrés bleus' : 'carré bleu'}, et ${k} ${k > 1 ? 'carrés orange' : 'carré orange'} à côté` : `Étape ${n} : ${n} ${n > 1 ? 'lignes' : 'ligne'} de ${n + k} carrés, dont ${k} orange`)).join('. ')}.`, body)}Le motif continue de la même façon. Combien de carrés faut-il en tout à l'étape $${N}$ ?`,
answer: String(f(N)), hint1: 'Le nombre de carrés ajoutés change à chaque étape. Regarde plutôt la forme : combien de lignes, et combien de carrés par ligne ?', hint2: v ? 'À l\'étape $3$, il y a $3$ lignes de $3$ carrés bleus. Et les carrés orange ?' : `À l'étape $3$, il y a $3$ lignes de $${3 + k}$ carrés.`,
solution: `On ne peut pas ajouter toujours le même nombre : on passe de $${u[0]}$ à $${u[1]}$, puis à $${u[2]}$. On décrit la forme.\n\n${dit}\n\nÀ l'étape $${N}$ : $${v ? `${N}^2 + ${k} = ${N * N} + ${k}` : `${N} \\times ${N + k}`} = ${f(N)}$.`,
fautes: [{ a: String(u[2] + (N - 3) * (u[2] - u[1])), m: `De l'étape $2$ à l'étape $3$, on ajoute $${u[2] - u[1]}$ carrés. Mais de l'étape $1$ à l'étape $2$, on en ajoute $${u[1] - u[0]}$ : ce nombre change.` }, { a: String(N * N), m: 'Tu as compté les carrés bleus. Il y a aussi des carrés orange.' }, { a: String(u[0] * N), m: `Tu as multiplié l'étape $1$ par le numéro de l'étape. Essaie avec l'étape $${2 * u[0] === u[1] ? 3 : 2}$ : cela ne donne pas le bon nombre.` }, { a: String(2 * N + k), m: 'Pour compter des carrés rangés en lignes, on multiplie le nombre de lignes par le nombre de carrés d\'une ligne.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N5"] = "0fbc98";
