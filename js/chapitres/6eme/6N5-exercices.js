// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const JOURS6 = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N5(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N5';
const sk = 'Calculer';
const tx = v => this._6tex(v);
const euclide = (a, b, ask, title) => {
const q0 = Math.floor(a / b), r = a % b;
return this._6A_q(id, t, sk, {
title,
statement: `Effectuer la division euclidienne de $${tx(a)}$ par $${b}$.\n**Quel est le ${ask === 'q' ? 'quotient' : 'reste'} ?**`,
type: 'exact', answer: String(ask === 'q' ? q0 : r), placeholder: PH_INT,
hint1: `Cherche le plus grand multiple de $${b}$ inférieur ou égal à $${tx(a)}$.`,
hint2: 'Le reste doit être strictement inférieur au diviseur.',
solution: `$$${tx(a)} = ${b} \\times ${tx(q0)} + ${r} \\quad \\text{avec} \\quad ${r} < ${b}$$ Le quotient est $${tx(q0)}$ et le reste est $${r}$.`,
_v: { k: '6N5.euclide', a, b, ask }
});
};
if (t === 1) {
const sub = this.randChoice(['euclide', 'diviseur', 'critere']);
if (sub === 'euclide') {
const b = this.randInt(2, 12), q0 = this.randInt(3, 60), r = this.randInt(0, b - 1);
return euclide(b * q0 + r, b, this.randChoice(['q', 'r']), 'Division euclidienne');
}
if (sub === 'diviseur') {
const d = this.randInt(2, 12);
const yes = Math.random() < 0.5;
let n = d * this.randInt(3, 25);
if (!yes) n += this.randInt(1, d - 1);
const correct = n % d === 0 ? 'Oui' : 'Non';
const word = this.randChoice(['diviseur', 'multiple']);
const st = word === 'diviseur' ? `Le nombre $${d}$ est-il un diviseur de $${n}$ ?` : `Le nombre $${n}$ est-il un multiple de $${d}$ ?`;
const q = this._6A_q(id, t, 'Raisonner', {
title: word === 'diviseur' ? 'Reconnaître un diviseur' : 'Reconnaître un multiple',
statement: st,
hint1: `Effectue la division euclidienne de $${n}$ par $${d}$ et regarde le reste.`,
hint2: 'Si le reste est nul, alors la réponse est oui.',
solution: `$${n} = ${d} \\times ${Math.floor(n / d)} + ${n % d}$. Le reste ${n % d === 0 ? 'est nul' : 'n\'est pas nul'} : la réponse est **${correct.toLowerCase()}**.`,
_v: { k: '6N5.diviseur', n, d }
});
return this._6mcq(q, correct, ['Oui', 'Non']);
}
const k = this.randChoice([2, 5, 10]);
const good = k * this.randInt(12, 1111);
const nums = [good];
const sumDig = c => String(c).split('').reduce((a, b) => a + +b, 0);
const trap = {
2: c => c % 2 === 1 && +String(c)[0] % 2 === 0,
5: c => sumDig(c) % 5 === 0 || String(c).includes('5'),
10: c => c % 5 === 0
}[k];
for (let tries = 0; nums.length < 3 && tries < 500; tries++) {
const c = this.randInt(100, 9999);
if (c % k !== 0 && trap(c) && !nums.includes(c)) nums.push(c);
}
while (nums.length < 4) {
const c = this.randInt(100, 9999);
if (c % k !== 0 && !nums.includes(c)) nums.push(c);
}
const crit = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0' }[k];
const q = this._6A_q(id, t, 'Raisonner', {
title: `Critère de divisibilité par ${k}`,
statement: this.randChoice([
`Parmi ces nombres, lequel est divisible par $${k}$ ?`,
`Lequel de ces nombres est un multiple de $${k}$ ?`,
`Pour lequel de ces nombres la division euclidienne par $${k}$ a-t-elle un reste nul ?`,
`Lequel de ces nombres admet $${k}$ comme diviseur ?`,
`${this.randChoice(PRENOMS6)} veut répartir des ${this.randChoice(['billes', 'cartes', 'bonbons', 'images', 'perles'])} en $${k}$ paquets identiques, sans qu'il en reste. Quel nombre d'objets le permet ?`,
`${this.randChoice(PRENOMS6)} veut coller sa collection de timbres dans $${k}$ albums, avec le même nombre de timbres dans chacun. Quel nombre de timbres le permet ?`
]),
hint1: `Un nombre entier est divisible par ${k} si ${crit}.`,
hint2: 'Teste le critère sur chacun des nombres.',
solution: `Un nombre est divisible par ${k} si ${crit}. Seul **$${tx(good)}$** vérifie ce critère.`,
_v: { k: '6N5.critere', k6: k, nums }
});
return this._6mcq(q, `$${tx(good)}$`, nums.slice(1).map(n => `$${tx(n)}$`));
}
if (t === 2) {
const sub = this.randChoice(['div_dec', 'euclide_grand', 'boites']);
if (sub === 'div_dec') {
const d = this.randInt(2, 9), qv = this.randInt(11, 999);
const scale = this.randChoice([10, 100]);
const x = qv * d;
return this._6A_q(id, t, sk, {
title: 'Diviser un décimal par un entier',
statement: `Calculer :\n$$${tx(x / scale)} \\div ${d}$$`,
type: 'exact', answer: this._6ans(qv / scale), placeholder: PH_DEC,
hint1: 'Pose la division : quand tu « abaisses » le premier chiffre après la virgule, place la virgule au quotient.',
hint2: `Vérifie en multipliant ton résultat par $${d}$.`,
solution: `$$${tx(x / scale)} \\div ${d} = ${tx(qv / scale)} \\quad \\text{car} \\quad ${d} \\times ${tx(qv / scale)} = ${tx(x / scale)}$$`,
_v: { k: '6N5.div', num: x, den: d * scale }
});
}
if (sub === 'euclide_grand') {
const b = this.randInt(11, 99), q0 = this.randInt(12, 99), r = this.randInt(0, b - 1);
return euclide(b * q0 + r, b, this.randChoice(['q', 'r']), 'Division euclidienne par un nombre à deux chiffres');
}
const b = this.randChoice([6, 8, 10, 12, 15, 20, 24, 25, 30]);
let n = this.randInt(70, 600);
if (n % b === 0) n += this.randInt(1, b - 1);
const ask = this.randChoice(['min', 'pleines']);
const obj = this.randChoice([['œufs', 'boîtes', 'une boîte', 'complètement remplies'], ['balles', 'caisses', 'une caisse', 'complètement remplies'], ['bouteilles', 'cartons', 'un carton', 'complètement remplis'], ['photos', 'pages d\'album', 'une page', 'complètement remplies']]);
const ans = ask === 'min' ? Math.ceil(n / b) : Math.floor(n / b);
return this._6A_q(id, t, 'Modéliser', {
title: 'Problème de rangement',
statement: `On range ${n} ${obj[0]} dans des ${obj[1]} de ${b}.\n**${ask === 'min' ? `Combien faut-il de ${obj[1]} au minimum pour tout ranger ?` : `Combien de ${obj[1]} seront ${obj[3]} ?`}**`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Effectue la division euclidienne de ${n} par ${b}.`,
hint2: ask === 'min' ? `S'il y a un reste, il faut ${obj[2]} de plus pour ce qui n'est pas encore rangé.` : `Le quotient donne le nombre de ${obj[1]} ${obj[3]}.`,
solution: `$${n} = ${b} \\times ${Math.floor(n / b)} + ${n % b}$.\n${ask === 'min' ? `Le reste n'est pas nul : il faut ${obj[2]} de plus pour finir de ranger. Il faut donc **${ans}** ${obj[1]}.` : `**${ans}** ${obj[1]} seront ${obj[3]}.`}`,
_v: { k: '6N5.boites', n, b, ask }
});
}
if (t === 3) {
const sub = this.randChoice(['egalite', 'nb_div', 'div_term', 'partage']);
if (sub === 'egalite') {
const b = this.randInt(3, 25), q0 = this.randInt(5, 150), r = this.randInt(1, b - 1);
return this._6A_q(id, t, 'Raisonner', {
title: 'Retrouver le dividende',
statement: `Dans une division euclidienne, le diviseur est $${b}$, le quotient est $${q0}$ et le reste est $${r}$.\n**Quel est le dividende ?**`,
type: 'exact', answer: String(b * q0 + r), placeholder: PH_INT,
hint1: 'Dividende = diviseur × quotient + reste.',
hint2: `Calcule $${b} \\times ${q0} + ${r}$.`,
solution: `L'égalité de la division euclidienne s'écrit : dividende = diviseur × quotient + reste (avec reste < diviseur).\n$$${b} \\times ${q0} + ${r} = ${tx(b * q0)} + ${r} = ${tx(b * q0 + r)}$$\nLe dividende est **${b * q0 + r}**.`,
_v: { k: '6N5.dividende', b, q0, r }
});
}
if (sub === 'nb_div') {
const n = this.randInt(12, 100);
const divs = [];
for (let i = 1; i <= n; i++) if (n % i === 0) divs.push(i);
return this._6A_q(id, t, 'Chercher', {
title: 'Liste des diviseurs',
statement: `Combien le nombre $${n}$ a-t-il de diviseurs ? *(1 et ${n} compris)*`,
type: 'exact', answer: String(divs.length), placeholder: PH_INT,
hint1: 'Cherche les diviseurs par paires : si $a \\times b = ' + n + '$, alors $a$ et $b$ sont deux diviseurs.',
hint2: 'Un diviseur d\'un nombre est un entier par lequel la division tombe juste (reste nul). Teste les entiers dans l\'ordre croissant jusqu\'à ce que les paires se répètent.',
solution: `Les diviseurs de $${n}$ sont : ${divs.join(' ; ')}. Il y en a **${divs.length}**.`,
_v: { k: '6N5.nbdiv', n }
});
}
if (sub === 'div_term') {
const d = this.randChoice([2, 4, 5, 8]);
let n = this.randInt(3, 99);
if (n % d === 0) n += 1;
return this._6A_q(id, t, sk, {
title: 'Quotient décimal exact',
statement: `Calculer le quotient décimal exact :\n$$${n} \\div ${d}$$`,
type: 'exact', answer: this._6ans(n / d), placeholder: PH_DEC,
hint1: `Écris $${n}$ sous la forme $${n}{,}000$ et continue la division après la virgule.`,
hint2: 'Arrête-toi lorsque le reste devient nul.',
solution: `On pose la division de $${n}$ par $${d}$ ; quand il reste un reste non nul après les unités, on place la virgule au quotient et on continue avec des zéros ($${n} = ${n}{,}000$) jusqu'à obtenir un reste nul.\n$$${n} \\div ${d} = ${tx(n / d)} \\quad \\text{car} \\quad ${d} \\times ${tx(n / d)} = ${n}$$`,
_v: { k: '6N5.div', num: n, den: d }
});
}
const d = this.randInt(3, 9), part = this.randInt(105, 2500);
const total = part * d;
const names = this.shuffle(PRENOMS6).slice(0, 2);
return this._6A_q(id, t, 'Modéliser', {
title: 'Problème de partage équitable',
statement: `${names[0]}, ${names[1]} et ${d - 2} autre${d - 2 > 1 ? 's' : ''} ami${d - 2 > 1 ? 's' : ''} se partagent équitablement ${this._6A_money(total)} €, soit ${d} personnes en tout.\n**Quelle somme reçoit chacun ?** (en euros)`,
type: 'exact', answer: this._6ans(part / 100), placeholder: PH_DEC,
hint1: `Partager équitablement entre ${d} personnes, c'est diviser par ${d}.`,
hint2: `Calcule $${tx(total / 100)} \\div ${d}$.`,
solution: `Partager équitablement entre ${d} personnes revient à diviser par ${d} :\n$$${tx(total / 100)} \\div ${d} = ${tx(part / 100)}$$\nVérification : $${d} \\times ${tx(part / 100)} = ${tx(total / 100)}$. Chacun reçoit **${this._6A_money(part)} €**.`,
_v: { k: '6N5.div', num: total, den: d * 100 }
});
}
const sub = this.randChoice(['ppcm', 'commun', 'chiffre9', 'jour']);
if (sub === 'ppcm') {
const L = [4, 6, 8, 9, 10, 12, 15, 18, 20];
const a = this.randChoice(L), b = this.randChoice(L.filter(x => x % a && a % x && this.gcd(a, x) > 1));
const g = this.gcd(a, b), l = a * b / g;
const listeM = x => Array.from({ length: l / x }, (_, i) => x * (i + 1)).map(v => (v === l ? `**${v}**` : v)).join(', ');
const ctx = this.randChoice([
['Deux bus partent ensemble du terminus à 7 h. Le premier repasse toutes les', 'minutes et le second toutes les', 'Dans combien de minutes repartiront-ils de nouveau ensemble pour la première fois ?'],
['Deux phares s\'allument en même temps. Le premier s\'allume toutes les', 'secondes et le second toutes les', 'Au bout de combien de secondes s\'allumeront-ils de nouveau ensemble pour la première fois ?'],
['Deux coureurs partent ensemble de la ligne de départ. L\'un fait un tour de piste en', 'minutes, l\'autre en', 'Au bout de combien de minutes se retrouveront-ils ensemble sur la ligne pour la première fois ?']
]);
return this._6A_q(id, t, 'Chercher', {
title: 'Premier multiple commun',
statement: `${ctx[0]} ${a} ${ctx[1]} ${b}.\n**${ctx[2]}**`,
type: 'exact', answer: String(l), placeholder: PH_INT,
hint1: `Écris la liste des multiples de ${a} et celle des multiples de ${b}.`,
hint2: 'Cherche le plus petit nombre (non nul) présent dans les deux listes.',
solution: `Multiples de ${a} : ${listeM(a)}…\nMultiples de ${b} : ${listeM(b)}…\nLe premier nombre présent dans les deux listes est **${l}** : c'est le premier multiple commun ($${l} = ${a} \\times ${l / a} = ${b} \\times ${l / b}$).`,
_v: { k: '6N5.ppcm', a, b }
});
}
if (sub === 'commun') {
const pairs = [[2, 5], [4, 5], [2, 7], [5, 7], [4, 7], [5, 6], [5, 8], [7, 8]];
const [a, b] = this.randChoice(pairs);
const N = this.randInt(100, 999);
const l = a * b;
const ans = (Math.floor(N / l) + 1) * l;
return this._6A_q(id, t, 'Raisonner', {
title: 'Divisible par deux nombres',
statement: `Quel est le plus petit nombre entier **strictement supérieur à $${N}$** qui est divisible à la fois par $${a}$ et par $${b}$ ?`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Calcule d'abord le plus petit nombre non nul divisible à la fois par ${a} et par ${b}, puis cherche ses multiples après ${N}.`,
hint2: `Comme ${a} et ${b} n'ont pas d'autre diviseur commun que 1, un nombre divisible par les deux est un multiple de leur produit.`,
solution: `Les nombres divisibles par ${a} et par ${b} sont les multiples de ${l}. $${N} = ${l} \\times ${Math.floor(N / l)} + ${N % l}$, donc le suivant est $${l} \\times ${Math.floor(N / l) + 1} = ${ans}$.`,
_v: { k: '6N5.commun', a, b, N }
});
}
if (sub === 'chiffre9') {
let digits, pos, missing;
do {
const len = this.randInt(3, 5);
digits = [this.randInt(1, 9)];
for (let i = 1; i < len; i++) digits.push(this.randInt(0, 9));
pos = this.randInt(1, len - 1);
const s = digits.reduce((acc, d, i) => acc + (i === pos ? 0 : d), 0);
missing = (9 - (s % 9)) % 9;
} while (missing === 0);
const shown = digits.map((d, i) => (i === pos ? '\\square' : String(d))).join('');
const known = digits.reduce((a2, d, i) => a2 + (i === pos ? 0 : d), 0);
return this._6A_q(id, t, 'Raisonner', {
title: 'Chiffre manquant et divisibilité par 9',
statement: `**Pour aller plus loin** (critère étudié en 5e) : un nombre est divisible par $9$ si la somme de ses chiffres est un multiple de $9$.\nQuel chiffre faut-il écrire à la place de $\\square$ pour que le nombre $${shown}$ soit divisible par $9$ ?`,
type: 'exact', answer: String(missing), placeholder: 'Ex : 4',
hint1: 'Calcule la somme des chiffres connus, puis cherche ce qu\'il manque pour atteindre un multiple de 9.',
hint2: `Les chiffres connus donnent l'addition $${digits.filter((d, i) => i !== pos).join(' + ')}$. Calcule-la, puis cherche le multiple de $9$ immédiatement supérieur.`,
solution: `Somme des chiffres connus : $${digits.filter((d, i) => i !== pos).join(' + ')} = ${known}$. Le multiple de $9$ suivant est $${known + missing}$ : il faut ajouter **${missing}**.`,
_hintLeakOk: true,
_v: { k: '6N5.chiffre9', digits, pos }
});
}
const start = this.randInt(0, 6), N = 7 * this.randInt(2, 56) + this.randInt(1, 6);
const correct = JOURS6[(start + N) % 7];
const q = this._6A_q(id, t, 'Modéliser', {
title: 'Calendrier et division euclidienne',
statement: `Aujourd'hui, nous sommes ${JOURS6[start]}.\n**Quel jour de la semaine serons-nous dans ${N} jours ?**`,
hint1: 'Une semaine compte 7 jours : tous les 7 jours, on retombe sur le même jour.',
hint2: `Effectue la division euclidienne de ${N} par 7 et utilise le reste.`,
solution: `$${N} = 7 \\times ${Math.floor(N / 7)} + ${N % 7}$. Après ${Math.floor(N / 7)} semaines complètes, on est encore ${JOURS6[start]} ; on avance ensuite de ${N % 7} jour${N % 7 > 1 ? 's' : ''} : ce sera **${correct}**.`,
_v: { k: '6N5.jour', start, N }
});
return this._6mcq(q, correct, this.shuffle(JOURS6.filter(j => j !== correct)));
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N5'];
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
const PH_INT = 'Ex : 24';
G._6X_add('6N5', 1, function () {
const d = this.randInt(2, 9), q0 = this.randInt(2, 12);
const n = d * q0;
const form = this.randChoice(['div', 'trou']);
return this._6A_q('6N5', 1, 'Calculer', {
title: form === 'div' ? 'Quotient exact (tables de multiplication)' : 'Facteur manquant',
statement: form === 'div' ? `Calculer mentalement :\n$$${n} \\div ${d}$$` : `Compléter :\n$$${d} \\times \\dots = ${n}$$`,
type: 'exact', answer: String(q0), placeholder: PH_INT,
hint1: `Cherche dans la table de ${d} le nombre qui donne $${n}$.`,
hint2: `Diviser $${n}$ par $${d}$, c'est chercher le nombre qui, multiplié par $${d}$, donne $${n}$.`,
solution: `Dans la table de ${d} : $${d} \\times ${q0} = ${n}$.\n${form === 'div' ? `Donc $${n} \\div ${d} = ${q0}$.` : `Le facteur manquant est **${q0}**.`}`,
_v: { k: '6N5.tables', n, d }
});
});
G._6X_origWeight('6N5', 1, 3);
G._6X_add('6N5', 2, function () {
const d = this.randInt(3, 15), N = this.randInt(40, 300);
const ans = Math.floor(N / d);
return this._6A_q('6N5', 2, 'Raisonner', {
title: 'Compter des multiples',
statement: `Combien y a-t-il de multiples de $${d}$ compris entre $1$ et $${N}$ (inclus) ?`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Écris les multiples de $${d}$ dans l'ordre : jusqu'à quel facteur peut-on aller sans dépasser $${N}$ ?`,
hint2: 'Dans une division euclidienne, le quotient indique combien de fois le diviseur « rentre » dans le dividende.',
solution: `Division euclidienne : $${N} = ${d} \\times ${ans} + ${N % d}$ avec $${N % d} < ${d}$.\nLes multiples cherchés sont $${d} \\times 1$, …, $${d} \\times ${ans} = ${d * ans}$ : il y en a **${ans}**.`,
_v: { k: '6N5.nbmult', d, N }
});
});
G._6X_add('6N5', 2, function () {
const k = this.randChoice([2, 5, 10]);
const want = this.randChoice([1, 2, 4, 5]);
const list = k === 5 && want > 1 ? [10 * this.randInt(12, 990), 10 * this.randInt(12, 990) + 5] : [];
while (list.length < want) { const c = k * this.randInt(12, Math.floor(9999 / k)); if (!list.includes(c)) list.push(c); }
if (k === 10) list.push(10 * this.randInt(12, 990) + 5);
while (list.length < 6) { const c = this.randInt(100, 9999); if (c % k !== 0 && !list.includes(c)) list.push(c); }
const nums = this.shuffle(list);
const tx = v => this._6tex(v);
const crit = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0' }[k];
return this._6A_q('6N5', 2, 'Raisonner', {
title: 'Critères de divisibilité',
statement: `On considère les nombres : ${nums.map(c => `$${tx(c)}$`).join(' ; ')}.\n**Combien de ces nombres sont divisibles par $${k}$ ?**`,
type: 'exact', answer: String(want), placeholder: PH_INT,
hint1: `Un nombre est divisible par ${k} si ${crit}.`,
hint2: `Regarde le chiffre des unités de chaque nombre : pour $${tx(nums[0])}$, c'est $${nums[0] % 10}$, donc ce nombre ${nums[0] % k === 0 ? 'est' : 'n\'est pas'} divisible par ${k}.`,
solution: `Un nombre est divisible par ${k} si ${crit}.\n${nums.map(c => `• $${tx(c)}$ : chiffre des unités $${c % 10}$, ${c % k === 0 ? 'divisible' : 'non divisible'} par ${k}`).join('\n')}\nIl y en a **${want}**.`,
_hintLeakOk: true,
_v: { k: '6N5.criteres', k6: k, nums }
});
});
G._6X_origWeight('6N5', 2, 3);
G._6X_add('6N5', 3, function () {
let n, d;
do { n = this.randInt(10, 400); d = this.randChoice([3, 6, 7, 9]); } while ((n * 1000) % d === 0 || Math.round(10 * (n % d) / d) === n % d);
const prec = this.randChoice([['au dixième', 10], ['au centième', 100]]);
const ans = Math.round(n / d * prec[1]) / prec[1];
const tr = Math.floor(n / d * prec[1] * 10) / (prec[1] * 10);
return this._6A_q('6N5', 3, 'Calculer', {
title: 'Valeur approchée d\'un quotient',
statement: `Donner l'arrondi ${prec[0]} du quotient :\n$$${n} \\div ${d}$$`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
hint1: `Pose la division et calcule un chiffre de plus que la précision demandée.`,
hint2: `Pour arrondir ${prec[0]}, on regarde le chiffre suivant : de 0 à 4 on garde, de 5 à 9 on augmente d'un.`,
solution: `**Étape 1 :** la division ne s'arrête pas ; on calcule $${n} \\div ${d} \\approx ${this._6tex(tr)}\\dots$\n**Étape 2 :** on regarde le chiffre ${prec[1] === 10 ? 'des centièmes' : 'des millièmes'} pour arrondir ${prec[0]}.\nL'arrondi ${prec[0]} est **$${this._6tex(ans)}$**.`,
_v: { k: '6N5.approche', n, d, p: prec[1] }
});
});
G._6X_origWeight('6N5', 3, 4);
G._6X_add('6N5', 4, function () {
const pairs = [[3, 4], [4, 5], [3, 5], [5, 6], [4, 7], [3, 7], [5, 7], [2, 9]];
const [a, b] = this.randChoice(pairs);
const L = a * b;
const lo = this.randInt(2, 8) * 10;
let n;
do { n = this.randInt(lo, lo + L - 1); } while (n % a === 0 || n % b === 0);
const ra = n % a, rb = n % b;
const obj = this.randChoice(['billes', 'cartes', 'perles', 'timbres']);
return this._6A_q('6N5', 4, 'Chercher', {
title: 'Énigme des restes',
statement: `Une collection compte entre $${lo}$ et $${lo + L - 1}$ ${obj}.\n• Si on les range par paquets de $${a}$, il en reste $${ra}$.\n• Si on les range par paquets de $${b}$, il en reste $${rb}$.\n**Combien y a-t-il de ${obj} ?**`,
type: 'exact', answer: String(n), placeholder: PH_INT,
hint1: `Écris les nombres de l'intervalle dont le reste dans la division par $${b}$ est $${rb}$, puis teste-les avec $${a}$.`,
hint2: 'Dans une division euclidienne : dividende = diviseur × quotient + reste, avec reste < diviseur.',
solution: `**Étape 1 :** nombres entre $${lo}$ et $${lo + L - 1}$ de la forme $${b} \\times q + ${rb}$ : ${(() => { const l = []; for (let m = lo; m < lo + L; m++) if (m % b === rb) l.push(m); return l.join(' ; '); })()}.\n**Étape 2 :** parmi eux, seul $${n}$ a pour reste $${ra}$ dans la division par $${a}$ : $${n} = ${a} \\times ${Math.floor(n / a)} + ${ra}$.\nIl y a **${n}** ${obj}.`,
_v: { k: '6N5.restes', a, b, lo, ra, rb }
});
});
G._6X_origWeight('6N5', 4, 4);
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
erreur_6N5() {
if (Math.random() < 0.67) {
const b = rnd(3, 9), u = rnd(2, 9), c = rnd(1, 3), N = b * (100 * c + u), deux = Math.random() < 0.5, x = deux ? 10 * c : 100 * c, y = deux ? u : u + (u > 2 && Math.random() < 0.5 ? -1 : 1), juste = 100 * c + u;
return {
type: 'relations', sujet: 'diviser en décomposant', intro: `${nom()} calcule $${N} \\div ${b}$.`, fausse: deux ? 2 : 3,
lignes: [`$${N} = ${b * c * 100} + ${b * u}$`, `$${b * c * 100} \\div ${b} = ${x}$`, `$${b * u} \\div ${b} = ${y}$`, `$${N} \\div ${b} = ${x + y}$`],
pourquoi: deux ? `$${b * c}$ centaines partagées en $${b}$ donnent $${c}$ centaine${c > 1 ? 's' : ''}, et non $${c}$ dizaine${c > 1 ? 's' : ''}.` : `Dans la table de $${b}$, on a $${b} \\times ${u} = ${b * u}$.`,
correction: `$${b * c * 100} \\div ${b} = ${100 * c}$ et $${b * u} \\div ${b} = ${u}$, donc $${N} \\div ${b} = ${100 * c} + ${u} = ${juste}$. On vérifie : $${juste} \\times ${b} = ${N}$.`,
demande: `Combien vaut $${N} \\div ${b}$ ?`, reponse: juste, cible: `${N}/${b}`,
indice: 'Contrôle chaque division par une multiplication.', indice2: 'Relis les lignes dans l\'ordre. À chaque fois, multiplie le résultat par le diviseur.'
};
}
const d = rnd(3, 9), q = rnd(1, 9), h = rnd(1, 3);
const n = d * (100 * h + q);
return {
type: 'relations', sujet: 'diviser en décomposant', intro: `${nom()} calcule $${n} \\div ${d}$.`, fausse: 4,
lignes: [`$${n} = ${d * h * 100} + ${d * q}$`, `$${d * h * 100} \\div ${d} = ${h}00$`, `$${d * q} \\div ${d} = ${q}$`, `$${n} \\div ${d} = ${h}${q}$`],
pourquoi: `Il faut ajouter $${h}00$ et $${q}$ : le résultat a un zéro au rang des dizaines.`,
correction: `$${n} \\div ${d} = ${h}00 + ${q} = ${h * 100 + q}$. On vérifie : $${h * 100 + q} \\times ${d} = ${n}$.`,
demande: `Combien vaut $${n} \\div ${d}$ ?`, reponse: h * 100 + q, cible: `${n}/${d}`,
indice: 'Cherche un ordre de grandeur du résultat.', indice2: 'Vérifie le dernier résultat par une multiplication.'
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
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const R = (x) => Math.round(x * 1e6) / 1e6, F = Math.floor;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const prix = (c) => `${F(c / 100)},${String(c % 100).padStart(2, '0')}`;
const suite = (n) => [...Array(n).keys()];
const unique = (l) => {
const vu = new Set();
return l.map(({ a, m }) => (a instanceof RegExp ? { a, m } : { a: [].concat(a).map(String).filter((v) => v !== 'aucun' && !vu.has(v) && vu.add(v)), m })).filter(({ a }) => a instanceof RegExp || a.length);
};
const fautes = (q, o) => {
const s = q.statement, N = o.nombres(s), [a, b] = N, f = (x) => o.decimal(R(x), 6);
const arrondis = (x) => [f(x), f(Math.round(x * 10) / 10), f(F(x * 10) / 10), f(Math.round(x * 100) / 100), f(F(x * 100) / 100)].filter((v) => /,/.test(v)), autres = (l) => l.map(String).filter((v) => v !== String(q.answer));
const VIRGULE = (x) => ({ a: [f(x * 10), f(x * 100), f(x / 10)], m: 'Les chiffres sont bons, mais pas la place de la virgule. Contrôle en multipliant ta réponse par le diviseur.' });
const ZERO = (x) => ({ a: /[1-9][.,]?0/.test(f(x)) ? f(x).replace(/([1-9][.,]?)0/, '$1') : 'aucun', m: 'As-tu oublié un zéro au quotient ? On en écrit un quand le nombre à partager est plus petit que le diviseur.' });
const COLLE = (n, d) => ({ a: n % d && n === F(n) ? `${F(n / d)},${n % d}` : 'aucun', m: 'Tu as écrit le reste après la virgule. Le reste est en unités : change-le en dixièmes, puis continue à diviser.' });
switch (String(q.title).replace(/^Défi : /, '')) {
case 'Division euclidienne': case 'Division euclidienne par un nombre à deux chiffres': case 'Quotient d\'une division euclidienne': {
const Q = F(a / b), r = a % b;
return /quotient/.test(s) ? [
{ a: f(r), m: 'C\'est le reste. Le quotient dit combien de fois le diviseur tient dans le dividende.' },
{ a: a % b ? arrondis(a / b) : 'aucun', m: 'Tu as continué après la virgule. Dans une division euclidienne, le quotient est un nombre entier.' },
{ a: [f(Q - 1), f(Q + 1), f(Q - 2)], m: `Multiplie ta réponse par $${nb(b)}$, puis compare avec $${nb(a)}$. Le reste doit exister, et rester plus petit que le diviseur.` }, ZERO(Q)
] : [{ a: f(Q), m: 'C\'est le quotient. Le reste est ce qui n\'a pas pu être partagé.' },
{ a: [f(r + b), f(r + 2 * b)], m: `Ce nombre n'est pas plus petit que $${nb(b)}$ : on peut encore enlever une fois le diviseur.` },
{ a: f(b - r), m: 'C\'est ce qui manque pour atteindre le multiple suivant. Le reste se compte à partir du multiple qui est juste avant.' }];
}
case 'Reconnaître un diviseur': case 'Reconnaître un multiple': {
const n = Math.max(a, b), d = Math.min(a, b);
return [{ a: 'Oui', m: `Pour répondre oui, il faut un entier qui, multiplié par $${d}$, donne exactement $${n}$. L'as-tu trouvé ?` },
{ a: 'Non', m: `Pose la division de $${n}$ par $${d}$, ou cherche $${n}$ dans les multiples de $${d}$. Que vaut le reste ?` }];
}
case 'Facteur manquant': case 'Quotient exact (tables de multiplication)': {
const n = Math.max(a, b), d = Math.min(a, b);
return [{ a: f(n - d), m: `Tu as soustrait. Ici, on cherche combien de fois $${d}$ il faut pour faire $${n}$.` },
{ a: f(n * d), m: 'Tu as multiplié les deux nombres. Il faut faire le chemin inverse : une division.' },
{ a: [f(n / d + 1), f(n / d - 1)], m: `Vérifie avec la table de $${d}$ : multiplie ta réponse par $${d}$.` }];
}
case 'Critère de divisibilité par 2': case 'Critère de divisibilité par 5': case 'Critère de divisibilité par 10': case 'Critère de divisibilité': {
const k = +(q.title.match(/\d+$/) || [5])[0];
return (q.options || []).filter((t) => o.nombres(t)[0] % k).map((t) => {
const n = o.nombres(t)[0], fin = n % 10;
return { a: t, m: k === 10 && fin === 5 ? 'Ce nombre se termine par $5$ : il est divisible par $5$, mais pas par $10$.'
: k === 5 && /5/.test(String(n)) ? 'Il y a bien un $5$ dans ce nombre, mais pas à la place des unités. Seul le chiffre des unités compte.'
: `Le chiffre des unités de ce nombre est $${fin}$. Que dit le critère de divisibilité par $${k}$ ?` };
});
}
case 'Compter des multiples': {
const d = a, n = N[2], Q = F(n / d);
return [{ a: f(n % d), m: 'C\'est le reste de la division. Le nombre de multiples se lit ailleurs dans l\'égalité.' },
{ a: n % d ? arrondis(n / d) : 'aucun', m: 'On compte des multiples : la réponse est un nombre entier.' },
{ a: [f(Q + 1), f(Q - 1)], m: `Écris le dernier multiple de $${d}$ que tu as compté. Est-ce bien le dernier qui ne dépasse pas $${n}$ ?` },
{ a: f(d * Q), m: 'C\'est le dernier multiple de la liste. On demande combien il y en a.' }];
}
case 'Critères de divisibilité': {
const k = N[N.length - 1], l = N.slice(0, -1), compte = (g) => f(l.filter(g).length);
return [{ a: compte((n) => n % k), m: `As-tu compté ceux qui ne sont pas divisibles par $${k}$ ? Relis la question.` },
k === 10 ? { a: compte((n) => n % 5 === 0), m: 'As-tu compté aussi les nombres terminés par $5$ ? Ils sont divisibles par $5$, mais pas par $10$.' }
: k === 5 ? { a: [compte((n) => n % 10 === 0), compte((n) => n % 10 === 5)], m: 'Deux chiffres des unités conviennent pour $5$. As-tu pensé aux deux ?' }
: { a: compte((n) => n % 10 === 0), m: 'As-tu gardé seulement ceux qui se terminent par $0$ ? Pour $2$, d\'autres chiffres des unités conviennent.' },
{ a: autres(suite(7)), m: 'Reprends les nombres un par un, et barre ceux dont le chiffre des unités ne convient pas.' }];
}
case 'Problème de rangement': case 'Problème de groupement': {
const [n, d] = [Math.max(a, b), Math.min(a, b)], Q = F(n / d), min = /minimum/.test(s);
return [min ? { a: f(Q), m: 'C\'est le quotient. Que deviennent les objets ou les personnes du reste ?' } : { a: f(Q + 1), m: 'La dernière n\'est pas remplie. La question porte seulement sur celles qui sont complètes.' },
{ a: f(n % d), m: 'C\'est le reste de la division. Relis ce que l\'on cherche.' },
{ a: arrondis(n / d), m: 'La réponse doit être un nombre entier. Fais une division euclidienne, puis relis la question.' }];
}
case 'Diviser un décimal par un entier':
return [COLLE(a, b), { a: f(a * b), m: 'Tu as multiplié. Le résultat d\'un partage en plusieurs parts est plus petit que le nombre de départ.' }, VIRGULE(a / b), ZERO(a / b)];
case 'Quotient décimal exact':
return [{ a: f(F(a / b)), m: 'C\'est le quotient entier, mais il reste quelque chose. Continue la division après la virgule.' },
COLLE(a, b), VIRGULE(a / b), { a: f(a * b), m: 'Tu as multiplié les deux nombres. Le signe $\\div$ demande une division.' }];
case 'Problème de partage équitable': case 'Division décimale': {
const red = q.title === 'Division décimale', t = red ? a : N[N.length - 2], d = red ? 4 : N[N.length - 1];
return [{ a: red || d < 4 ? 'aucun' : arrondis(t / (d - 2)), m: 'As-tu compté tout le monde ? Les deux premiers prénoms participent aussi au partage.' },
{ a: f(F(t / d)), m: 'C\'est la partie entière du quotient. Il reste encore de l\'argent à partager : continue la division après la virgule.' },
{ a: f(t * d), m: 'Tu as multiplié. Chacun ne peut pas recevoir ou payer plus que la somme totale.' }, VIRGULE(t / d), ZERO(t / d)];
}
case 'Retrouver le dividende': {
const [d, Q, r] = N;
return [{ a: f(d * Q), m: 'Tu as multiplié le diviseur par le quotient. As-tu pensé au reste ?' }, { a: f(d * Q - r), m: 'Tu as enlevé le reste. Le dividende contient le diviseur plusieurs fois, et encore le reste en plus.' },
{ a: f(d * (Q + r)), m: 'Tu as ajouté le reste avant de multiplier. La multiplication se fait d\'abord, le reste s\'ajoute après.' },
{ a: f(d + Q + r), m: 'Tu as tout additionné. Le quotient dit combien de fois on prend le diviseur.' }, { a: [f(d * r + Q), f(Q * r + d)], m: 'Les trois nombres n\'ont pas le même rôle. Relis l\'égalité de la division euclidienne.' }];
}
case 'Valeur approchée d\'un quotient': {
const x = a / b, p = /centième/.test(s) ? 100 : 10, z = p === 100 ? 10 : 100;
return [{ a: f((Math.round(x * p) === F(x * p) ? Math.ceil(x * p) : F(x * p)) / p), m: 'La précision est bonne. Pour choisir le dernier chiffre, calcule un chiffre de plus, puis compare-le à $5$.' },
{ a: [f(Math.round(x * z) / z), f(F(x * z) / z), f(Math.round(x))], m: 'Ce n\'est pas la précision demandée. Relis la consigne.' }, { a: `${F(x)},${a % b}`, m: 'Tu as écrit le reste après la virgule. Le reste est en unités : change-le en dixièmes, puis continue à diviser.' }];
}
case 'Liste des diviseurs': {
const n = a, l = suite(n).map((i) => i + 1).filter((i) => n % i === 0), k = l.length;
return [{ a: f(k / 2), m: 'As-tu compté les paires ? Chaque paire donne deux diviseurs.' }, { a: '1', m: `Le nombre $1$ est bien un diviseur de $${n}$. Mais $${n}$ se divise aussi par lui-même.` },
{ a: [f(k - 2), f(k - 1)], m: `As-tu pensé à $1$ et à $${n}$ ? Écris ensuite les diviseurs par paires.` }, { a: autres(suite(14)), m: `Écris tous les produits de deux entiers égaux à $${n}$, dans l'ordre : $1 \\times ${n}$, puis essaie $2$, $3$, etc. Un même diviseur ne compte qu'une fois.` }];
}
case 'Corriger l\'erreur : diviser en décomposant': {
const d = o.nombres(s.split('Ligne')[0])[1], l = o.nombres((s.match(/Ligne 4\*\* : (.*)/) || ['', ''])[1]);
return [{ a: f(l[l.length - 1]), m: 'C\'est le résultat du travail faux. Contrôle-le par une multiplication.' }, VIRGULE(l[0] / d)];
}
case 'Énigme des restes': case 'Nombre de billes': {
const red = !/Énigme/.test(q.title), [lo, hi, x, rx, y, ry] = red ? [50, 70, 6, 1, 5, 0] : N, l = suite(hi - lo + 1).map((i) => lo + i), un = (d, e, r1, r2) => l.filter((n) => n % d === r1 && n % e !== r2).map(f);
return [{ a: un(x, y, rx, ry), m: `Les paquets de $${x}$ conviennent. Vérifie maintenant le reste avec des paquets de $${y}$.` },
{ a: un(y, x, ry, rx), m: `Les paquets de $${y}$ conviennent. Vérifie maintenant le reste avec des paquets de $${x}$.` },
{ a: f(x * y), m: 'Tu as multiplié les tailles des paquets. Il faut aussi tenir compte des restes.' }];
}
case 'Divisible par deux nombres': {
const [n, x, y] = N, apres = (d) => (F(n / d) + 1) * d, p = x * y;
return [{ a: f(p), m: `Ce nombre est bien divisible par les deux. Mais est-il plus grand que $${n}$ ?` }, { a: f(F(n / p) * p), m: `Ce nombre est bien divisible par les deux. Mais il doit être plus grand que $${n}$.` },
{ a: f(apres(p) + p), m: 'Ce nombre convient, mais ce n\'est pas le plus petit.' },
{ a: [x, y].map(apres).filter((v) => v % p).map(f), m: `Ce nombre est divisible par un seul des deux nombres $${x}$ et $${y}$.` }];
}
case 'Chiffre manquant et divisibilité par 9': {
const c = (s.match(/nombre \$([\d\\square{} ]+)\$ soit/) || ['', ''])[1].match(/\d/g) || [], t = c.reduce((u, v) => u + +v, 0);
return [{ a: f(t), m: 'C\'est la somme des chiffres connus. Que faut-il ajouter pour obtenir un multiple de $9$ ?' }, { a: f(t % 9), m: 'As-tu cherché ce qui dépasse un multiple de $9$ ? Il faut ce qui manque pour atteindre le suivant.' },
{ a: autres(suite(10)), m: `Avec ton chiffre, calcule la somme de tous les chiffres : est-ce un multiple de $9$ ?` }];
}
case 'Premier multiple commun': {
const [x, y] = N.slice(-2), g = pgcd(x, y);
return [{ a: f(x * y), m: 'C\'est bien un multiple commun, mais est-ce le premier ? Écris les deux listes de multiples.' }, { a: f(2 * x * y / g), m: 'C\'est bien un multiple commun, mais ce n\'est pas le premier.' },
{ a: f(x + y), m: 'Tu as additionné les deux durées. Cherche plutôt les moments où chacun revient.' }, { a: f(g), m: 'C\'est un diviseur commun. Ici, on cherche un multiple commun.' },
{ a: [f(x), f(y)], m: 'À ce moment-là, l\'un des deux est revenu. L\'autre aussi ? Écris les deux listes de multiples.' }, { a: f(Math.abs(x - y)), m: 'Tu as calculé l\'écart entre les deux durées. Cherche plutôt les moments où chacun revient.' }];
}
case 'Calendrier et division euclidienne': {
const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], d = J.indexOf((s.match(/sommes (\w+)/) || [])[1]), n = N[N.length - 1];
return [{ a: J[(d + n + 6) % 7], m: 'As-tu compté aujourd\'hui comme premier jour ? Le premier jour qui passe est demain.' },
{ a: J[d], m: 'Ce serait vrai si le nombre de jours était un multiple de $7$. Que vaut le reste de la division par $7$ ?' },
{ a: /./, m: 'Après des semaines complètes, on retombe sur le jour de départ. Avance ensuite d\'autant de jours que le reste de la division par $7$.' }];
}
default: return [];
}
};
const sauts = (n, b) => {
const Q = F(n / b), fin = b * (Q + 1), u = 300 / fin, X = (v) => R(v * u);
return fig(`Demi-droite graduée de 1 en 1, de 0 à ${fin}. Des sauts de ${b} partent de 0 et arrivent à ${suite(Q).map((i) => b * (i + 1)).join(', ')}. Une flèche marque le nombre ${n}, avant ${fin}.`,
L(0, 0, 308, 0) + suite(fin + 1).map((i) => L(X(i), i % b ? -3 : -7, X(i), i % b ? 3 : 7, { w: i % b ? 1 : 1.8 })).join('')
+ suite(Q).map((i) => `<path d="M ${X(b * i)} -6 Q ${X(b * i + b / 2)} -40 ${X(b * i + b)} -6" fill="none" stroke="${C.bleu}" stroke-width="2.5"/>` + T(X(b * i + b / 2), -30, `+${b}`, { c: C.bleu, t: 14, g: 700 })).join('')
+ suite(Q + 2).map((i) => T(X(b * i), 23, String(b * i), { t: 14 })).join('') + L(X(n), 0, X(n), 34, { c: C.orange, w: 2.5 }) + T(X(n), 49, String(n), { c: C.orange, g: 700 }));
};
const posee = (D, cache) => {
const mot = (s, col, y, o) => (s === '?' ? T(12 + 20 * (col - 0.5), y, '?', { t: 19, c: C.rouge, g: 700 }) : [...String(s)].reverse().map((c, i) => T(12 + 20 * (col - i), y, c, Object.assign({ t: 18 }, c === '?' ? { c: C.rouge, g: 700 } : {}, o))).join(''));
const v = (k) => (cache === k ? '?' : D[k]), quot = `${D.q1}${v('q2')}${v('q3')}`;
return fig(`Division posée de ${D.n} par ${cache === 'd' ? 'un diviseur caché' : D.d}. Quotient : ${quot}. Sous le dividende, de haut en bas : ${D.n2}, puis ${v('n3')}, et enfin le dernier reste, ${D.r}.`.replace(/\?/g, 'un nombre caché').replace(/Quotient : (\d*)un nombre caché(\d*)/, (m, x, y) => `Quotient : ${[...x, 'chiffre caché', ...y].join(', ')}`),
mot(D.n, 2, 0) + mot(D.n2, 1, 28) + mot(v('n3'), 2, 56) + mot(D.r, 2, 84) + L(68, -18, 68, 92) + T(86, 0, cache === 'd' ? '?' : String(D.d), { t: 18, ...(cache === 'd' ? { c: C.rouge, g: 700 } : {}) }) + L(68, 9, 140, 9) + mot(quot, 5.7, 32));
};
const forme = { ronde: (x) => cercle(x, 0, 8, { fond: C.bleu, f: 0.6, c: C.bleu }), carrée: (x) => rect(x - 8, -8, 16, 16, { fond: C.orange, f: 0.6, c: C.orange }), triangulaire: (x) => polygone([[x - 9, 8], [x + 9, 8], [x, -9]], { fond: C.vert, f: 0.6, c: C.vert }) };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N5: (q, o) => unique(fautes(q, o)),
familles_6N5() {
return {
1: [
() => {
const [b, Q, r] = cherche(() => { const x = rnd(4, 9); return [x, rnd(3, 8), rnd(1, x - 1)]; }, ([x, y, z]) => x * (y + 1) < 51 && x !== y && x !== y + 1 && y !== z && x - z !== z && y + 1 !== z && x - z !== y), n = b * Q + r, quot = rnd(0, 1);
return exo({
title: 'Lire une division sur une demi-droite', skill: 'Voir le quotient et le reste',
statement: `En partant de $0$, on fait des sauts de $${b}$ sans dépasser $${n}$.${sauts(n, b)}Quel est le **${quot ? 'quotient' : 'reste'}** de la division euclidienne de $${n}$ par $${b}$ ?`, answer: String(quot ? Q : r),
hint1: quot ? 'Que compte le quotient sur ce dessin ?' : 'Regarde où s\'arrête le dernier saut. Que reste-t-il à parcourir ?', hint2: quot ? 'Le quotient est le nombre de sauts complets.' : `Le dernier saut arrive à $${b * Q}$. Compte à partir de là, jusqu'à $${n}$.`,
solution: `Il y a $${Q}$ sauts complets de $${b}$ : on arrive à $${b * Q}$. De $${b * Q}$ à $${n}$, il reste $${r}$.\n\n$$${n} = ${b} \\times ${Q} + ${r}$$\n\nLe ${quot ? `quotient est $${Q}$` : `reste est $${r}$`}.`,
fautes: quot ? [{ a: String(r), m: 'C\'est le reste : ce qu\'il y a après le dernier saut.' }, { a: String(Q + 1), m: 'Compte les sauts, pas les graduations. Un saut incomplet ne compte pas.' }, { a: String(b), m: 'C\'est la longueur d\'un saut, donc le diviseur.' }, { a: String(b * Q), m: 'C\'est le nombre où arrive le dernier saut. Combien de sauts a-t-on faits ?' }]
: [{ a: String(Q), m: 'C\'est le nombre de sauts, donc le quotient.' }, { a: String(b - r), m: `C'est ce qui manque pour aller jusqu'à $${b * Q + b}$. Le reste se compte à partir du dernier saut.` }, { a: String(b * Q), m: `C'est le nombre où arrive le dernier saut. Que reste-t-il jusqu'à $${n}$ ?` }, { a: String(b), m: 'C\'est la longueur d\'un saut. Un reste est toujours plus petit que le diviseur.' }]
});
},
() => {
const [b, Q, r] = cherche(() => { const x = rnd(4, 12); return [x, rnd(4, 15), rnd(1, x - 2)]; }, ([x, y, z]) => x !== y && x !== y + 1 && y > 1 && (x * y + z) % (x - 1)), n = b * Q + r, e = b - 1;
return qcm({
title: 'Reconnaître une division euclidienne', skill: 'Contrôler le reste',
statement: `Quelle égalité correspond à la division euclidienne de $${n}$ par $${b}$ ?`, bon: `$${n} = ${b} \\times ${Q} + ${r}$`,
faux: [[`$${n} = ${b} \\times ${Q - 1} + ${r + b}$`, `Le calcul est juste, mais $${r + b}$ n'est pas plus petit que $${b}$ : la division n'est pas terminée.`]].concat(melange([
[`$${n} = ${b} \\times ${Q + 1} - ${b - r}$`, 'Le calcul est juste, mais on enlève un nombre. Dans une division euclidienne, on ajoute le reste.'],
[`$${n} = ${b} \\times ${Q} + ${r + 1}$`, `Refais le calcul à droite du signe $=$ : obtient-on bien $${n}$ ?`],
[`$${n} = ${e} \\times ${F(n / e)} + ${n % e}$`, `Le calcul est juste, mais quel est le diviseur ici ? On veut diviser par $${b}$.`]])),
hint1: 'Deux choses à vérifier : le calcul est juste, et le reste est plus petit que le diviseur.', hint2: `Le diviseur est $${b}$. Le reste doit donc être plus petit que $${b}$.`,
solution: `$${b} \\times ${Q} = ${b * Q}$ et $${b * Q} + ${r} = ${n}$ : le calcul est juste.\n\nLe reste $${r}$ est plus petit que le diviseur $${b}$. C'est donc $${n} = ${b} \\times ${Q} + ${r}$.`
});
},
() => {
const [d, k] = cherche(() => [rnd(3, 12), rnd(3, 9)], ([x, y]) => x !== y), n = d * k, e = cherche(() => rnd(3, 11), (x) => n % x), M = (x, y) => `$${x}$ est un multiple de $${y}$`, V = (x, y) => `$${x}$ est un diviseur de $${y}$`, B = (x, y) => `$${x}$ est divisible par $${y}$`;
const x = pick([d, k]), [bon, sens] = pick([[M(n, x), 'M'], [B(n, x), 'B'], [V(x, n), 'V']]), non = `Les multiples de $${n}$ sont $${n}$, $${2 * n}$, $${3 * n}$… Et $${x}$ ?`;
return qcm({
title: 'Multiple ou diviseur : la phrase juste', skill: 'Employer les mots multiple et diviseur',
statement: `On sait que $${d} \\times ${k} = ${n}$. Quelle phrase est juste ?`, bon,
faux: melange([[M(x, n), non], [V(n, x), `Un diviseur de $${x}$ n'est jamais plus grand que $${x}$. Les deux nombres sont-ils à la bonne place ?`], [B(x, n), `Peut-on partager $${x}$ en parts entières de $${n}$ ? Regarde lequel des deux est le plus grand.`]]).slice(0, 2)
.concat([sens === 'V' ? [V(e, n), `Essaie : la division de $${n}$ par $${e}$ tombe-t-elle juste ?`] : [M(n, e), `Essaie : $${n}$ est-il dans la table de $${e}$ ?`]]),
hint1: 'Un multiple s\'obtient en multipliant. Un diviseur est un nombre par lequel on peut diviser sans reste.', hint2: `$${n}$ est le résultat de la multiplication : il est plus grand que $${d}$ et que $${k}$.`,
solution: `$${n} = ${d} \\times ${k}$ : $${n}$ est un multiple de $${d}$ et de $${k}$, et il est divisible par ces deux nombres. $${d}$ et $${k}$ sont des diviseurs de $${n}$.\n\nLa phrase juste est : ${bon}.`
});
}
],
2: [
() => {
const [obj, un, boite, choix, le] = pick([['œufs', 'œuf', 'boîtes', [6, 10, 12], 'la dernière boîte'], ['photos', 'photo', 'pages d\'album', [6, 8, 9], 'la dernière page'], ['balles de tennis', 'balle', 'tubes', [3, 4], 'le dernier tube'], ['yaourts', 'yaourt', 'cartons', [16, 24], 'le dernier carton'], ['bouteilles', 'bouteille', 'casiers', [6, 12, 20], 'le dernier casier'], ['cahiers', 'cahier', 'paquets', [5, 10, 25], 'le dernier paquet']]);
const [b, Q, r] = cherche(() => { const x = pick(choix); return [x, rnd(4, 14), rnd(1, x - 1)]; }, ([x, y, z]) => 2 * z !== x && x - z !== y && x - z !== y + 1 && z !== y && z !== y + 1), n = b * Q + r, de = obj === 'œufs' ? 'd\'œufs' : `de ${obj}`;
return exo({
title: 'Compléter la dernière boîte', skill: 'Interpréter le reste',
statement: `On range $${n}$ ${obj} dans des ${boite} de $${b}$. On remplit chaque ${le.replace(/^.*derni\S+ /, '')} avant de passer ${/^la/.test(le) ? 'à la suivante. La dernière n\'est pas pleine' : 'au suivant. Le dernier n\'est pas plein'}.\n\nCombien ${de} manque-t-il pour remplir ${le} ?`, answer: String(b - r),
hint1: 'Fais la division euclidienne. Que représente le reste ?', hint2: `$${n} = ${b} \\times ${Q} + ${r}$. Dans ${le}, il y a seulement $${r}$ ${pl(r, un, obj)}.`,
solution: `$${n} = ${b} \\times ${Q} + ${r}$.\n\nDans ${le}, il y a $${r}$ ${pl(r, un, obj)} pour $${b}$ places. Il en manque $${b} - ${r} = ${b - r}$.\n\nOn vérifie : $${n} + ${b - r} = ${n + b - r}$, et $${n + b - r} = ${b} \\times ${Q + 1}$.`,
fautes: [{ a: String(r), m: `C'est ce qu'il y a déjà dans ${le}. On demande ce qui manque.` }, { a: String(Q), m: `C'est le quotient. Il compte les ${boite}, et non les ${obj}.` }, { a: String(Q + 1), m: `C'est le nombre de ${boite}. On demande un nombre ${de}.` }, { a: String(n + b - r), m: `C'est le nombre total ${de} si tout était plein. Combien faut-il en ajouter ?` }]
});
},
() => {
const E = { q: 'une division euclidienne ; la réponse est le quotient', u: 'une division euclidienne ; la réponse est le quotient plus $1$', r: 'une division euclidienne ; la réponse est le reste', d: 'une division décimale ; la réponse est le quotient à virgule' };
const M = { q: 'Le quotient entier compte ce qui est complet. Est-ce ce que la question demande ici ?', u: 'On ajoute $1$ quand ce qui dépasse a besoin d\'une place en plus. Est-ce le cas ici ?', r: 'Le reste est ce qui n\'a pas pu être partagé ou rangé. Est-ce ce que la question demande ici ?', d: 'La division décimale coupe ce qui reste en dixièmes. Est-ce possible ici, et est-ce utile pour cette question ?' };
const p = prenom(), c = pick(['q', 'u', 'r', 'd']), [n, b] = cherche(() => (c === 'd' ? [rnd(13, 58), pick([4, 5, 8])] : [rnd(35, 98), rnd(6, 9)]), ([x, y]) => x % y && x % y !== F(x / y) && x > 2 * y && (c !== 'd' || 100 * x % y === 0)), Q = F(n / b), r = n % b, t = n - r;
const [texte, fin] = pick({
q: [[`Une fleuriste a $${n}$ roses. Elle fait des bouquets de $${b}$ roses. Combien de bouquets complets peut-elle faire ?`, `On compte seulement les bouquets complets : il y en a $${Q}$.`], [`Une place de cinéma coûte $${b}$ €. Combien de places peut-on payer au maximum avec $${n}$ € ?`, `On ne paie pas un morceau de place : on peut payer $${Q}$ places, et il reste $${r}$ €.`], [`Dans une bande de tissu de $${n}$ m, on découpe des morceaux de $${b}$ m. Combien de morceaux entiers obtient-on ?`, `Un tissu se coupe, mais on compte des morceaux entiers de $${b}$ m : il y en a $${Q}$.`]],
u: [[`Une barque transporte au plus $${b}$ passagers. $${n}$ passagers veulent traverser. Combien de traversées faut-il au minimum ?`, `Avec $${Q}$ traversées, il reste $${r}$ ${pl(r, 'passager')} sur la rive : il faut une traversée de plus, soit $${Q + 1}$.`], [`${p.nom} colle $${n}$ images dans un album, avec $${b}$ images par page. Combien de pages faut-il pour toutes les coller ?`, `Avec $${Q}$ pages, il reste $${r}$ ${pl(r, 'image')} : il faut une page de plus, soit $${Q + 1}$.`], [`On installe $${n}$ personnes à des tables de $${b}$ places. Combien de tables faut-il au minimum pour asseoir tout le monde ?`, `Avec $${Q}$ tables, il reste $${r}$ ${pl(r, 'personne')} debout : il faut une table de plus, soit $${Q + 1}$.`]],
r: [[`${p.nom} distribue $${n}$ jetons à $${b}$ joueurs. Chacun en reçoit le même nombre, le plus grand possible. Combien de jetons ne sont pas distribués ?`, `Les joueurs reçoivent $${t}$ jetons en tout. Le reste est $${r}$.`], [`On range $${n}$ chaises en rangées de $${b}$. Combien de chaises ne sont pas dans une rangée complète ?`, `Les rangées complètes contiennent $${t}$ chaises. Le reste est $${r}$.`], [`${p.nom} fait des bracelets de $${b}$ perles, avec $${n}$ perles. On fait le plus de bracelets possible. Combien de perles ne servent pas ?`, `Les bracelets utilisent $${t}$ perles. Le reste est $${r}$.`]],
d: [[`$${b}$ amis achètent ensemble un cadeau à $${n}$ €. Chacun paie la même somme. Combien paie chaque personne ?`, `Un euro se partage en centimes : $${n} \\div ${b} = ${nb(n / b)}$. Chacun paie $${nb(n / b)}$ €.`], [`On coupe une corde de $${n}$ m en $${b}$ morceaux de même longueur. On utilise toute la corde. Combien mesure un morceau ?`, `Une longueur se coupe : $${n} \\div ${b} = ${nb(n / b)}$. Un morceau mesure $${nb(n / b)}$ m.`], [`On verse $${n}$ L de jus dans $${b}$ bidons, la même quantité dans chacun. On utilise tout le jus. Quelle quantité contient un bidon ?`, `Une quantité de jus se partage : $${n} \\div ${b} = ${nb(n / b)}$. Un bidon contient $${nb(n / b)}$ L.`]]
}[c]);
return qcm({
title: 'Choisir la division et utiliser le résultat', skill: 'Choisir entre division euclidienne et division décimale',
statement: `${texte}\n\nQuelle division faut-il faire, et comment répondre ?`, bon: E[c], faux: Object.keys(E).filter((k) => k !== c).map((k) => [E[k], M[k]]),
hint1: 'La réponse doit-elle être un nombre entier ? Imagine la scène.', hint2: 'Demande-toi ce que devient ce qui reste : on l\'oublie, on lui fait une place, on le compte, ou on le coupe ?',
solution: `${c === 'd' ? '' : `$${n} = ${b} \\times ${Q} + ${r}$.\n\n`}${fin}\n\nC'est donc ${E[c]}.`
});
},
() => {
const k = pick([10, 100, 1000]), [b, n] = cherche(() => [rnd(3, 9), k === 10 ? rnd(130, 899) : rnd(1001, 9899)], ([y, x]) => x / y > 1.15 * k && x / y < 8.7 * k && x % 10), I = (x) => `entre $${nb(x)}$ et $${nb(10 * x)}$`;
return qcm({
title: 'Encadrer un quotient sans poser la division', skill: 'Prévoir la taille d\'un quotient',
statement: `Sans poser la division, entre quels nombres se trouve le quotient de $${nb(n)}$ par $${b}$ ?`, bon: I(k), faux: [1, 10, 100, 1000].filter((x) => x !== k).map((x) => [I(x), `Contrôle avec $${b} \\times ${nb(x)} = ${nb(b * x)}$ et $${b} \\times ${nb(10 * x)} = ${nb(10 * b * x)}$ : est-ce que $${nb(n)}$ se trouve entre les deux ?`]),
hint1: `Multiplie $${b}$ par $10$, par $100$, par $1\\,000$, et compare avec $${nb(n)}$.`, hint2: `Par exemple, $${b} \\times 100 = ${nb(100 * b)}$. Le nombre $${nb(n)}$ est-il plus petit ou plus grand ?`,
solution: `$${b} \\times ${nb(k)} = ${nb(b * k)}$ et $${b} \\times ${nb(10 * k)} = ${nb(10 * b * k)}$.\n\nOr $${nb(b * k)} < ${nb(n)} < ${nb(10 * b * k)}$. Le quotient est donc ${I(k)}. Sa partie entière a $${String(k).length}$ chiffres.`
});
}
],
3: [
() => {
const D = cherche(() => {
const d = rnd(3, 9), n = rnd(d * 100 + 10, 998), a = F(n / 100), r1 = a % d, n2 = 10 * r1 + F(n / 10) % 10, r2 = n2 % d, n3 = 10 * r2 + n % 10;
return { d, n, q1: F(a / d), r1, n2, q2: F(n2 / d), r2, n3, q3: F(n3 / d), r: n3 % d };
}, (x) => x.r && x.r1 && x.r2 && x.r !== x.q3 && x.r2 !== x.q2 && x.q2 && x.q3 && x.n % 10 && x.r2 !== x.q3 && x.q2 !== x.d && x.q3 !== x.d && x.r !== x.d && x.q2 !== x.r1 && x.q3 !== x.q2);
const c = pick(['d', 'q2', 'q3', 'n3']), u = D.n % 10, Q = 100 * D.q1 + 10 * D.q2 + D.q3, n = c === 'q3' ? D.n3 : D.n2, x = c === 'q3' ? D.q3 : D.q2;
const [h1, h2, sol, err] = {
d: ['Comment retrouver le dividende quand on connaît le diviseur, le quotient et le reste ?', `Sans le reste, il y a $${D.n} - ${D.r} = ${D.n - D.r}$. C'est $${Q}$ fois le diviseur.`, `Le diviseur multiplié par $${Q}$, plus le reste $${D.r}$, donne $${D.n}$. Donc le diviseur multiplié par $${Q}$ donne $${D.n - D.r}$.\n\n$${Q} \\times ${D.d} = ${D.n - D.r}$ : le diviseur est $${D.d}$.`,
[{ a: String(D.q1), m: 'C\'est le premier chiffre du quotient. Le diviseur est écrit au-dessus du quotient.' }, { a: suite(D.r + 1).slice(1).map(String), m: `Le dernier reste est $${D.r}$. Le diviseur est toujours plus grand que le reste.` }, { a: suite(10).slice(1).map(String).filter((v) => +v > D.r && +v !== D.d), m: `Multiplie $${Q}$ par ta réponse, puis ajoute le reste : retrouves-tu $${D.n}$ ?` }]],
q: [`Ce chiffre dit combien de fois $${D.d}$ tient dans un nombre écrit à gauche. Lequel ?`, `Combien de fois $${D.d}$ tient-il dans $${n}$ ?`, `On cherche combien de fois $${D.d}$ tient dans $${n}$. Or $${n} = ${D.d} \\times ${x}${n % D.d ? ` + ${n % D.d}` : ''}$.\n\nLe chiffre caché est $${x}$.`,
[{ a: String(n % D.d), m: 'C\'est un reste. Le chiffre du quotient dit combien de fois on a pris le diviseur.' }, { a: suite(10).map(String).filter((v) => +v !== x && +v !== n % D.d), m: `Regarde le nombre $${n}$, à gauche. Multiplie $${D.d}$ par ta réponse : est-ce le plus grand multiple qui ne dépasse pas $${n}$ ?` }]],
n3: ['Que fait-on après chaque soustraction, avant de diviser à nouveau ?', `Dans $${D.n2}$, on prend $${D.q2}$ fois $${D.d}$. Calcule ce qui reste, puis abaisse le chiffre des unités.`, `$${D.n2} = ${D.d} \\times ${D.q2} + ${D.r2}$. Il reste $${D.r2}$ dizaine${D.r2 > 1 ? 's' : ''}.\n\nOn abaisse le chiffre des unités, $${u}$ : le nombre caché est $${D.n3}$.`,
[{ a: String(D.r2), m: 'C\'est le reste, mais il manque une étape : on abaisse ensuite le chiffre suivant.' }, { a: String(u), m: 'C\'est le chiffre abaissé. Il se place à la suite d\'un reste.' }, { a: String(D.r2 + u), m: 'Tu as additionné le reste et le chiffre abaissé. On écrit le chiffre à la suite du reste.' }, { a: String(D.d * D.q3), m: 'C\'est ce que l\'on enlève à la dernière étape. Il faut encore tenir compte du reste.' }]]
}[c[0] === 'q' ? 'q' : c];
return exo({
title: 'Un nombre caché dans une division posée', skill: 'Comprendre les étapes de la division posée',
statement: `Dans cette division posée, un nombre est caché par « ? ».${posee(D, c)}Quel est ${c[0] === 'q' ? 'le chiffre caché' : 'le nombre caché'} ?`, answer: String(D[c]), hint1: h1, hint2: h2, solution: sol, fautes: unique(err)
});
},
() => {
const [x, y, r] = cherche(() => [rnd(5, 9), rnd(10, 19), rnd(2, 12)], ([a, b, c]) => c !== a && c < b && c % a && a !== c % a), n = x * y + r, petit = r < x, c = melange([
petit ? { t: `Dans la division euclidienne de $${n}$ par $${x}$, le quotient est $${y}$.`, v: true, p: `$${n} = ${x} \\times ${y} + ${r}$ et $${r} < ${x}$ : le quotient est bien $${y}$.` } : { t: `Dans la division euclidienne de $${n}$ par $${x}$, le ${rnd(0, 1) ? `reste est $${r}$` : `quotient est $${y}$`}.`, v: false, p: `$${r}$ n'est pas plus petit que $${x}$. La bonne égalité est $${n} = ${x} \\times ${F(n / x)} + ${n % x}$.` },
rnd(0, 1) ? { t: `Dans la division euclidienne de $${n}$ par $${y}$, le quotient est $${x}$.`, v: true, p: `$${n} = ${y} \\times ${x} + ${r}$ et $${r} < ${y}$ : le quotient est bien $${x}$.` } : { t: `Dans la division euclidienne de $${n}$ par $${y}$, le reste est $${x}$.`, v: false, p: `$${n} = ${y} \\times ${x} + ${r}$ et $${r} < ${y}$ : le reste est $${r}$, et $${x}$ est le quotient.` },
rnd(0, 1) ? { t: `$${n - r}$ est un multiple de $${y}$.`, v: true, p: `$${n - r} = ${x} \\times ${y}$.` } : { t: `$${n - r}$ est un diviseur de $${y}$.`, v: false, p: `$${n - r} = ${x} \\times ${y}$ : $${n - r}$ est un multiple de $${y}$, et non un diviseur.` },
rnd(0, 1) ? { t: `$${n}$ est divisible par $${x}$.`, v: false, p: `Le reste de la division de $${n}$ par $${x}$ est $${n % x}$, pas $0$.` } : { t: `$${x}$ est un diviseur de $${n - r}$.`, v: true, p: `$${n - r} = ${x} \\times ${y}$ : la division de $${n - r}$ par $${x}$ tombe juste.` }]);
const k = c.filter((z) => z.v).length;
if (k === 4 || !k) { const i = c.findIndex((z) => /divi/.test(z.t) && !/Dans/.test(z.t)); c[i] = k ? { t: `$${n}$ est divisible par $${x}$.`, v: false, p: `Le reste de la division de $${n}$ par $${x}$ est $${n % x}$, pas $0$.` } : { t: `$${y}$ est un diviseur de $${n - r}$.`, v: true, p: `$${n - r} = ${x} \\times ${y}$ : la division de $${n - r}$ par $${y}$ tombe juste.` }; }
return multi({
titre: 'Une égalité, deux divisions', competence: 'Exploiter l\'égalité de la division euclidienne', sujet: `Voici une égalité : $${n} = ${x} \\times ${y} + ${r}$. Elle permet de juger chaque phrase, presque sans calcul.`, propositions: c,
indice: 'Pour chaque division, repère le diviseur. Le reste est-il plus petit que lui ?', indice2: `Un des produits de l'égalité donne un multiple de $${x}$ et de $${y}$ : c'est $${x} \\times ${y}$.`
});
},
() => {
const [des, le, lo, hi] = pick([['yaourts', 'un yaourt', 28, 72], ['piles', 'une pile', 65, 145], ['cahiers', 'un cahier', 85, 240], ['stylos', 'un stylo', 45, 135], ['bouteilles d\'eau', 'une bouteille', 32, 78]]);
const [m, n, u, v] = cherche(() => [pick([3, 4, 5, 6]), pick([5, 6, 8, 9]), rnd(lo, hi), rnd(lo, hi)], ([a, b, c, d]) => a < b && Math.abs(c - d) > 2 && Math.abs(c - d) < 0.3 * c && a * c + 20 < b * d && c % 10 && d % 10), z = Math.min(u, v);
return exo({
title: 'Comparer deux lots', skill: 'Résoudre un problème avec une division décimale',
statement: `Les mêmes ${des} sont vendu${/^une/.test(le) ? 'e' : ''}s de deux façons :\n• un lot de $${m}$, à ${prix(m * u)} € ;\n• un lot de $${n}$, à ${prix(n * v)} €.\n\nDans le lot le plus avantageux, combien coûte ${le}, en euros ?`, answer: rep(z / 100), acceptedAnswers: [prix(z)],
hint1: `On ne compare pas les prix des lots : ils ne contiennent pas le même nombre de ${des}.`, hint2: `Calcule le prix d'une seule unité dans chaque lot : $${nb(m * u / 100)} \\div ${m}$ et $${nb(n * v / 100)} \\div ${n}$.`,
solution: `On calcule le prix à l'unité dans chaque lot.\n\n$${nb(m * u / 100)} \\div ${m} = ${nb(u / 100)}$\n\n$${nb(n * v / 100)} \\div ${n} = ${nb(v / 100)}$\n\nLe plus avantageux est le lot de $${u < v ? m : n}$ : ${le} y coûte ${prix(z)} €.`,
fautes: [{ a: rep(Math.max(u, v) / 100), m: 'C\'est le prix à l\'unité dans un des deux lots. Calcule-le aussi dans l\'autre, puis compare.' }, { a: [rep(m * u / 100), rep(n * v / 100)], m: 'C\'est le prix d\'un lot entier. On demande le prix d\'une seule unité.' }, { a: rep((n * v - m * u) / 100), m: 'C\'est l\'écart entre les prix des lots. Ils ne contiennent pas le même nombre d\'objets : cherche le prix à l\'unité.' }, { a: rep(Math.abs(u - v) / 100), m: 'C\'est l\'écart entre les deux prix à l\'unité. On demande le prix lui-même.' }]
});
}
],
4: [
() => {
const [M, n, f] = cherche(() => { const l = suite(rnd(4, 7)).map(() => pick(Object.keys(forme))); return [l, rnd(45, 160), pick(l)]; }, ([l, x, g]) => {
const z = l.length, r = x % z, c = l.filter((y) => y === g).length, e = l.slice(0, r).filter((y) => y === g).length, Q = F(x / z);
return new Set(l).size > 1 && z % c && e && e < c && e !== r && c !== r && Q !== z && r > 1;
});
const k = M.length, de = (l) => l.filter((x) => x === f).length, Q = F(n / k), r = n % k, c = de(M), e = de(M.slice(0, r)), p = prenom();
const des = { ronde: 'rondes', carrée: 'carrées', triangulaire: 'triangulaires' }, total = Q * c + e;
return exo({
title: 'Défi : compter dans un motif', skill: 'Utiliser le quotient et le reste',
statement: `${p.nom} enfile $${n}$ perles, en répétant toujours le même motif de $${k}$ perles. Voici le début du fil.${fig(`Début du fil, motif de ${k} perles répété deux fois. Le motif, dans l'ordre : ${M.map((x) => `une ${x}`).join(', ')}.`, L(-14, 0, 22 * 2 * k + 2, 0, { c: C.gris, w: 1.5 }) + suite(2 * k).map((i) => forme[M[i % k]](22 * i)).join('') + L(22 * k - 11, -16, 22 * k - 11, 16, { c: C.gris, d: '4 3' }))}Combien de perles ${des[f]} y a-t-il en tout sur le fil ?`, answer: String(total),
hint1: `Combien de motifs complets y a-t-il dans $${n}$ perles ? Que reste-t-il ensuite ?`, hint2: `$${n} = ${k} \\times ${Q} + ${r}$ : il y a $${Q}$ motifs complets, puis les $${r}$ premières perles d'un motif.`,
solution: `$${n} = ${k} \\times ${Q} + ${r}$ : il y a $${Q}$ motifs complets, puis les $${r}$ premières perles d'un motif.\n\nUn motif contient $${c}$ perles ${des[f]} : $${Q} \\times ${c} = ${Q * c}$. À la fin du fil, il y en a encore $${e}$.\n\n$${Q * c} + ${e} = ${total}$ : il y a $${total}$ perles ${des[f]}.`,
fautes: [{ a: String(Q * c), m: 'Tu as compté celles des motifs complets. Regarde aussi les perles qui suivent.' }, { a: String((Q + 1) * c), m: `C'est ce que l'on obtient avec $${Q + 1}$ motifs. Le dernier est-il complet ? Combien de perles a-t-il ?` }, { a: String(Q * c + r), m: 'Les perles du reste n\'ont pas toutes la forme demandée. Regarde le début du motif.' }, { a: String(Q), m: 'C\'est le nombre de motifs complets. Combien de perles de cette forme y a-t-il dans un motif ?' }, { a: String(Q * k), m: 'C\'est le nombre de perles de toutes les formes dans les motifs complets.' }]
});
},
() => {
const [lot, A, B] = pick([['pochettes', 'crayons', 'gommes'], ['sachets', 'biscuits', 'bonbons'], ['barquettes', 'framboises', 'mûres'], ['corbeilles', 'pommes', 'poires'], ['bouquets', 'tulipes', 'roses']]);
const [g, x, y] = cherche(() => [rnd(4, 12), rnd(2, 7), rnd(2, 7)], ([a, b, c]) => pgcd(b, c) === 1 && Math.abs(b - c) > 1 && a * Math.max(b, c) < 61 && a !== b && a !== c && a !== b + c), m = g * x, n = g * y, combien = rnd(0, 1), dv = suite(g).map((i) => i + 1).filter((i) => g % i === 0), tous = (z) => suite(z).map((i) => i + 1).filter((i) => z % i === 0), pr = tous(g).slice(0, -1), e = lot === 'pochettes' || lot === 'barquettes' || lot === 'corbeilles' ? 'e' : '';
return exo({
title: 'Défi : des lots identiques', skill: 'Chercher un diviseur commun',
statement: `On a $${m}$ ${A} et $${n}$ ${B}. On veut faire des ${lot} tou${e ? 'te' : ''}s identiques : le même nombre de ${A} partout, et le même nombre de ${B} partout. On utilise tout.\n\nOn fait **le plus possible** de ${lot}. ${combien ? `Combien de ${A} y a-t-il dans chaque ${lot.replace(/s$/, '')} ?` : `Combien de ${lot} fait-on ?`}`, answer: String(combien ? x : g),
hint1: `Le nombre de ${lot} doit diviser $${m}$ et aussi $${n}$. Écris les diviseurs de chaque nombre.`, hint2: `Les diviseurs de $${m}$ sont ${liste(tous(m).map((i) => `$${i}$`))}. Lesquels divisent aussi $${n}$ ?`,
solution: `Le nombre de ${lot} est un diviseur de $${m}$ et de $${n}$.\n\nDiviseurs de $${m}$ : ${tous(m).map((i) => `$${i}$`).join(' ; ')}.\n\nDiviseurs de $${n}$ : ${tous(n).map((i) => `$${i}$`).join(' ; ')}.\n\nLes diviseurs communs sont ${liste(dv.map((i) => `$${i}$`))}. On fait donc au plus $${g}$ ${lot}.\n\nDans chacun${e} : $${m} \\div ${g} = ${x}$ ${A} et $${n} \\div ${g} = ${y}$ ${B}.`,
fautes: unique(combien ? [{ a: String(g), m: `C'est le nombre de ${lot}. On demande combien de ${A} il y a dans un seul lot.` }, { a: String(y), m: `C'est le nombre de ${B}. Relis la question.` }, { a: String(x + y), m: `Tu as compté les ${A} et les ${B} ensemble. Relis la question.` }, { a: pr.map((i) => String(m / i)), m: `Ce partage est possible, mais on peut faire plus de ${lot}.` }]
: [{ a: pr.map(String), m: `Ce partage est possible. Mais peut-on faire plus de ${lot} ?` }, { a: tous(m).filter((i) => n % i).map(String), m: `Ce nombre divise bien $${m}$. Divise-t-il aussi $${n}$ ?` }, { a: tous(n).filter((i) => m % i).map(String), m: `Ce nombre divise bien $${n}$. Divise-t-il aussi $${m}$ ?` }, { a: [String(x), String(y), String(x + y)], m: `C'est ce que contient un seul lot. On demande combien il y a de ${lot}.` }, { a: String(Math.abs(m - n)), m: `C'est l'écart entre les deux nombres. Peut-on partager les ${A} en autant de ${lot} ?` }])
});
},
() => {
const v = rnd(0, 2), b = rnd(5, 15), q0 = cherche(() => rnd(6, 25), (x) => x !== b && x !== b - 1), k = rnd(2, 3), Q = [q0, b - 1, k * (b - 1)][v], z = b * Q + b - 1;
const regle = [`Le quotient est $${q0}$, et on ne connaît pas le reste.`, 'Le quotient et le reste sont égaux.', `Le quotient est égal à $${k}$ fois le reste.`][v];
return exo({
title: 'Défi : le plus grand dividende', skill: 'Raisonner sur le reste',
statement: `On fait la division euclidienne d'un nombre par $${b}$. ${regle}\n\nQuel est le plus grand dividende possible ?`, answer: String(z),
hint1: `Quand on divise par $${b}$, quelles valeurs le reste peut-il prendre ?`, hint2: `Le plus grand reste possible est $${b - 1}$. ${['Écris l\'égalité avec ce reste.', 'Quel est alors le quotient ?', 'Calcule alors le quotient.'][v]}`,
solution: `Le reste est plus petit que $${b}$ : au plus, il vaut $${b - 1}$.\n\n${v ? `Plus le reste est grand, plus le quotient est grand, et plus le dividende l'est aussi. On prend donc $${b - 1}$ comme reste. Le quotient est alors ${v === 1 ? `$${b - 1}$ aussi` : `$${k} \\times ${b - 1} = ${Q}$`}.\n\n` : ''}$$${b} \\times ${Q} + ${b - 1} = ${z}$$\n\nLe plus grand dividende est $${z}$. Le nombre suivant, $${z + 1}$, est un multiple de $${b}$ : son reste est $0$.`,
fautes: [{ a: String(b * Q), m: v ? 'C\'est le diviseur multiplié par le quotient. As-tu pensé à ajouter le reste ?' : 'C\'est le dividende quand le reste est $0$. Peut-il être plus grand ?' }, { a: String([b * Q + b, b * b + b, k * b * b + b][v]), m: `Ici, le reste serait $${b}$. Or le reste est toujours plus petit que le diviseur.` }]
.concat(v ? [{ a: suite(b - 1).slice(1).map((r) => String(b * [0, r, k * r][v] + r)), m: 'La condition est respectée, mais ce n\'est pas le plus grand dividende. Jusqu\'où le reste peut-il aller ?' }] : [{ a: suite(b - 1).slice(1).map((r) => String(b * Q + r)), m: 'Ce dividende est possible, mais ce n\'est pas le plus grand. Jusqu\'où le reste peut-il aller ?' }, { a: String(b + Q + b - 1), m: 'Tu as additionné. Le dividende contient plusieurs fois le diviseur.' }])
});
},
() => {
const grand = rnd(0, 1), nombres = (l) => l.flatMap((a, i) => l.flatMap((b, j) => l.flatMap((c, h) => (i === j || j === h || i === h || !a ? [] : [100 * a + 10 * b + c])))).sort((x, y) => (grand ? y - x : x - y));
const [l, k] = cherche(() => [tire(suite(10), 4), pick([2, 5, 5, 10])], ([a, d]) => { const N = nombres(a), ok = N.filter((n) => n % d === 0); return ok.length > 2 && N[0] % d && (d !== 5 || a.includes(5)); });
const N = nombres(l), ok = N.filter((n) => n % k === 0), z = ok[0], mot = grand ? 'grand' : 'petit', U = [0, 2, 4, 5, 6, 8].filter((u) => l.includes(u) && u % k === 0);
return exo({
title: 'Défi : un multiple avec des cartes', skill: 'Utiliser un critère de divisibilité',
statement: `Voici quatre cartes.${fig(`Quatre cartes : ${l.join(', ')}.`, l.map((c, i) => rect(56 * i, 0, 44, 60, { fond: C.bleu, f: 0.12, c: C.bleu }) + T(56 * i + 22, 38, String(c), { t: 24, g: 700 })).join(''))}On en choisit trois, et on les pose côte à côte pour écrire un nombre à trois chiffres. Le premier chiffre n'est pas $0$.\n\nQuel est le plus ${mot} multiple de $${k}$ que l'on peut écrire ?`, answer: String(z),
hint1: `À quoi reconnaît-on un multiple de $${k}$ ? Commence par le chiffre des unités.`, hint2: `Le chiffre des unités peut être ${liste(U.map((u) => `$${u}$`), 'ou')}. Choisis ensuite les centaines, puis les dizaines.`,
solution: `Un multiple de $${k}$ se termine ici par ${liste(U.map((u) => `$${u}$`), 'ou')}.\n\n${U.map((u) => `• Avec $${u}$ aux unités, le plus ${mot} nombre est $${ok.find((n) => n % 10 === u)}$.`).join('\n')}\n\n${U.length > 1 ? `Le plus ${mot} est $${z}$.` : `La réponse est $${z}$.`}`,
fautes: [{ a: String(N[0]), m: `C'est le plus ${mot} nombre possible, mais est-ce un multiple de $${k}$ ? Regarde son chiffre des unités.` }, { a: ok.slice(1).map(String), m: `C'est bien un multiple de $${k}$. Mais peut-on en écrire un plus ${mot} ?` }, { a: N.slice(1).filter((n) => n % k).map(String), m: `Ce nombre n'est pas un multiple de $${k}$. Regarde son chiffre des unités.` }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N5"] = "19e2f1";
