// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N2(tier = 1, mastery = 0) {
return this._h5_run('5N2', tier, mastery);
},
_h5_spec5N2({ title, st, M, m }) {
return [
[/Somme de deux nombres opposés/, () => { const d = m(/\d+/)[0]; return d ? `Deux nombres opposés ont la même distance à zéro, ici $${d}$, et des signes contraires.` : null; }],
[/Opposé d'un nombre/, () => { const d = m(/\d+/)[0]; return d ? `L'opposé a la même distance à zéro, ici $${d}$ : seul le signe change.` : null; }],
[/Comparaison de nombres relatifs \(le plus (grand|petit)\)/, () => {
const g = /grand/.test(title), n = [...st.matchAll(/\$([+-]?\d+)\$/g)].map(x => x[1]);
if (n.length < 2) return null;
if (n[0][0] === '-' && n[1][0] === '-') return `Les distances à zéro sont $${n[0].slice(1)}$ et $${n[1].slice(1)}$. Entre deux nombres négatifs, le plus ${g ? 'grand est le plus proche' : 'petit est le plus éloigné'} de zéro.`;
return `Regarde d'abord les signes de $${n[0]}$ et $${n[1]}$ : un nombre négatif est toujours plus petit qu'un nombre positif.`;
}],
[/Comparaison à l'aide de la distance à zéro/, () => { const n = [...st.matchAll(/\$-(\d+)\$/g)].map(x => x[1]); return n.length >= 2 ? `Les distances à zéro sont $${n[0]}$ et $${n[1]}$ : lequel des deux nombres est le plus proche de zéro, donc le plus à droite ?` : null; }],
[/Chaîne de calculs de relatifs/, () => { const c = m(/\[([^\]]+)\]/)[1]; return c ? `Commence par l'intérieur du crochet : $${c.trim()}$. Remplace chaque soustraction par l'addition de l'opposé, puis reporte le résultat.` : null; }],
[/Comparer à un nombre donné/, () => { const k = m(/strictement (inférieurs|supérieurs) à \$(-?[\d{},]+)\$/); return k[2] ? `Ici, compare chaque nombre à $${k[2]}$, un par un : coche ceux qui lui sont strictement ${k[1]} (un nombre égal à $${k[2]}$ ne compte pas), puis compte les coches.` : null; }],
[/Le plus (petit|grand) de quatre relatifs/, () => {
const ns = M[0] ? M[0].split(/\\; ; \\;/).map(x => x.trim()) : [];
if (ns.length < 2) return null;
const l = ns.map(x => `$${x}$`), liste = `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`;
return `Ici, classe ${liste} en deux groupes : les négatifs d'un côté, les positifs de l'autre. ${/petit/.test(title) ? "S'il y a plusieurs négatifs, compare leurs distances à zéro." : "S'il y a plusieurs positifs, compare-les entre eux."}`;
}]
];
},
_h5_old5N2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['two_neg', 'pos_neg_easy', 'opposites', 'opp_def', 'zero_dist', 'compare_rel']);
if (subType === 'two_neg') {
const a = this.randInt(2, 25);
const b = this.randInt(2, 25);
const ans = -(a + b);
return {
chapterId: '5N2',
tier: 1,
title: "Addition de deux nombres relatifs négatifs",
statement: `Calculer la somme de deux nombres de même signe :\n$$S = (-${a}) + (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: "On recule deux fois sur la droite graduée. Que fait-on des deux distances à zéro ?",
solution: `$$S = -(${a} + ${b}) = ${ans}$$`
};
} else if (subType === 'pos_neg_easy') {
const isPosFirst = Math.random() < 0.5;
const pos = this.randInt(5, 30);
const neg = this.randInt(2, 25);
const ans = pos - neg;
return {
chapterId: '5N2',
tier: 1,
title: "Addition d'un nombre positif et d'un nombre négatif",
statement: isPosFirst
? `Calculer la somme suivante :\n$$S = ${pos} + (-${neg})$$`
: `Calculer la somme suivante :\n$$S = (-${neg}) + ${pos}$$`,
type: "exact",
answer: String(ans),
hint1: "Ajouter un nombre négatif revient à reculer sur la droite graduée : cela équivaut à soustraire sa distance à zéro.",
solution: isPosFirst
? `$$S = ${pos} - ${neg} = ${ans}$$`
: `$$S = (-${neg}) + ${pos} = ${pos} - ${neg} = ${ans}$$`
};
} else if (subType === 'opposites') {
const forme = this.randInt(1, 4);
if (forme > 1) {
const n = this.randInt(3, 40), e = Math.random() < 0.5 ? -n : n;
let m = this.randInt(2, 30); if (m === n) m += 1;
if (Math.random() < 0.5) m = -m;
const par = (x) => (x < 0 ? `(${x})` : `${x}`);
return Object.assign({ chapterId: '5N2', tier: 1, title: "Somme de deux nombres opposés", type: "exact" }, forme === 2 ? {
statement: `Quel nombre complète cette égalité ?\n$$${par(e)} + \\ldots = 0$$`,
answer: String(-e),
hint1: "Sur la droite graduée, comment revenir à zéro ? De combien faut-il se déplacer, et dans quel sens ?",
solution: `$$${par(e)} + ${par(-e)} = 0$$\nLa somme de deux nombres opposés est égale à $0$ : le nombre cherché est l'opposé de $${e}$, c'est-à-dire $${-e}$.`
} : {
statement: `Calculer la somme suivante :\n$$S = ${par(e)} + ${par(m)} + ${par(-e)}$$`,
answer: String(m),
hint1: "On peut changer l'ordre des termes d'une somme. Deux de ces nombres ont une somme très simple : lesquels ?",
solution: `Les nombres $${e}$ et $${-e}$ sont opposés : leur somme est égale à $0$.\n$$S = 0 + ${par(m)} = ${m}$$`
});
}
const a = this.randInt(3, 40);
return {
chapterId: '5N2',
tier: 1,
title: "Somme de deux nombres opposés",
statement: `Calculer la somme suivante :\n$$S = (-${a}) + (+${a})$$`,
type: "exact",
answer: "0",
placeholder: "Ex: 0",
hint1: "Deux nombres opposés ont des signes contraires et la même distance à zéro. Leur somme est toujours nulle.",
solution: `$$(-${a}) + (+${a}) = 0$$\nLa somme de deux nombres opposés est toujours égale à $0$.`
};
} else if (subType === 'opp_def') {
const isNeg = Math.random() < 0.5;
const n = this.randInt(3, 50);
const numStr = isNeg ? `-${n}` : `+${n}`;
const ans = isNeg ? String(n) : `-${n}`;
return {
chapterId: '5N2',
tier: 1,
title: "Opposé d'un nombre relatif",
statement: `**Quel est l'opposé du nombre relatif $${numStr}$ ?**`,
type: "exact",
answer: ans,
hint1: "Deux nombres opposés ont la même distance à zéro mais des signes contraires.",
solution: `L'opposé de $${numStr}$ est **$${ans}$** car $(${numStr}) + (${ans}) = 0$.`
};
} else if (subType === 'zero_dist') {
const x = this.randInt(2, 40);
const y = x + this.randInt(1, 25);
const [p, q] = Math.random() < 0.5 ? [x, y] : [y, x];
const ans = `$-${x} > -${y}$, car $-${x}$ est le plus proche de zéro`;
const opts = this.shuffle([
ans,
`$-${x} < -${y}$, car $-${x}$ est le plus proche de zéro`,
`$-${y} > -${x}$, car $-${y}$ est le plus loin de zéro`,
`$-${x} < -${y}$, car $${x} < ${y}$`
]);
return {
chapterId: '5N2',
tier: 1,
title: "Comparaison à l'aide de la distance à zéro",
statement: `On compare les nombres négatifs $-${p}$ et $-${q}$.\n**Quelle affirmation est juste ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: "Place les deux nombres sur une droite graduée : le plus proche de zéro est-il à gauche ou à droite de l'autre ?",
solution: `Les distances à zéro sont $${x}$ et $${y}$, et $${x} < ${y}$ : $-${x}$ est le plus proche de zéro, donc le plus à droite sur la droite graduée. Ainsi, $-${x} > -${y}$.`
};
} else {
const isTwoNeg = Math.random() < 0.6;
let n1, n2;
if (isTwoNeg) {
n1 = -this.randInt(2, 35);
do { n2 = -this.randInt(2, 35); } while (n1 === n2);
} else {
n1 = -this.randInt(1, 30);
n2 = this.randInt(1, 30);
}
const maxVal = Math.max(n1, n2);
const minVal = Math.min(n1, n2);
const askMax = Math.random() < 0.5;
const target = askMax ? maxVal : minVal;
const label = askMax ? "le plus grand" : "le plus petit";
const n1Str = n1 > 0 ? `+${n1}` : `${n1}`;
const n2Str = n2 > 0 ? `+${n2}` : `${n2}`;
const targetStr = target > 0 ? `+${target}` : `${target}`;
const opts = [`$${n1Str}$`, `$${n2Str}$`];
return {
chapterId: '5N2',
tier: 1,
title: `Comparaison de nombres relatifs (${label})`,
statement: `Entre les deux nombres relatifs $${n1Str}$ et $${n2Str}$ :\n**Quel est le nombre ${label} ?**`,
type: "mcq",
options: opts,
answer: `$${targetStr}$`,
correctIndex: opts.indexOf(`$${targetStr}$`),
hint1: isTwoNeg
? "Entre deux nombres négatifs, le plus grand est celui qui est le plus proche de zéro (la plus petite distance à zéro)."
: "Tout nombre positif est toujours strictement supérieur à tout nombre négatif.",
solution: `Sur la droite graduée, $${minVal} < ${maxVal}$.\nLe nombre ${label} est donc **$${targetStr}$**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['neg_dominant', 'pos_dominant', 'sub_easy', 'trou']);
if (subType === 'neg_dominant') {
const a = this.randInt(7, 35);
const b = this.randInt(2, a - 1);
const ans = -a + b;
return {
chapterId: '5N2',
tier: 2,
title: "Addition de signes contraires (résultat négatif)",
statement: `Calculer la somme suivante :\n$$S = (-${a}) + ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Les signes sont contraires. Lequel des deux nombres, $-${a}$ ou $${b}$, est le plus loin de zéro ?`,
solution: `$$(-${a}) + ${b} = -(${a} - ${b}) = ${ans}$$`
};
} else if (subType === 'pos_dominant') {
const a = this.randInt(3, 25);
const b = a + this.randInt(3, 25);
const ans = -a + b;
return {
chapterId: '5N2',
tier: 2,
title: "Addition de signes contraires (résultat positif)",
statement: `Calculer la somme suivante :\n$$S = (-${a}) + ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Les signes sont contraires. Lequel des deux nombres, $-${a}$ ou $${b}$, est le plus loin de zéro ?`,
solution: `$$(-${a}) + ${b} = ${b} - ${a} = ${ans}$$`
};
} else if (subType === 'sub_easy') {
const a = this.randInt(2, 25);
const diff = this.randInt(3, 25);
const b = a + diff;
const ans = -diff;
return {
chapterId: '5N2',
tier: 2,
title: "Soustraction simple aboutissant à un nombre négatif",
statement: `Calculer la différence suivante :\n$$D = ${a} - ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `On part de $${a}$ et on recule de $${b}$ sur la droite graduée : de quel côté de zéro arrive-t-on ?`,
solution: `$$D = ${a} - ${b} = -(${b} - ${a}) = ${ans}$$`
};
} else {
const a = this.randInt(3, 25);
const ans = this.randInt(-15, 25);
const b = -a + ans;
return {
chapterId: '5N2',
tier: 2,
title: "Compléter une égalité avec un nombre relatif",
statement: `Trouver le nombre manquant $x$ qui vérifie l'égalité :\n$$(-${a}) + x = ${b}$$`,
type: "exact",
answer: String(ans),
hint1: "On cherche un terme d'une somme : quelle opération permet de le retrouver ?",
solution: `$$x = ${b} - (-${a}) = ${b} + ${a} = ${ans}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['sub_neg', 'sub_pos_from_neg', 'sub_two_neg', 'sum_three']);
if (subType === 'sub_neg') {
const a = this.randInt(2, 30);
const b = this.randInt(3, 30);
const ans = a + b;
return {
chapterId: '5N2',
tier: 3,
title: "Soustraction d'un nombre négatif : $a - (-b)$",
statement: `Calculer la différence suivante :\n$$D = ${a} - (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: "Soustraire un nombre relatif revient à ajouter son opposé : $a - (-b) = a + b$.",
solution: `$$D = ${a} - (-${b}) = ${a} + ${b} = ${ans}$$`
};
} else if (subType === 'sub_pos_from_neg') {
const a = this.randInt(3, 25);
const b = this.randInt(4, 25);
const ans = -a - b;
return {
chapterId: '5N2',
tier: 3,
title: "Soustraction d'un nombre positif à un négatif : $(-a) - b$",
statement: `Calculer la différence suivante :\n$$D = (-${a}) - ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Soustraire $${b}$ revient à ajouter $-${b}$ : $(-${a}) + (-${b})$.`,
solution: `$$D = (-${a}) - ${b} = (-${a}) + (-${b}) = -(${a} + ${b}) = ${ans}$$`
};
} else if (subType === 'sub_two_neg') {
const a = this.randInt(3, 30);
const b = this.randInt(3, 30);
const ans = -a + b;
return {
chapterId: '5N2',
tier: 3,
title: "Soustraction de deux nombres négatifs : $(-a) - (-b)$",
statement: `Calculer la différence suivante :\n$$D = (-${a}) - (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: `Transforme la soustraction en addition de l'opposé : $(-${a}) + (+${b})$.`,
solution: `$$D = (-${a}) - (-${b}) = (-${a}) + ${b} = ${ans}$$`
};
} else {
const a = this.randInt(2, 25);
const b = this.randInt(2, 25);
const c = this.randInt(2, 25);
const ans = -a + b - c;
return {
chapterId: '5N2',
tier: 3,
title: "Enchaînement d'additions et soustractions de relatifs",
statement: `Calculer :\n$$E = (-${a}) + ${b} - (+${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue les calculs de gauche à droite : commence par $(-${a}) + ${b} = ${-a + b}$.`,
solution: `1. Première somme : $(-${a}) + ${b} = ${-a + b}$.\n2. Soustraction finale :\n$$E = (${-a + b}) - ${c} = ${ans}$$`
};
}
} else {
const a = this.randChoice([-30, -25, -20, -15, 15, 20, 25, 30, 35, 40]);
const x1 = this.randInt(5, 22);
const x2 = this.randInt(4, 20);
const x3 = this.randInt(3, 18, [x1 - x2]);
const valCrochet = -x1 + x2 + x3;
const c = this.randChoice([-20, -15, -12, -10, 10, 12, 15, 20]);
const ans = a - valCrochet + c;
const cStr = c < 0 ? `+ (${c})` : `- (-${c})`;
const expr = `${a < 0 ? `(${a})` : a} - [(-${x1}) + ${x2} - (-${x3})] ${cStr}`;
const stepCrochet = `(-${x1}) + ${x2} + ${x3} = ${valCrochet}`;
const stepFinal = `${a < 0 ? `(${a})` : a} - (${valCrochet}) ${cStr} = ${ans}`;
return {
chapterId: '5N2',
tier: 4,
title: "Défi : Chaîne de calculs de relatifs avec crochets",
statement: `Calculer la valeur exacte de l'expression numérique :\n$$A = ${expr}$$`,
type: "exact",
answer: String(ans),
hint1: "Étape 1 : Calcule d'abord la valeur entre crochets en transformant toutes les soustractions en additions d'opposés.\nÉtape 2 : Effectue la suite d'additions de gauche à droite.",
solution: `1. Calcul de l'intérieur des crochets :\n$$${stepCrochet}$$\n2. Remplacement et calcul final :\n$$A = ${stepFinal}$$`
};
}
},
_h5_cfg5N2() {
const ADD = "**Addition de deux relatifs** : de même signe, on garde le signe et on additionne les distances à zéro ; de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.";
const SUB = "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - b = a + (\\text{opposé de } b)$.";
return {
old: [4, 3, 2, 1],
force1: /opposés|Comparaison/,
h1: [
[/Comparaison.*grand/, "Place mentalement les deux nombres sur une droite graduée : le plus grand est le plus à droite."],
[/Comparaison.*petit/, "Place mentalement les deux nombres sur une droite graduée : le plus petit est le plus à gauche."],
[/Opposé/, "L'opposé d'un nombre a la même distance à zéro, mais le signe contraire."],
[/négatifs$/, "Les deux nombres sont négatifs : le résultat garde ce signe."],
[/opposés/, "Que vaut la somme de deux nombres opposés ? Comment les reconnaît-on ?"],
[/positif et d'un nombre négatif/, "Ajouter un nombre négatif revient à reculer sur la droite graduée."],
[/résultat positif/, "Compare les distances à zéro : c'est le nombre positif qui « l'emporte »."],
[/résultat négatif/, "Compare les distances à zéro : c'est le nombre négatif qui « l'emporte »."],
[/Compléter une égalité/, "Pour trouver le terme manquant d'une somme, on soustrait le terme connu au résultat."],
[/Soustraction simple/, "Le nombre soustrait est plus grand que le premier : le résultat sera négatif."],
[/\(-a\) - b/, "Transforme la soustraction en addition de l'opposé, puis additionne deux nombres de même signe."],
[/a - \(-b\)/, "Soustraire un nombre négatif revient à ajouter son opposé, qui est positif."],
[/Enchaînement/, "Transforme chaque soustraction en addition de l'opposé, puis calcule de gauche à droite."],
[/\(-a\) - \(-b\)/, "Transforme la soustraction en addition de l'opposé avant de calculer."],
[/crochets/, "Calcule d'abord l'intérieur des crochets, puis transforme les soustractions en additions de l'opposé."]
],
h2: [
[/Comparaison/, "**Comparer des relatifs** : un nombre positif est plus grand que tout nombre négatif ; entre deux négatifs, le plus grand est celui qui a la plus petite distance à zéro."],
[/opposés/, "**Deux nombres opposés** ont la même distance à zéro et des signes contraires : sur la droite graduée, ajouter l'un puis l'autre revient à faire un aller-retour depuis l'origine."],
[/Opposé/, "**Deux nombres opposés** ont la même distance à zéro et des signes contraires (ils sont symétriques par rapport à l'origine)."],
[/Soustraction|Enchaînement|crochets/, SUB],
[/Compléter/, "Si $a + x = b$, alors $x = b - a$ (et soustraire, c'est ajouter l'opposé)."]
],
h2def: [ADD, ADD, ADD, ADD],
f: {
1: ['lire_abscisse', 'ranger_min'],
2: ['coord_lire', 'abscisse_pas', 'compter_inf'],
3: ['temperature', 'somme_regroupe', 'coord_point'],
4: ['compte', 'trou_sous', 'carre_magique']
}
};
},
_h5_gen5N2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), P = x => this._h5_p(x);
const ADD = "**Addition de deux relatifs** : de même signe, on garde le signe et on additionne les distances à zéro ; de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.";
if (fam === 'lire_abscisse' || fam === 'abscisse_pas') {
const step = fam === 'lire_abscisse' ? 1 : this.randChoice([0.5, 2, 5]);
const k = R(3, 7), start = -k * step, n = 10;
let i; do { i = R(0, n); } while (i === k || Math.abs(i - k) === 1 && fam === 'abscisse_pas');
const lab = fam === 'lire_abscisse' ? [k, k + 1] : [k, k + 2];
const val = start + i * step;
return this._h5_q({
title: fam === 'lire_abscisse' ? "Lire l'abscisse d'un point" : "Lire une abscisse (trouver le pas)",
statement: `Sur la droite graduée ci-dessous, **quelle est l'abscisse du point $A$ ?**\n${this._h5_axis(start, step, n, lab, [{ name: 'A', i }])}`,
answer: this._h5_a(val),
hint1: fam === 'lire_abscisse' ? "Repère l'origine (zéro), puis compte les graduations jusqu'au point A, en tenant compte du sens." : "Commence par trouver la valeur d'une graduation à partir des deux nombres écrits, puis compte à partir de zéro.",
hint2: "**Repérage** : sur une droite graduée, les nombres positifs sont à droite de l'origine, les négatifs à gauche ; l'abscisse d'un point est le nombre relatif qui lui correspond.",
solution: `**Étape 1** : une graduation vaut $${N(step)}$.\n**Étape 2** : le point $A$ est à $${Math.abs(i - k)}$ graduation${Math.abs(i - k) > 1 ? 's' : ''} ${i < k ? 'à gauche' : 'à droite'} de l'origine, soit à ${step === 1 || Math.abs(i - k) === 1 ? `$${N(Math.abs(val))}$` : `$${Math.abs(i - k)} \\times ${N(step)} = ${N(Math.abs(val))}$`} de zéro.\n**Conclusion** : l'abscisse de $A$ est $${N(val)}$.`,
_v: { k: '5N2.axis', start, step, i }
});
}
if (fam === 'ranger_min') {
const vals = new Set(); while (vals.size < 4) vals.add(this.randChoice([R(-15, 15), R(-150, 150) / 10]));
const L = [...vals], mx = Math.random() < 0.5;
const ans = mx ? Math.max(...L) : Math.min(...L);
return this._h5_q({
title: mx ? 'Le plus grand de quatre relatifs' : 'Le plus petit de quatre relatifs',
statement: `On considère les nombres : $${L.map(N).join(' \\; ; \\; ')}$.\n**Quel est le plus ${mx ? 'grand' : 'petit'} de ces nombres ?**`,
answer: this._h5_a(ans),
hint1: mx ? "Cherche d'abord parmi les nombres positifs (s'il y en a) : ce sont les plus grands." : "Cherche d'abord parmi les nombres négatifs (s'il y en a) : ce sont les plus petits.",
hint2: "**Comparer des relatifs** : tout positif est plus grand que tout négatif ; entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro.",
solution: `**Étape 1** : rangement dans l'ordre croissant : $${[...L].sort((a, b) => a - b).map(N).join(' < ')}$.\n**Conclusion** : le plus ${mx ? 'grand' : 'petit'} est $${N(ans)}$.`,
_v: { k: '5N2.minmax', L, mx }
});
}
if (fam === 'coord_lire') {
let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (x === 0 || y === 0 || x === y);
return this._h5_q({
title: "Lire les coordonnées d'un point",
statement: `Dans le repère ci-dessous, **quelles sont les coordonnées du point $M$ ?** (écrire sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'M', x, y }])}`,
answer: `(${x};${y})`,
hint1: "Descends (ou monte) verticalement jusqu'à l'axe horizontal pour lire l'abscisse, puis horizontalement jusqu'à l'axe vertical pour l'ordonnée.",
hint2: "**Coordonnées** : on écrit d'abord l'**abscisse** (axe horizontal), puis l'**ordonnée** (axe vertical) : $M(x ; y)$.",
solution: `**Étape 1** : abscisse (lecture sur l'axe horizontal) : $${x}$.\n**Étape 2** : ordonnée (lecture sur l'axe vertical) : $${y}$.\n**Conclusion** : $M(${x} ; ${y})$.`,
_v: { k: '5N2.coord', x, y }
});
}
if (fam === 'coord_point') {
let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (x === 0 || y === 0 || Math.abs(x) === Math.abs(y));
const cand = [[x, y], [y, x], [-x, y], [x, -y]], names = this.shuffle(['E', 'F', 'G', 'H']);
const pts = cand.map((c, i) => ({ name: names[i], x: c[0], y: c[1] }));
return this._h5_mcq({
title: 'Retrouver un point à partir de ses coordonnées',
statement: `**Quel point du repère a pour coordonnées $(${x} ; ${y})$ ?**\n${this._h5_grid(5, pts)}`,
hint1: "Le premier nombre se lit sur l'axe horizontal, le second sur l'axe vertical. Attention aux signes.",
hint2: "**Coordonnées** $(x ; y)$ : $x$ est l'abscisse (horizontal), $y$ l'ordonnée (vertical). Abscisse négative : à gauche de l'origine ; ordonnée négative : en dessous.",
solution: `On part de l'origine, on se déplace de $${x}$ horizontalement (${x > 0 ? 'vers la droite' : 'vers la gauche'}) puis de $${y}$ verticalement (${y > 0 ? 'vers le haut' : 'vers le bas'}).\n**Conclusion** : c'est le point $${names[0]}$. (Les autres points correspondent à des erreurs classiques : coordonnées inversées ou signe oublié.)`,
_v: { k: '5N2.pt', x, y, pts }
}, names[0], names.slice(1));
}
if (fam === 'compter_inf') {
let L, k, cnt;
do {
L = []; while (L.length < 6) { const v = this.randChoice([R(-12, 12), R(-99, 99) / 10]); if (!L.includes(v)) L.push(v); }
k = R(-6, 3); cnt = L.filter(v => v < k).length;
} while (cnt === L.filter(v => v < 0).length || cnt === L.filter(v => v > k).length || (k < 0 && cnt === L.filter(v => v < 0 && v > k).length));
return this._h5_q({
title: 'Comparer à un nombre donné',
statement: `Parmi les nombres $${L.map(N).join(' \\; ; \\; ')}$, **combien sont strictement inférieurs à $${N(k)}$ ?**`,
answer: String(cnt),
hint1: `Imagine la droite graduée : les nombres strictement inférieurs à $${N(k)}$ sont ceux situés à sa gauche.`,
hint2: "**Comparer des relatifs** : entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro ; tout négatif est inférieur à tout positif.",
solution: `Nombres strictement inférieurs à $${N(k)}$ : ${cnt ? L.filter(v => v < k).map(v => `$${N(v)}$`).join(', ') : 'aucun'}.\n**Conclusion** : il y en a $${cnt}$.`,
_v: { k: '5N2.cnt', L, kk: k }
});
}
if (fam === 'temperature') {
const v = R(0, 2), a = -R(2, 9), b = R(1, 7), c = R(2, 9);
if (v === 0) return this._h5_q({
title: 'Problème : écart de températures',
statement: `Un matin d'hiver, le thermomètre indique $${a}$ °C à 7 h et $${b}$ °C à 15 h.\n**De combien de degrés la température a-t-elle augmenté ?**`,
answer: String(b - a),
hint1: "L'écart entre deux valeurs se calcule par une différence : valeur d'arrivée moins valeur de départ.",
hint2: "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - (-b) = a + b$.",
solution: `**Étape 1** : écart $= ${b} - (${a})$.\n**Étape 2** : $${b} - (${a}) = ${b} + ${-a} = ${b - a}$.\n**Conclusion** : la température a augmenté de $${b - a}$ °C.`,
_v: { k: '5N2.temp', v, a, b }
});
if (v === 1) return this._h5_q({
title: 'Problème : baisse de température',
statement: `Il fait $${b}$ °C à 18 h. Pendant la nuit, la température baisse de $${b + c}$ °C.\n**Quelle température (en °C) fait-il au lever du jour ?**`,
answer: String(-c),
hint1: 'Une baisse se traduit par une soustraction (ou l\'ajout d\'un nombre négatif).',
hint2: ADD,
solution: `**Étape 1** : $${b} - ${b + c} = ${b} + (${-(b + c)})$.\n**Étape 2** : signes contraires, la distance à zéro de $${-(b + c)}$ est la plus grande : résultat négatif, $-(${b + c} - ${b}) = ${-c}$.\n**Conclusion** : il fait $${-c}$ °C.`,
_v: { k: '5N2.temp', v, a: b, b: b + c }
});
const alt = R(2, 9) * 100, prof = R(1, 9) * 10;
return this._h5_q({
title: 'Problème : altitudes',
statement: `Un randonneur est au sommet d'une colline d'altitude $${alt}$ m. Un plongeur explore une grotte sous-marine à l'altitude $${-prof}$ m (sous le niveau de la mer).\n**Quelle est la différence d'altitude entre les deux (en m) ?**`,
answer: String(alt + prof),
hint1: "Calcule la différence entre l'altitude la plus haute et la plus basse.",
hint2: "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - (-b) = a + b$.",
solution: `**Étape 1** : différence $= ${alt} - (${-prof})$.\n**Étape 2** : $= ${alt} + ${prof} = ${alt + prof}$.\n**Conclusion** : la différence d'altitude est de $${alt + prof}$ m.`,
_v: { k: '5N2.temp', v, a: -prof, b: alt }
});
}
if (fam === 'somme_regroupe') {
const L = this.shuffle([-R(2, 19), R(2, 19), -R(2, 19), R(2, 19), -R(2, 19)]);
const s = L.reduce((x, y) => x + y, 0), pos = L.filter(x => x > 0), neg = L.filter(x => x < 0);
const sp = pos.reduce((x, y) => x + y, 0), sn = neg.reduce((x, y) => x + y, 0);
const expr = L.map((x, i) => (i === 0 ? N(x) : `+ ${P(x)}`)).join(' ');
return this._h5_q({
title: 'Somme de plusieurs relatifs',
statement: `Calculer astucieusement :\n$$S = ${expr}$$`,
answer: String(s),
hint1: 'Regroupe d\'un côté les nombres positifs, de l\'autre les nombres négatifs.',
hint2: ADD,
solution: `**Étape 1** : positifs : $${pos.join(' + ')} = ${sp}$.\n**Étape 2** : négatifs : $${neg.map(P).join(' + ')} = ${sn}$.\n**Étape 3** : $S = ${sp} + ${P(sn)} = ${s}$.\n**Conclusion** : $S = ${s}$.`,
_v: { k: '5N2.sum', L }
});
}
if (fam === 'compte') {
const s = R(5, 30) * 10, d1 = R(5, 25) * 10, d2 = R(3, 20) * 10, v = R(2, 15) * 10, f = s - d1 - d2 + v;
return this._h5_q({
title: 'Problème : solde d\'un compte',
statement: `Le compte d'une association affiche un solde de $${s}$ €. On paie une facture de $${d1}$ €, puis une autre de $${d2}$ €, et on reçoit un don de $${v}$ €.\n**Quel est le nouveau solde (en €) ?** (un solde négatif s'écrit avec le signe −)`,
answer: String(f),
hint1: 'Traduis chaque opération par l\'ajout d\'un nombre relatif : dépense = nombre négatif, recette = nombre positif.',
hint2: ADD,
solution: `**Étape 1** : $${s} + (${-d1}) + (${-d2}) + ${v}$.\n**Étape 2** : dépenses : $(${-d1}) + (${-d2}) = ${-(d1 + d2)}$ ; recettes : $${s} + ${v} = ${s + v}$.\n**Étape 3** : $${s + v} + (${-(d1 + d2)}) = ${f}$.\n**Conclusion** : le nouveau solde est de $${f}$ €.`,
_v: { k: '5N2.compte', s, d1, d2, v }
});
}
if (fam === 'trou_sous') {
const a = R(-15, 15), x = R(-15, 15, [0]), b = a - x;
return this._h5_q({
title: 'Trouver le nombre manquant (soustraction)',
statement: `Quel nombre relatif $x$ vérifie l'égalité :\n$$${N(a)} - x = ${N(b)}$$`,
answer: String(x),
hint1: `On enlève $x$ à $${N(a)}$ et on obtient $${N(b)}$ : $x$ est donc l'écart entre ces deux nombres. Pense à vérifier ta réponse.`,
hint2: "Si $a - x = b$, alors $x = a - b$. **Soustraire un relatif, c'est ajouter son opposé.**",
solution: b === 0
? `**Étape 1** : on enlève $x$ à $${N(a)}$ et on obtient $0$ : $x$ est donc égal à $${N(a)}$ lui-même.\n**Vérification** : $${N(a)} - ${P(x)} = 0$.\n**Conclusion** : $x = ${x}$.`
: `**Étape 1** : $x = ${N(a)} - ${P(b)}$.\n**Étape 2** : $x = ${N(a)} + ${P(-b)} = ${x}$.\n**Vérification** : $${N(a)} - ${P(x)} = ${N(b)}$.\n**Conclusion** : $x = ${x}$.`,
_v: { k: '5N2.trou', a, b }
});
}
const base = this.randChoice([[2, 7, 6, 9, 5, 1, 4, 3, 8], [6, 1, 8, 7, 5, 3, 2, 9, 4], [4, 9, 2, 3, 5, 7, 8, 1, 6]]);
const off = this.randChoice([9, 11, 13, 15]), g = base.map(v => 2 * v - off), S = 30 - 3 * off;
const h1 = this.randChoice([0, 2, 6, 8].filter(i => g[i] !== S)), h2 = this.randChoice([1, 3, 5, 7].filter(i => Math.floor(i / 3) !== Math.floor(h1 / 3) && i % 3 !== h1 % 3));
const cell = i => (i === h1 ? '$x$' : i === h2 ? '$\\dots$' : `$${N(g[i])}$`);
const tab = `| | | |\n|:-:|:-:|:-:|\n| ${cell(0)} | ${cell(1)} | ${cell(2)} |\n| ${cell(3)} | ${cell(4)} | ${cell(5)} |\n| ${cell(6)} | ${cell(7)} | ${cell(8)} |`;
const row = Math.floor(h1 / 3), others = [0, 1, 2].map(c => row * 3 + c).filter(i => i !== h1);
const full = [0, 1, 2].map(r => [r * 3, r * 3 + 1, r * 3 + 2]).find(rw => !rw.includes(h1) && !rw.includes(h2));
return this._h5_q({
title: 'Carré magique de relatifs',
statement: `Dans ce carré magique, les sommes des nombres de chaque ligne, de chaque colonne et de chaque diagonale sont égales.\n\n${tab}\n\n**Quelle est la valeur de $x$ ?**`,
answer: String(g[h1]),
hint1: 'Commence par calculer la somme « magique » à l\'aide d\'une ligne complète, puis utilise la ligne qui contient $x$.',
hint2: ADD,
solution: `**Étape 1** : somme magique (ligne complète) : $${full.map(i => P(g[i])).join(' + ')} = ${S}$.\n**Étape 2** : sur la ligne de $x$ : $x + ${P(g[others[0]])} + ${P(g[others[1]])} = ${S}$, et $${P(g[others[0]])} + ${P(g[others[1]])} = ${g[others[0]] + g[others[1]]}$.\n**Étape 3** : ${g[others[0]] + g[others[1]] === 0 ? `les deux autres nombres de la ligne sont opposés et s'annulent, donc $x = ${S}$.` : `$x = ${S} - ${P(g[others[0]] + g[others[1]])} = ${g[h1]}$.`}\n**Conclusion** : $x = ${g[h1]}$.`,
_v: { k: '5N2.magic', g: g.map((v, i) => (i === h1 || i === h2 ? null : v)), h1 }
});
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
erreur_5N2() {
const cas = rnd(1, 5);
if (cas <= 3) {
const p = rnd(7, 15), t = rnd(2, 5), u = [3, 4, 5, 6, 7, 8, 9].filter((x) => x !== p - t)[rnd(0, 5)], k = p - t;
const contraires = `Les signes de $-${p}$ et de $+${t}$ sont contraires : on soustrait les distances à zéro, $-${p} + ${t} = -${k}$.`;
const base = { type: 'calcul', intro: calculDe(), demande: NOMBRE };
if (cas === 1) {
return Object.assign(base, {
sujet: 'additionner des relatifs', fausse: 2, lignes: [`$-${p} + ${t} - ${u}$`, `$= -${p + t} - ${u}$`, `$= -${p + t + u}$`],
pourquoi: contraires, correction: `$-${k} - ${u} = -${k + u}$.`, reponse: -k - u,
indice: 'Place chaque étape sur une droite graduée.', indice2: 'Partir d\'un nombre négatif et avancer vers la droite : s\'éloigne-t-on de zéro ?'
});
}
if (cas === 2) {
return Object.assign(base, {
sujet: 'additionner des relatifs', fausse: 4, lignes: [`$-${p} + ${t} + (-${u})$`, `$= -${p} + ${t} - ${u}$`, `$= -${k} - ${u}$`, `$= ${u - k}$`],
pourquoi: `On part de $-${k}$ et on recule encore de $${u}$ : on s'éloigne de zéro, $-${k} - ${u} = -${k + u}$.`, correction: `$-${k} - ${u} = -${k + u}$.`, reponse: -k - u,
indice: 'Place chaque étape sur une droite graduée.', indice2: 'Quand on enlève un nombre positif, dans quel sens va-t-on ?'
});
}
return Object.assign(base, {
sujet: 'soustraire un relatif', fausse: 3, lignes: [`$-${p} + ${t} - (-${u})$`, `$= -${k} - (-${u})$`, `$= -${k} - ${u}$`, `$= -${k + u}$`],
pourquoi: `Soustraire $-${u}$, c'est ajouter son opposé : $- (-${u}) = + ${u}$.`, correction: `$-${k} + ${u} = ${u - k}$.`, reponse: u - k,
indice: 'Que devient une soustraction quand on la remplace par une addition ?', indice2: 'Soustraire un nombre revient à ajouter son opposé.'
});
}
const a = rnd(6, 15), b = rnd(2, 5), c = rnd(3, 9);
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'additionner des relatifs', intro: calculDe(), fausse: 3,
lignes: [`$-${a} + ${b} - (-${c})$`, `$= -${a} + ${b} + ${c}$`, `$= -${a + b} + ${c}$`, `$= ${c - a - b}$`],
pourquoi: `Les signes de $-${a}$ et de $+${b}$ sont contraires : on soustrait les distances à zéro, $-${a} + ${b} = -${a - b}$.`,
correction: `$-${a - b} + ${c} = ${c - a + b}$.`,
demande: NOMBRE, reponse: c - a + b,
indice: 'Place chaque étape sur une droite graduée.', indice2: 'Partir de $-' + a + '$ et avancer vers la droite : le résultat est-il plus grand ou plus petit ?'
};
}
return {
type: 'calcul', sujet: 'soustraire un relatif', intro: calculDe(), fausse: 2,
lignes: [`$${b} - (-${c}) - ${a}$`, `$= ${b} - ${c} - ${a}$`, `$= ${b - c} - ${a}$`, `$= ${b - c - a}$`],
pourquoi: `Soustraire $-${c}$, c'est ajouter son opposé : $- (-${c}) = + ${c}$.`,
correction: `$${b} + ${c} - ${a} = ${b + c - a}$.`,
demande: NOMBRE, reponse: b + c - a,
indice: 'Que devient une soustraction quand on la remplace par une addition ?', indice2: 'Soustraire un nombre revient à ajouter son opposé.'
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
const par = G.atelier.par;
const plus = G.atelier.plus;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const ligne = G.atelierFigures.ligne;
const repere = G.atelierFigures.repere;
const va = Math.abs;
const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const sg = (x) => `(${x > 0 ? '+' : ''}${nb(x)})`;
const s = (l) => l.reduce((x, y) => x + y, 0);
const v = (x) => (Math.round(x * 100) / 100 === 0 ? '0' : Math.round(x * 100) / 100);
const lus = (q) => (q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').match(/\$+[^$]+\$+/g) || []).join(' ').replace(/\{,\}/g, '.').match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
const axe = (a, b, u, ecrits) => fleche([(a - 0.6) * u, 0], [(b + 0.8) * u, 0])
+ suite(a, b).map((x) => L(x * u, -6, x * u, 6, { w: x ? 1.4 : 2.6 }) + (ecrits.includes(x) ? T(x * u, 25, x, { t: 14 }) : '')).join('');
const DIST = 'Tu as additionné les distances à zéro. On ne les additionne que si les deux nombres ont le même signe.';
const SIGNE = 'La distance à zéro est bonne, mais pas le signe. Quel nombre est le plus loin de zéro ? C\'est lui qui donne son signe.';
const contraires = (a, b) => [{ a: [v(va(a) + va(b)), v(-va(a) - va(b))], m: DIST }, { a: v(-a - b), m: SIGNE }];
const negatifs = (a, b) => [
{ a: v(-a - b), m: 'La distance à zéro est bonne. Mais on part à gauche de zéro et on recule encore : de quel côté arrive-t-on ?' },
{ a: [v(va(a) - va(b)), v(va(b) - va(a))], m: 'Tu as soustrait les distances à zéro. On recule deux fois dans le même sens : elles s\'ajoutent.' }
];
const moinsNeg = (a, b) => [
{ a: v(a + b), m: `Tu as ajouté $${nb(b)}$. Soustraire un nombre, c'est ajouter son opposé, et l'opposé de $${nb(b)}$ est positif.` },
{ a: v(-a - b), m: 'As-tu changé le signe du premier nombre ? Quand on ajoute l\'opposé, seul le deuxième nombre change de signe.' },
{ a: v(b - a), m: 'La distance à zéro est bonne, mais pas le signe. Écris l\'addition de l\'opposé, puis place le premier nombre sur une droite graduée.' }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5N2(q) {
const N = lus(q), [a, b, c] = N, t = q.title;
const autre = (f) => String(f.a) !== String(q.answer);
if (/^Addition d'un nombre positif|^Addition de signes contraires/.test(t)) return contraires(a, b);
if (/^Addition de deux n/.test(t)) return negatifs(a, b);
if (/^Corriger l'erreur/.test(t)) return [{ a: v(N[N.length - 1]), m: 'C\'est le résultat du travail qui contient l\'erreur. Trouve la ligne fausse, corrige-la, puis refais la suite du calcul.' }];
if (/^Trouver l'erreur/.test(t)) {
return [{ a: '1', m: 'La ligne 1 est le calcul de départ : l\'erreur vient après. Compare chaque ligne avec celle qui la précède.' },
{ a: ['2', '3', '4', '5'].filter((x) => x !== String(q.answer)), m: 'Calcule la valeur de chaque ligne, à partir de la ligne 1. La première qui change de valeur est la première ligne fausse.' }];
}
switch (t) {
case 'Comparaison de nombres relatifs (le plus grand)': case 'Comparaison de nombres relatifs (le plus petit)':
return [{ a: /./, m: a < 0 && b < 0 ? 'Les deux nombres sont négatifs : sur la droite graduée, le plus loin de zéro est le plus à gauche. L\'ordre est inversé.' : 'Un nombre négatif est à gauche de zéro, un nombre positif est à droite. Le plus petit est toujours le plus à gauche.' }];
case 'Comparaison à l\'aide de la distance à zéro':
return [{ a: /loin/, m: 'Ce nombre est bien le plus loin de zéro. Mais à gauche de zéro, plus on s\'éloigne, plus les nombres sont petits.' },
{ a: /proche/, m: 'La raison est juste, mais regarde le sens du signe : de deux nombres négatifs, le plus proche de zéro est le plus à droite.' },
{ a: /./, m: 'Les distances à zéro sont bien comparées. Mais pour deux nombres négatifs, l\'ordre est l\'inverse de celui des distances à zéro.' }];
case 'Le plus petit de quatre relatifs': case 'Le plus grand de quatre relatifs': {
const g = /grand/.test(t), mx = Math.max(...N), mn = Math.min(...N);
return [
{ a: v(g ? mn : mx), m: `C'est le plus ${g ? 'petit' : 'grand'} des quatre nombres. Relis la question.` },
{ a: N.filter((x) => x !== mx && x !== mn).map(v), m: g
? 'Un autre nombre de la liste est plus à droite sur la droite graduée. Entre deux nombres négatifs, le plus grand est le plus proche de zéro.'
: 'Un autre nombre de la liste est plus à gauche sur la droite graduée. Entre deux nombres négatifs, le plus petit est le plus loin de zéro.' }
];
}
case 'Lire l\'abscisse d\'un point': {
const k = Number(q.answer);
return [{ a: v(-k), m: 'Le nombre de graduations est bon, mais pas le côté : à gauche de zéro, les nombres sont négatifs ; à droite, ils sont positifs.' },
{ a: v(k + Math.sign(k)), m: 'As-tu compté le trait du zéro ? On compte les intervalles : le premier trait après zéro vaut déjà une unité.' }];
}
case 'Lire une abscisse (trouver le pas)': {
const e = [...q.statement.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => Number(m[1].replace('−', '-').replace(',', '.'))).filter((x) => x), k = Number(String(q.answer).replace(',', '.')), p = e[0] / 2;
return p ? [
{ a: v(-k), m: 'La distance à zéro est bonne, mais pas le côté : à gauche de zéro, les nombres sont négatifs ; à droite, ils sont positifs.' },
{ a: [v(k / p), v(-k / p)], m: 'Tu as compté les graduations. Cherche ensuite ce que vaut une seule graduation : ici, ce n\'est pas $1$.' },
...(p === 0.5 ? [] : [{ a: [v(2 * k), v(-2 * k)], m: 'Entre les deux nombres écrits sur la droite, il y a deux intervalles : une graduation vaut la moitié de cet écart.' }])
] : [];
}
case 'Opposé d\'un nombre relatif':
return [{ a: v(a), m: 'C\'est le nombre de départ. Son opposé est à la même distance de zéro, mais de l\'autre côté.' }];
case 'Somme de deux nombres opposés':
if (/ldots/.test(q.statement)) {
return [{ a: v(a), m: 'Ajouter ce nombre éloigne encore plus de zéro. Pour revenir à zéro, dans quel sens faut-il aller ?' },
{ a: '0', m: 'Ajouter $0$ ne change rien : la somme resterait égale au nombre de départ.' }];
}
return N.length > 2
? [{ a: '0', m: 'Les deux nombres opposés s\'annulent bien. Mais il y a un troisième terme dans la somme.' }, { a: [v(2 * a + b), v(2 * c + b)], m: 'As-tu additionné les distances à zéro du premier et du dernier nombre ? Leurs signes sont contraires.' }]
: [{ a: [v(2 * a), v(-2 * a)], m: DIST }, { a: [v(a), v(-a)], m: 'Pars du premier nombre sur la droite graduée et avance du second. À quel endroit arrives-tu ?' }];
case 'Comparer à un nombre donné': {
const k = N[N.length - 1], l = N.slice(0, -1), faux = l.filter((x) => (x < 0 && k < 0 ? x > k : x < k)).length;
return [{ a: v(l.filter((x) => x > k).length), m: 'C\'est ce qu\'on obtient en comptant les nombres supérieurs. Relis le mot « inférieurs », puis compte ceux qui sont à gauche.' },
...(k < 0 ? [{ a: v(faux), m: 'C\'est ce qu\'on obtient en rangeant les nombres négatifs comme les positifs. À gauche de zéro, le plus loin de zéro est le plus petit.' }] : []),
{ a: v(l.filter((x) => x < 0).length), m: 'C\'est le nombre de nombres négatifs dans la liste. Compare chacun d\'eux au nombre donné.' }].filter(autre);
}
case 'Compléter une égalité avec un nombre relatif':
return [{ a: v(b + a), m: 'Tu as ajouté les deux nombres. Pour trouver un terme manquant, on soustrait le terme connu au résultat.' },
{ a: v(a - b), m: 'Remplace le nombre manquant par ta réponse : trouves-tu bien le résultat écrit à droite ? Vérifie le signe.' }];
case 'Soustraction simple aboutissant à un nombre négatif':
return [{ a: v(b - a), m: 'Tu as soustrait dans l\'autre ordre. Ici, on enlève plus que ce qu\'on a : de quel côté de zéro arrive-t-on ?' },
{ a: [v(a + b), v(-a - b)], m: 'Tu as additionné les deux nombres. On part du premier et on recule du second.' }];
case 'Soustraction d\'un nombre positif à un négatif : $(-a) - b$':
return [{ a: v(va(a) + b), m: 'La distance à zéro est bonne. Mais on part à gauche de zéro et on recule encore : quel est le signe du résultat ?' },
{ a: [v(a + b), v(-a - b)], m: 'Tu as avancé au lieu de reculer. Soustraire un nombre positif, c\'est aller vers la gauche.' }];
case 'Soustraction d\'un nombre négatif : $a - (-b)$': case 'Soustraction de deux nombres négatifs : $(-a) - (-b)$': case 'Soustraction de nombres relatifs':
return moinsNeg(a, b);
case 'Enchaînement d\'additions et soustractions de relatifs':
return [{ a: v(a + b), m: 'C\'est le résultat de la première opération. Il reste à soustraire le dernier nombre.' },
{ a: v(a + b + c), m: 'Tu as ajouté le dernier nombre. Soustraire un nombre positif, c\'est ajouter son opposé, qui est négatif.' },
{ a: v(a - b - c), m: 'As-tu additionné les distances à zéro des deux premiers nombres ? Leurs signes sont contraires.' },
{ a: v(-a - b - c), m: 'Vérifie le signe de la première somme : c\'est celui du nombre le plus loin de zéro.' }];
case 'Somme de plusieurs relatifs': {
const p = s(N.filter((x) => x > 0)), n = s(N.filter((x) => x < 0));
return [{ a: v(p - n), m: 'Tu as additionné toutes les distances à zéro, sans tenir compte des signes $-$.' }, { a: v(-p - n), m: SIGNE },
{ a: [v(p), v(n)], m: 'Tu n\'as pris que les nombres d\'un seul signe. Il reste à réunir la somme des positifs et celle des négatifs.' }];
}
case 'Retrouver un point à partir de ses coordonnées': {
const P = {}; for (const m of q.statement.matchAll(/point (\w), (\d+) vers la (\w+) et (\d+) vers le (\w+)/g)) P[m[1]] = [(m[3] === 'gauche' ? -1 : 1) * m[2], (m[5] === 'bas' ? -1 : 1) * m[4]];
return Object.keys(P).filter((k) => P[k][0] !== a || P[k][1] !== b).map((k) => ({ a: k, m: P[k][0] === b && P[k][1] === a
? 'Tu as échangé les deux coordonnées. Le premier nombre se lit sur l\'axe horizontal, le second sur l\'axe vertical.'
: P[k][0] === -a ? 'Vérifie le premier nombre : s\'il est négatif, le point est à gauche de l\'origine ; s\'il est positif, à droite.' : 'Vérifie le second nombre : s\'il est négatif, le point est en dessous de l\'origine ; s\'il est positif, au-dessus.' }))
.concat([{ a: /./, m: 'Pars de l\'origine. Le premier nombre dit de combien aller à gauche ou à droite, le second de combien descendre ou monter.' }]);
}
case 'Problème : baisse de température':
return [{ a: v(a + b), m: 'Tu as ajouté les degrés. La température baisse : on descend sur le thermomètre.' }, { a: v(b - a), m: 'Le nombre de degrés est bon, mais la température passe en dessous de zéro.' }];
case 'Problème : écart de températures': case 'Problème : altitudes': {
const [h, l] = [Math.max(a, b), Math.min(a, b)], d = /altitudes/.test(t);
return [{ a: [v(h + l), v(-h - l)], m: `Tu as soustrait les distances à zéro. Les deux ${d ? 'altitudes' : 'températures'} sont de part et d'autre de zéro : il faut d'abord aller jusqu'à zéro, puis continuer.` },
{ a: v(l - h), m: d ? 'La distance est bonne, mais une différence d\'altitude se compte du plus haut au plus bas : elle est positive.' : 'Le nombre de degrés est bon, mais la température a augmenté : on calcule arrivée moins départ.' }];
}
case 'Trouver le nombre manquant (soustraction)':
return [{ a: v(b - a), m: 'La distance à zéro est bonne, mais pas le signe. Remplace $x$ par ta réponse et effectue la soustraction pour vérifier.' },
{ a: [v(a + b), v(-a - b)], m: 'As-tu additionné les deux nombres connus ? On cherche ce qu\'il faut enlever au premier pour obtenir le second.' }];
case 'Carré magique de relatifs': {
const R = [...q.statement.matchAll(/^\| (.+) \| (.+) \| (.+) \|$/gm)].map((m) => m.slice(1).map((x) => (/x/.test(x) ? 'x' : /dots/.test(x) ? '?' : Number(x.replace(/\$/g, ''))))), plein = R.find((l) => l.every((x) => typeof x === 'number')), lx = R.find((l) => l.includes('x'));
if (!plein || !lx) return [];
const S = s(plein), o = s(lx.filter((x) => typeof x === 'number'));
return [{ a: v(S), m: 'C\'est la somme commune à toutes les lignes. Il reste à enlever les deux autres nombres de la ligne qui contient $x$.' },
{ a: v(S + o), m: 'Tu as ajouté les deux autres nombres de la ligne à la somme commune. Pour trouver un terme manquant, on soustrait.' },
{ a: v(o - S), m: 'La distance à zéro est bonne, mais pas le signe. Additionne les trois nombres de la ligne pour vérifier.' }].filter(autre);
}
case 'Problème : solde d\'un compte': {
const d = N[3];
return [{ a: v(a - b - c), m: 'As-tu compté le don ? C\'est une recette : elle s\'ajoute au solde.' }, { a: v(a - b - c - d), m: 'Tu as retiré le don. Un don reçu est une recette : il s\'ajoute au solde.' },
{ a: v(b + c - a - d), m: 'Le montant est bon. Compare les dépenses à l\'argent disponible : le compte est-il à découvert ?' }, { a: v(a - b + d), m: 'As-tu oublié la deuxième facture ? Relis toutes les opérations de l\'énoncé, une par une.' }];
}
case 'Défi : Chaîne de calculs de relatifs avec crochets': {
const [x, y, z, w, k] = N, dans = y + z - w, fin = /\] - \(/.test(q.statement) ? -k : k;
return [{ a: v(x - (y + z + w) + fin), m: 'Dans les crochets, le dernier nombre est négatif et on le soustrait : cela revient à ajouter son opposé.' },
{ a: v(x + dans + fin), m: 'Tu as ajouté le résultat des crochets. Il y a un signe $-$ devant : on le soustrait.' },
{ a: v(x - y + z - w + fin), m: 'As-tu enlevé les crochets trop tôt ? Calcule d\'abord tout leur contenu, puis soustrais le résultat.' },
{ a: v(x - dans), m: 'Il manque le dernier terme, après les crochets.' }, { a: v(x - dans - fin), m: 'Vérifie le dernier terme : que devient-il quand on enlève ses parenthèses ?' }];
}
default: return [];
}
},
familles_5N2() {
return {
1: [
() => {
const p = pick([1, 1, 2]), g = 5 * p, haut = 2 * g, bas = p === 1 ? -20 : -30, x = cherche(() => p * rnd(bas / p + (p === 1 ? 1 : 3), haut / p - 1), (y) => y % g !== 0 && (y < 0 || Math.random() < 0.3));
const Y = (y) => -y / p * (p === 1 ? 7.6 : 9), n = Math.floor(x / g) * g, d = (x - n) / p, prochain = x < 0 ? n + g : n; let S = rect(-5, Y(x), 10, Y(bas) - Y(x) + 6, { fond: C.rouge, f: 0.85, w: 0 }) + rect(-5, Y(haut) - 8, 10, Y(bas) - Y(haut) + 14, { w: 1.4 });
for (let y = bas; y <= haut; y += p) S += L(y % g ? 9 : 7, Y(y), y % g ? 15 : 20, Y(y), { w: y ? 1.4 : 2.4 }) + (y % g ? '' : T(28, Y(y) + 5, y, { a: 'start', t: 14 }));
return exo({
title: 'Lire un thermomètre', skill: 'Lire un nombre relatif sur une graduation',
statement: `Quelle température indique ce thermomètre, en °C ?${fig(`Thermomètre gradué de ${txt(bas)} à ${txt(haut)}, un nombre écrit tous les ${g} degrés, cinq intervalles entre deux nombres écrits. Le liquide monte jusqu'à ${d} ${pl(d, 'intervalle')} au-dessus de ${txt(n)}.`, S)}`, answer: String(x),
hint1: 'Entre deux nombres écrits, combien y a-t-il d\'intervalles ? Combien de degrés vaut chacun ?', hint2: `Un intervalle vaut $${p}$ ${pl(p, 'degré')}. Pars de $${prochain}$ et ${x < 0 ? 'descends' : 'monte'}.`,
solution: `Entre deux nombres écrits, il y a $5$ intervalles pour $${g}$ degrés : un intervalle vaut $${p}$ ${pl(p, 'degré')}.\n\n${x < 0 ? `Le liquide s'arrête en dessous de $${prochain}$, à $${5 - d}$ ${pl(5 - d, 'intervalle')} : $${prochain} - ${(5 - d) * p} = ${x}$.` : `Le liquide s'arrête à $${d}$ ${pl(d, 'intervalle')} au-dessus de $${n}$ : $${n} + ${d * p} = ${x}$.`}\n\nIl fait $${x}$ °C.`,
fautes: [
...(x < 0 && prochain ? [{ a: v(prochain + (5 - d) * p), m: 'Tu as compté en montant. En dessous de zéro, plus on descend, plus on s\'éloigne de zéro.' }] : []),
...(x < 0 ? [{ a: v(n - d * p), m: `Le liquide est au-dessus de $${n}$, pas en dessous. Entre quels nombres écrits s'arrête-t-il ?` }] : []),
{ a: v(-x), m: 'Regarde de quel côté de zéro le liquide s\'arrête : c\'est ce qui donne le signe.' },
...(p === 2 ? [{ a: v(x < 0 ? prochain - (5 - d) : n + d), m: 'Un intervalle ne vaut pas $1$ degré ici : il y a $5$ intervalles entre deux nombres écrits.' }] : [])
]
});
},
() => {
const [d, m] = cherche(() => [rnd(-4, 6), rnd(3, 9) * pick([1, -1])], ([x, y]) => x && x + y >= -4 && x + y <= 7 && (x * (x + y) < 0 || (Math.random() < 0.15 && x < 0))), f = d + m, h = 19; let S = '';
for (let i = -4; i <= 7; i++) S += rect(0, -i * h, 60, h, { w: 1.2, fond: i === d ? C.bleu : undefined, f: 0.45 }) + T(-10, -i * h + 14, i, { a: 'end', t: 13 });
S += L(-34, h, 78, h, { w: 2.6 }) + T(84, h - 1, 'sol', { a: 'start', t: 13, c: C.gris }) + T(30, -d * h + 14, 'cabine', { t: 12, h: 1 });
const mot = m > 0 ? 'monte' : 'descend';
return exo({
title: 'Trajet en ascenseur', skill: 'Ajouter un nombre relatif dans une situation concrète',
statement: `La figure montre où se trouve la cabine d'un ascenseur.${fig(`Immeuble dont les étages vont de −4 à 7. La cabine est à l'étage ${txt(d)}.`, S)}Elle ${mot} de $${va(m)}$ étages. À quel étage arrive-t-elle ?`, answer: String(f),
hint1: 'Lis d\'abord l\'étage de départ. Dans quel sens va la cabine ?', hint2: d * f < 0 ? `De l'étage $${d}$ à l'étage $0$, il y a $${va(d)}$ ${pl(d, 'étage')}. Combien en reste-t-il ?` : `Elle part de l'étage $${d}$ et ${mot} de $${va(m)}$ étages : passe-t-elle par le niveau $0$ ?`,
solution: `La cabine part de l'étage $${d}$ et ${mot} de $${va(m)}$ étages :\n$$${d} ${plus(m)} = ${f}$$\n\nElle arrive à l'étage $${f}$.${d * f < 0 ? ` On vérifie : $${va(d)}$ ${pl(d, 'étage')} jusqu'au niveau $0$, puis encore $${va(f)}$.` : ''}`,
fautes: [{ a: v(d - m), m: `La cabine ${mot} : tu es allé dans l'autre sens.` }, { a: v(f - Math.sign(m)), m: 'As-tu compté l\'étage de départ ? Le premier étage parcouru mène déjà au suivant.' }, { a: v(-f), m: 'Regarde le numéro écrit sur la figure à l\'arrivée : est-on au-dessus ou en dessous du niveau $0$ ?' },
...(d < 0 && m > 0 ? [{ a: v(m - d), m: 'Tu as ajouté le numéro de l\'étage et le nombre d\'étages parcourus sans regarder les signes. Suis le trajet sur la figure.' }] : [])]
});
},
() => {
const [a, b] = cherche(() => [rnd(-7, 7), rnd(3, 11) * pick([1, -1])], ([x, y]) => { const z = x + y; return va(x) > 1 && va(z) > 1 && va(z) <= 7 && va(z) !== va(y) && va(z) !== va(x) && va(x) !== va(y) && (x < 0 || y < 0); }), c = a + b, u = 20;
const S = axe(-7, 7, u, [-5, 0, 5]) + point([a * u, 0], C.bleu) + point([c * u, 0], C.bleu) + fleche([a * u, -20], [c * u, -20], { c: C.bleu }) + T(a * u, -30, 'départ', { c: C.bleu, t: 13 }), sens = b > 0 ? 'droite' : 'gauche';
return qcm({
title: 'Addition lue sur une droite graduée', skill: 'Relier un déplacement et une addition de relatifs',
statement: `Quelle addition correspond à ce déplacement ?${fig(`Droite graduée de 1 en 1, de −7 à 7. Une flèche part de ${txt(a)} et arrive à ${txt(c)}.`, S)}`,
bon: `$${sg(a)} + ${sg(b)}$`,
faux: melange([[`$${sg(a)} + ${sg(-b)}$`, 'Le départ et la longueur sont bons. Mais avancer vers la droite, c\'est ajouter un nombre positif ; reculer vers la gauche, un nombre négatif.'],
[`$${sg(a)} + ${sg(c)}$`, 'Le second nombre doit dire de combien on se déplace, et non l\'endroit où l\'on arrive.'],
[`$${sg(c)} + ${sg(-b)}$`, 'C\'est le déplacement inverse. Regarde où commence la flèche, et où est sa pointe.'],
[`$${sg(-a)} + ${sg(b)}$`, 'Relis l\'abscisse du départ : est-elle à gauche ou à droite de zéro ?']]),
hint1: 'Une addition se lit ainsi : point de départ, puis déplacement.', hint2: `La flèche part de $${a}$. De combien de graduations avance-t-elle, et dans quel sens ?`,
solution: `La flèche part de $${a}$ et parcourt $${va(b)}$ graduations vers la ${sens} : on ajoute $${b}$.\n\n$${sg(a)} + ${sg(b)} = ${c}$, et la flèche arrive bien à $${c}$.`
});
},
() => {
const [a, b] = cherche(() => [rnd(2, 19), rnd(2, 19)], ([x, y]) => x < y), e = rnd(1, 9), [i, j] = cherche(() => [rnd(2, 9), rnd(11, 89)], ([x, y]) => y % 10 && y < 10 * x), k = rnd(5, 40), l = rnd(1, 9), m = rnd(2, 30), n = rnd(3, 30), o = rnd(1, 8);
const P = [[-a, -b, `$-${a}$ est plus proche de zéro que $-${b}$, donc plus à droite`], [-(e + i / 10), -(e + j / 100), `les distances à zéro sont $${nb(e + i / 10)}$ et $${nb(e + j / 100)}$ : la plus grande donne le nombre le plus petit`],
[l / 10, -k, 'un nombre strictement positif est plus grand que tout nombre strictement négatif'], [0, -m, 'zéro est plus grand que tout nombre strictement négatif'], [-(n + o / 10), -n, `$-${n}$ est plus proche de zéro que $-${nb(n + o / 10)}$`]];
const props = cherche(() => tire(P, 4).map(([x, y, p]) => { const [g, d] = Math.random() < 0.5 ? [x, y] : [y, x], sup = Math.random() < 0.5; return { t: `$${nb(g)} ${sup ? '>' : '<'} ${nb(d)}$`, v: sup ? g > d : g < d, p: `${p[0].toUpperCase()}${p.slice(1)}.` }; }), (r) => r.some((x) => x.v) && r.some((x) => !x.v));
return multi({
titre: 'Comparaisons de relatifs à juger', competence: 'Comparer deux nombres relatifs', sujet: 'Juger chaque comparaison, en imaginant les deux nombres sur une droite graduée.', question: 'Quelles comparaisons sont justes ?', propositions: props,
indice: 'Le plus petit de deux nombres est celui qui est le plus à gauche.', indice2: 'Entre deux nombres négatifs, le plus petit est celui qui est le plus loin de zéro.'
});
}
],
2: [
() => {
const k = (x) => cherche(() => [rnd(12, 95), rnd(12, 95)], ([p, q]) => (x ? p > q + 4 : q > p + 4)), T0 = Math.random() < 0.5, [a, b] = k(T0), [c, d] = k(Math.random() < 0.5), [e, f] = k(Math.random() < 0.5), g = rnd(12, 60), h = rnd(12, 60);
const P = [
{ t: `$(-${a}) + ${b}$`, v: a > b, p: `${a > b ? `$-${a}$` : `$${b}$`} est le plus loin de zéro : il donne son signe.` },
{ t: `$${c} - ${d}$`, v: d > c, p: d > c ? 'On enlève plus que ce qu\'on a.' : 'On enlève moins que ce qu\'on a.' },
{ t: `$(-${e}) - (-${f})$`, v: e > f, p: `C'est $(-${e}) + ${f}$ : le plus loin de zéro est ${e > f ? `$-${e}$` : `$${f}$`}.` },
{ t: `$${g} - (-${h})$`, v: false, p: `C'est $${g} + ${h}$, une somme de deux nombres positifs.` },
{ t: `$(-${h}) - ${g}$`, v: true, p: `C'est $(-${h}) + (-${g})$ : on recule deux fois.` }];
return multi({
titre: 'Signe d\'un résultat, sans calculer', competence: 'Prévoir le signe d\'une somme ou d\'une différence', sujet: 'Ne pas effectuer les calculs : chercher seulement de quel côté de zéro on arrive.', question: 'Quels résultats sont strictement négatifs ?',
propositions: cherche(() => tire(P, 4), (l) => l.some((x) => x.v) && l.some((x) => !x.v)), indice: 'Remplace d\'abord chaque soustraction par l\'addition de l\'opposé.', indice2: 'Quand les signes sont contraires, le nombre le plus loin de zéro donne son signe au résultat.'
});
},
() => {
const [a, b] = cherche(() => [rnd(-8, 8) * 5, rnd(-8, 8) * 5], ([x, y]) => x && y && va(x) !== va(y) && va(x) !== 2 * va(y) && (x < 0 || y < 0)), p = prenom(), d = b - a;
return exo({
title: 'Points gagnés ou perdus dans une manche', skill: 'Calculer une variation',
statement: `Voici le score ${p.de} dans un jeu, avant et après la dernière manche.${tableau([['Avant la manche', 'Après la manche'], [`$${a}$`, `$${b}$`]])}Combien de points ${p.nom} a-t-${p.il} marqués pendant cette manche ? *Écrire un nombre négatif si des points ont été perdus.*`, answer: String(d),
hint1: `Le score est-il monté ou descendu ? Imagine $${a}$ et $${b}$ sur une droite graduée.`, hint2: `Une variation se calcule ainsi : valeur d'arrivée moins valeur de départ, donc $${b} - ${par(a)}$.`,
solution: `La variation est la valeur d'arrivée moins la valeur de départ :\n$$${b} - ${par(a)} = ${b} ${plus(-a)} = ${d}$$\n\n${p.nom} a ${d > 0 ? 'gagné' : 'perdu'} $${va(d)}$ points. On vérifie : $${a} ${plus(d)} = ${b}$.`,
fautes: [{ a: v(-d), m: 'La distance est bonne, mais pas le signe : on compte de « avant » vers « après ». Le score a-t-il monté ou descendu ?' },
{ a: [v(a + b), v(-a - b)], m: a * b < 0 ? 'Les deux scores sont de part et d\'autre de zéro. Pour passer de l\'un à l\'autre, il faut d\'abord aller jusqu\'à zéro, puis continuer.' : 'Tu as additionné les deux scores. On cherche ce qui fait passer de l\'un à l\'autre.' }, { a: v(b), m: 'C\'est le score après la manche. On demande les points marqués pendant la manche.' }]
});
},
() => {
const a = rnd(3, 9), b = cherche(() => rnd(2, 12), (x) => x !== a), k = rnd(0, 2), p = prenom(), e = pick([
{ u: 'degrés', x: [`Il fait $-${a}$ °C à l'aube. La température monte ensuite de $${b}$ degrés. Quelle température fait-il alors ?`, `Il faisait $-${a}$ °C ce matin. Il fait $${b}$ °C maintenant. De combien de degrés la température a-t-elle augmenté ?`, `La température vient de monter de $${b}$ degrés. Il fait maintenant $-${a}$ °C. Quelle température faisait-il avant ?`] },
{ u: 'points', x: [`${p.nom} a un score de $-${a}$. Puis ${p.il} gagne $${b}$ points. Quel est son nouveau score ?`, `${p.nom} avait un score de $-${a}$. Son score est maintenant de $${b}$. Combien de points a-t-${p.il} gagnés ?`, `${p.nom} vient de gagner $${b}$ points. Son score est maintenant de $-${a}$. Quel était son score avant ?`] },
{ u: 'mètres', x: [`Un drone sous-marin est à l'altitude $-${a}$ m. Il remonte de $${b}$ m. À quelle altitude arrive-t-il ?`, `Un oiseau vole à l'altitude $${b}$ m, juste au-dessus d'un poisson qui nage à l'altitude $-${a}$ m. Quelle distance les sépare ?`, `Un sous-marin vient de remonter de $${b}$ m. Il est maintenant à l'altitude $-${a}$ m. À quelle altitude était-il avant ?`] }
].filter((x) => k || x.u !== 'mètres')), X = [`$(-${a}) + ${b}$`, `$${b} - (-${a})$`, `$(-${a}) - ${b}$`];
const M = ['Ce calcul part du nombre négatif et avance. Dans l\'énoncé, ce nombre est-il le point de départ d\'une hausse ?', 'Ce calcul donne l\'écart entre les deux nombres. L\'énoncé donne-t-il vraiment le début et la fin ?', 'Ce calcul part du nombre négatif et recule encore. Est-ce ce que demande l\'énoncé ?'];
return qcm({
title: 'Choisir le bon calcul de relatifs', skill: 'Traduire une situation par une addition ou une soustraction', statement: `${e.x[k]}\n\nQuel calcul répond à la question ?`, bon: X[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [X[i], M[i]]),
hint1: 'Que cherche-t-on : la valeur du début, celle de la fin, ou ce qui les sépare ?', hint2: ['On connaît le début et la hausse. On cherche la fin.', 'On connaît les deux valeurs. On cherche ce qui les sépare.', 'On connaît la fin et la hausse. Pour retrouver le début, on revient en arrière.'][k],
solution: [`On part de $-${a}$ et on avance de $${b}$ : on ajoute $${b}$. Le calcul est ${X[0]}, et le résultat est $${b - a}$.`, `On cherche l'écart entre deux valeurs : la plus grande moins la plus petite. Le calcul est ${X[1]}, et le résultat est $${a + b}$.`, `Pour revenir au début, on défait la hausse : on enlève $${b}$ à la valeur finale. Le calcul est ${X[2]}, et le résultat est $${-a - b}$.\n\nOn vérifie : $${-a - b} + ${b} = -${a}$.`][k]
});
},
() => {
const dec = pick([1, 1, 2]), opp = Math.random() < 0.6, [x, y] = cherche(() => [rnd(-40, -2) / dec, (opp ? rnd(2, 40) : rnd(-40, -2)) / dec], ([p, q]) => q - p > 2 && p !== -q && va(p) !== 2 * va(q) && va(q) !== 2 * va(p)), z = Math.max(0, y);
const W = 250, X = (t) => (t - x) / (z - x || 1) * W, [px, py, p0] = opp ? [0, W, Math.min(W - 45, Math.max(45, X(0)))] : [0, Math.min(W - 95, Math.max(70, X(y))), W];
const S = fleche([-25, 0], [W + 30, 0]) + [[px, x, 'A'], [py, y, 'B'], [p0, 0, '']].map(([q, t, n]) => L(q, -7, q, 7) + T(q, 26, txt(t), { t: 14 }) + (n ? T(q, -14, n, { c: C.bleu }) : '')).join('');
return exo({
title: 'Distance entre deux points d\'une droite', skill: 'Calculer la distance de deux points d\'après leurs abscisses',
statement: `Sur cette droite graduée, quelle est la distance $AB$ ? *La figure n'est pas à l'échelle.*${fig(`Droite graduée. Le point A a pour abscisse ${txt(x)}, le point B a pour abscisse ${txt(y)}.`, S)}`, answer: rep(y - x),
hint1: 'Les points $A$ et $B$ sont-ils du même côté de zéro ?', hint2: `La distance est la plus grande abscisse moins la plus petite : $${nb(y)} - ${par(x)}$.`,
solution: `On calcule la plus grande abscisse moins la plus petite :\n$$${nb(y)} - ${par(x)} = ${nb(y)} + ${nb(-x)} = ${nb(y - x)}$$\n\nLa distance $AB$ est $${nb(y - x)}$. ${opp ? `On vérifie : $${nb(-x)}$ de $A$ à zéro, puis $${nb(y)}$ de zéro à $B$.` : `On vérifie : $A$ est à $${nb(-x)}$ de zéro, $B$ à $${nb(-y)}$ seulement, et ils sont du même côté.`}`,
fautes: [opp ? { a: [v(x + y), v(-x - y)], m: 'Tu as soustrait les distances à zéro. Pour aller de $A$ à $B$, on passe par zéro : les deux distances s\'ajoutent.' } : { a: [v(x + y), v(-x - y)], m: 'Tu as additionné les distances à zéro. Mais $A$ et $B$ sont du même côté : on ne passe pas par zéro.' }, { a: v(x - y), m: 'Une distance n\'est jamais négative : on calcule la plus grande abscisse moins la plus petite.' }]
});
}
],
3: [
() => {
const H = [0, 4, 8, 12, 16, 20, 24], mn = -2 * rnd(2, 5), mx = 2 * rnd(2, 4), froid = rnd(1, 2), chaud = froid === 2 ? 4 : 3;
const bonne = (l) => ([x, y]) => x !== y && l[x] && l[y] && (l[x] < 0 || l[y] < 0) && va(l[x]) !== va(l[y]) && va(l[x]) !== 2 * va(l[y]) && !(x === froid && y === chaud);
const V = cherche(() => H.map((h, i) => (i === froid ? mn : i === chaud ? mx : 2 * rnd(mn / 2 + 1, mx / 2 - 1))), (l) => l.every((x, i) => (i < froid ? x - l[i + 1] <= 6 : true) && (i > 0 ? va(x - l[i - 1]) <= 10 : true)) && l[0] > l[froid] && l[4] >= l[5] && l[5] >= l[6] && l[3] > l[2] && H.some((h, x) => H.some((g, y) => x < y && bonne(l)([x, y]))));
const ext = Math.random() < 0.5, [i, j] = cherche(() => tire([0, 1, 2, 3, 4, 5, 6], 2).sort((x, y) => x - y), bonne(V)), rp = ext ? mx - mn : V[j] - V[i];
const F = repere({ x: [0, 24], y: [mn - 2, mx + 2], pasX: 4, pasY: 2, l: 270, plus: ({ X, Y }) => ligne(H.map((h, k) => [X(h), Y(V[k])]), { c: C.bleu, w: 2.4 }) + H.map((h, k) => point([X(h), Y(V[k])], C.bleu)).join('') + T(X(24), Y(0) - 8, 'h', { t: 13, c: C.gris }) + T(X(0) + 16, Y(mx + 2) - 4, '°C', { t: 13, c: C.gris }), dit: `Graphique des températures d'une journée. ${H.map((h, k) => `À ${h} h : ${txt(V[k])} °C`).join(' ; ')}.` });
return exo({
title: 'Températures lues sur un graphique', skill: 'Lire des nombres relatifs et calculer un écart',
statement: `Voici la température relevée au cours d'une journée d'hiver. L'heure est sur l'axe horizontal, la température (en °C) sur l'axe vertical.${F}${ext ? 'Quel est l\'écart, en degrés, entre la température la plus haute et la plus basse ?' : `Quelle est la variation de température, en degrés, entre ${H[i]} h et ${H[j]} h ? *Écrire un nombre négatif pour une baisse.*`}`, answer: String(rp),
hint1: ext ? 'Repère le point le plus haut et le point le plus bas. Lis leurs températures sur l\'axe vertical.' : 'Lis les deux températures sur l\'axe vertical. La température a-t-elle monté ou baissé ?', hint2: ext ? `La température la plus basse est $${mn}$ °C.` : `À ${H[i]} h, il fait $${V[i]}$ °C. On calcule arrivée moins départ.`,
solution: ext ? `La température la plus haute est $${mx}$ °C, la plus basse est $${mn}$ °C.\n\nL'écart est $${mx} - (${mn}) = ${mx} + ${-mn} = ${rp}$ : il est de $${rp}$ degrés.` : `À ${H[i]} h, il fait $${V[i]}$ °C. À ${H[j]} h, il fait $${V[j]}$ °C.\n\nArrivée moins départ : $${V[j]} - ${par(V[i])} = ${V[j]} ${plus(-V[i])} = ${rp}$.\n\nLa variation est de $${rp}$ degrés : la température a ${rp > 0 ? 'monté' : 'baissé'}.`,
fautes: ext ? [{ a: [v(mx + mn), v(-mx - mn)], m: 'Les deux températures sont de part et d\'autre de zéro. Compte les degrés jusqu\'à zéro, puis ceux qui restent.' }, { a: v(-rp), m: 'Un écart est positif : on calcule la température la plus haute moins la plus basse.' }]
: [{ a: v(-rp), m: 'Le nombre de degrés est bon, mais pas le signe : compare la température du début et celle de la fin.' }, { a: [v(V[i] + V[j]), v(-V[i] - V[j])], m: 'Place les deux températures sur un thermomètre. De l\'une à l\'autre, combien de degrés faut-il parcourir ?' }, { a: v(V[j]), m: 'C\'est la température à la fin. On demande de combien elle a varié.' }]
});
},
() => {
const k = rnd(0, 2), pr = prenom(), [d, p, r] = cherche(() => [[rnd(-6, 9), rnd(4, 9), rnd(2, 6)], [-rnd(4, 20), rnd(5, 15), rnd(2, 9)], [rnd(-15, 15), rnd(4, 15), rnd(3, 12)]][k], ([x, y, z]) => x && y !== z && y !== 2 * z && z !== 2 * y && x - y + z < 0 && x !== -(x - y + z) && x - y + z !== x - 2 * y + 2 * z), f = d - p + r;
const E = [`Pendant la nuit, la température a baissé de $${p}$ degrés. Puis, le matin, elle a remonté de $${r}$ degrés. Il fait maintenant $${f}$ °C. Quelle température faisait-il au début de la nuit, en °C ?`,
`Une plongeuse descend de $${p}$ m, puis remonte de $${r}$ m. Elle est alors à l'altitude $${f}$ m. À quelle altitude était-elle au départ, en m ?`,
`Dans un jeu, ${pr.nom} perd $${p}$ points, puis en gagne $${r}$. Son score est maintenant de $${f}$ points. Quel était son score avant ces deux manches ?`][k];
return exo({
title: 'Retrouver la valeur de départ', skill: 'Remonter une suite de variations', statement: E, answer: String(d),
hint1: 'On connaît la fin et on cherche le début : fais le chemin à l\'envers.', hint2: `Avant la hausse de $${r}$, la valeur était $${f} - ${r} = ${f - r}$.`,
solution: `On part de la fin et on défait chaque étape, en commençant par la dernière.\n\nAvant la hausse de $${r}$ : $${f} - ${r} = ${f - r}$.\n\nAvant la baisse de $${p}$ : $${f - r} + ${p} = ${d}$.\n\nLa valeur de départ est $${d}$${[' °C', ' m', ''][k]}. On vérifie : $${d} - ${p} + ${r} = ${f}$.`,
fautes: [{ a: v(f - p + r), m: 'Tu as refait les deux étapes à partir de la fin. Pour revenir au début, il faut les défaire.' }, { a: v(f - r), m: 'C\'est la valeur entre les deux étapes. Il reste à défaire la baisse.' },
{ a: v(f + p + r), m: 'Pour défaire une hausse, on enlève ; pour défaire une baisse, on ajoute.' }, { a: v(f - p - r), m: 'Pour défaire une baisse, il faut ajouter, et non enlever encore.' }]
});
},
() => {
const l = cherche(() => [0, 1, 2, 3].map((i) => ({ x: rnd(2, 15) * pick([1, -1]), m: i > 0 && Math.random() < 0.6 })), (e) => new Set(e.map((t) => va(t.x))).size === 4 && e.some((t) => t.m && t.x < 0) && e.some((t) => t.m && t.x > 0) && e.some((t, i) => i && !t.m)), val = (t) => (t.m ? -t.x : t.x);
const ecrit = (S) => `$${S.map((x, i) => (i ? plus(x) : nb(x))).join(' ')}$`, S = l.map(val), change = (i) => S.map((x, j) => (j === i ? -x : x)), rang = (f) => l.findIndex((t, i) => i && f(t));
const nn = rang((t) => t.m && t.x < 0), np = rang((t) => t.m && t.x > 0), pp = rang((t) => !t.m), q = sg(l[pp].x);
return qcm({
title: 'Simplifier une écriture avec des parenthèses', skill: 'Supprimer les parenthèses inutiles', statement: `Quelle écriture sans parenthèses est égale à cette expression ?\n$$${l.map((t, i) => (i ? `${t.m ? '-' : '+'} ` : '') + sg(t.x)).join(' ')}$$`,
bon: ecrit(S), faux: [[ecrit(change(nn)), `Regarde $- ${sg(l[nn].x)}$ : soustraire un nombre négatif, c'est ajouter son opposé.`], [ecrit(change(np)), `Regarde $- ${sg(l[np].x)}$ : soustraire un nombre positif, c'est ajouter son opposé, qui est négatif.`], [ecrit(change(pp)), `Regarde $+ ${q}$ : dans une addition, le nombre garde son signe.`]],
hint1: 'Traite les termes un par un. Une addition garde le signe du nombre, une soustraction le change.', hint2: `Commence par $- ${sg(l[nn].x)}$ : l'opposé de $${l[nn].x}$ est $${-l[nn].x}$.`,
solution: `Pour chaque terme, on remplace les deux signes par un seul.\n\n${l.slice(1).map((t) => `• $${t.m ? '-' : '+'} ${sg(t.x)}$ devient $${plus(val(t))}$`).join('\n')}\n\nL'écriture simplifiée est ${ecrit(S)}.`
});
},
() => {
const [d, n, p, f] = cherche(() => [10 * rnd(-15, 15), rnd(2, 4), 10 * rnd(2, 7) * pick([1, -1]), 10 * rnd(1, 9) * pick([1, -1])], ([x, k, y, z]) => { const e = x + k * y + z; return x && x * y < 0 && e && va(e) <= 230 && va(x + k * y) <= 230 && va(z) !== va(y) && va(e) !== va(y) && new Set([e, x, x + k * y, x + y + z, x - k * y + z, x + k * y - z, x + k * (y + z), k * y + z]).size === 8; }), m = d + n * p, e = m + f;
return exo({
title: 'Position d\'un lutin après un programme', skill: 'Suivre un programme qui ajoute des nombres relatifs',
statement: `Voici le programme d'un lutin dans Scratch. L'abscisse du lutin est $x$.${programme(['quand le drapeau vert est cliqué', `mettre x à ${d}`, `répéter ${n} fois`, `   ajouter ${p} à x`, `ajouter ${f} à x`])}Combien vaut $x$ à la fin du programme ?`, answer: String(e),
hint1: 'Note la valeur de $x$ après chaque instruction. L\'instruction décalée est la seule qui se répète.', hint2: `Après le premier tour, $x$ vaut $${d} ${plus(p)} = ${d + p}$.`,
solution: `Au départ, $x$ vaut $${d}$. À chaque tour, on ajoute $${p}$ :\n\n${suite(1, n).map((i) => `• tour $${i}$ : $${d + (i - 1) * p} ${plus(p)} = ${d + i * p}$`).join('\n')}\n\nAprès la boucle, on ajoute $${f}$ : $${m} ${plus(f)} = ${e}$.\n\nÀ la fin, $x$ vaut $${e}$.`,
fautes: [{ a: v(m), m: 'C\'est la valeur à la fin de la boucle. Il reste une instruction.' }, { a: v(d + p + f), m: 'Tu as compté un seul tour. Combien de fois l\'instruction décalée est-elle répétée ?' }, { a: v(d - n * p + f), m: `Dans la boucle, on ajoute $${p}$ : ${p > 0 ? 'la valeur de $x$ augmente' : 'la valeur de $x$ diminue'} à chaque tour.` },
{ a: v(m - f), m: 'Regarde le signe du nombre ajouté par la dernière instruction.' }, { a: v(d + n * (p + f)), m: 'La dernière instruction n\'est pas décalée : elle n\'est pas répétée.' }, { a: v(n * p + f), m: 'As-tu tenu compte de la valeur de $x$ au départ ?' }]
});
}
],
4: [
() => {
const [p, q] = cherche(() => [rnd(3, 19), rnd(2, 15)], ([x, y]) => x > y + 1 && x !== 2 * y && x !== 3 * y), a = p * pick([1, -1]), b = Math.random() < 0.6 ? -Math.sign(a) * q : Math.sign(a) * q, S = a + b, [h, l] = [Math.max(a, b), Math.min(a, b)], ecart = Math.random() < 0.5, opp = a * b < 0;
return exo({
title: 'Deux nombres à deviner', skill: 'Raisonner sur les signes et les distances à zéro',
statement: `Deux nombres relatifs ont pour distances à zéro $${melange([p, q]).join('$ et $')}$. Leur somme est $${S}$. ${ecart ? 'Que vaut le plus grand des deux nombres **moins** le plus petit ?' : 'Quel est le plus petit de ces deux nombres ?'}`, answer: String(ecart ? h - l : l),
hint1: 'Chaque nombre peut être positif ou négatif. Il y a donc quatre cas à essayer.', hint2: opp ? `Les deux nombres n'ont pas le même signe : sinon, la somme serait $${p + q}$ ou $${-p - q}$.` : `Si les signes étaient contraires, la somme serait $${p - q}$ ou $${q - p}$.`,
solution: `On essaie les signes possibles :\n\n• $${p} + ${q} = ${p + q}$\n• $${p} - ${q} = ${p - q}$\n• $-${p} + ${q} = ${q - p}$\n• $-${p} - ${q} = ${-p - q}$\n\nLa somme est $${S}$ : les deux nombres sont $${a}$ et $${b}$.\n\n${ecart ? `Le plus grand moins le plus petit : $${h} - ${par(l)} = ${h - l}$.` : `Le plus petit est le plus à gauche sur la droite graduée : c'est $${l}$.`}`,
fautes: ecart ? [{ a: v(opp ? p - q : p + q), m: 'As-tu trouvé le signe de chacun des deux nombres ? Vérifie que leur somme est bien celle de l\'énoncé.' }, { a: v(l - h), m: 'La distance est bonne. On demande le plus grand moins le plus petit : le résultat est positif.' }]
: [{ a: v(h), m: 'C\'est bien l\'un des deux nombres, mais l\'autre est plus à gauche sur la droite graduée.' }, { a: [p, q, -p, -q].filter((x) => x !== h && x !== l).map(v), m: 'Avec ce nombre, peut-on obtenir la somme de l\'énoncé ? Essaie de trouver l\'autre nombre.' }]
});
},
() => {
const l = cherche(() => tire(suite(-12, 12).filter((x) => x), 5), (t) => t.filter((x) => x < 0).length >= 2 && t.filter((x) => x > 0).length >= 2 && new Set(t.map(va)).size === 5), o = [...l].sort((x, y) => x - y), g = Math.random() < 0.5, [a, b, c] = g ? [o[4], o[3], o[0]] : [o[0], o[1], o[4]], R = a + b - c, pr = [...l].sort((x, y) => va(x) - va(y))[0];
return exo({
title: 'Trois cartes pour un résultat record', skill: 'Choisir des relatifs pour rendre un résultat maximal ou minimal',
statement: `On dispose de cinq cartes :\n$$${l.map((x) => `{${x}}`).join(' \\qquad ')}$$\nOn en choisit trois différentes et on les place dans ce calcul :\n$$\\square + \\square - \\square$$\nQuel est le plus ${g ? 'grand' : 'petit'} résultat possible ?`, answer: String(R),
hint1: `Pour les deux premières cases, on veut des nombres aussi ${g ? 'grands' : 'petits'} que possible. Et pour la troisième, que l'on soustrait ?`, hint2: `Pour que le résultat soit le plus ${g ? 'grand' : 'petit'} possible, il faut soustraire le plus ${g ? 'petit' : 'grand'} des cinq nombres.`,
solution: `On ajoute les deux premières cartes : on prend les deux plus ${g ? 'grandes' : 'petites'}, $${a}$ et $${b}$.\n\nOn soustrait la troisième : on prend la plus ${g ? 'petite' : 'grande'}, $${c}$. ${g ? 'Soustraire un nombre négatif augmente le résultat.' : 'Soustraire un nombre positif diminue le résultat.'}\n\n$$${a} + ${par(b)} - ${par(c)} = ${R}$$\n\nLe plus ${g ? 'grand' : 'petit'} résultat est $${R}$.`,
fautes: [{ a: v(g ? o[0] + o[1] - o[4] : o[4] + o[3] - o[0]), m: `C'est le plus ${g ? 'petit' : 'grand'} résultat possible. Relis la question.` }, { a: v(a + b + c), m: 'Les cartes sont bien choisies, mais on soustrait la troisième : on ajoute son opposé.' }, { a: v(a + b), m: 'Il manque la troisième carte, celle que l\'on soustrait.' },
...([a, b, c, o[2]].includes(pr) ? [] : [{ a: v(a + b - pr), m: 'On peut faire mieux. Le nombre à soustraire n\'est pas forcément le plus proche de zéro : essaie avec chaque carte.' }]), { a: v(a + b - o[2]), m: 'On peut faire mieux en changeant la carte que l\'on soustrait. Essaie avec chaque carte restante.' }]
});
},
() => {
const k = pick([1, 1, 2, 5]), n = rnd(16, 50), e = pick([1, -1]), t = (i) => k * i * (i % 2 ? e : -e), pair = n % 2 === 0, m = Math.floor(n / 2), R = pair ? -e * k * m : -e * k * m + e * k * n, f = (i) => (i === 1 ? nb(t(1)) : plus(t(i)));
return exo({
title: 'Une longue suite de calculs', skill: 'Regrouper des termes pour calculer vite',
statement: `Les nombres se suivent de $${k}$ en $${k}$ et les signes alternent :\n$$\\begin{aligned} S = {} & ${[1, 2, 3, 4].map(f).join(' ')} \\\\ & ${t(5) > 0 ? '+' : '-'} \\ldots ${f(n - 1)} ${f(n)} \\end{aligned}$$\nCombien vaut $S$ ?`, answer: String(R),
hint1: 'Regroupe les nombres deux par deux, dans l\'ordre. Que vaut chaque groupe ?', hint2: `Le premier groupe vaut $${nb(t(1))} ${plus(t(2))} = ${t(1) + t(2)}$, et les suivants aussi. Combien y a-t-il de groupes ?`,
solution: `On regroupe les nombres deux par deux : $${nb(t(1))} ${plus(t(2))} = ${t(1) + t(2)}$, puis $${nb(t(3))} ${plus(t(4))} = ${t(3) + t(4)}$, et ainsi de suite.\n\nIl y a $${n}$ nombres${k > 1 ? `, car $${k * n} \\div ${k} = ${n}$` : ''} : cela fait $${m}$ groupes${pair ? '' : `, et il reste le dernier nombre, $${t(n)}$`}.\n\n${k === 1 ? `Les $${m}$ groupes valent chacun $${-e}$ : au total, $${-e * m}$.` : `Les $${m}$ groupes valent chacun $${-e * k}$ : au total, $${-e * k * m}$.`}${pair ? '' : ` On ajoute le dernier nombre : $${-e * k * m} ${plus(t(n))} = ${R}$.`}\n\nDonc $S$ vaut $${R}$.`,
fautes: [...(pair ? [] : [{ a: v(-e * k * m), m: 'Les groupes de deux sont bien comptés. Mais un nombre est resté tout seul : lequel ?' }]), { a: v(-R), m: `La distance à zéro est bonne, mais pas le signe. Vérifie ${pair ? 'le signe d\'un groupe de deux nombres' : 'le signe des groupes de deux, puis celui du dernier nombre'}.` },
{ a: [v(-e * k * n), v(e * k * n)], m: 'Compte les groupes de deux, et non tous les nombres.' }, { a: v(-e * k), m: 'C\'est la valeur d\'un seul groupe de deux nombres. Combien y en a-t-il ?' }, ...(k > 1 ? [{ a: v(-e * m), m: `Combien vaut un groupe de deux nombres ? Ils se suivent de $${k}$ en $${k}$, et non de $1$ en $1$.` }, ...(pair && k === 5 ? [{ a: v(-e * k * k * m), m: 'Combien y a-t-il de nombres dans la suite ? Pense qu\'ils ne se suivent pas de $1$ en $1$.' }] : [])] : [])]
});
},
() => {
const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], [d, V, i] = cherche(() => [rnd(-15, 15), J.map(() => rnd(-9, 9)), rnd(1, 3)], ([x, l, r]) => l.every((y) => y) && x && x + s(l) && x * (x + s(l)) < 0 && ((t, y, z) => new Set([z, -z, t, t - y, y, x + s(l) - y, x + s(l) + x - y, t + y, 0]).size >= 8)(s(l), s(l) - l[r], l[r]) && l.some((y) => y < 0) && l.some((y) => y > 0)), f = d + s(V), o = s(V) - V[i], x = V[i];
return exo({
title: 'Une variation effacée', skill: 'Retrouver une donnée manquante dans un bilan',
statement: `Une règle graduée est plantée dans un étang. Le zéro marque le niveau habituel de l'eau. Dimanche soir, l'eau est au niveau $${d}$ cm. Voici ses variations, en cm. L'une d'elles est effacée.${tableau([['Jour', 'Variation'], ...J.map((j, k) => [j, k === i ? '?' : `$${V[k] > 0 ? '+' : ''}${V[k]}$`])])}Vendredi soir, l'eau est au niveau $${f}$ cm. Quelle est la variation effacée, en cm ? *Écrire un nombre négatif pour une baisse.*`, answer: String(x),
hint1: 'Entre dimanche soir et vendredi soir, de combien le niveau a-t-il varié en tout ?', hint2: `La variation totale est $${f} - ${par(d)} = ${f - d}$. Additionne les quatre variations connues.`,
solution: `Variation totale : $${f} - ${par(d)} = ${f - d}$.\n\nSomme des quatre variations connues :\n$$${V.filter((y, k) => k !== i).map((y, k) => (k ? plus(y) : y)).join(' ')} = ${o}$$\n\nVariation effacée : $${f - d} - ${par(o)} = ${x}$.\n\nLe niveau a ${x > 0 ? 'monté' : 'baissé'} de $${va(x)}$ cm ce jour-là : la variation effacée est $${x}$.`,
fautes: [{ a: v(f - o), m: 'As-tu tenu compte du niveau de dimanche soir ? L\'eau n\'était pas au niveau zéro au départ.' }, { a: v(-x), m: 'La distance à zéro est bonne, mais pas le signe : refais le bilan de la semaine avec ta réponse.' }, { a: v(f - d), m: 'C\'est la variation totale de la semaine. Il reste à enlever les quatre variations connues.' },
{ a: v(o), m: 'C\'est la somme des quatre variations connues. Mène-t-elle au niveau de vendredi ?' }, { a: v(f + d - o), m: 'Pour la variation totale, on calcule arrivée moins départ : attention au signe du niveau de départ.' }, { a: v(f - d + o), m: 'Tu as ajouté les variations connues à la variation totale. Pour trouver un terme manquant, on soustrait.' }]
});
},
() => {
const [g, p, n, b] = cherche(() => [rnd(1, 5), rnd(1, 4), rnd(8, 20), rnd(2, 16)], ([x, y, z, w]) => { const S = x * w - y * (z - w); return w <= z - 2 && 2 * w !== z && S < 0 && x !== y && S > -40; }), m = n - b, S = g * b - p * m, u = prenom(), bon = Math.random() < 0.6, R = bon ? b : m;
return exo({
title: 'Le score d\'un quiz', skill: 'Raisonner sur des gains et des pertes',
statement: `Un quiz a $${n}$ questions. Une bonne réponse rapporte $${g}$ ${pl(g, 'point')}. Une mauvaise réponse fait perdre $${p}$ ${pl(p, 'point')}. ${u.nom} a répondu à toutes les questions et termine avec un score de $${S}$. Combien de ${bon ? 'bonnes' : 'mauvaises'} réponses a-t-${u.il} données ?`, answer: String(R),
hint1: 'Imagine d\'abord que toutes les réponses soient mauvaises. Quel serait le score ?', hint2: `Avec $${n}$ mauvaises réponses, le score serait $${-n * p}$. Quand une mauvaise réponse devient bonne, le score augmente de $${g + p}$.`,
solution: `Si toutes les réponses étaient mauvaises, le score serait $${-n * p}$.\n\nQuand une mauvaise réponse devient bonne, on ne perd plus $${p}$ ${pl(p, 'point')} et on en gagne $${g}$ : le score augmente de $${g + p}$.\n\nDe $${-n * p}$ à $${S}$, il y a $${S} - (${-n * p}) = ${S + n * p}$ points, et $${S + n * p} \\div ${g + p} = ${b}$.\n\nIl y a donc $${b}$ bonnes réponses et $${m}$ mauvaises. On vérifie : $${g * b} - ${p * m} = ${S}$.${bon ? '' : `\n\n${u.nom} a donné $${m}$ mauvaises réponses.`}`,
fautes: [{ a: v(n - R), m: `C'est le nombre de ${bon ? 'mauvaises' : 'bonnes'} réponses. Relis la question.` }, ...suite(1, n - 1).filter((x) => x !== R && x !== n - R).map((x) => { const y = bon ? x : n - x; return { a: String(x), m: va(g * y - p * (n - y)) === R ? 'Vérifie : calcule les points gagnés, puis les points perdus. Retrouves-tu le score de l\'énoncé ?' : `Vérifie : avec $${y}$ ${pl(y, 'bonne réponse', 'bonnes réponses')} et $${n - y}$ ${pl(n - y, 'mauvaise', 'mauvaises')}, le score serait $${g * y - p * (n - y)}$.` }; })]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N2"] = "0fbc98";
