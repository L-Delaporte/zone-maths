// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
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
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M1'];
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
erreur_6M1() {
const m = rnd(2, 6), c = rnd(3, 9) * 10;
const P = 2 * (m * 100 + c);
const cas = rnd(1, 3);
if (cas === 2) {
const A = m * 100 * c, mil = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
return {
type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 2,
lignes: [{ t: `$${m}$ m $= ${m * 100}$ cm`, c: `${m * 100} = ${m * 100}` }, { t: `Pour trouver le périmètre, on calcule $${m * 100} \\times ${c}$.`, c: `${A} = ${P}` }, { t: `Le périmètre est donc $${mil(A)}$ cm.`, c: `${A} = ${P}` }],
pourquoi: 'Longueur $\\times$ largeur, c\'est le calcul de l\'aire. Le périmètre est la longueur du tour : on additionne les quatre côtés.',
correction: `$${m * 100} + ${c} = ${m * 100 + c}$, puis $2 \\times ${m * 100 + c} = ${mil(P)}$ cm.`,
demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
indice: 'Dessine le rectangle et repasse tout son contour.', indice2: 'Quelle opération donne la longueur totale de ce tour ?'
};
}
if (cas === 1) {
return {
type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 1,
lignes: [{ t: `$${m}$ m $= ${m * 10}$ cm`, c: `${m * 100} = ${m * 10}` }, `$${m * 10} + ${c} = ${m * 10 + c}$`, { t: `Le périmètre est $2 \\times ${m * 10 + c} = ${2 * (m * 10 + c)}$ cm.`, c: `${2 * (m * 10 + c)} = ${P}` }],
pourquoi: `Dans un mètre, il y a $100$ centimètres : $${m}$ m $= ${m * 100}$ cm.`,
correction: `$${m * 100} + ${c} = ${m * 100 + c}$, puis $2 \\times ${m * 100 + c} = ${P}$ cm.`,
demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
indice: 'Commence par vérifier les unités.', indice2: 'Combien de centimètres y a-t-il dans un mètre ?'
};
}
return {
type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 3,
lignes: [{ t: `$${m}$ m $= ${m * 100}$ cm`, c: `${m * 100} = ${m * 100}` }, `$${m * 100} + ${c} = ${m * 100 + c}$`, { t: `Le périmètre est donc $${m * 100 + c}$ cm.`, c: `${m * 100 + c} = ${P}` }],
pourquoi: 'Longueur plus largeur, ce n\'est que la moitié du tour : un rectangle a deux longueurs et deux largeurs.',
correction: `$2 \\times ${m * 100 + c} = ${P}$ cm.`,
demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
indice: 'Dessine le rectangle et repasse tout son contour.', indice2: 'Combien de côtés as-tu comptés ?'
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const point = G.atelierFigures.point;
const code = G.atelierFigures.code;
const cote = G.atelierFigures.cote;
const plan = G.atelierFigures.plan;
const bande = G.atelierFigures.bande;
const range = (n) => [...Array(n).keys()];
const net = (x) => Math.round(x * 1e6) / 1e6;
const somme = (l) => net(l.reduce((s, x) => s + x, 0));
const UNITES = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], METRE = { km: 1000, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 };
const ORDRE = 'Dans l\'ordre km, hm, dam, m, dm, cm, mm, chaque unité vaut dix fois la suivante.';
const AIRE = 'Tu as multiplié la longueur par la largeur : c\'est le calcul d\'une aire. Le périmètre est la longueur du tour : on additionne des côtés.';
const DEMI = 'C\'est la longueur plus la largeur, donc la moitié du tour seulement. Un rectangle a deux longueurs et deux largeurs.';
const image = (x, trop) => (trop
? (x <= 0.3 ? 'c\'est plus large qu\'un doigt' : x < 3 ? 'c\'est plus long qu\'une règle d\'écolier' : x <= 50 ? 'c\'est plus haut qu\'une porte' : x <= 1000 ? 'c\'est plus long qu\'une piscine olympique' : x <= 20000 ? 'il faudrait plus de dix minutes pour les parcourir à pied' : 'il faudrait plusieurs heures pour les parcourir à pied')
: (x < 0.03 ? 'c\'est plus petit qu\'un bouchon de bouteille' : x <= 0.3 ? 'cela tient dans un cahier ouvert' : x < 3 ? 'c\'est moins haut qu\'un panier de basket' : x <= 50 ? 'cela tient dans une cour de récréation' : x <= 80 ? 'une minute suffit pour les parcourir à pied' : x <= 1000 ? 'un quart d\'heure suffit pour les parcourir à pied' : 'une demi-journée suffit pour les parcourir à pied'));
const OBJETS = [['La longueur d\'un stylo', 14, 'cm'], ['La hauteur d\'une porte', 2, 'm'], ['La longueur d\'une fourmi', 6, 'mm'], ['La distance entre Paris et Marseille, par la route,', 775, 'km'], ['La hauteur d\'une table', 75, 'cm'],
['La hauteur d\'une girafe adulte', 5, 'm'], ['L\'épaisseur d\'une pièce de monnaie', 2, 'mm'], ['La longueur d\'un marathon', 42, 'km'], ['La longueur d\'une baleine bleue', 25, 'm'], ['La longueur d\'une fourchette', 20, 'cm'],
['Le diamètre d\'une pièce de $1$ €', 23, 'mm'], ['La hauteur de la tour Eiffel', 330, 'm'], ['La longueur de la Seine', 775, 'km'], ['La longueur d\'un terrain de football', 105, 'm'], ['Le tour de taille d\'un enfant de $11$ ans', 65, 'cm'],
['La longueur d\'un grain de riz', 7, 'mm'], ['La distance entre Paris et New York, en avion,', 5800, 'km'], ['La largeur d\'une feuille de cahier', 21, 'cm'], ['L\'épaisseur d\'un livre de poche', 18, 'mm'], ['La longueur d\'un autobus', 12, 'm']];
const FORMES = [
{ dit: 'Triangle isocèle ABC', n: 'ce triangle', tire: () => cherche(() => [rnd(5, 14), rnd(4, 14)], ([a, b]) => a !== b && b < 1.7 * a), pts: (a, b) => ({ A: [b / 2, Math.sqrt(a * a - b * b / 4)], B: [0, 0], C: [b, 0] }), un: ['AB', 'AC'], deux: ['BC'] },
{ dit: 'Cerf-volant ABCD', n: 'ce cerf-volant', tire: () => cherche(() => [rnd(4, 9), rnd(7, 16)], ([a, b]) => b > a + 1 && b < 2 * a), pts: (a, b) => { const w = 0.8 * a, h = Math.sqrt(b * b - w * w); return { A: [w, h + 0.6 * a], B: [2 * w, h], C: [w, 0], D: [0, h] }; }, un: ['AB', 'AD'], deux: ['BC', 'CD'] },
{ dit: 'Parallélogramme ABCD', n: 'ce parallélogramme', tire: () => cherche(() => [rnd(4, 9), rnd(6, 16)], ([a, b]) => b > a + 1 && b < 3 * a), pts: (a, b) => ({ A: [0.4 * a, 0.917 * a], B: [0.4 * a + b, 0.917 * a], C: [b, 0], D: [0, 0] }), un: ['AD', 'BC'], deux: ['AB', 'CD'] },
{ dit: 'Quadrilatère ABCD, avec trois côtés de même longueur', n: 'ce quadrilatère', tire: () => cherche(() => [rnd(4, 9), rnd(6, 16)], ([a, b]) => b > a + 1 && b < 2.4 * a), pts: (a, b) => { const e = (b - a) / 2; return { A: [e, Math.sqrt(a * a - e * e)], B: [e + a, Math.sqrt(a * a - e * e)], C: [b, 0], D: [0, 0] }; }, un: ['AB', 'BC', 'AD'], deux: ['CD'] }
];
const demiCercle = (A, B, creux) => {
const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = [A[0] - M[0], A[1] - M[1]], s = creux ? -1 : 1;
return range(37).map((i) => { const t = s * Math.PI * i / 36; return [M[0] + u[0] * Math.cos(t) - u[1] * Math.sin(t), M[1] + u[0] * Math.sin(t) + u[1] * Math.cos(t)]; });
};
const contour = (P) => polygone(P, { fond: C.bleu, f: 0.15, c: C.bleu, w: 3 });
const pointille = (A, B) => L(...A, ...B, { c: C.gris, d: '5 4' });
const DIAM = 'Dans $\\pi \\times d$, le nombre $d$ est le diamètre. Ici, tu as pris le rayon du demi-cercle.';
const DEDANS = 'Le segment en pointillés n\'est pas sur le contour bleu : on ne le compte pas.';
const PLATE = 'Ce calcul commence par une aire (longueur $\\times$ largeur). Suis plutôt le contour, et additionne ses morceaux.';
const CONTOURS = [
(a, b, k) => {
const x = a * k, y = b * k, Q = [[0, y], [x, y]];
return { dit: `Rectangle de ${a} m sur ${b} m, prolongé à droite par un demi-disque de diamètre ${b} m`, P: [...Q, ...demiCercle([x, y], [x, 0], true), [0, 0]], plus: pointille([x, 0], [x, y]), morceaux: `deux longueurs, une seule largeur et un demi-cercle de diamètre $${b}$ m`,
bon: `2 \\times ${a} + ${b} + \\pi \\times ${b} \\div 2`, faux: [[`2 \\times ${a} + 2 \\times ${b} + \\pi \\times ${b} \\div 2`, DEDANS], [`2 \\times ${a} + ${b} + \\pi \\times ${b}`, 'Tu as compté un cercle entier. Le bout arrondi n\'en est qu\'une partie.'], [`2 \\times ${a} + ${b} + \\pi \\times ${txt(b / 2)} \\div 2`, DIAM], [`${a} \\times ${b} + \\pi \\times ${b} \\div 2`, PLATE]] };
},
(a, b, k) => {
const x = a * k, y = b * k;
return { dit: `Rectangle de ${a} m sur ${b} m, prolongé à gauche et à droite par deux demi-disques de diamètre ${b} m`, P: [[0, y], ...demiCercle([x, y], [x, 0], true), ...demiCercle([0, 0], [0, y], true)], gauche: 1, plus: pointille([x, 0], [x, y]) + pointille([0, 0], [0, y]), morceaux: `deux longueurs et deux demi-cercles, qui forment ensemble un cercle entier de diamètre $${b}$ m`,
bon: `2 \\times ${a} + \\pi \\times ${b}`, faux: [[`2 \\times ${a} + 2 \\times ${b} + \\pi \\times ${b}`, 'Les segments en pointillés ne sont pas sur le contour bleu : on ne les compte pas.'], [`2 \\times ${a} + \\pi \\times ${b} \\div 2`, 'Tu n\'as compté qu\'un seul des deux bouts arrondis.'], [`2 \\times ${a} + 2 \\times \\pi \\times ${b}`, 'Tu as compté deux cercles entiers. Regarde ce que donnent les deux bouts arrondis réunis.'], [`${a} \\times ${b} + \\pi \\times ${b}`, PLATE]] };
},
(a, b, k) => {
const x = a * k, y = b * k;
return { dit: `Rectangle de ${a} m sur ${b} m, creusé à droite par un demi-disque de diamètre ${b} m, qui a été enlevé`, P: [[0, y], [x, y], ...demiCercle([x, y], [x, 0]), [0, 0]], plus: pointille([x, 0], [x, y]), morceaux: `deux longueurs, une seule largeur et un demi-cercle de diamètre $${b}$ m`,
bon: `2 \\times ${a} + ${b} + \\pi \\times ${b} \\div 2`, faux: [[`2 \\times ${a} + 2 \\times ${b} - \\pi \\times ${b} \\div 2`, 'On a enlevé un morceau de la figure, mais le bord arrondi fait partie du contour : sa longueur s\'ajoute.'], [`2 \\times ${a} + 2 \\times ${b} + \\pi \\times ${b} \\div 2`, DEDANS], [`2 \\times ${a} + ${b} + \\pi \\times ${b}`, 'Tu as compté un cercle entier. Le bord arrondi n\'en est qu\'une partie.'], [`2 \\times ${a} + ${b} + \\pi \\times ${txt(b / 2)} \\div 2`, DIAM]] };
},
(a, b, k) => {
const x = a * k, y = b * k;
return { dit: `Rectangle de ${a} m sur ${b} m. Un demi-disque de diamètre ${b} m est enlevé à gauche, et un demi-disque de même taille est ajouté à droite`, P: [[0, y], ...demiCercle([x, y], [x, 0], true), ...demiCercle([0, 0], [0, y])], gauche: 1, plus: pointille([x, 0], [x, y]) + pointille([0, 0], [0, y]), morceaux: `deux longueurs et deux demi-cercles, qui ont ensemble la longueur d'un cercle de diamètre $${b}$ m`,
bon: `2 \\times ${a} + \\pi \\times ${b}`, faux: [[`2 \\times ${a} + 2 \\times ${b}`, 'C\'est le périmètre du rectangle. Le contour bleu suit des bords arrondis, pas les largeurs en pointillés.'], [`2 \\times ${a} + \\pi \\times ${b} \\div 2`, 'Tu n\'as compté qu\'un seul des deux bords arrondis.'], [`2 \\times ${a} + 2 \\times ${b} + \\pi \\times ${b}`, 'Les segments en pointillés ne sont pas sur le contour bleu : on ne les compte pas.'], [`${a} \\times ${b} + \\pi \\times ${b}`, PLATE]] };
},
(a) => {
const R = 120, D = 2 * a;
return { quart: 1, dit: `Quart de disque de rayon ${a} m : son contour est formé de deux rayons et d'un arc`, P: [[0, R], [R, R], ...range(37).map((i) => [R * Math.cos(Math.PI * i / 72), R - R * Math.sin(Math.PI * i / 72)]).slice(1)], plus: '', morceaux: `deux rayons et un quart du cercle de diamètre $${D}$ m`,
bon: `2 \\times ${a} + \\pi \\times ${D} \\div 4`, faux: [[`\\pi \\times ${D} \\div 4`, 'Tu as calculé la partie arrondie seulement. Le contour bleu comprend aussi des segments.'], [`2 \\times ${a} + \\pi \\times ${a} \\div 4`, 'Dans $\\pi \\times d$, le nombre $d$ est le diamètre. Ici, tu as pris le rayon.'], [`2 \\times ${a} + \\pi \\times ${D} \\div 2`, 'Combien faut-il de ces figures pour refaire un disque entier ? Tu as compté un demi-cercle.'], [`2 \\times ${a} + \\pi \\times ${D}`, 'Tu as compté un cercle entier. La partie arrondie n\'en est qu\'un morceau.']] };
}
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6M1(q, o) {
const s = q.statement, sans = s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), N = o.nombres(sans);
const etiq = [...s.matchAll(/>([\d\s\u202f\u00a0]+(?:,\d+)?) (?:km|m|cm|mm)<\/text>/g)].map((m) => Number(m[1].replace(/\s/g, '').replace(',', '.')));
const e = (x, m) => ({ a: net(x), m }), PI = 3.14, ct = (x) => Math.round(x * 100) / 100;
const titre = q.title.replace(/’/g, '\'').replace(/^Défi : /, '');
switch (titre) {
case 'Conversion de longueurs': case 'Conversion de longueurs (nombres décimaux)': {
const m = s.match(/\$\$([\d{},\\]+)\\text\{\s*(\w+)\} = \\dots\\text\{\s*(\w+)\}/); if (!m) return [];
const v = o.nombres(`$${m[1]}$`)[0], i = UNITES.indexOf(m[2]), j = UNITES.indexOf(m[3]), k = j - i, petit = k > 0;
return [e(v * Math.pow(10, -k), petit ? `Tu as divisé. Le ${m[3]} est plus petit que le ${m[2]} : il en faut davantage pour la même longueur.` : `Tu as multiplié. Le ${m[3]} est plus grand que le ${m[2]} : il en faut moins pour la même longueur.`),
{ a: [k - 1, k + 1, k - 2, k + 2].filter((x) => x && x !== -k).map((x) => net(v * Math.pow(10, x))), m: `Recompte les rangs entre ${m[2]} et ${m[3]}. ${ORDRE}` }];
}
case 'Périmètre d\'un polygone à côtés égaux': {
const c = N[0], n = /triangle/.test(s) ? 3 : /hexa/.test(s) ? 6 : /penta/.test(s) ? 5 : 4;
return [...(/carré/.test(s) ? [e(c * c, 'Tu as calculé côté $\\times$ côté : c\'est l\'aire du carré. Le périmètre est la longueur du tour.')] : []), e(c, 'C\'est la longueur d\'un seul côté. Le périmètre est la longueur de tout le tour.'), e(c + n, 'Tu as additionné le nombre de côtés et la longueur d\'un côté. Chaque côté compte pour sa longueur entière.'),
{ a: [2, 3, 4, 5, 6].filter((x) => x !== n).map((x) => x * c), m: 'Dessine la figure et numérote ses côtés : le nombre de côtés utilisé n\'est pas le bon.' }];
}
case 'Périmètre sur un quadrillage': {
const R = [...s.matchAll(/<rect x="(\d+)" y="(\d+)"[^>]*fill="rgba\(37/g)], H = new Set(R.map((m) => m[2])).size, l = new Set(R.map((m) => m[1])).size, tour = 2 * (H + l);
return [e(R.length, 'Tu as compté les carreaux colorés : c\'est l\'aire. Pour le périmètre, compte les côtés de carreaux situés sur le bord.'), ...(tour === Number(q.answer) ? [] : [e(tour, 'C\'est le tour du rectangle qui entoure toute la figure. Suis aussi les bords du creux.')])];
}
case 'Périmètre d\'un rectangle': {
const [a, b] = etiq.length ? etiq : N; return [e(a + b, DEMI), e(a * b, AIRE), { a: [net(2 * a + b), net(a + 2 * b)], m: 'Tu n\'as doublé qu\'une des deux dimensions. Fais le tour avec le doigt et compte les quatre côtés.' }];
}
case 'Périmètre d\'un polygone (décimaux)':
return [{ a: N.map((x) => somme(N) - x).map(net), m: 'La somme ne comprend pas tous les côtés. Coche chaque longueur de l\'énoncé quand tu l\'additionnes.' }];
case 'Périmètre avec des unités différentes': {
const [M, c] = N; return [e(100 * M + c, DEMI), e(2 * (M + c), 'Tu as additionné des mètres et des centimètres. Écris d\'abord les deux longueurs en centimètres.'), e(2 * (10 * M + c), 'La conversion est fausse. Combien de centimètres y a-t-il dans $1$ m ?'), e(100 * M * c, AIRE)];
}
case 'Périmètre d\'un polygone en unités mélangées':
return [e(somme(N), 'Tu as additionné des nombres qui n\'ont pas la même unité. Écris d\'abord les trois longueurs en cm.')];
case 'Mesurer le rapport du périmètre au diamètre': {
const [P, d] = N, tr = Math.floor(P / d * 100 + 1e-9) / 100, q0 = ct(P / d); return [...(tr !== q0 ? [e(tr, 'As-tu regardé le troisième chiffre après la virgule ? Il décide de l\'arrondi au centième.')] : []), ...(tr !== 3.14 && q0 !== 3.14 ? [e(3.14, 'C\'est une valeur approchée de $\\pi$. Ici, on demande le quotient des deux mesures : fais la division.')] : []), e(ct(d / P), 'Tu as divisé le diamètre par le périmètre. L\'ordre compte : on demande $P \\div d$.'), e(P - d, 'Tu as soustrait. On cherche combien de fois le diamètre est contenu dans le tour : c\'est une division.')];
}
case 'Encadrer le périmètre d\'un disque': {
const d = N.find((x) => x > 3) || N[1], bas = (t) => o.nombres(t)[0] / d;
return q.options.map((t) => [t, bas(t)]).filter(([, k]) => k !== 3).map(([t, k]) => ({ a: t, m: k === 4 ? 'Ces nombres sont trop grands. Combien de fois le diamètre l\'énoncé annonce-t-il ? Fais ce produit.' : 'Ces nombres sont trop petits. Combien de fois le diamètre l\'énoncé annonce-t-il ? Fais ce produit.' }));
}
case 'Retrouver le côté d\'un carré': { const P = N[0]; return [e(P / 2, 'Tu as pris la moitié du périmètre. Un carré a quatre côtés égaux.'), e(P * 4, 'Tu as multiplié par $4$. Le périmètre est déjà le total des quatre côtés : pour en trouver un, on fait l\'opération inverse.')]; }
case 'Retrouver la largeur d\'un rectangle': {
const [P, l] = N; return [e(P - 2 * l, 'Tu as bien enlevé les deux longueurs. Ce qui reste représente les **deux** largeurs réunies.'), e(P - l, 'Tu as enlevé une seule longueur. Le contour comprend deux longueurs et deux largeurs.'), e(P / 2, 'C\'est la moitié du périmètre : une longueur plus une largeur.')];
}
case 'Corriger l\'erreur : périmètre et unités': {
const [M, c] = N; return [e(2 * (10 * M + c), 'La conversion est fausse. Combien de centimètres y a-t-il dans $1$ m ?'), e(100 * M + c, DEMI), e(100 * M * c, AIRE)];
}
case 'Trouver l\'erreur : périmètre et unités':
return [{ a: ['1', '2', '3'], m: 'Refais chaque ligne dans l\'ordre : l\'égalité entre les unités, puis l\'opération choisie, puis le nombre de côtés comptés.' }];
case 'Périmètre d\'une figure composée':
return [e(somme(etiq), 'Tu as additionné seulement les longueurs écrites. Deux côtés n\'ont pas de nombre : calcule-les d\'abord.'), e(etiq[0] * etiq[1], 'Tu as multiplié deux dimensions : c\'est le calcul d\'une aire. Le périmètre additionne les longueurs du contour.'), e(etiq[0] + etiq[1], 'C\'est la somme du côté du bas et du côté gauche. Continue le tour de la figure.')];
case 'Périmètre exact d\'un disque': {
const R = /rayon/.test(sans), d = R ? 2 * N[0] : N[0], r = d / 2, M = {};
M[2 * d] = R ? 'Tu as doublé deux fois le rayon. Il suffit de le doubler une fois pour avoir le diamètre.' : 'Tu as doublé le diamètre. La formule $2 \\times \\pi \\times r$ s\'utilise avec le rayon.';
M[d + 2] = 'Tu as ajouté $2$ à une longueur. Le périmètre du disque est le **produit** de $\\pi$ par le diamètre.'; M[r * r] = 'Tu as multiplié le rayon par lui-même. Le périmètre est proportionnel au diamètre : $P = \\pi \\times d$.';
M[r] = R ? 'Tu as multiplié $\\pi$ par le rayon. Il faut d\'abord trouver le diamètre.' : 'Tu as pris la moitié du diamètre, c\'est-à-dire le rayon. Relis la formule $P = \\pi \\times d$.';
return q.options.map((t) => ({ a: t, m: M[Number((t.match(/(\d+)\\pi/) || [])[1])] })).filter((x) => x.m && Number(x.a.match(/(\d+)\\pi/)[1]) !== d);
}
case 'Retrouver le diamètre d\'un disque': {
const P = N[N.length - 1]; return [e(P / PI / 2, 'C\'est le rayon de ce disque. On demande son diamètre.'), e(PI * P, 'Tu as multiplié par $3{,}14$. Le périmètre est déjà le produit de $3{,}14$ par le diamètre : on fait l\'opération inverse.')];
}
case 'Périmètre d\'un demi-disque': {
const d = N[0]; return [e(PI * d / 2, 'C\'est la longueur du demi-cercle. Le contour comprend aussi un segment, qui ferme la figure.'), e(PI * d + d, 'Tu as compté un cercle entier au lieu d\'un demi-cercle.'), e(PI * d, 'C\'est le périmètre du disque entier. Dessine le demi-disque et suis son contour.'), e(PI * d / 2 + d / 2, 'Le segment qui ferme le demi-disque est un diamètre entier, pas un rayon.')];
}
case 'Périmètre d\'un disque (valeur approchée)': case 'Périmètre d\'un disque': {
const R = /rayon/.test(sans), v = N[0];
return R ? [e(PI * v, 'Tu as multiplié $3{,}14$ par le rayon. Il faut d\'abord trouver le diamètre.'), e(PI * v * v, 'Tu as multiplié deux fois par le rayon. Le périmètre est $\\pi \\times d$, où $d$ est le diamètre.')]
: [e(PI * v / 2, 'Tu as pris le rayon. Dans $P = \\pi \\times d$, on utilise le diamètre, donné par l\'énoncé.'), e(PI * v * 2, 'Tu as doublé le diamètre. On double seulement quand on connaît le rayon.')];
}
case 'Clôturer un terrain': {
const [a, b, g, p] = N; return [e(2 * (a + b) * p, 'Tu as payé aussi la largeur du portail, qui n\'a pas de grillage.'), e((a + b - g) * p, 'Tu n\'as compté que la moitié du tour : un rectangle a deux longueurs et deux largeurs.'), e((a + b) * p, 'Tu n\'as compté que la moitié du tour : un rectangle a deux longueurs et deux largeurs.'),
e(2 * (a + b) - g, 'C\'est la longueur de grillage, en mètres. Il reste à calculer son prix.'), e(a * b * p, 'Tu as utilisé l\'aire du terrain. Le grillage suit le contour : il faut un périmètre.')];
}
case 'La roue de vélo': {
const [d, n] = N; return [e(PI * d, 'C\'est la distance parcourue en un seul tour.'), e(n * d, 'Tu as multiplié le diamètre par le nombre de tours. En un tour, la roue avance de son périmètre.'), e(n * PI * d / 2, 'Tu as utilisé le rayon. Le périmètre de la roue est $\\pi \\times d$, où $d$ est le diamètre.'), e(n * PI * d * 2, 'Tu as doublé le diamètre. On double seulement quand on connaît le rayon.')];
}
case 'Périmètre d\'une piste': case 'Périmètre d\'un stade': {
const [a, d] = N; return [e(PI * d, 'C\'est la longueur des deux virages réunis. Un tour comprend aussi les lignes droites.'), e(a + PI * d, 'Tu n\'as compté qu\'une seule ligne droite. Suis le tour complet avec le doigt.'), e(2 * a + PI * d / 2, 'Tu n\'as compté qu\'un seul virage. Suis le tour complet avec le doigt.'),
e(2 * a + 2 * PI * d, 'Tu as compté deux cercles entiers. Que forment les deux demi-cercles réunis ?'), e(2 * a + 2 * d + PI * d, 'Les deux segments en travers de la piste ne sont pas sur son contour.')];
}
case 'Combien de tours de roue ?': {
const [d, D] = N, t = PI * d / 100;
return [{ a: String(Math.floor(D / t) + 1), m: 'On demande des tours **complets** : que faire de la partie décimale du quotient ?' }, { a: [String(Math.floor(2 * D / t)), String(Math.round(2 * D / t))], m: 'Tu as utilisé le rayon. Le périmètre de la roue est $\\pi \\times d$, où $d$ est le diamètre.' },
{ a: [String(Math.floor(100 * D / d)), String(Math.round(100 * D / d))], m: 'Tu as divisé la distance par le diamètre. En un tour, la roue avance de son périmètre.' }, { a: [ct(D / t / 100), String(Math.floor(D / t / 100))], m: 'As-tu mis les deux longueurs dans la même unité ? La roue est en centimètres et le trajet en mètres.' }];
}
case 'Carré surmonté d\'un demi-cercle': {
const c = N[0], a = PI * c / 2; return [e(4 * c + a, 'Tu as compté les quatre côtés du carré. L\'un d\'eux est à l\'intérieur de la figure.'), e(3 * c + 2 * a, 'Tu as compté un cercle entier au lieu d\'un demi-cercle.'), e(3 * c, 'Tu as compté les segments seulement. Le contour comprend aussi une partie arrondie.'), e(a, 'C\'est la longueur du demi-cercle. Le contour comprend aussi des côtés du carré.'), e(3 * c + a / 2, 'Tu as pris le rayon pour calculer le demi-cercle. La formule $\\pi \\times d$ utilise le diamètre.')];
}
default: return [];
}
},
familles_6M1() {
return {
1: [
() => {
const [s, n, u] = pick(OBJETS), autres = melange(['mm', 'cm', 'm', 'km'].filter((x) => x !== u));
return qcm({
title: 'L\'unité qui convient', skill: 'Estimer une longueur', statement: `Quelle unité complète cette phrase ?\n\n« ${s} est à peu près $${nb(n)}$ … »`,
bon: u, faux: autres.map((x) => [x, `Imagine $${nb(n)}$ ${x} : ${image(n * METRE[x], METRE[x] > METRE[u])}. Est-ce possible ici ?`]),
hint1: 'Imagine l\'objet ou le trajet. Est-il plus petit qu\'un doigt, qu\'une règle, qu\'une classe ?', hint2: 'Pense à des repères : $1$ mm, l\'épaisseur d\'une carte ; $1$ cm, la largeur d\'un doigt ; $1$ m, un grand pas ; $1$ km, un quart d\'heure de marche.',
solution: `On essaie chaque unité, et on garde celle qui donne une taille possible.\n\n${s.replace(/,$/, '')} est à peu près $${nb(n)}$ **${u}**.`
});
},
() => {
const F = pick(FORMES), [a, b] = F.tire(), K = F.pts(a, b), P = plan(K, 200, 135), S = Object.keys(K), centre = [somme(S.map((k) => P[k][0])) / S.length, somme(S.map((k) => P[k][1])) / S.length];
const n1 = F.un.length, n2 = F.deux.length, A = pick(F.un), B = pick(F.deux), total = n1 * a + n2 * b;
const s = polygone(S.map((k) => P[k]), { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.4 }) + F.un.map((k) => code(P[k[0]], P[k[1]], 1)).join('') + (n2 > 1 ? F.deux.map((k) => code(P[k[0]], P[k[1]], 2)).join('') : '')
+ cote(P[A[0]], P[A[1]], `${a} cm`, centre) + cote(P[B[0]], P[B[1]], `${b} cm`, centre);
const dit = `${F.dit}. Longueurs écrites : ${A} = ${a} cm et ${B} = ${b} cm. Même codage, un trait, sur ${F.un.join(', ')}${n2 > 1 ? ` ; même codage, deux traits, sur ${F.deux.join(', ')}` : ''}.`;
return exo({
title: 'Des côtés codés', skill: 'Lire une figure', statement: `Les petits traits rouges indiquent des côtés de même longueur.${fig(dit, s)}Quel est le périmètre de ${F.n}, en cm ?`, answer: String(total),
hint1: 'Deux côtés qui portent les mêmes petits traits ont la même longueur. Écris la longueur de chaque côté.', hint2: `La longueur $${a}$ cm est celle de $${n1}$ côtés.`,
solution: `On écrit la longueur de chaque côté grâce au codage : $${n1}$ côtés de $${a}$ cm, et $${n2}$ ${pl(n2, 'côté')} de $${b}$ cm.\n\n$$P = ${[...Array(n1).fill(a), ...Array(n2).fill(b)].join(' + ')} = ${total}$$\n\nLe périmètre est $${total}$ cm.`,
fautes: [{ a: a + b, m: 'Tu as additionné les deux longueurs écrites. Les autres côtés comptent aussi : leur codage donne leur longueur.' }, { a: [2 * a + b, a + 2 * b, 2 * (a + b)].filter((x) => x !== total), m: 'Numérote les côtés de la figure. As-tu donné à chacun la bonne longueur, d\'après ses petits traits ?' }, { a: a * b, m: 'Tu as multiplié les deux longueurs. Pour faire le tour de la figure, on additionne ses côtés.' }]
});
},
() => {
const versD = Math.random() < 0.5, [r, c] = cherche(() => [rnd(5, 40) / 2, rnd(3, 30)], ([x, y]) => y >= 0.9 * x && y <= 1.5 * x && y !== x && (versD || x % 1 === 0 || x < 10)), d = 2 * r, R = 68, h = c / r * R / 2, y = Math.sqrt(R * R - h * h), x = R * 0.64, z = -R * 0.768;
const s = cercle(0, 0, R) + L(-h, y, h, y, { c: C.orange, w: 3 }) + T(0, y - 8, `${c} cm`, { c: C.orange, h: 1 }) + (versD ? L(0, 0, x, z, { c: C.bleu, w: 3 }) + T(-4, -26, `${txt(r)} cm`, { c: C.bleu, h: 1 }) : L(-R, 0, R, 0, { c: C.bleu, w: 3 }) + T(0, -12, `${txt(d)} cm`, { c: C.bleu, h: 1 })) + point([0, 0]) + T(-13, 17, 'O', { h: 1 });
const bon = versD ? d : r, mot = versD ? 'diamètre' : 'rayon';
return exo({
title: 'Rayon ou diamètre, sur une figure', skill: 'Lire une figure', statement: `Le point $O$ est le centre du disque.${fig(`Disque de centre O. ${versD ? `Un segment bleu de ${txt(r)} cm va de O à un point du cercle` : `Un segment bleu de ${txt(d)} cm va d'un point du cercle à un autre en passant par O`}. Un segment orange de ${c} cm joint deux points du cercle sans passer par O.`, s)}Quel est le **${mot}** de ce disque, en cm ?`, answer: rep(bon),
hint1: 'Quel segment passe par le centre $O$, ou part de lui ? L\'autre ne sert pas ici.', hint2: 'Le diamètre est le double du rayon.',
solution: versD ? `Le segment bleu va du centre au cercle : c'est un rayon, il mesure $${nb(r)}$ cm.\n\nLe diamètre est le double : $2 \\times ${nb(r)} = ${nb(d)}$ cm.` : `Le segment bleu passe par le centre et joint deux points du cercle : c'est un diamètre, il mesure $${nb(d)}$ cm.\n\nLe rayon est la moitié : $${nb(d)} \\div 2 = ${nb(r)}$ cm.`,
fautes: versD ? [{ a: rep(r), m: 'Ce segment part du centre et s\'arrête au bord. Traverse-t-il tout le disque ?' }, { a: String(c), m: 'Ce segment ne passe pas par le centre $O$. Un diamètre passe par le centre.' }, { a: 2 * c, m: 'Tu as utilisé le segment orange, qui ne passe pas par le centre.' }, { a: r / 2, m: 'Tu as pris la moitié. Le diamètre est-il plus long ou plus court que le rayon ?' }]
: [{ a: rep(d), m: 'Ce segment traverse tout le disque. Un rayon part du centre.' }, { a: String(c), m: 'Ce segment ne passe pas par le centre $O$. Un rayon part du centre.' }, { a: c / 2, m: 'Tu as utilisé le segment orange, qui ne passe pas par le centre.' }, { a: 2 * d, m: 'Tu as doublé. Le rayon est-il plus long ou plus court que le diamètre ?' }]
});
},
() => {
const i = rnd(0, 5), j = Math.min(6, i + rnd(1, 3)), petit = Math.random() < 0.5, [u, w] = petit ? [UNITES[i], UNITES[j]] : [UNITES[j], UNITES[i]], k = j - i;
const v = pick([2.5, 3.8, 7.4, 6.2, 15, 34, 48, 60, 0.9, 125, 250, 480, 12.5, 73]), t = (p, q) => `$${nb(v)} ${p ? '\\times' : '\\div'} ${nb(Math.pow(10, q))}$`, f = k === 1 ? 2 : k === 3 ? 2 : pick([1, 3]);
const rang = `Le facteur n'est pas le bon. Compte les rangs entre ${u} et ${w}. ${ORDRE}`;
const sens = petit ? `Le ${w} est plus petit que le ${u} : pour la même longueur, en faut-il plus ou moins ?` : `Le ${w} est plus grand que le ${u} : pour la même longueur, en faut-il plus ou moins ?`;
return qcm({
title: 'Multiplier ou diviser pour convertir', skill: 'Convertir', statement: `Une longueur mesure $${nb(v)}$ ${u}. On veut l'écrire en **${w}**.\n\nQuel calcul faut-il faire ?`, bon: t(petit, k), faux: [[t(!petit, k), sens], [t(petit, f), rang], [t(!petit, f), sens]],
hint1: `Quelle est la plus petite des deux unités, le ${u} ou le ${w} ?`, hint2: ORDRE,
solution: `$1$ ${UNITES[i]} $= ${nb(Math.pow(10, k))}$ ${UNITES[j]}.\n\nLe ${w} est plus ${petit ? 'petit' : 'grand'} que le ${u} : il en faut ${petit ? 'davantage, donc on multiplie' : 'moins, donc on divise'}. Le calcul est ${t(petit, k)}.`
});
}
],
2: [
() => {
const grande = Math.random() < 0.5, objet = pick(['rubans', 'ficelles', 'planches', 'baguettes']);
const l = cherche(() => tire(range(40).map((i) => 200 + 50 * i), 4).map((v, i) => [v, ['m', 'dm', 'cm', 'mm'][i]]), (M) => {
const w = M.map(([v, u]) => net(v / 1000 / METRE[u])), t = M.map(([v]) => v), ext = (T2) => T2.indexOf(grande ? Math.max(...T2) : Math.min(...T2)), k = ext(t);
return ext(w) !== k && Math.max(...t) < 3.5 * Math.min(...t) && (grande || k !== 3 || Math.random() < 0.4);
});
const lu = ([v, u]) => `$${nb(net(v / 1000 / METRE[u]))}$ ${u}`, tri = l.slice().sort((x, y) => (grande ? y[0] - x[0] : x[0] - y[0])), nbs = l.map(([v, u]) => v / METRE[u]), nu = l[nbs.indexOf(grande ? Math.max(...nbs) : Math.min(...nbs))];
const mot = grande ? 'plus grande' : 'plus petite';
return qcm({
title: 'Comparer des longueurs', skill: 'Comparer', statement: `On a mesuré quatre ${objet} : ${melange(l).map(lu).join(' ; ')}.\n\nQuelle est la **${mot}** de ces longueurs ?`, bon: lu(tri[0]),
faux: tri.slice(1).map((x) => [lu(x), x === nu ? `Tu as choisi le nombre le plus ${grande ? 'grand' : 'petit'} sans tenir compte des unités. Écris les quatre longueurs en centimètres, puis compare.` : 'Écris les quatre longueurs en centimètres, puis compare les quatre nombres obtenus.']),
hint1: 'Peut-on comparer des nombres qui n\'ont pas la même unité ?', hint2: 'Écris les quatre longueurs en centimètres.',
solution: `On écrit les quatre longueurs en centimètres.\n\n${l.map((x) => `• ${lu(x)}${x[1] === 'cm' ? '' : ` $= ${nb(x[0] / 10)}$ cm`}`).join('\n')}\n\nLa ${mot} longueur est ${lu(tri[0])}.`
});
},
() => {
const d = rnd(4, 15), k = rnd(3, 5), P = net(3.14 * d), sens = pick(['d', 'fois', 'inv']), obj = pick([['un disque en carton', 'un autre disque'], ['un couvercle rond', 'un autre couvercle rond'], ['un cerceau de bois', 'un autre cerceau']]);
const bon = sens === 'inv' ? k * d : net(k * P), debut = `Avec $3{,}14$ pour $\\pi$, on a calculé le périmètre d'${obj[0]} de diamètre $${d}$ cm. On a trouvé $${nb(P)}$ cm.\n\n`;
const fin = sens === 'd' ? `Le diamètre d'${obj[1]} est $${k * d}$ cm. **Sans utiliser $\\pi$ à nouveau**, trouver son périmètre, en cm.` : sens === 'fois' ? `Le rayon d'${obj[1]} est $${k}$ fois plus grand. **Sans utiliser $\\pi$ à nouveau**, trouver son périmètre, en cm.` : `Le même calcul donne $${nb(net(k * P))}$ cm pour ${obj[1]}. **Sans utiliser $\\pi$ à nouveau**, trouver son diamètre, en cm.`;
return exo({
title: 'Deux cercles, un seul calcul', skill: 'Utiliser la proportionnalité', statement: debut + fin, answer: rep(bon),
hint1: sens === 'inv' ? 'Le périmètre est proportionnel au diamètre. Combien de fois le premier périmètre est-il contenu dans le second ?' : sens === 'd' ? 'Le périmètre est proportionnel au diamètre. Combien de fois le premier diamètre est-il contenu dans le second ?' : 'Si le rayon devient plus grand, que devient le diamètre ? Et le périmètre ?',
hint2: `Le second cercle est $${k}$ fois plus grand que le premier : toutes ses longueurs sont multipliées par $${k}$.`,
solution: `Le périmètre d'un disque est proportionnel à son diamètre.\n\n${sens === 'd' ? `Le diamètre est multiplié par $${k}$, car $${k} \\times ${d} = ${k * d}$. Le périmètre aussi` : sens === 'fois' ? `Le rayon est multiplié par $${k}$, donc le diamètre et le périmètre aussi` : `Le périmètre est multiplié par $${k}$, car $${k} \\times ${nb(P)} = ${nb(net(k * P))}$. Le diamètre aussi`} : $${k} \\times ${nb(sens === 'inv' ? d : P)} = ${nb(bon)}$ cm.`,
fautes: sens === 'inv' ? [{ a: net(d + k * P - P), m: 'Tu as ajouté la même longueur au diamètre et au périmètre. Ces deux grandeurs sont proportionnelles : cherche une multiplication.' }, { a: String(k), m: 'C\'est le nombre par lequel le périmètre est multiplié. Il reste à trouver le diamètre.' }, { a: rep(k * d / 2), m: 'C\'est le rayon de ce second cercle. On demande le diamètre.' }]
: [sens === 'd' ? { a: net(P + k * d - d), m: 'Tu as ajouté la même longueur au diamètre et au périmètre. Ces deux grandeurs sont proportionnelles : cherche une multiplication.' } : { a: net(P + k), m: `Tu as ajouté $${k}$ au périmètre. « $${k}$ fois plus grand » annonce une multiplication.` }, { a: net(2 * k * P), m: 'Tu as doublé en trop. Le rayon et le diamètre sont multipliés par le même nombre.' }, { a: net(k * k * P), m: 'Tu as multiplié deux fois. Le périmètre est multiplié par le même nombre que le diamètre, une seule fois.' }, { a: rep(P), m: 'C\'est le périmètre du premier cercle. Le second est plus grand.' }, { a: String(k * d), m: 'C\'est le diamètre du second cercle. On demande son périmètre.' }]
});
},
() => {
const OUI = ['Poser une clôture autour d\'un pré', 'Coudre un ruban sur tout le bord d\'une nappe', 'Faire le tour d\'un lac à pied', 'Entourer un tableau d\'une baguette de bois', 'Tracer à la craie les bords d\'un terrain de jeu', 'Planter une haie sur tous les bords d\'un parc', 'Accrocher une guirlande tout autour d\'une fenêtre'].map((t) => [t, true, 'On suit tout le contour : c\'est un périmètre.']);
const NON = [['Semer du gazon sur une pelouse', 'On recouvre une surface : c\'est une aire.'], ['Peindre un mur', 'On recouvre une surface : c\'est une aire.'], ['Carreler le sol d\'une cuisine', 'On recouvre une surface : c\'est une aire.'], ['Remplir un aquarium avec de l\'eau', 'On remplit l\'intérieur : c\'est un volume.'], ['Savoir si une armoire passe sous un plafond', 'On compare deux hauteurs : ce sont des longueurs, mais pas des contours.'], ['Tendre une corde entre deux arbres', 'On mesure la distance entre deux points : ce n\'est pas un contour.'], ['Recouvrir une table avec du papier', 'On recouvre une surface : c\'est une aire.']].map(([t, p]) => [t, false, p]);
const n = rnd(1, 3), l = melange([...tire(OUI, n), ...tire(NON, 4 - n)]);
return multi({ titre: 'A-t-on besoin d\'un périmètre ?', competence: 'Reconnaître un périmètre', sujet: 'Voici quatre situations.', question: 'Dans quelles situations cherche-t-on un périmètre ?', propositions: l.map(([t, v, p]) => ({ t: `${t}.`, v, p })), indice: 'Le périmètre est la longueur d\'un contour. Dans chaque situation, demande-toi si l\'on suit tout le tour.', indice2: 'Recouvrir une surface, remplir un récipient ou relier deux points, ce n\'est pas suivre un contour.' });
}
],
3: [
() => {
const f = pick([0, 1, 2, 3, 4]), [a, b] = cherche(() => [rnd(5, 12), 2 * rnd(2, 4)], ([x, y]) => x > y && x < 2.4 * y), k = 170 / a, m = CONTOURS[f](a, b, k);
const bas = m.quart ? 120 : b * k, s = contour(m.P) + m.plus + T(m.quart ? 60 : a * k / 2, bas + 20, `${a} m`) + (m.quart ? T(-8, 65, `${a} m`, { a: 'end' }) : T(m.gauche ? a * k / 2 + 14 : -8, bas / 2 + 5, `${b} m`, m.gauche ? {} : { a: 'end' }) + (m.gauche ? L(a * k / 2 - 14, 4, a * k / 2 - 14, bas - 4, { c: C.gris, w: 1.3 }) + ligne([[a * k / 2 - 18, 10], [a * k / 2 - 14, 4], [a * k / 2 - 10, 10]], { c: C.gris, w: 1.3 }) + ligne([[a * k / 2 - 18, bas - 10], [a * k / 2 - 14, bas - 4], [a * k / 2 - 10, bas - 10]], { c: C.gris, w: 1.3 }) : ''));
const x = (t) => `$${t.replace(/(\d),(\d)/g, '$1{,}$2')}$`;
return qcm({
title: 'Quel calcul pour ce contour ?', skill: 'Choisir un calcul', statement: `Le contour de cette figure est tracé en bleu.${fig(`${m.dit}.${m.quart ? '' : ' Le contour final est en bleu, les segments qui n\'en font pas partie sont en pointillés.'}`, s)}Quel calcul donne son **périmètre**, en m ?`,
bon: x(m.bon), faux: melange(m.faux).map(([t, e]) => [x(t), e]),
hint1: 'Pose ton doigt sur le contour bleu et suis-le jusqu\'au retour. Quels morceaux rencontres-tu ?', hint2: 'Un cercle de diamètre $d$ mesure $\\pi \\times d$. Quelle partie d\'un cercle vois-tu sur le contour ?',
solution: `On suit le contour bleu : on rencontre ${m.morceaux}.\n\nLe calcul est ${x(m.bon)}.`
});
},
() => {
const n = pick([3, 4]), l = cherche(() => range(n).map(() => rnd(24, 46)), (t) => { const P = somme(t); return P % 5 === 0 && P % 10 && new Set(t).size === n && 2 * Math.max(...t) < P - 4; }), P = somme(l), [u, total] = pick([['m', P / 100], ['m', P / 100], ['dm', P / 10], ['mm', P * 10]]), i = rnd(0, n - 1), x = l[i], connus = l.filter((v, j) => j !== i), S = somme(connus), K = [C.bleu, C.vert, C.orange, C.violet], obj = n === 3 ? 'un fanion en forme de triangle' : 'un cadre à quatre côtés';
return exo({
title: 'Le côté effacé', skill: 'Raisonner', statement: `On a posé un fil sur tout le contour d'${obj}, puis on l'a déplié. Le fil mesure $${nb(total)}$ ${u}.${bande(l.map((v, j) => ({ v, t: j === i ? '?' : `${v} cm`, c: j === i ? C.rouge : K[j] })), { total: `${txt(total)} ${u}` })}Combien mesure le côté marqué « ? », en cm ?`, answer: String(x),
hint1: `Toutes les longueurs doivent être dans la même unité. Combien de cm font $${nb(total)}$ ${u} ?`, hint2: `La longueur du fil est $${P}$ cm : c'est le périmètre, la somme de tous les côtés.`,
solution: `On écrit la longueur du fil en cm : $${nb(total)}$ ${u} $= ${P}$ cm.\n\nLes côtés connus mesurent ensemble $${connus.join(' + ')} = ${S}$ cm.\n\nLe côté effacé mesure $${P} - ${S} = ${x}$ cm.`,
fautes: [{ a: S, m: 'C\'est la somme des côtés connus. Que manque-t-il pour atteindre la longueur du fil ?' }, { a: net(Math.abs(total - S)), m: 'Tu as calculé avec deux unités différentes. Écris d\'abord la longueur du fil en centimètres.' }, { a: String(P), m: 'C\'est la longueur de tout le fil. On cherche un seul côté.' }, { a: connus.map((v) => P - v), m: 'Tu n\'as enlevé qu\'un seul des côtés connus.' }, ...(u === 'm' ? [{ a: net(Math.abs(10 * total - S)), m: 'La conversion est fausse. Combien de centimètres y a-t-il dans $1$ m ?' }] : [])]
});
},
() => {
const coin = Math.random() < 0.34, haut = Math.random() < 0.5;
const [A, B, a, b] = cherche(() => [rnd(9, 18), rnd(7, 13), rnd(2, 6), rnd(2, 6)], ([x, y, v, w]) => x > y + 1 && x < 2 * y && v !== w && 190 * w >= 24 * x && (coin || haut || 190 * v >= 42 * x) && v <= x / 2.4 && w <= y / 2 && (haut || w <= y / 2.6) && new Set([x, y, v, w]).size === 4), k = 190 / A, W = A * k, H = B * k, v = a * k, w = b * k, prof = haut ? b : a, P = 2 * (A + B) + (coin ? 0 : 2 * prof);
const x0 = (W - v) / 2, y0 = (H - w) / 2;
const Q = coin ? [[0, 0], [W - v, 0], [W - v, w], [W, w], [W, H], [0, H]] : haut ? [[0, 0], [x0, 0], [x0, w], [x0 + v, w], [x0 + v, 0], [W, 0], [W, H], [0, H]] : [[0, 0], [W, 0], [W, y0], [W - v, y0], [W - v, y0 + w], [W, y0 + w], [W, H], [0, H]];
const vide = coin ? ligne([[W - v, 0], [W, 0], [W, w]], { c: C.gris, d: '5 4' }) : haut ? pointille([x0, 0], [x0 + v, 0]) : pointille([W, y0], [W, y0 + w]);
const lab = coin ? T(W - v / 2, -7, `${a} cm`, { t: 13 }) + T(W + 6, w / 2 + 5, `${b} cm`, { t: 13, a: 'start' }) : haut ? T(W / 2, -7, `${a} cm`, { t: 13 }) + T(x0 + v + 7, w / 2 + 5, `${b} cm`, { t: 13, a: 'start' }) : T(W - v / 2, y0 - 7, `${a} cm`, { t: 13 }) + T(W + 6, y0 + w / 2 + 5, `${b} cm`, { t: 13, a: 'start' });
const ou = coin ? 'dans un coin de la feuille' : haut ? 'au milieu du bord du haut' : 'au milieu du bord de droite';
const nouveau = coin ? `Les deux nouveaux bords mesurent $${a}$ cm et $${b}$ cm, comme les deux morceaux de bord enlevés. Le tour a donc la même longueur que celui de la feuille : $${P}$ cm.`
: `Le morceau de bord enlevé, en pointillés, mesure $${haut ? a : b}$ cm. Le fond de l'encoche a la même longueur : il le remplace. Il reste à ajouter les deux autres bords de l'encoche, de $${prof}$ cm chacun.\n\n$$${2 * (A + B)} + 2 \\times ${prof} = ${P}$$\n\nLe périmètre de la figure bleue est $${P}$ cm.`;
return exo({
title: 'Un morceau en moins', skill: 'Raisonner', statement: `Dans une feuille rectangulaire de $${A}$ cm sur $${B}$ cm, on a découpé un rectangle de $${a}$ cm sur $${b}$ cm, ${ou}. Il reste la figure bleue.${fig(`Rectangle de ${A} cm de large et ${B} cm de haut, colorié en bleu, auquel il manque un rectangle de ${a} cm de large et ${b} cm de haut, ${ou}. Le bord enlevé est en pointillés.`, contour(Q) + vide + lab + T(W / 2, H + 20, `${A} cm`) + T(-8, H / 2 + 5, `${B} cm`, { a: 'end' }))}Quel est le périmètre de la figure bleue, en cm ?`, answer: String(P),
hint1: 'Suis le contour bleu avec le doigt, et note la longueur de chaque côté, même ceux de la découpe.', hint2: `Le contour de la feuille entière mesurait $${2 * (A + B)}$ cm. Quels bords ont disparu ? Quels bords sont apparus ?`,
solution: `Le périmètre de la feuille entière est $2 \\times (${A} + ${B}) = ${2 * (A + B)}$ cm.\n\n${nouveau}`,
fautes: [{ a: 2 * (A + B) - 2 * (a + b), m: 'Tu as soustrait le périmètre du morceau découpé. Certains de ses bords font maintenant partie du contour bleu.' }, ...(coin ? [{ a: 2 * (A + B) - a - b, m: 'Tu as enlevé les deux bords disparus. La découpe a aussi créé deux nouveaux bords.' }, { a: 2 * (A + B) + a + b, m: 'Tu as ajouté les nouveaux bords. D\'autres bords ont disparu, en pointillés.' }]
: [{ a: 2 * (A + B), m: 'C\'est le périmètre de la feuille entière. Compare les bords disparus et les bords apparus.' }, { a: 2 * (A + B) + 2 * prof + (haut ? a : b), m: 'Tu as ajouté les trois bords de l\'encoche. Un morceau de la feuille, en pointillés, a aussi disparu du contour.' }, { a: 2 * (A + B) - (haut ? a : b), m: 'Tu as enlevé le bord disparu. La découpe a aussi créé de nouveaux bords.' }]),
{ a: 2 * (A + B) + 2 * (a + b), m: 'Tu as ajouté tout le tour du morceau découpé. Une partie de ce tour n\'est pas sur le contour bleu.' }, { a: A * B - a * b, m: 'C\'est l\'aire qui reste, en cm². On demande la longueur du contour.' }]
});
}
],
4: [
() => {
const fois = Math.random() < 0.55, large = Math.random() < 0.6, p = prenoms(1)[0], [objet, le] = pick([['une ficelle', 'la ficelle'], ['une cordelette', 'la cordelette'], ['une chaînette', 'la chaînette']]);
const [c, k, l] = fois ? cherche(() => { const m = rnd(large ? 3 : 2, 5), t = rnd(3, 14); return [t * (m + 1) / 2, m, t]; }, ([x, m, t]) => x <= 40 && x % 0.5 === 0 && t !== x) : cherche(() => { const x = rnd(8, 30), e = rnd(2, 12); return [x, e, x - e / 2]; }, ([x, e, t]) => t > 3 && t !== e && x !== 2 * e);
const Lg = fois ? k * l : l + k, bon = large ? l : Lg, P = 4 * c, D = 2 * c, mot = large ? 'largeur' : 'longueur';
return exo({
title: 'Défi : la même ficelle', skill: 'Chercher', statement: `Avec ${objet}, ${p.nom} forme un carré de côté $${nb(c)}$ cm. Puis ${p.il} utilise **toute** ${le} pour former un rectangle. La longueur de ce rectangle ${fois ? `est $${k}$ fois sa largeur` : `dépasse sa largeur de $${k}$ cm`}.\n\nQuelle est la **${mot}** de ce rectangle, en cm ?`, answer: rep(bon),
hint1: 'Qu\'est-ce qui ne change pas quand on passe du carré au rectangle ?', hint2: `Le carré et le rectangle ont le même périmètre : $4 \\times ${nb(c)} = ${nb(P)}$ cm. Une longueur et une largeur font donc ensemble la moitié, $${nb(D)}$ cm.`,
solution: `${le[0].toUpperCase() + le.slice(1)} mesure $4 \\times ${nb(c)} = ${nb(P)}$ cm. C'est aussi le périmètre du rectangle.\n\nUne longueur et une largeur mesurent ensemble $${nb(P)} \\div 2 = ${nb(D)}$ cm.${fois ? bande([{ v: 1, t: k > 4 ? 'larg.' : 'largeur', c: C.rouge }, ...range(k).map(() => ({ v: 1, c: C.bleu }))], { l: 260, total: `${txt(D)} cm`, dit: `Bande de ${txt(D)} cm partagée en ${k + 1} parts égales : une pour la largeur, ${k} pour la longueur.` }) : bande([{ v: l, t: 'largeur', c: C.rouge }, { v: l, t: 'largeur', c: C.bleu }, { v: Math.max(k, l * 0.6), t: `${k} cm`, c: C.bleu }], { l: 260, total: `${txt(D)} cm`, dit: `Bande de ${txt(D)} cm formée de deux largeurs et d'une part de ${k} cm. La longueur est formée d'une largeur et de cette part.` })}${fois ? `Cela fait $${k + 1}$ parts égales : la largeur est $${nb(D)} \\div ${k + 1} = ${nb(l)}$ cm.` : `Deux largeurs mesurent $${nb(D)} - ${k} = ${nb(2 * l)}$ cm : la largeur est $${nb(2 * l)} \\div 2 = ${nb(l)}$ cm.`} La longueur est $${fois ? `${k} \\times ${nb(l)}` : `${nb(l)} + ${k}`} = ${nb(Lg)}$ cm.\n\nLa ${mot} cherchée est $${nb(bon)}$ cm. On vérifie : $2 \\times (${nb(Lg)} + ${nb(l)}) = ${nb(P)}$.`,
fautes: [{ a: large ? Lg : l, m: `Tu as trouvé l'autre dimension du rectangle. On demande la ${mot}.` }, { a: net(D), m: 'C\'est la moitié du périmètre : une longueur et une largeur réunies.' }, { a: net(P), m: 'C\'est la longueur totale, c\'est-à-dire le périmètre des deux figures.' },
...(fois ? [{ a: net((large ? 1 : k) * P / (k + 1)), m: 'Tu as partagé tout le périmètre entre une longueur et une largeur. Le rectangle a deux longueurs et deux largeurs.' }, { a: (large ? [P / k, D / k, c / k] : k === 3 ? [] : [c * k]).map(net).filter((v) => v !== net(D) && v !== net(P)), m: 'Combien de largeurs faut-il mettre bout à bout pour faire une longueur **et** une largeur ? Fais un dessin en parts égales.' }].filter((f) => f.a.length !== 0)
: [{ a: [net(P - k) / 2, net((P + k) / 2)], m: 'Tu as partagé tout le périmètre entre une longueur et une largeur. Le rectangle a deux longueurs et deux largeurs.' }, { a: [net(c + k), net(c - k)], m: 'Tu es parti du côté du carré. Si l\'on change une seule dimension, le périmètre change aussi.' }, { a: [net(D - k), net(D + k)], m: 'Il te reste une étape : ce nombre représente deux dimensions réunies.' }])]
});
},
() => {
const [n, x, y] = cherche(() => [rnd(5, 14), rnd(6, 16) * 10, rnd(6, 9) * 10], ([t, u, v]) => u >= v && u <= 2 * v && t * u <= 1200), P = 2 * (n * x + y), k = 56 / x, W = x * k, H = y * k, carre = x === y;
const s = range(3).map((i) => rect(i * W, 0, W, H, { fond: C.orange, f: 0.2, w: 1.4, c: C.gris })).join('') + ligne([[3 * W + 8, 0], [0, 0], [0, H], [3 * W + 8, H]], { c: C.bleu, w: 3.2 }) + T(3 * W + 26, H / 2 + 5, '…', { t: 20 }) + ligne([[3 * W + 44, 0], [4 * W + 44, 0], [4 * W + 44, H], [3 * W + 44, H]], { c: C.bleu, w: 3.2 }) + rect(3 * W + 44, 0, W, H, { fond: C.orange, f: 0.2, w: 0 }) + T(W / 2, H + 20, `${x} cm`) + T(-8, H / 2 + 5, `${y} cm`, { a: 'end' });
return exo({
title: 'Défi : les tables bout à bout', skill: 'Chercher', statement: `Pour une fête, on colle des tables ${carre ? `carrées de côté $${x}$ cm` : `rectangulaires de $${x}$ cm sur $${y}$ cm`} les unes contre les autres, en une seule rangée. Une guirlande fait exactement le tour de la rangée, comme le trait bleu.${fig(`Rangée de tables de ${x} cm sur ${y} cm, collées par leurs côtés de ${y} cm. Trois tables sont dessinées, puis des points de suspension, puis la dernière. Un trait bleu fait le tour de toute la rangée, sans passer entre les tables.`, s)}La guirlande mesure $${nb(P / 100)}$ m. Combien de tables y a-t-il ?`, answer: String(n),
hint1: `Écris la longueur de la guirlande en cm. Quels bords des tables touche-t-elle ?`, hint2: `Chaque table donne deux bords de $${x}$ cm. Les deux bouts de la rangée donnent en plus $2 \\times ${y}$ cm.`,
solution: `La guirlande mesure $${nb(P / 100)}$ m $= ${nb(P)}$ cm.\n\nLes deux bouts de la rangée mesurent $2 \\times ${y} = ${2 * y}$ cm. Il reste $${nb(P)} - ${2 * y} = ${nb(P - 2 * y)}$ cm le long des tables.\n\nChaque table compte pour deux bords : $2 \\times ${x} = ${2 * x}$ cm. Et $${nb(P - 2 * y)} \\div ${2 * x} = ${n}$ : il y a $${n}$ tables.`,
fautes: [{ a: [...new Set([P / (2 * (x + y)), Math.floor(P / (2 * (x + y))), Math.round(P / (2 * (x + y)))])].filter((v) => v !== n).map((v) => rep(Math.round(v * 100) / 100)), m: 'Tu as compté le tour complet de chaque table. La guirlande ne passe pas entre deux tables collées.' }, { a: [...new Set([P / (2 * x), Math.floor(P / (2 * x)), Math.round(P / (2 * x))])].filter((v) => v !== n).map((v) => rep(Math.round(v * 100) / 100)), m: 'La guirlande suit aussi les deux bouts de la rangée. As-tu tenu compte de cette longueur ?' }, { a: rep(net((P - 2 * y) / x)), m: 'Le long de la rangée, la guirlande passe de chaque côté : combien de bords chaque table donne-t-elle ?' }]
});
},
() => {
const e = pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 5]), D = cherche(() => 2 * rnd(8, 30), (x) => x !== 2 * e), [p, r] = prenoms(2), lieu = pick(['un bassin rond', 'une pelouse ronde', 'une place ronde', 'un étang rond']), inv = Math.random() < 0.4, plus = net(6.28 * e), R = 52, R2 = 80;
const s = cercle(0, 0, R, { fond: C.vert, f: 0.12, c: C.bleu, w: 3 }) + cercle(0, 0, R2, { c: C.rouge, w: 3 }) + L(-R, 0, R, 0, { c: C.gris, w: 1.5 }) + T(0, -8, `${D} m`, { h: 1 }) + L(R, 0, R2, 0, { w: 3 }) + T(R2 + 8, 5, inv ? '?' : `${txt(e)} m`, { a: 'start' });
const dessin = fig(`Deux cercles de même centre. Le cercle intérieur, en bleu, a un diamètre de ${D} m. Le cercle extérieur, en rouge, est tracé à ${inv ? 'une distance inconnue' : `${txt(e)} m`} du premier, tout autour. La figure n'est pas à l'échelle.`, s);
return exo({
title: 'Défi : deux tours de promenade', skill: 'Chercher', statement: `${p.nom} fait le tour d'${lieu} de diamètre $${D}$ m, en suivant le bord. ${r.nom} marche autour, à l'extérieur, ${inv ? 'en restant toujours à la même distance' : `en restant toujours à $${nb(e)}$ m`} du bord. (Figure non à l'échelle.)${dessin}${inv ? `Avec $3{,}14$ pour $\\pi$, le tour ${r.de} mesure $${nb(plus)}$ m de plus que le tour ${p.de}. À quelle distance du bord ${r.nom} marche-t-${r.il}, en m ?` : `Combien de mètres ${r.nom} parcourt-${r.il} **de plus** que ${p.nom} ? (Prendre $3{,}14$ pour $\\pi$.)`}`, answer: rep(inv ? e : plus),
hint1: inv ? 'Le périmètre est égal à $\\pi$ fois le diamètre. Si le tour s\'allonge, de combien le diamètre a-t-il augmenté ?' : 'Quel est le diamètre du grand cercle ? Regarde ce qui s\'ajoute de chaque côté.', hint2: inv ? `Le diamètre a augmenté de $${nb(plus)} \\div 3{,}14 = ${nb(2 * e)}$ m.` : `Le diamètre du grand cercle est $${D} + 2 \\times ${nb(e)} = ${nb(D + 2 * e)}$ m.`,
solution: inv ? `Quand le diamètre augmente, le tour augmente de $3{,}14$ fois cette augmentation.\n\nLe diamètre a donc augmenté de $${nb(plus)} \\div 3{,}14 = ${nb(2 * e)}$ m.\n\nCette longueur s'est ajoutée pour moitié de chaque côté : $${nb(2 * e)} \\div 2 = ${nb(e)}$. ${r.nom} marche à $${nb(e)}$ m du bord. Le diamètre de $${D}$ m n'a pas servi !`
: `Le petit cercle a un diamètre de $${D}$ m, et le grand de $${D} + 2 \\times ${nb(e)} = ${nb(D + 2 * e)}$ m.\n\nLes deux tours mesurent :\n• $3{,}14 \\times ${D} = ${nb(net(3.14 * D))}$ m\n• $3{,}14 \\times ${nb(D + 2 * e)} = ${nb(net(3.14 * (D + 2 * e)))}$ m\n\nLa différence est $${nb(plus)}$ m. On pouvait aller plus vite : le diamètre augmente de $${nb(2 * e)}$ m, donc le tour augmente de $3{,}14 \\times ${nb(2 * e)} = ${nb(plus)}$ m, quel que soit le petit cercle.`,
fautes: inv ? [{ a: rep(2 * e), m: 'C\'est l\'augmentation du diamètre. Elle se partage entre les deux côtés du cercle.' }, { a: rep(plus), m: 'C\'est la différence entre les deux tours. On demande la distance entre les deux cercles.' }, { a: rep(net(4 * e)), m: 'Tu as doublé l\'augmentation du diamètre. Regarde la figure : cette augmentation se voit des deux côtés à la fois.' }]
: [{ a: net(3.14 * e), m: 'Tu as ajouté la distance d\'un seul côté. Sur la figure, le diamètre s\'allonge à ses deux bouts.' }, { a: net(3.14 * (D + 2 * e)), m: `C'est la longueur du tour ${r.de}. On demande la différence entre les deux tours.` }, { a: net(3.14 * D), m: `C'est la longueur du tour ${p.de}. On demande la différence entre les deux tours.` }, { a: rep(e), m: 'C\'est la distance entre les deux cercles. Un tour plus large s\'allonge davantage : calcule les deux périmètres.' }, { a: rep(2 * e), m: 'C\'est la différence entre les deux diamètres. On demande la différence entre les deux tours.' }, { a: net(3.14 * (D + e)), m: 'La distance s\'ajoute des deux côtés du diamètre. Puis il restera à comparer les deux tours.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M1"] = "19e2f1";
