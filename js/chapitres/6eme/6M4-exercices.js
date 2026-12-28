// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6M4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const T = x => this._6tex(x), A = x => this._6ans(x);
const D = m => this._6mDur(m), Hr = m => this._6mHour(m);
const mk = (o, sk) => this._6mQ('6M4', t, o, sk);
if (t === 1) {
const st = this.randChoice(['tomin', 'tohm', 'tosec']);
if (st === 'tomin') {
const h = this.randInt(1, 6), m = this.randInt(1, 59);
const txt = m === 0 ? `${h} h` : `${h} h ${m} min`;
return mk({
title: 'Convertir en minutes',
statement: `Convertir **${txt}** en minutes.`,
type: 'exact', answer: String(h * 60 + m), placeholder: 'Ex : 135',
hint1: 'Convertis d\'abord les heures en minutes, puis ajoute les minutes restantes.',
hint2: 'Une heure compte soixante minutes.',
solution: `**Étape 1 :** $${h}\\text{ h} = ${h} \\times 60\\text{ min} = ${h * 60}\\text{ min}$.\n**Étape 2 :** $$${h * 60} + ${m} = ${h * 60 + m}\\text{ min}$$ Donc ${txt} = **${h * 60 + m} min**.`,
_v: { k: '6M4.tomin', h, m }
}, 'Convertir');
}
if (st === 'tohm') {
let n;
do { n = this.randInt(65, 299); } while (n % 60 === 0);
const correct = D(n);
const wrong = [];
if (Math.floor(n / 100) >= 1 && n % 100 < 60) wrong.push(`${Math.floor(n / 100)} h ${n % 100} min`);
wrong.push(D(n + 60), D(n - 60), D(n + 10), D(n - 10));
const q = mk({
title: 'Convertir des minutes en heures et minutes',
statement: `À quelle durée correspondent **${n} minutes** ?`,
hint1: '1 h = 60 min : cherche combien de fois 60 « rentre » dans le nombre de minutes.',
hint2: `Division euclidienne de ${n} par 60.`,
solution: `$${n} = ${Math.floor(n / 60)} \\times 60 + ${n % 60}$, donc ${n} min = **${correct}**.\n(Attention : une heure ne compte pas 100 minutes !)`,
_v: { k: '6M4.tohm', n }
}, 'Convertir');
return this._6mcq(q, correct, wrong.filter(w => !/^-|^0 /.test(w)));
}
const m = this.randInt(1, 9), s = this.randInt(1, 59);
return mk({
title: 'Convertir en secondes',
statement: `Convertir **${m} min ${s} s** en secondes.`,
type: 'exact', answer: String(m * 60 + s), placeholder: 'Ex : 200',
hint1: 'Convertis d\'abord les minutes en secondes, puis ajoute les secondes restantes.',
hint2: '1 min = 60 s.',
solution: `**Étape 1 :** $${m}\\text{ min} = ${m} \\times 60\\text{ s} = ${m * 60}\\text{ s}$.\n**Étape 2 :** $$${m * 60} + ${s} = ${m * 60 + s}\\text{ s}$$ Donc ${m} min ${s} s = **${m * 60 + s} s**.`,
_v: { k: '6M4.tosec', m, s }
}, 'Convertir');
}
if (t === 2) {
const st = this.randChoice(['between', 'end', 'days']);
if (st === 'between') {
let s, d;
do { s = this.randInt(7 * 12, 18 * 12) * 5; d = this.randInt(8, 30) * 5; } while (s % 60 === 0 || (s + d) % 60 === 0);
return mk({
title: 'Calculer une durée en minutes',
statement: `Un match commence à **${Hr(s)}** et se termine à **${Hr(s + d)}** le même jour.\n**Combien de minutes a-t-il duré ?**`,
type: 'exact', answer: String(d), placeholder: 'Ex : 95',
hint1: 'Passe par une heure « ronde » intermédiaire.',
hint2: 'Durée = horaire de fin − horaire de début ; une heure compte soixante minutes. Méthode du « saut » : on complète d\'abord jusqu\'à l\'heure ronde.',
solution: `**Méthode du saut :** de ${Hr(s)} à ${Hr(Math.ceil(s / 60) * 60)} : ${Math.ceil(s / 60) * 60 - s} min` + (s + d > Math.ceil(s / 60) * 60 ? ` ; puis de ${Hr(Math.ceil(s / 60) * 60)} à ${Hr(s + d)} : ${s + d - Math.ceil(s / 60) * 60} min.\nTotal : $${Math.ceil(s / 60) * 60 - s} + ${s + d - Math.ceil(s / 60) * 60} = ${d}$ min.` : '.') + `\nLe match a duré ${d < 60 ? '' : `${D(d)}, soit `}**${d} min**.`,
_v: { k: '6M4.between', s, e: s + d }
}, 'Calculer');
}
if (st === 'end') {
const s = this.randInt(7 * 12, 17 * 12) * 5;
const d = this.randInt(15, 36) * 5;
const correct = Hr(s + d);
const q = mk({
title: 'Calculer un horaire de fin',
statement: `Un film dure **${D(d)}**. La séance commence à **${Hr(s)}**.\n**À quelle heure le film se termine-t-il ?**`,
hint1: 'Ajoute d\'abord les heures, puis les minutes.',
hint2: 'Si tu obtiens 60 minutes ou plus, convertis 60 min en 1 h.',
solution: `Horaire de fin = horaire de début + durée.\nOn ajoute ${D(d)} à ${Hr(s)} : cela fait ${Math.floor(s / 60) + Math.floor(d / 60)} h et ${s % 60 + d % 60} min` + (s % 60 + d % 60 >= 60 ? `, or ${s % 60 + d % 60} min = 1 h ${s % 60 + d % 60 - 60} min` : '') + `.\nLe film se termine à **${correct}**.`,
_v: { k: '6M4.end', s, d }
}, 'Calculer');
return this._6mcq(q, correct, [Hr(s + d + 40), Hr(s + d - 60), Hr(s + d + 60), Hr(s + d - 40)]);
}
const j = this.randInt(1, 6), h = this.randInt(1, 23);
return mk({
title: 'Jours et heures',
statement: `Convertir **${j} jour${j > 1 ? 's' : ''} et ${h} h** en heures.`,
type: 'exact', answer: String(24 * j + h), placeholder: 'Ex : 50',
hint1: 'Convertis d\'abord les jours en heures, puis ajoute les heures restantes.',
hint2: '1 jour = 24 h.',
solution: `**Étape 1 :** $${j}\\text{ j} = ${j} \\times 24\\text{ h} = ${24 * j}\\text{ h}$.\n**Étape 2 :** $$${24 * j} + ${h} = ${24 * j + h}\\text{ h}$$ Donc la durée vaut **${24 * j + h} h**.`,
_v: { k: '6M4.days', j, h }
}, 'Convertir');
}
if (t === 3) {
const st = this.randChoice(['betweenhm', 'start', 'sum']);
if (st === 'betweenhm') {
const s = this.randInt(6 * 12, 14 * 12) * 5 + this.randInt(0, 4);
let d;
do { d = this.randInt(70, 420); } while (d % 60 === 0);
const correct = D(d);
const q = mk({
title: 'Durée entre deux horaires',
statement: `Un train part à **${Hr(s)}** et arrive à **${Hr(s + d)}** le même jour.\n**Quelle est la durée du trajet ?**`,
hint1: 'Compte d\'abord jusqu\'à l\'heure ronde suivante, puis les heures entières, puis les minutes restantes.',
hint2: 'Durée = horaire d\'arrivée − horaire de départ ; 1 h = 60 min.',
solution: `**Étape 1 :** de ${Hr(s)} à ${Hr(Math.ceil(s / 60) * 60)} : ${Math.ceil(s / 60) * 60 - s} min.\n**Étape 2 :** de ${Hr(Math.ceil(s / 60) * 60)} à ${Hr(s + d)} : ${D(s + d - Math.ceil(s / 60) * 60)}.\n**Étape 3 :** en tout ${d} min ; or $${d} = ${Math.floor(d / 60)} \\times 60 + ${d % 60}$.\nLe trajet dure **${correct}**.`,
_v: { k: '6M4.betweenhm', s, e: s + d }
}, 'Calculer');
return this._6mcq(q, correct, [D(d + 40), D(d - 40), D(d + 60), D(d - 60)]);
}
if (st === 'start') {
const e = this.randInt(15 * 12, 20 * 12) * 5;
const d = this.randInt(14, 80) * 5;
const correct = Hr(e - d);
const q = mk({
title: 'Retrouver un horaire de début',
statement: `Une randonnée a duré **${D(d)}** et s'est terminée à **${Hr(e)}**.\n**À quelle heure a-t-elle commencé ?**`,
hint1: 'On remonte le temps : on soustrait la durée à l\'horaire de fin.',
hint2: 'Soustrais d\'abord les heures, puis les minutes (en « empruntant » 60 min si besoin).',
solution: `Horaire de début = horaire de fin − durée.\nOn retire ${D(d)} à ${Hr(e)}` + ((e % 60) < (d % 60) ? ` : comme ${e % 60} < ${d % 60}, on « emprunte » 1 h = 60 min, ${Hr(e)} = ${Math.floor(e / 60) - 1} h ${e % 60 + 60} min.` : '.') + `\nLa randonnée a commencé à **${correct}**.`,
_v: { k: '6M4.start', e, d }
}, 'Raisonner');
return this._6mcq(q, correct, [Hr(e - d + 40), Hr(e - d - 40), Hr(e - d + 60), Hr(e + d)]);
}
const a = this.randInt(20, 170), b = this.randInt(20, 170);
const correct = D(a + b);
const q = mk({
title: 'Additionner des durées',
statement: `Pour un devoir, Noé travaille **${D(a)}** le samedi et **${D(b)}** le dimanche.\n**Quelle est la durée totale de travail ?**`,
hint1: 'Additionne les heures entre elles et les minutes entre elles.',
hint2: '1 h = 60 min : si le total des minutes atteint 60 ou plus, on convertit 60 min en 1 h.',
solution: `**Étape 1 :** on convertit en minutes : ${D(a)} = ${a} min et ${D(b)} = ${b} min.\n**Étape 2 :** $${a} + ${b} = ${a + b}$ min.\n**Étape 3 :** $${a + b} = ${Math.floor((a + b) / 60)} \\times 60 + ${(a + b) % 60}$, soit **${correct}**.`,
_v: { k: '6M4.sum', a, b }
}, 'Calculer');
return this._6mcq(q, correct, [D(a + b + 40), D(a + b - 40), D(a + b + 60), D(a + b + 20)]);
}
const st = this.randChoice(['hms', 'night', 'dech', 'todec']);
if (st === 'hms') {
const h = this.randInt(1, 3), m = this.randInt(1, 59), s = this.randInt(1, 59);
return mk({
title: 'Tout en secondes',
statement: `Un marathonien court pendant **${h} h ${m} min ${s} s**.\n**Combien de secondes cela représente-t-il ?**`,
type: 'exact', answer: String(h * 3600 + m * 60 + s), placeholder: 'Ex : 4500',
hint1: 'Convertis séparément les heures et les minutes en secondes, puis additionne le tout.',
hint2: '1 h = 3 600 s et 1 min = 60 s.',
solution: `$$${h} \\times 3\\,600 + ${m} \\times 60 + ${s} = ${T(h * 3600)} + ${T(m * 60)} + ${s} = ${T(h * 3600 + m * 60 + s)}\\text{ s}$$`,
_v: { k: '6M4.hms', h, m, s }
}, 'Convertir');
}
if (st === 'night') {
const s = this.randInt(20 * 12, 23 * 12 + 11) * 5;
const d = this.randInt(13, 90) * 5;
const correct = Hr(s + d) + (s + d >= 1440 ? ' le lendemain' : '');
const q = mk({
title: 'Voyage de nuit',
statement: `Un car de nuit part à **${Hr(s)}** pour un trajet de **${D(d)}**.\n**À quelle heure arrive-t-il ?**`,
hint1: 'Compte d\'abord le temps qu\'il reste jusqu\'à minuit, puis le temps restant après minuit.',
hint2: 'Une journée compte 24 h : à minuit, on repasse à 0 h 00 et on change de jour.',
solution: `**Étape 1 :** de ${Hr(s)} à minuit : ${1440 - s} min.\n` + (s + d >= 1440 ? `**Étape 2 :** il reste $${d} - ${1440 - s} = ${s + d - 1440}$ min de trajet après minuit.\n` : `**Étape 2 :** le trajet (${d} min) se termine avant minuit.\n`) + `L'arrivée est à **${correct}**.`,
_v: { k: '6M4.night', s, d }
}, 'Raisonner');
const alt = (m) => Hr(m) + (m >= 1440 ? ' le lendemain' : '');
return this._6mcq(q, correct, [alt(s + d + 40), alt(s + d - 40), alt(s + d + 60), `${Math.floor((s + d) / 60)} h ${String((s + d) % 60).padStart(2, '0')}`]);
}
if (st === 'dech') {
const h = this.randInt(0, 4), qt = this.randChoice([1, 2, 3, 1, 2, 3]);
const tenth = Math.random() < 0.4 ? this.randChoice([1, 2, 3, 4, 6, 7, 8, 9]) : null;
const frac = tenth !== null ? tenth / 10 : qt / 4;
const val = this._6r(h + frac);
const res = this._6r(val * 60);
return mk({
title: 'Heures décimales et minutes',
statement: `Une course dure $${T(val)}\\text{ h}$.\n**Combien de minutes cela fait-il ?** *(Attention : $${T(val)}\\text{ h}$ ne signifie pas « ${h} h ${Math.round(frac * 100)} min » !)*`,
type: 'exact', answer: A(res), placeholder: 'Ex : 90',
hint1: '1 h = 60 min : on multiplie le nombre d\'heures par 60.',
hint2: '1 h = 60 min, donc une durée en heures décimales se convertit en minutes en la multipliant par 60.',
solution: `$1\\text{ h} = 60\\text{ min}$, donc on multiplie par 60 :\n$$${T(val)} \\times 60 = ${T(res)}\\text{ min}$$\nLa course dure **${T(res)} min**` + (h > 0 ? ` (soit ${h} h ${T(this._6r(frac * 60))} min).` : '.'),
_v: { k: '6M4.dech', val }
}, 'Convertir');
}
const h = this.randInt(0, 5), m = this.randChoice([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54]);
const res = this._6r(h + m / 60);
return mk({
title: 'Écrire une durée en heures décimales',
statement: `Écrire la durée **${h === 0 ? '' : `${h} h `}${m} min** en heures, sous forme d'un nombre décimal.`,
type: 'exact', answer: A(res), placeholder: 'Ex : 1,5',
hint1: 'Convertis d\'abord les minutes en fraction d\'heure, puis écris cette fraction sous forme décimale.',
hint2: '1 h = 60 min, donc 1 min = $\\frac{1}{60}$ h : un nombre de minutes se convertit en heures en le divisant par 60.',
solution: `$${m}\\text{ min} = ${m} \\div 60\\text{ h} = ${T(this._6r(m / 60))}\\text{ h}$, donc la durée vaut $${T(res)}\\text{ h}$.`,
_v: { k: '6M4.todec', h, m }
}, 'Convertir');
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M4'];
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
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
const hms = s => `${Math.floor(s / 3600)} h ${String(Math.floor(s / 60) % 60).padStart(2, '0')} min ${String(s % 60).padStart(2, '0')} s`;
G._6X_add('6M4', 1, function () {
const sub = this.randChoice(['s2a', 'm2a', 'm2s', 'a2s']), n = this.randInt(2, 9);
const d = {
s2a: { deb: `${n} siècles`, q: 'Combien d\'années cela fait-il ?', ans: n * 100, fin: 'ans', calc: `$1$ siècle $= 100$ ans, donc $${n} \\times 100 = ${this._6tex(n * 100)}$.` },
m2a: { deb: `${n} millénaires`, q: 'Combien d\'années cela fait-il ?', ans: n * 1000, fin: 'ans', calc: `$1$ millénaire $= 1\\,000$ ans, donc $${n} \\times 1\\,000 = ${this._6tex(n * 1000)}$.` },
m2s: { deb: `${n} millénaires`, q: 'Combien de siècles cela fait-il ?', ans: n * 10, fin: 'siècles', calc: `$1$ millénaire $= 1\\,000$ ans $= 10$ siècles, donc $${n} \\times 10 = ${n * 10}$.` },
a2s: { deb: `${n * 100} ans`, q: 'Combien de siècles cela fait-il ?', ans: n, fin: 'siècles', calc: `$1$ siècle $= 100$ ans, donc $${n * 100} \\div 100 = ${n}$.` }
}[sub];
return this._6mQ('6M4', 1, {
title: 'Siècles et millénaires',
statement: `Une période dure **${d.deb}**.\n**${d.q}**`,
type: 'exact', answer: String(d.ans), placeholder: 'Ex : 300',
hint1: 'Souviens-toi de la durée d\'un siècle et de celle d\'un millénaire.',
hint2: '1 siècle = 100 ans ; 1 millénaire = 1 000 ans.',
solution: `${d.calc}\nLa période dure **${this._6txt(d.ans)} ${d.fin}**.`,
_v: { k: '6M4.siecle', sub, n }
}, 'Calculer');
});
G._6X_origWeight('6M4', 1, 3);
G._6X_add('6M4', 1, function () {
const h = this.randInt(7, 18), m1 = this.randInt(1, 40), m2 = this.randInt(m1 + 5, 59);
const s = h * 60 + m1, e = h * 60 + m2;
const [act, pron] = this.randChoice([['Une séance de natation', 'elle'], ['Un cours de musique', 'il'], ['Une partie de jeu', 'elle'], ['Une réunion', 'elle']]);
return this._6mQ('6M4', 1, {
title: 'Durée dans une même heure',
statement: `${act} commence à **${Hr(s)}** et se termine à **${Hr(e)}**.\n**Combien de minutes a-t-${pron} duré ?**`,
type: 'exact', answer: String(e - s), placeholder: 'Ex : 25',
hint1: 'Les deux horaires sont dans la même heure : il suffit de comparer les minutes.',
hint2: 'Durée = horaire de fin − horaire de début.',
solution: `Les deux horaires sont dans la même heure (${h} h).\nDurée : $${m2} - ${m1} = ${e - s}$ min.\nL'activité a duré **${e - s} minutes**.`,
_v: { k: '6M4.samehour', s, e }
}, 'Calculer');
});
G._6X_add('6M4', 1, function () {
const w = this.randInt(1, 8), d = this.randInt(1, 6);
return this._6mQ('6M4', 1, {
title: 'Semaines et jours',
statement: `Des vacances durent **${w} semaine${w > 1 ? 's' : ''} et ${d} jour${d > 1 ? 's' : ''}**.\n**Combien de jours cela fait-il en tout ?**`,
type: 'exact', answer: String(7 * w + d), placeholder: 'Ex : 16',
hint1: 'Convertis d\'abord les semaines en jours, puis ajoute les jours restants.',
hint2: '1 semaine = 7 jours.',
solution: `**Étape 1 :** $${w} \\times 7 = ${7 * w}$ jours.\n**Étape 2 :** $${7 * w} + ${d} = ${7 * w + d}$ jours.\nLes vacances durent **${7 * w + d} jours**.`,
_v: { k: '6M4.semaines', w, d }
}, 'Convertir');
});
G._6X_add('6M4', 2, function () {
const d = this.randChoice([2, 3, 4, 6, 7, 8, 9]), h = this.randChoice([0, 0, 0, 1, 2]);
const val = this._6r(h + d / 10), res = (h * 10 + d) * 6;
const tx = v => this._6tex(v);
return this._6mQ('6M4', 2, {
title: 'Des dixièmes d\'heure',
statement: `Une activité dure $${tx(val)}\\text{ h}$.\n**Combien de minutes cela fait-il ?**`,
type: 'exact', answer: String(res), placeholder: 'Ex : 18',
hint1: 'Cherche d\'abord combien de minutes vaut un dixième d\'heure.',
hint2: '$0{,}1\\text{ h} = 6\\text{ min}$ : compte les dixièmes d\'heure.',
solution: `$1\\text{ h} = 60\\text{ min}$, donc $0{,}1\\text{ h} = 60 \\div 10 = 6\\text{ min}$.\n$$${tx(val)}\\text{ h} = ${h * 10 + d} \\times 6\\text{ min} = ${res}\\text{ min}$$`,
_v: { k: '6M4.dixh', h, d }
}, 'Convertir');
});
G._6X_add('6M4', 2, function () {
const X = Math.random() < 0.25 ? this.randInt(11, 20) * 100 : this.randInt(1001, 2099);
const ans = Math.ceil(X / 100), lo = (ans - 1) * 100 + 1, hi = ans * 100;
const rom = n => 'X'.repeat(Math.floor(n / 10)) + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n % 10];
return this._6mQ('6M4', 2, {
title: 'Retrouver le siècle',
statement: `**En quel siècle se situe l'année ${X} ?**\nRépondre par un nombre : par exemple, $5$ pour le Ve siècle.`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 5',
hint1: 'Le premier siècle va de l\'an 1 à l\'an 100, et chaque siècle dure 100 ans.',
hint2: `Cherche le premier multiple de 100 supérieur ou égal à ${X}.`,
solution: `Le siècle qui contient l'année ${X} va de ${lo} à ${hi}, et $${hi} = ${ans} \\times 100$.\nC'est le **${rom(ans)}e siècle**.`,
_v: { k: '6M4.sieclean', X }
}, 'Raisonner');
});
G._6X_origWeight('6M4', 2, 3);
G._6X_add('6M4', 2, function () {
const n = this.randInt(2, 5), c = this.randChoice([15, 20, 25, 30, 35, 40, 45]);
const x = this.randInt(65, 110);
const tot = n * c + x;
const nom = this.randChoice(PRENOMS);
return this._6mQ('6M4', 2, {
title: 'Durée totale de plusieurs activités',
statement: `Cette semaine, ${nom} a fait ${n} séances de révision de **${c} min** chacune et une longue séance de **${D(x)}**.\n**Combien de minutes a-t-${/^(Léa|Inès|Jade|Chloé|Lina|Zoé)$/.test(nom) ? 'elle' : 'il'} révisé en tout ?**`,
type: 'exact', answer: String(tot), placeholder: 'Ex : 150',
hint1: 'Convertis tout en minutes avant d\'additionner.',
hint2: '1 h = 60 min ; pour plusieurs séances identiques, on peut multiplier.',
solution: `**Étape 1 :** séances courtes : $${n} \\times ${c} = ${n * c}$ min.\n**Étape 2 :** ${D(x)} $= 60 + ${x - 60} = ${x}$ min.\n**Étape 3 :** $${n * c} + ${x} = ${tot}$ min.\nDurée totale : **${tot} minutes** (soit ${D(tot)}).`,
_v: { k: '6M4.seances', n, c, x }
}, 'Calculer');
});
G._6X_add('6M4', 2, function () {
const mois = this.randChoice(['janvier', 'mars', 'mai', 'octobre', 'décembre']);
const d1 = this.randInt(1, 15), d2 = this.randInt(d1 + 3, 31);
return this._6mQ('6M4', 2, {
title: 'Compter des jours sur un calendrier',
statement: `Une exposition ouvre le **${d1 === 1 ? '1er' : d1} ${mois}** au matin et ferme le **${d2} ${mois}** au matin.\n**Combien de jours s'écoulent entre l'ouverture et la fermeture ?**`,
type: 'exact', answer: String(d2 - d1), placeholder: 'Ex : 12',
hint1: 'Imagine un compteur qui avance d\'un jour chaque matin : combien de fois avance-t-il ?',
hint2: 'D\'un même moment d\'un jour au même moment du lendemain, il s\'écoule un jour : la durée est la différence des dates.',
solution: `Du ${d1 === 1 ? "1er" : d1} au ${d2} ${mois}, au même moment de la journée, il s'écoule $${d2} - ${d1} = ${d2 - d1}$ jours.\n*(Attention : on ne compte pas « les cases » du calendrier, ce qui donnerait ${d2 - d1 + 1}.)*\nRéponse : **${d2 - d1} jours**.`,
_v: { k: '6M4.calendrier', d1, d2 }
}, 'Raisonner');
});
G._6X_add('6M4', 3, function () {
const bis = Math.random() < 0.5;
const Y = bis ? this.randChoice([2024, 2028, 2032]) : this.randChoice([2025, 2026, 2027, 2029, 2030]);
const nf = bis ? 29 : 28;
let d1, d2, res;
do { d1 = this.randInt(8, 27); d2 = this.randInt(2, 19); res = nf - d1 + d2; } while (res === d1);
return this._6mQ('6M4', 3, {
title: 'Compter les jours autour de février',
statement: `L'année ${Y} ${bis ? 'est' : 'n\'est pas'} bissextile.\nCette année-là, **combien de jours s'écoulent du ${d1} février au ${d2} mars ?**`,
type: 'exact', answer: String(res), placeholder: 'Ex : 16',
hint1: 'Compte d\'abord les jours jusqu\'au dernier jour de février, puis ajoute les jours de mars.',
hint2: `Cherche le nombre de jours de février cette année-là, retire ${d1}, puis ajoute ${d2}.`,
solution: `**Étape 1 :** en ${Y}, février compte ${nf} jours. Du ${d1} au ${nf} février : $${nf} - ${d1} = ${nf - d1}$ jour${nf - d1 > 1 ? 's' : ''}.\n**Étape 2 :** on ajoute les ${d2} jours de mars : $${nf - d1} + ${d2} = ${res}$.\nIl s'écoule **${res} jours**.`,
_v: { k: '6M4.bissextile', bis, d1, d2 }
}, 'Modéliser');
});
G._6X_origWeight('6M4', 3, 3);
G._6X_add('6M4', 3, function () {
const stops = this.shuffle(['Gare', 'Mairie', 'Collège', 'Piscine', 'Marché', 'Hôpital', 'Stade', 'Musée']).slice(0, 5);
let times;
do {
times = [this.randInt(7 * 60 + 30, 17 * 60 + 40)];
for (let i = 1; i < 5; i++) times.push(times[i - 1] + this.randInt(4, 19));
} while (Math.floor(times[0] / 60) === Math.floor(times[4] / 60));
let i, j;
do { i = this.randInt(0, 3); j = this.randInt(i + 1, 4); } while (Math.floor(times[i] / 60) === Math.floor(times[j] / 60) || j - i < 2 || j - i === 4);
const rows = stops.map((st, k) => `\\text{${st}} & ${Math.floor(times[k] / 60)}\\text{ h }${String(times[k] % 60).padStart(2, '0')}`).join(' \\\\ \\hline ');
const table = `$$\\begin{array}{|l|c|}\\hline \\text{Arrêt} & \\text{Horaire} \\\\ \\hline ${rows} \\\\ \\hline \\end{array}$$`;
const hr = Math.ceil(times[i] / 60) * 60;
return this._6mQ('6M4', 3, {
title: "Lire une fiche d'horaires de bus",
statement: `Voici les horaires de passage d'un bus :\n${table}\n**Combien de minutes dure le trajet entre l'arrêt « ${stops[i]} » et l'arrêt « ${stops[j]} » ?**`,
type: 'exact', answer: String(times[j] - times[i]), placeholder: 'Ex : 23',
hint1: 'Repère les deux horaires dans le tableau, puis compte les minutes en passant par l\'heure ronde.',
hint2: 'Durée = horaire d\'arrivée − horaire de départ. Méthode du « saut » : on complète jusqu\'à l\'heure ronde, puis on ajoute les minutes restantes.',
solution: `Départ de « ${stops[i]} » à ${Hr(times[i])}, arrivée à « ${stops[j]} » à ${Hr(times[j])}.\n` +
`**Étape 1 :** de ${Hr(times[i])} à ${Hr(hr)} : ${hr - times[i]} min.\n**Étape 2 :** de ${Hr(hr)} à ${Hr(times[j])} : ${times[j] - hr} min.\n` +
`Total : $${hr - times[i]} + ${times[j] - hr} = ${times[j] - times[i]}$. Le trajet dure **${times[j] - times[i]} minutes**.`,
_v: { k: '6M4.bus', ti: times[i], tj: times[j] }
}, 'Calculer');
});
G._6X_add('6M4', 3, function () {
const n = this.randInt(3, 4), c = this.randChoice([40, 45, 50, 55]), r = this.randChoice([10, 15, 20]);
const s = 8 * 60 + this.randChoice([0, 5, 10, 15, 30]);
const e = s + n * c + r;
return this._6mQ('6M4', 3, {
title: "Problème d'emploi du temps",
statement: `Le matin, les cours commencent à **${Hr(s)}** et se terminent à **${Hr(e)}**. Il y a ${n} cours de même durée et une seule récréation de **${r} min**, sans autre pause.\n**Combien de minutes dure un cours ?**`,
type: 'exact', answer: String(c), placeholder: 'Ex : 55',
hint1: 'Calcule la durée totale de la matinée en minutes, retire la récréation, puis partage entre les cours.',
hint2: '1 h = 60 min. Durée = horaire de fin − horaire de début.',
solution: `**Étape 1 :** de ${Hr(s)} à ${Hr(e)}, il s'écoule ${D(e - s)}, soit $${e - s}$ min.\n**Étape 2 :** sans la récréation : $${e - s} - ${r} = ${n * c}$ min.\n**Étape 3 :** $${n * c} \\div ${n} = ${c}$.\nUn cours dure **${c} minutes**.`,
_v: { k: '6M4.edt', s, e, r, n }
}, 'Modéliser');
});
G._6X_add('6M4', 3, function () {
const st = this.randInt(9 * 3600, 11 * 3600);
const d = this.randInt(300, 1700);
const et = st + d;
const nom = this.randChoice(PRENOMS);
return this._6mQ('6M4', 3, {
title: 'Durée en secondes (chronométrage)',
statement: `Lors d'une course, ${nom} part à **${hms(st)}** et franchit la ligne d'arrivée à **${hms(et)}**.\n**Quelle est la durée de sa course, en secondes ?**`,
type: 'exact', answer: String(d), placeholder: 'Ex : 754',
hint1: 'Calcule l\'écart en minutes et secondes (en « empruntant » 60 s si besoin), puis convertis en secondes.',
hint2: '1 min = 60 s et 1 h = 60 min = 3 600 s.',
solution: `Écart entre les deux horaires : ${Math.floor(d / 60)} min ${d % 60} s.\n$$${Math.floor(d / 60)} \\times 60 + ${d % 60} = ${this._6tex(Math.floor(d / 60) * 60)} + ${d % 60} = ${this._6tex(d)}\\text{ s}$$\nLa course a duré **${this._6txt(d)} secondes**.`,
_v: { k: '6M4.chrono', st, et }
}, 'Calculer');
});
G._6X_origWeight('6M4', 4, 4);
G._6X_add('6M4', 4, function () {
const s = this.randInt(20 * 12, 23 * 12 + 9) * 5;
const a = Math.max(1440 + this.randInt(4 * 12, 9 * 12) * 5, s + 420);
const esc = this.randInt(4, 18) * 5;
const vol = a - s - esc;
const ville = vol < 420 ? 'Dakar' : vol < 480 ? 'Montréal' : vol < 600 ? 'Nairobi' : 'Bangkok';
return this._6mQ('6M4', 4, {
title: 'Voyage avec escale',
statement: `Un avion pour ${ville} décolle à **${Hr(s)}** et arrive à destination le lendemain à **${Hr(a)}** (horaires de Paris). Pendant le voyage, il fait une escale de **${D(esc)}** au sol.\n**Combien de minutes l'avion a-t-il passées en vol ?**`,
type: 'exact', answer: String(vol), placeholder: 'Ex : 425',
hint1: 'Calcule d\'abord la durée totale du voyage en passant par minuit, puis retire l\'escale.',
hint2: 'Une journée compte 24 h ; à minuit, on repasse à 0 h 00. 1 h = 60 min.',
solution: `**Étape 1 :** de ${Hr(s)} à minuit : ${1440 - s} min ; de minuit à ${Hr(a)} : ${a - 1440} min.\nDurée totale : $${1440 - s} + ${a - 1440} = ${a - s}$ min.\n**Étape 2 :** on retire l'escale : $${a - s} - ${esc} = ${vol}$.\nL'avion a volé **${vol} minutes** (soit ${D(vol)}).`,
_v: { k: '6M4.escale', s, a, esc }
}, 'Modéliser');
});
G._6X_add('6M4', 4, function () {
const F = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [5, 6], [1, 10], [1, 12]];
let f1, f2;
do { f1 = this.randChoice(F); f2 = this.randChoice(F); } while (f1 === f2 || (f1[0] === 1 && f2[0] === 1));
const m1 = 60 * f1[0] / f1[1], m2 = 60 * f2[0] / f2[1];
const fr = f => `\\frac{${f[0]}}{${f[1]}}`;
return this._6mQ('6M4', 4, {
title: "Fractions d'heure",
statement: `Un randonneur marche pendant $${fr(f1)}$ d'heure, fait une pause, puis marche encore pendant $${fr(f2)}$ d'heure.\n**Combien de minutes a-t-il marché en tout ?**`,
type: 'exact', answer: String(m1 + m2), placeholder: 'Ex : 50',
hint1: 'Convertis chaque fraction d\'heure en minutes, puis additionne.',
hint2: 'Une heure compte soixante minutes : prendre $\\frac{a}{b}$ d\'heure, c\'est diviser ce nombre de minutes par $b$, puis multiplier par $a$.',
solution: `**Étape 1 :** $${fr(f1)}$ h $= 60 \\div ${f1[1]} \\times ${f1[0]} = ${m1}$ min.\n**Étape 2 :** $${fr(f2)}$ h $= 60 \\div ${f2[1]} \\times ${f2[0]} = ${m2}$ min.\n**Étape 3 :** $${m1} + ${m2} = ${m1 + m2}$.\nIl a marché **${m1 + m2} minutes**.`,
_v: { k: '6M4.frach', f1, f2 }
}, 'Calculer');
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6M4() {
let h1, h2, m1, m2, m;
do { h1 = rnd(1, 3); h2 = rnd(1, 3); m1 = rnd(6, 11) * 5; m2 = rnd(6, 11) * 5; m = m1 + m2; } while (m < 75 || m > 95);
const f = rnd(1, 3), h = h1 + h2, x = f === 1 ? m + pick([10, -10]) : m, y = f === 2 ? x - 40 : x - 60, u = f === 3 ? h : h + 1, d2 = (z) => String(z).padStart(2, '0');
const total = h * 60 + m;
return {
type: 'relations', sujet: 'ajouter des durées', intro: `Un trajet dure $${h1}$ h $${m1}$ min, puis un autre $${h2}$ h $${m2}$ min. ${nom()} calcule la durée totale.`, fausse: f,
lignes: [{ t: `$${h1}$ h $${m1}$ min $+ ${h2}$ h $${m2}$ min $= ${h}$ h $${x}$ min`, c: `${total} = ${h * 60 + x}` }, { t: `$${x}$ min $= 1$ h $${d2(y)}$ min`, c: `${x} = ${60 + y}` }, { t: `La durée totale est $${u}$ h $${d2(y)}$ min.`, c: `${u * 60 + y} = ${(h + 1) * 60 + y}` }],
pourquoi: [`Pour les minutes, $${m1} + ${m2} = ${m}$, et non $${x}$.`, `Une heure compte $60$ minutes, et non $100$ : $${m} - 60 = ${m - 60}$, donc $${m}$ min $= 1$ h $${d2(m - 60)}$ min.`, `On ajoute l'heure trouvée à la ligne 2 : $${h} + 1 = ${h + 1}$ h.`][f - 1],
correction: `La durée totale est $${h + 1}$ h $${d2(m - 60)}$ min, soit $${total}$ min.`,
demande: 'Quelle est la durée totale, en minutes ?', reponse: total, cible: String(total),
indice: 'Refais chaque ligne : la somme, la conversion, puis le regroupement.', indice2: 'Convertis les deux durées en minutes, puis ajoute-les.'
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const range = (n) => [...Array(n).keys()];
const N = '\u00a0', deux = (n) => String(n).padStart(2, '0');
const H = (m) => { m = ((m % 1440) + 1440) % 1440; return `${Math.floor(m / 60)}${N}h${m % 60 ? N + deux(m % 60) : ''}`; };
const D = (m) => [m >= 60 ? `${Math.floor(m / 60)}${N}h` : '', m % 60 ? `${m % 60}${N}min` : ''].filter(Boolean).join(N) || `0${N}min`;
const bout = (x, y, a, d) => [x + d * Math.sin(a * Math.PI / 30), y - d * Math.cos(a * Math.PI / 30)];
const cadran = (x, y, R, h, m) => cercle(x, y, R, { w: 2.2 })
+ range(60).filter((k) => R > 60 || k % 5 === 0).map((k) => L(...bout(x, y, k, R - 2), ...bout(x, y, k, R - (k % 5 ? 5 : R > 60 ? 9 : 6)), { w: k % 5 ? 0.8 : 1.6, c: k % 5 ? C.gris : C.encre })).join('')
+ range(12).map((k) => { const [a, b] = bout(x, y, 5 * (k + 1), R - (R > 60 ? 19 : 15)); return T(a, b + 5, k + 1, { t: R > 60 ? 14 : 13 }); }).join('')
+ L(x, y, ...bout(x, y, m, R * (R > 60 ? 0.66 : 0.56)), { c: C.bleu, w: 3 }) + L(x, y, ...bout(x, y, (h % 12) * 5 + m / 12, R * (R > 60 ? 0.42 : 0.36)), { c: C.orange, w: 5 }) + point([x, y]);
const suivant = (h) => (h % 12) + 1;
const dites = (h, m) => `La petite aiguille est ${m ? `entre ${h} et ${suivant(h)}` : `sur ${h}`}. La grande aiguille est sur le ${m / 5 || 12}.`;
const horloge = (h, m, R = 80) => fig(`Horloge à aiguilles. ${dites(h, m)}`, cadran(R + 2, R + 2, R, h, m));
const sauts = (O, X, S) => fig(`Ligne du temps, pas à l'échelle. ${S.map((s, i) => `De ${O[i]} à ${O[i + 1]} : ${s === '?' ? 'durée à trouver' : s}.`).join(' ')}`, L(0, 60, X[X.length - 1] + 14, 60)
+ O.map((h, i) => L(X[i], 54, X[i], 66) + T(X[i], 84, h, { t: 14 })).join('')
+ S.map((s, i) => { const a = X[i] + 3, b = X[i + 1] - 3, c = (a + b) / 2; return `<path d="M${a} 52 Q${c} 8 ${b} 52" fill="none" stroke="${C.bleu}" stroke-width="2"/>` + L(b, 52, b - 9, 47, { c: C.bleu }) + L(b, 52, b - 1, 42, { c: C.bleu }) + T(c, 21, s, { t: 14, c: C.bleu, g: 700 }); }).join(''));
const minutes = (s) => { const h = /(\d+)\s*h/.exec(s), m = /(\d+)\s*min/.exec(s) || /h\s*(\d+)/.exec(s); return (h ? 60 * h[1] : 0) + (m ? Number(m[1]) : 0); };
const gras = (s) => [...s.replace(/\u00a0/g, ' ').matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]);
const cent = (m) => Math.floor(m / 60) * 100 + m % 60;
const BASE = 'Une heure compte $60$ minutes, et non $100$. On ne calcule pas avec des horaires comme avec des nombres décimaux.';
const VERIF = (k, m) => ({ a: k, m });
const LIGNE = 'En partant de ce qui est écrit au-dessus, cette ligne est bien calculée. Refais de la même façon le calcul des autres lignes.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6M4(q, o) {
const S = String(q.statement).replace(/\u00a0/g, ' '), B = gras(S), n = o.nombres(S), choix = (f) => (q.options || []).map((t) => { const m = f(t, minutes(t)); return m && { a: t, m }; }).filter(Boolean);
switch (String(q.title).replace(/^Défi : /, '').replace(/’/g, '\'')) {
case 'Convertir en minutes': {
const [h, m = 0] = n;
return [{ a: String(h * 100 + m), m: 'Tu as compté $100$ minutes par heure. Une heure compte $60$ minutes.' }]
.concat(m ? [{ a: String(h * 60), m: 'Les heures sont bien converties. Il reste à ajouter les minutes.' }, { a: String(h + m), m: 'Tu as additionné des heures et des minutes. Convertis d\'abord les heures en minutes.' }] : []);
}
case 'Convertir en secondes': {
const [m, s] = n;
return [{ a: String(m * 100 + s), m: 'Tu as compté $100$ secondes par minute. Une minute compte $60$ secondes.' }, { a: String(m * 60), m: 'Les minutes sont bien converties. Il reste à ajouter les secondes.' },
{ a: String(m + s), m: 'Tu as additionné des minutes et des secondes. Convertis d\'abord les minutes en secondes.' }];
}
case 'Durée dans une même heure': {
const [a, b] = B.map((t) => minutes(t) % 60);
return [{ a: String(a + b), m: 'Tu as additionné les minutes des deux horaires. On cherche le temps écoulé entre les deux : c\'est un écart.' }, { a: String(b), m: 'C\'est le temps écoulé depuis l\'heure ronde. L\'activité a commencé plus tard.' }];
}
case 'Semaines et jours': {
const [w, d] = n;
return [{ a: String(w * 7), m: 'Les semaines sont bien converties. Il reste à ajouter les jours en plus.' }, { a: String(w + d), m: 'Tu as additionné des semaines et des jours. Convertis d\'abord les semaines en jours.' },
{ a: [String(w * 5 + d), String(w * 10 + d)], m: 'Compte tous les jours d\'une semaine, du lundi au dimanche. Combien y en a-t-il ?' }];
}
case 'Siècles et millénaires': {
const x = n[0], v = /millénaire/.test(B[0]);
if (/siècles/.test(B[1])) return [{ a: v ? [String(x * 100), String(x * 1000)] : [String(x * 100), String(x / 10), String(x / 1000)], m: v ? 'Cherche combien de siècles il y a dans **un** millénaire, puis multiplie.' : 'Un siècle dure cent ans : cherche combien de fois $100$ est contenu dans cette durée.' }];
return [{ a: String(x * (v ? 100 : 1000)), m: 'As-tu confondu un siècle et un millénaire ? « Siècle » : cent ans. « Millénaire » : mille ans.' }, { a: String(x * 10), m: 'C\'est dix ans pour chaque période. Un siècle et un millénaire durent bien plus longtemps.' }];
}
case 'Convertir des minutes en heures et minutes': {
const [x] = n;
return choix((t, v) => (v !== x && Math.floor(x / 100) * 60 + x % 100 === v ? 'Tu as lu les centaines comme des heures. Une heure compte $60$ minutes, et non $100$.' : v !== x && `Reconvertis pour contrôler : ${t}, c'est $${v}$ minutes, et non $${x}$.`));
}
case 'Jours et heures': {
const [j, h] = n;
return [{ a: String(24 * j), m: 'Les jours sont bien convertis. Il reste à ajouter les heures en plus.' }, { a: String(12 * j + h), m: 'C\'est ce qu\'on obtient avec $12$ heures par jour. Un jour compte le matin, l\'après-midi et la nuit.' },
{ a: [String(60 * j + h), String(100 * j + h), String(10 * j + h)], m: 'Combien d\'heures y a-t-il dans un jour, de minuit à minuit ?' }, { a: String(j + h), m: 'Tu as additionné des jours et des heures. Convertis d\'abord les jours en heures.' }];
}
case 'Calculer une durée en minutes': case 'Durée d\'un film': {
const [a, b] = q.title.startsWith('Durée') ? [1245, 1350] : B.map(minutes), d = b - a, r = Math.ceil(a / 60) * 60;
return [{ a: d < 60 ? String(cent(b) - cent(a)) : [String(cent(b) - cent(a)), String(cent(d))], m: BASE },
...(b - b % 60 > r ? [{ a: String(r - a + b % 60), m: 'As-tu compté les heures entières ? Entre les deux heures rondes, il peut s\'écouler une heure ou plus.' }] : []),
...(r < b && a % 60 ? [{ a: String(r - a), m: 'Tu t\'es arrêté à l\'heure ronde. Continue jusqu\'à l\'horaire de fin.' }] : []),
{ a: [String(d + 60), String(d - 60)], m: 'Il y a une heure d\'écart. Compte les heures une par une, d\'heure ronde en heure ronde.' }].filter((f) => f.a !== '');
}
case 'Retrouver le siècle': {
const x = Number(S.match(/année (\d+)/)[1]), k = Math.floor(x / 100);
return x % 100 ? [{ a: String(k), m: 'Le Ier siècle va de l\'an $1$ à l\'an $100$ : son numéro n\'est pas le nombre de centaines. Teste ta règle sur l\'an $50$.' }] : [{ a: String(k + 1), m: 'Le Ier siècle finit avec l\'an $100$, et le IIe commence en $101$. Une année qui finit par $00$ termine un siècle.' }];
}
case 'Calculer un horaire de fin': {
const [d, s] = B.map(minutes);
return choix((t, v) => v !== s + d && (v <= s ? 'Cet horaire est avant le début : il faut avancer dans le temps.' : `Contrôle : de ${H(s)} à ${t}, il s'écoule ${D(v - s)}, et non ${D(d)}.`));
}
case 'Des dixièmes d\'heure': {
const v = n[0], h = Math.floor(v), d = Math.round((v - h) * 10);
return [{ a: String(h * 60 + d * 10), m: 'Tu as compté $10$ minutes par dixième d\'heure. Partage $60$ minutes en dix parts égales.' }, { a: String(h * 60 + d), m: 'Le chiffre après la virgule compte des dixièmes d\'heure, pas des minutes.' },
{ a: o.decimal(v * 100), m: 'Tu as multiplié par $100$. Une heure compte $60$ minutes.' }].slice(0, h ? 3 : 2).concat(h ? [{ a: String(d * 6), m: 'La partie décimale est bien convertie. Il reste à ajouter les heures entières.' }] : []);
}
case 'Compter des jours sur un calendrier': {
const [a, b] = B.map((t) => parseInt(t, 10));
return [{ a: String(b - a + 1), m: 'Tu as compté le jour d\'arrivée **et** le jour de départ. On compte les passages d\'un matin au matin suivant.' }, { a: String(b - a - 1), m: 'Tu as compté seulement les jours placés entre les deux dates. On compte les passages d\'un matin au matin suivant.' },
{ a: String(a + b), m: 'Tu as additionné les deux dates. On cherche le temps qui les sépare.' }];
}
case 'Durée totale de plusieurs activités': {
const k = Number(S.match(/fait (\d+) séances/)[1]), [c, x] = B.map(minutes);
return [{ a: String(k * c), m: 'Ce sont les séances courtes seulement. Il reste à ajouter la longue séance.' }, { a: String(c + x), m: (k - 1) * c === 60 ? `Il manque une partie du temps. As-tu compté les $${k}$ séances courtes, et la longue séance en entier ?` : 'Tu as compté une seule séance courte. Combien y en a-t-il ?' },
{ a: String(k * c + 100 + x % 60), m: 'Dans la longue séance, tu as compté l\'heure pour $100$ minutes.' }, { a: String(k * c + x % 60), m: 'Dans la longue séance, tu as oublié l\'heure entière.' }];
}
case 'Trouver l\'erreur : ajouter des durées': return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: LIGNE }];
case 'Corriger l\'erreur : ajouter des durées': {
const fin = S.replace(/\$/g, '').split(/durée totale est/)[1] || '', v = minutes(fin);
return [{ a: [String(v), String(cent(v))], m: 'C\'est le résultat écrit dans le travail, qui contient une erreur. Refais le calcul.' }];
}
case 'Retrouver un horaire de début': {
const [d, e] = B.map(minutes);
return choix((t, v) => v !== e - d && (v >= e ? 'Cet horaire est après l\'arrivée : pour trouver le début, on recule dans le temps.' : `Contrôle : de ${t} à ${H(e)}, il s'écoule ${D(e - v)}, et non ${D(d)}.`));
}
case 'Durée entre deux horaires': {
const [s, e] = B.map(minutes);
return choix((t, v) => v !== e - s && `Contrôle : ${t} après ${H(s)}, il est ${H(s + v)}, et non ${H(e)}.`);
}
case 'Additionner des durées': {
const [a, b] = B.map(minutes);
return choix((t, v) => v !== a + b && `Contrôle : ${t}, c'est $${v}$ minutes. Convertis aussi les deux durées en minutes, puis compare leur somme.`);
}
case 'Durée en secondes (chronométrage)': {
const [a, b] = B.slice(0, 2).map((t) => { const [h, m, s] = t.match(/\d+/g).map(Number); return 3600 * h + 60 * m + s; }), d = b - a, M = Math.floor(b / 60) - Math.floor(a / 60), s = b % 60 - a % 60;
return [...(s < 0 ? [{ a: String(60 * M - s), m: 'Tu as retiré les secondes dans le mauvais sens. Quand il n\'y a pas assez de secondes, on change une minute en $60$ secondes.' }, { a: String(d + 60), m: 'Tu as changé une minute en $60$ secondes, mais cette minute n\'a pas été retirée.' }] : []),
{ a: [String(Math.floor(d / 60) * 100 + d % 60), String(60 * Math.floor(d / 60))], m: 'Relis ta dernière étape : une minute compte $60$ secondes, et il faut garder les secondes restantes.' }];
}
case 'Compter les jours autour de février': {
const [, a, b] = S.match(/du (\d+) février au (\d+) mars/).map(Number), f = /n'est pas/.test(S) ? 28 : 29, d = f - a + b;
return [{ a: [String(d + 1), String(d - 1)], m: 'Vérifie deux choses : le nombre de jours de février cette année-là, et le jour du départ, qui ne se compte pas.' }, { a: [30, 31].filter((x) => x > f + 1).map((x) => String(x - a + b)), m: 'Février est le mois le plus court. Combien a-t-il de jours cette année-là ?' },
{ a: String(Math.abs(b - a)), m: 'Tu as soustrait les deux numéros. Les dates sont dans deux mois différents : passe par la fin de février.' }, { a: String(a + b), m: 'Tu as additionné les deux numéros. Compte les jours qui **restent** en février, puis ceux de mars.' }];
}
case 'Lire une fiche d\'horaires de bus': {
const l = [...S.matchAll(/text\{([^{}]+)\} & (\d+)\\text\{ h \}(\d+)/g)].map((m) => [m[1], 60 * m[2] + Number(m[3])]), [x, y] = [...S.split('\\end{array}')[1].matchAll(/« ([^»]+) »/g)].map((m) => (l.find((k) => k[0] === m[1]) || [])[1]);
return [{ a: String(cent(y) - cent(x)), m: BASE }, { a: String(l[l.length - 1][1] - l[0][1]), m: 'C\'est la durée du premier au dernier arrêt. Relis les deux arrêts demandés.' }, { a: String(60 - x % 60), m: 'Tu t\'es arrêté à l\'heure ronde. Continue jusqu\'à l\'horaire du deuxième arrêt.' }];
}
case 'Problème d\'emploi du temps': {
const [s, e, r] = B.map(minutes), k = Number(S.match(/Il y a (\d+) cours/)[1]);
return [{ a: String(e - s - r), m: 'C\'est la durée de tous les cours réunis. Il reste à partager.' }, { a: String(e - s), m: 'C\'est la durée de toute la matinée, récréation comprise.' },
{ a: o.decimal((e - s) / k, 2), m: 'Tu as partagé toute la matinée, récréation comprise. La récréation n\'est pas un cours.' }];
}
case 'Voyage de nuit': {
const [s, d] = B.map(minutes);
return choix((t, v) => { const w = v + (/lendemain/.test(t) ? 1440 : 0); return w === s + d && v >= 1440 ? 'Une journée s\'arrête à $24$ h. Après minuit, les heures repartent de $0$.' : w !== s + d && `Contrôle : de ${H(s)} à ${t}, il s'écoule ${D(w - s)}, et non ${D(d)}.`; });
}
case 'Écrire une durée en heures décimales': {
const v = minutes(B[0]), h = Math.floor(v / 60), m = v % 60;
return [{ a: o.decimal(h + m / 100), m: 'Tu as mis les minutes après la virgule. Après la virgule, on écrit des dixièmes et des centièmes d\'**heure**, pas des minutes.' }, { a: String(v), m: 'C\'est la durée en minutes. On la demande en heures.' }]
.concat(h ? [{ a: o.decimal(m / 60), m: 'Les minutes sont bien converties. Il reste à ajouter les heures entières.' }] : []);
}
case 'Heures décimales et minutes': {
const v = n[0], h = Math.floor(v), f = Math.round((v - h) * 100);
return [{ a: String(h * 60 + f), m: 'Tu as lu la partie décimale comme des minutes. C\'est une partie d\'heure : multiplie-la par $60$.' }].concat(h ? [{ a: String(Math.round(v * 100)), m: 'Tu as multiplié par $100$. Une heure compte $60$ minutes.' }, { a: o.decimal(f * 0.6), m: 'La partie décimale est bien convertie. Il reste à ajouter les heures entières.' }] : []);
}
case 'Tout en secondes': {
const [h, m, s] = B[0].match(/\d+/g).map(Number);
return [{ a: String(h * 3600 + m * 60), m: 'Les heures et les minutes sont bien converties. Il reste à ajouter les secondes.' }, { a: String(h * 60 + m * 60 + s), m: 'Tu as converti les heures en **minutes** seulement. Combien de secondes y a-t-il dans une heure ?' },
{ a: String(h * 60 + m + s), m: 'Tu as additionné des minutes et des secondes. Convertis tout en secondes avant d\'ajouter.' }, { a: String(h * 3600 + m + s), m: 'Les heures sont bien converties. Les minutes doivent l\'être aussi, avant d\'ajouter.' }, { a: String(h * 10000 + m * 100 + s), m: 'Une heure compte $60$ minutes, et une minute $60$ secondes : on ne compte pas par centaines.' }];
}
case 'Voyage avec escale': {
const [s, e, x] = B.map(minutes), d = 1440 - s + e;
return [{ a: String(d), m: 'C\'est la durée du voyage entier. Pendant l\'escale, l\'avion est au sol.' }, { a: String(d + x), m: 'Tu as ajouté l\'escale. Pendant l\'escale, l\'avion ne vole pas.' }, { a: String(e - x), m: 'Tu as compté à partir de minuit. L\'avion a décollé avant.' }, { a: String(s - e), m: 'Tu as soustrait les deux horaires. L\'arrivée est le lendemain : compte jusqu\'à minuit, puis après minuit.' }];
}
case 'Fractions d\'heure': {
const F = o.fractions(S).slice(0, 2), v = F.map(([a, b]) => 60 * a / b);
return [{ a: v.map(String), m: 'C\'est l\'une des deux marches. Il reste à ajouter l\'autre.' }, { a: String(60 / F[0][1] + 60 / F[1][1]), m: 'Regarde les numérateurs : tu as pris une seule part à chaque fois.' }, { a: o.decimal(100 * (v[0] + v[1]) / 60, 1), m: 'Tu as compté $100$ minutes par heure. Une heure compte $60$ minutes.' }];
}
case 'Écriture décimale d\'une durée':
return [VERIF('1 h 75 min', 'La partie décimale ne donne pas des minutes : elle donne des centièmes d\'**heure**.'), VERIF('1 h 7 min 30 s', '$0{,}75$ h, c\'est trois quarts d\'heure. Combien de minutes cela fait-il ?'), VERIF('2 h 15 min', 'C\'est plus de $2$ heures. Or $1{,}75$ est plus petit que $2$.')];
case 'Heure d\'arrivée':
return [VERIF('15 h 75', 'Le calcul est commencé, mais $75$ min dépasse une heure : il faut convertir.'), VERIF('15 h 15', 'Quand on change $60$ min en une heure, il faut ajouter cette heure.'), VERIF('16 h 25', 'Refais la somme des minutes, puis retire $60$ min pour faire une heure.')];
case 'Course de relais':
return [{ a: '2160', m: 'Tu as converti les minutes seulement. Il reste à ajouter les secondes.' }, { a: '3740', m: 'Tu as compté $100$ secondes par minute. Une minute compte $60$ secondes.' }, { a: '176', m: 'Tu as additionné des minutes et des secondes. Convertis d\'abord les minutes.' }];
default: return [];
}
},
familles_6M4() {
return {
1: [
() => {
const mat = pick([true, false]), h = mat ? rnd(6, 11) : rnd(1, 6), m = 5 * cherche(() => rnd(1, 11), (k) => k !== h), p = mat ? 0 : 12, X = (a, b) => `${a + p}${N}h${N}${deux(b)}`;
return qcm({
title: 'Lire l\'heure sur un cadran', skill: 'Lire l\'heure sur une horloge à aiguilles',
statement: `C'est ${mat ? 'le matin' : h < 6 ? 'l\'après-midi' : 'le soir'}. Quelle heure cette horloge indique-t-elle ?${horloge(h, m)}`,
bon: X(h, m),
faux: [[X(m / 5, 5 * h % 60), 'Tu as échangé les deux aiguilles. La petite donne les heures, la grande donne les minutes.'],
[X(h, m / 5), `La grande aiguille est sur le $${m / 5}$, mais ce n'est pas $${m / 5}$ min. D'un nombre au suivant, il y a $5$ minutes.`],
[X(h + 1, m), `La petite aiguille est entre $${h}$ et $${suivant(h)}$. L'heure suivante n'est pas encore atteinte.`]],
hint1: 'Commence par la petite aiguille : quel nombre a-t-elle dépassé ?', hint2: `Pour les minutes, compte de $5$ en $5$, du $12$ jusqu'à la grande aiguille.${mat ? '' : ' L\'après-midi et le soir, ajoute $12$ aux heures.'}`,
solution: `La petite aiguille est entre $${h}$ et $${suivant(h)}$ : il est $${h}$ h passées.\n\nLa grande aiguille est sur le $${m / 5}$ : $${m / 5} \\times 5 = ${m}$ min.\n\n${mat ? '' : `C'est ${h < 6 ? 'l\'après-midi' : 'le soir'} : $${h} + 12 = ${h + 12}$. `}Il est **${X(h, m)}**.`
});
},
() => {
const h = rnd(1, 11), m = 5 * cherche(() => rnd(1, 11), (k) => k !== h && k !== 6 && 12 - k !== h), p = pick([0, 12]), F = (a, b) => horloge(a, b, 54).trim();
return qcm({
title: 'Choisir le bon cadran', skill: 'Placer les aiguilles d\'une horloge',
statement: `Il est **${h + p}${N}h${N}${deux(m)}**. Quelle horloge montre cette heure ?`,
bon: F(h, m),
faux: melange([[F(m / 5, 5 * h % 60), 'Les deux aiguilles sont échangées. C\'est la grande qui montre les minutes.'],
[F(h, 60 - m), 'Contrôle la grande aiguille : compte de $5$ en $5$ à partir du $12$, dans le sens de rotation des aiguilles.'],
[F(h + 1, m), `Regarde la petite aiguille : ici, elle a déjà dépassé le $${h + 1}$.`]]),
hint1: 'Où doit être la grande aiguille ? Compte de $5$ en $5$ à partir du $12$.', hint2: `${p && h ? `$${h + 12}$ h, c'est $${h}$ h de l'après-midi ou du soir. ` : ''}La petite aiguille est entre $${h}$ et $${suivant(h)}$.`,
solution: `$${m} \\div 5 = ${m / 5}$ : la grande aiguille est sur le $${m / 5}$.\n\n${p ? `$${h + 12} - 12 = ${h}$ : l` : 'L'}a petite aiguille a dépassé le $${h}$ et n'a pas encore atteint le $${suivant(h)}$.`
});
},
() => {
const [t, v] = pick([['un quart d\'heure', 15], ['une demi-heure', 30], ['trois quarts d\'heure', 45], ['une heure et quart', 75], ['une heure et demie', 90], ['une heure et trois quarts', 105], ['deux heures et quart', 135], ['deux heures et demie', 150], ['deux heures et trois quarts', 165]]), h = Math.floor(v / 60), m = v % 60, c = 100 * v / 60;
const p = prenom(), s = pick([`Un trajet en voiture dure **${t}**.`, `${p.nom} fait du vélo pendant **${t}**.`, `Une répétition de théâtre dure **${t}**.`, `${p.nom} jardine pendant **${t}**.`]);
return exo({
title: 'Une partie d\'heure en minutes', skill: 'Connaître la demi-heure et le quart d\'heure', statement: `${s} Combien de minutes cela fait-il ?`, answer: String(v),
hint1: 'Une heure compte $60$ minutes. Partage-la en deux ou en quatre.', hint2: `${m === 30 ? 'La moitié de $60$ est $30$.' : 'Un quart de $60$, c\'est $60 \\div 4 = 15$.'}${h ? ' N\'oublie pas les heures entières.' : ''}`,
solution: `${m === 30 ? 'Une demi-heure : $60 \\div 2 = 30$ min.' : m === 15 ? 'Un quart d\'heure : $60 \\div 4 = 15$ min.' : 'Un quart d\'heure : $60 \\div 4 = 15$ min. Trois quarts d\'heure : $3 \\times 15 = 45$ min.'}${h ? `\n\n${h === 1 ? 'Une heure entière : $60$ min.' : 'Deux heures : $120$ min.'} En tout, $${60 * h} + ${m} = ${v}$ min.` : `\n\nCela fait $${v}$ minutes.`}`,
fautes: [{ a: rep(c, 1), m: 'Tu as partagé $100$. Une heure compte $60$ minutes.' }].concat(h ? [{ a: String(m), m: 'C\'est la partie d\'heure seulement. Il reste à ajouter les heures entières.' }, { a: String(60 * h + c - 100 * h), m: 'Les heures entières sont bien converties. Mais la partie d\'heure se prend sur $60$ minutes, et non sur $100$.' }] : m === 45 ? [{ a: '15', m: 'C\'est un seul quart d\'heure. Combien y en a-t-il ?' }] : [])
});
},
() => {
const p = prenom(), h = rnd(2, 3), DU = [`Le trajet prend ${h}${N}h.`, `La randonnée a pris ${rnd(3, 5)}${N}h.`, `Le gâteau cuit pendant ${5 * rnd(6, 11)}${N}min.`, `${p.nom} a nagé ${5 * rnd(4, 9)}${N}min sans s'arrêter.`, `Il reste ${rnd(12, 25)}${N}min avant la récréation.`, `Le magasin ferme pendant 1${N}h${N}${pick([15, 30])}${N}min à midi.`];
const HO = [`Le magasin ouvre à ${rnd(9, 10)}${N}h.`, `Le train entre en gare à ${rnd(13, 17)}${N}h${N}${deux(rnd(1, 11) * 5)}.`, `Le soleil se couche à ${rnd(18, 20)}${N}h${N}${rnd(12, 55)}.`, `Le match commence à ${rnd(14, 16)}${N}h.`, `${p.nom} se lève à ${rnd(6, 7)}${N}h${N}${rnd(2, 9) * 5}.`, `Le bus passe à ${rnd(7, 8)}${N}h${N}${rnd(12, 55)}.`];
const k = rnd(1, 3);
return multi({
titre: 'Un horaire ou une durée', competence: 'Distinguer un horaire et une durée', sujet: 'Voici quatre phrases.', question: 'Quelles phrases donnent une durée ?',
propositions: melange([...tire(DU, k).map((t) => ({ t, v: true, p: 'Cette phrase répond à « Combien de temps ? » : c\'est une durée.' })), ...tire(HO, 4 - k).map((t) => ({ t, v: false, p: 'Cette phrase répond à « À quelle heure ? » : c\'est un horaire.' }))]),
indice: 'Une durée répond à la question « Combien de temps ? ».', indice2: 'Un horaire indique un instant : il répond à la question « À quelle heure ? ».'
});
}
],
2: [
() => {
const [h, a, k, b] = cherche(() => [rnd(7, 16), 5 * rnd(2, 10), rnd(1, 3), 5 * rnd(2, 10)], ([, x, z, y]) => x !== y && x + y !== 60 && x + y + 60 * z !== 100), s = 60 * h + 60 - a, d = a + 60 * k + b, O = [H(s), H(60 * h + 60), H(60 * (h + 1 + k)), H(s + d)], r = `${k}${N}h`;
const quoi = pick(['Une visite de château', 'Une sortie à vélo', 'Un tournoi de ping-pong', 'Un trajet en train']);
return exo({
title: 'Les sauts sur la ligne du temps', skill: 'Calculer une durée par sauts',
statement: `${quoi} commence à ${O[0]} et finit à ${O[3]}. On avance par sauts, d'heure ronde en heure ronde. Le dessin n'est pas à l'échelle.${sauts(O, [26, 112, 206, 290], ['?', r, '?'])}Quelle est la durée totale, **en minutes** ?`, answer: String(d),
hint1: `Trouve d'abord les deux sauts marqués « ? ».`, hint2: `${r}, c'est $${60 * k}$ min. Ajoute les trois sauts.`,
solution: `De ${O[0]} à ${O[1]} : $${a}$ min. De ${O[1]} à ${O[2]} : ${r}, soit $${60 * k}$ min. De ${O[2]} à ${O[3]} : $${b}$ min.\n\n$${a} + ${60 * k} + ${b} = ${d}$ : la durée totale est $${d}$ min.`,
fautes: [{ a: [String(cent(d)), String(cent(s + d) - cent(s)), String(100 * k + a + b)], m: 'Une heure compte $60$ minutes, et non $100$. Convertis les heures, puis ajoute.' }, { a: String(a + b), m: 'Ce sont les deux petits sauts. Ajoute aussi le grand saut du milieu.' },
{ a: [String(60 * k + a), String(60 * k + b)], m: 'Il manque un saut. Compte bien jusqu\'à l\'horaire de fin.' }, { a: String(60 * k), m: 'C\'est le grand saut seulement. Ajoute les deux sauts marqués « ? ».' }]
});
},
() => {
const mat = pick([true, false]), [h, m, e] = cherche(() => { const x = mat ? rnd(7, 9) : rnd(1, 6), y = 5 * rnd(4, 11), z = 5 * rnd(1, 10); return [x, y, 60 * (x + rnd(1, 2)) + z]; }, ([x, y, z]) => { const u = z - 60 * x, l = [u - y, cent(u) - y, 60 - y, u - 60, u % 60, u - y / 5]; return y / 5 !== x && u % 60 < y && u - y >= 15 && u % 60 !== y - 5 && u - y !== 60 && u - y !== 100 && l.every((v, i) => l.indexOf(v) === i || (i === 4 && v === l[3])); }), p = mat ? 0 : 720, s = 60 * h + m, d = e - s, P = prenom();
const quoi = mat ? pick(['Le train part', 'Le cours de natation commence', 'Le bibliobus arrive']) : pick(['Le film commence', 'Le match commence', 'Le train part']);
return exo({
title: 'Le temps qui reste avant l\'horaire', skill: 'Calculer une durée avec une horloge',
statement: `C'est ${mat ? 'le matin' : h < 6 ? 'l\'après-midi' : 'le soir'}. ${P.nom} regarde l'horloge.${horloge(h, m)}${quoi} à **${H(e + p)}**. Dans combien de minutes ?`, answer: String(d),
hint1: 'Quelle heure est-il sur l\'horloge ? La petite aiguille donne les heures.', hint2: `Il est ${H(s + p)}. Avance jusqu'à ${H(60 * h + 60 + p)}, puis jusqu'à ${H(e + p)}.`,
solution: `Il est ${H(s + p)}. Jusqu'à ${H(60 * h + 60 + p)} : $${60 - m}$ min. Puis jusqu'à ${H(e + p)} : $${e - 60 * h - 60}$ min.\n\n$${60 - m} + ${e - 60 * h - 60} = ${d}$ : il reste $${d}$ minutes.`,
fautes: [{ a: String(cent(e - 60 * h) - m), m: BASE }, { a: String(60 - m), m: 'C\'est le temps qui reste jusqu\'à l\'heure ronde. Continue jusqu\'à l\'horaire demandé.' }, { a: [String(e - 60 * h - 60), String(e % 60)], m: 'Tu as compté à partir d\'une heure ronde. Quelle heure l\'horloge indique-t-elle exactement ?' },
{ a: String(e - 60 * h - m / 5), m: `La grande aiguille est sur le $${m / 5}$ : ce n'est pas $${m / 5}$ min. D'un nombre au suivant, il y a $5$ minutes.` }]
});
},
() => {
const s = 5 * rnd(164, 244), a = 5 * rnd(15, 24), b = 5 * rnd(2, 5), e = 5 * rnd(200, 246), p = prenom(), M = { d: 'La durée principale est comptée dans le mauvais sens. Faut-il avancer ou reculer ?', p: 'Relis à quel moment a lieu la plus courte des deux durées. Place ce moment sur une ligne du temps.', o: 'Une donnée utile n\'est pas dans ce calcul. Relis toutes les étapes.' };
const E = (x, ...l) => `${H(x)}${l.map(([g, y]) => ` ${g > 0 ? '+' : '−'} ${D(y)}`).join('')}`;
const [t, x, g1, g2, y] = pick([
[`Une séance commence à ${H(s)}. Il y a d'abord ${D(b)} de publicité, puis le film dure ${D(a)}. À quelle heure le film finit-il ?`, s, 1, 1, 'On avance deux fois : la publicité, puis le film.'],
[`Un spectacle commence à ${H(s)} et dure ${D(a)}. ${p.nom} doit partir ${D(b)} avant la fin. À quelle heure part-${p.il === 'il' ? 'il' : 'elle'} ?`, s, 1, -1, 'On avance jusqu\'à la fin du spectacle, puis on recule un peu.'],
[`Un plat doit être servi à ${H(e)}. Il cuit pendant ${D(a)}, puis il repose pendant ${D(b)}. À quelle heure le mettre au four ?`, e, -1, -1, 'On recule deux fois à partir du service : le repos, puis la cuisson.'],
[`Un cours de danse finit à ${H(e)}. Il a duré ${D(a)}. ${p.nom} est arrivé${p.e} ${D(b)} après le début. À quelle heure est-${p.il === 'il' ? 'il' : 'elle'} arrivé${p.e} ?`, e, -1, 1, 'On recule jusqu\'au début du cours, puis on avance un peu.']]);
return qcm({
title: 'Choisir le bon calcul d\'horaire', skill: 'Reconnaître s\'il faut avancer ou reculer', statement: `${t}\n\nQuel calcul répond à la question ?`, bon: E(x, [g1, a], [g2, b]),
faux: melange([[E(x, [-g1, a], [g2, b]), M.d], [E(x, [g1, a], [-g2, b]), M.p], [E(x, [g1, a]), M.o], [E(x, [-g1, a], [-g2, b]), 'Pars de l\'horaire connu. Pour chacune des deux durées, demande-toi s\'il faut avancer ou reculer.']]),
hint1: 'Dessine une ligne du temps et place l\'horaire connu.', hint2: 'Ajouter une durée, c\'est avancer. Soustraire une durée, c\'est reculer.', solution: `${y}\n\nLe calcul est ${E(x, [g1, a], [g2, b])}.`
});
},
() => {
const long = pick([true, false]), h = rnd(1, 2), V = cherche(() => [60 * h + 6 * pick([1, 2, 3, 4, 6, 7, 8]), 60 * h + rnd(5, 55), 60 * h + rnd(5, 55), 60 * h + 15 * rnd(1, 3)], (v) => { const w = [...v].sort((x, y) => x - y); return w.every((x, i) => !i || x - w[i - 1] >= 3) && w[3] - w[0] <= 45 && v[0] % 60 !== 30; });
const [e0, e2] = [nb(V[0] / 60), V[2] - 60 * h], E = [[`$${e0}$${N}h`, `$${e0} \\times 60 = ${V[0]}$ min`], [`${V[1]}${N}min`, 'déjà en minutes'], [D(V[2]), `$${60 * h} + ${e2} = ${V[2]}$ min`], [`${h === 1 ? 'une heure' : 'deux heures'} et ${['', 'quart', 'demie', 'trois quarts'][V[3] % 60 / 15]}`, `$${60 * h} + ${V[3] % 60} = ${V[3]}$ min`]];
const P = prenoms(4).map((p) => p.nom), i = V.indexOf(long ? Math.max(...V) : Math.min(...V)), mot = long ? 'plus' : 'moins', [fait, quoi] = pick([['marché', 'ont marché dimanche'], ['pédalé', 'ont fait du vélo samedi'], ['lu', 'ont lu ce week-end'], ['jardiné', 'ont jardiné mercredi']]);
return qcm({
title: 'Comparer des durées écrites autrement', skill: 'Comparer des durées en les convertissant',
statement: `Quatre amis ${quoi}. Voici combien de temps.\n\n${melange([0, 1, 2, 3]).map((k) => `- ${P[k]} : ${E[k][0]}`).join('\n')}\n\nQui a ${fait} le **${mot}** longtemps ?`, bon: P[i],
faux: melange([0, 1, 2, 3].filter((k) => k !== i)).map((k) => [P[k], `${P[k]} : ${E[k][0]}, ${k === 1 ? 'c\'est déjà en minutes' : `c'est ${E[k][1]}`}. Convertis aussi les autres durées : l'une est plus ${long ? 'longue' : 'courte'}.`]),
hint1: 'On ne compare que des durées écrites avec la même unité.', hint2: 'Convertis tout en minutes. $0{,}1$ h, c\'est $6$ min.',
solution: `On convertit tout en minutes.\n\n${[0, 1, 2, 3].map((k) => `• ${P[k]} : ${E[k][0]}, ${E[k][1]}.`).join('\n')}\n\n${P[i]} a ${fait} le ${mot} longtemps.`
});
}
],
3: [
() => {
const [p, a, t] = cherche(() => [pick([12, 15, 20, 25, 8]), 360 + 5 * rnd(0, 12), rnd(62, 150)], ([x, , z]) => z % x > 1 && x - z % x > 1 && 2 * (z % x) !== x), w = p - t % p, q = Math.floor(t / p), P = prenom(), quoi = pick(['bus', 'tramway']);
return exo({
title: 'Attendre le prochain passage', skill: 'Résoudre un problème d\'horaires réguliers',
statement: `Un ${quoi} passe toutes les ${p}${N}min. Le premier passe à ${H(a)}. ${P.nom} arrive à l'arrêt à ${H(a + t)}. Combien de minutes doit-${P.il} attendre ?`, answer: String(w),
hint1: `Combien de minutes se sont écoulées depuis ${H(a)} ?`, hint2: `Depuis le premier passage, il s'est écoulé $${t}$ min. Cherche le premier multiple de $${p}$ plus grand que $${t}$.`,
solution: `De ${H(a)} à ${H(a + t)}, il s'écoule $${t}$ min.\n\n$${t} = ${q} \\times ${p} + ${t % p}$ : le dernier ${quoi} est passé il y a $${t % p}$ min. Le prochain passe $${q + 1} \\times ${p} = ${p * (q + 1)}$ min après le premier.\n\n$${p * (q + 1)} - ${t} = ${w}$ : ${P.nom} attend $${w}$ min.`,
fautes: [{ a: String(t % p), m: `C'est le temps écoulé depuis le dernier passage. Le ${quoi} est déjà parti : quand vient le suivant ?` }, { a: String(p), m: `C'est la durée entre deux passages. ${P.nom} arrive entre deux passages, pas au moment d'un départ.` }, { a: String(t), m: 'C\'est le temps écoulé depuis le premier passage.' }]
});
},
() => {
const [nom, a, b, c, rp] = pick([['Des lasagnes', [30, 40], [40, 50], [10, 15], 'reposer'], ['Un poulet rôti', [10, 20], [80, 95], [10, 15], 'reposer'], ['Un gratin', [20, 30], [55, 75], [5, 10], 'reposer'], ['Une tarte', [25, 40], [35, 45], [15, 30], 'tiédir'], ['Une quiche', [20, 30], [35, 45], [5, 15], 'tiédir']]);
const u = ([x, y]) => 5 * rnd(x / 5, y / 5), [A, B, R, F] = cherche(() => [u(a), u(b), u(c), 60 * pick([12, 19, 20]) + 5 * rnd(0, 9)], ([x, y, z, f]) => { const t = x + y + z; return t % 60 > f % 60 && t % 60 && 2 * (t % 60 - f % 60) !== 60 && t > 60 && x !== y; }), t = A + B + R, s = F - t;
return qcm({
title: 'En cuisine, à quelle heure commencer', skill: 'Retrouver un horaire de début',
statement: `${nom} : ${D(A)} de préparation, puis ${D(B)} de cuisson. Il faut ensuite laisser ${rp} pendant ${D(R)}. On veut servir à **${H(F)}**. À quelle heure faut-il commencer ?`, bon: H(s),
faux: melange([[H(F - A - B), `Tu as oublié de compter les ${D(R)} avant de servir.`], [H(s + 60), 'Il y a une heure d\'écart. Quand on change une heure en $60$ min, il faut retirer cette heure.'], [H(60 * (Math.floor(F / 60) - Math.floor(t / 60)) + t % 60 - F % 60), 'Tu as retiré les minutes dans le mauvais sens. Quand il n\'y en a pas assez, on change une heure en $60$ min.'], [H(F + t), 'Cet horaire est après le service. Pour trouver le début, on recule dans le temps.']].filter(([x]) => x !== H(s))),
hint1: 'Calcule d\'abord la durée totale, de la préparation au service.', hint2: `En tout, il faut ${D(t)}. Recule à partir de ${H(F)}.`,
solution: `Durée totale : $${A} + ${B} + ${R} = ${t}$ min, soit ${D(t)}.\n\nOn recule à partir de ${H(F)}. ${D(60 * Math.floor(t / 60))} plus tôt, il est ${H(F - 60 * Math.floor(t / 60))}. On recule encore de $${t % 60}$ min : ${F % 60 ? `$${F % 60}$ min jusqu'à ${H(F - F % 60 - 60 * Math.floor(t / 60))}, puis $${t % 60 - F % 60}$ min. ` : ''}Il est **${H(s)}**.`
});
},
() => {
const [h, a, k, b] = cherche(() => [rnd(7, 14), 5 * rnd(3, 9), rnd(2, 3), 5 * rnd(3, 9)], ([, x, , y]) => x !== 30 && y !== 30 && x + y > 60 && x + y !== 75), f = rnd(1, 4), p = prenom(), s = 60 * h + 60 - a, r1 = 60 * h + 60, r2 = r1 + 60 * k;
const A = f === 1 ? a + pick([10, -10, 40].filter((e) => a + e < 60)) : a, K = f === 2 ? k + 1 : k, B = f === 3 ? 60 - b : b, V = 60 * K + A + B, W = f === 4 ? V - 60 : V;
const raison = [`De ${H(s)} à ${H(r1)}, il manque $60 - ${60 - a} = ${a}$ min pour finir l'heure.`, `De ${H(r1)} à ${H(r2)}, il s'écoule $${r2 / 60} - ${r1 / 60} = ${k}$ h.`, `De ${H(r2)} à ${H(r2 + b)}, il s'écoule $${b}$ min : on part de l'heure ronde.`, `$${a} + ${b} = ${a + b}$ min, soit ${D(a + b)}. Avec les $${k}$ h, cela fait ${D(60 * k + a + b)}.`][f - 1];
return exo({
title: 'La ligne fausse d\'un calcul de durée', skill: 'Contrôler un calcul de durée',
statement: `${p.nom} cherche la durée entre ${H(s)} et ${H(r2 + b)}.\n\n**Ligne 1** : de ${H(s)} à ${H(r1)}, il s'écoule ${D(A)}.\n\n**Ligne 2** : de ${H(r1)} à ${H(r2)}, il s'écoule ${D(60 * K)}.\n\n**Ligne 3** : de ${H(r2)} à ${H(r2 + b)}, il s'écoule ${D(B)}.\n\n**Ligne 4** : en ajoutant ces trois durées, on trouve ${D(W)}.\n\nUne seule ligne contient une erreur de calcul. Laquelle ?\n\n*Écrire seulement son numéro.*`, answer: String(f),
hint1: 'Refais chaque saut avec une ligne du temps, sans regarder le résultat écrit.', hint2: 'Pour la dernière ligne, additionne les trois durées écrites au-dessus, même si l\'une d\'elles est fausse.',
solution: `La ligne fausse est la **ligne ${f}**. ${raison}\n\nLa durée juste est ${D(60 * k + a + b)}.`,
fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(f)), m: 'Cette ligne est bien calculée. Refais les autres lignes, une par une, à partir de ce qui est écrit au-dessus.' }]
});
},
() => {
const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], j = rnd(0, 6), deuxMois = pick([true, false]);
const [mo, su, l] = pick([['avril', 'mai', 30], ['mai', 'juin', 31], ['septembre', 'octobre', 30], ['octobre', 'novembre', 31], ['mars', 'avril', 31]]);
const [x, y, n] = cherche(() => { const u = deuxMois ? rnd(12, 27) : rnd(2, 12), v = deuxMois ? rnd(2, 20) : rnd(14, 30); return [u, v, deuxMois ? l - u + v : v - u]; }, ([, , z]) => z > 8 && z % 7), r = n % 7, q = Math.floor(n / 7), jour = (z) => J[((j + z) % 7 + 7) % 7];
return qcm({
title: 'Trouver le jour de la semaine', skill: 'Se repérer dans le calendrier',
statement: `Le ${x} ${mo} est un **${J[j]}**. ${deuxMois ? `Le mois de ${mo} a $${l}$ jours. ` : ''}Quel jour de la semaine est le **${y} ${deuxMois ? su : mo}** de la même année ?`, bon: jour(r),
faux: melange([[jour(0), `C'est encore ce jour-là après un nombre entier de semaines. Ici, le nombre de jours qui passent n'est pas un multiple de $7$.`], [jour(r + 1), 'Compte les jours qui **passent** : le jour de départ ne se compte pas.'], [jour(-r), 'Tu as reculé dans la semaine. Entre les deux dates, on avance.'], [jour(r - 1), 'Après les semaines entières, avance encore du nombre de jours qui reste, un jour à la fois.']].filter(([t], i, m) => t !== jour(r) && m.findIndex((z) => z[0] === t) === i)),
hint1: 'Combien de jours passent entre les deux dates ?', hint2: `Il s'écoule $${n}$ jours. Au bout de $7$ jours, on retombe sur le même jour de la semaine.`,
solution: `${deuxMois ? `Jusqu'au ${l} ${mo} : $${l} - ${x} = ${l - x}$ ${pl(l - x, 'jour')}. Puis $${y}$ jours de plus : il s'écoule $${n}$ jours.` : `Il s'écoule $${y} - ${x} = ${n}$ jours.`}\n\n$${n} = ${q} \\times 7 + ${r}$ : ${q} ${pl(q, 'semaine')} et $${r}$ ${pl(r, 'jour')}. Après ${q === 1 ? 'une semaine entière' : 'ces semaines entières'}, c'est de nouveau un ${J[j]}. On avance encore de $${r}$ ${pl(r, 'jour')} : c'est un **${jour(r)}**.`
});
},
() => {
const h = rnd(1, 4), d = pick([2, 3, 4, 6]), P = cherche(() => {
const [u, v, w, x, z] = range(5).map(() => pick([true, false])), n = rnd(2, 4), m = rnd(1, 3), g = pick([1, 7, 8, 9]), s = rnd(2, 8), k = rnd(1, 5) * 10, e = rnd(1, 9);
return [
{ t: `$${nb(h + d / 10)}$${N}h = ${u ? D(60 * h + 6 * d) : `${h}${N}h${N}${10 * d}${N}min`}`, v: u, p: `$0{,}${d}$ h $= ${d} \\times 6 = ${6 * d}$ min.` },
{ t: `${v ? 60 * n + k : 100 * n + k}${N}min = ${n}${N}h${N}${k}${N}min`, v, p: `$${n} \\times 60 + ${k} = ${60 * n + k}$${v ? '' : `, et non $${100 * n + k}$`}.` },
{ t: `${m}${N}h${N}${w ? 45 : 25}${N}min = $${nb(m + (w ? 0.75 : 0.25))}$${N}h`, v: w, p: w ? '$45$ min, c\'est trois quarts d\'heure, soit $0{,}75$ h.' : '$0{,}25$ h, c\'est un quart d\'heure, soit $15$ min.' },
{ t: `${s}${N}min${N}${e}${N}s = ${x ? 60 * s + e : 100 * s + e}${N}s`, v: x, p: `$${s} \\times 60 + ${e} = ${60 * s + e}$${x ? '' : `, et non $${100 * s + e}$`}.` },
{ t: `$0{,}${g}$${N}h = ${z ? 6 * g : 10 * g}${N}min`, v: z, p: `$${g}$ ${pl(g, 'dixième')} d'heure : $${g} \\times 6 = ${6 * g}$ min.` }];
}, (l) => { const v = l.filter((q) => q.v).length; return v > 0 && v < 4; });
return multi({
titre: 'Des égalités de durées à juger', competence: 'Contrôler une conversion', sujet: 'Une calculatrice en panne affiche des conversions. Certaines sont fausses.', question: 'Quelles égalités sont justes ?', propositions: melange(P),
indice: 'Convertis les deux côtés avec la même unité, par exemple en minutes.', indice2: 'Un dixième d\'heure, c\'est $60 \\div 10 = 6$ minutes. Une minute compte $60$ secondes.'
});
}
],
4: [
() => {
const [v, g, x] = pick([['New York', -6, 510], ['Dubaï', 3, 405], ['Bangkok', 6, 675], ['Rio de Janeiro', -4, 705], ['Nairobi', 2, 495], ['Pékin', 7, 660]]), [s, d] = cherche(() => [5 * rnd(96, 264), x + 5 * rnd(-3, 3)], ([y, z]) => y % 60 + z % 60 > 60), P = prenom();
return qcm({
title: 'Atterrir dans une autre ville', skill: 'Résoudre un problème de décalage horaire',
statement: `En hiver, quand il est 12${N}h à Paris, il est ${12 + g}${N}h à ${v}. ${P.nom} décolle de Paris à **${H(s)}**, heure de Paris. Le vol dure **${D(d)}**. Quelle heure est-il **à ${v}** quand l'avion atterrit ?`, bon: H(s + d + 60 * g),
faux: melange([[H(s + d), `C'est l'heure de l'atterrissage à Paris. À ${v}, les horloges ne montrent pas la même heure.`], [H(s + d - 60 * g), `Le décalage est compté dans le mauvais sens. Compare : 12${N}h à Paris et ${12 + g}${N}h à ${v}.`], [H(s + 60 * g), `C'est l'heure à ${v} au moment du décollage. Il faut aussi compter le vol.`], [H(s + d + 60 * g - 60), 'Il y a une heure d\'écart. Quand la somme des minutes dépasse $60$, on obtient une heure de plus.']]),
hint1: 'Cherche d\'abord l\'heure qu\'il est à Paris quand l\'avion atterrit.', hint2: `À Paris, il est alors ${H(s + d)}. L'heure de ${v} a $${Math.abs(g)}$ h de ${g > 0 ? 'plus' : 'moins'} que celle de Paris.`,
solution: `À l'heure de Paris, l'avion atterrit à ${H(s)} + ${D(d)}, soit ${H(s + d)}${s + d >= 1440 ? ' le lendemain' : ''}.\n\nL'heure de ${v} a $${Math.abs(g)}$ h de ${g > 0 ? 'plus' : 'moins'}. À ${v}, il est donc **${H(s + d + 60 * g)}**.`
});
},
() => {
const [mot, p, prix] = pick([['demi-heure', 30, [0.8, 1.2, 1.5]], ['quart d\'heure', 15, [0.4, 0.6, 0.7]], ['heure', 60, [1.8, 2.2, 2.5]]]), c = pick(prix), [s, d] = cherche(() => [rnd(480, 960), p === 60 ? rnd(130, 340) : rnd(65, 200)], ([a, b]) => a % 5 && b % p > 3 && Math.abs(Math.floor(b / p) * (c - 1) - 1) > 0.01 && (a + b) % 60 < a % 60), k = Math.floor(d / p) + 1, F = p === 15 ? 'Tout quart d\'heure commencé est dû' : `Toute ${mot} commencée est due`, le = p === 15 ? 'un' : 'une';
const e = (x) => txt(Math.round(x * 100) / 100), prixTex = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(2).replace('.', '{,}')), eur = (x) => `${txt(Math.round(x * 100) / 100)}`;
return exo({
title: 'Payer le parking', skill: 'Résoudre un problème de durée et de prix',
statement: `Un parking coûte $${prixTex(c)}$ € par ${mot}. ${F} : on ${p === 15 ? 'le' : 'la'} paie en entier. Une voiture entre à **${H(s)}** et sort à **${H(s + d)}**. Combien d'euros faut-il payer ?`, answer: eur(k * c),
hint1: 'Combien de temps la voiture est-elle restée ?', hint2: `Elle est restée ${D(d)}, soit $${d}$ min. Combien ${p === 15 ? 'de quarts d\'heure' : p === 30 ? 'de demi-heures' : 'd\'heures'} faut-il payer ?`,
solution: `De ${H(s)} à ${H(s + d)}, il s'écoule ${D(d)}, soit $${d}$ min.\n\n$${d} = ${k - 1} \\times ${p} + ${d % p}$ : il y a $${k - 1}$ ${mot === 'quart d\'heure' ? 'quarts d\'heure entiers' : `${mot === 'heure' ? 'heures' : 'demi-heures'} entières`}, et ${le} ${p === 15 ? 'autre est commencé' : 'autre est commencée'}. On paie donc $${k}$ fois le tarif.\n\n$${k} \\times ${prixTex(c)} = ${prixTex(k * c)}$ : il faut payer $${prixTex(k * c)}$ €.`,
fautes: [{ a: eur((k - 1) * c), m: `${p === 15 ? 'Le dernier quart d\'heure n\'est pas fini, mais il est commencé' : `La dernière ${mot} n'est pas finie, mais elle est commencée`} : que dit le règlement ?` }, { a: String(k), m: `C'est le nombre de fois où l'on paie. Quel est le prix à chaque fois ?` },
{ a: e(d / p * c), m: 'Tu as payé seulement le temps passé, à la minute près. Relis la règle du parking.' }]
});
},
() => {
const [a, b, m] = pick([[12, 18, 36], [12, 15, 60], [15, 20, 60], [10, 15, 30], [8, 12, 24], [10, 25, 50], [18, 24, 72], [15, 25, 75], [9, 12, 36], [16, 24, 48], [14, 21, 42], [16, 20, 80], [18, 27, 54], [15, 18, 90], [20, 25, 100]]), s = 60 * rnd(7, 17) + 5 * rnd(1, 11), [u, v] = melange([a, b]), L1 = (x) => range(m / x + 1).slice(1).map((i) => i * x);
const [q, w, l1] = pick([['Deux lignes de bus partent de la gare', 'bus', 'L\'une'], ['Deux téléphériques partent du même village', 'téléphériques', 'L\'un'], ['Deux navettes partent du même port', 'navettes', 'L\'une']]);
return exo({
title: 'Repartir en même temps', skill: 'Résoudre un problème de départs réguliers',
statement: `${q}. ${l1} a un départ toutes les ${u}${N}min, l'autre toutes les ${v}${N}min. À ${H(s)}, il y a un départ de chaque côté en même temps. Au bout de combien de minutes cela arrivera-t-il de nouveau, pour la première fois ?`, answer: String(m),
hint1: `Écris les départs de chaque côté, en minutes après ${H(s)}.`, hint2: `D'un côté : $${L1(u).slice(0, 2).join('$, $')}$, etc. De l'autre : $${L1(v).slice(0, 2).join('$, $')}$, etc.`,
solution: `Départs en minutes après ${H(s)} :\n\n• d'un côté : ${L1(u).map((x) => `$${x}$`).join(', ')} ;\n• de l'autre : ${L1(v).map((x) => `$${x}$`).join(', ')}.\n\nLe premier nombre commun aux deux listes est $${m}$ : les ${w} partent de nouveau ensemble au bout de $${m}$ min, à ${H(s + m)}.`,
fautes: [{ a: String(a * b), m: 'À ce moment-là, il y a bien deux départs ensemble. Mais est-ce la première fois ?' }, { a: String(a + b), m: 'Tu as additionné les deux durées. Écris plutôt la liste des départs de chaque côté.' }, { a: [String(a), String(b)], m: 'À ce moment-là, il y a un départ d\'un seul côté.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M4"] = "19e2f1";
