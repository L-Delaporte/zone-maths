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
_6mFrameSvg(outerTxt, innerTxt) {
let s = `<rect x="30" y="20" width="220" height="120" fill="rgba(245, 158, 11, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<rect x="90" y="50" width="100" height="60" fill="var(--bg-surface, #ffffff)" stroke="var(--text-main, #334155)" stroke-width="1.6" stroke-dasharray="5 3"/>`;
s += this._6svgText(140, 156, outerTxt);
s += this._6svgText(140, 84, innerTxt, { size: 11 });
return this._6svg(280, 165, s, 300);
},
_6mTriSvg(atxt, btxt) {
let s = `<polygon points="50,130 230,130 50,30" fill="rgba(239, 68, 68, 0.10)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
s += `<polyline points="50,116 64,116 64,130" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.4"/>`;
s += this._6svgText(140, 148, atxt);
s += this._6svgText(44, 84, btxt, { anchor: 'end' });
return this._6svg(280, 158, s, 280);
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
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M2'];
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
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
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
erreur_6M2() {
const a = rnd(3, 9), b = 2 * rnd(2, 6);
if (a === b || a * b === 2 * (a + b)) return this.erreur_6M2();
const cas = rnd(1, 3), S = a + b, A = a * b;
if (Math.random() < 0.5) {
const tri = {
type: 'relations', sujet: 'aire d\'un triangle rectangle', intro: `**Pour aller plus loin** (non exigible en 6e).\n\nLes côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. ${nom()} calcule son aire.`,
demande: 'Quelle est l\'aire du triangle, en cm² ?', reponse: A / 2, cible: `${a}*${b}/2`,
indice: 'Dessine le rectangle et trace une diagonale.', indice2: 'Calcule l\'aire du rectangle, puis cherche combien de triangles identiques le forment.'
};
if (cas === 1) return {
...tri, fausse: 1,
lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $2 \\times (${a} + ${b}) = ${2 * S}$ cm².`, c: `${2 * S} = ${A}` }, { t: 'La diagonale partage ce rectangle en $2$ triangles identiques.', c: '2 = 2' }, { t: `L'aire du triangle est donc $${2 * S} \\div 2 = ${S}$ cm².`, c: `${S} = ${A / 2}` }],
pourquoi: '$2 \\times$ (longueur $+$ largeur), c\'est le calcul du périmètre. L\'aire du rectangle est longueur $\\times$ largeur.',
correction: `$${a} \\times ${b} = ${A}$, puis $${A} \\div 2 = ${A / 2}$ cm².`
};
if (cas === 3) return {
...tri, fausse: 3,
lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $${a} \\times ${b} = ${A}$ cm².`, c: `${a}*${b} = ${A}` }, { t: 'La diagonale partage ce rectangle en $2$ triangles identiques.', c: '2 = 2' }, { t: `L'aire du triangle est donc $${A} \\times 2 = ${2 * A}$ cm².`, c: `${2 * A} = ${A / 2}` }],
pourquoi: 'Le triangle est plus petit que le rectangle : il en est la moitié. On divise donc par $2$.',
correction: `$${A} \\div 2 = ${A / 2}$ cm².`
};
return {
type: 'relations', sujet: 'aire d\'un triangle rectangle', intro: `**Pour aller plus loin** (non exigible en 6e).\n\nLes côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. ${nom()} calcule son aire.`, fausse: 2,
lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $${a} \\times ${b} = ${a * b}$ cm².`, c: `${a}*${b} = ${a * b}` }, { t: 'La diagonale partage ce rectangle en $2$ triangles, donc chacun a la même aire que le rectangle.', c: `${A} = ${A / 2}` }, { t: `L'aire du triangle est donc $${A}$ cm².`, c: `${A} = ${A / 2}` }],
pourquoi: 'La diagonale partage le rectangle en **deux** triangles superposables : le triangle en est la moitié.',
correction: `$${a * b} \\div 2 = ${a * b / 2}$ cm².`,
demande: 'Quelle est l\'aire du triangle, en cm² ?', reponse: a * b / 2, cible: `${a}*${b}/2`,
indice: 'Dessine le rectangle et trace une diagonale.', indice2: 'Calcule l\'aire du rectangle, puis cherche combien de triangles identiques le forment.'
};
}
if (cas === 1) return {
type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son aire et son périmètre.`, fausse: 1,
lignes: [{ t: `Le périmètre est $${a} \\times ${b} = ${A}$ cm.`, c: `${A} = ${2 * S}` }, { t: `Une rangée contient $${a}$ carreaux de $1$ cm de côté, et il y a $${b}$ rangées.`, c: `${a} = ${a}` }, { t: `L'aire est donc $${b} \\times ${a} = ${A}$ cm².`, c: `${b}*${a} = ${A}` }],
pourquoi: 'Le périmètre est la longueur du tour : on additionne les quatre côtés. Longueur $\\times$ largeur donne l\'aire.',
correction: `Le périmètre est $2 \\times (${a} + ${b}) = ${2 * S}$ cm.`,
demande: 'Quel est le périmètre du rectangle, en cm ?', reponse: 2 * S, cible: `2*(${a}+${b})`,
indice: 'Dessine le rectangle avec ses rangées de carreaux, puis repasse son contour.', indice2: 'Dans chaque ligne, demande-toi si on cherche la longueur du tour ou le nombre de carreaux.'
};
if (cas === 2) return {
type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son aire et son périmètre.`, fausse: 2,
lignes: [{ t: `Une rangée contient $${a}$ carreaux de $1$ cm de côté, et il y a $${b}$ rangées.`, c: `${a} = ${a}` }, { t: `L'aire est donc $${a} + ${b} = ${S}$ cm².`, c: `${S} = ${A}` }, { t: `Le périmètre est $2 \\times (${a} + ${b}) = ${2 * S}$ cm.`, c: `2*(${a}+${b}) = ${2 * S}` }],
pourquoi: 'Toutes les rangées ont le même nombre de carreaux : on multiplie le nombre de rangées par le nombre de carreaux d\'une rangée.',
correction: `L'aire est $${b} \\times ${a} = ${A}$ cm².`,
demande: 'Quelle est l\'aire du rectangle, en cm² ?', reponse: A, cible: `${a}*${b}`,
indice: 'Dessine le rectangle avec ses rangées de carreaux, puis repasse son contour.', indice2: 'Dans chaque ligne, demande-toi si on cherche la longueur du tour ou le nombre de carreaux.'
};
return {
type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son aire et son périmètre.`, fausse: 3,
lignes: [`$${a} + ${b} = ${a + b}$`, { t: `Le périmètre est $2 \\times ${a + b} = ${2 * (a + b)}$ cm.`, c: `2*(${a}+${b}) = ${2 * (a + b)}` }, { t: `L'aire est donc $${2 * (a + b)}$ cm².`, c: `${2 * (a + b)} = ${a * b}` }],
pourquoi: 'Le périmètre mesure le tour, l\'aire mesure la surface : l\'un ne donne pas l\'autre.',
correction: `L'aire est $${a} \\times ${b} = ${a * b}$ cm².`,
demande: 'Quelle est l\'aire du rectangle, en cm² ?', reponse: a * b, cible: `${a}*${b}`,
indice: 'Dessine le rectangle avec ses rangées de carreaux, puis repasse son contour.', indice2: 'Dans chaque ligne, demande-toi si on cherche la longueur du tour ou le nombre de carreaux.'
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
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const range = (n) => [...Array(n).keys()];
const net = (x) => Math.round(x * 1e6) / 1e6;
const somme = (l) => net(l.reduce((s, x) => s + x, 0));
const differents = (l) => new Set(l.map(net)).size === l.length;
const TOUR = 'C\'est un calcul de périmètre, la longueur d\'un tour. L\'aire mesure la surface : pense aux rangées de carreaux.';
const seuls = (l) => l.filter((x) => l.filter((y) => String(y.a) === String(x.a)).length === 1);
const PLUS = 'Tu as additionné deux longueurs. Pour une aire, imagine les rangées de carreaux : combien de rangées, et combien de carreaux dans chacune ?';
const quad = (l, h, u, x = 0, y = 0) => range(l + 1).map((i) => L(x + i * u, y, x + i * u, y + h * u, { c: C.gris, w: 0.8 })).join('') + range(h + 1).map((i) => L(x, y + i * u, x + l * u, y + i * u, { c: C.gris, w: 0.8 })).join('');
const m2 = (u) => `${u}²`;
const CENT = 'Un carré de côté $10$ fois plus grand contient $10$ rangées de $10$ petits carrés.';
const SITUATIONS = [
['la quantité de graines pour semer une pelouse', 'la longueur de clôture à poser autour d\'une pelouse'], ['la quantité de peinture pour repeindre un plafond', 'la longueur de baguette à coller tout autour d\'un plafond'],
['la quantité de tissu pour couvrir une table', 'la longueur de ruban à coudre au bord d\'une nappe'], ['le nombre de carreaux pour recouvrir le sol d\'une cuisine', 'la longueur de plinthe à poser au bas des murs d\'une cuisine'],
['la place occupée par une photo sur un mur', 'la longueur de bois pour encadrer une photo'], ['la quantité de vernis pour couvrir le dessus d\'un bureau', 'la longueur de bande à coller sur les bords d\'un bureau'],
['la surface de glace d\'une patinoire à lisser', 'la distance parcourue en faisant le tour d\'une patinoire'], ['la quantité d\'engrais à répandre sur un champ', 'la distance parcourue en longeant tous les bords d\'un champ'],
['la quantité de papier pour fabriquer une affiche', 'la longueur de ruban adhésif à coller autour d\'une affiche'], ['la taille de la moquette qui couvre une chambre', 'la longueur de guirlande qui fait le tour d\'une chambre']];
const VILLAGE = 'la taille de plusieurs villages', CHAMBRE = 'le sol d\'une chambre', ONGLES = 'la place de quelques ongles', MAIN = 'la place d\'une ou deux paumes de main', TABLE = 'le dessus d\'une petite table', EPINGLE = 'la place de quelques têtes d\'épingle', TERRAIN = 'plus que le sol d\'une grande maison', CAHIER = 'la place d\'une page de cahier';
const OBJETS = [
['d\'une porte de chambre', '2 m²', [['20 dm²', 'à peu près la place de trois pages de cahier'], ['200 cm²', MAIN], ['20 m²', 'le sol d\'une grande chambre']]],
['d\'une feuille de papier pour imprimante', '600 cm²', [['60 cm²', 'moins que la place d\'une paume de main'], ['60 dm²', TABLE], ['6 m²', 'le sol d\'une petite pièce']]],
['de l\'écran d\'un téléphone', '100 cm²', [['100 mm²', 'la place d\'un ongle'], ['100 dm²', 'un carré d\'un mètre de côté'], ['10 cm²', 'la place de dix ongles']]],
['d\'un timbre', '6 cm²', [['6 mm²', EPINGLE], ['6 dm²', CAHIER], ['60 cm²', 'plus que la place d\'une carte à jouer']]],
['d\'un terrain de football', '7 000 m²', [['70 m²', 'le sol d\'un appartement'], ['7 km²', VILLAGE], ['700 dm²', 'le sol d\'une petite pièce']]],
['du sol d\'une salle de classe', '50 m²', [['5 m²', 'le sol d\'une salle de bain'], ['50 dm²', TABLE], ['5 000 m²', TERRAIN]]],
['d\'une pièce de $1$ euro', '4 cm²', [['4 mm²', EPINGLE], ['4 dm²', 'plus que la couverture d\'un livre de poche'], ['4 m²', 'le dessus d\'une table de ping-pong']]],
['du dessus d\'une table de ping-pong', '4 m²', [['40 dm²', TABLE], ['400 cm²', 'la place de quatre paumes de main'], ['40 m²', 'le sol d\'un petit appartement']]],
['de la couverture d\'un livre de poche', '2 dm²', [['2 cm²', ONGLES], ['2 m²', 'la surface d\'une porte'], ['20 mm²', 'la place d\'un confetti']]],
['de la ville de Paris', '105 km²', [['1 km²', 'la taille d\'un petit village'], ['10 000 m²', 'à peine plus qu\'un terrain de football'], ['1 000 m²', 'beaucoup moins qu\'un terrain de football']]],
['d\'une carte bancaire', '46 cm²', [['46 mm²', 'la moitié d\'un ongle'], ['46 dm²', TABLE], ['460 cm²', CAHIER]]],
['d\'un court de tennis', '260 m²', [['26 m²', 'le sol d\'une très grande chambre'], ['260 dm²', 'plus petit que le dessus d\'une table de ping-pong'], ['26 km²', VILLAGE]]],
['d\'une piscine olympique', '1 250 m²', [['125 m²', 'le sol d\'une maison'], ['1 250 dm²', CHAMBRE], ['125 km²', 'plus grand que la ville de Paris']]],
['d\'une petite photo à coller dans un album', '150 cm²', [['15 cm²', 'moins que la place d\'une carte à jouer'], ['150 mm²', 'à peine plus que la place d\'un ongle'], ['150 dm²', 'presque la surface d\'une porte']]],
['d\'un confetti', '20 mm²', [['20 cm²', 'la place d\'une vingtaine d\'ongles'], ['2 dm²', 'la couverture d\'un livre de poche'], ['200 cm²', MAIN]]],
['de la France métropolitaine', '550 000 km²', [['550 km²', 'cinq fois la ville de Paris'], ['5 500 km²', 'à peu près la taille d\'un seul département'], ['550 000 m²', 'moins de cent terrains de football']]]];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6M2(q, o) {
const s = q.statement, sans = s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\^2/g, ''), N = o.nombres(sans);
const etiq = [...s.matchAll(/>([^<>]*\d[^<>]*)<\/text>/g)].flatMap((m) => [...m[1].matchAll(/(\d+(?:,\d+)?) (?:km|m|cm|mm)(?![²\w])/g)].map((x) => Number(x[1].replace(',', '.'))));
const e = (x, m) => ({ a: net(x), m });
const titre = q.title.replace(/’/g, '\'').replace(/^Défi : /, '');
switch (titre) {
case 'Aire par comptage de carreaux': {
const R = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"[^>]*fill="rgba\(37/g)].map((m) => [Math.round(m[1] / m[3]), Math.round(m[2] / m[3])]), K = new Set(R.map(String));
const tour = R.reduce((t, [x, y]) => t + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !K.has(String([x + a, y + b]))).length, 0), l = new Set(R.map((c) => c[0])).size, h = new Set(R.map((c) => c[1])).size;
return R.length ? l * h === tour ? [e(tour, 'Compte seulement les carreaux colorés : ni les côtés du contour, ni les carreaux vides autour de la figure.')] : [e(tour, 'Tu as compté les côtés de carreaux sur le contour : c\'est le périmètre. Pour l\'aire, compte les carreaux colorés.'), ...(l * h === R.length ? [] : [e(l * h, 'C\'est l\'aire du rectangle qui entoure la figure. Certains de ces carreaux ne sont pas colorés.')])] : [];
}
case 'Comparer deux aires en comptant les carreaux':
return [{ a: /même aire/, m: 'Compte les carreaux de chaque figure, colonne par colonne. Trouves-tu deux fois le même nombre ?' }, { a: /figure/, m: 'Une figure plus haute ou plus large ne recouvre pas toujours plus de carreaux. Compte-les, colonne par colonne.' }];
case 'Conversion d\'aires': case 'Conversion d\'aires (nombres décimaux)': case 'Conversion d\'aire': {
const m = s.match(/\$\$([\d{},\\]+)\\text\{\s*(\w+)\}\^2 = \\dots\\text\{\s*(\w+)\}/); if (!m) return [];
const v = o.nombres(`$${m[1]}$`)[0], petit = ['m', 'dm', 'cm'].indexOf(m[3]) > ['m', 'dm', 'cm'].indexOf(m[2]);
return [e(petit ? v * 10 : v / 10, `Tu as utilisé $10$, comme pour des longueurs. ${CENT}`), e(petit ? v / 100 : v * 100, petit ? `Tu as divisé. Le ${m[3]}² est plus petit que le ${m[2]}² : il en faut davantage pour la même surface.` : `Tu as multiplié. Le ${m[3]}² est plus grand que le ${m[2]}² : il en faut moins pour la même surface.`),
e(petit ? v / 10 : v * 10, `Vérifie deux choses : le nombre $10$ sert pour des longueurs, et il faut ${petit ? 'davantage de petits carrés' : 'moins de grands carrés'}.`), e(petit ? v * 1000 : v / 1000, 'Tu as utilisé $1\\,000$. Combien de petits carrés y a-t-il dans le grand : $10$ rangées de combien ?')];
}
case 'Aire d\'un rectangle': case 'Aire d\'un rectangle (décimaux)': case 'Ne pas confondre aire et périmètre': {
const D = etiq.length > 1 ? etiq : N, a = D[0], b = D.length > 1 ? D[1] : a;
if (!q.options) return [e(2 * (a + b), TOUR), e(a + b, PLUS)];
const val = (t) => o.nombres(t.replace(/\^2/g, ''))[0], aire = /Quelle est son aire/.test(s), carre = (t) => /\^2/.test(t);
return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => {
if (aire) return { a: t, m: !carre(t) ? 'Une aire s\'écrit avec une unité « carrée », comme le cm². Le cm mesure une longueur.' : val(t) === net(a + b) ? PLUS : val(t) === net(2 * (a + b)) ? TOUR : 'Ce nombre est deux fois trop grand pour ces dimensions. Compte les rangées de carreaux une seule fois.' };
return { a: t, m: carre(t) ? 'Un périmètre est une longueur : il s\'écrit en cm. Le cm² est une unité d\'aire.' : val(t) === net(a * b) ? 'Tu as multiplié les deux dimensions : c\'est le calcul de l\'aire. Le périmètre est la longueur du tour.' : 'Il manque des côtés dans ton addition. Un rectangle a deux longueurs et deux largeurs.' };
});
}
case 'Aire d\'un carré': { const c = N[0]; return [e(4 * c, 'Tu as calculé $4 \\times$ côté : c\'est le périmètre du carré. L\'aire compte les carreaux : combien de rangées, de combien de carreaux ?'), e(2 * c, 'Tu as multiplié le côté par $2$, ou additionné deux côtés. L\'aire du carré est le côté multiplié par **lui-même**.')]; }
case 'Choisir une unité adaptée': {
const tour = /le tour/.test(s);
return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => ({ a: t, m: tour ? 'Le tour est une longueur. Les unités « carrées » mesurent des surfaces.' : !/\^2/.test(t) ? 'Le mètre mesure une longueur. Pour une surface, il faut une unité « carrée ».' : /km/.test(t) ? 'Un km² est un carré de $1$ km de côté : c\'est la taille d\'un petit village.' : /mm/.test(t) ? 'Un mm² est un carré de $1$ mm de côté : c\'est minuscule. Il en faudrait beaucoup trop.' : /cm/.test(t) ? 'Un cm² est à peu près la taille d\'un ongle. Est-ce pratique pour mesurer cette surface ?' : 'Un m² est un carré de $1$ m de côté. Compare-le à la surface à mesurer.' }));
}
case 'Découper et recoller : aire et périmètre':
if (/en jetant/.test(s)) return [{ a: /la même aire/, m: 'Un morceau a été jeté. Compte les carreaux de chaque figure : y en a-t-il autant ?' }, { a: /périmètre/, m: 'Étudie les deux grandeurs l\'une après l\'autre : les carreaux pour l\'aire, le tour pour le périmètre. As-tu suivi aussi les bords créés par la découpe ?' }];
return [{ a: /aire différente|une aire et un périmètre différents/, m: 'Les deux figures sont faites des mêmes morceaux, sans trou ni chevauchement. La surface à colorier a-t-elle changé ?' }, { a: /périmètre/, m: 'Étudie les deux grandeurs l\'une après l\'autre : les morceaux pour l\'aire, le tour pour le périmètre. As-tu compté les côtés de carreaux sur chaque contour ?' }];
case 'Comparer les aires ou les périmètres de deux figures': {
const mot = /grand périmètre/.test(s) ? 'le périmètre, c\'est-à-dire la longueur du tour,' : 'l\'aire, c\'est-à-dire la surface,';
return [{ a: /égaux/, m: `Calcule ${mot} de chaque figure : les deux nombres sont-ils les mêmes ?` }, { a: /./, m: `Relis la question : on compare ${mot} des deux figures. Fais les deux calculs avant de choisir.` }];
}
case 'Retrouver une dimension': { const [A, a] = N; return [e(A - a, 'Tu as soustrait. L\'aire est le **produit** des deux dimensions : cherche le facteur qui manque.'), e(A * a, 'Tu as multiplié. L\'aire est déjà le produit des deux dimensions : on fait l\'opération inverse.'), e(A / 2 - a, 'Tu as fait comme si le nombre donné était un périmètre. Ici, c\'est une aire.')]; }
case 'Du périmètre à l\'aire d\'un carré': { const P = N[0]; return [e(P / 4, 'C\'est la longueur du côté. Il reste à calculer l\'aire.'), e(P * P, 'Tu as multiplié le périmètre par lui-même. Il faut d\'abord trouver le côté.'), e(P * P / 4, 'Tu as pris la moitié du périmètre comme côté. Un carré a quatre côtés égaux.'), e(P / 2, 'Tu as doublé le côté, ou partagé le périmètre en deux. L\'aire est le côté multiplié par lui-même.')]; }
case 'Corriger l\'erreur : aire ou périmètre': { const [a, b] = N; return /Quel est le périmètre/.test(q.statement) ? [e(a * b, 'Longueur $\\times$ largeur, c\'est un calcul d\'aire. Le périmètre est la longueur du tour.'), e(a + b, 'Tu as compté deux côtés seulement. Fais le tour complet du rectangle.')] : [e(2 * (a + b), TOUR), e(a + b, PLUS)]; }
case 'Corriger l\'erreur : aire d\'un triangle rectangle': case 'aire d\'un triangle rectangle (pour aller plus loin)': { const [a, b] = N.length > 1 && /mesurent/.test(sans) ? o.nombres(sans.slice(sans.indexOf('mesurent'))) : etiq; return [e(a * b, 'C\'est l\'aire du rectangle entier. Combien de triangles identiques contient-il ?'), e(a + b, 'Tu as additionné les deux côtés. Commence par l\'aire du rectangle qui contient le triangle.'), e((a + b) / 2, 'Tu as additionné les côtés, puis pris la moitié. L\'aire du rectangle est un **produit**.'), e(2 * a * b, 'Tu as doublé l\'aire du rectangle. Le triangle est-il plus grand ou plus petit que lui ?')]; }
case 'Trouver l\'erreur : aire ou périmètre': case 'Trouver l\'erreur : aire d\'un triangle rectangle':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: 'Refais chaque ligne dans l\'ordre, et demande-toi à chaque fois quelle surface ou quelle longueur elle calcule.' }];
case 'Aire avec des unités différentes': { const [M, c] = N; return [e(M * c, 'Tu as multiplié des mètres par des centimètres. Écris d\'abord les deux longueurs en centimètres.'), e(10 * M * c, 'La conversion est fausse. Combien de centimètres y a-t-il dans $1$ m ?'), e(2 * (100 * M + c), TOUR), e(100 * M + c, PLUS), e(M * c / 100, 'Ce nombre est l\'aire en m². On la demande en cm².')]; }
case 'Aire d\'une figure composée': {
const [W, H, a, b] = etiq; if (!b) return [];
return seuls([e(W * H, 'C\'est l\'aire du grand rectangle, sans enlever le coin qui manque.'), e(W * H + a * b, 'Tu as ajouté le petit rectangle. Ce coin ne fait pas partie de la figure.'), e((W - a) * (H - b), 'Tu as soustrait les longueurs avant de multiplier. Ce calcul ne garde qu\'un morceau de la figure.'), e(2 * (W + H), TOUR), e(a * b, 'C\'est l\'aire du coin qui manque. On demande celle de la figure.'), e((W - a) * H + W * (H - b), 'Tes deux rectangles se chevauchent : un morceau est compté deux fois.')]);
}
case 'Aire d\'une figure découpée en rectangles': {
const D = etiq; if (D.length !== 6) return []; const S = [0, 1, 2].map((i) => D[2 * i] * D[2 * i + 1]), t = somme(S), l = D[0] + D[2] + D[4];
return [{ a: S.map((x) => t - x), m: 'Ce nombre ne compte que deux des trois rectangles.' }, e(l * D[1], 'C\'est l\'aire du grand rectangle qui entoure la figure. Elle compte des morceaux vides.'), e(l * (D[1] + D[3] + D[5]), 'Tu as multiplié la somme des largeurs par la somme des hauteurs. Calcule plutôt chaque rectangle séparément.'), ...(S.some((x) => t - x === somme(D)) ? [] : [e(somme(D), 'Tu as additionné toutes les longueurs. Pour chaque rectangle, multiplie la largeur par la hauteur.')])];
}
case 'Aire d\'un cadre': { const [W, H, a, b] = N; return [e(W * H, 'C\'est l\'aire du grand rectangle. L\'ouverture n\'est pas colorée : il faut l\'enlever.'), e((W - a) * (H - b), 'Tu as soustrait les longueurs avant de multiplier. Calcule plutôt les deux aires, puis leur différence.'), e(W * H + a * b, 'Tu as ajouté l\'aire de l\'ouverture. Cette partie a été découpée.'), e(a * b, 'C\'est l\'aire de l\'ouverture. On demande celle de la partie colorée.'), e(2 * (W + H) - 2 * (a + b), 'Tu as utilisé des périmètres. Pour une surface, on multiplie la longueur par la largeur.')]; }
case 'Pour aller plus loin : aire par découpage en rectangle et triangle rectangle': {
if (etiq.length < 3) return []; const [a, g, h] = etiq;
return [e(a * h, 'C\'est l\'aire du rectangle seul. Il reste à ajouter celle du triangle.'), e(g * h, 'C\'est l\'aire d\'un grand rectangle qui entoure la figure. Le triangle n\'en remplit que la moitié d\'un bout.'), e(a * h + g * h / 2, 'La base du triangle n\'est pas toute la longueur du bas. Enlève d\'abord la longueur du rectangle.'), e((g - a) * h / 2, 'C\'est l\'aire du triangle seul. Il reste à ajouter celle du rectangle.')];
}
case 'Même périmètre, aires différentes': { const [a, b] = N; return [e(a * b, 'C\'est l\'aire du rectangle. Le carré a le même périmètre, pas forcément la même aire.'), e(2 * (a + b), 'C\'est le périmètre commun aux deux figures. Il sert à trouver le côté du carré.'), e((a + b) / 2, 'C\'est le côté du carré. Il reste à calculer son aire.'), e((a + b) * (a + b), 'Tu as pris la moitié du périmètre comme côté. Un carré a quatre côtés égaux.')]; }
case 'Peindre un mur': {
const [W, H, w, h, c] = N, x = net((W * H - w * h) / c), haut = Math.ceil(x);
return [...(Math.floor(x) !== haut && Math.floor(x) ? [e(Math.floor(x), 'Avec ce nombre de pots, il reste un morceau de mur sans peinture.')] : []), ...(Math.ceil(net(W * H / c)) === haut ? [] : [e(Math.ceil(net(W * H / c)), 'As-tu enlevé la fenêtre ? On ne la peint pas.')]), e(net(W * H - w * h), 'C\'est l\'aire à peindre, en m². On demande un nombre de pots.'), e(W * H, 'C\'est l\'aire du mur entier, en m². On demande un nombre de pots.')];
}
case 'Carreler une pièce': case 'Carrelage': {
const [a, b, c] = N, l = net(100 * a / c), h = net(100 * b / c);
return [e(l + h, 'C\'est une somme. Les carreaux forment des rangées complètes : on multiplie.'), e(2 * (l + h), 'Tu as compté des carreaux le long du tour. Il faut recouvrir toute la surface.'), ...([2 * (l + h), l + h].includes(net(100 * a * b / c)) ? [] : [e(net(100 * a * b / c), 'Tu as converti une seule longueur, ou divisé une seule fois. Compte les carreaux d\'une rangée, puis les rangées.')]), { a: [l, h], m: 'C\'est le nombre de carreaux le long d\'un seul côté de la pièce.' }, ...([l, h, l + h].includes(a * b) ? [] : [e(a * b, 'C\'est l\'aire de la pièce, en m². Un carreau est beaucoup plus petit qu\'un m².')])];
}
case 'Aire ou périmètre ?':
return [{ a: /aire vaut\D*20/, m: 'Les deux nombres sont échangés. Côté $\\times$ côté donne la surface, et $4 \\times$ côté donne le tour.' }, { a: /tous les deux/, m: 'Calcule les deux séparément : côté $\\times$ côté pour l\'aire, $4 \\times$ côté pour le périmètre.' }, { a: /aire vaut\D*10/, m: 'Pour l\'aire, tu as doublé le côté. L\'aire du carré est le côté multiplié par lui-même.' }];
case 'Figure en L': { const [a, b, c] = N; return [e(a * b, 'C\'est l\'aire du grand rectangle, sans enlever le coin.'), e(a * b + c * c, 'Tu as ajouté le coin. Il a été retiré du jardin.'), e(a * b - c, 'Tu as enlevé une longueur, pas une aire. Quelle est l\'aire du coin carré ?'), e(a * b - 4 * c, 'Tu as enlevé le périmètre du coin. Il faut enlever son aire.'), e((a - c) * (b - c), 'Tu as soustrait les longueurs avant de multiplier. Calcule plutôt les deux aires.')]; }
default: return [];
}
},
familles_6M2() {
return {
1: [
() => {
const [l, h] = cherche(() => [rnd(5, 12), rnd(3, 8)], ([a, b]) => a !== b && differents([a * b, a + b - 1, a + b, (a - 1) * (b - 1), 2 * (a + b)])), u = Math.min(28, 300 / l), haut = pick([true, false]), gauche = pick([true, false]);
const y = haut ? 0 : h - 1, x = gauche ? 0 : l - 1, o = { fond: C.bleu, f: 0.3, w: 1.3 };
const s = rect(0, 0, l * u, h * u, { w: 2.4 }) + range(l).map((i) => rect(i * u, y * u, u, u, o)).join('') + range(h).filter((j) => j !== y).map((j) => rect(x * u, j * u, u, u, o)).join('');
return exo({
title: 'Un pavage à terminer', skill: 'Déterminer une aire par pavage',
statement: `On veut recouvrir ce rectangle de carreaux identiques. La rangée du ${haut ? 'haut' : 'bas'} et la colonne de ${gauche ? 'gauche' : 'droite'} sont déjà posées.${fig(`Rectangle à paver. La rangée du ${haut ? 'haut' : 'bas'}, complète, contient ${l} carreaux. La colonne de ${gauche ? 'gauche' : 'droite'}, complète, contient ${h} carreaux. Le carreau du coin est dans les deux. Le reste du rectangle est vide.`, s)}Combien de carreaux y aura-t-il **en tout**, quand le rectangle sera recouvert ?`, answer: String(l * h),
hint1: 'Toutes les rangées auront le même nombre de carreaux.', hint2: `Une rangée contient $${l}$ carreaux. La colonne posée te dit combien il y a de rangées.`,
solution: `Il y aura $${h}$ rangées de $${l}$ carreaux.\n\n$${h} \\times ${l} = ${h * l}$ : il y aura $${h * l}$ carreaux en tout.`,
fautes: [{ a: l + h - 1, m: 'C\'est le nombre de carreaux déjà posés. Imagine maintenant toutes les rangées remplies.' }, { a: l + h, m: 'Tu as additionné une rangée et une colonne. Il faut compter toutes les rangées.' }, { a: (l - 1) * (h - 1), m: 'C\'est le nombre de carreaux qui restent à poser. On demande le total.' }, { a: 2 * (l + h), m: 'Tu as fait le tour du rectangle. Il faut compter les carreaux de toute la surface.' }]
});
},
() => {
const [g, p] = pick([['m', 'dm'], ['dm', 'cm']]), n = cherche(() => rnd(3, 97), (x) => x % 10 !== 0), u = 20, d = Math.floor(n / 10), r = n % 10, bleu = { fond: C.bleu, f: 0.35, w: 0 };
const s = (d ? rect(0, 0, 10 * u, d * u, bleu) : '') + rect(0, d * u, r * u, u, bleu) + quad(10, 10, u) + rect(0, 0, 10 * u, 10 * u, { w: 2.2 }) + T(5 * u, 10 * u + 20, `1 ${g}`) + T(10 * u + 9, 5 * u + 5, `1 ${g}`, { a: 'start' });
return exo({
title: 'Une partie du grand carré', skill: 'Relier deux unités d\'aire',
statement: `Ce carré a une aire de $1$ ${m2(g)}. Il est pavé de petits carrés de $1$ ${p} de côté.${fig(`Carré de 1 ${g} de côté, partagé en 10 rangées de 10 petits carrés. En bleu : ${d ? `${d} ${pl(d, 'rangée complète', 'rangées complètes')} en haut, puis ` : ''}${r} ${pl(r, 'petit carré', 'petits carrés')} dans la rangée ${d ? 'suivante' : 'du haut'}.`, s)}Quelle est l'aire de la partie bleue, **en ${m2(g)}** ?`, answer: rep(net(n / 100)),
hint1: 'En combien de petits carrés le grand carré est-il partagé ?', hint2: `Un petit carré est un centième du grand : son aire est $0{,}01$ ${m2(g)}.`,
solution: `Le grand carré contient $10 \\times 10 = 100$ petits carrés. Un petit carré a donc une aire de $\\dfrac{1}{100}$ ${m2(g)}.\n\nIl y a $${n}$ ${pl(n, 'petit carré bleu', 'petits carrés bleus')} : l'aire bleue est $\\dfrac{${n}}{100}$ ${m2(g)}, soit $${nb(net(n / 100))}$ ${m2(g)}.`,
fautes: [{ a: n, m: `C'est le nombre de petits carrés, donc l'aire en ${m2(p)}. On la demande en ${m2(g)}.` }, { a: net(n / 10), m: `Le côté est partagé en $10$, mais la surface est partagée en $10$ rangées de $10$ petits carrés.` }, { a: net(1 - n / 100), m: 'C\'est l\'aire de la partie qui n\'est pas bleue.' }]
});
},
() => {
const S = tire(SITUATIONS, 4), v = cherche(() => S.map(() => pick([true, false])), (l) => l.includes(true) && l.includes(false));
return multi({
titre: 'A-t-on besoin d\'une aire ?', competence: 'Distinguer une aire et une longueur', sujet: 'On veut calculer chacune de ces quantités.', question: 'Quelles quantités demandent de connaître une aire ?',
propositions: S.map(([a, l], i) => ({ t: v[i] ? a : l, v: v[i], p: v[i] ? 'On recouvre une surface : il faut une aire.' : 'On suit un bord : il faut une longueur, pas une aire.' })),
indice: 'Imagine ton doigt : suit-il un bord, ou frotte-t-il toute la surface ?', indice2: 'Recouvrir, peindre, semer : c\'est une surface. Entourer, longer, border : c\'est une longueur.'
});
}
],
2: [
() => {
const [H, plein, demi] = cherche(() => { const p = [rnd(1, 3)]; range(rnd(4, 6)).forEach(() => p.push(p[p.length - 1] + rnd(-1, 1))); return [p, somme(p.slice(1).map((x, i) => Math.min(x, p[i]))), p.slice(1).filter((x, i) => x !== p[i]).length]; }, ([p, , d]) => Math.min(...p) > 0 && Math.max(...p) < 5 && d > 1 && p.slice(2).some((x, i) => x === p[i + 1])), n = H.length - 1, h = Math.max(...H), u = 30;
const A = net(plein + demi / 2), P = [...H.map((x, i) => [(i + 1) * u, (h + 1 - x) * u]), [(n + 1) * u, (h + 1) * u], [u, (h + 1) * u]];
const s = polygone(P, { fond: C.bleu, f: 0.28, c: C.bleu, w: 0 }) + quad(n + 2, h + 2, u) + polygone(P, { c: C.bleu, w: 2.6 });
return exo({
title: 'Des moitiés de carreaux', skill: 'Déterminer une aire sur un quadrillage',
statement: `Chaque carreau du quadrillage a une aire de $1$ cm². Quelle est l'aire de la figure bleue, en cm² ?${fig(`Figure bleue sur un quadrillage, posée sur une ligne horizontale. Sur les traits verticaux, de gauche à droite, sa hauteur en carreaux est : ${H.join(', ')}. Son bord du haut relie ces points ; quand il monte ou descend, il suit la diagonale d'un carreau.`, s)}`, answer: rep(A),
hint1: 'Compte d\'abord les carreaux entiers. Un carreau coupé selon sa diagonale compte pour une moitié.', hint2: `Il y a $${demi}$ moitiés de carreau. Deux moitiés font un carreau.`,
solution: `On compte $${plein}$ carreaux entiers et $${demi}$ moitiés de carreau.\n\n$${demi}$ moitiés font $${nb(net(demi / 2))}$ ${pl(demi / 2, 'carreau', 'carreaux')}, donc l'aire est $${plein} + ${nb(net(demi / 2))} = ${nb(A)}$ cm².`,
fautes: [{ a: plein + demi, m: 'Chaque carreau coupé a été compté comme un carreau entier. Il n\'en reste que la moitié.' }, { a: plein, m: 'Tu as compté les carreaux entiers seulement. Les moitiés font aussi partie de la figure.' }]
});
},
() => {
const [nom, bon, faux] = pick(OBJETS), f = (t) => t.replace(/^([\d ]+) /, (m, n) => `$${n.replace(/ /g, '\\,')}$ `);
return qcm({
title: 'Quelle aire est possible ?', skill: 'Estimer une aire', statement: `Une seule de ces aires est possible. Quelle est l'aire ${nom} ?`,
bon: f(bon), faux: melange(faux).map(([t, m]) => [f(t), `${f(t)}, c'est ${m}. Est-ce la bonne taille ?`]),
hint1: 'Compare avec ce que tu connais : un ongle, une main, le sol d\'une pièce.', hint2: 'Repères : $1$ cm², un ongle ; $1$ dm², une paume de main ; $1$ m², un peu plus de la moitié d\'une porte ; $1$ km², un petit village.',
solution: `On compare chaque aire à un objet connu, et on garde celle qui a la bonne taille.\n\n${faux.map(([t, m]) => `• ${f(t)} : c'est ${m}.`).join('\n')}\n\nL'aire ${nom} est à peu près ${f(bon)}.`
});
},
() => {
const grand = pick([true, false]), ecrit = [(d) => [net(d / 100), 'm²'], (d) => [d, 'dm²'], (d) => [net(d * 100), 'cm²']];
const V = cherche(() => melange([0, 1, 2, rnd(0, 2)]).map((k) => { const d = pick([rnd(12, 98), rnd(12, 98), 10 * rnd(2, 9)]); return { d, n: ecrit[k](d)[0], u: ecrit[k](d)[1] }; }), (l) => {
if (!differents(l.map((x) => x.d)) || !differents(l.map((x) => x.n))) return false;
const t = l.slice().sort((a, b) => (grand ? b.d - a.d : a.d - b.d)), brut = l.slice().sort((a, b) => (grand ? b.n - a.n : a.n - b.n)); return brut[0] !== t[0] && Math.abs(t[0].d - t[1].d) < 30;
});
const fem = pick([true, false]), quoi = fem ? 'affiche' : 'tapi'; V.forEach((x, i) => { x.c = (fem ? ['l\'affiche rouge', 'l\'affiche bleue', 'l\'affiche verte', 'l\'affiche jaune'] : ['le tapis rouge', 'le tapis bleu', 'le tapis vert', 'le tapis jaune'])[i]; });
const t = V.slice().sort((a, b) => (grand ? b.d - a.d : a.d - b.d)), dit = (x) => `$${nb(x.n)}$ ${x.u}`, mot = grand ? 'grande' : 'petite';
return qcm({
title: 'Comparer des aires', skill: 'Comparer des aires écrites dans des unités différentes', statement: `Voici les aires de quatre ${quoi}s.\n\n${V.map((x) => `• ${x.c} : ${dit(x)}`).join('\n')}\n\n${fem ? 'Quelle affiche' : 'Quel tapis'} a la plus **${mot}** aire ?`, bon: t[0].c,
faux: t.slice(1).map((x) => [x.c, `${x.u === 'dm²' ? 'Cette aire est déjà en dm².' : `En dm², cela fait $${nb(x.d)}$ dm².`} Écris aussi les autres aires en dm², puis compare.`]),
hint1: 'Les unités sont différentes : on ne compare pas directement les nombres.', hint2: 'Écris tout en dm² : $1$ m² $= 100$ dm² et $100$ cm² $= 1$ dm².',
solution: `On écrit toutes les aires en dm² :\n${V.map((x) => `• ${dit(x)}${x.u === 'dm²' ? '' : ` $= ${nb(x.d)}$ dm²`}`).join('\n')}\n\nLa plus ${mot} aire est ${dit(t[0])} : c'est celle ${fem ? 'de' : 'du'} ${fem ? t[0].c : t[0].c.slice(3)}.`
});
},
() => {
const plus = pick([true, false]), effet = pick([-1, 0, 1]);
const [H, i] = cherche(() => { const h = range(rnd(4, 6)).map(() => rnd(1, 4)); return [h, rnd(0, h.length - 1)]; }, ([h, k]) => { const v = [h[k - 1] || 0, h[k + 1] || 0]; return (plus ? h[k] < 4 : h[k] > 1) && effet === 1 - v.filter((x) => (plus ? x > h[k] : x < h[k])).length && new Set(h).size > 1; });
const n = H.length, h = 4, u = 27, tour = (l) => 2 * n + l[0] + l[n - 1] + somme(l.slice(1).map((x, k) => Math.abs(x - l[k]))), A = H.slice(); A[i] += plus ? 1 : -1;
const j = plus ? H[i] + 1 : H[i], bas = h + 0.5, s = quad(n, h, u, 0, 0.5 * u) + H.map((x, k) => range(x).filter((y) => plus || k !== i || y !== x - 1).map((y) => rect(k * u, (bas - y - 1) * u, u, u, { fond: C.bleu, f: 0.35, w: 1.2 })).join('')).join('') + rect(i * u, (bas - j) * u, u, u, { fond: C.orange, f: plus ? 0.3 : 0.6, c: C.orange, w: 2.4, d: plus ? '5 4' : undefined });
const aire = plus ? 'l\'aire augmente' : 'l\'aire diminue', per = { '-1': 'le périmètre diminue', 0: 'le périmètre ne change pas', 1: 'le périmètre augmente' }, p1 = tour(H), p2 = tour(A), D = somme(H);
return qcm({
title: 'Un carreau de plus ou de moins', skill: 'Distinguer aire et périmètre',
statement: `La figure est formée de carreaux ${plus ? 'bleus. On lui **ajoute** le carreau orange, en pointillés.' : 'bleus et d\'un carreau orange. On **enlève** le carreau orange.'}${fig(`Figure sur un quadrillage, posée sur une ligne horizontale. Nombre de carreaux dans chaque colonne, de gauche à droite : ${H.join(', ')}. ${plus ? `On ajoute un carreau orange en haut de la colonne ${i + 1}.` : `Le carreau du haut de la colonne ${i + 1}, orange, est enlevé.`}`, s)}Que deviennent l'aire et le périmètre ?`,
bon: `${aire}, ${per[effet]}`,
faux: [-1, 0, 1].filter((x) => x !== effet).map((x) => [`${aire}, ${per[x]}`, `${x === (plus ? 1 : -1) ? 'Le périmètre ne suit pas toujours l\'aire. ' : ''}Compte les côtés de carreaux sur le contour, avant puis après. Certains disparaissent, d'autres apparaissent.`]).concat([[`l'aire ne change pas, ${per[effet]}`, `On ${plus ? 'ajoute' : 'enlève'} un carreau : la surface est-elle restée la même ?`]]),
hint1: 'Étudie l\'aire et le périmètre séparément.', hint2: `Pour le périmètre, compte les côtés du carreau orange qui sont sur le contour avant, puis ceux qui y sont après.`,
solution: `**Aire** : elle passe de $${D}$ à $${D + (plus ? 1 : -1)}$ carreaux.\n\n**Périmètre** : $${2 - effet}$ ${effet === 1 ? 'côté de carreau disparaît' : 'côtés de carreau disparaissent'} du contour, et $${2 + effet}$ ${effet === -1 ? 'apparaît' : 'apparaissent'}. Le tour passe de $${p1}$ à $${p2}$ côtés de carreau.\n\nDonc ${aire} et ${per[effet]}.`
});
}
],
3: [
() => {
const k = rnd(0, 4), [W, H, a, b] = cherche(() => [rnd(9, 14), rnd(6, 9), rnd(3, 6), rnd(2, 4)], ([W, H, a, b]) => b < H - 2 && a < W - 4 && (k !== 1 || b !== H - b) && differents([W * H - a * b, W * H + a * b, (W - a) * (H - b), W * H, 2 * (W + H)]) && differents([(W - a) * H + a * (H - b), W * H, (W - a) * H, W * (2 * H - b), 2 * (W + H)]) && differents([W * (H - b) + a * b, W * (H - b) - a * b, W * H, (W + a) * H, W * (H - b)]));
const u = 230 / W, h = H - b, c = W - a, x = k === 4 ? rnd(2, W - a - 2) : rnd(1, W - a - 1), P = (l) => l.map(([i, j]) => [i * u, j * u]), cm = (n) => `${n} cm`, tir = { c: C.rouge, d: '5 4', w: 1.8 }, bleu = { fond: C.bleu, f: 0.22, w: 2.4 };
const lab = (i, j, n, ancre, dy = 5) => T(i * u + (ancre === 'end' ? -7 : ancre === 'start' ? 7 : 0), j * u + dy, cm(n), { a: ancre || 'middle', t: 13 });
const L1 = [[0, 0], [c, 0], [c, b], [W, b], [W, H], [0, H]], m1 = `${W} \\times ${H}`, m2x = `${a} \\times ${b}`;
const cadreFaux = [[`$${m1} + ${m2x}$`, 'Le petit rectangle ne fait pas partie de la figure bleue. Faut-il ajouter son aire ?'], [`$(${W} - ${a}) \\times (${H} - ${b})$`, 'Tu soustrais des longueurs avant de multiplier. Ce calcul donne un rectangle plus petit, pas la figure bleue.'], [`$${m1}$`, 'C\'est l\'aire du grand rectangle entier. La figure bleue ne le remplit pas.'], [`$2 \\times (${W} + ${H})$`, 'C\'est un calcul de périmètre. Pour une aire, on cherche des rectangles et on multiplie leurs dimensions.']];
const F = [
() => ({ s: polygone(P(L1), bleu) + ligne(P([[c, 0], [W, 0], [W, b]]), tir) + lab(W / 2, H, W, '', 19) + lab(0, H / 2, H, 'end') + lab(c + a / 2, 0, a, '', -8) + lab(W, b / 2, b, 'start'), dit: `Grand rectangle de ${W} cm sur ${H} cm auquel il manque un coin de ${a} cm sur ${b} cm, en pointillés`, bon: `${m1} - ${m2x}`, faux: cadreFaux, r: 'On complète la figure en un grand rectangle, puis on enlève le coin.' }),
() => ({ s: polygone(P(L1), bleu) + L(c * u, b * u, c * u, H * u, tir) + lab(c / 2, H, c, '', 19) + lab(c + a / 2, H, a, '', 19) + lab(0, H / 2, H, 'end') + lab(W, b + h / 2, h, 'start'), dit: `Deux rectangles collés, séparés par des pointillés : à gauche, ${c} cm de large et ${H} cm de haut ; à droite, ${a} cm de large et ${h} cm de haut`, bon: `${c} \\times ${H} + ${a} \\times ${h}`,
faux: [[`$(${c} + ${a}) \\times ${H}$`, 'C\'est l\'aire d\'un grand rectangle. Le morceau de droite est moins haut que celui de gauche.'], [`$${c} \\times ${H}$`, 'C\'est l\'aire d\'un seul des deux rectangles.'], [`$(${c} + ${a}) \\times (${H} + ${h})$`, 'Tu additionnes toutes les largeurs et toutes les hauteurs. Traite chaque rectangle séparément.'], [`$2 \\times (${c} + ${a} + ${H})$`, 'C\'est un calcul de périmètre. Pour une aire, on multiplie les dimensions de chaque rectangle.']], r: 'Les pointillés découpent la figure en deux rectangles : on additionne leurs aires.' }),
() => ({ s: polygone(P([[0, b], [x, b], [x, 0], [x + a, 0], [x + a, b], [W, b], [W, H], [0, H]]), bleu) + L(x * u, b * u, (x + a) * u, b * u, tir) + lab(W / 2, H, W, '', 19) + lab(0, b + h / 2, h, 'end') + lab(x + a / 2, 0, a, '', -8) + lab(x + a, b / 2, b, 'start'), dit: `Rectangle de ${W} cm sur ${h} cm, surmonté d'un petit rectangle de ${a} cm de large et ${b} cm de haut ; des pointillés les séparent`, bon: `${W} \\times ${h} + ${m2x}`,
faux: [[`$${W} \\times (${h} + ${b})$`, 'Ce grand rectangle entoure la figure : il compte aussi les deux coins vides du haut.'], [`$(${W} + ${a}) \\times (${h} + ${b})$`, 'Tu additionnes toutes les largeurs et toutes les hauteurs. Traite chaque rectangle séparément.'], [`$${W} \\times ${h} - ${m2x}$`, 'Le petit rectangle du haut fait partie de la figure bleue. Faut-il l\'enlever ?'], [`$${W} \\times ${h}$`, 'C\'est l\'aire du rectangle du bas seulement.']], r: 'Les pointillés découpent la figure en deux rectangles : on additionne leurs aires.' }),
() => ({ s: polygone(P([[0, 0], [x, 0], [x, b], [x + a, b], [x + a, 0], [W, 0], [W, H], [0, H]]), bleu) + L(x * u, 0, (x + a) * u, 0, tir) + lab(W / 2, H, W, '', 19) + lab(0, H / 2, H, 'end') + lab(x + a / 2, 0, a, '', -8) + T((x + a / 2) * u, b * u / 2 + 5, cm(b), { t: 13 }) + L((x + a) * u - 5, 4, (x + a) * u - 5, b * u - 4, { c: C.gris, w: 1.4 }), dit: `Grand rectangle de ${W} cm sur ${H} cm, creusé en haut par un creux rectangulaire de ${a} cm de large et ${b} cm de profondeur`, bon: `${m1} - ${m2x}`, faux: cadreFaux, r: 'On complète la figure en un grand rectangle, puis on enlève le creux.' }),
() => { const y = Math.max(1.5, (H - b) / 2); return { s: polygone(P([[0, 0], [W, 0], [W, H], [0, H]]), bleu) + polygone(P([[x, y], [x + a, y], [x + a, y + b], [x, y + b]]), { fond: C.fond, f: 1, w: 2 }) + lab(W / 2, H, W, '', 19) + lab(0, H / 2, H, 'end') + T((x + a / 2) * u, y * u - 6, cm(a), { t: 13 }) + T((x + a / 2) * u, (y + b / 2) * u + 5, cm(b), { t: 13 }) + L((x + a) * u - 5, y * u + 4, (x + a) * u - 5, (y + b) * u - 4, { c: C.gris, w: 1.4 }), dit: `Rectangle bleu de ${W} cm sur ${H} cm, percé d'un trou rectangulaire de ${a} cm de large et ${b} cm de haut`, bon: `${m1} - ${m2x}`, faux: cadreFaux, r: 'On calcule l\'aire du grand rectangle, puis on enlève celle du trou.' }; }
][k]();
return qcm({
title: 'Quel calcul pour cette aire ?', skill: 'Choisir un découpage', statement: `Tous les angles sont droits. Quel calcul donne l'aire de la figure bleue, en cm² ?${fig(`${F.dit}.`, F.s)}`,
bon: `$${F.bon}$`, faux: melange(F.faux), hint1: 'Quels rectangles vois-tu ? Lesquels sont bleus, lesquels ne le sont pas ?', hint2: `Regarde les pointillés ou le bord intérieur : ${/\+/.test(F.bon) ? 'ils séparent deux rectangles bleus' : 'ils bordent un rectangle qui n\'est pas bleu'}.`,
solution: `${F.r}\n\nLe calcul est $${F.bon}$. Il donne $${F.bon.split(/ [+-] /).map((t) => t.split(' \\times ').reduce((p, n) => p * n, 1)).join(/\+/.test(F.bon) ? ' + ' : ' - ')} = ${k === 1 ? c * H + a * h : k === 2 ? W * h + a * b : W * H - a * b}$ cm².`
});
},
() => {
const lieu = pick(['jardin', 'potager', 'terrain de jeu', 'enclos', 'champ de fleurs']), carre = pick([true, false, false]);
const [a, b, c] = carre ? pick([[9, 4, 6], [16, 4, 8], [12, 3, 6], [25, 4, 10], [18, 8, 12], [20, 5, 10], [27, 3, 9], [16, 9, 12], [32, 8, 16], [18, 2, 6], [49, 4, 14], [45, 5, 15]])
: cherche(() => [rnd(8, 30), rnd(4, 12), rnd(8, 40)], ([x, y, z]) => x > y && z !== x && x * y % z === 0 && x * y / z >= 3 && x * y / z < z && x * y / z !== y && differents([x * y / z, x * y, Math.abs(x + y - z), x * y - z, 2 * (x + y)]) && x + y > z);
const r = carre ? c : a * b / c, fautes = carre
? [{ a: net((a + b) / 2), m: 'Tu as cherché un carré de même **périmètre**. Ici, c\'est l\'aire qui est la même.' }, { a: a * b, m: 'C\'est l\'aire commune aux deux figures. On demande la longueur du côté.' }, { a: net(a * b / 4), m: 'Tu as divisé l\'aire par $4$. Cela marche avec le périmètre, pas avec l\'aire.' }, { a: net(a * b / 2), m: 'Tu as pris la moitié de l\'aire. Cherche plutôt un nombre qui, multiplié par lui-même, donne l\'aire.' }]
: [{ a: a + b - c, m: 'Tu as cherché un rectangle de même **périmètre**. Ici, c\'est l\'aire qui est la même.' }, { a: a * b, m: 'C\'est l\'aire commune aux deux figures. On demande la largeur du deuxième.' }, { a: a * b - c, m: 'Tu as soustrait la longueur à l\'aire. L\'aire est le **produit** de la longueur par la largeur.' }, { a: 2 * (a + b), m: 'C\'est le périmètre du premier. On travaille ici avec les aires.' }];
return exo({
title: 'Même aire, autre forme', skill: 'Retrouver une longueur à partir d\'une aire',
statement: `Un ${lieu} rectangulaire mesure $${a}$ m sur $${b}$ m. Un deuxième ${lieu} a la **même aire**${carre ? ', mais il est carré. Quelle est la longueur de son côté, en m ?' : `. C'est un rectangle d'une longueur de $${c}$ m. Quelle est sa largeur, en m ?`}`, answer: String(r),
hint1: 'Quelle grandeur les deux figures ont-elles en commun ? Commence par la calculer.', hint2: `L'aire commune est $${a} \\times ${b} = ${a * b}$ m².`,
solution: `L'aire du premier est $${a} \\times ${b} = ${a * b}$ m². Le deuxième a la même aire.\n\n${carre ? `On cherche un nombre qui, multiplié par lui-même, donne $${a * b}$ : $${r} \\times ${r} = ${a * b}$. Le côté mesure $${r}$ m.` : `$${a * b} \\div ${c} = ${r}$ : la largeur est $${r}$ m.`}`, fautes
});
},
() => {
const carre = pick([true, false, false]), [A, p, q] = cherche(() => { const x = rnd(2, 5); return [rnd(5, 40), x, carre ? x : rnd(2, 5)]; }, ([n, x, y]) => differents([n * x * y, n * (x + y), ...(x === y ? [n * x] : [n * x, n * y]), n + x * y])), M = { 2: 'double', 3: 'triple' };
const dit = carre ? (M[p] ? `On ${M[p]} la longueur de son côté.` : `On multiplie la longueur de son côté par $${p}$.`) : p === q ? `On multiplie sa longueur et sa largeur par $${p}$.` : `On multiplie sa longueur par $${p}$ et sa largeur par $${q}$.`;
const o = { fond: C.bleu, f: 0.22, w: 1.6 }, u = carre ? 36 : 44, v = 30, h = carre ? u : v;
return exo({
title: 'Agrandir un rectangle', skill: 'Prévoir l\'effet d\'un agrandissement sur l\'aire',
statement: `Un ${carre ? 'carré' : 'rectangle'} a une aire de $${A}$ cm². ${dit} Quelle est l'aire du nouveau ${carre ? 'carré' : 'rectangle'}, en cm² ?`, answer: String(A * p * q),
hint1: `Dessine la nouvelle figure. Combien de copies ${carre ? 'du carré' : 'du rectangle'} de départ peut-on y ranger ?`, hint2: `Dans la longueur, on peut mettre $${p}$ copies côte à côte. Combien de rangées faut-il ensuite ?`,
solution: `Dans la nouvelle figure, on range $${q}$ rangées de $${p}$ copies de la figure de départ.${fig(`Nouvelle figure pavée par ${q} rangées de ${p} copies de la figure de départ, chacune d'aire ${A} cm².`, range(q).map((j) => range(p).map((i) => rect(i * u, j * h, u, h, { ...o, f: i + j ? 0.12 : 0.45 })).join('')).join(''))}Cela fait $${q} \\times ${p} = ${p * q}$ copies. L'aire est donc $${p * q} \\times ${A} = ${A * p * q}$ cm².`,
fautes: [...(p === q ? [{ a: A * p, m: 'Tu as multiplié l\'aire une seule fois. La figure grandit dans **deux** directions.' }] : [{ a: [A * p, A * q], m: 'Tu n\'as tenu compte que d\'une seule des deux dimensions.' }]), { a: A * (p + q), m: 'Tu as additionné les deux multiplicateurs. Dessine les copies en rangées et compte-les.' }, { a: A + p * q, m: 'Tu as ajouté le nombre de copies. Chaque copie a l\'aire de la figure de départ.' }]
});
}
],
4: [
() => {
const [a, b, k] = cherche(() => [rnd(5, 14), rnd(4, 9), rnd(1, 2)], ([x, y, z]) => x > y && differents([2 * z * (x + y) + 4 * z * z, z * (x + y) + z * z, (x + 2 * z) * (y + 2 * z), x * y, 2 * z * (x + y), (x + z) * (y + z)])), u = 230 / (a + 2 * k), W = a + 2 * k, H = b + 2 * k, R = W * H - a * b;
const s = rect(0, 0, W * u, H * u, { fond: C.orange, f: 0.35, w: 2 }) + rect(k * u, k * u, a * u, b * u, { fond: C.fond, f: 1, w: 0 }) + rect(k * u, k * u, a * u, b * u, { fond: C.bleu, f: 0.3, w: 2 }) + T(W * u / 2, k * u + 20, `${a} m`) + T(k * u + 7, H * u / 2 + 5, `${b} m`, { a: 'start' }) + L((a + k) * u, H * u / 2, W * u, H * u / 2, { c: C.rouge, w: 3 }) + T(W * u + 8, H * u / 2 + 5, `${k} m`, { a: 'start', c: C.rouge });
return exo({
title: 'Défi : l\'allée autour du bassin', skill: 'Calculer une aire par différence',
statement: `Un bassin rectangulaire mesure $${a}$ m sur $${b}$ m. Une allée de $${k}$ m de large en fait tout le tour.${fig(`Bassin rectangulaire bleu de ${a} m sur ${b} m. Il est entouré d'une allée orange, large de ${k} m sur les quatre côtés, dont le bord extérieur est un rectangle.`, s)}Quelle est l'aire de l'allée, en m² ?`, answer: String(R),
hint1: 'L\'allée est un grand rectangle auquel on a enlevé le bassin. Quelles sont les dimensions du grand rectangle ?', hint2: 'L\'allée ajoute sa largeur à chaque bout : à gauche et à droite, en haut et en bas.',
solution: `Le grand rectangle mesure $${a} + 2 \\times ${k} = ${W}$ m sur $${b} + 2 \\times ${k} = ${H}$ m. Son aire est $${W} \\times ${H} = ${W * H}$ m².\n\nL'aire du bassin est $${a} \\times ${b} = ${a * b}$ m².\n\n$${W * H} - ${a * b} = ${R}$ : l'allée a une aire de $${R}$ m².`,
fautes: [{ a: k * (a + b) + k * k, m: 'Tu n\'as ajouté la largeur de l\'allée qu\'à un seul bout. Regarde la figure : l\'allée est des deux côtés du bassin.' }, { a: W * H, m: 'C\'est l\'aire du grand rectangle, avec le bassin. On demande l\'allée seule.' }, { a: a * b, m: 'C\'est l\'aire du bassin. On demande celle de l\'allée.' }, { a: 2 * k * (a + b), m: 'Ce nombre compte seulement les bandes le long des quatre côtés du bassin. Regarde les coins de l\'allée.' }, { a: (a + k) * (b + k), m: 'Tu as calculé un grand rectangle en ajoutant l\'allée à un seul bout. Il faut aussi enlever le bassin.' }]
});
},
() => {
const best = (F) => Math.max(...range(Math.ceil(F / 2)).map((x) => x * (F - 2 * x))), quatre = (F) => Math.floor(Math.floor(F / 2) / 2) * Math.ceil(Math.floor(F / 2) / 2);
const F = cherche(() => rnd(11, 36), (f) => differents([best(f), quatre(f), f, ...(f % 3 ? [] : [f * f / 9])])), R = best(F), x = range(Math.ceil(F / 2)).find((i) => i * (F - 2 * i) === R), X = range(5).map((i) => x - 2 + i).filter((i) => i > 0 && 2 * i < F), p = prenom(), qui = pick(['ses poules', 'ses lapins', 'ses canards', 'ses chèvres']);
const s = rect(0, 0, 220, 12, { fond: C.gris, f: 0.6, c: C.gris, w: 1 }) + ligne([[45, 12], [45, 72], [175, 72], [175, 12]], { c: C.bleu, w: 3 }) + T(110, 48, 'enclos') + T(110, -7, 'mur', { c: C.gris });
return exo({
title: 'Défi : l\'enclos contre le mur', skill: 'Chercher une aire maximale',
statement: `${p.nom} construit un enclos rectangulaire pour ${qui}, contre un long mur. Il ne faut pas de grillage du côté du mur.${fig('Schéma : un mur, tracé en haut, et un enclos rectangulaire collé au mur. Trois côtés de l\'enclos sont en grillage, en bleu ; le quatrième est le mur.', s)}${p.nom} a $${F}$ m de grillage et l'utilise en entier. Les côtés mesurent un nombre entier de mètres. Quelle est la **plus grande aire** possible, en m² ?`, answer: String(R),
hint1: 'Fais des essais, et range-les dans un tableau : largeur, longueur, aire. La largeur est le côté qui part du mur.', hint2: `Si la largeur est $1$ m, il reste $${F} - 2 \\times 1 = ${F - 2}$ m pour la longueur : l'aire est $${F - 2}$ m². Essaie $2$ m, puis $3$ m, et continue.`,
solution: `Le grillage fait deux largeurs et une seule longueur. On essaie toutes les largeurs ; voici les essais autour du meilleur.\n\n| Largeur (m) | ${X.map((i) => `$${i}$`).join(' | ')} |\n|${':---:|'.repeat(X.length + 1)}\n| Longueur (m) | ${X.map((i) => `$${F - 2 * i}$`).join(' | ')} |\n| Aire (m²) | ${X.map((i) => `$${i * (F - 2 * i)}$`).join(' | ')} |\n\nAvant et après, les aires sont plus petites. La plus grande aire est $${R}$ m².`,
fautes: [{ a: quatre(F), m: 'As-tu mis du grillage sur les quatre côtés ? Le mur en remplace un : il ne faut que trois côtés de grillage.' }, ...(F % 3 ? [] : [{ a: F * F / 9, m: 'Tu as pris trois côtés de même longueur. Essaie d\'autres dimensions : un carré n\'est pas toujours le meilleur choix.' }]), { a: range(Math.ceil(F / 2)).map((i) => i * (F - 2 * i)).filter((v, i) => i && v !== R && v !== quatre(F) && v !== F * F / 9), m: 'Cet enclos est possible, mais un autre a une plus grande aire. Continue tes essais.' }]
});
},
() => {
const [a, b] = cherche(() => [rnd(6, 13), rnd(3, 9)], ([x, y]) => y < x - 1 && differents([y * (x - y), x * x - y * y, (x - y) * (x - y), x * y, x * (x + y), y * y])), u = Math.min(18, 240 / (a + b)), R = b * (a - b);
const s = rect(0, 0, a * u, a * u, { fond: C.bleu, f: 0.25 }) + rect(a * u, (a - b) * u, b * u, b * u, { fond: C.vert, f: 0.3 }) + rect(a * u, 0, b * u, (a - b) * u, { fond: C.orange, f: 0.3, d: '5 4' }) + T(a * u / 2, a * u / 2 + 5, `${a * a} cm²`) + T((a + b / 2) * u, (a - b / 2) * u + 5, `${b * b} cm²`, { t: 13 }) + T((a + b / 2) * u, (a - b) * u / 2 + 5, '?', { t: 16 });
return exo({
title: 'Défi : le rectangle complété', skill: 'Passer d\'une aire à une longueur',
statement: `Un grand carré bleu et un petit carré vert sont posés côte à côte. Le rectangle orange les complète pour former un seul grand rectangle.${fig(`À gauche, un carré bleu d'aire ${a * a} cm². À droite, contre lui, un carré vert d'aire ${b * b} cm², aligné sur le bas. Au-dessus du carré vert, un rectangle orange va jusqu'à la hauteur du carré bleu.`, s)}Quelle est l'aire du rectangle orange, en cm² ?`, answer: String(R),
hint1: 'Avec l\'aire d\'un carré, on peut trouver son côté.', hint2: `Le carré bleu a un côté de $${a}$ cm, car $${a} \\times ${a} = ${a * a}$. Trouve de même celui du carré vert, puis les dimensions du rectangle orange.`,
solution: `$${a} \\times ${a} = ${a * a}$ : le côté du carré bleu mesure $${a}$ cm. $${b} \\times ${b} = ${b * b}$ : celui du carré vert mesure $${b}$ cm.\n\nLe rectangle orange a la largeur du carré vert, $${b}$ cm. Sa hauteur est $${a} - ${b} = ${a - b}$ cm.\n\n$${b} \\times ${a - b} = ${R}$ : son aire est $${R}$ cm².`,
fautes: [{ a: a * a - b * b, m: 'Tu as soustrait les deux aires. Le rectangle orange n\'est pas ce qui reste du grand carré quand on enlève le petit.' }, { a: (a - b) * (a - b), m: 'Tu as pris $' + (a - b) + '$ cm pour les deux dimensions. Quelle est la largeur du rectangle orange, juste au-dessus du carré vert ?' }, { a: a * b, m: 'Ce calcul va du haut jusqu\'en bas : il compte aussi le carré vert.' }, { a: a * (a + b), m: 'C\'est l\'aire du grand rectangle entier. On demande la partie orange.' }]
});
},
() => {
const [h, w, r, k] = cherche(() => [tire([3, 4, 5, 6, 7, 8, 9], 2), tire([3, 4, 5, 6, 7, 8, 9], 2), rnd(0, 1), rnd(0, 1)], ([[a, b], [c, d]]) => differents([a * c, a * d, b * c, b * d])), A = (i, j) => h[i] * w[j], r2 = 1 - r, k2 = 1 - k, ligneConnue = pick([true, false]);
const R = A(r, k), add = A(r, k2) + A(r2, k) - A(r2, k2), X = [0, 230 * w[0] / (w[0] + w[1]), 230], Y = [0, 130 * h[0] / (h[0] + h[1]), 130], cel = ['en haut', 'en bas'], cot = ['à gauche', 'à droite'];
const s = range(2).map((i) => range(2).map((j) => { const m = i === r && j === k; return rect(X[j], Y[i], X[j + 1] - X[j], Y[i + 1] - Y[i], { fond: m ? C.orange : C.bleu, f: m ? 0.35 : 0.14 }) + T((X[j] + X[j + 1]) / 2, (Y[i] + Y[i + 1]) / 2 + 5, m ? '?' : `${A(i, j)} cm²`); }).join('')).join('') + (ligneConnue ? T(-8, (Y[r2] + Y[r2 + 1]) / 2 + 5, `${h[r2]} cm`, { a: 'end', c: C.rouge }) : T((X[k2] + X[k2 + 1]) / 2, -9, `${w[k2]} cm`, { c: C.rouge }));
const [H, W, H2, W2] = [h[r2], w[k2], h[r], w[k]], div = (n, d, q) => `$${n} \\div ${d} = ${q}$ cm`;
return exo({
title: 'Défi : l\'aire qui manque', skill: 'Enchaîner des calculs d\'aires et de longueurs',
statement: `Un grand rectangle est partagé en quatre rectangles. On connaît trois aires et une seule longueur. La figure n'est pas à l'échelle.${fig(`Grand rectangle partagé en deux lignes et deux colonnes. Aires : ${range(2).flatMap((i) => range(2).map((j) => `${cel[i]} ${cot[j]}, ${i === r && j === k ? 'inconnue' : `${A(i, j)} cm²`}`)).join(' ; ')}. ${ligneConnue ? `La ligne ${r2 ? 'du bas' : 'du haut'} a une hauteur de ${H} cm` : `La colonne de ${k2 ? 'droite' : 'gauche'} a une largeur de ${W} cm`}.`, s)}Quelle est l'aire du rectangle orange, en cm² ?`, answer: String(R),
hint1: 'Commence par les rectangles qui touchent la longueur connue. L\'aire est un produit : quel est l\'autre facteur ?', hint2: ligneConnue ? `Dans la ligne ${r2 ? 'du bas' : 'du haut'}, un rectangle a une aire de $${A(r2, k2)}$ cm² et une hauteur de $${H}$ cm : sa largeur est ${div(A(r2, k2), H, W)}.` : `Dans la colonne de ${k2 ? 'droite' : 'gauche'}, un rectangle a une aire de $${A(r2, k2)}$ cm² et une largeur de $${W}$ cm : sa hauteur est ${div(A(r2, k2), W, H)}.`,
solution: (ligneConnue ? `Les deux rectangles de hauteur $${H}$ cm ont pour largeurs ${div(A(r2, k2), H, W)} et ${div(A(r2, k), H, W2)}.\n\nLe rectangle d'aire $${A(r, k2)}$ cm² a une largeur de $${W}$ cm. Sa hauteur est ${div(A(r, k2), W, H2)}.` : `Les deux rectangles de largeur $${W}$ cm ont pour hauteurs ${div(A(r2, k2), W, H)} et ${div(A(r, k2), W, H2)}.\n\nLe rectangle d'aire $${A(r2, k)}$ cm² a une hauteur de $${H}$ cm. Sa largeur est ${div(A(r2, k), H, W2)}.`) + `\n\nLe rectangle orange mesure donc $${W2}$ cm sur $${H2}$ cm : son aire est $${W2} \\times ${H2} = ${R}$ cm².`,
fautes: [...(add > 0 ? [{ a: add, m: 'Tu as raisonné avec des additions et des soustractions d\'aires. Passe plutôt par les longueurs des côtés.' }] : []), { a: A(0, 0) + A(0, 1) + A(1, 0) + A(1, 1) - R, m: 'Tu as additionné les trois aires connues. On demande la quatrième.' }]
});
},
() => {
const k = rnd(0, 2), [l, h, p] = cherche(() => [rnd(8, 15), rnd(6, 9), rnd(2, 3)], ([x, y, z]) => y > 2 * z + 1 && differents([x * y, (x + z) * y, (x - z) * y, 2 * (x + z + y), x + z + y])), u = 210 / (l + p);
const M = [['un demi-disque', 'demi-disque', 'identique'], ['un triangle', 'triangle', 'identique'], ['un petit rectangle', 'petit rectangle', 'identique']][k], haut = h / 2 - p, bas = h / 2 + p;
const bord = (x, sens) => { const Q = k === 0 ? range(25).map((i) => [x + p * Math.sin(Math.PI * i / 24), h / 2 - p * Math.cos(Math.PI * i / 24)]) : k === 1 ? [[x, haut], [x + p, h / 2], [x, bas]] : [[x, haut], [x + p, haut], [x + p, bas], [x, bas]]; return sens ? Q : Q.reverse(); };
const P = [[0, 0], [l, 0], ...bord(l, true), [l, h], [0, h], ...bord(0, false)].map(([x, y]) => [x * u, y * u]), t = l + p, y = h * u + 16;
const s = polygone(P, { fond: C.bleu, f: 0.25, w: 2.4 }) + L(l * u, haut * u, l * u, bas * u, { c: C.gris, d: '5 4', w: 1.6 }) + L(0, haut * u, 0, bas * u, { c: C.gris, d: '5 4', w: 1.6 }) + L(l * u, -8, t * u, -8, { c: C.rouge, w: 2.4 }) + T((l + p / 2) * u, -15, `${p} cm`, { c: C.rouge }) + L(0, y, t * u, y, { c: C.gris, w: 1.6 }) + L(0, y - 5, 0, y + 5, { c: C.gris, w: 1.6 }) + L(t * u, y - 5, t * u, y + 5, { c: C.gris, w: 1.6 }) + T(t * u / 2, y + 18, `${t} cm`) + T(-8, h * u / 2 + 5, `${h} cm`, { a: 'end' });
return exo({
title: 'Défi : un morceau manque, un morceau dépasse', skill: 'Comparer des aires par découpage et recollement',
statement: `Dans un rectangle, on a creusé ${M[0]} à gauche. À droite, un ${M[1]} identique dépasse.${fig(`Rectangle de ${h} cm de haut. À gauche, ${M[0]} de ${p} cm de profondeur est creusé dans le rectangle. À droite, un ${M[1]} identique dépasse de ${p} cm. La longueur totale, du bord gauche du rectangle jusqu'au bout du morceau qui dépasse, est ${t} cm.`, s)}Le rectangle a une hauteur de $${h}$ cm. La longueur totale est $${t}$ cm, et le morceau de droite dépasse de $${p}$ cm. Quelle est l'aire de la figure bleue, en cm² ?`, answer: String(l * h),
hint1: 'Et si on découpait le morceau qui dépasse ? Où pourrait-on le recoller ?', hint2: `Une fois le morceau recollé dans le creux, on obtient un rectangle. Sa longueur n'est pas $${t}$ cm.`,
solution: `On découpe le morceau qui dépasse, et on le recolle dans le creux : il le remplit exactement. L'aire n'a pas changé.\n\nOn obtient un rectangle de longueur $${t} - ${p} = ${l}$ cm et de hauteur $${h}$ cm.\n\n$${l} \\times ${h} = ${l * h}$ : l'aire de la figure est $${l * h}$ cm².`,
fautes: [{ a: t * h, m: 'Tu as pris la longueur totale. Une fois le morceau recollé dans le creux, le rectangle est-il aussi long ?' }, { a: (l - p) * h, m: 'Tu as enlevé la largeur du morceau deux fois. Le morceau qui dépasse va remplir le creux.' }, { a: 2 * (t + h), m: TOUR }, { a: t + h, m: PLUS }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M2"] = "19e2f1";
