// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_fix2(h) {
return `${Math.floor(h / 100)}{,}${String(h % 100).padStart(2, '0')}`;
},
generate6N3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N3';
const sk = 'Calculer';
const tx = v => this._6tex(v);
if (t === 1) {
const sub = this.randChoice(['add', 'sub', 'complement']);
if (sub === 'add') {
const a = this.randInt(11, 999), b = this.randInt(11, 999);
const s = (a + b) / 10;
return this._6A_q(id, t, sk, {
title: 'Additionner deux décimaux',
statement: `Calculer :\n$$${tx(a / 10)} + ${tx(b / 10)}$$`,
type: 'exact', answer: this._6ans(s), placeholder: PH_DEC,
hint1: 'Pose l\'addition en alignant les virgules (unités sous unités, dixièmes sous dixièmes).',
hint2: 'Additionne d\'abord les dixièmes, sans oublier la retenue.',
solution: `On pose l'addition en alignant les virgules, puis on calcule de droite à gauche (dixièmes, unités, dizaines…) en reportant les retenues :\n$$${tx(a / 10)} + ${tx(b / 10)} = ${tx(s)}$$\nContrôle : $${Math.round(a / 10)} + ${Math.round(b / 10)} = ${Math.round(a / 10) + Math.round(b / 10)}$, proche du résultat.`,
_v: { k: '6N3.lin', terms: [[1, a, 10], [1, b, 10]] }
});
}
if (sub === 'sub') {
const b = this.randInt(11, 499), a = b + this.randInt(5, 500);
return this._6A_q(id, t, sk, {
title: 'Soustraire deux décimaux',
statement: `Calculer :\n$$${tx(a / 10)} - ${tx(b / 10)}$$`,
type: 'exact', answer: this._6ans((a - b) / 10), placeholder: PH_DEC,
hint1: 'Pose la soustraction en alignant les virgules.',
hint2: 'Commence par les dixièmes ; si le chiffre du haut est trop petit, fais une retenue.',
solution: `On pose la soustraction en alignant les virgules, en commençant par les dixièmes :\n$$${tx(a / 10)} - ${tx(b / 10)} = ${tx((a - b) / 10)}$$\nVérification par l'addition : $${tx((a - b) / 10)} + ${tx(b / 10)} = ${tx(a / 10)}$.`,
_v: { k: '6N3.lin', terms: [[1, a, 10], [-1, b, 10]] }
});
}
const target = this.randChoice([1, 10]);
const x = target === 1 ? this.randInt(1, 99) / 100 : this.randInt(1, 99) / 10;
const ans = this._6r(target - x);
return this._6A_q(id, t, sk, {
title: `Compléter à ${target}`,
statement: `Compléter :\n$$${tx(x)} + \\dots = ${target}$$`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
hint1: `Cherche ce qu'il manque à $${tx(x)}$ pour atteindre $${target}$ : c'est une soustraction.`,
hint2: `Calcule $${target} - ${tx(x)}$.`,
solution: `Le nombre manquant est l'écart entre $${tx(x)}$ et $${target}$ : on calcule une soustraction.\n$$${target} - ${tx(x)} = ${tx(ans)} \\quad \\text{donc} \\quad ${tx(x)} + ${tx(ans)} = ${target}$$\nLe nombre manquant est **$${tx(ans)}$**.`,
_v: { k: '6N3.lin', terms: [[1, target, 1], [-1, Math.round(x * 100), 100]] }
});
}
if (t === 2) {
const sub = this.randChoice(['add_mixed', 'sub_int', 'monnaie']);
if (sub === 'add_mixed') {
const a = this.randInt(101, 9999), b = this.randInt(11, 999);
const op = this.randChoice(['+', '-']);
const A = a / 100, B = b / 10;
if (op === '-' && A <= B) {
return this._6A_q(id, t, sk, {
title: 'Soustraire des décimaux',
statement: `Calculer :\n$$${tx(B)} - ${tx(A)}$$`,
type: 'exact', answer: this._6ans(this._6r(B - A)), placeholder: PH_DEC,
hint1: 'Aligne les virgules et complète par des zéros si besoin.',
hint2: `$${tx(B)} = ${this._6A_fix2(b * 10)}$.`,
solution: `On écrit les deux nombres avec deux chiffres après la virgule, puis on pose la soustraction virgules alignées :\n$$${this._6A_fix2(b * 10)} - ${this._6A_fix2(a)} = ${tx(this._6r(B - A))}$$\nVérification : $${tx(this._6r(B - A))} + ${tx(A)} = ${tx(B)}$.`,
_v: { k: '6N3.lin', terms: [[1, b, 10], [-1, a, 100]] }
});
}
const res = op === '+' ? this._6r(A + B) : this._6r(A - B);
return this._6A_q(id, t, sk, {
title: op === '+' ? 'Additionner des décimaux' : 'Soustraire des décimaux',
statement: `Calculer :\n$$${tx(A)} ${op} ${tx(B)}$$`,
type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
hint1: 'Aligne les virgules et complète par des zéros si besoin.',
hint2: `$${tx(B)} = ${this._6A_fix2(b * 10)}$.`,
solution: `On écrit les deux nombres avec deux chiffres après la virgule, puis on pose l'opération virgules alignées :\n$$${this._6A_fix2(a)} ${op} ${this._6A_fix2(b * 10)} = ${tx(res)}$$`,
_v: { k: '6N3.lin', terms: [[1, a, 100], [op === '+' ? 1 : -1, b, 10]] }
});
}
if (sub === 'sub_int') {
const n = this.randInt(5, 60);
const x = this.randInt(101, n * 100 - 1);
const res = this._6r(n - x / 100);
return this._6A_q(id, t, sk, {
title: 'Soustraire un décimal à un entier',
statement: `Calculer :\n$$${n} - ${tx(x / 100)}$$`,
type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
hint1: `Écris $${n}$ sous la forme $${n}{,}00$ pour aligner les virgules.`,
hint2: 'Fais attention aux retenues successives.',
solution: `Un entier a une virgule « invisible » : $${n} = ${n}{,}00$. On pose la soustraction virgules alignées, en gérant les retenues :\n$$${n}{,}00 - ${tx(x / 100)} = ${tx(res)}$$\nVérification : $${tx(res)} + ${tx(x / 100)} = ${n}$.`,
_v: { k: '6N3.lin', terms: [[1, n, 1], [-1, x, 100]] }
});
}
const nom = this.randChoice(PRENOMS6);
const p1 = this.randInt(450, 2999), p2 = this.randInt(120, 999);
const billet = [5, 10, 20, 50].find(b => b * 100 > p1 + p2);
const rendu = this._6r((billet * 100 - p1 - p2) / 100);
const art = this.randChoice([['un livre', 'un cahier'], ['un sac', 'une trousse'], ['un T-shirt', 'une casquette'], ['un ballon', 'une gourde'], ['une BD', 'un stylo']]);
return this._6A_q(id, t, 'Modéliser', {
title: 'Problème : rendu de monnaie',
statement: `${nom} achète ${art[0]} à ${this._6A_money(p1)} € et ${art[1]} à ${this._6A_money(p2)} €. ${nom} paie avec un billet de ${billet} €.\n**Combien d'euros lui rend-on ?**`,
type: 'exact', answer: this._6ans(rendu), placeholder: PH_DEC,
hint1: 'Calcule d\'abord le prix total des deux achats.',
hint2: `Puis soustrais ce total à ${billet} €.`,
solution: `Total : $${tx(p1 / 100)} + ${tx(p2 / 100)} = ${tx((p1 + p2) / 100)}$ €.\nRendu : $${billet} - ${tx((p1 + p2) / 100)} = ${tx(rendu)}$ €.`,
_v: { k: '6N3.lin', terms: [[1, billet, 1], [-1, p1, 100], [-1, p2, 100]] }
});
}
if (t === 3) {
const sub = this.randChoice(['ordre', 'somme3', 'manquant']);
if (sub === 'ordre') {
let a, b;
do { a = this.randInt(1000, 9999); b = this.randInt(1000, 9999); } while (a % 1000 === 500 || b % 1000 === 500 || Math.round(a / 1000) === 0);
const ra = Math.round(a / 1000) * 100, rb = Math.round(b / 1000) * 100;
const op = ra > rb && Math.random() < 0.5 ? '-' : '+';
const og = op === '+' ? ra + rb : ra - rb;
const q = this._6A_q(id, t, 'Calculer', {
title: 'Ordre de grandeur',
statement: `En arrondissant chaque nombre à la centaine, donner un ordre de grandeur de :\n$$${tx(a / 10)} ${op} ${tx(b / 10)}$$`,
hint1: 'Arrondis chaque terme à la centaine la plus proche.',
hint2: 'Pour arrondir à la centaine, on regarde le chiffre des dizaines : de 0 à 4, on garde la centaine inférieure ; de 5 à 9, on passe à la centaine supérieure.',
solution: `**Étape 1 :** on arrondit chaque terme à la centaine : $${tx(a / 10)} \\approx ${ra}$ et $${tx(b / 10)} \\approx ${rb}$.\n**Étape 2 :** on calcule mentalement $${ra} ${op} ${rb} = ${og}$.\nL'ordre de grandeur est **${og}**.`,
_v: { k: '6N3.ordre', a, b, op }
});
return this._6mcq(q, String(og), [String(og * 10), String(og + 100), String(Math.abs(og - 100) || 300), String(og * 100)]);
}
if (sub === 'somme3') {
const a = this.randInt(101, 9999), b = this.randInt(11, 999), c = this.randInt(1, 99);
const s = this._6r(a / 100 + b / 10 + c);
return this._6A_q(id, t, sk, {
title: 'Somme de trois nombres',
statement: `Calculer :\n$$${tx(a / 100)} + ${tx(b / 10)} + ${c}$$`,
type: 'exact', answer: this._6ans(s), placeholder: PH_DEC,
hint1: 'Pose l\'addition en colonnes, virgules alignées (un entier a une virgule « invisible » après les unités).',
hint2: `$${c} = ${c}{,}00$.`,
solution: `On écrit tous les nombres avec deux chiffres après la virgule : $${c} = ${c}{,}00$, puis on additionne virgules alignées :\n$$${this._6A_fix2(a)} + ${this._6A_fix2(b * 10)} + ${this._6A_fix2(c * 100)} = ${tx(s)}$$`,
_v: { k: '6N3.lin', terms: [[1, a, 100], [1, b, 10], [1, c, 1]] }
});
}
const a = this.randInt(101, 9999);
const d = this.randInt(11, 999);
if (Math.random() < 0.5) {
const b = a + d * 10;
return this._6A_q(id, t, sk, {
title: 'Terme manquant',
statement: `Compléter :\n$$${tx(a / 100)} + \\dots = ${tx(b / 100)}$$`,
type: 'exact', answer: this._6ans(this._6r((b - a) / 100)), placeholder: PH_DEC,
hint1: 'Le terme manquant est la différence entre le résultat et le terme connu.',
hint2: `Calcule $${tx(b / 100)} - ${tx(a / 100)}$.`,
solution: `Le terme manquant est la différence entre la somme et le terme connu :\n$$${tx(b / 100)} - ${tx(a / 100)} = ${tx((b - a) / 100)}$$\nVérification : $${tx(a / 100)} + ${tx((b - a) / 100)} = ${tx(b / 100)}$.`,
_v: { k: '6N3.lin', terms: [[1, b, 100], [-1, a, 100]] }
});
}
return this._6A_q(id, t, sk, {
title: 'Nombre de départ manquant',
statement: `Compléter :\n$$\\dots - ${tx(a / 100)} = ${tx(d / 10)}$$`,
type: 'exact', answer: this._6ans(this._6r(a / 100 + d / 10)), placeholder: PH_DEC,
hint1: 'Pour retrouver le nombre de départ d\'une soustraction, on fait l\'addition inverse.',
hint2: `Calcule $${tx(d / 10)} + ${tx(a / 100)}$.`,
solution: `L'addition est l'opération inverse de la soustraction : le nombre de départ vaut le résultat plus le nombre retranché.\n$$${tx(d / 10)} + ${tx(a / 100)} = ${tx(this._6r(a / 100 + d / 10))}$$\nVérification : $${tx(this._6r(a / 100 + d / 10))} - ${tx(a / 100)} = ${tx(d / 10)}$.`,
_v: { k: '6N3.lin', terms: [[1, a, 100], [1, d, 10]] }
});
}
const sub = this.randChoice(['enchaine', 'probleme', 'astucieux']);
if (sub === 'enchaine') {
const a = this.randInt(2000, 9999), b = this.randInt(101, 1999), c = this.randInt(11, 999), d = this.randInt(101, 999);
const res = this._6r((a - b) / 100 + c / 10 - d / 100);
return this._6A_q(id, t, sk, {
title: 'Calcul enchaîné',
statement: `Calculer (de gauche à droite) :\n$$${tx(a / 100)} - ${tx(b / 100)} + ${tx(c / 10)} - ${tx(d / 100)}$$`,
type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
hint1: 'Sans parenthèses, additions et soustractions se calculent de gauche à droite.',
hint2: 'Effectue la première opération, puis utilise son résultat pour la suivante, et ainsi de suite.',
solution: `$${tx(a / 100)} - ${tx(b / 100)} = ${tx((a - b) / 100)}$ ; puis $${tx((a - b) / 100)} + ${tx(c / 10)} = ${tx(this._6r((a - b) / 100 + c / 10))}$ ; enfin $${tx(this._6r((a - b) / 100 + c / 10))} - ${tx(d / 100)} = ${tx(res)}$.`,
_v: { k: '6N3.lin', terms: [[1, a, 100], [-1, b, 100], [1, c, 10], [-1, d, 100]] }
});
}
if (sub === 'probleme') {
const total = this.randInt(12, 30);
const m = this.randInt(250, total * 30);
const ap = this.randInt(150, total * 100 - m - 50);
const ctx = this.randChoice([
['Une randonneuse prévoit un parcours de', 'km', 'Le matin, elle parcourt', 'l\'après-midi', 'km', 'Combien de kilomètres lui reste-t-il à parcourir ?'],
['Un cycliste doit parcourir', 'km', 'Il parcourt d\'abord', 'puis', 'km', 'Combien de kilomètres lui reste-t-il ?'],
['Une citerne contient', 'L', 'On en retire', 'puis', 'L', 'Combien de litres reste-t-il dans la citerne ?']
]);
const rest = this._6r(total - m / 100 - ap / 100);
return this._6A_q(id, t, 'Modéliser', {
title: 'Problème à étapes',
statement: `${ctx[0]} ${total} ${ctx[1]}. ${ctx[2]} ${this._6txt(m / 100)} ${ctx[4]}, ${ctx[3]} ${this._6txt(ap / 100)} ${ctx[4]}.\n**${ctx[5]}**`,
type: 'exact', answer: this._6ans(rest), placeholder: PH_DEC,
hint1: 'Calcule d\'abord ce qui a déjà été fait (somme des deux étapes).',
hint2: `Puis soustrais ce résultat à ${total}.`,
solution: `Somme des deux étapes : $${tx(m / 100)} + ${tx(ap / 100)} = ${tx((m + ap) / 100)}$.\nReste : $${total} - ${tx((m + ap) / 100)} = ${tx(rest)}$ ${ctx[4]}.`,
_v: { k: '6N3.lin', terms: [[1, total, 1], [-1, m, 100], [-1, ap, 100]] }
});
}
const x = this.randInt(11, 89), k1 = this.randInt(1, 5);
const y = this.randInt(101, 899), k2 = this.randInt(1, 5);
const terms = this.shuffle([[1, x, 10], [1, k1 * 100 - x, 10], [1, y, 100], [1, k2 * 1000 - y, 100]]);
const ans = k1 * 10 + k2 * 10;
return this._6A_q(id, t, 'Calculer', {
title: 'Calcul astucieux',
statement: `Calculer astucieusement (en regroupant les termes) :\n$$${terms.map(([, n, d]) => tx(n / d)).join(' + ')}$$`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: 'Cherche deux termes dont la somme est un nombre entier.',
hint2: 'Dans une somme, on peut changer l\'ordre des termes et les regrouper : cherche deux termes dont les parties décimales se complètent.',
solution: `$$(${tx(x / 10)} + ${tx((k1 * 100 - x) / 10)}) + (${tx(y / 100)} + ${tx((k2 * 1000 - y) / 100)}) = ${k1 * 10} + ${k2 * 10} = ${ans}$$`,
_v: { k: '6N3.lin', terms }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N3'];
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
const PH_DEC = 'Ex : 12,5';
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
G._6X_add('6N3', 1, function () {
const d = this.randChoice([1, 10, 100]);
const op = this.randChoice(['+', '-']);
let a = this.randInt(101, 9999);
if (Math.random() < 0.6) {
const rank = d === 1 ? 1 : d === 10 ? 10 : 100;
const digit = Math.floor(a / rank) % 10;
a += ((op === '+' ? 9 : 0) - digit) * rank;
if (op === '-' && a < 200) a += 1000;
}
const res = op === '+' ? a + d : a - d;
const tx = v => this._6tex(v);
const nomD = { 1: 'un centième', 10: 'un dixième', 100: 'une unité' }[d];
return this._6A_q('6N3', 1, 'Calculer', {
title: 'Calcul mental : ajouter ou retrancher 1 ; 0,1 ; 0,01',
statement: `Calculer mentalement :\n$$${tx(a / 100)} ${op} ${tx(d / 100)}$$`,
type: 'exact', answer: this._6ans(res / 100), placeholder: PH_DEC,
hint1: `Repère le rang concerné par $${tx(d / 100)}$, puis ${op === '+' ? 'ajoute' : 'retire'} une unité à ce rang.`,
hint2: 'Si le chiffre de ce rang dépasse neuf (ou passe sous zéro), il faut une retenue : dix unités d\'un rang font une unité du rang de gauche.',
solution: `${op === '+' ? 'Ajouter' : 'Retrancher'} $${tx(d / 100)}$, c'est ${op === '+' ? 'ajouter' : 'retirer'} ${nomD} au nombre.\n$$${tx(a / 100)} ${op} ${tx(d / 100)} = ${tx(res / 100)}$$`,
_v: { k: '6N3.mental', a, d, op }
});
});
G._6X_origWeight('6N3', 1, 3);
G._6X_add('6N3', 2, function () {
let a, b, A, B, correct, opts;
do {
a = this.randInt(201, 999); b = this.randInt(101, 999);
A = a / 10; B = b / 100;
correct = this._6r(A + B);
opts = [correct, this._6r((a + b) / 100), this._6r(correct * 10), this._6r(correct / 10)];
} while (new Set(opts).size < 4);
const fmt = v => `$${this._6tex(v)}$`;
const q = this._6A_q('6N3', 2, 'Calculer', {
title: 'Contrôler un résultat par un ordre de grandeur',
statement: `Sans poser l'opération, choisir le résultat exact de :\n$$${this._6tex(A)} + ${this._6tex(B)}$$`,
hint1: 'Arrondis chaque terme à l\'unité et calcule mentalement un ordre de grandeur.',
hint2: 'Un ordre de grandeur s\'obtient en remplaçant chaque nombre par une valeur proche, simple à calculer.',
solution: `**Ordre de grandeur :** $${this._6tex(A)} \\approx ${Math.round(A)}$ et $${this._6tex(B)} \\approx ${Math.round(B)}$, donc la somme est proche de $${Math.round(A) + Math.round(B)}$.\nLe seul résultat proposé de cet ordre de grandeur est **${fmt(correct)}**.\n(Le résultat $${this._6tex(opts[1])}$ vient d'une erreur classique : chiffres alignés à droite au lieu d'aligner les virgules.)`,
_v: { k: '6N3.bonresultat', a, b }
});
return this._6mcq(q, fmt(correct), opts.slice(1).map(fmt));
});
G._6X_add('6N3', 2, function () {
const V = this.randChoice([[99, 'dix', 100, -1], [199, 'vingt', 200, -1], [49, 'cinq', 50, -1], [99, 'un', 100, -1, 100]]);
const den = V[4] || 10;
const v = V[0];
const op = this.randChoice(['+', '-']);
let x = this.randInt(110, 999) * (den === 100 ? 10 : 1);
if (op === '-' && x <= v + 10) x += v + 100;
const res = op === '+' ? x + v : x - v;
const tx = n => this._6tex(n);
const round = V[2] / den;
const eps = this._6r((V[2] - v) / den);
return this._6A_q('6N3', 2, 'Calculer', {
title: 'Calcul mental astucieux',
statement: `Calculer mentalement :\n$$${tx(x / den)} ${op} ${tx(v / den)}$$`,
type: 'exact', answer: this._6ans(res / den), placeholder: PH_DEC,
hint1: `$${tx(v / den)}$ est très proche d'un nombre « rond » : ${op === '+' ? 'ajoute' : 'retire'} ce nombre rond, puis corrige.`,
hint2: `Remplacer $${tx(v / den)}$ par un nombre rond oblige à corriger : si on ${op === '+' ? 'ajoute trop, on retire ensuite l\'excédent' : 'retire trop, on rajoute ensuite l\'excédent'}.`,
solution: `$${tx(v / den)} = ${tx(round)} - ${tx(eps)}$.\n${op === '+' ? `On ajoute $${tx(round)}$ puis on retire $${tx(eps)}$` : `On retire $${tx(round)}$ puis on rajoute $${tx(eps)}$`} :\n$$${tx(x / den)} ${op} ${tx(round)} ${op === '+' ? '-' : '+'} ${tx(eps)} = ${tx(this._6r(op === '+' ? x / den + round : x / den - round))} ${op === '+' ? '-' : '+'} ${tx(eps)} = ${tx(res / den)}$$`,
_v: { k: '6N3.astuce', x, v, den, op }
});
});
G._6X_origWeight('6N3', 2, 3);
G._6X_add('6N3', 3, function () {
const items = this.shuffle([['un cahier', 'cahier'], ['un classeur', 'classeur'], ['une trousse', 'trousse'], ['un compas', 'compas'], ['une gomme', 'gomme'], ['un feutre', 'feutre']]).slice(0, 3);
const p = [this.randInt(95, 899), this.randInt(95, 899), this.randInt(95, 899)];
const miss = this.randInt(0, 2);
const total = p[0] + p[1] + p[2];
const nom = this.randChoice(PRENOMS);
const lignes = items.map((it, i) => `• ${it[1]} : ${i === miss ? '**…** €' : this._6A_money(p[i]) + ' €'}`).join('\n');
const known = p.filter((_, i) => i !== miss);
return this._6A_q('6N3', 3, 'Modéliser', {
title: 'Problème : ticket de caisse incomplet',
statement: `Le ticket de caisse ${/^[AEIOUH]/.test(nom) ? "d'" : 'de '}${nom} est taché :\n${lignes}\n• **Total : ${this._6A_money(total)} €**\n**Quel est le prix effacé (${items[miss][1]}) ?** (en euros)`,
type: 'exact', answer: this._6ans(p[miss] / 100), placeholder: PH_DEC,
hint1: 'Calcule d\'abord le prix des articles connus.',
hint2: 'Le prix manquant est la différence entre le total et la somme des prix connus.',
solution: `**Étape 1 :** articles connus : $${this._6tex(known[0] / 100)} + ${this._6tex(known[1] / 100)} = ${this._6tex((known[0] + known[1]) / 100)}$ €.\n**Étape 2 :** prix effacé : $${this._6tex(total / 100)} - ${this._6tex((known[0] + known[1]) / 100)} = ${this._6tex(p[miss] / 100)}$ €.\nLe prix effacé est **${this._6A_money(p[miss])} €**.`,
_v: { k: '6N3.ticket', p, miss }
});
});
G._6X_add('6N3', 3, function () {
const OPTS = {
droite: 'Les derniers chiffres ont été alignés au lieu des virgules.',
retenue: 'Une retenue a été oubliée.',
virgule: 'La virgule du résultat est mal placée.',
juste: 'Aucune : le résultat est juste.'
};
const noCarry = (x, y) => {
let r = 0, m = 1;
while (x > 0 || y > 0) { r += ((x % 10 + y % 10) % 10) * m; x = Math.floor(x / 10); y = Math.floor(y / 10); m *= 10; }
return r;
};
let a, b, vals;
do {
a = this.randInt(1001, 9999); b = this.randInt(11, 999);
const c = a + 10 * b;
vals = { juste: c / 100, droite: (a + b) / 100, virgule: c / 1000, retenue: noCarry(a, 10 * b) / 100 };
} while (a % 10 === 0 || b % 10 === 0 || new Set(Object.values(vals)).size < 4);
const kind = this.randChoice(['droite', 'retenue', 'virgule', 'juste']);
const shown = this._6r(vals[kind]);
const nom = this.randChoice(PRENOMS);
const tx = v => this._6tex(v);
const q = this._6A_q('6N3', 3, 'Raisonner', {
title: 'Analyser une erreur de calcul',
statement: `${nom} a calculé $${tx(a / 100)} + ${tx(b / 10)}$ et a trouvé $${tx(shown)}$.\n**Quelle erreur a été commise ?**`,
hint1: 'Calcule toi-même la somme en alignant les virgules, puis compare avec son résultat.',
hint2: 'Pour additionner des décimaux, on aligne les virgules (unités sous unités, dixièmes sous dixièmes) et on reporte les retenues.',
solution: `Le résultat exact est $${tx(a / 100)} + ${tx(b / 10)} = ${tx(vals.juste)}$.\n${kind === 'juste' ? `Le résultat trouvé est identique : **${OPTS.juste}**` : kind === 'droite' ? `En alignant les derniers chiffres, on calcule en fait $${tx(a / 100)} + ${tx(b / 100)} = ${tx(vals.droite)}$ : **${OPTS.droite}**` : kind === 'virgule' ? `Les chiffres sont les bons mais le résultat est 10 fois trop petit : **${OPTS.virgule}**` : `Les chiffres diffèrent du résultat exact à cause d'une retenue non reportée : **${OPTS.retenue}**`}`,
_v: { k: '6N3.erreur', a, b, shown100: Math.round(shown * 1000) }
});
return this._6mcq(q, OPTS[kind], Object.values(OPTS).filter(o => o !== OPTS[kind]));
});
G._6X_origWeight('6N3', 3, 3);
const pyramidSvg = (vals) => {
const W = 50, H = 28;
let inner = '';
const brick = (x, y, txt) => {
inner += `<rect x="${x}" y="${y}" width="${W * 2}" height="${H}" rx="3" fill="var(--bg-card, #fff7ed)" stroke="#b45309" stroke-width="1.6"/>`;
inner += G._6svgText(x + W, y + H / 2 + 5, txt, { size: 13 });
};
vals[0].forEach((v, i) => brick(10 + i * W * 2, 10 + 2 * H, v));
vals[1].forEach((v, i) => brick(10 + W + i * W * 2, 10 + H, v));
brick(10 + 2 * W, 10, vals[2][0]);
return G._6svg(W * 6 + 20, 3 * H + 20, inner.replace(/\{,\}/g, ','), 320).replace('<svg ', `<svg role="img" aria-label="Pyramide de briques. En bas, trois briques : ${vals[0].map(v => v.replace('{,}', ',')).join(' ; ')}. Au milieu, deux briques vides. Au sommet : ${vals[2][0].replace('{,}', ',')}." `);
};
G._6X_add('6N3', 4, function () {
const a = this.randInt(11, 99), b = this.randInt(11, 99), c = this.randInt(11, 99);
const top = a + 2 * b + c;
const tx = v => this._6tex(v);
const fig = pyramidSvg([[tx(a / 10), '?', tx(c / 10)], ['', ''], [tx(top / 10)]]);
return this._6A_q('6N3', 4, 'Chercher', {
title: 'Pyramide de nombres décimaux',
statement: `Dans cette pyramide, chaque brique contient la **somme des deux briques situées juste en dessous**.\n${fig}\n**Quel nombre faut-il écrire à la place de « ? » ?**`,
type: 'exact', answer: this._6ans(b / 10), placeholder: PH_DEC,
hint1: 'Exprime les deux briques du milieu à l\'aide de la brique inconnue, puis la brique du sommet.',
hint2: 'La brique inconnue intervient dans les deux briques du milieu : elle compte deux fois dans le sommet.',
solution: `Notons $?$ la brique inconnue. Milieu : $${tx(a / 10)} + ?$ et $? + ${tx(c / 10)}$. Sommet : $${tx(a / 10)} + ? + ? + ${tx(c / 10)} = ${tx(top / 10)}$.\n**Étape 1 :** $? + ? = ${tx(top / 10)} - ${tx(a / 10)} - ${tx(c / 10)} = ${tx(2 * b / 10)}$.\n**Étape 2 :** $? = ${tx(2 * b / 10)} \\div 2 = ${tx(b / 10)}$.\nVérification : $${tx((a + b) / 10)} + ${tx((b + c) / 10)} = ${tx(top / 10)}$.`,
_v: { k: '6N3.pyramide', a, c, top }
});
});
G._6X_add('6N3', 4, function () {
let c, x, y, M;
do {
c = this.randInt(30, 90); x = this.randInt(1, 12); y = this.randInt(1, 12);
M = [[c + x, c - x - y, c + y], [c - x + y, c, c + x - y], [c - y, c + x + y, c - x]];
} while (x === y || new Set(M.flat()).size < 9 || Math.min(...M.flat()) < 5);
const r = this.randInt(0, 2), col = this.randInt(0, 2);
let r2, c2;
do { r2 = this.randInt(0, 2); c2 = this.randInt(0, 2); } while (r2 === r || c2 === col);
const tx = v => this._6tex(v / 10);
const cell = (i, j) => (i === r && j === col ? '?' : i === r2 && j === c2 ? '…' : tx(M[i][j]));
let inner = '';
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
inner += `<rect x="${10 + j * 60}" y="${10 + i * 40}" width="60" height="40" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.6"/>`;
inner += this._6svgText(40 + j * 60, 35 + i * 40, cell(i, j), { size: 14, fill: cell(i, j) === '?' ? '#dc2626' : undefined });
}
const fig = this._6svg(200, 140, inner.replace(/\{,\}/g, ','), 220).replace('<svg ', `<svg role="img" aria-label="Carré magique de trois lignes et trois colonnes. ${[0, 1, 2].map(i => `Ligne ${i + 1} : ${[0, 1, 2].map(j => cell(i, j).replace('{,}', ',').replace('…', 'case vide')).join(' ; ')}`).join('. ')}." `);
const full = [0, 1, 2].find(i => i !== r && i !== r2);
return this._6A_q('6N3', 4, 'Chercher', {
title: 'Carré magique décimal',
statement: `Dans ce carré magique, la somme des trois nombres de chaque ligne, de chaque colonne et de chaque diagonale est la même.\n${fig}\n**Quel nombre faut-il écrire à la place de « ? » ?**`,
type: 'exact', answer: this._6ans(M[r][col] / 10), placeholder: PH_DEC,
hint1: 'Commence par une ligne complète pour trouver la somme magique.',
hint2: 'Dans la ligne (ou la colonne) qui contient « ? », le nombre manquant = somme magique − somme des deux autres nombres.',
solution: `**Étape 1 :** la ligne ${full + 1} est complète : $${M[full].map(tx).join(' + ')} = ${tx(3 * c)}$ ; la somme magique est $${tx(3 * c)}$.\n**Étape 2 :** dans la ligne ${r + 1}, les deux autres nombres sont $${M[r].filter((_, j) => j !== col).map(tx).join('$ et $')}$.\n$$${tx(3 * c)} - ${M[r].filter((_, j) => j !== col).map(tx).join(' - ')} = ${tx(M[r][col])}$$`,
_v: { k: '6N3.magique', M, r, col }
});
});
G._6X_origWeight('6N3', 4, 3);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N3() {
if (Math.random() < 0.67) {
const un = Math.random() < 0.5, x = un ? 10 * rnd(1, 3) + rnd(6, 9) : rnd(3, 30), y = un ? 10 * rnd(1, 2) + rnd(5, 9) : rnd(2, 20), i = un ? rnd(2, 5) : rnd(6, 9), j = un ? rnd(11, 39) : rnd(51, 89);
const p = (10 * i + j) / 100, s = un ? x + y - 10 : x + y, bon = Math.round(100 * (x + y + p)) / 100, mal = Math.round(100 * (s + (un ? p : p - 1))) / 100;
return {
type: 'relations', sujet: 'additionner des décimaux', intro: `${nom()} calcule $${x}{,}${i} + ${y}{,}${j}$ en séparant les entiers et les parties décimales.`, fausse: un ? 1 : 3,
lignes: [`$${x} + ${y} = ${s}$`, `$0{,}${i} + 0{,}${j} = ${dec(p)}$`, `$${s} + ${dec(p)} = ${dec(mal)}$`],
pourquoi: un ? `La retenue des unités a été oubliée : $${x % 10} + ${y % 10} = ${x % 10 + y % 10}$, ce qui fait une dizaine de plus.` : `$${dec(p)}$ contient une unité entière : elle s'ajoute à $${s}$. Seule la partie décimale a été recopiée.`,
correction: un ? `$${x} + ${y} = ${x + y}$, puis $${x + y} + ${dec(p)} = ${dec(bon)}$.` : `$${s} + ${dec(p)} = ${dec(bon)}$.`,
demande: `Combien vaut $${x}{,}${i} + ${y}{,}${j}$ ?`, reponse: txt(bon), cible: `${x}.${i}+${y}.${j}`,
indice: 'Vérifie chaque addition en posant l\'opération, virgule sous virgule.', indice2: 'Dix centièmes font un dixième, dix dixièmes font une unité, dix unités font une dizaine.'
};
}
const a = rnd(3, 30), b = rnd(2, 20), d = rnd(2, 8), c = rnd(11, 19);
const faux = (d + c) / 100, juste = Math.round((d / 10 + c / 100) * 100) / 100;
return {
type: 'relations', sujet: 'additionner des décimaux', intro: `${nom()} calcule $${a}{,}${d} + ${b}{,}${c}$ en séparant les entiers et les parties décimales.`, fausse: 2,
lignes: [`$${a} + ${b} = ${a + b}$`, `$0{,}${d} + 0{,}${c} = ${dec(faux)}$`, `$${a + b} + ${dec(faux)} = ${dec(a + b + faux)}$`],
pourquoi: `$${d}$ dixièmes et $${c}$ centièmes ne s'ajoutent pas comme $${d} + ${c}$ : $0{,}${d} = 0{,}${d}0$.`,
correction: `$0{,}${d}0 + 0{,}${c} = ${dec(juste)}$, puis $${a + b} + ${dec(juste)} = ${dec(a + b + juste)}$.`,
demande: `Combien vaut $${a}{,}${d} + ${b}{,}${c}$ ?`, reponse: txt(a + b + juste), cible: `${a}.${d}+${b}.${c}`,
indice: 'Vérifie chaque addition en posant l\'opération, virgule sous virgule.', indice2: 'On ajoute des dixièmes avec des dixièmes, des centièmes avec des centièmes.'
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
const txt = G.atelier.txt;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const droite = G.atelierFigures.droite;
const bande = G.atelierFigures.bande;
const triangle = G.atelierFigures.triangle;
const D = (n) => nb(n / 100), X = (n) => txt(n / 100), P = (n) => rep(n / 100);
const euros = (n) => `${Math.floor(n / 100)},${String(n % 100).padStart(2, '0')} €`;
const RANGS = ['dizaines', 'unités', 'dixièmes', 'centièmes'], TEINTES = [C.violet, C.bleu, C.vert, C.orange];
const chiffres = (n) => [1000, 100, 10, 1].map((p) => Math.floor(n / p) % 10);
const deci = (n) => (n % 100 === 0 ? 0 : n % 10 === 0 ? 1 : 2);
const parRang = (a, b, f) => { let r = 0; for (let p = 1; p <= Math.max(a, b); p *= 10) r += f(Math.floor(a / p) % 10, Math.floor(b / p) % 10) * p; return r; };
const sansRetenue = (a, b) => parRang(a, b, (x, y) => (x + y) % 10);
const petitDuGrand = (a, b) => parRang(a, b, (x, y) => Math.abs(x - y));
const sansEchange = (a, b) => parRang(a, b, (x, y) => (x - y + 10) % 10);
const colles = (a, b) => { const f = (n) => (deci(n) === 2 ? n % 100 : n % 100 / 10); return `${Math.floor(a / 100) + Math.floor(b / 100)},${f(a) + f(b)}`; };
const aDroite = (a, b, s) => { const k = Math.max(deci(a), deci(b)), e = (n) => n / 10 ** (2 - deci(n)); return Math.abs(e(a) + s * e(b)) * 10 ** (2 - k); };
const M = {
retenue: 'As-tu compté les retenues ? Dix unités d\'un rang font une unité du rang de gauche.',
colles: 'Tu as ajouté les parties décimales comme des entiers. Ajoute les dixièmes entre eux, les centièmes entre eux, et pense à la retenue.',
droite: 'C\'est ce qu\'on obtient en alignant les derniers chiffres. Aligne les virgules : complète avec des zéros si besoin.',
petit: 'Tu as peut-être soustrait, à chaque rang, le plus petit chiffre du plus grand. On enlève toujours le chiffre du bas à celui du haut, avec un échange si besoin.',
echange: 'As-tu fait les échanges ? Quand on prend dix à un rang, il faut enlever une unité au rang de gauche.',
plus: 'Tu as additionné. Ici, il faut soustraire.', moins: 'Tu as soustrait. Ici, il faut additionner.'
};
const fauxPlus = (a, b, v = P) => [deci(a) + deci(b) > 0 && { a: colles(a, b), m: M.colles }, deci(a) !== deci(b) && { a: v(aDroite(a, b, 1)), m: M.droite }, { a: v(sansRetenue(a, b)), m: M.retenue }, { a: v(Math.abs(a - b)), m: M.moins }];
const fauxMoins = (a, b, v = P) => [{ a: v(petitDuGrand(a, b)), m: M.petit }, deci(a) !== deci(b) && { a: v(aDroite(a, b, -1)), m: M.droite }, { a: v(sansEchange(a, b)), m: M.echange }, { a: v(a + b), m: M.plus }];
const tri = (l, juste) => {
const vus = [String(juste)];
return l.filter(Boolean).map((f) => ({ ...f, a: [].concat(f.a).map(String).filter((x) => !/^[-−]/.test(x) && !vus.includes(x) && vus.push(x)) })).filter((f) => f.a.length);
};
const posee = (signe, lignes, res, coul = C.encre) => {
const W = 62, mot = (l) => l.map((s) => s || 'vide').join(' ');
const rang = (l, y, c) => l.map((s, i) => T(W * i + W / 2, y, s, { t: 20, c: s === '?' ? C.rouge : c, g: s === '?' ? 700 : 400 })).join('') + T(W * 2 - 9, y, ',', { t: 24, g: 700, c });
return fig(`${signe === '+' ? 'Addition posée' : 'Soustraction posée'}, colonnes ${RANGS.join(', ')}. Première ligne : ${mot(lignes[0])} ; deuxième ligne : ${mot(lignes[1])} ; résultat : ${mot(res)}.`,
RANGS.map((n, i) => rect(W * i, 0, W, 122, { fond: TEINTES[i], f: 0.1, w: 1, c: C.gris }) + T(W * i + W / 2, -8, n, { t: 13, c: C.gris })).join('')
+ rang(lignes[0], 28) + rang(lignes[1], 60) + T(-14, 60, signe === '+' ? '+' : '−', { t: 20 }) + L(-22, 76, W * 4, 76, { w: 2 }) + rang(res, 106, coul));
};
const cases = (n) => chiffres(n).map((c, i) => (i === 0 && c === 0 ? '' : String(c)));
const arrive = (a, b, s) => { const x = chiffres(a), y = chiffres(b), r = [0, 0, 0, 0]; for (let i = 3; i > 0; i--) r[i - 1] = s > 0 ? +(x[i] + y[i] + r[i] > 9) : +(x[i] - r[i] < y[i]); return r; };
const schema = (a, b, tout, u, ta = `${X(a)}${u}`, tb = `${X(b)}${u}`) => bande([{ v: Math.max(a, (a + b) * 0.28), t: ta, c: C.bleu }, { v: Math.max(b, (a + b) * 0.28), t: tb, c: C.orange }], { total: tout, l: 260 });
const BANDES = [
['Une randonnée se fait en deux étapes.', 'km', 'Quelle est la longueur totale, en km ?', 'Quelle est la longueur de la deuxième étape, en km ?'],
['Un ruban est coupé en deux morceaux.', 'm', 'Quelle était la longueur du ruban, en m ?', 'Quelle est la longueur du deuxième morceau, en m ?'],
['On remplit un grand arrosoir en deux fois.', 'L', 'Quelle quantité d\'eau a-t-on versée en tout, en L ?', 'Quelle quantité a-t-on versée la deuxième fois, en L ?'],
['Un panier contient des pommes et des poires.', 'kg', 'Quelle est la masse totale des fruits, en kg ?', 'Quelle est la masse des poires, à droite sur la bande, en kg ?']
];
const CHOIX = [
[900, 1900, 120, 380, 10, ' kg', -1, 'Une valise pèse # kg. Elle pèse @ kg **de plus** qu\'un sac à dos. Quelle est la masse du sac à dos ?', 'La valise est la plus lourde. On enlève l\'écart pour trouver la masse du sac.'],
[240, 390, 35, 145, 5, ' kg', 1, 'Un chaton pèse # kg. Il pèse @ kg **de moins** que sa mère. Quelle est la masse de sa mère ?', 'La mère est la plus lourde. On ajoute l\'écart à la masse du chaton.'],
[650, 980, 120, 460, 5, ' L', -1, 'On **ajoute** @ L d\'eau dans un seau. Il contient alors # L. Quelle quantité d\'eau contenait-il avant ?', 'Le contenu final est le tout. On cherche une partie : l\'eau qui était déjà là.'],
[1250, 2900, 340, 980, 5, ' €', 1, 'On **retire** @ € d\'une tirelire. Il reste alors # €. Quelle somme y avait-il avant ?', 'La somme de départ est le tout. On réunit ce qu\'on a retiré et ce qui reste.'],
[1500, 2400, 260, 890, 10, ' °C', -1, 'Depuis ce matin, la température a **augmenté** de @ °C. Il fait maintenant # °C. Quelle était la température ce matin ?', 'Il faisait plus froid ce matin. On enlève la hausse.'],
[1450, 1690, 45, 190, 5, ' s', 1, 'Une coureuse met # s pour courir 100 m. Elle met @ s **de moins** que sa voisine. Quel est le temps de sa voisine ?', 'La voisine met plus de temps. On ajoute l\'écart.'],
[1290, 2690, 210, 790, 10, ' €', 1, 'Un livre coûte # €. Il coûte @ € **de moins** qu\'un jeu. Quel est le prix du jeu ?', 'Le jeu est le plus cher. On ajoute l\'écart au prix du livre.'],
[620, 1480, 175, 540, 5, ' km', -1, 'Un sentier mesure # km. On en a déjà parcouru @ km. Quelle distance reste-t-il ?', 'Le sentier entier est le tout. On cherche la partie qui reste.'],
[1150, 1690, 640, 980, 10, ' kg', 1, 'Un vélo pèse # kg. Un vélo électrique pèse @ kg **de plus**. Quelle est la masse du vélo électrique ?', 'Le vélo électrique est le plus lourd. On ajoute l\'écart.'],
[6200, 9800, 850, 2700, 10, ' cm', -1, 'Un plant de tomates a **grandi** de @ cm en deux semaines. Il mesure maintenant # cm. Combien mesurait-il avant ?', 'Le plant était plus petit avant. On enlève ce qu\'il a gagné.']
];
const RETOURS = [
['Un drone est en vol. Il monte de # m, descend de @ m, puis remonte de & m. Il est alors à ~ m du sol.', 'À quelle hauteur était-il au départ, en m ?', 'm', 1200, 4500, 'la hauteur de départ'],
['Une cuve contient de l\'eau de pluie. On y verse # L, on en retire @ L, puis on y verse & L. Elle contient alors ~ L.', 'Combien de litres contenait-elle au départ ?', 'L', 2100, 6500, 'le contenu de départ'],
['Une cagnotte de classe reçoit # €. On dépense ensuite @ €, puis elle reçoit encore & €. Elle contient alors ~ €.', 'Combien d\'euros contenait-elle au départ ?', '€', 1500, 8000, 'la somme de départ']
];
const BUTS = [
['la **somme** la plus **grande** possible', [10, 1, 0.1, 1, 0.1, 0.01], 1, 'Quel chiffre mets-tu aux dizaines ? C\'est la case qui compte le plus.'],
['la **somme** la plus **petite** possible', [10, 1, 0.1, 1, 0.1, 0.01], -1, 'Quel chiffre mets-tu aux dizaines ? C\'est la case qui compte le plus.'],
['la **différence** la plus **grande** possible (premier nombre moins deuxième)', [10, 1, 0.1, -1, -0.1, -0.01], 1, 'Comment choisir le premier nombre ? Et celui que l\'on enlève ?'],
['la **différence** la plus **petite** possible (premier nombre moins deuxième)', [10, 1, 0.1, -1, -0.1, -0.01], -1, 'Comment choisir le premier nombre ? Et celui que l\'on enlève ?']
];
const COUPLES = [
['Un carnet et un stylo coûtent ensemble # €. Le carnet coûte @ € de plus que le stylo.', 'le prix du stylo', 'le prix du carnet', '€', 90, 320, 60, 240, 5],
['Une planche de # m est coupée en deux. Un morceau mesure @ m de plus que l\'autre.', 'la longueur du morceau le plus court', 'la longueur du morceau le plus long', 'm', 60, 190, 30, 140, 5],
['Un melon et une pastèque pèsent ensemble # kg. La pastèque pèse @ kg de plus que le melon.', 'la masse du melon', 'la masse de la pastèque', 'kg', 70, 160, 180, 420, 5],
['En deux jours, un groupe a marché # km. Il a marché @ km de plus le deuxième jour que le premier.', 'la distance du premier jour', 'la distance du deuxième jour', 'km', 620, 1290, 110, 480, 10]
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N3(q, o) {
const s = q.statement, N = o.nombres(s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ')).map((x) => Math.round(x * 100)), v = (n) => o.decimal(n / 100);
const juste = q.options ? NaN : Math.round(Number(String(q.answer).replace(',', '.')) * 100), [a, b, c, d] = N;
const l = (t) => tri(t, String(q.answer).replace('.', ',')), dessin = [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => Math.round(Number(m[1].replace(/\{?,\}?/, '.')) * 100));
const total = (t) => t.reduce((x, y) => x + y, 0), valeur = (t) => Math.round(Number(t.replace(/[$\s]|\\,/g, '').replace('{,}', '.')) * 100);
switch (q.title) {
case 'Additionner deux décimaux': case 'Additionner des décimaux': case 'Somme de deux décimaux': return l(fauxPlus(a, b, v));
case 'Soustraire deux décimaux': case 'Soustraire des décimaux': return l(fauxMoins(a, b, v));
case 'Soustraire un décimal à un entier': case 'Différence avec des zéros':
return l([{ a: v(a - Math.floor(b / 100) * 100 + b % 100), m: 'C\'est ce qu\'on obtient en recopiant la partie décimale. Elle doit être enlevée, elle aussi : l\'entier a des zéros après la virgule.' },
{ a: v(a - b + 100), m: 'Vérifie par une addition : le total est trop grand. As-tu tenu compte des échanges dans la colonne des unités ?' }, ...fauxMoins(a, b, v)]);
case 'Compléter à 1': case 'Compléter à 10': {
const [x, y] = [a, b], r = y === 100 ? 10 : 100;
return l([x % r !== 0 && { a: v(y - x + r), m: 'Vérifie par une addition : le total est trop grand. Tu as peut-être complété chaque rang à dix, en oubliant la retenue.' }, { a: v(x + y), m: 'Tu as additionné. On cherche ce qui **manque** au premier nombre pour atteindre le total.' }]);
}
case 'Calcul mental : ajouter ou retrancher 1 ; 0,1 ; 0,01': {
const e = /\+/.test(s) ? 1 : -1, autres = [1, 10, 100].filter((p) => p !== b);
return l([{ a: v(e > 0 ? sansRetenue(a, b) : sansEchange(a, b)), m: e > 0 ? 'Le chiffre $9$ passe à $10$ : on écrit $0$ et on ajoute une unité au rang de gauche.' : 'Le chiffre $0$ ne permet pas d\'enlever : il faut un échange, et une unité de moins au rang de gauche.' },
{ a: v(a - e * b), m: e > 0 ? M.moins : M.plus }, { a: autres.map((p) => v(a + e * p)), m: 'Tu as changé un autre rang. Après la virgule viennent les dixièmes, puis les centièmes.' }]);
}
case 'Calcul mental astucieux': {
const e = /\+/.test(s) ? 1 : -1, R = Math.ceil(b / 100) * 100, ecart = R - b;
return l([{ a: v(a + e * R), m: `Tu as ${e > 0 ? 'ajouté' : 'enlevé'} le nombre rond. C'est un bon début, mais il faut encore corriger : ce n'est pas tout à fait le nombre de l'énoncé.` },
{ a: v(a + e * (R + ecart)), m: 'La correction va dans le mauvais sens. Avec le nombre rond, en as-tu fait trop ou pas assez ?' }, { a: v(a - e * b), m: e > 0 ? M.moins : M.plus }]);
}
case 'Problème : rendu de monnaie': case 'Rendu de monnaie':
return l([{ a: v(a + b), m: 'C\'est le prix total des achats. On demande ce que l\'on rend.' }, { a: [v(c - a), v(c - b)], m: 'Tu n\'as enlevé qu\'un seul des deux prix. Il faut payer les deux articles.' },
{ a: v(c - a - b + 100), m: 'Vérifie : prix total et monnaie rendue doivent donner la valeur du billet. As-tu tenu compte des échanges dans la soustraction ?' }]);
case 'Somme de trois nombres': return l([{ a: [v(a + b), v(a + c), v(b + c)], m: 'Tu n\'as ajouté que deux des trois nombres.' }, { a: v(sansRetenue(sansRetenue(a, b), c)), m: M.retenue },
{ a: v(a + b + c / 100), m: 'Tu as placé l\'entier dans la colonne des centièmes. Ses unités vont sous les unités.' }, { a: v(a + b + c / 10), m: 'Tu as placé l\'entier dans la colonne des dixièmes. Ses unités vont sous les unités.' }]);
case 'Terme manquant': return l([{ a: v(a + b), m: 'Tu as additionné les deux nombres connus. Ici, on connaît déjà la somme : on cherche une partie.' }, ...fauxMoins(b, a, v).slice(0, 3)]);
case 'Nombre de départ manquant': return l([{ a: v(Math.abs(a - b)), m: 'Tu as soustrait. Le nombre de départ est le plus grand : c\'est le tout.' }, ...fauxPlus(b, a, v).slice(0, 3)]);
case 'Problème : ticket de caisse incomplet': return l([{ a: v(a + b), m: 'C\'est le prix des articles connus. Il reste à le comparer au total.' }, { a: [v(c - a), v(c - b)], m: 'Tu n\'as enlevé du total qu\'un seul des deux prix connus.' }, { a: v(a + b + c), m: 'Tu as tout additionné. Le total contient déjà le prix effacé.' }]);
case 'Défi : Calcul enchaîné': return l([{ a: v(a - b - c - d), m: 'As-tu ajouté les deux nombres du milieu avant de soustraire ? On calcule de gauche à droite : on soustrait d\'abord, puis on ajoute.' }, { a: v(Math.abs(a - b - c + d)), m: 'As-tu commencé par la fin du calcul ? On calcule de gauche à droite, une opération à la fois.' }, { a: v(a - b + c), m: 'Tu t\'es arrêté trop tôt : il reste une opération à faire.' }, { a: v(a - b + c + d), m: 'Vérifie le dernier signe : c\'est une soustraction.' }]);
case 'Défi : Problème à étapes': return l([{ a: v(b + c), m: 'C\'est la somme des deux étapes. On demande ce qui reste.' }, { a: [v(a - b), v(a - c)], m: 'Tu n\'as enlevé qu\'une des deux quantités.' }, { a: v(a + b + c), m: 'Tu as tout additionné. La plus grande quantité est déjà le tout.' }]);
case 'Défi : Calcul astucieux': case 'Calcul astucieux': return l([{ a: [v(juste - 1000), v(juste + 1000), v(juste - 100), v(juste + 100)], m: 'Tes regroupements donnent bien un entier, mais vérifie les retenues : quand les parties décimales se complètent, elles font une unité de plus.' }]);
case 'Défi : Carré magique décimal': {
const g = [0, 1, 2].map((i) => dessin.slice(3 * i, 3 * i + 3)), i = [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].findIndex((m) => m[1] === '?'), pleine = g.find((t) => t.every((x) => x > 0));
if (i < 0 || !pleine) return [];
const autres = g[Math.floor(i / 3)].filter((x) => x > 0), S = total(pleine);
return l([{ a: v(S), m: 'C\'est la somme commune. Il reste à trouver le nombre de la case.' }, { a: v(total(autres)), m: 'C\'est la somme des deux autres nombres de la ligne. Compare-la à la somme commune.' }, autres.length === 2 && { a: autres.map((x) => v(S - x)), m: 'Tu n\'as enlevé qu\'un seul des deux autres nombres de la ligne.' }]);
}
case 'Défi : Carré magique': return l([{ a: '6,75', m: 'C\'est la somme commune. Il reste à trouver le nombre de la case B.' }, { a: '3,25', m: 'C\'est le nombre de la case A. On demande la case B.' }]);
case 'Défi : Pyramide de nombres décimaux': {
const [x, y, t] = dessin.filter((n) => n > 0), deux = t - x - y;
return deux > 0 ? l([{ a: v(deux), m: 'Tu as enlevé du sommet les deux briques connues. Mais la brique cherchée sert **deux fois**, une fois dans chaque brique du milieu.' }, { a: [v(t - x), v(t - y)], m: 'Tu n\'as enlevé du sommet qu\'une seule brique du bas.' }, { a: v(x + y), m: 'Tu as ajouté les deux briques connues. Comment la brique cherchée entre-t-elle dans le sommet ?' }]) : [];
}
case 'Contrôler un résultat par un ordre de grandeur': return q.options.map((t, i) => {
if (i === q.correctIndex) return null; const n = valeur(t);
return { a: t, m: n > a + b ? 'Arrondis les deux termes et ajoute-les de tête : ce choix est beaucoup trop grand.' : 'Ce choix est plus petit que le plus grand des deux termes. C\'est impossible pour cette addition.' };
}).filter(Boolean);
case 'Ordre de grandeur': { const bon = valeur(q.options[q.correctIndex]); return q.options.map((t, i) => (i === q.correctIndex ? null : { a: t, m: valeur(t) >= 10 * bon ? 'Compte les zéros : une somme ou une différence de centaines reste du même ordre que les nombres de départ.' : 'L\'arrondi n\'est pas le bon. Regarde le chiffre des dizaines de chaque nombre : à partir de $5$, on passe à la centaine supérieure.' })).filter(Boolean); }
case 'Analyser une erreur de calcul': return [{ a: /Aucune/, m: 'Pose l\'addition, virgule sous virgule : trouves-tu exactement le même nombre ?' }, { a: /virgule du résultat/, m: 'Si seule la virgule était mal placée, les chiffres seraient les bons, dans le bon ordre. Est-ce le cas ?' },
{ a: /retenue/, m: 'Pose l\'addition et compare rang par rang. Une retenue oubliée laisse les autres chiffres justes : est-ce le cas ?' }, { a: /derniers chiffres/, m: 'Essaie : écris les nombres en alignant les derniers chiffres, puis ajoute. Trouves-tu ce résultat ?' }];
default: return [];
}
},
familles_6N3() {
return {
1: [
() => {
const [e, u, qt, qp] = pick(BANDES), tout = Math.random() < 0.5;
const [a, b] = cherche(() => [10 * rnd(11, 69), 10 * rnd(11, 69)], ([x, y]) => x % 100 && y % 100 && Math.abs(x - y) > 50 && Math.min(x, y) > 0.3 * (x + y) && (x + y) % 100 && x + y !== 2 * Math.abs(x - y) && (Math.random() < 0.15 || (tout ? x % 100 + y % 100 > 100 : petitDuGrand(x + y, x) !== y)));
const t = a + b, ok = tout ? t : b;
return exo({
title: 'Lire une bande : le tout ou une partie', skill: 'Choisir entre une addition et une soustraction',
statement: `${e}${bande([{ v: a, t: `${X(a)} ${u}`, c: C.bleu }, { v: b, t: tout ? `${X(b)} ${u}` : '?', c: tout ? C.orange : undefined }], { total: tout ? '?' : `${X(t)} ${u}` })}**${tout ? qt : qp}**`, answer: P(ok),
hint1: 'Sur la bande, le « ? » désigne-t-il le tout ou une partie ?', hint2: tout ? `On réunit les deux parties : $${D(a)} + ${D(b)}$.` : `On enlève au tout la partie connue : $${D(t)} - ${D(a)}$.`,
solution: tout ? `On cherche le tout, donc on additionne les deux parties :\n$$${D(a)} + ${D(b)} = ${D(t)}$$\nLa réponse est $${D(t)}$ ${u}.` : `On cherche une partie, donc on enlève au tout la partie connue :\n$$${D(t)} - ${D(a)} = ${D(b)}$$\nLa réponse est $${D(b)}$ ${u}. On vérifie : $${D(a)} + ${D(b)} = ${D(t)}$.`,
fautes: tri(tout ? [{ a: P(Math.abs(a - b)), m: 'Tu as calculé l\'écart entre les deux parties. Regarde où est le « ? » sur la bande.' }, ...fauxPlus(a, b).slice(0, 3)] : [{ a: P(t + a), m: 'Tu as additionné. Le nombre écrit au-dessus de la bande est déjà le tout.' }, ...fauxMoins(t, a).slice(0, 3)], P(ok))
});
},
() => {
const s = pick([1, -1]), m = rnd(0, 12), [p, k] = cherche(() => [rnd(2, 18), rnd(3, 9)], ([x, y]) => { const f = x + s * y; return x % 10 && f % 10 && f > 0 && f < 20 && (Math.floor(x / 10) !== Math.floor(f / 10) || Math.random() < 0.15) && 2 * (x % 10) !== 10; });
const A = 100 * m + 10 * p, B = A + s * 10 * k, rond = 100 * (m + 1), avant = Math.abs(rond - A) / 10, passe = (A - rond) * (B - rond) < 0;
return exo({
title: 'Un saut sur une droite graduée', skill: 'Ajouter ou enlever des dixièmes en passant par une unité',
statement: `Une puce est posée sur le point $A$.${droite({ min: m, max: m + 2, sous: 10, points: [[A / 100, 'A']] })}Elle saute de $${D(10 * k)}$ vers la **${s > 0 ? 'droite' : 'gauche'}**. Sur quel nombre arrive-t-elle ?`, answer: P(B),
hint1: 'Lis d\'abord le nombre placé en $A$. Que vaut une petite graduation ?', hint2: `La puce part de $${D(A)}$. Une petite graduation vaut un dixième : elle ${s > 0 ? 'avance' : 'recule'} de $${k}$ graduations.`,
solution: `Le point $A$ est placé sur $${D(A)}$. On ${s > 0 ? 'ajoute' : 'enlève'} $${k}$ dixièmes.\n\n${passe ? `On passe par l'unité : $${D(A)} ${s > 0 ? '+' : '-'} ${D(10 * avant)} = ${D(rond)}$, puis $${D(rond)} ${s > 0 ? '+' : '-'} ${D(10 * (k - avant))} = ${D(B)}$.` : `$${D(A)} ${s > 0 ? '+' : '-'} ${D(10 * k)} = ${D(B)}$.`}\n\nLa puce arrive sur $${D(B)}$.`,
fautes: tri([{ a: P(A), m: 'C\'est le nombre de départ. Où la puce arrive-t-elle ?' }, { a: P(A - s * 10 * k), m: 'Tu es parti dans l\'autre sens. Vers la droite, les nombres augmentent ; vers la gauche, ils diminuent.' },
s > 0 ? { a: colles(A, 10 * k), m: 'Dix dixièmes font une unité. Compte les graduations une par une après l\'unité.' } : { a: P(petitDuGrand(A, 10 * k)), m: 'On ne peut pas échanger les chiffres : recule graduation par graduation, en passant par l\'unité.' },
{ a: P(100 * m + 10 * p + s * 100 * k), m: 'Tu as sauté des unités. Une petite graduation ne vaut qu\'un dixième.' }, { a: [P(B + 10), P(B - 10)], m: 'Tu es très près. Au départ, on ne compte pas le trait de $A$ : on compte les intervalles.' }], P(B))
});
},
() => {
const [a, b, i] = cherche(() => { const x = pick([10, 1]) * rnd(100, 999), y = pick([1, 10, 10, 100]) * rnd(11, 999); return [x, y, rnd(0, 3)]; },
([x, y, r]) => { const h = chiffres(y), p = 2 - deci(y); return x < 10000 && x > 1000 && y < 10000 && x % 10 + x % 100 / 10 > 0 && deci(x) !== deci(y) && r <= 3 - p && h[r] && h.filter((c) => c === h[r]).length === 1 && !chiffres(x).includes(h[r]) && (y >= 1000 || r > 0); });
const h = chiffres(b), k = h[i], glisse = i + (deci(a) - deci(b)), haut = cases(a).map((t, j) => (j > 1 + deci(a) ? '' : t)), W = 62;
const f = fig(`Tableau de quatre colonnes : ${RANGS.join(', ')}. Le nombre ${X(a)} y est placé : ${RANGS.map((n, j) => (haut[j] ? `${haut[j]} dans la colonne des ${n}` : '')).filter(Boolean).join(', ')}. La ligne du dessous est vide.`,
RANGS.map((n, j) => rect(W * j, 0, W, 84, { fond: TEINTES[j], f: 0.1, w: 1, c: C.gris }) + T(W * j + W / 2, -8, n, { t: 13, c: C.gris }) + T(W * j + W / 2, 28, haut[j], { t: 20 })).join('') + T(W * 2 - 9, 28, ',', { t: 24, g: 700 }) + T(-14, 62, '+', { t: 20 }) + L(-22, 84, W * 4, 84, { w: 2 }));
return qcm({
title: 'Dans quelle colonne ?', skill: 'Aligner les virgules pour poser une opération',
statement: `On pose l'addition $${D(a)} + ${D(b)}$. Le premier nombre est déjà placé.${f}Dans quelle colonne faut-il écrire le chiffre **${k}** du deuxième nombre ?`,
bon: `Celle des ${RANGS[i]}`,
faux: melange(RANGS.map((n, j) => j !== i && [`Celle des ${n}`, j === glisse ? 'As-tu aligné les derniers chiffres ? Ce sont les virgules qui doivent être l\'une sous l\'autre.' : deci(b) ? `Cherche la virgule de $${D(b)}$. Les unités sont juste avant, les dixièmes juste après.` : `$${D(b)}$ est un entier : son dernier chiffre est celui des unités.`]).filter(Boolean)),
hint1: deci(b) ? `Où est la virgule dans $${D(b)}$ ? Quel chiffre est juste avant ?` : `$${D(b)}$ n'a pas de virgule. Quel est son chiffre des unités ?`, hint2: deci(b) ? 'Juste avant la virgule : les unités. Juste après : les dixièmes, puis les centièmes.' : 'Dans un nombre entier, le dernier chiffre est celui des unités. À sa gauche : les dizaines.',
solution: `Dans $${D(b)}$, le chiffre $${k}$ est celui des **${RANGS[i]}**. On l'écrit dans la colonne des ${RANGS[i]}. Ainsi, les virgules sont alignées.\n\nOn trouve $${D(a)} + ${D(b)} = ${D(a + b)}$.`
});
}
],
2: [
() => {
const s = pick([1, -1]), p = prenom();
const [a, b] = cherche(() => [pick([1, 10, 10]) * rnd(120, 9800), pick([1, 10]) * rnd(105, 990)], ([x, y]) => { const r = x + s * y, k = Math.max(deci(x), deci(y)); return x < 70000 && x > 1.4 * y && k > 0 && deci(x) + deci(y) > k && deci(r) === k && r > 1000 && chiffres(r)[2] + chiffres(r)[3] > 0; });
const r = a + s * b, k = deci(r), ch = String(r / 10 ** (2 - k)), arr = (n) => (n >= 10000 ? Math.round(n / 1000) * 10 : Math.round(n / 100)), pr = arr(a) + s * arr(b), sg = s > 0 ? '+' : '-';
return exo({
title: 'La virgule oubliée', skill: 'Contrôler un résultat par un ordre de grandeur',
statement: `${p.nom} a calculé $${D(a)} ${sg} ${D(b)}$. Les chiffres du résultat sont justes, mais la virgule a été oubliée :\n\n**${ch}**\n\nSans poser l'opération, écrire le résultat avec sa virgule.`, answer: P(r),
hint1: 'Arrondis les deux nombres, puis calcule de tête. De quel nombre le résultat est-il proche ?', hint2: `Le résultat est proche de $${arr(a)} ${sg} ${arr(b)} = ${pr}$.`,
solution: `Un ordre de grandeur : $${D(a)} \\approx ${arr(a)}$ et $${D(b)} \\approx ${arr(b)}$. Le résultat est proche de $${pr}$.\n\nIl faut donc placer la virgule ainsi : $${D(r)}$.`,
fautes: tri([{ a: ch, m: 'Tu as recopié les chiffres sans la virgule. Ce nombre est bien trop grand : compare-le aux deux termes.' },
{ a: [rep(r / 1000), rep(r / 10000), rep(r / 100000)], m: `Ce nombre est trop petit. Compare-le à un calcul de tête avec des nombres arrondis.` }, { a: [rep(r / 10), String(r)], m: 'Ce nombre est trop grand. Compare-le à un calcul de tête avec des nombres arrondis.' }], P(r))
});
},
() => {
const [a0, a1, b0, b1, pas, u, s, e, pq] = pick(CHOIX), [a, b] = cherche(() => [pas * rnd(Math.ceil(a0 / pas), Math.floor(a1 / pas)), pas * rnd(Math.ceil(b0 / pas), Math.floor(b1 / pas))], ([x, y]) => x > y && x % 100 && y % 100);
const E = u === ' €', w = (n) => (E ? euros(n).slice(0, -2) : X(n)), r = a + s * b, vu = E ? euros : (n) => `${X(n)}${u}`;
const trop = `Avec ce calcul, on trouve plus que $${D(a)}$. Relis l'énoncé : est-ce possible ?`, peu = `Avec ce calcul, on trouve moins que $${D(a)}$. Relis l'énoncé : est-ce possible ?`;
return qcm({
title: 'Choisir le calcul qui convient', skill: 'Choisir entre une addition et une soustraction',
statement: `${e.replace('#', w(a)).replace('@', w(b))}\n\n**Quel calcul répond à la question ?**`, bon: `$${D(a)} ${s > 0 ? '+' : '-'} ${D(b)}$`,
faux: [[`$${D(a)} ${s > 0 ? '-' : '+'} ${D(b)}$`, s > 0 ? peu : trop], [`$${D(b)} - ${D(a)}$`, 'Le premier nombre est le plus petit : on ne peut pas lui enlever le deuxième.'], [`$${D(a)} \\times ${D(b)}$`, 'On ne répète pas une quantité, et on n\'en prend pas une fraction : ce n\'est pas une multiplication.']],
hint1: 'La quantité cherchée est-elle plus grande ou plus petite que celle que l\'on connaît déjà ? Dessine une bande.', hint2: 'Sur la bande, cherche le tout : c\'est la plus grande des trois quantités.',
solution: `${pq}${s > 0 ? schema(a, b, '?', '', vu(a), vu(b)) : schema(r, b, vu(a), '', '?', vu(b))}Le calcul est $${D(a)} ${s > 0 ? '+' : '-'} ${D(b)}$. On trouve $${D(r)}$${u}.`
});
},
() => {
const t = pick([500, 1000, 2000]), l = cherche(() => {
const x = rnd(105, t / 2 - 30), y = t - x, z = pick([y + 100, y + 10, y - 10]), w = rnd(105, t - 105), v2 = pick([t - w + 100, t - w + 10, t - w + 1]);
return [x, y, z, w, v2];
}, (e) => e.every((x, i) => x > 100 && x < t && x % 10 && e.indexOf(x) === i) && e.every((x, i) => e.every((y, j) => j <= i || (i === 0 && j === 1) || x + y !== t)));
const [x, y] = l, m = melange(l), f = fig(`Cinq étiquettes : ${m.map(X).join(' ; ')}.`, m.map((n, i) => rect(66 * i, 0, 58, 36, { fond: C.bleu, f: 0.14, w: 1.5 }) + T(66 * i + 29, 23, X(n), { t: 15 })).join(''));
return exo({
title: 'Deux étiquettes pour un compte rond', skill: 'Trouver un complément de tête',
statement: `Deux de ces étiquettes ont pour somme $${t / 100}$.${f}Quelle est la **plus petite** des deux ?`, answer: P(x),
hint1: 'Regarde d\'abord les centièmes : quels chiffres font dix centièmes ensemble ?', hint2: 'Pour chaque paire possible, compte la retenue : dix centièmes font un dixième, dix dixièmes font une unité.',
solution: `On cherche deux étiquettes dont les centièmes font $10$ ensemble, puis on vérifie toute la somme.\n\n$${D(x)} + ${D(y)} = ${t / 100}$. La plus petite est $${D(x)}$.`,
fautes: [{ a: P(y), m: 'Cette étiquette fait partie de la paire. On demande la plus petite des deux.' }, ...m.filter((n) => n !== x && n !== y).map((n) => ({ a: P(n), m: `Avec $${D(n)}$, il faudrait l'étiquette $${D(t - n)}$ : elle n'y est pas.` }))]
});
}
],
3: [
() => {
const [ab, ac, cb] = cherche(() => [10 * rnd(52, 96), rnd(260, 890), 10 * rnd(28, 88)], ([x, y, z]) => { const p = (x * x + y * y - z * z) / (2 * x), h = Math.sqrt(Math.max(0, y * y - p * p)); return y % 10 && y !== z && Math.abs(y - z) > 40 && p > 0.12 * x && p < 0.88 * x && h > 0.36 * x && y + z - x > 90 && y + z - x !== Math.abs(y - z); });
const x = (ab * ab + ac * ac - cb * cb) / (2 * ab), y = Math.sqrt(ac * ac - x * x), d = ac + cb - ab, p = prenom();
return exo({
title: 'Le détour', skill: 'Résoudre un problème à étapes avec un écart',
statement: `Trois villages $A$, $B$ et $C$ sont reliés par des chemins droits.${triangle({ A: [0, 0], B: [ab, 0], C: [x, y] }, { cotes: { AB: `${X(ab)} km`, AC: `${X(ac)} km`, BC: `${X(cb)} km` }, l: 210, h: 140 })}${p.nom} va de $A$ à $B$ en passant par $C$. **Combien de kilomètres ce trajet a-t-il de plus que le chemin direct ?**`, answer: P(d),
hint1: 'Quels chemins emprunte-t-on en passant par $C$ ? Et par le chemin direct ?', hint2: `En passant par $C$, on parcourt $${D(ac)} + ${D(cb)} = ${D(ac + cb)}$ km. Compare avec le chemin direct.`,
solution: `En passant par $C$, on parcourt $${D(ac)} + ${D(cb)} = ${D(ac + cb)}$ km.\n\nLe chemin direct mesure $${D(ab)}$ km. On cherche l'écart :\n$$${D(ac + cb)} - ${D(ab)} = ${D(d)}$$\nLe détour ajoute $${D(d)}$ km.`,
fautes: tri([{ a: P(ac + cb), m: 'C\'est la longueur du trajet qui passe par $C$. On demande ce qu\'il a **de plus** que le chemin direct.' }, { a: P(ab + ac + cb), m: 'C\'est la longueur du tour complet. On demande un écart entre deux trajets.' }, { a: [P(Math.abs(ab - ac)), P(Math.abs(ab - cb)), P(Math.abs(ac - cb))], m: 'Tu as comparé deux chemins seulement. En passant par $C$, on parcourt deux chemins, et l\'autre trajet en compte un.' }], P(d))
});
},
() => {
const s = pick([1, -1]), col = pick([0, 1, 2, 3]), inverse = s < 0 && col > 0 && (col === 3 || Math.random() < 0.6);
const [a, b] = cherche(() => [rnd(2100, 9890), pick([rnd(125, 890), rnd(1125, 6890), rnd(1125, 6890), 10 * rnd(125, 690)])], ([x, y]) => {
const r = x + s * y; if (y > 7000 || r > 9999 || r < 1000) return false;
const cx = chiffres(x), cy = chiffres(y), cr = chiffres(r), w = arrive(x, y, s); if (!cy[col]) return false;
if (inverse) return cy[col] - (cx[col] - w[col]) > 0 && cx[col] - w[col] >= 0 && cy[col] - (cx[col] - w[col]) !== cr[col] && cr[col - 1] < 9;
if (col === 3) return cx[3] > 1 && cy[3] > 1 && cr[3] > 0;
return w[col] === 1 && (s > 0 ? cr[col] > (col ? 0 : 1) : cr[col] < 9);
});
const r = a + s * b, ca = chiffres(a), cb = chiffres(b), cr = chiffres(r), w = arrive(a, b, s), faux = [...cr], nom = RANGS[col], haut = s > 0 ? ca[col] : ca[col] - w[col] + (ca[col] - w[col] < cb[col] ? 10 : 0), p = prenom();
if (inverse) { faux[col] = cb[col] - (ca[col] - w[col]); faux[col - 1] += 1; } else faux[col] -= s;
const pq = s > 0 ? `Dans la colonne des ${nom}, on calcule $${ca[col]} + ${cb[col]}${w[col] ? ' + 1' : ''} = ${ca[col] + cb[col] + w[col]}$${w[col] ? ' : le $1$ est la retenue. Elle a été oubliée' : ''}. On écrit $${cr[col]}$, et non $${faux[col]}$.`
: `Dans la colonne des ${nom}, après les échanges, on calcule $${haut} - ${cb[col]} = ${cr[col]}$. On écrit $${cr[col]}$, et non $${faux[col]}$. ${inverse ? 'Le chiffre du haut a été enlevé à celui du bas.' : 'On a oublié d\'enlever l\'unité échangée.'}`;
return qcm({
title: 'La première colonne fausse', skill: 'Vérifier une opération posée, rang par rang',
statement: `${p.nom} a posé $${D(a)} ${s > 0 ? '+' : '-'} ${D(b)}$. Le résultat est faux.${posee(s > 0 ? '+' : '-', [cases(a), cases(b)], cases(0).map((_, i) => String(faux[i])), C.vert)}On vérifie colonne par colonne, en partant de la **droite**. Quelle est la première colonne où le chiffre du résultat est faux ?`,
bon: `Celle des ${nom}`, faux: RANGS.filter((n) => n !== nom).map((n) => [`Celle des ${n}`, `Refais tout le calcul en partant des centièmes. Que trouves-tu dans la colonne des ${n} ?${n === 'centièmes' ? '' : ' Et dans les colonnes placées à sa droite ?'}`]),
hint1: s > 0 ? 'Refais l\'addition de droite à gauche. Note chaque retenue au-dessus de la colonne suivante.' : 'Refais la soustraction de droite à gauche. Note chaque échange au-dessus du nombre du haut.', hint2: s > 0 ? 'Un chiffre juste tient compte de la retenue qui vient de la droite.' : 'Un chiffre juste tient compte de l\'échange fait pour la colonne de droite, et c\'est toujours le bas que l\'on enlève au haut.',
solution: `${col === 3 ? '' : 'Les chiffres placés plus à droite sont justes. '}${pq}\n\nLe résultat juste est $${D(r)}$.`
});
},
() => {
const s = pick([1, -1]), enBas = Math.random() < 0.6, veut = Math.random() < 0.75, [a, b, col] = cherche(() => [rnd(2100, 9890), rnd(1100, 7800), rnd(0, 3)], ([x, y, c]) => { const r = x + s * y; return r > 1000 && r < 9999 && (!veut || arrive(x, y, s)[c] === 1) && chiffres(enBas ? y : x)[c] !== chiffres(r)[c] && chiffres(enBas ? x : y)[c] > 0; });
const r = a + s * b, w = arrive(a, b, s), ca = chiffres(a), cb = chiffres(b), cr = chiffres(r), k = (enBas ? cb : ca)[col], y = (enBas ? ca : cb)[col], z = cr[col], ici = w[col], sort = col > 0 && w[col - 1], nom = RANGS[col];
const l1 = cases(a), l2 = cases(b); (enBas ? l2 : l1)[col] = '?';
const naif = s > 0 ? (z - y + 10) % 10 : enBas ? (y - z + 10) % 10 : (z + y) % 10, abs = s > 0 || enBas ? Math.abs(z - y) : null;
const pq = s > 0 ? `on ajoute $?$ et $${y}$${ici ? ', plus la retenue $1$ qui vient de la droite' : ''}. On doit trouver ${sort ? `$${10 + z}$, car le résultat finit par $${z}$ et il y a une retenue` : `$${z}$`}.\n\n$${k} + ${y}${ici ? ' + 1' : ''} = ${k + y + ici}$`
: enBas ? `le chiffre du haut est $${y}$. ${ici ? `Il a donné une unité à la colonne de droite. ` : ''}${sort ? 'Il a reçu $10$ de la colonne de gauche. ' : ''}${ici || sort ? `Il devient $${y - ici + (sort ? 10 : 0)}$.` : ''}\n\n$${y - ici + (sort ? 10 : 0)} - ${k} = ${z}$`
: `on trouve $${z}$ après avoir enlevé $${y}$. Avant, il y avait donc $${z} + ${y} = ${z + y}$. ${ici ? 'Le chiffre du haut a aussi donné une unité à la colonne de droite. ' : ''}${sort ? 'Il a reçu $10$ de la colonne de gauche. ' : ''}\n\n$${k}${ici ? ' - 1' : ''}${sort ? ' + 10' : ''} = ${z + y}$`;
return exo({
title: 'Un chiffre sous la tache', skill: 'Raisonner sur les retenues d\'une opération posée',
statement: `Une tache cache un chiffre de cette ${s > 0 ? 'addition' : 'soustraction'}. Le résultat est juste.${posee(s > 0 ? '+' : '-', [l1, l2], cr.map(String))}Quel chiffre se cache sous le « ? » ?`, answer: String(k),
hint1: 'Commence par la colonne des centièmes et avance vers la gauche.', hint2: s > 0 ? `Dans la colonne des ${nom}, y a-t-il une retenue qui vient de la droite ? Une retenue qui part vers la gauche ?` : `Dans la colonne des ${nom}, le chiffre du haut a-t-il donné une unité à la colonne de droite ? A-t-il reçu $10$ ?`,
solution: `Dans la colonne des ${nom}, ${pq}, donc le chiffre caché est $${k}$.\n\nL'opération est $${D(a)} ${s > 0 ? '+' : '-'} ${D(b)} = ${D(r)}$.`,
fautes: tri([ici && { a: String(naif), m: `Tu as peut-être oublié ${s > 0 ? 'la retenue' : 'l\'échange'} : regarde ce qui se passe dans la colonne de droite.` }, abs !== null && { a: String(abs), m: `Refais la colonne avec ce chiffre, sans oublier ce qui vient de la colonne de droite : retrouves-tu $${z}$ ?` }, { a: String(z), m: 'C\'est le chiffre du résultat, dans la même colonne. On cherche celui qui est caché.' }], k)
});
}
],
4: [
() => {
const [e, question, u, s0, s1, mot] = pick(RETOURS), [d, x, y, z] = cherche(() => [10 * rnd(s0 / 10, s1 / 10), 10 * rnd(35, 190), rnd(210, 1900), 10 * rnd(25, 160)], ([p, i, j, k]) => p + i - j > 200 && j % 10 && i !== k && p % 100 && Math.abs(i + k - j) > 150 && Math.abs(i - j) > 50);
const h = d + x - y + z, net = x - y + z, w = u === '€' ? (n) => euros(n).slice(0, -2) : X;
return exo({
title: 'Défi : remonter au départ', skill: 'Défaire une suite d\'additions et de soustractions',
statement: `${e.replace('#', w(x)).replace('@', w(y)).replace('&', w(z)).replace('~', w(h))} **${question}**`, answer: P(d),
hint1: 'Pars de la fin. Quelle opération défait la dernière étape ?', hint2: `Avant la dernière étape : $${D(h)} - ${D(z)} = ${D(h - z)}$ ${u}.`,
solution: `On part de la fin et on défait chaque étape, dans l'ordre inverse.\n\n• Avant la dernière étape : $${D(h)} - ${D(z)} = ${D(h - z)}$.\n• Avant la deuxième : $${D(h - z)} + ${D(y)} = ${D(h - z + y)}$.\n• Avant la première : $${D(h - z + y)} - ${D(x)} = ${D(d)}$.\n\nOn trouve ${mot} : $${D(d)}$ ${u}.`,
fautes: tri([{ a: P(h + net), m: 'Tu as refait les étapes à partir de la fin. Il faut les **défaire** : ce qui a été ajouté doit être enlevé.' }, { a: P(Math.abs(net)), m: 'C\'est le changement entre le départ et la fin. On demande la valeur de départ.' },
{ a: P(h - z), m: 'Tu as défait la dernière étape. Il en reste deux.' }, { a: P(h - z + y), m: 'Tu as défait deux étapes. Il en reste une.' }, { a: [P(h - x - y - z), P(h - z - y + x), P(h - z - y - x)], m: 'Une des trois étapes a fait baisser la quantité. Pour la défaire, il faut ajouter.' }], P(d))
});
},
() => {
const [but, poids, sens, h1] = pick(BUTS), n = cherche(() => melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6), (l) => l.length === 6), tr = [...n].sort((a, b) => b - a), moins = poids[3] < 0;
const rang = [0, 1, 2, 3, 4, 5].sort((i, j) => sens * (poids[j] - poids[i]) || i - j), place = []; rang.forEach((c, i) => { place[c] = tr[i]; });
const val2 = (l) => [l[0] * 1000 + l[1] * 100 + l[2] * 10, l[3] * 100 + l[4] * 10 + l[5]], [A, B] = val2(place), f = (l) => { const [u, v] = val2(l); return moins ? u - v : u + v; }, r = f(place), cr = [...tr].reverse();
const essai = sens > 0 ? (moins ? null : tr) : (moins ? cr : cr), carte = (x, y, t, c) => rect(x, y, 34, 42, { fond: c, f: 0.16, w: 1.6 }) + T(x + 17, y + 28, t, { t: 20, g: 700 });
const dessin = fig(`Six cartes portent les chiffres ${n.join(', ')}. En dessous, six cases vides : le premier nombre a deux cases, une virgule et une case ; le deuxième a une case, une virgule et deux cases. Entre les deux, le signe ${moins ? 'moins' : 'plus'}.`,
n.map((c, i) => carte(48 * i, 0, c, C.bleu)).join('') + [0, 38, 86, 162, 210, 248].map((x) => carte(x, 66, '', undefined)).join('') + T(79, 106, ',', { t: 24, g: 700 }) + T(203, 106, ',', { t: 24, g: 700 }) + T(141, 94, moins ? '−' : '+', { t: 22 }));
return exo({
title: 'Défi : six cartes, deux nombres', skill: 'Raisonner sur la valeur des chiffres selon leur rang',
statement: `On place ces six cartes dans les six cases, une par case.${dessin}On veut obtenir ${but}. **Quel est ce résultat ?**`, answer: P(r),
hint1: h1, hint2: moins ? `Le deuxième nombre est enlevé : pour une différence ${sens > 0 ? 'grande, il doit être petit' : 'petite, il doit être grand'}.` : `Après les dizaines, deux cases ont la même valeur : celles des unités. Mets-y les deux chiffres suivants, du plus ${sens > 0 ? 'grand au plus petit' : 'petit au plus grand'}.`,
solution: moins ? `Le premier nombre doit être le plus ${sens > 0 ? 'grand' : 'petit'} possible : $${D(A)}$. Le nombre que l'on enlève doit être le plus ${sens > 0 ? 'petit' : 'grand'} possible : $${D(B)}$. Ils utilisent des cartes différentes.\n\n$$${D(A)} - ${D(B)} = ${D(r)}$$`
: `Le ${sens > 0 ? 'plus grand' : 'plus petit'} chiffre, $${place[0]}$, va aux dizaines. Les deux suivants vont aux unités, puis les deux suivants aux dixièmes. Le dernier va aux centièmes.\n\n$$${D(A)} + ${D(B)} = ${D(r)}$$\nOn peut échanger les deux chiffres des unités, ou ceux des dixièmes : la somme ne change pas.`,
fautes: tri([essai && !moins && { a: P(f(essai)), m: `Presque. Tu as mis trois cartes de suite dans le premier nombre. Compare la valeur de sa case des dixièmes et celle des unités du deuxième.` },
moins && { a: P(sens > 0 ? f([...tr.slice(0, 3), ...tr.slice(3)]) : f([...cr.slice(0, 3), ...cr.slice(3)])), m: 'Le premier nombre est bien choisi. Relis ton deuxième nombre : on l\'enlève, comment doit-il être ?' }, { a: P(A), m: 'C\'est seulement le premier nombre. Il reste une opération à faire.' }], P(r))
});
},
() => {
const [e, petit, grand, u, p0, p1, e0, e1, pas] = pick(COUPLES), [p, k] = cherche(() => [pas * rnd(p0 / pas, p1 / pas), pas * rnd(e0 / pas, e1 / pas)], ([x, y]) => x % 100 && y % 100 && Math.abs(x - y) > 20 && Math.abs(2 * x - y) > 20), g = p + k, t = p + g, versPetit = Math.random() < 0.5, ok = versPetit ? p : g;
const w = u === '€' ? (n) => euros(n).slice(0, -2) : X, n = u === '€' ? euros : (x) => `${X(x)} ${u}`;
const f = fig(`Deux bandes alignées à gauche. La plus courte porte « ? ». La plus longue porte le même « ? », puis un morceau de ${n(k)}. L'ensemble des deux bandes vaut ${n(t)}.`, rect(0, 0, 120, 34, { fond: C.bleu, f: 0.25 }) + T(60, 22, '?') + rect(0, 44, 120, 34, { fond: C.bleu, f: 0.25 }) + T(60, 66, '?') + rect(120, 44, 90, 34, { fond: C.orange, f: 0.25 }) + T(165, 66, n(k), { t: 14 }) + T(105, 100, `en tout : ${n(t)}`, { t: 14 }));
return exo({
title: 'Défi : un total et un écart', skill: 'Retrouver deux nombres avec leur somme et leur différence',
statement: `${e.replace('#', w(t)).replace('@', w(k))}\n\n**Quel${/^le prix/.test(petit) ? '' : 'le'} est ${versPetit ? petit : grand}, en ${u === '€' ? 'euros' : u} ?**`, answer: P(ok),
hint1: 'Dessine deux bandes, une courte et une longue. Que se passe-t-il si on enlève l\'écart au total ?', hint2: `Sans l'écart, il reste $${D(t)} - ${D(k)} = ${D(2 * p)}$ : c'est deux fois la plus petite quantité.`,
solution: `On enlève l'écart au total : il reste deux parts égales.${f}$${D(t)} - ${D(k)} = ${D(2 * p)}$, et la moitié de $${D(2 * p)}$ est $${D(p)}$.\n\nLa plus petite quantité est $${D(p)}$ ${u}. La plus grande est $${D(p)} + ${D(k)} = ${D(g)}$ ${u}.\n\nOn vérifie : $${D(p)} + ${D(g)} = ${D(t)}$.`,
fautes: tri([{ a: P(2 * p), m: 'Tu as enlevé l\'écart au total. Il reste **deux** parts égales, pas une seule.' }, { a: P(versPetit ? g : p), m: 'C\'est l\'autre quantité. Relis la question.' }, { a: rep(t / 200), m: 'Tu as partagé le total en deux parts égales. Or les deux quantités sont différentes.' }, { a: [rep((t / 2 - k) / 100), rep((t / 2 + k) / 100)], m: 'Tu as partagé le total en deux, puis utilisé tout l\'écart. Vérifie : l\'écart entre tes deux nombres serait trop grand.' }], P(ok))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N3"] = "19e2f1";
