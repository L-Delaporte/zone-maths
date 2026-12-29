// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN2(tier = 1, mastery = 0) {
return this._h3a_run('N2', tier, mastery, {
1: ['L', 'dist1', 'red1', 'mono1'],
2: ['L', 'dbl2', 'fill2', 'mental2'],
3: ['L', 'dbl3', 'sum3', 'prog3'],
4: ['L', 'prog4', 'prove4', 'area4']
});
},
generateN2bis(tier = 1, mastery = 0) {
return this._h3a_run('N2bis', tier, mastery, {
1: ['L', 'fill1', 'gcd1', 'check1', 'mono2'],
2: ['L', 'sq2', 'mental2', 'inv2'],
3: ['L', 'whole3', 'fac3', 'diff3', 'hid3'],
4: ['L', 'solve4', 'brevet4', 'hidden4']
});
},
generateN4(tier = 1, mastery = 0) {
return this._h3a_run('N4', tier, mastery, {
1: [[2, 'L'], 'check1', 'model1', 'sq1'],
2: ['L', 'lin2', 'pn2', 'model2'],
3: ['L', 'frac3', 'pn3', 'model3'],
4: ['L', 'sq4', 'dev4', 'geo4']
});
},
generate4N5(tier = 1, mastery = 0) {
return this._h4_run('4N5', tier, mastery);
},
generate5N5(tier = 1, mastery = 0) {
return this._h5_run('5N5', tier, mastery);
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
},
_h3a_m(k, xs, lead = true) {
if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
return `${this.formatDecimal(k)} \\times ${xs}`;
},
_h3a_N2_lin(a, b) {
return this.formatPoly([a, b]);
},
_h3a_N2_askWord(deg) {
return deg === 2 ? 'le coefficient de $x^2$' : (deg === 1 ? 'le coefficient de $x$' : 'le terme constant');
},
_h3a_N2_dist1(t) {
const k = this.randInt(-9, 9, [0, 1, -1]), a = this.randInt(1, 9) * this.randChoice([1, -1]), b = this.randInt(-12, 12, [0]);
const m = k * a, p = k * b;
return {
title: 'Développer avec la distributivité simple',
statement: `Développer et réduire l'expression $A = ${k}(${this._h3a_N2_lin(a, b)})$.\n**Écrire l'expression développée et réduite.**`,
answer: this.formatPoly([m, p]).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: `Multiplie $${k}$ par chacun des deux termes de la parenthèse, sans oublier les signes.`,
hint2: "Rappel (distributivité simple) : $k(a + b) = k \\times a + k \\times b$. Règle des signes : deux facteurs de signes contraires donnent un produit négatif.",
solution: `**Étape 1 — Distribuer** : $$A = ${k} \\times ${this._h3a_p(a)}x + ${this._h3a_p(k)} \\times ${this._h3a_p(b)}$$\n**Étape 2 — Calculer** : $A = ${this.formatPoly([m, p])}$.`,
_v: { k: '3N2.poly', P: [[[k], [a, b]]] }
};
},
_h3a_N2_red1(t) {
const a = this.randInt(1, 9), b = this.randInt(-12, 12, [0]), c = this.randInt(1, 9) * this.randChoice([1, -1]), d = this.randInt(-12, 12, [0]);
const s = this.randChoice([1, -1]);
const m = a + s * c, p = b + s * d;
const inner = `${this.formatPoly([s * c, s * d])}`;
return {
title: s < 0 ? 'Supprimer des parenthèses précédées de « − »' : 'Supprimer des parenthèses et réduire',
statement: `Supprimer les parenthèses et réduire $B = (${this._h3a_N2_lin(a, b)}) ${s > 0 ? '+' : '-'} (${this._h3a_N2_lin(c, d)})$.\n**Écrire l'expression réduite.**`,
answer: this.formatPoly([m, p]).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: s < 0 ? 'Le signe « − » devant la seconde parenthèse change le signe de chacun de ses termes. Regroupe ensuite les termes en $x$ et les nombres.' : 'Une parenthèse précédée de « + » se supprime sans rien changer. Regroupe ensuite les termes en $x$ et les nombres.',
hint2: "Rappel : $+(a + b) = a + b$ et $-(a + b) = -a - b$. On ne peut additionner que des termes de même nature (des $x$ avec des $x$, des nombres avec des nombres).",
solution: `**Étape 1 — Supprimer les parenthèses** : $$B = ${this.formatPoly([a, b])} ${s * c > 0 ? '+' : '-'} ${inner.replace(/^-/, '')}$$\n**Étape 2 — Réduire** : $B = ${this.formatPoly([m, p])}$.`,
_v: { k: '3N2.lin', a, b, c: s * c, d: s * d }
};
},
_h3a_N2_mono1(t) {
if (Math.random() < 0.5) {
const a = this.randInt(-9, 9, [0, 1, -1]), b = this.randInt(-9, 9, [0, 1, -1]);
return {
title: 'Réduire un produit',
statement: `Réduire le produit $C = ${a}x \\times ${this._h3a_p(b)}x$.\n**Écrire l'expression réduite.**`,
answer: `${this.formatCoef(a * b)}x^2`,
answerType: 'developpement',
hint1: 'Multiplie les nombres entre eux, puis les lettres entre elles.',
hint2: "Rappel : $x \\times x = x^2$, et le produit de deux nombres de même signe est positif, de signes contraires est négatif.",
solution: `$$C = ${a} \\times ${this._h3a_p(b)} \\times x \\times x = ${this.formatCoef(a * b)}x^2$$`,
_v: { k: '3N2.mono', a, b }
};
}
const c = [this.randInt(-9, 9, [0]), this.randInt(-9, 9, [0]), this.randInt(-9, 9, [0]), this.randInt(-9, 9, [0])];
const terms = [`${this.formatCoef(c[0])}x`, `${c[1] > 0 ? '+' : '-'} ${Math.abs(c[1])}`, `${c[2] > 0 ? '+' : '-'} ${Math.abs(c[2]) === 1 ? '' : Math.abs(c[2])}x`, `${c[3] > 0 ? '+' : '-'} ${Math.abs(c[3])}`];
const m = c[0] + c[2], p = c[1] + c[3];
return {
title: 'Réduire une somme',
statement: `Réduire l'expression $D = ${terms.join(' ')}$.\n**Écrire l'expression réduite.**`,
answer: this.formatPoly([m, p]).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: 'Regroupe d\'un côté les termes en $x$, de l\'autre les nombres sans $x$, chacun avec le signe qui le précède.',
hint2: "Rappel : réduire, c'est regrouper les termes de même nature : $ax + bx = (a + b)x$.",
solution: `**Termes en $x$** : $${this.formatCoef(c[0])}x ${c[2] > 0 ? '+' : '-'} ${Math.abs(c[2]) === 1 ? '' : Math.abs(c[2])}x = ${m === 0 ? '0' : `${this.formatCoef(m)}x`}$.\n**Nombres** : $${c[1]} ${c[3] > 0 ? '+' : '-'} ${Math.abs(c[3])} = ${p}$.\n**Conclusion** : $D = ${this.formatPoly([m, p])}$.`,
_v: { k: '3N2.lin', a: c[0], b: c[1], c: c[2], d: c[3] }
};
},
_h3a_N2_dbl2(t) {
const a = this.randInt(-9, 9, [0]), b = this.randInt(-9, 9, [0, -a]);
const B = a + b, C = a * b;
return {
title: 'Double distributivité $(x + a)(x + b)$',
statement: `Développer et réduire l'expression $E = (${this.formatPoly([1, a])})(${this.formatPoly([1, b])})$.\n**Écrire l'expression développée et réduite.**`,
answer: this.formatPoly([1, B, C]).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: 'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu dois obtenir 4 produits.',
hint2: "Rappel : $(a + b)(c + d) = ac + ad + bc + bd$. Ensuite, on réduit les termes en $x$.",
solution: `**Étape 1 — Les 4 produits** : $$E = x \\times x + x \\times ${this._h3a_p(b)} + ${this._h3a_p(a)} \\times x + ${this._h3a_p(a)} \\times ${this._h3a_p(b)}$$\n**Étape 2 — Réduire** : $E = ${this.formatPoly([1, B, C])}$.`,
_v: { k: '3N2.poly', P: [[[1, a], [1, b]]] }
};
},
_h3a_N2_fill2(t) {
const form = this.randInt(0, 2);
const a = this.randInt(1, 6), b = this.randInt(1, 12);
let lhs, rhs, ans, sol, hint1;
if (form === 0) {
lhs = `(${this.formatCoef(a)}x + ${b})^2`; rhs = `${a * a === 1 ? '' : a * a}x^2 + \\square\\, x + ${b * b}`; ans = 2 * a * b;
sol = `On écrit le carré comme un produit : $${lhs} = (${this.formatCoef(a)}x + ${b})(${this.formatCoef(a)}x + ${b}) = ${a * a === 1 ? '' : a * a}x^2 + ${this.formatCoef(a * b)}x + ${this.formatCoef(a * b)}x + ${b * b}$. Les deux produits croisés donnent $${ans}x$.`;
hint1 = `Écris le carré comme un produit : $(${this.formatCoef(a)}x + ${b})(${this.formatCoef(a)}x + ${b})$. Le terme en $x$ vient des deux produits croisés.`;
} else if (form === 1) {
lhs = `(${this.formatCoef(a)}x - ${b})^2`; rhs = `${a * a === 1 ? '' : a * a}x^2 - \\square\\, x + ${b * b}`; ans = 2 * a * b;
sol = `On écrit le carré comme un produit : $${lhs} = (${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x - ${b}) = ${a * a === 1 ? '' : a * a}x^2 - ${this.formatCoef(a * b)}x - ${this.formatCoef(a * b)}x + ${b * b}$. Les deux produits croisés donnent $-${ans}x$.`;
hint1 = `Écris le carré comme un produit : $(${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x - ${b})$. Le terme en $x$ vient des deux produits croisés.`;
} else {
lhs = `(${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x + ${b})`; rhs = `${a * a === 1 ? '' : a * a}x^2 - \\square`; ans = b * b;
sol = `$(u - v)(u + v) = u^2 - v^2$ avec $u = ${this.formatCoef(a)}x$ et $v = ${b}$ : $v^2 = ${b}^2 = ${ans}$.`;
hint1 = `Reconnais le produit d'une somme par une différence des deux mêmes termes $${this.formatCoef(a)}x$ et $${b}$.`;
}
return {
title: form === 2 ? "Produit d'une somme par une différence" : 'Développer un carré',
statement: `${form === 2 ? 'Développer et réduire' : 'En écrivant le carré comme un produit, développer et réduire'} :\n$$${lhs}$$\n**Écrire l'expression développée et réduite.**`,
answer: (form === 2 ? this.formatPoly([a * a, 0, -b * b]) : this.formatPoly([a * a, form === 0 ? ans : -ans, b * b])).replace(/\s+/g, ''),
answerType: 'developpement',
hint1,
hint2: form === 2 ? "Rappel : $(a - b)(a + b) = a^2 - b^2$." : "Rappel : $(a + b)(c + d) = ac + ad + bc + bd$. Ici, les deux parenthèses sont identiques, donc les deux produits croisés sont égaux.",
solution: `${sol}\n**Conclusion** : $${lhs} = ${rhs.replace(/\\square(\\, )?/, ans)}$.`,
_v: { k: '3N2.fill', form, a, b }
};
},
_h3a_N2_mental2(t) {
const form = this.randInt(0, 2);
const base = this.randChoice([10, 20, 30, 40, 50, 60, 100]);
const e = this.randInt(1, base === 100 ? 4 : 3);
let tex, ans, sol, h1, h2;
if (form === 0) {
const n = base + e; tex = `${n}^2`; ans = n * n;
sol = `$${n}^2 = (${base} + ${e})(${base} + ${e}) = ${this.formatThousands(base * base)} + ${this.formatThousands(base * e)} + ${this.formatThousands(base * e)} + ${e * e} = ${this.formatThousands(ans)}$`;
h1 = `Écris $${n}$ comme la somme d'un nombre « rond » et d'un petit nombre.`; h2 = 'Rappel : un carré est un produit, $(a + b)^2 = (a + b)(a + b)$, que l\'on développe par double distributivité.';
} else if (form === 1) {
const n = base - e; tex = `${n}^2`; ans = n * n;
sol = `$${n}^2 = (${base} - ${e})(${base} - ${e}) = ${this.formatThousands(base * base)} - ${this.formatThousands(base * e)} - ${this.formatThousands(base * e)} + ${e * e} = ${this.formatThousands(ans)}$`;
h1 = `Écris $${n}$ comme la différence d'un nombre « rond » et d'un petit nombre.`; h2 = 'Rappel : un carré est un produit, $(a - b)^2 = (a - b)(a - b)$, que l\'on développe par double distributivité.';
} else {
tex = `${base + e} \\times ${base - e}`; ans = base * base - e * e;
sol = `$${base + e} \\times ${base - e} = (${base} + ${e})(${base} - ${e}) = ${base}^2 - ${e}^2 = ${base * base} - ${e * e} = ${this.formatThousands(ans)}$`;
h1 = `Remarque que $${base + e}$ et $${base - e}$ sont à égale distance d'un même nombre « rond ».`; h2 = 'Rappel : $(a + b)(a - b) = a^2 - b^2$.';
}
return {
title: 'Calcul mental et développement',
statement: `Sans calculatrice, en décomposant les nombres et en développant, calculer :\n$$${tex}$$`,
answer: `${ans}`,
hint1: h1, hint2: h2,
solution: `${sol}.\n**Conclusion** : $${tex} = ${this.formatThousands(ans)}$.`,
_v: { k: '3N2.mental', form, base, e }
};
},
_h3a_N2_dbl3(t) {
const a = this.randInt(2, 7) * this.randChoice([1, -1]), b = this.randInt(-9, 9, [0]), c = this.randInt(2, 7), d = this.randInt(-9, 9, [0]);
const co = [a * c, a * d + b * c, b * d];
return {
title: 'Double distributivité',
statement: `Développer et réduire l'expression $F = (${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$.\n**Écrire l'expression développée et réduite.**`,
answer: this.formatPoly(co).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: 'Écris les quatre produits obtenus par double distributivité avec leur signe ; deux d\'entre eux sont des termes en $x$ à additionner.',
hint2: "Rappel : $(a + b)(c + d) = ac + ad + bc + bd$ ; puis on réduit en regroupant les termes de même degré.",
solution: `**Étape 1 — Les 4 produits** : $$F = ${this.formatCoef(a * c)}x^2 ${a * d >= 0 ? '+' : '-'} ${Math.abs(a * d)}x ${b * c >= 0 ? '+' : '-'} ${Math.abs(b * c)}x ${b * d >= 0 ? '+' : '-'} ${Math.abs(b * d)}$$\n**Étape 2 — Réduire** : $F = ${this.formatPoly(co)}$.`,
_v: { k: '3N2.poly', P: [[[a, b], [c, d]]] }
};
},
_h3a_N2_sum3(t) {
const a = this.randInt(1, 5), b = this.randInt(-7, 7, [0]), c = this.randInt(1, 5), d = this.randInt(-7, 7, [0]), e = this.randInt(1, 4), f = this.randInt(-7, 7, [0]);
const sq = [a * a, 2 * a * b, b * b], pr = [c * e, c * f + d * e, d * f];
const r = [sq[0] - pr[0], sq[1] - pr[1], sq[2] - pr[2]];
const L = `(${this.formatPoly([a, b])})^2`;
return {
title: 'Développer et réduire une expression',
statement: `On considère $G = ${L} - (${this.formatPoly([c, d])})(${this.formatPoly([e, f])})$.\nDévelopper et réduire $G$.\n**Écrire l'expression développée et réduite.**`,
answer: this.formatPoly(r).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: `Écris $${L}$ comme un produit et développe-le, développe aussi l'autre produit, puis soustrais en mettant le second développement entre parenthèses.`,
hint2: "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité ; un signe « − » devant une parenthèse change tous les signes à l'intérieur.",
solution: `**Étape 1** : $${L} = (${this.formatPoly([a, b])})(${this.formatPoly([a, b])}) = ${a * a === 1 ? '' : a * a}x^2 ${b > 0 ? '+' : '-'} ${this.formatCoef(Math.abs(a * b))}x ${b > 0 ? '+' : '-'} ${this.formatCoef(Math.abs(a * b))}x + ${b * b} = ${this.formatPoly(sq)}$.\n**Étape 2** : $(${this.formatPoly([c, d])})(${this.formatPoly([e, f])}) = ${this.formatPoly(pr)}$.\n**Étape 3** : $G = ${this.formatPoly(sq)} - (${this.formatPoly(pr)}) = ${this.formatPoly(r)}$.`,
_v: { k: '3N2.poly', P: [[[a, b], [a, b]], [[-c, -d], [e, f]]] }
};
},
_h3a_N2_prog3(t) {
const a = this.randInt(2, 9), b = this.randInt(1, 9, [a]);
const s = this.randChoice([1, -1]);
const k = a + s * b, p = s * a * b;
return {
title: 'Programme de calcul et développement',
statement: `Voici un programme de calcul :\n- Choisir un nombre $x$.\n- Calculer le produit de ($x$ plus ${a}) par ($x$ ${s > 0 ? 'plus' : 'moins'} ${b}).\n- Soustraire le carré du nombre choisi.\n\n**Exprimer le résultat en fonction de $x$, sous forme développée et réduite.**`,
answer: this.formatPoly([k, p]).replace(/\s+/g, ''),
answerType: 'developpement',
hint1: 'Traduis le programme par une expression en $x$, puis développe le produit avant de soustraire $x^2$.',
hint2: "Rappel : $(x + a)(x + b) = x^2 + bx + ax + ab$ ; le carré du nombre choisi est $x^2$.",
solution: `**Étape 1 — Expression** : $R = (x + ${a})(${this.formatPoly([1, s * b])}) - x^2$.\n**Étape 2 — Développement** : $(x + ${a})(${this.formatPoly([1, s * b])}) = ${this.formatPoly([1, k, p])}$.\n**Étape 3** : $R = ${this.formatPoly([1, k, p])} - x^2 = ${this.formatPoly([k, p])}$.`,
_v: { k: '3N2.poly', P: [[[1, a], [1, s * b]], [[-1, 0], [1, 0]]] }
};
},
_h3a_N2_prog4(t) {
const a = this.randInt(2, 9), x0 = this.randInt(-12, 15, [0]);
const R = 2 * a * x0 + a * a;
return {
title: 'Défi : retrouver le nombre de départ',
statement: `Voici un programme de calcul :\n- Choisir un nombre.\n- Lui ajouter ${a}.\n- Élever le résultat au carré.\n- Soustraire le carré du nombre de départ.\n\nLe résultat obtenu est $${R}$. **Quel nombre a-t-on choisi au départ ?**`,
answer: `${x0}`,
hint1: 'Appelle $x$ le nombre de départ, écris le résultat en fonction de $x$ et développe : les termes en $x^2$ disparaissent.',
hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, que l'on développe par double distributivité. Pour résoudre $mx + p = q$, on soustrait $p$ puis on divise par $m$.",
solution: `**Étape 1 — Mise en équation** : $(x + ${a})^2 - x^2 = ${R}$.\n**Étape 2 — Développement** : $(x + ${a})(x + ${a}) - x^2 = x^2 + ${a}x + ${a}x + ${a * a} - x^2 = ${2 * a}x + ${a * a}$.\n**Étape 3 — Résolution** : $${2 * a}x + ${a * a} = ${R}$ donc $${2 * a}x = ${R - a * a}$ et $x = \\dfrac{${R - a * a}}{${2 * a}} = ${x0}$.\n**Conclusion** : le nombre de départ est $${x0}$.`,
_v: { k: '3N2.prog4', a, R }
};
},
_h3a_N2_prove4(t) {
if (Math.random() < 0.5) {
const a = this.randInt(1, 6), b = this.randInt(1, 9);
return {
title: 'Défi : démontrer une égalité',
statement: `Pour tout nombre $x$, on pose $A = (${this.formatCoef(a)}x + ${b})^2 - (${this.formatCoef(a)}x - ${b})^2$.\n**Développer et réduire $A$.** (On doit obtenir un seul terme.)`,
answer: `${4 * a * b}x`,
answerType: 'developpement',
hint1: 'Écris chacun des deux carrés comme un produit et développe-le, puis soustrais en faisant attention aux signes : plusieurs termes s\'éliminent.',
hint2: "Rappel : $(u + v)^2 = (u + v)(u + v)$ et $(u - v)^2 = (u - v)(u - v)$, que l'on développe par double distributivité. Variante : $U^2 - V^2 = (U - V)(U + V)$.",
solution: `**Étape 1** : $(${this.formatCoef(a)}x + ${b})(${this.formatCoef(a)}x + ${b}) = ${a * a === 1 ? '' : a * a}x^2 + ${this.formatCoef(a * b)}x + ${this.formatCoef(a * b)}x + ${b * b} = ${this.formatPoly([a * a, 2 * a * b, b * b])}$ et $(${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x - ${b}) = ${a * a === 1 ? '' : a * a}x^2 - ${this.formatCoef(a * b)}x - ${this.formatCoef(a * b)}x + ${b * b} = ${this.formatPoly([a * a, -2 * a * b, b * b])}$.\n**Étape 2** : $A = ${this.formatPoly([a * a, 2 * a * b, b * b])} - ${a * a === 1 ? '' : a * a}x^2 + ${2 * a * b}x - ${b * b} = ${4 * a * b}x$.`,
_v: { k: '3N2.poly', P: [[[a, b], [a, b]], [[-a, b], [a, -b]]] }
};
}
const a = this.randInt(1, 9), b = this.randInt(1, 9, [a]);
return {
title: 'Défi : expression indépendante de $x$',
statement: `Pour tout nombre $x$, on pose $B = (x + ${a})(x - ${a}) - (x + ${b})(x - ${b})$.\nMontrer que $B$ ne dépend pas de $x$. **Quelle est la valeur de $B$ ?**`,
answer: `${b * b - a * a}`,
hint1: 'Chacun des deux produits est le produit d\'une somme par une différence des mêmes termes : développe-les directement.',
hint2: "Rappel : $(u + v)(u - v) = u^2 - v^2$ ; un signe « − » devant une parenthèse change tous les signes à l'intérieur.",
solution: `**Étape 1** : $(x + ${a})(x - ${a}) = x^2 - ${a * a}$ et $(x + ${b})(x - ${b}) = x^2 - ${b * b}$.\n**Étape 2** : $B = x^2 - ${a * a} - (x^2 - ${b * b}) = x^2 - ${a * a} - x^2 + ${b * b} = ${b * b - a * a}$.\n**Conclusion** : $B = ${b * b - a * a}$ quel que soit $x$.`,
_v: { k: '3N2.poly', P: [[[1, a], [1, -a]], [[-1, -b], [1, -b]]], deg: 0 }
};
},
_h3a_N2_area4(t) {
const a = this.randInt(1, 6), b = this.randInt(1, 6), x0 = this.randInt(3, 20);
const S = (a + b) * x0 + a * b;
const W = 230, H = 170, s = 100, ox = 30, oy = 30, ea = 14 + a * 8, eb = 10 + b * 6;
const fig = this._h3a_svgWrap(W, H,
`<rect x="${ox}" y="${oy}" width="${s + ea}" height="${s + eb}" fill="rgba(37, 99, 235, 0.12)" stroke="var(--primary, #2563eb)" stroke-width="1.6"/>` +
`<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="rgba(234, 179, 8, 0.25)" stroke="#b45309" stroke-width="1.6"/>` +
`<text x="${ox - 8}" y="${oy + s / 2 + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">x</text>` +
`<text x="${ox + s + ea / 2}" y="${oy - 6}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">${a}</text>` +
`<text x="${ox + s + ea + 6}" y="${oy + s + eb / 2 + 4}" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">${b}</text>` +
`<text x="${ox + s / 2}" y="${oy - 6}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">x</text>`);
return {
title: 'Défi : aire et développement',
statement: `Un carré de côté $x$ cm est agrandi en un rectangle : on ajoute ${a} cm à sa longueur et ${b} cm à sa largeur (voir figure).${fig.replace('<svg ', `<svg role="img" aria-label="Carré de côté x, prolongé de ${a} vers la droite et de ${b} vers le bas : on obtient un rectangle." `)}**Pour quelle valeur de $x$ l'aire augmente-t-elle de $${S}$ cm² ?** (réponse en cm)`,
answer: `${x0}`,
hint1: 'Exprime l\'aire du rectangle en fonction de $x$, développe-la, puis soustrais l\'aire du carré : tu obtiens une expression du premier degré.',
hint2: "Rappel : $(x + a)(x + b) = x^2 + (a + b)x + ab$ ; l'aire d'un carré de côté $x$ est $x^2$.",
solution: `**Étape 1 — Augmentation d'aire** : $(x + ${a})(x + ${b}) - x^2 = x^2 + ${a + b}x + ${a * b} - x^2 = ${a + b}x + ${a * b}$.\n**Étape 2 — Équation** : $${a + b}x + ${a * b} = ${S}$ donc $${a + b}x = ${S - a * b}$ et $x = \\dfrac{${S - a * b}}{${a + b}} = ${x0}$.\n**Conclusion** : il faut $x = ${x0}$ cm.`,
_v: { k: '3N2.area4', a, b, S }
};
},
_h3a_N2bis_fill1(t) {
let k, a, b;
do { k = this.randInt(2, 9) * (this.randInt(1, 3) === 1 ? -1 : 1); a = this.randInt(1, 9); b = this.randInt(-9, 9, [0]); } while (this.gcd(a, Math.abs(b)) !== 1);
const E = this.formatPoly([k * a, k * b]), R = this.formatPoly([a, b]);
return {
title: k > 0 ? 'Factoriser par un nombre donné' : 'Factoriser par un nombre négatif',
statement: `Factoriser l'expression $${E}$ en mettant $${k}$ en facteur.\n**Écrire la forme factorisée.**`,
answer: `${k}(${R})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Écris chaque terme comme un produit $${k} \\times \\ldots$ : divise chacun des deux termes par $${k}$${k < 0 ? ', en faisant attention aux signes' : ''}.`,
hint2: "Rappel : factoriser, c'est utiliser $k(a + b) = ka + kb$ « de droite à gauche ». Le signe de chaque terme fait partie de ce qu'on met dans la parenthèse.",
solution: `$${this.formatCoef(k * a)}x = ${this._h3a_p(k)} \\times ${this.formatCoef(a)}x$ et $${k * b} = ${this._h3a_p(k)} \\times ${this._h3a_p(b)}$, donc $$${E} = ${k}(${R})$$\n**Vérification** : en développant $${k}(${R})$ on retrouve l'expression de départ.`,
_v: { k: '3N2bis.fill1', k2: k, a, b }
};
},
_h3a_N2bis_gcd1(t) {
let k, a, b;
do { k = this.randInt(2, 12); a = this.randInt(2, 9); b = this.randInt(2, 11); } while (this.gcd(a, b) !== 1);
const s = this.randChoice([1, -1]);
const E = this.formatPoly([k * a, s * k * b]), R = this.formatPoly([a, s * b]);
return {
title: 'Factoriser au maximum par un nombre',
statement: `Factoriser **au maximum** l'expression $${E}$.\n**Écrire la forme factorisée.**`,
answer: `${k}(${R})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: 'Liste les diviseurs du coefficient de $x$ et ceux du terme constant (sans tenir compte du signe), puis mets en facteur le plus grand diviseur commun.',
hint2: "Rappel : factoriser au maximum par un nombre, c'est mettre en facteur le plus grand diviseur commun des coefficients ; dans la parenthèse, les coefficients restants n'ont plus de diviseur commun autre que 1.",
solution: `$${k * a} = ${k} \\times ${a}$ et $${k * b} = ${k} \\times ${b}$, avec ${a} et ${b} sans diviseur commun autre que 1.\n**Conclusion** : $$${E} = ${k}(${R})$$`,
_v: { k: '3N2bis.gcd1', m: k * a, n: k * b, s }
};
},
_h3a_N2bis_check1(t) {
let k, a, b;
do { k = this.randInt(2, 9); a = this.randInt(1, 6); b = this.randInt(2, 9); } while (this.gcd(a, b) !== 1);
const s = this.randChoice([1, -1]);
const left = this.formatPoly([k * a, s * k * b]);
const err = this.randChoice([0, 0, 0, 1, 2, 3]);
let right, ok, why;
if (err === 0) { right = `${k}(${this.formatPoly([a, s * b])})`; ok = true; why = `En développant : $${k} \\times ${this.formatCoef(a)}x = ${this.formatCoef(k * a)}x$ et $${k} \\times ${this._h3a_p(s * b)} = ${s * k * b}$ : on retrouve bien l'expression.`; }
else if (err === 1) { right = `${k}(${this.formatPoly([a, s * k * b])})`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, s * k * k * b])}$ et non $${left}$ : le terme constant n'a pas été divisé par $${k}$.`; }
else if (err === 2) { right = `${k}(${this.formatPoly([a, -s * b])})`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, -s * k * b])}$ : il y a une erreur de signe.`; }
else { right = `${k}(${this.formatPoly([a, s * b])}) + ${k}`; ok = false; why = `En développant $${right}$, on obtient $${this.formatPoly([k * a, s * k * b + k])}$ et non $${left}$ ; de plus, ce n'est pas un produit.`; }
return {
title: 'Vrai ou faux : contrôler une factorisation',
statement: `Un élève affirme que, pour tout nombre $x$ :\n$$${left} = ${right}$$\n**Sa factorisation est-elle correcte ?** Répondre par vrai ou faux.`,
answer: ok ? 'vrai' : 'faux',
placeholder: 'vrai ou faux',
hint1: 'Pour contrôler une factorisation, développe le membre de droite et compare avec le membre de gauche. Vérifie aussi que le résultat est bien un produit.',
hint2: "Rappel : une factorisation transforme une somme en produit ; on la vérifie toujours en redéveloppant : $k(a + b) = ka + kb$.",
solution: `${why}\n**Conclusion** : ${ok ? '**vrai**, la factorisation est correcte.' : `**faux**. La bonne factorisation est $${left} = ${k}(${this.formatPoly([a, s * b])})$.`}`,
_v: { k: '3N2bis.check1', err }
};
},
_h3a_N2bis_sq2(t) {
let m, p;
do { m = this.randInt(1, 9); p = this.randInt(1, 12); } while (this.gcd(m, p) !== 1);
const fc = this.formatCoef(m);
const lhs = `${m * m === 1 ? '' : m * m}x^2 - ${p * p}`;
return {
title: 'Factoriser une différence de deux carrés',
statement: `Factoriser complètement l'expression $${lhs}$.\n**Écrire la forme factorisée.**`,
answer: `(${fc}x-${p})(${fc}x+${p})`,
answerType: 'factorisation',
hint1: `Écris chacun des deux termes $${m * m === 1 ? '' : m * m}x^2$ et $${p * p}$ comme le carré d'une expression.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$.",
solution: `$${m * m === 1 ? '' : m * m}x^2 = (${fc}x)^2$ et $${p * p} = ${p}^2$, donc $$${lhs} = (${fc}x - ${p})(${fc}x + ${p})$$`,
_v: { k: '3N2bis.sq2', m, p }
};
},
_h3a_N2bis_mental2(t) {
const s = this.randChoice([20, 40, 60, 80, 100, 120, 200]);
const d = this.randInt(1, 9);
const a = s / 2 + d, b = s / 2 - d;
return {
title: 'Calcul astucieux par factorisation',
statement: `Sans calculatrice, en factorisant, calculer :\n$$${a}^2 - ${b}^2$$`,
answer: `${a * a - b * b}`,
hint1: `Ne calcule pas les deux carrés : factorise d'abord $${a}^2 - ${b}^2$ en un produit de deux facteurs simples.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$.",
solution: `$$${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b}) = ${a - b} \\times ${a + b} = ${this.formatThousands(a * a - b * b)}$$\n**Conclusion** : le résultat est $${this.formatThousands(a * a - b * b)}$.`,
_v: { k: '3N2bis.mental', a, b }
};
},
_h3a_N2bis_mono2(t) {
let k, a, b;
do { k = this.randInt(2, 9); a = this.randInt(1, 7); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
const s = this.randChoice([1, -1]);
const e = `${this.formatCoef(k * a)}x^2 ${s > 0 ? '+' : '-'} ${k * b}x`;
const R = this.formatPoly([a, s * b]);
return {
title: 'Factoriser au maximum par $kx$',
statement: `Factoriser **au maximum** l'expression $${e}$.\n**Écrire la forme factorisée.**`,
answer: `${k}x(${R})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: 'Le facteur commun contient la lettre $x$ (présente dans les deux termes) et le plus grand diviseur commun des deux coefficients.',
hint2: "Rappel : $x^2 = x \\times x$ ; pour factoriser au maximum, on met en facteur le plus grand diviseur commun des coefficients et la plus grande puissance de $x$ commune.",
solution: `$${this.formatCoef(k * a)}x^2 = ${k}x \\times ${this.formatCoef(a)}x$ et $${k * b}x = ${k}x \\times ${b}$, donc $$${e} = ${k}x(${R})$$`,
_v: { k: '3N2bis.mono2', m: k * a, n: k * b, s }
};
},
_h3a_N2bis_inv2(t) {
let m, p;
do { m = this.randInt(1, 9); p = this.randInt(2, 12); } while (this.gcd(m, p) !== 1);
const fc = this.formatCoef(m);
const lhs = `${p * p} - ${m * m === 1 ? '' : m * m}x^2`;
return {
title: 'Différence de carrés : le carré en $x$ est soustrait',
statement: `Factoriser complètement l'expression :\n$$K = ${lhs}$$\n**Écrire la forme factorisée.**`,
answer: `(${p}-${fc}x)(${p}+${fc}x)`,
answerType: 'factorisation',
hint1: `Ici c'est le terme en $x^2$ qui est soustrait : écris $${p * p}$ et $${m * m === 1 ? '' : m * m}x^2$ comme des carrés, en gardant leur ordre.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$ ; ici $a$ est le nombre et $b$ le terme en $x$. Attention : $b^2 - a^2$ n'est pas égal à $a^2 - b^2$.",
solution: `$${p * p} = ${p}^2$ et $${m * m === 1 ? '' : m * m}x^2 = (${fc}x)^2$, donc $$K = ${p}^2 - (${fc}x)^2 = (${p} - ${fc}x)(${p} + ${fc}x)$$\nAttention : $(${fc}x - ${p})(${fc}x + ${p}) = ${m * m === 1 ? '' : m * m}x^2 - ${p * p}$ est l'opposé de $K$.`,
_v: { k: '3N2bis.inv2', m, p }
};
},
_h3a_N2bis_fac3(t) {
let a, b, c, d, e, f, s, m, p;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 6); d = this.randInt(-9, 9, [0]); e = this.randInt(1, 6); f = this.randInt(-9, 9, [0]);
s = this.randChoice([1, -1]);
m = c + s * e; p = d + s * f;
} while (this.gcd(a, Math.abs(b)) !== 1 || m <= 0 || p === 0 || this.gcd(m, Math.abs(p)) !== 1 || (c === e && d === f));
const F = `(${this.formatPoly([a, b])})`, G = `(${this.formatPoly([c, d])})`, H = `(${this.formatPoly([e, f])})`;
const pos = this.randInt(0, 3);
const T1 = pos & 1 ? `${G}${F}` : `${F}${G}`, T2 = pos & 2 ? `${H}${F}` : `${F}${H}`;
return {
title: s > 0 ? 'Facteur commun parenthèse (somme)' : 'Facteur commun parenthèse (différence)',
statement: `Factoriser complètement l'expression :\n$$E = ${T1} ${s > 0 ? '+' : '-'} ${T2}$$\n**Écrire la forme factorisée.**`,
answer: `${F}(${this.formatPoly([m, p])})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: (pos ? `Le facteur commun $${F}$ n'est pas toujours écrit en premier : repère-le dans chaque terme. ` : '') + (s > 0 ? `Mets $${F}$ en facteur, puis réduis ce qui reste entre crochets.` : `Mets $${F}$ en facteur ; attention, le signe « − » change tous les signes de la seconde parenthèse dans le crochet.`),
hint2: "Rappel : $k \\times A + k \\times B = k(A + B)$ et $k \\times A - k \\times B = k(A - B)$, même quand $k$ est une parenthèse, et quel que soit l'ordre des facteurs ($A \\times k = k \\times A$).",
solution: `**Étape 1** : $$E = ${F}\\left[${G} ${s > 0 ? '+' : '-'} ${H}\\right]$$\n**Étape 2** : $$E = ${F}(${this.formatPoly([c, d])} ${s * e > 0 ? '+' : '-'} ${this.formatPoly([e, s * f]).replace(/^-/, '')})$$ donc $$E = ${F}(${this.formatPoly([m, p])})$$`,
_v: { k: '3N2bis.fac3', a, b, c, d, e: s * e, f: s * f }
};
},
_h3a_N2bis_diff3(t) {
const a = this.randInt(-9, 9, [0]), b = this.randInt(1, 9, [Math.abs(a)]);
const p = a - b, q = a + b;
const A = this.formatPoly([1, a]);
return {
title: 'Différence de carrés avec une parenthèse',
statement: `Factoriser complètement l'expression :\n$$F = (${A})^2 - ${b * b}$$\n**Écrire la forme factorisée (réduire chaque facteur).**`,
answer: `(${this.formatPoly([1, p])})(${this.formatPoly([1, q])})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Écris $${b * b}$ comme un carré : $F$ est alors de la forme $A^2 - B^2$ avec $A = ${A}$.`,
hint2: "Rappel : $A^2 - B^2 = (A - B)(A + B)$, où $A$ peut être une expression entière entre parenthèses.",
solution: `$${b * b} = ${b}^2$ donc $$F = \\left[(${A}) - ${b}\\right]\\left[(${A}) + ${b}\\right] = (${this.formatPoly([1, p])})(${this.formatPoly([1, q])})$$`,
_v: { k: '3N2bis.diff3', a, b }
};
},
_h3a_N2bis_hid3(t) {
let a, b, c, d, s;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(2, 6); d = this.randInt(-9, 9, [0, 1, -1]);
s = this.randChoice([1, -1]);
} while (this.gcd(a, Math.abs(b)) !== 1 || this.gcd(c, Math.abs(d + s)) !== 1);
const F = `(${this.formatPoly([a, b])})`, G = `(${this.formatPoly([c, d])})`;
const p = d + s;
const lay = s > 0 ? this.randInt(0, 2) : this.randInt(0, 1);
const expr = lay === 2 ? `${F} + ${F}${G}` : `${lay === 1 ? G + F : F + G} ${s > 0 ? '+' : '-'} ${F}`;
const step = lay === 2 ? `${F} \\times 1 + ${F}${G} = ${F}\\left[1 + ${this.formatPoly([c, d])}\\right]` : `${lay === 1 ? G + F : F + G} ${s > 0 ? '+' : '-'} ${F} \\times 1 = ${F}\\left[${this.formatPoly([c, d])} ${s > 0 ? '+' : '-'} 1\\right]`;
return {
title: 'Facteur commun : le « 1 » caché',
statement: `Factoriser complètement l'expression :\n$$G = ${expr}$$\n**Écrire la forme factorisée.**`,
answer: `${F}(${this.formatPoly([c, p])})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Le terme réduit à $${F}$ peut s'écrire $${F} \\times 1$ : mets $${F}$ en facteur.`,
hint2: "Rappel : $k \\times A + k = k \\times A + k \\times 1 = k(A + 1)$. Ne fais pas « disparaître » le terme qui ne contient que le facteur commun.",
solution: `$$G = ${step} = ${F}(${this.formatPoly([c, p])})$$`,
_v: { k: '3N2bis.hid', a, b, c, d, s }
};
},
_h3a_N2bis_whole3(t) {
const kind = this.randChoice(['sum', 'diff', 'one', 'sq']);
let a, b, c, d, e, f, s, sqFirst, U, W, m, p;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]);
c = this.randInt(1, 6); d = this.randInt(-9, 9, [0]); e = this.randInt(1, 6); f = this.randInt(-9, 9, [0]);
s = kind === 'sum' ? 1 : kind === 'diff' ? -1 : this.randChoice([1, -1]);
sqFirst = this.randChoice([true, false]);
if (kind === 'sum' || kind === 'diff') { U = [c, d]; W = [e, f]; }
else if (kind === 'one') { U = [c, d]; W = [0, 1]; }
else { U = sqFirst ? [a, b] : [c, d]; W = sqFirst ? [c, d] : [a, b]; }
m = U[0] + s * W[0]; p = U[1] + s * W[1];
} while (this.gcd(a, Math.abs(b)) !== 1 || m <= 0 || p === 0 || this.gcd(m, Math.abs(p)) !== 1 || (U[0] === W[0] && U[1] === W[1]) || (c === a && d === b));
const fp = x => this.formatPoly(x);
const F = `(${fp([a, b])})`, G = `(${fp([c, d])})`, H = `(${fp([e, f])})`;
const op = s > 0 ? '+' : '-';
const side = (X) => (this.randChoice([true, false]) ? `${F}${X}` : `${X}${F}`);
let expr;
if (kind === 'sum' || kind === 'diff') expr = `${side(G)} ${op} ${side(H)}`;
else if (kind === 'one') expr = `${side(G)} ${op} ${F}`;
else expr = sqFirst ? `${F}^2 ${op} ${side(G)}` : `${side(G)} ${op} ${F}^2`;
const R = [m, p];
const left = kind === 'sq' ? (sqFirst ? `${F}` : `${G}`) : `${G}`;
const right = kind === 'one' ? '1' : kind === 'sq' ? (sqFirst ? `${G}` : `${F}`) : `${H}`;
return {
title: 'Factoriser complètement (forme non donnée)',
statement: `Factoriser complètement l'expression :\n$$E = ${expr}$$\n**Écrire la forme factorisée de $E$.**`,
answer: `${F}(${fp(R)})`.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Repère la parenthèse présente dans les deux termes (elle n'est pas forcément écrite en premier), mets-la en facteur, puis réduis ce qui reste dans le crochet.`,
hint2: kind === 'one' ? "Rappel : $k \\times A - k = k \\times A - k \\times 1 = k(A - 1)$ : le terme qui ne contient que le facteur commun laisse un « 1 » dans le crochet."
: kind === 'sq' ? "Rappel : $k^2 = k \\times k$, donc $k^2 + k \\times A = k(k + A)$ : il reste une copie du facteur commun dans le crochet."
: "Rappel : $k \\times A + k \\times B = k(A + B)$ et $k \\times A - k \\times B = k(A - B)$ ; le « − » devant la seconde parenthèse change tous ses signes.",
solution: `**Étape 1** : $${F}$ est le facteur commun${kind === 'sq' ? ` (car $${F}^2 = ${F}${F}$)` : kind === 'one' ? ` (car $${F} = ${F} \\times 1$)` : ''}, donc $$E = ${F}\\left[${left} ${op} ${right}\\right]$$\n**Étape 2** : on réduit le crochet : $$E = ${F}(${fp(R)})$$\n**Conclusion** : $E = ${F}(${fp(R)})$. La parenthèse $(${fp(R)})$ ne peut plus être factorisée par un nombre : la factorisation est complète.`,
_v: { k: '3N2bis.whole3', kind, a, b, c, d, e, f, s, sqFirst }
};
},
_h3a_N2bis_solve4(t) {
let a, b, c, d;
do { a = this.randInt(2, 6); c = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); d = this.randInt(-9, 9, [0]); } while (a === c || (b - d) === 0 || (b + d) === 0 || b * c === a * d);
const s1 = [-(b - d), a - c], s2 = [-(b + d), a + c];
const v1 = s1[0] / s1[1], v2 = s2[0] / s2[1];
const big = v1 >= v2 ? s1 : s2, small = v1 >= v2 ? s2 : s1;
return {
title: 'Défi : factoriser pour résoudre',
statement: `On considère $E = (${this.formatPoly([a, b])})^2 - (${this.formatPoly([c, d])})^2$.\nEn factorisant $E$, résoudre l'équation $E = 0$. **Donner la plus grande des deux solutions** (sous forme irréductible).`,
answer: this.fracAnswer(big[0], big[1]),
placeholder: 'Ex : -3/4',
hint1: `$E$ est de la forme $A^2 - B^2$ avec $A = ${this.formatPoly([a, b])}$ et $B = ${this.formatPoly([c, d])}$ : factorise, réduis chaque crochet, puis applique la propriété du produit nul.`,
hint2: `Avec $A^2 - B^2 = (A - B)(A + B)$ : $E = \\left[(${this.formatPoly([a, b])}) - (${this.formatPoly([c, d])})\\right]\\left[(${this.formatPoly([a, b])}) + (${this.formatPoly([c, d])})\\right]$. Réduis chaque crochet (attention au signe $-$ devant la deuxième parenthèse), puis écris que l'un des deux facteurs est nul.`,
solution: `**Étape 1 — Factorisation** : $$E = \\left[(${this.formatPoly([a, b])}) - (${this.formatPoly([c, d])})\\right]\\left[(${this.formatPoly([a, b])}) + (${this.formatPoly([c, d])})\\right] = (${this.formatPoly([a - c, b - d])})(${this.formatPoly([a + c, b + d])})$$\n${[[a - c, b - d], [a + c, b + d]].some(([u, v]) => this.gcd(Math.abs(u), Math.abs(v)) > 1) ? "On pourrait encore mettre un nombre en facteur. Ce n'est pas utile pour résoudre l'équation : ce nombre n'est pas nul.\n" : ''}**Étape 2 — Produit nul** : $${this.formatPoly([a - c, b - d])} = 0$ ou $${this.formatPoly([a + c, b + d])} = 0$, soit $x = ${this._h3a_fr(s1[0], s1[1])}$ ou $x = ${this._h3a_fr(s2[0], s2[1])}$.\n**Conclusion** : la plus grande solution est $${this._h3a_fr(big[0], big[1])}$ (l'autre est $${this._h3a_fr(small[0], small[1])}$).`,
_v: { k: '3N2bis.solve4', a, b, c, d }
};
},
_h3a_N2bis_brevet4(t) {
let a, b, c, d, s, sqFirst, m, p;
do {
a = this.randInt(1, 5); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]);
s = this.randChoice([1, -1]); sqFirst = this.randChoice([true, false]);
m = sqFirst ? a + s * c : c + s * a; p = sqFirst ? b + s * d : d + s * b;
} while (this.gcd(a, Math.abs(b)) !== 1 || m === 0 || m * b === a * p || (a === c && b === d) || this.gcd(Math.abs(m), Math.abs(p)) !== 1);
const fp = x => this.formatPoly(x);
const F = `(${fp([a, b])})`, G = `(${fp([c, d])})`;
const op = s > 0 ? '+' : '-';
const GF = this.randChoice([true, false]) ? `${F}${G}` : `${G}${F}`;
const expr = sqFirst ? `${F}^2 ${op} ${GF}` : `${GF} ${op} ${F}^2`;
const k = sqFirst ? 1 : s, l = sqFirst ? s : 1;
const dev = [k * a * a + l * a * c, k * 2 * a * b + l * (a * d + b * c), k * b * b + l * b * d];
const r1 = [-b, a], r2 = [-p, m];
const lo = r1[0] / r1[1] <= r2[0] / r2[1] ? r1 : r2, hi = lo === r1 ? r2 : r1;
const ans = `(${this.fracAnswer(lo[0], lo[1])};${this.fracAnswer(hi[0], hi[1])})`;
return {
title: 'Défi : développer, factoriser, résoudre',
statement: `On considère $E = ${expr}$.\n**Résoudre l'équation $E = 0$. Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
answer: ans,
placeholder: 'Ex : (-3/4;2)',
hint1: `Pour résoudre $E = 0$, la forme factorisée est la plus utile : mets $${F}$ en facteur, réduis le crochet, puis applique la propriété du produit nul.`,
hint2: "Rappel : $k^2 = k \\times k$, donc $k^2 + k \\times A = k(k + A)$ ; un produit est nul si et seulement si l'un au moins de ses facteurs est nul.",
solution: `**1. Développement** : $E = ${fp(dev)}$.\n**2. Factorisation** : $${F}$ est un facteur commun (car $${F}^2 = ${F}${F}$) : $$E = ${F}\\left[${sqFirst ? `${fp([a, b])} ${op} (${fp([c, d])})` : `${fp([c, d])} ${op} (${fp([a, b])})`}\\right] = ${F}(${fp([m, p])})$$\n**3. Produit nul** : $${fp([a, b])} = 0$ ou $${fp([m, p])} = 0$, soit $x = ${this._h3a_fr(r1[0], r1[1])}$ ou $x = ${this._h3a_fr(r2[0], r2[1])}$.\n**Conclusion** : les solutions sont $${this._h3a_fr(lo[0], lo[1])}$ et $${this._h3a_fr(hi[0], hi[1])}$.`,
_v: { k: '3N2bis.brevet4', a, b, c, d, s, sqFirst }
};
},
_h3a_N2bis_hidden4(t) {
let a, c, d, s;
do { a = this.randInt(1, 9); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]); s = this.randChoice([1, -1]); }
while (d === s * a);
const m = 1 + c, p = -s * a + d;
const g = this.gcd(m, Math.abs(p));
const X = `(${this.formatPoly([1, s * a])})`, R = this.formatPoly([m, p]), Rg = this.formatPoly([m / g, p / g]);
const fin = g > 1 ? `${g}${X}(${Rg})` : `${X}(${R})`;
return {
title: 'Défi : facteur commun caché dans $a^2 - b^2$',
statement: `On considère $H = x^2 - ${a * a} + ${X}(${this.formatPoly([c, d])})$.\nFactoriser **complètement** $H$. **Écrire la forme factorisée.**`,
answer: fin.replace(/\s+/g, ''),
answerType: 'factorisation',
hint1: `Commence par factoriser $x^2 - ${a * a}$ : un facteur commun avec le second terme apparaît. À la fin, vérifie qu'aucun facteur ne peut encore être factorisé.`,
hint2: "Rappel : $a^2 - b^2 = (a - b)(a + b)$, puis $k \\times A + k \\times B = k(A + B)$.",
solution: `**Étape 1** : $x^2 - ${a * a} = (x - ${a})(x + ${a})$.\n**Étape 2** : $$H = ${X}(${this.formatPoly([1, -s * a])}) + ${X}(${this.formatPoly([c, d])}) = ${X}\\left[${this.formatPoly([1, -s * a])} + ${this.formatPoly([c, d])}\\right]$$\n**Étape 3** : $H = ${X}(${R})$` + (g > 1 ? `, et $${R} = ${g}(${Rg})$.\n**Conclusion** : $$H = ${fin}$$` : `.\n**Conclusion** : la parenthèse $(${R})$ ne peut plus être factorisée, donc $$H = ${fin}$$`),
_v: { k: '3N2bis.hidden4', a, s, c, d }
};
},
_h3a_N4_check1(t) {
const title = "Tester si un nombre est solution d'une équation", p = (x) => this._h3a_p(x), forme = this.randChoice(['oui', 'oui', 'lequel', 'efface', 'efface']);
const H2 = "Rappel : un nombre est solution d'une équation si, en remplaçant l'inconnue par ce nombre, l'égalité est vraie (les deux membres ont la même valeur).";
if (forme === 'efface') {
const devant = Math.random() < 0.5, x0 = this.randChoice(devant ? [2, 3, 4, 5, 6, 7, 8] : [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
let m, k;
do { m = devant ? this.randInt(-12, 12, [0]) : this.randInt(2, 9); k = devant ? this.randInt(2, 9) : this.randInt(-15, 15, [0]); } while (k === x0 || k === Math.abs(m) || (devant && k * x0 + m === k));
const c = devant ? k * x0 + m : m * x0 + k, s = m > 0 ? '+' : '-', u = Math.abs(m);
const essai = devant ? `Multiplie ton nombre par $${p(x0)}$, puis ${m > 0 ? 'ajoute' : 'soustrais'} $${u}$. Obtiens-tu $${c}$ ?` : `Ajoute ton nombre à $${m * x0}$, la valeur de $${m}x$. Obtiens-tu $${c}$ ?`;
const faux = [[x0, 'C\'est la solution donnée. On demande le nombre effacé.']].concat(devant ? [[c - m, `C'est la valeur de $k \\times ${p(x0)}$. Il reste à trouver $k$.`], [(c + m) / x0, essai], [c - m - x0, essai]]
: [[m * x0, `C'est la valeur de $${m}x$. Il reste à trouver ce qu'on lui ajoute pour obtenir $${c}$.`], [c - m, `Le nombre $${m}$ multiplie $x$ : commence par calculer $${m} \\times ${p(x0)}$.`], [c + m * x0, essai]]);
return {
title,
statement: `Dans l'équation $${devant ? `kx ${s} ${u}` : `${m}x + k`} = ${c}$, la lettre $k$ remplace un nombre effacé. On sait que $${x0}$ est solution de cette équation.\n**Quel est le nombre $k$ ?**`,
answer: `${k}`,
hint1: 'Que veut dire « ce nombre est solution de l\'équation » ? Remplace $x$ par ce nombre.',
hint2: devant ? `L'égalité devient $k \\times ${p(x0)} ${s} ${u} = ${c}$. Défais d'abord la dernière opération.` : `L'égalité devient $${m} \\times ${p(x0)} + k = ${c}$. Calcule d'abord le produit.`,
solution: `$${x0}$ est solution : l'égalité est vraie quand on remplace $x$ par $${x0}$.\n` + (devant ? `$$\\begin{aligned} k \\times ${p(x0)} ${s} ${u} &= ${c} \\\\ k \\times ${p(x0)} &= ${c} ${m > 0 ? '-' : '+'} ${u} = ${c - m} \\\\ k &= \\dfrac{${c - m}}{${x0}} = ${k} \\end{aligned}$$`
: `$$\\begin{aligned} ${m} \\times ${p(x0)} + k &= ${c} \\\\ ${m * x0} + k &= ${c} \\\\ k &= ${c} - ${p(m * x0)} = ${k} \\end{aligned}$$`) + `\n**Conclusion** : le nombre effacé est $${k}$.`,
fautes: faux.filter(([a], i) => Number.isInteger(a) && a !== k && faux.findIndex((f) => f[0] === a) === i).map(([a, m]) => ({ a: String(a), m })),
_v: { k: '3N4.checkb', forme }
};
}
let a, b, c, d, x0;
do { a = this.randInt(2, 7); c = this.randInt(1, 6, [a]); x0 = this.randInt(-6, 9, [0]); b = this.randInt(-10, 10, [0]); d = (a - c) * x0 + b; } while (d === 0);
const eq = `${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}`, G1 = (x) => a * x + b, D1 = (x) => c * x + d;
const membres = (x) => `$${a} \\times ${p(x)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${G1(x)}$ et $${this._h3a_m(c, p(x))} ${d > 0 ? '+' : '-'} ${Math.abs(d)} = ${D1(x)}$`;
if (forme === 'lequel') {
const rang = this.randInt(0, 3), L = [x0];
while (L.length <= rang) L.unshift(L[0] - this.randInt(1, 2));
while (L.length < 4) L.push(L[L.length - 1] + this.randInt(1, 2));
if (Math.random() < 0.5) { if (rang && x0 > 0) L[0] = Math.min(L[0], -x0); if (rang < 3 && x0 < 0) L[3] = Math.max(L[3], -x0); }
return {
title,
statement: `Parmi les nombres ${L.map((x) => `$${x}$`).join(' ; ')}, un seul est solution de l'équation $${eq}$.\n**Lequel ?**`,
answer: `${x0}`,
hint1: 'Choisis un des nombres proposés et remplace $x$ par ce nombre dans chacun des deux membres. Puis recommence avec un autre.',
hint2: H2,
solution: `On teste chaque nombre : membre de gauche, puis membre de droite.\n${L.map((x) => `• Pour $x = ${x}$ : ${membres(x)}.`).join('\n')}\n**Conclusion** : les deux membres sont égaux pour $x = ${x0}$ seulement. La solution est $${x0}$.`,
fautes: L.filter((x) => x !== x0).map((x) => ({ a: String(x), m: `Pour $x = ${x}$, le membre de gauche vaut $${G1(x)}$ et celui de droite $${D1(x)}$. Que doit-on obtenir avec une solution ?` })),
_v: { k: '3N4.checkb', forme }
};
}
const test = Math.random() < 0.5 ? x0 : x0 + this.randChoice([1, -1, 2]);
const L = G1(test), R = D1(test);
return {
title,
statement: `Le nombre $${test}$ est-il solution de l'équation $${eq}$ ?\nRépondre par oui ou non.`,
answer: L === R ? 'oui' : 'non',
placeholder: 'oui ou non',
hint1: `Remplace $x$ par $${test}$ dans chacun des deux membres, séparément, puis compare les deux résultats.`,
hint2: H2,
solution: `**Membre de gauche** : $${a} \\times ${p(test)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${L}$.\n**Membre de droite** : $${c === 1 ? '' : `${c} \\times `}${p(test)} ${d >= 0 ? '+' : '-'} ${Math.abs(d)} = ${R}$.\n**Conclusion** : ${L === R ? `les deux membres sont égaux : **oui**, $${test}$ est solution.` : `$${L} \\neq ${R}$ : **non**, $${test}$ n'est pas solution.`}`,
_v: { k: '3N4.check', a, b, c, d, x: test }
};
},
_h3a_N4_model1(t) {
const a = this.randInt(2, 9), b = this.randInt(1, 20), x0 = this.randInt(2, 15);
const s = this.randChoice([1, -1]);
const c = a * x0 + s * b;
return {
title: 'Mettre en équation : nombre mystère',
statement: `Je pense à un nombre. Je le multiplie par ${a}, puis ${s > 0 ? `j'ajoute ${b}` : `je soustrais ${b}`} au résultat. J'obtiens ${c}.\n**Quel est mon nombre ?**`,
answer: `${x0}`,
hint1: `Appelle $x$ le nombre cherché et traduis les phrases par une équation, puis résous-la.`,
hint2: "Rappel : pour résoudre $ax + b = c$, on soustrait $b$ aux deux membres puis on divise les deux membres par $a$ (non nul).",
solution: `**Mise en équation** : $${this.formatPoly([a, s * b])} = ${c}$.\n**Résolution** : $${a}x = ${c} ${s > 0 ? '-' : '+'} ${b} = ${a * x0}$, donc $x = \\dfrac{${a * x0}}{${a}} = ${x0}$.\n**Vérification** : $${a} \\times ${x0} ${s > 0 ? '+' : '-'} ${b} = ${c}$.\n**Conclusion** : le nombre est ${x0}.`,
_v: { k: '3N4.lin', a, b: s * b, c: 0, d: c }
};
},
_h3a_N4_sq1(t) {
const title = 'Nombre de solutions de $x^2 = a$', forme = this.randChoice(['combien', 'combien', 'combien', 'autre', 'laquelle']);
const H2 = "Rappel : si $a > 0$, $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule ($x = 0$) ; si $a < 0$, aucune, car un carré est toujours positif ou nul.";
const CARRES = [4, 9, 16, 25, 36, 49, 64, 81, 100, 7, 13, 121, 3, 20], fd = (x) => this.formatDecimal(x);
if (forme === 'autre') {
const r = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 0.5, 1.5, 2.5, 0.3]) * this.randChoice([1, -1]), k = Math.round(r * r * 100) / 100;
return {
title,
statement: `Le nombre $${fd(r)}$ est une solution de l'équation $x^2 = ${fd(k)}$.\n**Quelle est l'autre solution ?**`,
answer: `${-r}`.replace('.', ','),
hint1: `Cherche un autre nombre qui a le même carré que $${fd(r)}$.`,
hint2: 'Le produit de deux nombres de même signe est positif : pense aux nombres des deux signes.',
solution: `Deux nombres opposés ont le même carré : $${this._h3a_p(r)}^2 = ${fd(k)}$ et $${this._h3a_p(-r)}^2 = ${fd(k)}$.\n**Conclusion** : l'autre solution est $${fd(-r)}$.`,
fautes: [{ a: fd(r).replace('{,}', ','), m: 'C\'est la solution déjà donnée. On en cherche une autre, qui a le même carré.' }, { a: fd(k).replace('{,}', ','), m: 'C\'est le carré des solutions. On cherche un nombre dont le carré vaut cela.' }],
_v: { k: '3N4.sqb', forme }
};
}
if (forme === 'laquelle') {
const n = this.randChoice([0, 0, 1, 2, 2]), m = this.randInt(2, 9), e = this.randInt(2, 9), c = () => this.randChoice(CARRES);
const [c1, c2] = this.shuffle(CARRES), q = this.randInt(2, 6), u = this.randInt(2, 9);
const E = {
0: this.shuffle([[`x^2 = -${c()}`, 'Un carré n\'est jamais négatif, donc cette équation n\'a pas de solution.'], [`x^2 + ${m + e} = ${m}`, `En isolant $x^2$, on obtient $x^2 = -${e}$. Un carré n'est jamais négatif, donc il n'y a pas de solution.`]]),
1: this.shuffle([[this.randChoice(['x^2 = 0', `x^2 + ${m} = ${m}`, `x^2 - ${m} = -${m}`]), 'Cette équation revient à $x^2 = 0$. Seul $0$ a pour carré $0$, donc elle a une seule solution.'], [`${q}x = -${q * u}`, `Ici, $x$ n'est pas au carré. On divise par $${q}$, et on trouve une seule solution.`]]),
2: [[`x^2 = ${c1}`, `Comme $${c1}$ est positif, deux nombres opposés l'ont pour carré. Cette équation a deux solutions.`], [`x^2 - ${m} = ${c2}`, `En isolant $x^2$, on obtient $x^2 = ${c2 + m}$, un nombre positif. Cette équation a deux solutions.`]]
};
const [bon, donnee] = E[n], autres = this.shuffle([0, 1, 2].filter((i) => i !== n).map((i) => E[i])), faux = [autres[0][0], autres[1][0], this.randChoice([autres[0][1], autres[1][1]])];
return this._h3a_mcq({
title,
statement: `**Laquelle de ces équations a le même nombre de solutions que l'équation $${donnee[0]}$ ?**`,
hint1: 'Combien de solutions l\'équation de l\'énoncé a-t-elle ? Compte ensuite celles des équations proposées : isole $x^2$ s\'il le faut, puis regarde le nombre obtenu en face.',
hint2: H2,
solution: `**L'équation de l'énoncé.** ${donnee[1]}\n**Les équations proposées.**\n${[bon, ...faux].map(([x, y]) => `• $${x}$ : ${y[0].toLowerCase()}${y.slice(1)}`).join('\n')}\n**Conclusion** : c'est l'équation $${bon[0]}$.`,
fautes: faux.map(([x, y]) => ({ a: `$${x}$`, m: y })),
_v: { k: '3N4.sqb', forme, n }
}, `$${bon[0]}$`, faux.map(([x]) => `$${x}$`));
}
const kind = this.randChoice(['pos', 'zero', 'neg']);
const k = kind === 'pos' ? this.randChoice(CARRES) : kind === 'zero' ? 0 : -this.randInt(1, 30);
const n = kind === 'pos' ? 2 : kind === 'zero' ? 1 : 0;
const r = Math.sqrt(Math.abs(k)), m = Math.random() < (kind === 'zero' ? 0.1 : 0.5) ? 0 : this.randInt(-12, 12, [0, -k]);
return {
title,
statement: `Combien de solutions l'équation $${m ? `x^2 ${m > 0 ? '+' : '-'} ${Math.abs(m)} = ${k + m}` : Math.random() < 0.7 ? `x^2 = ${k}` : `${k} = x^2`}$ admet-elle ?`,
answer: `${n}`,
hint1: `${m ? 'Isole d\'abord $x^2$, puis regarde' : 'Regarde'} le signe du nombre auquel $x^2$ doit être égal : un carré peut-il être négatif ?`,
hint2: H2,
solution: (m ? `On isole $x^2$ : $x^2 = ${k + m} ${m > 0 ? '-' : '+'} ${Math.abs(m)} = ${k}$.\n` : '') + (kind === 'pos' ? `$${k} > 0$, donc l'équation a deux solutions : $${Number.isInteger(r) ? r : `\\sqrt{${k}}`}$ et $${Number.isInteger(r) ? -r : `-\\sqrt{${k}}`}$.\n**Conclusion** : 2 solutions.`
: kind === 'zero' ? `$x^2 = 0$ seulement pour $x = 0$.\n**Conclusion** : 1 solution.`
: `Un carré est toujours positif ou nul, il ne peut pas être égal à $${k}$.\n**Conclusion** : 0 solution.`),
_v: { k: '3N4.sq1', k2: k }
};
},
_h3a_N4_lin2(t) {
let a, c;
do { a = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); } while (a === c);
const x0 = this.randInt(-9, 9), b = this.randInt(-15, 15, [0]);
const d = (a - c) * x0 + b;
return {
title: 'Équation $ax + b = cx + d$ avec des relatifs',
statement: `Résoudre l'équation : $$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}$$`,
answer: `${x0}`,
hint1: `Regroupe les termes en $x$ dans un membre (en soustrayant $${this.formatCoef(c)}x$ aux deux membres) et les nombres dans l'autre.`,
hint2: "Rappel : on obtient une équation équivalente en ajoutant ou soustrayant un même terme aux deux membres, ou en divisant les deux membres par un même nombre non nul.",
solution: `**Étape 1** : $${this.formatPoly([a, 0])} - ${c < 0 ? `(${this.formatPoly([c, 0])})` : this.formatPoly([c, 0])} = ${d} - ${this._h3a_p(b)}$, soit $${this.formatPoly([a - c, 0])} = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 2** : $x = \\dfrac{${d - b}}{${a - c}} = ${x0}$.`}\n**Conclusion** : la solution est $${x0}$.`,
_v: { k: '3N4.lin', a, b, c, d }
};
},
_h3a_N4_pn2(t) {
const p = this.randInt(-9, 9, [0]), q = this.randInt(-9, 9, [0, p]);
const lo = Math.min(p, q), hi = Math.max(p, q);
return {
title: 'Équation produit nul (niveau 1)',
statement: `Résoudre l'équation $$(${this.formatPoly([1, -p])})(${this.formatPoly([1, -q])}) = 0$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$.**`,
answer: `(${lo};${hi})`,
placeholder: 'Ex : (-3;5)',
hint1: 'Un produit n\'est nul que si l\'un de ses facteurs est nul : écris deux petites équations, une pour chaque parenthèse.',
hint2: "Rappel : $A \\times B = 0 \\iff A = 0$ ou $B = 0$.",
solution: `$${this.formatPoly([1, -p])} = 0$ ou $${this.formatPoly([1, -q])} = 0$, soit $x = ${p}$ ou $x = ${q}$.\n**Conclusion** : les solutions sont $${lo}$ et $${hi}$.`,
_v: { k: '3N4.pn', r: [[p, 1], [q, 1]], ask: 'both' }
};
},
_h3a_N4_model2(t) {
if (Math.random() < 0.5) {
const w = this.randInt(3, 25), a = this.randInt(2, 12);
const P = 2 * (w + w + a);
return {
title: 'Mettre en équation : périmètre d\'un rectangle',
statement: `La longueur d'un rectangle dépasse sa largeur de ${a} cm. Son périmètre est de ${P} cm.\n**Quelle est la largeur du rectangle (en cm) ?**`,
answer: `${w}`,
hint1: 'Appelle $x$ la largeur, exprime la longueur en fonction de $x$, puis écris le périmètre en fonction de $x$.',
hint2: "Rappel : périmètre d'un rectangle $= 2 \\times (\\text{longueur} + \\text{largeur})$.",
solution: `Largeur $x$, longueur $x + ${a}$.\n$$2(x + x + ${a}) = ${P} \\iff 4x + ${2 * a} = ${P} \\iff 4x = ${P - 2 * a} \\iff x = ${w}$$\n**Vérification** : $2 \\times (${w} + ${w + a}) = ${P}$.\n**Conclusion** : la largeur mesure ${w} cm.`,
_v: { k: '3N4.lin', a: 4, b: 2 * a, c: 0, d: P }
};
}
const y = this.randInt(5, 15), a = this.randInt(22, 38);
const S = 2 * y + a;
return {
title: 'Mettre en équation : âges',
statement: `Un père a ${a} ans de plus que sa fille. La somme de leurs âges est ${S} ans.\n**Quel est l'âge de la fille ?**`,
answer: `${y}`,
hint1: "Appelle $x$ l'âge de la fille, exprime celui du père en fonction de $x$, puis traduis la somme par une équation.",
hint2: "Rappel : pour résoudre $ax + b = c$, on soustrait $b$ aux deux membres puis on divise par $a$.",
solution: `Fille : $x$ ans ; père : $x + ${a}$ ans.\n$$x + x + ${a} = ${S} \\iff 2x = ${S - a} \\iff x = ${y}$$\n**Conclusion** : la fille a ${y} ans.`,
_v: { k: '3N4.lin', a: 2, b: a, c: 0, d: S }
};
},
_h3a_N4_frac3(t) {
let a, c, m, n;
do { m = this.randInt(2, 6); n = this.randInt(2, 6, [m]); a = this.randInt(1, 5); c = this.randInt(1, 5); } while (a * n === c * m);
const x0 = this.randInt(-8, 10), v = this.randInt(-5, 6);
const b = m * v - a * x0, d = n * v - c * x0;
const A = a * n - c * m, B = m * d - n * b;
return {
title: 'Équation avec des quotients',
statement: `Résoudre l'équation : $$\\dfrac{${this.formatPoly([a, b])}}{${m}} = \\dfrac{${this.formatPoly([c, d])}}{${n}}$$`,
answer: `${x0}`,
hint1: `Multiplie les deux membres par un multiple commun de ${m} et ${n} (par exemple leur produit) pour supprimer les dénominateurs.`,
hint2: "Rappel : si $\\dfrac{A}{m} = \\dfrac{B}{n}$ (avec $m, n \\neq 0$), alors $nA = mB$ (égalité des produits en croix).",
solution: `**Étape 1 — Produits en croix** : $${n}(${this.formatPoly([a, b])}) = ${m}(${this.formatPoly([c, d])})$.\n**Étape 2 — Développer** : $${this.formatPoly([a * n, b * n])} = ${this.formatPoly([c * m, d * m])}$.\n**Étape 3 — Regrouper** : $${this.formatPoly([A, 0])} = ${B}$${A === 1 ? '' : `, donc $x = \\dfrac{${B}}{${A}} = ${x0}$`}.\n**Conclusion** : la solution est $${x0}$.`,
_v: { k: '3N4.frac', a, b, m, c, d, n }
};
},
_h3a_N4_pn3(t) {
let a, b, c, d;
do {
a = this.randInt(2, 7); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]);
} while (b * c === a * d);
const r1 = [-b, a], r2 = [-d, c];
const [lo, hi] = r1[0] / r1[1] < r2[0] / r2[1] ? [r1, r2] : [r2, r1];
return {
title: 'Équation produit nul (coefficients quelconques)',
statement: `Résoudre l'équation $$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = 0$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
answer: `(${this.fracAnswer(lo[0], lo[1])};${this.fracAnswer(hi[0], hi[1])})`,
placeholder: 'Ex : (-7/6;2)',
hint1: 'Applique la propriété du produit nul : écris une équation du premier degré pour chaque facteur, résous-les, puis range les deux solutions dans l\'ordre croissant.',
hint2: "Rappel : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ ; l'équation $ax + b = 0$ (avec $a \\neq 0$) a pour solution $x = -\\dfrac{b}{a}$.",
solution: `$${this.formatPoly([a, b])} = 0 \\iff x = ${this._h3a_fr(-b, a)}$ ; $${this.formatPoly([c, d])} = 0 \\iff x = ${this._h3a_fr(-d, c)}$.\n**Conclusion** : les solutions, rangées dans l'ordre croissant, sont $${this._h3a_fr(lo[0], lo[1])}$ et $${this._h3a_fr(hi[0], hi[1])}$.`,
_v: { k: '3N4.pn', r: [r1, r2], ask: 'both' }
};
},
_h3a_N4_model3(t) {
const pA = this.randChoice([3, 4, 5, 6, 8]), pB = pA + this.randChoice([2, 3, 4, 5]), n0 = this.randInt(6, 25);
const ab = (pB - pA) * n0;
const ctx = this.randChoice([['une piscine', 'entrées', "d'entrées"], ['un cinéma', 'séances', 'de séances'], ['une salle d\'escalade', 'séances', 'de séances']]);
return {
title: 'Problème : comparer deux tarifs',
statement: `Pour ${ctx[0]}, deux tarifs sont proposés :\n- **Tarif A** : abonnement annuel de ${ab} €, puis ${pA} € par ${ctx[1].slice(0, -1)} ;\n- **Tarif B** : ${pB} € par ${ctx[1].slice(0, -1)}, sans abonnement.\n**Pour combien ${ctx[2]} les deux tarifs coûtent-ils exactement le même prix ?**`,
answer: `${n0}`,
hint1: `Appelle $x$ le nombre ${ctx[2]}, exprime le prix payé avec chaque tarif en fonction de $x$, puis écris que les deux prix sont égaux.`,
hint2: "Rappel : pour résoudre $ax + b = cx$, on regroupe les termes en $x$ dans un même membre : $(a - c)x = -b$.",
solution: `Tarif A : $${pA}x + ${ab}$ ; tarif B : $${pB}x$.\n$$${pA}x + ${ab} = ${pB}x \\iff ${ab} = ${pB - pA}x \\iff x = \\dfrac{${ab}}{${pB - pA}} = ${n0}$$\n**Conclusion** : les deux tarifs sont égaux pour ${n0} ${ctx[1]}.`,
_v: { k: '3N4.lin', a: pA, b: ab, c: pB, d: 0 }
};
},
_h3a_N4_sq4(t) {
const a = this.randInt(1, 4), b = this.randInt(-9, 9, [0]), c = this.randInt(1, 9);
const r1 = [c - b, a], r2 = [-c - b, a];
return {
title: 'Défi : équation $(ax + b)^2 = k$',
statement: `Résoudre l'équation $$(${this.formatPoly([a, b])})^2 = ${c * c}$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
answer: `(${this.fracAnswer(r2[0], r2[1])};${this.fracAnswer(r1[0], r1[1])})`,
placeholder: 'Ex : (-3/2;5/2)',
hint1: `Pose $X = ${this.formatPoly([a, b])}$ : l'équation devient $X^2 = ${c * c}$. Trouve les deux valeurs possibles de $X$, puis celles de $x$.`,
hint2: "Rappel : si $k > 0$, $X^2 = k \\iff X = \\sqrt{k}$ ou $X = -\\sqrt{k}$.",
solution: `$$${this.formatPoly([a, b])} = ${c} \\quad \\text{ou} \\quad ${this.formatPoly([a, b])} = -${c}$$\nDonc $x = ${this._h3a_fr(r1[0], r1[1])}$ ou $x = ${this._h3a_fr(r2[0], r2[1])}$.\n**Conclusion** : les solutions, rangées dans l'ordre croissant, sont $${this._h3a_fr(r2[0], r2[1])}$ et $${this._h3a_fr(r1[0], r1[1])}$.`,
_v: { k: '3N4.pn', r: [r1, r2], ask: 'both' }
};
},
_h3a_N4_dev4(t) {
let a, b, c;
do { a = this.randInt(-9, 9, [0]); b = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); } while (2 * a - b - c === 0 || (b * c - a * a) === 0);
const N = b * c - a * a, D = 2 * a - b - c;
return {
title: 'Défi : équation qui se ramène au premier degré',
statement: `Résoudre l'équation $$(${this.formatPoly([1, a])})^2 = (${this.formatPoly([1, b])})(${this.formatPoly([1, c])})$$ (solution sous forme d'entier ou de fraction irréductible)`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : -7/3',
hint1: 'Développe les deux membres : les termes en $x^2$ se simplifient et il reste une équation du premier degré.',
hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, que l'on développe par double distributivité, comme $(x + b)(x + c) = x^2 + cx + bx + bc$.",
solution: `**Étape 1** : $${this.formatPoly([1, 2 * a, a * a])} = ${this.formatPoly([1, b + c, b * c])}$.\n**Étape 2** : on soustrait $x^2$ : $${this.formatPoly([2 * a, a * a])} = ${this.formatPoly([b + c, b * c])}$, puis $${this.formatPoly([D, 0])} = ${N}$.${D === 1 ? '' : `\n**Étape 3** : $x = \\dfrac{${N}}{${D}} = ${this._h3a_fr(N, D)}$.`}\n**Conclusion** : $x = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3N4.dev', a, b, c }
};
},
_h3a_N4_geo4(t) {
let x0, b, p, q;
do { x0 = this.randInt(1, 12); b = this.randInt(2, 9); p = Math.random() < 0.4 ? 0 : this.randInt(1, 6); q = (x0 + b) ** 2 / (x0 + p) - x0; } while (p >= b || !Number.isInteger(q) || q > 30);
const [R, C, u] = this.randChoice([['Un rectangle', 'Un carré', 'cm', 99], ['Un potager rectangulaire', 'Un potager carré', 'm', 25], ['Une affiche rectangulaire', 'Une affiche carrée', 'dm', 14], ['Une terrasse rectangulaire', 'Une terrasse carrée', 'm', 18]].filter((o) => o[3] > 90 || x0 + q <= o[3] && x0 + p >= 3));
const P = p ? `(x + ${p})` : 'x', s = p + q, k = s - 2 * b, r = b * b - p * q, gauche = p ? `x^2 + ${s}x + ${p * q}` : `x^2 + ${q}x`, F = (n, d) => this.fracAnswer(n, d);
return {
title: 'Défi : deux figures de même aire',
statement: `${R} a pour dimensions $${P}$ ${u} et $(x + ${q})$ ${u}. ${C} a pour côté $(x + ${b})$ ${u}, avec $x > 0$.\n**Pour quelle valeur de $x$ (en ${u}) ces deux figures ont-elles la même aire ?**`,
answer: `${x0}`,
hint1: 'Écris l\'aire de chaque figure en fonction de $x$, pose l\'égalité, développe : les $x^2$ se simplifient.',
hint2: "Rappel : aire d'un rectangle $= L \\times \\ell$ ; aire d'un carré $= c^2$ ; $(x + b)^2 = (x + b)(x + b)$, à développer par double distributivité.",
solution: `Les aires sont égales quand $${p ? P : 'x'}(x + ${q}) = (x + ${b})^2$.\n**On développe** : $${gauche} = x^2 + ${2 * b}x + ${b * b}$.\n**On enlève $x^2$ aux deux membres** : $${s}x${p ? ` + ${p * q}` : ''} = ${2 * b}x + ${b * b}$, donc $${k === 1 ? '' : k}x = ${r}$${k === 1 ? '' : ` et $x = ${x0}$`}.\n**Vérification** : $${x0 + p} \\times ${x0 + q} = ${(x0 + p) * (x0 + q)}$ et $${x0 + b}^2 = ${(x0 + b) * (x0 + b)}$.\n**Conclusion** : $x = ${x0}$ ${u}.`,
fautes: this._h3b_fautes(`${x0}`, [[F(r, s), `As-tu développé $(x + ${b})^2$ en entier ? Écris $(x + ${b})(x + ${b})$, puis utilise la double distributivité.`], [`${x0 + b}`, 'C\'est le côté du carré. On demande la valeur de $x$.'], [`${x0 + p}`, 'C\'est une dimension du rectangle. On demande la valeur de $x$.'], [`${x0 + q}`, 'C\'est une dimension du rectangle. On demande la valeur de $x$.'], [`${r}`, `Il reste une étape : combien de fois $x$ y a-t-il encore dans ton équation ?`], ...(p ? [[F(b * b, k), 'As-tu oublié un produit en développant l\'aire du rectangle ? La double distributivité en donne quatre.']] : [])]),
_v: { k: '3N4.geo', p, q, b }
};
},
_h3a_origN2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['distrib_pos', 'distrib_neg', 'reduc_sum', 'reduc_diff', 'eval_num']);
if (subType === 'distrib_pos') {
const k = this.randInt(2, 9);
const a = this.randInt(2, 9);
const b = this.randInt(1, 15);
const sign = this.randChoice(['+', '-']);
const bVal = sign === '+' ? b : -b;
const resA = k * a;
const resConst = k * bVal;
const wrongCoeffA = (k + a === resA) ? (k + a + 1) : (k + a);
const correctText = `$${this.formatPoly([resA, resConst])}$`;
return {
chapterId: 'N2',
tier: 1,
title: "Simple distributivité",
statement: `Développer et réduire :\n$$A = ${k}(${a}x ${sign} ${b})$$`,
type: 'mcq',
options: [
correctText,
`$${resA}x ${sign} ${b}$`,
`$${wrongCoeffA}x ${sign} ${b}$`,
`$${resA}x^2 ${this.formatSigned(resConst)}$`
],
correctIndex: 0,
explanations: [
`Exact ! $${k} \\times ${a}x = ${resA}x$ et $${k} \\times (${bVal}) = ${resConst}$.`,
`Attention, tu as oublié de distribuer le ${k} sur le second terme.`,
`Le facteur $${k}$ multiplie $${a}x$ : pour le coefficient de $x$, calcule le produit de $${k}$ par $${a}$.`,
`Un nombre multiplié par un terme en $x$ donne un terme en $x$, pas en $x^2$.`
],
hint1: `Distribue le facteur $${k}$ sur chacun des deux termes dans la parenthèse.`,
solution: `$$A = ${k} \\times ${a}x + ${k} \\times (${bVal}) = ${this.formatPoly([resA, resConst])}$$`
};
} else if (subType === 'distrib_neg') {
const k = this.randInt(2, 9);
const a = this.randInt(2, 9);
const b = this.randInt(1, 15);
const sign = this.randChoice(['+', '-']);
const bVal = sign === '+' ? b : -b;
const resA = -k * a;
const resConst = -k * bVal;
const correctText = `$${this.formatPoly([resA, resConst])}$`;
return {
chapterId: 'N2',
tier: 1,
title: "Distributivité avec facteur négatif",
statement: `Développer et réduire :\n$$B = -${k}(${a}x ${sign} ${b})$$`,
type: 'mcq',
options: [
correctText,
`$${resA}x ${sign} ${b}$`,
`$${this.formatPoly([k * a, -resConst])}$`,
`$${resA}x^2 ${this.formatSigned(resConst)}$`
],
correctIndex: 0,
explanations: [
`Bravo ! $(-${k}) \\times ${a}x = ${resA}x$ et $(-${k}) \\times (${bVal}) = ${resConst}$.`,
`N'oublie pas de multiplier le second terme par $-${k}$.`,
`Les deux signes sont inversés. Le facteur $-${k}$ est négatif : applique la règle des signes à chacun des deux produits.`,
`Un nombre multiplié par un terme en $x$ donne un terme en $x$, pas en $x^2$.`
],
hint1: `Distribue le nombre négatif $-${k}$ sur chaque terme en faisant attention aux signes.`,
solution: `$$B = (-${k}) \\times ${a}x + (-${k}) \\times (${bVal}) = ${this.formatPoly([resA, resConst])}$$`
};
} else if (subType === 'reduc_sum') {
const a = this.randInt(2, 9);
const b = this.randInt(1, 15);
const c = this.randInt(1, 9);
const d = this.randInt(1, 15);
const resA = a + c;
const resConst = b + d;
const correctText = `$${resA}x + ${resConst}$`;
return {
chapterId: 'N2',
tier: 1,
title: "Réduction d'une somme de parenthèses",
statement: `Supprimer les parenthèses et réduire :\n$$C = (${a}x + ${b}) + (${c}x + ${d})$$`,
type: 'mcq',
options: [
correctText,
`$${a * c}x^2 + ${b * d}$`,
`$${resA}x + ${b}$`,
`$${a + c + b + d}x$`
],
correctIndex: 0,
explanations: [
`Parfait ! Regroupe les $x$ ($${a}x + ${c}x = ${resA}x$) et les nombres ($${b} + ${d} = ${resConst}$).`,
`C'est une addition, pas une multiplication !`,
`N'oublie pas d'additionner aussi les constantes.`,
`On ne mélange pas les termes en $x$ et les nombres constants.`
],
hint1: "Comme il y a un signe « + » devant la parenthèse, on supprime simplement les parenthèses.",
solution: `$$C = ${a}x + ${b} + ${c}x + ${d} = (${a} + ${c})x + (${b} + ${d}) = ${resA}x + ${resConst}$$`
};
} else if (subType === 'reduc_diff') {
const a = this.randInt(4, 12);
const b = this.randInt(3, 15);
const c = this.randInt(1, a - 1);
const d = this.randInt(1, 15);
const resA = a - c;
const resConst = b - d;
const correctText = `$${this.formatPoly([resA, resConst])}$`;
return {
chapterId: 'N2',
tier: 1,
title: "Suppression de parenthèses précédées d'un signe « - »",
statement: `Supprimer les parenthèses et réduire :\n$$D = (${a}x + ${b}) - (${c}x + ${d})$$`,
type: 'mcq',
options: [
correctText,
`$${resA}x + ${b + d}$`,
`$${this.formatPoly([a + c, resConst])}$`,
`$${resA}x - ${d}$`
],
correctIndex: 0,
explanations: [
`Exact ! Le signe moins change les signes de TOUTE la parenthèse : $-(${c}x + ${d}) = -${c}x - ${d}$.`,
`Attention, le signe moins change aussi le signe de $+${d}$ en $-${d}$.`,
`On soustrait $${c}x$ à $${a}x$, on ne l'ajoute pas.`,
`N'oublie pas le terme $${b}$.`
],
hint1: "Le signe moins devant une parenthèse inverse tous les signes à l'intérieur de celle-ci.",
solution: `$$D = ${a}x + ${b} - ${c}x - ${d} = (${a} - ${c})x + (${b} - ${d}) = ${this.formatPoly([resA, resConst])}$$`
};
} else {
const a = this.randInt(2, 9);
const b = this.randInt(1, 15);
const sign = this.randChoice(['+', '-']);
const bVal = sign === '+' ? b : -b;
const xVal = this.randChoice([0, 1, 2, 3, -1, -2, -3]);
const ans = a * xVal + bVal;
return {
chapterId: 'N2',
tier: 1,
title: "Valeur numérique d'une expression littérale",
statement: `On donne l'expression $E = ${a}x ${sign} ${b}$.\n**Calculer la valeur de $E$ pour $x = ${xVal}$ :**`,
type: 'exact',
answer: String(ans),
hint1: `Remplace $x$ par $${xVal}$ dans l'expression : $${a} \\times (${xVal}) ${sign} ${b}$.`,
solution: `$$E = ${a} \\times (${xVal}) ${sign} ${b} = ${a * xVal} ${bVal >= 0 ? '+ ' + bVal : '- ' + Math.abs(bVal)} = ${ans}$$`
};
}
} else if (t === 2) {
const type = this.randChoice(['id1', 'id2', 'id3', 'id1_coeff', 'id3_coeff']);
const b = this.randInt(2, 20);
const b2 = b * b;
const twoB = 2 * b;
if (type === 'id1_coeff') {
const a = this.randInt(2, 6);
const cConst = this.randInt(1, 9);
const a2 = a * a;
const c2 = cConst * cConst;
const doubleProd = 2 * a * cConst;
const correctText = `$${a2}x^2 + ${doubleProd}x + ${c2}$`;
return {
chapterId: 'N2',
tier: 2,
title: "Développer un carré $(ax + b)^2$",
statement: `Développer en écrivant le carré comme un produit :\n$$B = (${a}x + ${cConst})^2$$`,
type: 'mcq',
options: [
correctText,
`$${a2}x^2 + ${c2}$`,
`$${a}x^2 + ${doubleProd}x + ${c2}$`,
`$${a2}x^2 + ${a * cConst}x + ${c2}$`
],
correctIndex: 0,
hint1: "Écris le carré comme un produit : $(ax + b)^2 = (ax + b)(ax + b)$, puis applique la double distributivité. Attention : $ax \\times ax = a^2x^2$.",
solution: `$$B = (${a}x + ${cConst})(${a}x + ${cConst}) = ${a2}x^2 + ${a * cConst}x + ${a * cConst}x + ${c2} = ${a2}x^2 + ${doubleProd}x + ${c2}$$`
};
} else if (type === 'id3_coeff') {
const a = this.randInt(2, 7);
const cConst = this.randInt(2, 9);
const a2 = a * a;
const c2 = cConst * cConst;
const correctText = `$${a2}x^2 - ${c2}$`;
return {
chapterId: 'N2',
tier: 2,
title: "Produit d'une somme par une différence $(ax - b)(ax + b)$",
statement: `Développer directement :\n$$D = (${a}x - ${cConst})(${a}x + ${cConst})$$`,
type: 'mcq',
options: [
correctText,
`$${a2}x^2 + ${c2}$`,
`$${a}x^2 - ${c2}$`,
`$${a2}x - ${c2}$`
],
correctIndex: 0,
hint1: "Reconnais la forme $(u-v)(u+v) = u^2 - v^2$ avec $u = ax$ et $v = b$.",
solution: `$$D = (${a}x)^2 - ${cConst}^2 = ${a2}x^2 - ${c2}$$`
};
} else if (type === 'id1') {
return {
chapterId: 'N2',
tier: 2,
title: "Développer un carré $(x + a)^2$",
statement: `Développer en écrivant le carré comme un produit :\n$$B = (x + ${b})^2$$`,
type: 'mcq',
options: [
`$x^2 + ${twoB}x + ${b2}$`,
`$x^2 + ${b2}$`,
`$x^2 + ${b}x + ${b2}$`,
`$2x + ${twoB}$`
],
correctIndex: 0,
explanations: [
`Parfait ! $(x + ${b})(x + ${b}) = x^2 + ${b}x + ${b}x + ${b2} = x^2 + ${twoB}x + ${b2}$.`,
`Erreur classique : il manque les deux produits croisés, soit $${twoB}x$ !`,
`Il y a deux produits croisés : $${b}x + ${b}x = ${twoB}x$, pas $${b}x$.`,
`Attention, c'est un carré, pas une multiplication par 2.`
],
hint1: "Écris le carré comme un produit : $(x + a)^2 = (x + a)(x + a)$, puis applique la double distributivité.",
solution: `$$B = (x + ${b})(x + ${b}) = x^2 + ${b}x + ${b}x + ${b2} = x^2 + ${twoB}x + ${b2}$$`
};
} else if (type === 'id2') {
return {
chapterId: 'N2',
tier: 2,
title: "Développer un carré $(x - a)^2$",
statement: `Développer en écrivant le carré comme un produit :\n$$C = (x - ${b})^2$$`,
type: 'mcq',
options: [
`$x^2 - ${twoB}x + ${b2}$`,
`$x^2 - ${b2}$`,
`$x^2 - ${twoB}x - ${b2}$`,
`$x^2 + ${twoB}x + ${b2}$`
],
correctIndex: 0,
explanations: [
`Exact ! $(x - ${b})(x - ${b}) = x^2 - ${b}x - ${b}x + ${b2} = x^2 - ${twoB}x + ${b2}$.`,
`Il manque les deux produits croisés, soit $-${twoB}x$.`,
`Attention au dernier terme : $(-${b}) \\times (-${b}) = +${b2}$.`,
`Les deux produits croisés sont négatifs : $-${b}x - ${b}x = -${twoB}x$.`
],
hint1: "Écris le carré comme un produit : $(x - a)^2 = (x - a)(x - a)$, puis applique la double distributivité.",
solution: `$$C = (x - ${b})(x - ${b}) = x^2 - ${b}x - ${b}x + ${b2} = x^2 - ${twoB}x + ${b2}$$`
};
} else {
return {
chapterId: 'N2',
tier: 2,
title: "Produit d'une somme par une différence $(x - a)(x + a)$",
statement: `Développer directement :\n$$D = ${this.randInt(0, 1) ? `(x - ${b})(x + ${b})` : `(x + ${b})(x - ${b})`}$$`,
type: 'mcq',
options: [
`$x^2 - ${b2}$`,
`$x^2 + ${b2}$`,
`$x^2 - ${twoB}x - ${b2}$`,
`$2x - ${b2}$`
],
correctIndex: 0,
explanations: [
`Bravo ! $(a-b)(a+b) = a^2 - b^2$ : les termes en $x$ s'annulent.`,
`Attention, la formule donne $a^2 - b^2$ avec un signe moins.`,
`Les termes en $x$ s'annulent.`,
`$x \\times x = x^2$, pas $2x$.`
],
hint1: "Reconnais la forme $(a-b)(a+b)$, qui se développe en $a^2 - b^2$.",
solution: `$$D = x^2 - ${b}^2 = x^2 - ${b2}$$`
};
}
} else if (t === 3) {
const a = this.randInt(2, 7);
const b = this.randInt(1, 9);
const c = this.randInt(2, 7);
let d = this.randInt(1, 9);
while (b * c === a * d) {
d = this.randInt(1, 9);
}
const coeffX2 = a * c;
const coeffX = b * c - a * d;
const coeffConst = -(b * d);
const correctStr = `$${this.formatPoly(coeffX2, coeffX, coeffConst)}$`;
const wrongCoeffX2 = (a + c === coeffX2) ? (coeffX2 + 2) : (a + c);
return {
chapterId: 'N2',
tier: 3,
title: "Double distributivité $(ax + b)(cx - d)$",
statement: `Développer et réduire l'expression :\n$$E = (${a}x + ${b})(${c}x - ${d})$$`,
type: 'mcq',
options: [
correctStr,
`$${coeffX2}x^2 ${coeffConst > 0 ? '+' : '-'} ${Math.abs(coeffConst)}$`,
`$${coeffX2}x^2 + ${(b * c + a * d)}x ${coeffConst > 0 ? '+' : '-'} ${Math.abs(coeffConst)}$`,
`$${wrongCoeffX2}x^2 + ${coeffX}x - ${b * d}$`
],
correctIndex: 0,
explanations: [
`Parfait ! $(ax+b)(cx-d) = acx^2 - adx + bcx - bd = ${coeffX2}x^2 ${this.formatSignedTerm(coeffX, 'x')} ${this.formatSigned(coeffConst)}$.`,
`Attention, tu as oublié les termes croisés en $x$ !`,
`Attention au signe de $(-${d})$ dans les termes croisés.`,
`On multiplie les coefficients ($${a} \\times ${c} = ${coeffX2}$).`
],
hint1: "Développe chaque terme : $(ax)(cx) + (ax)(-d) + (b)(cx) + (b)(-d)$.",
solution: `$$E = (${a}x \\times ${c}x) + (${a}x \\times (-${d})) + (${b} \\times ${c}x) + (${b} \\times (-${d})) = ${coeffX2}x^2 - ${a * d}x + ${b * c}x - ${b * d} = ${this.formatPoly(coeffX2, coeffX, coeffConst)}$$`
};
} else {
let a, b, c, d;
do {
a = this.randInt(2, 6);
b = this.randInt(1, 8);
c = this.randInt(1, a - 1);
d = this.randInt(1, 8);
} while (a * b === c * d || b === d);
const coeffX2 = a * a - c * c;
const coeffX = 2 * (a * b - c * d);
const coeffConst = b * b - d * d;
const correctStr = `$${this.formatPoly(coeffX2, coeffX, coeffConst)}$`;
return {
chapterId: 'N2',
tier: 4,
title: "Défi Seconde : Différence de deux carrés $(ax+b)^2 - (cx+d)^2$",
statement: `Développer et réduire l'expression suivante :\n$$F = (${a}x + ${b})^2 - (${c}x + ${d})^2$$`,
type: 'mcq',
options: [
correctStr,
`$${this.formatPoly([coeffX2, 0, coeffConst])}$`,
`$${this.formatPoly([a * a + c * c, 2 * (a * b + c * d), b * b + d * d])}$`,
`$${this.formatPoly([coeffX2, 2 * a * b, b * b - d * d])}$`
],
correctIndex: 0,
explanations: [
`Brillant ! Développe séparément : $(${a}x+${b})^2 = ${a*a}x^2 + ${2*a*b}x + ${b*b}$ et $(${c}x+${d})^2 = ${c*c}x^2 + ${2*c*d}x + ${d*d}$, puis soustrais en distribuant le signe « - ».`,
`Attention aux termes en $x$ qui ne s'annulent pas !`,
`Attention, le signe « - » s'applique à TOUS les termes de la seconde parenthèse.`,
`N'oublie pas de soustraire aussi le terme en $x$ du second carré.`
],
hint1: "Écris chaque carré comme un produit et développe-le, puis soustrais en faisant très attention aux parenthèses après le signe moins.",
solution: `$$(${a}x+${b})(${a}x+${b}) = ${a*a}x^2 + ${a*b}x + ${a*b}x + ${b*b} = ${a*a}x^2 + ${2*a*b}x + ${b*b}$$\n$$(${c}x+${d})(${c}x+${d}) = ${this.formatCoef(c*c)}x^2 + ${this.formatCoef(c*d)}x + ${this.formatCoef(c*d)}x + ${d*d} = ${this.formatCoef(c*c)}x^2 + ${2*c*d}x + ${d*d}$$\n$$F = (${a*a}x^2 + ${2*a*b}x + ${b*b}) - (${c*c}x^2 + ${2*c*d}x + ${d*d}) = ${this.formatPoly(coeffX2, coeffX, coeffConst)}$$`
};
}
},
_h3a_origN2bis(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['facteur_k', 'facteur_x', 'facteur_kx', 'piege_un']);
if (subType === 'facteur_k') {
const k = this.randInt(2, 12);
const a = this.randInt(2, 9);
let b = this.randInt(1, 15);
while (this.gcd(a, b) > 1) { b = this.randInt(1, 15); }
const sign = this.randChoice(['+', '-']);
const term1 = k * a;
const term2 = k * b;
const correctStr = `$${k}(${a}x ${sign} ${b})$`;
const oppSign = sign === '+' ? '-' : '+';
return {
chapterId: 'N2bis',
tier: 1,
title: "Facteur commun numérique évident",
statement: `Factoriser complètement l'expression :\n$$A = ${term1}x ${sign} ${term2}$$`,
type: 'mcq',
options: [
correctStr,
`$${k}(${a}x ${oppSign} ${b})$`,
`$${k}x(${a} ${sign} ${b})$`,
`$${k}(${term1}x ${sign} ${term2})$`
],
correctIndex: 0,
explanations: [
`Exact ! $${k}$ est le plus grand diviseur commun : $${term1}x = ${k} \\times ${a}x$ et $${term2} = ${k} \\times ${b}$.`,
`Attention au signe dans la parenthèse : l'expression de départ a un signe « ${sign} ».`,
`Le second terme ($${term2}$) ne contient pas de $x$, on ne peut pas factoriser par $x$.`,
`Attention, il faut diviser chaque terme par le facteur commun $${k}$.`
],
hint1: `Trouve le plus grand nombre qui divise à la fois le coefficient de $${term1}x$ et le nombre $${term2}$.`,
hint2: `$${term1} = ${k} \\times ${a}$ et $${term2} = ${k} \\times ${b}$. Mets $${k}$ en facteur.`,
solution: `$$A = ${k} \\times ${a}x ${sign} ${k} \\times ${b} = ${k}(${a}x ${sign} ${b})$$`
};
} else if (subType === 'facteur_x') {
const a = this.randInt(2, 12);
let b = this.randInt(1, 18);
while (this.gcd(a, b) > 1) { b = this.randInt(1, 18); }
const sign = this.randChoice(['+', '-']);
const oppSign = sign === '+' ? '-' : '+';
const correctStr = `$x(${a}x ${sign} ${b})$`;
return {
chapterId: 'N2bis',
tier: 1,
title: "Facteur commun la lettre x",
statement: `Factoriser complètement l'expression :\n$$B = ${a}x^2 ${sign} ${b}x$$`,
type: 'mcq',
options: [
correctStr,
`$x(${a}x ${oppSign} ${b})$`,
`$x^2(${a} ${sign} ${b})$`,
`$${a}x(x ${sign} ${b})$`
],
correctIndex: 0,
explanations: [
`Parfait ! La lettre $x$ est commune aux deux termes : $${a}x^2 = x \\times ${a}x$ et $${b}x = x \\times ${b}$.`,
`Attention au signe, il doit être respecté.`,
`Le second terme n'a pas de $x^2$, on ne peut factoriser que par $x$.`,
`$${a}$ ne divise pas forcément $${b}$.`
],
hint1: "Chaque terme contient au moins la lettre $x$. Mets $x$ devant une parenthèse.",
hint2: `$${a}x^2 = x \\times ${a}x$ et $${b}x = x \\times ${b}$.`,
solution: `$$B = x \\times ${a}x ${sign} x \\times ${b} = x(${a}x ${sign} ${b})$$`
};
} else if (subType === 'facteur_kx') {
const k = this.randInt(2, 9);
const a = this.randInt(2, 7);
let b = this.randInt(1, 12);
while (this.gcd(a, b) > 1) { b = this.randInt(1, 12); }
const sign = this.randChoice(['+', '-']);
const term1 = k * a;
const term2 = k * b;
const correctStr = `$${k}x(${a}x ${sign} ${b})$`;
return {
chapterId: 'N2bis',
tier: 1,
title: "Facteur commun monôme kx",
statement: `Factoriser complètement l'expression :\n$$C = ${term1}x^2 ${sign} ${term2}x$$`,
type: 'mcq',
options: [
correctStr,
`$${k}(${a}x^2 ${sign} ${b}x)$`,
`$x(${term1}x ${sign} ${term2})$`,
`$${k}x^2(${a} ${sign} ${b})$`
],
correctIndex: 0,
explanations: [
`Brillant ! $${k}x$ est le facteur commun maximal : $${term1}x^2 = ${k}x \\times ${a}x$ et $${term2}x = ${k}x \\times ${b}$.`,
`On peut encore factoriser par $x$ ! La factorisation n'est pas maximale.`,
`On peut encore factoriser par $${k}$ ! Il faut extraire le plus grand facteur commun.`,
`Le second terme n'est pas en $x^2$, on ne peut pas sortir $x^2$.`
],
hint1: `Cherche à la fois le plus grand diviseur commun des coefficients de $${term1}x^2$ et de $${term2}x$, et la lettre $x$ commune aux deux termes.`,
hint2: `Le facteur commun maximal est $${k}x$.`,
solution: `$$C = ${k}x \\times ${a}x ${sign} ${k}x \\times ${b} = ${k}x(${a}x ${sign} ${b})$$`
};
} else {
const a = this.randInt(2, 15);
const sign = this.randChoice(['+', '-']);
const oppSign = sign === '+' ? '-' : '+';
const correctStr = `$${a}(x ${sign} 1)$`;
return {
chapterId: 'N2bis',
tier: 1,
title: "Piège fondamental : ne pas oublier le 1",
statement: `Factoriser complètement l'expression :\n$$D = ${a}x ${sign} ${a}$$`,
type: 'mcq',
options: [
correctStr,
`$${a}x$`,
`$${a}(x ${sign} ${a})$`,
`$${a}(x ${oppSign} 1)$`
],
correctIndex: 0,
explanations: [
`Excellent ! $${a} = ${a} \\times 1$. Lorsqu'on factorise par $${a}$, il reste le terme $+1$ ou $-1$.`,
`Erreur classique : si on remplace $${a}$ par rien, on perd un terme ! En redéveloppant $${a}x$, on ne retrouve pas l'expression initiale.`,
`En développant, on obtiendrait $${a}x ${sign} ${a * a}$ : il faut diviser chaque terme par $${a}$, et $${a} \\div ${a} = 1$.`,
`Attention au signe intérieur.`
],
hint1: `Rappelle-toi que $${a} = ${a} \\times 1$. Ne fais pas disparaître le deuxième terme !`,
solution: `$$D = ${a} \\times x ${sign} ${a} \\times 1 = ${a}(x ${sign} 1)$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['carre_x', 'carre_ax', 'carre_inv']);
if (subType === 'carre_x') {
const b = this.randInt(2, 16), x = this.randChoice(['x', 'x', 'x', 'y', 't', 'a']);
const b2 = b * b, envers = Math.random() < 0.3;
const correctStr = `$(${x} - ${b})(${x} + ${b})$`;
return {
chapterId: 'N2bis',
tier: 2,
title: "Identité remarquable : différence de deux carrés $x^2 - b^2$",
statement: `Factoriser complètement l'expression :\n$$E = ${envers ? `-${b2} + ${x}^2` : `${x}^2 - ${b2}`}$$`,
type: 'mcq',
options: [
correctStr,
`$(${x} - ${b})^2$`,
`$(${x} + ${b})^2$`,
`$(${x} - ${b2})(${x} + ${b2})$`
],
correctIndex: 0,
explanations: [
`Parfait ! $${x}^2 - ${b2} = ${x}^2 - ${b}^2 = (${x} - ${b})(${x} + ${b})$.`,
`Attention, $(${x}-${b})^2 = ${x}^2 - ${2*b}${x} + ${b2}$, il y aurait un double produit !`,
`Attention, $(${x}+${b})^2 = ${x}^2 + ${2*b}${x} + ${b2}$.`,
`Il faut prendre la racine carrée de $${b2}$, qui est $${b}$.`
],
hint1: envers ? `Écris d'abord le terme positif : $E = ${x}^2 - ${b2}$. Ce sont deux carrés que l'on soustrait : quel nombre a pour carré $${b2}$ ?` : `Ce sont deux carrés que l'on soustrait. Le premier est le carré de $${x}$ : quel nombre a pour carré $${b2}$ ?`,
solution: `$$E = ${x}^2 - ${b}^2 = (${x} - ${b})(${x} + ${b})$$`
};
} else if (subType === 'carre_ax') {
const a = this.randInt(2, 9);
let b = this.randInt(2, 15);
while (this.gcd(a, b) > 1) { b = this.randInt(2, 15); }
const a2 = a * a;
const b2 = b * b;
const correctStr = `$(${a}x - ${b})(${a}x + ${b})$`;
return {
chapterId: 'N2bis',
tier: 2,
title: "Différence de deux carrés avec coefficient $(ax)^2 - b^2$",
statement: `Factoriser complètement l'expression :\n$$F = ${a2}x^2 - ${b2}$$`,
type: 'mcq',
options: [
correctStr,
`$(${a}x - ${b})^2$`,
`$(${a2}x - ${b})(${a2}x + ${b})$`,
`$(${a}x - ${b2})(${a}x + ${b2})$`
],
correctIndex: 0,
explanations: [
`Exact ! $${a2}x^2 = (${a}x)^2$ et $${b2} = ${b}^2$. D'où $a^2 - b^2 = (${a}x - ${b})(${a}x + ${b})$.`,
`Attention, ce n'est pas un carré parfait (pas de double produit ici).`,
`Attention : la racine carrée de $${a2}x^2$ est $${a}x$, et non $${a2}x$.`,
`N'oublie pas de prendre la racine carrée de $${b2}$ qui vaut $${b}$.`
],
hint1: `Écris chaque terme sous la forme d'un carré : $${a2}x^2 = (${a}x)^2$ et $${b2} = ${b}^2$.`,
solution: `$$F = (${a}x)^2 - ${b}^2 = (${a}x - ${b})(${a}x + ${b})$$`
};
} else {
const a = this.randInt(2, 9);
let b = this.randInt(2, 15);
while (this.gcd(a, b) > 1) { b = this.randInt(2, 15); }
const a2 = a * a;
const b2 = b * b;
const correctStr = `$(${b} - ${a}x)(${b} + ${a}x)$`;
return {
chapterId: 'N2bis',
tier: 2,
title: "Différence de carrés inversée $b^2 - (ax)^2$",
statement: `Factoriser complètement l'expression :\n$$G = ${b2} - ${a2}x^2$$`,
type: 'mcq',
options: [
correctStr,
`$(${a}x - ${b})(${a}x + ${b})$`,
`$(${b} - ${a}x)^2$`,
`$(${b2} - ${a}x)(${b2} + ${a}x)$`
],
correctIndex: 0,
explanations: [
`Bravo ! Le premier terme est $${b2} = ${b}^2$ et le second est $(${a}x)^2$. On respecte l'ordre : $(${b} - ${a}x)(${b} + ${a}x)$.`,
`Attention à l'ordre des termes : $b^2 - a^2 = (b-a)(b+a)$, ce n'est pas $(a-b)(a+b)$.`,
`Attention au double produit qui n'existe pas ici.`,
`La racine de $${b2}$ est $${b}$.`
],
hint1: `Applique $u^2 - v^2 = (u - v)(u + v)$ avec $u = ${b}$ et $v = ${a}x$.`,
solution: `$$G = ${b}^2 - (${a}x)^2 = (${b} - ${a}x)(${b} + ${a}x)$$`
};
}
} else if (t === 3) {
let a, b;
do { a = this.randInt(1, 6); b = this.randInt(1, 9); } while (this.gcd(a, b) !== 1);
const signB = this.randChoice(['+', '-']);
const bVal = signB === '+' ? b : -b;
const commonStr = `${a === 1 ? '' : a}x ${signB} ${b}`;
const bad = (m, p) => p === 0 || this.gcd(Math.abs(m), Math.abs(p)) !== 1;
const op = this.randChoice(['plus', 'moins', 'carre']);
if (op === 'plus') {
const c = this.randInt(1, 6);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const e = this.randInt(1, 6);
const f = this.randInt(1, 9);
const signF = this.randChoice(['+', '-']);
const fVal = signF === '+' ? f : -f;
const sumCoeffX = c + e;
const sumConst = dVal + fVal;
if (bad(sumCoeffX, sumConst) || (c === e && dVal === fVal)) return this._h3a_origN2bis(tier, mastery);
const reducedP2 = `${this.formatPoly([sumCoeffX, sumConst])}`;
const correctStr = `$(${commonStr})(${reducedP2})$`;
return {
chapterId: 'N2bis',
tier: 3,
title: "Facteur commun parenthèse avec addition",
statement: `Factoriser complètement l'expression :\n$$H = (${commonStr})(${c === 1 ? '' : c}x ${signD} ${d}) + (${commonStr})(${e === 1 ? '' : e}x ${signF} ${f})$$`,
type: 'mcq',
options: [
correctStr,
`$(${commonStr})^2(${reducedP2})$`,
`$(${commonStr})(${this.formatPoly([c + e, dVal - fVal])})$`,
`$(${commonStr})(${this.formatPoly([Math.abs(c - e) || c + e + 1, sumConst])})$`
],
correctIndex: 0,
explanations: [
`Brillant ! $(${commonStr})$ est le facteur commun. On rassemble dans les crochets : $[ (${c}x ${signD} ${d}) + (${e}x ${signF} ${f}) ] = (${reducedP2})$.`,
`Attention, le facteur commun $(${commonStr})$ n'est pas au carré lorsqu'on le met en facteur.`,
`Attention au calcul des constantes dans les crochets : $${dVal} + (${fVal}) = ${sumConst}$.`,
`Attention au calcul des termes en $x$ : $${c}x + ${e}x = ${sumCoeffX}x$.`
],
hint1: `Souligne le bloc commun $(${commonStr})$ présent dans les deux termes, puis ouvre un grand crochet.`,
hint2: `Rassemble : $(${commonStr}) [ (${c === 1 ? '' : c}x ${signD} ${d}) + (${e === 1 ? '' : e}x ${signF} ${f}) ]$, puis réduis l'intérieur.`,
solution: `$$H = (${commonStr}) [ (${c === 1 ? '' : c}x ${signD} ${d}) + (${e === 1 ? '' : e}x ${signF} ${f}) ]$$\n$$H = (${commonStr}) (${c === 1 ? '' : c}x + ${this.formatPoly([e, dVal])} ${this.formatSigned(fVal)}) = (${commonStr})(${reducedP2})$$`
};
} else if (op === 'moins') {
const c = this.randInt(3, 7);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const e = this.randInt(1, c - 1);
const f = this.randInt(1, 9);
const signF = this.randChoice(['+', '-']);
const fVal = signF === '+' ? f : -f;
const diffCoeffX = c - e;
const diffConst = dVal - fVal;
if (bad(diffCoeffX, diffConst) || dVal + fVal === diffConst) return this._h3a_origN2bis(tier, mastery);
const reducedP2 = `${this.formatPoly([diffCoeffX, diffConst])}`;
const correctStr = `$(${commonStr})(${reducedP2})$`;
const wrongConst = dVal + fVal;
const wrongP2 = `${this.formatPoly([diffCoeffX, wrongConst])}`;
return {
chapterId: 'N2bis',
tier: 3,
title: "Facteur commun parenthèse avec soustraction",
statement: `Factoriser complètement l'expression :\n$$I = (${commonStr})(${c}x ${signD} ${d}) - (${commonStr})(${e === 1 ? '' : e}x ${signF} ${f})$$`,
type: 'mcq',
options: [
correctStr,
`$(${commonStr})(${wrongP2})$`,
`$(${commonStr})^2(${reducedP2})$`,
`$(${commonStr})(${this.formatPoly([c + e, diffConst])})$`
],
correctIndex: 0,
explanations: [
`Parfait ! Le signe moins devant la seconde parenthèse inverse tous ses signes à l'intérieur des crochets : $- (${e === 1 ? '' : e}x ${signF} ${f}) = -${e === 1 ? '' : e}x ${signF === '+' ? '-' : '+'} ${f}$.`,
`Piège classique du signe moins : $- (${e === 1 ? '' : e}x ${signF} ${f})$ change aussi le signe de la constante !`,
`On ne met pas le facteur commun au carré.`,
`Attention : on soustrait $${e}x$ de $${c}x$, on ne les additionne pas.`
],
hint1: `Mets $(${commonStr})$ en facteur : $(${commonStr}) [ (${c}x ${signD} ${d}) - (${e === 1 ? '' : e}x ${signF} ${f}) ]$.`,
hint2: `Attention au signe « - » devant la parenthèse intérieure : il change TOUS les signes intérieurs.`,
solution: `$$I = (${commonStr}) [ (${c}x ${signD} ${d}) - (${e === 1 ? '' : e}x ${signF} ${f}) ]$$\n$$I = (${commonStr}) (${c}x ${signD} ${d} - ${e === 1 ? '' : e}x ${signF === '+' ? '-' : '+'} ${f}) = (${commonStr})(${reducedP2})$$`
};
} else {
const c = this.randInt(1, 6);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const sumCoeffX = a + c;
const sumConst = bVal + dVal;
if (bad(sumCoeffX, sumConst) || (c === a && dVal === bVal) || bVal - dVal === sumConst) return this._h3a_origN2bis(tier, mastery);
const reducedP2 = `${this.formatPoly([sumCoeffX, sumConst])}`;
const correctStr = `$(${commonStr})(${reducedP2})$`;
return {
chapterId: 'N2bis',
tier: 3,
title: "Facteur commun issu d'un carré $(ax+b)^2$",
statement: `Factoriser complètement l'expression :\n$$J = (${commonStr})^2 + (${commonStr})(${c === 1 ? '' : c}x ${signD} ${d})$$`,
type: 'mcq',
options: [
correctStr,
`$(${commonStr})(${c === 1 ? '' : c}x ${signD} ${d})$`,
`$(${commonStr})^2(1 + ${c === 1 ? '' : c}x ${signD} ${d})$`,
`$(${commonStr})(${this.formatPoly([a + c, bVal - dVal])})$`
],
correctIndex: 0,
explanations: [
`Bravo ! $(${commonStr})^2 = (${commonStr})(${commonStr})$. En factorisant par $(${commonStr})$, il reste $(${commonStr}) + (${c === 1 ? '' : c}x ${signD} ${d}) = (${reducedP2})$.`,
`Attention, il reste aussi une parenthèse $(${commonStr})$ issue du carré !`,
`On ne met pas le facteur au carré en factorisant.`,
`Attention à l'addition des constantes : $${bVal} + (${dVal}) = ${sumConst}$.`
],
hint1: `Écris d'abord $(${commonStr})^2$ sous la forme $(${commonStr})(${commonStr})$.`,
solution: `$$J = (${commonStr}) [ (${commonStr}) + (${c === 1 ? '' : c}x ${signD} ${d}) ] = (${commonStr})(${reducedP2})$$`
};
}
} else {
const subType = this.randChoice(['carre_moins_const', 'carre_moins_carre']);
if (subType === 'carre_moins_const') {
const a = this.randInt(2, 7);
const b = this.randInt(1, 9);
const signB = this.randChoice(['+', '-']);
const bVal = signB === '+' ? b : -b;
const c = this.randInt(2, 12);
const c2 = c * c;
const part1Const = bVal - c;
const part2Const = bVal + c;
if (this.gcd(a, Math.abs(part1Const)) !== 1 || this.gcd(a, Math.abs(part2Const)) !== 1) return this._h3a_origN2bis(tier, mastery);
const part1Str = `${this.formatPoly([a, part1Const])}`;
const part2Str = `${this.formatPoly([a, part2Const])}`;
const correctStr = `$(${part1Str})(${part2Str})$`;
return {
chapterId: 'N2bis',
tier: 4,
title: "Défi Seconde : Différence de carrés $(ax+b)^2 - c^2$",
statement: `Factoriser complètement l'expression :\n$$K = (${a}x ${signB} ${b})^2 - ${c2}$$`,
type: 'mcq',
options: [
correctStr,
`$(${this.formatPoly([a, bVal - c2])})(${this.formatPoly([a, bVal + c2])})$`,
`$(${this.formatPoly([a, bVal - c])})^2$`,
`$${this.formatPoly([a * a, 2 * a * bVal, bVal * bVal - c2])}$`
],
correctIndex: 0,
explanations: [
`Brillant ! Forme $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = ${c}$ (car $${c2} = ${c}^2$).`,
`Attention, $${c2} = ${c}^2$, c'est $${c}$ qu'il faut retrancher et ajouter, pas $${c2}$.`,
`Ce n'est pas un carré d'une différence.`,
`C'est la forme développée, pas la forme factorisée !`
],
hint1: `Reconnais la forme $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = ${c}$.`,
hint2: `Écris : $[ (${a}x ${signB} ${b}) - ${c} ][ (${a}x ${signB} ${b}) + ${c} ]$, puis calcule les constantes.`,
solution: `$$K = (${a}x ${signB} ${b})^2 - ${c}^2 = [ (${a}x ${signB} ${b}) - ${c} ][ (${a}x ${signB} ${b}) + ${c} ] = (${part1Str})(${part2Str})$$`
};
} else {
const a = this.randInt(3, 8);
const b = this.randInt(1, 9);
const signB = this.randChoice(['+', '-']);
const bVal = signB === '+' ? b : -b;
const c = this.randInt(1, a - 1);
const d = this.randInt(1, 9);
const signD = this.randChoice(['+', '-']);
const dVal = signD === '+' ? d : -d;
const part1X = a - c;
const part1Const = bVal - dVal;
const part2X = a + c;
const part2Const = bVal + dVal;
if (part1Const === 0 || part2Const === 0 || this.gcd(part1X, Math.abs(part1Const)) !== 1 || this.gcd(part2X, Math.abs(part2Const)) !== 1) return this._h3a_origN2bis(tier, mastery);
const part1Str = `${this.formatPoly([part1X, part1Const])}`;
const part2Str = `${this.formatPoly([part2X, part2Const])}`;
const correctStr = `$(${part1Str})(${part2Str})$`;
const wrongPart1Const = bVal + dVal;
const wrongPart1Str = `${this.formatPoly([part1X, wrongPart1Const])}`;
return {
chapterId: 'N2bis',
tier: 4,
title: "Défi Seconde : Différence de deux carrés $(ax+b)^2 - (cx+d)^2$",
statement: `Factoriser complètement l'expression :\n$$L = (${a}x ${signB} ${b})^2 - (${c === 1 ? '' : c}x ${signD} ${d})^2$$`,
type: 'mcq',
options: [
correctStr,
`$(${wrongPart1Str})(${part2Str})$`,
`$(${part1Str})^2$`,
`$${this.formatPoly([a * a - c * c, 0, bVal * bVal - dVal * dVal])}$`
],
correctIndex: 0,
explanations: [
`Exceptionnel ! $u^2 - v^2 = (u - v)(u + v)$ avec $u = (${a}x ${signB} ${b})$ et $v = (${c === 1 ? '' : c}x ${signD} ${d})$. Attention à bien inverser les signes dans $u - v$ !`,
`Piège du signe moins dans $u - v$ : $- (${c === 1 ? '' : c}x ${signD} ${d}) = -${c === 1 ? '' : c}x ${signD === '+' ? '-' : '+'} ${d}$.`,
`Ce n'est pas un carré parfait.`,
`Attention, $(u-v)(u+v)$ ne se résume pas à soustraire les termes au carré sans double produit.`
],
hint1: `Applique $u^2 - v^2 = (u - v)(u + v)$ avec $u = ${a}x ${signB} ${b}$ et $v = ${c === 1 ? '' : c}x ${signD} ${d}$.`,
hint2: "Fais très attention aux parenthèses dans les crochets : $[ u - v ][ u + v ]$.",
solution: `1. Formule : $u^2 - v^2 = (u - v)(u + v)$.\n2. Mise en crochets :\n$$L = [ (${a}x ${signB} ${b}) - (${c === 1 ? '' : c}x ${signD} ${d}) ][ (${a}x ${signB} ${b}) + (${c === 1 ? '' : c}x ${signD} ${d}) ]$$\n3. Suppression des parenthèses intérieures :\n$$L = (${a}x ${signB} ${b} - ${c === 1 ? '' : c}x ${signD === '+' ? '-' : '+'} ${d})(${a}x ${signB} ${b} + ${c === 1 ? '' : c}x ${signD} ${d})$$\n4. Réduction finale :\n$$L = (${part1Str})(${part2Str})$$`
};
}
}
},
_h3a_origN4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['ax_eq_b', 'x_plus_a', 'x_minus_a', 'minus_x', 'a_minus_x']);
if (subType === 'ax_eq_b') {
const a = this.randInt(2, 12);
const xSol = this.randInt(-12, 15, [0, a, -a]);
const b = a * xSol;
return {
chapterId: 'N4',
tier: 1,
title: "Équation linéaire élémentaire $ax = b$",
statement: `Résoudre l'équation :\n$$${a}x = ${b}$$\nQuelle est la valeur de $x$ ?`,
type: 'exact',
answer: String(xSol),
hint1: `Divise les deux membres par ${a}.`,
solution: `$$${a}x = ${b} \\implies x = \\frac{${b}}{${a}} = ${xSol}$$`
};
} else if (subType === 'x_plus_a') {
const a = this.randInt(2, 25);
const b = this.randInt(-15, 30);
const xSol = b - a;
return {
chapterId: 'N4',
tier: 1,
title: "Équation élémentaire $x + a = b$",
statement: `Résoudre l'équation :\n$$x + ${a} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Soustrais $${a}$ des deux côtés de l'égalité : $x = ${b} - ${a}$.`,
solution: `$$x + ${a} = ${b} \\implies x = ${b} - ${a} = ${xSol}$$`
};
} else if (subType === 'x_minus_a') {
const a = this.randInt(2, 25);
const b = this.randInt(-15, 30);
const xSol = b + a;
return {
chapterId: 'N4',
tier: 1,
title: "Équation élémentaire $x - a = b$",
statement: `Résoudre l'équation :\n$$x - ${a} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Ajoute $${a}$ des deux côtés de l'égalité : $x = ${b} + ${a}$.`,
solution: `$$x - ${a} = ${b} \\implies x = ${b} + ${a} = ${xSol}$$`
};
} else if (subType === 'minus_x') {
const a = this.randInt(-20, 25, [0]);
const xSol = -a;
return {
chapterId: 'N4',
tier: 1,
title: "Équation avec opposé $-x = a$",
statement: `Résoudre l'équation :\n$$-x = ${a}$$`,
type: 'exact',
answer: String(xSol),
hint1: "Multiplie ou divise par $-1$ pour trouver $x$.",
solution: `$$-x = ${a} \\implies x = -(${a}) = ${xSol}$$`
};
} else {
const a = this.randInt(5, 30);
const b = this.randInt(-10, a - 1);
const xSol = a - b;
return {
chapterId: 'N4',
tier: 1,
title: "Équation élémentaire $a - x = b$",
statement: `Résoudre l'équation :\n$$${a} - x = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $-x = ${b} - ${a} = ${b - a}$, donc $x = ${a} - ${b}$.`,
solution: `$$${a} - x = ${b} \\implies -x = ${b} - ${a} = ${b - a} \\implies x = ${xSol}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['ax_plus_c', 'ax_minus_c', 'c_minus_ax', 'x_square', 'x_div_a']);
if (subType === 'ax_plus_c') {
const a = this.randInt(2, 9);
const xSol = this.randInt(-6, 12, [0]);
const c = this.randInt(1, 20);
const b = a * xSol + c;
return {
chapterId: 'N4',
tier: 2,
title: "Équation du type $ax + c = b$",
statement: `Résoudre l'équation :\n$$${a}x + ${c} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $${a}x$ en soustrayant $${c}$ de chaque côté : $${a}x = ${b} - ${c}$.`,
solution: `$$${a}x + ${c} = ${b} \\implies ${a}x = ${b - c} \\implies x = \\frac{${b - c}}{${a}} = ${xSol}$$`
};
} else if (subType === 'ax_minus_c') {
const a = this.randInt(2, 9);
const xSol = this.randInt(-8, 12, [0]);
const c = this.randInt(2, 20);
const b = a * xSol - c;
return {
chapterId: 'N4',
tier: 2,
title: "Équation du type $ax - c = b$",
statement: `Résoudre l'équation :\n$$${a}x - ${c} = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Ajoute $${c}$ des deux côtés : $${a}x = ${b} + ${c}$. Puis divise par $${a}$.`,
solution: `$$${a}x - ${c} = ${b} \\implies ${a}x = ${b + c} \\implies x = \\frac{${b + c}}{${a}} = ${xSol}$$`
};
} else if (subType === 'c_minus_ax') {
const a = this.randInt(2, 8);
const xSol = this.randInt(-6, 10, [0]);
const c = this.randInt(10, 40);
const b = c - a * xSol;
return {
chapterId: 'N4',
tier: 2,
title: "Équation du type $c - ax = b$",
statement: `Résoudre l'équation :\n$$${c} - ${a}x = ${b}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $-${a}x = ${b} - ${c} = ${b - c}$, puis divise par $-${a}$.`,
solution: `$$-${a}x = ${b} - ${c} = ${b - c} \\implies x = \\frac{${b - c}}{-${a}} = ${xSol}$$`
};
} else if (subType === 'x_square') {
const r = this.randInt(2, 20);
const sq = r * r;
return {
chapterId: 'N4',
tier: 2,
title: "Solution positive de l'équation $x^2 = a$",
statement: `On considère l'équation $x^2 = ${sq}$.\n**Quelle est sa solution positive ?**`,
type: 'exact',
answer: String(r),
hint1: `Les solutions de $x^2 = k$ ($k > 0$) sont $\\sqrt{k}$ et $-\\sqrt{k}$.`,
solution: `$$x^2 = ${sq} \\implies x = \\sqrt{${sq}} = ${r} \\quad \\text{(ou } x = -${r}\\text{)}$$\nLa solution positive est **${r}**.`
};
} else {
const a = this.randInt(2, 8);
const step = this.randInt(-6, 12, [0]);
const xSol = step * a;
const b = this.randInt(1, 15);
const c = step + b;
return {
chapterId: 'N4',
tier: 2,
title: "Équation avec quotient $\\frac{x}{a} + b = c$",
statement: `Résoudre l'équation :\n$$\\frac{x}{${a}} + ${b} = ${c}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Isole $\\frac{x}{${a}} = ${c} - ${b} = ${c - b}$, puis multiplie par $${a}$.`,
solution: `$$\\frac{x}{${a}} = ${c} - ${b} = ${c - b} \\implies x = ${c - b} \\times ${a} = ${xSol}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['prod_nul_simple', 'prod_nul_coeff', 'two_sides_std', 'two_sides_neg']);
if (subType === 'prod_nul_simple') {
const u = this.randInt(1, 15);
const v = this.randInt(1, 15, [u]);
return {
chapterId: 'N4',
tier: 3,
title: "Équation produit nul $(x - a)(x + b) = 0$",
statement: `Quelles sont les solutions de l'équation :\n$$(x - ${u})(x + ${v}) = 0$$`,
type: 'mcq',
options: [
`$x = ${u}$ et $x = -${v}$`,
`$x = -${u}$ et $x = ${v}$`,
`$x = ${u}$ et $x = ${v}$`,
`Seulement $x = ${u}$`
],
correctIndex: 0,
explanations: [
`Exact ! Un produit est nul si et seulement si l'un au moins de ses facteurs est nul.`,
`Attention aux signes : pour résoudre $x - ${u} = 0$, on ajoute $${u}$ aux deux membres.`,
`Vérifie avec le second facteur : que vaut $x + ${v}$ quand on remplace $x$ par $${v}$ ? Il faut trouver $0$.`,
`Il y a un second facteur, $x + ${v}$ : il peut lui aussi être nul.`
],
hint1: `Résous séparément $x - ${u} = 0$ et $x + ${v} = 0$.`,
solution: `$$x - ${u} = 0 \\implies x = ${u} \\quad \\text{ou} \\quad x + ${v} = 0 \\implies x = -${v}$$`
};
} else if (subType === 'prod_nul_coeff') {
const a = this.randInt(2, 7);
const b = this.randInt(1, 15);
const c = this.randInt(1, 15);
const [sN, sD] = this.simplifyFraction(b, a);
const fracStr = this.formatFraction(sN, sD);
return {
chapterId: 'N4',
tier: 3,
title: "Équation produit nul $(ax - b)(x + c) = 0$",
statement: `Quelles sont les solutions de l'équation :\n$$(${a}x - ${b})(x + ${c}) = 0$$`,
type: 'mcq',
options: [
`$x = ${fracStr}$ et $x = -${c}$`,
`$x = -${fracStr}$ et $x = ${c}$`,
`$x = ${b}$ et $x = -${c}$`,
`$x = 0$ et $x = -${c}$`
],
correctIndex: 0,
hint1: `Équation produit nul : $${a}x - ${b} = 0 \\implies x = \\frac{${b}}{${a}}$ ou $x + ${c} = 0 \\implies x = -${c}$.`,
solution: `$$${a}x - ${b} = 0 \\implies x = ${fracStr} \\quad \\text{ou} \\quad x + ${c} = 0 \\implies x = -${c}$$`
};
} else if (subType === 'two_sides_std') {
const a = this.randInt(4, 12);
const c = this.randInt(1, a - 1);
let xSol, d, b;
do {
xSol = this.randInt(-8, 12);
d = this.randInt(1, 20);
b = d - (a - c) * xSol;
} while (b === 0);
return {
chapterId: 'N4',
tier: 3,
title: "Équation avec $x$ des deux côtés",
statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
type: 'exact',
answer: String(xSol),
_hintLeakOk: xSol === c,
hint1: `Regroupe les termes en $x$ à gauche (en soustrayant $${c}x$) et les constantes à droite.`,
solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)} \\implies ${a - c}x = ${d - b}${a - c === 1 ? '' : ` \\implies x = \\frac{${d - b}}{${a - c}} = ${xSol}`}$$`
};
} else {
const c = this.randInt(5, 14);
const a = this.randInt(2, c - 1);
let xSol, d, b;
do {
xSol = this.randInt(-8, 10);
d = this.randInt(1, 20);
b = (c - a) * xSol + d;
} while (b === 0);
return {
chapterId: 'N4',
tier: 3,
title: "Équation avec l'inconnue des deux côtés (terme en $x$ négatif)",
statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
type: 'exact',
answer: String(xSol),
hint1: `Regroupe les $x$ à gauche : $${a}x - ${c}x = ${a - c}x$, et les nombres à droite : $${d} ${this.formatSigned(-b)}$.`,
solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)} \\implies ${a - c}x = ${d - b}${a - c === 1 ? '' : ` \\implies x = \\frac{${d - b}}{${a - c}} = ${xSol}`}$$`
};
}
} else {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const c = this.randInt(3, 8);
const d = this.randInt(1, 7);
const e = this.randInt(1, c - 1);
const f = this.randInt(d + 1, d + 8);
const cPrime = c - e;
const dPrime = d - f;
const [sN1, sD1] = this.simplifyFraction(-b, a);
const sol1Str = this.formatFraction(sN1, sD1);
const [sN2, sD2] = this.simplifyFraction(f - d, c - e);
const sol2Str = this.formatFraction(sN2, sD2);
return {
chapterId: 'N4',
tier: 4,
title: "Défi Seconde : Équation avec factorisation préalable",
statement: `Résoudre l'équation :\n$$(${a}x + ${b})(${c}x + ${d}) - (${a}x + ${b})(${e}x + ${f}) = 0$$`,
type: 'mcq',
options: [
`$x = ${sol1Str}$ et $x = ${sol2Str}$`,
`$x = ${this.formatFraction(b, a)}$ et $x = ${sol2Str}$`,
`$x = ${sol1Str}$ uniquement`,
`$x = 0$ et $x = ${sol2Str}$`
],
correctIndex: 0,
explanations: [
`Magistral ! On factorise d'abord par le facteur commun $(${a}x+${b})$, ce qui donne une équation produit-nul à deux solutions.`,
`Attention au signe : que vaut $${a}x + ${b}$ quand on remplace $x$ par $${this.formatFraction(b, a)}$ ? Il faut trouver $0$.`,
`Après la factorisation, il y a un second facteur : il peut lui aussi être nul.`,
`Remplace $x$ par $0$ dans l'équation de départ : les deux membres sont-ils égaux ?`
],
hint1: `Ne développe surtout pas ! Factorise par le facteur commun $(${a}x + ${b})$ pour te ramener à une équation produit nul.`,
solution: `1. Factorisation par $(${a}x + ${b})$ :\n$$(${a}x + ${b})[(${c}x + ${d}) - (${e}x + ${f})] = 0$$\n$$(${a}x + ${b})[${this.formatPoly([c - e, d - f])}] = 0$$\n2. Résolution du produit nul :\n$$${a}x + ${b} = 0 \\implies x = ${sol1Str} \\quad \\text{ou} \\quad ${this.formatPoly([c - e, d - f])} = 0 \\implies x = ${sol2Str}$$`
};
}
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
const SOURCES = {
'crpe-04': ['5N5', '4N5', 'N2', 'N2bis', 'N4']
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
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const aff = (a, b, x = 'x') => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${x}${b ? ' ' + pm(b) : ''}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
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
const MOTIFS = [
{ f: [0, 4, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1], [0, -i - 1]])), d: r`un carreau central et quatre branches de $n$ carreaux` },
{ f: [0, 2, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [0, -i - 1]])), d: r`un carreau dans l'angle et deux branches de $n$ carreaux` },
{ f: [0, 3, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1]])), d: r`un carreau central et trois branches de $n$ carreaux` },
{ f: [0, 2, 3], c: (n) => [[0, 0], [1, 0], [2, 0]].concat(...Array.from({ length: n }, (_, i) => [[0, -i - 1], [2, -i - 1]])), d: r`une base de trois carreaux et deux colonnes de $n$ carreaux` },
{ f: [0, 3, 2], c: (n) => [[-1, 0], [n, 0]].concat(...Array.from({ length: n }, (_, i) => [[i, 0], [i, 1], [i, -1]])), d: r`$n$ colonnes de trois carreaux et un carreau à chaque bout` }
];
const MOTIFS2 = [
{ f: [1, 1, 0], c: (n) => [].concat(...Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n }, (__, j) => [i, j]))), d: r`$n$ lignes de $n + 1$ carreaux, soit $n(n + 1)$`, e: 'n(n + 1)' },
{ f: [1, 2, 0], c: (n) => [].concat(...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => [i, j])), ...Array.from({ length: n }, (_, i) => [[i, n + 0.4], [n + 0.4, i]])), d: r`un carré de $n$ sur $n$, une rangée de $n$ carreaux en dessous et une colonne de $n$ carreaux à droite`, e: 'n^2 + 2n' },
{ f: [1, 0, 4], c: (n) => [].concat(...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => [i, j]))).concat([[-1, -1], [n, -1], [-1, n], [n, n]]), d: r`un carré de $n$ sur $n$ et quatre carreaux de coin`, e: 'n^2 + 4' }
];
const motifSvg = (m) => {
const T = 13, blocs = [1, 2, 3].map((n) => m.c(n)); let x = 8, H = 0, body = ''; const haut = blocs.map((c) => [Math.min(...c.map((p) => p[1])), Math.max(...c.map((p) => p[1]))]), hmax = Math.max(...haut.map(([a, b]) => b - a + 1)) * T;
blocs.forEach((c, k) => {
const x0 = Math.min(...c.map((p) => p[0])), L = (Math.max(...c.map((p) => p[0])) - x0 + 1) * T, dx = Math.max(0, (52 - L) / 2), b = haut[k][1];
body += `<g>${c.map(([i, j]) => `<rect x="${f1(x + dx + (i - x0) * T)}" y="${f1(8 + hmax + (j - b - 1) * T)}" width="${T}" height="${T}" fill="${C.b}" fill-opacity="0.3" stroke="${C.b}" stroke-width="1.4"/>`).join('')}</g>` + tx(x + dx + L / 2, hmax + 28, `étape ${k + 1}`, C.t, 'middle', 13);
x += Math.max(52, L) + 26; H = hmax + 38;
});
return svg(x - 16, H, `Trois premières étapes d’un motif de carreaux : ${m.d.replace(/\$/g, '').replace('n(n + 1)', 'n fois n + 1')}, à l’étape n.`, body);
};
const lin = ([, b, c]) => `${b}n + ${c}`;
const motifCompte = () => {
const m = pick(MOTIFS), n = rnd(5, 12), v = m.f[1] * n + m.f[2];
return exo({
title: 'Motif évolutif : compter à une étape', skill: 'Prolonger une suite de motifs',
statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Combien de carreaux faut-il à l'étape $${n}$ ?**`, answer: String(v), placeholder: 'Un entier',
hint1: 'Combien de carreaux ajoute-t-on d\'une étape à la suivante ?', hint2: r`Le motif se compose ainsi, à l'étape $n$ : ${m.d}.`,
solution: r`On compte $${[1, 2, 3].map((k) => m.f[1] * k + m.f[2]).join('$, $')}$ carreaux aux trois premières étapes : on en ajoute $${m.f[1]}$ à chaque fois.

À l'étape $n$, on voit ${m.d}. À l'étape $${n}$, il y a donc $${m.f[1]} \times ${n} + ${m.f[2]} = ${v}$ carreaux.`
});
};
const motifExpr = () => {
const m = pick(MOTIFS);
return exo({
title: 'Motif évolutif : écrire l\'expression en n', skill: 'Produire une expression littérale',
statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Exprimer, en fonction de $n$, le nombre de carreaux à l'étape $n$.** *(expression réduite)*`, answer: lin(m.f), answerType: 'developpement', placeholder: 'Ex. : 5n + 2',
hint1: 'Repérez ce qui ne change pas d\'une étape à l\'autre, et ce qui grandit.', hint2: r`On ajoute $${m.f[1]}$ carreaux à chaque étape : l'expression commence par $${m.f[1]}n$.`,
solution: r`À l'étape $n$, on voit ${m.d}. Il y a donc $${lin(m.f)}$ carreaux.

**Contrôle.** Pour $n = 3$ : $${m.f[1]} \times 3 + ${m.f[2]} = ${3 * m.f[1] + m.f[2]}$, comme sur le dessin.`
});
};
const motifEtape = () => {
const m = pick(MOTIFS), n = rnd(18, 90), T = m.f[1] * n + m.f[2];
return exo({
title: 'Motif évolutif : retrouver l\'étape', skill: 'Résoudre une équation issue d\'un motif',
statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}Une étape utilise exactement $${T}$ carreaux. **Laquelle ?**`, answer: String(n), placeholder: 'Un numéro d\'étape',
hint1: r`Écrivez d'abord le nombre de carreaux à l'étape $n$.`, hint2: r`Résolvez $${lin(m.f)} = ${T}$.`,
solution: r`À l'étape $n$, on voit ${m.d} : il y a $${lin(m.f)}$ carreaux.

$${lin(m.f)} = ${T}$ donne $${m.f[1]}n = ${T - m.f[2]}$, donc $n = ${n}$. C'est l'étape $${n}$.`
});
};
const motifExprs = () => {
const m = pick(MOTIFS), [, a, b] = m.f, w = r`Développée, elle donne $${lin(m.f)}$ : elle convient à toutes les étapes.`, no = (t, v1, v2) => r`${t} À l'étape $1$, elle donne $${v1}$ et à l'étape $2$, $${v2}$, au lieu de $${a + b}$ et $${2 * a + b}$.`;
const J = [[`$${a}n + ${b}$`, r`C'est la lecture directe du motif : ${m.d}.`], [`$${a + b} + ${a}(n - 1)$`, r`$${a + b}$ carreaux à l'étape $1$, puis $${a}$ de plus à chacune des $n - 1$ étapes suivantes. ${w}`], [`$${a}(n + 1) ${pm(b - a)}$`.replace(' + 0$', '$'), w], [`$n + ${a - 1 > 1 ? a - 1 : ''}n + ${b}$`, w]];
const F = [[`$n + ${a}$`, no('« On ajoute ' + a + ' à chaque étape » donne le passage d\'une étape à la suivante, pas le nombre à l\'étape $n$.', 1 + a, 2 + a)], [`$${a + b}n$`, no('Le nombre de carreaux n\'est pas proportionnel au numéro de l\'étape.', a + b, 2 * (a + b))], [`$${a}n + ${a + b}$`, no('Le motif de l\'étape 1 a été compté en plus.', 2 * a + b, 3 * a + b)], [`$${a}(n + ${b})$`, no('Le terme constant ne doit pas être multiplié.', a * (1 + b), a * (2 + b))]];
return procedures({
titre: 'Motif évolutif : comparer les expressions d\'élèves', sujet: `On construit une suite de motifs avec des carreaux, toujours de la même façon. Des élèves proposent une expression du nombre de carreaux à l'étape $n$.${motifSvg(m)}`,
justes: J, fausses: F, indice: 'Testez chaque expression avec les étapes 1, 2 et 3 du dessin, puis développez-la.', indice2: r`Le nombre de carreaux augmente de $${a}$ à chaque étape ; il vaut $${a + b}$ à l'étape $1$.`
});
};
const motifCarre = () => {
const m = pick(MOTIFS2), n = rnd(8, 20), v = m.f[0] * n * n + m.f[1] * n + m.f[2];
return exo({
title: 'Motif évolutif : un motif qui grandit de plus en plus vite', skill: 'Modéliser un motif par une expression du second degré',
statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Combien de carreaux faut-il à l'étape $${n}$ ?**`, answer: String(v), placeholder: 'Un entier',
hint1: 'L\'ajout change d\'une étape à l\'autre : cherchez plutôt comment le motif est composé.', hint2: r`À l'étape $n$, on voit ${m.d}.`,
solution: r`On compte $${[1, 2, 3].map((k) => m.f[0] * k * k + m.f[1] * k + m.f[2]).join('$, $')}$ carreaux aux trois premières étapes. On n'ajoute pas toujours le même nombre : l'expression n'est pas de la forme $an + b$.

À l'étape $n$, on voit ${m.d}. Le nombre de carreaux est donc $${m.e}$.

Pour $n = ${n}$, on trouve $${v}$.`
});
};
const ELEVE_04 = [
{
consigne: 'On demande de développer une expression.', tirer: () => [rnd(3, 7), rnd(2, 9)], valide: ([k, a]) => k !== a, montre: ([k, a]) => `${k}(x + ${a})`, affiche: ([p, q]) => aff(p, q), saisie: ([p, q]) => aff(p, q), plus: { answerType: 'developpement', placeholder: 'Ex. : 3x + 5' },
juste: { f: ([k, a]) => [k, k * a], t: 'Le facteur multiplie chacun des deux termes de la parenthèse.' },
regles: [
{ t: 'Il multiplie seulement le premier terme de la parenthèse.', f: ([k, a]) => [k, a], o: 'Il s\'arrête au premier produit. Un rectangle coupé en deux morceaux montre les deux aires à calculer.' },
{ t: 'Il multiplie seulement le second terme de la parenthèse.', f: ([k, a]) => [1, k * a], o: 'Il ne voit pas de nombre à multiplier devant la lettre. On peut lui faire écrire $1 \\times x$, ou tester avec $x = 10$.' },
{ t: 'Il multiplie le premier terme, mais ajoute le facteur au second.', f: ([k, a]) => [k, k + a], o: 'Il mélange les deux opérations. On lui fait écrire tous les signes de multiplication.' },
{ t: 'Il multiplie tous les nombres entre eux et garde la lettre.', f: ([k, a]) => [k * a, 0], o: 'Il réunit des termes de nature différente. Tester avec $x = 10$ montre que les deux expressions ne sont pas égales.' }
], piste: r`Remplacez $x$ par $0$ : quel nombre reste-t-il ? Puis regardez le coefficient de $x$.`
},
{
consigne: 'On demande de résoudre une équation.', tirer: () => [rnd(2, 6), rnd(2, 8)], montre: ([a, c]) => `${a}x = ${a * a * c}`,
juste: { f: ([a, c]) => a * c, t: 'On divise les deux membres par le coefficient de $x$.' },
regles: [
{ t: 'Il soustrait le coefficient de $x$.', f: ([a, c]) => a * a * c - a, o: r`Il lit $3x$ comme $3 + x$. On lui demande : « Trois fois quel nombre donne $12$ ? »` },
{ t: 'Il multiplie par le coefficient de $x$.', f: ([a, c]) => a * a * a * c, o: 'Il sait que la multiplication intervient, mais n\'utilise pas l\'opération contraire. On lui fait vérifier en remplaçant $x$.' },
{ t: 'Il ajoute le coefficient de $x$.', f: ([a, c]) => a * a * c + a, o: 'Il a retenu que « ça change de signe en passant de l\'autre côté ». On remplace cette formule par « la même opération des deux côtés ».' },
{ t: 'Il divise deux fois par le coefficient de $x$.', f: ([, c]) => c, o: 'Il refait l\'opération à la seconde ligne sans relire la première. La vérification dans l\'équation de départ montre l\'erreur.' }
], piste: 'Essayez les quatre opérations entre le coefficient et le second membre.'
}
];
const AFFIRM_04 = {
titre: 'Calcul littéral : juger des affirmations', sujet: 'Les lettres désignent des nombres quelconques.', indice2: r`Remplacez la lettre par $0$, par $10$, puis par $-1$. Pour une équation, vérifiez aussi qu'aucune solution n'a disparu.`,
vrais: [
[r`Pour tout nombre $x$, $(x + 3)^2 = x^2 + 6x + 9$.`, r`C'est l'identité $(a + b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 3$.`],
[r`Si $a \times b = 0$, alors $a = 0$ ou $b = 0$.`, r`C'est la propriété du produit nul.`],
[r`Pour tout nombre $x$, $-(x - 4) = 4 - x$.`, r`Le signe moins change le signe des deux termes : $-x + 4$.`],
[r`Pour tout entier $n$, $(n + 1)^2 - n^2$ est un nombre impair.`, r`$(n + 1)^2 - n^2 = 2n + 1$.`],
[r`Ajouter un même nombre aux deux membres d'une équation ne change pas ses solutions.`, r`On revient à l'équation de départ en soustrayant ce nombre.`],
[r`Pour tout nombre $x$, $(x - 5)(x + 5) = x^2 - 25$.`, r`C'est l'identité $(a - b)(a + b) = a^2 - b^2$.`]
],
faux: [
[r`Pour tous nombres $a$ et $b$, $(a + b)^2 = a^2 + b^2$.`, r`Contre-exemple : $(1 + 1)^2 = 4$, mais $1^2 + 1^2 = 2$. Il manque $2ab$.`],
[r`Pour tout nombre $x$, $2x + 3 = 5x$.`, r`Contre-exemple : pour $x = 10$, on trouve $23$ et $50$.`],
[r`L'équation $x^2 = 9$ a une seule solution, $3$.`, r`$(-3)^2 = 9$ aussi : il y a deux solutions.`],
[r`Si $-2x > 6$, alors $x > -3$.`, r`Diviser par un nombre négatif change le sens : $x < -3$. Pour $x = 0$, on a $0 > 6$, ce qui est faux.`],
[r`Pour résoudre $x^2 = 5x$, on peut diviser par $x$ : la seule solution est $5$.`, r`On perd la solution $0$. En factorisant, $x(x - 5) = 0$ donne $0$ et $5$.`],
[r`Pour tout nombre $x$, $-x$ est un nombre négatif.`, r`Contre-exemple : si $x = -4$, alors $-x = 4$.`]
]
};
const PREUVES_04 = [
() => { const a = rnd(3, 9); return {
titre: 'Ordonner une preuve : un programme de calcul', sujet: r`Programme : choisir un nombre ; lui ajouter $${a}$ ; multiplier le résultat par le nombre choisi ; soustraire $${a}$ fois le nombre choisi. On veut démontrer que l'on obtient toujours le carré du nombre choisi.`,
etapes: [r`On note $x$ le nombre choisi.`, r`On lui ajoute $${a}$ : on obtient $x + ${a}$.`, r`On multiplie cette somme par le nombre choisi : $x(x + ${a})$.`, r`On soustrait $${a}x$ de ce produit : $x(x + ${a}) - ${a}x$.`, r`On développe et on réduit : $x^2 + ${a}x - ${a}x = x^2$, le carré du nombre choisi.`],
retenir: r`Des essais donnent l'idée. Seul le calcul avec une lettre prouve le résultat pour tous les nombres.` }; },
() => ({
titre: 'Ordonner une preuve : le carré d\'une somme', sujet: r`On veut démontrer que, pour tous nombres $a$ et $b$, $(a + b)^2 = a^2 + 2ab + b^2$.`,
etapes: [r`Par définition du carré, $(a + b)^2 = (a + b)(a + b)$.`, r`On distribue la première parenthèse de ce produit : $a(a + b) + b(a + b)$.`, r`On développe les deux produits obtenus : $a^2 + ab + ba + b^2$.`, r`Dans cette somme, $ab$ et $ba$ sont égaux : on les réunit en $2ab$.`, r`On obtient $(a + b)^2 = a^2 + 2ab + b^2$.`],
retenir: r`Le terme $2ab$ correspond aux deux rectangles du carré de côté $a + b$ : c'est celui que les élèves oublient.`
}),
() => { const a = rnd(3, 9); return {
titre: 'Ordonner une résolution : ne pas perdre de solution', sujet: r`On veut résoudre l'équation $x^2 = ${a}x$ sans perdre de solution.`,
etapes: [r`On retranche $${a}x$ aux deux membres : $x^2 - ${a}x = 0$.`, r`On met $x$ en facteur dans le membre de gauche : $x(x - ${a}) = 0$.`, r`Ce produit est nul si et seulement si l'un de ses facteurs est nul.`, r`Le premier facteur donne $x = 0$, le second $x - ${a} = 0$, soit $x = ${a}$.`, r`L'équation a donc deux solutions : $0$ et $${a}$.`],
retenir: r`Diviser les deux membres par $x$ ferait disparaître la solution $0$. On factorise.` }; }
];
const testerEgalite = () => {
const a = rnd(2, 6), b = rnd(2, 9), x = pick([10, 5, 4]), [g, d, vg, vd] = pick([[`${a}x + ${b}`, `${a + b}x`, a * x + b, (a + b) * x], [`${a}(x + ${b})`, `${a}x + ${b}`, a * (x + b), a * x + b], [`(x + ${b})^2`, `x^2 + ${b * b}`, (x + b) ** 2, x * x + b * b]]);
return exo({
title: 'Tester l\'égalité écrite par un élève', skill: 'Réfuter une égalité en remplaçant la lettre par un nombre',
statement: r`Un élève écrit : « Pour tout nombre $x$, $${g} = ${d}$. » Pour lui montrer que c'est faux, on remplace $x$ par $${x}$ dans les deux membres.

**Quel est l'écart entre les deux nombres obtenus ?** *(nombre positif)*`, answer: String(Math.abs(vg - vd)), placeholder: 'Un entier',
hint1: r`Calculez séparément le membre de gauche et le membre de droite pour $x = ${x}$.`, hint2: 'Respectez les priorités : puissances et parenthèses d\'abord, puis multiplications.',
solution: r`Pour $x = ${x}$, le membre de gauche vaut $${nb(vg)}$ et le membre de droite $${nb(vd)}$. L'écart est $${Math.abs(vg - vd)}$ : les deux nombres sont différents.

Un seul contre-exemple suffit : l'égalité n'est pas vraie pour tout nombre $x$.`
});
};
const balance = (tier) => {
const x = 5 * rnd(6, 30), m = rnd(2, 5), k = tier === 1 ? 0 : rnd(1, m - 1), u = 10 * rnd(2, 12), g = tier === 1 && rnd(0, 1) ? 0 : u, T = (m - k) * x + g;
const boites = (cx, y, n, p) => { let s = ''; const L = n * 27 + (p ? 46 : 0); let X = cx - L / 2; for (let i = 0; i < n; i++, X += 27) s += `<rect x="${f1(X)}" y="${y - 24}" width="24" height="24" fill="${C.b}" fill-opacity="0.25" stroke="${C.b}" stroke-width="1.6"/>` + tx(X + 12, y - 7, '<tspan font-style="italic">x</tspan>', C.b); if (p) s += `<rect x="${f1(X)}" y="${y - 20}" width="44" height="20" rx="3" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}" stroke-width="1.6"/>` + tx(X + 22, y - 5.5, `${p} g`, C.o, 'middle', 12); return s; };
const mot = (n, p) => [n ? `${n} boîte${n > 1 ? 's' : ''}` : '', p ? `une masse de ${p} g` : ''].filter(Boolean).join(' et ');
const fig = svg(370, 116, `Balance en équilibre. Plateau de gauche : ${mot(m, g)}. Plateau de droite : ${mot(k, T)}.`,
ln(16, 60, 174, 60, C.t, 3) + ln(196, 60, 354, 60, C.t, 3) + ln(95, 60, 95, 74) + ln(275, 60, 275, 74) + ln(95, 74, 275, 74, C.t, 2.6) + po([[185, 74], [170, 106], [200, 106]], C.t, C.m, 0.2) + boites(95, 58, m, g) + boites(275, 58, k, T));
return exo({
title: 'Équation sur une balance', skill: 'Résoudre une équation en gardant l\'équilibre',
statement: `La balance est en équilibre. Toutes les boîtes ont la même masse, $x$ grammes.${fig}**Quelle est la masse d'une boîte, en grammes ?**`, answer: String(x), placeholder: 'Un entier',
hint1: tier === 1 ? 'Que peut-on retirer des deux plateaux sans rompre l\'équilibre ?' : 'Retirez d\'abord le même nombre de boîtes de chaque côté.', hint2: r`La balance traduit l'équation $${aff(m, g)} = ${k ? aff(k, T) : T}$.`,
solution: r`L'équation est $${aff(m, g)} = ${k ? aff(k, T) : T}$.

${k ? r`On retire $${k}$ boîte${k > 1 ? 's' : ''} de chaque côté : $${aff(m - k, g)} = ${T}$. ` : ''}${g ? r`On retire $${g}$ g de chaque côté : $${aff(m - k, 0)} = ${T - g}$. ` : ''}${m - k > 1 ? r`On partage en $${m - k}$ : $x = ${x}$.` : r`On lit $x = ${x}$.`}

**Contrôle.** À gauche : $${m} \times ${x}${g ? ` + ${g}` : ''} = ${m * x + g}$ g ; à droite : $${k ? `${k > 1 ? `${k} \\times ` : ''}${x} + ${T} = ${k * x + T}` : T}$ g.`
});
};
const perimetreL = () => {
const a = rnd(3, 9), b = rnd(1, 8, [a]), p = pick([1, 2]), g = aff(p, a), h = aff(1, b);
const fig = svg(280, 180, `Figure en forme de L dont tous les angles sont droits. Le côté du bas, le plus long, mesure ${g.replace('x', ' x').trim()}. Le côté de gauche, le plus haut, mesure ${h}. Les autres longueurs ne sont pas données.`,
po([[60, 14], [140, 14], [140, 80], [236, 80], [236, 146], [60, 146]], C.t, C.b, 0.14, 2) + tx(148, 168, g.replace(/x/, '<tspan font-style="italic">x</tspan>')) + tx(52, 84, h.replace(/x/, '<tspan font-style="italic">x</tspan>'), C.t, 'end'));
return exo({
title: 'Périmètre littéral d\'une figure en L', skill: 'Produire et réduire une expression littérale',
statement: `Tous les angles de la figure sont droits. Les longueurs sont en centimètres.${fig}**Exprimer le périmètre de la figure en fonction de $x$.** *(expression développée et réduite)*`, answer: aff(2 * p + 2, 2 * a + 2 * b), answerType: 'developpement', placeholder: 'Ex. : 6x + 10',
hint1: 'Les longueurs manquantes ne sont pas nécessaires : déplacez les côtés de l\'angle rentrant vers l\'extérieur.', hint2: 'Les deux petits côtés horizontaux du haut mesurent, à eux deux, autant que le côté du bas.',
solution: r`Les côtés horizontaux du haut ont pour somme la longueur du bas, $${g}$. De même, les côtés verticaux de droite ont pour somme $${h}$. Le périmètre est donc celui d'un rectangle de côtés $${g}$ et $${h}$.

$2(${g}) + 2(${h}) = ${aff(2 * p, 2 * a)} + ${aff(2, 2 * b)} = ${aff(2 * p + 2, 2 * a + 2 * b)}$.`
});
};
const parametre = () => {
const x = rnd(-5, 8, [0]), a = rnd(3, 8), b = rnd(1, 7, [a]), c = rnd(-9, 9, [0]), m = b * x + c - a * x;
return exo({
title: 'Choisir un coefficient pour imposer la solution', skill: 'Utiliser la définition d\'une solution',
statement: r`Pour préparer un exercice, un professeur veut que l'équation $${a}x + m = ${aff(b, c)}$ ait pour solution $x = ${x}$.

**Quelle valeur doit-il donner au nombre $m$ ?**`, answer: String(m), placeholder: 'Un entier relatif',
hint1: r`Dire que $${x}$ est solution, c'est dire que l'égalité est vraie quand on remplace $x$ par $${x}$.`, hint2: r`Remplacez $x$ par $${x}$ : il reste une équation dont l'inconnue est $m$.`,
solution: r`On remplace $x$ par $${x}$ : $${a} \times ${par(x)} + m = ${b === 1 ? '' : `${b} \\times `}${par(x)} ${pm(c)}$, soit $${a * x} + m = ${b * x + c}$.

Donc $m = ${b * x + c} - ${par(a * x)} = ${m}$.

**Contrôle.** L'équation $${aff(a, m)} = ${aff(b, c)}$ équivaut à $${aff(a - b, 0)} = ${c - m}$, donc à $x = ${x}$.`
});
};
const signeProduit = () => {
const a = rnd(-7, 4), b = rnd(a + 2, 9, [0]), op = pick(['<', '>', '\\leq', '\\geq']), large = op.length > 1, neg = op === '<' || op === '\\leq', t = (c) => (c === 0 ? 'x' : `(x ${pm(-c)})`);
const ans = neg ? `${large ? '[' : ']'}${a} ; ${b}${large ? ']' : '['}` : `]-∞ ; ${a}${large ? ']' : '['} ∪ ${large ? '[' : ']'}${b} ; +∞[`, tex = ans.replace(/-∞/, '-\\infty').replace(/\+∞/, '+\\infty').replace('∪', '\\cup');
return exo({
title: 'Signe d\'un produit (Voie bac+5)', skill: 'Résoudre une inéquation à l\'aide d\'un tableau de signes',
statement: r`**Résoudre** l'inéquation $${t(a)}${t(b)} ${op} 0$.

*Écrire l'ensemble des solutions avec des intervalles, par exemple [2 ; 5] ou ]-∞ ; 1[ ∪ ]4 ; +∞[.*`, answer: ans, answerType: 'intervalle', placeholder: 'Un intervalle ou une réunion',
hint1: r`Pour quelles valeurs de $x$ chaque facteur s'annule-t-il ?`, hint2: r`Dressez un tableau de signes avec les valeurs $${a}$ et $${b}$. Le produit est négatif quand les deux facteurs sont de signes contraires.`,
solution: r`Les facteurs s'annulent pour $x = ${a}$ et $x = ${b}$.

| Valeurs de $x$ | $x < ${a}$ | $${a} < x < ${b}$ | $x > ${b}$ |
|:---|:---:|:---:|:---:|
| Signe du premier facteur | $-$ | $+$ | $+$ |
| Signe du second facteur | $-$ | $-$ | $+$ |
| Signe du produit | $+$ | $-$ | $+$ |

On cherche les valeurs pour lesquelles le produit est ${neg ? 'négatif' : 'positif'}${large ? ' ou nul' : ', sans être nul'}. L'ensemble des solutions est $${tex}$. ${large ? 'Les bornes finies sont comprises, car le produit s\'y annule.' : 'Les bornes finies sont exclues, car le produit s\'y annule.'}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-04'(tier) {
return tire(tier, {
1: [motifCompte, testerEgalite, balance], 2: [motifExpr, balance, perimetreL, () => prevoir(ELEVE_04)],
3: [motifEtape, motifExprs, () => analyser(ELEVE_04), () => juger(AFFIRM_04, 3), () => ordonner(pick(PREUVES_04)())], 4: [motifCarre, parametre, signeProduit, () => juger(AFFIRM_04, 4), () => ordonner(pick(PREUVES_04)())]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-04"] = "af9d8d";
