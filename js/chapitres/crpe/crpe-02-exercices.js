// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN1(tier = 1, mastery = 0) {
return this._h3a_run('N1', tier, mastery, {
1: ['L', 'rel1', 'nature1', 'simp'],
2: ['L', 'rel2', 'add2', 'dec2', 'simp'],
3: ['L', 'prio3', 'prob3', 'vf3', 'prod3'],
4: ['L', 'tank4', 'inv4', 'nest4', 'mid4']
});
},
generate4N2(tier = 1, mastery = 0) {
return this._h4_run('4N2', tier, mastery);
},
generate5N3(tier = 1, mastery = 0) {
return this._h5_run('5N3', tier, mastery);
},
_h4_prodSol(lhs, nums, dens, opts = {}) {
const { lead = '', sign = '' } = opts;
const N = nums.slice(), D = dens.slice(), fac = [];
for (let i = 0; i < N.length; i++) {
for (let j = 0; j < D.length; j++) {
if (N[i] > 1 && N[i] === D[j]) { fac.push(N[i]); N[i] = 1; D[j] = 1; break; }
}
}
for (let i = 0; i < N.length; i++) {
for (let j = 0; j < D.length; j++) {
const g = this.gcd(N[i], D[j]);
if (g > 1) { fac.push(g); N[i] /= g; D[j] /= g; }
}
}
const prod = a => a.reduce((x, y) => x * y, 1);
const R = `${sign}${this.formatFraction(prod(N), prod(D))}`;
const head = `${lhs} = ${lead ? `${lead} = ` : ''}${sign}\\frac{${nums.join(' \\times ')}}{${dens.join(' \\times ')}}`;
if (!fac.length) return `$$${head} = ${R}$$`;
const n1 = N.filter(x => x > 1), d1 = D.filter(x => x > 1);
const pre = lhs ? `${lhs} = ` : '';
let end;
if (n1.length <= 1 && d1.length <= 1) end = `${pre}${R}`;
else if (!d1.length) end = `${pre}${sign}${n1.join(' \\times ')} = ${R}`;
else end = `${pre}${sign}\\frac{${n1.length ? n1.join(' \\times ') : '1'}}{${d1.join(' \\times ')}} = ${R}`;
const names = fac.map(g => `$${g}$`);
const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}` : names[0];
return `$$${head}$$\nOn simplifie avant de multiplier (facteur${fac.length > 1 ? 's' : ''} commun${fac.length > 1 ? 's' : ''} : ${list}) :\n$$${end}$$`;
},
_h4_sumSol(lhs, a, b, op, p, q) {
const L = b * q / this.gcd(b, q);
const A = a * L / b, P = p * L / q, T = op === '+' ? A + P : A - P;
const chain = [`${this._h4_fr(a, b)} ${op} ${this._h4_fr(p, q)}`];
if (b !== L || q !== L) chain.push(`\\frac{${A}}{${L}} ${op} \\frac{${P}}{${L}}`);
chain.push(this._h4_fr(T, L, false));
if (this.gcd(Math.abs(T), L) > 1) chain.push(this._h4_fr(T, L));
return `$$${lhs} = ${chain.join(' = ')}$$`;
},
_h4_cfg4N2() {
const PROD = 'Produit de fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ ; on simplifie les facteurs communs au numérateur et au dénominateur.';
const DIV = 'Diviser par un nombre non nul, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
const SUM = 'Somme de fractions : on les réduit au même dénominateur, puis on additionne les numérateurs en gardant ce dénominateur.';
return {
bw: [2.5, 2.5, 2.5, 1],
h2: PROD,
patch: [
[/^Produit de deux fractions/, { h1: 'Avant de multiplier, cherche si un numérateur et un dénominateur ont un diviseur commun : simplifier d\'abord évite les grands nombres.', h2: PROD }],
[/Produit d'un entier et d'une fraction/, { h1: 'Un entier peut s\'écrire comme une fraction de dénominateur 1 : seul le numérateur est multiplié par l\'entier.', h2: `${PROD} Ici $n = \\frac{n}{1}$.` }],
[/trois fractions en cascade/, { h1: 'Écris le produit sur une seule barre de fraction sans effectuer les multiplications, puis barre les facteurs présents à la fois en haut et en bas.', h2: PROD }],
[/simplification croisée/, { h1: 'Repère le nombre qui apparaît à la fois dans un numérateur et dans un dénominateur : il se simplifie avant tout calcul.', h2: `${PROD} Un même facteur au numérateur et au dénominateur se simplifie : $\\frac{a \\times k}{k \\times b} = \\frac{a}{b}$.` }],
[/Division de fractions/, { h1: 'Transforme la division en multiplication : garde la première fraction et renverse la seconde.', h2: DIV }],
[/Division d'une fraction par un entier/, { h1: 'Écris l\'entier comme une fraction, puis multiplie par son inverse.', h2: `${DIV} L'inverse de l'entier $n$ est $\\frac{1}{n}$.` }],
[/Division d'un entier par une fraction/, { h1: 'Remplace « diviser par la fraction » par « multiplier par la fraction renversée ».', h2: DIV }],
[/Inverse d'une fraction/, { h1: 'Deux nombres sont inverses l\'un de l\'autre lorsque leur produit est égal à 1.', h2: 'L\'inverse de $\\frac{a}{b}$ (avec $a \\neq 0$ et $b \\neq 0$) est $\\frac{b}{a}$ : on échange numérateur et dénominateur.' }],
[/soustraction et produit/, { h1: 'Le produit est prioritaire : commence par lui, puis soustrais en mettant au même dénominateur.', h2: `${PROD} ${SUM}` }],
[/division puis addition/, { h1: 'La division est prioritaire sur l\'addition : remplace-la par une multiplication par l\'inverse, puis additionne.', h2: `${DIV} ${SUM}` }],
[/addition et produit/, { h1: 'Ne commence pas par l\'addition : la multiplication est prioritaire.', h2: `${PROD} ${SUM}` }],
[/parenthèses prioritaires/, { h1: 'Calcule d\'abord la somme entre parenthèses (même dénominateur), puis multiplie le résultat par la dernière fraction.', h2: `${SUM} ${PROD}` }],
[/Fraction à étages/, { h1: 'Calcule séparément le numérateur et le dénominateur de la grande fraction, chacun sous la forme d\'une seule fraction, puis divise.', h2: `Une fraction de fractions est un quotient : $\\dfrac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} \\times \\frac{d}{c}$. ${SUM}` }]
]
};
},
_h4_base4N2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['prod_two', 'prod_int_frac', 'cross_simplify', 'prod_three']);
if (subType === 'prod_two') {
const a = this.randInt(2, 9);
const b = this.randInt(3, 12, [a]);
const c = this.randInt(2, 9);
const d = this.randInt(3, 12, [c]);
const num = a * c;
const den = b * d;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 1,
title: "Produit de deux fractions",
statement: `Calculer et simplifier si possible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 2/5",
hint1: "Pour multiplier deux fractions, multiplie les numérateurs entre eux et les dénominateurs entre eux.",
solution: this._h4_prodSol('P', [a, c], [b, d])
};
} else if (subType === 'prod_int_frac') {
const k = this.randInt(2, 10);
const a = this.randInt(1, 8);
const b = this.randInt(3, 12, [a]);
const num = k * a;
const [sN, sD] = this.simplifyFraction(num, b);
return {
chapterId: '4N2',
tier: 1,
title: "Produit d'un entier et d'une fraction",
statement: `Calculer et simplifier si possible :\n$$P = ${k} \\times \\frac{${a}}{${b}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 4/3",
hint1: `Écris $${k} = \\frac{${k}}{1}$ : multiplie l'entier directement par le numérateur.`,
solution: this._h4_prodSol('P', [k, a], [b])
};
} else if (subType === 'cross_simplify') {
const a = this.randInt(2, 9);
const b = this.randInt(3, 15);
const c = this.randInt(4, 15, [a, b]);
const num = a * b;
const den = b * c;
const [sN, sD] = this.simplifyFraction(a, c);
return {
chapterId: '4N2',
tier: 1,
title: "Multiplication de fractions avec simplification croisée",
statement: `Calculer et simplifier si possible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${b}}{${c}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/2",
hint1: `Remarque que le nombre $${b}$ apparaît à la fois au dénominateur et au numérateur : tu peux simplifier directement par $${b}$ !`,
solution: this._h4_prodSol('P', [a, b], [b, c])
};
} else {
const b = this.randInt(2, 5);
const c = this.randInt(b + 1, 9);
const f = this.randInt(c + 1, 15);
const [sN, sD] = this.simplifyFraction(1, f);
return {
chapterId: '4N2',
tier: 1,
title: "Produit de trois fractions en cascade",
statement: `Calculer et simplifier si possible :\n$$P = \\frac{1}{${b}} \\times \\frac{${b}}{${c}} \\times \\frac{${c}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
hint1: `Simplifie les $${b}$ et les $${c}$ qui apparaissent à la fois en haut et en bas avant de calculer.`,
solution: `En simplifiant les facteurs communs $${b}$ et $${c}$ :\n$$P = \\frac{1 \\times \\cancel{${b}} \\times \\cancel{${c}}}{\\cancel{${b}} \\times \\cancel{${c}} \\times ${f}} = \\frac{1}{${f}}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['div_two', 'inverse_def', 'div_int_frac', 'div_frac_int']);
if (subType === 'div_two') {
let a, b, c, d;
do {
a = this.randInt(2, 9);
b = this.randInt(2, 9, [a]);
c = this.randInt(2, 9);
d = this.randInt(2, 9, [c]);
} while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
const num = a * d;
const den = b * c;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 2,
title: "Division de fractions (Multiplier par l'inverse)",
statement: `Calculer et simplifier si possible :\n$$Q = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 3/4",
hint1: `Diviser par une fraction revient à multiplier par son inverse : $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.`,
solution: this._h4_prodSol('Q', [a, d], [b, c], { lead: `\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}` })
};
} else if (subType === 'inverse_def') {
const a = this.randInt(2, 12);
let b = this.randInt(2, 12, [a]);
while (this.gcd(a, b) !== 1) b = this.randInt(2, 12, [a]);
return {
chapterId: '4N2',
tier: 2,
title: "Inverse d'une fraction",
statement: `Quel est l'inverse de la fraction $\\frac{${a}}{${b}}$ ? (Donner sous la forme a/b)`,
type: 'exact',
answer: `${b}/${a}`,
hint1: "L'inverse d'une fraction non nulle $\\frac{a}{b}$ est $\\frac{b}{a}$.",
solution: `L'inverse de $\\frac{${a}}{${b}}$ est :\n$$\\frac{1}{\\frac{${a}}{${b}}} = \\frac{${b}}{${a}}$$`
};
} else if (subType === 'div_int_frac') {
const k = this.randInt(2, 9);
const a = this.randInt(1, 6);
let b = this.randInt(2, 9, [a]);
while (this.gcd(a, b) !== 1) b = this.randInt(2, 9, [a]);
const num = k * b;
const den = a;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 2,
title: "Division d'un entier par une fraction",
statement: `Calculer et simplifier si possible :\n$$D = ${k} \\div \\frac{${a}}{${b}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 6/5",
hint1: `Diviser par $\\frac{${a}}{${b}}$ revient à multiplier par son inverse $\\frac{${b}}{${a}}$ : $${k} \\times \\frac{${b}}{${a}}$.`,
solution: this._h4_prodSol('D', [k, b], [a], { lead: `${k} \\times \\frac{${b}}{${a}}` })
};
} else {
const a = this.randInt(2, 9);
let b = this.randInt(2, 9, [a]);
while (this.gcd(a, b) !== 1) b = this.randInt(2, 9, [a]);
const k = this.randInt(2, 6);
const num = a;
const den = b * k;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 2,
title: "Division d'une fraction par un entier",
statement: `Calculer et simplifier si possible :\n$$D = \\frac{${a}}{${b}} \\div ${k}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 2/15",
hint1: `Diviser par $${k}$ revient à multiplier par son inverse $\\frac{1}{${k}}$ : $\\frac{${a}}{${b}} \\times \\frac{1}{${k}}$.`,
solution: this._h4_prodSol('D', [a, 1], [b, k], { lead: `\\frac{${a}}{${b}} \\times \\frac{1}{${k}}` })
};
}
} else if (t === 3) {
const subType = this.randChoice(['add_mult', 'sub_mult', 'par_mult', 'div_add']);
if (subType === 'add_mult') {
const b = this.randChoice([2, 3, 5]);
let a; do { a = this.randInt(1, 4); } while (this.gcd(a, b) !== 1);
const d = this.randChoice([2, 4]);
let c; do { c = this.randInt(1, 3); } while (this.gcd(c, d) !== 1);
const f = this.randChoice([3, 5]);
let e; do { e = this.randInt(1, 3); } while (this.gcd(e, f) !== 1);
const prodNum = c * e;
const prodDen = d * f;
const numTotal = a * prodDen + prodNum * b;
const denTotal = b * prodDen;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
const [pN, pD] = this.simplifyFraction(prodNum, prodDen);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées : addition et produit",
statement: `Calculer et simplifier si possible :\n$$A = \\frac{${a}}{${b}} + \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 7/10",
hint1: `La multiplication est prioritaire : calcule d'abord $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${prodNum}}{${prodDen}}$, puis additionne avec $\\frac{${a}}{${b}}$.`,
solution: `1. Multiplication prioritaire :\n${this._h4_prodSol(`\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}`, [c, e], [d, f])}\n2. Addition, au même dénominateur :\n${this._h4_sumSol('A', a, b, '+', pN, pD)}`
};
} else if (subType === 'sub_mult') {
const b = this.randChoice([2, 3]);
let a; do { a = this.randInt(2, 5); } while (this.gcd(a, b) !== 1);
const c = 1;
const d = this.randChoice([2, 3]);
const e = 1;
const f = this.randChoice([4, 5]);
const prodNum = c * e;
const prodDen = d * f;
const numTotal = a * prodDen - prodNum * b;
const denTotal = b * prodDen;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées : soustraction et produit",
statement: `Calculer et simplifier si possible :\n$$B = \\frac{${a}}{${b}} - \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 11/12",
hint1: `Calcule d'abord le produit prioritaire $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$, puis soustrais.`,
solution: `1. Produit : $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${prodNum}}{${prodDen}}$.\n2. Différence, au même dénominateur :\n${this._h4_sumSol('B', a, b, '-', prodNum, prodDen)}`
};
} else if (subType === 'par_mult') {
const b = this.randChoice([4, 5, 6, 7, 9]);
const a = this.randInt(1, 3);
const c = this.randInt(1, 3);
const sumNum = a + c;
const f = this.randChoice([3, 5, 7]);
let e; do { e = this.randInt(1, 4); } while (this.gcd(e, f) !== 1);
const numTotal = sumNum * e;
const denTotal = b * f;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
const [rN, rD] = this.simplifyFraction(sumNum, b);
const sumF = this.formatFraction(sumNum, b);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées avec parenthèses prioritaires",
statement: `Calculer et simplifier si possible :\n$$C = \\left(\\frac{${a}}{${b}} + \\frac{${c}}{${b}}\\right) \\times \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 4/5",
hint1: `Les parenthèses sont prioritaires : calcule d'abord $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${b}}$, puis multiplie par $\\frac{${e}}{${f}}$.`,
solution: `1. Parenthèse prioritaire :\n$$\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${b}}${rD !== b ? ` = ${sumF}` : ''}$$\n2. Produit :\n${this._h4_prodSol('C', [rN, e], rD === 1 ? [f] : [rD, f], { lead: `${sumF} \\times \\frac{${e}}{${f}}` })}`
};
} else {
let a, b, c, d, e, f, n1, d1, N, D, L;
do {
a = this.randInt(1, 9); b = this.randInt(2, 9); c = this.randInt(1, 9); d = this.randInt(2, 9); e = this.randInt(1, 7); f = this.randInt(2, 9);
[n1, d1] = this.simplifyFraction(a * d, b * c); [N, D] = this.simplifyFraction(n1 * f + e * d1, d1 * f); L = d1 * f / this.gcd(d1, f);
} while (this.gcd(a, b) > 1 || this.gcd(c, d) > 1 || this.gcd(e, f) > 1 || c === 1 || d1 > 12 || n1 > 15 || L > 30 || N > 50);
const avant = Math.random() < 0.5, fr = (n, m) => this._h4_fr(n, m, false), div = `${fr(a, b)} \\div ${fr(c, d)}`;
const rep = (n, m) => { const [x, y] = this.simplifyFraction(n, m); return y === 1 ? String(x) : `${x}/${y}`; }, ans = rep(N, D);
return this._h4_Q('4N2', 3, {
title: 'Opérations combinées : division puis addition',
statement: `Calculer et simplifier si possible :\n$$D = ${avant ? `${fr(e, f)} + ${div}` : `${div} + ${fr(e, f)}`}$$`,
answer: ans,
placeholder: 'Ex: 4/5',
hint1: 'Il n\'y a pas de parenthèses : par quelle opération faut-il commencer ? Recopie l\'autre fraction sans y toucher.',
hint2: `Diviser par une fraction, c'est multiplier par son inverse : $${div} = ${fr(a, b)} \\times ${fr(d, c)}$.`,
solution: `1. La division est prioritaire : on multiplie par l'inverse du diviseur.\n${this._h4_prodSol(div, [a, d], [b, c], { lead: `${fr(a, b)} \\times ${fr(d, c)}` })}\n2. Addition, au même dénominateur :\n${avant ? this._h4_sumSol('D', e, f, '+', n1, d1) : this._h4_sumSol('D', n1, d1, '+', e, f)}`,
fautes: [
{ a: rep(a * c * f + b * d * e, b * d * f), m: 'Tu as multiplié au lieu de diviser : la fraction placée après le signe $\\div$ n\'a pas été inversée.' },
{ a: avant ? rep((e * b + a * f) * d, f * b * c) : rep(a * d * f, b * (c * f + e * d)), m: 'Tu as commencé par l\'addition. La division est prioritaire : calcule-la d\'abord.' },
{ a: rep(n1, d1), m: 'C\'est le résultat de la division. Il reste une addition à faire.' },
{ a: rep(n1 + e, d1 + f), m: 'Pour additionner, tu as ajouté les numérateurs et les dénominateurs. Cherche d\'abord un dénominateur commun.' }
].filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i), _v: { k: '4N2.divAdd' }
});
}
} else {
let a, b, c, d, e, f, g, h;
const frac = () => {
let n, den;
do { den = this.randInt(2, 7); n = this.randInt(1, 6); } while (this.gcd(n, den) !== 1);
return [n, den];
};
do {
[a, b] = frac(); [c, d] = frac(); [e, f] = frac(); [g, h] = frac();
} while (a * d - c * b <= 0 || b === d || f === h);
const topN = a * d - c * b;
const topD = b * d;
const bottomN = e * h + g * f;
const bottomD = f * h;
const finalN = topN * bottomD;
const finalD = topD * bottomN;
const fr = (x, y) => `\\frac{${x}}{${y}}`;
const expr = `\\frac{${fr(a, b)} - ${fr(c, d)}}{${fr(e, f)} + ${fr(g, h)}}`;
return {
chapterId: '4N2',
tier: 4,
title: "Défi : Fraction à étages complexe (Quotient composé)",
statement: `Calculer et simplifier si possible la valeur exacte de :\n$$F = ${expr}$$`,
type: 'exact',
answer: this.fracAnswer(finalN, finalD),
hint1: "Calcule séparément le numérateur et le dénominateur (même dénominateur), puis divise en multipliant par l'inverse.",
solution: `**Étape 1 (numérateur).** $$${fr(a, b)} - ${fr(c, d)} = \\frac{${a * d} - ${c * b}}{${topD}} = ${fr(topN, topD)}$$\n**Étape 2 (dénominateur).** $$${fr(e, f)} + ${fr(g, h)} = \\frac{${e * h} + ${g * f}}{${bottomD}} = ${fr(bottomN, bottomD)}$$\n**Étape 3 (quotient).** Diviser, c'est multiplier par l'inverse :\n${this._h4_prodSol('F', [topN, bottomD], [topD, bottomN], { lead: `${fr(topN, topD)} \\times ${fr(bottomD, bottomN)}` })}`
}; }
},
_h4_fams4N2(t) {
const Q = o => this._h4_Q('4N2', t, o);
const F = (n, d) => this._h4_fr(n, d);
const Fr = (n, d) => this._h4_fr(n, d, false);
const A = (n, d) => this.fracAnswer(n, d);
const H2_PROD = 'Pour multiplier deux fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$. Le signe se trouve avec la règle des signes, et on simplifie avant de multiplier si possible.';
const H2_DIV = 'Diviser par une fraction non nulle, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
const H2_SUM = 'Pour additionner ou soustraire deux fractions, on les écrit d\'abord avec un même dénominateur, puis on additionne (ou soustrait) les numérateurs.';
const pf = () => {
const b = this.randInt(2, 9); let a; do { a = this.randInt(1, 11); } while (a === b);
return [a, b];
};
const pfi = () => {
const b = this.randInt(2, 9); let a; do { a = this.randInt(1, 11); } while (this.gcd(a, b) !== 1);
return [a, b];
};
const lcm = (x, y) => x * y / this.gcd(x, y);
const Qm = (o, good, bad) => this._h4_mcq('4N2', t, o, good, bad);
const conv = (n, d, L) => (d === L ? null : `${Fr(n, d)} = \\frac{${n * L / d}}{${L}}`);
const comparer = (n1, d1, n2, d2) => {
const X = Fr(n1, d1), Y = Fr(n2, d2), L = lcm(d1, d2);
const N1 = n1 * L / d1, N2 = n2 * L / d2;
const op = N1 < N2 ? '<' : N1 > N2 ? '>' : '=';
const rel = o => `$${X} ${o} ${Y}$`;
const ch = [conv(n1, d1, L), conv(n2, d2, L)].filter(Boolean);
let hint1, hint2, solution;
if ((n1 < 0) !== (n2 < 0)) {
hint1 = 'Regarde d\'abord le signe de chacun des deux nombres.';
hint2 = 'Un nombre négatif est toujours plus petit qu\'un nombre positif.';
solution = `**Méthode.** $${n1 < 0 ? X : Y}$ est négatif et $${n1 < 0 ? Y : X}$ est positif. Or un nombre négatif est toujours plus petit qu'un nombre positif.\n**Conclusion :** $${X} ${op} ${Y}$.`;
} else if (d1 === d2) {
hint1 = 'Les deux fractions ont le même dénominateur, qui est positif : compare leurs numérateurs.';
hint2 = `Il reste à comparer $${n1}$ et $${n2}$${n1 < 0 ? ' : aide-toi de la droite graduée' : ''}.`;
solution = `**Méthode.** Les deux fractions ont le même dénominateur positif : elles sont rangées comme leurs numérateurs.\n$$${n1} ${op} ${n2}$$\n**Conclusion :** $${X} ${op} ${Y}$.`;
} else {
hint1 = 'Écris les deux fractions avec un même dénominateur positif, puis compare leurs numérateurs.';
hint2 = `Le dénominateur $${L}$ convient. ${ch.length > 1 ? `Par exemple, $${ch[0]}$. Écris aussi l'autre fraction avec ce dénominateur.` : `Multiplie le numérateur et le dénominateur de $${d1 === L ? Y : X}$ par $${L / (d1 === L ? d2 : d1)}$.`} Il reste à comparer les numérateurs.`;
solution = `**Étape 1 (même dénominateur).** Le dénominateur positif $${L}$ convient :\n$$${ch.join(' \\quad \\text{et} \\quad ')}$$\n**Étape 2 (comparaison).** On compare les numérateurs :\n$$${N1} ${op} ${N2}$$\n**Conclusion :** $${X} ${op} ${Y}$.`;
}
return Qm({
title: 'Comparer deux fractions',
statement: `Comparer les nombres $${X}$ et $${Y}$. Quelle relation est vraie ?`,
hint1, hint2, solution,
_v: { k: '4N2.comparer', n1, d1, n2, d2 }
}, rel(op), ['<', '>', '='].filter(o => o !== op).map(rel));
};
const T = {
1: [
() => {
const [a, b] = pf(), [c, d] = pf();
const s1 = this.randChoice([1, -1]), s2 = s1 > 0 ? -1 : this.randChoice([1, -1]);
const n1 = s1 * a, n2 = s2 * c;
const N = n1 * n2, D = b * d;
return Q({
title: 'Produit de fractions de signes quelconques',
statement: `Calculer et simplifier si possible :\n$$P = ${Fr(n1, b)} \\times ${n2 < 0 ? `\\left(${Fr(n2, d)}\\right)` : Fr(n2, d)}$$`,
answer: A(N, D),
hint1: 'Commence par le signe du produit (règle des signes), puis multiplie les numérateurs entre eux et les dénominateurs entre eux.',
hint2: H2_PROD,
solution: `**Étape 1 (signe).** ${(n1 < 0) === (n2 < 0) ? 'Deux facteurs de même signe : le produit est positif.' : 'Deux facteurs de signes contraires : le produit est négatif.'}\n**Étape 2 (produit).** ${this._h4_prodSol('P', [a, c], [b, d], { sign: (n1 < 0) !== (n2 < 0) ? '-' : '' })}`,
_v: { k: '4N2.prodRel', n1, d1: b, n2, d2: d }
});
},
() => {
const d = this.randInt(2, 9), k = this.randInt(2, 12);
let n; do { n = this.randInt(1, d - 1); } while (this.gcd(n, d) !== 1);
const Qt = d * k, v = n * k;
const ctx = this.randChoice([['élèves d\'une classe de', 'élèves', 'sont externes'], ['pages d\'un livre de', 'pages', 'ont déjà été lues'], ['km d\'une randonnée de', 'km', 'ont déjà été parcourus']]);
return Q({
title: 'Fraction d\'une quantité',
statement: `Les $${F(n, d)}$ des ${ctx[0]} $${Qt}$ ${ctx[1]} ${ctx[2]}.\n**Combien cela représente-t-il ${ctx[1] === 'élèves' ? 'd\'élèves' : `de ${ctx[1]}`} ?**`,
answer: String(v),
hint1: '« Prendre les $\\frac{a}{b}$ de » une quantité revient à multiplier cette quantité par $\\frac{a}{b}$.',
hint2: `$\\frac{a}{b} \\times Q = \\frac{a \\times Q}{b} = a \\times (Q \\div b)$ : on peut d'abord diviser par $b$, puis multiplier par $a$.`,
solution: `**Méthode.** Prendre une fraction d'une quantité, c'est multiplier.\n$$${F(n, d)} \\times ${Qt} = ${n} \\times (${Qt} \\div ${d}) = ${n} \\times ${k} = ${v}$$\n**Conclusion :** cela représente ${v} ${ctx[1]}.`,
_v: { k: '4N2.fracDe', n, d, Qt }
});
},
() => {
const [p1, p2] = this.randChoice([[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [2, 2]]);
const p = Math.max(p1, p2);
const tire = pi => (pi === p ? this.randInt(2, 49) : this.randInt(2, 9));
let i1, i2, N, D;
do {
i1 = tire(p1); i2 = tire(p2);
N = i1 * 10 ** (p - p1); D = i2 * 10 ** (p - p2);
} while ((p1 > 0 && i1 % 10 === 0) || (p2 > 0 && i2 % 10 === 0) || N === D);
const s = this.randChoice([1, -1]), k = 10 ** p;
const x = this.formatDecimal(s * i1 / 10 ** p1), y = this.formatDecimal(i2 / 10 ** p2);
const pool = [p1 > p2 ? [i1, i2] : [N * 10, D], p1 < p2 ? [i1, i2] : [N, D * 10], [D, N]];
const bad = pool.map(([u, w]) => `$${Fr(s * u, w)}$`);
return Qm({
title: 'Écrire un quotient de décimaux comme quotient d\'entiers',
statement: `Écrire le quotient $\\dfrac{${x}}{${y}}$ sous la forme d'un quotient de deux entiers relatifs.`,
hint1: 'Multiplie le numérateur et le dénominateur par une même puissance de $10$, choisie pour que les deux deviennent entiers.',
hint2: `Il y a au plus ${p === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule : multiplie le numérateur et le dénominateur par $${k}$.`,
solution: `**Méthode.** Un quotient ne change pas quand on multiplie son numérateur et son dénominateur par un même nombre non nul. On choisit ici $${k}$, pour que les deux deviennent entiers.\n$$\\frac{${x}}{${y}} = \\frac{${x} \\times ${k}}{${y} \\times ${k}} = ${Fr(s * N, D)}$$\n**Conclusion :** ce quotient s'écrit comme un quotient de deux entiers relatifs : c'est un nombre rationnel.`,
_v: { k: '4N2.quotEntiers', i1: s * i1, p1, i2, p2 }
}, `$${Fr(s * N, D)}$`, bad);
},
() => {
const s = this.randInt(1, 3) === 1 ? -1 : 1;
if (this.randChoice([true, false])) {
const d = this.randInt(3, 13);
let a, c; do { a = this.randInt(1, 2 * d); c = this.randInt(1, 2 * d); } while (a === c || a % d === 0 || c % d === 0);
return comparer(s * a, d, s * c, d);
}
const b = this.randInt(2, 8), k = this.randInt(2, 5);
let a; do { a = this.randInt(1, 2 * b - 1); } while (this.gcd(a, b) !== 1);
const c = this.randInt(1, 6) === 1 ? a * k : Math.max(1, a * k + this.randChoice([-3, -2, -1, 1, 2, 3]));
return this.randChoice([true, false]) ? comparer(s * a, b, s * c, b * k) : comparer(s * c, b * k, s * a, b);
}
],
2: [
() => {
const [a, b] = pf(); let c, d; do { [c, d] = pf(); } while (c < 2);
const s1 = this.randChoice([1, -1]), s2 = this.randChoice([1, -1]);
const n1 = s1 * a, n2 = s2 * c;
const N = n1 * d, D = b * n2;
return Q({
title: 'Quotient de fractions relatives',
statement: `Calculer et simplifier si possible :\n$$Q = ${Fr(n1, b)} \\div ${s2 < 0 ? `\\left(${Fr(n2, d)}\\right)` : Fr(n2, d)}$$`,
answer: A(N, D),
hint1: 'Remplace la division par une multiplication par l\'inverse du diviseur ; le signe de l\'inverse est le même que celui du nombre.',
hint2: H2_DIV,
solution: `**Étape 1 (inverse).** L'inverse de $${Fr(n2, d)}$ est $${Fr(d * s2, c)}$.\n**Étape 2 (produit).** ${this._h4_prodSol('Q', [a, d], [b, c], { sign: (n1 < 0) !== (n2 < 0) ? '-' : '', lead: `${Fr(n1, b)} \\times ${s2 < 0 ? `\\left(${Fr(d * s2, c)}\\right)` : Fr(d, c)}` })}`,
_v: { k: '4N2.divRel', n1, d1: b, n2, d2: d }
});
},
() => {
const kind = this.randChoice(['ent', 'dec', 'fr']);
let latex, n, d, expl;
if (kind === 'ent') { const x = this.randInt(2, 12) * this.randChoice([1, -1]); latex = `${x}`; n = 1; d = x; expl = `$${x} = ${Fr(x, 1)}$, donc son inverse est $${F(1, x)}$`; }
else if (kind === 'dec') { const [x, nn, dd] = this.randChoice([[0.5, 1, 2], [0.25, 1, 4], [0.2, 1, 5], [0.75, 3, 4], [1.5, 3, 2], [2.5, 5, 2], [0.4, 2, 5]]); const s = this.randChoice([1, -1]); latex = this.formatDecimal(s * x); n = dd; d = s * nn; expl = `$${latex} = ${Fr(s * nn, dd)}$, donc son inverse est $${F(dd, s * nn)}$`; }
else { const [a, b] = pfi(); const s = this.randChoice([1, -1]); latex = Fr(s * a, b); n = s * b; d = a; expl = `L'inverse de $${latex}$ est $${F(n, d)}$`; }
return Q({
title: 'Inverse d\'un nombre relatif',
statement: `Donner l'inverse du nombre $${latex}$, sous forme d'un entier ou d'une fraction.`,
answer: A(n, d),
hint1: 'Écris d\'abord le nombre sous forme de fraction, puis échange numérateur et dénominateur (le signe ne change pas).',
hint2: 'L\'inverse d\'un nombre $x$ non nul est le nombre $\\frac{1}{x}$ ; c\'est le nombre qui, multiplié par $x$, donne $1$. L\'inverse de $\\frac{a}{b}$ est $\\frac{b}{a}$.',
solution: `**Méthode.** ${expl}.\n**Vérification :** $${latex} \\times ${F(n, d).startsWith('-') ? `\\left(${F(n, d)}\\right)` : F(n, d)} = 1$.`,
_v: { k: '4N2.inverse', n, d }
});
},
() => {
const dec = this.randChoice([true, false]);
const [q, m] = dec ? this.randChoice([[2, 5], [4, 25], [5, 2], [8, 125], [20, 5], [25, 4]]) : [this.randChoice([3, 6, 7, 9, 11, 12, 13, 15]), 0];
const pMax = q === 8 ? 7 : Math.min(30, 3 * q);
let p; do { p = this.randInt(1, pMax); } while (this.gcd(p, q) !== 1);
const k = dec ? this.randChoice([1, 3, 3, 7]) : this.randChoice([1, 2, 5]);
const n = p * k, d = q * k;
const asDec = n < 100 && d < 100 && (n % 10 !== 0 || d % 10 !== 0) && this.randInt(1, 3) === 1;
const x = asDec ? `\\dfrac{${this.formatDecimal(n / 10)}}{${this.formatDecimal(d / 10)}}` : `\\dfrac{${n}}{${d}}`;
const steps = [];
if (asDec) steps.push(`On multiplie le numérateur et le dénominateur par $10$ pour obtenir un quotient d'entiers :\n$$${x} = \\frac{${n}}{${d}}$$`);
if (k > 1) steps.push(`On simplifie par $${k}$ :\n$$\\frac{${n}}{${d}} = \\frac{${p} \\times ${k}}{${q} \\times ${k}} = \\frac{${p}}{${q}}$$`);
let concl;
if (dec) {
const Pm = p * m, Dm = q * m, val = this.formatDecimal(Pm / Dm), Dt = Dm === 1000 ? '1\\,000' : `${Dm}`;
steps.push(`On écrit cette fraction avec le dénominateur $${Dt}$ :\n$$\\frac{${p}}{${q}} = \\frac{${p} \\times ${m}}{${q} \\times ${m}} = \\frac{${Pm}}{${Dt}} = ${val}$$`);
concl = `oui, ce quotient est le nombre décimal $${val}$.`;
} else {
const rests = [], seen = new Set();
let r = p % q;
while (!seen.has(r)) { seen.add(r); rests.push(r); r = r * 10 % q; }
let rd = p % q, digits = '';
for (let i = 0; i < 6; i++) { rd *= 10; digits += Math.floor(rd / q); rd %= q; }
steps.push(`On pose la division de $${p}$ par $${q}$. Les restes successifs sont ${rests.map(u => `$${u}$`).join(' ; ')}, puis de nouveau $${r}$. Un reste non nul revient : les mêmes calculs recommencent sans fin, donc la division ne s'arrête jamais.\n$$${p} \\div ${q} = ${Math.floor(p / q)}{,}${digits}\\ldots$$`);
concl = 'non, ce quotient n\'est pas un nombre décimal : c\'est un nombre rationnel non décimal.';
}
const good = dec ? 'Oui' : 'Non';
return Qm({
title: 'Quotient décimal ou non',
statement: `Le nombre $${x}$ est-il un nombre décimal ?`,
hint1: 'Écris le nombre comme un quotient d\'entiers, simplifie-le si possible, puis essaie de l\'écrire avec un dénominateur $10$, $100$ ou $1\\,000$. Si tu n\'y arrives pas, pose la division.',
hint2: `${asDec ? `En multipliant en haut et en bas par $10$, on obtient $\\frac{${n}}{${d}}$. ` : ''}${k > 1 ? `Cette fraction se simplifie par $${k}$. ` : 'Cette fraction ne se simplifie pas. '}Regarde ensuite si son dénominateur peut devenir $10$, $100$ ou $1\\,000$ ; sinon, pose la division et observe les restes.`,
solution: `${steps.length === 1 ? `**Méthode.** ${steps[0]}` : steps.map((u, i) => `**Étape ${i + 1}.** ${u}`).join('\n')}\n**Conclusion :** ${concl}`,
_v: { k: '4N2.decimal', n, d }
}, good, [dec ? 'Non' : 'Oui']);
},
() => {
if (this.randInt(1, 6) === 1) {
const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 2], [5, 4], [7, 3]]);
let k1, k2; do { k1 = this.randInt(2, 5); k2 = this.randInt(2, 5); } while (k1 === k2);
const s = this.randChoice([1, -1]);
return comparer(s * p * k1, q * k1, s * p * k2, q * k2);
}
let b, d; do { b = this.randInt(2, 12); d = this.randInt(2, 12); } while (b % d === 0 || d % b === 0 || lcm(b, d) > 60);
let a, c; do { a = this.randInt(1, 2 * b - 1); c = this.randInt(1, 2 * d - 1); } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
const r = this.randInt(1, 10);
const s1 = r <= 5 ? 1 : r <= 8 ? -1 : this.randChoice([1, -1]);
const s2 = r <= 5 ? 1 : r <= 8 ? -1 : -s1;
return comparer(s1 * a, b, s2 * c, d);
}
],
3: [
() => {
const [n1, d1] = this.randChoice([[3, 4], [2, 3], [3, 5], [4, 5], [5, 6], [2, 5], [5, 8]]);
const [n2, d2] = this.randChoice([[1, 3], [2, 5], [1, 4], [3, 7], [3, 4], [1, 2]]);
const f1 = F(n1, d1), f2 = F(n2, d2);
const enonce = this.randChoice([
`Les $${f1}$ des élèves d'un collège sont demi-pensionnaires. Parmi eux, les $${f2}$ font du latin.\n**Quelle fraction des élèves du collège sont demi-pensionnaires et font du latin ?**`,
`Les $${f1}$ des habitants d'un village ont voté. Parmi les votants, les $${f2}$ ont choisi le projet A.\n**Quelle fraction des habitants du village ont voté pour le projet A ?**`,
`Dans un jardin, on cultive les $${f1}$ de la surface. On plante des tomates sur les $${f2}$ de cette surface cultivée.\n**Quelle fraction de la surface du jardin est plantée de tomates ?**`
]);
return Q({
title: 'Problème : fraction d\'une fraction',
statement: `${enonce}\nSimplifier le résultat si possible.`,
answer: A(n1 * n2, d1 * d2),
hint1: '« Les $\\frac{a}{b}$ des $\\frac{c}{d}$ » : le mot « de » (ou « des ») se traduit par une multiplication.',
hint2: H2_PROD,
solution: `**Étape 1 (traduction).** On cherche les $${F(n2, d2)}$ des $${F(n1, d1)}$, soit $F = ${F(n2, d2)} \\times ${F(n1, d1)}$.\n**Étape 2 (calcul).** ${this._h4_prodSol('F', [n2, n1], [d2, d1])}\n**Conclusion :** cela représente $${F(n1 * n2, d1 * d2)}$ du total.`,
_v: { k: '4N2.fracFrac', n1, d1, n2, d2 }
});
},
() => {
const [a, b] = pfi(), [c, d] = pfi();
let e, f; do { [e, f] = pf(); } while (e < 2);
const s = this.randChoice([1, -1]);
const Nn = a * d - c * b, Dd = b * d;
if (Nn === 0) return null;
const N = Nn * f, D = Dd * (s * e);
const g0 = this.gcd(Math.abs(Nn), Dd), n0 = Math.abs(Nn) / g0, d0 = Dd / g0;
const inv = s < 0 ? `\\left(${Fr(-f, e)}\\right)` : Fr(f, e);
return Q({
title: 'Enchaînement : différence puis division',
statement: `Calculer et simplifier si possible :\n$$E = \\left(${F(a, b)} - ${F(c, d)}\\right) \\div ${s < 0 ? `\\left(${Fr(-e, f)}\\right)` : Fr(e, f)}$$`,
answer: A(N, D),
hint1: 'Calcule d\'abord la parenthèse (même dénominateur), puis multiplie par l\'inverse du diviseur.',
hint2: `${H2_SUM} ${H2_DIV}`,
solution: `**Étape 1 (parenthèse).** On note $A$ la valeur de la parenthèse :\n${this._h4_sumSol('A', a, b, '-', c, d)}\n**Étape 2 (division).** Diviser par une fraction, c'est multiplier par son inverse.\n${this._h4_prodSol('E', [n0, f], d0 === 1 ? [e] : [d0, e], { sign: (Nn < 0) !== (s < 0) ? '-' : '', lead: `${F(Nn, Dd)} \\times ${inv}` })}\n**Conclusion :** $E = ${F(N, D)}$.`,
_v: { k: '4N2.chaineDiv', a, b, c, d, e: s * e, f }
});
},
() => {
const L0 = this.randChoice([12, 18, 20, 24, 30, 36]);
const divs = []; for (let b = 2; b <= 12; b++) if (L0 % b === 0) divs.push(b);
let fs, tries = 0;
do {
fs = this.shuffle(divs.slice()).slice(0, 3).map(b => {
let a; do { a = this.randInt(1, 2 * b - 1); } while (this.gcd(a, b) !== 1);
return [(this.randInt(1, 4) === 1 ? -1 : 1) * a, b];
});
} while (new Set(fs.map(([n, d]) => n * L0 / d)).size < 3 && ++tries < 30);
if (tries >= 30) return null;
const L = fs.reduce((x, [, d]) => lcm(x, d), 1);
const sorted = fs.slice().sort((x, y) => x[0] * y[1] - y[0] * x[1]);
let shown; do { shown = this.shuffle(fs.slice()); } while (shown[0] === sorted[0] && shown[1] === sorted[1]);
const chaine = ix => `$${ix.map(i => Fr(sorted[i][0], sorted[i][1])).join(' < ')}$`;
const ch = shown.map(([n, d]) => conv(n, d, L)).filter(Boolean);
const bad = [[2, 1, 0], ...this.shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1]]).slice(0, 2)].map(chaine);
return Qm({
title: 'Ranger des fractions',
statement: `Ranger dans l'ordre croissant les nombres : ${shown.map(([n, d]) => `$${Fr(n, d)}$`).join(' ; ')}.`,
hint1: 'Écris les trois nombres avec un même dénominateur positif, puis range-les selon leurs numérateurs.',
hint2: `Le dénominateur $${L}$ convient. Par exemple, $${ch[0]}$. Écris de même les autres nombres.`,
solution: `**Étape 1 (même dénominateur).** Le dénominateur positif $${L}$ convient :\n$$${ch.join(' \\quad ; \\quad ')}$$\n**Étape 2 (rangement).** On range les numérateurs :\n$$${sorted.map(([n, d]) => n * L / d).join(' < ')}$$\n**Conclusion :** ${chaine([0, 1, 2])}.`,
_v: { k: '4N2.ranger', f: fs }
}, chaine([0, 1, 2]), bad);
},
() => {
const b = this.randInt(2, 12);
let a; do { a = this.randInt(b + 1, 12 * b); } while (a % b === 0);
const neg = this.randInt(1, 5) <= 2;
const q = Math.floor(a / b), r = a % b, x = Fr(neg ? -a : a, b), pos = Fr(a, b);
const base = `$$${a} = ${b} \\times ${q} + ${r}$$\ndonc $${pos} = ${q} + ${Fr(r, b)}$, avec $0 < ${Fr(r, b)} < 1$. Ainsi :\n$$${q} < ${pos} < ${q + 1}$$`;
return Q({
title: 'Encadrer une fraction entre deux entiers consécutifs',
statement: `Trouver l'entier relatif $n$ tel que :\n$$n < ${x} < n + 1$$`,
answer: String(neg ? -(q + 1) : q),
hint1: 'Effectue la division euclidienne du numérateur par le dénominateur : le quotient situe la fraction entre deux entiers consécutifs.',
hint2: neg ? `Encadre d'abord $${pos}$ entre deux entiers consécutifs ; ensuite, prends les opposés : l'ordre s'inverse.` : `Cherche les deux multiples consécutifs de $${b}$ qui entourent $${a}$.`,
solution: neg
? `**Étape 1 (division euclidienne).** ${base}\n**Étape 2 (opposés).** Prendre les opposés inverse l'ordre :\n$$${-(q + 1)} < ${x} < ${-q}$$\n**Conclusion :** $n = ${-(q + 1)}$.`
: `**Étape 1 (division euclidienne).** ${base}\n**Conclusion :** $n = ${q}$.`,
_v: { k: '4N2.encadrer', n: neg ? -a : a, d: b }
});
}
],
4: [
() => {
const [a, b] = this.randChoice([[1, 4], [1, 3], [2, 5], [1, 5], [3, 8], [1, 6]]);
const [c, d] = this.randChoice([[1, 3], [1, 2], [2, 3], [1, 4], [3, 5]]);
const unit = (b * d) / this.gcd(b * d, (b - a) * (d - c));
const S = unit * this.randInt(2, 6) * (unit < 40 ? 10 : 1);
const R = S * (b - a) * (d - c) / (b * d);
if (!Number.isInteger(R)) return null;
return Q({
title: 'Défi : retrouver la somme de départ',
statement: `Inès dépense les $${F(a, b)}$ de son argent de poche pour un livre, puis les $${F(c, d)}$ **de ce qui lui reste** pour une place de cinéma. Il lui reste alors $${R}$ €.\n**Quelle somme (en €) avait-elle au départ ?**`,
answer: String(S),
hint1: 'Exprime ce qui reste après chaque achat comme une fraction de la somme de départ, puis remonte au total.',
hint2: `Après avoir dépensé les $\\frac{a}{b}$ d'une somme, il en reste $1 - \\frac{a}{b}$. Prendre « les $\\frac{c}{d}$ du reste » revient à multiplier ce reste par $\\frac{c}{d}$. Si $\\frac{p}{q}$ de la somme valent $R$, la somme vaut $R \\div \\frac{p}{q}$.`,
solution: `**Étape 1.** Après le livre, il reste $1 - ${F(a, b)} = ${F(b - a, b)}$ de la somme.\n**Étape 2.** Après le cinéma, il reste $1 - ${F(c, d)} = ${F(d - c, d)}$ de ce reste, soit $${F(d - c, d)} \\times ${F(b - a, b)} = ${F((b - a) * (d - c), b * d)}$ de la somme de départ.\n**Étape 3.** Ces $${F((b - a) * (d - c), b * d)}$ valent $${R}$ €, donc la somme de départ vaut $${R} \\div ${F((b - a) * (d - c), b * d)} = ${S}$.\n**Conclusion :** Inès avait $${S}$ € au départ.`,
_v: { k: '4N2.reste', a, b, c, d, R }
});
},
() => {
const [a, b] = pfi(), [c, d] = pf();
const s = this.randChoice([1, -1]);
const N = s * c * b, D = d * a;
return Q({
title: 'Défi : facteur manquant fractionnaire',
statement: `Trouver le nombre $x$ tel que :\n$$${F(a, b)} \\times x = ${Fr(s * c, d)}$$\nDonner $x$ sous forme de fraction, simplifiée si possible.`,
answer: A(N, D),
hint1: 'Le facteur manquant s\'obtient en divisant le produit par le facteur connu.',
hint2: `Si $\\frac{a}{b} \\times x = k$, alors $x = k \\div \\frac{a}{b} = k \\times \\frac{b}{a}$. ${H2_DIV}`,
solution: `**Étape 1.** $x = ${Fr(s * c, d)} \\div ${F(a, b)}$.\n**Étape 2.** Diviser par une fraction, c'est multiplier par son inverse.\n${this._h4_prodSol('x', [c, b], a === 1 ? [d] : [d, a], { sign: s < 0 ? '-' : '', lead: `${Fr(s * c, d)} \\times ${F(b, a)}` })}\n**Vérification :** $${F(a, b)} \\times ${F(N, D).startsWith('-') ? `\\left(${F(N, D)}\\right)` : F(N, D)} = ${F(s * c, d)}$.`,
_v: { k: '4N2.facteur', a, b, c: s * c, d }
});
},
() => {
const [a, b] = pfi(), [c, d] = pfi(), [e, f] = pfi(), [g, h] = pfi();
const sN = e * h + g * f, sD = f * h;
const pN = c * sN, pD = d * sD;
const N = a * pD - pN * b, D = b * pD;
if (N === 0 || D > 5000) return null;
const gS = this.gcd(sN, sD), sn = sN / gS, sd = sD / gS, gP = this.gcd(c * sn, d * sd), pn = c * sn / gP, pd = d * sd / gP;
return Q({
title: 'Défi : quatre opérations sur les fractions',
statement: `Calculer et simplifier si possible :\n$$K = ${F(a, b)} - ${F(c, d)} \\times \\left(${F(e, f)} + ${F(g, h)}\\right)$$`,
answer: A(N, D),
hint1: 'Ordre des calculs : la parenthèse, puis le produit, puis la soustraction. Simplifie à chaque étape pour garder des nombres raisonnables.',
hint2: `${H2_SUM} ${H2_PROD}`,
solution: `**Étape 1 (parenthèse).** ${this._h4_sumSol('S', e, f, '+', g, h)}\n**Étape 2 (produit).** ${this._h4_prodSol('P', [c, sn], sd === 1 ? [d] : [d, sd], { lead: `${F(c, d)} \\times ${F(sn, sd)}` })}\n**Étape 3 (différence).** ${this._h4_sumSol('K', a, b, '-', pn, pd)}\n**Conclusion :** $K = ${F(N, D)}$.`,
_v: { k: '4N2.quatreOps', a, b, c, d, e, f, g, h }
});
},
() => {
const denoms = [2, 3, 4, 5, 6, 8];
let n1, d1, n2, d2, L0;
do {
d1 = this.randChoice(denoms); d2 = this.randChoice(denoms);
n1 = this.randInt(1, d1 - 1); n2 = this.randInt(1, d2 - 1);
L0 = lcm(d1, d2);
} while (d1 === d2 || this.gcd(n1, d1) !== 1 || this.gcd(n2, d2) !== 1 || L0 > 30);
if (n1 * d2 > n2 * d1) [n1, d1, n2, d2] = [n2, d2, n1, d1];
const s = this.randChoice([1, 1, -1]);
const lo = s > 0 ? [n1, d1] : [-n2, d2], hi = s > 0 ? [n2, d2] : [-n1, d1];
const L = L0 * this.randChoice([2, 3]);
const A = lo[0] * L / lo[1], C = hi[0] * L / hi[1], M = this.randInt(A + 1, C - 1);
const pool = [A, C, C + this.randInt(1, 4), A - this.randInt(1, 4)].filter(v => v !== 0 && (v > 0) === (s > 0));
const fo = v => `$${Fr(v, L)}$`;
const X = Fr(lo[0], lo[1]), Y = Fr(hi[0], hi[1]), cl = conv(lo[0], lo[1], L), ch = conv(hi[0], hi[1], L);
return Qm({
title: 'Trouver une fraction entre deux nombres',
statement: `Parmi ces fractions, laquelle est comprise **strictement** entre $${X}$ et $${Y}$ ?`,
hint1: 'Écris les deux nombres avec le dénominateur des propositions, puis compare les numérateurs.',
hint2: `Par exemple, $${cl}$. Écris de même l'autre nombre avec ce dénominateur.`,
solution: `**Étape 1 (même dénominateur).** On écrit les deux nombres avec le dénominateur $${L}$ des propositions :\n$$${cl} \\quad \\text{et} \\quad ${ch}$$\n**Étape 2 (comparaison).** Une fraction de dénominateur $${L}$ convient si son numérateur est compris strictement entre $${A}$ et $${C}$.\n**Conclusion :** $${A} < ${M} < ${C}$, donc seule $${Fr(M, L)}$ convient.`,
_v: { k: '4N2.intercaler', lo, hi }
}, fo(M), this.shuffle(pool).slice(0, 3).map(fo));
},
() => {
let a, b, m10;
do {
b = this.randChoice([3, 6, 7, 9, 11, 12, 13]);
a = this.randInt(2, 30);
m10 = Math.floor(10 * a / b);
} while (this.gcd(a, b) !== 1 || m10 % 10 === 0);
const m = this.formatDecimal(m10 / 10), m2 = this.formatDecimal((m10 + 1) / 10);
let rd = a % b, digits = '';
for (let i = 0; i < 3; i++) { rd *= 10; digits += Math.floor(rd / b); rd %= b; }
return Q({
title: 'Encadrer une fraction au dixième',
statement: `Trouver le nombre décimal $m$, ayant un seul chiffre après la virgule, tel que :\n$$m < \\frac{${a}}{${b}} < m + 0{,}1$$`,
answer: this.formatDecimal(m10 / 10, { text: true }),
hint1: 'Effectue la division du numérateur par le dénominateur et arrête-toi au chiffre des dixièmes.',
hint2: `Vérifie ta valeur : $m \\times ${b}$ doit être inférieur à $${a}$, et $(m + 0{,}1) \\times ${b}$ supérieur à $${a}$.`,
solution: `**Étape 1 (division).** $$${a} \\div ${b} = ${Math.floor(a / b)}{,}${digits}\\ldots$$\n**Étape 2 (vérification).** $${m} \\times ${b} = ${this.formatDecimal(m10 * b / 10)} < ${a}$ et $${m2} \\times ${b} = ${this.formatDecimal((m10 + 1) * b / 10)} > ${a}$.\n**Conclusion :** $${m} < \\frac{${a}}{${b}} < ${m2}$, donc $m = ${m}$.`,
_v: { k: '4N2.dixieme', n: a, d: b }
});
}
]
};
return T[t].concat(this._h4_fams4N2b(t));
},
_h4_fams4N2b(t) {
const Q = o => this._h4_Q('4N2', t, o);
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const fac = n => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } return o; };
const tex = f => f.map(([p, e]) => (e === 1 ? String(p) : `${p}^${e}`)).join(' \\times ');
const omega = f => f.reduce((s, [, e]) => s + e, 0);
const spf = n => { for (let p = 2; ; p++) if (n % p === 0) return p; };
const chain = n => {
const left = [], parts = []; let r = n;
for (let p = 2; r > 1;) {
if (r % p === 0) { left.push(p); r /= p; if (r > 1) parts.push(`${left.join(' \\times ')} \\times ${r}`); } else p++;
}
return `$$${n} = ${parts.join(' = ')}$$`;
};
const decompOk = n => { const f = fac(n); return f.length >= 2 && omega(f) >= 3 && f[f.length - 1][0] <= 19; };
const decompQ = N => {
const f = fac(N), ex = [];
f.forEach(([p, e]) => { for (let i = 0; i < e; i++) ex.push(p); });
const mm = ex[0] * ex[1];
const merged = `$${mm} \\times ${tex(fac(N / mm))}$`;
const f2 = f.map(x => x.slice()); f2[this.randInt(0, f2.length - 1)][1]++;
const f3 = f.map(x => x.slice()); f3[f3.length - 1][0] = PR[PR.indexOf(f3[f3.length - 1][0]) + 1];
return this._h4_mcq('4N2', t, {
title: 'Décomposition en produit de facteurs premiers',
statement: `Quelle est la **décomposition en produit de facteurs premiers** de $${N}$ ?`,
hint1: 'Divise par le plus petit nombre premier possible, puis recommence avec le quotient obtenu.',
hint2: 'Pour chaque proposition, vérifie deux choses : tous les facteurs sont-ils premiers ? le produit redonne-t-il bien le nombre de départ ?',
solution: `On divise successivement par le plus petit nombre premier possible :\n${chain(N)}\n**Conclusion :** $${N} = ${tex(f)}$.\nDans ${merged}, le facteur $${mm}$ n'est pas premier.`,
_v: { k: '4N2.decomp', N }
}, `$${tex(f)}$`, [merged, `$${tex(f2)}$`, `$${tex(f3)}$`]);
};
const paire = () => {
let a, b;
do { a = this.randInt(2, 9); b = this.randInt(3, 13); } while (a >= b || this.gcd(a, b) !== 1);
return [a, b];
};
const simpSol = (N, D, c, a, b) => `On décompose :\n$$${N} = ${tex(fac(N))} \\qquad ${D} = ${tex(fac(D))}$$\nLes facteurs premiers communs, chacun avec son plus petit exposant, donnent $${tex(fac(c))} = ${c}$.\n$$\\frac{${N}}{${D}} = \\frac{${c} \\times ${a}}{${c} \\times ${b}} = \\frac{${a}}{${b}}$$\n**Conclusion :** la fraction simplifiée est $\\frac{${a}}{${b}}$.`;
const H_LOT = 'Le nombre de lots doit diviser chacune des quantités : décompose-les en produits de facteurs premiers.';
const H_LOT2 = 'Le plus grand diviseur commun est le produit des facteurs premiers présents dans toutes les décompositions, chacun avec son plus petit exposant.';
const lotBase = n => `$${n} = ${tex(fac(n))}$`;
const T = {
1: [
() => {
const p = this.randChoice(PR.filter(x => x >= 11));
const cs = this.shuffle([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
return this._h4_mcq('4N2', t, {
title: 'Reconnaître un nombre premier',
statement: `Parmi les nombres ${this.shuffle([p, ...cs]).map(x => `$${x}$`).join(', ')}, **lequel est un nombre premier ?**`,
hint1: 'Un nombre premier a exactement deux diviseurs. Pour chaque proposition, cherche un diviseur autre que $1$ et lui-même.',
hint2: 'Teste la divisibilité par les petits nombres premiers, dans l\'ordre. Pour le critère de divisibilité par $3$, regarde la somme des chiffres.',
solution: `${cs.map(c => `$${c} = ${spf(c)} \\times ${c / spf(c)}$`).join(' ; ')} : ces trois nombres ne sont pas premiers.\n$${p}$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$ ; comme il est inférieur à $100$, il est premier.\n**Conclusion :** le nombre premier est $${p}$.`,
_v: { k: '4N2.premier', opts: [p, ...cs] }
}, `$${p}$`, cs.map(c => `$${c}$`));
},
() => decompQ(this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 66, 68, 70, 72, 75, 76, 78, 80, 84, 88, 90, 92, 96, 98, 99, 100].filter(decompOk)))
],
2: [
() => {
let N;
do { N = this.randInt(100, 500); } while (!decompOk(N));
return decompQ(N);
},
() => {
const p = this.randChoice([7, 11, 13]);
const q = this.randChoice(PR.filter(x => x > p && x <= 37));
const N = p * q;
const avant = PR.filter(x => x < p);
return Q({
title: 'Plus petit facteur premier',
statement: `Quel est le **plus petit nombre premier** qui divise $${N}$ ?`,
answer: String(p),
hint1: 'Teste les nombres premiers dans l\'ordre croissant, en utilisant d\'abord les critères de divisibilité que tu connais.',
hint2: 'Quand un essai échoue, passe au nombre premier suivant et pose la division. Tu t\'arrêtes dès que le reste est nul.',
solution: `$${N}$ n'est divisible par aucun des nombres ${avant.map(x => `$${x}$`).join(', ')}.\nEn revanche, $${N} = ${p} \\times ${q}$.\n**Conclusion :** le plus petit nombre premier qui divise $${N}$ est $${p}$.`,
_v: { k: '4N2.ppfacteur', N }
});
},
() => {
const c = this.randChoice([6, 10, 12, 14, 15, 18, 20, 21, 28, 30, 36, 42]);
const [a, b] = paire();
const N = c * a, D = c * b;
return Q({
title: 'Simplifier avec des décompositions données',
statement: `On donne $${N} = ${tex(fac(N))}$ et $${D} = ${tex(fac(D))}$.\n**Simplifier le plus possible la fraction** $\\dfrac{${N}}{${D}}$.`,
answer: this.fracAnswer(a, b),
acceptUnreduced: false,
hint1: 'Écris la fraction en remplaçant le numérateur et le dénominateur par leurs décompositions.',
hint2: 'Divise le numérateur et le dénominateur par chaque facteur premier commun, en tenant compte des exposants.',
solution: simpSol(N, D, c, a, b),
_v: { k: '4N2.simplDecomp', N, D }
});
}
],
3: [
() => {
const c = this.randChoice([12, 18, 24, 30, 36, 42, 45, 60, 66, 70, 84]);
const [a, b] = paire();
const N = c * a, D = c * b;
return Q({
title: 'Simplifier une fraction par décomposition',
statement: `En décomposant le numérateur et le dénominateur en produits de facteurs premiers, **simplifier le plus possible** la fraction $\\dfrac{${N}}{${D}}$.`,
answer: this.fracAnswer(a, b),
acceptUnreduced: false,
hint1: 'Décompose le numérateur et le dénominateur en divisant par le plus petit nombre premier possible.',
hint2: 'Une fois les deux décompositions écrites, repère les facteurs communs, avec leur plus petit exposant, et divise par ces facteurs.',
solution: simpSol(N, D, c, a, b),
_v: { k: '4N2.simplDecomp', N, D }
});
},
() => {
const [X, Y, C] = this.randChoice([['pommes', 'poires', 'paniers'], ['livres', 'magazines', 'cartons'], ['crayons', 'gommes', 'trousses'], ['billes', 'cartes', 'sachets'], ['feutres', 'règles', 'pochettes']]);
let u, v;
do { u = this.randInt(2, 9); v = this.randInt(2, 9); } while (u === v || this.gcd(u, v) !== 1);
const g = this.randChoice([12, 14, 15, 18, 20, 21, 24, 28, 30, 36]);
const a = g * u, b = g * v;
return Q({
title: 'Partage en lots identiques',
statement: `On répartit $${a}$ ${X} et $${b}$ ${Y} dans des ${C} identiques, sans qu'il reste de ${X} ni de ${Y}.\n**Quel est le plus grand nombre de ${C} que l'on peut préparer ?**`,
answer: String(g),
hint1: H_LOT,
hint2: H_LOT2,
solution: `Le nombre de ${C} doit diviser à la fois $${a}$ et $${b}$.\n${lotBase(a)} et ${lotBase(b)}.\nLe produit des facteurs premiers communs, chacun avec son plus petit exposant, vaut $${tex(fac(g))} = ${g}$.\n**Conclusion :** on peut préparer au maximum $${g}$ ${C}, avec $${u}$ ${X} et $${v}$ ${Y} dans chaque lot.`,
_v: { k: '4N2.partage', a, b }
});
},
() => {
const base = this.shuffle([2, 3, 5, 7]).slice(0, 3).sort((a, b) => a - b);
const ex = base.map(p => this.randInt(1, p <= 3 ? 3 : 2));
const f = base.map((p, i) => [p, ex[i]]);
const absents = this.shuffle([2, 3, 5, 7, 11, 13].filter(p => !base.includes(p)));
const goodF = [];
base.forEach((p, i) => { const e = this.randInt(0, ex[i]); if (e) goodF.push([p, e]); });
if (goodF.length < 2) return null;
const good = goodF.reduce((m, [p, e]) => m * p ** e, 1);
const N = f.reduce((m, [p, e]) => m * p ** e, 1);
const b1 = base[0] ** (ex[0] + 1) * base[1], b2 = absents[0] * base[1], b3 = absents[1] * base[2];
if (good === N || new Set([good, b1, b2, b3]).size < 4) return null;
return this._h4_mcq('4N2', t, {
title: 'Trouver un diviseur grâce à la décomposition',
statement: `On donne $N = ${tex(f)}$.\n**Parmi les nombres suivants, lequel est un diviseur de $N$ ?**`,
hint1: 'Décompose chaque proposition en produit de facteurs premiers, puis compare avec la décomposition de $N$.',
hint2: 'Un diviseur de $N$ ne contient que des facteurs premiers de $N$, avec des exposants au plus égaux à ceux de $N$.',
solution: `$${good} = ${tex(goodF)}$ : ses facteurs premiers figurent dans $N$, avec des exposants au plus égaux à ceux de $N$.\n$${b1} = ${tex(fac(b1))}$ : l'exposant de $${base[0]}$ est trop grand.\n$${b2} = ${tex(fac(b2))}$ : $${absents[0]}$ n'est pas un facteur premier de $N$.\n$${b3} = ${tex(fac(b3))}$ : $${absents[1]}$ n'est pas un facteur premier de $N$.\n**Conclusion :** le diviseur de $N$ est $${good}$.`,
_v: { k: '4N2.diviseur', N, opts: [good, b1, b2, b3] }
}, `$${good}$`, [b1, b2, b3].map(x => `$${x}$`));
}
],
4: [
() => {
let N, f, k, tries = 0;
do {
N = this.randInt(24, 600); f = fac(N);
k = f.filter(([, e]) => e % 2 === 1).reduce((m, [p]) => m * p, 1);
} while (++tries < 200 && !(k > 1 && k < N && f[f.length - 1][0] <= 13 && k <= 70));
if (!(k > 1 && k < N)) return null;
const R = Math.round(Math.sqrt(N * k));
const impairs = f.filter(([, e]) => e % 2 === 1).map(([p]) => `$${p}$`);
return Q({
title: 'Défi : compléter pour obtenir un carré',
statement: `**Quel est le plus petit entier $k$, supérieur ou égal à $1$, tel que $${N} \\times k$ soit le carré d'un nombre entier ?**`,
answer: String(k),
hint1: 'Dans la décomposition d\'un carré, tous les exposants sont pairs. Commence par décomposer le nombre donné.',
hint2: 'Repère les facteurs premiers dont l\'exposant est impair : ce sont eux, et eux seuls, qu\'il faut compléter.',
solution: `On décompose :\n${chain(N)}\nSoit $${N} = ${tex(f)}$. Dans le produit, chaque exposant doit devenir pair : il faut multiplier une fois de plus par ${impairs.length > 1 ? impairs.slice(0, -1).join(', ') + ' et ' + impairs[impairs.length - 1] : impairs[0]}.\nDonc $k = ${k}$ et $${N} \\times ${k} = ${N * k} = ${R}^2$.\n**Conclusion :** $k = ${k}$.`,
_v: { k: '4N2.carre', N }
});
},
() => {
const [X, Y, Z, C] = this.randChoice([['stylos', 'cahiers', 'règles', 'kits'], ['oranges', 'pommes', 'bananes', 'paniers'], ['billes', 'cartes', 'images', 'sachets'], ['biscuits', 'bonbons', 'chocolats', 'ballotins']]);
let u, v, w;
do { u = this.randInt(2, 9); v = this.randInt(2, 9); w = this.randInt(2, 9); } while (u === v || v === w || u === w || this.gcd(this.gcd(u, v), w) !== 1);
const g = this.randChoice([6, 8, 10, 12, 14, 15, 18, 20, 24]);
const a = g * u, b = g * v, c = g * w;
return Q({
title: 'Défi : partage de trois quantités',
statement: `On répartit $${a}$ ${X}, $${b}$ ${Y} et $${c}$ ${Z} dans le plus grand nombre possible de ${C} identiques, sans rien laisser de côté.\n**Combien d'articles, au total, contient alors chacun de ces ${C} ?**`,
answer: String(u + v + w),
hint1: H_LOT,
hint2: `${H_LOT2} Il reste à diviser chaque quantité par ce nombre, puis à additionner.`,
solution: `${lotBase(a)}, ${lotBase(b)} et ${lotBase(c)}.\nLe plus grand diviseur commun aux trois nombres est $${tex(fac(g))} = ${g}$ : on prépare $${g}$ ${C}.\nChacun contient $${a} \\div ${g} = ${u}$ ${X}, $${b} \\div ${g} = ${v}$ ${Y} et $${c} \\div ${g} = ${w}$ ${Z}, soit $${u} + ${v} + ${w} = ${u + v + w}$ articles.\n**Conclusion :** chacun contient $${u + v + w}$ articles.`,
_v: { k: '4N2.partage3', a, b, c }
});
}
]
};
return T[t];
},
_h3a_coprime(min, max, d) {
let n, i = 0;
do { n = this.randInt(min, max); } while (this.gcd(n, d) !== 1 && ++i < 300);
return n;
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
_h3a_N1_rel1(t) {
if (Math.random() < 0.55) {
const n = this.randInt(3, 4);
const terms = [];
for (let i = 0; i < n; i++) terms.push({ s: i === 0 ? 1 : this.randChoice([1, -1]), v: this.randInt(-15, 15, [0]) });
if (!terms.some(x => x.v < 0)) terms[1].v = -terms[1].v;
const disp = terms.map((x, i) => (i === 0 ? this.formatDecimal(x.v) : `${x.s > 0 ? '+' : '-'} ${this._h3a_p(x.v)}`)).join(' ');
const vals = terms.map(x => x.s * x.v);
const res = vals.reduce((a, b) => a + b, 0);
const alg = vals.map((v, i) => (i === 0 ? `${v}` : `${v >= 0 ? '+' : '-'} ${Math.abs(v)}`)).join(' ');
const pos = vals.filter(v => v > 0).reduce((a, b) => a + b, 0), neg = vals.filter(v => v < 0).reduce((a, b) => a + b, 0);
return {
title: 'Somme algébrique de nombres relatifs',
statement: `Calculer :\n$$A = ${disp}$$`,
answer: `${res}`,
hint1: "Commence par transformer chaque soustraction en addition de l'opposé, puis regroupe les nombres positifs d'un côté et les nombres négatifs de l'autre.",
hint2: "Rappel : soustraire un nombre, c'est ajouter son opposé : $a - (-b) = a + b$ et $a - (+b) = a - b$. Pour ajouter deux nombres de signes contraires, on soustrait leurs distances à zéro et on garde le signe de celui qui en est le plus éloigné.",
solution: `**Étape 1 — Supprimer les parenthèses** (soustraire = ajouter l'opposé) :\n$$A = ${alg}$$\n**Étape 2 — Regrouper** : positifs : $${pos}$ ; négatifs : $${neg}$.\n**Étape 3 — Conclure** : $$A = ${pos} - ${Math.abs(neg)} = ${res}$$`,
_v: { k: '3N1.rel1', form: 'sum', vals }
};
}
const n = this.randInt(3, 4);
const f = [];
for (let i = 0; i < n; i++) f.push(this.randInt(2, n === 4 ? 5 : 9) * this.randChoice([1, -1]));
const res = f.reduce((a, b) => a * b, 1);
const nNeg = f.filter(x => x < 0).length;
const abs = f.map(Math.abs);
return {
title: 'Produit de nombres relatifs (règle des signes)',
statement: `Calculer :\n$$P = ${f.map((x, i) => (i === 0 ? `${x}` : this._h3a_p(x))).join(' \\times ')}$$`,
answer: `${res}`,
hint1: `Détermine d'abord le signe du produit en comptant les facteurs négatifs, puis multiplie les distances à zéro.`,
hint2: "Rappel (règle des signes) : un produit de facteurs non nuls est positif s'il comporte un nombre pair de facteurs négatifs, négatif s'il en comporte un nombre impair.",
solution: `**Étape 1 — Signe** : il y a ${nNeg} facteur${nNeg > 1 ? 's' : ''} négatif${nNeg > 1 ? 's' : ''}, nombre ${nNeg % 2 === 0 ? 'pair : le produit est positif' : 'impair : le produit est négatif'}.\n**Étape 2 — Distances à zéro** : $${abs.join(' \\times ')} = ${Math.abs(res)}$.\n**Conclusion** : $P = ${res}$.`,
_v: { k: '3N1.rel1', form: 'prod', vals: f }
};
},
_h3a_N1_nature1(t) {
const C = ['un entier naturel', 'un entier relatif négatif', 'un nombre décimal non entier', 'un nombre rationnel non décimal', 'un nombre non rationnel'];
const kind = this.randInt(0, 4);
let tex, v, why;
if (kind === 0) {
if (Math.random() < 0.5) { const r = this.randInt(2, 12); v = { form: 'sqrt', n: r * r, s: 1 }; tex = `\\sqrt{${r * r}}`; why = `$\\sqrt{${r * r}} = ${r}$ car $${r}^2 = ${r * r}$ : c'est un entier positif.`; }
else { const q = this.randInt(2, 9), k = this.randInt(2, 12); v = { form: 'frac', n: q * k, d: q }; tex = `\\dfrac{${q * k}}{${q}}`; why = `$${q * k} \\div ${q} = ${k}$ : c'est un entier positif.`; }
} else if (kind === 1) {
if (Math.random() < 0.5) { const r = this.randInt(2, 12); v = { form: 'sqrt', n: r * r, s: -1 }; tex = `-\\sqrt{${r * r}}`; why = `$-\\sqrt{${r * r}} = -${r}$ : c'est un entier négatif.`; }
else { const q = this.randInt(2, 9), k = this.randInt(2, 12); v = { form: 'frac', n: -q * k, d: q }; tex = `-\\dfrac{${q * k}}{${q}}`; why = `$-\\dfrac{${q * k}}{${q}} = -${k}$ : c'est un entier négatif.`; }
} else if (kind === 2) {
const d = this.randChoice([4, 5, 8, 20, 25, 40]);
let n = this.randInt(1, 3 * d); while (n % d === 0 || this.gcd(n, d) !== 1) n = this.randInt(1, 3 * d);
const sg = this.randChoice([1, -1]);
v = { form: 'frac', n: sg * n, d }; tex = `${sg < 0 ? '-' : ''}\\dfrac{${n}}{${d}}`;
why = `$${tex} = ${this.formatDecimal(sg * n / d)}$ : son écriture décimale s'arrête, mais ce n'est pas un entier.`;
} else if (kind === 3) {
const d = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
let n = this.randInt(1, 3 * d); while (n % d === 0 || this.gcd(n, d) !== 1) n = this.randInt(1, 3 * d);
v = { form: 'frac', n, d }; tex = `\\dfrac{${n}}{${d}}`;
why = `La fraction $${tex}$ est irréductible et son dénominateur ${d} contient un facteur premier autre que 2 et 5 : son écriture décimale ne s'arrête pas. C'est un quotient d'entiers : un nombre rationnel non décimal.`;
} else {
if (Math.random() < 0.25) { v = { form: 'pi' }; tex = '\\pi'; why = "$\\pi$ ne peut pas s'écrire comme quotient de deux entiers : ce n'est pas un nombre rationnel."; }
else { const n = this.randChoice([2, 3, 5, 6, 7, 8, 10, 11, 12, 15, 20]); v = { form: 'sqrt', n, s: 1 }; tex = `\\sqrt{${n}}`; why = `${n} n'est pas le carré d'un entier, donc $\\sqrt{${n}}$ n'est pas un entier ; on admet qu'il ne peut pas s'écrire comme quotient de deux entiers : il n'est pas rationnel.`; }
}
const q = {
title: "Nature d'un nombre",
statement: `Quelle est la nature la plus précise du nombre $${tex}$ ?`,
hint1: "Commence par simplifier l'écriture du nombre (calcule la racine carrée si c'est possible, effectue la division) avant de choisir.",
hint2: "Rappel : tout entier est aussi un nombre décimal, et tout nombre décimal est aussi un nombre rationnel. L'écriture à virgule d'un décimal s'arrête ; un rationnel est un quotient de deux entiers ; $\\sqrt{2}$ et $\\pi$ ne sont pas rationnels.",
solution: `${why}\n**Conclusion** : $${tex}$ est ${C[kind]}.`,
_v: Object.assign({ k: '3N1.nature' }, v)
};
return this._h3a_mcq(q, C[kind], this.shuffle(C.filter((c, i) => i !== kind)), 5);
},
_h3a_N1_simp(t) {
let p, q, k;
do {
p = this.randInt(2, t === 1 ? 9 : 19); q = this.randInt(2, t === 1 ? 11 : 23);
} while (p === q || this.gcd(p, q) !== 1);
k = t === 1 ? this.randInt(2, 9) : this.randChoice([12, 14, 15, 18, 21, 24, 28, 30, 36]);
const a = p * k, b = q * k;
if (t === 1) {
return {
title: 'Rendre une fraction irréductible',
statement: `Écrire la fraction $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
answer: this.fracAnswer(a, b),
placeholder: 'Ex : 3/4',
hint1: `Cherche un nombre qui divise à la fois ${a} et ${b} (pense aux tables de multiplication et aux critères de divisibilité).`,
hint2: "Rappel : on ne change pas une fraction en divisant son numérateur et son dénominateur par un même nombre non nul. Elle est irréductible quand ils n'ont plus que 1 comme diviseur commun.",
solution: `**Étape 1** : $${a} = ${k} \\times ${p}$ et $${b} = ${k} \\times ${q}$.\n**Étape 2** : $$\\dfrac{${a}}{${b}} = \\dfrac{${k} \\times ${p}}{${k} \\times ${q}} = ${this._h3a_fr(a, b)}$$\n**Conclusion** : ${p} et ${q} n'ont pas d'autre diviseur commun que 1 : la fraction $${this._h3a_fr(a, b)}$ est irréductible.`,
_v: { k: '3N1.simp', a, b }
};
}
return {
title: 'Fraction irréductible grâce aux facteurs premiers',
statement: `En décomposant le numérateur et le dénominateur en produits de facteurs premiers, écrire $\\dfrac{${a}}{${b}}$ sous forme irréductible.`,
answer: this.fracAnswer(a, b),
placeholder: 'Ex : 3/4',
hint1: `Divise ${a} puis ${b} successivement par les nombres premiers 2, 3, 5, 7… jusqu'à obtenir 1.`,
hint2: "Rappel : après décomposition en facteurs premiers, on simplifie la fraction en supprimant tous les facteurs premiers communs au numérateur et au dénominateur.",
solution: `**Étape 1 — Décompositions** : $${a} = ${this._h3a_factTex(a)}$ et $${b} = ${this._h3a_factTex(b)}$.\n**Étape 2 — Facteurs communs** : leur produit est $${this._h3a_factTex(k)} = ${k}$.\n**Étape 3 — Simplification** : $$\\dfrac{${a}}{${b}} = \\dfrac{${k} \\times ${p}}{${k} \\times ${q}} = ${this._h3a_fr(a, b)}$$\n**Conclusion** : la fraction irréductible est $${this._h3a_fr(a, b)}$.`,
_v: { k: '3N1.simp', a, b }
};
},
_h3a_N1_rel2(t) {
const form = this.randInt(0, 2);
const r = () => this.randInt(-9, 9, [0, 1, -1]);
let a = r(), b = r(), c = r(), d = r(), tex, steps, res;
if (form === 0) {
if (c === d) d = c + 3;
const in1 = c - d, pr = b * in1; res = a - pr;
tex = `${a} - ${this._h3a_p(b)} \\times (${c} - ${this._h3a_p(d)})`;
steps = `$${c} - ${this._h3a_p(d)} = ${in1}$, puis $${this._h3a_p(b)} \\times ${this._h3a_p(in1)} = ${pr}$, enfin $${a} - ${this._h3a_p(pr)} = ${res}$`;
} else if (form === 1) {
const s = a + b, pr = s * c; res = pr - d;
tex = `(${a} + ${this._h3a_p(b)}) \\times ${this._h3a_p(c)} - ${this._h3a_p(d)}`;
steps = `$${a} + ${this._h3a_p(b)} = ${s}$, puis $${this._h3a_p(s)} \\times ${this._h3a_p(c)} = ${pr}$, enfin $${pr} - ${this._h3a_p(d)} = ${res}$`;
} else {
const k = r(); c = d * k;
const p1 = a * b; res = p1 - k;
tex = `${a} \\times ${this._h3a_p(b)} - ${this._h3a_p(c)} \\div ${this._h3a_p(d)}`;
steps = `$${a} \\times ${this._h3a_p(b)} = ${p1}$ et $${c} \\div ${this._h3a_p(d)} = ${k}$, enfin $${p1} - ${this._h3a_p(k)} = ${res}$`;
}
return {
title: 'Priorités opératoires avec des relatifs',
statement: `Calculer en détaillant les étapes :\n$$B = ${tex}$$`,
answer: `${res}`,
hint1: form === 1 ? 'Commence par la parenthèse, puis la multiplication, et termine par la soustraction.' : (form === 0 ? "Commence par la parenthèse, puis effectue la multiplication avant la soustraction." : 'La multiplication et la division sont prioritaires sur la soustraction : calcule-les séparément.'),
hint2: "Rappel des priorités : parenthèses, puis multiplications et divisions, puis additions et soustractions. Règle des signes : le produit (ou le quotient) de deux nombres de même signe est positif, de signes contraires est négatif.",
solution: `**Étapes** : ${steps}.\n**Conclusion** : $B = ${res}$.`,
_v: { k: '3N1.rel2', form, a, b, c, d }
};
},
_h3a_N1_add2(t) {
const pairs = [[4, 6], [6, 9], [10, 15], [3, 5], [4, 10], [6, 8], [9, 12], [5, 7], [8, 12], [6, 15]];
const [b, d] = this.shuffle(this.randChoice(pairs));
const a = this._h3a_coprime(1, 2 * b, b), c = this._h3a_coprime(1, 2 * d, d);
const s1 = this.randChoice([1, -1]), s2 = this.randChoice([1, -1]);
const m = this._h3a_lcm(b, d);
const A = s1 * a * (m / b), Cc = s2 * c * (m / d), num = A + Cc;
const tex = `${s1 < 0 ? '-' : ''}\\dfrac{${a}}{${b}} ${s2 > 0 ? '+' : '-'} \\dfrac{${c}}{${d}}`;
const fA = `${A < 0 ? '-' : ''}\\dfrac{${Math.abs(A)}}{${m}}`, fC = `\\dfrac{${Math.abs(Cc)}}{${m}}`;
return {
title: 'Somme de fractions de dénominateurs différents',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$C = ${tex}$$`,
answer: this.fracAnswer(num, m),
placeholder: 'Ex : -5/12',
hint1: `Cherche le plus petit multiple commun à ${b} et ${d} : ce sera le dénominateur commun.`,
hint2: "Rappel : pour additionner deux fractions, on les écrit avec un même dénominateur (multiplier numérateur et dénominateur par un même nombre), puis on additionne les numérateurs en tenant compte des signes.",
solution: `**Étape 1 — Dénominateur commun** : le plus petit multiple commun à ${b} et ${d} est ${m}.\n**Étape 2 — Mise au même dénominateur** : $$C = ${fA} ${Cc > 0 ? '+' : '-'} ${fC}$$\n**Étape 3 — Calcul** : $$C = \\dfrac{${A} ${Cc > 0 ? '+' : '-'} ${Math.abs(Cc)}}{${m}} = ${num < 0 ? '-' : ''}\\dfrac{${Math.abs(num)}}{${m}}${this.gcd(num, m) !== 1 || num % m === 0 ? ` = ${this._h3a_fr(num, m)}` : ''}$$\n**Conclusion** : $C = ${this._h3a_fr(num, m)}$.`,
_v: { k: '3N1.add', a: s1 * a, b, c: s2 * c, d }
};
},
_h3a_N1_dec2(t) {
const d = this.randChoice([8, 16, 20, 25, 40, 50, 125, 32, 80]);
let n = this.randInt(1, 3 * d); while (n % d === 0) n = this.randInt(1, 3 * d);
const k = this.randChoice([1, 3, 3, 7]);
const a = n * k, b = d * k;
const [p, q] = this.simplifyFraction(a, b);
const f = this._h3a_factors(q);
const n2 = f.filter(x => x === 2).length, n5 = f.filter(x => x === 5).length, e = Math.max(n2, n5);
const mult = Math.pow(10, e) / q;
const val = this.roundNum(a / b);
return {
title: "Écriture décimale d'une fraction",
statement: `Le nombre $\\dfrac{${a}}{${b}}$ est un nombre décimal. Donner son écriture décimale exacte.`,
answer: this.formatDecimal(val, { text: true }),
placeholder: 'Ex : 0,375',
hint1: `Rends d'abord la fraction irréductible, puis cherche par quel nombre multiplier son dénominateur pour obtenir une puissance de 10.`,
hint2: "Rappel : une fraction irréductible est un nombre décimal si et seulement si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5. On peut alors l'écrire avec un dénominateur 10, 100, 1 000…",
solution: `**Étape 1** : $\\dfrac{${a}}{${b}}${k > 1 || p !== a ? ` = \\dfrac{${p}}{${q}}` : ''}$ (irréductible) et $${q}${this._h3a_factors(q).length > 1 ? ` = ${this._h3a_factTex(q)}` : ''}$ : seuls les facteurs 2 et 5 apparaissent, c'est bien un décimal.\n**Étape 2** : $$\\dfrac{${p}}{${q}} = \\dfrac{${p} \\times ${mult}}{${q} \\times ${mult}} = \\dfrac{${p * mult}}{${this.formatThousands(q * mult)}} = ${this.formatDecimal(val)}$$\n**Conclusion** : $\\dfrac{${a}}{${b}} = ${this.formatDecimal(val)}$.`,
_v: { k: '3N1.dec', a, b }
};
},
_h3a_N1_prio3(t) {
let a, b, c, d, e, f, num1, den;
do {
b = this.randChoice([2, 3, 4, 5, 6]); d = this.randChoice([3, 4, 6, 8, 9, 10]);
a = this.randInt(1, 9); c = this.randInt(1, 9);
e = this.randInt(1, 9) * this.randChoice([1, -1]); f = this.randChoice([2, 3, 4, 5, 7]);
den = this._h3a_lcm(b, d); num1 = a * den / b - c * den / d;
} while (b === d || num1 === 0 || this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1 || this.gcd(Math.abs(e), f) !== 1);
const [pN, pD] = this.simplifyFraction(num1, den);
const diffTex = this._h3a_fr(num1, den);
const rN = pN * f, rD = pD * e;
const eTex = `${e < 0 ? '-' : ''}\\dfrac{${Math.abs(e)}}{${f}}`;
const invAbs = Math.abs(e) === 1 ? `${f}` : `\\dfrac{${f}}{${Math.abs(e)}}`;
const invTex = e < 0 ? `\\left(-${invAbs}\\right)` : invAbs;
const reduit = this._h3a_fr(rN, rD);
const brut = Math.abs(rD) === 1 ? reduit : `${rN * rD < 0 ? '-' : ''}\\dfrac{${Math.abs(rN)}}{${Math.abs(rD)}}`;
return {
title: 'Quotient de fractions avec priorités',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$D = \\left(\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}\\right) \\div \\left(${eTex}\\right)$$`,
answer: this.fracAnswer(rN, rD),
placeholder: 'Ex : -7/6',
hint1: `Calcule d'abord la différence entre parenthèses en mettant $\\dfrac{${a}}{${b}}$ et $\\dfrac{${c}}{${d}}$ au même dénominateur. Ensuite seulement, occupe-toi de la division.`,
hint2: "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{p}{q} \\div \\dfrac{r}{s} = \\dfrac{p}{q} \\times \\dfrac{s}{r}$. Le signe suit la règle des signes.",
solution: `**Étape 1 — Parenthèse** : $$\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}} = \\dfrac{${a * den / b}}{${den}} - \\dfrac{${c * den / d}}{${den}} = ${num1 < 0 ? '-' : ''}\\dfrac{${Math.abs(num1)}}{${den}}${this.gcd(Math.abs(num1), den) > 1 ? ` = ${diffTex}` : ''}$$\n**Étape 2 — Division = multiplication par l'inverse** : $$D = ${diffTex} \\times ${invTex} = ${brut}${brut === reduit ? '' : ` = ${reduit}`}$$\n**Conclusion** : $D = ${reduit}$.`,
_v: { k: '3N1.prio3', a, b, c, d, e, f }
};
},
_h3a_N1_prob3(t) {
const ctx = this.randChoice([
{ w: 'un jardin', A: 'au potager', B: 'aux fleurs', C: 'à la pelouse', u: 'de la surface du jardin' },
{ w: 'son budget mensuel', A: 'au logement', B: 'à l\'alimentation', C: 'aux loisirs et à l\'épargne', u: 'du budget' },
{ w: 'un héritage', A: 'à l\'aîné', B: 'au cadet', C: 'au benjamin', u: 'de l\'héritage' }
]);
let n1, d1, n2, d2;
do { d1 = this.randChoice([3, 4, 5, 6, 8]); n1 = this.randInt(1, d1 - 1); d2 = this.randChoice([3, 4, 5, 7]); n2 = this.randInt(1, d2 - 1); }
while (this.gcd(n1, d1) !== 1 || this.gcd(n2, d2) !== 1);
const ask = this.randChoice(['B', 'C']);
const rN = d1 - n1, rD = d1;
const bN = rN * n2, bD = rD * d2;
const cN = rN * (d2 - n2), cD = rD * d2;
const ansN = ask === 'B' ? bN : cN, ansD = ask === 'B' ? bD : cD;
return {
title: 'Problème : fraction d\'une fraction',
statement: `On partage ${ctx.w}. On attribue $\\dfrac{${n1}}{${d1}}$ ${ctx.u} ${ctx.A}, puis $\\dfrac{${n2}}{${d2}}$ **du reste** ${ctx.B}. Le reste va ${ctx.C}.\n**Quelle fraction ${ctx.u} est attribuée ${ask === 'B' ? ctx.B : ctx.C} ?** (fraction irréductible)`,
answer: this.fracAnswer(ansN, ansD),
placeholder: 'Ex : 3/10',
hint1: `Calcule d'abord la fraction restante après la première attribution (le tout vaut 1), puis prends ${ask === 'B' ? `${n2 > 1 ? 'les ' : ''}$\\dfrac{${n2}}{${d2}}$` : 'la part non attribuée'} de ce reste.`,
hint2: "Rappel : prendre une fraction d'une quantité, c'est multiplier : « $\\dfrac{a}{b}$ de $\\dfrac{c}{d}$ » $= \\dfrac{a}{b} \\times \\dfrac{c}{d}$.",
solution: `**Étape 1 — Reste après la première part** : $1 - \\dfrac{${n1}}{${d1}} = \\dfrac{${rN}}{${rD}}$.\n` +
(ask === 'B'
? `**Étape 2 — Part demandée** : $\\dfrac{${n2}}{${d2}} \\times \\dfrac{${rN}}{${rD}} = \\dfrac{${bN}}{${bD}}${this.gcd(bN, bD) > 1 ? ` = ${this._h3a_fr(bN, bD)}` : ''}$.`
: `**Étape 2 — Fraction du reste non attribuée** : $1 - \\dfrac{${n2}}{${d2}} = \\dfrac{${d2 - n2}}{${d2}}$.\n**Étape 3 — Part demandée** : $\\dfrac{${d2 - n2}}{${d2}} \\times \\dfrac{${rN}}{${rD}} = \\dfrac{${cN}}{${cD}}${this.gcd(cN, cD) > 1 ? ` = ${this._h3a_fr(cN, cD)}` : ''}$.`) +
`\n**Conclusion** : la part attribuée ${ask === 'B' ? ctx.B : ctx.C} représente $${this._h3a_fr(ansN, ansD)}$ ${ctx.u}.`,
_v: { k: '3N1.prob3', n1, d1, n2, d2, ask }
};
},
_h3a_N1_vf3(t) {
const but = this.randChoice([0, 1, 2]);
let a, b, c, d, m, num, p, q, f, cas, i = 0;
do {
b = this.randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15]); d = but === 0 ? b : this.randChoice([3, 4, 5, 6, 8, 10, 12, 15, 20]);
a = this._h3a_coprime(1, 11, b); c = this._h3a_coprime(1, 13, d);
m = this._h3a_lcm(b, d); num = a * m / b + c * m / d; [p, q] = this.simplifyFraction(num, m); f = this._h3a_factors(q);
cas = q === 1 ? 0 : f.every(x => x === 2 || x === 5) ? 1 : 2;
} while (cas !== but && ++i < 2000);
const inv = Math.random() < 0.5, seule = [1, 2].map((x) => `Seule l'affirmation ${x} est vraie`);
const R = ['Les deux affirmations sont vraies', seule[inv ? 0 : 1], 'Les deux affirmations sont fausses', seule[inv ? 1 : 0]], bon = R[cas], dit = inv ? ['décimal', 'entier'] : ['entier', 'décimal'];
const M = ['Simplifie la fraction obtenue. Pour que $A$ soit entier, son dénominateur doit alors valoir $1$.', 'Tout se lit sur le dénominateur, une fois la fraction simplifiée. Vaut-il $1$ ? A-t-il un facteur premier autre que $2$ et $5$ ?', 'As-tu simplifié la fraction avant de conclure ? Certains facteurs du dénominateur peuvent disparaître.', 'Un nombre entier est aussi un nombre décimal : $40 = 40{,}0$. Ce cas est donc impossible.'];
const options = this.shuffle(R.slice());
return {
title: 'Vrai ou faux argumenté : nature d\'une somme',
statement: `On considère $A = \\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}$.\n• **Affirmation 1 : « $A$ est un nombre ${dit[0]} ».**\n• **Affirmation 2 : « $A$ est un nombre ${dit[1]} ».**\n\nLesquelles sont vraies ? *(Justifier sur une feuille.)*`,
type: 'mcq', options, correctIndex: options.indexOf(bon), answer: bon,
fautes: R.map((r, k) => ({ a: r, m: M[k] })).filter((x) => x.a !== bon),
hint1: `Calcule $A$ sous forme de fraction irréductible, puis examine son dénominateur.`,
hint2: "Rappel : une fraction irréductible est un entier si son dénominateur vaut 1. C'est un nombre décimal si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5.",
solution: `**Calcul** : $$A = \\dfrac{${a * m / b}}{${m}} + \\dfrac{${c * m / d}}{${m}} = \\dfrac{${num}}{${m}}${this.gcd(num, m) > 1 ? ` = ${this._h3a_fr(num, m)}` : ''}$$\n` +
(q === 1 ? `$A$ est égal à l'entier ${p}. Un entier est aussi un nombre décimal.` : `La fraction irréductible a pour dénominateur $${q}${f.length > 1 ? ` = ${this._h3a_factTex(q)}` : ''}$ : ${cas === 1 ? `seuls 2 et 5 apparaissent, donc $A$ est décimal ($A = ${this.formatDecimal(p / q)}$) mais pas entier.` : `un facteur premier autre que 2 et 5 apparaît, donc $A$ n'est pas décimal (ni entier).`}`) +
`\n**Conclusion** : ${bon.charAt(0).toLowerCase() + bon.slice(1)}.`,
_v: { k: '3N1.vf3', inv, a, b, c, d }
};
},
_h3a_N1_prod3(t) {
const fr = [];
for (let i = 0; i < 3; i++) {
let n, d; do { n = this.randInt(1, 12); d = this.randInt(2, 12); } while (this.gcd(n, d) !== 1);
fr.push([n * this.randChoice([1, -1]), d]);
}
if (!fr.some(x => x[0] < 0)) fr[0][0] = -fr[0][0];
const N = fr.reduce((a, x) => a * x[0], 1), D = fr.reduce((a, x) => a * x[1], 1);
const nNeg = fr.filter(x => x[0] < 0).length;
const tex = fr.map(([n, d]) => (n < 0 ? `\\left(-\\dfrac{${-n}}{${d}}\\right)` : `\\dfrac{${n}}{${d}}`)).join(' \\times ');
return {
title: 'Produit de fractions relatives',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$E = ${tex}$$`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : -2/9',
hint1: "Détermine d'abord le signe du résultat, puis décompose numérateurs et dénominateurs pour simplifier avant de multiplier.",
hint2: "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$. Un produit est négatif s'il contient un nombre impair de facteurs négatifs.",
solution: `**Étape 1 — Signe** : ${nNeg} facteur${nNeg > 1 ? 's' : ''} négatif${nNeg > 1 ? 's' : ''}, donc le produit est ${nNeg % 2 ? 'négatif' : 'positif'}.\n**Étape 2 — Produit des nombres sans leur signe** : $$\\dfrac{${fr.map(x => Math.abs(x[0])).join(' \\times ')}}{${fr.map(x => x[1]).join(' \\times ')}} = \\dfrac{${Math.abs(N)}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(Math.abs(N), D)}` : ''}$$\n**Conclusion** : $E = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N1.prod3', fr }
};
},
_h3a_N1_tank4(t) {
let p, q, r, s, u, v, C, vol;
do {
q = this.randChoice([3, 4, 5, 6, 8]); p = this.randInt(2, q - 1);
s = this.randChoice([3, 4, 5]); r = this.randInt(1, s - 1);
v = this.randChoice([4, 5, 6, 10, 12]); u = this.randInt(1, v - 1);
const L = this._h3a_lcm(this._h3a_lcm(q * s, v), 1);
C = L * this.randInt(1, Math.max(1, Math.floor(600 / L)));
vol = C * p / q * (s - r) / s + C * u / v;
} while (this.gcd(p, q) !== 1 || this.gcd(r, s) !== 1 || this.gcd(u, v) !== 1 || vol > C || C < 40 || !Number.isInteger(vol));
const v1 = C * p / q, v2 = v1 * r / s, v3 = C * u / v;
return {
title: 'Problème type brevet : niveau d\'une cuve',
statement: `Une cuve de récupération d'eau a une capacité de $${C}$ L. Elle est remplie aux $\\dfrac{${p}}{${q}}$. On utilise les $\\dfrac{${r}}{${s}}$ **de son contenu** pour arroser, puis une averse ajoute une quantité d'eau égale à $\\dfrac{${u}}{${v}}$ **de la capacité**.\n**Combien de litres d'eau contient la cuve après l'averse ?**`,
answer: `${vol}`,
hint1: `Procède dans l'ordre chronologique : contenu de départ, quantité utilisée (une fraction du contenu, pas de la capacité), puis quantité ajoutée.`,
hint2: "Rappel : calculer « $\\dfrac{a}{b}$ de $Q$ », c'est calculer $\\dfrac{a}{b} \\times Q = (Q \\div b) \\times a$.",
solution: `**Étape 1 — Contenu de départ** : $\\dfrac{${p}}{${q}} \\times ${C} = ${v1}$ L.\n**Étape 2 — Eau utilisée** : $\\dfrac{${r}}{${s}} \\times ${this.formatDecimal(v1)} = ${this.formatDecimal(v2)}$ L, il reste $${this.formatDecimal(v1)} - ${this.formatDecimal(v2)} = ${this.formatDecimal(v1 - v2)}$ L.\n**Étape 3 — Averse** : $\\dfrac{${u}}{${v}} \\times ${C} = ${this.formatDecimal(v3)}$ L.\n**Conclusion** : la cuve contient $${this.formatDecimal(v1 - v2)} + ${this.formatDecimal(v3)} = ${vol}$ L.`,
_v: { k: '3N1.tank4', p, q, r, s, u, v, C }
};
},
_h3a_N1_inv4(t) {
const form = this.randChoice(['mul', 'add']);
let a, b, c, d;
do { a = this.randInt(1, 9) * this.randChoice([1, -1]); b = this.randInt(2, 9); c = this.randInt(1, 12) * this.randChoice([1, -1]); d = this.randInt(2, 12); }
while (this.gcd(Math.abs(a), b) !== 1 || this.gcd(Math.abs(c), d) !== 1 || a * d === b * c);
const ft = (n, dd) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${dd}}`;
let N, D, sol;
if (form === 'mul') {
N = c * b; D = d * a;
sol = `**Étape 1** : $x = ${ft(c, d)} \\div \\left(${ft(a, b)}\\right)$ (on divise les deux membres par le facteur connu).\n**Étape 2** : $$x = ${ft(c, d)} \\times \\left(${a < 0 ? '-' : ''}${Math.abs(a) === 1 ? b : `\\dfrac{${b}}{${Math.abs(a)}}`}\\right) = ${Math.abs(D) === 1 ? this._h3a_fr(N, D) : `${N * D < 0 ? '-' : ''}\\dfrac{${Math.abs(N)}}{${Math.abs(D)}}${this.gcd(Math.abs(N), Math.abs(D)) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}`}$$`;
} else {
const m = this._h3a_lcm(b, d);
N = c * m / d - a * m / b; D = m;
sol = `**Étape 1** : $x = ${ft(c, d)} - \\left(${ft(a, b)}\\right)$ (on soustrait le terme connu aux deux membres).\n**Étape 2** : $$x = \\dfrac{${c * m / d}}{${m}} - \\left(\\dfrac{${a * m / b}}{${m}}\\right) = \\dfrac{${N}}{${m}}${this.gcd(N, m) > 1 || N === 0 ? ` = ${this._h3a_fr(N, m)}` : ''}$$`;
}
const ans = this.fracAnswer(N, D);
return {
title: form === 'mul' ? 'Trouver le facteur manquant' : 'Trouver le terme manquant',
statement: `Déterminer le nombre $x$ (sous forme irréductible) tel que :\n$$${form === 'mul' ? `${ft(a, b)} \\times x = ${ft(c, d)}` : `${ft(a, b)} + x = ${ft(c, d)}`}$$`,
answer: ans,
placeholder: 'Ex : -9/14',
hint1: form === 'mul' ? `Pour isoler $x$, divise les deux membres par $${ft(a, b)}$.` : `Pour isoler $x$, soustrais $${ft(a, b)}$ aux deux membres.`,
hint2: form === 'mul' ? "Rappel : diviser par une fraction non nulle revient à multiplier par son inverse ; l'inverse de $\\dfrac{a}{b}$ est $\\dfrac{b}{a}$ (de même signe)." : "Rappel : pour soustraire deux fractions, on les met au même dénominateur ; soustraire un nombre négatif revient à ajouter son opposé.",
solution: `${sol}\n**Vérification** : on remplace $x$ par $${this._h3a_fr(N, D)}$ dans l'égalité de départ.\n**Conclusion** : $x = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N1.inv4', form, a, b, c, d }
};
},
_h3a_N1_nest4(t) {
const p = this.randInt(1, 3), q = this.randInt(1, 4), r = this.randInt(2, 7);
const iN = q * r + 1;
const N = p * iN + r, D = iN;
return {
title: 'Défi : fraction à étages',
statement: `Calculer et donner le résultat sous forme irréductible :\n$$F = ${p} + \\dfrac{1}{${q} + \\dfrac{1}{${r}}}$$`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : 17/7',
hint1: `Commence par l'étage le plus bas : calcule $${q} + \\dfrac{1}{${r}}$ sous forme d'une seule fraction.`,
hint2: "Rappel : $\\dfrac{1}{\\frac{a}{b}} = \\dfrac{b}{a}$ (l'inverse d'une fraction s'obtient en échangeant numérateur et dénominateur).",
solution: `**Étape 1** : $${q} + \\dfrac{1}{${r}} = \\dfrac{${q * r}}{${r}} + \\dfrac{1}{${r}} = \\dfrac{${iN}}{${r}}$.\n**Étape 2** : $\\dfrac{1}{\\frac{${iN}}{${r}}} = \\dfrac{${r}}{${iN}}$.\n**Étape 3** : $$F = ${p} + \\dfrac{${r}}{${iN}} = \\dfrac{${p * iN}}{${iN}} + \\dfrac{${r}}{${iN}} = ${this._h3a_fr(N, D)}$$\n**Conclusion** : $F = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N1.nest4', p, q, r }
};
},
_h3a_N1_mid4(t) {
let a, b, c, d;
do { b = this.randInt(2, 9); d = this.randInt(2, 9); a = this.randInt(-9, 9, [0]); c = this.randInt(1, 12); }
while (b === d || this.gcd(Math.abs(a), b) !== 1 || this.gcd(c, d) !== 1);
const m = this._h3a_lcm(b, d);
const S = a * m / b + c * m / d;
const ft = (n, dd) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${dd}}`;
return {
title: 'Défi : milieu de deux nombres',
statement: `Sur une droite graduée, on place les points $A$ et $B$ d'abscisses respectives $${ft(a, b)}$ et $${ft(c, d)}$.\n**Quelle est l'abscisse du milieu $M$ du segment $[AB]$ ?** (fraction irréductible)`,
answer: this.fracAnswer(S, 2 * m),
placeholder: 'Ex : 5/12',
hint1: "L'abscisse du milieu est la moyenne des abscisses des deux extrémités.",
hint2: "Rappel : la moyenne de deux nombres $u$ et $v$ est $\\dfrac{u + v}{2}$ ; diviser par 2 revient à multiplier par $\\dfrac{1}{2}$.",
solution: `**Étape 1 — Somme** : $$${ft(a, b)} + ${ft(c, d)} = \\dfrac{${a * m / b}}{${m}} + \\dfrac{${c * m / d}}{${m}} = ${ft(S, m)}$$\n**Étape 2 — Moitié** : $$${ft(S, m)} \\times \\dfrac{1}{2} = ${ft(S, 2 * m)}${this.gcd(S, 2 * m) > 1 || S === 0 ? ` = ${this._h3a_fr(S, 2 * m)}` : ''}$$\n**Conclusion** : $M$ a pour abscisse $${this._h3a_fr(S, 2 * m)}$.`,
_v: { k: '3N1.mid4', a, b, c, d }
};
},
_h3a_origN1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['add_same', 'sub_same', 'prod_frac', 'int_mult_frac']);
if (subType === 'add_same') {
const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20]);
const a = this._h3a_coprime(1, 15, d);
const b = this._h3a_coprime(1, 15, d);
const sum = a + b;
const [sN, sD] = this.simplifyFraction(sum, d);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Addition de fractions (même dénominateur)",
statement: `Calculer sous forme irréductible :\n$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 4/3",
hint1: `Le dénominateur commun est déjà ${d}. Additionne les numérateurs $${a} + ${b}$.`,
solution: `$$A = \\frac{${a}}{${d}} + \\frac{${b}}{${d}} = \\frac{${a} + ${b}}{${d}} = \\frac{${sum}}{${d}}` + (sum !== sN || d !== sD ? ` = ${this.formatFraction(sum, d)}$$` : `$$`)
};
} else if (subType === 'sub_same') {
const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20]);
const a = this._h3a_coprime(5, 25, d);
const b = this._h3a_coprime(1, a - 1, d);
const diff = a - b;
const [sN, sD] = this.simplifyFraction(diff, d);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Soustraction de fractions (même dénominateur)",
statement: `Calculer sous forme irréductible :\n$$S = \\frac{${a}}{${d}} - \\frac{${b}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 2/5",
hint1: `Le dénominateur commun est ${d}. Soustrais les numérateurs $${a} - ${b}$.`,
solution: `$$S = \\frac{${a}}{${d}} - \\frac{${b}}{${d}} = \\frac{${a} - ${b}}{${d}} = \\frac{${diff}}{${d}}` + (diff !== sN || d !== sD ? ` = ${this.formatFraction(diff, d)}$$` : `$$`)
};
} else if (subType === 'prod_frac') {
const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
const a = this._h3a_coprime(1, 9, b);
const d = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
const c = this._h3a_coprime(1, 9, d);
const [sN, sD] = this.simplifyFraction(a * c, b * d);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Multiplication de fractions simples",
statement: `Calculer sous forme irréductible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 3/8",
hint1: "Multiplie les numérateurs entre eux et les dénominateurs entre eux.",
solution: `$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}} = \\frac{${a} \\times ${c}}{${b} \\times ${d}} = \\frac{${a * c}}{${b * d}}` + (a * c !== sN || b * d !== sD ? ` = ${this.formatFraction(a * c, b * d)}$$` : `$$`)
};
} else {
const k = this.randInt(2, 12);
const b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 13]);
const a = this._h3a_coprime(1, 9, b);
const [sN, sD] = this.simplifyFraction(k * a, b);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 1,
title: "Produit d'un entier par une fraction",
statement: `Calculer sous forme d'une fraction irréductible :\n$$E = ${k} \\times \\frac{${a}}{${b}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 5/2",
hint1: `Écris l'entier sous forme d'une fraction : $${k} = \\frac{${k}}{1}$. Multiplie ensuite les numérateurs.`,
solution: `$$E = ${k} \\times \\frac{${a}}{${b}} = \\frac{${k} \\times ${a}}{${b}} = \\frac{${k * a}}{${b}}` + (k * a !== sN || b !== sD ? ` = ${this.formatFraction(k * a, b)}$$` : `$$`)
};
}
} else if (t === 2) {
const subType = this.randChoice(['div_frac', 'add_mult_den', 'sub_mult_den', 'div_by_int']);
if (subType === 'div_frac') {
const b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11]);
const a = this._h3a_coprime(2, 9, b);
const d = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11]);
const c = this._h3a_coprime(2, 9, d);
const [sN, sD] = this.simplifyFraction(a * d, b * c);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Division de fractions (Multiplication par l'inverse)",
statement: `Calculer sous forme irréductible :\n$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 6/5",
hint1: `Diviser par une fraction revient à multiplier par son inverse : $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.`,
solution: `$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${a * d}}{${b * c}}` + (a * d !== sN || b * c !== sD ? ` = ${this.formatFraction(a * d, b * c)}$$` : `$$`)
};
} else if (subType === 'add_mult_den') {
const k = this.randChoice([2, 3, 4, 5, 6]);
const d1 = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
const d2 = d1 * k;
const n1 = this._h3a_coprime(1, 9, d1);
const n2 = this._h3a_coprime(1, 14, d2);
const sum = (n1 * k) + n2;
const [sN, sD] = this.simplifyFraction(sum, d2);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Addition avec dénominateurs multiples",
statement: `Calculer sous forme irréductible :\n$$B = \\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 7/6",
hint1: `Le dénominateur commun est ${d2} (car $${d2} = ${d1} \\times ${k}$).`,
solution: `$$B = \\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1} \\times ${k}}{${d1} \\times ${k}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * k}}{${d2}} + \\frac{${n2}}{${d2}} = \\frac{${sum}}{${d2}}` + (sum !== sN || d2 !== sD ? ` = ${this.formatFraction(sum, d2)}$$` : `$$`)
};
} else if (subType === 'sub_mult_den') {
const k = this.randChoice([2, 3, 4, 5, 6]);
const d1 = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9]);
const d2 = d1 * k;
const n1 = this._h3a_coprime(3, 12, d1);
const n2 = this._h3a_coprime(1, n1 * k - 1, d2);
const diff = (n1 * k) - n2;
const [sN, sD] = this.simplifyFraction(diff, d2);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Soustraction avec dénominateurs multiples",
statement: `Calculer sous forme irréductible :\n$$M = \\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 5/6",
hint1: `Mets au même dénominateur ${d2} en multipliant la première fraction par ${k}.`,
solution: `$$M = \\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = \\frac{${n1 * k}}{${d2}} - \\frac{${n2}}{${d2}} = \\frac{${diff}}{${d2}}` + (diff !== sN || d2 !== sD ? ` = ${this.formatFraction(diff, d2)}$$` : `$$`)
};
} else {
const b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
const a = this._h3a_coprime(2, 9, b);
const c = this.randInt(2, 8);
const [sN, sD] = this.simplifyFraction(a, b * c);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N1',
tier: 2,
title: "Division d'une fraction par un entier",
statement: `Calculer sous forme irréductible :\n$$Q = \\frac{${a}}{${b}} \\div ${c}$$`,
type: 'exact',
answer: ansStr,
placeholder: "Ex: 1/6",
hint1: `Diviser par $${c}$ revient à multiplier par $\\frac{1}{${c}}$.`,
solution: `$$Q = \\frac{${a}}{${b}} \\div ${c} = \\frac{${a}}{${b}} \\times \\frac{1}{${c}} = \\frac{${a}}{${b * c}}` + (a !== sN || b * c !== sD ? ` = ${this.formatFraction(a, b * c)}$$` : `$$`)
};
}
} else if (t === 3) {
const subType = this.randChoice(['mult_prioritaire_sub', 'mult_prioritaire_add', 'parentheses_mult']);
if (subType === 'mult_prioritaire_sub') {
let a, b, c, d, e, num, den;
do {
a = this.randInt(2, 9);
b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10]);
c = this.randInt(1, 6);
d = this.randInt(2, 7);
e = this.randChoice([3, 4, 5, 6, 7, 8, 9]);
num = a * e - c * d;
den = b * e;
} while (num <= 0 || this.gcd(a, b) !== 1 || this.gcd(c, b) !== 1 || this.gcd(d, e) !== 1 || this.gcd(c, e) !== 1 || this.gcd(d, b) !== 1);
const [sN, sD] = this.simplifyFraction(num, den);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const [badSubN, badSubD] = this.simplifyFraction((a - c) * d, b * e);
const d1 = formatOpt(badSubN, badSubD);
const d2 = formatOpt(a - c * d, b * e);
const d3 = formatOpt(sD, sN);
const options = [correctAns];
const explanations = [
"Parfait ! Tu as bien respecté la priorité de la multiplication avant la soustraction."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : la multiplication est prioritaire sur la soustraction. Tu ne peux pas soustraire en premier !");
addOpt(d2, "Attention à la mise au même dénominateur pour la soustraction.");
addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une erreur de calcul dans les numérateurs."],
[formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
[formatOpt(sN + 2, sD), "Attention aux calculs intermédiaires."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) addOpt(cand, exp);
}
return {
chapterId: 'N1',
tier: 3,
title: "Expression type Brevet avec priorités",
statement: `Calculer l'expression suivante et donner le résultat sous forme d'une fraction irréductible :\n$$C = \\frac{${a}}{${b}} - \\frac{${c}}{${b}} \\times \\frac{${d}}{${e}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: `La multiplication $\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}}$ est prioritaire sur la soustraction.`,
hint2: `1. Produit prioritaire : $\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}} = \\frac{${c * d}}{${b * e}}$.\n2. Mets ensuite $\\frac{${a}}{${b}}$ au même dénominateur (${b * e}) en multipliant par ${e}.`,
solution: `1. **Multiplication prioritaire** :\n$$\\frac{${c}}{${b}} \\times \\frac{${d}}{${e}} = \\frac{${c * d}}{${b * e}}$$\n2. **Mise au même dénominateur et soustraction** :\n$$C = \\frac{${a} \\times ${e}}{${b} \\times ${e}} - \\frac{${c * d}}{${b * e}} = \\frac{${a * e} - ${c * d}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
};
} else if (subType === 'mult_prioritaire_add') {
let a, b, c, d, e, f, num, den;
do {
a = this.randInt(1, 7);
b = this.randChoice([2, 3, 4, 5, 6, 7]);
c = this.randInt(1, 5);
d = this.randChoice([2, 3, 4, 5, 6, 7]);
e = this.randInt(1, 5);
f = this.randChoice([2, 3, 4, 5, 6]);
num = a * (d * f) + (c * e) * b;
den = b * d * f;
} while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1 || this.gcd(e, f) !== 1 || this.gcd(c, f) !== 1 || this.gcd(e, d) !== 1 || b === (d * f));
const [sN, sD] = this.simplifyFraction(num, den);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const [badAddN, badAddD] = this.simplifyFraction((a * d + c * b) * e, b * d * f);
const d1 = formatOpt(badAddN, badAddD);
const d2 = formatOpt(a + c * e, b + d * f);
const d3 = formatOpt(sD, sN);
const options = [correctAns];
const explanations = [
"Bravo ! La multiplication a bien été effectuée en premier."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : la multiplication est prioritaire sur l'addition. Tu ne peux pas additionner en premier !");
addOpt(d2, "Attention : on ne peut pas additionner les dénominateurs entre eux.");
addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul."],
[formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
[formatOpt(sN + 2, sD), "Attention aux calculs intermédiaires."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) addOpt(cand, exp);
}
return {
chapterId: 'N1',
tier: 3,
title: "Priorité de la multiplication sur l'addition",
statement: `Calculer sous forme irréductible :\n$$H = \\frac{${a}}{${b}} + \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: `Multiplie d'abord $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$.`,
hint2: `1. Produit : $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$.\n2. Somme : mets $\\frac{${a}}{${b}}$ et $\\frac{${c * e}}{${d * f}}$ au même dénominateur (${den}).`,
solution: `1. **Multiplication prioritaire** :\n$$\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${c * e}}{${d * f}}$$\n2. **Addition avec dénominateur commun** :\n$$H = \\frac{${a}}{${b}} + \\frac{${c * e}}{${d * f}} = ${((g) => `\\frac{${a * d * f / g}}{${den / g}} + \\frac{${c * e * b / g}}{${den / g}} = \\frac{${num / g}}{${den / g}}`)(this.gcd(b, d * f))}${this.gcd(num, den) > this.gcd(b, d * f) ? ` = ${this.formatFraction(num, den)}` : ''}$$`
};
} else {
let a, b, c, sumNum, sumDen, e, f, num, den;
do {
a = this.randInt(1, 6);
b = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
c = this.randInt(1, 6);
sumNum = a + c;
sumDen = b;
e = this.randInt(2, 7);
f = this.randChoice([3, 4, 5, 6, 7, 8, 9]);
num = sumNum * e;
den = sumDen * f;
} while (this.gcd(a, b) !== 1 || this.gcd(c, b) !== 1 || this.gcd(e, f) !== 1 || this.gcd(sumNum, sumDen) === sumNum || sumNum % sumDen === 0);
const [pN, pD] = this.simplifyFraction(sumNum, sumDen);
const sumTex = pN !== sumNum ? ` = \\frac{${pN}}{${pD}}` : '';
const [sN, sD] = this.simplifyFraction(num, den);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const [badPriorN, badPriorD] = this.simplifyFraction(a * f + c * e, b * f);
const d1 = formatOpt(badPriorN, badPriorD);
const [badDenN, badDenD] = this.simplifyFraction(sumNum * e, 2 * b * f);
const d2 = formatOpt(badDenN, badDenD);
const d3 = formatOpt(sD, sN);
const options = [correctAns];
const explanations = [
"Bravo ! Les parenthèses sont prioritaires sur la multiplication."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : les calculs entre parenthèses sont toujours prioritaires sur la multiplication !");
addOpt(d2, "Attention : quand on additionne des fractions de même dénominateur, on ne touche pas au dénominateur !");
addOpt(d3, "Attention : tu as inversé le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul."],
[formatOpt(sN, sD + 1), "Attention au dénominateur."],
[formatOpt(sN + 2, sD), "Attention aux calculs."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) addOpt(cand, exp);
}
return {
chapterId: 'N1',
tier: 3,
title: "Calcul avec parenthèses prioritaires",
statement: `Calculer et donner sous forme irréductible :\n$$K = \\left(\\frac{${a}}{${b}} + \\frac{${c}}{${b}}\\right) \\times \\frac{${e}}{${f}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: `Calcule d'abord entre parenthèses, en simplifiant si possible : $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}${sumTex}$.`,
hint2: `1. Parenthèses prioritaires : $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}$.\n2. Multiplication : $\\frac{${sumNum}}{${sumDen}} \\times \\frac{${e}}{${f}} = \\frac{${num}}{${den}}$.`,
solution: `1. **Calcul prioritaire entre parenthèses** :\n$$\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${sumDen}}${sumTex}$$\n2. **Multiplication et simplification** :\n$$K = \\frac{${pN}}{${pD}} \\times \\frac{${e}}{${f}} = \\frac{${pN * e}}{${pD * f}}${this.gcd(pN * e, pD * f) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$`
};
}
} else {
let a, b, c, d, numN, numD;
do {
b = this.randChoice([2, 3, 4, 5, 6, 7]);
d = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
a = this.randInt(1, b + 3);
c = this.randInt(1, d + 3);
numN = a * d - c * b;
numD = b * d;
} while (
b === d ||
this.gcd(a, b) !== 1 ||
this.gcd(c, d) !== 1 ||
a === b ||
c === d ||
numN <= 0
);
let e, f, g, h, denN, denD;
do {
f = this.randChoice([2, 3, 4, 5, 6, 7]);
h = this.randChoice([2, 3, 4, 5, 6, 7, 8]);
e = this.randInt(1, f + 3);
g = this.randInt(1, h + 3);
denN = e * h + g * f;
denD = f * h;
} while (
f === h ||
this.gcd(e, f) !== 1 ||
this.gcd(g, h) !== 1 ||
e === f ||
g === h ||
denN <= 0
);
const [sNumN, sNumD] = this.simplifyFraction(numN, numD);
const [sDenN, sDenD] = this.simplifyFraction(denN, denD);
const [sN, sD] = this.simplifyFraction(sNumN * sDenD, sNumD * sDenN);
const formatOpt = (n, d) => {
const [sn, sd] = this.simplifyFraction(n, d);
if (sd === 1) return `$${sn}$`;
return `$\\frac{${sn}}{${sd}}$`;
};
const correctAns = formatOpt(sN, sD);
const d1 = formatOpt(sNumN * sDenN, sNumD * sDenD);
const d2 = formatOpt(sD, sN);
const d3 = formatOpt(numN, denN);
const options = [correctAns];
const explanations = [
"Excellent ! Tu as calculé séparément le numérateur et le dénominateur avant de multiplier par l'inverse."
];
const addOpt = (cand, exp) => {
if (cand && !options.includes(cand)) {
options.push(cand);
explanations.push(exp);
}
};
addOpt(d1, "Attention : diviser par une fraction revient à multiplier par son inverse. Ne multiplie pas directement sans inverser !");
addOpt(d2, "Attention : tu as inversé le résultat final (confusion entre numérateur et dénominateur).");
addOpt(d3, "Attention : n'oublie pas de mettre au même dénominateur le numérateur et le dénominateur.");
const backups = [
[formatOpt(sN + 1, sD), "Attention à une petite erreur de calcul dans les numérateurs."],
[formatOpt(sN, sD + 1), "Attention au dénominateur commun."],
[formatOpt(sNumN + sDenN, sNumD + sDenD), "Attention, on ne peut pas additionner le haut et le bas en ligne."],
[formatOpt(sN + 2, sD), "Attention aux étapes de calcul."]
];
for (const [cand, exp] of backups) {
if (options.length < 4) {
addOpt(cand, exp);
}
}
const numStr = (numN !== sNumN || numD !== sNumD) ? ` = \\frac{${sNumN}}{${sNumD}}` : '';
const denStr = (denN !== sDenN || denD !== sDenD) ? ` = \\frac{${sDenN}}{${sDenD}}` : '';
return {
chapterId: 'N1',
tier: 4,
title: "Défi Seconde : Fraction à étages complexe",
statement: `Calculer et donner le résultat sous forme d'une fraction irréductible :\n$$G = \\frac{\\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}}{\\dfrac{${e}}{${f}} + \\dfrac{${g}}{${h}}}$$`,
type: 'mcq',
options,
correctIndex: 0,
explanations,
hint1: "Calcule séparément l'expression du haut (numérateur) et l'expression du bas (dénominateur) en les mettant chacune au même dénominateur.",
hint2: `1. Haut : $\\frac{${a}}{${b}} - \\frac{${c}}{${d}} = \\frac{${a}\\times${d} - ${c}\\times${b}}{${numD}} = \\frac{${numN}}{${numD}}${numStr}$.\n2. Bas : $\\frac{${e}}{${f}} + \\frac{${g}}{${h}} = \\frac{${e}\\times${h} + ${g}\\times${f}}{${denD}} = \\frac{${denN}}{${denD}}${denStr}$.\n3. On multiplie ensuite le haut par l'inverse du bas.`,
solution: `1. **Calcul du numérateur (en haut)** :\n$$\\frac{${a}}{${b}} - \\frac{${c}}{${d}} = \\frac{${a} \\times ${d}}{${b} \\times ${d}} - \\frac{${c} \\times ${b}}{${d} \\times ${b}} = \\frac{${numN}}{${numD}}${numStr}$$\n2. **Calcul du dénominateur (en bas)** :\n$$\\frac{${e}}{${f}} + \\frac{${g}}{${h}} = \\frac{${e} \\times ${h}}{${f} \\times ${h}} + \\frac{${g} \\times ${f}}{${h} \\times ${f}} = \\frac{${denN}}{${denD}}${denStr}$$\n3. **Division par multiplication par l'inverse** :\n$$G = \\frac{${sNumN}}{${sNumD}} \\div \\frac{${sDenN}}{${sDenD}} = \\frac{${sNumN}}{${sNumD}} \\times \\frac{${sDenD}}{${sDenN}} = \\frac{${sNumN * sDenD}}{${sNumD * sDenN}} = ${this.formatFraction(sN, sD)}$$`
};
}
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
_h5_axis(start, step, n, lab, pts) {
const x0 = 20, x1 = 320, y = 50, px = i => x0 + (i / n) * (x1 - x0);
let s = this._h5_ln(x0 - 10, y, x1 + 12, y, { w: 2 }) + `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
for (let i = 0; i <= n; i++) {
s += this._h5_ln(px(i), y - 6, px(i), y + 6, { w: 1.4 });
if (lab.includes(i)) s += this._h5_tx(px(i), y + 22, this._h5_a(start + i * step), { weight: 500 });
}
for (const p of pts) {
s += `<circle cx="${px(p.i).toFixed(1)}" cy="${y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(px(p.i), y - 12, p.name, { fill: '#dc2626', size: 13 });
}
return this._h5_svg(340, 82, s).replace('<svg ', `<svg role="img" aria-label="Droite graduée, ${n} intervalles égaux. Nombres écrits : ${lab.filter((i) => i <= n).map((i) => `${this._h5_a(start + i * step)} à la graduation ${i}`).join(' ; ')}. ${pts.map((p) => `Point ${p.name} : graduation ${p.i}`).join(' ; ')}. Les graduations sont numérotées à partir de 0, de gauche à droite." `);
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
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6fracAns(n, d) {
const [a, b] = this.simplifyFraction(n, d);
return b === 1 ? String(a) : `${a}/${b}`;
},
_6numberLine({ start = 0, step = 1, nTicks = 10, points = [], shown = null, sub = 1 }) {
const W = 340, H = 80, x0 = 20, x1 = 320, y = 46;
const total = nTicks * sub;
const px = (v) => x0 + ((v - start) / (step * nTicks)) * (x1 - x0);
let inner = `<line x1="${x0}" y1="${y}" x2="${x1 + 12}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
inner += `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
for (let i = 0; i <= total; i++) {
const v = start + (i * step) / sub;
const x = px(v);
const major = i % sub === 0;
inner += `<line x1="${x}" y1="${y - (major ? 7 : 4)}" x2="${x}" y2="${y + (major ? 7 : 4)}" stroke="var(--text-main, #334155)" stroke-width="${major ? 1.6 : 1}"/>`;
}
const shownVals = shown || [start, start + step];
for (const v of shownVals) {
inner += this._6svgText(px(v), y + 24, this._6txt(v), { size: 11 });
}
for (const p of points) {
const x = px(p.value);
inner += `<circle cx="${x}" cy="${y}" r="3.5" fill="#dc2626"/>`;
inner += this._6svgText(x, y - 14, p.label, { size: 13, fill: '#dc2626', weight: '800' });
}
return this._6svg(W, H, inner, 340);
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_fix2(h) {
return `${Math.floor(h / 100)}{,}${String(h % 100).padStart(2, '0')}`;
},
generate6N2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N2';
const sk = 'Raisonner';
const tx = v => this._6tex(v);
const SYM = ['$<$', '$>$', '$=$'];
if (t === 1) {
const sub = this.randChoice(['comparer', 'abscisse', 'arrondi_unite']);
if (sub === 'comparer') {
const a = this.randInt(0, 50);
const x = a * 100 + this.randInt(1, 9) * 10;
let y = Math.random() < 0.15 ? x : a * 100 + this.randInt(1, 99);
if (y !== x && Math.random() < 0.3) y = (a + this.randChoice([-1, 1])) * 100 + this.randInt(1, 99);
if (y < 0) y = x + 7;
const correct = x < y ? '$<$' : x > y ? '$>$' : '$=$';
const q = this._6A_q(id, t, 'Comparer', {
title: 'Comparer deux nombres décimaux',
statement: `Choisir le symbole qui convient :\n$$${tx(x / 100)} \\dots ${this._6A_fix2(y)}$$`,
hint1: 'Compare d\'abord les parties entières, puis les dixièmes, puis les centièmes.',
hint2: 'Tu peux ajouter des zéros à droite de la partie décimale pour avoir autant de chiffres après la virgule.',
solution: `On écrit les deux nombres avec deux décimales : $${this._6A_fix2(x)}$ et $${this._6A_fix2(y)}$.\nDonc $${tx(x / 100)}$ ${correct} $${this._6A_fix2(y)}$.`,
_v: { k: '6N2.comparer', x, y }
});
return this._6mcq(q, correct, SYM);
}
if (sub === 'abscisse') {
const s = this.randInt(0, 20);
let k = this.randInt(1, 29);
if (k % 10 === 0) k += 3;
const val = this._6r(s + k / 10);
const fig = this._6numberLine({ start: s, step: 1, nTicks: 3, sub: 10, points: [{ label: 'A', value: val }], shown: [s, s + 1] });
return this._6A_q(id, t, 'Représenter', {
title: 'Lire une abscisse sur une demi-droite graduée',
statement: `Sur la demi-droite graduée ci-dessous, l'unité est partagée en 10 parts égales.\n${fig}\n**Quelle est l'abscisse du point A ?**`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Entre deux graduations entières, il y a 10 petits intervalles : chacun vaut un dixième.',
hint2: 'Repère la graduation entière située juste avant le point, puis compte les petites graduations à partir d\'elle.',
solution: `Chaque petite graduation vaut $0{,}1$. Le point A est à ${k} graduation${k > 1 ? 's' : ''} de $${s}$ : son abscisse est **$${tx(val)}$**.`,
_v: { k: '6N2.abscisse', s, j: k, div: 10 }
});
}
let x = this.randInt(100, 99999);
if (x % 100 === 50) x += 1;
if (x % 100 === 0) x += 7;
const ans = Math.round(x / 100);
return this._6A_q(id, t, 'Calculer', {
title: 'Arrondir à l\'unité',
statement: `Donner l'arrondi à l'unité de $${tx(x / 100)}$.`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: 'Encadre le nombre entre deux entiers consécutifs, puis choisis le plus proche.',
hint2: 'On regarde le chiffre des dixièmes : de zéro à quatre, on garde l\'entier inférieur ; de cinq à neuf, on passe à l\'entier supérieur.',
solution: `$${Math.floor(x / 100)} < ${tx(x / 100)} < ${Math.floor(x / 100) + 1}$ et le chiffre des dixièmes est ${Math.floor(x / 10) % 10}.\nL'arrondi à l'unité est **${ans}**.`,
_v: { k: '6N2.arrondi', x, scale: 100, prec: 0 }
});
}
if (t === 2) {
const sub = this.randChoice(['arrondi', 'encadrement', 'abscisse_fine', 'extremum']);
if (sub === 'arrondi') {
const prec = this.randChoice([1, 2]);
let x = this.randInt(1001, 99999);
if (prec === 1 && x % 100 === 50) x += 3;
if (prec === 2 && x % 10 === 5) x += 1;
if (prec === 1 && x % 100 === 0) x += 7;
if (prec === 2 && x % 10 === 0) x += 3;
const ans = Math.round(x / Math.pow(10, 3 - prec)) / Math.pow(10, prec);
const nom = prec === 1 ? 'au dixième' : 'au centième';
return this._6A_q(id, t, 'Calculer', {
title: `Arrondir ${nom}`,
statement: `Donner l'arrondi ${nom} de $${tx(x / 1000)}$.`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
hint1: `Encadre le nombre ${nom} près, puis choisis la valeur la plus proche.`,
hint2: `On regarde le chiffre ${prec === 1 ? 'des centièmes' : 'des millièmes'} : de zéro à quatre, on garde ; de cinq à neuf, on arrondit au-dessus.`,
solution: `Le chiffre ${prec === 1 ? 'des centièmes' : 'des millièmes'} de $${tx(x / 1000)}$ est ${prec === 1 ? Math.floor(x / 10) % 10 : x % 10}.\nL'arrondi ${nom} est **$${tx(ans)}$**.`,
_v: { k: '6N2.arrondi', x, scale: 1000, prec }
});
}
if (sub === 'encadrement') {
const prec = this.randChoice([0, 1, 2]);
let x = this.randInt(1001, 999999);
const st = Math.pow(10, 3 - prec);
if (x % st === 0) x += 1;
const lo = Math.floor(x / st) * st;
const enc = (a, b) => `$${tx(a / 1000)} < ${tx(x / 1000)} < ${tx(b / 1000)}$`;
const nom = ['à l\'unité', 'au dixième', 'au centième'][prec];
const correct = enc(lo, lo + st);
const other = prec === 0 ? 100 : prec === 1 ? 10 : 1000;
const lo2 = Math.floor(x / other) * other;
const q = this._6A_q(id, t, sk, {
title: `Encadrer ${nom}`,
statement: `Quel est l'encadrement de $${tx(x / 1000)}$ ${nom} ?`,
hint1: `Les deux bornes doivent être consécutives ${nom} près.`,
hint2: 'La borne de gauche s\'obtient en « coupant » le nombre au bon rang.',
solution: `Encadrement ${nom} : ${correct}.`,
_v: { k: '6N2.encadrement', x, prec }
});
return this._6mcq(q, correct, [enc(lo2, lo2 + other), enc(lo - st, lo), enc(lo + st, lo + 2 * st), enc(lo, lo + 2 * st)]);
}
if (sub === 'abscisse_fine') {
const s10 = this.randInt(0, 99);
let k = this.randInt(1, 29);
if (k % 10 === 0) k += 1;
const s = s10 / 10;
const val = this._6r(s + k / 100);
const fig = this._6numberLine({ start: s, step: 0.1, nTicks: 3, sub: 10, points: [{ label: 'B', value: val }], shown: [s, this._6r(s + 0.1)] });
return this._6A_q(id, t, 'Représenter', {
title: 'Lire une abscisse au centième',
statement: `Lire l'abscisse du point B.\n${fig}`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Calcule l\'écart entre les deux graduations numérotées, puis divise-le par le nombre de petits intervalles.',
hint2: 'Un dixième partagé en 10 parts égales donne des centièmes : chaque petite graduation vaut un centième.',
solution: `Chaque petite graduation vaut $0{,}01$. B est à ${k} graduation${k > 1 ? 's' : ''} de $${tx(s)}$ : $${tx(s)} + ${tx(k / 100)} = ${tx(val)}$.`,
_v: { k: '6N2.abscisse', s: s10 / 10, j: k, div: 100 }
});
}
const a = this.randInt(0, 30);
let ds;
do {
ds = [this.randInt(1, 9) * 100, this.randInt(10, 99) * 10, this.randInt(100, 999), this.randInt(1, 9) * 100 + this.randInt(1, 9)];
} while (new Set(ds).size < 4);
const mode = this.randChoice(['max', 'min']);
const vals = ds.map(d => a * 1000 + d);
const target = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
const strs = vals.map(v => `$${tx(v / 1000)}$`);
const noms = this.shuffle(PRENOMS6).slice(0, 4);
const ctx = this.randChoice([
{ u: 'kg', s: 'Quatre colis ont été pesés', max: 'Quelle est la masse du colis le plus lourd ?', min: 'Quelle est la masse du colis le plus léger ?' },
{ u: 'm', s: 'Quatre rouleaux de ficelle ont été mesurés', max: 'Quelle est la longueur du rouleau le plus long ?', min: 'Quelle est la longueur du rouleau le plus court ?' },
{ u: 'L', s: 'Quatre récipients ont été remplis d\'eau', max: 'Quel est le volume du récipient le plus rempli ?', min: 'Quel est le volume du récipient le moins rempli ?' },
{ u: 'km', s: 'Quatre randonneurs ont noté la distance parcourue dans la journée', max: 'Quelle est la plus grande distance parcourue ?', min: 'Quelle est la plus petite distance parcourue ?' },
{ u: '', s: '', max: '', min: '' }
]);
const stmt = ctx.u
? `${ctx.s} :\n${vals.map((v, j) => `• ${noms[j]} : $${tx(v / 1000)}$ ${ctx.u}`).join('\n')}\n**${ctx[mode]}**`
: `Parmi les nombres ${strs.join(' ; ')}, lequel est **le plus ${mode === 'max' ? 'grand' : 'petit'}** ?`;
const q = this._6A_q(id, t, 'Comparer', {
title: mode === 'max' ? 'Trouver le plus grand décimal' : 'Trouver le plus petit décimal',
statement: stmt,
hint1: 'Le nombre de chiffres après la virgule ne dit rien de la taille du nombre !',
hint2: 'Complète avec des zéros pour avoir trois chiffres après la virgule, puis compare.',
solution: `Avec trois décimales : ${vals.map(v => `$${tx(v / 1000)}$ → $${Math.floor(v / 1000)}{,}${String(v % 1000).padStart(3, '0')}$`).join(' ; ')}.\nLe plus ${mode === 'max' ? 'grand' : 'petit'} est **$${tx(target / 1000)}$**.`,
_v: { k: '6N2.extremum', a, ds, mode }
});
return this._6mcq(q, `$${tx(target / 1000)}$`, strs);
}
if (t === 3) {
const sub = this.randChoice(['intercaler', 'ranger', 'pas', 'arrondi_dizaine']);
if (sub === 'intercaler') {
const n = this.randInt(10, 199);
let k; do { k = this.randInt(1, 9); } while (k === n % 10);
const correct = `$${tx((n * 10 + k) / 100)}$`;
const q = this._6A_q(id, t, sk, {
title: 'Intercaler un nombre décimal',
statement: `Quel nombre est compris entre $${tx(n / 10)}$ et $${tx((n + 1) / 10)}$ ?`,
hint1: `Écris les deux bornes avec deux décimales : $${this._6A_fix2(n * 10)}$ et $${this._6A_fix2(n * 10 + 10)}$.`,
hint2: 'Entre deux dixièmes consécutifs, on peut toujours intercaler des centièmes.',
solution: `$${this._6A_fix2(n * 10)} < ${tx((n * 10 + k) / 100)} < ${this._6A_fix2(n * 10 + 10)}$, donc la réponse est ${correct}.`,
_v: { k: '6N2.intercaler', n, j: k }
});
return this._6mcq(q, correct, [
`$${tx((n * 10 + 10 + k) / 100)}$`,
`$${tx((n * 10 - 10 + k) / 100)}$`,
`$${tx((Math.floor(n / 10) * 100 + k * 10 + n % 10) / 100)}$`
]);
}
if (sub === 'ranger') {
const a = this.randInt(0, 20);
let ds;
do {
ds = [this.randInt(1, 9) * 100, this.randInt(1, 9) * 10 + this.randInt(1, 9) * 100, this.randInt(101, 999), this.randInt(1, 9) * 10];
} while (new Set(ds).size < 4 || new Set(ds.map(d => String(d).replace(/0+$/, '').length)).size < 2);
const vals = ds.map(d => a * 1000 + d);
const str = arr => `$${arr.map(v => tx(v / 1000)).join(' < ')}$`;
const sorted = vals.slice().sort((p, q2) => p - q2);
const correct = str(sorted);
const decPart = v => parseInt(String(this._6r(v / 1000)).split('.')[1] || '0', 10);
const wrong1 = str(vals.slice().sort((p, q2) => decPart(p) - decPart(q2) || p - q2));
const wrong2 = str(sorted.slice().reverse());
const wrong3 = str([sorted[1], sorted[0], sorted[2], sorted[3]]);
const wrong4 = str([sorted[0], sorted[2], sorted[1], sorted[3]]);
const q = this._6A_q(id, t, sk, {
title: 'Ranger des décimaux dans l\'ordre croissant',
statement: `Ranger dans l'ordre **croissant** les nombres : $${vals.map(v => tx(v / 1000)).join(' \\; ; \\; ')}$.`,
hint1: 'Ordre croissant : du plus petit au plus grand.',
hint2: 'Écris tous les nombres avec trois chiffres après la virgule pour les comparer.',
solution: `Avec trois décimales, on compare facilement : ${correct}.`,
_v: { k: '6N2.ranger', a, ds }
});
return this._6mcq(q, correct, [wrong1, wrong2, wrong3, wrong4]);
}
if (sub === 'pas') {
let step, n;
do {
step = this.randChoice([0.1, 0.2, 0.25, 0.5, 2, 2.5, 5]);
n = this.randInt(2, 10);
} while (Math.abs(this._6r(step * n) - Math.round(step * n)) > 1e-9);
const A = this.randInt(0, 30);
const B = A + Math.round(step * n);
return this._6A_q(id, t, 'Représenter', {
title: 'Trouver le pas d\'une graduation',
statement: `Sur une demi-droite graduée, l'intervalle entre les graduations $${A}$ et $${B}$ est partagé en $${n}$ parts égales.\n**Quelle est la valeur d'une part ?**`,
type: 'exact', answer: this._6ans(step), placeholder: PH_DEC,
hint1: 'Calcule d\'abord l\'écart entre les deux graduations, puis partage-le équitablement.',
hint2: 'Valeur d\'une part = écart entre les graduations ÷ nombre de parts égales.',
solution: `$$(${B} - ${A}) \\div ${n} = ${B - A} \\div ${n} = ${tx(step)}$$`,
_v: { k: '6N2.pas', A, B, n }
});
}
const prec = this.randChoice([10, 100]);
let x = this.randInt(1600, 99999);
if (x % (prec * 5) === 0) x += 1;
const ans = Math.round(x / (prec * 10)) * prec;
return this._6A_q(id, t, 'Calculer', {
title: `Arrondir à la ${prec === 10 ? 'dizaine' : 'centaine'}`,
statement: `Donner l'arrondi à la ${prec === 10 ? 'dizaine' : 'centaine'} de $${tx(x / 10)}$.`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Encadre le nombre entre deux multiples de ${prec} consécutifs.`,
hint2: 'Choisis la borne la plus proche du nombre.',
solution: `$${tx(Math.floor(x / (prec * 10)) * prec)} < ${tx(x / 10)} < ${tx(Math.floor(x / (prec * 10)) * prec + prec)}$ ; le plus proche est **$${tx(ans)}$**.`,
_v: { k: '6N2.arrondi', x, scale: 10, prec: prec === 10 ? -1 : -2 }
});
}
const sub = this.randChoice(['chiffre_manquant', 'abscisse_fine', 'arrondi_possible', 'infinite']);
if (sub === 'chiffre_manquant') {
const a = this.randInt(1, 30), d = this.randInt(1, 8);
let t1 = this.randInt(0, 9), t2 = this.randInt(0, 9);
if (t1 === t2) t2 = (t2 + 3) % 10;
const mode = this.randChoice(['max', 'min']);
const ans = mode === 'max' ? (t1 < t2 ? d : d - 1) : (t1 > t2 ? d : d + 1);
const rel = mode === 'max' ? '<' : '>';
return this._6A_q(id, t, sk, {
title: 'Chiffre manquant',
statement: `Quel est le **plus ${mode === 'max' ? 'grand' : 'petit'}** chiffre que l'on peut écrire à la place de $\\square$ pour que :\n$$${a}{,}\\square ${t1} ${rel} ${a}{,}${d}${t2}$$`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 4',
hint1: 'Les parties entières sont égales : compare d\'abord les chiffres des dixièmes.',
hint2: 'Deux décimaux de même partie entière se comparent par les dixièmes ; si les dixièmes sont égaux, ce sont les centièmes qui départagent.',
solution: `**Étape 1 :** si le chiffre des dixièmes $\\square$ est ${mode === 'max' ? 'plus petit' : 'plus grand'} que $${d}$, l'inégalité est toujours vraie.\n**Étape 2 :** si $\\square = ${d}$, on compare les centièmes $${t1}$ et $${t2}$ : $${a}{,}${d}${t1}$ ${(t1 < t2) === (mode === 'max') ? 'convient' : 'ne convient pas'}.\n**Conclusion :** le ${mode === 'max' ? 'plus grand' : 'plus petit'} chiffre possible est **${ans}** ($${a}{,}${ans}${t1} ${rel} ${a}{,}${d}${t2}$).`,
_v: { k: '6N2.manquant', d, t1, t2, mode }
});
}
if (sub === 'abscisse_fine') {
const s100 = this.randInt(1, 999);
let k = this.randInt(1, 29);
if (k % 10 === 0) k += 1;
const s = s100 / 100;
const val = this._6r(s + k / 1000);
const fig = this._6numberLine({ start: s, step: 0.01, nTicks: 3, sub: 10, points: [{ label: 'C', value: val }], shown: [s, this._6r(s + 0.01)] });
return this._6A_q(id, t, 'Représenter', {
title: 'Lire une abscisse au millième',
statement: `Lire l'abscisse du point C.\n${fig}`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `L'écart entre les deux graduations repérées est $0{,}01$, partagé en 10 parts égales.`,
hint2: 'Chaque petite graduation vaut donc un millième : $0{,}001$.',
solution: `Chaque petite graduation vaut $0{,}001$. C est à ${k} graduation${k > 1 ? 's' : ''} de $${tx(s)}$ : $${tx(s)} + ${tx(k / 1000)} = ${tx(val)}$.`,
_v: { k: '6N2.abscisse', s, j: k, div: 1000 }
});
}
if (sub === 'arrondi_possible') {
const tt = this.randInt(11, 499);
const c = tt * 10 + this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
const correct = `$${tx(c / 100)}$`;
const q = this._6A_q(id, t, sk, {
title: 'Retrouver un nombre à partir de son arrondi',
statement: `L'arrondi au dixième d'un nombre est $${tx(tt / 10)}$.\n**Lequel de ces nombres peut-il être ?**`,
hint1: `Les nombres dont l'arrondi au dixième est $${tx(tt / 10)}$ sont plus proches de $${tx(tt / 10)}$ que des dixièmes voisins.`,
hint2: 'Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4, on garde le dixième ; de 5 à 9, on passe au dixième supérieur.',
solution: `Un nombre a pour arrondi au dixième $${tx(tt / 10)}$ lorsqu'il est compris entre $${tx((tt * 10 - 5) / 100)}$ et $${tx((tt * 10 + 5) / 100)}$. La borne du bas convient, mais pas celle du haut.\nParmi les propositions, seul ${correct} est dans cet intervalle.`,
_v: { k: '6N2.arrondipossible', tt, c }
});
return this._6mcq(q, correct, [`$${tx((tt * 10 - 6) / 100)}$`, `$${tx((tt * 10 + 5) / 100)}$`, `$${tx((tt * 10 + 12) / 100)}$`, `$${tx((tt * 10 - 13) / 100)}$`]);
}
const a10 = this.randInt(1, 999), A = tx(a10 / 10), B = tx((a10 + 1) / 10);
const cas = this.randChoice([0, 0, 1, 2, 3]), sup = a10 * 10 + (cas === 3 ? 11 : 10);
const v = [
{ quoi: 'nombres décimaux', rep: 'Une infinité', h1: 'Pense aux centièmes, puis aux millièmes, puis aux dix-millièmes…', h2: 'Peut-on trouver un nombre entre deux centièmes qui se suivent ?', sol: `On peut intercaler $${tx((a10 * 10 + 5) / 100)}$, puis $${tx((a10 * 100 + 51) / 1000)}$, et ainsi de suite sans fin : il y en a **une infinité**.` },
{ quoi: 'nombres avec **un seul chiffre après la virgule**', rep: 'Aucun', h1: 'Combien de chiffres après la virgule a-t-on le droit d\'écrire ?', h2: `Quel nombre à un seul chiffre après la virgule vient juste après $${A}$ ?`, sol: `En dixièmes, $${A}$ et $${B}$ se suivent. Il n'y a **aucun** autre nombre à un seul chiffre après la virgule entre les deux.\n\nAvec plus de chiffres, on en trouverait : par exemple $${tx((a10 * 10 + 5) / 100)}$.` },
{ quoi: 'nombres avec **au plus deux chiffres après la virgule**', rep: '9', h1: 'Écris les deux bornes avec deux chiffres après la virgule.', h2: `Pars de $${A}$ et avance d'un centième à la fois. Fais la liste, sans compter les bornes.`, sol: `Les nombres possibles vont de $${tx((a10 * 10 + 1) / 100)}$ à $${tx((a10 * 10 + 9) / 100)}$, de centième en centième : il y en a **9**.` },
{ quoi: 'nombres avec **au plus deux chiffres après la virgule**', rep: '10', h1: 'Écris les deux bornes avec deux chiffres après la virgule.', h2: `Pars de $${A}$ et avance d'un centième à la fois. Fais la liste, sans compter les bornes.`, sol: `Les nombres possibles vont de $${tx((a10 * 10 + 1) / 100)}$ à $${this._6A_fix2(a10 * 10 + 10)}$, de centième en centième : il y en a **10**.` }
][cas];
const q = this._6A_q(id, t, sk, {
title: 'Combien de décimaux entre deux nombres ?',
statement: `Combien de ${v.quoi} sont strictement compris entre $${A}$ et $${tx(sup / 100)}$ ?`,
hint1: v.h1,
hint2: v.h2,
solution: v.sol,
_v: { k: '6N2.infini', a: a10 * 10, b: sup, pas: [0, 10, 1, 1][cas] }
});
return this._6mcq(q, v.rep, ['9', '10', 'Aucun', 'Une infinité'].filter((o) => o !== v.rep));
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6qB(ch, t, o) {
const q = Object.assign({ chapterId: ch, tier: t, skill: 'Calculer' }, o);
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
},
generate6N6(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (o) => this._6qB('6N6', t, o);
if (t === 1) {
const sub = this.randChoice(['quotient', 'decimal', 'part', 'vocab', 'compare_one']);
if (sub === 'quotient') {
let a, b;
do { b = this.randInt(2, 12); a = this.randInt(1, 30); } while (a % b === 0 || this.gcd(a, b) !== 1);
return mk({
title: 'La fraction comme quotient',
statement: `Quel nombre faut-il multiplier par $${b}$ pour obtenir $${a}$ ?\n$$${b} \\times \\square = ${a}$$\nDonner la réponse sous la forme d'**une seule** fraction.`,
type: 'exact', answer: this._6fracAns(a, b), placeholder: 'Ex : 3/4',
hint1: `Par définition, le quotient de $${a}$ par $${b}$ est le nombre qui, multiplié par $${b}$, donne $${a}$.`,
hint2: 'Un quotient peut s\'écrire avec une barre de fraction : en haut le nombre que l\'on divise, en bas celui par lequel on divise.',
solution: `Le nombre cherché est le quotient de $${a}$ par $${b}$ :\n$$${b} \\times ${F(a, b)} = ${a}$$\nLa réponse est $${F(a, b)}$.`,
_v: { k: '6N6.quotient', a, b }
});
}
if (sub === 'decimal') {
const b = this.randChoice([2, 4, 5, 10, 20, 25, 100]);
let a;
do { a = this.randInt(1, 3 * b); } while (a % b === 0);
const val = this._6r(a / b);
return mk({
title: 'Écriture décimale d\'une fraction',
statement: `Donner l'écriture décimale de la fraction :\n$$${F(a, b)}$$`,
type: 'exact', answer: this._6ans(val), placeholder: 'Ex : 0,75',
hint1: `$${F(a, b)}$ est le quotient de $${a}$ par $${b}$ : effectue la division $${a} \\div ${b}$.`,
hint2: b === 10 || b === 100 ? 'Une fraction décimale se lit directement : dixièmes ou centièmes.' : `Tu peux aussi chercher une fraction égale de dénominateur $10$ ou $100$.`,
solution: `$$${F(a, b)} = ${a} \\div ${b} = ${this._6tex(val)}$$`,
_v: { k: '6N6.decimal', a, b }
});
}
if (sub === 'part') {
const objs = [['une pizza', 'parts égales', 'de la pizza'], ['une tablette de chocolat', 'carrés égaux', 'de la tablette'], ['une tarte', 'parts égales', 'de la tarte'], ['un ruban', 'morceaux égaux', 'du ruban'], ['un jardin', 'parcelles égales', 'du jardin']];
const [obj, unit, de] = this.randChoice(objs);
const name = this.randChoice(['Léa', 'Malo', 'Inès', 'Noé', 'Jade', 'Yanis', 'Lina', 'Hugo']);
let a, b;
do { b = this.randInt(3, 12); a = this.randInt(1, b - 1); } while (2 * a === b);
const q = mk({
title: 'Fraction d\'un partage',
statement: `On partage ${obj} en $${b}$ ${unit}. ${name} en prend $${a}$.\n**Quelle fraction ${de} cela représente-t-il ?**`,
hint1: 'Le dénominateur indique en combien de parts égales on partage ; le numérateur, combien on en prend.',
hint2: `Il y a $${b}$ parts au total et on en prend $${a}$.`,
solution: `On partage l'unité en $${b}$ parts égales et on en prend $${a}$ : c'est $${F(a, b)}$.`,
skill: 'Représenter',
_v: { k: '6N6.part', a, b }
});
return this._6mcq(q, `$${F(a, b)}$`, [`$${F(b, a)}$`, `$${F(a, b - a)}$`, `$${F(b - a, b)}$`]);
}
if (sub === 'vocab') {
let a, b;
do { a = this.randInt(1, 40); b = this.randInt(2, 40); } while (a === b);
const askNum = Math.random() < 0.5;
return mk({
title: 'Vocabulaire : numérateur et dénominateur',
statement: `On considère la fraction $${F(a, b)}$.\n**Quel est son ${askNum ? 'numérateur' : 'dénominateur'} ?**`,
type: 'exact', answer: String(askNum ? a : b),
hint1: 'Le numérateur est écrit au-dessus du trait de fraction, le dénominateur en dessous.',
hint2: 'Le dénominateur « dénomme » le nombre de parts égales.',
solution: `Dans $${F(a, b)}$, le numérateur est $${a}$ et le dénominateur est $${b}$.`,
skill: 'Connaître',
_v: { k: '6N6.vocab', a, b, askNum }
});
}
let a, b;
do { b = this.randInt(2, 15); a = this.randInt(1, 2 * b + 3); } while (false);
const q = mk({
title: 'Comparer une fraction à 1',
statement: `Compléter avec le bon symbole :\n$$${F(a, b)} \\; \\dots \\; 1$$`,
hint1: 'Une fraction est inférieure à 1 quand son numérateur est plus petit que son dénominateur.',
hint2: `Compare $${a}$ et $${b}$.`,
solution: a < b ? `$${a} < ${b}$ donc $${F(a, b)} < 1$.` : (a > b ? `$${a} > ${b}$ donc $${F(a, b)} > 1$.` : `Numérateur et dénominateur sont égaux : $${F(a, b)} = 1$.`),
skill: 'Comparer',
_v: { k: '6N6.cmp1', a, b }
});
const c = a < b ? '$<$' : (a > b ? '$>$' : '$=$');
return this._6mcq(q, c, ['$<$', '$>$', '$=$']);
}
if (t === 2) {
const sub = this.randChoice(['numberline', 'equal', 'simplify', 'nature']);
if (sub === 'numberline') {
const d = this.randChoice([2, 3, 4, 5, 6, 8]);
let n;
do { n = this.randInt(1, 3 * d - 1); } while (this.gcd(n, d) !== 1);
const L = this.randChoice(['A', 'B', 'C', 'M', 'K', 'P']);
const fig = this._6numberLine({ start: 0, step: 1, nTicks: 3, sub: d, points: [{ label: L, value: n / d }], shown: [0, 1, 2, 3] });
return mk({
title: 'Repérer une fraction sur une demi-droite graduée',
statement: `Sur la demi-droite graduée ci-dessous, chaque unité est partagée en $${d}$ parts égales.\n${fig.replace('<svg ', `<svg role="img" aria-label="Demi-droite graduée avec les nombres 0, 1, 2 et 3. Chaque unité est partagée en ${d} parts égales. Le point ${L} est sur la ${n > 1 ? `${n}e` : '1re'} graduation après 0." `)}**Quelle est l'abscisse du point ${L} ?** Donner la réponse sous la forme d'**une seule** fraction.`,
type: 'exact', answer: this._6fracAns(n, d), placeholder: 'Ex : 5/3',
hint1: `Chaque unité est partagée en $${d}$ parts égales : repère ce que vaut une petite graduation.`,
hint2: `Compte le nombre de graduations entre $0$ et le point ${L}.`,
solution: `Le point ${L} est à $${n}$ graduation${n > 1 ? 's' : ''} de l'origine, chacune valant $${F(1, d)}$ : son abscisse est $${F(n, d)}$.`,
skill: 'Représenter',
_v: { k: '6N6.line', n, d }
});
}
if (sub === 'equal') {
let a, b;
do { b = this.randInt(2, 9); a = this.randInt(1, 12); } while (this.gcd(a, b) !== 1);
const k = this.randInt(2, 9);
const askNum = Math.random() < 0.6;
return mk({
title: 'Fractions égales',
statement: askNum
? `Compléter l'égalité :\n$$${F(a, b)} = ${F('\\square', b * k)}$$`
: `Compléter l'égalité :\n$$${F(a, b)} = ${F(a * k, '\\square')}$$`,
type: 'exact', answer: String(askNum ? a * k : b * k),
hint1: 'On ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.',
hint2: askNum ? `Par combien a-t-on multiplié $${b}$ pour obtenir $${b * k}$ ?` : `Par combien a-t-on multiplié $${a}$ pour obtenir $${a * k}$ ?`,
solution: `$$${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, b * k)}$$`,
_v: { k: '6N6.equal', a, b, kk: k, askNum }
});
}
if (sub === 'simplify') {
let a, b;
do { b = this.randInt(2, 10); a = this.randInt(1, 15); } while (this.gcd(a, b) !== 1);
const k = this.randInt(2, 9);
return mk({
title: 'Simplifier une fraction',
statement: `Simplifier au maximum la fraction suivante :\n$$${F(a * k, b * k)}$$`,
type: 'exact', answer: this._6fracAns(a, b), placeholder: 'Ex : 2/3',
hint1: `Cherche un diviseur commun à $${a * k}$ et $${b * k}$ (pense aux tables de multiplication).`,
hint2: `$${a * k}$ et $${b * k}$ sont tous les deux dans la table de $${k}$.`,
solution: `$$${F(a * k, b * k)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${b === 1 ? a : F(a, b)}$$`,
_v: { k: '6N6.simplify', a: a * k, b: b * k }
});
}
const kind = this.randChoice(['ent', 'dec', 'non']);
let a, b;
if (kind === 'ent') { b = this.randInt(2, 12); a = b * this.randInt(1, 9); }
else if (kind === 'dec') { b = this.randChoice([2, 4, 5, 8, 10, 20, 25]); do { a = this.randInt(1, 50); } while (a % b === 0); }
else {
const notDec = (n, d) => { let m = this.simplifyFraction(n, d)[1]; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5; return m !== 1; };
b = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
do { a = this.randInt(1, 50); } while (!notDec(a, b));
}
const [, rd] = this.simplifyFraction(a, b);
let m = rd; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5;
const correct = rd === 1 ? 'Un nombre entier' : (m === 1 ? 'Un nombre décimal non entier' : 'Un nombre non décimal');
const q = mk({
title: 'Nature du nombre représenté par une fraction',
statement: `Le nombre $${F(a, b)}$ est :`,
hint1: `Effectue la division $${a} \\div ${b}$ : tombe-t-elle juste ? S'arrête-t-elle après la virgule ?`,
hint2: 'Si la division ne s\'arrête jamais (des chiffres se répètent sans fin), le nombre n\'est pas décimal.',
solution: rd === 1 ? `$${a} \\div ${b} = ${a / b}$ : c'est un nombre entier.`
: (m === 1 ? `$${a} \\div ${b} = ${this._6tex(a / b)}$ : la division s'arrête, c'est un nombre décimal non entier.`
: `La division $${a} \\div ${b}$ ne s'arrête jamais (des chiffres se répètent) : $${F(a, b)}$ n'est pas un nombre décimal.`),
skill: 'Raisonner',
_v: { k: '6N6.nature', a, b }
});
return this._6mcq(q, correct, ['Un nombre entier', 'Un nombre décimal non entier', 'Un nombre non décimal']);
}
if (t === 3) {
const sub = this.randChoice(['compare', 'mixed', 'frame']);
if (sub === 'compare') {
const b = this.randInt(2, 9), k = this.randInt(2, 5);
const a = this.randInt(1, 2 * b);
let c;
do { c = this.randInt(1, 2 * b * k); } while (Math.random() < 0.7 && c === a * k);
const left = Math.random() < 0.5;
const [n1, d1, n2, d2] = left ? [a, b, c, b * k] : [c, b * k, a, b];
const cmp = n1 * d2 - n2 * d1;
const q = mk({
title: 'Comparer deux fractions',
statement: `Compléter avec le bon symbole :\n$$${F(n1, d1)} \\; \\dots \\; ${F(n2, d2)}$$`,
hint1: `Écris les deux fractions avec le même dénominateur $${b * k}$.`,
hint2: 'Rappel : deux fractions de même dénominateur sont rangées dans le même ordre que leurs numérateurs.',
solution: `$${F(a, b)} = ${F(a * k, b * k)}$. On compare $${a * k}$ et $${c}$ : donc $${F(n1, d1)} ${cmp < 0 ? '<' : (cmp > 0 ? '>' : '=')} ${F(n2, d2)}$.`,
skill: 'Comparer',
_v: { k: '6N6.cmp', n1, d1, n2, d2 }
});
return this._6mcq(q, cmp < 0 ? '$<$' : (cmp > 0 ? '$>$' : '$=$'), ['$<$', '$>$', '$=$']);
}
if (sub === 'mixed') {
let n, d;
do { d = this.randInt(2, 9); n = this.randInt(d + 1, 9 * d); } while (n % d === 0);
const e = Math.floor(n / d), r = n % d;
const q = mk({
title: 'Écrire une fraction sous forme de nombre mixte',
statement: `Parmi les écritures suivantes, laquelle est égale à $${F(n, d)}$ ?`,
hint1: `Combien de fois $${d}$ est-il contenu dans $${n}$ ? C'est la partie entière.`,
hint2: `Rappel : si $${n} = ${d} \\times e + r$ avec $r < ${d}$, alors $${F(n, d)} = e + ${F('r', d)}$.`,
solution: `Étape 1 : division euclidienne de $${n}$ par $${d}$ : $${n} = ${d} \\times ${e} + ${r}$ avec $${r} < ${d}$.\nÉtape 2 : donc $${F(n, d)} = ${F(d * e, d)} + ${F(r, d)} = ${e} + ${F(r, d)}$.\nLa bonne écriture est $${e} + ${F(r, d)}$.`,
skill: 'Représenter',
_v: { k: '6N6.mixed', n, d }
});
return this._6mcq(q, `$${e} + ${F(r, d)}$`, [`$${e + 1} + ${F(r, d)}$`, `$${e} + ${F(d - r, d)}$`, `$${r} + ${F(e, d)}$`, `$${e - 1} + ${F(r, d)}$`]);
}
let n, d;
do { d = this.randInt(2, 12); n = this.randInt(d + 1, 12 * d); } while (n % d === 0);
return mk({
title: 'Encadrer une fraction entre deux entiers',
statement: `On encadre $${F(n, d)}$ entre deux nombres entiers consécutifs.\n**Quel est le plus petit de ces deux entiers ?**`,
type: 'exact', answer: String(Math.floor(n / d)),
hint1: `Cherche le plus grand multiple de $${d}$ inférieur à $${n}$.`,
hint2: 'Rappel : un entier s\'écrit comme une fraction de même dénominateur ; deux fractions de même dénominateur se rangent comme leurs numérateurs.',
solution: `Étape 1 : $${d} \\times ${Math.floor(n / d)} = ${d * Math.floor(n / d)}$ et $${d} \\times ${Math.floor(n / d) + 1} = ${d * (Math.floor(n / d) + 1)}$, donc $${d * Math.floor(n / d)} < ${n} < ${d * (Math.floor(n / d) + 1)}$.\nÉtape 2 : $${F(d * Math.floor(n / d), d)} < ${F(n, d)} < ${F(d * (Math.floor(n / d) + 1), d)}$, c'est-à-dire $${Math.floor(n / d)} < ${F(n, d)} < ${Math.floor(n / d) + 1}$.\nLe plus petit des deux entiers est $${Math.floor(n / d)}$.`,
skill: 'Comparer',
_v: { k: '6N6.frame', n, d }
});
}
const sub = this.randChoice(['order', 'between', 'from_mixed', 'percent']);
if (sub === 'order') {
const b = this.randInt(2, 5);
const dens = [b, 2 * b, 4 * b, this.randChoice([b, 2 * b, 4 * b])];
const list = [];
const vals = new Set();
for (const d of dens) {
let n, tries = 0;
do { n = this.randInt(1, 2 * d); tries++; } while ((vals.has(n * 4 * b / d) || this.gcd(n, d) !== 1) && tries < 50);
if (vals.has(n * 4 * b / d)) continue;
vals.add(n * 4 * b / d);
list.push([n, d]);
}
const askMax = Math.random() < 0.5;
const best = list.reduce((acc, f) => ((askMax ? f[0] / f[1] > acc[0] / acc[1] : f[0] / f[1] < acc[0] / acc[1]) ? f : acc));
const q = mk({
title: `Défi : la plus ${askMax ? 'grande' : 'petite'} fraction`,
statement: `Quelle est la plus ${askMax ? 'grande' : 'petite'} des fractions suivantes ?\n$$${list.map(f => F(f[0], f[1])).join(' \\; ; \\; ')}$$`,
hint1: `Écris toutes les fractions avec le dénominateur commun $${4 * b}$.`,
hint2: 'Avec le même dénominateur, la plus grande fraction est celle qui a le plus grand numérateur.',
solution: `Avec le dénominateur $${4 * b}$ : $${list.map(f => (f[1] === 4 * b ? F(f[0], f[1]) : `${F(f[0], f[1])} = ${F(f[0] * 4 * b / f[1], 4 * b)}`)).join(' \\; ; \\; ')}$.\nLa plus ${askMax ? 'grande' : 'petite'} est $${F(best[0], best[1])}$.`,
skill: 'Comparer',
_v: { k: '6N6.order', list, askMax }
});
return this._6mcq(q, `$${F(best[0], best[1])}$`, list.filter(f => f !== best).map(f => `$${F(f[0], f[1])}$`));
}
if (sub === 'between') {
const b = this.randInt(2, 12), a = this.randInt(1, 3 * b);
return mk({
title: 'Défi : intercaler une fraction',
statement: `Quel nombre entier faut-il écrire à la place de $\\square$ pour que :\n$$${F(a, b)} < ${F('\\square', 2 * b)} < ${F(a + 1, b)}$$`,
type: 'exact', answer: String(2 * a + 1),
hint1: `Écris les deux fractions encadrantes avec le dénominateur $${2 * b}$.`,
hint2: 'Rappel : on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre ; à dénominateur égal, on compare les numérateurs.',
solution: `Étape 1 : $${F(a, b)} = ${F(2 * a, 2 * b)}$ et $${F(a + 1, b)} = ${F(2 * a + 2, 2 * b)}$ (on multiplie par $2$).\nÉtape 2 : on veut $${F(2 * a, 2 * b)} < ${F('\\square', 2 * b)} < ${F(2 * a + 2, 2 * b)}$ : le nombre écrit à la place de $\\square$ doit être compris entre $${2 * a}$ et $${2 * a + 2}$.\nLe seul entier qui convient est $${2 * a + 1}$.`,
skill: 'Raisonner',
_v: { k: '6N6.between', a, b }
});
}
if (sub === 'from_mixed') {
let d, r;
do { d = this.randInt(2, 12); r = this.randInt(1, d - 1); } while (this.gcd(r, d) !== 1);
const e = this.randInt(1, 9);
return mk({
title: 'Défi : du nombre mixte à la fraction',
statement: `Écrire le nombre suivant sous la forme d'une seule fraction simplifiée au maximum :\n$$${e} + ${F(r, d)}$$`,
type: 'exact', answer: this._6fracAns(e * d + r, d), placeholder: 'Ex : 17/5',
hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
hint2: 'Rappel : un entier s\'écrit comme une fraction de dénominateur choisi : le numérateur est l\'entier multiplié par ce dénominateur.',
solution: `Étape 1 : $${e} = ${F(`${e} \\times ${d}`, d)} = ${F(e * d, d)}$.\nÉtape 2 : $${F(e * d, d)} + ${F(r, d)} = ${F(`${e * d} + ${r}`, d)} = ${F(e * d + r, d)}$.\nDonc $${e} + ${F(r, d)} = ${F(e * d + r, d)}$ (on ne peut plus la simplifier).`,
_v: { k: '6N6.frommixed', e, r, d }
});
}
const b = this.randChoice([2, 4, 5, 10, 20, 25, 50]);
const a = this.randInt(1, b - 1);
return mk({
title: 'Défi : fraction et pourcentage',
statement: `Écrire la fraction $${F(a, b)}$ sous la forme d'un pourcentage.\n**Compléter : $${F(a, b)} = \\square \\, \\%$** (donner le nombre seul).`,
type: 'exact', answer: this._6ans(a * 100 / b),
hint1: 'Un pourcentage est une fraction de dénominateur $100$.',
hint2: 'Rappel : on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre : choisis celui qui transforme le dénominateur en 100.',
solution: `$$${F(a, b)} = ${F(`${a} \\times ${100 / b}`, `${b} \\times ${100 / b}`)} = ${F(a * 100 / b, 100)} = ${a * 100 / b} \\, \\%$$`,
_v: { k: '6N6.percent', a, b }
});
},
generate6N7(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (o) => this._6qB('6N7', t, Object.assign({ placeholder: 'Ex : 7/6' }, o));
const irr = 'Donner le résultat sous forme de fraction simplifiée au maximum (ou d\'un nombre entier).';
const res = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? `${a}` : F(a, b); };
const simpStep = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return (a === n) ? '' : ` = ${b === 1 ? a : F(a, b)}`; };
if (t === 1) {
const sub = this.randChoice(['add_same', 'sub_same', 'of_qty', 'mult_int']);
if (sub === 'add_same' || sub === 'sub_same') {
const d = this.randInt(3, 15);
let a = this.randInt(1, d + 5), b = this.randInt(1, d + 5);
if (sub === 'sub_same') { if (a < b) [a, b] = [b, a]; if (a === b) a++; }
const n = sub === 'add_same' ? a + b : a - b;
const op = sub === 'add_same' ? '+' : '-';
return mk({
title: sub === 'add_same' ? 'Additionner des fractions de même dénominateur' : 'Soustraire des fractions de même dénominateur',
statement: `Calculer :\n$$${F(a, d)} ${op} ${F(b, d)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, d),
hint1: 'Quand les dénominateurs sont égaux, on garde le dénominateur et on calcule avec les numérateurs.',
hint2: `Rappel : $\\frac{a}{d} ${op} \\frac{b}{d} = \\frac{a ${op} b}{d}$ ; pense ensuite à simplifier la fraction obtenue.`,
solution: `$$${F(a, d)} ${op} ${F(b, d)} = ${F(`${a} ${op} ${b}`, d)} = ${F(n, d)}${simpStep(n, d)}$$`,
_v: { k: '6N7.addsame', a, b, d, op }
});
}
if (sub === 'of_qty') {
let a, b;
do { b = this.randInt(2, 10); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const N = b * this.randInt(2, 15);
return mk({
title: 'Prendre une fraction d\'une quantité',
statement: `Calculer $${F(a, b)}$ de $${N}$.`,
type: 'exact', answer: String(N / b * a), placeholder: 'Ex : 12',
hint1: `Prendre $${F(a, b)}$ de $${N}$, c'est calculer $${F(a, b)} \\times ${N}$ : on peut diviser $${N}$ par $${b}$ puis multiplier par $${a}$.`,
hint2: 'Rappel : prendre une fraction $\\frac{a}{b}$ d\'une quantité, c\'est partager cette quantité en $b$ parts égales, puis prendre $a$ de ces parts.',
solution: `$$${F(a, b)} \\times ${N} = (${N} \\div ${b}) \\times ${a} = ${N / b} \\times ${a} = ${N / b * a}$$`,
_v: { k: '6N7.ofqty', a, b, N }
});
}
const d = this.randInt(2, 12), a = this.randInt(1, d + 3), k = this.randInt(2, 9);
return mk({
title: 'Multiplier une fraction par un entier',
statement: `Calculer :\n$$${k} \\times ${F(a, d)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(k * a, d),
hint1: 'Pour multiplier une fraction par un entier, on multiplie le numérateur par cet entier et on garde le dénominateur.',
hint2: 'Rappel : $k \\times \\frac{a}{d} = \\frac{k \\times a}{d}$ ; on simplifie ensuite si possible.',
solution: `$$${k} \\times ${F(a, d)} = ${F(`${k} \\times ${a}`, d)} = ${F(k * a, d)}${simpStep(k * a, d)}$$`,
_v: { k: '6N7.multint', kk: k, a, d }
});
}
if (t === 2) {
const sub = this.randChoice(['add_mult', 'sub_mult', 'ctx_qty', 'int_plus']);
if (sub === 'add_mult' || sub === 'sub_mult') {
const b = this.randInt(2, 8), k = this.randInt(2, 5);
const a = this.randInt(1, 2 * b);
let c = this.randInt(1, 2 * b * k);
if (sub === 'sub_mult' && c >= a * k) c = this.randInt(1, a * k - 1 || 1);
if (sub === 'sub_mult' && c >= a * k) return this.generate6N7(2, mastery);
const op = sub === 'add_mult' ? '+' : '-';
const n = sub === 'add_mult' ? a * k + c : a * k - c;
return mk({
title: 'Fractions de dénominateurs multiples',
statement: `Calculer :\n$$${F(a, b)} ${op} ${F(c, b * k)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, b * k),
hint1: `$${b * k}$ est un multiple de $${b}$ : écris $${F(a, b)}$ avec le dénominateur $${b * k}$.`,
hint2: 'Rappel : on ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.',
solution: `Étape 1 : on écrit $${F(a, b)}$ avec le dénominateur $${b * k}$ : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, b * k)}$.\nÉtape 2 : $${F(a * k, b * k)} ${op} ${F(c, b * k)} = ${F(`${a * k} ${op} ${c}`, b * k)} = ${F(n, b * k)}${simpStep(n, b * k)}$.\nLe résultat est $${res(n, b * k)}$.`,
_v: { k: '6N7.addmult', a, b, c, kk: k, op }
});
}
if (sub === 'ctx_qty') {
let a, b;
do { b = this.randChoice([2, 3, 4, 5, 6, 8, 10]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const ctxs = [
['Une école compte', 'élèves', 'sont demi-pensionnaires', 'Combien d\'élèves sont demi-pensionnaires ?'],
['Une bibliothèque possède', 'livres', 'sont des romans', 'Combien de romans possède-t-elle ?'],
['Un club de sport a', 'adhérents', 'pratiquent le football', 'Combien d\'adhérents pratiquent le football ?'],
['Un verger contient', 'arbres', 'sont des pommiers', 'Combien y a-t-il de pommiers ?']
];
const [intro, unit, what, ask] = this.randChoice(ctxs);
const N = b * this.randInt(Math.ceil(60 / b), Math.ceil(60 / b) + 40);
return mk({
title: 'Problème : fraction d\'une quantité',
statement: `${intro} $${N}$ ${unit}. Les $${F(a, b)}$ d'entre eux ${what}.\n**${ask}**`,
type: 'exact', answer: String(N / b * a), placeholder: 'Ex : 120',
hint1: `Il faut calculer $${F(a, b)}$ de $${N}$.`,
hint2: 'Rappel : prendre $\\frac{a}{b}$ d\'une quantité, c\'est la diviser par $b$ (une part) puis multiplier le résultat par $a$.',
solution: `Étape 1 : une part : $${N} \\div ${b} = ${N / b}$.\nÉtape 2 : $${a}$ part${a > 1 ? 's' : ''} : $${N / b} \\times ${a} = ${N / b * a}$.\nLa réponse est $${N / b * a}$ ${unit}.`,
skill: 'Résoudre',
_v: { k: '6N7.ofqty', a, b, N }
});
}
let a, b;
do { b = this.randInt(2, 12); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const n = this.randInt(1, 9);
const left = Math.random() < 0.5;
return mk({
title: 'Somme d\'un entier et d\'une fraction',
statement: `Calculer :\n$$${left ? `${n} + ${F(a, b)}` : `${F(a, b)} + ${n}`}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n * b + a, b),
hint1: `Écris l'entier $${n}$ sous forme de fraction de dénominateur $${b}$.`,
hint2: 'Rappel : un entier $n$ s\'écrit $\\frac{n \\times b}{b}$ ; on additionne ensuite les numérateurs en gardant le dénominateur.',
solution: `$$${left ? `${n} + ${F(a, b)}` : `${F(a, b)} + ${n}`} = ${left ? `${F(n * b, b)} + ${F(a, b)}` : `${F(a, b)} + ${F(n * b, b)}`} = ${F(n * b + a, b)}$$`,
_v: { k: '6N7.intplus', n, a, b }
});
}
if (t === 3) {
const sub = this.randChoice(['three', 'remaining', 'missing', 'reverse']);
if (sub === 'three') {
const b = this.randInt(2, 5), k = this.randInt(2, 4), D = b * k;
const a = this.randInt(1, 2 * b), c = this.randInt(1, D);
const e = this.randInt(1, a * k + c - 1);
const n = a * k + c - e;
return mk({
title: 'Enchaîner additions et soustractions de fractions',
statement: `Calculer :\n$$${F(a, b)} + ${F(c, D)} - ${F(e, D)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, D),
hint1: `Mets toutes les fractions au dénominateur $${D}$.`,
hint2: 'Rappel : on ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre ; on calcule ensuite de gauche à droite.',
solution: `Étape 1 : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, D)}$.\nÉtape 2 : $${F(a * k, D)} + ${F(c, D)} - ${F(e, D)} = ${F(`${a * k} + ${c} - ${e}`, D)} = ${F(n, D)}${simpStep(n, D)}$.\nLe résultat est $${res(n, D)}$.`,
_v: { k: '6N7.three', a, b, c, e, D }
});
}
if (sub === 'remaining') {
const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3, 4]), D = b * k;
const a = this.randInt(1, b - 1);
const c = this.randInt(1, D - a * k - 1 > 0 ? D - a * k - 1 : 1);
if (a * k + c >= D) return this.generate6N7(3, mastery);
const name = this.randChoice(['Camille', 'Sacha', 'Nora', 'Timéo', 'Rose', 'Adam']);
const items = this.randChoice([['son argent de poche', 'un livre', 'une place de cinéma'], ['son temps libre', 'la lecture', 'la musique'], ['sa journée de randonnée', 'la montée', 'la descente']]);
const n = D - a * k - c;
return mk({
title: 'Problème : fraction restante',
statement: `${name} consacre $${F(a, b)}$ de ${items[0]} à ${items[1]} et $${F(c, D)}$ à ${items[2]}.\n**Quelle fraction de ${items[0]} reste-t-il ?** ${irr}`,
type: 'exact', answer: this._6fracAns(n, D),
hint1: `Le tout correspond à $1 = ${F(D, D)}$.`,
hint2: 'Rappel : pour additionner des fractions, on les écrit avec le même dénominateur ; la fraction restante est l\'écart entre 1 et la fraction utilisée.',
solution: `Fraction utilisée : $${F(a * k, D)} + ${F(c, D)} = ${F(a * k + c, D)}$.\nFraction restante : $${F(D, D)} - ${F(a * k + c, D)} = ${F(n, D)}${simpStep(n, D)}$.`,
skill: 'Résoudre',
_v: { k: '6N7.remaining', a, b, c, D }
});
}
if (sub === 'missing') {
const b = this.randInt(2, 6), k = this.randInt(2, 4), D = b * k;
const a = this.randInt(1, 2 * b), x = this.randInt(1, 2 * D);
return mk({
title: 'Égalité à compléter',
statement: `Compléter :\n$$${F(a, b)} + ${F('\\square', D)} = ${F(a * k + x, D)}$$`,
type: 'exact', answer: String(x), placeholder: 'Ex : 5',
hint1: `Écris $${F(a, b)}$ avec le dénominateur $${D}$.`,
hint2: 'Rappel : pour additionner deux fractions de même dénominateur, on additionne les numérateurs : le numérateur manquant est donc une différence.',
solution: `$${F(a, b)} = ${F(a * k, D)}$ et $${a * k + x} - ${a * k} = ${x}$, donc le nombre manquant est $${x}$.`,
skill: 'Raisonner',
_v: { k: '6N7.missing', a, b, D, total: a * k + x }
});
}
let a, b;
do { b = this.randInt(2, 9); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const u = this.randInt(2, 25);
return mk({
title: 'Retrouver le tout à partir d\'une fraction',
statement: `${a > 1 ? 'Les ' : ''}$${F(a, b)}$ d'un nombre ${a > 1 ? 'valent' : 'vaut'} $${a * u}$.\n**Quel est ce nombre ?**`,
type: 'exact', answer: String(b * u), placeholder: 'Ex : 40',
hint1: a > 1 ? `$${a}$ parts sur $${b}$ valent $${a * u}$ : combien vaut une part ?` : `Une part sur $${b}$ vaut $${a * u}$ : combien de parts faut-il pour obtenir le nombre entier ?`,
hint2: `Rappel : $${F(a, b)}$ d'un nombre, ${a > 1 ? 'ce sont' : 'c\'est'} $${a}$ part${a > 1 ? 's' : ''} parmi $${b}$ parts égales ; le nombre entier correspond aux $${b}$ parts.`,
solution: `Étape 1 : ${a > 1 ? `$${a}$ parts valent $${a * u}$, donc une part vaut $${a * u} \\div ${a} = ${u}$` : `une part vaut $${u}$`}.\nÉtape 2 : le nombre compte $${b}$ parts : $${b} \\times ${u} = ${b * u}$.\nVérification : $${F(a, b)} \\times ${b * u} = ${a * u}$. Le nombre cherché est $${b * u}$.`,
skill: 'Résoudre',
_v: { k: '6N7.reverse', a, b, val: a * u }
});
}
const sub = this.randChoice(['money', 'mult_add', 'to_one', 'chain']);
if (sub === 'money') {
const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3, 4]), D = b * k;
const a = this.randInt(1, b - 1);
const c = this.randInt(1, Math.max(1, D - a * k - 1));
if (a * k + c >= D || this.gcd(a, b) !== 1 || this.gcd(c, D) !== 1 || a * k + 2 * c === D || 2 * (a * k + c) === D) return this.generate6N7(4, mastery);
const N = D * this.randInt(10, 40);
const rest = N - N / b * a - N / D * c;
const name = this.randChoice(['Une association', 'Une famille', 'Une équipe', 'Une classe']);
return mk({
title: 'Défi : budget et fractions',
statement: `${name} dispose de $${N}$ €. Elle dépense les $${F(a, b)}$ de cette somme pour un voyage et les $${F(c, D)}$ pour du matériel.\n**Combien d'euros lui reste-t-il ?**`,
type: 'exact', answer: String(rest), placeholder: 'Ex : 150',
hint1: `Calcule chaque dépense : $${F(a, b)}$ de $${N}$, puis $${F(c, D)}$ de $${N}$.`,
hint2: 'Rappel : prendre $\\frac{a}{b}$ d\'une somme, c\'est la diviser par $b$ puis multiplier par $a$ ; ce qui reste est la somme de départ moins les dépenses.',
solution: `Voyage : $${F(a, b)} \\times ${N} = ${N / b * a}$ €. Matériel : $${F(c, D)} \\times ${N} = ${N / D * c}$ €.\nReste : $${N} - ${N / b * a} - ${N / D * c} = ${rest}$ €.`,
skill: 'Résoudre',
_v: { k: '6N7.money', a, b, c, D, N }
});
}
if (sub === 'mult_add') {
const d = this.randInt(2, 12), a = this.randInt(1, d), k = this.randInt(2, 6), c = this.randInt(1, 2 * d);
return mk({
title: 'Défi : priorités avec des fractions',
statement: `**Pour aller plus loin** (les priorités sont étudiées en 5e).\n\nCalculer :\n$$${k} \\times ${F(a, d)} + ${F(c, d)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(k * a + c, d),
hint1: 'La multiplication est prioritaire sur l\'addition.',
hint2: 'Rappel : pour multiplier une fraction par un entier, on multiplie le numérateur par cet entier et on garde le dénominateur.',
solution: `$$${k} \\times ${F(a, d)} + ${F(c, d)} = ${F(k * a, d)} + ${F(c, d)} = ${F(k * a + c, d)}${simpStep(k * a + c, d)}$$`,
_v: { k: '6N7.multadd', kk: k, a, c, d }
});
}
if (sub === 'to_one') {
const b = this.randInt(2, 5), k = this.randInt(2, 4), D = b * k;
const a = this.randInt(1, b - 1);
const c = this.randInt(1, Math.max(1, D - a * k - 1));
if (a * k + c >= D) return this.generate6N7(4, mastery);
const n = D - a * k - c;
return mk({
title: 'Défi : compléter jusqu\'à 1',
statement: `Quelle fraction faut-il ajouter à $${F(a, b)} + ${F(c, D)}$ pour obtenir $1$ ?\n${irr}`,
type: 'exact', answer: this._6fracAns(n, D),
hint1: `$1 = ${F(D, D)}$.`,
hint2: `Rappel : on additionne d'abord les deux fractions après les avoir écrites avec le dénominateur $${D}$, puis on calcule l'écart avec $1$.`,
solution: `$${F(a, b)} + ${F(c, D)} = ${F(a * k + c, D)}$ et $${F(D, D)} - ${F(a * k + c, D)} = ${F(n, D)}${simpStep(n, D)}$.`,
skill: 'Raisonner',
_v: { k: '6N7.remaining', a, b, c, D }
});
}
const b = this.randInt(2, 4);
const d1 = b, d2 = 2 * b, d3 = 4 * b;
const a = this.randInt(1, d1), c = this.randInt(1, d2), e = this.randInt(1, d3);
const n = a * 4 + c * 2 + e;
return mk({
title: 'Défi : somme de trois fractions',
statement: `Calculer :\n$$${F(a, d1)} + ${F(c, d2)} + ${F(e, d3)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, d3),
hint1: `Le dénominateur commun est $${d3}$.`,
hint2: 'Rappel : pour additionner des fractions, on les écrit d\'abord avec le même dénominateur (en multipliant numérateur et dénominateur par un même nombre).',
solution: `Étape 1 : $${F(a, d1)} = ${F(`${a} \\times 4`, `${d1} \\times 4`)} = ${F(4 * a, d3)}$ et $${F(c, d2)} = ${F(`${c} \\times 2`, `${d2} \\times 2`)} = ${F(2 * c, d3)}$.\nÉtape 2 : $${F(4 * a, d3)} + ${F(2 * c, d3)} + ${F(e, d3)} = ${F(`${4 * a} + ${2 * c} + ${e}`, d3)} = ${F(n, d3)}${simpStep(n, d3)}$.\nLe résultat est $${res(n, d3)}$.`,
_v: { k: '6N7.chain', a, c, e, b }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N2', '6N6', '6N7'];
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
const F = (n, d) => `\\frac{${n}}{${d}}`;
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina'];
const mk = (id, t, o) => {
const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
};
const simpTxt = (g, n, d) => {
const [a, b] = g.simplifyFraction(n, d);
return a === n ? '' : ` $= ${b === 1 ? a : F(a, b)}$ (fraction simplifiée)`;
};
const gridSvg = (g, r, c, set) => {
const s = 32; let inner = '';
for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) {
const k = i * c + j;
inner += `<rect x="${10 + j * s}" y="${10 + i * s}" width="${s}" height="${s}" fill="${set.has(k) ? 'rgba(59, 130, 246, 0.55)' : 'var(--bg-surface, #ffffff)'}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
}
return g._6svg(20 + c * s, 20 + r * s, inner, 300).replace('<svg ', `<svg role="img" aria-label="Rectangle partagé en ${r > 1 ? `${r} lignes de ${c}` : c} cases identiques, dont ${set.size} ${set.size > 1 ? 'coloriées' : 'coloriée'}." `);
};
G._6X_origWeight('6N6', 1, 5);
G._6X_add('6N6', 1, function () {
const [r, c] = this.randChoice([[2, 3], [2, 4], [3, 3], [2, 5], [3, 4], [1, 6], [1, 8], [2, 6], [1, 5], [3, 5]]);
const n = r * c, a = this.randInt(1, n - 1);
const set = new Set(this.shuffle([...Array(n).keys()]).slice(0, a));
return mk('6N6', 1, {
title: 'Fraction d\'une figure coloriée',
statement: `La figure ci-dessous est partagée en parts égales.\n${gridSvg(this, r, c, set)}**Quelle fraction de la figure est coloriée ?** Donner la réponse sous forme de fraction.`,
type: 'exact', answer: this._6fracAns(a, n), placeholder: 'Ex : 3/8',
hint1: 'Compte d\'abord le nombre total de parts égales, puis le nombre de parts coloriées.',
hint2: 'Dans une fraction, le dénominateur indique en combien de parts égales on partage l\'unité ; le numérateur indique combien de parts on prend.',
solution: `Étape 1 : la figure est partagée en $${r} \\times ${c} = ${n}$ parts égales (c'est le dénominateur).\nÉtape 2 : $${a}$ ${a > 1 ? 'parts sont coloriées' : 'part est coloriée'} (c'est le numérateur).\nLa partie coloriée représente $${F(a, n)}$ de la figure${simpTxt(this, a, n)}.`,
skill: 'Représenter',
_v: { k: '6N6.shaded', r, c, a }
});
});
G._6X_origWeight('6N6', 2, 4);
G._6X_add('6N6', 2, function () {
const d = this.randChoice([2, 4, 5, 20, 25, 50]);
let n; do { n = this.randInt(1, 3 * d); } while (n % d === 0);
const N = n * 100 / d, m = 100 / d;
return mk('6N6', 2, {
title: 'Du nombre décimal à la fraction',
statement: `Compléter l'égalité :\n$$${this._6tex(N / 100)} = ${F('\\square', d)}$$`,
type: 'exact', answer: String(n), placeholder: 'Ex : 3',
hint1: 'Écris d\'abord le nombre décimal sous la forme d\'une fraction de dénominateur 100.',
hint2: 'On obtient une fraction égale en divisant (ou multipliant) le numérateur et le dénominateur par un même nombre non nul.',
solution: `Étape 1 : ${N % 10 === 0 ? `on écrit le nombre avec deux chiffres après la virgule : $${this._6tex(N / 100)} = ${this._6tex(N / 100)}0 = ${F(N, 100)}$ (le $0$ ajouté est au rang des centièmes).` : `$${this._6tex(N / 100)} = ${F(N, 100)}$ (le dernier chiffre est au rang des centièmes).`}\nÉtape 2 : $100 \\div ${d} = ${m}$, donc on divise aussi le numérateur par $${m}$ : $${N} \\div ${m} = ${n}$.\nAinsi $${this._6tex(N / 100)} = ${F(n, d)}$ : le nombre manquant est $${n}$.`,
skill: 'Représenter',
_v: { k: '6N6.dec2frac', N, d }
});
});
G._6X_add('6N6', 2, function () {
if (Math.random() < 0.2) {
const [rang, ans, suivant, chiffre, p] = this.randChoice([['dixième', '3,1', 'des centièmes', 4, 10], ['centième', '3,14', 'des millièmes', 1, 100], ['millième', '3,142', 'des dix-millièmes', 5, 1000]]);
return mk('6N6', 2, {
title: 'Arrondir le nombre π',
statement: `Le nombre $\\pi$ n'est pas un nombre décimal : il a une infinité de décimales, et il commence par $3{,}14159\\ldots$\n**Donner l'arrondi de $\\pi$ au ${rang}.**`,
type: 'exact', answer: ans, placeholder: 'Ex : 3,1',
hint1: 'Pour arrondir, regarde le chiffre juste après le rang demandé.',
hint2: `Ici, il faut lire le chiffre ${suivant} de $3{,}14159\\ldots$`,
solution: `Le chiffre ${suivant} est $${chiffre}$ : ${chiffre >= 5 ? 'on prend la valeur supérieure' : 'on garde la valeur inférieure'}.\nDonc $\\pi \\approx ${ans.replace(',', '{,}')}$ (arrondi au ${rang}).`,
skill: 'Calculer',
_v: { k: '6N6.arrpi', p }
});
}
let a, b;
do { b = this.randChoice([3, 6, 7, 9, 11]); a = this.randInt(1, 12 * b); } while (a % b === 0 || (b === 6 && a % 3 === 0));
const [rang, p] = this.randChoice([['dixième', 10], ['centième', 100]]);
const debut = (Math.floor(a / b * 10000) / 10000).toFixed(4).replace('.', '{,}');
const chiffre = Math.floor(a / b * p * 10) % 10;
const r = this._6r(Math.round(a / b * p) / p);
return mk('6N6', 2, {
title: 'Arrondir un quotient non décimal',
statement: `Le nombre $${F(a, b)}$ n'est pas un nombre décimal : la division de $${a}$ par $${b}$ ne s'arrête jamais.\n**Donner l'arrondi de $${F(a, b)}$ au ${rang}.**`,
type: 'exact', answer: this._6ans(r), placeholder: 'Ex : 0,33',
hint1: 'Pose la division sur quelques décimales, puis regarde le chiffre juste après le rang demandé.',
hint2: `Repère dans ta division le chiffre juste après le rang des ${rang}s : il indique si tu gardes la valeur inférieure ou si tu prends la valeur supérieure.`,
solution: `Étape 1 : $${a} \\div ${b} = ${debut}\\ldots$\nÉtape 2 : le chiffre juste après le rang des ${rang}s est $${chiffre}$, donc on ${chiffre >= 5 ? 'prend la valeur supérieure' : 'garde la valeur inférieure'}.\nConclusion : $${F(a, b)} \\approx ${this._6tex(r)}$ (arrondi au ${rang}).`,
skill: 'Calculer',
_v: { k: '6N6.arrq', a, b, p }
});
});
G._6X_origWeight('6N6', 3, 3);
G._6X_add('6N6', 3, function () {
const d = this.randInt(3, 12), k = this.randInt(1, 6), below = Math.random() < 0.5;
const ans = below ? k * d - 1 : k * d + 1;
return mk('6N6', 3, {
title: 'Comparer une fraction à un entier',
statement: `Quel est le **${below ? 'plus grand' : 'plus petit'}** nombre entier que l'on peut écrire à la place de $\\square$ pour que :\n$$${F('\\square', d)} ${below ? '<' : '>'} ${k}$$`,
type: 'exact', answer: String(ans),
hint1: `Écris l'entier $${k}$ sous la forme d'une fraction de dénominateur $${d}$.`,
hint2: 'Deux fractions de même dénominateur sont rangées dans le même ordre que leurs numérateurs.',
solution: `Étape 1 : $${k} = ${F(k * d, d)}$.\nÉtape 2 : on veut $${F('\\square', d)} ${below ? '<' : '>'} ${F(k * d, d)}$ : le nombre écrit à la place de $\\square$ doit être ${below ? 'plus petit' : 'plus grand'} que $${k * d}$.\nLe ${below ? 'plus grand' : 'plus petit'} entier qui convient est $${ans}$.`,
skill: 'Comparer',
_v: { k: '6N6.maxnum', d, kk: k, below }
});
});
G._6X_add('6N6', 3, function () {
let a, b; do { b = this.randInt(2, 8); a = this.randInt(1, 2 * b); } while (this.gcd(a, b) !== 1 || a === b);
const m = this.randInt(1, 4), x = a * m;
return mk('6N6', 3, {
title: 'Retrouver la longueur de l\'unité',
statement: `Sur une demi-droite graduée d'origine O, le point A a pour abscisse $${F(a, b)}$.\nSur le dessin, la longueur OA mesure $${x}$ cm.\n**Quelle est la longueur de l'unité (de O au point d'abscisse 1), en cm ?**`,
type: 'exact', answer: String(b * m), placeholder: 'Ex : 6',
hint1: `$${F(a, b)}$, c'est $${a}$ fois $${F(1, b)}$ : cherche d'abord la longueur qui correspond à $${F(1, b)}$.`,
hint2: `L'unité est partagée en $${b}$ parts égales de longueur $${F(1, b)}$ d'unité.`,
solution: `Étape 1 : $${F(a, b)}$ de l'unité mesure $${x}$ cm, donc $${F(1, b)}$ de l'unité mesure $${x} \\div ${a} = ${m}$ cm.\nÉtape 2 : l'unité contient $${b}$ fois $${F(1, b)}$ : $${b} \\times ${m} = ${b * m}$ cm.\nL'unité mesure $${b * m}$ cm.`,
skill: 'Représenter',
_v: { k: '6N6.unitlen', a, b, x }
});
});
G._6X_origWeight('6N6', 4, 4);
G._6X_add('6N6', 4, function () {
const notDec = (n, d) => { let m = this.simplifyFraction(n, d)[1]; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5; return m !== 1; };
let a, b; do { b = this.randChoice([3, 6, 7, 9, 11, 12]); a = this.randInt(1, 5 * b); } while (!notDec(a, b));
const r = Math.round(a / b * 10) / 10;
const h = Math.floor(a * 1000 / b) / 1000;
const cent = Math.floor(a * 100 / b) % 10;
return mk('6N6', 4, {
title: 'Arrondir le quotient d\'une fraction',
statement: `Le nombre $${F(a, b)}$ n'est pas un nombre décimal.\n**Donner son arrondi au dixième.**`,
type: 'exact', answer: this._6ans(r), placeholder: 'Ex : 2,3',
hint1: `$${F(a, b)}$ est le quotient de $${a}$ par $${b}$ : pose la division décimale jusqu'au chiffre des centièmes.`,
hint2: 'Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4, on garde le chiffre des dixièmes ; de 5 à 9, on l\'augmente de 1.',
solution: `Étape 1 : la division de $${a}$ par $${b}$ donne $${F(a, b)} = ${this._6tex(h)}\\ldots$\nÉtape 2 : le chiffre des centièmes est $${cent}$, ${cent >= 5 ? 'on augmente donc le chiffre des dixièmes de 1' : 'on garde donc le chiffre des dixièmes'}.\nL'arrondi au dixième de $${F(a, b)}$ est $${this._6tex(r)}$.`,
skill: 'Calculer',
_v: { k: '6N6.round10', a, b }
});
});
G._6X_origWeight('6N7', 1, 4);
G._6X_add('6N7', 1, function () {
const ctx = this.randChoice([
{ tot: 60, big: 'heure', small: 'minutes', dens: [2, 3, 4, 5, 6, 10, 12] },
{ tot: 1000, big: 'kilogramme', small: 'grammes', dens: [2, 4, 5, 8, 10] },
{ tot: 100, big: 'mètre', small: 'centimètres', dens: [2, 4, 5, 10] },
{ tot: 1000, big: 'litre', small: 'millilitres', dens: [2, 4, 5, 10] }
]);
let a, b; do { b = this.randChoice(ctx.dens); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const part = ctx.tot / b, ans = part * a;
return mk('6N7', 1, {
title: 'Fraction d\'une unité de mesure',
statement: `Combien de ${ctx.small} y a-t-il dans $${F(a, b)}$ ${b === 2 ? ctx.big : ctx.big === 'heure' ? "d'heure" : `de ${ctx.big}`} ?`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 45',
hint1: `Commence par écrire combien de ${ctx.small} il y a dans ${ctx.big === 'heure' ? 'une heure entière' : `un ${ctx.big} entier`}.`,
hint2: `Prendre $${F(a, b)}$ d'une quantité : on la partage en $${b}$ parts égales (division par $${b}$), puis on prend $${a}$ part${a > 1 ? 's' : ''} (multiplication par $${a}$).`,
solution: `Étape 1 : ${ctx.big === 'heure' ? 'une heure' : `un ${ctx.big}`} vaut $${this._6tex(ctx.tot)}$ ${ctx.small}.\nÉtape 2 : $${this._6tex(ctx.tot)} \\div ${b} = ${this._6tex(part)}$, puis $${this._6tex(part)} \\times ${a} = ${this._6tex(ans)}$.\nIl y a $${this._6tex(ans)}$ ${ctx.small} dans $${F(a, b)}$ ${b === 2 ? ctx.big : ctx.big === 'heure' ? "d'heure" : `de ${ctx.big}`}.`,
skill: 'Calculer',
_v: { k: '6N7.ofunit', a, b, tot: ctx.tot }
});
});
G._6X_origWeight('6N7', 2, 3);
G._6X_add('6N7', 2, function () {
let a, b; do { b = this.randInt(3, 15); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
return mk('6N7', 2, {
title: 'Compléter pour obtenir 1',
statement: `Quelle fraction faut-il ajouter à $${F(a, b)}$ pour obtenir $1$ ?\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(b - a, b), placeholder: 'Ex : 3/7',
hint1: `Écris $1$ sous la forme d'une fraction de dénominateur $${b}$.`,
hint2: 'Pour soustraire deux fractions de même dénominateur, on soustrait les numérateurs et on garde le dénominateur.',
solution: `Étape 1 : $1 = ${F(b, b)}$.\nÉtape 2 : $${F(b, b)} - ${F(a, b)} = ${F(`${b} - ${a}`, b)} = ${F(b - a, b)}$.\nIl faut ajouter $${F(b - a, b)}$ (vérification : $${F(a, b)} + ${F(b - a, b)} = ${F(b, b)} = 1$).`,
_v: { k: '6N7.complete1', a, b }
});
});
G._6X_add('6N7', 2, function () {
let a, b; do { b = this.randInt(2, 12); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const n = this.randInt(1, 6);
return mk('6N7', 2, {
title: 'Différence d\'un entier et d\'une fraction',
statement: `Calculer :\n$$${n} - ${F(a, b)}$$\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(n * b - a, b), placeholder: 'Ex : 7/4',
hint1: `Écris l'entier $${n}$ sous la forme d'une fraction de dénominateur $${b}$.`,
hint2: 'Un entier $n$ s\'écrit $\\frac{n \\times b}{b}$ ; on soustrait ensuite les numérateurs en gardant le dénominateur commun.',
solution: `Étape 1 : $${n} = ${F(n * b, b)}$.\nÉtape 2 : $${F(n * b, b)} - ${F(a, b)} = ${F(`${n * b} - ${a}`, b)} = ${F(n * b - a, b)}$.\nDonc $${n} - ${F(a, b)} = ${F(n * b - a, b)}$.`,
_v: { k: '6N7.subint', n, a, b }
});
});
G._6X_origWeight('6N7', 3, 4);
G._6X_add('6N7', 3, function () {
let a, b; do { b = this.randChoice([3, 4, 5, 6, 8, 10]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const u = this.randInt(2, 15), R = (b - a) * u;
const name = this.randChoice(PRENOMS);
return mk('6N7', 3, {
title: 'Problème : retrouver le total à partir du reste',
statement: `${name} a dépensé ${a > 1 ? 'les ' : ''}$${F(a, b)}$ de son argent de poche. Il lui reste $${R}$ €.\n**Quel était le montant de son argent de poche au départ, en euros ?**`,
type: 'exact', answer: String(b * u), placeholder: 'Ex : 60',
hint1: 'Commence par trouver la fraction de l\'argent de poche qui reste.',
hint2: `Le tout correspond à $1 = ${F(b, b)}$. Si plusieurs parts valent une certaine somme, une part vaut cette somme divisée par le nombre de parts.`,
solution: `Étape 1 : il reste $${F(b, b)} - ${F(a, b)} = ${F(b - a, b)}$ de l'argent de poche.\nÉtape 2 : ${b - a > 1 ? `$${b - a}$ parts sur $${b}$ valent $${R}$ €, donc une part vaut $${R} \\div ${b - a} = ${u}$ €` : `$1$ part sur $${b}$ vaut $${R}$ €`}.\nÉtape 3 : le total compte $${b}$ parts : $${b} \\times ${u} = ${b * u}$ €.\n${name} avait $${b * u}$ € au départ.`,
skill: 'Résoudre',
_v: { k: '6N7.whole2', a, b, R }
});
});
G._6X_add('6N7', 3, function () {
let [d1, d2] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]]);
if (Math.random() < 0.5) [d1, d2] = [d2, d1];
let a, c;
do { a = this.randInt(1, 2 * d1 - 1); } while (this.gcd(a, d1) !== 1);
do { c = this.randInt(1, 2 * d2 - 1); } while (this.gcd(c, d2) !== 1);
const moins = Math.random() < 0.4;
if (moins && a * d2 < c * d1) { [a, c] = [c, a]; [d1, d2] = [d2, d1]; }
const D = d1 * d2, A = a * d2, C = c * d1, N = moins ? A - C : A + C, op = moins ? '-' : '+';
return mk('6N7', 3, {
title: 'Fractions de dénominateurs quelconques',
statement: `Calculer :\n$$${F(a, d1)} ${op} ${F(c, d2)}$$\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(N, D), placeholder: 'Ex : 3/4',
hint1: 'Aucun des deux dénominateurs n\'est multiple de l\'autre : cherche d\'abord un multiple commun aux deux.',
hint2: `Le produit des dénominateurs convient : $${F(a, d1)} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)}$. Fais de même pour l'autre fraction.`,
solution: `Étape 1 : un multiple commun de $${d1}$ et $${d2}$ est $${d1} \\times ${d2} = ${D}$.\nÉtape 2 : $${F(a, d1)} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)} = ${F(A, D)}$ et $${F(c, d2)} = ${F(`${c} \\times ${d1}`, `${d2} \\times ${d1}`)} = ${F(C, D)}$.\nÉtape 3 : $$${F(A, D)} ${op} ${F(C, D)} = ${F(N, D)}$$\nCette fraction ne peut plus être simplifiée.`,
_v: { k: '6N7.addany', a, d1, c, d2, op }
});
});
G._6X_add('6N7', 3, function () {
const de = u => this._6D1de(u);
if (Math.random() < 0.5) {
const [cont, unit] = this.randChoice([['Une boîte', 'billes'], ['Un carton', 'livres'], ['Un sac', 'bonbons'], ['Un panier', 'pommes'], ['Une caisse', 'oranges'], ['Un album', 'images']]);
const [a, b] = this.randChoice([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10]]);
const Q = b * this.randInt(4, 12);
const bon = `${cont} contient $${Q}$ ${unit}. On en retire les $${F(a, b)}$. Combien ${de(unit)} retire-t-on ?`;
const q = mk('6N7', 3, {
title: 'Inventer un problème : le bon énoncé',
statement: `${this.randChoice(PRENOMS)} doit inventer un problème dont la réponse se calcule par $${F(a, b)} \\times ${Q}$.\n**Quel énoncé convient ?**`,
hint1: `Prendre les $${F(a, b)}$ d'une quantité, c'est multiplier cette quantité par $${F(a, b)}$.`,
hint2: `Pour chaque énoncé, demande-toi si l'on cherche la part retirée, ce qu'il reste ou autre chose.`,
solution: `$${F(a, b)} \\times ${Q}$ donne la quantité qui correspond aux $${F(a, b)}$ de $${Q}$ ${unit} : c'est donc la part **retirée**.\nLa question « Combien en reste-t-il ? » se calculerait avec $${F(b - a, b)} \\times ${Q}$, et un partage en $${b}$ parts égales avec $${Q} \\div ${b}$.`,
skill: 'Modéliser',
_v: { k: '6N7.invente', bon }
});
return this._6mcq(q, bon, [
`${cont} contient $${Q}$ ${unit}. On en retire les $${F(a, b)}$. Combien en reste-t-il ?`,
`${cont} contient $${Q}$ ${unit}. On en ajoute $${b}$. Combien y en a-t-il maintenant ?`,
`On répartit $${Q}$ ${unit} en $${b}$ tas égaux. Combien y en a-t-il dans chaque tas ?`
]);
}
let a, b, d;
do { d = this.randInt(5, 12); a = this.randInt(1, d - 2); b = this.randInt(1, d - a - 1); } while (a === b || 2 * (a + b) === d);
const [p1, p2] = this.shuffle(PRENOMS).slice(0, 2);
const obj = this.randChoice(['un gâteau', 'une tarte', 'une pizza', 'une tablette de chocolat']);
const intro = `${p1} mange $${F(a, d)}$ d'${obj} et ${p2} en mange $${F(b, d)}$.`;
const bon = `${intro} Quelle fraction a été mangée en tout ?`;
const q = mk('6N7', 3, {
title: 'Inventer un problème : le bon énoncé',
statement: `${this.randChoice(PRENOMS)} doit inventer un problème dont la réponse se calcule par $${F(a, d)} + ${F(b, d)}$.\n**Quel énoncé convient ?**`,
hint1: 'Une somme de fractions sert à regrouper deux parts du même tout.',
hint2: 'Pour chaque énoncé, écris le calcul qui répond à la question posée.',
solution: `$${F(a, d)} + ${F(b, d)}$ regroupe les deux parts : c'est la fraction **mangée en tout**.\nCe qu'il reste se calculerait avec $1 - ${F(a, d)} - ${F(b, d)}$, et l'écart entre les deux parts par une soustraction.`,
skill: 'Modéliser',
_v: { k: '6N7.invente', bon }
});
return this._6mcq(q, bon, [
`${intro} Quelle fraction en reste-t-il ?`,
`${intro} Quelle différence y a-t-il entre les deux parts ?`,
`${intro} Si l'on réunissait ces deux parts pour les partager en deux parts égales, quelle fraction représenterait chaque part ?`
]);
});
G._6X_origWeight('6N7', 4, 4);
G._6X_add('6N7', 4, function () {
const valides = [];
for (const [p, q] of [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]]) {
for (let x = 1; x < p; x++) for (let y = 1; y < q; y++) {
if (this.gcd(x, p) === 1 && this.gcd(y, q) === 1 && x * q + y * p < p * q) valides.push([x, p, y, q]);
}
}
let [a, d1, c, d2] = this.randChoice(valides);
if (Math.random() < 0.5) [a, d1, c, d2] = [c, d2, a, d1];
const D = d1 * d2, A = a * d2, C = c * d1, N = A + C, name = this.randChoice(PRENOMS);
const Fa = F(a, d1), Fc = F(c, d2);
const ctx = this.randChoice([
[`On plante des légumes sur $${Fa}$ d'un jardin et des fleurs sur $${Fc}$ de ce jardin.`, 'Quelle fraction du jardin reste-t-il à planter ?'],
[`Pour aller au collège, ${name} fait $${Fa}$ du trajet à pied et $${Fc}$ du trajet en bus. Le reste se fait à vélo.`, 'Quelle fraction du trajet se fait à vélo ?'],
[`${name} dépense $${Fa}$ de son argent de poche en livres et $${Fc}$ de son argent de poche en jeux.`, 'Quelle fraction de son argent de poche lui reste-t-il ?'],
[`${name} lit $${Fa}$ d'un roman le samedi et $${Fc}$ de ce roman le dimanche.`, 'Quelle fraction du roman reste-t-il à lire ?']
]);
return mk('6N7', 4, {
title: 'Reste d\'un tout avec deux fractions',
statement: `${ctx[0]}\n**${ctx[1]}** Donner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(D - N, D), placeholder: 'Ex : 3/4',
hint1: 'Le tout correspond à $1$. Ajoute d\'abord les deux fractions : aucun des deux dénominateurs n\'est multiple de l\'autre, il faut donc un multiple commun.',
hint2: `Le produit des dénominateurs convient : $${Fa} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)}$. Fais de même pour l'autre fraction, puis retire la somme du tout.`,
solution: `Étape 1 : un multiple commun de $${d1}$ et $${d2}$ est $${d1} \\times ${d2} = ${D}$.\nÉtape 2 : $${Fa} = ${F(A, D)}$ et $${Fc} = ${F(C, D)}$, donc la somme vaut $${F(A, D)} + ${F(C, D)} = ${F(N, D)}$.\nÉtape 3 : le tout vaut $${F(D, D)}$, donc il reste $${F(D, D)} - ${F(N, D)} = ${F(D - N, D)}$.\nCette fraction ne peut plus être simplifiée.`,
skill: 'Résoudre',
_v: { k: '6N7.restany', a, d1, c, d2 }
});
});
G._6X_add('6N7', 4, function () {
let a, b; do { b = this.randChoice([5, 7, 8, 9, 10]); a = this.randInt(2, b - 2); } while (this.gcd(a, b) !== 1);
const u = this.randInt(3, 40), V = a * u;
const obj = this.randChoice([['Une cuve', 'L', 'e', 'elle', 'la'], ['Un réservoir', 'L', '', 'il', 'le'], ['Un tonneau', 'L', '', 'il', 'le'], ['Un aquarium', 'L', '', 'il', 'le']]);
return mk('6N7', 4, {
title: 'Remplir un réservoir',
statement: `${obj[0]} est rempli${obj[2]} aux $${F(a, b)}$ de sa capacité : ${obj[3]} contient $${V}$ ${obj[1]}.\n**Combien de litres faut-il encore ajouter pour ${obj[4]} remplir complètement ?**`,
type: 'exact', answer: String((b - a) * u), placeholder: 'Ex : 15',
hint1: 'Deux étapes : trouve ce que représente une part de la capacité, puis la fraction qui manque.',
hint2: `Si $${F(a, b)}$ d'une quantité valent un nombre, alors $${F(1, b)}$ de cette quantité vaut ce nombre divisé par $${a}$.`,
solution: `Étape 1 : $${F(a, b)}$ de la capacité valent $${V}$ L, donc $${F(1, b)}$ vaut $${V} \\div ${a} = ${u}$ L.\nÉtape 2 : il manque $${F(b, b)} - ${F(a, b)} = ${F(b - a, b)}$ de la capacité.\nÉtape 3 : $${b - a} \\times ${u} = ${(b - a) * u}$ L.\nIl faut encore ajouter $${(b - a) * u}$ L (la capacité totale est $${b * u}$ L).`,
skill: 'Résoudre',
_v: { k: '6N7.tank', a, b, V }
});
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
G._6X_add('6N2', 1, function () {
const s = this.randInt(0, 30);
let j;
do { j = this.randInt(1, 9); } while (j === 5);
const cand = [j, 10 - j, j + 10, j + 1].filter((v, i, a) => a.indexOf(v) === i && v > 0 && v < 20);
while (cand.length < 4) { const v = this.randInt(1, 19); if (!cand.includes(v) && v !== 10) cand.push(v); }
const labels = ['E', 'F', 'G', 'H'];
j = this.randChoice(cand.filter((v) => v !== 10));
const e = s + Math.floor(j / 10), m = j % 10;
const sorted = cand.slice().sort((a, b) => a - b);
const pts = sorted.map((v, i) => [labels[i], v]);
const x = this._6r(s + j / 10);
const fig = this._6numberLine({ start: s, step: 1, nTicks: 2, sub: 10, points: pts.map(([l, v]) => ({ label: l, value: this._6r(s + v / 10) })), shown: [s, s + 1, s + 2] });
const correct = pts.find(p => p[1] === j)[0];
const q = this._6A_q('6N2', 1, 'Représenter', {
title: 'Repérer un point d\'abscisse donnée',
statement: `Sur cette demi-droite graduée, chaque unité est partagée en 10 parts égales.\n${fig}\n**Quel point a pour abscisse $${this._6tex(x)}$ ?**`,
hint1: 'Repère d\'abord la bonne graduation entière, puis compte les petites graduations vers la droite.',
hint2: 'Une unité partagée en 10 parts égales : chaque petite graduation vaut un dixième.',
solution: `Chaque petite graduation vaut $0{,}1$. $${this._6tex(x)} = ${e} + ${this._6tex(m / 10)}$ : on part de $${e}$ et on avance de ${m} petite${m > 1 ? 's' : ''} graduation${m > 1 ? 's' : ''}.\nC'est le point **${correct}**.`,
_v: { k: '6N2.placer', s, j, pts }
});
return this._6mcq(q, correct, labels.filter(l => l !== correct));
});
G._6X_add('6N2', 1, function () {
let t10;
do { t10 = this.randInt(11, 499); } while (t10 % 10 === 0);
const lo = t10 * 10 - this.randInt(1, 9), hi = t10 * 10 + this.randInt(1, 9);
return this._6A_q('6N2', 1, 'Chercher', {
title: 'Intercaler un nombre à un chiffre après la virgule',
statement: `Donner le nombre décimal qui s'écrit avec **un seul chiffre après la virgule** (non nul) et qui est compris entre $${this._6tex(lo / 100)}$ et $${this._6tex(hi / 100)}$.`,
type: 'exact', answer: this._6ans(t10 / 10), placeholder: PH_DEC,
hint1: 'Écris les deux bornes avec deux chiffres après la virgule et cherche un dixième « rond » entre elles.',
hint2: 'Pour comparer deux décimaux, on compare d\'abord les parties entières, puis les dixièmes, puis les centièmes.',
solution: `On encadre les bornes au dixième : $${this._6tex((t10 - 1) / 10)} < ${this._6tex(lo / 100)}$ et $${this._6tex(hi / 100)} < ${this._6tex((t10 + 1) / 10)}$.\nLe seul nombre à un chiffre après la virgule situé entre les deux bornes est donc $${this._6tex(t10 / 10)}$ : $${this._6tex(lo / 100)} < ${this._6tex(t10 / 10)} < ${this._6tex(hi / 100)}$.\nRéponse : **$${this._6tex(t10 / 10)}$**.`,
_v: { k: '6N2.intercale1', lo, hi }
});
});
G._6X_origWeight('6N2', 1, 3);
G._6X_add('6N2', 4, function () {
const a = this.randInt(10, 900);
const w = this.randInt(2, 14);
const b = a + w;
const ans = w * 10 - 1;
return this._6A_q('6N2', 4, 'Raisonner', {
title: 'Combien de nombres au centième entre deux décimaux ?',
statement: `On s'intéresse aux nombres qui s'écrivent avec au plus deux chiffres après la virgule (comme $${this._6tex((a * 10 + 3) / 100)}$ ou $${this._6tex((a + 1) / 10)}$).\n**Combien de ces nombres sont strictement compris entre $${this._6tex(a / 10)}$ et $${this._6tex(b / 10)}$ ?**`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: 'Écris les deux bornes en centièmes : combien de centièmes séparent-elles ?',
hint2: 'Essaie avec de petits nombres : entre 3 et 8, sans compter 3 ni 8, il y a 4, 5, 6 et 7. L\'écart est 5, et il y a 4 nombres.',
solution: `**Étape 1 :** en centièmes, $${this._6tex(a / 10)} = \\frac{${a * 10}}{100}$ et $${this._6tex(b / 10)} = \\frac{${b * 10}}{100}$.\n**Étape 2 :** les nombres cherchés correspondent aux entiers strictement compris entre $${a * 10}$ et $${b * 10}$ : il y en a $${b * 10} - ${a * 10} - 1 = ${ans}$.\nRéponse : **${ans}** nombres.`,
_v: { k: '6N2.nbentre', a, b }
});
});
G._6X_origWeight('6N2', 4, 4);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-02': ['6N2', '6N6', '6N7', '5N3', '4N2', 'N1']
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
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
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
const procedures = (o) => {
const k = rnd(1, Math.min(3, o.justes.length));
return G._multiQuestion({
titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
indice: o.indice, indice2: o.indice2
});
};
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const ELEVE_02 = [
{
consigne: 'On demande une somme de deux fractions, sans la simplifier.', tirer: () => [rnd(1, 4), rnd(2, 7), rnd(1, 4), rnd(2, 7)], valide: ([a, b, c, d]) => a < b && c < d && b !== d && pgcd(b, d) === 1 && pgcd(a, b) === 1 && pgcd(c, d) === 1,
montre: ([a, b, c, d]) => r`${frac(a, b)} + ${frac(c, d)}`, affiche: ([n, d]) => frac(n, d), saisie: ([n, d]) => `${n}/${d}`, plus: { placeholder: 'Une fraction' }, note: 'Écrire la fraction comme l\'élève, par exemple 3/8.',
juste: { f: ([a, b, c, d]) => [a * d + b * c, b * d], t: 'On réduit au même dénominateur : on ne peut additionner que des parts de même taille.' },
regles: [
{ t: 'Il additionne les numérateurs entre eux et les dénominateurs entre eux.', f: ([a, b, c, d]) => [a + c, b + d], o: r`Il traite la fraction comme deux entiers séparés. Un contre-exemple : $\frac{1}{2} + \frac{1}{2}$ donnerait $\frac{2}{4}$, soit une moitié.` },
{ t: 'Il multiplie les dénominateurs, mais additionne les numérateurs sans les transformer.', f: ([a, b, c, d]) => [a + c, b * d], o: 'Il a retenu qu\'il faut un dénominateur commun, mais pas que chaque fraction doit rester égale à elle-même. Des bandes de papier découpées montrent le nombre de parts.' },
{ t: 'Il multiplie les numérateurs entre eux et les dénominateurs entre eux.', f: ([a, b, c, d]) => [a * c, b * d], o: 'Il applique à la somme la règle du produit. Le résultat est plus petit que chaque fraction : l\'ordre de grandeur doit l\'alerter.' },
{ t: 'Il additionne les numérateurs et garde le plus grand dénominateur.', f: ([a, b, c, d]) => [a + c, Math.max(b, d)], o: 'Il applique la règle des fractions de même dénominateur alors que les parts n\'ont pas la même taille.' }
], piste: 'Regardez séparément comment sont obtenus le numérateur et le dénominateur.'
},
{
consigne: 'On demande le produit de deux nombres décimaux.', decimal: true, tirer: () => [rnd(2, 9) / 10, rnd(2, 9) / 10], valide: ([a, b]) => (a * b * 100) % 10 > 0.5 && a !== b,
montre: ([a, b]) => r`${nb(a)} \times ${nb(b)}`, juste: { f: ([a, b]) => net(a * b), t: r`Des dixièmes multipliés par des dixièmes donnent des centièmes.` },
regles: [
{ t: 'Il multiplie les chiffres et garde un seul chiffre après la virgule.', f: ([a, b]) => net(a * b * 10), o: r`Il transpose la règle de l'addition, où la virgule reste alignée. On peut revenir aux fractions : $\frac{1}{10} \times \frac{1}{10} = \frac{1}{100}$.` },
{ t: 'Il additionne les deux nombres.', f: ([a, b]) => net(a + b), o: 'Il confond les deux opérations, ou refuse un produit plus petit que ses facteurs. Un rectangle quadrillé donne du sens au produit.' },
{ t: 'Il multiplie les chiffres et ne remet pas la virgule.', f: ([a, b]) => net(a * b * 100), o: 'Il calcule sur les entiers sans revenir aux décimaux. Un ordre de grandeur montre que le résultat doit être inférieur à $1$.' },
{ t: 'Il multiplie les chiffres et place trois chiffres après la virgule.', f: ([a, b]) => net(a * b / 10), o: 'Il sait que le résultat est petit, mais compte mal les décimales. On contrôle avec les fractions décimales.' }
], piste: 'Comparez le nombre de chiffres après la virgule dans les facteurs et dans la réponse.'
}
];
const AFFIRM_02 = {
titre: 'Décimaux et fractions : juger des affirmations', sujet: 'On rappelle qu\'un nombre décimal est un nombre qui peut s\'écrire avec un nombre fini de chiffres après la virgule.', indice2: r`Essayez avec $0{,}5$, $\frac{1}{2}$, $\frac{1}{3}$ et avec des nombres plus petits que $1$.`,
vrais: [
[r`Le produit de deux nombres décimaux est toujours un nombre décimal.`, r`$\frac{a}{10^n} \times \frac{b}{10^m} = \frac{ab}{10^{n+m}}$ : c'est encore une fraction décimale.`],
[r`Entre deux nombres décimaux différents, il y a toujours un autre nombre décimal.`, r`Leur moyenne convient : la moitié d'un décimal est un décimal.`],
[r`Une fraction de dénominateur $25$ (numérateur entier) est toujours un nombre décimal.`, r`$\frac{a}{25} = \frac{4a}{100}$.`],
[r`Diviser un nombre par $\frac{1}{2}$ revient à le multiplier par $2$.`, r`Diviser par une fraction, c'est multiplier par son inverse.`],
[r`Tout nombre entier est un nombre décimal.`, r`Il s'écrit avec zéro chiffre après la virgule : $7 = \frac{70}{10}$.`],
[r`Multiplier le numérateur et le dénominateur par un même nombre non nul ne change pas une fraction.`, r`$\frac{ka}{kb} = \frac{a}{b}$ : il y a $k$ fois plus de parts, $k$ fois plus petites.`]
],
faux: [
[r`Multiplier un nombre positif par un autre donne toujours un résultat plus grand.`, r`Contre-exemple : $8 \times 0{,}5 = 4$.`],
[r`Le quotient de deux nombres décimaux non nuls est toujours un nombre décimal.`, r`Contre-exemple : $1 \div 3$ n'est pas décimal.`],
[r`De deux nombres décimaux, le plus grand est celui qui a le plus de chiffres après la virgule.`, r`Contre-exemple : $2{,}15 < 2{,}3$.`],
[r`Le nombre décimal qui suit $3{,}4$ est $3{,}5$.`, r`$3{,}41$ est entre les deux : un décimal n'a pas de suivant.`],
[r`Ajouter un même nombre au numérateur et au dénominateur ne change pas une fraction.`, r`Contre-exemple : $\frac{1}{2}$ devient $\frac{2}{3}$ quand on ajoute $1$.`],
[r`$\frac{1}{3}$ est égal à $0{,}33$.`, r`$3 \times 0{,}33 = 0{,}99$, et non $1$ : c'est une valeur approchée.`]
]
};
const PREUVES_02 = [
{
titre: 'Ordonner une preuve : diviser par une fraction', sujet: r`On veut expliquer pourquoi diviser par $\frac{2}{3}$ revient à multiplier par $\frac{3}{2}$.`,
etapes: [
r`Soit $a$ un nombre. On note $q$ le quotient de $a$ par $\frac{2}{3}$.`,
r`Par définition de ce quotient, $q \times \frac{2}{3} = a$.`,
r`On multiplie par $\frac{3}{2}$ les deux membres de cette égalité : $q \times \frac{2}{3} \times \frac{3}{2} = a \times \frac{3}{2}$.`,
r`Dans le membre de gauche obtenu, $\frac{2}{3} \times \frac{3}{2} = \frac{6}{6} = 1$ : il reste $q$.`,
r`On conclut : $q = a \times \frac{3}{2}$.`
],
retenir: r`Un quotient est défini par une multiplication : $q = a \div b$ veut dire $q \times b = a$.`
},
{
titre: 'Ordonner une preuve : un tiers n\'est pas décimal (Voie bac+5)', sujet: r`On veut démontrer que $\frac{1}{3}$ n'est pas un nombre décimal.`,
etapes: [
r`On raisonne par l'absurde : on suppose que $\frac{1}{3}$ est un nombre décimal.`,
r`Il existe alors deux entiers naturels $a$ et $n$ tels que $\frac{1}{3} = \frac{a}{10^n}$.`,
r`On fait le produit en croix : $10^n = 3a$.`,
r`Cette égalité dit que $10^n$ est un multiple de $3$. Or la somme de ses chiffres est $1$ : il n'est pas divisible par $3$.`,
r`On obtient une contradiction : l'hypothèse de départ est fausse, donc $\frac{1}{3}$ n'est pas décimal.`
],
retenir: r`Aucune puissance de $10$ n'est divisible par $3$ : ses seuls facteurs premiers sont $2$ et $5$.`
},
{
titre: 'Ordonner une preuve : un nombre entre deux autres', sujet: r`Soit $a$ et $b$ deux nombres tels que $a < b$. On veut démontrer que leur moyenne est strictement comprise entre $a$ et $b$.`,
etapes: [
r`On part de l'hypothèse $a < b$ et on ajoute $a$ aux deux membres : $2a < a + b$.`,
r`On reprend la même hypothèse, en ajoutant cette fois $b$ : $a + b < 2b$.`,
r`On réunit ces deux inégalités : $2a < a + b < 2b$.`,
r`On divise les trois membres par $2$, qui est positif : $a < \frac{a + b}{2} < b$.`
],
retenir: r`Entre deux nombres différents, il y en a toujours un autre. En recommençant, on en trouve autant qu'on veut.`
}
];
const combienDe = () => {
const [u, d] = pick([['dixièmes', 1], ['centièmes', 2], ['millièmes', 3]]), k = rnd(1, d), n = rnd(11, 999), x = net(n / 10 ** k);
return exo({
title: 'Combien de dixièmes, de centièmes, de millièmes ?', skill: 'Changer d\'unité de numération',
statement: r`**Combien y a-t-il de ${u}, en tout, dans $${nb(x)}$ ?**`, answer: String(Math.round(x * 10 ** d)), placeholder: 'Un entier',
hint1: r`Combien y a-t-il de ${u} dans une unité ?`, hint2: r`Écrivez $${nb(x)}$ sous la forme d'une fraction de dénominateur $${nb(10 ** d)}$.`,
solution: r`Dans une unité, il y a $${nb(10 ** d)}$ ${u}. Dans $${nb(x)}$, il y en a donc $${nb(x)} \times ${nb(10 ** d)} = ${nb(x * 10 ** d)}$.

Autrement dit, $${nb(x)} = ${frac(nb(x * 10 ** d), nb(10 ** d))}$. Attention : le **chiffre** des ${u} ne répond pas à la question « combien en tout ».`
});
};
const assembler = () => {
const t = [[rnd(1, 30), 1], [rnd(1, 9), 10], [rnd(1, 9), 100], [rnd(1, 9), 1000]], oubli = rnd(1, 3), l = G.shuffle(t.filter((x, i) => i !== oubli)), s = net(l.reduce((a, [n, d]) => a + n / d, 0));
return exo({
title: 'Assembler un nombre décimal', skill: 'Passer des fractions décimales à l\'écriture à virgule',
statement: r`**Écrire sous forme décimale :** $${l.map(([n, d]) => (d === 1 ? n : frac(n, nb(d)))).join(' + ')}$.`, answer: rep(s), placeholder: 'Un nombre décimal',
hint1: 'Placez chaque nombre dans un tableau : unités, dixièmes, centièmes, millièmes.', hint2: 'Un rang absent se note avec un zéro.',
solution: r`${l.filter(([, d]) => d > 1).map(([n, d]) => r`$${frac(n, nb(d))} = ${nb(n / d)}$`).join(' ; ')}.

La somme est $${nb(s)}$. Le rang des ${['', 'dixièmes', 'centièmes', 'millièmes'][oubli]} n'apparaît pas dans la somme${oubli < 3 ? ' : on y écrit un zéro' : ', et il n\'est pas utile d\'écrire un zéro à la fin'}.`
});
};
const partsInegales = (tier) => {
const P = [[0, 0, 0.5, 1], [0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.25, 0.5]].concat(tier > 1 ? [[0.75, 0.5, 0.25, 0.25], [0.75, 0.75, 0.25, 0.25]] : [[0.75, 0.5, 0.25, 0.5]]);
let ch; do { ch = P.map((_, i) => i).filter(() => rnd(0, 1)); } while ((ch.length !== tier && ch.length !== 2) || ch.reduce((a, i) => a + P[i][2] * P[i][3], 0) === ch.length / P.length);
const s = ch.reduce((a, i) => a + P[i][2] * P[i][3], 0) * 16, rot = rnd(0, 3), T = 170, m = 10;
const tourne = ([x, y, w, h]) => { let q = [x, y, w, h]; for (let i = 0; i < rot; i++) q = [1 - q[1] - q[3], q[0], q[3], q[2]]; return q; };
const fig = svg(T + 2 * m, T + 2 * m, `Carré partagé en ${P.length} parts qui n’ont pas toutes la même taille ; ${ch.length} ${ch.length > 1 ? 'parts sont coloriées' : 'part est coloriée'}. Chaque ligne de partage coupe un morceau en deux parties égales.`,
P.map((p, i) => { const [x, y, w, h] = tourne(p), c = ch.includes(i); return `<rect x="${f1(m + x * T)}" y="${f1(m + y * T)}" width="${f1(w * T)}" height="${f1(h * T)}" fill="${c ? C.b : 'none'}" fill-opacity="${c ? 0.35 : 0}" stroke="${C.t}" stroke-width="1.8"/>`; }).join(''));
const fr = (i) => fracTex(P[i][2] * P[i][3] * 16, 16);
return exo({
title: 'Fraction d\'une figure aux parts inégales', skill: 'Donner du sens à une fraction comme partage d\'une aire',
statement: `Le carré a été coupé en deux, puis l'un des morceaux en deux, et ainsi de suite. Les parts n'ont donc pas toutes la même taille.${fig}**Quelle fraction du carré est coloriée ?** *(fraction irréductible)*`,
answer: fracRep(s, 16), placeholder: 'Ex. : 5/8', hint1: 'Compter les parts coloriées ne suffit pas : elles n\'ont pas toutes la même aire.', hint2: 'Combien de fois la plus petite part tient-elle dans le carré entier ?',
solution: r`${ch.length > 1 ? 'Les parts coloriées représentent' : 'La part coloriée représente'} ${ch.map((i) => `$${fr(i)}$`).join(' et ')} du carré.${ch.length > 1 ? `\n\nEn réduisant au même dénominateur : $${ch.map(fr).join(' + ')} = ${fracTex(s, 16)}$.` : ''}

**Attention.** Répondre $${frac(ch.length, P.length)}$ serait une erreur : on ne peut compter les parts que si elles sont égales.`
});
};
const proceduresCalcul = () => {
const n = 4 * rnd(3, 24), J = {
'2{,}5': [2.5, [[r`${n} \times 2 + ${n} \div 2`, 'Deux fois le nombre, plus sa moitié.'], [r`${n} \times 10 \div 4`, r`$2{,}5$ est le quart de $10$.`], [r`${n} \times 5 \div 2`, r`$2{,}5$ est la moitié de $5$.`]], [[r`${n} \times 2 + 5`, r`$0{,}5$ fois le nombre n'est pas $5$.`], [r`${n} \times 25 \div 100`, r`$25 \div 100 = 0{,}25$ : on a multiplié par un nombre dix fois trop petit.`], [r`${n} \times 2 + ${n} \times 5`, r`On a multiplié par $7$ : le chiffre $5$ désigne $5$ dixièmes.`]]],
'0{,}75': [0.75, [[r`${n} - ${n} \div 4`, 'Le tout moins un quart : il reste trois quarts.'], [r`${n} \div 4 \times 3`, r`$0{,}75 = \frac{3}{4}$.`], [r`${n} \div 2 + ${n} \div 4`, 'Une moitié plus un quart font trois quarts.']], [[r`${n} \div 4`, r`C'est seulement un quart : on a multiplié par $0{,}25$.`], [r`${n} - 0{,}25`, r`On doit retirer un quart du nombre, et non $0{,}25$.`], [r`${n} \div 3 \times 4`, r`On a multiplié par $\frac{4}{3}$, le résultat dépasse $${n}$.`]]],
'0{,}25': [0.25, [[r`${n} \div 4`, r`$0{,}25 = \frac{1}{4}$.`], [r`${n} \div 2 \div 2`, 'La moitié de la moitié est un quart.'], [r`${n} \times 25 \div 100`, r`$0{,}25 = \frac{25}{100}$.`]], [[r`${n} \div 25`, r`Diviser par $25$, c'est multiplier par $0{,}04$.`], [r`${n} \times 4`, r`Multiplier par $0{,}25$ revient à diviser par $4$, pas à multiplier.`], [r`${n} \div 2 - 2`, 'On doit prendre la moitié de la moitié, et non retirer 2.']]],
'1{,}5': [1.5, [[r`${n} + ${n} \div 2`, 'Le nombre, plus sa moitié.'], [r`${n} \times 3 \div 2`, r`$1{,}5 = \frac{3}{2}$.`], [r`${n} \times 2 - ${n} \div 2`, 'Deux fois le nombre, moins sa moitié.']], [[r`${n} + 0{,}5`, r`On doit ajouter la moitié du nombre, et non $0{,}5$.`], [r`${n} \times 15`, r`$15$ est dix fois trop grand.`], [r`${n} + 5`, r`Le chiffre $5$ désigne $5$ dixièmes du nombre, et non $5$ unités.`]]]
}, k = pick(Object.keys(J)), [f, ju, fa] = J[k], v = net(n * f), ev = (t) => `$${t}$`, p = ([t, x]) => [ev(t), x];
return procedures({
titre: 'Multiplier par un décimal : comparer des procédures', sujet: r`Des élèves doivent calculer mentalement $${n} \times ${k}$. Chacun propose un calcul.`,
justes: ju.map(p), fausses: fa.map(p), indice: r`Écrivez $${k}$ comme une fraction simple, ou comme une somme.`, indice2: r`Le résultat attendu est $${nb(v)}$ : calculez chaque proposition.`
});
};
const rendreDecimal = () => {
const m = pick([3, 7, 9, 11, 13, 21]), D = m * pick([2, 4, 5, 8, 10, 20, 25, 40]);
return exo({
title: 'Rendre un quotient décimal', skill: 'Utiliser le critère des facteurs 2 et 5',
statement: r`**Quel est le plus petit entier $n$ strictement positif tel que $${r`\dfrac{n}{${D}}`}$ soit un nombre décimal ?**`, answer: String(m), placeholder: 'Un entier',
hint1: r`Décomposez $${D}$ en facteurs premiers.`, hint2: r`Une fraction irréductible est un nombre décimal si son dénominateur n'a pas d'autre facteur premier que $2$ et $5$.`,
solution: r`$${D} = ${m} \times ${D / m}$, et $${D / m}$ n'a pour facteurs premiers que $2$ ou $5$. En revanche, $${m}$ ne contient ni facteur $2$ ni facteur $5$.

Pour que la fraction simplifiée ait un dénominateur formé seulement de facteurs $2$ et $5$, il faut simplifier par $${m}$ : $n$ doit être un multiple de $${m}$. Le plus petit est $${m}$.

**Contrôle.** $${frac(m, D)} = ${frac(1, D / m)} = ${nb(m / D)}$.`
});
};
const partGlobale = () => {
const lire = () => { const d = pick([3, 4, 5, 6, 8]), k = rnd(1, d - 1); return [k / pgcd(k, d), d / pgcd(k, d)]; };
let a, b, n1, n2; do { a = lire(); b = lire(); n1 = a[1] * rnd(3, 10); n2 = b[1] * rnd(3, 10); } while (n1 === n2 || n1 < 16 || n2 < 16 || n1 > 32 || n2 > 32 || (a[0] === b[0] && a[1] === b[1]));
const s1 = n1 / a[1] * a[0], s2 = n2 / b[1] * b[0];
return exo({
title: 'Part globale de deux groupes', skill: 'Combiner des fractions de quantités différentes',
statement: r`Dans une école, $${frac(...a)}$ des $${n1}$ élèves de CM1 et $${frac(...b)}$ des $${n2}$ élèves de CM2 mangent à la cantine.

**Quelle fraction de l'ensemble de ces élèves mange à la cantine ?** *(fraction irréductible)*`,
answer: fracRep(s1 + s2, n1 + n2), placeholder: 'Ex. : 5/8', hint1: 'Les deux classes n\'ont pas le même effectif : revenez au nombre d\'élèves.', hint2: 'Calculez le nombre d\'élèves qui mangent à la cantine dans chaque classe, puis divisez le total par l\'effectif total.',
solution: r`CM1 : $${frac(...a)} \times ${n1} = ${s1}$ élèves. CM2 : $${frac(...b)} \times ${n2} = ${s2}$ élèves.

En tout, $${s1 + s2}$ élèves sur $${n1 + n2}$, soit $${frac(s1 + s2, n1 + n2)}${pgcd(s1 + s2, n1 + n2) > 1 ? ` = ${fracTex(s1 + s2, n1 + n2)}` : ''}$.

**Attention.** On n'additionne pas les deux fractions, et on ne prend pas leur moyenne : elles ne portent pas sur le même nombre d'élèves.`
});
};
const aDeux = () => {
let a, b; do { a = rnd(3, 40); b = rnd(4, 60); } while (a >= b || a * b % (a + b));
const [u, v, w] = pick([['Un premier robinet remplit un bassin en', 'minutes, un second robinet le remplit en', 'On ouvre les deux robinets ensemble. **En combien de minutes le bassin est-il rempli ?**'], ['Une photocopieuse imprime les livrets d\'une école en', 'minutes, une autre les imprime en', 'On utilise les deux machines ensemble. **En combien de minutes les livrets sont-ils imprimés ?**']]), t = a * b / (a + b);
return exo({
title: 'Travailler à deux : fraction par minute', skill: 'Raisonner sur la fraction faite en une minute',
statement: r`${u} $${a}$ ${v} $${b}$ minutes. Leur rythme est régulier.

${w}`, answer: rep(t), placeholder: 'Un entier (minutes)',
hint1: 'Quelle fraction du travail est faite en une minute par chacun des deux ?', hint2: 'Additionnez les deux fractions, puis cherchez combien de minutes donnent le travail entier.',
solution: r`En une minute, l'un fait $${frac(1, a)}$ du travail, l'autre $${frac(1, b)}$. Ensemble, cela fait $${frac(1, a)} + ${frac(1, b)} = ${frac(a + b, nb(a * b))} = ${fracTex(a + b, a * b)}$.

Il faut donc $${t}$ minutes.

**Contrôle.** C'est moins que $${a}$ minutes, le temps du plus rapide seul : c'est cohérent.`
});
};
const ajouterPareil = () => {
let p, q, k, n; do { p = rnd(1, 8); q = rnd(2, 9); k = rnd(2, 8); n = rnd(2, 12); } while (p >= q || pgcd(p, q) > 1 || p * k - n < 1);
const a = p * k - n, b = q * k - n;
return exo({
title: 'Ajouter un même nombre en haut et en bas', skill: 'Mettre en équation un problème de fractions',
statement: r`On ajoute un même entier $n$ au numérateur et au dénominateur de $${frac(a, b)}$. On obtient une fraction égale à $${frac(p, q)}$.

**Quelle est la valeur de $n$ ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Écrivez la nouvelle fraction avec $n$, puis l'égalité des produits en croix.`, hint2: r`Autre idée : l'écart entre le dénominateur et le numérateur ne change pas. Il vaut $${b - a}$.`,
solution: r`L'écart entre le dénominateur et le numérateur reste égal à $${b - a}$. Dans $${frac(p, q)}$, il vaut $${q - p}$ : la nouvelle fraction est donc $${frac(p * k, q * k)}$, obtenue en multipliant par $${k}$.

$${a} + n = ${p * k}$, donc $n = ${n}$. **Contrôle.** $${b} + ${n} = ${q * k}$.

Par une équation : $${q}(${a} + n) = ${p}(${b} + n)$ donne aussi $n = ${n}$.`
});
};
const virgule = () => {
let a, b; do { a = rnd(12, 98); b = rnd(12, 98); } while (a % 10 === 0 || b % 10 === 0 || a * b % 10 === 0); const i = rnd(0, 2), j = rnd(1, 3), x = net(a / 10 ** i), y = net(b / 10 ** j), p = net(a * b / 10 ** (i + j));
return exo({
title: 'Placer la virgule sans poser l\'opération', skill: 'Relier un produit de décimaux à un produit d\'entiers',
statement: r`On sait que $${a} \times ${b} = ${nb(a * b)}$.

**Sans poser d'opération, combien vaut $${nb(x)} \times ${nb(y)}$ ?**`, answer: rep(p), placeholder: 'Un nombre décimal',
hint1: r`Par quelle puissance de $10$ a-t-on divisé chaque facteur ?`, hint2: 'Contrôlez avec un ordre de grandeur : le résultat est-il plus grand ou plus petit que 1 ?',
solution: r`${i ? r`$${nb(x)} = ${a} \div ${nb(10 ** i)}$ et ` : ''}$${nb(y)} = ${b} \div ${nb(10 ** j)}$. Le produit est donc divisé par $${nb(10 ** (i + j))}$ : $${nb(a * b)} \div ${nb(10 ** (i + j))} = ${nb(p)}$.

**Contrôle.** $${nb(x)} \times ${nb(y)}$ est proche de $${nb(+x.toPrecision(1))} \times ${nb(+y.toPrecision(1))} = ${nb(+x.toPrecision(1) * +y.toPrecision(1))}$.`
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
'complement_crpe-02'(tier) {
return tire(tier, {
1: [combienDe, assembler, partsInegales], 2: [partsInegales, proceduresCalcul, () => prevoir(ELEVE_02)],
3: [() => analyser(ELEVE_02), () => juger(AFFIRM_02, 3), () => ordonner(pick(PREUVES_02)), proceduresCalcul, rendreDecimal], 4: [partGlobale, aDeux, ajouterPareil, () => juger(AFFIRM_02, 4), () => ordonner(pick(PREUVES_02))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-02"] = "af9d8d";
