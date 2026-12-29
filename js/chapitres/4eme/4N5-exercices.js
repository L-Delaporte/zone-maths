// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N5(tier = 1, mastery = 0) {
return this._h4_run('4N5', tier, mastery);
},
_h4_cfg4N5() {
const DIST = 'Distributivité : $k(a + b) = k \\times a + k \\times b$ et $k(a - b) = k \\times a - k \\times b$ (attention au signe de $k$).';
const EQ = 'On ne change pas les solutions d\'une équation en ajoutant ou en soustrayant un même nombre aux deux membres, ni en les multipliant ou divisant par un même nombre non nul.';
const DD = 'Double distributivité : $(a + b)(c + d) = ac + ad + bc + bd$.';
return {
bw: [3, 3, 4, 3],
skip: /degré 3|degré 4/,
h2: EQ,
patch: [
[/simple distributivité/, { h1: 'Multiplie le facteur placé devant la parenthèse par chacun des termes de la parenthèse, en gardant le signe qui précède chaque terme.', h2: DIST }],
[/Développer un produit par un nombre/, { h1: 'Écris les deux produits : le nombre placé devant la parenthèse fois le terme en $x$, puis ce nombre fois le second terme, avec son signe.', h2: DIST }],
[/facteur négatif/, { h1: 'Le facteur devant la parenthèse est négatif : multiplie-le par chacun des deux termes de la parenthèse, en appliquant la règle des signes.', h2: `${DIST} Le produit de deux nombres de signes contraires est négatif.` }],
[/Développer puis réduire avec constante/, { h1: 'Développe la parenthèse, puis regroupe les nombres sans $x$ entre eux.', h2: `${DIST} Réduire : on additionne les nombres entre eux et les termes en $x$ entre eux.` }],
[/Factorisation par un facteur commun/, { h1: 'Factoriser, c\'est faire le chemin inverse du développement : quel nombre faut-il multiplier par le facteur commun pour retrouver le second terme ?', h2: 'Factorisation : $k \\times a + k \\times b = k(a + b)$.' }],
[/ax \+ b = c/, { h1: 'Commence par éliminer le nombre ajouté au terme en $x$ (opération inverse dans les deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
[/ax - b = c/, { h1: 'Commence par éliminer le nombre soustrait (ajoute-le aux deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
[/b - ax = c/, { h1: 'Isole le terme en $x$ en soustrayant le nombre de gauche aux deux membres ; le coefficient de $x$ est alors négatif.', h2: `${EQ} Diviser par un nombre négatif change le signe du résultat.` }],
[/quotient \$\\frac\{x\}\{a\} \+ b = c\$|Équation avec quotient(?!s)/, { h1: 'Isole d\'abord le quotient $\\frac{x}{a}$, puis multiplie les deux membres par son dénominateur.', h2: EQ }],
[/Tester si un nombre est solution/, { h1: 'Remplace $x$ par la valeur proposée dans le membre de gauche, calcule, puis compare avec le membre de droite.', h2: 'Un nombre est solution d\'une équation si, en remplaçant l\'inconnue par ce nombre, les deux membres sont égaux.' }],
[/inconnue des deux côtés \(terme/, { h1: 'Rassemble les termes en $x$ dans un même membre et les nombres dans l\'autre ; le coefficient obtenu peut être négatif.', h2: EQ }],
[/l'inconnue des deux côtés/, { h1: 'Soustrais le plus petit terme en $x$ aux deux membres pour que $x$ n\'apparaisse plus que d\'un côté.', h2: EQ }],
[/parenthèses \$k\(x \+ a\) = b\$|Équation avec parenthèses/, { h1: 'Deux méthodes : développer le membre de gauche, ou diviser d\'abord les deux membres par le facteur placé devant la parenthèse.', h2: `${DIST} ${EQ}` }],
[/précédées d'un « - »/, { h1: 'Une parenthèse précédée d\'un signe « $-$ » : on la supprime en changeant le signe de chacun des termes qu\'elle contient.', h2: 'Règle de suppression des parenthèses : $a - (b + c) = a - b - c$ et $a - (b - c) = a - b + c$.' }],
[/parenthèse et inconnue des deux côtés/, { h1: 'Développe d\'abord le membre de gauche, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
[/forme fractionnaire/, { h1: 'Multiplie les deux membres par le dénominateur pour supprimer la fraction, puis résous l\'équation obtenue.', h2: EQ }],
[/somme de deux parenthèses/, { h1: 'Développe les deux produits, réduis le membre de gauche, puis résous.', h2: `${DIST} ${EQ}` }],
[/carré d'une parenthèse/, { h1: 'Écris le carré comme le produit de deux parenthèses identiques, puis multiplie chaque terme de la première par chaque terme de la seconde.', h2: `${DD} De plus $ax \\times ax = a^2x^2$.` }],
[/produit de deux parenthèses/, { h1: 'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu obtiens quatre produits. Réduis ensuite les deux termes en $x$.', h2: `${DD} De plus $ax \\times cx = (a \\times c)x^2$.` }],
[/distributivité des deux côtés/, { h1: 'Développe chacun des deux membres, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
[/termes en \$x\^2\$ se simplifient/, { h1: 'Développe le membre de gauche par double distributivité : que remarques-tu pour les termes en $x^2$ des deux côtés ?', h2: `${DD} Si un même terme apparaît dans les deux membres, on peut le soustraire des deux côtés.` }],
[/produits en croix/, { h1: 'Supprime les dénominateurs grâce à l\'égalité des produits en croix, puis développe et résous.', h2: `Pour $b \\neq 0$ et $d \\neq 0$ : $\\frac{a}{b} = \\frac{c}{d}$ équivaut à $a \\times d = b \\times c$. ${EQ}` }],
[/Équation complexe : suppression/, { h1: 'Développe le premier produit, puis supprime la parenthèse précédée d\'un « $-$ » en changeant les signes de ses termes.', h2: `${DIST} Et $a - (b + c) = a - b - c$.` }]
]
};
},
_h4_base4N5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['expand_coeff_x', 'expand_const', 'expand_neg_factor', 'expand_and_reduce', 'factor_common']);
if (subType === 'expand_coeff_x') {
const k = this.randInt(2, 6);
const a = this.randInt(2, 5);
const b = this.randInt(1, 7);
const sign = this.randChoice(['+', '-']);
const bVal = sign === '+' ? b : -b;
const ka = k * a;
const kb = k * bVal;
return {
chapterId: '4N5',
tier: 1,
title: "Développement par simple distributivité",
statement: `Développer et réduire l'expression :\n$$D = ${k}(${a}x ${sign} ${b})$$\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([ka, kb]).replace(/\s+/g, ''),
hint1: `Distribue $${k}$ sur chaque terme dans la parenthèse : $${k} \\times ${a}x ${sign} ${k} \\times ${b}$.`,
solution: `$$D = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${ka}x ${kb >= 0 ? '+ ' + kb : '- ' + Math.abs(kb)}$$`
};
} else if (subType === 'expand_const') {
const k = this.randInt(2, 5);
const a = this.randInt(2, 4);
const b = this.randInt(2, 8);
const sign = this.randChoice(['+', '-']);
const constTerm = sign === '+' ? k * b : -(k * b);
return {
chapterId: '4N5',
tier: 1,
title: "Développer un produit par un nombre",
statement: `Développer et réduire l'expression :\n$$E = ${k}(${a}x ${sign} ${b})$$\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([k * a, constTerm]).replace(/\s+/g, ''),
hint1: `Multiplie $${k}$ par chacun des deux termes de la parenthèse, en gardant le signe $${sign}$.`,
solution: `$$E = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${this.formatPoly([k * a, constTerm])}$$`
};
} else if (subType === 'expand_neg_factor') {
const k = this.randInt(2, 5);
const a = this.randInt(2, 4);
const b = this.randInt(1, 6);
const sign = this.randChoice(['+', '-']);
const bSigned = sign === '+' ? b : -b;
const resX = -k * a;
const resConst = -k * bSigned;
return {
chapterId: '4N5',
tier: 1,
title: "Distributivité avec un facteur négatif",
statement: `Développer et réduire l'expression :\n$$F = -${k}(${a}x ${sign} ${b})$$\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([resX, resConst]).replace(/\s+/g, ''),
hint1: `Distribue $-${k}$ : $(-${k}) \\times ${a}x = ${resX}x$. Attention aux signes !`,
solution: `$$F = (-${k}) \\times (${a}x) + (-${k}) \\times (${bSigned}) = ${resX}x ${resConst >= 0 ? '+ ' + resConst : '- ' + Math.abs(resConst)}$$`
};
} else if (subType === 'expand_and_reduce') {
const k = this.randInt(2, 4);
const a = this.randInt(2, 5);
const b = this.randInt(1, 6);
const c = this.randInt(2, 7);
const ka = k * a;
const totalConst = k * b + c;
return {
chapterId: '4N5',
tier: 1,
title: "Développer puis réduire avec constante",
statement: `Développer et réduire l'expression :\n$$G = ${k}(${a}x + ${b}) + ${c}$$\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: `${ka}x+${totalConst}`,
hint1: `Développe d'abord $${k}(${a}x + ${b}) = ${ka}x + ${k * b}$, puis ajoute $${c}$.`,
solution: `$$G = ${ka}x + ${k * b} + ${c} = ${ka}x + ${totalConst}$$`
};
} else {
const k = this.randInt(2, 7);
const b = this.randInt(2, 8);
const kb = k * b;
return {
chapterId: '4N5',
tier: 1,
title: "Factorisation par un facteur commun simple",
statement: `Factoriser par $${k}$ l'expression suivante :\n$$${k}x + ${kb}$$\n**Écrire la forme factorisée.**`,
type: "exact",
answerType: 'factorisation',
answer: `${k}(x+${b})`,
hint1: `Écris chaque terme comme un produit par $${k}$ : divise $${kb}$ par $${k}$.`,
solution: `$$${k}x + ${kb} = ${k} \\times x + ${k} \\times ${b} = ${k}(x + ${b})$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['ax_plus_b', 'ax_minus_b', 'b_minus_ax', 'x_div_a', 'test_sol']);
if (subType === 'ax_plus_b') {
const a = this.randInt(2, 7);
const x = this.randInt(-5, 8);
const b = this.randInt(1, 9);
const c = a * x + b;
return {
chapterId: '4N5',
tier: 2,
title: "Résolution d'équation $ax + b = c$",
statement: `Résoudre l'équation :\n$$${a}x + ${b} = ${c}$$`,
type: "exact",
answer: String(x),
hint1: `Isole $${a}x$ en soustrayant $${b}$ des deux côtés, puis divise par $${a}$.`,
solution: `$$${a}x = ${c} - ${b} = ${c - b}$$\n$$x = \\frac{${c - b}}{${a}} = ${x}$$`
};
} else if (subType === 'ax_minus_b') {
const a = this.randInt(2, 6);
const x = this.randInt(-4, 7);
const b = this.randInt(2, 10);
const c = a * x - b;
return {
chapterId: '4N5',
tier: 2,
title: "Résolution d'équation $ax - b = c$",
statement: `Résoudre l'équation :\n$$${a}x - ${b} = ${c}$$`,
type: "exact",
answer: String(x),
hint1: `Ajoute $${b}$ des deux côtés : $${a}x = ${c} + ${b}$. Puis divise par $${a}$.`,
solution: `$$${a}x = ${c} + ${b} = ${c + b}$$\n$$x = \\frac{${c + b}}{${a}} = ${x}$$`
};
} else if (subType === 'b_minus_ax') {
const a = this.randInt(2, 5);
const x = this.randInt(1, 6);
const b = this.randInt(12, 25);
const c = b - a * x;
return {
chapterId: '4N5',
tier: 2,
title: "Résolution d'équation $b - ax = c$",
statement: `Résoudre l'équation :\n$$${b} - ${a}x = ${c}$$`,
type: "exact",
answer: String(x),
hint1: `Isole $-${a}x = ${c} - ${b} = ${c - b}$, puis divise par $-${a}$.`,
solution: `$$-${a}x = ${c} - ${b} = ${c - b}$$\n$$x = \\frac{${c - b}}{-${a}} = ${x}$$`
};
} else if (subType === 'x_div_a') {
const a = this.randInt(2, 5);
const x = this.randInt(2, 9) * a;
const b = this.randInt(1, 6);
const c = (x / a) + b;
return {
chapterId: '4N5',
tier: 2,
title: "Équation avec quotient $\\frac{x}{a} + b = c$",
statement: `Résoudre l'équation :\n$$\\frac{x}{${a}} + ${b} = ${c}$$`,
type: "exact",
answer: String(x),
hint1: `Commence par soustraire $${b}$ : $\\frac{x}{${a}} = ${c - b}$. Puis multiplie par $${a}$.`,
solution: `$$\\frac{x}{${a}} = ${c} - ${b} = ${c - b}$$\n$$x = ${c - b} \\times ${a} = ${x}$$`
};
} else {
const pl = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`), par = (n) => (n < 0 ? `(${n})` : String(n));
let a, b, c, d, x, D, bon, faux1, faux2; const juste = Math.random() < 0.5, deux = Math.random() < 0.5;
do {
a = this.randInt(2, 7); x = this.randInt(-5, 8, [0, 1]); b = this.randInt(-9, 9, [0]); bon = a * x + b; c = deux ? this.randInt(2, 7, [a]) : 0;
D = juste ? bon : bon + this.randChoice([-6, -4, -3, -2, 2, 3, 4, 6]); d = D - c * x;
faux1 = a * (x + b); faux2 = x < 0 ? -a * x + b : a + x + b;
} while (d === 0 || Math.abs(d) > 30 || new Set([bon, D, faux1, faux2]).size < (juste ? 3 : 4) || (!deux && D < 0 && x > 0));
const eq = `${a}x ${pl(b)} = ${deux ? `${c}x ${pl(d)}` : d}`, Oui = (n) => `Oui : les deux membres valent $${n}$`, Non = (n) => `Non : on trouve $${n}$ à gauche et $${D}$ à droite`;
const m1 = `La multiplication est prioritaire : calcule d'abord $${a} \\times ${par(x)}$, puis ${b < 0 ? 'soustrais' : 'ajoute'} $${Math.abs(b)}$.`;
const m2 = x < 0 ? 'Vérifie le signe du produit : on multiplie un nombre positif par un nombre négatif.' : `$${a}x$ signifie $${a} \\times x$, et non $${a} + x$. Recommence le calcul du membre de gauche.`;
const good = juste ? Oui(bon) : Non(bon), bad = juste ? [Oui(faux1), Non(faux1), Non(faux2)] : [Oui(bon), Oui(D), Non(faux1 % 2 ? faux1 : faux2)];
const M = (t, m) => ({ a: t, m });
return this._h4_mcq('4N5', 2, {
title: "Tester si un nombre est solution",
statement: `Le nombre $${x}$ est-il solution de l'équation suivante ?\n$$${eq}$$`,
hint1: `Remplace $x$ par $${par(x)}$ dans chaque membre où il apparaît, puis calcule les deux membres séparément.`,
hint2: 'Un nombre est solution d\'une équation si les deux membres ont la même valeur quand on remplace $x$ par ce nombre.',
solution: `**Membre de gauche.** $${a} \\times ${par(x)} ${pl(b)} = ${a * x} ${pl(b)} = ${bon}$.\n**Membre de droite.** ${deux ? `$${c} \\times ${par(x)} ${pl(d)} = ${c * x} ${pl(d)} = ${D}$` : `$${D}$`}.\n**Conclusion :** ${juste ? `les deux membres sont égaux : $${x}$ est solution de l'équation.` : `$${bon} \\neq ${D}$ : $${x}$ n'est pas solution de l'équation.`}`,
fautes: juste ? [M(Oui(faux1), m1), M(Non(faux1), m1), M(Non(faux2), m2)]
: [M(Oui(bon), 'As-tu calculé aussi le membre de droite ? Un nombre est solution si les deux membres ont la même valeur.'), M(Oui(D), `Refais le calcul du membre de gauche avec $x = ${x}$ : trouves-tu vraiment ce nombre ?`), M(Non(faux1 % 2 ? faux1 : faux2), faux1 % 2 ? m1 : m2)],
_v: { k: '4N5.tester' }
}, good, bad);
}
} else if (t === 3) {
const subType = this.randChoice(['two_sides_std', 'two_sides_inv', 'par_equation', 'x_sub_par', 'distrib_one_side', 'fraction_simple', 'sum_two_paren']);
if (subType === 'two_sides_std') {
const a = this.randInt(4, 8);
const c = this.randInt(1, a - 1);
let x, b, d;
do {
x = this.randInt(-4, 6);
b = this.randInt(-9, 9, [0]);
d = (a - c) * x + b;
} while (d === 0);
return {
chapterId: '4N5',
tier: 3,
title: "Équation avec l'inconnue des deux côtés",
statement: `Résoudre l'équation suivante :\n$$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}$$`,
type: "exact",
answer: String(x),
hint1: `Regroupe les termes en $x$ à gauche (en soustrayant $${c}x$) et les constantes à droite.`,
solution: `$$${a}x - ${c}x = ${d} - (${b})$$\n$$${a - c}x = ${d - b}$$${a - c === 1 ? '' : `\n$$x = \\frac{${d - b}}{${a - c}} = ${x}$$`}`
};
} else if (subType === 'two_sides_inv') {
const c = this.randInt(5, 9);
const a = this.randInt(2, c - 1);
let x, d, b;
do {
x = this.randInt(-5, 5);
d = this.randInt(1, 8);
b = (c - a) * x + d;
} while (b === 0);
return {
chapterId: '4N5',
tier: 3,
title: "Équation avec inconnue des deux côtés (terme en x négatif)",
statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
type: "exact",
answer: String(x),
hint1: `Regroupe les $x$ à gauche : $${a}x - ${c}x = ${a - c}x$, et les nombres à droite : $${d} ${this.formatSigned(-b)} = ${d - b}$.`,
solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)}$$\n$$${a - c}x = ${d - b}$$${a - c === 1 ? '' : `\n$$x = \\frac{${d - b}}{${a - c}} = ${x}$$`}`
};
} else if (subType === 'par_equation') {
const k = this.randInt(2, 4);
const x = this.randInt(-4, 6);
const a = this.randInt(1, 5);
const rhs = k * (x + a);
return {
chapterId: '4N5',
tier: 3,
title: "Équation avec parenthèses $k(x + a) = b$",
statement: `Résoudre l'équation :\n$$${k}(x + ${a}) = ${rhs}$$`,
type: "exact",
answer: String(x),
hint1: `Méthode 1 : développe $${k}x + ${k * a} = ${rhs}$. Méthode 2 : divise d'abord par $${k}$.`,
solution: `$$${k}x + ${k * a} = ${rhs}$$\n$$${k}x = ${rhs} - ${k * a} = ${rhs - k * a}$$\n$$x = \\frac{${rhs - k * a}}{${k}} = ${x}$$`
};
} else if (subType === 'x_sub_par') {
const a = this.randInt(4, 7);
const b = this.randInt(2, 3);
const c = this.randInt(1, 6);
const x = this.randInt(1, 5);
const rhs = (a - b) * x - c;
return {
chapterId: '4N5',
tier: 3,
title: "Équation avec suppression de parenthèses précédées d'un « - »",
statement: `Résoudre l'équation :\n$$${a}x - (${b}x + ${c}) = ${rhs}$$`,
type: "exact",
answer: String(x),
hint1: `Supprime les parenthèses en changeant les signes à l'intérieur : $${a}x - ${b}x - ${c} = ${rhs}$.`,
solution: `$$${a}x - ${b}x - ${c} = ${rhs}$$\n$$${a - b}x - ${c} = ${rhs}$$\n$$${a - b}x = ${rhs + c}$$${a - b === 1 ? '' : `\n$$x = \\frac{${rhs + c}}{${a - b}} = ${x}$$`}`
};
} else if (subType === 'distrib_one_side') {
const k = this.randInt(2, 4);
const a = this.randInt(2, 4);
const ka = k * a;
let c;
do {
c = this.randInt(1, 9);
} while (c === ka);
let x, b, d;
do {
x = this.randInt(-5, 6, [0]);
b = this.randInt(-5, 5, [0]);
d = (ka - c) * x + k * b;
} while (d === 0);
const bFormatted = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
const dFormatted = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
return {
chapterId: '4N5',
tier: 3,
title: "Équation avec parenthèse et inconnue des deux côtés",
statement: `Résoudre l'équation :\n$$${k}(${a === 1 ? 'x' : `${a}x`} ${bFormatted}) = ${c === 1 ? 'x' : `${c}x`} ${dFormatted}$$`,
type: "exact",
answer: String(x),
hint1: `Commence par développer le membre de gauche : $${k} \\times ${a === 1 ? 'x' : `${a}x`} ${b >= 0 ? '+' : '-'} ${k} \\times ${Math.abs(b)}$. Puis regroupe les $x$ à gauche et les nombres à droite.`,
solution: `1. Développer à gauche :\n$$${this.formatPoly([ka, k * b])} = ${c === 1 ? 'x' : `${c}x`} ${dFormatted}$$\n2. Regrouper les termes en $x$ dans un membre et les nombres dans l'autre :\n$$${ka}x - ${c === 1 ? 'x' : `${c}x`} = ${d} - (${k * b})$$\n$$${ka - c}x = ${d - k * b}$$${ka - c === 1 ? '' : `\n$$x = \\frac{${d - k * b}}{${ka - c}} = ${x}$$`}`
};
} else if (subType === 'fraction_simple') {
const c = this.randInt(2, 5);
const a = this.randInt(2, 4);
const x = this.randInt(-5, 6, [0]);
let d = this.randInt(-6, 6, [0, x / c, x / c - 1]);
let b = c * d - a * x;
if (b === 0) {
d += 1;
b = c * d - a * x;
}
return {
chapterId: '4N5',
tier: 3,
title: "Équation sous forme fractionnaire $\\frac{ax + b}{c} = d$",
statement: `Résoudre l'équation :\n$$\\frac{${this.formatPoly([a, b])}}{${c}} = ${d}$$`,
type: "exact",
answer: String(x),
hint1: `Multiplie d'abord les deux membres par $${c}$ pour éliminer le dénominateur : $${this.formatPoly([a, b])} = ${d} \\times ${c} = ${c * d}$.`,
solution: `1. Multiplier chaque membre par $${c}$ :\n$$${this.formatPoly([a, b])} = ${d} \\times ${c} = ${c * d}$$\n2. Isoler le terme en $x$ :\n$$${a}x = ${c * d} - (${b}) = ${c * d - b}$$\n3. Diviser par $${a}$ :\n$$x = \\frac{${c * d - b}}{${a}} = ${x}$$`
};
} else {
const a = this.randInt(2, 4);
const c = this.randInt(2, 4);
const x = this.randInt(-5, 6, [0]);
const b = this.randInt(-4, 4, [0]);
const d = this.randInt(-4, 4, [0]);
const e = (a + c) * x + a * b + c * d;
const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
return {
chapterId: '4N5',
tier: 3,
title: "Équation avec somme de deux parenthèses",
statement: `Résoudre l'équation :\n$$${a}(x ${bStr}) + ${c}(x ${dStr}) = ${e}$$`,
type: "exact",
answer: String(x),
hint1: `Développe chaque terme séparément : $${a}(x ${bStr})$ et $${c}(x ${dStr})$, puis réduis le membre de gauche avant d'isoler $x$.`,
solution: `1. Développer :\n$$(${this.formatPoly([a, a * b])}) + (${this.formatPoly([c, c * d])}) = ${e}$$\n2. Réduire le membre de gauche :\n$$${this.formatPoly([a + c, a * b + c * d])} = ${e}$$\n3. Isoler $x$ :\n${a * b + c * d === 0 ? '' : `$$${a + c}x = ${e} - (${a * b + c * d}) = ${e - (a * b + c * d)}$$\n`}$$x = \\frac{${e - (a * b + c * d)}}{${a + c}} = ${x}$$`
};
}
} else {
const subType = this.randChoice([
'poly_deg2',
'poly_deg3',
'poly_deg4',
'eq_double_distrib',
'eq_cancelling_squares',
'eq_cross_product',
'eq_complex_bracket'
]);
if (subType === 'poly_deg2') {
const variant = this.randChoice(['product', 'product', 'square']);
if (variant === 'square') {
const a = this.randInt(2, 6);
const b = this.randInt(-6, 6, [0]);
const coeffX2 = a * a;
const coeffX = 2 * a * b;
const coeffConst = b * b;
return {
chapterId: '4N5',
tier: 4,
title: "Pour aller plus loin : développer le carré d'une parenthèse",
statement: `**Pour aller plus loin** (notion étudiée en 3e).\nDévelopper et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, b])})^2$$\n\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([coeffX2, coeffX, coeffConst]).replace(/\s+/g, ''),
hint1: `Écris le carré comme le produit de deux parenthèses identiques, puis multiplie chaque terme de la première par chaque terme de la seconde.`,
solution: `On écrit le carré comme le produit de deux parenthèses identiques :\n$$E = (${this.formatPoly([a, b])})(${this.formatPoly([a, b])})$$\nOn multiplie chaque terme de la première parenthèse par chaque terme de la seconde :\n$$E = (${a}x) \\times (${a}x) + (${a}x) \\times ${this._h4_r(b)} + ${this._h4_r(b)} \\times (${a}x) + ${this._h4_r(b)} \\times ${this._h4_r(b)}$$\n$$E = ${coeffX2}x^2 ${this.formatSignedTerm(a * b, 'x')} ${this.formatSignedTerm(a * b, 'x')} + ${coeffConst}$$\nOn réduit les termes en $x$ :\n$$E = ${coeffX2}x^2 ${this.formatSignedTerm(coeffX, 'x')} + ${coeffConst}$$`
};
} else {
const a = this.randInt(2, 5);
const b = this.randInt(-5, 5, [0]);
const c = this.randInt(2, 5);
const d = this.randInt(-5, 5, [0]);
const coeffX2 = a * c;
const coeffX = a * d + b * c;
const constTerm = b * d;
return {
chapterId: '4N5',
tier: 4,
title: "Pour aller plus loin : développer un produit de deux parenthèses",
statement: `**Pour aller plus loin** (notion étudiée en 3e).\nDévelopper et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([coeffX2, coeffX, constTerm]).replace(/\s+/g, ''),
hint1: `Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu obtiens quatre produits. Réduis ensuite les deux termes en $x$.`,
solution: `Par double distributivité :\n$$E = (${a}x) \\times (${c}x) + (${a}x) \\times (${d}) + (${b}) \\times (${c}x) + (${b}) \\times (${d})$$\n$$E = ${coeffX2}x^2 ${this.formatSignedTerm(coeffX, 'x')} ${this.formatSigned(constTerm)}$$`
};
}
} else if (subType === 'poly_deg3') {
const variant = this.randChoice(['monomial_distrib', 'binomial_trinomial']);
if (variant === 'monomial_distrib') {
const k = this.randInt(1, 3);
const a = this.randInt(2, 4);
const b = this.randInt(-4, 4, [0]);
const c = this.randInt(2, 4);
const d = this.randInt(-4, 4, [0]);
const coeffX3 = k * a * c;
const coeffX2 = k * (a * d + b * c);
const coeffX = k * b * d;
const kStr = k === 1 ? 'x' : `${k}x`;
return {
chapterId: '4N5',
tier: 4,
title: "Défi : Terme de degré 3 d'une expression",
statement: `Développer et réduire l'expression algébrique :\n$$E = ${kStr}(${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([coeffX3, coeffX2, coeffX, 0]).replace(/\s+/g, ''),
hint1: `Multiplie d'abord les deux parenthèses pour trouver le terme en $x^2$ : $(${a}x) \\times (${c}x) = ${a * c}x^2$. Multiplie ensuite par $${kStr}$ pour obtenir le terme en $x^3$.`,
solution: `1. Double distributivité des parenthèses :\n$$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = ${a * c}x^2 ${this.formatSignedTerm(a * d + b * c, 'x')} ${this.formatSigned(b * d)}$$\n2. Multiplication par $${kStr}$ :\n$$E = ${kStr} \\times (${a * c}x^2 ${this.formatSignedTerm(a * d + b * c, 'x')} ${this.formatSigned(b * d)}) = ${this.formatPoly([coeffX3, coeffX2, coeffX, 0])}$$`
};
} else {
const a = this.randInt(2, 3);
const b = this.randInt(-3, 3, [0]);
const c = this.randInt(1, 3);
const d = this.randInt(-3, 3, [0]);
const e = this.randInt(-4, 4, [0]);
const coeffX3 = a * c;
const coeffX2 = a * d + b * c;
const coeffX = a * e + b * d;
const coeffConst = b * e;
return {
chapterId: '4N5',
tier: 4,
title: "Défi : Terme de degré 3 avec trinôme",
statement: `Développer et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, b])})(${this.formatPoly([c, d, e])})$$\n\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([coeffX3, coeffX2, coeffX, coeffConst]).replace(/\s+/g, ''),
hint1: `Par distributivité, le terme en $x^3$ s'obtient uniquement par le produit du terme en $x$ de la 1ère parenthèse avec le terme en $x^2$ de la 2nde parenthèse.`,
solution: `Le seul produit donnant une puissance de 3 est :\n$$(${a}x) \\times (${c === 1 ? 'x^2' : `${c}x^2`}) = ${coeffX3}x^3$$\nEn développant entièrement :\n$$E = ${this.formatPoly([coeffX3, coeffX2, coeffX, coeffConst])}$$`
};
}
} else if (subType === 'poly_deg4') {
const variant = this.randChoice(['biquadratic', 'x2_times_bracket']);
if (variant === 'biquadratic') {
const a = this.randInt(2, 4);
const b = this.randInt(-5, 5, [0]);
const c = this.randInt(2, 4);
const d = this.randInt(-5, 5, [0]);
const coeffX4 = a * c;
const coeffX2 = a * d + b * c;
const constTerm = b * d;
return {
chapterId: '4N5',
tier: 4,
title: "Défi : Terme de degré 4 d'un produit",
statement: `Développer et réduire l'expression algébrique :\n$$E = (${this.formatPoly([a, 0, b])})(${this.formatPoly([c, 0, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([coeffX4, 0, coeffX2, 0, constTerm]).replace(/\s+/g, ''),
hint1: `Distribue chaque terme : $(ax^2) \\times (cx^2) = (a \\times c)x^4$. Rappel : $x^2 \\times x^2 = x^4$.`,
solution: `Par double distributivité :\n$$E = (${a}x^2) \\times (${c}x^2) + (${a}x^2) \\times (${d}) + (${b}) \\times (${c}x^2) + (${b}) \\times (${d})$$\n$$E = ${coeffX4}x^4 ${this.formatSignedTerm(coeffX2, 'x^2')} ${this.formatSigned(constTerm)}$$`
};
} else {
const k = this.randInt(1, 3);
const a = this.randInt(2, 4);
const b = this.randInt(-4, 4, [0]);
const c = this.randInt(2, 4);
const d = this.randInt(-4, 4, [0]);
const coeffX4 = k * a * c;
const coeffX3 = k * (a * d + b * c);
const coeffX2 = k * b * d;
const kStr = k === 1 ? 'x^2' : `${k}x^2`;
return {
chapterId: '4N5',
tier: 4,
title: "Défi : Terme de degré 4 avec facteur $x^2$",
statement: `Développer et réduire l'expression algébrique :\n$$E = ${kStr}(${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$$\n\n**Écrire l'expression développée et réduite.**`,
type: "exact",
answerType: 'developpement',
answer: this.formatPoly([coeffX4, coeffX3, coeffX2, 0, 0]).replace(/\s+/g, ''),
hint1: `Calcule d'abord le produit des parenthèses qui commence par $(ax)(cx) = (ac)x^2$, puis multiplie par $${kStr}$ devant.`,
solution: `1. Produit des parenthèses :\n$$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = ${a * c}x^2 ${this.formatSignedTerm(a * d + b * c, 'x')} ${this.formatSigned(b * d)}$$\n2. Distribution de $${kStr}$ :\n$$E = ${kStr} \\times (${a * c}x^2) + \\dots = ${coeffX4}x^4 ${this.formatSignedTerm(coeffX3, 'x^3')} ${this.formatSignedTerm(coeffX2, 'x^2')}$$`
};
}
} else if (subType === 'eq_double_distrib') {
let a, c, b, d, xSol;
do {
a = this.randInt(2, 5);
c = this.randInt(2, 5, [a]);
xSol = this.randInt(-5, 6, [0]);
b = this.randInt(-6, 6, [0]);
} while (((a - c) * xSol + a * b) % c !== 0 || ((a - c) * xSol + a * b) / c === 0);
d = ((a - c) * xSol + a * b) / c;
const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
return {
chapterId: '4N5',
tier: 4,
title: "Équation complexe : distributivité des deux côtés",
statement: `Résoudre l'équation :\n$$${a}(x ${bStr}) = ${c}(x ${dStr})$$`,
type: "exact",
answer: String(xSol),
hint1: `Étape 1 : développe chaque membre de l'équation : $${this.formatPoly([a, a * b])} = ${this.formatPoly([c, c * d])}$.\nÉtape 2 : regroupe les termes en $x$ à gauche et les nombres à droite.`,
solution: `1. Développer les deux membres :\n$$${this.formatPoly([a, a * b])} = ${this.formatPoly([c, c * d])}$$\n2. Regrouper les termes en $x$ dans un membre et les nombres dans l'autre :\n$$${a}x - ${c}x = ${c * d} - (${a * b})$$\n$$${a - c}x = ${c * d - a * b}$$${a - c === 1 ? '' : `\n$$x = \\frac{${c * d - a * b}}{${a - c}} = ${xSol}$$`}`
};
} else if (subType === 'eq_cancelling_squares') {
let a, b, xSol;
do {
a = this.randInt(-5, 5, [0]);
b = this.randInt(-5, 5, [0, -a]);
xSol = this.randInt(-6, 6, [0]);
} while ((a === b && Math.random() > 0.5) || (a + b) * xSol + a * b === 0);
const sumAB = a + b;
const prodAB = a * b;
const c = sumAB * xSol + prodAB;
return {
chapterId: '4N5',
tier: 4,
title: "Pour aller plus loin : équation dont les termes en $x^2$ se simplifient",
statement: `**Pour aller plus loin** (notion étudiée en 3e).\nRésoudre l'équation :\n$$(${this.formatPoly([1, a])})(${this.formatPoly([1, b])}) = x^2 ${this.formatSigned(c)}$$`,
type: "exact",
answer: String(xSol),
hint1: `Développe le membre de gauche par double distributivité : $(x + a)(x + b) = x^2 + (a+b)x + ab$. Que remarques-tu pour les termes en $x^2$ des deux côtés ?`,
solution: `1. Développer le membre de gauche :\n$$x^2 ${this.formatSignedTerm(sumAB, 'x')} ${this.formatSigned(prodAB)} = x^2 ${this.formatSigned(c)}$$\n2. Soustraire $x^2$ des deux membres (les termes au carré s'annulent) :\n$$${sumAB === 1 ? 'x' : (sumAB === -1 ? '-x' : `${sumAB}x`)} ${this.formatSigned(prodAB)} = ${c}$$\n3. Isoler $x$ :\n$$${sumAB}x = ${c} - (${prodAB}) = ${c - prodAB}$$${sumAB === 1 ? '' : `\n$$x = \\frac{${c - prodAB}}{${sumAB}} = ${xSol}$$`}`
};
} else if (subType === 'eq_cross_product') {
let b, d, a, c, xSol;
do {
b = this.randInt(2, 5);
d = this.randInt(2, 5, [b]);
xSol = this.randInt(-6, 7, [0]);
a = this.randInt(-5, 5, [0]);
} while (((d - b) * xSol + d * a) % b !== 0 || ((d - b) * xSol + d * a) / b === 0 || ((d - b) * xSol + d * a) / b === a || a * (d - 1) === (((d - b) * xSol + d * a) / b) * (b - 1));
c = ((d - b) * xSol + d * a) / b;
return {
chapterId: '4N5',
tier: 4,
title: "Équation avec quotients : égalité des produits en croix",
statement: `Résoudre l'équation :\n$$\\frac{${this.formatPoly([1, a])}}{${b}} = \\frac{${this.formatPoly([1, c])}}{${d}}$$`,
type: "exact",
answer: String(xSol),
hint1: `Utilise la règle de l'égalité des produits en croix (au programme de 4ème) : $\\frac{A}{B} = \\frac{C}{D} \\iff A \\times D = B \\times C$.`,
solution: `1. Égalité des produits en croix :\n$$${d}(${this.formatPoly([1, a])}) = ${b}(${this.formatPoly([1, c])})$$\n2. Développer les deux côtés :\n$$${this.formatPoly([d, d * a])} = ${this.formatPoly([b, b * c])}$$\n3. Regrouper les termes en $x$ et résoudre :\n$$${d}x - ${b}x = ${b * c} - (${d * a})$$\n$$${d - b}x = ${b * c - d * a}$$${d - b === 1 ? '' : `\n$$x = \\frac{${b * c - d * a}}{${d - b}} = ${xSol}$$`}`
};
} else {
const a = this.randInt(3, 5);
const c = this.randInt(1, a - 1);
const xSol = this.randInt(-5, 6, [0]);
const b = this.randInt(-5, 5, [0]);
const d = this.randInt(-5, 5, [0]);
const e = (a - c) * xSol + a * b - d;
return {
chapterId: '4N5',
tier: 4,
title: "Équation complexe : suppression de parenthèses",
statement: `Résoudre l'équation :\n$$${a}(${this.formatPoly([1, b])}) - (${this.formatPoly([c, d])}) = ${e}$$`,
type: "exact",
answer: String(xSol),
hint1: `Attention au signe « - » devant la seconde parenthèse : il change les signes de tous les termes à l'intérieur !`,
solution: `1. Développer et supprimer les parenthèses :\n$$${this.formatPoly([a, a * b])} - ${c === 1 ? 'x' : `${c}x`} ${this.formatSigned(-d)} = ${e}$$\n2. Réduire les termes semblables :\n$$${this.formatPoly([a - c, a * b - d])} = ${e}$$\n3. Isoler $x$ :\n$$${a - c}x = ${e} - (${a * b - d}) = ${e - (a * b - d)}$$${a - c === 1 ? '' : `\n$$x = \\frac{${e - (a * b - d)}}{${a - c}} = ${xSol}$$`}`
};
}
}
},
_h4_fams4N5(t) {
const Q = o => this._h4_Q('4N5', t, o);
const P = (a, b) => this.formatPoly([a, b]);
const sgn = n => (n < 0 ? `- ${-n}` : `+ ${n}`);
const tx = (c, v = 'x') => (c === 1 ? v : c === -1 ? `-${v}` : `${c}${v}`);
const stx = (c, v = 'x') => (c < 0 ? `- ${tx(-c, v)}` : `+ ${tx(c, v)}`);
const H2_RED = 'Réduire une expression, c\'est regrouper les termes de même nature : les termes en $x$ entre eux (on additionne leurs coefficients) et les nombres entre eux. Par exemple $ax + bx = (a + b)x$.';
const H2_EQ = 'On ne change pas les solutions d\'une équation en ajoutant (ou soustrayant) un même nombre aux deux membres, ni en multipliant (ou divisant) les deux membres par un même nombre non nul.';
const H2_MEQ = 'Pour mettre un problème en équation : 1) choisir l\'inconnue (ce que l\'on cherche), 2) traduire l\'énoncé par une égalité, 3) résoudre, 4) vérifier et conclure par une phrase.'.replace(/\d\) /g, '');
const PV = n => (n < 0 ? `(${n})` : `${n}`);
const PROD_OK = '$E$ est un produit, car la dernière opération à effectuer est une multiplication.';
const SOMME_OK = '$E$ est une somme, car la dernière opération à effectuer est une addition.';
const NI_SP = '$E$ n\'est ni une somme ni un produit.';
const ID_OK = 'C\'est une identité : en développant et en réduisant le membre de gauche, on obtient le membre de droite.';
const ID_NC = 'On ne peut pas conclure sans essayer toutes les valeurs de $x$.';
const ID_OUI = 'Oui : en développant et en réduisant le membre de gauche, on obtient exactement le membre de droite.';
const FOIS_DEPART = m => (m === 1 ? 'le nombre de départ' : m === 2 ? 'le double du nombre de départ' : 'le triple du nombre de départ');
const T = {
1: [
() => {
let a, b, c, d; do { a = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); b = this.randInt(-12, 12, [0]); d = this.randInt(-12, 12, [0]); } while (a + c === 0 || b + d === 0 || Math.abs(a + c) === 1);
const expr = `${tx(a)} ${sgn(b)} ${stx(c)} ${sgn(d)}`;
return Q({
title: 'Réduire une expression littérale',
statement: `Réduire l'expression :\n$$R = ${expr}$$\n**Écrire l'expression réduite.**`,
answerType: 'developpement',
answer: P(a + c, b + d).replace(/\s+/g, ''),
hint1: 'Repère d\'une part les termes en $x$, d\'autre part les nombres sans $x$, chacun avec le signe qui le précède, puis additionne-les séparément.',
hint2: H2_RED,
solution: `**Étape 1 (termes en $x$).** $${tx(a)} ${stx(c)} = (${a} ${sgn(c)})x = ${tx(a + c)}$.\n**Étape 2 (nombres).** $${b} ${sgn(d)} = ${b + d}$.\n**Conclusion :** $R = ${P(a + c, b + d)}$.`,
_v: { k: '4N5.reduire', a, b, c, d }
});
},
() => {
const a = this.randInt(2, 9) * this.randChoice([1, -1]), b = this.randInt(-15, 15, [0]), x = this.randInt(-6, 6, [0, 1]);
return Q({
title: 'Calculer la valeur d\'une expression littérale',
statement: `Calculer la valeur de l'expression $A = ${P(a, b)}$ pour $x = ${x}$.`,
answer: String(a * x + b),
hint1: `Remplace $x$ par $${x < 0 ? `(${x})` : x}$ : n'oublie pas que $${tx(a)}$ signifie $${a} \\times x$.`,
hint2: 'Calculer la valeur d\'une expression pour une valeur de $x$ : on remplace $x$ par ce nombre (entre parenthèses s\'il est négatif) et on respecte les priorités opératoires (multiplication avant addition).',
solution: `**Étape 1 (substitution).** $A = ${a} \\times ${x < 0 ? `(${x})` : x} ${sgn(b)}$.\n**Étape 2 (produit).** $${a} \\times ${x < 0 ? `(${x})` : x} = ${a * x}$.\n**Étape 3 (somme).** $${a * x} ${sgn(b)} = ${a * x + b}$.\n**Conclusion :** pour $x = ${x}$, $A = ${a * x + b}$.`,
_v: { k: '4N5.subst', a, b, x }
});
},
() => {
const k = this.randInt(2, 9), a = this.randInt(1, 9), b = this.randInt(2, 9, [k]), c = this.randInt(1, 9, [a]), m = this.randInt(2, 9, [k, b]), n = this.randInt(1, 9);
const produits = [`${k}(x + ${a})`, `(x + ${a}) \\times ${k}`, `${b}(${k}x - ${c})`, `(x + ${a})(x - ${c})`];
const sommes = [`${k}x + ${a}`, `${a} + ${k}x`, `${k}(x + ${a}) + ${c}`, `x + ${b}(x + ${c})`];
const differences = [`${k}x - ${a}`, `${b}(x + ${c}) - ${a}`];
const cible = this.randChoice(['produit', 'somme']);
const ok = cible === 'produit' ? this.randChoice(produits) : this.randChoice(sommes);
const faux = this.shuffle(cible === 'produit' ? [...sommes, ...differences] : produits).slice(0, 3);
return this._h4_mcq('4N5', t, {
title: cible === 'produit' ? 'Reconnaître un produit' : 'Reconnaître une somme',
statement: cible === 'produit'
? `Dans $${m}(${n} + x)$, la dernière opération à effectuer est une multiplication : c'est un **produit**.\nParmi les expressions suivantes, laquelle est aussi un **produit** ?`
: `Dans $${m}x + ${n}$, la dernière opération à effectuer est une addition : c'est une **somme**.\nParmi les expressions suivantes, laquelle est aussi une **somme** ?`,
hint1: 'Pour chaque expression, cherche la dernière opération à effectuer en respectant les priorités : les parenthèses d\'abord, puis les multiplications, puis les additions et soustractions.',
hint2: cible === 'produit'
? 'Une expression est un produit lorsque la dernière opération à effectuer est une multiplication. Une expression qui contient une multiplication n\'est pas forcément un produit.'
: 'Une expression est une somme lorsque la dernière opération à effectuer est une addition. Une expression qui contient une addition entre parenthèses n\'est pas forcément une somme.',
solution: `La dernière opération à effectuer dans $${ok}$ est ${cible === 'produit' ? 'une multiplication : c\'est un **produit**' : 'une addition : c\'est une **somme**'}.\nDans les trois autres expressions, la dernière opération est ${cible === 'produit' ? 'une addition ou une soustraction' : 'une multiplication'}.`,
_v: { k: '4N5.struct', cible }
}, `$${ok}$`, faux.map(e => `$${e}$`));
}
],
2: [
() => {
const m = this.randInt(2, 9), b = this.randInt(1, 20), x = this.randInt(-8, 15, [0]);
const op = this.randChoice(['add', 'sub']);
const res = op === 'add' ? m * x + b : m * x - b;
return Q({
title: 'Mettre en équation : « je pense à un nombre »',
statement: `Je pense à un nombre. Je le multiplie par $${m}$, puis ${op === 'add' ? `j'ajoute $${b}$` : `je soustrais $${b}$`} au résultat. J'obtiens $${res}$.\n**Quel est ce nombre ?**`,
answer: String(x),
hint1: `Appelle $x$ le nombre cherché et traduis chaque étape de la phrase : tu obtiens une équation du type $${m}x ${op === 'add' ? '+' : '-'} \\dots = \\dots$.`,
hint2: `${H2_MEQ} ${H2_EQ}`,
solution: `**Étape 1 (inconnue).** Soit $x$ le nombre pensé.\n**Étape 2 (équation).** $${m}x ${op === 'add' ? `+ ${b}` : `- ${b}`} = ${res}$.\n**Étape 3 (résolution).** $${m}x = ${res} ${op === 'add' ? `- ${b}` : `+ ${b}`} = ${m * x}$, donc $x = \\frac{${m * x}}{${m}} = ${x}$.\n**Vérification :** $${m} \\times ${x < 0 ? `(${x})` : x} ${op === 'add' ? `+ ${b}` : `- ${b}`} = ${res}$.\n**Conclusion :** le nombre pensé est $${x}$.`,
_v: { k: '4N5.pense', m, b: op === 'add' ? b : -b, res }
});
},
() => {
let a, b, c, d; do { a = this.randInt(-6, 6, [0]); b = this.randInt(-9, 9, [0]); c = this.randInt(-6, 6, [0]); d = this.randInt(-9, 9, [0]); } while (a + c === 0 || b + d === 0 || Math.abs(a + c) === 1 || Math.abs(b + d) === 1);
const expr = `${tx(a, 'x^2')} ${stx(b)} ${stx(c, 'x^2')} ${stx(d)}`;
return Q({
title: 'Réduire une expression avec des termes en $x^2$',
statement: `Réduire l'expression :\n$$B = ${expr}$$\n**Écrire l'expression réduite.**`,
answerType: 'developpement',
answer: this.formatPoly([a + c, b + d, 0]).replace(/\s+/g, ''),
hint1: 'Les termes en $x^2$ et les termes en $x$ ne sont pas de même nature : on ne peut pas les regrouper ensemble. Souligne d\'une couleur les uns, d\'une autre couleur les autres.',
hint2: `${H2_RED} Attention : $x^2$ et $x$ sont différents, $ax^2 + bx$ ne se réduit pas.`,
solution: `**Étape 1 (termes en $x^2$).** $${tx(a, 'x^2')} ${stx(c, 'x^2')} = ${tx(a + c, 'x^2')}$.\n**Étape 2 (termes en $x$).** $${tx(b)} ${stx(d)} = ${tx(b + d)}$.\n**Conclusion :** $B = ${tx(a + c, 'x^2')} ${stx(b + d)}$.`,
_v: { k: '4N5.reduire2', a, b, c, d }
});
},
() => {
const k = this.randInt(2, 9), a = this.randInt(1, 9), b = this.randInt(2, 9, [k]), c = this.randInt(1, 9);
const estProduit = this.randChoice([true, false]);
const E = estProduit
? this.randChoice([`${k}(x + ${a})`, `(${k}x + ${a}) \\times ${b}`, `${b}(${k}x + ${c})`])
: this.randChoice([`${k}x + ${a}`, `${k}(x + ${a}) + ${c}`, `${k}x + ${b}(x + ${c})`]);
return this._h4_mcq('4N5', t, {
title: 'Somme ou produit : choisir la bonne justification',
statement: `On considère l'expression $E = ${E}$.\n**Quelle affirmation est vraie ?**`,
hint1: 'Imagine que tu calcules $E$ pour une valeur de $x$, en respectant les priorités : quelle opération effectues-tu en dernier ?',
hint2: 'Ce qui compte n\'est pas la présence d\'un signe dans l\'expression, mais la **dernière** opération à effectuer : les parenthèses, puis les multiplications, puis les additions.',
solution: `On respecte les priorités : ${estProduit ? 'on calcule d\'abord ce qui est entre parenthèses, puis on multiplie' : 'on effectue d\'abord les parenthèses et les multiplications, puis on ajoute'}.\nLa dernière opération est ${estProduit ? 'une multiplication : $E$ est un **produit**' : 'une addition : $E$ est une **somme**'}.`,
_v: { k: '4N5.structJust', E }
}, estProduit ? PROD_OK : SOMME_OK, estProduit
? [SOMME_OK, '$E$ est une somme, car elle contient une addition.', NI_SP]
: [PROD_OK, '$E$ est un produit, car elle contient une multiplication.', NI_SP]);
},
() => {
let a, b, c, d, s; do { a = this.randInt(2, 8); c = this.randInt(1, 8, [a]); s = this.randInt(-5, 7, [0]); b = this.randInt(-9, 9, [0]); d = (a - c) * s + b; } while (d === 0);
const faux = this.shuffle([s + 1, s - 1, s + 2, s - 2, -s].filter((v, i, l) => v !== s && l.indexOf(v) === i)).slice(0, 3);
const w = faux[0];
return this._h4_mcq('4N5', t, {
title: 'Tester une égalité pour plusieurs valeurs',
statement: `On considère l'égalité :\n$$${P(a, b)} = ${P(c, d)}$$\n**Pour quelle valeur de $x$ cette égalité est-elle vraie ?**`,
hint1: 'Remplace $x$ par chaque nombre proposé dans **chaque membre séparément**, calcule les deux résultats et compare-les.',
hint2: `Par exemple, pour $x = ${w}$ : à gauche $${a} \\times ${PV(w)} ${sgn(b)} = ${a * w + b}$ et à droite $${c === 1 ? '' : `${c} \\times `}${PV(w)} ${sgn(d)} = ${c * w + d}$. Les résultats sont différents : cette valeur ne convient pas.`,
solution: `**Test de $x = ${s}$.** À gauche : $${a} \\times ${PV(s)} ${sgn(b)} = ${a * s + b}$. À droite : $${c === 1 ? '' : `${c} \\times `}${PV(s)} ${sgn(d)} = ${c * s + d}$.\nLes deux membres sont égaux : l'égalité est vraie pour $x = ${s}$.\nPour les autres valeurs proposées, les deux membres sont différents.`,
_v: { k: '4N5.testEg', a, b, c, d }
}, `$${s}$`, faux.map(v => `$${v}$`));
}
],
3: [
() => {
const l = this.randInt(3, 25), e = this.randInt(2, 15), L = l + e, Pm = 2 * (l + L);
return Q({
title: 'Problème : périmètre d\'un rectangle',
statement: `Un rectangle a une longueur qui dépasse sa largeur de $${e}$ cm. Son périmètre est égal à $${Pm}$ cm.\n**Quelle est sa largeur (en cm) ?**`,
answer: String(l),
hint1: `Note $x$ la largeur : exprime la longueur en fonction de $x$, puis écris le périmètre en fonction de $x$.`,
hint2: `Périmètre d'un rectangle : $2 \\times (\\text{longueur} + \\text{largeur})$. ${H2_EQ}`,
solution: `**Étape 1 (inconnue).** Soit $x$ la largeur en cm ; la longueur est $x + ${e}$.\n**Étape 2 (équation).** $2(x + x + ${e}) = ${Pm}$, soit $4x + ${2 * e} = ${Pm}$.\n**Étape 3 (résolution).** $4x = ${Pm} - ${2 * e} = ${4 * l}$, donc $x = \\frac{${4 * l}}{4} = ${l}$.\n**Vérification :** longueur $${L}$ cm et $2 \\times (${l} + ${L}) = ${Pm}$.\n**Conclusion :** la largeur mesure $${l}$ cm.`,
_v: { k: '4N5.perim', e, Pm }
});
},
() => {
const [p1, p2, de1, de2, que1, eMin, eMax] = this.randChoice([['Léa', 'la mère de Léa', 'de Léa', 'de la mère de Léa', 'que Léa', 22, 40], ['Tom', 'le grand-père de Tom', 'de Tom', 'du grand-père de Tom', 'que Tom', 45, 65], ['Inès', 'l\'oncle d\'Inès', 'd\'Inès', 'de l\'oncle d\'Inès', 'qu\'Inès', 18, 40], ['Noé', 'la tante de Noé', 'de Noé', 'de la tante de Noé', 'que Noé', 18, 40]]);
const y = this.randInt(5, 14), e = this.randInt(eMin, eMax), S = 2 * y + e;
return Q({
title: 'Problème : âges',
statement: `${p2.charAt(0).toUpperCase() + p2.slice(1)} a $${e}$ ans de plus ${que1}. La somme de leurs deux âges est égale à $${S}$ ans.\n**Quel est l'âge ${de1} ?**`,
answer: String(y),
hint1: `Note $x$ l'âge ${de1} : exprime l'âge ${de2} en fonction de $x$, puis traduis la somme des âges par une équation.`,
hint2: H2_MEQ,
solution: `**Étape 1 (inconnue).** Soit $x$ l'âge ${de1} ; ${p2} a $x + ${e}$ ans.\n**Étape 2 (équation).** $x + x + ${e} = ${S}$, soit $2x + ${e} = ${S}$.\n**Étape 3 (résolution).** $2x = ${S} - ${e} = ${2 * y}$, donc $x = ${y}$.\n**Vérification :** $${y} + ${y + e} = ${S}$.\n**Conclusion :** ${p1} a $${y}$ ans.`,
_v: { k: '4N5.ages', e, S }
});
},
() => {
if (this.randChoice([true, false])) {
const f = this.randInt(2, 7), a = this.randInt(1, 8), b = this.randInt(1, 6), q = f + b, r = f * a;
return this._h4_mcq('4N5', t, {
title: 'Identité ou non ?',
statement: `On considère l'égalité :\n$$${f}(x + ${a}) + ${tx(b)} = ${P(q, r)}$$\n**Quelle affirmation est vraie ?**`,
hint1: 'Développe le membre de gauche, réduis-le, puis compare le résultat avec le membre de droite.',
hint2: `Commence par $${f}(x + ${a}) = ${f}x + ${r}$. Une identité est une égalité vraie pour toutes les valeurs de la lettre : on la prouve par le calcul.`,
solution: `**Étape 1 (développement).** $${f}(x + ${a}) + ${tx(b)} = ${f}x + ${r} + ${tx(b)}$.\n**Étape 2 (réduction).** $${f}x + ${tx(b)} + ${r} = ${P(q, r)}$.\n**Conclusion :** on obtient le membre de droite, quelle que soit la valeur de $x$ : c'est une **identité**.`,
_v: { k: '4N5.identite', cas: 'id', f, a, b, q, r }
}, ID_OK, ['Ce n\'est pas une identité : elle est fausse pour $x = 0$.', ID_NC, 'C\'est une égalité vraie seulement pour $x = 1$.']);
}
const a = this.randInt(2, 8), c = this.randInt(1, a - 1), s = this.randInt(1, 5), b = this.randInt(1, 9), d = (a - c) * s + b, u = s + this.randInt(1, 3);
return this._h4_mcq('4N5', t, {
title: 'Identité ou non ?',
statement: `L'égalité\n$$${P(a, b)} = ${P(c, d)}$$\nest vraie pour $x = ${s}$.\n**Quelle affirmation est vraie ?**`,
hint1: 'Une égalité vraie pour une valeur n\'est pas forcément vraie pour les autres : essaie une autre valeur de $x$ en calculant chaque membre séparément.',
hint2: `Essaie par exemple $x = ${u}$. Une identité est vraie pour **toutes** les valeurs de $x$ : un seul contre-exemple suffit à prouver qu'une égalité n'en est pas une.`,
solution: `**Test de $x = ${u}$.** À gauche : $${a} \\times ${u} + ${b} = ${a * u + b}$. À droite : $${c === 1 ? '' : `${c} \\times `}${u} + ${d} = ${c * u + d}$.\nLes deux membres sont différents : $x = ${u}$ est un **contre-exemple**.\n**Conclusion :** l'égalité est vraie pour $x = ${s}$, mais ce n'est **pas** une identité.`,
_v: { k: '4N5.identite', cas: 'non', a, b, c, d, s, u }
}, `Ce n'est pas une identité : pour $x = ${u}$, le membre de gauche vaut $${a * u + b}$ et le membre de droite vaut $${c * u + d}$.`, [`C'est une identité, car elle est vraie pour $x = ${s}$.`, 'C\'est une identité : elle est vraie pour toutes les valeurs de $x$.', `Ce n'est pas une identité : pour $x = ${s}$, les deux membres sont différents.`]);
},
() => {
const f = this.randInt(3, 7), m = this.randInt(1, Math.min(3, f - 2)), a = this.randInt(1, 9), s = this.randChoice([1, -1]);
return Q({
title: 'Écrire le résultat d\'un programme de calcul',
statement: `Voici un programme de calcul :\n- choisir un nombre $x$ ;\n- ${s > 0 ? `lui ajouter $${a}$` : `lui soustraire $${a}$`} ;\n- multiplier le résultat par $${f}$ ;\n- soustraire ${FOIS_DEPART(m)}.\n**Exprimer le résultat en fonction de $x$, sous forme développée et réduite.**`,
answerType: 'developpement',
answer: P(f - m, s * f * a).replace(/\s+/g, ''),
hint1: 'Traduis chaque étape par une expression en $x$. La multiplication porte sur tout le résultat précédent : il faut des parenthèses.',
hint2: `Après les trois premières étapes, tu obtiens $${f}(${P(1, s * a)})$ : développe cette expression, puis réduis avec le dernier terme.`,
solution: `**Étape 1 (traduction).** Le résultat s'écrit $${f}(${P(1, s * a)}) - ${tx(m)}$.\n**Étape 2 (développement).** $${f}x ${sgn(s * f * a)} - ${tx(m)}$.\n**Étape 3 (réduction).** $${f}x - ${tx(m)} = ${tx(f - m)}$, donc le résultat est $${P(f - m, s * f * a)}$.`,
_v: { k: '4N5.progRed', f, m, a, s }
});
}
],
4: [
() => {
let F, pA, pB, x; do { pA = this.randInt(2, 8); pB = pA + this.randInt(2, 6); x = this.randInt(4, 30); F = (pB - pA) * x; } while (F > 200 || pB === 2 * pA);
const what = this.randChoice([['séances de piscine', 'séance', 'un abonnement annuel', 'abonnement annuel', 'de '], ['entrées au cinéma', 'entrée', 'une carte de fidélité', 'carte de fidélité', 'd\''], ['locations de vélo', 'location', 'une adhésion', 'adhésion', 'de ']]);
return Q({
title: 'Défi : comparer deux tarifs',
statement: `Pour des ${what[0]}, deux tarifs sont proposés :\n- **Tarif A** : ${what[2]} de $${F}$ €, puis $${pA}$ € par ${what[1]} ;\n- **Tarif B** : $${pB}$ € par ${what[1]}, sans ${what[3]}.\n**Pour combien ${what[4]}${what[0]} les deux tarifs coûtent-ils le même prix ?**`,
answer: String(x),
hint1: `Note $x$ le nombre ${what[4]}${what[0]} et écris le prix payé avec chaque tarif en fonction de $x$. Il reste à résoudre l'égalité des deux prix.`,
hint2: `${H2_EQ} Pour une équation avec l'inconnue dans les deux membres, on regroupe les termes en $x$ dans un membre et les nombres dans l'autre.`,
solution: `**Étape 1 (modélisation).** Tarif A : $${F} + ${pA}x$ ; tarif B : $${pB}x$.\n**Étape 2 (équation).** $${F} + ${pA}x = ${pB}x$.\n**Étape 3 (résolution).** $${F} = ${pB}x - ${pA}x = ${pB - pA}x$, donc $x = \\frac{${F}}{${pB - pA}} = ${x}$.\n**Vérification :** $${F} + ${pA} \\times ${x} = ${F + pA * x}$ et $${pB} \\times ${x} = ${pB * x}$.\n**Conclusion :** les deux tarifs coûtent le même prix pour $${x}$ ${what[0]}.`,
_v: { k: '4N5.tarifs', F, pA, pB }
});
},
() => {
const n = this.randInt(-10, 60), k = this.randChoice([3, 4, 5]);
const S = k * n + k * (k - 1) / 2;
return Q({
title: 'Défi : entiers consécutifs',
statement: `La somme de ${k === 3 ? 'trois' : k === 4 ? 'quatre' : 'cinq'} nombres entiers consécutifs est égale à $${S}$.\n**Quel est le plus petit de ces nombres ?**`,
answer: String(n),
hint1: 'Note $n$ le plus petit des nombres : comment s\'écrivent les suivants en fonction de $n$ ? Additionne-les et réduis.',
hint2: `Deux entiers consécutifs diffèrent de 1 : si le premier est $n$, les suivants sont $n + 1$, $n + 2$… ${H2_EQ}`,
solution: `**Étape 1 (inconnue).** Soit $n$ le plus petit nombre ; les nombres sont $${Array.from({ length: k }, (_, i) => (i ? `n + ${i}` : 'n')).join(' ; ')}$.\n**Étape 2 (équation).** Leur somme réduite vaut $${k}n + ${k * (k - 1) / 2}$, donc $${k}n + ${k * (k - 1) / 2} = ${S}$.\n**Étape 3 (résolution).** $${k}n = ${S} - ${k * (k - 1) / 2} = ${k * n}$, donc $n = ${n}$.\n**Conclusion :** les nombres sont $${Array.from({ length: k }, (_, i) => n + i).join(' ; ')}$ ; le plus petit est $${n}$.`,
_v: { k: '4N5.consec', k2: k, S }
});
},
() => {
const q = this.randInt(2, 6), m = this.randInt(1, 3), f = q + m, a = this.randInt(2, 9), n = f * a;
return Q({
title: 'Défi : programmes de calcul équivalents',
statement: `Voici deux programmes de calcul :\n- **Programme A** : choisir un nombre $x$, lui ajouter $${a}$, multiplier le résultat par $${f}$, puis soustraire ${FOIS_DEPART(m)} ;\n- **Programme B** : choisir un nombre $x$, le multiplier par $${q}$, puis ajouter un nombre $n$.\n**Quelle valeur de $n$ rend les deux programmes équivalents ?**`,
answer: String(n),
hint1: 'Traduis le programme A par une expression en $x$, développe-la et réduis-la, puis compare-la au programme B.',
hint2: `Le programme A donne $${f}(x + ${a}) - ${tx(m)}$. Deux programmes sont équivalents s'ils donnent le même résultat pour toute valeur de $x$.`,
solution: `**Étape 1 (programme A).** $${f}(x + ${a}) - ${tx(m)} = ${f}x + ${n} - ${tx(m)} = ${P(q, n)}$.\n**Étape 2 (comparaison).** Le programme B donne $${q}x + n$. Les deux programmes donnent le même résultat pour toute valeur de $x$ lorsque $n = ${n}$.\n**Conclusion :** $n = ${n}$.`,
_v: { k: '4N5.progEq', f, m, a, q }
});
},
() => {
let f, a, b, c, L0; do { f = this.randInt(3, 7); b = this.randInt(1, f - 2); a = this.randInt(1, 6); c = this.randInt(1, 8); L0 = f * a - c; } while (L0 === 0);
const juste = this.randChoice([true, false]), q = f - b, faux = f * a + c, r = juste ? L0 : faux;
const non = (g, d) => `Non : pour $x = 0$, le membre de gauche vaut $${g}$ et le membre de droite vaut $${d}$.`;
return this._h4_mcq('4N5', t, {
title: 'Défi : identité ou erreur de signe ?',
statement: `L'égalité suivante est-elle une identité ?\n$$${f}(x + ${a}) - (${P(b, c)}) = ${P(q, r)}$$`,
hint1: 'Développe le premier produit, supprime la parenthèse précédée du signe $-$, réduis le membre de gauche, puis compare-le au membre de droite.',
hint2: `Commence par $${f}(x + ${a}) = ${f}x + ${f * a}$. Attention au signe $-$ devant la seconde parenthèse : il change le signe de tous ses termes.`,
solution: `**Étape 1 (membre de gauche).** $${f}(x + ${a}) - (${P(b, c)}) = ${f}x + ${f * a} - ${tx(b)} - ${c} = ${P(q, L0)}$.\n**Étape 2 (comparaison).** ${juste ? 'On obtient exactement le membre de droite, quelle que soit la valeur de $x$.\n**Conclusion :** c\'est une **identité**.' : `Le membre de droite est $${P(q, r)}$. Pour $x = 0$, le membre de gauche vaut $${L0}$ et le membre de droite vaut $${r}$.\n**Conclusion :** ce n'est **pas** une identité.`}`,
_v: { k: '4N5.identiteMoins', f, a, b, c, q, r }
}, juste ? ID_OUI : non(L0, r), juste
? [non(faux, L0), 'Non : elle n\'est vraie que pour $x = 0$.', ID_NC]
: [ID_OUI, 'Oui : elle est vraie pour $x = 0$.', non(r, L0)]);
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N5() {
if (Math.random() < 0.5) {
const a = rnd(2, 6), b = rnd(2, 9), c = rnd(a + 1, 12);
const sorte = rnd(1, 3), dev = `$= ${c}x - ${a}x + ${a * b}$`, juste = G.formatPoly(c - a, a * b), plus = { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' };
if (sorte === 1) {
return {
type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 4,
lignes: [`$${c}x - ${a}(x - ${b})$`, dev, `$= ${juste}$`, `$= ${c - a + a * b}x$`],
pourquoi: `Un terme en $x$ et un nombre ne se regroupent pas : l'expression $${juste}$ est déjà réduite.`,
correction: `On s'arrête à la ligne 3 : $${juste}$.`,
demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus,
indice: 'Teste les lignes avec $x = 0$.', indice2: 'À chaque ligne, quels termes a-t-on regroupés ? Sont-ils de même sorte ?'
};
}
if (sorte === 2) {
return {
type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 3,
lignes: [`$${c}x - ${a}(x - ${b})$`, dev, `$= ${G.formatPoly(c + a, a * b)}$`],
pourquoi: `Le signe devant $${a}x$ est $-$ : $${c}x - ${a}x = ${G.formatPoly(c - a, 0)}$.`,
correction: `$${c}x - ${a}x + ${a * b} = ${juste}$.`,
demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus,
indice: 'Teste les lignes avec $x = 1$.', indice2: 'Quand on regroupe des termes, chacun garde le signe écrit devant lui.'
};
}
return {
type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 2,
lignes: [`$${c}x - ${a}(x - ${b})$`, `$= ${c}x - ${a}x - ${a * b}$`, `$= ${G.formatPoly(c - a, -a * b)}$`],
pourquoi: `$-${a}$ multiplie aussi $-${b}$, et le produit de deux nombres négatifs est positif : $-${a} \\times (-${b}) = +${a * b}$.`,
correction: `$${c}x - ${a}x + ${a * b} = ${G.formatPoly(c - a, a * b)}$.`,
demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: G.formatPoly(c - a, a * b), plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' },
indice: 'Teste les lignes avec $x = 0$.', indice2: 'Entoure le signe avec le nombre placé devant la parenthèse, puis distribue.'
};
}
const x = rnd(2, 9), c = rnd(2, 4), k = rnd(2, 5), a = c + k, b = rnd(1, 9), d = k * x + b;
const cas = x > 2 ? rnd(1, 3) : 1;
if (cas > 1) {
const v3 = cas === 2 ? d + b : d - b;
return {
type: 'relations', sujet: 'résoudre une équation', intro: `${nom()} résout l'équation $${a}x + ${b} = ${c}x + ${d}$.`, fausse: cas + 1, v: { x },
lignes: [`$${a}x + ${b} = ${c}x + ${d}$`, `$${k}x + ${b} = ${d}$`, `$${k}x = ${v3}$`, `$x = ${cas === 2 ? G.formatFraction(v3, k) : v3 - k}$`],
pourquoi: cas === 2 ? `Pour faire disparaître $+ ${b}$ à gauche, on **soustrait** $${b}$ aux deux membres.` : `$${k}x$ veut dire $${k} \\times x$ : pour isoler $x$, on **divise** les deux membres par $${k}$, on ne soustrait pas $${k}$.`,
correction: `${cas === 2 ? `$${k}x = ${d} - ${b} = ${d - b}$, puis ` : ''}$x = ${d - b} \\div ${k} = ${x}$.`,
demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: cas === 2 ? `Quelle opération fait disparaître $+ ${b}$ dans le membre de gauche ?` : `Que veut dire l'écriture $${k}x$ ? Quelle opération laisse $x$ seul ?`
};
}
return {
type: 'relations', sujet: 'résoudre une équation', intro: `${nom()} résout l'équation $${a}x + ${b} = ${c}x + ${d}$.`, fausse: 2, v: { x },
lignes: [`$${a}x + ${b} = ${c}x + ${d}$`, `$${a + c}x + ${b} = ${d}$`, `$${a + c}x = ${d - b}$`, `$x = ${G.formatFraction(d - b, a + c)}$`],
pourquoi: `Pour faire disparaître $${c}x$ à droite, on **soustrait** $${c}x$ aux deux membres : à gauche, il reste $${k}x$.`,
correction: `$${G.formatPoly(k, b)} = ${d}$, puis $${G.formatPoly(k, 0)} = ${d - b}$ et $x = ${x}$.`,
demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: 'Remplace $x$ par la solution trouvée dans l\'équation de départ.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_4N5(tier) {
if (tier > 3) return null;
const k = rnd(2, 9), a = rnd(2, 9), x = rnd(2, 9), S = k * (x + a);
const body = rect(50, 34, 130, 90, BLUE) + rect(180, 34, 90, 90, RED) + T(115, 26, 'x') + T(225, 26, String(a)) + T(36, 84, String(k));
if (tier === 3) {
return exo({
title: 'Trouver x à partir d\'une aire', skill: 'Mettre en équation à l\'aide d\'une figure',
statement: `${svg(300, 150, `Rectangle de largeur ${k} partagé en deux rectangles de longueurs x et ${a}. Aire totale ${S}.`, body + T(160, 144, `aire totale : ${S}`, { s: 13 }))}L'aire totale de ce rectangle est $${S}$. Combien vaut $x$ ?`, answer: String(x),
hint1: 'Écris l\'aire totale en fonction de $x$.', hint2: `La longueur totale est $x + ${a}$, la largeur est $${k}$.`,
solution: `$${k}(x + ${a}) = ${S}$, donc $x + ${a} = ${S} \\div ${k} = ${S / k}$ et $x = ${S / k} - ${a} = ${x}$.\n\nOn peut aussi développer : $${k}x + ${k * a} = ${S}$.`
});
}
return exo({
title: 'Développer avec un rectangle partagé', skill: 'Développer un produit à l\'aide d\'une aire', answerType: 'developpement', placeholder: 'Par exemple 3x + 12',
statement: `${svg(300, 140, `Rectangle de largeur ${k} partagé en deux rectangles de longueurs x et ${a}.`, body)}Ce rectangle a pour aire $${k}(x + ${a})$. Écrire cette aire sous forme développée.`, answer: `${k}x + ${k * a}`,
hint1: 'Calcule l\'aire de chacun des deux petits rectangles.', hint2: `Le premier a pour côtés $${k}$ et $x$. Et le second ?`,
solution: `Aire du premier rectangle : $${k} \\times x = ${k}x$. Aire du second : $${k} \\times ${a} = ${k * a}$.\n\nDonc $${k}(x + ${a}) = ${k}x + ${k * a}$ : $${k}$ multiplie les **deux** termes.`
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_4N5(tier) {
if (tier > 3) return null;
const divise = tier === 1 || Math.random() < 0.5, k = rnd(2, 9), a = rnd(2, 9), x = rnd(2, 9) * (tier === 3 ? pick([1, -1]) : 1), S = x + a;
if (divise) {
if (S === 0) return this.methode_4N5(tier);
return comparer({
sujet: `On résout l'équation $${k}(x + ${a}) = ${k * S}$.`,
lea: `Elle développe : $${k}x + ${k * a} = ${k * S}$, puis $${k}x = ${k * x}$, et enfin $x = ${x}$.`,
tom: `Il divise d'abord les deux membres par $${k}$ : $x + ${a} = \\square$, puis il trouve $x = ${x}$.`,
answer: String(S), indice1: 'Diviser les deux membres d\'une équation par un même nombre non nul ne change pas ses solutions.', indice2: `Calcule $${k * S} \\div ${k}$.`,
solution: `$${k * S} \\div ${k} = ${S}$, donc $x + ${a} = ${S}$. On retire $${a}$ aux deux membres : la solution est $${x}$.`,
choix: `Le second membre $${k * S}$ est un multiple de $${k}$ : diviser d'abord est plus court. Si la division ne tombait pas juste, développer éviterait des fractions.`
});
}
const m = rnd(2, 6), n = m + rnd(1, 5), b = rnd(1, 9), c = (n - m) * x + b;
if (c === 0) return this.methode_4N5(tier);
return comparer({
sujet: `On résout l'équation $${n}x + ${b} = ${m}x ${sg(c)}$.`,
lea: `Elle retire $${m}x$ aux deux membres : $${n - m === 1 ? '' : n - m}x + ${b} = ${c}$, puis elle trouve $x = ${x}$.`,
tom: `Il retire $${n}x$ aux deux membres : $${b} = \\square x ${sg(c)}$, puis il trouve lui aussi $x = ${x}$.`,
answer: String(m - n), indice1: `Que reste-t-il de $${m}x$ quand on retire $${n}x$ ?`, indice2: `Calcule $${m} - ${n}$.`,
solution: `$${m}x - ${n}x = ${m - n === -1 ? '-' : m - n}x$ : le nombre caché est $${m - n}$.`,
choix: 'Les deux marchent. Léa retire le plus petit des deux termes en $x$ : elle garde un coefficient positif, ce qui évite des erreurs de signe.'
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const repPoly = G.atelier.repPoly;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const code = G.atelierFigures.code;
const lis = (texte, faute) => {
const s = texte.replace(/\s|\$/g, ''); let i = 0, a = 0, b = 0;
while (i < s.length) {
let e = 1, n = '';
if (s[i] === '+' || s[i] === '-') { e = s[i] === '-' ? -1 : 1; i++; }
while (/\d/.test(s[i] || '')) n += s[i++];
const k = n === '' ? 1 : Number(n);
if (s[i] === 'x') { a += e * k; i++; } else if (s[i] === '(') {
const j = s.indexOf(')', i), [u, v] = lis(s.slice(i + 1, j), faute); i = j + 1;
a += e * k * u; b += (faute === 'signe' && e < 0 ? k : e * (faute === 'facteur' ? 1 : k)) * v;
} else if (n === '') return [NaN, NaN]; else b += e * k;
}
return [a, b];
};
const sol = (a, b, c, d) => ([a, b, c, d].every(Number.isInteger) && a !== c ? rep(d - b, a - c) : null);
const equation = (s) => { const m = s.match(/\$\$([^$=]+)=([^$=]+)\$\$/); return m && [m[1], m[2]]; };
const SIGNE = 'Regarde la parenthèse précédée du signe $-$ : seul son premier terme a changé de signe. Le signe $-$ change le signe de chaque terme.';
const FACTEUR = 'Le facteur placé devant la parenthèse n\'a multiplié que le premier terme. Il multiplie tous les termes de la parenthèse.';
const NOMBRE = 'Un nombre est passé dans l\'autre membre avec la même opération. On fait disparaître un nombre ajouté en le soustrayant aux deux membres, et inversement.';
const TERME = 'Tu as ajouté les deux termes en $x$. Pour faire disparaître celui d\'un membre, on le soustrait aux deux membres.';
const DIVISER = 'C\'est la valeur du terme en $x$ tout entier. Il reste à diviser les deux membres par le nombre placé devant $x$.';
const RETIRER = 'Le nombre placé devant $x$ multiplie $x$ : pour isoler $x$, on divise par ce nombre, on ne le soustrait pas.';
const PLUSIEURS = 'Reprends étape par étape : le signe de chaque terme, puis la même opération sur les deux membres, jusqu\'à diviser par le nombre placé devant $x$.';
const fusion = (l) => l.reduce((t, z) => { const vu = t.find((y) => y.a === z.a); if (vu) vu.m = PLUSIEURS; else t.push({ ...z }); return t; }, []);
const erreursEquation = ([g, d]) => {
const [a, b] = lis(g), [c, e] = lis(d), l = [], juste = sol(a, b, c, e), e0 = `${g}|${d}`.replace(/\s/g, '');
const pose = (r, m) => { const vu = l.find((z) => z.a === r); if (vu) vu.m = PLUSIEURS; else if (r !== null && r !== juste) l.push({ a: r, m }); };
if (/-\d*\(/.test(e0)) pose(sol(...lis(g, 'signe'), ...lis(d, 'signe')), SIGNE);
if (/\d\(/.test(e0)) pose(sol(...lis(g, 'facteur'), ...lis(d, 'facteur')), FACTEUR);
if (c) pose(sol(a, b, -c, e), TERME);
if (b) pose(sol(a, -b, c, e), NOMBRE);
if (Math.abs(a - c) > 1 && e !== b) { pose(String(e - b), DIVISER); pose(String(e - b - (a - c)), RETIRER); }
return l;
};
const balance = (g, d) => {
const plateau = (m, [n, k]) => {
let s = L(m - 68, 0, m + 68, 0, { w: 3 });
for (let i = 0; i < n; i++) s += rect(m - 11 * n + 22 * i + 0.5, -23, 21, 21, { fond: C.bleu, w: 1.4 }) + T(m - 11 * n + 22 * i + 11, -8, 'x', { t: 13 });
const b = n ? -25 : -2;
return k ? s + polygone([[m - 27, b], [m + 27, b], [m + 20, b - 23], [m - 20, b - 23]], { fond: C.orange, w: 1.4 }) + T(m, b - 7, `${k} kg`, { t: 12 }) : s;
};
const dit = ([n, k]) => [n && `${n} ${n > 1 ? 'boîtes' : 'boîte'} de masse x`, k && `un poids de ${k} kg`].filter(Boolean).join(' et ');
return fig(`Balance en équilibre. Plateau de gauche : ${dit(g)}. Plateau de droite : ${dit(d)}.`,
plateau(72, g) + plateau(228, d) + L(72, 9, 228, 9, { w: 3 }) + L(72, 0, 72, 9) + L(228, 0, 228, 9) + polygone([[150, 9], [137, 28], [163, 28]], { fond: C.gris, w: 1.4 }));
};
const n1 = (n) => [...Array(n).keys()];
const MOTIFS = [
{ a: 2, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [0, -i - 1]])] },
{ a: 3, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1]])] },
{ a: 4, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1], [0, -i - 1]])] },
...[3, 4, 5].map((l) => ({ a: 2, b: l, c: (n) => [...n1(l).map((i) => [i, 0]), ...n1(n).flatMap((i) => [[0, -i - 1], [l - 1, -i - 1]])] })),
...[3, 4].map((p) => ({ a: p, b: 2 * p - 1, c: (n) => [...n1(2 * p - 1).map((j) => [0, j]), ...n1(p).flatMap((j) => n1(n).map((i) => [i + 1, 2 * j]))] })),
...[1, 2, 3].map((h) => ({ a: 2, b: 2 * h + 4, c: (n) => n1(n + 2).flatMap((i) => n1(h + 2).filter((j) => i === 0 || i === n + 1 || j === 0 || j === h + 1).map((j) => [i, j])) })),
{ a: 3, b: 2, c: (n) => [[0, 0], [0, 1], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [i + 1, 1]])] },
{ a: 5, b: 1, c: (n) => [[0, 0], ...n1(n).flatMap((i) => [[i + 1, 0], [-i - 1, 0], [0, -i - 1], [i + 1, i + 1], [-i - 1, i + 1]])] }
];
const motif = (m) => {
const E = [1, 2, 3].map((n) => { const P = m.c(n), X = P.map((p) => p[0]), Y = P.map((p) => p[1]); return { P, x: Math.min(...X), y: Math.max(...Y), l: Math.max(...X) - Math.min(...X) + 1 }; });
const u = Math.min(17, 260 / E.reduce((s, e) => s + e.l, 0)); let x0 = 0, s = '';
E.forEach((e, k) => {
const w = Math.max(e.l * u, 46), dx = x0 + (w - e.l * u) / 2;
s += e.P.map(([x, y]) => rect(dx + (x - e.x) * u, (y - e.y - 1) * u, u, u, { fond: C.bleu, f: 0.45, w: 1.2 })).join('') + T(x0 + w / 2, 18, `étape ${k + 1}`, { t: 13 });
x0 += w + 24;
});
return fig(`Motif de carreaux qui grandit. ${E.map((e, k) => `Étape ${k + 1} : ${e.P.length} carreaux`).join(', ')}.`, s);
};
const deuxFigures = (p, cp, a, b) => {
const R = p === 3 ? 58 : 50, P = n1(p).map((i) => { const t = Math.PI / 2 + Math.PI / p + 2 * Math.PI * i / p; return [60 + R * Math.cos(t), R * Math.sin(t)]; });
const bas = Math.max(...P.map((q) => q[1])), y = bas - 62;
return P.map((q, i) => code(q, P[(i + 1) % p])).join('') + polygone(P, { fond: C.bleu }) + T(60, bas + 19, cp)
+ rect(170, y, 120, 62, { fond: C.orange }) + T(230, y - 8, b) + T(156, y + 36, a);
};
const POLY = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4N5(q, o) {
if (q.fautes && /^Tester si un nombre est solution$/.test(q.title)) return [];
const t = q.title, s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), N = o.nombres(s), P = (l) => o.polynome(l), A = Number(q.answer);
const E = equation(s);
if (/^Trouver l'erreur/.test(t)) {
return [{ a: '1', m: 'La ligne 1 recopie l\'énoncé : elle ne peut pas être fausse. Compare chaque ligne avec la précédente.' },
{ a: ['2', '3', '4'].filter((z) => z !== String(q.answer)), m: 'Ce n\'est pas la première ligne fausse. Passe d\'une ligne à la suivante : quelle opération a été faite, et est-elle juste ?' }];
}
if (/^Corriger l'erreur : dév/.test(t)) {
const f = lis(s.split('Ce travail')[0].match(/\$[^$]*\$/g).pop().replace(/=/g, ''));
return [{ a: P(f), m: 'C\'est le résultat écrit dans ce travail, qui est faux. Reprends le calcul à partir de la ligne 1.' }];
}
if (/^Corriger l'erreur/.test(t)) {
const f = s.split('Ce travail')[0].match(/\$[^$]*\$/g).pop().replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/, '$1/$2').match(/-?\d+(?:\/\d+)?/);
return f ? [{ a: f[0], m: 'C\'est la solution écrite dans ce travail, qui est fausse. Remplace $x$ par ce nombre dans l\'équation de départ pour le voir.' }] : [];
}
switch (t) {
case 'Calculer la valeur d\'une expression littérale': {
const [a, b] = lis(s.match(/A = ([^$]+)\$/)[1]), x = Number(s.match(/x = (-?\d+)/)[1]);
return [
...(x > 0 ? [{ a: String(Number(`${a}${x}`) + b), m: `Tu as écrit $${x}$ à la place de $x$, à côté de $${a}$. Or $${a}x$ veut dire $${a} \\times x$.` }] : []),
{ a: String(a + x + b), m: `Tu as ajouté $${a}$ et $${par(x)}$. Le signe caché entre $${a}$ et $x$ est $\\times$.` },
...(x < 0 ? [{ a: String(-a * x + b), m: 'Vérifie le signe du produit : on multiplie un nombre positif par un nombre négatif.' }] : []),
{ a: String(a * (x + b)), m: 'Tu as fait l\'addition ou la soustraction en premier. La multiplication est prioritaire.' },
{ a: String(a * x), m: 'C\'est la valeur du premier terme. Il reste à tenir compte du second.' }
];
}
case 'Développement par simple distributivité': case 'Développer un produit par un nombre': case 'Distributivité avec un facteur négatif': case 'Développer puis réduire avec constante': {
const e = s.match(/= ([^$]+)\$\$/)[1], [a, b] = lis(e), [, k, d, c] = e.replace(/\s/g, '').match(/^(-?\d*)\(([^)]*)\)(.*)$/), [u, v] = lis(d), K = Number(k), w = c ? lis(c)[1] : 0;
return [
{ a: P([a, v + w]), m: w && v + w === K * v ? 'Le terme en $x$ est juste. Reprends les nombres : le facteur multiplie le second terme de la parenthèse, puis il reste un nombre à ajouter.' : `Le facteur $${k}$ n'a multiplié que le premier terme de la parenthèse. Il multiplie aussi le second.` },
...(w && v + w !== K * v ? [{ a: P([a, K * v]), m: 'La parenthèse est bien développée. Il reste un nombre à ajouter, celui qui est écrit après elle.' }] : []),
{ a: P([a, -K * v + w]), m: 'Vérifie le signe du second produit : applique la règle des signes au facteur et au second terme.' },
...(K + u === a ? [] : [{ a: P([K + u, b]), m: `Tu as ajouté $${k}$ et $${u}$ devant $x$. Développer, c'est multiplier : on calcule $${k} \\times ${u}x$.` }]),
{ a: `${a + b}x`, m: 'Un terme en $x$ et un nombre ne se regroupent pas : $2x + 3$ n\'est pas égal à $5x$. L\'expression garde deux termes.' }
];
}
case 'Développer avec un rectangle partagé': {
const [k, a] = [N[0], N[1]];
return [
{ a: `${k}x+${a}`, m: `Tu n'as multiplié que $x$ par $${k}$. Le second rectangle a aussi une largeur de $${k}$ : quelle est son aire ?` },
{ a: `x+${k * a}`, m: `L'aire du premier rectangle n'est pas $x$ : ses côtés mesurent $${k}$ et $x$.` },
{ a: [`${k * a}x`, `${k + k * a}x`], m: 'Additionne les aires des deux rectangles. L\'une dépend de $x$, l\'autre non : la somme garde deux termes.' }
];
}
case 'Réduire une expression littérale': {
const e = s.match(/R = ([^$]+)\$\$/)[1], [a, b] = lis(e), M = e.replace(/\s/g, '').match(/[+-]?[^+-]+/g), X = M.filter((m) => /x/.test(m)).map((m) => lis(m)[0]), K = M.filter((m) => !/x/.test(m)).map(Number);
return [
{ a: `${a + b}x`, m: 'Un terme en $x$ et un nombre ne se regroupent pas : $2x + 3$ n\'est pas égal à $5x$. L\'expression garde deux termes.' },
{ a: P([a, K[0] - K[1]]), m: 'Les termes en $x$ sont justes. Reprends les nombres, chacun avec le signe écrit devant lui.' },
{ a: P([X[0] - X[1], b]), m: 'Les nombres sont justes. Reprends les termes en $x$, chacun avec le signe écrit devant lui.' },
{ a: P([a, 0, b]), m: 'Ajouter des $x$ donne encore des $x$, pas des $x^2$ : $2x + 3x$, c\'est $5$ fois $x$.' }
];
}
case 'Réduire une expression avec des termes en $x^2$': {
const M = [...s.match(/B = ([^$]+)\$\$/)[1].replace(/\s/g, '').matchAll(/([+-]?)(\d*)x(\^2)?/g)].map((m) => [Number(`${m[1]}${m[2] || 1}`), !!m[3]]), c = M.filter((m) => m[1]).map((m) => m[0]), x = M.filter((m) => !m[1]).map((m) => m[0]);
const [u, v] = [c[0] + c[1], x[0] + x[1]];
return [
{ a: [`${u + v}x^2`, `${u + v}x`, `${u + v}x^3`], m: 'Les $x^2$ et les $x$ ne sont pas de même sorte : on ne peut pas les regrouper. L\'expression garde deux termes.' },
{ a: P([c[0] - c[1], v, 0]), m: 'Les termes en $x$ sont justes. Reprends les termes en $x^2$, chacun avec le signe écrit devant lui.' },
{ a: P([u, x[0] - x[1], 0]), m: 'Les termes en $x^2$ sont justes. Reprends les termes en $x$, chacun avec le signe écrit devant lui.' }
];
}
case 'Factorisation par un facteur commun simple': {
const [k] = N, b = lis(s.match(/\$\$([^$]+)\$\$/)[1])[1];
return [
{ a: `${k}(x+${b})`, m: `Développe pour contrôler : $${k} \\times ${b}$ est trop grand. Le second terme aussi doit être divisé par $${k}$.` },
{ a: `x(${k}+${b})`, m: `$x$ n'est pas un facteur commun : il n'apparaît pas dans $${b}$. L'énoncé demande de factoriser par $${k}$.` }
];
}
case 'Écrire le résultat d\'un programme de calcul': {
const [a, k] = N, r = /soustraire \$\d+\$/.test(s) ? -a : a, mot = (s.match(/soustraire le (double|triple|quadruple) du/) || [])[1], m = { double: 2, triple: 3, quadruple: 4 }[mot] || 1, fin = `le ${mot ? `${mot} du ` : ''}nombre de départ`;
return [
{ a: P([k - m, r]), m: `Le facteur $${k}$ multiplie tout le résultat précédent : il faut des parenthèses, puis développer les deux termes.` },
{ a: P([k, k * r]), m: `Les trois premières étapes sont bien traduites. Il reste à soustraire ${fin}.` },
{ a: P([k - m, -k * r]), m: 'Vérifie le signe du nombre : ajoute-t-on ou soustrait-on à la deuxième étape ?' },
{ a: P([k + m, k * r]), m: `La dernière étape est une soustraction : on retire ${fin}.` },
...(m > 1 ? [{ a: P([k - 1, k * r]), m: 'Tu as retiré le nombre de départ une seule fois. Relis la dernière étape du programme.' }] : [])
];
}
case 'Reconnaître un produit':
return [{ a: /./, m: 'Calcule cette expression pour $x = 1$ en respectant les priorités : la dernière opération n\'est pas une multiplication.' }];
case 'Reconnaître une somme':
return [{ a: /./, m: 'Ici, l\'addition ou la soustraction est entre parenthèses : on la fait en premier. Quelle opération reste-t-il à la fin ?' }];
case 'Somme ou produit : choisir la bonne justification':
return [
{ a: /ni une somme/, m: 'La dernière opération à effectuer donne toujours un nom à l\'expression. Cherche laquelle c\'est.' },
{ a: /elle contient/, m: 'Contenir une opération ne suffit pas : c\'est la dernière opération effectuée qui donne le nom de l\'expression.' },
{ a: /dernière/, m: 'Calcule $E$ pour $x = 1$, étape par étape, en respectant les priorités : quelle opération fais-tu en dernier ?' }
];
case 'Tester une égalité pour plusieurs valeurs': {
const [a, b] = lis(E[0]), [c, d] = lis(E[1]);
return q.options.map((x) => { const v = Number(x.replace(/\$/g, '')); return { a: x, m: `Pour $x = ${v}$, on trouve $${a * v + b}$ à gauche et $${c * v + d}$ à droite : l'égalité est fausse.` }; });
}
case 'Tester si un nombre est solution': {
const [a, b] = lis(E[0]), v = Number(s.match(/x = (-?\d+)/)[1]);
return [{ a: ['Oui', 'Non'], m: `Remplace $x$ par $${v}$ dans le membre de gauche : $${a} \\times ${v} ${plus(b)} = ${a * v + b}$. Compare avec le membre de droite.` }];
}
case 'Identité ou non ?': case 'Défi : identité ou erreur de signe ?':
return [
{ a: /car elle est vraie|^Oui : elle est vraie pour/, m: 'Une identité est vraie pour toutes les valeurs de $x$. Une seule valeur qui convient ne prouve rien.' },
{ a: /n'est vraie que|seulement/, m: 'As-tu essayé d\'autres valeurs, par exemple $x = 1$ ? Puis développe et réduis le membre de gauche.' },
{ a: /les deux membres sont différents/, m: 'Calcule les deux membres pour cette valeur : sont-ils vraiment différents ?' },
{ a: /^Non|^Ce n'est pas/, m: 'Refais le calcul des deux membres pour cette valeur, avec des parenthèses. Trouves-tu les nombres annoncés ?' },
{ a: /toutes les valeurs|développant/, m: 'Développe et réduis le membre de gauche, en surveillant les signes. Obtiens-tu exactement le membre de droite ?' }
];
case 'Défi : programmes de calcul équivalents': {
const [a, k] = N;
return [
{ a: String(a), m: `Dans le programme A, le nombre $${a}$ est ajouté avant la multiplication : il est donc multiplié lui aussi.` },
{ a: String(a + k), m: `Tu as ajouté $${a}$ et $${k}$. Dans le programme A, on multiplie le résultat par $${k}$.` }
];
}
case 'Comparer deux méthodes': {
if (/divise/.test(s)) {
const [k, a, S] = N, x = S / k - a;
return [{ a: String(S), m: `C'est le second membre de départ. Tom divise les deux membres par $${k}$, donc celui-là aussi.` },
{ a: String(x), m: 'C\'est la solution de l\'équation. On demande le second membre juste après la division.' },
{ a: String(S - k), m: `Tu as soustrait $${k}$. Tom divise les deux membres par $${k}$.` }];
}
const [a] = lis(s.match(/équation \$([^=]+)=/)[1]), [c] = lis(s.match(/équation \$[^=]+=([^$]+)\$/)[1]);
return [{ a: String(a - c), m: `À droite, Tom part de $${c}x$ et retire $${a}x$. ${a === 2 * c ? 'Que reste-t-il' : 'Dans quel ordre écrit-on cette soustraction'} ?` },
{ a: String(a + c), m: `Tom retire $${a}x$ : c'est une soustraction, pas une addition.` },
...(a === 2 * c ? [] : [{ a: String(c), m: `C'est le nombre de $x$ avant que Tom retire $${a}x$ aux deux membres.` }])];
}
case 'Trouver x à partir d\'une aire': {
const lab = q.statement.match(/largeur (\d+) .* x et (\d+)\. Aire totale (\d+)/); if (!lab) return [];
const [k, a, S] = lab.slice(1).map(Number);
return [{ a: rep(S, k), m: `C'est la longueur totale du rectangle. Elle est formée de $x$ et de $${a}$.` },
{ a: rep(S - a, k), m: `Tu as retiré $${a}$ de l'aire. Mais $${a}$ est une longueur : l'aire du second rectangle est $${k} \\times ${a}$.` },
{ a: String(S - k * a), m: `C'est l'aire du premier rectangle. Ses côtés mesurent $${k}$ et $x$.` }];
}
case 'Équation avec quotient $\\frac{x}{a} + b = c$': {
const m = s.match(/\{x\}\{(\d+)\} ([+-]) (\d+) = (-?\d+)/), a = Number(m[1]), b = Number(m[2] + m[3]), c = Number(m[4]);
return [{ a: String((c + b) * a), m: NOMBRE }, { a: String(c - b), m: `C'est la valeur du quotient $\\frac{x}{${a}}$. Il reste à trouver $x$.` },
{ a: rep(c - b, a), m: `Tu as divisé par $${a}$. Pour défaire une division par $${a}$, on multiplie par $${a}$.` },
{ a: String(c * a - b), m: `Tu as multiplié le second membre par $${a}$, mais pas le nombre ajouté au quotient. Isole d'abord le quotient.` }];
}
case 'Équation sous forme fractionnaire $\\frac{ax + b}{c} = d$': {
const m = s.match(/\{([^}]*x[^}]*)\}\{(\d+)\} = (-?\d+)/), [a, b] = lis(m[1]), c = Number(m[2]), d = Number(m[3]);
return fusion([{ a: rep(d - b, a), m: `Le dénominateur $${c}$ a disparu sans calcul. Pour l'enlever, on multiplie les deux membres par $${c}$.` },
{ a: rep(d * c + b, a), m: NOMBRE }, { a: String(d * c - b), m: DIVISER }, { a: String(d * c), m: 'C\'est la valeur du numérateur. Il reste une équation à résoudre pour trouver $x$.' }]);
}
case 'Équation avec quotients : égalité des produits en croix': {
const m = [...s.matchAll(/\\frac\{([^{}]*)\}\{(\d+)\}/g)].map((x) => [lis(x[1]), Number(x[2])]); if (m.length < 2) return [];
const [[[a, b], u], [[c, d], v]] = m, l = [[sol(v * a, b, u * c, d), FACTEUR], [sol(u * a, u * b, v * c, v * d), 'Chaque numérateur a été multiplié par son propre dénominateur. En croix, on le multiplie par le dénominateur de l\'autre quotient.'], [sol(v * a, -v * b, u * c, u * d), NOMBRE]];
return fusion(l.filter((x) => x[0] !== null).map((x) => ({ a: x[0], m: x[1] })));
}
case 'Mettre en équation : « je pense à un nombre »': {
const [m, b0, r] = N, b = /soustrais/.test(s) ? -b0 : b0;
return [{ a: String(r), m: 'C\'est le résultat annoncé. On demande le nombre pensé au départ.' }, { a: rep(r + b, m), m: 'Pour remonter à la première étape, il faut faire l\'opération contraire de la dernière : ajouter devient soustraire, et inversement.' },
{ a: String(r - b), m: `C'est le nombre obtenu après la multiplication par $${m}$. Il reste une étape à remonter.` }, { a: String(m * r + b), m: 'Tu as appliqué le programme au résultat. Il faut faire le chemin dans l\'autre sens.' }];
}
case 'Problème : âges': {
const [e, S] = N;
return [{ a: String(A + e), m: 'C\'est l\'âge de l\'autre personne. Relis la question.' }, { a: String(S - e), m: `Tu as retiré $${e}$ du total. Il reste alors deux fois l'âge cherché.` },
{ a: rep(S, 2), m: `Tu as partagé le total en deux parts égales. Mais les deux âges diffèrent de $${e}$ ans.` }];
}
case 'Problème : périmètre d\'un rectangle': {
const [e, p] = N;
return [{ a: String(A + e), m: 'C\'est la longueur. On demande la largeur.' }, { a: rep(p - e, 4), m: `La longueur dépasse la largeur de $${e}$ cm, et il y a deux longueurs : ces $${e}$ cm sont comptés deux fois.` },
{ a: rep(p - e, 2), m: 'Tu as compté une seule longueur et une seule largeur. Le périmètre fait tout le tour du rectangle.' }, { a: rep(p, 4), m: 'Tu as divisé le périmètre par $4$, comme pour un carré. Ici, les côtés n\'ont pas tous la même longueur.' }];
}
case 'Défi : entiers consécutifs': {
const S = N[0], p = { trois: 3, quatre: 4, cinq: 5 }[(s.match(/trois|quatre|cinq/) || [])[0]]; if (!p) return [];
return [{ a: rep(S, p), m: 'Tu as divisé la somme par le nombre d\'entiers. Tu trouves le nombre du milieu, ou un nombre entre deux entiers, et non le plus petit.' },
{ a: String(A + p - 1), m: 'C\'est le plus grand des nombres. On demande le plus petit.' }];
}
case 'Défi : comparer deux tarifs': {
const [f, a, b] = N;
return [{ a: rep(f, b), m: `Tu as oublié le prix payé à chaque fois avec le tarif A. Écris les deux prix en fonction de $x$.` }, { a: rep(f, a), m: 'Tu as utilisé seulement le tarif A. On compare les deux tarifs : écris le prix de chacun en fonction de $x$.' },
{ a: rep(f, a + b), m: TERME }, { a: String(b * A), m: 'C\'est le prix payé à ce moment-là, en euros. On demande une quantité.' }];
}
case 'Pour aller plus loin : développer un produit de deux parenthèses': case 'Pour aller plus loin : développer le carré d\'une parenthèse': {
const m = s.replace(/\s/g, '').match(/\(([^)]*)\)(?:\(([^)]*)\)|\^2)/), [a, b] = lis(m[1]), [c, d] = lis(m[2] || m[1]);
return [{ a: P([a * c, 0, b * d]), m: 'Il manque des produits : chaque terme de la première parenthèse multiplie chaque terme de la seconde. Il y a quatre produits.' },
...(a * d === b * c ? [] : [{ a: P([a * c, a * d - b * c, b * d]), m: 'Les quatre produits y sont. Reprends la réduction des deux termes en $x$, chacun avec son signe.' }]),
{ a: P([a * c, a * d + b * c, -b * d]), m: 'Vérifie le signe du dernier produit, celui des deux nombres sans $x$.' }];
}
case 'Pour aller plus loin : double distributivité $(ax + b)(cx + d)$':
return [{ a: '23', m: 'Vérifie les signes : l\'un des deux produits en $x$ est négatif.' }, { a: ['15', '-8'], m: 'C\'est le coefficient d\'un seul des deux termes en $x$. Il faut réduire leur somme.' }, { a: '6', m: 'C\'est le coefficient de $x^2$. On demande celui de $x$.' }];
case 'Pour aller plus loin : équation dont les termes en $x^2$ se simplifient': {
const m = s.match(/\(([^)]*)\)\(([^)]*)\) = x\^2 ([+-] \d+)/); if (!m) return [];
const b = lis(m[1])[1], d = lis(m[2])[1], e = lis(m[3])[1];
return fusion([[b + d, -b * d, 0, e, NOMBRE], [b - d, b * d, 0, e, 'Reprends les deux termes en $x$ du développement, chacun avec son signe.']].map((l) => ({ a: sol(...l.slice(0, 4)), m: l[4] })).filter((x) => x.a !== null).concat({ a: String(e - b * d), m: DIVISER }));
}
default: return E ? erreursEquation(E) : [];
}
},
familles_4N5() {
return {
1: [
() => {
const c = pick([0, 0, 1, 2]), a = c + rnd(2, 4), x = rnd(2, 9), [b, d] = cherche(() => { const k = rnd(2, 12); return [k, (a - c) * x + k]; }, ([u, v]) => u !== a && u !== c && v !== c);
const M = (n, k) => `${n ? `${poly([n, 0])} + ` : ''}${k}`;
return qcm({
title: 'L\'équation d\'une balance', skill: 'Traduire une situation par une équation',
statement: `Cette balance est en équilibre. Chaque boîte a pour masse $x$ kg.${balance([a, b], [c, d])}Quelle équation traduit cet équilibre ?`,
bon: `$${M(a, b)} = ${M(c, d)}$`,
faux: melange([
[`$${a + b}x = ${c ? `${c + d}x` : d}$`, `Tu as regroupé des boîtes et des kilogrammes. $${a}$ boîtes et $${b}$ kg, cela ne fait pas $${a + b}$ boîtes.`],
[c ? `$${a + c}x = ${b + d}$` : `$${a}x = ${b + d}$`, 'Chaque membre de l\'équation décrit un seul plateau. Ici, tu as mélangé ce qui est à gauche et ce qui est à droite.'],
[`$${b}x + ${a} = ${c ? `${d}x + ${c}` : d}$`, `Tu as échangé les rôles : à gauche, il y a $${a}$ boîtes, et le poids est de $${b}$ kg.`],
[`$x + ${b} = ${c ? 'x + ' : ''}${d}$`, 'Compte les boîtes de chaque plateau : chacune pèse $x$ kg.']
].filter(([t]) => !(c === 1 && t === `$x + ${b} = x + ${d}$` && a === 1))),
hint1: 'Écris la masse totale posée sur le plateau de gauche, puis celle du plateau de droite.', hint2: `Les $${a}$ boîtes de gauche pèsent $${a}x$ kg.`,
solution: `À gauche : $${a}$ boîtes et un poids de $${b}$ kg, soit $${M(a, b)}$.\n\nÀ droite : ${c ? `$${c}$ ${c > 1 ? 'boîtes' : 'boîte'} et ` : ''}un poids de $${d}$ kg, soit $${M(c, d)}$.\n\nLa balance est en équilibre : les deux masses sont égales, donc $${M(a, b)} = ${M(c, d)}$.`
});
},
() => {
const v = pick(['x', 'n', 'y', 'a']), k = rnd(2, 4), b = cherche(() => rnd(3, 12), (z) => z % 2 === 1 && z !== k), M = { 2: 'double', 3: 'triple', 4: 'quadruple' }[k], F = (n, d) => `\\dfrac{${n}}{${d}}`;
const SEUL = `Ici, seul $${v}$ est transformé. Relis la phrase : sur quoi porte « ${'le mot'} » ?`;
const seul = (mot) => SEUL.replace('le mot', mot), TOUT = `Ici, le nombre $${b}$ est transformé lui aussi. Relis la phrase : sur quoi porte l'opération ?`, PLUS = `« ${M[0].toUpperCase()}${M.slice(1)} » veut dire multiplier par $${k}$, pas ajouter $${k}$.`, B = `Ici, c'est $${b}$ qui est transformé, et non $${v}$. Relis la phrase dans l'ordre.`;
const [p, bon, faux, fin] = pick([
[`le ${M} de la somme de $${v}$ et de $${b}$`, `${k}(${v} + ${b})`, [[`${k}${v} + ${b}`, seul(M)], [`${v} + ${k * b}`, B], [`${k} + ${v} + ${b}`, PLUS]], 'On fait la somme, puis on multiplie : la somme se met entre parenthèses.'],
[`la somme du ${M} de $${v}$ et de $${b}$`, `${k}${v} + ${b}`, [[`${k}(${v} + ${b})`, TOUT], [`${v} + ${k * b}`, B], [`${k} + ${v} + ${b}`, PLUS]], `On multiplie $${v}$ par $${k}$, puis on ajoute $${b}$.`],
[`le ${M} de la différence entre $${v}$ et $${b}$`, `${k}(${v} - ${b})`, [[`${k}${v} - ${b}`, seul(M)], [`${v} - ${k * b}`, B], [`${k}(${b} - ${v})`, `« La différence entre $${v}$ et $${b}$ » commence par $${v}$ : l'ordre compte dans une soustraction.`]], 'On fait la différence, puis on multiplie : la différence se met entre parenthèses.'],
[`la différence entre $${b}$ et le ${M} de $${v}$`, `${b} - ${k}${v}`, [[`${k}${v} - ${b}`, 'L\'ordre compte dans une soustraction : par quel nombre la phrase commence-t-elle ?'], [`${k}(${b} - ${v})`, TOUT], [`${b} - ${k} - ${v}`, `« ${M[0].toUpperCase()}${M.slice(1)} » veut dire multiplier par $${k}$, pas soustraire $${k}$.`]], `On part de $${b}$ et on soustrait le ${M} de $${v}$.`],
[`la moitié de la somme de $${v}$ et de $${b}$`, F(`${v} + ${b}`, 2), [[`${F(v, 2)} + ${b}`, seul('moitié')], [`${v} + ${F(b, 2)}`, B], [`2(${v} + ${b})`, 'Prendre la moitié, c\'est diviser par $2$, et non multiplier par $2$.']], 'On fait la somme, puis on divise le tout par $2$.'],
[`la somme de la moitié de $${v}$ et de $${b}$`, `${F(v, 2)} + ${b}`, [[F(`${v} + ${b}`, 2), TOUT], [`${v} + ${F(b, 2)}`, B], [`2${v} + ${b}`, 'Prendre la moitié, c\'est diviser par $2$, et non multiplier par $2$.']], `On divise $${v}$ par $2$, puis on ajoute $${b}$.`],
[`la somme du carré de $${v}$ et de $${b}$`, `${v}^2 + ${b}`, [[`2${v} + ${b}`, `Le carré de $${v}$ est $${v} \\times ${v}$, et non $2 \\times ${v}$.`], [`(${v} + ${b})^2`, TOUT], [`${v} + ${b}^2`, B]], `On met $${v}$ au carré, puis on ajoute $${b}$.`],
[`le carré de la somme de $${v}$ et de $${b}$`, `(${v} + ${b})^2`, [[`${v}^2 + ${b}`, seul('carré')], [`2(${v} + ${b})`, 'Mettre au carré, c\'est multiplier un nombre par lui-même, et non par $2$.'], [`${v} + ${b}^2`, B]], 'On fait la somme, puis on multiplie cette somme par elle-même.']
]);
return qcm({
title: 'Traduire une phrase par une expression', skill: 'Écrire une expression littérale',
statement: `Quelle expression traduit cette phrase ?\n\n« ${p[0].toUpperCase()}${p.slice(1)} »`, bon: `$${bon}$`, faux: faux.map(([a, m]) => [`$${a}$`, m]),
hint1: 'Quelle est la dernière opération à effectuer ? C\'est souvent le premier mot de la phrase qui la donne.', hint2: 'Une somme ou une différence que l\'on transforme ensuite tout entière demande des parenthèses, ou un trait de fraction.',
solution: `${fin}\n\nL'expression est $${bon}$.`
});
},
() => {
const a = rnd(2, 9), f = rnd(0, 4), x = rnd(2, 9) * pick([1, 1, -1]), m = -a;
const O = [`Soustraire $${a}$`, `Ajouter $${a}$`, `Diviser par $${a}$`, `Multiplier par $${a}$`], seul = (e) => `À gauche, on obtiendrait $${e}$ : $x$ ne serait pas seul.`;
const [g, d, k, M] = [
[`x + ${a}`, x + a, 0, [, `x + ${2 * a}`, `\\dfrac{x + ${a}}{${a}}`, `${a}x + ${a * a}`]],
[`x - ${a}`, x - a, 1, [`x - ${2 * a}`, , `\\dfrac{x - ${a}}{${a}}`, `${a}x - ${a * a}`]],
[`${a}x`, a * x, 2, [`${a}x - ${a}`, `${a}x + ${a}`, , `${a * a}x`]],
[`\\dfrac{x}{${a}}`, x, 3, [`\\dfrac{x}{${a}} - ${a}`, `\\dfrac{x}{${a}} + ${a}`, `\\dfrac{x}{${a * a}}`]],
[`-${a}x`, m * x, 2, [`-${a}x - ${a}`, `-${a}x + ${a}`, , '']]
][f];
if (f === 4) { O[2] = `Diviser par $${m}$`; O[3] = `Diviser par $${a}$`; M[3] = '-x'; }
return qcm({
title: 'Quelle opération sur les deux membres ?', skill: 'Résoudre une équation simple',
statement: `On veut résoudre l'équation $${g} = ${d}$ en une seule étape.\n\nQuelle opération faut-il faire sur les deux membres ?`, bon: O[k], faux: O.map((t, i) => [t, seul(M[i])]).filter((_, i) => i !== k),
hint1: 'Quelle opération est faite sur $x$ dans le membre de gauche ?', hint2: 'On fait l\'opération contraire : elle doit laisser $x$ tout seul à gauche.',
solution: `${['On ajoute un nombre à $x$ : on le soustrait aux deux membres.', 'On soustrait un nombre à $x$ : on l\'ajoute aux deux membres.', '$x$ est multiplié par un nombre : on divise les deux membres par ce nombre.', '$x$ est divisé par un nombre : on multiplie les deux membres par ce nombre.', '$x$ est multiplié par un nombre négatif : on divise les deux membres par ce nombre, avec son signe.'][f]}\n\nOn obtient $x = ${[x, x, x, x * a, x][f]}$.`
});
}
],
2: [
() => {
const [a, c, b, d, x] = cherche(() => { const u = rnd(3, 6), w = rnd(1, u - 2), k = rnd(1, 12), z = rnd(2, 12); return [u, w, k, (u - w) * z + k, z]; }, ([u, w, k, , z]) => z !== u && z !== w && z !== k && z !== u - w);
return exo({
title: 'La masse d\'une boîte sur une balance', skill: 'Résoudre une équation avec une balance',
statement: `Cette balance est en équilibre. Toutes les boîtes ont la même masse, $x$ kg.${balance([a, b], [c, d])}Quelle est la masse d'une boîte, en kg ?`, answer: String(x),
hint1: 'Que peut-on retirer des deux plateaux en gardant l\'équilibre ?', hint2: `Retire $${c}$ ${c > 1 ? 'boîtes' : 'boîte'} de chaque côté : il reste $${a - c}$ boîtes et $${b}$ kg à gauche.`,
solution: `L'équilibre se traduit par $${a}x + ${b} = ${poly([c, d])}$.\n\nOn retire $${c}$ ${c > 1 ? 'boîtes' : 'boîte'} de chaque côté : $${a - c}x + ${b} = ${d}$.\n\nOn retire $${b}$ kg de chaque côté : $${a - c}x = ${d - b}$.\n\nOn partage en $${a - c}$ parts égales : $x = ${x}$. Une boîte pèse $${x}$ kg.`,
fautes: [{ a: String(d - b), m: `C'est la masse de $${a - c}$ boîtes ensemble. On demande la masse d'une seule boîte.` }, { a: rep(d - b, a + c), m: 'Tu as réuni les boîtes des deux plateaux. Pour garder l\'équilibre, on retire autant de boîtes de chaque côté.' },
{ a: rep(d - b, a), m: `Tu as oublié ${c > 1 ? 'les boîtes' : 'la boîte'} du plateau de droite. On retire autant de boîtes de chaque côté.` }, { a: rep(d + b, a - c), m: `Tu as ajouté $${b}$ kg à droite. Pour l'enlever à gauche, il faut le retirer des deux plateaux.` }, { a: rep(d, a - c), m: 'As-tu oublié le poids du plateau de gauche ? Il faut le retirer des deux côtés avant de partager.' }]
});
},
() => {
const tour = pick([0, 1, 2, 3, 4]), [av, u, v, ap] = cherche(() => {
const p = rnd(2, 9), r = rnd(1, 6), k = rnd(1, 9), l = rnd(1, 9);
return [[[p, 0], r, -k, 0], [[0, p], r, -k, 0], [[p, 0], r, k, 0], [[0, 0], r, -k, l], [[p, 0], -r, l, 0]][tour];
}, ([[p, n], r, k, l]) => p - r !== 0 && n - k + l !== 0 && n + k + l !== 0 && (p || n || l !== k) && Math.abs(p - r) < 9);
const dedans = tour === 4 ? `${v} - ${poly([-u, 0])}` : poly([u, v]), avant = av[0] || av[1] ? `${poly(av[0] ? [av[0], 0] : [av[1]])} - ` : '-', E = `${avant}(${dedans})${ap ? ` + ${ap}` : ''}`, R = [av[0] - u, av[1] - v + ap], sans = [av[0] - u, av[1] + v + ap], rien = [av[0] + u, av[1] + v + ap];
const seul = tour === 4 ? [av[0] + u, -v] : sans, ouvert = (s1) => `${avant === '-' ? '' : avant.slice(0, -3)}${s1}${ap ? ` + ${ap}` : ''}`;
const suite = tour === 4 ? `${avant.slice(0, -3)} - ${v} + ${poly([-u, 0])}` : ouvert(avant === '-' ? `-${poly([u, 0])} ${plus(-v)}` : ` - ${poly([u, 0])} ${plus(-v)}`);
return exo({
title: 'Supprimer des parenthèses après un signe moins', skill: 'Supprimer des parenthèses et réduire',
statement: `Supprimer les parenthèses, puis réduire :\n$$A = ${E}$$`, answer: repPoly(R), answerType: 'developpement', placeholder: 'Par exemple 5x - 8',
hint1: 'Que fait le signe $-$ placé devant la parenthèse à chacun des termes qu\'elle contient ?', hint2: `Sans parenthèses, $${dedans}$ devient $${tour === 4 ? `-${v} + ${poly([-u, 0])}` : `${poly([-u, -v])}`}$.`,
solution: `Le signe $-$ devant la parenthèse change le signe de ses **deux** termes :\n$$A = ${suite.trim()}$$\nOn regroupe les termes de même sorte : $A = ${poly(R)}$.`,
fautes: [{ a: repPoly(seul), m: SIGNE }, { a: repPoly(rien), m: 'Tu as supprimé les parenthèses sans rien changer : c\'est la règle après un signe $+$. Ici, le signe devant la parenthèse est $-$.' }, { a: repPoly([R[0] + R[1], 0]), m: 'Un terme en $x$ et un nombre ne se regroupent pas : $2x + 3$ n\'est pas égal à $5x$. L\'expression garde deux termes.' }]
});
},
() => {
const m = pick(MOTIFS), { a, b } = m, v = pick(['n', 'n', 'x']);
return exo({
title: 'Un motif et sa formule', skill: 'Produire une expression littérale',
statement: `Ce motif de carreaux grandit régulièrement.${motif(m)}Combien y a-t-il de carreaux à l'étape $${v}$ ? Donner une expression réduite, en fonction de $${v}$.`, answer: repPoly([a, b], v), answerType: 'developpement', placeholder: `Par exemple 6${v} + 9`,
hint1: 'Compte les carreaux des trois étapes. Combien en ajoute-t-on à chaque fois ?', hint2: `Il y a $${a + b}$, puis $${2 * a + b}$, puis $${3 * a + b}$ carreaux : on en ajoute $${a}$ à chaque étape.`,
solution: `On compte $${a + b}$, puis $${2 * a + b}$, puis $${3 * a + b}$ carreaux : à chaque étape, on en ajoute $${a}$.\n\nÀ l'étape $${v}$, il y a donc $${a} \\times ${v}$ carreaux, plus un nombre fixe. À l'étape $1$, ce nombre fixe est $${a + b} - ${a} = ${b}$.\n\nLe nombre de carreaux est $${a}${v} + ${b}$. On vérifie à l'étape $3$ : $${a} \\times 3 + ${b} = ${3 * a + b}$.`,
fautes: [{ a: [`${v}+${a}`], m: `On ajoute bien $${a}$ carreaux d'une étape à la suivante. Mais à l'étape $${v}$, on les a ajoutés plusieurs fois.` }, { a: [`${a + b}${v}`], m: `Cette formule marche pour l'étape $1$. Teste-la avec l'étape $2$ : il y a $${2 * a + b}$ carreaux.` }, { a: [`${a}${v}`], m: `Teste ta formule avec l'étape $1$ : il y a $${a + b}$ carreaux. Il manque une partie fixe.` },
{ a: repPoly([a, a + b], v), m: `Teste ta formule avec l'étape $1$ : elle donne $${2 * a + b}$, le nombre de carreaux de l'étape $2$.` }]
});
}
],
3: [
() => {
const p = prenom(), p2 = cherche(() => prenom(), (z) => z.nom !== p.nom), f = rnd(0, 4), a = rnd(2, 5), b = rnd(3, 12), x = rnd(3, 9);
let en, bon, faux, fin;
if (f === 0) {
const [r, u, s, w] = cherche(() => { const k = rnd(2, 6), l = k + rnd(1, 4), z = rnd(4, 12), e = rnd(5, 30); return [e + (l - k) * z, k, e, l]; }, ([z1, k, z2, l]) => new Set([z1, k, z2, l]).size === 4);
en = `${p.nom} a $${r}$ € et économise $${u}$ € par semaine. ${p2.nom} a $${s}$ € et économise $${w}$ € par semaine. Dans $x$ semaines, ils auront la même somme.`.replace('ils', p.il === 'elle' && p2.il === 'elle' ? 'elles' : 'ils');
bon = `${r} + ${u}x = ${s} + ${w}x`; fin = `Dans $x$ semaines, ${p.nom} aura $${r} + ${u}x$ euros et ${p2.nom} aura $${s} + ${w}x$ euros.`;
faux = [[`${r}x + ${u} = ${s}x + ${w}`, 'Le nombre de semaines multiplie la somme mise de côté chaque semaine, pas la somme de départ.'], [`${r + u}x = ${s + w}x`, 'La somme de départ n\'est comptée qu\'une fois : elle ne dépend pas du nombre de semaines.'], [`${r} + ${w}x = ${s} + ${u}x`, 'Tu as échangé les économies des deux personnes. Relis qui met de côté chaque somme.'], [`${r} + ${u}x + ${s} + ${w}x = 0`, 'La phrase « la même somme » se traduit par une égalité entre les deux sommes, une dans chaque membre.']];
} else if (f === 1) {
const n = a === 2 ? 4 : 2, t = a * (x + b) + n * x;
en = `Au musée, un billet adulte coûte $${b}$ € de plus qu'un billet enfant. Pour $${a}$ billets adultes et $${n}$ billets enfants, on paie $${t}$ €. On note $x$ le prix d'un billet enfant, en euros.`;
bon = `${a}(x + ${b}) + ${n}x = ${t}`; fin = `Un billet adulte coûte $x + ${b}$ euros. Les $${a}$ billets adultes coûtent $${a}(x + ${b})$ et les $${n}$ billets enfants $${n}x$.`;
faux = [[`${a}x + ${b} + ${n}x = ${t}`, `Les $${b}$ € de plus ne sont comptés qu'une fois. Or on achète $${a}$ billets adultes.`], [`${a}x + ${n}(x + ${b}) = ${t}`, 'Tu as échangé les deux sortes de billets : lequel coûte le plus cher ?'], [`${a + n}(x + ${b}) = ${t}`, 'Ici, tous les billets sont comptés au prix adulte.'], [`${a}x + ${n}x = ${t}`, 'Ici, tous les billets ont le même prix. Relis la première phrase.']];
} else if (f === 2) {
const P = 2 * (2 * x + b);
en = `Un jardin rectangulaire mesure $${b}$ m de plus en longueur qu'en largeur. Il faut $${P}$ m de clôture pour en faire le tour. On note $x$ sa largeur, en mètres.`;
bon = `2x + 2(x + ${b}) = ${P}`; fin = `La longueur est $x + ${b}$. Le tour du jardin contient deux largeurs et deux longueurs.`;
faux = [[`x + x + ${b} = ${P}`, 'Le tour d\'un rectangle a quatre côtés : ici, tu n\'en comptes que deux.'], [`x(x + ${b}) = ${P}`, 'Le produit de la longueur par la largeur donne l\'aire. La clôture mesure le périmètre.'], [`4x + ${b} = ${P}`, `Les $${b}$ m de plus sont sur chacune des deux longueurs : ici, ils ne sont comptés qu'une fois.`], [`2x + 2 \\times ${b} = ${P}`, `$${b}$ m n'est pas la longueur du jardin : c'est ce qu'elle a de plus que la largeur.`]];
} else if (f === 3) {
const c = (a - 1) * x - b, [M, sg] = [{ 2: 'double', 3: 'triple', 4: 'quadruple', 5: 'quintuple' }[a], c < 0 ? 'retire' : 'ajoute'];
if (c === 0 || c === -b || Math.abs(c) === b) return this.familles_4N5()[3][0]();
en = `Je pense à un nombre $x$. Si je retire $${b}$ au ${M} de ce nombre, j'obtiens le même résultat que si je lui ${sg} directement $${Math.abs(c)}$.`;
bon = `${a}x - ${b} = x ${plus(c)}`; fin = `Le ${M} du nombre est $${a}x$ : le premier résultat est $${a}x - ${b}$. Le second est $x ${plus(c)}$.`;
faux = [[`${a}(x - ${b}) = x ${plus(c)}`, `Ici, on retire $${b}$ au nombre, puis on multiplie. Relis l'ordre des deux opérations.`], [`${b} - ${a}x = x ${plus(c)}`, `« Retirer $${b}$ au ${M} » : de quel nombre part-on ? L'ordre compte dans une soustraction.`], [`${a}x - ${b} = ${a}x ${plus(c)}`, `Pour le second résultat, on part du nombre lui-même, et non de son ${M}.`], [`x + ${a} - ${b} = x ${plus(c)}`, `Le ${M} d'un nombre, c'est le nombre multiplié par $${a}$, et non augmenté de $${a}$.`]];
} else {
const u = rnd(3, 9), w = cherche(() => rnd(2, 8), (z) => z !== u), z = 10 * rnd(2, 6), s = 10 * rnd(3, 9), r = s + (u + w) * z;
en = `Un réservoir contient $${r}$ L et se vide de $${u}$ L par minute. Un autre contient $${s}$ L et se remplit de $${w}$ L par minute. Au bout de $x$ minutes, ils contiennent autant d'eau.`;
bon = `${r} - ${u}x = ${s} + ${w}x`; fin = `Au bout de $x$ minutes, le premier a perdu $${u}x$ litres et le second en a gagné $${w}x$.`;
faux = [[`${r} + ${u}x = ${s} + ${w}x`, 'L\'un des deux réservoirs se vide : la quantité d\'eau qu\'il contient diminue.'], [`${r}x - ${u} = ${s}x + ${w}`, 'Le nombre de minutes multiplie ce qui coule chaque minute, pas la quantité de départ.'], [`${r} - ${u} = ${s} + ${w}x`, 'Le premier réservoir perd de l\'eau à chaque minute, et pas une seule fois.'], [`${r} - ${u}x + ${s} + ${w}x = 0`, 'L\'expression « autant d\'eau » se traduit par une égalité entre les deux quantités, une dans chaque membre.']];
}
return qcm({
title: 'Choisir l\'équation qui traduit un problème', skill: 'Mettre un problème en équation', statement: `${en}\n\nQuelle équation traduit cette situation ?`, bon: `$${bon}$`, faux: melange(faux.map(([t, m]) => [`$${t}$`, m])),
hint1: 'Trouve les deux quantités qui sont égales dans l\'énoncé. Écris chacune en fonction de $x$.', hint2: ['Écris la somme de chaque personne : ce qu\'elle a au départ, puis ce qu\'elle ajoute en $x$ semaines.', 'Écris d\'abord le prix d\'un billet adulte en fonction de $x$.', 'Écris d\'abord la longueur du jardin en fonction de $x$.', 'Écris séparément les deux résultats, dans l\'ordre des opérations de la phrase.', 'Écris la quantité d\'eau de chaque réservoir : départ, puis ce qui coule en $x$ minutes.'][f],
solution: `${fin}\n\nL'équation est $${bon}$.`
});
},
() => {
const [n, a, l, x] = cherche(() => { const p = rnd(3, 6), u = rnd(1, 5), v = rnd(5, 20); return [p, u, v, (2 * v - p * u) / (p - 2)]; }, ([p, u, v, z]) => Number.isInteger(z) && z > 1 && z < 16 && z !== v && z !== u && z + u !== v && ![z + u, (2 * v - u) / (p - 2), (2 * v + p * u) / (p - 2)].includes((p - 2) * z)), c = x + a, P = n * c, nom = POLY[n];
return exo({
title: 'Deux figures de même périmètre', skill: 'Mettre un problème de géométrie en équation',
statement: `Voici ${nom} de côté $x + ${a}$ et un rectangle de côtés $x$ et $${l}$, en centimètres. La figure n'est pas à l'échelle.${fig(`${nom[0].toUpperCase()}${nom.slice(1)} de côté x + ${a}, et un rectangle de côtés x et ${l}.`, deuxFigures(n, `x + ${a}`, 'x', String(l)))}Les deux figures ont le même périmètre. Combien vaut $x$ ?`, answer: String(x),
hint1: 'Écris le périmètre de chaque figure en fonction de $x$.', hint2: `Le périmètre de la première figure est $${n}(x + ${a})$. Écris celui du rectangle, puis une équation.`,
solution: `La première figure a $${n}$ côtés égaux : son périmètre est $${n}(x + ${a}) = ${n}x + ${n * a}$.\n\nCelui du rectangle est $2x + 2 \\times ${l} = 2x + ${2 * l}$.\n\nOn résout $${n}x + ${n * a} = 2x + ${2 * l}$ : ${n > 3 ? `$${n - 2}x = ${2 * l - n * a}$, donc ` : 'on trouve '}$x = ${x}$.\n\nVérification : $${n} \\times ${c} = ${P}$ et $2 \\times ${x} + ${2 * l} = ${P}$.`,
fautes: [{ a: String(P), m: 'C\'est le périmètre commun aux deux figures. On demande la valeur de $x$.' }, { a: String(c), m: `C'est la longueur du côté $x + ${a}$. On demande $x$.` }, { a: rep(2 * l - a, n - 2), m: `Dans le premier périmètre, le facteur $${n}$ multiplie tous les termes de $x + ${a}$.` },
{ a: rep(l - n * a, n - 1), m: 'As-tu compté les quatre côtés du rectangle ? Il a deux largeurs et deux longueurs.' }, ...(n === 3 ? [] : [{ a: String(2 * l - n * a), m: DIVISER }]), { a: rep(2 * l + n * a, n - 2), m: NOMBRE }]
});
},
() => {
const f = rnd(0, 3), B = '\\square', r = cherche(() => {
const s = rnd(-5, 7, [0, 1]), a = rnd(2, 7), c = cherche(() => rnd(2, 8), (z) => z !== a), k = rnd(-9, 9, [0]), h = rnd(2, 9) * (f === 1 ? 1 : pick([1, 1, -1]));
return { s, a, c, k, h, d: [a * s + h, h * s + k, a * s + h - c * s, a * (s + h)][f] };
}, (z) => z.d !== 0 && z.h !== z.s && z.h !== z.a && z.a * z.s !== z.a + z.s && Math.abs(z.d) < 60), { s, a, c, k, h, d } = r;
const eq = [`${a}x + ${B} = ${d}`, `${B}\\,x ${plus(k)} = ${d}`, `${a}x + ${B} = ${c}x ${plus(d)}`, `${a}(x + ${B}) = ${d}`][f];
const S = par(s), pas = [`$${a} \\times ${S} + ${B} = ${d}$, soit $${a * s} + ${B} = ${d}$. Le nombre caché est $${d} - ${par(a * s)} = ${h}$.`, `$${B} \\times ${S} ${plus(k)} = ${d}$, donc $${B} \\times ${S} = ${d - k}$. Le nombre caché est $${d - k} \\div ${S} = ${h}$.`,
`À droite : $${c} \\times ${S} ${plus(d)} = ${c * s + d}$. À gauche : $${a} \\times ${S} + ${B} = ${a * s} + ${B}$. Le nombre caché est $${c * s + d} - ${par(a * s)} = ${h}$.`, `$${a} \\times (${s} + ${B}) = ${d}$, donc $${s} + ${B} = ${d / a}$. Le nombre caché est $${d / a} - ${S} = ${h}$.`][f];
const FA = [
[{ a: String(d + a * s), m: `Tu as ajouté $${a} \\times ${S}$ au second membre. Pour trouver un terme d'une somme, on soustrait l'autre terme.` }, { a: String(d - a - s), m: `$${a}x$ veut dire $${a} \\times x$, et non $${a} + x$.` }, { a: String(d - a), m: `Remplace $x$ par $${s}$ : le premier terme vaut $${a} \\times ${S}$, et non $${a}$.` }],
[{ a: String(d - k), m: `C'est la valeur du premier terme, c'est-à-dire du nombre caché multiplié par $${S}$. Il reste une étape.` }, { a: rep(d + k, s), m: NOMBRE }, { a: String(d - k - s), m: `Le nombre caché multiplie $x$ : pour le trouver, on divise par $${S}$, on ne soustrait pas.` }],
[{ a: String(c * s + d), m: 'C\'est la valeur du membre de droite. Compare-la avec le membre de gauche.' }, { a: String(c * s + d + a * s), m: `Pour trouver un terme d'une somme, on soustrait l'autre terme : ici, $${a} \\times ${S}$.` }, { a: String(d - a * s), m: `Dans le membre de droite aussi, il faut remplacer $x$ par $${s}$ et calculer.` }],
[{ a: rep(d, a), m: `C'est la valeur de la parenthèse entière. Elle est formée de $x$ et du nombre caché.` }, { a: String(d - a * s), m: `Le facteur $${a}$ multiplie aussi le nombre caché. Divise d'abord les deux membres par $${a}$.` }, { a: rep(d + a * s, a), m: `La parenthèse est la somme de $${S}$ et du nombre caché : pour le trouver, on soustrait $${S}$.` }]
][f];
return exo({
title: 'Retrouver un nombre caché dans une équation', skill: 'Utiliser la solution d\'une équation', statement: `Le nombre $${s}$ est la solution de cette équation :\n$$${eq}$$\nQuel nombre est caché par le carré ?`, answer: String(h),
hint1: 'Une solution rend l\'égalité vraie. Par quoi peux-tu remplacer $x$ ?', hint2: `Remplace $x$ par $${S}$ : tu obtiens une égalité où le seul nombre inconnu est dans le carré.`,
solution: `Le nombre $${s}$ est solution : on remplace $x$ par $${S}$.\n\n${pas}`, fautes: [{ a: String(s), m: 'C\'est la solution de l\'équation, donc la valeur de $x$. On demande le nombre caché.' }, ...FA]
});
},
() => {
const m = pick(MOTIFS), { a, b } = m, n = cherche(() => rnd(8, 60), (z) => z !== a + b), t = a * n + b;
return exo({
title: 'À quelle étape du motif ?', skill: 'Mettre un problème en équation',
statement: `Ce motif de carreaux grandit régulièrement.${motif(m)}Quelle étape compte exactement $${t}$ carreaux ? Donner son numéro.`, answer: String(n),
hint1: 'Écris le nombre de carreaux de l\'étape $n$ en fonction de $n$.', hint2: `On ajoute $${a}$ carreaux à chaque étape. À l'étape $1$, il y en a $${a + b}$, soit $${a} \\times 1 + ${b}$.`,
solution: `On compte $${a + b}$, $${2 * a + b}$, puis $${3 * a + b}$ carreaux : on en ajoute $${a}$ à chaque étape. L'étape $n$ compte donc $${a}n + ${b}$ carreaux.\n\nOn résout $${a}n + ${b} = ${t}$ : $${a}n = ${t - b}$, donc $n = ${n}$.\n\nVérification : $${a} \\times ${n} + ${b} = ${t}$. C'est l'étape $${n}$.`,
fautes: [{ a: [String(n - 1), String(n + 1)], m: `Essaie ta méthode sur l'étape $2$, qui compte $${2 * a + b}$ carreaux : trouves-tu bien le numéro $2$ ?` }, { a: String(t - b), m: `Il reste à diviser : on ajoute $${a}$ carreaux à chaque étape, et non un seul.` }, { a: rep(t, a), m: `Tu as divisé tous les carreaux par $${a}$. Une partie du motif ne grandit pas : combien a-t-elle de carreaux ?` },
{ a: rep(t, a + b), m: 'Tu as divisé par le nombre de carreaux de l\'étape $1$. Mais on n\'ajoute pas tout le motif à chaque étape.' }, { a: String(a * t + b), m: 'C\'est le nombre de carreaux d\'une étape bien plus lointaine. Ici, le nombre de carreaux est connu, on cherche l\'étape.' }]
});
},
() => {
const k = rnd(2, 7), a = cherche(() => rnd(2, 9), (z) => z !== k), b = rnd(3, 9), v = pick([2, 3, 5]), non = (g, d) => `Pour $x = ${v}$, on trouve $${g}$ à gauche et $${d}$ à droite.`;
const P = [
[[`${k}x + ${a}x = ${k + a}x`, 'On regroupe des termes en $x$, on ajoute les nombres placés devant.'], [`${k}x + ${a} = ${k + a}x`, non(k * v + a, (k + a) * v)]],
[[`${k}(x + ${a}) = ${k}x + ${k * a}`, `Le facteur $${k}$ multiplie les deux termes.`], [`${k}(x + ${a}) = ${k}x + ${a}`, non(k * (v + a), k * v + a)]],
[[`-(x - ${b}) = -x + ${b}`, 'Le signe $-$ change le signe des deux termes.'], [`-(x - ${b}) = -x - ${b}`, non(b - v, -v - b)]],
[[`${k + 1}x - x = ${poly([k, 0])}`, `$${k + 1}$ fois $x$, moins une fois $x$, il reste $${k}$ fois $x$.`], [`${k + 1}x - x = ${k + 1}`, non(k * v, k + 1)]],
[['x \\times x = x^2', 'C\'est la définition du carré.'], ['x \\times x = 2x', non(v === 2 ? 9 : v * v, v === 2 ? 6 : 2 * v).replace('x = 2$', 'x = 3$')]],
[[`${b} - (x + ${a}) = ${b} - x - ${a}`, 'Le signe $-$ change le signe des deux termes.'], [`${b} - (x + ${a}) = ${b} - x + ${a}`, non(b - v - a, b - v + a)]]
];
const l = cherche(() => melange(P).slice(0, 4).map((c) => { const u = rnd(0, 1); return { t: `$${c[u][0]}$`, v: u === 0, p: c[u][1] }; }), (z) => z.some((c) => c.v) && z.filter((c) => !c.v).length > 1 && !z.some((c) => /Pour \$x = (\d)\$, on trouve \$(-?\d+)\$ à gauche et \$\2\$/.test(c.p)));
return multi({
titre: 'Égalités toujours vraies', competence: 'Reconnaître une identité', sujet: 'Une identité est une égalité vraie pour toutes les valeurs de $x$.', question: 'Quelles égalités sont des identités ?', propositions: l,
indice: 'Pour chaque égalité, essaie une valeur de $x$, par exemple $x = 10$. Si les deux membres sont différents, c\'est réglé.', indice2: 'Pour les égalités qui résistent, développe ou réduis un membre jusqu\'à obtenir l\'autre.'
});
}
],
4: [
() => {
const f = rnd(0, 5), p = [3, 5, 7][f];
const mult = (k, r) => `Comme $${r}$ est un entier, ce nombre est un multiple de $${k}$.`;
let but, E;
if (f < 3) {
const m = (p - 1) / 2, suite = n1(p).map((i) => (i ? `(n + ${i})` : 'n'));
but = `la somme de ${['trois', 'cinq', 'sept'][f]} entiers consécutifs est toujours un multiple de $${p}$`;
E = [`On note $n$ le plus petit de ces entiers. Les suivants sont $n + 1$${p > 3 ? ', ' : ' et '}$n + 2$${p > 3 ? `, et ainsi de suite jusqu'à $n + ${p - 1}$` : ''}.`, `Leur somme est $${p > 3 ? `n + (n + 1) + \\dots + (n + ${p - 1})` : suite.join(' + ')}$.`, `On réduit : la somme est égale à $${p}n + ${p * m}$.`, `On factorise : la somme est égale à $${p}(n + ${m})$.`, mult(p, `n + ${m}`)];
} else if (f === 3) {
but = 'la somme de deux nombres impairs consécutifs est toujours un multiple de $4$';
E = ['On note $2n + 1$ le plus petit de ces nombres, avec $n$ entier. Le suivant est $2n + 3$.', 'Leur somme est $(2n + 1) + (2n + 3)$.', 'On réduit : la somme est égale à $4n + 4$.', 'On factorise : la somme est égale à $4(n + 1)$.', mult(4, 'n + 1')];
} else if (f === 4) {
but = 'la somme de trois nombres pairs consécutifs est toujours un multiple de $6$';
E = ['On note $2n$ le plus petit de ces nombres, avec $n$ entier. Les suivants sont $2n + 2$ et $2n + 4$.', 'Leur somme est $2n + (2n + 2) + (2n + 4)$.', 'On réduit : la somme est égale à $6n + 6$.', 'On factorise : la somme est égale à $6(n + 1)$.', mult(6, 'n + 1')];
} else {
but = 'si on soustrait à un nombre de deux chiffres la somme de ses chiffres, on obtient toujours un multiple de $9$';
E = ['On note $d$ le chiffre des dizaines et $u$ celui des unités. Le nombre est $10d + u$.', 'On lui soustrait la somme de ses chiffres : $10d + u - (d + u)$.', 'On supprime les parenthèses : on obtient $10d + u - d - u$.', 'On réduit : le résultat est égal à $9d$.', mult(9, 'd')];
}
return ordre({ titre: 'Prouver une propriété des entiers', competence: 'Démontrer avec le calcul littéral', sujet: `On veut prouver que ${but}.\n\nVoici les étapes de la preuve, dans le désordre.`, etapes: E, retenir: 'Pour prouver une propriété vraie pour tous les entiers, on calcule avec une lettre : des exemples ne suffisent pas.', indice: 'Une preuve commence par dire ce que désigne la lettre, et finit par la conclusion.', redaction: true });
},
() => {
const K = [1, 3, 3, 1], pos = pick([[1], [2], [0, 1], [0, 2], [1, 3], [2, 3], [0, 3]]), k = pos.reduce((s, i) => s + K[i], 0), x = rnd(-5, 12, [0, 1]), B = n1(4).map((i) => (pos.includes(i) ? null : rnd(2, 9))), c = B.reduce((s, v, i) => s + (v === null ? 0 : v * K[i]), 0), S = k * x + c;
if (B.includes(x) || S - B.reduce((u, v) => u + (v || 0), 0) === pos.length * x) return this.familles_4N5()[4][1]();
const cases = (vals) => vals.map((l, i) => l.map((v, j) => { const w = 62, h = 32, X = j * w + i * w / 2, Y = -i * h; return rect(X, Y, w, h, { fond: v === 'x' ? C.bleu : i === 3 ? C.orange : undefined, w: 1.6 }) + T(X + w / 2, Y + 21, v, { t: 13 }); }).join('')).join('');
const bas = B.map((v) => (v === null ? 'x' : String(v))), l1 = B.map((v) => (v === null ? [1, 0] : [0, v])), som = (l) => l.slice(1).map((v, i) => [l[i][0] + v[0], l[i][1] + v[1]]), l2 = som(l1), l3 = som(l2), e = (l) => l.map(([u, v]) => poly([u, v]));
return exo({
title: 'Pyramide de nombres', skill: 'Résoudre un problème avec une équation',
statement: `Dans cette pyramide, chaque case du dessus contient la somme des deux cases sur lesquelles elle repose.${fig(`Pyramide de quatre étages. Cases du bas, de gauche à droite : ${bas.join(', ')}. Case du sommet : ${S}. Les autres cases sont vides.`, cases([bas, ['', '', ''], ['', ''], [String(S)]]))}Combien vaut $x$ ?`, answer: String(x),
hint1: 'Remplis les cases vides avec des expressions, étage par étage, en réduisant à chaque fois.', hint2: `Au deuxième étage, on trouve ${liste(e(l2).map((z) => `$${z}$`))}. Continue jusqu'au sommet.`,
solution: `On remplit la pyramide de bas en haut, en réduisant.\n\nDeuxième étage : ${liste(e(l2).map((z) => `$${z}$`))}.\n\nTroisième étage : ${liste(e(l3).map((z) => `$${z}$`))}.\n\nSommet : $${poly([k, c])}$.\n\nOn résout $${poly([k, c])} = ${S}$ : $${k}x = ${S - c}$, donc $x = ${x}$.`,
fautes: [{ a: String(S - c), m: DIVISER }, { a: rep(S - B.reduce((s, v) => s + (v || 0), 0), pos.length), m: 'Tu as seulement additionné les quatre cases du bas. Les cases du milieu comptent plusieurs fois : remplis chaque étage.' }, { a: rep(S + c, k), m: NOMBRE }]
});
},
() => {
const f = rnd(0, 4), [p, r] = [() => [rnd(9, 12), rnd(5, 7)], () => [4, 2], () => [rnd(3, 5), -1], () => pick([[6, 4], [8, 6], [5, 2]]), () => [2, 1]][f](), z = [40, 40, 20, 25, 45][f], [x, y] = cherche(() => [rnd(4, z - 4), rnd(4, z - 4)], ([u, v]) => u !== v && u + v <= z && u + v >= 12 && p * u + r * v > 0 && u !== p && v !== p), N = x + y, S = p * x + r * y, q = prenom();
const [en, un, autre, unite] = [
[`Un groupe achète $${N}$ places de cinéma : des places adultes à $${p}$ € et des places enfants à $${r}$ €. Il paie $${S}$ € en tout. Combien y a-t-il de places **adultes** ?`, 'places adultes', 'places enfants', 'euros'],
[`Sur un parking, il y a $${N}$ véhicules : des voitures à $4$ roues et des motos à $2$ roues. On compte $${S}$ roues en tout. Combien y a-t-il de **voitures** ?`, 'voitures', 'motos', 'roues'],
[`Un quiz compte $${N}$ questions. Une bonne réponse rapporte $${p}$ points, une mauvaise en fait perdre $1$. ${q.nom} répond à toutes les questions et obtient $${S}$ points. Combien de **bonnes** réponses a-t-${q.il} données ?`, 'bonnes réponses', 'mauvaises réponses', 'points'],
[`Une salle de restaurant a $${N}$ tables : des tables de $${p}$ places et des tables de $${r}$ places. Elle peut accueillir $${S}$ personnes. Combien y a-t-il de tables de **$${p}$ places** ?`, `tables de $${p}$ places`, `tables de $${r}$ places`, 'places'],
[`Une tirelire contient $${N}$ pièces : des pièces de $2$ € et des pièces de $1$ €. Il y a $${S}$ € en tout. Combien y a-t-il de pièces de $2$ € dans la tirelire ?`, 'pièces de $2$ €', 'pièces de $1$ €', 'euros']
][f];
const R = r === -1 ? `- (${N} - x)` : r === 1 ? `+ (${N} - x)` : `+ ${r}(${N} - x)`;
return exo({
title: 'Deux sortes d\'objets, un total', skill: 'Mettre un problème en équation', statement: en, answer: String(x),
hint1: `Note $x$ le nombre de ${un}. Combien y a-t-il alors de ${autre}, en fonction de $x$ ?`, hint2: `Il y a $${N} - x$ ${autre}. Écris le total des ${unite} avec $x$.`,
solution: `On note $x$ le nombre de ${un}. Il y a alors $${N} - x$ ${autre}.\n\nLe total donne l'équation $${p}x ${R} = ${S}$.\n\nOn développe et on réduit : $${poly([p - r, r * N])} = ${S}$.\n\n${p - r === 1 ? `Donc $x = ${S} - ${r * N} = ${x}$` : `Donc $${p - r}x = ${S - r * N}$ et $x = ${x}$`}.\n\nVérification : $${p} \\times ${x} ${r < 0 ? `- ${y}` : `+ ${r} \\times ${y}`} = ${S}$.`,
fautes: [{ a: String(y), m: `C'est le nombre de ${autre}. Relis la question.` }, { a: rep(S, p), m: `Tu as fait comme s'il n'y avait que des ${un}. Les autres comptent aussi dans le total.` }, ...(Math.abs(r) === 1 ? [] : [{ a: rep(S - r * N, p - 1), m: `Le facteur $${r}$ multiplie toute la parenthèse $(${N} - x)$, donc aussi $x$.` }]),
...(r === -1 ? [{ a: rep(S + N, p - 1), m: `Le signe $-$ devant $(${N} - x)$ change le signe des deux termes de la parenthèse.` }] : []), { a: rep(S, p + r), m: `Tu as fait comme s'il y avait autant de ${un} que de ${autre}. L'énoncé ne le dit pas.` }, { a: String(N / 2), m: 'Tu as partagé en deux parts égales. Calcule le total obtenu : est-ce celui de l\'énoncé ?' }]
});
},
() => {
const [k, m, a, x] = cherche(() => [rnd(3, 7), rnd(1, 4), rnd(2, 9), rnd(3, 20)], ([u, v, w, y]) => u - v > 1 && w !== y && y !== u && w !== u), M = { 1: '', 2: 'le double du', 3: 'le triple du', 4: 'le quadruple du' }[m], S = k * (x + a) - m * x, p = prenom(), g = k - m;
return exo({
title: 'Tour de magie : retrouver le nombre de départ', skill: 'Mettre un programme de calcul en équation',
statement: `Un magicien donne ces consignes à ${p.nom} :\n\n- choisir un nombre ;\n- lui ajouter $${a}$ ;\n- multiplier le résultat par $${k}$ ;\n- soustraire ${M || 'le'} nombre de départ.\n\n${p.nom} annonce $${S}$. Quel nombre a-t-${p.il} choisi ?`, answer: String(x),
hint1: 'Note $x$ le nombre choisi et traduis le programme par une expression. Peux-tu remonter les étapes une à une ?', hint2: `L'expression est $${k}(x + ${a}) - ${poly([m, 0])}$. Développe-la, réduis-la, puis écris une équation.`,
solution: `On note $x$ le nombre choisi. Le programme donne $${k}(x + ${a}) - ${poly([m, 0])}$.\n\nOn développe et on réduit : $${k}x + ${k * a} - ${poly([m, 0])} = ${g}x + ${k * a}$.\n\nOn résout $${g}x + ${k * a} = ${S}$ : $${g}x = ${S - k * a}$, donc $x = ${x}$.\n\nLe secret du magicien : il soustrait $${k * a}$ au nombre annoncé, puis divise par $${g}$.`,
fautes: [{ a: rep(S - a, g), m: `Le nombre $${a}$ est ajouté avant la multiplication : il est donc multiplié par $${k}$ lui aussi.` }, { a: rep(S - k * a, k), m: 'Tu as oublié la dernière étape : elle change le nombre de $x$ dans l\'expression.' }, { a: String(S - k * a), m: DIVISER }, { a: rep(S - k * a, k + m), m: 'La dernière étape est une soustraction : on enlève des $x$, on n\'en ajoute pas.' }, { a: String(k * (S + a) - m * S), m: 'Tu as appliqué le programme au nombre annoncé. Ici, ce nombre est le résultat, on cherche le départ.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N5"] = "1b84b3";
