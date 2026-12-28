// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N7(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (o) => this._6qB('6N7', t, Object.assign({ placeholder: 'Ex : 7/6' }, o));
const irr = 'Donner le résultat sous forme de fraction simplifiée au maximum (ou d\'un nombre entier).';
const res = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? `${a}` : F(a, b); };
const simpStep = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return (a === n) ? '' : ` = ${b === 1 ? a : F(a, b)}`; };
if (t === 1) {
const sub = this.randChoice(['add_same', 'sub_same', 'of_qty', 'mult_int']);
if (sub === 'add_same' || sub === 'sub_same') {
const d = this.randInt(3, 15);
let a = this.randInt(1, d + 5), b = this.randInt(1, d + 5);
if (sub === 'sub_same') { if (a < b) [a, b] = [b, a]; if (a === b) a++; }
const n = sub === 'add_same' ? a + b : a - b;
const op = sub === 'add_same' ? '+' : '-';
return mk({
title: sub === 'add_same' ? 'Additionner des fractions de même dénominateur' : 'Soustraire des fractions de même dénominateur',
statement: `Calculer :\n$$${F(a, d)} ${op} ${F(b, d)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, d),
hint1: 'Quand les dénominateurs sont égaux, on garde le dénominateur et on calcule avec les numérateurs.',
hint2: `Rappel : $\\frac{a}{d} ${op} \\frac{b}{d} = \\frac{a ${op} b}{d}$ ; pense ensuite à simplifier la fraction obtenue.`,
solution: `$$${F(a, d)} ${op} ${F(b, d)} = ${F(`${a} ${op} ${b}`, d)} = ${F(n, d)}${simpStep(n, d)}$$`,
_v: { k: '6N7.addsame', a, b, d, op }
});
}
if (sub === 'of_qty') {
let a, b;
do { b = this.randInt(2, 10); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const N = b * this.randInt(2, 15);
return mk({
title: 'Prendre une fraction d\'une quantité',
statement: `Calculer $${F(a, b)}$ de $${N}$.`,
type: 'exact', answer: String(N / b * a), placeholder: 'Ex : 12',
hint1: `Prendre $${F(a, b)}$ de $${N}$, c'est calculer $${F(a, b)} \\times ${N}$ : on peut diviser $${N}$ par $${b}$ puis multiplier par $${a}$.`,
hint2: 'Rappel : prendre une fraction $\\frac{a}{b}$ d\'une quantité, c\'est partager cette quantité en $b$ parts égales, puis prendre $a$ de ces parts.',
solution: `$$${F(a, b)} \\times ${N} = (${N} \\div ${b}) \\times ${a} = ${N / b} \\times ${a} = ${N / b * a}$$`,
_v: { k: '6N7.ofqty', a, b, N }
});
}
const d = this.randInt(2, 12), a = this.randInt(1, d + 3), k = this.randInt(2, 9);
return mk({
title: 'Multiplier une fraction par un entier',
statement: `Calculer :\n$$${k} \\times ${F(a, d)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(k * a, d),
hint1: 'Pour multiplier une fraction par un entier, on multiplie le numérateur par cet entier et on garde le dénominateur.',
hint2: 'Rappel : $k \\times \\frac{a}{d} = \\frac{k \\times a}{d}$ ; on simplifie ensuite si possible.',
solution: `$$${k} \\times ${F(a, d)} = ${F(`${k} \\times ${a}`, d)} = ${F(k * a, d)}${simpStep(k * a, d)}$$`,
_v: { k: '6N7.multint', kk: k, a, d }
});
}
if (t === 2) {
const sub = this.randChoice(['add_mult', 'sub_mult', 'ctx_qty', 'int_plus']);
if (sub === 'add_mult' || sub === 'sub_mult') {
const b = this.randInt(2, 8), k = this.randInt(2, 5);
const a = this.randInt(1, 2 * b);
let c = this.randInt(1, 2 * b * k);
if (sub === 'sub_mult' && c >= a * k) c = this.randInt(1, a * k - 1 || 1);
if (sub === 'sub_mult' && c >= a * k) return this.generate6N7(2, mastery);
const op = sub === 'add_mult' ? '+' : '-';
const n = sub === 'add_mult' ? a * k + c : a * k - c;
return mk({
title: 'Fractions de dénominateurs multiples',
statement: `Calculer :\n$$${F(a, b)} ${op} ${F(c, b * k)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, b * k),
hint1: `$${b * k}$ est un multiple de $${b}$ : écris $${F(a, b)}$ avec le dénominateur $${b * k}$.`,
hint2: 'Rappel : on ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.',
solution: `Étape 1 : on écrit $${F(a, b)}$ avec le dénominateur $${b * k}$ : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, b * k)}$.\nÉtape 2 : $${F(a * k, b * k)} ${op} ${F(c, b * k)} = ${F(`${a * k} ${op} ${c}`, b * k)} = ${F(n, b * k)}${simpStep(n, b * k)}$.\nLe résultat est $${res(n, b * k)}$.`,
_v: { k: '6N7.addmult', a, b, c, kk: k, op }
});
}
if (sub === 'ctx_qty') {
let a, b;
do { b = this.randChoice([2, 3, 4, 5, 6, 8, 10]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const ctxs = [
['Une école compte', 'élèves', 'sont demi-pensionnaires', 'Combien d\'élèves sont demi-pensionnaires ?'],
['Une bibliothèque possède', 'livres', 'sont des romans', 'Combien de romans possède-t-elle ?'],
['Un club de sport a', 'adhérents', 'pratiquent le football', 'Combien d\'adhérents pratiquent le football ?'],
['Un verger contient', 'arbres', 'sont des pommiers', 'Combien y a-t-il de pommiers ?']
];
const [intro, unit, what, ask] = this.randChoice(ctxs);
const N = b * this.randInt(Math.ceil(60 / b), Math.ceil(60 / b) + 40);
return mk({
title: 'Problème : fraction d\'une quantité',
statement: `${intro} $${N}$ ${unit}. Les $${F(a, b)}$ d'entre eux ${what}.\n**${ask}**`,
type: 'exact', answer: String(N / b * a), placeholder: 'Ex : 120',
hint1: `Il faut calculer $${F(a, b)}$ de $${N}$.`,
hint2: 'Rappel : prendre $\\frac{a}{b}$ d\'une quantité, c\'est la diviser par $b$ (une part) puis multiplier le résultat par $a$.',
solution: `Étape 1 : une part : $${N} \\div ${b} = ${N / b}$.\nÉtape 2 : $${a}$ part${a > 1 ? 's' : ''} : $${N / b} \\times ${a} = ${N / b * a}$.\nLa réponse est $${N / b * a}$ ${unit}.`,
skill: 'Résoudre',
_v: { k: '6N7.ofqty', a, b, N }
});
}
let a, b;
do { b = this.randInt(2, 12); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const n = this.randInt(1, 9);
const left = Math.random() < 0.5;
return mk({
title: 'Somme d\'un entier et d\'une fraction',
statement: `Calculer :\n$$${left ? `${n} + ${F(a, b)}` : `${F(a, b)} + ${n}`}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n * b + a, b),
hint1: `Écris l'entier $${n}$ sous forme de fraction de dénominateur $${b}$.`,
hint2: 'Rappel : un entier $n$ s\'écrit $\\frac{n \\times b}{b}$ ; on additionne ensuite les numérateurs en gardant le dénominateur.',
solution: `$$${left ? `${n} + ${F(a, b)}` : `${F(a, b)} + ${n}`} = ${left ? `${F(n * b, b)} + ${F(a, b)}` : `${F(a, b)} + ${F(n * b, b)}`} = ${F(n * b + a, b)}$$`,
_v: { k: '6N7.intplus', n, a, b }
});
}
if (t === 3) {
const sub = this.randChoice(['three', 'remaining', 'missing', 'reverse']);
if (sub === 'three') {
const b = this.randInt(2, 5), k = this.randInt(2, 4), D = b * k;
const a = this.randInt(1, 2 * b), c = this.randInt(1, D);
const e = this.randInt(1, a * k + c - 1);
const n = a * k + c - e;
return mk({
title: 'Enchaîner additions et soustractions de fractions',
statement: `Calculer :\n$$${F(a, b)} + ${F(c, D)} - ${F(e, D)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, D),
hint1: `Mets toutes les fractions au dénominateur $${D}$.`,
hint2: 'Rappel : on ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre ; on calcule ensuite de gauche à droite.',
solution: `Étape 1 : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, D)}$.\nÉtape 2 : $${F(a * k, D)} + ${F(c, D)} - ${F(e, D)} = ${F(`${a * k} + ${c} - ${e}`, D)} = ${F(n, D)}${simpStep(n, D)}$.\nLe résultat est $${res(n, D)}$.`,
_v: { k: '6N7.three', a, b, c, e, D }
});
}
if (sub === 'remaining') {
const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3, 4]), D = b * k;
const a = this.randInt(1, b - 1);
const c = this.randInt(1, D - a * k - 1 > 0 ? D - a * k - 1 : 1);
if (a * k + c >= D) return this.generate6N7(3, mastery);
const name = this.randChoice(['Camille', 'Sacha', 'Nora', 'Timéo', 'Rose', 'Adam']);
const items = this.randChoice([['son argent de poche', 'un livre', 'une place de cinéma'], ['son temps libre', 'la lecture', 'la musique'], ['sa journée de randonnée', 'la montée', 'la descente']]);
const n = D - a * k - c;
return mk({
title: 'Problème : fraction restante',
statement: `${name} consacre $${F(a, b)}$ de ${items[0]} à ${items[1]} et $${F(c, D)}$ à ${items[2]}.\n**Quelle fraction de ${items[0]} reste-t-il ?** ${irr}`,
type: 'exact', answer: this._6fracAns(n, D),
hint1: `Le tout correspond à $1 = ${F(D, D)}$.`,
hint2: 'Rappel : pour additionner des fractions, on les écrit avec le même dénominateur ; la fraction restante est l\'écart entre 1 et la fraction utilisée.',
solution: `Fraction utilisée : $${F(a * k, D)} + ${F(c, D)} = ${F(a * k + c, D)}$.\nFraction restante : $${F(D, D)} - ${F(a * k + c, D)} = ${F(n, D)}${simpStep(n, D)}$.`,
skill: 'Résoudre',
_v: { k: '6N7.remaining', a, b, c, D }
});
}
if (sub === 'missing') {
const b = this.randInt(2, 6), k = this.randInt(2, 4), D = b * k;
const a = this.randInt(1, 2 * b), x = this.randInt(1, 2 * D);
return mk({
title: 'Égalité à compléter',
statement: `Compléter :\n$$${F(a, b)} + ${F('\\square', D)} = ${F(a * k + x, D)}$$`,
type: 'exact', answer: String(x), placeholder: 'Ex : 5',
hint1: `Écris $${F(a, b)}$ avec le dénominateur $${D}$.`,
hint2: 'Rappel : pour additionner deux fractions de même dénominateur, on additionne les numérateurs : le numérateur manquant est donc une différence.',
solution: `$${F(a, b)} = ${F(a * k, D)}$ et $${a * k + x} - ${a * k} = ${x}$, donc le nombre manquant est $${x}$.`,
skill: 'Raisonner',
_v: { k: '6N7.missing', a, b, D, total: a * k + x }
});
}
let a, b;
do { b = this.randInt(2, 9); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const u = this.randInt(2, 25);
return mk({
title: 'Retrouver le tout à partir d\'une fraction',
statement: `${a > 1 ? 'Les ' : ''}$${F(a, b)}$ d'un nombre ${a > 1 ? 'valent' : 'vaut'} $${a * u}$.\n**Quel est ce nombre ?**`,
type: 'exact', answer: String(b * u), placeholder: 'Ex : 40',
hint1: a > 1 ? `$${a}$ parts sur $${b}$ valent $${a * u}$ : combien vaut une part ?` : `Une part sur $${b}$ vaut $${a * u}$ : combien de parts faut-il pour obtenir le nombre entier ?`,
hint2: `Rappel : $${F(a, b)}$ d'un nombre, ${a > 1 ? 'ce sont' : 'c\'est'} $${a}$ part${a > 1 ? 's' : ''} parmi $${b}$ parts égales ; le nombre entier correspond aux $${b}$ parts.`,
solution: `Étape 1 : ${a > 1 ? `$${a}$ parts valent $${a * u}$, donc une part vaut $${a * u} \\div ${a} = ${u}$` : `une part vaut $${u}$`}.\nÉtape 2 : le nombre compte $${b}$ parts : $${b} \\times ${u} = ${b * u}$.\nVérification : $${F(a, b)} \\times ${b * u} = ${a * u}$. Le nombre cherché est $${b * u}$.`,
skill: 'Résoudre',
_v: { k: '6N7.reverse', a, b, val: a * u }
});
}
const sub = this.randChoice(['money', 'mult_add', 'to_one', 'chain']);
if (sub === 'money') {
const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3, 4]), D = b * k;
const a = this.randInt(1, b - 1);
const c = this.randInt(1, Math.max(1, D - a * k - 1));
if (a * k + c >= D || this.gcd(a, b) !== 1 || this.gcd(c, D) !== 1 || a * k + 2 * c === D || 2 * (a * k + c) === D) return this.generate6N7(4, mastery);
const N = D * this.randInt(10, 40);
const rest = N - N / b * a - N / D * c;
const name = this.randChoice(['Une association', 'Une famille', 'Une équipe', 'Une classe']);
return mk({
title: 'Défi : budget et fractions',
statement: `${name} dispose de $${N}$ €. Elle dépense les $${F(a, b)}$ de cette somme pour un voyage et les $${F(c, D)}$ pour du matériel.\n**Combien d'euros lui reste-t-il ?**`,
type: 'exact', answer: String(rest), placeholder: 'Ex : 150',
hint1: `Calcule chaque dépense : $${F(a, b)}$ de $${N}$, puis $${F(c, D)}$ de $${N}$.`,
hint2: 'Rappel : prendre $\\frac{a}{b}$ d\'une somme, c\'est la diviser par $b$ puis multiplier par $a$ ; ce qui reste est la somme de départ moins les dépenses.',
solution: `Voyage : $${F(a, b)} \\times ${N} = ${N / b * a}$ €. Matériel : $${F(c, D)} \\times ${N} = ${N / D * c}$ €.\nReste : $${N} - ${N / b * a} - ${N / D * c} = ${rest}$ €.`,
skill: 'Résoudre',
_v: { k: '6N7.money', a, b, c, D, N }
});
}
if (sub === 'mult_add') {
const d = this.randInt(2, 12), a = this.randInt(1, d), k = this.randInt(2, 6), c = this.randInt(1, 2 * d);
return mk({
title: 'Défi : priorités avec des fractions',
statement: `**Pour aller plus loin** (les priorités sont étudiées en 5e).\n\nCalculer :\n$$${k} \\times ${F(a, d)} + ${F(c, d)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(k * a + c, d),
hint1: 'La multiplication est prioritaire sur l\'addition.',
hint2: 'Rappel : pour multiplier une fraction par un entier, on multiplie le numérateur par cet entier et on garde le dénominateur.',
solution: `$$${k} \\times ${F(a, d)} + ${F(c, d)} = ${F(k * a, d)} + ${F(c, d)} = ${F(k * a + c, d)}${simpStep(k * a + c, d)}$$`,
_v: { k: '6N7.multadd', kk: k, a, c, d }
});
}
if (sub === 'to_one') {
const b = this.randInt(2, 5), k = this.randInt(2, 4), D = b * k;
const a = this.randInt(1, b - 1);
const c = this.randInt(1, Math.max(1, D - a * k - 1));
if (a * k + c >= D) return this.generate6N7(4, mastery);
const n = D - a * k - c;
return mk({
title: 'Défi : compléter jusqu\'à 1',
statement: `Quelle fraction faut-il ajouter à $${F(a, b)} + ${F(c, D)}$ pour obtenir $1$ ?\n${irr}`,
type: 'exact', answer: this._6fracAns(n, D),
hint1: `$1 = ${F(D, D)}$.`,
hint2: `Rappel : on additionne d'abord les deux fractions après les avoir écrites avec le dénominateur $${D}$, puis on calcule l'écart avec $1$.`,
solution: `$${F(a, b)} + ${F(c, D)} = ${F(a * k + c, D)}$ et $${F(D, D)} - ${F(a * k + c, D)} = ${F(n, D)}${simpStep(n, D)}$.`,
skill: 'Raisonner',
_v: { k: '6N7.remaining', a, b, c, D }
});
}
const b = this.randInt(2, 4);
const d1 = b, d2 = 2 * b, d3 = 4 * b;
const a = this.randInt(1, d1), c = this.randInt(1, d2), e = this.randInt(1, d3);
const n = a * 4 + c * 2 + e;
return mk({
title: 'Défi : somme de trois fractions',
statement: `Calculer :\n$$${F(a, d1)} + ${F(c, d2)} + ${F(e, d3)}$$\n${irr}`,
type: 'exact', answer: this._6fracAns(n, d3),
hint1: `Le dénominateur commun est $${d3}$.`,
hint2: 'Rappel : pour additionner des fractions, on les écrit d\'abord avec le même dénominateur (en multipliant numérateur et dénominateur par un même nombre).',
solution: `Étape 1 : $${F(a, d1)} = ${F(`${a} \\times 4`, `${d1} \\times 4`)} = ${F(4 * a, d3)}$ et $${F(c, d2)} = ${F(`${c} \\times 2`, `${d2} \\times 2`)} = ${F(2 * c, d3)}$.\nÉtape 2 : $${F(4 * a, d3)} + ${F(2 * c, d3)} + ${F(e, d3)} = ${F(`${4 * a} + ${2 * c} + ${e}`, d3)} = ${F(n, d3)}${simpStep(n, d3)}$.\nLe résultat est $${res(n, d3)}$.`,
_v: { k: '6N7.chain', a, c, e, b }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N7'];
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
G._6X_origWeight('6N7', 1, 4);
G._6X_add('6N7', 1, function () {
const ctx = this.randChoice([
{ tot: 60, big: 'heure', small: 'minutes', dens: [2, 3, 4, 5, 6, 10, 12] },
{ tot: 1000, big: 'kilogramme', small: 'grammes', dens: [2, 4, 5, 8, 10] },
{ tot: 100, big: 'mètre', small: 'centimètres', dens: [2, 4, 5, 10] },
{ tot: 1000, big: 'litre', small: 'millilitres', dens: [2, 4, 5, 10] }
]);
let a, b; do { b = this.randChoice(ctx.dens); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const part = ctx.tot / b, ans = part * a;
return mk('6N7', 1, {
title: 'Fraction d\'une unité de mesure',
statement: `Combien de ${ctx.small} y a-t-il dans $${F(a, b)}$ ${b === 2 ? ctx.big : ctx.big === 'heure' ? "d'heure" : `de ${ctx.big}`} ?`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 45',
hint1: `Commence par écrire combien de ${ctx.small} il y a dans ${ctx.big === 'heure' ? 'une heure entière' : `un ${ctx.big} entier`}.`,
hint2: `Prendre $${F(a, b)}$ d'une quantité : on la partage en $${b}$ parts égales (division par $${b}$), puis on prend $${a}$ part${a > 1 ? 's' : ''} (multiplication par $${a}$).`,
solution: `Étape 1 : ${ctx.big === 'heure' ? 'une heure' : `un ${ctx.big}`} vaut $${this._6tex(ctx.tot)}$ ${ctx.small}.\nÉtape 2 : $${this._6tex(ctx.tot)} \\div ${b} = ${this._6tex(part)}$, puis $${this._6tex(part)} \\times ${a} = ${this._6tex(ans)}$.\nIl y a $${this._6tex(ans)}$ ${ctx.small} dans $${F(a, b)}$ ${b === 2 ? ctx.big : ctx.big === 'heure' ? "d'heure" : `de ${ctx.big}`}.`,
skill: 'Calculer',
_v: { k: '6N7.ofunit', a, b, tot: ctx.tot }
});
});
G._6X_origWeight('6N7', 2, 3);
G._6X_add('6N7', 2, function () {
let a, b; do { b = this.randInt(3, 15); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
return mk('6N7', 2, {
title: 'Compléter pour obtenir 1',
statement: `Quelle fraction faut-il ajouter à $${F(a, b)}$ pour obtenir $1$ ?\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(b - a, b), placeholder: 'Ex : 3/7',
hint1: `Écris $1$ sous la forme d'une fraction de dénominateur $${b}$.`,
hint2: 'Pour soustraire deux fractions de même dénominateur, on soustrait les numérateurs et on garde le dénominateur.',
solution: `Étape 1 : $1 = ${F(b, b)}$.\nÉtape 2 : $${F(b, b)} - ${F(a, b)} = ${F(`${b} - ${a}`, b)} = ${F(b - a, b)}$.\nIl faut ajouter $${F(b - a, b)}$ (vérification : $${F(a, b)} + ${F(b - a, b)} = ${F(b, b)} = 1$).`,
_v: { k: '6N7.complete1', a, b }
});
});
G._6X_add('6N7', 2, function () {
let a, b; do { b = this.randInt(2, 12); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const n = this.randInt(1, 6);
return mk('6N7', 2, {
title: 'Différence d\'un entier et d\'une fraction',
statement: `Calculer :\n$$${n} - ${F(a, b)}$$\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(n * b - a, b), placeholder: 'Ex : 7/4',
hint1: `Écris l'entier $${n}$ sous la forme d'une fraction de dénominateur $${b}$.`,
hint2: 'Un entier $n$ s\'écrit $\\frac{n \\times b}{b}$ ; on soustrait ensuite les numérateurs en gardant le dénominateur commun.',
solution: `Étape 1 : $${n} = ${F(n * b, b)}$.\nÉtape 2 : $${F(n * b, b)} - ${F(a, b)} = ${F(`${n * b} - ${a}`, b)} = ${F(n * b - a, b)}$.\nDonc $${n} - ${F(a, b)} = ${F(n * b - a, b)}$.`,
_v: { k: '6N7.subint', n, a, b }
});
});
G._6X_origWeight('6N7', 3, 4);
G._6X_add('6N7', 3, function () {
let a, b; do { b = this.randChoice([3, 4, 5, 6, 8, 10]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
const u = this.randInt(2, 15), R = (b - a) * u;
const name = this.randChoice(PRENOMS);
return mk('6N7', 3, {
title: 'Problème : retrouver le total à partir du reste',
statement: `${name} a dépensé ${a > 1 ? 'les ' : ''}$${F(a, b)}$ de son argent de poche. Il lui reste $${R}$ €.\n**Quel était le montant de son argent de poche au départ, en euros ?**`,
type: 'exact', answer: String(b * u), placeholder: 'Ex : 60',
hint1: 'Commence par trouver la fraction de l\'argent de poche qui reste.',
hint2: `Le tout correspond à $1 = ${F(b, b)}$. Si plusieurs parts valent une certaine somme, une part vaut cette somme divisée par le nombre de parts.`,
solution: `Étape 1 : il reste $${F(b, b)} - ${F(a, b)} = ${F(b - a, b)}$ de l'argent de poche.\nÉtape 2 : ${b - a > 1 ? `$${b - a}$ parts sur $${b}$ valent $${R}$ €, donc une part vaut $${R} \\div ${b - a} = ${u}$ €` : `$1$ part sur $${b}$ vaut $${R}$ €`}.\nÉtape 3 : le total compte $${b}$ parts : $${b} \\times ${u} = ${b * u}$ €.\n${name} avait $${b * u}$ € au départ.`,
skill: 'Résoudre',
_v: { k: '6N7.whole2', a, b, R }
});
});
G._6X_add('6N7', 3, function () {
let [d1, d2] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]]);
if (Math.random() < 0.5) [d1, d2] = [d2, d1];
let a, c;
do { a = this.randInt(1, 2 * d1 - 1); } while (this.gcd(a, d1) !== 1);
do { c = this.randInt(1, 2 * d2 - 1); } while (this.gcd(c, d2) !== 1);
const moins = Math.random() < 0.4;
if (moins && a * d2 < c * d1) { [a, c] = [c, a]; [d1, d2] = [d2, d1]; }
const D = d1 * d2, A = a * d2, C = c * d1, N = moins ? A - C : A + C, op = moins ? '-' : '+';
return mk('6N7', 3, {
title: 'Fractions de dénominateurs quelconques',
statement: `Calculer :\n$$${F(a, d1)} ${op} ${F(c, d2)}$$\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(N, D), placeholder: 'Ex : 3/4',
hint1: 'Aucun des deux dénominateurs n\'est multiple de l\'autre : cherche d\'abord un multiple commun aux deux.',
hint2: `Le produit des dénominateurs convient : $${F(a, d1)} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)}$. Fais de même pour l'autre fraction.`,
solution: `Étape 1 : un multiple commun de $${d1}$ et $${d2}$ est $${d1} \\times ${d2} = ${D}$.\nÉtape 2 : $${F(a, d1)} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)} = ${F(A, D)}$ et $${F(c, d2)} = ${F(`${c} \\times ${d1}`, `${d2} \\times ${d1}`)} = ${F(C, D)}$.\nÉtape 3 : $$${F(A, D)} ${op} ${F(C, D)} = ${F(N, D)}$$\nCette fraction ne peut plus être simplifiée.`,
_v: { k: '6N7.addany', a, d1, c, d2, op }
});
});
G._6X_add('6N7', 3, function () {
const de = u => this._6D1de(u);
if (Math.random() < 0.5) {
const [cont, unit] = this.randChoice([['Une boîte', 'billes'], ['Un carton', 'livres'], ['Un sac', 'bonbons'], ['Un panier', 'pommes'], ['Une caisse', 'oranges'], ['Un album', 'images']]);
const [a, b] = this.randChoice([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10]]);
const Q = b * this.randInt(4, 12);
const bon = `${cont} contient $${Q}$ ${unit}. On en retire les $${F(a, b)}$. Combien ${de(unit)} retire-t-on ?`;
const q = mk('6N7', 3, {
title: 'Inventer un problème : le bon énoncé',
statement: `${this.randChoice(PRENOMS)} doit inventer un problème dont la réponse se calcule par $${F(a, b)} \\times ${Q}$.\n**Quel énoncé convient ?**`,
hint1: `Prendre les $${F(a, b)}$ d'une quantité, c'est multiplier cette quantité par $${F(a, b)}$.`,
hint2: `Pour chaque énoncé, demande-toi si l'on cherche la part retirée, ce qu'il reste ou autre chose.`,
solution: `$${F(a, b)} \\times ${Q}$ donne la quantité qui correspond aux $${F(a, b)}$ de $${Q}$ ${unit} : c'est donc la part **retirée**.\nLa question « Combien en reste-t-il ? » se calculerait avec $${F(b - a, b)} \\times ${Q}$, et un partage en $${b}$ parts égales avec $${Q} \\div ${b}$.`,
skill: 'Modéliser',
_v: { k: '6N7.invente', bon }
});
return this._6mcq(q, bon, [
`${cont} contient $${Q}$ ${unit}. On en retire les $${F(a, b)}$. Combien en reste-t-il ?`,
`${cont} contient $${Q}$ ${unit}. On en ajoute $${b}$. Combien y en a-t-il maintenant ?`,
`On répartit $${Q}$ ${unit} en $${b}$ tas égaux. Combien y en a-t-il dans chaque tas ?`
]);
}
let a, b, d;
do { d = this.randInt(5, 12); a = this.randInt(1, d - 2); b = this.randInt(1, d - a - 1); } while (a === b || 2 * (a + b) === d);
const [p1, p2] = this.shuffle(PRENOMS).slice(0, 2);
const obj = this.randChoice(['un gâteau', 'une tarte', 'une pizza', 'une tablette de chocolat']);
const intro = `${p1} mange $${F(a, d)}$ d'${obj} et ${p2} en mange $${F(b, d)}$.`;
const bon = `${intro} Quelle fraction a été mangée en tout ?`;
const q = mk('6N7', 3, {
title: 'Inventer un problème : le bon énoncé',
statement: `${this.randChoice(PRENOMS)} doit inventer un problème dont la réponse se calcule par $${F(a, d)} + ${F(b, d)}$.\n**Quel énoncé convient ?**`,
hint1: 'Une somme de fractions sert à regrouper deux parts du même tout.',
hint2: 'Pour chaque énoncé, écris le calcul qui répond à la question posée.',
solution: `$${F(a, d)} + ${F(b, d)}$ regroupe les deux parts : c'est la fraction **mangée en tout**.\nCe qu'il reste se calculerait avec $1 - ${F(a, d)} - ${F(b, d)}$, et l'écart entre les deux parts par une soustraction.`,
skill: 'Modéliser',
_v: { k: '6N7.invente', bon }
});
return this._6mcq(q, bon, [
`${intro} Quelle fraction en reste-t-il ?`,
`${intro} Quelle différence y a-t-il entre les deux parts ?`,
`${intro} Si l'on réunissait ces deux parts pour les partager en deux parts égales, quelle fraction représenterait chaque part ?`
]);
});
G._6X_origWeight('6N7', 4, 4);
G._6X_add('6N7', 4, function () {
const valides = [];
for (const [p, q] of [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]]) {
for (let x = 1; x < p; x++) for (let y = 1; y < q; y++) {
if (this.gcd(x, p) === 1 && this.gcd(y, q) === 1 && x * q + y * p < p * q) valides.push([x, p, y, q]);
}
}
let [a, d1, c, d2] = this.randChoice(valides);
if (Math.random() < 0.5) [a, d1, c, d2] = [c, d2, a, d1];
const D = d1 * d2, A = a * d2, C = c * d1, N = A + C, name = this.randChoice(PRENOMS);
const Fa = F(a, d1), Fc = F(c, d2);
const ctx = this.randChoice([
[`On plante des légumes sur $${Fa}$ d'un jardin et des fleurs sur $${Fc}$ de ce jardin.`, 'Quelle fraction du jardin reste-t-il à planter ?'],
[`Pour aller au collège, ${name} fait $${Fa}$ du trajet à pied et $${Fc}$ du trajet en bus. Le reste se fait à vélo.`, 'Quelle fraction du trajet se fait à vélo ?'],
[`${name} dépense $${Fa}$ de son argent de poche en livres et $${Fc}$ de son argent de poche en jeux.`, 'Quelle fraction de son argent de poche lui reste-t-il ?'],
[`${name} lit $${Fa}$ d'un roman le samedi et $${Fc}$ de ce roman le dimanche.`, 'Quelle fraction du roman reste-t-il à lire ?']
]);
return mk('6N7', 4, {
title: 'Reste d\'un tout avec deux fractions',
statement: `${ctx[0]}\n**${ctx[1]}** Donner le résultat sous forme de fraction simplifiée au maximum.`,
type: 'exact', answer: this._6fracAns(D - N, D), placeholder: 'Ex : 3/4',
hint1: 'Le tout correspond à $1$. Ajoute d\'abord les deux fractions : aucun des deux dénominateurs n\'est multiple de l\'autre, il faut donc un multiple commun.',
hint2: `Le produit des dénominateurs convient : $${Fa} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)}$. Fais de même pour l'autre fraction, puis retire la somme du tout.`,
solution: `Étape 1 : un multiple commun de $${d1}$ et $${d2}$ est $${d1} \\times ${d2} = ${D}$.\nÉtape 2 : $${Fa} = ${F(A, D)}$ et $${Fc} = ${F(C, D)}$, donc la somme vaut $${F(A, D)} + ${F(C, D)} = ${F(N, D)}$.\nÉtape 3 : le tout vaut $${F(D, D)}$, donc il reste $${F(D, D)} - ${F(N, D)} = ${F(D - N, D)}$.\nCette fraction ne peut plus être simplifiée.`,
skill: 'Résoudre',
_v: { k: '6N7.restany', a, d1, c, d2 }
});
});
G._6X_add('6N7', 4, function () {
let a, b; do { b = this.randChoice([5, 7, 8, 9, 10]); a = this.randInt(2, b - 2); } while (this.gcd(a, b) !== 1);
const u = this.randInt(3, 40), V = a * u;
const obj = this.randChoice([['Une cuve', 'L', 'e', 'elle', 'la'], ['Un réservoir', 'L', '', 'il', 'le'], ['Un tonneau', 'L', '', 'il', 'le'], ['Un aquarium', 'L', '', 'il', 'le']]);
return mk('6N7', 4, {
title: 'Remplir un réservoir',
statement: `${obj[0]} est rempli${obj[2]} aux $${F(a, b)}$ de sa capacité : ${obj[3]} contient $${V}$ ${obj[1]}.\n**Combien de litres faut-il encore ajouter pour ${obj[4]} remplir complètement ?**`,
type: 'exact', answer: String((b - a) * u), placeholder: 'Ex : 15',
hint1: 'Deux étapes : trouve ce que représente une part de la capacité, puis la fraction qui manque.',
hint2: `Si $${F(a, b)}$ d'une quantité valent un nombre, alors $${F(1, b)}$ de cette quantité vaut ce nombre divisé par $${a}$.`,
solution: `Étape 1 : $${F(a, b)}$ de la capacité valent $${V}$ L, donc $${F(1, b)}$ vaut $${V} \\div ${a} = ${u}$ L.\nÉtape 2 : il manque $${F(b, b)} - ${F(a, b)} = ${F(b - a, b)}$ de la capacité.\nÉtape 3 : $${b - a} \\times ${u} = ${(b - a) * u}$ L.\nIl faut encore ajouter $${(b - a) * u}$ L (la capacité totale est $${b * u}$ L).`,
skill: 'Résoudre',
_v: { k: '6N7.tank', a, b, V }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N7() {
const faux = pick([2, 3, 4]);
let b, k, D, a, c, e, s;
do { [b, k] = pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [4, 2], [4, 3], [5, 2]]); D = b * k; a = rnd(1, b - 1); c = rnd(1, 5); e = rnd(1, 5); s = a * k + c + e; } while (s >= D || G.gcd(s, D) > 1 || G.gcd(a, b) > 1);
const A = faux === 2 ? a : a * k, E = faux === 3 ? 2 * D : D, n = A + c;
return {
type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: faux,
lignes: [`$${fr(a, b)} + ${fr(c, D)} + ${fr(e, D)}$`, `$= ${fr(A, D)} + ${fr(c, D)} + ${fr(e, D)}$`, `$= ${fr(n, E)} + ${fr(e, D)}$`, `$= ${fr(faux === 3 ? n + 2 * e : n + e, faux === 4 ? 2 * D : E)}$`],
pourquoi: faux === 2 ? `Le dénominateur a changé, mais pas le numérateur. Pour garder une fraction égale, on multiplie en haut **et** en bas par $${k}$ : $${fr(a, b)} = ${fr(a * k, D)}$.`
: 'Le dénominateur dit en combien de parts l\'unité est partagée : il ne s\'additionne pas.',
correction: `$${fr(a * k, D)} + ${fr(c, D)} + ${fr(e, D)} = ${fr(s, D)}$.`,
demande: FRACTION, reponse: qa(s, D),
indice: 'D\'une ligne à la suivante, le calcul garde-t-il la même valeur ? Regarde les dénominateurs.', indice2: 'Pour changer de dénominateur, on multiplie en haut et en bas. Pour additionner des parts de même taille, on garde le dénominateur.'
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
const prenoms = G.atelier.prenoms;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const cercle = G.atelierFigures.cercle;
const polygone = G.atelierFigures.polygone;
const point = G.atelierFigures.point;
const cote = G.atelierFigures.cote;
const bande = G.atelierFigures.bande;
const range = (n) => [...Array(n).keys()];
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const irr = (n, d) => n > 0 && pgcd(n, d) === 1;
const simple = (n, d) => { const g = pgcd(n, d); return [n / g, d / g]; };
const den = (n, d) => simple(n, d)[1];
const enChaine = (l) => l.every((x) => l.every((y) => x % y === 0 || y % x === 0));
const somme = (l) => l.reduce((x, y) => x + y, 0);
const cibles = (l, D) => l.filter((x) => (2 * (somme(l) - x)) % D === 0);
const REDUITE = '\n\n*Écrire une fraction simplifiée au maximum, par exemple 5/7.*';
const court = (n, d) => rep(n, d);
const M_DEN = 'Tu as aussi additionné les dénominateurs. Le dénominateur dit la **taille** des parts : quand on réunit des parts, leur taille ne change pas.';
const M_NUM = 'C\'est un nombre de parts. Il manque leur taille : une fraction a aussi un dénominateur.';
const M_PLUS = 'Tu as additionné. Regarde bien le signe de l\'opération.';
const M_MOINS = 'Tu as soustrait. Regarde bien le signe de l\'opération.';
const M_PRIS = 'C\'est la fraction déjà prise. La question porte sur le reste : le tout vaut $1$.';
const parts = (x, y, l, couleurs, h = 34) => couleurs.map((c, i) => rect(x + i * l / couleurs.length, y, l / couleurs.length, h, { fond: c || undefined, f: 0.4, w: 1.5 })).join('');
const suite = (...l) => l.flatMap(([n, c]) => Array(n).fill(c));
const mixte = (rep) => {
const m = /^(\d+)\/(\d+)$/.exec(rep), n = m && +m[1], d = m && +m[2];
if (!m || n < d) return [];
const e = Math.floor(n / d), r = `${n % d}\\s*/\\s*${d}\\s*$`;
return [{ a: [`${e} + ${n % d}/${d}`, new RegExp(`^\\s*${e}\\s+(?:et\\s+)?${r}`, 'i')], m: 'La valeur est juste. Écris-la maintenant avec **une seule** fraction.' }];
};
const exo = (e) => G.atelier.exo({ ...e, fautes: [...e.fautes, ...mixte(e.answer)] });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N7(q, o) {
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' '), F = o.fractions(s), [a, b] = F[0] || [], [c, d] = F[1] || [];
const x = (n, m) => (n > 0 && m > 0 ? o.fraction(n, m) : n === 0 ? '0' : null);
const N = o.nombres(s.replace(/\\d?frac\{[^{}]*\}\{[^{}]*\}/g, ' '));
const D = b && d ? Math.max(b, d) : b, A = a * D / b, K = c * D / d;
const l = (...m) => [...m, ...mixte(q.answer)].filter((z) => z && z.a !== null && z.a !== undefined && !(Array.isArray(z.a) && z.a.some((y) => y === null))).filter((z, i, t) => t.findIndex((y) => String(y.a) === String(z.a)) === i);
const part = (n, m) => Number.isInteger(n / m);
const quantite = (Q, k, m, unite = '') => l(
k > 1 && { a: String(Q / m), m: `C'est la valeur d'**une** part. La fraction en demande $${k}$.` },
k > 1 && part(Q, k) && { a: String(Q / k), m: `Tu as divisé par $${k}$, le numérateur. C'est le dénominateur qui dit en combien de parts on partage.` },
k > 1 && part(Q * m, k) && { a: String(Q * m / k), m: 'Tu as échangé les rôles des deux nombres de la fraction. Le dénominateur dit en combien de parts on partage.' },
m - k !== k && (k === 1 || m - k > 1) && { a: String(Q - Q * k / m), m: `C'est ce qui reste${unite} quand on a retiré la partie demandée.` },
k === 1 ? { a: String(Q), m: 'C\'est la quantité entière. On en cherche seulement une partie.' } : { a: String(Q * k), m: `Tu as multiplié par $${k}$, mais tu n'as pas partagé en $${m}$ parts égales.` });
switch (q.title) {
case 'Additionner des fractions de même dénominateur': case 'Addition de fractions de même dénominateur':
return l({ a: x(a + c, 2 * b), m: M_DEN }, { a: String(a + c), m: M_NUM }, a !== c && { a: x(Math.abs(a - c), b), m: M_MOINS });
case 'Soustraire des fractions de même dénominateur':
return l({ a: String(a - c), m: M_NUM }, { a: x(a + c, b), m: M_PLUS }, { a: '0', m: 'On ne soustrait pas les dénominateurs : ils disent la taille des parts, et cette taille ne change pas.' });
case 'Multiplier une fraction par un entier': {
const [k] = N;
return l({ a: x(a, b), m: 'C\'est la valeur de la fraction de départ. Si tu as multiplié en haut **et** en bas, tu as écrit une fraction égale : le nombre n\'a pas changé.' },
{ a: x(a, b * k), m: `Tu as multiplié le dénominateur : les parts deviennent plus petites. Ici, on prend $${k}$ fois **plus** de parts.` },
{ a: String(k * a), m: M_NUM }, { a: x(k * b + a, b), m: 'Tu as additionné l\'entier et la fraction. Le signe est un $\\times$ : on répète la même fraction plusieurs fois.' },
{ a: x(k + a, b), m: 'Tu as additionné l\'entier et le numérateur. Le signe est un $\\times$.' });
}
case 'Prendre une fraction d\'une quantité': case 'Fraction d\'une quantité': case 'Problème : fraction d\'une quantité':
return quantite(N[0], a, b);
case 'Fraction d\'une unité de mesure': {
const Q = /minutes/.test(s) ? 60 : /centimètres/.test(s) ? 100 : 1000;
return l(...quantite(Q, a, b), Q === 60 && { a: String(100 * a / b), m: 'Tu as compté $100$ minutes dans une heure. Combien y en a-t-il vraiment ?' },
Q === 1000 && { a: String(100 * a / b), m: 'Tu as partagé $100$. Que veut dire « kilo » ou « milli » ? Cherche combien de petites unités font la grande.' });
}
case 'Fractions de dénominateurs multiples': case 'Addition avec dénominateurs multiples': {
const moins = !/\+/.test(s), k = Math.max(b, d) / Math.min(b, d);
return l(!moins && { a: x(a + c, b + d), m: M_DEN }, { a: x(moins ? A + K : A - K, D), m: moins ? M_PLUS : M_MOINS },
{ a: [x(moins ? a - c : a + c, D)], m: `Tu as changé un dénominateur sans changer son numérateur. Pour garder une fraction égale, on multiplie en haut **et** en bas par $${k}$.` },
{ a: String(moins ? A - K : A + K), m: M_NUM });
}
case 'Fractions de dénominateurs quelconques': {
const moins = !/\+/.test(s), P = b * d;
return l(!moins && { a: x(a + c, b + d), m: M_DEN }, { a: x(moins ? a - c : a + c, P), m: 'Tu as changé les dénominateurs, mais pas les numérateurs. Dans chaque fraction, on multiplie en haut **et** en bas par le même nombre.' },
(moins || a * d > c * b) && { a: x(moins ? a * d + c * b : a * d - c * b, P), m: moins ? M_PLUS : M_MOINS }, { a: String(moins ? a * d - c * b : a * d + c * b), m: M_NUM });
}
case 'Compléter pour obtenir 1':
return l({ a: x(a, b), m: 'C\'est la fraction de départ. On demande ce qu\'il faut lui **ajouter** pour faire $1$.' }, { a: String(b - a), m: M_NUM }, { a: x(b + a, b), m: 'Tu as ajouté $1$ à la fraction. On cherche ce qui manque pour **arriver** à $1$.' });
case 'Somme d\'un entier et d\'une fraction': {
const [n] = N;
return l({ a: x(n + a, b), m: `Tu as ajouté $${n}$ au numérateur. Mais une seule unité contient déjà $${b}$ parts : écris d'abord $${n}$ avec le dénominateur $${b}$.` },
{ a: x(n + a, b + 1), m: 'Tu as additionné en haut et en bas. Écris d\'abord l\'entier avec le dénominateur de l\'autre fraction.' }, { a: x(n * a, b), m: 'Tu as multiplié la fraction par l\'entier. Le signe est un $+$.' }, { a: String(n * b + a), m: M_NUM });
}
case 'Différence d\'un entier et d\'une fraction': {
const [n] = N;
return l({ a: x(Math.abs(n - a), b), m: `Tu as calculé avec $${n}$ et $${a}$ comme si c'étaient des parts de même taille. Écris d'abord $${n}$ avec le dénominateur $${b}$.` },
{ a: x(n * b + a, b), m: M_PLUS }, { a: String(n * b - a), m: M_NUM });
}
case 'Trouver l\'erreur : additionner des fractions':
return l({ a: '1', m: 'La ligne 1 recopie le calcul à faire : elle ne peut pas être fausse.' }, ...['2', '3', '4'].filter((z) => z !== String(q.answer)).map((z) => ({ a: z, m: 'Compare cette ligne à celle qui la précède. Refais ce passage : trouves-tu la même chose ?' })));
case 'Corriger l\'erreur : additionner des fractions': {
const [n, m] = F[F.length - 1];
return l({ a: x(n, m), m: 'C\'est le résultat du travail proposé, avec son erreur. Reprends le calcul depuis la ligne 1.' }, { a: String(n), m: M_NUM });
}
case 'Retrouver le tout à partir d\'une fraction': {
const [V] = N;
return l(a > 1 && { a: String(V / a), m: 'C\'est la valeur d\'**une** part. Il reste à compter toutes les parts du nombre.' },
a > 1 && { a: String(V * a / b), m: `Tu as pris $${frac(a, b)}$ de $${V}$. Mais $${V}$, c'est déjà $${frac(a, b)}$ du nombre cherché.` },
a > 1 && { a: String(V * b), m: `Tu as multiplié par $${b}$ tout de suite. Mais $${V}$, c'est la valeur de $${a}$ parts, pas d'une seule.` },
{ a: String(V / b), m: `Tu as divisé $${V}$ par $${b}$. Combien de parts $${V}$ représente-t-il ?` });
}
case 'Problème : retrouver le total à partir du reste': {
const [R] = N, u = R / (b - a);
return l({ a: String(R), m: 'C\'est la somme qui reste. On cherche la somme de départ.' }, b - a > 1 && { a: String(u), m: 'C\'est la valeur d\'**une** part. Il reste à compter toutes les parts de la somme de départ.' },
{ a: String(R * b / a), m: `Tu as calculé comme si $${R}$ € était la somme dépensée. Quelle fraction reste-t-il ?` }, a > 1 && { a: String(u * a), m: 'C\'est la somme dépensée. On cherche la somme de départ.' }, { a: String(R + R * a / b), m: `Tu as pris $${frac(a, b)}$ de ce qui reste. Cette fraction porte sur la somme de départ.` });
}
case 'Égalité à compléter': {
const [t, m] = F[F.length - 1], k = m / b;
return l({ a: String(t - a), m: `Tu as soustrait $${a}$. Mais $${frac(a, b)}$ n'a pas le dénominateur $${m}$ : transforme d'abord cette fraction.` }, { a: String(t), m: 'C\'est le numérateur du résultat. Il faut enlever ce que la première fraction apporte déjà.' },
{ a: String(t + a * k), m: 'Tu as additionné les numérateurs. Le nombre à droite du signe $=$ est déjà le total.' }, { a: String(a * k), m: 'C\'est le numérateur de la première fraction transformée. Il reste à trouver ce qui manque pour arriver au résultat.' });
}
case 'Inventer un problème : le bon énoncé':
return [{ a: /Combien en reste/, m: 'Cette question porte sur ce qui **reste** : il faudrait encore soustraire. Le calcul proposé ne contient pas de soustraction.' },
{ a: /On en ajoute/, m: 'Cet énoncé se résout par une addition de deux entiers : on n\'y prend aucune fraction.' },
{ a: /tas égaux/, m: 'Cet énoncé donne la valeur d\'**un seul** tas. Regarde le numérateur : combien de parts le calcul prend-il ?' },
{ a: /fraction en reste/, m: 'Pour trouver ce qui **reste**, on part du tout, $1$, et on soustrait. Quel est le signe du calcul proposé ?' },
{ a: /différence/, m: 'Une différence se calcule par une soustraction. Quel est le signe du calcul proposé ?' },
{ a: /deux parts égales/, m: 'Il faudrait faire un partage en deux après le calcul proposé : c\'est une étape de trop.' }];
case 'Enchaîner additions et soustractions de fractions': {
const [e] = F[2];
return l({ a: x(A + K, D), m: 'La première opération est juste. Il reste à soustraire la dernière fraction.' }, { a: x(a + c - e, D), m: 'Tu as changé un dénominateur sans changer son numérateur : on multiplie en haut **et** en bas.' },
{ a: x(A + K + e, D), m: 'Tu as tout additionné. Le dernier signe est un $-$.' }, { a: String(A + K - e), m: M_NUM });
}
case 'Problème : fraction restante': case 'Défi : Ce qu\'il reste': case 'Défi : compléter jusqu\'à 1': case 'Défi : Reste d\'un tout avec deux fractions': {
const P = b % d && d % b ? b * d : D, u = (a * P) / b + (c * P) / d;
return l({ a: x(u, P), m: /compléter/.test(q.title) ? 'C\'est la somme des deux fractions. On demande ce qu\'il manque pour arriver à $1$.' : M_PRIS },
{ a: x(b + d - a - c, b + d), m: 'Pour réunir les deux fractions, tu as additionné les dénominateurs. Écris-les d\'abord avec le même dénominateur.' },
{ a: x(b - a, b), m: 'C\'est ce qui reste quand on retire seulement la première fraction. Il y en a une deuxième.' }, { a: x(P - a - c, P), m: 'Tu as changé un dénominateur sans changer son numérateur : on multiplie en haut **et** en bas.' });
}
case 'Défi : Remplir un réservoir': {
const [V] = N, u = V / a;
return l({ a: String(u * b), m: 'C\'est la capacité totale. On demande ce qu\'il faut **ajouter**.' }, { a: String(u), m: 'C\'est la valeur d\'**une** part. Combien de parts manque-t-il ?' }, { a: String(V), m: 'C\'est la quantité déjà présente. On demande ce qu\'il faut **ajouter**.' },
{ a: String(V * (b - a) / b), m: `Tu as pris une fraction de $${V}$ L. Mais $${V}$ L, ce n'est pas la capacité totale.` });
}
case 'Défi : budget et fractions': {
const Q = N[0], v = Q * a / b, m = Q * c / d;
return l({ a: String(v + m), m: 'C\'est la somme dépensée en tout. On demande ce qui reste.' }, { a: String(Q - v), m: 'C\'est ce qui reste après la première dépense. Il y en a une deuxième.' }, { a: String(v), m: 'C\'est la première dépense. On demande ce qui reste à la fin.' },
{ a: String(m), m: 'C\'est la deuxième dépense. On demande ce qui reste à la fin.' }, { a: String(Q - v - (Q - v) * c / d), m: 'Tu as pris la deuxième fraction sur ce qui restait. Dans l\'énoncé, elle porte sur toute la somme.' });
}
case 'Défi : priorités avec des fractions': {
const k = N[N.length - 1];
return l({ a: x(k * (a + c), b), m: 'Tu as commencé par l\'addition. La multiplication se fait en premier.' }, { a: x(k * a, b), m: 'C\'est le résultat de la multiplication. Il reste une addition à faire.' },
{ a: x(a + c, b), m: 'La multiplication n\'a rien changé dans ton calcul. Si tu as multiplié en haut **et** en bas, tu as obtenu une fraction égale.' }, { a: String(k * a + c), m: M_NUM });
}
case 'Défi : somme de trois fractions': {
const [e, m] = F[2];
return l({ a: x(a + c + e, b + d + m), m: M_DEN }, { a: String(a * m / b + c * m / d + e), m: M_NUM }, { a: x(a * d / b + c, d), m: 'C\'est la somme des deux premières fractions. Il en reste une.' }, { a: x(a + c + e, m), m: 'Tu as changé les dénominateurs sans changer les numérateurs : on multiplie en haut **et** en bas.' });
}
default: return [];
}
},
familles_6N7() {
return {
1: [
() => {
const plus = rnd(0, 1) === 1, [a, b, d] = cherche(() => [rnd(1, 11), rnd(1, 11), rnd(5, 12)], ([u, v, d]) => u !== v && u + v < d && (plus ? irr(u + v, d) && 2 * (u + v) !== d && ![u, v].includes(d - u - v) : u > v && irr(u - v, d) && u !== 2 * v));
const n = plus ? a + b : a - b, [p, r] = cherche(() => prenoms(2), ([u, v]) => u.nom[0] !== v.nom[0]), [i, j] = [p.nom[0], r.nom[0]];
const F = fig(`Bande partagée en ${d} parts égales. ${a} ${pl(a, 'part bleue porte', 'parts bleues portent')} la lettre ${i}, ${b} ${pl(b, 'part orange porte', 'parts orange portent')} la lettre ${j}. Les autres ne sont pas coloriées.`,
parts(0, 0, 312, suite([a, C.bleu], [b, C.orange], [d - a - b, null])) + range(a + b).map((k) => T((k + 0.5) * 312 / d, 23, k < a ? i : j, { t: 14 })).join(''));
return exo({
title: 'Une bande à deux couleurs', skill: 'Représenter',
statement: `${p.nom} colorie en bleu les parts marquées ${i}, et ${r.nom} en orange les parts marquées ${j}.${F}${plus ? 'Quelle fraction de la bande est coloriée **en tout** ?' : `Quelle fraction de la bande ${p.nom} a-t-${p.il} coloriée **de plus** que ${r.nom} ?`}${REDUITE}`, answer: rep(n, d),
hint1: 'En combien de parts égales la bande est-elle partagée ? Compte aussi les parts non coloriées.', hint2: `${p.nom} a colorié $${frac(a, d)}$ de la bande, et ${r.nom} $${frac(b, d)}$. ${plus ? 'On réunit ces parts.' : 'On cherche l\'écart.'}`,
solution: `La bande a $${d}$ parts égales. ${p.nom} en colorie $${a}$, et ${r.nom} $${b}$.\n\n$$${frac(a, d)} ${plus ? '+' : '-'} ${frac(b, d)} = ${frac(n, d)}$$\n\nLe dénominateur reste $${d}$, car ce sont toujours les mêmes parts. ${plus ? 'La fraction coloriée en tout' : 'L\'écart'} est $${frac(n, d)}$ de la bande.`,
fautes: [{ a: rep(a, d), m: `C'est la partie ${p.de} seulement. Relis la question.` }, { a: rep(b, d), m: `C'est la partie ${r.de} seulement. Relis la question.` },
plus && { a: rep(d - n, d), m: 'C\'est la fraction qui n\'est **pas** coloriée. Relis la question.' }, plus && d - n > 1 && { a: rep(n, d - n), m: 'En bas, tu as mis les parts non coloriées. Le dénominateur compte **toutes** les parts de la bande.' },
!plus && { a: rep(a + b, d), m: 'C\'est la fraction coloriée en tout. « De plus que » demande un écart.' }, { a: rep(n, 2 * d), m: 'Le dénominateur dit la taille des parts. Il ne change pas quand on compte des parts de la même bande.' }, { a: String(n), m: M_NUM }].filter(Boolean)
});
},
() => {
const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]]), u = cherche(() => rnd(2, 6), (z) => z !== a && z !== b && a * z !== b), p = prenom();
const [obj, sac, un, verbe, inf] = pick([['billes', 'sacs', 'un sac', 'donne', 'donne-t-'], ['perles', 'sachets', 'un sachet', 'utilise', 'utilise-t-'], ['noisettes', 'bols', 'un bol', 'mange', 'mange-t-']]);
const colonnes = u < 4 ? u : u === 4 ? 2 : 3, F = fig(`${b} ${sac} dessinés côte à côte. Chacun contient ${u} ${obj}.`, range(b).map((k) => {
const X = 98 * (k % 3), Y = 66 * Math.floor(k / 3), L = Math.ceil(u / colonnes);
return rect(X, Y, 88, 56, { c: C.gris, w: 1.8 }) + range(u).map((z) => cercle(X + 44 + 24 * (z % colonnes - (Math.min(colonnes, u - colonnes * Math.floor(z / colonnes)) - 1) / 2), Y + 28 + 24 * (Math.floor(z / colonnes) - (L - 1) / 2), 8, { fond: C.bleu, f: 0.6, w: 1.2 })).join('');
}).join(''));
return exo({
title: 'Des paquets tous pareils', skill: 'Représenter',
statement: `${p.nom} a rangé toutes ses ${obj} dans des ${sac} : il y en a autant dans chacun.${F}${p.il === 'elle' ? 'Elle' : 'Il'} en ${verbe} les $${frac(a, b)}$. **Combien de ${obj} ${inf}${p.il} ?**`, answer: String(a * u),
hint1: 'Le dénominateur dit en combien de parts égales on partage. Combien vois-tu de paquets ?', hint2: `Chaque paquet est $${frac(1, b)}$ des ${obj}. Il en faut $${a}$.`,
solution: `Il y a $${b}$ ${sac} pareils : ${un}, c'est $${frac(1, b)}$ des ${obj}, soit $${u}$ ${obj}.\n\nLes $${frac(a, b)}$, ce sont donc $${a}$ ${sac} : $${a} \\times ${u} = ${a * u}$ ${obj}.\n\nPar le calcul : $${b * u} \\div ${b} \\times ${a} = ${a * u}$.`,
fautes: [{ a: String(u), m: `C'est ce que contient **un** seul paquet, soit $${frac(1, b)}$ des ${obj}. Regarde le numérateur.` }, { a: String(a), m: `C'est un nombre de ${sac}. On demande un nombre de ${obj}.` },
{ a: String(b * u), m: `C'est le nombre total de ${obj}. On en cherche seulement une partie.` }, b - a > 1 && { a: String((b - a) * u), m: `C'est ce ${p.que} garde. Relis la question.` }].filter(Boolean)
});
},
() => {
const forme = rnd(0, 3), tous = (u, v) => { const [g, h] = simple(u, 4), [i, j] = simple(v, 4); return rep(g + i, h + j); };
const [a, c] = cherche(() => [rnd(1, 6), rnd(1, 6)], ([u, v]) => u + v < 9 && u !== v && (u % 4 || v % 4) && (forme ? 2 * u + v !== 4 * v : tous(u, v) !== rep(Math.abs(u - v), 4))), t = a + c, f = (n) => fr(n, 4), n = [t, c, c, c][forme];
const [g, egal] = [[`${f(a)} + ${f(c)} = \\ldots`, `${f(a)} + ${f(c)} = ${f(t)}`], [`${f(a)} + \\ldots = ${f(t)}`, `${f(a)} + ${f(c)} = ${f(t)}`], [`${f(t)} - ${f(a)} = \\ldots`, `${f(t)} - ${f(a)} = ${f(c)}`], [`${f(t)} - \\ldots = ${f(a)}`, `${f(t)} - ${f(c)} = ${f(a)}`]][forme];
const quarts = (z) => `$${f(z)}$, c'est $${z}$ ${pl(z, 'quart')}`;
return exo({
title: 'Demis et quarts de tête', skill: 'Calculer', statement: `Compléter l'égalité :\n\n$$${g}$$\n\n*Écrire un nombre entier, ou une fraction comme 5/7.*`, answer: rep(n, 4),
hint1: 'Compte tout en quarts. Combien de quarts y a-t-il dans un demi ? Et dans une unité ?', hint2: `${quarts(a)}, et ${quarts(forme ? t : c)}.`,
solution: `On compte en quarts : ${quarts(a)}, et ${quarts(forme ? t : c)}.\n\n${forme ? `L'écart est de $${c}$ ${pl(c, 'quart')}` : `En tout, cela fait $${t}$ quarts`}, soit $${f(n)}$.\n\n$$${egal}$$`,
fautes: [!forme && { a: tous(a, c), m: 'Tu as additionné en haut et en bas. Le dénominateur dit la taille des parts : il ne s\'additionne pas.' },
forme && { a: rep(a + t, 4), m: 'Tu as additionné les deux nombres écrits. Remets ta réponse dans l\'égalité : est-elle vraie ?' },
!forme && { a: rep(Math.abs(a - c), 4), m: M_MOINS }, { a: String(n), m: 'As-tu compté des quarts ? Il faut alors écrire aussi le dénominateur.' }].filter(Boolean)
});
}
],
2: [
() => {
const plus = rnd(0, 2) > 0, [a, c, b, k] = cherche(() => { const [m, j] = pick([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2]]); return [rnd(1, m - 1), rnd(1, m * j - 1), m, j]; }, ([u, v, m, j]) => irr(u, m) && v % j > 0 && (plus ? irr(u * j + v, m * j) && u * j !== v && u + v !== Math.abs(u * j - v) && u + v !== u * j : irr(u * j - v, m * j) && u * j !== 2 * v && u !== 2 * v)), D = b * k;
const n = plus ? a * k + c : a * k - c, U = 250;
const F = fig(`Deux bandes de même longueur : 1 unité. La première est partagée en ${b} parts égales, dont ${a} en bleu. La deuxième est partagée en ${D} parts égales, dont ${c} en orange.`,
parts(0, 0, U, suite([a, C.bleu], [b - a, null])) + T(U + 10, 23, '1 unité', { a: 'start', t: 14 }) + parts(0, 50, U, suite([c, C.orange], [D - c, null])) + T(U + 10, 73, '1 unité', { a: 'start', t: 14 }));
return exo({
title: 'Deux bandes pour la même unité', skill: 'Représenter',
statement: `Chaque bande mesure $1$ unité.${F}${plus ? 'On découpe la partie bleue et la partie orange, puis on les met bout à bout. Quelle longueur obtient-on, en unités ?' : 'De combien la partie bleue est-elle plus longue que la partie orange, en unités ?'}${REDUITE}`, answer: rep(n, D),
hint1: 'Quelle fraction de l\'unité est bleue ? Quelle fraction est orange ? Les parts ont-elles la même taille ?', hint2: `La partie bleue mesure $${frac(a, b)}$, la partie orange $${frac(c, D)}$. Écris la première avec le dénominateur $${D}$.`,
solution: `La partie bleue mesure $${frac(a, b)}$ et la partie orange $${frac(c, D)}$.\n\n$${b} \\times ${k} = ${D}$, donc $${frac(a, b)} = ${frac(a * k, D)}$.\n\n$$${frac(a * k, D)} ${plus ? '+' : '-'} ${frac(c, D)} = ${frac(n, D)}$$\n\n${plus ? 'La longueur obtenue' : 'L\'écart'} est $${frac(n, D)}$ d'unité.`,
fautes: [plus && { a: rep(a + c, b + D), m: 'Tu as compté toutes les parts ensemble. Mais elles n\'ont pas la même taille : cherche d\'abord un dénominateur commun.' },
{ a: rep(a, b), m: 'C\'est la partie bleue seule. Relis la question.' }, { a: rep(c, D), m: 'C\'est la partie orange seule. Relis la question.' },
(plus || a > c) && { a: rep(plus ? a + c : a - c, D), m: 'Tu as compté les parts bleues comme si elles avaient la taille des parts orange. Compare leurs longueurs sur la figure.' },
!plus && { a: rep(a * k + c, D), m: 'C\'est la longueur des deux parties bout à bout. Ici, on demande un écart.' }, plus && a * k !== c && { a: rep(Math.abs(a * k - c), D), m: 'C\'est l\'écart entre les deux parties. Ici, on les met bout à bout.' }, { a: String(n), m: M_NUM }].filter(Boolean)
});
},
() => {
const reste = rnd(0, 1) === 1, [a, b] = pick([[2, 5], [3, 5], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [4, 9], [5, 9], [3, 10], [7, 10]].concat(reste ? [[2, 7]] : [[2, 3], [3, 4], [4, 5], [5, 6]]));
const n = reste ? b - a : a, x = reste ? a : b - a, N = a * b * rnd(Math.ceil(60 / (a * b)), Math.floor(180 / (a * b))), f = `$${frac(a, b)}$`, p = prenom();
const [debut, pris, libre] = pick([[`Un roman compte $${N}$ pages. ${p.nom} en a lu les ${f}.`, 'le nombre de pages **lues**', 'le nombre de pages qui **restent à lire**'],
[`Une étape à vélo mesure $${N}$ km. ${p.nom} en a parcouru les ${f}.`, 'la distance **parcourue**, en kilomètres', 'la distance qui **reste à parcourir**, en kilomètres'],
[`Une salle de spectacle compte $${N}$ places. Les ${f} sont occupées.`, 'le nombre de places **occupées**', 'le nombre de places **libres**'],
[`Un ruban mesure $${N}$ cm. ${p.nom} en utilise les ${f}.`, 'la longueur **utilisée**, en centimètres', 'la longueur qui **reste**, en centimètres']]);
const cal = (d, m) => `$(${N} \\div ${d}) \\times ${m}$`;
return qcm({
title: 'Le bon calcul pour une fraction d\'une quantité', skill: 'Modéliser', statement: `${debut}\n\nQuel calcul donne ${reste ? libre : pris} ?`, bon: cal(b, n),
faux: melange([[cal(a, b), `Ce calcul partage en $${a}$ parts, puis en prend $${b}$. Quel nombre de la fraction dit en combien de parts on partage ?`], [cal(b, x), 'Le partage est bon. Mais combien de parts faut-il prendre ? Relis la question.'],
[`$${N} \\div ${a}$`, `Ce calcul partage en $${a}$ parts égales. Quel nombre de la fraction dit en combien de parts on partage ?`]]),
hint1: 'En combien de parts égales partage-t-on le tout ? Combien de ces parts faut-il prendre ?', hint2: `On partage en $${b}$ parts.${reste ? ` On en a déjà pris $${a}$.` : ' Le numérateur dit combien on en prend.'}`,
solution: `Le dénominateur est $${b}$ : on partage en $${b}$ parts égales, et une part vaut $${N} \\div ${b} = ${N / b}$.\n\n${reste ? `On en a pris $${a}$ : il en reste $${b} - ${a} = ${n}$.` : `Le numérateur est $${a}$ : on prend $${a}$ parts.`} Le calcul est donc ${cal(b, n)}, et il donne $${N / b * n}$.`
});
},
() => {
const moitie = () => { const d = pick([6, 8, 10, 12, 14]), x = cherche(() => rnd(1, d - 1), (z) => irr(z, d) && 2 * z !== d), v = 2 * x > d;
return { t: `$${frac(x, d)} + ${frac(1, 2)}$`, v, p: `$${frac(x, d)}$ est plus ${v ? 'grand' : 'petit'} que $${frac(1, 2)}$. Avec un demi de plus, on ${v ? 'dépasse' : 'n\'atteint pas'} $1$.` }; };
const presque = () => { const [d, e] = pick([[4, 8], [8, 4], [3, 6], [6, 3], [3, 9], [9, 3], [5, 10], [10, 5], [4, 12], [12, 4], [6, 12], [12, 6]]), v = e < d;
return { t: `$${frac(d - 1, d)} + ${frac(1, e)}$`, v, p: `Il manque $${frac(1, d)}$ à $${frac(d - 1, d)}$ pour faire $1$. Or $${frac(1, e)}$ est plus ${v ? 'grand' : 'petit'} que $${frac(1, d)}$.` }; };
const deux = () => { const v = rnd(0, 1) === 1, [d, k] = pick([[3, 3], [5, 2], [7, 2], [5, 3]]), e = d * k, sup = (m) => cherche(() => rnd(1, m - 1), (z) => irr(z, m) && (v ? 2 * z > m && z < m - 1 + (m === 3) : 2 * z < m)), [x, y] = [sup(d), sup(e)];
return { t: `$${frac(x, d)} + ${frac(y, e)}$`, v, p: `Les deux fractions sont plus ${v ? 'grandes' : 'petites'} que $${frac(1, 2)}$ : leur somme est plus ${v ? 'grande' : 'petite'} que $1$.` }; };
const l = cherche(() => melange([moitie(), moitie(), presque(), rnd(0, 1) ? presque() : deux(), deux()]).slice(0, 4), (z) => new Set(z.map((y) => y.t)).size === 4 && z.some((y) => y.v) && z.some((y) => !y.v));
return multi({
titre: 'Plus ou moins qu\'une unité ?', competence: 'Raisonner', sujet: 'On peut répondre **sans calculer** les sommes : on compare chaque fraction à un demi, ou on cherche ce qui lui manque pour faire $1$.',
question: 'Quelles sommes sont plus grandes que $1$ ?', propositions: l, indice: 'Deux demis font $1$. Chaque fraction est-elle plus petite ou plus grande qu\'un demi ?', indice2: 'Si une fraction est tout près de $1$, cherche ce qui lui manque. L\'autre fraction est-elle assez grande pour le compléter ?'
});
}
],
3: [
() => {
const [un, deux, verbe, fin, unite] = pick([
['Pour faire une pâte à crêpes, il faut $#$ L de lait.', 'prépare $@$ pâtes', 'une seule pâte', 'de lait', 'litres'],
['Pour repeindre une porte, il faut $#$ L de peinture.', 'repeint $@$ portes', 'une seule porte', 'de peinture', 'litres'],
['Pour coudre un coussin, il faut $#$ m de tissu.', 'coud $@$ coussins', 'un seul coussin', 'de tissu', 'mètres']]);
const [a, b, k, n] = cherche(() => [rnd(1, 7), pick([3, 4, 5, 8]), rnd(2, 6), rnd(2, 6)], ([x, y, z, t]) => { const q = t * y - x * z; return x < y && irr(x, y) && x / y > 0.3 && irr(q, y) && q > 0 && q < 2 * y && x * z > y && ![x * z, Math.abs(t - x * z), x].includes(q) && z !== t && x * z !== t * y - x && x * z !== t; }), r = n * b - a * k, p = prenom(), sym = unite === 'litres' ? 'L' : 'm';
return exo({
title: 'Y en aura-t-il assez ?', skill: 'Résoudre', statement: `${un.replace('#', () => frac(a, b))}\n\n${p.nom} a $${n}$ ${sym} ${fin} et ${deux.replace('@', () => k)}. Combien de ${unite} restera-t-il à la fin ?${REDUITE}`,
answer: rep(r, b), hint1: 'Commence par calculer la quantité utilisée en tout.', hint2: `On utilise $${k} \\times ${frac(a, b)} = ${frac(k * a, b)}$. Écris ensuite $${n}$ avec le dénominateur $${b}$.`,
solution: `Quantité utilisée : $${k} \\times ${frac(a, b)} = ${frac(k * a, b)}$ ${sym}.\n\nQuantité de départ : $${n} = ${frac(n * b, b)}$.\n\n$$${frac(n * b, b)} - ${frac(k * a, b)} = ${frac(r, b)}$$\n\nIl y en a assez : il restera $${frac(r, b)}$ ${sym} ${fin}.`,
fautes: [{ a: rep(k * a, b), m: 'C\'est la quantité utilisée. On demande ce qui reste.' }, { a: rep(n * b - a, b), m: `C'est ce qui resterait après ${verbe}. Combien y en a-t-il ici ?` },
{ a: rep(Math.abs(n - k * a), b), m: `Tu as calculé avec $${n}$ comme si c'était un numérateur. Écris d'abord $${n}$ avec le dénominateur $${b}$.` }, { a: String(r), m: M_NUM }]
});
},
() => {
const faux = rnd(1, 4), [a, b] = pick([[5, 7], [5, 8], [7, 10], [7, 9]].concat(faux === 1 ? [] : [[3, 5], [4, 7], [5, 9]])), N = a * b * rnd(Math.ceil(50 / (a * b)), Math.floor(180 / (a * b))), p = prenom();
const r = b - a, r1 = faux === 1 ? a - 1 : r, u = faux === 2 ? N / a : N / b, m = faux === 3 ? a : r1, R = m * u, S = faux === 4 ? N - u : N - R;
const [avait, reste, pris] = pick([[`${p.nom} avait $${N}$ €. ${p.il === 'elle' ? 'Elle' : 'Il'} en a dépensé les $${frac(a, b)}$.`, 'Argent qui reste', 'Argent dépensé'], [`Une cuve contenait $${N}$ L d'eau. On en a utilisé les $${frac(a, b)}$.`, 'Eau qui reste', 'Eau utilisée'], [`Un trajet mesure $${N}$ km. On en a parcouru les $${frac(a, b)}$.`, 'Distance qui reste', 'Distance parcourue']]);
const L = [`Fraction qui reste : $1 - ${frac(a, b)} = ${frac(r1, b)}$`, `Une part : $${N} \\div ${faux === 2 ? a : b} = ${u}$`, `${reste} : $${m} \\times ${u} = ${R}$`, `${pris} : $${N} - ${faux === 4 ? u : R} = ${S}$`];
const P = [`Le tout vaut $1 = ${frac(b, b)}$. Il reste donc $${frac(b, b)} - ${frac(a, b)} = ${frac(r, b)}$ : on n'enlève pas $1$ au numérateur.`, `On partage en $${b}$ parts égales, comme le dit le dénominateur : une part vaut $${N} \\div ${b} = ${N / b}$.`,
`Il reste $${frac(r, b)}$ : on prend donc $${r}$ ${pl(r, 'part')}, et non $${a}$. Cela fait $${r} \\times ${u} = ${r * u}$.`, `Pour trouver ce qui a été pris, on enlève **tout** ce qui reste, et pas une seule part : $${N} - ${R} = ${N - R}$.`][faux - 1];
const neutre = 'Refais cette étape toi-même, à partir de l\'énoncé et des étapes qui la précèdent. Trouves-tu la même chose ?';
return exo({
title: 'La première étape fausse', skill: 'Raisonner', statement: `${avait} Voici le travail d'un élève, avec une erreur.\n\n${L.map((t, i) => `**Étape ${i + 1}.** ${t}.`).join('\n\n')}\n\nQuelle est la **première** étape fausse ?\n\n*Écrire seulement son numéro.*`, answer: String(faux),
hint1: 'Vérifie les étapes dans l\'ordre. Demande-toi d\'abord ce que chaque calcul cherche.', hint2: 'Le dénominateur dit en combien de parts on partage. Le numérateur dit combien de parts on prend.',
solution: `La première étape fausse est l'étape $${faux}$.\n\n${P}\n\nOn trouve finalement : reste $${r * N / b}$, partie prise $${a * N / b}$.`, fautes: ['1', '2', '3', '4'].filter((z) => z !== String(faux)).map((z) => ({ a: z, m: neutre }))
});
},
() => {
const [A, B, P] = pick([['Gare', 'Musée', 'Parc'], ['Maison', 'École', 'Stade'], ['Port', 'Phare', 'Plage'], ['Refuge', 'Lac', 'Pont']]);
const haut = (p, c, e) => { const t = (p * p - c * c + e * e) / (2 * e); return [t, Math.sqrt(Math.max(0, p * p - t * t))]; };
const [p, c, e, D] = cherche(() => { const m = pick([4, 6, 8, 10, 12]); return [rnd(1, 2 * m), rnd(1, 2 * m), rnd(2, 2 * m), m]; }, ([x, y, z, m]) => {
const [t, h] = haut(x, y, z), dd = [x, y, z].map((n) => den(n, m));
return x + y > z && x !== y && t > 0.12 * z && t < 0.88 * z && h > 0.28 * z && h < 0.62 * z && irr(x + y - z, m) && dd.every((n) => n > 1) && Math.min(...dd) < m && Math.max(...dd) === m && enChaine(dd) && ![x, y, z].includes(x + y - z) && 2 * z > m;
}), n = p + c - e, k = 236 / e, [t, h] = haut(p, c, e), MA = [0, 0], MB = [236, 0], MP = [t * k, -h * k], km = (z) => `${court(z, D)} km`, f = (z) => `$${fr(z, D)}$`;
const F = fig(`Plan de trois chemins. De ${A} à ${P} : ${km(p)}. De ${P} à ${B} : ${km(c)}. De ${A} à ${B}, tout droit : ${km(e)}.`,
polygone([MA, MB, MP], { w: 2.5 }) + [MA, MB, MP].map((z) => point(z, C.bleu)).join('') + T(0, 24, A, { g: 700 }) + T(236, 24, B, { g: 700 }) + T(MP[0], MP[1] - 12, P, { g: 700 }) + T(118, 20, km(e), { t: 14 }) + cote(MA, MP, km(p), MB) + cote(MP, MB, km(c), MA));
return exo({
title: 'Le détour', skill: 'Résoudre', statement: `Sur ce plan, on peut aller de « ${A} » à « ${B} » tout droit, ou en passant par « ${P} ».${F}De combien de kilomètres le chemin qui passe par « ${P} » est-il **plus long** ?${REDUITE}`, answer: rep(n, D),
hint1: `Calcule d'abord la longueur du chemin qui passe par « ${P} ».`, hint2: `Écris les trois longueurs avec le dénominateur $${D}$.`,
solution: `On écrit les trois longueurs avec le dénominateur $${D}$ : $${frac(p, D)}$, $${frac(c, D)}$ et $${frac(e, D)}$.\n\nEn passant par « ${P} » :\n$$${frac(p, D)} + ${frac(c, D)} = ${frac(p + c, D)}$$\nÉcart avec le chemin direct :\n$$${frac(p + c, D)} - ${frac(e, D)} = ${frac(n, D)}$$\n\nLe détour ajoute $${frac(n, D)}$ km.`,
fautes: [{ a: rep(p + c, D), m: `C'est la longueur du chemin qui passe par « ${P} ». On demande l'écart avec le chemin direct.` }, { a: rep(e, D), m: 'C\'est la longueur du chemin direct. On demande un écart.' }, { a: rep(p + c + e, D), m: 'Tu as additionné les trois longueurs. On compare ici deux chemins différents.' },
c > e && { a: rep(c - e, D), m: `Tu as oublié le morceau entre « ${A} » et « ${P} ».` }, p > e && { a: rep(p - e, D), m: `Tu as oublié le morceau entre « ${P} » et « ${B} ».` }, { a: String(n), m: M_NUM }].filter(Boolean)
});
}
],
4: [
() => {
const [a, x, c, D] = cherche(() => { const m = pick([4, 6, 8, 9, 10, 12]); return [rnd(1, m), rnd(1, m), rnd(1, m), m]; }, (z) => { const [u, v, w, D] = z, dd = [u, w, u + 2 * v + w].map((n) => den(n, D)); return irr(v, D) && u !== w && v !== u && v !== w && u !== 2 * v && w !== 2 * v && 2 * v !== u + w && u !== v + w && w !== v + u && v !== u + w && enChaine(dd) && Math.max(...dd) < 13 && dd.filter((n) => n > 1).length > 1; });
const t = a + 2 * x + c, f = (n) => `$${fr(n, D)}$`, boite = (X, Y, s, on) => rect(X, Y, 92, 42, { fond: on ? C.orange : undefined, f: 0.3, w: 1.8 }) + (s ? T(X + 46, Y + 27, s, { t: 17 }) : '');
const F = fig(`Pyramide de six cases sur trois lignes. En haut : ${court(t, D)}. Au milieu : deux cases vides. En bas, de gauche à droite : ${court(a, D)}, une case marquée d'un point d'interrogation, ${court(c, D)}.`,
boite(92, 0, court(t, D)) + boite(46, 42) + boite(138, 42) + boite(0, 84, court(a, D)) + boite(92, 84, '?', true) + boite(184, 84, court(c, D)));
return exo({
title: 'Défi : la case du bas d\'une pyramide', skill: 'Raisonner', statement: `Dans cette pyramide, chaque case est égale à la **somme** des deux cases placées juste en dessous.${F}Quel nombre se cache sous le point d'interrogation ?${REDUITE}`, answer: rep(x, D),
hint1: 'Remplis les deux cases du milieu avec des mots : « gauche plus caché » et « caché plus droite ». Que contient alors le sommet ?', hint2: `Le sommet contient ${f(a)}, ${f(c)} et **deux fois** le nombre caché. Écris tout avec le dénominateur $${D}$.`,
solution: `Au milieu, on a « ${f(a)} plus le nombre caché » et « le nombre caché plus ${f(c)} ». Le sommet contient donc **deux fois** le nombre caché.\n\nOn enlève les deux cases connues du bas :\n$$${frac(t, D)} - ${frac(a, D)} - ${frac(c, D)} = ${frac(2 * x, D)}$$\nC'est le double du nombre caché, qui vaut donc $${frac(x, D)}$.\n\nOn vérifie au milieu : $${frac(a + x, D)}$ et $${frac(x + c, D)}$, dont la somme est bien $${frac(t, D)}$.`,
fautes: [{ a: rep(2 * x, D), m: 'Tu as enlevé du sommet les deux cases connues du bas. Mais combien de fois la case cachée sert-elle pour arriver au sommet ?' }, { a: rep(a + x, D), m: 'C\'est une case de la ligne du milieu. On cherche celle du bas.' }, { a: rep(x + c, D), m: 'C\'est une case de la ligne du milieu. On cherche celle du bas.' },
{ a: rep(Math.abs(t - a), D), m: 'Tu as enlevé seulement la case de gauche au sommet. Que contient encore ce résultat ?' }, { a: rep(Math.abs(t - c), D), m: 'Tu as enlevé seulement la case de droite au sommet. Que contient encore ce résultat ?' }, { a: rep(a + c, D), m: 'Tu as additionné les deux cases connues du bas. Il faut aussi se servir du sommet.' }]
});
},
() => {
const [a, c, b, D] = cherche(() => { const [m, j] = pick([[2, 4], [2, 5], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2]]); return [rnd(1, m - 1), rnd(1, m * j - 1), m, m * j]; }, ([x, y, m, n]) => irr(x, m) && irr(y, n) && n - x * n / m - y > 1 && 2 * (x * n / m + y) !== n && (n < 10 || y > 1)), k = D / b, r = D - a * k - c, s = a * k + c;
const u = cherche(() => rnd(2, 12), (z) => z !== r && z * D < 130), [lieu, qui, x, y, z] = pick([['Dans un centre de loisirs', 'enfants', 'la piscine', 'le vélo', 'la peinture'], ['Pour une sortie', 'élèves', 'le musée', 'la forêt', 'le zoo'], ['Pendant un stage', 'jeunes', 'la voile', 'l\'escalade', 'le tir à l\'arc']]);
const F = bande([{ v: a * k, t: court(a, b), c: C.bleu }, { v: c, t: court(c, D), c: C.orange }, { v: r, t: String(r * u), c: C.vert }], { total: `tous les ${qui} : ?`, dit: `Bande qui représente tous les ${qui}. Elle est découpée en trois parties : ${court(a, b)} de la bande, puis ${court(c, D)} de la bande, puis une partie qui vaut ${r * u} ${qui}.` });
const dq = qui === 'jeunes' ? 'de jeunes' : `d'${qui}`, les = (n, d) => (n > 1 ? `les $${frac(n, d)}$` : `$${frac(n, d)}$`);
return exo({
title: 'Défi : combien sont-ils en tout ?', skill: 'Résoudre', statement: `${lieu}, chacun choisit une seule activité. ${a > 1 ? `L${les(a, b).slice(1)}` : les(a, b)} des ${qui} ${a > 1 ? 'choisissent' : 'choisit'} ${x}, et ${les(c, D)} ${y}. Les $${r * u}$ autres ${qui} choisissent ${z}.${F}Combien y a-t-il ${dq} en tout ?`, answer: String(D * u),
hint1: 'Quelle fraction du groupe les « autres » représentent-ils ?', hint2: `$${frac(a, b)} + ${frac(c, D)} = ${frac(s, D)}$. Que reste-t-il pour faire $1$ ?`,
solution: `Les deux premières activités réunissent $${frac(a * k, D)} + ${frac(c, D)} = ${frac(s, D)}$ du groupe.\n\nIl reste $${frac(D, D)} - ${frac(s, D)} = ${frac(r, D)}$ du groupe : ce sont les $${r * u}$ autres ${qui}.\n\n$${r}$ parts font $${r * u}$ ${qui}, donc une part fait $${r * u} \\div ${r} = ${u}$ ${qui}. En tout : $${D} \\times ${u} = ${D * u}$ ${qui}.`,
fautes: [{ a: String(u), m: `C'est la valeur d'**une** part, soit $${frac(1, D)}$ du groupe. Combien y a-t-il de parts en tout ?` }, { a: String(s * u), m: `C'est le nombre ${dq} qui ont choisi les deux premières activités. On demande le total.` },
{ a: String(r * u * D), m: `Tu as multiplié $${r * u}$ par $${D}$. Mais les autres ${qui} forment plusieurs parts, pas une seule.` }, { a: String(r * u), m: `C'est le nombre ${dq} de la dernière activité. On demande le total.` }]
});
},
() => {
const [D, l] = cherche(() => { const m = pick([8, 9, 10, 12]); return [m, tire(range(m - 1).map((k) => k + 1), 5)]; }, ([m, z]) => enChaine(z.map((n) => den(n, m))) && cibles(z, m).length > 0), S = somme(l), x = pick(cibles(l, D)), t = S - x, f = (n) => `$${fr(n, D)}$`;
return exo({
title: 'Défi : la carte de trop', skill: 'Raisonner', statement: `Voici cinq cartes :\n\n$$${l.map((n) => fr(n, D)).join(' \\qquad ')}$$\n\nOn en retire **une**. La somme des quatre autres est alors égale à ${f(t)}. Quelle carte a-t-on retirée ?`, answer: rep(x, D),
hint1: 'Faut-il essayer les cinq possibilités ? Pense à la somme de **toutes** les cartes.', hint2: `Écris les cinq cartes avec le dénominateur $${D}$, puis additionne-les.`,
solution: `On écrit les cartes avec le dénominateur $${D}$. Les numérateurs sont ${l.slice(0, 4).map((n) => `$${n}$`).join(', ')} et $${l[4]}$.\n\nLa somme des cinq cartes est $${frac(S, D)}$, et on veut ${t % D && den(t, D) === D ? f(t) : `${f(t)}, c'est-à-dire $${frac(t, D)}$`}.\n\n$$${frac(S, D)} - ${frac(t, D)} = ${frac(x, D)}$$\n\nLa carte retirée est ${f(x)}.`,
fautes: [...l.filter((n) => n !== x).map((n) => ({ a: rep(n, D), m: 'Additionne les quatre cartes qui restent sans celle-ci. Trouves-tu la somme annoncée ?' })), { a: rep(S, D), m: 'C\'est la somme des cinq cartes. Compare-la à la somme annoncée.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N7"] = "19e2f1";
