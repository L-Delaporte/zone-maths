// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N3(tier = 1, mastery = 0) {
return this._h5_run('5N3', tier, mastery);
},
_h5_spec5N3({ st, m }) {
return [
[/numérateur manquant$/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}\s*=\s*\\frac\{x\}\{(\d+)\}/); return f[0] ? `Écris $\\frac{${f[1]} \\times ${f[3] / f[2]}}{${f[2]} \\times ${f[3] / f[2]}}$ et calcule le numérateur.` : null; }],
[/dénominateur manquant$/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}\s*=\s*\\frac\{(\d+)\}\{x\}/); return f[0] ? `Écris $\\frac{${f[1]} \\times ${f[3] / f[1]}}{${f[2]} \\times ${f[3] / f[1]}}$ et calcule le dénominateur.` : null; }],
[/Comparer une fraction à 1/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}/); return f[0] ? `Ici, compare le numérateur $${f[1]}$ et le dénominateur $${f[2]}$ : lequel est le plus grand ?` : null; }],
[/Coefficient multiplicateur entre fractions/, () => { const f = [...st.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)]; return f.length >= 2 ? `Cherche le nombre $k$ tel que $${f[0][1]} \\times k = ${f[1][1]}$.` : null; }],
[/Comparaison de fractions de même dénominateur/, () => { const f = [...st.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)]; return f.length >= 2 ? `Le dénominateur commun est $${f[0][2]}$ : compare seulement les numérateurs $${f[0][1]}$ et $${f[1][1]}$.` : null; }],
[/Addition à trou/, () => { const f = m(/\\frac\{(\d+)\}\{\d+\}\s*\+\s*\\frac\{x\}\{\d+\}\s*=\s*\\frac\{(\d+)\}/); return f[0] ? `Cherche le nombre qui, ajouté à $${f[1]}$, donne $${f[2]}$.` : null; }]
];
},
_h5_fr(n, d) {
return `\\frac{${n}}{${d}}`;
},
_h5_old5N3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['missing_num', 'missing_den', 'simplify', 'decimal_val', 'factor', 'compare_same_den', 'compare_to_one']);
if (subType === 'missing_num') {
let num, den;
do { num = this.randInt(2, 6); den = this.randInt(3, 8); } while (num % den === 0);
const k = this.randInt(2, 5);
const bigNum = num * k;
const bigDen = den * k;
return {
chapterId: '5N3',
tier: 1,
title: "Fractions égales : trouver le numérateur manquant",
statement: `Compléter l'égalité de fractions pour trouver le nombre manquant $x$ :\n$$\\frac{${num}}{${den}} = \\frac{x}{${bigDen}}$$`,
type: "exact",
answer: String(bigNum),
hint1: `Remarque que le dénominateur est multiplié par $${k}$ ($${den} \\times ${k} = ${bigDen}$). Multiplie aussi le numérateur par $${k}$.`,
solution: `$$\\frac{${num} \\times ${k}}{${den} \\times ${k}} = \\frac{${bigNum}}{${bigDen}} \\implies x = ${bigNum}$$`
};
} else if (subType === 'missing_den') {
let num, den;
do { num = this.randInt(2, 6); den = this.randInt(3, 8); } while (num % den === 0);
const k = this.randInt(2, 5);
const bigNum = num * k;
const bigDen = den * k;
return {
chapterId: '5N3',
tier: 1,
title: "Fractions égales : trouver le dénominateur manquant",
statement: `Compléter l'égalité de fractions pour trouver le nombre manquant $x$ :\n$$\\frac{${num}}{${den}} = \\frac{${bigNum}}{x}$$`,
type: "exact",
answer: String(bigDen),
hint1: `Remarque que le numérateur a été multiplié par $${k}$ ($${num} \\times ${k} = ${bigNum}$). Multiplie aussi le dénominateur par $${k}$.`,
solution: `$$\\frac{${num} \\times ${k}}{${den} \\times ${k}} = \\frac{${bigNum}}{${bigDen}} \\implies x = ${bigDen}$$`
};
} else if (subType === 'simplify') {
const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7]];
const [a, b] = this.randChoice(pairs);
const k = this.randChoice([2, 3, 4, 5]);
const bigNum = a * k;
const bigDen = b * k;
return {
chapterId: '5N3',
tier: 1,
title: "Simplification de fraction",
statement: `**Pour aller plus loin** : simplifier au maximum la fraction suivante pour la rendre irréductible (on ne peut plus la simplifier ensuite) :\n$$F = \\frac{${bigNum}}{${bigDen}}$$`,
type: "exact",
answer: `${a}/${b}`,
hint1: `Trouve un diviseur commun au numérateur et au dénominateur (ici $${k}$). Divise en haut et en bas par $${k}$.`,
solution: `$$F = \\frac{${bigNum} \\div ${k}}{${bigDen} \\div ${k}} = \\frac{${a}}{${b}}$$`
};
} else if (subType === 'decimal_val') {
const decimals = [
{ num: 1, den: 2, ans: "0,5" },
{ num: 3, den: 2, ans: "1,5" },
{ num: 7, den: 2, ans: "3,5" },
{ num: 1, den: 4, ans: "0,25" },
{ num: 3, den: 4, ans: "0,75" },
{ num: 1, den: 5, ans: "0,2" },
{ num: 2, den: 5, ans: "0,4" },
{ num: 3, den: 5, ans: "0,6" },
{ num: 6, den: 5, ans: "1,2" },
{ num: 7, den: 10, ans: "0,7" },
{ num: 13, den: 10, ans: "1,3" }, { num: 9, den: 2, ans: "4,5" }, { num: 5, den: 4, ans: "1,25" }, { num: 7, den: 4, ans: "1,75" }, { num: 4, den: 5, ans: "0,8" }, { num: 8, den: 5, ans: "1,6" }, { num: 9, den: 5, ans: "1,8" }, { num: 9, den: 10, ans: "0,9" }
];
const item = this.randChoice(decimals);
return {
chapterId: '5N3',
tier: 1,
title: "Écriture décimale d'une fraction",
statement: `Donner l'écriture décimale exacte du quotient :\n$$Q = \\frac{${item.num}}{${item.den}}$$`,
type: "exact",
answer: item.ans,
hint1: `Effectue la division décimale de $${item.num}$ par $${item.den}$ ($${item.num} \\div ${item.den}$).`,
solution: `$$Q = \\frac{${item.num}}{${item.den}} = ${item.num} \\div ${item.den} = ${item.ans.replace(',', '{,}')}$$`
};
} else if (subType === 'factor') {
let num, den;
do { num = this.randInt(2, 5); den = this.randInt(3, 7); } while (num % den === 0);
const k = this.randInt(2, 6);
const bigNum = num * k;
const bigDen = den * k;
return {
chapterId: '5N3',
tier: 1,
title: "Coefficient multiplicateur entre fractions égales",
statement: `Par quel nombre $k$ a-t-on multiplié le numérateur et le dénominateur de $\\frac{${num}}{${den}}$ pour obtenir $\\frac{${bigNum}}{${bigDen}}$ ?`,
type: "exact",
answer: String(k),
hint1: `Calcule $${bigNum} \\div ${num}$ ou $${bigDen} \\div ${den}$.`,
solution: `$$${num} \\times ${k} = ${bigNum} \\quad \\text{et} \\quad ${den} \\times ${k} = ${bigDen} \\implies k = ${k}$$`
};
} else if (subType === 'compare_same_den') {
const d = this.randInt(4, 12);
let a;
do { a = this.randInt(1, d + 3); } while (a === d);
let b;
do { b = this.randInt(1, d + 3); } while (a === b || b === d);
const askMax = Math.random() < 0.5;
const targetNum = askMax ? Math.max(a, b) : Math.min(a, b);
const label = askMax ? "la plus grande" : "la plus petite";
const correctFrac = `$\\frac{${targetNum}}{${d}}$`;
const opts = [`$\\frac{${a}}{${d}}$`, `$\\frac{${b}}{${d}}$`];
return {
chapterId: '5N3',
tier: 1,
title: `Comparaison de fractions de même dénominateur (${label})`,
statement: `Entre les deux fractions $\\frac{${a}}{${d}}$ et $\\frac{${b}}{${d}}$ :\n**Quelle est ${label} fraction ?**`,
type: "mcq",
options: opts,
answer: correctFrac,
correctIndex: opts.indexOf(correctFrac),
hint1: "Lorsque deux fractions ont le même dénominateur positif, la plus grande est celle qui a le plus grand numérateur.",
solution: `Comme $${d} > 0$ et $${Math.min(a, b)} < ${Math.max(a, b)}$, on a $\\frac{${Math.min(a, b)}}{${d}} < \\frac{${Math.max(a, b)}}{${d}}$.\n${label.charAt(0).toUpperCase() + label.slice(1)} fraction est donc **$\\frac{${targetNum}}{${d}}$**.`
};
} else {
const d = this.randInt(3, 11);
const typeChoice = this.randChoice(['inf', 'sup', 'eq']);
let n, correctOpt;
if (typeChoice === 'inf') {
n = this.randInt(1, d - 1);
correctOpt = `Strictement inférieure à 1 (${n}/${d} < 1)`;
} else if (typeChoice === 'sup') {
n = d + this.randInt(1, 5);
correctOpt = `Strictement supérieure à 1 (${n}/${d} > 1)`;
} else {
n = d;
correctOpt = `Égale à 1 (${n}/${d} = 1)`;
}
const opts = [
`Strictement inférieure à 1 (${n}/${d} < 1)`,
`Égale à 1 (${n}/${d} = 1)`,
`Strictement supérieure à 1 (${n}/${d} > 1)`
];
return {
chapterId: '5N3',
tier: 1,
title: "Comparer une fraction à 1",
statement: `La fraction $\\frac{${n}}{${d}}$ est-elle inférieure à 1, égale à 1 ou supérieure à 1 ?`,
type: "mcq",
options: opts,
answer: correctOpt,
correctIndex: opts.indexOf(correctOpt),
hint1: "Si le numérateur est plus petit que le dénominateur, la fraction est < 1. S'ils sont égaux, elle est = 1. Si le numérateur est plus grand, elle est > 1.",
solution: `On compare les deux termes de la fraction : $${n} ${n < d ? '<' : (n > d ? '>' : '=')} ${d}$, donc $\\frac{${n}}{${d}} ${n < d ? '<' : (n > d ? '>' : '=')} 1$.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['add_same', 'sub_same', 'missing_term', 'add_three', 'int_add_frac']);
if (subType === 'add_same') {
const d = this.randInt(5, 12);
const a = this.randInt(1, Math.min(6, d - 1));
const b = this.randInt(1, Math.min(6, d - 1));
const sum = a + b;
const [sN, sD] = this.simplifyFraction(sum, d);
return {
chapterId: '5N3',
tier: 2,
title: "Addition de fractions de même dénominateur",
statement: `Calculer sous forme de fraction :\n$$S = \\frac{${a}}{${d}} + \\frac{${b}}{${d}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 3/5",
hint1: `Les dénominateurs sont identiques ($${d}$). Additionne simplement les numérateurs $${a} + ${b}$.`,
solution: `$$S = \\frac{${a} + ${b}}{${d}} = \\frac{${sum}}{${d}} = ${this.formatFraction(sum, d)}$$`
};
} else if (subType === 'sub_same') {
const d = this.randInt(5, 12);
const b = this.randInt(1, Math.min(5, d - 1));
let a;
do { a = b + this.randInt(1, 6); } while (a === d);
const diff = a - b;
const [sN, sD] = this.simplifyFraction(diff, d);
return {
chapterId: '5N3',
tier: 2,
title: "Soustraction de fractions de même dénominateur",
statement: `Calculer sous forme de fraction :\n$$D = \\frac{${a}}{${d}} - \\frac{${b}}{${d}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 2/7",
hint1: `Les dénominateurs sont identiques ($${d}$). Soustrais les numérateurs $${a} - ${b}$.`,
solution: `$$D = \\frac{${a} - ${b}}{${d}} = \\frac{${diff}}{${d}} = ${this.formatFraction(diff, d)}$$`
};
} else if (subType === 'missing_term') {
const d = this.randInt(5, 12);
const a = this.randInt(1, Math.min(6, d - 1));
let missing;
do { missing = this.randInt(1, 6); } while (a + missing === d);
const total = a + missing;
return {
chapterId: '5N3',
tier: 2,
title: "Addition à trou de fractions",
statement: `Trouver la valeur du numérateur manquant $x$ pour vérifier l'égalité :\n$$\\frac{${a}}{${d}} + \\frac{x}{${d}} = \\frac{${total}}{${d}}$$`,
type: "exact",
answer: String(missing),
hint1: `Les dénominateurs sont tous égaux à $${d}$. Il suffit de résoudre $${a} + x = ${total}$.`,
solution: `$$${a} + x = ${total} \\implies x = ${total} - ${a} = ${missing}$$`
};
} else if (subType === 'add_three') {
const d = this.randChoice([7, 9, 11, 13]);
const a = this.randInt(1, 4);
const b = this.randInt(1, 4);
const c = this.randInt(1, 4);
const sum = a + b + c;
const [sN, sD] = this.simplifyFraction(sum, d);
return {
chapterId: '5N3',
tier: 2,
title: "Somme de trois fractions de même dénominateur",
statement: `Calculer sous forme de fraction :\n$$T = \\frac{${a}}{${d}} + \\frac{${b}}{${d}} + \\frac{${c}}{${d}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 5/7",
hint1: `Additionne les trois numérateurs : $${a} + ${b} + ${c}$.`,
solution: `$$T = \\frac{${a} + ${b} + ${c}}{${d}} = \\frac{${sum}}{${d}} = ${this.formatFraction(sum, d)}$$`
};
} else {
const d = this.randInt(3, 12);
let a = this.randInt(1, d - 1);
while (this.gcd(a, d) !== 1) a = this.randInt(1, d - 1);
const numTotal = d + a;
return {
chapterId: '5N3',
tier: 2,
title: "Somme d'un entier et d'une fraction",
statement: `Écrire sous la forme d'une seule fraction :\n$$A = 1 + \\frac{${a}}{${d}}$$`,
type: "exact",
answer: `${numTotal}/${d}`,
hint1: `Écris $1$ sous la forme d'une fraction de dénominateur $${d}$ : $1 = \\frac{${d}}{${d}}$.`,
solution: `$$A = \\frac{${d}}{${d}} + \\frac{${a}}{${d}} = \\frac{${d} + ${a}}{${d}} = \\frac{${numTotal}}{${d}}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['add_mult', 'sub_mult', 'sub_from_mult', 'int_sub_frac']);
if (subType === 'add_mult') {
const d = this.randChoice([3, 4, 5, 6, 7]);
const k = this.randChoice([2, 3, 4]);
const bigD = d * k;
const a = this.randInt(1, Math.min(4, d - 1));
const b = this.randInt(1, 5);
const numTotal = a * k + b;
const [sN, sD] = this.simplifyFraction(numTotal, bigD);
return {
chapterId: '5N3',
tier: 3,
title: "Addition de fractions (dénominateurs multiples)",
statement: `Calculer sous forme de fraction :\n$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${bigD}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 7/12",
hint1: `Le dénominateur commun est $${bigD}$ ($${d} \\times ${k} = ${bigD}$). Multiplie le haut et le bas de la 1ère fraction par $${k}$.`,
solution: `$$A = \\frac{${a} \\times ${k}}{${d} \\times ${k}} + \\frac{${b}}{${bigD}} = \\frac{${a * k}}{${bigD}} + \\frac{${b}}{${bigD}} = \\frac{${numTotal}}{${bigD}} = ${this.formatFraction(numTotal, bigD)}$$`
};
} else if (subType === 'sub_mult') {
const d = this.randChoice([3, 4, 5, 6]);
const k = this.randChoice([2, 3]);
const bigD = d * k;
let a;
do { a = this.randInt(2, 4); } while (a === d);
let b;
do { b = this.randInt(1, a * k - 1); } while (b === bigD);
const numTotal = a * k - b;
const [sN, sD] = this.simplifyFraction(numTotal, bigD);
return {
chapterId: '5N3',
tier: 3,
title: "Soustraction de fractions (dénominateurs multiples)",
statement: `Calculer sous forme de fraction :\n$$D = \\frac{${a}}{${d}} - \\frac{${b}}{${bigD}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 5/12",
hint1: `Mets au même dénominateur commun ($${bigD}$) en multipliant la première fraction par $${k}$.`,
solution: `$$D = \\frac{${a} \\times ${k}}{${bigD}} - \\frac{${b}}{${bigD}} = \\frac{${a * k} - ${b}}{${bigD}} = \\frac{${numTotal}}{${bigD}} = ${this.formatFraction(numTotal, bigD)}$$`
};
} else if (subType === 'sub_from_mult') {
const d = this.randChoice([3, 4, 5, 6]);
const k = this.randChoice([2, 3]);
const bigD = d * k;
const a = this.randInt(1, Math.min(3, d - 1));
let b;
do { b = a * k + this.randInt(1, 4); } while (b === bigD);
const numTotal = b - a * k;
const [sN, sD] = this.simplifyFraction(numTotal, bigD);
return {
chapterId: '5N3',
tier: 3,
title: "Différence de fractions avec dénominateur multiple",
statement: `Calculer sous forme de fraction :\n$$B = \\frac{${b}}{${bigD}} - \\frac{${a}}{${d}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/6",
hint1: `Multiplie le numérateur et le dénominateur de la deuxième fraction par $${k}$ pour avoir $${bigD}$ au dénominateur.`,
solution: `$$B = \\frac{${b}}{${bigD}} - \\frac{${a} \\times ${k}}{${d} \\times ${k}} = \\frac{${b} - ${a * k}}{${bigD}} = \\frac{${numTotal}}{${bigD}} = ${this.formatFraction(numTotal, bigD)}$$`
};
} else {
const d = this.randChoice([3, 4, 5, 6]);
const n = this.randInt(1, 3);
let a;
do { a = this.randInt(1, d * n - 1); } while (a === d);
const numTotal = n * d - a;
const [sN, sD] = this.simplifyFraction(numTotal, d);
return {
chapterId: '5N3',
tier: 3,
title: "Soustraction d'un entier et d'une fraction",
statement: `Calculer sous forme de fraction :\n$$C = ${n} - \\frac{${a}}{${d}}$$`,
type: "exact",
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
hint1: `Écris $${n}$ sous forme de fraction de dénominateur $${d}$ : $${n} = \\frac{${n} \\times ${d}}{${d}} = \\frac{${n * d}}{${d}}$.`,
solution: `$$C = \\frac{${n * d}}{${d}} - \\frac{${a}}{${d}} = \\frac{${n * d} - ${a}}{${d}} = \\frac{${numTotal}}{${d}} = ${this.formatFraction(numTotal, d)}$$`
};
}
} else {
const lcm = (x, y) => (x * y) / this.gcd(x, y);
const fr = (n, d) => `\\frac{${n}}{${d}}`;
const combine = (n1, d1, op, n2, d2) => {
const L = lcm(d1, d2);
const m1 = L / d1;
const m2 = L / d2;
const num = op === '+' ? n1 * m1 + n2 * m2 : n1 * m1 - n2 * m2;
const a1 = m1 === 1 ? fr(n1, d1) : fr(`${n1} \\times ${m1}`, `${d1} \\times ${m1}`);
const a2 = m2 === 1 ? fr(n2, d2) : fr(`${n2} \\times ${m2}`, `${d2} \\times ${m2}`);
const [sn, sd] = this.simplifyFraction(num, L);
let tex = `${fr(n1, d1)} ${op} ${fr(n2, d2)} = ${a1} ${op} ${a2} = ${fr(`${n1 * m1} ${op} ${n2 * m2}`, L)} = ${fr(num, L)}`;
if (sd !== L) tex += ` = ${this.formatFraction(num, L)}`;
return { tex, n: sn, d: sd };
};
const pickFrac = (d) => {
let n = this.randInt(1, 2 * d - 1);
while (this.gcd(n, d) !== 1 || n === d) n = this.randInt(1, 2 * d - 1);
return n;
};
let form, d1, d2, d3, n1, n2, n3, par, fin;
do {
const D = this.randChoice([2, 3, 4, 5, 6]);
const k = this.randChoice([2, 3, 4]);
const dens = this.shuffle([D, D * k, this.randChoice([D, D * k, D * k * 2])]);
[d1, d2, d3] = dens;
n1 = pickFrac(d1); n2 = pickFrac(d2); n3 = pickFrac(d3);
form = this.randChoice(['a-(b+c)', '(a+b)-c', '(a-b)+c', 'a+(b-c)']);
if (form === 'a-(b+c)') { par = combine(n2, d2, '+', n3, d3); fin = combine(n1, d1, '-', par.n, par.d); }
else if (form === '(a+b)-c') { par = combine(n1, d1, '+', n2, d2); fin = combine(par.n, par.d, '-', n3, d3); }
else if (form === '(a-b)+c') { par = combine(n1, d1, '-', n2, d2); fin = combine(par.n, par.d, '+', n3, d3); }
else { par = combine(n2, d2, '-', n3, d3); fin = combine(n1, d1, '+', par.n, par.d); }
} while (par.n <= 0 || fin.n <= 0 || fin.d === 1 || fin.d > 60);
const F1 = fr(n1, d1), F2 = fr(n2, d2), F3 = fr(n3, d3);
const expr = {
'a-(b+c)': `${F1} - \\left(${F2} + ${F3}\\right)`,
'(a+b)-c': `\\left(${F1} + ${F2}\\right) - ${F3}`,
'(a-b)+c': `\\left(${F1} - ${F2}\\right) + ${F3}`,
'a+(b-c)': `${F1} + \\left(${F2} - ${F3}\\right)`
}[form];
return {
chapterId: '5N3',
tier: 4,
title: "Défi : Enchaînement de 3 fractions avec parenthèses",
statement: `Calculer et donner le résultat sous forme de fraction :\n$$E = ${expr}$$`,
type: "exact",
answer: `${fin.n}/${fin.d}`,
hint1: "Calcule d'abord l'opération entre parenthèses, après avoir écrit ses deux fractions avec un même dénominateur. Puis termine le calcul.",
solution: `1. Calcul de la parenthèse :\n$$${par.tex}$$\n2. Calcul final avec un dénominateur commun :\n$$${fin.tex}$$\n$$E = ${fr(fin.n, fin.d)}$$`
};
}
},
_h5_cfg5N3() {
const EG = "**Égalité de fractions** : on ne change pas la valeur d'une fraction en multipliant (ou en divisant) son numérateur et son dénominateur par un même nombre non nul.";
const SD = "**Même dénominateur** : $\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d}$ et $\\frac{a}{d} - \\frac{b}{d} = \\frac{a - b}{d}$ ; on simplifie ensuite si possible.";
const DM = "**Dénominateurs différents** : on écrit d'abord les fractions avec un **même dénominateur** (un multiple commun), puis on ajoute ou on soustrait les numérateurs.";
return {
old: [4, 3, 2, 1],
force1: /Comparaison/,
h1: [
[/numérateur manquant/, "Cherche par quel nombre on a multiplié le dénominateur, puis fais de même avec le numérateur."],
[/dénominateur manquant/, "Cherche par quel nombre on a multiplié le numérateur, puis fais de même avec le dénominateur."],
[/Écriture décimale/, "Une fraction est un quotient : effectue la division du numérateur par le dénominateur."],
[/Coefficient multiplicateur/, "Divise le nouveau numérateur par l'ancien (ou le nouveau dénominateur par l'ancien)."],
[/Comparer une fraction/, "Compare le numérateur et le dénominateur de la fraction."],
[/même dénominateur \(la plus petite\)/, "Les dénominateurs sont égaux : compare les numérateurs."],
[/même dénominateur \(la plus grande\)/, "Les dénominateurs sont égaux : il suffit de comparer les numérateurs."],
[/Simplification/, "Cherche un diviseur commun au numérateur et au dénominateur (2, 3, 5…), et recommence tant que c'est possible."],
[/Soustraction de fractions de même/, "Les dénominateurs sont identiques : soustrais les numérateurs et garde le dénominateur."],
[/Addition à trou/, "Les dénominateurs sont tous égaux : raisonne uniquement sur les numérateurs."],
[/Somme d'un entier/, "Écris l'entier sous la forme d'une fraction ayant le même dénominateur que l'autre fraction."],
[/trois fractions/, "Les trois dénominateurs sont égaux : additionne les trois numérateurs."],
[/Addition de fractions de même/, "Les dénominateurs sont identiques : additionne les numérateurs et garde le dénominateur."],
[/Soustraction d'un entier/, "Écris l'entier sous forme de fraction ayant le même dénominateur, puis soustrais."],
[/Soustraction de fractions \(dénominateurs/, "L'un des dénominateurs est un multiple de l'autre : transforme la fraction qui a le plus petit dénominateur."],
[/Différence de fractions/, "Transforme la fraction qui a le plus petit dénominateur pour obtenir le même dénominateur que l'autre."],
[/Addition de fractions \(dénominateurs/, "Repère le plus grand dénominateur : est-il un multiple de l'autre ? Transforme alors la première fraction."],
[/Enchaînement/, "Commence par la parenthèse en mettant au même dénominateur, simplifie, puis termine le calcul."]
],
h2: [
[/manquant|Coefficient|Simplification/, EG],
[/Écriture décimale/, "**Quotient** : $\\frac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$ ; c'est le résultat de $a \\div b$."],
[/Comparer une fraction/, "**Comparaison à 1** : si le numérateur est plus petit que le dénominateur, la fraction est inférieure à 1 ; s'il est plus grand, elle est supérieure à 1."],
[/Comparaison/, "**Comparaison** : deux fractions de même dénominateur (positif) sont rangées dans le même ordre que leurs numérateurs."],
[/dénominateurs multiples|dénominateur multiple|Enchaînement/, DM]
],
h2def: [SD, SD, DM, DM],
f: {
1: ['frac_droite', 'partie_entiere', 'ecritures_multiples'],
2: ['encadrer', 'compare_mult', 'frac_droite', 'partie_entiere', 'ecritures_multiples'],
3: ['ranger3', 'probleme_parts', 'compare_mult', 'denom_quelconque', 'denom_quelconque', 'compare_quelconque'],
4: ['probleme_parts2', 'trou_frac', 'somme3', 'denom_quelconque', 'compare_quelconque', 'probleme_quelconque']
}
};
},
_h5_gen5N3(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), F = (n, d) => this._h5_fr(n, d), FA = (n, d) => this.fracAnswer(n, d);
const FT = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? String(a) : F(a, b); };
const EG = "**Égalité de fractions** : on ne change pas la valeur d'une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.";
const DM = "**Dénominateurs différents** : on écrit d'abord les fractions avec un **même dénominateur** (un multiple commun), puis on ajoute ou on soustrait les numérateurs.";
if (fam === 'frac_droite') {
const d = this.randChoice([3, 4, 5, 6, 8]), units = t === 1 ? 2 : 3, n = d * units;
let k; do { k = R(1, n - 1); } while (k % d === 0);
const lab = []; for (let u = 0; u <= units; u++) lab.push(u * d);
return this._h5_q({
title: 'Repérer une fraction sur une droite graduée',
statement: `Sur la droite graduée ci-dessous, chaque unité est partagée en parts égales.\n**Quelle fraction est l'abscisse du point $A$ ?** (réponse sous la forme $a/b$)\n${this._h5_axis(0, 1 / d, n, lab, [{ name: 'A', i: k }])}`,
answer: `${k}/${d}`,
hint1: "Compte en combien de parts égales l'unité (de 0 à 1) est partagée, puis compte le nombre de parts de 0 jusqu'au point A.",
hint2: "Si l'unité est partagée en $d$ parts égales, chaque part vaut $\\frac{1}{d}$ ; un point situé à $k$ parts de l'origine a pour abscisse $\\frac{k}{d}$.",
solution: `**Étape 1** : l'unité est partagée en $${d}$ parts égales : chaque graduation vaut $${F(1, d)}$.\n**Étape 2** : le point $A$ est à $${k}$ graduation${k > 1 ? 's' : ''} de $0$.\n**Conclusion** : l'abscisse de $A$ est $${F(k, d)}$${this.gcd(k, d) > 1 ? ` $= ${FT(k, d)}$` : ''}.`,
_v: { k: '5N3.droite', d, i: k }
});
}
if (fam === 'encadrer') {
const d = R(3, 9); let n; do { n = R(d + 1, 9 * d); } while (n % d === 0);
const e = Math.floor(n / d);
return this._h5_q({
title: 'Encadrer une fraction entre deux entiers',
statement: `Trouver l'entier $n$ tel que :\n$$n < ${F(n, d)} < n + 1$$`,
answer: String(e),
hint1: `Cherche dans la table de $${d}$ les deux multiples qui encadrent $${n}$.`,
hint2: "Pour encadrer $\\frac{a}{b}$ entre deux entiers consécutifs, on cherche combien de fois $b$ « tient » dans $a$ : c'est le quotient de la division euclidienne de $a$ par $b$.",
solution: `**Étape 1** : $${d} \\times ${e} = ${d * e}$ et $${d} \\times ${e + 1} = ${d * (e + 1)}$, donc $${d * e} < ${n} < ${d * (e + 1)}$.\n**Étape 2** : en divisant par $${d}$ : $${e} < ${F(n, d)} < ${e + 1}$.\n**Conclusion** : $n = ${e}$.`,
_v: { k: '5N3.enc', n, d }
});
}
if (fam === 'compare_mult') {
const b = R(2, 7), k = R(2, 4), D = b * k; let a, c; do { a = R(1, 2 * b); c = R(1, 2 * D); } while (this.gcd(a, b) > 1 || this.gcd(c, D) > 1 || (c === a * k && (t > 2 || Math.random() < 0.7)));
const s = a * k < c ? '<' : a * k > c ? '>' : '=';
const first = `${F(a, b)} \\; ${s} \\; ${F(c, D)}`;
if (t === 2) {
return this._h5_mcq({
title: 'Comparer deux fractions (dénominateurs multiples)',
statement: `Choisir le symbole qui convient :\n$$${F(a, b)} \\; \\dots \\; ${F(c, D)}$$`,
hint1: `Écris $${F(a, b)}$ avec le dénominateur $${D}$, puis compare les numérateurs.`,
hint2: "**Comparer deux fractions** : on les écrit avec le même dénominateur ; elles sont alors rangées dans le même ordre que leurs numérateurs.",
solution: `**Étape 1** : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, D)}$.\n**Étape 2** : on compare $${a * k}$ et $${c}$.\n**Conclusion** : $${first}$.`,
_v: { k: '5N3.cmp', a, b, c, D }
}, `$${s}$`, ['$<$', '$>$', '$=$'], 3);
}
const big = a * k >= c ? [a, b] : [c, D];
return this._h5_q({
title: 'La plus grande de deux fractions',
statement: `Quelle est la plus grande des deux fractions $${F(a, b)}$ et $${F(c, D)}$ ?\n(réponse sous la forme $a/b$)`,
answer: `${big[0]}/${big[1]}`,
hint1: `Écris les deux fractions avec le dénominateur $${D}$.`,
hint2: "**Comparer deux fractions** : on les écrit avec le même dénominateur ; elles sont alors rangées dans le même ordre que leurs numérateurs.",
solution: `**Étape 1** : $${F(a, b)} = ${F(a * k, D)}$.\n**Étape 2** : on compare $${F(a * k, D)}$ et $${F(c, D)}$ : $${first.replace(F(a, b), F(a * k, D))}$.\n**Conclusion** : la plus grande est $${F(big[0], big[1])}$.`,
_v: { k: '5N3.max2', a, b, c, D }
});
}
if (fam === 'ranger3') {
const b = R(2, 5); let D = 4 * b; const fr = []; const seen = new Set();
while (fr.length < 3) { const m = this.randChoice([1, 2, 4]), dd = b * m, nn = R(1, 2 * dd); const v = nn * (D / dd); if (!seen.has(v) && this.gcd(nn, dd) === 1) { seen.add(v); fr.push([nn, dd]); } }
D = Math.max(...fr.map(f => f[1]));
const val = f => f[0] * (D / f[1]), mx = fr.reduce((p, f) => (val(f) > val(p) ? f : p));
return this._h5_q({
title: 'La plus grande de trois fractions',
statement: `Quelle est la plus grande des fractions $${fr.map(f => F(f[0], f[1])).join(' \\; ; \\; ')}$ ?\n(réponse sous la forme $a/b$)`,
answer: `${mx[0]}/${mx[1]}`,
hint1: 'Choisis un dénominateur commun : le plus grand des dénominateurs convient-il pour les trois fractions ?',
hint2: "**Comparer des fractions** : on les écrit avec un même dénominateur, puis on compare les numérateurs.",
solution: `**Étape 1** : dénominateur commun $${D}$ : ${fr.map(f => (f[1] === D ? `$${F(f[0], f[1])}$` : `$${F(f[0], f[1])} = ${F(val(f), D)}$`)).join(', ')}.\n**Étape 2** : le plus grand numérateur est $${val(mx)}$.\n**Conclusion** : la plus grande fraction est $${F(mx[0], mx[1])}$.`,
_v: { k: '5N3.max3', fr }
});
}
if (fam === 'probleme_parts') {
const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3]), D = b * k;
let a, c; do { a = R(1, b - 1); c = R(1, D - 1); } while (a * k + c >= D || this.gcd(c, D) > 1);
const rest = D - a * k - c, ctx = this.randChoice([['une pizza', 'Léa mange', 'Tom mange'], ['un réservoir', 'le lundi on utilise', 'le mardi on utilise'], ['un terrain', 'les légumes occupent', 'les fleurs occupent']]);
return this._h5_q({
title: 'Problème : fraction restante',
statement: `Pour ${ctx[0]}, ${ctx[1]} les $${F(a, b)}$ et ${ctx[2]} les $${F(c, D)}$.\n**Quelle fraction ${ctx[0].startsWith('un terrain') ? 'du terrain reste libre' : 'reste-t-il'} ?** (fraction, sous la forme $a/b$)`,
answer: FA(rest, D),
hint1: "Écris d'abord les deux fractions de l'énoncé avec un même dénominateur et additionne-les. Puis retire le résultat du tout, qui vaut 1.",
hint2: `Le tout correspond à $1 = \\frac{d}{d}$. ${DM}`,
solution: `**Étape 1** : $${F(a, b)} + ${F(c, D)} = ${F(a * k, D)} + ${F(c, D)} = ${F(a * k + c, D)}$.\n**Étape 2** : $1 - ${F(a * k + c, D)} = ${F(D, D)} - ${F(a * k + c, D)} = ${F(rest, D)}$${this.gcd(rest, D) > 1 ? ` $= ${FT(rest, D)}$` : ''}.\n**Conclusion** : il reste $${FT(rest, D)}$.`,
_v: { k: '5N3.reste', a, b, c, D }
});
}
if (fam === 'probleme_parts2') {
const b = this.randChoice([3, 4, 5]), k = 2, D = b * k, tot = D * R(3, 12) * (this.randChoice([1, 2]));
let a, c; do { a = R(1, b - 1); c = R(1, D - 1); } while (a * k + c >= D);
const rest = tot - tot * a / b - tot * c / D;
return this._h5_q({
title: 'Problème : fractions d\'une quantité',
statement: `Une association dispose d'un budget de $${tot}$ €. Elle consacre les $${F(a, b)}$ du budget aux sorties et les $${F(c, D)}$ du budget au matériel.\n**Combien d'euros reste-t-il ?**`,
answer: String(rest),
hint1: `Tu peux calculer chaque dépense (fraction de $${tot}$), ou bien d'abord la fraction totale dépensée.`,
hint2: "**Prendre une fraction d'une quantité** : les $\\frac{a}{b}$ de $Q$ valent $Q \\div b \\times a$.",
solution: `**Étape 1** : sorties : $${tot} \\div ${b} \\times ${a} = ${tot * a / b}$ €.\n**Étape 2** : matériel : $${tot} \\div ${D} \\times ${c} = ${tot * c / D}$ €.\n**Étape 3** : reste : $${tot} - ${tot * a / b} - ${tot * c / D} = ${rest}$ €.\n**Conclusion** : il reste $${rest}$ €.`,
_v: { k: '5N3.budget', tot, a, b, c, D }
});
}
if (fam === 'trou_frac') {
const b = R(2, 6), k = R(2, 4), D = b * k, a = R(1, b - 1);
let x; do { x = R(1, 2 * D); } while (a * k + x === D);
const s = a * k + x;
return this._h5_q({
title: 'Numérateur manquant dans une somme',
statement: `Trouver le nombre $x$ tel que :\n$$${F(a, b)} + ${F('x', D)} = ${F(s, D)}$$`,
answer: String(x),
hint1: `Écris d'abord $${F(a, b)}$ avec le dénominateur $${D}$.`,
hint2: DM,
solution: `**Étape 1** : $${F(a, b)} = ${F(a * k, D)}$.\n**Étape 2** : $${F(a * k, D)} + ${F('x', D)} = ${F(s, D)}$ donne $${a * k} + x = ${s}$.\n**Étape 3** : $x = ${s} - ${a * k} = ${x}$.\n**Conclusion** : $x = ${x}$.`,
_v: { k: '5N3.trou', a, b, D, s }
});
}
if (fam === 'partie_entiere') {
const d = R(2, 9), e = R(1, 8); let r; do { r = R(1, d - 1); } while (this.gcd(r, d) > 1);
const n = d * e + r, w = R(0, t === 1 ? 1 : 2);
const dec = `**Étape 1** : $${n} = ${d} \\times ${e} + ${r}$.\n**Étape 2** : $${F(n, d)} = ${F(d * e, d)} + ${F(r, d)} = ${e} + ${F(r, d)}$.`;
if (w === 0) return this._h5_q({
title: "Partie entière d'une fraction",
statement: `Compléter avec l'entier $x$ manquant :\n$$${F(n, d)} = x + ${F(r, d)}$$`,
answer: String(e),
hint1: `Effectue la division euclidienne de $${n}$ par $${d}$ : le quotient est la partie entière de la fraction.`,
hint2: `Cherche dans la table de $${d}$ le multiple situé juste en dessous de $${n}$ : le reste doit valoir $${r}$.`,
solution: `${dec}\n**Conclusion** : $x = ${e}$.`,
_v: { k: '5N3.pe', n, d, e, r, w: 'e' }
});
if (w === 1) return this._h5_q({
title: "Partie entière et partie fractionnaire",
statement: `Compléter avec l'entier $x$ manquant :\n$$${F(n, d)} = ${e} + ${F('x', d)}$$`,
answer: String(r),
hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
hint2: `Calcule $${d} \\times ${e}$, puis cherche ce qu'il manque pour atteindre $${n}$.`,
solution: `${dec}\n**Conclusion** : $x = ${r}$.`,
_v: { k: '5N3.pe', n, d, e, r, w: 'r' }
});
return this._h5_q({
title: "Écrire un entier et une fraction en une seule fraction",
statement: `Compléter avec l'entier $x$ manquant :\n$$${e} + ${F(r, d)} = ${F('x', d)}$$`,
answer: String(n),
hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
hint2: `$${e} = ${F(d * e, d)}$ : il reste à ajouter $${r}$ au numérateur.`,
solution: `**Étape 1** : $${e} = ${F(d * e, d)}$.\n**Étape 2** : $${F(d * e, d)} + ${F(r, d)} = ${F(`${d * e} + ${r}`, d)} = ${F(n, d)}$.\n**Conclusion** : $x = ${n}$.`,
_v: { k: '5N3.pe', n, d, e, r, w: 'n' }
});
}
if (fam === 'ecritures_multiples') {
const T = [[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 10, 10], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 10, 30], [7, 10, 70], [9, 10, 90], [1, 100, 1], [3, 2, 150], [6, 5, 120], [5, 4, 125], [7, 5, 140], [7, 4, 175]];
const w = R(0, t === 1 ? 1 : 4);
const ok = [x => x[1] !== 100, () => true, x => x[1] !== 100, x => [2, 4, 5].includes(x[1]), x => x[2] > 100][w];
const [n, d, p] = this.randChoice(w === 4 ? [[3, 2, 150], [6, 5, 120], [7, 5, 140], [8, 5, 160], [9, 5, 180], [5, 4, 125], [7, 4, 175], [13, 10, 130], [17, 10, 170], [19, 10, 190]] : T.filter(ok));
const P = `${p}\\,\\%`, dx = this._h5_n(p / 100), k = 100 / d;
if (w === 0) return this._h5_q({
title: 'Fraction et pourcentage',
statement: `Compléter avec le nombre $x$ manquant :\n$$${F(n, d)} = x\\,\\%$$`,
answer: String(p),
hint1: 'Un pourcentage est une fraction de dénominateur 100 : écris la fraction avec ce dénominateur.',
hint2: n === 1 ? `Cherche par quel nombre multiplier $${d}$ pour obtenir $100$ : on multiplie le numérateur par ce même nombre.` : `Multiplie le numérateur et le dénominateur par $${k}$.`,
solution: `**Étape 1** : $${F(n, d)} = ${F(`${n} \\times ${k}`, `${d} \\times ${k}`)} = ${F(p, 100)}$.\n**Étape 2** : $${F(p, 100)} = ${P}$.\n**Conclusion** : $x = ${p}$.`,
_v: { k: '5N3.ecr', w: 'pct', n, d }
});
if (w === 1) return this._h5_q({
title: 'Pourcentage et écriture décimale',
statement: `Donner l'écriture décimale du nombre suivant :\n$$${P}$$`,
answer: this._h5_a(p / 100),
hint1: 'Un pourcentage est une fraction de dénominateur 100.',
hint2: `$${P} = ${F(p, 100)}$ : il reste à diviser $${p}$ par $100$.`,
solution: `**Étape 1** : $${P} = ${F(p, 100)}$.\n**Étape 2** : $${F(p, 100)} = ${p} \\div 100 = ${dx}$.\n**Conclusion** : $${P} = ${dx}$.`,
_v: { k: '5N3.ecr', w: 'dec', p }
});
if (w === 2) return this._h5_q({
title: 'Pourcentage et fraction',
statement: `Écrire le nombre suivant sous la forme d'une fraction (réponse sous la forme $a/b$) :\n$$${P}$$`,
answer: `${n}/${d}`,
hint1: 'Écris le pourcentage sous la forme d\'une fraction de dénominateur 100.',
hint2: `$${P} = ${F(p, 100)}$ : cherche un diviseur commun à $${p}$ et à $100$.`,
solution: `**Étape 1** : $${P} = ${F(p, 100)}$.\n**Étape 2** : on divise le numérateur et le dénominateur par $${k}$ : $${F(p, 100)} = ${F(`${p} \\div ${k}`, `100 \\div ${k}`)} = ${F(n, d)}$.\n**Conclusion** : $${P} = ${F(n, d)}$.`,
_v: { k: '5N3.ecr', w: 'fr', a: p, b: 100 }
});
if (w === 3) {
const [u, v] = p % 10 === 0 ? [p / 10, 10] : [p, 100], g = v / d;
return this._h5_q({
title: 'Écriture décimale et fraction',
statement: `Écrire le nombre suivant sous la forme d'une fraction (réponse sous la forme $a/b$) :\n$$${dx}$$`,
answer: `${n}/${d}`,
hint1: 'Écris le nombre décimal sous la forme d\'une fraction de dénominateur 10 ou 100.',
hint2: `$${dx} = ${F(u, v)}$ : cherche un diviseur commun à $${u}$ et à $${v}$.`,
solution: `**Étape 1** : $${dx} = ${F(u, v)}$.\n**Étape 2** : on divise le numérateur et le dénominateur par $${g}$ : $${F(u, v)} = ${F(`${u} \\div ${g}`, `${v} \\div ${g}`)} = ${F(n, d)}$.\n**Conclusion** : $${dx} = ${F(n, d)}$.`,
_v: { k: '5N3.ecr', w: 'fr', a: p, b: 100 }
});
}
return this._h5_q({
title: 'Écriture décimale et partie entière',
statement: `Compléter avec l'entier $x$ manquant :\n$$${dx} = 1 + ${F('x', d)}$$`,
answer: String(n - d),
hint1: "Écris le nombre décimal sous la forme d'une seule fraction ayant le dénominateur de l'énoncé.",
hint2: `$${dx} = ${F(n, d)}$ ; écris ensuite $1$ sous la forme $${F(d, d)}$.`,
solution: `**Étape 1** : $${dx} = ${F(n, d)}$.\n**Étape 2** : $${F(n, d)} = ${F(d, d)} + ${F(n - d, d)} = 1 + ${F(n - d, d)}$.\n**Conclusion** : $x = ${n - d}$.`,
_v: { k: '5N3.ecr', w: 'x', p, d }
});
}
if (fam === 'denom_quelconque') {
let [b, c] = this.randChoice(t === 3 ? [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6], [4, 7]] : [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 12], [8, 10], [4, 10], [6, 10], [6, 15], [10, 15]]);
if (R(0, 1)) [b, c] = [c, b];
const D = b * c / this.gcd(b, c), ka = D / b, kc = D / c, s = R(0, 1) ? 1 : -1;
let a, e, num;
do { a = R(1, 2 * b); e = R(1, 2 * c); num = a * ka + s * e * kc; } while (this.gcd(a, b) > 1 || this.gcd(e, c) > 1 || num <= 0);
const op = s > 0 ? '+' : '-', big = Math.max(b, c), small = Math.min(b, c);
return this._h5_q({
title: `${s > 0 ? 'Addition' : 'Soustraction'} de fractions (dénominateurs quelconques)`,
statement: `Calculer et donner le résultat sous forme de fraction (ou d'entier) :\n$$E = ${F(a, b)} ${op} ${F(e, c)}$$`,
answer: FA(num, D),
hint1: `Aucun dénominateur n'est multiple de l'autre : récite les multiples de $${big}$ jusqu'à trouver un multiple de $${small}$.`,
hint2: `$${D}$ est un multiple commun de $${b}$ et $${c}$. Multiplie le numérateur et le dénominateur de $${F(a, b)}$ par $${ka}$, et ceux de $${F(e, c)}$ par $${kc}$.`,
solution: `**Étape 1** : on cherche un multiple commun des dénominateurs : $${D} = ${b} \\times ${ka} = ${c} \\times ${kc}$.\n**Étape 2** : $${F(a, b)} = ${F(`${a} \\times ${ka}`, `${b} \\times ${ka}`)} = ${F(a * ka, D)}$ et $${F(e, c)} = ${F(`${e} \\times ${kc}`, `${c} \\times ${kc}`)} = ${F(e * kc, D)}$.\n**Étape 3** : $E = ${F(a * ka, D)} ${op} ${F(e * kc, D)} = ${F(num, D)}$${this.gcd(num, D) > 1 ? ` $= ${FT(num, D)}$` : ''}.\n**Conclusion** : $E = ${FT(num, D)}$.`,
_v: { k: '5N3.dq', a, b, e, c, s }
});
}
if (fam === 'compare_quelconque') {
if (t === 3 && Math.random() < 0.25) {
const b = this.randChoice([3, 5, 7, 9, 11, 13]); let a; do { a = R(1, b - 1); } while (this.gcd(a, b) > 1);
const s = 2 * a < b ? '<' : '>';
return this._h5_mcq({
title: 'Comparer une fraction à un demi',
statement: `Choisir le symbole qui convient :\n$$${F(a, b)} \\; \\dots \\; ${F(1, 2)}$$`,
hint1: 'Compare le double du numérateur au dénominateur.',
hint2: `Écris les deux fractions avec le dénominateur $${2 * b}$, puis compare les numérateurs.`,
solution: `**Étape 1** : $${F(a, b)} = ${F(2 * a, 2 * b)}$ et $${F(1, 2)} = ${F(b, 2 * b)}$.\n**Étape 2** : on compare $${2 * a}$ et $${b}$ : $${2 * a} ${s} ${b}$.\n**Conclusion** : $${F(a, b)} \\; ${s} \\; ${F(1, 2)}$.`,
_v: { k: '5N3.cmp', a, b, c: 1, D: 2 }
}, `$${s}$`, ['$<$', '$>$', '$=$'], 3);
}
let [b, c] = this.randChoice(t === 3 ? [[3, 4], [4, 5], [2, 3], [3, 5], [2, 5], [5, 6], [3, 7]] : [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 12], [8, 10]]);
if (R(0, 1)) [b, c] = [c, b];
const L = b * c / this.gcd(b, c), ka = L / b, kc = L / c;
let a, e; do { a = R(1, 2 * b); e = R(1, 2 * c); } while (this.gcd(a, b) > 1 || this.gcd(e, c) > 1);
const s = a * ka < e * kc ? '<' : '>', big = Math.max(b, c), small = Math.min(b, c);
return this._h5_mcq({
title: 'Comparer deux fractions (dénominateurs quelconques)',
statement: `Choisir le symbole qui convient :\n$$${F(a, b)} \\; \\dots \\; ${F(e, c)}$$`,
hint1: `Aucun dénominateur n'est multiple de l'autre : récite les multiples de $${big}$ jusqu'à trouver un multiple de $${small}$.`,
hint2: `$${L}$ est un multiple commun de $${b}$ et $${c}$ : écris les deux fractions avec ce dénominateur, puis compare les numérateurs.`,
solution: `**Étape 1** : $${L}$ est un multiple commun des dénominateurs : $${F(a, b)} = ${F(a * ka, L)}$ et $${F(e, c)} = ${F(e * kc, L)}$.\n**Étape 2** : on compare $${a * ka}$ et $${e * kc}$ : $${a * ka} ${s} ${e * kc}$.\n**Conclusion** : $${F(a, b)} \\; ${s} \\; ${F(e, c)}$.`,
_v: { k: '5N3.cmp', a, b, c: e, D: c }
}, `$${s}$`, ['$<$', '$>$', '$=$'], 3);
}
if (fam === 'probleme_quelconque') {
let [b, d] = this.randChoice([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [4, 6], [6, 8], [6, 9], [4, 10], [6, 10]]);
if (R(0, 1)) [b, d] = [d, b];
const L = b * d / this.gcd(b, d), ka = L / b, kc = L / d;
let a, c; do { a = R(1, b - 1); c = R(1, d - 1); } while (this.gcd(a, b) > 1 || this.gcd(c, d) > 1 || a * ka + c * kc >= L);
const som = a * ka + c * kc, rest = L - som;
const ctx = this.randChoice([
[`Dans un jardin, les tomates occupent les $${F(a, b)}$ de la surface et les salades les $${F(c, d)}$ de la surface.`, 'Quelle fraction de la surface reste libre ?'],
[`Nora parcourt les $${F(a, b)}$ de son trajet à vélo et les $${F(c, d)}$ de son trajet en bus. Elle termine à pied.`, 'Quelle fraction du trajet fait-elle à pied ?'],
[`Dans un club, les $${F(a, b)}$ des adhérents pratiquent le judo, les $${F(c, d)}$ le karaté et les autres la boxe.`, 'Quelle fraction des adhérents pratique la boxe ?']
]);
return this._h5_q({
title: 'Problème : fraction restante (dénominateurs quelconques)',
statement: `${ctx[0]}\n**${ctx[1]}** (fraction, sous la forme $a/b$)`,
answer: FA(rest, L),
hint1: 'Additionne les deux fractions en cherchant un multiple commun des dénominateurs, puis retire le résultat du tout, qui vaut 1.',
hint2: `$${L}$ est un multiple commun de $${b}$ et $${d}$ ; le tout s'écrit alors $${F(L, L)}$.`,
solution: `**Étape 1** : $${F(a, b)} + ${F(c, d)} = ${F(a * ka, L)} + ${F(c * kc, L)} = ${F(som, L)}$.\n**Étape 2** : $1 - ${F(som, L)} = ${F(L, L)} - ${F(som, L)} = ${F(rest, L)}$${this.gcd(rest, L) > 1 ? ` $= ${FT(rest, L)}$` : ''}.\n**Conclusion** : la fraction cherchée est $${FT(rest, L)}$.`,
_v: { k: '5N3.reste', a, b, c, D: d }
});
}
const b = R(2, 4), k = this.randChoice([2, 3]), D = b * k * this.randChoice([1, 2]);
const d2 = b * k; let a, c, e;
do { a = R(1, 2 * b); } while (a % b === 0);
do { c = R(1, 2 * d2); } while (c % d2 === 0);
do { e = R(1, D - 1); } while (a * (D / b) + c * (D / d2) - e <= 0);
const num = a * (D / b) + c * (D / d2) - e;
return this._h5_q({
title: 'Somme et différence de trois fractions',
statement: `Calculer et donner le résultat sous forme de fraction (ou d'entier) :\n$$E = ${F(a, b)} + ${F(c, d2)} - ${F(e, D)}$$`,
answer: FA(num, D),
hint1: 'Cherche un dénominateur commun aux trois fractions : le plus grand dénominateur est-il un multiple des deux autres ?',
hint2: DM + ' On peut ensuite **simplifier** la fraction obtenue, si l\'on veut.',
solution: `**Étape 1** : dénominateur commun $${D}$ : $${F(a, b)} = ${F(a * D / b, D)}$${d2 !== D ? ` et $${F(c, d2)} = ${F(c * D / d2, D)}$` : ''}.\n**Étape 2** : $E = ${F(`${a * D / b} + ${c * D / d2} - ${e}`, D)} = ${F(num, D)}$.\n**Étape 3** : simplification : $E = ${FT(num, D)}$.\n**Conclusion** : $E = ${FT(num, D)}$.`,
_v: { k: '5N3.s3', a, b, c, d2, e, D }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N3() {
const d = pick([3, 4, 5, 7]), k = rnd(2, 4), a = rnd(1, d - 1), c = rnd(1, k * d - 1);
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'réduire au même dénominateur', intro: calculDe(), fausse: 2,
lignes: [`$${fr(a, d)} + ${fr(c, k * d)}$`, `$= ${fr(a, k * d)} + ${fr(c, k * d)}$`, `$= ${fr(a + c, k * d)}$`],
pourquoi: `Quand on multiplie le dénominateur par $${k}$, il faut aussi multiplier le numérateur par $${k}$.`,
correction: `$${fr(a * k, k * d)} + ${fr(c, k * d)} = ${fr(a * k + c, k * d)}$${G.gcd(a * k + c, k * d) > 1 ? ` $= ${G.formatFraction(a * k + c, k * d)}$` : ''}.`,
demande: FRACTION, reponse: qa(a * k + c, k * d),
indice: 'Vérifie que chaque fraction transformée est égale à celle de départ.', indice2: 'Une fraction ne change pas quand on multiplie ses deux termes par le même nombre.'
};
}
return {
type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: 3,
lignes: [`$${fr(a, d)} + ${fr(c, k * d)}$`, `$= ${fr(a * k, k * d)} + ${fr(c, k * d)}$`, `$= ${fr(a * k + c, 2 * k * d)}$`],
pourquoi: 'Les deux fractions ont le même dénominateur : on additionne les numérateurs et on **garde** le dénominateur.',
correction: `$${fr(a * k + c, k * d)}$${G.gcd(a * k + c, k * d) > 1 ? ` $= ${G.formatFraction(a * k + c, k * d)}$` : ''}.`,
demande: FRACTION, reponse: qa(a * k + c, k * d),
indice: 'Le résultat est-il plus grand que chacune des deux fractions ?', indice2: 'Le dénominateur donne la taille des parts : elle ne change pas quand on en ajoute.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_schemaBande(x, y, w, h, n, k, color) {
let s = '';
for (let i = 0; i < n; i++) s += rect(x + w * i / n, y, w / n, h, i < k ? color : 'none', { f: 0.45 });
return s;
},
schema_5N3(tier) {
if (tier === 1 || tier > 3) return null;
const d = pick([2, 3, 4, 5]), k = pick([2, 3, 4].filter((m) => m * d <= 12)), n = k * d, a = rnd(1, d - 1), c = rnd(1, n - 1, [a * k]);
const plus = tier === 2 || a * k < c, s = plus ? a * k + c : a * k - c;
const fig = svg(340, 130, `Deux bandes de même longueur. Bande 1 : ${a} parts coloriées sur ${d}. Bande 2 : ${c} parts coloriées sur ${n}.`,
this._schemaBande(20, 16, 300, 34, d, a, BLUE) + this._schemaBande(20, 74, 300, 34, n, c, RED) + T(170, 66, 'même unité', { s: 12, w: 500, c: SOFT }));
return exo({
title: plus ? 'Additionner deux bandes coloriées' : 'Comparer deux bandes coloriées', skill: 'Additionner ou soustraire des fractions à l\'aide d\'un schéma',
statement: `${fig}Les deux bandes ont la même longueur : elle représente $1$. ${plus ? 'Quelle fraction obtient-on en ajoutant les deux parties coloriées ?' : 'De quelle fraction la partie coloriée de la première bande dépasse-t-elle celle de la seconde ?'}\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*`, answer: qa(s, n),
hint1: 'Écris la fraction coloriée de chaque bande.', hint2: `Une part de la première bande est aussi longue que combien de parts de la seconde ?`,
solution: `Première bande : $${fr(a, d)}$. Seconde bande : $${fr(c, n)}$.\n\nUne part de la première vaut $${k}$ parts de la seconde : $${fr(a, d)} = ${fr(a * k, n)}$.\n\n$${fr(a * k, n)} ${plus ? '+' : '-'} ${fr(c, n)} = ${fr(s, n)}$${G.gcd(s, n) > 1 ? ` $= ${ff(s, n)}$` : ''}.`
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
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const bande = G.atelierFigures.bande;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const pgcd = (a, b) => G.gcd(a, b), ppcm = (a, b) => a * b / pgcd(a, b), irr = (n, d) => pgcd(n, d) === 1;
const part = (n, d) => `${n > 1 ? 'les ' : ''}$${frac(n, d)}$`;
const simp = (n, d) => frac(n, d) + (irr(n, d) && d > 1 ? '' : ` = ${fr(n, d)}`);
const DENOM = 'Tu as additionné les dénominateurs. Le dénominateur donne la taille des parts : on le garde, et on ne calcule que sur les numérateurs.';
const SANS_CHANGER = 'Tu as pris le même dénominateur sans transformer les numérateurs. Quand on multiplie le bas, on multiplie aussi le haut par le même nombre.';
const TAILLE = 'On n\'ajoute et on ne soustrait que des parts de même taille : cherche d\'abord un dénominateur commun.';
const valeur = (t) => { const [n, d = '1'] = String(t).replace(/,/g, '.').split('/'); return Number(n) / Number(d); };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5N3(q, o) {
const juste = valeur(q.answer), vus = [], neuf = (t) => { const v = valeur(t); if (!Number.isFinite(v) || v === juste || vus.includes(v)) return false; vus.push(v); return true; };
return this._fautes_5N3(q, o).map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter(neuf), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
},
_fautes_5N3(q, o) {
const texte = q.statement.replace(/<[^>]*>/g, ' '), F = o.fractions(texte), N = o.nombres(texte);
const [a, b] = F[0] || [], [c, d] = F[1] || [], x = (n, m) => (m > 0 && n >= 0 ? (n ? o.fraction(n, m) : '0') : 'aucune');
const D = b && d ? b * d / o.pgcd(b, d) : 0;
const deux = (s) => {
const A = a * D / b, B = c * D / d, signe = { a: x(A - s * B, D), m: s > 0 ? 'C\'est aussi le résultat de la soustraction. Relis le signe de l\'opération.' : 'C\'est aussi le résultat de l\'addition. Relis le signe de l\'opération.' }, l = [];
if (b === d) return [{ a: x(a + s * c, 2 * b), m: DENOM }, signe];
if (s < 0 && a === c) return [{ a: '0', m: `Les numérateurs sont égaux, mais les parts n'ont pas la même taille : il reste quelque chose. ${TAILLE}` }, signe];
l.push({ a: x(A + s * B, 2 * D), m: DENOM }, { a: x(a + s * c, b + d), m: s < 0 ? `Tu as soustrait les numérateurs et additionné les dénominateurs. ${TAILLE}` : `Tu as additionné les numérateurs entre eux et les dénominateurs entre eux. ${TAILLE}` },
{ a: x(a + s * c, D), m: SANS_CHANGER });
if (s < 0) l.push({ a: x(Math.abs(a - c), Math.abs(b - d)), m: `Tu as soustrait les numérateurs entre eux et les dénominateurs entre eux. ${TAILLE}` });
if (D !== b && D !== d) l.push({ a: [x(A + s * c, D), x(a + s * B, D)], m: 'Tu as transformé un seul des deux numérateurs. Chaque numérateur est multiplié par le même nombre que son dénominateur.' });
l.push(signe);
return l;
};
switch (q.title) {
case 'Repérer une fraction sur une droite graduée': {
const l = q.statement.match(/Droite graduée, (\d+) .*? 1 à la graduation (\d+).*?graduation (\d+)\. Les/);
if (!l) return [];
const [n, u, k] = l.slice(1).map(Number);
return [
{ a: `${k}/${n}`, m: 'Tu as compté toutes les parts de la droite. Le dénominateur est le nombre de parts dans une seule unité, de $0$ à $1$.' },
{ a: `${k}/${u + 1}`, m: 'Tu as compté les traits entre $0$ et $1$. Compte plutôt les intervalles.' },
{ a: `${k + 1}/${u}`, m: 'Le trait du $0$ ne compte pas : on compte les intervalles à partir de $0$.' },
{ a: `${u}/${k}`, m: 'Tu as échangé les deux nombres : le nombre de parts dans une unité s\'écrit en bas.' },
...(k > u ? [{ a: `${k % u}/${u}`, m: 'Tu as compté à partir du dernier nombre entier. L\'abscisse se compte à partir de $0$.' }] : [])
];
}
case 'Partie entière et partie fractionnaire': {
const e = Math.floor(a / b);
return [{ a: String(a), m: `C'est le numérateur de départ. Une partie de ces $${a}$ parts sert déjà à faire ${e > 1 ? `les $${e}$ unités` : 'une unité'}.` },
{ a: String(a - e), m: `Tu as enlevé $${e}$ au numérateur. Mais $${e}$, c'est $\\frac{${e * b}}{${b}}$ : ce sont $${e * b}$ parts qu'il faut enlever.` }];
}
case 'Partie entière d\'une fraction': case 'Écrire une fraction avec sa partie entière': {
const e = Math.floor(a / b);
return [{ a: String(e + 1), m: `Avec cet entier, on dépasse déjà la fraction : $${b} \\times ${e + 1} = ${b * (e + 1)}$, plus grand que $${a}$.` },
{ a: String(e * b), m: `C'est le nombre de parts qui forment des unités entières. Il faut $${b}$ parts pour faire une unité.` },
{ a: String(a % b), m: 'C\'est le numérateur de la fraction qui reste. On cherche combien d\'unités entières on peut former.' }];
}
case 'Écrire un entier et une fraction en une seule fraction': {
const [e] = N;
return [{ a: String(e + a), m: `Tu as additionné l'entier et le numérateur. Mais l'entier compte des unités, et le numérateur des parts plus petites : écris d'abord $${e}$ avec le dénominateur $${b}$.` },
{ a: String(e * b), m: `C'est l'entier $${e}$ écrit avec le dénominateur $${b}$. Il reste à ajouter l'autre fraction.` }, ...(e > 1 && a > 1 ? [{ a: String(e * a), m: `Tu as multiplié l'entier et le numérateur. Le signe est $+$ : écris d'abord $${e}$ avec le dénominateur $${b}$.` }] : [])];
}
case 'Écriture décimale et partie entière': {
const v = N[0], m = b || Number((texte.match(/\\frac\{x\}\{(\d+)\}/) || [])[1]);
return [{ a: String(v).split('.')[1], m: `Tu as recopié les chiffres après la virgule. Ici, on compte en parts dont le dénominateur est $${m}$, pas en dixièmes ni en centièmes.` },
{ a: String(v * m), m: 'C\'est le numérateur du nombre entier et de la fraction réunis. L\'unité est déjà écrite à part : enlève-la.' }];
}
case 'Fraction et pourcentage':
return [{ a: o.decimal(a / b), m: 'Un pourcentage est un nombre de centièmes : écris la fraction avec le dénominateur $100$, puis lis le numérateur.' },
{ a: String(a), m: 'Tu as recopié le numérateur. Il change quand on écrit la fraction avec le dénominateur $100$.' },
a > 1 ? { a: String(100 / b), m: `C'est la valeur d'une seule part, $\\frac{1}{${b}}$. Combien y a-t-il de parts ?` } : { a: String(b), m: 'Tu as recopié le dénominateur. Cherche combien de centièmes vaut la fraction.' }];
case 'Pourcentage et écriture décimale': {
const [p] = N;
return [{ a: o.decimal(p / 10), m: 'Tu as divisé par $10$. Un pourcentage est une fraction de dénominateur $100$. Repère : $100\\,\\% = 1$.' },
{ a: o.decimal(p / 1000), m: 'Tu as divisé par $1\\,000$. Un pourcentage est une fraction de dénominateur $100$. Repère : $100\\,\\% = 1$.' },
{ a: String(p), m: 'Tu as seulement enlevé le signe $\\%$. Il veut dire « divisé par $100$ ».' }];
}
case 'Fractions égales : trouver le dénominateur manquant': {
const n = Number((texte.match(/= *\\d?frac\{(\d+)\}/) || [])[1]);
return [{ a: String(b + n - a), m: `Tu as ajouté le même nombre en haut et en bas. Pour garder une fraction égale, on **multiplie** en haut et en bas par le même nombre.` },
{ a: String(b), m: 'Le dénominateur ne peut pas rester le même : le numérateur a changé.' }, { a: String(n / a), m: 'C\'est le nombre par lequel on multiplie en haut. Fais la même chose en bas.' }];
}
case 'Fractions égales : trouver le numérateur manquant': case 'Fractions égales : numérateur manquant': {
const n = Number((texte.match(/\\d?frac\{x\}\{(\d+)\}/) || [])[1]);
return [{ a: String(a + n - b), m: `Tu as ajouté le même nombre en haut et en bas. Pour garder une fraction égale, on **multiplie** en haut et en bas par le même nombre.` },
{ a: String(a), m: 'Le numérateur ne peut pas rester le même : le dénominateur a changé.' }, { a: String(n / b), m: 'C\'est le nombre par lequel on multiplie en bas. Fais la même chose en haut.' }];
}
case 'Coefficient multiplicateur entre fractions égales':
return [{ a: [String(c - a), String(d - b)], m: 'Tu as calculé une différence. On cherche par combien on **multiplie**, pas ce qu\'on ajoute.' }];
case 'Comparaison de fractions de même dénominateur (la plus grande)': case 'Comparaison de fractions de même dénominateur (la plus petite)':
return [{ a: /./, m: 'Les parts ont la même taille : compare leur nombre, puis relis si l\'on demande la plus grande ou la plus petite.' }];
case 'Comparer une fraction à 1':
return [{ a: /gale à 1/, m: `Une fraction vaut $1$ quand on prend toutes les parts d'une unité. Il en faut $${b}$ : combien en a-t-on ici ?` },
{ a: /sup|inf/, m: `Il faut $${b}$ parts pour faire une unité. Compare ce nombre au numérateur.` }];
case 'Écriture décimale d\'une fraction':
return [...(a * 10 + b === 25 ? [{ a: '2,5', m: 'C\'est $5 \\div 2$, ou les deux nombres séparés par une virgule. On divise le nombre du haut par celui du bas.' }] : []), { a: `${a},${b}`, m: 'Le trait de fraction n\'est pas une virgule : il indique une division.' },
{ a: o.decimal(b / a, 2), m: `Tu as divisé $${b}$ par $${a}$. On divise le nombre du haut par celui du bas.` },
{ a: [o.decimal(a / b * 10), o.decimal(a / b / 10)], m: 'La virgule est mal placée. Compare d\'abord la fraction à $1$.' }];
case 'Simplification de fraction': {
const g = o.pgcd(a, b);
return [{ a: [`${a / g}/${b}`, `${a}/${b / g}`], m: 'Tu n\'as divisé qu\'un seul des deux nombres. On divise en haut **et** en bas par le même nombre.' },
{ a: `${a - g}/${b - g}`, m: 'Soustraire le même nombre en haut et en bas change la fraction. Il faut diviser.' }, { a: `${b / g}/${a / g}`, m: 'Tu as échangé le numérateur et le dénominateur.' }];
}
case 'Additionner deux bandes coloriées': case 'Comparer deux bandes coloriées': {
const l = q.statement.match(/Bande 1 : (\d+) parts? coloriées? sur (\d+)\. Bande 2 : (\d+) parts? coloriées? sur (\d+)/);
if (!l) return [];
const [u, v, w, n] = l.slice(1).map(Number), s = /^Add/.test(q.title) ? 1 : -1, k = n / v;
return [{ a: s > 0 ? x(u + w, v + n) : x(Math.abs(u - w), n - v), m: 'Tu as calculé avec les parts des deux bandes comme si elles étaient toutes pareilles. Les parts des deux bandes n\'ont pas la même taille.' },
{ a: x(Math.abs(u + s * w), n), m: `Les parts de la première bande sont plus grandes : chacune vaut $${k}$ parts de la seconde.` },
{ a: x(u * k - s * w, n), m: s > 0 ? 'C\'est la différence entre les deux parties coloriées. On demande de les ajouter.' : 'C\'est la somme des deux parties coloriées. On demande de combien la première dépasse l\'autre.' },
{ a: [x(u, v), x(w, n)], m: 'C\'est la partie coloriée d\'une seule bande. La question porte sur les deux.' }];
}
case 'Comparer deux fractions (dénominateurs multiples)': case 'Comparer deux fractions (dénominateurs quelconques)': case 'Comparer une fraction à un demi': {
const juste = a * d - b * c, leurre = (a - c) * juste < 0;
return [{ a: /=/, m: `Écris les deux fractions avec le dénominateur $${D}$ : leurs numérateurs sont-ils égaux ?` },
{ a: /[<>]/, m: juste === 0 ? 'Les nombres sont différents, mais les fractions ? Écris-les avec le même dénominateur.' : leurre ? 'On ne compare pas les numérateurs quand les parts n\'ont pas la même taille. Cherche d\'abord un dénominateur commun.' : 'Écris les deux fractions avec le même dénominateur, puis compare les numérateurs. La pointe du signe est du côté du plus petit.' }];
}
case 'La plus grande de deux fractions': case 'La plus grande de trois fractions': {
const v = F.map(([n, m]) => n / m), M = Math.max(...v), haut = Math.max(...F.map((f) => f[0]));
return F.filter((f, i) => v[i] < M).map(([n, m]) => ({ a: `${n}/${m}`, m: n === haut ? 'C\'est la fraction qui a le plus grand numérateur. Mais les parts n\'ont pas toutes la même taille : écris tout avec le même dénominateur.' : 'Une autre fraction est plus grande. Écris-les toutes avec le même dénominateur, puis compare les numérateurs.' }));
}
case 'Encadrer une fraction entre deux entiers': {
const e = Math.floor(a / b);
return [{ a: String(e + 1), m: 'C\'est l\'entier juste au-dessus de la fraction. On cherche $n$, l\'entier juste en dessous.' },
{ a: String(a % b), m: 'C\'est le reste de la division. L\'entier $n$ est le quotient.' }, { a: String(e * b), m: `C'est un multiple de $${b}$ proche de $${a}$. Combien de fois $${b}$ y est-il contenu ?` }];
}
case 'Somme d\'un entier et d\'une fraction': {
const e = Number((texte.match(/= *(\d+) *\+/) || [])[1]);
return [{ a: x(e + a, b), m: `Tu as ajouté $${e}$ au numérateur. L'entier $${e}$ compte des unités : écris-le d'abord avec le dénominateur $${b}$.` },
{ a: x(e + a, b + 1), m: `Tu as additionné en haut et en bas. L'entier $${e}$ s'écrit d'abord avec le dénominateur $${b}$, puis on garde ce dénominateur.` },
{ a: x(e * a, b), m: e > 1 ? 'Tu as multiplié l\'entier et la fraction. Ici, le signe est $+$.' : 'C\'est la fraction de l\'énoncé, toute seule. Il faut encore lui ajouter l\'entier.' }];
}
case 'Soustraction d\'un entier et d\'une fraction': {
const e = Number((texte.match(/= *(\d+) *-/) || [])[1]);
return [{ a: x(Math.abs(e - a), b), m: `Tu as calculé avec $${e}$ comme si c'étaient des parts. L'entier $${e}$ compte des unités : écris-le d'abord avec le dénominateur $${b}$.` },
{ a: x(e * b + a, b), m: 'C\'est le résultat de l\'addition. Relis le signe de l\'opération.' }];
}
case 'Addition à trou de fractions': {
const n = Number((texte.match(/= *\\d?frac\{(\d+)\}/) || [])[1]);
return [{ a: String(n + a), m: 'Tu as additionné les deux numérateurs connus. Le nombre cherché, ajouté au premier, doit donner le dernier.' }, { a: String(n), m: 'C\'est le numérateur du résultat. Une partie est déjà donnée par la première fraction.' }];
}
case 'Numérateur manquant dans une somme': {
const [, m] = (texte.match(/\{x\}\{(\d+)\}/) || []).map(Number), n = Number((texte.match(/= *\\d?frac\{(\d+)\}/) || [])[1]);
return [{ a: String(n - a), m: `Tu as soustrait $${a}$ sans changer de dénominateur. Écris d'abord $\\frac{${a}}{${b}}$ avec le dénominateur $${m}$.` },
{ a: String(n + a * m / b), m: 'Tu as additionné. Le nombre cherché, ajouté au numérateur de la première fraction, doit donner celui du résultat.' }, { a: String(a * m / b), m: 'C\'est le numérateur de la première fraction, une fois transformée. Combien manque-t-il pour arriver au résultat ?' }];
}
case 'Addition de fractions de même dénominateur': case 'Addition de fractions (dénominateurs multiples)': case 'Addition de fractions (dénominateurs quelconques)': case 'Addition avec dénominateurs multiples': case 'Addition avec dénominateurs quelconques':
return deux(1);
case 'Soustraction de fractions de même dénominateur': case 'Différence de fractions avec dénominateur multiple': case 'Soustraction de fractions (dénominateurs multiples)': case 'Soustraction de fractions (dénominateurs quelconques)':
return b === d ? [{ a: '0', m: 'Tu as aussi soustrait les dénominateurs. On garde le dénominateur : il donne la taille des parts.' }, ...deux(-1).slice(1)] : deux(-1);
case 'Somme de trois fractions de même dénominateur':
return [{ a: x(a + c + F[2][0], 3 * b), m: DENOM }, { a: x(a + c, b), m: 'Tu n\'as additionné que les deux premières fractions. Il en reste une.' }];
case 'Somme et différence de trois fractions': {
const [e, f] = F[2], M = Math.max(b, d, f), A = a * M / b, B = c * M / d, E = e * M / f, s = /\} \+ \\d?frac.*\} - /.test(texte) ? [1, -1] : /\} - \\d?frac.*\} \+ /.test(texte) ? [-1, 1] : [1, 1];
return [{ a: x(a + s[0] * c + s[1] * e, M), m: SANS_CHANGER }, { a: x(A + s[0] * B, M), m: 'C\'est le résultat des deux premières fractions. Il reste la troisième.' }, { a: x(A + B + E, M), m: 'Tu as tout additionné. Relis bien les signes.' }];
}
case 'Problème : fraction restante': case 'Problème : fraction restante (dénominateurs quelconques)':
return [{ a: x(a * D / b + c * D / d, D), m: 'C\'est la somme des deux parts connues. On demande ce qui reste : le tout vaut $1$.' },
{ a: [x(b - a, b), x(d - c, d)], m: 'C\'est ce qu\'on obtient en n\'enlevant qu\'une des deux parts. Il faut enlever les deux.' },
{ a: x(b + d - a - c, b + d), m: `Tu as additionné les dénominateurs. ${TAILLE}` }, { a: x(D - a - c, D), m: SANS_CHANGER }];
case 'Problème : fractions d\'une quantité': {
const [Q] = N;
return [{ a: String(Math.round(Q * a / b + Q * c / d)), m: 'C\'est la somme dépensée. On demande ce qui reste.' },
{ a: [String(Math.round(Q - Q * a / b)), String(Math.round(Q - Q * c / d))], m: 'Tu n\'as enlevé qu\'une des deux dépenses.' },
{ a: String(Q - Q * a / b - (Q - Q * a / b) * c / d), m: 'La deuxième fraction porte sur le budget entier, et non sur ce qui reste après la première dépense.' }];
}
case 'Trouver l\'erreur : additionner des fractions': case 'Trouver l\'erreur : réduire au même dénominateur':
return [{ a: '1', m: 'La ligne 1 est l\'énoncé : elle ne peut pas être fausse. Compare chaque ligne à celle du dessus.' },
{ a: ['2', '3', '4'], m: 'Compare chaque ligne à celle du dessus : l\'égalité est-elle encore vraie ? On cherche la première qui ne l\'est pas.' }];
case 'Corriger l\'erreur : additionner des fractions': case 'Corriger l\'erreur : réduire au même dénominateur': {
const f = F[F.length - 1];
return [{ a: x(...f), m: 'C\'est le résultat écrit par l\'élève, et son calcul contient une erreur. Refais-le à partir de la ligne 1.' }, { a: x(a + c, b + d), m: `Tu as additionné les numérateurs entre eux et les dénominateurs entre eux. ${TAILLE}` }];
}
case 'Défi : Enchaînement de 3 fractions avec parenthèses': {
const p = o.fractions((texte.match(/\\left\((.*?)\\right\)/) || [])[1] || ''), s = /\\left\([^)]*\} - /.test(texte) ? -1 : 1;
if (p.length < 2) return [];
const m = p[0][1] * p[1][1];
return [{ a: x(p[0][0] * p[1][1] + s * p[1][0] * p[0][1], m), m: 'C\'est la valeur de la parenthèse. Il reste une opération à faire.' }];
}
default: return [];
}
},
familles_5N3() {
return {
1: [
() => {
const [a, b] = cherche(() => [rnd(1, 12), rnd(3, 11)], ([u, v]) => irr(u, v)), k = rnd(0, 2);
return exo({
title: 'Compléter une multiplication à trou', skill: 'Voir une fraction comme un quotient',
statement: [`Quelle fraction complète cette égalité ?\n\n$$${b} \\times \\ldots = ${a}$$`, `Par quelle fraction faut-il multiplier $${b}$ pour obtenir $${a}$ ?`,
`On coupe un ruban de $${a}$ m en $${b}$ morceaux de même longueur. Quelle est la longueur exacte d'un morceau, en mètre ? Donner une fraction.`][k], answer: rep(a, b),
hint1: k === 2 ? 'Tous les morceaux mis bout à bout redonnent le ruban entier. Écris cette phrase avec une multiplication.' : `Le nombre cherché est-il plus petit ou plus grand que $1$ ? Compare $${a}$ et $${b}$.`,
hint2: `Le nombre qui, multiplié par $${b}$, donne $${a}$ s'appelle le quotient de $${a}$ par $${b}$.`,
solution: `${k === 2 ? `Les $${b}$ morceaux mis bout à bout mesurent $${a}$ m.\n\n` : ''}Le nombre qui, multiplié par $${b}$, donne $${a}$ est le quotient de $${a}$ par $${b}$ : c'est $${frac(a, b)}$.\n\nOn vérifie : $${b} \\times ${frac(a, b)} = ${a}$.`,
fautes: [{ a: rep(b, a), m: `Tu as échangé les deux nombres. Le nombre à obtenir, $${a}$, s'écrit en haut.` },
{ a: rep(Math.abs(a - b)), m: 'Tu as calculé une différence. Ici, on **multiplie** : cherche un quotient.' }, ...(a > 1 ? [{ a: rep(a * b), m: `Tu as multiplié $${b}$ par $${a}$. C'est le **résultat** de la multiplication qui vaut $${a}$.` }] : [])]
});
},
() => {
const k = rnd(0, 3), d = k === 1 ? pick([11, 13, 15, 17, 19, 21, 23]) : rnd(11, 25);
const n = [rnd(1, d > 17 ? 2 : 1), (d + pick([-1, 1])) / 2, d + pick([-1, 1]), 2 * d + pick([-2, -1, 1, 2])][k];
const X = ['$0$', '$\\dfrac{1}{2}$', '$1$', '$2$'], M = ['Une fraction est proche de $0$ quand son numérateur est très petit par rapport à son dénominateur.', 'Une fraction est proche de $\\dfrac{1}{2}$ quand le double du numérateur est voisin du dénominateur.', 'Une fraction est proche de $1$ quand le numérateur et le dénominateur sont voisins.', 'Une fraction est proche de $2$ quand le numérateur est voisin du double du dénominateur.'];
return qcm({
title: 'Situer une fraction d\'un coup d\'œil', skill: 'Estimer une fraction',
statement: `Sans poser de calcul : de quel nombre la fraction $${frac(n, d)}$ est-elle la plus proche ?`,
bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], `${M[i]} Est-ce le cas ici ?`]),
hint1: 'Compare le numérateur au dénominateur : est-il bien plus petit, voisin de la moitié, voisin, ou voisin du double ?', hint2: `Il faut $${d}$ parts pour faire une unité. Ici, on en prend $${n}$.`,
solution: [`Il faut $${d}$ parts pour faire $1$, et on n'en prend que $${n}$ : la fraction est proche de $0$.`, `Le double de $${n}$ est $${2 * n}$, tout près de $${d}$ : la fraction est proche de $\\dfrac{1}{2}$.`, `$${n}$ est tout près de $${d}$ : la fraction est proche de $1$.`, `Le double de $${d}$ est $${2 * d}$, tout près de $${n}$ : la fraction est proche de $2$.`][k]
});
},
() => {
const h = rnd(0, 2) > 0, U = h ? 60 : 24, p = prenom();
const [t, l] = pick(h ? [['Un gâteau cuit pendant', [[1, 3], [2, 3], [3, 4], [5, 6], [3, 5], [4, 5], [5, 12], [7, 12]]], [`${p.nom} lit pendant`, [[1, 3], [2, 3], [3, 4], [1, 5], [2, 5], [3, 10], [5, 12]]], ['Un dessin animé dure', [[5, 4], [4, 3], [3, 2], [7, 5], [7, 6]]], ['Une récréation dure', [[1, 4], [1, 5], [1, 6], [3, 10]]]]
: [['Un chat a dormi pendant', [[1, 2], [2, 3], [5, 8], [7, 12]]], ['Un train de nuit roule pendant', [[1, 3], [3, 8], [5, 12]]], ['Cet hiver, le soleil brille chaque jour pendant', [[1, 3], [3, 8]]], ['Un magasin est ouvert chaque jour pendant', [[1, 3], [3, 8], [5, 12], [1, 2]]]]), [a, b] = pick(l), r = U * a / b;
return exo({
title: 'Des fractions d\'heure et de jour', skill: 'Prendre une fraction d\'une durée',
statement: `${t} $${frac(a, b)}$ ${h ? 'd\'heure' : 'de journée'}. Combien ${h ? 'de minutes' : 'd\'heures'} cela fait-il ?`, answer: String(r),
hint1: h ? 'Combien de minutes y a-t-il dans une heure ?' : 'Combien d\'heures y a-t-il dans une journée entière ?', hint2: `Partage $${U}$ en $${b}$ parts égales.`,
solution: `Une ${h ? 'heure dure $60$ minutes' : 'journée dure $24$ heures'}. Une part vaut $${U} \\div ${b} = ${U / b}$${a > 1 ? `, et $${a}$ parts valent $${U / b} \\times ${a} = ${r}$` : ''}.\n\nCela fait $${r}$ ${h ? 'minutes' : 'heures'}.`,
fautes: [...(a > 1 ? [{ a: String(U / b), m: `C'est la durée d'une seule part sur $${b}$. Il en faut $${a}$.` }] : []), ...(U - r > 0 && U - r !== r && U - r !== U / b ? [{ a: rep(U - r), m: `C'est ce qui manque pour faire une ${h ? 'heure' : 'journée'} entière. On demande la durée elle-même.` }] : []),
{ a: rep(Math.round(100 * a / b)), m: h ? 'Tu as compté comme si une heure durait $100$ minutes.' : 'Tu as compté comme si une journée durait $100$ heures.' }, ...(U * b % a ? [] : [{ a: rep(U * b / a), m: `Tu as échangé les rôles : on divise par le dénominateur $${b}$, puis on multiplie par le numérateur $${a}$.` }])]
});
}
],
2: [
() => {
const [n, d] = pick([[7, 5], [8, 5], [9, 5], [11, 5], [12, 5], [13, 5], [7, 4], [9, 4], [11, 4], [13, 4], [13, 10], [17, 10], [21, 10], [23, 10], [27, 10]]), e = Math.floor(n / d), r = n - d * e, v = n / d;
const J = { dec: `$${nb(v)}$`, pct: `$${100 * n / d}\\,\\%$`, mix: `$${e} + ${frac(r, d)}$`, fra: `$${frac(n, d)}$`, cent: `$${frac(100 * n / d, 100)}$` };
const q = String(v).split('.')[1], k = pick(['dec', 'pct', 'mix', 'fra'].filter((t) => (t === 'dec' ? d < 10 : t === 'mix' ? q.length === 1 && q !== '1' && q !== '2' : t !== 'fra' || e + r !== d)));
const I = { dec: [`$${n}{,}${d}$`, `Le trait de fraction n'est pas une virgule : $${frac(n, d)}$ vaut $${nb(v)}$, et non $${n}{,}${d}$.`], pct: [`$${nb(10 * v)}\\,\\%$`, `$${nb(v)}$, c'est $${100 * n / d}$ centièmes, donc $${100 * n / d}\\,\\%$ et non $${nb(10 * v)}\\,\\%$.`],
mix: [`$${e} + ${frac(1, q)}$`, `$0{,}${q}$, c'est $${q}$ dixièmes, et non $${frac(1, q)}$.`], fra: [`$${frac(e + r, d)}$`, `$${e}$ unité${e > 1 ? 's' : ''}, c'est $${frac(e * d, d)}$ : le numérateur serait $${e * d} + ${r}$, et non $${e} + ${r}$.`] }[k];
const M = { dec: 'Cette écriture est juste. Contrôle avec un pourcentage : un décimal se lit aussi en centièmes.', pct: 'Cette écriture est juste : divise-la par $100$, et compare avec le nombre de départ.', mix: 'Cette écriture est juste : garde l\'entier, puis divise le numérateur par le dénominateur.', fra: 'Cette écriture est juste : divise le numérateur par le dénominateur, et compare avec le nombre de départ.', cent: 'Cette écriture est juste : divise le numérateur par $100$, et compare avec le nombre de départ.' };
const base = pick(['dec', 'pct', 'mix', 'fra'].filter((t) => t !== k)), autres = Object.keys(J).filter((t) => t !== k && t !== base), p = prenom();
return qcm({
title: 'Trouver l\'écriture fausse', skill: 'Reconnaître plusieurs écritures d\'un même nombre',
statement: `${p.nom} écrit le nombre ${J[base]} de quatre autres façons, mais se trompe une fois. Quelle écriture est **fausse** ?`, bon: I[0], faux: autres.map((t) => [J[t], M[t]]),
hint1: 'Choisis une seule façon d\'écrire tous ces nombres, par exemple en décimal.', hint2: 'Pour un pourcentage, divise par $100$. Pour une fraction, divise le numérateur par le dénominateur.',
solution: `Le nombre de départ vaut $${nb(v)}$. Ces écritures sont justes : ${autres.map((t) => J[t]).join(' ; ')}.\n\nL'écriture fausse est ${I[0]}. ${I[1]}`
});
},
() => {
const H = [[3, 5], [4, 7], [5, 7], [5, 8], [5, 9], [7, 9], [7, 11], [7, 12], [8, 13], [8, 15]], B = [[2, 5], [3, 7], [2, 7], [3, 8], [4, 9], [2, 9], [5, 11], [5, 12], [6, 13], [7, 15]], grand = rnd(0, 1) > 0;
const [h1, h2, h3] = tire(H, 3), [b1, b2, b3] = tire(B, 3), S = (u, v, g, p) => ({ t: `$${frac(...u)} + ${frac(...v)}$`, v: g === grand, p }), D2 = '$\\dfrac{1}{2}$';
const P = cherche(() => melange([S(h1, h2, true, `Les deux fractions sont plus grandes que ${D2}, donc la somme dépasse $1$.`), S(b1, b2, false, `Les deux fractions sont plus petites que ${D2}, donc la somme n'atteint pas $1$.`),
S(h3, [1, 2], true, `Une fraction vaut ${D2}, l'autre est plus grande : la somme dépasse $1$.`), S([1, 2], b3, false, `Une fraction vaut ${D2}, l'autre est plus petite : la somme n'atteint pas $1$.`), S(h2, h3, true, `Les deux fractions sont plus grandes que ${D2}, donc la somme dépasse $1$.`), S(b2, b3, false, `Les deux fractions sont plus petites que ${D2}, donc la somme n'atteint pas $1$.`)]).slice(0, 4), (l) => l.some((z) => z.v) && l.some((z) => !z.v));
return multi({
titre: 'Une somme comparée à 1, sans la calculer', competence: 'Estimer une somme de fractions', sujet: 'On compare chaque somme à $1$, sans la calculer.',
question: `Quelles sommes sont plus ${grand ? 'grandes' : 'petites'} que $1$ ?`, propositions: P, indice: `Compare chaque fraction à ${D2}.`, indice2: `Pour comparer une fraction à ${D2}, compare le double de son numérateur à son dénominateur.`
});
},
() => {
const [b, d] = pick([[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [9, 12], [3, 4], [4, 5], [3, 5], [6, 4], [8, 6], [10, 4], [9, 6]]), m = ppcm(b, d), num = (n) => cherche(() => rnd(1, n - 1), (k) => irr(k, n)), a = num(b), c = num(d);
const [qui, un, des] = pick([['Une tablette de chocolat est faite de carrés identiques', 'carré', 'carrés'], ['Un gâteau rectangulaire est coupé en parts identiques', 'part', 'parts'], ['Une planche de timbres est faite de timbres identiques', 'timbre', 'timbres']]), f = un === 'part';
return exo({
title: 'Un partage qui tombe juste', skill: 'Trouver un dénominateur commun',
statement: `${qui}. On veut pouvoir en donner ${part(a, b)} ou bien ${part(c, d)}, sans couper ${f ? 'aucune part' : `aucun ${un}`}. Combien de ${des} faut-il au minimum ?`, answer: String(m),
hint1: `Pour donner ${part(a, b)}, on fait $${b}$ paquets égaux. Que doit vérifier le nombre de ${des} ?`, hint2: `Le nombre de ${des} doit être un multiple de $${b}$ et aussi un multiple de $${d}$.`,
solution: `Le nombre de ${des} est un multiple de $${b}$ et de $${d}$.\n\nOn récite les multiples de $${Math.max(b, d)}$ jusqu'au premier qui est aussi un multiple de $${Math.min(b, d)}$. C'est $${m}$, car $${m} = ${b} \\times ${m / b} = ${d} \\times ${m / d}$.\n\nIl faut au minimum $${m}$ ${des} : ${part(a, b)} font $${m * a / b}$ ${pl(m * a / b, un, des)}, ${part(c, d)} font $${m * c / d}$ ${pl(m * c / d, un, des)}.`.replace(/ : (\$\\dfrac\{1\}\{\d+\}\$) font/, ' : $1 fait').replace(/, (\$\\dfrac\{1\}\{\d+\}\$) font/, ', $1 fait'),
fautes: [...(m === b * d ? [] : [{ a: String(b * d), m: `Ce nombre convient, car c'est un multiple de $${b}$ et de $${d}$. Mais il existe un nombre plus petit qui convient aussi.` }]),
{ a: String(b + d), m: `Tu as additionné les dénominateurs. Essaie avec ce nombre : peut-on faire $${b}$ paquets égaux, puis $${d}$ ?` }, { a: String(Math.max(b, d)), m: `Avec ce nombre, on peut faire $${Math.max(b, d)}$ paquets égaux. Mais peut-on aussi en faire $${Math.min(b, d)}$ ?` }]
});
}
],
3: [
() => {
const L = [2, 3, 4, 6, 8], [M, P, i] = cherche(() => { const S = pick([12, 14, 16, 20]), p = Array.from({ length: rnd(2, 3) }, () => pick(L)), y = S - p.reduce((s, z) => s + z, 0); return [S, p, rnd(0, p.length), y]; }, ([, p, , y]) => [2, 3, 4, 6, 7, 8, 12].includes(y) && new Set(p).size > 1 && p.reduce((s, z) => s + z, 0) !== y).slice(0, 3);
const s = P.reduce((u, z) => u + z, 0), y = M - s, l = [...P.slice(0, i), y, ...P.slice(i)], den = Math.max(...P.map((z) => 16 / pgcd(z, 16)), 16 / pgcd(M, 16));
const dit = l.map((z, j) => (j === i ? '?' : rep(z, 16)));
return exo({
title: 'Compléter une mesure de musique', skill: 'Additionner puis soustraire des fractions',
statement: `En musique, la durée des notes se compte en fractions de ronde. Dans ce morceau, les notes d'une mesure durent en tout ${M === 16 ? 'exactement $1$ ronde' : `$${fr(M, 16)}$ de ronde`}.\n\n${bande(l.map((z, j) => ({ v: z, t: dit[j], c: j === i ? C.orange : C.bleu })), { dit: `Bande qui représente une mesure, découpée en ${l.length} notes. Durées, de gauche à droite : ${dit.join(' ; ')}.` })}\n\nQuelle est la durée de la note marquée « ? », en fraction de ronde ?`, answer: rep(y, 16),
hint1: 'Commence par calculer la durée totale des notes connues.', hint2: `Écris toutes les durées avec le dénominateur $${den}$.`,
solution: `Notes connues : $${P.map((z) => fr(z, 16)).join(' + ')} = ${P.map((z) => frac(z * den / 16, den)).join(' + ')} = ${frac(s * den / 16, den)}$.\n\nCe qui manque : $${frac(M * den / 16, den)} - ${frac(s * den / 16, den)} = ${simp(y * den / 16, den)}$.\n\nLa note marquée « ? » dure $${fr(y, 16)}$ de ronde.`,
fautes: [{ a: rep(s, 16), m: 'C\'est la durée totale des notes connues. On demande ce qui manque pour compléter la mesure.' }, ...(M === 16 || s >= 16 || s === 8 ? [] : [{ a: rep(16 - s, 16), m: 'Tu as complété jusqu\'à une ronde entière. Relis la durée d\'une mesure dans ce morceau.' }]), { a: rep(M + s, 16), m: 'Tu as tout additionné. La durée de la mesure contient déjà celle des notes connues.' }]
});
},
() => {
const e = rnd(2, 5), T0 = cherche(() => { const [b, d] = pick([[4, 6], [6, 4], [6, 9], [9, 6], [6, 10], [10, 6], [3, 4], [4, 3], [6, 15], [10, 4], [12, 9], [5, 3], [2, 5]]), m = ppcm(b, d); return { b, d, m, k: m / b, l: m / d, a: rnd(1, b - 1), c: rnd(1, d - 1) }; }, (t) => {
const A = t.a * t.k, B = t.c * t.l, S = A + B;
return irr(t.a, t.b) && irr(t.c, t.d) && t.k > 1 && t.l > 1 && t.k !== t.l && (e < 5 || pgcd(S, t.m) > 1) && (e !== 3 || t.a + t.k !== A) && (e === 3 ? t.a + t.k + B : e === 2 ? A + t.c * t.k : S) % t.m !== 0;
});
const { a, b, c, d, m, k, l } = T0, c2 = e === 2 ? k : l, A = e === 3 ? a + k : a * k, B = c * c2, S = A + B, m2 = e === 4 ? 2 * m : m, g = pgcd(S, m2), p = prenom();
const lignes = [`$${frac(a, b)} + ${frac(c, d)}$`, `$= \\dfrac{${a} \\times ${k}}{${b} \\times ${k}} + \\dfrac{${c} \\times ${c2}}{${d} \\times ${l}}$`, `$= ${frac(A, m)} + ${frac(B, m)}$`, `$= ${frac(S, m2)}$`].concat(g > 1 ? [`$= ${frac(S / g, e === 5 ? m2 : m2 / g)}$`] : []);
const pourquoi = { 2: `Dans la deuxième fraction, le dénominateur est multiplié par $${l}$ et le numérateur par $${k}$. Il faut multiplier les deux par $${l}$.`, 3: `$${a} \\times ${k} = ${a * k}$, et non $${a + k}$ : le numérateur a été calculé avec une addition.`, 4: `Les parts gardent la même taille : le dénominateur reste $${m}$.`, 5: `Le numérateur a été divisé par $${g}$, mais pas le dénominateur.` }[e], vrai = a * k + c * l;
return exo({
title: 'Quelle est la première ligne fausse ?', skill: 'Contrôler un calcul ligne par ligne',
statement: `Voici le calcul ${p.de}.\n\n${lignes.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join('\n\n')}\n\nUne seule erreur a été faite, puis le calcul continue avec elle. Quel est le numéro de la **première** ligne fausse ?`, answer: String(e), acceptedAnswers: [`ligne ${e}`],
hint1: 'Compare chaque ligne à celle du dessus : les deux sont-elles égales ?', hint2: 'Vérifie dans l\'ordre : les multiplicateurs, les produits, le dénominateur du résultat, puis la simplification s\'il y en a une.',
solution: `La première ligne fausse est la ligne $${e}$. ${pourquoi}\n\nLe calcul juste donne $${frac(a * k, m)} + ${frac(c * l, m)} = ${simp(vrai, m)}$.`,
fautes: [{ a: '1', m: 'La ligne 1 est l\'énoncé : elle ne peut pas être fausse.' }, { a: lignes.map((t, i) => String(i + 1)).slice(1).filter((t) => t !== String(e)), m: 'Ce n\'est pas la première ligne fausse. Reprends du haut, et vérifie que chaque ligne est égale à celle du dessus.' }]
});
},
() => {
const [D, A] = cherche(() => [pick([12, 15, 18, 20, 24, 28, 30]), rnd(2, 40)], ([m, n]) => n + 2 < 2 * m && pgcd(n, m) > 1 && pgcd(n + 2, m) > 1 && n % m && (n + 2) % m), [a, b, c, d] = [A / pgcd(A, D), D / pgcd(A, D), (A + 2) / pgcd(A + 2, D), D / pgcd(A + 2, D)];
return exo({
title: 'Glisser une fraction entre deux autres', skill: 'Encadrer avec un dénominateur commun',
statement: `Un seul nombre entier $x$ convient. Lequel ?\n\n$$${frac(a, b)} < \\dfrac{x}{${D}} < ${frac(c, d)}$$`, answer: String(A + 1),
hint1: `Écris les deux autres fractions avec le dénominateur $${D}$.`, hint2: `La première devient $\\dfrac{${a} \\times ${D / b}}{${D}}$. Fais de même pour la dernière.`,
solution: `On écrit tout avec le dénominateur $${D}$ : $${frac(a, b)} = ${frac(A, D)}$ et $${frac(c, d)} = ${frac(A + 2, D)}$.\n\nLe seul entier entre $${A}$ et $${A + 2}$ est $${A + 1}$, donc $x = ${A + 1}$.`,
fautes: [{ a: String(A), m: 'Avec ce nombre, la fraction du milieu est égale à la première. Elle doit être strictement plus grande.' }, { a: String(A + 2), m: 'Avec ce nombre, la fraction du milieu est égale à la dernière. Elle doit être strictement plus petite.' },
...(c - a > 1 && a + 1 < A ? [{ a: Array.from({ length: Math.min(3, c - a - 1) }, (_, i) => String(a + 1 + i)), m: `Ce nombre est entre les numérateurs $${a}$ et $${c}$. Mais les parts n'ont pas la même taille : écris tout avec le dénominateur $${D}$.` }] : [])]
});
}
],
4: [
() => {
const R = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], base = pick([[2, 7, 6, 9, 5, 1, 4, 3, 8], [8, 1, 6, 3, 5, 7, 4, 9, 2], [4, 9, 2, 3, 5, 7, 8, 1, 6], [6, 7, 2, 1, 5, 9, 8, 3, 4]]);
const [D, t, K, Q, z] = cherche(() => [pick([10, 12, 15, 18, 20, 24]), rnd(0, 2), pick(R), pick(R), rnd(0, 8)], ([m, u, r, s, i]) => r.filter((j) => s.includes(j)).length === 1 && 15 + 3 * u !== m && s.includes(i) && !r.includes(i) && 2 * (base[i] + u) !== 15 + 3 * u), v = base.map((n) => n + t), S = 15 + 3 * t, [y1, y2] = Q.filter((i) => i !== z);
const vu = (i) => (i === z ? '?' : K.includes(i) || Q.includes(i) ? rep(v[i], D) : ''), noms = ['Ligne du haut', 'Ligne du milieu', 'Ligne du bas'];
const dessin = v.map((_, i) => rect(72 * (i % 3), 50 * Math.floor(i / 3), 72, 50, { fond: i === z ? C.orange : undefined, f: 0.25, w: 1.8 }) + (vu(i) ? T(72 * (i % 3) + 36, 50 * Math.floor(i / 3) + 31, vu(i), { t: 17, c: i === z ? C.orange : C.encre }) : '')).join('');
return exo({
title: 'Un carré magique de fractions', skill: 'Organiser un calcul en deux temps',
statement: `Dans ce carré magique, on trouve la même somme sur chaque ligne, sur chaque colonne et sur chaque diagonale.\n\n${fig(`Carré de 3 lignes et 3 colonnes. ${noms.map((n, i) => `${n} : ${[0, 1, 2].map((j) => vu(3 * i + j) || 'case vide').join(' ; ')}`).join('. ')}.`, dessin)}\n\nQuelle fraction faut-il écrire à la place de « ? » ?`, answer: rep(v[z], D),
hint1: 'Une ligne, une colonne ou une diagonale est déjà complète. Que donne-t-elle ?', hint2: `La somme magique est $${fr(S, D)}$. Cherche maintenant un alignement où il ne manque que « ? ».`,
solution: `**Trouver la somme magique.** Un alignement est complet : $${K.map((i) => fr(v[i], D)).join(' + ')} = ${K.map((i) => frac(v[i], D)).join(' + ')} = ${simp(S, D)}$.\n\n**Utiliser l'alignement qui contient « ? ».** Les deux autres nombres donnent $${frac(v[y1], D)} + ${frac(v[y2], D)} = ${frac(v[y1] + v[y2], D)}$.\n\n**Soustraire.** $${frac(S, D)} - ${frac(v[y1] + v[y2], D)} = ${simp(v[z], D)}$. La fraction cherchée est $${fr(v[z], D)}$.`,
fautes: [{ a: rep(S, D), m: 'C\'est la somme commune à toutes les lignes. Il reste à trouver ce que vaut la case « ? ».' }, { a: rep(v[y1] + v[y2], D), m: 'C\'est la somme des deux autres nombres de l\'alignement. Combien manque-t-il pour atteindre la somme magique ?' },
...(D > v[y1] + v[y2] && D !== 2 * (v[y1] + v[y2]) ? [{ a: rep(D - v[y1] - v[y2], D), m: 'Tu as complété jusqu\'à $1$. Mais ici, la somme magique n\'est pas $1$ : calcule-la.' }] : [])]
});
},
() => {
const p = prenom(), [deb, reste, unite, un, min, max, quoi] = pick([
[(u, v) => `Pendant une randonnée à vélo, un groupe parcourt ${u} du trajet le premier jour et ${v} le deuxième jour.`, (n) => `Il lui reste $${n}$ km à faire le dernier jour.`, 'km', '', 40, 100, 'Quelle est la longueur totale du trajet, en km ?'],
[(u, v) => `${p.nom} a lu ${u} d'un roman en janvier et ${v} en février.`, (n) => `Il lui reste $${n}$ pages à lire.`, 'pages', '', 90, 360, 'Combien de pages ce roman a-t-il ?'],
[(u, v) => `Pour une sortie, une classe dépense ${u} de son budget pour le car et ${v} pour l'entrée du musée.`, (n) => `Il lui reste $${n}$ €.`, '€', '', 150, 600, 'Quel était son budget de départ, en euros ?']]);
const [a, b, c, d, u] = cherche(() => { const [m, n] = pick([[3, 4], [3, 5], [4, 5], [4, 6], [2, 5], [3, 7], [6, 4], [5, 3], [2, 7], [6, 9], [4, 10]]); return [rnd(1, m - 1), m, rnd(1, n - 1), n, rnd(1, 30)]; }, ([w, m, y, n, k]) => { const D = ppcm(m, n), r = D - w * D / m - y * D / n; return irr(w, m) && irr(y, n) && r >= 2 && irr(r, D) && r / D < 0.5 && D * k >= min && D * k <= max && r * k > 4; });
const D = ppcm(b, d), A = a * D / b, B = c * D / d, r = D - A - B, tot = D * u;
return exo({
title: 'Retrouver la quantité de départ', skill: 'Remonter d\'une fraction au tout',
statement: `${deb(part(a, b), part(c, d))} ${reste(r * u)} ${quoi}`, answer: String(tot),
hint1: 'Quelle fraction du tout reste-t-il ? Rappelle-toi que le tout vaut $1$.', hint2: `Il reste $${frac(r, D)}$ du tout. Combien vaut alors $${frac(1, D)}$ ?`,
solution: `**Trouver la fraction qui reste.** $${frac(a, b)} + ${frac(c, d)} = ${frac(A, D)} + ${frac(B, D)} = ${frac(A + B, D)}$, donc il reste $${frac(D, D)} - ${frac(A + B, D)} = ${frac(r, D)}$ du tout.\n\n**Calculer une part.** $${frac(r, D)}$ du tout valent $${r * u}$ ${unite}, donc $${frac(1, D)}$ vaut $${r * u} \\div ${r} = ${u}$ ${unite}.\n\n**Calculer le tout.** $${u} \\times ${D} = ${tot}$ ${unite}.`,
fautes: [{ a: String(u), m: 'C\'est la valeur d\'une seule part, une fois tout écrit avec le même dénominateur. Combien de parts le tout contient-il ?' }, { a: String(tot - r * u), m: 'C\'est ce qui correspond aux deux premières fractions. Il faut y ajouter ce qui reste.' },
{ a: [rep(Math.round(r * u * b / a * 100) / 100), rep(Math.round(r * u * d / c * 100) / 100)], m: 'Tu as fait comme si le reste était l\'une des deux fractions de l\'énoncé. Calcule d\'abord quelle fraction du tout il reste.' }]
});
},
() => {
const jour = (a, b, H) => { let h = 0, j = 0; while (j < 40) { j++; h += a; if (h >= H) return j; h -= b; } return 99; };
const [a, b, c, d, H] = cherche(() => [rnd(1, 7), pick([2, 3, 4, 5, 6, 8]), rnd(1, 5), pick([3, 4, 5, 6, 8, 9, 10, 12]), rnd(1, 5)], ([w, m, y, n, h]) => { if (w >= m || y >= n || !irr(w, m) || !irr(y, n) || m === n) return false; const D = ppcm(m, n), A = w * D / m, B = y * D / n; if (D > 30 || A <= B) return false; const j = jour(A, B, h * D); return j >= 4 && j <= 9 && Math.ceil(h * D / (A - B)) !== j && Math.ceil(h * D / A) !== j; });
const D = ppcm(b, d), A = a * D / b, B = c * D / d, net = A - B, j = jour(A, B, H * D), naif = Math.ceil(H * D / net), avant = (j - 1) * net;
return exo({
title: 'L\'escargot et le mur', skill: 'Résoudre un problème par étapes',
statement: `Un escargot est au pied d'un mur de $${H}$ m de haut. Chaque jour, il monte de $${frac(a, b)}$ de mètre. Chaque nuit, il glisse et redescend de $${frac(c, d)}$ de mètre.\n\nQuel jour atteint-il le haut du mur pour la première fois ? Le premier jour porte le numéro $1$. *Écrire seulement le numéro du jour.*`, answer: String(j),
hint1: 'De combien l\'escargot avance-t-il en un jour et une nuit ? Et le dernier jour, glisse-t-il avant d\'arriver en haut ?', hint2: `Après un jour et une nuit, il a gagné $${frac(A, D)} - ${frac(B, D)} = ${frac(net, D)}$ de mètre.`,
solution: `**Avance en un jour et une nuit.** $${frac(a, b)} - ${frac(c, d)} = ${frac(A, D)} - ${frac(B, D)} = ${frac(net, D)}$ de mètre.\n\n**Le dernier jour est à part.** Il arrive en haut avant de glisser. Il lui suffit donc d'être, le matin, à $${frac(A, D)}$ ou moins du haut, c'est-à-dire au moins à la hauteur $${frac(H * D, D)} - ${frac(A, D)} = ${frac(H * D - A, D)}$.\n\n**Compter.** Après $${j - 2}$ nuits, il est à $${frac((j - 2) * net, D)}$ : c'est trop bas. Après $${j - 1}$ nuits, il est à $${frac(avant, D)}$ : cela convient.\n\nIl atteint le haut le jour numéro $${j}$.`,
fautes: [{ a: String(naif), m: 'Tu as peut-être compté la même avance chaque jour. Le dernier jour, l\'escargot arrive en haut avant de glisser.' }, { a: String(Math.ceil(H * D / A)), m: 'C\'est le nombre de jours qu\'il faudrait si l\'escargot ne glissait jamais. Que se passe-t-il chaque nuit ?' },
...(Math.ceil(H * D / A) === j - 1 ? [] : [{ a: String(j - 1), m: 'Écris sa hauteur chaque soir, puis chaque matin. Est-il déjà en haut ce soir-là ?' }])]
});
},
() => {
const [u, v, w] = pick([['a', 'b', 'd'], ['x', 'y', 'n'], ['m', 'p', 'c'], ['r', 's', 't']]), f = (n, m) => `\\dfrac{${n}}{${m}}`, k = rnd(0, 1);
return ordre(k ? {
titre: 'Reconstruire une démonstration avec des lettres', competence: 'Démontrer une règle sur les fractions', redaction: true,
sujet: `$${u}$, $${v}$ et $${w}$ sont trois nombres, avec $${w} \\neq 0$. On veut démontrer que $${f(u, w)} - ${f(v, w)} = ${f(`${u} - ${v}`, w)}$.`,
etapes: [`On multiplie la différence par $${w}$ : on écrit $${w} \\times \\left(${f(u, w)} - ${f(v, w)}\\right)$.`, `On distribue : ce produit est égal à $${w} \\times ${f(u, w)} - ${w} \\times ${f(v, w)}$.`, `Dans cette expression, $${w} \\times ${f(u, w)} = ${u}$ et $${w} \\times ${f(v, w)} = ${v}$ : on obtient $${u} - ${v}$.`, `La différence de départ, multipliée par $${w}$, donne donc $${u} - ${v}$ : c'est le quotient $${f(`${u} - ${v}`, w)}$.`],
retenir: 'Pour démontrer qu\'un nombre est un quotient, on le multiplie par le dénominateur et on regarde ce qu\'on obtient.', indice: 'La première étape crée un produit, la deuxième le développe.'
} : {
titre: 'Reconstruire une démonstration avec des lettres', competence: 'Démontrer une règle sur les fractions', redaction: true,
sujet: `$${u}$, $${v}$ et $${w}$ sont trois nombres, avec $${v} \\neq 0$ et $${w} \\neq 0$. On veut démontrer que $${f(u, v)} = ${f(`${u} \\times ${w}`, `${v} \\times ${w}`)}$.`,
etapes: [`On appelle $q$ le nombre $${f(u, v)}$.`, `Par définition du quotient, on a alors $${v} \\times q = ${u}$.`, `On multiplie par $${w}$ ces deux nombres égaux : $${v} \\times q \\times ${w} = ${u} \\times ${w}$.`, `On change l'ordre des facteurs à gauche : $(${v} \\times ${w}) \\times q = ${u} \\times ${w}$.`, `Le nombre $q$, multiplié par $${v} \\times ${w}$, donne $${u} \\times ${w}$ : c'est le quotient $${f(`${u} \\times ${w}`, `${v} \\times ${w}`)}$.`],
retenir: 'Multiplier en haut et en bas par un même nombre non nul ne change pas le quotient.', indice: 'On commence par donner un nom au nombre étudié, puis on utilise la définition du quotient.'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N3"] = "0fbc98";
