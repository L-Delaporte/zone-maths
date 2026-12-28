// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const RANGS6 = [
{ p: 3, nom: 'milliers' }, { p: 2, nom: 'centaines' }, { p: 1, nom: 'dizaines' }, { p: 0, nom: 'unités' },
{ p: -1, nom: 'dixièmes' }, { p: -2, nom: 'centièmes' }, { p: -3, nom: 'millièmes' }
];
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N1';
const sk = 'Chercher';
if (t === 1) {
const sub = this.randChoice(['chiffre', 'decomposition', 'frac_dec']);
if (sub === 'chiffre') {
const digits = [this.randInt(1, 9)];
for (let i = 0; i < 5; i++) digits.push(this.randInt(0, 9));
digits.push(this.randInt(1, 9));
const m = parseInt(digits.join(''), 10);
const r = this.randChoice(RANGS6);
const d = digits[3 - r.p];
return this._6A_q(id, t, sk, {
title: 'Valeur d\'un chiffre selon son rang',
statement: `On considère le nombre $${this._6tex(m / 1000)}$.\n**Quel est le chiffre des ${r.nom} ?**`,
type: 'exact', answer: String(d), placeholder: PH_INT,
hint1: 'Repère la virgule : le chiffre des unités est juste à sa gauche, celui des dixièmes juste à sa droite.',
hint2: 'À gauche de la virgule : unités, dizaines, centaines, milliers… À droite : dixièmes, centièmes, millièmes.',
solution: `Dans $${this._6tex(m / 1000)}$, le chiffre des ${r.nom} est **${d}**.`,
_v: { k: '6N1.chiffre', m, p: r.p }
});
}
if (sub === 'decomposition') {
const powers = this.shuffle([2, 1, 0, -1, -2, -3]).slice(0, this.randInt(3, 4)).sort((a, b) => b - a);
const terms = powers.map(p => [this.randInt(1, 9), p]);
const texP = p => (p >= 0 ? this._6tex(Math.pow(10, p)) : `\\frac{1}{${this._6tex(Math.pow(10, -p))}}`);
const expr = terms.map(([c, p]) => `${c} \\times ${texP(p)}`).join(' + ');
const val = terms.reduce((s, [c, p]) => s + c * Math.pow(10, p + 3), 0) / 1000;
return this._6A_q(id, t, sk, {
title: 'Décomposition d\'un nombre décimal',
statement: `Donner l'écriture décimale du nombre :\n$$${expr}$$`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Chaque produit donne la valeur d\'un chiffre placé au bon rang.',
hint2: '$\\frac{1}{10}$ correspond au rang des dixièmes, $\\frac{1}{100}$ aux centièmes, $\\frac{1}{1\\,000}$ aux millièmes. Les rangs absents valent 0.',
solution: `On place chaque chiffre à son rang (les rangs absents valent 0) :\n$$${expr} = ${this._6tex(val)}$$`,
_v: { k: '6N1.decomp', terms }
});
}
const d = this.randChoice([10, 100, 1000]);
let n = this.randInt(1, 99999);
if (n % 10 === 0) n += this.randInt(1, 9);
const val = this._6r(n / d);
return this._6A_q(id, t, sk, {
title: 'Fraction décimale et écriture à virgule',
statement: `Donner l'écriture décimale (à virgule) de la fraction décimale :\n$$\\frac{${this._6tex(n)}}{${this._6tex(d)}}$$`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `Diviser par $${this._6tex(d)}$ revient à « décaler » les chiffres de ${String(d).length - 1} rang${String(d).length > 2 ? 's' : ''} vers la droite.`,
hint2: `Le dernier chiffre du numérateur doit se retrouver au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}.`,
solution: `Diviser par $${this._6tex(d)}$ rend chaque chiffre $${this._6tex(d)}$ fois plus petit : le chiffre des unités de $${this._6tex(n)}$ passe au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}.\n$$\\frac{${this._6tex(n)}}{${this._6tex(d)}} = ${this._6tex(val)}$$`,
_v: { k: '6N1.fracdec', n, d }
});
}
if (t === 2) {
const sub = this.randChoice(['total', 'pct', 'grand', 'dec_frac']);
if (sub === 'total') {
const m = this.randInt(1001, 99999);
const u = this.randChoice([{ nom: 'dixièmes', q: 10 }, { nom: 'centièmes', q: 1 }, { nom: 'unités', q: 100 }, { nom: 'dizaines', q: 1000 }]);
const ans = Math.floor(m / u.q);
return this._6A_q(id, t, sk, {
title: 'Nombre total d\'unités d\'un rang',
statement: `Combien y a-t-il ${this._6D1de(u.nom)} **en tout** dans le nombre $${this._6tex(m / 100)}$ ?\n*(On compte uniquement les ${u.nom} ${u.q >= 100 ? 'entières' : 'entiers'}.)*`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Ne pas confondre « le chiffre des ${u.nom} » et « le nombre ${u.nom === 'unités' ? "d'" : 'de '}${u.nom} ».`,
hint2: `On lit tous les chiffres situés à gauche du rang des ${u.nom}, ce rang compris.`,
solution: `On garde les chiffres jusqu'au rang des ${u.nom} inclus : $${this._6tex(m / 100)}$ contient **${ans}** ${u.nom}.`,
_v: { k: '6N1.total', m, q: u.q }
});
}
if (sub === 'pct') {
const p = this.randInt(1, 199, [100]);
if (Math.random() < 0.5) {
return this._6A_q(id, t, sk, {
title: 'Pourcentage et écriture décimale',
statement: `Écrire $${p}\\,\\%$ sous la forme d'un nombre décimal.`,
type: 'exact', answer: this._6ans(p / 100), placeholder: PH_DEC,
hint1: `$${p}\\,\\%$ signifie « ${p} pour 100 », c'est-à-dire $\\frac{${p}}{100}$.`,
hint2: 'Diviser par 100 : le chiffre des unités passe au rang des centièmes.',
solution: `Un pourcentage est une fraction de dénominateur 100 :\n$$${p}\\,\\% = \\frac{${p}}{100} = ${this._6tex(p / 100)}$$\nDiviser par 100 décale les chiffres de deux rangs vers la droite.`,
_v: { k: '6N1.pct', p, dir: 'to_dec' }
});
}
return this._6A_q(id, t, sk, {
title: 'Écriture décimale et pourcentage',
statement: `Écrire $${this._6tex(p / 100)}$ sous la forme d'un pourcentage.\n*(Donner seulement le nombre placé devant le symbole %.)*`,
type: 'exact', answer: String(p), placeholder: PH_INT,
hint1: 'Écris le nombre sous la forme d\'une fraction de dénominateur 100.',
hint2: `$${this._6tex(p / 100)} = \\frac{\\dots}{100}$.`,
solution: `Le dernier chiffre de $${this._6tex(p / 100)}$ est au rang des centièmes, donc :\n$$${this._6tex(p / 100)} = \\frac{${p}}{100} = ${p}\\,\\%$$\nLe nombre cherché est **${p}**.`,
_v: { k: '6N1.pct', p, dir: 'to_pct' }
});
}
if (sub === 'grand') {
const a = this.randInt(1, 9);
const b = Math.random() < 0.2 ? 0 : this.randInt(1, 999);
const c = Math.random() < 0.2 ? 0 : this.randInt(1, 999);
const d = Math.random() < 0.3 ? 0 : this.randInt(1, 999);
const n = a * 1e9 + b * 1e6 + c * 1e3 + d;
const parts = [`$${a}$ milliard${a > 1 ? 's' : ''}`];
if (b) parts.push(`$${b}$ million${b > 1 ? 's' : ''}`);
if (c) parts.push(`$${c}$ mille`);
if (d) parts.push(`$${d}$ unité${d > 1 ? 's' : ''}`);
return this._6A_q(id, t, sk, {
title: 'Écrire un grand nombre en chiffres',
statement: `Écrire en chiffres le nombre :\n**${parts.join(' ')}**\n*(Saisir le nombre sans espace.)*`,
type: 'exact', answer: String(n), placeholder: 'Ex : 2005000000',
hint1: 'Un milliard s\'écrit avec 9 zéros, un million avec 6 zéros, mille avec 3 zéros.',
hint2: 'Remplis les classes de trois chiffres : milliards | millions | milliers | unités, en complétant par des zéros.',
solution: `Classe par classe (milliards | millions | milliers | unités) :\n$$${this._6tex(n)}$$`,
_v: { k: '6N1.grand', a, b, c, d }
});
}
const d = this.randChoice([100, 1000]);
let n = this.randInt(d + 1, 9 * d);
if (n % 10 === 0) n += 1;
const f = (num, den) => `$\\frac{${this._6tex(num)}}{${this._6tex(den)}}$`;
const correct = f(n, d);
const q = this._6A_q(id, t, sk, {
title: 'Écrire un décimal sous forme de fraction décimale',
statement: `Quelle fraction décimale est égale à $${this._6tex(n / d)}$ ?`,
hint1: 'Compte le nombre de chiffres après la virgule : il donne le nombre de zéros du dénominateur.',
hint2: `Le dernier chiffre est au rang des ${d === 100 ? 'centièmes' : 'millièmes'}.`,
solution: `$${this._6tex(n / d)}$ a ${d === 100 ? 'deux' : 'trois'} chiffres après la virgule, donc $${this._6tex(n / d)} = \\frac{${this._6tex(n)}}{${this._6tex(d)}}$.`,
_v: { k: '6N1.decfrac', n, d }
});
return this._6mcq(q, correct, [f(n, d * 10), f(n, d / 10), f(Math.floor(n / d), n % d)]);
}
if (t === 3) {
const sub = this.randChoice(['mixte', 'frac_mixte', 'ecriture', 'pct_frac', 'numeration']);
if (sub === 'mixte') {
const b = this.randInt(2, 12), a = this.randInt(1, b - 1), e = this.randInt(1, 9);
return this._6A_q(id, t, sk, {
title: 'Nombre mixte et fraction',
statement: `Compléter l'égalité :\n$$${e} + \\frac{${a}}{${b}} = \\frac{\\dots}{${b}}$$\nQuel est le numérateur manquant ?`,
type: 'exact', answer: String(e * b + a), placeholder: PH_INT,
hint1: `Écris d'abord $${e}$ sous la forme d'une fraction de dénominateur $${b}$.`,
hint2: `Une unité s'écrit $\\frac{${b}}{${b}}$ : chaque unité apporte donc $${b}$ parts au numérateur.`,
solution: `$$${e} + \\frac{${a}}{${b}} = \\frac{${e * b}}{${b}} + \\frac{${a}}{${b}} = \\frac{${e * b + a}}{${b}}$$`,
_v: { k: '6N1.mixte', e, a, b }
});
}
if (sub === 'frac_mixte') {
const b = this.randInt(2, 10), e = this.randInt(1, 9), r = this.randInt(1, b - 1);
const n = e * b + r;
const ask = this.randChoice(['e', 'r']);
return this._6A_q(id, t, sk, {
title: 'Écrire une fraction sous forme de nombre mixte',
statement: `On écrit $\\frac{${n}}{${b}}$ sous la forme $e + \\frac{r}{${b}}$ avec $e$ entier et $r < ${b}$.\n**Que vaut ${ask === 'e' ? 'la partie entière $e$' : 'le numérateur $r$'} ?**`,
type: 'exact', answer: String(ask === 'e' ? e : r), placeholder: PH_INT,
hint1: `Cherche combien de fois $${b}$ « rentre » dans $${n}$ : c'est la division euclidienne de $${n}$ par $${b}$.`,
hint2: `Dans la division euclidienne de $${n}$ par $${b}$, le quotient donne la partie entière $e$ et le reste donne le numérateur $r$.`,
solution: `**Étape 1 :** division euclidienne de $${n}$ par $${b}$ : $${n} = ${b} \\times ${e} + ${r}$ avec $${r} < ${b}$.\n**Étape 2 :** donc $\\frac{${n}}{${b}} = \\frac{${b} \\times ${e}}{${b}} + \\frac{${r}}{${b}} = ${e} + \\frac{${r}}{${b}}$.\nAinsi ${ask === 'e' ? `**$e = ${e}$**` : `**$r = ${r}$**`}.`,
_v: { k: '6N1.fracmixte', n, b, ask }
});
}
if (sub === 'ecriture') {
const u = this.randInt(1, 99), d1 = this.randInt(1, 9);
const d2 = this.randInt(1, 9, [d1]);
const val = (u * 100 + d1 * 10 + d2) / 100;
const correct = `$${u} + \\frac{${d1}}{10} + \\frac{${d2}}{100}$`;
const q = this._6A_q(id, t, sk, {
title: 'Différentes écritures d\'un nombre décimal',
statement: `Quelle écriture est égale à $${this._6tex(val)}$ ?`,
hint1: 'Le premier chiffre après la virgule est celui des dixièmes, le deuxième celui des centièmes.',
hint2: 'Un dixième s\'écrit $\\frac{1}{10}$ et un centième s\'écrit $\\frac{1}{100}$.',
solution: `$${this._6tex(val)} = ${u} + \\frac{${d1}}{10} + \\frac{${d2}}{100}$ : ${d1} dixième${d1 > 1 ? 's' : ''} et ${d2} centième${d2 > 1 ? 's' : ''}.`,
_v: { k: '6N1.ecriture', u, d1, d2 }
});
return this._6mcq(q, correct, [
`$${u} + \\frac{${d2}}{10} + \\frac{${d1}}{100}$`,
`$\\frac{${this._6tex(u * 100 + d1 * 10 + d2)}}{10}$`,
`$${u} + \\frac{${d1 * 10 + d2}}{10}$`
]);
}
if (sub === 'pct_frac') {
const b = this.randChoice([2, 4, 5, 10, 20, 25, 50]);
const a = this.randInt(1, b - 1);
const p = a * 100 / b;
return this._6A_q(id, t, sk, {
title: 'Fraction et pourcentage',
statement: `Écrire $\\frac{${a}}{${b}}$ sous la forme d'un pourcentage.\n*(Donner seulement le nombre placé devant le symbole %.)*`,
type: 'exact', answer: String(p), placeholder: PH_INT,
hint1: 'Cherche une fraction égale de dénominateur 100.',
hint2: 'Un pourcentage est une fraction de dénominateur 100 ; on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre.',
solution: `$$\\frac{${a}}{${b}} = \\frac{${a} \\times ${100 / b}}{${b} \\times ${100 / b}} = \\frac{${p}}{100} = ${p}\\,\\%$$`,
_v: { k: '6N1.pctfrac', a, b }
});
}
const x = Math.random() < 0.5 ? this.randInt(21, 999, [100]) / 10 : this.randInt(201, 999) / 100;
const u = this.randChoice([...(Number.isInteger(Math.round(x * 100) / 10) ? [{ nom: 'dizaines', un: 'Une dizaine', m: 10 }] : []), { nom: 'centaines', un: 'Une centaine', m: 100 }, { nom: 'milliers', un: 'Un millier', m: 1000 }]);
const ans = this._6r(x * u.m);
return this._6A_q(id, t, sk, {
title: 'Changer d\'unité de numération',
statement: `Combien d'unités représentent $${this._6tex(x)}$ ${u.nom} ?`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_INT,
hint1: `${u.un} vaut $${this._6tex(u.m)}$ unités.`,
hint2: `Calcule $${this._6tex(x)} \\times ${this._6tex(u.m)}$.`,
solution: `${u.un} vaut $${this._6tex(u.m)}$ unités, donc $${this._6tex(x)}$ ${u.nom} valent :\n$$${this._6tex(x)} \\times ${this._6tex(u.m)} = ${this._6tex(ans)}$$\nCela représente **${this._6txt(ans)}** unités.`,
_v: { k: '6N1.numeration', x100: Math.round(x * 100), m: u.m }
});
}
const sub = this.randChoice(['devinette', 'somme_frac', 'conversion', 'plus_grand']);
if (sub === 'devinette') {
let u, m, p, s, d, c;
do {
u = this.randInt(1, 6);
[m, p] = this.randChoice([[2, 0], [3, 0], [1, 2], [1, 3], [1, 4]]);
s = this.randChoice([1, 2, -1]);
d = m * u + p; c = d + s;
} while (d > 9 || c > 9 || c <= u);
const f = this.randInt(0, 9), g = this.randInt(1, 9), e = c - u, mot = { 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre' };
const val = (c * 100000 + d * 10000 + u * 1000 + e * 100 + f * 10 + g) / 1000;
return this._6A_q(id, t, 'Raisonner', {
title: 'Nombre mystère',
statement: `Je suis un nombre décimal avec trois chiffres avant la virgule et trois chiffres après.\n• Mon chiffre des unités est $${u}$.\n• Mon chiffre des dizaines ${p ? `vaut ${mot[p]} de plus que` : `est le ${m === 2 ? 'double' : 'triple'} de`} mon chiffre des unités.\n• Mon chiffre des centaines vaut ${s < 0 ? 'un de moins' : `${mot[s]} de plus`} que mon chiffre des dizaines.\n• Mon chiffre des dixièmes est la différence entre mon chiffre des centaines et celui des unités.\n• Mon chiffre des centièmes est $${f}$ et mon chiffre des millièmes est $${g}$.\n**Qui suis-je ?**`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Trouve les chiffres dans l\'ordre des indices : unités, dizaines, centaines, puis dixièmes.',
hint2: `Dizaines : $${p ? `${u} + ${p}` : `${m} \\times ${u}`} = ${d}$ ; centaines : $${d} ${s < 0 ? '- 1' : `+ ${s}`} = ${c}$.`,
solution: `Unités ${u}, dizaines ${d}, centaines ${c}, dixièmes $${c} - ${u} = ${e}$, centièmes ${f}, millièmes ${g}.\nLe nombre est **$${this._6tex(val)}$**.`,
_v: { k: '6N1.devinette', u, f, g, m, p, s }
});
}
if (sub === 'somme_frac') {
const a = this.randInt(1, 99), b = this.randInt(1, 99), c = this.randInt(1, 999);
const val = (a * 100 + b * 10 + c) / 1000;
return this._6A_q(id, t, 'Calculer', {
title: 'Somme de fractions décimales',
statement: `Donner l'écriture décimale de :\n$$\\frac{${a}}{10} + \\frac{${b}}{100} + \\frac{${c}}{1\\,000}$$`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Écris chaque fraction sous forme décimale, puis additionne en alignant les virgules.',
hint2: 'Diviser par 10, 100 ou 1 000 décale les chiffres d\'un, deux ou trois rangs vers la droite.',
solution: `**Étape 1 :** on écrit chaque fraction décimale à virgule : $\\frac{${a}}{10} = ${this._6tex(a / 10)}$ ; $\\frac{${b}}{100} = ${this._6tex(b / 100)}$ ; $\\frac{${c}}{1\\,000} = ${this._6tex(c / 1000)}$.\n**Étape 2 :** on additionne en alignant les virgules :\n$$${this._6tex(a / 10)} + ${this._6tex(b / 100)} + ${this._6tex(c / 1000)} = ${this._6tex(val)}$$`,
_v: { k: '6N1.sommefrac', a, b, c }
});
}
if (sub === 'conversion') {
const a = this.randInt(1, 20), b = this.randInt(1, 9);
const tgt = this.randChoice([{ nom: 'centièmes', m: 100 }, { nom: 'millièmes', m: 1000 }]);
const ans = a * tgt.m + b * tgt.m / 10;
return this._6A_q(id, t, 'Raisonner', {
title: 'Unités de numération',
statement: `Combien faut-il de ${tgt.nom} pour faire $${a}$ unité${a > 1 ? 's' : ''} et $${b}$ dixième${b > 1 ? 's' : ''} ?`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Convertis séparément les unités puis les dixièmes en ${tgt.nom}, puis additionne.`,
hint2: `Une unité vaut $${this._6tex(tgt.m)}$ ${tgt.nom} et un dixième vaut $${tgt.m / 10}$ ${tgt.nom}.`,
solution: `$$${a} \\times ${this._6tex(tgt.m)} + ${b} \\times ${tgt.m / 10} = ${this._6tex(ans)}$$ Il faut **${ans}** ${tgt.nom}.`,
_v: { k: '6N1.conversion', a, b, m: tgt.m }
});
}
const FR = [[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [1, 2]];
let vals, fr, p, dec, n;
do {
fr = this.randChoice(FR);
p = this.randInt(30, 95);
dec = Math.random() < 0.35 ? 100 * this.randInt(3, 9) : this.randInt(300, 950);
n = this.randInt(300, 999);
vals = [1000 * fr[0] / fr[1], 10 * p, dec, n];
} while (new Set(vals).size < 4);
const sDec = `$${this._6tex(dec / 1000)}$`, sPct = `$${p}\\,\\%$`, sFr = `$\\frac{${fr[0]}}{${fr[1]}}$`, sN = `$\\frac{${n}}{1\\,000}$`;
const strs = [sFr, sPct, sDec, sN];
const imax = vals.indexOf(Math.max(...vals));
const noms = this.shuffle(PRENOMS6).slice(0, 4);
const ctx = this.randChoice([
['ont rempli leur gourde. Chacun indique la part de la gourde qui est remplie', 'Quelle part est la plus grande ?'],
['ont répondu à un quiz. Chacun indique la proportion de bonnes réponses obtenue', 'Quelle proportion est la plus grande ?'],
['ont lu le même roman. Chacun indique la part du livre déjà lue', 'Quelle part est la plus grande ?'],
['chargent leur tablette. Chacun indique la part de la batterie déjà chargée', 'Quelle part est la plus grande ?']
]);
const ordre = this.shuffle([0, 1, 2, 3]);
const stmt = Math.random() < 0.3
? `Parmi les nombres ${ordre.map(i => strs[i]).join(' ; ')}, lequel est **le plus grand** ?`
: `${noms.slice(0, 3).join(', ')} et ${noms[3]} ${ctx[0]} :\n${ordre.map((i, j) => `• ${noms[j]} : ${strs[i]}`).join('\n')}\n**${ctx[1]}**`;
const q = this._6A_q(id, t, 'Raisonner', {
title: 'Comparer des écritures différentes',
statement: stmt,
hint1: 'Convertis chaque nombre en écriture décimale.',
hint2: 'Un pourcentage est une fraction de dénominateur 100 ; une fraction $\\frac{a}{b}$ est égale au quotient $a \\div b$.',
solution: `En écriture décimale : $\\frac{${fr[0]}}{${fr[1]}} = ${this._6tex(vals[0] / 1000)}$ ; $${p}\\,\\% = ${this._6tex(vals[1] / 1000)}$ ; $${this._6tex(dec / 1000)}$ ; $\\frac{${n}}{1\\,000} = ${this._6tex(n / 1000)}$.\nLe plus grand est **${strs[imax]}**.`,
_v: { k: '6N1.plusgrand', fa: fr[0], fb: fr[1], p, dec, n }
});
return this._6mcq(q, strs[imax], strs.filter((s, i) => i !== imax));
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N1'];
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
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
const w99 = (n, fin) => {
if (n < 17) return UNITS[n];
if (n < 20) return 'dix-' + UNITS[n - 10];
if (n < 70) {
const d = Math.floor(n / 10), u = n % 10;
return u === 0 ? TENS[d] : u === 1 ? `${TENS[d]}-et-un` : `${TENS[d]}-${UNITS[u]}`;
}
if (n < 80) return n === 71 ? 'soixante-et-onze' : 'soixante-' + w99(n - 60, true);
if (n === 80) return fin ? 'quatre-vingts' : 'quatre-vingt';
return 'quatre-vingt-' + w99(n - 80, true);
};
const w999 = (n, fin) => {
const h = Math.floor(n / 100), r = n % 100;
let s = '';
if (h === 1) s = 'cent';
else if (h > 1) s = UNITS[h] + '-cent' + (r === 0 && fin ? 's' : '');
if (r) s += (s ? '-' : '') + w99(r, fin);
return s;
};
const enLettres = (n) => {
const M = Math.floor(n / 1e6), K = Math.floor(n / 1000) % 1000, U = n % 1000;
const parts = [];
if (M) parts.push(M === 1 ? 'un million' : `${w999(M, true)} millions`);
const low = [];
if (K) low.push(K === 1 ? 'mille' : `${w999(K, false)}-mille`);
if (U) low.push(w999(U, true));
if (low.length) parts.push(low.join('-'));
return parts.join(' ');
};
G._6X_add('6N1', 1, function () {
const RANKS = [[3, 'milliers', 1000], [2, 'centaines', 100], [1, 'dizaines', 10], [0, 'unités', 1], [-1, 'dixièmes', 0.1], [-2, 'centièmes', 0.01], [-3, 'millièmes', 0.001]];
let digits, p, d;
do {
digits = [this.randInt(1, 9)];
for (let i = 0; i < 6; i++) digits.push(this.randInt(0, 9));
p = this.randChoice(RANKS);
d = digits[3 - p[0]];
} while (d < 2 || digits.filter(x => x === d).length > 1);
const m = parseInt(digits.join(''), 10);
const val = this._6r(d * p[2]);
return this._6A_q('6N1', 1, 'Chercher', {
title: 'Valeur d\'un chiffre dans un nombre',
statement: `Dans le nombre $${this._6tex(m / 1000)}$, **quelle valeur représente le chiffre $${d}$ ?**\n*(Exemple : dans $352$, le chiffre $5$ représente $50$.)*`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `Repère d'abord le rang du chiffre $${d}$ (unités, dizaines, dixièmes…).`,
hint2: 'Un chiffre au rang des dizaines vaut ce chiffre × 10 ; au rang des dixièmes, ce chiffre × 0,1 ; au rang des centièmes, ce chiffre × 0,01, etc.',
solution: `**Étape 1 :** dans $${this._6tex(m / 1000)}$, le chiffre $${d}$ est au rang des **${p[1]}**.\n**Étape 2 :** il représente donc $${d}$ ${p[1]}, c'est-à-dire $${d} \\times ${this._6tex(p[2])} = ${this._6tex(val)}$.`,
_v: { k: '6N1.valeur', m, d }
});
});
G._6X_add('6N1', 1, function () {
let n;
const r = Math.random();
if (r < 0.35) n = this.randInt(1001, 99999);
else if (r < 0.75) n = this.randInt(100001, 999999);
else n = this.randInt(1, 9) * 1e6 + this.randInt(0, 999) * 1000 + this.randInt(0, 999);
if (Math.random() < 0.4) n = n - (n % 1000) + this.randChoice([0, 7, 80, 71, 91, 200]);
const words = enLettres(n);
return this._6A_q('6N1', 1, 'Chercher', {
title: 'Écrire en chiffres un nombre donné en lettres',
statement: `Écrire en chiffres le nombre :\n**${words}**\n*(Saisir le nombre sans espace.)*`,
type: 'exact', answer: String(n), placeholder: 'Ex : 205030',
hint1: 'Découpe l\'écriture en lettres autour des mots « million » et « mille » : chaque morceau remplit une classe de trois chiffres.',
hint2: 'Classes de trois chiffres : millions | milliers | unités. Une classe vide ou incomplète se complète avec des zéros.',
solution: `On remplit les classes de trois chiffres de gauche à droite (millions | milliers | unités), en complétant par des zéros :\n$$${this._6tex(n)}$$\nRéponse : **${n}**.`,
_v: { k: '6N1.lettres', words }
});
});
G._6X_origWeight('6N1', 1, 3);
G._6X_add('6N1', 2, function () {
const k = this.randInt(2, 9), u = this.randChoice([80, 200, 300, 280, 500, 180, 700, 380, 81, 205, 480, 900]);
const n = k * 1000 + u;
const ok = enLettres(n);
const agree = /cents/.test(ok) ? ok.replace('cents', 'cent') : /vingts/.test(ok) ? ok.replace('vingts', 'vingt') : /-cent-/.test(ok) ? ok.replace('-cent-', '-cents-') : ok.replace('quatre-vingt-', 'quatre-vingts-');
const wrongs = [ok.replace('-mille', '-milles'), agree, enLettres(k * 1e6 + u)];
const q = this._6A_q('6N1', 2, 'Chercher', {
title: 'Écrire un nombre en lettres',
statement: `Quelle est l'écriture en lettres correcte du nombre $${this._6tex(n)}$ ?`,
hint1: 'Lis le nombre classe par classe : d\'abord la classe des milliers, puis celle des unités simples.',
hint2: '« Mille » est invariable ; « cent » et « vingt » prennent un s quand ils sont multipliés et terminent le nombre ; on relie les mots-nombres par des traits d\'union.',
solution: `$${this._6tex(n)}$ = ${k} milliers et ${u} unités. On écrit : **${ok}**.\n« Mille » ne prend jamais de s ; « cent » et « vingt » ne prennent un s que s'ils sont multipliés et terminent le nombre.`,
_v: { k: '6N1.enlettres', n }
});
return this._6mcq(q, ok, wrongs);
});
G._6X_origWeight('6N1', 2, 4);
G._6X_add('6N1', 4, function () {
const ds = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
const fmt = this.randChoice([[2, 2], [1, 3], [3, 1]]);
const ask = this.randChoice(['grand', 'petit']);
const sorted = ds.slice().sort((x, y) => (ask === 'grand' ? y - x : x - y));
const str = sorted.join('');
const val = parseInt(str, 10) / Math.pow(10, fmt[1]);
return this._6A_q('6N1', 4, 'Raisonner', {
title: 'Former le plus grand ou le plus petit décimal',
statement: `Avec les chiffres $${ds.join('$ ; $')}$, utilisés **chacun une seule fois**, on écrit un nombre ayant ${fmt[0]} chiffre${fmt[0] > 1 ? 's' : ''} avant la virgule et ${fmt[1]} chiffre${fmt[1] > 1 ? 's' : ''} après la virgule.\n**Quel est le plus ${ask} nombre que l'on peut écrire ?**`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `Le chiffre placé le plus à gauche a le plus de poids : choisis-le en premier, puis le suivant, etc.`,
hint2: 'Pour comparer deux décimaux, on compare les chiffres de même rang en partant de la gauche.',
solution: `Pour obtenir le plus ${ask} nombre, on place les chiffres du plus ${ask} au plus ${ask === 'grand' ? 'petit' : 'grand'}, du rang le plus fort au rang le plus faible : ${sorted.join(', ')}.\nOn place la virgule après ${fmt[0]} chiffre${fmt[0] > 1 ? 's' : ''} : **$${this._6tex(val)}$**.`,
_v: { k: '6N1.chiffres', ds, ent: fmt[0], dec: fmt[1], ask }
});
});
G._6X_origWeight('6N1', 4, 4);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N1() {
const a = rnd(2, 48), b = rnd(1, 9), c = rnd(1, 9, [b]);
if (Math.random() < 0.4) {
const tot = Math.random() < 0.25, z = tot ? `0{,}0${c}` : `0{,}00${c}`;
return {
type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: tot ? 2 : 4,
lignes: [`$${a} + ${fr(b, 10)} + ${fr(c, 1000)}$`, `$= ${a} + 0{,}${b} + ${z}$`, `$= ${a}{,}${b} + ${z}$`, `$= ${a}{,}${b}${c}$`],
pourquoi: tot ? `$${fr(c, 1000)}$ se lit « ${c} millième${c > 1 ? 's' : ''} » et s'écrit $0{,}00${c}$. $0{,}0${c}$, ce sont des centièmes.` : `Le chiffre $${c}$ a été placé au rang des centièmes. Or $0{,}00${c}$, ce sont des millièmes. Le rang des centièmes est vide : on y écrit un zéro.`,
correction: `$${a}{,}${b} + 0{,}00${c} = ${a}{,}${b}0${c}$.`,
demande: NOMBRE, reponse: `${a},${b}0${c}`,
indice: 'Pour chaque chiffre du résultat, demande-toi ce qu\'il représente.', indice2: 'Place les nombres dans un tableau : unités, dixièmes, centièmes, millièmes.'
};
}
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: 2,
lignes: [`$${a} + ${fr(b, 100)}$`, `$= ${a} + 0{,}${b}$`, `$= ${a}{,}${b}$`],
pourquoi: `$${fr(b, 100)}$ se lit « ${b} centième${b > 1 ? 's' : ''} » et s'écrit $0{,}0${b}$. $0{,}${b}$, ce sont des dixièmes.`,
correction: `$${a} + ${fr(b, 100)} = ${a} + 0{,}0${b} = ${a}{,}0${b}$.`,
demande: NOMBRE, reponse: `${a},0${b}`,
indice: 'Lis chaque fraction à voix haute : dixièmes ou centièmes ?', indice2: 'Le chiffre des dixièmes est le premier après la virgule, celui des centièmes est le deuxième.'
};
}
return {
type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: 3,
lignes: [`$${a} + ${fr(b, 100)} + ${fr(c, 10)}$`, `$= ${a} + 0{,}0${b} + 0{,}${c}$`, `$= ${a}{,}${b}${c}$`],
pourquoi: `Les chiffres ont été écrits dans l'ordre du calcul. Or le chiffre des dixièmes est $${c}$ et celui des centièmes est $${b}$.`,
correction: `$${a} + 0{,}0${b} + 0{,}${c} = ${a}{,}${c}${b}$.`,
demande: NOMBRE, reponse: `${a},${c}${b}`,
indice: 'Pour chaque chiffre du résultat, demande-toi ce qu\'il représente.', indice2: 'Place les nombres dans un tableau : unités, dixièmes, centièmes.'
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
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const droite = G.atelierFigures.droite;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const net = (x) => Math.round(x * 1e6) / 1e6;
const D = (x) => rep(net(x));
const V = ' *Écrire la réponse avec une virgule.*';
const RANG = { milliers: 3, centaines: 2, dizaines: 1, unités: 0, dixièmes: -1, centièmes: -2, millièmes: -3 };
const NOM = { 10: 'dixième', 100: 'centième', 1000: 'millième' };
const chiffre = (x, p) => Math.floor(net(x * Math.pow(10, -p))) % 10;
const cle = (x) => (/^\d+([,.]\d+)?$/.test(x) ? String(Number(String(x).replace(',', '.'))) : String(x));
const uniques = (l, juste) => { const vu = new Set(juste === undefined ? [] : [cle(juste)]); return l.map((f) => ({ ...f, a: [].concat(f.a).filter((x) => { const k = cle(x); if (vu.has(k)) return false; vu.add(k); return true; }) })).filter((f) => f.a.length); };
const fracs = (t) => [...t.matchAll(/\\d?frac\{([\d\\,]+)\}\{([\d\\,]+)\}/g)].map((m) => [m[1], m[2]].map((x) => Number(x.replace(/\D/g, ''))));
const sansZero = (s) => s.replace(/0/g, '');
const MOTS = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const mots = (n) => {
if (n < 20) return MOTS[n];
const d = n < 60 ? Math.floor(n / 10) : n < 80 ? 6 : 8, u = n - 10 * d, b = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante', 8: 'quatre-vingt' }[d];
return u === 0 ? (d === 8 ? 'quatre-vingts' : b) : b + ((u === 1 || u === 11) && d < 8 ? '-et-' : '-') + MOTS[u];
};
const carre = (d, c) => {
const u = 20; let s = '';
for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) if (j < d || (j === d && i < c)) s += rect(j * u, i * u, u, u, { fond: C.bleu, f: 0.55, w: 0 });
for (let k = 1; k < 10; k++) s += L(k * u, 0, k * u, 200, { c: C.gris, w: 1 }) + L(0, k * u, 200, k * u, { c: C.gris, w: 1 });
return fig(`Grand carré partagé en 100 petites cases égales : 10 colonnes de 10 cases. ${d ? `Cases coloriées : ${d} ${pl(d, 'colonne entière', 'colonnes entières')}, et ${c} ${pl(c, 'case')} de la colonne suivante.` : `Cases coloriées : ${c} ${pl(c, 'case')} de la première colonne.`}`, s + rect(0, 0, 200, 200, { w: 2 }));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N1(q, o) {
const N = o.nombres(q.statement), F = fracs(q.statement), titre = q.title.replace(/^Défi : /, ''), juste = q.answer === undefined ? '' : String(q.answer), J = Number(juste.replace(',', '.'));
const U = (l) => uniques(l, juste), autres = (f) => q.options.filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: f(t) })).filter((x) => x.m);
switch (titre) {
case 'Valeur d\'un chiffre dans un nombre': {
const d = Number(juste.replace(/[0,]/g, ''));
return U([
{ a: String(d), m: 'Tu as recopié le chiffre. Sa valeur dépend de son rang : est-il au rang des centaines, des unités, des dixièmes… ?' },
{ a: J > 1 ? [d / 10, d / 100, d / 1000].map(D) : [d * 10, d * 100, d * 1000].map(D), m: 'De quel côté de la virgule est ce chiffre ? Une dizaine vaut $10$ unités, un dixième est plus petit que l\'unité.' },
{ a: [1000, 100, 10, 0.1, 0.01, 0.001].map((k) => D(d * k)).filter((x) => x !== juste), m: 'Ce n\'est pas le bon rang. Pars de la virgule : le chiffre des unités est juste à sa gauche, celui des dixièmes juste à sa droite.' }
]);
}
case 'Valeur d\'un chiffre selon son rang': case 'Chiffre des centièmes': {
const x = N[0], nom = /chiffre des (\S+)/.exec(q.statement)[1], p = RANG[nom];
if (p === undefined) return [];
return U([
...(p === 0 ? [] : [{ a: String(chiffre(x, -p)), m: `As-tu regardé du bon côté de la virgule ? ${p < 0 ? 'Les noms en « -ième » sont à droite de la virgule.' : 'Les unités, dizaines, centaines et milliers sont à gauche de la virgule.'}` }]),
{ a: [p - 1, p + 1].filter((k) => k > -4 && k < 4).map((k) => String(chiffre(x, k))), m: 'Compte les rangs à partir de la virgule : à gauche, unités puis dizaines ; à droite, dixièmes puis centièmes.' },
{ a: String(Math.floor(net(x * Math.pow(10, -p)))), m: `Tu as compté ${/^(cent|diz|uni)/.test(nom) && !/ième/.test(nom) ? 'toutes' : 'tous'} les ${nom} du nombre. On demande un seul chiffre, celui qui est à ce rang.` },
{ a: D(chiffre(x, p) * Math.pow(10, p)), m: 'Tu as donné la valeur du chiffre. On demande seulement le chiffre écrit à ce rang.' }
]);
}
case 'Fraction décimale et écriture à virgule': case 'Fraction décimale vers écriture à virgule': {
const [n, d] = F[0];
return U([
{ a: D(n), m: 'Tu as recopié le numérateur. Lis la fraction à voix haute : ce sont des dixièmes, des centièmes ou des millièmes, pas des unités.' },
{ a: [n / d / 10, n / d * 10, n / d / 100, n / d * 100].map(D), m: `La virgule n'est pas à la bonne place. Le dernier chiffre de $${nb(n)}$ doit être au rang des ${NOM[d]}s.` }
]);
}
case 'Écrire en chiffres un nombre donné en lettres': case 'Écrire un grand nombre en chiffres': {
const g = [1e9, 1e6, 1e3, 1].map((k) => Math.floor(J / k) % 1000), t = g.findIndex((x) => x > 0), l = g.slice(t), s = (x) => String(x).padStart(3, '0');
return U([
{ a: [l.join(''), l.filter(Boolean).join(''), l.filter((x, i) => x || !i).map((x, i) => (i ? s(x) : x)).join('')].filter((x) => x !== juste), m: 'Il manque des zéros. Seule la classe la plus à gauche peut avoir moins de trois chiffres : complète toutes les autres, même vides.' },
{ a: l.map((x, i) => (x ? x + '000'.repeat(l.length - 1 - i) : '')).join(''), m: 'Tu as écrit les nombres les uns derrière les autres. Remplis plutôt un tableau : une classe, trois chiffres.' },
{ a: [String(J * 1000), String(J * 10), String(J * 100)], m: 'Ton nombre est trop grand. Regarde quelle classe vient en premier, puis compte trois chiffres par classe.' }
]);
}
case 'Décomposition d\'un nombre décimal': {
const [e, d = ''] = juste.split(','), a = [`${e},${sansZero(d)}`, `${sansZero(e) || 0},${d}`, `${sansZero(e) || 0},${sansZero(d)}`].filter((x) => d && x !== juste);
return a.length ? U([{ a, m: 'Un rang est vide : il faut y écrire un zéro. Place les chiffres dans un tableau, puis regarde les rangs sans chiffre.' }]) : [];
}
case 'Nombre total d\'unités d\'un rang': case 'Nombre de dizaines': {
const x = N.find((n) => n > 1000 || !Number.isInteger(n)) || N[0], nom = /y a-t-il (?:de |d')(\S+)/.exec(q.statement)[1], p = RANG[nom], k = Math.pow(10, -p);
return U([
{ a: String(chiffre(x, p)), m: `C'est le **chiffre** des ${nom}. On demande combien il y en a en tout : les rangs plus grands en contiennent aussi.` },
{ a: D(x * k), m: 'Tu y es presque : on compte seulement ceux qui sont entiers. Arrête-toi avant la virgule.' },
{ a: [String(Math.floor(net(x * k * 10))), String(Math.floor(net(x * k / 10))), D(x)], m: `Tu ne t'es pas arrêté au bon rang. Le dernier chiffre que tu lis doit être celui des ${nom}.` }
]);
}
case 'Écrire un décimal sous forme de fraction décimale': {
return autres((t) => { const [[n, d]] = fracs(t); return [10, 100, 1000, 10000].includes(d) && n > 100 ? `Cette fraction vaut $${nb(net(n / d))}$. Regarde le rang du dernier chiffre après la virgule.` : 'La virgule n\'est pas un trait de fraction. Compte combien il y a de centièmes, ou de millièmes, en tout.'; });
}
case 'Écrire un nombre en lettres':
return [{ a: /milles/, m: '« Mille » ne prend jamais de s, même quand il y en a plusieurs.' }, { a: /million/, m: 'Un million, c\'est mille fois mille. Compte les chiffres à partir de la droite, par groupes de trois.' },
{ a: /./, m: 'Regarde la fin de « cent » et de « vingt » : ils prennent un s seulement s\'ils sont multipliés et s\'ils terminent le nombre.' }];
case 'Pourcentage et écriture décimale':
if (q.options) return autres((t) => `Cette écriture est bien égale à $0{,}4$${/5/.test(t) ? ' : en multipliant en haut et en bas par $20$, on trouve $40$ centièmes' : ', car $4$ dixièmes font $40$ centièmes'}. On cherche l'intrus.`);
return U([
{ a: D(N[0]), m: 'Tu as seulement enlevé le symbole %. « Pour cent » veut dire « sur $100$ » : ce sont des centièmes.' },
{ a: [N[0] / 10, N[0] / 1000].map(D), m: 'La virgule n\'est pas à la bonne place. Un pourcentage compte des centièmes : le chiffre des unités va au deuxième rang après la virgule.' }
]);
case 'Écriture décimale et pourcentage':
return U([
{ a: D(J / 100), m: 'Tu as recopié le nombre. Un pourcentage compte des centièmes : combien y a-t-il de centièmes dans ce nombre ?' },
{ a: [J / 10, J * 10].map(D), m: 'Un pourcentage compte des centièmes. Écris le nombre avec deux chiffres après la virgule, puis lis combien il y a de centièmes en tout.' }
]);
case 'Changer d\'unité de numération': {
const u = Object.keys(RANG).find((k) => new RegExp(`\\$ ${k.replace(/s$/, '')}`).test(q.statement)), k = Math.pow(10, RANG[u] || 1), x = J / k;
return U([
{ a: D(x), m: 'Tu as recopié le nombre de l\'énoncé. On demande combien cela fait d\'**unités**.' },
{ a: [J / 10, J * 10, J * 100, J / 100, x / k].map(D), m: `Combien d'unités y a-t-il dans ${k === 1000 ? 'un millier' : k === 100 ? 'une centaine' : 'une dizaine'} ? Multiplie par ce nombre.` }
]);
}
case 'Nombre mixte et fraction': {
const [a, b] = F[0], e = (J - a) / b;
return U([
{ a: String(e * b), m: `Tu as compté les parts des unités entières. Il reste à ajouter la fraction $${frac(a, b)}$.` },
{ a: String(e + a), m: `Tu as ajouté $${e}$ et $${a}$. Mais une seule unité contient déjà $${b}$ parts.` },
{ a: [`${e}${a}`, String(e * a)], m: `Transforme d'abord les unités entières : une unité, c'est $${frac(b, b)}$.` }
]);
}
case 'Écrire une fraction sous forme de nombre mixte': {
const [n, b] = F[0], e = Math.floor(n / b), s = n % b, partie = /partie entière/.test(q.statement);
return U([
partie ? { a: String(s), m: `C'est le nombre de parts qui restent. On demande combien d'unités entières il y a dans $${frac(n, b)}$.` } : { a: String(e), m: `C'est le nombre d'unités entières. On demande combien de parts il reste ensuite.` },
{ a: String(n), m: 'Tu as recopié le numérateur. Fais d\'abord des paquets : combien de parts faut-il pour une unité ?' }
]);
}
case 'Différentes écritures d\'un nombre décimal':
return autres((t) => { const f = fracs(t); return f.length > 1 ? 'Les dixièmes et les centièmes sont échangés. Le premier chiffre après la virgule est celui des dixièmes.' : /\+/.test(t) ? `$${f[0][0]}$ dixièmes, c'est plus d'une unité : relis le rang du dernier chiffre.` : `Cette fraction vaut $${nb(net(f[0][0] / f[0][1]))}$. Relis le rang du dernier chiffre.`; });
case 'Fraction et pourcentage': {
const [a, b] = F[0];
return U([
{ a: String(a), m: 'Tu as recopié le numérateur. Un pourcentage compte des parts sur $100$ : regarde sur combien elles sont comptées ici.' },
{ a: String(100 / b), m: `C'est le pourcentage pour une seule part, $${frac(1, b)}$. Combien de parts y a-t-il ici ?` },
{ a: String(100 - J), m: 'C\'est ce qui manque pour arriver à $100\\,\\%$. Relis la fraction de l\'énoncé.' },
{ a: [D(a / b), D(J / 10)], m: 'Un pourcentage compte des centièmes. Écris une fraction égale de dénominateur $100$ et lis son numérateur.' }
]);
}
case 'Trouver l\'erreur : écriture décimale':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== juste), m: 'Relis chaque ligne : a-t-elle la même valeur que la ligne juste au-dessus ? Vérifie le rang de chaque chiffre après la virgule.' }];
case 'Corriger l\'erreur : écriture décimale': {
const faux = o.nombres(q.statement.split(/Ligne \d/).pop())[0];
return [{ a: D(faux), m: 'C\'est le résultat écrit dans le travail à corriger. Vérifie le rang de chaque chiffre après la virgule.' }];
}
case 'Unités de numération': {
const [a, b] = N, m = /centièmes pour/.test(q.statement) ? 100 : 1000;
return U([
{ a: String(a * m + b), m: `Tu as ajouté $${b}$ sans l'échanger. Un dixième contient $${m / 10}$ ${NOM[m]}s.` },
{ a: String(a * m), m: `Tu as compté les ${NOM[m]}s des unités entières. Il reste à échanger les dixièmes.` },
{ a: [String((a + b) * m), String(a * 10 + b), String(a * m + b * m)], m: 'Unités et dixièmes ne s\'échangent pas de la même façon. Échange-les séparément, puis ajoute.' },
...(m === 1000 ? [{ a: String(a * m + 10 * b), m: 'Tu as échangé chaque dixième contre $10$. C\'est juste pour des centièmes, mais pas pour des millièmes.' }] : [])
]);
}
case 'Comparer des écritures différentes':
return autres((t) => {
const f = fracs(t)[0], x = f ? f[0] / f[1] : /%/.test(t) ? o.nombres(t)[0] / 100 : 0;
return x ? `Cette écriture vaut $${nb(net(x))}$. Écris aussi les autres avec une virgule, puis compare d'abord les dixièmes.` : 'Écris aussi les autres nombres avec une virgule, puis compare d\'abord les dixièmes : l\'un d\'eux est plus grand.';
});
case 'Former le plus grand ou le plus petit décimal': {
const s = juste.replace(',', ''), k = juste.indexOf(','), r = [...s].reverse().join(''), grand = /plus grand/.test(q.statement);
return U([
{ a: `${r.slice(0, k)},${r.slice(k)}`, m: grand ? 'Tu as formé le plus petit nombre. Relis la question.' : 'Tu as formé le plus grand nombre. Relis la question.' },
{ a: [1, 2, 3].filter((i) => i !== k).map((i) => `${s.slice(0, i)},${s.slice(i)}`).concat(s), m: 'Les chiffres sont bien rangés, mais pas la virgule. Relis combien de chiffres il faut avant et après.' }
]);
}
case 'Somme de fractions décimales': {
const [[a], [b], [c]] = F, s = a + b + c;
return U([
{ a: [D(s / 1000), D(s / 100), D(s / 10), D(s), `${s}/1110`], m: 'Tu as additionné les numérateurs directement. Des dixièmes, des centièmes et des millièmes ne sont pas des parts de même taille.' },
{ a: [D(a / 10 + b / 100), D(a / 10 + c / 1000), D(b / 100 + c / 1000)], m: 'Il manque une des trois fractions dans ta somme.' }
]);
}
case 'Nombre mystère': {
const [e, d] = juste.split(','), r = (s) => [...s].reverse().join('');
return U([
{ a: [`${e},${sansZero(d)}`, `${e},${d.replace('0', '')}`].filter((x) => x !== juste), m: 'Un rang est vide après la virgule : il faut y écrire un zéro pour garder les autres chiffres à leur place.' },
{ a: [`${r(e)},${d}`, `${e},${r(d)}`, `${r(e)},${r(d)}`].filter((x) => x !== juste), m: 'Tes chiffres sont bons, mais pas leur ordre. À gauche de la virgule : centaines, dizaines, unités. À droite : dixièmes, centièmes, millièmes.' }
]);
}
default: return [];
}
},
familles_6N1() {
return {
1: [
() => {
const [d, c] = cherche(() => [Math.random() < 0.25 ? 0 : rnd(1, 9), rnd(1, 9)], ([x, y]) => x !== y && 10 * x + y !== 50), n = 10 * d + c;
return exo({
title: 'Lire un nombre sur un carré de cent cases', skill: 'Relier dixièmes, centièmes et écriture à virgule',
statement: `Le grand carré représente $1$ unité.${carre(d, c)}Quel nombre la partie coloriée représente-t-elle ?${V}`, answer: D(n / 100),
hint1: 'Une colonne entière, c\'est quelle fraction du carré ? Et une petite case ?', hint2: `Il y a $${d}$ ${pl(d, 'colonne entière', 'colonnes entières')} et $${c}$ ${pl(c, 'petite case', 'petites cases')}. Une colonne vaut $1$ dixième, une case vaut $1$ centième.`,
solution: `Une colonne vaut $1$ dixième et une petite case vaut $1$ centième.\n\nLa partie coloriée contient $${d}$ ${pl(d, 'dixième')} et $${c}$ ${pl(c, 'centième')}, soit $${n}$ ${pl(n, 'centième')} :\n$$${frac(n, 100).replace('dfrac', 'frac')} = ${nb(n / 100)}$$`,
fautes: uniques([
{ a: String(n), m: 'C\'est le nombre de cases coloriées. Mais tout le grand carré vaut seulement $1$ : une case est un centième.' },
{ a: D(1 - n / 100), m: 'C\'est la partie qui n\'est pas coloriée. Relis la question.' },
{ a: d ? D(n / 10) : [], m: 'Ce nombre est trop grand : la partie coloriée est plus petite que le carré entier, qui vaut $1$.' },
{ a: [D(c / 10 + d / 100)].concat(d ? [] : D(c / 10)), m: 'Regarde les rangs : le premier chiffre après la virgule compte les colonnes entières, le deuxième compte les cases en plus.' },
{ a: D((d + c) / 10), m: 'Une colonne et une petite case n\'ont pas la même valeur : ne les compte pas ensemble.' }].filter((f) => d || n < 10 && !/^C'est la partie/.test(f.m)))
});
},
() => {
const r = pick([10, 100, 100, 1000, 1000]), k = r === 10 ? rnd(2, 9) : cherche(() => rnd(2, 98), (x) => x % 10 !== 0 && (r === 1000 || Math.random() < 0.5 || x < 10)), u = Math.random() < 0.2 ? 0 : cherche(() => rnd(2, 98), (x) => x % 10 !== 1 && x !== k);
const z = String(r).length - 1, s = String(k).padStart(z, '0'), a = `${u},${s}`, T = u ? `${mots(u)} unités et ` : '';
return exo({
title: 'Dictée de nombres à virgule', skill: 'Écrire un nombre décimal donné en mots',
statement: `Écrire ce nombre avec une virgule :\n\n**${T}${mots(k)} ${NOM[r]}s**`, answer: a,
hint1: `Quel est le rang des ${NOM[r]}s après la virgule : premier, deuxième ou troisième ?`, hint2: `Le dernier chiffre de $${k}$ va au rang des ${NOM[r]}s. S'il reste un rang vide après la virgule, écris un zéro.`,
solution: `Le dernier chiffre de $${k}$ est au rang des ${NOM[r]}s, le ${['premier', 'deuxième', 'troisième'][z - 1]} après la virgule${s.length > String(k).length ? '. On écrit un zéro dans chaque rang vide' : ''} :\n$$${u ? `${u} + ` : ''}\\frac{${k}}{${nb(r)}} = ${nb(u + k / r)}$$`,
fautes: uniques([
...(s === String(k) ? [] : [{ a: `${u},${k}`, m: `As-tu lu « ${NOM[r]}s » ? Le dernier chiffre doit arriver à ce rang : il manque quelque chose entre la virgule et $${k}$.` }]),
{ a: D(u + k), m: `Tu as compté des unités. Ici, il y a $${k}$ ${NOM[r]}s : c'est à droite de la virgule.` },
{ a: [D(u + k * 10), D(u + k * 100)], m: 'Dixième ou dizaine, centième ou centaine ? Les mots en « -ième » désignent des parts plus petites que l\'unité.' },
{ a: [D(u + k / r / 10), D(u + k / r * 10)], m: `Compte les rangs après la virgule : dixièmes, centièmes, millièmes. Le dernier chiffre doit être au rang des ${NOM[r]}s.` }
])
});
},
() => {
const [a, b, x, y] = cherche(() => [rnd(1, 9), rnd(1, 9), rnd(1, 9), rnd(1, 9)], (l) => new Set(l).size === 4);
const A = pick([`${a}0`, `${a}0${b}`, `${a}${b}0`]), B = pick([`0${x}`, `${x}0${y}`, `0${x}${y}`]), [g, d] = cherche(() => [rnd(0, 2), rnd(0, 2)], ([p, r]) => p + r > 0);
const e = (p, r) => `$${p.length > 3 ? `${p.slice(0, -3)}\\,${p.slice(-3)}` : p}{,}${r}$`;
return qcm({
title: 'Zéros utiles et zéros inutiles', skill: 'Reconnaître deux écritures d\'un même nombre décimal',
statement: `Quel nombre est égal à $${'0'.repeat(g)}${A}{,}${B}${'0'.repeat(d)}$ ?`, bon: e(A, B),
faux: melange([[e(sansZero(A), B), 'Un zéro de la partie entière a disparu : les chiffres placés avant lui ont changé de rang.'], [e(A, sansZero(B)), 'Un zéro placé juste après la virgule, ou entre deux chiffres, garde les suivants à leur rang. Ici, il a disparu.'],
[e(A, '0' + B), 'Un zéro ajouté juste après la virgule décale tous les chiffres suivants d\'un rang.'], [e(A + '0', B), 'Un zéro ajouté juste avant la virgule décale tous les chiffres de la partie entière.']]),
hint1: 'Quel est le rang de chaque chiffre autre que zéro ? Il ne doit pas changer.', hint2: 'On peut enlever un zéro au tout début de la partie entière, ou à la toute fin de la partie décimale. Les autres zéros gardent les chiffres à leur rang.',
solution: `On enlève seulement les zéros du début de la partie entière et de la fin de la partie décimale. Tous les autres chiffres gardent leur rang : c'est ${e(A, B)}.`
});
}
],
2: [
() => {
const r = pick([100, 100, 1000]), p = 10 / r, m = cherche(() => rnd(11, r === 100 ? 98 : 980), (x) => x % 10 !== 0) , k = cherche(() => rnd(1, 9), (x) => x !== 5 || Math.random() < 0.5), min = net(m * p), x = net(min + k / r), t = r === 100 ? 'dixième' : 'centième';
const mot = `${NOM[r]}s`;
return exo({
title: 'Zoom sur une demi-droite graduée', skill: 'Lire une abscisse au centième ou au millième',
statement: `Voici un agrandissement d'une demi-droite graduée.${droite({ min, max: net(min + p), pas: p, sous: 10, points: [[x, 'A']] })}Quelle est l'abscisse du point $A$ ?${V}`, answer: D(x),
hint1: `Entre $${nb(min)}$ et $${nb(net(min + p))}$, il y a un ${t}. En combien de parts est-il partagé ?`, hint2: `Une petite graduation vaut un ${NOM[r]}. Pars de $${nb(min)}$ et avance jusqu'à $A$.`,
solution: `De $${nb(min)}$ à $${nb(net(min + p))}$, il y a un ${t}, partagé en $10$ : une petite graduation vaut un ${NOM[r]}.\n\nÀ partir de $${nb(min)}$, on avance de $${k}$ ${pl(k, NOM[r])} : l'abscisse de $A$ est $${nb(x)}$.`,
fautes: uniques([
{ a: [net(min + k * p), net(min + k)].map(D), m: `Combien vaut une petite graduation ? Entre $${nb(min)}$ et $${nb(net(min + p))}$, il y a un seul ${t}, partagé en $10$.` },
{ a: [net(min + p - k / r)].filter((v) => v !== x).map(D), m: `Pars bien de $${nb(min)}$, à gauche, et avance vers la droite.` },
{ a: [net(min + k / r / 10)].map(D), m: `Une petite graduation vaut un ${NOM[r]} : ce chiffre n'est pas au bon rang.` },
{ a: [net(x - 1 / r), net(x + 1 / r)].filter((v) => v > min && v < min + p).map(D), m: `Recompte : on part de $${nb(min)}$, et on compte les intervalles jusqu'à $A$, pas les traits.` }
])
});
},
() => {
const [u, a, b] = cherche(() => [rnd(2, 9), rnd(1, 9), rnd(1, 9)], ([x, y, z]) => y !== z && x !== y), N = `${u}{,}${a}${b}`, n = `${u}${a}${b}`, ab = `${a}${b}`;
const V2 = (l) => pick(l), dx = (k) => `$${k}$ ${pl(k, 'dixième')}`, ct = (k) => `$${k}$ ${pl(k, 'centième')}`;
const vrais = [
V2([[`$${u} + ${frac(ab, 100)}$`, `$${ab}$ centièmes, c'est $0{,}${ab}$.`], [`$${u}$ unités et ${ct(ab)}`, `$${ab}$ centièmes, c'est $0{,}${ab}$.`]]),
V2([[`$${frac(n, 100)}$`, `$${n}$ centièmes : le dernier chiffre est au rang des centièmes.`], [`$${n}$ centièmes`, `$${u}$ unités font $${u}00$ centièmes.`]]),
V2([[`$${u} + ${frac(a, 10)} + ${frac(b, 100)}$`, 'Chaque chiffre est à son rang.'], [`$${u}${a}$ dixièmes et ${ct(b)}`, `$${u}$ unités font $${u}0$ dixièmes.`]]),
[`$${N}0$`, 'Un zéro à la fin de la partie décimale ne change pas le nombre.']];
const faux = [
V2([[`$${u} + ${frac(ab, 10)}$`, `$${ab}$ dixièmes, c'est plus d'une unité.`], [`$${u}$ unités et $${ab}$ dixièmes`, `$${ab}$ dixièmes, c'est plus d'une unité.`]]),
V2([[`$${frac(n, 10)}$`, `Cette fraction vaut $${u}${a}{,}${b}$.`], [`$${n}$ dixièmes`, `Cela fait $${u}${a}{,}${b}$.`]]),
V2([[`$${u} + ${frac(b, 10)} + ${frac(a, 100)}$`, 'Les dixièmes et les centièmes sont échangés.'], [`$${u} + ${frac(a, 10)} + ${frac(b, 10)}$`, `Le chiffre $${b}$ est au rang des centièmes, pas des dixièmes.`], [`$${u}$ unités, ${dx(b)} et ${ct(a)}`, 'Les dixièmes et les centièmes sont échangés.']]),
[`$${u}{,}0${ab}$`, 'Un zéro juste après la virgule décale les chiffres suivants d\'un rang.']];
const nv = pick([1, 2, 2, 3]), P = melange(vrais).slice(0, nv).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, 4 - nv).map(([t, p]) => ({ t, v: false, p })));
return multi({
titre: 'Toutes les écritures d\'un même nombre', competence: 'Associer plusieurs écritures d\'un nombre décimal', sujet: `On cherche d'autres écritures du nombre $${N}$.`, question: `Quelles écritures sont égales à $${N}$ ?`, propositions: P,
indice: 'Pour chaque écriture, demande-toi combien il y a de centièmes en tout.', indice2: `Dans $${N}$, il y a $${n}$ centièmes en tout. Rappel : $1$ dixième $= 10$ centièmes.`
});
}
],
3: [
() => {
const [a, b, c] = cherche(() => [rnd(2, 9), rnd(11, 38), Math.random() < 0.5 ? rnd(2, 9) : rnd(11, 38)], ([, y, z]) => y % 10 !== 0 && z % 10 !== 0 && y !== z && (10 * y + z) % 100 !== 0 && (10 * y + z) % 10 !== 0), x = net(a + b / 10 + c / 100);
const S = pick([
[`Dans une tirelire, il y a $${a}$ pièces de $1$ €, $${b}$ pièces de $10$ centimes et $${c}$ pièces de $1$ centime. Quelle somme contient-elle, en euros ?`, '€', '$10$ centimes, c\'est un dixième d\'euro ; $1$ centime, c\'est un centième d\'euro.'],
[`On met bout à bout $${a}$ barres de $1$ m, $${b}$ réglettes de $1$ dm et $${c}$ cubes de $1$ cm d'arête. Quelle est la longueur totale, en mètres ?`, 'm', '$1$ dm, c\'est un dixième de mètre ; $1$ cm, c\'est un centième de mètre.'],
[`Sur un abaque, il y a $${a}$ jetons « unité », $${b}$ jetons « dixième » et $${c}$ jetons « centième ». Quel nombre est représenté ?`, '', 'Dix jetons « centième » s\'échangent contre un jeton « dixième », et dix jetons « dixième » contre un jeton « unité ».']
]), q1 = Math.floor(b / 10), q2 = Math.floor(c / 10);
return exo({
title: 'Des échanges entre les rangs', skill: 'Échanger dix unités d\'un rang contre une du rang supérieur',
statement: S[0] + V, answer: D(x),
hint1: S[2], hint2: `$${b}$ dixièmes, c'est $${q1}$ ${pl(q1, 'unité')} et $${b % 10}$ ${pl(b % 10, 'dixième')}.${q2 ? ' Fais aussi l\'échange pour les centièmes.' : ''}`,
solution: `${S[2]}\n\n• $${b}$ dixièmes $= ${nb(b / 10)}$\n• $${c}$ centièmes $= ${nb(c / 100)}$\n\n$$${a} + ${nb(b / 10)} + ${nb(c / 100)} = ${nb(x)}$$\n\n${S[1] === '€' ? `La tirelire contient $${nb(x)}$ €.` : S[1] ? `La longueur totale est $${nb(x)}$ m.` : `Le nombre représenté est $${nb(x)}$.`}`,
fautes: uniques([
{ a: [`${a},${b}${c}`, `${a},${b}`, `${a},${b + c}`], m: `Il ne peut y avoir qu'un seul chiffre par rang. Avec $${b}$ dixièmes, on peut faire des échanges contre des unités.` },
{ a: String(net(100 * x)), m: 'C\'est le total compté en centièmes. On demande un nombre d\'unités, avec une virgule.' },
{ a: D(a + b + c), m: 'Tu as tout ajouté comme si chaque objet valait une unité. Ils n\'ont pas la même valeur.' },
{ a: [D(a + b / 100 + c / 100), D(a + b / 10 + c / 10), D(a + b / 100 + c / 1000)], m: 'Vérifie le rang de chaque quantité : les dixièmes au premier rang après la virgule, les centièmes au deuxième.' },
{ a: [D(a + b / 10), D(a + c / 100)], m: 'Il manque une partie du total. Compte bien les trois sortes d\'objets.' }
])
});
},
() => {
const cent = Math.random() < 0.5, [e, d, k] = cherche(() => [rnd(2, 48), rnd(11, 98), rnd(3, 9)], ([, y, z]) => y % 10 !== 0 && (cent ? y % 10 + z > 10 : y / 10 + z > 10 && y < 98) && (cent ? y > 80 || y % 10 > 5 : true)), x = net(e + d / 100), y = net(x + k / (cent ? 100 : 10)), R = cent ? 'centième' : 'dixième';
const S = pick([['À la station-service, le compteur de la pompe affiche', 'litres', `On ajoute encore $${k}$ ${R}s de litre`], ['Le compteur d\'une trottinette affiche', 'km', `Elle parcourt encore $${k}$ ${R}s de kilomètre`], ['Le chronomètre d\'une course affiche', 'secondes', `On le regarde $${k}$ ${R}s de seconde plus tard`]]);
const autre = cent ? 10 : 100;
return exo({
title: 'Le compteur qui avance', skill: 'Ajouter des dixièmes ou des centièmes, avec un échange',
statement: `${S[0]} $${nb(x)}$ ${S[1]}. ${S[2]}. Quel nombre lit-on alors ?`, answer: D(y),
hint1: `Quel chiffre de $${nb(x)}$ compte les ${R}s ? C'est lui qui avance.`, hint2: `Après $9$ ${R}s, on échange $10$ ${R}s contre $1$ ${cent ? 'dixième' : 'unité'}.`,
solution: `$${nb(x)}$, c'est $${cent ? nb(100 * e + d) : nb(10 * e + Math.floor(d / 10))}$ ${R}s${cent ? '' : ` et $${d % 10}$ ${pl(d % 10, 'centième')}`}. On en ajoute $${k}$ : cela fait $${cent ? nb(100 * e + d + k) : nb(10 * e + Math.floor(d / 10) + k)}$ ${R}s${cent ? '' : `, et toujours $${d % 10}$ ${pl(d % 10, 'centième')}`}.\n\nOn lit $${nb(y)}$.`,
fautes: uniques([
...(cent ? [] : [{ a: `${e},${Math.floor(d / 10) + k}${d % 10}`, m: 'Tu as écrit deux chiffres au rang des dixièmes. Dix dixièmes s\'échangent contre une unité.' }]),
...(cent && d + k > 99 ? [{ a: `${e},${d + k}`, m: 'Tu as ajouté comme si la partie décimale était un nombre entier à part. Dix centièmes font un dixième, dix dixièmes font une unité.' }] : []),
{ a: D(x + k / autre), m: `Tu as ajouté des ${NOM[autre]}s. Relis l'énoncé, puis repère le bon rang après la virgule.` },
{ a: D(x + k), m: `Tu as ajouté $${k}$ unités. Il s'agit de ${R}s : c'est à droite de la virgule.` },
{ a: D(y - (cent ? 0.1 : 1)), m: `Le chiffre des ${R}s est bon. As-tu fait l'échange quand on dépasse $9$ ?` }
])
});
},
() => {
const CIEL = [['Mercure', 57.9, 6], ['Vénus', 108.2, 6], ['la Terre', 149.6, 6], ['Mars', 227.9, 6], ['Jupiter', 778.5, 6], ['Saturne', 1.43, 9], ['Uranus', 2.87, 9], ['Neptune', 4.5, 9]];
const [t, x, z, u] = pick([
() => { const [p, v, k] = pick(CIEL); return [`La distance moyenne entre le Soleil et ${p} est d'environ`, v, k, 'de kilomètres']; },
() => [pick(['Une vidéo de tours de magie totalise', 'Une chanson à la mode totalise']), cherche(() => rnd(111, 985) / pick([10, 100]), (v) => !Number.isInteger(v)), 6, 'd\'écoutes'],
() => [pick(['La construction d\'un pont a coûté', 'La rénovation d\'un grand musée a coûté']), cherche(() => rnd(105, 985) / 10, (v) => !Number.isInteger(v)), 6, 'd\'euros'],
() => ['Un jeu gratuit a été téléchargé', rnd(105, 395, [200, 300]) / 100, 9, 'de fois']
])();
const T1 = /vidéo/.test(t) ? 'de vues' : u, mot = z === 6 ? pl(x, 'million') : pl(x, 'milliard'), M = Math.pow(10, z), n = Math.round(x * M), un = z === 6 ? 'million' : 'milliard', dec = String(x).split('.')[1] || '', simple = T1.replace(/^(de |d')/, '');
const phrase = (nombre, avant) => `${t} $${nombre}$ ${avant}`;
if (Math.random() < 0.6) return exo({
title: 'De très grands nombres écrits avec une virgule', skill: 'Écrire et lire un grand nombre donné en millions ou en milliards',
statement: `${phrase(nb(x), `${mot} ${T1}`)}. Écrire ce nombre ${simple === 'fois' ? '' : `${T1} `}en chiffres, sans le mot « ${un} ».`, answer: String(n),
hint1: `Combien de zéros y a-t-il dans un ${un} ? Le chiffre des unités de $${nb(x)}$ compte des ${un}s.`, hint2: `Un dixième de ${un}, c'est $${nb(M / 10)}$.`,
solution: `Un ${un}, c'est $${nb(M)}$. Dans $${nb(x)}$, le chiffre des unités compte donc des ${un}s, et celui des dixièmes des ${z === 6 ? 'centaines de milliers' : 'centaines de millions'}.\n\n$$${nb(x)} \\times ${nb(M)} = ${nb(n)}$$`,
fautes: uniques([
{ a: String(Math.round(n * Math.pow(10, dec.length))), m: `Tu as écrit tous les zéros du ${un} après les chiffres. Mais les chiffres après la virgule occupent déjà des rangs.` },
{ a: [String(n * 1000), D(n / 1000)], m: 'Compte les classes de trois chiffres : milliers, millions, milliards.' },
{ a: [String(n * 10), D(n / 10), D(n / 100), D(n / 1e4)], m: `Compte les chiffres : après celui qui compte les ${un}s, il doit y en avoir ${z}.` }
])
});
return exo({
title: 'De très grands nombres écrits avec une virgule', skill: 'Écrire et lire un grand nombre donné en millions ou en milliards',
statement: `${phrase(nb(n), simple)}. Combien cela fait-il de ${un}s ?${V}`, answer: D(x),
hint1: `Repère le chiffre qui compte les ${un}s, en groupant les chiffres par trois.`, hint2: `La virgule se place juste après le chiffre qui compte les ${un}s.`,
solution: `Dans $${nb(n)}$, la classe des ${un}s contient $${nb(Math.floor(x))}$. La virgule se place juste après, et les zéros de la fin sont inutiles :\n$$${nb(n)} = ${nb(x)} \\times ${nb(M)}$$\n\nCela fait $${nb(x)}$ ${mot}.`,
fautes: uniques([
{ a: String(Math.floor(x)), m: `Tu as compté les ${un}s entiers. Il y a encore des chiffres ensuite : écris-les après la virgule.` },
{ a: [D(x * 1000), D(x / 1000)], m: 'Compte les classes de trois chiffres : milliers, millions, milliards.' },
{ a: [D(x * 10), D(x / 10), D(x * 100), D(x / 100)], m: `La virgule n'est pas au bon endroit : elle vient juste après le chiffre qui compte les ${un}s.` },
{ a: String(n), m: `Tu as recopié le nombre. On demande combien de ${un}s il contient.` }
])
});
}
],
4: [
() => {
const S = (n) => [...String(n)].reduce((s, c) => s + +c, 0), ec = (p, r) => [0, 1, 2, 3].reduce((s, i) => s + Math.abs(Math.floor(p / 10 ** i) % 10 - Math.floor(r / 10 ** i) % 10), 0);
const [x, d] = cherche(() => [rnd(112, 589), rnd(112, 398)], ([p, e]) => p % 10 !== 0 && p !== e && !/0/.test(String(e)) && !/0$/.test(String(p + e)) && p + e < 1000 && S(e) !== ec(p, p + e) && S(e) >= 6), y = x + d, [i, j, k] = [...String(d)].map(Number);
return exo({
title: 'Défi : le moins d\'appuis possible', skill: 'Décomposer un écart en unités, dixièmes et centièmes',
statement: `Un compteur affiche $${nb(x / 100)}$. Il a trois boutons :\n\n- le premier ajoute $1$ ;\n- le deuxième ajoute $0{,}1$ ;\n- le troisième ajoute $0{,}01$.\n\nOn veut afficher exactement $${nb(y / 100)}$. Combien d'appuis faut-il **au minimum** ?`, answer: String(i + j + k),
hint1: 'De combien le nombre affiché doit-il augmenter en tout ?', hint2: `Il doit augmenter de $${nb(d / 100)}$. Quel bouton choisir d'abord pour aller vite ?`,
solution: `Il faut augmenter de $${nb(y / 100)} - ${nb(x / 100)} = ${nb(d / 100)}$.\n\nC'est $${i}$ ${pl(i, 'unité')}, $${j}$ ${pl(j, 'dixième')} et $${k}$ ${pl(k, 'centième')}. Dix appuis sur un bouton peuvent toujours être remplacés par un seul appui sur le bouton du rang supérieur : on utilise donc chaque bouton moins de dix fois.\n\nIl faut au minimum $${i} + ${j} + ${k} = ${i + j + k}$ appuis.`,
fautes: uniques([
{ a: D(d / 100), m: 'C\'est la quantité à ajouter en tout. On demande le nombre d\'appuis pour l\'ajouter.' },
{ a: String(d), m: 'C\'est le nombre d\'appuis avec le seul bouton $0{,}01$. Les autres boutons font avancer plus vite.' },
{ a: String(ec(x, y)), m: 'As-tu comparé les chiffres rang par rang ? Le compteur ne peut qu\'augmenter : calcule plutôt ce qu\'il faut ajouter en tout.' },
{ a: [String(10 * i + j + k), String(i + 10 * j + k)], m: 'On peut faire mieux : dix appuis sur un bouton s\'échangent contre un seul appui sur le bouton du rang supérieur.' }
])
});
},
() => {
const cache = pick(['d', 'c']), [e, a, b] = cherche(() => [rnd(2, 9), rnd(11, 29), rnd(11, 39)], ([, p, r]) => p % 10 !== 0 && r % 10 !== 0 && p !== r && (10 * p + r) % 10 !== 0), n = 100 * e + 10 * a + b, X = nb(n / 100), f = (v, d) => `\\dfrac{${v}}{${d}}`, rep1 = cache === 'd' ? a : b, unite = cache === 'd' ? 'dixième' : 'centième', connu = cache === 'd' ? b : 10 * a;
const reste = n - 100 * e, chif = cache === 'd' ? Math.floor(n / 10) % 10 : n % 10;
return exo({
title: 'Défi : le numérateur effacé', skill: 'Compléter une somme de fractions décimales',
statement: `Une goutte d'eau a effacé un numérateur :\n\n$${X} = ${e} + ${f(cache === 'd' ? '\\ldots' : a, 10)} + ${f(cache === 'd' ? b : '\\ldots', 100)}$\n\nQuel est le numérateur effacé ? *Il peut être plus grand que $10$.*`, answer: String(rep1),
hint1: `Écris tout en centièmes : combien de centièmes y a-t-il dans $${X}$ ?`, hint2: `Dans $${X}$, il y a $${nb(n)}$ centièmes. Enlève les $${100 * e}$ centièmes de la partie $${e}$, puis ceux de la fraction connue.`,
solution: `On compte en centièmes : $${nb(n)}$ centièmes en tout, dont $${100 * e}$ pour $${e}$ unités et $${connu}$ pour $${cache === 'd' ? f(b, 100) : f(a, 10)}$.\n\nIl reste $${nb(n)} - ${100 * e} - ${connu} = ${reste - connu}$ centièmes${cache === 'd' ? `, c'est-à-dire $${a}$ dixièmes` : ''}. Le numérateur effacé est $${rep1}$.`,
fautes: uniques([
{ a: String(chif), m: cache === 'd' ? 'C\'est le chiffre des dixièmes du nombre. Mais l\'autre fraction contient aussi des dixièmes : compte tout en centièmes.' : 'C\'est le chiffre des centièmes du nombre. Essaie-le : en ajoutant tout, retrouves-tu le nombre de départ ?' },
{ a: cache === 'd' ? [String(10 * a), D(a / 10)] : [D(b / 10), D(b / 100)], m: `Relis le dénominateur : on cherche un nombre de ${unite}s.` },
{ a: cache === 'd' ? [D(reste / 10), String(Math.floor(reste / 10))] : [String(reste)], m: 'Tu as enlevé les unités. Il faut aussi enlever la fraction qui est encore lisible.' },
{ a: String(n), m: 'C\'est le nombre total de centièmes. Il faut enlever ce que l\'on connaît déjà.' },
{ a: cache === 'c' ? [String(reste - a)] : [String(reste - b)], m: 'Fais attention aux unités : un dixième vaut $10$ centièmes. Compte tout en centièmes, puis réponds avec le bon dénominateur.' }
])
});
},
() => {
const k = 3, D1 = cherche(() => Array.from({ length: k }, () => rnd(1, 9)), (l) => new Set(l).size === k && l[0] !== l[k - 1]), der = Math.random() < 0.6, tr = cherche(() => D1.map(() => (Math.random() < 0.3 ? 100 : 10)), (l) => l.filter((x) => x === 100).length <= (der ? 1 : 0));
const lignes = ['mettre N à 0']; let v = 0, z = 0; const etapes = [];
D1.forEach((c, i) => { lignes.push(`ajouter ${c} à N`); v = net(v + c); if (i < k - 1 || !der) { lignes.push(`mettre N à N / ${tr[i]}`); v = net(v / tr[i]); z += Math.log10(tr[i]); } etapes.push(`$${nb(v)}$`); });
const l = [...D1].reverse(), inv = D1.join(''), s = D1.reduce((p, c) => p + c, 0), dir = l.join(''), env = (t) => (der ? `${t[0]},${t.slice(1)}` : `0,${t}`);
return exo({
title: 'Défi : un programme qui fabrique un nombre', skill: 'Suivre un programme et la valeur des chiffres',
statement: `Voici un programme. Le signe / veut dire « divisé par ».${programme(lignes)}Quelle est la valeur de N à la fin ?${V}`, answer: D(v),
hint1: 'Note la valeur de N après chaque ligne. Diviser par $10$, c\'est décaler chaque chiffre d\'un rang vers la droite.', hint2: `Après les trois premières lignes, N vaut $${nb(net(D1[0] / tr[0]))}$.`,
solution: `On suit la valeur de N, un chiffre après l'autre : ${etapes.join(', puis ')}.\n\nÀ la fin, N vaut $${nb(v)}$. Le premier chiffre ajouté est celui qui a reculé le plus loin après la virgule.`,
fautes: uniques([
{ a: env(inv), m: 'Tu as écrit les chiffres dans l\'ordre du programme. Le premier chiffre ajouté est divisé plusieurs fois : où se retrouve-t-il ?' },
...(tr.slice(0, der ? k - 1 : k).includes(100) ? [{ a: env(dir), m: 'Regarde les divisions : l\'une d\'elles est par $100$. Le chiffre recule alors de deux rangs.' }] : []),
{ a: String(s), m: 'Tu as seulement ajouté les chiffres. À chaque division, N change de valeur.' },
...(der ? [] : [{ a: [D(v * tr[k - 1])], m: 'As-tu suivi la dernière ligne du programme ? Elle change encore N.' }]),
...(der ? [{ a: [D(v - D1[k - 1])], m: 'As-tu suivi la dernière ligne du programme ? Elle change encore N.' }] : [])
])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N1"] = "19e2f1";
