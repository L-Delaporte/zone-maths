// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_grid({ vertical, axis, px, py, label }) {
const c = 22, nx = 10, ny = 7, ox = 12, oy = 12;
let inner = '';
for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
if (vertical) {
inner += `<line x1="${ox + axis * c}" y1="${oy - 6}" x2="${ox + axis * c}" y2="${oy + ny * c + 6}" stroke="#2563eb" stroke-width="3"/>`;
inner += this._6svgText(ox + axis * c + 14, oy + ny * c + 2, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
} else {
inner += `<line x1="${ox - 6}" y1="${oy + axis * c}" x2="${ox + nx * c + 6}" y2="${oy + axis * c}" stroke="#2563eb" stroke-width="3"/>`;
inner += this._6svgText(ox + nx * c - 10, oy + axis * c - 6, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
}
inner += `<circle cx="${ox + px * c}" cy="${oy + py * c}" r="4" fill="#dc2626"/>`;
inner += this._6svgText(ox + px * c + 9, oy + py * c - 7, label, { size: 13, fill: '#dc2626', weight: '800' });
return this._6svg(nx * c + 2 * ox, ny * c + 2 * oy, inner, 260);
},
generate6G2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G2';
const W = x => this._6tex(x), A = x => this._6ans(x);
const len = (lo, hi) => (Math.random() < 0.6 ? this.randInt(lo, hi) : this.randInt(lo * 10, hi * 10) / 10);
if (t === 1) {
const sub = this.randChoice(['def', 'dist', 'conserv', 'axes']);
if (sub === 'def') {
const form = this.randChoice(['def', 'nom', 'contre', 'equi', 'figure']);
if (form === 'figure') {
const [P, Q, I] = this._6E_pts(3);
const th = this.randChoice([-25, -15, -8, 0, 8, 15, 25]) * Math.PI / 180;
const sg = this.randChoice([-1, 1]);
const phi = this.randInt(115, 125);
const cx = 170, cy = 128;
const u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)];
const at = (a, b) => [Math.round((cx + a * u[0] + b * n[0]) * 10) / 10, Math.round((cy + a * u[1] + b * n[1]) * 10) / 10];
const noms = this.shuffle(['1', '2', '3', '4']);
const lignes = [
{ nom: noms[0], off: 0, ang: 90, role: 'med' },
{ nom: noms[1], off: 50 * sg, ang: 90, role: 'perp' },
{ nom: noms[2], off: -80 * sg, ang: 90, role: 'bout' },
{ nom: noms[3], off: 0, ang: sg > 0 ? phi : 180 - phi, role: 'obli' }
];
const trait = 'stroke="var(--text-main, #334155)" stroke-width="1.6"';
let s = '';
for (const l of lignes) {
const a = l.ang * Math.PI / 180, va = Math.cos(a), vb = Math.sin(a);
const [x1, y1] = at(l.off - 85 * va, -85 * vb), [x2, y2] = at(l.off + 85 * va, 85 * vb);
s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="1.8"/>`;
const [tx, ty] = at(l.off + 99 * va, 99 * vb);
s += this._6svgText(tx, ty + 4, `(d${'₀₁₂₃₄'[+l.nom]})`, { size: 13, fill: '#2563eb', weight: '700' });
if (l.ang === 90) {
const d = l.off > 0 ? -9 : 9;
const [ax, ay] = at(l.off + d, 0), [bx, by] = at(l.off + d, 9), [ex, ey] = at(l.off, 9);
s += `<polyline points="${ax},${ay} ${bx},${by} ${ex},${ey}" fill="none" ${trait}/>`;
}
}
const [px, py] = at(-80, 0), [qx, qy] = at(80, 0);
s += `<line x1="${px}" y1="${py}" x2="${qx}" y2="${qy}" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/>`;
for (const e of [-80, 80]) {
const [a1, b1] = at(e, -5), [a2, b2] = at(e, 5);
s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="var(--text-main, #0f172a)" stroke-width="2"/>`;
}
for (const e of [-30, 30]) {
const [a1, b1] = at(e - 2, -6), [a2, b2] = at(e + 2, 6);
s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="#dc2626" stroke-width="2"/>`;
}
const [ix, iy] = at(0, 0);
s += `<circle cx="${ix}" cy="${iy}" r="2.6" fill="var(--text-main, #0f172a)"/>`;
const [lpx, lpy] = at(-95, -14), [lqx, lqy] = at(95, -14), [lix, liy] = at(-14 * sg, -17);
s += this._6svgText(lpx, lpy + 4, P, { size: 14, weight: '700' }) + this._6svgText(lqx, lqy + 4, Q, { size: 14, weight: '700' }) + this._6svgText(lix, liy + 4, I, { size: 13, weight: '700' });
const fig = this._6svg(340, 256, s, 340);
const dn = role => `$(d_${lignes.find(l => l.role === role).nom})$`;
const correct = `la droite ${dn('med')}`;
return this._6E_mcq(ch, t, {
title: 'Reconnaître la médiatrice sur une figure',
statement: `Sur la figure codée ci-dessous, le point $${I}$ est le milieu du segment $[${P}${Q}]$.\n${fig}\n**Laquelle de ces droites est la médiatrice du segment $[${P}${Q}]$ ?**`,
hint1: 'La médiatrice d\'un segment doit remplir deux conditions à la fois : être perpendiculaire au segment (codage de l\'angle droit) et passer par son milieu (codage des longueurs égales).',
hint2: `Ici, la droite ${dn('obli')} passe bien par $${I}$, mais elle n'est pas perpendiculaire à $[${P}${Q}]$ : ce n'est pas elle. Regarde maintenant les droites qui portent un angle droit.`,
solution: `**Étape 1 :** les droites ${dn('med')}, ${dn('perp')} et ${dn('bout')} sont perpendiculaires à $[${P}${Q}]$ (angle droit codé) ; ${dn('obli')} ne l'est pas.\n**Étape 2 :** parmi ces trois droites, seule ${dn('med')} passe par le milieu $${I}$ de $[${P}${Q}]$ : ${dn('perp')} coupe le segment ailleurs et ${dn('bout')} passe par une extrémité.\n**Conclusion :** la médiatrice de $[${P}${Q}]$ est ${correct}.`,
skill: 'Chercher',
_v: { k: '6G2.fig', lignes: lignes.map(l => ({ nom: l.nom, off: l.off, ang: l.ang })) }
}, correct, lignes.filter(l => l.role !== 'med').map(l => `la droite $(d_${l.nom})$`));
}
if (form === 'nom') {
const [P, Q] = this._6E_pts(2);
const correct = `la médiatrice du segment $[${P}${Q}]$`;
return this._6E_mcq(ch, t, {
title: 'Nommer la médiatrice',
statement: `La droite $(d)$ est perpendiculaire au segment $[${P}${Q}]$ et passe par son milieu. **Comment appelle-t-on la droite $(d)$ ?**`,
hint1: 'Relis la définition des droites particulières liées à un segment : laquelle est caractérisée par un angle droit et par le milieu ?',
hint2: `Le milieu de $[${P}${Q}]$ est un point, pas une droite ; et $(d)$ coupe $(${P}${Q})$ en formant un angle droit.`,
solution: `Une droite perpendiculaire à un segment en son milieu est, par définition, la **médiatrice** de ce segment.\n**Conclusion :** $(d)$ est ${correct}.`,
skill: 'Communiquer',
_v: { k: '6G2.nom', P, Q }
}, correct, [
`le milieu du segment $[${P}${Q}]$`,
`une parallèle à la droite $(${P}${Q})$`,
`la droite $(${P}${Q})$`
]);
}
if (form === 'contre') {
const [P, Q, I] = this._6E_pts(3);
const manque = this.randChoice(['perp', 'milieu']);
let donnees, _v;
if (manque === 'perp') {
const a = this.randChoice([this.randInt(30, 80), this.randInt(100, 150)]);
donnees = `La droite $(d)$ coupe le segment $[${P}${Q}]$ en son milieu $${I}$, et l'un des angles formés par $(d)$ et $[${P}${Q}]$ mesure $${a}^\\circ$.`;
_v = { k: '6G2.contre', manque, a, P, Q };
} else {
const u = this.randInt(2, 9), v = u + this.randChoice([1, 2, 3, 4, 5]);
const [x, y] = this.randInt(0, 1) ? [u, v] : [v, u];
donnees = `La droite $(d)$ est perpendiculaire au segment $[${P}${Q}]$ et le coupe au point $${I}$, avec $${P}${I} = ${x}$ cm et $${I}${Q} = ${y}$ cm.`;
_v = { k: '6G2.contre', manque, x, y, P, Q };
}
const correct = manque === 'perp'
? `Non, car $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.`
: `Non, car $(d)$ ne passe pas par le milieu de $[${P}${Q}]$.`;
return this._6E_mcq(ch, t, {
title: 'Reconnaître une médiatrice',
statement: `${donnees}\n**La droite $(d)$ est-elle la médiatrice du segment $[${P}${Q}]$ ?**`,
hint1: 'La médiatrice doit remplir deux conditions à la fois : être perpendiculaire au segment et passer par son milieu. Vérifie-les une par une.',
hint2: manque === 'perp'
? `$(d)$ passe bien par le milieu de $[${P}${Q}]$. Regarde maintenant l'angle qu'elle forme avec le segment.`
: `$(d)$ est bien perpendiculaire à $[${P}${Q}]$. Regarde maintenant si $${I}$ est le milieu du segment.`,
solution: manque === 'perp'
? `**Étape 1 :** $(d)$ passe par le milieu $${I}$ de $[${P}${Q}]$ : cette condition est remplie.\n**Étape 2 :** un angle de $${_v.a}^\\circ$ n'est pas un angle droit : $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.\n**Conclusion :** ${correct}`
: `**Étape 1 :** $(d)$ est perpendiculaire à $[${P}${Q}]$ : cette condition est remplie.\n**Étape 2 :** $${P}${I} = ${_v.x}$ cm et $${I}${Q} = ${_v.y}$ cm ne sont pas égales : $${I}$ n'est pas le milieu de $[${P}${Q}]$.\n**Conclusion :** ${correct}`,
skill: 'Raisonner',
_v
}, correct, [
`Oui, car $(d)$ coupe le segment $[${P}${Q}]$.`,
manque === 'perp' ? `Oui, car $(d)$ passe par le milieu de $[${P}${Q}]$.` : `Oui, car $(d)$ est perpendiculaire à $[${P}${Q}]$.`,
manque === 'perp' ? `Non, car $(d)$ ne passe pas par le milieu de $[${P}${Q}]$.` : `Non, car $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.`
]);
}
if (form === 'equi') {
const [P, Q, M] = this._6E_pts(3);
const x = this.randInt(3, 12), pq = this.randInt(2, 2 * x - 1);
const correct = `$${M}$ appartient à la médiatrice du segment $[${P}${Q}]$.`;
return this._6E_mcq(ch, t, {
title: 'Point à égale distance de deux points',
statement: `On a $${P}${Q} = ${pq}$ cm. Le point $${M}$ vérifie $${M}${P} = ${x}$ cm et $${M}${Q} = ${x}$ cm. **Que peut-on affirmer ?**`,
hint1: `Compare les distances $${M}${P}$ et $${M}${Q}$, puis rappelle-toi la propriété caractéristique de la médiatrice.`,
hint2: `$${M}$ est à la même distance de $${P}$ et de $${Q}$. Pour le milieu, compare $${M}${P} + ${M}${Q}$ avec $${P}${Q}$.`,
solution: `**Étape 1 :** $${M}${P} = ${M}${Q} = ${x}$ cm : $${M}$ est équidistant de $${P}$ et de $${Q}$.\n**Étape 2 :** tout point équidistant des extrémités d'un segment appartient à sa médiatrice.\n**Étape 3 :** $${M}$ n'est pas le milieu de $[${P}${Q}]$ : sinon on aurait $${M}${P} + ${M}${Q} = ${P}${Q}$, or $${x} + ${x} = ${2 * x}$ et $${P}${Q} = ${pq}$.\n**Conclusion :** ${correct}`,
skill: 'Raisonner',
_v: { k: '6G2.equi', x, pq, P, Q, M }
}, correct, [
`$${M}$ est le milieu du segment $[${P}${Q}]$.`,
`$${M}$ appartient à la droite $(${P}${Q})$.`,
`$${M}$ appartient à la perpendiculaire à $(${P}${Q})$ passant par $${P}$.`
]);
}
const [P, Q] = this._6E_pts(2);
const correct = `la droite perpendiculaire à $[${P}${Q}]$ en son milieu`;
return this._6E_mcq(ch, t, {
title: 'Définition de la médiatrice',
statement: `**Qu'est-ce que la médiatrice du segment $[${P}${Q}]$ ?**`,
hint1: 'La médiatrice est une droite liée à deux conditions : un angle droit et un point particulier du segment.',
hint2: 'Elle coupe le segment en son milieu.',
solution: `La médiatrice de $[${P}${Q}]$ est ${correct}.`,
skill: 'Communiquer',
_v: { k: '6G2.def', P, Q }
}, correct, [
`la droite perpendiculaire à $[${P}${Q}]$ passant par $${P}$`,
`la droite parallèle à $[${P}${Q}]$ passant par son milieu`,
`la droite $(${P}${Q})$`
]);
}
if (sub === 'dist') {
const [P, Q, M] = this._6E_pts(3);
const x = len(2, 15);
return this._6E_q(ch, t, {
title: 'Propriété de la médiatrice',
statement: `Le point $${M}$ appartient à la médiatrice du segment $[${P}${Q}]$ et $${M}${P} = ${W(x)}$ cm. **Quelle est la longueur $${M}${Q}$, en cm ?**`,
type: 'exact', answer: A(x),
hint1: `Repère sur quelle droite se trouve le point $${M}$ et ce que cela impose à ses distances aux points $${P}$ et $${Q}$.`,
hint2: 'Propriété : tout point de la médiatrice d’un segment est équidistant (à la même distance) des deux extrémités de ce segment.',
solution: `**Étape 1 :** $${M}$ appartient à la médiatrice du segment $[${P}${Q}]$.\n**Étape 2 :** or tout point de la médiatrice d'un segment est équidistant de ses extrémités, donc $${M}${Q} = ${M}${P}$.\n**Conclusion :** $${M}${Q} = ${W(x)}$ cm.`,
_v: { k: '6G2.same', x }
});
}
if (sub === 'conserv') {
const [P, Q, R] = this._6E_pts(3);
const kind = this.randInt(0, 2);
const x = kind === 1 ? this.randInt(15, 165) : len(2, 30);
const txt = [
{ s: `le segment $[${P}${Q}]$ mesure $${W(x)}$ cm. **Combien mesure son symétrique $[${P}'${Q}']$, en cm ?**`, w: 'Les longueurs' },
{ s: `l'angle $\\widehat{${P}${Q}${R}}$ mesure $${x}^\\circ$. **Combien mesure son symétrique $\\widehat{${P}'${Q}'${R}'}$, en degrés ?**`, w: 'Les angles' },
{ s: `la figure $\\mathcal{F}$ a une aire de $${W(x)}$ cm². **Quelle est l'aire de sa symétrique $\\mathcal{F}'$, en cm² ?**`, w: 'Les aires' }
][kind];
return this._6E_q(ch, t, {
title: 'La symétrie axiale conserve les mesures',
statement: `On utilise la symétrie d'axe $(d)$ : ${txt.s}`,
type: 'exact', answer: A(x),
hint1: 'Imagine le pliage le long de l’axe : la figure et son symétrique se superposent-ils exactement ?',
hint2: 'Propriété : la symétrie axiale conserve les longueurs, les mesures d’angles et les aires.',
solution: `**Étape 1 :** la figure et sa symétrique se superposent par pliage le long de $(d)$.\n**Étape 2 :** ${txt.w.toLowerCase()} sont donc ${kind === 1 ? 'conservés' : 'conservées'} par la symétrie axiale.\n**Conclusion :** la mesure cherchée est $${W(x)}$ ${kind === 1 ? 'degrés' : kind === 0 ? 'cm' : 'cm²'}.`,
_v: { k: '6G2.same', x }
});
}
const figs = [
['un carré', '4'], ['un rectangle qui n’est pas un carré', '2'], ['un losange qui n’est pas un carré', '2'],
['un triangle équilatéral', '3'], ['un triangle isocèle qui n’est pas équilatéral', '1'], ['un cercle', 'une infinité'],
['un segment', '2'], ['un parallélogramme quelconque', 'aucun'], ['un hexagone régulier', '6'], ['un triangle quelconque', 'aucun']
];
const idx = this.randInt(0, figs.length - 1);
const correct = figs[idx][1];
const typical = { 0: ['2', '8'], 1: ['4', 'aucun'], 2: ['4', 'aucun'], 3: ['1', '6'], 4: ['3', 'aucun'], 5: ['2', '4'], 6: ['1', 'une infinité'], 7: ['2', '4'], 8: ['3', '12'], 9: ['1', '3'] }[idx];
const pool = typical.concat(this.shuffle(['aucun', '1', '2', '3', '4', '6', 'une infinité'])).filter(o => o !== correct);
const pts = this._6E_pts(6);
const nm = {
0: `le carré $${pts.slice(0, 4).join('')}$`, 1: `le rectangle $${pts.slice(0, 4).join('')}$ (qui n’est pas un carré)`,
2: `le losange $${pts.slice(0, 4).join('')}$ (qui n’est pas un carré)`, 3: `le triangle équilatéral $${pts.slice(0, 3).join('')}$`,
4: `le triangle $${pts.slice(0, 3).join('')}$, isocèle en $${pts[0]}$ mais pas équilatéral`, 5: `un cercle de centre $${pts[0]}$`,
6: `le segment $[${pts[0]}${pts[1]}]$`, 7: `le parallélogramme $${pts.slice(0, 4).join('')}$ (ni rectangle, ni losange)`,
8: `l’hexagone régulier $${pts.join('')}$`, 9: `le triangle $${pts.slice(0, 3).join('')}$, dont les trois côtés ont des longueurs différentes`
}[idx];
const stmt = this.randChoice([
`**Combien d'axes de symétrie possède ${figs[idx][0]} ?**`,
`On considère ${nm}. **Combien possède-t-il d'axes de symétrie ?**`,
`${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} a tracé ${nm} sur une feuille de papier calque. **Selon combien de droites différentes peut-on plier la figure pour que les deux parties se superposent exactement ?**`,
`**Combien de droites sont des axes de symétrie ${nm.startsWith("le ") ? "du " + nm.slice(3) : nm.startsWith("un ") ? "d’" + nm : "de " + nm} ?**`
]);
return this._6E_mcq(ch, t, {
title: 'Axes de symétrie des figures usuelles',
statement: stmt,
hint1: 'Dessine la figure à main levée et cherche toutes les droites de pliage possibles, sans en oublier ni en compter deux fois.',
hint2: 'Un axe de symétrie est une droite de pliage pour laquelle les deux parties se superposent exactement. Pour un polygone, on teste les diagonales et les médiatrices des côtés ; pour un cercle, les droites passant par son centre.',
solution: `On cherche les droites de pliage qui superposent exactement les deux moitiés de la figure.\n**Conclusion :** ${figs[idx][0]} possède **${correct === 'aucun' ? 'aucun axe' : correct === 'une infinité' ? "une infinité d'axes" : correct === '1' ? 'un seul axe' : correct + ' axes'}** de symétrie${correct === 'une infinité' ? ' (toutes les droites passant par son centre)' : ''}.`,
skill: 'Chercher',
_v: { k: '6G2.axes', idx }
}, correct, this.shuffle(pool));
}
if (t === 2) {
const sub = this.randChoice(['grid', 'prop', 'perim']);
if (sub === 'grid') {
const vertical = Math.random() < 0.5;
const [L] = this._6E_pts(1);
let axis, px, py, n;
if (vertical) {
axis = this.randInt(3, 7); n = this.randInt(1, Math.min(axis, 10 - axis));
px = axis + this.randChoice([-1, 1]) * n; py = this.randInt(1, 6);
if (px < 0 || px > 10) px = axis + n;
} else {
axis = this.randInt(2, 5); n = this.randInt(1, Math.min(axis, 7 - axis));
py = axis + this.randChoice([-1, 1]) * n; px = this.randInt(1, 9);
}
const fig = this._6E_grid({ vertical, axis, px, py, label: L });
return this._6E_q(ch, t, {
title: 'Symétrique d’un point sur quadrillage',
statement: `Sur ce quadrillage, on construit le point $${L}'$, symétrique du point $${L}$ par rapport à la droite $(d)$.\n${fig}\n**Combien de carreaux y a-t-il entre $${L}$ et $${L}'$ ?**`,
type: 'exact', answer: A(2 * n),
hint1: `Compte le nombre de carreaux entre $${L}$ et l'axe $(d)$, perpendiculairement à l'axe.`,
hint2: `$${L}'$ est de l'autre côté de $(d)$, à la même distance : l'axe est la médiatrice de $[${L}${L}']$.`,
solution: `$${L}$ est à $${n}$ carreau${n > 1 ? 'x' : ''} de $(d)$, donc $${L}'$ aussi, de l'autre côté. Ils sont séparés de $2 \\times ${n} = ${2 * n}$ carreaux.`,
skill: 'Représenter',
_v: { k: '6G2.grid', vertical, axis, px, py }
});
}
if (sub === 'prop') {
const [P, Q, M] = this._6E_pts(3);
const x = this.randInt(3, 12);
let y; do { y = this.randInt(2, 2 * x - 1); } while (y === x);
const correct = `Il appartient à la médiatrice de $[${P}${Q}]$.`;
return this._6E_mcq(ch, t, {
title: 'Point équidistant de deux points',
statement: `On sait que $${P}${Q} = ${y}$ cm et que $${M}${P} = ${M}${Q} = ${x}$ cm. **Que peut-on affirmer sur le point $${M}$ ?**`,
hint1: `Le point $${M}$ est à la même distance de $${P}$ et de $${Q}$.`,
hint2: 'Propriété caractéristique : les points équidistants des extrémités d’un segment sont sur sa médiatrice.',
solution: `$${M}${P} = ${M}${Q}$ : $${M}$ est équidistant de $${P}$ et $${Q}$, donc il appartient à la médiatrice de $[${P}${Q}]$. (Ce n'est pas le milieu, car $${x} \\neq ${W(y / 2)}$.)`,
_v: { k: '6G2.prop', P, Q }
}, correct, [`Il est le milieu de $[${P}${Q}]$.`, `Il appartient à la droite $(${P}${Q})$.`, `Il est sur le cercle de centre $${P}$ passant par $${Q}$.`]);
}
const [P, Q, R] = this._6E_pts(3);
let a, b, c;
do { a = len(2, 12); b = len(2, 12); c = len(2, 12); } while (!(a < b + c && b < a + c && c < a + b));
return this._6E_q(ch, t, {
title: 'Périmètre du symétrique d’un triangle',
statement: `Le triangle $${P}${Q}${R}$ a pour côtés $${P}${Q} = ${W(a)}$ cm, $${Q}${R} = ${W(b)}$ cm et $${P}${R} = ${W(c)}$ cm. On construit son symétrique $${P}'${Q}'${R}'$ par rapport à une droite $(d)$. **Quel est le périmètre du triangle $${P}'${Q}'${R}'$, en cm ?**`,
type: 'exact', answer: A(a + b + c),
hint1: 'La symétrie axiale conserve les longueurs.',
hint2: 'Le symétrique a donc le même périmètre que le triangle de départ.',
solution: `Les longueurs sont conservées : périmètre $= ${W(a)} + ${W(b)} + ${W(c)} = ${W(this._6r(a + b + c))}$ cm.`,
_v: { k: '6G2.sum', list: [a, b, c] }
});
}
if (t === 3) {
const sub = this.randChoice(['triangle', 'rect', 'axe']);
if (sub === 'triangle') {
const [P, Q, M] = this._6E_pts(3);
const x = len(3, 12);
let y; do { y = this.randInt(2, Math.max(2, Math.floor(2 * x) - 1)); } while (y === x);
return this._6E_q(ch, t, {
title: 'Médiatrice et périmètre',
statement: `Le point $${M}$ est sur la médiatrice de $[${P}${Q}]$, avec $${M}${P} = ${W(x)}$ cm et $${P}${Q} = ${y}$ cm. **Calcule le périmètre du triangle $${M}${P}${Q}$, en cm.**`,
type: 'exact', answer: A(2 * x + y),
hint1: `$${M}$ est sur la médiatrice de $[${P}${Q}]$ : $${M}${Q} = ${M}${P}$.`,
hint2: `Périmètre $= ${M}${P} + ${M}${Q} + ${P}${Q}$.`,
solution: `$${M}${Q} = ${M}${P} = ${W(x)}$ cm.\nPérimètre $= ${W(x)} + ${W(x)} + ${y} = ${W(this._6r(2 * x + y))}$ cm.`,
_v: { k: '6G2.sum', list: [x, x, y] }
});
}
if (sub === 'rect') {
const L = this.randInt(3, 15), l = this.randInt(2, L - 1);
const ask = this.randInt(0, 1);
return this._6E_q(ch, t, {
title: 'Symétrique d’un rectangle',
statement: `Un rectangle de longueur $${L}$ cm et de largeur $${l}$ cm a pour symétrique, par rapport à une droite $(d)$, le rectangle $\\mathcal{R}'$. **${ask === 0 ? "Quelle est l'aire de $\\mathcal{R}'$, en cm²" : "Quel est le périmètre de $\\mathcal{R}'$, en cm"} ?**`,
type: 'exact', answer: A(ask === 0 ? L * l : 2 * (L + l)),
hint1: 'La symétrie axiale conserve les longueurs et les aires.',
hint2: ask === 0 ? `Aire d'un rectangle : $L \\times \\ell$.` : `Périmètre d'un rectangle : $2 \\times (L + \\ell)$.`,
solution: ask === 0 ? `Même aire que le rectangle de départ : $${L} \\times ${l} = ${L * l}$ cm².` : `Même périmètre que le rectangle de départ : $2 \\times (${L} + ${l}) = ${2 * (L + l)}$ cm.`,
_v: { k: '6G2.rect', L, l, ask }
});
}
const [P, U, V] = this._6E_pts(3);
const kind = this.randInt(0, 1);
const ax = this.randChoice(['(d)', '(\\Delta)', `(${U}${V})`]);
const axTxt = `la droite $${ax}$`;
if (kind === 0) {
const correct = `le point $${P}$ lui-même`;
const stmt = this.randChoice([
`Le point $${P}$ appartient à l'axe de symétrie $${ax}$. **Quel est le symétrique de $${P}$ par rapport à $${ax}$ ?**`,
`On construit le symétrique de la figure par rapport à ${axTxt}. Le point $${P}$ est situé sur $${ax}$. **Quel est son symétrique ?**`,
`Le point $${P}$ est sur ${axTxt}. ${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} plie la feuille le long de $${ax}$. **Avec quel point le point $${P}$ se superpose-t-il ?**`,
`Une figure est symétrique par rapport à ${axTxt}. Le point $${P}$ de cette figure est situé sur $${ax}$. **Quel est le symétrique de $${P}$ par rapport à $${ax}$ ?**`
]);
return this._6E_mcq(ch, t, {
title: 'Point situé sur l’axe',
statement: stmt,
hint1: 'Quand on plie le long de l’axe, que devient un point situé sur la ligne de pliage ?',
hint2: 'Un point de l’axe ne bouge pas.',
solution: `Un point de l'axe est son propre symétrique : c'est **${correct}**.`,
_v: { k: '6G2.axe', kind, P }
}, correct, ['il n’a pas de symétrique', `un point de $${ax}$ différent de $${P}$`, `un point situé à $1$ cm de $${P}$`]);
}
const correct = `la médiatrice du segment $[${P}${P}']$`;
const stmt = this.randChoice([
`Le point $${P}'$ est le symétrique du point $${P}$ par rapport à ${axTxt}, et $${P}$ n'est pas sur $${ax}$. **Que représente la droite $${ax}$ pour le segment $[${P}${P}']$ ?**`,
`On a construit le point $${P}'$, symétrique de $${P}$ par rapport à $${ax}$ (le point $${P}$ n'étant pas sur $${ax}$), puis on a tracé le segment $[${P}${P}']$. **Que peut-on dire de $${ax}$ pour ce segment ?**`,
`En pliant la feuille le long de $${ax}$, le point $${P}$ vient se superposer au point $${P}'$, distinct de $${P}$. **Que représente $${ax}$ pour le segment $[${P}${P}']$ ?**`
]);
return this._6E_mcq(ch, t, {
title: 'Axe de symétrie et médiatrice',
statement: stmt,
hint1: `$${ax}$ coupe $[${P}${P}']$ perpendiculairement…`,
hint2: '… et en son milieu.',
solution: `Par définition du symétrique, $${ax}$ est **${correct}**.`,
_v: { k: '6G2.axe', kind, P }
}, correct, [`une droite perpendiculaire à $[${P}${P}']$, sans passer forcément par son milieu`, `une droite passant par le milieu de $[${P}${P}']$, sans lui être forcément perpendiculaire`, `une droite parallèle à $(${P}${P}')$`, `la droite $(${P}${P}')$ elle-même`]);
}
const sub = this.randChoice(['two_med', 'kite', 'cerf']);
if (sub === 'two_med') {
const [P, Q, R, M] = this._6E_pts(4);
const x = len(2, 15);
const ask = this.randInt(0, 1);
return this._6E_q(ch, t, {
title: 'Point commun à deux médiatrices',
statement: `Le point $${M}$ appartient à la fois à la médiatrice de $[${P}${Q}]$ et à la médiatrice de $[${Q}${R}]$. On sait que $${M}${P} = ${W(x)}$ cm. **Calcule ${ask === 0 ? `$${M}${R}$` : `$${M}${P} + ${M}${Q} + ${M}${R}$`}, en cm.**`,
type: 'exact', answer: A(ask === 0 ? x : 3 * x),
hint1: `$${M}$ sur la médiatrice de $[${P}${Q}]$ : $${M}${P} = ${M}${Q}$.`,
hint2: `$${M}$ sur la médiatrice de $[${Q}${R}]$ : $${M}${Q} = ${M}${R}$.`,
solution: `$${M}${P} = ${M}${Q} = ${M}${R} = ${W(x)}$ cm.` + (ask === 0 ? '' : `\nSomme : $3 \\times ${W(x)} = ${W(3 * x)}$ cm.`),
_v: { k: '6G2.twomed', x, ask }
});
}
if (sub === 'kite') {
const [P, Q, C, D] = this._6E_pts(4);
const correct = `la médiatrice de $[${P}${Q}]$`;
return this._6E_mcq(ch, t, {
title: 'Construire une médiatrice avec deux points',
statement: `Les points distincts $${C}$ et $${D}$ vérifient $${C}${P} = ${C}${Q}$ et $${D}${P} = ${D}${Q}$. **Que représente la droite $(${C}${D})$ ?**`,
hint1: `$${C}$ et $${D}$ sont chacun équidistants de $${P}$ et $${Q}$.`,
hint2: 'Deux points distincts suffisent à définir une droite.',
solution: `$${C}$ et $${D}$ appartiennent tous deux à la médiatrice de $[${P}${Q}]$ ; comme ils sont distincts, $(${C}${D})$ est **${correct}**. C'est la méthode de construction au compas.`,
_v: { k: '6G2.kite', P, Q }
}, correct, [`une droite parallèle à $(${P}${Q})$`, `la droite $(${P}${Q})$`, `la perpendiculaire à $(${P}${Q})$ passant par $${P}$`]);
}
const [P, Q, R, S] = this._6E_pts(4);
const a = len(3, 12), b = len(3, 12);
return this._6E_q(ch, t, {
title: 'Quadrilatère obtenu par symétrie',
statement: `Dans le triangle $${P}${Q}${R}$, on a $${P}${R} = ${W(a)}$ cm et $${Q}${R} = ${W(b)}$ cm. Le point $${S}$ est le symétrique de $${R}$ par rapport à la droite $(${P}${Q})$. **Calcule le périmètre du quadrilatère $${P}${R}${Q}${S}$, en cm.**`,
type: 'exact', answer: A(2 * (a + b)),
hint1: `La symétrie d'axe $(${P}${Q})$ laisse $${P}$ et $${Q}$ fixes et envoie $${R}$ sur $${S}$.`,
hint2: `Donc $${P}${S} = ${P}${R}$ et $${Q}${S} = ${Q}${R}$.`,
solution: `$${P}${S} = ${P}${R} = ${W(a)}$ cm et $${Q}${S} = ${Q}${R} = ${W(b)}$ cm.\nPérimètre $= 2 \\times (${W(a)} + ${W(b)}) = ${W(this._6r(2 * (a + b)))}$ cm.`,
_v: { k: '6G2.sum', list: [a, a, b, b] }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G2'];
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
const GRID = 'var(--border-color, #cbd5e1)';
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
const gridBase = (nx, ny, c, ox, oy) => {
let inner = '';
for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="${GRID}" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="${GRID}" stroke-width="1"/>`;
return { inner, X: i => ox + i * c, Y: j => oy + j * c };
};
const LETTERS_AXE = 'ABCDEHIKMOTUVWXY';
const LETTERS_NO = 'FGJLNPQRSZ';
G._6X_origWeight('6G2', 1, 4);
G._6X_add('6G2', 1, function () {
const nYes = this.randInt(1, 4), nNo = 5 - nYes;
const yes = this.shuffle(LETTERS_AXE.split('')).slice(0, nYes);
const no = this.shuffle(LETTERS_NO.split('')).slice(0, nNo);
const list = this.shuffle(yes.concat(no));
return this._6E_q('6G2', 1, {
title: 'Lettres et axes de symétrie',
statement: `On considère les lettres majuscules d'imprimerie (sans empattements) :\n$$${list.map(l => `\\mathsf{${l}}`).join(' \\quad ')}$$\n**Combien de ces lettres possèdent au moins un axe de symétrie ?**`,
type: 'exact', answer: String(nYes), placeholder: 'Ex : 3',
hint1: 'Pour chaque lettre, imagine un pliage vertical, puis un pliage horizontal : les deux moitiés se superposent-elles ?',
hint2: 'Une figure possède un axe de symétrie si, en la pliant le long de cette droite, les deux parties se superposent exactement.',
solution: `**Étape 1 :** on teste chaque lettre.\n• Lettres avec au moins un axe : ${yes.map(l => `$\\mathsf{${l}}$`).join(', ')}.\n• Lettres sans axe : ${no.map(l => `$\\mathsf{${l}}$`).join(', ')}.\n**Conclusion :** **${nYes}** lettre${nYes > 1 ? 's possèdent' : ' possède'} au moins un axe de symétrie.`,
skill: 'Chercher',
_v: { k: '6G2.lettres', list }
});
});
G._6X_origWeight('6G2', 2, 3);
G._6X_add('6G2', 2, function () {
const [P] = this._6E_pts(1);
const x = this.randChoice([this.randInt(2, 20), this.randInt(11, 99) / 10 * 2]);
const xr = Math.round(x * 10) / 10;
return this._6E_q('6G2', 2, {
title: 'Distance d’un point à l’axe de symétrie',
statement: `Le point $${P}'$ est le symétrique du point $${P}$ par rapport à la droite $(d)$, et $${P}${P}' = ${this._6tex(xr)}$ cm. **À quelle distance de la droite $(d)$ se trouve le point $${P}$, en cm ?**`,
type: 'exact', answer: this._6ans(xr / 2), placeholder: 'Ex : 3,5',
hint1: `Fais un schéma : où la droite $(d)$ coupe-t-elle le segment $[${P}${P}']$ ?`,
hint2: `Définition : $${P}'$ est le symétrique de $${P}$ par rapport à $(d)$ lorsque $(d)$ est la médiatrice de $[${P}${P}']$ (perpendiculaire à $[${P}${P}']$ en son milieu).`,
solution: `**Étape 1 :** $(d)$ est la médiatrice de $[${P}${P}']$ : elle coupe ce segment perpendiculairement en son milieu $I$.\n**Étape 2 :** la distance de $${P}$ à $(d)$ est donc $${P}I = ${this._6tex(xr)} \\div 2 = ${this._6tex(xr / 2)}$ cm.\n**Conclusion :** le point $${P}$ est à **$${this._6tex(xr / 2)}$ cm** de $(d)$.`,
skill: 'Raisonner',
_v: { k: '6G2.distaxe', x: xr }
});
});
G._6X_add('6G2', 2, function () {
const nx = 10, ny = 6, axis = 5;
const n = this.randInt(3, 7);
const cells = new Set();
let c = [this.randInt(1, 4), this.randInt(1, 4)];
cells.add(c.join(','));
let guard = 0;
while (cells.size < n && guard++ < 200) {
const [dx, dy] = this.randChoice([[1, 0], [-1, 0], [0, 1], [0, -1]]);
const nc = [c[0] + dx, c[1] + dy];
if (nc[0] < 0 || nc[0] > axis - 1 || nc[1] < 0 || nc[1] > ny - 1) continue;
c = nc; cells.add(c.join(','));
}
const list = [...cells].map(s => s.split(',').map(Number));
const g = gridBase(nx, ny, 22, 12, 12);
let inner = g.inner;
for (const [i, j] of list) inner += `<rect x="${g.X(i)}" y="${g.Y(j)}" width="22" height="22" fill="#f59e0b" fill-opacity="0.75" stroke="#b45309"/>`;
inner += `<line x1="${g.X(axis)}" y1="6" x2="${g.X(axis)}" y2="${g.Y(ny) + 6}" stroke="#2563eb" stroke-width="3"/>` + G._6svgText(g.X(axis) + 14, g.Y(ny) + 2, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
const fig = this._6svg(nx * 22 + 24, ny * 22 + 24, inner, 260);
const m = list.length;
return this._6E_q('6G2', 2, {
title: 'Compléter une figure par symétrie',
statement: `On complète la figure coloriée par son symétrique par rapport à la droite $(d)$.\n${fig}\n**Combien de carreaux la figure complète (figure de départ et son symétrique) couvre-t-elle ?**`,
type: 'exact', answer: String(2 * m), placeholder: 'Ex : 10',
hint1: 'Compte les carreaux de la figure de départ, puis demande-toi combien de carreaux possède son symétrique.',
hint2: 'La symétrie axiale conserve les longueurs et les aires : le symétrique d’une figure lui est superposable.',
solution: `**Étape 1 :** la figure de départ compte $${m}$ carreaux, tous situés à gauche de $(d)$.\n**Étape 2 :** son symétrique a la même aire, donc $${m}$ carreaux, situés à droite de $(d)$ (ils ne se chevauchent pas).\n**Conclusion :** $${m} + ${m} = ${2 * m}$ carreaux.`,
skill: 'Représenter',
_v: { k: '6G2.carreaux', cells: list }
});
});
G._6X_origWeight('6G2', 3, 3);
G._6X_add('6G2', 3, function () {
const nx = 12, ny = 5;
const a = this.randInt(3, 9);
const dmax = Math.min(a, nx - a);
const d = this.randInt(1, dmax) * this.randChoice([-1, 1]);
const x = a + d, y = this.randInt(1, ny - 1);
const g = gridBase(nx, ny, 22, 14, 10);
let inner = g.inner;
for (let i = 0; i <= nx; i++) inner += G._6svgText(g.X(i), g.Y(ny) + 16, String(i), { size: 10, weight: '600' });
inner += `<line x1="${g.X(a)}" y1="4" x2="${g.X(a)}" y2="${g.Y(ny) + 4}" stroke="#2563eb" stroke-width="3"/>` + G._6svgText(g.X(a) + 14, 16, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
inner += `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="4" fill="#dc2626"/>` + G._6svgText(g.X(x) + 9, g.Y(y) - 7, 'M', { size: 13, fill: '#dc2626', weight: '800' });
const fig = this._6svg(nx * 22 + 28, ny * 22 + 32, inner, 300);
const ans = 2 * a - x;
return this._6E_q('6G2', 3, {
title: 'Symétrique sur un quadrillage repéré',
statement: `Les lignes verticales du quadrillage sont numérotées de $0$ à $${nx}$. L'axe $(d)$ est la ligne numéro $${a}$.\n${fig}\n**Sur quelle ligne verticale (donner son numéro) se trouve le point $M'$, symétrique de $M$ par rapport à $(d)$ ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 7',
hint1: `Compte de combien de carreaux $M$ est éloigné de l'axe, et de quel côté.`,
hint2: 'Un point et son symétrique sont de part et d’autre de l’axe, à la même distance de l’axe, sur une même perpendiculaire à l’axe.',
solution: `**Étape 1 :** $M$ est sur la ligne $${x}$, donc à $${Math.abs(d)}$ carreau${Math.abs(d) > 1 ? 'x' : ''} ${d > 0 ? 'à droite' : 'à gauche'} de l'axe (ligne $${a}$).\n**Étape 2 :** $M'$ est à la même distance, de l'autre côté : ${d > 0 ? `$${a} - ${Math.abs(d)} = ${ans}$` : `$${a} + ${Math.abs(d)} = ${ans}$`}.\n**Conclusion :** $M'$ est sur la ligne verticale numéro **${ans}** (même ligne horizontale que $M$).`,
skill: 'Représenter',
_v: { k: '6G2.repere', a, x }
});
});
G._6X_add('6G2', 3, function () {
const [P, Q, R] = this._6E_pts(3);
let a, b;
do { a = this.randInt(25, 110); b = this.randInt(25, 110); } while (a + b > 160);
return this._6E_q('6G2', 3, {
title: 'Symétrie axiale et angles d’un triangle',
statement: `Le triangle $${P}'${Q}'${R}'$ est le symétrique du triangle $${P}${Q}${R}$ par rapport à une droite $(d)$. On sait que $${ang(Q, P, R)} = ${a}^\\circ$ et $${ang(P, Q, R)} = ${b}^\\circ$. **Combien mesure l'angle $${ang(P + "'", R + "'", Q + "'")}$, en degrés ?**`,
type: 'exact', answer: String(180 - a - b), placeholder: 'Ex : 50',
hint1: `Cherche d'abord l'angle $${ang(P, R, Q)}$ dans le triangle de départ, puis utilise la symétrie.`,
hint2: 'La symétrie axiale conserve les mesures d’angles ; dans un triangle, la somme des mesures des trois angles vaut $180^\\circ$.',
solution: `**Étape 1 :** dans le triangle $${P}${Q}${R}$ : $${ang(P, R, Q)} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.\n**Étape 2 :** la symétrie axiale conserve les angles, donc $${ang(P + "'", R + "'", Q + "'")} = ${ang(P, R, Q)}$.\n**Conclusion :** $${ang(P + "'", R + "'", Q + "'")} = ${180 - a - b}^\\circ$.`,
skill: 'Raisonner',
_v: { k: '6G2.angtri', a, b }
});
});
G._6X_origWeight('6G2', 4, 3);
G._6X_add('6G2', 4, function () {
const e = this.randInt(2, 9), x = this.randInt(1, Math.min(6, e - 1));
const [A] = this._6E_pts(1);
return this._6E_q('6G2', 4, {
title: 'Deux symétries successives',
statement: `Les droites $(d_1)$ et $(d_2)$ sont parallèles et distantes de $${e}$ cm. Le point $${A}$ est à $${x}$ cm de $(d_1)$, du côté opposé à $(d_2)$. On construit $${A}'$, symétrique de $${A}$ par rapport à $(d_1)$, puis $${A}''$, symétrique de $${A}'$ par rapport à $(d_2)$. **Calcule la distance $${A}${A}''$, en cm.**`,
type: 'exact', answer: String(2 * e), placeholder: 'Ex : 12',
hint1: `Trace une perpendiculaire commune aux deux droites passant par $${A}$ et place dessus $${A}$, puis $${A}'$. À quelle distance de $(d_2)$ se trouve $${A}'$ ?`,
hint2: 'Le symétrique d’un point est sur la perpendiculaire à l’axe passant par ce point, de l’autre côté, à la même distance de l’axe.',
solution: `Les trois points sont sur une même perpendiculaire aux deux droites.\n**Étape 1 :** $${A}$ est à $${x}$ cm de $(d_1)$, donc $${A}'$ aussi, de l'autre côté : $${A}${A}' = 2 \\times ${x} = ${2 * x}$ cm.\n**Étape 2 :** $${A}'$ est à $${e} - ${x} = ${e - x}$ cm de $(d_2)$, donc $${A}''$ aussi, de l'autre côté : $${A}'${A}'' = 2 \\times ${e - x} = ${2 * (e - x)}$ cm.\n**Étape 3 :** $${A}${A}'' = ${2 * x} + ${2 * (e - x)} = ${2 * e}$ cm.\n**Conclusion :** $${A}${A}'' = ${2 * e}$ cm, le double de la distance entre les deux droites.`,
skill: 'Chercher',
_v: { k: '6G2.deuxsym', e, x }
});
});
G._6X_add('6G2', 4, function () {
const n = this.randInt(5, 12);
const names = { 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 11: 'hendécagone', 12: 'dodécagone' };
const c = this.randInt(2, 15, [n]), ask = this.randChoice(['axes', 'axes', 'depuisP', 'perimetre', 'cote', 'cote'].concat(n % 2 ? [] : ['sommets'])), un = `un ${names[n]} régulier ($${n}$ côtés)`;
const DEF = '*Dans un polygone régulier, tous les côtés ont la même longueur et tous les angles ont la même mesure.*\n', AXES = `un polygone régulier a autant d'axes de symétrie que de côtés`;
const [question, rep, etape, erreurs] = {
axes: [`**Combien d'axes de symétrie possède ${un} ?**`, n, '', [[2 * n, 'As-tu compté deux fois certains axes ? Suis chaque droite de part en part : elle traverse tout le polygone.'], [n / 2, 'Il manque des axes. Certains passent par les sommets, d\'autres par les milieux des côtés.'], [2, 'Il y a d\'autres axes que l\'axe vertical et l\'axe horizontal. Tourne la figure.'], [1, 'Il y a d\'autres axes que l\'axe vertical. Tourne la figure.']]],
depuisP: [`Un polygone régulier a un périmètre de $${n * c}$ cm. Chacun de ses côtés mesure $${c}$ cm. **Combien d'axes de symétrie possède-t-il ?**`, n, `il a $${n * c} \\div ${c} = ${n}$ côtés.`, [[n * c, 'C\'est le périmètre, en centimètres. Combien le polygone a-t-il de côtés ?'], [c, 'C\'est la longueur d\'un côté. Combien le polygone a-t-il de côtés ?'], [n * c - c, 'Tu as soustrait. Combien de fois la longueur d\'un côté tient-elle dans le périmètre ?'], [2 * n, 'As-tu compté deux fois certains axes ? Suis chaque droite de part en part : elle traverse tout le polygone.']]],
perimetre: [`Un polygone régulier possède $${n}$ axes de symétrie. Chacun de ses côtés mesure $${c}$ cm. **Quel est son périmètre, en cm ?**`, n * c, `il a donc $${n}$ côtés, tous de $${c}$ cm : son périmètre est $${n} \\times ${c} = ${n * c}$ cm.`, [[n + c, 'Tu as additionné. Le périmètre est la longueur du tour : combien de côtés faut-il compter ?'], [n, 'C\'est le nombre d\'axes. Que dit-il du nombre de côtés ?'], [4 * c, 'Tu as compté quatre côtés. Ce polygone n\'est pas un carré : combien a-t-il de côtés ?'], [2 * n * c, 'As-tu compté deux côtés pour chaque axe ? Vérifie avec un carré : combien a-t-il d\'axes ?']]],
cote: [`Un polygone régulier possède $${n}$ axes de symétrie. Son périmètre est de $${n * c}$ cm. **Quelle est la longueur d'un de ses côtés, en cm ?**`, c, `il a donc $${n}$ côtés de même longueur : chacun mesure $${n * c} \\div ${n} = ${c}$ cm.`, [[n, 'C\'est le nombre d\'axes. Que dit-il du nombre de côtés ?'], [n * c - n, 'Tu as soustrait. Le périmètre est partagé en côtés de même longueur.'], [n * c / 4, 'Tu as compté quatre côtés. Ce polygone n\'est pas un carré : combien a-t-il de côtés ?'], [n * c / 2, 'As-tu divisé le périmètre par $2$ ? Combien de côtés faut-il compter ?'], [2 * c, 'As-tu compté un côté pour deux axes ? Vérifie avec un carré : combien a-t-il d\'axes ?']]],
sommets: [`On considère ${un}. **Combien de ses axes de symétrie passent par deux sommets ?**`, n / 2, `un axe qui passe par un sommet passe aussi par le sommet opposé : il y a $${n} \\div 2 = ${n / 2}$ axes de cette sorte. Les $${n / 2}$ autres passent par les milieux de deux côtés opposés.`, [[n, 'C\'est le nombre total d\'axes, ou le nombre de sommets. Chaque axe cherché passe par combien de sommets ?'], [2, 'Il y en a d\'autres. Trace une droite par chaque sommet et par le centre.'], [1, 'Il y en a d\'autres. Trace une droite par chaque sommet et par le centre.'], [2 * n, 'Chaque axe cherché passe par deux sommets : ne le compte pas deux fois.']]]
}[ask], vus = [rep];
return this._6E_q('6G2', 4, {
title: 'Axes de symétrie d’un polygone régulier',
statement: `${DEF}${question}`,
type: 'exact', answer: String(rep), placeholder: 'Ex : 4',
fautes: erreurs.filter(([x]) => Number.isInteger(x) && !vus.includes(x) && vus.push(x)).map(([x, m]) => ({ a: String(x), m })),
hint1: 'Commence par des cas connus : combien d’axes pour le triangle équilatéral ? pour le carré ? Cherche une régularité.',
hint2: ask === 'sommets' ? 'Trace la droite qui passe par un sommet et par le centre. Où ressort-elle ?' : ask === 'axes' ? 'Dans un polygone régulier, la médiatrice de chaque côté et la droite joignant chaque sommet au centre sont des axes de symétrie.' : 'Le nombre d\'axes de symétrie et le nombre de côtés d\'un polygone régulier sont liés. Le périmètre est la somme de tous les côtés.',
solution: `**Étape 1 :** cas connus : triangle équilatéral, $3$ axes ; carré, $4$ axes ; hexagone régulier, $6$ axes. En général, ${AXES}.\n**Étape 2 :** ${etape || `ici, le polygone a $${n}$ côtés. ${n % 2 === 0 ? `$${n / 2}$ axes passent par deux sommets opposés et $${n / 2}$ axes sont des médiatrices de deux côtés opposés.` : 'Chaque axe passe par un sommet et par le milieu du côté opposé.'}`}\n**Conclusion :** ${ask === 'perimetre' || ask === 'cote' ? `la longueur cherchée est **$${rep}$ cm**.` : `il y a **${rep}** axes${ask === 'sommets' ? ' de cette sorte' : ' de symétrie'}.`}`,
skill: 'Raisonner',
_v: { k: '6G2.polyreg', n, c, ask }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6G2() {
const h = rnd(2, 6), AB = 2 * h, MA = rnd(h + 1, h + 6, [AB]), entier = Math.random() < 0.67, debut = Math.random() < 0.5;
const egales = { t: `$M$ est sur la médiatrice de $[AB]$, donc $MB = MA = ${MA}$ cm.`, c: `MB = ${MA}` };
const moitie = { t: `$I$ est sur la médiatrice, donc $IA = AB = ${AB}$ cm.`, c: `IA = ${AB}` };
const lignes = entier
? [...(debut ? [moitie, egales] : [egales, moitie]), { t: `Le trajet $M \\to A \\to I$ mesure $${MA} + ${AB} = ${MA + AB}$ cm.`, c: `MA + IA = ${MA + AB}` }]
: [egales, { t: `$I$ est sur la médiatrice, donc $IB = IA = ${h}$ cm.`, c: `IB = ${h}` }, { t: `Donc $AB = ${h}$ cm.`, c: `AB = ${h}` }];
return Object.assign({
type: 'relations', sujet: 'médiatrice', lignes, v: { MA, MB: MA, AB, IA: h, IB: h },
intro: `La médiatrice de $[AB]$ coupe ce segment en $I$. $M$ est un autre point de cette médiatrice, avec $${entier ? `AB = ${AB}` : `IA = ${h}`}$ cm et $MA = ${MA}$ cm. Voici le travail ${de(nom())}.`,
indice: 'Place $I$ sur un dessin.', indice2: 'La médiatrice coupe le segment en son milieu, à angle droit.'
}, entier ? {
fausse: debut ? 1 : 2, demande: 'Combien mesure $IA$, en centimètres ?', reponse: h, cible: 'IA',
pourquoi: '$I$ est à égale distance de $A$ et de $B$ : c\'est le **milieu** de $[AB]$.',
correction: `$IA = ${AB} \\div 2 = ${h}$ cm, et le trajet mesure $${MA} + ${h} = ${MA + h}$ cm.`
} : {
fausse: 3, demande: 'Combien mesure $AB$, en centimètres ?', reponse: AB, cible: 'AB',
pourquoi: '$I$ est le **milieu** de $[AB]$ : le segment entier contient deux fois la longueur $IA$.',
correction: `$AB = 2 \\times ${h} = ${AB}$ cm.`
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
const pl = G.atelier.pl;
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const fig = G.atelierFigures.fig;
const point = G.atelierFigures.point;
const angle = G.atelierFigures.angle;
const droit = G.atelierFigures.droit;
const fleche = G.atelierFigures.fleche;
const cote = G.atelierFigures.cote;
const AXE = { d: '8 5', w: 2.4, c: C.orange };
const BLEU = { fond: C.bleu, c: C.bleu, f: 0.3 }, ROUGE = { fond: C.rouge, c: C.rouge, f: 0.3 };
const egal = (P, Q) => P[0] === Q[0] && P[1] === Q[1];
const distincts = (l) => l.every((P, i) => l.every((Q, j) => i === j || !egal(P, Q)));
const cx = (n) => `$${n}$ ${pl(n, 'carreau', 'carreaux')}`;
const quad = (nx, ny, u) => {
let s = ''; const o = { c: C.gris, w: 0.6 };
for (let i = 0; i <= nx; i++) s += L(i * u, 0, i * u, ny * u, o);
for (let j = 0; j <= ny; j++) s += L(0, j * u, nx * u, j * u, o);
return s;
};
const image = (a, [x, y]) => (a.t === 'v' ? [2 * a.k - x, y] : a.t === 'h' ? [x, 2 * a.k - y] : a.t === 'm' ? [a.k - y, a.k - x] : [y - a.k, x + a.k]);
const cote1 = (a, [x, y]) => (a.t === 'v' ? x - a.k : a.t === 'h' ? y - a.k : a.t === 'm' ? x + y - a.k : y - x - a.k);
const traceAxe = (a, nx, ny, u) => {
if (a.t === 'v') return L(a.k * u, -8, a.k * u, ny * u + 8, AXE) + T(a.k * u, -14, '(d)', { c: C.orange });
if (a.t === 'h') return L(-8, a.k * u, nx * u + 8, a.k * u, AXE) + T(nx * u + 24, a.k * u + 5, '(d)', { c: C.orange });
const m = a.t === 'm', x0 = Math.max(0, m ? a.k - ny : -a.k), x1 = Math.min(nx, m ? a.k : ny - a.k), y = (x) => (m ? a.k - x : x + a.k), e = 7;
return L(x0 * u - e, y(x0) * u + (m ? e : -e), x1 * u + e, y(x1) * u + (m ? -e : e), AXE) + T(x1 * u + 24, y(x1) * u + (m ? -6 : 14), '(d)', { c: C.orange });
};
const nomAxe = (a) => ({ v: 'verticale', h: 'horizontale', m: 'en diagonale, qui monte vers la droite', d: 'en diagonale, qui descend vers la droite' })[a.t];
const ouAxe = (a) => nomAxe(a) + (a.t === 'v' ? `, sur la colonne ${a.k}` : a.t === 'h' ? `, sur la ligne ${a.k}` : `, et passe par le point ${place(a.t === 'm' ? [a.k - Math.floor(a.k / 2), Math.floor(a.k / 2)] : [4, 4 + a.k])}`);
const pion = (P, u, s, c) => cercle(P[0] * u, P[1] * u, 9.5, { fond: c, c, f: 1, w: 1 }) + T(P[0] * u, P[1] * u + 4.5, s, { t: 12, g: 700, c: C.fond });
const place = (P) => `colonne ${P[0]}, ligne ${P[1]}`;
const numerote = (l) => melange(l.map(([P, m], i) => ({ P, m, bon: !i }))).map((x, i) => Object.assign(x, { n: i + 1 }));
const reperage = (l) => `Les lignes se comptent du haut vers le bas, les colonnes de gauche à droite, à partir de 0. ${l}`;
const mil = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const reg = (n, R, t = -90) => Array.from({ length: n }, (_, k) => [R * Math.cos((t + 360 * k / n) * Math.PI / 180), R * Math.sin((t + 360 * k / n) * Math.PI / 180)]);
const quadri = (S, d, m) => { const [A, B, D, E] = S; return [['une diagonale', A, D, d], ['l\'autre diagonale', B, E, d], ['la droite des milieux de deux côtés opposés', mil(A, B), mil(D, E), m], ['la droite des milieux des deux autres côtés', mil(B, D), mil(E, A), m]]; };
const FIGURES = [
() => { const S = [[-55, -55], [55, -55], [55, 55], [-55, 55]]; return { nom: 'ce carré', S, l: quadri(S, true, true).concat([['la droite qui joint un sommet et le milieu d\'un côté', S[0], mil(S[2], S[3]), false]]) }; },
() => { const w = rnd(70, 84), h = rnd(36, 48), S = [[-w, -h], [w, -h], [w, h], [-w, h]]; return { nom: 'ce rectangle, qui n\'est pas un carré', S, l: quadri(S, false, true) }; },
() => { const w = rnd(76, 88), h = rnd(38, 50), S = [[-w, 0], [0, -h], [w, 0], [0, h]]; return { nom: 'ce losange, qui n\'est pas un carré', S, l: quadri(S, true, false) }; },
() => { const S = [[-80, 42], [40, 42], [80, -42], [-40, -42]]; return { nom: 'ce parallélogramme, qui n\'est ni un rectangle ni un losange', S, l: quadri(S, false, false) }; },
() => { const S = reg(3, 66); return { nom: 'ce triangle équilatéral', S, l: S.map((P, i) => ['la droite qui joint un sommet et le milieu du côté opposé', P, mil(S[(i + 1) % 3], S[(i + 2) % 3]), true]).concat([['la droite des milieux de deux côtés', mil(S[0], S[1]), mil(S[0], S[2]), false]]) }; },
() => { const S = [[0, -68], [42, 50], [-42, 50]]; return { nom: 'ce triangle isocèle, qui n\'est pas équilatéral', S, l: S.map((P, i) => ['la droite qui joint un sommet et le milieu du côté opposé', P, mil(S[(i + 1) % 3], S[(i + 2) % 3]), !i]) }; },
() => { const S = [[-40, -40], [40, -40], [84, 40], [-84, 40]]; return { nom: 'ce trapèze, dont les deux côtés penchés ont la même longueur', S, l: quadri(S, false, false).map((d, i) => (i === 2 ? [d[0], d[1], d[2], true] : d)) }; },
() => { const S = reg(6, 64, 0); return { nom: 'cet hexagone régulier', S, l: [0, 1].map((i) => ['une grande diagonale', S[i], S[i + 3], true]).concat([[1, 4], [2, 5]].map(([i, j]) => ['la droite des milieux de deux côtés opposés', mil(S[i], S[(i + 1) % 6]), mil(S[j], S[(j + 1) % 6]), true]), [['une petite diagonale', S[0], S[2], false], ['une petite diagonale', S[1], S[5], false]]) }; }
];
const FORMES = [[[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], [[0, 0], [3, 2], [3, 3], [0, 3]], [[0, 0], [1, 0], [3, 3], [0, 3]], [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [3, 2], [3, 3], [0, 3]], [[0, 1], [2, 0], [3, 3], [1, 3]]];
const cases = (cells, nx, ny, u, c = C.bleu, o = {}) => cells.map(([i, j]) => rect(i * u, j * u, u, u, Object.assign({ fond: c, f: 0.45, c, w: 1.2 }, o))).join('');
const cle = (P) => P.join(',');
const heure = (h, m) => `${h} h ${String(m).padStart(2, '0')}`;
const remarques = (q, o) => {
const S = q.statement.replace(/<[^>]*>/g, ' '), N = o.nombres(S), d = (x) => o.decimal(x, 2), titre = q.title.replace(/’/g, '\'');
const rep1 = Number(String(q.answer).replace(',', '.'));
switch (titre) {
case 'Axes de symétrie des figures usuelles': {
const F = [[/rectangle \$|un rectangle/, /^4$/, 'Tu as peut-être compté les diagonales. Plie une feuille le long d\'une diagonale : les coins ne se superposent pas.'], [/losange \$|un losange/, /^4$/, 'Tu as peut-être compté les médiatrices des côtés. Imagine le pli : les sommets d\'un losange ne se superposent pas ainsi.'],
[/parallélogramme/, /^[24]$/, 'Une diagonale partage bien la figure en deux triangles identiques. Mais quand on plie, ils ne se superposent pas.']].find(([f]) => f.test(S) && !(/parallélogramme/.test(S) && !/parallélogramme/.test(f.source)));
return [...(F ? [{ a: F[1], m: F[2] }] : []),
...(/cercle/.test(S) ? [{ a: /^\d+$/, m: 'Tu as peut-être imaginé quelques plis seulement. Plie un disque en deux, puis recommence en le tournant un peu : que remarques-tu ?' }] : []),
{ a: /aucun/, m: 'Imagine la figure découpée dans du papier : cherche au moins un pli qui pose une moitié exactement sur l\'autre.' },
{ a: /infinité/, m: 'Cela voudrait dire qu\'on peut plier dans toutes les directions. Essaie avec un pli très penché.' },
{ a: /^\d+$/, m: 'Imagine chaque pli, l\'un après l\'autre : les deux parties doivent se superposer exactement, et une même droite ne se compte qu\'une fois.' }];
}
case 'Définition de la médiatrice':
return [{ a: /parallèle/, m: 'La médiatrice coupe le segment. Une droite parallèle au segment ne le coupe pas à angle droit.' }, { a: /passant par [A-Z]$/, m: 'L\'angle droit est là, mais cette droite passe par une extrémité. Où la médiatrice coupe-t-elle le segment ?' },
{ a: /^Toute droite passant/, m: 'Une droite penchée peut aussi passer par le milieu. Il manque une condition sur l\'angle.' }, { a: /^Toute droite perp/, m: 'Il existe beaucoup de perpendiculaires à un segment. Il manque une condition sur l\'endroit où elle le coupe.' }, { a: /^[Ll]a droite \([A-Z]+\)$/, m: 'C\'est la droite qui porte le segment. La médiatrice, elle, le coupe à angle droit.' }];
case 'Nommer la médiatrice':
return [{ a: /^le milieu/, m: 'Le milieu est un point. Ici, on nomme une droite.' }, { a: /parallèle/, m: 'La droite $(d)$ coupe le segment à angle droit : elle ne peut pas lui être parallèle.' }, { a: /^la droite/, m: 'Cette droite porte le segment. La droite $(d)$, elle, le coupe à angle droit.' }];
case 'Reconnaître une médiatrice':
return [{ a: /^Oui/, m: 'Une seule condition ne suffit pas. La médiatrice doit être perpendiculaire au segment, et aussi passer par son milieu.' }, { a: /^Non/, m: 'Relis l\'énoncé : la condition que tu cites est bien remplie. Vérifie l\'autre.' }];
case 'Reconnaître la médiatrice sur une figure':
return [{ a: /./, m: 'Cette droite ne remplit pas les deux conditions. Cherche le codage de l\'angle droit, puis le milieu du segment.' }];
case 'Point à égale distance de deux points': case 'Point équidistant de deux points':
return [{ a: /milieu/, m: 'Le milieu est à égale distance des extrémités, mais il est sur le segment : chaque distance vaudrait la moitié de la longueur. Compare.' }, { a: /cercle/, m: 'Pour cela, il faudrait que les deux longueurs mesurées depuis ce centre soient égales. Compare-les.' },
{ a: /perpendiculaire/, m: 'Un point de cette droite est plus près d\'une extrémité que de l\'autre. Compare les deux distances données.' }, { a: /droite/, m: 'Sur cette droite, un seul point est à égale distance des deux extrémités : le milieu. Compare les longueurs données.' }];
case 'Axe de symétrie et médiatrice':
return [{ a: /parallèle/, m: 'Relie un point et son symétrique : ce segment traverse l\'axe. Il ne lui est donc pas parallèle.' }, { a: /elle-même/, m: 'Cette droite passe par le point et par son symétrique. L\'axe, lui, la coupe.' }, { a: /./, m: 'Une seule condition ne suffit pas. Quand on plie, les deux moitiés du segment se superposent, et les deux angles aussi.' }];
case 'Point situé sur l\'axe':
return [{ a: /pas de symétrique/, m: 'Tout point a un symétrique. Imagine le pli : où va un point posé juste sur le pli ?' }, { a: /./, m: 'Pose ton doigt sur le pli, puis plie la feuille : un point du pli se déplace-t-il ?' }];
case 'Défi : Construire une médiatrice avec deux points':
return [{ a: /parallèle/, m: 'Fais un dessin avec les deux longueurs égales : la droite obtenue traverse le segment.' }, { a: /passant par/, m: 'Une extrémité du segment n\'est pas à égale distance des deux extrémités. Cette droite ne peut donc pas convenir.' }, { a: /^la droite \(/, m: 'C\'est la droite qui porte le segment. Les deux points donnés sont-ils sur ce segment ?' }];
case 'Lettres et axes de symétrie': {
const l = (S.match(/mathsf\{([A-Z])\}/g) || []).map((x) => x[7]), n = (s) => l.filter((x) => s.includes(x)).length, t = l.find((x) => 'NSZ'.includes(x));
return [...(t ? [{ a: String(rep1 + n('NSZ')), m: `As-tu compté la lettre ${t} ? Si on la plie, les deux moitiés ne se superposent pas : elle se superpose à elle-même en tournant, pas en pliant.` }] : []),
...(n('AHIMOTUVWXY') === n('BCDEHIKOX') ? [{ a: String(n('BCDEHIKOX')), m: 'As-tu cherché les axes dans une seule direction ? Essaie un pli vertical, puis un pli horizontal, pour chaque lettre.' }] : [{ a: String(n('AHIMOTUVWXY')), m: 'As-tu cherché seulement les axes verticaux ? Essaie aussi un pli horizontal pour chaque lettre.' }, { a: String(n('BCDEHIKOX')), m: 'As-tu cherché seulement les axes horizontaux ? Essaie aussi un pli vertical pour chaque lettre.' }]),
{ a: String(5 - rep1), m: 'C\'est le nombre de lettres qui n\'ont pas d\'axe. Relis la question.' }];
}
case 'La symétrie axiale conserve les mesures': case 'Propriété de la médiatrice': case 'Propriété caractéristique': {
const x = N[N.length - 1], M = /conserve/.test(titre) ? 'Le symétrique se superpose à la figure de départ quand on plie. Rien n\'est agrandi, rien n\'est réduit.' : 'Tu as peut-être pensé au segment entier. Ici, on compare les distances du point aux deux extrémités.';
return [{ a: [d(2 * x), d(x / 2)], m: M }];
}
case 'Conservation par symétrie':
return [{ a: '12', m: 'C\'est l\'aire, en cm². On demande le périmètre.' }, { a: ['34.8', '8.7'], m: 'Le symétrique se superpose à la figure de départ : rien n\'est agrandi, rien n\'est réduit.' }];
case 'Axes de symétrie':
return [{ a: '4', m: 'Tu as peut-être compté les diagonales. Plie une feuille le long d\'une diagonale : les coins ne se superposent pas.' }, { a: '1', m: 'Imagine les deux plis possibles, dans la longueur puis dans la largeur.' }];
case 'Défi : Point équidistant':
return [{ a: '180', m: 'Ce serait un angle plat, avec $P$ sur la droite $(AB)$. Fais un dessin : où est $P$ ?' }, { a: ['45', '60'], m: 'Ne lis pas l\'angle sur un dessin rapide. Sur quelle droite particulière le point $P$ se trouve-t-il ?' }];
case 'Symétrique d\'un point sur quadrillage':
return [{ a: String(rep1 / 2), m: 'C\'est la distance du point à l\'axe. On demande la distance entre le point et son symétrique.' }, { a: [String(rep1 + 1), ...(rep1 > 2 ? [String(rep1 - 1)] : [])], m: 'Compte les carreaux traversés, et non les lignes du quadrillage.' }];
case 'Compléter une figure par symétrie':
return [{ a: String(rep1 / 2), m: 'C\'est le nombre de carreaux de la figure de départ. La figure complète contient aussi son symétrique.' }, { a: [String(rep1 - 1), String(rep1 - 2)], m: 'Compte de nouveau. L\'axe est entre deux carreaux : aucun carreau ne sert à la fois des deux côtés.' }];
case 'Périmètre du symétrique d\'un triangle': {
const [a, b, c] = N;
return [{ a: d(2 * (a + b + c)), m: 'C\'est le total des deux triangles. On demande le périmètre du symétrique seul.' }, { a: [d(a + b), d(b + c), d(a + c)], m: 'Tu as additionné deux côtés seulement. Un triangle en a trois.' }];
}
case 'Distance d\'un point à l\'axe de symétrie':
return [{ a: d(2 * rep1), m: 'C\'est la distance entre les deux points. L\'axe est au milieu, entre eux.' }, { a: d(4 * rep1), m: 'Tu as multiplié par deux. Le point est plus près de l\'axe que de son symétrique.' }];
case 'Médiatrice et périmètre': {
const [x, y] = N.slice(-2);
return [{ a: d(x + y), m: 'Tu as additionné deux longueurs. Un triangle a trois côtés : la médiatrice donne le troisième.' }, { a: d(2 * x), m: 'C\'est la somme des deux côtés égaux. Il reste un côté à ajouter.' }, { a: d(x + 2 * y), m: 'Tu as compté deux fois le mauvais côté. Quelles longueurs la médiatrice rend-elle égales ?' }];
}
case 'Symétrique d\'un rectangle': {
const [a, b] = N, aire = /aire/.test(S), A = a * b, P = 2 * (a + b);
return [{ a: String(aire ? P : A), m: aire ? 'C\'est le périmètre, en cm. On demande l\'aire, en cm².' : 'C\'est l\'aire, en cm². On demande le périmètre, en cm.' }, { a: String(a + b), m: 'C\'est la somme de la longueur et de la largeur. Relis ce qu\'on demande.' }, { a: String(2 * rep1), m: 'C\'est le total des deux rectangles. On demande la mesure du symétrique seul.' }];
}
case 'Symétrique sur un quadrillage repéré': {
const a = o.nombres(S.match(/ligne numéro \$(\d+)\$/)[1])[0], x = 2 * a - rep1;
return [{ a: String(x), m: 'C\'est la ligne de $M$. On cherche celle de son symétrique, de l\'autre côté de l\'axe.' }, { a: String(a), m: 'C\'est la ligne de l\'axe. Le point $M$ n\'est pas sur l\'axe, donc son symétrique non plus.' },
{ a: String(Math.abs(x - a)), m: 'C\'est un nombre de carreaux entre $M$ et l\'axe. On demande le numéro de la ligne où se trouve $M\'$.' }, { a: String(Math.abs(2 * x - a)), m: 'Compte à partir de l\'axe, et non à partir de $M$, en passant de l\'autre côté.' }];
}
case 'Symétrie axiale et angles d\'un triangle': {
const [a, b] = N.slice(-2);
return [{ a: [String(a), String(b)], m: 'C\'est l\'un des angles donnés. Repère le sommet de l\'angle demandé, puis le sommet qui lui correspond dans le triangle de départ.' }, { a: String(a + b), m: 'C\'est la somme des deux angles connus. Les trois angles d\'un triangle font ensemble $180^\\circ$.' }];
}
case 'Défi : Point commun à deux médiatrices': {
const x = N[N.length - 1];
return [/\+/.test(S.split('Calcule')[1] || '') ? { a: d(x), m: 'C\'est une seule des trois distances. On demande leur somme.' } : { a: d(3 * x), m: 'C\'est la somme des trois distances. On en demande une seule.' }, { a: d(2 * x), m: 'Écris une égalité pour chaque médiatrice : elles comparent des distances, elles ne les doublent pas.' }];
}
case 'Défi : Quadrilatère obtenu par symétrie': {
const [a, b] = N.slice(-2);
return [{ a: d(a + b), m: 'Tu as additionné deux côtés. Le quadrilatère en a quatre : que devient chaque côté par la symétrie ?' }, { a: [d(2 * a + b), d(a + 2 * b)], m: 'Il manque un côté. Fais un dessin, puis fais le tour du quadrilatère.' }];
}
case 'Défi : Deux symétries successives': {
const [e, x] = [/distantes de \$(\d+)/, /est à \$(\d+)/].map((r) => Number(S.match(r)[1]));
return [{ a: String(e), m: 'C\'est la distance entre les deux droites. Place les trois points sur un dessin, puis mesure le trajet.' }, { a: String(2 * x), m: 'C\'est le déplacement de la première symétrie. Il reste celui de la deuxième.' }, { a: [String(Math.abs(2 * (e - x))), String(Math.abs(2 * e - x))], m: 'Cette longueur ne part pas du point de départ. On demande la distance entre le premier point et le dernier.' }, { a: String(2 * e + 2 * x), m: 'Le deuxième déplacement se compte à partir du point déjà déplacé : il est plus près de la deuxième droite.' }];
}
case 'Défi : Axes de symétrie d\'un polygone régulier':
return [{ a: String(2 * rep1), m: 'Chaque axe a été compté deux fois : une droite passe par deux endroits du bord du polygone.' }, ...(rep1 % 2 ? [] : [{ a: d(rep1 / 2), m: 'As-tu compté les axes qui passent par les sommets, et aussi ceux qui passent par les milieux des côtés ?' }])];
case 'Corriger l\'erreur : médiatrice': {
const [a, b] = N;
return [{ a: [String(a), String(b)], m: 'C\'est une longueur de l\'énoncé. Place les points sur un dessin et repasse la longueur demandée.' }, { a: String(a + b), m: 'Tu as additionné les deux longueurs de l\'énoncé. Que demande-t-on exactement ?' }];
}
case 'Trouver l\'erreur : médiatrice':
return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais un dessin et vérifie chaque ligne : que dit la médiatrice, exactement, sur les longueurs ?' }];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6G2(q, o) {
if (q.fautes && /Axes de symétrie d.un polygone/.test(q.title)) return [];
const vus = new Set(), neuf = (x) => !vus.has(String(x)) && vus.add(String(x));
return remarques(q, o).map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter(neuf), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
},
familles_6G2() {
return {
1: [
() => {
const cas = pick(['oui', 'glisse', 'dist', 'decale']), hor = rnd(0, 1), F0 = pick(FORMES), h = Math.max(...F0.map((p) => p[1])), w = Math.max(...F0.map((p) => p[0]));
const nx = 11, ny = 6, F = rnd(0, 1) ? F0 : F0.map(([x, y]) => [w - x, y]);
const [a, e, f, y, dy] = cherche(() => [rnd(5, 6), rnd(1, 2), rnd(0, 3), rnd(0, ny - h), pick([-2, -1, 1, 2])], ([a1, e1, f1, y1, g]) => e1 + w <= a1 && e1 + w <= nx - a1 && f1 !== e1 && f1 + w <= nx - a1 && y1 + g >= 0 && y1 + g + h <= ny);
const dep = F.map(([p, r]) => [a - e - w + p, y + r]);
const arr = cas === 'glisse' ? dep.map(([p, r]) => [p + 2 * e + w, r]) : dep.map(([p, r]) => [2 * a - p + (cas === 'dist' ? f - e : 0), r + (cas === 'decale' ? dy : 0)]);
const tour = (P) => (hor ? [P[1], P[0]] : P), u = hor ? 21 : 26, [X, Y] = hor ? [ny, nx] : [nx, ny], axe = { t: hor ? 'h' : 'v', k: a }, px = (l) => l.map(tour).map((p) => [p[0] * u, p[1] * u]);
const R = { oui: 'Oui, c\'est son symétrique.', glisse: 'Non, elle a glissé sans se retourner.', dist: 'Non, elle n\'est pas à la même distance de l\'axe.', decale: 'Non, elle est décalée le long de l\'axe.' };
const M = { oui: 'Imagine le pli le long de l\'axe : chaque sommet bleu doit se poser sur un sommet rouge.', glisse: 'Compare le sens des deux figures : une figure glissée garde le même sens, une figure symétrique est retournée.', dist: 'Compte les carreaux entre l\'axe et le bord le plus proche de chaque figure.', decale: 'Les deux figures sont-elles face à face, de chaque côté de l\'axe ? Regarde où chacune commence et où elle finit.' };
const P = { oui: 'Elle est retournée, à la même distance de l\'axe et juste en face. Par pliage, les deux figures se superposent.', glisse: 'Elle a gardé le même sens que la figure bleue. Un symétrique est toujours retourné, comme dans un miroir.', dist: `La figure bleue est à ${cx(e)} de l'axe, la rouge à ${cx(f)}. Un symétrique est à la même distance.`, decale: 'Elle est retournée, à la bonne distance, mais elle n\'est pas en face de la figure bleue.' };
return qcm({
title: 'La figure rouge est-elle le symétrique ?', skill: 'Reconnaître une figure symétrique par rapport à une droite',
statement: `La figure rouge est-elle le symétrique de la figure bleue par rapport à la droite $(d)$ ?${fig(`Quadrillage. La droite (d) est ${ouAxe(axe)}. ${hor ? 'Au-dessus' : 'À gauche'} : une figure bleue. ${hor ? 'Au-dessous' : 'À droite'} : une figure rouge de même forme. ${reperage(`Sommets bleus : ${dep.map(tour).map(place).join(' ; ')}. Sommets rouges : ${arr.map(tour).map(place).join(' ; ')}.`)}`, quad(X, Y, u) + polygone(px(dep), BLEU) + polygone(px(arr), ROUGE) + traceAxe(axe, X, Y, u))}`,
bon: R[cas], faux: Object.keys(R).filter((k) => k !== cas).map((k) => [R[k], M[k]]),
hint1: 'Imagine que tu plies la feuille le long de l\'axe. Que se passe-t-il ?', hint2: 'Vérifie trois choses : la figure rouge est retournée, elle est juste en face, elle est à la même distance de l\'axe.',
solution: `${P[cas]}\n\nLa réponse est : ${R[cas]}`
});
},
() => {
const hor = rnd(0, 1), nx = hor ? 8 : 10, ny = hor ? 8 : 6, u = 27, t = hor ? 'h' : 'v', D = hor ? ny : nx, W = hor ? nx : ny;
const v = cherche(() => { const k = rnd(3, D - 3), e = rnd(2, 4), s = pick([-1, 1]), y = rnd(1, W - 1), y2 = rnd(1, W - 1), f = e + pick([-1, 1]), A = [k + s * e, y]; return { k, A, C1: [[k - s * e, y], [k - s * f, y], [k - s * e, y2], [k + s * e, y2], [k, y]] }; },
(z) => distincts([z.A, ...z.C1]) && z.C1.concat([z.A]).every(([p, r]) => p >= 0 && p <= D && r >= 0 && r <= W) && Math.abs(z.C1[2][1] - z.A[1]) > 1);
const tour = (P) => (hor ? [P[1], P[0]] : P), axe = { t, k: v.k }, A = tour(v.A);
const msg = ['', 'Ce point est bien en face, mais il n\'est pas à la même distance de l\'axe. Compte les carreaux des deux côtés.', 'Ce point est à la bonne distance de l\'axe, mais il n\'est pas en face de $A$. On traverse l\'axe à angle droit.', 'Ce point est du même côté de l\'axe que $A$. En pliant, on passe de l\'autre côté.', 'Ce point est sur l\'axe : il est son propre symétrique. Le point $A$ n\'est pas sur l\'axe.'];
const l = numerote(v.C1.map((P, i) => [tour(P), msg[i]])), bon = l.find((x) => x.bon), e = Math.abs(cote1(axe, A));
return exo({
title: 'Quel point est le symétrique ?', skill: 'Trouver le symétrique d\'un point sur un quadrillage',
statement: `Quel est le numéro du symétrique du point $A$ par rapport à la droite $(d)$ ?${fig(`Quadrillage. La droite (d) est ${ouAxe(axe)}. ${reperage(`Point A : ${place(A)}. ${l.map((x) => `Point ${x.n} : ${place(x.P)}`).join('. ')}.`)}`, quad(nx, ny, u) + traceAxe(axe, nx, ny, u) + pion(A, u, 'A', C.bleu) + l.map((x) => pion(x.P, u, x.n, C.rouge)).join(''))}`,
answer: String(bon.n), hint1: 'Pars de $A$ et va jusqu\'à l\'axe, tout droit, à angle droit.', hint2: `Le point $A$ est à ${cx(e)} de l'axe. Continue tout droit, de l'autre côté.`,
solution: `Le point $A$ est à ${cx(e)} de l'axe. Son symétrique est juste en face, à ${cx(e)} de l'axe, de l'autre côté.\n\nC'est le point $${bon.n}$.`,
fautes: l.filter((x) => !x.bon).map((x) => ({ a: String(x.n), m: x.m }))
});
},
() => {
const but = rnd(0, 4), [F, l] = cherche(() => { const f = pick(FIGURES)(); return [f, tire(f.l, Math.min(f.l.length, rnd(3, 4)))]; }, ([, z]) => z.filter((x) => x[3]).length === but);
const n = l.filter((x) => x[3]).length, num = l.map((x, i) => [i + 1, ...x]), bons = num.filter((x) => x[4]).map((x) => `$${x[0]}$`), faux = num.filter((x) => !x[4]).map((x) => `$${x[0]}$`);
const vus = [];
const s = num.map(([k, , P0, Q0]) => { const bout = ([P, Q]) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [0, 1].map((i) => Q[i] + (Q[i] - P[i]) / d * 29); }, sens = [[P0, Q0], [Q0, P0]], [P, Q] = sens.find((z) => vus.every((V) => Math.hypot(V[0] - bout(z)[0], V[1] - bout(z)[1]) > 24)) || sens[0]; vus.push(bout([P, Q])); const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]), v = [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d], e = 16, A = [P[0] - v[0] * e, P[1] - v[1] * e], B = [Q[0] + v[0] * (e + 4), Q[1] + v[1] * (e + 4)]; return { t: L(A[0], A[1], B[0], B[1], { c: C.orange, w: 2, d: '6 4' }), p: cercle(B[0] + v[0] * 9, B[1] + v[1] * 9, 9, { fond: C.fond, c: C.orange, f: 1, w: 1.5 }) + T(B[0] + v[0] * 9, B[1] + v[1] * 9 + 4.5, k, { t: 12, g: 700 }) }; });
return exo({
title: 'Droites tracées : combien sont des axes ?', skill: 'Reconnaître les axes de symétrie d\'une figure',
statement: `On a tracé $${l.length}$ droites sur ${F.nom}.${fig(`${F.nom[0].toUpperCase()}${F.nom.slice(1)}. ${num.map((x) => `Droite ${x[0]} : ${x[1]}`).join('. ')}.`.replace(/^Cet? /, 'Un '), polygone(F.S, BLEU) + s.map((x) => x.t).join('') + s.map((x) => x.p).join(''))}Combien de ces droites sont des **axes de symétrie** de la figure ?`,
answer: String(n), hint1: 'Imagine que tu plies la figure le long de chaque droite. Les deux parties se superposent-elles ?', hint2: 'Regarde où vont les sommets. Deux parties de même forme ne se superposent pas toujours en pliant.',
solution: `On plie, en imagination, le long de chaque droite.\n\n${n ? `Les deux parties se superposent pour ${pl(n, 'la droite', 'les droites')} ${liste(bons)}.` : 'Pour aucune de ces droites les deux parties ne se superposent.'}${faux.length ? ` Pour ${pl(faux.length, 'la droite', 'les droites')} ${liste(faux)}, les sommets ne se posent pas les uns sur les autres.` : ''}\n\nIl y a donc $${n}$ ${pl(n, 'axe', 'axes')} de symétrie parmi ces droites.`,
fautes: [...(n === l.length ? [] : n ? [{ a: String(l.length), m: 'C\'est le nombre de droites tracées. Plie, en imagination, le long de chacune : les sommets se superposent-ils ?' }] : [{ a: String(l.length), m: 'Chacune de ces droites coupe bien la figure en deux. Cela ne suffit pas : il faut que les deux parties se superposent en pliant.' }]),
{ a: ['0', '1', '2', '3', '4'].filter((x) => x !== String(n) && x !== String(l.length)), m: 'Vérifie chaque droite, l\'une après l\'autre. Pour un axe, chaque sommet se pose sur un sommet, ou reste sur le pli.' }]
});
}
],
2: [
() => {
const n = 8, u = 30, t = pick(['m', 'd']);
const v = cherche(() => {
const axe = { t, k: t === 'm' ? pick([7, 8, 9]) : pick([-1, 0, 1]) }, A = [rnd(0, n), rnd(0, n)], B = image(axe, A), dx = B[0] - A[0], dy = B[1] - A[1], g = pick([-1, 1]), s = Math.sign(dx), z = Math.sign(dy);
return { axe, A, C1: [B, [A[0] + 2 * dx, A[1]], [A[0], A[1] + 2 * dy], [B[0] + g * s, B[1] + g * z], [A[0] + dx, A[1]]], d: Math.abs(dx) };
}, (z) => z.d >= 2 && z.d <= 4 && distincts([z.A, ...z.C1]) && z.C1.filter(([p, r]) => p >= 0 && p <= n && r >= 0 && r <= n).length >= 4 && z.C1[0].every((p) => p >= 0 && p <= n));
const msg = ['', 'Tu t\'es déplacé seulement à l\'horizontale. Avec un axe penché, on traverse l\'axe à angle droit : le trajet est penché aussi.', 'Tu t\'es déplacé seulement à la verticale. Avec un axe penché, on traverse l\'axe à angle droit : le trajet est penché aussi.', 'La direction est bonne : ce point est bien en face de $A$. Mais compare les distances à l\'axe.', 'Ce point est sur l\'axe. Le point $A$ n\'y est pas, donc son symétrique non plus.'];
const l = numerote(v.C1.map((P, i) => [P, msg[i]]).filter(([[p, r]]) => p >= 0 && p <= n && r >= 0 && r <= n)), bon = l.find((x) => x.bon), B = bon.P, A = v.A;
const h = B[0] > A[0] ? 'droite' : 'gauche', w = B[1] > A[1] ? 'descend' : 'monte';
return exo({
title: 'Symétrique avec un axe en diagonale', skill: 'Trouver un symétrique quand l\'axe est une diagonale du quadrillage',
statement: `L'axe $(d)$ suit les diagonales des carreaux. Quel est le numéro du symétrique du point $A$ par rapport à $(d)$ ?${fig(`Quadrillage de 8 carreaux sur 8. La droite (d) est ${ouAxe(v.axe)}. ${reperage(`Point A : ${place(A)}. ${l.map((x) => `Point ${x.n} : ${place(x.P)}`).join('. ')}.`)}`, quad(n, n, u) + traceAxe(v.axe, n, n, u) + pion(A, u, 'A', C.bleu) + l.map((x) => pion(x.P, u, x.n, C.rouge)).join(''))}`,
answer: String(bon.n), hint1: 'Penche la tête pour voir l\'axe tout droit. Le symétrique est en face de $A$, de l\'autre côté.', hint2: `Va de $A$ jusqu'à l'axe en suivant une ligne horizontale, et compte les carreaux. Tourne ensuite d'un quart de tour pour traverser.`,
solution: `De $A$, on avance de ${cx(v.d)} vers la ${h} : on arrive sur l'axe. On ${w} ensuite de ${cx(v.d)}.\n\nOn arrive au point $${bon.n}$. Il est en face de $A$, à la même distance de l'axe.`,
fautes: l.filter((x) => !x.bon).map((x) => ({ a: String(x.n), m: x.m }))
});
},
() => {
const [A, B] = tire(['A', 'B', 'E', 'F', 'K', 'M', 'R', 'S'], 2), O = pick(['O', 'C', 'I']);
const P = pick([
{ sujet: `On veut construire la médiatrice du segment $[${A}${B}]$ avec une règle et un compas. Voici les étapes, dans le désordre.`, etapes: [`Ouvrir le compas : l'écartement est plus grand que la moitié de $${A}${B}$.`, `Avec cet écartement, tracer deux arcs de centre $${A}$, un de chaque côté du segment.`, `Sans changer l'écartement, tracer deux arcs de centre $${B}$ qui coupent les deux premiers.`, 'Tracer la droite qui passe par les deux points où les arcs se coupent.'], retenir: `Les deux points obtenus sont à égale distance de $${A}$ et de $${B}$ : ils sont sur la médiatrice.` },
{ sujet: `On veut construire le symétrique $${A}'$ du point $${A}$ par rapport à une droite $(d)$, avec une équerre et un compas. Voici les étapes, dans le désordre.`, etapes: [`Avec l'équerre, tracer la perpendiculaire à $(d)$ qui passe par $${A}$.`, 'Nommer $H$ le point où cette perpendiculaire coupe $(d)$.', `Piquer le compas en $H$ et l'ouvrir jusqu'au point $${A}$.`, 'Avec cet écartement, tracer un arc de l\'autre côté de $(d)$.', `Nommer $${A}'$ le point où cet arc coupe la perpendiculaire.`], retenir: `La droite $(d)$ est la médiatrice de $[${A}${A}']$ : angle droit en $H$, et $H${A} = H${A}'$.` },
{ sujet: `On veut construire le symétrique d'un cercle de centre $${O}$ par rapport à une droite $(d)$. Voici les étapes, dans le désordre.`, etapes: [`Tracer la perpendiculaire à $(d)$ qui passe par $${O}$.`, `Sur cette perpendiculaire, placer $${O}'$ de l'autre côté de $(d)$, à la même distance que $${O}$.`, `Le point $${O}'$ étant placé, ouvrir le compas : l'écartement est le rayon du cercle de départ.`, `Avec cet écartement, tracer le cercle de centre $${O}'$.`], retenir: 'On construit le symétrique du centre. Le rayon ne change pas, car la symétrie conserve les longueurs.' },
{ sujet: `Le point $${A}'$ est le symétrique de $${A}$, mais l'axe a été effacé. On veut le retrouver avec une règle et un compas. Voici les étapes, dans le désordre.`, etapes: [`Tracer le segment $[${A}${A}']$.`, 'Ouvrir le compas : l\'écartement est plus grand que la moitié de ce segment.', `Avec cet écartement, tracer deux arcs de centre $${A}$, un de chaque côté du segment.`, `Garder le même écartement et tracer deux arcs de centre $${A}'$ qui coupent les deux premiers.`, 'Tracer la droite qui passe par les deux points où les arcs se coupent.'], retenir: `L'axe est la médiatrice de $[${A}${A}']$.` },
{ sujet: `On veut construire le symétrique $${A}'$ du point $${A}$ par rapport à une droite $(d)$, sans équerre. Voici les étapes, dans le désordre.`, etapes: ['Placer deux points $P$ et $Q$ sur la droite $(d)$.', `Tracer un premier arc : son centre est $P$ et il passe par $${A}$.`, `Tracer un deuxième arc, qui coupe le premier : son centre est $Q$ et il passe par $${A}$.`, `Nommer $${A}'$ l'autre point où les deux arcs se coupent.`], retenir: `$P$ et $Q$ sont à égale distance de $${A}$ et de $${A}'$ : la droite $(d)$ est donc la médiatrice de $[${A}${A}']$.` }
]);
return ordre({ titre: 'Construction à remettre dans l\'ordre', competence: 'Suivre et rédiger un programme de construction', sujet: P.sujet, etapes: P.etapes, retenir: P.retenir, redaction: true, indice: 'Cherche l\'étape qui n\'a besoin d\'aucun autre tracé. Ensuite, regarde ce que chaque étape utilise.' });
},
() => {
const hor = rnd(0, 1), nx = 8, ny = 6, u = hor ? 30 : 32, n = nx / 2;
const but = rnd(2, 6), [l, add] = cherche(() => { const p = rnd(1, 2), P = tire(Array.from({ length: 24 }, (_, k) => [k % 4, Math.floor(k / 4)]), p + but), m = ([i, j]) => [7 - i, j], z = P.slice(p).map((c) => (rnd(0, 1) ? c : m(c))); return [melange([...P.slice(0, p), ...P.slice(0, p).map(m), ...z]), z.map(m)]; },
([P, a]) => P.length !== 2 * a.length && ![a.length, P.length - a.length].includes(Math.abs(P.filter((c) => c[0] < n).length * 2 - P.length)));
const g = l.filter((c) => c[0] < n).length, r = l.length - g, tour = (c) => (hor ? [c[1], c[0]] : c), axe = { t: hor ? 'h' : 'v', k: n }, [X, Y] = hor ? [ny, nx] : [nx, ny], ou = hor ? ['au-dessus', 'au-dessous'] : ['à gauche', 'à droite'];
const base = quad(X, Y, u);
return exo({
title: 'Cases à colorier pour obtenir un axe', skill: 'Compléter une figure pour qu\'elle ait un axe de symétrie',
statement: `On peut colorier de nouvelles cases, mais pas en effacer.${fig(`Quadrillage de ${X} colonnes et ${Y} lignes. La droite (d) est ${nomAxe(axe)}, au milieu. ${g} ${pl(g, 'case coloriée', 'cases coloriées')} ${ou[0]} et ${r} ${ou[1]}. Cases coloriées : ${l.map(tour).map(([i, j]) => `colonne ${i + 1}, ligne ${j + 1}`).join(' ; ')}.`, base + cases(l.map(tour), X, Y, u) + traceAxe(axe, X, Y, u))}Combien de cases faut-il colorier, au minimum, pour que $(d)$ soit un axe de symétrie de la figure coloriée ?`,
answer: String(add.length), hint1: 'Prends les cases coloriées une par une. Celle qui est en face est-elle déjà coloriée ?', hint2: `Certaines cases ont déjà leur symétrique. Compte seulement celles qui n'en ont pas, des deux côtés de l'axe.`,
solution: `Chaque case coloriée doit avoir sa case symétrique coloriée. Les cases à ajouter sont en rouge.${fig(`La même figure, avec les cases ajoutées en rouge : ${add.length}.`, quad(X, Y, 26) + cases(l.map(tour), X, Y, 26) + cases(add.map(tour), X, Y, 26, C.rouge) + traceAxe(axe, X, Y, 26))}Il faut colorier $${add.length}$ cases.`,
fautes: [{ a: String(l.length), m: 'C\'est le nombre de cases déjà coloriées. Certaines ont déjà leur symétrique de l\'autre côté.' }, ...(g === r ? [{ a: '0', m: 'Il y a autant de cases de chaque côté, mais cela ne suffit pas : elles doivent être face à face.' }] : [{ a: String(Math.abs(g - r)), m: 'As-tu seulement comparé le nombre de cases de chaque côté ? Elles doivent aussi être face à face.' }]),
{ a: String(l.length - add.length), m: 'C\'est le nombre de cases qui ont déjà leur symétrique. On cherche celles qu\'il faut ajouter.' }]
});
},
() => {
const but = rnd(1, 5), u = 28, [nx, ny] = [10, 7], [P, Q] = tire(['A', 'B', 'E', 'F', 'K', 'R', 'S', 'T'], 2);
const v = cherche(() => {
const t = pick(['v', 'h', 'm', 'd']), axe = { t, k: { v: rnd(4, 6), h: rnd(3, 4), m: rnd(7, 10), d: rnd(-3, 0) }[t] }, A = [rnd(0, nx), rnd(0, ny)], B = image(axe, A), S = Math.sign(cote1(axe, A)), sur = rnd(1, 2);
const N = Array.from({ length: (nx + 1) * (ny + 1) }, (_, k) => [k % (nx + 1), Math.floor(k / (nx + 1))]).filter((p) => !egal(p, A) && !egal(p, B)), du = (e, k) => tire(N.filter((p) => Math.sign(cote1(axe, p)) === e), k);
return { axe, A, B, sur, z: melange([...du(S, but), ...tire(N.filter((p) => !cote1(axe, p) && p[0] > 0 && p[0] < nx && p[1] > 0 && p[1] < ny), sur), ...du(-S, 7 - but - sur)]) };
}, (w) => Math.abs(cote1(w.axe, w.A)) >= 2 && w.B[0] >= 0 && w.B[0] <= nx && w.B[1] >= 0 && w.B[1] <= ny && w.z.length === 7 && but + w.sur < 7 && ![but, but + w.sur].includes(7 - but - w.sur));
const s = v.z.map((p) => Math.sign(cote1(v.axe, p)) * Math.sign(cote1(v.axe, v.A))), oui = v.z.map((_, i) => i + 1).filter((i) => s[i - 1] > 0), sur = v.z.map((_, i) => i + 1).filter((i) => !s[i - 1]), b = 7 - oui.length - sur.length;
return exo({
title: 'Plus près de quel point ?', skill: 'Utiliser la médiatrice pour comparer des distances',
statement: `La droite $(d)$ est la médiatrice du segment $[${P}${Q}]$.${fig(`Quadrillage. La droite (d) est ${ouAxe(v.axe)}. ${reperage(`Point ${P} : ${place(v.A)}. Point ${Q} : ${place(v.B)}. ${v.z.map((p, i) => `Point ${i + 1} : ${place(p)}`).join('. ')}.`)}`, quad(nx, ny, u) + L(v.A[0] * u, v.A[1] * u, v.B[0] * u, v.B[1] * u, { c: C.bleu, w: 1.6 }) + traceAxe(v.axe, nx, ny, u) + pion(v.A, u, P, C.bleu) + pion(v.B, u, Q, C.bleu) + v.z.map((p, i) => pion(p, u, i + 1, C.vert)).join(''))}Combien de points numérotés sont **plus près de $${P}$ que de $${Q}$** ?`,
answer: String(oui.length), hint1: 'Que sait-on des points situés sur la médiatrice ? Et de ceux qui sont d\'un côté ou de l\'autre ?', hint2: `La médiatrice partage la feuille en deux. Les points plus près de $${P}$ sont du même côté que $${P}$.`,
solution: `Les points plus près de $${P}$ sont du même côté de la médiatrice que $${P}$ : ${pl(oui.length, 'le point', 'les points')} ${liste(oui.map((i) => `$${i}$`))}.\n\n${pl(sur.length, 'Le point', 'Les points')} ${liste(sur.map((i) => `$${i}$`))} ${pl(sur.length, 'est', 'sont')} sur la médiatrice : ${pl(sur.length, 'il est', 'ils sont')} à égale distance de $${P}$ et de $${Q}$, on ne ${pl(sur.length, 'le', 'les')} compte pas.\n\nLa réponse est $${oui.length}$.`,
fautes: [{ a: String(b), m: `Ce sont les points plus près de $${Q}$. Relis la question.` }, { a: String(oui.length + sur.length), m: `As-tu compté aussi les points de la médiatrice ? Ils sont à égale distance de $${P}$ et de $${Q}$.` }, { a: '7', m: `C'est le nombre de points numérotés. Repère ceux qui sont du même côté de $(d)$ que $${P}$.` }]
});
}
],
3: [
() => {
const u = 28, nx = 10, ny = 7, p = prenom();
const v = cherche(() => { const x = rnd(0, 10), a = rnd(1, 5), b = rnd(1, 6), s = pick([-1, 1]); return { x, P: [x + s * a, b], Q: [x + s * b, a] }; }, (z) => { const [[a, b], [c, d]] = [z.P, z.Q]; return Math.abs(a - c) >= 2 && [a, c].every((k) => k >= 0 && k <= nx) && (a + c) / 2 !== z.x && ![a, c].includes(z.x) && b !== d; });
const [A, B] = melange([v.P, v.Q]), px = ([x, y]) => [x, ny - y], M = (A[0] + B[0]) / 2, e = (P) => Math.abs(P[0] - v.x);
let s = quad(nx, ny, u) + L(-8, ny * u, nx * u + 8, ny * u, { w: 4, c: C.gris }); for (let i = 0; i <= nx; i++) s += T(i * u, ny * u + 20, i, { t: 12 });
const [m1, m2, lieu, quoi] = pick([['A', 'B', 'la route', 'l\'arrêt de bus'], ['R', 'S', 'le chemin', 'la fontaine'], ['E', 'F', 'la rive du lac', 'le ponton'], ['K', 'L', 'la rue', 'la boîte aux livres']]);
return exo({
title: 'À égale distance de deux maisons', skill: 'Résoudre un problème avec la médiatrice',
statement: `Deux maisons sont en $${m1}$ et en $${m2}$. ${p.nom} veut installer ${quoi} sur ${lieu}, à égale distance des deux maisons, en ligne droite.${fig(`Quadrillage. En bas, ${lieu}, avec des repères numérotés de 0 à 10. Maison ${m1} : au-dessus du repère ${A[0]}, à ${A[1]} ${pl(A[1], 'carreau', 'carreaux')} de hauteur. Maison ${m2} : au-dessus du repère ${B[0]}, à ${B[1]} ${pl(B[1], 'carreau', 'carreaux')} de hauteur.`, s + pion(px(A), u, m1, C.bleu) + pion(px(B), u, m2, C.bleu))}À quel repère faut-il installer ${quoi} ?`,
answer: String(v.x), hint1: `Tous les points à égale distance de $${m1}$ et de $${m2}$ sont sur une même droite. Laquelle ?`, hint2: `Trace la médiatrice de $[${m1}${m2}]$. Ici, elle suit les diagonales des carreaux. Où coupe-t-elle ${lieu} ?`,
solution: `L'endroit cherché est sur la médiatrice de $[${m1}${m2}]$. Elle coupe ${lieu} au repère $${v.x}$.${fig(`La médiatrice du segment coupe le bas du quadrillage au repère ${v.x}.`, (() => { const w = 24, q = (P) => [P[0] * w, (ny - P[1]) * w], X = [v.x, 0], g = Math.sign(v.P[0] - v.x), h = Math.min(ny, g > 0 ? nx - v.x : v.x), Z = [v.x + g * h, h]; let z = quad(nx, ny, w) + L(-6, ny * w, nx * w + 6, ny * w, { w: 4, c: C.gris }); for (let i = 0; i <= nx; i++) z += T(i * w, ny * w + 20, i, { t: 12 }); return z + L(...q(A), ...q(B), { c: C.bleu, w: 1.8 }) + L(...q(X), ...q(Z), AXE) + pion([A[0], ny - A[1]], w, m1, C.bleu) + pion([B[0], ny - B[1]], w, m2, C.bleu) + point(q(X), C.rouge); })())}On vérifie depuis le repère $${v.x}$. Pour aller en $${m1}$ : ${cx(e(A))} en largeur et ${cx(A[1])} en hauteur. Pour aller en $${m2}$ : ${cx(e(B))} en largeur et ${cx(B[1])} en hauteur. Les deux distances sont égales.`,
fautes: [{ a: Number.isInteger(M) ? String(M) : [rep(M), String(Math.floor(M)), String(Math.ceil(M))], m: 'Ce repère est au milieu quand on regarde seulement la largeur. Les maisons ne sont pas à la même hauteur : les distances sont-elles vraiment égales ?' }, { a: [String(A[0]), String(B[0])], m: 'Ce repère est juste au-dessous d\'une maison. Compte les carreaux du trajet vers chaque maison, en largeur et en hauteur : obtient-on les mêmes nombres ?' }].map((f) => (Array.isArray(f.a) ? { a: f.a.filter((x) => x !== String(v.x)), m: f.m } : f))
});
},
() => {
const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), e = rnd(1, 4), k = Math.min(17, 142 / (a + e)), X = [-(a + e) * k, b * k], Y = [-e * k, b * k], Z = [-e * k, 0], P = [X, Y, Z], Q = P.map(([x, y]) => [-x, y]), g = [(X[0] + 2 * Y[0]) / 3, b * k * 2 / 3], g2 = [-g[0], g[1]];
const l = cherche(() => {
const B = Array.from({ length: 6 }, () => Math.random() < 0.5);
return tire([
{ v: B[0], t: `$A'C' = ${B[0] ? c : b}$ cm`, p: `La symétrie conserve les longueurs : $A'C' = AC = ${c}$ cm.` },
{ v: B[1], t: `$AA' = ${B[1] ? 2 * (a + e) : a + e}$ cm`, p: `Le point $A$ est à $${a + e}$ cm de $(d)$, et $A'$ aussi, de l'autre côté : $AA' = 2 \\times ${a + e} = ${2 * (a + e)}$ cm.` },
{ v: B[2], t: `Le périmètre de $A'B'C'$ est ${B[2] ? 'égal au' : 'le double du'} périmètre de $ABC$.`, p: 'Les trois côtés gardent leur longueur, donc le périmètre ne change pas.' },
{ v: B[3], t: `Le triangle $A'B'C'$ est rectangle en $${B[3] ? 'B' : 'A'}'$.`, p: 'La symétrie conserve les angles : l\'angle droit en $B$ devient un angle droit en $B\'$.' },
{ v: B[4], t: `$(d)$ est la médiatrice du segment $[${B[4] ? 'CC' : 'AC'}']$.`, p: 'L\'axe est la médiatrice d\'un segment qui joint un point et **son** symétrique : $[AA\']$, $[BB\']$ ou $[CC\']$.' },
{ v: B[5], t: `Le milieu de $[BB']$ est ${B[5] ? 'sur la droite $(d)$' : 'à ' + `$${e}$ cm de la droite $(d)$`}.`, p: '$(d)$ est la médiatrice de $[BB\']$ : elle passe par le milieu de ce segment.' }
], 4);
}, (z) => z.some((x) => x.v) && z.some((x) => !x.v));
const noms = (S, G0, ap, o) => ['A', 'B', 'C'].map((n, i) => { const p = S[i], d = Math.sign(p[0] - G0[0]) || 1; return T(p[0] + (i === 0 ? d * 4 : 0), p[1] + (i === 2 ? -8 : 17), n + ap, { g: 700, c: o.c }); }).join('');
return multi({
titre: 'Juger une figure et son symétrique', competence: 'Utiliser les propriétés de la symétrie axiale',
sujet: `Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à la droite $(d)$. On sait que $AB = ${a}$ cm, $BC = ${b}$ cm, $AC = ${c}$ cm, et que $ABC$ est rectangle en $B$. Le point $A$ est à $${a + e}$ cm de $(d)$, le point $B$ à $${e}$ cm.${fig('Un triangle bleu ABC, à gauche d\'une droite (d) verticale, et son symétrique rouge A\'B\'C\', à droite. L\'angle droit est en B. Le côté [AB] est perpendiculaire à (d).', polygone(P, BLEU) + polygone(Q, ROUGE) + droit(Y, X, Z, { c: C.vert }) + L(0, -18, 0, b * k + 14, AXE) + T(0, -24, '(d)', { c: C.orange }) + noms(P, g, '', BLEU) + noms(Q, g2, '\'', ROUGE))}`,
question: 'Quelles sont les affirmations justes ?', propositions: l, indice: 'Imagine le pliage le long de $(d)$ : qu\'est-ce qui se superpose ?', indice2: 'La symétrie conserve les longueurs et les angles. L\'axe est la médiatrice du segment qui joint un point et son symétrique.'
});
},
() => {
const t = pick(['v', 'm', 'd']), nx = t === 'v' ? 10 : 9, ny = t === 'v' ? 7 : 9, u = t === 'v' ? 29 : 31, axe = { t, k: t === 'v' ? 5 : t === 'm' ? 9 : 0 };
const v = cherche(() => {
const z = Array.from({ length: 5 }, () => [rnd(0, nx), rnd(0, ny)]), g = [z.reduce((s, p) => s + p[0], 0) / 5, z.reduce((s, p) => s + p[1], 0) / 5], S = z.slice().sort((p, q) => Math.atan2(p[1] - g[1], p[0] - g[0]) - Math.atan2(q[1] - g[1], q[0] - g[0])), i = rnd(0, 4), B = S.map((p) => image(axe, p)), d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
return { S, B, i, F: B.map((p, j) => (j === i ? [p[0] + d[0], p[1] + d[1]] : p)), g };
}, (z) => {
const s = z.S.map((p) => cote1(axe, p)), f = z.F.map((p) => cote1(axe, p)), aire = Math.abs(z.S.reduce((r, p, i) => { const q = z.S[(i + 1) % 5]; return r + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
const ang = z.S.map((p) => Math.atan2(p[1] - z.g[1], p[0] - z.g[0]));
const plat = (l) => l.some((p, i) => { const q = l[(i + 1) % 5], r = l[(i + 2) % 5]; return (q[0] - p[0]) * (r[1] - p[1]) === (q[1] - p[1]) * (r[0] - p[0]); });
return s.every((x) => x < 0) && f.every((x) => x > 0) && !plat(z.S) && distincts(z.S) && distincts(z.F) && z.F.every(([x, y]) => x >= 0 && x <= nx && y >= 0 && y <= ny) && aire >= 5 && ang.every((x, i) => i === 0 || x - ang[i - 1] > 0.35) && ang[4] - ang[0] < 5.9;
});
const px = (l) => l.map((p) => [p[0] * u, p[1] * u]), n = v.i + 1, p = prenom(), A = v.S[v.i], d = Math.abs(v.B[v.i][0] - A[0]);
return exo({
title: 'Le sommet mal placé', skill: 'Contrôler un symétrique sur un quadrillage',
statement: `${p.nom} a construit le symétrique de la figure bleue par rapport à $(d)$. Chaque sommet et son symétrique portent le même numéro. Un seul sommet rouge est mal placé. Quel est son numéro ?${fig(`Quadrillage. La droite (d) est ${ouAxe(axe)}. ${reperage(`Sommets bleus : ${v.S.map((q, i) => `${i + 1} : ${place(q)}`).join(' ; ')}. Sommets rouges : ${v.F.map((q, i) => `${i + 1} : ${place(q)}`).join(' ; ')}.`)}`, quad(nx, ny, u) + polygone(px(v.S), Object.assign({}, BLEU, { f: 0.12 })) + polygone(px(v.F), Object.assign({}, ROUGE, { f: 0.12 })) + traceAxe(axe, nx, ny, u) + v.S.map((q, i) => pion(q, u, i + 1, C.bleu)).join('') + v.F.map((q, i) => pion(q, u, i + 1, C.rouge)).join(''))}`,
answer: String(n), hint1: 'Vérifie les sommets un par un. Le point rouge est-il en face du point bleu, à la même distance de l\'axe ?', hint2: t === 'v' ? 'Un sommet et son symétrique sont sur la même ligne horizontale, à autant de carreaux de l\'axe.' : 'L\'axe est en diagonale. Va du point bleu à l\'axe en comptant les carreaux, tourne d\'un quart de tour, puis compte autant de carreaux.',
solution: t === 'v' ? `Le sommet bleu $${n}$ est à ${cx(d / 2)} de l'axe. Son symétrique est sur la même ligne horizontale, à ${cx(d / 2)} de l'axe, de l'autre côté. Le point rouge $${n}$ n'y est pas.\n\nLes quatre autres sommets sont bien placés : le sommet mal placé est le $${n}$.` : `Du sommet bleu $${n}$, on avance de ${cx(d)} à l'horizontale pour arriver sur l'axe. On tourne, puis on avance encore de ${cx(d)}. On n'arrive pas sur le point rouge $${n}$.\n\nLes quatre autres sommets sont bien placés : le sommet mal placé est le $${n}$.`,
fautes: [{ a: ['1', '2', '3', '4', '5'].filter((x) => x !== String(n)), m: 'Ce sommet rouge est bien placé : il est en face du sommet bleu, à la même distance de l\'axe. Vérifie les autres de la même façon.' }]
});
},
() => {
const cas = rnd(1, 3), [al, be] = cherche(() => [rnd(24, 74), rnd(12, 50)], ([x, y]) => x - y >= 14 && ![30, 45, 60].includes(x) && x !== 2 * y), O = [0, 0], R = 128, d = (t, r = R) => [r * Math.cos(t * Math.PI / 180), -r * Math.sin(t * Math.PI / 180)], X = [170, 0];
const A = d(al), A2 = d(-al), B = d(be), base = L(-24, 0, 176, 0, AXE) + T(192, 5, '(d)', { c: C.orange }) + L(0, 0, ...A, { c: C.bleu }) + L(0, 0, ...A2, { c: C.rouge }) + point(O) + T(-6, 19, 'O', { g: 700 }) + T(d(al, R + 14)[0], d(al, R + 14)[1] + 5, 'A', { g: 700, c: C.bleu }) + T(d(-al, R + 16)[0], d(-al, R + 16)[1] + 5, 'A\'', { g: 700, c: C.rouge });
const V = [
[`La demi-droite $[OA)$ fait un angle de $${al}^\\circ$ avec l'axe $(d)$.`, angle(O, X, A, `${al}°`, { r: 34 }), '\\widehat{AOA\'}', 2 * al, `Par pliage, la demi-droite $[OA')$ fait elle aussi un angle de $${al}^\\circ$ avec $(d)$, de l'autre côté.\n\n$${al} + ${al} = ${2 * al}$, donc $\\widehat{AOA'} = ${2 * al}^\\circ$.`, [[al, 'C\'est l\'angle entre $[OA)$ et l\'axe. On demande l\'angle entre $[OA)$ et $[OA\')$.'], [180 - al, 'Tu as soustrait à $180^\\circ$. Regarde la figure : l\'angle demandé est formé de deux angles égaux.'], [90 - al, 'Tu as cherché le complément à un angle droit. Il n\'y a pas d\'angle droit ici : que donne le pliage ?']], `L'axe partage l'angle demandé en deux parties qui se superposent.`],
[`On sait que $\\widehat{AOA'} = ${2 * al}^\\circ$.`, angle(O, A2, A, `${2 * al}°`, { r: 34 }), null, al, `Par pliage le long de $(d)$, les deux angles que forment $[OA)$ et $[OA')$ avec l'axe se superposent. Ils sont égaux.\n\n$${2 * al} \\div 2 = ${al}$ : l'angle entre $[OA)$ et $(d)$ mesure $${al}^\\circ$.`, [[2 * al, 'C\'est l\'angle entre $[OA)$ et $[OA\')$. L\'axe le partage en deux.'], [4 * al, 'Tu as multiplié par deux. L\'angle demandé est une partie de l\'angle donné.'], [180 - 2 * al, 'Tu as soustrait à $180^\\circ$. Regarde plutôt comment l\'axe partage l\'angle donné.']], 'L\'axe partage l\'angle donné en deux parties qui se superposent.'],
[`La demi-droite $[OA)$ fait un angle de $${al}^\\circ$ avec l'axe $(d)$, et la demi-droite $[OB)$ un angle de $${be}^\\circ$, du même côté.`, L(0, 0, ...B, { c: C.vert }) + T(d(be, R + 14)[0], d(be, R + 14)[1] + 5, 'B', { g: 700, c: C.vert }), '\\widehat{BOA\'}', al + be, `Par pliage, la demi-droite $[OA')$ fait elle aussi un angle de $${al}^\\circ$ avec $(d)$, de l'autre côté.\n\nOn additionne l'angle entre $[OB)$ et l'axe, et l'angle entre l'axe et $[OA')$ : $${be} + ${al} = ${al + be}$. Donc $\\widehat{BOA'} = ${al + be}^\\circ$.`, [[al - be, 'C\'est l\'angle entre $[OB)$ et $[OA)$. On demande l\'angle avec $[OA\')$, de l\'autre côté de l\'axe.'], [2 * al, 'C\'est l\'angle entre $[OA)$ et $[OA\')$. La demi-droite de départ est $[OB)$.'], [al, 'C\'est l\'angle entre $[OA\')$ et l\'axe. Il reste à aller de l\'axe à $[OB)$.'], [2 * be, 'Ce serait l\'angle entre $[OB)$ et son symétrique. On demande l\'angle avec $[OA\')$.']], 'Pour aller de $[OB)$ à $[OA\')$, on traverse l\'axe. Il y a donc deux angles à additionner.']
][cas - 1];
return exo({
title: 'Angle entre une demi-droite et un symétrique', skill: 'Utiliser la conservation des angles',
statement: `Le point $O$ est sur la droite $(d)$. La demi-droite $[OA')$ est le symétrique de $[OA)$ par rapport à $(d)$. ${V[0]}${fig(`Une droite (d) horizontale et un point O sur (d). Une demi-droite bleue [OA) au-dessus, son symétrique rouge [OA') au-dessous.${cas === 3 ? ' Une demi-droite verte [OB) est entre [OA) et l\'axe.' : ''}`, base + V[1])}${V[2] ? `Combien mesure l'angle $${V[2]}$, en degrés ?` : 'Combien mesure l\'angle entre $[OA)$ et $(d)$, en degrés ?'}`,
answer: String(V[3]), hint1: 'Imagine le pliage le long de $(d)$. Quels angles se superposent ?', hint2: V[6], solution: V[4], fautes: V[5].filter(([x]) => x > 0 && x !== V[3]).map(([x, m]) => ({ a: String(x), m }))
});
}
],
4: [
() => {
const p = prenom(), cas = rnd(1, 4), W = { w: 2.2, c: C.encre }, PLI = Object.assign({}, AXE), COUPE = { c: C.rouge, w: 3 }, k = (n) => `${n} cm`;
const Z = 'On n\'a coupé que sur la feuille pliée. Quand on la déplie, chaque coup de ciseaux apparaît plusieurs fois.';
let dit, s, txt1, total, coupe, autre, faux;
if (cas === 1 || cas === 4) {
const [a, b, c] = cherche(() => [rnd(4, 9), rnd(4, 9), rnd(5, 11)], ([x, y, z]) => x !== y && x + y > z + 1 && Math.abs(x - y) < z - 1 && z !== x && z !== y && z !== x + y), y = (a * a - b * b + c * c) / (2 * c), x = Math.sqrt(a * a - y * y), haut = Math.min(0, y), z = Math.min(118 / (Math.max(c, y) - haut), 120 / x), y0 = 26 - haut * z;
const P = [0, y0], Q = [0, y0 + c * z], S = [x * z, y0 + y * z], t = [S, P, Q];
s = rect(0, 0, 165, 170, W) + polygone(t, { fond: C.gris, w: 0, f: 0.25 }) + L(0, -8, 0, 178, PLI) + L(...P, ...S, COUPE) + L(...S, ...Q, COUPE) + (cas === 1 ? cote(P, S, k(a), Q) + cote(S, Q, k(b), P) + T(-8, y0 + c * z / 2 + 5, k(c), { a: 'end' }) : cote(P, S, k(a), Q) + cote(S, Q, '?', P) + T(-8, y0 + c * z / 2 + 5, k(c), { a: 'end' })) + T(0, -14, 'pli', { c: C.orange });
coupe = a + b; autre = b; total = 2 * coupe; dit = `Une feuille pliée, le pli est à gauche. Un triangle a un côté sur le pli.${cas === 1 ? ` Les deux côtés coupés mesurent ${a} cm et ${b} cm, le côté sur le pli ${c} cm.` : ` Un côté coupé mesure ${a} cm, l'autre est inconnu, le côté sur le pli mesure ${c} cm.`}`;
txt1 = cas === 1 ? `${p.nom} plie une feuille en deux. ${p.il === 'elle' ? 'Elle' : 'Il'} découpe un triangle dont un côté est sur le pli : les traits épais sont les coups de ciseaux.` : `${p.nom} plie une feuille en deux et découpe un triangle dont un côté est sur le pli : les traits épais sont les coups de ciseaux. ${p.il === 'elle' ? 'Elle' : 'Il'} déplie la feuille : le bord du trou mesure $${total}$ cm.`;
faux = [[2 * (a + b + c), 'Tu as compté le côté posé sur le pli. Il n\'est pas coupé : une fois la feuille dépliée, il est à l\'intérieur du trou.'], [a + b + c, 'C\'est le tour du triangle sur la feuille pliée. Quel trou voit-on une fois la feuille dépliée ?'], [a + b, `C'est la longueur coupée sur la feuille pliée. ${Z}`]];
if (cas === 4) faux = [[a + b, 'C\'est la longueur totale coupée sur la feuille pliée. Retire ce que tu connais déjà.'], [2 * b, 'Tu as bien retiré deux fois le côté connu. Mais le côté cherché apparaît lui aussi deux fois sur le bord du trou.'], [total - a, 'Le côté connu apparaît deux fois sur le bord du trou. Le côté cherché aussi.'], [total - a - c, 'Tu as calculé comme si le trou était le triangle de la feuille pliée. Le côté sur le pli n\'est pas coupé.'], [total - 2 * a - c, 'Tu as retiré le côté posé sur le pli. Il n\'est pas coupé : il ne fait pas partie du bord du trou.']];
} else if (cas === 2) {
const [a, b] = cherche(() => [rnd(2, 8), rnd(3, 9)], ([x, y]) => x !== y && y !== 2 * x), z = Math.min(110 / a, 118 / b), y0 = 26, S = [[0, y0], [a * z, y0], [a * z, y0 + b * z], [0, y0 + b * z]];
s = rect(0, 0, 165, 170, W) + polygone(S, { fond: C.gris, w: 0, f: 0.25 }) + L(0, -8, 0, 178, PLI) + ligne(S, COUPE) + T(a * z / 2, y0 - 7, k(a)) + T(a * z / 2, y0 + b * z + 17, k(a)) + T(a * z + 7, y0 + b * z / 2 + 5, k(b), { a: 'start' }) + T(0, -14, 'pli', { c: C.orange });
coupe = 2 * a + b; total = 2 * coupe; dit = `Une feuille pliée, le pli est à gauche. Un rectangle a un côté sur le pli. Les trois côtés coupés mesurent ${a} cm, ${b} cm et ${a} cm.`;
txt1 = `${p.nom} plie une feuille en deux. ${p.il === 'elle' ? 'Elle' : 'Il'} découpe un rectangle dont un côté est sur le pli : les traits épais sont les coups de ciseaux.`;
faux = [[2 * (2 * a + 2 * b), 'Tu as compté le côté posé sur le pli. Il n\'est pas coupé : une fois la feuille dépliée, il est à l\'intérieur du trou.'], [2 * a + 2 * b, 'C\'est le tour du rectangle sur la feuille pliée. Quel trou voit-on une fois la feuille dépliée ?'], [coupe, `C'est la longueur coupée sur la feuille pliée. ${Z}`]];
} else {
const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), z = 105 / Math.max(a, b), P = [a * z, 0], Q = [0, b * z];
s = rect(0, 0, 165, 150, W) + polygone([[0, 0], P, Q], { fond: C.gris, w: 0, f: 0.25 }) + L(-8, 0, 172, 0, PLI) + L(0, -8, 0, 158, PLI) + L(...P, ...Q, COUPE) + cote(P, Q, k(c), [0, 0]) + T(a * z / 2, -8, k(a)) + T(-8, b * z / 2 + 5, k(b), { a: 'end' });
coupe = c; total = 4 * c; dit = `Une feuille pliée en quatre. Les deux plis sont en haut et à gauche, à angle droit. On coupe le coin formé par les deux plis. Longueur du coup de ciseaux : ${c} cm. Côtés du coin posés sur les plis : ${a} cm et ${b} cm.`;
txt1 = `${p.nom} plie une feuille en deux, puis encore en deux : les deux plis, en pointillés, sont perpendiculaires. ${p.il === 'elle' ? 'Elle' : 'Il'} coupe le coin formé par les plis. Le trait épais est le coup de ciseaux.`;
faux = [[4 * (a + b + c), 'Tu as compté les côtés posés sur les plis. Ils ne sont pas coupés : ils sont à l\'intérieur du trou.'], [2 * c, 'La feuille est pliée deux fois. En la dépliant une première fois, on voit deux coupes. Et la deuxième fois ?'], [c, 'C\'est un seul coup de ciseaux. Combien de fois apparaît-il quand on déplie toute la feuille ?'], [a + b + c, 'C\'est le tour du triangle sur la feuille pliée. Quel trou voit-on une fois la feuille dépliée ?']];
}
const inv = cas === 4, calc = cas === 3 ? `$4 \\times ${coupe} = ${total}$` : `$2 \\times ${coupe} = ${total}$`;
return exo({
title: 'Papier plié puis découpé', skill: 'Raisonner avec un pliage',
statement: `${txt1}${fig(dit, s)}${inv ? 'Combien mesure l\'autre côté coupé, en cm ?' : `${p.il === 'elle' ? 'Elle' : 'Il'} déplie la feuille. Quel est le périmètre du trou, en cm ?`}`,
answer: String(inv ? autre : total), hint1: 'Imagine la feuille dépliée. Le trou est formé de la partie découpée et de ses symétriques par rapport aux plis.', hint2: 'Ce qui est posé sur un pli n\'est pas coupé : cela ne fait pas partie du bord du trou.',
solution: inv ? `Le bord du trou est formé des deux coups de ciseaux et de leurs symétriques par rapport au pli. Chaque longueur coupée y apparaît donc deux fois.\n\n$${total} \\div 2 = ${coupe}$ : sur la feuille pliée, les deux côtés coupés mesurent ensemble $${coupe}$ cm. L'autre côté mesure donc $${coupe} - ${coupe - autre} = ${autre}$ cm.` : `${cas === 3 ? `Le bord du trou est formé de la coupe et de ses symétriques : elle apparaît $4$ fois.` : `Sur la feuille pliée, les ciseaux coupent $${coupe}$ cm. La symétrie conserve les longueurs : en dépliant, chaque coupe apparaît deux fois.`} Ce qui est sur un pli ne compte pas.\n\n${calc} : le périmètre du trou est $${total}$ cm.`,
fautes: faux.filter(([x]) => x > 0 && x !== (inv ? autre : total)).filter(([x], i, t) => t.findIndex((e) => e[0] === x) === i).map(([x, m]) => ({ a: String(x), m }))
});
},
() => {
const but = rnd(5, 11), nx = 8, ny = 6, u = 31, orb = ([i, j]) => [[i, j], [7 - i, j], [i, 5 - j], [7 - i, 5 - j]], id = ([i, j]) => cle([Math.min(i, 7 - i), Math.min(j, 5 - j)]);
const v = cherche(() => { const z = [].concat(...tire(Array.from({ length: 12 }, (_, k) => [k % 4, Math.floor(k / 4)]), rnd(2, 4)).map((c) => tire(orb(c), rnd(1, 3)))), s = new Set(z.map(cle)), R = [...new Set(z.map(id))], tout = [].concat(...z.map(orb)).filter((c, i, t) => t.findIndex((e) => egal(e, c)) === i); return { z, R, add: tout.filter((c) => !s.has(cle(c))), un: z.map(([i, j]) => [7 - i, j]).filter((c) => !s.has(cle(c))).length, deux: z.map(([i, j]) => [i, 5 - j]).filter((c) => !s.has(cle(c))).length }; },
(w) => w.add.length === but && w.z.length > w.R.length && w.z.length >= 4 && ![w.un, w.deux, w.un + w.deux, w.z.length, 3 * w.z.length].includes(w.add.length));
const n = v.z.length, r = v.R.length, ax = (e) => L(4 * e, -8, 4 * e, 6 * e + 8, AXE) + L(-8, 3 * e, 8 * e + 8, 3 * e, AXE);
const f = [[n, 'C\'est le nombre de cases déjà coloriées. On demande combien il faut en ajouter.'], [4 * r, 'C\'est le nombre total de cases coloriées à la fin. On demande combien il faut en ajouter.'], [3 * n, 'Une case a trois symétriques, mais certaines cases déjà coloriées sont symétriques entre elles : elles sont comptées plusieurs fois.'], [v.un + v.deux, 'Compléter pour un axe, puis pour l\'autre, sur la figure de départ, ne suffit pas : les cases ajoutées ont aussi des symétriques.'], [v.un, 'As-tu utilisé seulement l\'axe vertical ? Les deux droites doivent être des axes.'], [v.deux, 'As-tu utilisé seulement l\'axe horizontal ? Les deux droites doivent être des axes.']];
return exo({
title: 'Une mosaïque à deux axes', skill: 'Compléter une figure par deux symétries',
statement: `On prépare une mosaïque. On peut colorier de nouvelles cases, mais pas en effacer.${fig(`Quadrillage de 8 colonnes et 6 lignes. Deux droites en pointillés passent par le centre, l'une verticale, l'autre horizontale. ${n} cases sont coloriées : ${v.z.map(([i, j]) => `colonne ${i + 1}, ligne ${j + 1}`).join(' ; ')}.`, quad(nx, ny, u) + cases(v.z, nx, ny, u) + ax(u))}Combien de cases faut-il colorier, au minimum, pour que les **deux** droites en pointillés soient des axes de symétrie ?`,
answer: String(v.add.length), hint1: 'Commence par compléter la figure par rapport à un axe. Puis complète la figure obtenue par rapport à l\'autre.', hint2: 'Une case coloriée doit apparaître dans les quatre parties de la mosaïque, à des places symétriques.',
solution: `Chaque case doit apparaître dans les quatre parties, à des places symétriques. Les cases à ajouter sont en rouge.${fig(`La mosaïque complétée, avec ${v.add.length} cases ajoutées en rouge.`, quad(nx, ny, 27) + cases(v.z, nx, ny, 27) + cases(v.add, nx, ny, 27, C.rouge) + ax(27))}La figure terminée a $4 \\times ${r} = ${4 * r}$ cases, et $${n}$ étaient déjà coloriées. Il faut en colorier $${4 * r} - ${n} = ${4 * r - n}$.`,
fautes: f.filter(([x], i) => x !== v.add.length && f.findIndex((e) => e[0] === x) === i).map(([x, m]) => ({ a: String(x), m }))
});
},
() => {
const h = rnd(1, 10), m = pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]), R = 72, P = (t, r) => [r * Math.sin(t * Math.PI / 180), -r * Math.cos(t * Math.PI / 180)];
let s = cercle(0, 0, R, { fond: C.gris, f: 0.08 }); for (let i = 0; i < 12; i++) s += L(...P(30 * i, R - (i % 3 ? 7 : 12)), ...P(30 * i, R - 1), { w: i % 3 ? 1.6 : 3 });
s += L(0, 0, ...P(30 * h + m / 2, 36), { c: C.bleu, w: 5 }) + L(0, 0, ...P(6 * m, 56), { c: C.rouge, w: 3 }) + point([0, 0]);
const H = 11 - h, M = 60 - m, p = prenom();
return qcm({
title: 'Une horloge vue dans un miroir', skill: 'Utiliser la symétrie dans une situation réelle',
statement: `Une horloge sans chiffres est accrochée au mur. ${p.nom} la voit dans un miroir placé en face. Voici ce que montre le miroir.${fig(`Cadran sans chiffres, avec douze traits. Dans le miroir, en tournant depuis le haut vers la droite, la petite aiguille bleue est entre le trait ${h} et le trait ${h + 1}. La grande aiguille rouge est sur le trait ${m / 5}.`, s)}Quelle heure est-il vraiment ?`,
bon: heure(H, M), faux: [[heure(h, m), 'C\'est l\'heure lue directement dans le miroir. L\'image est retournée : la droite et la gauche sont échangées.'], [heure(H + 1, M), 'La grande aiguille est bien retournée. Regarde de nouveau la petite : entre quels traits est-elle, une fois retournée ? L\'heure est le premier des deux.'], [heure(H, m), 'Tu as retourné la petite aiguille, mais pas la grande.']],
hint1: 'Le miroir échange la droite et la gauche. L\'axe de symétrie est la droite verticale qui passe par le centre de l\'horloge.', hint2: 'Dessine le symétrique de chaque aiguille par rapport à l\'axe vertical. Lis ensuite l\'heure.',
solution: `On trace le symétrique de chaque aiguille par rapport à la droite verticale qui passe par le centre.\n\nLa grande aiguille, sur le trait $${m / 5}$, va sur le trait $${12 - m / 5}$ : elle indique $${M}$ minutes.\n\nLa petite aiguille, entre les traits $${h}$ et $${h + 1}$, va entre les traits $${H}$ et $${H + 1}$ : l'heure est $${H}$.\n\nIl est ${heure(H, M)}.`
});
},
() => {
const u = 28, nx = 10, v = cherche(() => ({ a: [rnd(0, 10), rnd(1, 5)], b: [rnd(0, 10), rnd(1, 5)] }), ({ a, b }) => a[1] !== b[1] && Math.abs(a[0] - b[0]) >= 3 && ((b[0] - a[0]) * a[1]) % (a[1] + b[1]) === 0), [A, B] = [v.a, v.b], x = A[0] + (B[0] - A[0]) * A[1] / (A[1] + B[1]), y2 = B[0] - (x - A[0]), ny = Math.max(A[1], B[1]);
const des = (e, plus) => { const q = (P) => [P[0], ny - P[1]]; let s = quad(nx, ny, e) + L(-8, ny * e, nx * e + 8, ny * e, { w: 5, c: C.vert }); for (let i = 0; i <= nx; i++) s += T(i * e, ny * e + 21, i, { t: 12, h: 1 }); return s + (plus || '') + pion(q(A), e, 'A', C.bleu) + pion(q(B), e, 'B', C.rouge); };
const w = 25, mi = (A[0] + B[0]) / 2, p = prenom();
return exo({
title: 'Le bon rebond au billard', skill: 'Utiliser un symétrique pour trouver un trajet',
statement: `${p.nom} joue au billard. La bille part de $A$, touche la bande du bas une seule fois, puis doit passer en $B$. Après le rebond, elle roule comme si elle venait tout droit du point $A'$, symétrique de $A$ par rapport à la bande.${fig(`Quadrillage. En bas, la bande, avec des repères numérotés de 0 à 10. Point A : au-dessus du repère ${A[0]}, à ${A[1]} ${pl(A[1], 'carreau', 'carreaux')} de la bande. Point B : au-dessus du repère ${B[0]}, à ${B[1]} ${pl(B[1], 'carreau', 'carreaux')} de la bande.`, des(u))}Quel repère de la bande faut-il viser ?\n\n*Refais la figure sur une feuille quadrillée.*`,
answer: String(x), hint1: 'Construis le point $A\'$, de l\'autre côté de la bande.', hint2: `Le point $A'$ est à ${cx(A[1])} au-dessous de la bande, sous le repère $${A[0]}$. Trace $[A'B]$ à la règle.`,
solution: `On place $A'$ à ${cx(A[1])} au-dessous de la bande, sous le repère $${A[0]}$. On trace le segment $[A'B]$.${fig(`Le segment qui joint A' et B coupe la bande au repère ${x}. La bille va de A à ce repère, puis à B.`, (() => { const q = (P) => [P[0] * w, (ny - P[1]) * w], z = [A[0], -A[1]]; let s = ''; for (let i = 0; i <= nx; i++) s += L(i * w, ny * w, i * w, (ny + A[1]) * w, { c: C.gris, w: 0.6 }); for (let j = 1; j <= A[1]; j++) s += L(0, (ny + j) * w, nx * w, (ny + j) * w, { c: C.gris, w: 0.6 }); s += L(...q(z), ...q([x, 0]), { c: C.gris, w: 2, d: '5 4' }) + fleche(q(A), q([x, 0]), { c: C.orange, w: 2.4 }) + fleche(q([x, 0]), q(B), { c: C.orange, w: 2.4 }); for (let i = 0; i <= nx; i++) if (![A, B].some((P) => P[0] === i && P[1] === 1)) s += T(i * w, ny * w - 8, i, { t: 12, h: 1 }); return quad(nx, ny, w) + L(-8, ny * w, nx * w + 8, ny * w, { w: 5, c: C.vert }) + s + pion([A[0], ny - A[1]], w, 'A', C.bleu) + pion([B[0], ny - B[1]], w, 'B', C.rouge) + pion([A[0], ny + A[1]], w, 'A\'', C.bleu); })())}Il coupe la bande au repère $${x}$ : c'est celui qu'il faut viser.`,
fautes: [{ a: Number.isInteger(mi) ? String(mi) : rep(mi), m: 'C\'est le milieu entre les deux repères. Les points $A$ et $B$ ne sont pas à la même distance de la bande : le rebond n\'est pas au milieu.' }, { a: String(A[0]), m: 'Ce repère est juste au-dessous de $A$. En visant là, la bille remonterait tout droit.' }, { a: String(B[0]), m: 'Ce repère est juste au-dessous de $B$. Trace le trajet depuis $A\'$ : passe-t-il par là ?' }, { a: String(y2), m: 'C\'est ce qu\'on obtient quand on échange les distances de $A$ et de $B$ à la bande. Le point $A\'$ est aussi loin de la bande que $A$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G2"] = "19e2f1";
