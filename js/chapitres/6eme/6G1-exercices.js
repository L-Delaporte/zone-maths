// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6G1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G1';
const W = x => this._6tex(x), A = x => this._6ans(x);
const len = (lo, hi) => (Math.random() < 0.6 ? this.randInt(lo, hi) : this.randInt(lo * 10, hi * 10) / 10);
if (t === 1) {
const sub = this.randChoice(['notation', 'rayon', 'diametre', 'milieu']);
if (sub === 'notation') {
const [P, Q] = this._6E_pts(2);
const kinds = [
{ d: `le segment d'extrémités $${P}$ et $${Q}$`, c: `$[${P}${Q}]$` },
{ d: `la droite passant par les points $${P}$ et $${Q}$`, c: `$(${P}${Q})$` },
{ d: `la demi-droite d'origine $${P}$ passant par $${Q}$`, c: `$[${P}${Q})$` },
{ d: `la longueur du segment d'extrémités $${P}$ et $${Q}$`, c: `$${P}${Q}$` }
];
const kind = this.randInt(0, 3);
return this._6E_mcq(ch, t, {
title: 'Notations : droite, segment, demi-droite',
statement: `Quelle notation désigne **${kinds[kind].d}** ?`,
hint1: 'Crochets pour un segment, parenthèses pour une droite, un crochet et une parenthèse pour une demi-droite.',
hint2: "Une longueur s'écrit sans crochets ni parenthèses.",
solution: `${kinds[kind].d.charAt(0).toUpperCase() + kinds[kind].d.slice(1)} se note ${kinds[kind].c}.`,
skill: 'Représenter',
_v: { k: '6G1.notation', kind, P, Q }
}, kinds[kind].c, kinds.filter((_, i) => i !== kind).map(x => x.c));
}
if (sub === 'rayon') {
const [O] = this._6E_pts(1);
const d = this.randInt(3, 40);
return this._6E_q(ch, t, {
title: 'Rayon et diamètre d’un cercle',
statement: `Un cercle de centre $${O}$ a un diamètre de $${W(d)}$ cm. **Quel est son rayon, en cm ?**`,
type: 'exact', answer: A(d / 2),
hint1: 'Le diamètre est le double du rayon.',
hint2: 'Le rayon est la moitié du diamètre : un diamètre est formé de deux rayons mis bout à bout.',
solution: `Le rayon est la moitié du diamètre : $r = ${W(d)} \\div 2 = ${W(d / 2)}$ cm.`,
_v: { k: '6G1.half', x: d }
});
}
if (sub === 'diametre') {
const [O] = this._6E_pts(1);
const r = len(2, 25);
return this._6E_q(ch, t, {
title: 'Diamètre d’un cercle',
statement: `Un cercle de centre $${O}$ a un rayon de $${W(r)}$ cm. **Quel est son diamètre, en cm ?**`,
type: 'exact', answer: A(2 * r),
hint1: 'Trace un diamètre : il passe par le centre et il est formé de deux rayons mis bout à bout.',
hint2: 'Rappel : le diamètre d\'un cercle est le double de son rayon.',
solution: `$d = 2 \\times r = 2 \\times ${W(r)} = ${W(2 * r)}$ cm.`,
_v: { k: '6G1.double', x: r }
});
}
const [P, Q, I] = this._6E_pts(3);
const L = len(4, 30);
return this._6E_q(ch, t, {
title: 'Milieu d’un segment',
statement: `Le point $${I}$ est le milieu du segment $[${P}${Q}]$ et $${P}${Q} = ${W(L)}$ cm. **Calcule la longueur $${P}${I}$, en cm.**`,
type: 'exact', answer: A(L / 2),
hint1: 'Fais un schéma à main levée : place le milieu et code les deux segments égaux.',
hint2: 'Le milieu d\'un segment est le point du segment situé à égale distance de ses extrémités : il le partage en deux moitiés.',
solution: `$${I}$ est le milieu de $[${P}${Q}]$ donc $${P}${I} = ${I}${Q} = ${W(L)} \\div 2 = ${W(L / 2)}$ cm.`,
_v: { k: '6G1.half', x: L }
});
}
if (t === 2) {
const sub = this.randChoice(['milieu_inv', 'somme', 'diff', 'position']);
if (sub === 'milieu_inv') {
const [E, F, M] = this._6E_pts(3);
const a = len(2, 20);
return this._6E_q(ch, t, {
title: 'Retrouver la longueur d’un segment à partir de son milieu',
statement: `$${M}$ est le milieu du segment $[${E}${F}]$ et $${E}${M} = ${W(a)}$ cm. **Quelle est la longueur $${E}${F}$, en cm ?**`,
type: 'exact', answer: A(2 * a),
hint1: `Fais un schéma : $[${E}${F}]$ est formé de deux segments, $[${E}${M}]$ et $[${M}${F}]$.`,
hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur.',
solution: `$${M}$ est le milieu de $[${E}${F}]$, donc $${M}${F} = ${E}${M} = ${W(a)}$ cm.\n$${E}${F} = ${E}${M} + ${M}${F} = 2 \\times ${W(a)} = ${W(2 * a)}$ cm.`,
_v: { k: '6G1.double', x: a }
});
}
if (sub === 'somme') {
const [P, Q, R] = this._6E_pts(3);
const a = len(2, 15), b = len(2, 15);
return this._6E_q(ch, t, {
title: 'Points alignés : somme de longueurs',
statement: `Les points $${P}$, $${Q}$ et $${R}$ sont alignés dans cet ordre (le point $${Q}$ appartient au segment $[${P}${R}]$). On sait que $${P}${Q} = ${W(a)}$ cm et $${Q}${R} = ${W(b)}$ cm. **Calcule $${P}${R}$, en cm.**`,
type: 'exact', answer: A(a + b),
hint1: `Comme $${Q}$ est sur $[${P}${R}]$ : $${P}${R} = ${P}${Q} + ${Q}${R}$.`,
hint2: 'Si un point appartient à un segment, il le partage en deux segments dont les longueurs s\'additionnent.',
solution: `$${Q} \\in [${P}${R}]$ donc $${P}${R} = ${P}${Q} + ${Q}${R} = ${W(a)} + ${W(b)} = ${W(this._6r(a + b))}$ cm.`,
_v: { k: '6G1.sum', a, b }
});
}
if (sub === 'diff') {
const [P, Q, R] = this._6E_pts(3);
const a = len(2, 12), b = len(2, 12), c = this._6r(a + (b === a ? a + 1 : b));
return this._6E_q(ch, t, {
title: 'Points alignés : différence de longueurs',
statement: `Le point $${Q}$ appartient au segment $[${P}${R}]$. On sait que $${P}${R} = ${W(c)}$ cm et $${P}${Q} = ${W(a)}$ cm. **Calcule $${Q}${R}$, en cm.**`,
type: 'exact', answer: A(c - a),
hint1: `$${P}${R} = ${P}${Q} + ${Q}${R}$, donc $${Q}${R} = ${P}${R} - ${P}${Q}$.`,
hint2: 'Si un point appartient à un segment, il le partage en deux segments dont les longueurs s\'additionnent : on retrouve un morceau par soustraction.',
solution: `$${Q}${R} = ${P}${R} - ${P}${Q} = ${W(c)} - ${W(a)} = ${W(this._6r(c - a))}$ cm.`,
_v: { k: '6G1.diff', a: c, b: a }
});
}
const [O, M] = this._6E_pts(2);
const r = this.randInt(3, 9);
const d = this._6r(r + this.randChoice([-2, -1, -0.5, 0, 0, 0.5, 1, 2, 3]));
const opts = ['sur le cercle', "à l'intérieur du disque, mais pas sur le cercle", "à l'extérieur du disque"];
const correct = d < r ? opts[1] : (d === r ? opts[0] : opts[2]);
return this._6E_mcq(ch, t, {
title: 'Position d’un point par rapport à un cercle',
statement: `On considère le cercle de centre $${O}$ et de rayon $${W(r)}$ cm. Le point $${M}$ vérifie $${O}${M} = ${W(d)}$ cm. **Où se trouve le point $${M}$ ?**`,
hint1: 'Compare la distance au centre avec le rayon.',
hint2: 'Sur le cercle : distance égale au rayon. Dans le disque : distance plus petite.',
solution: `On compare $${O}${M} = ${W(d)}$ cm au rayon $${W(r)}$ cm : le point $${M}$ est donc **${correct}**.`,
_v: { k: '6G1.position', r, d }
}, correct, opts.filter(o => o !== correct));
}
if (t === 3) {
const sub = this.randChoice(['vocab', 'triangle_cercles', 'quart']);
if (sub === 'vocab') {
const [O, P, Q] = this._6E_pts(3);
const kind = this.randInt(0, 2);
const descs = [
`Les points $${P}$ et $${Q}$ sont sur le cercle de centre $${O}$ et le segment $[${P}${Q}]$ passe par $${O}$.`,
`Le point $${P}$ est sur le cercle de centre $${O}$. On s'intéresse au segment $[${O}${P}]$.`,
`Les points $${P}$ et $${Q}$ sont sur le cercle de centre $${O}$ et le segment $[${P}${Q}]$ ne passe pas par $${O}$.`
];
const names = ['un diamètre', 'un rayon', 'une corde (qui n’est pas un diamètre)'];
const correct = names[kind];
return this._6E_mcq(ch, t, {
title: 'Vocabulaire du cercle',
statement: `${descs[kind]} **Comment appelle-t-on ce segment ?**`,
hint1: 'Un rayon relie le centre à un point du cercle ; une corde relie deux points du cercle.',
hint2: 'Un diamètre est une corde qui passe par le centre.',
solution: `Ce segment est **${correct}** du cercle.`,
skill: 'Communiquer',
_v: { k: '6G1.vocab', kind }
}, correct, names.filter(n => n !== correct).concat(['un arc de cercle']));
}
if (sub === 'triangle_cercles') {
const [P, Q, M] = this._6E_pts(3);
let r1, r2, d;
do { r1 = this.randInt(3, 9); r2 = this.randInt(3, 9); d = this.randInt(3, 12); } while (!(d < r1 + r2 && d > Math.abs(r1 - r2)));
return this._6E_q(ch, t, {
title: 'Points à une distance donnée et périmètre',
statement: `On a $${P}${Q} = ${d}$ cm. Le point $${M}$ est sur le cercle de centre $${P}$ et de rayon $${r1}$ cm, et aussi sur le cercle de centre $${Q}$ et de rayon $${r2}$ cm. **Calcule le périmètre du triangle $${P}${Q}${M}$, en cm.**`,
type: 'exact', answer: A(d + r1 + r2),
hint1: `$${M}$ est sur le cercle de centre $${P}$ : donc $${P}${M}$ est égal au rayon de ce cercle.`,
hint2: `$${P}${M} = ${r1}$ cm et $${Q}${M} = ${r2}$ cm.`,
solution: `$${P}${M} = ${r1}$ cm et $${Q}${M} = ${r2}$ cm (rayons des cercles).\nPérimètre : $${d} + ${r1} + ${r2} = ${d + r1 + r2}$ cm.`,
_v: { k: '6G1.sum3', a: d, b: r1, c: r2 }
});
}
const [P, Q, R, I] = this._6E_pts(4);
const c = 4 * this.randInt(2, 15);
const ask = this.randInt(0, 1);
const target = ask === 0 ? `${I}${Q}` : `${I}${R}`;
const val = ask === 0 ? c / 4 : 3 * c / 4;
return this._6E_q(ch, t, {
title: 'Milieux successifs',
statement: `On a $${P}${R} = ${c}$ cm. Le point $${Q}$ est le milieu de $[${P}${R}]$ et le point $${I}$ est le milieu de $[${P}${Q}]$. **Calcule $${target}$, en cm.**`,
type: 'exact', answer: A(val),
hint1: `Fais un schéma, puis calcule les longueurs dans l'ordre : d'abord $${P}${Q}$, ensuite $${P}${I}$.`,
hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur, égale à la moitié du segment.',
solution: `$${P}${Q} = ${Q}${R} = ${c / 2}$ cm et $${P}${I} = ${I}${Q} = ${c / 4}$ cm.\n` +
(ask === 0 ? `Donc $${I}${Q} = ${c / 4}$ cm.` : `Donc $${I}${R} = ${I}${Q} + ${Q}${R} = ${c / 4} + ${c / 2} = ${3 * c / 4}$ cm.`),
_v: { k: '6G1.quart', c, ask }
});
}
const sub = this.randChoice(['milieux', 'tangents', 'intersections']);
if (sub === 'milieux') {
const L = 8 * this.randInt(2, 12);
const [Pa, Pb, Pm, Pn, Pp] = this._6E_pts(5);
const pos = { [Pa]: 0, [Pp]: 3 * L / 8, [Pm]: L / 2, [Pn]: 3 * L / 4, [Pb]: L };
const pair = this.randChoice([[Pp, Pm], [Pp, Pn], [Pp, Pb], [Pm, Pn], [Pn, Pb]]);
const val = Math.abs(pos[pair[1]] - pos[pair[0]]);
return this._6E_q(ch, t, {
title: 'Chaîne de milieux',
statement: `Le segment $[${Pa}${Pb}]$ mesure $${L}$ cm. $${Pm}$ est le milieu de $[${Pa}${Pb}]$, $${Pn}$ est le milieu de $[${Pm}${Pb}]$ et $${Pp}$ est le milieu de $[${Pa}${Pn}]$. **Calcule $${pair[0]}${pair[1]}$, en cm.**`,
type: 'exact', answer: A(val),
hint1: `Repère chaque point par sa distance à $${Pa}$, en suivant l'ordre de l'énoncé : $${Pm}$, puis $${Pn}$, puis $${Pp}$.`,
hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur, égale à la moitié du segment.',
solution: `Distances à $${Pa}$ : $${Pa}${Pp} = ${3 * L / 8}$ ; $${Pa}${Pm} = ${L / 2}$ ; $${Pa}${Pn} = ${3 * L / 4}$ ; $${Pa}${Pb} = ${L}$ (en cm).\nDonc $${pair[0]}${pair[1]} = ${pos[pair[1]]} - ${pos[pair[0]]} = ${val}$ cm.`,
_v: { k: '6G1.chaine', L, roles: [pair[0] === Pa ? 'A' : pair[0] === Pp ? 'P' : pair[0] === Pm ? 'M' : pair[0] === Pn ? 'N' : 'B', pair[1] === Pa ? 'A' : pair[1] === Pp ? 'P' : pair[1] === Pm ? 'M' : pair[1] === Pn ? 'N' : 'B'] }
});
}
if (sub === 'tangents') {
const [P, Q, T] = this._6E_pts(3);
const r1 = len(2, 12), r0 = len(2, 12), r2 = r0 === r1 ? this._6r(r1 + 1) : r0;
const mode = this.randInt(0, 1);
const d = this._6r(r1 + r2);
if (mode === 0) {
return this._6E_q(ch, t, {
title: 'Deux cercles qui se touchent',
statement: `Deux cercles, de centres $${P}$ et $${Q}$ et de rayons $${W(r1)}$ cm et $${W(r2)}$ cm, se touchent en un seul point $${T}$ qui appartient au segment $[${P}${Q}]$. **Calcule $${P}${Q}$, en cm.**`,
type: 'exact', answer: A(d),
hint1: `$${T}$ est sur les deux cercles : $${P}${T}$ et $${Q}${T}$ sont des rayons.`,
hint2: `$${P}${Q} = ${P}${T} + ${T}${Q}$.`,
solution: `$${P}${T} = ${W(r1)}$ cm et $${T}${Q} = ${W(r2)}$ cm, et $${T} \\in [${P}${Q}]$, donc $${P}${Q} = ${W(r1)} + ${W(r2)} = ${W(d)}$ cm.`,
_v: { k: '6G1.sum', a: r1, b: r2 }
});
}
return this._6E_q(ch, t, {
title: 'Deux cercles qui se touchent : rayon inconnu',
statement: `Deux cercles de centres $${P}$ et $${Q}$ se touchent en un seul point $${T}$ du segment $[${P}${Q}]$. On sait que $${P}${Q} = ${W(d)}$ cm et que le cercle de centre $${P}$ a pour rayon $${W(r1)}$ cm. **Quel est le rayon du cercle de centre $${Q}$, en cm ?**`,
type: 'exact', answer: A(r2),
hint1: `$${P}${Q} = ${P}${T} + ${T}${Q}$ avec $${P}${T} = ${W(r1)}$ cm.`,
hint2: `Les points d'un cercle sont tous à la même distance du centre (le rayon) : $${P}${T}$ et $${T}${Q}$ sont des rayons.`,
solution: `$${T}${Q} = ${P}${Q} - ${P}${T} = ${W(d)} - ${W(r1)} = ${W(r2)}$ cm : c'est le rayon cherché.`,
_v: { k: '6G1.diff', a: d, b: r1 }
});
}
const [P, Q] = this._6E_pts(2);
const kind = this.randChoice(['two', 'two', 'one', 'zero_far', 'zero_in']);
let r1, r2, d;
do {
r1 = this.randInt(2, 9); r2 = this.randInt(2, 9);
if (kind === 'one') d = r1 + r2;
else if (kind === 'two') d = this.randInt(Math.abs(r1 - r2) + 1, r1 + r2 - 1);
else if (kind === 'zero_far') d = r1 + r2 + this.randInt(1, 4);
else d = Math.abs(r1 - r2) - 1;
} while (d <= 0);
const opts = ['aucun point', 'un seul point', 'deux points', 'une infinité de points'];
const som = r1 + r2, eca = Math.abs(r1 - r2);
const n = (d < som && d > eca) ? 2 : (d === som || d === eca) ? 1 : 0;
const correct = opts[n];
const [gr, pe, cG] = r1 >= r2 ? [r1, r2, P] : [r2, r1, Q];
const pourquoi = n === 2
? `$${eca} < ${d} < ${som}$ : la distance $${P}${Q}$ est strictement comprise entre l'écart et la somme des rayons, donc les cercles se coupent en **deux points**.`
: n === 1
? (d === som
? `$${d} = ${som}$ : la distance entre les centres est égale à la somme des rayons : les cercles se touchent en **un seul point**, situé sur le segment $[${P}${Q}]$.`
: `$${d} = ${eca}$ : la distance entre les centres est égale à l'écart des rayons : le petit cercle touche le grand de l'intérieur, en **un seul point**.`)
: d > som
? `$${d} > ${som}$ : les centres sont trop éloignés. Si un même point était sur les deux cercles, le trajet de $${P}$ à $${Q}$ en passant par ce point mesurerait $${som}$ cm, moins que le segment $[${P}${Q}]$, qui est pourtant le plus court chemin de $${P}$ à $${Q}$. C'est impossible : il n'y a **aucun point**.`
: `$${d} < ${eca}$ : les centres sont très proches et le petit cercle est entièrement à l'intérieur du grand. En effet, le point du petit cercle le plus éloigné de $${cG}$ n'est qu'à $${d} + ${pe} = ${d + pe}$ cm de $${cG}$, donc à moins de $${gr}$ cm, le rayon du grand cercle. Les deux cercles ne se touchent pas : il n'y a **aucun point**.`;
return this._6E_mcq(ch, t, {
title: 'Points à distances données de deux points',
statement: `On a $${P}${Q} = ${d}$ cm. **Combien existe-t-il de points situés à la fois à $${r1}$ cm de $${P}$ et à $${r2}$ cm de $${Q}$ ?**`,
hint1: `Ces points sont sur le cercle de centre $${P}$ de rayon $${r1}$ cm et sur le cercle de centre $${Q}$ de rayon $${r2}$ cm.`,
hint2: `Compare $${P}${Q}$ avec la somme $${r1} + ${r2}$ et avec la différence des rayons.`,
solution: `On cherche les points communs aux deux cercles. Ici $${P}${Q} = ${d}$, $${r1} + ${r2} = ${som}$ et l'écart des rayons vaut $${eca}$.\n${pourquoi}`,
_v: { k: '6G1.inter', r1, r2, d }
}, correct, opts.filter(o => o !== correct));
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G1'];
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
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
G._6X_origWeight('6G1', 1, 3);
G._6X_add('6G1', 1, function () {
const [A, B, C, Dp] = this._6E_pts(4);
const kinds = [
{ d: 'a quatre angles droits et ses côtés consécutifs n\'ont pas la même longueur', c: 'un rectangle (non carré)', why: 'Un quadrilatère qui a quatre angles droits est un **rectangle**.' },
{ d: 'a quatre côtés de même longueur mais aucun angle droit', c: 'un losange (non carré)', why: 'Un quadrilatère qui a quatre côtés de même longueur est un **losange**.' },
{ d: 'a quatre angles droits et quatre côtés de même longueur', c: 'un carré', why: 'Un **carré** a quatre angles droits (c\'est un rectangle) et quatre côtés de même longueur (c\'est un losange).' }
];
const kind = this.randInt(0, 2);
const opts = kinds.map(k => k.c).concat(['un quadrilatère quelconque']);
return this._6E_mcq('6G1', 1, {
title: 'Reconnaître un quadrilatère particulier',
statement: `Le quadrilatère $${A}${B}${C}${Dp}$ ${kinds[kind].d}.\n**Quelle est sa nature ?**`,
hint1: 'Regarde séparément les angles (droits ou non) et les longueurs des côtés.',
hint2: 'Rectangle : quatre angles droits. Losange : quatre côtés de même longueur. Carré : les deux à la fois.',
solution: `${kinds[kind].why}\n$${A}${B}${C}${Dp}$ est donc **${kinds[kind].c}**.`,
skill: 'Communiquer',
_v: { k: '6G1.quadri', kind }
}, kinds[kind].c, opts.filter(o => o !== kinds[kind].c));
});
G._6X_origWeight('6G1', 2, 4);
G._6X_add('6G1', 2, function () {
const naming = this.randInt(0, 2);
let D;
if (naming === 0) D = ['(d_1)', '(d_2)', '(d_3)'];
else if (naming === 1) D = this.shuffle(['(d)', "(d')", "(d'')"]);
else { const P = this._6E_pts(6); D = [`(${P[0]}${P[1]})`, `(${P[2]}${P[3]})`, `(${P[4]}${P[5]})`]; }
const [d1, d2, d3] = D;
const facts = [
[`$${d1} \\perp ${d3}$`, `$${d2} \\perp ${d3}$`],
[`$${d1} \\parallel ${d2}$`, `$${d3} \\perp ${d1}$`],
[`$${d1} \\parallel ${d3}$`, `$${d2} \\parallel ${d3}$`]
];
const cases = [
{ ask: `$${d1}$ et $${d2}$`, c: 'parallèles', p: 'Si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.' },
{ ask: `$${d3}$ et $${d2}$`, c: 'perpendiculaires', p: 'Si deux droites sont parallèles, toute droite perpendiculaire à l\'une est perpendiculaire à l\'autre.' },
{ ask: `$${d1}$ et $${d2}$`, c: 'parallèles', p: 'Si deux droites sont parallèles à une même troisième droite, alors elles sont parallèles entre elles.' }
];
const kind = this.randChoice([0, 1, 1, 2]);
const cs = cases[kind];
const f = this.shuffle(facts[kind].slice());
const ctx = this.randChoice([
`Trois droites distinctes $${d1}$, $${d2}$ et $${d3}$ vérifient : ${f[0]} et ${f[1]}.`,
`On sait que ${f[0]} et que ${f[1]}, les trois droites étant distinctes.`,
`Sur un plan, trois rues rectilignes distinctes sont représentées par les droites $${d1}$, $${d2}$ et $${d3}$. On sait que ${f[0]} et ${f[1]}.`,
`${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} trace trois droites distinctes $${d1}$, $${d2}$ et $${d3}$ telles que ${f[0]} et ${f[1]}.`
]);
const opts = ['parallèles', 'perpendiculaires', 'sécantes mais pas perpendiculaires', 'on ne peut pas savoir'];
return this._6E_mcq('6G1', 2, {
title: 'Droites parallèles et perpendiculaires',
statement: `${ctx}\n**${this.randChoice(['Que peut-on dire des droites', 'Que peut-on affirmer pour les droites'])} ${cs.ask} ?**`,
hint1: 'Fais un schéma à main levée en respectant les informations de l\'énoncé.',
hint2: 'Rappel des symboles : $\\perp$ indique deux droites qui se coupent en formant un angle droit ; $\\parallel$ indique deux droites qui ne se coupent pas (ou sont confondues).',
solution: `**Propriété :** ${cs.p}\nDonc les droites ${cs.ask} sont **${cs.c}**.`,
_v: { k: '6G1.droites', kind }
}, cs.c, opts.filter(o => o !== cs.c));
});
G._6X_origWeight('6G1', 3, 3);
G._6X_add('6G1', 3, function () {
const [A, B, C, Dp, O] = this._6E_pts(5);
const x = Math.random() < 0.6 ? 2 * this.randInt(3, 20) : this.randInt(30, 150) / 5;
const mode = this.randChoice(['half', 'other', 'fromhalf']);
const W = v => this._6tex(this._6r(v));
let stmt, ans, sol;
if (mode === 'half') {
stmt = `On sait que $${A}${C} = ${W(x)}$ cm. **Calcule $${O}${B}$, en cm.**`;
ans = x / 2;
sol = `**Étape 1 :** les diagonales d'un rectangle ont la même longueur : $${B}${Dp} = ${A}${C} = ${W(x)}$ cm.\n**Étape 2 :** elles se coupent en leur milieu $${O}$ : $${O}${B} = ${B}${Dp} \\div 2 = ${W(x / 2)}$ cm.`;
} else if (mode === 'other') {
stmt = `On sait que $${A}${C} = ${W(x)}$ cm. **Calcule $${B}${Dp}$, en cm.**`;
ans = x;
sol = `Les diagonales d'un rectangle ont **la même longueur** : $${B}${Dp} = ${A}${C} = ${W(x)}$ cm.`;
} else {
stmt = `On sait que $${O}${A} = ${W(x / 2)}$ cm. **Calcule $${B}${Dp}$, en cm.**`;
ans = x;
sol = `**Étape 1 :** $${O}$ est le milieu de $[${A}${C}]$ : $${A}${C} = 2 \\times ${W(x / 2)} = ${W(x)}$ cm.\n**Étape 2 :** les diagonales d'un rectangle ont la même longueur : $${B}${Dp} = ${A}${C} = ${W(x)}$ cm.`;
}
return this._6E_q('6G1', 3, {
title: "Diagonales d'un rectangle",
statement: `$${A}${B}${C}${Dp}$ est un rectangle ; ses diagonales $[${A}${C}]$ et $[${B}${Dp}]$ se coupent en $${O}$.\n${stmt}`,
type: 'exact', answer: this._6ans(ans),
hint1: 'Fais une figure à main levée et code les longueurs égales.',
hint2: 'Les diagonales d\'un rectangle ont la même longueur et le même milieu.',
solution: sol + `\nRéponse : **$${W(ans)}$ cm**.`,
_v: { k: '6G1.diagrect', x, mode }
});
});
G._6X_origWeight('6G1', 4, 3);
G._6X_add('6G1', 4, function () {
const [A, B, C, I, J] = this._6E_pts(5);
const a = 2 * this.randInt(2, 12), b0 = 2 * this.randInt(2, 12), b = b0 === a ? a + 2 : b0;
const y = (a + b) / 2;
const ask = this.randChoice(['BC', 'AC']);
const ans = ask === 'BC' ? b : a + b;
return this._6E_q('6G1', 4, {
title: 'Milieux de deux segments consécutifs',
statement: `Les points $${A}$, $${B}$ et $${C}$ sont alignés dans cet ordre. $${I}$ est le milieu de $[${A}${B}]$ et $${J}$ est le milieu de $[${B}${C}]$.\nOn sait que ${ask === 'BC' ? `$${A}${B} = ${a}$ cm et ` : ''}$${I}${J} = ${y}$ cm. **Calcule $${ask === 'BC' ? `${B}${C}` : `${A}${C}`}$, en cm.**`,
type: 'exact', answer: String(ans),
hint1: `Décompose $${I}${J}$ en deux morceaux de part et d'autre de $${B}$.`,
hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur, égale à la moitié du segment.',
solution: `$${I}${J} = ${I}${B} + ${B}${J}$, avec $${I}${B} = \\frac{${A}${B}}{2}$ et $${B}${J} = \\frac{${B}${C}}{2}$.\nDonc $${I}${J} = \\frac{${A}${B} + ${B}${C}}{2} = \\frac{${A}${C}}{2}$, c'est-à-dire $${A}${C} = 2 \\times ${I}${J} = ${a + b}$ cm.\n` +
(ask === 'BC' ? `Enfin $${B}${C} = ${A}${C} - ${A}${B} = ${a + b} - ${a} = ${b}$ cm.\nRéponse : **${b} cm**.` : `Réponse : **${a + b} cm**.`),
_v: { k: '6G1.milieux2', a, y, ask }
});
});
G._6X_add('6G1', 4, function () {
const [O, H] = this._6E_pts(2);
const r = this.randInt(3, 9);
const n = this.randChoice([0, 0, 1, 2, 2]);
const h = n === 2 ? this.randInt(1, r - 1) : n === 1 ? r : this.randInt(r + 1, r + 5);
return this._6E_q('6G1', 4, {
title: 'Cercle et droite : combien de points communs ?',
statement: `Le point $${H}$ est le pied de la perpendiculaire à la droite $(d)$ passant par $${O}$, et $${O}${H} = ${h}$ cm : c'est la distance du point $${O}$ à la droite $(d)$.\n**Combien de points de la droite $(d)$ sont situés à $${r}$ cm de $${O}$ ?** *(Répondre par un nombre.)*`,
type: 'exact', answer: String(n), placeholder: 'Ex : 1',
hint1: `Les points situés à $${r}$ cm de $${O}$ forment un cercle : cherche combien de fois ce cercle coupe $(d)$.`,
hint2: `La distance d'un point à une droite est la plus courte distance entre ce point et un point de la droite : tout point de $(d)$ autre que $${H}$ est plus loin de $${O}$ que $${H}$.`,
solution: `On cherche les points communs à $(d)$ et au cercle de centre $${O}$ et de rayon $${r}$ cm. Le point de $(d)$ le plus proche de $${O}$ est $${H}$, à $${h}$ cm.\n` +
(n === 2 ? `Comme $${h} < ${r}$, $${H}$ est à l'intérieur du disque : la droite traverse le cercle en **2 points**.` :
n === 1 ? `Comme $${O}${H} = ${r}$ cm, seul $${H}$ convient (la droite « touche » le cercle) : **1 point**.` :
`Comme $${h} > ${r}$, tous les points de $(d)$ sont à plus de $${r}$ cm de $${O}$ : **0 point**.`),
_v: { k: '6G1.cercledroite', r, h }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6G1() {
const k = rnd(1, 3), r = rnd(4, 9), e = rnd(1, 3), D = 2 * r, faux = [D, 2 * D, r][k - 1], ON = k === 3 ? r - e : faux + e;
return {
type: 'relations', sujet: 'rayon et diamètre', intro: `$[AB]$ est un diamètre d'un cercle de centre $O$, et $AB = ${D}$ cm. $M$ est un point du cercle. $N$ est sur la demi-droite $[OM)$, en dehors du cercle, et $MN = ${e}$ cm. ${nom()} cherche $ON$.`, fausse: k, v: { OM: r, OA: r, AB: D, MN: e, ON: r + e },
lignes: [k === 1 ? { t: '$M$, $A$ et $B$ sont sur le cercle, donc $OM = AB$.', c: 'OM = AB' } : { t: '$[OM]$ est un rayon du cercle, comme $[OA]$ : $OM = OA$.', c: 'OM = OA' },
{ t: [`$OM = ${D}$ cm`, `Le rayon est le double du diamètre : $OM = 2 \\times ${D} = ${2 * D}$ cm.`, `Le rayon est la moitié du diamètre : $OM = ${D} \\div 2 = ${r}$ cm.`][k - 1], c: `OM = ${faux}` },
{ t: k === 3 ? `$ON = OM - MN = ${r} - ${e} = ${ON}$ cm` : `$ON = OM + MN = ${faux} + ${e} = ${ON}$ cm`, c: `ON = ${ON}` }],
pourquoi: ['$[OM]$ part du centre : c\'est un **rayon**. $[AB]$ traverse tout le cercle : c\'est un **diamètre**.', 'C\'est l\'inverse : le **diamètre** est le double du rayon.', '$N$ est en dehors du cercle : $M$ est entre $O$ et $N$, et les deux longueurs s\'ajoutent.'][k - 1],
correction: `$OM = OA = ${D} \\div 2 = ${r}$ cm, puis $ON = ${r} + ${e} = ${r + e}$ cm.`,
demande: 'Combien mesure $ON$, en centimètres ?', reponse: r + e, cible: 'ON',
indice: 'Fais un dessin et repasse $[AB]$, puis $[OM]$ et $[MN]$.', indice2: 'Le centre est le milieu de chaque diamètre. Où est $M$ par rapport à $O$ et à $N$ ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${INK}"/>`;
const polar = (cx, cy, r, t) => [cx + r * Math.sin(t * Math.PI / 180), cy - r * Math.cos(t * Math.PI / 180)];
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_6G1(tier) {
if (tier > 2) return null;
const r = tier === 1 ? pick([rnd(2, 20), rnd(4, 29) / 2]) : rnd(2, 15), cx = 120, cy = 95, k = 72, cm = (x) => String(x).replace('.', ','), tx = (x) => String(x).replace('.', '{,}');
if (tier === 1) {
const versD = Math.random() < 0.5, [mx, my] = polar(cx, cy, k, 35);
const fig = svg(240, 190, `Cercle de centre O. [AB] est un diamètre, M est un point du cercle. ${versD ? `OM = ${cm(r)} cm` : `AB = ${2 * r} cm`}.`,
`<circle cx="${cx}" cy="${cy}" r="${k}" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` + L(cx - k, cy, cx + k, cy) + L(cx, cy, mx, my, { c: RED }) + dot(cx, cy) + dot(cx - k, cy) + dot(cx + k, cy) + dot(mx, my)
+ T(cx - 4, cy + 18, 'O') + T(cx - k - 13, cy + 5, 'A') + T(cx + k + 13, cy + 5, 'B') + T(mx + 12, my - 4, 'M')
+ (versD ? T((cx + mx) / 2 - 16 - 4 * cm(r).length, (cy + my) / 2, `${cm(r)} cm`, { s: 13, c: RED }) : T(cx, 184, `AB = ${2 * r} cm`, { s: 13 })));
return exo({
title: versD ? 'Lire un diamètre sur une figure' : 'Lire un rayon sur une figure', skill: 'Relier rayon et diamètre d\'un cercle',
statement: `${fig}$[AB]$ est un diamètre du cercle de centre $O$, et $M$ est un point du cercle. Combien mesure $${versD ? 'AB' : 'OM'}$, en centimètres ?`, answer: String(versD ? 2 * r : r),
hint1: 'Repère le centre : quel segment est un rayon, quel segment est un diamètre ?', hint2: 'Le centre est le milieu de chaque diamètre.',
solution: versD ? `$[OM]$ est un rayon et $[AB]$ est un diamètre : $AB = 2 \\times ${tx(r)} = ${2 * r}$ cm.` : `$[OM]$ est un rayon et $[AB]$ est un diamètre : $OM = ${2 * r} \\div 2 = ${tx(r)}$ cm.`
});
}
const e = rnd(1, 7, [r]), nx = cx + 60 + 55, c0 = 80;
const fig = svg(240, 170, `Cercle de centre O passant par A et M. M est sur le segment [ON]. OA = ${r} cm et ON = ${r + e} cm.`,
`<circle cx="${c0}" cy="80" r="60" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` + L(c0, 80, nx - 15, 80) + L(c0, 80, c0 - 42.4, 80 - 42.4, { c: RED }) + dot(c0, 80) + dot(c0 + 60, 80) + dot(nx - 15, 80) + dot(c0 - 42.4, 37.6)
+ T(c0, 98, 'O') + T(c0 + 70, 72, 'M') + T(nx, 85, 'N') + T(c0 - 53, 32, 'A') + T(c0 - 8, 50, `${r} cm`, { s: 13, c: RED, a: 'start' }) + T(130, 160, `ON = ${r + e} cm`, { s: 13 }));
return exo({
title: 'Distance d\'un point extérieur au cercle', skill: 'Utiliser l\'égalité des rayons d\'un cercle',
statement: `${fig}$A$ et $M$ sont sur le cercle de centre $O$, et $M$ est sur le segment $[ON]$. Combien mesure $MN$, en centimètres ?`, answer: String(e),
hint1: 'Que peut-on dire des longueurs $OA$ et $OM$ ?', hint2: 'Le segment $[ON]$ est partagé en deux morceaux par $M$.',
solution: `$A$ et $M$ sont sur le même cercle de centre $O$ : $OM = OA = ${r}$ cm.\n\n$M$ est sur $[ON]$, donc $MN = ${r + e} - ${r} = ${e}$ cm.`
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
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const pts = (n) => tire([...'GHKMNPRSTUV'], n);
const N = (x, y, s, c = C.encre) => T(x, y, s, { g: 700, c, h: 1 });
const range = (n) => [...Array(n).keys()];
const FORMES = {
'[]': { t: (P, Q) => `[${P}${Q}]`, dans: (x, p, q) => (x - p) * (x - q) <= 0 },
'()': { t: (P, Q) => `(${P}${Q})`, dans: () => true },
'[)': { t: (P, Q) => `[${P}${Q})`, dans: (x, p, q) => (x - p) * (q - p) >= 0 }
};
const arc = (x, R, a, b) => range(31).map((i) => { const t = a + (b - a) * i / 30; return [x + R * Math.cos(t), R * Math.sin(t)]; });
const zone = (k, d, R, S) => {
const a = Math.acos((R * R + d * d - S * S) / (2 * R * d)), b = Math.acos((S * S + d * d - R * R) / (2 * S * d)), p = Math.PI;
if (k === 0) return arc(0, R, -a, a).concat(arc(d, S, p - b, p + b));
if (k === 1) return arc(0, R, a, 2 * p - a).concat(arc(d, S, p + b, p - b));
return arc(d, S, p + b, 3 * p - b).concat(arc(0, R, a, -a));
};
const CENTRES = [[0, 0], [88, 0], [44, -76]], NOMS = [[-13, 11], [101, 11], [44, -92]];
const huit = (R) => range(8).map((k) => {
let best = null;
for (let x = -100; x <= 190; x += 4) for (let y = -170; y <= 90; y += 4) {
const e = CENTRES.map(([a, b], i) => Math.hypot(x - a, y - b) - R[i]);
if (e.some((v, i) => (v < 0) !== Boolean(k >> i & 1))) continue;
const m = Math.min(...e.map(Math.abs), ...CENTRES.concat(NOMS).map(([a, b]) => Math.hypot(x - a, y - b) - 7), 20) - Math.hypot(x - 44, y + 25) / 1000;
if (!best || m > best[2]) best = [x, y, m];
}
return best;
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6G1(q, o) {
const titre = q.title.replace(/^Défi : /, '').replace(/’/g, "'"), texte = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const n = o.nombres(texte), rep1 = Number(String(q.answer).replace(',', '.'));
const D = (x) => o.decimal(x, 3);
switch (titre) {
case 'Milieu d\'un segment': {
const [x] = n;
return rep1 < x
? [{ a: D(2 * x), m: 'Tu as doublé la longueur du segment. Le milieu partage le segment en deux : un morceau est plus court que le segment entier.' }, { a: D(x), m: 'C\'est la longueur du segment entier. On demande la distance d\'une extrémité au milieu.' }]
: [{ a: D(x / 2), m: 'Tu as pris la moitié. Relis l\'énoncé : est-ce le segment entier ou un seul morceau qui est donné ?' }, { a: D(x), m: 'C\'est la longueur donnée, celle d\'un seul morceau. On demande le segment entier.' }];
}
case 'Retrouver la longueur d\'un segment à partir de son milieu':
return [{ a: D(n[0] / 2), m: 'Tu as divisé par $2$. La longueur donnée est déjà celle d\'une moitié : le segment entier est plus long.' }, { a: D(n[0]), m: 'C\'est la longueur d\'un seul des deux morceaux. On demande le segment entier.' }];
case 'Notations : droite, segment, demi-droite':
return [{ a: /^\[..\]$/, m: 'Deux crochets : la figure s\'arrête aux deux points. C\'est un segment.' },
{ a: /^\(..\)$/, m: 'Deux parenthèses : le trait continue des deux côtés. C\'est une droite.' },
{ a: /^\[..\)$/, m: 'Un crochet, puis une parenthèse : c\'est une demi-droite, qui a pour origine le premier point.' },
{ a: /^..$/, m: 'Sans crochet ni parenthèse : c\'est une longueur, donc un nombre.' }]
.filter((x) => !/^\$\(?..\)?\$$/.test(q.options[q.correctIndex]) || !x.m.replace(/[ ()]/g, '').toLowerCase().includes(q.options[q.correctIndex].replace(/[$()]/g, '').toLowerCase()));
case 'Notations':
return [{ a: /droite passant/, m: 'Pour une droite, on écrit des parenthèses : elle continue des deux côtés.' }, { a: /demi-droite/, m: 'Une demi-droite s\'écrit avec un crochet et une parenthèse. Ici, regarde les deux signes.' }, { a: /longueur/, m: 'Une longueur est un nombre. On l\'écrit sans crochet ni parenthèse.' }];
case 'Reconnaître un quadrilatère particulier':
return [{ a: /^un carré/, m: 'Un carré a quatre angles droits et aussi quatre côtés de même longueur. Vérifie les deux conditions dans l\'énoncé.' },
{ a: /losange/, m: 'Le losange de ce choix a quatre côtés de même longueur, mais pas d\'angle droit. Compare avec l\'énoncé.' },
{ a: /rectangle/, m: 'Le rectangle de ce choix a quatre angles droits, mais ses côtés ne sont pas tous égaux. Compare avec l\'énoncé.' },
{ a: /quelconque/, m: 'L\'énoncé donne des informations sur les angles et sur les côtés : elles suffisent pour un nom plus précis.' }];
case 'Diamètre d\'un cercle':
return [{ a: D(n[0] / 2), m: 'Tu as divisé par $2$. C\'est le rayon qui est donné : le diamètre est formé de deux rayons.' }, { a: D(n[0]), m: 'C\'est le rayon, donné dans l\'énoncé. Le diamètre traverse tout le cercle.' }];
case 'Rayon et diamètre d\'un cercle': case 'Rayon et diamètre':
return [{ a: D(2 * n[0]), m: 'Tu as multiplié par $2$. C\'est le diamètre qui est donné : le rayon est plus court.' }, { a: D(n[0]), m: 'C\'est le diamètre, donné dans l\'énoncé. Le rayon va seulement du centre au cercle.' }];
case 'Lire un rayon sur une figure': case 'Lire un diamètre sur une figure': {
const x = o.nombres((q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1])[0];
return rep1 < x
? [{ a: D(x), m: 'Tu as recopié la longueur de $[AB]$, qui traverse tout le cercle. $[OM]$ part du centre.' }, { a: D(2 * x), m: 'Tu as doublé la longueur de $[AB]$. $[OM]$ est-il plus long ou plus court que $[AB]$ ?' }]
: [{ a: D(x), m: 'Tu as recopié la longueur de $[OM]$, qui part du centre. $[AB]$ traverse tout le cercle.' }, { a: D(x / 2), m: 'Tu as pris la moitié de $OM$. $[AB]$ est-il plus long ou plus court que $[OM]$ ?' }];
}
case 'Points alignés : somme de longueurs':
return [{ a: D(Math.abs(n[0] - n[1])), m: 'Tu as soustrait. Fais un schéma : on demande le segment entier, formé des deux morceaux.' }, { a: [D(n[0]), D(n[1])], m: 'C\'est la longueur d\'un seul morceau. On demande la distance entre les deux points les plus éloignés.' }];
case 'Points alignés : différence de longueurs':
return [{ a: D(n[1]), m: 'C\'est le morceau donné dans l\'énoncé. On demande la longueur de l\'autre morceau.' }, { a: D(n[0] + n[1]), m: 'Tu as additionné. La plus grande longueur est déjà celle du segment entier : un morceau est plus court.' }];
case 'Distance d\'un point extérieur au cercle': {
const [r, t] = o.nombres((q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1]);
return [{ a: D(r), m: 'C\'est le rayon, donc la longueur $OM$. On demande $MN$, la partie qui est en dehors du cercle.' }, { a: D(t), m: 'C\'est la longueur $ON$, qui part du centre. On demande $MN$, qui part du cercle.' }, { a: D(r + t), m: 'Tu as additionné le rayon et $ON$. Sur la figure, $[MN]$ n\'est qu\'une partie de $[ON]$.' }];
}
case 'Position d\'un point par rapport à un cercle':
return [{ a: /^sur le cercle/, m: 'Sur le cercle, la distance au centre est exactement égale au rayon. Compare les deux nombres de l\'énoncé.' }, { a: /intérieur/, m: 'À l\'intérieur, la distance au centre est plus petite que le rayon. Compare les deux nombres de l\'énoncé.' }, { a: /extérieur/, m: 'À l\'extérieur, la distance au centre est plus grande que le rayon. Compare les deux nombres de l\'énoncé.' }];
case 'Droites parallèles et perpendiculaires':
return [{ a: /^parallèles/, m: 'Trace les trois droites dans l\'ordre de l\'énoncé, avec les angles droits codés. Les deux droites de la question se coupent-elles ?' },
{ a: /^perpendiculaires/, m: 'Trace les trois droites en respectant l\'énoncé. Les deux droites de la question forment-elles un angle droit ?' },
{ a: /sécantes/, m: 'Fais un schéma précis à la règle et à l\'équerre. Ces deux droites se coupent-elles ? Si oui, quel angle forment-elles ?' }, { a: /savoir/, m: 'Les deux informations suffisent. Relis les trois propriétés sur les droites perpendiculaires et parallèles.' }];
case 'Points à une distance donnée et périmètre': {
const [d, r, s] = n;
return [{ a: [D(r + s), D(d + r), D(d + s)], m: 'Tu as additionné deux longueurs seulement. Le périmètre est la somme des trois côtés du triangle.' }, { a: D(d + 2 * r + 2 * s), m: 'Tu as utilisé les diamètres. Les côtés du triangle partent des centres : ce sont des rayons.' }];
}
case 'Vocabulaire du cercle':
return [{ a: /^un diamètre/, m: 'Un diamètre relie deux points du cercle en passant par le centre. Vérifie les deux conditions.' }, { a: /^un rayon/, m: 'Un rayon a une extrémité au centre et l\'autre sur le cercle. Où sont les extrémités de ce segment ?' }, { a: /corde/, m: 'La corde de ce choix relie deux points du cercle sans passer par le centre. Vérifie les deux conditions.' }, { a: /arc/, m: 'Un arc est un morceau du cercle : il est courbe. Ici, on parle d\'un segment.' }];
case 'Diagonales d\'un rectangle': {
const [x] = n;
if (rep1 < x) return [{ a: D(x), m: 'C\'est la longueur d\'une diagonale entière. Le point d\'intersection la partage en deux.' }, { a: D(2 * x), m: 'Tu as doublé. La longueur demandée est une partie d\'une diagonale, elle est donc plus courte.' }];
return rep1 > x
? [{ a: D(x), m: 'C\'est la longueur donnée, qui va d\'un sommet au point d\'intersection. On demande une diagonale entière.' }, { a: D(x / 2), m: 'Tu as pris la moitié. La longueur donnée est-elle déjà celle d\'une demi-diagonale ?' }]
: [{ a: [D(x / 2), D(2 * x)], m: 'On demande une diagonale entière, et l\'énoncé donne l\'autre diagonale entière. Que sait-on des diagonales d\'un rectangle ?' }];
}
case 'Milieux successifs': {
const [c] = n;
return [{ a: D(c / 2), m: 'C\'est la moitié du segment de départ. Place le deuxième milieu sur ton schéma, puis repasse le segment demandé.' }, { a: D(rep1 === c / 4 ? 3 * c / 4 : c / 4), m: 'C\'est la distance de l\'autre côté du deuxième milieu. Repasse sur ton schéma le segment demandé.' }, { a: D(c), m: 'C\'est la longueur du segment de départ. Le segment demandé n\'en est qu\'une partie.' }];
}
case 'Point sur un cercle ?':
return [{ a: /Seulement \$?[BS]/, m: 'Tu as comparé avec $10$ cm. L\'énoncé donne le diamètre : calcule d\'abord le rayon.' }, { a: / et \$?[BS]/, m: 'Tous les points d\'un cercle sont à la même distance du centre. Ces deux points sont à des distances différentes de $O$.' }, { a: / et \$?[CT]/, m: 'Tu as pris aussi un point du disque. Sur le cercle, la distance au centre est exactement le rayon.' }];
case 'Trouver l\'erreur : rayon et diamètre':
return [{ a: ['1', '2', '3'].filter((x) => x !== q.answer), m: 'Vérifie chaque ligne dans l\'ordre, avec un dessin. On cherche la première ligne qui dit quelque chose de faux.' }];
case 'Corriger l\'erreur : rayon et diamètre':
return [{ a: String((texte.match(/Ligne 3[\s\S]*?(\d+)\D*Ce travail/) || ['', '0'])[1]), m: 'C\'est le résultat du travail faux. Reprends les lignes une par une, à partir d\'un dessin.' }];
case 'Chaîne de milieux':
return [...(rep1 === n[0] / 2 ? [] : [{ a: D(n[0] / 2), m: 'C\'est la moitié du segment de départ. Écris la distance de chaque point à la première extrémité, puis soustrais.' }]), { a: D(n[0]), m: 'C\'est la longueur du segment de départ. Le segment demandé n\'en est qu\'une partie.' }, { a: [1, 2, 3, 5, 6, 7].map((k) => k * n[0] / 8).filter((x) => x !== rep1).map(D), m: 'Reprends les milieux un par un. Chaque milieu est au centre d\'un segment dont les extrémités changent à chaque étape.' }];
case 'Deux cercles qui se touchent':
return [{ a: D(Math.abs(n[0] - n[1])), m: 'Tu as soustrait les rayons. Le point de contact est entre les deux centres : fais un schéma.' }, { a: D(2 * n[0] + 2 * n[1]), m: 'Tu as utilisé les diamètres. D\'un centre au point de contact, la distance est un rayon.' }];
case 'Deux cercles':
return [{ a: '1', m: 'Tu as soustrait les rayons. Le point de contact est entre les deux centres : fais un schéma.' }, { a: '12', m: 'Tu as utilisé les diamètres. D\'un centre au point de contact, la distance est un rayon.' }];
case 'Deux cercles qui se touchent : rayon inconnu':
return [{ a: D(n[0] + n[1]), m: 'Tu as additionné. La distance entre les centres est déjà la somme des deux rayons.' }, { a: D(n[1]), m: 'C\'est le rayon donné dans l\'énoncé. On demande celui de l\'autre cercle.' }, { a: D(Math.abs(n[0] - 2 * n[1])), m: 'Tu as retiré le diamètre du premier cercle. Entre les centres, il n\'y a qu\'un rayon de chaque cercle.' }];
case 'Cercle et droite : combien de points communs ?':
return [{ a: ['0', '1', '2', '3'].filter((x) => x !== q.answer), m: 'Compare la distance du centre à la droite avec le rayon, puis trace le cercle : la droite passe-t-elle à l\'intérieur, au bord ou à l\'extérieur ?' }];
case 'Points à distances données de deux points':
return [{ a: /infinité/, m: 'Il y a une infinité de points sur un seul cercle. Ici, les points doivent être sur les deux cercles à la fois.' }, { a: /./, m: 'Trace les deux cercles à la règle et au compas. Compare la distance entre les centres avec la somme et l\'écart des rayons.' }];
case 'Milieux de deux segments consécutifs': {
const un = n.length === 1, x = n[n.length - 1];
return un
? [{ a: D(x), m: 'C\'est la distance entre les deux milieux. Le segment demandé est plus long : il dépasse chaque milieu.' }, { a: D(x / 2), m: 'Tu as pris la moitié. La distance entre les milieux est déjà formée de deux moitiés.' }]
: [{ a: D(x - n[0] / 2), m: 'C\'est la distance du point commun au deuxième milieu. On demande le segment entier.' }, { a: D(Math.abs(x - n[0])), m: 'Tu as retiré tout le premier segment. Entre les deux milieux, il n\'y a que la moitié de ce segment.' }, { a: D(2 * x), m: 'C\'est la distance entre les deux points extrêmes. Relis le nom du segment demandé.' }];
}
default: return [];
}
},
familles_6G1() {
return {
1: [
() => {
const [P, Q] = pts(2), k = rnd(0, 3), a = rnd(-22, 22) * Math.PI / 180, s = pick([1, -1]);
const at = (t) => [t * Math.cos(a), t * Math.sin(a)], de = [-55, -55, 0, 0][k], fin = [165, 110, 165, 110][k];
const M = (t) => at(s > 0 ? t : 110 - t), f = [M(de), M(fin)], n = (t, x) => { const [u, v] = M(t); return point([u, v]) + N(u + 15 * Math.sin(a), v - 13 * Math.cos(a), x); };
const F = [`(${P}${Q})`, `[${Q}${P})`, `[${P}${Q})`, `[${P}${Q}]`];
const dit = ['Le trait passe par les deux points et continue des deux côtés.', `Le trait commence en ${Q}, passe par ${P} et continue.`, `Le trait commence en ${P}, passe par ${Q} et continue.`, 'Le trait s\'arrête aux deux points.'][k];
const m = [`Avec deux parenthèses, le trait continue des deux côtés. Le trait dépasse-t-il les deux points ?`, `Cette demi-droite commence en $${Q}$ et continue après $${P}$. Où le trait s'arrête-t-il ?`, `Cette demi-droite commence en $${P}$ et continue après $${Q}$. Où le trait s'arrête-t-il ?`, 'Avec deux crochets, le trait s\'arrête aux deux points. Regarde s\'il en dépasse un.'];
return qcm({
title: 'Nommer ce qui est tracé', skill: 'Lire et utiliser les notations de la géométrie',
statement: `${fig(`Deux points ${P} et ${Q}. ${dit}`, L(...f[0], ...f[1], { c: C.bleu, w: 3 }) + n(0, P) + n(110, Q))}Quelle notation désigne la figure bleue ?`,
bon: `$${F[k]}$`, faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [`$${F[i]}$`, m[i]]),
hint1: 'Le trait s\'arrête-t-il à un point, à deux points ou à aucun ?', hint2: 'Un crochet se place du côté où l\'on s\'arrête. Une parenthèse se place du côté où l\'on continue.',
solution: `${dit.replace(/\b([A-Z])\b/g, (x, l) => (l === P || l === Q ? `$${l}$` : x))}\n\nC'est ${['une droite', 'une demi-droite', 'une demi-droite', 'un segment'][k]} : on la note $${F[k]}$.`.replace('un segment : on la note', 'un segment : on le note')
});
},
() => {
const [R, D1, D2, K1, K2, E1, E2] = pts(7), t0 = rnd(-30, 30), s = pick([1, -1]), k = rnd(0, 2), r = 74;
const P = (deg, d = r) => { const t = (t0 + s * deg) * Math.PI / 180; return [d * Math.cos(t), -d * Math.sin(t)]; };
const Z = { [R]: P(62), [D1]: P(0), [D2]: P(180), [K1]: P(218), [K2]: P(318), [E1]: P(128), [E2]: P(100, 116) }, tr = (A, B) => L(...A, ...B, { w: 2.4 });
const nm = (x, [u, v]) => { const d = Math.hypot(u, v), e = d > r + 5 ? 1 : (d + 15) / d; return point([u, v]) + N(u * e + (d > r + 5 ? 14 * s : 0), v * e + 5, x); };
const S = [`$[O${R}]$`, `$[${D1}${D2}]$`, `$[${K1}${K2}]$`, `$[${E1}${E2}]$`], mot = ['un rayon', 'un diamètre', 'une corde, mais pas un diamètre'];
const m = [`$[O${R}]$ part du centre et s'arrête sur le cercle. Est-ce ce que l'on cherche ?`, `$[${D1}${D2}]$ relie deux points du cercle et passe par le centre $O$. Est-ce ce que l'on cherche ?`, `$[${K1}${K2}]$ relie deux points du cercle, sans passer par le centre $O$. Est-ce ce que l'on cherche ?`, `$${E2}$ n'est pas sur le cercle : $[${E1}${E2}]$ n'est ni un rayon, ni une corde.`];
return qcm({
title: 'Lire le vocabulaire sur un cercle', skill: 'Utiliser les mots rayon, corde et diamètre',
statement: `${fig(`Cercle de centre O. Sur le cercle : ${R}, ${D1}, ${D2}, ${K1}, ${K2} et ${E1}. En dehors : ${E2}. Segments tracés : [O${R}] ; [${D1}${D2}], qui passe par O ; [${K1}${K2}] ; [${E1}${E2}].`, cercle(0, 0, r, { c: C.bleu, w: 2.4 }) + tr([0, 0], Z[R]) + tr(Z[D1], Z[D2]) + tr(Z[K1], Z[K2]) + tr(Z[E1], Z[E2]) + point([0, 0]) + N(...P(270, 18).map((v, i) => v + 5 * i), 'O') + Object.entries(Z).map(([x, p]) => nm(x, p)).join(''))}Le cercle a pour centre $O$. Quel segment est **${mot[k]}** ?`,
bon: S[k], faux: melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => [S[i], m[i]]),
hint1: 'Pour chaque segment, regarde où sont ses deux extrémités.', hint2: ['Un rayon relie le centre à un point du cercle.', 'Un diamètre relie deux points du cercle et passe par le centre.', 'Une corde relie deux points du cercle. Si elle passe par le centre, c\'est un diamètre.'][k],
solution: [`Le segment ${S[0]} relie le centre $O$ au point $${R}$ du cercle : c'est **un rayon**.`, `Les points $${D1}$ et $${D2}$ sont sur le cercle, et le segment passe par $O$ : ${S[1]} est **un diamètre**.`, `Les points $${K1}$ et $${K2}$ sont sur le cercle, et le segment ne passe pas par $O$ : ${S[2]} est **une corde**, mais pas un diamètre.`][k]
});
},
() => {
const p = pts(5), ext = p[4], X = [0, 78, 156, 234].map((x) => x + rnd(-12, 12)), haut = pick([-1, 1]), au = rnd(60, 180);
const dans = (x, f, a, b) => x !== 4 && FORMES[f].dans(x, a, b), T1 = [];
for (const x of range(5)) for (const f of ['[]', '()', '[)']) for (const a of range(4)) for (const b of range(4)) if (a !== b && a !== x && b !== x && (f === '[)' || a < b)) T1.push([x, f, a, b]);
const phrase = ([x, f, a, b], oui) => `$${p[x]} ${oui ? '\\in' : '\\notin'} ${FORMES[f].t(p[a], p[b])}$`;
const v = pick(['[]', '[)', '()', '[)']), oui = pick([true, false]), bon = pick(T1.filter((t) => t[1] === v && dans(...t) === oui && (v === '()' || t[0] < 4)));
const faux = cherche(() => tire(T1, 3).map((t) => [t, !dans(...t)]), (l) => new Set(l.map(([t]) => t[1])).size >= 2 && l.filter(([t]) => t[0] === 4).length < 2 && l.some(([, s]) => s !== oui) && !l.some(([t]) => t.join() === bon.join()));
const mes = ([x, f, a, b], dit) => (x === 4 ? `$${ext}$ n'est pas sur la droite tracée. Le symbole $\\in$ veut dire « appartient à ».`
: f === '()' ? `Une droite ne s'arrête pas : $${p[x]}$ est aussi sur la droite qui passe par $${p[a]}$ et $${p[b]}$.`
: f === '[]' ? `Le segment s'arrête en $${p[a]}$ et en $${p[b]}$. ${dit ? `Le point $${p[x]}$ est en dehors.` : `Le point $${p[x]}$ est entre les deux.`}`
: `Cette demi-droite commence en $${p[a]}$ et va du côté de $${p[b]}$. ${dit ? `Le point $${p[x]}$ est de l'autre côté.` : `Suis-la avec le doigt : passe-t-elle par $${p[x]}$ ?`}`);
const [x, f, a, b] = bon;
const pourquoi = x === 4 ? `Le point $${ext}$ n'est pas sur la droite tracée` : f === '()' ? `La droite passe par $${p[a]}$ et $${p[b]}$, et ne s'arrête pas : $${p[x]}$ est dessus` : f === '[]' ? `Le segment s'arrête en $${p[a]}$ et en $${p[b]}$, et $${p[x]}$ ${oui ? 'est entre les deux' : 'n\'est pas entre les deux'}` : `La demi-droite commence en $${p[a]}$ et va du côté de $${p[b]}$ : ${oui ? `elle passe par $${p[x]}$` : `elle ne passe pas par $${p[x]}$`}`;
return qcm({
title: 'Avec le bon symbole', skill: 'Utiliser les symboles d\'appartenance',
statement: `${fig(`Points placés sur une droite, de gauche à droite : ${p.slice(0, 4).join(', ')}. Le point ${ext} n'est pas sur la droite.`, L(-34, 0, 268, 0, { c: C.bleu }) + X.map((u, i) => point([u, 0]) + N(u, haut > 0 ? 23 : -12, p[i])).join('') + point([au, -38 * haut]) + N(au + 16, -38 * haut + 5, ext))}Quelle phrase est **vraie** ?`,
bon: phrase(bon, oui), faux: faux.map(([t, s]) => [phrase(t, s), mes(t, s)]),
hint1: 'Le symbole $\\in$ se lit « appartient à ». Le symbole $\\notin$ se lit « n\'appartient pas à ».', hint2: 'Pour chaque phrase, repasse avec le doigt la figure nommée : segment, demi-droite ou droite. Passe-t-elle par le point ?',
solution: `${pourquoi}. Donc ${phrase(bon, oui)}.`
});
}
],
2: [
() => {
const [P, Q, M] = pts(3), a = rnd(3, 12), b = cherche(() => rnd(2, 2 * a - 1), (x) => x !== a), c = rnd(3, 9);
const V = [
[`$${M} \\in [${P}${Q}]$ et $${M}${P} = ${M}${Q}$.`, 'Le point est sur le segment, et à la même distance des extrémités : c\'est la définition du milieu.'],
[`$${M} \\in [${P}${Q}]$, $${P}${Q} = ${2 * a}$ cm et $${P}${M} = ${a}$ cm.`, `Le deuxième morceau mesure $${2 * a} - ${a} = ${a}$ cm : les deux morceaux sont égaux.`],
[`$[${P}${Q}]$ est un diamètre d'un cercle de centre $${M}$.`, 'Le centre est sur le diamètre, et à la même distance de ses deux extrémités.']];
const F = [
[`$${M}${P} = ${M}${Q} = ${c}$ cm.`, `Le point est à la même distance de $${P}$ et de $${Q}$, mais il n'est peut-être pas sur le segment.`],
[`$${P}$ et $${Q}$ sont sur un cercle de centre $${M}$.`, 'Le centre est à la même distance des deux points, mais il n\'est peut-être pas sur le segment.'],
[`$${M} \\in [${P}${Q}]$, $${P}${Q} = ${2 * a}$ cm et $${P}${M} = ${b}$ cm.`, `Le deuxième morceau mesure $${2 * a} - ${b} = ${2 * a - b}$ cm : les morceaux ne sont pas égaux.`],
[`$${M} \\in (${P}${Q})$, $${P}${Q} = ${2 * a}$ cm et $${P}${M} = ${a}$ cm.`, `Le point est sur la droite, mais il peut être de l'autre côté de $${P}$, en dehors du segment.`],
[`Les points $${P}$, $${M}$ et $${Q}$ sont alignés dans cet ordre.`, 'Le point est bien sur le segment, mais on ne sait rien des distances.']];
const v = rnd(1, 2), k = pick([0, 1]);
return multi({
titre: 'Est-ce vraiment le milieu ?', competence: 'Utiliser la définition du milieu',
sujet: `Dans chaque cas, on donne une ou plusieurs informations sur les points $${P}$, $${Q}$ et $${M}$.`, question: `Quels cas permettent d'affirmer que $${M}$ est le milieu de $[${P}${Q}]$ ?`,
propositions: melange(tire(V, v).map(([t, p]) => ({ t, v: true, p })).concat(tire(F.filter((_, i) => i !== k), 4 - v).map(([t, p]) => ({ t, v: false, p })))),
indice: 'Le milieu doit respecter deux conditions. Lesquelles ?', indice2: 'Il faut être sur le segment, et à la même distance des deux extrémités. Fais un petit schéma pour chaque cas.'
});
},
() => {
const [P, Q, M] = pts(3), inv = rnd(0, 2) === 0, a = rnd(1, 6), l = cherche(() => rnd(3, 10), (x) => a + x <= 13 && x !== a && x !== 2 * a && (!inv || (x % 2 === 0 && x > 3))), b = a + l, m = a + l / 2, u = 24;
const reg = (g, x, c) => point([g * u, -16], c) + N(g * u, -27, x, c), F = fig(`Règle graduée de 0 à 13 cm. ${P} est en face de la graduation ${a}. ${inv ? `${M}` : `${Q}`} est en face de la graduation ${inv ? m : b}.`,
rect(-8, 0, 13 * u + 16, 38, { w: 1.6 }) + range(27).map((i) => L(i * u / 2, 0, i * u / 2, i % 2 ? 7 : 12, { w: 1.2 })).join('') + range(14).map((i) => T(i * u, 28, i, { t: 12 })).join('') + L(a * u, -16, (inv ? m : b) * u, -16, { c: C.bleu, w: 2.6 }) + reg(a, P) + reg(inv ? m : b, inv ? M : Q));
return exo({
title: 'Le milieu lu sur une règle', skill: 'Placer un milieu sur une règle graduée',
statement: inv ? `${F}Le point $${M}$ est le milieu du segment $[${P}${Q}]$, mais $${Q}$ a été effacé. En face de quelle graduation était $${Q}$ ?` : `${F}En face de quelle graduation doit-on placer le milieu $${M}$ du segment $[${P}${Q}]$ ?`,
answer: rep(inv ? b : m),
hint1: 'Le segment ne commence pas en face de zéro : calcule d\'abord une longueur.', hint2: inv ? `$${P}${M} = ${m} - ${a} = ${m - a}$ cm. Quelle est la longueur $${M}${Q}$ ?` : `$${P}${Q} = ${b} - ${a} = ${l}$ cm. Prends la moitié, puis pars de $${P}$.`,
solution: inv ? `$${P}${M} = ${m} - ${a} = ${m - a}$ cm.\n\n$${M}$ est le milieu, donc $${M}${Q} = ${m - a}$ cm aussi. On part de $${M}$ : $${m} + ${m - a} = ${b}$.\n\n$${Q}$ était en face de la graduation $${b}$.` : `$${P}${Q} = ${b} - ${a} = ${l}$ cm, et la moitié est $${nb(l / 2)}$ cm.\n\nOn part de $${P}$ : $${a} + ${nb(l / 2)} = ${nb(m)}$.\n\nLe milieu est en face de la graduation $${nb(m)}$.`,
fautes: inv ? [{ a: String(m - a), m: `C'est la longueur $${P}${M}$. Il faut maintenant avancer sur la règle, à partir du milieu.` }, { a: String(l), m: `C'est la longueur $${P}${Q}$. On demande une graduation, et $${P}$ n'est pas en face de zéro.` }, { a: String(2 * m), m: `Tu as doublé la graduation de $${M}$. C'est la distance entre $${P}$ et $${M}$ qu'il faut reporter.` }]
: [{ a: rep(l / 2), m: `C'est la moitié de la longueur. Pour trouver la graduation, pars de $${P}$, qui n'est pas en face de zéro.` }, { a: rep(b / 2), m: `Tu as pris la moitié de la graduation de $${Q}$. Le segment ne commence pas à zéro : calcule d'abord sa longueur.` }, { a: String(l), m: 'C\'est la longueur du segment. On demande la graduation du milieu.' }]
});
},
() => {
const r = rnd(3, 8), k = rnd(0, 2), diam = rnd(0, 2) > 0, noms = pts(6).sort(), D = cherche(() => {
const e = rnd(1, 2), i = rnd(1, 3);
return melange([...range(e).map(() => r), ...range(i).map(() => r - rnd(1, 9) / 10 - rnd(0, 1)), ...range(6 - e - i).map(() => r + rnd(1, 9) / 10 + rnd(0, 2))]).map((x) => Math.round(x * 10) / 10);
}, (l) => new Set(l).size >= 5);
if (diam && r < 6 && (k !== 1 || D.filter((x) => x === r).length > 1)) D[D.findIndex((x) => x > r)] = 2 * r;
const di = D.filter((x) => x < r).length, su = D.filter((x) => x === r).length, ex = 6 - di - su, R = [di + su, su, ex][k];
const ou = ['dans le **disque**', 'sur le **cercle**', '**à l\'extérieur** du disque'][k], base = diam ? `Un cercle de centre $O$ a pour diamètre $${2 * r}$ cm.` : `Un cercle de centre $O$ a pour rayon $${r}$ cm.`;
return exo({
title: 'Compter les points d\'un disque', skill: 'Voir un cercle et un disque comme des ensembles de points',
statement: `${base} On a mesuré la distance de six points au centre $O$.${tableau([['Point', 'Distance à $O$, en cm'], ...noms.map((x, i) => [`$${x}$`, `$${nb(D[i])}$`])])}Combien de ces points sont ${ou} ?`, answer: String(R),
hint1: diam ? 'Avant de comparer, quelle longueur faut-il calculer ?' : 'Compare chaque distance au rayon.', hint2: ['Le disque est formé des points dont la distance au centre est inférieure ou égale au rayon.', 'Le cercle est formé des points dont la distance au centre est exactement égale au rayon.', 'À l\'extérieur, la distance au centre est plus grande que le rayon.'][k],
solution: `${diam ? `Le rayon est $${2 * r} \\div 2 = ${r}$ cm. ` : ''}On compare chaque distance à $${r}$ cm.\n\n• Plus petite que $${r}$ cm : $${di}$ ${pl(di, 'point')}, à l'intérieur du cercle.\n• Égale à $${r}$ cm : $${su}$ ${pl(su, 'point')}, sur le cercle.\n• Plus grande que $${r}$ cm : $${ex}$ ${pl(ex, 'point')}, à l'extérieur du disque.\n\n${k ? '' : `Le disque contient aussi les points du cercle : $${di} + ${su} = ${R}$. `}La réponse est donc $${R}$.`,
fautes: [...(k === 0 ? [{ a: String(di), m: 'As-tu compté les points situés exactement sur le cercle ? Ils sont aussi dans le disque.' }] : k === 2 ? [{ a: String(ex + su), m: 'As-tu compté les points situés exactement sur le cercle ? Ils sont encore dans le disque.' }] : []),
{ a: range(7).filter((x) => x !== R && !(k === 0 && x === di) && !(k === 2 && x === ex + su)).map(String), m: `${diam ? 'Commence par calculer le rayon. ' : ''}Compare le rayon à chaque distance, ligne par ligne : plus petite, égale ou plus grande.` }]
});
}
],
3: [
() => {
const r = rnd(5, 10) / 2, k = rnd(0, 1), [m, n] = cherche(() => [rnd(3, 6), rnd(2, 4)], ([x, y]) => x > y && (k ? y > 2 : x !== 4)), W = 2 * r * m, H = 2 * r * n, u = Math.min(46, 250 / m), quoi = pick(['biscuits ronds', 'petits pots ronds', 'boîtes rondes', 'savons ronds']);
return exo({
title: 'Des cercles rangés dans un rectangle', skill: 'Utiliser le rayon et le diamètre dans une figure composée',
statement: `Des ${quoi} identiques remplissent un carton rectangulaire. On les voit de dessus.${fig(`Rectangle de longueur ${txt(W)} cm qui contient ${n} rangées de ${m} cercles identiques. Les cercles touchent leurs voisins et les bords.`, rect(0, 0, m * u, n * u, { w: 2.4 }) + range(m * n).map((i) => cercle((i % m + 0.5) * u, (Math.floor(i / m) + 0.5) * u, u / 2, { fond: C.orange, f: 0.2, w: 1.5 })).join('') + fleche([m * u / 2, n * u + 14], [m * u, n * u + 14], { w: 1.4 }) + fleche([m * u / 2, n * u + 14], [0, n * u + 14], { w: 1.4 }) + T(m * u / 2, n * u + 34, `${txt(W)} cm`))}Les cercles se touchent et touchent les bords. La longueur du carton est $${nb(W)}$ cm. ${k ? 'Quelle est sa **largeur**, en cm ?' : 'Quel est le **rayon** d\'un cercle, en cm ?'}`,
answer: rep(k ? H : r),
hint1: 'Combien de cercles sont alignés sur la longueur du carton ?', hint2: `La longueur contient $${m}$ diamètres. Calcule un diamètre.`,
solution: `Sur la longueur, il y a $${m}$ cercles côte à côte, donc $${m}$ diamètres. Un diamètre mesure $${nb(W)} \\div ${m} = ${nb(2 * r)}$ cm.\n\n${k ? `Sur la largeur, il y a $${n}$ diamètres : $${n} \\times ${nb(2 * r)} = ${nb(H)}$ cm. La largeur du carton est $${nb(H)}$ cm.` : `Le rayon est la moitié du diamètre : $${nb(2 * r)} \\div 2 = ${nb(r)}$ cm.`}`,
fautes: k ? [{ a: rep(2 * r), m: 'C\'est le diamètre d\'un seul cercle. Combien de cercles y a-t-il sur la largeur ?' }, { a: rep(n * r), m: 'Tu as compté un seul rayon par cercle. Chaque cercle occupe un diamètre.' }, { a: rep(Math.round(W / n * 100) / 100), m: `Tu as divisé la longueur par $${n}$. Sur la longueur, il y a $${m}$ cercles : calcule d'abord un diamètre.` }]
: [{ a: rep(2 * r), m: 'C\'est le diamètre d\'un cercle, d\'un bord à l\'autre. On demande le rayon.' }, { a: rep(4 * r), m: 'Tu as multiplié le diamètre par $2$. Le rayon est plus court que le diamètre.' }, { a: rep(Math.round(W / 2 * 100) / 100), m: 'C\'est la moitié de la longueur du carton. Cherche d\'abord la place que prend un seul cercle.' }]
});
},
() => {
const [P, Q, M, R] = pts(4), l = 2 * rnd(3, 6), r = rnd(3, 6), s = r + pick([-1, 1]), X = pick([
['On veut construire un cercle à partir d\'un de ses diamètres, puis une corde.', [`Tracer un segment $[${P}${Q}]$ de $${l}$ cm.`, `Placer le milieu $${M}$ de $[${P}${Q}]$.`, `Tracer le cercle de centre $${M}$ qui passe par $${P}$.`, `Placer un point $${R}$ sur ce cercle, ailleurs qu'en $${P}$ et en $${Q}$.`, `Tracer la corde $[${P}${R}]$.`], `Le rayon du cercle est la moitié de $${P}${Q}$, soit $${l / 2}$ cm.`],
['On veut construire un triangle dont on connaît les trois côtés, puis marquer un milieu.', [`Tracer un segment $[${P}${Q}]$ de $${r + s - 2}$ cm.`, `Tracer le cercle de centre $${P}$ et de rayon $${r}$ cm, puis le cercle de centre $${Q}$ et de rayon $${s}$ cm.`, `Nommer $${R}$ un des deux points communs à ces cercles.`, `Tracer les segments $[${P}${R}]$ et $[${Q}${R}]$.`, `Placer le milieu $${M}$ du côté $[${P}${R}]$ de ce triangle.`], `Le point $${R}$ est sur les deux cercles : $${P}${R} = ${r}$ cm et $${Q}${R} = ${s}$ cm.`],
['On veut construire deux droites parallèles à l\'aide d\'un cercle.', [`Tracer une droite $(d)$ et placer un point $${P}$ en dehors de cette droite.`, `Tracer la perpendiculaire à $(d)$ qui passe par $${P}$. Elle coupe $(d)$ en $${Q}$.`, `Tracer le cercle de centre $${P}$ qui passe par $${Q}$.`, `Nommer $${R}$ l'autre point commun à ce cercle et à la droite $(${P}${Q})$.`, `Tracer la perpendiculaire à $(${P}${Q})$ qui passe par $${R}$.`], `Les deux droites sont perpendiculaires à $(${P}${Q})$ : elles sont donc parallèles entre elles.`],
['On veut construire deux cercles dont l\'un passe par le centre de l\'autre.', [`Tracer un cercle de centre $${P}$ et de rayon $${r}$ cm.`, `Tracer un diamètre de ce cercle. Le nommer $[${Q}${R}]$.`, `Tracer le cercle de centre $${Q}$ qui passe par $${P}$.`, `Nommer $${M}$ un des deux points communs aux deux cercles.`, `Tracer le triangle $${P}${Q}${M}$.`], `Les trois côtés du triangle $${P}${Q}${M}$ sont des rayons : ils mesurent tous $${r}$ cm.`]]);
return ordre({
titre: 'Remettre une construction dans l\'ordre', competence: 'Comprendre un programme de construction', sujet: X[0], etapes: X[1], retenir: X[2],
indice: 'Un point ou un cercle ne peut servir qu\'après avoir été tracé. Quelle étape n\'a besoin de rien ?', redaction: true
});
},
() => {
const [P, Q] = pts(2), [r, s] = cherche(() => [rnd(3, 6), rnd(3, 6)], ([x, y]) => x !== y), d = r + s - pick([2, 2.5]), k = rnd(0, 2), u = 290 / (r + s + d), h = pick([1, -1]);
const F = (a, b, c, e) => `à ${a} de $${b}$ cm de $${P}$ et à ${c} de $${e}$ cm de $${Q}$`, Z = [F('moins', r, 'moins', s), F('moins', r, 'plus', s), F('plus', r, 'moins', s)], ech = [F('moins', s, 'moins', r), F('moins', s, 'plus', r), F('plus', s, 'moins', r)][k];
const m = ['Avec deux fois « moins de », la zone serait la partie commune aux deux disques.', `« Plus de » signifie : à l'extérieur du cercle. Cette zone serait dans le disque de centre $${P}$, en dehors de l'autre.`, `« Plus de » signifie : à l'extérieur du cercle. Cette zone serait dans le disque de centre $${Q}$, en dehors de l'autre.`];
const rayon = (x, R, c, sg) => { const a = [-sg * 0.8 * R * u, h * 0.6 * R * u]; return L(x, 0, x + a[0], a[1], { c, d: '5 4', w: 1.6 }) + T(x + a[0] * 0.55 + sg * -2, a[1] * 0.55 + (h > 0 ? 20 : -11), `${R} cm`, { t: 13, h: 1 }); };
return qcm({
title: 'Décrire une zone coloriée', skill: 'Traduire une zone du plan avec des distances',
statement: `${fig(`Cercle de centre ${P} et de rayon ${r} cm, cercle de centre ${Q} et de rayon ${s} cm. Ils se coupent. La zone coloriée est ${['à l\'intérieur des deux cercles', `à l'intérieur du cercle de centre ${P} et à l'extérieur de l'autre`, `à l'intérieur du cercle de centre ${Q} et à l'extérieur de l'autre`][k]}.`, polygone(zone(k, d * u, r * u, s * u), { fond: C.violet, f: 0.35, w: 0 }) + cercle(0, 0, r * u, { c: C.bleu }) + cercle(d * u, 0, s * u, { c: C.rouge }) + rayon(0, r, C.bleu, 1) + rayon(d * u, s, C.rouge, -1) + point([0, 0]) + point([d * u, 0]) + N(0, h > 0 ? -10 : 21, P) + N(d * u, h > 0 ? -10 : 21, Q))}Où sont les points de la zone coloriée, sans compter ceux des cercles ?`,
bon: Z[k], faux: melange([0, 1, 2].filter((i) => i !== k).map((i) => [Z[i], m[i]]).concat([(k === 0 || (k === 1) === (s < r)) && rnd(0, 2) ? [ech, `Regarde bien les rayons : lequel des deux cercles a pour centre $${P}$ ?`] : [F('plus', r, 'plus', s), 'Avec deux fois « plus de », la zone serait en dehors des deux cercles.']])),
hint1: 'La zone est-elle à l\'intérieur ou à l\'extérieur du premier cercle ? Et du deuxième ?', hint2: '« À moins de » : à l\'intérieur du cercle. « À plus de » : à l\'extérieur.',
solution: `La zone est à ${k === 2 ? 'l\'extérieur' : 'l\'intérieur'} du cercle de centre $${P}$ et de rayon $${r}$ cm : ses points sont à ${k === 2 ? 'plus' : 'moins'} de $${r}$ cm de $${P}$.\n\nElle est à ${k === 1 ? 'l\'extérieur' : 'l\'intérieur'} du cercle de centre $${Q}$ et de rayon $${s}$ cm : ses points sont à ${k === 1 ? 'plus' : 'moins'} de $${s}$ cm de $${Q}$.`
});
},
() => {
const deux = pick([true, false]), [r, s, d] = cherche(() => [rnd(8, 16), rnd(8, 16), rnd(18, 36)], ([x, y, z]) => x !== y && x < z && y < z && (deux ? x + y - z : z - x - y) >= 2 && (deux ? x + y - z : z - x - y) <= 9 && new Set([Math.abs(x + y - z), Math.abs(x - y), z - x, z - y, x, y]).size === 6), R = Math.abs(r + s - d), [P, Q] = pts(2), u = 250 / d;
const sch = fig(`Schéma de l'allée, de ${P} à ${Q} : ${d} m. Une première bande part de ${P} et mesure ${r} m. Une deuxième bande part de ${Q} et mesure ${s} m.`, L(0, 0, 250, 0) + rect(0, -24, r * u, 13, { fond: C.bleu, f: 0.4, w: 1 }) + rect(250 - s * u, 11, s * u, 13, { fond: C.orange, f: 0.4, w: 1 }) + point([0, 0]) + point([250, 0]) + N(-13, 5, P) + N(264, 5, Q) + T(r * u / 2, -30, `${r} m`, { t: 13, c: C.bleu }) + T(250 - s * u / 2, 40, `${s} m`, { t: 13, c: C.orange }));
return exo({
title: 'Deux lampadaires', skill: 'Résoudre un problème avec des distances à un point',
statement: `Deux lampadaires, $${P}$ et $${Q}$, sont au bord d'une allée droite, à $${d}$ m l'un de l'autre. Le premier éclaire le sol jusqu'à $${r}$ m de $${P}$. Le deuxième éclaire jusqu'à $${s}$ m de $${Q}$.\n\nEntre $${P}$ et $${Q}$, quelle longueur d'allée est éclairée ${deux ? 'par **les deux** lampadaires à la fois' : 'par **aucun** des deux lampadaires'}, en mètres ?`, answer: String(R),
hint1: `Trace un segment pour l'allée. Colorie la partie éclairée depuis $${P}$, puis celle éclairée depuis $${Q}$.`, hint2: `Le deuxième lampadaire éclaire à partir de $${d} - ${s} = ${d - s}$ m de $${P}$.`,
solution: `${sch}Le premier lampadaire éclaire de $0$ à $${r}$ m de $${P}$. Le deuxième éclaire à partir de $${d} - ${s} = ${d - s}$ m de $${P}$.\n\n${deux ? `La partie commune va de $${d - s}$ m à $${r}$ m : elle mesure $${r} - ${d - s} = ${R}$ m.` : `La partie sombre va de $${r}$ m à $${d - s}$ m : elle mesure $${d - s} - ${r} = ${R}$ m.`}`,
fautes: [{ a: String(r + s), m: 'Tu as additionné les deux longueurs éclairées. Compare ce total avec la distance entre les lampadaires.' }, { a: [String(d - r), String(d - s)], m: 'Tu as utilisé un seul lampadaire. Place aussi sur ton schéma la partie éclairée par l\'autre.' }, { a: String(Math.abs(r - s)), m: 'Tu as soustrait les deux longueurs éclairées. Elles ne partent pas du même point : fais un schéma.' }]
});
}
],
4: [
() => {
const [P, Q, S] = pts(3), M = [P, Q, S], ray = tire([60, 65, 70, 75, 80], 3), z = huit(ray), ordreN = melange(range(8)), k = rnd(1, 7), num = (z0) => ordreN.indexOf(z0) + 1, c = [C.bleu, C.rouge, C.vert];
const mot = (b) => (b ? 'à moins de' : 'à plus de'), bit = (x, i) => Boolean(x >> i & 1), l = melange([0, 1, 2]);
const dit = ordreN.map((x, i) => { const d = [0, 1, 2].filter((j) => bit(x, j)).map((j) => M[j]); return `Point ${i + 1} : ${d.length ? `dans ${d.length > 1 ? 'les cercles' : 'le cercle'} ${d.join(', ')}` : 'en dehors des trois cercles'}.`; }).join(' ');
return exo({
title: 'Une balise et trois indices', skill: 'Croiser plusieurs informations sur des distances',
statement: `Sur ce plan de course d'orientation, les cercles ont pour centres trois bornes : rayon $${ray[0]}$ m pour $${P}$, $${ray[1]}$ m pour $${Q}$ et $${ray[2]}$ m pour $${S}$.${fig(`Trois cercles de centres ${P}, ${Q} et ${S}, qui se coupent, et huit points numérotés. ${dit}`, CENTRES.map(([x, y], i) => cercle(x, y, ray[i], { c: c[i] }) + point([x, y], c[i]) + N(NOMS[i][0], NOMS[i][1] + 5, M[i], c[i])).join('') + ordreN.map((x, i) => cercle(z[x][0], z[x][1], 9.5, { fond: C.gris, f: 0.2, w: 1.3 }) + T(z[x][0], z[x][1] + 5, i + 1, { t: 13 })).join(''))}La balise est :\n\n${l.map((i) => `- ${mot(bit(k, i))} $${ray[i]}$ m de $${M[i]}$`).join(' ;\n')}.\n\nQuel est le numéro du point où se trouve la balise ?`, answer: String(num(k)),
hint1: '« À moins de » : à l\'intérieur du cercle. « À plus de » : à l\'extérieur.', hint2: `Commence par un seul indice, celui de la borne $${M[l[0]]}$, et barre tous les points qui ne conviennent pas.`,
solution: `On traduit chaque indice :\n\n${l.map((i) => `- ${mot(bit(k, i))} $${ray[i]}$ m de $${M[i]}$ : ${bit(k, i) ? 'à l\'intérieur' : 'à l\'extérieur'} du cercle de centre $${M[i]}$`).join(' ;\n')}.\n\nUn seul point respecte les trois indices : le point $${num(k)}$.`,
fautes: range(8).filter((x) => x !== k).map((x) => { const i = l.find((j) => bit(x, j) !== bit(k, j)); return { a: String(num(x)), m: `Ce point ne respecte pas l'indice de la borne $${M[i]}$ : il est ${bit(x, i) ? 'à l\'intérieur' : 'à l\'extérieur'} de son cercle.` }; })
});
},
() => {
const p = pts(4), val = (a, b, c) => [a + b + c, Math.abs(a + b - c), Math.abs(Math.abs(a - b) + c), Math.abs(Math.abs(a - b) - c)], [a, b, c] = cherche(() => [rnd(2, 16), rnd(2, 16), rnd(2, 16)], (t) => { const v = val(...t); return new Set(t).size === 3 && new Set([...v, Math.abs(t[0] - t[1])]).size === 5 && Math.min(...v) > 1 && !t.includes(Math.min(...v)); }), v = val(a, b, c), R = Math.min(...v), e = Math.abs(a - b);
const seg = (i, j) => `${p[i]}${p[j]}`;
return exo({
title: 'Points alignés, ordre inconnu', skill: 'Étudier tous les cas d\'une figure',
statement: `Quatre points $${p[0]}$, $${p[1]}$, $${p[2]}$ et $${p[3]}$ sont alignés, mais on ne sait pas dans quel ordre. On sait que $${seg(0, 1)} = ${a}$ cm, $${seg(1, 2)} = ${b}$ cm et $${seg(2, 3)} = ${c}$ cm.\n\nQuelle est la **plus petite** valeur possible de la distance $${seg(0, 3)}$, en cm ?`, answer: String(R),
hint1: `Place $${p[0]}$ et $${p[1]}$. De quels côtés de $${p[1]}$ peut-on placer $${p[2]}$ ?`, hint2: `La distance $${seg(0, 2)}$ vaut $${a + b}$ cm ou $${e}$ cm. Pour chaque cas, place $${p[3]}$ d'un côté de $${p[2]}$, puis de l'autre.`,
solution: `Le point $${p[2]}$ peut être d'un côté ou de l'autre de $${p[1]}$ : $${seg(0, 2)} = ${a} + ${b} = ${a + b}$ cm, ou $${seg(0, 2)} = ${Math.max(a, b)} - ${Math.min(a, b)} = ${e}$ cm.\n\nEnsuite, $${p[3]}$ est à $${c}$ cm de $${p[2]}$, d'un côté ou de l'autre :\n\n• si $${seg(0, 2)} = ${a + b}$ cm, alors $${seg(0, 3)}$ vaut $${v[0]}$ cm ou $${v[1]}$ cm ;\n• si $${seg(0, 2)} = ${e}$ cm, alors $${seg(0, 3)}$ vaut $${v[2]}$ cm ou $${v[3]}$ cm.\n\nLa plus petite valeur possible est $${R}$ cm.`,
fautes: [{ a: String(v[0]), m: 'C\'est la distance quand les points se suivent dans l\'ordre de l\'énoncé. C\'est la plus grande valeur possible.' }, { a: v.slice(1).filter((x) => x !== R).map(String), m: 'Cette distance est possible, mais ce n\'est pas la plus petite. As-tu essayé tous les ordres ?' }, { a: '0', m: 'Pour obtenir zéro, le dernier point devrait revenir exactement sur le premier. Vérifie avec les trois longueurs.' }, { a: String(e), m: `C'est une valeur possible de $${seg(0, 2)}$. Il reste à placer $${p[3]}$.` }]
});
},
() => {
const sans = pick([true, false]), n = sans ? pick([6, 8, 10]) : rnd(5, 12), tot = n * (n - 1) / 2, R = sans ? tot - n / 2 : tot, t0 = rnd(0, 40) / 100, P = range(n).map((i) => [66 * Math.cos(2 * Math.PI * i / n + t0), 66 * Math.sin(2 * Math.PI * i / n + t0)]), un = prenom();
return exo({
title: 'Compter les guirlandes', skill: 'Dénombrer des cordes avec méthode',
statement: `Autour d'une piste ronde, $${n}$ poteaux sont régulièrement espacés sur un cercle.${fig(`Cercle avec ${n} points régulièrement espacés. Son centre est marqué.`, cercle(0, 0, 66, { c: C.gris, w: 1.6 }) + P.map((x) => point(x, C.bleu)).join('') + point([0, 0], C.gris))}${un.nom} veut tendre une guirlande bien droite entre deux poteaux, pour **toutes** les paires de poteaux${sans ? ', sauf quand la guirlande passerait par le centre de la piste' : ''}. Combien faut-il de guirlandes ?`, answer: String(R),
hint1: `Combien de guirlandes partent d'un seul poteau ? Attention à ne pas compter deux fois la même.`, hint2: `Un poteau peut être relié aux $${n - 1}$ autres${sans ? ', mais l\'un d\'eux est juste en face : la guirlande passerait par le centre' : ''}.`,
solution: sans ? `De chaque poteau partent $${n - 2}$ guirlandes : on enlève le poteau lui-même et celui d'en face.\n\n$${n} \\times ${n - 2} = ${n * (n - 2)}$, mais chaque guirlande est comptée deux fois, une fois par extrémité.\n\n$${n * (n - 2)} \\div 2 = ${R}$ : il faut $${R}$ guirlandes.` : `De chaque poteau partent $${n - 1}$ guirlandes, une vers chacun des autres.\n\n$${n} \\times ${n - 1} = ${n * (n - 1)}$, mais chaque guirlande est comptée deux fois, une fois par extrémité.\n\n$${n * (n - 1)} \\div 2 = ${R}$ : il faut $${R}$ guirlandes.`,
fautes: [{ a: String(sans ? n * (n - 2) : n * (n - 1)), m: 'Chaque guirlande a deux extrémités : dans ce compte, elle apparaît deux fois.' }, ...(sans ? [{ a: String(tot), m: 'Tu as aussi compté les guirlandes qui passent par le centre. Relis l\'énoncé.' }, { a: String(n * (n - 1)), m: 'Chaque guirlande apparaît deux fois dans ce compte, et certaines passent par le centre.' }] : []), { a: String(n), m: 'C\'est le nombre de poteaux, ou de guirlandes qui font le tour. Il y a aussi celles qui traversent la piste.' }, { a: [String(n - 1), String(n - 2)], m: 'C\'est ce qu\'on compte à partir d\'un seul poteau. Pense à tous les autres.' }]
});
},
() => {
const [P, Q, S] = pts(3), [a, b, c] = cherche(() => [rnd(2, 9), rnd(2, 9), rnd(2, 9)], (t) => new Set(t).size === 3 && Math.max(...t) <= 3 * Math.min(...t) && ![t[0] + t[1], t[0] + t[2]].some((x) => t.includes(x / 2))), pq = a + b, qs = b + c, ps = a + c, per = pq + qs + ps;
const x = (pq * pq + ps * ps - qs * qs) / (2 * pq), y = Math.sqrt(ps * ps - x * x), u = Math.min(230 / (Math.max(pq + b, x + c) + Math.max(a, c - x)), 200 / (Math.max(a, b) + y + c)), Z = [[0, 0], [pq * u, 0], [x * u, -y * u]], g = [(Z[0][0] + Z[1][0] + Z[2][0]) / 3, -y * u / 3];
const nm = (A, s) => { const d = Math.hypot(A[0] - g[0], A[1] - g[1]); return point(A) + N(A[0] + (A[0] - g[0]) * 14 / d, A[1] + (A[1] - g[1]) * 14 / d + 5, s); };
return exo({
title: 'Trois cercles qui se touchent', skill: 'Utiliser l\'égalité des rayons dans un problème',
statement: `Trois cercles de centres $${P}$, $${Q}$ et $${S}$ se touchent deux à deux. Chaque point de contact est sur un côté du triangle $${P}${Q}${S}$.${fig(`Trois cercles de centres ${P}, ${Q} et ${S} qui se touchent deux à deux, et le triangle ${P}${Q}${S}. ${P}${Q} = ${pq} cm, ${Q}${S} = ${qs} cm et ${P}${S} = ${ps} cm.`, [a, b, c].map((r, i) => cercle(...Z[i], r * u, { c: i ? C.gris : C.bleu, fond: i ? undefined : C.bleu, f: 0.15 })).join('') + polygone(Z, { w: 1.8 }) + nm(Z[0], P) + nm(Z[1], Q) + nm(Z[2], S))}On sait que $${P}${Q} = ${pq}$ cm, $${Q}${S} = ${qs}$ cm et $${P}${S} = ${ps}$ cm. Quel est le rayon du cercle de centre $${P}$, en cm ?`, answer: String(a),
hint1: 'Chaque côté du triangle est formé de deux rayons. Lesquels ?', hint2: `Dans le périmètre du triangle, chaque rayon est compté deux fois. Ce périmètre mesure $${per}$ cm.`,
solution: `Le périmètre du triangle est $${pq} + ${qs} + ${ps} = ${per}$ cm. Chaque rayon y est compté deux fois.\n\nLa somme des trois rayons est donc $${per} \\div 2 = ${per / 2}$ cm.\n\nLe côté $[${Q}${S}]$ est formé des rayons des deux autres cercles : $${qs}$ cm. Il reste $${per / 2} - ${qs} = ${a}$ cm pour le cercle de centre $${P}$.\n\nOn vérifie : les rayons $${a}$, $${b}$ et $${c}$ cm donnent bien $${a} + ${b} = ${pq}$, $${b} + ${c} = ${qs}$ et $${a} + ${c} = ${ps}$.`,
fautes: [{ a: [String(b), String(c)], m: `C'est le rayon d'un autre cercle. Relis le nom du centre dans la question.` }, { a: String(per / 2), m: 'C\'est la somme des trois rayons. Il reste à retirer les deux autres.' }, { a: [rep(pq / 2), rep(ps / 2)], m: 'Tu as partagé un côté en deux parts égales. Les cercles n\'ont pas le même rayon : le point de contact n\'est pas le milieu.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G1"] = "19e2f1";
