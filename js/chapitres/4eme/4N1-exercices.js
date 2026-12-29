// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N1(tier = 1, mastery = 0) {
return this._h4_run('4N1', tier, mastery);
},
_h4_cfg4N1() {
const SIG = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif.";
const PRIO = "**Priorités opératoires** : parenthèses, puis puissances, puis multiplications et divisions (de gauche à droite), puis additions et soustractions.";
return {
bw: [3, 3, 3, 1],
h2: SIG,
patch: [
[/Produit de deux nombres|Quotient de deux nombres relatifs/, { h2: SIG, pre: '**Méthode.** On détermine le signe avec la règle des signes, puis on calcule le produit (ou le quotient) des distances à zéro.' }],
[/Carré d'un nombre négatif entre parenthèses/, { h1: 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris ce produit en gardant les parenthèses.', h2: '$(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Opposé d'un carré/, { h1: 'Sans parenthèses, l\'exposant ne porte que sur le nombre, pas sur le signe « $-$ ».', h2: 'Les puissances sont prioritaires : $-a^2 = -(a \\times a)$, alors que $(-a)^2 = (-a) \\times (-a)$.' }],
[/Facteur manquant/, { h1: 'Pour trouver un facteur manquant, on divise le produit par le facteur connu.', h2: `Si $a \\times x = b$ (avec $a \\neq 0$), alors $x = \\frac{b}{a}$. ${SIG}`, pre: '**Méthode.** On cherche le nombre qui, multiplié par le facteur connu, donne le produit : c\'est un quotient.' }],
[/Produit de trois nombres/, { h1: 'Avec trois facteurs : compte combien sont négatifs pour fixer le signe, puis multiplie les trois distances à zéro.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/Produit de quatre nombres/, { h1: 'Regroupe les facteurs deux par deux : chaque paire de facteurs négatifs donne un produit positif. Il ne reste qu\'à regarder s\'il reste un signe « $-$ » isolé.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/facteur nul/, { h2: 'Propriété : si l\'un des facteurs d\'un produit est nul, alors le produit est nul.' }],
[/Signe d'un produit/, { h1: 'Les facteurs sans signe « $-$ » n\'influencent pas le signe du produit : concentre-toi uniquement sur les facteurs précédés d\'un signe « $-$ ».', h2: 'Regroupe ces facteurs deux par deux et applique la règle des signes à chaque paire ; regarde ensuite s\'il reste un facteur seul à la fin.' }],
[/différence de deux produits/, { h1: 'Calcule séparément chacun des deux produits (attention aux signes), puis soustrais le second du premier.', h2: `Soustraire un nombre relatif, c'est ajouter son opposé : $a - (-b) = a + b$. ${PRIO}` }],
[/addition et produit/, { h1: 'Le produit est prioritaire sur l\'addition : calcule-le d\'abord, puis ajoute le premier nombre.', h2: `${PRIO} ${SIG}` }],
[/avec parenthèses/, { h1: 'Commence par la différence entre parenthèses, puis multiplie le résultat obtenu.', h2: `Soustraire un nombre, c'est ajouter son opposé. ${SIG}` }],
[/Somme de deux produits/, { h1: 'Calcule séparément les deux produits en appliquant la règle des signes, puis additionne les deux résultats.', h2: `Pour additionner deux nombres de signes contraires, on soustrait les distances à zéro et on garde le signe de celui qui a la plus grande distance à zéro. ${PRIO}` }],
[/Chaîne complexe/, { h1: 'Sépare l\'expression en deux blocs : la fraction d\'un côté, le produit de puissances de l\'autre. Pour chaque bloc, commence par le signe.', h2: `Puissances : $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. ${SIG}` }]
]
};
},
_h4_base4N1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['prod_two_neg', 'prod_neg_pos', 'quotient_rel', 'square_rel', 'missing_factor']);
if (subType === 'prod_two_neg') {
const a = this.randInt(2, 9);
const b = this.randInt(2, 9);
const ans = a * b;
return {
chapterId: '4N1',
tier: 1,
title: "Produit de deux nombres négatifs",
statement: `Calculer le produit suivant :\n$$P = (-${a}) \\times (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: "Les deux facteurs sont de même signe : le produit est positif. Multiplie ensuite les distances à zéro.",
solution: `$$(-${a}) \\times (-${b}) = +(${a} \\times ${b}) = ${ans}$$`
};
} else if (subType === 'prod_neg_pos') {
const a = this.randInt(2, 9);
const b = this.randInt(2, 9);
const ans = -(a * b);
const firstNeg = Math.random() > 0.5;
const expr = firstNeg ? `(-${a}) \\times (+${b})` : `(+${b}) \\times (-${a})`;
return {
chapterId: '4N1',
tier: 1,
title: "Produit de deux nombres de signes contraires",
statement: `Calculer le produit suivant :\n$$P = ${expr}$$`,
type: "exact",
answer: String(ans),
hint1: "Règle des signes : le produit de deux nombres de signes différents est TOUJOURS négatif.",
solution: `$$${expr} = -(${a} \\times ${b}) = ${ans}$$`
};
} else if (subType === 'quotient_rel') {
const b = this.randInt(2, 8);
const q = this.randInt(2, 9);
const a = b * q;
const bothNeg = Math.random() > 0.5;
const num = -a;
const den = bothNeg ? -b : b;
const ans = bothNeg ? q : -q;
return {
chapterId: '4N1',
tier: 1,
title: "Quotient de deux nombres relatifs",
statement: `Calculer le quotient suivant :\n$$Q = \\frac{${num}}{${den}}$$`,
type: "exact",
answer: String(ans),
hint1: `Pour un quotient, le signe se détermine comme pour un produit : ${bothNeg ? 'les deux nombres sont de même signe, le quotient est positif' : 'les deux nombres sont de signes contraires, le quotient est négatif'}.`,
solution: `$$Q = \\frac{${num}}{${den}} = ${ans}$$`
};
} else if (subType === 'square_rel') {
const par = Math.random() > 0.5, forme = this.randInt(0, 3), fd = (x) => this.formatDecimal(x);
const a = forme === 0 && Math.random() < 0.4 ? this.randChoice([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 20, 30, 40, 50]) : this.randInt(3, 12);
const c = this.roundNum(a * a), k = this.randInt(2, 30, [a, 2 * a, c, 2 * c]), moins = !par || Math.random() < 0.5;
const base = par ? `(-${fd(a)})` : fd(a), signe = par ? '' : '-';
const ans = forme === 3 ? (par ? -a : a) : forme === 1 ? (moins ? k - c : k + c) : par ? c : -c;
const PORTE = par ? 'Les parenthèses sont là : le carré porte aussi sur le signe $-$. Écris le produit des deux facteurs égaux.' : 'Il n\'y a pas de parenthèses autour du nombre et de son signe : le carré ne porte que sur le nombre, et le signe $-$ reste devant.';
const DOUBLE = 'Tu as multiplié par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.';
const carre = par ? `(-${fd(a)}) \\times (-${fd(a)}) = ${fd(c)}` : `${fd(a)} \\times ${fd(a)} = ${fd(c)}`;
const q = [
() => ({ s: `Calculer la valeur exacte du nombre suivant :\n$$C = ${signe}${base}^2$$`, r: par ? `$$C = ${carre}$$` : `On calcule d'abord le carré : $${carre}$. Le signe $-$ reste devant :\n$$C = -${fd(c)}$$`, f: [{ a: -ans, m: PORTE }, { a: 2 * a, m: DOUBLE }, { a: -2 * a, m: DOUBLE }] }),
() => ({ s: `Calculer la valeur exacte du nombre suivant :\n$$C = ${k} ${moins ? '-' : '+'} ${base}^2$$`, r: `Le carré est prioritaire : $${carre}$.\n$$C = ${k} ${moins ? '-' : '+'} ${c} = ${ans}$$`,
f: [{ a: moins ? k + c : k - c, m: par ? 'Calcule d\'abord le carré tout seul, en écrivant ses deux facteurs : quel est son signe ? Fais ensuite l\'opération écrite devant.' : 'Le carré est soustrait : relis le signe écrit devant lui, puis termine le calcul.' },
{ a: (k + (par ? (moins ? a : -a) : -a)) ** 2, m: 'Le carré est prioritaire et ne porte que sur le dernier nombre. Calcule-le avant de faire l\'opération écrite devant.' },
{ a: c, m: 'C\'est la valeur du carré. Il reste à faire l\'opération avec le premier nombre.' }, { a: moins ? k - 2 * a : k + 2 * a, m: DOUBLE }] }),
() => ({ s: `Calculer la valeur de $${signe}x^2$ pour $x = ${par ? -a : a}$.`, r: par ? `On remplace $x$ par $-${a}$, avec des parenthèses :\n$$x^2 = ${carre}$$` : `On remplace $x$ par $${a}$ : $x^2 = ${carre}$.\nLe signe $-$ est devant le carré :\n$$-x^2 = -${c}$$`, f: [{ a: -ans, m: par ? 'On remplace $x$ par un nombre négatif : il faut des parenthèses. Écris alors le produit des deux facteurs égaux.' : PORTE }, { a: 2 * a, m: DOUBLE }, { a: -2 * a, m: DOUBLE }] }),
() => ({ s: par ? `Quel nombre **négatif** a pour carré $${c}$ ?` : `Trouver le nombre **positif** $x$ tel que $-x^2 = -${c}$.`, r: par ? `$${carre}$ : le nombre négatif dont le carré est $${c}$ est $-${a}$.` : `Si $-x^2 = -${c}$, alors $x^2 = ${c}$. Or $${carre}$, et $x$ est positif.\n**Conclusion :** $x = ${a}$.`,
f: [{ a: -ans, m: 'Relis la condition écrite en gras dans l\'énoncé : ta réponse la respecte-t-elle ?' }, { a: c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }, { a: -c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }] })
][forme]();
return this._h4_Q('4N1', 1, {
title: par ? "Carré d'un nombre négatif entre parenthèses" : "Opposé d'un carré sans parenthèses",
statement: q.s, answer: String(ans),
hint1: forme === 3 ? 'Récite les carrés que tu connais, puis pense au signe demandé.' : par ? 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris les deux facteurs, chacun entre parenthèses.' : 'Sur quoi porte le carré : sur le nombre seul, ou sur le nombre et son signe ?',
hint2: forme === 1 ? 'Un carré se calcule avant une addition ou une soustraction.' : par ? 'Le produit de deux nombres négatifs est positif.' : `$-a^2$ est l'opposé de $a^2$ : on calcule d'abord le carré, puis on écrit le signe $-$ devant.`,
solution: q.r, fautes: q.f.filter((x) => Math.abs(x.a - ans) > 1e-9 && x.a !== 0).map((x) => ({ a: this.roundNum(x.a), m: x.m })), _v: { k: '4N1.carre' }
});
} else {
const a = this.randInt(2, 9);
const xVal = this.randInt(-8, 8, [0]);
const b = -a * xVal;
return {
chapterId: '4N1',
tier: 1,
title: "Facteur manquant avec des relatifs",
statement: `Trouver le nombre relatif $x$ vérifiant l'égalité :\n$$(-${a}) \\times x = ${b}$$`,
type: "exact",
answer: String(xVal),
hint1: `Divise le résultat par $-${a}$ : $x = \\frac{${b}}{-${a}}$.`,
solution: `$$x = \\frac{${b}}{-${a}} = ${xVal}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['prod_three', 'prod_four', 'prod_zero', 'sign_rule']);
if (subType === 'prod_three') {
const a = this.randInt(-5, -2);
const b = this.randInt(-4, -2);
const c = this.randChoice([this.randInt(-4, -2), this.randInt(2, 5)]);
const ans = a * b * c;
const negCount = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0) + (c < 0 ? 1 : 0);
return {
chapterId: '4N1',
tier: 2,
title: "Produit de trois nombres relatifs",
statement: `Calculer le produit suivant :\n$$P = (${a}) \\times (${b}) \\times (${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Compte le nombre de facteurs négatifs ($${negCount}$). Comme ce nombre est ${negCount % 2 === 1 ? 'impair, le résultat est négatif' : 'pair, le résultat est positif'}.`,
solution: `1. Signe : il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''} : ce nombre est ${negCount % 2 === 1 ? 'impair, donc le produit est négatif' : 'pair, donc le produit est positif'}.\n2. Distances à zéro : $${Math.abs(a)} \\times ${Math.abs(b)} \\times ${Math.abs(c)} = ${Math.abs(ans)}$.\n$$P = ${ans}$$`
};
} else if (subType === 'prod_four') {
let a, b, c, d;
do {
a = this.randChoice([-2, -3, 2, 3]);
b = this.randChoice([-2, -3, 2, 3]);
c = this.randChoice([-2, -3, 2, 3]);
d = this.randChoice([-2, -3, 2, 3]);
} while (a > 0 && b > 0 && c > 0 && d > 0);
const ans = a * b * c * d;
const negCount = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0) + (c < 0 ? 1 : 0) + (d < 0 ? 1 : 0);
return {
chapterId: '4N1',
tier: 2,
title: "Produit de quatre nombres relatifs",
statement: `Calculer le produit suivant :\n$$P = (${a}) \\times (${b}) \\times (${c}) \\times (${d})$$`,
type: "exact",
answer: String(ans),
hint1: `Il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''}. Un nombre ${negCount % 2 === 0 ? 'pair de facteurs négatifs donne un signe +' : 'impair donne un signe -'}.`,
solution: `Il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''} : ce nombre est ${negCount % 2 === 0 ? 'pair, donc le produit est positif' : 'impair, donc le produit est négatif'}.\nOn multiplie les distances à zéro :\n$$${Math.abs(a)} \\times ${Math.abs(b)} \\times ${Math.abs(c)} \\times ${Math.abs(d)} = ${Math.abs(ans)}$$\nDonc $P = ${ans}$.`
};
} else if (subType === 'prod_zero') {
const a = this.randInt(-9, -2);
const b = this.randInt(3, 8);
const c = this.randInt(-7, -3);
const e = this.randInt(-9, 9);
return {
chapterId: '4N1',
tier: 2,
title: "Produit comportant un facteur nul",
statement: `Calculer l'expression suivante :\n$$A = (${a}) \\times (${b}) \\times 0 \\times (${c})${e ? (e < 0 ? ` - ${-e}` : ` + ${e}`) : ''}$$`,
type: "exact",
answer: String(e),
hint1: "Regarde tous les facteurs du produit avant de commencer à calculer.",
solution: `Le produit comporte le facteur $0$ : il est égal à $0$.\n$$A = ${e ? (e < 0 ? `0 - ${-e} = ${e}` : `0 + ${e} = ${e}`) : '0'}$$`
};
} else {
const nbNeg = this.randInt(3, 26);
const nbPos = this.randInt(4, 18);
const isPair = nbNeg % 2 === 0;
const ans = isPair ? "positif" : "négatif";
const other = isPair ? "négatif" : "positif";
const opts = this.shuffle(["positif", "négatif", "nul", "on ne peut pas savoir"]);
return {
chapterId: '4N1',
tier: 2,
title: "Signe d'un produit de nombreux facteurs",
statement: `Un produit est composé de $${nbNeg}$ facteurs négatifs non nuls et de $${nbPos}$ facteurs positifs.\n**Quel est le signe du résultat ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: `Seul le nombre de facteurs négatifs compte ($${nbNeg}$). $${nbNeg}$ est-il pair ou impair ?`,
solution: `Il y a $${nbNeg}$ facteurs négatifs. Comme $${nbNeg}$ est un nombre **${isPair ? 'pair' : 'impair'}**, le résultat est **${ans}**.`
};
}
} else if (t === 3) {
const subType = this.randChoice(['prod_sub_prod', 'add_prod', 'par_mult', 'prod_add_prod']);
if (subType === 'prod_sub_prod') {
const a = this.randInt(-8, -2);
const b = this.randInt(3, 7);
const c = this.randInt(-6, -2);
const d = this.randInt(-5, -2);
const prod1 = a * b;
const prod2 = c * d;
const ans = prod1 - prod2;
return {
chapterId: '4N1',
tier: 3,
title: "Priorités opératoires : différence de deux produits",
statement: `Calculer l'expression numérique suivante :\n$$E = (${a}) \\times ${b} - (${c}) \\times (${d})$$`,
type: "exact",
answer: String(ans),
hint1: "La multiplication est prioritaire sur la soustraction. Calcule d'abord les deux produits séparément.",
solution: `1. Premier produit : $(${a}) \\times ${b} = ${prod1}$.\n2. Deuxième produit : $(${c}) \\times (${d}) = ${prod2}$.\n3. Différence finale :\n$$E = ${prod1} - (${prod2}) = ${ans}$$`
};
} else if (subType === 'add_prod') {
let a, b, c;
do {
a = this.randInt(-15, 15, [0]);
b = this.randInt(-6, 6, [0, 1, -1]);
c = this.randInt(-5, 5, [0, 1, -1]);
} while (a > 0 && b > 0 && c > 0);
const ans = a + b * c;
return {
chapterId: '4N1',
tier: 3,
title: "Priorités opératoires : addition et produit relatif",
statement: `Calculer l'expression numérique suivante :\n$$F = ${a} + (${b}) \\times (${c})$$`,
type: "exact",
answer: String(ans),
hint1: `La multiplication est prioritaire : calcule d'abord $(${b}) \\times (${c}) = ${b * c}$.`,
solution: `$$F = ${a} + (${b * c}) = ${ans}$$`
};
} else if (subType === 'par_mult') {
const a = this.randInt(-8, -1);
const b = this.randInt(2, 9);
const c = this.randInt(-5, -2);
const parVal = a - b;
const ans = parVal * c;
return {
chapterId: '4N1',
tier: 3,
title: "Priorités opératoires avec parenthèses",
statement: `Calculer l'expression numérique suivante :\n$$G = (${a} - ${b}) \\times (${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord l'opération entre parenthèses : $${a} - ${b} = ${parVal}$.`,
solution: `1. Parenthèse : $${a} - ${b} = ${parVal}$.\n2. Produit : $(${parVal}) \\times (${c}) = ${ans}$.`
};
} else {
const a = this.randInt(-6, -2);
const b = this.randInt(-5, -2);
const c = this.randInt(-4, -2);
const d = this.randInt(2, 6);
const ans = a * b + c * d;
return {
chapterId: '4N1',
tier: 3,
title: "Somme de deux produits signés",
statement: `Calculer l'expression numérique suivante :\n$$H = (${a}) \\times (${b}) + (${c}) \\times ${d}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule les deux produits : $(${a}) \\times (${b}) = ${a * b}$ et $(${c}) \\times ${d} = ${c * d}$.`,
solution: `$$H = (${a * b}) + (${c * d}) = ${ans}$$`
};
}
} else {
const rel = (v) => (v < 0 ? `(${v})` : `${v}`);
let q1, q2, p1, p2, p3, Q;
do {
Q = this.randInt(-9, 9, [0, 1, -1]);
q1 = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
q2 = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 10, 15]);
p1 = this.randChoice([-10, -9, -8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 9, 10]);
p2 = this.randChoice([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
p3 = (Q * q1 * q2) / (p1 * p2);
} while (!Number.isInteger(p3) || Math.abs(p3) < 2 || Math.abs(p3) > 15 || (p1 < 0) + (p2 < 0) + (p3 < 0) === 0);
const numVal = p1 * p2 * p3;
const denVal = q1 * q2;
const base = this.randChoice([-4, -3, -2, 2, 3]);
const n = base === -4 || base === 3 ? 2 : this.randChoice([2, 3]);
const m = this.randInt(2, 5);
const powerVal = Math.pow(base, n) * Math.pow(-1, m);
const op = this.randChoice(['+', '-']);
const ans = op === '+' ? Q + powerVal : Q - powerVal;
const numStr = `${rel(p1)} \\times ${rel(p2)} \\times ${rel(p3)}`;
const denStr = `${rel(q1)} \\times ${rel(q2)}`;
const powerPart = `${rel(base)}^${n} \\times (-1)^${m}`;
const textExpr = `\\frac{${numStr}}{${denStr}} ${op} ${powerPart}`;
return {
chapterId: '4N1',
tier: 4,
title: "Défi : Chaîne complexe de relatifs avec puissances et quotient",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$A = ${textExpr}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule la fraction en conservant l'égalité complète : $\\frac{${numStr}}{${denStr}} = \\frac{${numVal}}{${denVal}} = ${Q}$. Puis calcule le terme avec puissances : $${powerPart} = ${powerVal}$.`,
solution: `$$A = ${textExpr} = \\frac{${numVal}}{${denVal}} ${op} ${rel(powerVal)} = ${Q} ${op} ${rel(powerVal)} = ${ans}$$`
}; }
},
_h4_fams4N1(t) {
const Q = o => this._h4_Q('4N1', t, o);
const r = v => this._h4_r(v);
const fd = v => this.formatDecimal(v);
const H2_SIGNES = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif. On calcule ensuite le produit (ou le quotient) des distances à zéro.";
const H2_PRIO = "**Priorités opératoires** : on effectue d'abord les calculs entre parenthèses (ou crochets), ensuite les puissances, puis les multiplications et divisions de gauche à droite, et enfin les additions et soustractions de gauche à droite.";
const T = {
1: [
() => {
const a = this.randChoice([0.5, 0.2, 0.25, 1.5, 2.5, 0.1]) * this.randChoice([1, -1]);
const mult = { 0.5: [2, 4, 6, 8, 10, 12], 0.2: [5, 10, 15, 20], 0.25: [4, 8, 12, 16], 1.5: [2, 4, 6, 8], 2.5: [2, 4, 6], 0.1: [3, 7, 20, 30] }[Math.abs(a)];
const b = this.randChoice(mult) * (a > 0 ? -1 : this.randChoice([1, -1]));
const p = this.roundNum(a * b);
const same = (a < 0) === (b < 0);
return Q({
title: 'Produit de deux décimaux relatifs',
statement: `Calculer le produit suivant :\n$$P = ${r(a)} \\times ${r(b)}$$`,
answer: String(p),
hint1: 'Détermine d\'abord le signe du résultat, puis multiplie les distances à zéro.',
hint2: H2_SIGNES,
solution: `**Étape 1 (signe).** Les deux facteurs sont ${same ? 'de même signe' : 'de signes contraires'}, donc le produit est ${same ? 'positif' : 'négatif'}.\n**Étape 2 (distance à zéro).** $${fd(Math.abs(a))} \\times ${fd(Math.abs(b))} = ${fd(Math.abs(p))}$.\n**Conclusion :** $$P = ${r(a)} \\times ${r(b)} = ${fd(p)}$$`,
_v: { k: '4N1.prodDec', a, b }
});
},
() => {
const sd = this.randChoice([1, -1]);
const sq = sd > 0 ? -1 : this.randChoice([1, -1]);
const d = this.randInt(2, 12) * sd;
const qv = this.randInt(2, 12) * sq;
const n = d * qv;
const same = (n < 0) === (d < 0);
return Q({
title: 'Quotient de deux relatifs (énoncé en mots)',
statement: `Calculer le quotient de $${fd(n)}$ par $${fd(d)}$.`,
answer: String(qv),
hint1: `« Le quotient de $a$ par $b$ » s'écrit $\\frac{a}{b}$ : le premier nombre cité est au numérateur.`,
hint2: H2_SIGNES,
solution: `**Étape 1 (écriture).** Le quotient de $${fd(n)}$ par $${fd(d)}$ est $\\frac{${fd(n)}}{${fd(d)}}$.\n**Étape 2 (signe).** Les deux nombres sont ${same ? 'de même signe : le quotient est positif' : 'de signes contraires : le quotient est négatif'}.\n**Étape 3 (distance à zéro).** $${Math.abs(n)} \\div ${Math.abs(d)} = ${Math.abs(qv)}$.\n**Conclusion :** $$\\frac{${fd(n)}}{${fd(d)}} = ${qv}$$`,
_v: { k: '4N1.quotMots', n, d }
});
}
],
2: [
() => {
let a, b, c;
do {
a = this.randInt(2, 9) * this.randChoice([1, -1]);
b = this.randInt(2, 9) * this.randChoice([1, -1]);
c = this.randChoice([2, 3, 4, 5, 6]) * this.randChoice([1, -1]);
} while ((a * b) % c !== 0 || Math.abs(a * b / c) < 2 || (a > 0 && b > 0 && c > 0));
const v = a * b / c;
const nNeg = (a < 0) + (b < 0) + (c < 0);
return Q({
title: 'Quotient d\'un produit de relatifs',
statement: `Calculer :\n$$Q = \\frac{${r(a)} \\times ${r(b)}}{${fd(c)}}$$`,
answer: String(v),
hint1: 'Calcule d\'abord le produit au numérateur, puis divise par le dénominateur (ou compte directement les signes « $-$ »).',
hint2: `${H2_SIGNES} Dans un produit ou un quotient de plusieurs nombres, le résultat est négatif si le nombre de signes « $-$ » est impair.`,
solution: `**Étape 1 (numérateur).** $${r(a)} \\times ${r(b)} = ${a * b}$.\n**Étape 2 (division).** $\\frac{${a * b}}{${fd(c)}} = ${v}$ (il y a ${nNeg} signe${nNeg > 1 ? 's' : ''} « $-$ », nombre ${nNeg % 2 ? 'impair : résultat négatif' : 'pair : résultat positif'}).\n**Conclusion :** $$Q = ${v}$$`,
_v: { k: '4N1.quotProd', a, b, c }
});
},
() => {
if (Math.random() < 0.6) {
const forme = this.randChoice(['facteur', 'facteur', 'somme', 'somme', 'oppose', 'decimal', 'inverse']);
const a = forme === 'decimal' ? this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 20, 30]) : this.randChoice(forme === 'facteur' || forme === 'somme' ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 10]);
const k = forme === 'facteur' ? this.randInt(-5, 5, [-1, 0, 1]) : forme === 'somme' ? this.randInt(1, 20) : 0, moins = forme === 'somme' && Math.random() < 0.5;
const c = this.roundNum(-(a ** 3)), cube = `(-${fd(a)})^3`, T = (x) => this.formatDecimal(x, { text: true });
const expr = forme === 'facteur' ? `${k} \\times ${cube}` : forme === 'somme' ? `${k} ${moins ? '-' : '+'} ${cube}` : forme === 'oppose' ? `-${cube}` : cube;
const v = forme === 'inverse' ? -a : forme === 'facteur' ? k * c : forme === 'somme' ? (moins ? k - c : k + c) : forme === 'oppose' ? -c : c;
const avec = (x) => (forme === 'facteur' ? k * x : forme === 'somme' ? (moins ? k - x : k + x) : forme === 'oppose' ? -x : x);
const SIGNE = forme === 'decimal' ? 'Vérifie le signe du cube : écris les trois facteurs égaux, puis compte ceux qui sont négatifs.' : 'Vérifie les signes en deux temps : d\'abord celui du cube, en écrivant ses trois facteurs, puis celui du calcul complet.';
return Q({
title: 'Cube d\'un nombre négatif',
statement: forme === 'inverse' ? `On cherche un nombre relatif dont le cube est égal à $${c}$.\n**Quel est ce nombre ?**` : `Calculer :\n$$C = ${expr}$$`,
answer: T(v),
hint1: forme === 'inverse' ? 'Un nombre et son cube ont-ils toujours le même signe ? Essaie avec un nombre positif, puis avec un nombre négatif.' : forme === 'decimal' ? 'Écris la puissance comme un produit de 3 facteurs égaux, puis compte les facteurs négatifs.' : 'La puissance est prioritaire : calcule d\'abord le cube, à part, puis termine le calcul.',
hint2: forme === 'inverse' ? 'Le cube d\'un nombre est le produit de trois facteurs égaux à ce nombre. Cherche d\'abord un entier positif dont le cube a la bonne distance à zéro.' : 'Un produit de facteurs négatifs est **positif** si le nombre de facteurs est **pair**, **négatif** s\'il est **impair**. Ici, le cube a trois facteurs égaux.',
solution: forme === 'inverse'
? `**Étape 1 (signe).** Le cube est négatif : le nombre cherché est négatif, car un produit de trois facteurs positifs est positif.\n**Étape 2.** $${a} \\times ${a} \\times ${a} = ${a ** 3}$, donc $(-${a})^3 = ${c}$.\n**Conclusion :** le nombre cherché est $-${a}$.`
: `**Étape 1 (cube).** $${cube} = (-${fd(a)}) \\times (-${fd(a)}) \\times (-${fd(a)}) = ${this.formatThousands(c).includes('.') ? fd(c) : this.formatThousands(c)}$ : trois facteurs négatifs, nombre impair, donc le cube est négatif.\n${forme === 'decimal' ? '' : `**Étape 2.** $${forme === 'facteur' ? `${k} \\times (${this.formatThousands(c)})` : forme === 'somme' ? `${k} ${moins ? '-' : '+'} (${this.formatThousands(c)})` : `-(${this.formatThousands(c)})`} = ${this.formatThousands(v)}$${forme === 'oppose' ? ' : c\'est l\'opposé du cube' : ''}.\n`}**Conclusion :** $$C = ${Number.isInteger(v) ? this.formatThousands(v) : fd(v)}$$`,
fautes: (forme === 'inverse' ? [
{ a: T(a), m: 'Calcule le cube de ta réponse : trois facteurs positifs donnent-ils un produit négatif ?' },
{ a: [T(c / 3)].filter(() => a % 3 === 0), m: 'Tu as divisé par $3$. On cherche un nombre écrit trois fois comme facteur, pas comme terme d\'une somme.' }
] : [
{ a: T(avec(-c)), m: SIGNE },
{ a: [T(avec(-3 * a)), T(avec(3 * a))], m: a === 3 ? 'Tu as pris $3 \\times 3$ à la place du cube : cela ne fait que deux facteurs. Le cube est un produit de trois facteurs égaux.' : 'Tu as remplacé le cube par une multiplication par $3$. Le cube est un produit de trois facteurs égaux.' },
{ a: [T(avec(a * a)), T(avec(-a * a))].filter(() => a !== 3), m: 'Compte les facteurs : avec deux facteurs égaux, on obtient le carré. Ici, l\'exposant est $3$.' },
...(forme === 'facteur' ? [{ a: [T((k * a) ** 3), T(-((k * a) ** 3))], m: `L'exposant porte seulement sur la parenthèse : le nombre $${k}$ n'est pas élevé au cube.` }] : []),
...(forme === 'somme' ? [{ a: T((moins ? k + a : k - a) ** 3), m: 'La puissance est prioritaire : on calcule le cube avant d\'ajouter ou de soustraire.' }] : []),
...(forme === 'decimal' ? [{ a: [10, 100, 0.1].flatMap((z) => [T(this.roundNum(c * z)), T(this.roundNum(-c * z))]), m: a < 1 ? 'Vérifie la place de la virgule : chacun des trois facteurs a un chiffre après la virgule.' : 'Compte les zéros : chacun des trois facteurs se termine par un zéro.' }] : [])
]).map((f) => ({ a: [].concat(f.a).filter((x) => x !== T(v)), m: f.m })).filter((f) => f.a.length),
_v: { k: '4N1.cube' }
});
}
const cube = Math.random() < 0.6;
const a = cube ? this.randChoice([2, 3, 4, 5, 6, 10]) : 1;
const n = cube ? 3 : this.randInt(5, 20);
const v = Math.pow(-a, n);
const expr = cube ? `(-${a})^3` : `(-1)^{${n}}`;
return Q({
title: cube ? 'Cube d\'un nombre négatif' : 'Puissance de $-1$',
statement: `Calculer :\n$$C = ${expr}$$`,
answer: String(v),
hint1: `Écris la puissance comme un produit de ${n} facteurs égaux, puis compte les facteurs négatifs.`,
hint2: 'Un produit de facteurs négatifs est **positif** si le nombre de facteurs est **pair**, **négatif** s\'il est **impair**.',
solution: cube
? `**Étape 1.** $(-${a})^3 = (-${a}) \\times (-${a}) \\times (-${a})$ : trois facteurs négatifs, nombre impair, donc le résultat est négatif.\n**Étape 2.** $${a} \\times ${a} \\times ${a} = ${a * a * a}$.\n**Conclusion :** $$C = ${v}$$`
: `$(-1)^{${n}}$ est le produit de $${n}$ facteurs égaux à $-1$. Comme $${n}$ est ${n % 2 ? 'impair' : 'pair'}, le résultat est ${n % 2 ? 'négatif' : 'positif'}.\n**Conclusion :** $$C = ${v}$$`,
_v: { k: '4N1.puis', a, n }
});
}
],
3: [
() => {
let a, b, c, d;
do {
a = this.randInt(-12, 12, [0]);
b = this.randInt(2, 9) * this.randChoice([1, -1]);
c = this.randInt(2, 9) * this.randChoice([1, -1]);
d = this.randInt(2, 6) * this.randChoice([1, -1]);
} while (c === d || (b * c) % d !== 0 || (a > 0 && b > 0 && c > 0 && d > 0));
const p = b * c, qd = p / d, v = a - qd;
return Q({
title: 'Enchaînement : soustraction, produit et quotient',
statement: `Calculer en respectant les priorités opératoires :\n$$E = ${fd(a)} - ${r(b)} \\times ${r(c)} \\div ${r(d)}$$`,
answer: String(v),
hint1: 'La soustraction attend : effectue d\'abord la multiplication puis la division, de gauche à droite.',
hint2: H2_PRIO,
solution: `**Étape 1 (produit).** $${r(b)} \\times ${r(c)} = ${p}$.\n**Étape 2 (quotient).** $${r(p)} \\div ${r(d)} = ${qd}$.\n**Étape 3 (soustraction).** $${fd(a)} - ${r(qd)} = ${v}$.\n**Conclusion :** $$E = ${v}$$`,
_v: { k: '4N1.chaine', a, b, c, d }
});
},
() => {
const T0 = this.randInt(-2, 9, [0]);
const b = this.randInt(1, 3);
const n = this.randInt(3, 6);
const v = T0 + n * -b;
const city = this.randChoice(['Briançon', 'Chamonix', 'Strasbourg', 'Besançon', 'Clermont-Ferrand']);
return Q({
title: 'Problème : baisse de température',
statement: `À ${city}, à 18 h, la température est de $${fd(T0)}$ °C. Elle baisse ensuite de $${b}$ °C par heure pendant $${n}$ heures.\n**Quelle est la température (en °C) au bout de ces ${n} heures ?**`,
answer: String(v),
hint1: `Une baisse de ${b} °C par heure correspond à une variation de $-${b}$ à chaque heure : calcule la variation totale, puis ajoute-la à la température de départ.`,
hint2: `Variation totale = (nombre d'heures) $\\times$ (variation par heure). ${H2_SIGNES}`,
solution: `**Étape 1 (variation totale).** $${n} \\times (-${b}) = ${-n * b}$ : la température baisse de $${n * b}$ °C.\n**Étape 2 (température finale).** $${fd(T0)} + (${-n * b}) = ${v}$.\n**Conclusion :** au bout de ${n} heures, il fait $${v}$ °C.`,
_v: { k: '4N1.temp', T0, b, n }
});
},
() => {
let a, b, c, d;
do {
a = this.randInt(-15, 15, [0]); b = this.randInt(-15, 15, [0]);
c = this.randInt(-9, 9, [0]); d = this.randInt(-9, 9, [0]);
} while (Math.abs(c - d) < 2 || (a - b) === 0 || (a - b) % (c - d) !== 0 || Math.abs((a - b) / (c - d)) < 2 || (a > 0 && b > 0 && c > 0 && d > 0));
const nu = a - b, de = c - d, v = nu / de;
return Q({
title: 'Quotient de deux différences',
statement: `Calculer :\n$$F = \\frac{${fd(a)} - ${r(b)}}{${fd(c)} - ${r(d)}}$$`,
answer: String(v),
hint1: 'Le trait de fraction joue le rôle de parenthèses : calcule séparément le numérateur et le dénominateur.',
hint2: `Soustraire un nombre, c'est ajouter son opposé : $a - (-b) = a + b$. ${H2_SIGNES}`,
solution: `**Étape 1 (numérateur).** $${fd(a)} - ${r(b)} = ${nu}$.\n**Étape 2 (dénominateur).** $${fd(c)} - ${r(d)} = ${de}$.\n**Étape 3 (quotient).** $\\frac{${nu}}{${de}} = ${v}$.\n**Conclusion :** $$F = ${v}$$`,
_v: { k: '4N1.quotDiff', a, b, c, d }
});
}
],
4: [
() => {
let a, b, c, d, e, inner, v;
do {
a = this.randInt(-20, 20, [0]); b = this.randInt(2, 6) * this.randChoice([1, -1]);
c = this.randInt(-8, 8, [0]); d = this.randInt(-8, 8, [0]);
e = this.randInt(2, 7) * this.randChoice([1, -1]);
inner = a - b * (c - d); v = inner / e;
} while (c === d || !Number.isInteger(v) || v === 0 || (a > 0 && b > 0 && c > 0 && d > 0 && e > 0));
return Q({
title: 'Défi : expression avec crochets',
statement: `Calculer en détaillant les étapes :\n$$G = \\left[${fd(a)} - ${r(b)} \\times (${fd(c)} - ${r(d)})\\right] \\div ${r(e)}$$`,
answer: String(v),
hint1: 'Travaille de l\'intérieur vers l\'extérieur : parenthèses, puis produit, puis le crochet, et enfin la division.',
hint2: H2_PRIO,
solution: `**Étape 1 (parenthèses).** $${fd(c)} - ${r(d)} = ${c - d}$.\n**Étape 2 (produit).** $${r(b)} \\times ${r(c - d)} = ${b * (c - d)}$.\n**Étape 3 (crochet).** $${fd(a)} - ${r(b * (c - d))} = ${inner}$.\n**Étape 4 (division).** $${r(inner)} \\div ${r(e)} = ${v}$.\n**Conclusion :** $$G = ${v}$$`,
_v: { k: '4N1.crochets', a, b, c, d, e }
});
},
() => {
let vals, s;
do {
vals = Array.from({ length: 5 }, () => this.randInt(-9, 4));
s = vals.reduce((x, y) => x + y, 0);
} while (s % 5 !== 0 || s >= 0);
const m = s / 5;
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
return Q({
title: 'Problème : moyenne de températures relatives',
statement: `Températures relevées à 7 h une semaine d'hiver (en °C) :\n\n${jours.map((j, i) => `${j} : $${fd(vals[i])}$`).join(' ; ')}.\n\n**Calculer la température moyenne (en °C) sur ces cinq jours.**`,
answer: String(m),
hint1: 'Additionne les cinq températures (regroupe les positives d\'un côté, les négatives de l\'autre), puis divise la somme par le nombre de jours.',
hint2: `Moyenne = (somme des valeurs) $\\div$ (nombre de valeurs). Le quotient d'un nombre négatif par un nombre positif est négatif.`,
solution: `**Étape 1 (somme).** $${vals.map((v, i) => (i ? (v < 0 ? `- ${-v}` : `+ ${v}`) : fd(v))).join(' ')} = ${s}$.\n**Étape 2 (division).** $${s} \\div 5 = ${m}$.\n**Conclusion :** la température moyenne est $${m}$ °C.`,
_v: { k: '4N1.moyTemp', vals }
});
},
() => {
const a = this.randInt(2, 4), b = this.randInt(2, 7), c = this.randInt(-9, 9, [0]);
const x = this.randInt(-5, -2);
const v = a * x * x - b * x + c;
const cs = c < 0 ? `- ${-c}` : `+ ${c}`;
return Q({
title: 'Défi : valeur d\'une expression pour un nombre négatif',
statement: `Calculer la valeur de l'expression $A = ${a}x^2 - ${b}x ${cs}$ pour $x = ${x}$.`,
answer: String(v),
hint1: `Remplace chaque $x$ par $(${x})$ **avec des parenthèses**, puis respecte les priorités : le carré d'abord.`,
hint2: `Le carré d'un nombre négatif est positif : $(${x})^2 = (${x}) \\times (${x})$. De même, $-${b} \\times (${x})$ est le produit de deux nombres négatifs. Les puissances passent avant les multiplications.`,
solution: `**Étape 1 (substitution).** $A = ${a} \\times (${x})^2 - ${b} \\times (${x}) ${cs}$.\n**Étape 2 (carré).** $(${x})^2 = ${x * x}$, donc $${a} \\times ${x * x} = ${a * x * x}$.\n**Étape 3 (produit).** $-${b} \\times (${x}) = ${-b * x}$.\n**Étape 4 (somme).** $${a * x * x} + ${-b * x} ${cs} = ${v}$.\n**Conclusion :** pour $x = ${x}$, $A = ${v}$.`,
_v: { k: '4N1.subst', a, b, c, x }
});
}
]
};
return T[t];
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
erreur_4N1() {
const a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5);
const v1 = Math.random() < 0.5;
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'signe d\'un produit', intro: calculDe(), fausse: v1 ? 2 : 3,
lignes: [`$(-${a}) \\times ${b} \\times (-${c})$`, `$= ${v1 ? '' : '-'}${a * b} \\times (-${c})$`, `$= -${a * b * c}$`],
pourquoi: v1 ? 'Le produit d\'un nombre négatif par un nombre positif est **négatif**.' : 'Le produit de deux nombres négatifs est **positif**.',
correction: `$-${a * b} \\times (-${c}) = ${a * b * c}$. Deux facteurs négatifs : le produit est positif.`,
demande: NOMBRE, reponse: a * b * c,
indice: 'Compte les facteurs négatifs.', indice2: 'Traite le signe d\'abord, puis les distances à zéro, étape par étape.'
};
}
return {
type: 'calcul', sujet: 'signe d\'un produit', intro: calculDe(), fausse: v1 ? 2 : 3,
lignes: v1 ? [`$(-${a}) \\times (-${b}) \\times (-${c})$`, `$= -${a * b} \\times (-${c})$`, `$= ${a * b * c}$`]
: [`$(-${a}) \\times (-${b}) \\times (-${c})$`, `$= ${a * b} \\times (-${c})$`, `$= ${a * b * c}$`],
pourquoi: v1 ? 'Le produit de deux nombres négatifs est **positif**.' : 'Le produit d\'un nombre positif par un nombre négatif est **négatif**.',
correction: `$${a * b} \\times (-${c}) = -${a * b * c}$. Trois facteurs négatifs : le produit est négatif.`,
demande: NOMBRE, reponse: -a * b * c,
indice: 'Compte les facteurs négatifs.', indice2: 'Traite le signe d\'abord, puis les distances à zéro, étape par étape.'
};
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
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const liste = G.atelier.liste;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const ligne = G.atelierFigures.ligne;
const fleche = G.atelierFigures.fleche;
const point = G.atelierFigures.point;
const T = G.atelierFigures.T;
const som = (l) => l.reduce((s, x) => s + x, 0), prod = (l) => l.reduce((s, x) => s * x, 1);
const x2 = (l) => l.map(par).join(' \\times ');
const S = (n) => String(n);
const net = (...l) => new Set(l).size === l.length;
const lus = (t) => (t.replace(/- /g, '~ ').match(/-?\d+(?:\{,\}\d+)?/g) || []).map((x) => Number(x.replace('{,}', '.')));
const SOMME = 'Tu as additionné les deux nombres. Ici, le signe est $\\times$ : on multiplie les distances à zéro.';
const MEME = 'Les distances à zéro sont bien calculées. Regarde les signes des deux nombres : sont-ils les mêmes ou sont-ils contraires ?';
const PAIR = 'Compte les facteurs négatifs : leur nombre est-il pair ou impair ? Vérifie ensuite le signe de ta réponse.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4N1(q, o) {
if (q.fautes && /^Cube d'un nombre négatif|^Carré d'un nombre négatif|^Opposé d'un carré/.test(q.title)) return [];
const s = q.statement, N = lus(s), [a, b, c, d, e] = N, v = Number(String(q.answer).replace(',', '.')), D = (x) => o.decimal(x, 4);
switch (q.title) {
case 'Produit de deux décimaux relatifs': case 'Produit de deux nombres négatifs': case 'Produit de deux nombres de signes contraires': case 'Multiplication de deux relatifs':
return [{ a: D(-a * b), m: MEME }, { a: [D(a + b), D(Math.abs(a) + Math.abs(b)), D(-Math.abs(a) - Math.abs(b))], m: SOMME }]
.concat(/décimaux/.test(q.title) ? [{ a: [D(a * b * 10), D(a * b / 10), D(-a * b * 10), D(-a * b / 10)], m: 'Vérifie la place de la virgule : compare ton résultat avec un calcul approché.' }] : []);
case 'Quotient de deux relatifs (énoncé en mots)': case 'Quotient de deux nombres relatifs':
return [{ a: D(-v), m: 'La division est juste, mais pas le signe. Pour un quotient, la règle des signes est la même que pour un produit.' },
{ a: [D(a * b), D(-a * b)], m: 'Tu as multiplié les deux nombres. Un quotient est le résultat d\'une division.' },
{ a: [D(a - b), D(a + b)], m: 'Tu as additionné ou soustrait. Un quotient est le résultat d\'une division.' }];
case 'Facteur manquant avec des relatifs':
return [{ a: D(-v), m: 'La distance à zéro est bonne. Pour le signe, remplace $x$ par ta réponse et calcule le produit : obtient-on le bon signe ?' },
{ a: [D(b - a), D(b + a)], m: 'Dans l\'égalité, $x$ est multiplié par un nombre. Pour le retrouver, on divise : on n\'ajoute pas et on ne soustrait pas.' },
{ a: [D(a * b), D(-a * b)], m: 'Tu as multiplié les deux nombres de l\'énoncé. Le second est déjà le résultat du produit : on le divise par le facteur connu.' }];
case 'Carré d\'un nombre négatif entre parenthèses':
return [{ a: D(-v), m: 'Les parenthèses sont là : le carré porte aussi sur le signe $-$. Écris le produit des deux facteurs égaux.' },
{ a: [D(2 * a), D(-2 * a)], m: 'Tu as multiplié par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.' }];
case 'Opposé d\'un carré sans parenthèses':
return [{ a: D(-v), m: 'Il n\'y a pas de parenthèses : le carré ne porte que sur le nombre, et le signe $-$ reste devant.' },
{ a: [D(2 * a), D(-2 * a)], m: 'Tu as multiplié par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.' }];
case 'Produit de trois nombres relatifs': case 'Produit de quatre nombres relatifs':
return [{ a: D(-v), m: PAIR }, { a: [D(v / N[N.length - 1]), D(-v / N[N.length - 1])], m: 'As-tu oublié un facteur ? Recompte-les : il faut les multiplier tous.' },
{ a: [D(som(N)), D(som(N.map(Math.abs)))], m: 'Tu as additionné les facteurs. Ici, tous les signes d\'opération sont des $\\times$.' }];
case 'Produit comportant un facteur nul': {
const k = N.indexOf(0), P = N.slice(0, k + 2), t = v, p = prod(P.filter((x) => x));
return [{ a: [D(p + t), D(-p + t), ...(t ? [D(p), D(-p)] : [])], m: 'Un des facteurs du produit est $0$. Que devient un nombre quand on le multiplie par $0$ ?' }]
.concat(t ? [{ a: '0', m: 'C\'est la valeur du produit. L\'expression ne s\'arrête pas là : il reste une opération.' }, { a: D(-t), m: 'Relis le signe du dernier nombre de l\'expression.' }] : []);
}
case 'Signe d\'un produit de nombreux facteurs':
return [{ a: 'nul', m: 'Un produit n\'est nul que si l\'un de ses facteurs est égal à $0$. Ici, aucun facteur n\'est nul.' },
{ a: /savoir/, m: 'On n\'a pas besoin de connaître les facteurs : compter ceux qui ont un signe $-$ suffit pour répondre.' },
{ a: /^(positif|négatif)$/, m: 'Seuls les facteurs qui ont un signe $-$ comptent. Regroupe-les deux par deux : en reste-t-il un tout seul ?' }];
case 'Quotient d\'un produit de relatifs':
return [{ a: D(-v), m: 'Le calcul est bon, mais pas le signe. Compte les nombres négatifs, au numérateur et au dénominateur.' },
{ a: [D(a * b), D(-a * b)], m: 'C\'est le numérateur, au signe près. Il reste à diviser par le dénominateur.' },
{ a: D((a + b) / c), m: 'Au numérateur, tu as additionné les deux nombres : le signe est $\\times$.' }];
case 'Puissance de $-1$': {
const n = b;
return [{ a: D(-v), m: `Écris cette puissance comme un produit de $${n}$ facteurs négatifs. Ce nombre de facteurs est-il pair ou impair ?` },
{ a: [D(-n), D(n)], m: `Une puissance n'est pas une multiplication par l'exposant : écris ici un produit de $${n}$ facteurs égaux.` }];
}
case 'Cube d\'un nombre négatif':
return [{ a: D(-v), m: PAIR }, { a: Math.abs(a) === 3 ? [] : [D(a * a), D(-a * a)], m: 'C\'est le carré, au signe près. Le cube a un facteur de plus.' },
{ a: [D(3 * a), D(-3 * a)], m: 'Tu as multiplié par $3$. Le cube est un produit de trois facteurs égaux.' }];
case 'Trouver l\'erreur : signe d\'un produit':
return [{ a: '1', m: 'La ligne $1$ est le calcul de départ : il n\'y a encore rien à vérifier.' },
{ a: v === 3 ? '2' : '3', m: v === 3 ? 'Cette ligne est juste : le premier produit a le bon signe. Vérifie le passage à la ligne suivante.' : 'Une erreur a été faite plus tôt. Vérifie d\'abord le signe du premier produit.' }];
case 'Corriger l\'erreur : signe d\'un produit':
return [{ a: D(-v), m: 'C\'est le résultat du calcul faux. Reprends les signes ligne par ligne, en comptant les facteurs négatifs.' }];
case 'Problème : baisse de température': {
const [t, k, h] = N.slice(1);
return [{ a: D(t + k * h), m: 'Tu as ajouté la variation. La température baisse : la variation est négative.' },
{ a: [D(-k * h), D(k * h)], m: 'C\'est la variation totale, au signe près. Il reste à partir de la température de départ.' },
{ a: D(t - k), m: 'C\'est la température au bout d\'une heure seulement.' }, { a: D(k * h - t), m: 'La soustraction est à l\'envers : pars de la température de départ, puis descends.' }];
}
case 'Priorités opératoires avec parenthèses':
return [{ a: D(a - b * c), m: 'Tu as calculé le produit d\'abord. Ce qui est entre parenthèses se calcule en premier.' },
{ a: D((a + b) * c), m: `Vérifie la parenthèse : $${a} - ${b}$, c'est partir d'un nombre négatif, puis descendre encore.` }, { a: D(-v), m: 'Le calcul est presque fini : vérifie le signe du dernier produit, avec la règle des signes.' }];
case 'Enchaînement : soustraction, produit et quotient':
return [{ a: D(a + b * c / d), m: `Vérifie la fin du calcul : c'est ce qu'on trouve quand on ajoute au lieu de soustraire, ou quand on se trompe de signe dans le produit ou le quotient.` },
{ a: D((a - b) * c / d), m: 'Tu as commencé par la soustraction. La multiplication et la division sont prioritaires.' },
{ a: [D(b * c / d), D(-b * c / d)], m: 'C\'est la valeur du produit et du quotient, au signe près. Il reste la soustraction.' }];
case 'Priorités opératoires : addition et produit relatif':
return [{ a: D((a + b) * c), m: 'Tu as calculé de gauche à droite. La multiplication est prioritaire sur l\'addition.' },
{ a: D(a - b * c), m: 'Le signe du produit est à revoir : applique la règle des signes, puis additionne.' }, { a: D(b * c), m: 'C\'est la valeur du produit. Il reste une addition à faire.' }];
case 'Quotient de deux différences':
return [{ a: D(-v), m: 'Le signe est à revoir : calcule le numérateur et le dénominateur séparément, puis compare leurs signes.' },
{ a: [c + d ? D((a - b) / (c + d)) : '', c + d ? D((a + b) / (c + d)) : '', D((a + b) / (c - d))].filter(Boolean), m: 'Une des deux différences est fausse. Soustraire un nombre, c\'est ajouter son opposé.' },
{ a: D(a - b), m: 'C\'est la valeur du numérateur. Calcule aussi le dénominateur, puis divise.' }];
case 'Priorités opératoires : différence de deux produits':
return [{ a: D(a * b + c * d), m: 'Tu as ajouté le second produit. Entre les deux produits, il y a une soustraction : revois le signe du second produit, puis soustrais.' },
{ a: D((a * b - c) * d), m: 'Tu as calculé de gauche à droite. Les deux produits se calculent avant la soustraction.' }, { a: D(-a * b - c * d), m: 'Vérifie le signe du premier produit : ses deux facteurs sont de signes contraires.' }];
case 'Somme de deux produits signés':
return [{ a: D(a * b - c * d), m: 'Vérifie le signe du second produit : ses deux facteurs sont de signes contraires.' }, { a: D(-a * b + c * d), m: 'Vérifie le signe du premier produit : ses deux facteurs sont de même signe.' },
{ a: D((a * b + c) * d), m: 'Tu as calculé de gauche à droite. Les deux produits se calculent avant l\'addition.' }];
case 'Défi : expression avec crochets': {
const w = c - d;
return [{ a: D((a - b) * w / e), m: 'Dans le crochet, tu as soustrait avant de multiplier. Le produit est prioritaire.' }, { a: D((a + b * w) / e), m: 'Vérifie le signe dans le crochet : soustraire un nombre négatif, c\'est ajouter son opposé.' },
{ a: D(a - b * w), m: 'C\'est la valeur du crochet. Il reste la division.' }, { a: D((a - b * (c + d)) / e), m: 'Vérifie la parenthèse intérieure : soustraire un nombre, c\'est ajouter son opposé.' }];
}
case 'Défi : valeur d\'une expression pour un nombre négatif': {
const m = s.match(/A = (\d+)x\^2 - (\d+)x ([+-]) (\d+).*x = (-?\d+)/);
if (!m) return [];
const [A, B, k, x] = [+m[1], +m[2], +(m[3] + m[4]), +m[5]];
return [{ a: D(A * x * x + B * x + k), m: `Vérifie le signe de $-${B} \\times (${x})$ : on multiplie deux nombres négatifs.` }, { a: D(-A * x * x - B * x + k), m: `Vérifie le carré : $x^2$ veut dire $(${x}) \\times (${x})$, avec des parenthèses.` },
{ a: D(A * x * A * x - B * x + k), m: `Le carré porte seulement sur $x$. On calcule $x^2$ d'abord, puis on multiplie par $${A}$.` }, { a: D(A * x * 2 - B * x + k), m: '$x^2$ n\'est pas $2 \\times x$ : c\'est $x \\times x$.' }];
}
case 'Défi : Chaîne complexe de relatifs avec puissances et quotient': {
const n = N.length, p = N[n - 4] ** N[n - 3] * (-1) ** N[n - 1], Q = N[0] * N[1] * N[2] / (N[3] * N[4]), r = v - Q;
return [{ a: D(Q - r), m: 'Le quotient est bon. Vérifie le signe du produit de puissances, puis l\'opération qui le relie au quotient.' }, { a: D(-Q + r), m: 'Vérifie le signe du quotient : compte les nombres négatifs, en haut et en bas.' },
{ a: D(Q), m: 'C\'est la valeur du quotient. Il reste le produit de puissances.' }, { a: D(p), m: 'C\'est la valeur du produit de puissances. Il manque le quotient.' }];
}
case 'Problème : moyenne de températures relatives': {
const V = N.slice(1), z = V.filter((x) => x).length;
return [{ a: D(som(V)), m: 'C\'est la somme des températures. Pour une moyenne, il reste à diviser.' }, { a: D(-v), m: 'La taille est bonne, mais pas le signe : la somme des températures est-elle positive ou négative ?' },
...(z && z < V.length ? [{ a: o.decimal(som(V) / z, 2), m: 'Un jour à $0$ °C compte aussi : divise par le nombre total de jours.' }] : []),
{ a: o.decimal(som(V.map(Math.abs)) / V.length, 2), m: 'Tu as additionné sans tenir compte des signes. Une température négative fait baisser la somme.' }];
}
case 'Enchaînement avec division et priorités':
return [{ a: '-10', m: 'Soustraire un nombre négatif, c\'est ajouter son opposé. Vérifie la dernière opération.' }, { a: '10', m: 'Vérifie le signe du quotient : que donnent deux nombres de même signe ?' }];
default: return [];
}
},
familles_4N1() {
return {
1: [
() => {
const k = pick([-9, -8, -7, -6, -5, -4, -3, -2, 4, 6, 7, 8]), n = k === -2 ? pick([-1, -3, -4]) : -rnd(1, 4), v = n * k;
return exo({
title: 'Suite de produits à prolonger', skill: 'Comprendre la règle des signes',
statement: `Observer cette suite de produits.\n\n$$\\begin{aligned} ${[3, 2, 1, 0].map((i) => `${i} \\times ${par(k)} &= ${i * k}`).join(' \\\\ ')} \\end{aligned}$$\n\nOn continue la suite de la même façon. Quel nombre trouve-t-on pour $(${n}) \\times ${par(k)}$ ?`, answer: S(v),
hint1: 'Le premier facteur diminue de $1$ à chaque ligne. Et le résultat, comment change-t-il ?', hint2: `À chaque ligne, le résultat ${k < 0 ? 'augmente' : 'diminue'} de $${Math.abs(k)}$. Continue après $0$.`,
solution: `À chaque ligne, le résultat ${k < 0 ? 'augmente' : 'diminue'} de $${Math.abs(k)}$. On continue après $0$ :\n\n$$\\begin{aligned} ${Array.from({ length: -n }, (_, i) => `(${-i - 1}) \\times ${par(k)} &= ${(-i - 1) * k}`).join(' \\\\ ')} \\end{aligned}$$\n\nOn retrouve la règle des signes : ${k < 0 ? 'le produit de deux nombres négatifs est positif' : 'le produit de deux nombres de signes contraires est négatif'}.`,
fautes: [{ a: S(-v), m: 'Regarde la colonne des résultats de haut en bas : montent-ils ou descendent-ils ? Ils continuent dans le même sens après $0$.' }, { a: S(n + k), m: 'Tu as additionné les deux facteurs. Chaque ligne est une multiplication.' },
{ a: [S((n + 1) * k), S((n - 1) * k)], m: `Tu t'es décalé d'une ligne. Écris toutes les lignes jusqu'à celle qui commence par $${n}$.` }]
});
},
() => {
const [n, p] = cherche(() => [rnd(3, 6), rnd(2, 12)], ([x, y]) => x !== y && x + y !== 10), k = rnd(0, 2), A = -n * p, u = 270 / n, X = (i) => 285 - u * i;
const arc = (i) => ligne(Array.from({ length: 13 }, (_, j) => { const t = Math.PI * j / 12; return [X(i) - u * (1 - Math.cos(t)) / 2, 54 - 22 * Math.sin(t)]; }), { c: C.bleu });
const lab = k === 1 ? '?' : txt(-p), vus = k === 2 ? 1 : n;
let s = fleche([0, 60], [312, 60]) + point([X(0), 60]) + point([X(n), 60], C.bleu) + T(X(0), 84, '0', { t: 15 }) + T(X(n), 84, k ? txt(A) : '?', { t: 15, c: C.bleu });
for (let i = 0; i < vus; i++) s += arc(i) + T(X(i) - u / 2, 24, lab, { c: C.bleu, t: 14 });
const dit = ['Sauts égaux vers la gauche sur une droite, à partir de 0. ', k === 2 ? `Seul le premier saut est dessiné : il vaut ${txt(-p)}.` : `Il y a ${n} sauts${k ? ', leur valeur est inconnue' : ` de ${txt(-p)} chacun`}.`, k ? ` L'arrivée est en ${txt(A)}.` : ' L\'arrivée est inconnue.'].join('');
const Q = ['Quel nombre repère le point d\'arrivée ?', 'Tous les sauts sont égaux. Quel **nombre relatif** représente un saut ?', 'Tous les sauts sont égaux à celui qui est dessiné. Combien de sauts faut-il faire **en tout** pour arriver au point bleu ?'][k], v = [A, -p, n][k];
return exo({
title: 'Sauts réguliers sur une droite', skill: 'Relier un produit de relatifs à une droite graduée',
statement: `On part de $0$ et on fait des sauts réguliers vers la gauche.${fig(dit, s)}${Q}`, answer: S(v),
hint1: ['Compte les sauts : on ajoute plusieurs fois le même nombre négatif.', 'Combien de sauts égaux y a-t-il entre $0$ et l\'arrivée ? Vers quel côté vont-ils ?', 'Combien de fois faut-il ajouter ce saut pour atteindre l\'arrivée ?'][k],
hint2: [`Il y a $${n}$ sauts de $${-p}$.`, `On cherche le nombre qui, multiplié par $${n}$, donne $${A}$.`, `On cherche le nombre qui, multiplié par $${-p}$, donne $${A}$.`][k],
solution: [`Il y a $${n}$ sauts de $${-p}$ : $${n} \\times (${-p}) = ${A}$.\n\nL'arrivée est repérée par $${A}$.`, `Les $${n}$ sauts mènent de $0$ à $${A}$ : $${A} \\div ${n} = ${-p}$.\n\nUn saut vaut $${-p}$ : on va vers la gauche.`, `On divise l'arrivée par la valeur d'un saut : $${A} \\div (${-p}) = ${n}$.\n\nIl faut $${n}$ sauts. Les deux nombres sont négatifs : le quotient est positif.`][k],
fautes: [[{ a: S(-A), m: 'La distance est bonne, mais de quel côté de $0$ se trouve l\'arrivée ?' }, { a: S(-p), m: 'C\'est la valeur d\'un seul saut. Compte tous les sauts.' }, { a: S(n - p), m: `Tu as additionné le nombre de sauts et la valeur d'un saut. On ajoute plusieurs fois $${-p}$ : c'est une multiplication.` }, { a: [S(A + p), S(A - p)], m: 'Recompte les sauts, un arc après l\'autre.' }],
[{ a: S(p), m: 'La longueur du saut est bonne. On demande un nombre relatif : le saut va-t-il vers la droite ou vers la gauche ?' }, { a: S(n), m: 'C\'est le nombre de sauts. On demande la valeur d\'un saut.' }],
[{ a: S(-n), m: 'On compte des sauts : ce nombre peut-il être négatif ? Que donne le quotient de deux nombres négatifs ?' }, { a: [S(-p), S(p)], m: 'C\'est la valeur d\'un saut, au signe près. On demande combien de sauts il faut faire.' }]][k]
});
},
() => {
const memes = Math.random() < 0.5, veut = Math.random() < 0.5, [a, b] = cherche(() => [rnd(2, 9), rnd(3, 12)], ([x, y]) => y > x), A = `(${-a})`, B = memes ? `(${-b})` : S(b);
const P = memes ? [
[`$${A} \\times ${B}$`, 1, 'C\'est un produit de deux nombres de même signe : il est positif.'], [`$${B} \\div ${A}$`, 1, 'C\'est un quotient de deux nombres de même signe : il est positif.'], [`$${A} - ${B}$`, 1, `Soustraire $${-b}$, c'est ajouter $${b}$ : on part de $${-a}$ et on arrive au-dessus de $0$.`],
[`$${A} + ${B}$`, 0, 'C\'est une somme, pas un produit : une perte, puis une autre perte. Le résultat est négatif.'], [`$${B} - ${A}$`, 0, `Soustraire $${-a}$, c'est ajouter $${a}$ : on part de $${-b}$, et cela ne suffit pas pour atteindre $0$.`]
] : [
[`$${A} \\times ${B}$`, 0, 'C\'est un produit de deux nombres de signes contraires : il est négatif.'], [`$${B} \\div ${A}$`, 0, 'C\'est un quotient de deux nombres de signes contraires : il est négatif.'], [`$${A} - ${B}$`, 0, 'On part d\'un nombre négatif et on descend encore : le résultat est négatif.'],
[`$${A} + ${B}$`, 1, `C'est une somme : elle a le signe du nombre le plus loin de $0$, qui est $${b}$. Elle est positive.`], [`$${B} - ${A}$`, 1, `Soustraire $${-a}$, c'est ajouter $${a}$ : le résultat est positif.`]
];
const bon = pick(P.filter((z) => !!z[1] === veut)), bad = melange(P.filter((z) => !!z[1] !== veut)).map((z) => [z[0], z[2]]);
return qcm({
title: 'Reconnaître le signe d\'un résultat', skill: 'Distinguer les règles de la somme et du produit',
statement: `On calcule avec les nombres $${-a}$ et $${memes ? -b : b}$. Quel calcul donne un résultat **${veut ? 'positif' : 'négatif'}** ?\n\n*Il suffit de trouver le signe.*`, bon: bon[0], faux: bad,
hint1: 'Regarde d\'abord l\'opération : est-ce une somme, une différence, un produit ou un quotient ?', hint2: 'La règle « même signe, résultat positif » marche pour un produit et pour un quotient, pas pour une somme.',
solution: `Le bon calcul est ${bon[0]}.\n\n${bon[2]}`
});
}
],
2: [
() => {
const a = rnd(3, 12), k = a * a, plusOuMoins = Math.random() < 0.5, V = plusOuMoins ? k : -k;
const P = [[`$(${-a})^2$`, k, `$(${-a}) \\times (${-a}) = ${k}$`], [`$-${a}^2$`, -k, `le carré ne porte que sur $${a}$ : on trouve $${-k}$`], [`$${a} \\times (${-a})$`, -k, `les facteurs sont de signes contraires : on trouve $${-k}$`], [`$-(${-a})^2$`, -k, `$(${-a})^2 = ${k}$, puis on prend l'opposé : on trouve $${-k}$`],
[`$-(${a} \\times (${-a}))$`, k, `la parenthèse vaut $${-k}$, son opposé est $${k}$`], [`$(${-a}) \\times 2$`, -2 * a, `multiplier par $2$ n'est pas mettre au carré : on trouve $${-2 * a}$`]];
const l = cherche(() => tire(P, 4), (t) => { const n = t.filter((x) => x[1] === V).length; return n > 0 && n < 4; });
return multi({
titre: 'Carré et signe moins', competence: 'Savoir sur quoi porte un carré', sujet: `Voici quatre calculs.`, question: `Quels calculs ont pour résultat $${V}$ ?`,
propositions: l.map(([t, w, p]) => ({ t, v: w === V, p: `${p[0].toUpperCase()}${p.slice(1)}.` })),
indice: 'Pour chaque carré, regarde s\'il y a des parenthèses : que met-on au carré ?', indice2: 'Écris chaque carré comme un produit, puis applique la règle des signes.'
});
},
() => {
const cas = pick(['simple', 'simple', 'simple', 'nul', 'double']), n = rnd(2, 3), l = cherche(() => Array.from({ length: n }, () => rnd(-9, 9, [0, 1, -1])), (t) => t.some((x) => x < 0) && new Set(t.map(Math.abs)).size === n);
const f = l.map(par); f.splice(rnd(1, n), 0, 'x'); if (cas === 'double') f.push('x');
const s = Math.sign(prod(l)), P = cas === 'nul' ? 0 : cas === 'double' ? s : pick([1, -1]), X = P * s, m = l.filter((x) => x < 0).length;
const R = { p: '$x$ est positif', n: '$x$ est négatif', z: '$x$ est égal à $0$', i: 'On ne peut pas savoir si $x$ est positif ou négatif' }, bon = cas === 'nul' ? 'z' : cas === 'double' ? 'i' : X > 0 ? 'p' : 'n';
const signe = cas === 'nul' ? 'Un produit n\'est nul que si l\'un de ses facteurs est nul. Quel facteur peut l\'être ici ?' : cas === 'double' ? 'Essaie avec un nombre positif, puis avec un nombre négatif : le signe du produit change-t-il ?' : `Parmi les nombres écrits, il y a $${m}$ ${pl(m, 'facteur négatif', 'facteurs négatifs')}. Avec ton choix, combien y en a-t-il en tout ?`;
const M = { p: signe, n: signe, z: 'Si $x$ était égal à $0$, le produit serait égal à $0$. Relis ce que dit l\'énoncé.', i: cas === 'nul' ? signe : 'Le produit a un signe connu, et les autres facteurs aussi. Essaie avec un nombre positif, puis avec un nombre négatif.' };
return qcm({
title: 'Signe d\'un facteur inconnu', skill: 'Raisonner sur le signe d\'un produit',
statement: `$x$ est un nombre relatif. Le produit ci-dessous est **${P > 0 ? 'positif' : P < 0 ? 'négatif' : 'égal à $0$'}**.\n\n$$${f.join(' \\times ')}$$\n\nQue peut-on dire de $x$ ?`, bon: R[bon], faux: Object.keys(R).filter((k) => k !== bon).map((k) => [R[k], M[k]]),
hint1: 'Compte les facteurs négatifs que l\'on connaît.', hint2: cas === 'nul' ? 'Quand un produit est-il égal à $0$ ?' : cas === 'double' ? 'Le facteur $x$ apparaît deux fois. Essaie avec $x = 2$, puis avec $x = -2$.' : `Il y en a $${m}$. Faut-il, au total, un nombre pair ou un nombre impair de facteurs négatifs ?`,
solution: cas === 'nul' ? 'Un produit n\'est nul que si l\'un de ses facteurs est nul. Les autres facteurs ne sont pas nuls, donc $x = 0$.'
: cas === 'double' ? `Le facteur $x$ apparaît deux fois. Le produit $x \\times x$ est positif, que $x$ soit positif ou négatif.\n\nLe signe du produit ne donne donc aucun renseignement sur le signe de $x$.`
: `Le produit est ${P > 0 ? 'positif : le nombre total de facteurs négatifs est pair' : 'négatif : le nombre total de facteurs négatifs est impair'}.\n\nOn connaît déjà $${m}$ ${pl(m, 'facteur négatif', 'facteurs négatifs')}, donc $x$ est ${X > 0 ? 'positif' : 'négatif'}.`
});
},
() => {
const [A, B] = cherche(() => [pick([20, 30, 40, 50, 60, 80]) * 10 + pick([-3, -2, -1, 1, 2, 3]), rnd(3, 9) * 10 + pick([-2, -1, 1, 2])], ([x, y]) => (x * y) % 10 !== 0), [sa, sb] = pick([[1, -1], [-1, 1], [-1, -1], [-1, -1]]), s = sa * sb, v = A * B / 100, ra = Math.round(A / 100) * 10, rb = Math.round(B / 10);
const ec = (w) => `$${nb(Math.round(w * 1000) / 1000)}$`, L1 = [ec(-s * v), sa < 0 && sb < 0 ? 'La taille est bonne. Regarde les signes : les deux facteurs sont négatifs, donc de même signe.' : 'La taille est bonne. Regarde les signes : les deux facteurs sont de signes contraires.'];
const TAILLE = `Compare avec un calcul simple : $${ra} \\times ${rb}$. Ton choix est-il du même ordre de grandeur ?`;
return qcm({
title: 'Repérer le bon résultat sans poser l\'opération', skill: 'Contrôler un signe et un ordre de grandeur',
statement: `Un seul de ces nombres est le résultat de :\n\n$$${par(sa * A / 10)} \\times ${par(sb * B / 10)}$$\n\nLequel ? Ne pas poser l'opération.`, bon: ec(s * v), faux: [L1, ...tire([[ec(s * v * 10), TAILLE], [ec(s * v / 10), TAILLE], [ec(-s * v * 10), 'Le signe et la taille sont à revoir. Commence par le signe, avec la règle des signes.'], [ec(-s * v / 10), 'Le signe et la taille sont à revoir. Commence par le signe, avec la règle des signes.']], 2)],
hint1: 'Trouve d\'abord le signe du produit : cela élimine déjà des choix.', hint2: `Remplace ensuite les nombres par des nombres proches et simples : $${ra} \\times ${rb}$.`,
solution: `**Signe.** Les facteurs sont ${s > 0 ? 'de même signe : le produit est positif' : 'de signes contraires : le produit est négatif'}.\n\n**Taille.** Sans les signes, le produit est proche de $${ra} \\times ${rb} = ${ra * rb}$.\n\nLe seul résultat possible est ${ec(s * v)}.`
});
},
() => {
const [n, d] = cherche(() => pick([[rnd(2, 10), 1], [1, pick([2, 4, 5, 10])], [rnd(2, 7), rnd(3, 9)]]), ([x, y]) => x !== y && G.gcd(x, y) === 1), s = pick([-1, -1, 1]), dec = n === 1, N = dec ? nb(s / d) : fr(s * n, d), inv = Math.random() < 0.65;
const o = rep(-s * n, d), i = rep(s * d, n);
return exo({
title: 'Opposé ou inverse d\'un nombre', skill: 'Distinguer l\'opposé et l\'inverse',
statement: `Deux nombres ont pour **${inv ? 'produit $1$' : 'somme $0$'}**. L'un des deux est $${N}$. Quel est l'autre ?\n\n*Écrire un nombre entier, un nombre décimal ou une fraction comme 5/7.*`, answer: inv ? i : o, acceptedAnswers: inv ? undefined : dec ? [rep(-s / d)] : undefined,
hint1: 'Ces deux nombres sont-ils opposés ou inverses ? Regarde l\'opération citée dans l\'énoncé.', hint2: inv ? 'Leur produit vaut $1$ : ils sont inverses, et ils ont le même signe.' : 'Leur somme vaut $0$ : ils sont opposés.',
solution: inv ? `Leur produit vaut $1$ : ces deux nombres sont **inverses**.${dec ? `\n\n$${N} = ${fr(s, d)}$, et son inverse est $${s * d}$.` : ''}\n\nL'autre nombre est $${fr(s * d, n)}$. On vérifie : $${par(N)} \\times ${par(fr(s * d, n))} = 1$.` : `Leur somme vaut $0$ : ces deux nombres sont **opposés**.\n\nL'autre nombre est $${dec ? nb(-s / d) : fr(-s * n, d)}$.`,
fautes: [{ a: inv ? o : i, m: inv ? 'C\'est l\'opposé : la somme vaut $0$. On cherche deux nombres dont le produit vaut $1$.' : 'C\'est l\'inverse : le produit vaut $1$. On cherche deux nombres dont la somme vaut $0$.' }, { a: rep(-s * d, n), m: inv ? 'Vérifie le signe : le produit doit être égal à $1$, qui est positif. Les deux nombres ont-ils le même signe ?' : 'Tu as pris l\'inverse et changé le signe. Relis l\'énoncé : c\'est la somme qui vaut $0$.' }, ...(inv ? [{ a: rep(d - s * n, d), m: 'C\'est leur somme qui vaut $1$. L\'énoncé parle de leur produit.' }] : [])]
});
}
],
3: [
() => {
const E = (a, b, c, d) => [[`${a} + ${b} \\times (${c}) - ${d}`, a + b * c - d], [`(${a} + ${b}) \\times (${c}) - ${d}`, (a + b) * c - d], [`${a} + ${b} \\times (${c} - ${d})`, a + b * (c - d)], [`(${a} + ${b}) \\times (${c} - ${d})`, (a + b) * (c - d)]];
const t = cherche(() => [-rnd(2, 9), rnd(2, 9), -rnd(2, 6), rnd(2, 6)], ([a, b, c, d]) => a + b !== 0 && Math.abs(a + b) > 1 && new Set(E(a, b, c, d).map((x) => x[1])).size === 4), L = E(...t), k = rnd(0, 3), [a, b, c, d] = t;
const pas = [`$${b} \\times (${c}) = ${b * c}$, puis $${a} + (${b * c}) - ${d} = ${L[0][1]}$`, `$${a} + ${b} = ${a + b}$, puis $${par(a + b)} \\times (${c}) - ${d} = ${(a + b) * c} - ${d} = ${L[1][1]}$`, `$${c} - ${d} = ${c - d}$, puis $${a} + ${b} \\times (${c - d}) = ${a} + (${b * (c - d)}) = ${L[2][1]}$`, `$${a} + ${b} = ${a + b}$ et $${c} - ${d} = ${c - d}$, puis $${par(a + b)} \\times (${c - d}) = ${L[3][1]}$`];
const R = ['Ici, c\'est le produit qui se calcule en premier', 'Ici, on calcule d\'abord la somme entre parenthèses', 'Ici, on calcule d\'abord la différence entre parenthèses', 'Ici, on calcule d\'abord les deux parenthèses'];
return qcm({
title: 'Où placer les parenthèses ?', skill: 'Utiliser les parenthèses et les priorités',
statement: `Ces quatre calculs utilisent les mêmes nombres, dans le même ordre. Quel calcul a pour résultat $${L[k][1]}$ ?`, bon: `$${L[k][0]}$`, faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [`$${L[i][0]}$`, `${R[i]} : le résultat est $${L[i][1]}$.`]),
hint1: 'Dans chaque calcul, repère l\'opération à faire en premier.', hint2: 'D\'abord les parenthèses, puis les produits, puis les additions et les soustractions.',
solution: `On calcule dans le bon ordre : ${pas[k]}.\n\nLe calcul cherché est $${L[k][0]}$.`
});
},
() => {
const ecarts = (u, w, t, z) => { const h = u * w ** t; return [h, h / w, h * w, ...(z ? [] : [-h, u * w * t])]; };
const plusB = Math.random() < 0.4, [x, k, n] = cherche(() => [rnd(-5, 5, [0, 1]), -pick([1, 2, 2, 3, 10]), plusB ? rnd(2, 3) : rnd(2, 5)], ([u, w, t]) => Math.abs(u * w ** t) <= 5000 && (w !== -1 || (t > 2 && !plusB)) && !(w === -10 && plusB) && (w === -1 || net(...ecarts(u, w, t, plusB ? 1 : 0)))), b = plusB ? rnd(1, 5) : 0;
const vals = [x]; for (let i = 0; i < n; i++) vals.push(vals[i] * k + b);
const v = vals[n];
return exo({
title: 'Une boucle qui multiplie par un nombre négatif', skill: 'Lire un programme avec une boucle',
statement: `Voici un programme écrit avec Scratch.${programme([`mettre x à ${x}`, `répéter ${n} fois`, `    mettre x à x * (${k})`, ...(b ? [`    ajouter ${b} à x`] : []), 'dire x'], 'scratch')}Quel nombre le lutin dit-il à la fin ?`, answer: S(v),
hint1: 'Fais un tableau : la valeur de $x$ au départ, puis après chaque tour.', hint2: `Après le premier tour, $x$ vaut $${vals[1]}$.`,
solution: `On suit la valeur de $x$ tour par tour.\n\n${vals.slice(1).map((w, i) => `• Tour ${i + 1} : $${par(vals[i])} \\times (${k})${b ? ` + ${b}` : ''} = ${nb(w)}$`).join('\n')}\n\nLe lutin dit $${nb(v)}$.${b ? '' : ` Le signe a changé $${n}$ fois.`}`,
fautes: [...(k === -1 ? [] : [{ a: S(vals[n - 1]), m: 'C\'est la valeur de $x$ un tour trop tôt. Compte les tours de la boucle.' }, { a: S(v * k + b), m: 'Tu as fait un tour de trop. Compte les tours de la boucle.' }]), ...(b ? [{ a: S(x * k ** n + b), m: 'L\'addition est dans la boucle : elle se fait à chaque tour, pas seulement à la fin.' }] : [{ a: S(-v), m: 'La distance à zéro est bonne. À chaque tour, le signe de $x$ change : suis-le tour par tour.' }]),
...(b || k === -1 ? [] : [{ a: S(x * k * n), m: `Tu as multiplié par $${n}$. La boucle multiplie $${n}$ fois de suite par $${k}$.` }])]
});
},
() => {
const inv = Math.random() < 0.4, p = prenom(), [E, B, G1, D] = cherche(() => [rnd(0, 2), rnd(2, 6), rnd(2, 7), rnd(0, 2)], ([e, b, g, d]) => { const w = 2 * d + g - 2 * e, z = w - b; return e !== d && b !== g && e + b + g + d < 17 && z !== 0 && (inv ? net(b, Math.abs(w), Math.abs(z), 18 - e - g - d) : net(z, -z, 2 * e + b + g + 2 * d, -e - b + g + d)); }), t = -2 * E - B + G1 + 2 * D, sg = (z) => (z > 0 ? `+${z}` : `${z}`);
const autres = [[E, 'eagle', 'eagles'], [G1, 'bogey', 'bogeys'], [D, 'double bogey', 'doubles bogeys']].filter((z) => z[0]), dits = (l) => liste(l.map(([z, u, w]) => `$${z}$ ${pl(z, u, w)}`)), R = -2 * E + G1 + 2 * D;
return exo({
title: 'Score au golf', skill: 'Traduire une situation par des produits de relatifs',
statement: `Au golf, le score de chaque trou se compte ainsi :${tableau([['Trou', 'Points'], ['eagle', '$-2$'], ['birdie', '$-1$'], ['par', '$0$'], ['bogey', '$+1$'], ['double bogey', '$+2$']])}Sur $18$ trous, ${p.nom} fait ${inv ? `${dits(autres)}, et des birdies. Les autres trous sont des pars. Son score total est $${sg(t)}$. Combien de **birdies** a-t-${p.il} réussis ?` : `${dits([...autres.slice(0, E ? 1 : 0), [B, 'birdie', 'birdies'], ...autres.slice(E ? 1 : 0)])}. Les autres trous sont des pars. Quel est son score total ?`}`, answer: S(inv ? B : t),
hint1: inv ? 'Calcule d\'abord le score sans les birdies.' : 'Écris un produit pour chaque sorte de trou, puis additionne.', hint2: inv ? `Sans les birdies, le score serait $${sg(R)}$.` : `Les birdies comptent pour $${B} \\times (-1) = ${-B}$.`,
solution: `${inv ? 'Sans les birdies' : 'On écrit un produit pour chaque sorte de trou'} :\n\n${(inv ? [[E, -2], [G1, 1], [D, 2]] : [[E, -2], [B, -1], [G1, 1], [D, 2]]).filter((z) => z[0]).map(([z, w]) => `• $${z} \\times ${par(w)} = ${z * w}$`).join('\n')}\n\nLa somme vaut $${inv ? R : t}$. ${inv ? `Pour passer de $${R}$ à $${t}$, il faut descendre de $${B}$ points. Chaque birdie enlève $1$ point : il y a $${B}$ birdies.` : `Le score total est $${sg(t)}$.`}`,
fautes: inv ? [{ a: S(-B), m: 'On compte des trous : ce nombre ne peut pas être négatif.' }, { a: S(Math.abs(R)), m: 'C\'est le score sans les birdies, au signe près. Compare-le avec le score total.' }, { a: S(Math.abs(t)), m: 'C\'est la taille du score total. Il faut tenir compte aussi des autres trous.' }, { a: S(18 - E - G1 - D), m: 'Tu as compté tous les autres trous. Certains sont des pars, qui valent $0$.' }]
: [{ a: S(-t), m: 'Le signe est à revoir : les eagles et les birdies font baisser le score.' }, { a: S(2 * E + B + G1 + 2 * D), m: 'Tu as tout ajouté sans les signes. Les eagles et les birdies ont une valeur négative.' }, { a: [-E - B + G1 + D, -2 * E - B + G1 + D, -E - B + G1 + 2 * D].filter((z) => z !== t && z !== -t).map(S), m: 'Regarde le tableau : un eagle ou un double bogey compte pour $2$ points, pas pour $1$.' }]
});
},
() => {
const p = prenom(), [a, b, c, d] = cherche(() => [-rnd(2, 9), rnd(3, 6), rnd(2, 6), rnd(2, 9)], ([x, y, z, t]) => x + y !== 0 && Math.abs(x + y) > 1 && y !== z && t !== z), k = pick([0, 1, 2, 2, 3, 3]), z = b * c;
const L1 = `${a} + ${b} \\times (${-c}) - (${-d})`;
const V = [
[[`${a} + ${z} - (${-d})`, `${a} + ${z} + ${d}`, a + z + d], 2, `$${b} \\times (${-c})$ est un produit de deux nombres de signes contraires : il vaut $${-z}$, et non $${z}$.`],
[[`${par(a + b)} \\times (${-c}) - (${-d})`, `${(a + b) * -c} + ${d}`, (a + b) * -c + d], 2, `La multiplication est prioritaire : on calcule $${b} \\times (${-c})$ avant l'addition.`],
[[`${a} + (${-z}) - (${-d})`, `${a} - ${z} - ${d}`, a - z - d], 3, `Soustraire $${-d}$, c'est ajouter son opposé, $${d}$. Il fallait écrire $+ ${d}$.`],
[[`${a} + (${-z}) - (${-d})`, `${a} - ${z} + ${d}`, z - a + d], 4, `$${a} - ${z} = ${a - z}$, et non $${z - a}$ : la règle des signes du produit ne sert pas dans une somme.`]
][k], [lg, v, why] = V;
return exo({
title: 'Vérifier un calcul ligne par ligne', skill: 'Contrôler les signes et les priorités',
statement: `Voici le calcul ${p.de}. Il contient une erreur.\n\n**Ligne 1** : $${L1}$\n\n**Ligne 2** : $= ${lg[0]}$\n\n**Ligne 3** : $= ${lg[1]}$\n\n**Ligne 4** : $= ${lg[2]}$\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: S(v),
hint1: 'Refais chaque passage : la ligne donne-t-elle le même résultat que celle du dessus ?', hint2: 'Vérifie dans l\'ordre : la priorité, le signe du produit, la soustraction d\'un nombre négatif, la dernière somme.',
solution: `La première ligne fausse est la **ligne ${v}**. ${why}\n\n**Calcul juste.**\n\n$$\\begin{aligned} & ${L1.replace(S(a), `{${a}}`)} \\\\ &= ${a} + (${-z}) - (${-d}) \\\\ &= ${a} - ${z} + ${d} \\\\ &= ${a - z + d} \\end{aligned}$$`,
fautes: [{ a: '1', m: 'La ligne $1$ est le calcul de départ : il n\'y a encore rien à vérifier.' }, ...[2, 3, 4].filter((i) => i !== v).map((i) => ({ a: S(i), m: i < v ? 'Cette ligne est bien égale à celle du dessus. L\'erreur est ailleurs.' : 'Une erreur a été faite plus tôt. Compare chaque ligne avec celle du dessus, en partant de la première.' }))]
});
}
],
4: [
() => {
const max = Math.random() < 0.55, trios = (l) => { const r = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) r.push([l[i], l[j], l[k]]); return r; };
const naif = (l) => { const t = [...l].sort((x, y) => x - y); return prod(max ? t.slice(2) : t.slice(0, 3)); };
const but = (l) => (max ? Math.max : Math.min)(...trios(l).map(prod));
const l = cherche(() => tire([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9], 5), (t) => { const n = t.filter((x) => x < 0).length; return n > 1 && n < 5 && (n < 4 || max) && but(t) !== naif(t) && trios(t).filter((r) => prod(r) === but(t)).length === 1; });
const v = but(l), T3 = trios(l).find((r) => prod(r) === v), autre = (max ? Math.min : Math.max)(...trios(l).map(prod)), n = T3.filter((x) => x < 0).length;
const s = l.map((x, i) => rect(i * 62, 0, 52, 72, { fond: C.bleu, f: 0.1, c: C.bleu }) + T(i * 62 + 26, 44, txt(x), { t: 22 })).join('');
return exo({
title: 'Choisir trois cartes pour un produit record', skill: 'Raisonner sur le signe et la taille d\'un produit',
statement: `Voici cinq cartes.${fig(`Cinq cartes portent les nombres ${l.map(txt).join(' ; ')}.`, s)}On choisit trois cartes et on multiplie leurs nombres. Quel est le plus **${max ? 'grand' : 'petit'}** résultat possible ?`, answer: S(v),
hint1: max ? 'Un produit positif peut-il contenir des facteurs négatifs ? Combien ?' : 'Le plus petit résultat est négatif, et loin de $0$. Combien de cartes négatives peut-on prendre ?', hint2: max ? 'Compare deux choix : trois cartes positives (si c\'est possible), ou une positive et deux négatives.' : 'Compare deux choix : une seule carte négative, ou trois cartes négatives (si c\'est possible).',
solution: `On cherche un produit ${max ? 'positif, le plus grand possible : il faut $0$ ou $2$ cartes négatives' : 'négatif, le plus loin possible de $0$ : il faut $1$ ou $3$ cartes négatives'}.\n\n${(max ? [0, 2] : [1, 3]).map((z) => { const c = trios(l).filter((r) => r.filter((x) => x < 0).length === z); if (!c.length) return `• Avec $${z}$ ${pl(z, 'carte négative', 'cartes négatives')} : impossible, il n'y a pas assez de cartes ${z ? 'négatives' : 'positives'}.`; const w = c.reduce((x, y) => (max ? prod(y) > prod(x) : prod(y) < prod(x)) ? y : x); return `• Avec $${z}$ ${pl(z, 'carte négative', 'cartes négatives')}, au mieux : $${x2(w)} = ${prod(w)}$.`; }).join('\n')}\n\nLe plus ${max ? 'grand' : 'petit'} résultat est $${v}$, avec $${n}$ ${pl(n, 'carte négative', 'cartes négatives')}.`,
fautes: [{ a: S(autre), m: `C'est le plus ${max ? 'petit' : 'grand'} résultat possible. Relis la question.` }, { a: S(naif(l)), m: max ? 'Tu as pris les trois plus grands nombres. Le produit de deux nombres négatifs est positif : peut-il servir ?' : 'Tu as pris les trois plus petits nombres. Regarde le signe et la taille de leur produit, puis essaie avec d\'autres cartes.' },
{ a: trios(l).map(prod).filter((x) => x !== v && x !== autre && x !== naif(l)).map(S), m: 'Ce résultat est possible, mais on peut faire mieux avec d\'autres cartes.' }].concat(trios(l).some((r) => prod(r) === -v) ? [] : [{ a: S(-v), m: 'La taille est bonne, mais vérifie le signe de ton produit.' }])
});
},
() => {
const g = cherche(() => Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => rnd(-5, 5, [0]))), (m) => { const f = m.flat(); return Math.abs(m[0][0]) > 1 && Math.abs(m[0][1]) > 1 && m[0][0] !== m[0][1] && net(m[0][0], -m[0][0], m[0][1], m[1][0], m[0][0] * m[0][1]) && Math.abs(m[0][0]) !== Math.abs(m[0][1]) && f.filter((x) => Math.abs(x) === 1).length < 3 && f.filter((x) => x < 0).length > 3 && f.filter((x) => x < 0).length < 8; });
const RL = g.map(prod), CL = [0, 1, 2].map((j) => prod(g.map((r) => r[j]))), cache = (i, j) => (i + j === 1 ? '…' : i + j === 0 ? '?' : txt(g[i][j])), u = 50, v = g[0][0];
let s = '';
for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) s += rect(j * u, i * u, u, u, i + j === 0 ? { fond: C.orange, f: 0.2 } : {}) + T(j * u + 25, i * u + 31, cache(i, j), { t: 18 }); s += fleche([156, i * u + 25], [180, i * u + 25], { c: C.bleu, w: 1.6 }) + T(212, i * u + 31, txt(RL[i]), { t: 16, c: C.bleu }) + fleche([i * u + 25, 156], [i * u + 25, 178], { c: C.bleu, w: 1.6 }) + T(i * u + 25, 197, txt(CL[i]), { t: 15, c: C.bleu }); }
const b = g[0][1];
return exo({
title: 'Une grille de produits', skill: 'Retrouver des facteurs avec la règle des signes',
statement: `Au bout de chaque ligne et de chaque colonne, on a écrit le **produit** de ses trois nombres. Trois cases sont cachées.${fig(`Grille de 3 lignes et 3 colonnes. ${g.map((_, i) => `Ligne ${i + 1} : ${[0, 1, 2].map((j) => cache(i, j)).join(' ; ')}, produit ${txt(RL[i])}.`).join(' ')} Produits des colonnes : ${CL.map(txt).join(' ; ')}.`, s)}Quel nombre faut-il écrire à la place du point d'interrogation ?`, answer: S(v),
hint1: 'Commence par une ligne ou une colonne où il ne manque qu\'un seul nombre.', hint2: `Dans la deuxième colonne, le produit des deux nombres visibles est $${g[1][1] * g[2][1]}$. Cherche le nombre caché.`,
solution: `**Deuxième colonne.** Un seul nombre manque : $${CL[1]} \\div ${par(g[1][1] * g[2][1])} = ${b}$.\n\n**Première ligne.** Les deux autres nombres sont maintenant connus, et leur produit vaut $${par(b)} \\times ${par(g[0][2])} = ${b * g[0][2]}$.\n\nLe nombre cherché est $${RL[0]} \\div ${par(b * g[0][2])} = ${v}$.\n\n**Contrôle avec la première colonne.** On trouve $${g[1][0]}$ dans la case du milieu, et $${x2([v, g[1][0], g[2][0]])} = ${CL[0]}$.`,
fautes: [{ a: S(-v), m: 'La distance à zéro est bonne. Reprends les signes : compte les facteurs négatifs de la première ligne.' }, { a: [S(b), S(g[1][0])], m: 'C\'est peut-être le nombre d\'une autre case cachée. On demande celui de la case en haut à gauche.' }, { a: S(RL[0] / g[0][2]), m: 'C\'est le produit des deux nombres cachés de la première ligne. Trouve l\'autre grâce à sa colonne.' }]
});
},
() => {
const [x, y] = cherche(() => [rnd(-12, -2), rnd(-9, 9, [0, -1, 1])], ([u, w]) => u < w && Math.abs(u) !== Math.abs(w) && !(Math.abs(u) === 8 && Math.abs(w) === 5)), s = x + y, p = x * y, D = [];
for (let i = 1; i * i <= -x * Math.abs(y); i++) if (p % i === 0) D.push([i, Math.abs(p) / i]);
return exo({
title: 'Deux nombres cachés', skill: 'Raisonner sur un produit et une somme de relatifs',
statement: `Deux nombres entiers relatifs ont pour **somme** $${s}$ et pour **produit** $${p}$. Quel est le plus **petit** de ces deux nombres ?`, answer: S(x),
hint1: 'Le signe du produit dit si les deux nombres ont le même signe.', hint2: `${p > 0 ? 'Le produit est positif et la somme est négative : les deux nombres sont négatifs' : 'Le produit est négatif : les deux nombres sont de signes contraires'}. Cherche ensuite deux entiers positifs dont le produit est $${Math.abs(p)}$ : il y a plusieurs possibilités.`,
solution: `Le produit est ${p > 0 ? 'positif : les deux nombres ont le même signe. Leur somme est négative, donc ils sont tous les deux négatifs' : 'négatif : les deux nombres sont de signes contraires'}.\n\nSans les signes, leur produit est $${Math.abs(p)}$. On a le choix entre ${liste(D.map(([i, j]) => `$${i} \\times ${j}$`), 'et')}.\n\nLa somme $${s}$ s'obtient avec $${x}$ et $${y}$ : $${x} + ${par(y)} = ${s}$ et $(${x}) \\times ${par(y)} = ${p}$.\n\nLe plus petit est $${x}$.`,
fautes: [{ a: S(y), m: y < 0 ? 'C\'est l\'un des deux nombres. Entre deux nombres négatifs, le plus petit est le plus loin de $0$.' : 'C\'est bien l\'un des deux nombres, mais on demande le plus petit.' }, { a: S(-x), m: 'La distance à zéro convient. Vérifie le signe, en calculant la somme des deux nombres.' }, ...(y < 0 ? [] : [{ a: S(-y), m: 'Avec ce nombre, on peut avoir le bon produit, mais pas la bonne somme. Échange les signes des deux nombres.' }])]
});
},
() => {
const [m, l] = cherche(() => { const m = -rnd(1, 7); return [m, Array.from({ length: 5 }, () => m + rnd(-4, 5))]; }, ([u, t]) => som(t) === 5 * u && new Set(t).size > 3 && t.some((x) => x > 0) && t.filter((x) => x < 0).length > 2 && !t.includes(0) && t[4] !== u && net(t[4], -t[4], 5 * u, 5 * u - t[4], u, u * 4 - 5 * u + t[4], u - 5 * u + t[4], 10 * u - t[4])), k = rnd(0, 4), x = (([l[k], l[4]] = [l[4], l[k]]), l[k]), r = som(l) - x, J = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'];
const ville = pick(['un village de montagne', 'une station de ski', 'un refuge des Alpes', 'un village du Jura']);
return exo({
title: 'Un relevé effacé', skill: 'Retrouver une valeur à partir d\'une moyenne',
statement: `Dans ${ville}, on relève la température chaque matin pendant cinq jours. Une valeur a été effacée.${tableau([['Jour', ...J], ['°C', ...l.map((z, i) => (i === k ? '?' : `$${z}$`))]])}La température moyenne de ces cinq matins est $${m}$ °C. Quelle est la température effacée, en °C ?`, answer: S(x),
hint1: 'Avec la moyenne, tu peux retrouver la somme des cinq températures.', hint2: `La somme des cinq températures est $5 \\times (${m}) = ${5 * m}$.`,
solution: `**Somme des cinq températures.** $5 \\times (${m}) = ${5 * m}$.\n\n**Somme des quatre températures connues.** $${l.filter((_, i) => i !== k).map((z, i) => (i ? plus(z) : z)).join(' ')} = ${r}$.\n\n**Température effacée.** $${5 * m} - ${par(r)} = ${x}$.\n\nIl faisait $${x}$ °C ce matin-là.`,
fautes: [{ a: S(5 * m), m: 'C\'est la somme des cinq températures. Il reste à enlever les quatre valeurs connues.' }, { a: S(-x), m: 'La soustraction est à l\'envers, ou un signe a changé. Pars de la somme des cinq températures.' }, { a: S(m - r), m: 'Tu es parti de la moyenne. Il faut partir de la somme des cinq températures.' }, { a: S(r), m: 'C\'est la somme des quatre températures connues. Compare-la avec la somme des cinq.' }, { a: S(m), m: 'C\'est la moyenne. La valeur effacée peut être différente de la moyenne.' }, { a: S(4 * m - r), m: 'Tu as multiplié la moyenne par $4$. Combien de matins y a-t-il en tout ?' }, { a: S(5 * m + r), m: 'Tu as ajouté la somme des valeurs connues. Il faut l\'enlever.' }]
});
},
() => {
const K = pick([0, 0, 1]);
const P = [[
[['$a \\times b$ est négatif', true, 'les deux facteurs sont de signes contraires'], ['$\\dfrac{a}{b}$ est positif', false, 'les deux nombres sont de signes contraires : le quotient est négatif']],
[['$a^2 \\times b$ est positif', true, '$a^2$ est positif et $b$ aussi'], ['$a^2 \\times b$ est négatif', false, '$a^2$ est positif et $b$ aussi : le produit est positif']],
[['$a - b$ est négatif', true, 'on part d\'un nombre négatif et on descend encore'], ['$b - a$ est négatif', false, 'soustraire $a$, c\'est ajouter son opposé, qui est positif : le résultat est positif']],
[['$a + b$ est positif', false, 'avec $a = -5$ et $b = 2$, la somme vaut $-3$'], ['$a + b$ est négatif', false, 'avec $a = -2$ et $b = 5$, la somme vaut $3$']],
[['$-a$ est positif', true, 'l\'opposé d\'un nombre négatif est positif'], ['$-a$ est négatif', false, 'l\'opposé d\'un nombre négatif est positif']]
], [
[['$a \\times b$ est positif', true, 'les deux facteurs sont de même signe'], ['$\\dfrac{a}{b}$ est négatif', false, 'les deux nombres sont de même signe : le quotient est positif']],
[['$a + b$ est négatif', true, 'c\'est la somme de deux nombres négatifs'], ['$a + b$ est positif', false, 'c\'est la somme de deux nombres négatifs : elle est négative']],
[['$a \\times b^2$ est négatif', true, '$b^2$ est positif et $a$ est négatif'], ['$a \\times b^2$ est positif', false, '$b^2$ est positif et $a$ est négatif : le produit est négatif']],
[['$a - b$ est négatif', false, 'avec $a = -2$ et $b = -5$, la différence vaut $3$'], ['$a - b$ est positif', false, 'avec $a = -5$ et $b = -2$, la différence vaut $-3$']],
[['$-b$ est positif', true, 'l\'opposé d\'un nombre négatif est positif'], ['$-b$ est négatif', false, 'l\'opposé d\'un nombre négatif est positif']]
]][K];
const l = cherche(() => tire(P, 4).map(pick), (t) => t.some((z) => z[1]) && t.some((z) => !z[1]));
return multi({
titre: 'Des signes sans connaître les nombres', competence: 'Raisonner sur des signes',
sujet: `$a$ et $b$ sont deux nombres relatifs non nuls. ${K ? '$a$ et $b$ sont tous les deux **négatifs**' : '$a$ est **négatif** et $b$ est **positif**'}. On ne connaît pas leurs valeurs.`, question: 'Quelles affirmations sont vraies dans tous les cas ?',
propositions: l.map(([t, v, p]) => ({ t, v, p: `${p[0] === '$' ? p : p[0].toUpperCase() + p.slice(1)}.` })), indice: 'Essaie avec des nombres simples, puis avec d\'autres nombres.', indice2: 'Un seul essai qui échoue suffit pour rejeter une affirmation. Pour en accepter une, il faut une raison.'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N1"] = "1b84b3";
