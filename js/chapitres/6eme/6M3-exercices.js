// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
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
const IDS6 = ['6M3'];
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
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6M3() {
const a = rnd(4, 9), b = rnd(3, 5), c = rnd(3, 5), V = a * b * c, f = pick([1, 2, 3]), k = pick([10, 1000]);
const P = f === 1 ? a + b : a * b, W = f === 2 ? P + c : P * c;
return {
type: 'relations', sujet: 'volume et contenance', intro: `**Pour aller plus loin.** Un aquarium a la forme d'un pavé droit de $${a}$ dm sur $${b}$ dm, et de $${c}$ dm de haut. ${nom()} cherche sa contenance en litres.`, fausse: f,
lignes: [{ t: `Sur le fond, on peut poser $${a} ${f === 1 ? '+' : '\\times'} ${b} = ${P}$ cubes de $1$ dm d'arête.`, c: `${P} = ${a}*${b}` }, { t: `Il y a $${c}$ couches, donc le volume est $${P} ${f === 2 ? '+' : '\\times'} ${c} = ${W}$ dm³.`, c: `${W} = ${P}*${c}` }, { t: `$1$ dm³ $= ${f === 3 ? (k === 10 ? '10' : '1\\,000') : 1}$ L, donc la contenance est $${String(f === 3 ? W * k : W).replace(/(\d)(?=(\d{3})+$)/g, '$1\\,')}$ L.`, c: `${f === 3 ? W * k : W} = ${W}` }],
pourquoi: [`Sur le fond, il y a $${b}$ rangées de $${a}$ cubes : on multiplie, on n'additionne pas.`, `Chaque couche contient $${a * b}$ cubes, et il y a $${c}$ couches : on multiplie.`, 'Un cube de $1$ dm d\'arête contient exactement **un** litre : $1$ dm³ $= 1$ L.'][f - 1],
correction: `$${a} \\times ${b} \\times ${c} = ${V}$, donc le volume est $${V}$ dm³ et la contenance $${V}$ L.`,
demande: 'Quelle est la contenance, en litres ?', reponse: V, cible: `${a}*${b}*${c}`,
indice: 'Refais chaque ligne : les cubes posés sur le fond, puis les couches, puis les litres.', indice2: 'Des rangées identiques se comptent avec une multiplication. Et un cube de $1$ dm d\'arête contient autant qu\'une brique de lait.'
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
const pl = G.atelier.pl;
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const range = (n) => [...Array(n).keys()];
const net = (x) => Math.round(x * 1e6) / 1e6;
const somme = (l) => l.reduce((s, x) => s + x, 0);
const COS = 0.866;
const P3 = (x, y, u) => (i, j, k) => [x + (i - j) * u * COS, y + (i + j) * u / 2 - k * u];
const face = (P, c, f) => polygone(P, { fond: C.fond, f: 1, c: C.encre, w: 1.1 }) + polygone(P, { fond: c, f, c: C.encre, w: 1.1 });
const cubes = (h, x, y, u, couleur = () => C.bleu) => {
const p = P3(x, y, u), haut = (i, j) => (h[i] && h[i][j]) || 0, l = [];
h.forEach((li, i) => li.forEach((n, j) => range(n).forEach((k) => l.push([i, j, k]))));
return l.sort((a, b) => somme(a) - somme(b)).map(([i, j, k]) => {
const c = couleur(i, j, k);
return (haut(i, j) === k + 1 ? face([p(i, j, k + 1), p(i + 1, j, k + 1), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)], c, 0.16) : '')
+ (haut(i + 1, j) <= k ? face([p(i + 1, j, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i + 1, j, k + 1)], c, 0.62) : '')
+ (haut(i, j + 1) <= k ? face([p(i, j + 1, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)], c, 0.38) : '');
}).join('');
};
const plein = (a, b, c) => range(a).map(() => Array(b).fill(c));
const tas = (nx, ny, hm) => { const h = []; range(nx).forEach((i) => { h.push([]); range(ny).forEach((j) => { const m = Math.min(hm, i ? h[i - 1][j] : hm, j ? h[i][j - 1] : hm); h[i].push(i + j ? rnd(0, m) : m); }); }); return h; };
const total = (h) => somme(h.flat());
const visibles = (h) => { const H = (i, j) => (h[i] && h[i][j]) || 0; let n = 0; h.forEach((l, i) => l.forEach((m, j) => range(m).forEach((k) => { if (k === m - 1 || H(i + 1, j) <= k || H(i, j + 1) <= k) n++; }))); return n; };
const auSol = (h) => h.flat().filter((x) => x > 0).length;
const dites = (h) => `Hauteurs des piles, de l'arrière vers l'avant droit : ${h.map((l) => l.join(', ')).join(' ; ')}.`;
const SANS_TROU = 'Il n\'y a aucun trou : sous chaque cube, la pile est remplie jusqu\'à la table.';
const AJOUT = 'Tu as additionné les dimensions. Il faut compter des cubes : ceux d\'une couche, puis multiplier par le nombre de couches.';
const COUCHE = 'C\'est le nombre de cubes d\'une seule couche. Combien y a-t-il de couches ?';
const FACES = 'Tu as compté les petits carrés de toutes les faces. Un même cube peut en montrer deux ou trois, et les cubes de l\'intérieur n\'en montrent aucun.';
const VUS = 'Tu as compté seulement les cubes que l\'on peut voir. Il y en a d\'autres, cachés derrière ou dessous.';
const PILES = 'C\'est le nombre de piles. Certaines piles ont plusieurs cubes : regarde leur hauteur.';
const vus = (a, b, c) => a * b * c - (a - 1) * (b - 1) * (c - 1);
const OBJETS = [['d\'une gomme', 10], ['d\'une balle de ping-pong', 30], ['d\'un œuf de poule', 60], ['d\'un citron', 100], ['d\'une balle de tennis', 150], ['d\'une orange', 250], ['d\'un gros dictionnaire', 2000], ['d\'un ballon de football', 5000], ['d\'une boîte à chaussures', 9000], ['d\'un cartable', 20000], ['d\'une petite valise', 40000], ['d\'un four à micro-ondes', 50000],
['d\'un kiwi', 70], ['d\'un téléphone portable', 80], ['d\'une pomme', 200], ['d\'une canette de boisson', 330], ['d\'un roman de poche', 400], ['d\'une trousse d\'écolier', 800], ['d\'un melon', 1500], ['d\'un ballon de handball', 3000], ['d\'une grosse pastèque', 8000], ['d\'un seau de ménage', 10000], ['d\'une caisse de déménagement', 60000]];
const image = (x) => (x < 4 ? 'plus petit qu\'un dé à jouer' : x < 1000 ? `à peu près ${Math.round(x / 4)} ${pl(Math.round(x / 4), 'dé')} à jouer` : `à peu près ${Math.round(x / 1000)} ${pl(Math.round(x / 1000), 'brique')} de lait`);
const paves = (n) => { const l = []; for (let a = 1; a * a * a <= n; a++) for (let b = a; a * b * b <= n; b++) if (n % (a * b) === 0) l.push([a, b, n / (a * b)]); return l; };
const ordonnes = (n) => { let k = 0; for (let a = 1; a <= n; a++) for (let b = 1; a * b <= n; b++) if (n % (a * b) === 0) k++; return k; };
const MOTIFS = [
{ h: (n) => range(n).map((i) => range(n).map((j) => (i + j === 0 ? n : i * j === 0 ? 1 : 0))), N: (n) => 3 * n - 2, droit: 1, regle: 'on ajoute $3$ cubes à chaque étape : un en haut et un au bout de chaque branche', calcul: (n) => `1 + ${n - 1} \\times 3` },
{ h: (n) => range(n + 1).map((i) => (i < n ? [2, i ? 0 : 1] : [1, 0])), N: (n) => 2 * n + 2, droit: 1, regle: 'on ajoute une pile de $2$ cubes à chaque étape', calcul: (n) => `4 + ${n - 1} \\times 2` },
{ h: (n) => range(n).map((i) => [n - i, n - i]), N: (n) => n * (n + 1), regle: 'chaque étape est un escalier large de $2$ cubes, et sa plus haute marche a autant de cubes que le numéro de l\'étape', calcul: (n) => `${range(n).map((i) => i + 1).join(' + ')} = ${n * (n + 1) / 2}$ cubes par tranche, et $2 \\times ${n * (n + 1) / 2}` },
{ h: (n) => range(n).map((i) => range(n).map((j) => (i + j ? 1 : 2))), N: (n) => n * n + 1, regle: 'chaque étape est une couche carrée avec un cube posé dessus, et le côté du carré a autant de cubes que le numéro de l\'étape', calcul: (n) => `${n} \\times ${n} + 1` }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6M3(q, o) {
if (q.fautes && q._v && q._v.f) return [];
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), titre = q.title.replace(/^Défi : /, '').replace(/’/g, '\'');
const n = (re) => { const m = s.match(re); return m ? m.slice(1).map((x) => +x.replace(/\\,/g, '').replace('{,}', '.')) : []; };
const cm = [...s.matchAll(/(\d+(?:\{,\}\d+)?)\\text\{ (?:cm|m|dm)\}(?!\^)/g)].map((m) => +m[1].replace('{,}', '.'));
const h = [...q.statement.matchAll(/aria-label="[^"]*?Hauteurs des piles[^:"]*: ([\d, ;]+)/g)].map((m) => m[1].split(';').map((l) => l.split(',').map(Number)))[0];
const base = (a, b, c) => (a * b === a + b + c ? [{ a: a * b, m: 'As-tu additionné les dimensions, ou compté une seule couche ? Compte une couche, puis multiplie par le nombre de couches.' }] : [{ a: a * b, m: COUCHE }, { a: a + b + c, m: AJOUT }]);
const pave = (a, b, c) => (a ? [...base(a, b, c), { a: 2 * (a * b + b * c + a * c), m: FACES }, { a: vus(a, b, c), m: VUS }] : []);
const LITRES = 'Tu as bien trouvé le volume en cm³. Il reste à le convertir en litres : un litre, c\'est $1\\,000$ cm³.';
switch (titre) {
case 'Compter des cubes unités': return pave(...n(/: (\d+) cubes dans la longueur, (\d+) dans la largeur et (\d+)/));
case 'Compter des cubes': return pave(...n(/(\d+) cubes en longueur, (\d+) en largeur et (\d+)/));
case 'Remplir un pavé avec des cubes': return pave(...cm);
case 'Compter par couches': {
const [c, k] = n(/contient (\d+) cubes et il y a (\d+) couches/);
return [{ a: c + k, m: 'Tu as additionné les cubes d\'une couche et le nombre de couches. Chaque couche apporte tous ses cubes : c\'est une multiplication.' }];
}
case 'Un grand cube de petits cubes': case 'Volume d\'un grand cube': {
const [c] = n(/(\d+) petits cubes (?:sur|le long de) chaque arête/);
return [...base(c, c, c), ...(c === 6 ? [] : [{ a: 6 * c * c, m: FACES }]), { a: vus(c, c, c), m: VUS }];
}
case 'Le piège du cube':
return [{ a: /9/, m: '$9$ est bien le nombre de petits cubes d\'une couche. Mais combien y a-t-il de couches ?' }, { a: /12|18/, m: 'Compte les petits cubes d\'une couche, puis multiplie par le nombre de couches.' }];
case 'Contenances': case 'Contenances (décimaux)': {
const m = s.match(/\$\$([\d\\,{}]+)\\text\{ (\w+)\} = \\dots\\text\{ (\w+)\}/), V = { L: 1000, dL: 100, cL: 10, mL: 1 };
if (!m) return [];
const x = +m[1].replace(/\\,/g, '').replace('{,}', '.'), f = V[m[2]] / V[m[3]], r = x * f;
return [{ a: o.decimal(x), m: 'Tu as recopié le nombre de départ. Quand l\'unité change, le nombre change aussi.' },
{ a: o.decimal(net(x / f)), m: f > 1 ? 'Tu as divisé au lieu de multiplier. L\'unité d\'arrivée est plus petite : il en faut davantage.' : 'Tu as multiplié au lieu de diviser. L\'unité d\'arrivée est plus grande : il en faut moins.' },
{ a: [10, 100, 1000].flatMap((k) => (f > 1 ? [x * k] : [x / k])).filter((y) => Math.abs(y - r) > 1e-9).map((y) => o.decimal(net(y))), m: `Le sens est bon, mais pas le nombre de rangs. Combien de ${f > 1 ? m[3] : m[2]} y a-t-il dans un ${f > 1 ? m[2] : m[3]} ?` }];
}
case 'Comparer deux volumes': {
const [a, b, c] = n(/pavé A : (\d+) cubes de long, (\d+) de large et (\d+)/), [d, e, f] = n(/pavé B : (\d+) cubes de long, (\d+) de large et (\d+)/);
return [{ a: [a * b * c, d * e * f], m: 'C\'est le volume d\'un seul des deux pavés. On demande de combien un volume dépasse l\'autre.' }, { a: a * b * c + d * e * f, m: 'Tu as additionné les deux volumes. Une différence se trouve avec une soustraction.' }, { a: Math.abs(a * b - d * e) || [], m: 'Tu as comparé une couche de chaque pavé. Compte toutes les couches.' }].filter((x) => String(x.a) !== '');
}
case 'Volume d\'un assemblage de cubes': case 'Volume d\'un grand assemblage': case 'Volume d\'un assemblage':
return h ? [...(visibles(h) === auSol(h) ? [{ a: auSol(h), m: 'As-tu compté les piles, ou seulement les cubes visibles ? Une pile de plusieurs cubes en cache quelques-uns.' }] : [{ a: visibles(h), m: VUS }, { a: auSol(h), m: PILES }]), { a: h.length * h[0].length * h[0][0], m: 'Tu as compté un pavé complet. Ici, les piles n\'ont pas toutes la même hauteur.' }] : [];
case 'Comparer deux assemblages':
return [{ a: /comparer/, m: 'On peut toujours comparer : les deux assemblages sont formés des mêmes petits cubes. Il faut les compter.' }, { a: /./, m: 'Le solide le plus haut, ou le plus étalé, n\'a pas toujours le plus grand volume. Compte les cubes, pile par pile.' }];
case 'Choisir une unité adaptée': {
const taille = 'Relis ce que l\'on mesure ici.';
return [{ a: /^\\text\{cm\}$/, m: `Le centimètre mesure une longueur. ${taille}` }, { a: /cm\}\^2/, m: `Le centimètre carré mesure une aire, c'est-à-dire une surface. ${taille}` }, { a: /cm\}\^3/, m: `Le centimètre cube mesure un volume. ${taille}` },
{ a: /^\\text\{L\}$/, m: 'Le litre mesure une contenance, comme celle d\'une brique de lait. Est-ce adapté ici ?' }, { a: /mL/, m: 'Un millilitre, c\'est à peine une vingtaine de gouttes d\'eau. L\'objet est bien plus grand.' }];
}
case 'Pour aller plus loin : contenance d\'une boîte en litres': case 'Pour aller plus loin : contenance d\'un aquarium': case 'Pour aller plus loin : contenance d\'une boîte': {
const [a, b, c] = cm, V = a * b * c;
return [{ a: o.decimal(V), m: LITRES }, { a: [o.decimal(net(V / 100)), o.decimal(net(V / 10))], m: 'Le volume en cm³ est juste, mais pas la conversion. Combien de cm³ y a-t-il dans un litre ? Pense à un cube de $1$ dm d\'arête.' }, { a: a + b + c, m: AJOUT }, { a: o.decimal(net(a * b / 1000)), m: COUCHE }];
}
case 'Même nombre de cubes, autre forme': {
const [a, b, c] = n(/: (\d+) cubes de long, (\d+) de large et (\d+) de haut/), [d, e] = n(/compte (\d+) cubes de long et (\d+)/);
return [{ a: a * b * c, m: 'C\'est le nombre total de cubes. Il reste à chercher combien de couches on peut faire avec.' }, { a: d * e, m: 'C\'est le nombre de cubes d\'une couche du nouveau pavé. On demande le nombre de couches.' }, { a: c === d * e ? [] : c, m: 'C\'est la hauteur du premier pavé. Les couches du nouveau pavé n\'ont pas le même nombre de cubes : la hauteur change.' }];
}
case 'Compléter pour obtenir un pavé': {
const [c, k] = n(/plein de (\d+) couches, chaque couche contenant (\d+)/), r = Number(q.answer);
if (h && visibles(h) === r) return [{ a: c * k, m: 'C\'est le nombre de cubes du pavé complet. Certains sont déjà posés.' }, { a: c * k - r, m: 'On demande les cubes qui manquent. Pour compter ceux qui sont déjà posés, as-tu pensé aux cubes cachés ?' }];
return [{ a: c * k, m: 'C\'est le nombre de cubes du pavé complet. Certains sont déjà posés.' }, { a: c * k - r, m: 'C\'est le nombre de cubes déjà posés. On demande ceux qui manquent.' }].concat(h ? [{ a: c * k - visibles(h), m: 'Tu as retiré seulement les cubes visibles. Des cubes cachés sont déjà posés, eux aussi.' }] : []);
}
case 'Retrouver le nombre de couches': {
const [V, a, b] = n(/formé de \$([\d\\,]+)\$ cubes[\s\S]*?compte (\d+) cubes de long et (\d+)/);
return [{ a: a * b, m: 'C\'est le nombre de cubes d\'une couche. Combien de fois faut-il le prendre pour atteindre le total ?' }, { a: [V / a, V / b], m: 'Tu as divisé par une seule dimension. Une couche entière contient (longueur) $\\times$ (largeur) cubes.' }, { a: V - a * b, m: 'Tu as retiré une seule couche. Cherche combien de couches entières sont contenues dans le total.' }];
}
case 'Les cubes d\'un escalier': case 'L\'escalier de cubes': {
const [m] = n(/(\d+) marches/), [p] = n(/(?:large de|largeur de) (\d+) cubes/), S = m * (m + 1) / 2;
return [...(S === m * p ? [{ a: S, m: 'Compte tous les cubes d\'une tranche, avec ceux qui sont sous les marches. Multiplie ensuite par le nombre de tranches.' }] : [{ a: S, m: 'C\'est le nombre de cubes d\'une seule tranche de l\'escalier. Il est plus large que cela.' }, { a: m * p, m: 'Tu as compté un cube par marche dans chaque tranche. Une marche haute a d\'autres cubes dessous.' }]), { a: m * m * p, m: 'Tu as compté un pavé plein. Les piles d\'un escalier n\'ont pas toutes la même hauteur.' }];
}
case 'Retrouver l\'arête d\'un grand cube': {
const [V] = n(/formé de \$([\d\\,]+)\$/), r = Number(q.answer);
return [{ a: o.decimal(net(V / 3), 2), m: 'Tu as divisé par $3$. On cherche un nombre qui, multiplié par lui-même puis encore par lui-même, donne le total.' }, { a: r * r, m: 'C\'est le nombre de petits cubes d\'une couche. On demande combien il y en a sur une arête.' }, { a: [V / 12, V / 6].map((x) => o.decimal(net(x), 2)), m: 'Diviser par le nombre d\'arêtes ou de faces ne marche pas. Essaie plutôt des nombres entiers.' }].slice(0, r === 6 || r === 12 ? 2 : 3);
}
case 'Trouver l\'erreur : volume et contenance': case 'Corriger l\'erreur : volume et contenance': {
if (/^Trouver/.test(titre)) return [{ a: ['1', '2', '3'].filter((x) => x !== q.answer), m: 'Le calcul de cette ligne est juste, si l\'on part de ce qui est écrit au-dessus. Contrôle les autres lignes de la même façon.' }];
const [a, b, c] = [...s.matchAll(/\$(\d+)\$ dm/g)].map((m) => +m[1]), f = n(/contenance est \$([\d\\,]+)\$ L/)[0];
return [{ a: f, m: 'C\'est le résultat du travail faux. Reprends les lignes une par une.' }, ...base(a, b, c), ...(f === a * b * c * 1000 ? [] : [{ a: a * b * c * 1000, m: 'Il y a $1\\,000$ cm³ dans un litre, mais ici le volume est en dm³ : combien de litres dans un dm³ ?' }])];
}
case 'Assemblage de cubes incomplet': {
const [a, b, c, r] = n(/pavé de (\d+) cubes de long, (\d+) cubes de large et (\d+) cubes de haut[\s\S]*?retire (\d+) cubes/);
return [{ a: a * b * c, m: 'C\'est le volume du pavé avant de retirer des cubes. Relis la fin de l\'énoncé.' }, { a: a * b - r, m: 'C\'est ce qui reste sur la couche du dessus. Les autres couches comptent aussi.' }, { a: a * b * c - r * c, m: 'Tu as retiré des cubes à toutes les couches. Ils sont retirés de la couche du dessus seulement.' }, { a: a * b * c + r, m: 'Tu as ajouté les cubes au lieu de les retirer.' }].filter((x) => x.a > 0);
}
case 'Volume d\'un assemblage de deux blocs': {
const [a, b, c] = n(/en bas, un pavé de (\d+) cubes? de long, (\d+) de large et (\d+)/), [d, e, f] = n(/au-dessus, un pavé de (\d+) cubes? de long, (\d+) de large et (\d+)/);
return [{ a: [a * b * c, d * e * f], m: 'C\'est le volume d\'un seul des deux pavés. Le solide est formé des deux.' }, { a: a * b * (c + f), m: 'Tu as compté un seul grand pavé. Celui du dessus est plus court : il se calcule à part.' }, { a: a * b * c * d * e * f, m: 'Tu as multiplié les deux volumes. Les deux pavés sont réunis : on additionne leurs cubes.' }];
}
case 'Retirer des colonnes de cubes': {
const [a, b, c, r] = n(/: (\d+) cubes de long, (\d+) de large et (\d+) de haut\. On retire (\d+)/);
return [{ a: a * b * c, m: 'C\'est le volume du pavé complet. Il reste à retirer les colonnes.' }, { a: a * b * c - r, m: 'Tu as retiré un seul cube par colonne. Une colonne va du haut du pavé jusqu\'au sol.' }, { a: r * c, m: 'C\'est le nombre de cubes retirés. On demande ce qui reste.' }, { a: a * b - r, m: 'C\'est ce qui reste sur une seule couche. Le pavé en a plusieurs.' }];
}
case 'Comparer un assemblage et un pavé': {
const [a, b, c] = n(/mesure (\d+) cubes de long, (\d+) de large et (\d+)/), V = a * b * c, A = V - Number(q.answer);
return [{ a: V, m: 'C\'est le volume du pavé seul. On demande de combien il dépasse celui de l\'assemblage.' }, { a: A, m: 'C\'est le volume de l\'assemblage seul. Compare-le à celui du pavé.' }, { a: V + A, m: 'Tu as additionné les deux volumes. « De combien dépasse » se trouve avec une soustraction.' }].concat(h ? [{ a: V - visibles(h), m: 'Dans l\'assemblage, tu as compté seulement les cubes visibles. Il y en a d\'autres dessous.' }] : []);
}
case 'Pour aller plus loin : remplir des verres': {
const [a, b, c] = cm, [v] = n(/verres de \$(\d+)\\text\{ cL/), V = a * b * c;
return [{ a: V, m: 'C\'est le volume du récipient en cm³. Il reste à le partager en verres.' }, { a: V / 10, m: 'C\'est la contenance du récipient en centilitres. Combien de verres cela fait-il ?' }, { a: o.decimal(net(V / v)), m: 'Tu as divisé des millilitres par des centilitres. Les deux nombres doivent être dans la même unité.' }, { a: [o.decimal(net(V / 100 / v)), o.decimal(net(V / 1000 / v))], m: 'Vérifie ta conversion : dans un centilitre, il y a $10$ millilitres.' }];
}
case 'Pour aller plus loin : volume d\'un pavé (décimaux)': {
const [a, b, c] = cm;
return [{ a: o.decimal(net(a + b + c)), m: 'Tu as additionné les trois dimensions. Le volume d\'un pavé s\'obtient en les multipliant.' }, { a: [a * b, a * c, b * c].map((x) => o.decimal(net(x))), m: 'Tu as multiplié deux dimensions : c\'est l\'aire d\'une face. Il manque la troisième.' }, { a: o.decimal(net(2 * (a * b + b * c + a * c))), m: 'C\'est l\'aire de toutes les faces, en m². Un volume se calcule avec un seul produit de trois nombres.' }];
}
case 'Un empilement de couches carrées': {
const [c, e] = n(/carré de (\d+) cubes de côté[\s\S]*?Il y a (\d+) couches/), cotes = range(e).map((k) => c - k);
return [{ a: c * c, m: 'C\'est le nombre de cubes de la couche du bas. Compte aussi les couches posées dessus.' }, { a: c * c * e, m: 'Tu as compté des couches toutes identiques. Ici, chaque couche est plus petite que celle du dessous.' }, { a: somme(cotes), m: 'Tu as additionné les côtés des carrés. Une couche carrée contient (côté) $\\times$ (côté) cubes.' }, { a: 4 * somme(cotes), m: 'Tu as calculé le tour des carrés. Une couche carrée contient (côté) $\\times$ (côté) cubes.' }];
}
case 'Ranger des cubes dans une boîte': {
const [a, b, c, u] = cm;
return [{ a: a * b * c, m: 'C\'est le volume de la boîte, donc le nombre de cubes de $1$ cm d\'arête. Les cubes à ranger sont plus gros.' }, { a: [o.decimal(net(a * b * c / u), 2), o.decimal(net(a * b * c / u / u), 2)], m: 'Un gros cube prend de la place dans les trois directions. Cherche combien tiennent en longueur, en largeur, puis en hauteur.' }, ...base(a / u, b / u, c / u)];
}
case 'Remplir une cuve': {
const [a, b, c] = cm, [d] = n(/débite (\d+) litres/), V = a * b * c;
return [{ a: V, m: 'C\'est la contenance de la cuve en litres. Combien de minutes faut-il au robinet pour la fournir ?' }, { a: V * d, m: 'Tu as multiplié. Chaque minute apporte la même quantité : cherche combien de fois elle est contenue dans la cuve.' }, { a: o.decimal(net(a * b / d), 2), m: COUCHE }];
}
case 'Remplir un bac': {
const [a, b, c] = cm, V = a * b * c / 1000;
return [{ a: V, m: 'C\'est la contenance du bac en litres. Combien de seaux cela fait-il ?' }, { a: V * 1000, m: LITRES }, { a: V * 200, m: 'Tu as divisé des cm³ par des litres. Convertis d\'abord le volume en litres.' }];
}
case 'Agrandir un cube': {
const [a] = n(/avec (\d+) petits cubes sur chaque arête/), k = /le double/.test(s) ? 2 : 3, V = a * a * a, fois = /multiplié/.test(s);
return fois ? [{ a: k, m: 'Tu as pensé seulement à l\'arête. Le cube grandit en longueur, en largeur et en hauteur.' }, { a: k * k, m: 'Tu as tenu compte de deux directions. Un cube grandit aussi en hauteur.' }, { a: V * k * k * k, m: 'C\'est le volume du second cube. Combien de fois celui du premier contient-il ?' }]
: [{ a: k * V, m: 'Tu as multiplié le volume comme l\'arête. Compte plutôt les petits cubes du second cube, couche par couche.' }, { a: k * k * V, m: 'Tu as tenu compte de deux directions. Un cube grandit aussi en hauteur.' }, { a: V, m: 'C\'est le volume du premier cube. On demande celui du second.' }, { a: k * a * k * a, m: 'C\'est une seule couche du second cube. Combien en a-t-il ?' }];
}
case 'Retrouver le nombre de marches': {
const [t] = n(/utilisé (\d+) cubes/);
return [{ a: t, m: 'C\'est le nombre de cubes. On demande le nombre de colonnes, qui ont $1$, $2$, $3$ cubes, et ainsi de suite.' }, { a: o.decimal(t / 2), m: 'Diviser par $2$ ne suffit pas : les colonnes n\'ont pas toutes la même hauteur. Additionne-les une à une.' }];
}
case 'Un grand cube peint': {
const [c] = n(/avec (\d+) petits cubes sur chaque arête/), k = c - 2;
if (/deux faces/.test(s)) return [{ a: 12 * c, m: 'Tu as compté tous les cubes des arêtes. Ceux des sommets ont trois faces peintes, et chacun est sur trois arêtes.' }, { a: 12 * (c - 1), m: 'Une arête a deux extrémités : ce sont deux sommets, et leurs cubes ont trois faces peintes.' }, { a: 8, m: 'C\'est le nombre de sommets. Les petits cubes des sommets ont trois faces peintes.' }, { a: k, m: 'C\'est ce qu\'on trouve sur une seule arête. Combien d\'arêtes un cube a-t-il ?' }, { a: 6 * k * k, m: 'Ces petits cubes ont une seule face peinte : ils sont au milieu des faces.' }];
if (/une face/.test(s) && !/aucune/.test(s)) return [{ a: 6 * c * c, m: 'Tu as compté toute la face. Les petits cubes du bord ont deux ou trois faces peintes.' }, { a: k * k, m: 'C\'est ce qu\'on trouve sur une seule face du grand cube. Combien de faces a-t-il ?' }, { a: 12 * k, m: 'Ces petits cubes sont sur les arêtes : ils ont deux faces peintes.' }, { a: 6 * (c - 1) * (c - 1), m: 'Sur une face, il faut retirer les petits cubes des deux côtés, à gauche et à droite, en haut et en bas.' }];
return [{ a: c * c * c, m: 'C\'est le nombre total de petits cubes. Ceux du dehors ont été peints.' }, { a: (c - 1) * (c - 1) * (c - 1), m: 'Dans chaque direction, il faut retirer un petit cube à chaque bout, donc aux deux bouts.' }, { a: 6 * k * k, m: 'Ces petits cubes sont au milieu des faces : ils ont une face peinte.' }, { a: k * k, m: COUCHE }];
}
case 'Percer un grand cube': {
const [c] = n(/avec (\d+) petits cubes sur chaque arête/), t = /trois tunnels/.test(s) ? 3 : /deux tunnels/.test(s) ? 2 : 1, N = c * c * c, R = t * c - t + 1;
return [{ a: N, m: 'C\'est le nombre de petits cubes avant de percer. Relis la question.' }, { a: R, m: 'C\'est le nombre de petits cubes retirés. On demande ce qui reste.' }].concat(t > 1 ? [{ a: N - t * c, m: 'Les tunnels se croisent au centre : tu as retiré plusieurs fois le petit cube central.' }] : [], [{ a: N - 1, m: 'Un tunnel ne retire pas un seul petit cube : il traverse le grand cube d\'une face à l\'autre.' }]);
}
case 'Plonger un cube dans l\'eau': {
const [a, b, c] = cm;
return [{ a: c, m: 'C\'est l\'arête du cube. L\'eau déplacée s\'étale sur tout le fond de l\'aquarium : elle monte bien moins.' }, { a: c * c * c, m: 'C\'est le volume du cube. Il reste à chercher la hauteur d\'eau que cela fait sur le fond de l\'aquarium.' }, { a: [o.decimal(net(c * c * c / a), 2), o.decimal(net(c * c * c / b), 2)], m: 'Tu as divisé par une seule dimension du fond. Il faut diviser par l\'aire du fond.' }, { a: [o.decimal(net(a * b / (c * c * c)), 2)], m: 'Ta division est à l\'envers : on partage le volume du cube sur toute l\'aire du fond.' }];
}
case 'Hauteur d\'eau dans un aquarium': {
const [a, b] = cm, [v] = n(/verse \$([\d\\,{}]+)\\text\{ L\}/), V = v * 1000;
return [{ a: [o.decimal(net(V / a), 2), o.decimal(net(V / b), 2)], m: 'Tu as divisé par une seule dimension du fond. Il faut diviser par l\'aire du fond.' }, { a: a * b, m: 'C\'est l\'aire du fond. Combien de couches de $1$ cm l\'eau forme-t-elle au-dessus ?' }, { a: V, m: 'C\'est le volume d\'eau en cm³. Il reste à le répartir sur le fond.' }, { a: [o.decimal(net(V / 10 / a / b), 2), o.decimal(net(V / 100 / a / b), 3)], m: 'Vérifie ta conversion : dans un litre, il y a $1\\,000$ cm³.' }];
}
default: return [];
}
},
familles_6M3() {
return {
1: [
() => {
const vusBas = (h) => { const H = (i, j) => (h[i] && h[i][j]) || 0; let n = 0; h.forEach((l, i) => l.forEach((m, j) => { if (m && (m === 1 || !H(i + 1, j) || !H(i, j + 1))) n++; })); return n; };
const h = cherche(() => tas(3, rnd(2, 3), 3), (x) => x[0][0] > 1 && x[2][0] > 0 && x[0][x[0].length - 1] > 0 && vusBas(x) < auSol(x) && total(x) - auSol(x) !== auSol(x)), n = auSol(h);
return exo({
title: 'Les cubes posés sur la table', skill: 'Imaginer les cubes cachés d\'un assemblage',
statement: `Cet assemblage de cubes est posé sur une table.${fig(`Assemblage de cubes identiques. ${dites(h)}`, cubes(h, 0, 0, 28))}${SANS_TROU}\n\nCombien de cubes **touchent la table** ?`, answer: String(n),
hint1: 'Chaque pile a un seul cube posé sur la table, même si on ne le voit pas.', hint2: 'Regarde les faces du dessus, les plus claires : il y en a une par pile.',
solution: `Chaque pile a un seul cube qui touche la table. On compte donc les piles, en regardant leurs faces du dessus.\n\nIl y a $${n}$ piles : $${n}$ cubes touchent la table. ${vusBas(h) === n - 1 ? 'L\'un d\'eux est caché' : `$${n - vusBas(h)}$ d'entre eux sont cachés`}.`,
fautes: [{ a: vusBas(h), m: 'Tu as compté les cubes du bas que l\'on voit. D\'autres, cachés en bas des piles, touchent la table eux aussi.' }, { a: total(h), m: 'Tu as compté tous les cubes de l\'assemblage. Ceux des étages du haut ne touchent pas la table.' }, { a: visibles(h), m: 'Ce nombre est celui de tous les cubes visibles. On demande seulement ceux qui touchent la table, visibles ou non.' }]
});
},
() => {
const [a, b, c] = cherche(() => [rnd(3, 6), rnd(2, 4), rnd(2, 5)], ([x, y, z]) => x !== y && y !== z && x !== z && ![x * y, y * z, x * z].includes(x + y + z)), k = pick([0, 1, 2, 3]);
const X = [`$${a} \\times ${b} \\times ${c}$`, `$${a} \\times ${b}$`, `$${b} \\times ${c}$`, `$${a} \\times ${c}$`, `$${a} + ${b} + ${c}$`];
const quoi = ['le pavé entier', 'la couche du dessus', 'la tranche verticale au bout du pavé, à droite', 'la tranche verticale de devant, à gauche'][k];
const dans = [() => true, (i, j, z) => z === c - 1, (i) => i === a - 1, (i, j) => j === b - 1][k];
const M = ['Ce calcul compte tous les cubes du pavé. Seule une partie est coloriée en orange.', 'Ce calcul compte les cubes d\'une couche horizontale. Regarde bien la partie orange.', 'Ce calcul compte les cubes de la tranche verticale au bout du pavé, à droite. Regarde bien la partie orange.', 'Ce calcul compte les cubes de la tranche verticale de devant, à gauche. Regarde bien la partie orange.', 'Additionner les dimensions ne compte pas les cubes. Des rangées identiques se comptent avec une multiplication.'];
const faux = [X[4], ...melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => X[i])].map((t) => [t, M[X.indexOf(t)]]);
return qcm({
title: 'Un calcul pour la partie orange', skill: 'Relier un calcul à un pavé formé de cubes',
statement: `Ce pavé est formé de cubes identiques. La partie orange est ${quoi}.${fig(`Pavé plein formé de cubes : ${a} cubes de long, ${b} de large et ${c} de haut. En orange : ${quoi}.`, cubes(plein(a, b, c), 0, 0, 22, (i, j, z) => (dans(i, j, z) ? C.orange : C.bleu)))}Quel calcul donne le nombre de cubes de la partie orange ?`,
bon: X[k], faux,
hint1: 'Compte les cubes d\'une rangée de la partie orange, puis le nombre de rangées.', hint2: k ? 'La partie orange n\'a qu\'un cube d\'épaisseur : deux dimensions suffisent.' : 'La partie orange a plusieurs couches : compte une couche, puis multiplie.',
solution: [`Une couche contient $${a} \\times ${b} = ${a * b}$ cubes. Il y a $${c}$ couches.\n\nLe calcul est $${a} \\times ${b} \\times ${c}$ : la partie orange contient $${a * b * c}$ cubes.`, `La couche du dessus est formée de $${b}$ rangées de $${a}$ cubes.\n\nLe calcul est $${a} \\times ${b}$ : la partie orange contient $${a * b}$ cubes.`, `Cette tranche a $${b}$ cubes de large et $${c}$ cubes de haut.\n\nLe calcul est $${b} \\times ${c}$ : la partie orange contient $${b * c}$ cubes.`, `Cette tranche a $${a}$ cubes de long et $${c}$ cubes de haut.\n\nLe calcul est $${a} \\times ${c}$ : la partie orange contient $${a * c}$ cubes.`][k]
});
},
() => {
const [nom, v] = pick(OBJETS), autres = melange([v / 100, v / 10, v * 10, v * 100].filter((x) => x >= 1 && x <= 1e6));
return qcm({
title: 'Un volume plausible', skill: 'Estimer un volume en centimètres cubes',
statement: `Quel peut être le volume ${nom} ?\n\n*Repères : un dé à jouer a un volume d'environ $4$ cm³, une brique de lait d'environ $1\\,000$ cm³.*`,
bon: `$${nb(v)}$ cm³`, faux: autres.map((x) => [`$${nb(x)}$ cm³`, `C'est ${image(x)} : ${x > v ? 'bien trop grand' : 'bien trop petit'} pour cet objet.`]),
hint1: 'Compare l\'objet à une brique de lait : est-il plus petit, plus grand, beaucoup plus grand ?', hint2: 'Pour chaque choix, cherche combien de dés à jouer, ou combien de briques de lait, cela représente.',
solution: `$${nb(v)}$ cm³, c'est ${image(v)}. C'est possible pour cet objet.\n\nLes autres volumes sont au moins dix fois trop petits ou dix fois trop grands.`
});
}
],
2: [
() => {
const [a, b, c] = cherche(() => [rnd(3, 6), rnd(2, 5), rnd(2, 5)], ([x, y, z]) => x * y * z >= 18 && x * y - x - y + 1 !== x + y + z - 2), pose = a + b + c - 2, V = a * b * c, u = 24, p = P3(0, 0, u);
const h = range(a).map((i) => range(b).map((j) => (i + j === 0 ? c : i * j === 0 ? 1 : 0))), tirets = { c: C.gris, w: 1.6, d: '5 4' };
const boite = ligne([p(0, b, 0), p(a, b, 0), p(a, 0, 0)], tirets) + ligne([p(0, b, c), p(0, 0, c), p(a, 0, c)], tirets) + ligne([p(0, b, c), p(a, b, c), p(a, 0, c)], tirets) + [[0, b], [a, b], [a, 0]].map(([i, j]) => ligne([p(i, j, 0), p(i, j, c)], tirets)).join('');
return exo({
title: 'La boîte à finir de remplir', skill: 'Compter les cubes qui remplissent un pavé',
statement: `On remplit une boîte transparente avec des cubes identiques. On a déjà posé des cubes le long de trois arêtes de la boîte.${fig(`Boîte en forme de pavé, dessinée en pointillés. Des cubes sont posés le long de trois arêtes qui partent d'un même coin : ${a} cubes dans la longueur, ${b} dans la largeur et ${c} dans la hauteur. Le cube du coin est commun aux trois.`, cubes(h, 0, 0, u) + boite)}Combien de cubes faut-il **encore ajouter** pour remplir la boîte ?`, answer: String(V - pose),
hint1: 'Compte d\'abord les cubes de la boîte pleine : une couche, puis le nombre de couches.', hint2: `Une couche a $${b}$ rangées de $${a}$ cubes, et il y a $${c}$ couches. Pense ensuite aux cubes déjà posés.`,
solution: `Boîte pleine : une couche contient $${a} \\times ${b} = ${a * b}$ cubes. Avec $${c}$ couches : $${a * b} \\times ${c} = ${V}$ cubes.\n\nCubes déjà posés : $${a} + ${b - 1} + ${c - 1} = ${pose}$, car le cube du coin ne se compte qu'une fois.\n\n$${V} - ${pose} = ${V - pose}$ : il faut encore ajouter $${V - pose}$ cubes.`,
fautes: [{ a: V, m: 'C\'est le nombre de cubes de la boîte pleine. Certains sont déjà posés.' }, { a: V - a - b - c, m: 'Le cube du coin appartient aux trois arêtes : tu l\'as compté trois fois.' }, { a: pose, m: 'C\'est le nombre de cubes déjà posés. On demande ceux qui manquent.' }, { a: a * b - a - b + 1, m: 'Tu as complété seulement la couche du bas. La boîte a plusieurs couches.' }]
});
},
() => {
const k = pick([0, 0, 2, 3]), [l, c] = [rnd(2, 3), rnd(3, 4)], compte = (H, f) => H.flat().filter(f).length;
const H = cherche(() => range(l).map(() => range(c).map(() => rnd(0, 4))), (x) => compte(x, (v) => v === 0) <= 2 && compte(x, (v) => v > 3) > 0 && (!k || (compte(x, (v) => v === k) > 0 && compte(x, (v) => v === k) !== compte(x, (v) => v > k) && compte(x, (v) => v >= k) < compte(x, (v) => v > 0))));
const u = 44, n = k ? compte(H, (v) => v >= k) : total(H), nom = { 2: 'deuxième', 3: 'troisième' }[k];
const dessin = H.map((li, i) => li.map((v, j) => rect(j * u, i * u, u, u, { fond: v ? C.bleu : undefined, f: 0.06 + 0.08 * v, w: 1.5 }) + T(j * u + u / 2, i * u + u / 2 + 6, v, { t: 17, g: 700 })).join('')).join('');
return exo({
title: 'Le plan des piles', skill: 'Passer d\'un plan à un assemblage de cubes',
statement: `Voici le plan d'un assemblage de cubes de $1$ cm d'arête, vu de dessus. Dans chaque case, on a écrit le nombre de cubes empilés.${fig(`Plan vu de dessus, ${l} rangées de ${c} cases. ${H.map((li, i) => `Rangée ${i + 1} : ${li.join(', ')}`).join('. ')}.`, dessin)}${k ? `L'étage du bas est le premier étage. Combien de cubes y a-t-il au **${nom} étage** ?` : 'Quel est le **volume** de l\'assemblage, en cm³ ?'}`, answer: String(n),
hint1: k ? 'Quelles piles sont assez hautes pour arriver à cet étage ?' : 'Chaque nombre est la hauteur d\'une pile : combien de cubes cette pile contient-elle ?', hint2: k ? `Une pile arrive au ${nom} étage si elle a au moins $${k}$ cubes. Une pile plus haute y a un cube, elle aussi.` : 'Additionne les cubes de toutes les piles, rangée par rangée.',
solution: k ? `Une pile a un cube au ${nom} étage si elle contient au moins $${k}$ cubes.\n\nOn compte les cases où le nombre est $${range(5 - k).map((i) => k + i).join('$ ou $')}$ : il y en a $${n}$.\n\nIl y a donc $${n}$ cubes au ${nom} étage.` : `On additionne les cubes des piles, rangée par rangée :\n${H.map((li, i) => `• rangée ${i + 1} : $${li.filter((v) => v).join(' + ')}${li.filter((v) => v).length > 1 ? ` = ${somme(li)}` : ''}$`).join('\n')}\n\n$${H.map(somme).join(' + ')} = ${n}$. Le volume de l'assemblage est $${n}$ cm³.`,
fautes: k ? [{ a: compte(H, (v) => v === k), m: `Tu as compté les piles qui ont exactement ${k} cubes. Une pile plus haute a aussi un cube à cet étage.` }, { a: total(H), m: 'C\'est le nombre de cubes de tout l\'assemblage. On demande un seul étage.' }, { a: compte(H, (v) => v > 0), m: 'C\'est le nombre de piles, donc de cubes à l\'étage du bas. Toutes les piles ne montent pas aussi haut.' }, { a: compte(H, (v) => v > k), m: 'Tu as compté les piles qui dépassent cet étage. Celles qui s\'arrêtent juste à cet étage y ont aussi un cube.' }]
: [{ a: compte(H, (v) => v > 0), m: 'Tu as compté les piles. Chaque pile contient autant de cubes que le nombre écrit dans sa case.' }, { a: l * c * 4, m: 'Tu as compté un pavé complet. Les piles n\'ont pas toutes la même hauteur.' }]
});
},
() => {
const V = pick([24, 30, 36, 40, 48, 60, 64, 64]), formes = [
([a, b, c]) => `Un pavé de $${a}$ cubes de long, $${b}$ de large et $${c}$ de haut.`,
([a, b, c]) => `Un pavé formé de $${c}$ couches de $${a * b}$ cubes.`,
([a, b, c]) => `Un pavé dont chaque couche a $${b}$ rangées de $${a}$ cubes, avec $${c}$ couches.`];
const justes = paves(V).filter(([a, , c]) => a > 1 && a < c).map(([a, b, c]) => melange([a, b, c]));
const S = cherche(() => [rnd(3, 9), rnd(2, 9), rnd(2, 9)], ([a, b, c]) => a * b * c !== V && 2 * a * b * c > V && a * b * c < 2 * V && a >= b);
const P = (d, v, i) => ({ t: formes[i % 3](d), v, p: `$${i % 3 === 1 ? `${d[2]} \\times ${d[0] * d[1]}` : d.join(' \\times ')} = ${d[0] * d[1] * d[2]}$ cubes.` });
const rate = cherche(() => { const d = pick(justes).slice(), i = rnd(0, 2); d[i] += pick([-1, 1]); return d; }, (d) => Math.min(...d) > 1 && d[0] * d[1] * d[2] !== V);
const e = V < 30 ? 3 : V < 40 ? pick([3, 4]) : 4, i0 = rnd(0, 2), nj = justes.length > 1 && V < 64 ? rnd(1, 2) : 1;
const vrais = melange(justes).slice(0, nj).map((d, i) => P(d, true, i0 + i)), double = pick([true, false]);
const deux = cherche(() => { const a = rnd(3, 8), b = rnd(3, 6); return [a, b, V - a * b + (double ? 0 : pick([-3, -2, -1, 1, 2, 3]))]; }, ([a, b, r]) => r > 1 && r < a * b);
return multi({
titre: 'Des solides de même volume', competence: 'Comparer des volumes en comptant des cubes',
sujet: `Lina a $${V}$ cubes de $1$ cm³. Elle veut les utiliser **tous**, sans qu'il en manque. Quels solides peut-elle construire ?`, question: 'Quels solides utilisent exactement tous ses cubes ?',
propositions: [...vrais, P(rate, false, i0 + nj), ...(nj > 1 ? [] : [P(S, false, 0)]), { t: `Un grand cube avec $${e}$ petits cubes sur chaque arête.`, v: e * e * e === V, p: `$${e} \\times ${e} \\times ${e} = ${e * e * e}$ petits cubes.` },
{ t: `Un solide formé d'une couche de $${deux[0]}$ rangées de $${deux[1]}$ cubes, avec une autre couche de $${deux[2]}$ cubes posée dessus.`, v: double, p: `$${deux[0]} \\times ${deux[1]} + ${deux[2]} = ${deux[0] * deux[1] + deux[2]}$ cubes.` }],
indice: 'Pour chaque solide, compte les cubes d\'une couche, puis pense au nombre de couches.', indice2: `Le nombre total de cubes doit être égal à $${V}$, ni plus, ni moins.`
});
}
],
3: [
() => {
const [a, b, c] = cherche(() => [rnd(3, 6), rnd(3, 5), rnd(2, 5)], ([x, y, z]) => x >= y && x * y * z <= 100 && vus(x, y, z) !== (x - 1) * (y - 1) * (z - 1)), V = a * b * c, n = (a - 1) * (b - 1) * (c - 1);
return exo({
title: 'Les cubes que l\'on ne voit pas', skill: 'Dénombrer les cubes cachés d\'un pavé',
statement: `Ce pavé plein est formé de cubes identiques.${fig(`Pavé plein formé de cubes : ${a} cubes de long, ${b} de large et ${c} de haut. On voit la face du dessus et deux faces verticales.`, cubes(plein(a, b, c), 0, 0, 23))}Combien de cubes du pavé ne voit-on **pas du tout** sur ce dessin ?`, answer: String(n),
hint1: 'Enlève par la pensée tous les cubes que l\'on voit. Quelle forme reste-t-il ?', hint2: `On enlève la couche du dessus : il reste $${c - 1}$ ${pl(c - 1, 'couche')}. On enlève aussi une épaisseur de cubes sur chacune des deux faces verticales visibles.`,
solution: `On enlève tous les cubes visibles : la couche du dessus, puis une tranche sur chacune des deux faces verticales visibles.\n\nIl reste un pavé plus petit, avec un cube de moins dans chaque direction : $${a - 1}$ de long, $${b - 1}$ de large et $${c - 1}$ de haut.\n\n$${a - 1} \\times ${b - 1} \\times ${c - 1} = ${n}$ : on ne voit pas $${n}$ cubes, sur les $${V}$ du pavé.`,
fautes: [{ a: V, m: 'C\'est le nombre total de cubes du pavé. On demande seulement ceux qui sont cachés.' }, { a: V - n, m: 'C\'est le nombre de cubes que l\'on voit. On demande les autres.' }, { a: V - a * b - b * c - a * c, m: 'Tu as retiré les carrés des trois faces visibles. Un cube placé sur une arête montre plusieurs carrés : tu l\'as retiré plusieurs fois.' }, { a: (a - 2) * (b - 2) * (c - 2), m: 'Tu as retiré les cubes des six faces. Ceux qui sont derrière ou dessous sont cachés : on ne les voit pas.' }].filter((x) => x.a > 0)
});
},
() => {
const [a, b, c, m, d] = cherche(() => [rnd(4, 7), rnd(2, 4), rnd(3, 5), rnd(1, 4), rnd(1, 3)], ([x, , z, y, t]) => y < x - 1 && t < z - 1 && y !== t && 2 * t !== z && 2 * y !== x), g = a - m, V = g * b * c + m * b * d;
const ex = (l, op) => ({ t: `$${l.map((f) => f.join(' \\times ')).join(` ${op} `)}$`, v: l.map((f) => f.reduce((s, x) => s * x, 1)).reduce((s, x) => (op === '+' ? s + x : s - x)) });
const B = [[ex([[g, b, c], [m, b, d]], '+'), `On coupe le solide verticalement en deux pavés.\n\nLe grand, à gauche : $${g}$ cubes de long, $${b}$ de large, $${c}$ de haut. Le petit, à droite : $${m}$ de long, $${b}$ de large, $${d}$ de haut.\n\nOn additionne`],
[ex([[a, b, d], [g, b, c - d]], '+'), `On coupe le solide horizontalement en deux pavés.\n\nEn bas : $${a}$ cubes de long, $${b}$ de large, $${d}$ de haut. Au-dessus : $${g}$ de long, $${b}$ de large, $${c - d}$ de haut.\n\nOn additionne`],
[ex([[a, b, c], [m, b, c - d]], '-'), `On part du pavé complet : $${a}$ cubes de long, $${b}$ de large, $${c}$ de haut. Il manque un pavé de $${m}$ de long, $${b}$ de large et $${c - d}$ de haut.\n\nOn soustrait`]], [bon, dire] = pick(B);
const DEUX = 'Dans ce calcul, les deux pavés se chevauchent : des cubes sont comptés deux fois.';
const F = [[ex([[a, b, c], [m, b, d]], '+'), DEUX], [ex([[a, b, d], [g, b, c]], '+'), DEUX], [ex([[a, b, c], [m, b, d]], '-'), 'Le pavé retiré n\'a pas la bonne hauteur. Regarde combien de cubes manquent au-dessus de la partie basse.'], [ex([[a, b, c], [g, b, c - d]], '-'), 'Le pavé retiré n\'a pas la bonne longueur. Regarde au-dessus de quelle partie il manque des cubes.'], [ex([[g, b, c], [a, b, d]], '-'), 'Rien n\'est à retirer de ce pavé : il est plein. Que faut-il en faire ?'], [ex([[g, b, c], [m, b, c - d]], '+'), 'La partie basse n\'a pas cette hauteur. Compte ses cubes de bas en haut.']].filter(([e]) => e.v !== V && e.v > 0);
return qcm({
title: 'Un solide, plusieurs calculs', skill: 'Découper un solide en pavés',
statement: `Ce solide est formé de cubes de $1$ cm³. Il est large de $${b}$ cubes partout.${fig(`Solide en forme de marche, large de ${b} cubes. Partie haute, à gauche : ${g} cubes de long et ${c} de haut. Partie basse, à droite : ${m} ${pl(m, 'cube')} de long et ${d} de haut.`, cubes(range(a).map((i) => Array(b).fill(i < g ? c : d)), 0, 0, 20))}Quel calcul donne son volume, en cm³ ?`,
bon: bon.t, faux: melange(F).map(([e, t]) => [e.t, t]),
hint1: 'On peut couper ce solide en deux pavés, ou le voir comme un grand pavé auquel il manque un morceau.', hint2: 'Pour chaque calcul, cherche à quel pavé correspond chaque produit. Existe-t-il vraiment dans le solide ?',
solution: `${dire} : ${bon.t}.\n\nLe volume est $${V}$ cm³.`
});
},
() => {
const [a, b] = cherche(() => [rnd(3, 6), rnd(2, 5)], ([x, y]) => x >= y && x * y >= 8), p = a * b, k = rnd(2, 5), r = cherche(() => rnd(2, p - 2), (x) => 2 * x !== p && x !== k && p - x !== k), N = p * k + r, manque = pick([true, false]), n = manque ? p - r : r;
const [ou, un, des, e] = pick([['Dans un entrepôt, on empile $N$ cartons sur une palette', 'carton', 'cartons', ''], ['Au marché de gros, on empile $N$ cagettes de pommes', 'cagette', 'cagettes', 'e'], ['Un maçon empile $N$ briques sur une palette', 'brique', 'briques', 'e'], ['Dans un magasin, on empile $N$ boîtes de biscuits', 'boîte', 'boîtes', 'e']]);
return exo({
title: 'Une couche pas finie', skill: 'Organiser des objets en couches',
statement: `${ou.replace('$N$', () => `$${N}$`)}. Chaque couche complète a $${b}$ rangées de $${a}$ ${des}. On remplit les couches l'une après l'autre, et la dernière n'est pas complète.\n\n${manque ? `Combien de ${des} manque-t-il pour **terminer** la dernière couche ?` : `Combien de ${des} y a-t-il **sur la dernière couche** ?`}`, answer: String(n),
hint1: `Calcule le nombre de ${des} d'une couche complète.`, hint2: `Une couche complète contient $${p}$ ${des}. Cherche combien de couches complètes on peut faire avec $${N}$ ${des}.`,
solution: `Une couche complète : $${b} \\times ${a} = ${p}$ ${des}.\n\n$${k} \\times ${p} = ${k * p}$ et $${k + 1} \\times ${p} = ${(k + 1) * p}$ : il y a $${k}$ couches complètes.\n\nSur la dernière couche, il y a $${N} - ${k * p} = ${r}$ ${des}.${manque ? `\n\nPour la terminer, il faut $${p} - ${r} = ${p - r}$ ${des} de plus.` : ''}`,
fautes: [{ a: k, m: `C'est le nombre de couches complètes. On demande un nombre de ${des}.` }, { a: p, m: 'C\'est ce que contient une couche complète. La dernière ne l\'est pas.' }, manque ? { a: r, m: `C'est le nombre de ${des} déjà sur la dernière couche. On demande combien il en manque.` } : { a: p - r, m: `C'est le nombre de ${des} qui manquent. On demande combien il y en a déjà sur cette couche.` }, { a: N - p, m: 'Tu as retiré une seule couche complète. On peut en faire d\'autres.' }]
});
}
],
4: [
() => {
const n = pick([8, 12, 18, 24, 27, 30, 32, 36, 40]), l = paves(n), sansUn = l.filter(([a]) => a > 1).length, p = prenom();
const ici = [1, 2, 3].map((k) => l.filter(([a]) => a === k)).filter((x) => x.length);
return exo({
title: 'Tous les pavés possibles', skill: 'Chercher toutes les solutions avec méthode',
statement: `${p.nom} a $${n}$ cubes identiques. À chaque essai, ${p.il} les utilise **tous** pour construire un pavé plein. Un pavé que l'on tourne ou que l'on couche reste le même pavé.\n\nCombien de pavés **différents** peut-on construire ?`, answer: String(l.length),
hint1: 'Cherche trois nombres dont le produit est le nombre de cubes. Une dimension peut être égale à $1$.', hint2: 'Pour ne rien oublier, range les trois dimensions de la plus petite à la plus grande. Commence par les pavés dont la plus petite est $1$, puis $2$, puis $3$.',
solution: `On range les dimensions de la plus petite à la plus grande.\n${ici.map((x) => `• La plus petite est $${x[0][0]}$ : ${liste(x.map((d) => `$${d.join(' \\times ')}$`))}.`).join('\n')}${l.some(([a, , c]) => a === c) ? ' Ce dernier est un cube : c\'est un pavé particulier.' : ''}\n\nOn peut construire $${l.length}$ pavés différents.`,
fautes: [{ a: ordonnes(n), m: 'Tu as compté plusieurs fois le même pavé, avec ses dimensions dans un autre ordre. Tourné ou couché, c\'est le même pavé.' }, { a: sansUn, m: 'Tu as oublié les pavés qui n\'ont qu\'un cube d\'épaisseur. Ce sont aussi des pavés.' }, { a: l.length - sansUn, m: 'Tu as cherché les pavés d\'une seule couche. On peut aussi en faire de plus épais.' }].filter((x) => x.a > 0)
});
},
() => {
const M = pick(MOTIFS), inverse = !!M.droit && pick([true, false]), n = M.droit ? rnd(8, 20) : rnd(5, 9), u = 15, N = M.N(n);
const large = [1, 2, 3].map((k) => M.h(k)).map((h) => [h, h[0].length * u * COS, h.length * u * COS]); let x = 0; const bas = 46;
const s = large.map(([h, g, d], i) => { const x0 = x + g; x += g + d + 38; const p = P3(0, 0, u), y = bas - Math.max(...h.flatMap((l, a) => l.map((v, b) => (v ? p(a + 1, b + 1, 0)[1] : 0)))); return cubes(h, x0, y, u) + T(x0 + (d - g) / 2, bas + 24, `étape ${i + 1}`, { t: 13 }); }).join('');
const c = [1, 2, 3].map(M.N), pas = c[2] - c[1];
return exo({
title: 'Un motif de cubes qui grandit', skill: 'Trouver la règle d\'un motif',
statement: `Voici les trois premières étapes d'une construction en cubes. On continue toujours de la même façon.${fig(`Trois assemblages de cubes. ${c.map((k, i) => `Étape ${i + 1} : ${k} ${pl(k, 'cube')}`).join('. ')}. ${[1, 2, 3].map((k) => `Hauteurs des piles à l'étape ${k} : ${M.h(k).map((l) => l.join(', ')).join(' ; ')}`).join('. ')}.`, s)}${inverse ? `À quelle étape utilise-t-on exactement $${N}$ cubes ?` : `Combien de cubes faut-il à l'étape $${n}$ ?`}`, answer: String(inverse ? n : N),
hint1: 'Compte les cubes des trois premières étapes, sans oublier ceux qui sont cachés. Que change-t-on d\'une étape à la suivante ?', hint2: `Il y a $${c[0]}$, puis $${c[1]}$, puis $${c[2]}$ cubes. ${M.droit ? `On ajoute $${pas}$ cubes à chaque étape.` : `Dessine ou imagine l'étape $4$ : combien de cubes a-t-elle ?`}`,
solution: `Les trois premières étapes ont $${c[0]}$, $${c[1]}$ et $${c[2]}$ cubes.\n\nLa règle : ${M.regle}.\n\n${inverse ? `On part de $${c[0]}$ ${pl(c[0], 'cube')} à l'étape $1$ : il faut en ajouter $${N} - ${c[0]} = ${N - c[0]}$. Or $${N - c[0]} \\div ${pas} = ${n - 1}$ : on ajoute $${n - 1}$ fois $${pas}$ cubes.\n\nAprès l'étape $1$, il y a encore $${n - 1}$ étapes : c'est l'étape $${n}$.` : `À l'étape $${n}$ : $${M.calcul(n)} = ${N}$. Il faut $${N}$ cubes.`}`,
fautes: inverse ? [{ a: n - 1, m: 'C\'est le nombre de fois où l\'on ajoute des cubes. La première étape compte aussi : à quel numéro arrive-t-on ?' }, { a: rep(N, pas), m: 'Diviser le nombre de cubes ne suffit pas : l\'étape $1$ ne contient pas le même nombre de cubes que ce qu\'on ajoute ensuite.' }]
: [{ a: [n * c[0], ...(n % 2 ? [] : [n / 2 * c[1]]), ...(n % 3 ? [] : [n / 3 * c[2]])], m: 'Tu as fait comme si le nombre de cubes était proportionnel au numéro de l\'étape. Vérifie avec les étapes dessinées.' }].concat(M.droit ? [{ a: c[0] + n * pas, m: `Tu as ajouté $${pas}$ cubes à partir de l'étape $1$. Compte bien : de l'étape $1$ à l'étape $2$, on en ajoute une seule fois.` }, { a: c[2] + n * pas, m: 'Tu as bien vu ce que l\'on ajoute. Mais l\'étape $3$ a déjà plusieurs ajouts : pars plutôt de l\'étape $1$.' }] : [{ a: c[2] + (n - 3) * pas, m: 'Tu as ajouté le même nombre de cubes à chaque étape. Ici, on en ajoute de plus en plus.' }])
});
},
() => {
const s = pick([3, 4, 5, 6]), t = cherche(() => [0, 1, 2].map(() => [rnd(2, 5), rnd(0, s - 1)]), (l) => l.filter((x) => x[1]).length > 1 && s * l[0][0] + l[0][1] >= s * l[1][0] + l[1][1] && Math.floor(l.reduce((v, x) => v * (s * x[0] + x[1]), 1) / s ** 3) > l.reduce((v, x) => v * x[0], 1) && l[0][0] * l[1][0] !== l[0][0] + l[1][0] + l[2][0] && ![Math.floor, Math.round, Math.ceil].some((f) => [Math.round, Math.ceil].some((g) => f(l.reduce((v, x) => v * (s * x[0] + x[1]), 1) / s ** 3) === l.reduce((v, x) => v * g(x[0] + x[1] / s), 1))));
const D = t.map(([k, r]) => s * k + r), Q = t.map((x) => x[0]), V = D[0] * D[1] * D[2], n = Q[0] * Q[1] * Q[2], arr = D.map((x) => Math.round(x / s)).reduce((v, x) => v * x, 1);
const [quoi, de] = pick([['cubes en bois', 'cubes'], ['bougies en forme de cube', 'bougies'], ['savons en forme de cube', 'savons'], ['boîtes cubiques', 'boîtes cubiques']]);
return exo({
title: 'Une boîte mal remplie', skill: 'Ranger des cubes sans les couper',
statement: `Une caisse a la forme d'un pavé. À l'intérieur, elle mesure $${D[0]}$ cm de long, $${D[1]}$ cm de large et $${D[2]}$ cm de haut. On y range des ${quoi} de $${s}$ cm d'arête, sans les pencher, en rangées et en couches. Rien ne dépasse.\n\nCombien de ${de} peut-on y ranger **au maximum** ?`, answer: String(n),
hint1: `Combien de ${de} peut-on aligner dans la longueur ? Il peut rester un espace vide.`, hint2: `Dans la longueur, $${D[0]} = ${s} \\times ${Q[0]}${t[0][1] ? ` + ${t[0][1]}` : ''}$ : on en aligne $${Q[0]}$. Fais de même pour la largeur et la hauteur.`,
solution: `On cherche combien de fois $${s}$ cm est contenu dans chaque dimension.\n${['Longueur', 'Largeur', 'Hauteur'].map((x, i) => `• ${x} : $${D[i]} = ${s} \\times ${Q[i]}${t[i][1] ? ` + ${t[i][1]}` : ''}$, donc $${Q[i]}$${t[i][1] ? ` (il reste $${t[i][1]}$ cm)` : ''}.`).join('\n')}\n\nUne couche en contient $${Q[0]} \\times ${Q[1]} = ${Q[0] * Q[1]}$, et il y a $${Q[2]}$ couches : $${Q[0] * Q[1]} \\times ${Q[2]} = ${n}$.\n\nOn peut ranger $${n}$ ${de} au maximum.`,
fautes: [{ a: [Math.floor(V / s ** 3), Math.round(V / s ** 3), Math.ceil(V / s ** 3)], m: 'Tu as divisé le volume de la caisse par celui d\'un cube. Mais les espaces vides sont trop étroits pour y mettre un cube, et on ne coupe pas les cubes.' }, { a: [arr, D.map((x) => Math.ceil(x / s)).reduce((v, x) => v * x, 1)].filter((x) => x !== n), m: 'Tu as compté un cube de plus quand il restait un peu de place. Cette place est trop petite pour un cube entier.' }, { a: V, m: 'C\'est le volume de la caisse en cm³. Les objets à ranger sont bien plus gros que $1$ cm³.' }, { a: Q[0] * Q[1], m: COUCHE }, { a: Q[0] + Q[1] + Q[2], m: AJOUT }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M3"] = "19e2f1";
