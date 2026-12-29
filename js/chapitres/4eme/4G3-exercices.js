// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4G3(tier = 1, mastery = 0) {
return this._h4_run('4G3', tier, mastery);
},
_h4_svgGrid(pts, polys = [], xmin = -6, xmax = 6, ymin = -5, ymax = 5) {
const u = 22, W = (xmax - xmin) * u, H = (ymax - ymin) * u;
const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
let s = `<svg viewBox="-20 -20 ${W + 40} ${H + 40}" width="${Math.min(360, W + 40)}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repère quadrillé">`;
for (let x = xmin; x <= xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#cbd5e1" stroke-width="${x === 0 ? 1.6 : 0.6}"/>`;
for (let y = ymin; y <= ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="${y === 0 ? 1.6 : 0.6}"/>`;
if (xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
s += `<text x="${X(0) - 10}" y="${Y(0) + 13}" font-size="11" fill="#64748b">0</text><text x="${X(1) - 3}" y="${Y(0) + 13}" font-size="11" fill="#64748b">1</text><text x="${X(0) - 10}" y="${Y(1) + 4}" font-size="11" fill="#64748b">1</text>`;
}
for (const pl of polys) {
const d = pl.p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
s += `<${pl.closed ? 'polygon' : 'polyline'} points="${d}" fill="${pl.fill || 'none'}" stroke="${pl.c || '#2563eb'}" stroke-width="2"${pl.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
}
for (const p of pts) {
s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${p.c || '#0f172a'}"/><text x="${X(p.x) + 5}" y="${Y(p.y) - 6}" font-size="14" font-weight="bold" fill="${p.c || '#0f172a'}">${p.n}</text>`;
}
return s + '</svg>';
},
_h4_cfg4G3() {
const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux : l\'image d\'une figure est une figure superposable.';
const DEF = 'Une translation fait glisser tous les points dans la même direction, dans le même sens et de la même longueur. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
return {
bw: [1, 2, 1, 0.6],
h2: CONS,
patch: [
[/Conservation de la distance/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère le côté de départ qui correspond au côté demandé.', h2: CONS }],
[/Conservation des angles/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère l\'angle de départ qui correspond à l\'angle demandé.', h2: CONS }],
[/Conservation de l'aire/, { h1: 'L\'image d\'une figure par translation est superposable à la figure de départ : calcule l\'aire du rectangle de départ.', h2: CONS }],
[/Image d'un point par une translation \(repère\)/, { h1: 'Calcule le décalage en abscisse et en ordonnée pour passer du premier point au deuxième, puis applique ce même décalage au troisième point.', h2: DEF }],
[/Nature du quadrilatère/, { h1: 'Les segments joignant chaque point à son image sont parallèles, de même longueur et de même sens.', h2: '**Propriété** : si une translation transforme un premier point en un deuxième, et un troisième point en un quatrième, alors ces quatre points (pris dans l\'ordre point, image, image, point) forment un parallélogramme.' }],
[/Image d'une droite/, { h1: 'Une translation fait glisser tous les points dans la même direction : la direction de la droite change-t-elle ?', h2: CONS }],
[/Glissement d'une translation/, { h1: 'Une translation fait glisser une figure sans la tourner ni la déformer : compare le déplacement de chaque point.', h2: 'Tous les points d\'une figure subissent exactement le même déplacement que celui qui mène un point à son image.' }],
[/Image d'un cercle et parallélogramme/, { h1: 'Les points $O$ et $M$ ont glissé de la même façon : quelle est la nature du quadrilatère $OO\'M\'M$ ?', h2: 'C\'est un parallélogramme : un de ses côtés a la longueur du glissement et un autre est un rayon du cercle.' }],
[/Image du milieu/, { h1: 'Les points $A$ et $I$ ont glissé de la même façon : quelle est la nature du quadrilatère $AII\'A\'$ ?', h2: 'C\'est un parallélogramme : un de ses côtés est la moitié du segment $[AB]$ et un autre a la longueur du glissement.' }],
[/Périmètre d'un parallélogramme formé/, { h1: 'Deux sommets du triangle ont glissé de la même façon : quelle est la nature du quadrilatère dont on cherche le périmètre ?', h2: 'C\'est un parallélogramme : un de ses côtés est un côté du triangle et un autre a la longueur du glissement.' }],
[/Coordonnées et translation/, { h1: 'Ajoute le décalage horizontal à l\'abscisse et le décalage vertical à l\'ordonnée.', h2: DEF }],
[/coordonnées négatives/, { h1: 'Un décalage vers la gauche diminue l\'abscisse ; un décalage vers le haut augmente l\'ordonnée.', h2: DEF }],
[/Translation de points relatifs/, { h1: 'Ajoute à chaque coordonnée le décalage correspondant, en respectant les règles d\'addition des nombres relatifs.', h2: DEF }],
[/Retrouver les coordonnées de départ/, { h1: 'Pour revenir au point de départ, on fait le déplacement inverse : on retranche chaque décalage.', h2: `${DEF} La translation inverse annule ce décalage.` }]
]
};
},
_h4_base4G3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['length_conserv', 'angle_conserv', 'area_conserv']);
const [X, Y, Z, W] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 4);
if (vtype === 'length_conserv') {
let a, b, c;
do { a = this.randInt(3, 12); b = this.randInt(3, 12, [a]); c = this.randInt(3, 12, [a, b]); } while (a + b <= c || a + c <= b || b + c <= a);
const [nom, L] = this.randChoice([[`${X}${Y}`, a], [`${Y}${Z}`, b], [`${X}${Z}`, c]]);
const nomI = `${nom[0]}'${nom[1]}'`;
return {
chapterId: '4G3',
tier: 1,
title: "Conservation de la distance par translation (4ème)",
statement: `Le triangle $${X}'${Y}'${Z}'$ est l'image du triangle $${X}${Y}${Z}$ par une translation. On sait que $${X}${Y} = ${a}\\text{ cm}$, $${Y}${Z} = ${b}\\text{ cm}$ et $${X}${Z} = ${c}\\text{ cm}$.\n**Quelle est la longueur $${nomI}$ en cm ?**`,
type: "exact",
answer: String(L),
solution: `La translation transforme le côté $[${nom}]$ en le côté $[${nomI}]$ et elle conserve les longueurs, donc $${nomI} = ${nom} = ${L}\\text{ cm}$.`
};
} else if (vtype === 'angle_conserv') {
let a, b;
do { a = this.randInt(25, 110); b = this.randInt(25, 110, [a]); } while (a + b >= 165);
const [nom, nomI, val] = this.randChoice([[`${X}${Y}${Z}`, `${X}'${Y}'${Z}'`, a], [`${Y}${Z}${X}`, `${Y}'${Z}'${X}'`, b]]);
return {
chapterId: '4G3',
tier: 1,
title: "Conservation des angles par translation (4ème)",
statement: `Le triangle $${X}'${Y}'${Z}'$ est l'image du triangle $${X}${Y}${Z}$ par une translation. On sait que $\\widehat{${X}${Y}${Z}} = ${a}^\\circ$ et $\\widehat{${Y}${Z}${X}} = ${b}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{${nomI}}$ en degrés ?**`,
type: "exact",
answer: String(val),
solution: `La translation transforme l'angle $\\widehat{${nom}}$ en l'angle $\\widehat{${nomI}}$ et elle conserve les mesures d'angles, donc $\\widehat{${nomI}} = ${val}^\\circ$.`
};
} else {
const L = this.randInt(4, 12), l = this.randInt(2, L - 1);
return {
chapterId: '4G3',
tier: 1,
title: "Conservation de l'aire par translation (4ème)",
statement: `Le rectangle $${X}'${Y}'${Z}'${W}'$ est l'image du rectangle $${X}${Y}${Z}${W}$ par une translation. On sait que $${X}${Y} = ${L}\\text{ cm}$ et $${Y}${Z} = ${l}\\text{ cm}$.\n**Quelle est l'aire du rectangle $${X}'${Y}'${Z}'${W}'$ en $\\text{cm}^2$ ?**`,
type: "exact",
answer: String(L * l),
solution: `L'aire du rectangle $${X}${Y}${Z}${W}$ est $${L} \\times ${l} = ${L * l}\\text{ cm}^2$. La translation conserve les aires, donc l'aire du rectangle image est aussi $${L * l}\\text{ cm}^2$.`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['coords', 'quad_parall', 'parallel_lines', 'vector_chars']);
if (vtype === 'coords') {
const [P1, P2, P3, P4] = this.randChoice([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['M', 'N', 'P', 'Q'], ['R', 'S', 'T', 'U']]);
const xa = this.randInt(-6, 6), ya = this.randInt(-6, 6);
let dx, dy;
do { dx = this.randInt(-7, 7); dy = this.randInt(-7, 7); } while (dx === 0 && dy === 0);
const xc = this.randInt(-6, 6), yc = this.randInt(-6, 6);
const xd = xc + dx, yd = yc + dy;
const pt = (x, y) => `(${x}~;~${y})`;
const rel = (v) => (v < 0 ? `(${v})` : `${v}`);
return {
chapterId: '4G3',
tier: 2,
title: "Image d'un point par une translation (repère)",
statement: `Dans un repère, on donne $${P1}${pt(xa, ya)}$, $${P2}${pt(xa + dx, ya + dy)}$ et $${P3}${pt(xc, yc)}$.\nLe point $${P4}$ est l'image de $${P3}$ par la translation qui transforme $${P1}$ en $${P2}$.\n**Quelles sont les coordonnées de $${P4}$ ?** (format : x;y)`,
type: "exact",
answer: `(${xd};${yd})`,
hint1: `Pour aller de $${P1}$ à $${P2}$, on se déplace de $${dx}$ en abscisse et de $${dy}$ en ordonnée. Applique le même déplacement à $${P3}$.`,
solution: `Déplacement de $${P1}$ vers $${P2}$ : $${xa + dx} - ${rel(xa)} = ${dx}$ en abscisse et $${ya + dy} - ${rel(ya)} = ${dy}$ en ordonnée.\nOn applique ce déplacement à $${P3}$ :\n$$x_{${P4}} = ${xc} + ${rel(dx)} = ${xd} \\quad \\text{et} \\quad y_{${P4}} = ${yc} + ${rel(dy)} = ${yd}$$\nDonc $${P4}${pt(xd, yd)}$.`
};
} else if (vtype === 'quad_parall') {
const [qa, qb, qc, qd] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 4);
const quad = { a: qa, b: qb, c: qc, d: qd, name: `${qa}${qb}${qd}${qc}` };
const askName = this.randInt(0, 3) === 0;
const nature = this.randInt(0, 2);
const natures = ["Un parallélogramme, sans autre précision", "Un losange", "Un rectangle", "Un trapèze qui n'est pas un parallélogramme"];
const ansQ = askName ? quad.name : natures[nature];
const opts = this.shuffle(askName
? [quad.name, `${qa}${qb}${qc}${qd}`, `${qa}${qc}${qb}${qd}`, `${qa}${qd}${qb}${qc}`]
: natures.slice());
return {
chapterId: '4G3',
tier: 2,
title: "Nature du quadrilatère formé par translation (4ème)",
statement: askName
? `Le point $${quad.d}$ est l'image du point $${quad.c}$ par la translation qui transforme $${quad.a}$ en $${quad.b}$ (les quatre points ne sont pas alignés).\n**Quel quadrilatère est un parallélogramme ?**`
: `Les points $${quad.a}$, $${quad.b}$ et $${quad.c}$ ne sont pas alignés${['', `, et $${quad.a}${quad.b} = ${quad.a}${quad.c}$`, `, et l'angle $\\widehat{${quad.b}${quad.a}${quad.c}}$ est droit`][nature]}. Si le point $${quad.d}$ est l'image du point $${quad.c}$ par la translation qui transforme $${quad.a}$ en $${quad.b}$, que peut-on dire de plus précis sur le quadrilatère $${quad.name}$ ?`,
type: "mcq",
options: opts,
answer: ansQ,
correctIndex: opts.indexOf(ansQ),
hint1: `Les segments [${quad.a}${quad.b}] et [${quad.c}${quad.d}] sont parallèles, de même sens et de même longueur.`,
solution: `La translation qui transforme $${quad.a}$ en $${quad.b}$ transforme $${quad.c}$ en $${quad.d}$ : les segments $[${quad.a}${quad.b}]$ et $[${quad.c}${quad.d}]$ sont parallèles, de même longueur, et « vont dans le même sens ». Le quadrilatère $${quad.name}$ est donc un **parallélogramme**.${askName ? '' : ['\nOn ne sait rien de plus sur ses côtés ni sur ses angles.', `\nDeux côtés qui se suivent, $[${quad.a}${quad.b}]$ et $[${quad.a}${quad.c}]$, ont la même longueur : c\'est un **losange**.`, `\nIl a un angle droit : c\'est un **rectangle**.`][nature]}${askName ? `\nAttention à l'ordre des sommets : dans $${quad.name}$, $[${quad.a}${quad.b}]$ et $[${quad.d}${quad.c}]$ sont des côtés opposés ; $${qa}${qb}${qc}${qd}$ serait un quadrilatère croisé.` : ''}`
};
} else if (vtype === 'parallel_lines') {
const [pa, pb, pe] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
const md = this.randChoice(['gen', 'contient', 'para', 'perp', 'sec']);
if (md !== 'gen') {
const conf = md === 'contient' || md === 'para';
const pos = { contient: `passe par les points $${pa}$ et $${pb}$`, para: `est parallèle à la droite $(${pa}${pb})$ et ne passe pas par $${pa}$`, perp: `est perpendiculaire à la droite $(${pa}${pb})$`, sec: `coupe la droite $(${pa}${pb})$ en un point $${pe}$ sans lui être perpendiculaire` }[md];
const ansD = conf ? "Confondues" : "Parallèles et distinctes";
const opts = this.shuffle(["Confondues", "Parallèles et distinctes", "Perpendiculaires", "Sécantes en un point"]);
return {
chapterId: '4G3',
tier: 2,
title: "Image d'une droite par translation (4ème)",
statement: `La droite $(d)$ ${pos}. On construit son image $(d')$ par la translation qui transforme $${pa}$ en $${pb}$.\n**Quelle est la position des droites $(d)$ et $(d')$ ?**`,
type: "mcq",
options: opts,
answer: ansD,
correctIndex: opts.indexOf(ansD),
hint1: `La translation fait glisser chaque point dans la direction de $(${pa}${pb})$. Un point de $(d)$ reste-t-il sur $(d)$ ?`,
solution: conf
? `La translation fait glisser les points parallèlement à $(${pa}${pb})$. Comme $(d)$ a la même direction que $(${pa}${pb})$, chaque point de $(d)$ glisse **le long de** $(d)$ : l'image $(d')$ est la droite $(d)$ elle-même.\n**Conclusion** : les droites sont **confondues**.`
: `L'image d'une droite par une translation est une droite parallèle. Ici, $(d)$ n'a pas la direction de $(${pa}${pb})$ : chaque point de $(d)$ quitte la droite $(d)$, donc $(d')$ est distincte de $(d)$.\n**Conclusion** : les droites sont **parallèles et distinctes**.`
};
}
const opts = this.shuffle([
"Parallèle à la droite de départ",
"Perpendiculaire à la droite de départ",
"Sécante avec un angle de 45°",
"Identique obligatoirement"
]);
return {
chapterId: '4G3',
tier: 2,
title: "Image d'une droite par translation (4ème)",
statement: `Par une translation, quelle est la position relative d'une droite et de son image ?`,
type: "mcq",
options: opts,
answer: "Parallèle à la droite de départ",
correctIndex: opts.indexOf("Parallèle à la droite de départ"),
hint1: "La translation conserve la direction.",
solution: "L'image d'une droite par une translation est une droite qui lui est parallèle (éventuellement confondue avec elle, si la translation se fait dans la direction de la droite)."
};
} else {
const [ta, tb, tm] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
const md = this.randInt(0, 2);
if (md > 0) {
const L = this.randInt(2, 15) + (this.randInt(0, 1) ? 0.5 : 0), Ls = this._h5_n(L);
const ansC = md === 1 ? `De $${ta}$ vers $${tb}$` : `$${Ls}$ cm`;
const dis = md === 1
? [`De $${tb}$ vers $${ta}$`, `De $${tm}$ vers $${ta}$`, `Cela dépend de la position de $${tm}$`]
: [`$${this._h5_n(2 * L)}$ cm`, `$${this._h5_n(L / 2)}$ cm`, `Cela dépend de la position de $${tm}$`];
const opts = this.shuffle([ansC, ...dis]);
return {
chapterId: '4G3',
tier: 2,
title: "Glissement d'une translation (4ème)",
statement: md === 1
? `On considère la translation qui transforme $${ta}$ en $${tb}$. Le point $${tm}$ est déplacé parallèlement à $(${ta}${tb})$.\n**Dans quel sens ?**`
: `On considère la translation qui transforme $${ta}$ en $${tb}$, avec $${ta}${tb} = ${Ls}$ cm.\n**De quelle longueur le point $${tm}$ est-il déplacé ?**`,
type: "mcq",
options: opts,
answer: ansC,
correctIndex: opts.indexOf(ansC),
hint1: "Tous les points glissent de la même façon : même direction, même sens et même longueur que de $" + ta + "$ à $" + tb + "$.",
solution: md === 1
? `La translation qui transforme $${ta}$ en $${tb}$ fait glisser **tous** les points dans la direction de $(${ta}${tb})$, **dans le sens de $${ta}$ vers $${tb}$**.`
: `La translation fait glisser **tous** les points de la même longueur, égale à $${ta}${tb} = ${Ls}$ cm : le point $${tm}$ est donc déplacé de **$${Ls}$ cm**, quelle que soit sa position.`
};
}
const good = "Dans la même direction, dans le même sens et de la même longueur";
const opts = this.shuffle([
good,
"En tournant tous autour d'un même point",
"En passant de l'autre côté d'une même droite",
"En s'éloignant d'un même point selon un même rapport"
]);
return {
chapterId: '4G3',
tier: 2,
title: "Glissement d'une translation (4ème)",
statement: `Lors d'une translation, comment se déplacent tous les points d'une figure ?`,
type: "mcq",
options: opts,
answer: good,
correctIndex: opts.indexOf(good),
solution: "Une translation fait glisser une figure sans la tourner ni la déformer : tous ses points se déplacent **dans la même direction, dans le même sens et de la même longueur**."
};
}
} else if (t === 3) {
const vtype = this.randChoice(['circle_trans', 'midpoint_trans', 'perim_trans']);
if (vtype === 'circle_trans') {
const r = this.randInt(3, 12), d = this.randInt(5, 15, [r]);
const [U, V] = this.shuffle('ABCDEFGHIJKLNPRSTUV'.split('')).slice(0, 2);
const p = 2 * (r + d);
return {
chapterId: '4G3',
tier: 3,
title: "Image d'un cercle et parallélogramme (4ème)",
statement: `Un cercle de centre $O$ et de rayon $${r}\\text{ cm}$ a pour image, par la translation qui transforme $${U}$ en $${V}$, un cercle de centre $O'$. On sait que $${U}${V} = ${d}\\text{ cm}$. Soit $M$ un point du cercle qui n'est pas sur la droite $(OO')$, et $M'$ son image.\n**Quel est le périmètre du quadrilatère $OO'M'M$ en cm ?**`,
type: "exact",
answer: String(p),
solution: `$O'$ et $M'$ sont les images de $O$ et de $M$ par la même translation, donc $OO'M'M$ est un parallélogramme (non aplati, car $M$ n'est pas sur $(OO')$).\nLe côté $[OO']$ a la longueur du glissement : $OO' = ${U}${V} = ${d}\\text{ cm}$. Le côté $[OM]$ est un rayon : $OM = ${r}\\text{ cm}$.\n$$\\text{Périmètre} = 2 \\times (${d} + ${r}) = ${p}\\text{ cm}$$`
};
} else if (vtype === 'midpoint_trans') {
const l = this.randInt(4, 12) * 2, d = this.randInt(3, 15, [l / 2]);
const p = l + 2 * d;
return {
chapterId: '4G3',
tier: 3,
title: "Image du milieu d'un segment (4ème)",
statement: `Soit un segment $[AB]$ de longueur $${l}\\text{ cm}$ et $I$ son milieu. Une translation transforme $A$ en $A'$, $B$ en $B'$ et $I$ en $I'$. On sait que $AA' = ${d}\\text{ cm}$ et que $A'$ n'est pas sur la droite $(AB)$.\n**Quel est le périmètre du quadrilatère $AII'A'$ en cm ?**`,
type: "exact",
answer: String(p),
solution: `$A'$ et $I'$ sont les images de $A$ et de $I$ par la même translation, donc $AII'A'$ est un parallélogramme (non aplati, car $A'$ n'est pas sur $(AB)$).\nComme $I$ est le milieu de $[AB]$ : $AI = \\frac{${l}}{2} = ${l / 2}\\text{ cm}$. Le côté $[AA']$ mesure $${d}\\text{ cm}$.\n$$\\text{Périmètre} = 2 \\times (${l / 2} + ${d}) = ${p}\\text{ cm}$$`
};
} else {
let a, b, c;
do { a = this.randInt(4, 12); b = this.randInt(4, 12, [a]); c = this.randInt(4, 12, [a, b]); } while (a + b <= c || a + c <= b || b + c <= a);
const d = this.randInt(3, 15, [a, b, c]);
const [P, R, L] = this.randChoice([['A', 'B', a], ['B', 'C', b], ['A', 'C', c]]);
const per = 2 * (L + d);
return {
chapterId: '4G3',
tier: 3,
title: "Périmètre d'un parallélogramme formé par une translation (4ème)",
statement: `Le triangle $A'B'C'$ est l'image du triangle $ABC$ par une translation. On sait que $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$, $AC = ${c}\\text{ cm}$ et $AA' = ${d}\\text{ cm}$. La droite $(AA')$ n'est parallèle à aucun côté du triangle.\n**Quel est le périmètre du quadrilatère $${P}${R}${R}'${P}'$ en cm ?**`,
type: "exact",
answer: String(per),
solution: `$${P}'$ et $${R}'$ sont les images de $${P}$ et de $${R}$ par la même translation, donc $${P}${R}${R}'${P}'$ est un parallélogramme (non aplati, car $(AA')$ n'est pas parallèle à $(${P}${R})$).\nLe côté $[${P}${P}']$ a la longueur du glissement : $${P}${P}' = ${d}\\text{ cm}$. De plus, $${P}${R} = ${L}\\text{ cm}$.\n$$\\text{Périmètre} = 2 \\times (${L} + ${d}) = ${per}\\text{ cm}$$`
};
}
} else {
const vtype = this.randChoice(['coord_pos', 'coord_neg', 'coord_relatifs', 'coord_preimage']);
if (vtype === 'coord_pos') {
const dx = this.randInt(2, 6);
const dy = this.randInt(2, 6);
const x = this.randInt(1, 6);
const y = this.randInt(1, 6);
const xImg = x + dx;
const yImg = y + dy;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Coordonnées et translation (4ème)",
statement: `Dans un repère, une translation décale les points de $+${dx}$ en abscisse et $+${dy}$ en ordonnée.\n\n**Quelles sont les coordonnées du point image $M'$ de $M(${x} ; ${y})$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xImg};${yImg})`,
hint1: "On applique chaque décalage à l'abscisse et à l'ordonnée : $x' = x + dx$ et $y' = y + dy$.",
hint2: `Pour l'abscisse : $${x} + ${dx} = ${xImg}$. Pour l'ordonnée : $${y} + ${dy} = ${yImg}$. Note ta réponse sous la forme $(${xImg} ; ${yImg})$.`,
solution: `On applique les décalages de la translation aux coordonnées de $M(${x} ; ${y})$ :\n- Abscisse : $$x' = ${x} + ${dx} = ${xImg}$$\n- Ordonnée : $$y' = ${y} + ${dy} = ${yImg}$$\nLes coordonnées du point image sont donc **$M'(${xImg} ; ${yImg})$**.`
};
} else if (vtype === 'coord_neg') {
const dx = this.randInt(2, 5);
const dy = this.randInt(2, 5);
const x = this.randInt(4, 9);
const y = this.randInt(3, 8);
const xImg = x - dx;
const yImg = y + dy;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Translation avec coordonnées négatives (4ème)",
statement: `Dans un repère, une translation décale les points de $-${dx}$ en abscisse et $+${dy}$ en ordonnée.\n\n**Quelles sont les coordonnées du point image $A'$ de $A(${x} ; ${y})$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xImg};${yImg})`,
hint1: "On retranche le décalage à l'abscisse et on ajoute le décalage à l'ordonnée.",
hint2: `Pour l'abscisse : $${x} - ${dx} = ${xImg}$. Pour l'ordonnée : $${y} + ${dy} = ${yImg}$. Écris ta réponse sous la forme $(${xImg} ; ${yImg})$.`,
solution: `On applique les décalages de la translation aux coordonnées de $A(${x} ; ${y})$ :\n- Abscisse : $$x' = ${x} - ${dx} = ${xImg}$$\n- Ordonnée : $$y' = ${y} + ${dy} = ${yImg}$$\nLes coordonnées du point image sont donc **$A'(${xImg} ; ${yImg})$**.`
};
} else if (vtype === 'coord_relatifs') {
const dx = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
const dy = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
const x = this.randInt(-5, 6);
const y = this.randInt(-4, 7);
const xImg = x + dx;
const yImg = y + dy;
const dxStr = dx >= 0 ? `+${dx}` : `${dx}`;
const dyStr = dy >= 0 ? `+${dy}` : `${dy}`;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Translation de points relatifs (4ème)",
statement: `Dans un repère, une translation décale les points de $${dxStr}$ en abscisse et $${dyStr}$ en ordonnée.\n\n**Quelles sont les coordonnées du point image $B'$ de $B(${x} ; ${y})$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xImg};${yImg})`,
hint1: "Ajoute algébriquement chaque décalage (attention aux signes des relatifs).",
hint2: `Pour l'abscisse : $${x} + (${dx}) = ${xImg}$. Pour l'ordonnée : $${y} + (${dy}) = ${yImg}$. Réponds sous la forme $(${xImg} ; ${yImg})$.`,
solution: `On applique les règles d'addition des nombres relatifs aux coordonnées de $B(${x} ; ${y})$ :\n- Abscisse : $$x' = ${x} + (${dx}) = ${xImg}$$\n- Ordonnée : $$y' = ${y} + (${dy}) = ${yImg}$$\nLe point image est donc **$B'(${xImg} ; ${yImg})$**.`
};
} else {
const dx = this.randInt(2, 6);
const dy = this.randInt(2, 6);
const xFinal = this.randInt(5, 12);
const yFinal = this.randInt(4, 11);
const xStart = xFinal - dx;
const yStart = yFinal - dy;
return {
chapterId: '4G3',
tier: 4,
title: "Défi : Retrouver les coordonnées de départ (4ème)",
statement: `Une translation décale les points de $+${dx}$ en abscisse et $+${dy}$ en ordonnée. L'image d'un point $P$ par cette translation est le point $P'(${xFinal} ; ${yFinal})$.\n\n**Quelles étaient les coordonnées initiales du point $P$ ?** *(Format attendu : $(x ; y)$)*`,
type: "exact",
answer: `(${xStart};${yStart})`,
hint1: "Pour retrouver le point de départ, effectue la transformation inverse en soustrayant chaque décalage.",
hint2: `Abscisse de départ : $${xFinal} - ${dx} = ${xStart}$. Ordonnée de départ : $${yFinal} - ${dy} = ${yStart}$.`,
solution: `Pour retrouver le point initial $P$, on applique la transformation inverse (en retranchant les décalages de la translation) :\n- Abscisse : $$x = ${xFinal} - ${dx} = ${xStart}$$\n- Ordonnée : $$y = ${yFinal} - ${dy} = ${yStart}$$\nLes coordonnées initiales du point étaient donc **$P(${xStart} ; ${yStart})$**.`
};
}
}
},
_h4_fams4G3(t) {
const Q = o => this._h4_Q('4G3', t, o);
const co = (x, y) => `(${x};${y})`;
const cl = (x, y) => `(${x}~;~${y})`;
const DEFn = (A, B) => `La translation qui transforme $${A}$ en $${B}$ fait glisser chaque point dans la même direction que $(${A}${B})$, dans le même sens (de $${A}$ vers $${B}$) et de la même longueur $${A}${B}$. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et en ordonnée que pour passer de $${A}$ à $${B}$.`;
const DEF = DEFn('A', 'B');
const DEF0 = 'Une translation fait glisser tous les points de la même façon : dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
const PARAn = (A, B, C, D) => `**Propriété** : si la translation qui transforme $${A}$ en $${B}$ transforme $${C}$ en $${D}$, alors le quadrilatère $${A}${B}${D}${C}$ est un parallélogramme (éventuellement aplati).`;
const PARA = PARAn('A', 'B', 'C', 'D');
const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux.';
const pt = (lo, hi) => [this.randInt(lo, hi), this.randInt(lo, hi)];
const LET = 'ABCDEFGHIJKLMNPRSTUV'.split('');
const mcqOrd = (o, good, bad) => {
const q = this._h4_mcq('4G3', t, o, good, bad);
q.options.sort((a, b) => a.localeCompare(b, 'fr'));
q.correctIndex = q.options.indexOf(good);
return q;
};
const MOTIFS = [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0]], [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3]], [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 2]]];
const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const rot = c => norm(c.map(([x, y]) => [y, -x]));
const turn = (c, k) => { let r = c; for (let i = 0; i < k; i++) r = rot(r); return r; };
const mirX = c => norm(c.map(([x, y]) => [-x, y]));
const mirY = c => norm(c.map(([x, y]) => [x, -y]));
const motif = () => { const c = turn(norm(this.randChoice(MOTIFS)), this.randInt(0, 3)); return this.randInt(0, 1) ? mirX(c) : c; };
const dim = c => [Math.max(...c.map(p => p[0])) + 1, Math.max(...c.map(p => p[1])) + 1];
const fausses = c => this.shuffle([{ f: rot(c), q: 'tourné' }, { f: turn(c, 2), q: 'tourné' }, { f: turn(c, 3), q: 'tourné' }, { f: mirX(c), q: 'retourné' }, { f: mirY(c), q: 'retourné' }]);
const svgM = (cols, rows, figs, txt = []) => {
const u = Math.min(14, Math.floor(340 / cols)), W = cols * u, H = rows * u;
let s = `<svg viewBox="-2 -2 ${W + 4} ${H + 4}" width="${W + 4}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Motifs tracés sur un quadrillage">`;
for (let i = 0; i <= cols; i++) s += `<line x1="${i * u}" y1="0" x2="${i * u}" y2="${H}" stroke="#cbd5e1" stroke-width="0.6"/>`;
for (let j = 0; j <= rows; j++) s += `<line x1="0" y1="${j * u}" x2="${W}" y2="${j * u}" stroke="#cbd5e1" stroke-width="0.6"/>`;
for (const f of figs) for (const [x, y] of f.c) s += `<rect x="${(f.x + x) * u}" y="${(f.y + y) * u}" width="${u}" height="${u}" fill="#2563eb" fill-opacity="0.75" stroke="#2563eb" stroke-width="0.5"/>`;
for (const e of txt) s += `<text x="${e.x * u}" y="${e.y * u}" text-anchor="middle" font-size="${e.s || 11}" font-weight="700" fill="var(--text-main, #0f172a)">${e.t}</text>`;
return s + '</svg>';
};
const COIN = [[0, 0], [1, 0], [1, 1], [0, 1]];
const SIMPLES = [[0, 1], [3, 2], [1, 0], [2, 3], [0, 3], [1, 2], [3, 0], [2, 1]];
const DIAGOS = [[0, 2], [2, 0], [1, 3], [3, 1]];
const svgPav = (cols, rows, names) => {
const B = cols > 4 ? 48 : 54, S = 22, H = 38, ox = 6, oy = rows * H + 6;
const W = ox * 2 + cols * B + rows * S, Ht = rows * H + 12;
let s = `<svg viewBox="0 0 ${W} ${Ht}" width="${W}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pavage de parallélogrammes numérotés">`;
for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
const x = ox + k * B + r * S, y = oy - r * H, n = r * cols + k + 1;
s += `<polygon points="${x},${y} ${x + B},${y} ${x + B + S},${y - H} ${x + S},${y - H}" fill="${n === 1 ? 'rgba(37,99,235,0.25)' : 'none'}" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/>`;
s += `<text x="${x + (B + S) / 2}" y="${y - H / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">${n}</text>`;
}
const cx = ox + (B + S) / 2, cy = oy - H / 2;
[[ox, oy], [ox + B, oy], [ox + B + S, oy - H], [ox + S, oy - H]].forEach(([x, y], i) => {
s += `<text x="${x + 0.32 * (cx - x)}" y="${y + 0.32 * (cy - y) + 4}" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="var(--text-main, #0f172a)">${names[i]}</text>`;
});
return s + '</svg>';
};
const depl = (dc, dr) => {
const h = dc === 0 ? '' : `${Math.abs(dc) === 1 ? 'un carreau' : `${Math.abs(dc)} carreaux`} vers la ${dc > 0 ? 'droite' : 'gauche'}`;
const v = dr === 0 ? '' : `${Math.abs(dr) === 1 ? 'une rangée' : `${Math.abs(dr)} rangées`} vers le ${dr > 0 ? 'haut' : 'bas'}`;
return h && v ? `${h} et ${v}` : h || v;
};
const de = s => (/^u/.test(s) ? `d'${s}` : `de ${s}`);
const pavage = (cols, rows, paires, times) => {
const names = this.shuffle(LET).slice(0, 4);
const [i, j] = this.randChoice(paires);
const dc = (COIN[j][0] - COIN[i][0]) * times, dr = (COIN[j][1] - COIN[i][1]) * times;
const cand = [];
for (let n = 1; n <= cols * rows; n++) {
const col = (n - 1) % cols + dc, row = Math.floor((n - 1) / cols) + dr;
if (col >= 0 && col < cols && row >= 0 && row < rows) cand.push(n);
}
const n = this.randChoice(cand);
return { names, from: names[i], to: names[j], n, m: n + dr * cols + dc, dc, dr, svg: svgPav(cols, rows, names), _v: { k: '4G3.pavageImage', cols, rows, n, from: names[i], to: names[j], names, times } };
};
const T = {
1: [
() => {
const [P, R, S, U] = this.shuffle(LET).slice(0, 4);
const good = `${P}${R}${U}${S}`;
return this._h4_mcq('4G3', t, {
title: 'Translation et parallélogramme : nommer le quadrilatère',
statement: `La translation qui transforme $${P}$ en $${R}$ transforme $${S}$ en $${U}$ (les quatre points ne sont pas alignés).\n**Quel quadrilatère est alors un parallélogramme ?**`,
hint1: `Dessine la situation : le segment $[${P}${R}]$ et le segment $[${S}${U}]$ sont parallèles, de même longueur et de même sens. Ils sont donc deux côtés opposés du parallélogramme ; nomme les sommets dans l'ordre du tour.`,
hint2: '**Propriété** : si une translation transforme un premier point en un deuxième et un troisième point en un quatrième, ces quatre points, pris dans le bon ordre, forment un parallélogramme : les deux segments « point → image » en sont deux côtés opposés.',
solution: `Les segments $[${P}${R}]$ et $[${S}${U}]$ sont parallèles, de même longueur et de même sens : ce sont deux côtés opposés.\nEn faisant le tour de la figure : $${P} \\to ${R} \\to ${U} \\to ${S}$.\n**Conclusion :** $${good}$ est un parallélogramme (attention, $${P}${R}${S}${U}$ est un quadrilatère croisé).`,
_v: { k: '4G3.nom', s: good }
}, good, [`${P}${R}${S}${U}`, `${P}${S}${R}${U}`, `${P}${U}${R}${S}`]);
},
() => {
const c = motif();
const liste = fausses(c).slice(0, 3);
const idx = this.randInt(0, 3);
liste.splice(idx, 0, { f: c, q: null });
const figs = [{ c, x: Math.floor((5 - dim(c)[0]) / 2), y: this.randInt(0, 4 - dim(c)[1]) }];
const txt = [{ x: 2.5, y: 5.65, t: 'Motif' }];
liste.forEach((e, i) => {
const [w, h] = dim(e.f);
figs.push({ c: e.f, x: 5 * (i + 1) + Math.floor((5 - w) / 2), y: this.randInt(0, 4 - h) });
txt.push({ x: 5 * (i + 1) + 2.5, y: 5.65, t: `Figure ${i + 1}` });
});
const autre = this.randChoice([0, 1, 2, 3].filter(i => i !== idx));
const noms = [1, 2, 3, 4].map(i => `Figure ${i}`);
return mcqOrd({
title: 'Reconnaître l\'image d\'un motif par translation',
statement: `${svgM(25, 6, figs, txt)}Une seule des quatre figures est l'image du motif par une translation.\n**Laquelle ?**`,
hint1: 'Une translation fait seulement glisser une figure : elle ne la tourne pas et ne la retourne pas. Compare l\'orientation de chaque figure à celle du motif.',
hint2: `La figure $${autre + 1}$ ne convient pas : elle est ${liste[autre].q}e par rapport au motif. Fais la même vérification pour les autres figures.`,
solution: `Par une translation, la figure garde sa forme et son orientation.\n${liste.map((e, i) => (e.q ? `La figure $${i + 1}$ est ${e.q}e par rapport au motif.` : '')).filter(Boolean).join(' ')}\n**Conclusion :** seule la figure $${idx + 1}$ est l'image du motif par une translation.`,
_v: { k: '4G3.motifImage', ref: c, figs: liste.map(e => e.f) }
}, noms[idx], noms.filter((_, i) => i !== idx));
},
() => {
const c = motif(), [w, h] = dim(c), n = this.randInt(4, 5), p = this.randInt(w + 1, 7), k = this.randInt(3, n);
const figs = [], txt = [];
for (let i = 0; i < n; i++) { figs.push({ c, x: 1 + i * p, y: 1 }); txt.push({ x: 1 + i * p + w / 2, y: h + 2.3, t: i + 1 }); }
return Q({
title: 'Frise : compter les glissements',
statement: `${svgM(2 + (n - 1) * p + w, h + 3, figs, txt)}Cette frise est obtenue en répétant le motif $1$ par une même translation.\n**De combien de carreaux le motif $${k}$ est-il décalé vers la droite par rapport au motif $1$ ?**`,
answer: String((k - 1) * p),
hint1: 'Entre deux motifs qui se suivent, il y a un seul glissement : mesure-le sur le quadrillage en comptant les carreaux entre un point d\'un motif et le même point du motif suivant.',
hint2: `Entre le motif $1$ et le motif $${k}$, il y a $${k - 1}$ glissements : on compte les intervalles et non les motifs.`,
solution: `**Étape 1 (lecture).** Deux motifs qui se suivent sont décalés de $${p}$ carreaux.\n**Étape 2.** Du motif $1$ au motif $${k}$, il y a $${k} - 1 = ${k - 1}$ glissements :\n$$${k - 1} \\times ${p} = ${(k - 1) * p}$$\n**Conclusion :** le motif $${k}$ est décalé de $${(k - 1) * p}$ carreaux vers la droite.`,
_v: { k: '4G3.friseDecal', rang: k, p }
});
},
() => {
const dans = ([x, y]) => x >= 1 && x <= 11 && y >= 1 && y <= 8;
let A, B, Cc, dx, dy, cand;
do {
A = [this.randInt(1, 11), this.randInt(1, 8)];
dx = this.randInt(-4, 4, [0]); dy = this.randInt(-3, 3, [0]);
B = [A[0] + dx, A[1] + dy];
Cc = [this.randInt(1, 11), this.randInt(1, 8)];
cand = [[Cc[0] + dx, Cc[1] + dy], [Cc[0] - dx, Cc[1] - dy], [Cc[0] + dx, Cc[1] - dy], [Cc[0] - dx, Cc[1] + dy]];
} while (![A, B, Cc, ...cand].every(dans) || new Set([A, B, Cc, ...cand].map(String)).size !== 7);
const [la, lb, lc, l1, l2, l3, l4] = this.shuffle(LET).slice(0, 7);
const noire = 'var(--text-main, #0f172a)';
const pts = [{ n: la, x: A[0], y: A[1], c: '#2563eb' }, { n: lb, x: B[0], y: B[1], c: '#2563eb' }, { n: lc, x: Cc[0], y: Cc[1], c: '#dc2626' }, ...cand.map(([x, y], i) => ({ n: [l1, l2, l3, l4][i], x, y, c: noire }))];
const carr = (a, s) => `${Math.abs(a)} carreau${Math.abs(a) > 1 ? 'x' : ''} vers ${s}`;
const dep = `${carr(dx, dx > 0 ? 'la droite' : 'la gauche')} et de ${carr(dy, dy > 0 ? 'le haut' : 'le bas')}`;
return this._h4_mcq('4G3', t, {
title: 'Image d\'un point lue sur un quadrillage',
statement: `${this._h4_svgGrid(pts, [{ p: [A, B], c: '#2563eb', dash: true }], 1, 11, 1, 8)}On considère la translation qui transforme $${la}$ en $${lb}$.\n**Quel point est l'image de $${lc}$ par cette translation ?**`,
hint1: `Compte sur le quadrillage le déplacement pour aller de $${la}$ à $${lb}$ : combien de carreaux horizontalement, combien verticalement, et dans quel sens ? Applique ensuite ce déplacement à $${lc}$.`,
hint2: `Pour aller de $${la}$ à $${lb}$, on se déplace de ${dep}.`,
solution: `**Étape 1 (lecture).** Pour aller de $${la}$ à $${lb}$, on se déplace de ${dep}.\n**Étape 2.** On applique le même déplacement à $${lc}$ : on arrive sur le point $${l1}$.\n**Conclusion :** l'image de $${lc}$ est le point $${l1}$.`,
_v: { k: '4G3.pointNomme', A, B, C: Cc, pts: pts.map(({ n, x, y }) => ({ n, x, y })) }
}, `$${l1}$`, [`$${l2}$`, `$${l3}$`, `$${l4}$`]);
}
],
2: [
() => {
let A, B, Cc, D; do { A = pt(-5, 5); B = pt(-5, 5); Cc = pt(-5, 5); D = [Cc[0] + B[0] - A[0], Cc[1] + B[1] - A[1]]; } while ((A[0] === B[0] && A[1] === B[1]) || Math.abs(D[0]) > 5 || Math.abs(D[1]) > 4 || Math.abs(Cc[1]) > 4 || Math.abs(A[1]) > 4 || Math.abs(B[1]) > 4 || (B[0] - A[0]) * (Cc[1] - A[1]) === (B[1] - A[1]) * (Cc[0] - A[0]));
const svg = this._h4_svgGrid([{ n: 'A', x: A[0], y: A[1] }, { n: 'B', x: B[0], y: B[1] }, { n: 'C', x: Cc[0], y: Cc[1], c: '#dc2626' }], [{ p: [A, B], c: '#2563eb' }]);
const dx = B[0] - A[0], dy = B[1] - A[1];
return Q({
title: 'Image d\'un point par translation sur un quadrillage',
statement: `${svg}On considère la translation qui transforme $A$ en $B$.\n**Lire sur la figure puis donner les coordonnées du point $D$, image de $C$ par cette translation** (réponse sous la forme $(x;y)$).`,
answer: co(D[0], D[1]),
hint1: 'Compte sur le quadrillage le déplacement pour aller de $A$ à $B$ : combien de carreaux horizontalement, combien verticalement (et dans quel sens) ? Applique ensuite ce déplacement à $C$.',
hint2: DEF,
solution: `**Étape 1 (lecture).** $A${cl(A[0], A[1])}$, $B${cl(B[0], B[1])}$ et $C${cl(Cc[0], Cc[1])}$. Pour aller de $A$ à $B$, on se déplace de $${dx}$ en abscisse et de $${dy}$ en ordonnée.\n**Étape 2 (image).** $x_D = ${Cc[0]} ${dx < 0 ? '-' : '+'} ${Math.abs(dx)} = ${D[0]}$ et $y_D = ${Cc[1]} ${dy < 0 ? '-' : '+'} ${Math.abs(dy)} = ${D[1]}$.\n**Conclusion :** $D${cl(D[0], D[1])}$ ; le quadrilatère $ABDC$ est un parallélogramme.`,
_v: { k: '4G3.image', A, B, C: Cc }
});
},
() => {
const ab = this.randInt(3, 15), ac = this.randInt(3, 15, [ab]);
const ask = this.randChoice(['CD', 'BD']);
return Q({
title: 'Longueurs dans le parallélogramme d\'une translation',
statement: `La translation qui transforme $A$ en $B$ transforme $C$ en $D$ (points non alignés). On sait que $AB = ${ab}$ cm et $AC = ${ac}$ cm.\n**Quelle est la longueur $${ask}$ (en cm) ?**`,
answer: String(ask === 'CD' ? ab : ac),
hint1: `Trace le quadrilatère $ABDC$ : de quelle nature est-il ? Repère ensuite le côté opposé à $[${ask}]$.`,
hint2: `${PARA} Dans un parallélogramme, les côtés opposés ont la même longueur.`,
solution: `**Étape 1.** D'après la propriété de la translation, $ABDC$ est un parallélogramme.\n**Étape 2.** Ses côtés opposés ont la même longueur : $CD = AB$ et $BD = AC$.\n**Conclusion :** $${ask} = ${ask === 'CD' ? ab : ac}$ cm.`,
_v: { k: '4G3.para', ab, ac, ask }
});
},
() => {
const c = motif(), p = this.randInt(5, 7), k = this.randInt(2, 5);
const ff = this.randChoice(fausses(c));
const liste = [], figs = [], txt = [];
for (let i = 1; i <= 5; i++) {
const f = i === k ? ff.f : c;
liste.push(f);
figs.push({ c: f, x: 1 + (i - 1) * p, y: 0 });
txt.push({ x: 1 + (i - 1) * p + dim(f)[0] / 2, y: 5.65, t: i });
}
const ok = this.randChoice([2, 3, 4, 5].filter(i => i !== k));
const noms = [2, 3, 4, 5].map(i => `Le motif ${i}`);
return mcqOrd({
title: 'Frise : repérer le motif qui ne convient pas',
statement: `${svgM(2 + 4 * p + dim(liste[4])[0], 6, figs, txt)}On a voulu construire une frise en répétant le motif $1$ par une même translation. Un des motifs ne convient pas.\n**Lequel ?**`,
hint1: 'Une translation fait seulement glisser une figure : elle ne la tourne pas et ne la retourne pas. Compare chaque motif au motif $1$.',
hint2: `Repère un détail du motif $1$, par exemple un carreau qui dépasse, et vérifie qu'il est au même endroit sur chaque motif. Le motif $${ok}$ convient.`,
solution: `Par une translation, tous les motifs gardent la même orientation. Le motif $${k}$ est ${ff.q} par rapport au motif $1$ : il ne peut pas être son image par une translation.\n**Conclusion :** c'est le motif $${k}$ qui ne convient pas.`,
_v: { k: '4G3.friseIntrus', figs: liste }
}, `Le motif ${k}`, noms.filter(x => x !== `Le motif ${k}`));
},
() => {
const P = pavage(4, 3, SIMPLES, 1), sens = de(depl(P.dc, P.dr));
return Q({
title: 'Pavage : image d\'un carreau',
statement: `${P.svg}Ce pavage est obtenu en répétant le carreau $1$ par des translations.\n**Quel est le numéro de l'image du carreau $${P.n}$ par la translation qui transforme $${P.from}$ en $${P.to}$ ?**`,
answer: String(P.m),
hint1: `Regarde sur le carreau $1$ comment on passe de $${P.from}$ à $${P.to}$ : le carreau $${P.n}$ subit exactement le même glissement.`,
hint2: `Cette translation déplace chaque carreau ${sens}${P.dr ? ` : son image touche son côté du ${P.dr > 0 ? 'haut' : 'bas'}` : ''}.`,
solution: `**Étape 1.** Sur le carreau $1$, on passe de $${P.from}$ à $${P.to}$ par un glissement ${sens}.\n**Étape 2.** La translation déplace tous les carreaux de la même façon : le carreau $${P.n}$ se déplace ${sens}.\n**Conclusion :** son image est le carreau $${P.m}$.`,
_v: P._v
});
}
],
3: [
() => {
const a = this.randInt(30, 100), b = this.randInt(20, 150 - a);
return Q({
title: 'Angle de l\'image d\'un triangle',
statement: `Le triangle $A'B'C'$ est l'image du triangle $ABC$ par une translation. On sait que $\\widehat{BAC} = ${a}^\\circ$ et $\\widehat{ABC} = ${b}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{A'C'B'}$ ?**`,
answer: String(180 - a - b),
hint1: 'L\'angle $\\widehat{A\'C\'B\'}$ est l\'image d\'un angle du triangle $ABC$ : lequel ? Calcule ce dernier avec les deux angles connus.',
hint2: `${CONS} La somme des mesures des angles d'un triangle est égale à $180^\\circ$.`,
solution: `**Étape 1 (somme des angles).** Dans le triangle $ABC$ : $\\widehat{ACB} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.\n**Étape 2 (conservation).** La translation conserve les angles, donc $\\widehat{A'C'B'} = \\widehat{ACB}$.\n**Conclusion :** $\\widehat{A'C'B'} = ${180 - a - b}^\\circ$.`,
_v: { k: '4G3.angle', a, b }
});
},
() => {
let A, B, Cc; do { A = pt(-4, 4); B = pt(-4, 4); Cc = pt(-4, 4); } while ((A[0] === B[0] && A[1] === B[1]) || (A[0] - Cc[0]) * (B[1] - Cc[1]) === (A[1] - Cc[1]) * (B[0] - Cc[0]));
const D = [Cc[0] + B[0] - A[0], Cc[1] + B[1] - A[1]];
return Q({
title: 'Quatrième sommet d\'un parallélogramme',
statement: `Dans un repère, on donne $A${cl(A[0], A[1])}$, $B${cl(B[0], B[1])}$ et $C${cl(Cc[0], Cc[1])}$.\n**Donner les coordonnées du point $D$ tel que $ABDC$ soit un parallélogramme** (réponse sous la forme $(x;y)$).`,
answer: co(D[0], D[1]),
hint1: 'Interprète $ABDC$ parallélogramme avec une translation : $D$ est l\'image de $C$ par la translation qui transforme $A$ en $B$. Calcule le déplacement de $A$ à $B$.',
hint2: `${PARA} ${DEF}`,
solution: `**Étape 1.** $ABDC$ est un parallélogramme lorsque $D$ est l'image de $C$ par la translation qui transforme $A$ en $B$.\n**Étape 2 (déplacement).** De $A$ à $B$ : $${B[0]} - ${A[0] < 0 ? `(${A[0]})` : A[0]} = ${B[0] - A[0]}$ en abscisse et $${B[1]} - ${A[1] < 0 ? `(${A[1]})` : A[1]} = ${B[1] - A[1]}$ en ordonnée.\n**Étape 3 (image).** $x_D = ${Cc[0]} + ${B[0] - A[0] < 0 ? `(${B[0] - A[0]})` : B[0] - A[0]} = ${D[0]}$ et $y_D = ${Cc[1]} + ${B[1] - A[1] < 0 ? `(${B[1] - A[1]})` : B[1] - A[1]} = ${D[1]}$.\n**Conclusion :** $D${cl(D[0], D[1])}$.`,
_v: { k: '4G3.image', A, B, C: Cc }
});
},
() => {
const som = this.shuffle(LET).slice(0, 4);
const at = k => som[((k % 4) + 4) % 4];
const i = this.randInt(0, 3), dir = this.randChoice([1, -1]);
const X = at(i), Y = at(i + dir), Wx = at(i - dir), Wy = at(i + 2 * dir);
const dansFig = this.randInt(0, 2) > 0;
const src = dansFig ? Wx : Wy;
const good = dansFig ? `$${Wy}$` : 'Aucun sommet';
const bad = dansFig ? [`$${X}$`, `$${Y}$`, 'Aucun sommet'] : [`$${X}$`, `$${Y}$`, `$${Wx}$`];
return this._h4_mcq('4G3', t, {
title: 'Image d\'un sommet dans un parallélogramme',
statement: `$${som.join('')}$ est un parallélogramme (sommets cités dans l'ordre du tour). On considère la translation qui transforme $${X}$ en $${Y}$.\n**Quel sommet du parallélogramme est l'image du point $${src}$ par cette translation ?**`,
hint1: `Cherche un côté du parallélogramme qui part de $${src}$, qui est parallèle au côté joignant $${X}$ et $${Y}$, et qu'on parcourt dans le même sens que de $${X}$ vers $${Y}$.`,
hint2: `Le côté opposé à celui qui joint $${X}$ et $${Y}$ a pour extrémité $${src}$ : regarde dans quel sens il faut le parcourir.`,
solution: dansFig
? `La translation fait glisser tous les points comme de $${X}$ à $${Y}$. Dans le parallélogramme, le côté $[${Wx}${Wy}]$ est opposé au côté $[${X}${Y}]$ : il lui est parallèle, de même longueur, et on va de $${Wx}$ à $${Wy}$ dans le même sens que de $${X}$ à $${Y}$.\n**Conclusion :** l'image de $${src}$ est le sommet $${Wy}$.`
: `La translation fait glisser tous les points comme de $${X}$ à $${Y}$. Le côté $[${Wx}${Wy}]$ est opposé au côté $[${X}${Y}]$ et on va de $${Wx}$ à $${Wy}$ dans le même sens que de $${X}$ à $${Y}$. En partant de $${Wy}$, le même glissement mène donc plus loin que $${Wy}$, en dehors du parallélogramme.\n**Conclusion :** l'image de $${src}$ n'est aucun sommet du parallélogramme.`,
_v: { k: '4G3.sommet', sommets: som, from: X, to: Y, src }
}, good, bad);
},
() => {
const times = this.randChoice([1, 2]);
const P = pavage(5, 3, times === 1 ? DIAGOS : SIMPLES, times), sens = depl(P.dc, P.dr);
return Q({
title: times === 1 ? 'Pavage : translation en diagonale' : 'Pavage : deux fois la même translation',
statement: times === 1
? `${P.svg}Ce pavage est obtenu en répétant le carreau $1$ par des translations.\n**Quel est le numéro de l'image du carreau $${P.n}$ par la translation qui transforme $${P.from}$ en $${P.to}$ ?**`
: `${P.svg}Ce pavage est obtenu en répétant le carreau $1$ par des translations. On applique deux fois de suite au carreau $${P.n}$ la translation qui transforme $${P.from}$ en $${P.to}$.\n**Quel est le numéro du carreau obtenu ?**`,
answer: String(P.m),
hint1: `Regarde sur le carreau $1$ comment on passe de $${P.from}$ à $${P.to}$ : combien de carreaux vers la droite ou la gauche, combien de rangées vers le haut ou le bas ?`,
hint2: times === 1
? `Cette translation déplace chaque carreau ${de(sens)} : déplace d'abord le carreau $${P.n}$ sur sa rangée, puis change de rangée.`
: `Une seule translation déplace chaque carreau ${de(depl(P.dc / 2, P.dr / 2))}. Il faut appliquer ce déplacement deux fois.`,
solution: times === 1
? `**Étape 1.** Sur le carreau $1$, on passe de $${P.from}$ à $${P.to}$ par un glissement ${de(sens)}.\n**Étape 2.** Le carreau $${P.n}$ se déplace de la même façon.\n**Conclusion :** son image est le carreau $${P.m}$.`
: `**Étape 1.** Sur le carreau $1$, on passe de $${P.from}$ à $${P.to}$ par un glissement ${de(depl(P.dc / 2, P.dr / 2))}.\n**Étape 2.** Appliquée deux fois, cette translation déplace le carreau $${P.n}$ ${de(sens)}.\n**Conclusion :** on arrive au carreau $${P.m}$.`,
_v: P._v
});
},
() => {
const n = this.randInt(4, 12), l = this.randInt(2, 6), p = this.randInt(l + 1, l + 5);
const tot = (n - 1) * p + l;
return Q({
title: 'Longueur d\'une frise',
statement: `Une frise est formée de $${n}$ motifs identiques de $${l}$ cm de large. Chaque motif est l'image du précédent par la translation de $${p}$ cm vers la droite.\n**Quelle est la longueur de la frise (en cm), du bord gauche du premier motif au bord droit du dernier ?**`,
answer: String(tot),
hint1: 'Compte les glissements : il y en a un de moins que de motifs. N\'oublie pas d\'ajouter ensuite la largeur du dernier motif.',
hint2: `Du bord gauche du premier motif au bord gauche du dernier, il y a $${n - 1}$ glissements de $${p}$ cm.`,
solution: `**Étape 1.** Du bord gauche du premier motif au bord gauche du dernier, il y a $${n} - 1 = ${n - 1}$ glissements de $${p}$ cm, soit $${n - 1} \\times ${p} = ${(n - 1) * p}$ cm.\n**Étape 2.** Il reste la largeur du dernier motif :\n$$${(n - 1) * p} + ${l} = ${tot}$$\n**Conclusion :** la frise mesure $${tot}$ cm.`,
_v: { k: '4G3.friseLong', n, p, l }
});
}
],
4: [
() => {
const u = [this.randInt(-5, 5, [0]), this.randInt(-5, 5)], v = [this.randInt(-5, 5), this.randInt(-5, 5, [0])];
const M = pt(-6, 6);
const M1 = [M[0] + u[0], M[1] + u[1]], M2 = [M1[0] + v[0], M1[1] + v[1]];
const dir = (d, h, vt) => `${d[0] === 0 ? '' : `${Math.abs(d[0])} unité${Math.abs(d[0]) > 1 ? 's' : ''} vers la ${d[0] > 0 ? 'droite' : 'gauche'}`}${d[0] !== 0 && d[1] !== 0 ? ' et ' : ''}${d[1] === 0 ? '' : `${Math.abs(d[1])} unité${Math.abs(d[1]) > 1 ? 's' : ''} vers le ${d[1] > 0 ? 'haut' : 'bas'}`}`;
return Q({
title: 'Défi : enchaîner deux translations',
statement: `Dans un repère, on part du point $M${cl(M[0], M[1])}$.\n- La translation $t_1$ déplace les points de ${dir(u)} ;\n- la translation $t_2$ déplace les points de ${dir(v)}.\nOn applique $t_1$ à $M$, puis $t_2$ au point obtenu.\n**Quelles sont les coordonnées du point final ?** (réponse sous la forme $(x;y)$)`,
answer: co(M2[0], M2[1]),
hint1: 'Traduis chaque déplacement par un décalage d\'abscisse et un décalage d\'ordonnée (positif vers la droite ou le haut, négatif vers la gauche ou le bas), puis applique-les l\'un après l\'autre.',
hint2: `${DEF0} Enchaîner deux translations revient à faire une seule translation : les décalages s'additionnent.`,
solution: `**Étape 1 ($t_1$).** Décalages $${u[0]}$ et $${u[1]}$ : $M_1${cl(M1[0], M1[1])}$.\n**Étape 2 ($t_2$).** Décalages $${v[0]}$ et $${v[1]}$ : $M_2${cl(M2[0], M2[1])}$.\n**Remarque :** c'est l'image de $M$ par une seule translation de décalages $${u[0] + v[0]}$ et $${u[1] + v[1]}$.\n**Conclusion :** le point final a pour coordonnées $${cl(M2[0], M2[1])}$.`,
_v: { k: '4G3.compo', M, u, v }
});
},
() => {
const b = this.randInt(2, 7), h = this.randInt(2, 6), x0 = this.randInt(-5, 0), y0 = this.randInt(-4, 0);
const A = [x0, y0], B = [x0 + b, y0], Cc = [x0, y0 + h];
const dx = this.randInt(-3, 3, [0]), dy = this.randInt(-3, 3);
const svg = this._h4_svgGrid([{ n: 'A', x: A[0], y: A[1] }, { n: 'B', x: B[0], y: B[1] }, { n: 'C', x: Cc[0], y: Cc[1] }], [{ p: [A, B, Cc], closed: true, fill: 'rgba(37,99,235,0.12)' }], -6, 8, -5, 7);
const area = b * h / 2;
return Q({
title: 'Défi : aire de l\'image d\'un triangle',
statement: `${svg}Le triangle $ABC$ est tracé dans un repère (unité : 1 cm). On le déplace par la translation de ${Math.abs(dx)} unité${Math.abs(dx) > 1 ? 's' : ''} vers la ${dx > 0 ? 'droite' : 'gauche'}${dy ? ` et ${Math.abs(dy)} unité${Math.abs(dy) > 1 ? 's' : ''} vers le ${dy > 0 ? 'haut' : 'bas'}` : ''} ; on obtient le triangle $A'B'C'$.\n**Quelle est l'aire (en cm²) du triangle $A'B'C'$ ?**`,
answer: String(area),
hint1: 'Inutile de construire l\'image : calcule l\'aire de $ABC$ (triangle rectangle en $A$, lis les longueurs des côtés de l\'angle droit sur le quadrillage).',
hint2: `${CONS} Aire d'un triangle rectangle : $\\frac{\\text{produit des côtés de l'angle droit}}{2}$.`,
solution: `**Étape 1 (lecture).** $ABC$ est rectangle en $A$ avec $AB = ${b}$ cm et $AC = ${h}$ cm.\n**Étape 2 (aire).** $\\mathcal{A}_{ABC} = \\frac{${b} \\times ${h}}{2} = ${this.formatDecimal(area)}$ cm².\n**Étape 3 (conservation).** La translation conserve les aires.\n**Conclusion :** l'aire de $A'B'C'$ est $${this.formatDecimal(area)}$ cm².`,
_v: { k: '4G3.aire', b, h }
});
},
() => {
const [P, R, U, S, E] = this.shuffle(LET).slice(0, 5);
const a = this.randInt(3, 14), b = this.randInt(3, 14, [a]);
const which = this.randChoice(['R', 'S']);
const ask = this.randChoice(['longueur', 'longueur', 'milieu']);
const [vers, dep, lg] = which === 'R' ? [R, S, a] : [S, R, b];
const base = `$${P}${R}${U}${S}$ est un parallélogramme (sommets cités dans l'ordre du tour), avec $${P}${R} = ${a}$ cm et $${P}${S} = ${b}$ cm. Le point $${E}$ est l'image de $${U}$ par la translation qui transforme $${P}$ en $${vers}$.`;
const h1 = `Compare le déplacement de $${dep}$ à $${U}$ et celui de $${U}$ à $${E}$.`;
const h2 = `Dans un parallélogramme, deux côtés opposés se parcourent dans le même sens : la translation qui transforme $${P}$ en $${vers}$ transforme aussi $${dep}$ en $${U}$.`;
const sol = `**Étape 1.** $${P}${R}${U}${S}$ est un parallélogramme, donc la translation qui transforme $${P}$ en $${vers}$ transforme aussi $${dep}$ en $${U}$.\n**Étape 2.** Cette translation transforme aussi $${U}$ en $${E}$ : les déplacements de $${dep}$ à $${U}$ et de $${U}$ à $${E}$ sont les mêmes. Les points $${dep}$, $${U}$ et $${E}$ sont donc alignés dans cet ordre, avec $${dep}${U} = ${U}${E} = ${P}${vers} = ${lg}$ cm.`;
const v = { k: '4G3.deuxTrans', ask, a, b, which, noms: { P, R, U, S, E } };
if (ask === 'longueur') {
return Q({
title: 'Défi : deux translations dans un parallélogramme',
statement: `${base}\n**Quelle est la longueur $${dep}${E}$ (en cm) ?**`,
answer: String(2 * lg),
hint1: h1,
hint2: h2,
solution: `${sol}\n**Conclusion :** $${dep}${E} = 2 \\times ${lg} = ${2 * lg}$ cm.`,
_v: v
});
}
const good = `$${U}$ est le milieu de $[${dep}${E}]$`;
return this._h4_mcq('4G3', t, {
title: 'Défi : deux translations dans un parallélogramme',
statement: `${base}\n**Quelle affirmation est vraie ?**`,
hint1: h1,
hint2: h2,
solution: `${sol}\n**Conclusion :** ${good}.`,
_v: v
}, good, [`$${dep}$ est le milieu de $[${U}${E}]$`, `$${E}$ est le milieu de $[${dep}${U}]$`, `$${U}$ est le milieu de $[${P}${E}]$`]);
},
() => {
const l = this.randInt(3, 8), p = this.randInt(l + 1, l + 5), n = this.randInt(6, 14), r = this.randInt(0, p - 1);
const L = l + (n - 1) * p + r, X = L - l, g = n - 1;
return Q({
title: 'Défi : frise sur un bandeau',
statement: `Un bandeau mesure $${L}$ cm de long. On le décore avec une frise : un motif de $${l}$ cm de large est répété par la translation de $${p}$ cm vers la droite. Le premier motif touche le bord gauche du bandeau et aucun motif ne doit dépasser.\n**Combien de motifs peut-on placer au maximum ?**`,
answer: String(n),
hint1: 'Place d\'abord le premier motif : il reste une certaine longueur pour les glissements. Cherche combien de glissements complets y tiennent, sans oublier le premier motif à la fin.',
hint2: `Après la largeur du premier motif, il reste $${X}$ cm. Chaque glissement occupe $${p}$ cm.`,
solution: `**Étape 1.** Le premier motif occupe $${l}$ cm : il reste $${L} - ${l} = ${X}$ cm pour les glissements.\n**Étape 2.** Chaque glissement occupe $${p}$ cm. Or $${g} \\times ${p} = ${g * p}$ et $${g + 1} \\times ${p} = ${(g + 1) * p}$, avec $${g * p} \\leqslant ${X} < ${(g + 1) * p}$ : on peut faire au plus $${g}$ glissements.\n**Conclusion :** avec le premier motif, on place au maximum $${g} + 1 = ${n}$ motifs.`,
_v: { k: '4G3.friseNb', L, l, p }
});
},
() => {
const TAI = [10, 15, 20, 25, 30, 40, 50];
let a, b, m, k;
do { a = this.randChoice(TAI); b = this.randChoice(TAI); m = this.randInt(6, 20); k = this.randInt(4, 15); } while (a === b || a * m > 600 || b * k > 300 || b * k < 120);
const L = a * m, H = b * k;
return Q({
title: 'Défi : carreler un mur',
statement: `On veut recouvrir un mur rectangulaire de $${this._h5_n(L / 100)}$ m de long et de $${this._h5_n(H / 100)}$ m de haut, sans trou ni chevauchement, avec des carreaux rectangulaires de $${a}$ cm de large et de $${b}$ cm de haut. Tous les carreaux sont obtenus à partir d'un premier carreau par des translations.\n**Combien faut-il de carreaux ?**`,
answer: String(m * k),
hint1: 'Une translation ne tourne pas les carreaux. Convertis les dimensions du mur en cm, puis cherche combien de carreaux tiennent sur une rangée et combien de rangées il y a.',
hint2: `En cm, le mur mesure $${L}$ de long et $${H}$ de haut. Sur une rangée, il tient $${L} \\div ${a}$ carreaux.`,
solution: `**Étape 1 (conversion).** Le mur mesure $${L}$ cm de long et $${H}$ cm de haut.\n**Étape 2.** Sur une rangée, il tient $${L} \\div ${a} = ${m}$ carreaux, et il y a $${H} \\div ${b} = ${k}$ rangées.\n**Conclusion :** il faut $${m} \\times ${k} = ${m * k}$ carreaux.`,
_v: { k: '4G3.pavageNb', L, H, a, b }
});
}
]
};
return T[t];
},
_h5_n(x) {
const v = +(+x).toFixed(6);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
return (neg ? '-' : '') + ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (dp ? `{,}${dp}` : '');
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
erreur_4G3() {
const P = rnd(16, 30), t = rnd(2, 9), S = rnd(6, Math.floor(P * P / 24), [P, t]), a = rnd(35, 85);
const mesures = [
{ n: 'le périmètre', q: 'Quel est le périmètre du triangle obtenu, en cm ?', v: P, u: ' cm', loi: 'Une translation conserve les longueurs' },
{ n: 'l\'aire', q: 'Quelle est l\'aire du triangle obtenu, en cm² ?', v: S, u: ' cm²', loi: 'Une translation conserve les aires' },
{ n: 'l\'angle', q: 'Combien de degrés mesure cet angle dans le triangle obtenu ?', v: a, u: ' degrés', loi: 'Une translation conserve les angles' }
];
const ordre = G.shuffle(mesures), k = rnd(0, 2), f = ordre[k];
return {
type: 'relations', sujet: 'translation', intro: `Un triangle a un périmètre de $${P}$ cm, une aire de $${S}$ cm² et un angle de $${a}$ degrés. On le déplace par une translation de $${t}$ cm. ${nom()} décrit le triangle obtenu.`, fausse: k + 1,
lignes: ordre.map((m, i) => (i === k ? { t: `Le triangle a glissé de $${t}$ cm, donc ${m.n} mesure $${m.v} + ${t} = ${m.v + t}$${m.u}.`, c: `${m.v + t} = ${m.v}` } : { t: `${m.loi} : ${m.n} mesure $${m.v}$${m.u}.`, c: `${m.v} = ${m.v}` })),
pourquoi: `La figure glisse sans se déformer : ${f.n} ne change pas.`,
correction: `${f.loi} : ${f.n} mesure toujours $${f.v}$${f.u}.`,
demande: f.q, reponse: f.v, cible: String(f.v),
indice: 'Découpe la figure dans du papier et fais-la glisser : qu\'est-ce qui change ?', indice2: 'Une translation conserve longueurs, angles, périmètres et aires.'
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
const pl = G.atelier.pl;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const cote = G.atelierFigures.cote;
const va = Math.abs, V = { c: C.vert, w: 2.6 };
const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const PETITS = [[[0, 0], [0, 1], [0, 2], [1, 0]], [[0, 0], [0, 1], [1, 0], [1, 1], [0, 2]]];
const GRANDS = [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 2]], [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [0, 2], [1, 0]]];
const norme = (M) => { const a = Math.min(...M.map((p) => p[0])), b = Math.min(...M.map((p) => p[1])); return M.map(([x, y]) => [x - a, y - b]); };
const quart = (M) => norme(M.map(([x, y]) => [y, -x])), miroir = (M) => norme(M.map(([x, y]) => [-x, y])), demi = (M) => quart(quart(M));
const motif = (liste) => { let M = pick(liste); for (let k = rnd(0, 3); k > 0; k--) M = quart(M); return rnd(0, 1) ? miroir(M) : M; };
const taille = (M) => [Math.max(...M.map((p) => p[0])) + 1, Math.max(...M.map((p) => p[1])) + 1];
const place = (M, x, y) => M.map(([a, b]) => [a + x, b + y]);
const cadrille = (c, l, u) => suite(c + 1, (i) => L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.5 })).join('') + suite(l + 1, (j) => L(0, j * u, c * u, j * u, { c: C.gris, w: 0.5 })).join('');
const cases = (M, l, u, c, f = 0.45) => M.map(([x, y]) => rect(x * u, (l - 1 - y) * u, u, u, { fond: c, f, c, w: 1.4 })).join('');
const zone = (M) => { const X = M.map((p) => p[0] + 1), Y = M.map((p) => p[1] + 1); return `colonnes ${Math.min(...X)} à ${Math.max(...X)}, lignes ${Math.min(...Y)} à ${Math.max(...Y)}`; };
const dites = (M) => M.map(([x, y]) => `(${x + 1} ; ${y + 1})`).join(', ');
const carr = (n) => `$${va(n)}$ ${pl(n, 'carreau', 'carreaux')}`;
const horiz = (n) => `vers la ${n > 0 ? 'droite' : 'gauche'}`, vert = (n) => `vers le ${n > 0 ? 'haut' : 'bas'}`;
const trajet = (x, y) => [x && `${carr(x)} ${horiz(x)}`, y && `${carr(y)} ${vert(y)}`].filter(Boolean).join(' et ');
const LET = 'EFGHJKLMNPRSTU'.split('');
const lus = (s) => { const P = {}; for (const m of s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)"[^>]*><text[^>]*>(\w)</g)) P[m[3]] = [m[1] / 22, -m[2] / 22]; return P; };
const friseLue = (s) => {
const R = [...s.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]), u = R[0][1], b = (k) => Math.min(...R.slice(5 * k, 5 * k + 5).map((p) => p[0]));
return { w: Math.round((Math.max(...R.slice(0, 5).map((p) => p[0])) - b(0)) / u + 1), p: Math.round((b(1) - b(0)) / u) };
};
const net = (q, L) => {
const cle = (x) => String(x).replace(/[$\s]/g, '').replace('.', ','), listes = L.map((f) => [].concat(f.a).filter((x) => x instanceof RegExp || cle(x) !== cle(q.answer)));
const fois = {}; listes.forEach((l) => new Set(l.filter((x) => !(x instanceof RegExp)).map(cle)).forEach((x) => { fois[x] = (fois[x] || 0) + 1; }));
return L.map((f, i) => ({ a: listes[i].filter((x) => x instanceof RegExp || fois[cle(x)] === 1), m: f.m })).filter((f) => f.a.length);
};
const lettre = (t) => t.replace(/[$\s]/g, '');
function connues(q, o) {
const texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), N = o.nombres(texte), rep = Number(String(q.answer).replace(',', '.'));
const titre = q.title.replace(/ \(4ème\)$/, ''), autres = (m) => (q.options || []).filter((_, i) => i !== q.correctIndex).map((t) => ({ a: t, m }));
const couple = (x, y) => `(${o.decimal(x)};${o.decimal(y)})`, points = o.nombres(texte.replace(/~/g, ' '));
switch (titre) {
case 'Reconnaître l\'image d\'un motif par translation':
return autres('Compare cette figure au motif, détail par détail : elle a tourné, ou elle s\'est retournée comme dans un miroir. Un glissement ne fait ni l\'un ni l\'autre.');
case 'Frise : repérer le motif qui ne convient pas':
return autres('Ce motif a la même orientation que le motif $1$ : on l\'obtient bien en faisant glisser le premier. Compare les autres.');
case 'Frise : compter les glissements': {
if (!/<rect/.test(q.statement)) { const [p, n] = N; return [{ a: String(p * n), m: 'Tu as compté autant de glissements que de motifs. Entre deux motifs voisins, il n\'y a qu\'un seul glissement : compte les passages.' }, { a: String(p), m: 'C\'est la longueur d\'un seul glissement : elle mène au motif suivant.' }]; }
const { w, p } = friseLue(q.statement), k = rep / p + 1;
return [{ a: String(p), m: 'C\'est la longueur d\'un seul glissement : elle mène seulement au motif suivant.' },
{ a: String(k * p), m: 'Tu as compté autant de glissements que de motifs. Pose ton doigt sur le motif $1$ et compte les passages d\'un motif au suivant.' },
{ a: [String((k - 1) * (p - w)), String(p - w)], m: 'As-tu compté les carreaux vides entre les motifs ? Un glissement se mesure d\'un coin d\'un motif au même coin du motif suivant.' },
{ a: String((k - 1) * p + w), m: 'As-tu mesuré jusqu\'au bord droit du dernier motif ? Compte d\'un coin du motif $1$ au même coin de l\'autre motif.' }];
}
case 'Translation et parallélogramme : nommer le quadrilatère': case 'Nature du quadrilatère formé par translation': case 'Nature du quadrilatère formé': {
if (/précision/.test((q.options || []).join())) return [
{ a: /précision/, m: 'C\'est bien un parallélogramme, mais l\'énoncé donne une information de plus sur deux côtés qui se suivent. Que permet-elle de dire ?' },
{ a: /losange/i, m: 'Pour un losange, il faut deux côtés qui se suivent de même longueur. L\'énoncé le dit-il ?' },
{ a: /rectangle/i, m: 'Pour un rectangle, il faut un angle droit. L\'énoncé en donne-t-il un ?' },
{ a: /trap/i, m: 'Les deux segments « point, image » sont parallèles, mais ils ont aussi la même longueur. Que peut-on dire de plus ?' }];
if (/losange|rectangle/i.test((q.options || []).join())) return [
{ a: /losange/i, m: 'Il faudrait que deux côtés qui se suivent aient la même longueur. L\'énoncé ne le dit pas.' },
{ a: /rectangle/i, m: 'Il faudrait un angle droit. L\'énoncé n\'en donne pas.' },
{ a: /trap/i, m: 'Les deux segments « point, image » sont parallèles, mais ils ont aussi la même longueur. Que peut-on dire de plus ?' }];
return autres('Fais un dessin, puis suis les sommets dans l\'ordre de ce nom : deux des côtés se croisent.');
}
case 'Image d\'un point lue sur un quadrillage': {
const P = lus(q.statement), [a, b, c] = [...texte.matchAll(/\$(\w)\$/g)].map((m) => P[m[1]]), d = [b[0] - a[0], b[1] - a[1]];
return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
const p = P[lettre(t)], e = [Math.round(p[0] - c[0]), Math.round(p[1] - c[1])], x = Math.round(d[0]) === e[0], y = Math.round(d[1]) === e[1];
return { a: t, m: x ? 'Le déplacement horizontal est bon. Vérifie si l\'on monte ou si l\'on descend.' : y ? 'Le déplacement vertical est bon. Vérifie si l\'on va vers la droite ou vers la gauche.' : 'Tu as fait le glissement à l\'envers, de l\'arrivée vers le départ. Dans l\'énoncé, repère le point de départ, puis son image.' };
});
}
case 'Conservation de la distance par translation':
return [{ a: N.filter((n) => n !== rep).map(String), m: 'C\'est la longueur d\'un autre côté. Enlève les « prime » du segment demandé : tu trouves le côté de départ qui lui correspond.' },
{ a: String(N.reduce((s, n) => s + n, 0)), m: 'Tu as calculé le périmètre du triangle. On demande la longueur d\'un seul côté.' }];
case 'Conservation des angles par translation': {
const [a, b] = N;
return [{ a: String(a === rep ? b : a), m: 'C\'est la mesure d\'un autre angle. Le sommet d\'un angle est la lettre du milieu : retrouve l\'angle de départ qui correspond.' },
{ a: String(180 - a - b), m: 'C\'est la mesure du troisième angle du triangle. Regarde la lettre du milieu dans l\'angle demandé.' }];
}
case 'Conservation de l\'aire par translation': {
const [a, b] = N;
return [{ a: String(2 * (a + b)), m: 'C\'est ce qu\'on obtient pour le périmètre. L\'aire d\'un rectangle est le produit de sa longueur et de sa largeur.' }, { a: String(a + b), m: 'Tu as additionné les deux dimensions. Pour une aire, on les multiplie.' },
{ a: o.decimal(a * b / 2), m: 'Tu as divisé par $2$ : c\'est l\'aire d\'un triangle rectangle, pas celle d\'un rectangle.' }];
}
case 'Longueurs dans le parallélogramme d\'une translation': {
const [a, b] = N;
return [{ a: String(a === rep ? b : a), m: 'Tu as pris un côté voisin. Trace le parallélogramme : le côté demandé a la même longueur que le côté opposé.' }, { a: [String(a + b), String(2 * (a + b))], m: 'Tu as additionné des côtés. On demande un seul côté, égal au côté opposé.' }];
}
case 'Image d\'un point par translation sur un quadrillage': {
const P = lus(q.statement), k = ([x, y]) => [Math.round(x) - 6, Math.round(y) + 5], [a, b, c] = ['A', 'B', 'C'].map((n) => k(P[n]));
return [{ a: couple(2 * c[0] - (c[0] + b[0] - a[0]), c[1] - b[1] + a[1]), m: 'Tu as fait le glissement de $B$ vers $A$. On part de $A$ et on arrive en $B$ : même sens pour le point $C$.' },
{ a: couple(b[0] - a[0], b[1] - a[1]), m: 'C\'est le déplacement de $A$ à $B$. Il reste à l\'appliquer en partant de $C$.' }, { a: couple(...c), m: 'Ce sont les coordonnées de $C$ lui-même. Fais-le glisser.' },
{ a: couple(b[0] + b[0] - a[0], b[1] + b[1] - a[1]), m: 'Tu as fait glisser $B$. C\'est le point $C$ que l\'on déplace.' }];
}
case 'Image d\'un point par une translation (repère)': case 'Quatrième sommet d\'un parallélogramme': {
const [xa, ya, xb, yb, xc, yc] = points, quatre = /Quatr/.test(titre);
return [{ a: couple(xc - xb + xa, yc - yb + ya), m: quatre ? 'Avec ce point, c\'est $ABCD$ qui serait un parallélogramme. Dans $ABDC$, on va de $C$ à $D$ comme de $A$ à $B$.' : 'Tu as fait le glissement à l\'envers. Le déplacement se calcule « arrivée moins départ ».' },
{ a: couple(xb - xa, yb - ya), m: 'C\'est le déplacement du premier point au deuxième. Il reste à l\'ajouter aux coordonnées du troisième point.' },
{ a: couple(xb - xc + xa, yb - yc + ya), m: quatre ? 'Avec ce point, $[AB]$ serait une diagonale. Dans $ABDC$, $[AB]$ est un côté : suis les lettres en faisant le tour.' : 'Le point placé forme bien un parallélogramme, mais il n\'est pas l\'image demandée. Pars du troisième point et refais le premier trajet.' },
{ a: couple(xc + xb + xa, yc + yb + ya), m: 'Tu as additionné les coordonnées. Le déplacement est une différence : « arrivée moins départ ».' }];
}
case 'Pavage : image d\'un carreau': case 'Pavage : translation en diagonale': case 'Pavage : deux fois la même translation': {
const col = /<polygon/.test(q.statement) && /image d'un carreau/.test(titre) ? 4 : 5, n = [...texte.matchAll(/carreau \$(\d+)\$/g)].map((m) => +m[1]).pop(), e = rep - n, dr = va(e) < col - 1 ? 0 : e > 0 ? 1 : -1;
const l = [{ a: String(n), m: 'C\'est le carreau de départ. La translation le fait glisser ailleurs.' }];
if (/deux fois/.test(titre)) l.push({ a: String(n + e / 2), m: 'Tu as fait glisser le carreau une seule fois. L\'énoncé demande de recommencer.' });
if (/diagonale/.test(titre)) l.push({ a: [String(n + dr * col), String(n + e - dr * col)], m: 'Tu as fait une partie du trajet. En diagonale, on change de rangée et on avance aussi sur la rangée.' });
l.push({ a: String(n - e), m: 'C\'est ce qu\'on obtient en allant du second point vers le premier. Respecte l\'ordre : « qui transforme … en … ».' },
{ a: suite(3 * col, (k) => k + 1).filter((k) => k !== rep && ![n, n - e, n + e / 2, n + dr * col, n + e - dr * col].includes(k)).map(String), m: 'Suis du doigt, sur le carreau $1$, le trajet du premier point au second. Refais exactement ce trajet à partir du carreau donné.' });
return l;
}
case 'Trouver l\'erreur : translation':
return [{ a: ['1', '2', '3'].filter((k) => k !== String(q.answer)), m: 'Cette ligne est juste. Demande-toi, ligne par ligne, si l\'élève garde les mesures de départ.' }];
case 'Corriger l\'erreur : translation': {
const faux = texte.match(/\$(\d+) \+ (\d+) = (\d+)\$/), t = (texte.match(/translation de \$(\d+)\$/) || [])[1];
return (faux ? [{ a: faux[3], m: 'C\'est le résultat de l\'élève, et il est faux. En glissant, la figure change-t-elle de forme ou de taille ?' }] : []).concat(t && Number(t) !== rep ? [{ a: t, m: 'C\'est la longueur du glissement. Relis la question : que demande-t-on ?' }] : []);
}
case 'Glissement d\'une translation':
return [{ a: /tournant/, m: 'Tourner autour d\'un point, c\'est l\'effet d\'une rotation. Ici, la figure ne tourne pas.' }, { a: /autre côté/, m: 'Passer de l\'autre côté d\'une droite, c\'est l\'effet d\'une symétrie axiale.' }, { a: /éloignant/, m: 'La figure changerait de taille. Une translation garde les longueurs.' },
{ a: /dépend/, m: 'La position du point ne joue pas : tous les points glissent de la même façon.' }, { a: /^De/, m: 'Lis la consigne dans l\'ordre : « qui transforme … en … ». Le glissement va du premier point vers le second.' }, { a: /cm/, m: 'Tous les points glissent de la même longueur que le premier point de l\'énoncé, ni plus, ni moins.' }];
case 'Image d\'une droite par translation':
return [{ a: /confondues|identique/i, m: 'Ce n\'est vrai que si la droite a la même direction que le glissement. Prends un point de la droite et fais-le glisser : y reste-t-il ?' }, { a: /distinctes/, m: 'Prends un point de $(d)$ et fais-le glisser : il avance dans la direction de $(d)$. En sort-il ?' }, { a: /perpendiculaire|sécante/i, m: 'La droite glisse sans tourner : elle garde donc sa direction.' }];
case 'Longueur d\'une frise': {
const [n, l, p] = N;
return [{ a: String((n - 1) * p), m: 'Tu as compté jusqu\'au bord gauche du dernier motif. Il reste à ajouter la largeur de ce motif.' }, { a: String(n * p), m: 'Tu as compté autant de glissements que de motifs. Il y en a un de moins, puis il faut ajouter la largeur du dernier motif.' },
{ a: String(n * p + l), m: 'Tu as compté un glissement de trop : place les motifs un par un et compte les passages.' }, { a: String(n * l), m: 'Tu as collé les motifs les uns aux autres. Ici, il y a un vide entre deux motifs, car le glissement est plus long que le motif.' }, { a: String(n * (p + l)), m: 'Le glissement va d\'un bord gauche au bord gauche suivant : il contient déjà la largeur du motif.' }];
}
case 'Image d\'un sommet dans un parallélogramme':
return [{ a: /Aucun/, m: 'Cherche le côté opposé à celui qui porte le glissement. Dans quel sens le parcourt-on à partir du point donné ?' }, { a: /^[A-Z]$/, m: 'Dessine le parallélogramme et la flèche du glissement. Trace ensuite la même flèche à partir du point donné : arrive-t-elle sur ce sommet ?' }];
case 'Angle de l\'image d\'un triangle': {
const [a, b] = N;
return [{ a: [String(a), String(b)], m: 'C\'est un angle de l\'énoncé. L\'angle demandé a pour sommet $C\'$ : il correspond au troisième angle du triangle.' }, { a: String(a + b), m: 'Tu as additionné les deux angles connus. Il reste à utiliser la somme des angles d\'un triangle, $180^\\circ$.' }];
}
case 'Image d\'un cercle et parallélogramme': case 'Image d\'un cercle : raisonner sur un parallélogramme': {
const [a, d] = N;
return [{ a: String(a + d), m: 'C\'est la somme de deux côtés seulement. Un parallélogramme a quatre côtés.' }, { a: String(a * d), m: 'Tu as multiplié les deux longueurs. Un périmètre est la somme des longueurs des côtés.' }, { a: String(2 * (2 * a + d)), m: 'Tu as pris le diamètre. Le côté $[OM]$ relie le centre à un point du cercle.' }];
}
case 'Image du milieu d\'un segment': {
const [l, d] = N;
return [{ a: String(2 * (l + d)), m: 'Tu as pris toute la longueur $AB$. Le côté du quadrilatère est $[AI]$, et $I$ est le milieu de $[AB]$.' }, { a: String(l / 2 + d), m: 'C\'est la somme de deux côtés seulement. Un parallélogramme a quatre côtés.' }, { a: String(l + d), m: 'Fais la liste des quatre côtés du quadrilatère avec leur longueur, puis additionne-les.' }];
}
case 'Périmètre d\'un parallélogramme formé par une translation': {
const [a, b, c, d] = N;
return [{ a: String(rep / 2), m: 'C\'est la somme de deux côtés seulement. Un parallélogramme a quatre côtés.' }, { a: String(a + b + c), m: 'C\'est le périmètre du triangle. On demande celui du quadrilatère formé par deux sommets et leurs images.' }, { a: [a, b, c].map((x) => 2 * (x + d)).filter((x) => x !== rep).map(String), m: 'Le glissement est bien compté, mais tu as pris un autre côté du triangle. Relis le nom du quadrilatère.' }];
}
case 'Défi : carreler un mur': {
const [L0, H0, a, b] = N, m = Math.round(100 * L0 / a), k = Math.round(100 * H0 / b);
return [{ a: String(m + k), m: 'Tu as additionné. Chaque rangée contient le même nombre de carreaux : on multiplie par le nombre de rangées.' }, { a: String(m), m: 'C\'est le nombre de carreaux d\'une seule rangée. Combien y a-t-il de rangées ?' }, { a: String(k), m: 'C\'est le nombre de rangées. Combien de carreaux contient chacune ?' }, { a: o.decimal(m * k / 10000), m: 'Les dimensions du mur sont en mètres et celles des carreaux en centimètres : choisis une seule unité.' }, { a: [o.decimal(m * k / 100), o.decimal(m * k / 10)], m: 'Vérifie la conversion : $1$ m vaut $100$ cm, dans les deux dimensions.' }];
}
case 'Défi : aire de l\'image d\'un triangle':
return [{ a: o.decimal(2 * rep), m: 'C\'est l\'aire du rectangle qui a les mêmes côtés. Le triangle rectangle en occupe la moitié.' }, { a: N.map((n) => o.decimal(rep + n)), m: 'As-tu ajouté le glissement à l\'aire ? La figure se déplace sans changer de taille.' }];
case 'Défi : frise sur un bandeau': {
const [B, l, p] = N;
return [{ a: String(rep - 1), m: 'C\'est le nombre de glissements possibles. N\'oublie pas le premier motif, posé avant tout glissement.' }, { a: [String(rep + 1), String(Math.floor(B / p) + 1)], m: 'Avec ce nombre de motifs, le dernier dépasse du bandeau. Calcule où se trouve son bord droit.' }, { a: String(Math.floor(B / l)), m: 'Tu as collé les motifs les uns aux autres. Le glissement est plus long que le motif : il laisse un vide.' }];
}
case 'Défi : deux translations dans un parallélogramme':
if (q.options) return [{ a: /milieu/, m: 'Fais la figure. Le point ajouté prolonge un côté du parallélogramme : place-le, puis regarde quel point est entre les deux autres.' }];
return [{ a: String(rep / 2), m: 'C\'est la longueur d\'un seul glissement. Fais la figure : combien de glissements séparent les deux points ?' }, { a: String(2 * N.slice(0, 2).find((x) => 2 * x !== rep)), m: 'Tu as pris l\'autre côté du parallélogramme. Repère d\'abord le côté qui porte la translation.' }, { a: String(N[0] + N[1]), m: 'Tu as additionné deux côtés voisins. Les trois points sont alignés : suis deux fois le même glissement.' }];
case 'Défi : enchaîner deux translations': {
const [x, y] = points, D = [...texte.matchAll(/(\d+) unités? vers (la droite|la gauche|le haut|le bas)/g)].map((m) => [m.index, /droite|gauche/.test(m[2]) ? 0 : 1, /droite|haut/.test(m[2]) ? +m[1] : -m[1]]), s = texte.indexOf('$t_2$'), a = [0, 0], b = [0, 0];
D.forEach(([i, k, v]) => { (i < s ? a : b)[k] += v; });
return [{ a: couple(x + a[0], y + a[1]), m: 'C\'est le point obtenu après la première translation. Applique-lui la seconde.' }, { a: couple(x + b[0], y + b[1]), m: 'Tu as appliqué seulement la seconde translation. Elle part du point obtenu avec la première.' }, { a: couple(a[0] + b[0], a[1] + b[1]), m: 'C\'est le déplacement total. Il reste à l\'appliquer en partant de $M$.' }];
}
case 'Défi : Coordonnées et translation': case 'Défi : Translation avec coordonnées négatives': case 'Défi : Translation de points relatifs': {
const [a, b, x, y] = points;
return [{ a: couple(x - a, y - b), m: 'Tu as soustrait les décalages : c\'est le glissement inverse. Pour trouver l\'image, on les ajoute.' }, { a: couple(b + x, a + y), m: 'Tu as échangé les deux décalages. Le premier s\'ajoute à l\'abscisse, le second à l\'ordonnée.' }];
}
case 'Défi : Retrouver les coordonnées de départ': {
const [a, b, x, y] = points;
return [{ a: couple(x + a, y + b), m: 'Tu as ajouté les décalages : tu as fait glisser l\'image une fois de plus. Ici, on revient en arrière.' }, { a: couple(x - b, y - a), m: 'Tu as échangé les deux décalages. Le premier concerne l\'abscisse, le second l\'ordonnée.' }];
}
case 'Défi : Translation et repère':
return [{ a: /1 ; 3/, m: 'Tu as calculé l\'écart entre $M$ et $T$. Il faut faire glisser $M$ comme $O$ a glissé jusqu\'à $T$.' }, { a: /6 ; 4/, m: 'Tu as multiplié les coordonnées. Un glissement s\'ajoute.' }, { a: /-1 ; -3/, m: 'Tu as soustrait le déplacement : c\'est le glissement inverse.' }];
case 'Pavage d\'un rectangle par translation':
return [{ a: '9', m: 'C\'est le nombre de rectangles d\'une seule rangée. Combien y a-t-il de rangées ?' }, { a: '6', m: 'C\'est le nombre de rangées. Combien de rectangles contient chacune ?' }, { a: '15', m: 'Tu as additionné. Chaque rangée contient le même nombre de rectangles : on multiplie.' }];
default: return [];
}
}
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4G3(q, o) { return net(q, connues(q, o)); },
familles_4G3() {
return {
1: [
() => {
const M = motif(GRANDS), [w, h] = taille(M), u = 27, sx = pick([1, -1]);
const [d, dy, x, y] = cherche(() => [rnd(w + 1, 11 - w), rnd(-3, 3), rnd(0, 11), rnd(0, 6)], ([a, b, c, e]) => a <= 8 && a !== va(b) && a !== 2 * w && a - w !== va(b) && c + a + w <= 12 && e + h <= 7 && e + b >= 0 && e + b + h <= 7);
const x0 = sx > 0 ? x : x + d, dx = sx * d, P = place(M, x0, y), Q = place(M, x0 + dx, y + dy), [px, py] = M[0], sens = horiz(dx);
const dessin = (plus) => cadrille(12, 7, u) + cases(P, 7, u, C.bleu) + cases(Q, 7, u, C.rouge) + plus, coin = (X, Y) => [X * u, (7 - Y) * u];
const dit = `Quadrillage de 12 colonnes et 7 lignes. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Motif bleu : ${zone(P)}. Motif rouge : ${zone(Q)}.`, A = coin(x0 + px, y + py), B = coin(x0 + dx + px, y + py), D = coin(x0 + dx + px, y + dy + py);
return exo({
title: 'De combien la figure a-t-elle glissé ?', skill: 'Lire un glissement sur un quadrillage',
statement: `Le motif rouge est l'image du motif bleu par une translation.${fig(dit, dessin(''))}De combien de carreaux le motif a-t-il glissé **${sens}** ?`, answer: String(d),
hint1: 'Choisis un coin du motif bleu. Où se trouve le même coin sur le motif rouge ?', hint2: 'Compte les carreaux de ce coin jusqu\'à son image, et non les carreaux vides entre les deux motifs.',
solution: `On choisit un coin du motif bleu, puis on compte jusqu'au même coin du motif rouge.${fig(`Les mêmes motifs. Une flèche horizontale de ${d} carreaux part d'un coin du motif bleu${dy ? `, puis une flèche verticale de ${va(dy)} ${pl(dy, 'carreau', 'carreaux')} mène` : ' et mène'} au même coin du motif rouge.`, dessin(fleche(A, B, V) + (dy ? fleche(B, D, V) : '') + point(A, C.vert) + point(dy ? D : B, C.vert)))}On compte $${d}$ carreaux ${sens}${dy ? ` (et ${carr(dy)} ${vert(dy)})` : ''} : le motif a glissé de $${d}$ carreaux ${sens}.`,
fautes: [{ a: String(d - w), m: 'Tu as compté les carreaux vides entre les deux motifs. Un glissement se mesure d\'un coin du motif au même coin de son image.' }, { a: String(d + w), m: 'As-tu compté d\'un bord du premier motif au bord opposé du second ? Choisis le même coin sur les deux motifs.' }]
.concat(dy ? [{ a: String(va(dy)), m: `C'est le déplacement ${vert(dy)}. On demande celui ${sens}.` }] : []).concat([{ a: [d - 1, d + 1].filter((n) => n !== va(dy)).map(String), m: 'Tu y es presque. Compte les carreaux traversés, sans compter le trait de départ.' }])
});
},
() => {
const M = motif(GRANDS), k = rnd(0, 3), I = [M, miroir(M), demi(M), rnd(0, 1) ? quart(M) : quart(demi(M))][k], [w, h] = taille(M), [a, b] = taille(I), u = 27;
const [x, y, z, t] = cherche(() => [rnd(0, 4), rnd(0, 4), rnd(5, 11), rnd(0, 4)], ([e, f, g, i]) => g >= e + w + 1 && g + a <= 11 && f + h <= 5 && i + b <= 5 && (k !== 1 || f === i) && (k !== 0 || f !== i));
const P = place(M, x, y), Q = place(I, z, t), X = ['Une translation', 'Une symétrie axiale', 'Une symétrie centrale', 'Aucune de ces trois transformations'];
const E = ['Par une translation, le motif garderait la même orientation. Choisis un détail du motif bleu et cherche-le sur le motif rouge.', 'Par une symétrie axiale, l\'image est retournée, comme dans un miroir. En pliant la feuille, les deux motifs se superposeraient-ils ?', 'Par une symétrie centrale, le motif fait un demi-tour : il a la tête en bas. Tourne ton écran ou ta feuille pour vérifier.', 'Essaie le glissement, puis le pliage, puis le demi-tour : l\'un des trois fonctionne.'];
return qcm({
title: 'Translation ou symétrie ?', skill: 'Reconnaître une transformation',
statement: `Quelle transformation fait passer du motif bleu au motif rouge ?${fig(`Quadrillage. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Cases du motif bleu, colonne puis ligne : ${dites(P)}. Cases du motif rouge : ${dites(Q)}.`, cadrille(11, 5, u) + cases(P, 5, u, C.bleu) + cases(Q, 5, u, C.rouge))}`,
bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], E[i]]),
hint1: 'Imagine le motif bleu découpé dans du papier. Faut-il le glisser, le retourner ou le tourner ?', hint2: 'Une translation ne change pas l\'orientation. Une symétrie axiale retourne la figure. Une symétrie centrale lui fait faire un demi-tour.',
solution: ['Le motif rouge a la même forme et la même orientation que le motif bleu : le motif a seulement glissé.\n\nC\'est **une translation**.', 'Le motif rouge est retourné, comme dans un miroir, à la même hauteur que le motif bleu. En pliant la feuille le long d\'un axe vertical, placé à mi-chemin, les deux motifs se superposent.\n\nC\'est **une symétrie axiale**.', 'Le motif rouge a la tête en bas : le motif bleu a fait un demi-tour.\n\nC\'est **une symétrie centrale**.', 'Le motif rouge a fait un quart de tour : il est « couché » par rapport au motif bleu. Une translation garde l\'orientation, une symétrie centrale fait un demi-tour, et un pliage retourne la figure.\n\n**Aucune de ces trois transformations** ne convient.'][k]
});
},
() => {
const M = motif(PETITS), [w, h] = taille(M), u = 26, s = pick([1, -1]);
const [d, dy, x, y] = cherche(() => [rnd(3, 5), pick([-2, -1, 1, 2]), rnd(0, 8), rnd(6, 9)], ([a, b, c, e]) => a > w && c + a + w <= 11 && e + h <= 10 && e + b >= 6 && e + b + h <= 10);
const x0 = s > 0 ? x : x + d, dx = s * d, P = place(M, x0, y), Q = place(M, x0 + dx, y + dy);
const F = melange([{ v: [dx, dy] }, { v: [-dx, -dy], m: 'Cette flèche va dans le mauvais sens : elle mène du motif rouge au motif bleu.' }, { v: [dx, -dy], m: 'Le déplacement horizontal est bon. Regarde si le motif monte ou descend.' }, { v: [s * (d - w), dy], m: 'Cette flèche mesure le vide entre les deux motifs. Compte d\'un coin du motif bleu au même coin du motif rouge.' }]);
const r = F.findIndex((f) => !f.m), fl = F.map(({ v: [a, b] }, i) => { const X = (i % 2) * 6 + (a > 0 ? 0 : -a), Y = (i < 2 ? 3 : 0) + (b > 0 ? 0 : -b); return { p: [X * u, (10 - Y) * u], q: [(X + a) * u, (10 - Y - b) * u], a, b }; });
const mots = ({ a, b }) => `${va(a)} vers la ${a > 0 ? 'droite' : 'gauche'}, ${va(b)} vers le ${b > 0 ? 'haut' : 'bas'}`;
const dessin = cadrille(11, 10, u) + cases(P, 10, u, C.bleu) + cases(Q, 10, u, C.rouge) + fl.map((f) => fleche(f.p, f.q, V)).join('')
+ fl.map((f, i) => { const [X, Y] = f.p; return `<circle cx="${X}" cy="${Y}" r="9" fill="${C.fond}" fill-opacity="1" stroke="${C.vert}" stroke-width="1.8"/>` + T(X, Y + 5, i + 1, { t: 13, g: 700 }); }).join('');
return qcm({
title: 'Quelle flèche décrit le glissement ?', skill: 'Représenter une translation par une flèche',
statement: `Le motif rouge est l'image du motif bleu par une translation. Chaque flèche part de son numéro.${fig(`Quadrillage. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Motif bleu : ${zone(P)}. Motif rouge : ${zone(Q)}. ${fl.map((f, i) => `Flèche ${i + 1} : ${mots(f)}`).join('. ')}.`, dessin)}Quelle flèche décrit ce glissement ?`,
bon: `La flèche ${r + 1}`, faux: F.map((f, i) => [`La flèche ${i + 1}`, f.m]).filter((f) => f[1]),
hint1: 'La flèche n\'est pas dessinée sur le motif : seuls comptent sa direction, son sens et sa longueur.', hint2: 'Choisis un coin du motif bleu, et compte les carreaux jusqu\'au même coin du motif rouge : horizontalement, puis verticalement.',
solution: `D'un coin du motif bleu au même coin du motif rouge, on compte ${trajet(dx, dy)}.\n\nLa flèche $${r + 1}$ avance exactement de la même façon.`
});
}
],
2: [
() => {
const M = motif(PETITS), [w, h] = taille(M), u = 26, c = 12, l = 10, boite = ([x, y]) => [x, y, x + w, y + h], dedans = ([a, b, e, f]) => a >= 0 && b >= 0 && e <= c && f <= l;
const libre = (A, B) => A[2] <= B[0] || B[2] <= A[0] || A[3] <= B[1] || B[3] <= A[1];
const t = cherche(() => {
const dx = rnd(2, 5) * pick([1, -1]), dy = rnd(1, 4) * pick([1, -1]), s = Math.sign(dx), v = Math.sign(dy), x = rnd(0, c - w), y = rnd(0, l - h);
const E = [[-dx, -dy, 'Le sens est inversé : ici, le motif a glissé de l\'autre côté, horizontalement et verticalement.'], [dx, -dy, 'Le déplacement horizontal est bon, mais pas le déplacement vertical : faut-il monter ou descendre ?'], [-dx, dy, 'Le déplacement vertical est bon, mais pas le déplacement horizontal : faut-il aller vers la droite ou vers la gauche ?'], [s * va(dy), v * va(dx), 'Tu as échangé les deux nombres de carreaux : relis lequel est horizontal et lequel est vertical.']];
return { dx, dy, x, y, R: [[dx, dy, ''], [dx + s * w, dy, 'Tu as laissé tout le glissement en carreaux vides : l\'image est trop loin. On compte d\'un coin du motif au même coin de l\'image.'], ...tire(E, 2)] };
}, ({ dx, dy, x, y, R }) => va(dx) !== va(dy) && [[0, 0], ...R].every(([a, b]) => dedans(boite([x + a, y + b]))) && [[0, 0], ...R].every((A, i, K) => K.slice(i + 1).every((B) => libre(boite(A), boite(B)))));
const { dx, dy, x, y } = t, R = melange(t.R), r = R.findIndex((p) => !p[2]);
const cent = (Q) => { const [X, Y] = Q.find(([a, b]) => Q.filter(([e, f]) => va(a - e) + va(b - f) === 1).length > 1) || Q[0]; return [(X + 0.5) * u, (l - Y - 0.5) * u + 5]; };
const dessin = cadrille(c, l, u) + cases(place(M, x, y), l, u, C.bleu) + R.map(([a, b], i) => { const Q = place(M, x + a, y + b); return cases(Q, l, u, [C.rouge, C.orange, C.vert, C.violet][i], 0.25) + T(...cent(Q), i + 1, { g: 700, t: 15 }); }).join('');
return qcm({
title: 'Poser l\'image au bon endroit', skill: 'Construire l\'image d\'une figure par translation',
statement: `On fait glisser le motif bleu de ${trajet(dx, dy)}.${fig(`Quadrillage de 12 colonnes et 10 lignes. Colonnes comptées de gauche à droite, lignes comptées de bas en haut. Motif bleu : ${zone(place(M, x, y))}. ${R.map(([a, b], i) => `Position ${i + 1} : ${zone(place(M, x + a, y + b))}`).join('. ')}.`, dessin)}Quelle position numérotée est la bonne ?`,
bon: `La position ${r + 1}`, faux: R.map((p, i) => [`La position ${i + 1}`, p[2]]).filter((p) => p[1]),
hint1: 'Choisis un seul coin du motif bleu et déplace-le.', hint2: `À partir de ce coin, compte ${carr(dx)} ${horiz(dx)}. Tu dois arriver sur le même coin de l'image.`,
solution: `On suit un coin du motif bleu : ${trajet(dx, dy)}. On arrive sur le même coin de la position $${r + 1}$.\n\nTout le motif glisse comme ce coin : son image est la position $${r + 1}$.`
});
},
() => {
const [X, Y, Z] = tire(LET, 3), k = rnd(3, 12), a = rnd(25, 120), s = rnd(8, 40), n = (t) => t.split('').map((c) => `${c}'`).join('');
const PR = {
L: ['Une translation conserve les longueurs.', 'Cette propriété sert à comparer des longueurs. Est-ce bien d\'une longueur que parle l\'affirmation ?'],
A: ['Une translation conserve les angles.', 'Cette propriété sert à comparer des angles. L\'affirmation parle-t-elle d\'un angle ?'],
S: ['Une translation conserve les aires.', 'Cette propriété sert à comparer des aires. L\'affirmation parle-t-elle d\'une aire ?'],
D: ['L\'image d\'une droite par une translation est une droite parallèle.', 'Cette propriété compare la direction d\'une droite et celle de son image. Est-ce le sujet ici ?'],
P: ['Deux points et leurs images forment un parallélogramme.', 'Cette propriété porte sur un quadrilatère formé par deux points et leurs images. En vois-tu un dans l\'affirmation ?'],
M: ['Une translation conserve les milieux.', 'Cette propriété parle du milieu d\'un segment et de son image. L\'énoncé cite-t-il un milieu ?']
};
const [cle, donnee, conclusion, faux] = pick([
['L', `On sait que $${X}${Y} = ${k}$ cm.`, `$${n(X + Y)} = ${k}$ cm`, 'ASDM'], ['A', `On sait que $\\widehat{${X}${Y}${Z}} = ${a}^\\circ$.`, `$\\widehat{${n(X + Y + Z)}} = ${a}^\\circ$`, 'SDMP'],
['S', `L'aire du triangle $${X}${Y}${Z}$ est $${s}$ cm².`, `l'aire de $${n(X + Y + Z)}$ est $${s}$ cm²`, 'ADMP'], ['D', `La droite $(${X}${Y})$ a pour image la droite $(${n(X + Y)})$.`, `$(${n(X + Y)})$ est parallèle à $(${X}${Y})$`, 'LASM'],
['P', `Le point $${X}'$ n'est pas sur la droite $(${X}${Y})$.`, `$${X}${X}'${Y}'${Y}$ est un parallélogramme`, 'ASM'], ['M', `Le point $I$ est le milieu de $[${X}${Y}]$, et $I'$ est son image.`, `$I'$ est le milieu de $[${n(X + Y)}]$`, 'ASDP']
]);
return qcm({
title: 'Choisir la bonne justification', skill: 'Justifier avec une propriété de la translation',
statement: `Par une translation, le triangle $${X}${Y}${Z}$ a pour image le triangle $${n(X + Y + Z)}$. ${donnee}\n\nOn en déduit : ${conclusion}.\n\nQuelle propriété permet de l'affirmer ?`,
bon: PR[cle][0], faux: melange(faux.split('')).map((c) => PR[c]),
hint1: 'De quoi parle la conclusion : d\'une longueur, d\'un angle, d\'une aire, d\'une droite, d\'un milieu ou d\'un quadrilatère ?', hint2: 'La bonne propriété part de ce que dit l\'énoncé et mène directement à la conclusion.',
solution: `La conclusion est : ${conclusion}. Elle compare ${{ L: 'une longueur et son image', A: 'un angle et son image', S: 'une aire et celle de l\'image', D: 'la direction d\'une droite et celle de son image', P: 'deux points et leurs images, qui forment un quadrilatère', M: 'le milieu d\'un segment et son image' }[cle]}.\n\nOn utilise la propriété : « ${PR[cle][0].slice(0, -1)} ».`
});
},
() => {
const [a, d, g, b] = cherche(() => [rnd(4, 12), rnd(3, 15), rnd(35, 75), rnd(5, 13)], ([x, y, , z]) => new Set([x, y, z]).size === 3 && va(x - z) > 1), f = () => rnd(0, 1) === 1;
const B = [
(v) => [`$A'B' = ${v ? a : a + d}$ cm`, `Une translation conserve les longueurs : $A'B' = AB = ${a}$ cm.`],
(v) => [`$BB' = ${v ? d : a}$ cm`, `Tous les points glissent de la même longueur : $BB' = AA' = ${d}$ cm.`],
(v) => [`$\\widehat{A'B'C'} = ${v ? g : 180 - g}^\\circ$`, `Une translation conserve les angles : $\\widehat{A'B'C'} = \\widehat{ABC} = ${g}^\\circ$.`],
(v) => [`Les droites $(BC)$ et $(B'C')$ sont ${v ? 'parallèles' : 'sécantes'}.`, 'L\'image d\'une droite par une translation est une droite parallèle.'],
(v) => [`Le quadrilatère $AA'B'B$ a pour périmètre $${v ? 2 * (a + d) : a + d}$ cm.`, `$AA'B'B$ est un parallélogramme : son périmètre est $2 \\times (${d} + ${a}) = ${2 * (a + d)}$ cm.`]
];
const choix = cherche(() => tire(B, 4).map((h) => { const v = f(), [t, p] = h(v); return { t, v, p }; }), (l) => l.some((x) => x.v) && l.some((x) => !x.v));
return multi({
titre: 'Ce que l\'on sait après un glissement', competence: 'Utiliser les propriétés de la translation',
sujet: `Un triangle $ABC$ vérifie $AB = ${a}$ cm, $BC = ${b}$ cm et $\\widehat{ABC} = ${g}^\\circ$. Une translation le transforme en $A'B'C'$, avec $AA' = ${d}$ cm. La droite $(AA')$ n'est parallèle à aucun côté du triangle.`, propositions: choix,
indice: 'Fais un schéma. Quelles mesures le triangle garde-t-il en glissant ?', indice2: `Chaque sommet avance de $${d}$ cm, comme $A$. Deux sommets et leurs images forment un parallélogramme.`
});
}
],
3: [
() => {
const n = rnd(4, 7), dx = pick([30, 40, 50, 60]), seuls = (z, d) => new Set([z + n * d, z + (n - 1) * d, z, z + d, n * d, (n - 1) * d, 0]).size === 7, x0 = cherche(() => 10 * rnd(-23, -3), (x) => x + n * dx <= 230 && seuls(x, dx)), [dy, y0] = cherche(() => [pick([-15, -10, 10, 15, 20]), 10 * rnd(-7, 7, [0])], ([d, y]) => seuls(y, d) && va(y + n * d) <= 150), fin = rnd(0, 1), sx = rnd(0, 2) > 0;
const [p0, d, mot] = sx ? [x0, dx, 'abscisse'] : [y0, dy, 'ordonnée'], k = fin ? n : n - 1, res = p0 + k * d, p = prenom();
return exo({
title: 'Un lutin qui dessine une frise', skill: 'Lire un programme qui répète une translation',
statement: `${p.nom} programme un lutin avec Scratch. Le bloc « estampiller » dessine une copie du lutin là où il se trouve.${programme(['quand le drapeau est cliqué', `aller à x: ${x0} y: ${y0}`, `répéter ${n} fois`, '    estampiller', `    ajouter ${dx} à x`, `    ajouter ${dy} à y`])}${fin ? `Quelle est l'${mot} **du lutin** quand le programme s'arrête ?` : `Quelle est l'${mot} de la **dernière copie** dessinée ?`}`, answer: String(res),
hint1: 'Fais un tableau : note la position du lutin à chaque « estampiller ».', hint2: fin ? 'Après la dernière copie, le lutin avance encore une fois.' : 'La première copie est dessinée avant le premier glissement.',
solution: `La première copie est dessinée au point de départ, puis le lutin glisse après chaque copie.\n\n${fin ? `Le lutin fait $${n}$ glissements en tout, dont un après la dernière copie.` : `Il y a $${n}$ copies, donc $${n} - 1 = ${n - 1}$ glissements entre la première et la dernière.`}\n\n$$${p0} + ${k} \\times ${d < 0 ? `(${d})` : d} = ${res}$$\n\nL'${mot} cherchée est $${res}$.`,
fautes: [{ a: String(p0 + (fin ? n - 1 : n) * d), m: fin ? 'C\'est la position de la dernière copie. Regarde ce que fait encore le lutin après l\'avoir dessinée.' : 'C\'est la position du lutin à la fin. Il a encore avancé après avoir dessiné la dernière copie.' },
{ a: String(p0), m: 'C\'est la position de départ. Suis le lutin à chaque répétition.' }, { a: String(p0 + d), m: 'Tu as fait un seul glissement. Regarde combien de fois la boucle se répète.' },
{ a: [String(n * d), String((n - 1) * d)], m: 'Tu as calculé un déplacement. Le lutin ne part pas de $0$ : ajoute-le à la position de départ.' }]
});
},
() => {
const [A, B, D, E, F, H] = tire(LET, 6);
if (rnd(0, 1)) {
const P = { A: [0, 60], B: [118, 60], C: [148, 0], D: [30, 0], E: [96, 118], F: [-22, 118] }, S = (l) => l.split('').map((c) => P[c]), nm = (c, t, x, y) => T(P[c][0] + x, P[c][1] + y, t, { g: 700, h: 1 });
return ordre({
titre: 'Démontrer avec une même translation', competence: 'Démontrer à l\'aide d\'une translation',
sujet: `$${D}${E}${B}${A}$ et $${A}${B}${H}${F}$ sont deux parallélogrammes qui ont le côté $[${A}${B}]$ en commun.${fig(`Deux parallélogrammes ${D}${E}${B}${A} et ${A}${B}${H}${F}, l'un au-dessus de l'autre, avec le côté ${A}${B} en commun.`, polygone(S('ABCD'), { fond: C.bleu }) + polygone(S('ABEF'), { fond: C.orange }) + nm('A', A, -14, 2) + nm('B', B, 16, 6) + nm('C', E, 12, 0) + nm('D', D, -12, 0) + nm('E', H, 14, 8) + nm('F', F, -13, 8))}On veut démontrer que $${D}${E}${H}${F}$ est un parallélogramme (on admet qu'il n'est pas aplati).`,
etapes: [`On considère la translation qui transforme $${D}$ en $${E}$.`, `Comme $${D}${E}${B}${A}$ est un parallélogramme, elle transforme aussi $${A}$ en $${B}$.`, `C'est donc aussi la translation qui transforme $${A}$ en $${B}$. Comme $${A}${B}${H}${F}$ est un parallélogramme, elle transforme $${F}$ en $${H}$.`, `Finalement, la translation de départ transforme $${D}$ en $${E}$ et $${F}$ en $${H}$.`, `Donc $${D}${E}${H}${F}$ est un parallélogramme.`],
retenir: 'Une même translation passe d\'un parallélogramme à l\'autre grâce au côté commun.', indice: 'On commence par choisir une translation. On finit par ce que l\'on veut démontrer.', redaction: true
});
}
return ordre({
titre: 'Démontrer avec une même translation', competence: 'Démontrer à l\'aide d\'une translation',
sujet: `$${A}${B}${D}${E}$ est un parallélogramme (sommets cités en faisant le tour). Le point $${F}$ est l'image de $${D}$ par la translation qui transforme $${A}$ en $${B}$.\n\nOn veut démontrer que $${D}$ est le milieu de $[${E}${F}]$.`,
etapes: [`On considère la translation qui transforme $${A}$ en $${B}$.`, `Comme $${A}${B}${D}${E}$ est un parallélogramme, elle transforme aussi $${E}$ en $${D}$.`, `D'après l'énoncé, elle transforme ensuite ce point $${D}$ en $${F}$.`, `De $${E}$ à $${D}$, puis de $${D}$ à $${F}$, on avance donc dans la même direction, dans le même sens et de la même longueur.`, `Donc $${D}$ est le milieu de $[${E}${F}]$.`],
retenir: 'Deux glissements identiques à la suite donnent un milieu.', indice: 'On commence par choisir une translation. On finit par ce que l\'on veut démontrer.', redaction: true
});
},
() => {
const b = 62, h = 40, i = 18, S = (x, y) => [x * b + y * i, 3 * h - y * h], N = (x, y) => y * 4 + x + 1, dans = ([x, y]) => x >= 0 && x <= 4 && y >= 0 && y <= 3;
const t = cherche(() => ({ m: [rnd(0, 3), rnd(0, 2)], n: [rnd(0, 3), rnd(0, 2)], p: [rnd(0, 4), rnd(0, 3)] }), ({ m, n, p }) => {
const dx = n[0] - m[0], dy = n[1] - m[1]; return dx && dy && [[dx, dy], [-dx, -dy], [dx, -dy], [dx, 0], [0, dy], [-dx, dy]].filter(([x, y]) => dans([p[0] + x, p[1] + y])).length >= 4 && dans([p[0] + dx, p[1] + dy]);
});
const { m, n, p } = t, dx = n[0] - m[0], dy = n[1] - m[1], [O, ...K] = tire(LET, 7), pas = 'Compte de nouveau : de combien de carreaux avance-t-on sur la rangée, et de combien de rangées change-t-on ?';
const Z = melange([[-dx, -dy, 'Ce glissement est l\'inverse : il va du carreau image vers le carreau de départ.'], [dx, -dy, 'On avance bien sur la rangée, mais on change de rangée dans le mauvais sens.'], [-dx, dy, 'On change bien de rangée, mais on avance dans le mauvais sens.'], [dx, 0, 'Tu as avancé sur la rangée. Il faut aussi changer de rangée.'], [0, dy, 'Tu as changé de rangée. Il faut aussi avancer sur la rangée.'], [dx + Math.sign(dx), dy, pas]].filter(([x, y]) => dans([p[0] + x, p[1] + y]))).slice(0, 3);
const pts = [[dx, dy], ...Z].map(([x, y, z], k) => ({ l: K[k], q: [p[0] + x, p[1] + y], z })); let s = '';
for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { const c = N(x, y) === N(...m) ? C.bleu : N(x, y) === N(...n) ? C.rouge : null; s += polygone([S(x, y), S(x + 1, y), S(x + 1, y + 1), S(x, y + 1)], { fond: c || undefined, f: 0.28, w: 1.3 }) + T((S(x, y)[0] + S(x + 1, y + 1)[0]) / 2, 3 * h - y * h - h / 2 + 5, N(x, y), { t: 13 }); }
s += [{ l: O, q: p, o: 1 }, ...pts].map(({ l, q, o }) => { const [X, Y] = S(...q); return point([X, Y], o ? C.vert : C.encre) + T(X - 9, Y - 6, l, { g: 700, h: 1, c: o ? C.vert : C.encre }); }).join('');
const v = { l: `${va(dx)} ${pl(dx, 'carreau', 'carreaux')} ${horiz(dx)}`, r: `${va(dy)} ${pl(dy, 'rangée')} ${vert(dy)}` };
return qcm({
title: 'Quelle translation pour ce carreau ?', skill: 'Trouver une translation qui convient dans un pavage',
statement: `Ce pavage est formé de parallélogrammes identiques.${fig(`Pavage de parallélogrammes : 3 rangées de 4, numérotées de 1 à 12, de gauche à droite puis de bas en haut. Points placés sur les sommets, repérés par leur position, de gauche à droite puis de bas en haut à partir de 0 : ${[{ l: O, q: p }, ...pts].sort((x, y) => x.l.localeCompare(y.l)).map(({ l, q }) => `${l} (${q[0]} ; ${q[1]})`).join(', ')}.`, s)}Le carreau $${N(...n)}$ est l'image du carreau $${N(...m)}$ par la translation qui transforme $${O}$ en un autre point. Lequel ?`,
bon: `$${pts[0].l}$`, faux: pts.slice(1).map((e) => [`$${e.l}$`, e.z]),
hint1: `Comment passe-t-on du carreau $${N(...m)}$ au carreau $${N(...n)}$ ? Compte les carreaux et les rangées.`, hint2: `On avance de ${v.l}, puis on change de rangée : ${v.r}. Fais le même trajet en partant de $${O}$, le long des côtés des carreaux.`,
solution: `Du carreau $${N(...m)}$ au carreau $${N(...n)}$, le glissement est de ${v.l} et ${v.r}.\n\nTous les points glissent de la même façon. En partant de $${O}$, ce trajet mène au point $${pts[0].l}$.`
});
}
],
4: [
() => {
const [l, h, w] = cherche(() => [rnd(14, 32), rnd(8, 20), rnd(2, 4)], ([a, b, c]) => a > b + 3 && b !== 2 * c && 280 * c >= 34 * a && (a - c) * (b - c) !== (a - 2 * c) * b), pel = rnd(0, 2) > 0, u = 280 / l, H = h * u, W = w * u;
const onde = (x0) => suite(25, (k) => [x0 + 20 * Math.sin(k / 24 * 2 * Math.PI) + k * 1.2, k / 24 * H]), g = 105, A = onde(g), B = onde(g + W), R = pel ? (l - w) * h : w * h, O = { fond: C.vert, f: 0.2, w: 1.8 };
const s = polygone([[0, 0], ...A, [0, H]], O) + polygone([...B, [280, H], [280, 0]], O) + ligne(A, { w: 1.8 }) + ligne(B, { w: 1.8 }) + rect(0, 0, 280, H, { w: 2 }) + fleche(A[12], B[12], { c: C.rouge, w: 2 }) + T((A[12][0] + B[12][0]) / 2, A[12][1] - 9, `${w} m`, { c: C.rouge, t: 13, h: 1 }) + cote([0, H], [280, H], `${l} m`, [140, 0]) + cote([280, 0], [280, H], `${h} m`, [0, H / 2]);
const colle = polygone([[0, 0], ...A, [0, H]], O) + polygone([...B.map(([x, y]) => [x - W, y]), [280 - W, H], [280 - W, 0]], O) + cote([0, H], [280 - W, H], `${l - w} m`, [140, 0]) + cote([280 - W, 0], [280 - W, H], `${h} m`, [0, H / 2]);
return exo({
title: 'Une allée qui serpente', skill: 'Utiliser une translation pour calculer une aire',
statement: `Une pelouse rectangulaire est traversée par une allée. Le bord droit de l'allée est l'image de son bord gauche par une translation de $${w}$ m vers la droite.${fig(`Rectangle de ${l} m sur ${h} m traversé de haut en bas par une allée courbe. Une flèche horizontale de ${w} m va du bord gauche au bord droit de l'allée.`, s)}Quelle est l'aire, en m², **${pel ? 'de la pelouse qui reste' : 'de l\'allée'}** ?`, answer: String(R),
hint1: 'Imagine que tu enlèves l\'allée. Peux-tu faire glisser la partie droite de la pelouse ?', hint2: `En glissant de $${w}$ m vers la gauche, la partie droite vient se coller à la partie gauche. Quelle figure obtient-on ?`,
solution: `On enlève l'allée, puis on fait glisser la partie droite de $${w}$ m vers la gauche. Les deux bords courbes se superposent.${fig(`Les deux parties de la pelouse collées : un rectangle de ${l - w} m sur ${h} m.`, colle)}On obtient un rectangle de $${l} - ${w} = ${l - w}$ m sur $${h}$ m. Une translation conserve les aires : la pelouse mesure $${l - w} \\times ${h} = ${(l - w) * h}$ m².${pel ? '' : `\n\nLe terrain entier mesure $${l} \\times ${h} = ${l * h}$ m². L'allée occupe $${l * h} - ${(l - w) * h} = ${w * h}$ m².`}`,
fautes: [{ a: String(l * h), m: 'C\'est l\'aire du terrain entier, pelouse et allée ensemble.' }, { a: String(pel ? w * h : (l - w) * h), m: pel ? 'C\'est l\'aire de l\'allée. On demande celle de la pelouse.' : 'C\'est l\'aire de la pelouse. On demande celle de l\'allée.' }, { a: String(pel ? (l - w) * (h - w) : l * w), m: pel ? 'As-tu raccourci les deux dimensions ? La partie droite glisse seulement vers la gauche.' : 'As-tu multiplié la largeur de l\'allée par la longueur du terrain ? L\'allée va d\'un grand côté à l\'autre.' }]
.concat(pel ? [{ a: String((l - 2 * w) * h), m: 'Tu as enlevé la largeur de l\'allée deux fois. Une seule partie glisse, une seule fois.' }] : [])
});
},
() => {
const total = rnd(4, 8), t = cherche(() => { const n = rnd(1, total - 1); return { a: [rnd(1, 3), rnd(1, 3)], b: [rnd(1, 3), -rnd(1, 3)], p: n, q: total - n }; }, ({ a, b, p, q }) => { const X = p * a[0] + q * b[0], Y = p * a[1] + q * b[1]; return p !== q && X <= 11 && Y && va(Y) <= 5 && !(a[0] === b[0] && a[1] === -b[1]) && p + q !== X; });
const { a, b, p, q } = t, X = p * a[0] + q * b[0], Y = p * a[1] + q * b[1], u = 26, lig = va(Y) + 2, y0 = Y > 0 ? 1 : lig - 1, W = X + 1, P = (x, y) => [x * u, (lig - y) * u], D = P(0.5, y0 - 0.5 + 0), F = P(X + 0.5, y0 + Y - 0.5);
const chemin = (() => { const l = [[0, 0]]; let x = 0, y = 0, i = p, j = q; while (i || j) { const haut = i && (!j || (Y > 0 ? y <= 0 : y <= -1)); if (haut) { x += a[0]; y += a[1]; i--; } else { x += b[0]; y += b[1]; j--; } l.push([x, y]); } return l; })();
const jeton = (Z, c, s) => `<circle cx="${Z[0]}" cy="${Z[1]}" r="10" fill="${c}" fill-opacity="1" stroke="${c}" stroke-width="1"/>` + T(Z[0], Z[1] + 5, s, { c: C.fond, t: 13, g: 700 });
return exo({
title: 'Un jeton, deux glissements permis', skill: 'Enchaîner des translations',
statement: `Un jeton va de la case D (départ) à la case F (fin). Il n'a droit qu'à deux glissements, répétés autant de fois qu'on veut :\n\n- le **saut** : ${trajet(...a)} ;\n- la **glissade** : ${trajet(...b)}.${fig(`Quadrillage. Pour aller de la case D à la case F : ${X} carreaux vers la droite et ${va(Y)} ${pl(Y, 'carreau', 'carreaux')} vers le ${Y > 0 ? 'haut' : 'bas'}.`, cadrille(W, lig, u) + jeton(D, C.bleu, 'D') + jeton(F, C.rouge, 'F'))}Le jeton peut sortir du quadrillage en chemin. Combien de déplacements fait-il **en tout** ?`, answer: String(p + q),
hint1: 'Compte d\'abord le trajet total de D à F : vers la droite, puis vers le haut ou vers le bas.', hint2: `Il faut avancer de $${X}$ carreaux vers la droite et de ${carr(Y)} ${vert(Y)}. Essaie avec un saut, deux sauts, etc., et complète avec des glissades.`,
solution: `De D à F, il faut ${trajet(X, Y)}. L'ordre des déplacements ne change pas l'arrivée : seuls comptent leurs nombres.\n\nOn essaie avec un saut, deux sauts, etc. Avec $${p}$ ${pl(p, 'saut')} et $${q}$ ${pl(q, 'glissade')} :\n\n- vers la droite : $${p} \\times ${a[0]} + ${q} \\times ${b[0]} = ${X}$ ;\n- vers le haut : $${p} \\times ${a[1]} - ${q} \\times ${-b[1]} = ${Y}$${Y < 0 ? ', donc on descend' : ''}.\n\nLe jeton fait $${p} + ${q} = ${p + q}$ déplacements.`,
fautes: [{ a: String(X), m: 'C\'est le nombre de carreaux vers la droite. On demande le nombre de déplacements.' }, { a: String(p), m: 'As-tu compté seulement les sauts ? Vérifie que tu arrives sur la case F, puis compte tous les déplacements.' }, { a: String(q), m: 'As-tu compté seulement les glissades ? Vérifie que tu arrives sur la case F, puis compte tous les déplacements.' }]
});
},
() => {
const seuls = (K) => new Set(K).size === K.length, [a, b, x, y] = cherche(() => [rnd(9, 18), rnd(6, 13), rnd(2, 12), rnd(1, 9)], ([l, h, c, d]) => l > h && c <= l - 3 && d <= h - 3 && l - c !== c && h - d !== d && c !== d && l - c !== h - d && seuls([(l - c) * (h - d), 2 * l * h - (l - c) * (h - d), c * d, l * h, (l - c) * h, l * (h - d)]) && seuls([2 * l * h - (l - c) * (h - d), 2 * l * h, (l + c) * (h + d), 2 * l * h - 2 * (l - c) * (h - d), (l - c) * (h - d), c * d, l * h])), com = (a - x) * (b - y), tot = rnd(0, 1), u = Math.min(270 / (a + x), 190 / (b + y)), haut = pick([1, -1]);
const P = (X, Y) => [X * u, haut > 0 ? (b + y - Y) * u : Y * u], R = (X, Y, l, h) => [P(X, Y), P(X + l, Y), P(X + l, Y + h), P(X, Y + h)], s = polygone(R(0, 0, a, b), { fond: C.bleu, c: C.bleu, f: 0.2 }) + polygone(R(x, y, a, b), { fond: C.rouge, c: C.rouge, f: 0.2 }) + fleche(P(0, 0), P(x, 0), V) + fleche(P(x, 0), P(x, y), V);
const p = prenom(), autre = tot ? com : 2 * a * b - com, rep = tot ? 2 * a * b - com : com, m2 = 2 * a * b;
return exo({
title: 'Deux feuilles qui se recouvrent', skill: 'Utiliser la conservation des aires dans un problème',
statement: `${p.nom} pose deux feuilles rectangulaires identiques de $${a}$ cm sur $${b}$ cm, exactement l'une sur l'autre. ${p.il === 'elle' ? 'Elle' : 'Il'} fait glisser celle du dessus de $${x}$ cm vers la droite et de $${y}$ cm vers le ${haut > 0 ? 'haut' : 'bas'}.${fig(`Deux rectangles identiques de ${a} cm de large et ${b} cm de haut, décalés de ${x} cm horizontalement et de ${y} cm verticalement. Ils se recouvrent en partie.`, s)}Quelle est l'aire, en cm², **${tot ? 'de toute la surface couverte par les deux feuilles' : 'de la partie où les deux feuilles se recouvrent'}** ?`, answer: String(rep),
hint1: 'La partie commune est un rectangle. Que mesure sa largeur, si la feuille a glissé vers la droite ?', hint2: `La partie commune mesure $${a} - ${x} = ${a - x}$ cm de large. Fais de même pour sa hauteur.${tot ? ' Ensuite, ne la compte pas deux fois.' : ''}`,
solution: `La partie commune est un rectangle. Le glissement lui enlève $${x}$ cm en largeur et $${y}$ cm en hauteur : il reste $${a - x}$ cm sur $${b - y}$ cm.\n\nSon aire est $${a - x} \\times ${b - y} = ${com}$ cm².${tot ? `\n\nUne feuille mesure $${a} \\times ${b} = ${nb(a * b)}$ cm², et son image a la même aire. En additionnant les deux, on compte deux fois la partie commune. On l'enlève une fois :\n\n$$2 \\times ${a * b} - ${com} = ${rep}$$\n\nLa surface couverte mesure $${rep}$ cm².` : ''}`,
fautes: [{ a: String(autre), m: tot ? 'C\'est l\'aire de la partie commune. On demande toute la surface couverte.' : 'C\'est l\'aire de toute la surface couverte. On demande seulement la partie commune.' }, { a: String(x * y), m: 'Tu as multiplié les deux déplacements. La partie commune est ce qui reste de la feuille une fois ces longueurs enlevées.' }, { a: String(a * b), m: 'C\'est l\'aire d\'une seule feuille. Regarde la figure : que demande-t-on ?' }]
.concat(tot ? [{ a: String(m2), m: 'Tu as additionné les deux feuilles : la partie commune est comptée deux fois.' }, { a: String((a + x) * (b + y)), m: 'C\'est l\'aire du grand rectangle qui entoure les deux feuilles. Deux coins ne sont pas couverts.' }, { a: String(m2 - 2 * com), m: 'Tu as enlevé la partie commune deux fois. Elle est couverte : il faut la compter une fois.' }]
: [{ a: [String((a - x) * b), String(a * (b - y))], m: 'Tu as tenu compte d\'un seul déplacement. La feuille a glissé dans les deux directions.' }])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G3"] = "1b84b3";
