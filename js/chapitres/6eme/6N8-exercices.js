// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6eurTexB(x) {
const v = this._6r(x);
return Number.isInteger(v) ? this._6tex(v) : v.toFixed(2).replace('.', '{,}');
},
_6matchRowB(nMax, shape) {
const s = 18, gap = 26;
let inner = '';
let x = 10;
for (let n = 1; n <= nMax; n++) {
if (shape === 'triangles') {
const h = this._6r(s * 0.87);
const B = k => `${x + k * s},60`, T = k => `${x + s / 2 + k * s},${60 - h}`;
for (let i = 0; i < n; i++) {
const j = Math.floor(i / 2);
const pts = i % 2 === 0 ? [B(j), B(j + 1), T(j)] : [T(j), T(j + 1), B(j + 1)];
inner += `<polygon points="${pts.join(' ')}" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>`;
}
const w = ((n + 1) * s) / 2;
inner += this._6svgText(x + w / 2, 80, `Étape ${n}`, { size: 10 });
x += w + gap;
} else {
for (let i = 0; i < n; i++) {
inner += `<rect x="${x + i * s}" y="${60 - s}" width="${s}" height="${s}" fill="none" stroke="#b45309" stroke-width="2.2"/>`;
}
inner += this._6svgText(x + (n * s) / 2, 80, `Étape ${n}`, { size: 10 });
x += n * s + gap;
}
}
return this._6svg(x, 90, inner, 340).replace('<svg ', `<svg role="img" aria-label="Rangées de ${shape === 'triangles' ? 'triangles' : 'carrés'} accolés, un de plus à chaque étape, étapes 1 à ${nMax}. Deux figures voisines ont une allumette en commun." `);
},
generate6N8(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const mk = (o) => this._6qB('6N8', t, Object.assign({ skill: 'Raisonner' }, o));
const S = '\\square';
if (t === 1) {
const sub = this.randChoice(['add', 'sub1', 'sub2', 'mult', 'div']);
let a, b, ans, eq, sol;
if (sub === 'add') { a = this.randInt(12, 250); ans = this.randInt(5, 250); b = a + ans; eq = Math.random() < 0.5 ? `${a} + ${S} = ${b}` : `${S} + ${a} = ${b}`; sol = `${S} = ${b} - ${a} = ${ans}`; }
else if (sub === 'sub1') { a = this.randInt(5, 150); b = this.randInt(5, 200); ans = a + b; eq = `${S} - ${a} = ${b}`; sol = `${S} = ${b} + ${a} = ${ans}`; }
else if (sub === 'sub2') { ans = this.randInt(5, 150); b = this.randInt(5, 200); a = ans + b; eq = `${a} - ${S} = ${b}`; sol = `${S} = ${a} - ${b} = ${ans}`; }
else if (sub === 'mult') { a = this.randInt(2, 12); ans = this.randInt(2, 12); b = a * ans; eq = Math.random() < 0.5 ? `${a} \\times ${S} = ${b}` : `${S} \\times ${a} = ${b}`; sol = `${S} = ${b} \\div ${a} = ${ans}`; }
else { a = this.randInt(2, 10); b = this.randInt(2, 12); ans = a * b; eq = `${S} \\div ${a} = ${b}`; sol = `${S} = ${b} \\times ${a} = ${ans}`; }
return mk({
title: 'Égalité à trou',
statement: `Quel nombre faut-il écrire dans la case pour que l'égalité soit vraie ?\n$$${eq}$$`,
type: 'exact', answer: String(ans),
hint1: sub === 'add' ? 'Pour retrouver un terme manquant d\'une somme, on effectue une soustraction.'
: (sub === 'mult' ? 'Pour retrouver un facteur manquant, on effectue une division.' : sub === 'sub2' ? 'On enlève un nombre caché. Que reste-t-il ? Combien a-t-on donc enlevé ?' : 'Utilise l\'opération « inverse » pour retrouver le nombre manquant.'),
hint2: sub === 'sub2' ? 'Ce qui est enlevé et ce qui reste font ensemble le nombre de départ.' : 'Rappel : l\'addition et la soustraction sont des opérations contraires, tout comme la multiplication et la division.',
solution: `Étape 1 : ${sub === 'sub2' ? 'on cherche ce qui a été enlevé' : 'on utilise l\'opération contraire'} :\n$$${sol}$$\nÉtape 2 (vérification) : en remplaçant la case par $${ans}$, l'égalité est vraie.\nLe nombre manquant est $${ans}$.`,
_v: { k: '6N8.hole', sub, a, b }
});
}
if (t === 2) {
const sub = this.randChoice(['prog', 'hole_dec', 'pattern', 'think']);
if (sub === 'prog') {
const a = this.randInt(2, 9), b = this.randInt(1, 20), x = this.randInt(2, 15);
const order = Math.random() < 0.5;
const r = order ? a * x + b : (x + b) * a;
const steps = order ? [`Multiplier par $${a}$`, `Ajouter $${b}$`] : [`Ajouter $${b}$`, `Multiplier par $${a}$`];
return mk({
title: 'Programme de calcul',
statement: `Voici un programme de calcul :\n• Choisir un nombre.\n• ${steps[0]}.\n• ${steps[1]}.\n**Quel résultat obtient-on en choisissant $${x}$ ?**`,
type: 'exact', answer: String(r),
hint1: 'Applique les étapes dans l\'ordre, une par une.',
hint2: 'Rappel : dans un programme de calcul, chaque instruction s\'applique au résultat de l\'instruction précédente.',
solution: (order ? `Étape 1 : $${x} \\times ${a} = ${a * x}$.\nÉtape 2 : $${a * x} + ${b} = ${r}$.` : `Étape 1 : $${x} + ${b} = ${x + b}$.\nÉtape 2 : $${x + b} \\times ${a} = ${r}$.`) + `\nEn choisissant $${x}$, on obtient $${r}$.`,
skill: 'Calculer',
_v: { k: '6N8.prog', a, b, x, order }
});
}
if (sub === 'hole_dec') {
const a = this.randInt(11, 199) / 10, ans = this.randInt(3, 150) / 10;
const b = this._6r(a + ans);
return mk({
title: 'Égalité à trou avec des décimaux',
statement: `Compléter l'égalité :\n$$${this._6tex(a)} + ${S} = ${this._6tex(b)}$$`,
type: 'exact', answer: this._6ans(ans), placeholder: 'Ex : 4,7',
hint1: 'Le nombre manquant est la différence entre le résultat et le terme connu.',
hint2: 'Rappel : pour soustraire des décimaux, on aligne les virgules (on peut compléter par des zéros).',
solution: `Étape 1 : le terme manquant d'une somme s'obtient par soustraction :\n$$${S} = ${this._6tex(b)} - ${this._6tex(a)} = ${this._6tex(ans)}$$\nÉtape 2 (vérification) : $${this._6tex(a)} + ${this._6tex(ans)} = ${this._6tex(b)}$.\nLe nombre manquant est $${this._6tex(ans)}$.`,
skill: 'Calculer',
_v: { k: '6N8.hole', sub: 'add', a, b }
});
}
if (sub === 'pattern') {
const a = this.randInt(3, 9), d = this.randChoice([2, 3, 4, 5, 6].filter((v) => v !== a)), n = this.randInt(4, 8);
const thing = this.randChoice(['jetons', 'carreaux', 'allumettes', 'perles']);
return mk({
title: 'Motif évolutif',
statement: `On construit une suite de motifs. L'étape $1$ compte $${a}$ ${thing}. À chaque nouvelle étape, on ajoute $${d}$ ${thing}.\n**Combien ${this._6D1de(thing)} compte l'étape $${n}$ ?**`,
type: 'exact', answer: String(a + (n - 1) * d),
hint1: `De l'étape $1$ à l'étape $${n}$, on ajoute des ${thing} $${n - 1}$ fois.`,
hint2: 'Rappel : dans un motif régulier, on ajoute toujours le même nombre d\'objets pour passer d\'une étape à la suivante.',
solution: `De l'étape $1$ à l'étape $${n}$, on ajoute $${n - 1}$ fois $${d}$ ${thing} : $${n - 1} \\times ${d} = ${(n - 1) * d}$.\nOn n'oublie pas l'étape $1$ : $${a} + ${(n - 1) * d} = ${a + (n - 1) * d}$.\nL'étape $${n}$ compte $${a + (n - 1) * d}$ ${thing}.`,
_v: { k: '6N8.pattern', a, d, n }
});
}
const a = this.randInt(2, 9), b = this.randInt(1, 30), x = this.randInt(2, 20);
return mk({
title: 'Je pense à un nombre',
statement: `Je pense à un nombre. Je le multiplie par $${a}$ puis j'ajoute $${b}$. J'obtiens $${a * x + b}$.\n**À quel nombre ai-je pensé ?**`,
type: 'exact', answer: String(x),
hint1: 'Remonte le programme à l\'envers en utilisant les opérations inverses.',
hint2: 'Rappel : on « défait » d\'abord la dernière opération ; le contraire d\'ajouter est soustraire, le contraire de multiplier est diviser.',
solution: `Étape 1 : on défait « ajouter $${b}$ » : $${a * x + b} - ${b} = ${a * x}$.\nÉtape 2 : on défait « multiplier par $${a}$ » : $${a * x} \\div ${a} = ${x}$.\nVérification : $${x} \\times ${a} + ${b} = ${a * x + b}$. J'ai pensé à $${x}$.`,
_v: { k: '6N8.think', a, b, r: a * x + b }
});
}
if (t === 3) {
const sub = this.randChoice(['reverse', 'bar_sum', 'bar_diff', 'pattern_far']);
if (sub === 'reverse') {
const a = this.randInt(2, 9), b = this.randInt(1, 15), x = this.randInt(2, 25);
const r = (x + b) * a;
return mk({
title: 'Retrouver le nombre de départ',
statement: `Un programme de calcul consiste à ajouter $${b}$ au nombre choisi, puis à multiplier le résultat par $${a}$.\nOn obtient $${r}$.\n**Quel nombre a été choisi au départ ?**`,
type: 'exact', answer: String(x),
hint1: 'Parcours le programme à l\'envers : la dernière étape est défaite en premier.',
hint2: 'Rappel : pour remonter un programme, on applique les opérations contraires dans l\'ordre inverse (diviser défait multiplier, soustraire défait ajouter).',
solution: `Étape 1 : on défait « multiplier par $${a}$ » : $${r} \\div ${a} = ${x + b}$.\nÉtape 2 : on défait « ajouter $${b}$ » : $${x + b} - ${b} = ${x}$.\nVérification : $(${x} + ${b}) \\times ${a} = ${r}$. Le nombre choisi est $${x}$.`,
_v: { k: '6N8.reverse', a, b, r }
});
}
if (sub === 'bar_sum') {
const k = this.randInt(2, 6), u = this.randInt(3, 40);
const ctx = this.randChoice([
['Lou et son frère ont ensemble', 'billes', 'Lou en a', 'fois plus que son frère', 'Combien de billes a son frère ?'],
['Un panier contient en tout', 'fruits', 'Il y a', 'fois plus de pommes que de poires', 'Combien y a-t-il de poires ?'],
['Deux classes récoltent en tout', 'bouchons', 'La première en récolte', 'fois plus que la seconde', 'Combien la seconde classe en a-t-elle récolté ?']
]);
return mk({
title: 'Problème à nombre inconnu (schéma en barres)',
statement: `${ctx[0]} $${u * (k + 1)}$ ${ctx[1]}. ${ctx[2]} $${k}$ ${ctx[3]}.\n**${ctx[4]}**`,
type: 'exact', answer: String(u),
hint1: `Fais un schéma en barres : la petite quantité est une barre, la grande en vaut $${k}$.`,
hint2: 'Rappel : dans un schéma en barres, le total est partagé en barres de même valeur ; une barre vaut le total divisé par le nombre de barres.',
solution: `Étape 1 : la petite quantité vaut $1$ barre, la grande $${k}$ barres : en tout $1 + ${k} = ${k + 1}$ barres.\nÉtape 2 : $${k + 1}$ barres valent $${u * (k + 1)}$, donc une barre vaut $${u * (k + 1)} \\div ${k + 1} = ${u}$.\nLa réponse est $${u}$.`,
skill: 'Modéliser',
_v: { k: '6N8.barsum', kk: k, s: u * (k + 1) }
});
}
if (sub === 'bar_diff') {
const k = this.randInt(2, 6), u = this.randInt(3, 40);
const name = this.randChoice(['Inès', 'Paul', 'Zoé', 'Ilan', 'Maëlle', 'Tom']);
return mk({
title: 'Problème à nombre inconnu (écart)',
statement: `${name} a $${k}$ fois plus d'images que sa cousine. ${name} en a $${u * (k - 1)}$ de plus qu'elle.\n**Combien d'images a sa cousine ?**`,
type: 'exact', answer: String(u),
hint1: `Fais un schéma en barres : la cousine a 1 barre, ${name} en a $${k}$. Combien de barres l'écart représente-t-il ?`,
hint2: 'Rappel : l\'écart entre les deux quantités correspond exactement aux barres que l\'une possède en plus de l\'autre.',
solution: `L'écart de $${u * (k - 1)}$ correspond à $${k - 1}$ barre${k - 1 > 1 ? 's' : ''} : une barre vaut $${u * (k - 1)} \\div ${k - 1} = ${u}$.\nLa cousine a $${u}$ images.`,
skill: 'Modéliser',
_v: { k: '6N8.bardiff', kk: k, dd: u * (k - 1) }
});
}
const a = this.randInt(3, 12), d = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== a)), n = this.randInt(10, 60);
const thing = this.randChoice(['jetons', 'carreaux', 'allumettes', 'cubes']);
return mk({
title: 'Motif évolutif : étape éloignée',
statement: `Dans une suite de motifs, l'étape $1$ compte $${a}$ ${thing} et l'on ajoute $${d}$ ${thing} à chaque étape.\n**Combien ${this._6D1de(thing)} compte l'étape $${n}$ ?**`,
type: 'exact', answer: String(a + (n - 1) * d),
hint1: 'Inutile de dessiner toutes les étapes : cherche une règle de calcul.',
hint2: 'De l\'étape $1$ à l\'étape $2$, il y a un seul ajout. Et de l\'étape $1$ à l\'étape $3$ ? Continue.',
solution: `De l'étape $1$ à l'étape $${n}$, on fait $${n} - 1 = ${n - 1}$ ajouts de $${d}$ ${thing} : $${n - 1} \\times ${d} = ${(n - 1) * d}$.\nOn n'oublie pas l'étape $1$ : $${a} + ${(n - 1) * d} = ${a + (n - 1) * d}$.\nL'étape $${n}$ compte $${a + (n - 1) * d}$ ${thing}.`,
_v: { k: '6N8.pattern', a, d, n }
});
}
const sub = this.randChoice(['matches', 'pattern_rev', 'balance', 'two_prices']);
if (sub === 'matches') {
const shape = this.randChoice(['squares', 'triangles']);
const n = this.randInt(6, 50);
const per = shape === 'squares' ? 3 : 2;
const fig = this._6matchRowB(3, shape);
return mk({
title: 'Défi : motif d\'allumettes',
statement: `On construit une rangée de ${shape === 'squares' ? 'carrés' : 'triangles'} accolés avec des allumettes :\n${fig}**Combien d'allumettes faut-il pour l'étape $${n}$ ?**`,
type: 'exact', answer: String(per * n + 1),
hint1: shape === 'squares' ? 'Compte : étape 1 → 4, étape 2 → 7, étape 3 → 10. De combien augmente-t-on à chaque étape ?' : 'Compte : étape 1 → 3, étape 2 → 5, étape 3 → 7. De combien augmente-t-on à chaque étape ?',
hint2: `On ajoute $${per}$ allumettes à chaque étape, à partir de $${per + 1}$ allumettes.`,
solution: `Il faut $1$ allumette de départ puis $${per}$ allumettes par ${shape === 'squares' ? 'carré' : 'triangle'} : $${per} \\times ${n} + 1 = ${per * n + 1}$ allumettes.`,
skill: 'Chercher',
_v: { k: '6N8.matches', per, n }
});
}
if (sub === 'pattern_rev') {
const a = this.randInt(3, 12), d = this.randInt(2, 8), n = this.randInt(8, 40);
const N = a + (n - 1) * d;
return mk({
title: 'Défi : retrouver l\'étape',
statement: `Dans une suite de motifs, l'étape $1$ compte $${a}$ jetons et l'on ajoute $${d}$ jetons à chaque étape.\n**À quelle étape le motif compte-t-il $${N}$ jetons ?**`,
type: 'exact', answer: String(n),
hint1: `Combien de jetons ont été ajoutés depuis l'étape $1$ ?`,
hint2: 'Combien d\'ajouts cela fait-il ? Après un seul ajout, on est à l\'étape $2$.',
solution: `$${N} - ${a} = ${N - a}$ et $${N - a} \\div ${d} = ${n - 1}$ ajouts : c'est l'étape $${n - 1} + 1 = ${n}$.`,
_v: { k: '6N8.patternrev', a, d, N }
});
}
if (sub === 'balance') {
const k = this.randInt(2, 7), x = this.randInt(3, 30), a = this.randInt(2, 40);
return mk({
title: 'Défi : la balance',
statement: `Sur une balance en équilibre, on a d'un côté $${k}$ sachets identiques et une masse de $${a}$ g, de l'autre côté une masse de $${k * x + a}$ g.\n**Quelle est la masse d'un sachet, en grammes ?**`,
type: 'exact', answer: String(x),
hint1: `Traduis par une égalité à trou : $${k} \\times ${S} + ${a} = ${k * x + a}$.`,
hint2: 'Rappel : une balance reste en équilibre si l\'on retire la même masse des deux plateaux.',
solution: `$${k} \\times ${S} = ${k * x + a} - ${a} = ${k * x}$ donc $${S} = ${k * x} \\div ${k} = ${x}$. Un sachet pèse $${x}$ g.`,
skill: 'Modéliser',
_v: { k: '6N8.balance', kk: k, a, tot: k * x + a }
});
}
const [o1, o2, pMin, pMax, dMax] = this.randChoice([['une gomme', 'un cahier', 1, 5, 6], ['un stylo', 'un classeur', 3, 9, 8], ['un ballon', 'une raquette', 16, 50, 30], ['une règle', 'un compas', 2, 8, 14], ['une place de cinéma', 'une place de concert', 12, 22, 40]]);
const p = this.randInt(pMin, pMax) / 2, dd = this.randInt(1, dMax) / 2;
const s = this._6r(2 * p + dd);
return mk({
title: 'Défi : deux prix inconnus',
statement: `Ensemble, ${o1} et ${o2} coûtent $${this._6eurTexB(s)}$ €. ${o2.charAt(0).toUpperCase() + o2.slice(1)} coûte $${this._6eurTexB(dd)}$ € de plus qu'${o1}.\n**Quel est le prix d'${o1}, en euros ?**`,
type: 'exact', answer: this._6ans(p), placeholder: 'Ex : 3,5',
hint1: 'Schéma en barres : deux barres égales (le prix le plus bas) et un morceau en plus (l\'écart).',
hint2: 'Rappel : si l\'on retire l\'écart du prix total, il reste deux fois le prix le plus bas.',
solution: `$${this._6eurTexB(s)} - ${this._6eurTexB(dd)} = ${this._6eurTexB(2 * p)}$ puis $${this._6eurTexB(2 * p)} \\div 2 = ${this._6eurTexB(p)}$. ${o1.charAt(0).toUpperCase() + o1.slice(1)} coûte $${this._6eurTexB(p)}$ €.`,
skill: 'Modéliser',
_v: { k: '6N8.twoprices', s, dd }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N8'];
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
const F = (n, d) => `\\frac{${n}}{${d}}`;
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina'];
const mk = (id, t, o) => {
const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
};
const MOTIFS = {
L: { nom: 'en forme de L', cells: n => { const a = []; for (let y = 0; y <= n; y++) a.push([0, y]); for (let x = 1; x <= n; x++) a.push([x, n]); return a; } },
croix: { nom: 'en forme de croix', cells: n => { const a = [[0, 0]]; for (let i = 1; i <= n; i++) a.push([i, 0], [-i, 0], [0, i], [0, -i]); return a; } },
T: { nom: 'en forme de T', cells: n => { const a = []; for (let x = -n; x <= n; x++) a.push([x, 0]); for (let y = 1; y <= n; y++) a.push([0, y]); return a; } },
double: { nom: 'en double rangée', cells: n => { const a = []; for (let x = 0; x <= n; x++) a.push([x, 0], [x, 1]); return a; } },
triple: { nom: 'en triple rangée', cells: n => { const a = []; for (let x = 0; x <= n; x++) a.push([x, 0], [x, 1], [x, 2]); return a; } },
U: { nom: 'en forme de U', cells: n => { const a = [[1, n]]; for (let y = 0; y <= n; y++) a.push([0, y], [2, y]); return a; } },
H: { nom: 'en forme de H', cells: n => { const a = [[1, n]]; for (let y = 0; y <= 2 * n; y++) a.push([0, y], [2, y]); return a; } },
cadre: { nom: 'en forme de cadre', cells: n => { const a = [[0, 1], [n + 1, 1]]; for (let x = 0; x <= n + 1; x++) a.push([x, 0], [x, 2]); return a; } },
F: { nom: 'en forme de F', cells: n => { const a = []; for (let y = 0; y < 5; y++) a.push([0, y]); for (let x = 1; x <= n; x++) a.push([x, 0], [x, 2]); return a; } },
E: { nom: 'en forme de E', cells: n => { const a = []; for (let y = 0; y < 5; y++) a.push([0, y]); for (let x = 1; x <= n; x++) a.push([x, 0], [x, 2], [x, 4]); return a; } }
};
const motifSvg = (g, shape) => {
const s = 11, steps = [1, 2, 3].map(n => MOTIFS[shape].cells(n));
const box = steps.map(c => {
const xs = c.map(p => p[0]), ys = c.map(p => p[1]);
return { minx: Math.min(...xs), maxx: Math.max(...xs), miny: Math.min(...ys), maxy: Math.max(...ys) };
});
const H = Math.max(...box.map(b => (b.maxy - b.miny + 1) * s));
let inner = '', ox = 12;
steps.forEach((c, i) => {
const b = box[i], w = (b.maxx - b.minx + 1) * s, h = (b.maxy - b.miny + 1) * s, top = 10 + H - h;
for (const [x, y] of c) inner += `<rect x="${ox + (x - b.minx) * s}" y="${top + (y - b.miny) * s}" width="${s}" height="${s}" fill="rgba(16, 185, 129, 0.35)" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
inner += g._6svgText(ox + w / 2, 10 + H + 18, `Étape ${i + 1}`, { size: 11 });
ox += Math.max(w, 44) + 30;
});
return g._6svg(ox, H + 40, inner, 340).replace('<svg ', `<svg role="img" aria-label="Trois étapes d'un motif ${MOTIFS[shape].nom} : ${steps.map((c, i) => `${c.length} carreaux à l'étape ${i + 1}`).join(', ')}." `);
};
const motifCount = (shape, n) => MOTIFS[shape].cells(n).length;
const motifInfo = (shape) => {
const c1 = motifCount(shape, 1), d = motifCount(shape, 2) - c1;
return { c1, d };
};
G._6X_origWeight('6N8', 1, 1.5);
G._6X_add('6N8', 1, function () {
const a = this.randInt(2, 5), b = this.randInt(1, 10), x = this.randInt(1, 10);
const add = Math.random() < 0.6;
const r = add ? a * x + b : a * x - b;
if (r <= 0) return null;
const step2 = add ? `Ajouter $${b}$` : `Soustraire $${b}$`;
return mk('6N8', 1, {
title: 'Appliquer un programme de calcul',
statement: `Voici un programme de calcul :\n• Choisir un nombre.\n• Le multiplier par $${a}$.\n• ${step2} au résultat.\n**Quel nombre obtient-on si l'on choisit $${x}$ au départ ?**`,
type: 'exact', answer: String(r),
hint1: 'Effectue les instructions une par une, dans l\'ordre, en partant du nombre choisi.',
hint2: 'Dans un programme de calcul, chaque étape s\'applique au résultat de l\'étape précédente.',
solution: `Étape 1 : $${x} \\times ${a} = ${a * x}$.\nÉtape 2 : $${a * x} ${add ? '+' : '-'} ${b} = ${r}$.\nEn choisissant $${x}$, on obtient $${r}$.`,
_v: { k: '6N8.prog1', a, b, x, add }
});
});
G._6X_add('6N8', 1, function () {
const d = this.randInt(2, 12), len = this.randInt(4, 5), up = Math.random() < 0.65;
const u0 = up ? this.randInt(1, 30) : d * (len + 1) + this.randInt(0, 40);
const terms = []; for (let i = 0; i < len; i++) terms.push(u0 + (up ? d : -d) * i);
const next = terms[len - 1] + (up ? d : -d);
return mk('6N8', 1, {
title: 'Compléter une suite de nombres',
statement: `Dans cette suite, on passe d'un nombre au suivant en ${up ? 'ajoutant' : 'soustrayant'} toujours le même nombre :\n$$${terms.join(' \\; ; \\; ')} \\; ; \\; \\dots$$\n**Quel est le nombre suivant ?**`,
type: 'exact', answer: String(next),
hint1: 'Calcule l\'écart entre deux nombres qui se suivent.',
hint2: 'Une suite régulière garde le même écart entre deux termes consécutifs : on le vérifie sur plusieurs couples de nombres.',
solution: `Étape 1 : écart entre deux nombres consécutifs : $${up ? `${terms[1]} - ${terms[0]}` : `${terms[0]} - ${terms[1]}`} = ${d}$ (on vérifie : il est le même partout).\nÉtape 2 : $${terms[len - 1]} ${up ? '+' : '-'} ${d} = ${next}$.\nLe nombre suivant est $${next}$.`,
skill: 'Chercher',
_v: { k: '6N8.seq', terms }
});
});
G._6X_add('6N8', 1, function () {
const shape = this.randChoice(Object.keys(MOTIFS));
let n; do { n = this.randInt(4, 8); } while (motifCount(shape, 1) * (n - 1) === n * (motifCount(shape, 2) - motifCount(shape, 1)));
const ans = motifCount(shape, n);
const { c1, d } = motifInfo(shape);
const steps = [1, 2, 3].map(k => motifCount(shape, k));
return mk('6N8', 1, {
title: 'Motif évolutif dessiné',
statement: `Voici les trois premières étapes d'un motif ${MOTIFS[shape].nom} :\n${motifSvg(this, shape)}**Combien de carreaux compte l'étape $${n}$ ?**`,
type: 'exact', answer: String(ans),
hint1: 'Compte les carreaux des étapes 1, 2 et 3 : que remarques-tu d\'une étape à la suivante ?',
hint2: 'Dans un motif régulier, on ajoute toujours le même nombre de carreaux pour passer d\'une étape à la suivante.',
solution: `On compte $${steps.join('$, $')}$ carreaux : on ajoute $${d}$ carreaux à chaque étape.\nOn continue : ${[4, 5, 6, 7, 8].slice(0, n - 3).map((k) => `étape $${k}$ : $${motifCount(shape, k - 1)} + ${d} = ${motifCount(shape, k)}$`).join(' ; ')}.\nL'étape $${n}$ compte $${ans}$ carreaux (on peut aussi calculer $${c1} + ${n - 1} \\times ${d} = ${ans}$).`,
skill: 'Chercher',
_v: { k: '6N8.motif', shape, n }
});
});
G._6X_add('6N8', 1, function () {
const op = this.randChoice(['add', 'sub', 'mul', 'half']);
let x, a, r, txt, inv, invTxt;
if (op === 'add') { x = this.randInt(3, 80); a = this.randInt(5, 60); r = x + a; txt = `Je lui ajoute $${a}$`; inv = `${r} - ${a}`; invTxt = 'Le contraire de « ajouter » est « soustraire »'; }
else if (op === 'sub') { x = this.randInt(20, 99); a = this.randInt(3, x - 1); r = x - a; txt = `Je lui soustrais $${a}$`; inv = `${r} + ${a}`; invTxt = 'Le contraire de « soustraire » est « ajouter »'; }
else if (op === 'mul') { x = this.randInt(2, 12); a = this.randInt(2, 9); r = x * a; txt = `Je le multiplie par $${a}$`; inv = `${r} \\div ${a}`; invTxt = 'Le contraire de « multiplier » est « diviser »'; }
else { x = 2 * this.randInt(3, 40); a = 2; r = x / 2; txt = 'J\'en prends la moitié'; inv = `${r} \\times 2`; invTxt = 'Le contraire de « prendre la moitié » est « doubler »'; }
return mk('6N8', 1, {
title: 'Je pense à un nombre',
statement: `Je pense à un nombre. ${txt}. J'obtiens $${r}$.\n**À quel nombre ai-je pensé ?**`,
type: 'exact', answer: String(x),
hint1: 'Pour retrouver le nombre de départ, on effectue l\'opération contraire.',
hint2: 'Addition et soustraction se « défont » l\'une l\'autre, de même que multiplication et division.',
solution: `Étape 1 : ${invTxt}.\nÉtape 2 : $${inv} = ${x}$.\nJ'ai pensé à $${x}$ (vérification : on retrouve bien $${r}$).`,
_v: { k: '6N8.think1', op, a, r }
});
});
G._6X_origWeight('6N8', 2, 4);
G._6X_add('6N8', 2, function () {
const d = this.randInt(3, 25), len = 5, u0 = this.randInt(1, 50);
const terms = []; for (let i = 0; i < len; i++) terms.push(u0 + d * i);
const gap = this.randInt(1, 3);
const shown = terms.map((x, i) => (i === gap ? '\\square' : String(x)));
return mk('6N8', 2, {
title: 'Nombre manquant dans une suite régulière',
statement: `Dans cette suite, on ajoute toujours le même nombre pour passer d'un terme au suivant :\n$$${shown.join(' \\; ; \\; ')}$$\n**Quel nombre faut-il écrire dans la case ?**`,
type: 'exact', answer: String(terms[gap]),
hint1: 'Repère deux nombres connus qui se suivent pour trouver le nombre ajouté à chaque fois.',
hint2: 'Dans une suite régulière, l\'écart entre deux termes consécutifs est toujours le même.',
solution: `Étape 1 : écart constant : $${gap >= 2 ? `${terms[1]} - ${terms[0]}` : `${terms[4]} - ${terms[3]}`} = ${d}$.\nÉtape 2 : le terme manquant vaut $${terms[gap - 1]} + ${d} = ${terms[gap]}$.\nVérification : $${terms[gap]} + ${d} = ${terms[gap + 1]}$. Le nombre manquant est $${terms[gap]}$.`,
skill: 'Chercher',
_v: { k: '6N8.seqgap', shown: shown.map(s => (s === '\\square' ? null : +s)) }
});
});
G._6X_add('6N8', 2, function () {
const a = this.randInt(2, 9), x = this.randInt(2, 15), b = this.randInt(1, 30);
const c = a * x + b;
return mk('6N8', 2, {
title: 'Égalité à trou en deux étapes',
statement: `Quel nombre faut-il écrire dans la case pour que l'égalité soit vraie ?\n$$${a} \\times \\square + ${b} = ${c}$$`,
type: 'exact', answer: String(x),
hint1: `Commence par trouver la valeur de $${a} \\times \\square$.`,
hint2: 'Terme manquant d\'une somme : on soustrait. Facteur manquant d\'un produit : on divise.',
solution: `Étape 1 : $${a} \\times \\square + ${b} = ${c}$ donc $${a} \\times \\square = ${c} - ${b} = ${a * x}$.\nÉtape 2 : $\\square = ${a * x} \\div ${a} = ${x}$.\nVérification : $${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${c}$. Le nombre est $${x}$.`,
_v: { k: '6N8.hole2', a, b, c }
});
});
G._6X_origWeight('6N8', 3, 4);
G._6X_add('6N8', 3, function () {
const small = this.randInt(5, 60), D = this.randInt(2, 30), big = small + D, S = small + big;
const [p1, p2] = this.shuffle(PRENOMS).slice(0, 2);
const obj = this.randChoice(['billes', 'cartes', 'timbres', 'images']);
const askBig = Math.random() < 0.5;
const voyelle = /^[AEIOUH]/.test(p1);
return mk('6N8', 3, {
title: 'Somme et différence de deux nombres inconnus',
statement: `Ensemble, ${p1} et ${p2} ont $${S}$ ${obj}. ${p2} en a $${D}$ de plus ${voyelle ? "qu'" : 'que '}${p1}.\n**Combien ${this._6D1de(obj)} a ${askBig ? p2 : p1} ?**`,
type: 'exact', answer: String(askBig ? big : small),
hint1: `Fais un schéma en barres : la barre ${/^[AEIOUH]/.test(p2) ? "d'" : 'de '}${p2} est celle ${voyelle ? "d'" : 'de '}${p1} avec un morceau de $${D}$ en plus.`,
hint2: 'Si l\'on retire l\'écart du total, il reste deux parts égales.',
solution: `Étape 1 : on retire l'écart : $${S} - ${D} = ${2 * small}$ ; il reste deux parts égales à la part ${voyelle ? "d'" : 'de '}${p1}.\nÉtape 2 : ${p1} a $${2 * small} \\div 2 = ${small}$ ${obj}.\nÉtape 3 : ${p2} a $${small} + ${D} = ${big}$ ${obj}.\nVérification : $${small} + ${big} = ${S}$. Réponse : $${askBig ? big : small}$ ${obj}.`,
skill: 'Modéliser',
_v: { k: '6N8.sumdiff', S, D, askBig }
});
});
G._6X_add('6N8', 3, function () {
const shape = this.randChoice(Object.keys(MOTIFS));
const n = this.randInt(10, 40), ans = motifCount(shape, n);
const { c1, d } = motifInfo(shape);
return mk('6N8', 3, {
title: 'Motif dessiné : étape éloignée',
statement: `Voici les trois premières étapes d'un motif ${MOTIFS[shape].nom} :\n${motifSvg(this, shape)}**Combien de carreaux compte l'étape $${n}$ ?**`,
type: 'exact', answer: String(ans),
hint1: 'Inutile de dessiner toutes les étapes : cherche combien de carreaux on ajoute à chaque étape et combien de fois on les ajoute.',
hint2: 'De l\'étape $1$ à l\'étape $2$, il y a un seul ajout. Et de l\'étape $1$ à l\'étape $3$ ? Continue.',
solution: `L'étape $1$ compte $${c1}$ carreaux et on ajoute $${d}$ carreaux à chaque étape.\nDe l'étape $1$ à l'étape $${n}$, on fait $${n - 1}$ ajouts : $${n - 1} \\times ${d} = ${(n - 1) * d}$.\nOn n'oublie pas l'étape $1$ : $${c1} + ${(n - 1) * d} = ${ans}$.\nL'étape $${n}$ compte $${ans}$ carreaux.`,
skill: 'Chercher',
_v: { k: '6N8.motif', shape, n }
});
});
G._6X_origWeight('6N8', 4, 4);
G._6X_add('6N8', 4, function () {
let a, b, c, d, x;
do { a = this.randInt(4, 9); c = this.randInt(2, a - 2); x = this.randInt(2, 12); b = this.randInt(1, 20); d = (a - c) * x + b; } while (d > 120);
const tbl = [0, 1, 2].map(k => `$${k}$ donne $${a * k + b}$ avec A et $${c * k + d}$ avec B`).join(' ; ');
return mk('6N8', 4, {
title: 'Deux programmes, un même résultat',
statement: `• **Programme A** : choisir un nombre, le multiplier par $${a}$, puis ajouter $${b}$.\n• **Programme B** : choisir un nombre, le multiplier par $${c}$, puis ajouter $${d}$.\n**Quel nombre faut-il choisir pour obtenir le même résultat avec les deux programmes ?**`,
type: 'exact', answer: String(x),
hint1: 'Teste quelques nombres entiers avec les deux programmes et observe comment évolue l\'écart entre les résultats.',
hint2: `Quand le nombre choisi augmente de 1, le résultat de A augmente de $${a}$ et celui de B de $${c}$ : l'écart se réduit donc de $${a} - ${c}$ à chaque fois.`,
solution: `Étape 1 : essais : ${tbl}.\nÉtape 2 : avec $0$, l'écart est $${d} - ${b} = ${d - b}$ ; il diminue de $${a - c}$ quand le nombre augmente de 1. Il s'annule après $${d - b} \\div ${a - c} = ${x}$ augmentations.\nÉtape 3 : vérification avec $${x}$ : $${a} \\times ${x} + ${b} = ${a * x + b}$ et $${c} \\times ${x} + ${d} = ${c * x + d}$.\nIl faut choisir $${x}$.`,
skill: 'Raisonner',
_v: { k: '6N8.twoprogs', a, b, c, d }
});
});
G._6X_add('6N8', 4, function () {
const shape = this.randChoice(Object.keys(MOTIFS));
const n = this.randInt(12, 60), N = motifCount(shape, n);
const { c1, d } = motifInfo(shape);
return mk('6N8', 4, {
title: 'Motif : retrouver le numéro de l\'étape',
statement: `Voici les trois premières étapes d'un motif ${MOTIFS[shape].nom} :\n${motifSvg(this, shape)}**À quelle étape le motif compte-t-il $${N}$ carreaux ?**`,
type: 'exact', answer: String(n),
hint1: 'Trouve d\'abord combien de carreaux on ajoute à chaque étape, puis combien de carreaux ont été ajoutés depuis l\'étape 1.',
hint2: 'Enlève les carreaux de l\'étape $1$, puis cherche le nombre d\'ajouts. Après un seul ajout, on est à l\'étape $2$.',
solution: `L'étape $1$ compte $${c1}$ carreaux et on en ajoute $${d}$ à chaque étape.\nCarreaux ajoutés depuis l'étape $1$ : $${N} - ${c1} = ${N - c1}$, soit $${N - c1} \\div ${d} = ${n - 1}$ ajouts.\nAprès $${n - 1}$ ajouts, on est à l'étape $${n - 1} + 1 = ${n}$.\nLe motif compte $${N}$ carreaux à l'étape $${n}$.`,
skill: 'Chercher',
_v: { k: '6N8.motifrev', shape, N }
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
erreur_6N8() {
const cas = pick([1, 2, 3, 3, 4, 4]), RETOUR = { type: 'relations', sujet: 'retrouver un nombre', demande: 'Quel est ce nombre $n$ ?', cible: 'n', indice: 'Essaie la réponse finale dans l\'énoncé : que trouves-tu ?', indice2: 'Vérifie chaque ligne : quelle opération a-t-on défaite, et le calcul est-il juste ?' };
if (cas > 1) {
let a, n, c, b;
do {
a = cas === 3 ? pick([2, 5]) : rnd(2, 6); n = rnd(3, 12); c = cas === 3 ? rnd(3, 19) : a * rnd(1, 4); b = cas === 2 ? a * n - c : a * n + c;
} while (cas === 2 ? b <= c : cas === 3 ? b % 10 >= c % 10 : a * n - a === n || n === a);
const suite = { intro: `Je pense à un nombre $n$, je le multiplie par $${a}$, ${cas === 2 ? 'j\'enlève' : 'j\'ajoute'} $${c}$ et je trouve $${b}$. Voici la recherche ${de(nom())}.`, v: { n }, reponse: n };
if (cas === 2) {
return Object.assign(suite, RETOUR, {
fausse: 2, lignes: [`$${a} \\times n - ${c} = ${b}$`, `$${a} \\times n = ${b} - ${c}$`, `$${a} \\times n = ${b - c}$`, `$n = ${(b - c) / a}$`],
pourquoi: `Pour revenir en arrière, on fait l'opération inverse : on a enlevé $${c}$, il faut donc l'**ajouter**.`,
correction: `$${a} \\times n = ${b} + ${c} = ${b + c}$, donc $n = ${b + c} \\div ${a} = ${n}$.`
});
}
const m = cas === 3 ? b - c + 10 : b - c;
return Object.assign(suite, RETOUR, {
fausse: cas, lignes: [`$${a} \\times n + ${c} = ${b}$`, `$${a} \\times n = ${b} - ${c}$`, `$${a} \\times n = ${m}$`, `$n = ${cas === 3 ? m / a : m - a}$`],
pourquoi: cas === 3 ? `La méthode est bonne, mais $${b} - ${c} = ${b - c}$, et non $${m}$ : une retenue a été oubliée.` : `Le nombre $n$ a été multiplié par $${a}$. Pour revenir en arrière, on **divise** par $${a}$, on ne soustrait pas.`,
correction: `$${a} \\times n = ${b - c}$, donc $n = ${b - c} \\div ${a} = ${n}$.`
});
}
const a = rnd(2, 6), n = rnd(3, 12), c = a * rnd(1, 4), b = a * n + c;
return {
type: 'relations', sujet: 'retrouver un nombre', intro: `Je pense à un nombre $n$, je le multiplie par $${a}$, j'ajoute $${c}$ et je trouve $${b}$. Voici la recherche ${de(nom())}.`, fausse: 2, v: { n },
lignes: [`$${a} \\times n + ${c} = ${b}$`, `$${a} \\times n = ${b} + ${c}$`, `$${a} \\times n = ${b + c}$`, `$n = ${(b + c) / a}$`],
pourquoi: `Pour revenir en arrière, on fait l'opération inverse : on a ajouté $${c}$, il faut donc le **soustraire**.`,
correction: `$${a} \\times n = ${b} - ${c} = ${b - c}$, donc $n = ${b - c} \\div ${a} = ${n}$.`,
demande: 'Quel est ce nombre $n$ ?', reponse: n, cible: 'n',
indice: 'Essaie la réponse finale dans l\'énoncé : que trouves-tu ?', indice2: 'Vérifie chaque ligne : quelle opération a-t-on défaite, et le calcul est-il juste ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_6N8(tier) {
if (tier > 3) return null;
const r = rnd(2, 9), u = rnd(1, 20, [r]), n = tier === 1 ? rnd(4, 6) : rnd(8, 15);
if (tier < 3) {
return exo({
title: 'Suite de nombres au tableur', skill: 'Comprendre une formule recopiée',
statement: `Dans un tableur, la cellule **A1** contient $${u}$. Dans **A2**, on écrit la formule \`=A1+${r}\`, puis on la recopie vers le bas : chaque cellule ajoute $${r}$ à celle du dessus. Quel nombre s'affiche dans la cellule **A${n}** ?`, answer: String(u + (n - 1) * r),
hint1: 'Écris les premières valeurs : A1, A2, A3…', hint2: `Combien de fois ajoute-t-on $${r}$ pour passer de A1 à A${n} ?`,
solution: `De A1 à A${n}, on ajoute $${n - 1}$ fois $${r}$ : $${u} + ${n - 1} \\times ${r} = ${u} + ${(n - 1) * r} = ${u + (n - 1) * r}$.`
});
}
const k = pick([2, 2, 3, 3, 4, 5, 10]), div = k < 10 && Math.random() < 0.45, d = rnd(1, k > 3 ? 6 : 9), S = [0, 1, 2, 3, 4].map((i) => d * k ** (div ? 4 - i : i)), t = S.slice(0, 4), mil = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
return exo({
title: 'Retrouver la règle d\'une suite au tableur', skill: 'Trouver une régularité',
statement: `Dans un tableur, une formule a été recopiée vers le bas à partir de **A2**. On lit : A1 : $${t[0]}$ ; A2 : $${t[1]}$ ; A3 : $${t[2]}$ ; A4 : $${t[3]}$. Quel nombre s'affiche dans **A5** ?`, answer: String(S[4]),
hint1: `Compare chaque nombre au précédent : ${div ? 'enlève-t-on' : 'ajoute-t-on'} toujours la même quantité ?`, hint2: `Cherche par quel nombre on ${div ? 'divise' : 'multiplie'} à chaque étape.`,
solution: div ? `$${mil(t[0])} \\div ${mil(t[1])} = ${k}$, $${mil(t[1])} \\div ${mil(t[2])} = ${k}$ et $${mil(t[2])} \\div ${mil(t[3])} = ${k}$ : on divise par $${k}$ à chaque étape.\n\nDans A5 : $${mil(t[3])} \\div ${k} = ${S[4]}$.`
: `$${mil(t[1])} \\div ${mil(t[0])} = ${k}$, $${mil(t[2])} \\div ${mil(t[1])} = ${k}$ et $${mil(t[3])} \\div ${mil(t[2])} = ${k}$ : chaque cellule est égale à $${k}$ fois celle du dessus.\n\nDans A5 : $${mil(t[3])} \\times ${k} = ${mil(S[4])}$.`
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const bande = G.atelierFigures.bande;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const S = '\\square';
const range = (n) => [...Array(n).keys()];
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const pile = (a, b, m) => (a % b ? [] : [{ a: String(a / b), m }]);
const enMots = ({ b, m }) => [...(b ? [`${b} ${pl(b, 'boîte')}`] : []), ...m.map((x) => `${x} kg`)].join(', ');
const balance = (g, d) => {
const W = 160, cote = ({ b, m }, x0) => {
const objets = [...range(b).map(() => ['?', C.bleu, b > 3 ? 22 : 25]), ...m.map((v) => [`${v} kg`, C.gris, v > 9 ? 47 : 40])], l = objets.reduce((s, o) => s + o[2] + 3, -3), x = x0 + W / 2;
let p = x - l / 2, s = L(x0 + 4, 36, x0 + W - 4, 36, { w: 3 }) + L(x, 36, x, 60);
for (const [t, c, w] of objets) { s += rect(p, 5, w, 30, { fond: c, f: 0.22, c, w: 1.6 }) + T(p + w / 2, 25, t, { c, t: 13 }); p += w + 3; }
return s;
};
return fig(`Balance en équilibre. Plateau de gauche : ${enMots(g)}. Plateau de droite : ${enMots(d)}. ${g.b + d.b > 1 ? 'Les boîtes sont identiques et leur masse est inconnue.' : 'La masse de la boîte est inconnue.'}`,
cote(g, 0) + cote(d, 168) + L(80, 60, 248, 60, { w: 3 }) + polygone([[164, 60], [149, 86], [179, 86]], { fond: C.gris, c: C.gris }));
};
const FORMES = [
['un rond', 'rond', (x) => cercle(x, 14, 10, { fond: C.bleu, f: 0.5, c: C.bleu })],
['un carré', 'carré', (x) => rect(x - 9.5, 4.5, 19, 19, { fond: C.orange, f: 0.5, c: C.orange })],
['un triangle', 'triangle', (x) => polygone([[x - 11, 24], [x + 11, 24], [x, 4]], { fond: C.vert, f: 0.5, c: C.vert })],
['une croix', 'croix', (x) => L(x - 8, 6, x + 8, 22, { c: C.rouge, w: 4 }) + L(x - 8, 22, x + 8, 6, { c: C.rouge, w: 4 })]
];
const BORDS = [
{ dit: 'Le centre est une rangée de carreaux bleus', c: (n) => [1, n], a: 8, d: 2 },
{ dit: 'Le centre est formé de deux rangées de carreaux bleus', c: (n) => [2, n], a: 10, d: 2 },
{ dit: 'Le centre est un carré de carreaux bleus', c: (n) => [n, n], a: 8, d: 4 }
];
const bordure = (t) => {
const u = 15; let x = 0, s = '';
const bas = (t.c(3)[0] + 2) * u;
for (const n of [1, 2, 3]) {
const [l, c] = t.c(n), y = bas - (l + 2) * u;
for (let i = 0; i < l + 2; i++) for (let j = 0; j < c + 2; j++) { const dedans = i > 0 && i <= l && j > 0 && j <= c; s += rect(x + j * u, y + i * u, u, u, { fond: dedans ? C.bleu : C.orange, f: dedans ? 0.6 : 0.3, w: 1.2 }); }
s += T(x + (c + 2) * u / 2, bas + 19, `étape ${n}`, { t: 13 }); x += Math.max((c + 2) * u, 48) + 24;
}
return fig(`Trois étapes d'un motif. Au centre, des carreaux bleus : ${[1, 2, 3].map((n) => `${t.c(n)[0]} ${pl(t.c(n)[0], 'ligne')} de ${t.c(n)[1]} à l'étape ${n}`).join(', ')}. Une bordure de carreaux orange, large d'un carreau, fait tout le tour, coins compris.`, s);
};
const VITE = [
{ r: (n) => [n, n], p: 1, m: 'un carré et un carreau de plus' }, { r: (n) => [n, n], p: 2, m: 'un carré et deux carreaux de plus' },
{ r: (n) => [n, n + 1], p: 0, m: 'un rectangle qui a une colonne de plus que de lignes' }, { r: (n) => [n, n + 2], p: 0, m: 'un rectangle qui a deux colonnes de plus que de lignes' },
{ r: (n) => [n, n + 1], p: 1, m: 'un rectangle qui a une colonne de plus que de lignes, et un carreau de plus' }, { r: (n) => [n, n + 2], p: 1, m: 'un rectangle qui a deux colonnes de plus que de lignes, et un carreau de plus' }
];
const total = (t, n) => t.r(n)[0] * t.r(n)[1] + t.p;
const vite = (t) => {
const u = 15, bas = 4 * u; let x = 0, s = '';
for (const n of [1, 2, 3]) {
const [l, c] = t.r(n), k = (i, j, f) => rect(x + j * u, bas - (i + 1) * u, u, u, { fond: f, f: 0.45, w: 1.2 });
for (let i = 0; i < l; i++) for (let j = 0; j < c; j++) s += k(i, j, C.bleu);
if (t.p > 0) s += k(0, c, C.orange);
if (t.p > 1) s += k(l, 0, C.orange);
const w = (c + (t.p ? 1 : 0)) * u; s += T(x + Math.max(w, 48) / 2, bas + 19, `étape ${n}`, { t: 13 }); x += Math.max(w, 48) + 26;
}
return fig(`Trois étapes d'un motif. Carreaux bleus : ${[1, 2, 3].map((n) => `${t.r(n)[0]} ${pl(t.r(n)[0], 'ligne')} de ${t.r(n)[1]} à l'étape ${n}`).join(', ')}. ${t.p ? `Carreaux orange : ${t.p} à chaque étape.` : 'Aucun autre carreau.'}`, s);
};
const totaux = (m, t, c) => (m === 0 ? [3 * t, t + 2 * c] : m === 1 ? [2 * t + c, t + c] : [t + 2 * c, t + c]);
const ANCIENS = { 'en forme de L': [3, 2], 'en forme de croix': [5, 4], 'en forme de T': [4, 3], 'en double rangée': [4, 2], 'en triple rangée': [6, 3], 'en forme de U': [5, 2], 'en forme de H': [7, 4], 'en forme de cadre': [8, 2], 'en forme de F': [7, 2], 'en forme de E': [8, 3] };
const AJOUTS = 'Tu as compté un ajout pour l\'étape $1$. Elle est déjà construite : on commence à ajouter en passant à l\'étape $2$.';
const PROPORTION = 'Tu as multiplié l\'étape $1$ par le numéro de l\'étape. Essaie ce calcul pour l\'étape $2$ : trouves-tu le bon nombre ?';
const JUSTE = 'Refais le calcul de cette ligne, et relis l\'énoncé. Quelle est la première ligne qui ne suit pas de ce qui précède ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N8(q, o) {
const s = q.statement, N = o.nombres(s.replace(/<div[\s\S]*<\/div>|<svg[\s\S]*<\/svg>/g, ' ')), d = (x) => (x < 0 ? '' : x === 0 ? '0' : o.decimal(x, 3)), ex = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? d(x) : ''), titre = q.title.replace(/^Défi : /, '');
const garde = (l) => l.filter((f) => f.a !== '');
switch (titre) {
case 'Égalité à trou': case 'Égalité à trou (addition)': case 'Égalité à trou (multiplication)': case 'Égalité à trou avec des décimaux': {
const eq = s.match(/\$\$([\s\S]*?)\$\$/)[1], [a, b] = o.nombres(eq);
if (/\\times/.test(eq)) return garde([{ a: d(a * b), m: 'Tu as multiplié les deux nombres. Ici, le résultat de la multiplication est déjà connu : on cherche un facteur.' }, { a: d(b - a), m: 'Tu as soustrait. La soustraction défait une addition ; ici, il faut défaire une multiplication.' }]);
if (/\\div/.test(eq)) return garde([{ a: d(b / a), m: 'Tu as divisé encore une fois. Le nombre caché a été partagé : il est plus grand que le résultat.' }, { a: d(a + b), m: 'Tu as additionné. L\'addition défait une soustraction ; ici, il faut défaire une division.' }, { a: d(Math.abs(a - b)), m: 'Tu as soustrait. Quelle opération défait une division ?' }]);
if (/^\s*\\(square|ldots) *-/.test(eq)) return garde([{ a: d(Math.abs(b - a)), m: 'Tu as soustrait. On a enlevé quelque chose au nombre caché : il est plus grand que le résultat.' }]);
if (/-/.test(eq)) return garde([{ a: d(a + b), m: `Tu as additionné. Le nombre caché est enlevé à $${nb(a)}$ : il ne peut pas être plus grand que lui.` }]);
return garde([{ a: d(a + b), m: 'Tu as additionné les deux nombres. Le total est déjà donné, à droite du signe $=$ : on cherche ce qui manque pour l\'atteindre.' },
...(/déc/.test(titre) ? [{ a: d(b - a + 1), m: 'Vérifie la soustraction en colonnes : une retenue a peut-être été oubliée.' }] : [])]);
}
case 'Égalité à trou en deux étapes': case 'Je pense à un nombre': {
if (/moitié/.test(s)) return garde([{ a: d(N[0] / 2), m: 'Tu as encore pris la moitié. Le nombre pensé est plus grand que sa moitié.' }]);
if (N.length < 3) {
const [a, b] = N;
if (/multiplie/.test(s)) return garde([{ a: d(a * b), m: 'Tu as multiplié encore une fois. On cherche le nombre d\'avant la multiplication.' }, { a: d(b - a), m: 'Tu as soustrait. Quelle opération défait une multiplication ?' }]);
return /ajoute/.test(s) ? garde([{ a: d(a + b), m: 'Tu as ajouté encore une fois. On cherche le nombre d\'avant l\'addition.' }]) : garde([{ a: d(Math.abs(b - a)), m: 'Tu as soustrait encore une fois. On cherche le nombre d\'avant la soustraction.' }]);
}
const [a, b, c] = N;
return garde([{ a: d(c - b), m: `Tu as bien défait l'addition. C'est ${/pense/.test(s) ? 'le nombre pensé multiplié' : 'la case multipliée'} par $${a}$ : il reste une opération à défaire.` },
{ a: d((c + b) / a), m: 'Tu as ajouté le nombre qu\'il fallait enlever. Pour défaire une addition, on soustrait.' },
{ a: d(c - b - a), m: 'Tu as soustrait deux fois. La deuxième opération à défaire est une multiplication.' },
{ a: ex(c / a), m: 'As-tu commencé par diviser ? On défait d\'abord la dernière opération, qui est l\'addition.' }]);
}
case 'Appliquer un programme de calcul': case 'Programme de calcul': {
const E = [...s.matchAll(/(multiplier par|Ajouter|Soustraire) \$(\d+)\$/gi)].map((m) => [m[1][0].toLowerCase(), +m[2]]), x = +s.match(/choisi(?:ssant|t) \$(\d+)\$/)[1];
const f = (v, [t, k]) => (t === 'm' ? v * k : t === 'a' ? v + k : v - k), k = E.find((e) => e[0] === 'm')[1];
return garde([{ a: d(f(x, E[0])), m: 'C\'est le résultat de la première instruction. Il reste une instruction à appliquer.' },
{ a: d(f(f(x, E[1]), E[0])), m: 'Tu as appliqué les instructions dans le désordre. On les suit de haut en bas.' },
{ a: d(E.reduce((v, e) => (e[0] === 'm' ? v + k : f(v, e)), x)), m: `Tu as ajouté $${k}$ au lieu de multiplier par $${k}$.` },
{ a: d(E[0][0] === 'a' ? x + E[0][1] * k : -1), m: 'Seul le nombre ajouté a été multiplié. On multiplie tout le résultat de l\'instruction précédente.' }]);
}
case 'Retrouver le nombre de départ': {
const [b, a, r] = N;
return garde([{ a: d(r / a), m: 'Tu as bien défait la multiplication. Il reste à défaire l\'addition.' },
{ a: ex((r - b) / a), m: 'As-tu commencé par soustraire ? On défait d\'abord la dernière instruction, qui est la multiplication.' },
{ a: d(r / a + b), m: 'À la fin, tu as ajouté au lieu de soustraire. Pour défaire une addition, on soustrait.' },
{ a: d((r + b) * a), m: 'Tu as suivi le programme dans le bon sens. Ici, le nombre donné est le résultat : il faut remonter.' }]);
}
case 'Suite de nombres au tableur': {
const u = +s.match(/contient \$(\d+)\$/)[1], k = +s.match(/=A1\+(\d+)/)[1], n = +s.match(/cellule \*\*A(\d+)\*\* \?/)[1];
return garde([{ a: d(u + k), m: 'C\'est le contenu de A2. Continue à descendre.' }, { a: d(u + n * k), m: 'Tu as compté un ajout pour A1. A1 contient le nombre de départ : le premier ajout se fait en A2.' },
{ a: d((n - 1) * k), m: 'C\'est tout ce qui a été ajouté. As-tu pensé au nombre écrit dans A1 ?' },
{ a: d(n * k), m: `Tu as multiplié $${k}$ par le numéro de la cellule. La suite ne commence pas à $0$ : que contient A1 ?` }]);
}
case 'Retrouver la règle d\'une suite au tableur': {
const t = [1, 2, 3, 4].map((i) => +s.match(new RegExp(`A${i} : \\$(\\d+)\\$`))[1]), k = t[0] / t[1], vus = [t[3] / k];
if (k > 1) return [[t[3] - k, `Tu as soustrait $${k}$. Essaie ce calcul à partir de A1 : trouves-tu le contenu de A2 ?`], [k, 'C\'est le nombre par lequel on divise. Il reste à faire la division.'], [t[2], 'Ce nombre est déjà écrit en A3. On descend dans le tableau : quel nombre vient après A4 ?'], [t[3], 'C\'est le contenu de A4. Applique la règle encore une fois.']].filter(([x]) => x > 0 && !vus.includes(x) && vus.push(x)).map(([x, m]) => ({ a: d(x), m }));
return [{ a: d(2 * t[3] - t[2]), m: 'Tu as ajouté le dernier écart. Regarde les écarts entre deux nombres consécutifs : sont-ils tous égaux ?' }, { a: d(t[3] + t[1] - t[0]), m: 'Tu as ajouté le premier écart. Les écarts ne sont pas tous égaux : cherche une autre opération.' }].filter((f) => f.a && !/^(?:0|-.*)$/.test(f.a));
}
case 'Compléter une suite de nombres': {
const t = o.nombres(s.match(/\$\$([\s\S]*?)\$\$/)[1]), n = t.length, k = t[1] - t[0];
return garde([{ a: d(Math.abs(k)), m: 'C\'est l\'écart entre deux nombres consécutifs. Utilise-le pour trouver le nombre suivant.' }, { a: d(t[n - 2]), m: 'Tu es revenu en arrière. La suite avance-t-elle en augmentant ou en diminuant ?' }, { a: d(t[n - 1]), m: 'Ce nombre est déjà le dernier écrit. On cherche celui d\'après.' }, { a: d(t[n - 1] + 2 * k), m: 'Tu as sauté un nombre : applique la règle une seule fois.' }]);
}
case 'Nombre manquant dans une suite régulière': {
const T0 = s.match(/\$\$([\s\S]*?)\$\$/)[1].match(/\d+|\\square/g), i = T0.findIndex((t) => /square/.test(t)), av = parseInt(T0[i - 1], 10), ap = parseInt(T0[i + 1], 10);
return garde([{ a: d((ap - av) / 2), m: 'C\'est l\'écart entre deux nombres consécutifs. Ajoute-le au nombre placé juste avant la case.' }, { a: d(ap - av), m: 'C\'est l\'écart entre le nombre d\'avant et celui d\'après la case. Il correspond à deux pas de la suite.' }, { a: [d(av), d(ap)], m: 'Ce nombre est déjà écrit à côté de la case. On passe de l\'un à l\'autre avec toujours le même ajout.' }]);
}
case 'Motif évolutif': case 'Motif évolutif : étape éloignée': case 'Motif évolutif dessiné': case 'Motif dessiné : étape éloignée': case 'motif d\'allumettes': {
const n = N[N.length - 1], vu = Object.keys(ANCIENS).find((k) => s.includes(k)), carre = /rangée de carrés/.test(s), rangee = /rangée de (carrés|triangles)/.test(s);
const [a, p] = vu ? ANCIENS[vu] : rangee ? (carre ? [4, 3] : [3, 2]) : [+s.match(/étape \$1\$[^$]*\$(\d+)\$/)[1], +s.match(/ajoute \$(\d+)\$/)[1]];
return garde([{ a: d(a * n), m: rangee ? `Tu as compté $${a}$ allumettes par ${carre ? 'carré' : 'triangle'}. Deux figures voisines ont une allumette en commun.` : PROPORTION }, { a: d(a + n * p), m: AJOUTS },
{ a: d((n - 1) * p), m: 'C\'est tout ce qui a été ajouté depuis l\'étape $1$. As-tu compté l\'étape $1$ elle-même ?' },
{ a: d(n * p), m: `Tu as multiplié l'ajout par le numéro de l'étape. Essaie ce calcul pour l'étape $1$ : trouves-tu $${a}$ ?` }]);
}
case 'retrouver l\'étape': case 'Motif : retrouver le numéro de l\'étape': {
const T1 = N[N.length - 1], vu = Object.keys(ANCIENS).find((k) => s.includes(k)), [a, p] = vu ? ANCIENS[vu] : [N[1], N[2]];
return garde([{ a: d((T1 - a) / p), m: 'C\'est le nombre d\'ajouts depuis l\'étape $1$. Après un seul ajout, à quelle étape est-on ?' }, { a: d(T1 - a), m: 'C\'est tout ce qui a été ajouté depuis l\'étape $1$. En combien d\'ajouts ?' },
{ a: ex(T1 / p), m: `As-tu divisé $${T1}$ directement ? L'étape $1$ contient déjà des ${/jetons/.test(s) ? 'jetons' : 'carreaux'} qui n'ont pas été ajoutés.` }]);
}
case 'Problème à nombre inconnu (schéma en barres)': case 'Schéma en barres': {
const [t, k] = titre === 'Schéma en barres' ? [N[0], 2] : N;
return garde([{ a: d(t / k), m: `Tu as divisé le total par $${k}$. Compte toutes les parts : celles de la grande quantité, et celle de la petite.` }, { a: d(t * k / (k + 1)), m: 'C\'est la plus grande des deux quantités. Relis la question.' }, { a: d(t - k), m: `Tu as enlevé $${k}$. « Fois plus » annonce une multiplication, pas un écart.` }]);
}
case 'Problème à nombre inconnu (écart)': {
const [k, e] = N;
return garde([{ a: d(e / (k + 1)), m: 'Tu as partagé comme si le nombre donné était le total. C\'est l\'écart : il correspond seulement aux parts en plus.' }, { a: d(e / k), m: `L'écart ne correspond pas à $${k}$ parts : la première part est commune aux deux.` }, { a: d(e * k / (k - 1)), m: 'C\'est la quantité la plus grande. On demande celle de la cousine.' }]);
}
case 'Somme et différence de deux nombres inconnus': case 'deux prix inconnus': {
const [t, e] = N, grand = /inconnus$/.test(titre) && titre[0] === 'S' && s.includes(`. ${(s.match(/ a (\S+) \?/) || [])[1]} en a `);
return garde([{ a: d((t + (grand ? -e : e)) / 2), m: 'Tu as trouvé l\'autre quantité. Relis la question : laquelle demande-t-on ?' }, { a: d(t / 2), m: 'Tu as partagé le total en deux parts égales. Or les deux quantités sont différentes.' },
{ a: d(t - e), m: 'Tu as bien enlevé l\'écart. Il reste maintenant deux barres égales.' }, { a: d(t / 2 + (grand ? e : -e)), m: 'Tu as partagé en deux, puis utilisé tout l\'écart. Vérifie : la somme de tes deux nombres est-elle bonne ?' }]);
}
case 'la balance': {
const [k, a, t] = N;
return garde([{ a: d(t - a), m: `Tu as bien enlevé $${a}$ g de chaque côté. C'est la masse des $${k}$ ensemble.` }, { a: d((t + a) / k), m: `Tu as ajouté $${a}$ g. Pour garder l'équilibre, on enlève la même masse des deux côtés.` }, { a: ex(t / k), m: `As-tu partagé $${t}$ g directement ? Il y a aussi une masse sur le même plateau.` }]);
}
case 'Deux programmes, un même résultat': {
const [a, b, c, e] = N, x = (e - b) / (a - c);
return garde([{ a: d(a * x + b), m: 'C\'est le résultat commun des deux programmes. On demande le nombre choisi au départ.' }, { a: d(e - b), m: 'C\'est l\'écart entre les deux résultats quand on choisit $0$. De combien diminue-t-il quand on choisit $1$ ?' }, { a: ex((e - b) / a), m: 'Le programme B change aussi quand le nombre augmente. Calcule les deux résultats pour ce nombre.' }]);
}
case 'Trouver l\'erreur : retrouver un nombre': return [{ a: ['1', '2', '3', '4'], m: JUSTE }];
case 'Corriger l\'erreur : retrouver un nombre': {
const f = s.match(/\$n = (\d+)\$/), [a, b, c] = N;
return garde([...(f ? [{ a: f[1], m: 'C\'est la réponse du travail faux. Essaie-la dans l\'énoncé : le résultat annoncé n\'est pas le bon.' }] : []), { a: d(/enlève/.test(s) ? c + b : c - b), m: `C'est la valeur de $${a} \\times n$. Il reste une opération à défaire.` }]);
}
default: return [];
}
},
familles_6N8() {
return {
1: [
() => {
const k = pick(['+', '+', '+', 'x', '-']), [a, b, c] = cherche(() => [rnd(3, k === 'x' ? 6 : 15), rnd(3, k === 'x' ? 6 : 15), rnd(2, 14)], ([x, y, z]) => { const s = k === 'x' ? x * y : x + y, v = k === '-' ? s + z : s - z; return v > 1 && ![x, y, z, s].includes(v) && z !== s && (k !== 'x' || x !== y); });
const s = k === 'x' ? a * b : a + b, x = k === '-' ? s + c : s - c, A = `${a} ${k === 'x' ? '\\times' : '+'} ${b}`, B = k === '-' ? `${S} - ${c}` : pick([`${S} + ${c}`, `${c} + ${S}`]), e = pick([[A, B], [A, B], [B, A]]);
return exo({
title: 'Le même résultat des deux côtés', skill: 'Comprendre le signe =',
statement: `Quel nombre cache la case ?\n$$${e[0]} = ${e[1]}$$`, answer: String(x),
hint1: 'Le signe $=$ veut dire « a la même valeur que ». Calcule d\'abord le côté que tu connais en entier.', hint2: `$${A} = ${s}$. L'autre côté, $${B}$, doit aussi valoir $${s}$.`,
solution: `Le côté sans case vaut $${A} = ${s}$. L'autre côté doit avoir la même valeur : $${B} = ${s}$.\n\nDonc $${S} = ${s} ${k === '-' ? '+' : '-'} ${c} = ${x}$.\n\nOn vérifie : $${B.replace(S, x)} = ${s}$.`,
fautes: [{ a: String(s), m: `C'est la valeur de $${A}$. Mais la case n'est pas seule de son côté : l'autre côté doit avoir cette valeur en entier.` },
k === '-' ? { a: rep(Math.abs(s - c)), m: `Tu as soustrait $${c}$. On enlève déjà $${c}$ au nombre caché : il est plus grand que $${s}$.` } : { a: String(s + c), m: 'Tu as utilisé tous les nombres comme s\'ils étaient du même côté. Le signe $=$ sépare deux côtés de même valeur.' }]
});
},
() => {
const [n, m] = pick([[1, 2], [1, 2], [2, 1], [1, 1], [2, 2]]);
const [g, d2] = cherche(() => [range(n).map(() => rnd(1, 9)), range(m).map(() => rnd(m === 1 ? 10 : 2, m === 1 ? 20 : 9))], ([u, v]) => { const x = v.reduce((p, y) => p + y, 0) - u.reduce((p, y) => p + y, 0); return x > 1 && ![...u, ...v].includes(x); });
const som = (l) => l.reduce((p, y) => p + y, 0), G1 = som(g), D = som(d2), x = D - G1, P = [{ b: 1, m: g }, { b: 0, m: d2 }], [u, v] = pick([P, [P[1], P[0]]]);
const f = [{ a: String(D + G1), m: 'Tu as ajouté toutes les masses. Les deux plateaux ne s\'ajoutent pas : ils ont la même masse.' }];
f.unshift({ a: String(D), m: `C'est la masse de tout le plateau où se trouve la boîte. La boîte n'est pas seule : il y a aussi ${n > 1 ? 'des masses connues à côté' : `$${g[0]}$ kg`}.` });
return exo({
title: 'Une boîte sur une balance', skill: 'Modéliser une égalité',
statement: `Cette balance est en équilibre.${balance(u, v)}Quelle est la masse de la boîte, en kg ?`, answer: String(x),
hint1: 'En équilibre, les deux plateaux portent la même masse. Commence par le plateau sans boîte.', hint2: `Le plateau sans boîte porte $${D}$ kg. L'autre aussi.`,
solution: `Le plateau sans boîte porte ${m > 1 ? `$${d2.join(' + ')} = ${D}$` : `$${D}$`} kg. L'autre plateau porte la même masse : $${S} + ${g.join(' + ')} = ${D}$.\n\nDonc $${S} = ${D} - ${n > 1 ? `(${g.join(' + ')})` : G1} = ${x}$. La boîte pèse $${x}$ kg.`,
fautes: f
});
},
() => {
const t = rnd(0, 2), k = rnd(2, 5), x = cherche(() => rnd(6, 20), (v) => v !== k), a = cherche(() => rnd(4, 15), (v) => v !== x && v !== k), T1 = t === 0 ? x + a : t === 1 ? k * x : k * x + a, un = { v: 3, t: '?', c: C.bleu }, bout = { v: a < x ? 2 : 4, t: String(a), c: C.orange };
const parts = t === 0 ? pick([[un, bout], [bout, un]]) : [...range(k).map(() => un), ...(t === 2 ? [bout] : [])];
const M = { x: `Compte les barres marquées « ? » : ${t === 0 ? 'y en a-t-il plusieurs ?' : 'elles s\'ajoutent, et chacune cache le même nombre.'}`, tout: 'Le nombre écrit au-dessus est la longueur totale de la bande. C\'est donc la somme de toutes les parts.' };
const X = [
[`$${S} + ${a} = ${T1}$`, [[`$${S} - ${a} = ${T1}$`, M.tout], [`$${S} = ${T1} + ${a}$`, M.tout], [`$${a} \\times ${S} = ${T1}$`, `La part « ? » n'est pas répétée $${a}$ fois : elle est placée à côté d'une part qui vaut $${a}$.`]]],
[`$${k} \\times ${S} = ${T1}$`, [[`$${k} + ${S} = ${T1}$`, `Aucune part ne vaut $${k}$. Regarde combien de fois la part « ? » est répétée.`], [`$${S} \\div ${k} = ${T1}$`, M.tout], [`$${S} = ${T1} \\times ${k}$`, M.tout], [`$${T1} + ${S} = ${k}$`, M.tout]]],
[`$${k} \\times ${S} + ${a} = ${T1}$`, [[`$${k} \\times ${S} = ${T1}$`, 'Toutes les parts ne sont pas marquées « ? » : regarde le bout de la bande.'], [`$${S} + ${a} = ${T1}$`, M.x], [`$${k} + ${S} + ${a} = ${T1}$`, M.x], [`$${k} \\times ${S} = ${T1} + ${a}$`, M.tout]]]
][t];
return qcm({
title: 'Quelle égalité pour ce dessin ?', skill: 'Passer d\'un schéma en barres à une égalité à trou',
statement: `Dans ce schéma en barres, chaque « ? » cache le même nombre.${bande(parts, { l: 290, total: String(T1), dit: `Bande de longueur totale ${T1}, partagée en ${parts.length} parts : ${parts.map((p) => p.t).join(', ')}.` })}On remplace « ? » par la case $${S}$. Quelle égalité traduit ce schéma ?`,
bon: X[0], faux: melange(X[1]),
hint1: 'La longueur totale, écrite au-dessus, est la somme de toutes les parts.', hint2: 'Lis la bande de gauche à droite, et compte les parts marquées « ? ».',
solution: `${[`La bande est formée d'une part inconnue et d'une part de $${a}$.`, `La bande est formée de $${k}$ parts inconnues, toutes égales.`, `La bande est formée de $${k}$ parts inconnues égales et d'une part de $${a}$.`][t]} En tout, elle mesure $${T1}$.\n\nL'égalité est ${X[0]}.`
});
}
],
2: [
() => {
const P = [
(v) => { const [a, b] = [rnd(5, 19), rnd(5, 19)], s = a + b + (v ? 0 : pick([-10, 10])); return [`${s} = ${a} + ${b}`, `Le côté droit vaut $${a + b}$${v ? ', et le côté gauche aussi. On peut écrire le calcul à droite' : `, et non $${s}$`}.`]; },
(v) => { const [a, b] = [rnd(12, 30), rnd(8, 20)], c = rnd(3, 9); return v ? [`${a} + ${b} = ${a + b - c} + ${c}`, `Les deux côtés valent $${a + b}$.`] : [`${a} + ${b} = ${a + b} + ${c}`, `Le côté gauche vaut $${a + b}$, le côté droit vaut $${a + b + c}$. Le signe $=$ ne veut pas dire « ça donne ».`]; },
(v) => { const [a, b, c, e] = pick([[2, 6, 3, 4], [2, 9, 3, 6], [3, 8, 4, 6], [4, 9, 6, 6], [2, 10, 4, 5], [3, 10, 5, 6]]), f = v ? e : e + 1; return [`${a} \\times ${b} = ${c} \\times ${f}`, `Le côté gauche vaut $${a * b}$, le côté droit vaut $${c * f}$.`]; },
(v) => { const a = rnd(20, 60), b = rnd(5, 15), e = rnd(1, 4), c = v ? b + e : b - e; return [`${a} - ${b} = ${a + e} - ${c}`, `Le côté gauche vaut $${a - b}$, le côté droit vaut $${a + e - c}$.`]; },
(v) => { const a = rnd(3, 9), n = rnd(3, 5), c = v ? n : n + 1; return [`${range(n).map(() => a).join(' + ')} = ${c} \\times ${a}`, `Le côté gauche contient $${n}$ fois le nombre $${a}$ : il vaut $${n * a}$. Le côté droit vaut $${c * a}$.`]; }
];
const V = cherche(() => range(4).map(() => Math.random() < 0.5), (l) => l.some((x) => x) && l.some((x) => !x));
return multi({
titre: 'Des égalités à juger', competence: 'Comprendre le signe =', sujet: 'Une égalité est vraie quand ses deux côtés ont la même valeur.', question: 'Quelles égalités sont vraies ?',
propositions: tire(P, 4).map((f, i) => { const [t, p] = f(V[i]); return { t: `$${t}$`, v: V[i], p }; }), indice: 'Calcule chaque côté séparément.', indice2: 'Compare ensuite les deux valeurs. L\'ordre des côtés n\'a pas d\'importance.'
});
},
() => {
const ord = melange([0, 1, 2, 3]), gr = Math.random() < 0.5 ? ord : cherche(() => { const l = ord.slice(); l.splice(rnd(0, 3), 0, ord[rnd(0, 3)]); return l; }, (l) => l[0] !== l[4]), K = gr.length, n = cherche(() => rnd(21, 60), (x) => x % 10 !== 0), i = (n - 1) % K, tours = Math.floor((n - 1) / K), nbF = K === 4 ? 10 : 12, pas = K === 4 ? 32 : 27;
const bon = FORMES[gr[i]], rang = i + 1, e = (k) => (k === 1 ? '1^{er}' : `${k}^e`);
const M = `Combien de dessins avant que la frise recommence ? Compte ensuite, à partir du dernier groupe complet avant le $${n}^e$ dessin.`;
return qcm({
title: 'Une frise qui se répète', skill: 'Repérer une régularité',
statement: `Voici le début d'une frise. Le même groupe de dessins se répète toujours.${fig(`Frise de ${nbF} dessins : ${range(nbF).map((j) => FORMES[gr[j % K]][1]).join(', ')}, et ainsi de suite.`, range(nbF).map((j) => FORMES[gr[j % K]][2](j * pas + 12)).join(''))}Quel est le $${n}^e$ dessin ?`,
bon: maj(bon[0]), faux: FORMES.filter((f) => f !== bon).map((f) => [maj(f[0]), M]),
hint1: 'Cherche le groupe qui se répète. Combien compte-t-il de dessins ?', hint2: `Le groupe compte $${K}$ dessins. Combien de groupes complets avant le $${n}^e$ dessin ?`,
solution: `Le groupe qui se répète compte $${K}$ dessins : ${gr.map((j) => FORMES[j][1]).join(', ')}.\n\n${rang === K ? `$${n} = ${tours + 1} \\times ${K}$ : le $${n}^e$ dessin termine un groupe complet. C'est donc le dernier du groupe : ${bon[0]}.` : `$${n} = ${tours} \\times ${K} + ${rang}$ : après $${tours}$ groupes, on avance encore de $${rang}$ ${pl(rang, 'dessin')}. Le $${n}^e$ dessin est le $${e(rang)}$ du groupe : ${bon[0]}.`}`
});
},
() => {
const mult = Math.random() < 0.3, [a, b] = mult ? [2, rnd(1, 5)] : cherche(() => [rnd(3, 12), rnd(1, 9)], ([x, y]) => x !== y && x !== 2 * y && y !== 2 * x), moins = mult ? false : Math.random() < 0.7, n = mult ? rnd(5, 6) : rnd(6, 7);
const f = [(x) => (mult ? 2 * x : x + a), (x) => (moins ? x - b : x + b)], t = [mult ? rnd(3, 7) : rnd(moins ? 25 : 1, 40)];
while (t.length < n) t.push(f[(t.length - 1) % 2](t[t.length - 1]));
const k = (n - 1) % 2, u = t[n - 1], v = f[k](u), dire = [mult ? 'multiplier par $2$' : `ajouter $${a}$`, `${moins ? 'soustraire' : 'ajouter'} $${b}$`];
return exo({
title: 'Une suite à deux règles', skill: 'Repérer une régularité',
statement: `Dans cette suite, deux règles s'appliquent **chacune leur tour**, toujours dans le même ordre :\n$$${t.slice(0, 4).join(' \\; ; \\; ')} \\; ; \\; ${t.slice(4).join(' \\; ; \\; ')} \\; ; \\; \\ldots$$\nQuel est le nombre suivant ?`, answer: String(v),
hint1: 'Écris, entre deux nombres consécutifs, l\'opération qui permet de passer de l\'un à l\'autre.', hint2: `La première règle est « ${dire[0]} ». Trouve la deuxième, puis cherche laquelle appliquer maintenant.`,
solution: `Les deux règles sont : ${dire[0]}, puis ${dire[1]}.\n\nLa règle qui mène à $${u}$ est « ${dire[1 - k]} ». C'est donc au tour de l'autre : ${dire[k]}. Le nombre suivant est $${v}$.`,
fautes: [{ a: String(f[1 - k](u)), m: 'Tu as utilisé la règle qui vient de servir. Les deux règles s\'appliquent chacune leur tour.' }, { a: String(f[1 - k](v)), m: 'Tu as appliqué les deux règles. On cherche seulement le nombre qui suit.' }]
});
}
],
3: [
() => {
const av = Math.random() < 0.5, [k, b, x, y] = cherche(() => [rnd(2, 5), rnd(2, 9), rnd(2, 6), rnd(4, 12)], ([p, q, u, v]) => u < v && p !== q && u * (p - 1) + q > 0);
const f = (p, q, m) => (z) => (m ? (z + q) * p : z * p + q), dire = (p, q, m) => (m ? `Ajouter $${q}$, puis multiplier par $${p}$` : `Multiplier par $${p}$, puis ajouter $${q}$`), F = f(k, b, av), rx = F(x), ry = F(y);
const cand = [];
for (let p = 2; p <= 7; p++) for (const m of [true, false]) for (let q = 1; q <= 40; q++) if (f(p, q, m)(x) === rx && f(p, q, m)(y) !== ry) cand.push([p, q, m]);
const L1 = [[dire(k, b, !av), `Dans cet ordre, $${x}$ donne $${f(k, b, !av)(x)}$. Le tableau donne un autre résultat.`], ...tire(cand, Math.min(2, cand.length)).map(([p, q, m]) => [dire(p, q, m), `Ce programme convient pour $${x}$. Avec $${y}$, il donne $${f(p, q, m)(y)}$ : ce n'est pas le résultat du tableau.`]), [`Ajouter $${rx - x}$`, `Ce programme convient pour $${x}$. Avec $${y}$, il donne $${y + rx - x}$ : ce n'est pas le résultat du tableau.`]];
return qcm({
title: 'Quel programme a été suivi ?', skill: 'Produire un programme de calcul',
statement: `On a appliqué le **même** programme de calcul à deux nombres.${tableau([['Nombre choisi', `$${x}$`, `$${y}$`], ['Résultat', `$${rx}$`, `$${ry}$`]])}Quel est ce programme ?`,
bon: dire(k, b, av), faux: [L1[0], ...melange(L1.slice(1))],
hint1: 'Un programme qui marche pour un seul nombre ne suffit pas. Essaie-le sur les deux.', hint2: `Commence par les programmes qui transforment $${x}$ en $${rx}$. Essaie-les ensuite avec $${y}$.`,
solution: `On essaie le programme « ${dire(k, b, av).toLowerCase()} ».\n\nAvec $${x}$ : ${av ? `$${x} + ${b} = ${x + b}$, puis $${x + b} \\times ${k} = ${rx}$` : `$${x} \\times ${k} = ${x * k}$, puis $${x * k} + ${b} = ${rx}$`}.\n\nAvec $${y}$ : ${av ? `$${y} + ${b} = ${y + b}$, puis $${y + b} \\times ${k} = ${ry}$` : `$${y} \\times ${k} = ${y * k}$, puis $${y * k} + ${b} = ${ry}$`}.\n\nLes deux résultats sont ceux du tableau.`
});
},
() => {
const j = rnd(0, 2), t = BORDS[j], n = rnd(12, 40), v = t.a + (n - 1) * t.d, [l, c] = t.c(n), centre = l * c;
const vue = [`en haut $${n}$ carreaux et en bas $${n}$, plus $3$ carreaux à chaque bout : $2 \\times ${n} + 6 = ${v}$`, `en haut $${n}$ carreaux et en bas $${n}$, plus $4$ carreaux à chaque bout : $2 \\times ${n} + 8 = ${v}$`, `$4$ côtés de $${n}$ carreaux et $4$ coins : $4 \\times ${n} + 4 = ${v}$`][j];
return exo({
title: 'Une bordure de carreaux', skill: 'Identifier la structure d\'un motif',
statement: `${t.dit}. Une bordure de carreaux orange en fait tout le tour.${bordure(t)}Combien de carreaux la **bordure** compte-t-elle à l'étape $${n}$ ?`, answer: String(v),
hint1: 'Compte seulement les carreaux de la bordure aux étapes $1$, $2$ et $3$. Combien en ajoute-t-on à chaque fois ?', hint2: `On compte $${t.a}$, $${t.a + t.d}$, puis $${t.a + 2 * t.d}$ carreaux. Combien d'ajouts de l'étape $1$ à l'étape $${n}$ ?`,
solution: `À l'étape $1$, la bordure compte $${t.a}$ carreaux. On en ajoute $${t.d}$ à chaque étape. De l'étape $1$ à l'étape $${n}$, il y a $${n - 1}$ ajouts :\n$$${t.a} + ${n - 1} \\times ${t.d} = ${v}$$\n\nOn peut aussi regarder la forme : ${vue}.\n\nLa bordure compte $${v}$ carreaux.`,
fautes: [{ a: String(centre), m: j === 1 ? 'C\'est le nombre de carreaux bleus du centre. Compte plutôt ceux de la bordure, sans oublier ceux des deux bouts.' : 'Tu as compté les carreaux bleus du centre. On demande ceux de la bordure.' }, ...(j === 1 ? [] : [{ a: String(n * t.d), m: j === 2 ? 'Regarde l\'étape $1$ : as-tu compté les coins de la bordure ?' : 'Regarde l\'étape $1$ : as-tu compté les carreaux orange placés aux deux bouts ?' }]),
{ a: String(t.a + n * t.d), m: AJOUTS }, { a: String((n - 1) * t.d), m: 'C\'est tout ce qui a été ajouté depuis l\'étape $1$. As-tu compté l\'étape $1$ elle-même ?' }, { a: String(t.a * n), m: PROPORTION }, { a: String(centre + v), m: 'Tu as compté tous les carreaux. On demande seulement ceux de la bordure.' }]
});
},
() => {
const A = '\\triangle', B = '\\bigcirc', m = rnd(0, 2), [t, c] = cherche(() => [rnd(3, 15), rnd(3, 15)], ([u, v]) => Math.abs(u - v) > 1 && u !== 2 * v && v !== 2 * u), veut = m === 0 ? 1 : rnd(0, 1);
const [x, y] = totaux(m, t, c), e1 = [`${A} + ${A} + ${A} = ${x}`, `${A} + ${A} + ${B} = ${x}`, `${A} + ${B} + ${B} = ${x}`][m], e2 = m === 0 ? `${A} + ${B} + ${B} = ${y}` : `${A} + ${B} = ${y}`;
const bon = veut ? c : t, autre = veut ? t : c, nomme = [`$${A}$`, `$${B}$`];
const sol = m === 0 ? `La première égalité contient trois fois $${A}$ : $${A} = ${x} \\div 3 = ${t}$.\n\nDans la deuxième, $${B} + ${B} = ${y} - ${t} = ${2 * c}$. Donc $${B} = ${2 * c} \\div 2 = ${c}$.`
: `La première égalité contient un symbole de plus que la deuxième : un $${m === 1 ? A : B}$. Donc $${m === 1 ? A : B} = ${x} - ${y} = ${m === 1 ? t : c}$.\n\nAvec la deuxième égalité, $${m === 1 ? B : A} = ${y} - ${m === 1 ? t : c} = ${m === 1 ? c : t}$.`;
return exo({
title: 'Des symboles à la place des nombres', skill: 'Raisonner sur des nombres inconnus',
statement: `Un même symbole cache toujours le même nombre.\n$$\\begin{gathered} ${e1} \\\\ ${e2} \\end{gathered}$$\nQuel nombre se cache derrière ${nomme[veut]} ?`, answer: String(bon),
hint1: m === 0 ? 'Une des deux égalités ne contient qu\'une sorte de symbole. Commence par elle.' : 'Compare les deux égalités : quel symbole la première a-t-elle en plus ?', hint2: m === 0 ? `$${A} = ${t}$. Remplace-le dans la deuxième égalité.` : `La première a un $${m === 1 ? A : B}$ en plus. Il fait passer le total de $${y}$ à $${x}$.`,
solution: `${sol}\n\nLe nombre caché derrière ${nomme[veut]} est $${bon}$.`,
fautes: [{ a: String(autre), m: 'C\'est le nombre caché derrière l\'autre symbole. Relis la question.' }, ...(m === 0 ? [{ a: String(2 * c), m: `C'est la valeur de $${B} + ${B}$. Il y a deux symboles : que vaut un seul ?` }, { a: rep(y - x), m: 'Tu as soustrait les deux totaux. Les deux égalités n\'ont pas seulement un symbole de différence.' }] : [{ a: rep(x + y), m: 'Tu as ajouté les deux totaux. Cherche plutôt ce que la première égalité a en plus.' }, { a: rep(x, 3), m: 'Tu as partagé le total en trois parts égales. Les trois symboles ne cachent pas le même nombre.' }, { a: rep(y, 2), m: 'Tu as partagé le total en deux parts égales. Les deux symboles ne cachent pas le même nombre.' }])]
});
},
() => {
const a = rnd(2, 9), b = cherche(() => rnd(2, 9), (z) => z !== a && z * a !== z + a), [p, r] = pick([[2, 3], [2, 4], [3, 4], [2, 5]]), c10 = (g, d) => `Avec $10$, le côté gauche vaut $${g}$ et le côté droit vaut $${d}$.`;
const P = [
(v) => (v ? [`${S} + ${S} + ${S} = 3 \\times ${S}`, 'Ajouter trois fois un nombre, c\'est le multiplier par $3$.'] : [`${S} + ${S} + ${S} = 3 + ${S}`, c10(30, 13)]),
(v) => (v ? [`${S} + ${a} + ${b} = ${S} + ${a + b}`, `Ajouter $${a}$, puis $${b}$, c'est ajouter $${a + b}$.`] : [`${S} + ${a} + ${b} = ${S} + ${a * b}`, c10(10 + a + b, 10 + a * b)]),
(v) => (v ? [`(${S} + ${a}) \\times 2 = ${S} \\times 2 + ${2 * a}`, `On prend deux fois le nombre et deux fois $${a}$.`] : [`(${S} + ${a}) \\times 2 = ${S} \\times 2 + ${a}`, c10((10 + a) * 2, 20 + a)]),
(v) => (v ? [`${p} \\times ${S} + ${r} \\times ${S} = ${p + r} \\times ${S}`, `$${p}$ parts et $${r}$ parts égales font $${p + r}$ parts.`] : [`${p} \\times ${S} + ${r} \\times ${S} = ${p * r} \\times ${S}`, c10(10 * (p + r), 10 * p * r)]),
(v) => (v ? [`${S} + ${b} - ${b} = ${S}`, `Ajouter $${b}$, puis l'enlever, ne change rien.`] : pick([[`${S} + ${b} = ${2 * b}`, `Cette égalité n'est vraie que pour $${b}$. ${c10(10 + b, 2 * b)}`], [`${S} + ${b} - ${b} = ${b}`, `Cette égalité n'est vraie que pour $${b}$. ${c10(10, b)}`]]))
];
const V = cherche(() => range(4).map(() => Math.random() < 0.5), (l) => l.some((x) => x) && l.some((x) => !x));
return multi({
titre: 'Vraie pour tous les nombres ?', competence: 'Raisonner sur une égalité', sujet: 'Dans une même égalité, la case cache toujours le même nombre.', question: 'Quelles égalités sont vraies quel que soit le nombre caché ?',
propositions: tire(P, 4).map((f, i) => { const [t, e] = f(V[i]); return { t: `$${t}$`, v: V[i], p: e }; }), indice: 'Remplace la case par un nombre facile, comme $10$, puis calcule chaque côté.', indice2: 'Un seul essai qui échoue suffit pour écarter une égalité. Si les essais réussissent, cherche pourquoi.'
});
}
],
4: [
() => {
const [p, r, x, m] = cherche(() => [rnd(2, 4), rnd(1, 3), rnd(2, 12), rnd(1, 15)], ([u, v, y, w]) => u > v && w !== y && (u - v) * y + w < 60 && (u - v) * y + w !== y * u), e = p - r, M = e * x + m, D = e * x, P = [{ b: p, m: [m] }, { b: r, m: [M] }], [g, d2] = pick([P, [P[1], P[0]]]);
return exo({
title: 'Des boîtes des deux côtés', skill: 'Raisonner sur une balance',
statement: `Cette balance est en équilibre. Toutes les boîtes ont la même masse.${balance(g, d2)}Quelle est la masse d'une boîte, en kg ?`, answer: String(x),
hint1: 'Si on enlève la même chose sur les deux plateaux, la balance reste en équilibre.', hint2: `Enlève $${r}$ ${pl(r, 'boîte')} de chaque côté. Que reste-t-il ?`,
solution: `On enlève $${r}$ ${pl(r, 'boîte')} de chaque côté. Il reste $${e}$ ${pl(e, 'boîte')} et $${m}$ kg d'un côté, et $${M}$ kg de l'autre.\n\nOn enlève $${m}$ kg de chaque côté : $${e}$ ${pl(e, 'boîte pèse', 'boîtes pèsent')} $${M} - ${m} = ${D}$ kg.${e > 1 ? `\n\nUne boîte pèse $${D} \\div ${e} = ${x}$ kg.` : ''}\n\nOn vérifie : $${p} \\times ${x} + ${m} = ${p * x + m}$ et $${r === 1 ? '' : `${r} \\times `}${x} + ${M} = ${r * x + M}$.`,
fautes: [...(e > 1 ? [{ a: String(D), m: 'Tu as bien enlevé la même masse de chaque côté. Combien de boîtes pèsent cette masse ensemble ?' }] : []), { a: rep(M + m, e), m: 'Tu as ajouté les deux masses connues. Pour garder l\'équilibre, on enlève la même masse des deux plateaux.' },
...pile(D, p, 'As-tu oublié les boîtes de l\'autre plateau ? Il y en a des deux côtés.'), ...pile(D, p + r, 'As-tu compté toutes les boîtes ensemble ? Elles ne sont pas sur le même plateau.'), { a: rep(M, e), m: 'Il y a aussi une masse connue sur l\'autre plateau : on l\'enlève des deux côtés.' }]
});
},
() => {
const place = rnd(0, 2), v = cherche(() => [rnd(3, 25), rnd(3, 25), rnd(3, 25)], ([a, b, c]) => new Set([a, b, c]).size === 3 && ![a, b, c].includes(a + b + c - [a, b, c][place])), [a, b, c] = v, H = a + 2 * b + c, x = v[place], w = 74, h = 32;
const br = (i, j, t, f) => rect((2 - i) * w / 2 + j * w, i * h, w, h, { fond: f, f: 0.2 }) + (t === '' ? '' : T((2 - i) * w / 2 + j * w + w / 2, i * h + 21, t));
const S3 = v.map((n, i) => (i === place ? '?' : String(n)));
const dessin = br(0, 0, H, C.orange) + br(1, 0, '', undefined) + br(1, 1, '', undefined) + S3.map((t, j) => br(2, j, t, t === '?' ? C.bleu : undefined)).join('');
const sol = place === 1 ? `Appelons $${S}$ le nombre caché. Les briques du milieu valent $${a} + ${S}$ et $${S} + ${c}$.\n\nEn haut, on ajoute ces deux briques : le nombre caché y est compté **deux fois**.\n$$${a} + 2 \\times ${S} + ${c} = ${H}$$\nDonc $2 \\times ${S} = ${H} - ${a} - ${c} = ${2 * b}$, et $${S} = ${2 * b} \\div 2 = ${b}$.`
: `La brique du milieu qui ne touche pas le nombre caché vaut $${b} + ${place ? a : c} = ${b + (place ? a : c)}$.\n\nL'autre brique du milieu vaut donc $${H} - ${b + (place ? a : c)} = ${b + x}$.\n\nElle est la somme de $${b}$ et du nombre caché : $${b + x} - ${b} = ${x}$.`;
const fautes = place === 1
? [{ a: String(2 * b), m: 'Tu as enlevé les deux nombres connus. Suis le nombre caché dans la pyramide : dans combien de briques du milieu se retrouve-t-il ?' }, { a: rep(H, 2), m: 'Tu as partagé le nombre du haut en deux. Les deux briques du milieu ne sont pas forcément égales.' }]
: [{ a: String(x + b), m: 'As-tu enlevé chaque nombre connu une seule fois ? La brique centrale du bas sert dans les deux briques du milieu.' }, { a: String(b + (place ? a : c)), m: 'C\'est la valeur d\'une brique du milieu. Sers-t\'en pour trouver l\'autre.' }];
return exo({
title: 'La pyramide de nombres', skill: 'Raisonner sur un nombre inconnu',
statement: `Dans cette pyramide, chaque brique est la **somme** des deux briques placées juste en dessous.${fig(`Pyramide de six briques. En haut : ${H}. Au milieu : deux briques vides. En bas, de gauche à droite : ${S3.join(', ')}.`, dessin)}Quel nombre se cache derrière le « ? » ?`, answer: String(x),
hint1: place === 1 ? `Écris les deux briques du milieu avec une case $${S}$ à la place du nombre caché.` : 'Une des deux briques du milieu se calcule tout de suite.', hint2: place === 1 ? `Elles valent $${a} + ${S}$ et $${S} + ${c}$. Ajoute-les : que trouve-t-on en haut ?` : `Elle vaut $${b} + ${place ? a : c} = ${b + (place ? a : c)}$. Trouve l'autre avec le nombre du haut.`,
solution: `${sol}\n\nOn vérifie : $${a} + ${b} = ${a + b}$, $${b} + ${c} = ${b + c}$ et $${a + b} + ${b + c} = ${H}$.`,
fautes
});
},
() => {
const [P1, P2, P3] = prenoms(3), k = rnd(2, 3), ctx = pick([['cueilli', 'pommes', 12, 30], ['ramassé', 'coquillages', 8, 25], ['planté', 'graines', 6, 20]]);
const [x, e] = cherche(() => [rnd(ctx[2], ctx[3]), rnd(3, 11)], ([u, v]) => v < u && (k - 1) * u !== v && ![u, u + v, k * u].includes(((k + 2) * u + v) / 3)), v = [x, x + e, k * x], tot = v[0] + v[1] + v[2], q = rnd(0, 2), noms = [P1, P2, P3], n = k + 2, fois = k === 2 ? 'deux fois' : 'trois fois';
const barres = fig(`Schéma en barres. ${P1.nom} : une part. ${P2.nom} : une part et ${e}. ${P3.nom} : ${k} parts.`, noms.map((p, i) => T(46, 20 + 40 * i, p.nom, { a: 'end', t: 13 }) + range(i === 2 ? k : 1).map((z) => rect(54 + 56 * z, 40 * i, 56, 30, { fond: C.bleu, f: 0.22, c: C.bleu, w: 1.6 }) + T(82 + 56 * z, 20 + 40 * i, '?', { c: C.bleu })).join('') + (i === 1 ? rect(110, 40, 36, 30, { fond: C.orange, f: 0.22, c: C.orange, w: 1.6 }) + T(128, 60, e, { c: C.orange }) : '')).join(''));
return exo({
title: 'Trois parts inégales', skill: 'Modéliser un problème à trois quantités',
statement: `${P1.nom}, ${P2.nom} et ${P3.nom} ont ${ctx[0]} $${tot}$ ${ctx[1]} en tout.\n\n- ${P2.nom} en a $${e}$ de plus ${P1.que}.\n- ${P3.nom} en a ${fois} plus ${P1.que}.\n\nCombien ${noms[q].nom} en a-t-${noms[q].il} ?`, answer: String(v[q]),
hint1: `Dessine une barre pour ${P1.nom}. Dessine ensuite les deux autres avec cette même barre.`, hint2: `Il y a $${n}$ barres égales et un morceau de $${e}$. Enlève d'abord ce morceau.`,
solution: `On dessine un schéma en barres.${barres}On enlève le morceau de $${e}$ : $${tot} - ${e} = ${tot - e}$. Il reste $1 + 1 + ${k} = ${n}$ parts égales.\n\nUne part vaut $${tot - e} \\div ${n} = ${x}$. ${P1.nom} en a $${x}$, ${P2.nom} $${x} + ${e} = ${x + e}$ et ${P3.nom} $${k} \\times ${x} = ${k * x}$.\n\nOn vérifie : $${v.join(' + ')} = ${tot}$. La réponse est $${v[q]}$.`,
fautes: [...[0, 1, 2].filter((i) => i !== q).map((i) => ({ a: String(v[i]), m: `C'est la quantité ${noms[i].de}. La question porte sur une autre personne.` })), ...pile(tot, 3, 'Tu as partagé en trois. Les trois quantités ne sont pas égales.'), { a: String(tot - e), m: `Tu as bien mis de côté les $${e}$ en plus. Il reste des parts égales : combien ?` }]
});
},
() => {
const t = pick(VITE), n = rnd(6, 20), v = total(t, n), [l, c] = t.r(n), u = [1, 2, 3].map((i) => total(t, i));
return exo({
title: 'Un motif qui grandit de plus en plus vite', skill: 'Identifier la structure d\'un motif',
statement: `Voici les trois premières étapes d'un motif.${vite(t)}Combien de carreaux compte l'étape $${n}$ ?`, answer: String(v),
hint1: 'Compte les carreaux : ajoute-t-on toujours le même nombre ? Regarde plutôt la forme de chaque étape.', hint2: `Chaque étape est formée ainsi : ${t.m}. Combien de lignes à l'étape $${n}$ ?`,
solution: `On compte $${u.join('$, $')}$ carreaux. On en ajoute $${u[1] - u[0]}$, puis $${u[2] - u[1]}$ : l'ajout change. On regarde donc la forme : ${t.m}.\n\nÀ l'étape $${n}$, il y a $${l}$ lignes de $${c}$ carreaux${t.p ? ` et $${t.p}$ ${pl(t.p, 'carreau')} de plus` : ''} :\n$$${l} \\times ${c}${t.p ? ` + ${t.p}` : ''} = ${v}$$\n\nL'étape $${n}$ compte $${v}$ carreaux.`,
fautes: [{ a: String(u[2] + (n - 3) * (u[2] - u[1])), m: 'Tu as ajouté toujours le même nombre à partir de l\'étape $3$. Dessine l\'étape $4$ : l\'ajout change encore.' }, { a: String(u[0] + (n - 1) * (u[1] - u[0])), m: 'Tu as répété le premier ajout. Compare avec l\'étape $3$ : ton calcul donne-t-il le bon nombre ?' },
{ a: String(n * n), m: `Tu as calculé $${n} \\times ${n}$. Essaie ce calcul sur l'étape $1$ : tous les carreaux sont-ils comptés ?` }, ...(u[1] === 2 * u[0] ? [] : [{ a: String(u[0] * n), m: PROPORTION }])]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N8"] = "19e2f1";
