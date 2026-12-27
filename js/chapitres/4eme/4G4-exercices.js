// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4G4(tier = 1, mastery = 0) {
return this._h4_run('4G4', tier, mastery);
},
_h4_base4G4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['pave', 'cube', 'prisme_tri']);
if (subType === 'pave') {
const L = this.randInt(4, 8);
const l = this.randInt(3, 5);
const h = this.randInt(2, 6);
const v = L * l * h;
return {
chapterId: '4G4',
tier: 1,
title: "Volume d'un pavé droit",
statement: `Calculer le volume d'un pavé droit de longueur $L = ${L}\\text{ cm}$, de largeur $l = ${l}\\text{ cm}$ et de hauteur $h = ${h}\\text{ cm}$.`,
type: "exact",
answer: String(v),
hint1: "Formule : $\\mathcal{V} = L \\times l \\times h$.",
solution: `$$\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${v}\\text{ cm}^3$$`
};
} else if (subType === 'cube') {
const c = this.randInt(3, 8);
const v = c * c * c;
return {
chapterId: '4G4',
tier: 1,
title: "Volume d'un cube",
statement: `Calculer le volume d'un cube d'arête $c = ${c}\\text{ cm}$ :`,
type: "exact",
answer: String(v),
hint1: "Formule du cube : $\\mathcal{V} = c^3 = c \\times c \\times c$.",
solution: `$$\\mathcal{V} = ${c}^3 = ${c} \\times ${c} \\times ${c} = ${v}\\text{ cm}^3$$`
};
} else {
const a = this.randInt(3, 6);
const b = this.randChoice([4, 6, 8]);
const h = this.randInt(4, 10);
const aireBase = (a * b) / 2;
const v = aireBase * h;
return {
chapterId: '4G4',
tier: 1,
title: "Volume d'un prisme droit à base triangulaire",
statement: `Un prisme droit a pour base un triangle rectangle de côtés de l'angle droit $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$, et une hauteur $h = ${h}\\text{ cm}$.\n**Calculer son volume en $\\text{cm}^3$ :**`,
type: "exact",
answer: String(v),
hint1: `1. Aire de la base : $\\mathcal{B} = \\frac{${a} \\times ${b}}{2} = ${aireBase}\\text{ cm}^2$.\n2. Volume : $\\mathcal{V} = \\mathcal{B} \\times h$.`,
solution: `$$\\mathcal{B} = \\frac{${a} \\times ${b}}{2} = ${aireBase}\\text{ cm}^2$$\n$$\\mathcal{V} = \\mathcal{B} \\times h = ${aireBase} \\times ${h} = ${v}\\text{ cm}^3$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['cylindre_vol', 'cylindre_h', 'cylindre_base']);
if (subType === 'cylindre_vol') {
const r = this.randInt(2, 6);
const h = this.randInt(3, 10);
const coeff = r * r * h;
return {
chapterId: '4G4',
tier: 2,
title: "Volume d'un cylindre de révolution",
statement: `Un cylindre a pour rayon de base $R = ${r}\\text{ cm}$ et pour hauteur $h = ${h}\\text{ cm}$.\nDonner la valeur exacte de son volume sous la forme $n\\pi\\text{ cm}^3$ (saisir le nombre $n$).`,
type: "exact",
answer: String(coeff),
hint1: "Formule : $\\mathcal{V} = \\pi R^2 h$. Calcule $R^2 \\times h$.",
solution: `$$\\mathcal{V} = \\pi \\times ${r}^2 \\times ${h} = ${r*r} \\times ${h} \\times \\pi = ${coeff}\\pi\\text{ cm}^3$$`
};
} else if (subType === 'cylindre_h') {
const r = this.randInt(2, 5);
const h = this.randInt(3, 9);
const coeff = r * r * h;
return {
chapterId: '4G4',
tier: 2,
title: "Hauteur d'un cylindre connaissant son volume",
statement: `Un cylindre de rayon $R = ${r}\\text{ cm}$ a un volume de $${coeff}\\pi\\text{ cm}^3$.\n**Quelle est sa hauteur $h$ en cm ?**`,
type: "exact",
answer: String(h),
hint1: `L'aire de base est $\\mathcal{B} = \\pi \\times ${r}^2 = ${r*r}\\pi$. La hauteur vaut $\\frac{\\mathcal{V}}{\\mathcal{B}}$.`,
solution: `$$\\mathcal{B} = \\pi \\times ${r}^2 = ${r*r}\\pi\\text{ cm}^2$$\n$$h = \\frac{${coeff}\\pi}{${r*r}\\pi} = ${h}\\text{ cm}$$`
};
} else {
const r = this.randInt(3, 8);
const aire = r * r;
return {
chapterId: '4G4',
tier: 2,
title: "Aire de la base d'un cylindre",
statement: `La base d'un cylindre est un disque de rayon $R = ${r}\\text{ cm}$.\nDonner la valeur exacte de son aire sous la forme $n\\pi\\text{ cm}^2$ (saisir le nombre $n$) :`,
type: "exact",
answer: String(aire),
hint1: "Formule de l'aire d'un disque : $\\mathcal{A} = \\pi R^2$.",
solution: `$$\\mathcal{A} = \\pi \\times ${r}^2 = ${aire}\\pi\\text{ cm}^2$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['cone', 'pyramide_carree']);
if (subType === 'cone') {
const r = this.randChoice([3, 6]);
const h = this.randChoice([4, 5, 7, 8, 10, 11, 12]);
const coeff = (r * r * h) / 3;
return {
chapterId: '4G4',
tier: 3,
title: "Volume d'un cône de révolution",
statement: `Un cône de révolution a un rayon de base $R = ${r}\\text{ cm}$ et une hauteur $h = ${h}\\text{ cm}$.\nDonner la valeur exacte de son volume sous la forme $n\\pi\\text{ cm}^3$ (saisir le nombre $n$).`,
type: "exact",
answer: String(coeff),
hint1: "Formule du cône : $\\mathcal{V} = \\frac{1}{3}\\pi R^2 h$.",
solution: `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r*r * h}}{3}\\pi = ${coeff}\\pi\\text{ cm}^3$$`
};
} else {
const c = this.randInt(3, 8);
const h = this.randChoice([3, 6, 9, 12]);
const v = (c * c * h) / 3;
return {
chapterId: '4G4',
tier: 3,
title: "Volume d'une pyramide à base carrée",
statement: `Une pyramide a pour base un carré de côté $c = ${c}\\text{ cm}$ et pour hauteur $h = ${h}\\text{ cm}$.\n**Calculer son volume en $\\text{cm}^3$ :**`,
type: "exact",
answer: String(v),
hint1: "Formule de la pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\text{Aire de base} \\times h = \\frac{c^2 \\times h}{3}$.",
solution: `$$\\mathcal{V} = \\frac{${c}^2 \\times ${h}}{3} = \\frac{${c*c} \\times ${h}}{3} = ${v}\\text{ cm}^3$$`
};
}
} else {
const aDm = this.randInt(2, 6);
const bDm = this.randChoice([2, 4, 6]);
const hDm = this.randInt(3, 8);
const a = aDm * 10;
const b = bDm * 10;
const h = hDm * 10;
const vLitre = ((aDm * bDm) / 2) * hDm;
return {
chapterId: '4G4',
tier: 4,
title: "Défi : Contenance d'un prisme droit et conversion en Litres",
statement: `Un bac d'eau a la forme d'un prisme droit à base triangulaire rectangle.\nLes côtés de l'angle droit de la base mesurent $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$.\nLa hauteur du bac est de $h = ${h}\\text{ cm}$.\n\n**Quelle est la capacité maximale de ce bac, en litres ?**\n*(Rappel : $1\\text{ L} = 1\\text{ dm}^3$)*`,
type: "exact",
answer: String(vLitre),
hint1: `1. Convertis les dimensions en décimètres : $a = ${aDm}\\text{ dm}$, $b = ${bDm}\\text{ dm}$, $h = ${hDm}\\text{ dm}$.\n2. Aire de la base : $\\mathcal{B} = \\frac{a \\times b}{2}$.\n3. Volume : $\\mathcal{V} = \\mathcal{B} \\times h$ en $\\text{dm}^3$ (Litres).`,
solution: `1. En décimètres : $a = ${aDm}\\text{ dm}$, $b = ${bDm}\\text{ dm}$, $h = ${hDm}\\text{ dm}$.\n2. Aire de la base triangulaire :\n$$\\mathcal{B} = \\frac{${aDm} \\times ${bDm}}{2} = ${(aDm * bDm)/2}\\text{ dm}^2$$\n3. Volume en litres :\n$$\\mathcal{V} = \\mathcal{B} \\times h = ${(aDm * bDm)/2} \\times ${hDm} = ${vLitre}\\text{ dm}^3 = ${vLitre}\\text{ L}$$`
};
}
},
_h4_fams4G4(t) {
const Q = o => this._h4_Q('4G4', t, o);
const fd = v => this.formatDecimal(v);
const VPYR = 'Volume d\'une pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, où $\\mathcal{B}$ est l\'aire de la base et $h$ la hauteur.';
const VCONE = 'Volume d\'un cône de révolution de rayon $r$ et de hauteur $h$ : $\\mathcal{V} = \\frac{1}{3} \\times \\pi r^2 \\times h$ (l\'aire de la base est celle d\'un disque : $\\pi r^2$).';
const POLY = { 3: 'triangulaire', 4: 'carrée', 5: 'pentagonale', 6: 'hexagonale', 8: 'octogonale' };
const T = {
1: [
() => {
const n = this.randChoice([3, 4, 5, 6, 8]); const ask = this.randChoice(['faces', 'arêtes', 'sommets']);
const v = ask === 'faces' ? n + 1 : ask === 'arêtes' ? 2 * n : n + 1;
return Q({
title: 'Décrire une pyramide',
statement: `Combien une pyramide à base ${POLY[n]} possède-t-elle ${ask === 'arêtes' ? 'd\'' : 'de '}**${ask}** ?`,
answer: String(v),
hint1: ask === 'arêtes' ? 'Compte séparément les arêtes de la base et les arêtes qui partent du sommet principal.' : ask === 'faces' ? 'Compte la base, puis les faces latérales (une par côté de la base).' : 'Compte les sommets de la base, puis ajoute le sommet principal de la pyramide.',
hint2: 'Une pyramide est formée d\'une base polygonale et de faces latérales triangulaires qui ont toutes un sommet commun : le sommet principal. Chaque côté de la base porte une face latérale.',
solution: `La base est un polygone à $${n}$ côtés.\n${ask === 'faces' ? `Faces : la base + $${n}$ faces latérales triangulaires, soit $${n} + 1 = ${v}$.` : ask === 'arêtes' ? `Arêtes : $${n}$ arêtes de la base + $${n}$ arêtes latérales, soit $${n} + ${n} = ${v}$.` : `Sommets : $${n}$ sommets de la base + le sommet principal, soit $${n} + 1 = ${v}$.`}\n**Conclusion :** la pyramide possède $${v}$ ${ask}.`,
_v: { k: '4G4.elements', n, ask }
});
},
() => {
const s = this.randInt(0, 3);
if (s > 0) {
const n = this.randChoice([3, 4, 5, 6]), NB = { 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six' }, PL = { 3: 'triangles', 4: 'carrés', 5: 'pentagones', 6: 'hexagones' };
const SG = { 3: 'Un triangle', 4: 'Un carré', 5: 'Un pentagone', 6: 'Un hexagone' };
const sol = s === 1 ? `une pyramide à base ${POLY[n]}` : s === 2 ? `un prisme droit à base ${POLY[n]}` : 'un cylindre de révolution';
const good = s === 1 ? `${SG[n]} et ${NB[n]} triangles` : s === 2 ? `Deux ${PL[n]} et ${NB[n]} rectangles` : 'Deux disques et un rectangle';
const dis = s === 1 ? [`Deux ${PL[n]} et ${NB[n]} triangles`, `${SG[n]} et ${NB[n]} rectangles`, `${SG[n]} et ${NB[n === 6 ? 5 : n + 1]} triangles`]
: s === 2 ? [`${SG[n]} et ${NB[n]} triangles`, `Deux ${PL[n]} et ${NB[n === 6 ? 5 : n + 1]} rectangles`, `Deux ${PL[n]} et ${NB[n]} triangles`]
: ['Un disque et une portion de disque', 'Deux disques et un triangle', 'Un disque et un rectangle'];
return this._h4_mcq('4G4', t, {
title: 'Patron d\'un solide',
statement: `De quelles figures se compose le **patron d'${sol}** ?`,
hint1: 'Compte les bases (une ou deux ?) puis les faces latérales (une par côté de la base).',
hint2: 'Une pyramide a **une** base et des faces latérales triangulaires ; un prisme droit a **deux** bases superposables et des faces latérales rectangulaires ; la surface latérale d\'un cylindre, déroulée, est un rectangle.',
solution: s === 3 ? 'Un cylindre de révolution a deux bases qui sont des **disques** de même rayon ; sa surface latérale, une fois déroulée, est un **rectangle** dont une dimension est la hauteur et l\'autre le périmètre de la base.\n**Conclusion :** deux disques et un rectangle.'
: `Le solide est ${sol}. ${s === 1 ? `Il a une base (${SG[n].toLowerCase()}) et une face latérale triangulaire par côté de la base, soit ${n} triangles.` : `Il a deux bases (des ${PL[n]} superposables) et une face latérale rectangulaire par côté de la base, soit ${n} rectangles.`}\n**Conclusion :** ${good.charAt(0).toLowerCase() + good.slice(1)}.`,
_v: { k: '4G4.patron', good }
}, good, dis);
}
const vc = this.randInt(0, 4);
if (vc > 0) {
const [rc, hc, gc] = this.randChoice([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [15, 20, 25], [12, 16, 20]]);
const q = vc < 3 ? {
e: 'Quel est le **rayon de la portion de disque** ?', good: `$${gc}$ cm`, bad: [`$${rc}$ cm`, `$${hc}$ cm`, `$${2 * rc}$ cm`],
h1: 'Le bord droit de la portion de disque va du sommet du cône jusqu\'au cercle de base.', h2: 'Sur le cône, un segment qui joint le sommet à un point du cercle de base est une génératrice.',
s: `Le bord droit de la portion de disque joint le sommet du cône à un point du cercle de base : c'est une génératrice.\n**Conclusion :** le rayon de la portion de disque mesure $${gc}$ cm.`
} : {
e: 'Quelle est la **longueur de l\'arc** de la portion de disque ?', good: `$${2 * rc}\\pi$ cm`, bad: [`$${2 * gc}\\pi$ cm`, `$${rc}\\pi$ cm`, `$${2 * hc}\\pi$ cm`],
h1: 'Quand on enroule la portion de disque, où son arc vient-il se poser ?', h2: 'L\'arc s\'enroule exactement autour du disque de base. Le périmètre d\'un disque de rayon $r$ est $2\\pi r$.',
s: `L'arc s'enroule exactement autour de la base : il a la même longueur que le cercle de base, $2 \\times \\pi \\times ${rc} = ${2 * rc}\\pi$ cm.\n**Conclusion :** l'arc mesure $${2 * rc}\\pi$ cm.`
};
return this._h4_mcq('4G4', t, {
title: 'Patron d\'un cône de révolution',
statement: `Un cône de révolution a pour rayon de base $${rc}$ cm, pour hauteur $${hc}$ cm et pour génératrice $${gc}$ cm. Son patron est formé d'un disque et d'une portion de disque.\n${q.e}`,
hint1: q.h1, hint2: q.h2, solution: q.s, _v: { k: '4G4.patron', good: q.good }
}, q.good, q.bad);
}
const good = 'Un disque et une portion de disque';
return this._h4_mcq('4G4', t, {
title: 'Patron d\'un cône de révolution',
statement: 'De quelles figures se compose le **patron d\'un cône de révolution** ?',
hint1: 'Imagine un chapeau de fête pointu que l\'on découpe et que l\'on aplatit : quelle forme a la partie latérale ? Et la base ?',
hint2: 'Un cône de révolution a pour base un disque ; sa surface latérale, une fois mise à plat, n\'est ni un triangle ni un rectangle (son bord est un arc de cercle).',
solution: 'La base d\'un cône de révolution est un **disque**. La surface latérale, une fois déroulée, est une **portion de disque** (un secteur circulaire) dont l\'arc a la même longueur que le périmètre de la base.\n**Conclusion :** un disque et une portion de disque.',
_v: { k: '4G4.patron' }
}, good, ['Deux disques et un rectangle', 'Un disque et un triangle', 'Un carré et quatre triangles']);
},
() => {
const B = this.randInt(2, 20) * 3, h = this.randInt(2, 12);
return Q({
title: 'Volume d\'une pyramide connaissant l\'aire de sa base',
statement: `Une pyramide a une base d'aire $${B}$ cm² et une hauteur de $${h}$ cm.\n**Calculer son volume (en cm³).**`,
answer: String(B * h / 3),
hint1: 'L\'aire de la base est déjà donnée : il suffit d\'appliquer la formule du volume d\'une pyramide.',
hint2: VPYR,
solution: `$$\\mathcal{V} = \\frac{1}{3} \\times ${B} \\times ${h} = \\frac{${B * h}}{3} = ${B * h / 3}$$\n**Conclusion :** le volume est $${B * h / 3}$ cm³.`,
_v: { k: '4G4.pyrB', B, h }
});
}
],
2: [
() => {
let L, l, h; do { L = this.randInt(2, 12); l = this.randInt(2, 10); h = this.randInt(2, 15); } while ((L * l * h) % 3 !== 0);
return Q({
title: 'Volume d\'une pyramide à base rectangulaire',
statement: `Une pyramide a pour base un rectangle de $${L}$ cm sur $${l}$ cm, et pour hauteur $${h}$ cm.\n**Calculer son volume (en cm³).**`,
answer: String(L * l * h / 3),
hint1: 'Calcule d\'abord l\'aire de la base rectangulaire, puis applique la formule du volume d\'une pyramide.',
hint2: `${VPYR} Aire d'un rectangle : longueur $\\times$ largeur.`,
solution: `**Étape 1 (base).** $\\mathcal{B} = ${L} \\times ${l} = ${L * l}$ cm².\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times ${L * l} \\times ${h} = \\frac{${L * l * h}}{3} = ${L * l * h / 3}$.\n**Conclusion :** $\\mathcal{V} = ${L * l * h / 3}$ cm³.`,
_v: { k: '4G4.pyrRect', L, l, h }
});
},
() => {
let r, h; do { r = this.randInt(1, 6); h = this.randInt(2, 15); } while ((r * r * h) % 3 !== 0);
const k = r * r * h / 3;
return Q({
title: 'Volume d\'un cône connaissant le diamètre',
statement: `Un cône de révolution a une base de **diamètre** $${2 * r}$ cm et une hauteur de $${h}$ cm.\nSon volume exact s'écrit $k\\pi$ cm³. **Donner $k$.**`,
answer: String(k),
hint1: 'La formule utilise le rayon, pas le diamètre : commence par calculer le rayon.',
hint2: VCONE,
solution: `**Étape 1 (rayon).** $r = \\frac{${2 * r}}{2} = ${r}$ cm.\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}}{3}\\pi = ${k}\\pi$ cm³.\n**Conclusion :** $k = ${k}$.`,
_v: { k: '4G4.coneD', r, h }
});
}
],
3: [
() => {
const r = this.randInt(2, 9), h = this.randInt(3, 20);
const v = Math.round(Math.PI * r * r * h / 3);
return Q({
title: 'Volume d\'un cône : valeur arrondie',
statement: `Un cône de révolution a un rayon de $${r}$ cm et une hauteur de $${h}$ cm.\n**Calculer son volume, arrondi au cm³.**`,
answer: String(v),
hint1: 'Applique la formule avec la touche $\\pi$ de la calculatrice, puis arrondis à l\'unité seulement à la fin.',
hint2: VCONE,
solution: `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}\\pi}{3} \\approx ${v}$$\n**Conclusion :** le volume est d'environ $${v}$ cm³.`,
_v: { k: '4G4.coneArr', r, h }
});
},
() => {
let c, h; do { c = this.randInt(2, 10); h = this.randInt(2, 15); } while ((c * c * h) % 3 !== 0);
const V = c * c * h / 3;
return Q({
title: 'Hauteur d\'une pyramide connaissant son volume',
statement: `Une pyramide à base carrée de côté $${c}$ cm a un volume de $${V}$ cm³.\n**Quelle est sa hauteur (en cm) ?**`,
answer: String(h),
hint1: 'Écris la formule du volume avec l\'aire de la base connue : il reste une équation d\'inconnue $h$ à résoudre.',
hint2: `${VPYR} Donc $h = \\frac{3 \\times \\mathcal{V}}{\\mathcal{B}}$.`,
solution: `**Étape 1 (base).** $\\mathcal{B} = ${c}^2 = ${c * c}$ cm².\n**Étape 2 (équation).** $\\frac{1}{3} \\times ${c * c} \\times h = ${V}$, donc $${c * c} \\times h = ${3 * V}$.\n**Étape 3.** $h = \\frac{${3 * V}}{${c * c}} = ${h}$.\n**Conclusion :** la hauteur est $${h}$ cm.`,
_v: { k: '4G4.pyrH', c, V }
});
}
],
4: [
() => {
const [r, h, g] = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 9, 15], [4, 3, 5], [12, 5, 13]]);
const k = r * r * h / 3;
if (!Number.isInteger(k)) return null;
return Q({
title: 'Défi : cône connaissant sa génératrice',
statement: `Un cône de révolution a pour rayon de base $${r}$ cm et ses génératrices (segments reliant le sommet au cercle de base) mesurent $${g}$ cm.\nSon volume exact s'écrit $k\\pi$ cm³. **Donner $k$.**`,
answer: String(k),
hint1: 'La hauteur manque : le sommet, le centre de la base et un point du cercle de base forment un triangle rectangle dont la génératrice est l\'hypoténuse.',
hint2: `${VCONE} Théorème de Pythagore : $g^2 = r^2 + h^2$.`,
solution: `**Étape 1 (hauteur).** Dans le triangle rectangle formé par la hauteur, un rayon et une génératrice : $h^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $h = ${h}$ cm.\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}}{3}\\pi = ${k}\\pi$.\n**Conclusion :** $k = ${k}$.`,
_v: { k: '4G4.coneG', r, g }
});
},
() => {
const c = this.randChoice([3, 6, 9, 12, 15]);
return Q({
title: 'Défi : pyramide dans un cube',
statement: `Un cube a pour arête $${c}$ cm. On construit la pyramide qui a pour base une face du cube et pour sommet le centre de la face opposée.\n**Calculer le volume de cette pyramide (en cm³).**`,
answer: String(c * c * c / 3),
hint1: 'Identifie l\'aire de la base de la pyramide (une face du cube) et sa hauteur (la distance entre deux faces opposées).',
hint2: VPYR,
solution: `**Étape 1 (base).** C'est une face du cube : $\\mathcal{B} = ${c}^2 = ${c * c}$ cm².\n**Étape 2 (hauteur).** Le sommet est sur la face opposée : $h = ${c}$ cm.\n**Étape 3 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times ${c * c} \\times ${c} = ${c * c * c / 3}$.\n**Conclusion :** $${c * c * c / 3}$ cm³, soit le tiers du volume du cube.`,
_v: { k: '4G4.pyrCube', c }
});
},
() => {
const r = this.randInt(3, 5), h = this.randInt(8, 14);
const cm3 = Math.PI * r * r * h / 3, cl = Math.round(cm3 / 10);
return Q({
title: 'Défi : contenance d\'un verre conique',
statement: `Un verre a la forme d'un cône de révolution (pointe en bas) de rayon $${r}$ cm et de hauteur $${h}$ cm.\n**Quelle est sa contenance, arrondie au centilitre ?** (Rappel : $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$.)`,
answer: String(cl),
hint1: 'Calcule le volume en cm³, puis convertis : combien de cm³ y a-t-il dans un centilitre ?',
hint2: `${VCONE} Conversion : $1\\text{ cL} = 10\\text{ cm}^3$.`,
solution: `**Étape 1 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} \\approx ${fd(Math.round(cm3 * 10) / 10)}$ cm³.\n**Étape 2 (conversion).** $1\\text{ L} = 1\\,000\\text{ cm}^3$ et $1\\text{ L} = 100\\text{ cL}$, donc $1\\text{ cL} = 10\\text{ cm}^3$ : $${fd(Math.round(cm3 * 10) / 10)} \\div 10 \\approx ${cl}$.\n**Conclusion :** le verre contient environ $${cl}$ cL.`,
_v: { k: '4G4.verre', r, h }
});
}
]
};
return T[t].concat(this._h4_fams4G4b(t));
},
_h4_svgPave4G4() {
const s = 'var(--text-main, #334155)';
const f = 'rgba(37, 99, 235, 0.07)';
const L = [['A', 49, 182], ['B', 224, 184], ['C', 286, 133], ['D', 125, 139], ['E', 47, 76], ['F', 208, 75], ['G', 285, 32], ['H', 108, 30]];
return `<svg viewBox="0 0 310 195" width="260" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pavé droit ABCDEFGH en perspective cavalière"><polygon points="60,170 220,170 220,80 60,80" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/><polygon points="220,170 280,125 280,35 220,80" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/><polygon points="60,80 220,80 280,35 120,35" fill="${f}" stroke="${s}" stroke-width="1.6" stroke-linejoin="round"/><g stroke="${s}" stroke-width="1.3" stroke-dasharray="5 4"><line x1="60" y1="170" x2="120" y2="125"/><line x1="120" y1="125" x2="280" y2="125"/><line x1="120" y1="125" x2="120" y2="35"/></g><g font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="${s}">${L.map(([n, x, y]) => `<text x="${x}" y="${y}">${n}</text>`).join('')}</g></svg>`;
},
_h4_fams4G4b(t) {
const Q = o => this._h4_Q('4G4', t, o);
const txt = v => this.formatDecimal(v, { text: true });
const fd = v => this.formatDecimal(v);
const kT = (n, d) => (d === 1 ? String(n) : `\\dfrac{${n}}{${d}}`);
const kA = (n, d) => (d === 1 ? String(n) : `${n}/${d}`);
const puis = (n, d, e) => (d === 1 ? `${n}^${e}` : `\\left(\\dfrac{${n}}{${d}}\\right)^${e}`);
const pts = (L, l, h) => ({ A: [0, 0, 0], B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] });
const REP = 'on prend $A$ comme origine, avec les abscisses sur $(AB)$, les ordonnées sur $(AD)$ et les altitudes sur $(AE)$';
const dims = () => {
let L, l, h;
do { L = this.randInt(3, 9); l = this.randInt(2, 8); h = this.randInt(2, 8); } while (L === l || L === h || l === h);
return [L, l, h];
};
const pave = (L, l, h) => `${this._h4_svgPave4G4()}Dans le pavé droit $ABCDEFGH$, ${REP}. On donne $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.`;
const paveG = (L, l, h) => `${this._h4_svgPave4G4()}Dans le pavé droit $ABCDEFGH$, ${REP}. Le point $G$ a pour coordonnées $(${L} ; ${l} ; ${h})$.`;
const ORDRE = 'dans l\'ordre (abscisse ; ordonnée ; altitude), séparées par des points-virgules';
const COTE = 'Un cône de révolution';
const ANGLE = 'L\'arc du secteur a la même longueur que le périmètre de la base, ce qui donne $\\alpha = 360^\\circ \\times \\dfrac{r}{g}$.';
const TRIPLES = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 9, 15], [4, 3, 5], [8, 6, 10], [12, 16, 20], [16, 12, 20], [15, 20, 25], [20, 15, 25]];
const T = {
1: [
() => {
const [L, l, h] = dims();
const n = this.randChoice(['B', 'C', 'D', 'E', 'F', 'G', 'H']);
const ask = this.randChoice(['coordonnées', 'coordonnées', 'abscisse', 'ordonnée', 'altitude']);
const [x, y, z] = pts(L, l, h)[n];
const tuple = ask === 'coordonnées';
const value = ask === 'abscisse' ? x : ask === 'ordonnée' ? y : z;
const mv = (v, ax, verbe) => (v === 0 ? `on ne se déplace pas le long de $(${ax})$` : `on ${verbe} de $${v}$ le long de $(${ax})$`);
return Q({
title: 'Se repérer dans un pavé droit',
statement: `${pave(L, l, h)}\n\n${tuple ? `Donner les **coordonnées** du point $${n}$, ${ORDRE}.` : `Quelle est l'**${ask}** du point $${n}$ ?`}`,
answer: tuple ? `(${x};${y};${z})` : String(value),
hint1: 'Pars de $A$ et regarde de combien il faut avancer le long de chaque axe pour arriver à ce point.',
hint2: 'L\'abscisse se lit le long de $(AB)$, l\'ordonnée le long de $(AD)$ et l\'altitude le long de $(AE)$. Si on ne se déplace pas le long d\'un axe, la coordonnée correspondante est nulle.',
solution: `Pour aller de $A$ à $${n}$ : ${mv(x, 'AB', 'avance')}, ${mv(y, 'AD', 'avance')} et ${mv(z, 'AE', 'monte')}.\n**Conclusion :** $${n}(${x} ; ${y} ; ${z})$${tuple ? '' : `, donc son ${ask} vaut $${value}$`}.`,
_v: { k: '4G4.repLire', L, l, h, n, ask }
});
},
() => {
const it = this.randChoice([
{ q: 'Une pyramide à base carrée est posée sur une table. En perspective cavalière, quelle figure dessine-t-on pour sa base ?', good: 'Un parallélogramme', bad: ['Un carré', 'Un cercle', 'Un triangle'], h1: 'La base est horizontale : deux de ses côtés partent vers l\'arrière.', h2: 'Les côtés qui partent vers l\'arrière suivent des fuyantes, inclinées et réduites : ils restent parallèles deux à deux, mais les angles droits ne se voient plus.', sol: 'La base est horizontale : deux côtés sont dessinés sur des fuyantes, inclinées et réduites. Les côtés restent parallèles deux à deux, mais les angles droits disparaissent.\n**Conclusion :** on dessine un parallélogramme.' },
{ q: 'En perspective cavalière, comment dessine-t-on les arêtes **cachées** d\'une pyramide ?', good: 'En pointillés', bad: ['En trait plein', 'On ne les dessine pas', 'En trait plus épais'], h1: 'Le dessin doit montrer tout le solide, y compris ce qu\'on ne voit pas de face.', h2: 'On distingue sur le dessin les arêtes visibles des arêtes cachées par un type de trait différent.', sol: 'Les arêtes visibles sont en trait plein. Les arêtes cachées sont dessinées, mais avec un autre trait.\n**Conclusion :** on les dessine en pointillés.' },
{ q: 'Un cône de révolution est posé sur une table. En perspective cavalière, quelle figure dessine-t-on pour sa base ?', good: 'Un ovale aplati', bad: ['Un cercle', 'Un carré', 'Un triangle'], h1: 'La base est un disque horizontal, vu en biais.', h2: 'Vu en biais, un disque paraît écrasé : sa largeur reste égale au diamètre, mais sa profondeur est réduite.', sol: 'La base est un disque horizontal, vu en biais : sa largeur est le diamètre en vraie grandeur et sa profondeur est réduite.\n**Conclusion :** on dessine un ovale aplati, dont la moitié arrière est en pointillés.' },
{ q: 'Le sommet d\'une pyramide à base carrée est à la verticale du centre de sa base. Sur un dessin en perspective cavalière, où placer le pied de la hauteur ?', good: 'À l\'intersection des diagonales de la base', bad: ['Au milieu d\'un côté de la base', 'Sur un sommet de la base', 'À l\'extérieur de la base'], h1: 'Le pied de la hauteur est ici le centre de la base. Comment retrouver le centre d\'un carré sur le dessin ?', h2: 'La base est dessinée comme un parallélogramme. Le centre d\'un parallélogramme est le milieu de ses diagonales.', sol: 'Le pied de la hauteur est le centre de la base. Dessinée en perspective, la base est un parallélogramme, et son centre est le point où se coupent ses diagonales.\n**Conclusion :** on place le pied de la hauteur à l\'intersection des diagonales de la base.' },
{ q: 'En perspective cavalière, comment sont dessinées deux arêtes parallèles d\'un solide ?', good: 'Par deux segments parallèles', bad: ['Par deux segments perpendiculaires', 'Par deux segments sécants', 'Par deux segments confondus'], h1: 'Pense à ce que tu sais sur les fuyantes.', h2: 'Toutes les fuyantes ont la même direction : la perspective cavalière conserve cette propriété pour toutes les arêtes.', sol: 'La perspective cavalière conserve le parallélisme : les fuyantes sont toutes parallèles, comme les arêtes qu\'elles représentent.\n**Conclusion :** deux arêtes parallèles sont dessinées par deux segments parallèles.' }
]);
return this._h4_mcq('4G4', t, {
title: 'Représenter un solide en perspective',
statement: it.q,
hint1: it.h1,
hint2: it.h2,
solution: it.sol,
_v: { k: '4G4.perspQ', good: it.good }
}, it.good, it.bad);
},
() => {
const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [1, 3], [3, 2], [2, 3], [3, 4]]);
const agr = n > d;
if (this.randInt(0, 2) === 0) {
const good = agr ? 'Un agrandissement' : 'Une réduction';
return this._h4_mcq('4G4', t, {
title: 'Agrandissement ou réduction ?',
statement: `On multiplie toutes les longueurs d'une figure par $k = ${kT(n, d)}$.\nQu'obtient-on ?`,
hint1: 'Compare le rapport $k$ au nombre $1$.',
hint2: 'Si toutes les longueurs sont multipliées par un nombre plus grand que $1$, la figure grandit ; si ce nombre est compris entre $0$ et $1$, elle rétrécit.',
solution: `Ici $k = ${kT(n, d)}$ et $k ${agr ? '>' : '<'} 1$.\n**Conclusion :** on obtient ${agr ? 'un agrandissement' : 'une réduction'}.`,
_v: { k: '4G4.agrNat', n, d }
}, good, [agr ? 'Une réduction' : 'Un agrandissement', 'Ni l\'un ni l\'autre']);
}
const L = d * this.randInt(2, 7);
const v = L * n / d;
return Q({
title: agr ? 'Longueur après un agrandissement' : 'Longueur après une réduction',
statement: `Une arête d'une pyramide mesure $${L}$ cm. On applique à cette pyramide ${agr ? 'un agrandissement' : 'une réduction'} de rapport $k = ${kT(n, d)}$.\nQuelle est la longueur de l'arête obtenue, en cm ?`,
answer: String(v),
hint1: 'Dans un agrandissement ou une réduction, toutes les longueurs sont multipliées par le rapport $k$.',
hint2: d === 1 ? 'Multiplie la longueur de l\'arête par le rapport.' : `Multiplie $${L}$ par $${kT(n, d)}$ : divise d'abord par le dénominateur, puis multiplie par le numérateur.`,
solution: `La longueur est multipliée par $k$ : $${L} \\times ${kT(n, d)} = ${v}$.\n**Conclusion :** l'arête obtenue mesure $${v}$ cm.`,
_v: { k: '4G4.agrLong', L, n, d }
});
}
],
2: [
() => {
const L = 2 * this.randInt(2, 6), l = 2 * this.randInt(1, 5), h = 2 * this.randInt(1, 5);
const c = this.randChoice([
{ nom: 'du milieu $M$ de l\'arête $[AB]$', a: 'A', b: 'B', hn: 'Ces deux extrémités sont $A$ et $B$.' },
{ nom: 'du milieu $M$ de l\'arête $[EF]$', a: 'E', b: 'F', hn: 'Ces deux extrémités sont $E$ et $F$.' },
{ nom: 'du milieu $M$ de l\'arête $[DH]$', a: 'D', b: 'H', hn: 'Ces deux extrémités sont $D$ et $H$.' },
{ nom: 'du milieu $M$ de l\'arête $[BF]$', a: 'B', b: 'F', hn: 'Ces deux extrémités sont $B$ et $F$.' },
{ nom: 'du centre $M$ de la face du haut $EFGH$', a: 'E', b: 'G', hn: 'Le centre d\'une face rectangulaire est le milieu d\'une de ses diagonales.' },
{ nom: 'du centre $M$ de la face du bas $ABCD$', a: 'A', b: 'C', hn: 'Le centre d\'une face rectangulaire est le milieu d\'une de ses diagonales.' },
{ nom: 'du centre $M$ de la face avant $ABFE$', a: 'A', b: 'F', hn: 'Le centre d\'une face rectangulaire est le milieu d\'une de ses diagonales.' },
{ nom: 'du centre $M$ du pavé, milieu de la diagonale $[AG]$', a: 'A', b: 'G', hn: 'Ces deux extrémités sont $A$ et $G$.' }
]);
const P = pts(L, l, h), [xa, ya, za] = P[c.a], [xb, yb, zb] = P[c.b];
const [x, y, z] = [(xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2];
return Q({
title: 'Milieu ou centre dans un pavé droit',
statement: `${pave(L, l, h)}\n\nDonner les coordonnées ${c.nom}, ${ORDRE}.`,
answer: `(${x};${y};${z})`,
hint1: 'Chaque coordonnée du milieu d\'un segment est la moyenne des coordonnées correspondantes de ses deux extrémités.',
hint2: `${c.hn} Écris leurs coordonnées, puis fais la moyenne axe par axe.`,
solution: `Extrémités : $${c.a}(${xa} ; ${ya} ; ${za})$ et $${c.b}(${xb} ; ${yb} ; ${zb})$.\nMoyennes : $\\dfrac{${xa} + ${xb}}{2} = ${x}$, $\\dfrac{${ya} + ${yb}}{2} = ${y}$ et $\\dfrac{${za} + ${zb}}{2} = ${z}$.\n**Conclusion :** $M(${x} ; ${y} ; ${z})$.`,
_v: { k: '4G4.repMilieu', L, l, h, a: c.a, b: c.b }
});
},
() => {
const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [3, 2], [5, 2], [1, 2], [1, 3], [2, 3], [3, 4]]);
const a = d * this.randInt(2, 8), b = a * n / d, agr = n > d;
const ctx = this.randChoice(['la hauteur d\'une pyramide', 'le rayon de la base d\'un cône', 'un côté d\'un triangle', 'une arête d\'un solide']);
return Q({
title: 'Trouver le rapport',
statement: `Lors ${agr ? 'd\'un agrandissement' : 'd\'une réduction'}, ${ctx} passe de $${a}$ cm à $${b}$ cm.\nQuel est le rapport $k$ de ${agr ? 'cet agrandissement' : 'cette réduction'} ? (Donner un nombre entier ou une fraction.)`,
answer: kA(n, d),
hint1: 'Le rapport est le quotient de la longueur obtenue par la longueur de départ.',
hint2: `Écris le quotient $\\dfrac{${b}}{${a}}$, puis simplifie-le.`,
solution: `$k = \\dfrac{\\text{longueur obtenue}}{\\text{longueur de départ}} = \\dfrac{${b}}{${a}} = ${kT(n, d)}$.\n**Conclusion :** le rapport vaut $${kT(n, d)}$${agr ? ', et $k > 1$ : c\'est bien un agrandissement' : ', et $k < 1$ : c\'est bien une réduction'}.`,
_v: { k: '4G4.agrRapport', a, b }
});
},
() => {
const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [3, 2], [1, 3], [2, 3]]);
const A = d * d * this.randInt(1, 9), v = A * n * n / (d * d), agr = n > d;
return Q({
title: 'Effet sur une aire',
statement: `La base d'une pyramide a une aire de $${A}$ cm². On applique à cette pyramide ${agr ? 'un agrandissement' : 'une réduction'} de rapport $k = ${kT(n, d)}$.\nQuelle est l'aire de la nouvelle base, en cm² ?`,
answer: String(v),
hint1: 'Une aire n\'est pas multipliée par $k$, mais par $k^2$.',
hint2: `Calcule d'abord $${puis(n, d, 2)}$, puis multiplie l'aire par ce nombre.`,
solution: `Une aire est multipliée par $k^2$ : $${A} \\times ${puis(n, d, 2)} = ${A} \\times ${kT(n * n, d * d)} = ${v}$.\n**Conclusion :** la nouvelle base a une aire de $${v}$ cm².`,
_v: { k: '4G4.agrAire', A, n, d }
});
},
() => {
let r, g;
do { r = this.randInt(2, 12); g = this.randInt(r + 1, 20); } while ((360 * r) % g !== 0);
const a = 360 * r / g;
return Q({
title: 'Angle du secteur d\'un cône',
statement: `${COTE} a pour rayon de base $${r}$ cm et pour génératrice $${g}$ cm.\nQuelle est la mesure, en degrés, de l'angle au centre du secteur circulaire de son patron ?`,
answer: String(a),
hint1: ANGLE,
hint2: `Ici, $\\dfrac{r}{g} = \\dfrac{${r}}{${g}}$. Multiplie cette fraction par $360$ en simplifiant si possible.`,
solution: `$\\alpha = 360^\\circ \\times \\dfrac{${r}}{${g}} = ${a}^\\circ$.\n**Conclusion :** l'angle du secteur mesure $${a}^\\circ$.`,
_v: { k: '4G4.patAngle', r, g }
});
},
() => {
const c = this.randChoice([0.5, 0.5, 0.6, 0.7, 0.8]);
const l = c === 0.5 ? this.randChoice([4, 5, 6, 7, 9, 12]) : this.randChoice([5, 10, 15, 20]);
const L = l + this.randInt(2, 8), h = this.randInt(4, 12);
const vert = this.randInt(0, 3) === 0;
const v = vert ? h : Math.round(l * c * 10) / 10;
return Q({
title: 'Longueur sur un dessin en perspective',
statement: `On dessine en perspective cavalière une pyramide à base rectangulaire, de longueur $${L}$ cm, de largeur $${l}$ cm et de hauteur $${h}$ cm. La longueur de la base est dessinée de face, en vraie grandeur. La largeur est sur une fuyante, avec un coefficient de réduction de $${fd(c)}$.\n${vert ? 'Quelle est, sur le dessin, la longueur du segment qui représente la **hauteur** de la pyramide, en cm ?' : 'Quelle est, sur le dessin, la longueur du segment qui représente la **largeur** de la base, en cm ?'}`,
answer: txt(v),
hint1: 'Une longueur verticale ou placée de face reste en vraie grandeur ; une longueur placée sur une fuyante est multipliée par le coefficient de réduction.',
hint2: vert ? 'La hauteur de la pyramide est verticale : demande-toi si le coefficient s\'applique.' : `La largeur est sur une fuyante : multiplie-la par $${fd(c)}$.`,
solution: vert ? `La hauteur est verticale, donc dessinée en vraie grandeur.\n**Conclusion :** sur le dessin, elle mesure $${h}$ cm.` : `La largeur est sur une fuyante : $${l} \\times ${fd(c)} = ${fd(v)}$.\n**Conclusion :** sur le dessin, elle mesure $${fd(v)}$ cm.`,
_v: { k: '4G4.fuyante', l, c, h, vert }
});
}
],
3: [
() => {
const [r, h, g, ex] = this.randChoice([...TRIPLES.map(x => [...x, true]), [5, 12, 13, false], [12, 5, 13, false], [8, 15, 17, false], [15, 8, 17, false], [7, 24, 25, false], [24, 7, 25, false], [20, 21, 29, false], [21, 20, 29, false], [12, 35, 37, false], [9, 40, 41, false]]);
const a = 360 * r / g, v = Math.round(a);
return Q({
title: 'Angle du secteur à partir du rayon et de la hauteur',
statement: `${COTE} a pour rayon de base $${r}$ cm et pour hauteur $${h}$ cm.\nCalculer la mesure, en degrés, de l'angle au centre du secteur circulaire de son patron${ex ? '' : ', arrondie au degré'}.`,
answer: String(v),
hint1: 'Il te faut d\'abord la génératrice : le rayon, la hauteur et la génératrice forment un triangle rectangle.',
hint2: 'Avec Pythagore, $g^2 = r^2 + h^2$. L\'angle vaut ensuite $\\alpha = 360^\\circ \\times \\dfrac{r}{g}$.',
solution: `**Génératrice.** $g^2 = ${r}^2 + ${h}^2 = ${r * r} + ${h * h} = ${g * g}$, donc $g = ${g}$ cm.\n**Angle.** $\\alpha = 360^\\circ \\times \\dfrac{${r}}{${g}} ${ex ? '=' : '\\approx'} ${v}^\\circ$.\n**Conclusion :** l'angle du secteur mesure ${ex ? '' : 'environ '}$${v}^\\circ$.`,
_v: { k: '4G4.patGAngle', r, h, g, ex }
});
},
() => {
const [c, a, f] = this.randChoice([[6, 5, 4], [12, 10, 8], [18, 15, 12], [24, 20, 16], [30, 25, 20], [10, 13, 12], [20, 26, 24], [16, 17, 15], [14, 25, 24]]);
const lat = 2 * c * f, tot = c * c + lat, late = this.randInt(0, 2) === 0;
return Q({
title: 'Aire du patron d\'une pyramide',
statement: `Une pyramide a pour base un carré de côté $${c}$ cm. Ses quatre faces latérales sont des triangles isocèles identiques, dont les deux côtés égaux mesurent $${a}$ cm.\nCalculer ${late ? 'l\'aire totale des quatre faces latérales' : 'l\'aire totale du patron de cette pyramide'}, en cm².`,
answer: String(late ? lat : tot),
hint1: 'Pour l\'aire d\'un triangle, il te manque sa hauteur : utilise Pythagore dans la moitié du triangle isocèle.',
hint2: `La hauteur issue du sommet principal coupe le côté de $${c}$ cm en son milieu. Elle forme un triangle rectangle d'hypoténuse $${a}$ cm.`,
solution: `**Hauteur d'une face.** $h^2 = ${a}^2 - ${c / 2}^2 = ${a * a} - ${c * c / 4} = ${f * f}$, donc $h = ${f}$ cm.\n**Aire d'une face.** $\\dfrac{${c} \\times ${f}}{2} = ${c * f / 2}$ cm².\n**Faces latérales.** $4 \\times ${c * f / 2} = ${lat}$ cm².${late ? '' : `\n**Base.** $${c}^2 = ${c * c}$ cm².`}\n**Conclusion :** l'aire ${late ? 'des faces latérales' : 'du patron'} vaut $${late ? lat : tot}$ cm².`,
_v: { k: '4G4.patPyrAire', c, f, late }
});
},
() => {
const [n, d] = this.randChoice([[2, 1], [3, 1], [1, 2], [3, 2], [1, 3], [2, 3]]);
const m = this.randInt(2, 9);
const V = d === 1 ? this.randInt(4, 30) : d * d * d * m;
const v = V * n * n * n / (d * d * d), agr = n > d;
return Q({
title: 'Effet sur un volume',
statement: `Une pyramide a un volume de $${V}$ cm³. On multiplie toutes ses longueurs par $k = ${kT(n, d)}$.\nQuel est le volume de la pyramide obtenue, en cm³ ?`,
answer: String(v),
hint1: 'Quand les longueurs sont multipliées par $k$, un volume est multiplié par $k^3$.',
hint2: `Calcule d'abord $${puis(n, d, 3)}$, puis multiplie le volume par ce nombre.`,
solution: `Un volume est multiplié par $k^3$ : $${V} \\times ${puis(n, d, 3)} = ${V} \\times ${kT(n * n * n, d * d * d)} = ${v}$.\n**Conclusion :** ${agr ? 'la pyramide agrandie' : 'la pyramide réduite'} a un volume de $${v}$ cm³.`,
_v: { k: '4G4.agrVol', V, n, d }
});
},
() => {
let L, l, h;
do { [L, l, h] = dims(); } while ((L * l * h) % 3 !== 0);
const S = this.randChoice(['E', 'F', 'G', 'H']);
const v = L * l * h / 3;
return Q({
title: 'Pyramide dans un pavé repéré',
statement: `${paveG(L, l, h)}\n\nCalculer le volume de la pyramide de sommet $${S}$ et de base $ABCD$.`,
answer: String(v),
hint1: 'Les coordonnées de $G$ donnent les trois dimensions du pavé.',
hint2: 'La base est le rectangle $ABCD$, et la hauteur de la pyramide est l\'altitude de son sommet. Utilise ensuite $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$.',
solution: `Les coordonnées de $G$ donnent $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.\nBase : $${L} \\times ${l} = ${L * l}$. Hauteur : l'altitude de $${S}$, soit $${h}$.\n$\\mathcal{V} = \\dfrac{${L * l} \\times ${h}}{3} = ${v}$.\n**Conclusion :** le volume de la pyramide vaut $${v}$.`,
_v: { k: '4G4.repVol', L, l, h }
});
}
],
4: [
() => {
const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 2]]);
const m = this.randInt(2, 6), V1 = d * d * d * m, V2 = n * n * n * m, agr = n > d;
return Q({
title: 'Défi : retrouver le rapport à partir des volumes',
statement: `Une pyramide a un volume de $${V1}$ cm³. Après ${agr ? 'un agrandissement' : 'une réduction'}, son volume est de $${V2}$ cm³.\n**Quel est le rapport $k$ de ${agr ? 'cet agrandissement' : 'cette réduction'} ?** (Donner un nombre entier ou une fraction.)`,
answer: kA(n, d),
hint1: 'Les volumes sont multipliés par $k^3$ : commence par calculer $k^3$ à partir des deux volumes.',
hint2: `Simplifie le quotient $\\dfrac{${V2}}{${V1}}$, puis cherche un nombre dont le cube donne ce résultat.`,
solution: `$k^3 = \\dfrac{${V2}}{${V1}} = ${kT(n * n * n, d * d * d)}$.\nOr $${puis(n, d, 3)} = ${kT(n * n * n, d * d * d)}$.\n**Conclusion :** $k = ${kT(n, d)}$.`,
_v: { k: '4G4.agrK', V1, V2 }
});
},
() => {
const [n, d] = this.randChoice([[1, 2], [1, 3], [2, 3]]);
const m = this.randInt(2, 9), V = d * d * d * m, p = n * n * n * m, v = V - p;
return Q({
title: 'Pour aller plus loin : volume d\'un tronc de pyramide',
statement: `**Pour aller plus loin** (section d'une pyramide par un plan parallèle à sa base, notion étudiée en 3e).\nUne pyramide a un volume de $${V}$ cm³. On la coupe par un plan parallèle à sa base : la petite pyramide enlevée au sommet est une réduction de la pyramide de départ, de rapport $k = ${kT(n, d)}$.\n**Quel est le volume du morceau restant, en cm³ ?**`,
answer: String(v),
hint1: 'Calcule d\'abord le volume de la petite pyramide, puis retranche-le du volume de départ.',
hint2: `Le volume de la petite pyramide est égal à $${V} \\times ${puis(n, d, 3)}$.`,
solution: `**Petite pyramide.** $${V} \\times ${puis(n, d, 3)} = ${V} \\times ${kT(n * n * n, d * d * d)} = ${p}$ cm³.\n**Morceau restant.** $${V} - ${p} = ${v}$ cm³.\n**Conclusion :** le morceau restant a un volume de $${v}$ cm³.`,
_v: { k: '4G4.tronc', V, n, d }
});
},
() => {
const [r, h, g] = this.randChoice(TRIPLES);
const a = 360 * r / g, n = r * r * h / 3;
return Q({
title: 'Défi : retrouver un cône à partir de son patron',
statement: `Le patron d'un cône de révolution est formé d'un disque et d'un secteur circulaire de rayon $${g}$ cm et d'angle $${a}^\\circ$.\n**Déterminer la valeur exacte du volume de ce cône sous la forme $n\\pi$ cm³ (saisir le nombre $n$).**`,
answer: String(n),
hint1: 'L\'angle du secteur donne le rayon de la base, car $\\dfrac{\\alpha}{360^\\circ} = \\dfrac{r}{g}$. Cherche ensuite la hauteur.',
hint2: 'Le rayon, la hauteur et la génératrice forment un triangle rectangle dont l\'hypoténuse est $g$ : $h^2 = g^2 - r^2$. Termine avec $\\mathcal{V} = \\frac{1}{3} \\pi r^2 h$.',
solution: `**Rayon.** $\\dfrac{r}{${g}} = \\dfrac{${a}}{360}$, donc $r = ${g} \\times \\dfrac{${a}}{360} = ${r}$ cm.\n**Hauteur.** $h^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $h = ${h}$ cm.\n**Volume.** $\\mathcal{V} = \\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3} = ${n}\\pi$ cm³.\n**Conclusion :** $n = ${n}$.`,
_v: { k: '4G4.patInverse', r, h }
});
},
() => {
const [L, l, h] = this.shuffle(this.randChoice([[2, 3, 6], [1, 2, 2], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 5, 14], [2, 10, 11], [8, 9, 12], [1, 12, 12]]));
const q = L * L + l * l, d = Math.sqrt(q + h * h);
return Q({
title: 'Défi : longueur de la grande diagonale',
statement: `${paveG(L, l, h)} On admet que les triangles $ABC$ et $ACG$ sont rectangles, respectivement en $B$ et en $C$.\n\n**Calculer la longueur $AG$.**`,
answer: String(d),
hint1: 'Procède en deux temps : calcule d\'abord $AC$ dans la face du bas, puis $AG$ dans le triangle rectangle en $C$.',
hint2: 'Avec Pythagore : $AC^2 = AB^2 + BC^2$, puis $AG^2 = AC^2 + CG^2$. Inutile de calculer $AC$ sous forme décimale : garde $AC^2$.',
solution: `Les coordonnées de $G$ donnent $AB = ${L}$, $BC = ${l}$ et $CG = ${h}$.\n$AC^2 = ${L}^2 + ${l}^2 = ${q}$.\n$AG^2 = AC^2 + CG^2 = ${q} + ${h}^2 = ${q + h * h}$, donc $AG = \\sqrt{${q + h * h}} = ${d}$.\n**Conclusion :** $AG = ${d}$.`,
_v: { k: '4G4.repDiag', L, l, h }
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
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4G4() {
const c = rnd(3, 9), h = 3 * rnd(2, 5), B = c * c;
const cas = rnd(1, 3);
if (cas !== 2) {
const k = cas === 1 ? rnd(3, 9, [4]) : 3 * rnd(1, 3), S = k * k, F = 4 * k * h / 3, Z = S * h / 9, base = `L'aire de la base est $B = ${k} \\times ${k} = ${S}$ cm².`;
return {
type: 'relations', sujet: 'volume d\'une pyramide', intro: `Une pyramide de hauteur $${h}$ cm a pour base un carré de côté $${k}$ cm. ${nom()} calcule son volume.`, fausse: cas, v: { B: S, V: S * h / 3 },
lignes: cas === 1 ? [{ t: `L'aire de la base est $B = 4 \\times ${k} = ${4 * k}$ cm².`, c: `B = ${4 * k}` }, { t: `Le volume est $V = ${fr(1, 3)} \\times B \\times h = ${fr(1, 3)} \\times ${4 * k} \\times ${h}$.`, c: `V = ${4 * k}*${h}/3` }, { t: `$V = ${F}$ cm³`, c: `V = ${F}` }]
: [{ t: base, c: `B = ${S}` }, { t: `Le volume est $V = ${fr(1, 3)} \\times B \\times h = ${fr(1, 3)} \\times ${S} \\times ${h}$.`, c: `V = ${S}*${h}/3` }, { t: `On divise chaque nombre par $3$ : $V = ${S / 3} \\times ${h / 3} = ${Z}$ cm³.`, c: `V = ${Z}` }],
pourquoi: cas === 1 ? `$4 \\times ${k}$ est le **périmètre** du carré. Son aire est $${k} \\times ${k} = ${S}$ cm².` : `On divise le produit par $3$ **une seule fois** : $${S} \\times ${h} = ${S * h}$, puis $${S * h} \\div 3 = ${S * h / 3}$.`,
correction: `$V = ${fr(1, 3)} \\times ${S} \\times ${h} = ${S * h / 3}$ cm³.`,
demande: 'Quel est le volume, en cm³ ?', reponse: S * h / 3, cible: 'V',
indice: 'Refais chaque ligne toi-même : l\'aire de la base, la formule, puis le calcul.', indice2: cas === 1 ? 'L\'aire d\'un carré s\'obtient en multipliant le côté par lui-même.' : 'Calcule d\'abord le produit des deux nombres entiers, puis divise le résultat par $3$.'
};
}
return {
type: 'relations', sujet: 'volume d\'une pyramide', intro: `Une pyramide de hauteur $${h}$ cm a pour base un carré de côté $${c}$ cm. ${nom()} calcule son volume.`, fausse: 2, v: { B, V: B * h / 3 },
lignes: [{ t: `L'aire de la base est $B = ${c} \\times ${c} = ${B}$ cm².`, c: `B = ${B}` }, { t: `Le volume est $V = B \\times h = ${B} \\times ${h}$.`, c: `V = ${B}*${h}` }, { t: `$V = ${B * h}$ cm³`, c: `V = ${B * h}` }],
pourquoi: '$B \\times h$ est le volume du **prisme** de même base et de même hauteur. La pyramide en occupe le tiers.',
correction: `$V = ${fr(1, 3)} \\times ${B} \\times ${h} = ${B * h / 3}$ cm³.`,
demande: 'Quel est le volume, en cm³ ?', reponse: B * h / 3, cible: 'V',
indice: 'Compare la pyramide avec la boîte qui la contient juste.', indice2: 'La formule du volume d\'une pyramide comporte un coefficient $\\frac{1}{3}$.'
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const ellipse = G.atelierFigures.ellipse;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const milieu = G.atelierFigures.milieu;
const triangle = G.atelierFigures.triangle;
const CACHE = { c: C.gris, w: 1.4, d: '5 4' };
const t = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
const rond = (x) => Math.round(x * 1e6) / 1e6;
const TIERS = 'As-tu pensé au tiers ? $\\mathcal{B} \\times h$ est le volume du solide à deux bases identiques. Un solide en pointe en occupe le tiers.';
const DIAM = 'Tu as pris le diamètre pour le rayon. Divise-le par $2$ avant de calculer l\'aire du disque.';
const FAUX_K = 'Tu as multiplié par $k$, comme pour une longueur. Un volume a trois dimensions : chacune est multipliée par $k$.';
const COINS = [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]];
const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [1, 2, 6, 5], [0, 3, 7, 4]];
const OU = ['du bas', 'du haut', 'de devant', 'du fond', 'de droite', 'de gauche'];
const paveNu = (P, plus) => polygone([P[0], P[1], P[5], P[4]], { w: 1.8 }) + ligne([P[1], P[2], P[6], P[5]], { w: 1.8 }) + ligne([P[4], P[7], P[6]], { w: 1.8 }) + [[0, 3], [3, 2], [3, 7]].map(([i, j]) => t(P[i], P[j], CACHE)).join('') + (plus || '');
const pyramideFig = (n) => {
const A = [0, 150], B = [150, 150], D = [62, 106], E = [212, 106], O = milieu(A, E), S = [O[0], 0];
return fig(`Pyramide à base rectangulaire, dessinée en perspective. Côtés de la base : ${n.L} et ${n.l}. Hauteur, en pointillés, du sommet au centre de la base : ${n.h}. Arête latérale : ${n.a}.`,
polygone([A, B, E, D], { fond: C.bleu, f: 0.16, w: 0 }) + t(A, D, CACHE) + t(D, E, CACHE) + t(S, D, CACHE) + t(S, O, { c: C.vert, d: '5 4' }) + droit(O, S, milieu(B, E), { c: C.vert }) + t(A, B) + t(B, E) + t(S, A) + t(S, B) + t(S, E, { c: C.orange, w: 2.6 })
+ T(75, 170, n.L) + T(190, 142, n.l, { a: 'start' }) + T(172, 46, n.a, { a: 'start', c: C.orange }) + T(14, 40, n.h, { a: 'end', c: C.vert }) + L(18, 36, O[0] - 3, 52, { c: C.vert, w: 1 }) + (n.noms ? T(A[0] - 10, A[1] + 8, 'A', { g: 700 }) + T(B[0] + 2, B[1] + 19, 'B', { g: 700 }) + T(E[0] + 11, E[1] + 5, 'C', { g: 700 }) + T(D[0] - 9, D[1] - 4, 'D', { g: 700, h: 1 }) + T(S[0], S[1] - 8, 'S', { g: 700 }) + point(O, C.vert) + T(O[0] - 11, O[1] + 14, 'O', { g: 700, c: C.vert, h: 1 }) : ''));
};
const coneFig = (n, r, h) => {
const k = 130 / Math.max(h, 2 * r), a = r * k, H = h * k, e = a * 0.28, y = H * 0.55, arc = (z) => Array.from({ length: 31 }, (_, i) => [a * Math.cos(Math.PI * i / 30), H + z * e * Math.sin(Math.PI * i / 30)]);
return fig(`Cône de révolution${n.r ? `, rayon de la base ${n.r}` : ''}, hauteur ${n.h}, génératrice ${n.g}.`,
polygone([[0, 0]].concat(arc(1)), { fond: C.bleu, f: 0.14, w: 0 }) + ligne(arc(1)) + ligne(arc(-1), CACHE) + L(0, 0, -a, H) + L(0, 0, a, H, { c: C.orange, w: 2.6 }) + L(0, 0, 0, H, { c: C.vert, d: '5 4' }) + L(0, H, a, H, { c: C.rouge }) + droit([0, H], [0, 0], [a, H], { c: C.vert })
+ L(-a - 14, y, -3, y, { c: C.vert, w: 1 }) + T(-a - 18, y + 5, n.h, { a: 'end', c: C.vert }) + T(a * 0.5 + 14, H * 0.45, n.g, { a: 'start', c: C.orange }) + (n.r ? L(a * 0.55, H + 2, a * 0.7, H + e + 10, { c: C.rouge, w: 1 }) + T(a * 0.7 + 4, H + e + 24, n.r, { c: C.rouge }) : ''));
};
const RECT = [[8, 6, 5, 12, 13], [16, 12, 10, 24, 26], [12, 9, 7.5, 10, 12.5], [24, 18, 15, 8, 17], [24, 18, 15, 20, 25], [32, 24, 20, 15, 25], [32, 24, 20, 21, 29], [24, 7, 12.5, 30, 32.5], [20, 15, 12.5, 30, 32.5], [12, 9, 7.5, 18, 19.5], [28, 21, 17.5, 42, 45.5], [30, 16, 17, 144, 145], [24, 10, 13, 84, 85], [40, 30, 25, 60, 65], [16, 12, 10, 10.5, 14.5], [48, 14, 25, 60, 65], [36, 27, 22.5, 30, 37.5], [36, 27, 22.5, 12, 25.5]].filter((x) => x[3] <= 60 && x[0] <= 40);
const RHG = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 5, 13], [7, 24, 25]];
const POLY = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4G4(q, o) {
const enonce = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/cm\}?\^3|cm\}?\^2/g, 'cm');
const N = o.nombres(enonce), [a, b, c] = N, d = (x, n = 4) => o.decimal(rond(x), n), F = o.fractions(enonce);
const titre = q.title.replace(/^Défi : /, ''), juste = Number(String(q.answer).replace(',', '.'));
const rapport = () => { const f = F[F.length - 1]; if (f) return f[0] / f[1]; const m = enonce.match(/k = (\d+)/); return m ? +m[1] : NaN; };
switch (titre) {
case 'Se repérer dans un pavé droit': case 'Coordonnées d\'un sommet d\'un pavé droit': {
const D = (enonce.match(/A[BDE] = (\d+)/g) || []).map((s) => +s.replace(/\D/g, '')), m = String(q.answer).match(/\d+/g).map(Number);
if (m.length < 3) return [{ a: D.filter((x) => x !== juste).map(String), m: 'Ce nombre ne correspond pas à l\'axe demandé, ou bien le point ne s\'en éloigne pas. L\'abscisse se lit le long de $(AB)$, l\'ordonnée le long de $(AD)$, l\'altitude le long de $(AE)$.' },
{ a: '0', m: 'Pour aller de $A$ à ce point, il faut se déplacer le long de l\'axe demandé. Suis les arêtes avec le doigt.' }];
const [x, y, z] = m;
return [{ a: [[x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]].map((l) => `(${l.join(';')})`), m: 'Les trois nombres sont bons, mais pas leur ordre : l\'abscisse le long de $(AB)$, l\'ordonnée le long de $(AD)$, puis l\'altitude le long de $(AE)$.' },
{ a: `(${D.join(';')})`, m: 'Ce sont les coordonnées de $G$, le sommet opposé à $A$. Pour ce point, on ne se déplace pas le long de tous les axes.' }];
}
case 'Milieu ou centre dans un pavé droit': {
const D = (enonce.match(/A[BDE] = (\d+)/g) || []).map((s) => +s.replace(/\D/g, ''));
const [x, y, z] = String(q.answer).replace(/[()]/g, '').split(';').map((s) => +s.replace(',', '.'));
return [{ a: `(${D.map((v) => d(v / 2)).join(';')})`, m: 'Tu as pris la moitié des trois dimensions : c\'est le centre du pavé. Regarde où est placé le point demandé.' },
{ a: [[x, z, y], [y, x, z], [z, y, x]].map((l) => `(${l.map((v) => d(v)).join(';')})`), m: 'Les trois nombres sont bons, mais pas leur ordre : abscisse, ordonnée, puis altitude.' },
{ a: `(${D.join(';')})`, m: 'Ce sont les coordonnées de $G$. Pour un milieu, on fait la moyenne des coordonnées des deux extrémités.' }];
}
case 'Volume d\'une pyramide connaissant l\'aire de sa base':
return [{ a: d(a * b), m: TIERS }, { a: d(a * b / 2), m: 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Pour le volume d\'une pyramide, on divise par $3$.' },
{ a: d(a * a * b / 3), m: `Tu as élevé $${a}$ au carré, mais c'est déjà l'aire de la base, en cm².` }];
case 'Décrire une pyramide': {
const ar = /arêtes/.test(enonce), n = ar ? juste / 2 : juste - 1;
return ar ? [{ a: String(n), m: 'Tu n\'as compté qu\'une partie des arêtes : il y a celles du tour de la base, et celles qui montent au sommet principal.' }, { a: String(n + 1), m: 'C\'est le nombre de faces, et aussi le nombre de sommets. On demande les arêtes, donc les segments.' }]
: [{ a: String(n), m: 'C\'est le nombre de côtés de la base. As-tu tout compté : la base et ce qui est au-dessus ?' }, { a: String(2 * n), m: 'C\'est le nombre d\'arêtes. Relis le mot en gras dans la question.' }, { a: String(n + 2), m: 'Tu as peut-être compté deux bases : c\'est le cas d\'un prisme. Une pyramide n\'en a qu\'une.' }];
}
case 'Longueur après un agrandissement': case 'Longueur après une réduction': {
const k = rapport();
return [{ a: d(a * k * k), m: 'Tu as multiplié deux fois par le rapport : c\'est la règle des aires. Une longueur est multipliée une seule fois.' },
{ a: d(a / k), m: 'Tu as divisé par le rapport. Dans un agrandissement comme dans une réduction, on multiplie par $k$.' }, { a: [d(a + k), d(a - k)], m: 'Agrandir ou réduire, c\'est multiplier par le rapport. On ne l\'ajoute pas et on ne l\'enlève pas.' }];
}
case 'Patron d\'un solide': case 'Patron d\'un cône de révolution': {
if (!q.options) return [];
const bon = q.options[q.correctIndex];
if (/cône/.test(enonce)) return /^Un disque/.test(bon) ? [{ a: /^Deux/, m: 'Un cône n\'a qu\'une seule base. De l\'autre côté, il finit en pointe.' }, { a: /rectangle|triangle/, m: 'La surface latérale d\'un cône tourne autour de la pointe. À plat, son bord est un arc de cercle, et non un segment.' }]
: /pi/.test(bon) ? [{ a: `$${2 * c}\\pi$ cm`, m: `C'est le tour d'un disque entier de rayon $${c}$ cm. La portion de disque n'en contient qu'une partie.` }, { a: `$${a}\\pi$ cm`, m: 'Le périmètre d\'un disque est $2 \\times \\pi \\times r$. As-tu compté le rayon une seule fois ?' }, { a: /./, m: 'La hauteur est à l\'intérieur du cône : elle n\'apparaît pas sur le patron.' }]
: [{ a: `$${a}$ cm`, m: 'C\'est le rayon de l\'autre morceau du patron : le disque de base.' }, { a: `$${b}$ cm`, m: 'La hauteur est à l\'intérieur du cône : elle n\'apparaît pas sur le patron.' }, { a: /./, m: 'C\'est le diamètre de la base. Le bord droit de la portion de disque, lui, monte jusqu\'au sommet du cône.' }];
if (/cylindre/.test(enonce)) return [{ a: /portion/, m: 'Une portion de disque donne une surface qui finit en pointe : c\'est le patron d\'un cône.' }, { a: /^Un /, m: 'Compte les bases : un cylindre a un disque en bas et un autre en haut.' }, { a: /triangle/, m: 'Déroule l\'étiquette d\'une boîte de conserve : ses quatre coins sont des angles droits.' }];
const pyr = /pyramide/.test(enonce);
return [{ a: pyr ? /^Deux/ : /^Un /, m: pyr ? 'Une pyramide n\'a qu\'une seule base : de l\'autre côté, elle finit en pointe.' : 'Un prisme droit a deux bases superposables, une en bas et une en haut.' },
{ a: pyr ? /rectangles/ : /triangles$/, m: pyr ? 'Les faces latérales d\'une pyramide se rejoignent en un seul point : elles ne peuvent pas être des rectangles.' : 'Les faces latérales d\'un prisme droit relient deux bases identiques : ce ne sont pas des triangles.' },
{ a: /./, m: 'La forme des faces est bonne, mais pas leur nombre. Il y a une face latérale par côté de la base.' }];
}
case 'Volume d\'un prisme droit à base triangulaire':
return [{ a: d(a * b * c), m: 'As-tu divisé par $2$ ? La base est un triangle : son aire est la moitié de celle du rectangle.' }, { a: d(a * b * c / 6), m: 'Tu as divisé par $3$ en trop : ce solide est un prisme, avec deux bases identiques. Il ne finit pas en pointe.' }, { a: d(a * b * c / 3), m: 'Diviser par $3$, c\'est pour les solides en pointe. Ici, on divise par $2$, pour l\'aire du triangle de base.' }];
case 'Représenter un solide en perspective':
return [{ a: /^Un (carré|cercle)$/, m: 'C\'est la vraie forme quand on regarde d\'en haut, ou bien celle d\'un autre solide. Sur le dessin, la base est vue de biais, comme écrasée.' }, { a: /^Un triangle$/, m: 'C\'est la forme d\'une face latérale, ou de la silhouette. On demande la base, posée sur la table.' },
{ a: /trait plein|traits? plus/, m: 'Avec ce trait, on ne distinguerait plus ce qui est devant de ce qui est derrière.' }, { a: /ne les dessine pas/, m: 'Le dessin doit permettre d\'imaginer tout le solide : on montre aussi les arêtes de derrière, d\'une autre façon.' },
{ a: /milieu d'un côté|sommet de la base|extérieur/, m: 'La hauteur arrive au centre de la base. Comment retrouver le centre d\'un carré, même déformé par le dessin ?' }, { a: /^Par deux/, m: 'Pense aux fuyantes d\'un pavé droit : comment sont-elles placées les unes par rapport aux autres ?' }];
case 'Volume d\'un pavé droit':
return [{ a: d(a * b * c / 3), m: 'Diviser par $3$, c\'est pour les solides en pointe. Un pavé droit a deux bases identiques.' }, { a: d(a + b + c), m: 'Tu as additionné les trois dimensions. Pour compter les petits cubes, on les multiplie.' }];
case 'Volume d\'un cube':
return [{ a: d(3 * a), m: `$${a}^3$ ne veut pas dire $${a} \\times 3$ : on multiplie $${a}$ par lui-même, avec trois facteurs.` }, { a: d(a * a), m: 'C\'est l\'aire d\'une face, en cm². Il reste à multiplier par la hauteur du cube.' }, { a: d(a * a * a / 3), m: 'Diviser par $3$, c\'est pour les solides en pointe, pas pour un cube.' }];
case 'Agrandissement ou réduction ?':
return [{ a: /Ni/, m: 'Toutes les longueurs sont multipliées par un même nombre : c\'est forcément l\'un des deux, sauf si ce nombre est $1$.' }, { a: /./, m: 'Compare le rapport à $1$. Une longueur de $10$ cm devient-elle plus grande ou plus petite ?' }];
case 'Longueur sur un dessin en perspective': {
const [, l, , k] = N;
return [{ a: d(l), m: 'Cette longueur est celle de l\'objet réel. Sur le dessin, une fuyante est réduite : on la multiplie par le coefficient.' }, { a: [a * k, c * k, l * k].filter((x) => Math.abs(x - juste) > 1e-6).map((x) => d(x)), m: 'Regarde le mot en gras. Seule la largeur est sur une fuyante : les autres longueurs gardent leur vraie grandeur.' }, { a: d(l / k), m: 'Tu as divisé par le coefficient. Une longueur réduite s\'obtient en multipliant.' }];
}
case 'Trouver le rapport':
return [{ a: o.fraction(a, b), m: 'Ton quotient est à l\'envers. On divise la longueur obtenue par la longueur de départ, puis on contrôle : plus grand que $1$ si la figure grandit.' }, { a: d(Math.abs(b - a)), m: 'Tu as calculé une différence. Le rapport est le nombre par lequel on multiplie les longueurs.' }];
case 'Effet sur une aire': {
const k = rapport();
return [{ a: d(a * k), m: 'Tu as multiplié par $k$, comme pour une longueur. Une aire a deux dimensions, et chacune est multipliée par $k$.' }, { a: d(a * k * k * k), m: 'Tu as multiplié par $k^3$ : c\'est la règle des volumes. Une aire n\'a que deux dimensions.' }, { a: d(a * 2 * k), m: `$k^2$ veut dire $k \\times k$, et non $k \\times 2$.` }];
}
case 'Rapport d\'agrandissement et aire de la base': {
const k = c / b;
return [{ a: d(a * k), m: 'Tu as multiplié l\'aire par le rapport des longueurs. Une aire a deux dimensions, et chacune est multipliée.' }, { a: d(a * k * k * k), m: 'Tu as utilisé la règle des volumes. Une aire n\'a que deux dimensions.' }];
}
case 'Effet sur un volume': case 'Volume après un agrandissement': {
const k = rapport();
return [{ a: d(a * k), m: FAUX_K }, { a: d(a * k * k), m: 'Tu as multiplié par $k^2$ : c\'est la règle des aires. Un volume a trois dimensions.' }, { a: d(a * k * 3), m: '$k^3$ veut dire $k \\times k \\times k$, et non $k \\times 3$.' }];
}
case 'Volume d\'une pyramide à base rectangulaire':
return [{ a: d(a * b * c), m: TIERS }, { a: d(a * b * c / 2), m: 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Pour le volume d\'une pyramide, on divise par $3$.' }, { a: d(2 * (a + b) * c / 3), m: 'Tu as utilisé le périmètre de la base. La formule demande son aire.' }];
case 'Volume d\'une pyramide à base carrée':
return [{ a: d(a * a * b), m: TIERS }, { a: d(a * b / 3), m: 'Pour l\'aire du carré, on multiplie le côté par lui-même. As-tu utilisé le côté une seule fois ?' }, { a: [d(2 * a * b / 3), d(4 * a * b / 3)], m: 'L\'aire d\'un carré est $c \\times c$, et non $2 \\times c$ ni $4 \\times c$.' }, { a: d(a * a * b / 2), m: 'Tu as divisé par $2$, comme pour un triangle. Pour une pyramide, on divise par $3$.' }];
case 'Volume d\'un cône connaissant le diamètre':
return [{ a: d(a * a * b / 3), m: DIAM }, { a: d(a * a * b / 4), m: TIERS }, { a: d(a * b / 6), m: 'Le rayon est au carré dans l\'aire du disque : $\\pi \\times r \\times r$. Tu ne l\'as compté qu\'une fois.' }, { a: d(a * a * b), m: 'Tu as pris le diamètre pour le rayon, et le tiers manque. Reprends la formule pas à pas.' }];
case 'Volume d\'un cône de révolution':
return [{ a: d(a * a * b), m: TIERS }, { a: d(a * b / 3), m: 'Le rayon est au carré dans l\'aire du disque : $\\pi \\times r \\times r$. Tu ne l\'as compté qu\'une fois.' }, { a: d(2 * a * b / 3), m: '$r^2$ veut dire $r \\times r$, et non $2 \\times r$.' }, { a: d(a * b * b / 3), m: 'Tu as échangé le rayon et la hauteur : c\'est le rayon qui est au carré.' }];
case 'Volume d\'un cône : valeur arrondie': {
const v = (x) => String(Math.round(x));
return [{ a: v(Math.PI * a * a * b), m: TIERS }, { a: v(a * a * b / 3), m: 'As-tu multiplié par $\\pi$ ? L\'aire du disque de base est $\\pi \\times r^2$.' }, { a: v(Math.PI * a * b / 3), m: 'Le rayon est au carré dans l\'aire du disque. Tu ne l\'as compté qu\'une fois.' }, { a: [Math.floor(Math.PI * a * a * b / 3), Math.ceil(Math.PI * a * a * b / 3)].filter((x) => x !== juste).map(String), m: 'Le calcul semble juste, mais pas l\'arrondi : regarde le chiffre des dixièmes affiché par la calculatrice.' }];
}
case 'Trouver l\'erreur : volume d\'une pyramide':
return [{ a: ['1', '2', '3'], m: 'Cette ligne n\'est pas la première ligne fausse. Refais chaque calcul dans l\'ordre, en partant de l\'énoncé, et arrête-toi à la première différence.' }];
case 'Corriger l\'erreur : volume d\'une pyramide': {
const h = a, s = b;
return [{ a: d(s * s * h), m: TIERS }, { a: d(4 * s * h / 3), m: `L'aire d'un carré de côté $${s}$ n'est pas son périmètre : on calcule $${s} \\times ${s}$.` }, { a: d(s * s * h / 9), m: 'Tu as divisé par $3$ deux fois. Calcule d\'abord $\\mathcal{B} \\times h$, puis divise une seule fois.' }, { a: d(s * s * h / 2), m: 'Pour une pyramide, on divise par $3$. Le facteur $\\dfrac{1}{2}$ sert pour l\'aire d\'un triangle.' }];
}
case 'Angle du secteur d\'un cône': case 'Angle du secteur dans le patron d\'un cône':
return [{ a: d(180 * a / b), m: 'As-tu compté un demi-tour au lieu d\'un tour complet ? Un disque entier correspond à $360^\\circ$.' }, { a: d(360 * b / a, 2), m: 'La fraction est à l\'envers : on divise le rayon de la base par la génératrice, qui est plus grande.' }, { a: d(360 - 360 * a / b), m: 'C\'est l\'angle du morceau qui manque pour faire un disque entier. On demande celui du secteur.' }];
case 'Angle du secteur à partir du rayon et de la hauteur': {
const g = Math.hypot(a, b);
return [{ a: d(360 * a / b, 2), m: 'Tu as divisé par la hauteur. Le rayon du secteur est la génératrice : calcule-la d\'abord avec le théorème de Pythagore.' }, { a: d(360 * b / g), m: 'Tu as utilisé la hauteur à la place du rayon de la base au numérateur.' }, { a: d(360 * a / (a + b), 2), m: 'La génératrice n\'est pas $r + h$ : c\'est l\'hypoténuse d\'un triangle rectangle.' }];
}
case 'Hauteur d\'un cylindre connaissant son volume':
return [{ a: d(b / a), m: 'As-tu divisé par le rayon ? Pour un cylindre, on divise le volume, sans le modifier, par l\'aire de la base, $\\pi R^2$.' }, { a: d(3 * b / (a * a)), m: 'Tu as multiplié par $3$ en trop : c\'est la règle du cône. Un cylindre a deux bases identiques.' }, { a: d(b / (2 * a)), m: '$R^2$ veut dire $R \\times R$, et non $2 \\times R$.' }];
case 'Volume d\'un cylindre de révolution':
return [{ a: d(a * a * b / 3), m: 'Diviser par $3$, c\'est pour un cône. Un cylindre a deux bases identiques.' }, { a: d(2 * a * b), m: '$R^2$ veut dire $R \\times R$, et non $2 \\times R$.' }, { a: d(a * b), m: 'Le rayon est au carré dans l\'aire du disque. Tu ne l\'as compté qu\'une fois.' }];
case 'Aire de la base d\'un cylindre':
return [{ a: d(2 * a), m: 'C\'est le périmètre du disque, $2 \\pi R$. L\'aire est $\\pi \\times R \\times R$.' }, { a: d(4 * a * a), m: 'Tu as utilisé le diamètre à la place du rayon.' }];
case 'Pyramide dans un pavé repéré':
return [{ a: d(a * b * c), m: 'C\'est le volume du pavé entier. La pyramide a la même base et la même hauteur, mais elle finit en pointe.' }, { a: d(a * b * c / 2), m: 'Pour une pyramide, on divise par $3$, et non par $2$.' }, { a: d(a * b), m: 'C\'est l\'aire de la base. Il reste à utiliser la hauteur, puis à diviser par $3$.' }];
case 'Hauteur d\'une pyramide connaissant son volume':
return [{ a: d(b / (a * a)), m: 'Il manque une étape : $\\mathcal{B} \\times h$ est égal à trois fois le volume. Multiplie d\'abord le volume par $3$.' }, { a: d(3 * b / a), m: 'Tu as divisé par le côté. On divise par l\'aire de la base.' }, { a: d(b / (3 * a * a), 3), m: 'Tu as divisé par $3$ une fois de trop. Pour revenir en arrière, on fait l\'opération inverse : multiplier.' }];
case 'Aire du patron d\'une pyramide': {
const h = Math.sqrt(b * b - a * a / 4), f = a * h / 2, tout = /totale du patron/.test(enonce), B = tout ? a * a : 0;
return [{ a: tout ? d(4 * f) : d(4 * f + a * a), m: tout ? 'C\'est l\'aire des quatre triangles. Le patron contient une face de plus.' : 'Tu as compté toute la surface du patron. On demande seulement les quatre faces latérales.' }, { a: d(f), m: 'C\'est l\'aire d\'un seul triangle. Compte les faces demandées.' }, { a: d(2 * a * b + B), m: `$${b}$ cm est la longueur d'un côté du triangle, pas sa hauteur. Calcule la hauteur avec le théorème de Pythagore.` }, { a: d(4 * a * h + B), m: 'As-tu divisé par $2$ dans l\'aire de chaque triangle ?' }];
}
case 'longueur de la grande diagonale':
return [{ a: d(a + b + c), m: 'Tu as additionné les trois longueurs : c\'est le chemin le long des arêtes. La diagonale est plus courte.' }, { a: d(a * a + b * b + c * c), m: 'C\'est $AG^2$. Il reste à chercher le nombre positif dont le carré est ce résultat.' }, { a: d(Math.sqrt(a * a + b * b), 2), m: 'C\'est la longueur $AC$, dans la face du bas. Il reste à monter jusqu\'à $G$.' }];
case 'Pour aller plus loin : volume d\'un tronc de pyramide': {
const V = N.find((x) => x > 3), k = rapport();
return [{ a: d(V * k * k * k), m: 'C\'est le volume de la petite pyramide enlevée. On demande le morceau qui reste.' }, { a: d(V - V * k), m: 'Tu as multiplié le volume par $k$. Les trois dimensions sont réduites : c\'est $k^3$ qu\'il faut.' }, { a: d(V - V * k * k), m: 'Tu as utilisé $k^2$, la règle des aires. Pour un volume, c\'est $k^3$.' }];
}
case 'contenance d\'un verre conique': {
const v = (x) => String(Math.round(x));
return [{ a: v(Math.PI * a * a * b / 10), m: TIERS }, { a: v(Math.PI * a * a * b / 3), m: 'C\'est le volume en cm³. Il reste à le convertir : $1$ cL correspond à $10$ cm³.' }, { a: v(a * a * b / 30), m: 'As-tu multiplié par $\\pi$ ? L\'aire du disque est $\\pi \\times r^2$.' }];
}
case 'retrouver le rapport à partir des volumes':
return [{ a: o.fraction(b, a), m: 'C\'est le rapport des volumes, donc $k^3$. Cherche le nombre dont le cube donne ce résultat.' }, { a: o.fraction(b, 3 * a), m: 'Tu as divisé par $3$ le rapport des volumes. $k^3$ veut dire $k \\times k \\times k$, et non $3 \\times k$ : cherche un nombre dont le cube convient.' }, { a: d(b - a), m: 'Tu as calculé une différence. Compare les volumes avec un quotient.' }];
case 'retrouver un cône à partir de son patron': case 'Retrouver un cône à partir de son patron': {
const r = a * b / 360, h = Math.sqrt(a * a - r * r);
return [{ a: d(r * r * h), m: TIERS }, { a: d(r * r * a / 3), m: 'Tu as pris la génératrice pour la hauteur. Le rayon, la hauteur et la génératrice forment un triangle rectangle.' }, { a: d(a * a * h / 3), m: 'Tu as pris le rayon du secteur pour celui de la base : c\'est la génératrice.' }];
}
case 'Contenance d\'un prisme droit et conversion en Litres':
return [{ a: d(a * b * c / 1000), m: 'As-tu divisé par $2$ ? La base est un triangle rectangle : son aire est la moitié de celle du rectangle.' }, { a: d(a * b * c / 2), m: 'C\'est le volume en cm³. Un litre correspond à $1\\,000$ cm³.' }, { a: d(a * b * c / 6000), m: 'Tu as divisé par $3$ en trop : ce bac est un prisme, il ne finit pas en pointe.' }, { a: d(a * b * c / 3000), m: 'Ce bac est un prisme : on divise par $2$ pour l\'aire du triangle, et non par $3$.' }];
case 'cône connaissant sa génératrice': {
const h = Math.sqrt(b * b - a * a);
return [{ a: d(a * a * h), m: TIERS }, { a: d(a * a * b / 3), m: 'Tu as pris la génératrice pour la hauteur. Elle est penchée : la hauteur, perpendiculaire à la base, est plus courte.' }, { a: d(h * h * a / 3), m: 'Tu as échangé le rayon et la hauteur : c\'est le rayon qui est au carré.' }];
}
case 'pyramide dans un cube':
return [{ a: d(a * a * a), m: 'C\'est le volume du cube entier. La pyramide a la même base et la même hauteur, mais elle finit en pointe.' }, { a: d(a * a * a / 2), m: 'La pyramide n\'occupe pas la moitié du cube : pour un solide en pointe, on divise par $3$.' }, { a: d(a * a * a / 6), m: 'Le sommet est sur la face opposée : la hauteur est l\'arête entière, et non sa moitié.' }];
case 'Base d\'une pyramide en perspective cavalière':
return [{ a: /carré/, m: 'C\'est sa forme réelle, vue d\'en haut. Sur le dessin, deux côtés sont des fuyantes, inclinées et réduites.' }, { a: /ercle/, m: 'C\'est ainsi qu\'on dessine la base d\'un cône. Ici, la base a quatre côtés.' }, { a: /riangle/, m: 'C\'est la forme des faces latérales. On demande la base, posée sur la table.' }];
default: return [];
}
},
familles_4G4() {
return {
1: [
() => {
const N = pick([['E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'], ['M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U']]), f = rnd(0, 5), F = FACES[f], s = pick(FACES[f % 2 ? f - 1 : f + 1]);
const [W, H, dx, dy] = pick([[130, 84, 56, 40], [104, 104, 50, 36], [150, 66, 60, 42]]), P = COINS.map(([x, y, z]) => [x * W + z * dx, (1 - y) * H - z * dy]);
const voisin = (i, j) => COINS[i].reduce((n, v, k) => n + (v !== COINS[j][k] ? 1 : 0), 0) === 1, pied = F.find((i) => voisin(i, s)), seg = (i, j) => `$[${N[i]}${N[j]}]$`, u = rnd(0, 3);
const PLACE = [[-10, 12], [4, 18], [13, 6], [-9, -5], [-11, 2], [-9, 16], [10, -5], [-5, -8]];
const dessin = paveNu(P) + F.map((i, k) => polygone([P[s], P[i], P[F[(k + 1) % 4]]], { fond: C.bleu, f: 0.08, c: C.bleu, w: 1.8 })).join('') + polygone(F.map((i) => P[i]), { fond: C.bleu, f: 0.3, c: C.bleu, w: 1.8 }) + point(P[s], C.bleu) + P.map((p, i) => T(p[0] + PLACE[i][0], p[1] + PLACE[i][1], N[i], { g: 700, h: 1 })).join('');
return qcm({
title: 'La hauteur parmi les arêtes', skill: 'Reconnaître la hauteur d\'une pyramide',
statement: `$${N.join('')}$ est un pavé droit. On a dessiné la pyramide de sommet $${N[s]}$ et de base $${F.map((i) => N[i]).join('')}$ (la face ${OU[f]}).${fig(`Pavé droit ${N.join('')} en perspective : ${N.slice(0, 4).join('')} est la face du bas, et ${N.slice(4).join(', ')} sont au-dessus de ${N.slice(0, 4).join(', ')}. La pyramide de sommet ${N[s]} et de base ${F.map((i) => N[i]).join('')} est coloriée, sa base plus fort.`, dessin)}Quel segment est la **hauteur** de cette pyramide ?`,
bon: seg(s, pied),
faux: melange(F.filter((i) => i !== pied).map((i) => [seg(s, i), 'Ce segment part bien du sommet, mais il est penché par rapport à la base : c\'est la diagonale d\'une face ou du pavé.']).concat([[seg(F[u], F[(u + 1) % 4]), 'Ce segment est un côté de la base. La hauteur part du sommet principal.']])),
hint1: 'La hauteur part du sommet principal, et elle est perpendiculaire à la base.', hint2: `Dans un pavé droit, chaque arête est perpendiculaire à deux faces. Quelle arête part de $${N[s]}$ et arrive sur la base ?`,
solution: `La hauteur part de $${N[s]}$ et elle est perpendiculaire à la face ${OU[f]}. Dans un pavé droit, l'arête ${seg(s, pied)} convient.\n\nLa hauteur est ${seg(s, pied)}. Ici, elle est aussi une arête latérale de la pyramide. Les autres arêtes latérales sont penchées : elles sont plus longues.`
});
},
() => {
const co = pick([true, false]), v = rnd(7, 60), k = rnd(0, 3), n = rnd(2, 12, [3]), petit = co ? 'cône' : 'pyramide', grand = co ? 'cylindre' : 'pavé droit', le = co ? 'le cône' : 'la pyramide', du = co ? 'du cône' : 'de la pyramide';
const P = COINS.map(([x, y, z]) => [x * 96 + z * 42, (1 - y) * 100 - z * 30]), S = milieu(P[4], P[6]), base = { fond: C.bleu, f: 0.22, c: C.bleu, w: 1.8 };
const dessin = co ? rect(-50, 0, 100, 112, { w: 0 }) + polygone([[-50, 112], [0, 0], [50, 112]], { fond: C.bleu, f: 0.22, w: 0 }) + ellipse(0, 0, 50, 14) + ellipse(0, 112, 50, 14, { fond: C.bleu, f: 0.22 }) + L(-50, 0, -50, 112) + L(50, 0, 50, 112) + L(0, 0, -50, 112, { c: C.bleu }) + L(0, 0, 50, 112, { c: C.bleu })
: paveNu(P) + polygone([P[0], P[1], P[2], P[3]], base) + [0, 1, 2, 3].map((i) => t(S, P[i], { c: C.bleu, w: 1.8 })).join('') + point(S, C.bleu);
const Q = [
{ e: `Le ${grand} a un volume de $${3 * v}$ cm³. Quel est le volume ${du}, en cm³ ?`, r: v, h: `${le[0].toUpperCase()}${le.slice(1)} occupe le tiers du ${grand}.`, s: `$${3 * v} \\div 3 = ${v}$. Le volume ${du} est $${v}$ cm³.`,
f: [{ a: String(9 * v), m: `Tu as multiplié par $3$. Regarde la figure : ${le} est à l'intérieur du ${grand}.` }, { a: rep(3 * v / 2), m: 'Tu as pris la moitié. Un solide en pointe occupe une part plus petite que la moitié.' }, { a: String(2 * v), m: `C'est ce qui reste autour ${du}. On demande le volume ${du}, à l'intérieur.` }] },
{ e: `Le volume ${du} est $${v}$ cm³. Quel est le volume du ${grand}, en cm³ ?`, r: 3 * v, h: `Le ${grand} est trois fois plus grand que ${le}.`, s: `$3 \\times ${v} = ${3 * v}$. Le ${grand} a un volume de $${3 * v}$ cm³.`,
f: [{ a: rep(v, 3), m: `Tu as divisé par $3$. Regarde la figure : le ${grand} contient ${le}.` }, { a: String(2 * v), m: `Avec deux solides en pointe comme celui-ci, on ne remplit pas encore le ${grand}.` }, { a: String(4 * v), m: 'Tu as multiplié par $4$. Rappelle-toi la formule : par combien divise-t-on $\\mathcal{B} \\times h$ ?' }] },
{ e: `Le ${grand} a un volume de $${3 * v}$ cm³. Quel volume reste-t-il **autour** ${du}, dans le ${grand}, en cm³ ?`, r: 2 * v, h: `Calcule d'abord le volume ${du}.`, s: `Le volume ${du} est $${3 * v} \\div 3 = ${v}$ cm³.\n\n$${3 * v} - ${v} = ${2 * v}$. Il reste $${2 * v}$ cm³.`,
f: [{ a: String(v), m: `C'est le volume ${du}. On demande ce qui reste autour.` }, { a: rep(3 * v / 2), m: 'Tu as pris la moitié. Quelle part un solide en pointe occupe-t-il ?' }] },
{ e: `On remplit d'eau un récipient qui a la forme ${du}, et on le vide dans le ${grand}. Combien de fois faut-il le faire pour remplir $${n}$ ${co ? 'cylindres' : 'pavés droits'} comme celui-ci ?`, r: 3 * n, h: `Combien de fois pour remplir un seul ${grand} ?`, s: `${le[0].toUpperCase()}${le.slice(1)} occupe le tiers du ${grand} : il faut le vider $3$ fois pour en remplir un.\n\nPour $${n}$, il faut $3 \\times ${n} = ${3 * n}$ fois.`,
f: [{ a: String(n), m: 'À ce compte, un seul versement suffirait pour chaque récipient. Compare les deux solides sur la figure.' }, { a: String(2 * n), m: 'Deux versements par récipient ne suffisent pas. Rappelle-toi la formule du volume.' }, { a: '3', m: 'C\'est le nombre de versements pour un seul récipient.' }] }
][k];
return exo({
title: 'Le solide et sa boîte', skill: 'Utiliser le tiers sans formule',
statement: `Dans ce ${grand}, on a placé ${co ? 'un cône' : 'une pyramide'} de même base et de même hauteur.${fig(co ? 'Un cylindre. À l\'intérieur, un cône colorié a la même base et la même hauteur.' : 'Un pavé droit. À l\'intérieur, une pyramide coloriée a la même base, et son sommet est au centre de la face du haut.', dessin)}${Q.e}`, answer: String(Q.r),
hint1: `Quelle part du ${grand} ${le} occupe-t-${co ? 'il' : 'elle'} ?`, hint2: Q.h, solution: `${le[0].toUpperCase()}${le.slice(1)} et le ${grand} ont la même base et la même hauteur : le volume ${du} est le tiers de celui du ${grand}.\n\n${Q.s}`, fautes: Q.f
});
},
() => {
const n = pick([3, 4, 5, 6, 7, 8, 9, 10, 12]), k = rnd(0, 3), v = [2 * n, n + 1, n + 1, 2 * n + 2][k], quoi = ['arêtes', 'sommets', 'faces', 'faces et sommets'][k], m = prenom();
const e = [`Une pyramide a $${v}$ arêtes.`, `Une pyramide a $${v}$ sommets, en comptant le sommet principal.`, `Une pyramide a $${v}$ faces, en comptant la base.`, `${m.nom} compte les faces d'une pyramide, puis ses sommets. ${m.il === 'elle' ? 'Elle' : 'Il'} trouve $${v}$ éléments en tout.`][k];
const s = [`Il y a autant d'arêtes autour de la base que d'arêtes latérales. La base a donc $${v} \\div 2 = ${n}$ côtés.`, `On enlève le sommet principal : il reste $${v} - 1 = ${n}$ sommets autour de la base.`, `On enlève la base : il reste $${v} - 1 = ${n}$ triangles, un par côté de la base.`, `Une pyramide a autant de faces que de sommets : $${v} \\div 2 = ${n + 1}$ de chaque.\n\nOn enlève la base : il reste $${n + 1} - 1 = ${n}$ triangles, un par côté de la base.`][k];
return exo({
title: 'Retrouver la base d\'une pyramide', skill: 'Compter les faces, les arêtes et les sommets',
statement: `${e}\n\nCombien de **côtés** sa base a-t-elle ?`, answer: String(n),
hint1: 'Essaie d\'abord avec une pyramide à base carrée : combien de faces, de sommets, d\'arêtes ?', hint2: ['Il y a deux sortes d\'arêtes : autour de la base, et vers le sommet principal. Elles sont aussi nombreuses.', 'Un seul sommet n\'est pas sur la base.', 'Une seule face n\'est pas un triangle qui monte au sommet principal.', 'Une pyramide a autant de faces que de sommets.'][k],
solution: `${s}\n\nLa base est un ${POLY[n]} : elle a $${n}$ côtés.`,
fautes: k === 0 ? [{ a: String(v - 1), m: 'Enlever un seul élément, c\'est la règle pour les faces ou les sommets. Pour les arêtes, il y en a autant en haut qu\'autour de la base.' }, { a: rep(v, 3), m: 'Tu as divisé par $3$. Combien d\'arêtes y a-t-il pour chaque côté de la base ?' }, { a: String(v), m: `C'est le nombre total d'arêtes. Certaines montent vers le sommet principal.` }]
: k === 3 ? [{ a: String(n + 1), m: 'C\'est le nombre de faces, et aussi le nombre de sommets. Une de ces faces est la base.' }, { a: String(v - 1), m: 'Les faces et les sommets sont comptés ensemble. Combien y a-t-il de faces seules ?' }]
: [{ a: String(v), m: `C'est le nombre de ${quoi}. ${k === 1 ? 'L\'un d\'eux n\'est pas sur la base.' : 'L\'une d\'elles est la base elle-même.'}` }, { a: String(v - 2), m: 'Tu as enlevé deux éléments, comme pour un prisme. Une pyramide a une seule base et une seule pointe.' }].concat(v > 4 ? [{ a: rep(v, 2), m: 'Diviser par $2$, c\'est la règle pour les arêtes.' }] : [])
});
}
],
2: [
() => {
const k = rnd(0, 2), OBL = 'Tu as pris une longueur penchée. La hauteur est perpendiculaire à la base : sur la figure, elle porte l\'angle droit ou part du centre de la base.';
const SANS = 'Ce calcul donne le volume du solide à deux bases identiques. Celui-ci finit en pointe.', DEMI = 'Le facteur $\\dfrac{1}{2}$ sert pour l\'aire d\'un triangle. Pour le volume d\'un solide en pointe, c\'est un tiers.';
let e, bon, faux, expl, h2;
if (k === 0) {
const [A, B, , h, a] = pick(RECT);
e = `Voici une pyramide à base rectangulaire.${pyramideFig({ L: `${A} cm`, l: `${B} cm`, h: `${txt(h)} cm`, a: `${txt(a)} cm` })}`;
bon = `$\\dfrac{${A} \\times ${B} \\times ${nb(h)}}{3}$`; h2 = `La base est un rectangle : son aire est $${A} \\times ${B}$.`;
faux = [[`$\\dfrac{${A} \\times ${B} \\times ${nb(a)}}{3}$`, OBL], [`$${A} \\times ${B} \\times ${nb(h)}$`, SANS], [`$\\dfrac{${A} \\times ${B} \\times ${nb(h)}}{2}$`, DEMI], [`$\\dfrac{2 \\times (${A} + ${B}) \\times ${nb(h)}}{3}$`, 'Ce calcul utilise le périmètre du rectangle. La formule demande l\'aire de la base.']];
expl = `La base est un rectangle d'aire $${A} \\times ${B}$ cm². La hauteur, perpendiculaire à la base, mesure $${nb(h)}$ cm. L'arête latérale de $${nb(a)}$ cm ne sert pas.`;
} else {
const [r, h, g] = pick(RHG), D = k === 2;
e = `Voici un cône de révolution${D ? `. Sa base a pour **diamètre** $${2 * r}$ cm` : ''}.${coneFig({ h: `${h} cm`, g: `${g} cm`, r: D ? '' : `${r} cm` }, r, h)}`;
bon = `$\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3}$`; h2 = `La base est un disque de rayon $${r}$ cm : son aire est $\\pi \\times ${r}^2$.`;
faux = [[`$\\dfrac{\\pi \\times ${r}^2 \\times ${g}}{3}$`, OBL], [`$\\pi \\times ${r}^2 \\times ${h}$`, SANS], [`$\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{2}$`, DEMI], D ? [`$\\dfrac{\\pi \\times ${2 * r}^2 \\times ${h}}{3}$`, DIAM] : [`$\\dfrac{2 \\times \\pi \\times ${r} \\times ${h}}{3}$`, 'Ce calcul utilise le périmètre du disque. La formule demande l\'aire de la base.']];
if (D) faux = [faux[3]].concat(melange(faux.slice(0, 3)));
expl = `La base est un disque de rayon $${r}$ cm${D ? `, la moitié du diamètre` : ''}. Son aire est $\\pi \\times ${r}^2$ cm². La hauteur mesure $${h}$ cm. La génératrice de $${g}$ cm ne sert pas.`;
}
return qcm({
title: 'Quel calcul donne le volume ?', skill: 'Choisir les données utiles et la formule',
statement: `${e}Quel calcul donne son volume, en cm³ ?`, bon, faux: k === 2 ? faux : melange(faux),
hint1: 'Le solide finit-il en pointe ? Quelle longueur est perpendiculaire à la base ?', hint2: h2, solution: `${expl}\n\nUn solide en pointe occupe le tiers de $\\mathcal{B} \\times h$. Le bon calcul est ${bon}.`
});
},
() => {
const [h, r] = cherche(() => [rnd(2, 12), rnd(2, 10)], ([x, y]) => x !== y && x !== 3 && y !== 3 * x && x !== 3 * y && x * y * y % 3 === 0 && x * y * y <= 1200 && Math.max(x, y) / Math.min(x, y) <= 3.5), couche = pick([true, false]), n = h * r * r / 3;
const pts = couche ? { K: [0, 0], L: [h, 0], M: [0, r] } : { K: [0, 0], L: [0, h], M: [r, 0] };
return exo({
title: 'Faire tourner un triangle rectangle', skill: 'Trouver le rayon et la hauteur d\'un cône engendré',
statement: `Le triangle $KLM$ est rectangle en $K$. On le fait tourner autour du côté $[KL]$ : on obtient un cône de révolution.${triangle(pts, { cotes: { KL: `${h} cm`, KM: `${r} cm` }, droit: 'K', l: couche ? 210 : 150, h: 150, plus: (P) => t(P.K, P.L, { c: C.orange, w: 5 }), dit: `Triangle KLM rectangle en K, avec KL = ${h} cm et KM = ${r} cm. Le côté [KL] est tracé plus épais : c'est l'axe de rotation.` })}Son volume exact s'écrit $n\\pi$ cm³. Donner la valeur de $n$.`, answer: String(n),
hint1: 'Le côté autour duquel on tourne ne bouge pas. Que devient l\'autre côté de l\'angle droit ?', hint2: `En tournant, $[KM]$ balaie un disque de rayon $${r}$ cm.`,
solution: `Le côté $[KL]$ ne bouge pas : c'est la hauteur, $${h}$ cm. Le côté $[KM]$ balaie la base : c'est le rayon, $${r}$ cm.\n\nLe volume est $\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3} = ${n}\\pi$ cm³, donc $n = ${n}$.`,
fautes: [{ a: rep(h * h * r, 3), m: 'Tu as échangé le rayon et la hauteur. Le côté qui sert d\'axe reste au centre du cône.' }, { a: String(h * r * r), m: TIERS }, { a: rep(h * r, 3), m: 'Le rayon est au carré dans l\'aire du disque. Tu ne l\'as compté qu\'une fois.' }, { a: rep(h * r, 2), m: 'C\'est l\'aire du triangle. En tournant, il engendre un solide : on cherche un volume.' }, { a: String(h * h * r), m: 'Tu as échangé le rayon et la hauteur, et le tiers manque. L\'axe est la hauteur du cône.' }]
});
},
() => {
const d2 = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const pose = (p, q, c) => { const x = (p * p - q * q + c * c) / (2 * c), y = p * p - x * x; return y > 0 ? [x, Math.sqrt(y)] : null; };
const dehors = (P, Q, R, p, q) => {
const c = d2(P, Q), z = pose(p, q, c), u = [(Q[0] - P[0]) / c, (Q[1] - P[1]) / c], s = (R[0] - P[0]) * u[1] - (R[1] - P[1]) * u[0] > 0 ? 1 : -1;
return [P[0] + z[0] * u[0] - s * z[1] * u[1], P[1] + z[0] * u[1] + s * z[1] * u[0]];
};
const ang = (x, y, z) => Math.acos((x * x + y * y - z * z) / (2 * x * y)) * 180 / Math.PI;
const ok = (x, y, z) => x + y > z && x + z > y && y + z > x && [ang(x, y, z), ang(y, z, x), ang(x, z, y)].every((v) => v > 38 && v < 100);
const [c, a, b, x, y, z] = cherche(() => [5, 5, 5, 6, 6, 6].map((m) => rnd(m, m + 6)), ([c1, a1, b1, x1, y1, z1]) => {
if (new Set([x1, y1, z1]).size < 3 || c1 + a1 + b1 === x1 + y1 + z1 || !ok(c1, a1, b1) || !ok(x1, y1, c1) || !ok(y1, z1, a1) || !ok(z1, x1, b1)) return false;
const R = pose(b1, a1, c1), X = (x1 * x1 - y1 * y1 + c1 * c1) / (2 * c1), Y = (x1 * x1 - z1 * z1 + b1 * b1 - 2 * X * R[0]) / (2 * R[1]);
return x1 * x1 - X * X - Y * Y > 4;
});
const A = [0, 0], B = [c, 0], D = pose(b, a, c), S1 = dehors(A, B, D, x, y), S2 = dehors(B, D, A, y, z), S3 = dehors(D, A, B, z, x), Z = [A, B, D, S1, S2, S3];
const x0 = Math.min(...Z.map((p) => p[0])), y0 = Math.max(...Z.map((p) => p[1])), k = Math.min(230 / (Math.max(...Z.map((p) => p[0])) - x0), 230 / (y0 - Math.min(...Z.map((p) => p[1])))), [pA, pB, pD, p1, p2, p3] = Z.map((p) => [(p[0] - x0) * k, (y0 - p[1]) * k]);
const somme = x + y + z, base = a + b + c;
return exo({
title: 'Le tour d\'un patron', skill: 'Repérer les côtés qui se recollent',
statement: `Voici le patron d'une pyramide à base triangulaire. La base est coloriée, les pointillés sont les plis. Les longueurs sont en centimètres.${fig(`Patron formé d'un triangle colorié, la base, et de trois triangles posés sur ses côtés. Côtés de la base, sur les plis : ${c}, ${a} et ${b}. Une seule longueur est écrite sur chaque triangle extérieur : ${x}, ${y} et ${z}. Chacune est celle d'une arête latérale différente.`,
                polygone([pA, pB, pD], { fond: C.bleu, f: 0.25, w: 0 }) + polygone([pA, p1, pB, p2, pD, p3]) + t(pA, pB, CACHE) + t(pB, pD, CACHE) + t(pD, pA, CACHE)
                + cote(pA, p1, x, pB) + cote(pB, p2, y, pD) + cote(pD, p3, z, pA) + cote(pA, pB, c, pD, { c: C.bleu }) + cote(pB, pD, a, pA, { c: C.bleu }) + cote(pD, pA, b, pB, { c: C.bleu }))}On colle un ruban tout autour du patron, sur le bord. Quelle longueur de ruban faut-il, en cm ?`, answer: String(2 * somme),
hint1: 'Le bord du patron est formé de six segments. Lesquels se recollent deux à deux ?', hint2: 'Deux côtés qui partent du même sommet de la base, sur deux triangles voisins, forment la même arête latérale.',
solution: `Quand on plie le patron, les côtés du bord se recollent deux à deux : chaque arête latérale y est donc dessinée deux fois. Les arêtes latérales mesurent $${x}$ cm, $${y}$ cm et $${z}$ cm.\n\nLongueur du bord : $2 \\times (${x} + ${y} + ${z}) = 2 \\times ${somme} = ${2 * somme}$. Il faut $${2 * somme}$ cm de ruban.`,
fautes: [{ a: String(somme), m: 'Tu as additionné les trois longueurs écrites sur le bord. Combien de segments le bord a-t-il ?' }, { a: String(somme + base), m: 'Tu as additionné tous les nombres de la figure. Les plis ne sont pas sur le bord.' }, { a: String(2 * somme + base), m: 'Les côtés de la base sont des plis, à l\'intérieur du patron : le ruban ne passe pas dessus.' }, { a: String(base), m: 'C\'est le tour de la base. Le ruban suit le bord extérieur du patron.' }]
});
}
],
3: [
() => {
const co = pick([true, false]), [p, q] = pick([[2, 1], [3, 1], [1, 2], [1, 3], [2, 1 / 2], [3, 1 / 3], [1 / 2, 1], [1 / 3, 1], [1 / 2, 2], [2, 3], [1 / 2, 3], [1, 1 / 3]]);
const V = cherche(() => 6 * rnd(2, 45), (v) => [v * p * p * q, v * p * q].every((x) => Math.abs(x - Math.round(x)) < 1e-9)), W = Math.round(V * p * p * q);
const verbe = (k) => ({ 2: 'double', 3: 'triple' }[k] || `divise par $${Math.round(1 / k)}$`), dim = co ? 'le rayon de sa base' : 'le côté de sa base', M = (k) => (k > 1 ? `multiplié par $${k}$` : `divisé par $${Math.round(1 / k)}$`), carre = p > 1 ? p * p : Math.round(1 / (p * p));
const op = q === 1 ? `On ${verbe(p)} ${dim}, sans changer sa hauteur.` : p === 1 ? `On ${verbe(q)} sa hauteur, sans changer ${dim}.` : `On ${verbe(p)} ${dim}, et on ${verbe(q)} sa hauteur.`;
const f = p === 1 ? [{ a: rep(V * q * q * q), m: 'Tu as utilisé la règle des agrandissements. Elle sert quand toutes les longueurs sont multipliées ; ici, seule la hauteur change.' }, { a: rep(V * q * q), m: 'La hauteur n\'apparaît qu\'une seule fois dans la formule du volume : elle n\'est pas au carré.' }]
: [{ a: rep(V * p * q), m: `Écris la formule : ${co ? 'le rayon' : 'le côté'} y apparaît deux fois, dans l'aire de la base.` }, { a: rep(V * p * p * p), m: 'Tu as utilisé la règle des agrandissements. Elle sert quand toutes les longueurs sont multipliées par le même nombre.' }];
if (p !== 1 && q !== 1) f.push({ a: rep(V * p * p), m: 'Tu as bien tenu compte de la base. Il reste l\'effet du changement de hauteur.' });
return exo({
title: 'Changer certaines dimensions', skill: 'Prévoir l\'effet d\'un changement sur un volume',
statement: `${co ? 'Un cône de révolution' : 'Une pyramide à base carrée'} a un volume de $${V}$ cm³. ${op}\n\nQuel est le nouveau volume, en cm³ ?`, answer: String(W),
hint1: `Écris la formule du volume. Combien de fois ${co ? 'le rayon' : 'le côté de la base'} y apparaît-il ? Et la hauteur ?`, hint2: p === 1 ? 'L\'aire de la base ne change pas. Le volume est proportionnel à la hauteur.' : `L'aire de la base est ${p > 1 ? `multipliée par $${p} \\times ${p}$` : `divisée par $${Math.round(1 / p)} \\times ${Math.round(1 / p)}$`}.`,
solution: `Le volume est $\\dfrac{\\mathcal{B} \\times h}{3}$.\n\n${p === 1 ? 'L\'aire de la base ne change pas.' : `${co ? 'Le rayon' : 'Le côté'} est ${M(p)}, donc l'aire de la base est ${p > 1 ? 'multipliée' : 'divisée'} par $${carre}$.`} ${q === 1 ? 'La hauteur ne change pas.' : `La hauteur est ${M(q).replace('é par', 'ée par')}.`}\n\nLe nouveau volume est $${V}${p === 1 ? '' : p > 1 ? ` \\times ${carre}` : ` \\div ${carre}`}${q === 1 ? '' : q > 1 ? ` \\times ${q}` : ` \\div ${Math.round(1 / q)}`} = ${W}$ cm³.`, fautes: f
});
},
() => {
const co = pick([true, false]), [x, h, e] = cherche(() => [rnd(co ? 30 : 25, co ? 60 : 50) / 10, rnd(20, 40) / 10, pick([2, 2.5, 3.5])], ([X, H, E]) => {
const B = co ? Math.PI * X * X / 4 : X * X, v = B * H / 3, n = Math.floor(v / E), f = v / E - n, R = [n, n + 1, Math.floor(3 * v / E), Math.floor(v)].concat(co ? [Math.floor(4 * v / E)] : []);
return n >= 2 && n <= 9 && f > 0.12 && f < 0.88 && B / n > 1.8 && H < X && new Set(R).size === R.length;
});
const B = co ? Math.PI * x * x / 4 : x * x, v = B * h / 3, n = Math.floor(v / e), u = (z) => String(Math.floor(z)), dx = nb(Math.round(v * 100) / 100), exact = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
return exo({
title: 'Combien dans la tente ?', skill: 'Résoudre un problème avec un volume',
statement: `${co ? `Un tipi a la forme d'un cône de révolution. Au sol, son **diamètre** est $${nb(x)}$ m` : `Une tente a la forme d'une pyramide. Au sol, elle occupe un carré de côté $${nb(x)}$ m`}, et sa hauteur est $${nb(h)}$ m. Pour bien respirer la nuit, on prévoit au moins $${nb(e)}$ m³ d'air par personne.\n\nCombien de personnes peuvent y dormir, au maximum ?`, answer: String(n),
hint1: 'Calcule d\'abord le volume d\'air, en m³.', hint2: co ? `Le rayon est $${nb(x / 2)}$ m, donc $V = \\dfrac{\\pi \\times ${nb(x / 2)}^2 \\times ${nb(h)}}{3}$.` : `L'aire de la base est $${nb(x)} \\times ${nb(x)} = ${nb(rond(x * x))}$ m².`,
solution: `**Volume.** En m³ :\n$$V = \\dfrac{${co ? `\\pi \\times ${nb(x / 2)}^2` : `${nb(x)}^2`} \\times ${nb(h)}}{3} ${exact ? '=' : '\\approx'} ${dx}$$\n\n**Nombre de personnes.** $${nb(n)} \\times ${nb(e)} = ${nb(rond(n * e))}$ et $${nb(n + 1)} \\times ${nb(e)} = ${nb(rond((n + 1) * e))}$. Le volume est compris entre ces deux nombres.\n\nAu maximum, $${n}$ personnes peuvent y dormir.`,
fautes: [{ a: String(n + 1), m: 'Pour ce nombre de personnes, il faudrait un peu plus d\'air que la tente n\'en contient. Compare les volumes.' }, { a: u(3 * v / e), m: 'As-tu pensé au tiers ? Une tente qui finit en pointe contient moins d\'air qu\'une tente à parois droites.' }].concat(co ? [{ a: u(4 * v / e), m: DIAM }] : [], [{ a: u(v), m: 'C\'est le volume d\'air de la tente, en m³. Il reste à le partager entre les personnes.' }])
});
},
() => {
const [nomP, c, h] = pick([['de Khéops', 230, 147], ['de Khéphren', 215, 144], ['rouge de Dahchour', 220, 105], ['de Meïdoum', 144, 92]]), k = pick([8, 10, 20, 25, 50]), m = prenom(), a = c / k, b = h / k, v = a * a * b / 3, ar = (z) => String(Math.round(z));
return exo({
title: 'Maquette d\'une pyramide d\'Égypte', skill: 'Utiliser une échelle, puis calculer un volume',
statement: `À sa construction, la pyramide ${nomP} avait une base carrée de côté $${c}$ m et une hauteur de $${h}$ m (valeurs arrondies). ${m.nom} en fabrique une maquette en plâtre, pleine : $1$ cm sur la maquette représente $${k}$ m.\n\nQuel est le volume de plâtre, **arrondi au cm³** ?`, answer: ar(v),
hint1: 'Cherche d\'abord les dimensions de la maquette, en centimètres.', hint2: `Le côté de la maquette mesure $${c} \\div ${k} = ${nb(rond(a))}$ cm.`,
solution: `**Dimensions de la maquette.** Côté : $${c} \\div ${k} = ${nb(rond(a))}$ cm. Hauteur : $${h} \\div ${k} = ${nb(rond(b))}$ cm.\n\n**Volume.** En cm³ :\n$$V = \\dfrac{${nb(rond(a))}^2 \\times ${nb(rond(b))}}{3} \\approx ${nb(Math.round(v))}$$\n\nIl faut environ $${nb(Math.round(v))}$ cm³ de plâtre.`,
fautes: [{ a: ar(3 * v), m: TIERS }, { a: ar(c * c * h / 3 / k), m: 'Tu as divisé le volume réel une seule fois par l\'échelle. Chacune des trois dimensions est réduite.' }, { a: ar(c * c * h / 3), m: 'C\'est le volume de la vraie pyramide, en m³. Calcule d\'abord les dimensions de la maquette.' }, { a: ar(a * b / 3), m: 'L\'aire de la base est le côté multiplié par lui-même. Tu ne l\'as compté qu\'une fois.' }, { a: [Math.floor(v), Math.ceil(v)].filter((z) => z !== Math.round(v)).map(String), m: 'Le calcul semble juste, mais pas l\'arrondi : regarde le chiffre des dixièmes.' }]
});
},
() => {
const co = pick([true, false]), agr = rnd(0, 3) > 0, k = agr ? pick([2, 3, 4, 5]) : pick([2, 3, 4]), X = agr ? 'multiplié' : 'divisé', k2 = k * k, k3 = k2 * k, choix = (vrai, ...faux) => (Math.random() < 0.5 ? [vrai, true] : [pick(faux), false]);
const L4 = cherche(() => melange([
(([n, v]) => ({ t: `${co ? 'La génératrice est' : 'Chaque arête latérale est'} ${X}e par $${n}$.`, v, p: `C'est une longueur : elle est ${X}e par $${k}$.` }))(choix(k, k2)),
(([n, v]) => ({ t: `${co ? 'L\'aire du disque de base est' : 'L\'aire de la base est'} ${X}e par $${n}$.`, v, p: `C'est une aire : elle est ${X}e par $${k}^2 = ${k2}$.` }))(choix(k2, k, 2 * k === k2 ? k3 : 2 * k)),
(([n, v]) => ({ t: `Le volume est ${X} par $${n}$.`, v, p: `Il est ${X} par $${k}^3 = ${k3}$.` }))(choix(k3, k, 3 * k, k2)),
Math.random() < 0.5 ? { t: `Les angles sont ${X}s par $${k}$.`, v: false, p: 'Les angles ne changent pas : la forme reste la même.' } : { t: 'Les angles ne changent pas.', v: true, p: 'La forme reste la même.' },
(([n, v]) => ({ t: `Le périmètre de la base est ${X} par $${n}$.`, v, p: `Un périmètre est une longueur : il est ${X} par $${k}$.` }))(choix(k, k2))
]).slice(0, 4), (l) => l.some((z) => z.v) && l.some((z) => !z.v));
return multi({
titre: 'Après un agrandissement ou une réduction', competence: 'Prévoir l\'effet sur les longueurs, les angles, les aires et les volumes',
sujet: `On ${agr ? `agrandit ${co ? 'un cône' : 'une pyramide'} : toutes les longueurs sont multipliées par $${k}$` : `réduit ${co ? 'un cône' : 'une pyramide'} : toutes les longueurs sont divisées par $${k}$`}.`, question: 'Quelles affirmations sont vraies ?',
propositions: L4, indice: 'Pour chaque grandeur, demande-toi : longueur, aire, volume ou angle ?', indice2: `Une aire a deux dimensions, un volume en a trois. Chacune est ${agr ? 'multipliée' : 'divisée'} par $${k}$.`
});
}
],
4: [
() => {
const [n, m, mots, part, L0] = pick([[1, 2, 'à la moitié', 'la moitié', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]], [1, 3, 'au tiers', 'le tiers', [9, 18, 27]], [2, 3, 'aux deux tiers', 'les deux tiers', [9, 18, 27]]]), min = pick(L0), T0 = 60 * min, k = n / m, f3 = [n ** 3, m ** 3], reste = T0 * f3[0] / f3[1], enc = pick([true, false]), rp = enc ? reste : T0 - reste, y = 96 * (1 - k), w = 62 * k;
const dessin = polygone([[-w, y], [w, y], [0, 96]], { fond: C.orange, f: 0.45, w: 0 }) + polygone([[-44, 192], [0, 166], [44, 192]], { fond: C.orange, f: 0.45, w: 0 }) + ellipse(0, y, w, w * 0.2, { fond: C.orange, f: 0.35, w: 1.4 }) + ellipse(0, 0, 62, 12) + ellipse(0, 192, 62, 12) + L(-62, 0, 62, 192) + L(62, 0, -62, 192);
return exo({
title: 'Le sable du sablier', skill: 'Utiliser l\'effet d\'une réduction sur un volume',
statement: `Le haut d'un sablier est un cône, pointe en bas. Au départ, il est plein de sable. Le sable s'écoule régulièrement, et le cône se vide en $${min}$ minutes. La surface du sable reste toujours plate.${fig(`Sablier formé de deux cônes opposés par la pointe. Dans le cône du haut, le sable, colorié, n'arrive plus qu'${mots} de la hauteur.`, dessin)}À un moment, la hauteur du sable n'est plus que ${part} de celle du cône. ${enc ? 'Dans combien de **secondes** le cône du haut sera-t-il vide ?' : 'Depuis combien de **secondes** le sable s\'écoule-t-il ?'}`, answer: String(rp),
hint1: 'Le sable qui reste forme un petit cône : c\'est une réduction du grand. Quel est son rapport ?', hint2: `Le volume est multiplié par $\\left(${fr(n, m)}\\right)^3 = ${fr(...f3)}$. Et $${min}$ minutes font $${T0}$ secondes.`,
solution: `Le sable qui reste forme un cône, réduction du grand de rapport $${fr(n, m)}$. Son volume est multiplié par $\\left(${fr(n, m)}\\right)^3 = ${fr(...f3)}$.\n\nLe sable s'écoule régulièrement : la durée est proportionnelle au volume. Il reste donc $${fr(...f3)}$ de $${T0}$ secondes, soit $${reste}$ secondes.\n\n${enc ? `Le cône sera vide dans $${reste}$ secondes.` : `Le sable s'écoule depuis $${T0} - ${reste} = ${rp}$ secondes.`}`,
fautes: [{ a: [rep(rond(T0 * k)), rep(rond(T0 - T0 * k))], m: 'Tu as raisonné sur la hauteur. Le petit cône est aussi plus étroit : compare les volumes.' }, { a: [rep(rond(T0 * k * k)), rep(rond(T0 - T0 * k * k))], m: 'Tu as utilisé la règle des aires, $k^2$. Le temps dépend du volume de sable.' }, { a: String(enc ? T0 - reste : reste), m: enc ? 'C\'est la durée déjà écoulée. Relis la question.' : 'C\'est la durée qu\'il reste à attendre. Relis la question.' }, { a: rep(rond(rp / 60)), m: 'Ta réponse est en minutes. On la demande en secondes.' }]
});
},
() => {
const [A, B, D, h, a] = pick(RECT), v = rond(A * B * h / 3);
return exo({
title: 'De l\'arête latérale au volume', skill: 'Enchaîner deux fois le théorème de Pythagore et un volume',
statement: `$SABCD$ est une pyramide à base rectangulaire. Sa hauteur $[SO]$ arrive au centre $O$ du rectangle. On donne $AB = ${A}$ cm, $BC = ${B}$ cm et $SC = ${nb(a)}$ cm.${pyramideFig({ L: `${A} cm`, l: `${B} cm`, h: '?', a: `${txt(a)} cm`, noms: true })}Calculer le volume de cette pyramide, en cm³.`, answer: rep(v),
hint1: 'Il manque la hauteur. Dans quel triangle rectangle se trouvent $[SO]$ et $[SC]$ ?', hint2: `Dans $ABC$, rectangle en $B$, le théorème de Pythagore donne $AC = ${nb(2 * D)}$ cm. Le point $O$ est le milieu de $[AC]$.`,
solution: `**Diagonale de la base.** Le triangle $ABC$ est rectangle en $B$ :\n$$AC^2 = ${A}^2 + ${B}^2 = ${nb(4 * D * D)}$$\ndonc $AC = ${nb(2 * D)}$ cm et $OC = ${nb(D)}$ cm.\n\n**Hauteur.** Le triangle $SOC$ est rectangle en $O$ :\n$$SO^2 = ${nb(a)}^2 - ${nb(D)}^2 = ${nb(rond(h * h))}$$\ndonc $SO = ${nb(h)}$ cm.\n\n**Volume.** $\\dfrac{${A} \\times ${B} \\times ${nb(h)}}{3} = ${nb(v)}$ cm³.`,
fautes: [{ a: rep(rond(A * B * a), 3), m: 'Tu as pris l\'arête latérale pour la hauteur. Elle est penchée, donc plus longue que $SO$.' }, { a: rep(3 * v), m: TIERS }].concat([{ a: rep(h), m: 'C\'est la hauteur $SO$. Il reste à calculer le volume.' }, { a: rep(rond(A * B * h / 2)), m: 'Pour une pyramide, on divise par $3$, et non par $2$.' }])
});
},
() => {
const [n, m] = pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2], [4, 3]]), k = n / m, [u, w] = cherche(() => [rnd(2, 12), rnd(1, 12)], ([x, y]) => { const b1 = x * m * m, v1 = y * m ** 3, h = 3 * v1 / b1; return h >= 3 && h <= 15 && b1 * k * k <= 400 && v1 * k ** 3 <= 1500 && x !== y; });
const b1 = u * m * m, b2 = u * n * n, v1 = w * m ** 3, v2 = w * n ** 3, sens = pick([true, false]), quoi = pick([['Deux bougies', 'pyramide', 'e'], ['Deux flacons', 'cône', ''], ['Deux moules', 'cône', '']]), [un, deux] = quoi[2] ? ['petite', 'grande'] : ['petit', 'grand'], LE = quoi[2] ? 'la' : 'le', K = fr(n, m), P = (e) => `\\left(${K}\\right)^${e}`, pq = (e) => (m === 1 ? `${n}^${e}` : P(e));
return exo({
title: 'Des aires aux volumes', skill: 'Trouver un rapport caché, puis l\'utiliser',
statement: `${quoi[0]} ont la forme d'${quoi[1] === 'cône' ? 'un cône' : 'une pyramide'}. ${LE[0].toUpperCase()}${LE.slice(1)} ${deux} est un agrandissement ${quoi[2] ? 'de la' : 'du'} ${un}.\n\n${sens ? `Leurs bases ont pour aires $${b1}$ cm² et $${b2}$ cm². ${LE[0].toUpperCase()}${LE.slice(1)} ${un} a un volume de $${v1}$ cm³. Quel est le volume ${quoi[2] ? 'de la' : 'du'} ${deux}, en cm³ ?` : `Leurs volumes sont $${v1}$ cm³ et $${v2}$ cm³. La base ${quoi[2] ? 'de la' : 'du'} ${un} a une aire de $${b1}$ cm². Quelle est l'aire de la base ${quoi[2] ? 'de la' : 'du'} ${deux}, en cm² ?`}`, answer: String(sens ? v2 : b2),
hint1: `Cherche d'abord le rapport $k$ de l'agrandissement. Les ${sens ? 'aires sont multipliées par $k^2$' : 'volumes sont multipliés par $k^3$'}.`, hint2: sens ? `$k^2 = \\dfrac{${b2}}{${b1}} = ${fr(b2, b1)}$. Quel nombre positif a ce carré ?` : `$k^3 = \\dfrac{${v2}}{${v1}} = ${fr(v2, v1)}$. Quel nombre a ce cube ?`,
solution: sens ? `**Rapport.** $k^2 = \\dfrac{${b2}}{${b1}} = ${fr(b2, b1)}$, donc $k = ${K}$.\n\n**Volume.** Il est multiplié par $${pq(3)} = ${fr(n ** 3, m ** 3)}$ : $${v1} \\times ${fr(n ** 3, m ** 3)} = ${v2}$.\n\nLe volume cherché est $${v2}$ cm³.` : `**Rapport.** $k^3 = \\dfrac{${v2}}{${v1}} = ${fr(v2, v1)}$, donc $k = ${K}$.\n\n**Aire.** Elle est multipliée par $${pq(2)} = ${fr(n * n, m * m)}$ : $${b1} \\times ${fr(n * n, m * m)} = ${b2}$.\n\nL'aire cherchée est $${b2}$ cm².`,
fautes: sens ? [{ a: rep(v1 * k * k), m: 'Tu as multiplié le volume par le rapport des aires. Ce nombre est $k^2$ : trouve $k$, puis $k^3$.' }, { a: rep(v1 * k), m: FAUX_K }, { a: String(v1 + b2 - b1), m: 'Tu as ajouté la même quantité. Dans un agrandissement, on multiplie.' }]
: [{ a: rep(b1 * k ** 3), m: 'Tu as multiplié l\'aire par le rapport des volumes. Ce nombre est $k^3$ : trouve $k$, puis $k^2$.' }, { a: rep(b1 * k), m: 'Tu as trouvé $k$, mais une aire a deux dimensions : elle est multipliée par $k^2$.' }, { a: String(b1 + v2 - v1), m: 'Tu as ajouté la même quantité. Dans un agrandissement, on multiplie.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G4"] = "6ec25b";
