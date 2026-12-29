// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4G4(tier = 1, mastery = 0) {
return this._h4_run('4G4', tier, mastery);
},
generate5G6(tier = 1, mastery = 0) {
return this._h5_run('5G6', tier, mastery);
},
_h4_cfg4G4() {
const PRISME = 'Volume d\'un prisme droit : $\\mathcal{V} = \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur).';
const CYL = 'Volume d\'un cylindre de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
const PYRA = 'Volume d\'une pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur, le tout divisé par trois).';
const CONE = 'Volume d\'un cône de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
const PYR = 'Volume d\'une pyramide ou d\'un cône : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$. Pour un cône de rayon $R$ : $\\mathcal{B} = \\pi R^2$.';
return {
bw: [1, 1, 2, 0.5],
h2: PYR,
patch: [
[/Volume d'un pavé droit/, { h1: 'Le pavé droit est un prisme dont la base est un rectangle : multiplie les trois dimensions.', h2: PRISME }],
[/Volume d'un cube/, { h1: 'Les trois dimensions d\'un cube sont égales à son arête.', h2: `${PRISME} Pour un cube d'arête $c$ : $\\mathcal{V} = c^3$.` }],
[/prisme droit à base triangulaire/, { h1: 'Calcule d\'abord l\'aire du triangle de base (triangle rectangle), puis multiplie par la hauteur du prisme.', h2: `${PRISME} Aire d'un triangle rectangle : produit des côtés de l'angle droit divisé par 2.` }],
[/Volume d'un cylindre/, { h1: 'Calcule l\'aire du disque de base en gardant $\\pi$, puis multiplie par la hauteur.', h2: CYL }],
[/Hauteur d'un cylindre/, { h1: 'Écris le volume sous la forme « aire de la base $\\times$ hauteur » : la hauteur s\'obtient par une division.', h2: CYL }],
[/Aire de la base d'un cylindre/, { h1: 'La base d\'un cylindre est un disque : élève le rayon au carré.', h2: 'Aire d\'un disque de rayon $R$ : $\\mathcal{A} = \\pi R^2$.' }],
[/Volume d'un cône de révolution/, { h1: 'Calcule d\'abord l\'aire du disque de base (en gardant $\\pi$), puis multiplie par la hauteur et divise par 3.', h2: CONE }],
[/pyramide à base carrée/, { h1: 'L\'aire de la base est celle d\'un carré ; n\'oublie pas le facteur $\\frac{1}{3}$ propre aux pyramides.', h2: PYRA }],
[/Contenance d'un prisme/, { h1: 'Pour obtenir directement des litres, convertis toutes les longueurs en décimètres avant de calculer.', h2: `${PRISME} Conversion : $1\\text{ L} = 1\\text{ dm}^3$.` }]
]
};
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
const forme = this.randInt(0, 2), [objet, lr, lh] = this.randChoice([['Un cornet de glace', [3], [10, 11, 12, 13, 14]], ['Un chapeau de clown', [6, 9], [20, 22, 25, 28]], ['Un entonnoir', [5, 6, 7], [9, 12]], ['Une bougie', [3, 4, 5], [9, 10, 12, 15]], ['Un gobelet pointu', [3, 4], [9, 11, 12]]]);
let r, h; do { r = forme === 1 ? this.randChoice(lr) : this.randInt(3, 12); h = forme === 1 ? this.randChoice(lh) : this.randInt(4, 15); } while (r * r * h % 3 || r === h);
const B = r * r, n = B * h / 3, TIERS = 'As-tu divisé par $3$ ? Un cône finit en pointe : son volume est le tiers de celui du cylindre de même base et de même hauteur.';
return this._h4_Q('4G4', 3, {
title: "Volume d'un cône de révolution",
statement: `${forme === 0 ? `Un cône de révolution a un rayon de base $R = ${r}\\text{ cm}$ et une hauteur $h = ${h}\\text{ cm}$.` : forme === 1 ? `${objet} a la forme d'un cône de révolution. Sa base a un rayon de $${r}$ cm et sa hauteur est de $${h}$ cm.` : `La base d'un cône de révolution a une aire de $${B}\\pi$ cm². Sa hauteur est de $${h}$ cm.`}\nDonner la valeur exacte de son volume sous la forme $n\\pi\\text{ cm}^3$ (saisir le nombre $n$).`,
answer: String(n),
hint1: forme === 2 ? 'L\'aire de la base est déjà donnée : que reste-t-il à faire pour obtenir le volume ?' : 'Calcule d\'abord l\'aire du disque de base, en gardant $\\pi$, puis utilise la hauteur.',
hint2: 'Volume d\'un cône : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, où $\\mathcal{B}$ est l\'aire de la base.',
solution: `**Aire de la base.** ${forme === 2 ? `Elle est donnée : $\\mathcal{B} = ${B}\\pi$ cm².` : `$\\mathcal{B} = \\pi \\times ${r}^2 = ${B}\\pi$ cm².`}\n**Volume.**\n$$\\mathcal{V} = \\frac{1}{3} \\times ${B}\\pi \\times ${h} = \\frac{${B * h}}{3}\\pi = ${n}\\pi\\text{ cm}^3$$\n**Conclusion :** $n = ${n}$.`,
fautes: [{ a: B * h, m: TIERS }, ...(forme === 2 ? [{ a: B * B * h / 3, m: 'Tu as mis au carré le nombre de l\'énoncé. C\'est déjà une aire, et non un rayon.' }, { a: r * h / 3, m: 'As-tu cherché le rayon ? Il ne sert plus : la formule utilise l\'aire de la base, qui est donnée.' }]
: [{ a: r * h / 3, m: 'Le rayon est au carré dans l\'aire du disque : $\\pi \\times r \\times r$. Tu ne l\'as compté qu\'une fois.' }, { a: 2 * r * h / 3, m: '$r^2$ veut dire $r \\times r$, et non $2 \\times r$.' }, { a: r * h * h / 3, m: 'Tu as échangé le rayon et la hauteur : c\'est le rayon qui est au carré.' }]), { a: B * h / 2, m: 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Pour un cône, on divise par un autre nombre.' }].map((x) => ({ a: this.roundNum(x.a, 4), m: x.m })).filter((x, i, l) => x.a !== n && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4G4.coneBase' }
});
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
const g = this.randChoice(['pyr', 'pyr', 'pri', 'pri', 'cyl']), n = this.randChoice(g === 'pyr' ? [4, 5, 6, 8] : [3, 4, 5, 6, 8]), n2 = n === 8 ? 6 : n === 6 ? 5 : n + 1, NB = { 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 8: 'huit' }, PL = { 3: 'triangles', 4: 'carrés', 5: 'pentagones', 6: 'hexagones', 8: 'octogones' };
const SG = { 3: 'Un triangle', 4: 'Un carré', 5: 'Un pentagone', 6: 'Un hexagone', 8: 'Un octogone' }, inv = Math.random() < 0.5, min = (x) => x.charAt(0).toLowerCase() + x.slice(1);
const PYR = (m) => `Une pyramide à base ${POLY[m]}`, PRI = (m) => `Un prisme droit à base ${POLY[m]}`, CYL = 'Un cylindre de révolution', fP = (m, l) => m === 3 ? 'Quatre triangles' : `${SG[m]} et ${NB[l]} triangles`, fD = (m, l) => `Deux ${PL[m]} et ${NB[l]} rectangles`;
const BASE = g === 'pyr' ? 'Compte les bases : une pyramide n\'en a qu\'une, et de l\'autre côté elle finit en pointe.' : g === 'pri' ? 'Compte les bases : un prisme droit en a deux, identiques, une en bas et une en haut.' : 'Compte les bases : un cylindre a un disque en bas et un autre en haut.';
const COMPTE = 'Compte les côtés d\'une base, puis les faces latérales : il y a une face latérale par côté de la base.', objet = this.randChoice(['cylindre de révolution', 'boîte de conserve cylindrique', 'bidon cylindrique fermé', 'boîte de thé cylindrique', 'pot cylindrique à couvercle plat', 'boîte ronde à couvercle plat']);
const solide = g === 'pyr' ? PYR(n) : g === 'pri' ? PRI(n) : /^bo/.test(objet) ? `Une ${objet}` : `Un ${objet}`, patron = g === 'pyr' ? fP(n, n) : g === 'pri' ? fD(n, n) : 'Deux disques et un rectangle';
const LAT = g === 'cyl' ? 'Déroule l\'étiquette d\'une boîte de conserve : ses quatre coins sont des angles droits.' : g === 'pyr' ? 'Les faces latérales d\'une pyramide se rejoignent en un seul point : quelle forme ont-elles ?' : 'Les faces latérales d\'un prisme droit relient deux bases identiques : quelle forme ont-elles ?';
const POINTE = 'Des faces latérales triangulaires se rejoignent en un point ; des rectangles relient deux bases identiques. Regarde les faces de ce patron.';
const faux = inv ? (g === 'pyr' ? [[PRI(n), POINTE], [PYR(n2), COMPTE], [PRI(n2), POINTE]] : g === 'pri' ? [[PYR(n), POINTE], [PRI(n2), COMPTE], [PYR(n2), POINTE]] : [['Un cône de révolution', 'Un cône n\'a qu\'une base et finit en pointe. Compte les disques de ce patron.'], ['Un prisme droit à base carrée', 'Les bases d\'un prisme droit sont des polygones. Regarde la forme des deux bases de ce patron.'], ['Une boule', 'Une boule n\'a pas de patron : sa surface ne peut pas être mise à plat.']])
: g === 'pyr' ? [[`Deux ${PL[n]} et ${NB[n]} triangles`, BASE], [`${SG[n]} et ${NB[n]} rectangles`, LAT], [fP(n, n2), COMPTE]] : g === 'pri' ? [[fP(n, n), BASE], [fD(n, n2), COMPTE], [`Deux ${PL[n]} et ${NB[n]} triangles`, LAT]] : [['Un disque et une portion de disque', 'Une portion de disque donne une surface qui finit en pointe : c\'est le patron d\'un cône.'], ['Deux disques et un triangle', LAT], ['Un disque et un rectangle', BASE]];
const good = inv ? (g === 'cyl' ? CYL : solide) : patron;
return this._h4_mcq('4G4', t, {
title: 'Patron d\'un solide',
statement: inv ? `Un patron est formé de ces figures : **${min(patron)}**.\nQuel solide obtient-on en le pliant ?` : `De quelles figures se compose le **patron d'${min(solide)}** ?`,
hint1: inv ? 'Repère d\'abord la ou les bases, puis la forme des faces latérales.' : 'Compte les bases (une ou deux ?) puis les faces latérales (une par côté de la base).',
hint2: 'Une pyramide a **une** base et des faces latérales triangulaires ; un prisme droit a **deux** bases superposables et des faces latérales rectangulaires ; la surface latérale d\'un cylindre, déroulée, est un rectangle.',
solution: `${g === 'cyl' ? 'Un cylindre de révolution a deux bases qui sont des **disques** de même rayon ; sa surface latérale, une fois déroulée, est un **rectangle** dont une dimension est la hauteur et l\'autre le périmètre de la base.' : `${solide} a ${g === 'pyr' ? `une base (${min(SG[n])}) et une face latérale triangulaire` : `deux bases (des ${PL[n]} superposables) et une face latérale rectangulaire`} par côté de la base, soit $${n}$ ${g === 'pyr' ? 'triangles' : 'rectangles'}.`}\n**Conclusion :** ${inv ? `on obtient ${min(good)}` : min(good)}.`,
fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '4G4.patSolide' }
}, good, faux.map((x) => x[0]));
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
const [u, v, g] = this.randChoice([[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [10, 24, 26], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37]]), [r, h] = this.shuffle([u, v]), inv = Math.random() < 0.5, k = r * r * h / 3;
return Q({
title: 'Défi : cône connaissant sa génératrice',
statement: `Un cône de révolution a pour ${inv ? 'hauteur' : 'rayon de base'} $${inv ? h : r}$ cm et ses génératrices (segments reliant le sommet au cercle de base) mesurent $${g}$ cm.\nSon volume exact s'écrit $k\\pi$ cm³. **Donner $k$.**`,
answer: String(k),
hint1: `Il manque ${inv ? 'le rayon' : 'la hauteur'} : le sommet, le centre de la base et un point du cercle de base forment un triangle rectangle dont la génératrice est l'hypoténuse.`,
hint2: `${VCONE} Théorème de Pythagore : $g^2 = r^2 + h^2$.`,
solution: `**Étape 1 (${inv ? 'rayon' : 'hauteur'}).** Dans le triangle rectangle formé par la hauteur, un rayon et une génératrice : ${inv ? `$r^2 = ${g}^2 - ${h}^2 = ${g * g} - ${h * h} = ${r * r}$, donc $r = ${r}$ cm.` : `$h^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $h = ${h}$ cm.`}\n**Étape 2 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = \\frac{${r * r * h}}{3}\\pi = ${k}\\pi$.\n**Conclusion :** $k = ${k}$.`,
fautes: [{ a: r * r * h, m: 'As-tu divisé par $3$ ? Un cône finit en pointe : son volume est le tiers de celui du cylindre de même base et de même hauteur.' },
{ a: inv ? g * g * h / 3 : r * r * g / 3, m: `Tu as pris la génératrice pour ${inv ? 'le rayon' : 'la hauteur'}. Elle est penchée : c'est l'hypoténuse d'un triangle rectangle.` }, { a: h * h * r / 3, m: 'Tu as échangé le rayon et la hauteur : c\'est le rayon qui est au carré.' }].map((x) => ({ a: this.roundNum(x.a, 4), m: x.m })).filter((x) => x.a !== k),
_v: { k: '4G4.coneG' }
});
},
() => {
const forme = this.randChoice(['volume', 'volume', 'reste', 'reste', 'arete', 'eau', 'centre']);
const c = this.randChoice(forme === 'centre' ? [12, 18, 24] : forme === 'eau' ? [6, 9, 12, 15, 18, 24] : forme === 'arete' ? [6, 9, 12, 15, 30] : [6, 9, 12, 15, 18]), V = c * c * c, P = V / 3;
const ou = this.randChoice(['le centre de la face opposée', 'l\'un des quatre sommets de la face opposée', 'le milieu d\'une arête de la face opposée']);
const nb = (x) => this.formatThousands(x);
const pyr = `pour base une face du cube et pour sommet ${ou}`;
const HAUT = 'Le sommet est dans le plan de la face opposée : la distance de ce plan à la base est l\'arête du cube.';
const TIERS = 'As-tu divisé par $3$ ? La pyramide finit en pointe : elle n\'occupe pas tout le cube.';
const MOITIE = 'Tu as pris la moitié du cube. Pour un solide en pointe de même base et de même hauteur, on divise par $3$.';
const F = {
volume: {
s: `Un cube a pour arête $${c}$ cm. On construit la pyramide qui a ${pyr}.\n**Calculer le volume de cette pyramide (en cm³).**`, r: P,
h1: 'Quelle est l\'aire de la base de la pyramide ? Et quelle est sa hauteur, c\'est-à-dire la distance de son sommet à cette base ?', h2: VPYR,
c: `**Étape 1 (base).** C'est une face du cube : $\\mathcal{B} = ${c}^2 = ${c * c}$ cm².\n**Étape 2 (hauteur).** ${HAUT} $h = ${c}$ cm.\n**Étape 3 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times ${c * c} \\times ${c} = ${nb(P)}$.\n**Conclusion :** $${nb(P)}$ cm³, soit le tiers du volume du cube.`,
f: [[V, TIERS], [V / 2, MOITIE], [V / 6, 'As-tu pris la moitié de l\'arête pour hauteur ? La hauteur va de la base jusqu\'à la face opposée.'], [c * c, 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur.']]
},
reste: {
s: `Dans un cube en bois d'arête $${c}$ cm, un menuisier taille la pyramide qui a ${pyr}.\n**Quel volume de bois enlève-t-il (en cm³) ?**`, r: V - P,
h1: 'Le bois enlevé est ce qui reste du cube quand on retire la pyramide. Quels volumes faut-il connaître ?', h2: VPYR,
c: `**Étape 1 (cube).** $${c}^3 = ${nb(V)}$ cm³.\n**Étape 2 (pyramide).** Sa base est une face du cube, d'aire $${c * c}$ cm². ${HAUT} $\\mathcal{V} = \\frac{1}{3} \\times ${c * c} \\times ${c} = ${nb(P)}$ cm³.\n**Étape 3 (différence).** $${nb(V)} - ${nb(P)} = ${nb(V - P)}$.\n**Conclusion :** il enlève $${nb(V - P)}$ cm³ de bois.`,
f: [[P, 'C\'est le volume de la pyramide. On demande le bois qui est enlevé autour.'], [V, 'C\'est le volume du cube entier. Il reste la pyramide : le menuisier n\'enlève pas tout.'], [V / 2, MOITIE]]
},
arete: {
s: `Dans un cube, on construit la pyramide qui a ${pyr}. Son volume est $${nb(P)}$ cm³.\n**Quelle est l'arête du cube (en cm) ?**`, r: c,
h1: 'Quelle fraction du volume du cube la pyramide occupe-t-elle ? Retrouve d\'abord le volume du cube.', h2: `${VPYR} Ici, la base est une face du cube, et la hauteur est égale à l'arête.`,
c: `**Étape 1.** Notons $a$ l'arête du cube. La base a pour aire $a^2$ et la hauteur est $a$ : le volume de la pyramide est $\\frac{1}{3} \\times a^3$, le tiers du volume du cube.\n**Étape 2 (volume du cube).** $3 \\times ${nb(P)} = ${nb(V)}$ cm³.\n**Étape 3 (arête).** $${c} \\times ${c} \\times ${c} = ${nb(V)}$.\n**Conclusion :** l'arête du cube mesure $${c}$ cm.`,
f: [[V, 'C\'est le volume du cube. Il reste à trouver le nombre qui, multiplié trois fois comme facteur, donne ce volume.'], [P / 3, 'As-tu divisé le volume par $3$ ? Le cube est plus grand que la pyramide qu\'il contient.'], [c * c, 'C\'est l\'aire d\'une face du cube. On demande la longueur de son arête.']]
},
eau: {
s: `Un récipient a la forme d'un cube d'arête $${c}$ cm. Un autre a la forme d'une pyramide : sa base est un carré identique à une face de ce cube, et sa hauteur est égale à l'arête du cube. On remplit d'eau la pyramide, puis on verse toute cette eau dans le cube vide.\n**Quelle est la hauteur d'eau dans le cube (en cm) ?**`, r: c / 3,
h1: 'Dans le cube, l\'eau prend la forme d\'un pavé droit. Quelle est l\'aire de sa base, et quel est son volume ?', h2: VPYR,
c: `**Étape 1 (volume d'eau).** $\\mathcal{V} = \\frac{1}{3} \\times ${c}^2 \\times ${c} = \\frac{1}{3} \\times ${c * c} \\times ${c} = ${nb(P)}$ cm³.\n**Étape 2 (hauteur).** Dans le cube, l'eau forme un pavé droit de base $${c * c}$ cm² : $${nb(P)} \\div ${c * c} = ${c / 3}$.\n**Conclusion :** l'eau monte à $${c / 3}$ cm, le tiers de la hauteur du cube.`,
f: [[c, 'Le cube serait alors plein. La pyramide contient-elle autant d\'eau que le cube ?'], [c / 2, 'Tu as pris la moitié. Compare le volume de la pyramide et celui du cube : dans la formule, par combien divise-t-on ?'], [P, 'C\'est le volume d\'eau, en cm³. Il reste à trouver la hauteur du pavé droit formé par cette eau.']]
},
centre: {
s: `Un cube a pour arête $${c}$ cm. On construit la pyramide qui a pour base une face du cube et pour sommet le centre du cube.\n**Calculer le volume de cette pyramide (en cm³).**`, r: V / 6,
h1: 'À quelle distance d\'une face se trouve le centre du cube ?', h2: VPYR,
c: `**Étape 1 (base).** $\\mathcal{B} = ${c}^2 = ${c * c}$ cm².\n**Étape 2 (hauteur).** Le centre du cube est à égale distance de deux faces opposées : $h = ${c} \\div 2 = ${c / 2}$ cm.\n**Étape 3 (volume).** $\\mathcal{V} = \\frac{1}{3} \\times ${c * c} \\times ${c / 2} = ${nb(V / 6)}$.\n**Conclusion :** $${nb(V / 6)}$ cm³. Six pyramides comme celle-ci remplissent le cube.`,
f: [[P, 'Tu as pris l\'arête entière pour hauteur. Le sommet est au centre du cube, et non sur la face opposée.'], [V / 2, 'As-tu divisé par $3$ ? Ce solide finit en pointe.'], [V, 'C\'est le volume du cube entier. La pyramide n\'en occupe qu\'une partie.']]
}
}[forme];
return Q({
title: 'Défi : pyramide dans un cube', statement: F.s, answer: String(F.r), hint1: F.h1, hint2: F.h2, solution: F.c,
fautes: F.f.filter(([a], i, l) => a !== F.r && l.findIndex((x) => x[0] === a) === i).map(([a, m]) => ({ a: this.formatDecimal(a, { text: true }), m })),
_v: { k: '4G4.pyrCube' }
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
const nouvelle = (q, good, faux, h1, h2, sol) => ({ q, good, bad: faux.map((f) => f[0]), h1, h2, sol, m: faux.map(([a, m]) => ({ a, m })) });
const BIAIS = 'C\'est la forme réelle, vue d\'en haut. Sur le dessin, cette face est vue de biais.', PASFACE = 'Ce n\'est pas le contour de cette face. Combien de côtés a-t-elle, et sont-ils droits ?';
const FUYANTE = 'Une fuyante représente une arête qui s\'enfonce vers l\'arrière. Est-ce le cas ici ?';
const autres = [
() => { const [s, f] = this.randChoice([['Un cube est posé', 'sa face du dessus'], ['Un pavé droit est posé', 'sa face du dessus'], ['Une pyramide à base rectangulaire est posée', 'sa base'], ['Un pavé droit est posé', 'sa face de droite']]);
return nouvelle(`${s} sur une table, ${/pyramide/.test(s) ? 'un côté de cette base tourné' : 'une face tournée'} vers nous. En perspective cavalière, quelle figure dessine-t-on pour ${f} ?`, 'Un parallélogramme sans angle droit', [[/cube/.test(s) ? 'Un carré' : 'Un rectangle', /droite/.test(f) ? 'C\'est la forme réelle, vue de côté. Sur le dessin, cette face est vue de biais.' : BIAIS], ['Un ovale', PASFACE], ['Un triangle', PASFACE]],
'Parmi les côtés de cette face, lesquels sont de face, et lesquels s\'enfoncent ?', 'Les côtés qui s\'enfoncent sont dessinés sur des fuyantes : inclinées, réduites et parallèles entre elles.', `Deux côtés de cette face sont sur des fuyantes, parallèles et inclinées. Les deux autres sont parallèles et en vraie grandeur. Les angles droits ne se voient plus.\n**Conclusion :** on dessine un parallélogramme sans angle droit.`); },
() => { const h = this.randInt(0, 1), s = ['Un cylindre est posé debout', 'Un cylindre est couché, une de ses bases tournée vers nous et dessinée en vraie grandeur'][h];
return nouvelle(`${s}. En perspective cavalière, quelle figure dessine-t-on pour ${h ? 'cette base' : 'sa base du dessus'} ?`, h ? 'Un cercle' : 'Un ovale aplati', [[h ? 'Un ovale aplati' : 'Un cercle', h ? 'Un disque paraît écrasé quand on le voit de biais. Cette base est-elle vue de biais ?' : BIAIS], ['Un rectangle', 'C\'est la forme de la surface latérale une fois déroulée. On demande une base.'], ['Un parallélogramme', PASFACE]],
'La base est un disque. Est-il vu de face ou de biais ?', 'Une face tournée vers nous est dessinée en vraie grandeur ; une face horizontale est vue de biais, comme écrasée.', h ? 'La base est tournée vers nous : elle est dessinée en vraie grandeur.\n**Conclusion :** on dessine un cercle.' : 'La base du dessus est un disque horizontal, vu de biais : sa profondeur est réduite.\n**Conclusion :** on dessine un ovale aplati.'); },
() => { const x = this.randChoice([40, 50, 55, 65, 70]), y = 180 - x;
return nouvelle(`La base $ABCD$ d'une pyramide est un carré, posé sur une table. Sur un dessin en perspective cavalière, l'angle $\\widehat{ABC}$ dessiné mesure $${x}^\\circ$. Combien mesure cet angle dans la réalité ?`, '$90^\\circ$', [[`$${x}^\\circ$`, 'C\'est la mesure prise sur le dessin. La perspective cavalière déforme les angles : cherche plutôt la nature de $ABCD$.'], [`$${y}^\\circ$`, 'C\'est la mesure de l\'angle voisin, sur le dessin. Ne mesure rien sur le dessin : utilise la nature de $ABCD$.'], [`$${2 * x}^\\circ$`, 'Un angle dessiné ne se corrige pas en le doublant : le coefficient de réduction concerne les longueurs des fuyantes.']],
'Un dessin en perspective donne-t-il les vraies mesures des angles ?', 'On ne mesure rien sur un dessin en perspective : on lit les données de l\'énoncé. Quelle est la nature de la base ?', 'La perspective cavalière ne conserve pas les angles. L\'énoncé dit que $ABCD$ est un carré : ses angles sont droits.\n**Conclusion :** l\'angle $\\widehat{ABC}$ mesure $90^\\circ$ dans la réalité.'); },
() => { const L = 2 * this.randInt(2, 7), f = Math.random() < 0.5, objet = this.randChoice(['un pavé droit', 'une pyramide à base rectangulaire', 'un prisme droit']);
return nouvelle(`On dessine ${objet} en perspective cavalière. Les fuyantes sont réduites avec le coefficient $0{,}5$. Une arête de $${L}$ cm ${f ? 's\'enfonce vers l\'arrière, perpendiculairement au plan de face' : 'est parallèle au plan de face'}. Quelle est sa longueur sur le dessin ?`, `$${f ? L / 2 : L}$ cm`, [[`$${f ? L : L / 2}$ cm`, f ? 'Cette longueur est celle d\'une arête parallèle au plan de face. Celle-ci s\'enfonce vers l\'arrière.' : 'Le coefficient de réduction ne concerne que les fuyantes. Cette arête en est-elle une ?'], [`$${2 * L}$ cm`, 'Aucune arête n\'est agrandie sur ce dessin : le coefficient $0{,}5$ est plus petit que $1$.'], [`$${this.formatDecimal(L - 0.5)}$ cm`, 'Un coefficient de réduction se multiplie : il ne se soustrait pas.']],
'Cette arête est-elle dessinée sur une fuyante ?', 'Les arêtes parallèles au plan de face gardent leur longueur ; les fuyantes sont multipliées par le coefficient.', f ? `L'arête est sur une fuyante : $${L} \\times 0{,}5 = ${L / 2}$.\n**Conclusion :** elle mesure $${L / 2}$ cm sur le dessin.` : `L'arête est parallèle au plan de face : elle est dessinée en vraie grandeur.\n**Conclusion :** elle mesure $${L}$ cm sur le dessin.`); },
() => { const [b, n] = this.randChoice([['triangulaire', 3], ['carrée', 4], ['pentagonale', 5], ['hexagonale', 6]]), tout = Math.random() < 0.5;
return nouvelle(`On dessine une pyramide à base ${b}, arêtes cachées comprises. Combien de segments faut-il tracer pour ${tout ? 'représenter toutes ses arêtes' : 'relier son sommet principal à la base, sans compter la hauteur'} ?`, `$${tout ? 2 * n : n}$`, tout ? [[`$${n}$`, 'Tu n\'as compté qu\'une partie des arêtes : il y a le contour de la base, et les arêtes qui montent au sommet principal.'], [`$${n + 1}$`, 'C\'est le nombre de sommets, qui est aussi celui des faces. On demande les arêtes.'], [`$${3 * n}$`, 'C\'est le nombre d\'arêtes du prisme de même base. Une pyramide n\'a qu\'une seule base.']] : [[`$${2 * n}$`, 'Tu as compté aussi les côtés de la base. On demande seulement les arêtes latérales.'], [`$${n + 1}$`, 'As-tu compté la hauteur ? Ce n\'est pas une arête, et l\'énoncé demande de ne pas la compter.'], [`$${n - 1}$`, 'As-tu oublié une arête cachée ? Elle est en pointillés, mais on la trace aussi.']],
'Fais un croquis : trace la base, place le sommet principal, puis relie.', 'Chaque sommet de la base est relié au sommet principal par une arête latérale.', `La base a $${n}$ côtés, donc $${n}$ sommets. Chacun est relié au sommet principal : cela fait $${n}$ arêtes latérales${tout ? `, qui s'ajoutent aux $${n}$ côtés de la base : $${n} + ${n} = ${2 * n}$` : ''}.\n**Conclusion :** il faut tracer $${tout ? 2 * n : n}$ segments.`); },
() => { const s = this.randChoice(['une pyramide à base carrée, posée sur sa base, dont le sommet est à la verticale du centre de la base', 'un cône de révolution posé sur sa base', 'un cylindre posé debout']);
return nouvelle(`On dessine ${s}. En perspective cavalière, comment trace-t-on sa hauteur ?`, 'Un segment vertical, en vraie grandeur', [['Un segment vertical, réduit', 'La réduction concerne les fuyantes. La hauteur s\'enfonce-t-elle vers l\'arrière ?'], ['Un segment incliné, en vraie grandeur', 'Ce sont les fuyantes qui sont inclinées. La hauteur est perpendiculaire à la table.'], ['Un segment incliné, réduit', FUYANTE]],
'La hauteur est perpendiculaire à la table. Est-elle parallèle au plan de face ?', 'Tout ce qui est parallèle au plan de face garde sa direction et sa longueur.', 'La hauteur est verticale, donc parallèle au plan de face : elle garde sa direction et sa longueur.\n**Conclusion :** on trace un segment vertical, en vraie grandeur.'); },
() => { const [x, y, z] = this.randChoice([['A', 'B', 'I'], ['E', 'F', 'M'], ['R', 'S', 'K']]), f = Math.random() < 0.5;
return nouvelle(`$[${x}${y}]$ est une arête d'un pavé droit, dessinée en perspective cavalière ${f ? 'sur une fuyante' : 'en vraie grandeur'}. $${z}$ est le milieu de cette arête. Où faut-il le placer sur le dessin ?`, 'Au milieu du segment dessiné', [[`Plus près de $${x}$`, `Sur le dessin, les deux moitiés de l'arête sont ${f ? 'réduites avec le même coefficient' : 'en vraie grandeur'}. Restent-elles égales ?`], [`Plus près de $${y}$`, `Sur le dessin, les deux moitiés de l'arête sont ${f ? 'réduites avec le même coefficient' : 'en vraie grandeur'}. Restent-elles égales ?`], ['À l\'extérieur du segment dessiné', 'Un point de l\'arête est dessiné sur le segment qui représente cette arête.']],
'Compare les deux moitiés de l\'arête, dans la réalité puis sur le dessin.', 'Sur une même arête, toutes les longueurs sont dessinées avec le même coefficient.', `Dans la réalité, les deux moitiés de l'arête ont la même longueur. Sur le dessin, elles sont ${f ? 'multipliées par le même coefficient' : 'en vraie grandeur'} : elles restent égales.\n**Conclusion :** $${z}$ se place au milieu du segment dessiné.`); },
() => { const a = this.randInt(3, 9), f = Math.random() < 0.5;
return nouvelle(`On dessine un cube de $${a}$ cm d'arête en perspective cavalière : la face de devant est en vraie grandeur, les fuyantes sont réduites. Combien d'arêtes ${f ? 'sont dessinées plus courtes que' : 'mesurent aussi'} $${a}$ cm sur le dessin ?`, `$${f ? 4 : 8}$`, f ? [['$8$', 'La face de derrière a ses côtés parallèles à ceux de la face de devant : ils ne sont pas réduits.'], ['$3$', 'As-tu oublié une arête cachée ? Une arête en pointillés compte aussi.'], ['$12$', 'C\'est le nombre total d\'arêtes du cube. Certaines sont en vraie grandeur.']] : [['$4$', 'As-tu pensé à la face de derrière ? Ses côtés sont parallèles à ceux de la face de devant.'], ['$12$', 'C\'est le nombre total d\'arêtes du cube. Celles qui s\'enfoncent sont réduites.'], ['$6$', 'C\'est le nombre de faces du cube. On demande des arêtes.']],
'Un cube a une face de devant, une face de derrière, et des arêtes qui les relient.', 'Les arêtes parallèles au plan de face sont en vraie grandeur. Lesquelles sont sur des fuyantes ?', `La face de devant et la face de derrière ont chacune $4$ côtés, en vraie grandeur : cela fait $8$ arêtes de $${a}$ cm. Les $4$ arêtes qui relient ces deux faces sont sur des fuyantes, donc plus courtes.\n**Conclusion :** il y en a $${f ? 4 : 8}$.`); },
() => { const V = this.randChoice(['ABCDEFGH', 'IJKLMNOP', 'RSTUVWXY']).split(''), e = ([i, j]) => `$[${V[i]}${V[j]}]$`, fuy = [[0, 3], [1, 2], [4, 7], [5, 6]], face = [[0, 1], [4, 5], [0, 4], [1, 5]], der = [[3, 2], [7, 6], [3, 7], [2, 6]], inv = Math.random() < 0.5;
const noms = `$${V[0]}${V[1]}${V[5]}${V[4]}$`, dos = `$${V[3]}${V[2]}${V[6]}${V[7]}$`, good = this.randChoice(inv ? [...face, ...der] : fuy), faux = inv ? this.shuffle(fuy).slice(0, 3) : [this.randChoice(face), ...this.shuffle([...face, ...der])];
const vus = new Set(), bad = faux.map(e).filter((x) => !vus.has(x) && vus.add(x)).slice(0, 3);
return nouvelle(`Le pavé droit $${V.join('')}$ est dessiné en perspective cavalière. Sa face de devant est ${noms}, sa face de derrière est ${dos}. Laquelle de ces arêtes est dessinée ${inv ? 'en vraie grandeur' : 'sur une fuyante'} ?`, e(good), bad.map((x) => [x, inv ? 'Une extrémité de cette arête est devant, l\'autre est derrière : elle s\'enfonce.' : 'Les deux extrémités de cette arête sont sur une même face, devant ou derrière : elle ne s\'enfonce pas.']),
'Pour chaque arête, cherche si ses deux extrémités sont devant, derrière, ou une de chaque côté.', 'Une fuyante représente une arête qui s\'enfonce : elle joint la face de devant à la face de derrière.', `${e(good)} ${inv ? 'a ses deux extrémités sur la même face, devant ou derrière : elle est parallèle au plan de face, donc en vraie grandeur' : 'joint un sommet de la face de devant à un sommet de la face de derrière : elle s\'enfonce, donc elle est dessinée sur une fuyante'}.\n**Conclusion :** c'est l'arête ${e(good)}.`); },
() => { const s = this.randChoice(['un cube', 'un pavé droit', 'un prisme droit']);
return nouvelle(`On dessine ${s} en perspective cavalière. Laquelle de ces propriétés n'est pas toujours conservée sur le dessin ?`, 'Deux arêtes perpendiculaires restent perpendiculaires', [['Deux arêtes parallèles restent parallèles', 'Pense aux fuyantes : elles ont toutes la même direction. Cette propriété est conservée.'], ['Le milieu d\'une arête reste au milieu', 'Sur une même arête, tout est réduit avec le même coefficient. Cette propriété est conservée.'], ['Des points alignés restent alignés', 'Une arête est dessinée par un segment : ses points restent alignés.']],
'Imagine un cube dessiné en perspective, et contrôle chaque propriété sur une fuyante.', 'Regarde la face du dessus d\'un cube : quelle figure la représente ? Qu\'ont perdu ses angles ?', 'Le parallélisme, les milieux et l\'alignement sont conservés. En revanche, la face du dessus d\'un pavé, qui est un rectangle, est dessinée comme un parallélogramme sans angle droit.\n**Conclusion :** la perpendicularité n\'est pas toujours conservée.'); }
];
const it = Math.random() < 0.8 ? this.randChoice(autres)() : this.randChoice([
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
fautes: it.m,
_v: { k: '4G4.perspQ', good: it.good }
}, it.good, it.bad);
},
() => {
const [n, d] = this.randChoice([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [1, 3], [3, 2], [2, 3], [3, 4]]);
const agr = n > d;
if (this.randInt(0, 2) === 0) {
const cas = this.randInt(0, 2), REP = ['Un agrandissement', 'Une réduction', 'Ni l\'un ni l\'autre'], good = REP[cas], forme = cas === 2 && Math.random() < 0.85 ? this.randInt(1, 2) : cas === 2 ? 0 : this.randInt(0, 2);
const [k, num, den] = this.randChoice([[['2', 2, 1], ['3', 3, 1], ['\\dfrac{3}{2}', 3, 2], ['\\dfrac{5}{4}', 5, 4], ['\\dfrac{4}{3}', 4, 3], ['1{,}2', 6, 5], ['2{,}5', 5, 2], ['1{,}5', 3, 2]], [['\\dfrac{1}{2}', 1, 2], ['\\dfrac{2}{3}', 2, 3], ['\\dfrac{3}{4}', 3, 4], ['\\dfrac{4}{5}', 4, 5], ['0{,}5', 1, 2], ['0{,}75', 3, 4], ['0{,}9', 9, 10], ['0{,}2', 1, 5]], [['1', 1, 1]]][cas]);
const objet = this.randChoice(['Un rectangle', 'Une photo rectangulaire', 'Un drapeau rectangulaire', 'Un logo rectangulaire']), il = /^Une/.test(objet) ? 'Elle' : 'Il', x = this.randInt(2, 4), y = x + this.randInt(1, 4), e = this.randInt(2, 6);
const plus = Math.random() < 0.5, un = Math.random() < 0.4; let a = den * x, b = den * y, a2 = num * x, b2 = num * y;
if (cas === 2 && forme) { a = 5 + x; b = a + this.randInt(2, 6); [a2, b2] = un ? [a, plus ? 2 * b : b + e] : plus ? [a + e, b + e] : [a - 3, b - 3]; }
const quoi = cas < 2 ? `On ${num > den || Math.random() < 0.5 ? `multiplie par $${k}$` : num === 1 ? `divise par $${den}$` : `multiplie par $${k}$`} toutes les longueurs d'un${this.randChoice([' triangle', 'e pyramide', ' pavé droit', ' cône'])}.`
: un ? `On double la longueur d'un rectangle de $${a}$ cm sur $${b}$ cm, sans changer sa largeur.` : `On ${plus ? 'ajoute' : 'retire'} $${plus ? e : 3}$ cm à la longueur et à la largeur d'un rectangle de $${a}$ cm sur $${b}$ cm.`;
const [p, q, p2, q2] = cas === 2 && forme === 2 ? (un ? [a, b, a, 2 * b] : [a, b, a2, b2]) : [a, b, a2, b2], qt = (n, d) => { const [u, v] = this.simplifyFraction(n, d); return v === 1 ? String(u) : `\\dfrac{${u}}{${v}}`; };
return this._h4_mcq('4G4', t, {
title: 'Agrandissement ou réduction ?',
statement: `${forme === 0 ? `On multiplie toutes les longueurs d'une figure par $k = ${k}$.` : forme === 1 ? `${objet} mesure $${a}$ cm sur $${b}$ cm. ${il} est transformé${il === 'Elle' ? 'e' : ''} : ${il.toLowerCase()} mesure maintenant $${a2}$ cm sur $${b2}$ cm.` : quoi}\nQu'obtient-on ?`,
hint1: 'Toutes les longueurs sont-elles multipliées par un même nombre ? Si oui, compare ce nombre à $1$.',
hint2: 'Un nombre plus grand que $1$ donne un agrandissement, un nombre compris entre $0$ et $1$ donne une réduction. Si les longueurs ne sont pas multipliées par un même nombre, ou si ce nombre est $1$, ce n\'est ni l\'un ni l\'autre.',
solution: cas === 2 && !forme ? 'Multiplier par $1$ ne change aucune longueur : la figure garde la même taille.\n**Conclusion :** ni agrandissement, ni réduction.'
: forme === 1 || cas === 2 ? `On compare les quotients des longueurs : $\\dfrac{${p2}}{${p}} = ${qt(p2, p)}$ et $\\dfrac{${q2}}{${q}} = ${qt(q2, q)}$.\n${cas === 2 ? 'Ils sont différents : les longueurs ne sont pas multipliées par un même nombre.\n**Conclusion :** ni agrandissement, ni réduction.' : `Ils sont égaux : toutes les longueurs sont multipliées par $${qt(p2, p)}$, un nombre plus ${cas ? 'petit' : 'grand'} que $1$.\n**Conclusion :** c'est ${cas ? 'une réduction' : 'un agrandissement'}.`}`
: `Toutes les longueurs sont multipliées par $${qt(num, den)}$, un nombre plus ${cas ? 'petit' : 'grand'} que $1$.\n**Conclusion :** on obtient ${cas ? 'une réduction' : 'un agrandissement'}.`,
fautes: REP.filter((r) => r !== good).map((r) => ({ a: r, m: cas === 2 ? 'Dans ce cas, toutes les longueurs seraient multipliées par un même nombre, différent de $1$. Vérifie-le pour chaque longueur.' : r === REP[2] ? 'Cherche par quel nombre chaque longueur est multipliée : est-ce toujours le même, et est-il différent de $1$ ?' : 'Prends une longueur de la figure de départ : devient-elle plus grande ou plus petite ?' })),
_v: { k: '4G4.agrNat' }
}, good, REP.filter((r) => r !== good));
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
const arc = Math.random() < 0.5, z = this.randInt(1, 6), [u, v, g] = arc ? this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [10, 24, 26], [12, 16, 20]]) : [3 * z, 4 * z, 5 * z], [r, h] = this.shuffle([u, v]);
const a = 360 * r / g, haut = Math.random() < 0.3, n = r * r * h / 3, ans = haut ? h : n;
return Q({
title: 'Défi : retrouver un cône à partir de son patron',
statement: `Le patron d'un cône de révolution est formé d'un disque et d'un secteur circulaire de rayon $${g}$ cm${arc ? `. L'arc de ce secteur mesure $${2 * r}\\pi$ cm` : ` et d'angle $${a}^\\circ$`}.\n${haut ? '**Quelle est la hauteur de ce cône, en cm ?**' : '**Déterminer la valeur exacte du volume de ce cône sous la forme $n\\pi$ cm³ (saisir le nombre $n$).**'}`,
answer: String(ans),
hint1: arc ? 'L\'arc du secteur s\'enroule autour du disque de base : que peux-tu en déduire pour ce disque ? Cherche ensuite la hauteur.' : 'L\'angle du secteur donne le rayon de la base, car $\\dfrac{\\alpha}{360^\\circ} = \\dfrac{r}{g}$. Cherche ensuite la hauteur.',
hint2: `Le rayon, la hauteur et la génératrice forment un triangle rectangle dont l'hypoténuse est $g$ : $h^2 = g^2 - r^2$.${haut ? '' : ' Termine avec $\\mathcal{V} = \\frac{1}{3} \\pi r^2 h$.'}`,
solution: `**Rayon.** ${arc ? `L'arc a la même longueur que le cercle de base : $2 \\times \\pi \\times r = ${2 * r}\\pi$, donc $r = ${r}$ cm.` : `$\\dfrac{r}{${g}} = \\dfrac{${a}}{360}$, donc $r = ${g} \\times \\dfrac{${a}}{360} = ${r}$ cm.`}\n**Hauteur.** Le rayon du secteur est la génératrice du cône : $h^2 = ${g}^2 - ${r}^2 = ${g * g} - ${r * r} = ${h * h}$, donc $h = ${h}$ cm.\n${haut ? `**Conclusion :** la hauteur est $${h}$ cm.` : `**Volume.** $\\mathcal{V} = \\dfrac{\\pi \\times ${r}^2 \\times ${h}}{3} = ${n}\\pi$ cm³.\n**Conclusion :** $n = ${n}$.`}`,
fautes: (haut ? [{ a: r, m: 'C\'est le rayon de la base. Il reste à calculer la hauteur dans un triangle rectangle.' }, { a: g, m: 'C\'est la génératrice : elle est penchée. La hauteur est perpendiculaire à la base.' }, { a: g - r, m: 'Tu as soustrait les longueurs. Dans le théorème de Pythagore, ce sont les carrés des longueurs qu\'on soustrait.' }]
: [{ a: r * r * h, m: 'As-tu divisé par $3$ ? Un cône finit en pointe : son volume est le tiers de celui du cylindre de même base et de même hauteur.' }, { a: r * r * g / 3, m: 'Tu as pris la génératrice pour la hauteur. Le rayon, la hauteur et la génératrice forment un triangle rectangle.' }, { a: g * g * h / 3, m: 'Tu as pris le rayon du secteur pour celui de la base : c\'est la génératrice.' }]).map((x) => ({ a: this.roundNum(x.a, 4), m: x.m })).filter((x) => x.a !== ans),
_v: { k: '4G4.patInverse' }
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
},
_h5_spec5G6({ title, m }) {
return [
[/Faces latérales d'un prisme/, () => `Chaque côté de la base donne exactement une face latérale : compte les côtés de la base.`],
[/Conversion de volume : dm/, () => `Un décimètre cube contient exactement un litre : compare l'unité de départ et l'unité demandée.`],
[/Patron d'un prisme droit/, () => { const a = m(/de côtés \$(\d+)\$ cm/)[1]; return a ? `Ici, les trois faces latérales sont posées côte à côte : la première a pour longueur $${a}$ cm. Quelles sont les longueurs des deux autres, et que faut-il en faire ?` : null; }],
[/Volume et contenance/, () => { const k = m(/\\text\{ ?([^}]+)\}(\^3)? = \\dots\$ ?([^.\s]+)/); return k[3] ? `Ici, tu passes des ${k[1]}${k[2] ? '³' : ''} aux ${k[3]} : écris d'abord l'égalité qui relie ces deux unités, puis regarde comment le nombre change.` : null; }],
[/Prisme droit : nombre d(?:e |')(sommets|faces|arêtes)/, () => {
const n = m(/\((\d+) côtés\)/)[1];
if (!n) return null;
if (/sommets/.test(title)) return `Ici, chaque base a $${n}$ sommets : combien le prisme a-t-il de bases ?`;
if (/faces/.test(title)) return `Ici, il y a une face latérale par côté de la base, soit $${n}$ faces latérales : n'oublie pas de compter aussi les bases.`;
return `Ici, chaque base a $${n}$ arêtes ; compte ensuite les arêtes latérales, une pour chaque sommet d'une base.`;
}],
[/quelle expression \?/, () => { const u = m(/rayon \$[\d{},]+\$ (\w+)/)[1]; return u ? `Ici, le rayon est en $\\text{${u}}$ : le résultat cherché s'exprime-t-il en $\\text{${u}}$ ou en $\\text{${u}}^2$ ? Cela te dit si le rayon doit être élevé au carré.` : null; }],
[/Défi : cylindre dans un pavé/, () => { const a = m(/côté \$(\d+)\$/)[1], h = m(/hauteur \$(\d+)\$/)[1]; return a && h ? `Ici, commence par la boîte : base carrée de côté $${a}$ cm et hauteur $${h}$ cm, soit $${a} \\times ${a} \\times ${h}$. Calcule ensuite le volume du cylindre avant de soustraire.` : null; }]
];
},
_h5_old5G6(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['rect_area', 'rect_perim', 'square_area', 'square_perim', 'volume_pave', 'prisme_faces']);
if (subType === 'rect_area') {
const L = this.randInt(5, 11);
const l = this.randInt(2, 5);
const aire = L * l;
return {
chapterId: '5G6',
tier: 1,
title: "Aire d'un rectangle",
statement: `Calculer l'aire d'un rectangle de longueur $L = ${L}\\text{ cm}$ et de largeur $l = ${l}\\text{ cm}$ (en $\\text{cm}^2$).`,
type: "exact",
answer: String(aire),
hint1: "Formule : $\\mathcal{A} = L \\times l$.",
solution: `$$\\mathcal{A} = ${L} \\times ${l} = ${aire}\\text{ cm}^2$$`
};
} else if (subType === 'rect_perim') {
const L = this.randInt(5, 11);
const l = this.randInt(2, 5);
const perim = 2 * (L + l);
return {
chapterId: '5G6',
tier: 1,
title: "Périmètre d'un rectangle",
statement: `Calculer le périmètre d'un rectangle de longueur $L = ${L}\\text{ cm}$ et de largeur $l = ${l}\\text{ cm}$ (en cm).`,
type: "exact",
answer: String(perim),
hint1: "Formule : $\\mathcal{P} = 2 \\times (L + l)$.",
solution: `$$\\mathcal{P} = 2 \\times (${L} + ${l}) = 2 \\times ${L + l} = ${perim}\\text{ cm}$$`
};
} else if (subType === 'square_area') {
const c = this.randInt(3, 10);
const aire = c * c;
return {
chapterId: '5G6',
tier: 1,
title: "Aire d'un carré",
statement: `Calculer l'aire d'un carré dont le côté mesure $c = ${c}\\text{ cm}$ (en $\\text{cm}^2$).`,
type: "exact",
answer: String(aire),
hint1: "Formule : $\\mathcal{A} = c^2 = c \\times c$.",
solution: `$$\\mathcal{A} = ${c} \\times ${c} = ${aire}\\text{ cm}^2$$`
};
} else if (subType === 'square_perim') {
const c = this.randInt(3, 12);
const perim = 4 * c;
return {
chapterId: '5G6',
tier: 1,
title: "Périmètre d'un carré",
statement: `Calculer le périmètre d'un carré dont le côté mesure $c = ${c}\\text{ cm}$ (en cm).`,
type: "exact",
answer: String(perim),
hint1: "Formule : $\\mathcal{P} = 4 \\times c$.",
solution: `$$\\mathcal{P} = 4 \\times ${c} = ${perim}\\text{ cm}$$`
};
} else if (subType === 'volume_pave') {
const L = this.randInt(4, 9);
const l = this.randInt(2, 5);
const h = this.randInt(2, 6);
const vol = L * l * h;
return {
chapterId: '5G6',
tier: 1,
title: "Volume d'un pavé droit",
statement: `Calculer le volume d'un pavé droit (boîte rectangulaire) de longueur $L = ${L}\\text{ cm}$, largeur $l = ${l}\\text{ cm}$ et hauteur $h = ${h}\\text{ cm}$ (en $\\text{cm}^3$).`,
type: "exact",
answer: String(vol),
hint1: "La formule du volume d'un pavé droit est $V = L \\times l \\times h$.",
solution: `$$V = ${L} \\times ${l} \\times ${h} = ${vol}\\text{ cm}^3$$`
};
} else {
const forme = this.randInt(0, 7), n = this.randInt(3, 10), objet = this.randChoice([['Un crayon neuf a la forme d\'un prisme droit à base hexagonale (6 côtés).', 6], ['Un kiosque a la forme d\'un prisme droit à base octogonale (8 côtés).', 8], ['Un présentoir a la forme d\'un prisme droit à base triangulaire (3 côtés).', 3], ['Une tour a la forme d\'un prisme droit à base pentagonale (5 côtés).', 5], ['Une boîte à bijoux a la forme d\'un prisme droit à base décagonale (10 côtés).', 10]]);
const cas = forme < 3 ? 0 : forme === 3 ? 1 : forme < 6 ? 2 : forme - 3, sides = cas === 1 ? objet[1] : n;
const POLY = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone' }, donne = [0, 0, sides + 2, 2 * sides, 3 * sides][cas];
return {
chapterId: '5G6',
tier: 1,
title: "Faces latérales d'un prisme droit",
statement: [`Un prisme droit a pour base un ${POLY[sides]} (${sides} côtés).`, objet[0], `Un prisme droit a $${donne}$ faces au total.`, `Un prisme droit a $${donne}$ sommets.`, `Un prisme droit a $${donne}$ arêtes.`][cas] + `\n**Combien ${cas === 1 ? 'cet objet' : 'ce prisme'} a-t-il de faces latérales ?**`,
type: "exact",
answer: String(sides),
hint1: ["Un prisme droit a autant de faces latérales que sa base compte de côtés.", "Un prisme droit a autant de faces latérales que sa base compte de côtés.", 'Quelles faces d\'un prisme droit ne sont pas latérales ? Combien y en a-t-il ?', 'Les sommets sont ceux des deux bases. Combien y en a-t-il sur une seule base ?', 'Il y a autant d\'arêtes sur chacune des deux bases que d\'arêtes latérales.'][cas],
hint2: ['Imagine que tu fais le tour du solide posé sur une base : chaque côté de la base porte un rectangle.', 'Imagine que tu fais le tour du solide posé sur une base : chaque côté de la base porte un rectangle.', `Parmi les $${donne}$ faces, mets de côté les bases.`, `Partage les $${donne}$ sommets entre les deux bases. La base a autant de côtés que de sommets.`, `Partage les $${donne}$ arêtes en trois groupes égaux : une base, l'autre base, les arêtes latérales.`][cas],
solution: ['', '', `Un prisme droit a deux bases : $${donne} - 2 = ${sides}$.\n`, `Chaque base a la moitié des sommets : $${donne} \\div 2 = ${sides}$. La base a donc $${sides}$ côtés.\n`, `Chaque base a un tiers des arêtes : $${donne} \\div 3 = ${sides}$. La base a donc $${sides}$ côtés.\n`][cas] + (cas === 2 ? `Il a donc $${sides}$ faces latérales, qui sont des rectangles.` : `Chaque côté de la base porte une face latérale rectangulaire : il y en a $${sides}$.`),
fautes: [[donne, 'C\'est le nombre donné dans l\'énoncé. Compte seulement les faces qui entourent les bases.'], [cas === 2 ? sides + 1 : 0, 'Combien un prisme droit a-t-il de bases ? Pense aussi à celle que l\'on ne voit pas quand il est posé.'], [sides + 2, 'C\'est le nombre total de faces, bases comprises. On demande seulement les faces latérales.'], [cas > 2 ? donne - 2 : 0, `L'énoncé donne le nombre ${cas === 3 ? 'de sommets' : 'd\'arêtes'}, pas le nombre de faces. Cherche d'abord combien la base a de côtés.`], [cas === 4 ? donne / 2 : 0, 'Tu as partagé les arêtes en deux groupes. As-tu pensé aux arêtes qui relient les deux bases ?'], [3 * sides, 'C\'est le nombre d\'arêtes du prisme. Combien de rectangles entourent la base ?'], [2 * sides, 'C\'est le nombre de sommets du prisme. Combien de rectangles entourent la base ?']].filter(([x], i, l) => x > 0 && Number.isInteger(x) && x !== sides && l.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: String(x), m })),
_v: { k: '5G6.compte' }
};
}
} else if (t === 2) {
const subType = this.randChoice(['triangle_right', 'triangle_any', 'square_from_perim', 'rect_width', 'volume_prisme']);
if (subType === 'triangle_right') {
const a = this.randInt(4, 10);
const b = this.randInt(3, 8);
const aire = (a * b) / 2;
return {
chapterId: '5G6',
tier: 2,
title: "Aire d'un triangle rectangle",
statement: `Calculer l'aire d'un triangle rectangle dont les côtés de l'angle droit mesurent $a = ${a}\\text{ cm}$ et $b = ${b}\\text{ cm}$ (en $\\text{cm}^2$).`,
type: "exact",
answer: String(aire),
hint1: "Formule : $\\mathcal{A} = \\frac{a \\times b}{2}$.",
solution: `$$\\mathcal{A} = \\frac{${a} \\times ${b}}{2} = \\frac{${a * b}}{2} = ${aire}\\text{ cm}^2$$`
};
} else if (subType === 'triangle_any') {
const b = this.randChoice([6, 8, 10, 12]);
const h = this.randInt(3, 7);
const aire = (b * h) / 2;
return {
chapterId: '5G6',
tier: 2,
title: "Aire d'un triangle (Base et Hauteur)",
statement: `Calculer l'aire d'un triangle de base $b = ${b}\\text{ cm}$ et de hauteur relative $h = ${h}\\text{ cm}$ (en $\\text{cm}^2$).`,
type: "exact",
answer: String(aire),
hint1: "Formule : $\\mathcal{A} = \\frac{\\text{base} \\times \\text{hauteur}}{2}$.",
solution: `$$\\mathcal{A} = \\frac{${b} \\times ${h}}{2} = \\frac{${b * h}}{2} = ${aire}\\text{ cm}^2$$`
};
} else if (subType === 'square_from_perim') {
const c = this.randInt(4, 12);
const perim = 4 * c;
return {
chapterId: '5G6',
tier: 2,
title: "Côté d'un carré connaissant son périmètre",
statement: `Le périmètre d'un carré mesure $\\mathcal{P} = ${perim}\\text{ cm}$.\n**Quelle est la longueur de son côté en cm ?**`,
type: "exact",
answer: String(c),
hint1: "Un carré a 4 côtés de même longueur : $c = \\frac{\\mathcal{P}}{4}$.",
solution: `$$c = \\frac{${perim}}{4} = ${c}\\text{ cm}$$`
};
} else if (subType === 'volume_prisme') {
const B = this.randInt(12, 35);
const h = this.randInt(4, 12);
const vol = B * h;
return {
chapterId: '5G6',
tier: 2,
title: "Volume d'un prisme droit : V = B × h",
statement: `Un prisme droit a une base d'aire $\\mathcal{B} = ${B}\\text{ cm}^2$ et une hauteur $h = ${h}\\text{ cm}$.\n**Calculer le volume de ce prisme droit en $\\text{cm}^3$ :**`,
type: "exact",
answer: String(vol),
hint1: "Formule générale du prisme droit : $V = \\text{Aire de la base} \\times \\text{hauteur} = \\mathcal{B} \\times h$.",
solution: `$$V = \\mathcal{B} \\times h = ${B} \\times ${h} = ${vol}\\text{ cm}^3$$`
};
} else {
const l = this.randInt(3, 6);
const L = this.randInt(7, 12);
const aire = L * l;
return {
chapterId: '5G6',
tier: 2,
title: "Largeur d'un rectangle connaissant son aire",
statement: `Un rectangle a une aire de $\\mathcal{A} = ${aire}\\text{ cm}^2$ et une longueur $L = ${L}\\text{ cm}$.\n**Quelle est sa largeur $l$ en cm ?**`,
type: "exact",
answer: String(l),
hint1: "Formule inverse : $l = \\frac{\\mathcal{A}}{L}$.",
solution: `$$l = \\frac{${aire}}{${L}} = ${l}\\text{ cm}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['disk_area', 'circle_perim_r', 'circle_perim_d', 'volume_cylindre', 'conversion_volume']);
if (subType === 'disk_area') {
const forme = this.randInt(0, 7), cas = forme < 2 ? 0 : forme < 4 ? 1 : forme < 6 ? 2 : forme - 3;
const r = cas > 2 ? this.randChoice([6, 10, 12, 14]) : cas ? this.randInt(3, 12, [4]) : this.randInt(3, 12), part = cas === 3 ? 2 : cas === 4 ? 4 : 1, coeff = r * r / part;
const quoi = ['', '', '', 'demi-disque', 'quart de disque'][cas], donne = [r, 2 * r, 2 * r, r, r][cas];
const l = cas === 0 ? [[2 * r, 'Tu as calculé le double du rayon. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.'], [4 * r * r, 'Tu as doublé le rayon avant de calculer le carré. L\'énoncé donne déjà le rayon.'], [r, 'C\'est le rayon. Dans la formule de l\'aire, il est au carré.']]
: cas === 1 ? [[4 * r * r, 'Tu as utilisé le diamètre à la place du rayon. Dans l\'aire d\'un disque, c\'est le rayon qui est au carré.'], [r, 'C\'est le rayon. Il reste à calculer l\'aire.'], [2 * r, 'C\'est le diamètre, donné dans l\'énoncé. Quel est le rayon ?'], [2 * r * r, 'Partage d\'abord le diamètre en deux, puis calcule le carré : l\'ordre change le résultat.']]
: cas === 2 ? [[2 * r, 'Ce nombre vient du périmètre, donné dans l\'énoncé. Sers-t\'en pour trouver le rayon.'], [r, 'C\'est le rayon. Il reste à calculer l\'aire.'], [4 * r * r, 'Tu as élevé au carré le nombre du périmètre. Il correspond au diamètre : il faut le rayon.']]
: [[r * r, `C'est le nombre qui convient pour le disque entier. Ici, il s'agit d'un ${quoi}.`], [r, 'C\'est le rayon. Calcule d\'abord l\'aire du disque entier.'], [2 * r / part, 'Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même, et non par $2$.'], [(r / part) ** 2, 'Tu as partagé le rayon avant de calculer le carré. C\'est l\'aire du disque qu\'il faut partager.']];
return {
chapterId: '5G6',
tier: 3,
title: "Aire exacte d'un disque",
statement: [`Calculer la valeur exacte de l'aire d'un disque de rayon $R = ${donne}\\text{ cm}$.`, `Un disque a pour diamètre $D = ${donne}\\text{ cm}$.\n**Calculer la valeur exacte de son aire.**`, `Le périmètre d'un disque est égal à $${donne}\\pi\\text{ cm}$.\n**Calculer la valeur exacte de son aire.**`, `On coupe un disque de rayon $R = ${donne}\\text{ cm}$ en deux parties égales, le long d'un diamètre.\n**Calculer la valeur exacte de l'aire d'un demi-disque.**`, `On coupe un disque de rayon $R = ${donne}\\text{ cm}$ en quatre parts égales, à partir du centre.\n**Calculer la valeur exacte de l'aire d'un quart de disque.**`][cas] + `\nDonner la réponse sous la forme $n\\pi\\text{ cm}^2$ (saisir uniquement le nombre $n$).`,
type: "exact",
answer: String(coeff),
hint1: ["Formule : $\\mathcal{A} = \\pi \\times R^2$. Calcule $R^2$.", 'La formule de l\'aire utilise le rayon. L\'énoncé donne-t-il le rayon ?', 'Le périmètre s\'obtient en multipliant $\\pi$ par le diamètre. Quel est ce diamètre, puis le rayon ?', 'Calcule d\'abord l\'aire du disque entier, avec son rayon au carré.', 'Calcule d\'abord l\'aire du disque entier, avec son rayon au carré.'][cas],
hint2: cas === 0 ? `Le nombre qui multiplie $\\pi$ est $${r} \\times ${r}$.` : cas === 1 ? `Le rayon est la moitié de $${donne}$ cm. Il est ensuite multiplié par lui-même.` : cas === 2 ? `Le diamètre mesure $${donne}$ cm, car $\\pi \\times ${donne} = ${donne}\\pi$. Cherche le rayon, puis son carré.` : `Pour le disque entier, on multiplie $\\pi$ par $${r} \\times ${r}$. Partage ensuite cette aire en $${part}$.`,
solution: cas === 0 ? `$$\\mathcal{A} = \\pi \\times ${r}^2 = ${coeff}\\pi\\text{ cm}^2$$` : cas < 3 ? `${cas === 2 ? `Le périmètre est égal à $\\pi \\times D$ : le diamètre mesure $${donne}$ cm. ` : ''}Le rayon est la moitié du diamètre : $${donne} \\div 2 = ${r}$ cm.\n$$\\mathcal{A} = \\pi \\times ${r}^2 = ${coeff}\\pi\\text{ cm}^2$$` : `L'aire du disque entier est $\\pi \\times ${r}^2 = ${r * r}\\pi$ cm².\nOn partage cette aire en $${part}$ : $${r * r} \\div ${part} = ${coeff}$. L'aire cherchée est $${coeff}\\pi$ cm².`,
fautes: l.filter(([x], i) => Number.isInteger(x) && x !== coeff && l.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: String(x), m })).concat([[Math.PI, 1], [Math.PI, 2], [3.14, 2]].map(([p, k]) => ({ a: String(Math.round(p * coeff * 10 ** k) / 10 ** k).replace('.', ','), m: 'C\'est une valeur approchée de l\'aire. On demande seulement le nombre qui multiplie $\\pi$.' }))),
_v: { k: '5G6.disque' }
};
} else if (subType === 'circle_perim_r') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G6', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G6.lu', f: 1 } });
const f = this.randInt(0, 5), r = this.randInt(3, 24, [4]) / 2, T = "Périmètre exact d'un cercle (Rayon)", K = 'Donner la réponse sous la forme $k\\pi$ cm (saisir uniquement le nombre $k$).';
if (f < 3) return fin(T, 2 * r, f < 2 ? `Calculer la valeur exacte du périmètre d'un cercle de rayon $R = ${N(r)}\\text{ cm}$.\n${K}` : `On trace un cercle avec un compas. L'écart entre la pointe et le crayon est de $${N(r)}$ cm.\n**Quel est le périmètre exact de ce cercle ?** ${K}`,
'Le périmètre d\'un cercle est le produit de $\\pi$ par le diamètre. Que donne l\'énoncé ?', `Le nombre qui multiplie $\\pi$ est le diamètre. Le rayon mesure $${N(r)}$ cm.`, `Le diamètre mesure $2 \\times ${N(r)} = ${N(2 * r)}$ cm.\nLe périmètre exact est $\\pi \\times ${N(2 * r)} = ${N(2 * r)}\\pi$ cm.`,
[[r * r, 'C\'est le nombre qui sert pour l\'aire du disque. Le périmètre est une longueur : il n\'y a pas de carré.'], [r, 'Tu as multiplié $\\pi$ par le rayon. Pour le tour complet, il faut le diamètre.'], [4 * r, 'Le diamètre est le double du rayon. Ne double qu\'une seule fois.']]);
if (f < 5) {
const n = this.randInt(2, 8), quoi = this.randChoice(['Une roue de vélo', 'Une roue de brouette', 'Un cerceau']), rr = quoi === 'Une roue de vélo' ? 5 * this.randInt(5, 7) : quoi === 'Un cerceau' ? 5 * this.randInt(6, 9) : 5 * this.randInt(3, 4);
return fin(T, 2 * rr * n, `${quoi} de $${rr}$ cm de rayon roule sans glisser. ${/^Une/.test(quoi) ? 'Elle' : 'Il'} fait exactement $${n}$ tours.\n**Quelle est la distance exacte parcourue ?** ${K}`,
'À chaque tour, la distance parcourue est égale au périmètre du cercle.', `Calcule le périmètre du cercle avec $\\pi$, puis compte les $${n}$ tours.`, `Un tour mesure $2 \\times \\pi \\times ${rr} = ${2 * rr}\\pi$ cm.\nPour $${n}$ tours : $${n} \\times ${2 * rr}\\pi = ${N(2 * rr * n)}\\pi$ cm.`,
[[2 * rr, 'C\'est la distance pour un seul tour. Combien de tours fait-on ?'], [rr * n, 'Tu as multiplié $\\pi$ par le rayon. Pour un tour complet, il faut le diamètre.'], [rr * rr * n, 'Le carré du rayon sert pour l\'aire du disque. Une distance se calcule avec le périmètre.']]);
}
return fin(T, r, `Un cercle a un périmètre égal à $${N(2 * r)}\\pi$ cm.\n**Quel est son rayon (en cm) ?**`, 'Le périmètre d\'un cercle est le produit de $\\pi$ par le diamètre.', 'Compare le périmètre donné à cette formule : tu lis le diamètre. Que vaut alors le rayon ?', `Le périmètre est $\\pi \\times D = ${N(2 * r)}\\pi$ : le diamètre mesure $${N(2 * r)}$ cm.\nLe rayon est la moitié du diamètre : $${N(2 * r)} \\div 2 = ${N(r)}$ cm.`,
[[2 * r, 'C\'est le diamètre du cercle. On demande son rayon.'], [4 * r, 'Tu as multiplié par $2$. Le rayon est plus petit que le diamètre.'], [r / 2, 'Tu as divisé par $4$. Le nombre placé devant $\\pi$ est le diamètre.']]);
} else if (subType === 'volume_cylindre') {
const r = this.randInt(3, 7);
const h = this.randInt(8, 15);
const coeff = r * r * h;
return {
chapterId: '5G6',
tier: 3,
title: "Volume exact d'un cylindre de révolution",
statement: `Calculer le volume exact d'un cylindre de révolution de rayon $R = ${r}\\text{ cm}$ et de hauteur $h = ${h}\\text{ cm}$.\nDonner la réponse sous la forme $k\\pi\\text{ cm}^3$ (saisir uniquement le nombre $k$).`,
type: "exact",
answer: String(coeff),
hint1: "Formule : $V = \\pi \\times R^2 \\times h$. Calcule $R^2 \\times h$.",
solution: `$$V = \\pi \\times ${r}^2 \\times ${h} = \\pi \\times ${r * r} \\times ${h} = ${coeff}\\pi\\text{ cm}^3$$`
};
} else if (subType === 'conversion_volume') {
const isLitreToDm3 = Math.random() < 0.5;
if (isLitreToDm3) {
const N = (x) => this._h5_n(x), f = this.randInt(0, 5), val = this.randInt(0, 1) ? this.randInt(2, 60) : this.randInt(11, 95) / 10;
const [de, u, vers, w, k, quoi] = [
[val, '\\text{ dm}^3', 'litres', '\\text{ L}', 1, 'Une boîte a un volume de'],
[val, '\\text{ L}', 'dm³', '\\text{ dm}^3', 1, 'Un bidon contient'],
[val, '\\text{ dm}^3', 'mL', '\\text{ mL}', 1000, 'Un vase a un volume de'],
[val * 100, '\\text{ mL}', 'dm³', '\\text{ dm}^3', 0.001, 'Un flacon contient'],
[val * 100, '\\text{ cm}^3', 'litres', '\\text{ L}', 0.001, 'Une brique a un volume de'],
[val, '\\text{ L}', 'cm³', '\\text{ cm}^3', 1000, 'Un arrosoir contient']
][f];
const a = Math.round(de * 10) / 10, r = Math.round(a * k * 1e4) / 1e4;
return {
chapterId: '5G6',
tier: 3,
title: "Conversion de volume : dm³ et Litres",
statement: `${quoi} $${N(a)}${u}$.\n**Combien cela fait-il de ${vers} ?**`,
type: "exact",
answer: this._h5_a(r),
hint1: "Rappel fondamental : $1\\text{ dm}^3 = 1\\text{ L}$, et $1\\text{ cm}^3 = 1\\text{ mL}$.",
hint2: k === 1 ? 'Ces deux unités mesurent-elles le même volume ?' : `Il faut $1\\,000$ petites unités pour faire la grande. La réponse doit-elle être un nombre plus grand ou plus petit que $${N(a)}$ ?`,
solution: k === 1 ? `Comme $1\\text{ dm}^3 = 1\\text{ L}$, alors $${N(a)}${u} = ${N(r)}${w}$.` : `$1\\text{ dm}^3 = 1\\text{ L} = 1\\,000\\text{ mL} = 1\\,000\\text{ cm}^3$, donc $${N(a)}${u} = ${N(a)} ${k > 1 ? '\\times' : '\\div'} 1\\,000${w} = ${N(r)}${w}$.`
};
} else {
const N = (x) => this._h5_n(x), m3 = this.randInt(0, 1) ? this.randInt(2, 20) : this.randInt(2, 99) / 10, L = Math.round(m3 * 1000), versL = this.randInt(0, 2) > 0;
const quoi = this.randChoice(m3 < 10 ? ['Un réservoir', 'Une citerne', 'Un bassin'] : ['Une petite piscine', 'Un camion-citerne', 'Une grande cuve']);
return {
chapterId: '5G6',
tier: 3,
title: "Conversion de volume : m³ en Litres",
statement: versL ? `${quoi} a une contenance de $${N(m3)}\\text{ m}^3$.\n**Combien de litres ($\\text{L}$) cela représente-t-il ?**` : `${quoi} a une contenance de $${N(L)}$ litres.\n**Combien de mètres cubes ($\\text{m}^3$) cela représente-t-il ?**`,
type: "exact",
answer: this._h5_a(versL ? L : m3),
hint1: "Rappel : $1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L}$.",
hint2: 'Un mètre cube est bien plus grand qu\'un litre. Le nombre cherché est-il plus grand ou plus petit que celui de l\'énoncé ?',
solution: versL ? `$$${N(m3)}\\text{ m}^3 = ${N(m3)} \\times 1\\,000\\text{ L} = ${N(L)}\\text{ L}$$` : `$$${N(L)}\\text{ L} = ${N(L)} \\div 1\\,000\\text{ m}^3 = ${N(m3)}\\text{ m}^3$$`
};
}
} else {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G6', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G6.lu', f: 1 } });
const f = this.randInt(0, 7), d = this.randInt(9, 36) / 2, T = "Périmètre exact d'un cercle (Diamètre)", K = 'Donner la réponse sous la forme $k\\pi$ cm (saisir uniquement le nombre $k$).';
const LONG = 'Le périmètre d\'un cercle est le produit de $\\pi$ par le diamètre.', AIRE = 'C\'est le nombre qui sert pour l\'aire du disque. Ici, on cherche une longueur.';
if (f < 2) return fin(T, d, `Calculer la valeur exacte du périmètre d'un cercle de diamètre $D = ${N(d)}\\text{ cm}$.\n${K}`, LONG, 'L\'énoncé donne-t-il le rayon ou le diamètre ? Relis la formule avant de calculer.', `$$\\mathcal{P} = \\pi \\times ${N(d)} = ${N(d)}\\pi\\text{ cm}$$`,
[[2 * d, 'C\'est ce qu\'on obtient en doublant le diamètre. C\'est le rayon que l\'on double pour obtenir le diamètre.'], [d / 2, 'C\'est le rayon. Le périmètre s\'obtient en multipliant $\\pi$ par le diamètre.'], [d * d / 4, AIRE]]);
if (f < 4) {
const [quoi, D, il] = this.randChoice([['Une roue de trottinette', [18, 20, 23], 'Elle'], ['Une roue de vélo', [50, 60, 65, 70], 'Elle'], ['Un rouleau à peinture', [5, 7, 8], 'Il'], ['Une pièce de monnaie', [2, 2.5], 'Elle']]), x = this.randChoice(D), n = this.randInt(3, 8);
return fin(T, x * n, `${quoi} de $${N(x)}$ cm de diamètre roule sans glisser. ${il} fait exactement $${n}$ tours.\n**Quelle est la distance exacte parcourue ?** ${K}`, 'À chaque tour, la distance parcourue est égale au périmètre du cercle.', `Calcule le périmètre du cercle avec $\\pi$, puis compte les $${n}$ tours.`, `Un tour mesure $\\pi \\times ${N(x)} = ${N(x)}\\pi$ cm.\nPour $${n}$ tours : $${n} \\times ${N(x)}\\pi = ${N(x * n)}\\pi$ cm.`,
[[x, 'C\'est la distance pour un seul tour. Combien de tours fait-on ?'], [2 * x * n, 'Tu as doublé le diamètre. C\'est le rayon que l\'on double, et l\'énoncé donne le diamètre.'], [x * n / 2, 'Tu as utilisé le rayon. Le périmètre s\'obtient en multipliant $\\pi$ par le diamètre.']]);
}
if (f < 6) return fin(T, d, `Un demi-cercle a pour diamètre $${N(2 * d)}$ cm. On mesure seulement la ligne courbe, sans le diamètre.\n**Quelle est la longueur exacte de cette ligne ?** ${K}`, LONG, 'Calcule le périmètre du cercle entier. Quelle partie du cercle garde-t-on ?', `Le cercle entier a un périmètre de $${N(2 * d)}\\pi$ cm.\nLe demi-cercle en est la moitié : $${N(2 * d)}\\pi \\div 2 = ${N(d)}\\pi$ cm.`,
[[2 * d, 'C\'est le nombre qui convient pour le cercle entier. On demande la moitié du tour.'], [d / 2, 'Tu as divisé deux fois par $2$. L\'énoncé donne le diamètre, et on garde la moitié du cercle.'], [d * d, AIRE], [4 * d, 'Tu as doublé le diamètre. C\'est le rayon que l\'on double.']]);
return fin(T, d, `Le tour d'un disque mesure exactement $${N(d)}\\pi$ cm. On trace un segment qui passe par le centre et joint deux points du cercle.\n**Quelle est la longueur de ce segment (en cm) ?**`, LONG, 'La longueur cherchée est un diamètre. Compare le périmètre donné à la formule.', `Le périmètre est $\\pi \\times D = ${N(d)}\\pi$ : le diamètre mesure $${N(d)}$ cm.`,
[[d / 2, 'C\'est le rayon. Le segment va d\'un bord à l\'autre du disque.'], [2 * d, 'Tu as multiplié par $2$. Le nombre placé devant $\\pi$, est-ce le rayon ou le diamètre ?']]);
}
} else {
const L = this.randInt(12, 18);
const l = this.randInt(8, 12);
const aCoin = this.randInt(3, 6);
const bCoin = this.randChoice([2, 4, 6]);
const aireRect = L * l;
const aireCoin = (aCoin * bCoin) / 2;
const aireRestante = aireRect - aireCoin;
return {
chapterId: '5G6',
tier: 4,
title: "Défi : Aire d'une surface complexe par soustraction",
statement: `Une plaque métallique a la forme d'un rectangle de dimensions $L = ${L}\\text{ cm}$ et $l = ${l}\\text{ cm}$.\nOn découpe à l'un de ses angles un coin triangulaire rectangle dont les côtés de l'angle droit mesurent $${aCoin}\\text{ cm}$ et $${bCoin}\\text{ cm}$.\n\n**Calculer l'aire restante de la plaque métallique en $\\text{cm}^2$.**`,
type: "exact",
answer: String(aireRestante),
hint1: `Quelle est l'aire de la plaque avant la découpe ? Et quelle est la forme du morceau enlevé ?`,
solution: `1. Aire du rectangle initial :\n$$\\mathcal{A}_{\\text{rectangle}} = ${L} \\times ${l} = ${aireRect}\\text{ cm}^2$$\n2. Aire du triangle découpé :\n$$\\mathcal{A}_{\\text{triangle}} = \\frac{${aCoin} \\times ${bCoin}}{2} = ${aireCoin}\\text{ cm}^2$$\n3. Aire finale restante :\n$$\\mathcal{A}_{\\text{restante}} = ${aireRect} - ${aireCoin} = ${aireRestante}\\text{ cm}^2$$`
};
}
},
_h5_cfg5G6() {
const VOL = "**Volumes** : pavé droit $V = L \\times \\ell \\times h$ ; prisme droit $V = \\mathcal{B} \\times h$ ($\\mathcal{B}$ = aire d'une base) ; cylindre de révolution $V = \\pi \\times r^2 \\times h$.";
const CONV = "**Conversions** : $1\\text{ m}^3 = 1\\,000\\text{ dm}^3$, $1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$ ; $1\\text{ dm}^3 = 1\\text{ L}$ et $1\\text{ cm}^3 = 1\\text{ mL}$.";
const CER = "**Cercle et disque** : périmètre du cercle $\\mathcal{P} = 2 \\times \\pi \\times r = \\pi \\times D$ ; aire du disque $\\mathcal{A} = \\pi \\times r^2$.";
return {
old: [2, 2, 3, 1],
ban: /Périmètre d'un rectangle|Aire d'un carré|Aire d'un rectangle|Périmètre d'un carré|Largeur d'un rectangle|Côté d'un carré/,
h1: [
[/Faces latérales/, "Compte les côtés du polygone de base : chaque côté porte une face latérale."],
[/Volume d'un pavé/, "Multiplie les trois dimensions du pavé."],
[/Aire d'un triangle rectangle/, "Les côtés de l'angle droit sont une base et la hauteur associée : n'oublie pas de diviser par 2."],
[/Volume d'un prisme/, "Multiplie l'aire de la base par la hauteur du prisme."],
[/Aire d'un triangle \(Base/, "Multiplie la base par la hauteur, puis divise par 2."],
[/Périmètre exact d'un cercle \(Rayon\)/, "Le périmètre vaut 2 fois π fois le rayon : calcule le nombre qui multiplie π."],
[/Périmètre exact d'un cercle \(Diamètre\)/, "Le périmètre vaut π fois le diamètre."],
[/Aire exacte d'un disque/, "Élève le rayon au carré : c'est le nombre qui multiplie π."],
[/Volume exact d'un cylindre/, "Calcule l'aire de la base (un disque), puis multiplie par la hauteur ; garde π dans l'écriture."],
[/m³ en Litres/, "Passe par les décimètres cubes : un litre est un décimètre cube."],
[/dm³ et Litres/, "Un litre et un décimètre cube représentent le même volume."],
[/surface complexe/, "Calcule l'aire du rectangle entier, puis retire l'aire du coin découpé."]
],
h2: [
[/Conversion|Litres/, CONV],
[/cercle|disque/, CER],
[/Aire d'un triangle|surface/, "**Aire d'un triangle** : $\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$ ; aire du rectangle : $L \\times \\ell$."],
[/Faces latérales/, "**Prisme droit** : deux bases superposables (polygones) et des faces latérales rectangulaires, une par côté de la base."]
],
h2def: [VOL, VOL, VOL, VOL],
f: {
1: ['elements_prisme', 'conv_simple', 'reconnaitre_solide', 'aire_disque_exact', 'aire_disque_formule', 'persp_reconnaitre', 'persp_regles'],
2: ['prisme_tri_volume', 'conv_vol', 'patron_prisme', 'aire_disque_diam', 'persp_fuyante', 'persp_completer'],
3: ['cylindre_arrondi', 'capacite_pave', 'patron_cylindre', 'aire_couronne', 'rayon_depuis_aire', 'persp_volume'],
4: ['remplissage', 'hauteur_prisme', 'comparaison_volumes']
}
};
},
_h5_perspPave(L, H, dx, dy, s) {
const v = p => [p[0] + s * dx, p[1] + dy], F = [[0, 0], [L, 0], [L, H], [0, H]];
return {
pts: F.concat(F.map(v)), av: [0, 1, 2, 3], cache: s > 0 ? 4 : 5,
ar: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]
};
},
_h5_perspPaveProp(L, H, d, s) {
const e = Math.min(150 / L, 110 / H);
return this._h5_perspPave(Math.round(L * e), Math.round(H * e), d, d, s);
},
_h5_perspPrisme(b, c, h, dx, dy, s) {
const v = p => [p[0] + s * dx, p[1] + dy], F = [[0, 0], [b, 0], [c, h]];
return {
pts: F.concat(F.map(v)), av: [0, 1, 2], cache: s > 0 ? 3 : 4,
ar: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]]
};
},
_h5_perspFig(S, o = {}) {
const m = o.noms ? 22 : 10, xs = S.pts.map(p => p[0]), ys = S.pts.map(p => p[1]);
const x0 = Math.min(...xs), y1 = Math.max(...ys);
const W = Math.ceil(Math.max(...xs) - x0 + 2 * m), H = Math.ceil(y1 - Math.min(...ys) + 2 * m);
const P = S.pts.map(p => [p[0] - x0 + m, y1 - p[1] + m]);
let inner = `<polygon points="${S.av.map(i => P[i][0].toFixed(1) + ',' + P[i][1].toFixed(1)).join(' ')}" fill="rgba(37, 99, 235, 0.13)"/>`;
for (const [i, j] of S.ar) {
const hid = i === S.cache || j === S.cache;
if (hid && o.cachees === false) continue;
inner += this._h5_ln(P[i][0], P[i][1], P[j][0], P[j][1], hid ? { stroke: 'var(--text-muted, #64748b)', w: 1.3, dash: '4 3' } : { w: 1.7 });
}
if (o.noms) {
P.forEach((p, i) => {
const A = S.ar.filter(e => e.includes(i)).map(e => { const q = P[e[0] === i ? e[1] : e[0]]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }).sort((u, v) => u - v);
let dir = 0, ouv = -1;
A.forEach((x, n) => { const y = n + 1 < A.length ? A[n + 1] : A[0] + 2 * Math.PI; if (i === S.cache ? (x < Math.PI / 2 && Math.PI / 2 < y) : y - x > ouv + 1e-6) { ouv = y - x; dir = (x + y) / 2; } });
if (i === S.cache) inner += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2" fill="var(--text-main, #334155)"/>`;
inner += this._h5_tx(p[0] + Math.cos(dir) * 12, p[1] + Math.sin(dir) * 12 + 4, o.noms[i], { size: 12 });
});
}
return this._h5_svg(W, H, inner, Math.min(300, W * 2));
},
_h5_perspCylD(r, ry, h) {
const m = 8, W = 2 * r + 2 * m, H = h + 2 * ry + 2 * m, cx = W / 2, t = m + ry, b = t + h, I = 'var(--text-main, #334155)';
return this._h5_svg(W, H, `<ellipse cx="${cx}" cy="${t}" rx="${r}" ry="${ry}" fill="rgba(37, 99, 235, 0.13)" stroke="${I}" stroke-width="1.7"/>`
+ this._h5_ln(cx - r, t, cx - r, b, { w: 1.7 }) + this._h5_ln(cx + r, t, cx + r, b, { w: 1.7 })
+ `<path d="M ${cx - r} ${b} A ${r} ${ry} 0 0 0 ${cx + r} ${b}" fill="none" stroke="${I}" stroke-width="1.7"/>`
+ `<path d="M ${cx - r} ${b} A ${r} ${ry} 0 0 1 ${cx + r} ${b}" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="4 3"/>`, 200);
},
_h5_perspCylC(r, dx, dy, s) {
const m = 8, vx = s * dx, minX = Math.min(0, vx) - r, maxX = Math.max(0, vx) + r;
const W = Math.ceil(maxX - minX + 2 * m), H = Math.ceil(2 * r + dy + 2 * m), f = z => z.toFixed(1);
const c = [m - minX, m + dy + r], c2 = [c[0] + vx, c[1] - dy], L = Math.hypot(dx, dy), ux = vx / L, uy = -dy / L, nx = -uy, ny = ux;
const T1 = [c[0] + r * nx, c[1] + r * ny], T2 = [c[0] - r * nx, c[1] - r * ny];
const U1 = [c2[0] + r * nx, c2[1] + r * ny], U2 = [c2[0] - r * nx, c2[1] - r * ny], far = [c2[0] + r * ux, c2[1] + r * uy];
const sw = (far[0] - U2[0]) * (U1[1] - far[1]) - (far[1] - U2[1]) * (U1[0] - far[0]) > 0 ? 1 : 0, I = 'var(--text-main, #334155)';
return this._h5_svg(W, H, `<path d="M ${f(U1[0])} ${f(U1[1])} A ${r} ${r} 0 0 ${sw} ${f(U2[0])} ${f(U2[1])}" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="4 3"/>`
+ `<path d="M ${f(U2[0])} ${f(U2[1])} A ${r} ${r} 0 0 ${sw} ${f(U1[0])} ${f(U1[1])}" fill="none" stroke="${I}" stroke-width="1.7"/>`
+ this._h5_ln(T1[0], T1[1], U1[0], U1[1], { w: 1.7 }) + this._h5_ln(T2[0], T2[1], U2[0], U2[1], { w: 1.7 })
+ `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${r}" fill="rgba(37, 99, 235, 0.13)" stroke="${I}" stroke-width="1.7"/>`, 240);
},
_h5_gen5G6(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const CONV = "**Conversions** : $1\\text{ m}^3 = 1\\,000\\text{ dm}^3$, $1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$ ; $1\\text{ dm}^3 = 1\\text{ L}$ et $1\\text{ cm}^3 = 1\\text{ mL}$.";
const VP = "**Volume du prisme droit** : $V = \\mathcal{B} \\times h$, où $\\mathcal{B}$ est l'aire d'une base et $h$ la hauteur du prisme.";
const VC = "**Volume du cylindre de révolution** : $V = \\pi \\times r^2 \\times h$ (aire du disque de base × hauteur).";
if (fam === 'aire_disque_exact') {
const C = this.randChoice([['un disque', 'cm', 3, 12], ['une table ronde', 'dm', 4, 9], ['une assiette', 'cm', 9, 14], ['un bassin circulaire', 'm', 3, 8], ['un rond-point', 'm', 8, 15]]);
const r = R(C[2], C[3]), u = C[1], n = r * r;
return this._h5_q({
title: 'Aire d\'un disque (valeur exacte)',
statement: `Calculer la valeur exacte de l'aire d'${C[0]} de rayon $${r}$ ${u}.\nDonner la réponse sous la forme $n\\pi$ ${u}² (saisir uniquement le nombre $n$).`,
answer: String(n),
hint1: 'Applique la formule de l\'aire du disque : seul le rayon est élevé au carré.',
hint2: `**Aire du disque** : $\\mathcal{A} = \\pi \\times R^2$. Ici, $\\mathcal{A} = \\pi \\times ${r}^2$ : il reste à calculer le carré du rayon.`,
solution: `$\\mathcal{A} = \\pi \\times ${r}^2 = ${n}\\pi$ ${u}².\n**Conclusion** : $n = ${n}$.`,
_v: { k: '5G6.dA', r }
});
}
if (fam === 'aire_disque_formule') {
const r = R(3, 12), ctx = this.randChoice([0, 1]), u = ctx ? 'm' : this.randChoice(['cm', 'm']), aire = this.randChoice([true, true, false]);
const OA = `$\\pi \\times ${r}^2$`, OP = `$2 \\times \\pi \\times ${r}$`, OD = [`$\\pi \\times ${r}$`, `$(\\pi \\times ${r})^2$`];
const Q = aire
? [`Un disque a pour rayon $${r}$ ${u}.\n**Quelle expression donne son aire ?**`, `Une pelouse circulaire a pour rayon $${r}$ ${u}.\n**Quelle expression donne la surface de gazon à semer ?**`][ctx]
: [`Un cercle a pour rayon $${r}$ ${u}.\n**Quelle expression donne son périmètre ?**`, `Une pelouse circulaire a pour rayon $${r}$ ${u}.\n**Quelle expression donne la longueur de la clôture qui en fait le tour ?**`][ctx];
return this._h5_mcq({
title: aire ? 'Aire d\'un disque : quelle expression ?' : 'Périmètre ou aire : quelle expression ?',
statement: Q,
hint1: 'Demande-toi si l\'on cherche une surface (une aire) ou une longueur (un périmètre).',
hint2: aire ? '**Aire du disque** : on multiplie $\\pi$ par le carré du rayon.' : '**Périmètre du cercle** : on multiplie le diamètre (le double du rayon) par $\\pi$.',
solution: aire
? `On cherche une aire : $\\mathcal{A} = \\pi \\times R^2$, ici ${OA}.\nL'expression ${OP} donnerait le périmètre du cercle, qui est une longueur.`
: `On cherche une longueur : $\\mathcal{P} = 2 \\times \\pi \\times R$, ici ${OP}.\nL'expression ${OA} donnerait l'aire du disque, qui est une surface.`,
_v: { k: '5G6.dF', r, aire }
}, aire ? OA : OP, this.shuffle([aire ? OP : OA, ...OD]));
}
if (fam === 'aire_disque_diam') {
const C = this.randChoice([['un disque', 'cm', 6, 30], ['une pizza', 'cm', 24, 36], ['un tapis rond', 'dm', 8, 24], ['un bassin circulaire', 'm', 6, 16], ['une table ronde', 'dm', 8, 16], ['un couvercle rond', 'cm', 8, 28], ['une nappe ronde', 'dm', 12, 24]]);
const mode = this.randChoice(['exact_d', 'arr_r', 'arr_d']), u = C[1];
let d = R(C[2], C[3]);
if (mode !== 'arr_d' && d % 2) d += 1;
const r = d / 2, A = Math.PI * r * r, A1 = Math.round(A * 10) / 10, n = r * r;
if (mode === 'exact_d') {
const f = this.randChoice([0, 0, 1, 2]), forme = (w) => `\nDonner la réponse sous la forme $n\\pi$ ${w}² (saisir uniquement le nombre $n$).`, titre = 'Aire d\'un disque connaissant son diamètre';
if (f === 2) {
const [quoi, w, D] = this.randChoice([['Une fenêtre', 'dm', [12, 16, 20]], ['Un massif de fleurs', 'm', [12, 16, 20]], ['Un tapis', 'dm', [12, 16, 20]], ['Un vitrail', 'dm', [12, 16, 20, 24, 28]], ['Un éventail ouvert', 'cm', [36, 40, 44, 48]]]), e = this.randChoice(D), k = e / 2, m = k * k / 2;
return this._h5_q({
title: titre,
statement: `${quoi} a la forme d'un demi-disque de diamètre $${e}$ ${w}.\n**Calculer la valeur exacte de son aire.**${forme(w)}`,
answer: String(m),
hint1: 'Imagine d\'abord le disque entier. Quel est son rayon ?',
hint2: `**Aire du disque entier** : $\\mathcal{A} = \\pi \\times R^2$. Ici, $R = ${e} \\div 2$. Quelle part du disque veut-on ?`,
solution: `**Étape 1** : $R = ${e} \\div 2 = ${k}$ ${w}.\n**Étape 2** : l'aire du disque entier est $\\pi \\times ${k}^2 = ${k * k}\\pi$ ${w}².\n**Étape 3** : un demi-disque en est la moitié : $${k * k} \\div 2 = ${m}$.\n**Conclusion** : l'aire est $${m}\\pi$ ${w}², donc $n = ${m}$.`,
fautes: [[k * k, 'C\'est l\'aire du disque entier. Relis la forme décrite par l\'énoncé.'], [e * e / 2, 'Tu as utilisé le diamètre à la place du rayon. Dans l\'aire d\'un disque, c\'est le rayon qui est au carré.'], [e * e, 'Tu as utilisé le diamètre à la place du rayon, et l\'aire d\'un disque entier. Relis l\'énoncé.'], [k, 'C\'est ce qu\'on obtient avec le rayon, sans calculer son carré.'], [e, 'C\'est la donnée de l\'énoncé, le diamètre. Commence par calculer le rayon.']].map(([x, m]) => ({ a: String(x), m })),
_v: { k: '5G6.dD' }
});
}
const faux = this.randChoice([d * d, d, d * d / 2]);
return this._h5_q({
title: titre,
statement: f ? `Pour l'aire d'${C[0]} de diamètre $${d}$ ${u}, ${this.randChoice(['Nino', 'Salomé', 'Adam', 'Lina'])} trouve $${N(faux)}\\pi$ ${u}². Ce résultat est faux.\n**Quelle est la valeur exacte de cette aire ?**${forme(u)}` : `Calculer la valeur exacte de l'aire d'${C[0]} de diamètre $${d}$ ${u}.${forme(u)}`,
answer: String(n),
hint1: 'Le diamètre est le double du rayon : commence par calculer le rayon.',
hint2: `**Aire du disque** : $\\mathcal{A} = \\pi \\times R^2$. Ici, $R = ${d} \\div 2$.`,
solution: `**Étape 1** : $R = ${d} \\div 2 = ${r}$ ${u}.\n**Étape 2** : $\\mathcal{A} = \\pi \\times ${r}^2 = ${n}\\pi$ ${u}².\n**Conclusion** : $n = ${n}$.${f ? `\nLe résultat faux vient ${faux === d ? `du double du rayon, $2 \\times ${r}$, calculé à la place de son carré` : faux === d * d ? `du diamètre, utilisé à la place du rayon : $${d}^2 = ${N(faux)}$` : `du carré du diamètre, partagé en deux : $${d}^2 \\div 2 = ${N(faux)}$. Il faut partager le diamètre en deux avant de calculer le carré`}.` : ''}`,
_v: { k: '5G6.dD' }
});
}
return this._h5_q({
title: 'Aire d\'un disque (valeur approchée)',
statement: mode === 'arr_r'
? `Calculer l'aire d'${C[0]} de rayon $${r}$ ${u}, arrondie au dixième de ${u}².`
: `Calculer l'aire d'${C[0]} de diamètre $${d}$ ${u}, arrondie au dixième de ${u}².`,
answer: this._h5_a(A1),
hint1: mode === 'arr_r' ? 'Applique la formule de l\'aire du disque avec la touche π de la calculatrice, et n\'arrondis qu\'à la fin.' : 'Calcule d\'abord le rayon (la moitié du diamètre), puis applique la formule de l\'aire du disque ; n\'arrondis qu\'à la fin.',
hint2: mode === 'arr_r' ? `Ici, $\\mathcal{A} = \\pi \\times ${r}^2$ : utilise la touche π, puis arrondis au dixième.` : `Ici, $R = ${d} \\div 2$ et $\\mathcal{A} = \\pi \\times R^2$.`,
solution: `${mode === 'arr_d' ? `**Étape 1** : $R = ${d} \\div 2 = ${N(r)}$ ${u}.\n**Étape 2** : ` : ''}$\\mathcal{A} = \\pi \\times ${N(r)}^2 = ${N(n)}\\pi$ ${u}², soit environ $${N(Math.round(A * 1000) / 1000)}$ ${u}².\n**Conclusion** : $\\mathcal{A} \\approx ${N(A1)}$ ${u}² au dixième près.`,
_v: { k: '5G6.dD', mode, d }
});
}
if (fam === 'aire_couronne') {
const r1 = R(2, 8), r2 = r1 + R(1, 6), n = r2 * r2 - r1 * r1, RG = 58, RP = Math.round(RG * r1 / r2), cx = 80, cy = 75;
const anneau = (q) => `M ${cx - q} ${cy} a ${q} ${q} 0 1 0 ${2 * q} 0 a ${q} ${q} 0 1 0 ${-2 * q} 0 Z`;
const fig = this._h5_svg(160, 166, `<path fill-rule="evenodd" d="${anneau(RG)} ${anneau(RP)}" fill="rgba(37, 99, 235, 0.18)" stroke="var(--text-main, #334155)" stroke-width="1.7"/>`
+ this._h5_ln(cx, cy, cx + RG, cy, { stroke: '#dc2626', w: 1.6 }) + this._h5_ln(cx, cy, cx, cy - RP, { stroke: '#059669', w: 1.6 })
+ this._h5_tx(cx - 6, 157, `rayon ${r2} cm`, { fill: '#dc2626', size: 11, anchor: 'end' }) + this._h5_tx(cx + 6, 157, `rayon ${r1} cm`, { fill: '#059669', size: 11, anchor: 'start' }), 200);
return this._h5_q({
title: 'Aire d\'un anneau',
statement: `La zone coloriée est un anneau limité par deux cercles de même centre, de rayons $${r1}$ cm et $${r2}$ cm.\n**Calculer la valeur exacte de l'aire de cet anneau.** Donner la réponse sous la forme $n\\pi$ cm² (saisir uniquement le nombre $n$).\n${fig}`,
answer: String(n),
hint1: 'L\'aire de l\'anneau est l\'aire du grand disque moins celle du petit disque.',
hint2: `Grand disque : $\\pi \\times ${r2}^2$ ; petit disque : $\\pi \\times ${r1}^2$. Soustrais les nombres qui multiplient $\\pi$.`,
solution: `**Étape 1** : grand disque : $\\pi \\times ${r2}^2 = ${r2 * r2}\\pi$ cm².\n**Étape 2** : petit disque : $\\pi \\times ${r1}^2 = ${r1 * r1}\\pi$ cm².\n**Étape 3** : anneau : $${r2 * r2}\\pi - ${r1 * r1}\\pi = ${n}\\pi$ cm².\n**Conclusion** : $n = ${n}$.`,
_v: { k: '5G6.cou', r1, r2 }
});
}
if (fam === 'rayon_depuis_aire') {
const fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G6', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G6.lu', f: 1 } });
const f = R(0, 6), part = f < 4 ? 1 : f === 4 ? 2 : f === 5 ? 4 : 0, r = part === 1 ? this.randChoice([1.5, 2.5, 3, 5, 6, 7, 8, 9, 10, 11, 12, 20]) : part ? 2 * R(3, 10, [4]) : R(5, 24) / 2;
const rayon = R(0, 2) > 0, v = rayon ? r : 2 * r, n = part ? r * r / part : 2 * r, u = this.randChoice(['cm', 'm']), nom = ['', 'Un disque', 'Un demi-disque', '', 'Un quart de disque'][part], quoi = rayon ? 'le rayon' : 'le diamètre', carre = N(r * r);
if (!part) return fin(`Retrouver ${quoi} d'un disque`, v, `Le périmètre d'un disque mesure exactement $${N(n)}\\pi$ ${u}.\n**Quel est ${rayon ? 'son rayon' : 'son diamètre'} (en ${u}) ?**`, 'L\'énoncé donne un périmètre, pas une aire. Quelle formule relie le périmètre et le diamètre ?', `Le périmètre est le produit de $\\pi$ par le diamètre.${rayon ? ' Pense ensuite au lien entre le diamètre et le rayon.' : ' Compare avec le périmètre donné.'}`,
`Le périmètre est $\\pi \\times D = ${N(n)}\\pi$, donc $D = ${N(n)}$ ${u}.${rayon ? `\nLe rayon est la moitié du diamètre : $${N(n)} \\div 2 = ${N(r)}$ ${u}.` : ''}`,
[[rayon ? n : r, rayon ? 'C\'est le diamètre du disque. On demande son rayon.' : 'C\'est le rayon du disque. On demande son diamètre.'], [4 * r, 'Tu as doublé le nombre placé devant $\\pi$. Ce nombre est-il le rayon ou le diamètre ?'], [r / 2, 'Tu as divisé par $4$. Le nombre placé devant $\\pi$ est le diamètre.']]);
return fin(`Retrouver ${quoi} d'un disque`, v, part === 1 ? `Un disque a pour aire $${N(n)}\\pi$ ${u}².\n**Quel est ${rayon ? 'son rayon' : 'son diamètre'} (en ${u}) ?**` : `${nom} a pour aire $${N(n)}\\pi$ ${u}².\n**Quel est ${quoi} du disque entier (en ${u}) ?**`,
part === 1 ? 'Dans l\'aire d\'un disque, le nombre qui multiplie $\\pi$ est le carré du rayon.' : 'Calcule d\'abord l\'aire du disque entier. Le nombre qui multiplie $\\pi$ est alors le carré du rayon.',
`${part === 1 ? `Cherche le nombre positif dont le carré est $${N(n)}$.` : `Le disque entier est formé de ${part === 2 ? 'deux' : 'quatre'} parts comme celle-ci. Cherche ensuite un nombre d'après son carré.`}${rayon ? '' : ' Pense enfin au lien entre le rayon et le diamètre.'}`,
`${part === 1 ? '' : `Le disque entier a pour aire $${part} \\times ${N(n)}\\pi = ${carre}\\pi$ ${u}².\n`}Le carré du rayon est $${carre}$. Comme $${N(r)} \\times ${N(r)} = ${carre}$, le rayon mesure $${N(r)}$ ${u}.${rayon ? '' : `\nLe diamètre mesure $2 \\times ${N(r)} = ${N(v)}$ ${u}.`}`,
[[rayon ? 2 * r : r, rayon ? 'C\'est le diamètre du disque. L\'énoncé demande son rayon.' : 'C\'est le rayon du disque. L\'énoncé demande son diamètre.'], [part > 1 ? r * r : NaN, 'C\'est le carré du rayon. Quel nombre a ce carré ?'], [n, part === 1 ? 'C\'est le carré du rayon. Quel nombre a ce carré ?' : 'Tu as recopié le nombre placé devant $\\pi$. Il correspond à une partie du disque.'], [part === 4 && rayon ? r / 2 : NaN, 'Tu as cherché un nombre d\'après l\'aire du quart de disque. Le carré du rayon se lit sur l\'aire du disque entier.'], [r * r / 2, 'Tu as divisé un carré par $2$. On cherche un nombre qui, multiplié par lui-même, donne ce carré.'], [n / 2, 'Tu as divisé par $2$. On cherche un nombre qui, multiplié par lui-même, donne le carré du rayon.']]);
}
if (fam === 'persp_reconnaitre') {
const s = this.randChoice([1, -1]), sol = this.randChoice(['pave', 'cube', 'prisme', 'cylD', 'cylC']);
let fig, ans, dis, why, h2;
if (sol === 'pave') {
const d = R(24, 38);
fig = this._h5_perspFig(this._h5_perspPave(R(100, 145), R(55, 85), d, d, s));
ans = 'Un pavé droit'; dis = ['Un cube', 'Un prisme droit à base triangulaire', 'Un cylindre de révolution', 'Une pyramide à base rectangulaire'];
why = 'la face avant est un rectangle qui n\'est pas un carré, et le solide a six faces rectangulaires';
h2 = 'Regarde la forme de la face avant : est-ce un carré, un rectangle, un triangle, un disque ?';
} else if (sol === 'cube') {
const c = R(62, 95), d = R(22, 34);
fig = this._h5_perspFig(this._h5_perspPave(c, c, d, d, s));
ans = 'Un cube'; dis = ['Un prisme droit à base triangulaire', 'Une pyramide à base carrée', 'Un cylindre de révolution', 'Un cône de révolution'];
why = 'la face avant est un carré et le solide a six faces';
h2 = 'Regarde la forme de la face avant : est-ce un carré, un triangle, un disque ?';
} else if (sol === 'prisme') {
const h = R(85, 110), b = R(80, Math.min(130, Math.floor(1.3 * h))), c = R(Math.max(15, Math.ceil(b - 0.7 * h)), Math.min(b - 15, Math.floor(0.7 * h))), d = R(30, 40);
fig = this._h5_perspFig(this._h5_perspPrisme(b, c, h, d, d, s));
ans = 'Un prisme droit à base triangulaire'; dis = ['Un pavé droit', 'Une pyramide à base triangulaire', 'Un cylindre de révolution', 'Un cône de révolution'];
why = 'la face avant est un triangle, l\'autre base est le même triangle décalé, et les faces latérales, dessinées comme des parallélogrammes, sont en réalité des rectangles';
h2 = 'Compte les côtés de la face avant, et regarde si les deux triangles ont les mêmes dimensions.';
} else {
const couche = sol === 'cylC';
if (couche) fig = this._h5_perspCylC(R(32, 46), R(35, 58), R(25, 40), s);
else { const r = R(36, 58); fig = this._h5_perspCylD(r, Math.round(r * 0.28), R(70, 115)); }
ans = 'Un cylindre de révolution'; dis = ['Un cône de révolution', 'Un pavé droit', 'Un prisme droit à base triangulaire', 'Une pyramide'];
why = couche ? 'ses deux bases sont des disques superposables, reliés par une surface courbe' : 'ses deux bases, dessinées par des ovales, sont des disques superposables reliés par une surface courbe';
h2 = 'Le solide a-t-il une surface courbe ? Combien de bases possède-t-il ?';
}
return this._h5_mcq({
title: 'Reconnaître un solide en perspective cavalière',
statement: `Le dessin ci-dessous représente un solide en perspective cavalière.\n**Quel est ce solide ?**\n${fig}`,
hint1: 'Observe la face avant, puis cherche s\'il y a une surface courbe et combien de bases possède le solide.',
hint2: h2,
solution: `Sur le dessin, ${why}.\n**Conclusion** : c'est ${ans.charAt(0).toLowerCase() + ans.slice(1)}.`,
_v: { k: '5G6.pR', sol }
}, ans, this.shuffle(dis).slice(0, 3));
}
if (fam === 'persp_regles') {
const F = [
['Comment dessine-t-on les arêtes cachées d\'un solide ?', 'En pointillés', ['En trait plein, comme les autres', 'En trait plus épais', 'On ne les dessine jamais'], 'Il faut que l\'on distingue les arêtes que l\'on ne voit pas de celles que l\'on voit.', 'les arêtes cachées sont en pointillés, les arêtes visibles en trait plein'],
['Comment dessine-t-on la face avant d\'un solide ?', 'En vraie grandeur', ['Réduite de moitié', 'Inclinée', 'En pointillés'], 'Cette face est parallèle à la feuille : rien ne la déforme.', 'la face avant conserve ses longueurs et ses angles'],
['Que peut-on dire des fuyantes sur le dessin ?', 'Elles sont parallèles entre elles', ['Elles sont perpendiculaires entre elles', 'Elles se coupent en un même point', 'Elles ont toutes des longueurs différentes'], 'Les fuyantes représentent des arêtes parallèles du solide.', 'les fuyantes représentent des arêtes parallèles, et le parallélisme est conservé'],
['Par rapport à la longueur réelle de l\'arête, la longueur d\'une fuyante sur le dessin est :', 'Réduite', ['Agrandie', 'Inchangée', 'Doublée'], 'Pense au coefficient, souvent $0{,}5$, que l\'on applique aux fuyantes.', 'on multiplie la longueur réelle par le coefficient de réduction, inférieur à $1$'],
['Deux arêtes parallèles d\'un solide sont représentées par :', 'Deux segments parallèles', ['Deux segments perpendiculaires', 'Deux segments qui se coupent', 'Un seul segment'], 'La perspective cavalière conserve une propriété essentielle des droites.', 'la perspective cavalière conserve le parallélisme'],
['Sur le dessin d\'un cube, quelle figure représente la face avant ?', 'Un carré', ['Un parallélogramme sans angle droit', 'Un triangle', 'Un disque'], 'La face avant n\'est pas déformée.', 'la face avant est en vraie grandeur : c\'est un carré'],
['Sur le dessin d\'un cube, quelle figure représente la face du dessus ?', 'Un parallélogramme', ['Un carré', 'Un triangle', 'Un disque'], 'Deux de ses côtés sont des fuyantes : ils sont inclinés et réduits, mais restent parallèles.', 'ses côtés opposés restent parallèles, mais ses angles ne sont plus droits'],
['On dessine un pavé droit de façon à voir trois de ses faces. Combien d\'arêtes sont en pointillés ?', '3', ['1', '4', '6'], 'Compte les arêtes qui partent du sommet que l\'on ne voit pas.', 'un seul sommet est caché, et trois arêtes en partent'],
['Les bases d\'un cylindre de révolution debout sont représentées par :', 'Des ovales', ['Des cercles en vraie grandeur', 'Des carrés', 'Des triangles'], 'Ces bases sont horizontales : on les voit de biais, donc aplaties.', 'les bases ne sont pas face à nous, elles apparaissent aplaties'],
['Sur le dessin d\'un cylindre de révolution debout, quelle partie est en pointillés ?', 'La moitié arrière de la base du bas', ['La moitié avant de la base du bas', 'Toute la base du haut', 'Les deux segments verticaux'], 'On regarde le cylindre d\'un peu au-dessus : cherche ce qui est masqué par le cylindre lui-même.', 'on voit toute la base du haut et la moitié avant de la base du bas ; le reste est caché'],
['Un cylindre de révolution est couché, une base face à nous. Cette base est représentée par :', 'Un disque en vraie grandeur', ['Un ovale', 'Un carré', 'Un segment'], 'Cette base est une face avant : elle n\'est pas déformée.', 'une base face à nous est une face avant, donc en vraie grandeur'],
['Un prisme droit à base triangulaire est dessiné avec une base à l\'avant. Cette base est représentée par :', 'Un triangle en vraie grandeur', ['Un rectangle', 'Un triangle réduit de moitié', 'Un parallélogramme'], 'Une base placée à l\'avant est une face avant.', 'la base à l\'avant est une face avant, donc en vraie grandeur'],
['Sur le dessin d\'un cube, sur quelles faces les angles droits restent-ils droits ?', 'Sur la face avant et sur la face arrière', ['Sur toutes les faces', 'Sur aucune face', 'Sur la face du dessus seulement'], 'Seules les faces parallèles à la feuille gardent leurs angles.', 'seules les faces parallèles à la feuille sont dessinées en vraie grandeur'],
['Une arête est dessinée en pointillés. Que peut-on en déduire ?', 'Elle est cachée par le solide', ['Elle est plus courte que les autres', 'Elle est sur la face avant', 'Elle n\'existe pas sur le solide'], 'Pense à ce que l\'on verrait si le solide était en bois, et non en verre.', 'les pointillés indiquent une arête que l\'on ne voit pas', 'Les pointillés ne parlent ni de la longueur ni de la direction d\'une arête. Que verrait-on sur un solide en bois ?'],
['Quelles arêtes d\'un pavé droit sont dessinées par des fuyantes ?', 'Les arêtes perpendiculaires à la face avant', ['Les arêtes de la face avant', 'Les arêtes de la face arrière', 'Toutes les arêtes verticales'], 'Les fuyantes relient la face avant à une autre face. Laquelle ?', 'les fuyantes représentent les arêtes qui partent de la face avant vers l\'arrière', 'Les fuyantes sont les traits obliques du dessin. Quelles arêtes du pavé représentent-ils ?'],
['On dessine un cube d\'arête $4$ cm. Combien mesure un côté de la face avant sur le dessin ?', '$4$ cm', ['$2$ cm', '$8$ cm', '$3$ cm'], 'La face avant est-elle déformée ?', 'la face avant est en vraie grandeur : ses côtés mesurent $4$ cm', 'La réduction porte sur les fuyantes seulement. La face avant est-elle réduite ?'],
['On dessine un cube de façon à voir trois de ses faces. Combien d\'arêtes sont en trait plein ?', '$9$', ['$3$', '$6$', '$12$'], 'Un cube a douze arêtes. Retire celles que l\'on ne voit pas.', 'trois arêtes sur douze sont cachées, et $12 - 3 = 9$', 'Compte les arêtes d\'un cube, puis cherche celles qui partent du sommet caché.'],
['Combien de fuyantes trace-t-on, visibles ou cachées, pour dessiner un pavé droit ?', '$4$', ['$2$', '$3$', '$12$'], 'Une fuyante part de chaque sommet de la face avant.', 'une fuyante part de chacun des quatre sommets de la face avant', 'Compte aussi les fuyantes cachées, mais pas les arêtes de la face avant ni de la face arrière.'],
['On dessine un prisme droit avec une base triangulaire à l\'avant. Combien de fuyantes trace-t-on, visibles ou cachées ?', '$3$', ['$2$', '$6$', '$9$'], 'Une fuyante part de chaque sommet de la base placée à l\'avant.', 'une fuyante part de chacun des trois sommets du triangle', 'Les fuyantes relient les sommets d\'une base à ceux de l\'autre base. Combien une base a-t-elle de sommets ?'],
['Comment dessine-t-on la face arrière d\'un cube ?', 'Par un carré de même taille que la face avant', ['Par un carré plus petit que la face avant', 'Par un parallélogramme incliné', 'Par un rectangle réduit de moitié'], 'La face arrière est parallèle à la feuille, comme la face avant.', 'la face arrière est parallèle à la face avant, et elle a les mêmes dimensions sur le dessin', 'Un objet éloigné paraît plus petit à l\'œil, mais ce n\'est pas la règle ici. Que relient les fuyantes, toutes de même longueur ?'],
['Deux arêtes perpendiculaires d\'un solide sont-elles toujours perpendiculaires sur le dessin ?', 'Non, un angle droit peut être déformé', ['Oui, tous les angles sont conservés', 'Non, elles sont toujours parallèles', 'Oui, sauf pour les arêtes cachées'], 'Regarde la face du dessus sur le dessin d\'un cube.', 'les angles sont conservés seulement sur les faces parallèles à la feuille', 'Regarde une fuyante et un côté de la face avant sur le dessin d\'un cube : quel angle vois-tu ?'],
['Une arête est dessinée par une fuyante. Où place-t-on le milieu de cette arête ?', 'Au milieu du segment dessiné', ['Plus près de l\'avant', 'Plus près de l\'arrière', 'En dehors du segment dessiné'], 'Toute la fuyante est réduite avec le même coefficient, ses deux moitiés aussi.', 'les deux moitiés de l\'arête sont réduites de la même façon : le milieu reste au milieu', 'Les deux moitiés de l\'arête ont la même longueur. Sont-elles réduites de la même façon ?'],
['On refait un dessin en choisissant un autre coefficient de réduction. Qu\'est-ce qui change ?', 'La longueur des fuyantes', ['La taille de la face avant', 'Le nombre d\'arêtes cachées', 'Les angles de la face avant'], 'Quelles arêtes multiplie-t-on par ce coefficient ?', 'le coefficient de réduction ne s\'applique qu\'aux fuyantes', 'La face avant ne dépend pas du coefficient, et le solide reste le même.'],
['Quelles arêtes d\'un cube gardent leur vraie longueur sur le dessin ?', 'Celles de la face avant et de la face arrière', ['Toutes les arêtes', 'Seulement les arêtes visibles', 'Celles qui relient l\'avant à l\'arrière'], 'Seules les fuyantes sont réduites.', 'les faces avant et arrière sont en vraie grandeur, et les fuyantes sont réduites', 'Une seule sorte d\'arêtes est réduite. Lesquelles ?'],
['Comment dessine-t-on une fuyante que l\'on voit ?', 'En trait plein, inclinée', ['En pointillés, inclinée', 'En trait plein, horizontale', 'En trait plein, verticale'], 'Pense à deux choses : est-elle visible ? quelle est sa direction ?', 'une arête visible est en trait plein, et une fuyante est inclinée', 'Il y a deux choses à vérifier : le type de trait et la direction.']
];
const i = R(0, F.length - 1), x = F[i];
return Object.assign(this._h5_mcq({
title: 'Règles de la perspective cavalière',
statement: `En perspective cavalière :\n**${x[0]}**`,
hint1: 'Rappelle-toi les règles du dessin : face avant, fuyantes, arêtes cachées.',
hint2: x[3],
solution: `${/^la perspective/.test(x[4]) ? `L${x[4].slice(1)}` : `En perspective cavalière, ${x[4]}`}.\n**Réponse** : ${x[1]}.`,
_v: { k: '5G6.pQ', i }
}, x[1], x[2]), x[5] ? { fautes: x[2].map((a) => ({ a, m: x[5] })), _v: { k: '5G6.regle', i, f: 1 } } : {});
}
if (fam === 'persp_fuyante') {
const k = this.randChoice([0.5, 0.5, 0.6, 0.4, 0.75, 0.8]);
const P = k === 0.75 ? 4 * R(1, 6) : k === 0.5 ? R(2, 20) : R(2, 12), X = Math.round(k * P * 100) / 100;
const sol = this.randChoice(['pave', 'cube', 'prisme', 'cyl']), s = this.randChoice([1, -1]);
let mode = this.randChoice(['fuyante', 'fuyante', 'reel', 'vraie']);
if (sol === 'prisme' && mode === 'vraie') mode = 'fuyante';
const L = R(3, 12), H = R(2, 9), r = R(2, 9);
const T = {
pave: { court: 'un pavé droit', long: `un pavé droit de longueur $${L}$ cm, de hauteur $${H}$ cm et de profondeur $${P}$ cm, avec la face de $${L}$ cm sur $${H}$ cm à l'avant`, reel: 'la profondeur réelle du pavé', qv: 'du côté horizontal de la face avant', v: L, fig: this._h5_perspFig(this._h5_perspPaveProp(L, H, 34, s)) },
cube: { court: 'un cube', long: `un cube d'arête $${P}$ cm`, reel: 'l\'arête réelle du cube', qv: 'd\'un côté de la face avant', v: P, fig: this._h5_perspFig(this._h5_perspPave(80, 80, 28, 28, s)) },
prisme: { court: 'un prisme droit couché, avec une base triangulaire à l\'avant', long: `un prisme droit couché de hauteur $${P}$ cm, avec une base triangulaire à l'avant`, reel: 'la hauteur réelle du prisme', fig: this._h5_perspFig(this._h5_perspPrisme(100, 45, 80, 32, 32, s)) },
cyl: { court: 'un cylindre de révolution couché, une base face à nous', long: `un cylindre de révolution couché, de rayon $${r}$ cm et de hauteur $${P}$ cm, une base face à nous`, reel: 'la hauteur réelle du cylindre', qv: 'du rayon du disque avant', v: r, fig: this._h5_perspCylC(40, 46, 34, s) }
}[sol];
const objet = sol === 'cyl' ? 'les segments qui relient les deux disques' : 'les fuyantes';
const kT = `$${N(k)}$`;
if (mode === 'vraie') return this._h5_q({
title: 'Perspective cavalière : face avant',
statement: `On représente en perspective cavalière ${T.long}. Le coefficient de réduction est ${kT}. Le schéma ci-dessous n'est pas à l'échelle.\n**Sur le dessin, quelle est la longueur (en cm) ${T.qv} ?**\n${T.fig}`,
answer: String(T.v),
hint1: 'Demande-toi si cette longueur se trouve sur une fuyante ou sur la face avant.',
hint2: 'Le coefficient de réduction ne s\'applique qu\'aux fuyantes.',
solution: `La face avant est dessinée en vraie grandeur : le coefficient de réduction ne s'applique pas.\n**Conclusion** : la longueur cherchée mesure $${T.v}$ cm.`,
_v: { k: '5G6.pF', mode, sol, L, r, P, c: k, X }
});
if (mode === 'reel') return this._h5_q({
title: 'Perspective cavalière : retrouver une longueur réelle',
statement: `Un dessin en perspective cavalière représente ${T.court}. Le coefficient de réduction est ${kT}. Sur le dessin, ${objet} mesurent $${N(X)}$ cm. Le schéma ci-dessous n'est pas à l'échelle.\n**Quelle est ${T.reel} (en cm) ?**\n${T.fig}`,
answer: String(P),
hint1: 'Sur le dessin, on a multiplié la longueur réelle par le coefficient : il faut faire l\'opération inverse.',
hint2: `Cherche le nombre qui, multiplié par ${kT}, donne $${N(X)}$.`,
solution: `Longueur sur le dessin $=$ longueur réelle $\\times$ coefficient, donc on divise : $${N(X)} \\div ${N(k)} = ${P}$.\n**Conclusion** : ${T.reel} est $${P}$ cm.`,
_v: { k: '5G6.pF', mode, sol, c: k, X }
});
return this._h5_q({
title: 'Perspective cavalière : longueur d\'une fuyante',
statement: `On représente en perspective cavalière ${T.long}. Le coefficient de réduction est ${kT}. Le schéma ci-dessous n'est pas à l'échelle.\n**Sur le dessin, quelle est la longueur (en cm) de chacun${sol === 'cyl' ? ' des segments qui relient les deux disques' : 'e des fuyantes'} ?**\n${T.fig}`,
answer: this._h5_a(X),
hint1: sol === 'cyl' ? 'Dans la réalité, ces segments sont perpendiculaires au disque avant ; sur le dessin, ils sont tracés obliquement, comme des fuyantes : la hauteur réelle du cylindre est multipliée par le coefficient de réduction.' : 'Une fuyante représente une arête perpendiculaire à la face avant : sa longueur réelle est multipliée par le coefficient de réduction.',
hint2: `La longueur réelle à réduire est $${P}$ cm : multiplie-la par ${kT}.`,
solution: sol === 'cyl' ? `Ces segments sont dessinés comme des fuyantes : la hauteur réelle du cylindre est réduite, $${P} \\times ${N(k)} = ${N(X)}$.\n**Conclusion** : sur le dessin, ces segments mesurent $${N(X)}$ cm.` : `Les fuyantes sont réduites : $${P} \\times ${N(k)} = ${N(X)}$.\n**Conclusion** : sur le dessin, elles mesurent $${N(X)}$ cm.`,
_v: { k: '5G6.pF', mode, sol, c: k, P }
});
}
if (fam === 'persp_completer') {
const s = this.randChoice([1, -1]), dir = s > 0 ? 'droite' : 'gauche', opp = s > 0 ? 'gauche' : 'droite';
const mode = this.randChoice(['aretes', 'aretes', 'sommet', 'grille']);
if (mode === 'grille') {
const g = 24, cols = 13, rows = 9, w = R(4, 6), h = R(3, 4), a = R(2, 3), b = R(1, 3), x0 = s > 0 ? 2 : cols - 2 - w, y0 = 1;
const px = x => 10 + x * g, py = y => 10 + (rows - y) * g;
const A = [x0, y0], B = [x0 + w, y0], C = [x0 + w, y0 + h], D = [x0, y0 + h], Hp = [D[0] + s * a, D[1] + b], G = [C[0] + s * a, C[1] + b];
const taken = [A, B, C, D, Hp, G].map(p => p.join());
const cand = this.shuffle([[s * a, b + 1], [s * (a + 1), b], a !== b ? [s * b, a] : [s * (a - 1), b], [-s * a, b], [s * a, 0]])
.map(o => [C[0] + o[0], C[1] + o[1]]).filter(p => p[0] >= 1 && p[0] <= cols - 1 && p[1] >= 1 && p[1] <= rows - 1 && !taken.includes(p.join()));
const pts = {}, N4 = this.shuffle(['R', 'S', 'T', 'U']);
[G, ...cand.slice(0, 3)].forEach((p, i) => { pts[N4[i]] = p; });
const ok = N4[0];
let inner = '';
for (let i = 0; i <= cols; i++) inner += this._h5_ln(px(i), py(0), px(i), py(rows), { stroke: 'rgba(100, 116, 139, 0.3)', w: 0.8 });
for (let j = 0; j <= rows; j++) inner += this._h5_ln(px(0), py(j), px(cols), py(j), { stroke: 'rgba(100, 116, 139, 0.3)', w: 0.8 });
inner += `<polygon points="${[A, B, C, D].map(p => px(p[0]) + ',' + py(p[1])).join(' ')}" fill="rgba(37, 99, 235, 0.13)" stroke="var(--text-main, #334155)" stroke-width="1.8"/>`;
inner += this._h5_ln(px(D[0]), py(D[1]), px(Hp[0]), py(Hp[1]), { stroke: '#dc2626', w: 2 });
const poses = [];
for (const [n, p] of [['A', A], ['B', B], ['C', C], ['D', D], ['H', Hp]]) {
const lx = px(p[0]) + (p === B || p === C ? 11 : -11), ly = py(p[1]) + (p === A || p === B || (p === D && s < 0) ? 15 : -5);
poses.push([lx, ly]);
inner += this._h5_tx(lx, ly, n, { size: 13 });
}
for (const n of Object.keys(pts)) {
const p = pts[n], X = px(p[0]), Y = py(p[1]);
const [lx, ly] = [[10, -6], [-10, -6], [10, 16], [-10, 16]].map(o => [X + o[0], Y + o[1]]).find(q => poses.every(z => Math.hypot(q[0] - z[0], q[1] - z[1]) > 17)) || [X + 10, Y - 6];
poses.push([lx, ly]);
inner += this._h5_ln(X - 4, Y - 4, X + 4, Y + 4, { stroke: '#059669', w: 2 }) + this._h5_ln(X - 4, Y + 4, X + 4, Y - 4, { stroke: '#059669', w: 2 }) + this._h5_tx(lx, ly, n, { fill: '#059669', size: 13 });
}
return this._h5_mcq({
title: 'Compléter un dessin en perspective cavalière',
statement: `On commence le dessin d'un pavé droit en perspective cavalière sur un quadrillage. La face avant $ABCD$ et la fuyante $[DH]$ sont tracées.\n**Quel point faut-il choisir pour l'extrémité $G$ de la fuyante issue de $C$ ?**\n${this._h5_svg(2 * 10 + cols * g, 2 * 10 + rows * g, inner, 340)}`,
hint1: 'Les fuyantes sont parallèles et de même longueur : compte les carreaux du déplacement sur la fuyante déjà tracée.',
hint2: `De $D$ à $H$, le déplacement est de $${a}$ carreaux vers la ${dir} et de $${b}$ carreau${b > 1 ? 'x' : ''} vers le haut.`,
solution: `Les fuyantes sont parallèles et de même longueur. De $D$ à $H$, on se déplace de $${a}$ carreaux vers la ${dir} et de $${b}$ carreau${b > 1 ? 'x' : ''} vers le haut. Le même déplacement à partir de $C$ mène au point $${ok}$.\n**Conclusion** : $G$ est le point $${ok}$.`,
_v: { k: '5G6.pG', C, D, H: Hp, pts }
}, `$${ok}$`, Object.keys(pts).filter(n => n !== ok).map(n => `$${n}$`));
}
const solide = this.randChoice(['pave', 'pave', 'prisme']);
let S, noms, intro;
if (solide === 'pave') {
const d = R(30, 42), q = R(0, 3), L = this.randChoice(['ABCDEFGH', 'MNPQRSTU', 'EFGHKLMN', 'RSTUVWXY']).split('');
S = this._h5_perspPave(R(110, 150), R(65, 95), d, d, s);
noms = [0, 1, 2, 3].map(i => L[(i + q) % 4]).concat([0, 1, 2, 3].map(i => L[4 + (i + q) % 4]));
intro = `, le dessus et le côté ${s > 0 ? 'droit' : 'gauche'}`;
} else {
const h = R(85, 110), b = R(80, Math.min(130, Math.floor(1.3 * h))), c = R(Math.max(15, Math.ceil(b - 0.7 * h)), Math.min(b - 15, Math.floor(0.7 * h))), d = R(32, 42), q = R(0, 2);
const L = this.randChoice(['ABCDEF', 'MNPQRS', 'EFGHKL', 'RSTUVW']).split('');
S = this._h5_perspPrisme(b, c, h, d, d, s);
noms = [0, 1, 2].map(i => L[(i + q) % 3]).concat([0, 1, 2].map(i => L[3 + (i + q) % 3]));
intro = ` et la face latérale de ${dir}`;
}
const cache = S.cache;
const seg = e => [noms[e[0]], noms[e[1]]].sort().join('');
const trio = E => { const n = E.map(seg).sort(); return `$[${n[0]}]$, $[${n[1]}]$ et $[${n[2]}]$`; };
const aretesDe = x => S.ar.filter(e => e.includes(x));
const figVide = this._h5_perspFig(S, { noms, cachees: false }), figFin = this._h5_perspFig(S, { noms });
if (mode === 'sommet') {
const autres = solide === 'pave' ? (s > 0 ? [0, 5, 6, 7] : [1, 4, 6, 7]) : (s > 0 ? [0, 4, 5] : [1, 3, 5]);
return this._h5_mcq({
title: 'Perspective cavalière : le sommet caché',
statement: `Sur ce dessin en perspective cavalière, les arêtes cachées n'ont pas encore été tracées.\n**Quel est le sommet caché ?**\n${figVide}`,
hint1: 'Repère les faces que l\'on voit : la face avant, et celles du côté vers lequel montent les fuyantes.',
hint2: `Les fuyantes montent vers la ${dir} : le sommet caché est à l'arrière, en bas, à ${opp}.`,
solution: `Les fuyantes montent vers la ${dir} : on voit la face avant${intro}. Le sommet qui n'appartient à aucune de ces faces est à l'arrière, en bas, à ${opp} : c'est $${noms[cache]}$.\n${figFin}`,
_v: { k: '5G6.pC', mode, solide, s, noms }
}, `$${noms[cache]}$`, this.shuffle(autres).map(i => `$${noms[i]}$`));
}
const bonnes = aretesDe(cache);
const fuy = solide === 'pave' ? [[0, 4], [1, 5], [2, 6], [3, 7]] : [[0, 3], [1, 4], [2, 5]];
const autresS = this.shuffle([...Array(noms.length).keys()].filter(i => i !== cache)).slice(0, 2).map(i => trio(aretesDe(i)));
return this._h5_mcq({
title: 'Compléter un dessin en perspective cavalière',
statement: `Ce dessin en perspective cavalière n'est pas terminé : les arêtes cachées n'ont pas encore été tracées.\n**Quelles arêtes faut-il tracer en pointillés ?**\n${figVide}`,
hint1: 'Les arêtes cachées sont celles qui partent du sommet que l\'on ne voit pas.',
hint2: `Le sommet caché est le point $${noms[cache]}$ : cherche les arêtes du solide qui en partent.`,
solution: `Les fuyantes montent vers la ${dir} : on voit la face avant${intro}. Le sommet caché est $${noms[cache]}$, et les arêtes qui en partent sont ${trio(bonnes)}.\n${figFin}`,
_v: { k: '5G6.pC', mode, solide, s, noms }
}, trio(bonnes), [trio(this.shuffle(fuy).slice(0, 3)), ...autresS, trio(aretesDe((cache + 1) % noms.length))]);
}
if (fam === 'persp_volume') {
const k = this.randChoice([0.5, 0.5, 0.4, 0.8]), s = this.randChoice([1, -1]), sol = this.randChoice(['pave', 'prisme', 'cyl']);
const P = k === 0.5 ? 2 * R(2, 8) : 5 * R(1, 4), X = Math.round(k * P * 100) / 100, kT = `$${N(k)}$`;
const hint1 = 'Retrouve d\'abord la longueur réelle représentée par les fuyantes, puis applique la formule du volume.';
if (sol === 'pave') {
const L = R(3, 10), H = R(2, 8), V = L * H * P, d = R(30, 40);
return this._h5_q({
title: 'Du dessin en perspective au volume réel',
statement: `Le dessin représente un pavé droit en perspective cavalière, avec un coefficient de réduction de ${kT}. Sur le dessin, la face avant mesure $${L}$ cm sur $${H}$ cm et les fuyantes mesurent $${N(X)}$ cm. Ce dessin n'est pas reproduit à l'échelle.\n**Quel est le volume réel de ce pavé (en cm³) ?**\n${this._h5_perspFig(this._h5_perspPaveProp(L, H, d, s))}`,
answer: String(V),
hint1,
hint2: `Longueur réelle des arêtes fuyantes : $${N(X)} \\div ${N(k)}$. La face avant, elle, est en vraie grandeur.`,
solution: `**Étape 1** : profondeur réelle : $${N(X)} \\div ${N(k)} = ${P}$ cm.\n**Étape 2** : la face avant est en vraie grandeur, donc $V = ${L} \\times ${H} \\times ${P} = ${V}$.\n**Conclusion** : le volume réel est $${V}$ cm³.`,
_v: { k: '5G6.pV', sol, X, c: k, L, H }
});
}
if (sol === 'prisme') {
const a = R(3, 9), b = 2 * R(2, 5), B = a * b / 2, V = B * P, d = R(28, 36);
return this._h5_q({
title: 'Du dessin en perspective au volume réel',
statement: `Le dessin représente un prisme droit couché en perspective cavalière, avec un coefficient de réduction de ${kT}. Sa face avant est un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Sur le dessin, les fuyantes mesurent $${N(X)}$ cm. Ce dessin n'est pas reproduit à l'échelle.\n**Quel est le volume réel de ce prisme (en cm³) ?**\n${this._h5_perspFig(this._h5_perspPrisme(12 * a, s > 0 ? 0 : 12 * a, 12 * b, d, d, s))}`,
answer: String(V),
hint1,
hint2: `Hauteur réelle du prisme : $${N(X)} \\div ${N(k)}$. La base est un triangle rectangle : son aire est $\\dfrac{${a} \\times ${b}}{2}$.`,
solution: `**Étape 1** : hauteur réelle du prisme : $${N(X)} \\div ${N(k)} = ${P}$ cm.\n**Étape 2** : aire de la base : $\\mathcal{B} = \\dfrac{${a} \\times ${b}}{2} = ${B}$ cm².\n**Étape 3** : $V = ${B} \\times ${P} = ${V}$.\n**Conclusion** : le volume réel est $${V}$ cm³.`,
_v: { k: '5G6.pV', sol, X, c: k, a, b }
});
}
const r = R(2, 8), n = r * r * P;
return this._h5_q({
title: 'Du dessin en perspective au volume réel',
statement: `Le dessin représente un cylindre de révolution couché en perspective cavalière, une base face à nous, avec un coefficient de réduction de ${kT}. Cette base a pour rayon $${r}$ cm. Sur le dessin, les segments qui relient les deux disques mesurent $${N(X)}$ cm. Ce dessin n'est pas reproduit à l'échelle.\n**Quel est le volume réel de ce cylindre ?** Donner la réponse sous la forme $n\\pi$ cm³ (saisir uniquement le nombre $n$).\n${this._h5_perspCylC(R(34, 44), R(38, 52), R(26, 36), s)}`,
answer: String(n),
hint1,
hint2: `Hauteur réelle du cylindre : $${N(X)} \\div ${N(k)}$. Puis $V = \\pi \\times R^2 \\times h$.`,
solution: `**Étape 1** : hauteur réelle du cylindre : $${N(X)} \\div ${N(k)} = ${P}$ cm.\n**Étape 2** : $V = \\pi \\times ${r}^2 \\times ${P} = ${n}\\pi$ cm³.\n**Conclusion** : $n = ${n}$.`,
_v: { k: '5G6.pV', sol, X, c: k, r }
});
}
if (fam === 'elements_prisme') {
const what = this.randChoice(['faces', 'arêtes', 'sommets']), forme = R(0, 6), objet = this.randChoice([['Un crayon neuf a la forme d\'un prisme droit à base hexagonale (6 côtés).', 6], ['Un kiosque a la forme d\'un prisme droit à base octogonale (8 côtés).', 8], ['Un présentoir a la forme d\'un prisme droit à base triangulaire (3 côtés).', 3], ['Une tour a la forme d\'un prisme droit à base pentagonale (5 côtés).', 5]]);
const cas = forme < 4 ? 0 : forme === 4 ? 1 : 2, n = cas === 1 ? objet[1] : R(3, 10);
const POLY = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone' };
const nb = { faces: n + 2, 'arêtes': 3 * n, sommets: 2 * n }, val = nb[what], mot = (w) => (w === 'arêtes' ? "d'arêtes" : `de ${w}`), autre = this.randChoice(Object.keys(nb).filter((w) => w !== what));
const retour = { faces: `Un prisme droit a deux bases. Il a donc $${n + 2} - 2 = ${n}$ faces latérales : la base a $${n}$ côtés.`, 'arêtes': `Les arêtes forment trois groupes égaux : $${3 * n} \\div 3 = ${n}$. La base a donc $${n}$ côtés.`, sommets: `Chaque base a la moitié des sommets : $${2 * n} \\div 2 = ${n}$. La base a donc $${n}$ côtés.` };
return this._h5_q({
title: `Prisme droit : nombre ${mot(what)}`,
statement: (cas === 0 ? `Un prisme droit a pour base un ${POLY[n]} (${n} côtés).` : cas === 1 ? objet[0] : `Un prisme droit a $${nb[autre]}$ ${autre}.`) + `\n**Combien ${cas === 1 ? 'cet objet' : 'ce prisme'} a-t-il ${mot(what)} au total ?**`,
answer: String(val),
hint1: cas === 2 ? 'Cherche d\'abord combien la base a de côtés.' : what === 'faces' ? 'Compte les faces latérales (une par côté de la base), puis ajoute les deux bases.' : what === 'arêtes' ? 'Compte les arêtes de la base du dessus, de la base du dessous, puis les arêtes latérales qui les relient.' : 'Chaque base a autant de sommets que de côtés ; il y a deux bases.',
hint2: cas === 2 ? { faces: `Parmi les $${nb.faces}$ faces, il y a les deux bases. Chaque autre face correspond à un côté de la base.`, 'arêtes': `Partage les $${nb['arêtes']}$ arêtes en trois groupes égaux : une base, l'autre base, les arêtes latérales.`, sommets: `Partage les $${nb.sommets}$ sommets entre les deux bases. Une base a autant de côtés que de sommets.` }[autre] : "**Prisme droit** : deux bases superposables et parallèles (des polygones) reliées par des faces latérales rectangulaires, une par côté de la base.",
solution: (cas === 2 ? `${retour[autre]}\n` : '') + (what === 'faces' ? `$${n}$ faces latérales et $2$ bases : $${n} + 2 = ${val}$ faces.` : what === 'arêtes' ? `$${n}$ arêtes sur chaque base et $${n}$ arêtes latérales : $3 \\times ${n} = ${val}$ arêtes.` : `$2$ bases de $${n}$ sommets : $2 \\times ${n} = ${val}$ sommets.`),
fautes: (cas === 2 ? [[nb[autre], `C'est le nombre ${mot(autre)}, donné dans l'énoncé. On demande le nombre ${mot(what)}.`], [n, `C'est le nombre de côtés de la base. Il reste à trouver le nombre ${mot(what)} de tout le solide.`], ...Object.keys(nb).filter((w) => w !== what && w !== autre).map((w) => [nb[w], what === 'arêtes' && w === 'sommets' ? 'As-tu compté les arêtes des deux bases, et aussi celles qui les relient ?' : `C'est le nombre ${mot(w)}. On demande le nombre ${mot(what)}.`])] : []).filter(([x]) => x !== val).map(([x, m]) => ({ a: String(x), m })),
_v: { k: '5G6.compte' }
});
}
if (fam === 'conv_simple') {
const v = R(0, 3), x = R(2, 90) * (v >= 2 ? 1 : 1);
const C = [[`${x}\\text{ dm}^3`, 'L', x, `$1\\text{ dm}^3 = 1\\text{ L}$`], [`${x}\\text{ L}`, 'cm³', x * 1000, `$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$`], [`${N(x * 1000)}\\text{ mL}`, 'L', x, `$1\\text{ L} = 1\\,000\\text{ mL}$`], [`${x}\\text{ cm}^3`, 'mL', x, `$1\\text{ cm}^3 = 1\\text{ mL}$`]][v];
return this._h5_q({
title: 'Volume et contenance',
statement: `Convertir : $${C[0]} = \\dots$ ${C[1]}.`,
answer: String(C[2]),
hint1: 'Repère l\'égalité qui relie l\'unité de volume (cube) à l\'unité de contenance (litre).',
hint2: CONV,
solution: `On utilise ${C[3]}.\n**Conclusion** : $${C[0]} = ${N(C[2])}$ ${C[1]}.`,
_v: { k: '5G6.cv', v, x }
});
}
if (fam === 'reconnaitre_solide') {
const S = [
['Un cylindre de révolution', 'deux bases qui sont des disques superposables et parallèles, reliées par une surface courbe'],
['Un prisme droit à base triangulaire', 'deux bases triangulaires superposables et parallèles, et trois faces latérales rectangulaires'],
['Un pavé droit', 'six faces rectangulaires, opposées deux à deux'],
['Une pyramide', 'une base polygonale et des faces latérales triangulaires qui ont un sommet commun'],
['Un cône de révolution', 'une base en forme de disque et une surface courbe qui se termine en un sommet']
];
const PB = this.randChoice([['triangulaire', 3, 'triangles'], ['pentagonale', 5, 'pentagones'], ['hexagonale', 6, 'hexagones']]);
S.push(
[`Un prisme droit à base ${PB[0]}`, `deux bases qui sont des ${PB[2]} superposables et parallèles, et ${PB[1]} faces latérales rectangulaires`],
['Un cylindre de révolution', 'la forme d\'une boîte de conserve : deux disques de même rayon reliés par une surface courbe'],
['Un cône de révolution', 'la forme d\'un cornet de glace fermé par un disque : une seule base en forme de disque et un sommet'],
['Une pyramide', `une base qui est un ${this.randChoice(['carré', 'triangle', 'pentagone', 'hexagone'])} et des faces latérales triangulaires qui se rejoignent en un même point`],
['Un prisme droit à base triangulaire', 'cinq faces, six sommets et neuf arêtes'],
['Un prisme droit à base triangulaire', 'un patron formé de trois rectangles et de deux triangles superposables'],
['Un prisme droit à base triangulaire', 'la forme d\'un toit de maison à deux pentes, avec ses deux pignons et son plancher'],
['Un prisme droit à base hexagonale', 'huit faces, douze sommets et dix-huit arêtes'],
['Un pavé droit', 'huit sommets, douze arêtes et six faces qui sont toutes des rectangles'],
['Un pavé droit', 'la forme d\'une brique ou d\'une boîte à chaussures'],
['Un cube', 'un patron formé de six carrés superposables'],
['Un cube', 'douze arêtes, toutes de la même longueur, et des angles droits à chaque sommet'],
['Un cylindre de révolution', 'un patron formé d\'un rectangle et de deux disques superposables'],
['Un cylindre de révolution', 'la forme obtenue en faisant tourner un rectangle autour d\'un de ses côtés'],
['Un cône de révolution', 'la forme obtenue en faisant tourner un triangle rectangle autour d\'un côté de l\'angle droit'],
['Une pyramide', 'un patron formé d\'un carré et de quatre triangles'],
['Une pyramide', 'cinq faces, cinq sommets et huit arêtes'],
['Une pyramide', 'quatre faces, qui sont toutes des triangles'],
['Une boule', 'une surface entièrement courbe, sans arête, sans sommet et sans face plane'],
['Une boule', 'une surface dont tous les points sont à la même distance du centre']
);
const k = R(0, S.length - 1), ans = S[k][0];
const pool = ans.indexOf('prisme') >= 0 ? ['Un pavé droit', 'Une pyramide', 'Un cylindre de révolution', `Un prisme droit à base ${PB[1] === 3 ? 'hexagonale' : 'triangulaire'}`]
: ans.indexOf('cylindre') >= 0 ? ['Un pavé droit', 'Un cône de révolution', 'Un prisme droit à base triangulaire', 'Une boule']
: ans.indexOf('cône') >= 0 ? ['Une pyramide', 'Un cylindre de révolution', 'Une boule', 'Un prisme droit à base triangulaire']
: ans.indexOf('pyramide') >= 0 ? ['Un cône de révolution', 'Un prisme droit à base triangulaire', 'Un pavé droit', 'Un cylindre de révolution']
: ['Un cône de révolution', 'Un prisme droit à base triangulaire', 'Une pyramide', 'Un cylindre de révolution'];
const dis = this.shuffle(pool.filter(x => x !== ans)).slice(0, 3);
return this._h5_mcq({
title: 'Reconnaître un solide',
statement: `Un solide a ${S[k][1]}.\n**De quel solide s'agit-il ?**`,
hint1: 'Regarde la forme des bases (polygone ou disque) et le nombre de bases (une ou deux).',
hint2: "Un **prisme droit** a deux bases polygonales superposables et des faces latérales rectangulaires ; un **cylindre de révolution** a deux bases qui sont des disques ; une **pyramide** ou un **cône** n'a qu'une base et un sommet.",
solution: `Description : ${S[k][1]}.\n**Conclusion** : c'est ${ans.charAt(0).toLowerCase() + ans.slice(1)}.`,
_v: { k: '5G6.sol', k2: k, ans }
}, ans, dis);
}
if (fam === 'prisme_tri_volume') {
const a = R(2, 10), b = R(2, 10) * (a % 2 ? 2 : 1), h = R(3, 15);
return this._h5_q({
title: 'Volume d\'un prisme à base triangulaire',
statement: `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Sa hauteur est $${h}$ cm.\n**Quel est son volume (en cm³) ?**`,
answer: this._h5_a(a * b / 2 * h),
hint1: 'Calcule d\'abord l\'aire de la base (un triangle rectangle), puis multiplie par la hauteur du prisme.',
hint2: VP,
solution: `**Étape 1** : aire de la base : $\\mathcal{B} = \\dfrac{${a} \\times ${b}}{2} = ${N(a * b / 2)}$ cm².\n**Étape 2** : $V = ${N(a * b / 2)} \\times ${h} = ${N(a * b / 2 * h)}$.\n**Conclusion** : $V = ${N(a * b / 2 * h)}$ cm³.`,
_v: { k: '5G6.pt', a, b, h }
});
}
if (fam === 'conv_vol') {
const v = R(0, 2), x = R(2, 95) / (v === 0 ? 10 : 1);
const C = [[`${N(x)}\\text{ m}^3`, 'L', x * 1000], [`${N(x * 100)}\\text{ cm}^3`, 'dm³', x / 10], [`${N(x)}\\text{ L}`, 'cm³', x * 1000]][v];
return this._h5_q({
title: 'Conversions de volumes',
statement: `Convertir : $${C[0]} = \\dots$ ${C[1]}.`,
answer: this._h5_a(C[2]),
hint1: 'Entre deux unités de volume consécutives (m³, dm³, cm³), on multiplie ou on divise par 1 000.',
hint2: CONV,
solution: v === 0 ? `$1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L}$, donc $${C[0]} = ${N(x)} \\times 1\\,000 = ${N(C[2])}$ L.` : v === 1 ? `$1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$, donc $${C[0]} = ${N(x * 100)} \\div 1\\,000 = ${N(C[2])}$ dm³.` : `$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$, donc $${C[0]} = ${N(x)} \\times 1\\,000 = ${N(C[2])}$ cm³.`,
_v: { k: '5G6.cv2', v, x }
});
}
if (fam === 'patron_prisme') {
const a = R(3, 8), b = R(3, 8), c = R(Math.abs(a - b) + 1, a + b - 1), h = R(4, 12);
return this._h5_q({
title: 'Patron d\'un prisme droit',
statement: `Un prisme droit a pour base un triangle de côtés $${a}$ cm, $${b}$ cm et $${c}$ cm, et pour hauteur $${h}$ cm. Dans son patron, les trois faces latérales sont dessinées côte à côte et forment un grand rectangle de largeur $${h}$ cm.\n**Quelle est la longueur de ce grand rectangle (en cm) ?**`,
answer: String(a + b + c),
hint1: 'Chaque face latérale a pour longueur un côté du triangle de base : mets-les bout à bout.',
hint2: "**Patron d'un prisme droit** : les faces latérales sont des rectangles de même hauteur (celle du prisme) ; mises côte à côte, elles forment un rectangle dont la longueur est le **périmètre de la base**.",
solution: `La longueur du grand rectangle est le périmètre du triangle de base : $${a} + ${b} + ${c} = ${a + b + c}$ cm.`,
_v: { k: '5G6.pat', a, b, c }
});
}
if (fam === 'cylindre_arrondi') {
const r = R(3, 9), h = R(5, 20), V = Math.PI * r * r * h;
return this._h5_q({
title: 'Volume d\'un cylindre (valeur approchée)',
statement: `Une boîte de conserve a la forme d'un cylindre de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm.\n**Quel est son volume, arrondi au cm³ ?**`,
answer: String(Math.round(V)),
hint1: 'Calcule l\'aire du disque de base (avec la touche π de la calculatrice), puis multiplie par la hauteur ; arrondis à la fin seulement.',
hint2: VC,
solution: `**Étape 1** : $V = \\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³ (valeur exacte).\n**Étape 2** : $V \\approx ${N(Math.round(V * 100) / 100)}$.\n**Conclusion** : $V \\approx ${Math.round(V)}$ cm³.`,
_v: { k: '5G6.cyl', r, h }
});
}
if (fam === 'capacite_pave') {
const L = R(2, 8) * 5, l = R(2, 6) * 5, h = R(2, 8) * 5, V = L * l * h;
return this._h5_q({
title: 'Contenance d\'un récipient',
statement: `Un bac a la forme d'un pavé droit de dimensions intérieures $${L}$ cm, $${l}$ cm et $${h}$ cm.\n**Quelle est sa contenance (en L) ?**`,
answer: this._h5_a(V / 1000),
hint1: 'Calcule le volume en cm³, puis convertis-le en dm³ (donc en litres).',
hint2: CONV + ' Volume du pavé : $L \\times \\ell \\times h$.',
solution: `**Étape 1** : $V = ${L} \\times ${l} \\times ${h} = ${N(V)}$ cm³.\n**Étape 2** : $${N(V)}\\text{ cm}^3 = ${N(V / 1000)}\\text{ dm}^3$.\n**Conclusion** : la contenance est de $${N(V / 1000)}$ L.`,
_v: { k: '5G6.cap', L, l, h }
});
}
if (fam === 'patron_cylindre') {
const fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5G6', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5G6.lu', f: 1 } });
const f = R(0, 3), arr = (x) => Math.round(x * 10) / 10;
let x, L; do { x = f === 0 ? R(5, 24) / 2 : R(10, 30) / 2; L = Math.PI * x * (f === 0 ? 2 : 1); } while (Number.isInteger(arr(L)) || Math.abs(L * 10 % 1 - 0.5) < 0.05 || arr(3.14 * L / Math.PI) !== arr(L));
const v = arr(L) + (f === 3 ? 1 : 0), D = f ? x : 2 * x;
return fin('Patron d\'un cylindre', v, [
`Dans le patron d'un cylindre de révolution de rayon $${N(x)}$ cm, la surface latérale est un rectangle. Un de ses côtés fait le tour du disque de base.\n**Quelle est la longueur de ce côté, arrondie au dixième de cm ?**`,
`Dans le patron d'un cylindre de révolution de diamètre $${N(x)}$ cm, la surface latérale est un rectangle. Un de ses côtés fait le tour du disque de base.\n**Quelle est la longueur de ce côté, arrondie au dixième de cm ?**`,
`Une boîte de conserve est un cylindre de diamètre $${N(x)}$ cm. Son étiquette, un rectangle, en fait exactement le tour.\n**Quelle est la longueur de cette étiquette, arrondie au dixième de cm ?**`,
`Un bocal est un cylindre de diamètre $${N(x)}$ cm. On l'entoure d'une bande de papier. Pour la coller, il faut que ses deux bouts se recouvrent sur $1$ cm.\n**Quelle longueur de bande faut-il, arrondie au dixième de cm ?**`][f],
'Imagine le rectangle qui s\'enroule autour d\'un disque de base. Quelle longueur du disque retrouve-t-on ?', `La longueur cherchée est liée au périmètre du disque de base. L'énoncé donne-t-il le rayon ou le diamètre ?${f === 3 ? ' Pense aussi au centimètre de papier en plus.' : ''}`,
`**Étape 1** : le rectangle fait le tour d'un disque de diamètre $${N(D)}$ cm. Ce tour mesure $\\pi \\times ${N(D)}$ cm.\n**Étape 2** : $\\pi \\times ${N(D)} \\approx ${N(arr(L))}$.\n${f === 3 ? `**Étape 3** : on ajoute $1$ cm pour le collage : $${N(arr(L))} + 1 = ${N(v)}$.\n` : ''}**Conclusion** : environ $${N(v)}$ cm.`,
[...(f === 0 ? [[arr(L / 2), 'C\'est la moitié du tour. L\'énoncé donne le rayon : le périmètre du cercle utilise le diamètre.'], [2 * x, 'C\'est le diamètre. Le rectangle fait tout le tour du disque.'], [arr(Math.PI * x * x), 'C\'est l\'aire du disque. On cherche une longueur : celle du tour.']]
: [[f === 3 ? arr(L) : NaN, 'C\'est exactement le tour du bocal. Les deux bouts de la bande doivent aussi se recouvrir.'], [arr(2 * L), 'Tu as doublé le diamètre. C\'est le rayon que l\'on double, et l\'énoncé donne le diamètre.'], [f === 3 ? arr(2 * L) + 1 : NaN, 'Tu as doublé le diamètre. C\'est le rayon que l\'on double, et l\'énoncé donne le diamètre.'], [f === 3 ? arr(L) + 2 : NaN, 'Un recouvrement de $1$ cm demande $1$ cm de papier en plus, pas deux.'], [arr(Math.PI * x * x / 4), 'C\'est l\'aire du disque. On cherche une longueur : celle du tour.'], [arr(L / 2), 'C\'est la moitié du tour. L\'énoncé donne le diamètre, et non le rayon.']])]);
}
if (fam === 'remplissage') {
const L = R(4, 10) * 10, l = R(3, 6) * 10, h = R(3, 6) * 10, V = L * l * h / 1000, deb = this.randChoice([2, 4, 5, 6, 8, 10]);
const tps = V / deb;
return this._h5_q({
title: 'Défi : remplir un aquarium',
statement: `Un aquarium a la forme d'un pavé droit de dimensions $${L}$ cm × $${l}$ cm × $${h}$ cm. On le remplit avec un robinet de débit $${deb}$ L par minute.\n**Combien de minutes faut-il pour le remplir entièrement ?** (arrondir au dixième si nécessaire)`,
answer: this._h5_a(Math.round(tps * 10) / 10),
hint1: 'Calcule le volume en cm³, convertis-le en litres, puis cherche combien de minutes il faut au débit donné.',
hint2: "**Conversions** : $1\\,000\\text{ cm}^3 = 1\\text{ dm}^3 = 1\\text{ L}$. Durée de remplissage $=$ volume $\\div$ débit.",
solution: `**Étape 1** : $V = ${L} \\times ${l} \\times ${h} = ${N(V * 1000)}$ cm³ $= ${N(V)}$ L.\n**Étape 2** : durée $= ${N(V)} \\div ${deb} ${Math.abs(tps * 10 - Math.round(tps * 10)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(tps * 10) / 10)}$ min.\n**Conclusion** : il faut ${Math.abs(tps * 10 - Math.round(tps * 10)) < 1e-9 ? '' : 'environ '}$${N(Math.round(tps * 10) / 10)}$ minutes.`,
_v: { k: '5G6.fill', L, l, h, deb }
});
}
if (fam === 'hauteur_prisme') {
const a = R(2, 10), b = 2 * R(2, 6), h = R(3, 15), B = a * b / 2, V = B * h;
return this._h5_q({
title: 'Défi : hauteur d\'un prisme',
statement: `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Son volume est $${V}$ cm³.\n**Quelle est la hauteur du prisme (en cm) ?**`,
answer: String(h),
hint1: 'Calcule l\'aire de la base, puis utilise la formule du volume « à l\'envers ».',
hint2: VP + ' Donc $h = V \\div \\mathcal{B}$.',
solution: `**Étape 1** : $\\mathcal{B} = \\dfrac{${a} \\times ${b}}{2} = ${B}$ cm².\n**Étape 2** : $h = ${V} \\div ${B} = ${h}$.\n**Conclusion** : la hauteur est $${h}$ cm.`,
_v: { k: '5G6.h', a, b, V }
});
}
const r = R(3, 8), h = R(5, 15), c = 2 * r, V1 = Math.PI * r * r * h, V2 = c * c * h;
return this._h5_q({
title: 'Défi : cylindre dans un pavé',
statement: `Un cylindre de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm est posé dans une boîte en forme de pavé droit à base carrée de côté $${c}$ cm et de même hauteur.\n**Quel volume reste libre dans la boîte, arrondi au cm³ ?**`,
answer: String(Math.round(V2 - V1)),
hint1: 'Calcule le volume de la boîte et celui du cylindre, puis fais la différence ; n\'arrondis qu\'à la fin.',
hint2: VC + ' Volume du pavé : $L \\times \\ell \\times h$.',
solution: `**Étape 1** : boîte : $${c} \\times ${c} \\times ${h} = ${V2}$ cm³.\n**Étape 2** : cylindre : $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi \\approx ${N(Math.round(V1 * 100) / 100)}$ cm³.\n**Étape 3** : $${V2} - ${r * r * h}\\pi \\approx ${N(Math.round((V2 - V1) * 100) / 100)}$.\n**Conclusion** : environ $${Math.round(V2 - V1)}$ cm³ restent libres.`,
_v: { k: '5G6.cmp', r, h }
});
}
});
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6mQ(ch, t, o, skill = 'Calculer') {
const q = Object.assign({ chapterId: ch, tier: t, skill }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12,5';
return q;
},
_6mU(u, p = 1) {
return `\\text{ ${u}}` + (p > 1 ? `^${p}` : '');
},
_6mRectSvg(Ltxt, ltxt, fill = 'rgba(59, 130, 246, 0.10)') {
let s = `<rect x="40" y="22" width="180" height="90" fill="${fill}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += this._6svgText(130, 134, Ltxt);
s += this._6svgText(228, 72, ltxt, { anchor: 'start' });
return this._6svg(300, 145, s, 300);
},
_6mLShapeSvg(lb) {
const pts = '40,130 220,130 220,70 150,70 150,25 40,25';
let s = `<polygon points="${pts}" fill="rgba(16, 185, 129, 0.12)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
if (lb.bottom) s += this._6svgText(130, 148, lb.bottom);
if (lb.left) s += this._6svgText(34, 82, lb.left, { anchor: 'end' });
if (lb.top) s += this._6svgText(95, 17, lb.top);
if (lb.innerH) s += this._6svgText(185, 63, lb.innerH);
if (lb.innerV) s += this._6svgText(156, 52, lb.innerV, { anchor: 'start' });
if (lb.right) s += this._6svgText(226, 104, lb.right, { anchor: 'start' });
return this._6svg(320, 158, s, 320);
},
_6mFrameSvg(outerTxt, innerTxt) {
let s = `<rect x="30" y="20" width="220" height="120" fill="rgba(245, 158, 11, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<rect x="90" y="50" width="100" height="60" fill="var(--bg-surface, #ffffff)" stroke="var(--text-main, #334155)" stroke-width="1.6" stroke-dasharray="5 3"/>`;
s += this._6svgText(140, 156, outerTxt);
s += this._6svgText(140, 84, innerTxt, { size: 11 });
return this._6svg(280, 165, s, 300);
},
_6mPaveSvg(Ltxt, ltxt, htxt) {
const dx = 45, dy = -30;
let s = `<polygon points="40,60 190,60 190,140 40,140" fill="rgba(124, 58, 237, 0.10)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<polygon points="40,60 ${40 + dx},${60 + dy} ${190 + dx},${60 + dy} 190,60" fill="rgba(124, 58, 237, 0.18)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<polygon points="190,60 ${190 + dx},${60 + dy} ${190 + dx},${140 + dy} 190,140" fill="rgba(124, 58, 237, 0.25)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<line x1="40" y1="140" x2="${40 + dx}" y2="${140 + dy}" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
s += `<line x1="${40 + dx}" y1="${140 + dy}" x2="${190 + dx}" y2="${140 + dy}" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
s += `<line x1="${40 + dx}" y1="${140 + dy}" x2="${40 + dx}" y2="${60 + dy}" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
s += this._6svgText(115, 158, Ltxt);
s += this._6svgText(34, 104, htxt, { anchor: 'end' });
s += this._6svgText(222, 138, ltxt, { anchor: 'start' });
return this._6svg(320, 168, s, 320).replace('<svg ', `<svg role="img" aria-label="Pavé droit. Longueur : ${Ltxt}, largeur : ${ltxt}, hauteur : ${htxt}." `);
},
_6mCircleSvg(lbl, isRadius) {
let s = `<circle cx="150" cy="80" r="60" fill="rgba(59, 130, 246, 0.08)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<circle cx="150" cy="80" r="2.5" fill="var(--text-main, #334155)"/>`;
if (isRadius) {
s += `<line x1="150" y1="80" x2="210" y2="80" stroke="#dc2626" stroke-width="2"/>`;
s += this._6svgText(180, 72, lbl, { fill: '#dc2626' });
} else {
s += `<line x1="90" y1="80" x2="210" y2="80" stroke="#dc2626" stroke-width="2"/>`;
s += this._6svgText(150, 72, lbl, { fill: '#dc2626' });
}
s += this._6svgText(146, 96, 'O', { size: 11 });
return this._6svg(300, 160, s, 260);
},
_6mStadeSvg(Ltxt, dtxt) {
let s = `<path d="M 90 30 L 210 30 A 50 50 0 0 1 210 130 L 90 130 A 50 50 0 0 1 90 30 Z" fill="rgba(16, 185, 129, 0.12)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<line x1="90" y1="30" x2="90" y2="130" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
s += `<line x1="210" y1="30" x2="210" y2="130" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
s += this._6svgText(150, 22, Ltxt);
s += this._6svgText(96, 84, dtxt, { anchor: 'start', size: 11 });
return this._6svg(300, 145, s, 300);
},
_6mSqHalfSvg(ctxt) {
let s = `<path d="M 60 40 L 160 40 A 50 50 0 0 1 160 140 L 60 140 Z" fill="rgba(245, 158, 11, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<line x1="160" y1="40" x2="160" y2="140" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
s += this._6svgText(110, 32, ctxt);
return this._6svg(260, 155, s, 260);
},
_6mTriSvg(atxt, btxt) {
let s = `<polygon points="50,130 230,130 50,30" fill="rgba(239, 68, 68, 0.10)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<polyline points="50,116 64,116 64,130" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.4"/>`;
s += this._6svgText(140, 148, atxt);
s += this._6svgText(44, 84, btxt, { anchor: 'end' });
return this._6svg(280, 158, s, 280);
},
_6mDur(min) {
const h = Math.floor(min / 60), m = min % 60;
if (h === 0) return `${m} min`;
if (m === 0) return `${h} h`;
return `${h} h ${m} min`;
},
_6mHour(totalMin) {
const t = ((totalMin % 1440) + 1440) % 1440;
const h = Math.floor(t / 60), m = t % 60;
return `${h} h ${String(m).padStart(2, '0')}`;
},
generate6M1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const U = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const T = x => this._6tex(x), X = x => this._6txt(x), A = x => this._6ans(x);
const mk = (o, sk) => this._6mQ('6M1', t, o, sk);
const conv = (decimal) => {
let from, to, val, res;
for (let guard = 0; guard < 50; guard++) {
const i = this.randInt(0, 5);
const j = this.randInt(i + 1, Math.min(6, i + 3));
const toSmall = Math.random() < 0.55;
from = toSmall ? i : j; to = toSmall ? j : i;
if (decimal) {
const dv = this.randInt(1, 2);
val = this._6r(this.randInt(11, 999) / Math.pow(10, dv));
} else {
val = toSmall ? this.randInt(2, 95) : this.randInt(1, 99) * Math.pow(10, j - i);
}
res = this._6r(val * Math.pow(10, to - from));
const dec = (String(res).split('.')[1] || '').length;
if (dec <= 3 && res < 1e7 && val !== 1 && res !== 1 && res !== Math.pow(10, Math.abs(to - from))) break;
}
const k = Math.abs(to - from), F = Math.pow(10, k), big = U[Math.min(from, to)], small = U[Math.max(from, to)], down = to > from;
return mk({
title: decimal ? 'Conversion de longueurs (nombres décimaux)' : 'Conversion de longueurs',
statement: `Compléter la conversion suivante :\n$$${T(val)}${this._6mU(U[from])} = \\dots${this._6mU(U[to])}$$\n*(Donner seulement le nombre.)*`,
type: 'exact', answer: A(res),
hint1: `Écris l'égalité qui relie les deux unités : combien de ${small} y a-t-il dans $1${this._6mU(big)}$ ? Dans l'ordre km, hm, dam, m, dm, cm, mm, chaque unité vaut dix fois celle qui la suit.`,
hint2: `$1${this._6mU(big)} = ${T(F)}${this._6mU(small)}$. Tu passes à une unité plus ${down ? 'petite : il en faut davantage, donc multiplie' : 'grande : il en faut moins, donc divise'} par ce nombre.`,
solution: `$1${this._6mU(big)} = ${T(F)}${this._6mU(small)}$, donc on ${down ? 'multiplie' : 'divise'} par $${T(F)}$ : chaque chiffre ${down ? 'avance' : 'recule'} ${k === 1 ? "d'un rang" : `de ${k} rangs`} vers la ${down ? 'gauche' : 'droite'}.\n$$${T(val)}${this._6mU(U[from])} = ${T(res)}${this._6mU(U[to])}$$`,
_v: { k: '6M1.conv', val, from: U[from], to: U[to] }
}, 'Convertir');
};
if (t === 1) {
const st = this.randChoice(['conv', 'conv', 'rect', 'reg']);
if (st === 'conv') return conv(false);
if (st === 'rect') {
const u = this.randChoice(['cm', 'm', 'mm', 'km']);
let L, l;
do { L = this.randInt(5, 24); l = this.randInt(2, L - 1); } while (L * l === 2 * (L + l));
const P = 2 * (L + l);
return mk({
title: "Périmètre d'un rectangle",
statement: `On considère le rectangle ci-dessous (figure non à l'échelle).\n${this._6mRectSvg(`${L} ${u}`, `${l} ${u}`).replace('<svg ', `<svg role="img" aria-label="Rectangle : longueur ${L} ${u}, largeur ${l} ${u}." `)}\n**Calculer son périmètre en ${u}.**`,
type: 'exact', answer: String(P),
hint1: 'Le périmètre est la longueur du tour de la figure : on additionne les longueurs des 4 côtés.',
hint2: `Formule : $P = 2 \\times (L + \\ell)$.`,
solution: `$$P = 2 \\times (${L} + ${l}) = 2 \\times ${L + l} = ${P}${this._6mU(u)}$$`,
_v: { k: '6M1.rect', L, l }
});
}
const shapes = [
{ name: 'un carré', n: 4 }, { name: 'un losange', n: 4 },
{ name: 'un triangle équilatéral', n: 3 }, { name: 'un hexagone régulier', n: 6 },
{ name: 'un pentagone régulier', n: 5 }
];
const sh = this.randChoice(shapes);
const u = this.randChoice(['cm', 'm', 'mm']);
let c;
do { c = this.randInt(3, 25); } while (c === sh.n);
return mk({
title: "Périmètre d'un polygone à côtés égaux",
statement: `${sh.name.charAt(0).toUpperCase() + sh.name.slice(1)} a des côtés de longueur $${c}${this._6mU(u)}$.\n**Quel est son périmètre en ${u} ?**`,
type: 'exact', answer: String(sh.n * c),
hint1: `Combien de côtés a ${sh.name} ? Ils ont tous la même longueur.`,
hint2: 'Le périmètre est la longueur du contour : pour un polygone dont tous les côtés ont la même longueur, P = nombre de côtés × longueur d\'un côté.',
solution: `${sh.name.charAt(0).toUpperCase() + sh.name.slice(1)} a ${sh.n} côtés de même longueur :\n$$P = ${sh.n} \\times ${c} = ${sh.n * c}${this._6mU(u)}$$`,
_v: { k: '6M1.reg', n: sh.n, c }
});
}
if (t === 2) {
const st = this.randChoice(['conv', 'poly', 'mix', 'side']);
if (st === 'conv') return conv(true);
if (st === 'poly') {
const n = this.randChoice([3, 4]);
const names = n === 3 ? ['AB', 'BC', 'CA'] : ['AB', 'BC', 'CD', 'DA'];
let sides, P;
do { sides = names.map(() => this._6r(this.randInt(25, 99) / 10)); P = this._6r(sides.reduce((a, b) => a + b, 0)); } while (2 * Math.max(...sides) > P - 0.8);
const fig = n === 3 ? 'le triangle $ABC$' : 'le quadrilatère $ABCD$';
return mk({
title: "Périmètre d'un polygone (décimaux)",
statement: `Dans ${fig}, on a : ${names.map((nm, i) => `$${nm} = ${T(sides[i])}\\text{ cm}$`).join(', ')}.\n**Calculer le périmètre de ${n === 3 ? 'ce triangle' : 'ce quadrilatère'} en cm.**`,
type: 'exact', answer: A(P),
hint1: 'Additionne les longueurs de tous les côtés.',
hint2: 'Pose l\'addition en alignant les virgules.',
solution: `$$P = ${sides.map(T).join(' + ')} = ${T(P)}\\text{ cm}$$`,
_v: { k: '6M1.sum', sides }
});
}
if (st === 'mix') {
const Lm = this._6r(this.randInt(11, 49) / 10);
const lcm = this.randInt(15, 95);
const P = this._6r(2 * (Lm * 100 + lcm));
return mk({
title: 'Périmètre avec des unités différentes',
statement: `Un rectangle mesure $${T(Lm)}\\text{ m}$ de longueur et $${lcm}\\text{ cm}$ de largeur.\n${this._6mRectSvg(`${X(Lm)} m`, `${lcm} cm`).replace('<svg ', `<svg role="img" aria-label="Rectangle : longueur ${X(Lm)} m, largeur ${lcm} cm." `)}\n**Calculer son périmètre en cm.**`,
type: 'exact', answer: A(P),
hint1: 'Avant de calculer, il faut exprimer les deux longueurs dans la même unité (ici le cm).',
hint2: 'Rappel : $1\\text{ m} = 100\\text{ cm}$ ; périmètre du rectangle : $P = 2 \\times (L + \\ell)$.',
solution: `$${T(Lm)}\\text{ m} = ${T(this._6r(Lm * 100))}\\text{ cm}$.\n$$P = 2 \\times (${T(this._6r(Lm * 100))} + ${lcm}) = 2 \\times ${T(this._6r(Lm * 100 + lcm))} = ${T(P)}\\text{ cm}$$`,
_v: { k: '6M1.rectmix', Lm, lcm }
}, 'Convertir');
}
if (Math.random() < 0.5) {
const c = this._6r(this.randInt(12, 150) / (Math.random() < 0.5 ? 1 : 10));
const P = this._6r(4 * c);
return mk({
title: "Retrouver le côté d'un carré",
statement: `Un carré a un périmètre de $${T(P)}\\text{ cm}$.\n**Quelle est la longueur de son côté, en cm ?**`,
type: 'exact', answer: A(c),
hint1: `On cherche le nombre qui, multiplié par quatre, donne ${X(P)}.`,
hint2: 'Un carré a quatre côtés de même longueur : son périmètre vaut quatre fois la longueur d\'un côté.',
solution: `**Étape 1 :** pour un carré de côté $c$, $P = 4 \\times c$.\n**Étape 2 :** $c = ${T(P)} \\div 4 = ${T(c)}$.\nLe côté du carré mesure **$${T(c)}\\text{ cm}$**.`,
_v: { k: '6M1.sqside', P }
}, 'Raisonner');
}
const L = this.randInt(8, 40), l = this.randInt(2, L - 1);
const P = 2 * (L + l);
return mk({
title: "Retrouver la largeur d'un rectangle",
statement: `Un rectangle a un périmètre de $${P}\\text{ m}$ et une longueur de $${L}\\text{ m}$.\n**Quelle est sa largeur, en m ?**`,
type: 'exact', answer: String(l),
hint1: 'La moitié du périmètre est égale à la longueur plus la largeur.',
hint2: 'Le périmètre d\'un rectangle est le double de la somme « longueur + largeur » : cette somme est donc la moitié du périmètre.',
solution: `**Étape 1 :** $P = 2 \\times (L + \\ell)$, donc $L + \\ell = ${P} \\div 2 = ${P / 2}\\text{ m}$ (demi-périmètre).\n**Étape 2 :** $\\ell = ${P / 2} - ${L} = ${l}\\text{ m}$.\nLa largeur du rectangle est **$${l}\\text{ m}$**.`,
_v: { k: '6M1.rectside', P, L }
}, 'Raisonner');
}
if (t === 3) {
const st = this.randChoice(['circ', 'circExact', 'lshape', 'circInv']);
if (st === 'circ') {
const isR = Math.random() < 0.5;
const r = this.randInt(3, 30);
const d = isR ? 2 * r : this.randInt(3, 40);
const res = this._6r(3.14 * d);
const giv = isR ? `de rayon $${r}\\text{ cm}$` : `de diamètre $${d}\\text{ cm}$`;
return mk({
title: "Périmètre d'un disque (valeur approchée)",
statement: `On considère un disque ${giv}.\n${this._6mCircleSvg(isR ? `${r} cm` : `${d} cm`, isR).replace('<svg ', `<svg role="img" aria-label="Disque de centre O. Un ${isR ? 'rayon' : 'diamètre'} est tracé, il mesure ${isR ? r : d} cm." `)}\n**Calculer le périmètre de ce disque en cm, en prenant $3{,}14$ comme valeur approchée de $\\pi$.**`,
type: 'exact', answer: A(res),
hint1: 'Le périmètre d\'un disque s\'obtient en multipliant son diamètre par $\\pi$ : $P = \\pi \\times d$.',
hint2: isR ? 'Attention : on te donne le rayon. Le diamètre est le double du rayon, puis $P \\approx 3{,}14 \\times d$.' : 'On remplace $\\pi$ par $3{,}14$ : $P \\approx 3{,}14 \\times d$.',
solution: `${isR ? `$d = 2 \\times ${r} = ${d}\\text{ cm}$.\n` : ''}$$P = \\pi \\times d \\approx 3{,}14 \\times ${d} = ${T(res)}\\text{ cm}$$`,
_v: { k: '6M1.circ', d }
});
}
if (st === 'circExact') {
const r = this.randInt(2, 15);
const u = this.randChoice(['cm', 'm', 'mm']);
const isR = Math.random() < 0.5;
const fmt = k => `$${k}\\pi${this._6mU(u)}$`;
const correct = fmt(2 * r);
const q = mk({
title: "Périmètre exact d'un disque",
statement: `Un disque a ${isR ? `un rayon de $${r}${this._6mU(u)}$` : `un diamètre de $${2 * r}${this._6mU(u)}$`}.\n**Quelle est la valeur exacte de son périmètre ?**`,
hint1: 'Le périmètre d\'un disque de diamètre $d$ est $\\pi \\times d$.',
hint2: isR ? 'On te donne le rayon : le diamètre en est le double. La valeur exacte s\'écrit avec la lettre $\\pi$.' : 'La valeur exacte garde la lettre $\\pi$ : on ne remplace pas $\\pi$ par $3{,}14$.',
solution: `$$P = \\pi \\times ${2 * r} = ${2 * r}\\pi${this._6mU(u)}$$`,
_v: { k: '6M1.circExact', r, u }
});
return this._6mcq(q, correct, [fmt(r), fmt(r * r), fmt(4 * r), fmt(2 * r + 2)]);
}
if (st === 'lshape') {
const W = this.randInt(8, 18), H = this.randInt(6, 15);
const a = this.randInt(2, W - 3), b = this.randInt(2, H - 3);
return mk({
title: 'Périmètre d\'une figure composée',
statement: `Voici une figure dont tous les angles sont droits (dimensions en cm, figure non à l'échelle).\n${this._6mLShapeSvg({ bottom: `${W} cm`, left: `${H} cm`, top: `${W - a} cm`, innerV: `${b} cm` }).replace('<svg ', `<svg role="img" aria-label="Rectangle dont le coin en haut à droite est enlevé. Côté du bas : ${W} cm. Côté de gauche : ${H} cm. Côté du haut : ${W - a} cm. Côté vertical du coin enlevé : ${b} cm. Les deux autres côtés n'ont pas de longueur écrite." `)}\n**Calculer le périmètre de cette figure en cm.**`,
type: 'exact', answer: String(2 * (W + H)),
hint1: 'Commence par trouver les deux longueurs manquantes à l\'aide des longueurs connues.',
hint2: 'Dans une figure dont tous les angles sont droits, la somme des segments horizontaux du haut est égale à la longueur du bas (de même pour les segments verticaux).',
solution: `Côtés manquants : $${W} - ${W - a} = ${a}\\text{ cm}$ et $${H} - ${b} = ${H - b}\\text{ cm}$.\n$$P = ${W} + ${H} + ${W - a} + ${b} + ${a} + ${H - b} = ${2 * (W + H)}\\text{ cm}$$`,
_v: { k: '6M1.lshape', W, H }
}, 'Raisonner');
}
const d = this.randInt(2, 40);
const L = this._6r(3.14 * d);
return mk({
title: 'Retrouver le diamètre d\'un disque',
statement: `En prenant $3{,}14$ comme valeur approchée de $\\pi$, on obtient pour le périmètre d'un disque la valeur $${T(L)}\\text{ cm}$.\n**Quel est son diamètre, en cm ?**`,
type: 'exact', answer: String(d),
hint1: 'Périmètre du disque $\\approx 3{,}14 \\times d$ : on cherche $d$.',
hint2: 'Pour retrouver un facteur, on divise le produit par l\'autre facteur.',
solution: `$3{,}14 \\times d \\approx ${T(L)}$, donc $d \\approx ${T(L)} \\div 3{,}14 = ${d}\\text{ cm}$.`,
_v: { k: '6M1.circInv', L }
}, 'Raisonner');
}
const st = this.randChoice(['stade', 'sqhalf', 'fence', 'wheel']);
if (st === 'stade') {
const L = this.randInt(20, 120), d = this.randInt(10, 60);
const res = this._6r(2 * L + 3.14 * d);
return mk({
title: 'Périmètre d\'une piste',
statement: `Une piste est formée de deux segments de longueur $${L}\\text{ m}$ et de deux demi-cercles de diamètre $${d}\\text{ m}$.\n${this._6mStadeSvg(`${L} m`, `${d} m`).replace('<svg ', `<svg role="img" aria-label="Piste formée de deux segments parallèles de ${L} m, reliés à chaque bout par un demi-cercle de diamètre ${d} m." `)}\n**Calculer la longueur d'un tour de piste en m (prendre $3{,}14$ pour $\\pi$).**`,
type: 'exact', answer: A(res),
hint1: 'Deux demi-cercles de même diamètre forment un cercle entier.',
hint2: 'Périmètre d\'un disque de diamètre $d$ : $\\pi \\times d$. N\'oublie pas les deux segments droits.',
solution: `Les deux demi-cercles forment un cercle de diamètre $${d}\\text{ m}$, qui mesure $\\pi \\times ${d} \\approx 3{,}14 \\times ${d} = ${T(this._6r(3.14 * d))}\\text{ m}$.\n$$\\text{Tour} \\approx 2 \\times ${L} + ${T(this._6r(3.14 * d))} = ${T(res)}\\text{ m}$$`,
_v: { k: '6M1.stade', L, d }
}, 'Modéliser');
}
if (st === 'sqhalf') {
const c = 2 * this.randInt(2, 25);
const res = this._6r(3 * c + 3.14 * c / 2);
return mk({
title: 'Carré surmonté d\'un demi-cercle',
statement: `La figure est formée d'un carré de côté $${c}\\text{ cm}$ et d'un demi-cercle de diamètre égal au côté du carré.\n${this._6mSqHalfSvg(`${c} cm`).replace('<svg ', `<svg role="img" aria-label="Carré de côté ${c} cm, prolongé à droite par un demi-cercle. Le côté commun est en pointillés." `)}\n**Calculer le périmètre de la figure en cm (prendre $3{,}14$ pour $\\pi$).**`,
type: 'exact', answer: A(res),
hint1: 'Le côté du carré en pointillés n\'est pas sur le contour : seuls 3 côtés comptent.',
hint2: 'Un demi-cercle mesure la moitié du périmètre du disque de même diamètre : $\\pi \\times d \\div 2$.',
solution: `Trois côtés du carré : $3 \\times ${c} = ${3 * c}\\text{ cm}$.\nDemi-cercle : $\\pi \\times ${c} \\div 2 \\approx 3{,}14 \\times ${c} \\div 2 = ${T(this._6r(3.14 * c / 2))}\\text{ cm}$.\n$$P \\approx ${3 * c} + ${T(this._6r(3.14 * c / 2))} = ${T(res)}\\text{ cm}$$`,
_v: { k: '6M1.sqhalf', c }
}, 'Modéliser');
}
if (st === 'fence') {
const L = this.randInt(15, 60), l = this.randInt(8, L - 2), g = this.randInt(2, 5);
const p = this._6r(this.randInt(25, 95) / 10);
const len = 2 * (L + l) - g;
const cost = this._6r(len * p);
return mk({
title: 'Clôturer un terrain',
statement: `Un terrain rectangulaire mesure $${L}\\text{ m}$ sur $${l}\\text{ m}$. On veut le clôturer en laissant un portail de $${g}\\text{ m}$ sans grillage. Le grillage coûte ${p.toFixed(2).replace('.', ',')} € le mètre.\n**Quel est le prix du grillage, en euros ?**`,
type: 'exact', answer: A(cost),
hint1: 'Calcule d\'abord le périmètre du terrain, puis retire la largeur du portail.',
hint2: 'Périmètre du rectangle : $P = 2 \\times (L + \\ell)$. Ensuite, prix total = longueur × prix d\'un mètre.',
solution: `Périmètre : $2 \\times (${L} + ${l}) = ${2 * (L + l)}\\text{ m}$. Grillage : $${2 * (L + l)} - ${g} = ${len}\\text{ m}$.\n$$\\text{Prix} = ${len} \\times ${T(p)} = ${T(cost)}$$\nLe grillage coûte ${cost.toFixed(2).replace('.', ',').replace(/\B(?=\d{3},)/, '\u202f')} €.`,
_v: { k: '6M1.fence', L, l, g, p }
}, 'Modéliser');
}
const d = this.randInt(40, 75), n = this.randInt(10, 60);
const res = this._6r(n * 3.14 * d);
return mk({
title: 'La roue de vélo',
statement: `Une roue de vélo a un diamètre de $${d}\\text{ cm}$. Elle fait ${n} tours complets sans glisser.\n**Quelle distance le vélo a-t-il parcourue, en cm ? (prendre $3{,}14$ pour $\\pi$)**`,
type: 'exact', answer: A(res),
hint1: 'À chaque tour, le vélo avance d\'une distance égale au périmètre de la roue.',
hint2: 'En un tour, la roue avance de son périmètre : $\\pi \\times d \\approx 3{,}14 \\times d$.',
solution: `Un tour : $\\pi \\times ${d} \\approx 3{,}14 \\times ${d} = ${T(this._6r(3.14 * d))}\\text{ cm}$.\nLa distance parcourue vaut environ :\n$$${n} \\times ${T(this._6r(3.14 * d))} = ${T(res)}\\text{ cm}$$`,
_v: { k: '6M1.wheel', d, n }
}, 'Modéliser');
},
generate6M2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const U = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const T = x => this._6tex(x), X = x => this._6txt(x), A = x => this._6ans(x);
const mk = (o, sk) => this._6mQ('6M2', t, o, sk);
const conv = (level) => {
let from, to, val, res;
for (let guard = 0; guard < 80; guard++) {
const i = this.randInt(3, 4), j = i + 1;
const toSmall = Math.random() < 0.55;
from = toSmall ? i : j; to = toSmall ? j : i;
if (level === 1) val = toSmall ? this.randInt(2, 95) : this.randInt(1, 99) * 100;
else val = this._6r(this.randInt(11, 999) / Math.pow(10, this.randInt(0, 2)));
res = this._6r(val * Math.pow(100, to - from));
const dec = (String(res).split('.')[1] || '').length;
if (dec <= 3 && res < 1e7 && res !== 10 && res !== 100 && val !== 100) break;
}
const big = U[Math.min(from, to)], small = U[Math.max(from, to)];
return mk({
title: level === 1 ? "Conversion d'aires" : "Conversion d'aires (nombres décimaux)",
statement: `Compléter la conversion suivante :\n$$${T(val)}${this._6mU(U[from], 2)} = \\dots${this._6mU(U[to], 2)}$$\n*(Donner seulement le nombre.)*`,
type: 'exact', answer: A(res),
hint1: `Imagine un carré de $1${this._6mU(big)}$ de côté, pavé par des carrés de $1${this._6mU(small)}$ de côté : combien de rangées, et combien de carreaux dans chaque rangée ?`,
hint2: `Comme $1${this._6mU(big)} = 10${this._6mU(small)}$, on a $1${this._6mU(big, 2)} = 10 \\times 10${this._6mU(small, 2)}$. Demande-toi si tu passes à une unité plus petite (il en faut davantage) ou plus grande (il en faut moins).`,
solution: `Comme $1${this._6mU(big, 2)} = 100${this._6mU(small, 2)}$, on ${to > from ? 'multiplie' : 'divise'} par $100$ :\n$$${T(val)}${this._6mU(U[from], 2)} = ${T(res)}${this._6mU(U[to], 2)}$$`,
_v: { k: '6M2.conv', val, from: U[from], to: U[to] }
}, 'Convertir');
};
if (t === 1) {
const st = this.randChoice(['rect', 'sq', 'conv']);
if (st === 'conv') return conv(1);
const u = this.randChoice(['cm', 'm', 'mm', 'km']);
if (st === 'rect') {
let L, l;
do { L = this.randInt(4, 20); l = this.randInt(2, L - 1); } while (L * l === 2 * (L + l));
return mk({
title: "Aire d'un rectangle",
statement: `Calculer l'aire du rectangle ci-dessous, en ${u}² (figure non à l'échelle).\n${this._6mRectSvg(`${L} ${u}`, `${l} ${u}`).replace('<svg ', `<svg role="img" aria-label="Rectangle : longueur ${L} ${u}, largeur ${l} ${u}." `)}`,
type: 'exact', answer: String(L * l),
hint1: "L'aire d'un rectangle est égale à Longueur × largeur.",
hint2: 'Rectangle de longueur $L$ et de largeur $\\ell$ : $\\mathcal{A} = L \\times \\ell$, en unités « carrées ».',
solution: `$$\\mathcal{A} = L \\times \\ell = ${L} \\times ${l} = ${L * l}${this._6mU(u, 2)}$$`,
_v: { k: '6M2.rect', L, l }
});
}
const c = this.randChoice([3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
return mk({
title: "Aire d'un carré",
statement: `Un carré a pour côté $${c}${this._6mU(u)}$.\n**Calculer son aire en ${u}².**`,
type: 'exact', answer: String(c * c),
hint1: "L'aire d'un carré est égale à côté × côté.",
hint2: 'Carré de côté $c$ : $\\mathcal{A} = c \\times c$ ; l\'aire s\'exprime en unités « carrées ».',
solution: `$$\\mathcal{A} = c \\times c = ${c} \\times ${c} = ${c * c}${this._6mU(u, 2)}$$`,
_v: { k: '6M2.sq', c }
});
}
if (t === 2) {
const st = this.randChoice(['conv', 'rectdec', 'side', 'aireperi']);
if (st === 'conv') return conv(2);
if (st === 'rectdec') {
let L, l;
do { L = this._6r(this.randInt(25, 99) / 10); l = this.randInt(2, 9); } while (Number.isInteger(L) || L <= l || L * l === 2 * (L + l));
const res = this._6r(L * l);
return mk({
title: "Aire d'un rectangle (décimaux)",
statement: `Un rectangle mesure $${T(L)}\\text{ m}$ de longueur et $${l}\\text{ m}$ de largeur.\n**Calculer son aire en m².**`,
type: 'exact', answer: A(res),
hint1: "Aire du rectangle = Longueur × largeur.",
hint2: 'Rectangle : $\\mathcal{A} = L \\times \\ell$. Pour multiplier un décimal par un entier, calcule comme avec des entiers puis place la virgule.',
solution: `$$\\mathcal{A} = ${T(L)} \\times ${l} = ${T(res)}\\text{ m}^2$$`,
_v: { k: '6M2.rect', L, l }
});
}
if (st === 'side') {
let L, l;
do { L = this.randInt(6, 25); l = this.randInt(2, L - 1); } while (L * l === 2 * (L + l));
const Ar = L * l;
return mk({
title: 'Retrouver une dimension',
statement: `Un rectangle a une aire de $${Ar}\\text{ cm}^2$ et une longueur de $${L}\\text{ cm}$.\n**Quelle est sa largeur, en cm ?**`,
type: 'exact', answer: String(l),
hint1: `On cherche le nombre qui, multiplié par ${L}, donne ${Ar}.`,
hint2: 'Aire du rectangle : $\\mathcal{A} = L \\times \\ell$ ; un facteur manquant s\'obtient par une division.',
solution: `$${L} \\times \\ell = ${Ar}$, donc $\\ell = ${Ar} \\div ${L} = ${l}\\text{ cm}$.`,
_v: { k: '6M2.side', A: Ar, L }
}, 'Raisonner');
}
let L, l;
do { L = this.randInt(3, 20); l = this.randInt(2, L); } while (L * l === 2 * (L + l));
const what = this.randChoice(['aire', 'périmètre']);
const fa = v => `$${v}\\text{ cm}^2$`, fp = v => `$${v}\\text{ cm}$`;
const area = L * l, per = 2 * (L + l);
const correct = what === 'aire' ? fa(area) : fp(per);
const shape = L === l ? `un carré de côté $${L}\\text{ cm}$` : `un rectangle de $${L}\\text{ cm}$ sur $${l}\\text{ cm}$`;
const q = mk({
title: 'Ne pas confondre aire et périmètre',
statement: `On considère ${shape}.\n**${what === 'aire' ? 'Quelle' : 'Quel'} est son ${what} ?**`,
hint1: "Le périmètre est une longueur (le tour, en cm) ; l'aire mesure la surface (en cm²).",
hint2: 'Rectangle : périmètre $P = 2 \\times (L + \\ell)$ (en cm) ; aire $\\mathcal{A} = L \\times \\ell$ (en cm²).',
solution: what === 'aire'
? `$$\\mathcal{A} = ${L} \\times ${l} = ${area}\\text{ cm}^2$$ (le périmètre, lui, vaut $${per}\\text{ cm}$).`
: `$$P = 2 \\times (${L} + ${l}) = ${per}\\text{ cm}$$ (l'aire, elle, vaut $${area}\\text{ cm}^2$).`,
_v: { k: '6M2.aireperi', L, l, what }
});
const distr = what === 'aire' ? [fa(per), fp(area), fa(L + l), fa(2 * L * l)] : [fp(area), fa(per), fp(L + l), fp(2 * L + l)];
return this._6mcq(q, correct, distr);
}
if (t === 3) {
const st = this.randChoice(['lshape', 'frame', 'mix']);
if (st === 'lshape') {
const W = this.randInt(8, 18), H = this.randInt(6, 15);
const a = this.randInt(2, W - 3), b = this.randInt(2, H - 3);
const res = W * H - a * b;
return mk({
title: "Aire d'une figure composée",
statement: `Tous les angles de cette figure sont droits (dimensions en cm, figure non à l'échelle).\n${this._6mLShapeSvg({ bottom: `${W} cm`, left: `${H} cm`, innerH: `${a} cm`, innerV: `${b} cm` }).replace('<svg ', `<svg role="img" aria-label="Rectangle de ${W} cm sur ${H} cm dont le coin en haut à droite, un rectangle de ${a} cm de large et ${b} cm de haut, est enlevé." `)}\n**Calculer l'aire de cette figure en cm².**`,
type: 'exact', answer: String(res),
hint1: 'La figure est un grand rectangle auquel on a enlevé un petit rectangle dans un coin.',
hint2: 'Aire par différence : aire de la figure = aire du grand rectangle − aire de la partie enlevée.',
solution: `Grand rectangle : $${W} \\times ${H} = ${W * H}\\text{ cm}^2$. Rectangle enlevé : $${a} \\times ${b} = ${a * b}\\text{ cm}^2$.\n$$\\mathcal{A} = ${W * H} - ${a * b} = ${res}\\text{ cm}^2$$`,
_v: { k: '6M2.lshape', W, H, a, b }
}, 'Raisonner');
}
if (st === 'frame') {
const W = this.randInt(12, 30), H = this.randInt(8, W - 2);
const w = this.randInt(3, W - 4), h = this.randInt(2, H - 3);
const res = W * H - w * h;
return mk({
title: 'Aire d\'un cadre',
statement: `Un cadre rectangulaire mesure $${W}\\text{ cm}$ sur $${H}\\text{ cm}$. On découpe en son centre une ouverture rectangulaire de $${w}\\text{ cm}$ sur $${h}\\text{ cm}$.\n${this._6mFrameSvg(`${W} cm × ${H} cm`, `${w} cm × ${h} cm`).replace('<svg ', `<svg role="img" aria-label="Rectangle coloré de ${W} cm sur ${H} cm, avec au centre une ouverture rectangulaire de ${w} cm sur ${h} cm." `)}\n**Quelle est l'aire de la partie colorée, en cm² ?**`,
type: 'exact', answer: String(res),
hint1: "On calcule l'aire du grand rectangle, puis on retire celle de l'ouverture.",
hint2: 'Aire par différence : aire colorée = aire du grand rectangle − aire de l\'ouverture, avec $\\mathcal{A} = L \\times \\ell$.',
solution: `$$\\mathcal{A} = ${W} \\times ${H} - ${w} \\times ${h} = ${W * H} - ${w * h} = ${res}\\text{ cm}^2$$`,
_v: { k: '6M2.frame', W, H, w, h }
}, 'Raisonner');
}
const Lm = this._6r(this.randInt(11, 39) / 10), lcm = this.randInt(12, 90);
const res = this._6r(Lm * 100 * lcm);
return mk({
title: 'Aire avec des unités différentes',
statement: `Une planche rectangulaire mesure $${T(Lm)}\\text{ m}$ de long et $${lcm}\\text{ cm}$ de large.\n**Calculer son aire en cm².**`,
type: 'exact', answer: A(res),
hint1: 'Exprime d\'abord les deux dimensions dans la même unité : le cm.',
hint2: 'Rappel : $1\\text{ m} = 100\\text{ cm}$ ; aire du rectangle $\\mathcal{A} = L \\times \\ell$.',
solution: `$${T(Lm)}\\text{ m} = ${T(this._6r(Lm * 100))}\\text{ cm}$.\n$$\\mathcal{A} = ${T(this._6r(Lm * 100))} \\times ${lcm} = ${T(res)}\\text{ cm}^2$$`,
_v: { k: '6M2.mix', Lm, lcm }
}, 'Convertir');
}
const st = this.randChoice(['tri', 'paint', 'sameperi', 'tiles']);
if (st === 'tri') {
let a, b;
do { a = this.randInt(3, 20); b = this.randInt(3, 20); } while (a * b === 2 * (a + b));
const res = this._6r(a * b / 2);
return mk({
title: "Défi : aire d'un triangle rectangle (pour aller plus loin)",
statement: `Le triangle ci-dessous est rectangle ; ses côtés de l'angle droit mesurent $${a}\\text{ cm}$ et $${b}\\text{ cm}$.\n${this._6mTriSvg(`${a} cm`, `${b} cm`).replace('<svg ', `<svg role="img" aria-label="Triangle rectangle. Côtés de l'angle droit : ${a} cm et ${b} cm." `)}\n**Calculer son aire en cm².** *(Astuce : c'est la moitié d'un rectangle.)*`,
type: 'exact', answer: A(res),
hint1: `Deux triangles identiques à celui-ci forment un rectangle de $${a}\\text{ cm}$ sur $${b}\\text{ cm}$.`,
hint2: 'Un triangle rectangle est la moitié d\'un rectangle de mêmes dimensions : calcule l\'aire de ce rectangle, puis prends-en la moitié.',
solution: `Rectangle : $${a} \\times ${b} = ${a * b}\\text{ cm}^2$. Le triangle en est la moitié :\n$$\\mathcal{A} = ${a * b} \\div 2 = ${T(res)}\\text{ cm}^2$$`,
_v: { k: '6M2.tri', a, b }
}, 'Raisonner');
}
if (st === 'paint') {
let W, H, w, h, c, area, pots;
do {
W = this.randInt(4, 9); H = this.randInt(2, 3);
w = this._6r(this.randInt(8, 25) / 10); h = this._6r(this.randInt(8, 14) / 10);
c = this.randChoice([2, 3, 4, 5]);
area = this._6r(W * H - w * h);
pots = Math.ceil(this._6r(area / c) - 1e-9);
} while (Math.ceil(W * H / c) === pots && Math.random() < 0.95);
const centieme = this._6r(Math.round(area / c * 100) / 100), quotient = Number.isInteger(centieme) ? this._6r(Math.round(area / c * 1000) / 1000) : centieme;
return mk({
title: 'Peindre un mur',
statement: `Un mur rectangulaire mesure $${W}\\text{ m}$ sur $${H}\\text{ m}$. Il contient une fenêtre de $${T(w)}\\text{ m}$ sur $${T(h)}\\text{ m}$ qu'on ne peint pas. Un pot de peinture permet de couvrir $${c}\\text{ m}^2$.\n**Combien de pots faut-il acheter au minimum ?**`,
type: 'exact', answer: String(pots),
hint1: 'Calcule l\'aire à peindre : aire du mur moins aire de la fenêtre.',
hint2: 'Aire d\'un rectangle : $L \\times \\ell$. On ne peut acheter qu\'un nombre entier de pots : on arrondit au nombre entier supérieur.',
solution: `Aire à peindre : $${W} \\times ${H} - ${T(w)} \\times ${T(h)} = ${W * H} - ${T(this._6r(w * h))} = ${T(area)}\\text{ m}^2$.\nNombre de pots : $${T(area)} \\div ${c} ${Math.abs(area / c - quotient) < 1e-9 ? '=' : '\\approx'} ${T(quotient)}$, donc il faut **${pots} pots**.`,
_v: { k: '6M2.paint', W, H, w, h, c }
}, 'Modéliser');
}
if (st === 'sameperi') {
let L, l;
do { L = this.randInt(5, 24); l = this.randInt(2, L - 1); } while ((L + l) % 2 !== 0 || L + l === 8);
const c = (L + l) / 2;
return mk({
title: 'Même périmètre, aires différentes',
statement: `Un rectangle mesure $${L}\\text{ cm}$ sur $${l}\\text{ cm}$. Un carré a le **même périmètre** que ce rectangle.\n**Quelle est l'aire du carré, en cm² ?**`,
type: 'exact', answer: String(c * c),
hint1: 'Calcule le périmètre du rectangle, puis déduis-en le côté du carré.',
hint2: 'Rectangle : $P = 2 \\times (L + \\ell)$. Carré : $P = 4 \\times c$ et $\\mathcal{A} = c \\times c$.',
solution: `**Étape 1 :** périmètre du rectangle : $2 \\times (${L} + ${l}) = ${2 * (L + l)}\\text{ cm}$.\n**Étape 2 :** le carré a le même périmètre, donc son côté mesure $${2 * (L + l)} \\div 4 = ${c}\\text{ cm}$.\n**Étape 3 :** $$\\mathcal{A} = ${c} \\times ${c} = ${c * c}\\text{ cm}^2$$ L'aire du carré est **$${c * c}\\text{ cm}^2$** (le rectangle n'a que $${L * l}\\text{ cm}^2$ : même périmètre ne veut pas dire même aire).`,
_v: { k: '6M2.sameperi', L, l }
}, 'Raisonner');
}
const c = this.randChoice([10, 20, 25, 50]);
const perM = 100 / c;
const L = this.randInt(2, 8), l = this.randInt(2, 6);
const n = L * perM * l * perM;
return mk({
title: 'Carreler une pièce',
statement: `Le sol d'une pièce rectangulaire mesure $${L}\\text{ m}$ sur $${l}\\text{ m}$. On le recouvre de carreaux carrés de $${c}\\text{ cm}$ de côté, sans découpe.\n**Combien de carreaux faut-il ?**`,
type: 'exact', answer: String(n),
hint1: 'Cherche combien de carreaux on peut aligner sur un mètre, puis sur la longueur et sur la largeur de la pièce.',
hint2: 'Rappel : un mètre vaut cent centimètres. Les carreaux forment des rangées : nombre total = nombre de rangées × nombre de carreaux par rangée.',
solution: `**Étape 1 :** on convertit : $${L}\\text{ m} = ${L * 100}\\text{ cm}$ et $${l}\\text{ m} = ${l * 100}\\text{ cm}$.\n**Étape 2 :** sur la longueur : $${L * 100} \\div ${c} = ${L * perM}$ carreaux ; sur la largeur : $${l * 100} \\div ${c} = ${l * perM}$ carreaux.\n**Étape 3 :** $$${L * perM} \\times ${l * perM} = ${n}\\text{ carreaux}$$ Il faut **${n} carreaux**.`,
_v: { k: '6M2.tiles', L, l, c }
}, 'Modéliser');
},
generate6M3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const T = x => this._6tex(x), X = x => this._6txt(x), A = x => this._6ans(x);
const mk = (o, sk) => this._6mQ('6M3', t, o, sk);
const V = { 'L': 1000, 'dm³': 1000, 'cm³': 1, 'mL': 1, 'cL': 10, 'dL': 100, 'm³': 1000000 };
const tex = u => u.endsWith('³') ? this._6mU(u.slice(0, -1), 3) : this._6mU(u);
const conv = (decimal) => {
const pairs = decimal
? [['L', 'mL'], ['mL', 'L'], ['cL', 'L'], ['L', 'cL'], ['dL', 'L'], ['L', 'dL'], ['dL', 'mL'], ['mL', 'cL'], ['cL', 'dL']]
: [['L', 'mL'], ['mL', 'L'], ['L', 'cL'], ['cL', 'L'], ['L', 'dL'], ['dL', 'L'], ['dL', 'cL'], ['cL', 'mL']];
let from, to, val, res;
for (let guard = 0; guard < 80; guard++) {
[from, to] = this.randChoice(pairs);
if (decimal) val = this._6r(this.randInt(11, 999) / Math.pow(10, this.randInt(0, 2)));
else val = V[from] >= V[to] ? this.randInt(2, 60) : this.randInt(1, 40) * (V[to] / V[from]);
res = this._6r(val * V[from] / V[to]);
const dec = (String(res).split('.')[1] || '').length;
if (dec <= 3 && res < 1e7 && ![1, 10, 100, 1000].includes(res)) break;
}
return mk({
title: decimal ? 'Contenances (décimaux)' : 'Contenances',
statement: `Compléter :\n$$${T(val)}${tex(from)} = \\dots${tex(to)}$$\n*(Rappel : $1\\text{ L} = 10\\text{ dL} = 100\\text{ cL} = 1\\,000\\text{ mL}$.)*`,
type: 'exact', answer: A(res),
hint1: 'Range les unités dans l\'ordre L, dL, cL, mL : chaque unité vaut 10 fois la suivante.',
hint2: `Des ${from} aux ${to}, l'unité est ${V[from] > V[to] ? 'plus petite' : 'plus grande'} : le nombre obtenu sera donc ${V[from] > V[to] ? 'plus grand' : 'plus petit'} que $${T(val)}$.`,
solution: `On utilise $1\\text{ L} = 10\\text{ dL} = 100\\text{ cL} = 1\\,000\\text{ mL}$ :\n$$${T(val)}${tex(from)}${from === 'mL' || to === 'mL' ? '' : ` = ${T(this._6r(val * V[from]))}\\text{ mL}`} = ${T(res)}${tex(to)}$$\nRéponse : **$${T(res)}$** ${to}.`,
_v: { k: '6M3.conv', val, from, to }
}, 'Convertir');
};
if (t === 1) {
const st = this.randChoice(['count', 'cube', 'conv']);
if (st === 'conv') return conv(false);
if (st === 'count') {
const a = this.randInt(2, 7), b = this.randInt(2, 6), c = this.randInt(2, 6);
return mk({
title: 'Compter des cubes unités',
statement: `Un pavé droit est construit avec des petits cubes identiques de $1\\text{ cm}^3$ : ${a} cubes dans la longueur, ${b} dans la largeur et ${c} dans la hauteur.\n${this._6mPaveSvg(`${a} cubes`, `${b} cubes`, `${c} cubes`)}\n**Quel est le volume de ce pavé, en cm³ ?**`,
type: 'exact', answer: String(a * b * c),
hint1: `Une couche contient ${a} × ${b} cubes.`,
hint2: `Il y a ${c} couches identiques.`,
solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes. Avec ${c} couches :\n$$${a * b} \\times ${c} = ${a * b * c}\\text{ cubes, soit } ${a * b * c}\\text{ cm}^3$$`,
_v: { k: '6M3.count', a, b, c }
});
}
const X = (x) => this._6tex(x), fin = (title, v, statement, hint1, hint2, solution, F) => this._6mQ('6M3', 1, { title, type: 'exact', statement, answer: this._6ans(v), placeholder: v === 30 ? 'Ex : 40' : 'Ex : 30', hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._6ans(x), m })), _v: { k: '6M3.lu', f: 1 } }, 'Calculer');
const f = this.randInt(0, 5), c = f < 2 ? this.randChoice([3, 4, 5, 7, 8, 9, 10, 11, 12, 20]) : this.randInt(3, 10, [6]), T = 'Un grand cube de petits cubes', u = '$1\\text{ cm}^3$', k = c * c, V = k * c;
const F = [[k, 'C\'est le nombre de petits cubes d\'une seule couche. Combien y a-t-il de couches ?'], [3 * c, 'Tu as additionné. Des couches identiques se comptent avec une multiplication.'], [6 * k, 'Tu as compté les carrés visibles sur les six faces. Il faut aussi les petits cubes de l\'intérieur.']];
const sol = `Une couche : $${c} \\times ${c} = ${k}$ petits cubes. Il y a $${c}$ couches :\n$$${k} \\times ${c} = ${X(V)}$$`;
if (f === 4) return fin(T, V - k, `On construit un grand cube avec des petits cubes de ${u}. Le grand cube terminé doit avoir $${c}$ petits cubes sur chaque arête. Pour l'instant, il manque toute la couche du haut.\n**Quel est le volume du solide déjà construit, en cm³ ?**`,
'Compte les petits cubes d\'une couche. Combien de couches sont déjà posées ?', `Une couche est un carré de $${c}$ rangées de $${c}$ petits cubes. Le cube terminé a $${c}$ couches, et il en manque une.`, `Une couche : $${c} \\times ${c} = ${k}$ petits cubes. Il y a $${c} - 1 = ${c - 1}$ couches déjà posées :\n$$${k} \\times ${c - 1} = ${X(V - k)}$$\nLe volume est de $${X(V - k)}\\text{ cm}^3$.`,
[[V, 'C\'est le volume du cube terminé. Il manque encore une couche.'], F[0], [V - 1, 'Il manque toute une couche, pas un seul petit cube.'], [V - c, 'Tu as retiré une rangée. Il manque toute une couche.']]);
if (f === 5) return fin(T, V, `Une boîte cubique a une arête intérieure de $${c}\\text{ cm}$.\n**Combien de petits cubes de ${u} faut-il pour la remplir entièrement ?**`,
'Compte les petits cubes d\'une couche, puis le nombre de couches.', `Au fond de la boîte, on pose $${c}$ rangées de $${c}$ petits cubes.`, `${sol}\nIl faut **$${X(V)}$ petits cubes**.`, F);
return fin(T, V, f < 2 ? `Un grand cube plein est construit avec des petits cubes de ${u} : il y a $${c}$ petits cubes sur chaque arête.\n**Quel est le volume du grand cube, en cm³ ?**` : `On empile $${c}$ couches identiques. Chaque couche est un carré de $${c}$ rangées de $${c}$ petits cubes de ${u}.\n**Quel est le volume du solide obtenu, en cm³ ?**`,
'Compte les petits cubes d\'une couche, puis le nombre de couches.', `Une couche est un carré de $${c}$ rangées de $${c}$ petits cubes.`, `${sol}\nLe volume est de $${X(V)}\\text{ cm}^3$.`, F);
}
if (t === 2) {
const st = this.randChoice(['pave', 'conv', 'height']);
if (st === 'conv') return conv(true);
if (st === 'pave') {
const L = this.randInt(3, 15), l = this.randInt(2, 10), h = this.randInt(2, 12);
return mk({
title: 'Remplir un pavé avec des cubes',
statement: `On remplit exactement un pavé droit de $${L}\\text{ cm}$ de long, $${l}\\text{ cm}$ de large et $${h}\\text{ cm}$ de haut avec des cubes de $1\\text{ cm}$ d'arête (figure non à l'échelle).\n${this._6mPaveSvg(`${L} cm`, `${l} cm`, `${h} cm`)}\n**Quel est son volume, en cm³ ?**`,
type: 'exact', answer: String(L * l * h),
hint1: 'Imagine le remplissage couche par couche : compte les cubes posés sur le fond, puis le nombre de couches.',
hint2: `Sur le fond, il y a ${L} rangées de ${l} cubes.`,
solution: `**Étape 1 :** une couche sur le fond contient $${L} \\times ${l} = ${L * l}$ cubes.\n**Étape 2 :** il y a ${h} couches : $$${L * l} \\times ${h} = ${T(L * l * h)}\\text{ cubes, soit } ${T(L * l * h)}\\text{ cm}^3$$`,
_v: { k: '6M3.pave', L, l, h }
});
}
let L, l, h;
do { L = this.randInt(3, 15); l = this.randInt(2, 10); h = this.randInt(3, 12); } while (h === L || h === l);
const Vol = L * l * h;
return mk({
title: 'Retrouver le nombre de couches',
statement: `Un pavé droit plein est formé de $${T(Vol)}$ cubes de $1\\text{ cm}^3$. Sa couche du bas compte ${L} cubes de long et ${l} cubes de large.\n**Combien de couches ce pavé a-t-il ?**`,
type: 'exact', answer: String(h), placeholder: 'Ex : 5',
hint1: 'Calcule d\'abord le nombre de cubes d\'une couche, puis cherche combien de couches il faut pour atteindre le total.',
hint2: `Une couche contient ${L} × ${l} cubes : cherche par quel nombre la multiplier pour obtenir $${T(Vol)}$.`,
solution: `**Étape 1 :** une couche contient $${L} \\times ${l} = ${L * l}$ cubes.\n**Étape 2 :** $${L * l} \\times n = ${T(Vol)}$, donc $n = ${T(Vol)} \\div ${L * l} = ${h}$.\nLe pavé a **${h} couches**.`,
_v: { k: '6M3.height', V: Vol, L, l }
}, 'Raisonner');
}
if (t === 3) {
const st = this.randChoice(['remove', 'remove', 'aqua', 'pavedec']);
if (st === 'aqua') {
const L = 5 * this.randInt(6, 20), l = 5 * this.randInt(4, 10), h = 5 * this.randInt(4, 10);
const res = this._6r(L * l * h / 1000);
return mk({
title: "Pour aller plus loin : contenance d'un aquarium",
statement: `**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nUn aquarium a la forme d'un pavé droit de $${L}\\text{ cm}$ de long, $${l}\\text{ cm}$ de large et $${h}\\text{ cm}$ de haut.\n${this._6mPaveSvg(`${L} cm`, `${l} cm`, `${h} cm`)}\n**Quelle est sa contenance, en litres ?**`,
type: 'exact', answer: A(res),
hint1: 'Calcule le volume en cm³, puis convertis : 1 L = 1 000 cm³.',
hint2: `Une couche posée sur le fond contient ${L} × ${l} cubes de $1\\text{ cm}^3$, et il y a ${h} couches.`,
solution: `**Étape 1 :** $$\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${T(L * l * h)}\\text{ cm}^3$$\n**Étape 2 :** $1\\text{ L} = 1\\,000\\text{ cm}^3$, donc on divise par $1\\,000$ : $${T(L * l * h)}\\text{ cm}^3 = ${T(res)}\\text{ L}$.\nL'aquarium contient **$${T(res)}\\text{ L}$**.`,
_v: { k: '6M3.aqua', L, l, h }
}, 'Modéliser');
}
if (st === 'pavedec') {
const L = this._6r(this.randInt(15, 95) / 10), l = this.randInt(2, 8), h = this.randInt(2, 9);
const res = this._6r(L * l * h);
return mk({
title: "Pour aller plus loin : volume d'un pavé (décimaux)",
statement: `**Pour aller plus loin** : le volume d'un pavé droit se calcule en multipliant ses trois dimensions, même décimales.\nUn pavé droit mesure $${T(L)}\\text{ m}$ sur $${l}\\text{ m}$ sur $${h}\\text{ m}$.\n**Calculer son volume en m³.**`,
type: 'exact', answer: A(res),
hint1: 'Volume = Longueur × largeur × hauteur.',
hint2: 'Pavé droit : $\\mathcal{V} = L \\times \\ell \\times h$. On peut multiplier dans l\'ordre que l\'on veut : commence par les deux entiers.',
solution: `$$\\mathcal{V} = ${T(L)} \\times ${l} \\times ${h} = ${T(L)} \\times ${l * h} = ${T(res)}\\text{ m}^3$$`,
_v: { k: '6M3.pave', L, l, h }
});
}
const a = this.randInt(3, 7), b = this.randInt(2, 5), c = this.randInt(2, 5);
const r = this.randInt(2, a * b - 1);
return mk({
title: 'Assemblage de cubes incomplet',
statement: `Léa construit un pavé de ${a} cubes de long, ${b} cubes de large et ${c} cubes de haut, avec des cubes de $1\\text{ cm}^3$. Puis elle retire ${r} cubes de la couche du dessus.\n**Quel est le volume du solide obtenu, en cm³ ?**`,
type: 'exact', answer: String(a * b * c - r),
hint1: 'Calcule d\'abord le nombre de cubes du pavé complet.',
hint2: `Une couche contient ${a} × ${b} cubes et il y a ${c} couches ; pense ensuite aux cubes retirés.`,
solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes. Avec ${c} couches : $${a * b} \\times ${c} = ${a * b * c}$ cubes.\nOn retire ${r} cubes : $$${a * b * c} - ${r} = ${a * b * c - r}\\text{ cubes, soit } ${a * b * c - r}\\text{ cm}^3$$`,
_v: { k: '6M3.remove', a, b, c, r }
}, 'Raisonner');
}
const st = this.randChoice(['fit', 'fit', 'fill', 'level']);
if (st === 'fill') {
let L, l, h, Vol, divs;
do {
L = this.randInt(4, 12); l = this.randInt(3, 8); h = this.randInt(3, 9);
Vol = L * l * h;
divs = [];
for (let d = 4; d <= 30; d++) if (Vol % d === 0 && Vol / d >= 3) divs.push(d);
} while (!divs.length);
const d = this.randChoice(divs);
return mk({
title: 'Remplir une cuve',
statement: `**Pour aller plus loin** : on admet que $1\\text{ dm}^3 = 1\\text{ L}$.\nUne cuve a la forme d'un pavé droit de $${L}\\text{ dm}$ sur $${l}\\text{ dm}$ sur $${h}\\text{ dm}$. Un robinet débite ${d} litres par minute.\n**Combien de minutes faut-il pour remplir la cuve vide ?**`,
type: 'exact', answer: String(Vol / d),
hint1: 'Calcule le volume de la cuve en litres, puis cherche combien de minutes il faut au robinet pour le fournir.',
hint2: 'Pavé droit : $\\mathcal{V} = L \\times \\ell \\times h$ ; $1\\text{ dm}^3 = 1\\text{ L}$.',
solution: `**Étape 1 :** $\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${Vol}\\text{ dm}^3 = ${Vol}\\text{ L}$.\n**Étape 2 :** chaque minute, le robinet verse ${d} L : $$${Vol} \\div ${d} = ${Vol / d}$$ Il faut **${Vol / d} minutes** pour remplir la cuve.`,
_v: { k: '6M3.fill', L, l, h, d }
}, 'Modéliser');
}
if (st === 'fit') {
const s = this.randChoice([2, 3, 4, 5]);
const p = this.randInt(2, 6), q2 = this.randInt(2, 5), r = this.randInt(2, 5);
const L = s * p, l = s * q2, h = s * r;
return mk({
title: 'Ranger des cubes dans une boîte',
statement: `Une boîte en forme de pavé droit mesure intérieurement $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ sur $${h}\\text{ cm}$. On la remplit entièrement de cubes de $${s}\\text{ cm}$ d'arête.\n**Combien de cubes peut-on y ranger ?**`,
type: 'exact', answer: String(p * q2 * r),
hint1: `Combien de cubes de ${s} cm tiennent sur la longueur ? sur la largeur ? sur la hauteur ?`,
hint2: 'Les cubes se rangent en couches : nombre total = (cubes en longueur) × (cubes en largeur) × (cubes en hauteur).',
solution: `On aligne $${p}$ cubes sur la longueur, $${q2}$ sur la largeur et $${r}$ sur la hauteur :\n$$${p} \\times ${q2} \\times ${r} = ${p * q2 * r}\\text{ cubes}$$`,
_v: { k: '6M3.fit', L, l, h, s }
}, 'Raisonner');
}
const L = 10 * this.randInt(3, 10), l = 10 * this.randInt(2, 6), hh = this.randInt(5, 30);
const Vl = this._6r(L * l * hh / 1000);
return mk({
title: "Hauteur d'eau dans un aquarium",
statement: `**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nLe fond d'un aquarium est un rectangle de $${L}\\text{ cm}$ sur $${l}\\text{ cm}$. On y verse $${T(Vl)}\\text{ L}$ d'eau.\n**À quelle hauteur, en cm, l'eau monte-t-elle ?**`,
type: 'exact', answer: String(hh),
hint1: 'Convertis le volume d\'eau en cm³ : 1 L = 1 000 cm³.',
hint2: 'L\'eau forme un pavé droit : $\\mathcal{V} = (\\text{aire du fond}) \\times h$, donc $h = \\mathcal{V} \\div (\\text{aire du fond})$.',
solution: `$${T(Vl)}\\text{ L} = ${T(L * l * hh)}\\text{ cm}^3$. Aire du fond : $${L} \\times ${l} = ${T(L * l)}\\text{ cm}^2$.\n$$h = ${T(L * l * hh)} \\div ${T(L * l)} = ${hh}\\text{ cm}$$`,
_v: { k: '6M3.level', L, l, V: Vl }
}, 'Modéliser');
},
generate6M4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const T = x => this._6tex(x), A = x => this._6ans(x);
const D = m => this._6mDur(m), Hr = m => this._6mHour(m);
const mk = (o, sk) => this._6mQ('6M4', t, o, sk);
if (t === 1) {
const st = this.randChoice(['tomin', 'tohm', 'tosec']);
if (st === 'tomin') {
const h = this.randInt(1, 6), m = this.randInt(1, 59);
const txt = m === 0 ? `${h} h` : `${h} h ${m} min`;
return mk({
title: 'Convertir en minutes',
statement: `Convertir **${txt}** en minutes.`,
type: 'exact', answer: String(h * 60 + m), placeholder: 'Ex : 135',
hint1: 'Convertis d\'abord les heures en minutes, puis ajoute les minutes restantes.',
hint2: 'Une heure compte soixante minutes.',
solution: `**Étape 1 :** $${h}\\text{ h} = ${h} \\times 60\\text{ min} = ${h * 60}\\text{ min}$.\n**Étape 2 :** $$${h * 60} + ${m} = ${h * 60 + m}\\text{ min}$$ Donc ${txt} = **${h * 60 + m} min**.`,
_v: { k: '6M4.tomin', h, m }
}, 'Convertir');
}
if (st === 'tohm') {
let n;
do { n = this.randInt(65, 299); } while (n % 60 === 0);
const correct = D(n);
const wrong = [];
if (Math.floor(n / 100) >= 1 && n % 100 < 60) wrong.push(`${Math.floor(n / 100)} h ${n % 100} min`);
wrong.push(D(n + 60), D(n - 60), D(n + 10), D(n - 10));
const q = mk({
title: 'Convertir des minutes en heures et minutes',
statement: `À quelle durée correspondent **${n} minutes** ?`,
hint1: '1 h = 60 min : cherche combien de fois 60 « rentre » dans le nombre de minutes.',
hint2: `Division euclidienne de ${n} par 60.`,
solution: `$${n} = ${Math.floor(n / 60)} \\times 60 + ${n % 60}$, donc ${n} min = **${correct}**.\n(Attention : une heure ne compte pas 100 minutes !)`,
_v: { k: '6M4.tohm', n }
}, 'Convertir');
return this._6mcq(q, correct, wrong.filter(w => !/^-|^0 /.test(w)));
}
const m = this.randInt(1, 9), s = this.randInt(1, 59);
return mk({
title: 'Convertir en secondes',
statement: `Convertir **${m} min ${s} s** en secondes.`,
type: 'exact', answer: String(m * 60 + s), placeholder: 'Ex : 200',
hint1: 'Convertis d\'abord les minutes en secondes, puis ajoute les secondes restantes.',
hint2: '1 min = 60 s.',
solution: `**Étape 1 :** $${m}\\text{ min} = ${m} \\times 60\\text{ s} = ${m * 60}\\text{ s}$.\n**Étape 2 :** $$${m * 60} + ${s} = ${m * 60 + s}\\text{ s}$$ Donc ${m} min ${s} s = **${m * 60 + s} s**.`,
_v: { k: '6M4.tosec', m, s }
}, 'Convertir');
}
if (t === 2) {
const st = this.randChoice(['between', 'end', 'days']);
if (st === 'between') {
let s, d;
do { s = this.randInt(7 * 12, 18 * 12) * 5; d = this.randInt(8, 30) * 5; } while (s % 60 === 0 || (s + d) % 60 === 0);
return mk({
title: 'Calculer une durée en minutes',
statement: `Un match commence à **${Hr(s)}** et se termine à **${Hr(s + d)}** le même jour.\n**Combien de minutes a-t-il duré ?**`,
type: 'exact', answer: String(d), placeholder: 'Ex : 95',
hint1: 'Passe par une heure « ronde » intermédiaire.',
hint2: 'Durée = horaire de fin − horaire de début ; une heure compte soixante minutes. Méthode du « saut » : on complète d\'abord jusqu\'à l\'heure ronde.',
solution: `**Méthode du saut :** de ${Hr(s)} à ${Hr(Math.ceil(s / 60) * 60)} : ${Math.ceil(s / 60) * 60 - s} min` + (s + d > Math.ceil(s / 60) * 60 ? ` ; puis de ${Hr(Math.ceil(s / 60) * 60)} à ${Hr(s + d)} : ${s + d - Math.ceil(s / 60) * 60} min.\nTotal : $${Math.ceil(s / 60) * 60 - s} + ${s + d - Math.ceil(s / 60) * 60} = ${d}$ min.` : '.') + `\nLe match a duré ${d < 60 ? '' : `${D(d)}, soit `}**${d} min**.`,
_v: { k: '6M4.between', s, e: s + d }
}, 'Calculer');
}
if (st === 'end') {
const s = this.randInt(7 * 12, 17 * 12) * 5;
const d = this.randInt(15, 36) * 5;
const correct = Hr(s + d);
const q = mk({
title: 'Calculer un horaire de fin',
statement: `Un film dure **${D(d)}**. La séance commence à **${Hr(s)}**.\n**À quelle heure le film se termine-t-il ?**`,
hint1: 'Ajoute d\'abord les heures, puis les minutes.',
hint2: 'Si tu obtiens 60 minutes ou plus, convertis 60 min en 1 h.',
solution: `Horaire de fin = horaire de début + durée.\nOn ajoute ${D(d)} à ${Hr(s)} : cela fait ${Math.floor(s / 60) + Math.floor(d / 60)} h et ${s % 60 + d % 60} min` + (s % 60 + d % 60 >= 60 ? `, or ${s % 60 + d % 60} min = 1 h ${s % 60 + d % 60 - 60} min` : '') + `.\nLe film se termine à **${correct}**.`,
_v: { k: '6M4.end', s, d }
}, 'Calculer');
return this._6mcq(q, correct, [Hr(s + d + 40), Hr(s + d - 60), Hr(s + d + 60), Hr(s + d - 40)]);
}
const j = this.randInt(1, 6), h = this.randInt(1, 23);
return mk({
title: 'Jours et heures',
statement: `Convertir **${j} jour${j > 1 ? 's' : ''} et ${h} h** en heures.`,
type: 'exact', answer: String(24 * j + h), placeholder: 'Ex : 50',
hint1: 'Convertis d\'abord les jours en heures, puis ajoute les heures restantes.',
hint2: '1 jour = 24 h.',
solution: `**Étape 1 :** $${j}\\text{ j} = ${j} \\times 24\\text{ h} = ${24 * j}\\text{ h}$.\n**Étape 2 :** $$${24 * j} + ${h} = ${24 * j + h}\\text{ h}$$ Donc la durée vaut **${24 * j + h} h**.`,
_v: { k: '6M4.days', j, h }
}, 'Convertir');
}
if (t === 3) {
const st = this.randChoice(['betweenhm', 'start', 'sum']);
if (st === 'betweenhm') {
const s = this.randInt(6 * 12, 14 * 12) * 5 + this.randInt(0, 4);
let d;
do { d = this.randInt(70, 420); } while (d % 60 === 0);
const correct = D(d);
const q = mk({
title: 'Durée entre deux horaires',
statement: `Un train part à **${Hr(s)}** et arrive à **${Hr(s + d)}** le même jour.\n**Quelle est la durée du trajet ?**`,
hint1: 'Compte d\'abord jusqu\'à l\'heure ronde suivante, puis les heures entières, puis les minutes restantes.',
hint2: 'Durée = horaire d\'arrivée − horaire de départ ; 1 h = 60 min.',
solution: `**Étape 1 :** de ${Hr(s)} à ${Hr(Math.ceil(s / 60) * 60)} : ${Math.ceil(s / 60) * 60 - s} min.\n**Étape 2 :** de ${Hr(Math.ceil(s / 60) * 60)} à ${Hr(s + d)} : ${D(s + d - Math.ceil(s / 60) * 60)}.\n**Étape 3 :** en tout ${d} min ; or $${d} = ${Math.floor(d / 60)} \\times 60 + ${d % 60}$.\nLe trajet dure **${correct}**.`,
_v: { k: '6M4.betweenhm', s, e: s + d }
}, 'Calculer');
return this._6mcq(q, correct, [D(d + 40), D(d - 40), D(d + 60), D(d - 60)]);
}
if (st === 'start') {
const e = this.randInt(15 * 12, 20 * 12) * 5;
const d = this.randInt(14, 80) * 5;
const correct = Hr(e - d);
const q = mk({
title: 'Retrouver un horaire de début',
statement: `Une randonnée a duré **${D(d)}** et s'est terminée à **${Hr(e)}**.\n**À quelle heure a-t-elle commencé ?**`,
hint1: 'On remonte le temps : on soustrait la durée à l\'horaire de fin.',
hint2: 'Soustrais d\'abord les heures, puis les minutes (en « empruntant » 60 min si besoin).',
solution: `Horaire de début = horaire de fin − durée.\nOn retire ${D(d)} à ${Hr(e)}` + ((e % 60) < (d % 60) ? ` : comme ${e % 60} < ${d % 60}, on « emprunte » 1 h = 60 min, ${Hr(e)} = ${Math.floor(e / 60) - 1} h ${e % 60 + 60} min.` : '.') + `\nLa randonnée a commencé à **${correct}**.`,
_v: { k: '6M4.start', e, d }
}, 'Raisonner');
return this._6mcq(q, correct, [Hr(e - d + 40), Hr(e - d - 40), Hr(e - d + 60), Hr(e + d)]);
}
const a = this.randInt(20, 170), b = this.randInt(20, 170);
const correct = D(a + b);
const q = mk({
title: 'Additionner des durées',
statement: `Pour un devoir, Noé travaille **${D(a)}** le samedi et **${D(b)}** le dimanche.\n**Quelle est la durée totale de travail ?**`,
hint1: 'Additionne les heures entre elles et les minutes entre elles.',
hint2: '1 h = 60 min : si le total des minutes atteint 60 ou plus, on convertit 60 min en 1 h.',
solution: `**Étape 1 :** on convertit en minutes : ${D(a)} = ${a} min et ${D(b)} = ${b} min.\n**Étape 2 :** $${a} + ${b} = ${a + b}$ min.\n**Étape 3 :** $${a + b} = ${Math.floor((a + b) / 60)} \\times 60 + ${(a + b) % 60}$, soit **${correct}**.`,
_v: { k: '6M4.sum', a, b }
}, 'Calculer');
return this._6mcq(q, correct, [D(a + b + 40), D(a + b - 40), D(a + b + 60), D(a + b + 20)]);
}
const st = this.randChoice(['hms', 'night', 'dech', 'todec']);
if (st === 'hms') {
const h = this.randInt(1, 3), m = this.randInt(1, 59), s = this.randInt(1, 59);
return mk({
title: 'Tout en secondes',
statement: `Un marathonien court pendant **${h} h ${m} min ${s} s**.\n**Combien de secondes cela représente-t-il ?**`,
type: 'exact', answer: String(h * 3600 + m * 60 + s), placeholder: 'Ex : 4500',
hint1: 'Convertis séparément les heures et les minutes en secondes, puis additionne le tout.',
hint2: '1 h = 3 600 s et 1 min = 60 s.',
solution: `$$${h} \\times 3\\,600 + ${m} \\times 60 + ${s} = ${T(h * 3600)} + ${T(m * 60)} + ${s} = ${T(h * 3600 + m * 60 + s)}\\text{ s}$$`,
_v: { k: '6M4.hms', h, m, s }
}, 'Convertir');
}
if (st === 'night') {
const s = this.randInt(20 * 12, 23 * 12 + 11) * 5;
const d = this.randInt(13, 90) * 5;
const correct = Hr(s + d) + (s + d >= 1440 ? ' le lendemain' : '');
const q = mk({
title: 'Voyage de nuit',
statement: `Un car de nuit part à **${Hr(s)}** pour un trajet de **${D(d)}**.\n**À quelle heure arrive-t-il ?**`,
hint1: 'Compte d\'abord le temps qu\'il reste jusqu\'à minuit, puis le temps restant après minuit.',
hint2: 'Une journée compte 24 h : à minuit, on repasse à 0 h 00 et on change de jour.',
solution: `**Étape 1 :** de ${Hr(s)} à minuit : ${1440 - s} min.\n` + (s + d >= 1440 ? `**Étape 2 :** il reste $${d} - ${1440 - s} = ${s + d - 1440}$ min de trajet après minuit.\n` : `**Étape 2 :** le trajet (${d} min) se termine avant minuit.\n`) + `L'arrivée est à **${correct}**.`,
_v: { k: '6M4.night', s, d }
}, 'Raisonner');
const alt = (m) => Hr(m) + (m >= 1440 ? ' le lendemain' : '');
return this._6mcq(q, correct, [alt(s + d + 40), alt(s + d - 40), alt(s + d + 60), `${Math.floor((s + d) / 60)} h ${String((s + d) % 60).padStart(2, '0')}`]);
}
if (st === 'dech') {
const h = this.randInt(0, 4), qt = this.randChoice([1, 2, 3, 1, 2, 3]);
const tenth = Math.random() < 0.4 ? this.randChoice([1, 2, 3, 4, 6, 7, 8, 9]) : null;
const frac = tenth !== null ? tenth / 10 : qt / 4;
const val = this._6r(h + frac);
const res = this._6r(val * 60);
return mk({
title: 'Heures décimales et minutes',
statement: `Une course dure $${T(val)}\\text{ h}$.\n**Combien de minutes cela fait-il ?** *(Attention : $${T(val)}\\text{ h}$ ne signifie pas « ${h} h ${Math.round(frac * 100)} min » !)*`,
type: 'exact', answer: A(res), placeholder: 'Ex : 90',
hint1: '1 h = 60 min : on multiplie le nombre d\'heures par 60.',
hint2: '1 h = 60 min, donc une durée en heures décimales se convertit en minutes en la multipliant par 60.',
solution: `$1\\text{ h} = 60\\text{ min}$, donc on multiplie par 60 :\n$$${T(val)} \\times 60 = ${T(res)}\\text{ min}$$\nLa course dure **${T(res)} min**` + (h > 0 ? ` (soit ${h} h ${T(this._6r(frac * 60))} min).` : '.'),
_v: { k: '6M4.dech', val }
}, 'Convertir');
}
const h = this.randInt(0, 5), m = this.randChoice([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54]);
const res = this._6r(h + m / 60);
return mk({
title: 'Écrire une durée en heures décimales',
statement: `Écrire la durée **${h === 0 ? '' : `${h} h `}${m} min** en heures, sous forme d'un nombre décimal.`,
type: 'exact', answer: A(res), placeholder: 'Ex : 1,5',
hint1: 'Convertis d\'abord les minutes en fraction d\'heure, puis écris cette fraction sous forme décimale.',
hint2: '1 h = 60 min, donc 1 min = $\\frac{1}{60}$ h : un nombre de minutes se convertit en heures en le divisant par 60.',
solution: `$${m}\\text{ min} = ${m} \\div 60\\text{ h} = ${T(this._6r(m / 60))}\\text{ h}$, donc la durée vaut $${T(res)}\\text{ h}$.`,
_v: { k: '6M4.todec', h, m }
}, 'Convertir');
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_iso(h, showFace = false) {
const nx = h.length, ny = h[0].length;
let hmax = 1;
h.forEach(r => r.forEach(v => { if (v > hmax) hmax = v; }));
const s = 26, a = 22.5, b = 13;
const ox = 22 + ny * a, oy = 22 + hmax * s;
const W = Math.round(44 + (nx + ny) * a), H = Math.round(44 + hmax * s + (nx + ny) * b + (showFace ? 18 : 0));
const P = (i, j, k) => `${Math.round((ox + (i - j) * a) * 10) / 10},${Math.round((oy + (i + j) * b - k * s) * 10) / 10}`;
const cubes = [];
for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < h[i][j]; k++) cubes.push([i, j, k]);
cubes.sort((u, v) => (u[0] + u[1] + u[2]) - (v[0] + v[1] + v[2]));
const st = 'stroke="#1e3a8a" stroke-width="1.2" stroke-linejoin="round"';
let inner = '';
for (const [i, j, k] of cubes) {
inner += `<polygon points="${P(i, j, k + 1)} ${P(i + 1, j, k + 1)} ${P(i + 1, j + 1, k + 1)} ${P(i, j + 1, k + 1)}" fill="#bfdbfe" ${st}/>`;
inner += `<polygon points="${P(i + 1, j, k)} ${P(i + 1, j + 1, k)} ${P(i + 1, j + 1, k + 1)} ${P(i + 1, j, k + 1)}" fill="#3b82f6" ${st}/>`;
inner += `<polygon points="${P(i, j + 1, k)} ${P(i + 1, j + 1, k)} ${P(i + 1, j + 1, k + 1)} ${P(i, j + 1, k + 1)}" fill="#93c5fd" ${st}/>`;
}
if (showFace) {
const x = Math.round(ox + (nx / 2 - ny) * a - 18);
const y = Math.round(oy + (nx / 2 + ny) * b + 24);
inner += this._6svgText(x, y, 'FACE', { size: 12, fill: '#dc2626', weight: '800' });
}
const dit = `Assemblage de cubes. Hauteurs des piles, de l'arrière vers l'avant droit : ${h.map(l => l.join(', ')).join(' ; ')}.`;
return this._6svg(W, H, inner, 240).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
},
_6E_heap(nx, ny, hmax) {
let h;
do { h = this._6E_heapOnce(nx, ny, hmax); } while (h.flat().reduce((s, v) => s + v, 0) < nx * ny || h.flat().filter(v => v > 0).length < 3);
return h;
},
_6E_heapOnce(nx, ny, hmax) {
const h = [];
for (let i = 0; i < nx; i++) {
h.push([]);
for (let j = 0; j < ny; j++) {
let m = hmax;
if (i > 0) m = Math.min(m, h[i - 1][j]);
if (j > 0) m = Math.min(m, h[i][j - 1]);
const lo = (i === 0 && j === 0) ? 1 : 0;
h[i].push(m < lo ? m : this.randInt(lo, m));
}
}
if (h[0][0] < 2 && hmax >= 2) h[0][0] = 2;
return h;
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M1', '6M2', '6M3', '6M4'];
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
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo'];
const gridHeights = (g) => {
let hs;
do {
const n = g.randInt(3, 6);
hs = [];
for (let i = 0; i < n; i++) hs.push(g.randInt(1, 4));
} while (new Set(hs).size < 2);
return hs;
};
const gridSvg = (g, hs) => {
const c = 24, n = hs.length, hm = Math.max(...hs);
const nx = n + 2, ny = hm + 2;
let s = '';
for (let i = 0; i <= nx; i++) s += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="${ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) s += `<line x1="0" y1="${j * c}" x2="${nx * c}" y2="${j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
hs.forEach((h, i) => {
for (let k = 0; k < h; k++) {
s += `<rect x="${(i + 1) * c}" y="${(ny - 1 - (k + 1)) * c}" width="${c}" height="${c}" fill="rgba(37, 99, 235, 0.35)" stroke="#1e3a8a" stroke-width="1.4"/>`;
}
});
return g._6svg(nx * c, ny * c, s, 260);
};
G._6X_origWeight('6M1', 1, 3);
G._6X_add('6M1', 1, function () {
let hs, creux;
do { hs = gridHeights(this); creux = hs.some((h, i) => Math.max(...hs.slice(0, i + 1)) > h && Math.max(...hs.slice(i)) > h); } while (!creux && Math.random() < 0.75);
const n = hs.length;
let vert = hs[0] + hs[n - 1];
for (let i = 0; i + 1 < n; i++) vert += Math.abs(hs[i] - hs[i + 1]);
const per = 2 * n + vert;
return this._6mQ('6M1', 1, {
title: 'Périmètre sur un quadrillage',
statement: `Sur le quadrillage ci-dessous, chaque carreau est un carré de $1\\text{ cm}$ de côté.\n${gridSvg(this, hs).replace('<svg ', `<svg role="img" aria-label="Figure de ${n} colonnes de carreaux posées côte à côte sur une même ligne. Hauteurs, de gauche à droite : ${hs.join(', ')} carreaux." `)}**Quel est le périmètre de la figure colorée, en cm ?**`,
type: 'exact', answer: String(per), placeholder: 'Ex : 14',
hint1: 'Fais le tour de la figure avec ton doigt en comptant les côtés de carreaux, sans en oublier ni en compter deux fois.',
hint2: 'Le périmètre est la longueur du contour : seuls les côtés de carreaux situés sur le bord de la figure comptent.',
solution: `**Méthode :** on parcourt le contour de la figure.\n` +
`• Côtés horizontaux : la figure a ${n} colonnes, chacune donne un côté en haut et un côté en bas, soit $2 \\times ${n} = ${2 * n}$ côtés.\n` +
`• Côtés verticaux : $${hs[0]}$ à gauche, $${hs[n - 1]}$ à droite et les « marches » entre colonnes, soit $${vert}$ côtés.\n` +
`Le périmètre vaut $${2 * n} + ${vert} = ${per}$ côtés de carreau, donc **$${per}\\text{ cm}$**.`,
_v: { k: '6M1.gridper', hs }
}, 'Calculer');
});
G._6X_origWeight('6M1', 2, 4);
G._6X_add('6M1', 2, function () {
const T = x => this._6tex(x);
if (Math.random() < 0.6) {
const objet = this.randChoice([
{ nom: 'un verre', dmin: 6, dmax: 9 },
{ nom: 'une boîte de conserve', dmin: 7, dmax: 12 },
{ nom: 'un couvercle', dmin: 10, dmax: 16 },
{ nom: 'une assiette', dmin: 20, dmax: 27 },
{ nom: 'une horloge murale', dmin: 25, dmax: 35 },
{ nom: 'une roue de vélo', dmin: 55, dmax: 70 }
]);
let d, P, q;
do {
d = this.randInt(objet.dmin, objet.dmax);
P = Math.round((Math.PI * d + this.randInt(-2, 2) * 0.1) * 2) / 2;
q = Math.round(P / d * 100) / 100;
} while (q === 3.14 && Math.random() < 0.65);
return this._6mQ('6M1', 2, {
title: 'Mesurer le rapport du périmètre au diamètre',
statement: `On entoure ${objet.nom} d'une ficelle pour mesurer son tour : on trouve $P = ${T(P)}\\text{ cm}$. Son diamètre mesure $d = ${d}\\text{ cm}$.\n**Calculer le quotient $P \\div d$, arrondi au centième.** *(Calculatrice permise.)*`,
type: 'exact', answer: this._6ans(q), placeholder: 'Ex : 2,75',
hint1: 'Divise la longueur du tour par le diamètre.',
hint2: `Calcule $${T(P)} \\div ${d}$, puis regarde le troisième chiffre après la virgule pour arrondir au centième.`,
solution: `$$P \\div d = ${T(P)} \\div ${d} ${Math.abs(P - q * d) < 1e-9 ? '=' : '\\approx'} ${T(q)}$$\nCe quotient est proche de $\\pi$, qui vaut environ $3{,}14$ : le périmètre d'un disque vaut un peu plus de $3$ fois son diamètre. Les petits écarts viennent de la précision des mesures.`,
_v: { k: '6M1.rapport', P, d }
}, 'Calculer');
}
const d = this.randInt(4, 40);
const opt = (a, b) => `entre $${a}\\text{ cm}$ et $${b}\\text{ cm}$`;
const q = this._6mQ('6M1', 2, {
title: "Encadrer le périmètre d'un disque",
statement: `Pour tout disque, le quotient du périmètre par le diamètre est le même : le périmètre vaut un peu plus de $3$ fois le diamètre.\nUn disque a pour diamètre $${d}\\text{ cm}$.\n**Sans utiliser la formule, entre quelles valeurs se trouve son périmètre ?**`,
hint1: 'Multiplie le diamètre par le nombre indiqué dans l\'énoncé : le périmètre dépasse légèrement ce résultat.',
hint2: `Calcule $3 \\times ${d}$ : c'est le plus petit des deux nombres cherchés.`,
solution: `$3 \\times ${d} = ${3 * d}$ et $4 \\times ${d} = ${4 * d}$. Le périmètre vaut un peu plus de $3$ fois le diamètre, et moins de $4$ fois : il est compris **${opt(3 * d, 4 * d)}**.`,
_v: { k: '6M1.encadre', d }
}, 'Raisonner');
return this._6mcq(q, opt(3 * d, 4 * d), [opt(d, 2 * d), opt(2 * d, 3 * d), opt(4 * d, 5 * d)]);
});
G._6X_origWeight('6M1', 3, 4);
G._6X_add('6M1', 3, function () {
const d = this.randInt(4, 40);
const half = this._6r(3.14 * d / 2);
const per = this._6r(d + half);
const T = x => this._6tex(x);
return this._6mQ('6M1', 3, {
title: "Périmètre d'un demi-disque",
statement: `Un demi-disque a pour diamètre $${d}\\text{ cm}$.\n**Calculer son périmètre en cm, en prenant $3{,}14$ comme valeur approchée de $\\pi$.**`,
type: 'exact', answer: this._6ans(per),
hint1: "Le contour d'un demi-disque est formé de deux parties : un demi-cercle et… un segment. Lequel ?",
hint2: 'Périmètre d\'un disque de diamètre $d$ : $\\pi \\times d$ ; un demi-cercle en mesure la moitié.',
solution: `**Étape 1 :** le demi-cercle mesure la moitié du périmètre du disque : $\\pi \\times ${d} \\div 2 \\approx 3{,}14 \\times ${d} \\div 2 = ${T(half)}\\text{ cm}$.\n` +
`**Étape 2 :** le contour comprend aussi le diamètre, qui mesure $${d}\\text{ cm}$.\n` +
`$$P \\approx ${T(half)} + ${d} = ${T(per)}\\text{ cm}$$\nLe périmètre du demi-disque est d'environ **$${T(per)}\\text{ cm}$**.`,
_v: { k: '6M1.demidisque', d }
}, 'Calculer');
});
G._6X_origWeight('6M1', 4, 4);
G._6X_add('6M1', 4, function () {
const d = this.randChoice([50, 60, 64, 70, 72, 80]);
const Dm = this.randInt(2, 30) * 50;
const tour = this._6r(3.14 * d);
const nb = Math.floor(Dm * 100 / tour);
const quotient = Number.isInteger(Math.round(Dm * 1e4 / tour) / 100) ? Math.round(Dm * 1e5 / tour) / 1000 : Math.round(Dm * 1e4 / tour) / 100;
const T = x => this._6tex(x);
return this._6mQ('6M1', 4, {
title: 'Combien de tours de roue ?',
statement: `Une roue a un diamètre de $${d}\\text{ cm}$. Le vélo doit parcourir $${T(Dm)}\\text{ m}$.\n**Combien de tours complets la roue fait-elle sur ce trajet ?** *(Prendre $3{,}14$ pour $\\pi$.)*`,
type: 'exact', answer: String(nb), placeholder: 'Ex : 250',
hint1: 'Calcule la distance parcourue en un tour de roue, puis cherche combien de fois elle « rentre » dans la distance totale (même unité !).',
hint2: "En un tour, la roue avance de son périmètre : $\\pi \\times d$. Et $1\\text{ m} = 100\\text{ cm}$.",
solution: `**Étape 1 :** un tour de roue : $\\pi \\times ${d} \\approx 3{,}14 \\times ${d} = ${T(tour)}\\text{ cm}$.\n` +
`**Étape 2 :** on convertit : $${T(Dm)}\\text{ m} = ${T(Dm * 100)}\\text{ cm}$.\n` +
`**Étape 3 :** $${T(Dm * 100)} \\div ${T(tour)} \\approx ${T(quotient)}$.\n` +
`La roue fait donc **${nb} tours complets** (le tour suivant n'est pas terminé).`,
_v: { k: '6M1.tours', d, Dm }
}, 'Modéliser');
});
G._6X_origWeight('6M2', 1, 3);
G._6X_add('6M2', 1, function () {
const hs = gridHeights(this);
const area = hs.reduce((a, b) => a + b, 0);
return this._6mQ('6M2', 1, {
title: 'Aire par comptage de carreaux',
statement: `Sur le quadrillage ci-dessous, chaque carreau a une aire de $1\\text{ cm}^2$.\n${gridSvg(this, hs).replace('<svg ', `<svg role="img" aria-label="Figure colorée sur un quadrillage, posée sur une ligne horizontale. Nombre de carreaux dans chaque colonne, de gauche à droite : ${hs.join(', ')}." `)}**Quelle est l'aire de la figure colorée, en cm² ?**`,
type: 'exact', answer: String(area), placeholder: 'Ex : 12',
hint1: 'Compte les carreaux colonne par colonne, puis additionne.',
hint2: "L'aire mesure la surface : c'est le nombre de carreaux unités recouverts par la figure (et non le nombre de côtés du contour).",
solution: `On compte les carreaux colonne par colonne : $${hs.join(' + ')} = ${area}$.\nLa figure recouvre ${area} carreaux de $1\\text{ cm}^2$ : son aire est **$${area}\\text{ cm}^2$**.`,
_v: { k: '6M2.gridaire', hs }
}, 'Calculer');
});
G._6X_add('6M2', 1, function () {
const items = [
...['d\'un terrain de football', 'd\'un appartement', 'd\'un mur de la classe', 'd\'une cour de récréation', 'd\'une place de parking', 'du sol d\'un gymnase', 'd\'une piscine', 'd\'un potager'].map(x => [`la surface ${x}`, 'm²']),
...['d\'une page de cahier', 'd\'une carte à jouer', 'd\'un timbre', 'de l\'écran d\'un téléphone', 'd\'une photo d\'identité', 'de la couverture d\'un livre', 'd\'une tranche de pain', 'de la paume de ta main'].map(x => [`la surface ${x}`, 'cm²']),
...['de la tête d\'une épingle', 'd\'un grain de riz', 'd\'une fourmi vue de dessus', 'du trou d\'une aiguille', 'd\'une graine de sésame', 'd\'un point écrit au stylo', 'd\'un grain de sel'].map(x => [`la surface ${x}`, 'mm²']),
...['d\'une région française', 'de la France', 'd\'un département', 'de la Corse', 'de l\'océan Atlantique', 'de la ville de Paris', 'du lac Léman', 'du désert du Sahara'].map(x => [`la superficie ${x}`, 'km²']),
...['d\'un jardin', 'd\'une cour de récréation', 'd\'un terrain de basket', 'd\'une piscine', 'd\'une salle de classe', 'd\'un rond-point', 'd\'une maison', 'd\'un potager'].map(x => [`le tour ${x}`, 'm'])
];
const uni = this.randChoice(['m²', 'cm²', 'mm²', 'km²', 'm']), [obj, u] = this.randChoice(items.filter(x => x[1] === uni));
const all = ['m²', 'cm²', 'mm²', 'km²', 'm'];
const fmt = x => (x.includes('²') ? `$\\text{${x.replace('²', '')}}^2$` : `$\\text{${x}}$`);
const q = this._6mQ('6M2', 1, {
title: 'Choisir une unité adaptée',
statement: `Quelle est l'unité la mieux adaptée pour exprimer **${obj}** ?`,
hint1: 'Demande-toi d\'abord s\'il s\'agit d\'une aire (une surface) ou d\'une longueur (un contour), puis estime l\'ordre de grandeur.',
hint2: 'Une aire s\'exprime dans une unité « carrée » (mm², cm², m², km²) ; une longueur dans une unité simple (mm, cm, m, km).',
solution: u === 'm'
? `${obj[0].toUpperCase()}${obj.slice(1)} est une **longueur** (un périmètre) : on l'exprime en mètres, donc **${fmt(u)}**.`
: `Il s'agit d'une **aire**, donc d'une unité « carrée ». Compte tenu de la taille de l'objet, l'unité adaptée est **${fmt(u)}**.`,
_v: { k: '6M2.unite', obj, u }
}, 'Communiquer');
const opts = this.shuffle(all.filter(x => x !== u)).slice(0, 3).map(fmt);
return this._6mcq(q, fmt(u), opts);
});
G._6X_add('6M2', 1, function () {
const want = this.randChoice(['A', 'B', 'egal']);
const tot = hs => hs.reduce((s, x) => s + x, 0);
let hsA, hsB, a, b;
do {
hsA = gridHeights(this); hsB = gridHeights(this);
a = tot(hsA); b = tot(hsB);
} while (hsA.join() === hsB.join() || (want === 'egal' ? a !== b : want === 'A' ? a <= b : a >= b));
const c = 20, gap = 2, hm = Math.max(...hsA, ...hsB), nA = hsA.length, nB = hsB.length;
const nx = nA + nB + gap + 2, ny = hm + 2;
let s = '';
for (let i = 0; i <= nx; i++) s += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="${ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) s += `<line x1="0" y1="${j * c}" x2="${nx * c}" y2="${j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
const draw = (hs, ox, col, edge) => hs.forEach((h, i) => {
for (let k = 0; k < h; k++) s += `<rect x="${(ox + i) * c}" y="${(ny - 1 - (k + 1)) * c}" width="${c}" height="${c}" fill="${col}" stroke="${edge}" stroke-width="1.4"/>`;
});
draw(hsA, 1, 'rgba(37, 99, 235, 0.35)', '#1e3a8a');
draw(hsB, nA + 1 + gap, 'rgba(16, 185, 129, 0.35)', '#065f46');
s += this._6svgText((1 + nA / 2) * c, ny * c - 5, 'A', { size: 13, weight: '800' });
s += this._6svgText((nA + 1 + gap + nB / 2) * c, ny * c - 5, 'B', { size: 13, weight: '800' });
const fig = this._6svg(nx * c, ny * c, s, 320).replace('<svg ', `<svg role="img" aria-label="Deux figures sur un quadrillage, posées sur une même ligne horizontale. Nombre de carreaux dans chaque colonne, de gauche à droite. Figure A : ${hsA.join(', ')}. Figure B : ${hsB.join(', ')}." `);
const opts = ['la figure $A$', 'la figure $B$', 'les deux figures ont la même aire'];
const correct = want === 'A' ? opts[0] : want === 'B' ? opts[1] : opts[2];
const q = this._6mQ('6M2', 1, {
title: 'Comparer deux aires en comptant les carreaux',
statement: `Les figures $A$ et $B$ sont dessinées sur le même quadrillage.\n${fig}**Laquelle a la plus grande aire ?**`,
hint1: 'Compte les carreaux recouverts par chaque figure, puis compare les deux nombres.',
hint2: 'Deux figures recouvrant le même nombre de carreaux identiques ont la même aire, même si leurs formes sont différentes.',
solution: `On compte les carreaux, colonne par colonne.\n• Figure $A$ : $${hsA.join(' + ')} = ${a}$ carreaux.\n• Figure $B$ : $${hsB.join(' + ')} = ${b}$ carreaux.\n${want === 'egal' ? `Les deux figures recouvrent le même nombre de carreaux : **elles ont la même aire**.` : `Comme $${Math.max(a, b)} > ${Math.min(a, b)}$, c'est **la figure $${want}$** qui a la plus grande aire.`}`,
_v: { k: '6M2.cmppav', hsA, hsB }
}, 'Raisonner');
return this._6mcq(q, correct, opts.filter(o => o !== correct));
});
G._6X_origWeight('6M2', 2, 4);
G._6X_add('6M2', 2, function () {
const cas = this.randChoice([0, 0, 1, 1, 1, 2, 2, 3, 3]), jete = cas > 1, entaille = cas === 3 && Math.random() < 0.5, gauche = Math.random() < 0.5;
const ca = (n, mot = 'carreau') => `${n} ${mot}${n > 1 ? 'x' : ''}`;
let w, h, c, a, b, x0 = 0, V, F2, vu;
if (!jete) {
do { w = this.randInt(4, 9); h = this.randInt(1, 4); c = this.randInt(Math.ceil(w / 2), w - 1); } while ((h === w - c) !== (cas === 0));
a = w - c; b = h; x0 = this.randInt(0, c - a); V = [c, 0, a, h];
F2 = [[x0, 0], [x0 + a, 0], [x0 + a, h], [c, h], [c, 2 * h], [0, 2 * h], [0, h], [x0, h]];
vu = `Figure 1 : rectangle de ${ca(w)} sur ${h}, coupé par un pointillé vertical en un morceau bleu de ${ca(c)} de large, à gauche, et un morceau vert de ${ca(a)} de large. Figure 2 : le morceau vert est posé sur le morceau bleu, ${x0 ? `à ${ca(x0)} de son bord gauche` : 'aligné sur son bord gauche'}.`;
} else {
w = this.randInt(4, 7); h = this.randInt(3, 5); a = this.randInt(1, entaille ? w - 3 : Math.floor(w / 2)); b = this.randInt(1, h - 1);
const x = entaille ? this.randInt(1, w - a - 1) : 0, M = (P) => (gauche || entaille ? P : P.map((p) => [w - p[0], p[1]]));
if (cas === 3 && !entaille) b = h;
V = [entaille ? x : gauche ? 0 : w - a, 0, a, b];
F2 = M(entaille ? [[0, 0], [x, 0], [x, b], [x + a, b], [x + a, 0], [w, 0], [w, h], [0, h]] : [[a, 0], [w, 0], [w, h], [0, h], [0, b], [a, b]]);
if (b === h) F2 = M([[a, 0], [w, 0], [w, h], [a, h]]);
vu = `Figure 1 : rectangle de ${ca(w)} sur ${h}. Un morceau vert de ${ca(a)} de large et ${ca(b)} de haut est limité par des pointillés, ${entaille ? `contre le côté du haut, à ${ca(x)} du bord gauche` : `${b === h ? 'sur toute la hauteur' : 'dans un coin du haut'}, à ${gauche ? 'gauche' : 'droite'}`}. Figure 2 : la figure 1 sans le morceau vert.`;
}
F2 = F2.filter((p, i) => String(p) !== String(F2[(i + F2.length - 1) % F2.length]));
F2 = F2.filter((p, i) => { const l = F2[(i + F2.length - 1) % F2.length], r = F2[(i + 1) % F2.length]; return !(l[0] === p[0] && p[0] === r[0]) && !(l[1] === p[1] && p[1] === r[1]); });
const sides = F2.map((p, i) => { const r = F2[(i + 1) % F2.length]; return Math.abs(p[0] - r[0]) + Math.abs(p[1] - r[1]); });
const p1 = 2 * (w + h), p2 = sides.reduce((s, x) => s + x, 0), A2 = w * h - (jete ? a * b : 0);
const u = 20, T = jete ? h : 2 * h, nx = w + (jete ? w : c) + 4, ny = T + 2, Y1 = T + 1 - h, X2 = w + 3;
let s = '';
for (let i = 0; i <= nx; i++) s += `<line x1="${i * u}" y1="0" x2="${i * u}" y2="${ny * u}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) s += `<line x1="0" y1="${j * u}" x2="${nx * u}" y2="${j * u}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
const blue = 'rgba(37, 99, 235, 0.35)', green = 'rgba(16, 185, 129, 0.35)', ink = 'var(--text-main, #334155)';
const pose = (P, x, y, plus) => `<polygon points="${P.map((p) => `${(x + p[0]) * u},${(y + p[1]) * u}`).join(' ')}" ${plus}/>`;
const rect = (x, y, l, k, fond) => `<rect x="${x * u}" y="${y * u}" width="${l * u}" height="${k * u}" fill="${fond}"/>`;
const tirets = (x, y, X, Y) => `<line x1="${x * u}" y1="${y * u}" x2="${X * u}" y2="${Y * u}" stroke="${ink}" stroke-width="1.8" stroke-dasharray="5 4"/>`;
const bord = `fill="none" stroke="${ink}" stroke-width="2"`, vx = 1 + V[0];
s += (jete ? pose(F2, 1, Y1, `fill="${blue}"`) : rect(1, Y1, c, h, blue)) + rect(vx, Y1, a, b, green) + pose([[0, 0], [w, 0], [w, h], [0, h]], 1, Y1, bord);
if (V[0] > 0) s += tirets(vx, Y1, vx, Y1 + b);
if (V[0] + a < w) s += tirets(vx + a, Y1, vx + a, Y1 + b);
if (b < h) s += tirets(vx, Y1 + b, vx + a, Y1 + b);
s += jete ? pose(F2, X2, 1, `fill="${blue}"`) : rect(X2, 1 + h, c, h, blue) + rect(X2 + x0, 1, a, h, green) + tirets(X2 + x0, 1 + h, X2 + x0 + a, 1 + h);
s += pose(F2, X2, 1, bord);
s += this._6svgText((1 + w / 2) * u, ny * u - 5, 'Figure 1', { size: 13, weight: '700' });
s += this._6svgText((X2 + (!jete ? c : b < h ? w : gauche ? w + a : w - a) / 2) * u, ny * u - 5, 'Figure 2', { size: 13, weight: '700' });
const fig = this._6svg(nx * u, ny * u, s, 360).replace('<svg ', `<svg role="img" aria-label="${vu}" `);
const CHOIX = ['elle a la même aire et le même périmètre', 'elle a la même aire, mais un périmètre différent', 'elle a une aire différente, mais le même périmètre', 'elle a une aire et un périmètre différents'];
const q = this._6mQ('6M2', 2, {
title: 'Découper et recoller : aire et périmètre',
statement: `La figure 2 est obtenue en découpant la figure 1 le long ${jete && b < h ? 'des pointillés' : 'du pointillé'}, puis en ${jete ? 'jetant le morceau vert' : 'recollant les deux morceaux sans trou ni chevauchement'}.\n${fig}**Que peut-on dire de la figure 2 par rapport à la figure 1 ?**`,
hint1: jete ? 'Étudie les deux grandeurs l\'une après l\'autre : la surface à colorier, puis la longueur du tour.' : 'Les morceaux sont les mêmes : demande-toi ce que cela entraîne pour la surface, puis compte les côtés de carreaux sur le contour de chaque figure.',
hint2: jete ? 'Pour l\'aire, compte les carreaux de chaque figure. Pour le périmètre, compte les côtés de carreaux en faisant le tour, sans oublier les bords créés par la découpe.' : 'Découper et recoller sans trou ni chevauchement ne change pas l\'aire ; le périmètre, lui, peut changer : fais le tour de chaque figure.',
solution: `${jete ? `**Aire :** la figure 1 a $${w} \\times ${h} = ${w * h}$ carreaux. On en a jeté $${a * b}$ : la figure 2 n'en a plus que $${A2}$.` : `**Aire :** les deux figures sont formées des mêmes morceaux, recollés sans trou ni chevauchement, donc elles ont la même aire ($${w * h}$ carreaux).`}\n**Périmètre**, en côtés de carreau :\n• Figure 1 : $2 \\times (${w} + ${h}) = ${p1}$.\n• Figure 2, en faisant le tour du contour : $${sides.join(' + ')} = ${p2}$.\n**Conclusion :** ${p1 === p2 ? 'les deux périmètres sont égaux' : `$${p1} \\neq ${p2}$`}. La figure 2 a **${CHOIX[cas].slice(7)}**.`,
_v: { k: '6M2.recolle' }
}, 'Raisonner');
return this._6mcq(q, CHOIX[cas], this.shuffle(CHOIX.filter((x, i) => i !== cas)));
});
G._6X_add('6M2', 2, function () {
const ask = this.randChoice(['aire', 'périmètre']), want = this.randChoice([1, 1, -1, -1, 0]);
let a, b, c;
do {
a = this.randInt(3, 16); b = this.randInt(1, a - 1); c = this.randInt(2, 12);
} while (want !== (ask === 'aire' ? Math.sign(a * b - c * c) : Math.sign(a + b - 2 * c)) || Math.abs(a + b - 2 * c) > 6);
const vR = ask === 'aire' ? a * b : 2 * (a + b), vC = ask === 'aire' ? c * c : 4 * c;
const opts = ['le rectangle', 'le carré', 'ils sont égaux'];
const correct = vR > vC ? opts[0] : vR < vC ? opts[1] : opts[2];
const u = ask === 'aire' ? '\\text{ cm}^2' : '\\text{ cm}';
const q = this._6mQ('6M2', 2, {
title: 'Comparer les aires ou les périmètres de deux figures',
statement: `Un rectangle mesure $${a}\\text{ cm}$ sur $${b}\\text{ cm}$. Un carré a pour côté $${c}\\text{ cm}$.\n**Laquelle de ces deux figures a ${ask === 'aire' ? 'la plus grande aire' : 'le plus grand périmètre'} ?**`,
hint1: `Calcule ${ask === 'aire' ? "l'aire" : 'le périmètre'} de chaque figure, puis compare les deux nombres.`,
hint2: ask === 'aire' ? 'Aire du rectangle : $L \\times \\ell$ ; aire du carré : $c \\times c$.' : 'Périmètre du rectangle : $2 \\times (L + \\ell)$ ; périmètre du carré : $4 \\times c$.',
solution: `**Rectangle :** ${ask === 'aire' ? `$${a} \\times ${b} = ${vR}${u}$` : `$2 \\times (${a} + ${b}) = ${vR}${u}$`}.\n` +
`**Carré :** ${ask === 'aire' ? `$${c} \\times ${c} = ${vC}${u}$` : `$4 \\times ${c} = ${vC}${u}$`}.\n` +
`On compare $${vR}$ et $${vC}$ : la réponse est **${correct}**.\n*(Attention : une figure peut avoir la plus grande aire sans avoir le plus grand périmètre.)*`,
_v: { k: '6M2.cmpfig', a, b, c, ask }
}, 'Raisonner');
return this._6mcq(q, correct, opts.filter(o => o !== correct));
});
G._6X_add('6M2', 2, function () {
const c = this.randInt(3, 25, [4]);
const P = 4 * c;
return this._6mQ('6M2', 2, {
title: "Du périmètre à l'aire d'un carré",
statement: `Un carré a un périmètre de $${P}\\text{ cm}$.\n**Quelle est son aire, en cm² ?**`,
type: 'exact', answer: String(c * c), placeholder: 'Ex : 49',
hint1: "On ne peut pas calculer l'aire directement : cherche d'abord la longueur du côté.",
hint2: 'Carré de côté $c$ : périmètre $P = 4 \\times c$ et aire $\\mathcal{A} = c \\times c$.',
solution: `**Étape 1 :** $P = 4 \\times c$, donc $c = ${P} \\div 4 = ${c}\\text{ cm}$.\n**Étape 2 :** $$\\mathcal{A} = ${c} \\times ${c} = ${c * c}\\text{ cm}^2$$\nL'aire du carré est **$${c * c}\\text{ cm}^2$**.`,
_v: { k: '6M2.per2aire', P }
}, 'Calculer');
});
G._6X_origWeight('6M2', 3, 4);
G._6X_add('6M2', 3, function () {
let w, h;
do {
w = [this.randInt(2, 6), this.randInt(2, 6), this.randInt(2, 6)];
h = [this.randInt(6, 12), this.randInt(4, 9), this.randInt(2, 6)];
} while (!(h[0] > h[1] && h[1] > h[2]) || w[0] + w[1] + w[2] > 14);
const areas = [w[0] * h[0], w[1] * h[1], w[2] * h[2]];
const tot = areas[0] + areas[1] + areas[2];
const sw = w[0] + w[1] + w[2], sx = 260 / sw, sy = 120 / h[0], x0 = 14, yB = 134;
const r = v => Math.round(v * 10) / 10;
const X = [x0, r(x0 + w[0] * sx), r(x0 + (w[0] + w[1]) * sx), r(x0 + sw * sx)];
const Y = [r(yB - h[0] * sy), r(yB - h[1] * sy), r(yB - h[2] * sy)];
const ink = 'var(--text-main, #334155)';
let s = `<polygon points="${X[0]},${yB} ${X[0]},${Y[0]} ${X[1]},${Y[0]} ${X[1]},${Y[1]} ${X[2]},${Y[1]} ${X[2]},${Y[2]} ${X[3]},${Y[2]} ${X[3]},${yB}" fill="rgba(16, 185, 129, 0.15)" stroke="${ink}" stroke-width="2"/>`;
s += `<line x1="${X[1]}" y1="${Y[1]}" x2="${X[1]}" y2="${yB}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
s += `<line x1="${X[2]}" y1="${Y[2]}" x2="${X[2]}" y2="${yB}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
for (let i = 0; i < 3; i++) {
const mx = r((X[i] + X[i + 1]) / 2);
s += this._6svgText(mx, yB + 16, `${w[i]} cm`);
s += this._6svgText(mx, r((Y[i] + yB) / 2) + 4, `${h[i]} cm`);
}
const fig = this._6svg(290, 156, s, 340).replace('<svg ', `<svg role="img" aria-label="Figure en escalier formée de trois rectangles posés côte à côte. De gauche à droite, largeur et hauteur : ${[0, 1, 2].map(i => `${w[i]} cm et ${h[i]} cm`).join(' ; ')}." `);
return this._6mQ('6M2', 3, {
title: 'Aire d’une figure découpée en rectangles',
statement: `Tous les angles de cette figure sont droits (figure non à l'échelle). Les pointillés la partagent en trois rectangles : la largeur de chacun est indiquée en dessous, sa hauteur à l'intérieur.\n${fig}**Calculer l'aire de cette figure en cm².**`,
type: 'exact', answer: String(tot), placeholder: 'Ex : 86',
hint1: 'Calcule séparément l\'aire de chacun des trois rectangles, puis additionne.',
hint2: 'Pour chaque rectangle, multiplie la largeur indiquée en dessous par la hauteur indiquée à l\'intérieur. Commence par le rectangle de gauche.',
solution: `**Étape 1 :** rectangle de gauche : $${w[0]} \\times ${h[0]} = ${areas[0]}\\text{ cm}^2$.\n**Étape 2 :** rectangle du milieu : $${w[1]} \\times ${h[1]} = ${areas[1]}\\text{ cm}^2$.\n**Étape 3 :** rectangle de droite : $${w[2]} \\times ${h[2]} = ${areas[2]}\\text{ cm}^2$.\n**Conclusion :** $$\\mathcal{A} = ${areas[0]} + ${areas[1]} + ${areas[2]} = ${tot}\\text{ cm}^2$$`,
_v: { k: '6M2.decoupe', w, h }
}, 'Modéliser');
});
G._6X_add('6M2', 3, function () {
let a, b, h;
do { a = this.randInt(3, 14); b = this.randInt(2, 10); h = this.randInt(2, 10); } while ((b * h) % 2 !== 0);
const rect = a * h, tri = b * h / 2, tot = rect + tri;
const sc = 160 / (a + b), x0 = 30, y0 = 20, H = Math.max(40, h * sc), y1 = y0 + H;
const xa = x0 + a * sc, xb = x0 + (a + b) * sc;
let s = `<polygon points="${x0},${y0} ${xa},${y0} ${xb},${y1} ${x0},${y1}" fill="rgba(16, 185, 129, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<line x1="${xa}" y1="${y0}" x2="${xa}" y2="${y1}" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
s += `<polyline points="${x0},${y1 - 10} ${x0 + 10},${y1 - 10} ${x0 + 10},${y1}" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
s += `<polyline points="${x0},${y0 + 10} ${x0 + 10},${y0 + 10} ${x0 + 10},${y0}" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
s += this._6svgText((x0 + xa) / 2, y0 - 6, `${a} cm`);
s += this._6svgText((x0 + xb) / 2, y1 + 16, `${a + b} cm`);
s += this._6svgText(x0 - 6, (y0 + y1) / 2 + 4, `${h} cm`, { anchor: 'end' });
const fig = this._6svg(240, Math.round(y1 + 26), s, 300).replace('<svg ', `<svg role="img" aria-label="Quadrilatère avec deux angles droits à gauche. Côté du haut : ${a} cm. Côté du bas : ${a + b} cm. Côté gauche : ${h} cm. Un pointillé vertical le partage en un rectangle à gauche et un triangle rectangle à droite." `);
return this._6mQ('6M2', 3, {
title: 'Pour aller plus loin : aire par découpage en rectangle et triangle rectangle',
statement: `La figure ci-dessous a deux angles droits (dimensions en cm, figure non à l'échelle). Le pointillé la partage en un rectangle et un triangle rectangle.\n${fig}**Calculer l'aire de cette figure en cm².**`,
type: 'exact', answer: this._6ans(tot),
hint1: 'Calcule séparément l\'aire du rectangle et celle du triangle rectangle (cherche d\'abord la base du triangle), puis additionne.',
hint2: 'Une diagonale coupe un rectangle en deux triangles rectangles identiques : le triangle est la moitié d\'un rectangle dont tu peux calculer l\'aire.',
solution: `**Étape 1 (rectangle) :** $${a} \\times ${h} = ${rect}\\text{ cm}^2$.\n` +
`**Étape 2 (triangle rectangle) :** sa base mesure $${a + b} - ${a} = ${b}\\text{ cm}$ et sa hauteur $${h}\\text{ cm}$ ; c'est la moitié d'un rectangle de $${b}\\text{ cm}$ sur $${h}\\text{ cm}$ : $${b} \\times ${h} \\div 2 = ${this._6tex(tri)}\\text{ cm}^2$.\n` +
`**Étape 3 :** $$\\mathcal{A} = ${rect} + ${this._6tex(tri)} = ${this._6tex(tot)}\\text{ cm}^2$$`,
_v: { k: '6M2.trapeze', a, b, h }
}, 'Modéliser');
});
const ISO_6M3 = 'Il n’y a aucun trou : sous chaque cube visible, la colonne est remplie jusqu’au sol.';
const sumH = h => h.flat().reduce((s, v) => s + v, 0);
const pilesH = h => h.flat().filter(v => v > 0).join(' + ');
const asmQ = (g, t, title, nx, ny, hm) => {
let h;
do { h = g._6E_heap(nx, ny, hm); } while (!h.some((l, i) => l.some((v, j) => v > 1 && h[i + 1] && h[i + 1][j] > 0 && l[j + 1] > 0)));
const n = sumH(h);
return g._6mQ('6M3', t, {
title,
statement: `Cet assemblage est formé de cubes de $1\\text{ cm}$ d'arête.\n${g._6E_iso(h)}\n${ISO_6M3}\n**Quel est son volume, en cm³ ?**`,
type: 'exact', answer: String(n), placeholder: 'Ex : 14',
hint1: 'Compte pile par pile : regarde le nombre de cubes de chaque colonne.',
hint2: 'Chaque cube a un volume de $1\\text{ cm}^3$ : le volume en cm³ est le nombre total de cubes.',
solution: `Nombres de cubes des piles : $${pilesH(h)} = ${n}$ cubes.\nChaque cube a un volume de $1\\text{ cm}^3$, donc le volume est **$${n}\\text{ cm}^3$**.`,
_v: { k: '6M3.asm', h }
}, 'Représenter');
};
G._6X_origWeight('6M3', 1, 3);
G._6X_add('6M3', 1, function () {
const items = [
['le volume d\'un dé à jouer', 'cm³', 'un volume'], ['le volume d\'un morceau de sucre', 'cm³', 'un volume'],
['le volume d\'une petite gomme', 'cm³', 'un volume'], ['le volume d\'un œuf', 'cm³', 'un volume'], ['le volume d\'une balle de tennis', 'cm³', 'un volume'],
['la contenance d\'un arrosoir', 'L', 'une contenance'], ['la contenance d\'un seau', 'L', 'une contenance'], ['la contenance d\'un petit flacon de parfum', 'mL', 'une contenance'],
['la hauteur d\'une chaise', 'cm', 'une longueur'], ['l\'aire d\'une page de cahier', 'cm²', 'une aire'],
['la contenance d\'une bouteille d\'eau', 'L', 'une contenance'], ['la contenance d\'un réservoir de voiture', 'L', 'une contenance'],
['la contenance d\'une cuillère à café', 'mL', 'une contenance'], ['la contenance d\'une seringue', 'mL', 'une contenance'],
['la longueur d\'un crayon', 'cm', 'une longueur'], ['l\'aire d\'une carte postale', 'cm²', 'une aire']
];
const [obj, u, nature] = this.randChoice(items);
const fmt = x => (x === 'cm³' ? '$\\text{cm}^3$' : x === 'cm²' ? '$\\text{cm}^2$' : `$\\text{${x}}$`);
const others = { 'cm³': ['cm', 'cm²', 'L'], L: ['cm', 'cm²', 'mL'], mL: ['cm', 'cm²', 'L'], cm: ['cm²', 'cm³', 'L'], 'cm²': ['cm', 'cm³', 'L'] }[u];
const q = this._6mQ('6M3', 1, {
title: 'Choisir une unité adaptée',
statement: `Quelle est l'unité la mieux adaptée pour exprimer **${obj}** ?`,
hint1: 'Cherche d\'abord ce que l\'on mesure : une longueur, une aire, un volume ou une contenance.',
hint2: 'Le cm mesure une longueur, le cm² une aire, le cm³ le volume d\'un solide ; le L et le mL mesurent la contenance d\'un récipient.',
solution: `On mesure ici ${nature}. Compte tenu de la taille de l'objet, l'unité adaptée est **${fmt(u)}**.`,
_v: { k: '6M3.unite', obj, u }
}, 'Communiquer');
return this._6mcq(q, fmt(u), others.map(fmt));
});
G._6X_add('6M3', 1, function () {
let A, B;
do {
A = [this.randInt(2, 6), this.randInt(2, 5), this.randInt(1, 4)];
B = [this.randInt(2, 6), this.randInt(2, 5), this.randInt(1, 4)];
} while ([0, A[0] * A[1] * A[2], B[0] * B[1] * B[2], Math.abs(A[0] * A[1] - B[0] * B[1])].includes(Math.abs(A[0] * A[1] * A[2] - B[0] * B[1] * B[2])));
const vA = A[0] * A[1] * A[2], vB = B[0] * B[1] * B[2];
return this._6mQ('6M3', 1, {
title: 'Comparer deux volumes',
statement: `Avec des cubes de $1\\text{ cm}^3$, ${this.randChoice(PRENOMS)} construit deux pavés droits :\n• le pavé A : ${A[0]} cubes de long, ${A[1]} de large et ${A[2]} de haut ;\n• le pavé B : ${B[0]} cubes de long, ${B[1]} de large et ${B[2]} de haut.\n**Quelle est la différence entre les deux volumes, en cm³ ?**`,
type: 'exact', answer: String(Math.abs(vA - vB)), placeholder: 'Ex : 6',
hint1: 'Calcule le nombre de cubes de chaque pavé (cubes par couche × nombre de couches), puis fais la différence.',
hint2: `Pavé A : une couche contient ${A[0]} × ${A[1]} cubes, et il y a ${A[2]} couche${A[2] > 1 ? 's' : ''}.`,
solution: `**Pavé A :** $${A[0]} \\times ${A[1]} \\times ${A[2]} = ${vA}$ cubes, soit $${vA}\\text{ cm}^3$.\n**Pavé B :** $${B[0]} \\times ${B[1]} \\times ${B[2]} = ${vB}$ cubes, soit $${vB}\\text{ cm}^3$.\nDifférence : $${Math.max(vA, vB)} - ${Math.min(vA, vB)} = ${Math.abs(vA - vB)}$. Le pavé ${vA > vB ? 'A' : 'B'} a **$${Math.abs(vA - vB)}\\text{ cm}^3$** de plus.`,
_v: { k: '6M3.compare', A, B }
}, 'Calculer');
});
G._6X_add('6M3', 1, function () {
return asmQ(this, 1, 'Volume d\'un assemblage de cubes', this.randInt(2, 3), this.randInt(2, 3), 3);
});
G._6X_add('6M3', 1, function () {
const wantEq = Math.random() < 0.3;
let a, b, na, nb, tries = 0;
do {
a = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
b = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
na = sumH(a); nb = sumH(b);
} while (((wantEq ? na !== nb : na === nb) || JSON.stringify(a) === JSON.stringify(b)) && ++tries < 300);
const OA = 'L\'assemblage A', OB = 'L\'assemblage B', EQ = 'Ils ont le même volume';
const correct = na > nb ? OA : na < nb ? OB : EQ;
const q = this._6mQ('6M3', 1, {
title: 'Comparer deux assemblages',
statement: `Ces deux assemblages sont formés de cubes de $1\\text{ cm}$ d'arête.\n**Assemblage A :**\n${this._6E_iso(a)}\n**Assemblage B :**\n${this._6E_iso(b)}\n${ISO_6M3}\n**Lequel a le plus grand volume ?**`,
hint1: 'Compte les cubes de chaque assemblage, pile par pile.',
hint2: 'Le volume en cm³ est égal au nombre de cubes : compare les deux totaux.',
solution: `**Assemblage A :** $${pilesH(a)} = ${na}$ cubes.\n**Assemblage B :** $${pilesH(b)} = ${nb}$ cubes.\n` + (na === nb ? `Les deux contiennent ${na} cubes : **ils ont le même volume**, même si leurs formes sont différentes.` : `$${Math.max(na, nb)} > ${Math.min(na, nb)}$ : **l'assemblage ${na > nb ? 'A' : 'B'}** a le plus grand volume.`),
_v: { k: '6M3.asmcmp', a, b }
}, 'Représenter');
return this._6mcq(q, correct, [OA, OB, EQ, 'On ne peut pas comparer']);
});
G._6X_add('6M3', 1, function () {
const n = this.randInt(6, 30), c = this.randInt(2, 9);
return this._6mQ('6M3', 1, {
title: 'Compter par couches',
statement: `Un pavé droit plein est formé de couches identiques de cubes de $1\\text{ cm}^3$. Chaque couche contient ${n} cubes et il y a ${c} couches.\n**Quel est le volume du pavé, en cm³ ?**`,
type: 'exact', answer: String(n * c), placeholder: 'Ex : 48',
hint1: 'Toutes les couches contiennent le même nombre de cubes : le nombre total s\'obtient par une multiplication.',
hint2: `Il faut répéter ${c} fois la couche de ${n} cubes.`,
solution: `$$${n} \\times ${c} = ${n * c}\\text{ cubes, soit } ${n * c}\\text{ cm}^3$$`,
_v: { k: '6M3.couche', n, c }
}, 'Calculer');
});
G._6X_origWeight('6M3', 2, 3);
G._6X_add('6M3', 2, function () {
const X = (x) => this._6tex(x), fin = (title, v, statement, hint1, hint2, solution, F) => this._6mQ('6M3', 2, { title, type: 'exact', statement, answer: this._6ans(v), placeholder: v === 30 ? 'Ex : 40' : 'Ex : 30', hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._6ans(x), m })), _v: { k: '6M3.lu', f: 1 } }, 'Raisonner');
const f = this.randInt(0, 9), T = 'Retrouver l\'arête d\'un grand cube', P = (a) => `${a} \\times ${a} \\times ${a}`;
const H1 = 'Essaie des nombres entiers l\'un après l\'autre. Écris chaque essai trois fois dans une multiplication, puis compare le résultat au nombre de petits cubes.';
if (f < 4) {
const a = this.randChoice([3, 4, 5, 7, 8, 9, 10, 11, 12, 20]), V = a * a * a;
return fin(T, a, `Un grand cube plein est formé de $${X(V)}$ petits cubes de $1\\text{ cm}^3$.\n**Combien de petits cubes y a-t-il sur une arête ?**`, H1, 'Si une arête compte $n$ petits cubes, il y a $n$ couches de $n \\times n$ petits cubes.',
`On cherche un nombre écrit trois fois comme facteur : $${P(a)} = ${a * a} \\times ${a} = ${X(V)}$.\nIl y a **$${a}$ petits cubes** sur chaque arête.`,
[[V / 3, 'Tu as divisé par $3$. On cherche un nombre qui, multiplié par lui-même puis encore par lui-même, donne le total.'], [a * a, 'C\'est le nombre de petits cubes d\'une couche. On demande combien il y en a sur une arête.'], [V / 6, 'Diviser par le nombre de faces ne marche pas : essaie plutôt des nombres entiers.'], [V / 12, 'Diviser par le nombre d\'arêtes ne marche pas : essaie plutôt des nombres entiers.']]);
}
if (f < 7) {
const u = this.randChoice([2, 3, 4, 5]), a = this.randInt(3, 6, [u]), V = a * a * a;
return fin(T, a * u, `On assemble $${X(V)}$ cubes identiques, de $${u}\\text{ cm}$ d'arête, pour former un grand cube plein.\n**Combien mesure l'arête du grand cube, en cm ?**`, 'Cherche d\'abord combien de cubes il y a le long d\'une arête du grand cube.', `Essaie des nombres entiers jusqu'à obtenir $${X(V)}$ cubes. Chaque cube mesure ensuite $${u}\\text{ cm}$.`,
`$${P(a)} = ${X(V)}$ : il y a $${a}$ cubes le long de chaque arête.\nChaque cube mesure $${u}\\text{ cm}$ : l'arête du grand cube mesure $${a} \\times ${u} = ${a * u}\\text{ cm}$.`,
[[a, 'C\'est le nombre de cubes sur une arête. On demande une longueur en centimètres.'], [a + u, 'Tu as additionné. Le long d\'une arête, chaque cube ajoute sa propre longueur.'], [a * a, 'C\'est le nombre de cubes d\'une couche. Cherche combien il y en a sur une seule arête.'], [V / 3, 'Tu as divisé par $3$. On cherche un nombre écrit trois fois dans une multiplication.']]);
}
const a = this.randInt(2, 5), n = this.randInt(a * a * a + 1, (a + 1) * (a + 1) * (a + 1) - 1, [a * a * a + a]);
return fin(T, a, `On a $${n}$ petits cubes identiques. On construit le plus grand cube plein possible, et il reste des petits cubes.\n**Combien de petits cubes y a-t-il sur une arête du cube construit ?**`, H1, `Pour chaque essai, demande-toi si $${n}$ petits cubes suffisent.`,
`$${P(a)} = ${a * a * a}$ : on a assez de petits cubes.\n$${P(a + 1)} = ${(a + 1) * (a + 1) * (a + 1)}$ : on n'en a pas assez.\nLe cube construit a **$${a}$ petits cubes** sur chaque arête.`,
[[a + 1, 'Calcule combien de petits cubes il faut pour ce cube : en a-t-on assez ?'], [a * a, 'C\'est le nombre de petits cubes d\'une couche. On demande combien il y en a sur une arête.'], [n - a * a * a, 'C\'est le nombre de petits cubes qui restent. On demande l\'arête du cube construit.'], [a * a * a, 'C\'est le nombre de petits cubes utilisés. On demande l\'arête du cube construit.']]);
});
G._6X_add('6M3', 2, function () {
const L = this.randChoice([10, 20, 25, 30, 40, 50]), l = this.randChoice([5, 8, 10, 12, 15, 20]), h = this.randChoice([4, 5, 6, 10, 12, 15]);
const V = L * l * h;
const res = this._6r(V / 1000);
if ([1, 3, 1000].includes(res)) return null;
return this._6mQ('6M3', 2, {
title: "Pour aller plus loin : contenance d'une boîte en litres",
statement: `**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nUne boîte en forme de pavé droit mesure intérieurement $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ sur $${h}\\text{ cm}$.\n**Quelle est sa contenance, en litres ?**`,
type: 'exact', answer: this._6ans(res), placeholder: 'Ex : 1,5',
hint1: 'Calcule d\'abord le volume en cm³, puis convertis-le en litres.',
hint2: `Une couche sur le fond contient ${L} × ${l} cubes de $1\\text{ cm}^3$, et il y a ${h} couches.`,
solution: `**Étape 1 :** $\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${this._6tex(V)}\\text{ cm}^3$.\n**Étape 2 :** $1\\text{ L} = 1\\,000\\text{ cm}^3$, donc on divise par $1\\,000$ : $${this._6tex(V)} \\div 1\\,000 = ${this._6tex(res)}$.\nLa boîte contient **$${this._6tex(res)}\\text{ L}$**.`,
_v: { k: '6M3.boiteL', L, l, h }
}, 'Calculer');
});
G._6X_add('6M3', 2, function () {
return asmQ(this, 2, 'Volume d\'un grand assemblage', this.randInt(3, 4), this.randInt(2, 3), this.randInt(3, 4));
});
G._6X_add('6M3', 2, function () {
const nx = this.randInt(2, 3), ny = this.randInt(2, 3), hm = this.randInt(2, 3);
const P = nx * ny * hm;
let h, n;
do {
h = this._6E_heap(nx, ny, hm).map(r => r.map(v => Math.max(v, 1)));
h[0][0] = hm;
n = sumH(h);
} while (n >= P || 2 * n === P);
const ans = P - n;
return this._6mQ('6M3', 2, {
title: 'Compléter pour obtenir un pavé',
statement: `Cet assemblage est formé de cubes de $1\\text{ cm}$ d'arête.\n${this._6E_iso(h)}\n${ISO_6M3}\nOn veut le compléter pour obtenir un pavé droit plein de ${hm} couches, chaque couche contenant ${nx * ny} cubes.\n**Combien de cubes faut-il ajouter ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 7',
hint1: 'Calcule le nombre de cubes du pavé complet, puis celui de l\'assemblage, et fais la différence.',
hint2: `Le pavé complet a ${hm} couches de ${nx * ny} cubes.`,
solution: `**Étape 1 :** pavé complet : $${nx * ny} \\times ${hm} = ${P}$ cubes.\n**Étape 2 :** assemblage : $${pilesH(h)} = ${n}$ cubes.\n**Étape 3 :** $${P} - ${n} = ${ans}$. Il faut ajouter **${ans} cube${ans > 1 ? 's' : ''}**.`,
_v: { k: '6M3.completer', h, nx, ny, hm }
}, 'Raisonner');
});
G._6X_add('6M3', 2, function () {
let m, p;
do { m = this.randInt(3, 7); p = this.randInt(2, 5); } while (m + 1 === 2 * p);
const h = [];
for (let i = 0; i < m; i++) h.push(Array(p).fill(m - i));
const tr = []; let S = 0;
for (let k = m; k >= 1; k--) { tr.push(k); S += k; }
return this._6mQ('6M3', 2, {
title: 'Les cubes d\'un escalier',
statement: `Cet escalier est formé de cubes de $1\\text{ cm}$ d'arête : il a ${m} marches et il est large de ${p} cubes.\n${this._6E_iso(h)}\n${ISO_6M3}\n**Quel est son volume, en cm³ ?**`,
type: 'exact', answer: String(S * p), placeholder: 'Ex : 30',
hint1: 'Compte les cubes d\'une tranche de l\'escalier vue de côté, puis multiplie par le nombre de tranches.',
hint2: `Dans une tranche, la colonne la plus haute a ${m} cubes, puis chaque colonne a un cube de moins que la précédente.`,
solution: `**Étape 1 :** une tranche contient $${tr.join(' + ')} = ${S}$ cubes.\n**Étape 2 :** il y a ${p} tranches : $$${S} \\times ${p} = ${S * p}\\text{ cubes, soit } ${S * p}\\text{ cm}^3$$`,
_v: { k: '6M3.escalier', m, p }
}, 'Raisonner');
});
G._6X_add('6M3', 2, function () {
const a = this.randInt(2, 6), b = this.randInt(2, 6), c = this.randInt(2, 6), V = a * b * c;
const key = x => x.slice().sort((p, q) => p - q).join(',');
const opts = [];
for (let L = 2; L <= 12; L++) for (let l = 2; l <= L; l++) {
if (V % (L * l) !== 0) continue;
const hh = V / (L * l);
if (hh >= 2 && hh <= 12 && hh !== c && hh !== L * l && key([L, l, hh]) !== key([a, b, c])) opts.push([L, l, hh]);
}
if (!opts.length) return null;
const haut = this.randChoice([...new Set(opts.map(x => x[2]))]);
const [L, l, hh] = this.randChoice(opts.filter(x => x[2] === haut));
return this._6mQ('6M3', 2, {
title: 'Même nombre de cubes, autre forme',
statement: `${this.randChoice(PRENOMS)} construit un pavé droit plein avec des cubes de $1\\text{ cm}^3$ : ${a} cubes de long, ${b} de large et ${c} de haut.\nLe pavé est ensuite démonté et tous les cubes sont réutilisés pour construire un autre pavé plein, dont chaque couche compte ${L} cubes de long et ${l} cubes de large.\n**Combien de couches ce nouveau pavé a-t-il ?**`,
type: 'exact', answer: String(hh), placeholder: 'Ex : 3',
hint1: 'Le nombre de cubes ne change pas : calcule-le, puis cherche le nombre de couches du nouveau pavé.',
hint2: `Chaque couche du nouveau pavé contient ${L} × ${l} cubes.`,
solution: `**Étape 1 :** nombre de cubes : $${a} \\times ${b} \\times ${c} = ${V}$.\n**Étape 2 :** une couche du nouveau pavé : $${L} \\times ${l} = ${L * l}$ cubes.\n**Étape 3 :** $${V} \\div ${L * l} = ${hh}$. Le nouveau pavé a **${hh} couches** : les deux pavés ont le même volume, $${V}\\text{ cm}^3$, avec des formes différentes.`,
_v: { k: '6M3.memevol', a, b, c, L, l }
}, 'Raisonner');
});
G._6X_origWeight('6M3', 3, 3);
G._6X_add('6M3', 3, function () {
const a = this.randInt(4, 10), b = this.randInt(2, 6), h1 = this.randInt(1, 4);
const c = this.randInt(1, a - 1), h2 = this.randInt(1, 4);
const v1 = a * b * h1, v2 = c * b * h2, tot = v1 + v2;
return this._6mQ('6M3', 3, {
title: 'Volume d\'un assemblage de deux blocs',
statement: `Avec des cubes de $1\\text{ cm}$ d'arête, ${this.randChoice(PRENOMS)} construit un solide formé de deux pavés droits posés l'un sur l'autre :\n• en bas, un pavé de ${a} cubes de long, ${b} de large et ${h1} de haut ;\n• au-dessus, un pavé de ${c} cube${c > 1 ? 's' : ''} de long, ${b} de large et ${h2} de haut.\n**Quel est le volume du solide, en cm³ ?**`,
type: 'exact', answer: String(tot), placeholder: 'Ex : 84',
hint1: 'Compte les cubes de chaque pavé séparément, puis additionne.',
hint2: `Pavé du bas : des couches de ${a} × ${b} cubes, et il y a ${h1} couche${h1 > 1 ? 's' : ''}.`,
solution: `**Étape 1 :** pavé du bas : $${a} \\times ${b} \\times ${h1} = ${v1}$ cubes.\n**Étape 2 :** pavé du haut : $${c} \\times ${b} \\times ${h2} = ${v2}$ cubes.\n**Étape 3 :** $$${v1} + ${v2} = ${tot}\\text{ cubes, soit } ${tot}\\text{ cm}^3$$`,
_v: { k: '6M3.compose', a, b, h1, c, h2 }
}, 'Modéliser');
});
G._6X_add('6M3', 3, function () {
const verre = this.randChoice([20, 25, 15]);
const nb = this.randChoice([4, 5, 6, 8, 9, 12, 15, 16, 18, 20, 24, 30]);
const totCl = verre * nb;
const V = totCl * 10;
const choices = [];
for (const L of [10, 20, 25, 30, 40, 50]) for (const l of [5, 10, 15, 20, 25]) if (V % (L * l) === 0 && V / (L * l) >= 2 && V / (L * l) <= 40) choices.push([L, l, V / (L * l)]);
if (!choices.length) return null;
const [L, l, h] = this.randChoice(choices);
return this._6mQ('6M3', 3, {
title: 'Pour aller plus loin : remplir des verres',
statement: `**Pour aller plus loin** : on admet que $1\\text{ cm}^3 = 1\\text{ mL}$.\nUn récipient en forme de pavé droit mesure intérieurement $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ sur $${h}\\text{ cm}$. Il est plein de jus de fruits.\n**Combien de verres de $${verre}\\text{ cL}$ peut-on remplir ?**`,
type: 'exact', answer: String(nb), placeholder: 'Ex : 12',
hint1: 'Calcule le volume en cm³, convertis-le en centilitres, puis partage en verres.',
hint2: '$1\\text{ cm}^3 = 1\\text{ mL}$ et $1\\text{ cL} = 10\\text{ mL}$.',
solution: `**Étape 1 :** $\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${this._6tex(V)}\\text{ cm}^3 = ${this._6tex(V)}\\text{ mL}$.\n**Étape 2 :** $${this._6tex(V)}\\text{ mL} = ${this._6tex(totCl)}\\text{ cL}$ (on divise par 10).\n**Étape 3 :** $${this._6tex(totCl)} \\div ${verre} = ${nb}$.\nOn peut remplir **${nb} verres**.`,
_v: { k: '6M3.verres', L, l, h, verre }
}, 'Modéliser');
});
G._6X_add('6M3', 3, function () {
return asmQ(this, 3, 'Volume d\'un assemblage', this.randInt(3, 4), this.randInt(3, 4), this.randInt(3, 4));
});
G._6X_add('6M3', 3, function () {
const n = this.randInt(3, 6), e = this.randInt(2, Math.min(n, 5));
const h = [];
for (let i = 0; i < n; i++) { h.push([]); for (let j = 0; j < n; j++) h[i].push(Math.min(e, n - Math.max(i, j))); }
const cs = Array.from({ length: e }, (_, k) => (n - k) * (n - k));
const tot = cs.reduce((x, y) => x + y, 0), plein = n * n * e, aj = plein !== 2 * tot && Math.random() < 0.5;
const X = (x) => this._6tex(x), fin = (title, v, statement, hint1, hint2, solution, F) => this._6mQ('6M3', 3, { title, type: 'exact', statement, answer: this._6ans(v), placeholder: v === 30 ? 'Ex : 40' : 'Ex : 30', hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._6ans(x), m })), _v: { k: '6M3.lu', f: 1 } }, 'Raisonner');
const s = cs.map((_, k) => n - k), F = [[n * n, 'C\'est le nombre de cubes de la couche du bas. Compte aussi les couches posées dessus.'], [s.reduce((x, y) => x + y, 0), 'Tu as additionné les côtés des carrés. Pour compter les cubes d\'une couche carrée, on multiplie le côté par lui-même.'], [4 * s.reduce((x, y) => x + y, 0), 'Tu as calculé le tour des carrés. Pour compter les cubes d\'une couche carrée, on multiplie le côté par lui-même.']];
return fin('Un empilement de couches carrées', aj ? plein - tot : tot, `Cet empilement est formé de cubes de $1\\text{ cm}$ d'arête. La couche du bas est un carré de $${n}$ cubes de côté et chaque couche posée au-dessus a un côté plus court d'un cube. Il y a $${e}$ couches.\n${this._6E_iso(h)}\n${aj ? `On veut le compléter pour obtenir un pavé droit plein, avec $${e}$ couches identiques à celle du bas.\n**Combien de cubes faut-il ajouter ?**` : '**Quel est son volume, en cm³ ?**'}`,
aj ? 'Compte les cubes du pavé terminé, puis ceux qui sont déjà posés.' : 'Calcule le nombre de cubes de chaque couche, en partant du bas, puis additionne.', `La couche du bas contient $${n} \\times ${n}$ cubes ; la suivante est un carré de $${n - 1}$ cubes de côté.`,
`Couche par couche, en partant du bas : $${cs.join(' + ')} = ${tot}$ cubes.\n${aj ? `Le pavé terminé a $${e}$ couches de $${n * n}$ cubes, soit $${n * n} \\times ${e} = ${plein}$ cubes.\nIl faut ajouter $${plein} - ${tot} = ${plein - tot}$ cubes.` : `Le volume est de $${tot}\\text{ cm}^3$.`}`,
aj ? [[plein, 'C\'est le nombre de cubes du pavé terminé. Certains sont déjà posés.'], [tot, 'C\'est le nombre de cubes déjà posés. On demande ceux qu\'il faut ajouter.'], [n * n - s[e - 1] * s[e - 1], 'Tu as complété seulement la couche du haut. Regarde aussi les autres couches.']] : [[plein, 'Tu as compté des couches toutes identiques. Ici, chaque couche est plus petite que celle du dessous.'], ...F]);
});
G._6X_add('6M3', 3, function () {
let a, b, c, r;
do { a = this.randInt(3, 7); b = this.randInt(2, 5); c = this.randInt(2, 5); r = this.randInt(2, Math.min(a * b - 1, 6)); } while (2 * r === a * b || a * b - r === r * c || a * b * c - r === r * c);
const tot = a * b * c, ans = tot - r * c;
return this._6mQ('6M3', 3, {
title: 'Retirer des colonnes de cubes',
statement: `Un pavé droit plein est formé de cubes de $1\\text{ cm}^3$ : ${a} cubes de long, ${b} de large et ${c} de haut. On retire ${r} colonnes entières, chacune allant du haut du pavé jusqu'au sol.\n**Quel est le volume du solide obtenu, en cm³ ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 36',
hint1: 'Calcule le nombre de cubes du pavé complet, puis le nombre de cubes retirés.',
hint2: `Une colonne contient autant de cubes que le pavé a de couches, soit ${c} cubes.`,
solution: `**Étape 1 :** pavé complet : $${a} \\times ${b} \\times ${c} = ${tot}$ cubes.\n**Étape 2 :** cubes retirés : $${r} \\times ${c} = ${r * c}$.\n**Étape 3 :** $$${tot} - ${r * c} = ${ans}\\text{ cubes, soit } ${ans}\\text{ cm}^3$$`,
_v: { k: '6M3.trou', a, b, c, r }
}, 'Raisonner');
});
G._6X_add('6M3', 3, function () {
let h, p, q, r;
do { h = this._6E_heap(3, this.randInt(2, 3), 3); } while (!h.some((l, i) => l.some((v, j) => v > 1 && h[i + 1] && h[i + 1][j] > 0 && l[j + 1] > 0)));
const n = sumH(h);
do { p = this.randInt(3, 5); q = this.randInt(2, 4); r = this.randInt(2, 4); } while (p * q * r - n < 2 || p * q * r === 2 * n);
const ans = p * q * r - n;
return this._6mQ('6M3', 3, {
title: 'Comparer un assemblage et un pavé',
statement: `Voici un assemblage de cubes de $1\\text{ cm}^3$.\n${this._6E_iso(h)}\n${ISO_6M3}\nUn pavé droit plein mesure ${p} cubes de long, ${q} de large et ${r} de haut.\n**De combien de cm³ le volume du pavé dépasse-t-il celui de l'assemblage ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 12',
hint1: 'Compte les cubes de chaque solide, puis fais la différence.',
hint2: `Pavé : une couche contient ${p} × ${q} cubes, et il y a ${r} couches.`,
solution: `**Assemblage :** $${pilesH(h)} = ${n}$ cubes.\n**Pavé :** $${p} \\times ${q} \\times ${r} = ${p * q * r}$ cubes.\nDifférence : $${p * q * r} - ${n} = ${ans}$. Le pavé a **$${ans}\\text{ cm}^3$** de plus.`,
_v: { k: '6M3.cmpdiff', h, p, q, r }
}, 'Raisonner');
});
G._6X_origWeight('6M3', 4, 3);
G._6X_add('6M3', 4, function () {
const k = this.randChoice([2, 3]), a = this.randChoice([2, 3, 4, 5, 6, 7].filter(x => x !== k && x !== k * k));
const V1 = a * a * a, V2 = Math.pow(k * a, 3);
const ask = this.randChoice(['vol', 'fois']);
const mot = k === 2 ? 'double' : 'triple';
return this._6mQ('6M3', 4, {
title: 'Agrandir un cube',
statement: `Un cube plein est formé de petits cubes de $1\\text{ cm}^3$, avec ${a} petits cubes sur chaque arête. On construit un second cube avec le ${mot} de petits cubes sur chaque arête.\n` +
(ask === 'vol' ? '**Quel est le volume du second cube, en cm³ ?**' : '**Par combien le volume a-t-il été multiplié ?**'),
type: 'exact', answer: String(ask === 'vol' ? V2 : V2 / V1), placeholder: 'Ex : 8',
hint1: 'Calcule le nouveau nombre de petits cubes sur une arête, puis le nombre de petits cubes des deux solides. Le volume n\'est pas multiplié par le même nombre que l\'arête !',
hint2: 'Un cube de $n$ petits cubes par arête contient $n$ couches de $n \\times n$ petits cubes.',
solution: `**Étape 1 :** nouvelle arête : $${k} \\times ${a} = ${k * a}$ petits cubes.\n**Étape 2 :** premier cube : $${a} \\times ${a} \\times ${a} = ${V1}$ petits cubes ; second cube : $${k * a} \\times ${k * a} \\times ${k * a} = ${this._6tex(V2)}$ petits cubes.\n` +
(ask === 'vol' ? `Le second cube a un volume de **$${this._6tex(V2)}\\text{ cm}^3$**.` : `**Étape 3 :** $${this._6tex(V2)} \\div ${V1} = ${V2 / V1}$ : le volume est multiplié par **${V2 / V1}** ($= ${k} \\times ${k} \\times ${k}$), et non par ${k}.`),
_v: { k: '6M3.agrandir', a, kf: k, ask }
}, 'Raisonner');
});
G._6X_add('6M3', 4, function () {
const X = (x) => this._6tex(x), fin = (title, v, statement, hint1, hint2, solution, F) => this._6mQ('6M3', 4, { title, type: 'exact', statement, answer: this._6ans(v), placeholder: v === 30 ? 'Ex : 40' : 'Ex : 30', hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._6ans(x), m })), _v: { k: '6M3.lu', f: 1 } }, 'Raisonner');
const cas = this.randInt(0, 6), n = this.randInt(cas === 2 ? 4 : 3, 8, [[4], [4], [8], [], [], [6], [3]][cas]), k = n - 2, tout = cas < 4, T = 'Un grand cube peint';
const v = [12 * k, 6 * k * k, k * k * k, n * n * n - k * k * k, n * k * k, 4 * k * n, 4 * n][cas];
const q = ['ont exactement deux faces peintes', 'ont exactement une face peinte', 'n\'ont aucune face peinte', 'ont au moins une face peinte', 'n\'ont aucune face peinte', 'ont exactement une face peinte', 'ont exactement deux faces peintes'][cas];
const h1 = tout ? 'Repère où se trouvent ces petits cubes : aux sommets, sur les arêtes, sur les faces ou à l\'intérieur du grand cube.' : 'Toutes les couches horizontales se ressemblent. Étudie une seule couche, vue de dessus.';
const h2 = [`Ces petits cubes sont sur les arêtes, sans les sommets : sur une arête de $${n}$ petits cubes, on retire ceux des deux extrémités.`, 'Ces petits cubes sont sur les faces du grand cube, sans toucher aucune arête : sur chaque face, on retire le contour.', 'Ces petits cubes sont à l\'intérieur : ils forment un cube plus petit, plus court de deux petits cubes sur chaque arête.',
'Compte tous les petits cubes, puis ceux qui n\'ont aucune face peinte. Ils sont cachés à l\'intérieur.', `Dans une couche de $${n}$ rangées de $${n}$ petits cubes, retire le contour.`, 'Dans une couche, ces petits cubes sont sur les côtés du carré, sans les coins.', 'Dans une couche, ces petits cubes sont à des endroits bien précis du carré. Lesquels touchent deux côtés à la fois ?'][cas];
const sol = [`Ils sont sur les arêtes, sans les sommets. Sur une arête, il y en a $${n} - 2 = ${k}$. Le grand cube a $12$ arêtes : $12 \\times ${k} = ${v}$.`, `Sur chaque face, sans le contour, il reste un carré de $${n} - 2 = ${k}$ de côté : $${k} \\times ${k} = ${k * k}$. Le grand cube a $6$ faces : $6 \\times ${k * k} = ${v}$.`,
`Ils forment un cube intérieur. Son arête compte $${n} - 2 = ${k}$ petits cubes : $${k} \\times ${k} \\times ${k} = ${v}$.`, `En tout, il y a $${n} \\times ${n} \\times ${n} = ${X(n * n * n)}$ petits cubes. À l'intérieur, sans peinture, il y en a $${k} \\times ${k} \\times ${k} = ${k * k * k}$.\nLes autres ont au moins une face peinte : $${X(n * n * n)} - ${k * k * k} = ${X(v)}$.`,
`Dans une couche, sans le contour, il reste un carré de $${n} - 2 = ${k}$ de côté, soit $${k} \\times ${k} = ${k * k}$. Il y a $${n}$ couches : $${k * k} \\times ${n} = ${v}$.`, `Dans une couche, sans les coins, il y en a $${n} - 2 = ${k}$ sur chacun des $4$ côtés, soit $4 \\times ${k} = ${4 * k}$. Il y a $${n}$ couches : $${4 * k} \\times ${n} = ${v}$.`, `Dans une couche, ce sont les $4$ coins. Il y a $${n}$ couches : $4 \\times ${n} = ${v}$.`][cas];
const total = [n * n * n, 'C\'est le nombre total de petits cubes. Relis la condition demandée.'], bords = [(n - 1) * (n - 1) * (n - 1), 'Dans chaque direction, il faut retirer un petit cube à chaque bout, donc aux deux bouts.'];
const F = [[[12 * n, 'Tu as compté tous les cubes des arêtes. Ceux des sommets ont trois faces peintes, et chacun est sur trois arêtes.'], [12 * (n - 1), 'Une arête a deux extrémités : ce sont deux sommets, et leurs cubes ont trois faces peintes.'], [k, 'C\'est ce qu\'on trouve sur une seule arête. Combien d\'arêtes un cube a-t-il ?'], [8, 'C\'est le nombre de sommets. Les petits cubes des sommets ont trois faces peintes.'], [6 * k * k, 'Ces petits cubes ont une seule face peinte : ils sont au milieu des faces.']],
[[6 * n * n, 'Tu as compté toute la face. Les petits cubes du bord ont deux ou trois faces peintes.'], [k * k, 'C\'est ce qu\'on trouve sur une seule face du grand cube. Combien de faces a-t-il ?'], [12 * k, 'Ces petits cubes sont sur les arêtes : ils ont deux faces peintes.'], [6 * (n - 1) * (n - 1), 'Sur une face, il faut retirer les petits cubes des deux côtés, à gauche et à droite, en haut et en bas.']],
[total, bords, [6 * k * k, 'Ces petits cubes sont au milieu des faces : ils ont une face peinte.'], [k * k, 'C\'est une seule couche du cube intérieur. Combien en a-t-il ?']],
[[6 * n * n, 'Tu as compté les carrés peints. Un petit cube du bord a plusieurs faces peintes, mais il ne compte qu\'une fois.'], [k * k * k, 'Ce sont les petits cubes sans peinture. On demande tous les autres.'], total, [6 * k * k, 'Ces petits cubes ont exactement une face peinte. Certains en ont deux ou trois.']],
[[k * k * k, 'Le dessus et le dessous ne sont pas peints : les couches du haut et du bas comptent aussi.'], [k * k, 'C\'est ce qu\'on trouve dans une seule couche. Combien y a-t-il de couches ?'], total],
[[4 * n * n, 'Tu as compté toutes les faces entières. Les petits cubes des coins ont deux faces peintes.'], [4 * k * k, 'Le dessus et le dessous ne sont pas peints : les couches du haut et du bas comptent aussi.'], [6 * k * k, 'Seules quatre faces du grand cube sont peintes. Relis l\'énoncé.'], [4 * k, 'C\'est ce qu\'on trouve dans une seule couche. Combien y a-t-il de couches ?']],
[[12 * k, 'Seules quatre faces du grand cube sont peintes. Sur quelles arêtes deux faces peintes se touchent-elles ?'], [4 * k, 'Le dessus et le dessous ne sont pas peints : les couches du haut et du bas comptent aussi.'], [4 * k * n, 'Ces petits cubes ont une seule face peinte. Lesquels en ont deux ?'], [8 * n, 'Chaque arête verticale appartient à deux faces : tu as compté ses petits cubes deux fois.'], [4, 'C\'est ce qu\'on trouve dans une seule couche. Combien y a-t-il de couches ?']]][cas];
return fin(T, v, `Un grand cube plein est formé de petits cubes de $1\\text{ cm}^3$, avec $${n}$ petits cubes sur chaque arête. ${tout ? 'On peint toutes les faces extérieures du grand cube.' : 'Il est posé sur une table. On peint seulement ses quatre faces verticales, ni le dessus ni le dessous.'}\n**Combien de petits cubes ${q} ?**`, h1, h2, `${sol}\nLe nombre cherché est **$${X(v)}$**.`, F);
});
G._6X_add('6M3', 4, function () {
const X = (x) => this._6tex(x), fin = (title, v, statement, hint1, hint2, solution, F) => this._6mQ('6M3', 4, { title, type: 'exact', statement, answer: this._6ans(v), placeholder: v === 30 ? 'Ex : 40' : 'Ex : 30', hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._6ans(x), m })), _v: { k: '6M3.lu', f: 1 } }, 'Raisonner');
const cas = this.randInt(0, 3), n = cas > 1 ? this.randChoice([3, 5, 7, 9, 11]) : this.randInt(cas ? 4 : 3, 12), t = cas === 3 ? 3 : cas ? 2 : 1, croix = cas > 1;
const V = n * n * n, R = t * n - (croix ? t - 1 : 0), ans = V - R;
const txt = ['un tunnel', 'deux tunnels qui ne se rencontrent pas', 'deux tunnels perpendiculaires qui passent par le petit cube central', 'trois tunnels perpendiculaires deux à deux qui passent par le petit cube central'][cas];
return fin('Percer un grand cube', ans, `Un grand cube plein est formé de petits cubes de $1\\text{ cm}^3$, avec $${n}$ petits cubes sur chaque arête. On perce ${txt}. Chaque tunnel retire une file droite de petits cubes, d'une face du grand cube à la face opposée.\n**Combien de petits cubes reste-t-il ?**`,
croix ? 'Calcule le nombre de petits cubes du grand cube, puis ceux qui sont retirés. Un petit cube ne peut être retiré qu\'une seule fois.' : 'Calcule le nombre de petits cubes du grand cube, puis ceux qui sont retirés.', `Une file, d'une face à la face opposée, contient $${n}$ petits cubes.${croix ? ' Les tunnels ont un petit cube en commun, au centre.' : ''}`,
`**Étape 1 :** grand cube : $${n} \\times ${n} \\times ${n} = ${X(V)}$ petits cubes.\n**Étape 2 :** petits cubes retirés : ${t === 1 ? `$${n}$.` : croix ? `$${Array(t).fill(n).join(' + ')} - ${t - 1} = ${R}$ (le petit cube central n'est compté qu'une fois).` : `$${n} + ${n} = ${R}$.`}\n**Étape 3 :** $${X(V)} - ${R} = ${X(ans)}$. Il reste **$${X(ans)}$ petits cubes**.`,
[[V, 'C\'est le nombre de petits cubes avant de percer. Relis la question.'], [R, 'C\'est le nombre de petits cubes retirés. On demande ce qui reste.'], [croix ? V - t * n : NaN, 'Les tunnels se croisent au centre : tu as retiré plusieurs fois le petit cube central.'], [t > 1 ? V - n : NaN, 'Tu as compté les petits cubes d\'un seul tunnel. Relis l\'énoncé.'], [V - t, 'Un tunnel ne retire pas un seul petit cube : il traverse le grand cube d\'une face à l\'autre.']]);
});
G._6X_add('6M3', 4, function () {
const X = (x) => this._6tex(x), fin = (title, v, statement, hint1, hint2, solution, F) => this._6mQ('6M3', 4, { title, type: 'exact', statement, answer: this._6ans(v), placeholder: v === 30 ? 'Ex : 40' : 'Ex : 30', hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._6ans(x), m })), _v: { k: '6M3.lu', f: 1 } }, 'Raisonner');
const f = this.randInt(0, 2), m = f === 1 ? this.randInt(4, 9) : this.randInt(5, 14), S = m * (m + 1) / 2, p = this.randInt(2, 5), r = this.randInt(1, m - 1), n = f === 1 ? S * p : f === 2 ? S + r : S;
const liste = Array.from({ length: m }, (_, i) => i + 1).join(' + '), T = 'Retrouver le nombre de marches', H1 = 'Ajoute les colonnes l\'une après l\'autre : $1 + 2 + 3$, et ainsi de suite.', debut = 'On construit un escalier avec des cubes de $1\\text{ cm}^3$, en posant côte à côte une colonne de $1$ cube, une colonne de $2$ cubes, une colonne de $3$ cubes, et ainsi de suite.';
const F = [[n, 'C\'est le nombre de cubes. On demande le nombre de colonnes.'], [n / 2, 'Diviser par $2$ ne suffit pas : les colonnes n\'ont pas toutes la même hauteur. Additionne-les une à une.'], [m + 1, 'Compte les cubes d\'un escalier qui a ce nombre de colonnes : en a-t-on assez ?']];
if (f === 0) return fin(T, m, `${debut} On a utilisé $${n}$ cubes en tout.\n**Combien de colonnes cet escalier a-t-il ?**`, H1, `Note la somme obtenue après chaque nouvelle colonne et arrête-toi quand elle atteint $${n}$.`, `$$${liste} = ${S}$$\nL'escalier a **$${m}$ colonnes**.`, F);
if (f === 1) return fin(T, m, `On construit un escalier large de $${p}$ cubes, avec des cubes de $1\\text{ cm}^3$. Il est formé de $${p}$ tranches identiques. Chaque tranche a une colonne de $1$ cube, une colonne de $2$ cubes, une colonne de $3$ cubes, et ainsi de suite. On a utilisé $${n}$ cubes en tout.\n**Combien de marches cet escalier a-t-il, une par colonne ?**`, 'Cherche d\'abord combien de cubes contient une seule tranche.', `Partage les $${n}$ cubes en $${p}$ tranches égales. Ajoute ensuite les colonnes d'une tranche, une par une.`,
`Une tranche contient $${n} \\div ${p} = ${S}$ cubes.\n$$${liste} = ${S}$$\nL'escalier a **$${m}$ marches**.`, [[n, 'C\'est le nombre de cubes. On demande le nombre de marches.'], [S, 'C\'est le nombre de cubes d\'une seule tranche. Combien a-t-elle de colonnes ?'], [m * p, 'Toutes les tranches ont les mêmes marches : ne les compte qu\'une fois.'], [m + 1, 'Compte les cubes d\'une tranche qui a ce nombre de colonnes : en a-t-on assez ?']]);
return fin(T, m, `${debut} On a $${n}$ cubes et on construit le plus long escalier possible.\n**Combien de colonnes cet escalier a-t-il ?**`, H1, `Note la somme obtenue après chaque nouvelle colonne. Une colonne incomplète ne compte pas : ne dépasse pas $${n}$.`,
`$$${liste} = ${S}$$\nIl reste $${n} - ${S} = ${r}$ ${r > 1 ? 'cubes' : 'cube'}. La colonne suivante demande $${m + 1}$ cubes : on ne peut pas la terminer.\nL'escalier a **$${m}$ colonnes**.`, [...F, [r, 'C\'est le nombre de cubes en trop. On demande le nombre de colonnes.']]);
});
G._6X_add('6M3', 4, function () {
const [L, l, a] = this.randChoice([[25, 20, 10], [20, 20, 10], [40, 20, 10], [50, 40, 10], [50, 20, 15], [30, 25, 15], [50, 40, 20], [50, 50, 20], [40, 40, 20], [80, 50, 20], [80, 40, 20], [50, 32, 20], [60, 60, 30], [90, 50, 30], [100, 50, 20]]);
const rise = this._6r(a * a * a / (L * l));
return this._6mQ('6M3', 4, {
title: "Plonger un cube dans l'eau",
statement: `**Pour aller plus loin** : le volume d'un pavé droit est égal à l'aire de son fond multipliée par sa hauteur.\nUn aquarium a un fond rectangulaire de $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ ; il contient de l'eau. On y plonge entièrement un cube plein de $${a}\\text{ cm}$ d'arête (l'eau ne déborde pas).\n**De combien de centimètres le niveau de l'eau monte-t-il ?**`,
type: 'exact', answer: this._6ans(rise), placeholder: 'Ex : 0,5',
hint1: "Le cube prend la place d'un volume d'eau égal à son propre volume : cette eau « monte » en formant un pavé de même fond que l'aquarium.",
hint2: 'Volume d\'un pavé = aire du fond × hauteur, donc hauteur = volume ÷ aire du fond.',
solution: `**Étape 1 :** volume du cube : $${a} \\times ${a} \\times ${a} = ${this._6tex(a * a * a)}\\text{ cm}^3$.\n**Étape 2 :** aire du fond : $${L} \\times ${l} = ${this._6tex(L * l)}\\text{ cm}^2$.\n**Étape 3 :** l'eau déplacée forme un pavé de hauteur $${this._6tex(a * a * a)} \\div ${this._6tex(L * l)} = ${this._6tex(rise)}$.\nLe niveau monte de **$${this._6tex(rise)}\\text{ cm}$**.`,
_v: { k: '6M3.immersion', a, L, l }
}, 'Modéliser');
});
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
const hms = s => `${Math.floor(s / 3600)} h ${String(Math.floor(s / 60) % 60).padStart(2, '0')} min ${String(s % 60).padStart(2, '0')} s`;
G._6X_add('6M4', 1, function () {
const sub = this.randChoice(['s2a', 'm2a', 'm2s', 'a2s']), n = this.randInt(2, 9);
const d = {
s2a: { deb: `${n} siècles`, q: 'Combien d\'années cela fait-il ?', ans: n * 100, fin: 'ans', calc: `$1$ siècle $= 100$ ans, donc $${n} \\times 100 = ${this._6tex(n * 100)}$.` },
m2a: { deb: `${n} millénaires`, q: 'Combien d\'années cela fait-il ?', ans: n * 1000, fin: 'ans', calc: `$1$ millénaire $= 1\\,000$ ans, donc $${n} \\times 1\\,000 = ${this._6tex(n * 1000)}$.` },
m2s: { deb: `${n} millénaires`, q: 'Combien de siècles cela fait-il ?', ans: n * 10, fin: 'siècles', calc: `$1$ millénaire $= 1\\,000$ ans $= 10$ siècles, donc $${n} \\times 10 = ${n * 10}$.` },
a2s: { deb: `${n * 100} ans`, q: 'Combien de siècles cela fait-il ?', ans: n, fin: 'siècles', calc: `$1$ siècle $= 100$ ans, donc $${n * 100} \\div 100 = ${n}$.` }
}[sub];
return this._6mQ('6M4', 1, {
title: 'Siècles et millénaires',
statement: `Une période dure **${d.deb}**.\n**${d.q}**`,
type: 'exact', answer: String(d.ans), placeholder: 'Ex : 300',
hint1: 'Souviens-toi de la durée d\'un siècle et de celle d\'un millénaire.',
hint2: '1 siècle = 100 ans ; 1 millénaire = 1 000 ans.',
solution: `${d.calc}\nLa période dure **${this._6txt(d.ans)} ${d.fin}**.`,
_v: { k: '6M4.siecle', sub, n }
}, 'Calculer');
});
G._6X_origWeight('6M4', 1, 3);
G._6X_add('6M4', 1, function () {
const h = this.randInt(7, 18), m1 = this.randInt(1, 40), m2 = this.randInt(m1 + 5, 59);
const s = h * 60 + m1, e = h * 60 + m2;
const [act, pron] = this.randChoice([['Une séance de natation', 'elle'], ['Un cours de musique', 'il'], ['Une partie de jeu', 'elle'], ['Une réunion', 'elle']]);
return this._6mQ('6M4', 1, {
title: 'Durée dans une même heure',
statement: `${act} commence à **${Hr(s)}** et se termine à **${Hr(e)}**.\n**Combien de minutes a-t-${pron} duré ?**`,
type: 'exact', answer: String(e - s), placeholder: 'Ex : 25',
hint1: 'Les deux horaires sont dans la même heure : il suffit de comparer les minutes.',
hint2: 'Durée = horaire de fin − horaire de début.',
solution: `Les deux horaires sont dans la même heure (${h} h).\nDurée : $${m2} - ${m1} = ${e - s}$ min.\nL'activité a duré **${e - s} minutes**.`,
_v: { k: '6M4.samehour', s, e }
}, 'Calculer');
});
G._6X_add('6M4', 1, function () {
const w = this.randInt(1, 8), d = this.randInt(1, 6);
return this._6mQ('6M4', 1, {
title: 'Semaines et jours',
statement: `Des vacances durent **${w} semaine${w > 1 ? 's' : ''} et ${d} jour${d > 1 ? 's' : ''}**.\n**Combien de jours cela fait-il en tout ?**`,
type: 'exact', answer: String(7 * w + d), placeholder: 'Ex : 16',
hint1: 'Convertis d\'abord les semaines en jours, puis ajoute les jours restants.',
hint2: '1 semaine = 7 jours.',
solution: `**Étape 1 :** $${w} \\times 7 = ${7 * w}$ jours.\n**Étape 2 :** $${7 * w} + ${d} = ${7 * w + d}$ jours.\nLes vacances durent **${7 * w + d} jours**.`,
_v: { k: '6M4.semaines', w, d }
}, 'Convertir');
});
G._6X_add('6M4', 2, function () {
const d = this.randChoice([2, 3, 4, 6, 7, 8, 9]), h = this.randChoice([0, 0, 0, 1, 2]);
const val = this._6r(h + d / 10), res = (h * 10 + d) * 6;
const tx = v => this._6tex(v);
return this._6mQ('6M4', 2, {
title: 'Des dixièmes d\'heure',
statement: `Une activité dure $${tx(val)}\\text{ h}$.\n**Combien de minutes cela fait-il ?**`,
type: 'exact', answer: String(res), placeholder: 'Ex : 18',
hint1: 'Cherche d\'abord combien de minutes vaut un dixième d\'heure.',
hint2: '$0{,}1\\text{ h} = 6\\text{ min}$ : compte les dixièmes d\'heure.',
solution: `$1\\text{ h} = 60\\text{ min}$, donc $0{,}1\\text{ h} = 60 \\div 10 = 6\\text{ min}$.\n$$${tx(val)}\\text{ h} = ${h * 10 + d} \\times 6\\text{ min} = ${res}\\text{ min}$$`,
_v: { k: '6M4.dixh', h, d }
}, 'Convertir');
});
G._6X_add('6M4', 2, function () {
const X = Math.random() < 0.25 ? this.randInt(11, 20) * 100 : this.randInt(1001, 2099);
const ans = Math.ceil(X / 100), lo = (ans - 1) * 100 + 1, hi = ans * 100;
const rom = n => 'X'.repeat(Math.floor(n / 10)) + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n % 10];
return this._6mQ('6M4', 2, {
title: 'Retrouver le siècle',
statement: `**En quel siècle se situe l'année ${X} ?**\nRépondre par un nombre : par exemple, $5$ pour le Ve siècle.`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 5',
hint1: 'Le premier siècle va de l\'an 1 à l\'an 100, et chaque siècle dure 100 ans.',
hint2: `Cherche le premier multiple de 100 supérieur ou égal à ${X}.`,
solution: `Le siècle qui contient l'année ${X} va de ${lo} à ${hi}, et $${hi} = ${ans} \\times 100$.\nC'est le **${rom(ans)}e siècle**.`,
_v: { k: '6M4.sieclean', X }
}, 'Raisonner');
});
G._6X_origWeight('6M4', 2, 3);
G._6X_add('6M4', 2, function () {
const n = this.randInt(2, 5), c = this.randChoice([15, 20, 25, 30, 35, 40, 45]);
const x = this.randInt(65, 110);
const tot = n * c + x;
const nom = this.randChoice(PRENOMS);
return this._6mQ('6M4', 2, {
title: 'Durée totale de plusieurs activités',
statement: `Cette semaine, ${nom} a fait ${n} séances de révision de **${c} min** chacune et une longue séance de **${D(x)}**.\n**Combien de minutes a-t-${/^(Léa|Inès|Jade|Chloé|Lina|Zoé)$/.test(nom) ? 'elle' : 'il'} révisé en tout ?**`,
type: 'exact', answer: String(tot), placeholder: 'Ex : 150',
hint1: 'Convertis tout en minutes avant d\'additionner.',
hint2: '1 h = 60 min ; pour plusieurs séances identiques, on peut multiplier.',
solution: `**Étape 1 :** séances courtes : $${n} \\times ${c} = ${n * c}$ min.\n**Étape 2 :** ${D(x)} $= 60 + ${x - 60} = ${x}$ min.\n**Étape 3 :** $${n * c} + ${x} = ${tot}$ min.\nDurée totale : **${tot} minutes** (soit ${D(tot)}).`,
_v: { k: '6M4.seances', n, c, x }
}, 'Calculer');
});
G._6X_add('6M4', 2, function () {
const mois = this.randChoice(['janvier', 'mars', 'mai', 'octobre', 'décembre']);
const d1 = this.randInt(1, 15), d2 = this.randInt(d1 + 3, 31);
return this._6mQ('6M4', 2, {
title: 'Compter des jours sur un calendrier',
statement: `Une exposition ouvre le **${d1 === 1 ? '1er' : d1} ${mois}** au matin et ferme le **${d2} ${mois}** au matin.\n**Combien de jours s'écoulent entre l'ouverture et la fermeture ?**`,
type: 'exact', answer: String(d2 - d1), placeholder: 'Ex : 12',
hint1: 'Imagine un compteur qui avance d\'un jour chaque matin : combien de fois avance-t-il ?',
hint2: 'D\'un même moment d\'un jour au même moment du lendemain, il s\'écoule un jour : la durée est la différence des dates.',
solution: `Du ${d1 === 1 ? "1er" : d1} au ${d2} ${mois}, au même moment de la journée, il s'écoule $${d2} - ${d1} = ${d2 - d1}$ jours.\n*(Attention : on ne compte pas « les cases » du calendrier, ce qui donnerait ${d2 - d1 + 1}.)*\nRéponse : **${d2 - d1} jours**.`,
_v: { k: '6M4.calendrier', d1, d2 }
}, 'Raisonner');
});
G._6X_add('6M4', 3, function () {
const bis = Math.random() < 0.5;
const Y = bis ? this.randChoice([2024, 2028, 2032]) : this.randChoice([2025, 2026, 2027, 2029, 2030]);
const nf = bis ? 29 : 28;
let d1, d2, res;
do { d1 = this.randInt(8, 27); d2 = this.randInt(2, 19); res = nf - d1 + d2; } while (res === d1);
return this._6mQ('6M4', 3, {
title: 'Compter les jours autour de février',
statement: `L'année ${Y} ${bis ? 'est' : 'n\'est pas'} bissextile.\nCette année-là, **combien de jours s'écoulent du ${d1} février au ${d2} mars ?**`,
type: 'exact', answer: String(res), placeholder: 'Ex : 16',
hint1: 'Compte d\'abord les jours jusqu\'au dernier jour de février, puis ajoute les jours de mars.',
hint2: `Cherche le nombre de jours de février cette année-là, retire ${d1}, puis ajoute ${d2}.`,
solution: `**Étape 1 :** en ${Y}, février compte ${nf} jours. Du ${d1} au ${nf} février : $${nf} - ${d1} = ${nf - d1}$ jour${nf - d1 > 1 ? 's' : ''}.\n**Étape 2 :** on ajoute les ${d2} jours de mars : $${nf - d1} + ${d2} = ${res}$.\nIl s'écoule **${res} jours**.`,
_v: { k: '6M4.bissextile', bis, d1, d2 }
}, 'Modéliser');
});
G._6X_origWeight('6M4', 3, 3);
G._6X_add('6M4', 3, function () {
const stops = this.shuffle(['Gare', 'Mairie', 'Collège', 'Piscine', 'Marché', 'Hôpital', 'Stade', 'Musée']).slice(0, 5);
let times;
do {
times = [this.randInt(7 * 60 + 30, 17 * 60 + 40)];
for (let i = 1; i < 5; i++) times.push(times[i - 1] + this.randInt(4, 19));
} while (Math.floor(times[0] / 60) === Math.floor(times[4] / 60));
let i, j;
do { i = this.randInt(0, 3); j = this.randInt(i + 1, 4); } while (Math.floor(times[i] / 60) === Math.floor(times[j] / 60) || j - i < 2 || j - i === 4);
const rows = stops.map((st, k) => `\\text{${st}} & ${Math.floor(times[k] / 60)}\\text{ h }${String(times[k] % 60).padStart(2, '0')}`).join(' \\\\ \\hline ');
const table = `$$\\begin{array}{|l|c|}\\hline \\text{Arrêt} & \\text{Horaire} \\\\ \\hline ${rows} \\\\ \\hline \\end{array}$$`;
const hr = Math.ceil(times[i] / 60) * 60;
return this._6mQ('6M4', 3, {
title: "Lire une fiche d'horaires de bus",
statement: `Voici les horaires de passage d'un bus :\n${table}\n**Combien de minutes dure le trajet entre l'arrêt « ${stops[i]} » et l'arrêt « ${stops[j]} » ?**`,
type: 'exact', answer: String(times[j] - times[i]), placeholder: 'Ex : 23',
hint1: 'Repère les deux horaires dans le tableau, puis compte les minutes en passant par l\'heure ronde.',
hint2: 'Durée = horaire d\'arrivée − horaire de départ. Méthode du « saut » : on complète jusqu\'à l\'heure ronde, puis on ajoute les minutes restantes.',
solution: `Départ de « ${stops[i]} » à ${Hr(times[i])}, arrivée à « ${stops[j]} » à ${Hr(times[j])}.\n` +
`**Étape 1 :** de ${Hr(times[i])} à ${Hr(hr)} : ${hr - times[i]} min.\n**Étape 2 :** de ${Hr(hr)} à ${Hr(times[j])} : ${times[j] - hr} min.\n` +
`Total : $${hr - times[i]} + ${times[j] - hr} = ${times[j] - times[i]}$. Le trajet dure **${times[j] - times[i]} minutes**.`,
_v: { k: '6M4.bus', ti: times[i], tj: times[j] }
}, 'Calculer');
});
G._6X_add('6M4', 3, function () {
const n = this.randInt(3, 4), c = this.randChoice([40, 45, 50, 55]), r = this.randChoice([10, 15, 20]);
const s = 8 * 60 + this.randChoice([0, 5, 10, 15, 30]);
const e = s + n * c + r;
return this._6mQ('6M4', 3, {
title: "Problème d'emploi du temps",
statement: `Le matin, les cours commencent à **${Hr(s)}** et se terminent à **${Hr(e)}**. Il y a ${n} cours de même durée et une seule récréation de **${r} min**, sans autre pause.\n**Combien de minutes dure un cours ?**`,
type: 'exact', answer: String(c), placeholder: 'Ex : 55',
hint1: 'Calcule la durée totale de la matinée en minutes, retire la récréation, puis partage entre les cours.',
hint2: '1 h = 60 min. Durée = horaire de fin − horaire de début.',
solution: `**Étape 1 :** de ${Hr(s)} à ${Hr(e)}, il s'écoule ${D(e - s)}, soit $${e - s}$ min.\n**Étape 2 :** sans la récréation : $${e - s} - ${r} = ${n * c}$ min.\n**Étape 3 :** $${n * c} \\div ${n} = ${c}$.\nUn cours dure **${c} minutes**.`,
_v: { k: '6M4.edt', s, e, r, n }
}, 'Modéliser');
});
G._6X_add('6M4', 3, function () {
const st = this.randInt(9 * 3600, 11 * 3600);
const d = this.randInt(300, 1700);
const et = st + d;
const nom = this.randChoice(PRENOMS);
return this._6mQ('6M4', 3, {
title: 'Durée en secondes (chronométrage)',
statement: `Lors d'une course, ${nom} part à **${hms(st)}** et franchit la ligne d'arrivée à **${hms(et)}**.\n**Quelle est la durée de sa course, en secondes ?**`,
type: 'exact', answer: String(d), placeholder: 'Ex : 754',
hint1: 'Calcule l\'écart en minutes et secondes (en « empruntant » 60 s si besoin), puis convertis en secondes.',
hint2: '1 min = 60 s et 1 h = 60 min = 3 600 s.',
solution: `Écart entre les deux horaires : ${Math.floor(d / 60)} min ${d % 60} s.\n$$${Math.floor(d / 60)} \\times 60 + ${d % 60} = ${this._6tex(Math.floor(d / 60) * 60)} + ${d % 60} = ${this._6tex(d)}\\text{ s}$$\nLa course a duré **${this._6txt(d)} secondes**.`,
_v: { k: '6M4.chrono', st, et }
}, 'Calculer');
});
G._6X_origWeight('6M4', 4, 4);
G._6X_add('6M4', 4, function () {
const s = this.randInt(20 * 12, 23 * 12 + 9) * 5;
const a = Math.max(1440 + this.randInt(4 * 12, 9 * 12) * 5, s + 420);
const esc = this.randInt(4, 18) * 5;
const vol = a - s - esc;
const ville = vol < 420 ? 'Dakar' : vol < 480 ? 'Montréal' : vol < 600 ? 'Nairobi' : 'Bangkok';
return this._6mQ('6M4', 4, {
title: 'Voyage avec escale',
statement: `Un avion pour ${ville} décolle à **${Hr(s)}** et arrive à destination le lendemain à **${Hr(a)}** (horaires de Paris). Pendant le voyage, il fait une escale de **${D(esc)}** au sol.\n**Combien de minutes l'avion a-t-il passées en vol ?**`,
type: 'exact', answer: String(vol), placeholder: 'Ex : 425',
hint1: 'Calcule d\'abord la durée totale du voyage en passant par minuit, puis retire l\'escale.',
hint2: 'Une journée compte 24 h ; à minuit, on repasse à 0 h 00. 1 h = 60 min.',
solution: `**Étape 1 :** de ${Hr(s)} à minuit : ${1440 - s} min ; de minuit à ${Hr(a)} : ${a - 1440} min.\nDurée totale : $${1440 - s} + ${a - 1440} = ${a - s}$ min.\n**Étape 2 :** on retire l'escale : $${a - s} - ${esc} = ${vol}$.\nL'avion a volé **${vol} minutes** (soit ${D(vol)}).`,
_v: { k: '6M4.escale', s, a, esc }
}, 'Modéliser');
});
G._6X_add('6M4', 4, function () {
const F = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [5, 6], [1, 10], [1, 12]];
let f1, f2;
do { f1 = this.randChoice(F); f2 = this.randChoice(F); } while (f1 === f2 || (f1[0] === 1 && f2[0] === 1));
const m1 = 60 * f1[0] / f1[1], m2 = 60 * f2[0] / f2[1];
const fr = f => `\\frac{${f[0]}}{${f[1]}}`;
return this._6mQ('6M4', 4, {
title: "Fractions d'heure",
statement: `Un randonneur marche pendant $${fr(f1)}$ d'heure, fait une pause, puis marche encore pendant $${fr(f2)}$ d'heure.\n**Combien de minutes a-t-il marché en tout ?**`,
type: 'exact', answer: String(m1 + m2), placeholder: 'Ex : 50',
hint1: 'Convertis chaque fraction d\'heure en minutes, puis additionne.',
hint2: 'Une heure compte soixante minutes : prendre $\\frac{a}{b}$ d\'heure, c\'est diviser ce nombre de minutes par $b$, puis multiplier par $a$.',
solution: `**Étape 1 :** $${fr(f1)}$ h $= 60 \\div ${f1[1]} \\times ${f1[0]} = ${m1}$ min.\n**Étape 2 :** $${fr(f2)}$ h $= 60 \\div ${f2[1]} \\times ${f2[0]} = ${m2}$ min.\n**Étape 3 :** $${m1} + ${m2} = ${m1 + m2}$.\nIl a marché **${m1 + m2} minutes**.`,
_v: { k: '6M4.frach', f1, f2 }
}, 'Calculer');
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-08': ['6M1', '6M2', '6M3', '6M4', '5G6', '4G4']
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
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const procedures = (o) => {
const k = rnd(1, Math.min(3, o.justes.length));
return G._multiQuestion({
titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
indice: o.indice, indice2: o.indice2
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_crpeProcedures(o) { return procedures(o); }
});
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
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const arc = (S, A, B, R, c, lab, k = 1.75) => {
const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
};
const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const juger = (banque, tier) => G._crpeJuger(banque, tier);
const procedures = (o) => G._crpeProcedures(o);
const ordonner = (o) => G._crpeOrdonner(o);
const ELEVE_08 = [
{
consigne: 'On demande de convertir une aire en décimètres carrés.', texte: true, decimal: true, tirer: () => rnd(11, 99, [20, 30, 40, 50, 60, 70, 80, 90]) / pick([1, 10]), montre: (n) => r`$${nb(n)}$ m²`,
juste: { f: (n) => net(n * 100), t: 'Un carré de $1$ m de côté contient $10 \\times 10 = 100$ carrés de $1$ dm de côté.' },
regles: [
{ t: 'Il multiplie par 10, comme pour des longueurs.', f: (n) => net(n * 10), o: 'Il applique aux aires le tableau des longueurs. On peut construire au sol un mètre carré et le recouvrir de carrés de 1 dm de côté.' },
{ t: 'Il multiplie par 1 000, comme pour des volumes.', f: (n) => net(n * 1000), o: 'Il confond l\'aire et le volume. On lui fait dessiner l\'unité : un carré, et non un cube.' },
{ t: 'Il divise par 100 au lieu de multiplier.', f: (n) => net(n / 100), o: 'Le nombre 100 est juste, mais pas le sens. Avec une unité plus petite, il en faut davantage.' },
{ t: 'Il multiplie par 10 000 et obtient en fait des centimètres carrés.', f: (n) => net(n * 10000), o: 'Il se trompe d\'unité d\'arrivée. On lui fait placer les unités dans l\'ordre : m², dm², cm².' }
], piste: 'Par quel nombre l\'élève a-t-il multiplié, ou divisé ?'
},
{
consigne: 'On demande l\'aire d\'un triangle, en centimètres carrés.', texte: true, tirer: () => [rnd(3, 16), rnd(3, 16)], valide: ([b, h]) => b !== h, montre: ([b, h]) => r`base de $${b}$ cm, hauteur relative à cette base de $${h}$ cm`,
juste: { f: ([b, h]) => b * h / 2, t: 'Le triangle est la moitié d\'un parallélogramme de même base et de même hauteur.' },
regles: [
{ t: 'Il multiplie la base par la hauteur et oublie de diviser par 2.', f: ([b, h]) => b * h, o: 'Il calcule l\'aire du parallélogramme. On lui fait découper un rectangle le long d\'une diagonale.' },
{ t: 'Il additionne la base et la hauteur.', f: ([b, h]) => b + h, o: 'Il combine les longueurs comme pour un périmètre. On lui fait compter des carreaux.' },
{ t: 'Il additionne la base et la hauteur, puis divise par 2.', f: ([b, h]) => (b + h) / 2, o: 'Il a retenu la division par 2, mais pas le produit. Un triangle rectangle dessiné sur un quadrillage redonne du sens à la formule.' },
{ t: 'Il multiplie la base par la hauteur, puis multiplie par 2.', f: ([b, h]) => 2 * b * h, o: 'Il sait que le nombre 2 intervient, mais inverse son rôle. On compare le triangle au rectangle qui le contient : son aire est plus petite.' }
], piste: r`Comparez sa réponse au produit $b \times h$ et à la somme $b + h$.`
}
];
const AFFIRM_08 = {
titre: 'Grandeurs et mesures : juger des affirmations', sujet: 'Les longueurs sont données dans la même unité.', indice2: 'Comparez un carré de côté 4 et un rectangle de 1 sur 7. Pour les conversions, dessinez l\'unité.',
vrais: [
[r`Si l'on double toutes les longueurs d'un rectangle, son aire est multipliée par $4$.`, r`$2L \times 2l = 4 \times L \times l$.`],
[r`Si l'on triple toutes les arêtes d'un cube, son volume est multiplié par $27$.`, r`$(3a)^3 = 27a^3$.`],
[r`Un litre est le volume d'un cube de $10$ cm d'arête.`, r`$1$ L $= 1$ dm³, et $1$ dm $= 10$ cm.`],
[r`Deux triangles de même base et de même hauteur ont la même aire.`, r`L'aire ne dépend que de la base et de la hauteur : $\frac{b \times h}{2}$.`],
[r`Quand on enlève un petit carré dans un coin d'un rectangle, le périmètre ne change pas.`, r`Les deux côtés du carré enlevés sont remplacés par deux côtés de même longueur.`],
[r`$1$ m³ contient $1\,000$ L.`, r`$1$ m³ $= 10 \times 10 \times 10$ dm³ $= 1\,000$ dm³.`]
],
faux: [
[r`Deux figures de même périmètre ont toujours la même aire.`, r`Contre-exemple : un carré de côté $4$ et un rectangle de $1$ sur $7$ ont pour périmètre $16$, mais pour aires $16$ et $7$.`],
[r`Si l'on augmente le périmètre d'un rectangle, son aire augmente toujours.`, r`Contre-exemple : on passe d'un carré de côté $4$ (périmètre $16$, aire $16$) à un rectangle de $1$ sur $9$ (périmètre $20$, aire $9$).`],
[r`$1$ m² est égal à $100$ cm².`, r`$1$ m² $= 100 \times 100$ cm² $= 10\,000$ cm².`],
[r`Si l'on double le rayon d'un cylindre sans changer sa hauteur, son volume double.`, r`Le rayon est au carré dans la formule : le volume est multiplié par $4$.`],
[r`Pour calculer l'aire d'un parallélogramme, on multiplie les longueurs de deux côtés consécutifs.`, r`On multiplie un côté par la hauteur relative à ce côté. Cela ne marche avec deux côtés que pour un rectangle.`],
[r`$1{,}5$ h est égal à $1$ h $50$ min.`, r`$0{,}5$ h est une demi-heure : $1{,}5$ h $= 1$ h $30$ min.`]
]
};
const PREUVES_08 = [
{
titre: 'Ordonner une preuve : l\'aire d\'un triangle', sujet: r`$ABC$ est un triangle dont les angles en $B$ et en $C$ sont aigus. On veut démontrer que son aire est $\frac{BC \times AH}{2}$, où $H$ est le pied de la hauteur issue de $A$.`,
etapes: [
r`La hauteur $[AH]$ coupe le triangle $ABC$ en deux triangles rectangles, $ABH$ et $ACH$.`,
r`Chacun de ces triangles rectangles est la moitié d'un rectangle dont $[AH]$ est un côté : leurs aires sont $\frac{BH \times AH}{2}$ et $\frac{HC \times AH}{2}$.`,
r`On additionne ces deux aires : $\frac{BH \times AH}{2} + \frac{HC \times AH}{2}$.`,
r`On met $AH$ en facteur dans cette somme : $\frac{(BH + HC) \times AH}{2}$.`,
r`Comme $H$ est entre $B$ et $C$, la parenthèse vaut $BC$ : l'aire est $\frac{BC \times AH}{2}$.`
],
retenir: r`Si un des angles de la base est obtus, le pied de la hauteur est à l'extérieur : on soustrait les aires au lieu de les additionner.`
},
{
titre: 'Ordonner une preuve : l\'aire d\'un trapèze', sujet: r`Un trapèze a pour bases $a$ et $b$, et pour hauteur $h$. On veut démontrer que son aire est $\frac{(a + b) \times h}{2}$.`,
etapes: [
r`On trace un second trapèze, superposable au premier, et on le retourne d'un demi-tour.`,
r`On accole ces deux trapèzes le long d'un côté non parallèle : on obtient un parallélogramme.`,
r`La base de ce parallélogramme mesure $a + b$, et sa hauteur est celle du trapèze, $h$.`,
r`Son aire est donc $(a + b) \times h$.`,
r`Le trapèze occupe la moitié de cette aire : $\frac{(a + b) \times h}{2}$.`
],
retenir: r`Doubler une figure pour en obtenir une plus simple : la même idée explique l'aire du triangle.`
},
{
titre: 'Ordonner une preuve : agrandir un cylindre', sujet: r`On multiplie par $k$ le rayon $r$ et la hauteur $h$ d'un cylindre. On veut démontrer que son volume est multiplié par $k^3$.`,
etapes: [
r`Le volume du cylindre de départ est $V = \pi \times r^2 \times h$.`,
r`Après l'agrandissement, le rayon mesure $kr$ et la hauteur $kh$.`,
r`On remplace par ces deux longueurs dans la formule : $V' = \pi \times (kr)^2 \times kh$.`,
r`On développe le carré : $V' = \pi \times k^2 \times r^2 \times k \times h$.`,
r`On regroupe les facteurs $k$ : $V' = k^3 \times \pi \times r^2 \times h = k^3 \times V$.`
],
retenir: r`Un volume est un produit de trois longueurs, chacune multipliée par $k$ : d'où $k^3$. Une aire est multipliée par $k^2$.`
}
];
const paralleloInutile = () => {
let b, h, k, d; do { b = rnd(6, 14); h = rnd(3, 8); k = h + rnd(1, 3); d = Math.sqrt(k * k - h * h); } while (d > b - 1.5 || k === b);
const z = Math.min(210 / (b + d), 15), y0 = 24, y1 = y0 + h * z, x0 = 60;
const A = [x0, y1], B = [x0 + b * z, y1], D = [x0 + d * z, y0], E = [x0 + (b + d) * z, y0];
return exo({
title: 'Aire d\'un parallélogramme : trier les données', skill: 'Choisir les longueurs utiles', statement: `Les longueurs sont en centimètres.${svg(330, f1(y1 + 30), `Parallélogramme. Le côté horizontal mesure ${b}, le côté oblique mesure ${k}, et la hauteur relative au côté horizontal mesure ${h}.`, po([A, B, E, D], C.t, C.b, 0.13, 2) + ln(D[0], D[1], D[0], y1, C.r, 1.8, '5 4') + droit([D[0], y1], D, B) + tx((A[0] + B[0]) / 2, y1 + 19, b) + tx((B[0] + E[0]) / 2 + 9, (y0 + y1) / 2 + 5, k, C.t, 'start') + tx(D[0] + 7, (y0 + y1) / 2 + 5, h, C.r, 'start'))}**Quelle est l'aire du parallélogramme, en cm² ?**`,
answer: String(b * h), placeholder: 'En cm²', hint1: 'Une des trois longueurs ne sert pas.', hint2: 'On multiplie un côté par la hauteur relative à ce côté : les deux segments sont perpendiculaires.',
solution: r`La hauteur de $${h}$ cm est perpendiculaire au côté de $${b}$ cm : l'aire est $${b} \times ${h} = ${b * h}$ cm².

Le côté oblique, $${k}$ cm, sert pour le périmètre, pas pour l'aire. En déplaçant le triangle de gauche vers la droite, on obtient un rectangle de $${b}$ cm sur $${h}$ cm.`
});
};
const triangleInutile = () => {
const [h, p, c] = pick([[8, 6, 10], [12, 5, 13], [12, 9, 15], [15, 8, 17], [6, 8, 10], [24, 7, 25], [4, 3, 5]]); let q; do { q = rnd(2, 20); } while (q === p || (p + q) * h % 2); const e = Math.sqrt(h * h + q * q), b = p + q, z = Math.min(230 / b, 150 / h), x0 = 40, y0 = 22, y1 = y0 + h * z, H = [x0 + p * z, y1], A = [x0 + p * z, y0], B = [x0, y1], D = [x0 + b * z, y1], ee = Math.round(e * 10) / 10;
return exo({
title: 'Aire d\'un triangle : trier les données', skill: 'Repérer une base et sa hauteur', statement: `Les longueurs sont en centimètres. Le segment en pointillés est une hauteur du triangle.${svg(330, f1(y1 + 30), `Triangle. Le côté horizontal mesure ${b}. Les deux autres côtés mesurent ${c} et ${Number.isInteger(e) ? '' : 'environ '}${fig(ee)}. La hauteur relative au côté horizontal mesure ${h}.`, po([B, D, A], C.t, C.b, 0.13, 2) + ln(A[0], A[1], H[0], H[1], C.r, 1.8, '5 4') + droit(H, A, D, 9) + tx((B[0] + D[0]) / 2, y1 + 19, b) + tx((A[0] + B[0]) / 2 - 8, (y0 + y1) / 2 - 2, c, C.t, 'end') + tx((A[0] + D[0]) / 2 + 8, (y0 + y1) / 2 - 2, (Number.isInteger(e) ? '' : '≈ ') + fig(ee), C.t, 'start') + tx(H[0] + 6, y1 - h * z * 0.3, h, C.r, 'start'))}**Quelle est l'aire du triangle, en cm² ?**`,
answer: String(b * h / 2), placeholder: 'En cm²', hint1: 'Quel côté est perpendiculaire à la hauteur tracée ?', hint2: r`L'aire d'un triangle est $\dfrac{\text{base} \times \text{hauteur}}{2}$.`,
solution: r`La hauteur de $${h}$ cm est relative au côté de $${b}$ cm. L'aire est $${frac(r`${b} \times ${h}`, 2)} = ${b * h / 2}$ cm².

Les longueurs $${c}$ cm et $${nb(ee)}$ cm ne servent pas ici : elles seraient utiles pour le périmètre.`
});
};
const petitesFigures = () => {
const k = rnd(2, 6), a = rnd(2, 6), v = rnd(0, 1);
return exo({
title: 'Combien de petites figures dans la grande ?', skill: 'Relier rapport des longueurs, des aires et des volumes', statement: v ? r`On remplit une boîte cubique de $${a * k}$ cm d'arête avec des petits cubes de $${a}$ cm d'arête.

**Combien en faut-il, au maximum ?**` : r`On recouvre un carré de $${a * k}$ cm de côté avec des carreaux carrés de $${a}$ cm de côté.

**Combien en faut-il ?**`, answer: String(v ? k ** 3 : k ** 2), placeholder: 'Un entier', hint1: 'Combien en met-on le long d\'un côté ?', hint2: v ? 'Comptez les cubes d\'une rangée, puis d\'une couche, puis de toute la boîte.' : 'Comptez les carreaux d\'une rangée, puis le nombre de rangées.',
solution: v ? r`Le long d'une arête, on place $${a * k} \div ${a} = ${k}$ cubes. Une couche en contient $${k} \times ${k} = ${k * k}$, et il y a $${k}$ couches : $${k}^3 = ${k ** 3}$ cubes.

**À retenir.** L'arête est $${k}$ fois plus grande, mais le volume est $${k}^3$ fois plus grand.` : r`Le long d'un côté, on place $${a * k} \div ${a} = ${k}$ carreaux. Il y a $${k}$ rangées : $${k}^2 = ${k * k}$ carreaux.

**À retenir.** Le côté est $${k}$ fois plus grand, mais l'aire est $${k}^2$ fois plus grande.`
});
};
const escalierPerimetre = () => {
const n = rnd(3, 5); let L, H, xs, ys; do { xs = Array.from({ length: n }, () => rnd(1, 4)); ys = Array.from({ length: n }, () => rnd(1, 3)); L = xs.reduce((a, b) => a + b); H = ys.reduce((a, b) => a + b); } while (L === H || H > 10 || H < 4); const z = Math.min(200 / L, 120 / H), x0 = 50, y1 = 18 + H * z, P = [[x0, y1], [x0, y1 - H * z]]; let x = 0, y = H; xs.forEach((d, i) => { x += d; P.push([x0 + x * z, y1 - y * z]); y -= ys[i]; if (i < n - 1) P.push([x0 + x * z, y1 - y * z]); }); P.push([x0 + L * z, y1]);
return exo({
title: 'Périmètre d\'une figure en escalier', skill: 'Raisonner sur un périmètre sans toutes les mesures', statement: `Tous les angles de la figure sont droits. Les longueurs sont en centimètres.${svg(300, f1(y1 + 30), `Figure en forme d’escalier qui descend vers la droite, avec ${n} marches. Le côté du bas mesure ${L}, le côté de gauche mesure ${H}. Les autres longueurs ne sont pas données.`, po(P, C.t, C.v, 0.14, 2) + tx(x0 + L * z / 2, y1 + 20, L) + tx(x0 - 9, y1 - H * z / 2 + 5, H, C.t, 'end'))}**Quel est le périmètre de la figure, en centimètres ?**`,
answer: String(2 * (L + H)), placeholder: 'En cm', hint1: 'Quelle est la longueur totale des morceaux horizontaux du haut ?', hint2: 'Déplacez les marches vers le haut et vers la droite : quelle figure simple obtient-on ?',
solution: r`Les morceaux horizontaux du haut ont pour somme la longueur du bas, $${L}$ cm. Les morceaux verticaux de droite ont pour somme la hauteur de gauche, $${H}$ cm.

Le périmètre est donc celui d'un rectangle : $2 \times (${L} + ${H}) = ${2 * (L + H)}$ cm. En revanche, l'aire est plus petite que celle du rectangle.`
});
};
const proceduresL = () => {
let a, b, c, d; do { a = rnd(7, 14); b = rnd(6, 11); c = rnd(2, a - 2); d = rnd(2, b - 2); } while (a === b || c === d || a - c === c || b - d === d || a - c === d || c === b || b - d === c);
const z = Math.min(200 / a, 130 / b), x0 = 50, y0 = 26, P = [[0, 0], [a - c, 0], [a - c, d], [a, d], [a, b], [0, b]].map(([x, y]) => [x0 + x * z, y0 + y * z]);
return procedures({
titre: 'Aire d\'une figure en L : comparer des procédures', sujet: `Tous les angles sont droits, les longueurs sont en centimètres. Des élèves cherchent l'aire de la figure.${svg(310, f1(y0 + b * z + 30), `Figure en forme de L : un rectangle de largeur ${a} et de hauteur ${b}, auquel il manque, en haut à droite, un rectangle de largeur ${c} et de hauteur ${d}.`, po(P, C.t, C.b, 0.14, 2) + po([P[1], [P[3][0], y0], P[3], P[2]], C.m, 'none', 0, 1) + tx(x0 + a * z / 2, y0 + b * z + 19, a) + tx(x0 - 9, y0 + b * z / 2 + 5, b, C.t, 'end') + tx(x0 + (a - c / 2) * z, y0 - 8, c, C.m) + tx(x0 + a * z + 9, y0 + d * z / 2 + 5, d, C.m, 'start'))}`,
justes: [[r`$${a} \times ${b} - ${c} \times ${d}$`, 'Le grand rectangle moins le rectangle manquant.'], [r`$${a - c} \times ${b} + ${c} \times ${b - d}$`, r`Un découpage vertical : une colonne de $${a - c}$ sur $${b}$, puis un rectangle de $${c}$ sur $${b - d}$.`], [r`$${a - c} \times ${d} + ${a} \times ${b - d}$`, r`Un découpage horizontal : un rectangle de $${a - c}$ sur $${d}$, posé sur un rectangle de $${a}$ sur $${b - d}$.`]],
fausses: [[r`$${a} \times ${b} + ${c} \times ${d}$`, 'Le rectangle manquant est ajouté au lieu d\'être retiré.'], [r`$2 \times (${a} + ${b})$`, 'Ce calcul donne le périmètre de la figure, et non son aire.'], [r`$${a - c} \times ${b} + ${a} \times ${b - d}$`, r`Les deux rectangles se chevauchent : la partie de $${a - c}$ sur $${b - d}$ est comptée deux fois.`], [r`$${a - c} \times ${d} + ${c} \times ${b - d}$`, r`Il manque le rectangle de $${a - c}$ sur $${b - d}$, en bas à gauche.`]].filter(([t]) => !t.startsWith('$2 \\times (') || 2 * (a + b) !== a * b - c * d),
indice: 'Dessinez le découpage qui correspond à chaque calcul.', indice2: r`Le rectangle complet mesure $${a}$ cm sur $${b}$ cm. Les morceaux ne doivent ni se chevaucher ni laisser de vide.`
});
};
const aireVersPerimetre = () => {
const n = rnd(2, 6), c = rnd(3, 12), A = n * c * c, P = 2 * (n + 1) * c, inv = rnd(0, 1);
return exo({
title: inv ? 'Du périmètre à l\'aire d\'un assemblage de carrés' : 'De l\'aire au périmètre d\'un assemblage de carrés', skill: 'Passer par la longueur d\'un côté', statement: r`On aligne $${n}$ carrés identiques, côte à côte. Ils forment un rectangle ${inv ? r`de $${P}$ cm de périmètre` : r`d'aire $${A}$ cm²`}.

**${inv ? 'Quelle est l\'aire du rectangle, en cm² ?' : 'Quel est le périmètre du rectangle, en cm ?'}**`, answer: String(inv ? A : P), placeholder: inv ? 'En cm²' : 'En cm',
hint1: 'Cherchez d\'abord le côté d\'un carré. Un croquis aide.', hint2: inv ? r`Sur le tour du rectangle, combien de côtés de carrés compte-t-on ?` : r`Quelle est l'aire d'un seul carré ? Et son côté ?`,
solution: inv ? r`Le tour du rectangle est formé de $${n} + ${n} + 2 = ${2 * n + 2}$ côtés de carrés. Un côté mesure $${P} \div ${2 * n + 2} = ${c}$ cm.

L'aire est $${n} \times ${c}^2 = ${A}$ cm².` : r`Un carré a pour aire $${A} \div ${n} = ${c * c}$ cm², donc son côté mesure $${c}$ cm.

Le tour du rectangle est formé de $${2 * n + 2}$ côtés de carrés : $${2 * n + 2} \times ${c} = ${P}$ cm.

**Attention.** On ne multiplie pas par $${n}$ le périmètre d'un carré : les côtés intérieurs ne font pas partie du contour.`
});
};
const aireDifference = () => {
const [m, c] = pick([[0, 2 * rnd(3, 12)], [1, 2 * rnd(3, 12)], [2, rnd(4, 15)]]), x = 50, y = 12, q = x + 140, s = y + 140;
const F = [
['un disque qui touche les quatre côtés', `<circle cx="120" cy="82" r="70" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Le disque a pour rayon $${c / 2}$ cm : son aire est $\pi \times ${c / 2}^2 = ${c * c / 4}\pi$ cm².`, c * c / 4],
['deux demi-disques dont les diamètres sont le côté de gauche et le côté de droite', `<path d="M ${x} ${y} A 70 70 0 0 1 ${x} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/><path d="M ${q} ${y} A 70 70 0 0 0 ${q} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Les deux demi-disques forment un disque de rayon $${c / 2}$ cm : leur aire totale est $${c * c / 4}\pi$ cm².`, c * c / 4],
['un quart de disque dont le centre est un sommet et dont le rayon est le côté du carré', `<path d="M ${x} ${s} L ${x} ${y} A 140 140 0 0 1 ${q} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Le quart de disque a pour rayon $${c}$ cm : son aire est $\pi \times ${c}^2 \div 4 = ${nb(c * c / 4)}\pi$ cm².`, c * c / 4]
][m];
const w = c * c - F[3] * Math.PI;
if (Math.abs(w * 10 % 1 - 0.5) < 0.03) return aireDifference();
return exo({
title: 'Aire par différence avec un disque', skill: 'Décomposer une figure pour calculer une aire', statement: `La figure est un carré de $${c}$ cm de côté, dont on a retiré ${F[0]}. La partie restante est coloriée.${svg(240, 176, `Carré de côté ${c} cm, colorié, dont on a retiré ${F[0]}.`, po([[x, y], [q, y], [q, s], [x, s]], C.t, C.b, 0.3, 2) + F[1] + tx(120, 170, `${c} cm`))}**Quelle est l'aire de la partie coloriée, en cm² ?** *(arrondir au dixième)*`,
answer: rep(Math.round(w * 10) / 10), placeholder: 'Arrondie au dixième', hint1: 'Calculez l\'aire du carré, puis l\'aire de la partie retirée.', hint2: r`L'aire d'un disque de rayon $r$ est $\pi r^2$. Gardez $\pi$ dans les calculs et n'arrondissez qu'à la fin.`,
solution: r`Le carré a pour aire $${c}^2 = ${c * c}$ cm². ${F[2]}

Partie coloriée : $${c * c} - ${nb(F[3])}\pi \approx ${nb(Math.round(w * 10) / 10)}$ cm².

**Contrôle.** La partie retirée occupe environ $79\,\%$ du carré : il doit en rester un peu plus d'un cinquième.`
});
};
const maquette = () => {
const e = pick([20, 25, 50, 100, 200]), v = rnd(0, 1); let a, res;
if (v) { do { a = rnd(1, 60) * 10 * pick([1, 5, 10]); res = a * 1e6 / e ** 3; } while (res < 1 || res > 9999 || Math.abs(res * 10 - Math.round(res * 10)) > 1e-9); } else { do { a = rnd(12, 480); res = a * 1e4 / e ** 2; } while (res < 1 || Math.abs(res * 10 - Math.round(res * 10)) > 1e-9); }
return exo({
title: 'Aires et volumes sur une maquette', skill: 'Utiliser une échelle pour une aire ou un volume', statement: r`La maquette d'une école est à l'échelle $${frac(1, e)}$. ${v ? r`Le gymnase réel a un volume de $${nb(a)}$ m³.

**Quel est le volume du gymnase sur la maquette, en cm³ ?**` : r`La cour réelle a une aire de $${nb(a)}$ m².

**Quelle est l'aire de la cour sur la maquette, en cm² ?**`}`, answer: rep(res), placeholder: v ? 'En cm³' : 'En cm²',
hint1: r`Les longueurs sont divisées par $${e}$. Par combien ${v ? 'les volumes' : 'les aires'} sont-${v ? 'ils' : 'elles'} divisé${v ? 's' : 'es'} ?`, hint2: v ? r`Divisez par $${e}^3$ et utilisez $1$ m³ $= 1\,000\,000$ cm³.` : r`Divisez par $${e}^2$ et utilisez $1$ m² $= 10\,000$ cm².`,
solution: v ? r`Le volume réel est $${nb(a)} \times 1\,000\,000 = ${nb(a * 1e6)}$ cm³. Les volumes sont divisés par $${e}^3 = ${nb(e ** 3)}$.

Sur la maquette : $${nb(a * 1e6)} \div ${nb(e ** 3)} = ${nb(res)}$ cm³.` : r`L'aire réelle est $${nb(a)} \times 10\,000 = ${nb(a * 1e4)}$ cm². Les aires sont divisées par $${e}^2 = ${nb(e ** 2)}$.

Sur la maquette : $${nb(a * 1e4)} \div ${nb(e ** 2)} = ${nb(res)}$ cm².

**Attention.** Diviser l'aire par $${e}$ serait une erreur : c'est la longueur **et** la largeur qui sont divisées par $${e}$.`
});
};
const boiteDecoupee = () => {
let a, b, c, V; do { a = 5 * rnd(5, 12); b = 5 * rnd(4, 10); c = pick([4, 5, 6, 8, 10]); V = (a - 2 * c) * (b - 2 * c) * c; } while (a <= b || b - 2 * c < 5);
return exo({
title: 'Boîte fabriquée avec une plaque', skill: 'Modéliser un patron et convertir un volume', statement: r`Dans une plaque rectangulaire de $${a}$ cm sur $${b}$ cm, on découpe un carré de $${c}$ cm de côté à chaque coin. On relève ensuite les bords pour former une boîte sans couvercle.

**Quelle est la contenance de cette boîte, en litres ?** *(valeur exacte)*`, answer: rep(V / 1000), placeholder: 'En litres',
hint1: 'Faites un croquis de la plaque. Quelles sont les dimensions du fond de la boîte ?', hint2: r`On enlève $${c}$ cm **de chaque côté**. La hauteur de la boîte est $${c}$ cm, et $1$ L $= 1\,000$ cm³.`,
solution: r`Le fond mesure $${a} - 2 \times ${c} = ${a - 2 * c}$ cm sur $${b} - 2 \times ${c} = ${b - 2 * c}$ cm. La hauteur est $${c}$ cm.

Volume : $${a - 2 * c} \times ${b - 2 * c} \times ${c} = ${nb(V)}$ cm³, soit $${nb(V / 1000)}$ L.`
});
};
const transvaser = () => {
let r1, r2, h, H; do { r1 = rnd(2, 12); r2 = rnd(3, 15); h = rnd(4, 30); H = h * r1 * r1 / r2 / r2; } while (r1 === r2 || Math.abs(H * 10 - Math.round(H * 10)) > 1e-9 || H < 1 || H > 60);
return exo({
title: 'Transvaser l\'eau d\'un cylindre dans un autre', skill: 'Écrire l\'égalité de deux volumes', statement: r`Un vase cylindrique de $${r1}$ cm de rayon contient de l'eau sur une hauteur de $${h}$ cm. On verse toute cette eau dans un autre vase cylindrique, vide, de $${r2}$ cm de rayon. Elle ne déborde pas.

**Quelle hauteur l'eau atteint-elle, en centimètres ?**`, answer: rep(H), placeholder: 'En cm',
hint1: 'Qu\'est-ce qui ne change pas quand on transvase l\'eau ?', hint2: r`Écrivez $\pi \times ${r1}^2 \times ${h} = \pi \times ${r2}^2 \times h$ : le nombre $\pi$ se simplifie.`,
solution: r`Le volume d'eau est le même : $\pi \times ${r1}^2 \times ${h} = \pi \times ${r2}^2 \times h$.

On simplifie par $\pi$ : $${nb(r1 * r1 * h)} = ${r2 * r2}h$, donc $h = ${nb(H)}$ cm.

**Contrôle.** Le second vase est plus ${r2 > r1 ? 'large' : 'étroit'} : le niveau est ${r2 > r1 ? 'plus bas' : 'plus haut'}. La hauteur est multipliée par le **carré** du rapport des rayons.`
});
};
const tour = () => {
let al, d, h; do { al = rnd(20, 38); d = 5 * rnd(3, 16); h = d * Math.tan(al * Math.PI / 180) / (1 - Math.tan(al * Math.PI / 180)); } while (Math.abs(h % 1 - 0.5) < 0.06 || h > 120 || h < 8);
const t = Math.tan(al * Math.PI / 180), H = 110, X = 296, B = [X - H, 130], A = [X - H / t < 18 ? 18 : X - H / t, 130], S = [X, 20], P = [X, 130], v = Math.round(h);
return exo({
title: 'Hauteur d\'une tour vue sous deux angles', skill: 'Mettre en équation un problème de trigonométrie', statement: `Depuis le point $A$, on voit le sommet $S$ d'une tour sous un angle de $${al}°$. On avance de $${d}$ m vers la tour, jusqu'au point $B$ : on le voit alors sous un angle de $45°$. La figure n'est pas à l'échelle.${svg(330, 158, `Tour verticale PS, avec P à son pied. Les points A, B et P sont alignés sur le sol. L’angle PAS mesure ${al} degrés, l’angle PBS mesure 45 degrés, et AB mesure ${d} m.`, ln(8, 130, 320, 130, C.m) + ln(...P, ...S, C.r, 3) + ln(...A, ...S, C.b) + ln(...B, ...S, C.b) + droit(P, S, A, 9) + arc(A, P, S, 26, C.b, `${al}°`, 1.7) + arc(B, P, S, 20, C.b, '45°', 1.8) + tx(A[0], 148, 'A') + tx(B[0], 148, 'B') + tx(P[0], 148, 'P') + tx(S[0] + 11, 22, 'S') + tx((A[0] + B[0]) / 2, 148, `${d} m`, C.t, 'middle', 13))}**Quelle est la hauteur de la tour, arrondie au mètre ?**`,
answer: String(v), placeholder: 'En mètres, arrondie à l\'unité', hint1: r`Que peut-on dire du triangle $PBS$ ? Comparez $PB$ et $PS$.`, hint2: r`Notez $h$ la hauteur. Alors $PA = ${d} + h$, et $\tan(${al}°) = \dfrac{h}{${d} + h}$.`,
solution: r`Le triangle $PBS$ est rectangle en $P$ avec un angle de $45°$ : il est isocèle, donc $PB = PS = h$.

Dans le triangle $PAS$, rectangle en $P$ : $\tan(${al}°) = \dfrac{h}{${d} + h}$, donc $h = (${d} + h)\tan(${al}°)$.

On isole $h$ : $h(1 - \tan(${al}°)) = ${d}\tan(${al}°)$, donc $h = \dfrac{${d}\tan(${al}°)}{1 - \tan(${al}°)} \approx ${v}$ m.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-08'(tier) {
return tire(tier, {
1: [paralleloInutile, petitesFigures, escalierPerimetre], 2: [triangleInutile, proceduresL, () => prevoir(ELEVE_08)],
3: [aireVersPerimetre, aireDifference, () => analyser(ELEVE_08), () => juger(AFFIRM_08, 3), () => ordonner(pick(PREUVES_08))], 4: [maquette, boiteDecoupee, transvaser, () => juger(AFFIRM_08, 4), () => ordonner(pick(PREUVES_08))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-08"] = "af9d8d";
