// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6numberLine({ start = 0, step = 1, nTicks = 10, points = [], shown = null, sub = 1 }) {
const W = 340, H = 80, x0 = 20, x1 = 320, y = 46;
const total = nTicks * sub;
const px = (v) => x0 + ((v - start) / (step * nTicks)) * (x1 - x0);
let inner = `<line x1="${x0}" y1="${y}" x2="${x1 + 12}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
inner += `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
for (let i = 0; i <= total; i++) {
const v = start + (i * step) / sub;
const x = px(v);
const major = i % sub === 0;
inner += `<line x1="${x}" y1="${y - (major ? 7 : 4)}" x2="${x}" y2="${y + (major ? 7 : 4)}" stroke="var(--text-main, #334155)" stroke-width="${major ? 1.6 : 1}"/>`;
}
const shownVals = shown || [start, start + step];
for (const v of shownVals) {
inner += this._6svgText(px(v), y + 24, this._6txt(v), { size: 11 });
}
for (const p of points) {
const x = px(p.value);
inner += `<circle cx="${x}" cy="${y}" r="3.5" fill="#dc2626"/>`;
inner += this._6svgText(x, y - 14, p.label, { size: 13, fill: '#dc2626', weight: '800' });
}
return this._6svg(W, H, inner, 340);
}
});
})();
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
generate6N2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const id = '6N2';
const sk = 'Raisonner';
const tx = v => this._6tex(v);
const SYM = ['$<$', '$>$', '$=$'];
if (t === 1) {
const sub = this.randChoice(['comparer', 'abscisse', 'arrondi_unite']);
if (sub === 'comparer') {
const a = this.randInt(0, 50);
const x = a * 100 + this.randInt(1, 9) * 10;
let y = Math.random() < 0.15 ? x : a * 100 + this.randInt(1, 99);
if (y !== x && Math.random() < 0.3) y = (a + this.randChoice([-1, 1])) * 100 + this.randInt(1, 99);
if (y < 0) y = x + 7;
const correct = x < y ? '$<$' : x > y ? '$>$' : '$=$';
const q = this._6A_q(id, t, 'Comparer', {
title: 'Comparer deux nombres décimaux',
statement: `Choisir le symbole qui convient :\n$$${tx(x / 100)} \\dots ${this._6A_fix2(y)}$$`,
hint1: 'Compare d\'abord les parties entières, puis les dixièmes, puis les centièmes.',
hint2: 'Tu peux ajouter des zéros à droite de la partie décimale pour avoir autant de chiffres après la virgule.',
solution: `On écrit les deux nombres avec deux décimales : $${this._6A_fix2(x)}$ et $${this._6A_fix2(y)}$.\nDonc $${tx(x / 100)}$ ${correct} $${this._6A_fix2(y)}$.`,
_v: { k: '6N2.comparer', x, y }
});
return this._6mcq(q, correct, SYM);
}
if (sub === 'abscisse') {
const s = this.randInt(0, 20);
let k = this.randInt(1, 29);
if (k % 10 === 0) k += 3;
const val = this._6r(s + k / 10);
const fig = this._6numberLine({ start: s, step: 1, nTicks: 3, sub: 10, points: [{ label: 'A', value: val }], shown: [s, s + 1] });
return this._6A_q(id, t, 'Représenter', {
title: 'Lire une abscisse sur une demi-droite graduée',
statement: `Sur la demi-droite graduée ci-dessous, l'unité est partagée en 10 parts égales.\n${fig}\n**Quelle est l'abscisse du point A ?**`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Entre deux graduations entières, il y a 10 petits intervalles : chacun vaut un dixième.',
hint2: 'Repère la graduation entière située juste avant le point, puis compte les petites graduations à partir d\'elle.',
solution: `Chaque petite graduation vaut $0{,}1$. Le point A est à ${k} graduation${k > 1 ? 's' : ''} de $${s}$ : son abscisse est **$${tx(val)}$**.`,
_v: { k: '6N2.abscisse', s, j: k, div: 10 }
});
}
let x = this.randInt(100, 99999);
if (x % 100 === 50) x += 1;
if (x % 100 === 0) x += 7;
const ans = Math.round(x / 100);
return this._6A_q(id, t, 'Calculer', {
title: 'Arrondir à l\'unité',
statement: `Donner l'arrondi à l'unité de $${tx(x / 100)}$.`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: 'Encadre le nombre entre deux entiers consécutifs, puis choisis le plus proche.',
hint2: 'On regarde le chiffre des dixièmes : de zéro à quatre, on garde l\'entier inférieur ; de cinq à neuf, on passe à l\'entier supérieur.',
solution: `$${Math.floor(x / 100)} < ${tx(x / 100)} < ${Math.floor(x / 100) + 1}$ et le chiffre des dixièmes est ${Math.floor(x / 10) % 10}.\nL'arrondi à l'unité est **${ans}**.`,
_v: { k: '6N2.arrondi', x, scale: 100, prec: 0 }
});
}
if (t === 2) {
const sub = this.randChoice(['arrondi', 'encadrement', 'abscisse_fine', 'extremum']);
if (sub === 'arrondi') {
const prec = this.randChoice([1, 2]);
let x = this.randInt(1001, 99999);
if (prec === 1 && x % 100 === 50) x += 3;
if (prec === 2 && x % 10 === 5) x += 1;
if (prec === 1 && x % 100 === 0) x += 7;
if (prec === 2 && x % 10 === 0) x += 3;
const ans = Math.round(x / Math.pow(10, 3 - prec)) / Math.pow(10, prec);
const nom = prec === 1 ? 'au dixième' : 'au centième';
return this._6A_q(id, t, 'Calculer', {
title: `Arrondir ${nom}`,
statement: `Donner l'arrondi ${nom} de $${tx(x / 1000)}$.`,
type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
hint1: `Encadre le nombre ${nom} près, puis choisis la valeur la plus proche.`,
hint2: `On regarde le chiffre ${prec === 1 ? 'des centièmes' : 'des millièmes'} : de zéro à quatre, on garde ; de cinq à neuf, on arrondit au-dessus.`,
solution: `Le chiffre ${prec === 1 ? 'des centièmes' : 'des millièmes'} de $${tx(x / 1000)}$ est ${prec === 1 ? Math.floor(x / 10) % 10 : x % 10}.\nL'arrondi ${nom} est **$${tx(ans)}$**.`,
_v: { k: '6N2.arrondi', x, scale: 1000, prec }
});
}
if (sub === 'encadrement') {
const prec = this.randChoice([0, 1, 2]);
let x = this.randInt(1001, 999999);
const st = Math.pow(10, 3 - prec);
if (x % st === 0) x += 1;
const lo = Math.floor(x / st) * st;
const enc = (a, b) => `$${tx(a / 1000)} < ${tx(x / 1000)} < ${tx(b / 1000)}$`;
const nom = ['à l\'unité', 'au dixième', 'au centième'][prec];
const correct = enc(lo, lo + st);
const other = prec === 0 ? 100 : prec === 1 ? 10 : 1000;
const lo2 = Math.floor(x / other) * other;
const q = this._6A_q(id, t, sk, {
title: `Encadrer ${nom}`,
statement: `Quel est l'encadrement de $${tx(x / 1000)}$ ${nom} ?`,
hint1: `Les deux bornes doivent être consécutives ${nom} près.`,
hint2: 'La borne de gauche s\'obtient en « coupant » le nombre au bon rang.',
solution: `Encadrement ${nom} : ${correct}.`,
_v: { k: '6N2.encadrement', x, prec }
});
return this._6mcq(q, correct, [enc(lo2, lo2 + other), enc(lo - st, lo), enc(lo + st, lo + 2 * st), enc(lo, lo + 2 * st)]);
}
if (sub === 'abscisse_fine') {
const s10 = this.randInt(0, 99);
let k = this.randInt(1, 29);
if (k % 10 === 0) k += 1;
const s = s10 / 10;
const val = this._6r(s + k / 100);
const fig = this._6numberLine({ start: s, step: 0.1, nTicks: 3, sub: 10, points: [{ label: 'B', value: val }], shown: [s, this._6r(s + 0.1)] });
return this._6A_q(id, t, 'Représenter', {
title: 'Lire une abscisse au centième',
statement: `Lire l'abscisse du point B.\n${fig}`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: 'Calcule l\'écart entre les deux graduations numérotées, puis divise-le par le nombre de petits intervalles.',
hint2: 'Un dixième partagé en 10 parts égales donne des centièmes : chaque petite graduation vaut un centième.',
solution: `Chaque petite graduation vaut $0{,}01$. B est à ${k} graduation${k > 1 ? 's' : ''} de $${tx(s)}$ : $${tx(s)} + ${tx(k / 100)} = ${tx(val)}$.`,
_v: { k: '6N2.abscisse', s: s10 / 10, j: k, div: 100 }
});
}
const a = this.randInt(0, 30);
let ds;
do {
ds = [this.randInt(1, 9) * 100, this.randInt(10, 99) * 10, this.randInt(100, 999), this.randInt(1, 9) * 100 + this.randInt(1, 9)];
} while (new Set(ds).size < 4);
const mode = this.randChoice(['max', 'min']);
const vals = ds.map(d => a * 1000 + d);
const target = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
const strs = vals.map(v => `$${tx(v / 1000)}$`);
const noms = this.shuffle(PRENOMS6).slice(0, 4);
const ctx = this.randChoice([
{ u: 'kg', s: 'Quatre colis ont été pesés', max: 'Quelle est la masse du colis le plus lourd ?', min: 'Quelle est la masse du colis le plus léger ?' },
{ u: 'm', s: 'Quatre rouleaux de ficelle ont été mesurés', max: 'Quelle est la longueur du rouleau le plus long ?', min: 'Quelle est la longueur du rouleau le plus court ?' },
{ u: 'L', s: 'Quatre récipients ont été remplis d\'eau', max: 'Quel est le volume du récipient le plus rempli ?', min: 'Quel est le volume du récipient le moins rempli ?' },
{ u: 'km', s: 'Quatre randonneurs ont noté la distance parcourue dans la journée', max: 'Quelle est la plus grande distance parcourue ?', min: 'Quelle est la plus petite distance parcourue ?' },
{ u: '', s: '', max: '', min: '' }
]);
const stmt = ctx.u
? `${ctx.s} :\n${vals.map((v, j) => `• ${noms[j]} : $${tx(v / 1000)}$ ${ctx.u}`).join('\n')}\n**${ctx[mode]}**`
: `Parmi les nombres ${strs.join(' ; ')}, lequel est **le plus ${mode === 'max' ? 'grand' : 'petit'}** ?`;
const q = this._6A_q(id, t, 'Comparer', {
title: mode === 'max' ? 'Trouver le plus grand décimal' : 'Trouver le plus petit décimal',
statement: stmt,
hint1: 'Le nombre de chiffres après la virgule ne dit rien de la taille du nombre !',
hint2: 'Complète avec des zéros pour avoir trois chiffres après la virgule, puis compare.',
solution: `Avec trois décimales : ${vals.map(v => `$${tx(v / 1000)}$ → $${Math.floor(v / 1000)}{,}${String(v % 1000).padStart(3, '0')}$`).join(' ; ')}.\nLe plus ${mode === 'max' ? 'grand' : 'petit'} est **$${tx(target / 1000)}$**.`,
_v: { k: '6N2.extremum', a, ds, mode }
});
return this._6mcq(q, `$${tx(target / 1000)}$`, strs);
}
if (t === 3) {
const sub = this.randChoice(['intercaler', 'ranger', 'pas', 'arrondi_dizaine']);
if (sub === 'intercaler') {
const n = this.randInt(10, 199);
let k; do { k = this.randInt(1, 9); } while (k === n % 10);
const correct = `$${tx((n * 10 + k) / 100)}$`;
const q = this._6A_q(id, t, sk, {
title: 'Intercaler un nombre décimal',
statement: `Quel nombre est compris entre $${tx(n / 10)}$ et $${tx((n + 1) / 10)}$ ?`,
hint1: `Écris les deux bornes avec deux décimales : $${this._6A_fix2(n * 10)}$ et $${this._6A_fix2(n * 10 + 10)}$.`,
hint2: 'Entre deux dixièmes consécutifs, on peut toujours intercaler des centièmes.',
solution: `$${this._6A_fix2(n * 10)} < ${tx((n * 10 + k) / 100)} < ${this._6A_fix2(n * 10 + 10)}$, donc la réponse est ${correct}.`,
_v: { k: '6N2.intercaler', n, j: k }
});
return this._6mcq(q, correct, [
`$${tx((n * 10 + 10 + k) / 100)}$`,
`$${tx((n * 10 - 10 + k) / 100)}$`,
`$${tx((Math.floor(n / 10) * 100 + k * 10 + n % 10) / 100)}$`
]);
}
if (sub === 'ranger') {
const a = this.randInt(0, 20);
let ds;
do {
ds = [this.randInt(1, 9) * 100, this.randInt(1, 9) * 10 + this.randInt(1, 9) * 100, this.randInt(101, 999), this.randInt(1, 9) * 10];
} while (new Set(ds).size < 4 || new Set(ds.map(d => String(d).replace(/0+$/, '').length)).size < 2);
const vals = ds.map(d => a * 1000 + d);
const str = arr => `$${arr.map(v => tx(v / 1000)).join(' < ')}$`;
const sorted = vals.slice().sort((p, q2) => p - q2);
const correct = str(sorted);
const decPart = v => parseInt(String(this._6r(v / 1000)).split('.')[1] || '0', 10);
const wrong1 = str(vals.slice().sort((p, q2) => decPart(p) - decPart(q2) || p - q2));
const wrong2 = str(sorted.slice().reverse());
const wrong3 = str([sorted[1], sorted[0], sorted[2], sorted[3]]);
const wrong4 = str([sorted[0], sorted[2], sorted[1], sorted[3]]);
const q = this._6A_q(id, t, sk, {
title: 'Ranger des décimaux dans l\'ordre croissant',
statement: `Ranger dans l'ordre **croissant** les nombres : $${vals.map(v => tx(v / 1000)).join(' \\; ; \\; ')}$.`,
hint1: 'Ordre croissant : du plus petit au plus grand.',
hint2: 'Écris tous les nombres avec trois chiffres après la virgule pour les comparer.',
solution: `Avec trois décimales, on compare facilement : ${correct}.`,
_v: { k: '6N2.ranger', a, ds }
});
return this._6mcq(q, correct, [wrong1, wrong2, wrong3, wrong4]);
}
if (sub === 'pas') {
let step, n;
do {
step = this.randChoice([0.1, 0.2, 0.25, 0.5, 2, 2.5, 5]);
n = this.randInt(2, 10);
} while (Math.abs(this._6r(step * n) - Math.round(step * n)) > 1e-9);
const A = this.randInt(0, 30);
const B = A + Math.round(step * n);
return this._6A_q(id, t, 'Représenter', {
title: 'Trouver le pas d\'une graduation',
statement: `Sur une demi-droite graduée, l'intervalle entre les graduations $${A}$ et $${B}$ est partagé en $${n}$ parts égales.\n**Quelle est la valeur d'une part ?**`,
type: 'exact', answer: this._6ans(step), placeholder: PH_DEC,
hint1: 'Calcule d\'abord l\'écart entre les deux graduations, puis partage-le équitablement.',
hint2: 'Valeur d\'une part = écart entre les graduations ÷ nombre de parts égales.',
solution: `$$(${B} - ${A}) \\div ${n} = ${B - A} \\div ${n} = ${tx(step)}$$`,
_v: { k: '6N2.pas', A, B, n }
});
}
const prec = this.randChoice([10, 100]);
let x = this.randInt(1600, 99999);
if (x % (prec * 5) === 0) x += 1;
const ans = Math.round(x / (prec * 10)) * prec;
return this._6A_q(id, t, 'Calculer', {
title: `Arrondir à la ${prec === 10 ? 'dizaine' : 'centaine'}`,
statement: `Donner l'arrondi à la ${prec === 10 ? 'dizaine' : 'centaine'} de $${tx(x / 10)}$.`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: `Encadre le nombre entre deux multiples de ${prec} consécutifs.`,
hint2: 'Choisis la borne la plus proche du nombre.',
solution: `$${tx(Math.floor(x / (prec * 10)) * prec)} < ${tx(x / 10)} < ${tx(Math.floor(x / (prec * 10)) * prec + prec)}$ ; le plus proche est **$${tx(ans)}$**.`,
_v: { k: '6N2.arrondi', x, scale: 10, prec: prec === 10 ? -1 : -2 }
});
}
const sub = this.randChoice(['chiffre_manquant', 'abscisse_fine', 'arrondi_possible', 'infinite']);
if (sub === 'chiffre_manquant') {
const a = this.randInt(1, 30), d = this.randInt(1, 8);
let t1 = this.randInt(0, 9), t2 = this.randInt(0, 9);
if (t1 === t2) t2 = (t2 + 3) % 10;
const mode = this.randChoice(['max', 'min']);
const ans = mode === 'max' ? (t1 < t2 ? d : d - 1) : (t1 > t2 ? d : d + 1);
const rel = mode === 'max' ? '<' : '>';
return this._6A_q(id, t, sk, {
title: 'Chiffre manquant',
statement: `Quel est le **plus ${mode === 'max' ? 'grand' : 'petit'}** chiffre que l'on peut écrire à la place de $\\square$ pour que :\n$$${a}{,}\\square ${t1} ${rel} ${a}{,}${d}${t2}$$`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 4',
hint1: 'Les parties entières sont égales : compare d\'abord les chiffres des dixièmes.',
hint2: 'Deux décimaux de même partie entière se comparent par les dixièmes ; si les dixièmes sont égaux, ce sont les centièmes qui départagent.',
solution: `**Étape 1 :** si le chiffre des dixièmes $\\square$ est ${mode === 'max' ? 'plus petit' : 'plus grand'} que $${d}$, l'inégalité est toujours vraie.\n**Étape 2 :** si $\\square = ${d}$, on compare les centièmes $${t1}$ et $${t2}$ : $${a}{,}${d}${t1}$ ${(t1 < t2) === (mode === 'max') ? 'convient' : 'ne convient pas'}.\n**Conclusion :** le ${mode === 'max' ? 'plus grand' : 'plus petit'} chiffre possible est **${ans}** ($${a}{,}${ans}${t1} ${rel} ${a}{,}${d}${t2}$).`,
_v: { k: '6N2.manquant', d, t1, t2, mode }
});
}
if (sub === 'abscisse_fine') {
const s100 = this.randInt(1, 999);
let k = this.randInt(1, 29);
if (k % 10 === 0) k += 1;
const s = s100 / 100;
const val = this._6r(s + k / 1000);
const fig = this._6numberLine({ start: s, step: 0.01, nTicks: 3, sub: 10, points: [{ label: 'C', value: val }], shown: [s, this._6r(s + 0.01)] });
return this._6A_q(id, t, 'Représenter', {
title: 'Lire une abscisse au millième',
statement: `Lire l'abscisse du point C.\n${fig}`,
type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
hint1: `L'écart entre les deux graduations repérées est $0{,}01$, partagé en 10 parts égales.`,
hint2: 'Chaque petite graduation vaut donc un millième : $0{,}001$.',
solution: `Chaque petite graduation vaut $0{,}001$. C est à ${k} graduation${k > 1 ? 's' : ''} de $${tx(s)}$ : $${tx(s)} + ${tx(k / 1000)} = ${tx(val)}$.`,
_v: { k: '6N2.abscisse', s, j: k, div: 1000 }
});
}
if (sub === 'arrondi_possible') {
const tt = this.randInt(11, 499);
const c = tt * 10 + this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
const correct = `$${tx(c / 100)}$`;
const q = this._6A_q(id, t, sk, {
title: 'Retrouver un nombre à partir de son arrondi',
statement: `L'arrondi au dixième d'un nombre est $${tx(tt / 10)}$.\n**Lequel de ces nombres peut-il être ?**`,
hint1: `Les nombres dont l'arrondi au dixième est $${tx(tt / 10)}$ sont plus proches de $${tx(tt / 10)}$ que des dixièmes voisins.`,
hint2: 'Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4, on garde le dixième ; de 5 à 9, on passe au dixième supérieur.',
solution: `Un nombre a pour arrondi au dixième $${tx(tt / 10)}$ lorsqu'il est compris entre $${tx((tt * 10 - 5) / 100)}$ et $${tx((tt * 10 + 5) / 100)}$. La borne du bas convient, mais pas celle du haut.\nParmi les propositions, seul ${correct} est dans cet intervalle.`,
_v: { k: '6N2.arrondipossible', tt, c }
});
return this._6mcq(q, correct, [`$${tx((tt * 10 - 6) / 100)}$`, `$${tx((tt * 10 + 5) / 100)}$`, `$${tx((tt * 10 + 12) / 100)}$`, `$${tx((tt * 10 - 13) / 100)}$`]);
}
const a10 = this.randInt(1, 999), A = tx(a10 / 10), B = tx((a10 + 1) / 10);
const cas = this.randChoice([0, 0, 1, 2, 3]), sup = a10 * 10 + (cas === 3 ? 11 : 10);
const v = [
{ quoi: 'nombres décimaux', rep: 'Une infinité', h1: 'Pense aux centièmes, puis aux millièmes, puis aux dix-millièmes…', h2: 'Peut-on trouver un nombre entre deux centièmes qui se suivent ?', sol: `On peut intercaler $${tx((a10 * 10 + 5) / 100)}$, puis $${tx((a10 * 100 + 51) / 1000)}$, et ainsi de suite sans fin : il y en a **une infinité**.` },
{ quoi: 'nombres avec **un seul chiffre après la virgule**', rep: 'Aucun', h1: 'Combien de chiffres après la virgule a-t-on le droit d\'écrire ?', h2: `Quel nombre à un seul chiffre après la virgule vient juste après $${A}$ ?`, sol: `En dixièmes, $${A}$ et $${B}$ se suivent. Il n'y a **aucun** autre nombre à un seul chiffre après la virgule entre les deux.\n\nAvec plus de chiffres, on en trouverait : par exemple $${tx((a10 * 10 + 5) / 100)}$.` },
{ quoi: 'nombres avec **au plus deux chiffres après la virgule**', rep: '9', h1: 'Écris les deux bornes avec deux chiffres après la virgule.', h2: `Pars de $${A}$ et avance d'un centième à la fois. Fais la liste, sans compter les bornes.`, sol: `Les nombres possibles vont de $${tx((a10 * 10 + 1) / 100)}$ à $${tx((a10 * 10 + 9) / 100)}$, de centième en centième : il y en a **9**.` },
{ quoi: 'nombres avec **au plus deux chiffres après la virgule**', rep: '10', h1: 'Écris les deux bornes avec deux chiffres après la virgule.', h2: `Pars de $${A}$ et avance d'un centième à la fois. Fais la liste, sans compter les bornes.`, sol: `Les nombres possibles vont de $${tx((a10 * 10 + 1) / 100)}$ à $${this._6A_fix2(a10 * 10 + 10)}$, de centième en centième : il y en a **10**.` }
][cas];
const q = this._6A_q(id, t, sk, {
title: 'Combien de décimaux entre deux nombres ?',
statement: `Combien de ${v.quoi} sont strictement compris entre $${A}$ et $${tx(sup / 100)}$ ?`,
hint1: v.h1,
hint2: v.h2,
solution: v.sol,
_v: { k: '6N2.infini', a: a10 * 10, b: sup, pas: [0, 10, 1, 1][cas] }
});
return this._6mcq(q, v.rep, ['9', '10', 'Aucun', 'Une infinité'].filter((o) => o !== v.rep));
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N2'];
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
G._6X_add('6N2', 1, function () {
const s = this.randInt(0, 30);
let j;
do { j = this.randInt(1, 9); } while (j === 5);
const cand = [j, 10 - j, j + 10, j + 1].filter((v, i, a) => a.indexOf(v) === i && v > 0 && v < 20);
while (cand.length < 4) { const v = this.randInt(1, 19); if (!cand.includes(v) && v !== 10) cand.push(v); }
const labels = ['E', 'F', 'G', 'H'];
j = this.randChoice(cand.filter((v) => v !== 10));
const e = s + Math.floor(j / 10), m = j % 10;
const sorted = cand.slice().sort((a, b) => a - b);
const pts = sorted.map((v, i) => [labels[i], v]);
const x = this._6r(s + j / 10);
const fig = this._6numberLine({ start: s, step: 1, nTicks: 2, sub: 10, points: pts.map(([l, v]) => ({ label: l, value: this._6r(s + v / 10) })), shown: [s, s + 1, s + 2] });
const correct = pts.find(p => p[1] === j)[0];
const q = this._6A_q('6N2', 1, 'Représenter', {
title: 'Repérer un point d\'abscisse donnée',
statement: `Sur cette demi-droite graduée, chaque unité est partagée en 10 parts égales.\n${fig}\n**Quel point a pour abscisse $${this._6tex(x)}$ ?**`,
hint1: 'Repère d\'abord la bonne graduation entière, puis compte les petites graduations vers la droite.',
hint2: 'Une unité partagée en 10 parts égales : chaque petite graduation vaut un dixième.',
solution: `Chaque petite graduation vaut $0{,}1$. $${this._6tex(x)} = ${e} + ${this._6tex(m / 10)}$ : on part de $${e}$ et on avance de ${m} petite${m > 1 ? 's' : ''} graduation${m > 1 ? 's' : ''}.\nC'est le point **${correct}**.`,
_v: { k: '6N2.placer', s, j, pts }
});
return this._6mcq(q, correct, labels.filter(l => l !== correct));
});
G._6X_add('6N2', 1, function () {
let t10;
do { t10 = this.randInt(11, 499); } while (t10 % 10 === 0);
const lo = t10 * 10 - this.randInt(1, 9), hi = t10 * 10 + this.randInt(1, 9);
return this._6A_q('6N2', 1, 'Chercher', {
title: 'Intercaler un nombre à un chiffre après la virgule',
statement: `Donner le nombre décimal qui s'écrit avec **un seul chiffre après la virgule** (non nul) et qui est compris entre $${this._6tex(lo / 100)}$ et $${this._6tex(hi / 100)}$.`,
type: 'exact', answer: this._6ans(t10 / 10), placeholder: PH_DEC,
hint1: 'Écris les deux bornes avec deux chiffres après la virgule et cherche un dixième « rond » entre elles.',
hint2: 'Pour comparer deux décimaux, on compare d\'abord les parties entières, puis les dixièmes, puis les centièmes.',
solution: `On encadre les bornes au dixième : $${this._6tex((t10 - 1) / 10)} < ${this._6tex(lo / 100)}$ et $${this._6tex(hi / 100)} < ${this._6tex((t10 + 1) / 10)}$.\nLe seul nombre à un chiffre après la virgule situé entre les deux bornes est donc $${this._6tex(t10 / 10)}$ : $${this._6tex(lo / 100)} < ${this._6tex(t10 / 10)} < ${this._6tex(hi / 100)}$.\nRéponse : **$${this._6tex(t10 / 10)}$**.`,
_v: { k: '6N2.intercale1', lo, hi }
});
});
G._6X_origWeight('6N2', 1, 3);
G._6X_add('6N2', 4, function () {
const a = this.randInt(10, 900);
const w = this.randInt(2, 14);
const b = a + w;
const ans = w * 10 - 1;
return this._6A_q('6N2', 4, 'Raisonner', {
title: 'Combien de nombres au centième entre deux décimaux ?',
statement: `On s'intéresse aux nombres qui s'écrivent avec au plus deux chiffres après la virgule (comme $${this._6tex((a * 10 + 3) / 100)}$ ou $${this._6tex((a + 1) / 10)}$).\n**Combien de ces nombres sont strictement compris entre $${this._6tex(a / 10)}$ et $${this._6tex(b / 10)}$ ?**`,
type: 'exact', answer: String(ans), placeholder: PH_INT,
hint1: 'Écris les deux bornes en centièmes : combien de centièmes séparent-elles ?',
hint2: 'Essaie avec de petits nombres : entre 3 et 8, sans compter 3 ni 8, il y a 4, 5, 6 et 7. L\'écart est 5, et il y a 4 nombres.',
solution: `**Étape 1 :** en centièmes, $${this._6tex(a / 10)} = \\frac{${a * 10}}{100}$ et $${this._6tex(b / 10)} = \\frac{${b * 10}}{100}$.\n**Étape 2 :** les nombres cherchés correspondent aux entiers strictement compris entre $${a * 10}$ et $${b * 10}$ : il y en a $${b * 10} - ${a * 10} - 1 = ${ans}$.\nRéponse : **${ans}** nombres.`,
_v: { k: '6N2.nbentre', a, b }
});
});
G._6X_origWeight('6N2', 4, 4);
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
erreur_6N2() {
const e = rnd(2, 19), d = rnd(4, 8), c1 = rnd(1, d - 2), c2 = rnd(2, 9), z = rnd(1, 9);
const A = `${e}{,}${d}`, B = `${e}{,}${c1}${c2}`, C = `${e}{,}0${z}`, cas = rnd(1, 3);
const guide = { indice: 'Compare d\'abord les chiffres des dixièmes.', indice2: 'Écris les trois nombres avec autant de chiffres après la virgule : tu peux ajouter des zéros à droite.' };
if (cas === 1) {
const u = rnd(1, 5), y = rnd(u + 1, 9), D = `${e}{,}${u}`, Z = `${e}{,}0${y}`, H = `${e}{,}${u + 2}${c2}`;
return Object.assign({
type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${H}$ ; $${D}$ et $${Z}$ dans l'ordre croissant.`, fausse: 1,
lignes: [`$${D} < ${Z}$, car $${u} < ${y}$`, `$${Z} < ${H}$`, { t: `L'ordre croissant commence par $${D}$ et finit par $${H}$.`, c: `${e}.${u} < ${e}.${u + 2}${c2}` }],
pourquoi: `$${Z}$ a $0$ dixième et $${D}$ a $${u}$ dixième${u > 1 ? 's' : ''}. En centièmes, $${D} = ${D}0$, et $${y}$ centièmes, c'est moins que $${u}0$ centièmes.`,
correction: `$${Z} < ${D} < ${H}$.`, demande: 'Quel est le plus petit des trois nombres ?', reponse: `${e},0${y}`, cible: `${e}.0${y}`
}, guide);
}
if (cas === 2) {
return Object.assign({
type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${B}$ ; $${A}$ et $${C}$ dans l'ordre croissant.`, fausse: 3,
lignes: [`$${C} < ${B}$`, `$${B} < ${A}$`, { t: `L'ordre croissant commence par $${A}$ et finit par $${C}$.`, c: `${e}.${d} < ${e}.0${z}` }],
pourquoi: `Les comparaisons sont justes, mais « croissant » veut dire du plus petit au plus grand : on commence par $${C}$.`,
correction: `$${C} < ${B} < ${A}$.`, demande: 'Quel nombre doit-on écrire en premier ?', reponse: `${e},0${z}`, cible: `${e}.0${z}`
}, guide);
}
return {
type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${A}$ ; $${B}$ et $${C}$ dans l'ordre croissant.`, fausse: 2,
lignes: [`$${C} < ${B}$`, `$${A} < ${B}$, car $${d} < ${c1}${c2}$`, { t: `L'ordre croissant commence par $${C}$ et finit par $${B}$.`, c: `${e}.${d} < ${e}.${c1}${c2}` }],
pourquoi: `On ne compare pas les parties décimales comme des entiers : $${A} = ${A}0$, et $${d}0$ centièmes, c'est plus que $${c1}${c2}$ centièmes.`,
correction: `$${C} < ${B} < ${A}$.`,
demande: 'Quel est le plus grand des trois nombres ?', reponse: `${e},${d}`, cible: `${e}.${d}`,
indice: 'Compare d\'abord les chiffres des dixièmes.', indice2: 'Écris les trois nombres avec autant de chiffres après la virgule : tu peux ajouter des zéros à droite.'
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
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const droite = G.atelierFigures.droite;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const fleche = G.atelierFigures.fleche;
const point = G.atelierFigures.point;
const ent = Math.round, P10 = [1, 10, 100, 1000];
const d = (n, k) => nb(n / P10[k]);
const f = (n, k) => (k ? `${Math.floor(n / P10[k])}{,}${String(n % P10[k]).padStart(k, '0')}` : String(n));
const r = (n, k) => rep(n / P10[k]);
const suite = (x) => Number((String(ent(x * 1000) / 1000).split('.')[1]) || 0);
const differents = (l) => new Set(l.map(String)).size === l.length;
const RANGS = ['à l\'unité', 'au dixième', 'au centième', 'au millième'], SUIVANT = ['dixièmes', 'centièmes', 'millièmes'];
const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const arrondis = (o, x, u) => {
const A = (v) => Math.floor(v / u + 0.5) * u, bon = A(x), bas = Math.floor(x / u) * u, haut = bas + u, dec = (v) => o.decimal(v / 1000, 3), l = [];
const deux = A(Math.floor(x / (u / 10) + 0.5) * (u / 10));
if (bas !== bon) l.push({ a: dec(bas), m: 'Tu as gardé la borne du bas, comme si on coupait le nombre. Regarde le chiffre juste après le rang demandé : quelle borne est la plus proche ?' });
else if (deux === haut) l.push({ a: dec(haut), m: 'As-tu arrondi en deux fois ? On regarde un seul chiffre du nombre de départ : celui qui est juste après le rang demandé.' });
else l.push({ a: dec(haut), m: 'Tu as pris la borne du haut. Regarde le chiffre juste après le rang demandé : quelle borne est la plus proche ?' });
const autres = [100000, 10000, 1000, 100, 10].filter((v) => v !== u).map((v) => Math.floor(x / v + 0.5) * v).filter((v) => ![bon, bas, haut, deux, x, 0].includes(v));
if (autres.length) l.push({ a: autres.map(dec), m: 'C\'est un arrondi du nombre, mais pas au rang demandé. Relis la question : unité, dixième, centième, dizaine ou centaine ?' });
l.push({ a: dec(x), m: 'C\'est le nombre de départ. L\'arrondi s\'écrit avec moins de chiffres : il s\'arrête au rang demandé.' });
return l;
};
const lectures = (o, s, k, p) => {
const dec = (v) => o.decimal(v / 1000, 4), v = s + k * p;
return [
{ a: dec(s + k * p * 10), m: 'La valeur de ta graduation est dix fois trop grande. Calcule l\'écart entre les deux nombres écrits, puis partage-le.' },
{ a: dec(s + k * p / 10), m: 'La valeur de ta graduation est dix fois trop petite. Calcule l\'écart entre les deux nombres écrits, puis partage-le.' },
{ a: [dec(v - p), dec(v + p)], m: 'Tu es sur une graduation voisine. Pars d\'un nombre écrit et compte les pas : le premier pas mène à la graduation suivante.' },
{ a: [dec(v - 10 * p), dec(v + 10 * p)], m: 'Les petites graduations sont bien comptées, mais pas à partir de la bonne grande graduation.' }
].filter((e) => String(e.a) !== dec(v));
};
const extremum = (o, q, grand) => {
const val = q.options.map((t) => o.nombres(t)[0]), bon = val[q.correctIndex], inverse = grand ? Math.min(...val) : Math.max(...val);
const naif = val.slice().sort((a, b) => (grand ? suite(b) - suite(a) : suite(a) - suite(b)))[0];
return q.options.map((t, i) => (val[i] === bon ? null : {
a: t, m: val[i] === inverse ? `C'est l'autre bout de la liste. Relis la question : cherche-t-on le plus grand ou le plus petit ?`
: val[i] === naif ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les chiffres des dixièmes.'
: 'Écris tous les nombres avec autant de chiffres après la virgule, puis compare-les un par un avec celui-ci.'
})).filter(Boolean);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N2(q, o) {
const titre = q.title.replace(/^Défi : /, ''), s = q.statement, N = o.nombres(sansFigure(s)), x = N[0], y = N[1], M = (v) => ent(v * 1000);
const ecrits = [...s.matchAll(/<text[^>]*>\s*([\d\s]+(?:,\d+)?)\s*<\/text>/g)].map((m) => Number(m[1].replace(/\s/g, '').replace(',', '.')));
switch (titre) {
case 'Comparer deux nombres décimaux': case 'Comparer deux décimaux': {
if (x === y) return [{ a: /[<>]/, m: 'Que change un zéro écrit à la fin de la partie décimale ? Écris les deux nombres avec deux chiffres après la virgule.' }];
const m = Math.floor(x) !== Math.floor(y) ? 'Compare d\'abord les parties entières. Le signe $<$ se lit « est plus petit que ».'
: (suite(x) < suite(y)) !== (x < y) ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les chiffres des dixièmes.'
: 'Compare rang par rang : dixièmes, puis centièmes. Le signe $<$ se lit « est plus petit que ».';
return [{ a: /=/, m: 'Écris les deux nombres avec deux chiffres après la virgule : sont-ils vraiment identiques ?' }, { a: /[<>]/, m }];
}
case 'Repérer un point d\'abscisse donnée':
return [{ a: /./, m: 'Pars du nombre entier, puis avance vers la droite : chaque petite graduation vaut un dixième.' }];
case 'Lire une abscisse sur une demi-droite graduée': {
const v = Number(q.answer.replace(',', '.')), a = ecrits[0], k = ent((v - a) * 10), e = Math.floor(v), p = ent((v - e) * 10);
return [
{ a: String(k), m: 'C\'est le nombre de petites graduations. Chacune vaut un dixième, et on part d\'un nombre écrit sur la figure.' },
{ a: o.decimal(e + p / 100, 2), m: 'L\'unité est partagée en $10$, pas en $100$ : chaque petite graduation vaut un dixième.' },
{ a: [String(e), String(e + 1)].filter((t) => t !== String(k)), m: 'C\'est un nombre entier voisin. Le point est entre deux nombres entiers : compte aussi les petites graduations.' },
{ a: [v - 0.1, v + 0.1].map((t) => o.decimal(t, 1)).filter((t) => /,/.test(t)), m: 'Tu es sur une graduation voisine. Pars d\'un nombre écrit et compte les pas : le premier pas mène à la graduation suivante.' },
...lectures(o, M(a), k, 100).slice(3)
];
}
case 'Lire une abscisse au centième': case 'Lire une abscisse au millième': {
const v = Number(q.answer.replace(',', '.')), p = /millième/.test(titre) ? 1 : 10;
return lectures(o, M(ecrits[0]), ent((v - ecrits[0]) * 1000 / p), p);
}
case 'Lire une abscisse':
return [{ a: '5,3', m: 'Tu as compté $0{,}1$ par graduation. Ici, l\'unité est partagée en $4$ : que vaut une graduation ?' },
{ a: '0,75', m: 'C\'est la distance entre le repère $5$ et le point. L\'abscisse se compte depuis l\'origine.' },
{ a: ['5,25', '5,5', '6'], m: 'Tu es sur une autre graduation. Avance de $3$ graduations à partir de $5$.' }, { a: '8', m: 'Tu as compté $1$ par graduation. Il faut $4$ graduations pour faire une unité.' }];
case 'Intercaler un nombre à un chiffre après la virgule': {
const [a, b] = N.slice(-2).map((v) => ent(v * 100)), bas = Math.floor(a / 10), entre = [];
for (let i = a + 1; i < b; i++) if (i % 10) entre.push(o.decimal(i / 100, 2));
return [{ a: o.decimal(bas / 10, 1), m: `Ce nombre est plus petit que $${nb(a / 100)}$ : écris-le avec deux chiffres après la virgule pour comparer.` },
{ a: [o.decimal((bas + 2) / 10, 1), o.decimal((bas + 3) / 10, 1)], m: `Ce nombre est plus grand que $${nb(b / 100)}$ : écris-le avec deux chiffres après la virgule pour comparer.` },
...(entre.length ? [{ a: entre, m: 'Ce nombre est bien entre les deux, mais il a deux chiffres après la virgule. On en veut un seul.' }] : [])];
}
case 'Arrondir à l\'unité': return arrondis(o, M(x), 1000);
case 'Arrondir au dixième': return arrondis(o, M(x), 100);
case 'Arrondir au centième': return arrondis(o, M(x), 10);
case 'Arrondir à la dizaine': return arrondis(o, M(x), 10000);
case 'Arrondir à la centaine': return arrondis(o, M(x), 100000);
case 'Encadrer à l\'unité': case 'Encadrer au dixième': case 'Encadrer au centième': {
const [a0, , b0] = o.nombres(q.options[q.correctIndex]), u = M(b0 - a0);
return q.options.map((t, i) => {
const [a, v, b] = o.nombres(t);
return i === q.correctIndex ? null : { a: t, m: a < v && v < b ? (M(b - a) === 2 * u ? 'L\'encadrement est vrai, mais les deux bornes ne se suivent pas.' : `L'encadrement est vrai, mais pas ${titre.replace('Encadrer ', '')} : regarde le nombre de chiffres des bornes.`) : `Relis cette écriture : $${nb(v)}$ est-il vraiment entre ces deux bornes ?` };
}).filter(Boolean);
}
case 'Trouver le plus grand décimal': return extremum(o, q, true);
case 'Trouver le plus petit décimal': case 'Le plus petit d\'une liste': return extremum(o, q, false);
case 'Trouver le pas d\'une graduation': {
const [a, b, n] = N;
return [{ a: String(b - a), m: 'C\'est l\'écart entre les deux nombres. Il reste à le partager entre toutes les parts.' },
{ a: String(n), m: 'C\'est le nombre de parts. On demande la valeur d\'une seule part.' },
{ a: o.decimal(n / (b - a), 4), m: 'Tu as divisé le nombre de parts par l\'écart. On partage l\'écart : c\'est lui que l\'on divise.' },
{ a: o.decimal(b / n, 4), m: `Tu as partagé $${nb(b)}$. Il faut partager seulement l'écart entre les deux nombres.` }].filter((e, i, l) => e.a !== q.answer && l.findIndex((g) => g.a === e.a) === i);
}
case 'Intercaler un nombre décimal':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = o.nombres(t)[0]; return { a: t, m: v < N[0] ? `Ce nombre est plus petit que $${nb(N[0])}$. Écris les bornes avec deux chiffres après la virgule.` : `Ce nombre est plus grand que $${nb(N[1])}$. Écris les bornes avec deux chiffres après la virgule.` }; });
case 'Ranger des décimaux dans l\'ordre croissant':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => {
const l = o.nombres(t), i = l.findIndex((v, j) => j && v < l[j - 1]);
return { a: t, m: l.every((v, j) => !j || v < l[j - 1]) ? 'C\'est l\'ordre décroissant. « Croissant » veut dire du plus petit au plus grand.'
: l.every((v, j) => !j || suite(v) >= suite(l[j - 1])) ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les chiffres des dixièmes.'
: `Vérifie les signes un par un : a-t-on vraiment $${nb(l[i - 1])} < ${nb(l[i])}$ ?` };
});
case 'Corriger l\'erreur : comparer des décimaux':
return [{ a: N.slice(0, 3).filter((v) => o.decimal(v, 3) !== q.answer).map((v) => o.decimal(v, 3)), m: 'Écris les trois nombres avec deux chiffres après la virgule, puis compare-les. Relis aussi ce que la question demande.' }];
case 'Trouver l\'erreur : comparer des décimaux':
return [{ a: ['1', '2', '3'].filter((v) => v !== q.answer), m: 'Contrôle chaque ligne séparément : écris les nombres avec deux chiffres après la virgule, puis compare-les.' }];
case 'Chiffre manquant': {
if (/arrondi/.test(s)) return [{ a: '8', m: 'Avec $8$, on obtient $2{,}87$. Il est plus grand que $2{,}86$, mais arrondis-le au dixième.' }, { a: ['0', '1', '2', '3', '4', '5', '6', '7'], m: 'Remplace $c$ par ce chiffre : le nombre obtenu est-il plus grand que $2{,}86$ ?' }];
const [, e, t1, rel, b] = s.match(/(\d+)\{,\}\\square\s*(\d)\s*([<>])\s*([\d{},]+)/), B = o.nombres(`$${b}$`)[0], ok = [], ko = [];
for (let c = 0; c < 10; c++) { const v = Number(`${e}.${c}${t1}`); if (String(c) !== q.answer) ((rel === '<' ? v < B - 1e-9 : v > B + 1e-9) ? ok : ko).push(String(c)); }
return [ok.length && { a: ok, m: `Ce chiffre convient, mais on cherche le plus ${rel === '<' ? 'grand' : 'petit'} possible. Essaie ses voisins.` }, ko.length && { a: ko, m: 'Écris le nombre obtenu avec ce chiffre : l\'inégalité est-elle vraie ? Pense à comparer aussi les centièmes.' }].filter(Boolean);
}
case 'Combien de décimaux entre deux nombres ?':
if (/un seul chiffre/.test(s)) return [{ a: /./, m: 'Écris les nombres à un seul chiffre après la virgule, dans l\'ordre, à partir de la borne du bas. Quel est le suivant ?' }];
if (/deux chiffres/.test(s)) return [{ a: /infinité/, m: 'Ici, on n\'accepte que deux chiffres après la virgule : on peut écrire la liste.' }, { a: /./, m: 'Écris les bornes avec deux chiffres après la virgule, puis fais la liste. Les bornes ne comptent pas.' }];
return [{ a: /Aucun/, m: 'Écris les deux bornes avec un zéro de plus à la fin : des nombres apparaissent entre elles.' }, { a: /./, m: 'As-tu compté seulement les centièmes ? Un nombre décimal peut avoir trois chiffres après la virgule, ou plus.' }];
case 'Combien de nombres au centième entre deux décimaux ?': {
const [a, b] = N.slice(-2), w = ent((b - a) * 10);
return [{ a: String(w * 10), m: 'C\'est l\'écart entre les bornes, en centièmes. Les nombres cherchés sont strictement entre elles.' },
{ a: String(w * 10 + 1), m: 'As-tu compté les deux bornes ? « Strictement compris » veut dire sans les bornes.' },
{ a: [String(w), String(w - 1)].filter((v) => v !== '0'), m: 'As-tu compté seulement les dixièmes ? Entre deux dixièmes, il y a aussi des centièmes.' },
{ a: String(w * 9), m: 'As-tu oublié les nombres à un seul chiffre après la virgule ? L\'énoncé dit « au plus deux chiffres ».' }].filter((e, i, l) => l.findIndex((g) => String(g.a) === String(e.a)) === i);
}
case 'Retrouver un nombre à partir de son arrondi':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = ent(o.nombres(t)[0] * 100); return { a: t, m: `Arrondis $${d(v, 2)}$ au dixième : son chiffre des centièmes est $${v % 10}$. On obtient $${d(Math.floor(v / 10 + 0.5), 1)}$.` }; });
default: return [];
}
},
familles_6N2() {
const EPREUVES = [
{ quoi: 'Voici les temps d\'une course de $60$ mètres.', u: 's', e: [8, 10], min: 1 }, { quoi: 'Voici les temps d\'une course de natation de $25$ mètres.', u: 's', e: [19, 26], min: 1 },
{ quoi: 'Voici les résultats d\'un concours de saut en longueur.', u: 'm', e: [2, 3], min: 0 }, { quoi: 'Voici les résultats d\'un concours de lancer de balle.', u: 'm', e: [17, 29], min: 0 }
];
const REGLE = (E) => (E.min ? 'Dans une course, on gagne quand on met **le moins** de temps.' : 'Dans ce concours, on gagne avec la **plus grande** longueur.');
const mesures = (E, n) => { const e = rnd(...E.e) * 100; return cherche(() => melange([rnd(2, 8) * 10, ...Array.from({ length: n - 1 }, () => (rnd(1, 4) === 1 ? rnd(1, 9) * 10 : rnd(3, 97)))]).map((v) => v + e), (l) => differents(l) && l.filter((v) => v % 10).length >= 2); };
const affiche = (P, V, u) => tableau([['', ...P.map((p) => p.nom)].slice(1), V.map((v) => `$${d(v, 2)}$ ${u}`)]);
const enOrdre = (V, sens) => V.slice().sort((a, b) => sens * (a - b));
const naifs = (V, sens) => V.slice().sort((a, b) => sens * (suite(a / 100) - suite(b / 100)));
return {
1: [
() => {
const n = pick([2, 5, 5]), e = rnd(0, 12), k = cherche(() => rnd(1, 3 * n - 1), (v) => v % n), a = e + Math.floor(k / n), j = k % n, v = a * 10 + j * 10 / n, x = pick(['E', 'K', 'M', 'R']);
return exo({
title: 'Lire une abscisse avec d\'autres graduations', skill: 'Représenter',
statement: `Voici une partie d'une demi-droite graduée. Chaque unité est partagée en $${n}$ parts égales.${droite({ min: e, max: e + 3, sous: n, points: [[v / 10, x]] })}**Quelle est l'abscisse du point ${x} ?**`,
answer: r(v, 1), hint1: `Une unité est partagée en $${n}$. Combien vaut une petite graduation ?`, hint2: `$1 \\div ${n} = ${d(10 / n, 1)}$. Pars de $${a}$ et avance jusqu'au point.`,
solution: `Une petite graduation vaut $1 \\div ${n} = ${d(10 / n, 1)}$.\n\nLe point est à $${j}$ ${pl(j, 'graduation')} après $${a}$. Son abscisse est $${a} + ${d(j * 10 / n, 1)} = ${d(v, 1)}$.`,
fautes: [{ a: r(a * 10 + j, 1), m: `As-tu compté $0{,}1$ par graduation ? Ici, l'unité est partagée en $${n}$, et non en $10$.` },
{ a: [String(a), String(a + 1)], m: 'C\'est un nombre entier voisin. Le point est entre deux entiers : il faut compter les petites graduations.' },
...(n === 5 ? [{ a: [r(v - 2, 1), r(v + 2, 1)].filter((t) => Number(t.replace(',', '.')) % 1 && t !== r(a * 10 + j, 1)), m: 'Tu es sur une graduation voisine. Pars du nombre entier à gauche du point et compte les pas.' }] : [])]
});
},
() => {
const E = pick(EPREUVES), V = mesures(E, 4), P = prenoms(4), sens = E.min ? 1 : -1, O = enOrdre(V, sens), naif = naifs(V, sens)[0], q = (v) => P[V.indexOf(v)].nom;
return qcm({
title: 'Qui gagne l\'épreuve ?', skill: 'Comparer', statement: `${E.quoi}${affiche(P, V, E.u)}**Qui gagne ?**`, bon: q(O[0]),
faux: melange(O.slice(1)).map((v) => [q(v), v === O[3] ? 'C\'est la dernière place. Pour gagner, faut-il ici le plus grand nombre ou le plus petit ?' : v === naif ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les dixièmes.' : 'Quelqu\'un a fait mieux. Écris tous les nombres avec deux chiffres après la virgule.']),
hint1: E.min ? 'Pour gagner une course, faut-il mettre beaucoup ou peu de temps ?' : 'Pour gagner, faut-il une grande ou une petite longueur ?', hint2: `Écris tous les nombres avec deux chiffres après la virgule : $${f(V[0], 2)}$ ; $${f(V[1], 2)}$…`,
solution: `${REGLE(E)}\n\nOn écrit deux chiffres après la virgule, puis on range : $${O.map((v) => f(v, 2)).join(E.min ? ' < ' : ' > ')}$.\n\n${q(O[0])} gagne, avec $${d(O[0], 2)}$ ${E.u}.`
});
},
() => {
const e = rnd(1, 30), t = rnd(3, 7), a = rnd(1, t - 1), b = rnd(t + 1, 9), S = `${e}{,}${t}`, c = rnd(t + 1, 9), z = rnd(1, 9), h = `$${S} = ${S}0$`;
const vrais = [[`${e}{,}${b}`, `Mêmes parties entières, et $${b}$ dixièmes, c'est plus que $${t}$ dixièmes.`], [`${e}{,}${t}${z}`, `${h}, et $${t}${z}$ centièmes, c'est plus que $${t}0$ centièmes.`], [`${e + 1}{,}0${z}`, `La partie entière est plus grande : $${e + 1} > ${e}$.`]];
const faux = [[`${e}{,}${a}${c}`, `$${a}$ ${pl(a, 'dixième')}, c'est moins que $${t}$ dixièmes.`], [`${e}{,}0${c}`, `$0$ dixième, c'est moins que $${t}$ dixièmes.`], [`${S}0`, `${h} : ces deux nombres sont égaux.`], [`${e - 1}{,}9${z}`, `La partie entière est plus petite : $${e - 1} < ${e}$.`]];
const n = rnd(1, 3);
return multi({
titre: 'Plus grand qu\'un nombre donné', competence: 'Comparer', sujet: `On compare des nombres avec $${S}$.`, question: `Quels nombres sont plus grands que $${S}$ ?`,
propositions: [...tire(vrais, n).map(([u, p]) => ({ t: `$${u}$`, v: true, p })), ...tire(faux, 4 - n).map(([u, p]) => ({ t: `$${u}$`, v: false, p }))],
indice: 'Compare d\'abord les parties entières, puis les dixièmes.', indice2: `Écris $${S}$ avec deux chiffres après la virgule : $${S}0$.`
});
}
],
2: [
() => {
const k = pick([0, 1, 1]), a = k ? rnd(2, 95) : rnd(3, 40), i = cherche(() => rnd(6, 24), (v) => v % 10 && v % 5), v = a * 10 + i, bon = Math.floor(v / 10 + 0.5), bas = Math.floor(v / 10), autre = bon === bas ? bas + 1 : bas, x = pick(['E', 'K', 'M', 'R']), u = P10[k];
return exo({
title: 'Arrondir à l\'aide d\'une figure', skill: 'Représenter',
statement: `Voici une partie d'une demi-droite graduée. Deux nombres seulement sont écrits.${droite({ min: a / u, max: (a + 3) / u, pas: 1 / u, sous: 10, muets: [(a + 1) / u, (a + 2) / u], points: [[v / 10 / u, x]] })}**Quel est l'arrondi ${RANGS[k]} de l'abscisse du point ${x} ?**`,
answer: r(bon, k), hint1: `Écris d'abord les nombres qui manquent sous les grandes graduations.`, hint2: 'L\'arrondi est la grande graduation la plus proche du point.',
solution: `Les grandes graduations sont $${d(a, k)}$ ; $${d(a + 1, k)}$ ; $${d(a + 2, k)}$ et $${d(a + 3, k)}$.\n\nLe point est entre $${d(bas, k)}$ et $${d(bas + 1, k)}$. Il est plus proche de $${d(bon, k)}$.\n\nPar le calcul : l'abscisse est $${d(v, k + 1)}$, son chiffre des ${SUIVANT[k]} est $${v % 10}$, donc l'arrondi ${RANGS[k]} est $${d(bon, k)}$.`,
fautes: [{ a: r(v, k + 1), m: `C'est l'abscisse du point. On demande son arrondi ${RANGS[k]} : quelle grande graduation est la plus proche ?` },
{ a: r(autre, k), m: 'Le point est bien à côté de cette grande graduation, mais il y en a une plus proche.' },
{ a: [a, a + 3].filter((t) => t !== autre).map((t) => r(t, k)), m: 'C\'est un nombre écrit sur la figure. Il y a d\'autres grandes graduations, sans nombre : trouve leurs valeurs.' }]
});
},
() => {
const E = pick(EPREUVES), V = mesures(E, 5), P = prenoms(5), sens = E.min ? 1 : -1, O = enOrdre(V, sens), Z = naifs(V, sens), k = pick([1, 3]), q = (v) => P[V.indexOf(v)].nom, naif = Z[k];
const place = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième'];
const suspects = [O[4 - k], naif, ...melange(O)].filter((v, i, l) => v !== O[k] && l.indexOf(v) === i);
return qcm({
title: 'Une place dans un classement', skill: 'Raisonner', statement: `${E.quoi}${affiche(P, V, E.u)}**Qui est à la ${place[k]} place ?**`, bon: q(O[k]),
faux: suspects.map((v) => [q(v), v === O[4 - k] ? `As-tu rangé dans le bon sens ? ${E.min ? 'Dans une course, on est premier quand on met le moins de temps.' : 'Ici, on est premier quand on va le plus loin.'}` : v === naif ? 'As-tu comparé les parties décimales comme des entiers ? $1$ dixième, c\'est $10$ centièmes.' : 'Range les cinq nombres du premier au dernier, avec deux chiffres après la virgule, puis compte les places.']),
hint1: E.min ? 'On est premier avec le plus petit temps.' : 'On est premier avec la plus grande longueur.', hint2: 'Écris les cinq nombres avec deux chiffres après la virgule, puis range-les.',
solution: `${REGLE(E)}\n\nOn range du premier au dernier :\n\n${O.map((v, i) => `${i + 1}. ${q(v)} : $${f(v, 2)}$ ${E.u}`).join('\n')}\n\n${q(O[k])} est à la ${place[k]} place.`
});
},
() => {
const Q = pick([
{ t: (l, L) => `Pour monter dans un manège, il faut mesurer **au moins** $${L}$ m. Voici les tailles de six enfants, en mètres : ${l}.`, q: 'Combien d\'enfants peuvent monter ?', lim: [12, 14], ec: 17, ok: (v, m) => v >= m, u: 'm', de: 'monter' },
{ t: (l, L) => `Pour la finale du saut en longueur, il faut sauter **au moins** $${L}$ m. Voici six sauts, en mètres : ${l}.`, q: 'Combien de sauts permettent d\'aller en finale ?', lim: [28, 37], ec: 45, ok: (v, m) => v >= m, u: 'm' },
{ t: (l, L) => `Un colis paie un supplément s'il pèse **plus de** $${L}$ kg. Voici les masses de six colis, en kilogrammes : ${l}.`, q: 'Combien de colis paient un supplément ?', lim: [23, 58], ec: 60, ok: (v, m) => v > m, u: 'kg' },
{ t: (l, L) => `Pour être qualifié, il faut nager $25$ m en **moins de** $${L}$ s. Voici les temps de six élèves, en secondes : ${l}.`, q: 'Combien d\'élèves sont qualifiés ?', lim: [203, 268], ec: 60, ok: (v, m) => v < m, u: 's' }
]);
const cible = pick([1, 2, 2, 3, 3, 4, 4, Q.u === 'kg' ? 1 : 5]), gros = (v) => Math.floor(v / 100) * 1000 + suite(v / 100);
const [m, V] = cherche(() => { const l = rnd(...Q.lim) * 10; return [l, melange([l, ...Array.from({ length: 5 }, () => { const v = l + rnd(-Q.ec, Q.ec); return rnd(1, 3) === 1 ? ent(v / 10) * 10 : v; })])]; },
([l, w]) => l % 100 && differents(w) && w.filter((v) => v % 10).length >= 3 && w.some((v) => Q.ok(v, l) !== Q.ok(gros(v), gros(l))) && differents([w.filter((v) => Q.ok(v, l)).length, w.filter((v) => Q.ok(gros(v), gros(l))).length]) && w.filter((v) => Q.ok(v, l)).length === cible);
const bons = V.filter((v) => Q.ok(v, m)), n = bons.length, naif = V.filter((v) => Q.ok(gros(v), gros(m))).length, bord = Q.ok(m, m), autre = bord ? n - 1 : n + 1, contraire = 6 - n;
return exo({
title: 'Compter ceux qui respectent la règle', skill: 'Comparer', statement: `${Q.t(V.map((v) => `$${d(v, 2)}$`).join(' ; '), d(m, 2))}\n\n**${Q.q}**`, answer: String(n),
hint1: `Compare chaque nombre à $${d(m, 2)}$, un par un.`, hint2: `Écris les nombres avec deux chiffres après la virgule : la limite s'écrit $${f(m, 2)}$. Et quand il y a égalité ?`,
solution: `On compare chaque nombre à $${f(m, 2)}$.\n\nLe nombre $${d(m, 2)}$ est égal à la limite : il ${bord ? 'convient, car la règle dit « au moins »' : `ne convient pas, car la règle dit « ${/plus de/.test(Q.t('', '')) ? 'plus de' : 'moins de'} »`}.\n\n${n > 1 ? `Les nombres qui conviennent sont ${bons.map((v) => `$${d(v, 2)}$`).join(' ; ')}. Il y en a $${n}$.` : `Un seul nombre convient : $${d(bons[0], 2)}$. La réponse est $1$.`}`,
fautes: [{ a: String(naif), m: 'As-tu comparé les parties décimales comme des entiers ? Écris tous les nombres avec deux chiffres après la virgule, puis recommence.' },
...(autre && autre !== naif ? [{ a: String(autre), m: 'Regarde bien le nombre égal à la limite. Que dit la règle : « au moins », « plus de » ou « moins de » ?' }] : []),
...(![n, naif, autre].includes(contraire) && contraire ? [{ a: String(contraire), m: 'As-tu compté ceux qui ne respectent pas la règle ? Relis la question.' }] : [])]
});
}
],
3: [
() => {
const [p, kp] = pick([[1, 1], [2, 1], [5, 1], [2, 1], [5, 2], [2, 2], [2, 0], [5, 0]]), n = 10;
const [i, j, k, s] = cherche(() => [rnd(0, 6), rnd(2, 9), rnd(1, 10), rnd(1, 30)], ([a, b, c, z]) => b - a >= 2 && b - a <= 5 && c !== a && c !== b && (c - a !== 1 || b - a > 2) && (kp === 0 || (z * 5 * p) % 10 === 0 || rnd(1, 3) === 1));
const V = (t) => s * p + t * p, u = 29, x = pick(['E', 'K', 'M', 'R']), w = d(p, kp), av = k - i;
let g = fleche([-14, 0], [306, 0]); for (let t = 0; t <= n; t++) g += L(t * u, -5, t * u, 5, { w: 1.6 });
g += [i, j].map((t) => T(t * u, 24, r(V(t), kp), { t: 13 })).join('') + point([k * u, 0], C.rouge) + T(k * u, -13, x, { c: C.rouge, g: 700 });
const loin = Math.abs(av), sens = av > 0 ? 'après' : 'avant';
return exo({
title: 'Trouver la graduation, puis l\'abscisse', skill: 'Représenter',
statement: `Voici une partie d'une demi-droite graduée régulièrement.${fig(`Partie d'une demi-droite graduée avec 11 graduations régulières. En partant de la gauche, la graduation numéro ${i + 1} porte le nombre ${r(V(i), kp)}, la graduation numéro ${j + 1} porte le nombre ${r(V(j), kp)} et le point ${x} est sur la graduation numéro ${k + 1}.`, g)}**Quelle est l'abscisse du point ${x} ?**`,
answer: r(V(k), kp), hint1: 'Quel est l\'écart entre les deux nombres écrits ? En combien de parts est-il partagé ?', hint2: `L'écart est $${d(V(j) - V(i), kp)}$. Il est partagé en $${j - i}$ parts égales.`,
solution: `De $${d(V(i), kp)}$ à $${d(V(j), kp)}$, l'écart est $${d(V(j) - V(i), kp)}$. Il est partagé en $${j - i}$ parts égales : une graduation vaut $${d(V(j) - V(i), kp)} \\div ${j - i} = ${w}$.\n\nLe point est à $${loin}$ ${pl(loin, 'graduation')} ${sens} $${d(V(i), kp)}$. Son abscisse est $${d(V(i), kp)} ${av > 0 ? '+' : '-'} ${d(loin * p, kp)} = ${d(V(k), kp)}$.`,
fautes: [{ a: r(p, kp), m: 'C\'est la valeur d\'une graduation. Il reste à trouver le nombre placé sous le point.' }, { a: r(V(j) - V(i), kp), m: 'C\'est l\'écart entre les deux nombres écrits. Partage-le pour trouver la valeur d\'une graduation.' },
...(p * 10 === P10[kp] ? [] : [{ a: r(V(i) / P10[kp] * 10 + av, 1), m: 'As-tu compté $0{,}1$ par graduation ? Calcule d\'abord l\'écart entre les deux nombres écrits.' }]),
...(p === P10[kp] ? [] : [{ a: r(V(i) + av * P10[kp], kp), m: 'As-tu compté $1$ par graduation ? Calcule d\'abord l\'écart entre les deux nombres écrits.' }]),
{ a: [r(V(k - 1), kp), r(V(k + 1), kp)], m: 'Tu es sur une graduation voisine. Pars d\'un nombre écrit et compte les pas jusqu\'au point.' }]
.filter((e, t, l) => { const vu = l.slice(0, t).flatMap((h) => h.a); e.a = [].concat(e.a).filter((h) => !vu.includes(h) && h !== r(V(k), kp) && !/^-/.test(h)); return e.a.length; })
});
},
() => {
const p = prenom(), Q = pick([
{ t: (N, n) => `$${n}$ amis partagent équitablement une dépense de $${N}$ €.`, q: 'Quelle est la part de chacun, en euros, arrondie au centime ?', N: [16, 95], k: 2, u: '€', dire: 'Un centime est un centième d\'euro : on arrondit au centième.' },
{ t: (N, n) => `${p.nom} coupe un ruban de $${N}$ m en $${n}$ morceaux de même longueur.`, q: 'Quelle est la longueur d\'un morceau, en mètres, arrondie au centimètre ?', N: [4, 25], k: 2, u: 'm', dire: 'Un centimètre est un centième de mètre : on arrondit au centième.' },
{ t: (N, n) => `Un sac de $${N}$ kg de terreau remplit $${n}$ pots identiques.`, q: 'Quelle masse de terreau y a-t-il dans un pot, en kilogrammes, arrondie au dixième ?', N: [20, 50], k: 1, u: 'kg', dire: 'On arrondit au dixième.' }
]);
const haut = rnd(1, 3) < 3, [N, n] = cherche(() => [rnd(...Q.N), pick([3, 6, 7, 9, 11, 12, 13])], ([a, b]) => { const w = P10[Q.k], z = a / b * w, c = Math.floor((z % 1) * 10), R = Math.floor(z + 0.5); return a > b && a * 1000 % b && (c >= 5) === haut && R % 10 && Math.floor(z) % 10 && Math.abs(z % 1 - 0.5) > 0.02; });
const w = P10[Q.k], z = N / n * w, bon = Math.floor(z + 0.5), bas = Math.floor(z), chiffre = Math.floor(z % 1 * 10), ecran = (Math.floor(N / n * 1e8) / 1e8).toFixed(8).replace('.', '{,}');
const A = (k) => Math.floor(N / n * P10[k] + 0.5), autres = [0, 1, 2, 3].filter((k) => k !== Q.k).map((k) => r(A(k), k)).filter((t) => ![r(bon, Q.k), r(bas, Q.k), r(bas + 1, Q.k)].includes(t));
return exo({
title: 'Arrondir l\'affichage d\'une calculatrice', skill: 'Calculer',
statement: `${Q.t(N, n)} Pour $${N} \\div ${n}$, la calculatrice affiche :\n\n$$${ecran}$$\n\n**${Q.q}**`, answer: r(bon, Q.k),
hint1: Q.k === 2 ? `Un ${Q.u === 'm' ? 'centimètre, c\'est quelle partie d\'un mètre' : 'centime, c\'est quelle partie d\'un euro'} ? Combien de chiffres gardes-tu après la virgule ?` : 'Combien de chiffres gardes-tu après la virgule ? Quel chiffre regardes-tu ensuite ?',
hint2: `La réponse est entre $${f(bas, Q.k)}$ et $${f(bas + 1, Q.k)}$. Regarde le chiffre des ${SUIVANT[Q.k]}.`,
solution: `${Q.dire}\n\nLe nombre est entre $${f(bas, Q.k)}$ et $${f(bas + 1, Q.k)}$. Son chiffre des ${SUIVANT[Q.k]} est $${chiffre}$ : on prend la borne du ${chiffre < 5 ? 'bas' : 'haut'}.\n\nLa réponse est environ $${d(bon, Q.k)}$ ${Q.u}.`,
fautes: [{ a: r(bon === bas ? bas + 1 : bas, Q.k), m: `Tu es sur l'autre borne. Regarde le chiffre des ${SUIVANT[Q.k]} : de laquelle le nombre est-il le plus proche ?` },
...(autres.length ? [{ a: autres, m: `C'est un arrondi du nombre, mais pas au rang demandé. ${Q.k === 2 ? `Un ${Q.u === 'm' ? 'centimètre est un centième de mètre' : 'centime est un centième d\'euro'}.` : 'Le dixième est le premier chiffre après la virgule.'}` }] : [])]
});
},
() => {
const e = rnd(2, 40), X = () => rnd(1, 8), g = rnd(6, 9), m = rnd(1, 4), [a, b, c, h, i, j] = [X(), X(), X(), X(), X(), X()];
const P = (rang, x, y, v, p) => ({ t: `L'arrondi ${RANGS[rang]} de $${x}$ est $${y}$.`, v, p }), D = (...l) => `${e}{,}${l.join('')}`;
const vrais = [P(1, D(a, g), D(a + 1), true, `Le chiffre des centièmes est $${g}$ : on prend la borne du haut.`), P(1, D(b, m, g), D(b), true, `Le chiffre des centièmes est $${m}$ : on garde la borne du bas. On ne regarde pas le chiffre suivant.`),
P(1, D(9, g), String(e + 1), true, `$${D(9, g)}$ est entre $${D(9)}$ et $${e + 1}$, plus près de $${e + 1}$.`), P(0, D(m, g), String(e), true, `Le chiffre des dixièmes est $${m}$ : on garde la borne du bas.`), P(2, D(c, h, g), D(c, h + 1), true, `Le chiffre des millièmes est $${g}$ : on prend la borne du haut.`)];
const faux = [P(1, D(h, g), D(h), false, `On a coupé le nombre. Le chiffre des centièmes est $${g}$ : l'arrondi est $${D(h + 1)}$.`), P(1, D(i, 4, g), D(i + 1), false, `On a arrondi en deux fois. Le chiffre des centièmes est $4$ : l'arrondi est $${D(i)}$.`),
P(0, D(g, m), String(e), false, `On a coupé le nombre. Le chiffre des dixièmes est $${g}$ : l'arrondi est $${e + 1}$.`), P(1, D(j, m), D(j + 1), false, `Le chiffre des centièmes est $${m}$ : l'arrondi est $${D(j)}$.`), P(0, D(4, g), String(e + 1), false, `Le chiffre des dixièmes est $4$ : l'arrondi est $${e}$. On ne regarde pas le chiffre suivant.`)];
const n = rnd(1, 3);
return multi({
titre: 'Des arrondis à contrôler', competence: 'Raisonner', sujet: 'Voici des arrondis trouvés dans un cahier. Certains sont faux.', question: 'Quels arrondis sont justes ?',
propositions: [...tire(vrais, n), ...tire(faux, 4 - n)], indice: 'Pour chaque nombre, repère le rang demandé, puis le chiffre juste après.', indice2: 'De $0$ à $4$, on garde la borne du bas. De $5$ à $9$, on prend celle du haut. Un seul chiffre décide.'
});
}
],
4: [
() => {
const [k, Q] = pick([[1, { t: (a) => `Un tableau affiche le temps d'un coureur : $${a}$ s. C'est l'arrondi **au dixième** du temps réel. Le temps réel a deux chiffres après la virgule.`, q: ['petit', 'grand'], n: 'temps réel possible', v: [81, 159], u: 's' }],
[1, { t: (a) => `Une fiche indique la taille d'un élève : $${a}$ m. C'est l'arrondi **au dixième** de sa taille. Sa taille exacte a deux chiffres après la virgule.`, q: ['petite', 'grande'], n: 'taille exacte possible', v: [13, 17], u: 'm' }],
[0, { t: (a) => `Une balance affiche $${a}$ kg. C'est l'arrondi **à l'unité** de la masse d'un chien. La masse exacte a un chiffre après la virgule.`, q: ['petite', 'grande'], n: 'masse exacte possible', v: [6, 38], u: 'kg' }],
[2, { t: (a) => `Un reçu indique $${a}$ kg de cerises. C'est l'arrondi **au centième** de la masse. La masse exacte a trois chiffres après la virgule.`, q: ['petite', 'grande'], n: 'masse exacte possible', v: [51, 249], u: 'kg' }]]);
const g = rnd(0, 1), A = cherche(() => rnd(...Q.v), (v) => v % 10 || !k), bon = g ? A * 10 + 4 : A * 10 - 5, i = k + 1, l = (v) => r(v, i), R = SUIVANT[k];
return exo({
title: 'Une mesure cachée par un arrondi', skill: 'Raisonner', statement: `${Q.t(d(A, k))}\n\n**${/e$/.test(Q.q[0]) ? 'Quelle est la' : 'Quel est le'} plus ${Q.q[g]} ${Q.n} ?**`, answer: l(bon),
hint1: `Essaie des nombres un peu plus ${g ? 'grands' : 'petits'} que $${d(A, k)}$, et arrondis-les.`, hint2: g ? `Quel chiffre des ${R} peut-on mettre au maximum pour garder la borne du bas ?` : `Quel chiffre des ${R} faut-il au minimum pour prendre la borne du haut ?`,
solution: g ? `Les nombres un peu plus grands que $${d(A, k)}$ s'arrondissent à $${d(A, k)}$ si leur chiffre des ${R} est au plus $4$.\n\nLe plus grand est $${f(bon, i)}$. Le suivant, $${f(bon + 1, i)}$, s'arrondit à $${d(A + 1, k)}$.\n\nLa réponse est $${f(bon, i)}$ ${Q.u}.`
: `Les nombres un peu plus petits que $${d(A, k)}$ montent à $${d(A, k)}$ si leur chiffre des ${R} est au moins $5$.\n\nLe plus petit est $${f(bon, i)}$. Celui d'avant, $${f(bon - 1, i)}$, s'arrondit à $${d(A - 1, k)}$.\n\nLa réponse est $${f(bon, i)}$ ${Q.u}.`,
fautes: [{ a: l(g ? A * 10 + 5 : A * 10 - 4), m: g ? 'Arrondis ton nombre : avec un $5$, prend-on la borne du bas ou celle du haut ?' : 'Ce nombre est possible, mais en existe-t-il un plus petit ?' }, { a: l(g ? A * 10 - 5 : A * 10 + 4), m: `Cette valeur est possible, mais relis la question : on demande la plus ${g ? 'grande' : 'petite'}.` },
{ a: l(g ? A * 10 + 9 : A * 10 - 9), m: 'Arrondis ton nombre au rang demandé : retrouves-tu bien la valeur affichée ?' }, { a: l(A * 10), m: 'C\'est la valeur affichée. Mais plusieurs nombres ont cet arrondi : cherche plus loin.' }]
});
},
() => {
const T4 = Array.from({ length: 99 }, (_, n) => n + 1), dz = (n) => Math.floor(n / 10), ce = (n) => n % 10;
const e = rnd(2, 12), somme = (n) => [...String(e)].reduce((t, c) => t + Number(c), 0) + dz(n) + ce(n);
const R = cherche(() => {
const n = rnd(11, 98), l = rnd(2, 8), I = [
dz(n) >= 5 ? [`Mon arrondi à l'unité est $${e + 1}$.`, (v) => dz(v) >= 5] : [`Mon arrondi à l'unité est $${e}$.`, (v) => dz(v) < 5],
ce(n) >= 5 ? ['Mon arrondi au dixième est plus grand que moi.', (v) => ce(v) >= 5] : ['Mon arrondi au dixième est plus petit que moi.', (v) => ce(v) >= 1 && ce(v) < 5],
[`La somme de tous mes chiffres est $${somme(n)}$.`, (v) => somme(v) === somme(n)],
pick([n < l * 10 ? [`Je suis plus petit que $${e}{,}${l}$.`, (v) => v < l * 10] : [`Je suis plus grand que $${e}{,}${l}$.`, (v) => v > l * 10], ce(n) % 2 ? ['Mon chiffre des centièmes est impair.', (v) => ce(v) % 2 === 1] : ['Mon chiffre des centièmes est pair.', (v) => ce(v) % 2 === 0],
ce(n) > dz(n) ? ['Mon chiffre des centièmes est plus grand que celui des dixièmes.', (v) => ce(v) > dz(v)] : ['Mon chiffre des dixièmes est plus grand que celui des centièmes.', (v) => dz(v) > ce(v)]])];
return [n, I];
}, ([n, I]) => ce(n) && I.every(([, ok]) => ok(n)) && T4.filter((v) => ce(v) && I.every(([, ok]) => ok(v))).length === 1 && ce(n) !== dz(n) && [2, 3].every((i) => T4.filter((v) => ce(v) && I.every(([, ok], j) => i === j || ok(v))).length > 1));
const [n, I] = R, W = (v) => r(e * 100 + v, 2), rate = I.map((x, i) => T4.filter((v) => ce(v) && !x[1](v) && I.every(([, ok], j) => i === j || ok(v))));
const sans = T4.filter((v) => ce(v) && I[0][1](v) && I[2][1](v));
return exo({
title: 'Portrait d\'un nombre', skill: 'Raisonner', statement: `Je suis compris entre $${e}$ et $${e + 1}$. J'ai exactement deux chiffres après la virgule, et le dernier n'est pas $0$.\n\n${I.map(([t]) => `• ${t}`).join('\n')}\n\n**Qui suis-je ?**`, answer: W(n),
hint1: 'Que t\'apprend mon arrondi à l\'unité sur mon chiffre des dixièmes ?', hint2: `La somme de mes chiffres est $${somme(n)}$. Fais la liste des nombres possibles, puis élimine avec les autres indices.`,
solution: `L'arrondi à l'unité est $${dz(n) >= 5 ? e + 1 : e}$ : le chiffre des dixièmes est au ${dz(n) >= 5 ? 'moins $5$' : 'plus $4$'}.\n\nAvec la somme des chiffres, il reste : ${sans.map((v) => `$${e}{,}${String(v).padStart(2, '0')}$`).join(' ; ')}.\n\nL'arrondi au dixième est plus ${ce(n) >= 5 ? 'grand : le chiffre des centièmes est au moins $5$' : 'petit : le chiffre des centièmes est au plus $4$'}. Avec le dernier indice, il ne reste que $${d(e * 100 + n, 2)}$.`,
fautes: I.map(([t], i) => ({ a: rate[i].map(W), m: `Trois indices sont respectés, mais relis celui-ci : « ${t} »` })).filter((x) => x.a.length)
});
},
() => {
const [t, c, x, tous] = cherche(() => {
const u = rnd(2, 9), z = rnd(1, 9), l = [], E = [u - 1, u, z];
for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) for (const k of [0, 1, 2]) if (differents([i, j, k])) { const s = Number(`${E[i]}${E[j]}${E[k]}`); l.push([s * 10, 1], [s, 2]); }
const S = l.sort((a, b) => Math.abs(a[0] - u * 100) - Math.abs(b[0] - u * 100));
return [u, E, S, S.map((v) => v[0])];
}, ([u, E, S]) => differents(E) && Math.abs(Math.abs(S[0][0] - u * 100) - Math.abs(S[1][0] - u * 100)) > 3);
const bon = tous[0], cote = Math.sign(bon - t * 100), B = tous.find((v) => Math.sign(v - t * 100) !== cote), E = melange(c), ec = (v) => Math.abs(v - t * 100), [haut, bas] = cote > 0 ? [bon, B] : [B, bon];
const calc = (v) => (v > t * 100 ? `$${d(v, 2)} - ${t} = ${d(ec(v), 2)}$` : `$${t} - ${d(v, 2)} = ${d(ec(v), 2)}$`);
return exo({
title: 'Des étiquettes pour s\'approcher d\'un nombre', skill: 'Chercher',
statement: `On a trois étiquettes avec les chiffres $${E[0]}$ ; $${E[1]}$ et $${E[2]}$, et une étiquette avec une virgule. On utilise les quatre étiquettes pour écrire un nombre décimal. La virgule n'est ni au début ni à la fin.\n\n**Quel est le nombre le plus proche de $${t}$ ?**`, answer: r(bon, 2),
hint1: `Cherche d'abord le plus proche parmi les nombres plus grands que $${t}$, puis parmi les nombres plus petits.`, hint2: `Compare les écarts : lequel des deux nombres est à la plus petite distance de $${t}$ ?`,
solution: `Au-dessus de $${t}$, le plus proche est $${d(haut, 2)}$. On calcule l'écart : ${calc(haut)}.\n\nEn dessous de $${t}$, le plus proche est $${d(bas, 2)}$. On calcule l'écart : ${calc(bas)}.\n\nLe plus petit écart est $${d(ec(bon), 2)}$ : la réponse est $${d(bon, 2)}$.`,
fautes: [{ a: r(B, 2), m: `C'est le plus proche d'un seul côté de $${t}$. Cherche aussi de l'autre côté, puis compare les écarts.` }, { a: tous.filter((v) => v !== bon && v !== B).map((v) => r(v, 2)), m: `On peut écrire un nombre plus proche de $${t}$. Essaie de changer la place des chiffres après la virgule, ou celui des unités.` }]
});
},
() => {
const [A, B] = prenoms(2), e = rnd(2, 30) * 100, [lo, hi, lo2, hi2] = cherche(() => { const l = rnd(12, 78), h = l + rnd(4, 16); return [l, h, l - rnd(3, 11), h + rnd(3, 11)]; }, (l) => l.every((v) => v > 0 && v < 100) && l.filter((v) => v % 10 === 0).length === 2 && (l[0] % 10 === 0) !== (l[1] % 10 === 0)).map((v) => v + e), n = hi - lo - 1;
const l = melange([[lo, 'grand'], [hi, 'petit'], [lo2, 'grand'], [hi2, 'petit']]);
return exo({
title: 'Le jeu du nombre caché', skill: 'Raisonner',
statement: `${A.nom} pense à un nombre qui a **au plus deux chiffres** après la virgule. ${B.nom} propose des nombres. Voici les réponses :\n\n${l.map(([v, t]) => `• « $${d(v, 2)}$ ? » « Mon nombre est plus ${t}. »`).join('\n')}\n\n**Combien de nombres sont encore possibles ?**`, answer: String(n),
hint1: 'Deux réponses suffisent pour encadrer le nombre caché. Lesquelles sont les plus utiles ?', hint2: `Le nombre caché est plus grand que $${f(lo, 2)}$. Cherche maintenant la borne du haut, puis compte.`,
solution: `Il est plus grand que $${d(lo2, 2)}$ et que $${d(lo, 2)}$ : on garde $${d(lo, 2)}$. Il est plus petit que $${d(hi, 2)}$ et que $${d(hi2, 2)}$ : on garde $${d(hi, 2)}$.\n\nOn écrit $${f(lo, 2)}$ et $${f(hi, 2)}$. Les nombres possibles vont de $${f(lo + 1, 2)}$ à $${f(hi - 1, 2)}$ : il y en a $${n}$.`,
fautes: [{ a: String(hi - lo), m: 'C\'est l\'écart entre les bornes, en centièmes. Le nombre caché est-il égal à une borne ? Écris la liste.' }, { a: String(hi - lo + 1), m: 'As-tu compté les deux bornes ? Le nombre caché est strictement entre elles.' },
{ a: [...new Set([hi2 - lo2 - 1, hi2 - lo2, hi2 - lo2 + 1, hi2 - lo - 1, hi - lo2 - 1])].filter((v) => ![n, n + 1, n + 2].includes(v)).map(String), m: 'Tes bornes sont trop éloignées. Pour chaque côté, garde le nombre le plus proche du nombre caché.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N2"] = "19e2f1";
