// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N1(tier = 1, mastery = 0) {
return this._h5_run('5N1', tier, mastery);
},
_h5_spec5N1({ M, m, OP }) {
return [
[/Vocabulaire fondamental/, () => { const w = (m(/\b(somme|différence|produit|quotient)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Le mot « ${w} » indique que l'on ${OP[w]} les deux nombres : écris ce calcul, puis effectue-le.` : null; }],
[/Nommer les termes/, () => { const w = (m(/\b(somme|différence|produit|quotient|division)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Il s'agit d'une ${w} : cherche le nom donné aux nombres que l'on ${OP[w]}.` : null; }],
[/Nature d'un calcul/, () => M[0] ? `Dans $${M[0]}$, repère ce qui est prioritaire, puis demande-toi quelle opération reste à faire tout à la fin.` : null],
[/Placer des parenthèses/, () => { const n = m(/donne \*\*(-?\d+)\*\*/)[1]; return M[0] && n ? `Ici, calcule d'abord $${M[0]}$ sans parenthèses : obtiens-tu $${n}$ ? Sinon, essaie d'entourer une addition ou une soustraction : quelle opération se fait alors en premier ?` : null; }]
];
},
_h5_old5N1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['add_mult', 'mult_add', 'sub_mult', 'mult_sub', 'add_div', 'sub_div', 'nom_calcul', 'vocabulaire_operation']);
if (subType === 'add_mult') {
const a = this.randInt(2, 25);
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const ans = a + b * c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité de la multiplication : $a + b \\times c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} + ${b} \\times ${c}$$`,
type: "exact",
answer: String(ans),
hint1: "La multiplication est prioritaire sur l'addition : calcule d'abord le produit.",
solution: `$$A = ${a} + (${b} \\times ${c}) = ${a} + ${b * c} = ${ans}$$`
};
} else if (subType === 'mult_add') {
const a = this.randInt(2, 12);
const b = this.randInt(2, 12);
const c = this.randInt(2, 35);
const ans = a * b + c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité opératoire : $a \\times b + c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} \\times ${b} + ${c}$$`,
type: "exact",
answer: String(ans),
hint1: "Effectue d'abord la multiplication, puis ajoute le terme final.",
solution: `$$A = (${a} \\times ${b}) + ${c} = ${a * b} + ${c} = ${ans}$$`
};
} else if (subType === 'sub_mult') {
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const a = b * c + this.randInt(3, 30);
const ans = a - b * c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité opératoire : $a - b \\times c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} - ${b} \\times ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord le produit $${b} \\times ${c} = ${b * c}$, puis soustrais-le de $${a}$.`,
solution: `$$A = ${a} - (${b} \\times ${c}) = ${a} - ${b * c} = ${ans}$$`
};
} else if (subType === 'mult_sub') {
const a = this.randInt(3, 12);
const b = this.randInt(3, 12);
const c = this.randInt(2, a * b - 3);
const ans = a * b - c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité opératoire : $a \\times b - c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} \\times ${b} - ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue d'abord la multiplication $${a} \\times ${b}$, puis soustrais $${c}$.`,
solution: `$$A = (${a} \\times ${b}) - ${c} = ${a * b} - ${c} = ${ans}$$`
};
} else if (subType === 'add_div') {
const c = this.randInt(2, 9);
const q = this.randInt(2, 15);
const b = c * q;
const a = this.randInt(2, 35);
const ans = a + q;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité de la division : $a + b \\div c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} + ${b} \\div ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `La division est prioritaire sur l'addition : effectue d'abord $${b} \\div ${c}$.`,
solution: `$$A = ${a} + (${b} \\div ${c}) = ${a} + ${q} = ${ans}$$`
};
} else if (subType === 'sub_div') {
const c = this.randInt(2, 9);
const q = this.randInt(2, 15);
const b = c * q;
const a = q + this.randInt(3, 30);
const ans = a - q;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité de la division : $a - b \\div c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} - ${b} \\div ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `La division est prioritaire : calcule $${b} \\div ${c} = ${q}$, puis effectue la soustraction.`,
solution: `$$A = ${a} - (${b} \\div ${c}) = ${a} - ${q} = ${ans}$$`
};
} else if (subType === 'nom_calcul') {
const u = this.randInt(12, 96);
const div = this.randInt(2, 9);
const m1 = this.randInt(2, 9);
const m2 = this.randInt(2, 9);
const a = this.randInt(8, 75);
const b = this.randInt(2, 12);
const c = this.randInt(2, 9);
const d = this.randInt(2, 9);
const variants = [
{ expr: `${u} - ${div * this.randInt(2, 10)} \\div ${div}`, ans: "Une différence", lastOp: "la soustraction", reason: "la division est prioritaire, la soustraction est faite en dernier" },
{ expr: `${a} + ${m1} \\times ${m2}`, ans: "Une somme", lastOp: "l'addition", reason: "la multiplication est prioritaire, l'addition est faite en dernier" },
{ expr: `(${a} - ${b}) \\times ${c}`, ans: "Un produit", lastOp: "la multiplication", reason: "la parenthèse est prioritaire, la multiplication est faite en dernier" },
{ expr: `(${c * d} + ${u}) \\div ${c}`, ans: "Un quotient", lastOp: "la division", reason: "la parenthèse est prioritaire, la division est faite en dernier" }
];
const v = this.randChoice(variants);
const opts = ["Une somme", "Une différence", "Un produit", "Un quotient"];
return {
chapterId: '5N1',
tier: 1,
title: "Nature d'un calcul (règle du cours)",
statement: `On considère l'expression suivante :\n$$E = ${v.expr}$$\n**Quelle est la nature de cette expression numérique ?**\n*(Règle du cours : on nomme toujours un calcul par l'opération effectuée en dernier)*`,
type: "mcq",
options: opts,
answer: v.ans,
correctIndex: opts.indexOf(v.ans),
hint1: "Détermine quelle opération est effectuée en dernier en respectant les priorités opératoires.",
solution: `En respectant les priorités, ${v.reason}.\nComme la dernière opération effectuée est ${v.lastOp}, l'expression est donc **${v.ans.toLowerCase()}**.`
};
} else {
const vocab = [
{ op: "une addition", res: "Une somme" },
{ op: "une soustraction", res: "Une différence" },
{ op: "une multiplication", res: "Un produit" },
{ op: "une division", res: "Un quotient" }
];
const v = this.randChoice(vocab);
const opts = ["Une somme", "Une différence", "Un produit", "Un quotient"];
const md = this.randInt(0, 3);
if (md > 0) {
const ops = [['La somme', '+', (a, b) => a + b], ['La différence', '-', (a, b) => a - b], ['Le produit', '\\times', (a, b) => a * b], ['Le quotient', '\\div', (a, b) => a / b]];
let st, ans, dis, sol, title = "Vocabulaire fondamental des 4 opérations";
if (md === 1) {
const i = this.randInt(0, 3), b = this.randInt(2, 9), a = i === 3 ? b * this.randInt(2, 12) : (i === 1 ? b + this.randInt(2, 40) : this.randInt(2, 15));
const val = ops[i][2](a, b);
const all = ops.map(o => o[2](a, b));
st = `${ops[i][0]} de $${a}$ et de $${b}$ est égal${i === 0 || i === 1 ? 'e' : ''} à :`;
ans = String(val); dis = [...new Set(all.filter(x => x !== val && Number.isInteger(x) && x > 0).map(String))];
for (let c = 1; dis.length < 3; c++) if (!dis.includes(String(val + c))) dis.push(String(val + c));
dis = dis.slice(0, 3);
sol = `${ops[i][0]} de $${a}$ et de $${b}$ est le résultat de $${a} ${ops[i][1]} ${b} = ${val}$.`;
} else if (md === 2) {
const i = this.randInt(0, 3), names = ['une addition', 'une soustraction', 'une multiplication', 'une division'];
st = `${ops[i][0]} est le résultat de quelle opération ?`;
ans = names[i].charAt(0).toUpperCase() + names[i].slice(1); dis = names.filter((x, j) => j !== i).map(x => x.charAt(0).toUpperCase() + x.slice(1));
sol = `${ops[i][0]} est le résultat d'${names[i]}.`;
} else {
const a = this.randInt(12, 99), b = this.randInt(2, 9), w = this.randChoice(['div', 'fac', 'som']);
title = "Nommer les termes d'une opération";
if (w === 'div') {
const p = this.randInt(0, 1);
st = `Dans la division $${a * b} \\div ${b}$, comment s'appelle le nombre $${p ? b : a * b}$ ?`;
ans = p ? 'Le diviseur' : 'Le dividende'; dis = [p ? 'Le dividende' : 'Le diviseur', 'Le quotient', 'Le reste'];
sol = `Dans $${a * b} \\div ${b} = ${a}$ : $${a * b}$ est le **dividende**, $${b}$ est le **diviseur** et $${a}$ est le **quotient**.`;
} else if (w === 'fac') {
st = `Dans le produit $${a} \\times ${b}$, comment s'appellent les nombres $${a}$ et $${b}$ ?`;
ans = 'Les facteurs'; dis = ['Les termes', 'Les dividendes', 'Les quotients'];
sol = `Les nombres que l'on multiplie s'appellent les **facteurs** du produit (les termes sont les nombres que l'on additionne ou que l'on soustrait).`;
} else {
st = `Dans la somme $${a} + ${b}$, comment s'appellent les nombres $${a}$ et $${b}$ ?`;
ans = 'Les termes'; dis = ['Les facteurs', 'Les dividendes', 'Les quotients'];
sol = `Les nombres que l'on additionne s'appellent les **termes** de la somme (les facteurs sont les nombres que l'on multiplie).`;
}
}
const o2 = this.shuffle([ans, ...dis]);
return { chapterId: '5N1', tier: 1, title, statement: st, type: "mcq", options: o2, answer: ans, correctIndex: o2.indexOf(ans),
hint1: md === 3 ? "Repère d'abord l'opération : le nom des nombres dépend de l'opération effectuée." : "Chaque opération a un mot pour son résultat. Cherche d'abord les mots dont tu es sûr.",
solution: `${sol}\n**Conclusion** : ${ans}.` };
}
return {
chapterId: '5N1',
tier: 1,
title: "Vocabulaire fondamental des 4 opérations",
statement: `Comment s'appelle le résultat d'**${v.op}** ?`,
type: "mcq",
options: opts,
answer: v.res,
correctIndex: opts.indexOf(v.res),
hint1: "Chaque opération a un mot pour son résultat. Cherche d'abord les trois mots dont tu es sûr.",
solution: `Le résultat d'${v.op} s'appelle **${v.res.toLowerCase()}**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['par_mult', 'mult_par', 'par_sub', 'par_div', 'distrib']);
if (subType === 'par_mult') {
const a = this.randInt(2, 15);
const b = this.randInt(2, 15);
const c = this.randInt(2, 9);
const ans = (a + b) * c;
return {
chapterId: '5N1',
tier: 2,
title: "Parenthèses prioritaires : $(a + b) \\times c$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = (${a} + ${b}) \\times ${c}$$`,
type: "exact",
answer: String(ans),
hint1: "Les calculs entre parenthèses sont prioritaires sur toutes les autres opérations.",
solution: `$$B = (${a + b}) \\times ${c} = ${ans}$$`
};
} else if (subType === 'mult_par') {
const a = this.randInt(2, 9);
const b = this.randInt(8, 25);
const c = this.randInt(2, b - 2);
const ans = a * (b - c);
return {
chapterId: '5N1',
tier: 2,
title: "Parenthèses prioritaires : $a \\times (b - c)$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = ${a} \\times (${b} - ${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord la soustraction entre parenthèses : $${b} - ${c} = ${b - c}$.`,
solution: `$$B = ${a} \\times (${b} - ${c}) = ${a} \\times ${b - c} = ${ans}$$`
};
} else if (subType === 'par_sub') {
const a = this.randInt(25, 95);
const b = this.randInt(2, 12);
const c = this.randInt(2, 9);
if (a - b * c < 1) return this._h5_old5N1(t);
const ans = a - (b * c);
return {
chapterId: '5N1',
tier: 2,
title: "Priorité des parenthèses : $a - (b \\times c)$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = ${a} - (${b} \\times ${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue le calcul entre parenthèses en premier : $${b} \\times ${c} = ${b * c}$.`,
solution: `$$B = ${a} - ${b * c} = ${ans}$$`
};
} else if (subType === 'par_div') {
const c = this.randInt(2, 9);
const q = this.randInt(3, 15);
const total = c * q;
const a = this.randInt(2, total - 2);
const b = total - a;
return {
chapterId: '5N1',
tier: 2,
title: "Parenthèses et division : $(a + b) \\div c$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = (${a} + ${b}) \\div ${c}$$`,
type: "exact",
answer: String(q),
hint1: `Calcule la somme entre parenthèses en premier : $${a} + ${b} = ${total}$.`,
solution: `$$B = (${total}) \\div ${c} = ${q}$$`
};
} else {
const k = this.randInt(2, 15);
const a = this.randInt(11, 99);
const b = (a < 45 ? this.randChoice([50, 100]) : this.randChoice([100, 200])) - a;
const ans = k * (a + b);
return {
chapterId: '5N1',
tier: 2,
title: "Distributivité et calcul astucieux",
statement: `Calculer astucieusement en factorisant par $${k}$ :\n$$B = ${k} \\times ${a} + ${k} \\times ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Formule de factorisation : $k \\times a + k \\times b = k \\times (a + b) = ${k} \\times (${a} + ${b})$.`,
solution: `$$B = ${k} \\times (${a} + ${b}) = ${k} \\times ${a + b} = ${ans}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['prod_prod', 'prod_par_par', 'chain_4', 'bracket_simple']);
if (subType === 'prod_prod') {
const a = this.randInt(2, 12);
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const d = this.randInt(2, 12);
const isPlus = Math.random() < 0.5;
if (!isPlus && a * b - c * d < 1) return this._h5_old5N1(t);
const ans = isPlus ? (a * b + c * d) : (a * b - c * d);
return {
chapterId: '5N1',
tier: 3,
title: `Somme/différence de deux produits : $a \\times b ${isPlus ? '+' : '-'} c \\times d$`,
statement: `Calculer la valeur exacte de l'expression :\n$$C = ${a} \\times ${b} ${isPlus ? '+' : '-'} ${c} \\times ${d}$$`,
type: "exact",
answer: String(ans),
hint1: `Les multiplications sont prioritaires : calcule $${a} \\times ${b} = ${a * b}$ et $${c} \\times ${d} = ${c * d}$.`,
solution: `$$C = ${a} \\times ${b} ${isPlus ? '+' : '-'} ${c} \\times ${d} = ${a * b} ${isPlus ? '+' : '-'} ${c * d} = ${ans}$$`
};
} else if (subType === 'prod_par_par') {
const a = this.randInt(12, 35);
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const d = this.randInt(2, 12);
const ans = (a - b) * (c + d);
return {
chapterId: '5N1',
tier: 3,
title: "Produit de deux parenthèses : $(a - b) \\times (c + d)$",
statement: `Calculer la valeur de l'expression :\n$$C = (${a} - ${b}) \\times (${c} + ${d})$$`,
type: "exact",
answer: String(ans),
hint1: "Calcule séparément l'intérieur de chaque parenthèse avant de multiplier les deux résultats.",
solution: `$$C = (${a} - ${b}) \\times (${c} + ${d}) = ${a - b} \\times ${c + d} = ${ans}$$`
};
} else if (subType === 'chain_4') {
const a = this.randInt(30, 95);
const b = this.randInt(2, 9);
const c = this.randInt(2, 9);
const d = this.randInt(2, 20);
if (a - b * c < 1) return this._h5_old5N1(t);
const ans = a - b * c + d;
return {
chapterId: '5N1',
tier: 3,
title: "Enchaînement d'opérations : $a - b \\times c + d$",
statement: `Calculer la valeur de l'expression numérique :\n$$C = ${a} - ${b} \\times ${c} + ${d}$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue d'abord la multiplication $${b} \\times ${c} = ${b * c}$, puis les additions/soustractions de gauche à droite.`,
solution: `1. Multiplication prioritaire : $${b} \\times ${c} = ${b * c}$.\n2. De gauche à droite :\n$$C = ${a} - ${b * c} + ${d} = ${a - b * c} + ${d} = ${ans}$$`
};
} else {
const c = this.randInt(2, 9);
const d = this.randInt(2, 9);
const b = c + d + this.randInt(2, 12);
const a = this.randInt(2, 9);
const ans = a * (b - (c + d));
return {
chapterId: '5N1',
tier: 3,
title: "Parenthèses et crochets imbriqués",
statement: `Calculer la valeur de l'expression :\n$$C = ${a} \\times [${b} - (${c} + ${d})]$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue d'abord la parenthèse intérieure $(${c} + ${d}) = ${c + d}$, puis le crochet $${b} - ${c + d}$.`,
solution: `$$C = ${a} \\times [${b} - (${c} + ${d})] = ${a} \\times [${b} - ${c + d}] = ${a} \\times ${b - (c + d)} = ${ans}$$`
};
}
} else {
const d = this.randInt(2, 8);
const q = this.randInt(5, 18);
const innerMul = this.randInt(3, 9);
const innerSub = this.randInt(2, 12);
const inner = innerMul * this.randInt(2, 6) - innerSub;
const bracketStart = inner + d * this.randInt(2, 10);
const left = (bracketStart - inner) / d;
const m = this.randInt(2, 8);
const p = this.randInt(3, 10);
const r = this.randInt(2, p - 1);
const right = p - r;
const add = this.randInt(8, 60);
const bracketValue = bracketStart - inner;
const rightProduct = m * right;
const subtotal = left + rightProduct;
const ans = left + m * right + add;
const cfg = {
expr: `[${bracketStart} - (${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub})] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}`,
step1: `${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub} = ${inner}`,
step2: `${bracketStart} - ${inner} = ${bracketStart - inner}`,
step3: `${bracketStart - inner} \\div ${d} = ${left}`,
step4: `${p} - ${r} = ${right}`,
step5: `${left} + ${m} \\times ${right} + ${add} = ${ans}`,
ans
};
return {
chapterId: '5N1',
tier: 4,
title: "Défi : Expression complexe avec crochets et parenthèses imbriquées",
statement: `Calculer la valeur exacte de l'expression :\n$$E = ${cfg.expr}$$`,
type: "exact",
answer: String(cfg.ans),
hint1: "Règle des priorités imbriquées : on commence par les parenthèses les plus intérieures, puis les crochets, puis les multiplications/divisions, et enfin les additions/soustractions.",
solution: `1. Calcule la parenthèse intérieure : $${cfg.step1}$.\n2. Effectue la soustraction dans le crochet : $${cfg.step2}$.\n3. Effectue la division : $${cfg.step3}$.\n4. Calcule la seconde parenthèse : $${cfg.step4}$.\n5. Termine les opérations en conservant toute l'expression à chaque étape :\n$$E = [${bracketStart} - (${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub})] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = [${bracketStart} - ${inner}] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${bracketValue} \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${left} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${left} + ${m} \\times ${right} + ${add}$$\n$$E = ${left} + ${rightProduct} + ${add}$$\n$$E = ${subtotal} + ${add} = ${cfg.ans}$$`
};
}
},
_h5_cfg5N1() {
const PRIO = "**Priorités opératoires** : on effectue d'abord les calculs entre parenthèses (les plus intérieures d'abord), puis les multiplications et divisions de gauche à droite, enfin les additions et soustractions de gauche à droite.";
return {
old: [4, 3, 2, 1],
h2: [
[/Nature d'un calcul/, "On nomme une expression d'après la **dernière opération effectuée** : somme (+), différence (−), produit (×), quotient (÷)."],
[/Nommer les termes/, "Les nombres d'une somme ou d'une différence sont des **termes**, ceux d'un produit des **facteurs** ; dans une division, on divise le **dividende** par le **diviseur** pour obtenir le **quotient**."],
[/Vocabulaire/, "Le résultat d'une addition est une somme, d'une soustraction une différence, d'une multiplication un produit, d'une division un quotient."],
[/Distributivité/, "**Distributivité** : $k \\times a + k \\times b = k \\times (a + b)$ ; on regroupe pour obtenir un calcul plus simple."],
[/crochets|Crochets/, "Avec des parenthèses et des crochets, on commence par les parenthèses **les plus intérieures**, puis les crochets ; ensuite × et ÷, enfin + et −."]
],
h2def: [PRIO, PRIO, PRIO, PRIO],
h1: [
[/deux produits/, "Calcule chacun des deux produits séparément, puis effectue l'opération qui les relie."],
[/Enchaînement d'opérations/, "Effectue d'abord la multiplication, puis les additions et soustractions de gauche à droite."],
[/crochets/, "Commence par la parenthèse la plus intérieure, puis termine le calcul du crochet avant de multiplier."],
[/Parenthèses et division/, "Calcule d'abord la somme entre parenthèses, puis divise le résultat."],
[/Priorité des parenthèses/, "Commence par le produit écrit entre parenthèses, puis effectue la soustraction."],
[/Produit de deux parenthèses/, "Calcule séparément le contenu de chaque parenthèse, puis multiplie les deux résultats."],
[/a \\times \(b - c\)|\(a \+ b\) \\times c/, "Calcule d'abord l'intérieur de la parenthèse, puis multiplie le résultat."],
[/a - b \\times c|a \\times b - c|a \\times b \+ c|a \+ b \\times c/, "Repère l'opération prioritaire (la multiplication), calcule-la, puis termine par l'addition ou la soustraction."],
[/division/, "Repère la division : elle est prioritaire sur l'addition et la soustraction. Effectue-la en premier."]
],
f: {
1: ['decimaux', 'erreur', 'div_dec'],
2: ['traduire_qcm', 'trait_fraction', 'erreur2', 'div_dec'],
3: ['probleme', 'trait_fraction', 'traduire_calc', 'missing', 'div_dec'],
4: ['probleme4', 'parenth_place', 'missing4', 'traduire_calc', 'div_dec']
}
};
},
_h5_gen5N1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const PRIO = "**Priorités opératoires** : d'abord les calculs entre parenthèses, ensuite les multiplications et divisions de gauche à droite, enfin les additions et soustractions de gauche à droite.";
if (fam === 'decimaux') {
const a = R(2, 30), b = R(11, 49) / 10, c = R(2, 9), op = this.randChoice(['+', '-']);
const p = +(b * c).toFixed(2);
const A = op === '+' ? a : Math.ceil(p) + R(1, 20), res = op === '+' ? +(A + p).toFixed(2) : +(A - p).toFixed(2);
return this._h5_q({
title: 'Priorités avec des nombres décimaux',
statement: `Calculer :\n$$A = ${N(A)} ${op} ${N(b)} \\times ${c}$$`,
answer: this._h5_a(res),
hint1: `Repère l'opération prioritaire : ce n'est pas ${op === '+' ? "l'addition" : 'la soustraction'}.`,
hint2: PRIO,
solution: `**Étape 1** : la multiplication est prioritaire : $${N(b)} \\times ${c} = ${N(p)}$.\n**Étape 2** : $A = ${N(A)} ${op} ${N(p)} = ${N(res)}$.\n**Conclusion** : $A = ${N(res)}$.`,
_v: { k: '5N1.lin', a: A, op, b, c }
});
}
if (fam === 'div_dec') {
const H1 = "Multiplie le dividende et le diviseur par un même nombre (10 ou 100) pour que le diviseur devienne entier : le quotient ne change pas.";
const H2 = (b, m, d) => `Ici, le diviseur $${N(b)}$ a ${m === 10 ? 'un chiffre' : 'deux chiffres'} après la virgule : on multiplie les deux nombres par $${m}$, et le diviseur devient $${d}$.`;
const STEP = (b, m) => `**Étape 1** : le diviseur $${N(b)}$ a ${m === 10 ? 'un chiffre' : 'deux chiffres'} après la virgule : on multiplie le dividende et le diviseur par $${m}$, ce qui ne change pas le quotient.`;
if (t === 2 && Math.random() < 0.5) {
const d = this.randChoice([4, 5, 6, 8, 12, 15, 25, 35, 45, 75]), q = R(2, 13), D = q * d;
const m = 100, a = D / m, b = d / m;
const opt = (x, y) => `$${N(x)} \\div ${N(y)}$`;
const correct = opt(D, d);
return this._h5_mcq({
title: 'Rendre le diviseur entier',
statement: `On veut calculer $${N(a)} \\div ${N(b)}$ en se ramenant à un diviseur entier.\n**Quelle division a le même quotient ?**`,
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Conclusion** : la bonne réponse est $${N(D)} \\div ${N(d)}$ (les deux nombres ont été multipliés par $${m}$).`,
_v: { k: '5N1.divdecq', D, d }
}, correct, [opt(D, b), opt(a, d), opt(D, d * 10)]);
}
if (t === 4) {
const d = this.randChoice([2, 4, 5, 8, 12, 15, 16, 25]);
let n; do { n = R(11, 99); } while (n % 10 === 0);
const m = 10, a = n * d / 100, b = d / m, D = n * d / 10, res = n / 10;
return this._h5_q({
title: 'Diviser par un décimal : quotient décimal',
statement: `Calculer l'écriture décimale exacte de :\n$$Q = ${N(a)} \\div ${N(b)}$$`,
answer: this._h5_a(res),
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $Q = ${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : on pose la division par l'entier $${N(d)}$ : $${N(D)} \\div ${N(d)} = ${N(res)}$.\n**Conclusion** : $Q = ${N(res)}$.`,
_v: { k: '5N1.divdec', a, b }
});
}
if (t === 3) {
const [d, m] = this.randChoice([[2, 10], [25, 100], [3, 10], [4, 10], [5, 10], [6, 10], [75, 100], [8, 10], [12, 10], [15, 10]]);
const q = R(4, 24), D = q * d, a = D / m, b = d / m;
const [st, unit] = this.randChoice([
[`Un rouleau de ruban mesure $${N(a)}$ m. On le coupe, sans chute, en morceaux de $${N(b)}$ m.\n**Combien de morceaux obtient-on ?**`, 'morceaux'],
[`Un fût contient $${N(a)}$ L de jus de pomme. On le répartit entièrement dans des bouteilles de $${N(b)}$ L.\n**Combien de bouteilles remplit-on ?**`, 'bouteilles'],
[`Un boulanger dispose de $${N(a)}$ kg de farine. Chaque fournée en utilise $${N(b)}$ kg, et toute la farine est utilisée.\n**Combien de fournées peut-il préparer ?**`, 'fournées'],
[`Une planche de $${N(a)}$ m est découpée, sans perte, en lattes de $${N(b)}$ m.\n**Combien de lattes obtient-on ?**`, 'lattes']
]);
return this._h5_q({
title: 'Problème : diviser par un décimal',
statement: st,
answer: String(q),
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : $${N(D)} \\div ${N(d)} = ${q}$.\n**Conclusion** : on obtient $${q}$ ${unit}.`,
_v: { k: '5N1.divdec', a, b }
});
}
const m = t === 1 ? 10 : 100;
const d = t === 1 ? this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]) : this.randChoice([4, 5, 6, 8, 12, 15, 25, 35, 45, 75]);
const q = t === 1 ? R(2, 12) : R(2, 13), D = q * d, a = D / m, b = d / m;
return this._h5_q({
title: 'Diviser par un nombre décimal',
statement: `Calculer :\n$$Q = ${N(a)} \\div ${N(b)}$$`,
answer: String(q),
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $Q = ${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : $${N(D)} \\div ${N(d)} = ${q}$.\n**Conclusion** : $Q = ${q}$.`,
_v: { k: '5N1.divdec', a, b }
});
}
if (fam === 'erreur') {
const a = R(3, 15), b = R(2, 9), c = R(2, 9), wrong = (a + b) * c, res = a + b * c;
return this._h5_q({
title: "Repérer l'erreur de priorité",
statement: `Pour calculer $${a} + ${b} \\times ${c}$, Léo écrit : $${a} + ${b} = ${a + b}$ puis $${a + b} \\times ${c} = ${wrong}$.\n**Léo a fait une erreur. Quelle est la valeur correcte de l'expression ?**`,
answer: String(res),
hint1: "Léo a effectué les opérations de gauche à droite sans respecter les priorités. Quelle opération aurait-il dû faire en premier ?",
hint2: "Sans parenthèses, la **multiplication est prioritaire** sur l'addition.",
solution: `**Étape 1** : la multiplication est prioritaire : $${b} \\times ${c} = ${b * c}$.\n**Étape 2** : $${a} + ${b * c} = ${res}$.\n**Conclusion** : la valeur correcte est $${res}$ (et non $${wrong}$ : Léo a calculé $(${a} + ${b}) \\times ${c}$).`,
_v: { k: '5N1.lin', a, op: '+', b, c }
});
}
if (fam === 'erreur2') {
const a = R(30, 80), b = R(5, 15), c = R(2, 9), res = a - (b + c), wrong = a - b + c;
return this._h5_q({
title: 'Erreur de parenthèses',
statement: `Pour calculer $${a} - (${b} + ${c})$, Inès « enlève » les parenthèses et écrit $${a} - ${b} + ${c} = ${wrong}$.\n**Quelle est la valeur correcte de l'expression ?**`,
answer: String(res),
hint1: 'Commence par le calcul entre parenthèses, puis effectue la soustraction.',
hint2: "Les calculs **entre parenthèses** sont effectués en premier. Soustraire une somme, c'est soustraire chacun de ses termes.",
solution: `**Étape 1** : parenthèses : $${b} + ${c} = ${b + c}$.\n**Étape 2** : $${a} - ${b + c} = ${res}$.\n**Conclusion** : la valeur correcte est $${res}$. Inès a calculé $(${a} - ${b}) + ${c}$, ce qui n'est pas la même expression.`,
_v: { k: '5N1.subpar', a, b, c }
});
}
const phrases = [
{ id: 'prod_somme', ph: (a, b, c) => `le produit de ${a} par la somme de ${b} et ${c}`, tex: (a, b, c) => `${a} \\times (${b} + ${c})`, v: (a, b, c) => a * (b + c), bad: (a, b, c) => [`${a} \\times ${b} + ${c}`, `${a} + ${b} \\times ${c}`, `(${a} + ${b}) \\times ${c}`] },
{ id: 'somme_prod', ph: (a, b, c) => `la somme de ${a} et du produit de ${b} par ${c}`, tex: (a, b, c) => `${a} + ${b} \\times ${c}`, v: (a, b, c) => a + b * c, bad: (a, b, c) => [`(${a} + ${b}) \\times ${c}`, `${a} \\times ${b} + ${c}`, `${a} + ${b} + ${c}`] },
{ id: 'diff_quot', ph: (a, b, c) => `la différence entre ${a} et le quotient de ${b} par ${c}`, tex: (a, b, c) => `${a} - ${b} \\div ${c}`, v: (a, b, c) => a - b / c, bad: (a, b, c) => [`(${a} - ${b}) \\div ${c}`, `${b} \\div ${c} - ${a}`, `${a} - ${b} \\times ${c}`] },
{ id: 'quot_somme', ph: (a, b, c) => `le quotient de la somme de ${a} et ${b} par ${c}`, tex: (a, b, c) => `(${a} + ${b}) \\div ${c}`, v: (a, b, c) => (a + b) / c, bad: (a, b, c) => [`${a} + ${b} \\div ${c}`, `${c} \\div (${a} + ${b})`, `${a} \\div ${c} + ${b}`] },
{ id: 'triple_diff', ph: (a, b) => `le triple de la différence entre ${a} et ${b}`, tex: (a, b) => `3 \\times (${a} - ${b})`, v: (a, b) => 3 * (a - b), bad: (a, b) => [`3 \\times ${a} - ${b}`, `${a} - 3 \\times ${b}`, `3 + (${a} - ${b})`] }
];
const pickPhrase = () => {
const f = this.randChoice(phrases);
let a, b, c;
if (f.id === 'diff_quot') { c = R(2, 9); b = c * R(2, 9); a = b / c + R(3, 40); }
else if (f.id === 'quot_somme') { c = R(2, 9); const s = c * R(3, 12); a = R(1, s - 1); b = s - a; }
else if (f.id === 'triple_diff') { b = R(2, 20); a = b + R(2, 20); c = 0; }
else { a = R(2, 12); b = R(2, 12); c = R(2, 12); }
return { f, a, b, c };
};
if (fam === 'traduire_qcm') {
const { f, a, b, c } = pickPhrase();
const good = `$${f.tex(a, b, c)}$`;
return this._h5_mcq({
title: 'Traduire une phrase par une expression',
statement: `Quelle expression traduit la phrase : « **${f.ph(a, b, c)}** » ?`,
hint1: "Repère d'abord la **dernière opération** citée par la phrase (« le produit de… », « la somme de… ») : c'est elle qui donne la nature de l'expression.",
hint2: "Quand un terme ou un facteur est lui-même un calcul (« la somme de… », « la différence entre… »), il faut souvent l'écrire **entre parenthèses** pour qu'il soit calculé en premier.",
solution: `La phrase décrit ${f.ph(a, b, c)}.\n**Étape 1** : on écrit l'opération principale.\n**Étape 2** : on place des parenthèses si nécessaire pour que le calcul intérieur soit fait en premier.\n**Conclusion** : l'expression est $${f.tex(a, b, c)}$, qui vaut $${N(f.v(a, b, c))}$.`,
_v: { k: '5N1.trad', id: f.id, a, b, c, mode: 'tex' }
}, good, f.bad(a, b, c).map(s => `$${s}$`));
}
if (fam === 'traduire_calc') {
const { f, a, b, c } = pickPhrase();
const v = f.v(a, b, c);
return this._h5_q({
title: 'Traduire puis calculer',
statement: `Écrire en une seule expression, puis calculer : « **${f.ph(a, b, c)}** ».`,
answer: this._h5_a(v),
hint1: "Écris d'abord l'expression en utilisant des parenthèses si une somme ou une différence doit être calculée en premier.",
hint2: PRIO,
solution: `**Étape 1** : traduction : $${f.tex(a, b, c)}$.\n**Étape 2** : calcul en respectant les priorités : $${f.tex(a, b, c)} = ${N(v)}$.\n**Conclusion** : le résultat est $${N(v)}$.`,
_v: { k: '5N1.trad', id: f.id, a, b, c, mode: 'val' }
});
}
if (fam === 'trait_fraction') {
if (t <= 2) {
const c = R(2, 9), q = R(3, 15), a = R(2, c * q - 2), b = c * q - a;
return this._h5_q({
title: 'Le trait de fraction regroupe',
statement: `Calculer :\n$$B = \\frac{${a} + ${b}}{${c}}$$`,
answer: String(q),
hint1: 'Calcule le numérateur en entier avant de diviser.',
hint2: 'Le **trait de fraction** joue le rôle de parenthèses : $\\frac{a + b}{c} = (a + b) \\div c$.',
solution: `**Étape 1** : numérateur : $${a} + ${b} = ${a + b}$.\n**Étape 2** : $B = \\frac{${a + b}}{${c}} = ${a + b} \\div ${c} = ${q}$.\n**Conclusion** : $B = ${q}$.`,
_v: { k: '5N1.frac', a, b, c, d: 0, e: 0, f2: 1 }
});
}
let a, b, c, d, e, num, den;
do { a = R(3, 12); b = R(3, 12); d = R(2, 9); e = R(1, 9); den = d + e; c = R(1, 30); num = a * b - c; } while (num <= 0 || num % den !== 0);
return this._h5_q({
title: 'Quotient avec trait de fraction',
statement: `Calculer :\n$$C = \\frac{${a} \\times ${b} - ${c}}{${d} + ${e}}$$`,
answer: String(num / den),
hint1: 'Calcule séparément le numérateur puis le dénominateur, et divise à la fin.',
hint2: 'Le **trait de fraction** joue le rôle de parenthèses : numérateur et dénominateur se calculent d\'abord, en respectant les priorités.',
solution: `**Étape 1** : numérateur : $${a} \\times ${b} - ${c} = ${a * b} - ${c} = ${num}$.\n**Étape 2** : dénominateur : $${d} + ${e} = ${den}$.\n**Étape 3** : $C = \\frac{${num}}{${den}} = ${num / den}$.\n**Conclusion** : $C = ${num / den}$.`,
_v: { k: '5N1.frac', a, b, c, d, e, f2: 2 }
});
}
if (fam === 'probleme') {
const v = R(0, 2);
if (v === 0) {
const n1 = R(2, 5), pA = R(7, 12), n2 = R(2, 6), pE = R(4, 7), tot = n1 * pA + n2 * pE, B = Math.ceil((tot + 1) / 10) * 10 + this.randChoice([0, 10, 20]);
return this._h5_q({
title: 'Problème : une seule expression',
statement: `Au cinéma, une famille achète $${n1}$ places adultes à $${pA}$ € et $${n2}$ places enfants à $${pE}$ €. Elle paie avec $${B}$ €.\nÉcrire **une seule expression** donnant la somme rendue, puis la calculer. **Quelle somme est rendue (en €) ?**`,
answer: String(B - tot),
hint1: 'Calcule le prix total des places, puis retire-le de la somme donnée : utilise des parenthèses pour regrouper le prix total.',
hint2: PRIO,
solution: `**Étape 1** : expression : $${B} - (${n1} \\times ${pA} + ${n2} \\times ${pE})$.\n**Étape 2** : parenthèses : $${n1 * pA} + ${n2 * pE} = ${tot}$.\n**Étape 3** : $${B} - ${tot} = ${B - tot}$.\n**Conclusion** : on lui rend $${B - tot}$ €.`,
_v: { k: '5N1.pb', v, n1, pA, n2, pE, B }
});
}
if (v === 1) {
const k = R(3, 9), r = R(4, 12), tl = R(3, 9);
return this._h5_q({
title: 'Problème : une seule expression',
statement: `Un fleuriste prépare $${k}$ bouquets identiques composés chacun de $${r}$ roses et de $${tl}$ tulipes.\nÉcrire **une seule expression** du nombre total de fleurs, puis la calculer. **Combien de fleurs utilise-t-il ?**`,
answer: String(k * (r + tl)),
hint1: 'Combien de fleurs y a-t-il dans un bouquet ? Combien de bouquets ?',
hint2: 'Une somme qui doit être multipliée s\'écrit **entre parenthèses** : $k \\times (a + b)$.',
solution: `**Étape 1** : expression : $${k} \\times (${r} + ${tl})$.\n**Étape 2** : $${r} + ${tl} = ${r + tl}$ fleurs par bouquet.\n**Étape 3** : $${k} \\times ${r + tl} = ${k * (r + tl)}$.\n**Conclusion** : il utilise $${k * (r + tl)}$ fleurs.`,
_v: { k: '5N1.pb', v, n1: k, pA: r, n2: tl }
});
}
const n = R(3, 6), s = n * R(8, 25), a = R(10, s - 5), b = s - a;
return this._h5_q({
title: 'Problème : une seule expression',
statement: `Pour un cadeau commun, ${n} amis ont réuni $${a}$ € d'économies, et leurs parents ont ajouté $${b}$ €. La somme est partagée en $${n}$ parts égales pour acheter ${n} cadeaux.\nÉcrire **une seule expression**, puis la calculer. **Quel est le montant d'une part (en €) ?**`,
answer: String(s / n),
hint1: 'Il faut d\'abord connaître la somme totale avant de la partager : pense aux parenthèses.',
hint2: PRIO,
solution: `**Étape 1** : expression : $(${a} + ${b}) \\div ${n}$.\n**Étape 2** : $${a} + ${b} = ${s}$.\n**Étape 3** : $${s} \\div ${n} = ${s / n}$.\n**Conclusion** : une part vaut $${s / n}$ €.`,
_v: { k: '5N1.pb', v, n1: a, pA: b, n2: n }
});
}
if (fam === 'probleme4') {
let n, e, T, C, tot;
do { n = R(20, 30); e = R(4, 9); T = R(15, 40) * 10; C = R(5, 20) * 10; tot = T + n * e - C; } while (C >= T - 20 || tot <= 0 || tot % n !== 0);
return this._h5_q({
title: 'Problème à plusieurs étapes',
statement: `Pour une sortie, une classe de $${n}$ élèves doit payer le car ($${T}$ €) et une entrée au musée à $${e}$ € par élève. Le foyer du collège verse $${C}$ € et le reste est partagé équitablement entre les élèves.\nÉcrire **une seule expression** donnant la somme payée par chaque élève, puis la calculer (en €).`,
answer: String(tot / n),
hint1: 'Calcule le coût total, retire l\'aide du foyer, puis partage entre les élèves. Tout le numérateur doit être calculé avant la division.',
hint2: PRIO,
solution: `**Étape 1** : expression : $(${T} + ${n} \\times ${e} - ${C}) \\div ${n}$.\n**Étape 2** : dans la parenthèse, la multiplication d'abord : $${n} \\times ${e} = ${n * e}$, puis $${T} + ${n * e} - ${C} = ${tot}$.\n**Étape 3** : $${tot} \\div ${n} = ${tot / n}$.\n**Conclusion** : chaque élève paie $${tot / n}$ €.`,
_v: { k: '5N1.pb4', n, e, T, C }
});
}
if (fam === 'missing' || fam === 'missing4') {
if (fam === 'missing') {
const a = R(2, 9), b = R(2, 12), x = R(2, 15), res = a * (x + b);
return this._h5_q({
title: 'Retrouver un nombre manquant',
statement: `Quel nombre faut-il écrire à la place de $\\square$ pour que l'égalité soit vraie ?\n$$${a} \\times (\\square + ${b}) = ${res}$$`,
answer: String(x),
hint1: `Que doit valoir la parenthèse pour que $${a} \\times (\\dots) = ${res}$ ?`,
hint2: 'On « remonte » les calculs : la dernière opération effectuée est la première que l\'on défait (opération inverse : ÷ pour ×, − pour +).',
solution: `**Étape 1** : la parenthèse vaut $${res} \\div ${a} = ${x + b}$.\n**Étape 2** : $\\square + ${b} = ${x + b}$, donc $\\square = ${x + b} - ${b} = ${x}$.\n**Vérification** : $${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${res}$.`,
_v: { k: '5N1.miss', a, b, res, form: 1 }
});
}
const a = R(5, 30), b = R(2, 9), c = R(2, 9), x = c + R(1, 9), res = a + b * (x - c);
return this._h5_q({
title: 'Retrouver un nombre manquant (défi)',
statement: `Quel nombre faut-il écrire à la place de $\\square$ pour que l'égalité soit vraie ?\n$$${a} + ${b} \\times (\\square - ${c}) = ${res}$$`,
answer: String(x),
hint1: `Commence par la dernière opération effectuée : l'addition de $${a}$. Que vaut alors $${b} \\times (\\square - ${c})$ ?`,
hint2: 'On défait les opérations dans l\'ordre inverse des priorités, en utilisant les opérations réciproques.',
solution: `**Étape 1** : $${b} \\times (\\square - ${c}) = ${res} - ${a} = ${res - a}$.\n**Étape 2** : $\\square - ${c} = ${res - a} \\div ${b} = ${x - c}$.\n**Étape 3** : $\\square = ${x - c} + ${c} = ${x}$.\n**Vérification** : $${a} + ${b} \\times (${x} - ${c}) = ${a} + ${b} \\times ${x - c} = ${res}$.`,
_v: { k: '5N1.miss', a, b, c, res, form: 2 }
});
}
let a, b, c, d, vals;
const forms = [
(a, b, c, d) => [`${a} + ${b} \\times ${c} - ${d}`, a + b * c - d],
(a, b, c, d) => [`(${a} + ${b}) \\times ${c} - ${d}`, (a + b) * c - d],
(a, b, c, d) => [`${a} + ${b} \\times (${c} - ${d})`, a + b * (c - d)],
(a, b, c, d) => [`(${a} + ${b}) \\times (${c} - ${d})`, (a + b) * (c - d)]
];
do { a = R(2, 9); b = R(2, 9); c = R(4, 9); d = R(1, c - 1); vals = forms.map(f => f(a, b, c, d)[1]); } while (new Set(vals).size < 4);
const k = R(1, 3), [texK, target] = forms[k](a, b, c, d);
return this._h5_mcq({
title: 'Placer des parenthèses',
statement: `On veut que le calcul $${a} + ${b} \\times ${c} - ${d}$ donne **${target}**.\n**Quelle écriture avec parenthèses convient ?**`,
hint1: 'Calcule la valeur de chaque proposition en respectant les priorités.',
hint2: PRIO,
solution: `On calcule chaque écriture :\n${forms.map(f => { const [s, v] = f(a, b, c, d); return `- $${s} = ${v}$`; }).join('\n')}\n**Conclusion** : seule $${texK}$ donne $${target}$.`,
_v: { k: '5N1.par', a, b, c, d, target }
}, `$${texK}$`, forms.filter((f, i) => i !== k).map(f => `$${f(a, b, c, d)[0]}$`));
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
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N1() {
const a = rnd(3, 12), b = rnd(2, 9), c = rnd(3, 9);
if (Math.random() < 0.5) {
const d = rnd(2, 9);
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'priorités opératoires', intro: calculDe(), fausse: 3,
lignes: [`$${a} + ${b} \\times (${c} + ${d})$`, `$= ${a} + ${b} \\times ${c + d}$`, `$= ${a + b} \\times ${c + d}$`, `$= ${(a + b) * (c + d)}$`],
pourquoi: 'La parenthèse est bien calculée. Ensuite, la multiplication est prioritaire : on ne peut pas commencer par l\'addition.',
correction: `$${a} + ${b} \\times ${c + d} = ${a} + ${b * (c + d)} = ${a + b * (c + d)}$.`,
demande: NOMBRE, reponse: a + b * (c + d),
indice: 'Refais le calcul, une opération à la fois. Laquelle vient après la parenthèse ?', indice2: 'Après la parenthèse, il reste une addition et une multiplication : laquelle est prioritaire ?'
};
}
const t = a + b + c + d + rnd(2, 12);
return {
type: 'calcul', sujet: 'calculer de gauche à droite', intro: calculDe(), fausse: 2,
lignes: [`$${t} - ${b} + ${c} - ${d}$`, `$= ${t} - ${b + c} - ${d}$`, `$= ${t - b - c} - ${d}$`, `$= ${t - b - c - d}$`],
pourquoi: `Entre additions et soustractions, on calcule de gauche à droite : ici on enlève $${b}$, puis on **ajoute** $${c}$.`,
correction: `$${t} - ${b} + ${c} - ${d} = ${t - b} + ${c} - ${d} = ${t - b + c} - ${d} = ${t - b + c - d}$.`,
demande: NOMBRE, reponse: t - b + c - d,
indice: 'Pour chaque nombre, regarde le signe écrit devant lui : est-il ajouté ou enlevé ?', indice2: 'Sans parenthèses, additions et soustractions se font dans l\'ordre de lecture.'
};
}
if (Math.random() < 0.5) {
const d = rnd(2, 9);
return {
type: 'calcul', sujet: 'priorités opératoires', intro: calculDe(), fausse: 2,
lignes: [`$${a} + ${b} \\times ${c} - ${d}$`, `$= ${a + b} \\times ${c} - ${d}$`, `$= ${(a + b) * c} - ${d}$`, `$= ${(a + b) * c - d}$`],
pourquoi: 'La multiplication est prioritaire : on ne peut pas commencer par l\'addition.',
correction: `$${a} + ${b} \\times ${c} - ${d} = ${a} + ${b * c} - ${d} = ${a + b * c - d}$.`,
demande: NOMBRE, reponse: a + b * c - d,
indice: 'Quelle opération doit-on faire en premier ?', indice2: 'Souligne la multiplication avant tout autre calcul.'
};
}
const s = a + b + c + rnd(2, 12);
return {
type: 'calcul', sujet: 'calculer de gauche à droite', intro: calculDe(), fausse: 3,
lignes: [`$${s} - ${b} + 2 \\times ${c}$`, `$= ${s} - ${b} + ${2 * c}$`, `$= ${s} - ${b + 2 * c}$`, `$= ${s - b - 2 * c}$`],
pourquoi: `Entre additions et soustractions, on calcule de gauche à droite : ici on enlève $${b}$, puis on **ajoute** $${2 * c}$.`,
correction: `$${s} - ${b} + ${2 * c} = ${s - b} + ${2 * c} = ${s - b + 2 * c}$.`,
demande: NOMBRE, reponse: s - b + 2 * c,
indice: 'Que fait-on vraiment du dernier nombre : l\'ajouter ou l\'enlever ?', indice2: 'Sans parenthèses, additions et soustractions se font dans l\'ordre de lecture.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_5N1(tier) {
if (tier > 3) return null;
const k = tier === 1 ? rnd(3, 9) : rnd(12, 38), moins = tier > 1 && Math.random() < 0.5, S = pick(tier === 1 ? [10, 20, 30, 50, 100] : [20, 30, 40, 50, 100, 200]), b = rnd(1, 4), a = moins ? S + b : S - b;
const op = moins ? '-' : '+', quoi = moins ? 'différence' : 'somme';
return comparer({
sujet: `On calcule $${k} \\times ${a} ${op} ${k} \\times ${b}$.`,
lea: `Elle fait les deux multiplications, puis ${moins ? 'la soustraction' : 'l\'addition'} : $${k * a} ${op} ${k * b} = ${k * S}$.`,
tom: `Il écrit $${k} \\times (${a} ${op} ${b}) = ${k} \\times \\square = ${k * S}$.`,
answer: String(S), indice1: `Le facteur $${k}$ apparaît dans les deux produits.`, indice2: `Calcule la ${quoi} entre parenthèses : $${a} ${op} ${b}$.`,
solution: `$${a} ${op} ${b} = ${S}$, donc le calcul est égal à $${k} \\times ${S} = ${k * S}$.`,
choix: `Quand un même facteur apparaît dans les deux produits, regarde d'abord la ${quoi} des autres facteurs : si elle est simple, factoriser évite deux multiplications.`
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5N1(tier) {
const b = rnd(tier === 1 ? 3 : 6, tier === 1 ? 9 : 15, [10]), q = rnd(6, tier === 1 ? 15 : 40), r = rnd(1, b - 1), a = b * q + r;
if (tier === 1) {
return pick([() => exo({
title: 'Reste d\'une division euclidienne', skill: 'Effectuer une division euclidienne',
statement: `On effectue la division euclidienne de $${a}$ par $${b}$. Quel est le **reste** ?`, answer: String(r),
hint1: `Cherche le plus grand multiple de $${b}$ qui ne dépasse pas $${a}$.`, hint2: `Le reste est toujours plus petit que $${b}$.`,
solution: `$${b} \\times ${q} = ${b * q}$ et $${b} \\times ${q + 1} = ${b * (q + 1)}$, qui dépasse $${a}$.\n\n$${a} = ${b} \\times ${q} + ${r}$ avec $${r} < ${b}$ : le reste est $${r}$.`
}), () => {
const d = pick([3, 9]), l = [];
while (l.length < 4) { const n = rnd(101, 999), ok = n % d === 0; if (!l.includes(n) && ok === (l.length === 0)) l.push(n); }
const list = G.shuffle ? G.shuffle(l.slice()) : l.slice().sort(() => Math.random() - 0.5);
return exo({
title: 'Critère de divisibilité par 3 ou par 9', skill: 'Utiliser un critère de divisibilité',
statement: `Parmi les nombres suivants, un seul est divisible par $${d}$. Lequel ?\n\n$$${list.join(' \\qquad ')}$$`, answer: String(l[0]),
hint1: 'Regarde la somme des chiffres de chaque nombre.', hint2: `Un nombre est divisible par $${d}$ si la somme de ses chiffres est divisible par $${d}$.`,
solution: `On calcule la somme des chiffres de chaque nombre : ${list.map((n) => `$${n}$ donne $${somme(n)}$`).join(' ; ')}.\n\nSeule la somme $${somme(l[0])}$ est divisible par $${d}$ : c'est donc $${l[0]}$.`
});
}])();
}
if (tier === 2) {
return pick([() => {
const c = pick(['élèves|minibus|places|minibus', 'œufs|boîtes|œufs|boîte', 'photos|pages|photos|page', 'livres|cartons|livres|carton']).split('|');
return exo({
title: 'Division euclidienne en situation', skill: 'Résoudre un problème avec une division euclidienne',
statement: `On veut répartir $${a}$ ${c[0]} dans des ${c[1]} de $${b}$ ${c[2]}. Combien faut-il de ${c[1]} pour tout répartir ?`, answer: String(q + 1),
hint1: `Effectue la division euclidienne de $${a}$ par $${b}$.`, hint2: 'Que faire du reste ?',
solution: `$${a} = ${b} \\times ${q} + ${r}$ : on remplit $${q}$ ${c[1]}, et il reste $${r}$ ${c[0]}.\n\nIl faut ${/boîte|page/.test(c[3]) ? 'une' : 'un'} ${c[3]} de plus pour le reste, donc $${q} + 1 = ${q + 1}$ ${c[1]}.`
});
}, () => {
const d = pick([3, 9]), x = rnd(1, 9), z = rnd(0, 9), s = x + z, m = (d - (s % d)) % d;
return exo({
title: 'Chiffre manquant et divisibilité', skill: 'Utiliser un critère de divisibilité',
statement: `Le chiffre des dizaines d'un nombre de trois chiffres est effacé : $${x}\\,\\square\\,${z}$. Quel est le **plus petit** chiffre possible pour que ce nombre soit divisible par $${d}$ ?`, answer: String(m),
hint1: `Quelle doit être la somme des chiffres d'un nombre divisible par $${d}$ ?`, hint2: `Les deux chiffres connus ont pour somme $${s}$.`,
solution: `La somme des chiffres connus est $${x} + ${z} = ${s}$. Il faut obtenir un multiple de $${d}$ : le plus petit possible est $${s + m}$, avec le chiffre $${m}$.\n\nLe nombre est $${x}${m}${z}$, et $${x}${m}${z} = ${d} \\times ${(100 * x + 10 * m + z) / d}$.`
});
}])();
}
if (tier === 3) {
return pick([() => exo({
title: 'Retrouver le dividende', skill: 'Utiliser l\'égalité de la division euclidienne',
statement: `Dans la division euclidienne d'un nombre par $${b}$, le quotient est $${q}$ et le reste est $${r}$. Quel est ce nombre ?`, answer: String(a),
hint1: 'Écris l\'égalité $a = b \\times q + r$ de la division euclidienne.', hint2: `Calcule d'abord $${b} \\times ${q}$.`,
solution: `$a = b \\times q + r = ${b} \\times ${q} + ${r} = ${b * q} + ${r} = ${a}$. On vérifie que $${r} < ${b}$.`
}), () => {
const n = pick([16, 18, 24, 27, 28, 30, 35, 36, 40, 48, 50, 60, 64, 80, 100]), D = [];
for (let i = 1; i <= n; i++) if (n % i === 0) D.push(i);
const paires = D.filter((i) => i * i <= n).map((i) => `$${i} \\times ${n / i}$`);
return exo({
title: 'Compter les diviseurs', skill: 'Trouver tous les diviseurs d\'un nombre',
statement: `Combien le nombre $${n}$ a-t-il de diviseurs, en comptant $1$ et lui-même ?`, answer: String(D.length),
hint1: `Écris $${n}$ comme un produit de deux entiers, de toutes les façons possibles.`, hint2: 'Commence par $1$, puis $2$, puis $3$… et arrête-toi quand les facteurs se croisent.',
solution: `$${n}$ s'écrit : ${paires.join(' ; ')}.\n\nSes diviseurs sont : $${D.join('$ ; $')}$. Il y en a $${D.length}$.`
});
}])();
}
const u = pick([[4, 6, 12], [6, 8, 24], [6, 9, 18], [8, 12, 24], [10, 15, 30], [9, 12, 36], [4, 10, 20]]), k = rnd(2, 5), p = rnd(1, Math.min(u[0], u[1]) - 1), N = u[2] * k + p;
return pick([() => exo({
title: 'Défi : même reste dans deux divisions', skill: 'Raisonner sur les multiples',
statement: `Un nombre compris entre $${u[2] * k}$ et $${u[2] * (k + 1)}$ a pour reste $${p}$ quand on le divise par $${u[0]}$, et aussi quand on le divise par $${u[1]}$. Quel est ce nombre ?`, answer: String(N),
hint1: `Si on enlève $${p}$ à ce nombre, que devient-il par rapport à $${u[0]}$ et à $${u[1]}$ ?`, hint2: `Cherche les multiples communs à $${u[0]}$ et $${u[1]}$.`,
solution: `En enlevant $${p}$, on obtient un multiple commun de $${u[0]}$ et de $${u[1]}$. Le plus petit multiple commun non nul est $${u[2]}$, et les autres sont ses multiples.\n\nLe seul qui convient est $${u[2]} \\times ${k} = ${u[2] * k}$, donc le nombre est $${u[2] * k} + ${p} = ${N}$.`
}), () => {
const lo = rnd(20, 60), hi = lo + rnd(40, 90), first = Math.ceil(lo / b), last = Math.floor(hi / b);
return exo({
title: 'Défi : compter des multiples', skill: 'Raisonner sur les multiples',
statement: `Combien y a-t-il de multiples de $${b}$ entre $${lo}$ et $${hi}$ (bornes comprises) ?`, answer: String(last - first + 1),
hint1: `Cherche le premier et le dernier multiple de $${b}$ dans cet intervalle.`, hint2: `Écris-les sous la forme $${b} \\times \\dots$`,
solution: `Le premier est $${b} \\times ${first} = ${b * first}$ et le dernier est $${b} \\times ${last} = ${b * last}$.\n\nLe second facteur prend toutes les valeurs de $${first}$ à $${last}$ : $${last} - ${first} + 1 = ${last - first + 1}$ multiples.`
});
}])();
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
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const fleche = G.atelierFigures.fleche;
const RANG = { '+': 1, '-': 1, '×': 2, '÷': 2 }, SIGNE = { '+': '+', '-': '-', '×': '\\times', '÷': '\\div' };
const NOM = { '+': 'une somme', '-': 'une différence', '×': 'un produit', '÷': 'un quotient' };
const rond = (x) => Math.round(x * 1e6) / 1e6;
const fait = (s, a, b) => rond(s === '+' ? a + b : s === '-' ? a - b : s === '×' ? a * b : a / b);
const val = (n) => (Array.isArray(n) ? fait(n[0], val(n[1]), val(n[2])) : n);
const tex = (n) => {
if (!Array.isArray(n)) return nb(n);
const [s, a, b] = n, serre = (m, strict) => (Array.isArray(m) && (RANG[m[0]] < RANG[s] || (strict && RANG[m[0]] === RANG[s])) ? `(${tex(m)})` : tex(m));
return `${serre(a)} ${SIGNE[s]} ${serre(b, s === '-' || s === '÷')}`;
};
const $ = (n) => `$${tex(n)}$`;
const differents = (l) => new Set(l.map(val)).size === l.length && l.every((n) => val(n) > 0 && Number.isFinite(val(n)));
const feuilles = (n) => (Array.isArray(n) ? feuilles(n[1]).concat(feuilles(n[2])) : [n]);
const varie = (n) => { const f = feuilles(n); return new Set(f).size === f.length; };
const entiers = (n) => !Array.isArray(n) || (Number.isInteger(val(n)) && val(n) >= 0 && entiers(n[1]) && entiers(n[2]));
const debut = (n) => (Array.isArray(n[1]) ? debut(n[1]) : Array.isArray(n[2]) ? debut(n[2]) : n);
const quatre = (a, b, c, p, q) => [[q, [p, a, b], c], [p, a, [q, b, c]], [p, [q, a, b], c], [q, a, [p, b, c]]];
const arbre = (n) => {
let k = 0, d = 0, traits = '', cases = ''; const dit = [];
const pose = (m) => {
if (!Array.isArray(m)) { const x = 74 * k++; cases += T(x, 5, m, { t: 19, g: 700 }); return [x, 0, 12, m]; }
const a = pose(m[1]), b = pose(m[2]), x = (a[0] + b[0]) / 2, y = Math.max(a[1], b[1]) + 60;
traits += [a, b].map((p) => L(p[0], p[1] + p[2] + 2, x + (p[0] < x ? -7 : 7), y - 16, { c: C.gris, w: 1.6 })).join('');
cases += rect(x - 17, y - 16, 34, 32, { fond: C.bleu, c: C.bleu, w: 2 }) + T(x, y + 6, m[0], { t: 19, g: 700 });
d++; dit.push(`Case ${d} : ${a[3]} ${m[0]} ${b[3]}.`);
return [x, y, 16, `case ${d}`];
};
pose(n);
return fig(`Arbre d'un calcul, de haut en bas. ${dit.join(' ')}`, traits + cases);
};
const clair = (s) => s.replace(/\\,/g, '').replace(/\{,\}/g, '.');
const nums = (s) => (clair(s).match(/\d+(\.\d+)?/g) || []).map(Number);
const jetons = (s) => clair(s).replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1) \\div ($2)').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\[/g, '(').replace(/\]/g, ')').match(/\d+(\.\d+)?|[-+×÷()]/g) || [];
const lit = (J, rang) => {
let i = 0;
const atome = () => { if (J[i] === '(') { i++; const v = suite(0); i++; return v; } return Number(J[i++]); };
const suite = (min) => { let v = atome(); while (i < J.length && rang[J[i]] > min) { const s = J[i++]; v = fait(s, v, suite(rang[s])); } return v; };
return suite(0);
};
const LIGNE = { '+': 1, '-': 1, '×': 1, '÷': 1 }, PLUS = { '+': 2, '-': 1, '×': 3, '÷': 3 }, ENVERS = { '+': 2, '-': 2, '×': 1, '÷': 1 };
const dernier = (J) => { let p = 0, s = null; for (const j of J) { if (j === '(') p++; else if (j === ')') p--; else if (!p && RANG[j] && (!s || RANG[j] <= RANG[s])) s = j; } return s; };
const ecrit = (x) => Number.isFinite(x) && x >= 0 && Number.isInteger(Math.round(x * 1e6) / 1e3);
const utiles = (q, l) => { const vu = new Set([Number(String(q.answer).replace(',', '.'))]); return l.filter(({ a }) => ecrit(a) && !vu.has(a) && vu.add(a)).map(({ a, m }) => ({ a: rep(a), m })); };
const ORDRE = 'C\'est ce qu\'on obtient en calculant dans l\'ordre d\'écriture. Les multiplications et les divisions passent avant les additions et les soustractions.';
const formule = (q, plus = []) => {
const f = q.statement.match(/\$\$([^$]*)\$\$/); if (!f || !/=/.test(f[1])) return [];
const J = jetons(f[1].replace(/^[^=]*=/, '')), nu = J.filter((j) => !/[()]/.test(j)), par = nu.length < J.length;
const i = par && nu.length === 5 ? (J[0] === '(' && J[4] === ')' ? 1 : 3) : /[×÷]/.test(nu[1]) ? 1 : 3, seul = nu.length === 5 ? [{ a: fait(nu[i], Number(nu[i - 1]), Number(nu[i + 1])), m: 'C\'est le résultat du calcul prioritaire, et il est juste. Il reste une opération à faire.' }] : [];
return utiles(q, plus.concat(seul, par ? [{ a: lit(nu, RANG), m: /frac/.test(f[1]) ? 'Le trait de fraction regroupe : on calcule tout le haut, puis tout le bas, et on divise à la fin.' : 'C\'est ce qu\'on obtient sans les parenthèses. Ce qu\'elles contiennent se calcule en premier.' }] : [],
[{ a: lit(J, LIGNE), m: ORDRE }, { a: lit(J, PLUS), m: 'Tu as additionné avant de soustraire. Entre une addition et une soustraction, on calcule de gauche à droite.' },
{ a: lit(J, ENVERS), m: 'Tu as commencé par une addition ou une soustraction. Cherche d\'abord les multiplications et les divisions.' },
{ a: lit(nu, LIGNE), m: 'Reprends dans l\'ordre : les parenthèses, puis les multiplications et les divisions, puis le reste.' }]));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5N1(q) {
const N = nums(q.statement), [a, b, c] = N, t = q.title, faux = (f) => q.options.filter((x) => x !== q.options[q.correctIndex]).map((x) => ({ a: x, m: f(x) })).filter((x) => x.m);
switch (t) {
case 'De gauche à droite': return [];
case 'Repérer l\'erreur de priorité': return utiles(q, [{ a: (a + b) * c, m: 'C\'est le résultat de Léo, et il est faux : il a additionné avant de multiplier.' }, { a: b * c, m: 'Le produit est juste. Il reste une addition à faire.' }]);
case 'Erreur de parenthèses': return utiles(q, [{ a: a - b + c, m: 'C\'est le résultat d\'Inès, et il est faux : le dernier nombre doit être retiré, lui aussi.' }, { a: b + c, m: 'C\'est la valeur de la parenthèse. Il reste une soustraction à faire.' }]);
case 'Nature d\'un calcul (règle du cours)': {
const J = jetons(q.statement.match(/\$\$([^$]*)\$\$/)[1].replace(/^[^=]*=/, ''));
return faux((x) => { const s = Object.keys(NOM).find((k) => NOM[k] === x.toLowerCase()); return J.includes(s) ? 'Cette opération est bien dans le calcul, mais ce n\'est pas elle que l\'on fait en dernier.' : 'Cette opération n\'apparaît pas dans le calcul. Cherche celle que l\'on effectue en dernier.'; });
}
case 'Vocabulaire fondamental des 4 opérations': {
const M = { somme: 'addition', différence: 'soustraction', produit: 'multiplication', quotient: 'division' }, s = Object.keys(M);
return faux((x) => {
const mot = s.find((k) => x.toLowerCase().includes(k)), op = s.find((k) => x.toLowerCase().includes(M[k]));
if (mot) return `${/^[sd]/.test(mot) ? 'La' : 'Le'} ${mot} est le résultat d'une ${M[mot]}. Relis l'opération de la question.`;
if (op) return `Le résultat d'une ${M[op]} s'appelle ${/^[sd]/.test(op) ? 'la' : 'le'} ${op}. Relis le mot de la question.`;
const k = [a + b, a - b, a * b, a / b].indexOf(Number(x));
return k < 0 ? 'Ce nombre ne correspond pas : refais le calcul.' : `C'est ${['la somme', 'la différence', 'le produit', 'le quotient'][k]} des deux nombres. Relis le premier mot de la question.`;
});
}
case 'Nommer les termes d\'une opération': return faux((x) => (/terme/.test(x) ? 'Les termes sont les nombres que l\'on additionne ou que l\'on soustrait.' : /facteur/.test(x) ? 'Les facteurs sont les nombres que l\'on multiplie.'
: /dividende/.test(x) ? 'Le dividende est le nombre que l\'on partage, dans une division.' : /diviseur/.test(x) ? 'Le diviseur est le nombre par lequel on divise.' : /quotient/.test(x) ? 'Le quotient est le résultat d\'une division.' : 'Le reste est ce qui n\'a pas pu être partagé.'));
case 'Critère de divisibilité par 3 ou par 9': { const [d, ...l] = N; return l.filter((n) => String(n) !== q.answer).map((n) => ({ a: String(n), m: `La somme des chiffres de $${n}$ est $${[...String(n)].reduce((s, x) => s + Number(x), 0)}$. Est-elle divisible par $${d}$ ?` })); }
case 'Comparer deux méthodes': {
const moins = / - /.test(q.statement.split('.')[0]);
return utiles(q, [{ a: a * Number(q.answer), m: 'C\'est le résultat de tout le calcul. On cherche seulement la valeur de la parenthèse de Tom.' }, { a: moins ? b + N[3] : b - N[3], m: 'Regarde bien le signe dans la parenthèse de Tom.' }, { a, m: 'C\'est le facteur commun, écrit devant la parenthèse. On cherche ce que vaut la parenthèse.' }]);
}
case 'Reste d\'une division euclidienne': return utiles(q, [{ a: Math.floor(a / b), m: 'C\'est le quotient. Le reste est ce qui n\'a pas pu être partagé.' }, { a: b - a % b, m: `Tu as utilisé un multiple de $${b}$ trop grand. Prends le plus grand multiple qui ne dépasse pas $${a}$.` }]);
case 'Diviser par un nombre décimal': case 'Diviser par un décimal : quotient décimal': case 'Problème : diviser par un décimal': {
const m = Number.isInteger(rond(b * 10)) ? 10 : 100;
return utiles(q, [{ a: rond(a / b / m), m: `C'est ce qu'on obtient en multipliant seulement le diviseur par $${m}$. Il faut multiplier les deux nombres.` }, { a: rond(a / b * m), m: `C'est ce qu'on obtient en multipliant seulement le dividende par $${m}$. Il faut multiplier les deux nombres.` }, { a: rond(a * b), m: 'Tu as multiplié les deux nombres. Ici, on cherche combien de fois le deuxième est contenu dans le premier.' }]);
}
case 'Rendre le diviseur entier': return faux((x) => { const [u, v] = nums(x); return u === a ? 'Seul le diviseur a été multiplié : le quotient change.' : v === b ? 'Seul le dividende a été multiplié : le quotient change.' : 'Les deux nombres n\'ont pas été multipliés par le même nombre : le quotient change.'; });
case 'Distributivité et calcul astucieux': return formule(q, [{ a: N[2] + N[4], m: `C'est la valeur de la parenthèse. Il reste à multiplier par $${a}$.` }, { a: a * N[2] + N[4], m: `Le deuxième produit compte aussi : $${N[4]}$ est multiplié par $${a}$, lui aussi.` }]);
case 'Chiffre manquant et divisibilité': { const d = N[N.length - 1], m = Number(q.answer); return [{ a: Array.from({ length: 9 }, (_, i) => i + 1).filter((x) => x > m && (x - m) % d === 0).map(String), m: 'Avec ce chiffre, le nombre est bien divisible. Mais un chiffre plus petit convient aussi.' }].filter((x) => x.a.length); }
case 'Traduire une phrase par une expression': { const s = dernier(jetons(q.options[q.correctIndex])); return faux((x) => { const k = dernier(jetons(x)); return k !== s ? `Ce calcul est ${NOM[k]} : c'est l'opération que l'on fait en dernier. Relis le début de la phrase.` : 'La dernière opération est la bonne. Mais relis ce qui la suit dans la phrase : quel nombre, ou quel calcul ?'; }); }
case 'Traduire puis calculer': {
const m = 'C\'est ce qu\'on obtient sans les parenthèses. Relis la phrase : quel calcul doit être fait en premier ?', p = 'C\'est ce qu\'on obtient avec des parenthèses en trop. Relis la phrase : quel calcul doit être fait en premier ?', s = q.statement;
return utiles(q, [/triple/.test(s) ? { a: 3 * a - b, m } : /quotient de la somme/.test(s) ? { a: a + b / c, m } : /par la somme/.test(s) ? { a: a * b + c, m } : /quotient/.test(s) ? { a: (a - b) / c, m: p } : { a: (a + b) * c, m: p }]
.concat(/triple/.test(s) ? [{ a: a - b, m: 'C\'est la différence. La phrase en demande le triple.' }] : /diff/.test(s) ? [{ a: b / c, m: 'C\'est le quotient. Il reste une soustraction à faire.' }] : /du produit/.test(s) ? [{ a: b * c, m: 'C\'est le produit. Il reste une addition à faire.' }] : [{ a: /quotient/.test(s) ? a + b : b + c, m: 'C\'est la somme. Il reste une opération à faire.' }]));
}
case 'Division euclidienne en situation': { const o = (q.statement.match(/dans des (\S+)/) || [])[1]; return utiles(q, [{ a: Math.floor(a / b), m: `C'est le nombre de ${o} que l'on remplit entièrement. Il faut tout répartir : que devient le reste ?` }, { a: a % b, m: 'C\'est le reste de la division. Relis la question.' }]); }
case 'Corriger l\'erreur : priorités opératoires': case 'Corriger l\'erreur : calculer de gauche à droite': return utiles(q, [{ a: Number((q.statement.match(/= (\d+)\$\s*\n\nCe travail/) || [])[1]), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais le calcul depuis la ligne 1.' }]);
case 'Retrouver un nombre manquant': return utiles(q, [{ a: c / a, m: 'C\'est la valeur de toute la parenthèse. Il reste une opération à défaire.' }, { a: c / a + b, m: 'Pour défaire une addition, on soustrait.' }, { a: (c - b) / a, m: 'La dernière opération effectuée est la multiplication : c\'est elle que l\'on défait en premier.' }, { a: c - a - b, m: 'Pour défaire une multiplication, on divise.' }]);
case 'Retrouver un nombre manquant (défi)': { const r = N[3]; return utiles(q, [{ a: (r - a) / b, m: 'C\'est la valeur de toute la parenthèse. Il reste une opération à défaire.' }, { a: (r - a) / b - c, m: 'Pour défaire une soustraction, on additionne.' }, { a: r / (a + b) + c, m: `Tu as additionné $${a}$ et $${b}$ : la multiplication est prioritaire. Défais d'abord l'addition de $${a}$.` }]); }
case 'Problème : une seule expression':
if (/cinéma/.test(q.statement)) { const [n1, p, n2, e, B] = N, tot = n1 * p + n2 * e; return utiles(q, [{ a: B - n1 * p + n2 * e, m: 'Tu as retiré le prix des places adultes, mais ajouté celui des places enfants. On retire toute la dépense : il faut des parenthèses.' }, { a: tot, m: 'C\'est le prix de toutes les places. On demande la somme rendue.' }]); }
if (/fleuriste/.test(q.statement)) return utiles(q, [{ a: a * b + c, m: 'Tu n\'as multiplié que les roses. Chaque bouquet contient aussi des tulipes.' }, { a: b + c, m: 'C\'est le nombre de fleurs d\'un seul bouquet.' }]);
return utiles(q, [{ a: b + c, m: 'C\'est la somme réunie. Il reste à la partager.' }, { a: b + c / a, m: 'Tu n\'as partagé que l\'argent des parents. On partage toute la somme : il faut des parenthèses.' }]);
case 'Problème à plusieurs étapes': { const [n, T0, e, F] = N; return utiles(q, [{ a: T0 + n * e - F, m: 'C\'est ce que paie la classe entière. On demande la part d\'un seul élève.' }, { a: (T0 + n * e) / n, m: 'As-tu tenu compte de l\'argent versé par le foyer ?' }, { a: (T0 - F) / n, m: 'As-tu compté toutes les dépenses, avec les entrées au musée ?' }, { a: (T0 + e - F) / n, m: 'L\'entrée est payée par chaque élève : combien coûtent toutes les entrées ?' }]); }
case 'Quotient avec trait de fraction': return formule(q, [{ a: a * b - c, m: 'C\'est la valeur du haut de la fraction. Il reste à diviser par celle du bas.' }]);
case 'Retrouver le dividende': return utiles(q, [{ a: a * b, m: 'Avec ce nombre, la division tomberait juste. Relis les données : y a-t-il un reste ?' }, { a: a * b - c, m: 'Le reste s\'ajoute au produit : c\'est ce qui dépasse.' }, { a: a * (b + c), m: 'Seul le quotient est multiplié par le diviseur. Le reste s\'ajoute à la fin.' }, { a: a * c + b, m: 'C\'est ce qu\'on obtient en échangeant le quotient et le reste. Relis l\'énoncé.' }]);
case 'Compter les diviseurs': { const k = Number(q.answer); return utiles(q, [{ a: k - 2, m: `As-tu compté $1$ et $${a}$ ? Ce sont aussi des diviseurs.` }, { a: k / 2, m: `Tu as peut-être compté les produits égaux à $${a}$. Chaque produit de deux nombres différents donne deux diviseurs.` }]); }
case 'Placer des parenthèses': { const m = q.statement.match(/\*\*(\d+)\*\*/)[1]; return faux((x) => `Avec les priorités, ce calcul vaut $${lit(jetons(x), RANG)}$, et non $${m}$.`).map((x) => ({ a: new RegExp(`^${x.a.replace(/\$/g, '').replace(/[\\()+]/g, '\\$&')}$`), m: x.m })); }
case 'Défi : compter des multiples': { const u = Math.ceil(b / a), v = Math.floor(c / a); return utiles(q, [{ a: v - u, m: 'Tu as soustrait les deux rangs. Essaie sur un petit exemple : de $3$ à $5$, combien y a-t-il de nombres ?' }, { a: v, m: `C'est le nombre de multiples de $${a}$ entre $1$ et $${c}$. Certains sont trop petits.` }]); }
case 'Défi : même reste dans deux divisions': {
const [u, v, p, d, e] = N, l = []; for (let n = u; n <= v; n++) if ((n % d === p) !== (n % e === p)) l.push({ a: n, m: `Fais les deux divisions : le reste est bon par $${n % d === p ? d : e}$, mais pas par $${n % d === p ? e : d}$.` });
return utiles(q, [{ a: u, m: 'Ce nombre est divisible par les deux nombres : ses deux restes sont nuls.' }].concat(l));
}
default: return /mcq/.test(q.type) ? [] : formule(q);
}
},
familles_5N1() {
return {
1: [
() => {
const [bon, l] = cherche(() => { const x = quatre(rnd(2, 24), rnd(2, 9), rnd(2, 9), pick(['+', '-']), pick(['×', '×', '÷'])), b = pick(x); return [b, melange(x.filter((n) => n !== b))]; }, ([n, x]) => varie(n) && entiers(n) && differents([n, ...x])), [s, u, v] = debut(bon);
return qcm({
title: 'Lire l\'arbre d\'un calcul', skill: 'Passer d\'un arbre à une expression',
statement: `Cet arbre montre l'ordre des calculs, de haut en bas.${arbre(bon)}Quelle expression correspond à cet arbre ?`,
bon: $(bon), faux: l.map((n) => [$(n), `Ce calcul commence par ${$(debut(n))}. Regarde les nombres reliés à la case du haut.`]),
hint1: 'Quelle case remplit-on en premier ? Quels nombres relie-t-elle ?', hint2: `On commence par ${$([s, u, v])}. Faut-il des parenthèses pour que ce calcul passe en premier ?`,
solution: `On commence par la case du haut : ${$([s, u, v])}. On finit par la case du bas, avec le signe $${SIGNE[bon[0]]}$.\n\n${RANG[s] > RANG[bon[0]] ? `Ce premier calcul est déjà prioritaire : il ne faut pas de parenthèses.` : 'Ce premier calcul n\'est pas prioritaire : il faut des parenthèses.'}\n\nL'expression est ${$(bon)}.`
});
},
() => {
const [n, m] = cherche(() => {
const [a, b, c, d] = [rnd(12, 60), rnd(2, 9), rnd(2, 9), rnd(2, 9)], E = 'Il n\'y a pas de parenthèses. Cherche une multiplication ou une division.', P = 'Il y a des parenthèses : on calcule d\'abord ce qu\'elles contiennent.';
return pick([[['+', ['-', a, ['×', b, c]], d], E], [['-', ['×', ['÷', a, b], c], d], 'À priorité égale, on calcule de gauche à droite. Repère d\'abord les multiplications et les divisions.'], [['+', ['-', ['-', a, b], c], d], 'Il n\'y a que des additions et des soustractions : on calcule de gauche à droite.'],
[['+', a, ['×', b, ['-', c, d]]], P], [['-', ['×', ['+', a, b], c], d], P], [['×', b, ['-', a, ['×', c, d]]], 'Commence par l\'intérieur des parenthèses. Il y a deux opérations : laquelle est prioritaire ?'], [['-', a, ['÷', ['+', b, c], d]], P]]);
}, ([x]) => varie(x) && entiers(x) && val(x) > 0);
const J = []; const plat = (x) => { if (!Array.isArray(x)) J.push(x); else { plat(x[1]); J.push(x[0]); plat(x[2]); } }; plat(n);
const [s, u, v] = debut(n), ops = [1, 3, 5].map((i) => [J[i], J[i - 1], J[i + 1]]), bon = ops.find((x) => x.join() === [s, u, v].join());
return qcm({
title: 'Quelle opération faire en premier ?', skill: 'Organiser un calcul',
statement: `On veut calculer :\n\n$$A = ${tex(n)}$$\n\nD'après les règles de priorité, quelle opération fait-on **en premier** ?`,
bon: $(bon), faux: ops.filter((x) => x !== bon).map((x) => [$(x), m]), hint1: 'Y a-t-il des parenthèses ? Des multiplications ou des divisions ?', hint2: m,
solution: `L'ordre est : les parenthèses, puis les multiplications et les divisions, puis les additions et les soustractions. À priorité égale, on va de gauche à droite.\n\nOn commence donc par ${$(bon)}, qui vaut $${val(bon)}$.`
});
},
() => {
const [st, bon, F, w] = cherche(() => {
const [n, p, m, g, x] = [rnd(3, 8), rnd(6, 11), rnd(2, 5), rnd(3, 6), prenom()], tot = g * rnd(5, 12), u = rnd(6, tot - 6), a = rnd(50, 95), j = rnd(3, 6), k0 = rnd(9, 18), k = rnd(4, 8);
return pick([
[`$${n}$ amis vont au cinéma. **Chacun** prend une place à $${p}$ € et une boisson à $${m}$ €. Quel calcul donne le prix total, en euros ?`, ['×', n, ['+', p, m]],
[[['+', ['×', n, p], m], 'Ce calcul ne compte qu\'une seule boisson pour tout le groupe.'], [['+', p, ['×', n, m]], 'Ce calcul ne compte qu\'une seule place pour tout le groupe.'], [['+', ['+', n, p], m], 'Ce calcul ajoute un nombre d\'amis à des euros.']], `Un ami paie $${p} + ${m}$. On multiplie par le nombre d'amis : il faut des parenthèses.`],
[`$${n}$ amis vont au cinéma. Chacun prend une place à $${p}$ €. Ils achètent **un seul** paquet de pop-corn à $${m}$ € pour tous. Quel calcul donne le prix total, en euros ?`, ['+', ['×', n, p], m],
[[['×', n, ['+', p, m]], 'Ce calcul compte un paquet de pop-corn par ami.'], [['+', p, ['×', n, m]], 'Ce calcul multiplie le prix du pop-corn, et ne compte qu\'une place.'], [['+', ['+', n, p], m], 'Ce calcul ajoute un nombre d\'amis à des euros.']], `Les places coûtent $${n} \\times ${p}$. On ajoute une seule fois le pop-corn.`],
[`${x.nom} a $${a}$ €. ${x.il === 'il' ? 'Il' : 'Elle'} achète $${n}$ livres à $${p}$ € l'un. Quel calcul donne la somme qui lui reste, en euros ?`, ['-', a, ['×', n, p]],
[[['×', ['-', a, n], p], 'Ce calcul retire un nombre de livres à des euros.'], [['-', a, ['+', n, p]], 'Plusieurs livres au même prix : leur prix total s\'obtient avec une autre opération.'], [['-', a, p], 'Ce calcul ne compte qu\'un seul livre.']], `Les livres coûtent $${n} \\times ${p}$. On retire cette dépense.`],
[`${x.nom} a $${u + tot}$ images. ${x.il === 'il' ? 'Il' : 'Elle'} en garde $${u}$, puis partage **les autres** entre $${g}$ amis. Quel calcul donne le nombre d'images reçues par chaque ami ?`, ['÷', ['-', u + tot, u], g],
[[['-', u + tot, ['÷', u, g]], 'Ce calcul partage les images gardées. On partage les autres.'], [['-', ['÷', u + tot, g], u], 'Ce calcul partage toutes les images, avant d\'en retirer.'], [['÷', ['+', u + tot, u], g], 'Les images gardées ne sont pas partagées : on ne les ajoute pas.']], `On partage $${u + tot} - ${u}$ images. Cette soustraction se fait avant la division : il faut des parenthèses.`],
[`On mélange $${u}$ oranges et $${tot - u}$ citrons, puis on les range par $${g}$ dans des filets. Quel calcul donne le nombre de filets ?`, ['÷', ['+', u, tot - u], g],
[[['+', u, ['÷', tot - u, g]], 'Ce calcul ne range que les citrons.'], [['+', ['÷', u, g], tot - u], 'Ce calcul ne range que les oranges.'], [['×', ['+', u, tot - u], g], 'Ranger par paquets de même taille, ce n\'est pas répéter une quantité.']], `On range $${u} + ${tot - u}$ fruits. Cette addition se fait avant la division : il faut des parenthèses.`],
[`${x.nom} fait du vélo : $${k0}$ km le lundi, puis $${k}$ km par jour pendant $${j}$ jours. Quel calcul donne la distance totale, en km ?`, ['+', k0, ['×', j, k]],
[[['×', ['+', k0, j], k], 'Ce calcul ajoute des kilomètres et des jours.'], [['×', j, ['+', k0, k]], 'Ce calcul répète aussi la sortie du lundi. Combien de fois a-t-elle lieu ?'], [['+', ['+', k0, j], k], 'Ce calcul ajoute des kilomètres et des jours.']], `Pendant $${j}$ jours, cela fait $${j} \\times ${k}$ km. On ajoute la sortie du lundi.`]
]);
}, ([, b, f]) => varie(b) && entiers(b) && differents([b, ...f.map((x) => x[0])]));
return qcm({
title: 'Quel calcul pour cette situation ?', skill: 'Traduire un problème par une expression', statement: st,
bon: $(bon), faux: F.map(([n, m]) => [$(n), m]), hint1: 'Quelle quantité est répétée ou partagée ? Un seul nombre, ou une somme, ou une différence ?', hint2: `Commence par écrire ${$(debut(bon))}. Que représente ce nombre ?`,
solution: `${w}\n\nLe calcul est ${$(bon)}, qui vaut $${val(bon)}$.`
});
},
() => {
const [n, e] = cherche(() => { const d = rnd(2, 6), c = rnd(2, 6), k = rnd(2, 9), a = rnd(15, 60), b = rnd(3, 12), x = rnd(2, 12); return pick([[['+', ['-', a, b], x], ['-', a, ['+', b, x]]], [['-', ['-', a, b], x], ['-', a, ['-', b, x]]], [['×', ['÷', c * d * k, d], c], ['÷', c * d * k, ['×', d, c]]]]); }, ([x, y]) => varie(x) && entiers(x) && entiers(y) && val(x) !== val(y)), [s, u, z] = n, v = val(u), mul = s === '×';
return exo({
title: 'De gauche à droite', skill: 'Calculer à priorité égale', statement: `Calculer :\n\n$$A = ${tex(n)}$$`, answer: String(val(n)),
hint1: 'Les deux opérations ont la même priorité. Dans quel ordre lit-on ?', hint2: `Commence par ${$(u)}.`,
solution: `Les deux opérations ont la même priorité : on calcule de gauche à droite.\n\n$$\\begin{aligned} A &= ${tex(n)} \\\\ &= ${v} ${SIGNE[s]} ${z} \\\\ &= ${val(n)} \\end{aligned}$$`,
fautes: [{ a: String(val(e)), m: mul ? 'Tu as commencé par la multiplication. Elle n\'est pas prioritaire sur la division : on calcule de gauche à droite.' : `Tu as commencé par le deuxième calcul. Pars de $${n[1][1]}$ et avance de gauche à droite.` }, { a: String(v), m: 'Le premier calcul est juste. Il en reste un à faire.' }]
});
}
],
2: [
() => {
const [o1, o2, lieu, p0, m0] = pick([['une pizza', 'un dessert', 'à la pizzeria', 9, 4], ['une bande dessinée', 'un carnet', 'à la librairie', 10, 3], ['un jeu', 'un badge', 'à la brocante', 7, 2], ['une tarte', 'un jus', 'à la boulangerie', 12, 2]]), [n, p, m] = cherche(() => [rnd(3, 8), p0 + rnd(0, 5), m0 + rnd(0, 2)], ([x, y, z]) => y > z + 1 && differents([['×', x, ['+', y, z]], ['+', ['×', x, y], z], ['+', ['×', x, z], y], ['-', ['×', x, y], z], ['×', x, ['-', y, z]]]) && new Set([x, y, z]).size === 3);
const E = /^une/.test(o1) ? 'une seule' : 'un seul', E2 = /^une/.test(o2) ? 'une seule' : 'un seul', nu = (s) => s.replace(/^une? /, '');
const H = melange([
[['×', n, ['+', p, m]], `$${n}$ amis achètent chacun ${o1} à $${p}$ € et ${o2} à $${m}$ €.`, `Dans cette histoire, les deux objets sont achetés $${n}$ fois.`],
[['+', ['×', n, p], m], `$${n}$ amis achètent chacun ${o1} à $${p}$ €, et ${E2} ${nu(o2)} à $${m}$ € pour tout le groupe.`, `Dans cette histoire, le prix de $${m}$ € n'est payé qu'une fois, en plus du reste.`],
[['+', ['×', n, m], p], `$${n}$ amis achètent chacun ${o2} à $${m}$ €, et ${E} ${nu(o1)} à $${p}$ € pour tout le groupe.`, `Dans cette histoire, le prix de $${p}$ € n'est payé qu'une fois, en plus du reste.`],
[['-', ['×', n, p], m], `$${n}$ amis achètent chacun ${o1} à $${p}$ €. Le groupe a une réduction de $${m}$ € sur le total.`, `Dans cette histoire, on retire $${m}$ € une seule fois, à la fin.`],
[['×', n, ['-', p, m]], `$${n}$ amis achètent chacun ${o1} à $${p}$ €. Chacun a une réduction de $${m}$ €.`, `Dans cette histoire, on retire $${m}$ € à chaque personne.`]
]), [bon, ...autres] = H, pro = autres.sort((x, y) => (y[0][0] === bon[0][0] ? 1 : 0) - (x[0][0] === bon[0][0] ? 1 : 0));
return qcm({
title: 'Quelle histoire pour ce calcul ?', skill: 'Donner du sens à une expression',
statement: `Des amis font des achats ${lieu}. Le prix total, en euros, est donné par :\n\n$$${tex(bon[0])}$$\n\nQuelle histoire correspond à ce calcul ?`,
bon: bon[1], faux: melange(pro.slice(0, 3)).map((h) => [h[1], h[2]]), hint1: 'Quel calcul fait-on en premier ? Que représente ce premier résultat ?', hint2: `On commence par ${$(debut(bon[0]))}, puis on ${{ '×': 'multiplie', '+': 'ajoute', '-': 'retire' }[bon[0][0]]}. Que raconte ce premier résultat ?`,
solution: `On commence par ${$(debut(bon[0]))} : c'est le prix ${bon[0][0] === '×' ? 'payé par une seule personne' : `des $${n}$ objets identiques`}. Ensuite, ${bon[0][0] === '×' ? `on multiplie par $${n}$, le nombre d'amis` : bon[0][0] === '+' ? `on ajoute $${bon[0][2]}$ €, payés une seule fois` : `on retire $${m}$ € une seule fois`}.\n\nL'histoire est : ${bon[1]}`
});
},
() => {
const [bon, l] = cherche(() => { const x = quatre(rnd(6, 40), rnd(2, 9), rnd(2, 9), pick(['+', '-']), pick(['×', '÷'])), b = pick(x); return [b, melange(x.filter((n) => n !== b))]; }, ([n, x]) => varie(n) && entiers(n) && differents([n, ...x]));
const nom = (n, d) => {
if (!Array.isArray(n)) return `${d ? 'de ' : ''}$${n}$`;
const [s, a, b] = n, f = s === '+' || s === '-', mot = { '+': 'somme', '-': 'différence', '×': 'produit', '÷': 'quotient' }[s];
return `${d ? (f ? 'de la' : 'du') : f ? 'la' : 'le'} ${mot} ${s === '+' ? `${nom(a, 1)} et ${nom(b, 1)}` : s === '-' ? `entre ${nom(a)} et ${nom(b)}` : `${nom(a, 1)} par ${nom(b)}`}`;
}, dit = (n) => { const s = nom(n); return s[0].toUpperCase() + s.slice(1); };
return qcm({
title: 'Quelle phrase décrit ce calcul ?', skill: 'Nommer une expression', statement: `Quelle phrase décrit le calcul $${tex(bon)}$ ?`,
bon: dit(bon), faux: l.map((n) => [dit(n), n[0] !== bon[0] ? `Cette phrase décrit ${NOM[n[0]]}. Quelle opération fait-on en dernier dans le calcul ?` : `Le premier mot convient. Mais dans cette phrase, on commence par ${$(debut(n))}. Est-ce le cas dans le calcul ?`]),
hint1: 'Quelle opération fait-on en dernier ? Elle donne le premier mot de la phrase.', hint2: `On commence par ${$(debut(bon))}. Quelle opération reste-t-il à faire ?`,
solution: `On calcule d'abord ${$(debut(bon))}. L'opération effectuée en dernier fait du calcul **${NOM[bon[0]]}**.\n\nLa phrase est : « ${dit(bon)} ».`
});
},
() => {
const [et, l] = cherche(() => {
const x = rnd(3, 12), a = rnd(2, 9), b = rnd(2, 6), c = rnd(2, 9), s = pick(['+', '-']), z = pick(['+', '-']);
return pick([[[x, [s, a], ['×', b], [z, c]], [[z, ['×', [s, x, a], b], c], [z, [s, x, ['×', a, b]], c], ['×', [s, x, a], [z, b, c]], [s, x, ['×', a, [z, b, c]]]]],
[[x, ['×', b], [s, a], ['×', c]], [['×', [s, ['×', x, b], a], c], [s, ['×', x, b], ['×', a, c]], ['×', x, [s, b, ['×', a, c]]], ['×', ['×', x, [s, b, a]], c]]]]);
}, ([, n]) => n.every(entiers) && differents(n));
const M = { '+': (v) => `Ajouter $${v}$.`, '-': (v) => `Soustraire $${v}$.`, '×': (v) => `Multiplier le résultat par $${v}$.` }, bon = l[0];
return qcm({
title: 'Traduire un programme de calcul', skill: 'Écrire un programme en une seule expression',
statement: `Voici un programme de calcul.\n\n- Choisir le nombre $${et[0]}$.\n${et.slice(1).map(([s, v], i) => `- ${i === 0 && s === '×' ? `Multiplier ce nombre par $${v}$.` : M[s](v)}`).join('\n')}\n\nQuelle expression traduit ce programme ?`,
bon: $(bon), faux: melange(l.slice(1)).map((n) => [$(n), `Dans cette expression, on commence par ${$(debut(n))}, et on finit par une ${{ '+': 'addition', '-': 'soustraction', '×': 'multiplication' }[n[0]]}. Compare avec chaque étape du programme.`]),
hint1: 'Quelle étape fait-on en premier ? Est-elle prioritaire dans une expression sans parenthèses ?', hint2: '« Multiplier le résultat » : on multiplie tout ce qui a été calculé avant.',
solution: `On suit les étapes. Ce qui est calculé avant « Multiplier **le résultat** » doit être regroupé : il faut des parenthèses.\n\nL'expression est ${$(bon)}, qui vaut $${val(bon)}$.`
});
},
() => {
const R0 = pick([20, 50, 100, 100, 100, 200]), d = rnd(1, 3) + 1, plus = Math.random() < 0.5, k = cherche(() => rnd(6, 45), (x) => x % 10 && x !== d && x * d !== R0 && x * d !== R0 - d && x * d !== R0 + d), m = plus ? R0 + d : R0 - d, x = prenom(), mot = plus ? 'ajouter' : 'retirer';
return exo({
title: 'Corriger un calcul fait avec un nombre rond', skill: 'Utiliser la distributivité pour calculer de tête',
statement: `Pour calculer $${k} \\times ${m}$ de tête, ${x.nom} remplace $${m}$ par $${R0}$ et trouve $${k} \\times ${R0} = ${nb(k * R0)}$.\n\nQuel nombre faut-il ensuite ${mot} pour obtenir le résultat exact ?`, answer: String(k * d),
hint1: `Quel est l'écart entre $${m}$ et $${R0}$ ? Combien de fois cet écart est-il compté ?`, hint2: `$${k} \\times ${m} = ${k} \\times (${R0} ${plus ? '+' : '-'} ${d})$. Distribue $${k}$.`,
solution: `$${m} = ${R0} ${plus ? '+' : '-'} ${d}$. On distribue :\n\n$$\\begin{aligned} & ${k} \\times (${R0} ${plus ? '+' : '-'} ${d}) \\\\ &= ${k} \\times ${R0} ${plus ? '+' : '-'} ${k} \\times ${d} \\\\ &= ${nb(k * R0)} ${plus ? '+' : '-'} ${k * d} = ${nb(k * m)} \\end{aligned}$$\n\nIl faut ${mot} $${k * d}$.`,
fautes: [{ a: String(d), m: `C'est l'écart entre $${m}$ et $${R0}$. Mais cet écart est multiplié, lui aussi.` }, { a: String(k), m: `Avec ce nombre, on corrige un écart de $1$. L'écart entre $${m}$ et $${R0}$ est-il $1$ ?` }, { a: String(k * m), m: 'C\'est le résultat exact de la multiplication. On demande seulement la correction à faire.' }]
});
}
],
3: [
() => {
const p = (n) => (Array.isArray(n) ? `(${n[1]} ${SIGNE[n[0]]} ${n[2]})` : n), ligne = ([s, a, b]) => `$${p(a)} ${SIGNE[s]} ${p(b)}$`;
const l = cherche(() => {
const [a, b, c, d] = [rnd(20, 60), rnd(5, 9), rnd(2, 4), rnd(2, 6)];
const OUI = [[['+', a, ['×', b, c]], 'la multiplication est déjà prioritaire'], [['-', ['×', a, c], b], 'la multiplication est déjà prioritaire'], [['-', a, ['÷', b * d, d]], 'la division est déjà prioritaire'], [['+', ['-', a, b], c], 'on calcule déjà de gauche à droite'], [['×', ['÷', d * c * 2, d], c], 'on calcule déjà de gauche à droite'], [['+', a, ['+', b, c]], 'dans une somme, on peut regrouper les termes comme on veut']];
const NON = [[['-', a, ['+', b, c]], `sans elles, on ajouterait $${c}$ au lieu de le retirer`], [['-', a, ['-', b, c]], `sans elles, on retirerait aussi $${c}$`], [['×', ['+', a, b], c], 'sans elles, on commencerait par la multiplication'], [['×', c, ['-', b, d]], 'sans elles, on commencerait par la multiplication'], [['÷', a * d, ['×', d, c]], 'sans elles, on commencerait par la division'], [['÷', [ '+', b * d, c * d], d], 'sans elles, on commencerait par la division']];
const k = rnd(1, 3);
return melange(tire(OUI, k).map(([n, m]) => ({ n, v: true, m })).concat(tire(NON, 4 - k).map(([n, m]) => ({ n, v: false, m }))));
}, (x) => x.every((y) => entiers(y.n)));
return multi({
titre: 'Des parenthèses utiles ou inutiles ?', competence: 'Savoir quand les parenthèses sont nécessaires', sujet: 'Dans certains de ces calculs, on peut effacer les parenthèses **sans changer le résultat**.', question: 'Quels sont ces calculs ?',
propositions: l.map(({ n, v, m }) => ({ t: ligne(n), v, p: v ? `On peut les effacer : ${m}.` : `Il faut les garder : ${m}.` })),
indice: 'Pour chaque calcul, imagine-le sans parenthèses : par quoi commencerait-on ?', indice2: 'Attention à une parenthèse placée après un signe $-$ ou après un signe $\\div$ : calcule avec, puis sans.'
});
},
() => {
const [st, n, parts, autre] = pick([
() => { const [n1, p1, n2, p2] = [rnd(3, 8), rnd(12, 19), rnd(2, 6), rnd(7, 11)], x = ['×', n1, p1], y = ['×', n2, p2], s = ['+', x, y], B = 10 * Math.ceil((val(s) + 5) / 10) + pick([0, 20, 50]);
return [`Un club dispose de $${B}$ €. Il achète $${n1}$ maillots à $${p1}$ € l'un et $${n2}$ ballons à $${p2}$ € l'un.`, ['-', B, s], [[x, 'Le prix de tous les maillots'], [y, 'Le prix de tous les ballons'], [s, 'La dépense totale du club'], [['-', B, s], 'La somme qui reste au club']]]; },
() => { const e = rnd(20, 29), c = rnd(6, 15), p = rnd(4, 9), x = ['×', e, p], s = ['+', e * c, x]; return [`Une classe de $${e}$ élèves visite un château. Le car coûte $${e * c}$ € pour toute la classe. L'entrée coûte $${p}$ € par élève.`, ['÷', s, e], [[x, 'Le prix de toutes les entrées'], [s, 'Le prix total de la sortie'], [['÷', s, e], 'Le prix de la sortie pour un élève']], 'Le prix du car pour un élève']; },
() => { const [r, t, s0, m] = [rnd(5, 9), rnd(6, 12), rnd(3, 5), rnd(7, 19)], u = ['+', t, s0], v = ['×', r, u]; return [`Un jardinier plante $${r}$ rangées. Dans chaque rangée, il met $${t}$ salades et $${s0}$ choux. Les limaces mangent $${m}$ plants.`, ['-', v, m], [[u, 'Le nombre de plants dans une rangée'], [v, 'Le nombre de plants mis en terre'], [['-', v, m], 'Le nombre de plants qui restent']], 'Le nombre de salades mises en terre']; }
])(), k = rnd(0, parts.length - 1), [bn, bt] = parts[k];
const F = parts.filter((x, i) => i !== k).map(([m, s]) => [s, `Cette quantité se calcule avec ${$(m)}. Ce n'est pas le morceau demandé.`]).concat(autre ? [[autre, 'Aucun morceau de cette expression ne donne cette quantité. Relis ce que représente chaque nombre.']] : []);
return qcm({
title: 'Que représente ce morceau de calcul ?', skill: 'Donner du sens à une expression',
statement: `${st} On écrit l'expression :\n\n$$${tex(n)}$$\n\nQue représente ${k === parts.length - 1 ? 'la valeur de **toute** cette expression' : `le morceau $${tex(bn)}$`} ?`,
bon: bt, faux: F, hint1: 'Retrouve chaque nombre dans l\'histoire. Que compte-t-il ?', hint2: `Quelle est la dernière opération de ce calcul ? Elle fait de lui ${NOM[bn[0]]}.`,
solution: `On suit l'ordre des calculs :\n${parts.map(([m, s]) => `- ${$(m)} : ${s[0].toLowerCase()}${s.slice(1)} ;`).join('\n').replace(/ ;$/, '.')}\n\nLa réponse est : **${bt[0].toLowerCase()}${bt.slice(1)}**.`
});
},
() => {
const [x, e] = cherche(() => { const s = pick(['+', '-']), z = pick(['+', '-']); return [rnd(3, 20), pick([[[s, rnd(2, 9)], ['×', rnd(2, 6)], [z, rnd(2, 15)]], [['×', rnd(2, 6)], [s, rnd(2, 15)], ['÷', rnd(2, 5)]]])]; }, ([v, l]) => { const V = [v]; for (const [s, a] of l) V.push(fait(s, V[V.length - 1], a)); return V.every((y) => Number.isInteger(y) && y > 0) && V[3] !== v; });
const V = [x]; for (const [s, a] of e) V.push(fait(s, V[V.length - 1], a));
const INV = { '+': '-', '-': '+', '×': '÷', '÷': '×' }, y = fait(INV[e[2][0]], V[3], e[2][1]), mauvais = V.length && e.slice().reverse().reduce((v, [s, a]) => fait(s, v, a), V[3]), ordre = e.reduce((v, [s, a]) => fait(INV[s], v, a), V[3]);
let s = ''; const bx = (i, t, c) => rect(92 * i, 0, 42, 34, { fond: c, c, w: 2 }) + T(92 * i + 21, 23, t, { g: 700 });
for (let i = 0; i < 4; i++) { s += bx(i, i === 0 ? '?' : i === 3 ? V[3] : '…', i === 0 ? C.orange : C.bleu); if (i < 3) s += fleche([92 * i + 45, 17], [92 * i + 89, 17]) + T(92 * i + 67, 5, `${e[i][0] === '-' ? '−' : e[i][0]} ${e[i][1]}`, { t: 14 }); }
const bon = utilesA(x, [[mauvais, 'Tu as refait les mêmes opérations. Pour remonter, on fait l\'opération contraire à chaque étape.'], [ordre, 'Tu as bien pris les opérations contraires. Mais on remonte en commençant par la dernière étape du programme.'], [V[1], 'Il reste une étape à remonter, la première du programme.'], [V[2], 'Tu n\'as remonté que la dernière étape du programme. Continue.']]);
return exo({
title: 'Remonter un programme de calcul', skill: 'Retrouver un nombre de départ',
statement: `On choisit un nombre, puis on suit ce programme de calcul.${fig(`Programme de calcul. Départ : nombre inconnu. Étapes : ${e.map(([z, a]) => `${z === '-' ? '−' : z} ${a}`).join(', puis ')}. Résultat : ${V[3]}.`, s)}On obtient $${V[3]}$. Quel nombre a-t-on choisi au départ ?`, answer: String(x),
hint1: 'Pars du résultat, à droite. Quelle est la dernière opération du programme ? Comment la défaire ?', hint2: `Avant la dernière étape, on avait $${V[3]} ${SIGNE[INV[e[2][0]]]} ${e[2][1]} = ${y}$.`,
solution: `On remonte de droite à gauche, avec l'opération contraire à chaque étape :\n- $${V[3]} ${SIGNE[INV[e[2][0]]]} ${e[2][1]} = ${V[2]}$ ;\n- $${V[2]} ${SIGNE[INV[e[1][0]]]} ${e[1][1]} = ${V[1]}$ ;\n- $${V[1]} ${SIGNE[INV[e[0][0]]]} ${e[0][1]} = ${x}$.\n\nLe nombre de départ est $${x}$. On peut le vérifier en suivant le programme.`, fautes: bon
});
},
() => {
const t = cherche(() => { const A = pick([20, 30, 40, 50]), B = rnd(3, 9), D = pick([50, 60, 80, 100]), d = () => pick([-2, -1, 1, 2]) / 10, a = rond(A + d()), b = rond(B + d()), plus = Math.random() < 0.6; return { A, B, D: plus ? D : D + A * B, a, b, c: rond((plus ? D : D + A * B) + d() * 3), s: plus ? '+' : '-' }; }, ({ a, b, c, s }) => { const p = a * b, e = s === '+' ? p + c : c - p; const l = [e, s === '+' ? a * (b + c) : (c - a) * b, s === '+' ? p / 10 + c : c - p / 10, s === '+' ? p * 10 + c : c]; return l.every((x, i) => l.every((y, j) => i === j || x / y > 1.35 || y / x > 1.35)); });
const { A, B, D, a, b, c, s } = t, n = s === '+' ? ['+', ['×', a, b], c] : ['-', c, ['×', a, b]], p = a * b, r = s === '+' ? A * B + D : D - A * B;
const v2 = (x) => `$${nb(Math.round(x * 100) / 100)}$`;
return qcm({
title: 'Quel résultat est possible ?', skill: 'Contrôler un résultat par un ordre de grandeur',
statement: `Une calculatrice affiche le résultat exact de ce calcul :\n\n$$${tex(n)}$$\n\nSans le poser, quel est ce résultat ?`, bon: v2(val(n)),
faux: [[v2(s === '+' ? a * (b + c) : (c - a) * b), 'C\'est l\'ordre de grandeur obtenu en commençant par l\'addition ou la soustraction. La multiplication est prioritaire.'], [v2(s === '+' ? p / 10 + c : c - p / 10), `Calcule $${A} \\times ${B}$ : le produit a-t-il la bonne taille ?`], [v2(s === '+' ? p * 10 + c : c + p), s === '+' ? `Calcule $${A} \\times ${B}$ : le produit a-t-il la bonne taille ?` : 'Regarde le signe : on retire le produit. Le résultat peut-il dépasser le premier nombre ?']],
hint1: 'Remplace chaque nombre par un nombre entier proche, facile à calculer.', hint2: `$${nb(a)}$ est proche de $${A}$, et $${nb(b)}$ est proche de $${B}$. Commence par le produit.`,
solution: `On remplace par des nombres proches, sans oublier que la multiplication est prioritaire :\n\n$${A} \\times ${B} = ${A * B}$, puis $${s === '+' ? `${A * B} + ${D}` : `${D} - ${A * B}`} = ${r}$.\n\nLe résultat est proche de $${r}$ : c'est ${v2(val(n))}.`
});
}
],
4: [
() => {
const mode = pick(['max', 'min', 'moins']), [a, b, c] = cherche(() => tire([2, 3, 4, 5, 6, 7, 8, 9, 10], 3).sort((x, y) => x - y), ([x, y, z]) => mode !== 'min' || x * y + z !== x * z + y), s = mode === 'moins' ? '-' : '+', M = melange([a, b, c]), tous = [];
for (const [x, y, z] of [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]]) tous.push([s, ['×', x, y], z], ['×', [s, x, y], z], [s, z, ['×', x, y]]);
const V = tous.filter((n) => entiers(n)), best = V.reduce((x, y) => ((mode === 'min' ? val(y) < val(x) : val(y) > val(x)) ? y : x)), r = val(best), mot = mode === 'min' ? 'petit' : 'grand';
const autres = [...new Set(V.map(val))].filter((x) => x !== r).map(String);
return exo({
title: 'Le plus grand ou le plus petit résultat', skill: 'Chercher et organiser des essais',
statement: `On dispose des nombres $${M[0]}$, $${M[1]}$ et $${M[2]}$. On utilise chaque nombre **une fois**, le signe $${s}$ une fois et le signe $\\times$ une fois. On choisit l'ordre, et on peut mettre des parenthèses.\n\nQuel est le plus **${mot}** résultat que l'on peut obtenir ?`, answer: String(r),
hint1: 'Fais plusieurs essais, avec et sans parenthèses. Quels nombres vaut-il mieux multiplier ?', hint2: mode === 'max' ? 'Avec des parenthèses, un nombre multiplie les deux autres. Lequel choisir ?' : mode === 'min' ? 'Quels nombres vaut-il mieux multiplier entre eux pour que le produit reste petit ?' : 'On veut un grand produit, et retirer le moins possible.',
solution: `${mode === 'max' ? `Avec des parenthèses, les deux autres nombres sont multipliés tous les deux : on choisit le plus grand multiplicateur, $${c}$. On compare avec $${b} \\times ${c} + ${a} = ${b * c + a}$, qui est plus petit.` : mode === 'min' ? `On multiplie les deux plus petits nombres, $${a}$ et $${b}$, puis on ajoute $${c}$ une seule fois. Avec des parenthèses, on obtient au mieux $${a} \\times (${b} + ${c}) = ${a * (b + c)}$, qui est plus grand.` : `On multiplie les deux plus grands nombres, $${b}$ et $${c}$, puis on retire $${a}$ une seule fois. Avec des parenthèses, on obtient au mieux $${c} \\times (${b} - ${a}) = ${c * (b - a)}$ ou $${b} \\times (${c} - ${a}) = ${b * (c - a)}$, plus petits.`}\n\nLe plus ${mot} résultat est ${$(best)}, égal à $${r}$.`,
fautes: [{ a: autres, m: `On peut obtenir ce résultat, mais il en existe un plus ${mot}. Change de place les nombres ou les parenthèses.` }, { a: [a + b + c, a * b * c].map(String).filter((x) => !autres.includes(x) && x !== String(r)), m: `Il faut utiliser les deux signes, $${s}$ et $\\times$, une fois chacun.` }]
});
},
() => {
const [a, b, c] = cherche(() => { const x = rnd(2, 9); return [x, rnd(2, 6), Math.random() < 0.5 ? x : rnd(2, 12)]; }, ([x, y, z]) => x * y - z > 0 && x * y - z !== z && x * y - z !== z - x), P = prenoms(2), D = a * b - c;
return exo({
title: 'Deux programmes, un nombre inconnu', skill: 'Raisonner avec la distributivité',
statement: `${P[0].nom} et ${P[1].nom} choisissent **le même nombre**, sans nous le dire.\n\n- ${P[0].nom} ajoute $${a}$, puis multiplie le résultat par $${b}$.\n- ${P[1].nom} multiplie le nombre par $${b}$, puis ajoute $${c}$ au résultat.\n\nQuel est l'écart entre leurs deux résultats ?`, answer: String(D),
hint1: 'Essaie avec un nombre de départ, puis avec un autre. Que remarques-tu ?', hint2: `Distribue : $(\\square + ${a}) \\times ${b} = \\square \\times ${b} + ${a} \\times ${b}$.`,
solution: `On note $\\square$ le nombre choisi. ${P[0].nom} obtient :\n\n$$(\\square + ${a}) \\times ${b} = \\square \\times ${b} + ${a * b}$$\n\n${P[1].nom} obtient $\\square \\times ${b} + ${c}$.\n\nLe produit $\\square \\times ${b}$ est le même. L'écart est donc $${a * b} - ${c} = ${D}$, quel que soit le nombre choisi.`,
fautes: [{ a: '0', m: 'Les deux programmes ne donnent pas le même résultat. Essaie avec un nombre simple, par exemple $1$.' }, { a: String(a * b), m: `C'est ce que ${P[0].nom} obtient en plus de $\\square \\times ${b}$. Et l'autre programme, qu'ajoute-t-il ?` }].concat(a !== c ? [{ a: String(Math.abs(a - c)), m: `$${a}$ est ajouté avant la multiplication : il est multiplié, lui aussi.` }] : [], [{ a: String(a * b + c), m: 'Un écart se calcule avec une soustraction, pas avec une addition.' }]).filter((f) => f.a !== String(D))
});
},
() => {
const [m, n] = cherche(() => { const l = rnd(4, 7), r = rnd(2, l - 2); return [melange(Array.from({ length: l }, (_, i) => (i < r ? 'R' : 'B'))), rnd(38, 120)]; }, ([l, k]) => { const f = l.slice(0, k % l.length).filter((x) => x === 'R').length, r = l.filter((x) => x === 'R').length, i = l.length; return k % i > 1 && f > 0 && f < r && k % i - f > 0 && k % i - f < i - r && [2, 3].every((d) => i % d || l.some((x, j) => x !== l[(j + d) % i])); });
const k = m.length, q = Math.floor(n / k), z = n % k, coul = pick(['R', 'B']), mot = coul === 'R' ? 'rouges' : 'bleues', r = m.filter((x) => x === coul).length, f = m.slice(0, z).filter((x) => x === coul).length, D = q * r + f;
const e = 300 / (2 * k - 1 + 1), R1 = Math.min(13, e / 2 - 1);
const dessin = m.concat(m).map((x, i) => cercle(i * e, 0, R1, { fond: x === 'R' ? C.rouge : C.bleu, c: x === 'R' ? C.rouge : C.bleu, w: 2 }) + T(i * e, 5, x, { t: 13, g: 700 })).join('') + L((k - 0.5) * e, -22, (k - 0.5) * e, 22, { c: C.gris, d: '4 4' });
return exo({
title: 'Un motif de perles', skill: 'Utiliser la division euclidienne dans un problème',
statement: `Sur un fil, on enfile des perles rouges (R) et bleues (B). Le même motif de $${k}$ perles se répète toujours. En voici le début, avec deux motifs :${fig(`Début du fil, perles dans l'ordre : ${m.concat(m).join(', ')}. Un trait en pointillés sépare les deux motifs.`, dessin)}On enfile $${n}$ perles en tout. Combien y a-t-il de perles **${mot}** ?`, answer: String(D),
hint1: `Combien de motifs entiers y a-t-il dans $${n}$ perles ? Que faire des dernières perles ?`, hint2: `$${n} = ${k} \\times ${q} + ${z}$. Dans un motif entier, il y a $${r}$ perles ${mot}.`,
solution: `La division euclidienne de $${n}$ par $${k}$ s'écrit $${n} = ${k} \\times ${q} + ${z}$.\n\nIl y a $${q}$ motifs entiers, avec $${r}$ perles ${mot} chacun : $${q} \\times ${r} = ${q * r}$.\n\nLes $${z}$ dernières perles sont le début du motif : on y compte $${f}$ ${pl(f, 'perle', 'perles')} ${pl(f, mot.slice(0, -1), mot)}.\n\nEn tout : $${q * r} + ${f} = ${D}$ perles ${mot}.`,
fautes: [{ a: String(q * r), m: 'C\'est le nombre de perles de cette couleur dans les motifs entiers. Regarde aussi les dernières perles.' }, { a: String((q + 1) * r), m: 'Tu as compté le dernier motif en entier. Est-il complet ?' }, { a: String(n - D), m: 'C\'est le nombre de perles de l\'autre couleur. Relis la question.' }, { a: String(q), m: 'C\'est le nombre de motifs entiers. Combien de perles de cette couleur dans chacun ?' }, { a: String(q * r + z), m: 'Les dernières perles ne sont pas toutes de la couleur demandée. Regarde le début du motif.' }].filter((x, i, l) => x.a !== String(D) && l.findIndex((y) => y.a === x.a) === i)
});
}
]
};
}
});
function utilesA(bon, l) {
const vu = new Set([bon]);
return l.filter(([x]) => Number.isInteger(x) && x > 0 && !vu.has(x) && vu.add(x)).map(([x, m]) => ({ a: String(x), m }));
}
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N1"] = "0fbc98";
