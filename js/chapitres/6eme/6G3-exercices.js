// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_rays(vertex, rays, arcs = [], lines = []) {
const W = 300, H = 190, cx = 150, cy = 120, R = 105;
const pt = (deg, r) => {
const a = deg * Math.PI / 180;
return [Math.round((cx + r * Math.cos(a)) * 10) / 10, Math.round((cy - r * Math.sin(a)) * 10) / 10];
};
let inner = '';
for (const ln of lines) {
const [x1, y1] = pt(ln, R);
const [x2, y2] = pt(ln + 180, R);
inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
}
for (const r of rays) {
if (!r.noLine) {
const [x, y] = pt(r.deg, R);
inner += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
}
const [lx, ly] = pt(r.deg, R + 14);
inner += this._6svgText(lx, ly + 4, r.label, { size: 13, weight: '800' });
}
arcs.forEach((ac, idx) => {
const rr = 26 + idx * 9;
const [x1, y1] = pt(ac.from, rr);
const [x2, y2] = pt(ac.to, rr);
const large = (ac.to - ac.from) > 180 ? 1 : 0;
inner += `<path d="M ${x1} ${y1} A ${rr} ${rr} 0 ${large} 0 ${x2} ${y2}" fill="none" stroke="${ac.color || '#2563eb'}" stroke-width="2"/>`;
const [tx, ty] = pt((ac.from + ac.to) / 2, rr + 24);
inner += this._6svgText(tx, ty + 4, ac.text, { size: 12, fill: ac.color || '#2563eb', weight: '700' });
});
inner += `<circle cx="${cx}" cy="${cy}" r="3" fill="var(--text-main, #334155)"/>`;
inner += this._6svgText(cx - 12, cy + 18, vertex, { size: 13, weight: '800' });
return this._6svg(W, H, inner, 300);
},
generate6G3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G3';
const A = x => this._6ans(x), W = x => this._6tex(x);
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
if (t === 1) {
const sub = this.randChoice(['nature', 'nature', 'sommet', 'cotes']);
if (sub === 'nature') {
const cat = this.randInt(0, 3);
const x = [this.randInt(5, 85), 90, this.randInt(95, 175), 180][cat];
const opts = ['un angle aigu', 'un angle droit', 'un angle obtus', 'un angle plat'];
const correct = opts[cat];
const [P, O, Q] = this._6E_pts(3);
return this._6E_mcq(ch, t, {
title: 'Nature d’un angle',
statement: `L'angle $${ang(P, O, Q)}$ mesure $${x}^\\circ$. **De quelle nature est cet angle ?**`,
hint1: `Situe la mesure $${x}^\\circ$ par rapport aux deux mesures de référence de l'équerre et de la règle (90° et 180°).`,
hint2: 'Angle aigu : mesure strictement comprise entre 0° et 90°. Angle droit : 90°. Angle obtus : strictement comprise entre 90° et 180°. Angle plat : 180°.',
solution: `**Étape 1 :** on compare $${x}^\\circ$ à $90^\\circ$ (angle droit) et à $180^\\circ$ (angle plat).\n**Conclusion :** un angle de $${x}^\\circ$ est **${correct}**.`,
skill: 'Communiquer',
_v: { k: '6G3.nature', x }
}, correct, opts.filter(o => o !== correct));
}
const [P, O, Q, Z] = this._6E_pts(4);
if (sub === 'sommet') {
return this._6E_mcq(ch, t, {
title: 'Sommet d’un angle',
statement: `**Quel est le sommet de l'angle $${ang(P, O, Q)}$ ?**`,
hint1: 'Dans la notation à trois lettres, une seule lettre a une place particulière : cherche laquelle.',
hint2: 'Un angle est formé de deux demi-droites de même origine, appelée sommet ; dans la notation avec un chapeau, le sommet est toujours écrit au milieu.',
solution: `Le sommet est la lettre du milieu : **le point $${O}$**. Les côtés sont $[${O}${P})$ et $[${O}${Q})$.`,
skill: 'Représenter',
_v: { k: '6G3.sommet', O }
}, `le point $${O}$`, [`le point $${P}$`, `le point $${Q}$`, `le point $${Z}$`]);
}
return this._6E_mcq(ch, t, {
title: 'Côtés d’un angle',
statement: `**Quels sont les côtés de l'angle $${ang(P, O, Q)}$ ?**`,
hint1: 'Trouve d’abord le sommet de l’angle, puis écris les deux demi-droites qui partent de ce point.',
hint2: 'Les côtés d’un angle sont deux demi-droites de même origine, le sommet. Une demi-droite se note en commençant par son origine, avec un crochet de ce côté.',
solution: `Les côtés sont les demi-droites **$[${O}${P})$ et $[${O}${Q})$**.`,
skill: 'Représenter',
_v: { k: '6G3.cotes', P, O, Q }
}, `$[${O}${P})$ et $[${O}${Q})$`, [`$[${P}${O})$ et $[${Q}${O})$`, `$[${O}${P}]$ et $[${P}${Q}]$`, `$(${O}${P})$ et $(${P}${Q})$`]);
}
if (t === 2) {
const sub = this.randChoice(['supp', 'plat', 'adj', 'opp']);
const [P, O, Q, R, S] = this._6E_pts(5);
if (sub === 'supp') {
const x = this.randInt(12, 168);
return this._6E_q(ch, t, {
title: 'Angles supplémentaires',
statement: `Deux angles sont supplémentaires. L'un mesure $${x}^\\circ$. **Combien mesure l'autre, en degrés ?**`,
type: 'exact', answer: A(180 - x),
hint1: 'Cherche ce qu’il faut ajouter à la mesure donnée pour obtenir la somme de deux angles supplémentaires.',
hint2: 'Deux angles sont supplémentaires lorsque la somme de leurs mesures est égale à 180°.',
solution: `**Étape 1 :** les deux angles sont supplémentaires, donc la somme de leurs mesures vaut $180^\\circ$.\n**Étape 2 :** $180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.\n**Conclusion :** l'autre angle mesure $${180 - x}^\\circ$.`,
_v: { k: '6G3.sub', tot: 180, parts: [x] }
});
}
if (sub === 'plat') {
const x = this.randInt(20, 160);
const fig = this._6E_rays(O, [{ deg: 0, label: Q }, { deg: 180, label: P }, { deg: 180 - x, label: R }], [{ from: 180 - x, to: 180, text: `${x}°` }, { from: 0, to: 180 - x, text: '?', color: '#dc2626' }]);
return this._6E_q(ch, t, {
title: 'Angle plat partagé en deux',
statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés, et $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(R, O, Q)}$, en degrés.**`,
type: 'exact', answer: A(180 - x),
hint1: `Les angles $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents : ensemble, ils forment l'angle $${ang(P, O, Q)}$. Quelle est sa nature ?`,
hint2: 'Trois points alignés forment un angle plat, qui mesure 180° ; deux angles adjacents qui forment un angle plat sont supplémentaires.',
solution: `**Étape 1 :** $${P}$, $${O}$, $${Q}$ sont alignés, donc $${ang(P, O, Q)}$ est un angle plat : $180^\\circ$.\n**Étape 2 :** $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents et forment cet angle plat : $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.\n**Conclusion :** $${ang(R, O, Q)} = ${180 - x}^\\circ$.`,
_v: { k: '6G3.sub', tot: 180, parts: [x] }
});
}
if (sub === 'adj') {
const a = this.randInt(15, 80), b = this.randInt(15, 85);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }]);
return this._6E_q(ch, t, {
title: 'Angles adjacents',
statement: `Les angles $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents, avec $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(P, O, R)}$, en degrés.**`,
type: 'exact', answer: A(a + b),
hint1: `Repère le côté commun $[${O}${Q})$ : l'angle $${ang(P, O, R)}$ est composé des deux angles donnés.`,
hint2: 'Deux angles adjacents ont le même sommet, un côté commun et sont de part et d’autre de ce côté ; la mesure de l’angle qu’ils forment ensemble est la somme de leurs mesures.',
solution: `**Étape 1 :** $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents (côté commun $[${O}${Q})$).\n**Étape 2 :** $${ang(P, O, R)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Conclusion :** $${ang(P, O, R)} = ${a + b}^\\circ$.`,
_v: { k: '6G3.add', parts: [a, b] }
});
}
const x = this.randInt(20, 160);
const fig = this._6E_rays(O, [{ deg: 0, label: Q, noLine: true }, { deg: 180, label: P, noLine: true }, { deg: x, label: S, noLine: true }, { deg: 180 + x, label: R, noLine: true }], [{ from: 180, to: 180 + x, text: `${x}°` }], [0, x]);
return this._6E_q(ch, t, {
title: 'Angles opposés par le sommet',
statement: `Les droites $(${P}${Q})$ et $(${R}${S})$ se coupent en $${O}$, et $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Combien mesure l'angle $${ang(Q, O, S)}$, en degrés ?**`,
type: 'exact', answer: A(x),
hint1: `$${ang(P, O, R)}$ et $${ang(Q, O, S)}$ sont opposés par le sommet.`,
hint2: 'Deux angles opposés par le sommet ont la même mesure.',
solution: `**Étape 1 :** les angles $${ang(P, O, R)}$ et $${ang(Q, O, S)}$ ont le même sommet $${O}$ et leurs côtés sont dans le prolongement l'un de l'autre : ils sont opposés par le sommet.\n**Étape 2 :** deux angles opposés par le sommet ont la même mesure.\n**Conclusion :** $${ang(Q, O, S)} = ${x}^\\circ$.`,
_v: { k: '6G3.same', x }
});
}
if (t === 3) {
const sub = this.randChoice(['biss', 'biss_inv', 'tour']);
const [P, O, Q, M, R] = this._6E_pts(5);
if (sub === 'biss') {
const x = this.randInt(20, 170);
return this._6E_q(ch, t, {
title: 'Bissectrice d’un angle',
statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$, qui mesure $${x}^\\circ$. **Combien mesure l'angle $${ang(P, O, M)}$, en degrés ?**`,
type: 'exact', answer: A(x / 2), placeholder: 'Ex : 35',
hint1: `Fais un schéma à main levée : la bissectrice $[${O}${M})$ coupe l'angle $${ang(P, O, Q)}$ en deux morceaux. Que peux-tu dire de ces deux morceaux ?`,
hint2: 'La bissectrice d’un angle partage cet angle en deux angles adjacents de même mesure.',
solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice de $${ang(P, O, Q)}$, donc $${ang(P, O, M)} = ${ang(M, O, Q)}$.\n**Étape 2 :** ces deux angles se partagent $${x}^\\circ$ : $${ang(P, O, M)} = ${x}^\\circ \\div 2 = ${W(x / 2)}^\\circ$.\n**Conclusion :** $${ang(P, O, M)} = ${W(x / 2)}^\\circ$.`,
_v: { k: '6G3.half', x }
});
}
if (sub === 'biss_inv') {
const y = this.randInt(10, 89);
return this._6E_q(ch, t, {
title: 'Retrouver un angle à partir de sa bissectrice',
statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$ et $${ang(M, O, Q)} = ${y}^\\circ$. **Combien mesure l'angle $${ang(P, O, Q)}$, en degrés ?**`,
type: 'exact', answer: A(2 * y),
hint1: `L'angle $${ang(P, O, Q)}$ est formé de deux angles adjacents, $${ang(P, O, M)}$ et $${ang(M, O, Q)}$ : que sais-tu de leurs mesures ?`,
hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure : chacun vaut la moitié de l’angle.',
solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice, donc $${ang(P, O, M)} = ${ang(M, O, Q)} = ${y}^\\circ$.\n**Étape 2 :** $${ang(P, O, Q)} = ${y}^\\circ + ${y}^\\circ = 2 \\times ${y}^\\circ = ${2 * y}^\\circ$.\n**Conclusion :** $${ang(P, O, Q)} = ${2 * y}^\\circ$.`,
_v: { k: '6G3.add', parts: [y, y] }
});
}
let a, b;
do { a = this.randInt(40, 170); b = this.randInt(40, 170); } while (360 - a - b < 30 || a + b <= 180);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }, { from: a + b, to: 360, text: '?', color: '#dc2626' }]);
return this._6E_q(ch, t, {
title: 'Angles autour d’un point',
statement: `Trois angles adjacents $${ang(P, O, Q)}$, $${ang(Q, O, R)}$ et $${ang(R, O, P)}$ font le tour complet du point $${O}$. On a $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$.\n${fig}\n**Combien mesure l'angle $${ang(R, O, P)}$, en degrés ?**`,
type: 'exact', answer: A(360 - a - b),
hint1: `Les trois angles remplissent tout le tour du point $${O}$ : additionne les deux angles connus, puis cherche ce qui manque.`,
hint2: 'Un tour complet autour d’un point (angle plein) mesure 360°.',
solution: `**Étape 1 :** les trois angles font le tour complet du point $${O}$ : leur somme vaut $360^\\circ$.\n**Étape 2 :** $${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${ang(R, O, P)} = 360^\\circ - ${a + b}^\\circ = ${360 - a - b}^\\circ$.\n**Conclusion :** $${ang(R, O, P)} = ${360 - a - b}^\\circ$.`,
_v: { k: '6G3.sub', tot: 360, parts: [a, b] }
});
}
const sub = this.randChoice(['secantes', 'biss_plat', 'horloge']);
const [P, O, Q, R, S, D] = this._6E_pts(6);
if (sub === 'secantes') {
const x = 2 * this.randInt(13, 77);
const halfQ = (180 - x) / 2;
return this._6E_q(ch, t, {
title: 'Droites sécantes et bissectrice',
statement: `Les droites $(${P}${Q})$ et $(${R}${S})$ se coupent en $${O}$ (les points $${P}$, $${O}$, $${Q}$ sont alignés, ainsi que $${R}$, $${O}$, $${S}$). On sait que $${ang(P, O, R)} = ${x}^\\circ$. La demi-droite $[${O}${D})$ partage l'angle $${ang(R, O, Q)}$ en deux angles de même mesure. **Combien mesure l'angle $${ang(D, O, S)}$, en degrés ?**`,
type: 'exact', answer: A(x + halfQ),
hint1: `Cherche d'abord $${ang(R, O, Q)}$, qui forme un angle plat avec $${ang(P, O, R)}$, puis $${ang(Q, O, S)}$, qui est opposé par le sommet à $${ang(P, O, R)}$.`,
hint2: `$${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ$ ; prends-en la moitié pour obtenir $${ang(D, O, Q)}$, puis décompose $${ang(D, O, S)}$ en deux angles adjacents.`,
solution: `**Étape 1 :** $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$, car $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents et forment un angle plat.\n**Étape 2 :** $[${O}${D})$ partage cet angle en deux angles égaux, donc $${ang(D, O, Q)} = ${180 - x}^\\circ \\div 2 = ${halfQ}^\\circ$.\n**Étape 3 :** $${ang(Q, O, S)}$ et $${ang(P, O, R)}$ sont opposés par le sommet : $${ang(Q, O, S)} = ${x}^\\circ$.\n**Étape 4 :** $${ang(D, O, S)} = ${ang(D, O, Q)} + ${ang(Q, O, S)} = ${halfQ}^\\circ + ${x}^\\circ = ${x + halfQ}^\\circ$.`,
_v: { k: '6G3.bissplat', x }
});
}
if (sub === 'biss_plat') {
const x = 2 * this.randInt(10, 80);
const half = (180 - x) / 2;
return this._6E_q(ch, t, {
title: 'Angle plat et bissectrice',
statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés dans cet ordre. Le point $${R}$ est tel que $${ang(P, O, R)} = ${x}^\\circ$, et $[${O}${D})$ est la bissectrice de l'angle $${ang(R, O, Q)}$. **Calcule la mesure de l'angle $${ang(P, O, D)}$, en degrés.**`,
type: 'exact', answer: A(x + half),
hint1: `Calcule d'abord $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ$.`,
hint2: `Puis $${ang(R, O, D)} = ${ang(R, O, Q)} \\div 2$, et $${ang(P, O, D)} = ${ang(P, O, R)} + ${ang(R, O, D)}$.`,
solution: `$${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$, donc $${ang(R, O, D)} = ${half}^\\circ$.\n$${ang(P, O, D)} = ${x}^\\circ + ${half}^\\circ = ${x + half}^\\circ$.`,
_v: { k: '6G3.bissplat', x }
});
}
const h = this.randInt(1, 11);
const half = Math.random() < 0.4;
const hourDeg = half ? 30 * h + 15 : 30 * h;
const minDeg = half ? 180 : 0;
let diff = Math.abs(hourDeg - minDeg);
if (diff > 180) diff = 360 - diff;
const hh = half ? `${h} h 30` : `${h} h`;
return this._6E_q(ch, t, {
title: 'Angle entre les aiguilles d’une horloge',
statement: `Il est exactement ${hh}. **Quelle est la mesure, en degrés, du plus petit angle formé par les deux aiguilles de l'horloge ?**`,
type: 'exact', answer: A(diff),
hint1: 'Le cadran est partagé en 12 intervalles égaux : calcule l’angle d’un intervalle, puis repère la position de chaque aiguille à partir du 12.',
hint2: half ? "Un tour complet mesure 360°. À la demie, la grande aiguille pointe sur le 6 et la petite aiguille est à mi-chemin entre deux nombres consécutifs." : "Un tour complet mesure 360°. À une heure « pile », la grande aiguille pointe sur le 12 et la petite exactement sur le nombre de l'heure.",
solution: `La petite aiguille est à $${hourDeg}^\\circ$ du 12 et la grande à $${minDeg}^\\circ$. L'écart est de $${Math.abs(hourDeg - minDeg)}^\\circ$` + (Math.abs(hourDeg - minDeg) > 180 ? `, et le plus petit angle vaut $360^\\circ - ${Math.abs(hourDeg - minDeg)}^\\circ = ${diff}^\\circ$.` : ` : c'est le plus petit angle.`),
skill: 'Modéliser',
_v: { k: '6G3.horloge', h, half }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G3'];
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
const INK = 'var(--text-main, #334155)';
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
const protractor = (rays, double, labels) => {
const cx = 160, cy = 160, R = 130;
const pt = (deg, r) => [Math.round((cx + r * Math.cos(deg * Math.PI / 180)) * 10) / 10, Math.round((cy - r * Math.sin(deg * Math.PI / 180)) * 10) / 10];
let inner = `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="#fef9c3" stroke="#a16207" stroke-width="1.5"/>`;
for (let d = 0; d <= 180; d += 5) {
const big = d % 10 === 0;
const [x1, y1] = pt(d, R), [x2, y2] = pt(d, R - (big ? 10 : 5));
inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a16207" stroke-width="${big ? 1.3 : 0.8}"/>`;
if (d % 20 === 0) {
const [tx, ty] = pt(d, R - 20);
inner += G._6svgText(tx, ty + (d % 180 ? 4 : -3), String(d), { size: 10, fill: '#713f12', weight: '700' });
if (double) {
const [ux, uy] = pt(d, R - 42);
inner += G._6svgText(ux, uy + (d % 180 ? 4 : -3), String(180 - d), { size: 9.5, fill: '#1e40af', weight: '600' });
}
}
}
rays.forEach((d, i) => {
const [x, y] = pt(d, R + 22);
inner += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#dc2626" stroke-width="2.4"/>`;
const [lx, ly] = pt(d, R + 34);
inner += G._6svgText(lx, ly + 4, labels[i + 1], { size: 13, weight: '800', fill: '#dc2626' });
});
inner += `<circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>` + G._6svgText(cx, cy + 18, labels[0], { size: 13, weight: '800' });
return G._6svg(320, 190, inner, 320);
};
G._6X_origWeight('6G3', 1, 3);
G._6X_add('6G3', 1, function () {
const x = 5 * this.randInt(2, 34);
const [O, P, Q] = this._6E_pts(3);
const fig = protractor([0, x], false, [O, P, Q]);
return this._6E_q('6G3', 1, {
title: 'Lire la mesure d’un angle au rapporteur',
statement: `Le centre du rapporteur est placé sur le sommet $${O}$ et le côté $[${O}${P})$ passe par le $0$.\n${fig}\n**Quelle est la mesure de l'angle $${ang(P, O, Q)}$, en degrés ?**`,
type: 'exact', answer: String(x), placeholder: 'Ex : 40',
hint1: `Pars du $0$ situé sur le côté $[${O}${P})$ et suis la graduation jusqu'au côté $[${O}${Q})$ ; les petits traits valent $5^\\circ$.`,
hint2: 'Pour mesurer un angle : centre du rapporteur sur le sommet, un côté sur le zéro, puis lecture sur la graduation qui part de ce zéro.',
solution: `**Étape 1 :** le côté $[${O}${P})$ passe par la graduation $0$.\n**Étape 2 :** le côté $[${O}${Q})$ passe par la graduation $${x}$ (${x % 10 === 0 ? 'grand trait' : 'petit trait entre deux grands traits'}).\n**Conclusion :** $${ang(P, O, Q)} = ${x}^\\circ$ ; c'est un angle ${x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus'}.`,
skill: 'Représenter',
_v: { k: '6G3.rapp', x, inner: false }
});
});
G._6X_add('6G3', 1, function () {
const kind = this.randChoice(['aigus', 'obtus']);
const n = 6;
let list;
do {
list = [];
for (let i = 0; i < n; i++) list.push(this.randChoice([this.randInt(5, 89), this.randInt(91, 179), 90, 180, this.randInt(80, 100)]));
} while (new Set(list).size < 5 || !list.some(x => (kind === 'aigus' ? x < 90 : x > 90 && x < 180)));
const cnt = list.filter(x => (kind === 'aigus' ? x < 90 : x > 90 && x < 180)).length;
return this._6E_q('6G3', 1, {
title: `Compter les angles ${kind}`,
statement: `Voici les mesures de six angles :\n$$${list.map(x => `${x}^\\circ`).join(' \\; ; \\; ')}$$\n**Combien de ces angles sont ${kind} ?**`,
type: 'exact', answer: String(cnt), placeholder: 'Ex : 2',
hint1: 'Compare chaque mesure à $90^\\circ$ (et à $180^\\circ$), une par une, en cochant celles qui conviennent.',
hint2: 'Angle aigu : mesure strictement comprise entre $0^\\circ$ et $90^\\circ$. Angle droit : $90^\\circ$. Angle obtus : mesure strictement comprise entre $90^\\circ$ et $180^\\circ$. Angle plat : $180^\\circ$.',
solution: `On classe chaque angle :\n${list.map(x => `• $${x}^\\circ$ : ${x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : 'plat'}`).join('\n')}\n**Conclusion :** il y a **${cnt}** angle${cnt > 1 ? 's' : ''} ${cnt > 1 ? kind : kind === 'aigus' ? 'aigu' : 'obtus'}.`,
skill: 'Chercher',
_v: { k: '6G3.compte', list, kind }
});
});
G._6X_origWeight('6G3', 2, 4);
G._6X_add('6G3', 2, function () {
const phi = 5 * this.randInt(2, 34);
const [O, P, Q] = this._6E_pts(3);
const fig = protractor([180, phi], true, [O, P, Q]);
const x = 180 - phi;
return this._6E_q('6G3', 2, {
title: 'Lire un angle sur la double graduation',
statement: `Le centre du rapporteur est sur le sommet $${O}$ ; le côté $[${O}${P})$ est à **gauche**, sur le zéro de la graduation intérieure (en bleu).\n${fig}\n**Quelle est la mesure de l'angle $${ang(P, O, Q)}$, en degrés ?**`,
type: 'exact', answer: String(x), placeholder: 'Ex : 40',
hint1: `Repère la graduation dont le $0$ est sur le côté $[${O}${P})$ : c'est celle qu'il faut lire, pas l'autre !`,
hint2: 'Un rapporteur porte deux graduations en sens contraires ; on lit toujours celle qui part de $0$ sur le premier côté de l’angle. Vérifie ensuite : l’angle est-il aigu ou obtus ?',
solution: `**Étape 1 :** le côté $[${O}${P})$ passe par le $0$ de la graduation intérieure.\n**Étape 2 :** sur cette graduation, le côté $[${O}${Q})$ indique $${x}$ (la graduation extérieure indique $${phi}$, c'est le piège).\n**Étape 3 (contrôle) :** l'angle est visiblement ${x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus'}, ce qui est cohérent.\n**Conclusion :** $${ang(P, O, Q)} = ${x}^\\circ$.`,
skill: 'Représenter',
_v: { k: '6G3.rapp', x, inner: true }
});
});
G._6X_add('6G3', 2, function () {
const x = this.randInt(12, 78);
const [O, P, Q, R] = this._6E_pts(4);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: 90, label: Q }, { deg: x, label: R }], [{ from: 0, to: x, text: `${x}°` }, { from: x, to: 90, text: '?', color: '#dc2626' }]);
return this._6E_q('6G3', 2, {
title: 'Angle droit partagé en deux',
statement: `L'angle $${ang(P, O, Q)}$ est droit et la demi-droite $[${O}${R})$ est à l'intérieur de cet angle, avec $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(R, O, Q)}$, en degrés.**`,
type: 'exact', answer: String(90 - x), placeholder: 'Ex : 35',
hint1: `Les angles $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents : ensemble, ils forment l'angle $${ang(P, O, Q)}$.`,
hint2: 'Un angle droit mesure $90^\\circ$ ; la mesure d’un angle formé de deux angles adjacents est la somme de leurs mesures.',
solution: `**Étape 1 :** $${ang(P, O, R)} + ${ang(R, O, Q)} = ${ang(P, O, Q)} = 90^\\circ$ (angles adjacents).\n**Étape 2 :** $${ang(R, O, Q)} = 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.\n**Conclusion :** $${ang(R, O, Q)} = ${90 - x}^\\circ$.`,
skill: 'Calculer',
_v: { k: '6G3.droit', x }
});
});
G._6X_origWeight('6G3', 3, 3);
G._6X_add('6G3', 3, function () {
let a, b;
do { a = this.randInt(20, 100); b = 2 * this.randInt(15, 60); } while (a + b > 170);
const [O, P, Q, R, M] = this._6E_pts(5);
const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }, { deg: a + b / 2, label: M }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }]);
return this._6E_q('6G3', 3, {
title: 'Bissectrice et angles adjacents',
statement: `Les angles $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents, avec $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$. La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(Q, O, R)}$.\n${fig}\n**Calcule la mesure de l'angle $${ang(P, O, M)}$, en degrés.**`,
type: 'exact', answer: String(a + b / 2), placeholder: 'Ex : 75',
hint1: `Décompose : $${ang(P, O, M)}$ est formé de $${ang(P, O, Q)}$ et de $${ang(Q, O, M)}$. Calcule d'abord $${ang(Q, O, M)}$.`,
hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure (chacun vaut la moitié de l’angle).',
solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice de $${ang(Q, O, R)}$, donc $${ang(Q, O, M)} = ${b}^\\circ \\div 2 = ${b / 2}^\\circ$.\n**Étape 2 :** $${ang(P, O, Q)}$ et $${ang(Q, O, M)}$ sont adjacents : $${ang(P, O, M)} = ${a}^\\circ + ${b / 2}^\\circ = ${a + b / 2}^\\circ$.\n**Conclusion :** $${ang(P, O, M)} = ${a + b / 2}^\\circ$.`,
skill: 'Raisonner',
_v: { k: '6G3.bissadj', a, b }
});
});
G._6X_add('6G3', 3, function () {
let a, b;
do { a = this.randInt(25, 100); b = this.randInt(20, 100); } while (a + b > 160);
const [O, P, Q, R, S] = this._6E_pts(5);
const fig = this._6E_rays(O, [{ deg: 0, label: Q }, { deg: 180, label: P }, { deg: 180 - a, label: R }, { deg: 180 - a - b, label: S }], [{ from: 180 - a, to: 180, text: `${a}°` }, { from: 180 - a - b, to: 180 - a, text: `${b}°`, color: '#059669' }, { from: 0, to: 180 - a - b, text: '?', color: '#dc2626' }]);
return this._6E_q('6G3', 3, {
title: 'Angle plat partagé en trois',
statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés. On a $${ang(P, O, R)} = ${a}^\\circ$ et $${ang(R, O, S)} = ${b}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(S, O, Q)}$, en degrés.**`,
type: 'exact', answer: String(180 - a - b), placeholder: 'Ex : 50',
hint1: `Les trois angles $${ang(P, O, R)}$, $${ang(R, O, S)}$ et $${ang(S, O, Q)}$ sont adjacents et remplissent l'angle $${ang(P, O, Q)}$.`,
hint2: 'Trois points alignés forment un angle plat, qui mesure $180^\\circ$.',
solution: `**Étape 1 :** $${P}$, $${O}$, $${Q}$ alignés, donc $${ang(P, O, Q)} = 180^\\circ$.\n**Étape 2 :** $${ang(P, O, R)} + ${ang(R, O, S)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${ang(S, O, Q)} = 180^\\circ - ${a + b}^\\circ = ${180 - a - b}^\\circ$.\n**Conclusion :** $${ang(S, O, Q)} = ${180 - a - b}^\\circ$.`,
skill: 'Calculer',
_v: { k: '6G3.plat3', a, b }
});
});
G._6X_add('6G3', 3, function () {
const x = 2 * this.randInt(12, 85);
const [O, P, Q, M] = this._6E_pts(4);
const from = this.randInt(0, 1) === 0 ? P : Q;
return this._6E_q('6G3', 3, {
title: 'Construire une bissectrice au rapporteur',
statement: `On veut construire au rapporteur la bissectrice $[${O}${M})$ de l'angle $${ang(P, O, Q)}$, qui mesure $${x}^\\circ$. On place le centre du rapporteur sur le sommet $${O}$ et le zéro d'une graduation sur le côté $[${O}${from})$.\n**Sur cette graduation, à quelle mesure, en degrés, faut-il marquer le point $${M}$ ?**`,
type: 'exact', answer: String(x / 2), placeholder: 'Ex : 35',
hint1: `La bissectrice partage l'angle en deux angles adjacents de même mesure. Fais un schéma à main levée.`,
hint2: `Le zéro est sur le côté $[${O}${from})$ : la graduation à marquer est la mesure de l'angle entre ce côté et $[${O}${M})$, qui est la moitié de l'angle $${ang(P, O, Q)}$.`,
solution: `**Étape 1 :** la bissectrice partage l'angle en deux angles adjacents de même mesure : chacun mesure $${x}^\\circ \\div 2 = ${x / 2}^\\circ$.\n**Étape 2 :** le zéro de la graduation étant sur $[${O}${from})$, on marque $${M}$ en face de la mesure $${x / 2}^\\circ$ de cette graduation, à l'intérieur de l'angle, puis on trace $[${O}${M})$.\n**Conclusion :** il faut marquer $${M}$ à $${x / 2}^\\circ$.`,
skill: 'Représenter',
_v: { k: '6G3.half', x }
});
});
G._6X_add('6G3', 3, function () {
const [O, P, Q, M] = this._6E_pts(4);
const kind = this.randInt(0, 1);
if (kind === 0) {
const correct = `en faisant passer le pli par $${O}$ et en superposant les côtés $[${O}${P})$ et $[${O}${Q})$`;
return this._6E_mcq('6G3', 3, {
title: 'Obtenir une bissectrice par pliage',
statement: `L'angle $${ang(P, O, Q)}$ est tracé sur une feuille de papier.\n**Comment obtenir sa bissectrice par pliage ?**`,
hint1: `La bissectrice part du sommet $${O}$ et partage l'angle en deux angles de même mesure.`,
hint2: `Après le pliage, les deux moitiés de l'angle situées de part et d'autre du pli doivent coïncider exactement.`,
solution: `La droite qui porte la bissectrice est l'axe de symétrie de l'angle : elle passe par le sommet $${O}$.\nEn pliant la feuille de façon que le pli passe par $${O}$ et que les côtés $[${O}${P})$ et $[${O}${Q})$ se superposent, les deux angles obtenus coïncident, donc ils ont la même mesure : le pli porte la bissectrice.`,
skill: 'Représenter',
_v: { k: '6G3.pliage', kind, O, P, Q }
}, correct, [
`en faisant passer le pli par les points $${P}$ et $${Q}$`,
`en pliant le long du côté $[${O}${P})$`,
`en faisant passer le pli par $${O}$, perpendiculairement au côté $[${O}${P})$`
]);
}
return this._6E_mcq('6G3', 3, {
title: 'Bissectrice et axe de symétrie',
statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$.\n**Quel est le symétrique de la demi-droite $[${O}${P})$ par rapport à la droite $(${O}${M})$ ?**`,
hint1: `La droite qui porte la bissectrice est l'axe de symétrie de l'angle.`,
hint2: `Imagine que tu plies la feuille le long de la droite $(${O}${M})$ : sur quoi vient se poser le côté $[${O}${P})$ ?`,
solution: `La droite $(${O}${M})$ porte la bissectrice de l'angle $${ang(P, O, Q)}$ : c'est l'axe de symétrie de cet angle.\nEn pliant la feuille le long de cette droite, le côté $[${O}${P})$ se superpose au côté $[${O}${Q})$. Le symétrique de $[${O}${P})$ est donc la demi-droite **$[${O}${Q})$**.`,
skill: 'Raisonner',
_v: { k: '6G3.pliage', kind, O, P, Q }
}, `$[${O}${Q})$`, [`$[${O}${P})$`, `$[${O}${M})$`, `$[${Q}${O})$`]);
});
G._6X_origWeight('6G3', 4, 3);
G._6X_add('6G3', 4, function () {
let a, b;
do { a = 2 * this.randInt(10, 60); b = 2 * this.randInt(10, 60); } while (a + b > 180 || a === b);
const [O, P, Q, R, M, N] = this._6E_pts(6);
return this._6E_q('6G3', 4, {
title: 'Angle formé par deux bissectrices',
statement: `Les angles $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$ sont adjacents. On trace $[${O}${M})$, bissectrice de $${ang(P, O, Q)}$, et $[${O}${N})$, bissectrice de $${ang(Q, O, R)}$. **Calcule la mesure de l'angle $${ang(M, O, N)}$, en degrés.**`,
type: 'exact', answer: String((a + b) / 2), placeholder: 'Ex : 65',
hint1: `Fais une figure à main levée. L'angle $${ang(M, O, N)}$ est formé de deux morceaux de part et d'autre de $[${O}${Q})$.`,
hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure.',
solution: `**Étape 1 :** $${ang(M, O, Q)} = ${a}^\\circ \\div 2 = ${a / 2}^\\circ$ (bissectrice de $${ang(P, O, Q)}$).\n**Étape 2 :** $${ang(Q, O, N)} = ${b}^\\circ \\div 2 = ${b / 2}^\\circ$ (bissectrice de $${ang(Q, O, R)}$).\n**Étape 3 :** ces deux angles sont adjacents : $${ang(M, O, N)} = ${a / 2}^\\circ + ${b / 2}^\\circ = ${(a + b) / 2}^\\circ$.\n**Conclusion :** $${ang(M, O, N)} = ${(a + b) / 2}^\\circ$, la moitié de $${ang(P, O, R)} = ${a + b}^\\circ$.`,
skill: 'Raisonner',
_v: { k: '6G3.deuxbiss', a, b }
});
});
G._6X_add('6G3', 4, function () {
const n = this.randChoice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36]);
const k = this.randInt(2, Math.floor(n / 2));
const ctx = this.randChoice(['Une roue de vélo possède', 'Un parapluie ouvert possède', 'Une grande roue de fête foraine possède']);
return this._6E_q('6G3', 4, {
title: 'Partager un tour en angles égaux',
statement: `${ctx} $${n}$ rayons régulièrement espacés autour du centre $O$ (deux rayons voisins forment toujours le même angle). **Quelle est la mesure, en degrés, de l'angle formé par deux rayons séparés par $${k}$ intervalles ?**`,
type: 'exact', answer: this._6ans(360 * k / n), placeholder: 'Ex : 72',
hint1: 'Calcule d’abord l’angle entre deux rayons voisins, puis multiplie par le nombre d’intervalles.',
hint2: 'Un tour complet autour d’un point mesure $360^\\circ$.',
solution: `**Étape 1 :** les $${n}$ rayons partagent le tour complet en $${n}$ angles égaux : $360^\\circ \\div ${n} = ${this._6tex(360 / n)}^\\circ$.\n**Étape 2 :** pour $${k}$ intervalles : $${k} \\times ${this._6tex(360 / n)}^\\circ = ${this._6tex(360 * k / n)}^\\circ$.\n**Conclusion :** l'angle mesure $${this._6tex(360 * k / n)}^\\circ$.`,
skill: 'Modéliser',
_v: { k: '6G3.tour', n, m: k }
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
erreur_6G3() {
const k = rnd(1, 3), a = 10 * rnd(2, 4) + (k === 1 ? 5 : pick([0, 5])), b = 10 * rnd(1, 3) + (k === 2 ? pick([0, 5]) : k === 3 && a % 10 === 5 ? 0 : 5), s = a + b, x = 180 - s;
const s1 = k === 1 ? s - 10 : s, plat = k === 2 ? 90 : 180, faux = k === 2 ? 90 - s : x + 10;
return {
type: 'relations', sujet: 'angle plat', intro: `Trois angles de même sommet, posés côte à côte, forment un angle plat. Deux d'entre eux mesurent $${a}^\\circ$ et $${b}^\\circ$. ${nom()} cherche le troisième.`, fausse: k,
lignes: [`$${a} + ${b} = ${s1}$`, { t: `Un angle plat mesure $${plat}^\\circ$.`, c: `${plat} = 180` }, { t: `Le troisième angle mesure $${plat} - ${s1} = ${faux}^\\circ$.`, c: `${faux} = ${x}` }],
pourquoi: [`Les unités font $5 + 5 = 10$ : il y a une dizaine à retenir, donc $${a} + ${b} = ${s}$.`, 'Un angle de $90^\\circ$ est un angle **droit**. Un angle plat mesure $180^\\circ$.', `On vérifie par une addition : $${s} + ${faux} = ${s + faux}$, et non $180$.`][k - 1],
correction: `$180 - ${s} = ${x}$ : le troisième angle mesure $${x}^\\circ$.`,
demande: 'Combien mesure le troisième angle, en degrés ?', reponse: x, cible: String(x),
indice: 'Reprends chaque ligne : une addition, une mesure à connaître, une soustraction.', indice2: 'Un angle plat contient deux angles droits. Refais aussi les deux calculs sans regarder leur résultat.'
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
const pl = G.atelier.pl;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const fig = G.atelierFigures.fig;
const point = G.atelierFigures.point;
const droit = G.atelierFigures.droit;
const G7 = { g: 700 };
const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const lettres = (n) => tire('ABCDEFGHJKLMNPRSTUV'.split(''), n);
const deg = (x) => `$${x}^\\circ$`;
const ang = (s) => `\\widehat{${s}}`;
const nat = (x) => (x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : 'plat');
const parts = (x) => { const n = Math.floor(x / 30), r = x % 30, k = r >= 20 ? n + 1 : n; return `${r === 0 ? 'environ' : r >= 20 ? 'un peu moins de' : 'un peu plus de'} $${k}$ ${pl(k, 'part')}`; };
const P = (S, d, a) => [S[0] + d * Math.cos(a * Math.PI / 180), S[1] - d * Math.sin(a * Math.PI / 180)];
const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
const rayon = (S, d, a, o = { w: 2.4 }) => trait(S, P(S, d, a), o);
const part = (S, d, a, b, c = C.vert) => polygone([S, ...suite(19, (k) => P(S, d, a + (b - a) * k / 18))], { fond: c, c, f: 0.22, w: 1.4 });
const mot = (S, d, a, s, o) => { const A = P(S, d, a); return T(A[0], A[1] + 5, s, o); };
const rapporteur = (S) => polygone([[S[0] + 158, S[1] + 14], ...suite(37, (k) => P(S, 158, 5 * k)), [S[0] - 158, S[1] + 14]], { fond: C.gris, c: C.gris, f: 0.07, w: 1.3 })
+ suite(37, (k) => trait(P(S, k % 2 ? 100 : 95, 5 * k), P(S, 107, 5 * k), { c: C.gris, w: k % 2 ? 1 : 1.7 })).join('')
+ suite(19, (k) => mot(S, 145, 10 * k, 10 * k, { t: 12 }) + mot(S, 121, 10 * k, 180 - 10 * k, { t: 12, c: C.bleu })).join('');
const lu = (a) => `${a} sur la graduation extérieure et ${180 - a} sur la graduation intérieure`;
const prevues = (bon, l) => l.filter(([x], i) => x > 0 && x !== bon && l.findIndex((e) => e[0] === x) === i).map(([x, m]) => ({ a: String(x).replace('.', ','), m }));
const remarques = (q, o) => {
const S = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), N = o.nombres(S), bon = Number(String(q.answer).replace(',', '.')), [a, b] = N;
const plat = 'C\'est ce qui manque pour faire un angle plat.', donne = 'C\'est un nombre de l\'énoncé. Fais un dessin et repère l\'angle demandé.';
switch (q.title.replace(/’/g, '\'')) {
case 'Nature d\'un angle':
return [[/aigu/i, '« Aigu » veut dire : strictement entre $0^\\circ$ et $90^\\circ$. Relis la mesure de l\'énoncé.'], [/droit/i, '« Droit » veut dire : exactement $90^\\circ$, comme le coin d\'une feuille. Relis la mesure de l\'énoncé.'],
[/obtus/i, '« Obtus » veut dire : strictement entre $90^\\circ$ et $180^\\circ$. Relis la mesure de l\'énoncé.'], [/plat/i, '« Plat » veut dire : exactement $180^\\circ$, avec deux côtés qui se prolongent. Relis la mesure de l\'énoncé.']].map(([x, m]) => ({ a: x, m }));
case 'Sommet d\'un angle': {
const n = S.match(/widehat\{(\w)(\w)(\w)\}/);
return [{ a: [`le point $${n[1]}$`, `le point $${n[3]}$`], m: 'Ce point est sur un côté de l\'angle. Le sommet est le point commun aux deux côtés : où est-il écrit dans le nom ?' }, { a: /./, m: 'Cette lettre n\'est pas dans le nom de l\'angle. Relis les trois lettres sous le chapeau.' }];
}
case 'Côtés d\'un angle':
return [{ a: /\]/, m: 'Un crochet de chaque côté, c\'est un segment. Les côtés d\'un angle ne s\'arrêtent pas : ce sont des demi-droites.' }, { a: /^\$?\(/, m: 'Des parenthèses de chaque côté, c\'est une droite entière. Un côté d\'angle a une origine.' }, { a: /./, m: 'Ces demi-droites ne partent pas du même point. L\'origine, juste après le crochet, doit être le sommet.' }];
case 'Lire la mesure d\'un angle au rapporteur': case 'Lire un angle sur la double graduation':
return [{ a: String(180 - bon), m: 'Tu es parti du mauvais zéro. Cherche le $0$ placé sur le premier côté, puis suis la graduation qui part de lui.' }, { a: [5, -5, 10, -10].map((e) => String(bon + e)), m: 'Tu es tout près. Recompte à partir du nombre écrit juste avant : un petit trait vaut $5^\\circ$.' }];
case 'Compter les angles aigus': case 'Compter les angles obtus': {
const l = N.slice(-6), n = (f) => l.filter(f).length, aigu = /aigus/.test(q.title), A = n((x) => x < 90), O = n((x) => x > 90 && x < 180), D = n((x) => x === 90), Q = n((x) => x === 180);
const lot = [[aigu ? A + D : O + D, 'As-tu compté un angle de $90^\\circ$ ? Un angle droit n\'est ni aigu ni obtus.'], aigu ? [O, 'Un angle aigu est plus petit qu\'un angle droit. Reprends chaque mesure et compare-la à $90^\\circ$.'] : [O + Q, 'As-tu compté un angle de $180^\\circ$ ? Un angle plat n\'est pas obtus.'],
...suite(7, (k) => [k, 'Reprends les six mesures une par une, et coche celles qui conviennent : compare chacune à $90^\\circ$ et à $180^\\circ$.'])];
return lot.filter(([x], k) => x !== bon && lot.findIndex((e) => e[0] === x) === k).map(([x, m]) => ({ a: String(x), m }));
}
case 'Angles opposés par le sommet':
return [{ a: String(180 - a), m: 'C\'est la mesure de l\'angle voisin, celui qui forme un angle plat avec l\'angle donné. L\'angle demandé est en face.' }, { a: String(360 - a), m: 'C\'est tout le reste du tour. L\'angle demandé est seulement celui qui est en face de l\'angle donné.' }];
case 'Angle droit partagé en deux':
return [{ a: String(180 - a), m: `${plat} Ici, l'angle entier est droit.` }, { a: String(90 + a), m: 'Tu as additionné. L\'angle cherché est une partie de l\'angle droit : il est plus petit que lui.' }, { a: String(a), m: 'C\'est l\'angle donné. On demande l\'autre partie de l\'angle droit.' }];
case 'Angles supplémentaires': case 'Angle plat partagé en deux':
return [{ a: String(90 - a), m: 'Tu as complété pour faire un angle droit. Ici, les deux angles font ensemble un demi-tour.' }, { a: String(a), m: 'C\'est l\'angle donné. On demande l\'autre angle.' }, { a: String(180 + a), m: 'Tu as additionné. L\'angle cherché est une partie de l\'angle plat : il est plus petit que lui.' }, { a: String(360 - a), m: 'Tu as complété pour faire un tour entier. Ici, les deux angles font ensemble un demi-tour.' }];
case 'Angles adjacents':
return [{ a: String(Math.abs(a - b)), m: 'Tu as soustrait. Les deux angles sont de part et d\'autre du côté commun : l\'angle demandé les contient tous les deux.' }, { a: String(180 - a - b), m: `${plat} On demande l'angle formé par les deux angles réunis.` }, { a: [String(a), String(b)], m: 'C\'est un seul des deux angles. L\'angle demandé les contient tous les deux.' }];
case 'Trouver l\'erreur : angle plat':
return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais le travail sans regarder : additionne, rappelle-toi la mesure d\'un angle plat, puis soustrais. Compare ensuite chaque ligne.' }];
case 'Corriger l\'erreur : angle plat': {
const f = S.match(/Ligne 3[\s\S]*?= (\d+)/);
return [...(f ? [{ a: f[1], m: 'C\'est le résultat du travail qui contient une erreur. Reprends chaque ligne, puis termine le calcul.' }] : []), { a: String(a + b), m: 'C\'est la somme des deux angles connus. On demande le troisième.' }, { a: [String(180 - a), String(180 - b)], m: 'Tu as enlevé un seul des deux angles connus à l\'angle plat.' }];
}
case 'Bissectrice et angles adjacents':
return [{ a: o.decimal(a + b), m: 'C\'est l\'angle formé par les deux angles réunis. La bissectrice s\'arrête au milieu du deuxième.' }, { a: o.decimal(b / 2), m: 'C\'est la moitié du deuxième angle. Il reste un morceau à ajouter : suis l\'angle demandé d\'un côté à l\'autre.' }, { a: o.decimal((a + b) / 2, 1), m: 'Tu as partagé l\'angle entier en deux. La bissectrice partage seulement le deuxième angle.' }, { a: o.decimal(a / 2 + b, 1), m: 'Tu as pris la moitié du premier angle. Relis : quel angle la bissectrice partage-t-elle ?' }];
case 'Construire une bissectrice au rapporteur':
return [{ a: o.decimal(a), m: 'C\'est la mesure de l\'angle entier : le point serait sur l\'autre côté. La bissectrice est entre les deux côtés.' }, { a: o.decimal(180 - a / 2), m: 'C\'est le nombre écrit en face, sur l\'autre graduation. On suit celle dont le zéro est sur le côté.' }, { a: o.decimal(2 * a), m: 'Tu as doublé. La bissectrice partage l\'angle : chaque part est plus petite que lui.' }, { a: o.decimal(180 - a), m: plat + ' La bissectrice partage l\'angle en deux parts égales.' }];
case 'Angles autour d\'un point':
return [{ a: String(a + b), m: 'C\'est la somme des deux angles connus. Que faut-il ajouter pour faire un tour complet ?' }, { a: String(a + b - 180), m: 'Tu as comparé la somme à un angle plat. Ici, les trois angles font un tour complet.' }, { a: [String(360 - a), String(360 - b)], m: 'Tu as enlevé un seul des deux angles connus au tour complet.' }, { a: String(Math.abs(a - b)), m: 'Tu as soustrait les deux angles connus. Fais d\'abord leur somme, puis pense au tour complet.' }];
case 'Bissectrice d\'un angle': case 'Bissectrice':
return [{ a: o.decimal(2 * a), m: 'Tu as doublé. Ici, on connaît l\'angle entier, et on demande une de ses deux parts.' }, { a: o.decimal(a), m: 'C\'est l\'angle entier. La bissectrice le partage : on demande une seule part.' }, { a: o.decimal(180 - a), m: plat + ' La bissectrice partage l\'angle en deux parts égales.' }];
case 'Retrouver un angle à partir de sa bissectrice':
return [{ a: o.decimal(a / 2, 1), m: 'Tu as pris la moitié. Ici, on connaît déjà une moitié, et on demande l\'angle entier.' }, { a: o.decimal(a), m: 'C\'est une des deux parts. On demande l\'angle entier.' }, { a: o.decimal(180 - a), m: plat + ' Combien de parts égales l\'angle entier contient-il ?' }];
case 'Angle plat partagé en trois':
return [{ a: String(a + b), m: 'C\'est la somme des deux angles connus. Il manque le troisième pour faire un angle plat.' }, { a: [String(180 - a), String(180 - b)], m: 'Tu as enlevé un seul des deux angles connus à l\'angle plat.' }, { a: String(360 - a - b), m: 'Tu as complété jusqu\'au tour complet. Trois points alignés donnent un demi-tour.' }];
case 'Obtenir une bissectrice par pliage':
return [{ a: /points/, m: 'Ce pli relie un point de chaque côté. Il ne passe pas par le sommet, il ne peut donc pas partager l\'angle en deux.' }, { a: /le long/, m: 'Ce pli suit un côté de l\'angle. L\'angle reste tout entier du même côté du pli.' }, { a: /perpendiculairement/, m: 'Ce pli fait un angle droit avec un côté. Fais l\'essai avec un angle de $60^\\circ$ : obtiens-tu deux parts égales ?' }];
case 'Bissectrice et axe de symétrie': {
const n = S.match(/\[(\w)(\w)\)\$ est la bissectrice/), d = S.match(/symétrique de la demi-droite \$\[(\w)(\w)\)/);
return [{ a: `$[${n[1]}${n[2]})$`, m: 'C\'est la bissectrice elle-même, donc le pli. Quand on plie, qu\'est-ce qui vient se poser de l\'autre côté ?' }, { a: `$[${d[1]}${d[2]})$`, m: 'C\'est la demi-droite de départ. Elle n\'est pas posée sur le pli : que devient-elle quand on plie la feuille ?' }, { a: /./, m: 'Regarde l\'origine, juste après le crochet. Le sommet est sur le pli : il ne bouge pas.' }];
}
case 'Droites sécantes':
return [{ a: /49/, m: 'Tu as complété pour faire un angle droit. Deux angles voisins forment ici un angle plat.' }, { a: /^\$?139[\s\S]*139[\s\S]*139/, m: 'L\'un des trois angles est en face de l\'angle donné. Que sais-tu de deux angles opposés par le sommet ?' }, { a: /./, m: 'Additionne les quatre angles : ils doivent faire un tour complet, $360^\\circ$.' }];
case 'Défi : Droites sécantes et bissectrice': case 'Défi : Angle plat et bissectrice':
return [{ a: String((180 - a) / 2), m: 'C\'est une moitié de l\'angle partagé. Il reste un morceau à ajouter : suis l\'angle demandé d\'un côté à l\'autre.' }, { a: String(180 - a), m: 'C\'est l\'angle que la bissectrice va partager. Il faut encore en prendre une part, puis ajouter un autre angle.' }, { a: [String(a), String(a / 2)], m: 'Commence par un dessin. La bissectrice ne partage pas l\'angle donné, mais son voisin.' }, { a: '90', m: 'L\'angle a l\'air droit sur ton dessin ? Calcule-le morceau par morceau.' }];
case 'Défi : Partager un tour en angles égaux': {
const [n, k] = N;
return [{ a: o.decimal(360 / n, 2), m: 'C\'est l\'angle entre deux rayons voisins. Combien d\'intervalles y a-t-il ici ?' }, { a: o.decimal(180 * k / n, 2), m: 'Tu as partagé un demi-tour. Les rayons font le tour complet du centre.' }, { a: [o.decimal(360 * (k - 1) / n, 2), o.decimal(360 * (k + 1) / n, 2)], m: 'Compte les intervalles, et non les rayons : l\'énoncé donne directement leur nombre.' }, { a: o.decimal(360 / k, 2), m: 'Tu as divisé le tour par le nombre d\'intervalles demandés. Partage-le d\'abord entre tous les rayons.' }];
}
case 'Défi : Angle entre les aiguilles d\'une horloge': {
const m = S.match(/exactement (\d+) h( 30)?/), h = Number(m[1]);
return [{ a: String(360 - bon), m: 'C\'est l\'angle mesuré en faisant le grand tour. On demande le plus petit des deux.' }, m[2] ? { a: String(Math.abs(30 * h - 180)), m: 'À la demie, la petite aiguille n\'est plus en face du nombre des heures : elle a avancé.' } : { a: String(6 * h), m: 'As-tu compté $6^\\circ$ par heure ? C\'est l\'angle qui correspond à une minute. Partage le tour complet en $12$.' },
...(m[2] ? [{ a: String(30 * h), m: 'C\'est l\'angle compté à partir du $12$. Où se trouve la grande aiguille ?' }] : []), { a: String(h), m: 'C\'est l\'heure. On demande un angle en degrés : partage d\'abord le tour en $12$.' }];
}
case 'Défi : Angle formé par deux bissectrices':
return [{ a: String(a + b), m: 'C\'est la somme des deux angles entiers. Chaque bissectrice en garde seulement une moitié.' }, { a: [String(a / 2), String(b / 2)], m: 'C\'est une seule moitié. L\'angle demandé va d\'une bissectrice à l\'autre.' }, { a: String(Math.abs(a - b) / 2), m: 'Tu as soustrait les deux moitiés. Elles sont de part et d\'autre du côté commun.' }];
case 'Défi : Bissectrices d\'angles supplémentaires':
return [{ a: '180', m: 'C\'est l\'angle plat entier. Chaque bissectrice partage un angle en deux.' }, { a: ['32', '58'], m: 'C\'est une seule des deux moitiés. L\'angle demandé va d\'une bissectrice à l\'autre.' }, { a: '116', m: 'C\'est l\'angle voisin de l\'angle donné. Il faut encore utiliser les deux bissectrices.' }, { a: '64', m: donne }];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6G3(q, o) {
const vus = new Set(), neuf = (x) => !vus.has(String(x)) && vus.add(String(x));
return remarques(q, o).map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter(neuf), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
},
familles_6G3() {
return {
1: [
() => {
const x = pick([25, 35, 40, 50, 60, 65, 90, 115, 120, 130, 140, 150, 155]), t = 10 * rnd(0, 35), [O, A, B] = lettres(3), S = [0, 0], loin = (l) => l.every((u, i) => l.every((v, j) => i === j || Math.abs(u - v) >= 30));
const autres = cherche(() => tire(suite(31, (k) => 5 * k + 15), 3), (l) => loin([x, ...l]) && l.some((y) => nat(y) !== nat(x)) && (x === 90 || l.some((y) => nat(y) === nat(x))));
return qcm({
title: 'Estimer un angle à l\'œil', skill: 'Estimer la mesure d\'un angle sans instrument',
statement: `Voici un angle.${fig(`Angle ${A}${O}${B} de sommet ${O}. Son ouverture vaut environ ${Math.round(x / 9)} dixièmes de celle d'un angle droit.`, part(S, 32, t, t + x) + rayon(S, 118, t) + rayon(S, 96, t + x) + point(S) + mot(S, 134, t, A, G7) + mot(S, 112, t + x, B, G7) + mot(S, 18, t + x / 2 + 180, O, G7))}Sans rapporteur, quelle mesure est la plus proche de celle de $${ang(A + O + B)}$ ?`,
bon: deg(x), faux: autres.map((y) => [deg(y), nat(y) === nat(x) ? 'Un angle droit, c\'est trois parts de $30^\\circ$ côte à côte. Combien de ces parts tiennent dans l\'angle dessiné ?'
: `Un angle de ${deg(y)} est ${nat(y)}. Pose en pensée le coin d'une feuille sur le sommet : l'angle dessiné dépasse-t-il ?`]),
hint1: 'Compare d\'abord avec un angle droit, comme le coin d\'une feuille. L\'angle est-il plus ouvert ou moins ouvert ?', hint2: 'Partage ensuite l\'angle droit en trois parts de $30^\\circ$. Combien de parts comptes-tu ?',
solution: `${x === 90 ? 'L\'angle a la même ouverture que le coin d\'une feuille : il est droit.' : `L'angle est ${x < 90 ? 'moins' : 'plus'} ouvert qu'un angle droit : il est ${nat(x)}.`}\n\n${x === 90 ? '' : `Un angle droit, c'est trois parts de $30^\\circ$. Ici, on compte ${parts(x)}. `}Parmi les mesures proposées, ${deg(x)} est la plus proche.`
});
},
() => {
const egal = rnd(1, 3) === 1, [x, y] = cherche(() => [5 * rnd(6, 22), 5 * rnd(6, 22)], ([u, v]) => (egal ? u === v : Math.abs(u - v) >= 20 && Math.abs(u - v) <= 40));
const long = egal ? rnd(0, 1) : rnd(1, 4) > 1 ? (x < y ? 0 : 1) : (x < y ? 1 : 0), D = [0, 1].map((i) => (i === long ? 125 : 48)), g = (i, a) => Math.max(0, -Math.cos(a * Math.PI / 180) * D[i]);
const S1 = [g(0, x), 0], S2 = [S1[0] + D[0] + 40 + g(1, y), 0], un = (S, i, a) => part(S, 24, 0, a) + rayon(S, D[i], 0) + rayon(S, D[i], a) + point(S) + T(S[0] + 18, 26, `angle ${i + 1}`, { t: 14 });
const bon = egal ? 'Les deux angles ont la même mesure' : `L'angle ${x > y ? 1 : 2} est le plus grand`;
const tous = [[`L'angle 1 est le plus grand`, 0], [`L'angle 2 est le plus grand`, 1], ['Les deux angles ont la même mesure', 2], ['On ne peut pas comparer : les côtés n\'ont pas la même longueur', 3]];
return qcm({
title: 'Comparer deux angles dessinés', skill: 'Comparer des ouvertures, sans regarder la longueur des côtés',
statement: `Voici deux angles.${fig(`Angle 1 : côtés ${long ? 'courts' : 'longs'}, ouverture de ${x} degrés. Angle 2 : côtés ${long ? 'longs' : 'courts'}, ouverture de ${y} degrés.`, un(S1, 0, x) + un(S2, 1, y))}Que peut-on dire de ces deux angles ?`,
bon, faux: tous.filter(([s]) => s !== bon).map(([s, k]) => [s, k === 3 ? 'Un côté d\'angle est une demi-droite : on n\'en dessine qu\'un morceau. Sa longueur ne compte pas.' : k === 2 ? 'Imagine que tu décalques un angle et que tu le poses sur l\'autre. Les deux ouvertures se recouvrent-elles exactement ?' : k === long ? 'As-tu regardé la longueur des côtés ? Compare seulement les ouvertures, près des sommets.' : 'Imagine que tu décalques cet angle et que tu le poses sur l\'autre, sommet sur sommet. Est-ce qu\'il dépasse ?']),
hint1: 'Qu\'est-ce qui fait la taille d\'un angle : ses côtés, ou l\'ouverture entre eux ?', hint2: 'Prolonge en pensée les côtés courts. Compare ensuite l\'inclinaison des côtés qui montent.',
solution: `La longueur des côtés ne compte pas : on peut les prolonger sans changer l'angle. On compare les ouvertures.\n\n${egal ? 'En décalquant un angle et en le posant sur l\'autre, les côtés se recouvrent : les deux angles ont la même mesure.' : `L'angle ${x > y ? 1 : 2} est plus ouvert : c'est le plus grand.`} Au rapporteur, l'angle 1 mesure ${deg(x)} et l'angle 2 ${deg(y)}.`
});
},
() => {
const [A, B, E, D] = lettres(4), h = rnd(130, 150), H = { [B]: [0, 130], [E]: [250, 130], [A]: [rnd(60, 190), 130 - h + 10], [D]: [rnd(95, 155), 130] };
const cible = pick([[A, B, D], [A, E, D], [D, A, B], [D, A, E], [B, A, E]]), [S, U, V] = cible;
const memes = [[A, B, D], [A, D, E], [A, B, E], [D, A, B], [D, A, E], [B, A, E], [E, A, B]].filter((t) => t[0] === S && !(t.includes(U) && t.includes(V))), voisin = S === A || S === D ? memes[0] : null;
const dir = (Q) => Math.atan2(H[S][1] - H[Q][1], H[Q][0] - H[S][0]) * 180 / Math.PI; let [a, b] = [dir(U), dir(V)]; if (Math.abs(a - b) > 180) { if (a < b) a += 360; else b += 360; }
const cote = (X, Y) => trait(H[X], H[Y], { w: 2.2 }), n = (X, Y, Z) => `$${ang(X + Y + Z)}$`, bon = rnd(0, 1) ? n(U, S, V) : n(V, S, U);
const mauvais = 'Le sommet s\'écrit au milieu. Pose ton doigt sur le sommet de l\'angle marqué : quelle est sa lettre ?';
const faux = [[n(S, U, V), mauvais], [n(S, V, U), mauvais], ...(voisin ? [[n(voisin[1], S, voisin[2]), 'Le sommet est bon. Suis maintenant les deux côtés de l\'angle marqué : par quels points passent-ils ?']] : [[n(A, D, S), mauvais]])];
return qcm({
title: 'Nommer l\'angle marqué', skill: 'Écrire le nom d\'un angle repéré sur une figure',
statement: `Le point $${D}$ est sur le côté $[${B}${E}]$ du triangle $${A}${B}${E}$.${fig(`Triangle ${A}${B}${E}. Le point ${D} est sur le segment [${B}${E}], et le segment [${A}${D}] est tracé. L'angle marqué a pour sommet ${S}. Ses côtés passent par ${U} et par ${V}.`, part(H[S], 30, a, b) + cote(A, B) + cote(A, E) + cote(B, E) + cote(A, D) + [A, B, D, E].map((X) => point(H[X])).join('') + T(H[A][0], H[A][1] - 10, A, G7) + T(-10, 148, B, G7) + T(260, 148, E, G7) + T(H[D][0], 150, D, G7))}Quel est le nom de l'angle marqué en vert ?`,
bon, faux: melange(faux), hint1: 'Trouve d\'abord le sommet de l\'angle marqué, là où ses deux côtés se rejoignent.', hint2: 'Suis chaque côté à partir du sommet et note un point. Écris ces deux points de part et d\'autre du sommet.',
solution: `L'angle marqué a pour sommet $${S}$ : cette lettre s'écrit au milieu. Ses côtés sont $[${S}${U})$ et $[${S}${V})$.\n\nC'est l'angle $${ang(U + S + V)}$, qui se note aussi $${ang(V + S + U)}$.`
});
}
],
2: [
() => {
const cas = pick(['juste', 'grad', 'centre', 'zero']), g = rnd(0, 1), [O, A, B] = lettres(3), p = prenom(), x = 5 * pick([5, 6, 7, 8, 10, 11, 12, 13, 23, 24, 25, 26, 28, 29, 30]);
const S = cas === 'centre' ? [pick([-34, 34]), 0] : [0, 0], e = cas === 'zero' ? pick([20, 25, 30]) : 0, dirA = g ? 180 - e : e, dirB = cas === 'zero' ? cherche(() => 5 * rnd(8, 28), (d) => Math.abs(d - dirA) >= 30 && Math.abs(d - 90) >= 10) : g ? 180 - x : x;
const bord = (d) => { const u = [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], s = S[0] * u[0], r = -s + Math.sqrt(s * s + 106 * 106 - S[0] * S[0]), Q = [S[0] + r * u[0], r * u[1]]; return { r, a: Math.atan2(Q[1], Q[0]) * 180 / Math.PI }; };
const R1 = bord(dirA), R2 = bord(dirB), v = Math.round(R2.a / 5) * 5, lue = g ? 180 - v : v, dit = cas === 'grad' ? 180 - lue : lue;
const tous = { juste: 'Elle est juste', grad: 'Elle est fausse : ce nombre est lu sur la mauvaise graduation', centre: 'Elle est fausse : le centre du rapporteur n\'est pas sur le sommet', zero: 'Elle est fausse : aucun côté de l\'angle ne passe par un zéro' };
const m = { juste: 'Vérifie trois choses, dans l\'ordre : le centre du rapporteur, le zéro sur un côté, puis la graduation suivie.', grad: 'Cherche le côté posé sur un zéro, puis suis cette graduation jusqu\'à l\'autre côté. Quel nombre trouves-tu ?', centre: 'Le centre est marqué par une croix, en bas du rapporteur. Compare sa place avec celle du sommet.', zero: 'Cherche les deux zéros, à gauche et à droite. Un côté de l\'angle passe-t-il par l\'un d\'eux ?' };
const sens = dirB > dirA ? 1 : -1, croix = trait([-6, 0], [6, 0], { c: C.rouge, w: 2 }) + trait([0, -6], [0, 6], { c: C.rouge, w: 2 });
return qcm({
title: 'Contrôler une mesure au rapporteur', skill: 'Vérifier la position du rapporteur et la graduation lue',
statement: `${p.nom} pose un rapporteur sur l'angle $${ang(A + O + B)}$. La croix rouge marque le centre du rapporteur.${fig(`Rapporteur posé sur un angle de sommet ${O}. ${cas === 'centre' ? `Le sommet ${O} est à ${S[0] > 0 ? 'droite' : 'gauche'} du centre du rapporteur.` : `Le sommet ${O} est au centre du rapporteur.`} Le côté [${O}${A}) passe par ${lu(Math.round(R1.a))}. Le côté [${O}${B}) passe ${cas === 'centre' ? 'près de' : 'par'} ${lu(v)}.`, rapporteur([0, 0]) + rayon(S, R1.r, dirA) + rayon(S, R2.r, dirB) + point(S) + croix + (cas === 'zero' ? mot(S, 80, dirA - 12 * sens, A, G7) : T(S[0] + (g ? -64 : 64), 30, A, G7)) + mot(S, Math.min(74, R2.r - 22), dirB + (R2.r < 96 ? 17 : 12) * sens, B, G7) + T(S[0], 30, O, G7))}${p.il === 'elle' ? 'Elle' : 'Il'} annonce : « Cet angle mesure ${deg(dit)}. » Que penser de cette réponse ?`,
bon: tous[cas], faux: melange(Object.keys(tous).filter((k) => k !== cas).map((k) => [tous[k], m[k]])),
hint1: 'Trois vérifications : le centre est sur le sommet, un côté passe par un zéro, on suit la graduation de ce zéro.', hint2: 'Estime aussi l\'angle : est-il plus ouvert ou moins ouvert qu\'un angle droit ? Le nombre annoncé convient-il ?',
solution: { juste: `Le centre est sur le sommet $${O}$. Le côté $[${O}${A})$ passe par un zéro. En suivant cette graduation, on lit bien $${dit}$ sur l'autre côté.\n\nLa réponse est juste : l'angle mesure ${deg(dit)}.`, grad: `Le centre est sur le sommet, et $[${O}${A})$ passe par le zéro ${g ? 'intérieur (en bleu)' : 'extérieur'}. En suivant cette graduation, on lit $${lue}$, et non $${dit}$.\n\nL'angle mesure ${deg(lue)}. C'est cohérent : il est ${nat(lue)}.`, centre: `Le centre du rapporteur est à côté du sommet $${O}$. Le nombre lu n'est pas la mesure de l'angle.\n\nIl faut d'abord déplacer le rapporteur pour poser son centre sur $${O}$.`, zero: `Le centre est bien sur le sommet, mais $[${O}${A})$ passe par $${dirA}$ et par $${180 - dirA}$, pas par un zéro.\n\nIl faut tourner le rapporteur jusqu'à ce qu'un zéro soit sur $[${O}${A})$, ou soustraire les deux nombres lus sur une même graduation : $${Math.max(dirA, dirB)} - ${Math.min(dirA, dirB)} = ${Math.abs(dirA - dirB)}$. L'angle mesure ${deg(Math.abs(dirA - dirB))}.` }[cas]
});
},
() => {
const [O, A, B, D, E, F] = lettres(6), t = rnd(0, 20), u = pick([50, 55, 60, 65, 115, 120, 125]), v = Math.round((180 - u) * pick([0.4, 0.6])), S = [0, 0], w = (X, Y) => `$${ang(X + O + Y)}$`;
const tr = (X, Y, Z) => `Les angles ${w(X, Y)} et ${w(Y, Z)} `;
const vrais = [[[`Les angles ${w(A, D)} et ${w(B, E)} sont opposés par le sommet.`, `$[${O}${A})$ prolonge $[${O}${B})$, et $[${O}${D})$ prolonge $[${O}${E})$.`], [`Les angles ${w(D, B)} et ${w(E, A)} sont opposés par le sommet.`, `$[${O}${D})$ prolonge $[${O}${E})$, et $[${O}${B})$ prolonge $[${O}${A})$.`]],
[[`${tr(A, D, B)}sont supplémentaires.`, `Ils forment ensemble l'angle plat $${ang(A + O + B)}$.`], [`${tr(A, F, B)}sont supplémentaires.`, `Ils forment ensemble l'angle plat $${ang(A + O + B)}$.`], [`${tr(E, A, D)}sont supplémentaires.`, `Ils forment ensemble l'angle plat $${ang(E + O + D)}$.`]],
[[`${tr(D, F, B)}sont adjacents.`, `Ils sont de part et d'autre du côté commun $[${O}${F})$.`], [`${tr(A, D, F)}sont adjacents.`, `Ils sont de part et d'autre du côté commun $[${O}${D})$.`]]];
const fauxP = [[[`Les angles ${w(A, D)} et ${w(F, B)} sont opposés par le sommet.`, `$[${O}${D})$ et $[${O}${F})$ ne se prolongent pas.`], [`Les angles ${w(D, F)} et ${w(E, A)} sont opposés par le sommet.`, `$[${O}${F})$ et $[${O}${A})$ ne se prolongent pas.`]],
[[`${tr(D, F, B)}sont supplémentaires.`, `Ensemble, ils forment $${ang(D + O + B)}$, qui n'est pas un angle plat.`], [`${tr(A, D, F)}sont supplémentaires.`, `Ensemble, ils forment $${ang(A + O + F)}$, qui n'est pas un angle plat.`], [`Les angles ${w(A, D)} et ${w(B, E)} sont supplémentaires.`, 'Ils sont opposés par le sommet : ils ont la même mesure, et ils ne sont pas droits.']],
[[`Les angles ${w(D, F)} et ${w(D, B)} sont adjacents.`, `Ils ont un côté commun, $[${O}${D})$, mais ils sont du même côté : l'un est dans l'autre.`], [`Les angles ${w(A, D)} et ${w(F, B)} sont adjacents.`, 'Ils ont le même sommet, mais aucun côté commun.']]];
const n = rnd(1, 3), props = melange([...tire(vrais, n).map((l) => [pick(l), true]), ...tire(fauxP, 4 - n).map((l) => [pick(l), false])]).map(([[s, p], vrai]) => ({ t: s, v: vrai, p }));
const dirs = [[A, t], [D, t + u], [F, t + u + v], [B, t + 180], [E, t + u + 180]];
return multi({
titre: 'Adjacents, supplémentaires, opposés : que dire ?', competence: 'Reconnaître la position de deux angles sur une figure',
sujet: `Les droites $(${A}${B})$ et $(${D}${E})$ se coupent en $${O}$. On a aussi tracé la demi-droite $[${O}${F})$.${fig(`Cinq demi-droites partent de ${O}. En tournant autour de ${O}, on rencontre dans l'ordre ${dirs.map((d) => d[0]).join(', ')}. ${A}, ${O} et ${B} sont alignés, ${D}, ${O} et ${E} aussi.`, dirs.map(([X, a]) => rayon(S, 92, a, { w: 2.2, c: X === F ? C.violet : C.encre }) + mot(S, 108, a, X, G7)).join('') + point(S) + mot(S, 20, t + u + 180 + (180 - u) / 2, O, G7))}`,
question: 'Quelles sont les affirmations justes ?', propositions: props, indice: 'Suis les côtés de chaque angle avec le doigt. Ont-ils un côté commun ? Leurs côtés se prolongent-ils ?', indice2: 'Adjacents : un côté commun, un angle de chaque côté. Supplémentaires : ensemble, un angle plat. Opposés : les côtés de l\'un prolongent ceux de l\'autre.'
});
},
() => {
const N = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'], K = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'], S = [0, 0], m8 = (k) => N[((k % 8) + 8) % 8];
const [d, a, b, s] = cherche(() => [rnd(0, 7), rnd(1, 3), rnd(1, 3), pick([1, -1])], ([, i, j]) => i !== j), [mot1, mot2] = s > 0 ? ['droite', 'gauche'] : ['gauche', 'droite'], fin = d + s * (a - b), ou = pick([['Un voilier', 'avance'], ['Une randonneuse', 'marche'], ['Un drone', 'vole'], ['Un chalutier', 'avance']]);
const vers = (k) => `vers ${/^[eo]/.test(m8(k)) ? 'l\'' : 'le '}${m8(k)}`;
const faux = [[d - s * (a - b), `Tu as échangé la droite et la gauche. Tourner vers la droite, c'est tourner comme les aiguilles d'une montre.`], [d + s * a, 'C\'est la direction après le premier changement. Il en reste un.'], [d + s * (a + b), 'Tu as tourné deux fois dans le même sens. Relis : la première fois vers la ' + mot1 + ', la deuxième fois vers la ' + mot2 + '.'], [d - s * b, 'As-tu oublié un des deux changements de direction ? Repars de la direction de départ.'], [d + 4, 'C\'est la direction opposée à celle du départ : un demi-tour. Suis les deux changements avec le doigt.']];
const vus = new Set([m8(fin)]), F = faux.filter(([k]) => !vus.has(m8(k)) && vus.add(m8(k)));
return qcm({
title: 'Tourner sur la rose des vents', skill: 'Utiliser des angles pour s\'orienter',
statement: `${ou[0]} ${ou[1]} ${vers(d)}. ${/euse/.test(ou[0]) ? 'Elle' : 'Il'} tourne de ${deg(45 * a)} vers la ${mot1}, puis de ${deg(45 * b)} vers la ${mot2}.${fig('Rose des vents à huit directions, régulièrement espacées. En tournant comme les aiguilles d\'une montre à partir du haut : N, NE, E, SE, S, SO, O, NO.', cercle(0, 0, 74, { c: C.gris, w: 1.2, fond: C.gris, f: 0.05 }) + K.map((k, i) => rayon(S, i % 2 ? 60 : 74, 90 - 45 * i, { w: i % 2 ? 1.4 : 2.4, c: i % 2 ? C.gris : C.encre }) + mot(S, 90, 90 - 45 * i, k, { t: 14, g: 700 })).join('') + point(S))}Dans quelle direction va-t-${/euse/.test(ou[0]) ? 'elle' : 'il'} maintenant ?`,
bon: vers(fin), faux: F.map(([k, m]) => [vers(k), m]), hint1: 'Tourner vers la droite, c\'est tourner comme les aiguilles d\'une montre. Quel est l\'angle entre deux des $8$ directions voisines ?', hint2: `Un huitième de tour mesure $360^\\circ \\div 8 = 45^\\circ$. Pour ${deg(45 * a)}, on avance donc de $${a}$ ${pl(a, 'direction')}.`,
solution: `Entre deux directions voisines, l'angle mesure $360^\\circ \\div 8 = 45^\\circ$.\n\n• Au départ, on va ${vers(d)}.\n• ${deg(45 * a)} vers la ${mot1} : on passe $${a}$ ${pl(a, 'direction')}, et on va ${vers(d + s * a)}.\n• ${deg(45 * b)} vers la ${mot2} : on revient de $${b}$ ${pl(b, 'direction')}.\n\nOn va maintenant **${vers(fin)}**.`
});
}
],
3: [
() => {
const [O, A, B] = lettres(3), S = [0, 0], [a, b] = cherche(() => [5 * rnd(3, 28), 5 * rnd(8, 33)], ([u, v]) => v - u >= 25 && ![u, v, 180 - u, 180 - v, u + v, 180 - v + u, Math.abs(180 - v - u), 90].includes(v - u) && u !== 90 && v !== 90), p = prenom(), x = b - a;
return exo({
title: 'Mesurer sans placer le zéro', skill: 'Calculer un angle avec deux lectures sur un rapporteur',
statement: `Le centre du rapporteur est bien sur le sommet $${O}$, mais ${p.nom} n'a posé aucun côté sur un zéro.${fig(`Rapporteur de centre ${O}. Le côté [${O}${A}) passe par ${lu(a)}. Le côté [${O}${B}) passe par ${lu(b)}.`, rapporteur(S) + part(S, 30, a, b) + rayon(S, 106, a) + rayon(S, 106, b) + point(S) + mot(S, 76, a - 11, A, G7) + mot(S, 76, b + 11, B, G7) + T(0, 30, O, G7))}Combien mesure l'angle $${ang(A + O + B)}$, en degrés ?`,
answer: String(x), hint1: 'Choisis une seule graduation. Quel nombre lis-tu sur chaque côté ?', hint2: `Sur la graduation extérieure, on lit $${a}$ et $${b}$. L'angle est ce qu'il y a entre les deux.`,
solution: `Sur la graduation extérieure, $[${O}${A})$ passe par $${a}$ et $[${O}${B})$ passe par $${b}$. L'angle est l'écart entre ces deux nombres :\n\n$${b} - ${a} = ${x}$, donc $${ang(A + O + B)} = ${x}^\\circ$.\n\nSur l'autre graduation, on trouve la même chose : $${180 - a} - ${180 - b} = ${x}$.`,
fautes: prevues(x, [[a, 'C\'est le nombre lu sur un seul côté. Ce côté n\'est pas sur le zéro : que faut-il faire de ce nombre ?'], [b, 'C\'est le nombre lu sur un seul côté. Il compterait l\'angle depuis le zéro, mais l\'autre côté n\'y est pas.'], [180 - a, 'C\'est le nombre lu sur un seul côté, sur la graduation intérieure. Lis aussi l\'autre côté.'], [180 - b, 'C\'est le nombre lu sur un seul côté, sur la graduation intérieure. Lis aussi l\'autre côté.'], [a + b, 'Tu as additionné les deux nombres. L\'angle est l\'écart entre eux.'], [Math.abs(180 - b - a), 'As-tu lu un côté sur une graduation, et l\'autre côté sur l\'autre ? Garde la même pour les deux.'], [180 - x, 'C\'est ce qui manque pour faire un angle plat. On demande l\'ouverture coloriée.'], [x + 10, 'Vérifie tes deux lectures : entre deux nombres écrits, un petit trait vaut $5^\\circ$.'], [x - 10, 'Vérifie tes deux lectures : entre deux nombres écrits, un petit trait vaut $5^\\circ$.'], [x + 5, 'Vérifie tes deux lectures : entre deux nombres écrits, un petit trait vaut $5^\\circ$.'], [x - 5, 'Vérifie tes deux lectures : entre deux nombres écrits, un petit trait vaut $5^\\circ$.']])
});
},
() => {
const [O, A, B, M] = lettres(4), x = 5 * pick([5, 7, 8, 11, 13, 20, 22, 25, 27, 29, 31]), d = `$[${O}${A})$`, f = `$[${O}${B})$`;
const c = pick([
{ sujet: `On veut construire au **compas** la bissectrice d'un angle $${ang(A + O + B)}$ déjà tracé.`, etapes: [`Tracer un arc de centre $${O}$, qui coupe les deux côtés.`, 'Choisir un écartement de compas, et piquer la pointe sur l\'un des deux points obtenus.', 'Tracer un premier arc à l\'intérieur de l\'angle.', 'Sans changer l\'écartement, tracer depuis l\'autre point un arc qui coupe le premier.', `Tracer la demi-droite d'origine $${O}$ qui passe par ce point d'intersection.`], retenir: 'Le premier arc donne deux points à la même distance du sommet. Le dernier point est à la même distance de ces deux points : il est donc sur la bissectrice.' },
{ sujet: `On veut construire au **rapporteur** la bissectrice d'un angle $${ang(A + O + B)}$ déjà tracé, dont on ne connaît pas la mesure.`, etapes: [`Mesurer l'angle $${ang(A + O + B)}$.`, 'Diviser cette mesure par $2$.', `Le zéro étant sur ${d}, marquer un point $${M}$ en face du résultat de la division.`, `Tracer la demi-droite $[${O}${M})$.`, `Contrôler : mesurer $${ang(M + O + B)}$ et retrouver le résultat de la division.`], retenir: 'La bissectrice fait avec chaque côté un angle égal à la moitié de l\'angle de départ.' },
{ sujet: `On veut construire un angle $${ang(A + O + B)}$ de ${deg(x)} sur une feuille blanche.`, etapes: [`Tracer la demi-droite ${d}.`, `Poser le centre du rapporteur sur $${O}$ et un des deux zéros sur ${d}.`, `En suivant la graduation de ce zéro, marquer un point $${B}$ en face de $${x}$.`, `Retirer le rapporteur et tracer la demi-droite ${f}.`, `Contrôler : l'angle tracé doit être ${nat(x)}.`], retenir: 'On trace un côté, on pose le rapporteur, on marque, on trace l\'autre côté, puis on contrôle.' },
{ sujet: `On veut construire la bissectrice d'un angle $${ang(A + O + B)}$ par **pliage**, puis vérifier le résultat.`, etapes: [`Plier la feuille pour que ${d} se pose exactement sur ${f}.`, 'Bien marquer le pli, puis déplier.', 'Repasser le pli à la règle, à l\'intérieur de l\'angle.', 'Mesurer au rapporteur les deux angles que ce trait sépare.', 'Comparer les deux mesures : elles doivent être égales.'], retenir: 'Le pli est l\'axe de symétrie de l\'angle : il porte la bissectrice.' }
]);
return ordre({ titre: 'Construction d\'angle à remettre dans l\'ordre', competence: 'Suivre et rédiger un programme de construction', sujet: c.sujet, etapes: c.etapes, retenir: c.retenir, redaction: true, indice: 'Cherche l\'étape qui n\'a besoin d\'aucune autre. Ensuite, regarde ce que chaque étape utilise.' });
},
() => {
const [O, A, B, D, E, F] = lettres(6), S = [0, 0], but = pick([0, 1, 1, 2, 3]);
const [s, c] = cherche(() => { const l = suite(4, () => rnd(18, but === 0 || but === 2 ? 30 : 60)); if (but === 0) l[0] = l[1] + l[2] + l[3]; else if (but < 3) l[3] = Math.max(1, l[0] + l[1] + (but - 1) * l[2] - (but === 1 ? l[2] : 0)); return [l, [l[0], l[0] + l[1], l[0] + l[1] + l[2]]]; }, ([l, k]) => { const t = k[2] + l[3], ok = k.map((v) => 2 * v === t); return l[3] >= 18 && t >= 110 && t <= 172 && (but === 3 ? !ok.includes(true) && k.some((v) => Math.abs(2 * v - t) <= 8) : ok[but]) && new Set(l).size > 2; });
const tot = c[2] + s[3], noms = [B, D, E], d = (X) => `$[${O}${X})$`, dirs = [0, ...c, tot], col = [C.vert, C.orange, C.bleu, C.violet];
const bon = but === 3 ? 'aucune de ces trois demi-droites' : d(noms[but]), faux = noms.map((X, i) => [d(X), `Additionne les mesures de chaque côté de $[${O}${X})$ : d'un côté $${c[i]}^\\circ$, de l'autre $${tot - c[i]}^\\circ$. Les deux parts doivent être égales.`]).filter((_, i) => i !== but);
if (but !== 3) faux.push(['aucune de ces trois demi-droites', 'As-tu testé les trois ? Pour chacune, additionne les mesures d\'un côté, puis de l\'autre.']);
return qcm({
title: 'Quelle demi-droite est la bissectrice ?', skill: 'Utiliser la définition de la bissectrice',
statement: `Les mesures sont en degrés.${fig(`Cinq demi-droites partent de ${O}, dans l'ordre : ${[A, B, D, E, F].join(', ')}. Entre deux demi-droites voisines, les angles mesurent, dans l'ordre : ${s.join(', ')} degrés.`, s.map((v, i) => part(S, 44, dirs[i], dirs[i + 1], col[i]) + mot(S, 66, dirs[i] + v / 2, v, { t: 14, g: 700 })).join('') + dirs.map((a) => rayon(S, 124, a, { w: 2.2 })).join('') + [A, B, D, E, F].map((X, i) => mot(S, 140, dirs[i], X, G7)).join('') + point(S) + T(0, 22, O, G7))}Laquelle est la bissectrice de l'angle $${ang(A + O + F)}$ ?`,
bon, faux, hint1: `La bissectrice partage l'angle $${ang(A + O + F)}$ tout entier. Combien mesure-t-il ?`, hint2: `L'angle entier mesure $${s.join(' + ')} = ${tot}$ degrés. Quelle est sa moitié ? Avance ensuite depuis $[${O}${A})$.`,
solution: `L'angle $${ang(A + O + F)}$ mesure $${s.join(' + ')} = ${tot}$ degrés. Sa moitié mesure $${String(tot / 2).replace('.', '{,}')}^\\circ$.\n\nÀ partir de $[${O}${A})$, les trois demi-droites sont à ${deg(c[0])}, ${deg(c[1])} et ${deg(c[2])}. ${but === 3 ? 'Aucune n\'est à la moitié : aucune n\'est la bissectrice.' : `C'est donc ${d(noms[but])} la bissectrice.`}${but === 1 ? '' : ' La demi-droite dessinée au milieu des cinq n\'est pas toujours la bissectrice.'}`
});
},
() => {
const inv = rnd(1, 3) === 1, [ctx, choix, heures] = pick([['Une récréation', [10, 15, 20], [9, 10, 15]], ['La cuisson d\'un gâteau', [25, 35, 40, 45], [10, 11, 14, 15, 16, 17]], ['Un cours', [45, 50, 55], [8, 9, 10, 11, 13, 14, 15]], ['Un trajet en bus', [10, 20, 25, 35, 40], [7, 8, 12, 13, 16, 17]], ['Un épisode de dessin animé', [10, 20, 25], [9, 10, 14, 16, 17]], ['Un entraînement de judo', [45, 50, 55], [10, 14, 16, 17, 18]]]), d = pick(choix), h = pick(heures), m = 5 * rnd(1, 11, [12 - d / 5]), fin = (m + d) % 60, H = (k) => `$${h + (k > 59 ? 1 : 0)}$ h $${String(k % 60).padStart(2, '0')}$`, a = 6 * d, x = inv ? d : a;
return exo({
title: 'La grande aiguille tourne', skill: 'Relier une durée et un angle',
statement: inv ? `${ctx} commence à ${H(m)}. Du début à la fin, la grande aiguille de l'horloge tourne de ${deg(a)}.\n\nCombien de minutes s'écoulent entre le début et la fin ?` : `${ctx} commence à ${H(m)} et se termine à ${H(m + d)}.\n\nDe combien de degrés la **grande** aiguille de l'horloge a-t-elle tourné ?`,
answer: String(x), hint1: 'En une heure, la grande aiguille fait un tour complet. De combien de degrés tourne-t-elle ?', hint2: 'Sur le cadran, $5$ minutes correspondent à un intervalle sur $12$ : $360^\\circ \\div 12 = 30^\\circ$.',
solution: `La grande aiguille fait un tour, $360^\\circ$, en $60$ minutes. En $5$ minutes, elle passe d'un nombre au suivant : $360^\\circ \\div 12 = 30^\\circ$.\n\n${inv ? `$${a} \\div 30 = ${a / 30}$ : elle a avancé de $${a / 30}$ intervalles de $5$ minutes. $${a / 30} \\times 5 = ${d}$ : il s'écoule $${d}$ minutes.` : `Il s'écoule $${d}$ minutes, soit $${d / 5}$ intervalles. $${d / 5} \\times 30^\\circ = ${a}^\\circ$ : l'aiguille a tourné de ${deg(a)}.`}`,
fautes: prevues(x, inv ? [[a / 30, 'C\'est un nombre d\'intervalles sur le cadran. Chaque intervalle dure plusieurs minutes.'], [a, 'C\'est l\'angle de l\'énoncé. On demande une durée, en minutes.'], [6 * a, 'Tu as multiplié. En une minute, l\'aiguille tourne de plusieurs degrés : la durée est un nombre plus petit que l\'angle.'], [fin, 'Ce sont les minutes de l\'heure de fin. On demande la durée, à partir du début.']] : [[d, 'C\'est la durée, en minutes. Quel angle fait l\'aiguille en $5$ minutes ?'], [30 * d, 'As-tu compté $30^\\circ$ par minute ? L\'aiguille tourne de $30^\\circ$ en $5$ minutes.'], [d / 5, 'C\'est un nombre d\'intervalles sur le cadran. Quel angle fait un intervalle ?'], [d / 2, 'C\'est la petite aiguille qui tourne aussi lentement. On demande la grande.'], [6 * fin, 'C\'est la position à la fin, comptée depuis le $12$. L\'aiguille n\'est pas partie du $12$.'], [360 - a, 'C\'est ce qui lui reste à tourner pour finir un tour. On demande l\'angle déjà parcouru.']])
});
}
],
4: [
() => {
const droitQ = rnd(0, 1), T0 = droitQ ? 90 : 180, plus = rnd(0, 1), grand = rnd(0, 1), [O, A, B, D] = lettres(4), k = plus ? 0 : pick(droitQ ? [2, 4, 5, 8] : [2, 3, 4, 5, 8]), e = plus ? 10 * (droitQ ? rnd(1, 6, [3]) : rnd(2, 11, [6])) : 0;
const p = plus ? (T0 - e) / 2 : T0 / (k + 1), g = T0 - p, x = grand ? g : p, S = [0, 0], un = ang(A + O + B), deux = ang(B + O + D);
return exo({
title: 'Deux angles, l\'un plus grand que l\'autre', skill: 'Raisonner sur un partage inégal',
statement: `L'angle $${ang(A + O + D)}$ est ${droitQ ? 'droit' : 'plat'}. La demi-droite $[${O}${B})$ le partage en deux angles. ${plus ? `$${deux}$ mesure ${deg(e)} **de plus** que $${un}$.` : `La mesure de $${deux}$ est **$${k}$ fois** celle de $${un}$.`}${fig(`Angle ${droitQ ? 'droit' : 'plat'} ${A}${O}${D}, partagé par la demi-droite [${O}${B}). L'angle ${B}${O}${D} est plus grand que l'angle ${A}${O}${B}.`, part(S, 34, 0, p, C.orange) + part(S, 26, p, T0, C.vert) + [[A, 0], [B, p], [D, T0]].map(([X, a]) => rayon(S, 116, a) + mot(S, 132, a, X, G7)).join('') + (droitQ ? droit(S, [30, 0], [0, -30], { c: C.gris }) : '') + point(S) + T(droitQ ? -12 : 0, 22, O, G7))}Combien mesure $${grand ? deux : un}$, en degrés ?`,
answer: String(x), hint1: `Les deux angles font ensemble ${deg(T0)}. ${plus ? 'Si on enlève ce que le grand a en plus, que sont les deux angles ?' : 'Dessine le petit angle comme une part. Combien de ces parts le grand contient-il ?'}`, hint2: plus ? `$${T0} - ${e} = ${T0 - e}$ : c'est la mesure de deux angles égaux au plus petit.` : `En tout, il y a $${k} + 1$ parts égales.`,
solution: plus ? `Les deux angles font ensemble ${deg(T0)}. On enlève au grand ce qu'il a en plus : $${T0} - ${e} = ${T0 - e}$. Il reste deux angles égaux.\n\nLe petit mesure donc $${T0 - e}^\\circ \\div 2 = ${p}^\\circ$, et le grand $${p}^\\circ + ${e}^\\circ = ${g}^\\circ$.\n\nVérification : $${p} + ${g} = ${T0}$. Donc $${grand ? deux : un} = ${x}^\\circ$.` : `Le petit angle est une part, le grand contient $${k}$ parts. Il y a donc $${k + 1}$ parts égales dans ${deg(T0)}.\n\nUne part mesure $${T0}^\\circ \\div ${k + 1} = ${p}^\\circ$. Le grand mesure $${k} \\times ${p}^\\circ = ${g}^\\circ$.\n\nVérification : $${p} + ${g} = ${T0}$. Donc $${grand ? deux : un} = ${x}^\\circ$.`,
fautes: prevues(x, plus ? [[grand ? p : g, 'C\'est la mesure de l\'autre angle. Relis le nom de l\'angle demandé.'], [T0 - e, 'Tu as bien enlevé la différence. Ce qui reste est la mesure de deux angles réunis.'], [e, 'C\'est la différence entre les deux angles, pas la mesure d\'un angle.'], [T0 / 2 + e, 'Tu as ajouté toute la différence à une moitié. Additionne tes deux angles : font-ils encore l\'angle entier ?'], [T0 / 2 - e, 'Tu as enlevé toute la différence à une moitié. Additionne tes deux angles, puis compare-les.'], [T0 / 2, 'Tu as partagé en deux angles égaux. Ici, l\'un est plus grand que l\'autre.']]
: [[grand ? p : g, 'C\'est la mesure de l\'autre angle. Relis le nom de l\'angle demandé.'], [T0 / k, 'As-tu oublié une part ? Compte celles du grand angle et celle du petit.'], [T0 - T0 / k, 'As-tu oublié une part ? Compte celles du grand angle et celle du petit.'], [T0 / 2, 'Tu as partagé en deux angles égaux. Ici, l\'un est plus grand que l\'autre.'], [droitQ ? 180 / (k + 1) : 90 / (k + 1), 'Vérifie la mesure de l\'angle entier : est-il droit ou plat ?'], [droitQ ? 180 * k / (k + 1) : 90 * k / (k + 1), 'Vérifie la mesure de l\'angle entier : est-il droit ou plat ?']])
});
},
() => {
const p = prenom(), oui = { 15: '45 - 30', 75: '45 + 30', 105: '45 + 60', 120: '90 + 30', 135: '45 + 90', 150: '90 + 60' }, non = { 10: 0, 20: 0, 40: 0, 50: 0, 65: 0, 70: 0, 80: 0, 100: 0, 110: 0, 130: 0, 140: 0, 165: 1 };
const n = rnd(1, 3), l = melange([...tire(Object.keys(oui), n).map((x) => ({ t: `Un angle de ${deg(x)}`, v: true, p: `$${oui[x]} = ${x}$.` })), ...tire(Object.keys(non), 4 - n).map((x) => ({ t: `Un angle de ${deg(x)}`, v: false, p: non[x] ? 'Sans faire un angle plat, la plus grande somme est $90 + 60 = 150$.' : `En essayant toutes les sommes et toutes les différences, on n'obtient jamais $${x}$.` }))]);
const a = [0, 96], e = [196, 96], un = (Q, o) => polygone(Q, { fond: o, c: o, f: 0.16, w: 2 });
return multi({
titre: 'Des angles avec deux équerres', competence: 'Chercher toutes les sommes et toutes les différences d\'angles',
sujet: `${p.nom} n'a pas de rapporteur, mais deux équerres. L'une a des angles de $30^\\circ$, $60^\\circ$ et $90^\\circ$. L'autre a des angles de $45^\\circ$, $45^\\circ$ et $90^\\circ$.${fig('Deux équerres. La première a des angles de 30, 60 et 90 degrés. La deuxième a des angles de 45, 45 et 90 degrés.', un([a, [150, 96], [0, 9.4]], C.bleu) + droit(a, [150, 96], [0, 9.4], { c: C.bleu }) + T(108, 90, '30°', { t: 14 }) + T(19, 46, '60°', { t: 14 }) + un([e, [292, 96], [196, 0]], C.orange) + droit(e, [292, 96], [196, 0], { c: C.orange }) + T(258, 90, '45°', { t: 14 }) + T(213, 46, '45°', { t: 14 }))}Pour tracer un angle, ${p.il} prend un angle de **chaque** équerre. ${p.il === 'elle' ? 'Elle' : 'Il'} les place côte à côte (on ajoute), ou l'un sur l'autre (on enlève).`,
question: 'Quels angles peut-on obtenir ainsi ?', propositions: l, indice: 'Prends un angle de la première équerre et un de la deuxième. Ajoute-les, puis soustrais-les.', indice2: 'Fais un tableau : $30$, $60$ et $90$ d\'un côté, $45$ et $90$ de l\'autre. Écris toutes les sommes et toutes les différences.'
});
},
() => {
const inv = rnd(0, 1), [O, A, B, M] = lettres(4), y = rnd(inv ? 26 : 28, 82, [45, 60]), z = 180 - 2 * y, S = [0, 0], x = inv ? z : y, bp = `${B}'`, p = prenom();
const donne = inv ? y : z, cible = inv ? `\\widehat{${A}${O}${bp}}` : ang(B + O + M);
return exo({
title: 'Le bord de la feuille plié', skill: 'Reconnaître une bissectrice dans un pliage',
statement: `Les points $${A}$, $${O}$ et $${B}$ sont sur le bord droit d'une feuille. ${p.nom} plie la feuille le long de $[${O}${M})$. Le côté $[${O}${B})$ vient se poser sur $[${O}${bp})$.${fig(`Une droite horizontale passe par ${A}, ${O} et ${B}, avec ${O} entre ${A} et ${B}. Deux demi-droites partent de ${O} au-dessus de cette droite : ${bp} du côté de ${A}, et le pli [${O}${M}), en pointillés, entre ${B} et ${bp}. ${inv ? `L'angle ${B}${O}${M} mesure ${y} degrés.` : `L'angle ${A}${O}${bp} mesure ${z} degrés.`}`, (inv ? part(S, 34, 0, y, C.vert) + mot(S, 54, y / 2, `${y}°`, { t: 14, g: 700, c: C.vert }) : part(S, 34, 2 * y, 180, C.orange) + mot(S, 56, 180 - z / 2, `${z}°`, { t: 14, g: 700, c: C.orange })) + rayon(S, 128, 180) + rayon(S, 128, 0, { w: 2.2, c: C.gris, d: '3 4' }) + rayon(S, 116, 2 * y) + rayon(S, 122, y, { c: C.violet, w: 2.4, d: '8 5' }) + point(S) + mot(S, 142, 180, A, G7) + mot(S, 142, 0, B, G7) + mot(S, 136, 2 * y, bp, G7) + mot(S, 138, y, M, { g: 700, c: C.violet }) + T(0, 24, O, G7))}On sait que $${inv ? ang(B + O + M) : `\\widehat{${A}${O}${bp}}`} = ${donne}^\\circ$. Combien mesure $${cible}$, en degrés ?`,
answer: String(x), hint1: `En dépliant, $[${O}${B})$ et $[${O}${bp})$ sont de part et d'autre du pli. Que représente le pli pour l'angle $\\widehat{${B}${O}${bp}}$ ?`, hint2: `Le pli est la bissectrice de $\\widehat{${B}${O}${bp}}$. Et $${A}$, $${O}$, $${B}$ sont alignés.`,
solution: inv ? `Le pli est la bissectrice de $\\widehat{${B}${O}${bp}}$ : cet angle mesure $2 \\times ${y}^\\circ = ${2 * y}^\\circ$.\n\n$${A}$, $${O}$ et $${B}$ sont alignés, donc $\\widehat{${A}${O}${bp}}$ et $\\widehat{${B}${O}${bp}}$ sont supplémentaires : $180^\\circ - ${2 * y}^\\circ = ${z}^\\circ$.\n\nL'angle demandé mesure ${deg(z)}.` : `$${A}$, $${O}$ et $${B}$ sont alignés : $\\widehat{${B}${O}${bp}}$ mesure $180^\\circ - ${z}^\\circ = ${2 * y}^\\circ$.\n\nLe pli est la bissectrice de cet angle : $${ang(B + O + M)} = ${2 * y}^\\circ \\div 2 = ${y}^\\circ$.\n\nL'angle demandé mesure ${deg(y)}.`,
fautes: prevues(x, inv ? [[180 - y, 'Tu as enlevé un seul angle à l\'angle plat. Le pli crée un deuxième angle, de l\'autre côté.'], [2 * y, 'C\'est l\'angle partagé par le pli. Il reste une étape, avec les points alignés.'], [y, 'Cet angle est entre le bord et le pli. L\'angle demandé est entre le bord et le côté rabattu.'], [90 - y, 'As-tu complété pour faire un angle droit ? Le bord de la feuille est droit comme une règle : il forme un angle plat.']]
: [[180 - z, 'C\'est l\'angle partagé par le pli. On demande une seule des deux parts.'], [z / 2, 'Tu as partagé l\'angle donné. Le pli ne passe pas dans cet angle.'], [z, 'C\'est l\'angle donné. L\'angle demandé est entre le bord et le pli.'], [90 - z, 'As-tu complété pour faire un angle droit ? Le bord de la feuille est droit comme une règle : il forme un angle plat.'], [180 - 2 * z, 'Tu as doublé l\'angle donné. Le pli ne passe pas dans cet angle : cherche celui qu\'il partage.']])
});
},
() => {
const obt = rnd(0, 1), [O, ...X] = lettres(6), n = pick([4, 5, 5]), S = [0, 0];
const tout = (l) => { const r = []; l.forEach((_, i) => { let t = 0; for (let j = i; j < l.length; j++) r.push({ i, j: j + 1, t: t += l[j] }); }); return r; };
const s = cherche(() => suite(n - 1, () => 5 * rnd(4, 12)), (l) => { const t = tout(l), k = t.filter((e) => (obt ? e.t > 90 : e.t < 90)).length; return l.reduce((u, v) => u + v) <= 165 && l.reduce((u, v) => u + v) >= 110 && k >= 2 && k !== n - 1 && (t.some((e) => e.t === 90) || rnd(1, 4) === 1); });
const l = tout(s), vu = l.filter((e) => (obt ? e.t > 90 : e.t < 90)), D = l.filter((e) => e.t === 90).length, x = vu.length, dirs = s.reduce((r, v) => [...r, r[r.length - 1] + v], [0]), col = [C.vert, C.orange, C.bleu, C.violet], mot0 = obt ? 'obtus' : 'aigus';
return exo({
title: 'Compter tous les angles d\'une figure', skill: 'Chercher tous les cas avec méthode',
statement: `Entre deux demi-droites voisines, la mesure est écrite en degrés.${fig(`${n} demi-droites partent de ${O}, dans l'ordre : ${X.slice(0, n).join(', ')}. Entre deux demi-droites voisines, les angles mesurent, dans l'ordre : ${s.join(', ')} degrés.`, s.map((v, i) => part(S, 44, dirs[i], dirs[i + 1], col[i]) + mot(S, 64, dirs[i] + v / 2, v, { t: 14, g: 700 })).join('') + dirs.map((a, i) => rayon(S, 120, a, { w: 2.2 }) + mot(S, 136, a, X[i], G7)).join('') + point(S) + T(0, 22, O, G7))}On compte aussi les angles formés de plusieurs morceaux, comme $${ang(X[0] + O + X[2])}$. Combien d'angles **${mot0}** y a-t-il en tout ?`,
answer: String(x), hint1: `Range ton travail : écris d'abord tous les angles qui ont pour côté $[${O}${X[0]})$, puis ceux qui ont pour côté $[${O}${X[1]})$, sans répéter.`, hint2: `Par exemple, $${ang(X[0] + O + X[2])}$ mesure $${s[0]}^\\circ + ${s[1]}^\\circ = ${s[0] + s[1]}^\\circ$. Calcule ainsi chaque angle, puis compare à $90^\\circ$.`,
solution: `On cherche tous les angles, en partant de chaque demi-droite :\n\n${X.slice(0, n - 1).map((Y, i) => `• depuis $[${O}${Y})$ : ${l.filter((e) => e.i === i).map((e) => deg(e.t)).join(', ')}`).join('\n')}\n\nOn garde ceux qui sont ${obt ? 'plus grands' : 'plus petits'} que $90^\\circ$${vu.length > 6 ? '' : ` : ${vu.map((e) => deg(e.t)).join(', ')}`}. Il y a $${x}$ angles ${mot0}.`,
fautes: prevues(x, [[s.filter((v) => (obt ? v > 90 : v < 90)).length, 'As-tu compté seulement les angles entre deux demi-droites voisines ? Deux morceaux côte à côte forment aussi un angle.'], [l.length, 'C\'est le nombre de tous les angles de la figure. Lesquels sont ' + mot0 + ' ?'], [x + D, 'As-tu compté un angle de $90^\\circ$ ? Un angle droit n\'est ni aigu ni obtus.'], [l.length - x - D, `As-tu compté l'autre sorte d'angles ? Relis la question.`], [n, 'C\'est le nombre de demi-droites. Un angle se fait avec deux demi-droites.']])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G3"] = "19e2f1";
