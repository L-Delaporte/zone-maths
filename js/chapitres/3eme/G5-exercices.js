// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d);
const H2V = "Rappels : volume d'un prisme droit ou d'un cylindre = aire de la base × hauteur ; volume d'une pyramide ou d'un cône = $\\frac{1}{3}$ × aire de la base × hauteur.";
const H2S = "Rappel : la section d'une pyramide ou d'un cône par un plan parallèle à la base est une réduction de la base, de rapport $k = \\frac{\\text{distance du sommet au plan}}{\\text{hauteur}}$ ; les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.";
const H2R = "Rappel : dans le repère $(A ; x, y, z)$ d'un pavé droit, chaque sommet est repéré par trois nombres $(x ; y ; z)$ : abscisse le long de $[AB]$, ordonnée le long de $[AD]$, altitude le long de $[AE]$.";
const natSection = () => {
const items = [
['un pavé droit', 'parallèle à une face', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze']],
['un cube', 'parallèle à une face', 'Un carré', ['Un rectangle non carré', 'Un triangle', 'Un disque']],
['un cylindre de révolution', "perpendiculaire à son axe (parallèle aux bases)", 'Un disque de même rayon que la base', ['Un rectangle', 'Une ellipse', 'Un disque plus petit que la base']],
['un cylindre de révolution', 'parallèle à son axe', 'Un rectangle', ['Un disque', 'Un triangle', 'Un carré dans tous les cas']],
['un cône de révolution', 'parallèle à sa base', 'Un disque, réduction de la base', ['Un triangle', 'Un disque de même rayon que la base', 'Un rectangle']],
['une pyramide à base carrée', 'parallèle à sa base', 'Un carré, réduction de la base', ['Un triangle', 'Un rectangle non carré', 'Un carré de même côté que la base']],
['une sphère', 'qui la traverse', 'Un cercle', ['Un disque', 'Une sphère plus petite', 'Un carré']],
['un pavé droit', 'parallèle à une arête', 'Un rectangle', ['Un triangle', 'Un cercle', 'Un pentagone']],
['un prisme droit à base triangulaire', 'parallèle à ses bases', 'Un triangle superposable à la base', ['Un rectangle', 'Un triangle plus petit que la base', 'Un disque']],
['une pyramide à base triangulaire', 'parallèle à sa base', 'Un triangle, réduction de la base', ['Un triangle superposable à la base', 'Un carré', 'Un rectangle']],
['une boule', 'qui la traverse', 'Un disque', ['Un cercle', 'Une boule plus petite', 'Un carré']],
['un prisme droit à base triangulaire', 'parallèle à une arête latérale', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze']]
];
if (this.randInt(0, 1)) {
const kind = this.randChoice(['pave', 'cylB', 'cylA']);
if (kind === 'pave') {
const [L, l, h] = this.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]).slice(0, 3).sort((x, y) => y - x);
const face = this.randChoice(['ABCD', 'ABFE', 'ADHE']); const d = { ABCD: [L, l], ABFE: [L, h], ADHE: [l, h] }[face];
const others = [[L, l], [L, h], [l, h]].filter(p => p[0] !== d[0] || p[1] !== d[1]);
return this._h3b_mk({
title: "Nature et dimensions d'une section plane", type: 'mcq',
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $AD = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par un plan parallèle à la face $${face}$.\n**Quelle est la section obtenue ?**`,
options: [`Un rectangle de ${d[0]} cm sur ${d[1]} cm`, ...others.map(p => `Un rectangle de ${p[0]} cm sur ${p[1]} cm`), `Un triangle rectangle de côtés ${d[0]} cm et ${d[1]} cm`],
hint1: `La section d'un pavé droit par un plan parallèle à une face est un rectangle superposable à cette face.`,
hint2: `Repère les deux arêtes qui forment la face $${face}$.`,
solution: `La section est un rectangle superposable à la face $${face}$, donc de dimensions $${d[0]}\\text{ cm}$ et $${d[1]}\\text{ cm}$ : **un rectangle de ${d[0]} cm sur ${d[1]} cm**.`,
_v: { k: 'G5.natNum', kind, L, l, h, face }
});
}
const r = this.randInt(2, 9); let h = this.randInt(4, 15); if (h === 2 * r || h === r) h += 1;
const axe = kind === 'cylA';
const good = axe ? `Un rectangle de ${2 * r} cm sur ${h} cm` : `Un disque de rayon ${r} cm`;
const bad = axe ? [`Un rectangle de ${r} cm sur ${h} cm`, `Un disque de rayon ${r} cm`, `Un triangle de base ${2 * r} cm et de hauteur ${h} cm`]
: [`Un disque de rayon ${2 * r} cm`, `Un rectangle de ${2 * r} cm sur ${h} cm`, `Un cercle de rayon ${r} cm`];
return this._h3b_mk({
title: "Nature et dimensions d'une section plane", type: 'mcq',
statement: `Un cylindre de révolution a pour rayon de base $${r}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$. On le coupe par un plan ${axe ? 'qui contient son axe' : 'parallèle à ses bases'}.\n**Quelle est la section obtenue ?**`,
options: [good, ...bad],
hint1: axe ? "Un plan qui contient l'axe coupe chaque base selon un diamètre." : 'Une section parallèle aux bases est superposable à une base.',
hint2: 'Attention à ne pas confondre rayon et diamètre, ni disque (surface) et cercle (ligne).',
solution: axe ? `Le plan contient l'axe : il coupe chaque base selon un diamètre de longueur $2 \\times ${r} = ${2 * r}\\text{ cm}$ et les côtés de la section sont des génératrices de longueur $${h}\\text{ cm}$. La section est **un rectangle de ${2 * r} cm sur ${h} cm**.`
: `Le plan est parallèle aux bases : la section est un disque superposable à une base, donc **un disque de rayon ${r} cm** (la section est pleine : c'est un disque et non un cercle).`,
_v: { k: 'G5.natNum', kind, r, h }
});
}
const RECT = 'Ce solide n\'est pas un pavé : un plan parallèle à la base donne la **forme** de la base.', TAILLE = 'Une pyramide rétrécit quand on monte : la section ne peut pas être aussi grande que la base.', FACES = 'Les triangles sont les faces de côté. Un plan parallèle à la base donne la forme de la base.', AXE = 'Le plan contient l\'axe : il traverse les deux bases et suit la hauteur. La largeur est la même en haut et en bas.', CREUX = 'Une sphère est creuse, comme un ballon : la section n\'est qu\'une ligne.', PLEIN = 'Une boule est pleine, comme une bille : la section a un intérieur.', CENTRE = 'La section est plus grande quand le plan se rapproche du centre. Où passe-t-il ici ?', ROND = 'Ce solide est rond : le plan ne coupe aucune arête droite.';
items.push(
['un cylindre de révolution', 'qui contient son axe', 'Un rectangle', [['Un disque', 'Un disque s\'obtient quand le plan est perpendiculaire à l\'axe.'], ['Un triangle', AXE], ['Un trapèze', AXE]]],
['une pyramide à base rectangulaire', 'parallèle à sa base', 'Un rectangle, réduction de la base', [['Un triangle', FACES], ['Un rectangle superposable à la base', TAILLE], ['Un trapèze', 'Les trapèzes sont les morceaux des faces de côté. Un plan parallèle à la base donne la forme de la base.']]],
['un prisme droit à base hexagonale', 'parallèle à ses bases', 'Un hexagone superposable à la base', [['Un rectangle', RECT], ['Un hexagone plus petit que la base', 'Un prisme garde la même largeur du bas jusqu\'en haut.'], ['Un disque', 'Ce solide n\'a que des faces planes : la section n\'a que des bords droits.']]],
['une pyramide à base hexagonale', 'parallèle à sa base', 'Un hexagone, réduction de la base', [['Un triangle', FACES], ['Un hexagone superposable à la base', TAILLE], ['Un rectangle', RECT]]],
['une sphère', 'qui passe par son centre', 'Un cercle de même rayon que la sphère', [['Un disque de même rayon que la sphère', CREUX], ['Un cercle de rayon plus petit que celui de la sphère', CENTRE], ['Un carré', ROND]]],
['une boule', 'qui passe par son centre', 'Un disque de même rayon que la boule', [['Un cercle de même rayon que la boule', PLEIN], ['Un disque de rayon plus petit que celui de la boule', CENTRE], ['Un carré', ROND]]]);
const OBJET = { 'un cylindre de révolution': ['une bûche en forme de cylindre de révolution', 'un fromage en forme de cylindre de révolution'], 'un cône de révolution': ['une bougie en forme de cône de révolution', 'un tas de sable en forme de cône de révolution'], 'un pavé droit': ['une brique en forme de pavé droit', 'une plaque de beurre en forme de pavé droit'], 'un cube': ['un morceau de fromage en forme de cube'], 'une pyramide à base carrée': ['une bougie en forme de pyramide à base carrée'], 'une boule': ['une orange, assimilée à une boule,'], 'une sphère': ['un ballon, assimilé à une sphère,'], 'un prisme droit à base triangulaire': ['un chocolat en forme de prisme droit à base triangulaire'] };
const forme = this.randChoice(['Un rectangle', 'Un carré', 'Un disque', 'Un cercle', 'Un triangle', 'Un hexagone']), i = this.randChoice(items.map((x, k) => k).filter((k) => items[k][2].startsWith(forme)));
const [solide, plan, good, faux] = items[i], bad = faux.map((x) => (Array.isArray(x) ? x[0] : x)), sol = OBJET[solide] && Math.random() < 0.5 ? this.randChoice(OBJET[solide]) : solide, pl = /^un ballon/.test(sol) ? plan.replace('qui la', 'qui le') : plan;
return this._h3b_mk({
title: "Nature d'une section plane", type: 'mcq',
statement: `On coupe ${sol} par un plan ${pl}.\n**Quelle est la nature de la section obtenue ?**`,
options: [good, ...bad], fautes: faux.filter(Array.isArray).map(([a, m]) => ({ a, m })),
hint1: "Imagine le solide coupé « en tranche » dans la direction indiquée : quelle forme a la tranche ?",
hint2: /cylindre/.test(sol) ? "Pense à une bûche : le plan en fait-il des rondelles, ou la fend-il dans la longueur ?" : /cône|pyramide/.test(sol) ? "La section a la forme de la base. Et sa taille ? Que devient la largeur du solide quand on s'approche du sommet ?" : /sphère|boule/.test(sol) ? "Une sphère est creuse, comme un ballon ; une boule est pleine, comme une bille. La section est-elle creuse ou pleine ?" : "Quelles faces le plan coupe-t-il ? Chaque face coupée donne un côté de la section.",
solution: `En coupant ${sol} par un plan ${pl}, on obtient : **${good.toLowerCase()}**.`,
_v: { k: 'G5.natSection', i }
});
};
const volSolide = () => {
const kind = this.randChoice(['pave', 'prisme', 'cyl', 'pyr', 'cone']);
let st, ans, sol, hint1, vp;
if (kind === 'pave') {
const a = this.randInt(2, 12), b = this.randInt(2, 10), c = this.randInt(2, 9); ans = a * b * c; vp = [a, b, c];
st = `Un pavé droit a pour dimensions $${a}\\text{ cm}$, $${b}\\text{ cm}$ et $${c}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
hint1 = "Le volume d'un pavé droit est le produit de ses trois dimensions.";
sol = `$$\\mathcal{V} = ${a} \\times ${b} \\times ${c} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
} else if (kind === 'prisme') {
const a = this.randInt(3, 10), b = this.randInt(2, 8) * 2, h = this.randInt(4, 15); ans = a * b / 2 * h; vp = [a, b, h];
st = `Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}\\text{ cm}$ et $${b}\\text{ cm}$ ; sa hauteur est $${h}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
hint1 = "Calcule d'abord l'aire de la base (un triangle rectangle), puis multiplie par la hauteur du prisme.";
sol = `Aire de la base : $\\frac{${a} \\times ${b}}{2} = ${a * b / 2}\\text{ cm}^2$.\n$$\\mathcal{V} = ${a * b / 2} \\times ${h} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
} else if (kind === 'cyl') {
const r = this.randInt(2, 9), h = this.randInt(3, 15); ans = r * r * h; vp = [r, h, 0];
st = `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$ : donner $n$.**`;
hint1 = "La base est un disque : calcule son aire en gardant $\\pi$, puis multiplie par la hauteur.";
sol = `$$\\mathcal{V} = \\pi \\times ${r}^2 \\times ${h} = ${ans}\\pi$$\nDonc $n = ${ans}$.`;
} else if (kind === 'pyr') {
const a = this.randInt(2, 10), b = this.randInt(2, 10), h = this.randInt(1, 6) * 3; ans = a * b * h / 3; vp = [a, b, h];
st = `Une pyramide a pour base un rectangle de $${a}\\text{ cm}$ sur $${b}\\text{ cm}$ et pour hauteur $${h}\\text{ cm}$.\n**Calculer son volume, en $\\text{cm}^3$.**`;
hint1 = "Calcule l'aire du rectangle de base, multiplie par la hauteur, et n'oublie pas le facteur propre aux pyramides.";
sol = `$$\\mathcal{V} = \\frac{1}{3} \\times ${a} \\times ${b} \\times ${h} = ${ans}$$\nLe volume est $${ans}\\text{ cm}^3$.`;
} else {
const r = this.randInt(2, 9), h = this.randInt(1, 6) * 3; ans = r * r * h / 3; vp = [r, h, 0];
st = `Un cône de révolution a un rayon de base de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$ : donner $n$.**`;
hint1 = "Calcule l'aire du disque de base (en gardant $\\pi$), multiplie par la hauteur, puis applique le facteur propre aux cônes.";
sol = `$$\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${ans}\\pi$$\nDonc $n = ${ans}$.`;
}
return this._h3b_mk({
title: { pave: "Volume d'un pavé droit", prisme: "Volume d'un prisme droit", cyl: "Volume d'un cylindre", pyr: "Volume d'une pyramide", cone: "Volume d'un cône" }[kind],
statement: st, answer: String(ans), hint1, hint2: H2V, solution: sol,
_v: { k: 'G5.vol', kind, a: vp[0], b: vp[1], c: vp[2] }
});
};
const repere = () => {
const L = this.randInt(2, 8), l = this.randInt(2, 6), h = this.randInt(2, 6);
const c = { B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
const n = this.randChoice(Object.keys(c)); const v = c[n];
return this._h3b_mk({
title: "Se repérer dans un pavé droit",
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L}`, `${l}`, `${h}`], axes: true })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$ (en unités). On se place dans le repère d'origine $A$, l'axe des abscisses suivant $[AB]$, celui des ordonnées suivant $[AD]$ et celui des altitudes suivant $[AE]$.\n**Quelles sont les coordonnées du sommet $${n}$ ?** (réponse sous la forme $(x ; y ; z)$)`,
answer: `(${v[0]};${v[1]};${v[2]})`,
hint1: `Pour aller de $A$ à $${n}$ en suivant les arêtes, de combien avance-t-on dans la direction de $[AB]$, puis de $[AD]$, puis de $[AE]$ ?`,
hint2: H2R,
solution: `Depuis $A$ : on avance de $${v[0]}$ selon $[AB]$, de $${v[1]}$ selon $[AD]$ et de $${v[2]}$ selon $[AE]$.\nDonc $${n}(${v[0]} ; ${v[1]} ; ${v[2]})$.`,
_v: { k: 'G5.repere', n, L, l, h }
});
};
const fas = () => {
const n = this.randChoice([3, 4, 5, 6, 8]); const kind = this.randChoice(['prisme', 'pyr']); const what = this.randChoice(['faces', 'arêtes', 'sommets']);
const nomBase = { 3: 'triangulaire', 4: 'quadrilatère', 5: 'pentagonale', 6: 'hexagonale', 8: 'octogonale' }[n];
const nb = kind === 'prisme' ? { faces: n + 2, 'arêtes': 3 * n, sommets: 2 * n }[what] : { faces: n + 1, 'arêtes': 2 * n, sommets: n + 1 }[what];
const sol = kind === 'prisme'
? { faces: `deux bases et ${n} faces latérales (rectangles) : $2 + ${n} = ${nb}$ faces`, 'arêtes': `${n} arêtes par base et ${n} arêtes latérales : $${n} + ${n} + ${n} = ${nb}$ arêtes`, sommets: `${n} sommets par base : $2 \\times ${n} = ${nb}$ sommets` }[what]
: { faces: `une base et ${n} faces latérales (triangles) : $1 + ${n} = ${nb}$ faces`, 'arêtes': `${n} arêtes pour la base et ${n} arêtes reliant la base au sommet : $${n} + ${n} = ${nb}$ arêtes`, sommets: `${n} sommets de la base et le sommet principal : $${n} + 1 = ${nb}$ sommets` }[what];
return this._h3b_mk({
title: 'Patrons et solides : compter faces, arêtes, sommets',
statement: `On considère ${kind === 'prisme' ? 'un prisme droit' : 'une pyramide'} à base ${nomBase === 'quadrilatère' ? 'quadrilatère' : nomBase} (la base a ${n} côtés).\n**Combien ce solide a-t-il ${what === 'arêtes' ? "d'arêtes" : 'de ' + what} ?**`,
answer: String(nb),
hint1: kind === 'prisme' ? "Dessine (ou imagine) le patron : deux bases superposables reliées par des rectangles." : "Imagine le patron : une base et des triangles qui se rejoignent au sommet.",
hint2: "Rappel : un prisme droit a deux bases parallèles et superposables et des faces latérales rectangulaires ; une pyramide a une seule base et des faces latérales triangulaires qui ont un sommet commun.",
solution: `Ce solide a ${sol}.`,
_v: { k: 'G5.fas', n, kind, what }
});
};
const secPave = () => {
const L = this.randInt(3, 12), l = this.randInt(2, 9), h = this.randInt(2, 8);
const face = this.randChoice(['ABFE', 'BCGF', 'ABCD']);
const dims = { ABFE: [L, h, 'parallèle à la face $ABFE$'], BCGF: [l, h, 'parallèle à la face $BCGF$'], ABCD: [L, l, 'parallèle à la base $ABCD$'] }[face];
const A = dims[0] * dims[1];
return this._h3b_mk({
title: "Aire de la section d'un pavé droit",
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $BC = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par un plan ${dims[2]}.\n**Quelle est l'aire de la section, en $\\text{cm}^2$ ?**`,
answer: String(A),
hint1: "Une section parallèle à une face a exactement la même forme et les mêmes dimensions que cette face.",
hint2: "Rappel : la section d'un pavé droit par un plan parallèle à une face est un rectangle superposable à cette face.",
solution: `La section est un rectangle de mêmes dimensions que la face $${face}$ : $${dims[0]}\\text{ cm}$ sur $${dims[1]}\\text{ cm}$.\nAire : $${dims[0]} \\times ${dims[1]} = ${A}$, soit $${A}\\text{ cm}^2$.`,
_v: { k: 'G5.secPave', face, L, l, h }
});
};
const secCyl = () => {
const r = this.randInt(2, 9), h = this.randInt(4, 15); const axe = Math.random() < 0.5;
return this._h3b_mk({
title: axe ? "Section d'un cylindre par un plan contenant l'axe" : "Section d'un cylindre perpendiculaire à l'axe",
statement: axe
? `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$. On le coupe par un plan qui contient son axe.\n**Quelle est l'aire de la section, en $\\text{cm}^2$ ?**`
: `Un cylindre de révolution a un rayon de $${r}\\text{ cm}$ et une hauteur de $${h}\\text{ cm}$. On le coupe par un plan perpendiculaire à son axe.\n**L'aire de la section s'écrit $n\\pi\\text{ cm}^2$ : donner $n$.**`,
answer: String(axe ? 2 * r * h : r * r),
hint1: axe ? "La section est un rectangle : sa largeur traverse tout le cylindre en passant par l'axe, sa longueur est la hauteur." : "La section est un disque : quel est son rayon ?",
hint2: "Rappel : un plan parallèle à l'axe coupe un cylindre selon un rectangle ; un plan perpendiculaire à l'axe le coupe selon un disque de même rayon que les bases.",
solution: axe ? `La section est un rectangle de largeur le diamètre $2 \\times ${r} = ${2 * r}\\text{ cm}$ et de longueur la hauteur $${h}\\text{ cm}$.\nAire : $${2 * r} \\times ${h} = ${2 * r * h}\\text{ cm}^2$.` : `La section est un disque de rayon $${r}\\text{ cm}$ : aire $= \\pi \\times ${r}^2 = ${r * r}\\pi\\text{ cm}^2$.\nDonc $n = ${r * r}$.`,
_v: { k: 'G5.secCyl', r, h, axe }
});
};
const quelSommet = () => {
const L = this.randInt(2, 8), l = this.randInt(2, 6, [L]), h = this.randInt(2, 7, [L, l]);
const c = { B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
const n = this.randChoice(Object.keys(c)); const v = c[n];
const others = this.shuffle(Object.keys(c).filter(x => x !== n)).slice(0, 3);
return this._h3b_mk({
title: 'Retrouver un sommet à partir de ses coordonnées', type: 'mcq',
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L}`, `${l}`, `${h}`], axes: true })}Dans le repère d'origine $A$ du pavé droit $ABCDEFGH$ (abscisses suivant $[AB]$, ordonnées suivant $[AD]$, altitudes suivant $[AE]$), on a $AB = ${L}$, $AD = ${l}$ et $AE = ${h}$.\n**Quel sommet a pour coordonnées $(${v[0]} ; ${v[1]} ; ${v[2]})$ ?**`,
options: [`Le point $${n}$`, ...others.map(x => `Le point $${x}$`)],
hint1: "Pars de $A$ : avance de la première coordonnée suivant $[AB]$, puis de la deuxième suivant $[AD]$, puis monte de la troisième suivant $[AE]$.",
hint2: H2R,
solution: `En partant de $A$ : $${v[0]}$ suivant $[AB]$, $${v[1]}$ suivant $[AD]$, $${v[2]}$ suivant $[AE]$ : on arrive au sommet $${n}$.`,
_v: { k: 'G5.quelSommet', L, l, h, x: v[0], y: v[1], z: v[2] }
});
};
const patronCyl = () => {
const r = this.randChoice([2, 2.5, 3, 4, 5, 6, 7]); const h = this.randInt(5, 15);
const Lr = 2 * Math.PI * r; if (this._h3b_edge(Lr, 1)) return patronCyl();
return this._h3b_mk({
title: "Patron d'un cylindre",
statement: `On construit le patron d'un cylindre de révolution de rayon $${f(r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$. La surface latérale se déroule en un rectangle dont une dimension est la hauteur.\n**Quelle est la longueur de l'autre côté de ce rectangle, en cm, arrondie au dixième ?**`,
answer: this._h3b_num(Lr, 1),
hint1: "En s'enroulant, ce côté du rectangle fait exactement le tour d'une base du cylindre.",
hint2: "Rappel : le périmètre d'un cercle de rayon $r$ est $2\\pi r$.",
solution: `Le côté cherché s'enroule autour du disque de base : sa longueur est le périmètre de la base.\n$$2 \\times \\pi \\times ${f(r)} = ${f(2 * r)}\\pi \\approx ${f(+Lr.toFixed(1))}$$\nLe rectangle mesure environ $${f(+Lr.toFixed(1))}\\text{ cm}$ sur $${h}\\text{ cm}$.`,
_v: { k: 'G5.patronCyl', r }
});
};
const maison = () => {
const c = this.randInt(2, 8) * (Math.random() < 0.3 ? 1 : 1), h = this.randInt(1, 4) * 3;
const V = c ** 3 + c * c * h / 3;
return this._h3b_mk({
title: 'Volume d\'un solide composé (cube et pyramide)',
statement: `Le haut d'un clocher est modélisé par un cube d'arête $${c}\\text{ m}$ surmonté d'une pyramide dont la base est la face supérieure du cube et dont la hauteur est $${h}\\text{ m}$.\n**Calculer le volume de ce solide, en $\\text{m}^3$.**`,
answer: String(V),
hint1: "Calcule séparément le volume du cube et celui de la pyramide (même base carrée), puis additionne.",
hint2: H2V,
solution: `Étape 1 : cube : $${c}^3 = ${c ** 3}\\text{ m}^3$.\nÉtape 2 : pyramide : $\\frac{1}{3} \\times ${c}^2 \\times ${h} = ${c * c * h / 3}\\text{ m}^3$.\nÉtape 3 : total : $${c ** 3} + ${c * c * h / 3} = ${V}$.\nLe volume du solide est $${V}\\text{ m}^3$.`,
_v: { k: 'G5.maison', c, h }
});
};
const secRed = (kind) => () => {
const H = this.randChoice([8, 10, 12, 15, 20]); const kk = this.randChoice([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
const hp = +(H * kk).toFixed(4); const base = this.randChoice([4, 5, 6, 8, 10]);
const r = base * kk;
const isCone = kind === 'cone';
return this._h3b_mk({
title: isCone ? "Section d'un cône parallèle à la base" : "Section d'une pyramide parallèle à la base",
statement: `${this._h3b_figCone(isCone ? 'cone' : 'pyr', kk, { R: `${base} cm`, r: '? cm' })}${isCone ? `Un cône de révolution de sommet $S$ a une hauteur $SO = ${H}\\text{ cm}$ et un rayon de base $${base}\\text{ cm}$. On le coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$ : la section est un disque de centre $O'$.\n**Quel est le rayon de ce disque, en cm ?**` : `Une pyramide $SABCD$ à base carrée de côté $${base}\\text{ cm}$ a une hauteur de $${H}\\text{ cm}$. On la coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$.\n**Quelle est la longueur du côté de la section (un carré), en cm ?**`}`,
answer: this._h3b_num(r, 4),
hint1: "Le petit solide au-dessus de la section est une réduction du grand : calcule le rapport de réduction à partir des hauteurs.",
hint2: H2S,
solution: `Étape 1 : rapport de réduction $k = \\frac{${f(hp)}}{${H}} = ${f(kk)}$.\nÉtape 2 : la section est une réduction de la base de rapport $k$ : $${base} \\times ${f(kk)} = ${f(r)}$.\nConclusion : ${isCone ? 'le rayon du disque' : 'le côté du carré'} mesure $${f(r)}\\text{ cm}$.`,
_v: { k: 'G5.secRed', H, hp, base }
});
};
const secDiag = () => {
const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
const L = tr[0], l = tr[1], d = tr[2], h = this.randInt(3, 12); const A = d * h;
return this._h3b_mk({
title: "Section d'un pavé par un plan contenant deux arêtes opposées",
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} cm`, `${l} cm`, `${h} cm`], poly: ['A', 'C', 'G', 'E'] })}Le pavé droit $ABCDEFGH$ a pour dimensions $AB = ${L}\\text{ cm}$, $BC = ${l}\\text{ cm}$ et $AE = ${h}\\text{ cm}$. On le coupe par le plan qui contient les arêtes $[AE]$ et $[CG]$ : la section est le rectangle $ACGE$.\n**Calculer l'aire de cette section, en $\\text{cm}^2$.**`,
answer: String(A),
hint1: "Une dimension du rectangle $ACGE$ est connue ($AE$) ; l'autre, $AC$, est la diagonale de la base : utilise le triangle $ABC$ rectangle en $B$.",
hint2: "Rappels : un plan parallèle à une arête coupe le pavé selon un rectangle ; théorème de Pythagore pour la diagonale de la face $ABCD$.",
solution: `Étape 1 : $ABC$ est rectangle en $B$ ; d'après le théorème de Pythagore, $AC^2 = ${L}^2 + ${l}^2 = ${L * L} + ${l * l} = ${d * d}$, donc $AC = ${d}\\text{ cm}$.\nÉtape 2 : aire de $ACGE$ : $AC \\times AE = ${d} \\times ${h} = ${A}$.\nL'aire de la section est $${A}\\text{ cm}^2$.`,
_v: { k: 'G5.secDiag', L, l, h }
});
};
const coneCl = () => {
const n = this.randInt(0, 3), r = this.randChoice([[3, 3.5, 4, 4.5, 5], [2.5, 3, 3.5], [3, 3.5, 4, 4.5, 5, 5.5, 6], [2.2, 2.4, 2.5, 2.7]][n]); const h = this.randInt(...[[6, 10], [9, 12], [5, 12], [10, 15]][n]);
const u = this.randChoice(['cL', 'mL']); const dia = this.randInt(0, 1) === 1;
const ctx = [
['Un verre à pied a un récipient', "d'ouverture", 'profondeur', 'Le verre'],
['Un cornet de glace', "d'ouverture", 'hauteur', 'Le cornet'],
['Un entonnoir, dont on a bouché le bec, a une partie supérieure', "d'ouverture", 'profondeur', "L'entonnoir"],
['Une flûte à champagne a un récipient', "d'ouverture", 'profondeur', 'La flûte']
][n];
const V = Math.PI * r * r * h / 3; const c = u === 'cL' ? V / 10 : V; const d = u === 'cL' ? 1 : 0;
if (this._h3b_edge(c, d)) return coneCl();
const dimTxt = dia ? `diamètre ${ctx[1]} $${f(2 * r)}\\text{ cm}$` : `rayon ${ctx[1]} $${f(r)}\\text{ cm}$`;
return this._h3b_mk({
title: 'Contenance d\'un récipient conique',
statement: `${ctx[0]} en forme de cône de révolution : ${dimTxt} et ${ctx[2]} $${h}\\text{ cm}$.\n**Quelle est sa contenance, en ${u === 'cL' ? 'centilitres, arrondie au dixième' : "millilitres, arrondie à l'unité"} ?** (rappel : ${u === 'cL' ? '$1\\text{ cL} = 10\\text{ cm}^3$' : '$1\\text{ mL} = 1\\text{ cm}^3$'})`,
answer: this._h3b_num(c, d),
hint1: `Calcule le volume du cône en $\\text{cm}^3$${dia ? ' (attention : on donne le diamètre, il faut le rayon)' : ''}, puis convertis${u === 'cL' ? ' : il y a 10 $\\text{cm}^3$ dans un centilitre' : ''}.`,
hint2: H2V,
solution: `${dia ? `Étape 0 : le rayon vaut $${f(2 * r)} \\div 2 = ${f(r)}\\text{ cm}$.\n` : ''}Étape 1 : $\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times ${f(r)}^2 \\times ${h} \\approx ${f(+V.toFixed(2))}\\text{ cm}^3$.\n${u === 'cL' ? `Étape 2 : $${f(+V.toFixed(2))} \\div 10 \\approx ${f(+c.toFixed(1))}$.` : `Étape 2 : $1\\text{ cm}^3 = 1\\text{ mL}$, donc on arrondit à l'unité : $${Math.round(V)}$.`}\n${ctx[3]} contient environ $${f(+c.toFixed(d))}\\text{ ${u}}$.`,
_v: { k: 'G5.coneCl', r, h, u }
});
};
const verre = () => {
if (this.randInt(0, 1)) {
const H = this.randChoice([8, 9, 10, 12, 15]); const hp = this.randInt(Math.ceil(0.3 * H), Math.floor(0.9 * H));
const V = this.randChoice([12, 15, 18, 20, 24, 25, 30]); const kk = hp / H; const w = V * kk ** 3;
if (this._h3b_edge(w, 1)) return verre();
return this._h3b_mk({
title: 'Problème type brevet : verre conique rempli en partie',
statement: `${this._h3b_figCone('cone', kk, { bas: true })}Un verre a la forme d'un cône de révolution, pointe en bas, de hauteur $${H}\\text{ cm}$ ; plein, il contient $${V}\\text{ cL}$. On y verse de l'eau jusqu'à une hauteur de $${hp}\\text{ cm}$ (mesurée depuis la pointe).\n**Quel volume d'eau contient-il, en centilitres, arrondi au dixième ?**`,
answer: this._h3b_num(w, 1),
hint1: "Le cône d'eau est une réduction du cône du verre : quel est le rapport de réduction ? Quel est l'effet d'une réduction sur un volume ?",
hint2: H2S,
solution: `Étape 1 : le cône d'eau est une réduction du verre de rapport $k = \\frac{${hp}}{${H}}$ (rapport des hauteurs).\nÉtape 2 : les volumes sont multipliés par $k^3$ : $${V} \\times \\left(\\frac{${hp}}{${H}}\\right)^3 \\approx ${f(+w.toFixed(1))}$.\nLe verre contient environ $${f(+w.toFixed(1))}\\text{ cL}$ d'eau (et non $${V} \\times \\frac{${hp}}{${H}}$ : le volume n'est pas proportionnel à la hauteur).`,
_v: { k: 'G5.verre', kk, V }
});
}
const pc = this.randInt(6, 19) * 5; const kk = pc / 100; const p = kk ** 3 * 100;
if (this._h3b_edge(p, 1)) return verre();
return this._h3b_mk({
title: 'Problème type brevet : verre conique rempli en partie',
statement: `${this._h3b_figCone('cone', kk, { bas: true })}Un verre a la forme d'un cône de révolution, pointe en bas. On le remplit d'eau jusqu'à ${pc} % de sa hauteur.\n**Quel pourcentage du volume du verre l'eau occupe-t-elle ? Arrondir au dixième.**`,
answer: this._h3b_num(p, 1),
hint1: "Le cône d'eau est une réduction du cône du verre : quel est le rapport de réduction ? Quel est l'effet d'une réduction sur un volume ?",
hint2: H2S,
solution: `Étape 1 : le cône d'eau est une réduction du verre de rapport $k = ${f(kk)}$ (rapport des hauteurs).\nÉtape 2 : les volumes sont multipliés par $k^3 = ${f(kk)}^3 = ${f(kk ** 3)}$.\nÉtape 3 : $${f(kk ** 3)} \\approx ${f(+p.toFixed(1))}\\,\\%$.\nL'eau occupe environ ${this.formatDecimal(+p.toFixed(1), { text: true })} % du volume du verre (et non ${pc} % !).`,
_v: { k: 'G5.verre', kk }
});
};
const aquarium = () => {
const L = this.randChoice([40, 50, 60, 80]), l = this.randChoice([25, 30, 40]); const r = this.randChoice([6, 7, 7.5, 8, 9]);
const Vb = 4 / 3 * Math.PI * r ** 3; const dh = Vb / (L * l);
if (this._h3b_edge(dh, 2)) return aquarium();
return this._h3b_mk({
title: "Problème type brevet : montée de l'eau dans un aquarium",
statement: `Un aquarium a la forme d'un pavé droit dont le fond mesure $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ ; il est partiellement rempli d'eau. On y plonge entièrement une boule pleine de rayon $${f(r)}\\text{ cm}$ (l'eau ne déborde pas).\n**De combien de centimètres le niveau de l'eau monte-t-il ? Arrondir au centième.**`,
answer: this._h3b_num(dh, 2),
hint1: "Le volume d'eau « déplacé » est égal au volume de la boule ; ce volume forme une couche de hauteur inconnue au-dessus de l'ancien niveau, sur toute la surface du fond.",
hint2: "Rappels : volume d'une boule $\\frac{4}{3}\\pi r^3$ ; volume d'un pavé droit = aire de la base × hauteur.",
solution: `Étape 1 : volume de la boule : $\\frac{4}{3} \\times \\pi \\times ${f(r)}^3 \\approx ${f(+Vb.toFixed(2))}\\text{ cm}^3$.\nÉtape 2 : ce volume est une couche d'eau de base $${L} \\times ${l} = ${L * l}\\text{ cm}^2$ et de hauteur $h$ : $${L * l} \\times h \\approx ${f(+Vb.toFixed(2))}$.\nÉtape 3 : $h \\approx \\frac{${f(+Vb.toFixed(2))}}{${L * l}} \\approx ${f(+dh.toFixed(2))}$.\nLe niveau monte d'environ $${f(+dh.toFixed(2))}\\text{ cm}$.`,
_v: { k: 'G5.aquarium', L, l, r }
});
};
const petitePyr = () => {
const c = this.randChoice([6, 8, 9, 10, 12]); const H = this.randChoice([9, 12, 15, 18]); const kk = this.randChoice([1 / 3, 0.5, 2 / 3]);
const hp = H * kk; const V = c * c * H / 3; const v = V * kk ** 3;
return this._h3b_mk({
title: 'Problème type brevet : volume de la petite pyramide',
statement: `${this._h3b_figCone('pyr', kk, { R: `${c} cm` })}Une pyramide $SABCD$ a pour base un carré de côté $${c}\\text{ cm}$ et pour hauteur $${H}\\text{ cm}$. On la coupe par un plan parallèle à la base, à $${f(hp)}\\text{ cm}$ du sommet $S$.\n**Calculer le volume de la petite pyramide obtenue au sommet, en $\\text{cm}^3$ (valeur exacte ou arrondie au dixième).**`,
answer: this._h3b_num(v, 1),
hint1: "Calcule le volume de la grande pyramide, puis le rapport de réduction $k$ (rapport des hauteurs) ; les volumes sont multipliés par un nombre lié à $k$.",
hint2: H2S,
solution: `Étape 1 : $\\mathcal{V} = \\frac{1}{3} \\times ${c}^2 \\times ${H} = ${f(V)}\\text{ cm}^3$.\nÉtape 2 : $k = \\frac{${f(hp)}}{${H}} = ${kk === 0.5 ? '0{,}5' : kk < 0.5 ? '\\frac{1}{3}' : '\\frac{2}{3}'}$.\nÉtape 3 : $\\mathcal{V}' = k^3 \\times \\mathcal{V} = ${kk === 0.5 ? '0{,}125' : kk < 0.5 ? '\\frac{1}{27}' : '\\frac{8}{27}'} \\times ${f(V)} ${Math.abs(v - +v.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+v.toFixed(1))}$.\nLa petite pyramide a un volume ${Math.abs(v - +v.toFixed(1)) < 1e-9 ? 'de' : "d'environ"} $${f(+v.toFixed(1))}\\text{ cm}^3$.`,
_v: { k: 'G5.petitePyr', c, H, kk }
});
};
const vide = () => {
if (this.randInt(0, 1)) {
const L = this.randInt(4, 15), l = this.randInt(3, 12), h = this.randInt(3, 12); const unit = this.randChoice(['cm', 'dm']);
if (L === l || (L * l * h) % 3) return vide();
const Vc = L * l * h, Vp = Vc / 3, Vv = Vc - Vp;
return this._h3b_mk({
title: 'Problème type brevet : pyramide dans un pavé',
statement: `${this._h3b_figPave(L, l, h, { dims: [`${L} ${unit}`, `${l} ${unit}`, `${h} ${unit}`] })}Une pyramide est posée à l'intérieur d'une boîte en forme de pavé droit de dimensions $${L}\\text{ ${unit}}$, $${l}\\text{ ${unit}}$ et $${h}\\text{ ${unit}}$ (hauteur) : sa base est le fond de la boîte et son sommet est un point du couvercle.\n**Quel volume reste libre dans la boîte autour de la pyramide, en $\\text{${unit}}^3$ ?**`,
answer: String(Vv),
hint1: "La pyramide a la même base que la boîte et une hauteur égale à celle de la boîte (le sommet est sur le couvercle) : compare les deux volumes, puis fais la différence.",
hint2: H2V,
solution: `Étape 1 : volume de la boîte : $${L} \\times ${l} \\times ${h} = ${Vc}$.\nÉtape 2 : volume de la pyramide : $\\frac{1}{3} \\times (${L} \\times ${l}) \\times ${h} = ${Vp}$ (sa hauteur est la distance du sommet au fond, soit $${h}\\text{ ${unit}}$, où que soit le sommet sur le couvercle).\nÉtape 3 : volume libre : $${Vc} - ${Vp} = ${Vv}$.\nIl reste $${Vv}\\text{ ${unit}}^3$ de libre (les deux tiers de la boîte).`,
_v: { k: 'G5.vide', L, l, h }
});
}
const c = 3 * this.randInt(1, 10); const unit = c >= 21 ? 'cm' : this.randChoice(['cm', 'dm']);
const Vc = c ** 3, Vp = c ** 3 / 3, Vv = Vc - Vp;
return this._h3b_mk({
title: 'Problème type brevet : pyramide dans un cube',
statement: `Une pyramide est posée à l'intérieur d'une boîte cubique d'arête $${c}\\text{ ${unit}}$ : sa base est le fond de la boîte et son sommet est le centre du couvercle.\n**Quel volume reste libre dans la boîte autour de la pyramide, en $\\text{${unit}}^3$ ?**`,
answer: String(Vv),
hint1: "La pyramide a la même base que le cube et une hauteur égale à l'arête : compare son volume à celui du cube, puis fais la différence.",
hint2: H2V,
solution: `Étape 1 : volume du cube : $${c}^3 = ${this.formatDecimal(Vc)}$.\nÉtape 2 : volume de la pyramide : $\\frac{1}{3} \\times ${c}^2 \\times ${c} = ${this.formatDecimal(Vp)}$.\nÉtape 3 : volume libre : $${this.formatDecimal(Vc)} - ${this.formatDecimal(Vp)} = ${this.formatDecimal(Vv)}$.\nIl reste $${this.formatDecimal(Vv)}\\text{ ${unit}}^3$ de libre (les deux tiers de la boîte).`,
_v: { k: 'G5.vide', c }
});
};
const vueNature = () => {
const solides = {
cyl: 'un cylindre de révolution posé sur une de ses bases',
cone: 'un cône de révolution posé sur sa base',
pyr: 'une pyramide régulière à base carrée posée sur sa base',
cube: 'un cube posé sur une de ses faces',
pave: 'un pavé droit, posé sur une de ses faces, dont les trois dimensions sont différentes',
prisme: 'un prisme droit à base triangulaire posé sur une de ses bases triangulaires',
boule: 'une boule'
};
const items = [
['cyl', 'face', 'Un rectangle', ['Un disque', 'Un triangle isocèle', 'Un trapèze'], 'on voit la hauteur du cylindre et le diamètre de sa base'],
['cyl', 'dessus', 'Un disque', ['Un rectangle', 'Un triangle isocèle', 'Un carré'], 'on voit la base du cylindre'],
['cone', 'face', 'Un triangle isocèle', ['Un disque', 'Un rectangle', 'Un trapèze'], 'on voit la hauteur du cône, le diamètre de sa base et deux génératrices de même longueur'],
['cone', 'dessus', 'Un disque', ['Un triangle isocèle', 'Un rectangle', 'Un carré'], 'on voit la base du cône, et son centre marque le sommet'],
['pyr', 'face', 'Un triangle isocèle', ['Un carré', 'Un disque', 'Un rectangle'], 'on voit un côté de la base et la hauteur de la pyramide, le sommet étant au-dessus du milieu de ce côté'],
['pyr', 'dessus', 'Un carré et ses deux diagonales', ['Un triangle isocèle', 'Un disque', 'Un carré sans aucun segment intérieur'], 'on voit la base carrée, et les arêtes qui montent au sommet se projettent sur ses diagonales'],
['cube', 'face', 'Un carré', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit une face du cube'],
['cube', 'dessus', 'Un carré', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit la face supérieure du cube'],
['pave', 'face', 'Un rectangle', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit une face du pavé'],
['pave', 'dessus', 'Un rectangle', ['Un triangle isocèle', 'Un disque', 'Un trapèze'], 'on voit la face supérieure du pavé'],
['prisme', 'face', 'Un rectangle', ['Un triangle', 'Un disque', 'Un trapèze'], 'on voit une face latérale du prisme, qui est un rectangle'],
['prisme', 'dessus', 'Un triangle', ['Un rectangle', 'Un disque', 'Un carré'], 'on voit la base triangulaire du prisme'],
['boule', 'face', 'Un disque', ['Un rectangle', 'Un triangle isocèle', 'Un carré'], 'une boule a le même contour dans toutes les directions']
];
if (Math.random() < 0.35) {
const S = { 'Un cylindre de révolution': ['un rectangle', 'un disque'], 'Un cône de révolution': ['un triangle isocèle', 'un disque'], 'Une pyramide régulière à base carrée': ['un triangle isocèle', 'un carré et ses deux diagonales'], 'Un cube': ['un carré', 'un carré'], 'Un prisme droit à base triangulaire': ['un rectangle', 'un triangle'], 'Une boule': ['un disque', 'un disque'], 'Un prisme droit à base hexagonale régulière': ['un rectangle', 'un hexagone régulier'] };
const noms = Object.keys(S), bon = this.randChoice(noms), [F, D] = S[bon], autres = this.shuffle(noms.filter((n) => n !== bon)).slice(0, 3);
const vues = (n) => (S[n][0] !== F ? `De face, ce solide montre ${S[n][0]}. Compare avec la vue de face de l'énoncé.` : `De dessus, ce solide montre ${S[n][1]}. Compare avec la vue de dessus de l'énoncé.`);
return this._h3b_mk({
title: "Vue d'un solide", type: 'mcq',
statement: `Un solide est posé sur une table, sur une de ses bases s'il en a. De face, on voit **${F}**. De dessus, on voit **${D}**.\n**Quel est ce solide ?**`,
options: [bon, ...autres], fautes: autres.map((n) => ({ a: n, m: vues(n) })),
hint1: 'La vue de dessus montre la forme de la base. La vue de face montre si le solide garde la même largeur ou s\'il finit en pointe.',
hint2: 'Dessine à main levée chacun des solides proposés, vu de face puis de dessus. Un seul convient pour les deux vues.',
solution: `Vu de dessus, le solide montre ${D} ; vu de face, il montre ${F}. C'est **${bon.charAt(0).toLowerCase() + bon.slice(1)}**.`,
_v: { k: 'G5.vueNat', inverse: [F, D] }
});
}
Object.assign(solides, { couche: 'un cylindre de révolution couché sur la table', hexa: 'un prisme droit à base hexagonale régulière posé sur une de ses bases' });
const COUCHE = 'Ce cylindre est couché. Regarde de quel côté se trouvent ses deux bases rondes.', POINTE = 'Ce solide ne finit pas en pointe : sa largeur est la même d\'un bout à l\'autre.';
items.push(['couche', 'face', 'Un disque', [['Un rectangle', COUCHE], ['Un triangle isocèle', POINTE], ['Un carré', COUCHE]], 'on voit une base du cylindre, puisqu\'on regarde dans la direction de son axe'],
['couche', 'dessus', 'Un rectangle', [['Un disque', COUCHE], ['Un triangle isocèle', POINTE], ['Un trapèze', POINTE]], 'on voit la longueur du cylindre et son diamètre'],
['hexa', 'dessus', 'Un hexagone régulier', [['Un rectangle', 'Les rectangles sont les faces de côté. De dessus, on voit une base.'], ['Un disque', 'Ce solide n\'a que des faces planes : sa vue n\'a que des bords droits.'], ['Un triangle', 'La base de ce prisme est un hexagone : compte ses côtés.']], 'on voit la base hexagonale du prisme']);
const vueForme = this.randChoice(['Un rectangle', 'Un disque', 'Un triangle', 'Un carré', 'Un hexagone régulier', 'Un disque', 'Un triangle', 'Un carré', 'Un rectangle']);
const it = this.randChoice(items.filter((x) => x[2].startsWith(vueForme))); const [s, vu, good, faux, expl] = it, wrong = faux.map((x) => (Array.isArray(x) ? x[0] : x));
const OBJET = { cyl: ['une boîte de conserve (un cylindre de révolution) posée debout', 'un tambour (un cylindre de révolution) posé sur une de ses bases'], cone: ['un chapeau pointu (un cône de révolution) posé sur sa base'], pyr: ['une tente en forme de pyramide régulière à base carrée posée sur sa base'], cube: ['un dé en forme de cube posé sur une de ses faces'], pave: ['une boîte à chaussures (un pavé droit dont les trois dimensions sont différentes) posée sur une de ses faces'], boule: ['un ballon (une boule)'], couche: ['un tronc d\'arbre (un cylindre de révolution) couché sur le sol'] };
if (OBJET[s] && Math.random() < 0.5) solides[s] = this.randChoice(OBJET[s]);
const vuTxt = vu === 'dessus' ? 'de dessus ' : s === 'boule' ? '' : 'de face ';
const precis = vu === 'dessus' ? '' : s === 'pyr' ? " (on se place en face d'un côté de sa base)" : s === 'couche' ? " (on se place en face d'une de ses bases)" : s === 'prisme' ? " (on se place en face d'une de ses faces rectangulaires)" : s === 'boule' ? ' dans une direction quelconque' : '';
return this._h3b_mk({
title: "Vue d'un solide", type: 'mcq', fautes: faux.filter(Array.isArray).map(([a, m]) => ({ a, m })),
statement: `On regarde ${vuTxt}${solides[s]}${precis}.\n**Quelle figure voit-on ?**`,
options: [good, ...wrong],
hint1: 'Imagine que tu dessines le contour du solide sur une vitre placée bien en face de lui.',
hint2: s === 'boule' ? 'Rappel : le contour d\'une boule ne dépend pas de la direction du regard.' : vu === 'dessus' ? 'Rappel : de dessus, on voit la base du solide posé sur la table ou sa face supérieure, et éventuellement les arêtes qui montent vers un sommet.' : 'Rappel : de face, on voit la largeur de la base et la hauteur du solide.',
solution: `Dans cette position, ${expl}. La figure vue est : **${good.charAt(0).toLowerCase() + good.slice(1)}**.`,
_v: { k: 'G5.vueNat', s, vu }
});
};
const vueAire = (hard) => () => {
if (hard) {
const r = this.randChoice([2, 3, 4, 5, 6, 1.5, 2.5]); const H = this.randInt(4, 12); const h = this.randChoice([2, 3, 4, 6, 1.5, 2.5, 3.5]);
const A = 2 * r * H + r * h;
return this._h3b_mk({
title: "Vue de face d'un solide composé",
statement: `Un silo, posé sur le sol, est formé d'un cylindre de rayon $${f(r)}\\text{ m}$ et de hauteur $${H}\\text{ m}$, surmonté d'un cône de même base et de hauteur $${f(h)}\\text{ m}$.\n**Quelle est l'aire de sa vue de face, en $\\text{m}^2$ ?**`,
answer: this._h3b_num(A, 4),
hint1: 'La vue de face est formée d\'un rectangle (le cylindre) surmonté d\'un triangle isocèle (le cône) : additionne leurs aires.',
hint2: `Le rectangle a pour dimensions $${f(2 * r)}\\text{ m}$ (le diamètre) et $${H}\\text{ m}$ ; le triangle a pour base $${f(2 * r)}\\text{ m}$ et pour hauteur $${f(h)}\\text{ m}$.`,
solution: `La vue de face est un rectangle de largeur $2 \\times ${f(r)} = ${f(2 * r)}\\text{ m}$ et de hauteur $${H}\\text{ m}$, surmonté d'un triangle isocèle de base $${f(2 * r)}\\text{ m}$ et de hauteur $${f(h)}\\text{ m}$.\n$$\\mathcal{A} = ${f(2 * r)} \\times ${H} + \\frac{${f(2 * r)} \\times ${f(h)}}{2} = ${f(2 * r * H)} + ${f(r * h)} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ m}^2$.`,
_v: { k: 'G5.vueAire', kind: 'comp', r, H, h }
});
}
const kind = this.randChoice(['cyl', 'cone', 'pyr']);
if (kind === 'pyr') {
const c = this.randInt(3, 12); const h = this.randChoice([4, 5, 6, 7, 8, 9, 10, 12]); const A = c * h / 2;
return this._h3b_mk({
title: "Aire de la vue de face d'une pyramide",
statement: `Une pyramide régulière à base carrée de côté $${c}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$ est posée sur sa base. On la regarde de face, en se plaçant en face d'un côté de sa base.\n**Quelle est l'aire de cette vue de face, en $\\text{cm}^2$ ?**`,
answer: this._h3b_num(A, 2),
hint1: 'La vue de face est un triangle isocèle : sa base est un côté du carré, sa hauteur est celle de la pyramide.',
hint2: 'Rappel : l\'aire d\'un triangle s\'obtient en multipliant une base par la hauteur associée, puis en divisant par $2$.',
solution: `La vue de face est un triangle isocèle de base $${c}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = \\frac{${c} \\times ${h}}{2} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`,
_v: { k: 'G5.vueAire', kind, c, h }
});
}
const r = this.randChoice([2, 3, 4, 5, 6, 7, 8, 2.5, 3.5, 4.5]); const h = this.randInt(4, 15);
const A = kind === 'cyl' ? 2 * r * h : r * h;
return this._h3b_mk({
title: kind === 'cyl' ? "Aire de la vue de face d'un cylindre" : "Aire de la vue de face d'un cône",
statement: `${kind === 'cyl' ? 'Un cylindre de révolution' : 'Un cône de révolution'} de rayon de base $${f(r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$ est posé sur sa base.\n**Quelle est l'aire de sa vue de face, en $\\text{cm}^2$ ?**`,
answer: this._h3b_num(A, 2),
hint1: kind === 'cyl' ? 'La vue de face d\'un cylindre posé sur sa base est un rectangle : quelle est sa largeur ?' : 'La vue de face d\'un cône posé sur sa base est un triangle isocèle : quelle est sa base ?',
hint2: kind === 'cyl' ? `La largeur du rectangle est le diamètre de la base, soit $${f(2 * r)}\\text{ cm}$.` : `La base du triangle est le diamètre de la base du cône, soit $${f(2 * r)}\\text{ cm}$ ; n'oublie pas de diviser par $2$.`,
solution: kind === 'cyl'
? `La vue de face est un rectangle de largeur $2 \\times ${f(r)} = ${f(2 * r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = ${f(2 * r)} \\times ${h} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`
: `La vue de face est un triangle isocèle de base $2 \\times ${f(r)} = ${f(2 * r)}\\text{ cm}$ et de hauteur $${h}\\text{ cm}$.\n$$\\mathcal{A} = \\frac{${f(2 * r)} \\times ${h}}{2} = ${f(A)}$$\nL'aire de la vue de face est $${f(A)}\\text{ cm}^2$.`,
_v: { k: 'G5.vueAire', kind, r, h }
});
};
const patronConeArc = () => {
const r = this.randChoice([2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9]); const g = Math.ceil(r) + this.randInt(1, 8);
const La = 2 * Math.PI * r; if (this._h3b_edge(La, 1)) return patronConeArc();
return this._h3b_mk({
title: "Patron d'un cône : longueur de l'arc",
statement: `On construit le patron d'un cône de révolution de rayon de base $${f(r)}\\text{ cm}$ et de génératrice $${g}\\text{ cm}$. La surface latérale se déroule en un secteur de disque.\n**Quelle est la longueur de l'arc de ce secteur, en cm, arrondie au dixième ?**`,
answer: this._h3b_num(La, 1),
hint1: "En s'enroulant, l'arc du secteur fait exactement le tour de la base du cône.",
hint2: "Rappel : le périmètre d'un cercle de rayon $r$ est $2\\pi r$. Attention : le rayon du secteur (la génératrice) ne sert pas ici.",
solution: `L'arc s'enroule autour du cercle de base : sa longueur est le périmètre de la base.\n$$2 \\times \\pi \\times ${f(r)} = ${f(2 * r)}\\pi \\approx ${La.toFixed(1).replace('.', '{,}')}$$\nL'arc mesure environ $${La.toFixed(1).replace('.', '{,}')}\\text{ cm}$.`,
_v: { k: 'G5.patronConeArc', r }
});
};
const patronConeAngle = () => {
if (Math.random() < 0.5) {
const pairs = []; for (let gg = 5; gg <= 20; gg++) for (let rr = 2; rr < gg; rr++) if ((360 * rr) % gg === 0) pairs.push([rr, gg]);
const [r, g] = this.randChoice(pairs); const a = 360 * r / g;
return this._h3b_mk({
title: "Patron d'un cône : angle du secteur",
statement: `Un cône de révolution a pour rayon de base $${r}\\text{ cm}$ et pour génératrice $${g}\\text{ cm}$. Dans son patron, la surface latérale est un secteur de disque de rayon $${g}\\text{ cm}$.\n**Quelle est la mesure de l'angle de ce secteur, en degrés ?**`,
answer: this._h3b_num(a, 2),
hint1: "L'arc du secteur a pour longueur le périmètre de la base : il représente une fraction du cercle dont le rayon est la génératrice.",
hint2: `Ici, la fraction de cercle est $\\dfrac{${r}}{${g}}$ : multiplie-la par $360^\\circ$.`,
solution: `L'arc mesure le périmètre de la base : $2\\pi \\times ${r} = ${2 * r}\\pi$. Le cercle de rayon $${g}$ a pour périmètre $${2 * g}\\pi$. L'arc en représente donc $\\dfrac{${2 * r}\\pi}{${2 * g}\\pi} = \\dfrac{${r}}{${g}}$.\n$$\\dfrac{${r}}{${g}} \\times 360^\\circ = ${f(a)}^\\circ$$\nL'angle du secteur mesure $${f(a)}^\\circ$.`,
_v: { k: 'G5.patronConeAng', r, g }
});
}
const [x, y, z] = this.randChoice([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41]]), tailles = [0.5, 1, 1.5, 2, 3, 4, 5].filter((c) => c * z >= 5 && c * z <= 41), c = this.randChoice(tailles);
const [r, h] = (Math.random() < 0.5 ? [x, y] : [y, x]).map((u) => u * c), g = z * c;
const a = 360 * r / g; const entier = Number.isInteger(a); const aR = Math.round(a);
const quoi = r >= 3 && r <= 12 && h > r ? this.randChoice(['Un cône de révolution', 'Un chapeau en carton, en forme de cône de révolution,', 'Un cornet en papier, en forme de cône de révolution,']) : 'Un cône de révolution';
return this._h3b_mk({
title: "Patron d'un cône : génératrice et angle du secteur",
statement: `${quoi} a pour rayon de base $${f(r)}\\text{ cm}$ et pour hauteur $${f(h)}\\text{ cm}$. On construit son patron.\n**Quelle est la mesure de l'angle du secteur de disque${entier ? ', en degrés' : ', arrondie au degré'} ?**`,
answer: String(aR),
hint1: "Calcule d'abord la génératrice avec le théorème de Pythagore, puis compare le rayon de la base à la génératrice.",
hint2: `La génératrice $g$ vérifie $g^2 = ${f(r)}^2 + ${f(h)}^2$. L'angle du secteur vaut ensuite $\\dfrac{r}{g} \\times 360^\\circ$, où $r$ est le rayon de la base.`,
solution: `Dans le triangle rectangle formé par la hauteur, le rayon et la génératrice, d'après le théorème de Pythagore : $g^2 = ${f(r)}^2 + ${f(h)}^2 = ${f(r * r + h * h)}$, donc $g = ${f(g)}\\text{ cm}$.\nL'arc du secteur a pour longueur le périmètre de la base : il représente la fraction $\\dfrac{2\\pi \\times ${f(r)}}{2\\pi \\times ${f(g)}} = \\dfrac{${f(r)}}{${f(g)}}$ du cercle de rayon $${f(g)}$.\n$$\\dfrac{${f(r)}}{${f(g)}} \\times 360^\\circ ${entier ? '=' : '\\approx'} ${aR}^\\circ$$\nL'angle du secteur mesure ${entier ? '' : 'environ '}$${aR}^\\circ$.`,
_v: { k: 'G5.patronConeAng', r, h }
});
};
const fam = {
1: [natSection, volSolide, repere, fas, vueNature],
2: [secPave, secCyl, quelSommet, patronCyl, maison, vueAire(false), patronConeArc],
3: [secRed('pyr'), secRed('cone'), secDiag, coneCl, vueAire(true), patronConeAngle],
4: [verre, aquarium, petitePyr, vide]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G5'; q.tier = t;
return q;
},
_h3b_figPave(L, l, h, o = {}) {
[L, l, h] = [L, l, h].map(v => v ** 0.4);
const c = { A: [0, 0, 0], B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
const k = 0.55, ang = Math.PI / 6;
const pr = p => ({ x: p[0] + k * p[1] * Math.cos(ang), y: p[2] + k * p[1] * Math.sin(ang) });
const pts = Object.values(c).map(pr);
const fit = this._h3b_fit(pts, 300, 200, 34); const P = {}; for (const n in c) { const q = pr(c[n]); P[n] = fit(q.x, q.y); }
const vis = [['A', 'B'], ['B', 'C'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E'], ['A', 'E']];
const hid = [['A', 'D'], ['D', 'C'], ['D', 'H']];
let s = '';
if (o.poly) s += this._h3b_pg(o.poly.map(n => P[n]), { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.18)', w: 1.6 });
for (const [a, b] of hid) s += this._h3b_ln(P[a], P[b], { c: '#94a3b8', w: 1.3, dash: '4,3' });
for (const [a, b] of vis) s += this._h3b_ln(P[a], P[b], { w: 1.8 });
const G = { x: (P.A.x + P.G.x) / 2, y: (P.A.y + P.G.y) / 2 };
for (const n in P) s += n === 'F' ? this._h3b_tx(P.F.x - 9, P.F.y + 15, n, { fs: 12 }) : n === 'D' ? this._h3b_tx(P.D.x + 10, P.D.y - 6, n, { fs: 12 }) : this._h3b_lbl(P[n], G, n, { d: 11, fs: 12 });
if (o.dims) s += this._h3b_side(P.A, P.B, G, o.dims[0]) + this._h3b_side(P.B, P.C, G, o.dims[1]) + this._h3b_side(P.C, P.G, G, o.dims[2]);
if (o.axes) s += this._h3b_tx((P.A.x + P.B.x) / 2, P.A.y + 30, 'x →', { fs: 11, c: '#64748b' }) + this._h3b_tx(P.A.x - 18, (P.A.y + P.E.y) / 2, 'z', { fs: 11, c: '#64748b' }) + this._h3b_tx((P.A.x + P.D.x) / 2 - 10, (P.A.y + P.D.y) / 2 - 2, 'y', { fs: 11, c: '#64748b' });
return this._h3b_svg(320, 200, s, 320).replace('<svg ', `<svg role="img" aria-label="Pavé droit ABCDEFGH en perspective, de base ABCD, E au-dessus de A.${o.dims ? ` AB = ${o.dims[0]}, BC = ${o.dims[1]}, AE = ${o.dims[2]}.` : ''}${o.axes ? ' Repère d\'origine A : x suivant AB, y suivant AD, z suivant AE.' : ''}${o.poly ? ` Section ${o.poly.join('')} en rouge.` : ''}" `);
},
_h3b_figCone(kind, frac, lab = {}) {
const S = { x: 150, y: lab.bas ? 168 : 22 }, by = 190 - S.y; let s = '';
if (kind === 'cone') {
const R = 82; const yy = S.y + frac * (by - S.y), rr = R * frac;
s += `<ellipse cx="150" cy="${by}" rx="${R}" ry="18" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="1.8" />`;
s += this._h3b_ln(S, { x: 150 - R, y: by }, { w: 1.8 }) + this._h3b_ln(S, { x: 150 + R, y: by }, { w: 1.8 });
s += `<ellipse cx="150" cy="${yy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(18 * frac).toFixed(1)}" fill="rgba(225, 29, 72, 0.15)" stroke="#e11d48" stroke-width="1.8" />`;
s += this._h3b_ln(S, { x: 150, y: by }, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.4 }) + this._h3b_ln({ x: 150, y: by }, { x: 150 + R, y: by }, { dash: '4,3', c: '#64748b', w: 1.2 });
s += this._h3b_ln({ x: 150, y: yy }, { x: 150 + rr, y: yy }, { dash: '3,3', c: '#e11d48', w: 1.2 });
s += this._h3b_tx(150, S.y + (lab.bas ? 17 : -6), 'S') + this._h3b_tx(140, by + 4, 'O', { fs: 12 }) + this._h3b_tx(141, yy + 4, "O'", { fs: 12, c: '#e11d48' });
if (lab.R) s += this.buildSvgPill(150 + R / 2, by + 26, lab.R);
if (lab.r) s += this.buildSvgPill(150 + rr / 2 + 26, yy - 12, lab.r, lab.r.startsWith('?'));
} else {
const B = [{ x: 62, y: 168 }, { x: 196, y: 168 }, { x: 246, y: 128 }, { x: 112, y: 128 }];
const top = { x: 154, y: 22 }; const sec = B.map(p => ({ x: top.x + frac * (p.x - top.x), y: top.y + frac * (p.y - top.y) }));
s += this._h3b_pg(sec, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.15)', w: 1.6 });
s += this._h3b_ln(B[0], B[1], { w: 1.8 }) + this._h3b_ln(B[1], B[2], { w: 1.8 }) + this._h3b_ln(B[2], B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' }) + this._h3b_ln(B[3], B[0], { c: '#94a3b8', w: 1.2, dash: '4,3' });
s += this._h3b_ln(top, B[0], { w: 1.8 }) + this._h3b_ln(top, B[1], { w: 1.8 }) + this._h3b_ln(top, B[2], { w: 1.8 }) + this._h3b_ln(top, B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' });
s += this._h3b_tx(top.x, top.y - 6, 'S');
['A', 'B', 'C', 'D'].forEach((n, i) => { s += this._h3b_lbl(B[i], { x: 154, y: 148 }, n, { fs: 12 }); });
if (lab.R) s += this.buildSvgPill(129, 186, lab.R);
if (lab.r) s += this.buildSvgPill((sec[0].x + sec[1].x) / 2 - 40, (sec[0].y + sec[1].y) / 2 + 2, lab.r, lab.r.startsWith('?'));
}
return this._h3b_svg(300, kind === 'cone' && lab.R ? 214 : 200, s, 280).replace('<svg ', `<svg role="img" aria-label="${kind === 'cone' ? `Cône de sommet S${lab.bas ? ', pointe en bas' : ''}, de base un disque de centre O` : 'Pyramide de sommet S à base carrée ABCD'}, avec une section parallèle à la base, en rouge.${lab.R ? ` ${kind === 'cone' ? 'Rayon' : 'Côté'} de la base : ${lab.R}.` : ''}${lab.r ? ` Section : ${lab.r}.` : ''}" `);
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
erreur_G5() {
const i = rnd(0, 2), n = i ? pick([2, 3]) : 3, W = i === 2 && n === 2 ? 3 * rnd(1, 3) : rnd(2, 9), V = W * n ** 3, rapport = `La petite pyramide est une réduction de rapport $${fr(1, n)}$.`;
return {
type: 'relations', sujet: 'réduction et volume', intro: `Une pyramide a un volume de $${V}$ cm³. On la coupe par un plan parallèle à la base, ${n === 2 ? 'à mi-hauteur' : 'au tiers de la hauteur en partant du sommet'}. ${nom()} calcule le volume de la petite pyramide.`, fausse: i + 1,
lignes: [
[{ t: `La petite pyramide est une réduction de rapport $1 - ${fr(1, 3)} = ${fr(2, 3)}$.`, c: '1/3 = 2/3' }, { t: `Son volume est $${V} \\times \\left(${fr(2, 3)}\\right)^3$ cm³.`, c: null }, { t: `Son volume est $${V} \\times ${fr(8, 27)} = ${8 * W}$ cm³.`, c: null }],
[{ t: rapport, c: `1/${n} = 1/${n}` }, { t: `Son volume est $${V} \\times ${fr(1, n)}$ cm³.`, c: `${V}/${n} = ${W}` }, { t: `Son volume est $${V / n}$ cm³.`, c: `${V}/${n} = ${W}` }],
[{ t: rapport, c: `1/${n} = 1/${n}` }, { t: `Son volume est $${V} \\times \\left(${fr(1, n)}\\right)^3$ cm³.`, c: null }, { t: `$\\left(${fr(1, n)}\\right)^3 = ${fr(1, 3 * n)}$, donc son volume est $${V} \\times ${fr(1, 3 * n)} = ${V / (3 * n)}$ cm³.`, c: `1/${n}^3 = 1/${3 * n}` }]
][i],
pourquoi: [`Le plan est au tiers de la hauteur **en partant du sommet** : la hauteur de la petite pyramide est le tiers de celle de la grande, donc le rapport est $${fr(1, 3)}$.`, `Les trois dimensions sont réduites : le volume est multiplié par $\\left(${fr(1, n)}\\right)^3 = ${fr(1, n ** 3)}$.`, `$\\left(${fr(1, n)}\\right)^3 = ${fr(1, n)} \\times ${fr(1, n)} \\times ${fr(1, n)} = ${fr(1, n ** 3)}$ : on multiplie le nombre par lui-même, on ne le divise pas par $3$.`][i],
correction: `$${V} \\times ${fr(1, n ** 3)} = ${W}$ cm³.`,
demande: 'Quel est le volume de la petite pyramide, en cm³ ?', reponse: W, cible: `${V}/${n}^3`,
indice: 'Refais le calcul toi-même : quel est le rapport de la réduction, mesuré depuis le sommet ? Combien de dimensions change-t-elle ?', indice2: 'Dans une réduction de rapport $k$, les volumes sont multipliés par $k^3 = k \\times k \\times k$. Compare ensuite avec chaque ligne.'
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
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const point = G.atelierFigures.point;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const ellipse = G.atelierFigures.ellipse;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const ecrits = (v, juste) => {
const f = (n) => String(+v.toFixed(n)).replace('.', ',');
if (Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6) return [f(4)];
let d = 2;
while (d < 100 && Math.abs(v * d - Math.round(v * d)) > 1e-7) d++;
return [...(d < 100 ? [`${Math.round(v * d)}/${d}`] : []), ...(Number.isInteger(juste) ? [2, 1, 0] : v < 1 ? [3, 2] : [3, 2, 1]).map(f).filter((x) => x !== '0')];
};
const prevues = (juste, l) => {
const vues = [juste];
return l.flatMap(([v, m]) => (v > 0 && !vues.some((x) => Math.abs(x - v) < 0.004 * x) ? (vues.push(v), [{ a: ecrits(v, juste), m }]) : []));
};
const POINTU = 'C\'est le volume du solide droit de même base et de même hauteur. Une pyramide ou un cône finit en pointe : son volume est plus petit.';
const DROIT = 'On ne divise par $3$ que pour une pyramide ou un cône. Ce solide garde la même largeur jusqu\'en haut.';
const DEMI = 'Tu as divisé par $2$, comme pour l\'aire d\'un triangle. Relis la formule du volume d\'un solide pointu.';
const BASE = 'C\'est l\'aire de la base. Pour un volume, il faut aussi la hauteur.';
const CARRE = 'C\'est ce qu\'on obtient avec $2 \\times r$ à la place de $r^2$. L\'aire d\'un disque est $\\pi \\times r \\times r$.';
const SANS_CARRE = 'Le rayon n\'est pris qu\'une fois. L\'aire d\'un disque est $\\pi \\times r \\times r$.';
const HAUTEUR2 = 'Tu as mis la hauteur au carré. C\'est le rayon qui est au carré, dans l\'aire de la base.';
const DIAMETRE = 'C\'est ce qu\'on obtient avec le diamètre à la place du rayon.';
const GARDE_PI = 'On demande le nombre placé devant $\\pi$. Ne multiplie pas par $3{,}14$.';
const VOLUME = 'C\'est un volume. On demande une aire : la figure est plate, elle n\'a que deux dimensions.';
const DEPUIS_BASE = 'Tu as mesuré depuis la base. La réduction part du **sommet** : quelle est la distance du sommet à la section ?';
const LIGNE = [{ a: /\d/, m: 'Vérifie cette ligne à part : son calcul est-il faux, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];
const section = (s) => {
const rond = /cylindre|cône|sphère|boule/.test(s), pointe = /cône|pyramide/.test(s), bases = /parallèles? (à sa|à ses|aux) bases?/.test(s);
return [
[/sphère plus|boule plus/, 'Une section est une figure plate. Un plan ne découpe pas une boule entière.'],
[/plus petit que la base/, 'Un cylindre ou un prisme garde la même largeur jusqu\'en haut : la section n\'est pas plus petite que la base.'],
[/même rayon|même côté|superposable/, 'Un cône ou une pyramide rétrécit quand on monte : la section ne peut pas être aussi grande que la base.'],
[/ellipse/, 'Un disque vu de biais ressemble à une ellipse. Imagine la tranche posée à plat devant toi.'],
[/dans tous les cas/, 'Un côté est la hauteur du cylindre, l\'autre dépend de la position du plan. Rien n\'oblige ces deux longueurs à être égales.'],
[/^Un cercle/, /boule|cylindre/.test(s) ? 'Un cercle n\'est qu\'une ligne. Ce solide est plein : la section a un intérieur.' : 'Ce solide n\'a que des faces planes : la section n\'a que des bords droits.'],
[/^Un disque/, /sphère/.test(s) ? 'Une sphère est creuse, comme un ballon : la section n\'est qu\'une ligne.' : /cylindre/.test(s) ? (bases ? 'La forme est bonne, mais pas la taille : tu as pris le diamètre pour le rayon.' : 'Un disque s\'obtient quand le plan est perpendiculaire à l\'axe.') : 'Ce solide n\'a que des faces planes : la section n\'a que des bords droits.'],
[/^Un triangle/, /cylindre/.test(s) ? 'C\'est un cône qui donne un triangle. Un cylindre a la même largeur en haut et en bas.' : /cône/.test(s) ? 'Un triangle s\'obtient quand le plan contient l\'axe du cône.' : pointe ? 'Les triangles sont les faces de côté. Un plan parallèle à la base donne la forme de la base.' : /prisme/.test(s) ? 'Un triangle s\'obtient quand le plan est parallèle aux bases du prisme.' : 'Le plan est parallèle à une arête : il coupe quatre faces du solide. Chaque face coupée donne un côté, et un triangle n\'en a que trois.'],
[/^Un rectangle de/, /pavé/.test(s) ? 'C\'est bien un rectangle, mais aux dimensions d\'une autre face. Quelles sont les deux arêtes de la face citée ?' : bases ? 'Un rectangle s\'obtient quand le plan est parallèle à l\'axe.' : 'Le plan contient l\'axe : il traverse toute la base. Un rayon ne va que du centre au bord.'],
[/^Un rectangle/, /cylindre/.test(s) ? 'Un rectangle s\'obtient quand le plan est parallèle à l\'axe.' : /prisme/.test(s) ? 'Un rectangle s\'obtient quand le plan est parallèle aux arêtes de côté du prisme.' : /cube/.test(s) ? 'Toutes les arêtes d\'un cube ont la même longueur, et la section a les dimensions d\'une face.' : 'Un plan parallèle à la base donne la **forme** de la base. Regarde la base de ce solide.'],
[/^Un (carré|pentagone)/, rond ? 'Ce solide est rond : le plan ne coupe aucune arête droite.' : pointe ? 'La section a la forme de la base. Combien de côtés la base a-t-elle ?' : 'Le plan est parallèle à une arête : il ne coupe que quatre faces. Chaque face coupée donne un côté.'],
[/trapèze/, 'Un trapèze se resserre d\'un côté. Ici, les arêtes coupées par le plan sont toutes parallèles et de même longueur.']
];
};
const vue = (s) => {
const dessus = /de dessus/.test(s), pointe = /cône|pyramide/.test(s), rond = /cylindre|cône|boule/.test(s);
return [
[/segment/, 'Quatre arêtes montent vers le sommet de la pyramide. De dessus, on les voit aussi.'],
[/trapèze/, pointe ? 'Ce solide finit en pointe : la figure n\'a pas de bord en haut.' : 'Ce solide a la même largeur en haut et en bas : la figure ne se resserre pas.'],
[/disque/, rond ? 'Le disque est ce qu\'on voit de **dessus**. De face, on voit la hauteur du solide.' : 'Ce solide n\'a que des faces planes : sa vue n\'a que des bords droits.'],
[/rectangle/, /boule/.test(s) ? 'Une boule n\'a aucun bord droit, de quelque côté qu\'on la regarde.' : dessus && /cône/.test(s) ? 'La base de ce solide est ronde. De dessus, c\'est elle qu\'on voit : aucun bord droit.' : dessus ? 'Le rectangle est ce qu\'on voit de **face**. De dessus, on voit la base.' : 'Un rectangle a la même largeur en haut et en bas. Ce solide, lui, finit en pointe.'],
[/triangle/, /boule/.test(s) ? 'Une boule n\'a aucun bord droit, de quelque côté qu\'on la regarde.' : dessus && pointe ? 'Le triangle est ce qu\'on voit de **face**. De dessus, on voit la base.' : /prisme/.test(s) ? 'Le triangle est la base : on la voit de **dessus**.' : 'Ce solide ne finit pas en pointe : sa largeur est la même en haut et en bas.'],
[/carré/, rond ? 'Ce solide est rond : aucun bord droit n\'apparaît vu de cette façon.' : /prisme/.test(s) ? 'Compte les côtés de la base de ce prisme.' : 'Le carré est la base de la pyramide : on la voit de **dessus**.']
];
};
const choix = (l) => l.map(([a, m]) => ({ a, m }));
const sommets = (x, y, z) => ({ A: [0, 0, 0], B: [x, 0, 0], C: [x, y, 0], D: [0, y, 0], E: [0, 0, z], F: [x, 0, z], G: [x, y, z], H: [0, y, z] });
const CACHE = { c: C.gris, w: 1.5, d: '5 4' }, COUPE = { fond: C.rouge, f: 0.32, c: C.rouge, w: 2.2 }, PLAT = { fond: C.bleu, f: 0.12, w: 2 }, GRAS = { g: 700, t: 13 };
const plein = (f) => ({ fond: C.bleu, f, w: 0 }), trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
const espace = (X, Y, u) => (x, y, z) => [X + u * (x + 0.44 * z), Y - u * (y + 0.3 * z)];
const arc = (x, y, a, b, d, f) => Array.from({ length: 17 }, (_, i) => { const t = (d + (f - d) * i / 16) * Math.PI / 180; return [x + a * Math.cos(t), y + b * Math.sin(t)]; });
const pave = (P, a, c, b, dedans = '') => {
const S = (...t) => t.map((s) => P(...s));
return polygone(S([0, 0, 0], [a, 0, 0], [a, c, 0], [0, c, 0]), plein(0.1)) + polygone(S([a, 0, 0], [a, 0, b], [a, c, b], [a, c, 0]), plein(0.22)) + polygone(S([0, c, 0], [a, c, 0], [a, c, b], [0, c, b]), plein(0.05))
+ ligne(S([0, 0, 0], [0, 0, b], [a, 0, b]), CACHE) + ligne(S([0, 0, b], [0, c, b]), CACHE) + dedans
+ ligne(S([0, 0, 0], [a, 0, 0], [a, 0, b], [a, c, b], [0, c, b], [0, c, 0], [0, 0, 0])) + ligne(S([0, c, 0], [a, c, 0], [a, 0, 0])) + ligne(S([a, c, 0], [a, c, b]));
};
const cylindre = (x, y, a, h, dedans = '', e = a * 0.3) => polygone([...arc(x, y, a, e, 0, 180), ...arc(x, y - h, a, e, 180, 360)], plein(0.12)) + ligne(arc(x, y, a, e, 180, 360), CACHE) + dedans
+ ligne(arc(x, y, a, e, 0, 180)) + ellipse(x, y - h, a, e, { fond: C.bleu, f: 0.12 }) + L(x - a, y, x - a, y - h) + L(x + a, y, x + a, y - h);
const cone = (x, y, a, h, dedans = '', e = a * 0.28) => {
const s = Math.asin(e / h) * 180 / Math.PI, avant = arc(x, y, a, e, -s, 180 + s), S = [x, y - h];
return polygone([S, ...avant], plein(0.12)) + ligne(arc(x, y, a, e, 180 + s, 360 - s), CACHE) + dedans + ligne([S, ...avant, S]);
};
const pyramide = (P, a, b, h, dedans = '') => {
const [A, Q, K, D, S] = [P(0, 0, 0), P(a, 0, 0), P(a, 0, b), P(0, 0, b), P(a / 2, h, b / 2)];
return polygone([S, A, Q], plein(0.1)) + polygone([S, Q, K], plein(0.22)) + ligne([A, D, K], CACHE) + trait(S, D, CACHE) + dedans + ligne([A, Q, K, S, A]) + trait(S, Q);
};
const hauteur = (x, y1, y2, s, cote = 1) => L(x, y1, x, y2, { c: C.vert, w: 2 }) + [y1, y2].map((y) => L(x - 4, y, x + 4, y, { c: C.vert, w: 2 })).join('') + T(x + 8 * cote, (y1 + y2) / 2 + 5, s, { c: C.vert, g: 700, h: 1, a: cote < 0 ? 'end' : 'start' });
const reduction = (conique, k, total, haute, basse) => {
const [h, a, t] = [165, 62, 86], P = espace(-a, 0, 1), M = h + 0.15 * t, haut = conique ? -h : P(t / 2, M, t / 2)[1], bas = conique ? 0 : P(t / 2, 0, t / 2)[1], y = haut + k * (bas - haut), X = 107, vers = (z, f) => L(0, z, f, z, { c: C.vert, w: 1.2, d: '3 3' }), c = (z) => t / 2 + k * (z * t - t / 2);
return (conique ? cone(0, 0, a, h, ellipse(0, y, k * a, 0.28 * k * a, COUPE)) : pyramide(P, t, t, M, polygone([[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => P(c(u), M * (1 - k), c(v))), COUPE)))
+ (haute || !total ? vers(haut, X) : '') + vers(y, X) + vers(bas, X) + (total ? vers(haut, -X) + vers(bas, -X) + hauteur(-X, haut, bas, total, -1) : '') + (haute ? hauteur(X, haut, y, haute) : '') + (basse ? hauteur(X, y, bas, basse) : '');
};
const rec = (a, b) => ({ dit: a === b ? `carré de ${txt(a)} cm de côté` : `rectangle de ${txt(a)} cm sur ${txt(b)} cm`, P: [[0, 0], [a, 0], [a, b], [0, b]] });
const dis = (a) => ({ dit: `disque de rayon ${txt(a)} cm`, R: [a, a] }), ovale = (a) => ({ dit: 'ovale aplati', R: [a, 0.3 * a] });
const tri = (a, b) => ({ dit: `triangle isocèle de base ${txt(a)} cm et de hauteur ${txt(b)} cm`, P: [[0, 0], [a, 0], [a / 2, b]] });
const penche = (...P) => ({ dit: P.length === 3 ? 'triangle penché' : 'parallélogramme penché', P });
const boite = (f) => {
if (f.R) return [2 * f.R[0], 2 * f.R[1], 0, 0];
const [X, Y] = [0, 1].map((i) => f.P.map((p) => p[i])), [x, y] = [Math.min(...X), Math.min(...Y)];
return [Math.max(...X) - x, Math.max(...Y) - y, x, y];
};
const BIAIS = 'C\'est la section vue de biais, comme sur le dessin du haut. Posée à plat, elle n\'est plus écrasée.';
const bande = (r, h, d) => { const [a, b, w] = [Math.cos(0.6) * r, Math.sin(0.6) * r, Math.sqrt(1 - d * d)], [[x, y], [X, Y]] = [-1, 1].map((s) => [s * w * a - d * b, -0.3 * (d * a + s * w * b)]); return [[x, y], [X, Y], [X, Y + h], [x, y + h]]; };
const coupes = () => {
const [r, h] = cherche(() => [pick([2.5, 3, 3.5]), rnd(6, 8)], ([r, h]) => h !== 2 * r), k = pick([0.5, 0.6]), [a, b, c] = [rnd(7, 8), rnd(3, 4), rnd(5, 6)], ct = Math.cos(0.6) * r, st = Math.sin(0.6) * r;
const cyl = `Un cylindre de rayon ${txt(r)} cm et de hauteur ${h} cm`, con = `Un cône de rayon ${txt(r)} cm et de hauteur ${h} cm`, pav = `Un pavé droit de ${a} cm de large, ${b} cm de profondeur et ${c} cm de haut`;
const long = (d) => bande(r, h, d);
const place = (S, x, u) => polygone(S.map(([p, q]) => [x + p * u, -q * u]), COUPE), TRAVERSE = 'Le plan passe par le centre de la base : il la traverse entièrement. Cette figure n\'a que la largeur d\'un rayon.';
const rond = [2 * r, h + 0.6 * r], carre = [1.44 * c, h + 0.15 * c], boites = [a + 0.44 * b, c + 0.3 * b];
return [
() => [`${cyl}, coupé par un plan perpendiculaire à son axe`, rond, (x, u) => cylindre(x, 0, r * u, h * u, ellipse(x, -h * u / 2, r * u, 0.3 * r * u, COUPE)), 'Compare la section avec une base du cylindre : a-t-elle la même forme ? la même taille ?', `Le plan est parallèle aux bases. La section est un disque de même rayon que les bases : $${nb(r)}$ cm.`,
[dis(r)], [ovale(r), BIAIS], [dis(0.6 * r), 'Un cylindre garde la même largeur jusqu\'en haut : la section n\'est pas plus petite que la base.'], [rec(2 * r, h), 'Un rectangle s\'obtient en fendant le cylindre dans la longueur.']],
() => [`${cyl}, coupé par un plan qui contient son axe`, rond, (x, u) => cylindre(x, 0, r * u, h * u, place(long(0), x, u)), 'Deux côtés de la section sont des hauteurs du cylindre. Les deux autres traversent les bases en passant par le centre.', `Le plan est parallèle à l'axe : la section est un rectangle, de hauteur $${h}$ cm. Elle traverse toute la base : sa largeur est un diamètre, $${nb(2 * r)}$ cm.`,
[rec(2 * r, h)], [rec(r, h), TRAVERSE], [dis(r), 'Un disque s\'obtient en coupant le cylindre en travers, comme une rondelle.'], [penche(...long(0)), BIAIS]],
() => [`${cyl}, coupé par un plan parallèle à son axe, à ${txt(0.6 * r)} cm de cet axe`, rond, (x, u) => cylindre(x, 0, r * u, h * u, place(long(0.6), x, u)), 'Deux côtés de la section sont des hauteurs du cylindre. Les deux autres traversent les bases, mais à côté du centre.', `Le plan est parallèle à l'axe : la section est un rectangle, de hauteur $${h}$ cm. Le plan passe à côté du centre de la base : la section est un peu moins large que le cylindre.`,
[rec(1.6 * r, h)], [rec(2 * r, h), 'Cette figure est aussi large que le cylindre. Or le plan passe à côté de l\'axe : il ne coupe pas la base en son milieu.'], [dis(r), 'Un disque s\'obtient en coupant le cylindre en travers, comme une rondelle.'], [penche(...long(0.6)), BIAIS]],
() => [`${con}, coupé par un plan parallèle à sa base, à ${txt(k * h)} cm du sommet`, rond, (x, u) => cone(x, 0, r * u, h * u, ellipse(x, -h * u * (1 - k), k * r * u, 0.28 * k * r * u, COUPE)), 'La section a la forme de la base. A-t-elle aussi sa taille ?', 'Le plan est parallèle à la base : la section est un disque. Le cône rétrécit quand on monte : ce disque est plus petit que la base.',
[dis(k * r)], [dis(r), 'Cette figure est aussi grande que la base. Or un cône rétrécit quand on monte.'], [ovale(k * r), BIAIS], [tri(2 * r, h), 'Un triangle s\'obtient quand le plan passe par la pointe du cône.']],
() => [`${con}, coupé par un plan qui contient son axe`, rond, (x, u) => cone(x, 0, r * u, h * u, place([[0, h], [ct, -0.28 * st], [-ct, 0.28 * st]], x, u)), 'Le plan passe par la pointe et par le centre de la base. Quelle est alors la largeur de la figure, en bas ?', `La section est un triangle isocèle, de hauteur $${h}$ cm. Sa base traverse tout le disque : c'est un diamètre, $${nb(2 * r)}$ cm.`,
[tri(2 * r, h)], [tri(r, h), TRAVERSE], [dis(r), 'Un disque s\'obtient quand le plan est parallèle à la base.'], [penche([0, h], [ct, -0.28 * st], [-ct, 0.28 * st]), BIAIS]],
() => [`Une pyramide de ${h} cm de haut, à base carrée de ${c} cm de côté, coupée par un plan parallèle à sa base, à ${txt(k * h)} cm du sommet`, carre, (x, u) => { const P = espace(x - 0.72 * c * u, 0, u), v = (p) => c / 2 + k * (p - c / 2), y = h * (1 - k); return pyramide(P, c, c, h, polygone([P(v(0), y, v(0)), P(v(c), y, v(0)), P(v(c), y, v(c)), P(v(0), y, v(c))], COUPE)); }, 'La section a la forme de la base. A-t-elle aussi sa taille ?', 'Le plan est parallèle à la base : la section est un carré. La pyramide rétrécit quand on monte : ce carré est plus petit que la base.',
[rec(k * c, k * c)], [rec(c, c), 'Cette figure est aussi grande que la base. Or une pyramide rétrécit quand on monte.'], [penche([0, 0], [k * c, 0], [1.44 * k * c, 0.3 * k * c], [0.44 * k * c, 0.3 * k * c]), BIAIS], [tri(c, h), 'Un triangle s\'obtient quand le plan passe par la pointe de la pyramide.']],
() => [`${pav}, coupé par un plan parallèle à la face de droite`, boites, (x, u) => { const P = espace(x - (a + 0.44 * b) * u / 2, 0, u); return pave(P, a, c, b, polygone([P(0.6 * a, 0, 0), P(0.6 * a, c, 0), P(0.6 * a, c, b), P(0.6 * a, 0, b)], COUPE)); }, 'La section a les mêmes dimensions que la face de droite. Quelles sont-elles ?', `La section a la forme et la taille de la face de droite : un rectangle de $${b}$ cm sur $${c}$ cm.`,
[rec(b, c)], [rec(a, c), 'C\'est la face avant. Le plan n\'est pas parallèle à cette face.'], [penche([0, 0], [0.44 * b, 0.3 * b], [0.44 * b, 0.3 * b + c], [0, c]), BIAIS], [tri(b, c), 'Le plan coupe quatre faces du pavé. Chaque face coupée donne un côté de la section.']],
() => [`${pav}, coupé par un plan parallèle à la face du dessous`, boites, (x, u) => { const P = espace(x - (a + 0.44 * b) * u / 2, 0, u), y = 0.55 * c; return pave(P, a, c, b, polygone([P(0, y, 0), P(a, y, 0), P(a, y, b), P(0, y, b)], COUPE)); }, 'La section a les mêmes dimensions que la face du dessous. Quelles sont-elles ?', `La section a la forme et la taille de la face du dessous : un rectangle de $${a}$ cm sur $${b}$ cm.`,
[rec(a, b)], [rec(a, c), 'C\'est la face avant. Le plan n\'est pas parallèle à cette face.'], [penche([0, 0], [a, 0], [a + 0.44 * b, 0.3 * b], [0.44 * b, 0.3 * b]), BIAIS], [rec(b, c), 'C\'est la face de droite. Le plan n\'est pas parallèle à cette face.']]
];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G5(q, o) {
if (q.fautes && /Quel est ce solide/.test(q.statement)) return [];
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').trim(), N = o.nombres(s), [a, b, c] = N, PI = Math.PI, juste = Number(String(q.answer).replace(',', '.'));
const E = (...l) => prevues(juste, l);
switch (q.title) {
case 'Nature d\'une section plane': case 'Nature et dimensions d\'une section plane': return choix(section(s.split('.\n')[0]));
case 'Vue d\'un solide': return choix(vue(s));
case 'Se repérer dans un pavé droit': return Object.entries(sommets(a, b, c)).filter(([, P]) => `(${P.join(';')})` !== q.answer).map(([n, P]) => ({ a: `(${P.join(';')})`, m: `Ce sont les coordonnées du point $${n}$. Pars de $A$ : de combien avances-tu le long de $[AB]$, puis de $[AD]$, puis en montant ?` }));
case 'Patrons et solides : compter faces, arêtes, sommets': {
const prisme = /prisme/.test(s), quoi = /faces \?/.test(s) ? 0 : /arêtes \?/.test(s) ? 1 : 2, F = prisme ? a + 2 : a + 1, A = prisme ? 3 * a : 2 * a, S = prisme ? 2 * a : a + 1;
return E(...[
[[a, prisme ? 'Ce sont les faces de côté. Pense aussi aux bases.' : 'Ce sont les triangles. Pense aussi à la base.'], [prisme ? a + 1 : a + 2, prisme ? 'Un prisme a deux bases, une en bas et une en haut.' : 'Une pyramide n\'a qu\'une base. En haut, il y a une pointe.'], [A, 'C\'est le nombre d\'arêtes. Une face est une surface plate.'], [S, 'C\'est le nombre de sommets. Une face est une surface plate.']],
[[a, 'Ce sont les arêtes d\'une seule base. Pense à celles qui montent.'], [2 * a, 'Tu as compté les arêtes du bas et celles du haut. Pense à celles qui relient les deux bases.'], [F, 'C\'est le nombre de faces. Une arête est un segment, au bord de deux faces.'], [3 * a, 'Une pyramide n\'a pas de base en haut : les arêtes de côté se rejoignent en un point.'], [S, 'C\'est le nombre de sommets. Une arête est un segment.']],
[[a, prisme ? 'Ce sont les sommets d\'une seule base. Un prisme en a deux.' : 'Ce sont les sommets de la base. Pense aussi à la pointe.'], [A, 'C\'est le nombre d\'arêtes. Un sommet est un point, un coin du solide.'], [F, 'C\'est le nombre de faces. Un sommet est un point, un coin du solide.'], [2 * a, 'Une pyramide n\'a pas de base en haut : les arêtes de côté se rejoignent en un seul point.'], [a + 1, 'Un prisme n\'a pas de pointe : il a une deuxième base en haut.']]
][quoi]);
}
case 'Volume d\'un pavé droit': return E([a + b + c, 'Tu as additionné les trois longueurs. Un volume se calcule en les multipliant.'], [2 * (a * b + b * c + a * c), 'C\'est l\'aire totale des six faces. Un volume se calcule en multipliant les trois dimensions.'],
...[a * b, b * c, a * c].map((v) => [v, 'C\'est l\'aire d\'une seule face. Il manque une dimension.']), [a * b + c, 'Tu as multiplié deux dimensions, puis ajouté la troisième. Un volume est un produit.'], [a * b * c / 3, DROIT]);
case 'Volume d\'une pyramide': {
const h = /carrée/.test(s) ? b : c, B = /carrée/.test(s) ? a * a : a * b, p = /carrée/.test(s) ? 4 * a : 2 * (a + b);
return E([B * h, POINTU], [B * h / 2, DEMI], [B, BASE], [p * h / 3, 'Tu as pris le périmètre de la base. Il faut son aire.'], [p * h / 6, 'Tu as additionné les côtés de la base. Son aire est un produit.'], [B + h, 'Tu as additionné l\'aire de la base et la hauteur. Un volume est un produit.']);
}
case 'Volume d\'un prisme droit': return E([a * b * c, 'C\'est le volume du pavé droit. La base est un triangle : son aire est plus petite que celle du rectangle.'], [a * b * c / 6, DROIT], [a * b * c / 3, DROIT], [a * b / 2, BASE], [a * b, 'C\'est l\'aire d\'un rectangle. La base est un triangle, et il faut aussi la hauteur.'], [(a + b) * c, 'Tu as additionné les côtés de l\'angle droit. L\'aire d\'un triangle rectangle est un produit, divisé par $2$.'], [(a + b) * c / 2, 'Tu as additionné les côtés de l\'angle droit. L\'aire d\'un triangle rectangle est leur produit, divisé par $2$.']);
case 'Volume d\'un cylindre': return E([2 * a * b, CARRE], [a * b, SANS_CARRE], [a * a, BASE], [a * b * b, HAUTEUR2], [a * a * b / 3, DROIT], [4 * a * a * b, DIAMETRE], [PI * a * a * b, GARDE_PI]);
case 'Volume d\'un cône': return E([a * a * b, POINTU], [a * a * b / 2, DEMI], [2 * a * b / 3, CARRE], [a * b / 3, SANS_CARRE], [a * b * b / 3, HAUTEUR2], [4 * a * a * b / 3, DIAMETRE], [a * a, BASE], [PI * a * a * b / 3, GARDE_PI]);
case 'Retrouver un sommet à partir de ses coordonnées': { const P = sommets(...N.slice(-6, -3)); return Object.entries(P).map(([n, p]) => ({ a: [`$${n}$`, `Le point $${n}$`], m: `Le point $${n}$ a pour coordonnées $(${p.join('\\,;\\,')})$. Avance le long de $[AB]$, puis de $[AD]$, puis monte : où arrives-tu ?` })); }
case 'Patron d\'un cône : longueur de l\'arc': return E([2 * PI * b, 'C\'est le tour d\'un cercle entier de rayon la génératrice. L\'arc du secteur s\'enroule autour de la base du cône.'], [PI * a, 'C\'est la moitié du tour de la base. Le périmètre d\'un cercle utilise le **diamètre**, ou deux rayons.'], [PI * a * a, 'C\'est l\'aire de la base. L\'arc est une longueur : pense à un périmètre.'], [PI * a * b, 'C\'est l\'aire du secteur. On demande la longueur de son arc.'], [2 * a, 'C\'est le diamètre de la base. L\'arc fait tout le tour de cette base.']);
case 'Patron d\'un cylindre': return E([PI * a, 'C\'est la moitié du tour de la base. Le périmètre d\'un cercle utilise le **diamètre**, ou deux rayons.'], [PI * a * a, 'C\'est l\'aire de la base. Le côté cherché est une longueur : pense à un périmètre.'], [2 * a, 'C\'est le diamètre de la base. Le rectangle, enroulé, fait tout le tour de cette base.'], [2 * PI * a * b, 'C\'est l\'aire du rectangle. On demande seulement la longueur d\'un côté.'], [2 * PI * b, 'Tu as utilisé la hauteur. Le rectangle s\'enroule autour de la base : c\'est son rayon qui compte.']);
case 'Aire de la section d\'un pavé droit': {
const [u, v] = /ABFE/.test(s) ? [a, c] : /BCGF/.test(s) ? [b, c] : [a, b];
return E([2 * (u + v), 'C\'est le périmètre de la section. On demande son aire.'], ...[a * b, b * c, a * c].map((x) => [x, 'C\'est l\'aire d\'une autre face. Quelles sont les deux arêtes de la face citée dans l\'énoncé ?']), [a * b * c, VOLUME]);
}
case 'Volume d\'un solide composé (cube et pyramide)': return E([a ** 3 + a * a * b, POINTU], [a ** 3 + a * a * b / 2, DEMI], [a ** 3, 'C\'est le volume du cube seul. Ajoute celui de la pyramide.'], [a * a * b / 3, 'C\'est le volume de la pyramide seule. Ajoute celui du cube.'], [a * a + a * a * b / 3, 'Pour le cube, tu as calculé l\'aire d\'une face. Son volume est un produit de trois longueurs.'], [3 * a + a * a * b / 3, 'Pour le cube, tu as calculé $3$ fois l\'arête. Son volume est arête $\\times$ arête $\\times$ arête.'], [(a ** 3 + a * a * b) / 3, 'Tu as tout divisé par $3$. Seule la pyramide est pointue : le cube garde son volume entier.']);
case 'Section d\'un cylindre par un plan contenant l\'axe': case 'Aire de la vue de face d\'un cylindre': return E([a * b, 'Tu as pris le rayon pour largeur. Le rectangle va d\'un bord à l\'autre du cylindre.'], [PI * a * a, 'C\'est l\'aire d\'une base. La figure à étudier contient la hauteur du cylindre.'], [PI * a * a * b, VOLUME], [2 * PI * a * b, 'C\'est l\'aire de la surface courbe, déroulée. Ici, la figure est plate et ne fait pas le tour du cylindre.'], [2 * (2 * a + b), 'C\'est le périmètre du rectangle. On demande son aire.']);
case 'Section d\'un cylindre perpendiculaire à l\'axe': return E([2 * a, 'Avec ce nombre, tu obtiens le **périmètre** du disque. On demande son aire.'], [a, SANS_CARRE], [a * a * b, VOLUME], [4 * a * a, DIAMETRE], [2 * a * b, 'La section ne contient pas la hauteur. Quelle est sa forme quand le plan est perpendiculaire à l\'axe ?'], [PI * a * a, GARDE_PI]);
case 'Aire de la vue de face d\'une pyramide': return E([a * b, 'C\'est l\'aire d\'un rectangle. De face, la pyramide finit en pointe : quelle est la forme vue ?'], [a * a * b / 3, VOLUME], [a * a, 'C\'est l\'aire de la base. On la voit de dessus, pas de face.'], [a * b / 3, 'On divise par $3$ pour un volume. Ici, la figure est plate : c\'est un triangle.'], [a * a * b, VOLUME]);
case 'Aire de la vue de face d\'un cône': return E([a * b / 2, 'Tu as pris le rayon pour base du triangle. De face, on voit la largeur entière du cône.'], [2 * a * b, 'C\'est l\'aire d\'un rectangle. De face, le cône finit en pointe : quelle est la forme vue ?'], [PI * a * a, 'C\'est l\'aire de la base. On la voit de dessus, pas de face.'], [PI * a * a * b / 3, VOLUME]);
case 'Section d\'un pavé par un plan contenant deux arêtes opposées': return E([a * c, 'C\'est l\'aire de la face $ABFE$. Le rectangle $ACGE$ traverse le pavé : son côté $[AC]$ est une diagonale.'], [b * c, 'C\'est l\'aire de la face $BCGF$. Le rectangle $ACGE$ traverse le pavé : son côté $[AC]$ est une diagonale.'], [(a + b) * c, 'Tu as ajouté $AB$ et $BC$. La diagonale $[AC]$ est plus courte que ce détour : pense au triangle rectangle $ABC$.'], [Math.hypot(a, b), 'C\'est la longueur $AC$. Il reste à calculer l\'aire du rectangle $ACGE$.'], [(a * a + b * b) * c, 'Tu as utilisé $AC^2$. Il manque la racine carrée pour obtenir $AC$.'], [a * b * c, VOLUME], [a * b, 'C\'est l\'aire de la base $ABCD$. La section, elle, est debout.']);
case 'Contenance d\'un récipient conique': {
const r = /diamètre/.test(s) ? a / 2 : a, d = /centilitres/.test(s) ? 10 : 1, V = PI * r * r * b / d;
return E([V, POINTU], [V / 2, DEMI], [4 * V / 3, DIAMETRE], [V / 12, 'Tu as divisé le rayon par $2$. L\'énoncé donne-t-il le rayon ou le diamètre ?'], [r * r * b / 3 / d, 'Il manque le facteur $\\pi$ : la base est un disque.'], [2 * PI * r * b / 3 / d, CARRE], ...(d === 10 ? [[V * 10 / 3, 'C\'est le volume en cm³. Convertis-le : $1$ cL vaut $10$ cm³.'], [V / 30, 'Vérifie la conversion : $1$ cL vaut $10$ cm³.']] : []));
}
case 'Section d\'une pyramide parallèle à la base': case 'Section d\'un cône parallèle à la base': {
const [L, H] = /cône/.test(s) ? [b, a] : [a, b], k = c / H;
return E([L * (1 - k), DEPUIS_BASE], [L * k * k, 'Tu as multiplié par $k^2$, comme pour une aire. On demande une longueur.'], [L * k ** 3, 'Tu as multiplié par $k^3$, comme pour un volume. On demande une longueur.'], [L, 'C\'est la mesure de la base. Le solide rétrécit quand on monte : la section est plus petite.'], [L - (H - c), 'Tu as enlevé la même longueur à la base et à la hauteur. Dans une réduction, on **multiplie** toutes les longueurs par le même nombre.'], [L / k, 'Tu as divisé par $k$. La section est plus petite que la base : son côté ou son rayon doit diminuer.']);
}
case 'Vue de face d\'un solide composé': return E([2 * a * b + 2 * a * c, 'Le cône, vu de face, est un triangle. Son aire est la moitié de celle d\'un rectangle.'], [a * b + a * c / 2, 'Tu as pris le rayon pour largeur. De face, on voit la largeur entière du silo.'], [2 * a * b, 'C\'est le rectangle du bas. Ajoute la partie du haut.'], [a * c, 'C\'est le triangle du haut. Ajoute la partie du bas.'], [2 * a * b + a * c / 2, 'Le rectangle est juste. Pour le triangle, la base est aussi le diamètre du silo.'], [a * b + a * c, 'Le triangle est juste. Pour le rectangle, la largeur est aussi le diamètre du silo.'], [PI * a * a * (b + c / 3), VOLUME]);
case 'Patron d\'un cône : génératrice et angle du secteur': case 'Patron d\'un cône : angle du secteur': {
const h = /hauteur/.test(s), g = h ? Math.hypot(a, b) : b;
return E(...(h ? [[360 * a / b, 'Tu as utilisé la hauteur. Le rayon du secteur est la **génératrice**, à calculer avec le théorème de Pythagore.']] : []), [180 * a / g, 'As-tu pris la bonne mesure pour un tour complet ? Vérifie-la avant de refaire le calcul.'], [360 * (1 - a / g), 'C\'est l\'angle de la partie enlevée du disque. On demande celui du secteur.'], [a / g, 'C\'est la fraction du disque occupée par le secteur. Il reste à la prendre sur un tour complet.'], [g, 'C\'est la génératrice. Il reste à calculer l\'angle du secteur.'], [100 * a / g, 'C\'est un pourcentage du disque. On demande un angle : un tour complet mesure $360^\\circ$.']);
}
case 'Problème type brevet : volume de la petite pyramide': {
const V = a * a * b / 3, k = c / b;
return E([V, 'C\'est le volume de la grande pyramide. Il reste à trouver celui de la petite, au-dessus de la section.'], [V * k, 'La hauteur est réduite, mais les deux dimensions de la base le sont aussi : le rapport $k$ n\'agit pas qu\'une fois.'], [V * k * k, 'Tu as multiplié par $k^2$, comme pour une aire. On demande un volume.'], [V * (1 - k ** 3), 'C\'est le volume de la partie du bas. On demande celui de la petite pyramide, au sommet.'], [V * (1 - k) ** 3, DEPUIS_BASE], [Math.abs(3 * k - 1) < 1e-9 ? 0 : 3 * V * k ** 3, POINTU]);
}
case 'Problème type brevet : montée de l\'eau dans un aquarium': { const V = 4 / 3 * PI * c ** 3; return E([V, 'C\'est le volume de la boule. Cette eau s\'étale sur tout le fond : quelle est l\'épaisseur de la couche ?'], [4 * PI * c * c / (a * b), 'Tu as utilisé l\'aire de la boule. C\'est son volume qui pousse l\'eau.'], [PI * c ** 3 / (a * b), 'Il manque le facteur $\\frac{4}{3}$ dans le volume de la boule.'], [V / (2 * (a + b)), 'Tu as divisé par le périmètre du fond. Il faut son aire.'], [V * 8 / (a * b), DIAMETRE]); }
case 'Problème type brevet : verre conique rempli en partie': {
const p = /\\?%/.test(s), k = p ? a / 100 : c / a, V = p ? 100 : b;
return E([V * k, 'Le volume n\'est pas proportionnel à la hauteur : le verre est plus étroit près de la pointe. L\'eau forme une réduction du cône entier.'], [V * k * k, 'Tu as multiplié par $k^2$, comme pour une aire. On demande un volume.'], [V * (1 - k ** 3), 'C\'est la partie vide du verre. On demande la partie occupée par l\'eau.'], [V * (1 - k), 'Tu as soustrait les hauteurs. Compare plutôt le cône d\'eau et le verre entier : l\'un est une réduction de l\'autre.'], [k ** 3, 'C\'est la fraction du verre occupée par l\'eau. Il reste une étape pour répondre à la question.'], [3 * k * V, 'Le cube d\'un nombre n\'est pas son triple : $k^3 = k \\times k \\times k$.']);
}
case 'Problème type brevet : pyramide dans un pavé': case 'Problème type brevet : pyramide dans un cube': { const V = /cubique/.test(s) ? a ** 3 : a * b * c; return E([V / 3, 'C\'est le volume de la pyramide. On demande l\'espace libre **autour** d\'elle.'], [V, 'C\'est le volume de la boîte entière. Il faut enlever celui de la pyramide.'], [V / 2, 'Tu as pris la moitié de la boîte pour la pyramide. Relis la formule du volume d\'un solide pointu.']); }
case 'Défi : Volume d\'un tronc de cône': return E([2, 'C\'est le volume du petit cône. On demande la partie entre la section et la base.'], [48, 'Tu as utilisé $\\frac{1}{9}$ pour le volume. Ce nombre compare les **aires** : quel est le rapport des longueurs ?'], [6, 'Le nombre $\\frac{1}{9}$ compare les aires, pas les volumes. Et on demande la partie du bas.'], [36, 'Tu as utilisé le rapport des longueurs pour le volume. Un volume dépend de trois longueurs.'], [18, 'Tu as utilisé le rapport des longueurs pour le volume. Et on demande la partie du bas.']);
case 'Reconnaître un solide à partir de ses vues': return choix([[/cylindre/i, 'De face, un cylindre posé sur sa base montre un rectangle : il ne finit pas en pointe.'], [/pyramide/i, 'De dessus, une pyramide montre sa base, qui a des bords droits.'], [/prisme/i, 'De dessus, un prisme montre une base aux bords droits, pas un disque.'], [/boule|sphère/i, 'Une boule montre un disque de tous les côtés, même de face.'], [/pavé|cube/i, 'Un pavé droit n\'a que des faces rectangulaires : aucune de ses vues n\'est ronde ni pointue.']]);
case 'Section plane d\'un cylindre (Brevet)': return choix([[/Disque/, 'Un disque s\'obtient quand le plan est perpendiculaire à l\'axe.'], [/Triangle/, 'C\'est un cône qui donne un triangle. Un cylindre a la même largeur en haut et en bas.'], [/Trapèze/, 'Un trapèze se resserre d\'un côté. Un cylindre a la même largeur en haut et en bas.']]);
case 'Corriger l\'erreur : réduction et volume': {
const n = /mi-hauteur/.test(s) ? 2 : 3;
return E([n === 3 ? 8 * a / 27 : 0, DEPUIS_BASE], [a / n, 'Tu as divisé une seule fois. La hauteur diminue, mais aussi les deux dimensions de la base.'], [a / n ** 2, 'Tu as compté deux dimensions, comme pour une aire. Un volume en a trois.'], [a * (1 - 1 / n ** 3), 'C\'est le volume de la partie du bas. On demande celui de la petite pyramide.'], [n === 2 ? a / 6 : 0, 'Le cube d\'un nombre n\'est pas son triple : $n^3 = n \\times n \\times n$.']);
}
case 'Trouver l\'erreur : réduction et volume': return LIGNE;
default: return [];
}
},
familles_G5() {
return {
1: [
() => {
const [texte, [large, haut], dessin, aide, raison, ...F] = pick(coupes())(), l = melange(F), n = l.indexOf(F[0]) + 1, B = l.map(([f]) => boite(f));
const u = Math.min(11, 262 / B.reduce((t, x) => t + x[0], 0), 92 / haut), H = Math.max(...B.map((x) => x[1])) * u + 34; let x = 0, bas = '';
l.forEach(([f], i) => {
const [w, t, x0, y0] = B[i], c = x + w * u / 2;
bas += (f.R ? ellipse(c, H - t * u / 2, f.R[0] * u, f.R[1] * u, COUPE) : polygone(f.P.map(([p, q]) => [x + (p - x0) * u, H - (q - y0) * u]), COUPE)) + T(c, H + 19, String(i + 1), { g: 700 });
x += w * u + 18;
});
return exo({
title: 'Reconnaître la section, sans déformation', skill: 'Dessiner une section en vraie grandeur',
statement: `${texte.replace(/, coupé/, ' est coupé')}. La section est en rouge. Quelle figure du bas la montre **sans déformation**, à la même échelle que le solide ?${fig(`En haut : u${texte.slice(1)}. En bas, quatre figures à la même échelle. ${l.map(([f], i) => `Figure ${i + 1} : ${f.dit}`).join('. ')}.`, dessin((x - 18) / 2, u) + bas)}*Écrire seulement son numéro.*`, answer: String(n),
hint1: 'Un dessin en perspective écrase les figures vues de biais. Imagine que tu poses la tranche rouge à plat, devant toi.', hint2: aide,
solution: `${raison}\n\nC'est la figure **${n}**.`,
fautes: [...l.flatMap(([, m], i) => (m ? [{ a: String(i + 1), m }] : [])), { a: /./, m: 'Les figures du bas sont numérotées de $1$ à $4$. Écris seulement l\'un de ces numéros.' }]
});
},
() => {
const u = 21, r = rnd(10, 13) / 10, h = rnd(28, 40) / 10, [a, b, c] = [rnd(28, 36) / 10, rnd(18, 24) / 10, rnd(11, 15) / 10], P = (l) => polygone(l.map(([x, y]) => [x * u, y * u]), PLAT), D = (x, y) => cercle(x * u, y * u, r * u, PLAT), R = (x, y, w, z) => rect(x * u, y * u, w * u, z * u, PLAT), t = 2 * Math.PI * r;
const part = (x, y, R0, d, f) => [[x, y], ...Array.from({ length: 25 }, (_, i) => { const w = (d + (f - d) * i / 24) * Math.PI / 180; return [x + R0 * Math.cos(w), y + R0 * Math.sin(w)]; })];
const S = [
['Un cylindre', 'Un rectangle et deux disques de même rayon', () => R(0, 0, t, h) + D(t * 0.4, -r) + D(t * 0.6, h + r), 'Le rectangle s\'enroule autour des deux disques, qui deviennent les bases', 'Le patron d\'un cylindre a **deux** disques et un rectangle.'],
['Un cône', 'Une part de disque et un disque plus petit', () => { const g = 3 * r + 0.4, w = 180 * r / g; return P(part(0, 0, g, 90 - w, 90 + w)) + D(0, g + r); }, 'La part de disque s\'enroule autour du petit disque et forme une pointe', 'Le patron d\'un cône a un seul disque. Sa surface courbe, déroulée, est une **part de disque**.'],
['Un prisme droit à base triangulaire', 'Trois rectangles côte à côte et deux triangles superposables', () => { const [p, q] = [b, 0.45 * b], m = Math.hypot(b / 2, q + 0.5), v = q + 0.5; return R(0, 0, m, h) + R(m, 0, p, h) + R(m + p, 0, m, h) + P([[m, 0], [m + p, 0], [m + p / 2, -v]]) + P([[m, h], [m + p, h], [m + p / 2, h + v]]); }, 'Les deux triangles sont les bases, les trois rectangles relient leurs côtés', 'Un prisme à base triangulaire a deux triangles et **trois** rectangles.'],
['Une pyramide à base carrée', 'Un carré et quatre triangles isocèles superposables, un sur chaque côté du carré', () => { const v = b * 1.15; return R(0, 0, b, b) + P([[0, 0], [b, 0], [b / 2, -v]]) + P([[0, b], [b, b], [b / 2, b + v]]) + P([[0, 0], [0, b], [-v, b / 2]]) + P([[b, 0], [b, b], [b + v, b / 2]]); }, 'Les quatre triangles se relèvent et se rejoignent en un point', 'Une pyramide à base carrée a un carré et **quatre** triangles.'],
['Une pyramide à base triangulaire', 'Quatre triangles équilatéraux superposables, assemblés en un grand triangle', () => { const l = a * 1.8, v = l * Math.sqrt(3) / 2; return P([[0, 0], [l, 0], [l / 2, -v]]) + ligne([[l / 2, 0], [l / 4, -v / 2], [3 * l / 4, -v / 2], [l / 2, 0]].map(([x, y]) => [x * u, y * u])); }, 'Trois triangles se relèvent autour du quatrième et se rejoignent en un point', 'Une pyramide à base triangulaire n\'a que des triangles : quatre en tout.'],
['Un pavé droit', 'Six rectangles, superposables deux à deux', () => R(0, 0, a, b) + R(0, b, a, c) + R(0, b + c, a, b) + R(0, -c, a, c) + R(-c, 0, c, b) + R(a, 0, c, b), 'Les six rectangles sont les six faces', 'Un pavé droit a **six** faces, et toutes sont des rectangles.']
], [nom, dit, trace, plie] = pick(S);
return qcm({
title: 'Quel solide avec ce patron ?', skill: 'Reconnaître un solide à partir de son patron',
statement: `Voici le patron d'un solide.${fig(`${dit}.`, trace())}**Quel solide obtient-on en le pliant ?**`, bon: nom, faux: [...tire(S.filter((x) => x[0] !== nom), 4).map((x) => [x[0], x[4]]), ['Une boule', 'Une boule est ronde de tous les côtés : aucune feuille plate ne se plie pour en faire une.']],
hint1: 'Chaque morceau du patron est une face du solide. Combien y a-t-il de morceaux, et de quelle forme ?', hint2: `Compte : ${dit[0].toLowerCase()}${dit.slice(1)}. Lesquels peuvent servir de base ?`,
solution: `Le patron est formé de ces morceaux : ${dit[0].toLowerCase()}${dit.slice(1)}.\n\n${plie}.\n\nOn obtient **${nom[0].toLowerCase()}${nom.slice(1)}**.`
});
},
() => {
const D = (x) => `$\\dfrac{${x}}{3}$`, [r, h] = [rnd(3, 9), rnd(11, 19)], [a, b] = cherche(() => [rnd(5, 9), rnd(5, 9)], ([x, y]) => x < y);
const [texte, forme, bon, ...faux] = pick([
() => [`Une bougie a la forme d'un cône de rayon $${r}$ cm et de hauteur $${h}$ cm`, 'un cône : on calcule l\'aire de la base, un disque, fois la hauteur, puis on divise par $3$', D(`\\pi \\times ${r}^2 \\times ${h}`), [`$\\pi \\times ${r}^2 \\times ${h}$`, POINTU], [D(`2 \\times \\pi \\times ${r} \\times ${h}`), 'Tu as pris le périmètre de la base. Pour un volume, il faut son aire.'], [`$\\dfrac{\\pi \\times ${r}^2 \\times ${h}}{2}$`, DEMI], [D(`\\pi \\times ${r} \\times ${h}^2`), HAUTEUR2]],
() => [`Une boîte de conserve a la forme d'un cylindre de **diamètre** $${2 * r}$ cm et de hauteur $${h}$ cm`, `un cylindre : on calcule l'aire de la base, un disque de rayon $${2 * r} \\div 2 = ${r}$ cm, fois la hauteur`, `$\\pi \\times ${r}^2 \\times ${h}$`, [`$\\pi \\times ${2 * r}^2 \\times ${h}$`, 'Tu as pris le diamètre à la place du rayon. Relis l\'énoncé.'], [`$\\pi \\times ${2 * r} \\times ${h}$`, 'Tu as pris le périmètre de la base : c\'est l\'aire de l\'étiquette qui fait le tour de la boîte.'], [D(`\\pi \\times ${r}^2 \\times ${h}`), DROIT], [`$\\pi \\times ${r} \\times ${h}^2$`, HAUTEUR2]],
() => [`Un chapiteau a la forme d'une pyramide de hauteur $${a}$ m ; sa base est un carré de $${b}$ m de côté`, 'une pyramide : on calcule l\'aire de la base, un carré, fois la hauteur, puis on divise par $3$', D(`${b}^2 \\times ${a}`), [`$${b}^2 \\times ${a}$`, POINTU], [D(`4 \\times ${b} \\times ${a}`), 'Tu as pris le périmètre de la base. Pour un volume, il faut son aire.'], [`$\\dfrac{${b}^2 \\times ${a}}{2}$`, DEMI], [D(`${b} \\times ${a}^2`), 'Tu as mis la hauteur au carré. C\'est le côté de la base qui est au carré.']],
() => [`Un morceau de fromage a la forme d'un prisme droit de hauteur $${h}$ cm ; sa base est un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm`, 'un prisme droit : on calcule l\'aire de la base, un triangle rectangle, fois la hauteur', `$\\dfrac{${a} \\times ${b}}{2} \\times ${h}$`, [`$${a} \\times ${b} \\times ${h}$`, 'C\'est le volume d\'un pavé droit. L\'aire d\'un triangle rectangle est plus petite que celle du rectangle.'], [D(`${a} \\times ${b} \\times ${h}`), DROIT], [`$\\dfrac{${a} + ${b}}{2} \\times ${h}$`, 'Tu as additionné les côtés de la base. L\'aire d\'un triangle rectangle utilise leur produit.'], [`$\\dfrac{${a} \\times ${b}}{2} + ${h}$`, 'Tu as ajouté la hauteur. Un volume est un produit : aire de la base **fois** hauteur.']]
])();
return qcm({
title: 'Choisir le calcul d\'un volume', skill: 'Choisir la bonne formule de volume', statement: `${texte}. **Quel calcul donne son volume, en $\\text{${/chapiteau/.test(texte) ? 'm' : 'cm'}}^3$ ?**`, bon, faux,
hint1: 'Le solide finit-il en pointe, ou garde-t-il la même largeur jusqu\'en haut ?', hint2: 'Commence par l\'aire de la base : quelle est sa forme, et quelle longueur de l\'énoncé faut-il utiliser ?',
solution: `C'est ${forme}.\n\nLe bon calcul est ${bon}.`
});
}
],
2: [
() => {
const r = rnd(3, 6), h = 2 * rnd(r + 1, r + 4), c = 2 * rnd(3, 6), maj = (p) => `${p[0].toUpperCase()}${p.slice(1)}.`, V = (t, p) => ({ t, v: true, p: maj(p) }), F = (t, p) => ({ t, v: false, p: maj(p) });
const [solide, paires, aide] = pick([
[`un cylindre de rayon $${r}$ cm et de hauteur $${h}$ cm`, [
[V(`Un plan parallèle aux bases donne un disque de rayon $${r}$ cm.`, 'la largeur du cylindre est la même à toutes les hauteurs'), F('Plus le plan parallèle aux bases est haut, plus le disque obtenu est petit.', 'un cylindre ne rétrécit pas : tous ces disques sont superposables')],
[V(`Un plan qui contient l'axe donne un rectangle de $${2 * r}$ cm sur $${h}$ cm.`, 'il traverse les bases selon un diamètre'), F(`Un plan qui contient l'axe donne un rectangle de $${r}$ cm sur $${h}$ cm.`, `il traverse les bases selon un diamètre, soit $${2 * r}$ cm`)],
[V('Un plan parallèle à l\'axe, mais qui ne le contient pas, donne un rectangle.', 'deux côtés sont des hauteurs du cylindre, les deux autres traversent les bases'), F(`Tous les plans parallèles à l'axe donnent un rectangle de largeur $${2 * r}$ cm.`, 'plus le plan est loin de l\'axe, plus le rectangle est étroit')],
[V('En coupant parallèlement aux bases, on obtient deux cylindres.', 'chaque morceau a deux bases superposables et parallèles'), F('En coupant par un plan qui contient l\'axe, on obtient deux cylindres.', 'chaque morceau est un demi-cylindre : ses bases sont des demi-disques')],
[F('Un plan parallèle à l\'axe peut donner un triangle.', 'la section a deux côtés parallèles : les hauteurs du cylindre')]
], 'La largeur d\'un cylindre change-t-elle avec la hauteur ? Et quand le plan s\'éloigne de l\'axe ?'],
[`un cône de rayon $${r}$ cm et de hauteur $${h}$ cm`, [
[V('Un plan parallèle à la base donne un disque plus petit que la base.', 'le cône rétrécit quand on monte'), F(`Un plan parallèle à la base donne toujours un disque de rayon $${r}$ cm.`, 'le cône rétrécit quand on monte')],
[V(`Un plan parallèle à la base, à $${h / 2}$ cm du sommet, donne un disque de rayon $${nb(r / 2)}$ cm.`, 'à la moitié de la hauteur, le rapport de réduction est $\\frac{1}{2}$')],
[V(`Un plan qui contient l'axe donne un triangle dont un côté mesure $${2 * r}$ cm.`, 'ce côté est un diamètre de la base'), F(`Un plan qui contient l'axe donne un triangle de base $${r}$ cm.`, `la base de ce triangle est un diamètre : $${2 * r}$ cm`)],
[V('En coupant parallèlement à la base, le morceau du haut est un cône.', 'c\'est une réduction du cône entier'), F('En coupant parallèlement à la base, le morceau du bas est un cône.', 'il n\'a plus de pointe : c\'est un tronc de cône')],
[F('Un plan qui contient l\'axe donne un rectangle.', 'il passe par le sommet : la section a une pointe')]
], 'Le cône rétrécit régulièrement jusqu\'à sa pointe. Que devient alors un disque coupé plus haut ?'],
[`une pyramide de hauteur $${h}$ cm, dont la base est un carré de $${c}$ cm de côté`, [
[V('Un plan parallèle à la base donne un carré.', 'la section est une réduction de la base'), F('Un plan parallèle à la base donne un triangle.', 'la section a la forme de la base, un carré')],
[V(`Un plan parallèle à la base, à $${h / 2}$ cm du sommet, donne un carré de $${c / 2}$ cm de côté.`, 'à la moitié de la hauteur, le rapport de réduction est $\\frac{1}{2}$'), F(`Un plan parallèle à la base, à $${h / 2}$ cm du sommet, donne un carré de $${c}$ cm de côté.`, 'la pyramide rétrécit quand on monte')],
[V('En coupant parallèlement à la base, le morceau du haut est une pyramide.', 'c\'est une réduction de la pyramide entière'), F('En coupant parallèlement à la base, le morceau du bas est une pyramide.', 'il n\'a plus de pointe : c\'est un tronc de pyramide')],
[V('Un plan qui passe par le sommet et par une diagonale de la base donne un triangle.', 'deux côtés sont des arêtes de la pyramide, le troisième est la diagonale'), F('Un plan qui passe par le sommet et par une diagonale de la base donne un carré.', 'il coupe la pyramide selon deux arêtes qui se rejoignent au sommet : c\'est un triangle')],
[F(`À $${h / 2}$ cm du sommet, l'aire de la section est la moitié de celle de la base.`, 'les longueurs sont divisées par $2$, donc l\'aire est divisée par $4$')]
], 'La pyramide rétrécit régulièrement jusqu\'à sa pointe. Que devient alors un carré coupé plus haut ?']
]);
return multi({
titre: 'Des coupes, vrai ou faux', competence: 'Prévoir la section d\'un solide', sujet: `On coupe ${solide}.`,
propositions: cherche(() => paires.map((l) => pick(l)), (l) => { const v = l.filter((p) => p.v).length; return v > 1 && v < 4; }), indice: 'Fais un croquis du solide pour chaque proposition, et trace le plan.', indice2: aide
});
},
() => {
const [H, d] = cherche(() => [rnd(9, 24), rnd(3, 18)], ([x, y]) => y < x - 1 && 2 * y !== x && y / x > 0.24 && y / x < 0.81 && y > 2), k = d / H, e = H - d, total = pick([true, false]), conique = pick([true, false]);
return exo({
title: 'Le rapport d\'une réduction, sur une figure', skill: 'Calculer un rapport de réduction',
statement: `On coupe ${conique ? 'un cône' : 'une pyramide'} par un plan parallèle à la base. La section est en rouge.${fig(`${conique ? 'Un cône coupé' : 'Une pyramide coupée'} par un plan parallèle à la base. ${total ? `Hauteur totale, de la base au sommet : ${H} cm.` : `Distance du sommet à la section : ${d} cm.`} Distance de la section à la base : ${e} cm.`,
                reduction(conique, k, total ? `${H} cm` : '', total ? '' : `${d} cm`, `${e} cm`))}${conique ? 'Le petit cône' : 'La petite pyramide'}, en haut, est une réduction ${conique ? 'du grand' : 'de la grande'}. **Quel est le rapport de cette réduction ?** *Donner une fraction irréductible.*`,
answer: rep(d, H),
hint1: 'Compare deux hauteurs qui partent toutes les deux du **sommet**.', hint2: total ? `Calcule d'abord la distance du sommet à la section : $${H} - ${e}$.` : `Calcule d'abord la hauteur totale : $${d} + ${e}$.`,
solution: `Le rapport est le quotient de la hauteur ${conique ? 'du petit cône' : 'de la petite pyramide'} par celle ${conique ? 'du grand' : 'de la grande'}.\n\n${total ? `Du sommet à la section, il y a $${H} - ${e} = ${d}$ cm. La hauteur totale est $${H}$ cm.` : `Du sommet à la section, il y a $${d}$ cm. La hauteur totale est $${d} + ${e} = ${H}$ cm.`}\n\n$$k = \\dfrac{${d}}{${H}}${fr(d, H) === `\\dfrac{${d}}{${H}}` ? '' : ` = ${fr(d, H)}`}$$\n\nLe rapport de la réduction est $${fr(d, H)}$.`,
fautes: [{ a: [rep(e, H)], m: DEPUIS_BASE }, { a: [rep(d, e)], m: `Tu as comparé les deux morceaux de la hauteur. Le grand solide va du sommet à la base : quelle est sa hauteur ?` }, { a: [rep(e, d)], m: 'Tu as comparé les deux morceaux de la hauteur. Compare plutôt la hauteur du petit solide à celle du grand.' }, { a: /./, m: 'Cherche deux nombres : la hauteur du petit solide, puis celle du grand. Le rapport est inférieur à $1$, car c\'est une réduction.' }]
});
},
() => {
const D = [rnd(20, 40), rnd(12, 19), rnd(7, 11)], [m, loin] = cherche(() => [[rnd(3, 15), rnd(2, 9), rnd(2, 5)], [0, 1, 2].map(() => rnd(0, 1))], ([x, l]) => l.includes(1) && x.every((d, i) => 2 * d !== D[i] && D[i] - d > 0) && new Set([...x, ...x.map((d, i) => D[i] - d)]).size === 6), R = m.map((d, i) => (loin[i] ? D[i] - d : d)), p = prenom();
const P = espace(0, 0, 21), S = sommets(9, 5, 4), lieux = [['du mur de gauche, $ADHE$', 'du mur de droite, $BCGF$'], ['du mur de devant, $ABFE$', 'du mur du fond, $DCGH$'], ['au-dessus du sol', 'au-dessous du plafond']].map((l, i) => l[loin[i]]), ecrit = (l) => `(${l.join(';')})`, latex = (l) => `$(${l.join('\\,;\\,')})$`;
const nomme = Object.entries(S).map(([n, [x, y, z]]) => { const [X, Y] = P(x, z, y); return T(X + ({ D: 12, F: -12 }[n] || (x ? 11 : -11)), Y + ({ D: -6, F: 17 }[n] || (z ? -3 : 12)), n, { g: 700, h: 1 }); }).join(''), axes = ['en largeur', 'en profondeur', 'en hauteur'], cote = ['AB', 'AD', 'AE'];
return exo({
title: 'Un drone dans un hangar', skill: 'Se repérer dans un pavé droit',
statement: `Un hangar a la forme du pavé droit $ABCDEFGH$ : $AB = ${D[0]}$ m, $AD = ${D[1]}$ m et $AE = ${D[2]}$ m.${fig(`Hangar en forme de pavé droit ABCDEFGH. AB = ${D[0]} m, AD = ${D[1]} m, AE = ${D[2]} m. Le sol est ABCD, le plafond est EFGH. A est en bas à gauche, devant.`, pave(P, 9, 4, 5) + nomme + point(P(0, 0, 0), C.vert))}Le drone ${p.de} est à $${m[0]}$ m ${lieux[0]}, à $${m[1]}$ m ${lieux[1]}, et à $${m[2]}$ m ${lieux[2]}.\n\n**Quelles sont ses coordonnées dans le repère d'origine $A$ ?** *L'abscisse se lit sur $[AB]$, l'ordonnée sur $[AD]$, l'altitude sur $[AE]$, en mètres. Écrire $(x\\,;\\,y\\,;\\,z)$.*`,
answer: ecrit(R),
hint1: 'Une coordonnée se compte **à partir de $A$**. Quelles distances de l\'énoncé partent d\'un mur, ou du sol, qui contient $A$ ?', hint2: `Pour ${loin.reduce((s, x) => s + x, 0) > 1 ? 'les distances comptées' : 'la distance comptée'} depuis l'autre côté du hangar, soustrais : dimension du hangar $-$ distance.`,
solution: `On cherche chaque coordonnée en partant de $A$.\n\n${R.map((x, i) => `- ${['Abscisse', 'Ordonnée', 'Altitude'][i]}, le long de $[${cote[i]}]$ : ${loin[i] ? `la distance est comptée depuis l'autre côté, donc $${D[i]} - ${m[i]} = ${x}$.` : `la distance part du côté de $A$, donc $${x}$.`}`).join('\n')}\n\nLe drone a pour coordonnées ${latex(R)}.`,
fautes: [{ a: ecrit(m), m: 'Tu as recopié les distances. Certaines sont comptées depuis le côté opposé à $A$ : il faut alors soustraire.' }, { a: ecrit(m.map((d, i) => D[i] - d)), m: 'Tu as peut-être soustrait partout. Quand la distance part d\'un côté qui contient $A$, on la garde.' }].filter((f) => f.a !== ecrit(R))
.concat([0, 1, 2].map((i) => ({ a: ecrit(R.map((x, j) => (j === i ? D[i] - x : x))), m: `Vérifie la position ${axes[i]} : de quel côté du hangar cette distance est-elle comptée ? Et de quel côté est $A$ ?` })).filter((f) => f.a !== ecrit(m) && f.a !== ecrit(m.map((d, j) => D[j] - d))))
});
}
],
3: [
() => {
const [d, m, r] = cherche(() => { const [x, y, z] = pick([[7, 24, 25], [8, 15, 17], [20, 21, 29], [12, 16, 20], [10, 24, 26], [18, 24, 30], [9, 12, 15], [15, 20, 25]]); return pick([[x, y, z], [y, x, z]]); }, ([x, y]) => y > 8), h = 10 * Math.round(r / 3.4), large = pick([true, false]), u = 46 / r, w = 2 * m, z = 78 / r, S = [-m * z, -d * z];
const face = cercle(0, 0, 78, PLAT) + L(-m * z, -d * z, m * z, -d * z, { c: C.rouge, w: 3 }) + L(0, 0, 0, -d * z, { c: C.vert, w: 2 }) + L(0, 0, S[0], S[1]) + point([0, 0]) + T(0, 19, 'O', GRAS) + T(8, -d * z / 2 + 5, `${d} cm`, { c: C.vert, g: 700, h: 1, a: 'start' }) + T(0, d > 0.6 * r ? -88 : -d * z - 9, `${w} cm`, { c: C.rouge, g: 700, h: 1 }) + T(S[0] / 2 - 34 * d / r, S[1] / 2 + 14 * m / r + 5, `${r} cm`, { h: 1 });
return exo({
title: 'Une planche dans un rondin', skill: 'Calculer les dimensions d\'une section de cylindre',
statement: `Un rondin de bois est un cylindre de rayon $${r}$ cm et de hauteur $${h}$ cm. On le scie de haut en bas, parallèlement à son axe${large ? `, à $${d}$ cm de cet axe` : ''}.${fig(`Rondin en forme de cylindre, posé sur une base. La section, en rouge, est parallèle à l'axe et passe à côté de lui.`, cylindre(0, 0, r * u, h * u, polygone(bande(r, h, d / r).map(([x, y]) => [x * u, -y * u]), COUPE)))}La section est un rectangle${large ? '' : ` de $${w}$ cm de large et de $${h}$ cm de haut`}. **${large ? 'Quelle est la largeur de ce rectangle, en cm' : 'À quelle distance de l\'axe a-t-on scié, en cm'} ?**`, answer: String(large ? w : d),
hint1: 'Regarde le rondin de dessus : dessine la base, son centre et le trait de scie.', hint2: `Le centre, une extrémité du trait de scie et le milieu de ce trait forment un triangle rectangle. Son hypoténuse est un rayon : $${r}$ cm.`,
solution: `On regarde le rondin de dessus : la base est un disque de centre $O$, et le trait de scie est en rouge.${fig(`Disque de rayon ${r} cm. Le trait de scie mesure ${w} cm, à ${d} cm du centre O.`, face)}Le centre, une extrémité du trait et son milieu forment un triangle rectangle d'hypoténuse $${r}$ cm. D'après le théorème de Pythagore :\n\n${large ? `$$\\sqrt{${r}^2 - ${d}^2} = \\sqrt{${m * m}} = ${m}$$\n\nC'est la moitié de la largeur, et $2 \\times ${m} = ${w}$.\n\nLe rectangle mesure $${w}$ cm de large.` : `$$\\sqrt{${r}^2 - ${m}^2} = \\sqrt{${d * d}} = ${d}$$\n\nOn a utilisé la moitié de la largeur : $${w} \\div 2 = ${m}$.\n\nOn a scié à $${d}$ cm de l'axe.`}`,
fautes: prevues(large ? w : d, large ? [[m, 'C\'est la moitié de la largeur. Le trait de scie dépasse autant de l\'autre côté.'], [2 * r, 'C\'est le diamètre. Le trait de scie passe à côté du centre : il est plus court.'], [2 * (r - d), 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les **carrés** qu\'on soustrait.'], [r - d, 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les **carrés** qu\'on soustrait.'], [2 * Math.hypot(r, d), 'Tu as ajouté les carrés. Le rayon est l\'hypoténuse, le plus grand côté : il faut soustraire.'], [Math.hypot(r, d), 'Tu as ajouté les carrés. Le rayon est l\'hypoténuse, le plus grand côté : il faut soustraire.'], [h, 'C\'est la hauteur du rondin, l\'autre côté du rectangle.']]
: [[Math.sqrt(Math.max(0, w * w - r * r)), 'Tu as utilisé la largeur entière. Un côté du triangle rectangle va seulement du **milieu** du trait à son extrémité.'], [r - m, 'Tu as soustrait les longueurs. Dans le triangle rectangle, ce sont les **carrés** qu\'on soustrait.'], [Math.hypot(r, m), 'Tu as ajouté les carrés. Le rayon est l\'hypoténuse, le plus grand côté : il faut soustraire.'], [m, 'C\'est la moitié de la largeur. On cherche la distance entre le trait de scie et le centre.'], [2 * d, 'C\'est le double de la distance. On va seulement du centre au trait de scie.']]).concat({ a: /\d/, m: 'Dessine la base vue de dessus. Dans ton triangle rectangle, quel côté est un rayon du rondin ?' })
});
},
() => {
const [w, h] = [2 * rnd(3, 7), rnd(8, 17)], p = rnd(5, 9), u = Math.min(105 / h, 76 / w), W = w * u, H = h * u, x = W + 58, y = -H / 2, R = w / 2;
const pointu = polygone([[0, 0], [W, 0], [W / 2, -H]], PLAT), droit = rect(0, -H, W, H, PLAT), rond = cercle(x + W / 2, y, W / 2, PLAT), haut = y - W / 2;
const [nom, vues, face, dessus, V, calcul, faux] = pick([
['un cylindre', 'un rectangle et un disque', droit, rond, Math.PI * R * R * h, `\\pi \\times ${R}^2 \\times ${h}`, [[4 * Math.PI * R * R * h, DIAMETRE], [Math.PI * R * R * h / 3, DROIT], [2 * Math.PI * R * h, 'Tu as multiplié le périmètre du disque par la hauteur. Pour un volume, il faut l\'aire du disque.'], [w * w * h, 'C\'est le volume d\'un pavé droit. De dessus, ce solide est rond.']]],
['un cône', 'un triangle et un disque', pointu, rond + point([x + W / 2, y]), Math.PI * R * R * h / 3, `\\dfrac{\\pi \\times ${R}^2 \\times ${h}}{3}`, [[Math.PI * R * R * h, POINTU], [4 * Math.PI * R * R * h / 3, DIAMETRE], [Math.PI * R * R * h / 2, DEMI], [2 * Math.PI * R * h / 3, CARRE], [w * w * h / 3, 'C\'est le volume d\'une pyramide à base carrée. De dessus, ce solide est rond.']]],
['une pyramide à base carrée', 'un triangle et un carré avec ses diagonales', pointu, rect(x, haut, W, W, PLAT) + L(x, haut, x + W, haut + W) + L(x + W, haut, x, haut + W), w * w * h / 3, `\\dfrac{${w}^2 \\times ${h}}{3}`, [[w * w * h, POINTU], [w * w * h / 2, DEMI], [4 * w * h / 3, 'Tu as pris le périmètre du carré. Pour un volume, il faut son aire.'], [Math.PI * R * R * h / 3, 'C\'est le volume d\'un cône. De dessus, ce solide a des bords droits.']]],
['un prisme droit à base triangulaire', 'un rectangle et un triangle', droit, polygone([[x, y + p * u / 2], [x + W, y + p * u / 2], [x + W / 2, y - p * u / 2]], PLAT) + hauteur(x + W + 13, y - p * u / 2, y + p * u / 2, `${p} cm`), w * p / 2 * h, `\\dfrac{${w} \\times ${p}}{2} \\times ${h}`, [[w * p * h, 'C\'est le volume d\'un pavé droit. De dessus, ce solide est un triangle, plus petit que le rectangle.'], [w * p * h / 3, DROIT], [w * p * h / 6, DROIT], [w * p / 2, BASE], [w * h, 'C\'est l\'aire de la vue de face. Pour un volume, il faut aussi la profondeur du solide.']]]
]), v = Math.round(V), bas = Math.max(0, y + W / 2) + 22, g = T(W / 2, 20, `${w} cm`, { h: 1 });
return exo({
title: 'Deux vues, un volume', skill: 'Reconnaître un solide d\'après ses vues et calculer son volume',
statement: `Un solide est posé sur une table. Voici ce qu'on voit de face, puis de dessus.${fig(`Vue de face : ${vues.split(' et ')[0]} de ${w} cm de large et de ${h} cm de haut. Vue de dessus : ${vues.split(' et ').slice(1).join(' et ')}${/prisme/.test(nom) ? `, de base ${w} cm et de hauteur ${p} cm` : `, de ${w} cm de large`}.`, face + hauteur(-13, -H, 0, `${h} cm`, -1) + g + dessus + T(W / 2, bas + 22, 'de face', GRAS) + T(x + W / 2, bas + 22, 'de dessus', GRAS))}**Quel est son volume, en $\\text{cm}^3$, arrondi à l'unité si besoin ?**`, answer: String(v),
hint1: 'De dessus, on voit la base. De face, on voit si le solide finit en pointe. Quel est ce solide ?', hint2: /cy|cô/.test(nom) ? `La base est un disque. Sur les deux vues, $${w}$ cm est la largeur entière : quel est le rayon ?` : 'Calcule d\'abord l\'aire de la base, celle qu\'on voit de dessus. La hauteur se lit sur la vue de face.',
solution: `Ces deux vues, ${vues}, sont celles d'**${nom}**.${/cy|cô/.test(nom) ? ` La base a un diamètre de $${w}$ cm, donc un rayon de $${R}$ cm.` : ''}\n\n$$${calcul} ${Math.abs(V - v) < 1e-9 ? '=' : '\\approx'} ${nb(v)}$$\n\nLe volume du solide est ${Math.abs(V - v) < 1e-9 ? 'de' : 'd\'environ'} $${nb(v)}$ cm³.`,
fautes: prevues(v, faux)
});
},
() => {
const [a, b, H, n] = cherche(() => [rnd(5, 7), rnd(8, 10), pick([16, 18, 20, 24, 25]), rnd(5, 19)], ([a, b, H, n]) => n > 0.3 * H && n < 0.8 * H && 2 * n !== H && 10 * a * n % H === 0 && a * n / H !== H - n && a * n / H !== a - 1), x = a * n / H, u = Math.min(7, 196 / (1.44 * b + H)), P = espace(0, 0, u), Q = espace(b * u + 66, 0, u), O = { fond: C.orange, f: 0.3, c: C.orange, w: 1.5 };
const jus = (P, l, y, p) => polygone([P(0, 0, 0), P(l, 0, 0), P(l, 0, p), P(l, y, p), P(l, y, 0), P(0, y, 0)], Object.assign({}, O, { w: 0 })) + polygone([P(0, y, 0), P(l, y, 0), P(l, y, p), P(0, y, p)], O);
return exo({
title: 'La brique couchée', skill: 'Utiliser la conservation d\'un volume',
statement: `Une brique de jus, bien fermée, est un pavé droit de $${b}$ cm sur $${a}$ cm à la base et de $${H}$ cm de haut. Debout, le jus monte à $${n}$ cm. On couche la brique sur sa plus grande face.${fig(`À gauche, la brique debout : base de ${b} cm sur ${a} cm, hauteur ${H} cm, jus à ${n} cm. À droite, la même brique couchée sur sa plus grande face ; la hauteur du jus est inconnue.`, pave(P, b, H, a, jus(P, b, n, a)) + hauteur(-12, -n * u, 0, `${n} cm`, -1) + T(b * u / 2, 20, `${b} cm`) + pave(Q, H, a, b, jus(Q, H, x, b)) + hauteur(b * u + 54, -x * u, 0, '?', -1) + T(b * u + 66 + H * u / 2, 20, `${H} cm`))}**À quelle hauteur monte maintenant le jus, en cm ?**`, answer: rep(x),
hint1: 'Qu\'est-ce qui ne change pas quand on couche la brique ?', hint2: `Calcule le volume de jus. Une fois la brique couchée, ce jus forme un pavé droit dont la base mesure $${H}$ cm sur $${b}$ cm.`,
solution: `Le volume de jus ne change pas. Debout, le jus est un pavé droit :\n\n$$${b} \\times ${a} \\times ${n} = ${nb(a * b * n)}\\text{ cm}^3$$\n\nCouchée, la brique repose sur sa plus grande face, d'aire $${H} \\times ${b} = ${H * b}$ cm². On cherche donc le nombre qui, multiplié par $${H * b}$, donne $${nb(a * b * n)}$ :\n\n$$${nb(a * b * n)} \\div ${H * b} = ${nb(x)}$$\n\nLe jus monte à $${nb(x)}$ cm.`,
fautes: prevues(x, [[n, 'C\'est la hauteur quand la brique est debout. Couchée, le jus s\'étale sur une base plus grande.'], [b * n / H, `Tu as posé la brique sur une autre face. La plus grande face mesure $${H}$ cm sur $${b}$ cm.`], [a - x, 'C\'est l\'épaisseur d\'air au-dessus du jus. On demande la hauteur du jus.'], [a * b * n, 'C\'est le volume du jus. Il reste à trouver sa hauteur sur la nouvelle base.'], [H - n, 'C\'est la hauteur d\'air quand la brique est debout. Pars plutôt du volume de jus, qui ne change pas.'], [a, 'C\'est la hauteur de la brique couchée. Le jus ne la remplit pas entièrement.']]).concat({ a: /\d/, m: 'Calcule le volume de jus, puis divise-le par l\'aire de la face posée sur la table.' })
});
}
],
4: [
() => {
const m = pick([1, 2, 3, 4, 6, 7, 8]), H = 10 * rnd(3, 14), h = H * m / 10, k = (10 - m) / 10, v = Math.round(1000 * (1 - k ** 3)) / 10, petit = Math.round(1000 * k ** 3) / 10;
return exo({
title: 'Le chantier de la pyramide', skill: 'Utiliser une réduction pour calculer une proportion',
statement: `On construit une pyramide pleine, couche après couche. Terminée, elle mesurera $${H}$ m de haut. Aujourd'hui, le chantier atteint $${h}$ m.${fig(`Pyramide de ${H} m de haut. Le plan rouge, parallèle à la base, est à ${h} m au-dessus de la base.`, reduction(false, k, `${H} m`, '', `${h} m`))}**Quel pourcentage du volume total est déjà construit ?**`, answer: rep(v),
hint1: 'Regarde ce qui **manque** : quelle est la forme de la partie qui reste à construire ?', hint2: `La partie manquante est une pyramide de $${H} - ${h} = ${H - h}$ m de haut. C'est une réduction de la pyramide entière : quel est son rapport ?`,
solution: `La partie qui manque est une petite pyramide, réduction de la pyramide entière. Sa hauteur est $${H} - ${h} = ${H - h}$ m, donc :\n\n$$k = \\dfrac{${H - h}}{${H}} = ${nb(k)}$$\n\nSon volume est celui de la pyramide entière multiplié par $k^3 = ${nb(k)}^3 = ${nb(Math.round(1e3 * k ** 3) / 1e3)}$. Il manque donc $${nb(petit)}\\,\\%$ du volume.\n\n$$100 - ${nb(petit)} = ${nb(v)}$$\n\nLe chantier a déjà utilisé $${nb(v)}\\,\\%$ du volume total${m < 5 ? ` : bien plus que $${10 * m}\\,\\%$, car le bas est la partie la plus large` : ''}.`,
fautes: prevues(v, [[k, 'C\'est le rapport de la réduction. On demande un pourcentage du volume.'], [10 * m, 'Le volume n\'est pas proportionnel à la hauteur : les couches du bas sont bien plus larges que celles du haut.'], [petit, 'C\'est la partie qui reste à construire. On demande celle qui est déjà faite.'], [100 * (1 - k * k), 'Tu as utilisé $k^2$, comme pour une aire. On compare des volumes.'], [100 * (m / 10) ** 3, 'La partie construite n\'est pas une pyramide : elle n\'a pas de pointe. Laquelle des deux parties est une réduction ?'], [100 * k, 'C\'est la part de la hauteur qui reste à construire. On demande une part du volume déjà fait.'], [v / 100, 'C\'est la proportion écrite en nombre décimal. On demande un pourcentage.']]).concat({ a: /\d/, m: 'Travaille sur la partie qui manque : c\'est elle qui est une réduction de la pyramide entière.' })
});
},
() => {
const c = pick([2, 3, 4, 6, 7, 8, 9]), H = pick([20, 30, 40, 50]), v = c ** 3, y = H * c / 10, k = c / 10, [a, h] = [66, 165];
return exo({
title: 'Placer une graduation', skill: 'Retrouver un rapport de réduction à partir des volumes',
statement: `Un récipient a la forme d'un cône, pointe en bas, de $${H}$ cm de haut. Plein, il contient $1\\,000$ mL. On veut tracer dessus le trait « $${v}$ mL ».${fig(`Récipient conique, pointe en bas, de ${H} cm de haut, rempli en partie. La hauteur du liquide, depuis la pointe, est inconnue.`, polygone([[0, 0], [k * a, -k * h], [-k * a, -k * h]], { fond: C.orange, f: 0.3, w: 0 }) + ellipse(0, -k * h, k * a, 0.25 * k * a, { fond: C.orange, f: 0.35, c: C.orange, w: 1.8 }) + ellipse(0, -h, a, 0.25 * a, PLAT) + ligne([[-a, -h], [0, 0], [a, -h]]) + hauteur(-a - 18, -h, 0, `${H} cm`, -1) + hauteur(a + 18, -k * h, 0, '?'))}**À quelle hauteur, mesurée depuis la pointe, faut-il le tracer, en cm ?**`, answer: rep(y),
hint1: 'Le liquide forme un petit cône, réduction du récipient. Quel lien y a-t-il entre le rapport $k$ et les volumes ?', hint2: `Les volumes sont multipliés par $k^3$, donc $k^3 = \\dfrac{${v}}{1\\,000}$. Cherche le nombre $k$ en essayant $0{,}1$, puis $0{,}2$, et ainsi de suite.`,
solution: `Le liquide forme un cône, réduction du récipient. Soit $k$ le rapport de cette réduction. Les volumes sont multipliés par $k^3$ :\n\n$$k^3 = \\dfrac{${v}}{1\\,000} = ${nb(v / 1000)}$$\n\nOr $${nb(k)} \\times ${nb(k)} \\times ${nb(k)} = ${nb(v / 1000)}$, donc $k = ${nb(k)}$.\n\nLes hauteurs sont multipliées par $k$ : $${H} \\times ${nb(k)} = ${nb(y)}$.\n\nIl faut tracer le trait à $${nb(y)}$ cm de la pointe.`,
fautes: prevues(y, [[k, 'C\'est le rapport de la réduction. Il reste à calculer une hauteur.'], [H * v / 1000, 'Tu as fait comme si la hauteur était proportionnelle au volume. Le récipient est étroit près de la pointe : le liquide y monte plus vite.'], [H - y, 'C\'est la distance entre le trait et le bord du haut. On mesure depuis la pointe.'], [H * Math.sqrt(v / 1000), 'Tu as cherché un nombre dont le **carré** convient. Pour des volumes, c\'est le cube.'], [H * v / 3000, 'Diviser par $3$ ne défait pas un cube. Cherche le nombre qui, multiplié trois fois par lui-même, convient.']]).concat({ a: /\d/, m: 'Cherche d\'abord le rapport $k$ entre le cône de liquide et le récipient. Son cube est le quotient des volumes.' })
});
},
() => {
const vol = (t, h) => t * t * h / (4 * Math.PI), [A, B] = cherche(() => [rnd(24, 40), rnd(14, 30)], ([x, y]) => { const f = vol(x, y) % 1; return x - y > 5 && Math.abs(f - 0.5) > 0.1; }), V = vol(A, B), v = Math.round(V), R = A / (2 * Math.PI), q = B / (2 * Math.PI), u = 3.4, x = 125;
return exo({
title: 'Deux tubes avec la même feuille', skill: 'Comparer les volumes de deux cylindres',
statement: `On roule une feuille de $${A}$ cm sur $${B}$ cm, bord contre bord, pour faire un tube. Il y a deux façons de la rouler.${fig(`Deux tubes obtenus avec la même feuille. Le premier a une hauteur de ${B} cm, le second une hauteur de ${A} cm.`, cylindre(0, 0, R * u, B * u) + hauteur(R * u + 13, -B * u, 0, `${B} cm`) + cylindre(x, 0, q * u, A * u) + hauteur(x + q * u + 13, -A * u, 0, `${A} cm`))}On ferme chaque tube par deux disques. **Quel est le volume du plus grand des deux cylindres ?** *En $\\text{cm}^3$, arrondi à l'unité. Utiliser la touche $\\pi$ et n'arrondir qu'à la fin.*`, answer: String(v),
hint1: 'Quand on roule la feuille, un de ses côtés devient la hauteur du tube. Que devient l\'autre côté ?', hint2: `L'autre côté fait le tour de la base : c'est son périmètre, $2 \\times \\pi \\times r$. Calcule le rayon de chaque tube, puis compare les deux volumes.`,
solution: `Un côté de la feuille est la hauteur du tube. L'autre est le périmètre $2 \\times \\pi \\times r$ de sa base, donc $r$ est égal à ce côté divisé par $2\\pi$.\n\n- Tube de $${B}$ cm de haut : $r = \\dfrac{${A}}{2\\pi} \\approx ${nb(+R.toFixed(2))}$ cm, et $\\pi \\times r^2 \\times ${B} \\approx ${nb(v)}$.\n- Tube de $${A}$ cm de haut : $r = \\dfrac{${B}}{2\\pi} \\approx ${nb(+q.toFixed(2))}$ cm, et $\\pi \\times r^2 \\times ${A} \\approx ${nb(Math.round(vol(B, A)))}$.\n\nLe tube le plus bas est le plus large, et son rayon compte deux fois dans le volume. Le plus grand volume est d'environ $${nb(v)}$ cm³.`,
fautes: prevues(v, [[vol(B, A), 'C\'est le volume de l\'autre tube. Calcule les deux, puis compare-les.'], [Math.PI * A * A * B / 4, 'Tu as pris un côté de la feuille pour diamètre. Roulé, ce côté devient le **tour** de la base.'], [Math.PI * A * A * B, 'Tu as pris un côté de la feuille pour rayon. Roulé, ce côté devient le **tour** de la base.'], [4 * V, 'Tu as divisé le tour de la base par $\\pi$ seulement : cela donne le diamètre, pas le rayon.'], [V / 3, DROIT], [A * B, 'C\'est l\'aire de la feuille. On demande un volume : trouve d\'abord le rayon de chaque tube.']]).concat({ a: /\d/, m: 'Un côté de la feuille est la hauteur, l\'autre est le **périmètre** de la base. Cherche le rayon avec ce périmètre.' })
});
},
() => {
const [nom, F, A, S] = pick([['un cube', 6, 12, 8], ['une pyramide à base triangulaire', 4, 6, 4], ...[[3, 'triangulaire'], [5, 'pentagonale'], [6, 'hexagonale'], [8, 'octogonale']].map(([n, b]) => [`un prisme droit à base ${b}`, n + 2, 3 * n, 2 * n])]), i = rnd(0, 2), quoi = ['faces', 'arêtes', 'sommets'][i], v = [F + S, A + 3 * S, 3 * S][i];
const coin = (x, coupe) => { const O = [x, -40], B = [[x - 62, -8], [x + 62, -8], [x, -112]], M = B.map((b) => [O[0] + 0.42 * (b[0] - O[0]), O[1] + 0.42 * (b[1] - O[1])]); return B.map((b, j) => polygone([O, b, [b[0] + B[(j + 1) % 3][0] - x, b[1] + B[(j + 1) % 3][1] + 40], B[(j + 1) % 3]], plein([0.1, 0.22, 0.05][j]))).join('') + B.map((b, j) => trait(coupe ? M[j] : O, b)).join('') + (coupe ? polygone(M, { fond: C.fond, f: 1, w: 0 }) + polygone(M, COUPE) : point(O)); };
return exo({
title: 'Couper tous les coins', skill: 'Raisonner sur les faces, les arêtes et les sommets',
statement: `On coupe **tous** les coins d'${nom}, chacun par un petit plan. Les coupes sont trop petites pour se toucher.${fig('Un coin du solide, avant et après la coupe. Avant : trois arêtes se rejoignent en un sommet. Après : le coin est remplacé par une petite face triangulaire, en rouge.', coin(0, false) + coin(170, true) + T(0, 45, 'avant', GRAS) + T(170, 45, 'après', GRAS))}**Combien ${i === 1 ? 'd\'arêtes' : `de ${quoi}`} le nouveau solide a-t-il ?**`, answer: String(v),
hint1: `Compte d'abord les faces, les arêtes et les sommets ${nom.startsWith('un ') ? 'du' : 'de la'} ${nom.replace(/^une? /, '')}. Que devient chaque coin ?`, hint2: ['Une face de départ est rognée, mais elle ne disparaît pas. Chaque coin coupé ajoute une face.', 'Une arête de départ est raccourcie, mais elle ne disparaît pas. Combien d\'arêtes chaque petit triangle ajoute-t-il ?', 'Chaque sommet de départ disparaît. Combien de nouveaux sommets le petit triangle apporte-t-il ?'][i],
solution: `Au départ, le solide a $${F}$ faces, $${A}$ arêtes et $${S}$ sommets. Il a donc $${S}$ coins à couper, et chaque coupe crée un petit triangle.\n\n${[`Les $${F}$ faces de départ restent, même si elles sont rognées. Chaque coin ajoute une face :\n\n$$${F} + ${S} = ${v}$$`, `Les $${A}$ arêtes de départ restent, même si elles sont raccourcies. Chaque petit triangle ajoute $3$ arêtes :\n\n$$${A} + 3 \\times ${S} = ${v}$$`, `Les $${S}$ sommets de départ disparaissent. Chacun est remplacé par les $3$ sommets d'un petit triangle :\n\n$$3 \\times ${S} = ${v}$$`][i]}\n\nLe nouveau solide a $${v}$ ${quoi}.`,
fautes: prevues(v, [
[[F, 'C\'est le nombre de faces de départ. Chaque coupe en crée une nouvelle.'], [S, 'Ce sont les petites faces créées par les coupes. Les faces de départ sont toujours là.'], [F + 3 * S, 'Chaque coupe n\'ajoute qu\'une seule face, un triangle.'], [3 * S, 'C\'est le nombre de sommets du nouveau solide. On demande ses faces.'], [A + 3 * S, 'C\'est le nombre d\'arêtes du nouveau solide. On demande ses faces.']],
[[A, 'C\'est le nombre d\'arêtes de départ. Chaque coupe en crée de nouvelles.'], [3 * S, 'Ce sont les arêtes des petits triangles. Les arêtes de départ, raccourcies, sont toujours là.'], [A + S, 'Chaque coupe crée un triangle : elle ajoute plus d\'une arête.'], [F + S, 'C\'est le nombre de faces du nouveau solide. On demande ses arêtes.'], [A + 6 * S, 'Tu as peut-être compté certaines arêtes deux fois. Combien de côtés chaque petit triangle a-t-il ?']],
[[S, 'C\'est le nombre de sommets de départ. Chacun est remplacé par un petit triangle.'], [4 * S, 'Tu as gardé les sommets de départ. Ils ont disparu avec les coins.'], [F + S, 'C\'est le nombre de faces du nouveau solide. On demande ses sommets.'], [A + 3 * S, 'C\'est le nombre d\'arêtes du nouveau solide. On demande ses sommets.'], [2 * S, 'Trois arêtes arrivaient à chaque coin : la coupe crée un sommet sur **chacune** d\'elles.']]
][i]).concat({ a: /\d/, m: `Vérifie d'abord le solide de départ : combien a-t-il de faces, d'arêtes et de sommets ? Puis suis un seul coin.` })
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G5"] = "4f615e";
