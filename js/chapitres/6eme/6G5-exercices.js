// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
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
},
generate6G5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const ch = '6G5';
const A = x => this._6ans(x), W = x => this._6tex(x);
const rule = 'Il n’y a aucun trou : sous chaque cube visible, la colonne est remplie jusqu’au sol.';
if (t === 1) {
const sub = this.randChoice(['pave', 'heap', 'elem']);
if (sub === 'pave') {
const a = this.randInt(2, 4), b = this.randInt(2, 3), c = this.randInt(1, 3);
const h = [];
for (let i = 0; i < a; i++) h.push(Array(b).fill(c));
return this._6E_q(ch, t, {
title: 'Compter les cubes d’un pavé',
statement: `Ce pavé droit est formé de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
type: 'exact', answer: A(a * b * c),
hint1: 'Compte les cubes d’une couche (longueur × largeur), puis le nombre de couches.',
hint2: 'Un pavé droit plein formé de cubes contient : (nombre de cubes d’une couche) × (nombre de couches).',
solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes ; il y a $${c}$ couche${c > 1 ? 's' : ''}. Total : $${a * b} \\times ${c} = ${a * b * c}$ cubes.`,
skill: 'Représenter',
_v: { k: '6G5.count', h }
});
}
if (sub === 'heap') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 2);
return this._6E_q(ch, t, {
title: 'Compter les cubes d’un assemblage',
statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
type: 'exact', answer: A(h.flat().reduce((s, v) => s + v, 0)),
hint1: 'Compte colonne par colonne : regarde la hauteur de chaque pile.',
hint2: 'Additionne les hauteurs de toutes les piles.',
solution: `Hauteurs des piles : $${h.flat().filter(v => v > 0).join(' + ')} = ${h.flat().reduce((s, v) => s + v, 0)}$ cubes.`,
skill: 'Représenter',
_v: { k: '6G5.count', h }
});
}
const objs = [['un dé à jouer', 'cube'], ['un morceau de sucre en forme de cube', 'cube'], ['un Rubik’s cube', 'cube'],
['une boîte à chaussures', 'pavé droit'], ['une brique', 'pavé droit'], ['un carton de déménagement', 'pavé droit'], ['une boîte de mouchoirs', 'pavé droit']];
const o = this.randChoice(objs);
const prop = this.randInt(0, 2);
const pn = ['faces', 'arêtes', 'sommets'][prop];
const val = [6, 12, 8][prop];
return this._6E_q(ch, t, {
title: 'Faces, arêtes et sommets',
statement: `On assimile ${o[0]} à un ${o[1]}. **Combien ${this._6D1de(pn)} possède ce solide ?**`,
type: 'exact', answer: A(val), placeholder: 'Ex : 4',
hint1: `Dessine le solide en perspective et compte méthodiquement ${['les faces : celle du dessus, celle du dessous, puis celles des côtés', 'les arêtes : celles du dessus, celles du dessous, puis celles qui relient le dessus au dessous', 'les sommets : ceux du dessus, puis ceux du dessous'][prop]}.`,
hint2: 'Une face est une surface plane qui limite le solide ; une arête est le segment commun à deux faces ; un sommet est un point où se rejoignent plusieurs arêtes.',
solution: `**Méthode :** on compte ${prop === 0 ? 'le dessus, le dessous et les 4 faces latérales' : prop === 1 ? 'les 4 arêtes du dessus, les 4 du dessous et les 4 arêtes verticales' : 'les 4 sommets du dessus et les 4 du dessous'}.\nUn ${o[1]} possède 6 faces, 12 arêtes et 8 sommets.\n**Conclusion :** la réponse est **${val}**.`,
skill: 'Communiquer',
_v: { k: '6G5.elem', prop }
});
}
if (t === 2) {
const sub = this.randChoice(['heap', 'dessus', 'grand']);
if (sub === 'heap') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
const n = h.flat().reduce((s, v) => s + v, 0);
return this._6E_q(ch, t, {
title: 'Compter les cubes d’un assemblage',
statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
type: 'exact', answer: A(n),
hint1: 'Compte la hauteur de chaque pile, de l’arrière vers l’avant.',
hint2: 'Additionne les hauteurs.',
solution: `Somme des hauteurs des piles : $${h.flat().filter(v => v > 0).join(' + ')} = ${n}$ cubes.`,
skill: 'Représenter',
_v: { k: '6G5.count', h }
});
}
if (sub === 'dessus') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
const n = h.flat().filter(v => v > 0).length;
return this._6E_q(ch, t, {
title: 'Vue de dessus d’un assemblage',
statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de carrés voit-on sur la vue de dessus de cet assemblage ?** (${rule})`,
type: 'exact', answer: A(n), placeholder: 'Ex : 5',
hint1: 'Vu de dessus, chaque pile apparaît comme un seul carré, quelle que soit sa hauteur.',
hint2: 'Compte le nombre de piles.',
solution: `Il y a $${n}$ piles, donc $${n}$ carrés sur la vue de dessus.`,
skill: 'Représenter',
_v: { k: '6G5.dessus', h }
});
}
const n = this.randChoice([2, 3, 4, 5, 7, 8, 9, 10]);
const ask = this.randInt(0, 1);
return this._6E_q(ch, t, {
title: 'Grand cube formé de petits cubes',
statement: `On construit un grand cube plein avec des petits cubes de $1$ cm d'arête. Le grand cube a une arête de $${n}$ cm. **${ask === 0 ? 'Combien de petits cubes faut-il ?' : 'Combien de petits cubes voit-on sur une seule face du grand cube ?'}**`,
type: 'exact', answer: A(ask === 0 ? n * n * n : n * n),
hint1: `Combien de petits cubes sont alignés le long d'une arête du grand cube ? ${ask === 0 ? 'Compte ensuite une couche, puis le nombre de couches.' : 'Une face est formée de rangées de petits cubes.'}`,
hint2: ask === 0 ? 'Un cube plein formé de petits cubes en contient (cubes d’une couche) × (nombre de couches) ; ses trois dimensions sont égales.' : 'Une face d’un cube est un carré : autant de rangées que de petits cubes par rangée.',
solution: ask === 0 ? `**Étape 1 :** une arête de $${n}$ cm contient $${n}$ petits cubes.\n**Étape 2 :** une couche contient $${n} \\times ${n} = ${n * n}$ cubes et il y a $${n}$ couches.\n**Conclusion :** $${n * n} \\times ${n} = ${n * n * n}$ petits cubes.` : `**Étape 1 :** une arête de $${n}$ cm contient $${n}$ petits cubes.\n**Étape 2 :** une face est un carré de $${n}$ rangées de $${n}$ cubes.\n**Conclusion :** $${n} \\times ${n} = ${n * n}$ petits cubes sur une face.`,
_v: { k: '6G5.grand', n, ask }
});
}
if (t === 3) {
const sub = this.randChoice(['completer', 'face', 'aretes']);
if (sub === 'completer') {
let h;
do { h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3); } while (h.flat().every(v => v === h[0][0]));
const nx = h.length, ny = h[0].length;
const H = Math.max(...h.flat());
const n = h.flat().reduce((s, v) => s + v, 0);
return this._6E_q(ch, t, {
title: 'Compléter un assemblage en pavé',
statement: `Voici un assemblage de cubes identiques. ${rule}\n${this._6E_iso(h)}\n**Combien de cubes faut-il ajouter pour obtenir un pavé droit plein de $${nx}$ cubes sur $${ny}$ cubes et de $${H}$ cubes de haut ?**`,
type: 'exact', answer: A(nx * ny * H - n),
hint1: `Le pavé complet contient $${nx} \\times ${ny} \\times ${H}$ cubes.`,
hint2: 'Soustrais le nombre de cubes déjà présents.',
solution: `Pavé complet : $${nx} \\times ${ny} \\times ${H} = ${nx * ny * H}$ cubes. Cubes présents : $${n}$. À ajouter : $${nx * ny * H} - ${n} = ${nx * ny * H - n}$.`,
skill: 'Chercher',
_v: { k: '6G5.completer', h }
});
}
if (sub === 'face') {
const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
let n = 0;
for (let i = 0; i < h.length; i++) n += Math.max(...h[i]);
return this._6E_q(ch, t, {
title: 'Vue de face d’un assemblage',
statement: `Voici un assemblage de cubes identiques. ${rule}\n${this._6E_iso(h, true)}\n**On regarde l'assemblage du côté marqué FACE (en bas à gauche). Combien de carrés voit-on sur cette vue de face ?**`,
type: 'exact', answer: A(n), placeholder: 'Ex : 5',
hint1: 'Sur une vue de face, on ne voit pas la profondeur : chaque rangée verticale se réduit à sa pile la plus haute.',
hint2: 'Pour chaque position de gauche à droite, garde la plus grande hauteur.',
solution: `De gauche à droite, les plus grandes hauteurs sont $${h.map(r => Math.max(...r)).join('$, $')}$ : on voit $${n}$ carrés.`,
skill: 'Représenter',
_v: { k: '6G5.face', h }
});
}
const L = this.randInt(4, 15), l = this.randInt(2, Math.min(12, L - 1)), hh = this.randInt(2, 10);
return this._6E_q(ch, t, {
title: 'Longueur totale des arêtes d’un pavé',
statement: `On veut fabriquer le squelette d'un pavé droit en fil de fer. Le pavé mesure $${L}$ cm de long, $${l}$ cm de large et $${hh}$ cm de haut. **Quelle longueur totale de fil faut-il, en cm ?**`,
type: 'exact', answer: A(4 * (L + l + hh)),
hint1: 'Classe les arêtes du pavé selon leur longueur (longueurs, largeurs, hauteurs), compte combien il y en a de chaque sorte, puis additionne.',
hint2: 'Un pavé droit a 12 arêtes : 4 arêtes pour la longueur, 4 pour la largeur et 4 pour la hauteur.',
solution: `**Étape 1 :** $4$ arêtes de $${L}$ cm, $4$ de $${l}$ cm et $4$ de $${hh}$ cm.\n**Étape 2 :** $4 \\times ${L} + 4 \\times ${l} + 4 \\times ${hh} = 4 \\times (${L} + ${l} + ${hh}) = 4 \\times ${L + l + hh} = ${4 * (L + l + hh)}$.\n**Conclusion :** il faut $${4 * (L + l + hh)}$ cm de fil.`,
skill: 'Modéliser',
_v: { k: '6G5.aretes', L, l, h: hh }
});
}
const a = this.randInt(3, 6), b = this.randInt(3, 6), c = this.randInt(3, 6);
const kind = this.randInt(0, 2);
const val = kind === 0 ? (a - 2) * (b - 2) * (c - 2)
: kind === 1 ? 2 * ((a - 2) * (b - 2) + (b - 2) * (c - 2) + (a - 2) * (c - 2))
: 4 * ((a - 2) + (b - 2) + (c - 2));
const what = ['n’ont aucune face peinte', 'ont exactement une face peinte', 'ont exactement deux faces peintes'][kind];
return this._6E_q(ch, t, {
title: 'Le pavé peint',
statement: `On assemble des petits cubes identiques pour former un pavé droit plein de $${a}$ cubes de long, $${b}$ cubes de large et $${c}$ cubes de haut. On peint entièrement l'extérieur du pavé, puis on le démonte. **Combien de petits cubes ${what} ?**`,
type: 'exact', answer: A(val), placeholder: 'Ex : 8',
hint1: kind === 0 ? 'Retire une couche de cubes de chaque côté du pavé, dans chacune des trois directions, et compte les cubes du pavé qui reste.' : kind === 1 ? 'Sur chaque face du pavé, enlève la bordure : compte les cubes du rectangle intérieur, puis additionne pour toutes les faces.' : 'Sur chaque arête du pavé, enlève les cubes des coins : compte ceux qui restent, puis additionne pour toutes les arêtes.',
hint2: kind === 0 ? 'Un cube sans peinture ne touche aucune face extérieure du pavé : il est entièrement à l’intérieur.' : kind === 1 ? 'Un cube n’a qu’une face peinte s’il est sur une face du pavé sans être sur une arête ; un pavé droit a des faces opposées identiques.' : 'Un cube a exactement deux faces peintes s’il est sur une arête du pavé sans être un coin (les coins ont trois faces peintes) ; un pavé droit a douze arêtes, quatre de chaque longueur.',
solution: kind === 0 ? `**Étape 1 :** on retire une couche de chaque côté : le pavé intérieur mesure $${a} - 2 = ${a - 2}$ sur $${b} - 2 = ${b - 2}$ sur $${c} - 2 = ${c - 2}$ cubes.\n**Étape 2 :** $${a - 2} \\times ${b - 2} \\times ${c - 2} = ${val}$.\n**Conclusion :** **${val}** cubes n'ont aucune face peinte.`
: kind === 1 ? `**Étape 1 :** sur chaque face, on retire la bordure : rectangles intérieurs de $${a - 2} \\times ${b - 2}$, $${b - 2} \\times ${c - 2}$ et $${a - 2} \\times ${c - 2}$ cubes, chacun présent sur deux faces opposées.\n**Étape 2 :** $2 \\times (${(a - 2) * (b - 2)} + ${(b - 2) * (c - 2)} + ${(a - 2) * (c - 2)}) = ${val}$.\n**Conclusion :** **${val}** cubes ont exactement une face peinte.`
: `**Étape 1 :** sur chaque arête, on retire les deux coins : il reste $${a - 2}$, $${b - 2}$ ou $${c - 2}$ cubes selon la direction.\n**Étape 2 :** il y a $4$ arêtes de chaque sorte : $4 \\times (${a - 2} + ${b - 2} + ${c - 2}) = ${val}$.\n**Conclusion :** **${val}** cubes ont exactement deux faces peintes.`,
skill: 'Chercher',
_v: { k: '6G5.peint', a, b, c, kind }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G5'];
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
const GRID = 'var(--border-color, #cbd5e1)';
const sum = a => a.reduce((s, v) => s + v, 0);
const gridBase = (nx, ny, c, ox, oy) => {
let inner = '';
for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="${GRID}" stroke-width="1"/>`;
for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="${GRID}" stroke-width="1"/>`;
return { inner, X: i => ox + i * c, Y: j => oy + j * c };
};
const NETS_OK = [
[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]],
[[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
[[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
[[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]],
[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]]
];
const NETS_KO = [
[[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]],
[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
[[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [3, 2]],
[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [4, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 0]]
];
const transformNet = (cells, rot, flip) => {
let c = cells.map(([x, y]) => (flip ? [-x, y] : [x, y]));
for (let k = 0; k < rot; k++) c = c.map(([x, y]) => [-y, x]);
const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1]));
return c.map(([x, y]) => [x - mx, y - my]);
};
const netsSvg = (nets, texts) => {
const s = 17, bw = 112, bh = 112;
let inner = '';
nets.forEach((cells, n) => {
const ox = (n % 2) * (bw + 16) + 8, oy = Math.floor(n / 2) * (bh + 10) + 6;
const w = Math.max(...cells.map(p => p[0])) + 1, h = Math.max(...cells.map(p => p[1])) + 1;
const dx = ox + (bw - w * s) / 2, dy = oy + 18 + (bh - 18 - h * s) / 2;
inner += G._6svgText(ox + bw / 2, oy + 11, `Figure ${n + 1}`, { size: 11, weight: '800' });
cells.forEach(([x, y], i) => {
inner += `<rect x="${dx + x * s}" y="${dy + y * s}" width="${s}" height="${s}" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.2"/>`;
if (texts && texts[n] && texts[n][i] !== undefined) inner += G._6svgText(dx + x * s + s / 2, dy + y * s + s / 2 + 4, texts[n][i], { size: 11, weight: '800', fill: texts[n][i] === '?' ? '#dc2626' : '#1e3a8a' });
});
});
const rows = Math.ceil(nets.length / 2);
const dit = texts ? `Patron de cube, un nombre par carré : ${nets[0].map(([x, y], i) => `colonne ${x + 1}, ligne ${y + 1} (${texts[0][i]})`).join(' ; ')}.` : `Figures formées de six carrés, chacun donné par sa colonne et sa ligne. ${nets.map((c, n) => `Figure ${n + 1} : ${c.map(([x, y]) => `${x + 1},${y + 1}`).join(' ; ')}.`).join(' ')}`;
return G._6svg(2 * bw + 32, rows * (bh + 10) + 6, inner, 270).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
};
const viewSvg = (heights, title, s = 18, commonMax = 0) => {
const hmax = commonMax || Math.max(...heights), w = heights.length;
let inner = G._6svgText(8 + w * s / 2, 12, title, { size: 11, weight: '800' });
heights.forEach((hgt, i) => {
for (let k = 0; k < hgt; k++) inner += `<rect x="${8 + i * s}" y="${20 + (hmax - 1 - k) * s}" width="${s}" height="${s}" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>`;
});
inner += `<line x1="2" y1="${20 + hmax * s}" x2="${14 + w * s}" y2="${20 + hmax * s}" stroke="${INK}" stroke-width="1.6"/>`;
return { inner, w: 16 + w * s, h: 26 + hmax * s };
};
const SOLIDES = [
['six faces, toutes des carrés de même taille', 'un cube'],
['six faces rectangulaires, qui ne sont pas toutes des carrés', 'un pavé droit'],
['deux bases en forme de disque reliées par une surface courbe', 'un cylindre'],
['une base polygonale et des faces triangulaires qui se rejoignent en un même sommet', 'une pyramide'],
['une base en forme de disque et un sommet, reliés par une surface courbe', 'un cône'],
['une seule surface courbe, dont tous les points sont à la même distance du centre', 'une boule'],
['deux bases polygonales identiques et parallèles reliées par des faces rectangulaires', 'un prisme droit']
];
G._6X_origWeight('6G5', 1, 3);
const SOLIDES_BIS = [
['12 arêtes de même longueur et 6 faces carrées', '8 sommets et 6 faces qui sont toutes des carrés superposables'],
['6 faces, 12 arêtes et 8 sommets, avec des faces rectangulaires qui ne sont pas toutes des carrés', 'la forme d\'une boîte à chaussures'],
['deux faces planes en forme de disque, superposables, et une face courbe', 'la forme d\'une boîte de conserve'],
['un seul sommet principal, d\'où partent des faces triangulaires, et une base qui est un polygone', 'une base carrée et quatre faces triangulaires qui se rejoignent en un même point'],
['une seule face plane, en forme de disque, et une face courbe qui se termine en pointe', 'la forme d\'un cornet de glace (sans la glace)'],
['une seule surface, courbe, sans arête ni sommet', 'la forme d\'une bille'],
['deux bases triangulaires superposables et parallèles, reliées par trois faces rectangulaires', 'deux bases hexagonales superposables et parallèles, reliées par six faces rectangulaires']
];
const SOLIDES_PIEGE = [[3, 2], [0, 3], [6, 4], [4, 6], [3, 2], [2, 4], [2, 3]];
const SOLIDES_EXCLUS = [[1, 6], [6], [], [], [], [], []];
G._6X_add('6G5', 1, function () {
const i = this.randInt(0, SOLIDES.length - 1);
const correct = SOLIDES[i][1];
const others = SOLIDES_PIEGE[i].map(j => SOLIDES[j][1]).concat(this.shuffle(SOLIDES.filter((_, j) => j !== i && !SOLIDES_EXCLUS[i].includes(j)).map(s => s[1])));
const desc = this.randChoice([SOLIDES[i][0], ...SOLIDES_BIS[i]]);
const avoir = /^la forme/.test(desc) ? 'a' : 'possède';
const stmt = this.randChoice([
`Un solide ${avoir} ${desc}. **De quel solide s'agit-il ?**`,
`Je suis un solide et j'ai ${desc}. **Qui suis-je ?**`,
`${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} décrit un solide : « il ${avoir} ${desc} ». **De quel solide s'agit-il ?**`
]);
return this._6E_mcq('6G5', 1, {
title: 'Reconnaître un solide d’après sa description',
statement: stmt,
hint1: 'Demande-toi si le solide a des faces planes, une surface courbe, un sommet où tout se rejoint…',
hint2: 'Cube : 6 faces carrées. Pavé droit : 6 faces rectangulaires. Prisme droit : 2 bases polygonales et des faces rectangulaires. Pyramide : une base et des faces triangulaires. Cylindre, cône, boule : surfaces courbes.',
solution: `**Indice décisif :** ${desc}.${desc === SOLIDES[i][0] ? '' : `\nAutrement dit, le solide possède ${SOLIDES[i][0]}.`}\n**Conclusion :** c'est **${correct}**.`,
skill: 'Communiquer',
_v: { k: '6G5.solide', i }
}, correct, others);
});
G._6X_add('6G5', 1, function () {
const a = Math.random() < 0.6 ? this.randInt(2, 15) : this.randInt(11, 59) / 10;
return this._6E_q('6G5', 1, {
title: 'Longueur totale des arêtes d’un cube',
statement: `On fabrique le squelette d'un cube d'arête $${this._6tex(a)}$ cm avec des baguettes. **Quelle longueur totale de baguettes faut-il, en cm ?**`,
type: 'exact', answer: this._6ans(12 * a), placeholder: 'Ex : 36',
hint1: 'Compte les arêtes du cube (dessus, dessous, et verticales) : elles ont toutes la même longueur.',
hint2: 'Un cube a 6 faces carrées, 12 arêtes de même longueur et 8 sommets.',
solution: `**Étape 1 :** un cube possède $12$ arêtes, toutes de longueur $${this._6tex(a)}$ cm.\n**Étape 2 :** $12 \\times ${this._6tex(a)} = ${this._6tex(12 * a)}$.\n**Conclusion :** il faut $${this._6tex(12 * a)}$ cm de baguettes.`,
skill: 'Calculer',
_v: { k: '6G5.aretescube', a }
});
});
G._6X_origWeight('6G5', 2, 3);
G._6X_add('6G5', 2, function () {
const ok = transformNet(this.randChoice(NETS_OK), this.randInt(0, 3), Math.random() < 0.5);
const kos = this.shuffle(NETS_KO.slice()).slice(0, 3).map(n => transformNet(n, this.randInt(0, 3), Math.random() < 0.5));
const pos = this.randInt(0, 3);
const nets = kos.slice(); nets.splice(pos, 0, ok);
const fig = netsSvg(nets);
const correct = `la figure ${pos + 1}`;
return this._6E_mcq('6G5', 2, {
title: 'Reconnaître un patron de cube',
statement: `Chacune des figures ci-dessous est formée de six carrés identiques.\n${fig}\n**Laquelle est un patron de cube ?**`,
hint1: 'Imagine le pliage : choisis un carré comme base et rabats les autres autour. Deux carrés ne doivent jamais arriver sur la même face.',
hint2: 'Un patron de cube est formé de 6 carrés qui, après pliage, recouvrent chacun une face différente. Une figure contenant 2 × 2 carrés en bloc ou 5 carrés alignés n’est jamais un patron de cube.',
solution: `**Étape 1 :** on élimine les figures où deux carrés se superposent au pliage (bloc de $2 \\times 2$ carrés, $5$ carrés alignés, deux carrés repliés du même côté d'une bande de $4$…).\n**Étape 2 :** dans ${correct}, en pliant autour d'un carré de base, les six carrés couvrent les six faces du cube.\n**Conclusion :** le patron de cube est **${correct}**.`,
skill: 'Représenter',
_v: { k: '6G5.patron', nets }
}, correct, [0, 1, 2, 3].filter(i => i !== pos).map(i => `la figure ${i + 1}`));
});
G._6X_add('6G5', 2, function () {
let a, b, c;
do { a = this.randInt(1, 4); b = this.randInt(1, 4); c = this.randInt(1, 4); } while (a === b && b === c);
const h = [];
for (let i = 0; i < a; i++) h.push(Array(b).fill(c));
const m = Math.max(a, b, c);
return this._6E_q('6G5', 2, {
title: 'Transformer un pavé en cube',
statement: `Ce pavé droit plein est formé de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes faut-il ajouter, au minimum, pour obtenir un cube plein ?**`,
type: 'exact', answer: String(m * m * m - a * b * c), placeholder: 'Ex : 19',
hint1: 'Compte les cubes du pavé (longueur, largeur, hauteur), puis cherche le plus petit grand cube qui peut le contenir.',
hint2: 'Pour le pavé : (cubes d\'une couche) × (nombre de couches). Un cube a ses trois dimensions égales.',
solution: `**Étape 1 :** le pavé mesure $${a}$ sur $${b}$ sur $${c}$ cubes : il contient $${a} \\times ${b} \\times ${c} = ${a * b * c}$ cubes.\n**Étape 2 :** le plus petit cube qui le contient a pour arête la plus grande dimension, $${m}$ cubes : il contient $${m} \\times ${m} \\times ${m} = ${m * m * m}$ cubes.\n**Étape 3 :** $${m * m * m} - ${a * b * c} = ${m * m * m - a * b * c}$.\n**Conclusion :** il faut ajouter $${m * m * m - a * b * c}$ cubes.`,
skill: 'Chercher',
_v: { k: '6G5.verscube', a, b, c }
});
});
const CAV_EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
const CAV_NAMES = ['ABCDEFGH', 'MNPQRSTU', 'EFGHIJKL'];
const cavSvg = (names, dir, drawn, L, Ht) => {
const fx = 38, fy = 28, m = 30;
const x0 = m + (dir > 0 ? 0 : fx), y0 = m + fy;
const front = [[x0, y0 + Ht], [x0 + L, y0 + Ht], [x0 + L, y0], [x0, y0]];
const pts = front.concat(front.map(([x, y]) => [x + dir * fx, y - fy]));
const cache = dir > 0 ? 4 : 5, coin = dir > 0 ? 2 : 3;
const cx = x0 + L / 2 + dir * fx / 2, cy = y0 + Ht / 2 - fy / 2;
let inner = '';
CAV_EDGES.forEach((e, i) => {
if (!drawn.includes(i)) return;
const [[x1, y1], [x2, y2]] = e.map(v => pts[v]);
inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="2"${e.includes(cache) ? ' stroke-dasharray="5 4"' : ''}/>`;
});
pts.forEach(([x, y], v) => {
const dedans = v === cache || v === coin;
const lx = dedans ? x + dir * 12 : x + (x < cx ? -11 : 11);
const ly = dedans ? y + 15 : (y < cy ? y - 7 : y + 16);
inner += G._6svgText(lx, ly, names[v], { size: 13, weight: '800', fill: INK });
});
const dit = `Pavé droit en perspective cavalière. Face de devant : ${names.slice(0, 4)}. Derrière ces sommets, dans le même ordre : ${names.slice(4)}. Sommet caché : ${names[cache]}. Arêtes tracées : ${drawn.map(i => CAV_EDGES[i].map(v => names[v]).join('')).join(', ')}.`;
return G._6svg(2 * m + L + fx, 2 * m + fy + Ht, inner, 280).replace('<svg ', `<svg role="img" aria-label="${dit}" `);
};
G._6X_add('6G5', 2, function () {
const names = this.randChoice(CAV_NAMES), dir = this.randChoice([1, -1]);
const L = this.randChoice([100, 120, 140]), Ht = this.randChoice([60, 70, 80]);
const qui = this.randChoice(['Sacha', 'Lina', 'Noé', 'Inès']);
const cache = dir > 0 ? 4 : 5, S = names[cache];
const seg = i => `$[${names[CAV_EDGES[i][0]]}${names[CAV_EDGES[i][1]]}]$`;
const liste = a => a.length > 1 ? `${a.slice(0, -1).map(seg).join(', ')} et ${seg(a[a.length - 1])}` : seg(a[0]);
const tous = [...CAV_EDGES.keys()];
const estCachee = i => CAV_EDGES[i].includes(cache);
const cachees = tous.filter(estCachee), visibles = tous.filter(i => !estCachee(i));
const ask = this.randChoice(['manque', 'manque', 'reste', 'pointilles']);
if (ask === 'manque') {
const m = this.randChoice(Math.random() < 0.5 ? cachees : visibles);
const drawn = tous.filter(i => i !== m);
const style = estCachee(m) ? 'pointillés' : 'trait plein', autre = estCachee(m) ? 'trait plein' : 'pointillés';
const para = this.randChoice([[0, 2, 4, 6], [1, 3, 5, 7], [8, 9, 10, 11]].find(g => g.includes(m)).filter(i => i !== m));
const [da, db] = this.randChoice([[0, 2], [1, 3], [4, 6], [5, 7], [0, 5], [1, 4], [2, 7], [3, 6], [0, 7], [3, 4], [1, 6], [2, 5]]);
const correct = `${seg(m)} en ${style}`;
return this._6E_mcq('6G5', 2, {
title: 'Perspective cavalière : terminer un dessin',
statement: `${qui} dessine à main levée un pavé droit en perspective cavalière. Il ne reste plus qu'une seule arête à tracer pour terminer le dessin.\n${cavSvg(names, dir, drawn, L, Ht)}\n**Quelle arête faut-il encore tracer, et comment ?**`,
placeholder: '',
hint1: 'Un pavé droit a 4 arêtes sur la face de devant, 4 sur la face de derrière et 4 arêtes obliques qui relient ces deux faces : cherche celle qui n\'apparaît pas.',
hint2: `Le sommet que l'on ne voit pas est ${S} : seules les arêtes qui partent de ce sommet sont en pointillés.`,
solution: `**Étape 1 :** un pavé droit a $12$ arêtes et le dessin n'en montre que $11$ : il manque ${seg(m)}.\n**Étape 2 :** le sommet caché est $${S}$ ; seules les arêtes qui en partent sont en pointillés. L'arête ${seg(m)} ${estCachee(m) ? 'part' : 'ne part pas'} de ce sommet.\n**Conclusion :** il faut tracer ${correct}.`,
skill: 'Représenter',
_v: { k: '6G5.cavaliere', ask, dir, names, drawn }
}, correct, [`${seg(m)} en ${autre}`, `${seg(para)} en ${estCachee(para) ? 'pointillés' : 'trait plein'}`, `$[${names[da]}${names[db]}]$ en trait plein`]);
}
let drawn, restantes;
do {
const autres = this.shuffle(tous.slice(4)).slice(0, this.randInt(1, 4));
drawn = [0, 1, 2, 3].concat(autres).sort((a, b) => a - b);
restantes = tous.filter(i => !drawn.includes(i));
} while (ask === 'pointilles' && !restantes.some(estCachee));
const fig = cavSvg(names, dir, drawn, L, Ht);
const intro = `${qui} a commencé à dessiner à main levée un pavé droit en perspective cavalière.\n${fig}`;
if (ask === 'reste') {
const r = restantes.length;
return this._6E_q('6G5', 2, {
title: 'Perspective cavalière : arêtes à tracer',
statement: `${intro}\n**Combien d'arêtes reste-t-il à tracer pour terminer le dessin ?**`,
type: 'exact', answer: String(r), placeholder: 'Ex : 5',
hint1: 'Sur le dessin terminé, toutes les arêtes du pavé droit apparaissent, en traits pleins ou en pointillés : combien un pavé droit a-t-il d\'arêtes ?',
hint2: 'Compte les traits déjà tracés, y compris ceux en pointillés, puis soustrais.',
solution: `**Étape 1 :** un pavé droit a $12$ arêtes, et toutes apparaissent sur le dessin terminé.\n**Étape 2 :** on compte $${drawn.length}$ arêtes déjà tracées.\n**Étape 3 :** $12 - ${drawn.length} = ${r}$.\n**Conclusion :** il reste $${r}$ arêtes à tracer : ${liste(restantes)}.`,
skill: 'Représenter',
_v: { k: '6G5.cavaliere', ask, dir, names, drawn }
});
}
const aFaire = restantes.filter(estCachee), faites = cachees.filter(i => drawn.includes(i));
return this._6E_q('6G5', 2, {
title: 'Perspective cavalière : arêtes cachées',
statement: `${intro}\n**Parmi les arêtes qui restent à tracer, combien devront être dessinées en pointillés ?**`,
type: 'exact', answer: String(aFaire.length), placeholder: 'Ex : 2',
hint1: 'Les arêtes en pointillés sont celles que l\'on ne voit pas : elles partent toutes du sommet caché du pavé droit.',
hint2: `Le sommet caché est ${S}. Cherche, parmi les arêtes qui en partent, celles qui ne sont pas encore tracées.`,
solution: `**Étape 1 :** les arêtes cachées sont celles qui partent du sommet caché $${S}$ : ${liste(cachees)}.\n**Étape 2 :** ${faites.length ? `${faites.length > 1 ? 'sont déjà tracées' : 'est déjà tracée'} : ${liste(faites)} ; ` : 'aucune n\'est encore tracée ; '}${aFaire.length > 1 ? 'restent à tracer' : 'reste à tracer'} : ${liste(aFaire)}.\n**Conclusion :** $${aFaire.length}$ ${aFaire.length > 1 ? 'arêtes devront être dessinées' : 'arête devra être dessinée'} en pointillés.`,
skill: 'Représenter',
_v: { k: '6G5.cavaliere', ask, dir, names, drawn }
});
});
G._6X_origWeight('6G5', 3, 3);
G._6X_add('6G5', 3, function () {
const flapsTop = this.randInt(0, 3), flapsBot = this.randInt(0, 3);
const cells = [[0, 1], [1, 1], [2, 1], [3, 1], [flapsTop, 0], [flapsBot, 2]];
const pairs = [[0, 2], [1, 3], [4, 5]];
const vals = this.shuffle([[1, 6], [2, 5], [3, 4]]);
const num = Array(6);
pairs.forEach(([u, v], i) => { const sw = Math.random() < 0.5; num[u] = vals[i][sw ? 1 : 0]; num[v] = vals[i][sw ? 0 : 1]; });
const hole = this.randInt(0, 5);
const texts = num.map((v, i) => (i === hole ? '?' : String(v)));
const fig = netsSvg([cells], [texts]).replace('Figure 1', 'Patron');
const opp = pairs.find(p => p.includes(hole)).find(i => i !== hole);
return this._6E_q('6G5', 3, {
title: 'Patron d’un dé : face opposée',
statement: `Sur un dé à six faces, la somme des nombres de deux faces opposées est toujours égale à $7$. Voici un patron de ce dé, où une face n'est pas encore numérotée.\n${fig}\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`,
type: 'exact', answer: String(7 - num[opp]), placeholder: 'Ex : 3',
hint1: 'Plie le patron dans ta tête : dans une bande de quatre carrés, deux carrés séparés par un autre carré deviennent des faces opposées. Les deux carrés hors de la bande sont opposés entre eux.',
hint2: 'Sur un cube, chaque face a une seule face opposée (parallèle) : les deux ne se touchent pas.',
solution: `**Étape 1 :** on repère la face opposée à la face « ? » : ${hole >= 4 ? 'les deux carrés situés hors de la bande se replient l\'un en face de l\'autre' : 'dans la bande de quatre carrés, les faces séparées par un carré sont opposées'} ; la face opposée porte le nombre $${num[opp]}$.\n**Étape 2 :** deux faces opposées ont pour somme $7$ : $7 - ${num[opp]} = ${7 - num[opp]}$.\n**Conclusion :** il faut écrire **${7 - num[opp]}**.`,
skill: 'Représenter',
_v: { k: '6G5.de', cells, texts }
});
});
G._6X_add('6G5', 3, function () {
const nr = this.randInt(2, 3), nc = this.randInt(2, 4);
const h = [];
const plus = l => sum(l.map(r => Math.max(...r)));
do {
h.length = 0;
for (let r = 0; r < nr; r++) { h.push([]); for (let c = 0; c < nc; c++) h[r].push(this.randInt(1, 4)); }
} while (plus(h) === plus(h[0].map((_, c) => h.map(r => r[c]))) || sum(h[nr - 1]) === plus(h[0].map((_, c) => h.map(r => r[c]))));
const ask = this.randChoice(['total', 'face']);
const s = 30, ox = 30, oy = 22;
const g = gridBase(nc, nr, s, ox, oy);
let inner = '';
for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
inner += `<rect x="${g.X(c)}" y="${g.Y(r)}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>`;
inner += G._6svgText(g.X(c) + s / 2, g.Y(r) + s / 2 + 5, String(h[r][c]), { size: 14, weight: '800', fill: '#1e3a8a' });
}
inner += G._6svgText(ox + nc * s / 2, oy + nr * s + 22, 'FACE ↑ (on regarde depuis ce côté)', { size: 10, fill: '#dc2626', weight: '800' });
const fig = this._6svg(nc * s + 2 * ox + 40, nr * s + oy + 34, inner, 260).replace('<svg ', `<svg role="img" aria-label="Vue de dessus codée, FACE en bas : hauteurs des piles, rangée du fond d'abord : ${h.map(r => r.join(', ')).join(' ; ')}." `);
const tot = sum(h.flat());
const face = [...Array(nc).keys()].map(c => Math.max(...h.map(r => r[c])));
return this._6E_q('6G5', 3, {
title: ask === 'total' ? 'Vue de dessus codée : compter les cubes' : 'Vue de dessus codée : vue de face',
statement: `Voici la vue de dessus d'un assemblage de cubes identiques posé sur une table. Le nombre écrit dans chaque case indique combien de cubes sont empilés à cet endroit.\n${fig}\n**${ask === 'total' ? 'Combien de cubes compte cet assemblage ?' : 'Combien de carrés voit-on sur la vue de face (côté marqué FACE) ?'}**`,
type: 'exact', answer: String(ask === 'total' ? tot : sum(face)), placeholder: 'Ex : 12',
hint1: ask === 'total' ? 'Chaque nombre est la hauteur d’une pile : il faut tenir compte de toutes les piles.' : 'Sur la vue de face, chaque colonne de la grille (de gauche à droite) devient une colonne de carrés : seule la pile la plus haute de cette colonne compte.',
hint2: ask === 'total' ? 'Le nombre de cubes d’un assemblage est la somme des hauteurs de toutes ses piles.' : 'Une vue de face ne montre pas la profondeur : les piles situées les unes derrière les autres se cachent.',
solution: ask === 'total'
? `**Étape 1 :** on additionne les hauteurs ligne par ligne : ${h.map(r => `$${r.join(' + ')} = ${sum(r)}$`).join(' ; ')}.\n**Étape 2 :** $${h.map(r => sum(r)).join(' + ')} = ${tot}$.\n**Conclusion :** l'assemblage compte $${tot}$ cubes.`
: `**Étape 1 :** pour chaque colonne (de gauche à droite), on garde la plus grande hauteur : $${face.join('$, $')}$.\n**Étape 2 :** $${face.join(' + ')} = ${sum(face)}$.\n**Conclusion :** on voit $${sum(face)}$ carrés sur la vue de face.`,
skill: 'Représenter',
_v: { k: '6G5.cotee', h, ask }
});
});
G._6X_add('6G5', 3, function () {
const mode = this.randChoice(['code', 'code', 'iso']), side = this.randChoice(['gauche', 'droite']);
let h, rows, cols;
if (mode === 'code') {
const nr = this.randInt(2, 3), nc = this.randInt(2, 3);
do {
h = Array.from({ length: nr }, () => Array.from({ length: nc }, () => this.randInt(1, 4)));
rows = h.map(r => Math.max(...r));
} while (rows.join() === rows.slice().reverse().join());
cols = h[0].map((_, c) => Math.max(...h.map(r => r[c])));
} else {
do {
h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
rows = h[0].map((_, j) => Math.max(...h.map(col => col[j])));
cols = h.map(col => Math.max(...col));
} while (Math.min(...rows, ...cols) < 1 || rows.join() === rows.slice().reverse().join());
}
let fig;
if (mode === 'code') {
const s = 30, ox = 30, oy = 22, nr = h.length, nc = h[0].length;
const g = gridBase(nc, nr, s, ox, oy);
let inner = '';
for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
inner += `<rect x="${g.X(c)}" y="${g.Y(r)}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>`;
inner += G._6svgText(g.X(c) + s / 2, g.Y(r) + s / 2 + 5, String(h[r][c]), { size: 14, weight: '800', fill: '#1e3a8a' });
}
inner += G._6svgText(ox + nc * s / 2, oy + nr * s + 22, 'FACE ↑', { size: 11, fill: '#dc2626', weight: '800' });
fig = this._6svg(nc * s + 2 * ox, nr * s + oy + 34, inner, 200).replace('<svg ', `<svg role="img" aria-label="Vue de dessus codée, FACE en bas : hauteurs des piles, rangée du fond d'abord : ${h.map(r => r.join(', ')).join(' ; ')}." `);
} else {
fig = this._6E_iso(h, true);
}
const gauche = rows.slice(), droite = rows.slice().reverse();
const cible = side === 'gauche' ? gauche : droite, miroir = side === 'gauche' ? droite : gauche;
const cands = [cible, miroir];
const tryAdd = a => { if (cands.length < 4 && !cands.some(c => c.join() === a.join())) cands.push(a); };
tryAdd(cols);
while (cands.length < 4) {
const v = this.randChoice([cible, miroir]).slice(), i = this.randInt(0, v.length - 1);
v[i] += v[i] >= 4 ? -1 : (v[i] <= 1 ? 1 : this.randChoice([-1, 1]));
tryAdd(v);
}
const order = this.shuffle(cands), common = Math.max(...order.flat());
const LET = 'ABCD';
let inner = '', x = 0;
order.forEach((c, i) => {
const v = viewSvg(c, `Vue ${LET[i]}`, 16, common);
inner += `<g transform="translate(${x},0)">${v.inner}</g>`;
x += v.w + 14;
});
const views = this._6svg(x - 14, 30 + common * 16, inner, 340).replace('<svg ', `<svg role="img" aria-label="Quatre vues, hauteurs des colonnes de gauche à droite. ${order.map((c, i) => `Vue ${LET[i]} : ${c.join(', ')}.`).join(' ')}" `);
const correct = `Vue ${LET[order.indexOf(cible)]}`;
return this._6E_mcq('6G5', 3, {
title: `Reconnaître la vue de ${side}`,
statement: `${mode === 'code' ? 'Voici la vue de dessus d\'un assemblage de cubes identiques posé sur une table. Le nombre écrit dans chaque case indique combien de cubes sont empilés à cet endroit.' : 'Voici un assemblage de cubes identiques posé sur une table.'} La gauche et la droite sont celles d'une personne placée du côté marqué FACE.\n${fig}\nVoici quatre dessins.\n${views}\n**Lequel est la vue de ${side} de cet assemblage ?**`,
placeholder: '',
hint1: 'La vue de gauche et la vue de droite montrent les rangées, du fond jusqu\'au devant : dans chaque rangée, seule la pile la plus haute compte.',
hint2: `Place-toi à ${side} de l'assemblage : la rangée de devant se trouve alors ${side === 'gauche' ? 'à ta droite' : 'à ta gauche'}.`,
solution: `**Étape 1 :** dans chaque rangée, du fond vers le devant, on garde la pile la plus haute : $${rows.join('$, $')}$.\n**Étape 2 :** placé à ${side}, on a la rangée de devant ${side === 'gauche' ? 'à sa droite et le fond à sa gauche' : 'à sa gauche et le fond à sa droite'}. De gauche à droite, les colonnes de la vue de ${side} ont donc pour hauteurs $${cible.join('$, $')}$.\n**Conclusion :** la vue de ${side} est la ${correct.replace('Vue', 'vue')}.`,
skill: 'Représenter',
_v: { k: '6G5.vuelat', mode, h, side, cands: order }
}, correct, LET.split('').map(l => `Vue ${l}`).filter(o => o !== correct));
});
G._6X_origWeight('6G5', 4, 1);
G._6X_add('6G5', 4, function () {
let f, s;
do {
f = Array.from({ length: this.randInt(2, 4) }, () => this.randInt(1, 4));
s = Array.from({ length: this.randInt(2, 3) }, () => this.randInt(1, 4));
} while (Math.max(...f) !== Math.max(...s) || Math.max(...f) < 2);
const vf = viewSvg(f, 'Vue de face'), vs = viewSvg(s, 'Vue de droite');
const inner = vf.inner + `<g transform="translate(${vf.w + 24},0)">${vs.inner}</g>`;
const W = vf.w + 24 + vs.w, H = Math.max(vf.h, vs.h);
const fig = this._6svg(W, H + 6, inner, 300).replace('<svg ', `<svg role="img" aria-label="Hauteurs des colonnes, de gauche à droite. Vue de face : ${f.join(', ')}. Vue de droite : ${s.join(', ')}." `);
let max = 0;
for (const a of f) for (const b of s) max += Math.min(a, b);
return this._6E_q('6G5', 4, {
title: 'Nombre maximal de cubes d’après deux vues',
statement: `Un assemblage de cubes identiques est posé sur une table. Sa vue de dessus est un rectangle plein de $${f.length}$ carrés de large et $${s.length}$ carrés de profondeur (chaque emplacement porte au moins un cube). Voici sa vue de face et sa vue de droite.\n${fig}\n**Quel est le nombre maximal de cubes que peut contenir cet assemblage ?**`,
type: 'exact', answer: String(max), placeholder: 'Ex : 15',
hint1: 'Chaque emplacement de la vue de dessus est à la croisée d’une colonne de la vue de face et d’une colonne de la vue de droite : sa pile ne peut dépasser aucune des deux hauteurs.',
hint2: 'Une vue de face (ou de droite) montre, pour chaque colonne, la hauteur de la pile la plus haute de cette rangée.',
solution: `**Étape 1 :** chaque pile est dans une colonne de la vue de face et dans une rangée de la vue de droite. Sa hauteur est au plus le plus petit des deux nombres.\n**Étape 2 :** on additionne ces maximums :\n${s.map(b => `• rangée de hauteur $${b}$ : $${f.map(a => Math.min(a, b)).join(' + ')} = ${sum(f.map(a => Math.min(a, b)))}$`).join('\n')}\n**Étape 3 :** total $= ${s.map(b => sum(f.map(a => Math.min(a, b)))).join(' + ')} = ${max}$ (et cet assemblage a bien les deux vues demandées).\n**Conclusion :** au maximum $${max}$ cubes.`,
skill: 'Chercher',
_v: { k: '6G5.maxvues', f, s }
});
});
G._6X_add('6G5', 4, function () {
const L = this.randInt(4, 15), l = this.randInt(2, Math.min(12, L - 1)), hh = this.randInt(2, 10);
const A = 2 * (L * l + l * hh + L * hh);
return this._6E_q('6G5', 4, {
title: 'Aire du patron d’un pavé droit',
statement: `On découpe dans du carton le patron d'un pavé droit de $${L}$ cm de long, $${l}$ cm de large et $${hh}$ cm de haut (sans languettes de collage). **Quelle est l'aire du patron, en cm² ?**`,
type: 'exact', answer: String(A), placeholder: 'Ex : 148',
hint1: 'Le patron est formé des 6 faces du pavé : repère les faces identiques deux à deux et calcule l’aire de chaque sorte de face.',
hint2: 'Un pavé droit a 6 faces rectangulaires, opposées deux à deux et superposables ; l’aire d’un rectangle est longueur × largeur.',
solution: `**Étape 1 :** deux faces de $${L}$ cm sur $${l}$ cm : $2 \\times ${L * l} = ${2 * L * l}$ cm².\n**Étape 2 :** deux faces de $${l}$ cm sur $${hh}$ cm : $2 \\times ${l * hh} = ${2 * l * hh}$ cm².\n**Étape 3 :** deux faces de $${L}$ cm sur $${hh}$ cm : $2 \\times ${L * hh} = ${2 * L * hh}$ cm².\n**Conclusion :** aire du patron $= ${2 * L * l} + ${2 * l * hh} + ${2 * L * hh} = ${A}$ cm².`,
skill: 'Modéliser',
_v: { k: '6G5.airepatron', L, l, h: hh }
});
});
G._6X_add('6G5', 4, function () {
const n = this.randInt(4, 15), pile = Math.random() < 0.5, kind = pile ? 'pile' : 'rangee', ask = this.randChoice(pile ? ['vues', 'vues', 'cachees', 'cubes', 'cubes'] : ['vues', 'mur', 'mur', 'cachees', 'cubes']);
const mur = ask === 'mur', k = pile ? 4 : mur ? 2 : 3, bout = pile ? 1 : 2, vues = k * n + bout, ans = ask === 'cubes' ? n : ask === 'cachees' ? 6 * n - vues : vues;
const combien = ask === 'cubes' ? 'des' : `$${n}$`, REGLE = '(Les faces collées entre deux cubes et les faces posées sur la table ne sont pas visibles.)';
const pose = pile ? `On empile ${combien} cubes identiques les uns sur les autres pour former une tour posée sur une table. On peut tourner autour de la tour.`
: `On aligne ${combien} cubes identiques, côte à côte, sur une table pour former une rangée. ${mur ? 'Toute la face arrière de la rangée est collée à un mur.' : 'On peut tourner autour de la rangée.'}`;
const question = ask === 'cubes' ? `On compte $${vues}$ faces de petits cubes visibles. **Combien de cubes a-t-on utilisés ?** ${REGLE}` : ask === 'cachees' ? `**Combien de faces de petits cubes ne sont pas visibles ?** ${REGLE}` : `**Combien de faces de petits cubes sont visibles ?** ${mur ? '(Les faces collées entre deux cubes, posées sur la table ou collées au mur ne sont pas visibles.)' : REGLE}`;
const COTES = pile ? `chaque cube montre ses $4$ faces latérales (devant, derrière, gauche, droite)` : mur ? 'chaque cube montre sa face du dessus et sa face avant' : 'chaque cube montre sa face du dessus, sa face avant et sa face arrière', BOUT = pile ? 'on voit en plus la face du dessus du cube le plus haut : $1$ face' : 'on voit aussi les deux faces des extrémités de la rangée : $2$ faces';
const erreurs = ask === 'cubes' ? [[vues, 'C\'est le nombre de faces visibles. Combien de faces chaque cube montre-t-il ?'], [vues - bout, pile ? 'Tu as retiré la face du dessus. Il reste les faces du tour : combien y en a-t-il par cube ?' : 'Tu as retiré les faces des extrémités. Il reste à partager les autres entre les cubes.'], [vues / 6, 'Chaque cube a six faces, mais elles ne se voient pas toutes.'], [n + 1, 'Vérifie avec ce nombre de cubes : combien de faces verrait-on ?'], [n - 1, 'Vérifie avec ce nombre de cubes : combien de faces verrait-on ?']]
: ask === 'cachees' ? [[vues, 'Ce sont les faces visibles. On demande les autres.'], [6 * n, 'Ce sont toutes les faces des cubes. Certaines sont visibles : retire-les.'], [2 * (n - 1), pile ? 'As-tu pensé à la face posée sur la table ?' : 'As-tu pensé aux faces posées sur la table ?'], [n - 1, 'À chaque contact entre deux cubes, combien de faces sont cachées ?'], ...(pile ? [] : [[n, 'Tu as compté les faces posées sur la table. Pense aussi aux faces collées entre les cubes.']])]
: [[6 * n, 'Tu as compté toutes les faces des cubes. Certaines sont collées ou posées sur la table.'], [k * n, pile ? 'Tu as compté les faces du tour. En vois-tu d\'autres, en regardant d\'en haut ?' : 'En vois-tu d\'autres, aux extrémités de la rangée ?'], ...(mur ? [[3 * n + 2, 'As-tu compté les faces de derrière ? Elles sont collées au mur.'], [3 * n, 'As-tu compté les faces de derrière ? Elles sont collées au mur.']] : []), ...(pile ? [[4 * n + 2, 'La face posée sur la table ne se voit pas : l\'as-tu comptée ?']] : []), [5 * n, 'Tu as retiré une seule face à chaque cube. Compte plutôt direction par direction.']], vus = [ans];
const h = Array.from({ length: Math.min(n, 6) }, () => [1]);
return this._6E_q('6G5', 4, {
title: pile ? 'Faces visibles d’une tour de cubes' : 'Faces visibles d’une rangée de cubes',
statement: `${pose} ${question}${!pile && n <= 6 && ask !== 'cubes' && !mur ? `\n${this._6E_iso(h)}` : ''}`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 13',
fautes: erreurs.filter(([x]) => Number.isInteger(x) && x > 0 && !vus.includes(x) && vus.push(x)).map(([x, m]) => ({ a: String(x), m })),
hint1: ask === 'cubes' ? 'Fais des essais avec 1 cube, 2 cubes, 3 cubes : combien de faces visibles ajoute-t-on à chaque nouveau cube ?' : 'Commence par de petits cas (1 cube, 2 cubes, 3 cubes) et cherche la régularité, ou compte direction par direction (dessus, devant, derrière, côtés).',
hint2: ask === 'cubes' ? `Mets à part ${pile ? 'la face du dessus de la tour' : 'les deux faces des extrémités'}. Les autres faces visibles sont réparties également entre les cubes.` : 'Un cube a 6 faces. Quand deux cubes sont collés, deux faces (une de chaque cube) deviennent invisibles.',
solution: ask === 'cubes'
? `**Étape 1 :** ${BOUT}. Il reste $${vues} - ${bout} = ${k * n}$ faces.\n**Étape 2 :** ${COTES}, soit $${k}$ faces par cube : $${k * n} \\div ${k} = ${n}$.\n**Conclusion :** on a utilisé $${n}$ cubes.`
: `**Étape 1 :** ${COTES} : $${k} \\times ${n} = ${k * n}$ faces.\n**Étape 2 :** ${BOUT}. Cela fait $${k * n} + ${bout} = ${vues}$ faces visibles.\n${ask === 'cachees' ? `**Étape 3 :** les cubes ont en tout $6 \\times ${n} = ${6 * n}$ faces : $${6 * n} - ${vues} = ${ans}$.\n**Conclusion :** $${ans}$ faces ne sont pas visibles.` : `**Conclusion :** $${ans}$ faces visibles.`}`,
skill: 'Chercher',
_v: { k: '6G5.visibles', n, kind, ask }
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
erreur_6G5() {
const k = rnd(1, 3), a = rnd(3, 12), e = rnd(2, 9), m = k === 1 ? pick([6, 8]) : 12, F = k === 2 ? 12 + a : m * a, T = k === 3 ? F - e : F + e;
return {
type: 'relations', sujet: 'arêtes d\'un cube', intro: `${nom()} construit en fil de fer un cube d'arête $${a}$ cm. Pour les attaches, il faut $${e}$ cm de fil en plus. On cherche la longueur totale de fil nécessaire.`, fausse: k,
lignes: [{ t: `Un cube a $${m}$ arêtes.`, c: `${m} = 12` }, { t: `Pour les arêtes, il faut $${m} ${k === 2 ? '+' : '\\times'} ${a} = ${F}$ cm de fil.`, c: `${F} = ${12 * a}` }, { t: `Avec les attaches, il faut $${F} ${k === 3 ? '-' : '+'} ${e} = ${T}$ cm de fil.`, c: `${T} = ${12 * a + e}` }],
pourquoi: [`$${m}$, c'est le nombre de ${m === 6 ? 'faces' : 'sommets'}. Un cube a $12$ arêtes : $4$ en haut, $4$ en bas et $4$ verticales.`, `Il y a $12$ arêtes de $${a}$ cm chacune : on multiplie, on n'additionne pas.`, 'Le fil des attaches s\'ajoute à celui des arêtes : il en faut plus, pas moins.'][k - 1],
correction: `$12 \\times ${a} = ${12 * a}$ cm pour les arêtes, puis $${12 * a} + ${e} = ${12 * a + e}$ cm de fil en tout.`,
demande: 'Quelle longueur totale de fil faut-il, en centimètres ?', reponse: 12 * a + e, cible: `12*${a}+${e}`,
indice: 'Combien un cube a-t-il de faces, d\'arêtes et de sommets ?', indice2: 'Compte les arêtes du dessus, celles du dessous, puis celles qui les relient. Vérifie ensuite chaque opération.'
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
const liste = G.atelier.liste;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const fleche = G.atelierFigures.fleche;
const point = G.atelierFigures.point;
const range = (n) => [...Array(n).keys()];
const somme = (l) => l.reduce((s, x) => s + x, 0);
const pi = Math.PI, CACHE = { d: '5 4', w: 1.5, c: C.gris };
const P3 = (x, y, u) => (c, l, k) => [x + (c - l) * u * 0.866, y + (c + l) * u / 2 - k * u];
const face = (P, [c, f]) => polygone(P, { fond: C.fond, f: 1, w: 1.1 }) + polygone(P, { fond: c, f, w: 1.1 });
const BLEU = (c, l, k, s) => [C.bleu, [0.14, 0.36, 0.62][s]];
const cubes = (h, x, y, u, teinte = BLEU) => {
const p = P3(x, y, u), H = (c, l) => (h[l] && h[l][c]) || 0, tout = [];
h.forEach((li, l) => li.forEach((n, c) => range(n).forEach((k) => tout.push([c, l, k]))));
return tout.sort((a, b) => somme(a) - somme(b)).map(([c, l, k]) => (H(c, l) === k + 1 ? face([p(c, l, k + 1), p(c + 1, l, k + 1), p(c + 1, l + 1, k + 1), p(c, l + 1, k + 1)], teinte(c, l, k, 0)) : '')
+ (H(c, l + 1) <= k ? face([p(c, l + 1, k), p(c + 1, l + 1, k), p(c + 1, l + 1, k + 1), p(c, l + 1, k + 1)], teinte(c, l, k, 1)) : '')
+ (H(c + 1, l) <= k ? face([p(c + 1, l, k), p(c + 1, l + 1, k), p(c + 1, l + 1, k + 1), p(c + 1, l, k + 1)], teinte(c, l, k, 2)) : '')).join('');
};
const dites = (h) => `rangée du fond d'abord, chaque rangée de gauche à droite : ${h.map((l) => l.join(', ')).join(' ; ')}`;
const dessin = (h, u = 26) => {
const p = P3(0, 0, u), nl = h.length, nc = h[0].length, M = p(nc / 2, nl, 0);
return fig(`Assemblage de cubes en perspective. Hauteurs des piles, ${dites(h)}.`, cubes(h, 0, 0, u) + fleche([M[0] - 34, M[1] + 22], [M[0] - 10, M[1] + 7], { c: C.rouge, w: 2.2 }) + T(M[0] - 40, M[1] + 38, 'devant', { c: C.rouge, t: 13 }));
};
const cases = (h, x, y, u, code) => h.map((l, i) => l.map((n, c) => (code ? rect(x + c * u, y + i * u, u, u, { fond: C.bleu, f: 0.12, w: 1.4 }) + T(x + (c + 0.5) * u, y + (i + 0.5) * u + 5, n, { t: 15, g: 700 }) : n ? rect(x + c * u, y + i * u, u, u, { fond: C.bleu, f: 0.3, w: 1.4 }) : '')).join('')).join('');
const code = (h) => fig(`Vue de dessus codée : hauteurs des piles, ${dites(h)}.`, cases(h, 0, 0, 34, true) + fleche([h[0].length * 17, h.length * 34 + 24], [h[0].length * 17, h.length * 34 + 5], { c: C.rouge, w: 2.2 }) + T(h[0].length * 17, h.length * 34 + 40, 'devant', { c: C.rouge, t: 13 }));
const tas = (nl, nc, hm) => { const h = []; range(nl).forEach((l) => { h.push([]); range(nc).forEach((c) => { const m = Math.min(l ? h[l - 1][c] : hm, c ? h[l][c - 1] : hm); h[l].push(l + c ? rnd(0, m) : m); }); }); return h; };
const total = (h) => somme(h.map(somme));
const auSol = (h) => h.flat().filter((x) => x > 0).length;
const etage = (h, k) => h.flat().filter((x) => x >= k).length;
const descend = (h) => h.every((l, i) => l.every((n, c) => n >= 0 && (!i || h[i - 1][c] >= n) && (!c || l[c - 1] >= n)));
const visible = (h, c, l, k) => { const H = (a, b) => (h[b] && h[b][a]) || 0; return H(c, l) === k + 1 || H(c + 1, l) <= k || H(c, l + 1) <= k; };
const vus = (h, garde = () => true) => { let n = 0; h.forEach((li, l) => li.forEach((m, c) => range(m).forEach((k) => { if (garde(k) && visible(h, c, l, k)) n++; }))); return n; };
const facade = (h) => h[0].map((_, c) => Math.max(...h.map((l) => l[c])));
const cote = (h) => h.map((l) => Math.max(...l));
const memes = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const plein = (a, b, c) => range(b).map(() => Array(a).fill(c));
const PATRONS = [
[[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]],
[[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]],
[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]],
[[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
const cale = (n) => { const a = Math.min(...n.map((p) => p[0])), b = Math.min(...n.map((p) => p[1])); return n.map(([x, y]) => [x - a, y - b]); };
const tourne = (n) => { let c = n, k = rnd(0, 3); if (rnd(0, 1)) c = c.map(([x, y]) => [-x, y]); while (k--) c = c.map(([x, y]) => [-y, x]); return cale(c); };
const plie = (n) => {
const r = Array(n.length).fill(null), file = [[0, 1, 2, 3]];
while (file.length) {
const [i, u, v, w] = file.shift(); if (r[i]) continue; r[i] = w;
n.forEach(([x, y], j) => { const a = x - n[i][0], b = y - n[i][1]; if (Math.abs(a) + Math.abs(b) !== 1) return; file.push(a === 1 ? [j, w, v, -u] : a === -1 ? [j, -w, v, u] : b === 1 ? [j, u, w, -v] : [j, u, -w, v]); });
}
return r;
};
const bon = (n) => { const r = plie(n); return r.every((x) => x) && new Set(r).size === n.length; };
const voisins = ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
const PAIRE = [C.bleu, C.orange, C.vert];
const ditPatron = (n, noms) => [...new Set(n.map((p) => p[1]))].sort((a, b) => a - b).map((y) => `ligne ${y + 1} : ${n.map((p, i) => [p, noms && noms[i]]).filter(([p]) => p[1] === y).sort((a, b) => a[0][0] - b[0][0]).map(([p, s]) => `colonne ${p[0] + 1}${s ? ` (${s})` : ''}`).join(', ')}`).join(' ; ');
const patron = (n, u, noms, couleur = () => C.bleu) => n.map(([x, y], i) => rect(x * u, y * u, u, u, { fond: couleur(i), f: 0.28, w: 1.6 }) + (noms ? T((x + 0.5) * u, (y + 0.5) * u + 5, noms[i], { t: 15, g: 700 }) : '')).join('');
const polyedre = (n, pyr, l = 58, H = 88) => {
const f0 = { 3: 0.25, 4: 0.5, 5: 0.2, 6: 0.3 }[n], B = range(n).map((i) => { const t = f0 + 2 * pi * i / n; return [l * Math.cos(t), l * 0.36 * Math.sin(t)]; });
const haut = pyr ? B.map(() => [0, -H]) : B.map(([x, y]) => [x, y - H]), sv = (i) => (i + 1) % n;
const vu = range(n).map((i) => { const [a, b, c] = [B[i], B[sv(i)], haut[i]]; return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0; });
const t = (a, b, v) => L(...a, ...b, v ? { w: 2 } : CACHE);
return range(n).filter((i) => vu[i]).map((i) => polygone(pyr ? [B[i], B[sv(i)], haut[i]] : [B[i], B[sv(i)], haut[sv(i)], haut[i]], { fond: C.bleu, f: 0.14, w: 0 })).join('') + (pyr ? '' : polygone(haut, { fond: C.bleu, f: 0.08 }))
+ range(n).map((i) => t(B[i], B[sv(i)], vu[i]) + t(B[i], haut[i], vu[i] || vu[(i + n - 1) % n])).join('');
};
const NOMS_BASE = { 3: 'un triangle', 4: 'un carré', 5: 'un pentagone, à 5 côtés', 6: 'un hexagone, à 6 côtés' };
const arc = (x, y, a, e, de, fin, o) => ligne(range(25).map((i) => { const t = de + (fin - de) * i / 24; return [x + a * Math.cos(t), y + e * Math.sin(t)]; }), o);
const rond = (x, y, a, e) => arc(x, y, a, e, 0, pi) + arc(x, y, a, e, pi, 2 * pi, CACHE);
const boite = (w, h, d) => polygone([[0, 0], [w, 0], [w, h], [0, h]], { fond: C.bleu, f: 0.12 }) + polygone([[0, 0], [d, -d / 2], [w + d, -d / 2], [w, 0]], { fond: C.bleu, f: 0.06 }) + polygone([[w, 0], [w + d, -d / 2], [w + d, h - d / 2], [w, h]], { fond: C.bleu, f: 0.22 })
+ ligne([[0, h], [d, h - d / 2], [d, -d / 2]], CACHE) + L(d, h - d / 2, w + d, h - d / 2, CACHE);
const SOLIDES = [
() => { const a = rnd(64, 92); return ['un cube', 'six faces carrées', boite(a, a, a / 2)]; },
() => { const [w, h, d] = pick([[130, 46, 44], [54, 104, 34], [110, 66, 60], [70, 40, 74]]), k = rnd(90, 110) / 100; return ['un pavé droit', 'six faces rectangulaires, qui ne sont pas toutes des carrés', boite(w * k, h * k, d * k)]; },
() => { const n = pick([3, 5, 6]), k = rnd(50, 64); return ['un prisme droit', `deux bases superposables, chacune est ${NOMS_BASE[n]}, reliées par des rectangles`, polyedre(n, false, k, rnd(60, 100))]; },
() => { const k = rnd(90, 115) / 100, p = (x, y) => [x * k, y * k], [A, B, S, D, E, U] = [p(0, 74), p(64, 74), p(32, 18), p(66, 44), p(130, 44), p(98, -12)]; return ['un prisme droit', 'deux bases triangulaires superposables, reliées par trois rectangles', polygone([A, B, S], { fond: C.bleu, f: 0.12 }) + polygone([S, U, E, B], { fond: C.bleu, f: 0.2 }) + ligne([A, D, E], CACHE) + L(...D, ...U, CACHE)]; },
() => { const n = pick([3, 4, 5, 6]); return ['une pyramide', `une seule base, qui est ${NOMS_BASE[n]}, et des faces triangulaires qui se rejoignent en un point`, polyedre(n, true, rnd(54, 66), rnd(80, 115))]; },
() => { const a = rnd(34, 56), h = pick([18, 70, 96]); return ['un cylindre', 'deux disques superposables reliés par une surface courbe', rect(-a, 0, 2 * a, h, { fond: C.bleu, f: 0.12, w: 0 }) + arc(0, 0, a, a * 0.3, 0, 2 * pi) + rond(0, h, a, a * 0.3) + L(-a, 0, -a, h) + L(a, 0, a, h)]; },
() => { const a = rnd(28, 40), l = rnd(80, 120); return ['un cylindre', 'deux disques superposables reliés par une surface courbe, posé sur le côté', rect(0, -a, l, 2 * a, { fond: C.bleu, f: 0.12, w: 0 }) + arc(l, 0, a * 0.3, a, 0, 2 * pi) + arc(0, 0, a * 0.3, a, pi / 2, 3 * pi / 2) + arc(0, 0, a * 0.3, a, -pi / 2, pi / 2, CACHE) + L(0, -a, l, -a) + L(0, a, l, a)]; },
() => { const a = rnd(36, 54), h = rnd(74, 110); return ['un cône', 'un disque et une surface courbe qui se termine en pointe', polygone([[-a, h], [0, 0], [a, h]], { fond: C.bleu, f: 0.12, w: 0 }) + rond(0, h, a, a * 0.28) + L(0, 0, -a, h) + L(0, 0, a, h)]; },
() => { const a = rnd(34, 48), h = rnd(80, 110); return ['un cône', 'un disque en haut et une surface courbe qui se termine en pointe, vers le bas', polygone([[-a, 0], [0, h], [a, 0]], { fond: C.bleu, f: 0.12, w: 0 }) + arc(0, 0, a, a * 0.28, 0, 2 * pi) + L(-a, 0, 0, h) + L(a, 0, 0, h)]; },
() => { const a = rnd(38, 56); return ['une boule', 'une seule surface courbe, sans arête ni sommet', cercle(0, 0, a, { fond: C.bleu, f: 0.12 }) + rond(0, 0, a, a * 0.28)]; }
];
const TRAITS = {
'un cube': 'Un cube a six faces, toutes carrées. Regarde les faces de ce solide.',
'un pavé droit': 'Un pavé droit a six faces rectangulaires. Regarde la forme de chaque face de ce solide.',
'un prisme droit': 'Un prisme droit n\'a que des faces planes : deux bases superposables, reliées par des rectangles. Compare avec ce solide.',
'une pyramide': 'Une pyramide a une seule base, et des faces triangulaires qui se rejoignent en un point. Vois-tu ici de telles faces ?',
'un cylindre': 'Un cylindre a deux disques superposables et une surface courbe. Combien de disques vois-tu ici ?',
'un cône': 'Un cône a un disque et une surface courbe qui finit en pointe. Cherche ces deux éléments sur le dessin.',
'une boule': 'Une boule n\'a aucune face plane. Ce solide en a-t-il une ?'
};
const PROCHES = { 'un cube': ['une pyramide', 'un cylindre', 'une boule'], 'un pavé droit': ['un cube', 'une pyramide', 'un cylindre'], 'un prisme droit': ['une pyramide', 'un cône', 'un cube', 'un cylindre'], 'une pyramide': ['un cône', 'un prisme droit', 'un cube'], 'un cylindre': ['un cône', 'un prisme droit', 'une boule'], 'un cône': ['une pyramide', 'un cylindre', 'une boule'], 'une boule': ['un cylindre', 'un cône', 'un cube'] };
const CO = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 0, 1], D: [0, 0, 1], E: [0, 1, 0], F: [1, 1, 0], G: [1, 1, 1], H: [0, 1, 1] };
const dir = (s, t) => { const d = [0, 1, 2].filter((i) => CO[s][i] !== CO[t][i]); return d.length === 1 ? d[0] : -1; };
const VUS = 'As-tu compté seulement les cubes que l\'on voit ? Sous un cube posé en hauteur, il y a d\'autres cubes.';
const PILES = 'C\'est le nombre de piles. Une pile peut avoir plusieurs cubes : regarde sa hauteur.';
const CARRES = 'As-tu compté des petits carrés sur les faces ? Un même cube peut en montrer plusieurs. Compte les cubes.';
const reconnues = (q, o) => {
const dit = [...q.statement.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]).join(' '), s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\\,/g, '');
const titre = q.title.replace(/^Défi : /, '').replace(/’/g, '\''), n = (re, t = s) => { const m = t.match(re); return m ? m.slice(1).map((x) => +x.replace('{,}', '.')) : []; };
const nb = [...s.matchAll(/\$(\d+(?:\{,\}\d+)?)\$/g)].map((m) => +m[1].replace('{,}', '.'));
const grille = (re) => { const m = dit.match(re); return m && m[1].split(';').map((l) => l.split(',').map(Number)); };
const g = grille(/Hauteurs des piles, de l'arrière vers l'avant droit : ([\d, ;]+)/), h = g && g[0].map((_, j) => g.map((l) => l[j]));
const c = grille(/hauteurs des piles, rangée du fond d'abord : ([\d, ;]+)/);
const D = (x) => o.decimal(x);
const bons = q.options && q.options[q.correctIndex];
switch (titre) {
case 'Reconnaître un solide d\'après sa description':
return Object.keys(TRAITS).map((k) => ({ a: k, m: { 'un cube': 'Un cube a six faces, toutes carrées. Relis la description : est-ce bien cela ?', 'un pavé droit': 'Un pavé droit a six faces rectangulaires et aucune surface courbe. Compare avec la description.', 'un prisme droit': 'Un prisme droit a deux bases superposables, reliées par des rectangles. Compare avec la description.', 'une pyramide': 'Une pyramide a une seule base, et des faces triangulaires qui se rejoignent en un point. Compare avec la description.', 'un cylindre': 'Un cylindre a deux disques et une surface courbe. Compare avec la description.', 'un cône': 'Un cône a un seul disque et une surface courbe qui finit en pointe. Compare avec la description.', 'une boule': 'Une boule n\'a aucune face plane et aucune pointe. Compare avec la description.' }[k] }));
case 'Compter les cubes d\'un pavé': case 'Compter les cubes d\'un assemblage':
if (!h) return [];
return [{ a: vus(h), m: VUS }, { a: auSol(h), m: PILES }, { a: somme(facade(h)) + somme(cote(h)) + auSol(h), m: CARRES }]
.concat(/pavé/.test(titre) ? [{ a: h.length + h[0].length + h[0][0], m: 'Tu as additionné les trois dimensions. Compte les cubes d\'une couche, puis multiplie par le nombre de couches.' }] : []);
case 'Longueur totale des arêtes d\'un cube':
return [{ a: D(6 * nb[0]), m: '$6$, c\'est le nombre de faces d\'un cube. Combien a-t-il d\'arêtes ?' }, { a: D(8 * nb[0]), m: '$8$, c\'est le nombre de sommets d\'un cube. Combien a-t-il d\'arêtes ?' }, { a: D(9 * nb[0]), m: 'Tu as compté seulement les arêtes visibles sur un dessin. Il y en a trois autres, cachées.' }, { a: D(4 * nb[0]), m: 'C\'est le tour d\'une seule face. Il faut toutes les arêtes du cube.' }, { a: D(12 + nb[0]), m: 'Tu as additionné. Chaque arête a la même longueur : c\'est une multiplication.' }];
case 'Faces, arêtes et sommets': case 'Éléments du cube': {
const quoi = (s.match(/(faces|arêtes|sommets)/) || [])[1], R = { faces: 6, 'arêtes': 12, sommets: 8 };
return Object.keys(R).filter((k) => k !== quoi).map((k) => ({ a: R[k], m: `C'est le nombre ${k === 'arêtes' ? 'd\'arêtes' : `de ${k}`}. On demande le nombre ${quoi === 'arêtes' ? 'd\'arêtes' : `de ${quoi}`}.` }))
.concat([{ a: { faces: 3, 'arêtes': 9, sommets: 7 }[quoi], m: 'Sur un dessin en perspective, une partie du solide est cachée. As-tu compté aussi ce que l\'on ne voit pas ?' }, { a: 4, m: 'As-tu regardé une seule face ? Compte sur tout le solide : en haut, en bas, puis sur les côtés.' }]);
}
case 'Vue de dessus d\'un assemblage':
return h ? [{ a: total(h), m: 'C\'est le nombre de cubes. Vue de dessus, une pile de plusieurs cubes montre un seul carré.' }, { a: vus(h), m: 'As-tu compté des cubes ? Vue de dessus, une pile montre un seul carré, quelle que soit sa hauteur.' }, { a: h.length * h[0].length, m: 'As-tu compté des places vides ? Un carré correspond à une pile d\'au moins un cube.' }, { a: somme(facade(h)), m: 'C\'est la vue de face. On regarde ici depuis le dessus.' }, { a: somme(cote(h)), m: 'C\'est la vue de côté. On regarde ici depuis le dessus.' }] : [];
case 'Vue de face d\'un assemblage':
return h ? [{ a: total(h), m: 'C\'est le nombre de cubes de l\'assemblage. De face, des cubes sont cachés derrière d\'autres.' }, { a: auSol(h), m: 'C\'est le nombre de piles, donc la vue de dessus. On regarde ici de face.' }, { a: somme(cote(h)), m: 'C\'est ce que l\'on voit de l\'autre côté. Place-toi du côté marqué FACE.' }, { a: somme(h[h.length - 1]), m: 'Tu as compté seulement la rangée de devant. Derrière, des piles plus hautes dépassent.' }, { a: h[0].length, m: 'C\'est le nombre de colonnes. Compte tous les carrés, jusqu\'en haut de chaque colonne.' }] : [];
case 'Vue de dessus codée : vue de face':
return c ? [{ a: total(c), m: 'C\'est le nombre de cubes de l\'assemblage. De face, une pile cache celles qui sont derrière elle si elles ne sont pas plus hautes.' }, { a: somme(c[c.length - 1]), m: 'Tu as compté seulement la rangée de devant. Derrière, des piles plus hautes dépassent.' }, { a: somme(cote(c)), m: 'Tu as gardé la plus haute pile de chaque rangée : c\'est une vue de côté. De face, on regarde chaque colonne.' }, { a: c[0].length, m: 'C\'est le nombre de colonnes. Chaque colonne montre autant de carrés que sa plus haute pile.' }] : [];
case 'Vue de dessus codée : compter les cubes':
return c ? [{ a: c.length * c[0].length, m: 'C\'est le nombre de piles. Le nombre écrit dans une case dit combien de cubes il y a dans la pile.' }, { a: somme(facade(c)), m: 'C\'est le nombre de carrés de la vue de face. Des cubes sont cachés : additionne toutes les piles.' }, { a: c.map((l) => total([l])), m: 'C\'est le total d\'une seule rangée. Additionne toutes les piles.' }] : [];
case 'Grand cube formé de petits cubes': {
const [, a] = nb;
return /Combien de petits cubes faut-il/.test(s)
? [{ a: a * a, m: 'C\'est le nombre de petits cubes d\'une seule couche. Combien y a-t-il de couches ?' }, { a: 3 * a, m: 'Tu as additionné les trois dimensions. Compte une couche, puis multiplie par le nombre de couches.' }, { a: 6 * a * a, m: 'Tu as compté les carrés des six faces. Il faut compter des cubes, ceux de l\'intérieur aussi.' }, { a: 12 * a, m: 'Tu as multiplié la longueur par le nombre d\'arêtes. Il faut compter des cubes, couche par couche.' }]
: [{ a: a * a * a, m: 'C\'est le nombre de petits cubes de tout le grand cube. On demande une seule face.' }, { a: 6 * a * a, m: 'Tu as compté les six faces. On en demande une seule.' }, { a: [a, 2 * a, 4 * a], m: 'Une face est un carré formé de plusieurs rangées. Compte les cubes d\'une rangée, puis le nombre de rangées.' }];
}
case 'Transformer un pavé en cube': {
if (!h) return [];
const m = Math.max(h.length, h[0].length, h[0][0]);
return [{ a: m * m * m, m: 'C\'est le nombre de cubes du grand cube complet. Certains sont déjà là.' }, { a: total(h), m: 'C\'est le nombre de cubes du pavé. On demande combien il en manque.' }, { a: m * m * m - vus(h), m: 'As-tu compté tous les cubes du pavé ? Certains sont cachés derrière ou dessous.' }];
}
case 'Compléter un assemblage en pavé': {
if (!h) return [];
const p = h.length * h[0].length * Math.max(...h.flat());
return [{ a: p, m: 'C\'est le nombre de cubes du pavé complet. Certains sont déjà posés.' }, { a: total(h), m: 'C\'est le nombre de cubes déjà posés. On demande ceux qui manquent.' }, { a: p - vus(h), m: 'As-tu compté tous les cubes déjà posés ? Certains sont cachés sous ceux du haut.' }, { a: p - auSol(h), m: 'Tu as retiré le nombre de piles. Une pile peut avoir plusieurs cubes.' }];
}
case 'Compléter en grand cube':
return [{ a: 27, m: 'C\'est le nombre de petits cubes du grand cube complet. Certains sont déjà là.' }, { a: 12, m: 'C\'est le nombre de petits cubes du pavé. On demande ceux qui manquent.' }, { a: 52, m: 'Un cube plus petit suffit : regarde la plus grande dimension du pavé.' }];
case 'Compter par colonnes':
return [{ a: 6, m: PILES }, { a: 48, m: 'Tu as multiplié les hauteurs. Pour réunir les cubes de plusieurs piles, on additionne.' }];
case 'Pavé de cubes':
return [{ a: 60, m: 'C\'est le nombre de cubes de tout le pavé. On demande seulement ceux de l\'intérieur.' }, { a: 24, m: 'Tu as enlevé une seule couche dans chaque direction. Il y en a une de chaque côté.' }, { a: 54, m: 'C\'est le nombre de cubes que l\'on peut voir. On demande les autres.' }];
case 'Patron de cube':
return [{ a: /alignés/, m: 'En pliant, les quatre premiers carrés font le tour du cube. Où vont se placer les suivants ?' }, { a: /rectangle/, m: 'Quatre carrés en bloc se partagent un même coin. Sur un cube, un sommet touche seulement trois faces.' }, { a: /5 carrés/, m: 'Quatre carrés alignés font déjà le tour du cube. Où se place le cinquième ?' }];
case 'Reconnaître un patron de cube': {
const F = [...dit.matchAll(/Figure (\d) : ([\d,; ]+)/g)].map((m) => [m[1], m[2].split(';').map((p) => p.split(',').map(Number))]);
return F.length ? F.map(([k, f]) => {
const la = (x, y) => f.some((p) => p[0] === x && p[1] === y), bloc = f.some(([x, y]) => la(x + 1, y) && la(x, y + 1) && la(x + 1, y + 1)), cinq = f.some(([x, y]) => range(5).every((i) => la(x + i, y)) || range(5).every((i) => la(x, y + i)));
return { a: `la figure ${k}`, m: bloc ? 'Quatre carrés de cette figure sont en bloc : ils ont un coin commun. Sur un cube, un sommet touche seulement trois faces.' : cinq ? 'Cette figure a cinq carrés alignés. Quatre font déjà le tour du cube : où va le cinquième ?' : 'Suis le pliage de cette figure carré par carré : deux carrés arrivent sur la même face.' };
}) : [{ a: /figure/, m: 'Suis le pliage de cette figure carré par carré : deux carrés arrivent sur la même face.' }];
}
case 'Perspective cavalière : terminer un dessin': {
const seg = (t) => (t.match(/\[(\w\w)\]/) || [])[1];
return q.options.filter((t) => t !== bons).map((t) => ({ a: t, m: seg(t) === seg(bons) ? 'Regarde si cette arête part du sommet caché. Les arêtes qui en partent sont en pointillés, les autres en trait plein.' : 'Vérifie que ce segment est une arête du pavé, et qu\'il n\'est pas déjà tracé.' }));
}
case 'Perspective cavalière : arêtes cachées': case 'Perspective cavalière : arêtes à tracer': {
const t = (dit.match(/Arêtes tracées : ([^.]*)/) || ['', ''])[1].split(',').filter((x) => x.trim()).length;
if (/cachées/.test(titre)) return [{ a: 3, m: 'Un pavé droit a bien trois arêtes cachées sur un tel dessin. Mais certaines sont peut-être déjà tracées.' }].concat(t ? [{ a: 12 - t, m: 'C\'est le nombre de toutes les arêtes qui manquent. Lesquelles partent du sommet caché ?' }, { a: t, m: 'C\'est le nombre d\'arêtes déjà tracées. On demande des arêtes qui restent à tracer.' }] : []);
return (t ? [{ a: t, m: 'C\'est le nombre d\'arêtes déjà tracées. On demande celles qui manquent.' }, { a: 9 - t, m: 'Les arêtes cachées sont aussi à tracer, en pointillés. Combien un pavé droit a-t-il d\'arêtes en tout ?' }] : []).concat([{ a: 12, m: 'C\'est le nombre d\'arêtes d\'un pavé droit. Certaines sont déjà tracées.' }]);
}
case 'Trouver l\'erreur : arêtes d\'un cube':
return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Relis les lignes dans l\'ordre et arrête-toi à la première qui est fausse. Combien d\'arêtes a un cube, et que fait-on de leur longueur ?' }];
case 'Corriger l\'erreur : arêtes d\'un cube': {
const a = n(/d'arête \$(\d+)\$/)[0], e = n(/\$(\d+)\$ cm de fil en plus/)[0] || 0, l = [...s.matchAll(/= (\d+)\$ cm/g)].map((m) => +m[1]).pop();
return [{ a: l, m: 'C\'est le résultat du travail qui contient l\'erreur. Cherche la ligne fausse, puis refais la suite.' }, { a: [6 * a + e, 8 * a + e, 6 * a, 8 * a], m: 'Combien un cube a-t-il d\'arêtes ? Ne les confonds pas avec les faces ni avec les sommets.' }].concat(e ? [{ a: 12 * a, m: 'Le fil des arêtes est bon. Relis l\'énoncé : il faut aussi du fil pour les attaches.' }] : []);
}
case 'Longueur totale des arêtes d\'un pavé': {
const [a, b, d] = nb, S = a + b + d;
return [{ a: S, m: 'Tu as pris une arête de chaque sorte. Combien y a-t-il d\'arêtes de chaque longueur ?' }, { a: 12 * S, m: 'Un pavé droit a $12$ arêtes en tout, et non $12$ de chaque longueur.' }, { a: [2 * S, 3 * S], m: 'Compte de nouveau les arêtes d\'une même longueur : sur un dessin, certaines sont cachées.' }, { a: a * b * d, m: 'Tu as multiplié les dimensions : cela compte des cubes. Ici, on met des longueurs bout à bout.' }, { a: 2 * (a + b), m: 'C\'est le tour d\'une seule face. Il faut toutes les arêtes.' }];
}
case 'Patron d\'un dé : face opposée': {
const l = (dit.match(/\((\d)\)/g) || []).map((x) => +x[1]);
return [{ a: 7 - q.answer, m: 'C\'est le nombre écrit sur la face opposée. Les deux nombres ont pour somme $7$.' }, { a: l.filter((x) => x !== 7 - q.answer), m: 'Ce nombre est déjà écrit sur le patron. Quelle face est opposée à la face « ? » une fois le dé plié ?' }];
}
case 'Reconnaître la vue de gauche': case 'Reconnaître la vue de droite': {
const V = [...dit.matchAll(/Vue ([A-D]) : ([\d, ]+)/g)].map((m) => [m[1], m[2].split(',').map(Number)]), b = (V.find((v) => `Vue ${v[0]}` === bons) || [])[1];
return V.filter((v) => `Vue ${v[0]}` !== bons).map(([k, v]) => ({ a: `Vue ${k}`, m: v.join() === b.slice().reverse().join() ? 'Les hauteurs sont bonnes. Mais de quel côté se trouve la rangée de devant quand on se place là ?' : 'Garde la pile la plus haute de chaque rangée, du fond jusqu\'au devant, puis compare avec ce dessin.' }));
}
case 'Nombre maximal de cubes d\'après deux vues': {
const F = (dit.match(/Vue de face : ([\d, ]+)/) || ['', ''])[1].split(',').map(Number), R = (dit.match(/Vue de droite : ([\d, ]+)/) || ['', ''])[1].split(',').map(Number);
return R[0] ? [{ a: somme(F) + somme(R), m: 'Tu as additionné les carrés des deux vues. Un même cube peut se voir dans les deux.' }, { a: [somme(F) * R.length, F.length * somme(R)], m: 'As-tu tenu compte d\'une seule vue ? La hauteur de chaque pile est limitée par la vue de face et par la vue de droite.' }, { a: F.length * R.length * Math.max(...F), m: 'Toutes les piles ne peuvent pas avoir la plus grande hauteur : compare avec chaque colonne des deux vues.' }, { a: somme(F), m: 'C\'est le nombre de carrés de la vue de face. Il y a plusieurs rangées, l\'une derrière l\'autre.' }] : [];
}
case 'Aire du patron d\'un pavé droit': {
const [a, b, d] = nb, S = a * b + b * d + a * d;
return [{ a: S, m: 'Tu as compté une face de chaque sorte. Combien un pavé droit a-t-il de faces ?' }, { a: a * b * d, m: 'Tu as multiplié les trois dimensions : cela compte des cubes. Ici, on additionne des aires de rectangles.' }, { a: 4 * (a + b + d), m: 'C\'est la longueur totale des arêtes. On demande l\'aire des faces.' }, { a: 2 * S - a * b, m: 'Il manque une face : la boîte a un dessus et un dessous.' }];
}
case 'Le pavé peint': {
const [a, b, d] = nb, [x, y, z] = [a - 2, b - 2, d - 2], R = [x * y * z, 2 * (x * y + y * z + x * z), 4 * (x + y + z)], k = /aucune/.test(s) ? 0 : /une face/.test(s) ? 1 : 2;
return [{ a: a * b * d, m: 'C\'est le nombre total de petits cubes. On demande une partie d\'entre eux.' }].concat(k === 0 ? [{ a: (a - 1) * (b - 1) * (d - 1), m: 'Tu as enlevé une seule couche dans chaque direction. Il y en a une de chaque côté.' }, { a: a * b * d - R[0], m: 'C\'est le nombre de cubes qui ont de la peinture. On demande les autres.' }]
: k === 1 ? [{ a: R[1] / 2, m: 'Tu as compté trois faces. Un pavé en a six, deux de chaque sorte.' }, { a: 2 * (a * b + b * d + a * d), m: 'Tu as compté tous les carrés peints. Les cubes du bord de chaque face ont plus d\'une face peinte.' }]
: [{ a: 4 * (a + b + d), m: 'Tu as compté les cubes des coins. Ils ont trois faces peintes.' }, { a: x + y + z, m: 'Il y a quatre arêtes de chaque sorte : combien le pavé a-t-il d\'arêtes en tout ?' }]).concat(R.map((v, i) => (i === k ? null : { a: v, m: `C'est le nombre de cubes ${['sans aucune face peinte', 'avec une seule face peinte', 'avec deux faces peintes'][i]}. Relis la question.` })).filter(Boolean));
}
case 'Faces visibles d\'une tour de cubes': case 'Faces visibles d\'une rangée de cubes': {
const [a] = nb, t = /tour/.test(titre);
return [{ a: 6 * a, m: 'Tu as compté toutes les faces des cubes. Certaines sont collées ou posées sur la table.' }, { a: t ? 4 * a : 3 * a, m: t ? 'Tu as compté les faces du tour. En vois-tu d\'autres, en regardant d\'en haut ?' : 'Tu as compté le dessus, l\'avant et l\'arrière. En vois-tu d\'autres, aux extrémités ?' }, { a: 4 * a + 2, m: 'La face posée sur la table ne se voit pas : l\'as-tu comptée ?' }, { a: 5 * a, m: 'Tu as retiré une seule face à chaque cube. Compte plutôt direction par direction.' }, { a: 2 * a + 1, m: 'As-tu regardé d\'un seul côté ? On peut tourner autour : compte aussi les faces de derrière.' }];
}
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6G5(q, o) {
if (q.fautes && /^(?:Défi : )?Faces visibles/.test(q.title)) return [];
const vu = [String(q.answer)], neuf = (x) => x instanceof RegExp || (!vu.includes(String(x)) && vu.push(String(x)) > 0);
return reconnues(q, o).map(({ a, m }) => ({ a: [].concat(a).filter((x) => x !== undefined && neuf(x)), m })).filter((x) => x.a.length);
},
familles_6G5() {
return {
1: [
() => {
const [bonS, d, s] = pick(SOLIDES)();
return qcm({
title: 'Nommer un solide dessiné', skill: 'Reconnaître les solides usuels',
statement: `Voici un solide dessiné en perspective. Les traits en pointillés sont cachés.${fig(`Solide en perspective : ${d}.`, s)}Quel est ce solide ?`,
bon: bonS, faux: melange(PROCHES[bonS]).map((x) => [x, TRAITS[x]]),
hint1: 'A-t-il une surface courbe, ou seulement des faces planes ?', hint2: 'Cherche ses bases : en a-t-il deux, une seule, ou aucune ?',
solution: `On reconnaît ${d}.\n\nC'est **${bonS}**.${/pavé/.test(bonS) ? ' Un pavé droit est aussi un prisme droit particulier.' : ''}`
});
},
() => {
const h = cherche(() => tas(rnd(2, 3), 3, rnd(2, 3)), (t) => { const a = auSol(t), z = t.map((l) => l.map((x) => +(x > 0))); return t[0][0] > 1 && total(t) - a > 1 && a > 3 && t[t.length - 1][0] > 0 && t[0][2] > 0 && !memes(z, z.map((l) => l.slice().reverse())) && !memes(z, z.slice().reverse()); });
const z = h.map((l) => l.map((x) => +(x > 0))), miroir = z.map((l) => l.slice().reverse()), retourne = z.slice().reverse(), nl = z.length;
const autre = cherche(() => { const t = z.map((l) => l.slice()), i = rnd(0, nl - 1), j = rnd(0, 2); t[i][j] = 1 - t[i][j]; return t; }, (t) => descend(t) && auSol(t) > 2 && t[nl - 1][0] && t[0][2]);
const L4 = melange([[z, 0], [miroir, 1], [retourne, 1], [autre, 2]]), u = 20, nom = (i) => `le dessin ${i + 1}`;
const vues = fig(`Quatre dessins vus de dessus, le devant en bas. ${L4.map(([t], i) => `Dessin ${i + 1}, carrés présents (1) ou absents (0), ligne du haut d'abord : ${t.map((l) => l.join(', ')).join(' ; ')}.`).join(' ')}`,
L4.map(([t], i) => cases(t, i * 82, 0, u, false) + T(i * 82 + 30, nl * u + 20, i + 1, { t: 15, g: 700 })).join(''));
const M = ['', 'Le nombre de carrés est bon, mais ils sont mal placés. Repère d\'abord la rangée de devant, puis la gauche et la droite.', 'Compte les piles de l\'assemblage, puis les carrés de ce dessin : trouves-tu le même nombre ?'];
const k = L4.findIndex((x) => !x[1]);
return qcm({
title: 'Choisir la vue de dessus', skill: 'Associer un assemblage à sa vue de dessus',
statement: `Voici un assemblage de cubes, sans trou : chaque pile est remplie jusqu'à la table.${dessin(h, 24)}Voici quatre dessins. Sur chacun, le devant est **en bas**.${vues}Quel dessin est la vue de dessus de l'assemblage ?`,
bon: nom(k), faux: L4.map((x, i) => [nom(i), M[x[1]]]).filter((_, i) => i !== k),
hint1: 'Vue de dessus, une pile montre un seul carré, quelle que soit sa hauteur.', hint2: 'Commence par la rangée de devant, près de la flèche : combien de piles, et de quel côté ?',
solution: `On compte les piles rangée par rangée, de gauche à droite.\n\n${z.map((l, i) => `• ${i === 0 ? 'Au fond' : i === nl - 1 ? 'Devant' : 'Au milieu'} : $${somme(l)}$ ${somme(l) > 1 ? 'piles' : 'pile'}${somme(l) < 3 ? ', à partir de la gauche' : ''}.`).join('\n')}\n\nC'est **${nom(k)}**.`
});
},
() => {
const a = rnd(3, 7), [h, k] = cherche(() => [a > 4 ? tas(3, 3, 3) : tas(2, 3, rnd(3, 4)), rnd(1, a > 4 ? 2 : 3)], ([t, e]) => { const v = vus(t, (x) => x === e - 1), d = etage(t, e + 1); return a === etage(t, e) && d > 0 && a !== d && v < a && v !== d && (e === 1 || etage(t, e - 1) !== a) && total(t) < 22; });
const rang = ['premier', 'deuxième', 'troisième'][k - 1];
return exo({
title: 'Les cubes d\'un seul étage', skill: 'Compter les cubes cachés',
statement: `Voici un assemblage de cubes, sans trou : chaque pile est remplie jusqu'à la table. Le premier étage est celui du bas.${dessin(h)}Combien de cubes y a-t-il au **${rang} étage** ?`, answer: String(a),
hint1: 'Des cubes de cet étage sont cachés sous d\'autres. Regarde la hauteur de chaque pile.', hint2: `Une pile a un cube à cet étage si elle a au moins $${k}$ ${k > 1 ? 'cubes' : 'cube'}.`,
solution: `Une pile a un cube au ${rang} étage si elle a au moins $${k}$ ${k > 1 ? 'cubes' : 'cube'}.\n\nHauteurs des piles : ${h.map((l) => l.filter((x) => x)).filter((l) => l.length).map((l) => `$${l.join('$, $')}$`).join(' ; ')}. Il y en a $${a}$ qui conviennent : le ${rang} étage a $${a}$ cubes.`,
fautes: [{ a: vus(h, (x) => x === k - 1), m: 'As-tu compté seulement les cubes visibles ? À cet étage, il y a aussi des cubes sous ceux du dessus.' }, { a: total(h), m: 'C\'est le nombre de cubes de tout l\'assemblage. On demande un seul étage.' }, { a: etage(h, k + 1), m: 'As-tu compté l\'étage du dessus ? Le premier étage est celui qui touche la table.' }].concat(k > 1 ? [{ a: etage(h, k - 1), m: 'As-tu compté l\'étage du dessous ? Le premier étage est celui qui touche la table.' }] : [])
});
}
],
2: [
() => {
const pyr = rnd(0, 1) === 1, n = pick(pyr ? [3, 4, 5, 6] : [3, 5, 6]), k = rnd(0, 2), N = pyr ? [n + 1, 2 * n, n + 1] : [n + 2, 3 * n, 2 * n], nom = ['faces', 'arêtes', 'sommets'];
const sol = `${pyr ? 'Cette pyramide' : 'Ce prisme droit'}`, de = (i) => (i === 1 ? 'd\'arêtes' : `de ${nom[i]}`);
const d = pyr ? [`$1$ base et $${n}$ triangles : $1 + ${n} = ${n + 1}$ faces`, `$${n}$ arêtes autour de la base et $${n}$ qui montent au sommet : $${n} + ${n} = ${2 * n}$ arêtes`, `$${n}$ sommets autour de la base et $1$ en haut : $${n} + 1 = ${n + 1}$ sommets`]
: [`$2$ bases et $${n}$ rectangles : $2 + ${n} = ${n + 2}$ faces`, `$${n}$ arêtes en bas, $${n}$ en haut et $${n}$ verticales : $3 \\times ${n} = ${3 * n}$ arêtes`, `$${n}$ sommets en bas et $${n}$ en haut : $2 \\times ${n} = ${2 * n}$ sommets`];
return exo({
title: 'Compter sur un solide dessiné', skill: 'Décrire un prisme droit ou une pyramide',
statement: `Voici ${pyr ? 'une pyramide. Sa base' : 'un prisme droit. Chaque base'} a $${n}$ côtés. Les arêtes cachées sont en pointillés.${fig(`${pyr ? 'Pyramide' : 'Prisme droit'} en perspective. ${pyr ? 'La base' : 'Chaque base'} a ${n} côtés. Les arêtes cachées sont en pointillés.`, polyedre(n, pyr, rnd(56, 66), rnd(80, 100)))}Combien ${de(k)} ${sol.replace(/^C/, 'c')} a-t-${pyr ? 'elle' : 'il'} en tout ?`, answer: String(N[k]),
hint1: ['Compte d\'abord les bases, puis les faces latérales.', pyr ? 'Compte les arêtes autour de la base, puis celles qui montent.' : 'Compte les arêtes du bas, celles du haut, puis celles qui les relient.', pyr ? 'Compte les sommets de la base. Y en a-t-il un autre ?' : 'Compte les sommets du bas, puis ceux du haut.'][k], hint2: `${pyr ? 'La base' : 'Chaque base'} a $${n}$ côtés. N'oublie pas ce qui est en pointillés ou derrière.`,
solution: `On compte par morceaux : ${d[k]}.\n\n${sol} a $${N[k]}$ ${nom[k]}.`,
fautes: k === 1 ? [{ a: N[2], m: pyr ? 'C\'est le nombre de sommets, et aussi celui des faces. On demande les arêtes : celles de la base, et celles qui montent.' : 'C\'est le nombre de sommets. Pour les arêtes, compte celles du bas, celles du haut et celles qui les relient.' }, { a: pyr ? n : N[0], m: pyr ? 'As-tu compté une seule sorte d\'arêtes ? Il y a celles de la base et celles qui montent.' : 'C\'est le nombre de faces. On demande le nombre d\'arêtes.' }, ...(pyr ? [] : [{ a: n, m: 'As-tu compté une seule sorte d\'arêtes ? Il y a celles du bas, celles du haut et celles qui les relient.' }])]
: [{ a: N[1], m: `C'est le nombre d'arêtes. On demande le nombre ${de(k)}.` }, ...(pyr ? [] : [{ a: N[2 - k], m: `C'est le nombre ${de(2 - k)}. On demande le nombre ${de(k)}.` }]), { a: pyr || k ? n : [n, n + 1], m: k === 0 ? `As-tu bien compté toutes les faces ? ${pyr ? 'Le dessous du solide en est une aussi.' : 'Les bases en sont aussi, en haut et en bas.'}` : pyr ? 'As-tu compté seulement les sommets de la base ? Regarde aussi où les triangles se rejoignent.' : 'As-tu compté les sommets d\'une seule base ?' }]
});
},
() => {
const [a, b, c] = cherche(() => [rnd(5, 12), rnd(3, 8), rnd(2, 7)], ([x, y, z]) => new Set([x, y, z]).size === 3 && x > z), dim = [a, c, b];
const ch = cherche(() => { const p = [pick(Object.keys(CO))]; while (p.length < 5) { const v = Object.keys(CO).filter((x) => dir(p[p.length - 1], x) >= 0 && !p.includes(x)); if (!v.length) break; p.push(pick(v)); } return p; }, (p) => p.length === 5 && new Set(p.slice(1).map((x, i) => dir(p[i], x))).size === 3);
const pas = ch.slice(1).map((x, i) => [ch[i] + x, dim[dir(ch[i], x)]]), S = somme(pas.map((x) => x[1])), p = prenom();
const W = 24 + a * 13, Ht = 26 + b * 11, dx = 18 + c * 5, X = (n) => [CO[n][0] * W + CO[n][1] * dx, (1 - CO[n][2]) * Ht - CO[n][1] * dx * 0.55];
const ar = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'].map((e) => L(...X(e[0]), ...X(e[1]), e.includes('E') ? CACHE : { w: 2 })).join('');
const lettres = [['A', -11, 12], ['B', 2, 18], ['C', -11, 17], ['D', -11, 0], ['E', 11, -7], ['F', 12, 6], ['G', 12, 0], ['H', -2, -8]].map(([n, x, y]) => T(X(n)[0] + x, X(n)[1] + y, n, { g: 700 })).join('');
const lg = { AB: a, BC: b, BF: c };
return exo({
title: 'Un trajet sur les arêtes d\'un pavé', skill: 'Utiliser les arêtes parallèles d\'un pavé droit',
statement: `$ABCDEFGH$ est un pavé droit. On donne $AB = ${a}$ cm, $BC = ${b}$ cm et $BF = ${c}$ cm.${fig(`Pavé droit en perspective : la face de devant est ABCD, et les sommets E, F, G, H sont derrière A, B, C, D. AB mesure ${a} cm, BC mesure ${b} cm et BF mesure ${c} cm.`, ar + lettres)}Une coccinelle suit les arêtes : elle part de $${ch[0]}$, passe par $${ch.slice(1, 4).join('$, $')}$ et s'arrête en $${ch[4]}$. Quelle distance a-t-elle parcourue, en cm ?`, answer: String(S),
hint1: 'Pour chaque arête du trajet, cherche une arête parallèle dont la longueur est donnée.', hint2: `Le trajet a $4$ arêtes. La première, $[${pas[0][0]}]$, mesure $${pas[0][1]}$ cm.`,
solution: `Dans un pavé droit, les arêtes parallèles ont la même longueur.\n\n${pas.map(([e, v]) => { const m = Object.keys(lg).find((x) => lg[x] === v); return `• ${e === m || e === m[1] + m[0] ? `$${e} = ${v}$ cm` : `$${e} = ${m} = ${v}$ cm`}`; }).join('\n')}\n\n$${pas.map((x) => x[1]).join(' + ')} = ${S}$ : elle a parcouru $${S}$ cm.`,
fautes: [{ a: pas.map((x) => S - x[1]), m: 'As-tu oublié une arête du trajet ? Suis-le avec le doigt, et écris la longueur de chaque arête parcourue.' }, { a: 4 * (a + b + c), m: 'C\'est la longueur totale des arêtes du pavé. La coccinelle n\'en parcourt que quelques-unes.' }]
});
},
() => {
const h = cherche(() => tas(2, 3, rnd(2, 4)), (t) => t[0][0] > 1 && t[0][1] > 0 && t[1][0] > 0 && total(t) > 5 && total(t) < 14 && new Set(t.flat()).size > 2);
const change = () => { const t = h.map((l) => l.slice()), i = rnd(0, 1), j = rnd(0, 2); t[i][j] += pick([-1, 1]); return t; };
const deplace = () => { const t = h.map((l) => l.slice()), [x, y] = tire(range(6), 2); t[Math.floor(x / 3)][x % 3]--; t[Math.floor(y / 3)][y % 3]++; return t; };
const ok = (t) => descend(t) && t[0][0] < 5 && t[0][1] > 0 && t[1][0] > 0;
const F = cherche(() => [[deplace(), 1], [change(), 2], [pick([change, deplace])(), 0]], (l) => l.every((x) => ok(x[0]) && !memes(x[0], h)) && !memes(l[0][0], l[1][0]) && !memes(l[2][0], l[1][0]) && !memes(l[2][0], l[0][0]));
const Q = melange([[h, -1], ...F]), k = Q.findIndex((x) => x[1] < 0), nom = (i) => `le dessin ${i + 1}`, u = 21, hm = Math.max(...Q.map((x) => x[0][0][0]));
const f = fig(`Quatre assemblages en perspective. ${Q.map(([t], i) => `Dessin ${i + 1}, hauteurs des piles, ${dites(t)}.`).join(' ')}`,
Q.map(([t], i) => { const x = (i % 2) * 160, y = Math.floor(i / 2) * (hm * u + 92); return cubes(t, x, y, u) + T(x - 46, y - 6, i + 1, { t: 17, g: 700 }) + T(x - 24, y + 56, 'devant', { t: 13, c: C.rouge }); }).join(''));
return qcm({
title: 'Du plan au dessin', skill: 'Passer d\'une vue de dessus codée à un dessin en perspective',
statement: `Voici la vue de dessus codée d'un assemblage. Chaque nombre est la hauteur d'une pile, en cubes${h.flat().includes(0) ? ' ; $0$ veut dire que la place est vide' : ''}.${code(h)}Quel dessin représente cet assemblage ?${f}`,
bon: nom(k), faux: Q.map((x, i) => [nom(i), total(x[0]) === total(h) ? 'Le nombre de cubes est bon, mais une pile est trop haute et une autre trop basse. Compare pile par pile, à partir du fond.' : 'Une pile n\'a pas la bonne hauteur sur ce dessin. Compare pile par pile, à partir du fond.']).filter((_, i) => i !== k),
hint1: 'Commence par la rangée du fond, de gauche à droite. Quelle est la hauteur de chaque pile ?', hint2: `Au fond, de gauche à droite, les hauteurs doivent être $${h[0].join('$, $')}$. Vérifie ensuite la rangée de devant.`,
solution: `On compare pile par pile, de gauche à droite.\n\n• Au fond : $${h[0].join('$, $')}$.\n• Devant : $${h[1].join('$, $')}$.\n\nSeul **${nom(k)}** a toutes ces hauteurs.`
});
}
],
3: [
() => {
const [n, cand, k] = cherche(() => {
const t = tourne(pick(PATRONS)), i = rnd(0, 5), cinq = t.filter((_, j) => j !== i), la = (p, l) => l.some((x) => x[0] === p[0] && x[1] === p[1]);
if (!plie(cinq).every((x) => x)) return [];
const bords = []; cinq.forEach((p) => voisins(p).forEach((v) => { if (!la(v, cinq) && !la(v, bords)) bords.push(v); }));
const non = bords.filter((p) => !bon(cinq.concat([p])));
if (non.length < 3) return [];
const c = melange([t[i], ...tire(non, 3)]);
return [cinq, c, c.indexOf(t[i])];
}, ([a, c]) => { if (!a) return false; const T2 = a.concat(c), w = Math.max(...T2.map((p) => p[0])) - Math.min(...T2.map((p) => p[0])), v = Math.max(...T2.map((p) => p[1])) - Math.min(...T2.map((p) => p[1])); return w < 6 && v < 5; });
const tout = cale(n.concat(cand)), N = tout.slice(0, 5), K = tout.slice(5), u = 36, fini = N.concat([K[k]]), r = plie(fini), nom = (i) => `la case ${i + 1}`;
return qcm({
title: 'Le carré qui manque au patron', skill: 'Compléter un patron de cube',
statement: `Il manque un carré à ce patron de cube. Quatre places sont proposées, numérotées et en pointillés.${fig(`Cinq carrés d'un patron, sur un quadrillage : ${ditPatron(N)}. Quatre cases en pointillés : ${K.map((p, i) => `case ${i + 1} en ligne ${p[1] + 1}, colonne ${p[0] + 1}`).join(' ; ')}.`, K.map(([x, y], i) => rect(x * u, y * u, u, u, { d: '5 4', w: 1.4, c: C.gris }) + T((x + 0.5) * u, (y + 0.5) * u + 6, i + 1, { t: 17, g: 700, c: C.rouge })).join('') + patron(N, u))}Quelle place faut-il choisir pour obtenir un patron de cube ?`,
bon: nom(k), faux: K.map((p, i) => {
if (i === k) return null;
const l = plie(N.concat([p])), j = l.findIndex((x, m) => m < 5 && x === l[5]), loin = Math.abs(N[j][0] - p[0]) + Math.abs(N[j][1] - p[1]), colle = voisins(p).filter((v) => N.some((x) => x[0] === v[0] && x[1] === v[1])).length > 1;
return [nom(i), colle ? 'Avec cette place, quatre carrés sont en bloc : ils ont un coin commun. Sur un cube, un sommet touche seulement trois faces.' : loin === 4 && (N[j][0] === p[0] || N[j][1] === p[1]) ? 'Regarde la bande où se trouve cette place. Une fois pliée, elle fait le tour : ce carré arrive sur une face déjà occupée.' : 'En pliant, ce carré se rabat sur une face déjà occupée. Suis le pliage carré par carré.'];
}).filter(Boolean),
hint1: 'Imagine que tu plies les cinq carrés : ils forment une boîte ouverte. Quelle face manque ?', hint2: 'Deux carrés séparés par un seul carré, dans une bande, sont opposés. Cherche le carré qui n\'a pas encore de face opposée.',
solution: `Avec **${nom(k)}**, chaque carré a une face opposée. Deux faces opposées ont ici la même couleur.${fig('Le patron complet : deux carrés de même couleur deviennent des faces opposées.', patron(fini, 30, null, (i) => PAIRE[Math.abs(r[i]) - 1]))}Avec les autres places, deux carrés se rabattraient sur la même face.`
});
},
() => {
const n = tourne(pick(PATRONS)), noms = melange('RSTUVW'.split('')), r = plie(n), i = rnd(0, 5), j = r.indexOf(-r[i]), u = 36, nom = (x) => `la face ${noms[x]}`;
const touche = (x) => Math.abs(n[x][0] - n[i][0]) + Math.abs(n[x][1] - n[i][1]) === 1, autres = range(6).filter((x) => x !== i && x !== j);
const loin = autres.filter((x) => !touche(x)), pres = autres.filter(touche), bandeau = (n[i][0] === n[j][0] || n[i][1] === n[j][1]);
return qcm({
title: 'Faces opposées sur un patron de cube', skill: 'Imaginer le pliage d\'un patron',
statement: `Voici un patron de cube. Une lettre est écrite sur chaque face.${fig(`Patron de cube sur un quadrillage : ${ditPatron(n, noms)}.`, patron(n, u, noms))}Une fois le cube fermé, quelle face est **opposée** à la face ${noms[i]} ?`,
bon: nom(j), faux: melange(loin).concat(melange(pres)).map((x) => [nom(x), touche(x) ? 'Sur le patron, ces deux carrés ont un côté commun. Deux faces opposées ne se touchent jamais.' : 'Suis le pliage : ces deux faces ont une arête commune sur le cube fermé. Deux faces opposées ne se touchent pas.']),
hint1: 'Deux faces opposées ne se touchent pas. Élimine d\'abord les carrés voisins sur le patron.', hint2: 'Dans une bande, deux carrés séparés par un seul carré sont opposés. Trouve d\'abord ces paires, puis cherche celles qui restent.',
solution: `Sur le cube fermé, la face ${noms[i]} touche les faces ${liste(autres.map((x) => noms[x]))}. La seule qu'elle ne touche pas est la face ${noms[j]}.${bandeau ? `\n\nOn pouvait le voir sur le patron : les carrés ${noms[i]} et ${noms[j]} sont dans une même bande, séparés par un seul carré.` : ''}${fig(`Le même patron. Deux carrés de même couleur sont des faces opposées : ${ditPatron(n, noms)}.`, patron(n, 30, noms, (x) => PAIRE[Math.abs(r[x]) - 1]))}La face opposée est **${nom(j)}**.`
});
},
() => {
const [a, b, c] = cherche(() => [rnd(20, 40), rnd(12, 28), rnd(5, 14)], ([x, y, z]) => x > y + 3 && y > z + 3), N = pick([25, 30, 35, 40, 45, 50]), S = 2 * a + 2 * b + 4 * c, p = prenom();
const W = a * 4.2, Ht = c * 5, d = 30 + b * 1.6, e = d * 0.5, m = W / 2, R = { c: C.rouge, w: 4 };
const boiteR = polygone([[0, 0], [W, 0], [W, Ht], [0, Ht]], { fond: C.bleu, f: 0.12 }) + polygone([[0, 0], [d, -e], [W + d, -e], [W, 0]], { fond: C.bleu, f: 0.06 }) + polygone([[W, 0], [W + d, -e], [W + d, Ht - e], [W, Ht]], { fond: C.bleu, f: 0.2 })
+ ligne([[m, Ht], [m, 0], [m + d, -e]], R) + ligne([[d / 2, -e / 2], [W + d / 2, -e / 2], [W + d / 2, Ht - e / 2]], R) + cercle(m + d / 2 - 9, -e / 2 - 7, 8, R) + cercle(m + d / 2 + 9, -e / 2 - 7, 8, R)
+ T(W / 2, Ht + 18, `${a} cm`) + T(W + d / 2 + 14, Ht - e / 2 + 18, `${b} cm`, { a: 'start' }) + T(-8, Ht / 2 + 5, `${c} cm`, { a: 'end' });
return exo({
title: 'Le ruban du paquet', skill: 'Imaginer les faces cachées d\'un pavé droit',
statement: `${p.nom} entoure un paquet avec un ruban, en croix. Le ruban passe aussi **sous** le paquet et sur les faces cachées.${fig(`Paquet en forme de pavé droit : longueur ${a} cm, largeur ${b} cm, hauteur ${c} cm. Un ruban fait le tour dans le sens de la longueur, un autre dans le sens de la largeur. Ils se croisent sur le dessus, où il y a un nœud.`, boiteR)}Il faut $${N}$ cm de ruban en plus pour le nœud. Quelle longueur totale de ruban faut-il, en cm ?`, answer: String(S + N),
hint1: 'Suis le ruban avec le doigt, face par face, sans oublier le dessous et les faces cachées.', hint2: `Le ruban monte ou descend le long de quatre faces : $4 \\times ${c}$ cm. Compte de même les longueurs, puis les largeurs.`,
solution: `On suit le ruban face par face.\n\n• Dans le sens de la longueur, dessus et dessous : $2 \\times ${a} = ${2 * a}$ cm.\n• Dans le sens de la largeur, dessus et dessous : $2 \\times ${b} = ${2 * b}$ cm.\n• Sur les quatre faces autour : $4 \\times ${c} = ${4 * c}$ cm.\n\nAvec le nœud : $${2 * a} + ${2 * b} + ${4 * c} + ${N} = ${S + N}$. Il faut $${S + N}$ cm de ruban.`,
fautes: [{ a: S, m: 'Le tour du paquet est bon. As-tu relu tout l\'énoncé ? Il faut aussi faire le nœud.' }, { a: [a + b + 2 * c + N, a + b + 2 * c], m: 'C\'est la partie visible sur le dessin. Le ruban passe aussi dessous et derrière.' }, { a: 2 * (a + b + c) + N, m: 'Regarde les hauteurs : sur combien de faces le ruban monte-t-il ou descend-il ?' }, { a: a + b + c + N, m: 'Tu as pris chaque dimension une seule fois. Suis le ruban avec le doigt, face par face.' }, { a: 4 * (a + b + c) + N, m: 'Tu as compté toutes les arêtes du paquet. Le ruban passe au milieu des faces : suis-le avec le doigt.' }]
});
},
() => {
const nl = rnd(2, 3), h = cherche(() => range(nl).map(() => range(3).map(() => rnd(0, 4))), (t) => { const f = facade(t), g = cote(t); return Math.min(...f, ...g) > 0 && auSol(t) >= 2 * nl && !memes(f, f.slice().reverse()) && !memes(g, g.slice().reverse()) && !memes(f, t[nl - 1]) && etage(t, 2) > 1 && f.join() !== g.join(); });
const f = facade(h), g = cote(h), N = total(h), m = Math.max(...f), car = (l) => `$${l.slice(0, -1).join('$, $')}$ et $${l[l.length - 1]}$ carrés`, v = () => rnd(0, 1) === 1, e = pick([-2, -1, 1, 2]);
const liste7 = () => [
((x) => ({ t: `L'assemblage a $${x ? N : N + e}$ cubes.`, v: x, p: `On additionne toutes les piles : $${N}$ cubes.` }))(v()),
((x) => ({ t: `La vue de face a des colonnes de ${car(x ? f : pick([h[nl - 1].some((y) => !y) ? f.slice().reverse() : h[nl - 1], f.slice().reverse()]))}, de gauche à droite.`, v: x, p: `Dans chaque colonne, on garde la pile la plus haute : $${f.join('$, $')}$.` }))(v()),
((x) => ({ t: `La vue de gauche a des colonnes de ${car(x ? g : g.slice().reverse())}, de gauche à droite.`, v: x, p: `Placé à gauche, on a le fond à sa gauche : $${g.join('$, $')}$.` }))(v()),
((x) => ({ t: `La vue de droite a des colonnes de ${car(x ? g.slice().reverse() : g)}, de gauche à droite.`, v: x, p: `Placé à droite, on a le devant à sa gauche : $${g.slice().reverse().join('$, $')}$.` }))(v()),
((x) => ({ t: `La vue de dessus a $${x ? auSol(h) : auSol(h) + (auSol(h) === 3 * nl ? -1 : pick([-1, 1]))}$ carrés.`, v: x, p: `On compte les piles d'au moins un cube : $${auSol(h)}$.` }))(v()),
((x) => ({ t: `Le deuxième étage a $${x ? etage(h, 2) : etage(h, 2) + (etage(h, 2) === 3 * nl ? -1 : pick([-1, 1]))}$ cubes.`, v: x, p: `On compte les piles d'au moins $2$ cubes : $${etage(h, 2)}$.` }))(v()),
((x) => ({ t: `Il manque $${3 * nl * m - N + (x ? 0 : pick([-3, -2, 2, 3]))}$ cubes pour obtenir un pavé plein de $3$ cubes sur $${nl}$, haut de $${m}$ cubes.`, v: x, p: `Le pavé plein a $3 \\times ${nl} \\times ${m} = ${3 * nl * m}$ cubes : il en manque $${3 * nl * m} - ${N} = ${3 * nl * m - N}$.` }))(v())];
const cotes = (l) => l.filter((x) => /vue de (gauche|droite)/.test(x.t)).length < 2 && l.filter((x) => /^(L'assemblage|Il manque)/.test(x.t)).length < 2;
const garde = cherche(() => tire(liste7(), 4), (l) => l.some((x) => x.v) && l.some((x) => !x.v) && cotes(l) && !/ \$1\$ cubes| \$-/.test(l.map((x) => x.t).join()));
return multi({
titre: 'Vrai ou faux sur un assemblage', competence: 'Lire une vue de dessus codée',
sujet: `Voici la vue de dessus codée d'un assemblage. Chaque nombre est la hauteur d'une pile ; $0$ veut dire que la place est vide. La gauche et la droite sont celles d'une personne placée devant.${code(h)}`,
question: 'Quelles affirmations sont justes ?', propositions: garde,
indice: 'Traite une affirmation à la fois. Pour une vue, demande-toi d\'abord où se place la personne.', indice2: 'De face, on garde la pile la plus haute de chaque colonne. De côté, la pile la plus haute de chaque rangée.'
});
}
],
4: [
() => {
const nl = rnd(2, 3), nc = rnd(3, 4), h = cherche(() => range(nl).map(() => range(nc).map(() => rnd(1, 5))), (t) => { const f = facade(t), F = somme(f), n = total(t), S = n - F - nc * (nl - 1); return S > 2 && S < 16 && Math.max(...f) > 2 && new Set(f).size > 1 && new Set([S, n - F, n - S, n - nc * nl, F]).size === 5 && !memes(f, t[nl - 1]); });
const f = facade(h), N = total(h), reste = somme(f) + nc * (nl - 1), S = N - reste;
return exo({
title: 'Retirer des cubes sans changer deux vues', skill: 'Raisonner sur ce que montrent les vues',
statement: `Voici la vue de dessus codée d'un assemblage : chaque nombre est la hauteur d'une pile, en cubes.${code(h)}On veut retirer des cubes en haut des piles, **sans changer** ni la vue de face, ni la vue de dessus. Combien de cubes peut-on retirer, au maximum ?`, answer: String(S),
hint1: 'Dans une colonne, quelle pile faut-il garder en entier pour que la vue de face ne change pas ?', hint2: 'Les autres piles peuvent baisser. Mais si une pile disparaît, la vue de dessus change.',
solution: `Dans chaque colonne, on garde une pile de la plus grande hauteur : $${f.join('$, $')}$ cubes. Toutes les autres piles doivent garder au moins $1$ cube, sinon la vue de dessus change.\n\nIl y a $${nl - 1 > 1 ? `${nc} \\times ${nl - 1} = ${nc * (nl - 1)}` : nc}$ autres piles. Il reste donc au moins $${f.join(' + ')} + ${nc * (nl - 1)} = ${reste}$ cubes.\n\nAu départ, il y en a $${N}$. On peut en retirer $${N} - ${reste} = ${S}$.`,
fautes: [{ a: N - somme(f), m: 'La vue de face reste la même. Mais des piles ont disparu : que devient la vue de dessus ?' }, { a: reste, m: 'C\'est le nombre de cubes qui restent. On demande combien on en retire.' }, { a: N - nc * nl, m: 'Avec un seul cube par pile, la vue de dessus ne change pas. Et la vue de face ?' }, { a: N, m: 'C\'est le nombre de cubes de l\'assemblage. Il faut en garder pour les deux vues.' }, { a: somme(f), m: 'C\'est le nombre de carrés de la vue de face. Il faut aussi garder la vue de dessus, puis chercher ce qu\'on retire.' }]
});
},
() => {
const calcul = (n, t) => { let r = 0; range(n).forEach((c) => range(n).forEach((l) => range(n).forEach((k) => { if (t.some(([s, a, b]) => (s === 1 ? c === a && k === b : s === 2 ? l === a && k === b : c === a && l === b))) r++; }))); return r; };
const [n, t] = cherche(() => { const m = rnd(3, 5), cotes = pick([[1, 2], [0, 1, 2], [0, 1, 2], [0, 1], [0, 2], [1, 1, 2], [1, 2, 2]]); return [m, cotes.map((s) => [s, rnd(0, m - 1), rnd(0, m - 1)])]; }, ([m, l]) => new Set(l.map(String)).size === l.length && (calcul(m, l) < m * l.length || rnd(0, 9) === 0));
const r = calcul(n, t), k = t.length, perce = (c, l, z, s) => t.some(([x, a, b]) => x === s && (s === 1 ? c === a && z === b : s === 2 ? l === a && z === b : c === a && l === b));
const rang = (x) => ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième'][x], croise = n * k - r, u = n === 3 ? 34 : n === 4 ? 27 : 23;
const d = t.map(([s, a, b]) => (s === 1 ? `Sur la face de devant, case de la ${rang(a)} colonne à partir de la gauche, ${rang(b)} ligne à partir du bas` : s === 2 ? `Sur la face de droite, case de la ${rang(a)} colonne à partir du fond, ${rang(b)} ligne à partir du bas` : `Sur le dessus, case de la ${rang(a)} colonne à partir de la gauche, ${rang(b)} rangée à partir du fond`)).join('. ');
return exo({
title: 'Un cube percé', skill: 'Compter des cubes sans en compter deux fois',
statement: `Un grand cube est formé de $${n} \\times ${n} \\times ${n}$ petits cubes. On le perce **de part en part** à partir de chaque case de couleur vive : on retire toute la file de petits cubes, jusqu'à la face opposée.${fig(`Grand cube de ${n} petits cubes d'arête, en perspective, avec ${k} cases de couleur vive. ${d}.`, cubes(plein(n, n, n), 0, 0, u, (c, l, z, s) => (perce(c, l, z, s) ? [C.orange, 0.85] : [C.bleu, [0.05, 0.12, 0.22][s]])))}Combien de petits cubes reste-t-il ?`, answer: String(n * n * n - r),
hint1: 'Combien de petits cubes y a-t-il dans une file ? Deux files se croisent-elles à l\'intérieur ?', hint2: `Une file a $${n}$ petits cubes. Un petit cube commun à deux files n'est retiré qu'une fois.`,
solution: `Le grand cube a $${n} \\times ${n} \\times ${n} = ${n * n * n}$ petits cubes. Il y a $${k}$ files de $${n}$ petits cubes : $${k} \\times ${n} = ${k * n}$.\n\n${croise ? `Des files se croisent : en comptant file par file, on compte $${croise}$ ${croise > 1 ? 'petits cubes' : 'petit cube'} de trop. On a donc retiré $${k * n} - ${croise} = ${r}$ petits cubes.` : `Ici, les files ne se croisent pas : on a retiré $${r}$ petits cubes.`}\n\n$${n * n * n} - ${r} = ${n * n * n - r}$ : il reste $${n * n * n - r}$ petits cubes.`,
fautes: [...(croise ? [{ a: n * n * n - n * k, m: 'Regarde si des files se croisent à l\'intérieur. Un petit cube commun à deux files ne se retire qu\'une fois.' }] : []), { a: croise ? [r, n * k] : r, m: 'Tu as compté des petits cubes retirés. On demande combien il en reste dans le grand cube.' }, { a: n * n * n - k, m: 'Tu as retiré un seul petit cube par case de couleur vive. La file traverse tout le grand cube.' }, { a: n * n * n, m: 'C\'est le nombre de petits cubes avant de percer.' }]
});
},
() => {
const n = rnd(3, 8), t = rnd(1, 6), S = 7 * n - t, u = n > 5 ? 26 : 32, p = prenom();
const tour = cubes([[n]], 0, 0, u), P = P3(0, 0, u)(0.5, 0.5, n);
return exo({
title: 'Une tour de dés', skill: 'Utiliser les faces opposées d\'un cube',
statement: `Sur un dé, les nombres de deux faces opposées ont pour somme $7$. ${p.nom} empile $${n}$ dés sur une table. Tout en haut de la tour, on lit le nombre $${t}$.${fig(`Tour de ${n} dés empilés. La face du dessus porte le nombre ${t}.`, tour + T(P[0], P[1] + 5, t, { t: 16, g: 700, h: 1 }))}Des faces horizontales sont cachées : celles qui sont collées entre deux dés, et celle qui touche la table. Quelle est la **somme des nombres** écrits sur toutes ces faces cachées ?`, answer: String(S),
hint1: 'Pour un seul dé, que vaut la somme des nombres du dessus et du dessous ?', hint2: `Dans toute la tour, les faces du dessus et du dessous ont pour somme $${n} \\times 7$. Une seule de ces faces est visible.`,
solution: `Pour chaque dé, le dessus et le dessous sont opposés : leur somme est $7$, même si on ne connaît pas les nombres.\n\nPour $${n}$ dés : $${n} \\times 7 = ${7 * n}$. Une seule de ces faces se voit, tout en haut : elle porte $${t}$.\n\n$${7 * n} - ${t} = ${S}$ : la somme des faces cachées est $${S}$.`,
fautes: [{ a: 7 * n, m: 'Tu as compté toutes les faces horizontales. L\'une d\'elles n\'est pas cachée.' }, { a: 7 * (n - 1), m: 'As-tu oublié la face cachée du dé le plus haut, ou celle du dé le plus bas ?' }, { a: 7 - t, m: 'C\'est le nombre caché sous le dé du haut. Il y a d\'autres faces cachées.' }, { a: 7 * n + t, m: 'Le nombre du haut est visible : faut-il l\'ajouter ?' }, { a: 7 * (n - 1) - t, m: 'Compte de nouveau les dés de la tour : chacun a un dessus et un dessous.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G5"] = "19e2f1";
