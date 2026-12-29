// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G6(tier = 1, mastery = 0) {
return this._h5_run('5G6', tier, mastery);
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
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G6() {
const r = rnd(3, 6), h = rnd(4, 12), d = 2 * r;
const cas = rnd(1, 3);
return {
type: 'relations', sujet: 'volume d\'un cylindre', intro: `Un cylindre a pour hauteur $${h}$ cm et pour base un disque de diamètre $${d}$ cm. ${nom()} calcule son volume.`, fausse: cas, v: { r, B: Math.PI * r * r, V: Math.PI * r * r * h },
lignes: cas === 3 ? [`$r = ${d} \\div 2 = ${r}$`, { t: `L'aire de la base est $B = \\pi \\times ${r}^2 = ${r * r}\\pi$.`, c: `B = ${r * r}\\pi` }, { t: `Il y a deux bases, donc $V = 2 \\times ${r * r}\\pi \\times ${h} = ${2 * r * r * h}\\pi$ cm³`, c: `V = ${2 * r * r * h}\\pi` }] : cas === 2
? [`$r = ${d} \\div 2 = ${r}$`, { t: `L'aire de la base est $B = \\pi \\times ${r}^2 = ${2 * r}\\pi$.`, c: `B = ${2 * r}\\pi` }, { t: `$V = ${2 * r}\\pi \\times ${h} = ${2 * r * h}\\pi$ cm³`, c: `V = ${2 * r * h}\\pi` }]
: [{ t: `Le disque de base a pour rayon $r = ${d}$.`, c: `r = ${d}` }, { t: `L'aire de la base est $B = \\pi \\times ${d}^2 = ${d * d}\\pi$.`, c: `B = ${d * d}\\pi` }, { t: `$V = ${d * d}\\pi \\times ${h} = ${d * d * h}\\pi$ cm³`, c: `V = ${d * d * h}\\pi` }],
pourquoi: cas === 3 ? 'Le volume est l\'aire d\'**une** base multipliée par la hauteur : on empile des couches identiques.' : cas === 2 ? `$${r}^2 = ${r} \\times ${r} = ${r * r}$, et non $${r} \\times 2$.` : `L'énoncé donne le diamètre. Le **rayon** en est la moitié : $${d} \\div 2 = ${r}$ cm.`,
correction: `$B = \\pi \\times ${r}^2 = ${r * r}\\pi$ cm² et $V = ${r * r}\\pi \\times ${h} = ${r * r * h}\\pi$ cm³.`,
demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: r * r * h, cible: `${r}*${r}*${h}`,
indice: 'Refais le calcul sans regarder ce travail : le rayon, puis l\'aire de la base, puis le volume.', indice2: 'L\'aire d\'un disque est $\\pi \\times r \\times r$. Le volume est l\'aire de la base multipliée par la hauteur.'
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
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const ellipse = G.atelierFigures.ellipse;
const fleche = G.atelierFigures.fleche;
const cote = G.atelierFigures.cote;
const droit = G.atelierFigures.droit;
const range = (n) => [...Array(n).keys()], N = (x) => Math.round(x * 10) / 10, PT = { d: '5 4', w: 1.5, c: C.gris };
const cm = (x) => `${txt(x)} cm`, demi = (x) => Math.abs(x * 2 - Math.round(x * 2)) < 1e-9;
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [4.5, 6, 7.5], [7.5, 10, 12.5]];
const tri = (choix) => { const [a, b, c] = TRI[pick(choix)]; return pick([[a, b, c], [b, a, c]]); };
const prisme = (P, v, plein) => {
const n = P.length, S = (i) => (i + 1) % n, Q = P.map((p) => [p[0] + v[0], p[1] + v[1]]), t = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
const s = Math.sign(P.reduce((x, p, i) => x + p[0] * P[S(i)][1] - P[S(i)][0] * p[1], 0));
const vu = P.map((p, i) => s * ((P[S(i)][1] - p[1]) * v[0] - (P[S(i)][0] - p[0]) * v[1]) > 1e-6), lat = (i) => vu[i] || vu[(i + n - 1) % n], I = range(n);
return I.map((i) => (vu[i] ? '' : t(Q[i], Q[S(i)], PT)) + (lat(i) ? '' : t(P[i], Q[i], PT))).join('') + polygone(P, plein ? { fond: C.bleu, f: 0.22 } : {}) + I.map((i) => (vu[i] ? t(Q[i], Q[S(i)]) : '') + (lat(i) ? t(P[i], Q[i]) : '')).join('');
};
const arc = (x, y, a, s, o = {}) => `<path d="M ${N(x - a)} ${N(y)} A ${N(a)} ${N(a * 0.28)} 0 0${s} ${N(x + a)} ${N(y)}" fill="none" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const cyl = (x, y, a, h, eau) => (eau ? rect(x - a, y + h - eau, 2 * a, eau, { fond: C.bleu, f: 0.2, w: 0 }) + ellipse(x, y + h - eau, a, a * 0.28, { fond: C.bleu, f: 0.35, w: 1.2, c: C.bleu }) : '')
+ arc(x, y + h, a, 1, PT) + arc(x, y + h, a, 0) + L(x, y + h + a * 0.28, x, y + h + a * 0.28, { w: 0.1 }) + ellipse(x, y, a, a * 0.28, eau ? {} : { fond: C.bleu, f: 0.22 }) + L(x - a, y, x - a, y + h) + L(x + a, y, x + a, y + h);
const couche = ([a, b, c], h, s, plein) => {
const k = Math.min(112 / a, 92 / b), W = Math.max(64, a * k), H = Math.max(66, b * k), v = [s * 56, -Math.min(34, H * 50 / W)], x = (t) => (s > 0 ? t : -t);
const P = [[0, 0], [x(W), 0], [x(W), -H]];
return prisme(P, v, plein) + droit(P[1], P[0], P[2]) + T(x(W / 2), 19, cm(a)) + T(x(W + 64), -H / 2 + v[1] + 5, cm(b), { a: s > 0 ? 'start' : 'end' }) + cote(P[0], P[2], cm(c), P[1]) + T(x(W + 34), 8, cm(h), { a: s > 0 ? 'start' : 'end' });
};
const debout = ([a, b, c], h, s, plein) => {
const x = (t) => (s > 0 ? t : -t), H = Math.min(120, Math.max(62, 40 + 4 * h)), P = [[0, 0], [x(96), 0], [x(168), -42]];
return prisme(P, [0, H], plein) + T(x(48), 20, cm(a)) + T(x(132), 8, cm(b)) + cote(P[0], P[2], cm(c), P[1]) + T(x(176), H / 2 - 38, cm(h), { a: s > 0 ? 'start' : 'end' });
};
const MAISON = [[0, 0], [104, 0], [104, -52], [52, -92], [0, -52]];
const maison = (w, m, h, plein) => prisme(MAISON, [56, -34], plein) + T(52, 19, cm(w)) + T(-8, -21, cm(m), { a: 'end' }) + T(140, 6, cm(h), { a: 'start' });
const EN_L = (W, H, w, y, h, plein) => prisme([[0, 0], [150, 0], [150, -40], [62, -40], [62, -110], [0, -110]], [44, -28], plein) + L(62, -110, 150, -110, PT) + L(150, -110, 150, -40, PT)
+ T(75, 19, cm(W)) + T(-8, -50, cm(H), { a: 'end' }) + T(130, -116, cm(w)) + T(156, -84, cm(y), { a: 'start' }) + T(178, -4, cm(h), { a: 'start' });
const patron = (P, h, i, j) => {
const n = P.length, l = P.map((p, k) => Math.hypot(P[(k + 1) % n][0] - p[0], P[(k + 1) % n][1] - p[1])), X = [0];
l.forEach((v) => X.push(X[X.length - 1] + v));
const pose = (k, bas) => { const A = P[k], e = [(P[(k + 1) % n][0] - A[0]) / l[k], (P[(k + 1) % n][1] - A[1]) / l[k]]; return P.map((q) => { const d = [q[0] - A[0], q[1] - A[1]], u = Math.abs(d[0] * e[1] - d[1] * e[0]); return [X[k] + d[0] * e[0] + d[1] * e[1], bas ? h + u : -u]; }); };
const haut = pose(i), bas = pose(j, true);
return { X, haut, bas, d: polygone(haut, { fond: C.bleu, f: 0.22 }) + polygone(bas, { fond: C.bleu, f: 0.22 }) + rect(0, 0, X[n], h) + range(n - 1).map((k) => L(X[k + 1], 0, X[k + 1], h, { d: '6 4', w: 1.6 })).join('') };
};
const trois = (p, q, r) => { const x = (p * p + r * r - q * q) / (2 * p); return [[0, 0], [p, 0], [x, Math.sqrt(r * r - x * x)]]; };
const regulier = (n, c) => range(n).map((k) => { const R = c / 2 / Math.sin(Math.PI / n), t = 2 * Math.PI * k / n; return [R * Math.cos(t), R * Math.sin(t)]; });
const SOLIDES = [
{ a: /pyramide/i, m: 'Une pyramide n\'a qu\'une base, et ses autres faces se rejoignent en un point. Est-ce le cas ici ?' },
{ a: /c[oô]ne/i, m: 'Un cône n\'a qu\'une base, un disque, et il se termine en pointe. Cherche ces deux éléments.' },
{ a: /cylindre/i, m: 'Un cylindre de révolution a deux bases en forme de disque et une surface courbe. Cherche-les ici.' },
{ a: /boule/i, m: 'Une boule n\'a ni base ni sommet : elle est ronde de tous les côtés.' },
{ a: /prisme/i, m: 'Un prisme droit a deux bases superposables et des faces latérales rectangulaires. Compte aussi les côtés de la base annoncée.' },
{ a: /cube/i, m: 'Toutes les faces d\'un cube sont des carrés. Est-ce le cas ici ?' },
{ a: /pavé/i, m: 'Toutes les faces d\'un pavé droit sont des rectangles. Cherche une face qui n\'en est pas un.' }
];
const REGLES = [
[/arêtes cachées/, 'On doit reconnaître les arêtes cachées au premier coup d\'œil, sans les confondre avec les autres.'],
[/face avant|base à l'avant|face à nous/, 'Cette face est juste devant nous, parallèle à la feuille. Demande-toi si le dessin la déforme.'],
[/dire des fuyantes/, 'Les fuyantes représentent des arêtes parallèles du solide. Que devient ce parallélisme sur le dessin ?'],
[/longueur d'une fuyante/, 'Pense au coefficient, souvent $0{,}5$ : quel effet a-t-il sur une longueur ?'],
[/Deux arêtes parallèles/, 'Regarde deux arêtes opposées d\'une même face sur le dessin d\'un pavé droit.'],
[/face du dessus/, 'Deux côtés de cette face sont des fuyantes : ils sont inclinés et réduits. Que devient la figure ?'],
[/Combien d'arêtes/, 'Cherche le sommet que l\'on ne voit pas, puis compte les arêtes qui en partent.'],
[/quelle partie/, 'On regarde le cylindre d\'un peu au-dessus. Cherche ce que le cylindre lui-même nous cache.'],
[/bases d'un cylindre/, 'Ces bases sont horizontales : on les voit de biais. Quelle forme prend alors un disque ?'],
[/angles droits/, 'Compare la face avant, le dessus et le côté sur le dessin d\'un cube : où les angles sont-ils déformés ?']
];
const COTES = { triangle: 3, quadrilatère: 4, pentagone: 5, hexagone: 6, heptagone: 7, octogone: 8 };
const DIAM = 'Tu as utilisé le diamètre à la place du rayon. Dans l\'aire d\'un disque, c\'est le rayon qui est au carré.';
const DOUBLE = 'Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même, et non par $2$.';
const MILLE = 'Entre m³, dm³ et cm³, on passe d\'une unité à la suivante en multipliant ou en divisant par $1\\,000$.';
const MOITIE = 'La base est un triangle : son aire est la moitié de celle d\'un rectangle. As-tu divisé par $2$ ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5G6(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), [a, b, c, d] = o.nombres(texte), pi = Math.PI, au = (x, n = 0) => o.decimal(Math.round(x * 10 ** n) / 10 ** n), bon = Number(String(q.answer).replace(',', '.'));
switch (q.title) {
case 'Reconnaître un solide en perspective cavalière': case 'Reconnaître un solide': return SOLIDES;
case 'Règles de la perspective cavalière': { const r = REGLES.find(([k]) => k.test(texte)); return r ? [{ a: /./, m: r[1] }] : []; }
case 'Aire d\'un disque : quelle expression ?':
return [{ a: /^2/, m: 'C\'est le périmètre du cercle, une longueur. Pour une surface, le rayon est multiplié par lui-même.' }, { a: /^\(/, m: 'Ici, $\\pi$ est aussi au carré. Dans la formule, seul le rayon est au carré.' }, { a: /./, m: 'Il manque quelque chose : dans une aire, on multiplie deux longueurs entre elles.' }];
case 'Périmètre ou aire : quelle expression ?':
return [{ a: /^\(/, m: 'On cherche une longueur : il n\'y a pas de carré dans la formule du périmètre.' }, { a: /\^2/, m: 'C\'est l\'aire du disque, une surface. Ici, on cherche la longueur du tour.' }, { a: /./, m: 'Pour le tour complet, on multiplie $\\pi$ par le diamètre. Ici, il est multiplié par le rayon.' }];
case 'Volume et contenance': case 'Conversion de volume : dm³ et Litres': case 'Conversion de volume : m³ en Litres': case 'Conversions de volumes': {
const f = [1, 10, 100, 1000, 0.1, 0.01, 0.001].filter((k) => Math.abs(a * k - bon) > 1e-9), sens = bon > a ? 0.001 : 1000;
if (Math.abs(bon - a) < 1e-9) return [{ a: f.map((k) => o.decimal(a * k, 6)), m: 'Compare d\'abord une seule unité de chaque sorte : laquelle est la plus grande ? Récite les égalités entre volumes et contenances.' }];
return [{ a: o.decimal(a * sens, 6), m: 'Tu as converti dans l\'autre sens. Avec une unité plus petite, il en faut davantage ; avec une unité plus grande, il en faut moins.' }, { a: o.decimal(a), m: 'Le nombre n\'a pas changé. Ces deux unités sont-elles vraiment de même taille ?' }, { a: f.filter((k) => k !== 1 && k !== sens).map((k) => o.decimal(a * k, 6)), m: /mL/.test(texte) ? 'Un litre contient $1\\,000$ mL : c\'est ce nombre qui sert à convertir.' : MILLE + ' Et $1$ dm³, c\'est $1$ L.' }];
}
case 'Volume d\'un pavé droit':
return [{ a: 2 * (a * b + b * c + a * c), m: 'C\'est l\'aire totale des six faces. Le volume compte les cubes à l\'intérieur.' }, { a: [a + b + c, a * b, b * c, a * c], m: 'Tu as additionné les dimensions, ou multiplié deux d\'entre elles seulement. Pour un volume, les trois se multiplient.' }];
case 'Aire exacte d\'un disque': if (q.fautes) return [];
case 'Aire d\'un disque (valeur exacte)':
return [{ a: 2 * a, m: 'Tu as calculé le double du rayon. ' + DOUBLE }, { a: a, m: 'C\'est le rayon. Dans la formule de l\'aire, il est au carré.' }, { a: 4 * a * a, m: 'Tu as doublé le rayon avant de calculer le carré. L\'énoncé donne déjà le rayon.' }, { a: [au(pi * a * a, 1), au(pi * a * a, 2), au(pi * a * a), au(3.14 * a * a, 2)], m: 'C\'est une valeur approchée de l\'aire. On demande seulement le nombre qui multiplie $\\pi$.' }];
case 'Aire d\'un disque connaissant son diamètre':
if (q.fautes) return [];
return [{ a: a * a, m: DIAM }, { a: a / 2, m: 'C\'est le rayon : l\'étape est juste. Il reste à calculer son carré.' }, { a: a, m: 'C\'est ce qu\'on obtient avec le double du rayon. ' + DOUBLE }, { a: a * a / 2, m: 'Partage d\'abord le diamètre en deux, puis calcule le carré : l\'ordre change le résultat.' }];
case 'Aire d\'un disque (valeur approchée)': {
const r = /diamètre/.test(texte) ? a / 2 : a, A = pi * r * r;
return [{ a: au(4 * A, 1), m: r === a ? 'Tu as doublé le rayon. L\'énoncé donne déjà le rayon.' : DIAM }, { a: au(2 * pi * r, 1), m: 'C\'est le périmètre du cercle. ' + DOUBLE }, { a: r * r, m: 'C\'est le carré du rayon. Il reste à le multiplier par $\\pi$.' }, { a: [au(3.14 * r * r, 1), au(3.14 * r * r, 2), au(3 * r * r, 1), au(3.1 * r * r, 1)], m: 'La méthode est bonne, mais ta valeur de $\\pi$ est trop peu précise. Utilise la touche $\\pi$ de la calculatrice.' }];
}
case 'Faces latérales d\'un prisme droit': case 'Prisme droit : nombre de faces': case 'Prisme droit : nombre de sommets': case 'Prisme droit : nombre d\'arêtes': {
if (q.fautes && q.fautes.length) return [];
const n = Number((texte.match(/\((\d+) côtés\)/) || [])[1]) || COTES[Object.keys(COTES).find((k) => texte.includes(k))], quoi = /latérales/.test(q.title) ? 0 : /faces/.test(q.title) ? 1 : /sommets/.test(q.title) ? 2 : 3;
return [
[{ a: n + 2, m: 'Tu as compté les deux bases avec les autres faces. On demande seulement les faces latérales.' }, { a: 3 * n, m: 'C\'est le nombre d\'arêtes du prisme. Combien de rectangles entourent la base ?' }, { a: 2 * n, m: 'C\'est le nombre de sommets du prisme. Combien de rectangles entourent la base ?' }],
[{ a: n, m: 'C\'est le nombre de faces latérales. As-tu compté toutes les faces du solide ?' }, { a: n + 1, m: 'Un prisme droit a deux bases, une de chaque côté : les as-tu comptées toutes les deux ?' }, { a: [2 * n, 3 * n], m: 'Compte les faces, et non les sommets ou les arêtes : les rectangles, puis les bases.' }],
[{ a: n, m: 'C\'est le nombre de sommets d\'une seule base. As-tu regardé tout le solide ?' }, { a: 3 * n, m: 'C\'est le nombre d\'arêtes. Un sommet est un point où des arêtes se rejoignent.' }, { a: n + 2, m: 'C\'est le nombre de faces. Un sommet est un point où des arêtes se rejoignent.' }],
[{ a: 2 * n, m: 'As-tu compté les arêtes des deux bases, et aussi celles qui les relient ?' }, { a: n, m: 'C\'est le nombre d\'arêtes d\'une seule base. As-tu regardé tout le solide ?' }, { a: n + 2, m: 'C\'est le nombre de faces. Une arête est un segment, au bord de deux faces.' }]
][quoi];
}
case 'Patron d\'un prisme droit':
return [{ a: (a + b + c) * d, m: 'C\'est l\'aire du grand rectangle. On demande seulement sa longueur.' }, { a: [a + b, b + c, a + c], m: 'Tu as pris deux côtés du triangle. Combien de faces latérales sont mises côte à côte ?' }, { a: a + b + c + d, m: 'Tu as aussi ajouté la hauteur du prisme : c\'est l\'autre dimension du rectangle.' }, { a: a * b * c, m: 'Les faces sont posées bout à bout : leurs longueurs s\'ajoutent.' }];
case 'Volume d\'un prisme droit : V = B × h': case 'Volume d\'un prisme droit (aire de base donnée)':
return [{ a: a + b, m: 'Tu as additionné l\'aire et la hauteur. On compte des couches : c\'est une multiplication.' }, { a: a * b / 2, m: 'Tu as divisé par $2$. L\'énoncé donne déjà l\'aire de la base.' }, { a: a * a * b, m: 'L\'aire de la base est déjà calculée : il ne faut pas la mettre au carré.' }];
case 'Volume d\'un prisme à base triangulaire':
return [{ a: a * b * c, m: MOITIE }, { a: a * b / 2, m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur du prisme.' }, { a: a * b * c / 4, m: 'Tu as divisé deux fois par $2$. Une seule fois suffit, pour l\'aire du triangle.' }, { a: (a + b) * c, m: 'Tu as additionné les deux côtés de l\'angle droit. Pour l\'aire du triangle, on les multiplie, puis on divise par $2$.' }];
case 'Compléter un dessin en perspective cavalière':
return [{ a: /./, m: /quadrillage/.test(texte) ? 'Compte les carreaux sur la fuyante déjà tracée, vers le côté puis vers le haut. Les autres fuyantes font le même déplacement.' : 'Cherche le seul sommet que l\'on ne voit pas. Les arêtes cachées sont celles qui en partent.' }];
case 'Perspective cavalière : le sommet caché':
return [{ a: /./, m: 'Ce sommet appartient à une face que l\'on voit : la face avant, ou une face du côté où vont les fuyantes.' }];
case 'Perspective cavalière : longueur d\'une fuyante': {
const k = +o.nombres(texte.split('coefficient de réduction')[1])[0], P = +o.nombres((texte.match(/(?:profondeur|arête|hauteur) \$[\d{},]+\$ cm(?! et de profondeur)/g) || ['0']).pop())[0];
return [{ a: P, m: 'C\'est la longueur réelle. Une arête qui part vers l\'arrière est réduite sur le dessin.' }, { a: au(P / k, 3), m: 'Tu as divisé par le coefficient. Une fuyante doit être plus courte que l\'arête réelle.' }, { a: au(P - k, 3), m: 'Tu as soustrait le coefficient. Réduire par un coefficient, c\'est multiplier.' }];
}
case 'Perspective cavalière : retrouver une longueur réelle':
return [{ a: au(a * b, 4), m: 'Tu as réduit une deuxième fois. La longueur réelle est plus grande que celle du dessin.' }, { a: b, m: 'C\'est la longueur sur le dessin. Dans la réalité, cette arête n\'est pas réduite.' }];
case 'Perspective cavalière : face avant': { const k = +o.nombres(texte.split('coefficient de réduction')[1])[0]; return [{ a: au(bon * k, 3), m: 'Tu as appliqué le coefficient de réduction. Quelles longueurs sont réduites sur le dessin ?' }]; }
case 'Corriger l\'erreur : volume d\'un cylindre': {
const r = b / 2, faux = o.nombres(texte.split('**Ligne').pop().split('=').pop())[0];
return [{ a: faux, m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie chaque ligne avec l\'énoncé.' }, { a: [b * b * a].filter((x) => x !== +faux), m: DIAM }, { a: [2 * r * a].filter((x) => x !== +faux), m: 'Tu as multiplié le rayon par $2$. ' + DOUBLE }, { a: r * r, m: 'C\'est l\'aire de la base. Il reste à multiplier par la hauteur.' }, { a: [au(pi * bon, 1), au(pi * bon), au(pi * bon, 2)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }];
}
case 'Trouver l\'erreur : volume d\'un cylindre':
return [{ a: ['1', '2', '3'].filter((k) => k !== String(q.answer)), m: 'Refais le calcul ligne par ligne, à partir de l\'énoncé. Cherche la première ligne qui n\'est pas d\'accord avec le tien.' }];
case 'Aire d\'un triangle rectangle': case 'Aire d\'un triangle (Base et Hauteur)':
return [{ a: a * b, m: 'C\'est l\'aire d\'un rectangle. Le triangle en occupe la moitié.' }, { a: a + b, m: 'Tu as additionné. Pour une aire, on multiplie deux longueurs.' }, { a: 2 * a * b, m: 'Tu as multiplié par $2$. Le triangle est plus petit que le rectangle de mêmes dimensions.' }];
case 'Du dessin en perspective au volume réel': {
const n = o.nombres(texte), k = n[0], [B, X] = /cylindre/.test(texte) ? [n[1] * n[1], n[2]] : [n[1] * n[2], n[3]], t = /triangle/.test(texte) ? 2 : 1;
return [{ a: au(B / t * X, 2), m: 'Tu as utilisé la longueur mesurée sur le dessin. Elle est réduite : cherche d\'abord la longueur réelle.' }, { a: au(B / t * X * k, 3), m: 'Tu as réduit une deuxième fois la longueur du dessin. Pour retrouver la longueur réelle, on divise par le coefficient.' }].concat(t > 1 ? [{ a: au(B * X / k, 2), m: MOITIE }] : []);
}
case 'Contenance d\'un récipient':
return [{ a: a * b * c, m: 'C\'est le volume en cm³. Il reste à le convertir en litres.' }, { a: [a * b * c / 100, a * b * c / 10, a * b * c / 10000].map((x) => o.decimal(x, 4)), m: 'Le volume en cm³ est bon, mais pas la conversion : combien de cm³ y a-t-il dans un litre ?' }];
case 'Aire d\'un anneau':
return [{ a: (b - a) ** 2, m: 'Tu as soustrait les rayons, puis calculé un carré. Calcule d\'abord l\'aire de chaque disque.' }, { a: a * a + b * b, m: 'Tu as ajouté les deux aires. L\'anneau est ce qui reste quand on enlève le petit disque.' }, { a: b * b, m: 'C\'est l\'aire du grand disque entier. Il y a un trou au milieu.' }];
case 'Volume d\'un cylindre (valeur approchée)':
return [{ a: au(4 * pi * a * a * b), m: 'Tu as doublé le rayon. L\'énoncé donne déjà le rayon.' }, { a: au(2 * pi * a * b), m: 'C\'est ce qu\'on obtient avec $2 \\times R$ au lieu de $R^2$. ' + DOUBLE }, { a: au(pi * a * a), m: 'C\'est l\'aire de la base. Il reste à multiplier par la hauteur.' }, { a: a * a * b, m: 'Il manque $\\pi$ : la base est un disque, et non un carré.' }, { a: au(pi * a * a * b, 1), m: 'Le calcul est bon. Relis la consigne d\'arrondi.' }, { a: [au(3.14 * a * a * b), au(3.14 * a * a * b, 2), au(3 * a * a * b)], m: 'La méthode est bonne, mais ta valeur de $\\pi$ est trop peu précise. Utilise la touche $\\pi$ de la calculatrice.' }];
case 'Volume exact d\'un cylindre de révolution': case 'Volume d\'un cylindre de révolution (valeur exacte)':
return [{ a: 2 * a * b, m: 'Tu as multiplié le rayon par $2$. ' + DOUBLE }, { a: 4 * a * a * b, m: 'Tu as doublé le rayon. L\'énoncé donne déjà le rayon.' }, { a: a * b, m: 'Il manque le carré : l\'aire de la base utilise deux fois le rayon.' }, { a: a * a, m: 'C\'est l\'aire de la base. Il reste à multiplier par la hauteur.' }, { a: [au(pi * a * a * b, 1), au(pi * a * a * b), au(pi * a * a * b, 2)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }];
case 'Patron d\'un cylindre':
return [{ a: au(pi * a, 1), m: 'C\'est la moitié du tour. L\'énoncé donne le rayon : le périmètre du cercle utilise le diamètre.' }, { a: 2 * a, m: 'C\'est le diamètre. Le rectangle fait tout le tour du disque.' }, { a: au(pi * a * a, 1), m: 'C\'est l\'aire du disque. On cherche une longueur : celle du tour.' }, { a: [au(6.28 * a, 1), au(6.28 * a, 2)], m: 'La méthode est bonne, mais ta valeur de $\\pi$ est trop peu précise. Utilise la touche $\\pi$ de la calculatrice.' }];
case 'Périmètre exact d\'un cercle (Rayon)': return [{ a: a * a, m: 'C\'est le nombre qui sert pour l\'aire du disque. Le périmètre est une longueur : il n\'y a pas de carré.' }, { a: a, m: 'Tu as multiplié $\\pi$ par le rayon. Pour le tour complet, il faut le diamètre.' }];
case 'Périmètre exact d\'un cercle (Diamètre)': return [{ a: 2 * a, m: 'C\'est ce qu\'on obtient en doublant le diamètre. C\'est le rayon que l\'on double pour obtenir le diamètre.' }, { a: a / 2, m: 'C\'est le rayon. Le périmètre s\'obtient en multipliant $\\pi$ par le diamètre.' }, { a: a * a / 4, m: 'C\'est le nombre qui sert pour l\'aire du disque. Ici, on cherche la longueur du tour.' }];
case 'Retrouver le rayon d\'un disque': return [{ a: a / 2, m: 'Tu as divisé par $2$. On cherche un nombre qui, multiplié par lui-même, donne le nombre placé devant $\\pi$.' }, { a: 2 * bon, m: 'C\'est le diamètre du disque. L\'énoncé demande son rayon.' }, { a: a, m: 'C\'est le carré du rayon. Quel nombre a ce carré ?' }];
case 'Retrouver le diamètre d\'un disque': return [{ a: bon / 2, m: 'C\'est le rayon : l\'étape est juste. Il reste à trouver le diamètre.' }, { a: a / 2, m: 'Tu as divisé par $2$. Cherche d\'abord le nombre qui, multiplié par lui-même, donne le nombre placé devant $\\pi$.' }, { a: a, m: 'C\'est le carré du rayon. Quel nombre a ce carré ?' }, { a: 2 * a, m: 'Tu as doublé le carré du rayon. Trouve d\'abord le rayon.' }];
case 'Défi : hauteur d\'un prisme':
return [{ a: o.decimal(c / (a * b), 4), m: MOITIE }, { a: a * b / 2, m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser le volume.' }, { a: c * a * b / 2, m: 'Tu as multiplié le volume par l\'aire de la base. Pour retrouver un facteur, on divise.' }, { a: o.decimal(c / (a + b), 4), m: 'Tu as divisé par la somme des deux côtés. On divise par l\'aire de la base.' }];
case 'Défi : remplir un aquarium': {
const V = a * b * c;
return [{ a: V / 1000, m: 'C\'est le volume en litres. Il reste à trouver la durée, avec le débit du robinet.' }, { a: au(V / d, 1), m: 'Tu as divisé des cm³ par des litres. Convertis d\'abord le volume en litres.' }, { a: V / 1000 * d, m: 'Tu as multiplié par le débit. Chaque minute, le robinet verse une partie du volume : combien de fois ?' }, { a: [au(V / 100 / d, 1), au(V / 10000 / d, 2)], m: 'Vérifie la conversion : combien de cm³ y a-t-il dans un litre ?' }];
}
case 'Défi : Aire d\'une surface complexe par soustraction':
return [{ a: a * b - c * d, m: 'Tu as enlevé un rectangle entier. Le coin découpé est un triangle.' }, { a: a * b, m: 'C\'est l\'aire de la plaque avant la découpe.' }, { a: a * b + c * d / 2, m: 'Tu as ajouté le coin. Il est découpé : la plaque devient plus petite.' }, { a: c * d / 2, m: 'C\'est l\'aire du coin découpé. On demande ce qui reste de la plaque.' }];
case 'Défi : cylindre dans un pavé': {
const P = c * c * b, V = pi * a * a * b;
return [{ a: au(V), m: 'C\'est le volume du cylindre. On demande la place qui reste autour.' }, { a: P, m: 'C\'est le volume de la boîte vide. Le cylindre en occupe une partie.' }, { a: [au(P - V, 1), au(P - V, 2)], m: 'Le calcul est bon. Relis la consigne d\'arrondi.' }, { a: au(P - 2 * pi * a * b), m: DOUBLE + ' Reprends l\'aire de la base du cylindre.' }];
}
case 'Défi : Contenance d\'une citerne en litres':
return [{ a: ['1,57', '1,6', '1,571', '1,5708'], m: 'C\'est le volume en m³. Il reste à le convertir en litres.' }, { a: ['157', '157,1', '15708', '16'], m: MILLE + ' Et $1$ dm³, c\'est $1$ L.' }, { a: ['6283', '6283,2'], m: DIAM }, { a: ['1570', '1570,8'], m: 'Le calcul est bon. Relis la consigne d\'arrondi, et garde la touche $\\pi$ jusqu\'au bout.' }];
default: return [];
}
},
familles_5G6() {
return {
1: [
() => {
const s = pick([1, -1]), f = pick([0, 0, 1, 1, 2]), t = tri([0, 1, 2, 3, 4, 5]), w = pick([6, 8, 10, 12]), m = cherche(() => rnd(3, 9), (x) => x !== w), base = f < 2 ? t : [w, m], h = cherche(() => rnd(3, 24), (x) => !base.includes(x));
const S = (p) => (f === 2 ? maison(w, m, h, p) : (f ? debout : couche)(t, h, s, p));
const dit = f === 2 ? `Prisme droit posé sur une face rectangulaire. Une base, face à nous, a la forme d'une maison : largeur ${w} cm, murs de ${m} cm, toit pointu. L'arête qui part vers l'arrière mesure ${h} cm.`
: `Prisme droit ${f ? 'debout' : 'couché'}. ${f ? 'Ses bases sont horizontales' : 'Une base est face à nous'} : ce sont des triangles rectangles de côtés ${t[0]} cm, ${t[1]} cm et ${t[2]} cm. ${f ? 'Les arêtes verticales mesurent' : 'Les arêtes qui partent vers l\'arrière mesurent'} ${h} cm.`;
return exo({
title: 'Hauteur d\'un prisme couché ou debout', skill: 'Repérer les bases et la hauteur d\'un prisme droit',
statement: `Voici un prisme droit. Le dessin n'est pas à l'échelle. ${fig(dit, S())}**Quelle est la hauteur de ce prisme, en cm ?**`, answer: String(h),
hint1: 'Cherche d\'abord les deux bases : deux faces superposables et parallèles. Toutes les autres faces sont des rectangles.', hint2: 'La hauteur est la longueur d\'une arête qui relie les deux bases.',
solution: `Les bases sont ${f === 2 ? 'les deux faces en forme de maison' : 'les deux triangles'}. L'une d'elles est coloriée ci-dessous.${fig('Le même prisme, avec une base coloriée. ' + dit, S(true))}La hauteur du prisme est la longueur des arêtes qui relient les deux bases : $${h}$ cm.`,
fautes: base.map((x, i) => ({ a: String(x), m: i === 1 && f !== 1 ? 'Cette longueur est verticale sur le dessin, mais c\'est un côté de la base. La hauteur du prisme relie les deux bases.' : 'C\'est la longueur d\'un côté de la base. La hauteur du prisme relie les deux bases.' }))
});
},
() => {
const k = pick(['cube', 'pave', 'tri', 'tri', 'poly', 'cyl']); let d, dit, bon, faux, pourquoi;
if (k === 'cyl') {
const a = rnd(18, 27), h = rnd(50, 95), W = 2 * Math.PI * a, x = rnd(a, W - a), y = rnd(a, W - a);
d = rect(0, 0, W, h) + cercle(x, -a, a, { fond: C.bleu, f: 0.22 }) + cercle(y, h + a, a, { fond: C.bleu, f: 0.22 });
dit = 'Patron formé d\'un rectangle et de deux disques de même rayon, l\'un au-dessus et l\'autre en dessous.'; bon = 'Un cylindre de révolution'; faux = ['Un cône de révolution', 'Un pavé droit', 'Un prisme droit à base triangulaire', 'Une boule'];
pourquoi = 'Les deux disques sont les bases. Le rectangle s\'enroule autour d\'eux : il forme la surface courbe.';
} else {
const n = k === 'tri' ? 3 : k === 'poly' ? pick([5, 6]) : 4, c = rnd(44, 58), l = cherche(() => rnd(30, 80), (x) => Math.abs(x - c) > 12), u = rnd(26, 46);
const P = k === 'tri' ? trois(...cherche(() => [rnd(55, 95), rnd(55, 95), rnd(55, 95)], ([x, y, z]) => x + y > z + 25 && x + z > y + 25 && y + z > x + 25)) : k === 'poly' ? regulier(n, n === 5 ? 44 : 38) : k === 'cube' ? [[0, 0], [c, 0], [c, c], [0, c]] : [[0, 0], [c, 0], [c, u], [0, u]];
const h = k === 'cube' ? c : k === 'pave' ? l : rnd(55, 100), Q = patron(P, h, rnd(0, n - 1), rnd(0, n - 1)), nom = { 5: 'pentagon', 6: 'hexagon' }[n];
d = Q.d; dit = { cube: 'Patron formé de six carrés superposables : quatre en ligne, un au-dessus et un en dessous.', pave: 'Patron formé de six rectangles : quatre en ligne, un au-dessus et un en dessous. Ils ne sont pas tous carrés.', tri: 'Patron formé de trois rectangles en ligne et de deux triangles superposables, l\'un au-dessus et l\'autre en dessous.', poly: `Patron formé de ${n === 5 ? 'cinq' : 'six'} rectangles en ligne et de deux ${nom}es superposables, l'un au-dessus et l'autre en dessous.` }[k];
bon = { cube: 'Un cube', pave: 'Un pavé droit', tri: 'Un prisme droit à base triangulaire', poly: `Un prisme droit à base ${nom}ale` }[k];
faux = { cube: ['Une pyramide à base carrée', 'Un prisme droit à base triangulaire', 'Un cylindre de révolution'], pave: ['Un cube', 'Une pyramide à base rectangulaire', 'Un prisme droit à base triangulaire'], tri: ['Une pyramide à base triangulaire', 'Un pavé droit', 'Un prisme droit à base pentagonale', 'Un cône de révolution'], poly: [`Une pyramide à base ${nom}ale`, `Un prisme droit à base ${n === 5 ? 'hexagonale' : 'pentagonale'}`, 'Un prisme droit à base triangulaire', 'Un cylindre de révolution'] }[k];
pourquoi = { cube: 'Les six faces sont des carrés superposables.', pave: 'Les six faces sont des rectangles, superposables deux à deux, et elles ne sont pas toutes carrées.', tri: 'Les deux triangles sont les bases. Les trois rectangles sont les faces latérales.', poly: `Les deux bases ont $${n}$ côtés. Il y a donc $${n}$ faces latérales, des rectangles.` }[k];
}
return qcm({
title: 'Quel solide obtient-on avec ce patron ?', skill: 'Relier un patron et un solide',
statement: `Voici le patron d'un solide.${fig(dit, d)}**Quel solide obtient-on en le pliant ?**`, bon, faux: melange(faux).map((x) => [x, SOLIDES.find((y) => y.a.test(x)).m]),
hint1: 'Compte les rectangles, puis regarde la forme des autres faces.', hint2: 'Les faces coloriées sont deux faces parallèles du solide. Quelle est leur forme ?',
solution: `${pourquoi}\n\nOn obtient ${bon.charAt(0).toLowerCase()}${bon.slice(1)}.`
});
}
],
2: [
() => {
const p = 'Quel calcul donne le volume ?', sk = 'Choisir les longueurs utiles pour un volume';
if (rnd(1, 3) === 1) {
const r = rnd(3, 9), h = cherche(() => rnd(4, 20), (x) => x !== r && x !== 2 * r), a = 26 + 3 * r, H = 60 + 3 * h;
return qcm({
title: p, skill: sk, statement: `Voici un cylindre de révolution. Le dessin n'est pas à l'échelle.${fig(`Cylindre de révolution debout, de diamètre ${2 * r} cm et de hauteur ${h} cm.`, cyl(0, 0, a, H) + L(-a, 0, a, 0, { c: C.rouge }) + T(0, -a * 0.28 - 8, `diamètre ${2 * r} cm`, { c: C.rouge }) + T(a + 8, H / 2, cm(h), { a: 'start' }))}**Quel calcul donne son volume, en cm³ ?**`,
bon: `$\\pi \\times ${r}^2 \\times ${h}$`, faux: melange([[`$\\pi \\times ${2 * r}^2 \\times ${h}$`, DIAM], [`$2 \\times \\pi \\times ${r} \\times ${h}$`, 'Tu as pris le périmètre de la base. Pour un volume, on multiplie l\'aire de la base par la hauteur.'], [`$\\pi \\times ${r} \\times ${h}$`, 'Il manque le carré : dans l\'aire d\'un disque, le rayon est multiplié par lui-même.'], [`$(\\pi \\times ${r})^2 \\times ${h}$`, 'Ici, $\\pi$ est aussi au carré. Dans la formule, seul le rayon est au carré.']]),
hint1: 'Le volume est l\'aire de la base multipliée par la hauteur. Quelle est la forme de la base ?', hint2: `La longueur ${2 * r} cm est un diamètre. Quel est le rayon ?`,
solution: `La base est un disque de rayon $${2 * r} \\div 2 = ${r}$ cm. Son aire est $\\pi \\times ${r}^2$ cm².\n\nOn multiplie par la hauteur : $\\pi \\times ${r}^2 \\times ${h}$.`
});
}
const t = tri([0, 3, 4, 5]), [a, b, c] = t, h = cherche(() => rnd(4, 24), (x) => !t.includes(x)), f = rnd(0, 1), s = pick([1, -1]);
return qcm({
title: p, skill: sk, statement: `Voici un prisme droit. Sa base est un triangle rectangle. Le dessin n'est pas à l'échelle.${fig(`Prisme droit ${f ? 'debout' : 'couché'}. Sa base est un triangle rectangle : les côtés de l'angle droit mesurent ${a} cm et ${b} cm, le troisième côté ${c} cm. La hauteur du prisme est ${h} cm.`, (f ? debout : couche)(t, h, s, true) + (f ? droit([s * 96, 0], [0, 0], [s * 168, -42]) : ''))}**Quel calcul donne son volume, en cm³ ?**`,
bon: `$\\dfrac{${a} \\times ${b}}{2} \\times ${h}$`,
faux: melange([[`$${a} \\times ${b} \\times ${h}$`, MOITIE], [`$\\dfrac{${a} \\times ${c}}{2} \\times ${h}$`, 'Ces deux côtés du triangle ne sont pas perpendiculaires. Pour l\'aire, prends les deux côtés de l\'angle droit.'], [`$(${a} + ${b} + ${c}) \\times ${h}$`, 'Tu as pris le périmètre de la base. On obtient ainsi l\'aire des faces latérales, et non le volume.'], [`$\\dfrac{${b} \\times ${c}}{2} \\times ${h}$`, 'Ces deux côtés du triangle ne sont pas perpendiculaires. Pour l\'aire, prends les deux côtés de l\'angle droit.']]),
hint1: 'Le volume est l\'aire de la base multipliée par la hauteur du prisme.', hint2: 'Pour l\'aire du triangle, il faut deux côtés perpendiculaires. Une des longueurs du dessin ne sert pas.',
solution: `La base est un triangle rectangle. Son aire est $\\dfrac{${a} \\times ${b}}{2}$ cm². Le côté de $${c}$ cm ne sert pas.\n\nOn multiplie par la hauteur du prisme : $\\dfrac{${a} \\times ${b}}{2} \\times ${h}$.`
});
},
() => {
const l = melange(pick([[4, 5, 7], [5, 6, 8], [5, 7, 9], [6, 7, 10], [6, 8, 9], [4, 6, 7]])), u = 285 / (l[0] + l[1] + l[2]), h = rnd(52, 76), i = rnd(0, 2), j = rnd(0, 2), Q = patron(trois(...l.map((x) => x * u)), h, i, j);
const n = pick(['EFGHIJKLMN', 'KLMNPQRSTU', 'GHIJKLMNPQ']).split(''), X = Q.X, t = X.map((x, k) => n[k]), b = X.map((x, k) => n[4 + k]), U = n[8], V = n[9], seg = (x, y) => `$[${x}${y}]$`;
const nomme = (x, y, s, k, m, bas) => T(x + (k === m ? -11 : k === m + 1 ? 11 : 0), y, s, { g: 700, c: C.vert, h: bas });
const d = Q.d + X.map((x, k) => nomme(x, -8, t[k], k, i) + nomme(x, h + 18, b[k], k, j)).join('') + T(Q.haut[(i + 2) % 3][0], Q.haut[(i + 2) % 3][1] - 8, U, { g: 700, c: C.vert }) + T(Q.bas[(j + 2) % 3][0], Q.bas[(j + 2) % 3][1] + 18, V, { g: 700, c: C.vert });
const [z, k, pt] = pick([[t, i, U], [b, j, V]]), r = rnd(1, 2), rang = (k + r) % 3, cotes = seg(...(r === 1 ? [z[k + 1], pt] : [pt, z[k]])), bon = seg(z[rang], z[rang + 1]), autre = z === t ? b : t;
const inverse = rnd(0, 2) === 0, q0 = inverse ? bon : cotes, rep0 = inverse ? cotes : bon;
const loin = 'Ce segment se recolle ailleurs. Suis le pliage : les faces qui se touchent doivent avoir ici un côté de même longueur.';
const faux = inverse ? [[seg(...(r === 1 ? [pt, z[k]] : [z[k + 1], pt])), 'C\'est un côté du bon triangle, mais compare sa longueur avec celle du segment demandé.'], [seg(t[0], b[0]), 'Ce segment est au bout du grand rectangle : il se recolle avec l\'autre bout.'], [seg(z[(rang + 1) % 3], z[(rang + 1) % 3 + 1]), loin]]
: [[seg(z[3 - k - rang], z[4 - k - rang]), 'Ce segment borde bien le grand rectangle, mais compare sa longueur avec celle du segment demandé.'], [seg(autre[rang], autre[rang + 1]), 'La longueur convient, mais ce segment est de l\'autre côté du grand rectangle : il touche l\'autre base.'], [seg(t[3], b[3]), 'Ce segment est au bout du grand rectangle : il se recolle avec l\'autre bout.']];
return qcm({
title: 'Deux segments qui se recollent', skill: 'Imaginer le pliage d\'un patron',
statement: `Voici le patron d'un prisme droit à base triangulaire. Les pointillés sont des plis.${fig(`Patron d'un prisme droit. Un grand rectangle est partagé en trois faces de largeurs ${liste(l)} unités. Ses points sont, de gauche à droite, ${t.join(', ')} en haut et ${b.join(', ')} en bas. Un triangle de sommets ${t[i]}, ${t[i + 1]} et ${U} est au-dessus, un triangle de sommets ${b[j]}, ${b[j + 1]} et ${V} est en dessous.`, d)}**Quand on plie, quel segment se recolle avec ${q0} ?**`,
bon: rep0, faux: faux.filter(([x]) => x !== q0), hint1: 'Deux segments qui se recollent ont la même longueur.', hint2: `Imagine que l'on relève le triangle ${z === t ? 'du haut' : 'du bas'} : ses trois côtés viennent border les trois faces rectangulaires.`,
solution: `Le triangle ${z === t ? 'du haut' : 'du bas'} touche déjà le grand rectangle le long de ${seg(z[k], z[k + 1])}. Ses deux autres côtés se recollent avec les deux autres faces, sur le même bord du grand rectangle.\n\nOn compare les longueurs : ${cotes} et ${bon} sont égaux. Le segment ${q0} se recolle donc avec ${rep0}.`
});
},
() => {
const v = () => rnd(0, 1) === 1, x = () => rnd(2, 9), y = () => rnd(11, 95) / 10, E = [
(o) => { const n = y(), k = o ? 1000 : pick([100, 10]); return [`$${nb(n)}$ L $= ${nb(n * k)}$ cm³`, '$1$ L $= 1$ dm³ $= 1\\,000$ cm³']; },
(o) => { const n = y(), k = o ? 1000 : pick([100, 10, 10000]); return [`$${nb(n)}$ m³ $= ${nb(n * k)}$ L`, '$1$ m³ $= 1\\,000$ dm³ $= 1\\,000$ L']; },
(o) => { const n = 25 * rnd(2, 30), k = o ? 1000 : 100; return [`$${nb(n)}$ cm³ $= ${nb(n / k)}$ dm³`, 'il faut $1\\,000$ cm³ pour faire $1$ dm³']; },
(o) => { const n = 5 * rnd(3, 19), k = o ? 10 : pick([1, 100]); return [`$${n}$ cL $= ${nb(n * k)}$ mL`, '$1$ L $= 100$ cL $= 1\\,000$ mL, donc $1$ cL $= 10$ mL']; },
(o) => { const n = 10 * x() + x(), k = o ? 1 : pick([10, 1000, 0.1]); return [`$${n}$ dm³ $= ${nb(n * k)}$ L`, '$1$ dm³ $= 1$ L']; },
(o) => { const n = 10 * x() + 5, k = o ? 1 : pick([10, 1000]); return [`$${n}$ mL $= ${nb(n * k)}$ cm³`, '$1$ cm³ $= 1$ mL']; }];
const P = cherche(() => melange(E).slice(0, 4).map((e) => { const o = v(), [t, p] = e(o); return { t, v: o, p: `${p}.`.replace(/^il/, 'Il') }; }), (l) => l.some((e) => e.v) && l.filter((e) => !e.v).length > 0);
return multi({ titre: 'Des égalités de volumes à trier', competence: 'Convertir des volumes et des contenances', sujet: `${prenom().nom} a écrit ces égalités sur une fiche de révision.`, question: 'Quelles égalités sont justes ?', propositions: P, indice: 'Pour chaque égalité, pars d\'une seule unité : combien en faut-il de l\'autre sorte ?', indice2: 'Retiens $1$ dm³ $= 1$ L. Entre m³, dm³ et cm³, on multiplie ou on divise par $1\\,000$.' });
}
],
3: [
() => {
const h = rnd(5, 20);
if (pick([0, 1])) {
const [W, H, w, y] = cherche(() => [rnd(7, 15), rnd(6, 12), rnd(3, 10), rnd(2, 9)], ([A, B, x, z]) => x < A - 1 && z < B - 1 && x > A / 3 && A !== B && new Set([A, B, x, z]).size === 4), B = W * H - w * y;
return exo({
title: 'Volume d\'un prisme à base composée', skill: 'Découper une base pour calculer un volume',
statement: `La base de ce prisme droit a la forme d'un L : un rectangle auquel on a enlevé un coin rectangulaire. Le dessin n'est pas à l'échelle. ${fig(`Prisme droit couché. Sa base, face à nous, a la forme d'un L : un rectangle de ${W} cm sur ${H} cm auquel il manque un rectangle de ${w} cm sur ${y} cm. La hauteur du prisme est ${h} cm.`, EN_L(W, H, w, y, h, true))}**Quel est son volume, en cm³ ?**`, answer: String(B * h),
hint1: 'Calcule d\'abord l\'aire de la base coloriée. Tu peux partir du grand rectangle.', hint2: `L'aire du grand rectangle est $${W} \\times ${H} = ${W * H}$ cm². Il faut enlever le coin, puis utiliser la hauteur du prisme.`,
solution: `On calcule l'aire de la base : $${W} \\times ${H} - ${w} \\times ${y} = ${W * H} - ${w * y} = ${B}$ cm².\n\nOn multiplie par la hauteur du prisme : $${B} \\times ${h} = ${B * h}$. Le volume est $${nb(B * h)}$ cm³.`,
fautes: [{ a: String(W * H * h), m: 'Tu as calculé le volume du grand pavé droit, sans enlever le coin.' }, { a: String(B), m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur du prisme.' }, { a: String((W * H + w * y) * h), m: 'Tu as ajouté l\'aire du coin. Ce coin est vide : on l\'enlève.' }, { a: String(w * y * h), m: 'C\'est le volume du morceau enlevé. On demande celui du prisme.' }]
});
}
const [w, m, k] = cherche(() => [2 * rnd(3, 7), rnd(3, 10), rnd(2, 6)], ([x, y, z]) => z < y && y !== z * 2 && x !== y && x !== y + z), t = m + k, B = w * m + w * k / 2;
return exo({
title: 'Volume d\'un prisme à base composée', skill: 'Découper une base pour calculer un volume',
statement: `La base de ce prisme droit est formée d'un rectangle surmonté d'un triangle. Le dessin n'est pas à l'échelle.${fig(`Prisme droit couché. Sa base, face à nous, a la forme d'une maison : un rectangle de ${w} cm de large et ${m} cm de haut, surmonté d'un triangle. La hauteur totale de cette face est ${t} cm. La hauteur du prisme est ${h} cm.`, maison(w, m, h, true) + L(-58, 0, -58, -92, { c: C.rouge }) + L(-63, 0, -53, 0, { c: C.rouge }) + L(-63, -92, 52, -92, { c: C.rouge, d: '3 4', w: 1.2 }) + T(-64, -41, cm(t), { a: 'end', c: C.rouge }))}**Quel est son volume, en cm³ ?**`, answer: rep(B * h),
hint1: 'Partage la base coloriée en un rectangle et un triangle.', hint2: `Le triangle a pour base $${w}$ cm. Sa hauteur est $${t} - ${m} = ${k}$ cm.`,
solution: `Le rectangle a une aire de $${w} \\times ${m} = ${w * m}$ cm².\n\nLa hauteur du triangle est $${t} - ${m} = ${k}$ cm. Son aire est $\\dfrac{${w} \\times ${k}}{2} = ${w * k / 2}$ cm².\n\nL'aire de la base est $${w * m} + ${w * k / 2} = ${B}$ cm². Le volume est $${B} \\times ${h} = ${nb(B * h)}$ cm³.`,
fautes: [{ a: rep((w * m + w * t / 2) * h), m: 'Pour le triangle, tu as pris la hauteur totale de la face. Elle comprend aussi la hauteur du rectangle.' }, { a: rep((w * m + w * k) * h), m: 'Tu as compté le triangle comme un rectangle. As-tu divisé son aire par $2$ ?' }, { a: rep(w * m * h), m: 'Il manque le haut : tu as calculé le volume de la partie rectangulaire seulement.' }, { a: rep(B), m: 'C\'est l\'aire de la base, en cm². Il reste à utiliser la hauteur du prisme.' }]
});
},
() => {
const [f, Ls, ls, es] = pick([
[(L0, l, e) => `Pour une terrasse, on coule une dalle de béton en forme de pavé droit : $${nb(L0)}$ m de long, $${nb(l)}$ m de large et $${e}$ cm d'épaisseur. **Quel volume de béton faut-il, en m³ ?**`, [4, 5, 6, 7, 8, 9], [3, 3.5, 4, 5], [12, 15, 16, 18]],
[(L0, l, e) => `Dans le jardin, on recouvre une allée rectangulaire de gravier. Elle mesure $${nb(L0)}$ m sur $${nb(l)}$ m. La couche a une épaisseur de $${e}$ cm. **Quel volume de gravier faut-il, en m³ ?**`, [12, 14, 15, 18, 20, 25], [1.5, 2], [4, 5, 6, 8]],
[(L0, l, e) => `Le bac à sable d'une école a un fond rectangulaire de $${nb(L0)}$ m sur $${nb(l)}$ m. On y met une couche de sable de $${e}$ cm. **Quel volume de sable faut-il, en m³ ?**`, [3, 4, 5, 6], [2, 2.5, 3], [25, 30, 35, 40]]]);
const L0 = pick(Ls), l = cherche(() => pick(ls), (x) => x !== L0), e = pick(es), S = L0 * l, V = Math.round(S * e * 10) / 1000;
return exo({
title: 'Volume avec deux unités de longueur', skill: 'Convertir avant de calculer un volume', statement: f(L0, l, e) + ' Ne pas arrondir.', answer: rep(V),
hint1: 'Les trois longueurs ont-elles la même unité ?', hint2: `Convertis l'épaisseur en mètres : il y a $100$ cm dans $1$ m.`,
solution: `On convertit d'abord l'épaisseur : $${e}$ cm $= ${nb(e / 100)}$ m.\n\nLe volume est $${nb(L0)} \\times ${nb(l)} \\times ${nb(e / 100)} = ${nb(V)}$. Il faut $${nb(V)}$ m³.`,
fautes: [{ a: rep(S * e), m: 'Tu as multiplié des mètres par des centimètres. Convertis d\'abord l\'épaisseur en mètres.' }, { a: [rep(S * e / 10), rep(Math.round(S * e * 10) / 10000)], m: 'Vérifie la conversion de l\'épaisseur : combien de centimètres y a-t-il dans un mètre ?' }, { a: rep(S), m: 'C\'est l\'aire du sol, en m². Il reste à utiliser l\'épaisseur, après l\'avoir convertie.' }, { a: rep(Math.round((L0 + l + e / 100) * 100) / 100), m: 'Tu as additionné les trois longueurs. Pour un volume, on les multiplie.' }]
});
},
() => {
const [a, b, H, n] = cherche(() => [10 * rnd(3, 8), 5 * rnd(4, 8), 5 * rnd(6, 10), rnd(6, 60)], ([x, y, z, k]) => { const e = 1000 * k / (x * y); return x > y && demi(e) && e >= 8 && e <= z - 3 && e !== z - e && e !== y; }), e = 1000 * n / (a * b), W = 150, D = [48, -30], P = H * 2.4, E = P * e / H;
return exo({
title: 'Jusqu\'où monte l\'eau ?', skill: 'Retrouver une hauteur à partir d\'un volume',
statement: `Un aquarium vide a la forme d'un pavé droit : $${a}$ cm de long, $${b}$ cm de large et $${H}$ cm de haut. On y verse $${n}$ L d'eau.${fig(`Aquarium en forme de pavé droit, de ${a} cm de long, ${b} cm de large et ${H} cm de haut. L'eau occupe la partie basse, sa hauteur est marquée d'un point d'interrogation.`, polygone([[0, 0], [W, 0], [W + D[0], D[1]], [W + D[0], D[1] - E], [D[0], D[1] - E], [0, -E]], { fond: C.bleu, f: 0.25, w: 0 }) + L(0, -E, W, -E, { c: C.bleu }) + L(W, -E, W + D[0], D[1] - E, { c: C.bleu }) + prisme([[0, 0], [W, 0], [W, -P], [0, -P]], D) + T(W / 2, 19, cm(a)) + T(W + 32, 6, cm(b), { a: 'start' }) + T(-8, -P + 12, cm(H), { a: 'end' }) + T(-8, -E / 2 + 5, '?', { a: 'end', c: C.bleu, g: 800, t: 17 }))}**Quelle est la hauteur de l'eau, en cm ?** Ne pas arrondir.`, answer: rep(e),
hint1: 'L\'eau forme un pavé droit. Tu connais son volume et sa base : que cherches-tu ?', hint2: `$${n}$ L $= ${nb(1000 * n)}$ cm³. L'aire du fond est $${a} \\times ${b} = ${nb(a * b)}$ cm².`,
solution: `On convertit le volume d'eau : $${n}$ L $= ${nb(1000 * n)}$ cm³.\n\nL'aire du fond est $${a} \\times ${b} = ${nb(a * b)}$ cm².\n\nLa hauteur vérifie $${nb(a * b)} \\times h = ${nb(1000 * n)}$, donc $h = ${nb(1000 * n)} \\div ${nb(a * b)} = ${nb(e)}$. L'eau monte à $${nb(e)}$ cm.`,
fautes: [{ a: rep(H - e), m: 'C\'est la hauteur qui reste vide au-dessus de l\'eau.' }, { a: [rep(e / 10), rep(e / 100), rep(e * 10), rep(Math.round(e * 1000) / 1e6)], m: 'La méthode est bonne, mais vérifie la conversion : combien de cm³ y a-t-il dans un litre ?' }, { a: rep(H), m: 'C\'est la hauteur de l\'aquarium. Est-il rempli jusqu\'en haut ?' }]
});
}
],
4: [
() => {
const [a, b, H, x] = cherche(() => [rnd(6, 11), rnd(7, 14), rnd(16, 30), rnd(8, 26)], ([p, q, z, k]) => k < z - 2 && k > z / 3 && k !== z / 2 && q !== p && Math.abs(p * k / z * 10 - Math.round(p * k / z * 10)) < 1e-9 && p * k / z !== p / 2 && p * k !== z * (z - k) && p * q * z <= 2100), y = Math.round(a * x * 10 / H) / 10, u = Math.min(118 / H, 200 / (a + H + 1.1 * b)), A = a * u, D = [b * u * 0.55, -b * u * 0.36];
const bac = (X, W, P, E) => { const m = (p) => [p[0] + X, p[1]]; return polygone([[0, 0], [W, 0], [W + D[0], D[1]], [W + D[0], D[1] - E], [D[0], D[1] - E], [0, -E]].map(m), { fond: C.bleu, f: 0.25, w: 0 }) + L(X, -E, X + W, -E, { c: C.bleu }) + L(X + W, -E, X + W + D[0], D[1] - E, { c: C.bleu }) + prisme([[0, 0], [W, 0], [W, -P], [0, -P]].map(m), D); };
const X2 = A + D[0] + 74;
return exo({
title: 'La brique de jus que l\'on couche', skill: 'Raisonner avec un volume qui ne change pas',
statement: `Une brique de jus fermée a la forme d'un pavé droit. Debout, elle mesure $${a}$ cm sur $${b}$ cm au sol et $${H}$ cm de haut. Le jus monte à $${x}$ cm. On couche la brique sur sa face de $${b}$ cm sur $${H}$ cm.${fig(`À gauche, la brique debout : ${a} cm sur ${b} cm au sol, ${H} cm de haut, le jus monte à ${x} cm. À droite, la même brique couchée sur sa face de ${b} cm sur ${H} cm : la hauteur du jus est marquée d'un point d'interrogation.`, bac(0, A, H * u, x * u) + T(A / 2, 19, cm(a)) + T(A + D[0] / 2 + 8, 10, cm(b), { a: 'start' }) + T(-8, -H * u + 10, cm(H), { a: 'end' }) + T(-8, -x * u / 2 + 5, cm(x), { a: 'end', c: C.bleu }) + bac(X2, H * u, A, y * u) + T(X2 + H * u / 2, 19, cm(H)) + T(X2 - 8, -y * u / 2 + 6, '?', { a: 'end', c: C.bleu, g: 800, t: 17 }))}**À quelle hauteur monte alors le jus, en cm ?** Ne pas arrondir.`, answer: rep(y),
hint1: 'Qu\'est-ce qui ne change pas quand on couche la brique ?', hint2: `Le volume de jus est $${a} \\times ${b} \\times ${x} = ${nb(a * b * x)}$ cm³. Quelle est l'aire de la face posée sur la table ?`,
solution: `Le volume de jus ne change pas : $${a} \\times ${b} \\times ${x} = ${nb(a * b * x)}$ cm³.\n\nCouchée, la brique est posée sur une face d'aire $${b} \\times ${H} = ${nb(b * H)}$ cm².\n\nLa hauteur du jus est donc $${nb(a * b * x)} \\div ${nb(b * H)} = ${nb(y)}$ cm.`,
fautes: [{ a: String(x), m: 'C\'est la hauteur du jus quand la brique est debout. La face posée sur la table a changé : la hauteur change aussi.' }, { a: String(a * b * x), m: 'C\'est le volume de jus, en cm³. Il reste à trouver sa hauteur sur la nouvelle face.' }, { a: rep(a - y), m: 'C\'est la hauteur d\'air au-dessus du jus, une fois la brique couchée.' }, { a: rep(Math.round(b * x / H * 100) / 100), m: 'C\'est ce qu\'on obtient en couchant la brique sur son autre face. Relis les dimensions de la face posée.' }, { a: String(H - x), m: 'C\'est la hauteur d\'air quand la brique est debout.' }]
});
},
() => {
const [r, h, R] = cherche(() => [rnd(3, 10), rnd(4, 18), rnd(3, 10)], ([p, k, q]) => { const y = p * p * k / (q * q); return p !== q && q !== p * p && Math.abs(y * 10 - Math.round(y * 10)) < 1e-9 && y >= 1.5 && y <= 22 && p * p * k <= 1000 && y !== p && y !== q; }), y = r * r * h / (R * R), z = 5, k = Math.min(7, 88 / (r + R)), E = Math.max(h, y) * z + 26, g = r * k, G2 = R * k, X = g + 74 + G2;
return exo({
title: 'Transvaser l\'eau d\'un vase dans un autre', skill: 'Comparer deux cylindres de même volume',
statement: `Deux vases ont la forme de cylindres de révolution. Le premier a un rayon de $${r}$ cm et l'eau y monte à $${h}$ cm. On verse toute cette eau dans le second, qui est vide et a un rayon de $${R}$ cm. Rien ne déborde.${fig(`À gauche, un vase cylindrique de rayon ${r} cm : l'eau y monte à ${h} cm. À droite, un vase cylindrique de rayon ${R} cm : la hauteur de l'eau est marquée d'un point d'interrogation.`, cyl(0, -E, g, E, h * z) + cyl(X, -E, G2, E, y * z) + T(-g - 8, -h * z / 2 + 5, cm(h), { a: 'end', c: C.bleu }) + T(X + G2 + 8, -y * z / 2 + 5, '?', { a: 'start', c: C.bleu, g: 800, t: 17 }) + T(0, g * 0.28 + 20, `rayon ${r} cm`) + T(X, G2 * 0.28 + 20, `rayon ${R} cm`))}**À quelle hauteur l'eau monte-t-elle dans le second vase, en cm ?** Ne pas arrondir.`, answer: rep(y),
hint1: 'Le volume d\'eau est le même dans les deux vases. Écris-le sans remplacer $\\pi$ par une valeur approchée.', hint2: `Le volume d'eau est $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³. L'aire du fond du second vase est $${R * R}\\pi$ cm².`,
solution: `Le volume d'eau est $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³.\n\nLe fond du second vase a une aire de $\\pi \\times ${R}^2 = ${R * R}\\pi$ cm².\n\nLa hauteur de l'eau est le quotient de ces deux nombres. Le nombre $\\pi$ se simplifie : $${r * r * h} \\div ${R * R} = ${nb(y)}$ cm.`,
fautes: [{ a: rep(Math.round(h * r / R * 100) / 100), m: 'Tu as utilisé les rayons sans les mettre au carré. Compare plutôt les aires des deux fonds.' }, { a: String(h), m: 'C\'est la hauteur dans le premier vase. Le second n\'a pas le même fond : la hauteur change.' }, { a: rep(Math.round(h * R * R / (r * r) * 100) / 100), m: `Tu as inversé les deux vases. Le second est plus ${R > r ? 'large' : 'étroit'} : l'eau y monte-t-elle plus haut ou moins haut ?` }, { a: [String(r * r * h), rep(Math.round(Math.PI * r * r * h)), rep(Math.round(Math.PI * r * r * h * 10) / 10)], m: 'C\'est le volume d\'eau, et non sa hauteur. Il faut maintenant l\'aire du fond du second vase.' }]
});
},
() => {
const vol = (A, B) => range(Math.ceil(Math.min(A, B) / 2) - 1).map((k) => (A - 2 * k - 2) * (B - 2 * k - 2) * (k + 1));
const [A, B] = cherche(() => [rnd(10, 26), rnd(9, 15)], ([p, q]) => { const v = vol(p, q), m = Math.max(...v); return p >= q && p <= 2 * q && v.filter((t) => t === m).length === 1; }), v = vol(A, B), m = Math.max(...v), x = v.indexOf(m) + 1, k = 210 / A, c = Math.max(26, x * k), W = A * k, H = Math.max(B * k, 84);
return exo({
title: 'La plus grande boîte sans couvercle', skill: 'Chercher le plus grand volume par essais',
statement: `Dans un carton rectangulaire de $${A}$ cm sur $${B}$ cm, on découpe un même carré à chaque coin. On relève les quatre bords : on obtient une boîte sans couvercle. Le côté des carrés est un nombre entier de centimètres.${fig(`Rectangle de ${A} cm sur ${B} cm. Un carré est découpé à chaque coin. Le côté des carrés est marqué d'un point d'interrogation. Les plis sont en pointillés.`, rect(0, 0, W, H) + [[0, 0], [W - c, 0], [0, H - c], [W - c, H - c]].map(([p, q]) => rect(p, q, c, c, { fond: C.gris, f: 0.25 })).join('') + L(c, c, W - c, c, PT) + L(c, H - c, W - c, H - c, PT) + L(c, c, c, H - c, PT) + L(W - c, c, W - c, H - c, PT) + T(W / 2, -8, cm(A)) + T(W + 8, H / 2 + 5, cm(B), { a: 'start' }) + T(c / 2, c / 2 + 6, '?', { g: 800, t: 17 }))}**Quel est le plus grand volume que l'on peut obtenir, en cm³ ?**`, answer: String(m),
hint1: 'Essaie avec des carrés de $1$ cm de côté. Quelles sont alors les trois dimensions de la boîte ?', hint2: `Avec des carrés de $1$ cm, la boîte mesure $${A - 2}$ cm sur $${B - 2}$ cm, et $1$ cm de haut. Son volume est $${v[0]}$ cm³. Essaie $2$ cm, puis $3$ cm…`,
solution: `Avec des carrés de côté $x$ cm, chaque dimension du carton perd **deux** fois $x$ cm, et la boîte a pour hauteur $x$ cm.\n\n| Côté (cm) | Boîte (cm) | Volume (cm³) |\n|---|---|---|\n${v.map((t, i) => `| $${i + 1}$ | $${A - 2 * i - 2} \\times ${B - 2 * i - 2} \\times ${i + 1}$ | $${nb(t)}$ |`).join('\n')}\n\nLe plus grand volume est $${nb(m)}$ cm³, avec des carrés de $${x}$ cm de côté.`,
fautes: [{ a: String(x), m: 'C\'est peut-être un côté de carré. On demande un volume, en cm³.' }, { a: v.filter((t) => t !== m).map(String), m: 'On peut obtenir ce volume, mais on peut faire mieux. As-tu essayé tous les côtés entiers possibles ?' }, { a: String(A * B), m: 'C\'est l\'aire du carton, en cm². On cherche le volume de la boîte.' }, { a: range(Math.min(A, B) - 1).map((i) => String((A - i - 1) * (B - i - 1) * (i + 1))).filter((t) => !v.map(String).includes(t)), m: 'On découpe un carré à chaque bout : combien de fois son côté est-il enlevé à chaque dimension du carton ?' }]
});
},
() => {
const [a, b, c] = tri([3, 4, 5, 6, 7]), h = cherche(() => rnd(4, 16), (x) => ![a, b, c].includes(x)), P = a + b + c, k = 262 / P, H = Math.min(100, Math.max(56, h * k)), Q = patron([[0, 0], [a * k, 0], [a * k, b * k]], H, 1, 1), S = Q.haut[0], y = Q.bas[0][1] + 16, V = a * b / 2 * h;
return exo({
title: 'Du patron au volume', skill: 'Retrouver les dimensions d\'un prisme sur son patron',
statement: `Voici le patron d'un prisme droit. Ses bases sont des triangles rectangles. Le dessin n'est pas à l'échelle. ${fig(`Patron d'un prisme droit. Les trois faces latérales, côte à côte, forment un grand rectangle de ${txt(P)} cm de long et ${h} cm de large. Les deux bases sont des triangles rectangles : un côté de l'angle droit mesure ${txt(a)} cm et le côté opposé à l'angle droit mesure ${txt(c)} cm. L'autre côté de l'angle droit n'est pas indiqué.`, Q.d + droit(Q.haut[1], Q.haut[0], Q.haut[2]) + droit(Q.bas[1], Q.bas[0], Q.bas[2]) + T(S[0] - 8, S[1] / 2 + 5, cm(a), { a: 'end' }) + cote(Q.haut[2], S, cm(c), Q.haut[1]) + T(Q.X[3] + 8, H / 2 + 5, cm(h), { a: 'start' }) + fleche([P * k / 2, y], [0, y], { c: C.rouge }) + fleche([P * k / 2, y], [P * k, y], { c: C.rouge }) + T(P * k / 2, y + 19, cm(P), { c: C.rouge }))}**Quel est le volume du prisme, en cm³ ?** Ne pas arrondir.`, answer: rep(V),
hint1: 'La longueur du grand rectangle est le périmètre du triangle. Quelle longueur peux-tu en déduire ?', hint2: `Le côté qui manque mesure $${nb(P)} - ${nb(a)} - ${nb(c)} = ${nb(b)}$ cm. Calcule maintenant l'aire du triangle.`,
solution: `Le grand rectangle a pour longueur le périmètre du triangle. Le côté qui manque mesure donc $${nb(P)} - ${nb(a)} - ${nb(c)} = ${nb(b)}$ cm.\n\nL'aire d'une base est $\\dfrac{${nb(a)} \\times ${nb(b)}}{2} = ${nb(a * b / 2)}$ cm².\n\nLa hauteur du prisme est la largeur du grand rectangle, $${h}$ cm. Le volume est $${nb(a * b / 2)} \\times ${h} = ${nb(V)}$ cm³.`,
fautes: [{ a: rep(a * c / 2 * h), m: 'Tu as utilisé les deux longueurs écrites sur le triangle. Elles ne sont pas toutes les deux des côtés de l\'angle droit.' }, { a: rep(a * b * h), m: MOITIE }, { a: rep(P * h), m: 'C\'est l\'aire du grand rectangle, donc des trois faces latérales. On demande un volume.' }, { a: rep(a * b / 2), m: 'C\'est l\'aire d\'une base, en cm². Il reste à utiliser la hauteur du prisme.' }]
});
},
() => {
const fin = 'Le volume exact s\'écrit $n\\pi$ cm³. **Combien vaut $n$ ?**', sk = 'Ajouter ou soustraire des volumes de cylindres';
if (pick([0, 1])) {
const [R, r, H, h] = cherche(() => [rnd(9, 15), rnd(5, 11), rnd(5, 10), rnd(5, 10)], ([p, q, s, t]) => p >= q + 3 && s !== t), n = R * R * H + r * r * h, k = 7;
return exo({
title: 'Une pièce faite de deux cylindres', skill: sk,
statement: `Un gâteau de fête a deux étages. Ce sont des cylindres de révolution posés l'un sur l'autre. L'étage du bas a un diamètre de $${2 * R}$ cm et une hauteur de $${H}$ cm. Celui du haut a un diamètre de $${2 * r}$ cm et une hauteur de $${h}$ cm.${fig(`Gâteau à deux étages. En bas, un cylindre de diamètre ${2 * R} cm et de hauteur ${H} cm. En haut, un cylindre de diamètre ${2 * r} cm et de hauteur ${h} cm.`, cyl(0, 0, R * k, H * k) + rect(-r * k, -h * k, 2 * r * k, h * k, { fond: C.fond, f: 1, w: 0 }) + ellipse(0, 0, r * k, r * k * 0.28, { fond: C.fond, f: 1, w: 0 }) + cyl(0, -h * k, r * k, h * k) + T(R * k + 8, H * k / 2 + 5, cm(H), { a: 'start' }) + T(r * k + 8, -h * k / 2 - 6, cm(h), { a: 'start' }) + T(0, H * k + R * k * 0.28 + 20, `diamètre ${2 * R} cm`) + T(0, -h * k - r * k * 0.28 - 8, `diamètre ${2 * r} cm`))}${fin}`, answer: String(n),
hint1: 'Calcule séparément le volume de chaque étage, en gardant $\\pi$.', hint2: `L'étage du bas a un rayon de $${R}$ cm. Son volume est $\\pi \\times ${R}^2 \\times ${H} = ${nb(R * R * H)}\\pi$ cm³.`,
solution: `Étage du bas : le rayon est $${2 * R} \\div 2 = ${R}$ cm, le volume est $\\pi \\times ${R}^2 \\times ${H} = ${nb(R * R * H)}\\pi$ cm³.\n\nÉtage du haut : le rayon est $${2 * r} \\div 2 = ${r}$ cm, le volume est $\\pi \\times ${r}^2 \\times ${h} = ${nb(r * r * h)}\\pi$ cm³.\n\nEn tout : $${nb(R * R * H)}\\pi + ${nb(r * r * h)}\\pi = ${nb(n)}\\pi$ cm³, donc $n = ${nb(n)}$.`,
fautes: [{ a: String(4 * n), m: DIAM }, { a: [String(R * R * H), String(r * r * h)], m: 'C\'est le volume d\'un seul étage. Le gâteau en a deux.' }, { a: String(2 * R * H + 2 * r * h), m: DOUBLE + ' Reprends l\'aire de chaque base.' }, { a: String(R * R * (H + h)), m: 'Tu as pris le même rayon pour les deux étages. Celui du haut est plus petit.' }, { a: [String(Math.round(Math.PI * n)), rep(Math.round(Math.PI * n * 10) / 10)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }]
});
}
const [R, r, l] = cherche(() => [rnd(4, 10), rnd(2, 8), 5 * rnd(4, 20)], ([p, q]) => q < p && p - q <= 3), n = (R * R - r * r) * l, o = 62 / R;
return exo({
title: 'Une pièce faite de deux cylindres', skill: sk,
statement: `Un tuyau en béton a la forme d'un cylindre de révolution, percé d'un trou cylindrique sur toute sa longueur. Il est long de $${l}$ cm. Son diamètre extérieur est $${2 * R}$ cm. Le diamètre du trou est $${2 * r}$ cm.${fig(`Tuyau vu debout. Diamètre extérieur ${2 * R} cm, diamètre du trou ${2 * r} cm, longueur ${l} cm.`, cyl(0, 0, 62, 100) + ellipse(0, 0, r * o, r * o * 0.28, { fond: C.fond, f: 1 }) + T(70, 56, cm(l), { a: 'start' }))}On cherche le volume de béton. ${fin}`, answer: String(n),
hint1: 'Imagine le cylindre plein, puis enlève le trou.', hint2: `Le cylindre plein a un rayon de $${R}$ cm. Son volume est $\\pi \\times ${R}^2 \\times ${l} = ${nb(R * R * l)}\\pi$ cm³.`,
solution: `Cylindre plein : le rayon est $${2 * R} \\div 2 = ${R}$ cm, le volume est $\\pi \\times ${R}^2 \\times ${l} = ${nb(R * R * l)}\\pi$ cm³.\n\nTrou : le rayon est $${2 * r} \\div 2 = ${r}$ cm, le volume est $\\pi \\times ${r}^2 \\times ${l} = ${nb(r * r * l)}\\pi$ cm³.\n\nBéton : $${nb(R * R * l)}\\pi - ${nb(r * r * l)}\\pi = ${nb(n)}\\pi$ cm³, donc $n = ${nb(n)}$.`,
fautes: [{ a: String(4 * n), m: DIAM }, { a: String((R - r) ** 2 * l), m: 'Tu as soustrait les rayons, puis calculé un carré. Calcule d\'abord chaque volume, puis soustrais.' }, { a: String(R * R * l), m: 'C\'est le volume du cylindre plein. Le tuyau est percé.' }, { a: String((R * R + r * r) * l), m: 'Tu as ajouté le volume du trou. Il n\'y a pas de béton dans le trou.' }, { a: [String(Math.round(Math.PI * n)), rep(Math.round(Math.PI * n * 10) / 10)], m: 'C\'est une valeur approchée du volume. On demande le nombre qui multiplie $\\pi$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G6"] = "0fbc98";
