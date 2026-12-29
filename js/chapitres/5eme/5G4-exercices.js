// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G4(tier = 1, mastery = 0) {
return this._h5_run('5G4', tier, mastery);
},
_h5_spec5G4({ m, lens }) {
return [
[/Triangle possible/, () => lens.length === 3 ? `La plus grande longueur est $${lens[2]}$ cm : calcule $${lens[0]} + ${lens[1]}$, puis compare les deux résultats.` : null],
[/Trois longueurs et points alignés/, () => lens.length === 3 ? `Calcule $${lens[0]} + ${lens[1]}$ et compare le résultat à $${lens[2]}$.` : null],
[/Choisir une justification/, () => { const d = m(/triangle \$\w+\$, ([^\n]+?)\.?\n/)[1]; return d ? `Ici, l'information donnée est : ${d}. Relis chaque justification : laquelle s'appuie sur cette information, et pas sur une autre ?` : null; }],
[/Point de la médiatrice/, () => { const k = m(/point \$([A-Z])\$ appartient à la médiatrice du segment \$\[([A-Z])([A-Z])\]\$/); return k[3] ? `Ici, $${k[1]}$ est sur la médiatrice de $[${k[2]}${k[3]}]$ : compare sa distance à $${k[2]}$ et sa distance à $${k[3]}$.` : null; }],
[/Point équidistant et médiatrice/, () => { const k = m(/point \$([A-Z])\$ est le point d'intersection des médiatrices du triangle \$([A-Z])([A-Z])([A-Z])\$/); return k[4] ? `Ici, $${k[1]}$ est sur la médiatrice de $[${k[2]}${k[3]}]$ : que peux-tu dire de $${k[1]}${k[2]}$ et $${k[1]}${k[3]}$ ? Fais de même avec la médiatrice de $[${k[3]}${k[4]}]$.` : null; }],
[/Droites remarquables : point équidistant/, () => { const k = m(/point \$([A-Z])\$ vérifie \$[A-Z]([A-Z]) = [A-Z]([A-Z])\$/); return k[3] ? `Ici, $${k[1]}$ est à la même distance de $${k[2]}$ et de $${k[3]}$. Attention à « à coup sûr » : les points qui vérifient cela forment-ils un seul point, ou toute une droite ?` : null; }],
[/Droites remarquables : nommer une droite/, () => { const d = m(/s'appelle la droite ([^?]+?) \?/)[1]; return d ? `Ici, la droite est décrite ainsi : « ${d} ». Note ce qui est imposé (un sommet ? un milieu ? un angle droit ?), puis cherche le mot qui correspond exactement.` : null; }],
[/Droites remarquables : définition/, () => { const d = m(/\*\*(la (?:médiatrice|médiane|hauteur)[^*]*)\*\*/)[1]; return d ? `Ici, pour ${d}, demande-toi : la droite doit-elle passer par un sommet ? par le milieu d'un côté ? former un angle droit ? Écarte les propositions qui ne respectent pas tout cela.` : null; }],
[/Reconnaître une droite remarquable/, () => "Ici, regarde d'abord si la droite rouge passe par un sommet. Cherche ensuite sur la figure un petit carré (angle droit), puis des traits identiques sur un côté (milieu) : note ce que tu vois avant de lire les propositions."],
[/Lire les codages d'une figure/, () => {
const k = m(/est la (médiane|hauteur) issue de \$([A-Z])\$ du triangle \$([A-Z]{3})\$/);
if (k[3]) {
const [a, b] = k[3].replace(k[2], '').split('');
return k[1] === 'médiane' ? `Ici, le côté opposé à $${k[2]}$ est $[${a}${b}]$ : cherche sur ce côté le point qui le partage en deux longueurs codées de la même façon.` : `Ici, le côté opposé à $${k[2]}$ est $[${a}${b}]$ : cherche la droite qui part de $${k[2]}$ et qui porte le petit carré d'angle droit sur $(${a}${b})$.`;
}
const s = m(/est la médiatrice de \$\[([A-Z]{2})\]\$/)[1];
return s ? `Ici, le segment est $[${s}]$ : cherche la droite qui le coupe en deux longueurs codées de la même façon et qui porte un petit carré d'angle droit.` : null;
}],
[/Hauteur extérieure : l'identifier/, () => {
const k = m(/hauteur issue de \$([A-Z])\$ du triangle \$([A-Z]{3})\$/);
if (!k[2]) return null;
const [a, b] = k[2].replace(k[1], '').split('');
return `Ici, le côté opposé à $${k[1]}$ est $[${a}${b}]$, prolongé en pointillés : cherche où se trouve l'angle droit sur ce prolongement, puis à quel point il est relié à $${k[1]}$.`;
}]
];
},
_h5_old5G4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['constructible', 'perimetre', 'points_alignes']);
if (subType === 'constructible') {
const a = this.randInt(4, 18);
const b = this.randInt(4, 18);
const canBuild = Math.random() < 0.5;
const c = canBuild ? this.randInt(Math.abs(a - b) + 1, a + b - 1) : a + b + this.randInt(1, 6);
const maxSide = Math.max(a, b, c);
const sumOthers = a + b + c - maxSide;
const actualCan = maxSide < sumOthers;
const [p1, p2] = [a, b, c].sort((x, y) => x - y);
const correct = actualCan
? `Oui : les deux petites longueurs mises bout à bout ($${p1} + ${p2} = ${sumOthers}$ cm) dépassent la plus grande ($${maxSide}$ cm)`
: `Non : les deux petites longueurs mises bout à bout ($${p1} + ${p2} = ${sumOthers}$ cm) sont trop courtes pour relier les extrémités du grand côté ($${maxSide}$ cm)`;
const distractors = actualCan ? [
`Non : le grand côté ($${maxSide}$ cm) est plus long que les deux autres`,
`Non : il faudrait aussi connaître un angle`,
`On ne peut pas savoir sans tracer la figure`
] : [
`Oui : trois longueurs permettent toujours de tracer un triangle`,
`Oui : le grand côté ($${maxSide}$ cm) est plus court que le périmètre`,
`On ne peut pas savoir sans tracer la figure`
];
return this._h5_mcq({
chapterId: '5G4',
tier: 1,
title: "Triangle possible : trois longueurs",
statement: `On veut construire un triangle de côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$ : on trace le plus grand côté, puis un arc de cercle à chacune de ses extrémités.\n**Les deux arcs vont-ils se couper pour donner un triangle ?**`,
hint1: "Repère la plus grande longueur, puis additionne les deux autres : mises bout à bout, peuvent-elles relier les extrémités du grand côté ?",
hint2: "Pour que les arcs se coupent, il faut que les deux petites longueurs, mises bout à bout, dépassent la plus grande.",
solution: `• La plus grande longueur est $${maxSide}\\text{ cm}$.\n• Les deux autres, mises bout à bout : $${p1} + ${p2} = ${sumOthers}\\text{ cm}$.\n• Comme $${sumOthers} ${actualCan ? '>' : '<'} ${maxSide}$, les arcs ${actualCan ? 'se coupent : on peut construire le triangle' : 'ne se coupent pas : le triangle est **impossible** à construire'}.`,
_v: { k: '5G4.cstr', a, b, c }
}, correct, distractors);
} else if (subType === 'perimetre') {
const a = this.randInt(4, 25);
const b = this.randInt(4, 25);
const c = this.randInt(Math.abs(a - b) + 1, a + b - 1);
const perim = a + b + c;
return {
chapterId: '5G4',
tier: 1,
title: "Périmètre d'un triangle",
statement: `Calculer le périmètre d'un triangle dont les côtés mesurent $a = ${a}\\text{ cm}$, $b = ${b}\\text{ cm}$ et $c = ${c}\\text{ cm}$ (en cm).`,
type: "exact",
answer: String(perim),
hint1: "Le périmètre d'un triangle est la somme des longueurs de ses 3 côtés : $P = a + b + c$.",
solution: `$$\\mathcal{P} = ${a} + ${b} + ${c} = ${perim}\\text{ cm}$$`
};
} else {
const d1 = this.randInt(3, 20);
const d2 = this.randInt(3, 20);
const forme = this.randChoice(['A', 'B', 'C', 'triangle']);
const plat = forme !== 'triangle', e2 = d1 === d2 ? d2 + 1 : d2;
const g = plat ? d1 + e2 : this.randInt(Math.max(d1, e2) + 1, d1 + e2 - 1);
const lg = forme === 'A' ? { AB: d1, BC: g, AC: e2 } : forme === 'C' ? { AB: g, BC: d1, AC: e2 } : { AB: d1, BC: e2, AC: g };
const grand = Object.keys(lg).find((k) => lg[k] === g), petits = Object.keys(lg).filter((k) => k !== grand);
const choix = {
A: "Les points A, B, C sont alignés et A est entre B et C",
B: "Les points A, B, C sont alignés et B est entre A et C",
C: "Les points A, B, C sont alignés et C est entre A et B",
triangle: "Les points A, B, C ne sont pas alignés : ils forment un vrai triangle"
};
return {
chapterId: '5G4',
tier: 1,
title: "Trois longueurs et points alignés",
statement: `Trois points $A, B, C$ vérifient $AB = ${lg.AB}\\text{ cm}$, $BC = ${lg.BC}\\text{ cm}$ et $AC = ${lg.AC}\\text{ cm}$.\nQue peut-on affirmer sur ces trois points ?`,
type: "mcq",
options: Object.values(choix),
answer: choix[forme],
correctIndex: Object.keys(choix).indexOf(forme),
hint1: "Compare la somme des deux plus petites longueurs avec la plus grande.",
hint2: "Si cette somme est égale à la plus grande longueur, les trois points sont alignés. Le plus grand segment joint alors les deux points les plus éloignés.",
solution: plat
? `La plus grande longueur est $${grand} = ${g}$ cm.\n\nComme $${petits[0]} + ${petits[1]} = ${lg[petits[0]]} + ${lg[petits[1]]} = ${g}$, les trois points sont alignés. Le point $${forme}$ est entre les deux autres : il appartient au segment $[${grand}]$.`
: `La plus grande longueur est $${grand} = ${g}$ cm.\n\nOr $${petits[0]} + ${petits[1]} = ${lg[petits[0]]} + ${lg[petits[1]]} = ${d1 + e2}$ et $${d1 + e2} > ${g}$ : les deux petits côtés sont assez longs. Les points forment un vrai triangle.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['mediatrice_def', 'cercle_circonscrit', 'hauteur_def', 'orthocentre_def', 'mediane_def', 'centre_gravite_def']);
if (subType === 'mediatrice_def') {
return {
chapterId: '5G4',
tier: 2,
title: "Définition de la médiatrice",
statement: `Quelle est la définition exacte de la médiatrice d'un segment $[AB]$ ?`,
type: "mcq",
options: [
"La droite perpendiculaire à [AB] passant par son milieu",
"La droite qui relie un sommet au milieu du côté opposé",
"La droite qui partage un angle en deux angles égaux",
"La droite parallèle à [AB] passant par un sommet"
],
answer: "La droite perpendiculaire à [AB] passant par son milieu",
correctIndex: 0,
hint1: "La médiatrice est à la fois perpendiculaire au segment et passe en son centre.",
solution: "La **médiatrice** d'un segment est la droite perpendiculaire à ce segment qui passe par son milieu. Tout point de la médiatrice est à égale distance des extrémités du segment."
};
} else if (subType === 'cercle_circonscrit') {
return {
chapterId: '5G4',
tier: 2,
title: "Point de concours des médiatrices (5ème)",
statement: `Dans un triangle, les trois médiatrices sont concourantes en un point remarquable. Quel est ce point ?`,
type: "mcq",
options: [
"Le centre du cercle circonscrit au triangle (passant par les 3 sommets)",
"Le centre de gravité du triangle",
"L'orthocentre du triangle",
"Le centre du cercle inscrit"
],
answer: "Le centre du cercle circonscrit au triangle (passant par les 3 sommets)",
correctIndex: 0,
hint1: "Le point d'intersection des médiatrices est équidistant des 3 sommets du triangle.",
solution: "Les trois médiatrices d'un triangle se coupent en un point unique qui est le **centre du cercle circonscrit**, passant par les trois sommets du triangle."
};
} else if (subType === 'hauteur_def') {
return {
chapterId: '5G4',
tier: 2,
title: "Définition d'une hauteur dans un triangle",
statement: `Dans un triangle $ABC$, qu'appelle-t-on la **hauteur** issue du sommet $A$ ?`,
type: "mcq",
options: [
"La droite passant par A et perpendiculaire à la droite (BC)",
"La droite passant par A et par le milieu de [BC]",
"La droite perpendiculaire à [BC] passant par son milieu",
"Le segment reliant les milieux de deux côtés"
],
answer: "La droite passant par A et perpendiculaire à la droite (BC)",
correctIndex: 0,
hint1: "Une hauteur forme un angle droit ($90^\\circ$) avec le côté opposé.",
solution: "La **hauteur** issue d'un sommet dans un triangle est la droite qui passe par ce sommet et qui est perpendiculaire à la droite portant le côté opposé."
};
} else if (subType === 'orthocentre_def') {
return {
chapterId: '5G4',
tier: 2,
title: "Point de concours des hauteurs (5ème)",
statement: `Dans un triangle, les trois hauteurs sont concourantes en un point remarquable. Comment s'appelle ce point ?`,
type: "mcq",
options: [
"L'orthocentre du triangle",
"Le centre du cercle circonscrit",
"Le centre de gravité",
"Le centre du cercle inscrit"
],
answer: "L'orthocentre du triangle",
correctIndex: 0,
hint1: "Règle du cours : le point d'intersection des 3 hauteurs s'appelle l'orthocentre.",
solution: "Dans un triangle, les trois hauteurs se coupent en un point unique appelé l'**orthocentre**."
};
} else if (subType === 'mediane_def') {
return {
chapterId: '5G4',
tier: 2,
title: "Définition de la médiane dans un triangle",
statement: `Dans un triangle $ABC$, qu'appelle-t-on la **médiane** issue du sommet $A$ ?`,
type: "mcq",
options: [
"La droite passant par le sommet A et par le milieu du côté opposé [BC]",
"La droite perpendiculaire à [BC] passant par A",
"La droite qui coupe le segment [BC] à angle droit en son milieu",
"La droite qui partage l'angle en A en deux parties égales"
],
answer: "La droite passant par le sommet A et par le milieu du côté opposé [BC]",
correctIndex: 0,
hint1: "Le mot « médiane » est relié à « milieu ».",
solution: "Une **médiane** d'un triangle est une droite qui passe par un sommet et par le milieu du côté opposé."
};
} else {
return {
chapterId: '5G4',
tier: 2,
title: "Point de concours des médianes (5ème)",
statement: `Dans un triangle, les trois médianes sont concourantes en un point remarquable. Comment s'appelle ce point ?`,
type: "mcq",
options: [
"Le centre de gravité du triangle",
"L'orthocentre du triangle",
"Le centre du cercle circonscrit",
"Le centre du cercle inscrit"
],
answer: "Le centre de gravité du triangle",
correctIndex: 0,
hint1: "Ce point remarquable d'intersection des médianes est aussi le centre d'équilibre physique de la plaque triangulaire.",
solution: "Dans un triangle, les trois médianes se coupent en un point unique appelé le **centre de gravité** du triangle. Propriété remarquable : une médiane partage un triangle en deux triangles d'aires égales !"
};
}
} else if (t === 3) {
const subType = this.randChoice(['aire_std', 'aire_rectangle', 'retro_calcul']);
if (subType === 'aire_std') {
const b = this.randChoice([6, 8, 10, 12, 14, 16, 18, 20, 22, 24]);
const h = this.randInt(3, 15);
const aire = (b * h) / 2;
return {
chapterId: '5G4',
tier: 3,
title: "Aire d'un triangle (Base et Hauteur)",
statement: `Calculer l'aire d'un triangle dont la base mesure $b = ${b}\\text{ cm}$ et la hauteur correspondante mesure $h = ${h}\\text{ cm}$ (en $\\text{cm}^2$).`,
type: "exact",
answer: String(aire),
hint1: "Formule : $\\mathcal{A} = \\frac{\\text{base} \\times \\text{hauteur}}{2}$.",
solution: `$$\\mathcal{A} = \\frac{b \\times h}{2} = \\frac{${b} \\times ${h}}{2} = \\frac{${b * h}}{2} = ${aire}\\text{ cm}^2$$`
};
} else if (subType === 'aire_rectangle') {
const a = this.randInt(4, 20);
const b = this.randChoice([3, 4, 5, 6, 8, 10, 12]);
const aire = (a * b) / 2;
return {
chapterId: '5G4',
tier: 3,
title: "Aire d'un triangle rectangle",
statement: `Dans un triangle rectangle, les deux côtés de l'angle droit mesurent $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$.\n**Quelle est l'aire de ce triangle en $\\text{cm}^2$ ?**`,
type: "exact",
answer: String(aire),
hint1: "Dans un triangle rectangle, chaque côté de l'angle droit est la hauteur relative à l'autre côté : $\\mathcal{A} = \\frac{a \\times b}{2}$.",
solution: `$$\\mathcal{A} = \\frac{a \\times b}{2} = \\frac{${a} \\times ${b}}{2} = \\frac{${a * b}}{2} = ${aire}\\text{ cm}^2$$`
};
} else {
const b = this.randChoice([4, 6, 8, 10, 12, 14, 16, 18, 20]);
const h = this.randInt(3, 15);
const aire = (b * h) / 2;
return {
chapterId: '5G4',
tier: 3,
title: "Hauteur d'un triangle connaissant son aire",
statement: `Un triangle a une aire de $\\mathcal{A} = ${aire}\\text{ cm}^2$ et une base $b = ${b}\\text{ cm}$.\n**Quelle est la hauteur $h$ relative à cette base en cm ?**`,
type: "exact",
answer: String(h),
hint1: "Formule inverse : comme $\\mathcal{A} = \\frac{b \\times h}{2}$, alors $h = \\frac{2 \\times \\mathcal{A}}{b}$.",
solution: `$$h = \\frac{2 \\times \\mathcal{A}}{b} = \\frac{2 \\times ${aire}}{${b}} = \\frac{${2 * aire}}{${b}} = ${h}\\text{ cm}$$`
};
}
} else {
const configs = [
{ b1: 10, h1: 6, b2: 12, h2: 5 },
{ b1: 8, h1: 9, b2: 12, h2: 6 },
{ b1: 15, h1: 4, b2: 10, h2: 6 },
{ b1: 12, h1: 7, b2: 14, h2: 6 },
{ b1: 16, h1: 6, b2: 12, h2: 8 },
{ b1: 18, h1: 4, b2: 12, h2: 6 },
{ b1: 20, h1: 6, b2: 15, h2: 8 },
{ b1: 14, h1: 6, b2: 21, h2: 4 },
{ b1: 24, h1: 5, b2: 20, h2: 6 },
{ b1: 16, h1: 9, b2: 18, h2: 8 },
{ b1: 20, h1: 9, b2: 15, h2: 12 },
{ b1: 25, h1: 6, b2: 15, h2: 10 },
{ b1: 28, h1: 6, b2: 21, h2: 8 },
{ b1: 30, h1: 8, b2: 24, h2: 10 },
{ b1: 32, h1: 9, b2: 24, h2: 12 },
{ b1: 18, h1: 10, b2: 15, h2: 12 },
{ b1: 22, h1: 6, b2: 33, h2: 4 },
{ b1: 35, h1: 6, b2: 21, h2: 10 }
];
const cfg = this.randChoice(configs);
const aire = (cfg.b1 * cfg.h1) / 2;
return {
chapterId: '5G4',
tier: 4,
title: "Défi : Hauteur inconnue par égalité d'aires",
statement: `Dans un triangle $ABC$ :\n- Le côté $[BC]$ mesure $${cfg.b1}\\text{ cm}$ et la hauteur issue de $A$ mesure $h_A = ${cfg.h1}\\text{ cm}$.\n- Un autre côté $[AB]$ mesure $${cfg.b2}\\text{ cm}$.\n\n**Calculer la longueur de la hauteur $h_C$ issue du sommet $C$ relative au côté $[AB]$ (en cm).**`,
type: "exact",
answer: String(cfg.h2),
hint1: `1. Calcule l'aire du triangle avec la première base et sa hauteur : $\\mathcal{A} = \\frac{${cfg.b1} \\times ${cfg.h1}}{2}$.\n2. Exprime cette même aire avec le côté $[AB]$ et la hauteur $h_C$ : $\\mathcal{A} = \\frac{${cfg.b2} \\times h_C}{2}$, puis déduis $h_C$.`,
solution: `1. Calcul de l'aire du triangle $ABC$ :\n$$\\mathcal{A} = \\frac{BC \\times h_A}{2} = \\frac{${cfg.b1} \\times ${cfg.h1}}{2} = ${aire}\\text{ cm}^2$$\n2. Cette même aire s'écrit aussi :\n$$\\mathcal{A} = \\frac{AB \\times h_C}{2} \\implies ${aire} = \\frac{${cfg.b2} \\times h_C}{2}$$\n3. On en déduit :\n$$h_C = \\frac{2 \\times ${aire}}{${cfg.b2}} = \\frac{${2 * aire}}{${cfg.b2}} = ${cfg.h2}\\text{ cm}$$`
};
}
},
_h5_cfg5G4() {
const TROIS = "**Trois longueurs ne suffisent pas toujours** : on trace la plus grande, puis deux arcs de cercle à ses extrémités. Si les deux petites longueurs mises bout à bout sont trop courtes, les arcs ne se coupent pas et le triangle est impossible ; si elles ont exactement la longueur de la plus grande, les trois points sont alignés.";
const PERI = "**Périmètre d'un triangle** : c'est la somme des longueurs de ses trois côtés.";
const DR = "**Droites remarquables** : la **médiatrice** d'un segment est la droite perpendiculaire à ce segment en son milieu ; la **hauteur** issue d'un sommet passe par ce sommet et est perpendiculaire au côté opposé ; la **médiane** issue d'un sommet passe par ce sommet et par le milieu du côté opposé.";
const AIR = "**Aire d'un triangle** : $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$, avec la hauteur relative à cette base.";
return {
old: [2, 0, 2, 1],
h1: [
[/Triangle possible/, "Repère la plus grande longueur, puis additionne les deux autres."],
[/Périmètre d'un triangle/, "Additionne les longueurs des trois côtés."],
[/points alignés/, "Compare la somme des deux plus petites longueurs avec la plus grande."],
[/médiatrices/, "Un point de la médiatrice d'un segment est à égale distance des extrémités de ce segment."],
[/Définition de la médiane/, "Le mot « médiane » évoque le « milieu »."],
[/hauteurs/, "Le nom de ce point vient du grec « orthos », qui signifie « droit »."],
[/médianes/, "Ce point est le point d'équilibre d'un triangle découpé dans du carton."],
[/Définition d'une hauteur/, "Une hauteur forme un angle droit avec la droite qui porte le côté opposé."],
[/Définition de la médiatrice/, "La médiatrice est liée à la fois au milieu du segment et à l'angle droit."],
[/Base et Hauteur/, "Multiplie la base par la hauteur, puis divise par 2."],
[/Aire d'un triangle rectangle/, "Dans un triangle rectangle, les deux côtés de l'angle droit jouent le rôle de base et de hauteur."],
[/Hauteur d'un triangle connaissant/, "Double l'aire, puis divise par la base."],
[/Hauteur inconnue/, "Calcule l'aire du triangle avec le premier couple base-hauteur, puis réutilise-la avec l'autre base."]
],
h2: [
[/Triangle possible|points alignés/, TROIS],
[/Périmètre/, PERI],
[/concours|Définition|médiane|hauteur$/i, DR]
],
h2def: [AIR, DR, AIR, AIR],
f: {
1: ['mediatrice_dist', 'aire_simple', 'droites_vocab', 'codage_lecture'],
2: ['cercle_circ', 'droite_fig', 'mediatrice_dist', 'droites_vocab', 'codage_figure', 'hauteur_ext', 'justif_droite', 'codage_lecture', 'codage_lecture'],
3: ['aire_tri_fig', 'aire_composee', 'constat_arcs', 'mediane_preuve'],
4: ['aire_composee2', 'ineg_pal', 'mediane_aire', 'mediane_double', 'mediane_aire', 'mediane_double']
}
};
},
_h5_triH(xA, o = {}) {
const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170];
let s = '';
const gauche = xA < B[0], droite = xA > C[0];
if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
s += this._h5_tx(A[0], A[1] - 8, 'A') + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, 'B') : this._h5_tx(B[0] - 10, B[1] + 6, 'B')) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, 'C') : this._h5_tx(C[0] + 10, C[1] + 6, 'C'));
const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
if (o.line === 'hauteur' || o.lab) { s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, 'H', { size: 11 }); }
if (o.line === 'mediane') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#dc2626', w: 1.6 }) + this._h5_tx(I[0], I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
if (o.line === 'mediatrice') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(I[0], 190, I[0], 20, { stroke: '#dc2626', w: 1.6 }) + sq(I[0], 170, 1) + this._h5_tx(I[0] - 9, I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
if (o.lab) {
const hx = droite ? xA + 6 : gauche ? xA - 6 : xA + (xA > 160 ? -24 : 24);
const bx = Math.abs(xA - 160) < 26 ? (xA < 160 ? xA + 60 : xA - 60) : 160;
s += this._h5_tx(bx, 194, o.lab.base, { size: 12, fill: '#1d4ed8' }) + this._h5_tx(hx, 120, o.lab.h, { size: 12, fill: '#dc2626', anchor: droite ? 'start' : gauche ? 'end' : 'middle' });
if (o.lab.side) {
const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
const dx = M[0] - G[0], dy = M[1] - G[1], n = Math.hypot(dx, dy) || 1;
const off = droite ? -30 : 24;
s += this._h5_tx(M[0] + off * dx / n, M[1] + off * dy / n + 4, o.lab.side, { size: 12 });
}
}
return this._h5_svg(340, 205, s);
},
_h5_triC(xA, n, o = {}) {
const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170], I = [160, 170];
const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
const ticks = () => this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175);
let s = '';
const gauche = o.h && xA < B[0], droite = o.h && xA > C[0];
if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
s += this._h5_tx(A[0], A[1] - 8, n.A) + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, n.B) : this._h5_tx(B[0] - 10, B[1] + 6, n.B)) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, n.C) : this._h5_tx(C[0] + 10, C[1] + 6, n.C));
if (o.h) s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, n.H, { size: 11 });
if (o.m) s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#0891b2', w: 1.6 });
if (o.d) s += this._h5_ln(I[0], 192, I[0], 22, { stroke: '#d97706', w: 1.6 }) + sq(I[0], 170, -1) + this._h5_tx(I[0] + 12, 32, 'd', { size: 13, fill: '#d97706' });
if (o.n) {
const y0 = o.n.y, P = [I[0], y0];
const segs = [[A, B], [A, C], [P, B], [P, C], [[I[0], 22], [I[0], 192]]];
const free = (cx, by) => !segs.some(([U, V]) => { for (let k = 0; k <= 200; k++) { const x = U[0] + (V[0] - U[0]) * k / 200, y = U[1] + (V[1] - U[1]) * k / 200; if (x > cx - 8 && x < cx + 8 && y > by - 12 && y < by + 3) return true; } return false; });
const cand = [[I[0] + 13, y0 + 4], [I[0] - 13, y0 + 4], [I[0] + 13, y0 - 7], [I[0] - 13, y0 - 7], [I[0] + 13, y0 + 15], [I[0] - 13, y0 + 15], [I[0] + 22, y0 + 4], [I[0] - 22, y0 + 4]];
const pos = cand.find(([cx, by]) => free(cx, by)) || cand[0];
s += this._h5_ln(I[0], y0, B[0], B[1], { dash: '4 3', w: 1.1 }) + this._h5_ln(I[0], y0, C[0], C[1], { dash: '4 3', w: 1.1 }) + `<circle cx="${I[0]}" cy="${y0}" r="3" fill="#d97706"/>` + this._h5_tx(pos[0], pos[1], o.n.name, { size: 12 });
}
if (o.m || o.d) s += ticks() + (n.I ? this._h5_tx(o.d ? I[0] - 10 : I[0], I[1] + 16, n.I, { size: 11 }) : '');
return this._h5_svg(340, 205, s);
},
_h5_gen5G4(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const AIR = "**Aire d'un triangle** : $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$, avec la hauteur relative à cette base.";
const INEG = "**Inégalité triangulaire** : dans un triangle, la longueur de chaque côté est **strictement inférieure** à la somme des longueurs des deux autres côtés.";
const DRT = "**Droites remarquables** : la **médiatrice** d'un segment est la droite perpendiculaire à ce segment en son milieu ; la **hauteur** issue d'un sommet passe par ce sommet et est perpendiculaire au côté opposé ; la **médiane** issue d'un sommet passe par ce sommet et par le milieu du côté opposé.";
const pts = (n) => this.shuffle('ABCDEFGHIJKLMNPRSTUVXYZ'.split('')).slice(0, n);
if (fam === 'ineg_pal') return this._h5_gen5G4(t, this.randChoice(['ineg_max', 'ineg_intervalle']));
if (fam === 'codage_figure') {
const [K, L, M, H, I] = pts(5), ty = this.randChoice(['hauteur', 'mediane', 'mediatrice']);
const xA = this.randChoice([R(82, 98), R(122, 135), R(185, 198), R(222, 238)]);
const NOM = { hauteur: `la hauteur issue de $${K}$`, mediane: `la médiane issue de $${K}$`, mediatrice: `la médiatrice de $[${L}${M}]$` };
const BON = { hauteur: `$(${K}${H})$`, mediane: `$(${K}${I})$`, mediatrice: 'la droite $d$' };
return this._h5_mcq({
title: 'Lire les codages d\'une figure',
statement: `Sur la figure, les codages indiquent les angles droits et les longueurs égales.\n**Quelle droite est ${NOM[ty]} du triangle $${K}${L}${M}$ ?**\n${this._h5_triC(xA, { A: K, B: L, C: M, H, I }, { h: true, m: true, d: true })}`,
hint1: ty === 'hauteur' ? 'Cherche une droite qui passe par le sommet et qui forme un angle droit avec le côté opposé.' : ty === 'mediane' ? 'Cherche la droite qui part du sommet et qui arrive au point partageant le côté opposé en deux longueurs égales.' : 'Cherche la droite qui est perpendiculaire au côté et qui passe par son milieu : elle n\'a pas besoin de passer par le sommet.',
hint2: DRT,
solution: ty === 'hauteur' ? `La droite $(${K}${H})$ passe par le sommet $${K}$ et le codage indique un angle droit en $${H}$ avec $(${L}${M})$ : c'est **la hauteur issue de $${K}$**.` : ty === 'mediane' ? `La droite $(${K}${I})$ passe par le sommet $${K}$ et par $${I}$, que le codage désigne comme le milieu de $[${L}${M}]$ : c'est **la médiane issue de $${K}$**.` : `La droite $d$ est perpendiculaire à $[${L}${M}]$ (angle droit codé) et passe par son milieu $${I}$ : c'est **la médiatrice de $[${L}${M}]$**.`,
_v: { k: '5G4.codage', ty, K, H, I }
}, BON[ty], Object.keys(BON).filter(k => k !== ty).map(k => BON[k]).concat([`$(${K}${L})$`]));
}
if (fam === 'hauteur_ext') {
const [K, L, M, H] = pts(4), mode = this.randChoice(['saisie', 'saisie', 'ou', 'identifie']);
const left = Math.random() < 0.5, xA = left ? R(22, 42) : R(278, 298), names = left ? { A: K, B: L, C: M, H } : { A: K, B: M, C: L, H };
if (mode === 'ou') {
return this._h5_mcq({
title: 'Hauteur extérieure : où est le pied ?',
statement: `Le triangle $${K}${L}${M}$ a un angle **obtus** en $${L}$. On trace la hauteur issue de $${K}$.\n**Où se trouve le pied de cette hauteur ?**`,
hint1: `Fais un schéma à main levée d'un triangle ayant un angle obtus en $${L}$, puis trace la perpendiculaire à $(${L}${M})$ passant par $${K}$.`,
hint2: 'Dans un triangle qui a un angle obtus, il faut parfois prolonger un côté pour tracer une hauteur.',
solution: `L'angle en $${L}$ est obtus : la perpendiculaire à $(${L}${M})$ passant par $${K}$ rencontre cette droite **à l'extérieur du segment $[${L}${M}]$, du côté de $${L}$**. La hauteur issue de $${K}$ est donc à l'extérieur du triangle : on prolonge le côté $[${M}${L}]$ au-delà de $${L}$ pour la tracer.`,
_v: { k: '5G4.hext', mode, K, L, M }
}, `Sur la droite $(${L}${M})$, à l'extérieur du segment $[${L}${M}]$, du côté de $${L}$`, [`Sur le segment $[${L}${M}]$, entre $${L}$ et $${M}$`, `Au milieu du segment $[${L}${M}]$`, `Sur la droite $(${L}${M})$, à l'extérieur du segment $[${L}${M}]$, du côté de $${M}$`]);
}
if (mode === 'identifie') {
return this._h5_mcq({
title: 'Hauteur extérieure : l\'identifier',
statement: `Sur la figure, l'angle droit est codé et le côté a été prolongé en pointillés.\n**Quel segment est la hauteur issue de $${K}$ du triangle $${K}${L}${M}$ ?**\n${this._h5_triC(xA, names, { h: true })}`,
hint1: `La hauteur issue de $${K}$ passe par $${K}$ et forme un angle droit avec la droite $(${L}${M})$ : cherche le codage de l'angle droit.`,
hint2: DRT,
solution: `Le segment $[${K}${H}]$ est perpendiculaire à la droite $(${L}${M})$ (angle droit codé en $${H}$, sur le prolongement du côté) et il part du sommet $${K}$ : c'est **la hauteur issue de $${K}$**. Les côtés $[${K}${L}]$ et $[${K}${M}]$ ne sont pas perpendiculaires à $(${L}${M})$.`,
_v: { k: '5G4.hext', mode, K, H }
}, `$[${K}${H}]$`, [`$[${K}${L}]$`, `$[${K}${M}]$`, `$[${L}${M}]$`]);
}
const x = R(2, 6) + this.randChoice([0, 0.5]), y = R(5, 13);
return this._h5_q({
title: 'Hauteur extérieure : une longueur',
statement: `Sur la figure, $${H}$ est le pied de la hauteur issue de $${K}$, à l'extérieur du segment $[${L}${M}]$. Les points $${H}$, $${L}$ et $${M}$ sont alignés dans cet ordre, avec $${H}${L} = ${N(x)}$ cm et $${L}${M} = ${y}$ cm. La figure n'est pas en vraie grandeur.\n**Quelle est la longueur $${H}${M}$ (en cm) ?**\n${this._h5_triC(xA, names, { h: true })}`,
answer: this._h5_a(x + y),
hint1: `Le point $${L}$ se trouve entre $${H}$ et $${M}$ : comment se combinent les longueurs $${H}${L}$ et $${L}${M}$ ?`,
hint2: `Quand le pied de la hauteur est à l'extérieur du côté, on prolonge le côté : les deux longueurs s'ajoutent, $${H}${M} = ${H}${L} + ${L}${M}$.`,
solution: `**Étape 1** : le pied $${H}$ de la hauteur est à l'extérieur du segment $[${L}${M}]$ et les points $${H}$, $${L}$, $${M}$ sont alignés dans cet ordre.\n**Étape 2** : $${H}${M} = ${H}${L} + ${L}${M} = ${N(x)} + ${y} = ${N(x + y)}$ cm.`,
_v: { k: '5G4.hext', mode, x, y }
});
}
if (fam === 'justif_droite') {
const [K, L, M, P] = pts(4), ty = this.randChoice(['mediane', 'hauteur', 'mediatrice', 'equidist']);
const JUST = { mediane: 'Elle passe par un sommet et par le milieu du côté opposé', hauteur: 'Elle passe par un sommet et est perpendiculaire au côté opposé', mediatrice: 'Elle est perpendiculaire au segment en son milieu', equidist: 'Un point à égale distance des extrémités d\'un segment appartient à la médiatrice de ce segment' };
const FAUX = {
mediane: [JUST.hauteur, 'Elle est perpendiculaire à un côté en son milieu', 'Elle passe par un sommet'],
hauteur: [JUST.mediane, 'Elle est perpendiculaire à un côté en son milieu', 'Elle passe par un sommet'],
mediatrice: ['Elle coupe le segment en son milieu', 'Elle est perpendiculaire au segment', 'Elle passe par un sommet et par le milieu du côté opposé'],
equidist: ['Tout point d\'un segment appartient à sa médiatrice', 'Le milieu d\'un segment est le seul point de sa médiatrice', 'Deux longueurs égales forment toujours un angle droit']
};
const ST = {
mediane: `Dans le triangle $${K}${L}${M}$, le point $${P}$ appartient à $[${L}${M}]$ et $${L}${P} = ${P}${M}$.\n**Quelle justification permet d'affirmer que la droite $(${K}${P})$ est une médiane du triangle ?**`,
hauteur: `Dans le triangle $${K}${L}${M}$, le point $${P}$ est sur la droite $(${L}${M})$ et la droite $(${K}${P})$ est perpendiculaire à $(${L}${M})$.\n**Quelle justification permet d'affirmer que $(${K}${P})$ est une hauteur du triangle ?**`,
mediatrice: `Dans le triangle $${K}${L}${M}$, la droite $d$ passe par le milieu $${P}$ du segment $[${L}${M}]$ et elle est perpendiculaire à ce segment.\n**Quelle justification permet d'affirmer que $d$ est la médiatrice de $[${L}${M}]$ ?**`,
equidist: `Dans le triangle $${K}${L}${M}$, le point $${P}$ vérifie $${P}${L} = ${P}${M}$.\n**Quelle justification permet d'affirmer que $${P}$ appartient à la médiatrice de $[${L}${M}]$ ?**`
};
const SOL = {
mediane: `$${P}$ appartient à $[${L}${M}]$ et $${L}${P} = ${P}${M}$ : c'est le milieu de $[${L}${M}]$. La droite $(${K}${P})$ passe donc par le sommet $${K}$ et par le milieu du côté opposé : **c'est une médiane**.`,
hauteur: `La droite $(${K}${P})$ passe par le sommet $${K}$ et elle est perpendiculaire à $(${L}${M})$, qui porte le côté opposé : **c'est une hauteur**.`,
mediatrice: `La droite $d$ est perpendiculaire à $[${L}${M}]$ et passe par son milieu $${P}$ : **c'est la médiatrice de $[${L}${M}]$**, d'après sa définition.`,
equidist: `$${P}$ est à égale distance de $${L}$ et de $${M}$ : **il appartient à la médiatrice de $[${L}${M}]$**, d'après la propriété de la médiatrice.`
};
return this._h5_mcq({
title: 'Choisir une justification',
statement: ST[ty],
hint1: ty === 'mediane' ? 'La droite passe par un sommet : que sait-on du point où elle coupe le côté opposé ?' : ty === 'hauteur' ? 'La droite passe par un sommet : quelle est sa position par rapport au côté opposé ?' : ty === 'mediatrice' ? 'Il faut deux conditions réunies : une sur le milieu, l\'autre sur l\'angle droit.' : 'Rappelle-toi ce que l\'on sait des points situés à égale distance des extrémités d\'un segment.',
hint2: ({
mediane: `D'après les données, que représente le point $${P}$ pour le segment $[${L}${M}]$ ? Cherche l'option qui utilise ce point et le sommet $${K}$.`,
hauteur: `L'énoncé ne parle d'aucun milieu : il donne seulement une relation entre la droite $(${K}${P})$ et la droite $(${L}${M})$. Cherche l'option qui utilise exactement cette donnée.`,
mediatrice: 'Élimine les options qui n\'utilisent qu\'une seule des deux données de l\'énoncé, ou qui parlent d\'un sommet du triangle.',
equidist: `La donnée est une égalité de longueurs, $${P}${L} = ${P}${M}$ : ni milieu, ni angle droit. Cherche une propriété qui part d'une égalité de distances.`
})[ty],
solution: SOL[ty],
_v: { k: '5G4.just', ty }
}, JUST[ty], FAUX[ty]);
}
if (fam === 'codage_lecture') {
const [K, L, M, I, Z] = pts(5), mode = this.randChoice(['double', 'demi', 'mediatrice']);
const xA = this.randChoice([R(82, 98), R(122, 135), R(185, 198), R(222, 238)]), v = R(2, 12) + this.randChoice([0, 0, 0.5]);
const names = { A: K, B: L, C: M, I };
if (mode === 'mediatrice') {
return this._h5_q({
title: 'Lire une figure : médiatrice',
statement: `Sur la figure, la droite $d$ est tracée avec ses codages et le point $${Z}$ appartient à $d$. On sait que $${Z}${L} = ${N(v)}$ cm.\n**Quelle est la longueur $${Z}${M}$ (en cm) ?**\n${this._h5_triC(xA, names, { d: true, n: { name: Z, y: R(60, 95) } })}`,
answer: this._h5_a(v),
hint1: 'Regarde les codages de la droite $d$ : quelle est cette droite pour le segment dont les extrémités sont les deux autres points ?',
hint2: 'Un point de la médiatrice d\'un segment est à égale distance des extrémités de ce segment.',
solution: `Les codages montrent que $d$ est perpendiculaire à $[${L}${M}]$ en son milieu : c'est sa médiatrice. Comme $${Z}$ appartient à $d$, on a $${Z}${M} = ${Z}${L} = ${N(v)}$ cm.`,
_v: { k: '5G4.lect', mode, v }
});
}
const fig = this._h5_triC(xA, names, { m: true });
if (mode === 'double') {
return this._h5_q({
title: 'Lire une figure : milieu',
statement: `Sur la figure, on lit les codages et on sait que $${L}${I} = ${N(v)}$ cm.\n**Quelle est la longueur $${L}${M}$ (en cm) ?**\n${fig}`,
answer: this._h5_a(2 * v),
hint1: `Regarde le codage sur le côté $[${L}${M}]$ : que peux-tu dire du point $${I}$ ?`,
hint2: `Les deux petits traits indiquent que $${L}${I} = ${I}${M}$.`,
solution: `Le codage indique que $${I}$ est le milieu de $[${L}${M}]$, donc $${L}${M} = 2 \\times ${L}${I} = 2 \\times ${N(v)} = ${N(2 * v)}$ cm.`,
_v: { k: '5G4.lect', mode, v }
});
}
const w = 2 * v;
return this._h5_q({
title: 'Lire une figure : milieu',
statement: `Sur la figure, on lit les codages et on sait que $${L}${M} = ${N(w)}$ cm.\n**Quelle est la longueur $${L}${I}$ (en cm) ?**\n${fig}`,
answer: this._h5_a(v),
hint1: `Regarde le codage sur le côté $[${L}${M}]$ : que peux-tu dire du point $${I}$ ?`,
hint2: `Les deux petits traits indiquent que $${L}${I} = ${I}${M}$.`,
solution: `Le codage indique que $${I}$ est le milieu de $[${L}${M}]$, donc $${L}${I} = ${N(w)} \\div 2 = ${N(v)}$ cm.`,
_v: { k: '5G4.lect', mode, w }
});
}
if (fam === 'constat_arcs') {
const [E, F] = pts(2), mode = this.randChoice(['arcs', 'arcs', 'rayon']);
if (mode === 'rayon') {
const L = R(8, 16) + this.randChoice([0, 0.5]), r1 = R(3, Math.floor(L) - 3), r2 = L - r1;
return this._h5_q({
title: 'Construction : arcs qui se touchent',
statement: `On trace un segment $[${E}${F}]$ de $${N(L)}$ cm, puis un arc de cercle de centre $${E}$ et de rayon $${r1}$ cm.\n**Quel rayon (en cm) faut-il donner à l'arc de centre $${F}$ pour que les deux arcs se touchent en un seul point du segment $[${E}${F}]$ ?**`,
answer: this._h5_a(r2),
hint1: 'Les deux rayons, mis bout à bout, doivent mesurer exactement la longueur du segment.',
hint2: `Cherche le nombre qu'il faut ajouter à $${r1}$ pour obtenir $${N(L)}$.`,
solution: `Les arcs se touchent en un seul point du segment lorsque les deux rayons, mis bout à bout, ont exactement la longueur du segment. Le rayon cherché vaut donc $${N(L)} - ${r1} = ${N(r2)}$ cm.`,
_v: { k: '5G4.arcs', mode, L, r1 }
});
}
const r1 = R(3, 9), r2 = R(3, 9), kind = this.randChoice(['coupe', 'vide', 'touche']);
const L = kind === 'coupe' ? r1 + r2 - R(1, Math.min(r1, r2) - 1) : kind === 'vide' ? r1 + r2 + R(1, 4) : r1 + r2;
const S = r1 + r2;
const TXT = { coupe: 'Les arcs se coupent : on obtient un triangle', vide: 'Les arcs ne se coupent pas : aucun triangle n\'est possible', touche: 'Les arcs se touchent en un seul point du segment : les trois points sont alignés' };
return this._h5_mcq({
title: 'Trois longueurs : les arcs se coupent-ils ?',
statement: `On trace un segment $[${E}${F}]$ de $${L}$ cm, puis un arc de cercle de centre $${E}$ et de rayon $${r1}$ cm, et un arc de cercle de centre $${F}$ et de rayon $${r2}$ cm.\n**Que constate-t-on ?**`,
hint1: 'Additionne les deux rayons, puis compare le résultat à la longueur du segment.',
hint2: 'Si les deux rayons mis bout à bout sont plus courts que le segment, les arcs ne peuvent pas se rejoindre ; s\'ils ont exactement sa longueur, ils se touchent.',
solution: `Les deux rayons mis bout à bout mesurent $${r1} + ${r2} = ${S}$ cm, et le segment mesure $${L}$ cm.\n${kind === 'coupe' ? `Comme $${S} > ${L}$, les arcs **se coupent** : on obtient un triangle.` : kind === 'vide' ? `Comme $${S} < ${L}$, les arcs **ne se coupent pas** : aucun triangle n'est possible.` : `Comme $${S} = ${L}$, les arcs **se touchent en un seul point du segment** : les trois points sont alignés.`}`,
_v: { k: '5G4.arcs', mode, L, r1, r2 }
}, TXT[kind], Object.keys(TXT).filter(k => k !== kind).map(k => TXT[k]).concat(['On ne peut pas savoir sans connaître un angle']));
}
if (fam === 'mediane_preuve') {
const [A, B, C, I] = pts(4), T1 = `$${A}${B}${I}$`, T2 = `$${A}${C}${I}$`, mode = this.randChoice(['justif', 'etape', 'affirme', 'reciproque']);
if (mode === 'justif') {
return this._h5_mcq({
title: 'Démontrer : médiane et aires',
statement: `Dans le triangle $${A}${B}${C}$, le point $${I}$ est le milieu de $[${B}${C}]$. On veut démontrer que les triangles ${T1} et ${T2} ont la même aire.\n**Quelle justification est correcte ?**`,
hint1: 'L\'aire d\'un triangle dépend de deux longueurs : lesquelles ? Compare-les pour les deux triangles.',
hint2: `Les bases $[${B}${I}]$ et $[${I}${C}]$ sont sur la même droite, et les deux triangles ont le même sommet $${A}$ face à ces bases.`,
solution: `$${I}$ est le milieu de $[${B}${C}]$, donc $${B}${I} = ${I}${C}$ : les bases ont la même longueur. La hauteur issue de $${A}$ est perpendiculaire à la droite $(${B}${C})$ qui porte ces bases : les deux triangles ont donc **la même hauteur**. Avec la formule $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$, ils ont la même aire.\nAttention : ils ne sont en général pas superposables, et $(${A}${I})$ n'est en général pas perpendiculaire à $[${B}${C}]$.`,
_v: { k: '5G4.medp', mode, A, B, C, I }
}, `Ils ont des bases de même longueur ($${B}${I} = ${I}${C}$) et la même hauteur, issue de $${A}$`, [`Ils sont superposables, car $(${A}${I})$ est un axe de symétrie du triangle`, `Ils ont la même hauteur issue de $${A}$, et cela suffit`, `La droite $(${A}${I})$ est perpendiculaire à $[${B}${C}]$`]);
}
if (mode === 'etape') {
return this._h5_mcq({
title: 'Démontrer : compléter une preuve',
statement: `Voici une démonstration incomplète, dans le triangle $${A}${B}${C}$ où $${I}$ est le milieu de $[${B}${C}]$ :\n**Étape 1** : $${I}$ est le milieu de $[${B}${C}]$, donc $${B}${I} = ${I}${C}$.\n**Étape 2** : $\\ldots$\n**Étape 3** : $\\mathcal{A}_{${A}${B}${I}} = \\dfrac{${B}${I} \\times h}{2} = \\dfrac{${I}${C} \\times h}{2} = \\mathcal{A}_{${A}${C}${I}}$.\n**Quelle phrase complète l'étape 2 ?**`,
hint1: 'Regarde l\'étape 3 : une même lettre apparaît dans les deux calculs d\'aire. Que désigne-t-elle ?',
hint2: 'L\'étape 1 s\'occupe déjà des bases. Regarde ce qui, dans la formule de l\'aire, doit encore être commun aux deux triangles pour n\'utiliser qu\'une seule lettre.',
solution: `Il faut justifier la lettre $h$ de l'étape 3 : les triangles ${T1} et ${T2} ont **la même hauteur $h$, issue de $${A}$**, car cette hauteur est perpendiculaire à la droite $(${B}${C})$, qui porte leurs bases.\nAucune autre information n'est utile : $[${A}${B}]$ et $[${A}${C}]$ n'ont en général pas la même longueur.`,
_v: { k: '5G4.medp', mode, A, B, C, I }
}, `Les triangles ${T1} et ${T2} ont la même hauteur $h$, issue de $${A}$`, [`Les triangles ${T1} et ${T2} sont rectangles en $${I}$`, `Les côtés $[${A}${B}]$ et $[${A}${C}]$ ont la même longueur`, `Les triangles ${T1} et ${T2} ont le même périmètre`]);
}
if (mode === 'affirme') {
return this._h5_mcq({
title: 'Démontrer : ce que dit la médiane',
statement: `Dans le triangle $${A}${B}${C}$, la droite $(${A}${I})$ est la médiane issue de $${A}$ : $${I}$ est le milieu de $[${B}${C}]$.\n**Que peut-on affirmer à coup sûr ?**`,
hint1: 'Une médiane passe par le milieu du côté opposé, mais elle n\'est en général pas perpendiculaire à ce côté.',
hint2: `Compare les triangles ${T1} et ${T2} : leurs bases $[${B}${I}]$ et $[${I}${C}]$, puis leur hauteur issue de $${A}$.`,
solution: `Les triangles ${T1} et ${T2} ont des bases de même longueur ($${B}${I} = ${I}${C}$) et la même hauteur issue de $${A}$ : ils ont **la même aire**.\nEn revanche, ils ne sont en général ni superposables, ni de même périmètre, et $(${A}${I})$ n'est en général pas perpendiculaire à $(${B}${C})$.`,
_v: { k: '5G4.medp', mode, A, B, C, I }
}, `Les triangles ${T1} et ${T2} ont la même aire`, [`Les triangles ${T1} et ${T2} sont superposables`, `Les triangles ${T1} et ${T2} ont le même périmètre`, `La droite $(${A}${I})$ est perpendiculaire à $(${B}${C})$`]);
}
const x = R(4, 40) + this.randChoice([0, 0.5]);
return this._h5_q({
title: 'Démontrer : médiane et aire totale',
statement: `Dans le triangle $${A}${B}${C}$, le point $${I}$ est le milieu de $[${B}${C}]$. Le triangle ${T1} a une aire de $${N(x)}$ cm².\n**Quelle est l'aire (en cm²) du triangle $${A}${B}${C}$ ?**`,
answer: this._h5_a(2 * x),
hint1: `Compare les triangles ${T1} et ${T2} : que peux-tu dire de leurs bases et de leur hauteur issue de $${A}$ ?`,
hint2: `$${B}${I} = ${I}${C}$ et la hauteur issue de $${A}$ est commune : les triangles ${T1} et ${T2} ont la même aire.`,
solution: `**Étape 1** : $${I}$ est le milieu de $[${B}${C}]$, donc $${B}${I} = ${I}${C}$ ; les triangles ${T1} et ${T2} ont aussi la même hauteur issue de $${A}$. Ils ont donc la même aire : $${N(x)}$ cm² chacun.\n**Étape 2** : $\\mathcal{A}_{${A}${B}${C}} = 2 \\times ${N(x)} = ${N(2 * x)}$ cm².`,
_v: { k: '5G4.medp', mode, x }
});
}
if (fam === 'mediane_double') {
const [A, B, C, I, J] = pts(5), S = 4 * R(3, 25), S2 = S / 2, S4 = S / 4;
return this._h5_q({
title: 'Défi : deux médianes successives',
statement: `Dans le triangle $${A}${B}${C}$, le point $${I}$ est le milieu de $[${B}${C}]$ et $${J}$ est le milieu de $[${A}${I}]$. Le triangle $${A}${B}${C}$ a une aire de $${S}$ cm².\n**Quelle est l'aire (en cm²) du triangle $${A}${B}${J}$ ?**`,
answer: this._h5_a(S4),
hint1: `Repère deux médianes : $(${A}${I})$ dans le triangle $${A}${B}${C}$, puis celle issue de $${B}$ dans le triangle $${A}${B}${I}$.`,
hint2: 'Une médiane partage un triangle en deux triangles de même aire : applique cette propriété deux fois.',
solution: `**Étape 1** : $(${A}${I})$ est la médiane issue de $${A}$ du triangle $${A}${B}${C}$, donc $\\mathcal{A}_{${A}${B}${I}} = ${S} \\div 2 = ${S2}$ cm².\n**Étape 2** : dans le triangle $${A}${B}${I}$, $${J}$ est le milieu de $[${A}${I}]$, donc $(${B}${J})$ est la médiane issue de $${B}$ : $\\mathcal{A}_{${A}${B}${J}} = ${S2} \\div 2 = ${S4}$ cm².\n**Conclusion** : l'aire du triangle $${A}${B}${J}$ est $${S4}$ cm².`,
_v: { k: '5G4.medd', S }
});
}
if (fam === 'mediatrice_dist') {
const d = R(3, 15) + this.randChoice([0, 0.5]), v = R(0, 1);
const [M, E, F] = pts(3), [K, X, Y, Z] = pts(4);
return this._h5_q({
title: v ? 'Point de la médiatrice' : 'Point équidistant et médiatrice',
statement: v ? `Le point $${M}$ appartient à la médiatrice du segment $[${E}${F}]$, et $${M}${E} = ${N(d)}$ cm.\n**Quelle est la longueur $${M}${F}$ (en cm) ?**` : `Le point $${K}$ est le point d'intersection des médiatrices du triangle $${X}${Y}${Z}$, et $${K}${X} = ${N(d)}$ cm.\n**Quelle est la longueur $${K}${Z}$ (en cm) ?**`,
answer: this._h5_a(d),
hint1: v ? 'Quelle propriété ont les points de la médiatrice d\'un segment vis-à-vis des extrémités de ce segment ?' : 'Ce point appartient aux trois médiatrices : à quelle distance est-il de chacun des sommets ?',
hint2: "**Médiatrice** : tout point de la médiatrice d'un segment est à **égale distance** des extrémités de ce segment. Les trois médiatrices d'un triangle se coupent au centre du cercle circonscrit.",
solution: v ? `$${M}$ est sur la médiatrice de $[${E}${F}]$, donc $${M}${F} = ${M}${E} = ${N(d)}$ cm.` : `$${K}$ est sur les médiatrices de $[${X}${Y}]$ et de $[${Y}${Z}]$, donc $${K}${X} = ${K}${Y}$ et $${K}${Y} = ${K}${Z}$. Ainsi $${K}${Z} = ${K}${X} = ${N(d)}$ cm : $${K}$ est le centre du cercle circonscrit à $${X}${Y}${Z}$.`,
_v: { k: '5G4.id', d }
});
}
if (fam === 'droites_vocab') {
const [P, Q, S] = pts(3), tri = `$${P}${Q}${S}$`, side = `[${Q}${S}]`;
const kind = this.randChoice(['hauteur', 'mediane', 'mediatrice']);
const NOM = { hauteur: `la hauteur issue de $${P}$`, mediane: `la médiane issue de $${P}$`, mediatrice: `la médiatrice de $${side}$` };
const DEF = {
hauteur: `la droite qui passe par $${P}$ et qui est perpendiculaire à $(${Q}${S})$`,
mediane: `la droite qui passe par $${P}$ et par le milieu de $${side}$`,
mediatrice: `la droite perpendiculaire à $${side}$ en son milieu`
};
const mode = this.randChoice(['def2nom', 'nom2def', 'equi', 'equi']);
const H2 = DRT;
if (mode === 'equi') {
const M = pts(4).find(x => ![P, Q, S].includes(x));
return this._h5_mcq({
title: 'Droites remarquables : point équidistant',
statement: `Dans le triangle ${tri}, un point $${M}$ vérifie $${M}${Q} = ${M}${S}$.\n**Que peut-on affirmer à coup sûr ?**`,
hint1: `Un point à égale distance de $${Q}$ et de $${S}$ n'est pas forcément sur le segment $${side}$ : pense à la droite formée par tous ces points.`,
hint2: "**Médiatrice** : un point est à égale distance des extrémités d'un segment si et seulement s'il appartient à la médiatrice de ce segment.",
solution: `$${M}$ est à égale distance de $${Q}$ et de $${S}$, donc $${M}$ appartient à **la médiatrice de $${side}$**.\nAttention : $${M}$ n'est pas forcément le milieu de $${side}$ (il peut être en dehors du segment), et rien n'indique qu'il soit sur une droite passant par $${P}$.`,
_v: { k: '5G4.voc', mode, P, Q, S }
}, `$${M}$ appartient à la médiatrice de $${side}$`, [`$${M}$ est le milieu de $${side}$`, `$${M}$ appartient à la médiane issue de $${P}$`, `$${M}$ appartient à la hauteur issue de $${P}$`]);
}
if (mode === 'def2nom') {
const dist = Object.keys(NOM).filter(k => k !== kind).map(k => NOM[k]);
dist.push(kind === 'mediatrice' ? `la médiatrice de $[${P}${Q}]$` : kind === 'hauteur' ? `la hauteur issue de $${Q}$` : `la médiane issue de $${S}$`);
return this._h5_mcq({
title: 'Droites remarquables : nommer une droite',
statement: `Dans le triangle ${tri}, comment s'appelle ${DEF[kind]} ?`,
hint1: kind === 'mediane' ? 'Le mot « médiane » évoque le « milieu » : une médiane relie un sommet à un milieu.' : 'Regarde si la droite passe par un sommet du triangle et si elle forme un angle droit avec un côté.',
hint2: H2,
solution: `Il s'agit de **${NOM[kind]}**.\n${kind === 'hauteur' ? `Elle passe par le sommet $${P}$ et elle est perpendiculaire au côté opposé $(${Q}${S})$ : c'est une hauteur (pas une médiane, qui passerait par le milieu de $${side}$).` : kind === 'mediane' ? `Elle passe par le sommet $${P}$ et par le milieu du côté opposé $${side}$ : c'est une médiane (elle n'est en général pas perpendiculaire à $${side}$).` : `Elle est perpendiculaire à $${side}$ et passe par son milieu : c'est une médiatrice ; en général, elle ne passe par aucun sommet du triangle.`}`,
_v: { k: '5G4.voc', mode, kind, P, Q, S }
}, NOM[kind], dist);
}
const dist = Object.keys(DEF).filter(k => k !== kind).map(k => DEF[k]);
dist.push(kind === 'hauteur' ? `la droite qui passe par $${P}$ et qui est parallèle à $(${Q}${S})$` : kind === 'mediane' ? `la droite qui passe par $${Q}$ et par le milieu de $[${P}${S}]$` : `la droite qui coupe $${side}$ en son milieu`);
return this._h5_mcq({
title: 'Droites remarquables : définition',
statement: `Dans le triangle ${tri}, qu'appelle-t-on **${NOM[kind]}** ?`,
hint1: kind === 'mediatrice' ? 'Une médiatrice est définie à partir d\'un segment seulement : on ne parle d\'aucun sommet.' : `La droite cherchée passe par le sommet $${P}$ : à quoi doit-elle être reliée sur le côté opposé ?`,
hint2: H2,
solution: `${NOM[kind].charAt(0).toUpperCase() + NOM[kind].slice(1)} est **${DEF[kind]}**.`,
_v: { k: '5G4.voc', mode, kind, P, Q, S }
}, DEF[kind], dist);
}
if (fam === 'aire_simple') {
const b = R(3, 15), h = R(2, 12) * (b % 2 ? 2 : 1);
return this._h5_q({
title: 'Aire d\'un triangle (application)',
statement: `Un triangle a une base de $${b}$ cm et une hauteur relative à cette base de $${h}$ cm.\n**Quelle est son aire (en cm²) ?**`,
answer: this._h5_a(b * h / 2),
hint1: 'Applique la formule de l\'aire du triangle : n\'oublie pas la division par 2.',
hint2: AIR,
solution: `$\\mathcal{A} = \\dfrac{${b} \\times ${h}}{2} = \\dfrac{${b * h}}{2} = ${N(b * h / 2)}$.\n**Conclusion** : l'aire est $${N(b * h / 2)}$ cm².`,
_v: { k: '5G4.aire', b, h }
});
}
if (fam === 'cercle_circ') {
const half = Math.random() < 0.4, r = half ? R(5, 25) : R(3, 12) + this.randChoice([0, 0, 0.5]);
const [A, B, C] = pts(3), [s1, s2] = this.shuffle([A, B, C]).slice(0, 2);
const res = half ? r / 2 : 2 * r;
return this._h5_q({
title: 'Cercle circonscrit',
statement: half
? `Le point $O$ est le point de concours des médiatrices du triangle $${A}${B}${C}$. Le cercle de centre $O$ qui passe par $${A}$, $${B}$ et $${C}$ a un diamètre de $${N(r)}$ cm.\n**Quelle est la longueur $O${s1}$ (en cm) ?**`
: `Le point $O$ est le point de concours des médiatrices du triangle $${A}${B}${C}$, et $O${s1} = ${N(r)}$ cm.\n**Quel est le diamètre (en cm) du cercle passant par $${A}$, $${B}$ et $${C}$ ?**`,
answer: this._h5_a(res),
hint1: half ? 'La distance du centre d\'un cercle à un point du cercle est son rayon : quel lien y a-t-il entre rayon et diamètre ?' : 'Le point de concours des médiatrices est à égale distance des trois sommets : c\'est le centre d\'un cercle particulier. Quel est son rayon ?',
hint2: "Le point de concours des médiatrices d'un triangle est le **centre du cercle circonscrit** au triangle ; le diamètre d'un cercle est le double de son rayon.",
solution: half
? `**Étape 1** : $O$ est sur les trois médiatrices, donc $O${A} = O${B} = O${C}$ : c'est le rayon du cercle circonscrit.\n**Étape 2** : rayon $= ${N(r)} \\div 2 = ${N(res)}$ cm, donc $O${s1} = ${N(res)}$ cm.`
: `**Étape 1** : $O$ est sur les trois médiatrices, donc $O${A} = O${B} = O${C} = ${N(r)}$ cm (en particulier $O${s2} = O${s1}$) : le cercle de centre $O$ et de rayon $${N(r)}$ cm passe par $${A}$, $${B}$ et $${C}$.\n**Étape 2** : diamètre $= 2 \\times ${N(r)} = ${N(res)}$ cm.`,
_v: { k: '5G4.diam', r, half }
});
}
if (fam === 'droite_fig') {
const ty = this.randChoice(['hauteur', 'mediane', 'mediatrice']), xA = ty === 'mediane' ? R(90, 140) : ty === 'hauteur' ? R(90, 230) : R(80, 120);
const NAMES = { hauteur: 'la hauteur issue de A', mediane: 'la médiane issue de A', mediatrice: 'la médiatrice de [BC]' };
return this._h5_mcq({
title: 'Reconnaître une droite remarquable',
statement: `**Quelle droite remarquable du triangle $ABC$ a été tracée en rouge ?** (les codages sont à lire attentivement)\n${this._h5_triH(xA, { line: ty })}`,
hint1: 'Regarde les codages : y a-t-il un angle droit ? des segments de même longueur ? la droite passe-t-elle par un sommet ?',
hint2: "**Droites remarquables** : la **médiatrice** d'un segment est perpendiculaire à ce segment en son milieu ; la **hauteur** issue d'un sommet passe par ce sommet et est perpendiculaire au côté opposé ; la **médiane** issue d'un sommet passe par ce sommet et par le milieu du côté opposé.",
solution: ty === 'hauteur' ? 'La droite rouge passe par $A$ et est perpendiculaire à $(BC)$ (codage de l\'angle droit) : c\'est **la hauteur issue de A**.' : ty === 'mediane' ? 'La droite rouge passe par $A$ et par le milieu $I$ de $[BC]$ (codage des longueurs égales), sans angle droit : c\'est **la médiane issue de A**.' : 'La droite rouge est perpendiculaire à $[BC]$ en son milieu $I$ et ne passe pas par $A$ : c\'est **la médiatrice de [BC]**.',
_v: { k: '5G4.fig', ty }
}, NAMES[ty], Object.keys(NAMES).filter(k => k !== ty).map(k => NAMES[k]).concat([ty === 'mediatrice' ? 'la médiatrice de [AB]' : 'la hauteur issue de B']));
}
if (fam === 'aire_tri_fig') {
const obt = Math.random() < 0.5, gauche = obt && Math.random() < 0.5, b = R(4, 12);
const h = !obt && b === 4 ? R(3, 7) : R(3, 9), dmax = Math.hypot(b, h);
const side = gauche ? Math.floor(dmax) + R(1, 3) : obt ? h + R(1, 4) : h + R(1, Math.min(4, Math.ceil(dmax) - 1 - h));
const xA = gauche ? R(34, 46) : obt ? R(275, 300) : R(100, 220);
return this._h5_q({
title: obt ? 'Aire d\'un triangle (hauteur extérieure)' : 'Aire d\'un triangle sur une figure',
statement: `Sur la figure (qui n'est pas en vraie grandeur), $BC = ${b}$ cm, $AH = ${h}$ cm et $AC = ${side}$ cm.\n**Quelle est l'aire du triangle $ABC$ (en cm²) ?**\n${this._h5_triH(xA, { lab: { base: `${b} cm`, h: `${h} cm`, side: `${side} cm` } })}`,
answer: this._h5_a(b * h / 2),
hint1: 'Repère la hauteur tracée et le côté auquel elle est perpendiculaire : seule cette longueur et ce côté servent au calcul.',
hint2: AIR + ' La hauteur peut être à l\'extérieur du triangle (triangle obtusangle) : on prolonge alors le côté.',
solution: `**Étape 1** : $[AH]$ est la hauteur relative au côté $[BC]$ ; la longueur $AC$ ne sert pas.\n**Étape 2** : $\\mathcal{A} = \\dfrac{BC \\times AH}{2} = \\dfrac{${b} \\times ${h}}{2} = ${N(b * h / 2)}$.\n**Conclusion** : l'aire est $${N(b * h / 2)}$ cm².`,
_v: { k: '5G4.aire', b, h }
});
}
if (fam === 'aire_composee') {
const L = R(5, 14), l = R(3, 9), h = R(2, 8);
return this._h5_q({
title: 'Aire d\'une figure composée',
statement: `Une figure est formée d'un rectangle de $${L}$ cm sur $${l}$ cm, surmonté d'un triangle dont la base est le côté de $${L}$ cm du rectangle et dont la hauteur relative à cette base mesure $${h}$ cm.\n**Quelle est l'aire de la figure (en cm²) ?**`,
answer: this._h5_a(L * l + L * h / 2),
hint1: 'Découpe la figure en deux figures simples, calcule l\'aire de chacune, puis additionne.',
hint2: AIR + ' Aire du rectangle : $L \\times \\ell$.',
solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}$ cm².\n**Étape 2** : triangle : $\\dfrac{${L} \\times ${h}}{2} = ${N(L * h / 2)}$ cm².\n**Étape 3** : total : $${L * l} + ${N(L * h / 2)} = ${N(L * l + L * h / 2)}$ cm².`,
_v: { k: '5G4.comp', L, l, h }
});
}
if (fam === 'aire_composee2') {
const L = R(8, 16), l = R(6, 12), a = R(2, l - 2), b = R(2, L - 4), c = R(2, L - b - 1);
const A1 = a * b / 2, A2 = c * (l - a) / 2, tot = L * l - A1 - A2;
return this._h5_q({
title: 'Défi : aire par soustraction',
statement: `Dans un rectangle $ABCD$ avec $AB = ${L}$ cm et $BC = ${l}$ cm, on découpe deux coins triangulaires rectangles :\n- l'un a des côtés de l'angle droit de $${a}$ cm et $${b}$ cm ;\n- l'autre a des côtés de l'angle droit de $${c}$ cm et $${l - a}$ cm.\n**Quelle est l'aire (en cm²) de la plaque restante ?**`,
answer: this._h5_a(tot),
hint1: 'Calcule l\'aire du rectangle entier, puis l\'aire de chacun des deux triangles découpés.',
hint2: AIR + ' Dans un triangle rectangle, les côtés de l\'angle droit sont une base et la hauteur associée.',
solution: `**Étape 1** : rectangle : $${L} \\times ${l} = ${L * l}$ cm².\n**Étape 2** : triangles : $\\dfrac{${a} \\times ${b}}{2} = ${N(A1)}$ cm² et $\\dfrac{${c} \\times ${l - a}}{2} = ${N(A2)}$ cm².\n**Étape 3** : $${L * l} - ${N(A1)} - ${N(A2)} = ${N(tot)}$ cm².\n**Conclusion** : l'aire restante est $${N(tot)}$ cm².`,
_v: { k: '5G4.comp2', L, l, a, b, c }
});
}
if (fam === 'ineg_intervalle') {
const a = R(3, 12), b = R(3, 12, [a]);
return this._h5_q({
title: 'Pour aller plus loin : longueurs possibles',
statement: `**Pour aller plus loin** : on admet l'**inégalité triangulaire** (chaque côté d'un triangle est strictement plus court que la somme des deux autres).\nDans un triangle $ABC$, $AB = ${a}$ cm et $BC = ${b}$ cm. La longueur $AC$, en cm, est un **nombre entier**.\n**Combien de valeurs sont possibles pour $AC$ ?**`,
answer: String(2 * Math.min(a, b) - 1),
hint1: 'Cherche la plus petite et la plus grande valeur possible pour $AC$ en appliquant l\'inégalité triangulaire dans les deux sens.',
hint2: INEG + ' Ainsi, $AC$ doit être strictement inférieur à $AB + BC$, et $AC + $ le plus petit côté connu doit dépasser le plus grand.',
solution: `**Étape 1** : $AC < ${a} + ${b} = ${a + b}$.\n**Étape 2** : le plus grand côté connu ($${Math.max(a, b)}$ cm) doit être inférieur à $AC + ${Math.min(a, b)}$, donc $AC > ${Math.max(a, b) - Math.min(a, b)}$.\n**Étape 3** : les entiers strictement compris entre $${Math.abs(a - b)}$ et $${a + b}$ vont de $${Math.abs(a - b) + 1}$ à $${a + b - 1}$.\n**Conclusion** : il y a $${2 * Math.min(a, b) - 1}$ valeurs possibles.`,
_v: { k: '5G4.int', a, b }
});
}
if (fam === 'ineg_max') {
const a = R(3, 15), b = R(3, 15), dec = Math.random() < 0.5;
return this._h5_q({
title: 'Pour aller plus loin : plus grande longueur possible',
statement: `**Pour aller plus loin** : on admet l'**inégalité triangulaire** (chaque côté d'un triangle est strictement plus court que la somme des deux autres).\nOn veut construire un triangle $EFG$ avec $EF = ${a}$ cm et $FG = ${b}$ cm. La longueur $EG$ s'exprime en ${dec ? 'millimètres par un nombre entier' : 'centimètres par un nombre entier'}.\n**Quelle est la plus grande valeur possible de $EG$ (en ${dec ? 'mm' : 'cm'}) ?**`,
answer: String(dec ? (a + b) * 10 - 1 : a + b - 1),
hint1: dec ? 'Convertis d\'abord les longueurs en millimètres, puis applique l\'inégalité triangulaire.' : 'La longueur $EG$ doit être strictement inférieure à une certaine somme.',
hint2: INEG,
solution: `**Étape 1** : $EG < EF + FG = ${a} + ${b} = ${a + b}$ cm${dec ? `, soit $${(a + b) * 10}$ mm` : ''} (l'égalité donnerait des points alignés).\n**Étape 2** : le plus grand entier strictement inférieur est $${dec ? (a + b) * 10 - 1 : a + b - 1}$.\n**Conclusion** : $EG$ vaut au plus $${dec ? (a + b) * 10 - 1 : a + b - 1}$ ${dec ? 'mm' : 'cm'}.`,
_v: { k: '5G4.max', a, b, dec }
});
}
const b = 2 * R(3, 10), h = R(3, 12), A = b * h / 2;
return this._h5_q({
title: 'Défi : médiane et aires',
statement: `Dans le triangle $ABC$, $I$ est le milieu de $[BC]$. On sait que $BC = ${b}$ cm et que la hauteur issue de $A$ mesure $${h}$ cm.\n**Quelle est l'aire du triangle $ABI$ (en cm²) ?**`,
answer: this._h5_a(A / 2),
hint1: 'Les triangles $ABI$ et $ABC$ ont la même hauteur issue de $A$ : compare leurs bases.',
hint2: AIR + ' Pour le triangle $ABI$, la base est $[BI]$ et la hauteur est celle issue de $A$.',
solution: `**Étape 1** : $BI = ${b} \\div 2 = ${b / 2}$ cm.\n**Étape 2** : la hauteur issue de $A$ est la même pour $ABI$ : $\\mathcal{A}_{ABI} = \\dfrac{${b / 2} \\times ${h}}{2} = ${N(A / 2)}$ cm².\n**Conclusion** : l'aire de $ABI$ est $${N(A / 2)}$ cm² (la moitié de celle de $ABC$).`,
_v: { k: '5G4.med', b, h }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G4() {
const A = 2 * rnd(10, 40, [30]), B = (180 - A) / 2;
const v = { A, B, C: B }, sorte = rnd(1, 3);
if (sorte === 2) {
return {
type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 2, v,
lignes: [`$\\widehat{B} = \\widehat{C}$`, `$\\widehat{B} + \\widehat{C} = 90^\\circ - ${A}^\\circ = ${90 - A}^\\circ$`, `$\\widehat{C} = ${(90 - A) / 2}^\\circ$`],
pourquoi: 'La somme des trois angles d\'un triangle est $180^\\circ$, et non $90^\\circ$.',
correction: `$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}^\\circ$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
indice: 'Quelle est la somme des trois angles d\'un triangle ?', indice2: 'Les angles en $B$ et en $C$ se partagent ce qui reste.'
};
}
if (sorte === 1) {
return {
type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 1, v,
lignes: [`$\\widehat{B} = \\widehat{A} = ${A}^\\circ$`, `$\\widehat{C} = 180^\\circ - ${A}^\\circ - ${A}^\\circ$`, `$\\widehat{C} = ${180 - 2 * A}^\\circ$`],
pourquoi: 'Isocèle en $A$ : ce sont les angles **à la base**, $\\widehat{B}$ et $\\widehat{C}$, qui sont égaux.',
correction: `$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}^\\circ$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
indice: 'Dessine le triangle et code les deux côtés égaux.', indice2: 'Les angles égaux sont opposés aux côtés égaux.'
};
}
return {
type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 3, v,
lignes: [`$\\widehat{B} = \\widehat{C}$`, `$\\widehat{B} + \\widehat{C} = 180^\\circ - ${A}^\\circ = ${180 - A}^\\circ$`, `$\\widehat{C} = ${180 - A}^\\circ$`],
pourquoi: `$${180 - A}^\\circ$ est la mesure des deux angles **réunis** : il faut partager en deux.`,
correction: `$\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
indice: 'Vérifie que la somme des trois angles fait bien $180^\\circ$.', indice2: 'Deux angles égaux se partagent leur somme.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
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
methode_5G4(tier) {
if (tier < 2 || tier > 3) return null;
const a = rnd(35, 80), b = rnd(35, 80, [a]);
return ordre({
redaction: true, sujet: `$ABC$ est un triangle avec $\\widehat{A} = ${a}^\\circ$ et $\\widehat{B} = ${b}^\\circ$. On veut calculer $\\widehat{C}$. Les étapes sont mélangées.`,
etapes: ['Dans un triangle, la somme des mesures des angles est égale à $180^\\circ$.', `On applique cette propriété au triangle $ABC$ : $${a} + ${b} + \\widehat{C} = 180$.`, `En ajoutant les deux angles connus, l'égalité devient $${a + b} + \\widehat{C} = 180$.`, `On retire $${a + b}$ aux deux membres : $\\widehat{C} = 180 - ${a + b}$.`, `L'angle $\\widehat{C}$ mesure donc $${180 - a - b}^\\circ$.`],
retenir: 'On cite la propriété, on l\'applique à la figure, on calcule, puis on conclut par une phrase.'
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, c = INK, size = 14) => `<text x="${R(x)}" y="${R(y)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5G4(tier) {
if (tier > 3) return null;
const h = 110, d = 60, fig = (label, plus) => svg(240, 165, label, `<polygon points="120,25 ${120 - d},${25 + h} ${120 + d},${25 + h}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>` + L(120, 25, 120, 25 + h, RED) + `<path d="M 120 ${25 + h - 10} h 10 v 10" fill="none" stroke="${INK}" stroke-width="1.6"/>` + L(84, 78, 96, 84, RED) + L(144, 84, 156, 78, RED) + T(120, 18, 'A') + T(120 - d - 11, 25 + h + 6, 'B') + T(120 + d + 11, 25 + h + 6, 'C') + T(120, 25 + h + 20, 'H') + (plus || ''));
if (tier === 1) {
const b = 2 * rnd(2, 12) + (Math.random() < 0.3 ? 1 : 0);
return exo({
title: 'Hauteur d\'un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
statement: `${fig(`Triangle ABC isocèle en A. La hauteur issue de A coupe le côté BC en H. BC = ${b} cm.`)}$ABC$ est isocèle en $A$ et $BC = ${b}$ cm. La hauteur issue de $A$ coupe $[BC]$ en $H$. Quelle est la longueur $BH$, en cm ?`, answer: txt(b / 2),
hint1: 'Dans un triangle isocèle, l\'axe de symétrie passe par le sommet principal.', hint2: 'La hauteur issue de $A$ est aussi la médiatrice de $[BC]$.',
solution: `Dans un triangle isocèle en $A$, la hauteur issue de $A$ est aussi la médiane et la médiatrice de $[BC]$ : $H$ est le milieu de $[BC]$.\n\n$BH = ${b} \\div 2 = ${dec(b / 2)}$ cm.`
});
}
if (tier === 2) {
const A = 2 * rnd(12, 55);
return exo({
title: 'Bissectrice d\'un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
statement: `${fig(`Triangle ABC isocèle en A. La médiane issue de A coupe le côté BC en H. Angle BAC : ${A} degrés.`)}$ABC$ est isocèle en $A$ et $\\widehat{BAC} = ${A}^\\circ$. La médiane issue de $A$ coupe $[BC]$ en $H$. Combien mesure l'angle $\\widehat{ABH}$, en degrés ?`, answer: String(90 - A / 2),
hint1: 'La médiane issue de $A$ est portée par l\'axe de symétrie du triangle.', hint2: 'Le triangle $ABH$ est rectangle en $H$ ; que vaut l\'angle $\\widehat{BAH}$ ?',
solution: `La médiane issue de $A$ est l'axe de symétrie du triangle isocèle : elle est aussi la hauteur et la bissectrice issues de $A$.\n\nDonc $\\widehat{BAH} = ${A} \\div 2 = ${A / 2}^\\circ$ et $\\widehat{AHB} = 90^\\circ$. Ainsi $\\widehat{ABH} = 180 - 90 - ${A / 2} = ${90 - A / 2}^\\circ$.`
});
}
const c = 2 * rnd(2, 30);
return pick([() => exo({
title: 'Droites remarquables d\'un triangle équilatéral', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
statement: `$ABC$ est un triangle équilatéral de côté $${c}$ cm. La hauteur issue de $A$ coupe $[BC]$ en $H$. Une fourmi part de $B$, suit $[BA]$, puis $[AC]$, puis $[CB]$, et s'arrête en $H$. Quelle distance parcourt-elle, en cm ?`, answer: String(3 * c - c / 2),
hint1: 'Un triangle équilatéral est isocèle en chacun de ses sommets.', hint2: '$H$ est le milieu de $[BC]$.',
solution: `Dans un triangle équilatéral, chaque hauteur est aussi une médiane, une médiatrice et une bissectrice : $CH = ${c} \\div 2 = ${c / 2}$ cm.\n\nLa fourmi parcourt $BA + AC + CH = ${c} + ${c} + ${c / 2} = ${2 * c + c / 2}$ cm.`
}), () => {
const a = rnd(20, 70, [45]);
return exo({
title: 'Médiane ou hauteur : reconnaître un triangle isocèle', skill: 'Utiliser les droites remarquables d\'un triangle particulier',
statement: `Dans le triangle $ABC$, la hauteur issue de $A$ passe par le milieu de $[BC]$. On sait que $\\widehat{ABC} = ${a}^\\circ$. Combien mesure l'angle $\\widehat{BAC}$, en degrés ?`, answer: String(180 - 2 * a),
hint1: 'Cette hauteur est perpendiculaire à $[BC]$ en son milieu : quelle droite remarquable est-ce aussi ?', hint2: '$A$ est sur la médiatrice de $[BC]$ : compare $AB$ et $AC$.',
solution: `La hauteur issue de $A$ est perpendiculaire à $[BC]$ et passe par son milieu : c'est la médiatrice de $[BC]$. Le point $A$ est donc à égale distance de $B$ et de $C$ : $ABC$ est isocèle en $A$.\n\nSes angles à la base sont égaux : $\\widehat{BAC} = 180 - 2 \\times ${a} = ${180 - 2 * a}^\\circ$.`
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
const cherche = G.atelier.cherche;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const polygone = G.atelierFigures.polygone;
const point = G.atelierFigures.point;
const nom = G.atelierFigures.nom;
const droit = G.atelierFigures.droit;
const repere = G.atelierFigures.repere;
const NOMS = [['R', 'S', 'T'], ['E', 'F', 'G'], ['M', 'N', 'P'], ['I', 'J', 'K'], ['U', 'V', 'W']];
const demi = (b, h) => `\\dfrac{${b} \\times ${h}}{2}`;
const quadrillage = (c, l, u, dit, dessin) => {
const p = ([x, y]) => [x * u, (l - y) * u];
let s = '';
for (let i = 0; i <= c; i++) s += L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.6 });
for (let j = 0; j <= l; j++) s += L(0, j * u, c * u, j * u, { c: C.gris, w: 0.6 });
return fig(dit, s + dessin(p));
};
const coord = (P) => P.map(([x, y]) => `(${x} ; ${y})`).join(', ');
const CASES = 'Positions comptées en carreaux depuis le coin en bas à gauche.';
const D = {
hauteur: 'Une hauteur part d\'un sommet et forme un angle droit avec le côté opposé. Est-ce bien ce qui est décrit ici ?',
mediane: 'Une médiane relie un sommet au milieu du côté opposé. Est-ce bien ce qui est décrit ici ?',
mediatrice: 'Une médiatrice coupe un côté à angle droit en son milieu. Ces deux informations sont-elles là ?',
sommet: 'C\'est le bon type de droite, mais pas le bon endroit. Relis de quel sommet ou de quel côté il s\'agit.'
};
const sorte = (t) => (/médiatrice/.test(t) ? 'mediatrice' : /médiane/.test(t) ? 'mediane' : /hauteur/.test(t) ? 'hauteur' : '');
const nets = (juste, F) => { const l = F.map((x) => x.a).flat().concat(rep(juste)); return new Set(l).size === l.length; };
const etiquettes = (traits) => {
const pris = [];
const croise = ([[x1, y1], [x2, y2]], [x, y, w]) => { for (let i = 0; i <= 40; i++) { const u = x1 + (x2 - x1) * i / 40, v = y1 + (y2 - y1) * i / 40; if (Math.abs(u - x) < w && Math.abs(v - y) < 10) return true; } return false; };
const ecrit = (A, B, t, o) => {
const w = 4 * t.length + 3, l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / l, (A[0] - B[0]) / l], d = w * Math.abs(n[0]) + 10 * Math.abs(n[1]) + 2, essais = [];
for (const k of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) for (const c of [1, -1]) essais.push([A[0] + (B[0] - A[0]) * k + c * d * n[0], A[1] + (B[1] - A[1]) * k + c * d * n[1], w]);
const p = essais.find((e) => !traits.some((z) => croise(z, e)) && !pris.some((z) => Math.abs(z[0] - e[0]) < z[2] + w && Math.abs(z[1] - e[1]) < 20)) || (pris.rate = essais[0]);
pris.push(p); return T(p[0], p[1] + 5, t, o);
};
ecrit.net = () => !pris.rate;
return ecrit;
};
const NEUTRE = 'Vérifie cette ligne et celles qui la précèdent avec les données de l\'énoncé. On demande la première ligne fausse, pas une ligne qui recopie une erreur.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5G4(q, o) {
const texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\^2/g, '');
const n = o.nombres(texte), [a, b, c] = n, juste = Number(String(q.answer).replace(',', '.')), d = (x) => o.decimal(x, 3);
const bon = q.options ? q.options[q.correctIndex] || '' : '';
const aire = (x, y) => [
{ a: d(x * y), m: 'Tu as calculé $\\text{base} \\times \\text{hauteur}$ : c\'est l\'aire du rectangle. Le triangle n\'en occupe que la moitié.' },
{ a: d(x + y), m: 'Tu as additionné la base et la hauteur. Pour une aire, on multiplie ces deux longueurs, puis on divise par $2$.' },
{ a: d((x + y) / 2), m: 'Tu as additionné avant de diviser par $2$. Pour une aire, on multiplie la base par la hauteur.' }
];
switch (q.title) {
case 'Aire d\'un triangle (application)': case 'Aire d\'un triangle (Base et Hauteur)': case 'Aire d\'un triangle rectangle': case 'Aire d\'un triangle (base et hauteur)':
return aire(a, b);
case 'Aire d\'un triangle sur une figure': case 'Aire d\'un triangle (hauteur extérieure)':
return [
...aire(a, b), { a: [d(a * c / 2), d(b * c / 2)], m: 'As-tu utilisé la longueur $AC$ ? Cherche le petit carré : quelles sont les deux longueurs perpendiculaires ?' },
{ a: d(a + b + c), m: 'Tu as additionné les trois longueurs. On cherche une aire : il faut une base et la hauteur qui lui correspond.' }
];
case 'Hauteur d\'un triangle isocèle':
return [{ a: d(a), m: 'C\'est la longueur du côté $[BC]$ en entier. Où se trouve le point $H$ sur ce côté ?' }, { a: d(2 * a), m: 'Tu as doublé. Le segment $[BH]$ est une partie de $[BC]$ : il est plus court.' }];
case 'Périmètre d\'un triangle':
return [{ a: [a + b, b + c, a + c].map(String), m: 'Tu as additionné deux côtés seulement. Le périmètre est la longueur du tour complet.' }, { a: d((a + b + c) / 2), m: 'On ne divise pas par $2$ : c\'est pour l\'aire. Le périmètre est la longueur du tour.' }];
case 'Lire une figure : milieu':
return [{ a: d(a), m: 'C\'est la longueur donnée dans l\'énoncé. Le segment demandé n\'est pas le même : regarde les codages.' },
juste > a ? { a: d(a / 2), m: 'Tu as divisé par $2$. Compare les deux segments sur la figure : lequel est le plus long ?' } : { a: d(2 * a), m: 'Tu as multiplié par $2$. Compare les deux segments sur la figure : lequel est le plus long ?' }];
case 'Point de la médiatrice': case 'Point équidistant et médiatrice': case 'Lire une figure : médiatrice':
return [{ a: d(a / 2), m: 'Tu as divisé par $2$. Ici, on ne coupe pas un segment en deux : on compare les distances d\'un point à deux autres points.' }, { a: d(2 * a), m: 'Tu as multiplié par $2$. On compare les distances d\'un même point à deux autres points : que dit la propriété de la médiatrice ?' }];
case 'Cercle circonscrit':
return juste > a ? [{ a: d(a), m: 'C\'est la distance du centre à un sommet, donc le rayon du cercle. On demande le diamètre.' }, { a: d(a / 2), m: 'Tu as divisé par $2$. La distance donnée va du centre au cercle : est-ce un rayon ou un diamètre ?' }]
: [{ a: d(a), m: 'C\'est le diamètre du cercle. Le segment demandé part du centre : quel est son nom ?' }, { a: d(2 * a), m: 'Tu as multiplié par $2$. Le diamètre est donné ; le segment demandé part du centre.' }];
case 'Bissectrice d\'un triangle isocèle':
return [{ a: d(a / 2), m: 'C\'est la moitié de l\'angle en $A$, donc l\'angle $\\widehat{BAH}$. On demande l\'angle en $B$.' }, { a: d(180 - a), m: 'C\'est la somme des deux angles à la base. Il reste à la partager entre ces deux angles.' }, { a: d(90 - a), m: 'Dans le triangle $ABH$, l\'angle en $A$ n\'est que la moitié de $\\widehat{BAC}$.' }, { a: d(a), m: 'C\'est l\'angle en $A$. Les angles égaux d\'un triangle isocèle en $A$ sont ceux en $B$ et en $C$.' }];
case 'Corriger l\'erreur : angles d\'un triangle isocèle':
return [{ a: d(a), m: 'C\'est l\'angle en $A$. Quels sont les deux angles égaux dans un triangle isocèle en $A$ ?' }, { a: d(180 - 2 * a), m: 'Tu as retiré deux fois l\'angle en $A$. Ce sont les angles en $B$ et en $C$ qui sont égaux.' }, { a: d(180 - a), m: 'C\'est la somme des angles en $B$ et en $C$. On demande un seul des deux.' }, { a: d(90 - a / 2 - 45), m: 'La somme des trois angles d\'un triangle est $180^\\circ$, et non $90^\\circ$.' }, { a: d(a / 2), m: 'C\'est la moitié de l\'angle en $A$. Calcule d\'abord ce qui reste pour les deux autres angles.' }];
case 'Trouver l\'erreur : angles d\'un triangle isocèle':
return [1, 2, 3].filter((k) => k !== juste).map((k) => ({ a: String(k), m: NEUTRE }));
case 'Hauteur extérieure : une longueur':
return [{ a: [d(a), d(b)], m: 'C\'est une longueur donnée dans l\'énoncé. Place les trois points alignés, puis repère le segment demandé.' }, { a: d(Math.abs(a - b)), m: 'Tu as soustrait. Regarde l\'ordre des trois points sur la droite : lequel est entre les deux autres ?' }];
case 'Aire d\'une figure composée': {
const [x, y, h] = [a, b, n[n.length - 1]];
return [{ a: d(x * y + x * h), m: 'Tu as oublié de diviser par $2$ l\'aire du triangle.' }, { a: d(x * y), m: 'C\'est l\'aire du rectangle seul. Il reste à ajouter celle du triangle.' }, { a: d(x * h / 2), m: 'C\'est l\'aire du triangle seul. Il reste à ajouter celle du rectangle.' }, { a: d((x * y + x * h) / 2), m: 'Tu as tout divisé par $2$. Seule l\'aire du triangle se calcule avec une division par $2$.' }];
}
case 'Hauteur d\'un triangle connaissant son aire':
return [{ a: d(a / b), m: 'Tu as divisé l\'aire du triangle par la base. Commence par doubler l\'aire, pour retrouver $\\text{base} \\times \\text{hauteur}$.' }, { a: d(2 * a), m: 'C\'est le produit $\\text{base} \\times \\text{hauteur}$. Il reste à diviser par la base.' }, { a: d(a * b / 2), m: 'Tu as multiplié l\'aire par la base. Ici, l\'aire est connue : on cherche une longueur.' }];
case 'Construction : arcs qui se touchent':
return [{ a: d(a + b), m: 'Tu as additionné. Les deux rayons, bout à bout, doivent remplir exactement le segment.' }, { a: d(b), m: 'C\'est le rayon du premier arc. L\'autre rayon doit compléter la longueur du segment.' }, { a: d(a), m: 'C\'est la longueur du segment entier. Le premier arc en couvre déjà une partie.' }, { a: d(a / 2), m: 'C\'est la moitié du segment. Le point de contact n\'est pas forcément au milieu : il dépend du premier rayon.' }];
case 'Droites remarquables d\'un triangle équilatéral':
return [{ a: d(3 * a), m: 'C\'est le tour complet du triangle. La fourmi s\'arrête avant la fin.' }, { a: d(2 * a), m: 'Tu as compté seulement deux côtés. Que fait la fourmi ensuite ?' }, { a: d(1.5 * a), m: 'Il manque un côté entier. Suis le trajet avec le doigt : $[BA]$, puis $[AC]$, puis une partie de $[CB]$.' }];
case 'Médiane ou hauteur : reconnaître un triangle isocèle':
return [{ a: d(90 - a), m: 'C\'est l\'angle entre la hauteur et le côté $[AB]$, donc une moitié de $\\widehat{BAC}$.' }, { a: d(180 - a), m: 'Tu as retiré un seul angle de $180^\\circ$. Combien l\'angle en $C$ mesure-t-il ?' }, { a: d(a), m: 'C\'est l\'angle en $B$. Un autre angle du triangle a cette mesure, mais ce n\'est pas forcément celui en $A$.' }, { a: d((180 - a) / 2), m: 'Tu as fait comme si l\'angle connu était au sommet principal. Quels côtés du triangle sont égaux ?' }];
case 'Démontrer : médiane et aire totale':
return [{ a: d(a), m: 'C\'est l\'aire d\'un des deux triangles. La médiane en forme deux : on demande l\'aire du grand triangle.' }, { a: d(a / 2), m: 'Tu as divisé par $2$. Le triangle donné est-il plus grand ou plus petit que celui demandé ?' }];
case 'Défi : deux médianes successives':
return [{ a: d(a / 2), m: 'C\'est l\'aire après la première médiane. Une deuxième médiane partage encore ce triangle.' }, { a: d(a / 3), m: 'Tu as divisé par $3$. Chaque médiane partage un triangle en deux parts égales : combien de fois l\'utilise-t-on ?' }, { a: d(a / 8), m: 'Tu as partagé une fois de trop. Compte les médianes utiles sur un schéma.' }, { a: d(a), m: 'C\'est l\'aire du grand triangle. Fais un schéma et repère le petit triangle demandé.' }];
case 'Défi : médiane et aires':
return [{ a: d(a * b / 2), m: 'C\'est l\'aire du triangle $ABC$ en entier. Quelle est la base du triangle $ABI$ ?' }, { a: d(a * b), m: 'C\'est l\'aire du rectangle de base $BC$. Il manque la division par $2$, et la base du triangle $ABI$ n\'est pas $BC$.' }, { a: d(a * b / 8), m: 'Tu as divisé une fois de trop. Calcule d\'abord $BI$, puis applique la formule.' }];
case 'Défi : aire par soustraction': {
const [x, y, p, r, s, t] = n;
return [{ a: d(x * y - p * r - s * t), m: 'Tu as retiré deux rectangles. Chaque coin est un triangle rectangle : la moitié d\'un rectangle.' }, { a: d(x * y), m: 'C\'est l\'aire du rectangle entier. Il faut retirer les deux coins.' }, { a: d((p * r + s * t) / 2), m: 'C\'est l\'aire des deux coins découpés. On demande ce qui reste.' }, { a: [d(x * y - p * r / 2), d(x * y - s * t / 2)], m: 'Tu as retiré un seul des deux coins. Compte les triangles découpés dans le rectangle.' }];
}
case 'Défi : Hauteur inconnue par égalité d\'aires':
return [{ a: d(a * b / 2), m: 'C\'est l\'aire du triangle. Il reste à trouver la hauteur qui va avec l\'autre côté.' }, { a: d(a * b / 2 / c), m: 'Tu as divisé l\'aire par la base. Double d\'abord l\'aire, pour retrouver $\\text{base} \\times \\text{hauteur}$.' }, { a: d(b), m: 'C\'est la hauteur issue de $A$. Quand la base change, la hauteur change aussi.' }];
case 'Défi : Calculer une hauteur grâce à l\'aire':
return [{ a: d(a * b / 2), m: 'C\'est l\'aire du triangle. Il reste à trouver la hauteur qui va avec le côté $[AC]$.' }, { a: d(a * b / 2 / c), m: 'Tu as divisé l\'aire par la base. Double d\'abord l\'aire, pour retrouver $\\text{base} \\times \\text{hauteur}$.' }, { a: d(b), m: 'C\'est la hauteur issue de $A$. Quand la base change, la hauteur change aussi.' }];
case 'Pour aller plus loin : plus grande longueur possible':
return juste === a + b - 1 ? [{ a: d(a + b), m: 'Avec cette longueur, les trois points seraient alignés. Chaque côté doit être strictement plus court que la somme des deux autres.' }, { a: d(10 * (a + b) - 1), m: 'La réponse est demandée en centimètres, et c\'est un nombre entier. Relis l\'unité de la question.' }, { a: d(a + b - 2), m: 'Cette longueur convient, mais peut-on encore l\'allonger un peu sans que les points soient alignés ?' }]
: [{ a: d(10 * (a + b)), m: 'Avec cette longueur, les trois points seraient alignés. Chaque côté doit être strictement plus court que la somme des deux autres.' }, { a: d(10 * (a + b) - 10), m: 'Tu as retiré un centimètre entier. La longueur cherchée est en millimètres : on peut s\'approcher davantage.' }, { a: [d(a + b), d(a + b - 1)], m: 'Cette longueur est en centimètres. La réponse est demandée en millimètres.' }];
case 'Pour aller plus loin : longueurs possibles':
return [...(Math.abs(a - b) < 3 ? [] : [{ a: d(a + b - 1), m: 'Tu as compté toutes les longueurs à partir de $1$. Si $[AC]$ est trop court, les deux autres côtés ne peuvent pas se rejoindre.' }]), { a: d(2 * Math.min(a, b) + 1), m: 'As-tu compté les deux cas où les points sont alignés ? Ils ne donnent pas un vrai triangle.' }, { a: d(2 * Math.min(a, b)), m: 'Vérifie les deux longueurs extrêmes, puis écris la liste complète et compte-la.' }];
case 'Droites remarquables : définition': {
const P = (texte.match(/issue de \$(\w)\$/) || [])[1], k = sorte(texte);
return (q.options || []).filter((t) => t !== bon).map((t) => {
const s = t.replace(/\$/g, ''), S = (s.match(/passe par (\w) /) || [])[1], x = /parallèle/.test(s) ? 'p' : /qui coupe/.test(s) ? 'c' : !S ? 'mediatrice' : /milieu/.test(s) ? 'mediane' : 'hauteur';
if (x === 'p') return { a: t, m: 'Une parallèle au côté opposé ne le rencontre jamais. Quel angle la hauteur forme-t-elle avec ce côté ?' };
if (x === 'c') return { a: t, m: 'Beaucoup de droites coupent ce segment en son milieu. Il manque une condition sur l\'angle.' };
if (x === k && S !== P) return { a: t, m: `Cette droite passe par le sommet $${S}$. Relis de quel sommet doit partir la droite demandée.` };
return { a: t, m: { mediatrice: 'C\'est la définition d\'une médiatrice : un angle droit, au milieu d\'un côté.', mediane: 'C\'est la définition d\'une médiane : elle relie un sommet au milieu du côté opposé.', hauteur: 'C\'est la définition d\'une hauteur : elle part d\'un sommet et forme un angle droit avec le côté opposé.' }[x] };
});
}
case 'Droites remarquables : nommer une droite': case 'Reconnaître une droite remarquable':
return (q.options || []).filter((t) => t !== bon).map((t) => ({ a: t, m: sorte(t) === sorte(bon) ? D.sommet : D[sorte(t)] }));
case 'Droites remarquables : point équidistant':
return [{ a: /milieu/, m: 'Le milieu convient, mais ce n\'est pas le seul point à égale distance de ces deux sommets : il peut être en dehors du segment.' }, { a: /médiane/, m: 'Une médiane passe par un milieu, mais ses autres points ne sont en général pas à égale distance des deux sommets.' }, { a: /hauteur/, m: 'Une hauteur donne un angle droit. L\'énoncé donne une égalité de distances : à quelle droite cela fait-il penser ?' }];
case 'Triangle possible : trois longueurs':
return [{ a: /sans tracer/, m: 'Un calcul suffit : on compare la plus grande longueur à la somme des deux autres.' }, { a: /un angle/, m: 'Trois longueurs suffisent pour tracer le segment et les deux arcs. Aucun angle n\'est nécessaire.' }, { a: /plus long que les deux autres/, m: 'Le grand côté est toujours le plus long. Il faut le comparer à la somme des deux autres.' }, { a: /toujours/, m: 'Essaie avec $1$ cm, $1$ cm et $10$ cm : les deux petits côtés ne peuvent pas se rejoindre.' }, { a: /périmètre/, m: 'Le grand côté est toujours plus court que le périmètre. Compare-le à la somme des deux autres côtés seulement.' }];
case 'Trois longueurs et points alignés':
return [{ a: /triangle/, m: 'Additionne les deux petites longueurs et compare le résultat à la plus grande. Que se passe-t-il si c\'est égal ?' }, { a: /entre/, m: 'Compare la plus grande longueur à la somme des deux autres. Si les points sont alignés, le plus grand segment joint les deux points les plus éloignés.' }, { a: /./, m: 'Compare la plus grande longueur à la somme des deux autres, puis fais un schéma.' }];
case 'Trois longueurs : les arcs se coupent-ils ?':
return [{ a: /un angle/, m: 'Les deux rayons et la longueur du segment suffisent : aucun angle n\'est nécessaire.' }, { a: /ne se coupent pas/, m: 'Mets les deux rayons bout à bout. Sont-ils vraiment plus courts que le segment ?' }, { a: /se touchent/, m: 'Cela arrive quand la somme des deux rayons est exactement la longueur du segment. Refais l\'addition.' }, { a: /se coupent/, m: 'Pour cela, les deux rayons mis bout à bout doivent dépasser la longueur du segment. Refais l\'addition.' }];
case 'Choisir une justification':
return [
{ a: /^Elle passe par un sommet$/, m: 'C\'est vrai, mais cela ne suffit pas : beaucoup de droites passent par un sommet. Utilise aussi l\'autre donnée.' },
{ a: /^Elle coupe le segment en son milieu$|^Elle est perpendiculaire au segment$/, m: 'C\'est une seule des deux conditions. Une médiatrice doit remplir les deux.' },
{ a: /à un côté en son milieu/, m: 'C\'est la définition d\'une médiatrice. L\'énoncé donne-t-il à la fois un angle droit et un milieu ?' },
{ a: /perpendiculaire au côté opposé/, m: 'L\'énoncé ne donne aucun angle droit. Utilise seulement ce qui est écrit.' },
{ a: /milieu du côté opposé/, m: 'L\'énoncé dit-il à la fois que la droite passe par un sommet et par un milieu ? Utilise seulement ce qui est écrit.' },
{ a: /Tout point d'un segment/, m: 'C\'est faux : une extrémité du segment, par exemple, n\'est pas à égale distance des deux bouts.' },
{ a: /seul point/, m: 'C\'est faux : une médiatrice est une droite entière, elle a une infinité de points.' },
{ a: /toujours un angle droit/, m: 'C\'est faux : un triangle isocèle a deux longueurs égales, et souvent aucun angle droit.' }
];
case 'Lire les codages d\'une figure': {
const k = sorte(texte), m = { hauteur: 'Suis cette droite sur la figure : passe-t-elle par le bon sommet, avec un petit carré d\'angle droit sur le côté opposé ?', mediane: 'Suis cette droite sur la figure : relie-t-elle le bon sommet au point codé comme milieu ?', mediatrice: 'Suis cette droite sur la figure : coupe-t-elle le segment à angle droit, et au point codé comme milieu ?' }[k];
return [{ a: /./, m }];
}
case 'Hauteur extérieure : l\'identifier': {
const P = (texte.match(/issue de \$(\w)\$/) || [])[1];
return (q.options || []).filter((t) => t !== bon).map((t) => ({ a: t, m: t.includes(P) ? 'C\'est un côté du triangle. Forme-t-il un angle droit avec le côté opposé ? Cherche le petit carré.' : `Ce segment ne part pas de $${P}$ : c'est le côté opposé, celui auquel la hauteur est perpendiculaire.` }));
}
case 'Hauteur extérieure : où est le pied ?':
return [{ a: /Au milieu/, m: 'C\'est la médiane qui passe par le milieu. La hauteur est définie par un angle droit.' }, { a: /^Sur le segment/, m: 'Fais un schéma avec un angle nettement obtus : la perpendiculaire tombe-t-elle encore entre les deux sommets ?' }, { a: /extérieur/, m: 'Le pied est bien sur le prolongement, mais pas de ce côté. Place l\'angle obtus sur un schéma.' }];
case 'Démontrer : ce que dit la médiane': case 'Démontrer : compléter une preuve': case 'Démontrer : médiane et aires':
return [
{ a: /superposables/, m: 'En général, ils n\'ont pas la même forme : la médiane n\'est un axe de symétrie que dans un triangle isocèle.' },
{ a: /périmètre/, m: 'Les deux autres côtés issus du sommet n\'ont en général pas la même longueur : les périmètres sont différents.' },
{ a: /rectangles|perpendiculaire/, m: 'Une médiane passe par un milieu, mais elle n\'est en général pas perpendiculaire au côté.' },
{ a: /même longueur$/, m: 'Rien ne le dit : ce serait vrai dans un triangle isocèle. Le triangle est ici quelconque.' },
{ a: /cela suffit/, m: 'La hauteur ne suffit pas. Regarde la formule de l\'aire : que faut-il comparer d\'autre ?' }
];
case 'Droites remarquables : les médiatrices':
return [{ a: /gravité/, m: 'Le centre de gravité est le point commun des médianes. Ici, on parle de points à égale distance.' }, { a: /orthocentre/i, m: 'L\'orthocentre est le point commun des hauteurs. Ici, on parle de points à égale distance.' }, { a: /milieu/, m: 'Cela arrive seulement dans un triangle rectangle. Que sait-on de ce point dans tous les triangles ?' }];
case 'Construction d\'un triangle : un cas limite':
return [{ a: /4 \+ 6 \+ 10/, m: 'On compare le plus grand côté à la somme des deux autres, sans le compter lui-même.' }, { a: /plus grand côté/, m: 'Il y a toujours un plus grand côté. Il faut le comparer à la somme des deux autres.' }, { a: /Aucune figure/, m: 'Refais l\'addition $4 + 6$ : est-elle vraiment plus petite que la plus grande longueur ?' }];
default: return [];
}
},
familles_5G4() {
return {
1: [
() => {
const [P, Q, S] = pick(NOMS), l = rnd(6, 10), [x, y] = cherche(() => [rnd(3, l - 1), rnd(3, l - 1)], ([u, v]) => u !== v && u + v > l + 1), [al, be] = cherche(() => [5 * rnd(6, 16), 5 * rnd(6, 16)], ([u, v]) => u !== v && u + v < 150 && u + 2 * v !== 180);
const arcs = (u, v) => `Tracer un arc de centre $${P}$ et de rayon $${u}$ cm, puis un arc de centre $${Q}$ et de rayon $${v}$ cm`;
const angles = (u, v) => `Tracer un angle de $${u}^\\circ$ en $${P}$, puis un angle de $${v}^\\circ$ en $${Q}$`;
const mixte = (X, u, Y, v) => `Tracer un angle de $${u}^\\circ$ en $${X}$, puis placer $${S}$ sur son côté, à $${v}$ cm de $${Y}$`;
const V = pick([
{ d: `$${P}${S} = ${x}$ cm et $${Q}${S} = ${y}$ cm`, bon: arcs(x, y), i: 'Tu connais trois longueurs : quel instrument sert à reporter une longueur dans toutes les directions ?', j: `Le point $${S}$ est à $${x}$ cm de $${P}$ : il est sur un cercle. Lequel ?`,
s: `$${S}$ est à $${x}$ cm de $${P}$ : il est sur le cercle de centre $${P}$ et de rayon $${x}$ cm. Il est aussi à $${y}$ cm de $${Q}$. On trace donc deux arcs, et $${S}$ est à leur intersection.`,
f: [[arcs(y, x), `Tu as échangé les rayons. Relis les données : à quelle distance de $${P}$ se trouve $${S}$ ?`], [angles(al, be), 'Aucun angle n\'est donné : on ne peut pas les tracer. Utilise seulement les longueurs connues.'], [mixte(P, 90, P, x), 'Rien ne dit que ce triangle a un angle droit. Utilise seulement les longueurs connues.']] },
{ d: `$\\widehat{${P}} = ${al}^\\circ$ et $${P}${S} = ${x}$ cm`, bon: mixte(P, al, P, x), i: 'Tu connais un angle et une longueur. Où se trouve le sommet de cet angle ?', j: `L'angle est en $${P}$, et la longueur donnée part aussi de $${P}$.`,
s: `L'angle donné a pour sommet $${P}$ : on le trace en $${P}$. Sur son côté, on reporte $${P}${S} = ${x}$ cm. Il reste à tracer $[${Q}${S}]$.`,
f: [[mixte(Q, al, Q, x), `L'angle et la longueur sont placés en $${Q}$. Relis le nom de l'angle donné.`], [mixte(P, al, Q, x), `L'angle est bien placé. Mais la longueur donnée va de $${S}$ à quel point ?`], [arcs(x, l), `La longueur $${Q}${S}$ n'est pas donnée : on ne peut pas tracer l'arc de centre $${Q}$.`]] },
{ d: `$\\widehat{${P}} = ${al}^\\circ$ et $\\widehat{${Q}} = ${be}^\\circ$`, bon: angles(al, be), i: 'Une seule longueur est connue, et elle est déjà tracée. Que connais-tu d\'autre ?', j: `Chaque angle donné a son sommet à une extrémité de $[${P}${Q}]$.`,
s: `Les deux angles ont leurs sommets aux extrémités de $[${P}${Q}]$. On les trace au rapporteur : leurs côtés se coupent en $${S}$.`,
f: [[angles(be, al), `Tu as échangé les deux angles. Relis les données : quel angle est en $${P}$ ?`], [mixte(P, al, P, l), `La longueur $${P}${S}$ n'est pas donnée : seul $[${P}${Q}]$ mesure $${l}$ cm.`], [arcs(l, l), 'Les deux autres côtés ne sont pas donnés : on ne connaît pas les rayons des arcs.']] }
]);
return qcm({
title: 'Placer le troisième sommet', skill: 'Choisir une construction d\'après les données',
statement: `On veut construire un triangle $${P}${Q}${S}$ avec $${P}${Q} = ${l}$ cm, ${V.d}. Le segment $[${P}${Q}]$ est déjà tracé.\n\nQue faire ensuite pour trouver le point $${S}$ ?`,
bon: V.bon, faux: V.f, hint1: V.i, hint2: V.j, solution: V.s
});
},
() => {
const t = cherche(() => { const b = rnd(5, 10), dehors = Math.random() < 0.35, d = dehors ? -rnd(2, 3) : rnd(2, b - 2), h = rnd(4, 7); return { b, d, h, u: Math.round(10 * Math.hypot(d, h)) / 10, v: Math.round(10 * Math.hypot(b - d, h)) / 10 }; },
({ b, h, u, v }) => { const l = [b, h, u, v].sort((x, y) => x - y); return l.every((x, i) => !i || x - l[i - 1] >= 0.4) && Math.abs(u * v - b * h) > 6; });
const { b, d, h, u, v } = t, cm = (x) => `${txt(x)} cm`, dessine = (deg) => {
const r = deg * Math.PI / 180, brut = [[0, 0], [b, 0], [d, h], [d, 0]].map(([x, y]) => [x * Math.cos(r) - y * Math.sin(r), -x * Math.sin(r) - y * Math.cos(r)]);
const X = brut.map((p) => p[0]), Y = brut.map((p) => p[1]), e = Math.min(250 / (Math.max(...X) - Math.min(...X)), 215 / (Math.max(...Y) - Math.min(...Y)), 30), [A, B, S, H] = brut.map((p) => [p[0] * e, p[1] * e]);
const E = etiquettes([[A, B], [B, S], [A, S], [S, H], [A, H]]);
const f = fig(`Triangle de côtés ${cm(b)}, ${cm(u)} et ${cm(v)}. En rouge, une hauteur de ${cm(h)} : elle arrive à angle droit sur le côté de ${cm(b)}${d < 0 ? ', prolongé en pointillés' : ''}.`,
polygone([A, B, S], { fond: C.bleu, f: 0.1, c: C.encre, w: 2 }) + (d < 0 ? L(A[0], A[1], H[0], H[1], { c: C.gris, w: 1.5, d: '5 4' }) : '') + L(S[0], S[1], H[0], H[1], { c: C.rouge, w: 2.2 }) + droit(H, d < 0 ? A : (d < b / 2 ? B : A), S) + E(S, H, cm(h), { c: C.rouge }) + E(A, S, cm(u)) + E(A, B, cm(b)) + E(B, S, cm(v)));
return { f, net: E.net() };
}, essais = melange([20, 40, 65, 115, 140, 160, 200, 220, 245, 295, 320, 340]).map(dessine), { f } = essais.find((z) => z.net) || essais[0];
return qcm({
title: 'Choisir la base et la hauteur', skill: 'Associer une base et la hauteur correspondante',
statement: `La hauteur est tracée en rouge.${f}Quel calcul donne l'aire de ce triangle, en cm² ?`, bon: `$${demi(nb(b), nb(h))}$`,
faux: melange([[`$${demi(nb(u), nb(h))}$`, `La hauteur rouge n'est pas perpendiculaire au côté de $${nb(u)}$ cm. Cherche le petit carré.`], [`$${demi(nb(v), nb(h))}$`, `La hauteur rouge n'est pas perpendiculaire au côté de $${nb(v)}$ cm. Cherche le petit carré.`], [`$${demi(nb(b), nb(u))}$`, `Le côté de $${nb(u)}$ cm n'est pas perpendiculaire à l'autre : ce n'est pas une hauteur.`]]).slice(0, 2).concat([[`$${nb(b)} \\times ${nb(h)}$`, 'Ce calcul donne l\'aire d\'un rectangle. Quelle part de ce rectangle le triangle occupe-t-il ?']]),
hint1: 'Cherche le petit carré : il montre à quel côté la hauteur est perpendiculaire.', hint2: 'La base est ce côté-là, même s\'il n\'est pas en bas.',
solution: `Le codage montre que la hauteur de $${nb(h)}$ cm est perpendiculaire au côté de $${nb(b)}$ cm : c'est la base à choisir.\n\nOn multiplie ces deux longueurs, puis on divise par $2$ : $${demi(nb(b), nb(h))}$. Les autres côtés ne servent pas.`
});
},
() => {
const t = cherche(() => { const b = rnd(3, 7), h = rnd(2, 5), s = rnd(1, 3), k = rnd(1, 9); return { b, h, s, k }; }, ({ b, s, h, k }) => new Set([b * h / 2, b * h, b + h, b * (h + 1) / 2, (b + 1) * h / 2, (b + 1) * (h + 1) / 2]).size === 6 && s + b <= 9 && b !== h && k !== s && Math.abs(k - s) <= b + 2), { b, h, s, k } = t, debout = Math.random() < 0.5, bas = rnd(1, 6 - h);
let P = [[s, bas], [s + b, bas], [k, bas + h]];
if (Math.random() < 0.5) P = P.map(([x, y]) => [x, 7 - y]);
const c = debout ? 7 : 10, l = debout ? 10 : 7;
if (debout) P = P.map(([x, y]) => [y, x]);
const f = quadrillage(c, l, 26, `Triangle sur un quadrillage de ${c} carreaux sur ${l}. ${CASES} Sommets : ${coord(P)}.`, (p) => polygone(P.map(p), { fond: C.bleu, f: 0.22, c: C.bleu, w: 2.4 }) + P.map((X) => point(p(X), C.bleu)).join(''));
return exo({
title: 'Aire d\'un triangle sur un quadrillage', skill: 'Lire une base et une hauteur sur un quadrillage',
statement: `Chaque carreau est un carré de $1$ cm de côté.${f}Quelle est l'aire de ce triangle, en cm² ?`, answer: rep(b * h / 2),
hint1: 'Choisis comme base le côté qui suit une ligne du quadrillage. La hauteur se compte dans l\'autre direction.', hint2: `La base mesure $${b}$ cm. Compte maintenant la hauteur, jusqu'au troisième sommet.`,
solution: `Le côté ${debout ? 'vertical' : 'horizontal'} sert de base : il mesure $${b}$ cm. La hauteur, ${debout ? 'horizontale' : 'verticale'}, mesure $${h}$ cm.\n\nL'aire est $${demi(b, h)} = ${nb(b * h / 2)}$ cm².`,
fautes: [{ a: rep(b * h), m: 'C\'est l\'aire du rectangle de même base et de même hauteur. Le triangle en occupe la moitié.' }, { a: rep(b + h), m: 'Tu as additionné la base et la hauteur. Pour une aire, on les multiplie, puis on divise par $2$.' }, { a: [rep(b * (h + 1) / 2), rep((b + 1) * h / 2), rep((b + 1) * (h + 1) / 2)], m: 'As-tu compté les lignes au lieu des carreaux ? Une longueur se compte en carreaux, d\'un sommet à l\'autre.' }]
});
}
],
2: [
() => {
const cotes = (ok) => { const [x, y] = [rnd(3, 9), rnd(3, 9)], z = ok ? rnd(Math.max(x, y) + 1, x + y - 1) : x + y + rnd(0, 3), s = x + y; return { k: `c${ok}${z === s}`, v: ok, t: `Trois côtés de ${G.atelier.liste(melange([x, y, z]).map((e) => `$${e}$ cm`))}`, p: ok ? `$${x} + ${y} = ${s}$ et $${s} > ${z}$ : les arcs se coupent.` : z === s ? `$${x} + ${y} = ${z}$ : les trois points sont alignés, le triangle est aplati.` : `$${x} + ${y} = ${s}$ et $${s} < ${z}$ : les arcs ne se coupent pas.` }; };
const deux = (ok) => { const s = ok ? rnd(120, 172) : rnd(182, 210), x = rnd(s - 100, 100); return { k: `d${ok}`, v: ok, t: `Un côté de $${rnd(4, 9)}$ cm, avec des angles de $${x}^\\circ$ et $${s - x}^\\circ$ à ses extrémités`, p: ok ? `$${x} + ${s - x} = ${s}$, plus petit que $180$ : le troisième angle mesure $${180 - s}^\\circ$.` : `$${x} + ${s - x} = ${s}$, plus grand que $180$ : c'est impossible, les côtés des angles ne se coupent pas.` }; };
const trois = (ok) => { const x = rnd(35, 70), y = rnd(35, 70), z = 180 - x - y + (ok ? 0 : pick([-20, -10, 10, 20])); return { k: `t${ok}`, v: ok, t: `Trois angles de $${x}^\\circ$, $${y}^\\circ$ et $${z}^\\circ$`, p: `$${x} + ${y} + ${z} = ${x + y + z}$${ok ? ' : la somme des angles est bien $180^\\circ$.' : ', et non $180$ : c\'est impossible.'}` }; };
const iso = (ok) => { const x = rnd(3, 6), z = ok ? 2 * x - rnd(1, 2) : 2 * x + rnd(1, 3); return { k: `i${ok}`, v: ok, t: `Un triangle isocèle, avec deux côtés de $${x}$ cm et un côté de $${z}$ cm`, p: `$${x} + ${x} = ${2 * x}$ et $${2 * x} ${ok ? '>' : '<'} ${z}$ : ${ok ? 'les arcs se coupent' : 'les deux côtés égaux sont trop courts'}.` }; };
const l = cherche(() => [cotes(true), cotes(false), pick([cotes, iso])(Math.random() < 0.5), deux(Math.random() < 0.5), trois(Math.random() < 0.5)], (z) => new Set(z.map((x) => x.t)).size === 5);
return multi({
titre: 'Quels triangles peut-on construire ?', competence: 'Savoir si des données permettent de construire un triangle',
sujet: 'Certaines de ces données sont impossibles : aucun vrai triangle (non aplati) ne leur correspond.', question: 'Quelles données correspondent à un vrai triangle ?', propositions: melange(l).slice(0, 5).map(({ t, v, p }) => ({ t, v, p })),
indice: 'Deux contrôles servent ici : la somme des angles, et la somme des deux petites longueurs.', indice2: 'Deux angles d\'un triangle ont une somme plus petite que $180^\\circ$. Les deux petits côtés, bout à bout, dépassent le plus grand.'
});
},
() => {
const [R, S, U] = pick(NOMS), cote_ = `[${S}${U}]`;
const X = { hauteur: `la hauteur issue de $${R}$`, mediane: `la médiane issue de $${R}$`, mediatrice: `la médiatrice de $${cote_}$` };
const V = pick([
['hauteur', `Un jardin a la forme d'un triangle $${R}${S}${U}$. On part de $${R}$ et on veut rejoindre le mur $${cote_}$ par le chemin le plus court. Les angles en $${S}$ et en $${U}$ sont aigus.`, 'Le chemin le plus court d\'un point à une droite est perpendiculaire à cette droite', 'Le plus court chemin d\'un point à une droite forme un angle particulier avec elle.'],
['hauteur', `Un terrain a la forme d'un triangle $${R}${S}${U}$. On connaît la longueur $${S}${U}$. On veut calculer l'aire avec cette base : il faut encore une longueur, mesurée sur une droite.`, `Avec la base $${cote_}$, il faut la longueur du segment perpendiculaire à cette base, qui part de $${R}$`, 'Rappelle-toi la formule de l\'aire : que doit-on connaître en plus de la base ?'],
['mediane', `Un champ a la forme d'un triangle $${R}${S}${U}$. On veut le partager en deux parcelles de même aire, avec une clôture droite qui part de $${R}$.`, 'Une médiane partage un triangle en deux triangles de même aire', 'Les deux parcelles auront la même hauteur. Que faut-il pour leurs bases ?'],
['mediane', `On cherche le centre de gravité d'une plaque triangulaire $${R}${S}${U}$. On a déjà tracé la médiane issue de $${S}$. On veut une deuxième droite, qui passe par $${R}$.`, 'Le centre de gravité est le point commun des médianes', 'Le centre de gravité est le point commun de trois droites. Lesquelles ?'],
['mediatrice', `Trois arbres forment un triangle $${R}${S}${U}$. On veut placer un banc à la même distance des arbres $${S}$ et $${U}$, sans autre condition.`, `Les points à égale distance de $${S}$ et de $${U}$ sont ceux de la médiatrice de $${cote_}$`, 'La donnée est une égalité de distances. Quelle droite est formée de tous ces points ?'],
['mediatrice', `On veut tracer le cercle qui passe par les trois sommets d'un triangle $${R}${S}${U}$. On a déjà tracé la médiatrice de $[${R}${S}]$. On cherche une deuxième droite qui passe aussi par le centre.`, 'Le centre du cercle circonscrit est le point commun des médiatrices', 'Le centre est à la même distance des trois sommets.']
]), k = V[0];
const M = { hauteur: 'Une hauteur sert quand on a besoin d\'un angle droit avec un côté : pour une aire ou un plus court chemin.', mediane: 'Une médiane sert à partager une aire en deux, ou à trouver le point d\'équilibre.', mediatrice: 'Une médiatrice sert quand un point doit être à la même distance de deux autres.' };
const autre = { hauteur: [`la hauteur issue de $${S}$`, `Cette hauteur part de $${S}$ et arrive sur le côté $[${R}${U}]$. Relis de quel point part la droite cherchée.`], mediane: [`la médiane issue de $${U}$`, `Cette médiane part de $${U}$. Relis de quel point part la droite cherchée.`], mediatrice: [`la droite $(${S}${U})$`, `Sur cette droite, un seul point est à la même distance de $${S}$ et de $${U}$. On cherche une droite dont tous les points conviennent.`] }[k];
return qcm({
title: 'Quelle droite pour ce problème ?', skill: 'Choisir la droite remarquable utile', statement: `${V[1]}\n\nQuelle droite faut-il tracer ?`,
bon: X[k], faux: Object.keys(X).filter((x) => x !== k).map((x) => [X[x], M[x]]).concat([autre]), hint1: 'Que veut-on obtenir : un angle droit, deux aires égales ou deux distances égales ?', hint2: V[3], solution: `${V[2]}. Il faut donc tracer **${X[k]}**.`
});
},
() => {
const [R, S, U] = pick(NOMS), l = rnd(6, 10), x = rnd(4, l - 1), y = cherche(() => rnd(4, l - 1), (z) => z !== x && z + x > l + 1), al = 5 * rnd(6, 16);
const V = pick([
[`un triangle $${R}${S}${U}$ avec $${R}${S} = ${l}$ cm, $\\widehat{${R}} = ${al}^\\circ$ et $${R}${U} = ${x}$ cm`, [`Tracer le segment $[${R}${S}]$, de $${l}$ cm.`, `Au rapporteur, tracer une demi-droite d'origine $${R}$ qui fait un angle de $${al}^\\circ$ avec ce segment.`, `Sur cette demi-droite, placer le point $${U}$ à $${x}$ cm de $${R}$.`, `Relier le point $${U}$ au point $${S}$.`], 'On trace ce que l\'on connaît, dans l\'ordre où chaque étape utilise la précédente.'],
[`un triangle $${R}${S}${U}$ avec $${R}${S} = ${l}$ cm, $${R}${U} = ${x}$ cm et $${S}${U} = ${y}$ cm`, [`Tracer le segment $[${R}${S}]$, de $${l}$ cm.`, `Tracer un premier arc, de centre $${R}$ et de rayon $${x}$ cm.`, `Tracer un deuxième arc, de centre $${S}$ et de rayon $${y}$ cm, qui coupe le premier.`, `Nommer $${U}$ le point où les deux arcs se coupent.`, `Relier $${U}$ aux deux extrémités du premier segment.`], 'Le troisième sommet est le point commun des deux arcs.'],
[`le cercle circonscrit à un triangle $${R}${S}${U}$`, [`Tracer un triangle $${R}${S}${U}$.`, 'Tracer la médiatrice d\'un premier côté.', 'Tracer une deuxième médiatrice, celle d\'un autre côté.', 'Nommer $O$ le point où ces deux médiatrices se coupent.', `Pointer le compas en $O$ et tracer le cercle qui passe par $${R}$.`], 'Deux médiatrices suffisent pour trouver le centre du cercle circonscrit.'],
[`le centre de gravité d'un triangle $${R}${S}${U}$`, [`Tracer un triangle $${R}${S}${U}$.`, `Placer le milieu $L$ d'un premier côté, $[${S}${U}]$.`, `Tracer la première médiane, $(${R}L)$.`, 'Placer ensuite le milieu d\'un autre côté, puis tracer la deuxième médiane.', 'Nommer $Q$ le point où les deux médianes se coupent.'], 'Deux médianes suffisent pour trouver le centre de gravité.'],
[`la hauteur issue de $${R}$ dans un triangle $${R}${S}${U}$ dont l'angle en $${S}$ est obtus`, [`Tracer un triangle $${R}${S}${U}$ avec un angle obtus en $${S}$.`, `Prolonger le côté $[${U}${S}]$ au-delà de $${S}$.`, `Poser un côté de l'angle droit de l'équerre sur ce prolongement, puis la faire glisser jusqu'à $${R}$.`, `Tracer le long de l'équerre la droite qui passe par $${R}$.`, 'Coder l\'angle droit au pied de la hauteur obtenue.'], 'Quand un angle est obtus, on prolonge un côté avant de tracer la hauteur.']
]);
return ordre({
titre: 'Programme de construction dans l\'ordre', competence: 'Écrire un programme de construction', sujet: `On veut construire ${V[0]}. Les étapes du programme sont mélangées.`, etapes: V[1], retenir: V[2],
indice: 'Une étape ne peut utiliser que des points déjà placés et des traits déjà tracés.'
});
}
],
3: [
() => {
const [R, S, U] = pick(NOMS), b = 2 * rnd(3, 8), h = cherche(() => rnd(3, 9), (x) => x !== b), c = cherche(() => h + rnd(1, 3), (x) => x !== b && x * x - h * h < b * b), k = rnd(1, 5), H = 'H';
const base = k === 1 ? c : b, haut = k === 3 ? c : h, nomBase = k === 1 ? `${R}${S}` : `${S}${U}`, p = base * haut, div = k === 2 ? '' : ' \\div 2', faux4 = (b / 2) * (h / 2), res = k === 2 ? p : k === 4 ? faux4 : p / 2, vrai = b * h / 2, A = '\\mathcal{A}';
const L_ = [`La base $[${nomBase}]$ va avec la hauteur $[${R}${H}]$.`, `$${A} = ${nomBase} \\times ${R}${H}${div}$`, `$${A} = ${base} \\times ${haut}${div}$`, k === 2 ? `$${A} = ${p}$` : k === 4 ? `$${A} = ${b / 2} \\times ${nb(h / 2)} = ${nb(faux4)}$` : `$${A} = ${p} \\div 2 = ${nb(res)}$`, `L'aire du triangle est $${nb(res)}$ ${k === 5 ? 'cm' : 'cm²'}.`];
const M = ['', `La hauteur $[${R}${H}]$ est perpendiculaire au côté opposé à $${R}$, donc à $[${S}${U}]$. La base $[${R}${S}]$ a une autre hauteur.`, 'Il manque la division par $2$ : cette formule donne l\'aire du rectangle.', `La longueur $${c}$ cm est celle du côté $[${R}${S}]$. La hauteur $[${R}${H}]$ mesure $${h}$ cm.`, `On a divisé les deux nombres par $2$, donc divisé deux fois. On divise le produit $${b * h}$ une seule fois.`, 'Une aire s\'exprime en cm², et non en cm.'];
return exo({
title: 'Trouver l\'erreur : aire d\'un triangle', skill: 'Contrôler un calcul d\'aire',
statement: `Dans le triangle $${R}${S}${U}$, la hauteur issue de $${R}$ coupe $[${S}${U}]$ en $${H}$. On donne $${S}${U} = ${b}$ cm, $${R}${H} = ${h}$ cm et $${R}${S} = ${c}$ cm. Voici le calcul de l'aire fait par un élève.\n\n${L_.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(k),
hint1: 'Fais un schéma avec les trois longueurs. Vérifie ensuite chaque ligne : la base, la formule, les longueurs, le calcul, l\'unité.', hint2: `Fais ton propre calcul : l'aire juste est $${nb(vrai)}$ cm². Compare ensuite ligne par ligne.`,
solution: `La première ligne fausse est la **ligne ${k}**. ${M[k]}\n\n**Travail corrigé.** L'aire est $${demi(b, h)} = ${nb(vrai)}$ cm².`,
fautes: [1, 2, 3, 4, 5].filter((i) => i !== k).map((i) => ({ a: String(i), m: NEUTRE }))
});
},
() => {
const [p, q] = pick([[2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [2, 0.5], [0.5, 2], [4, 0.5], [0.5, 4], [1, 2], [3, 1], [1, 3], [1, 0.5], [0.5, 0.5], [0.5, 1]]), S = 4 * rnd(3, 15), r = S * p * q;
const verbe = (x) => ({ 1: 'on ne change pas', 2: 'on double', 3: 'on triple', 4: 'on multiplie par $4$', 0.5: 'on divise par $2$' }[x]), effet = (x, s) => (x === 1 ? `${s} ne change pas` : x < 1 ? `${s} est divisée par $2$` : `${s} est multipliée par $${x}$`);
const suite = (s, x) => (x === 1 ? `$${nb(s)}$` : x < 1 ? `$${nb(s)} \\div 2 = ${nb(s / 2)}$` : `$${nb(s)} \\times ${x} = ${nb(s * x)}$`), F = [];
if (p !== 1 && q !== 1) F.push({ a: [rep(S * p), rep(S * q)], m: 'Tu as tenu compte d\'un seul changement. La base et la hauteur changent toutes les deux.' }, ...(p + q === 1 ? [] : [{ a: rep(S * (p + q)), m: 'Tu as additionné les deux effets. L\'aire dépend d\'un produit : les effets se multiplient.' }]));
if (r !== S) F.push({ a: rep(S), m: 'C\'est l\'aire de départ. Essaie avec un triangle précis, dont tu choisis la base et la hauteur.' });
if (![S, S * p, S * q, S * (p + q)].includes(r / 2)) F.push({ a: rep(r / 2), m: 'As-tu divisé une fois de trop par $2$ ? L\'aire de départ est déjà celle du triangle.' });
return exo({
title: 'Changer la base et la hauteur', skill: 'Prévoir l\'effet d\'un changement de dimensions sur une aire',
statement: `Un triangle a une aire de $${S}$ cm². Sur un logiciel de géométrie, ${verbe(p)} la longueur de sa base et ${verbe(q)} celle de la hauteur correspondante.\n\nQuelle est l'aire du nouveau triangle, en cm² ?`, answer: rep(r),
hint1: 'L\'aire est la moitié du produit de la base par la hauteur. Que devient ce produit ?', hint2: `Commence par la base seule : ${effet(p, 'elle')}, donc l'aire ${p === 1 ? 'reste la même' : p < 1 ? 'est divisée par $2$' : `est multipliée par $${p}$`}.`,
solution: `Quand la base est multipliée ou divisée par un nombre, l'aire l'est aussi. C'est pareil pour la hauteur.\n\n• Base : ${effet(p, 'elle')}. L'aire devient ${suite(S, p)} cm².\n• Hauteur : ${effet(q, 'elle')}. L'aire devient ${suite(S * p, q)} cm².\n\nL'aire du nouveau triangle est $${nb(r)}$ cm².`, fautes: F
});
},
() => {
const P = pick([12, 8, 6]), paires = (x) => [[2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [3, 4], [4, 3], [4, 4]].filter(([b, h]) => (b * h === P) === x);
const un = ([b, h]) => { const s = rnd(0, 4 - b), a = rnd(0, 4), v = Math.random() < 0.5, r = Math.random() < 0.5; return { b, h, P: [[s, 0], [s + b, 0], [a, h]].map(([x, y]) => [x, r ? 4 - y : y]).map(([x, y]) => (v ? [y, x] : [x, y])) }; };
const l = cherche(() => [un(pick(paires(true))), ...melange([true, pick([true, false]), pick([true, false]), false, pick([true, false])]).map((x) => un(pick(paires(x))))], (z) => new Set(z.map((t) => JSON.stringify(t.P))).size === 6 && z.slice(1).filter((t) => t.b * t.h === P).length <= 4);
const T_ = l.map((t, i) => t.P.map(([x, y]) => [x + 1 + 5 * (i % 3), y + 1 + (i < 3 ? 5 : 0)]));
const f = (rang) => quadrillage(16, 11, 20, `Six triangles sur un quadrillage de 16 carreaux sur 11. ${CASES} ${T_.map((t, i) => `${i ? `Triangle ${rang(i)}` : 'Triangle bleu'} : ${coord(t)}.`).join(' ')}`, (p) => T_.map((t, i) => { const X = t.map(p), g = [(X[0][0] + X[1][0] + X[2][0]) / 3, (X[0][1] + X[1][1] + X[2][1]) / 3]; return polygone(X, { fond: i ? C.orange : C.bleu, f: i ? 0.18 : 0.45, c: i ? C.orange : C.bleu, w: 2 }) + (i ? T(g[0], g[1] + 5, rang(i), { t: 15, g: 700, h: 1 }) : ''); }).join(''));
const q = multi({
titre: 'Triangles de même aire sur un quadrillage', competence: 'Comparer des aires avec la base et la hauteur', sujet: 'Chaque carreau a la même taille.§F', question: 'Quels triangles ont la même aire que le triangle bleu ?',
propositions: l.slice(1).map((t, i) => ({ t: `Le triangle §${i + 1}`, v: t.b * t.h === P, p: `Base $${t.b}$ carreaux, hauteur $${t.h}$ carreaux : l'aire est $${demi(t.b, t.h)} = ${nb(t.b * t.h / 2)}$ carreaux${t.b * t.h === P ? ', comme le triangle bleu' : ''}.` })),
indice: 'Chaque triangle a un côté qui suit une ligne du quadrillage. Choisis-le comme base.', indice2: `Le triangle bleu a une base de $${l[0].b}$ carreaux et une hauteur de $${l[0].h}$ carreaux.`
});
const suite = [...q.statement.matchAll(/§(\d)/g)].map((m) => +m[1]), rang = (i) => suite.indexOf(i) + 1;
q.statement = q.statement.replace(/§(\d)/g, (m, i) => `$${rang(+i)}$`).replace('§F', () => f(rang));
return q;
}
],
4: [
() => {
const t = cherche(() => { const w = rnd(5, 9), h = rnd(4, 6); return { w, h, p: rnd(1, h - 1), q: rnd(1, w - 1) }; }, ({ w, h, p, q }) => { const e = [w * p, (w - q) * (h - p), q * h], o = (e[0] + e[1] + e[2]) / 2, l = [w * h / 2, w * h, o, w * h - o], k = e.map((x) => w * h - o + x / 2); return w * h - p * q >= 12 && w !== h && new Set(l).size === 4 && !k.some((x) => l.includes(x)); }), { w, h, p, q } = t, mx = Math.random() < 0.5, my = Math.random() < 0.5;
const place = ([x, y]) => [1 + (mx ? w - x : x), 1 + (my ? h - y : y)], P = [[0, 0], [w, p], [q, h]].map(place), K = [[0, 0], [w, 0], [w, h], [0, h]].map(place), dbl = [w * p, (w - q) * (h - p), q * h], ote = dbl.reduce((x, y) => x + y, 0) / 2, r = w * h - ote;
const des = (u, plus) => quadrillage(w + 2, h + 2, u, `Triangle sur un quadrillage de ${w + 2} carreaux sur ${h + 2}. ${CASES} Sommets : ${coord(P)}.${plus ? ' Un rectangle en pointillés passe par les trois sommets.' : ''}`, (pp) => (plus ? polygone(K.map(pp), { fond: C.orange, f: 0.16, c: C.orange, w: 2, d: '6 4' }) : '') + polygone(P.map(pp), { fond: C.bleu, f: 0.3, c: C.bleu, w: 2.4 }) + P.map((X) => point(pp(X), C.bleu)).join(''));
return exo({
title: 'Triangle de travers sur un quadrillage', skill: 'Calculer une aire par soustraction',
statement: `Aucun côté de ce triangle ne suit les lignes du quadrillage. Chaque carreau est un carré de $1$ cm de côté.${des(26)}Quelle est l'aire de ce triangle, en cm² ?`, answer: rep(r),
hint1: 'Encadre le triangle par un rectangle qui suit les lignes du quadrillage. Que faut-il enlever ?', hint2: `Ce rectangle mesure $${w}$ cm sur $${h}$ cm. Il faut enlever trois triangles rectangles.`,
solution: `On encadre le triangle par un rectangle de $${w}$ cm sur $${h}$ cm. Son aire est $${w} \\times ${h} = ${w * h}$ cm².${des(Math.min(24, Math.floor(268 / (w + 2))), true)}On enlève trois triangles rectangles, d'aires $${demi(w, p)} = ${nb(w * p / 2)}$ cm², $${demi(w - q, h - p)} = ${nb((w - q) * (h - p) / 2)}$ cm² et $${demi(q, h)} = ${nb(q * h / 2)}$ cm².\n\nEn tout, on enlève $${nb(ote)}$ cm². Il reste $${w * h} - ${nb(ote)} = ${nb(r)}$ cm².`,
fautes: [{ a: rep(w * h / 2), m: 'Tu as pris la moitié du rectangle. Ce n\'est vrai que si un côté du triangle est aussi un côté du rectangle.' }, { a: rep(w * h), m: 'C\'est l\'aire du rectangle qui entoure le triangle. Il reste des morceaux à enlever.' }, { a: rep(ote), m: 'C\'est l\'aire des morceaux à enlever. On demande celle du triangle.' }].concat([{ a: dbl.map((x) => rep(w * h - ote + x / 2)), m: 'Tu as peut-être oublié un des trois triangles rectangles à enlever.' }])
});
},
() => {
const [R, S, U] = pick(NOMS), tout = Math.random() < 0.5;
const faux = (a, b, h) => { const s1 = a * h / 2, s2 = b * h / 2; return [{ a: rep(h), m: `C'est la hauteur issue de $${R}$. Il reste à calculer l'aire demandée.` }, tout ? { a: rep(s2), m: `C'est l'aire du triangle $${R}L${U}$. On demande celle du grand triangle.` } : { a: rep(s1 + s2), m: `C'est l'aire du grand triangle $${R}${S}${U}$. Relis le nom du triangle demandé.` }, { a: rep(tout ? 2 * s1 : s1), m: `Ce serait juste si $L$ était le milieu de $[${S}${U}]$. Compare les deux longueurs données.` }, { a: rep(2 * (tout ? s1 + s2 : s2)), m: 'Tu as peut-être oublié de diviser par $2$ à la fin : la hauteur trouvée sert dans la formule de l\'aire du triangle.' }, { a: rep(tout ? s1 + b : s1 + b - a), m: 'Tu as peut-être ajouté des centimètres à des cm². Cherche d\'abord la hauteur commune aux deux triangles.' }]; };
const t = cherche(() => ({ a: rnd(2, 9), b: rnd(2, 9), h: rnd(3, 10) }), ({ a, b, h }) => a !== b && a + b <= 14 && a * h / 2 + b - a > 0 && nets((tout ? a + b : b) * h / 2, faux(a, b, h))), { a, b, h } = t, s1 = a * h / 2, s2 = b * h / 2, r = tout ? s1 + s2 : s2, k = 240 * a / (a + b), sx = rnd(50, 190);
const f = fig(`Triangle ${R}${S}${U}. Le point L est sur le côté [${S}${U}]. ${S}L = ${a} cm et L${U} = ${b} cm. Le triangle ${R}${S}L est colorié en bleu.`, polygone([[sx, 0], [0, 130], [k, 130]], { fond: C.bleu, f: 0.28, w: 2 }) + polygone([[sx, 0], [k, 130], [240, 130]], { w: 2 }) + nom([sx, 0], R, [sx, 100]) + nom([0, 130], S, [120, 100]) + nom([240, 130], U, [120, 100]) + T(k, 149, 'L', { g: 700 }) + T(k / 2, 149, `${a} cm`, { t: 13 }) + T((k + 240) / 2, 149, `${b} cm`, { t: 13 }));
return exo({
title: 'Deux triangles côte à côte', skill: 'Comparer les aires de deux triangles de même hauteur',
statement: `Le point $L$ est sur le côté $[${S}${U}]$, avec $${S}L = ${a}$ cm et $L${U} = ${b}$ cm.${f}La figure n'est pas en vraie grandeur. L'aire du triangle $${R}${S}L$ est $${nb(s1)}$ cm². Quelle est l'aire du triangle $${R}${tout ? S : 'L'}${U}$, en cm² ?`, answer: rep(r),
hint1: `Les triangles $${R}${S}L$ et $${R}L${U}$ ont une longueur en commun, utile pour les aires. Laquelle ?`, hint2: `Avec la base $[${S}L]$, calcule la hauteur issue de $${R}$ : $${a} \\times h = 2 \\times ${nb(s1)}$.`,
solution: `La hauteur issue de $${R}$ est perpendiculaire à la droite $(${S}${U})$ : c'est la même pour les deux triangles.\n\n• Dans le triangle $${R}${S}L$ : $${a} \\times h = 2 \\times ${nb(s1)} = ${nb(2 * s1)}$, donc $h = ${nb(2 * s1)} \\div ${a} = ${h}$ cm.\n• Dans le triangle $${R}${tout ? S : 'L'}${U}$, la base mesure ${tout ? `$${a} + ${b} = ${a + b}$` : `$${b}$`} cm.\n\nSon aire est $${demi(tout ? a + b : b, h)} = ${nb(r)}$ cm².`,
fautes: faux(a, b, h)
});
},
() => {
const v = rnd(0, 2), t = cherche(() => ({ x: rnd(1, 3), y: rnd(1, 3), m: rnd(1, 3), n: rnd(1, 3), u: rnd(1, 9), w: rnd(1, 9) }), ({ x, y, m, n, u, w }) => {
const R = [x, y], S = [x + 2 * m, y], K = [x, y + 2 * n], M = v === 0 ? [x + m, y + n] : v === 1 ? [x + m, w] : [u, y + n];
return m !== n && M[0] !== M[1] && M[0] <= 8 && M[1] <= 8 && (v === 0 || (u !== x && w !== y && u !== x + m && w !== y + n && u !== x + 2 * m && w !== y + 2 * n && u > x && u < x + 2 * m + 2 && w > y && w < y + 2 * n + 2 && u < 9 && w < 9)) && S[0] < 9 && K[1] < 9 && R;
}), { x, y, m, n, u, w } = t, R = [x, y], S = [x + 2 * m, y], K = [x, y + 2 * n], X = v === 0 ? [x + m, y + n] : v === 1 ? [x + m, w] : [u, y + n], cp = (Z) => `(${Z[0]};${Z[1]})`, cl = (Z) => `(${Z[0]} ; ${Z[1]})`;
const indices = v === 0 ? ['Le trésor est à la même distance des points $R$, $S$ et $K$.'] : v === 1 ? ['Le trésor est à la même distance de $R$ et de $S$.', 'Il est sur la hauteur issue de $T$ du triangle $RKT$.'] : ['Le trésor est à la même distance de $R$ et de $K$.', 'Il est sur la hauteur issue de $T$ du triangle $RST$.'];
const pts = [[...R, 'R'], [...S, 'S'], [...K, 'K']].concat(v ? [[u, w, 'T']] : []), mH = `la médiatrice de $[RS]$ est verticale et passe par $(${x + m} ; ${y})$`, mV = `la médiatrice de $[RK]$ est horizontale et passe par $(${x} ; ${y + n})$`;
return exo({
title: 'Carte au trésor', skill: 'Utiliser les médiatrices et les hauteurs pour trouver un point',
statement: `Voici une carte au trésor.${repere({ x: [0, 9], y: [0, 9], l: 290, norme: true, pasX: 1, pasY: 1, points: pts })}${indices.join(' ')}\n\nQuelles sont les coordonnées du trésor ? *Écrire (abscisse ; ordonnée).*`, answer: cp(X),
hint1: v ? 'Chaque phrase donne une droite. Le trésor est à l\'intersection des deux droites.' : 'Où sont tous les points à la même distance de $R$ et de $S$ ? Et de $R$ et de $K$ ?', hint2: `Un point à la même distance de deux points est sur une médiatrice : ${v === 2 ? mV : mH}.`,
solution: v === 0 ? `Le trésor est le centre du cercle circonscrit au triangle $RSK$ : il est sur les médiatrices.\n\n• Première droite : ${mH}.\n• Deuxième droite : ${mV}.\n\nElles se coupent au point $${cl(X)}$ : c'est le trésor.`
: `Le trésor est à l'intersection de deux droites.\n\n• À égale distance de deux points : ${v === 1 ? mH : mV}.\n• La hauteur issue de $T$ est perpendiculaire au côté opposé, $[${v === 1 ? 'RK' : 'RS'}]$. Ce côté est ${v === 1 ? 'vertical : la hauteur est donc horizontale' : 'horizontal : la hauteur est donc verticale'}, et elle passe par $T$.\n\nElles se coupent au point $${cl(X)}$ : c'est le trésor.`,
fautes: [{ a: [cp([x + m, y]), cp([x, y + n])].filter((z, i) => !v || i === v - 1), m: 'C\'est le milieu d\'un segment : il remplit une condition, mais pas toutes. Trace la médiatrice en entier.' }, { a: [cp(R), cp(S), cp(K)].concat(v ? [cp([u, w])] : []), m: 'C\'est un des points déjà marqués sur la carte. Le trésor doit remplir toutes les conditions.' }].concat(v ? [{ a: cp([x + m, y + n]), m: 'Ce point est à la même distance de $R$, $S$ et $K$. Relis la deuxième phrase : elle parle d\'une hauteur.' }] : [])
});
},
() => {
const n = rnd(7, 15, [8]), objet = pick(['allumettes', 'cure-dents', 'pailles', 'bâtonnets']), tous = []; let plats = 0;
for (let x = 1; x <= n; x++) for (let y = x; y <= n; y++) { const z = n - x - y; if (z < y) continue; if (x + y > z) tous.push([x, y, z]); else plats++; }
const L_ = tous.map((t) => `$${t.join(' + ')}$`), max = Math.max(...tous.map((t) => t[2])), compte = Math.random() < 0.6, tout = /pailles|allum/.test(objet) ? 'toutes' : 'tous';
const base = `On dispose de $${n}$ ${objet} de même longueur. On les met bout à bout pour former un triangle, en les utilisant ${tout}, sans en casser.`;
const suite = `Le plus grand côté doit être strictement plus court que la somme des deux autres. Il compte donc moins de la moitié des $${n}$ ${objet} : au plus $${max}$.`;
return exo(compte ? {
title: 'Triangles en bâtonnets', skill: 'Chercher tous les triangles possibles', statement: `${base}\n\nCombien de triangles différents peut-on former ? Deux triangles qui ont les mêmes longueurs de côtés comptent pour un seul.`, answer: String(tous.length),
hint1: 'Cherche trois nombres entiers dont la somme est imposée. Attention : trois longueurs ne donnent pas toujours un triangle.', hint2: `Le plus grand côté compte au plus $${max}$ ${objet}. Range les cas selon ce plus grand côté.`,
solution: `${suite}\n\nOn range les sommes possibles selon le plus grand côté, sans dépasser $${max}$. On trouve ${G.atelier.liste(L_)}.\n\nOn peut former $${tous.length}$ triangles différents.`,
fautes: [{ a: String(tous.length + plats), m: 'As-tu gardé toutes les sommes possibles ? Certaines donnent des côtés trop courts pour se rejoindre.' }]
} : {
title: 'Triangles en bâtonnets', skill: 'Chercher tous les triangles possibles', statement: `${base}\n\nCombien ${objet === 'allumettes' ? 'd\'' : 'de '}${objet} y a-t-il **au plus** sur le plus grand côté ?`, answer: String(max),
hint1: 'Essaie avec un très grand côté : les deux autres peuvent-ils encore se rejoindre ?', hint2: `Les deux autres côtés, bout à bout, doivent dépasser le plus grand. Partage les $${n}$ ${objet} en deux groupes.`,
solution: `Le plus grand côté doit être strictement plus court que la somme des deux autres.\n\n• Avec $${max}$ sur le plus grand côté, il en reste $${n - max}$ pour les deux autres, et $${n - max} > ${max}$ : c'est possible, par exemple avec ${L_[tous.findIndex((t) => t[2] === max)]}.\n• Avec $${max + 1}$, il en resterait $${n - max - 1}$ : ce n'est pas assez.\n\nLe plus grand côté compte au plus $${max}$ ${objet}.`,
fautes: [{ a: String(n - 2), m: 'Il resterait un seul élément pour chacun des deux autres côtés. Pourraient-ils se rejoindre ?' }, { a: String(max + 1), m: 'Compte ce qui reste pour les deux autres côtés : est-ce assez pour dépasser le plus grand ?' }, { a: String(Math.floor(n / 3)), m: 'C\'est le partage en trois côtés presque égaux. Le plus grand côté peut être plus long.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G4"] = "0fbc98";
