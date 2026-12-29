// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2S1(tier) {
const xq = this._lyX('2S1', tier, [2, 2, 2, 3][tier - 1]);
if (xq) return xq;
const fmtMean = (num, den) => {
const v = num / den;
if (this.isDecimal(v, 2)) return { rel: '=', txt: this.dec(v, 2), exact: true };
return { rel: '\\approx', txt: this.dec(v, 2), exact: false };
};
if (tier === 1) {
if (Math.random() < 0.55) {
const n = this.randInt(4, 7);
const notes = Array.from({ length: n }, () => this.randInt(4, 20));
const sum = notes.reduce((a, b) => a + b, 0);
const m = fmtMean(sum, n);
const med = [...notes].sort((a, b) => a - b);
return this.makeMcq('2S1', 1, 'Moyenne d\'une série',
'Calculer la moyenne d\'une série de valeurs',
`Calculer la moyenne de la série de notes suivante : ${notes.join(' ; ')}${m.exact ? '' : ' (arrondir au centième)'}.`,
`$\\bar{x} ${m.rel} ${m.txt}$`,
[`$\\bar{x} ${fmtMean(sum, n - 1).rel} ${fmtMean(sum, n - 1).txt}$`, `$\\bar{x} = ${sum}$`, `$\\bar{x} ${fmtMean(sum + 10, n).rel} ${fmtMean(sum + 10, n).txt}$`, `$\\bar{x} = ${this.dec((med[0] + med[n - 1]) / 2)}$`],
'La moyenne est la somme des valeurs divisée par l\'effectif total.',
`Somme : $${notes.join(' + ')} = ${sum}$ ; effectif : $${n}$.`,
`$\\bar{x} = \\frac{${sum}}{${n}} ${m.rel} ${m.txt}$.`.replace(`\\frac{${sum}}{${n}}`, this.gcd(sum, n) === 1 ? `\\frac{${sum}}{${n}}` : `${sum} \\div ${n}`)
);
}
const k = this.randInt(3, 4);
const vals = this.pickDistinct([5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18], k).sort((a, b) => a - b);
const eff = vals.map(() => this.randInt(1, 8));
const N = eff.reduce((a, b) => a + b, 0);
const S = vals.reduce((s, v, i) => s + v * eff[i], 0);
const m = fmtMean(S, N);
const simple = vals.reduce((a, b) => a + b, 0);
const ms = fmtMean(simple, k);
return this.makeMcq('2S1', 1, 'Moyenne pondérée',
'Calculer une moyenne à partir d\'un tableau d\'effectifs',
`Dans une classe, on relève les notes suivantes (valeur : effectif) : ${vals.map((v, i) => `${v} : ${eff[i]}`).join(' ; ')}. Calculer la moyenne${m.exact ? '' : ' (arrondir au centième)'}.`,
`$\\bar{x} ${m.rel} ${m.txt}$`,
[`$\\bar{x} ${ms.rel} ${ms.txt}$`, `$\\bar{x} ${fmtMean(S, k).rel} ${fmtMean(S, k).txt}$`, `$\\bar{x} ${fmtMean(S, N + 1).rel} ${fmtMean(S, N + 1).txt}$`],
'Chaque valeur est multipliée par son effectif.',
`L'effectif total est $${N}$.`,
`$\\bar{x} = \\frac{${vals.map((v, i) => `${eff[i]} \\times ${v}`).join(' + ')}}{${N}} = \\frac{${S}}{${N}} ${m.rel} ${m.txt}$.`.replace(`\\frac{${S}}{${N}}`, this.gcd(S, N) === 1 && N > 1 ? `\\frac{${S}}{${N}}` : `${S} \\div ${N}`)
);
}
if (tier === 2) {
const n = this.randInt(5, 10);
const vals = Array.from({ length: n }, () => this.randInt(1, 30));
const s = [...vals].sort((a, b) => a - b);
const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
const medT = this.dec(med);
const mean = vals.reduce((a, b) => a + b, 0) / n;
const wrongUnsorted = n % 2 ? vals[(n - 1) / 2] : (vals[n / 2 - 1] + vals[n / 2]) / 2;
return this.makeMcq('2S1', 2, 'Médiane d\'une série',
'Ordonner la série puis déterminer la médiane',
`Déterminer la médiane de la série : ${vals.join(' ; ')}.`,
`$Me = ${medT}$`,
[`$Me = ${this.dec(wrongUnsorted)}$`, `$Me = ${this.dec(mean, 2)}$`, `$Me = ${n % 2 ? this.dec((s[(n - 1) / 2] + s[(n + 1) / 2]) / 2) : s[n / 2]}$`, `$Me = ${this.dec((s[0] + s[n - 1]) / 2)}$`, `$Me = ${n % 2 ? s[(n + 1) / 2] : s[n / 2 - 1]}$`],
'Commence par ranger les valeurs dans l\'ordre croissant.',
n % 2 ? `L'effectif $${n}$ est impair : la médiane est la valeur de rang $${(n + 1) / 2}$.` : `L'effectif $${n}$ est pair : la médiane est la moyenne des valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$.`,
`Série ordonnée : ${s.join(' ; ')}. ${n % 2 ? `La valeur de rang $${(n + 1) / 2}$ est $${medT}$.` : `Les valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$ sont $${s[n / 2 - 1]}$ et $${s[n / 2]}$, d'où $Me = ${medT}$.`}`
);
}
if (tier === 3) {
const n = this.randInt(8, 15);
const vals = Array.from({ length: n }, () => this.randInt(1, 40));
const s = [...vals].sort((a, b) => a - b);
const r1 = Math.ceil(n / 4);
const r3 = Math.ceil((3 * n) / 4);
const q1 = s[r1 - 1];
const q3 = s[r3 - 1];
const ask = this.randInt(0, 2);
const label = ask === 0 ? 'Q_1' : ask === 1 ? 'Q_3' : 'Q_3 - Q_1';
const val = ask === 0 ? q1 : ask === 1 ? q3 : q3 - q1;
const w = ask === 0 ? [s[r1], s[r1 - 2] !== undefined ? s[r1 - 2] : s[r1 + 1], q3, this.dec((s[Math.floor(n / 4) - 1] + s[Math.floor(n / 4)]) / 2)]
: ask === 1 ? [s[r3], s[r3 - 2], q1, this.dec((s[Math.floor(3 * n / 4) - 1] + s[Math.floor(3 * n / 4)]) / 2)]
: [s[n - 1] - s[0], q3 + q1, s[r3] - s[r1 - 1], (s[r3 - 2] - s[r1])];
return this.makeMcq('2S1', 3, 'Quartiles',
'Déterminer les quartiles d\'une série',
`On considère la série de ${n} valeurs : ${vals.join(' ; ')}. Déterminer $${label}$.`,
`$${label} = ${val}$`,
w.map((x) => `$${label} = ${x}$`),
'$Q_1$ est la plus petite valeur telle qu\'au moins 25 % des valeurs lui soient inférieures ou égales (de même $Q_3$ avec 75 %).',
`Rang de $Q_1$ : $\\frac{${n}}{4}$ arrondi à l'entier supérieur, soit ${r1} ; rang de $Q_3$ : ${r3}.`.replace(`\\frac{${n}}{4}`, this.gcd(n, 4) === 1 ? `\\frac{${n}}{4}` : `${n} \\div 4`),
`Série ordonnée : ${s.join(' ; ')}. $Q_1$ est la valeur de rang ${r1} : $Q_1 = ${q1}$ ; $Q_3$ est la valeur de rang ${r3} : $Q_3 = ${q3}$.${ask === 2 ? ` Écart interquartile : $Q_3 - Q_1 = ${q3 - q1}$.` : ''}`
);
}
const kind = this.randInt(0, 2);
if (kind === 0) {
const n1 = this.randInt(10, 30);
const n2 = this.randInt(10, 30);
const m1 = this.randInt(8, 16);
const m2 = this.randInt(8, 16);
if (m1 === m2) return this.gen_2S1(4);
const m = fmtMean(n1 * m1 + n2 * m2, n1 + n2);
const naive = fmtMean(m1 + m2, 2);
return this.makeMcq('2S1', 4, 'Moyenne de deux groupes',
'Combiner des moyennes avec des effectifs différents',
`Un groupe A de ${n1} élèves a une moyenne de ${m1}, un groupe B de ${n2} élèves a une moyenne de ${m2}. Quelle est la moyenne de l'ensemble des ${n1 + n2} élèves${m.exact ? '' : ' (arrondie au centième)'} ?`,
`$\\bar{x} ${m.rel} ${m.txt}$`,
[`$\\bar{x} ${naive.rel} ${naive.txt}$`, `$\\bar{x} ${fmtMean(n2 * m1 + n1 * m2, n1 + n2).rel} ${fmtMean(n2 * m1 + n1 * m2, n1 + n2).txt}$`, `$\\bar{x} = ${m1 + m2}$`],
'La moyenne globale n\'est pas la moyenne des deux moyennes si les effectifs diffèrent.',
'Calcule la somme totale des notes de chaque groupe.',
`Somme totale : $${n1} \\times ${m1} + ${n2} \\times ${m2} = ${n1 * m1 + n2 * m2}$ pour ${n1 + n2} élèves, donc $\\bar{x} ${m.rel} ${m.txt}$.`
);
}
if (kind === 1) {
const n = this.randInt(5, 8);
const vals = Array.from({ length: n }, () => this.randInt(2, 20));
const S = vals.reduce((a, b) => a + b, 0);
const k = this.randNonZero(-5, 5);
const mult = Math.random() < 0.5;
const c = mult ? this.randChoice([2, 3, 10]) : k;
const m = fmtMean(S, n);
const newM = mult ? fmtMean(S * c, n) : fmtMean(S + c * n, n);
const transform = mult ? `on multiplie toutes les valeurs par ${c}` : `on ${c > 0 ? 'ajoute' : 'retranche'} ${Math.abs(c)} ${c > 0 ? 'à' : 'de'} toutes les valeurs`;
return this.makeMcq('2S1', 4, 'Transformation d\'une série',
'Effet d\'une transformation affine sur la moyenne et l\'étendue',
`La série ${vals.join(' ; ')} a pour moyenne $${m.txt}$${m.exact ? '' : ' environ'} et pour étendue $${Math.max(...vals) - Math.min(...vals)}$. Si ${transform}, que deviennent la moyenne et l'étendue ?`,
`Moyenne $${newM.rel === '=' ? '' : '\\approx '}${newM.txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * (mult ? c : 1)}$`,
[`Moyenne $${newM.rel === '=' ? '' : '\\approx '}${newM.txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * (mult ? 1 : 1) + (mult ? 0 : c)}$`, `Moyenne $${m.rel === '=' ? '' : '\\approx '}${m.txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * (mult ? c : 1)}$`, `Moyenne $${mult ? fmtMean(S + c * n, n).txt : fmtMean(S * 2, n).txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * 2}$`],
mult ? 'Multiplier toutes les valeurs par $k$ multiplie la moyenne et l\'étendue par $k$.' : 'Ajouter une constante à toutes les valeurs décale la moyenne mais ne change pas les écarts.',
'L\'étendue est la différence entre la plus grande et la plus petite valeur.',
mult
? `Toutes les valeurs sont multipliées par ${c} : la moyenne et l'étendue aussi. Nouvelle moyenne : ${m.exact ? `$${c} \\times ${m.txt} = ${newM.txt}$` : `$${c} \\times \\frac{${S}}{${n}} ${newM.rel} ${newM.txt}$`} ; nouvelle étendue : $${(Math.max(...vals) - Math.min(...vals)) * c}$.`
: `Toutes les valeurs sont décalées de $${c}$ : la moyenne aussi (nouvelle moyenne ${newM.rel === '=' ? '' : 'environ '}$${newM.txt}$), mais les écarts entre valeurs, donc l'étendue, ne changent pas.`
);
}
const q1 = this.randInt(6, 12);
const q3 = q1 + this.randInt(3, 10);
const mn = q1 - this.randInt(1, 5);
const mx = q3 + this.randInt(1, 8);
const askE = Math.random() < 0.5;
const ans = askE ? `$${mx - mn}$` : `$${q3 - q1}$`;
return this.makeMcq('2S1', 4, askE ? 'Étendue' : 'Écart interquartile',
'Distinguer les indicateurs de dispersion',
`Une série a pour minimum $${mn}$, premier quartile $Q_1 = ${q1}$, troisième quartile $Q_3 = ${q3}$ et maximum $${mx}$. ${askE ? 'Quelle est son étendue' : 'Quel est son écart interquartile'} ?`,
ans,
[`$${askE ? q3 - q1 : mx - mn}$`, `$${q3 + q1}$`, `$${mx - q1}$`, `$${q3 - mn}$`].filter((s) => s !== ans),
askE ? 'L\'étendue est « maximum moins minimum ».' : 'L\'écart interquartile est $Q_3 - Q_1$.',
askE ? 'Elle mesure la dispersion de toute la série.' : 'Il mesure la dispersion des 50 % de valeurs centrales.',
askE ? `Étendue $= ${mx} - ${mn} = ${mx - mn}$.` : `$Q_3 - Q_1 = ${q3} - ${q1} = ${q3 - q1}$.`
);
},
_xtab(head, rows) {
const line = (r) => `| ${r.join(' | ')} |`;
return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
},
_x2S1cls() {
const h = this.randChoice([2, 4, 5, 10, 20]);
const a0 = h * this.randInt(0, 5);
const k = this.randInt(3, 5);
const eff = Array.from({ length: k }, () => this.randInt(2, 15));
const N = eff.reduce((s, x) => s + x, 0);
const cen = eff.map((_, i) => a0 + h * i + h / 2);
const S = cen.reduce((s, c, i) => s + c * eff[i], 0);
const m = S / N;
const exact = this.isDecimal(m, 2);
const rows = eff.map((e, i) => [`$[${a0 + h * i} ; ${a0 + h * (i + 1)}[$`, `$${e}$`]);
return this.makeExact('2S1', 2, 'Moyenne de données regroupées en classes',
'Calculer une moyenne pondérée à l\'aide des centres des classes',
`On a regroupé les valeurs d'une série en classes de même amplitude :${this._xtab(['Classe', 'Effectif'], rows)}En supposant la répartition uniforme dans chaque classe, calculer la moyenne de la série${exact ? '' : ' (arrondir au centième)'}.`,
this._xd(m, 2),
'Chaque classe est représentée par son centre.',
`Le centre de $[${a0} ; ${a0 + h}[$ est $${this.dec(a0 + h / 2)}$ ; l'effectif total est $${N}$.`,
`On multiplie chaque centre par son effectif, puis on additionne.${this._xtab(['Centre', 'Effectif', 'Produit'], cen.map((c, i) => [`$${this.dec(c)}$`, `$${eff[i]}$`, `$${this.dec(c * eff[i])}$`]).concat([['Total', `$${N}$`, `$${this.dec(S)}$`]]))}$\\bar{x} = \\dfrac{${this.dec(S)}}{${N}} ${exact ? '=' : '\\approx'} ${this.dec(m, 2)}$.`,
{ instruction: exact ? 'Saisir la moyenne (entier ou décimal).' : 'Saisir la valeur arrondie au centième, par exemple 12,35.' });
},
_x2S1add() {
const n = this.randInt(4, 24);
const m = this.randInt(8, 15);
const v = this.randInt(1, 20);
if (v === m) return this._x2S1add();
const nm = (n * m + v) / (n + 1);
const exact = this.isDecimal(nm, 2);
return this.makeExact('2S1', 2, 'Ajout d\'une valeur à une série',
'Étudier l\'influence de l\'ajout d\'une valeur sur la moyenne',
`Une série de $${n}$ notes a pour moyenne $${m}$. On ajoute la note $${v}$. Quelle est la nouvelle moyenne${exact ? '' : ' (arrondie au centième)'} ?`,
this._xd(nm, 2),
'Retrouve d\'abord la somme des notes à partir de la moyenne.',
`La somme des $${n}$ notes vaut $${n} \\times ${m}$.`,
`Somme initiale : $${n} \\times ${m} = ${n * m}$. Nouvelle somme : $${n * m} + ${v} = ${n * m + v}$ pour $${n + 1}$ notes, donc $\\bar{x} = \\dfrac{${n * m + v}}{${n + 1}}${exact ? ' =' : ' \\approx'} ${this.dec(nm, 2)}$. La moyenne ${v > m ? 'augmente' : 'diminue'} car la note ajoutée est ${v > m ? 'supérieure' : 'inférieure'} à l'ancienne moyenne.`,
{ instruction: exact ? 'Saisir la moyenne (entier ou décimal).' : 'Saisir la valeur arrondie au centième, par exemple 12,35.' });
},
_x2S1var(tier) {
const n = this.randInt(4, 6);
const vals = Array.from({ length: n }, () => this.randInt(2, 18));
const S = vals.reduce((s, x) => s + x, 0);
const m = S / n;
const V = vals.reduce((s, x) => s + (x - m) ** 2, 0) / n;
if (V === 0) return this._x2S1var(tier);
const askSd = tier >= 4 || Math.random() < 0.4;
const vEx = this.isDecimal(V, 2);
if (!askSd && !vEx) return this._x2S1var(tier);
const sd = Math.sqrt(V);
const res = askSd ? sd : V;
return this.makeExact('2S1', tier, askSd ? 'Écart type d\'une série' : 'Variance d\'une série',
'Calculer un indicateur de dispersion : variance et écart type',
`On considère la série : ${vals.join(' ; ')}. Calculer ${askSd ? 'son écart type $\\sigma$ (arrondir au centième)' : 'sa variance $V$'}.`,
this._xd(res, 2),
askSd
? 'Calcule d\'abord la moyenne $\\bar{x}$, puis la variance $V$ : l\'écart type est sa racine carrée.'
: 'Calcule d\'abord la moyenne $\\bar{x}$, puis le carré de l\'écart de chaque valeur à $\\bar{x}$.',
'$V$ est la moyenne des carrés des écarts à la moyenne, et $\\sigma = \\sqrt{V}$.',
`**Moyenne.** $\\bar{x} = \\dfrac{${S}}{${n}} ${this.isDecimal(m, 4) ? '=' : '\\approx'} ${this.dec(m, 4)}$.\n\n**Carrés des écarts à la moyenne.**${this._xtab(['Valeur $x$', '$(x - \\bar{x})^2$'], vals.map((x) => [`$${x}$`, `$${this.isDecimal((x - m) ** 2, 4) ? '' : '\\approx '}${this.dec((x - m) ** 2, 4)}$`]))}**Variance.** $V$ est la moyenne de ces ${n} carrés : $V ${vEx ? '=' : '\\approx'} ${this.dec(V, 4)}$.${askSd ? ` Donc $\\sigma = \\sqrt{V} \\approx ${this.dec(sd, 2)}$.` : ''}`,
{ instruction: askSd ? 'Saisir la valeur arrondie au centième, par exemple 3,47.' : 'Saisir la valeur exacte (entier ou décimal).' });
},
_x2S1cm() {
const h = this.randChoice([5, 10, 20, 50]);
const a0 = h * this.randInt(0, 6);
const k = this.randInt(4, 6);
const eff = Array.from({ length: k }, () => this.randInt(2, 20));
const N = eff.reduce((s, x) => s + x, 0);
let cum = 0;
let idx = -1;
for (let i = 0; i < k; i++) {
cum += eff[i];
if (cum === N / 2) return this._x2S1cm();
if (idx < 0 && cum > N / 2) idx = i;
}
const rows = eff.map((e, i) => [`$[${a0 + h * i} ; ${a0 + h * (i + 1)}[$`, `$${e}$`]);
if ((eff[idx] === Math.max(...eff) || idx === Math.floor((k - 1) / 2)) && this.randInt(1, 3) > 1) return this._x2S1cm();
let c2 = 0;
const cums = eff.map((e) => (c2 += e));
return this.makeExact('2S1', 3, 'Classe médiane',
'Déterminer la classe médiane à partir des effectifs cumulés',
`On donne la répartition d'une série en classes :${this._xtab(['Classe', 'Effectif'], rows)}La classe médiane est $[a ; b[$. Donner $a$.`,
String(a0 + h * idx),
'La classe médiane contient la valeur située au milieu de la série ordonnée.',
`Calcule les effectifs cumulés croissants et compare-les à la moitié de l'effectif total $${N}$.`,
`Effectif total : $${N}$, moitié : $${this.dec(N / 2)}$. Effectifs cumulés : $${cums.join(' ; ')}$. Le premier effectif cumulé qui dépasse $${this.dec(N / 2)}$ est $${cums[idx]}$, celui de la classe $[${a0 + h * idx} ; ${a0 + h * (idx + 1)}[$ : c'est la classe médiane, et $a = ${a0 + h * idx}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2S1need() {
const n = this.randInt(3, 7);
const target = this.randInt(9, 15);
const x = this.randInt(4, 20);
const S = target * (n + 1) - x;
const m = S / n;
const ex = this.isDecimal(m, 2);
return this.makeExact('2S1', 4, 'Note nécessaire pour une moyenne',
'Exploiter la définition de la moyenne pour résoudre un problème',
`Après $${n}$ devoirs de même coefficient, la moyenne d'un élève est $${ex ? '' : '\\approx '}${this.dec(m, 2)}$${ex ? '' : ` (la somme de ses notes vaut exactement $${S}$)`}. Quelle note doit-il obtenir au devoir suivant pour que sa moyenne soit exactement $${target}$ ?`,
String(x),
`Avec $${n + 1}$ devoirs, la somme des notes doit valoir $${n + 1} \\times ${target}$.`,
'La note cherchée est la différence entre la somme visée et la somme actuelle.',
`Somme actuelle : $${ex ? `${n} \\times ${this.dec(m, 2)} = ` : ''}${S}$. Somme visée : $${n + 1} \\times ${target} = ${(n + 1) * target}$. Note nécessaire : $${(n + 1) * target} - ${S} = ${x}$.`,
{ instruction: 'Saisir un nombre (entier ou décimal).' });
},
_S1CTX: [
{ x: 'Temps d\'attente (en min)', what: 'temps d\'attente de clients à un guichet', a0: [0], h: [2, 4, 5, 10] },
{ x: 'Taille (en cm)', what: 'tailles d\'élèves', a0: [140, 150, 155], h: [5] },
{ x: 'Masse (en kg)', what: 'masses de colis', a0: [0, 10], h: [2, 5] },
{ x: 'Âge (en ans)', what: 'âges de spectateurs', a0: [10, 20], h: [5, 10] },
{ x: 'Distance (en km)', what: 'distances parcourues par des livreurs', a0: [0, 20], h: [10, 20] }
],
_S1_ACCENT: '#2563eb',
_S1_SOFT: 'rgba(37, 99, 235, 0.22)',
_figStatHist(a0, h, eff, step, xName) {
const W = 360; const left = 46; const right = 14; const top = 18; const base = 176;
const k = eff.length;
const vmax = Math.ceil(Math.max(...eff) / step) * step;
const Y = (v) => base - ((base - top) * v) / vmax;
const cw = (W - left - right) / k;
let s = '';
for (let v = 0; v <= vmax; v += step) s += this._figL(left, Y(v), W - right, Y(v), this._FIG_GRID) + this._figT(left - 6, Y(v) + 4, this._figNum(v), { size: 11, anchor: 'end' });
eff.forEach((e, i) => { s += `<rect x="${left + i * cw}" y="${Y(e)}" width="${cw}" height="${base - Y(e)}" fill="${this._S1_SOFT}" stroke="${this._S1_ACCENT}" stroke-width="1.5"/>`; });
for (let i = 0; i <= k; i++) s += this._figL(left + i * cw, base, left + i * cw, base + 4) + this._figT(left + i * cw, base + 17, this._figNum(a0 + i * h), { size: 11 });
s += this._figL(left, base, W - right, base, this._FIG_INK, 1.5) + this._figL(left, top - 8, left, base, this._FIG_INK, 1.5);
s += this._figT(left - 40, 11, 'Effectif', { size: 11, anchor: 'start' }) + this._figT(W - right, base + 33, xName, { size: 11, anchor: 'end' });
const label = `Histogramme. ${eff.map((e, i) => `Classe [${a0 + i * h} ; ${a0 + (i + 1) * h}[ : effectif ${e}`).join(', ')}.`;
return this._figWrap(W, base + 38, s, label, 360);
},
_figStatPoly(a0, h, cum, xName) {
const W = 360; const left = 46; const right = 14; const base = 214;
const k = cum.length;
const X = (i) => left + (i * (W - left - right)) / k;
const Y = (p) => base - 2 * p;
let s = '';
for (let p = 0; p <= 100; p += 10) s += this._figL(left, Y(p), W - right, Y(p), this._FIG_GRID) + this._figT(left - 6, Y(p) + 4, `${p} %`, { size: 11, anchor: 'end' });
for (let i = 0; i <= k; i++) s += this._figL(X(i), Y(0), X(i), Y(100), this._FIG_GRID) + this._figL(X(i), base, X(i), base + 4) + this._figT(X(i), base + 17, this._figNum(a0 + i * h), { size: 11 });
s += this._figL(left, base, W - right, base, this._FIG_INK, 1.5) + this._figL(left, 8, left, base, this._FIG_INK, 1.5);
const pts = [[X(0), Y(0)], ...cum.map((c, i) => [X(i + 1), Y(c)])];
s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${this._S1_ACCENT}" stroke-width="2"/>`;
pts.forEach((p) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${this._S1_ACCENT}"/>`; });
s += this._figT(W - right, base + 33, xName, { size: 11, anchor: 'end' });
const label = `Polygone des fréquences cumulées croissantes. Points : (${a0} ; 0 %), ${cum.map((c, i) => `(${a0 + (i + 1) * h} ; ${c} %)`).join(', ')}.`;
return this._figWrap(W, base + 38, s, label, 360);
},
_figStatBoxes(series, lo, hi) {
const W = 360; const left = 16; const right = 22; const rowH = 58; const ay = 14 + series.length * rowH;
const X = (x) => left + ((x - lo) * (W - left - right)) / (hi - lo);
let s = this._figL(left, ay, W - right + 6, ay, this._FIG_INK, 1.5) + this._figTip(W - right + 8, ay, 0);
for (let x = lo; x <= hi; x += 2) s += this._figL(X(x), ay - 3, X(x), ay + 3) + this._figT(X(x), ay + 17, this._figNum(x), { size: 11 });
series.forEach((se, r) => {
const [min, q1, med, q3, max] = se.v;
const top = 22 + r * rowH; const bot = top + 26; const mid = top + 13;
s += this._figT(left, top - 6, se.name, { size: 11, anchor: 'start', weight: 'bold' });
s += this._figL(X(min), mid, X(q1), mid, this._S1_ACCENT, 1.8) + this._figL(X(q3), mid, X(max), mid, this._S1_ACCENT, 1.8);
s += this._figL(X(min), top + 5, X(min), bot - 5, this._S1_ACCENT, 1.8) + this._figL(X(max), top + 5, X(max), bot - 5, this._S1_ACCENT, 1.8);
s += `<rect x="${X(q1)}" y="${top}" width="${X(q3) - X(q1)}" height="${bot - top}" fill="${this._S1_SOFT}" stroke="${this._S1_ACCENT}" stroke-width="1.8"/>`;
s += this._figL(X(med), top, X(med), bot, this._S1_ACCENT, 2.6);
});
const label = `Diagrammes en boîte. ${series.map((se) => `${se.name} : minimum ${se.v[0]}, Q1 ${se.v[1]}, médiane ${se.v[2]}, Q3 ${se.v[3]}, maximum ${se.v[4]}`).join(' ; ')}.`;
return this._figWrap(W, ay + 24, s, label, 360);
},
_x2S1hist(tier) {
const c = this.randChoice(this._S1CTX);
const a0 = this.randChoice(c.a0);
const h = this.randChoice(c.h);
const k = this.randInt(4, 6);
const step = this.randChoice([2, 5, 10]);
const eff = Array.from({ length: k }, () => step * this.randInt(1, 8));
const N = eff.reduce((s, x) => s + x, 0);
const B = (i) => a0 + h * i;
const cl = (i) => `$[${B(i)} ; ${B(i + 1)}[$`;
const intro = `L'histogramme ci-dessous représente une série statistique regroupée en classes de même amplitude (${c.what}).\n${this._figStatHist(a0, h, eff, step, c.x)}`;
const T = 'Lire un histogramme';
const SK = 'Lire un histogramme à classes de même amplitude';
const ask = this.randChoice(tier === 1 ? ['eff', 'total'] : ['deux', 'freq', 'moy']);
const INT = { instruction: 'Saisir un nombre entier.' };
if (ask === 'eff') {
const i = this.randInt(0, k - 1);
return this.makeExact('2S1', tier, T, SK, `${intro}Quel est l'effectif de la classe ${cl(i)} ?`, String(eff[i]),
'Avec des classes de même amplitude, la hauteur du rectangle d\'une classe donne son effectif, lu sur l\'axe vertical.',
`Repère le rectangle compris entre $${B(i)}$ et $${B(i + 1)}$ sur l'axe horizontal.`,
`Le rectangle de la classe ${cl(i)} a pour hauteur $${eff[i]}$ : l'effectif de cette classe est $${eff[i]}$.`, INT);
}
if (ask === 'total') {
return this.makeExact('2S1', tier, T, SK, `${intro}Quel est l'effectif total de la série ?`, String(N),
'L\'effectif total est la somme des effectifs de toutes les classes, lus sur l\'axe vertical.',
`Il y a $${k}$ classes ; la première a pour effectif $${eff[0]}$.`,
`Effectif total : $${eff.join(' + ')} = ${N}$.`, INT);
}
if (ask === 'deux') {
const i = this.randInt(0, k - 2);
const s = eff[i] + eff[i + 1];
return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs appartiennent à l'intervalle $[${B(i)} ; ${B(i + 2)}[$ ?`, String(s),
'Cet intervalle regroupe deux classes consécutives : on additionne leurs effectifs.',
`La classe ${cl(i)} a pour effectif $${eff[i]}$.`,
`Les classes ${cl(i)} et ${cl(i + 1)} ont pour effectifs $${eff[i]}$ et $${eff[i + 1]}$, soit $${eff[i]} + ${eff[i + 1]} = ${s}$ valeurs.`, INT);
}
if (ask === 'freq') {
const i = this.randInt(0, k - 1);
const g = this.gcd(eff[i], N);
return this.makeExact('2S1', tier, T, SK, `${intro}Quelle est la fréquence de la classe ${cl(i)} (fraction irréductible) ?`, this._xf(eff[i], N),
'La fréquence d\'une classe est son effectif divisé par l\'effectif total.',
`L'effectif total est $${N}$.`,
`L'effectif de la classe est $${eff[i]}$ sur un total de $${N}$ : fréquence $\\dfrac{${eff[i]}}{${N}}${g === 1 ? '' : ` = \\dfrac{${eff[i] / g}}{${N / g}}`}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/20.' });
}
const cen = eff.map((_, i) => B(i) + h / 2);
const S = cen.reduce((s, x, i) => s + x * eff[i], 0);
const m = S / N;
const exact = this.isDecimal(m, 2);
return this.makeExact('2S1', tier, T, SK,
`${intro}En supposant la répartition uniforme dans chaque classe, calculer la moyenne de la série${exact ? '' : ' (arrondir au centième)'}.`,
this._xd(m, 2),
'Remplace chaque classe par son centre, puis calcule une moyenne pondérée par les effectifs lus sur l\'histogramme.',
`Le centre de la première classe est $${this.dec(cen[0])}$ et son effectif $${eff[0]}$.`,
`$${cen.map((x, i) => `${eff[i]} \\times ${this.dec(x)}`).join(' + ')} = ${this.dec(S)}$, donc $\\bar{x} = \\dfrac{${this.dec(S)}}{${N}} ${exact ? '=' : '\\approx'} ${this.dec(m, 2)}$.`,
{ instruction: exact ? 'Saisir la moyenne (entier ou décimal).' : 'Saisir la valeur arrondie au centième, par exemple 12,35.' });
},
_x2S1poly(tier) {
const c = this.randChoice(this._S1CTX);
const a0 = this.randChoice(c.a0);
const h = this.randChoice(c.h);
const k = this.randInt(4, 5);
const cum = [...this.pickDistinct([10, 20, 30, 40, 50, 60, 70, 80, 90], k - 1).sort((u, v) => u - v), 100];
const B = (i) => a0 + h * i;
const ask = this.randChoice(tier === 2 ? ['inf', 'sup', 'entre'] : tier === 3 ? ['effinf', 'classe', 'entre'] : ['med', 'effcl', 'effsup']);
if ((ask === 'classe' || ask === 'med') && cum.includes(50)) return this._x2S1poly(tier);
let med = 0; let mi = 0; let prev = 0;
if (ask === 'med') {
mi = cum.findIndex((x) => x >= 50);
prev = mi ? cum[mi - 1] : 0;
med = B(mi) + (h * (50 - prev)) / (cum[mi] - prev);
if (mi === 0 || !this.isDecimal(med, 2)) return this._x2S1poly(tier);
}
const N = this.randChoice([50, 100, 200, 400, 500, 1000]);
const withN = ['effinf', 'effcl', 'effsup'].includes(ask);
const intro = `Le polygone des fréquences cumulées croissantes ci-dessous représente une série statistique${withN ? ` d'effectif total $${N}$` : ''}, regroupée en classes de même amplitude (${c.what}).\n${this._figStatPoly(a0, h, cum, c.x)}`;
const T = 'Lire un polygone des fréquences cumulées';
const SK = 'Lire et exploiter un polygone des fréquences cumulées croissantes';
const PCT = { instruction: 'Saisir le pourcentage sans le signe %, par exemple 35.' };
const INT = { instruction: 'Saisir un nombre entier.' };
const i = this.randInt(1, k - 1);
const b = B(i);
const v = cum[i - 1];
if (ask === 'inf') {
return this.makeExact('2S1', tier, T, SK, `${intro}Quel pourcentage des valeurs est strictement inférieur à $${b}$ ?`, String(v),
'L\'ordonnée du point d\'abscisse $x$ donne le pourcentage de valeurs strictement inférieures à $x$.',
`Place-toi en $x = ${b}$ sur l'axe horizontal et rejoins le polygone.`,
`Le point du polygone d'abscisse $${b}$ a pour ordonnée $${v}\\,\\%$ : $${v}\\,\\%$ des valeurs sont strictement inférieures à $${b}$.`, PCT);
}
if (ask === 'sup') {
return this.makeExact('2S1', tier, T, SK, `${intro}Quel pourcentage des valeurs est supérieur ou égal à $${b}$ ?`, String(100 - v),
'Le polygone donne le pourcentage de valeurs strictement inférieures à une borne ; le reste des valeurs est supérieur ou égal à cette borne.',
`Lis d'abord l'ordonnée du point d'abscisse $${b}$.`,
`Le point d'abscisse $${b}$ a pour ordonnée $${v}\\,\\%$. Or $100 - ${v} = ${100 - v}$ : $${100 - v}\\,\\%$ des valeurs sont supérieures ou égales à $${b}$.`, PCT);
}
if (ask === 'entre') {
const j = this.randInt(i + 1, k);
const w = cum[j - 1];
return this.makeExact('2S1', tier, T, SK, `${intro}Quel pourcentage des valeurs appartient à l'intervalle $[${b} ; ${B(j)}[$ ?`, String(w - v),
'Le pourcentage de valeurs dans un intervalle est la différence des ordonnées lues à ses deux bornes.',
`Lis l'ordonnée du point d'abscisse $${b}$.`,
`Ordonnées lues : $${v}\\,\\%$ en $${b}$ et $${w}\\,\\%$ en $${B(j)}$. Or $${w} - ${v} = ${w - v}$ : $${w - v}\\,\\%$ des valeurs appartiennent à l'intervalle.`, PCT);
}
if (ask === 'effinf') {
const e = (N * v) / 100;
return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs de la série sont strictement inférieures à $${b}$ ?`, String(e),
'Le polygone donne une fréquence cumulée : l\'effectif s\'obtient en multipliant cette fréquence par l\'effectif total.',
`Lis d'abord l'ordonnée du point d'abscisse $${b}$.`,
`L'ordonnée du point d'abscisse $${b}$ est $${v}\\,\\%$, et $${v}\\,\\%$ de $${N}$ donne $${e}$ valeurs.`, INT);
}
if (ask === 'classe') {
const idx = cum.findIndex((x) => x > 50);
return this.makeExact('2S1', tier, T, SK, `${intro}La classe médiane est $[a ; b[$. Donner $a$.`, String(B(idx)),
'La classe médiane est celle dans laquelle la fréquence cumulée atteint ou dépasse $50\\,\\%$.',
'Cherche sur le polygone le premier point dont l\'ordonnée dépasse $50\\,\\%$.',
`Le premier point d'ordonnée supérieure à $50\\,\\%$ est celui d'abscisse $${B(idx + 1)}$ (ordonnée $${cum[idx]}\\,\\%$) : la classe médiane est $[${B(idx)} ; ${B(idx + 1)}[$, et $a = ${B(idx)}$.`, INT);
}
if (ask === 'med') {
const ptA = `(${B(mi)} ; ${prev}\\,\\%)`;
const ptB = `(${B(mi + 1)} ; ${cum[mi]}\\,\\%)`;
return this.makeExact('2S1', tier, T, SK, `${intro}En supposant la répartition uniforme dans la classe médiane, estimer la médiane de la série par proportionnalité.`, this._xd(med, 2),
'La médiane estimée est l\'abscisse du point du polygone d\'ordonnée $50\\,\\%$ ; entre deux points, le polygone est un segment.',
`Repère les deux points du polygone qui encadrent l'ordonnée $50\\,\\%$ : ici le segment joint $${ptA}$ à $${ptB}$.`,
`Sur ce segment, l'ordonnée passe de $${prev}\\,\\%$ à $${cum[mi]}\\,\\%$ quand l'abscisse passe de $${B(mi)}$ à $${B(mi + 1)}$. Par proportionnalité : $Me \\approx ${B(mi)} + ${h} \\times \\dfrac{50 - ${prev}}{${cum[mi]} - ${prev}} = ${this.dec(med, 2)}$.`,
{ instruction: 'Saisir la médiane (entier ou décimal).' });
}
if (ask === 'effcl') {
const p = this.randInt(0, k - 1);
const low = p ? cum[p - 1] : 0;
const e = (N * (cum[p] - low)) / 100;
return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs appartiennent à la classe $[${B(p)} ; ${B(p + 1)}[$ ?`, String(e),
'La fréquence d\'une classe est la différence des fréquences cumulées lues à ses deux bornes ; on la multiplie ensuite par l\'effectif total.',
`Lis les ordonnées des points d'abscisses $${B(p)}$ et $${B(p + 1)}$.`,
`Ordonnées lues : $${low}\\,\\%$ et $${cum[p]}\\,\\%$. La classe regroupe $${cum[p] - low}\\,\\%$ des valeurs ; $${cum[p] - low}\\,\\%$ de $${N}$ donne $${e}$ valeurs.`, INT);
}
const e = (N * (100 - v)) / 100;
return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs de la série sont supérieures ou égales à $${b}$ ?`, String(e),
'Le polygone donne le pourcentage de valeurs strictement inférieures à une borne : on en déduit le pourcentage complémentaire, puis un effectif.',
`Lis d'abord l'ordonnée du point d'abscisse $${b}$.`,
`L'ordonnée du point d'abscisse $${b}$ est $${v}\\,\\%$. Or $100 - ${v} = ${100 - v}$ : $${100 - v}\\,\\%$ des valeurs sont supérieures ou égales à $${b}$ ; $${100 - v}\\,\\%$ de $${N}$ donne $${e}$ valeurs.`, INT);
},
_x2S1cmp(tier) {
const c = this.randChoice([
{ pop: 'deux classes A et B ont passé le même contrôle, noté sur 20', lab: ['Classe A', 'Classe B'], m: [8, 12], s: [1.5, 5], lo: 0, span: 20 },
{ pop: 'deux machines A et B remplissent des sachets de même masse annoncée, en grammes', lab: ['Machine A', 'Machine B'], m: [245, 255], s: [1.5, 6], lo: 240, span: 24 },
{ pop: 'on relève, en °C, les températures maximales de deux villes A et B sur un même mois', lab: ['Ville A', 'Ville B'], m: [14, 26], s: [1.5, 6], lo: 4, span: 24 },
{ pop: 'on relève, en mètres, les lancers de javelot de deux athlètes A et B', lab: ['Athlète A', 'Athlète B'], m: [40, 60], s: [1.5, 6], lo: 40, span: 24 }
]);
const [A, Bn] = c.lab;
const D = (name) => (/^Athl/.test(name) ? 'l\'' : 'la ') + name.charAt(0).toLowerCase() + name.slice(1);
const T = 'Comparer deux séries';
const SK = 'Comparer deux séries à l\'aide de leurs indicateurs ou de leurs diagrammes en boîte';
const form = this.randChoice(tier === 3 ? ['ind', 'ei', 'box'] : ['ind', 'ei', 'box', 'raw']);
const pick = (v1, v2, smaller, tie) => (v1 === v2 ? tie : (v1 < v2) === smaller ? A : Bn);
const NOCON = 'On ne peut pas conclure sans connaître toutes les valeurs';
if (form === 'ind') {
const m1 = this.randInt(c.m[0] * 10, c.m[1] * 10) / 10;
const m2 = this.randInt(c.m[0] * 10, c.m[1] * 10) / 10;
const s1 = this.randInt(c.s[0] * 10, c.s[1] * 10) / 10;
let s2 = s1;
if (Math.random() >= 0.12) do { s2 = this.randInt(c.s[0] * 10, c.s[1] * 10) / 10; } while (Math.abs(s2 - s1) < 0.3);
const TIE = 'Les deux séries sont aussi homogènes';
const ans = pick(s1, s2, true, TIE);
return this._xa('keep', '2S1', tier, T, SK,
`On compare deux séries : ${c.pop}. On dispose des indicateurs suivants :${this._xtab(['', 'Moyenne', 'Écart type'], [[`**${A}**`, `$${this.dec(m1)}$`, `$${this.dec(s1)}$`], [`**${Bn}**`, `$${this.dec(m2)}$`, `$${this.dec(s2)}$`]])}Quelle série est la plus homogène, c'est-à-dire la moins dispersée autour de sa moyenne ?`,
ans, [A, Bn, TIE, NOCON].filter((x) => x !== ans),
'Pour le couple (moyenne ; écart type), c\'est l\'écart type qui mesure la dispersion autour de la moyenne.',
`L'écart type de ${D(A)} vaut $${this.dec(s1)}$ ; compare-le à celui de l'autre série.`,
`Écarts types : $${this.dec(s1)}$ pour ${D(A)} et $${this.dec(s2)}$ pour ${D(Bn)}. ${ans === TIE ? 'Ils sont égaux : les deux séries sont aussi dispersées autour de leur moyenne.' : `Le plus petit écart type est celui de ${D(ans)} : c'est la série la plus homogène.`} La valeur de la moyenne n'intervient pas dans cette comparaison.`);
}
if (form === 'ei') {
const q1a = this.randInt(c.m[0], c.m[1]);
const wa = this.randInt(2, 8);
const mea = q1a + this.randInt(1, wa - 1);
const q1b = this.randInt(c.m[0], c.m[1]);
let wb = wa;
if (Math.random() >= 0.12) do { wb = this.randInt(2, 8); } while (wb === wa);
const meb = q1b + this.randInt(1, wb - 1);
const TIE = 'Les deux séries ont le même écart interquartile';
const ans = pick(wa, wb, true, TIE);
return this._xa('keep', '2S1', tier, T, SK,
`On compare deux séries : ${c.pop}. On dispose des indicateurs suivants :${this._xtab(['', '$Q_1$', 'Médiane', '$Q_3$'], [[`**${A}**`, `$${q1a}$`, `$${mea}$`, `$${q1a + wa}$`], [`**${Bn}**`, `$${q1b}$`, `$${meb}$`, `$${q1b + wb}$`]])}Quelle série a les valeurs centrales les plus resserrées, c'est-à-dire le plus petit écart interquartile ?`,
ans, [A, Bn, TIE, NOCON].filter((x) => x !== ans),
'L\'écart interquartile $Q_3 - Q_1$ mesure la largeur de l\'intervalle contenant la moitié centrale des valeurs.',
`Pour ${D(A)} : $Q_3 - Q_1 = ${q1a + wa} - ${q1a}$.`,
`Écarts interquartiles : $${q1a + wa} - ${q1a} = ${wa}$ pour ${D(A)} et $${q1b + wb} - ${q1b} = ${wb}$ pour ${D(Bn)}. ${ans === TIE ? 'Ils sont égaux.' : `Le plus petit est celui de ${D(ans)} : ses valeurs centrales sont les plus resserrées.`}`);
}
if (form === 'box') {
const R = (u, v) => this.randInt(u, v);
const mk = () => {
for (;;) {
const a = c.lo + 2 * R(1, 2); const q = a + 2 * R(1, 3); const m = q + 2 * R(1, 3); const r = m + 2 * R(1, 3); const z = r + 2 * R(1, 2);
if (z <= c.lo + c.span) return [a, q, m, r, z];
}
};
const kind = this.randChoice(tier === 3 ? ['med', 'ei', 'etendue'] : ['med', 'ei', 'etendue', 'moy']);
const ind = (v) => (kind === 'med' ? v[2] : kind === 'ei' ? v[3] - v[1] : v[4] - v[0]);
let va = mk();
let vb = mk();
while (kind !== 'moy' && ind(va) === ind(vb) && Math.random() >= 0.12) { va = mk(); vb = mk(); }
const lowM = (v) => (v[0] + v[1] + v[2] + v[3]) / 4;
const upM = (v) => (v[1] + v[2] + v[3] + v[4]) / 4;
while (kind === 'moy' && (upM(va) - lowM(vb) < 1 || upM(vb) - lowM(va) < 1)) { va = mk(); vb = mk(); }
const hi = Math.min(Math.max(va[4], vb[4]) + 2, c.lo + c.span);
const fig = this._figStatBoxes([{ name: A, v: va }, { name: Bn, v: vb }], c.lo, hi);
const TIE = 'La même valeur pour les deux séries';
const UNK = 'On ne peut pas répondre avec ce diagramme';
const Q = {
med: 'Quelle série a la médiane la plus élevée ?',
ei: 'Quelle série a le plus petit écart interquartile ?',
etendue: 'Quelle série a la plus grande étendue ?',
moy: 'Quelle série a la moyenne la plus élevée ?'
}[kind];
const ans = kind === 'moy' ? UNK : pick(ind(va), ind(vb), kind === 'ei', TIE);
const hint1 = {
med: 'La médiane se lit sur le trait intérieur de chaque boîte.',
ei: 'L\'écart interquartile est la largeur de la boîte : $Q_3 - Q_1$.',
etendue: 'L\'étendue est la distance entre les extrémités des moustaches : maximum moins minimum.',
moy: 'Un diagramme en boîte ne représente que cinq valeurs : le minimum, $Q_1$, la médiane, $Q_3$ et le maximum.'
}[kind];
const hint2 = {
med: `Sur le diagramme de ${D(A)}, la médiane vaut $${va[2]}$.`,
ei: `Pour ${D(A)} : $Q_1 = ${va[1]}$ et $Q_3 = ${va[3]}$.`,
etendue: `Pour ${D(A)} : le minimum est $${va[0]}$ et le maximum $${va[4]}$.`,
moy: 'Demande-toi si ces cinq valeurs permettent de calculer la somme de toutes les valeurs de la série.'
}[kind];
const det = (v) => (kind === 'med' ? `$${v[2]}$` : kind === 'ei' ? `$${v[3]} - ${v[1]} = ${v[3] - v[1]}$` : `$${v[4]} - ${v[0]} = ${v[4] - v[0]}$`);
const sol = kind === 'moy'
? 'Le diagramme en boîte donne le minimum, les quartiles, la médiane et le maximum, mais pas toutes les valeurs : on ne peut pas calculer les moyennes, donc on ne peut pas les comparer.'
: `${kind === 'med' ? 'Médianes lues' : kind === 'ei' ? 'Écarts interquartiles lus' : 'Étendues lues'} : ${det(va)} pour ${D(A)} et ${det(vb)} pour ${D(Bn)}. ${ans === TIE ? 'Les deux valeurs sont égales.' : `La réponse est donc : ${D(ans)}.`}`;
return this._xa('keep', '2S1', tier, T, SK,
`On compare deux séries à l'aide de leurs diagrammes en boîte : ${c.pop}.\n${fig}${Q}`,
ans, [A, Bn, TIE, UNK].filter((x) => x !== ans), hint1, hint2, sol);
}
const dev = () => {
for (;;) {
const d = Array.from({ length: 4 }, () => this.randInt(-5, 5));
const last = -d.reduce((s, x) => s + x, 0);
const sq = d.reduce((s, x) => s + x * x, 0) + last * last;
if (Math.abs(last) <= 5 && sq >= 10) return { d: [...d, last], sq };
}
};
const da = dev();
let db;
do { db = dev(); } while (db.sq === da.sq);
const m = this.randInt(8, 14);
const va = da.d.map((x) => m + x);
const vb = db.d.map((x) => m + x);
const sa = Math.sqrt(da.sq / 5);
const sb = Math.sqrt(db.sq / 5);
const TIE = 'Les deux séries ont le même écart type';
const DIF = 'Les moyennes sont différentes : on ne peut pas comparer';
const ans = da.sq < db.sq ? 'Série A' : 'Série B';
return this._xa('keep', '2S1', tier, T, SK,
`On considère les deux séries suivantes :\n\n- série A : ${va.join(' ; ')}\n- série B : ${vb.join(' ; ')}\n\nComparer les moyennes de ces deux séries, puis déterminer la série la plus homogène (celle de plus petit écart type).`,
ans, ['Série A', 'Série B', TIE, DIF].filter((x) => x !== ans),
'Calcule la moyenne de chaque série, puis les carrés des écarts à la moyenne.',
`La moyenne de la série A vaut $${m}$ : calcule aussi celle de la série B.`,
`Les deux séries ont pour moyenne $${m}$. Série A : $V = \\dfrac{${da.sq}}{5} = ${this.dec(da.sq / 5)}$, donc $\\sigma ${Number.isInteger(sa) ? '=' : '\\approx'} ${this.dec(sa, 2)}$. Série B : $V = \\dfrac{${db.sq}}{5} = ${this.dec(db.sq / 5)}$, donc $\\sigma ${Number.isInteger(sb) ? '=' : '\\approx'} ${this.dec(sb, 2)}$. La plus petite dispersion est celle de la série ${ans.slice(-1)} : c'est la plus homogène.`);
},
_x2S1typ() {
const NOM = ['la couleur des yeux', 'le mode de transport utilisé pour venir au lycée', 'le groupe sanguin', 'le sport pratiqué', 'la langue vivante choisie', 'la commune de résidence'];
const ORD = ['la mention obtenue à un examen', 'le niveau de satisfaction (pas satisfait, satisfait, très satisfait)', 'la taille de vêtement (S, M, L, XL)', 'l\'étiquette énergétique d\'un logement (de A à G)', 'la difficulté d\'une piste de ski (verte, bleue, rouge, noire)', 'la ceinture obtenue au judo'];
const QUA = ['le nombre de frères et sœurs', 'la taille en centimètres', 'la masse d\'un colis en kilogrammes', 'le temps de trajet en minutes', 'le nombre de livres lus dans l\'année', 'la température en degrés Celsius'];
const DATA = { nom: { list: NOM, lab: 'qualitative nominale' }, ord: { list: ORD, lab: 'qualitative ordinale' }, qua: { list: QUA, lab: 'quantitative' } };
const [ka, kb] = this.shuffleArray(['nom', 'ord', 'qua']).slice(0, 2);
const A = this.randChoice(DATA[ka].list);
const B = this.randChoice(DATA[kb].list);
const kc = ['nom', 'ord', 'qua'].find((x) => x !== ka && x !== kb);
const opt = (x, y) => `« ${A} » est ${DATA[x].lab} et « ${B} » est ${DATA[y].lab}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const why = {
nom: 'ses modalités sont des catégories sans ordre naturel',
ord: 'ses modalités sont des catégories qui peuvent être rangées naturellement',
qua: 'ses valeurs sont des nombres, sur lesquels les calculs ont un sens'
};
return this._xa('keep', '2S1', 1, 'Nature d\'une variable statistique',
'Distinguer variables quantitatives, qualitatives nominales et qualitatives ordinales',
`On étudie deux variables statistiques : « ${A} » et « ${B} ». Quelle affirmation est exacte ?`,
opt(ka, kb), [opt(kb, ka), opt(ka, kc), opt(kc, kb)],
'Une variable est quantitative si ses valeurs sont des nombres ; sinon elle est qualitative. Une variable qualitative est ordinale si ses modalités se rangent naturellement, nominale sinon.',
`« ${A} » : ${ka === 'qua' ? 'ses valeurs sont des nombres et on peut en calculer une moyenne, donc elle est quantitative' : `ses modalités ne sont pas des nombres, donc elle est qualitative ; ${ka === 'ord' ? 'elles se rangent dans un ordre naturel, donc elle est ordinale' : 'elles ne se rangent pas dans un ordre naturel, donc elle est nominale'}`}. Fais de même pour « ${B} ».`,
`« ${cap(A)} » est une variable ${DATA[ka].lab} : ${why[ka]}. « ${cap(B)} » est une variable ${DATA[kb].lab} : ${why[kb]}.`);
},
_x2S1csv(tier) {
const c = this.randChoice([
{ f: 'eleves.csv', c1: 'genre', c2: 'regime', m1: ['F', 'G'], m2: ['interne', 'externe'] },
{ f: 'sport.csv', c1: 'niveau', c2: 'sport', m1: ['seconde', 'premiere'], m2: ['oui', 'non'] },
{ f: 'enquete.csv', c1: 'transport', c2: 'avis', m1: ['bus', 'velo'], m2: ['bon', 'moyen'] }
]);
const n = this.randInt(6, 9);
const lines = Array.from({ length: n }, () => [this.randChoice(c.m1), this.randChoice(c.m2)]);
const a = this.randChoice(c.m1);
const b = this.randChoice(c.m2);
const nA = lines.filter((l) => l[0] === a).length;
const nAB = lines.filter((l) => l[0] === a && l[1] === b).length;
const file = `\n\`\`\`\n${lines.map((l) => l.join(';')).join('\n')}\n\`\`\`\n`;
const code = (init, inner, fin) => `\n\`\`\`python\n${[...init, `fichier = open("${c.f}", "r")`, 'for ligne in fichier:', `    ${c.c1}, ${c.c2} = ligne.strip().split(";")`, ...inner, 'fichier.close()', ...fin].join('\n')}\n\`\`\`\n`;
const T = 'Tableau croisé depuis un fichier';
const SK = 'Lire un programme qui construit un tableau croisé à partir d\'un fichier de données';
const intro = `Le fichier \`${c.f}\` contient une ligne par individu, avec deux variables séparées par un point-virgule :${file}On exécute le programme suivant :`;
const first = lines[0];
if (tier === 3) {
const kind = this.randInt(0, 2);
const cond = kind === 0
? `${c.c1} == "${a}" and ${c.c2} == "${b}"`
: kind === 1
? `${c.c1} == "${a}" or ${c.c2} == "${b}"`
: `${c.c1} == "${a}" and not (${c.c2} == "${b}")`;
const test = (l) => (kind === 0 ? l[0] === a && l[1] === b : kind === 1 ? l[0] === a || l[1] === b : l[0] === a && l[1] !== b);
const count = lines.filter(test).length;
const prog = code(['n = 0'], [`    if ${cond}:`, '        n = n + 1'], ['print(n)']);
const lab = [`la ligne contient à la fois \`${a}\` et \`${b}\``, `la ligne contient \`${a}\` ou \`${b}\` (ou les deux)`, `la ligne contient \`${a}\` sans contenir \`${b}\``][kind];
const nums = lines.map((l, idx) => (test(l) ? idx + 1 : 0)).filter((x) => x);
return this.makeExact('2S1', tier, T, SK,
`${intro}${prog}Quel nombre ce programme affiche-t-il ?`,
String(count),
'Le programme lit le fichier ligne par ligne et compte les lignes pour lesquelles la condition du `if` est vraie : examine les lignes une à une.',
`Pour la première ligne (\`${first.join(';')}\`), la condition est ${test(first) ? 'vraie : le compteur passe à $1$' : 'fausse : le compteur reste à $0$'}.`,
`La condition est vraie quand ${lab}. ${count ? `Dans le fichier, cela concerne ${count === 1 ? 'la ligne' : 'les lignes'} $${nums.join(' ; ')}$ (numérotée${count === 1 ? '' : 's'} à partir de $1$).` : 'Aucune ligne du fichier ne vérifie la condition.'} Le programme affiche donc $${count}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (nA === 0 || nAB === 0 || nAB === nA) return this._x2S1csv(tier);
const prog = code(['nA = 0', 'nAB = 0'], [`    if ${c.c1} == "${a}":`, '        nA = nA + 1', `        if ${c.c2} == "${b}":`, '            nAB = nAB + 1'], ['print(nAB / nA)']);
return this.makeExact('2S1', tier, T, SK,
`${intro}${prog}Ce programme calcule une fréquence conditionnelle. Donner sa valeur sous forme de fraction irréductible.`,
this._xf(nAB, nA),
'`nA` compte les lignes de la sous-population de référence et `nAB` celles qui vérifient en plus la seconde condition.',
`Repère d'abord dans le fichier les lignes dont la première valeur est \`${a}\` : c'est la valeur finale de \`nA\`.`,
`Parmi les $${nA}$ lignes dont la première valeur est \`${a}\`, $${nAB}$ ${nAB > 1 ? 'ont' : 'a'} pour seconde valeur \`${b}\`. Le programme calcule la fréquence conditionnelle $\\dfrac{${nAB}}{${nA}}${this.gcd(nAB, nA) === 1 ? '' : ` = \\dfrac{${nAB / this.gcd(nAB, nA)}}{${nA / this.gcd(nAB, nA)}}`}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/20.' });
},
_x2S1fc(tier) {
const ctx = this.randChoice([
['élèves', 'pratiquent un sport', 'ne pratiquent pas de sport', 'Seconde', 'Première'],
['salariés', 'télétravaillent', 'ne télétravaillent pas', 'Cadres', 'Non-cadres'],
['spectateurs', 'sont venus en train', 'sont venus autrement', 'Moins de 30 ans', '30 ans et plus']]);
const a = this.randInt(5, 60); const b = this.randInt(5, 60);
const c = this.randInt(5, 60); const d = this.randInt(5, 60);
const N = a + b + c + d;
const rows = [[`**${ctx[3]}**`, `$${a}$`, `$${b}$`, `$${a + b}$`], [`**${ctx[4]}**`, `$${c}$`, `$${d}$`, `$${c + d}$`], ['**Total**', `$${a + c}$`, `$${b + d}$`, `$${N}$`]];
const ask = this.randInt(0, 2);
let q; let num; let den;
if (ask === 0) { q = `la fréquence marginale des ${ctx[0]} qui ${ctx[1]}`; num = a + c; den = N; }
else if (ask === 1) { q = `la fréquence des ${ctx[0]} qui ${ctx[1]} parmi les « ${ctx[3]} »`; num = a; den = a + b; }
else { q = `la fréquence des « ${ctx[4]} » parmi les ${ctx[0]} qui ${ctx[1]}`; num = c; den = a + c; }
return this.makeExact('2S1', tier, ask === 0 ? 'Fréquence marginale' : 'Fréquence conditionnelle',
'Calculer des fréquences marginales et conditionnelles dans un tableau croisé',
`Le tableau croisé suivant répartit des ${ctx[0]} selon deux caractères :${this._xtab(['', ctx[1], ctx[2], 'Total'], rows)}Calculer ${q} (fraction irréductible).`,
this._xf(num, den),
ask === 0 ? 'Une fréquence marginale se calcule sur l\'effectif total, à partir d\'une marge (total de ligne ou de colonne).' : 'Une fréquence conditionnelle se calcule à l\'intérieur d\'une sous-population : son effectif est le dénominateur.',
ask === 0 ? 'Utilise le total de la colonne concernée.' : `Repère d'abord l'effectif de la sous-population de référence.`,
`${ask === 0 ? `Total de la colonne : $${num}$ sur $${den}$` : `Sous-population de référence : $${den}$ individus, dont $${num}$ conviennent`}. Fréquence : $\\dfrac{${num}}{${den}}${this.frac(num, den) === `\\frac{${num}}{${den}}` ? '' : ` = ${this.frac(num, den)}`}$ $\\approx ${this.dec(num / den, 3)}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/20.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S1': { 1: ['_x2S1typ', '_x2S1hist'], 2: ['_x2S1cls', '_x2S1add', '_x2S1hist', '_x2S1poly'], 3: ['_x2S1var', '_x2S1cm', '_x2S1fc', '_x2S1poly', '_x2S1cmp', '_x2S1csv'], 4: ['_x2S1need', '_x2S1var', '_x2S1fc', '_x2S1poly', '_x2S1cmp', '_x2S1csv'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2S1() {
const n = pick([10, 14, 18]), k = Math.ceil(n / 4), forme = rnd(1, 3), s = [rnd(1, 4)];
while (s.length < n) s.push(s[s.length - 1] + rnd(1, 3));
if (forme === 3 && s[k - 1] === k) return this.erreur_2S1();
const donnee = [...s], Q = s[k - 1];
if (forme === 1) { const [x] = donnee.splice(rnd(0, k - 1), 1); donnee.splice(rnd(k, n - 3), 0, x); }
const j = donnee.findIndex((x, i) => i && x < donnee[i - 1]), rang = { t: `$${n} \\div 4 = ${dec(n / 4)}$ : $Q_1$ est la ${k}e valeur.`, c: `${n}/4 \\leqslant ${k}` };
const cas = forme === 1 ? {
lignes: [{ t: 'La série est bien rangée dans l\'ordre croissant.', c: `${donnee[j - 1]} \\leqslant ${donnee[j]}` }, rang, `$Q_1 = ${donnee[k - 1]}$`],
pourquoi: `$${donnee[j]}$ est placé après $${donnee[j - 1]}$ : la série n'est pas rangée. Un rang n'a de sens que dans une série rangée.`, correction: `Série rangée : $${s.join('$ ; $')}$. La ${k}e valeur est $Q_1 = ${Q}$.`,
indice: 'Lis la liste des valeurs, l\'une après l\'autre, avant de compter les rangs.'
} : forme === 2 ? {
lignes: [`$${n} \\div 4 = ${dec(n / 4)}$`, { t: `On garde la partie entière : $Q_1$ est la ${k - 1}e valeur.`, c: `${k - 1} \\geqslant ${n / 4}` }, `$Q_1 = ${s[k - 2]}$`],
pourquoi: `Au moins un quart des valeurs doivent être inférieures ou égales à $Q_1$ : avec $${k - 1}$ valeurs sur $${n}$, on n'y est pas. On prend l'entier **supérieur**, $${k}$.`, correction: `$Q_1$ est la ${k}e valeur : $Q_1 = ${Q}$.`,
indice: `Quel pourcentage de $${n}$ valeurs représentent les $${k - 1}$ premières ?`
} : {
lignes: [{ t: 'La série est bien rangée dans l\'ordre croissant.', c: `${s[0]} \\leqslant ${s[1]}` }, rang, `$Q_1 = ${k}$`],
pourquoi: `$${k}$ est le **rang** de $Q_1$, pas sa valeur : il dit seulement quelle place regarder dans la série.`, correction: `On lit la ${k}e valeur de la série : $Q_1 = ${Q}$.`,
indice: 'Que représente chaque nombre écrit : une place dans la série, ou une valeur ?'
};
return {
type: 'relations', sujet: 'premier quartile', intro: `Voici une série de $${n}$ valeurs : $${donnee.join('$ ; $')}$. ${nom()} cherche le premier quartile $Q_1$.`, fausse: forme, v: { Q_1: Q }, ...cas,
demande: 'Combien vaut $Q_1$ ?', reponse: Q, cible: 'Q_1', indice2: 'Relis la définition : « au moins $25\\,\\%$ des valeurs ».'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill, f) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.4"/>`;
const axeEffectifs = (max, pas, largeur) => {
const u = 22, bas = 20 + max / pas * u, Y = (v) => bas - v / pas * u;
let body = '';
for (let v = 0; v <= max; v += pas) body += L(40, Y(v), largeur, Y(v), { c: v ? SOFT : INK, w: v ? 0.7 : 1.8 }) + T(34, Y(v) + 4.5, String(v), { a: 'end', s: 12.5, w: 500 });
return { Y, bas, body: body + L(40, 12, 40, bas, { w: 1.8 }) };
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_2S1(tier) {
const THEMES = [
{ q: 'On a demandé à des élèves leur moyen de transport principal', v: ['Bus', 'Vélo', 'Marche', 'Voiture'], u: 'élèves', de: 'd\'élèves', qui: 'qui ont répondu' },
{ q: 'On a demandé à des lycéens leur sport préféré', v: ['Football', 'Natation', 'Tennis', 'Danse'], u: 'lycéens', de: 'de lycéens', qui: 'qui ont répondu' },
{ q: 'On a relevé le genre des films empruntés dans une médiathèque', v: ['Comédie', 'Policier', 'Animation', 'Aventure'], u: 'films', de: 'de films', qui: 'du genre' },
{ q: 'On a relevé les desserts choisis dans un restaurant scolaire', v: ['Fruit', 'Yaourt', 'Gâteau', 'Glace'], u: 'desserts', de: 'de desserts', qui: 'de la catégorie' }
];
const de = (t, i) => `${t.de} ${t.qui} « ${t.v[i]} »`, des = (t, i) => `des ${t.u} ${t.qui} « ${t.v[i]} »`;
const parts = () => { let p; do { p = [rnd(2, 9), rnd(2, 8), rnd(2, 7)]; p.push(20 - total(p)); } while (p[3] < 2 || p[3] > 9 || new Set(p).size < 4); return p.map((x) => 5 * x); };
const barres = (noms, val, pas, axe) => {
const w = 64 * noms.length + 56, A = axeEffectifs(Math.max(...val) + pas, pas, w - 6);
return svg(w, A.bas + (axe ? 40 : 24), `Diagramme en barres${axe ? `, en abscisse : ${axe.toLowerCase()}` : ''}. Axe des effectifs gradué de ${pas} en ${pas}. Effectifs : ${noms.map((n, i) => `${n} : ${val[i]}`).join(' ; ')}.`,
A.body + noms.map((n, i) => rect(56 + 64 * i, A.Y(val[i]), 38, A.bas - A.Y(val[i]), BLUE, 0.35) + T(75 + 64 * i, A.bas + 16, n, { s: 12.5 })).join('') + (axe ? T(w / 2 + 16, A.bas + 34, axe, { s: 12, w: 500 }) : ''));
};
const disque = (noms, deg, demi) => {
const r = 95, cx = 180, cy = 118, P = (t, k) => [cx + k * r * Math.sin(t * Math.PI / 180), cy - k * r * Math.cos(t * Math.PI / 180)];
let a = demi ? -90 : 0;
const body = noms.map((n, i) => {
const b = a + deg[i], [x1, y1] = P(a, 1), [x2, y2] = P(b, 1), [tx, ty] = P((a + b) / 2, 0.72), [nx, ny] = P((a + b) / 2, 1.1);
a = b;
return `<path d="M ${cx} ${cy} L ${R(x1)} ${R(y1)} A ${r} ${r} 0 0 1 ${R(x2)} ${R(y2)} Z" fill="${[BLUE, RED, SOFT, BLUE][i]}" fill-opacity="${[0.32, 0.24, 0.2, 0.08][i]}" stroke="${INK}" stroke-width="1.6"/>`
+ T(tx, ty + 4, `${deg[i]}°`, { s: 12.5, w: 500 }) + T(nx, ny + 4, n, { s: 13, a: nx > cx + 12 ? 'start' : nx < cx - 12 ? 'end' : 'middle' });
}).join('');
return svg(360, demi ? 128 : 236, `Diagramme ${demi ? 'semi-circulaire' : 'circulaire'}. Angles des secteurs : ${noms.map((n, i) => `${n} : ${deg[i]}°`).join(' ; ')}.`, body);
};
const enBarres = (question) => {
const t = pick(THEMES), N = pick(question === 'total' ? [20, 40, 100, 200] : [20, 40, 200]), p = parts(), val = p.map((x) => x * N / 100), i = rnd(0, 3);
const intro = `${t.q}. Voici les résultats :${barres(t.v, val, N / 20)}`;
if (question === 'total') return exo({
title: 'Lire un diagramme en barres', skill: 'Lire des effectifs sur un diagramme en barres', statement: `${intro}Quel est l'effectif total de cette série ?`, answer: String(N),
hint1: 'Repère d\'abord la graduation de l\'axe vertical : que vaut un intervalle entre deux lignes ?', hint2: 'L\'effectif total est la somme des hauteurs de toutes les barres.',
solution: `Une graduation vaut $${N / 20}$. On lit les effectifs : ${t.v.map((v, k) => `$${val[k]}$ (${v})`).join(' ; ')}.\n\nL'effectif total est $${val.join(' + ')} = ${N}$.`
});
return exo({
title: 'Fréquence lue sur un diagramme en barres', skill: 'Calculer une fréquence à partir d\'un diagramme en barres', statement: `${intro}Quelle est la fréquence ${des(t, i)}, en pourcentage ?`, answer: String(p[i]), acceptedAnswers: [`${p[i]} %`],
hint1: 'Une fréquence compare un effectif à l\'effectif total : lis toutes les barres.', hint2: 'Divise l\'effectif de la catégorie par l\'effectif total, puis écris le résultat en pourcentage.',
solution: `L'effectif total est $${val.join(' + ')} = ${N}$ et l'effectif de la catégorie « ${t.v[i]} » est $${val[i]}$.\n\nLa fréquence est $${fr(val[i], N)} = ${nb(p[i] / 100)}$, soit $${p[i]}\\,\\%$.`
});
};
const NUM = ['Nombre de frères et sœurs', 'Nombre de livres lus', 'Nombre de buts marqués', 'Nombre de sorties au cinéma'], VAL = ['0', '1', '2', '3', '4'];
const moyenne = () => {
const axe = pick(NUM), N = 20;
let e; do { e = [rnd(1, 7), rnd(2, 8), rnd(2, 8), rnd(1, 6)]; e.push(N - total(e)); } while (e[4] < 1 || e[4] > 6);
const S = total(e.map((v, i) => v * i));
return exo({
title: 'Moyenne lue sur un diagramme en barres', skill: 'Calculer une moyenne pondérée à partir d\'un graphique',
statement: `Le diagramme en barres ci-dessous représente une série statistique.${barres(VAL, e, 1, axe)}Calculer la moyenne de cette série.\n\n*Donner un nombre décimal.*`, answer: txt(S / N),
hint1: 'La hauteur d\'une barre est l\'effectif, c\'est-à-dire le nombre de fois où la valeur apparaît.', hint2: 'Multiplie chaque valeur par son effectif, additionne, puis divise par l\'effectif total.',
solution: `On multiplie chaque effectif par la valeur correspondante : $${e.map((v, i) => `${v} \\times ${i}`).join(' + ')} = ${S}$.\n\nL'effectif total est $${e.join(' + ')} = ${N}$. La moyenne est $${fr(S, N)} = ${nb(S / N)}$.`
});
};
const mediane = () => {
const axe = pick(NUM);
const but = pick([0, 1, 1, 1, 2, 2, 3, 3, 3, 4]); let e, N, s; do { e = VAL.map(() => rnd(1, but % 4 ? 8 : 4)); if (but % 4 === 0) e[but] = rnd(7, 9); N = total(e); s = 0; } while (N % 2 === 0 || (but % 4 && Math.max(...e) === e[but]) || e.findIndex((x) => (s += x) >= (N + 1) / 2) !== but);
const r = (N + 1) / 2, cum = e.map((v, i) => total(e.slice(0, i + 1))), m = cum.findIndex((c) => c >= r);
return exo({
title: 'Médiane lue sur un diagramme en barres', skill: 'Déterminer une médiane à partir d\'un graphique',
statement: `Le diagramme en barres ci-dessous représente une série statistique.${barres(VAL, e, 1, axe)}Quelle est la médiane de cette série ?`, answer: String(m),
hint1: 'La médiane partage la série rangée en deux moitiés. Combien y a-t-il de valeurs en tout ?', hint2: 'Additionne les effectifs de gauche à droite jusqu\'à dépasser la moitié de l\'effectif total.',
solution: `L'effectif total est $${e.join(' + ')} = ${N}$, un nombre impair. La médiane est la valeur du milieu de la série rangée, c'est-à-dire celle de rang $${r}$.\n\nEffectifs cumulés croissants : ${ligne(cum)}. La valeur de rang $${r}$ est $${m}$ : c'est la médiane.`
});
};
const secteur = (demi) => {
const t = pick(THEMES), p = parts(), tour = demi ? 180 : 360, angles = p.map((x) => x * tour / 100), i = rnd(0, 3);
return exo({
title: demi ? 'Lire un diagramme semi-circulaire' : 'Lire un diagramme circulaire', skill: 'Passer d\'un angle à un pourcentage',
statement: `${t.q}. Voici les résultats :${disque(t.v, angles, demi)}Quel est le pourcentage ${de(t, i)} ?`, answer: String(p[i]), acceptedAnswers: [`${p[i]} %`],
hint1: `Les angles sont proportionnels aux effectifs. Quel angle représente $100\\,\\%$ dans ce diagramme ${demi ? 'semi-circulaire' : 'circulaire'} ?`, hint2: 'Divise l\'angle du secteur par l\'angle du diagramme entier.',
solution: `Le diagramme entier mesure $${tour}^\\circ$ et représente $100\\,\\%$. Le secteur « ${t.v[i]} » mesure $${angles[i]}^\\circ$.\n\n$${fr(angles[i], tour)} = ${nb(p[i] / 100)}$ : le pourcentage est $${p[i]}\\,\\%$.`
});
};
const effectif = () => {
const t = pick(THEMES), p = parts(), angles = p.map((x) => x * 18 / 5), N = 20 * rnd(2, 15), i = rnd(0, 3);
return exo({
title: 'Effectif lu sur un diagramme circulaire', skill: 'Passer d\'un angle à un effectif',
statement: `${t.q}. Il y a $${N}$ ${t.u} au total.${disque(t.v, angles)}Quel est le nombre ${de(t, i)} ?`, answer: String(p[i] * N / 100),
hint1: 'Les angles sont proportionnels aux effectifs : le disque entier représente l\'effectif total.', hint2: 'Quelle fraction du disque le secteur occupe-t-il ? Prends la même fraction de l\'effectif total.',
solution: `Le secteur « ${t.v[i]} » mesure $${angles[i]}^\\circ$ et le disque entier $360^\\circ$. Le secteur représente $${fr(angles[i], 360)} = ${nb(p[i] / 100)}$ de l'effectif total.\n\n$${nb(p[i] / 100)} \\times ${N} = ${p[i] * N / 100}$ : l'effectif cherché est $${p[i] * N / 100}$.`
});
};
const deuxSecteurs = () => {
const t = pick(THEMES), p = parts(), angles = p.map((x) => x * 18 / 5), N = 20 * rnd(2, 15), i = rnd(0, 3), j = rnd(0, 3, [i]), e = p.map((x) => x * N / 100);
return exo({
title: 'Effectif lu sur un diagramme circulaire', skill: 'Utiliser la proportionnalité entre angles et effectifs',
statement: `${t.q}. Voici les résultats :${disque(t.v, angles)}Le nombre ${de(t, i)} est $${e[i]}$. Quel est le nombre ${de(t, j)} ?`, answer: String(e[j]),
hint1: 'L\'effectif total n\'est pas donné, mais les angles sont proportionnels aux effectifs.', hint2: `Un angle de $${angles[i]}^\\circ$ correspond à $${e[i]}$ ${t.u}. Fais un tableau de proportionnalité.`,
solution: `Les effectifs sont proportionnels aux angles : $${angles[i]}^\\circ$ correspondent à $${e[i]}$ ${t.u}, et l'on cherche l'effectif qui correspond à $${angles[j]}^\\circ$.\n\n$${fr(`${e[i]} \\times ${angles[j]}`, angles[i])} = ${e[j]}$ : l'effectif cherché est $${e[j]}$.`
});
};
return tire(tier, { 1: [() => enBarres('total'), () => secteur(false)], 2: [() => enBarres('frequence'), effectif, () => secteur(true)], 3: [moyenne, mediane], 4: [deuxSecteurs] });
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
const nb = G.atelier.nb;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const exo = (q) => G.atelier.exo(Object.assign(q, { fautes: uniq(q.fautes) }));
const som = (l) => l.reduce((s, x) => s + x, 0), tri = (l) => [...l].sort((a, b) => a - b), cumul = (l) => { let s = 0; return l.map((x) => (s += x)); };
const moy = (l) => som(l) / l.length, prod = (v, e) => som(v.map((x, i) => x * e[i]));
const med = (l) => { const s = tri(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const ar = (x, k = 2) => Math.round((x + 1e-9) * 10 ** k) / 10 ** k, juste = (x, k = 2) => Math.abs(x - ar(x, k)) < 1e-9;
const A = (...l) => [...new Set(l.flatMap((x) => [rep(ar(x)), rep(ar(x, 1))]))];
const uniq = (l) => { const vu = new Set(); return l.map((f) => ({ a: [].concat(f.a).filter((x) => !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a.length); };
const cl = (a, b) => `$[${nb(a)} ; ${nb(b)}[$`;
const boite = (v, c) => {
const n = 12, u = 24, X = (x) => (x - c.lo) / c.pas * u; let s = L(X(v[0]), 28, X(v[1]), 28, { c: C.bleu }) + L(X(v[3]), 28, X(v[4]), 28, { c: C.bleu }) + L(X(v[0]), 18, X(v[0]), 38, { c: C.bleu }) + L(X(v[4]), 18, X(v[4]), 38, { c: C.bleu });
s += rect(X(v[1]), 10, X(v[3]) - X(v[1]), 36, { fond: C.bleu, f: 0.18, c: C.bleu }) + L(X(v[2]), 10, X(v[2]), 46, { c: C.rouge, w: 3 }) + L(-4, 64, n * u + 6, 64);
for (let i = 0; i <= n; i++) s += L(i * u, 60, i * u, 68, { w: 1.6 }) + T(i * u, 84, c.lo + i * c.pas, { t: 12 });
return fig(`Boîte à moustaches, axe : ${c.axe}. Minimum ${v[0]} ; premier quartile ${v[1]} ; médiane ${v[2]} ; troisième quartile ${v[3]} ; maximum ${v[4]}.`, s + T(n * u / 2, 106, c.axe, { t: 13, c: C.gris }));
};
const BOITES = [
{ q: 'les durées d\'attente de clients à un guichet', n: 'durées', axe: 'Durée (en min)', u: 'en minutes', s: 'min', lo: 0, pas: 2 },
{ q: 'les distances parcourues chaque jour par un livreur', n: 'distances', axe: 'Distance (en km)', u: 'en kilomètres', s: 'km', lo: 20, pas: 10 },
{ q: 'les masses des colis d\'une tournée', n: 'masses', axe: 'Masse (en kg)', u: 'en kilogrammes', s: 'kg', lo: 0, pas: 1 },
{ q: 'les températures relevées à midi en avril', n: 'températures', axe: 'Température (en °C)', u: 'en degrés Celsius', s: '°C', lo: 4, pas: 2 }];
const cinq = (c) => cherche(() => tri(tire(Array.from({ length: 12 }, (_, i) => c.lo + c.pas * (i + 1)), 5)), (v) => { const [a, q, m, r, z] = v, e = r - q, E = z - a; return E >= 7 * c.pas && e >= 3 * c.pas && e < 8 * c.pas && 2 * m !== a + z && 2 * m !== q + r && E !== q + r && ![e, E, q + r].some((x) => v.includes(x)); });
const histo = (a0, h, eff, pas, axe) => {
const w = 260 / eff.length, haut = Math.ceil(Math.max(...eff) / pas) * pas, u = 130 / haut; let s = '';
for (let y = 0; y <= haut; y += pas) s += L(0, -y * u, 260, -y * u, { c: C.gris, w: y ? 0.6 : 2 }) + T(-7, 4 - y * u, y, { t: 12, a: 'end' });
s += eff.map((e, i) => rect(i * w, -e * u, w, e * u, { fond: C.bleu, f: 0.25, c: C.bleu, w: 1.8 }) + T(i * w + w / 2, -e * u - 5, e, { t: 12, g: 700, h: 1 })).join('') + eff.concat(0).map((_, i) => T(i * w, 18, a0 + i * h, { t: 12 })).join('');
return fig(`Histogramme. ${eff.map((e, i) => `Classe [${a0 + i * h} ; ${a0 + (i + 1) * h}[ : effectif ${e}`).join(', ')}.`, s + T(-24, -154, 'Effectif', { t: 12, a: 'start', c: C.gris }) + T(130, 38, axe, { t: 12, c: C.gris }));
};
const CLASSES = [
{ q: 'les durées d\'appels à un standard', axe: 'Durée (en min)', u: 'en minutes', s: 'min', a0: 0, h: [2, 4, 5] },
{ q: 'les âges des visiteurs d\'une exposition', axe: 'Âge (en ans)', u: 'en années', s: 'ans', a0: 10, h: [10] },
{ q: 'les distances domicile-travail de salariés', axe: 'Distance (en km)', u: 'en kilomètres', s: 'km', a0: 0, h: [5, 10] },
{ q: 'les masses de colis', axe: 'Masse (en kg)', u: 'en kilogrammes', s: 'kg', a0: 0, h: [2, 4] }];
const DISCRET = [
{ q: 'On a demandé à des élèves combien de livres ils ont lus pendant les vacances.', h: 'Livres lus', v: [0, 1, 2, 3, 4, 5] },
{ q: 'On a relevé le nombre de buts marqués à chaque match par une équipe.', h: 'Buts', v: [0, 1, 2, 3, 4, 5] },
{ q: 'À un péage, on a compté les personnes présentes dans chaque voiture.', h: 'Personnes', v: [1, 2, 3, 4, 5] },
{ q: 'On a demandé à des familles combien d\'animaux vivent chez elles.', h: 'Animaux', v: [0, 1, 2, 3, 4] }];
const CROISES = [
{ n: 'élèves', q: 'le repas de midi d\'élèves', l: ['Seconde', 'Première'], c: ['Cantine', 'Ailleurs'], L: ['élèves de Seconde', 'élèves de Première'], K: ['élèves qui mangent à la cantine', 'élèves qui mangent ailleurs'], lv: ['sont en Seconde', 'sont en Première'], cv: ['mangent à la cantine', 'mangent ailleurs'], t: [[60, 90], [40, 70]] },
{ n: 'visiteurs', q: 'les visiteurs d\'un musée', l: ['Adultes', 'Enfants'], c: ['Audioguide', 'Sans'], L: ['adultes', 'enfants'], K: ['visiteurs qui ont pris l\'audioguide', 'visiteurs sans audioguide'], lv: ['sont des adultes', 'sont des enfants'], cv: ['ont pris l\'audioguide', 'n\'ont pas pris l\'audioguide'], t: [[30, 60], [40, 80]] },
{ n: 'clients', q: 'le mode de paiement des clients d\'une boulangerie', l: ['Matin', 'Après-midi'], c: ['Carte', 'Espèces'], L: ['clients du matin', 'clients de l\'après-midi'], K: ['clients qui paient par carte', 'clients qui paient en espèces'], lv: ['viennent le matin', 'viennent l\'après-midi'], cv: ['paient par carte', 'paient en espèces'], t: [[30, 70], [40, 85]] },
{ n: 'abonnés', q: 'le format des livres empruntés par les abonnés d\'une médiathèque', l: ['Moins de 25 ans', '25 ans ou plus'], c: ['Numérique', 'Papier'], L: ['abonnés de moins de 25 ans', 'abonnés de 25 ans ou plus'], K: ['abonnés qui lisent en numérique', 'abonnés qui lisent sur papier'], lv: ['ont moins de 25 ans', 'ont 25 ans ou plus'], cv: ['lisent en numérique', 'lisent sur papier'], t: [[20, 60], [10, 40]] }];
const effectifs = (K, plus = () => true) => cherche(() => [0, 1].map((i) => { const n = rnd(45, 160), a = Math.round(n * rnd(...K.t[i]) / 100); return [a, n - a]; }),
(e) => new Set([...e.flat(), ...e.map(som), e[0][0] + e[1][0], e[0][1] + e[1][1]]).size === 8 && plus(e));
const totaux = (e) => ({ l: e.map(som), c: [e[0][0] + e[1][0], e[0][1] + e[1][1]], n: som(e.flat()) });
const croise = (K, e) => { const t = totaux(e), d = (x) => `$${x}$`; return tableau([['', ...K.c, 'Total'], ...e.map((x, i) => [`**${K.l[i]}**`, ...x.map(d), d(t.l[i])]), ['**Total**', ...t.c.map(d), d(t.n)]]); };
const SERIES = [[2, '-4 -3 0 0 0 0 1 1 2 3'], [2, '-3 -2 -1 -1 -1 -1 1 2 3 3'], [2, '-5 -1 -1 -1 1 1 1 1 2 2'], [3, '-5 -3 -3 0 0 0 1 1 3 6'], [3, '-6 -4 -2 0 0 1 2 2 3 4'], [3, '-5 -4 -2 -1 -1 1 1 3 4 4'], [3, '-7 -3 -2 0 1 1 2 2 3 3'], [3, '-4 -4 -3 -2 0 0 2 3 4 4'], [4, '-5 -5 -4 -3 -1 0 3 5 5 5'], [4, '-9 -4 -2 -1 0 2 2 3 4 5'], [4, '-6 -5 -4 -1 -1 0 2 4 5 6'], [4, '-8 -4 -2 -1 -1 0 2 3 5 6']];
const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const lignes = (q) => q.statement.split('\n').filter((l) => /^\s*\|.*\d/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
const val = (s) => Number(String(s).replace(/\\,|[$\s]/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const classes = (q) => {
const f = [...lab(q).matchAll(/\[(\d+) ; (\d+)\[ : effectif (\d+)/g)].map((m) => m.slice(1).map(Number)); if (f.length) return f;
const b = [...q.statement.matchAll(/\$\[(\d+) ; (\d+)\[\$/g)].map((m) => [+m[1], +m[2]]), l = lignes(q);
return l.length > 1 && l[0].length > 2 ? b.map((x, i) => [...x, val(l[l.length - 1][i + 1])]) : b.map((x, i) => [...x, val(l[i][1])]);
};
const SOMME = 'C\'est la somme. Pour une moyenne, il reste à la partager : par quel nombre faut-il diviser ?';
const DEUX = 'Tu as fait la moyenne des deux moyennes. Les deux groupes n\'ont pas le même effectif : le plus nombreux doit peser davantage.';
const pond = (v, e, quoi = 'effectifs') => {
const S = prod(v, e), n = som(e);
return [[moy(v), `Tu as fait la moyenne sans tenir compte des ${quoi}. Multiplie d'abord chaque valeur par le sien.`], [S, `C'est la somme des produits. Il reste à diviser par la somme des ${quoi}.`],
[S / v.length, `Tu as divisé par le nombre de valeurs différentes. On divise par la somme des ${quoi}.`], [S / (n + 1), `Vérifie la somme des ${quoi} : c'est elle, et elle seule, qui va au dénominateur.`], [som(v) / n, `As-tu oublié de multiplier par les ${quoi} avant d'additionner ?`]];
};
const enClasses = (K) => {
const e = K.map((k) => k[2]), n = som(e), f = (g) => prod(K.map(g), e) / n;
return [[f((k) => k[0]), 'As-tu utilisé la première borne de chaque classe ? On représente une classe par son centre.'], [f((k) => k[1]), 'As-tu utilisé la dernière borne de chaque classe ? On représente une classe par son centre.'], ...pond(K.map((k) => (k[0] + k[1]) / 2), e)];
};
const mediane = (a) => {
const r = tri(a), n = a.length, h = Math.floor(n / 2), M = 'C\'est l\'une des deux valeurs du milieu. Quand l\'effectif est pair, il faut tenir compte des deux.';
return [[n % 2 ? a[h] : (a[h - 1] + a[h]) / 2, 'C\'est le milieu de la liste telle qu\'elle est donnée. Il faut d\'abord ranger les valeurs dans l\'ordre croissant.'], [moy(a), 'C\'est ce que donne le calcul de la moyenne. La médiane est au milieu de la série rangée.'],
...(n % 2 ? [[(r[h] + r[h + 1]) / 2, 'As-tu pris deux valeurs ? Quand l\'effectif est impair, il y en a une seule au milieu de la série rangée.'], [[r[h + 1], r[h - 1]], 'Tu es à un rang près. Compte les valeurs placées avant la tienne, puis après : y en a-t-il autant ?']] : [[[r[h - 1], r[h]], M]]),
[(r[0] + r[n - 1]) / 2, 'C\'est le milieu entre la plus petite et la plus grande valeur. La médiane dépend des rangs de toutes les valeurs.'], [[(n + 1) / 2, n / 2], 'As-tu donné un rang ? Cherche la valeur qui occupe cette place dans la série rangée.']];
};
const quartiles = (a, quoi) => {
const r = tri(a), n = a.length, i = Math.ceil(n / 4), j = Math.ceil(3 * n / 4), q = r[i - 1], t = r[j - 1], R = (k, x) => [[r[k - 2], r[k]], `Tu es à un rang près. Le rang de $Q_${x}$ est le plus petit entier supérieur ou égal ${x === 1 ? 'au quart' : 'aux trois quarts'} de l'effectif.`];
const brut = quoi === 'Q_1' ? a[i - 1] : quoi === 'Q_3' ? a[j - 1] : Math.abs(a[j - 1] - a[i - 1]), M = [brut, 'As-tu rangé la série dans l\'ordre croissant avant de compter les rangs ?'], D = [med(a), 'C\'est la médiane. Elle partage la série en deux moitiés, les quartiles la partagent en quatre.'];
if (quoi === 'Q_1') return [[t, 'C\'est le troisième quartile. On demande le premier : au moins un quart des valeurs lui sont inférieures ou égales.'], D, [[(r[Math.floor(n / 4) - 1] + r[Math.floor(n / 4)]) / 2], 'As-tu fait une moyenne de deux valeurs ? Au lycée, un quartile est toujours une valeur de la série.'], R(i, 1), M];
if (quoi === 'Q_3') return [[q, 'C\'est le premier quartile. On demande le troisième : au moins trois quarts des valeurs lui sont inférieures ou égales.'], D, [[(r[Math.floor(3 * n / 4) - 1] + r[Math.floor(3 * n / 4)]) / 2], 'As-tu fait une moyenne de deux valeurs ? Au lycée, un quartile est toujours une valeur de la série.'], R(j, 3), M];
return [[r[n - 1] - r[0], 'C\'est l\'étendue, l\'écart entre les valeurs extrêmes. On demande l\'écart entre les deux quartiles.'], [q + t, 'Tu as additionné les deux quartiles. Un écart est une différence.'], [q, 'C\'est le premier quartile seul. On demande l\'écart entre les deux quartiles.'], [t, 'C\'est le troisième quartile seul. On demande l\'écart entre les deux quartiles.'], [[r[j] - q, r[j - 2] - r[i], t - r[i], t - r[i - 2], r[j - 2] - q], 'L\'un des deux quartiles est à un rang près. Un rang s\'arrondit à l\'entier supérieur.'], M];
};
const ecart = (a, variance) => {
const m = moy(a), n = a.length, V = moy(a.map((x) => (x - m) ** 2)), E = moy(a.map((x) => Math.abs(x - m))), B = [n * V, 'C\'est la somme des carrés des écarts. La variance est leur moyenne : il reste à diviser.'];
const com = [[E, 'As-tu oublié les carrés ? On élève chaque écart à la moyenne au carré avant de calculer leur moyenne.'], [m, 'C\'est la moyenne de la série. Il reste à calculer les écarts entre chaque valeur et cette moyenne.'], [Math.max(...a) - Math.min(...a), 'C\'est l\'étendue. Elle dépend seulement des deux valeurs extrêmes.']];
return variance ? [[Math.sqrt(V), 'C\'est l\'écart type. La variance se lit une étape avant, sans la racine carrée.'], B, [n * V / (n - 1), 'Tu as divisé par un de moins que l\'effectif. Ici, on divise par l\'effectif total.'], [moy(a.map((x) => x * x)), 'C\'est la moyenne des carrés des valeurs. On prend les carrés des écarts à la moyenne.'], ...com]
: [[V, 'C\'est la variance. Il reste à prendre sa racine carrée pour obtenir l\'écart type.'], B, [Math.sqrt(n * V / (n - 1)), 'Tu as divisé par un de moins que l\'effectif. Sur la calculatrice, choisis $\\sigma$ et non $s$.'], [Math.sqrt(n * V), 'Tu as pris la racine de la somme des carrés. Il faut d\'abord diviser cette somme par l\'effectif.'], ...com];
};
const serie = (s) => s.split(' : ')[1].split('.')[0].split(';').map((x) => parseFloat(x));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2S1(q, o) {
const t = q.title, s = sansFig(q), N = o.nombres(s), qc = !!q.options;
const V = (l, reste) => {
const vus = new Set(), M = l.map(([v, m]) => [[].concat(v).filter((x) => Number.isFinite(x) && !vus.has(ar(x)) && vus.add(ar(x))), m]).filter(([v]) => v.length);
if (!qc) return M.map(([v, m]) => ({ a: A(...v), m }));
return q.options.filter((x) => x !== q.options[q.correctIndex]).map((x) => { const y = o.nombres(x.replace(/^.*(?:=|\\approx)/, '')).pop(), hit = M.find(([v]) => v.some((z) => Math.abs(z - y) < 0.0051)); return { a: x, m: hit ? hit[1] : reste }; }).filter((f) => f.m);
};
const F = (l) => uniq(l.filter(([, d]) => d > 0).map(([n, d, m]) => ({ a: [o.fraction(n, d), rep(ar(n / d))], m })));
if (/^Trouver l'erreur/.test(t)) return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais ce que dit cette ligne. Est-elle juste ? Ou l\'erreur vient-elle d\'une ligne placée avant ?' }];
if (/^Corriger l'erreur/.test(t)) {
const l = tri(o.nombres(s.split('valeurs')[1].split('.')[0])), fin = o.nombres(s.split(/\*\*Ligne 3\*\* :/).pop().split('\n')[0].replace(/^.*(?:=|est)/, ''))[0], n = l.length;
return [{ a: String(fin), m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie les lignes l\'une après l\'autre.' }, { a: String(Math.ceil(n / 4)), m: 'As-tu donné un rang ? Cherche la valeur qui occupe cette place dans la série.' }, { a: rep(med(l)), m: 'C\'est la médiane. Le premier quartile se trouve au quart de la série, pas à la moitié.' }, { a: String(l[Math.ceil(3 * n / 4) - 1]), m: 'C\'est le troisième quartile. On demande le premier.' }].filter((f) => f.a !== String(q.answer));
}
const pc = 'Tu as traité l\'angle comme un pourcentage. Quel est l\'angle du diagramme entier ?', cites = [...s.matchAll(/« ([^»]+) »/g)].map((m) => m[1].trim());
const parts = [...lab(q).split(/secteurs : |Effectifs : /).pop().matchAll(/([^:;]+) : (\d+)/g)].map((m) => [m[1].trim(), +m[2]]), part = (nom) => (parts.find((x) => x[0] === nom) || [0, NaN])[1];
switch (t) {
case 'Moyenne d\'une série': {
const a = serie(s), S = som(a), n = a.length, z = a[n - 1], r = tri(a);
return V([[S, SOMME], [S / (n - 1), 'Tu as divisé par un de moins que l\'effectif. Recompte les valeurs de la série.'], [S - z + z / n, 'Seule la dernière valeur a été divisée. Sur la calculatrice, écris la somme entre parenthèses.'], [med(a), 'C\'est la médiane, le milieu de la série rangée. Pour la moyenne, additionne toutes les valeurs.'], [(r[0] + r[n - 1]) / 2, 'C\'est le milieu entre la plus petite et la plus grande valeur. Toutes les valeurs comptent dans la moyenne.']], 'La somme est à revoir : additionne de nouveau toutes les valeurs, sans en oublier ni en ajouter.');
}
case 'Moyenne pondérée': {
const c = [...s.matchAll(/(\d+) \(coef (\d+)\)/g)], l = c.length ? c : [...s.split('effectif) :')[1].matchAll(/(\d+) : (\d+)/g)];
return V(pond(l.map((m) => +m[1]), l.map((m) => +m[2]), c.length ? 'coefficients' : 'effectifs'), 'Reprends la somme des produits, puis celle des coefficients : l\'une des deux est à revoir.');
}
case 'Nature d\'une variable statistique': {
const lu = (x) => [...x.matchAll(/est (quantitative|qualitative ordinale|qualitative nominale)/g)].map((m) => m[1]), b = lu(q.options[q.correctIndex]);
return q.options.filter((_, i) => i !== q.correctIndex).map((x) => { const l = lu(x), k = l[0] !== b[0] ? 0 : 1, m = /quant/.test(l[k]) ? 'Des nombres écrits ne suffisent pas : pour une variable quantitative, calculer une moyenne doit avoir un sens.' : /quant/.test(b[k]) ? 'Cette variable compte ou mesure quelque chose : ses valeurs sont des nombres sur lesquels on peut calculer.' : 'Peut-on ranger les réponses dans un ordre naturel ? C\'est ce qui sépare ordinale et nominale.';
return { a: x, m: `${k ? 'La première variable est bien classée. Pour la seconde' : 'Regarde la première variable'} : ${m[0].toLowerCase()}${m.slice(1)}` }; });
}
case 'Lire un histogramme': {
const K = classes(q), n = som(K.map((k) => k[2]));
if (/moyenne/.test(s)) return V(enClasses(K));
if (/effectif total/.test(s)) return V([[K.length, 'C\'est le nombre de classes. L\'effectif total est la somme des hauteurs des rectangles.'], [Math.max(...K.map((k) => k[2])), 'C\'est la hauteur du plus grand rectangle. Il faut additionner celles de tous les rectangles.'], [n - K[0][2], 'As-tu oublié le premier rectangle ? On additionne les effectifs de toutes les classes.'], [n - K[K.length - 1][2], 'As-tu oublié le dernier rectangle ? On additionne les effectifs de toutes les classes.']]);
const b = [...s.matchAll(/\[(\d+) ; (\d+)\[/g)].pop(), [u, v] = [+b[1], +b[2]], D = K.filter((k) => k[0] >= u && k[1] <= v), e = som(D.map((k) => k[2]));
return V([...(/fréquence/i.test(s) ? [[e, 'C\'est un effectif. Pour une fréquence, il reste à diviser par l\'effectif total.']] : []), ...(D.length > 1 ? [[D.map((k) => k[2]), 'Tu as lu une seule classe. L\'intervalle demandé en contient plusieurs.']] : []), [n - e, 'C\'est l\'effectif de toutes les autres classes. Relis l\'intervalle demandé.'], [v - u, 'C\'est l\'amplitude de l\'intervalle. L\'effectif se lit sur l\'axe vertical.'], [n, 'C\'est l\'effectif total de la série. On demande celui d\'une partie seulement.']]);
}
case 'Lire un diagramme en barres': { const e = parts.map((x) => x[1]); return V([[Math.max(...e), 'C\'est l\'effectif le plus grand. L\'effectif total est la somme des quatre.'], [e.length, 'C\'est le nombre de catégories. On demande combien il y a de réponses en tout.'], [moy(e), 'C\'est la moyenne des quatre effectifs. On demande leur somme.'], ...e.map((x, i) => [som(e) - x, `As-tu oublié la barre « ${parts[i][0]} » ? On additionne tous les effectifs.`])]); }
case 'Lire un diagramme circulaire': case 'Lire un diagramme semi-circulaire': {
const d = part(cites[cites.length - 1]), semi = /semi/.test(t);
return V([[d, 'C\'est l\'angle du secteur, en degrés. On demande un pourcentage.'], [d / (semi ? 360 : 180) * 100, semi ? 'Tu as divisé par l\'angle d\'un disque entier. Combien mesure un demi-disque ?' : 'Tu as divisé par l\'angle d\'un demi-disque. Combien mesure le disque entier ?'], [d / (semi ? 180 : 360), 'C\'est la fréquence en écriture décimale. On la demande en pourcentage.'], [100 - d / (semi ? 1.8 : 3.6), 'C\'est le pourcentage de toutes les autres catégories. Relis la question.']]);
}
case 'Effectif lu sur un diagramme circulaire':
if (cites.length > 1) { const [a, b] = cites.slice(-2).map(part), e = N[0]; return V([[b, 'C\'est l\'angle du secteur. On demande un effectif, proportionnel à cet angle.'], [e, 'C\'est l\'effectif de l\'autre secteur. Compare les deux angles.'], [e * a / b, 'Le rapport des angles est à l\'envers : au plus grand angle correspond le plus grand effectif.'], [e + b - a, 'Tu as ajouté la différence des angles. Les effectifs sont proportionnels : on multiplie ou on divise.'], [e * b / 360, 'L\'effectif donné n\'est pas l\'effectif total : c\'est celui d\'un seul secteur.'], [e * 360 / a, 'C\'est l\'effectif total. Il reste à en prendre la part qui correspond au secteur demandé.']]); }
{ const d = part(cites[cites.length - 1]), n = N[0]; return V([[d, 'C\'est l\'angle du secteur, en degrés. On demande un effectif.'], [d * n / 100, pc], [d / 3.6, 'C\'est un pourcentage. Il reste à l\'appliquer à l\'effectif total.'], [n - d * n / 360, 'C\'est l\'effectif de toutes les autres catégories. Relis la question.'], [d * n / 180, 'Tu as divisé par l\'angle d\'un demi-disque. Combien mesure le disque entier ?']]); }
case 'Fréquence lue sur un diagramme en barres': { const e = part(cites[cites.length - 1]), n = som(parts.map((x) => x[1])); return V([[e, 'C\'est l\'effectif de la catégorie. Pour une fréquence, on le compare à l\'effectif total.'], [e / n, 'C\'est la fréquence en écriture décimale. On la demande en pourcentage.'], [100 * e / (n - e), 'Tu as divisé par l\'effectif des autres catégories. Au dénominateur, il faut l\'effectif total.'], [100 - 100 * e / n, 'C\'est la fréquence de toutes les autres catégories. Relis la question.']]); }
case 'Médiane d\'une série': case 'Médiane d\'une série statistique': return V(mediane(/ordonnée/.test(s) ? N : serie(s)), 'Range les valeurs, puis compte celles placées avant la tienne et celles placées après : y en a-t-il autant ?');
case 'Ajout d\'une valeur à une série': { const [n, m, x] = N; return V([[(m + x) / 2, 'Tu as fait la moyenne de l\'ancienne moyenne et de la note. L\'ancienne moyenne représente plusieurs notes : elle pèse davantage.'], [(n * m + x) / n, 'La somme est bonne, mais il y a une note de plus : par combien faut-il diviser maintenant ?'], [[n * m + x, n * m], 'C\'est une somme de notes. Pour une moyenne, il faut diviser par leur nombre.'], [(m + x) / (n + 1), 'L\'ancienne moyenne ne remplace pas la somme des notes. Retrouve d\'abord cette somme.'], [m, 'C\'est l\'ancienne moyenne. La note ajoutée est différente : elle la fait changer.']]); }
case 'Lire un polygone des fréquences cumulées': {
const P = [...lab(q).matchAll(/\((\d+) ; (\d+) %\)/g)].map((m) => [+m[1], +m[2]]), y = (x) => (P.find((p) => p[0] === x) || [0, NaN])[1], tot = +(s.match(/effectif total \$(\d+)\$/) || [0, 0])[1], b = [...s.matchAll(/\[(\d+) ; (\d+)\[/g)].pop(), un = +(s.match(/(?:à|que) \$(\d+)\$/) || [0, NaN])[1];
if (/médiane/.test(s)) { const i = P.findIndex((p) => p[1] >= 50); return V([[50, 'C\'est le pourcentage qui sert à repérer la médiane, sur l\'axe vertical. On demande une valeur de l\'axe horizontal.'], /Donner \$a\$/.test(s) ? [P[i][0], 'C\'est l\'autre borne de la classe médiane. Relis laquelle est demandée.'] : [[P[i][0], P[i - 1][0]], 'C\'est une borne de la classe médiane. Il faut lire l\'abscisse du point du polygone d\'ordonnée $50\\,\\%$.'], [P[i][1], 'Tu as lu un pourcentage sur l\'axe vertical. On demande une valeur de l\'axe horizontal.'], [(P[0][0] + P[P.length - 1][0]) / 2, 'C\'est le milieu de l\'axe horizontal. La médiane se repère à partir de l\'ordonnée $50\\,\\%$.']]); }
if (b) { const [u, v] = [y(+b[1]), y(+b[2])], k = tot ? tot / 100 : 1; return V([...(tot ? [[v - u, 'C\'est un pourcentage. On demande un nombre de valeurs : applique-le à l\'effectif total.']] : []), [v * k, 'Tu as compté toutes les valeurs depuis le début du polygone. Lesquelles sont placées avant l\'intervalle ?'], [u * k, 'C\'est ce qui se trouve avant l\'intervalle. Il manque la lecture à sa borne supérieure.'], [(100 - v) * k, 'C\'est ce qui se trouve après l\'intervalle. Relis ses deux bornes.'], [(100 - v + u) * k, 'C\'est tout ce qui se trouve en dehors de l\'intervalle.'], [+b[2] - +b[1], 'C\'est l\'amplitude de l\'intervalle. Les fréquences se lisent sur l\'axe vertical.']]); }
const k = tot ? tot / 100 : 1, f = y(un), sup = /supérieur/.test(s); return V([...(tot ? [[f, 'C\'est un pourcentage lu sur le polygone. On demande un nombre de valeurs.']] : []), [(sup ? f : 100 - f) * k, sup ? 'Tu as donné la part des valeurs plus petites. On demande les autres.' : 'Tu as donné la part des valeurs plus grandes. On demande les autres.'], [un, 'C\'est l\'abscisse du point. On demande ce qui se lit à partir de son ordonnée.']]);
}
case 'Moyenne de données regroupées en classes': case 'Moyenne d\'une série regroupée en classes': return V(enClasses(classes(q)));
case 'Quartiles': return V(quartiles(serie(s), (s.match(/Déterminer \$([^$]+)\$/) || ['', ''])[1]), 'L\'un des rangs est à revoir. Range la série, puis arrondis chaque rang à l\'entier supérieur.');
case 'Quartiles et écart interquartile': return [{ a: /^\D*5\D+16\D/, m: 'Le premier rang est juste. Pour le second, calcule les trois quarts de l\'effectif : le résultat est déjà un entier.' }, { a: /^\D*4\D+15\D/, m: 'Le second rang est juste. Pour le premier, calcule le quart de l\'effectif.' }, { a: /^\D*6\D+14\D/, m: 'Calcule le quart de l\'effectif, puis ses trois quarts. Que fait-on quand le résultat est déjà un entier ?' }];
case 'Tableau croisé depuis un fichier': {
const B = q.statement.split('```'), L = B[1].trim().split('\n').map((l) => l.trim().split(';')), c = [...B[3].matchAll(/== "([^"]+)"/g)].map((m) => m[1]), n = L.length, a = L.filter((l) => l[0] === c[0]).length, b = L.filter((l) => l[1] === c[1]).length, e = L.filter((l) => l[0] === c[0] && l[1] === c[1]).length;
if (/nAB/.test(B[3])) return F([[e, n, 'Tu as divisé par le nombre de lignes du fichier. Quelles lignes la variable nA compte-t-elle ?'], [e, b, 'La population de référence est inversée. Quelle condition le programme teste-t-il en premier ?'], [a, n, 'C\'est la fréquence de la première condition seule. Le programme divise nAB par nA.']]).filter((f) => !f.a.includes(q.answer)).concat({ a: String(e), m: 'C\'est la valeur de nAB seule. Relis la dernière ligne du programme.' });
return V([[a, 'Tu as compté les lignes qui vérifient la première condition seule. Relis la seconde.'], [b, 'Tu as compté les lignes qui vérifient la seconde condition seule. Relis la première.'], / or /.test(B[3]) ? [e, '« or » veut dire « ou » : une ligne compte dès que l\'une des deux conditions est vraie.'] : [a + b - e, '« and » veut dire « et » : une ligne ne compte que si les deux conditions sont vraies.'], [a + b, 'Certaines lignes vérifient les deux conditions : les as-tu comptées deux fois ?'], [n, 'C\'est le nombre de lignes du fichier. Le programme ne les compte pas toutes.'], [n - e, 'Relis la condition : quelles lignes font augmenter n ?']]);
}
case 'Classe médiane': { const K = classes(q), n = som(K.map((k) => k[2])), h = Math.max(...K.map((k) => k[2])), i = cumul(K.map((k) => k[2])).findIndex((x) => x >= n / 2); return V([[K[i][1], 'C\'est l\'autre borne de la classe médiane. Relis laquelle est demandée.'], [K.find((k) => k[2] === h)[0], 'C\'est la classe la plus nombreuse. La classe médiane se trouve avec les effectifs cumulés.'], [[n / 2, (n + 1) / 2], 'C\'est la moitié de l\'effectif. Dans quelle classe les effectifs cumulés l\'atteignent-ils ?'], [K[Math.floor((K.length - 1) / 2)][0], 'As-tu pris la classe placée au milieu du tableau ? Regarde plutôt les effectifs cumulés.'], [[(K[i - 1] || [NaN])[0], (K[i + 1] || [NaN])[0]], 'Tu es à une classe près. Reprends les effectifs cumulés : où dépasse-t-on la moitié de l\'effectif ?']]); }
case 'Comparer deux séries': {
const homog = /homogène|dispersée|resserré|régul|écart type|étendue|écart interquartile/.test(s.split('\n').filter((x) => /[?.]/.test(x)).pop() || s);
return q.options.filter((_, i) => i !== q.correctIndex).map((x) => ({ a: x, m: /différentes : on ne peut pas comparer/.test(x) ? 'Deux séries de moyennes différentes peuvent avoir des dispersions différentes : l\'écart type mesure l\'écart de chaque série à sa propre moyenne.' : /ne peut pas/.test(x) ? 'Les informations données suffisent. Quel indicateur répond à la question posée ?' : /même|aussi|égal|deux séries/i.test(x) ? 'Compare les deux valeurs de l\'indicateur qui répond à la question : sont-elles vraiment égales ?' : homog ? 'Relis la question : une série resserrée autour de son centre a un indicateur de dispersion plus petit.' : 'Relis la question, puis compare la valeur du bon indicateur dans les deux séries.' }));
}
case 'Moyenne lue sur un diagramme en barres': return V(pond(parts.map((x) => +x[0]), parts.map((x) => x[1])));
case 'Médiane lue sur un diagramme en barres': { const v = parts.map((x) => +x[0]), e = parts.map((x) => x[1]), n = som(e); return V([[v[e.indexOf(Math.max(...e))], 'C\'est la valeur la plus fréquente. La médiane se trouve avec les effectifs cumulés, de gauche à droite.'], [med(v), 'C\'est le milieu de l\'axe horizontal. Chaque valeur compte autant de fois que l\'indique sa barre.'], [(n + 1) / 2, 'C\'est le rang de la médiane. Quelle valeur occupe cette place dans la série rangée ?'], [prod(v, e) / n, 'C\'est ce que donne le calcul de la moyenne. On demande la médiane.'], [med(e), 'C\'est le milieu des effectifs. La médiane est une valeur lue sur l\'axe horizontal.']]); }
case 'Écart type d\'une série': case 'Variance d\'une série': { const l = lignes(q); return V(ecart(l.length > 1 ? l[0].slice(1).flatMap((x, i) => Array(val(l[1][i + 1])).fill(val(x))) : serie(s), /Var/.test(t))); }
case 'Fréquence marginale': case 'Fréquence conditionnelle': {
const l = lignes(q), [a, b] = l.slice(0, 2).map((r) => r.slice(1, 3).map(val)), n = som(a) + som(b), T0 = [som(a), som(b)], U = [a[0] + b[0], a[1] + b[1]], g = q.answer.split('/').map(Number), R = g[0] / (g[1] || 1), eg = (x, y) => Math.abs(x / y - R) < 1e-9, E = [a, b], out = [];
if (/marg/.test(t)) return F([...E.flatMap((r, i) => r.flatMap((x, j) => [[x, T0[i], 'C\'est une fréquence dans un seul groupe. Une fréquence marginale porte sur l\'ensemble : quel est le dénominateur ?'], [x, n, 'Tu as lu une seule case au numérateur. Pour une fréquence marginale, on prend un total.']])), [U[1], n, 'C\'est la fréquence de l\'autre colonne. Relis le caractère demandé.'], [T0[0], n, 'C\'est la fréquence d\'une ligne du tableau. Le caractère demandé est en colonne.'], [T0[1], n, 'C\'est la fréquence d\'une ligne du tableau. Le caractère demandé est en colonne.'], [U[0], U[1], 'Tu as divisé par l\'autre colonne. Au dénominateur, il faut l\'effectif total.']]).filter((f) => !f.a.includes(q.answer));
E.forEach((r, i) => r.forEach((x, j) => { const li = eg(x, T0[i]), co = eg(x, U[j]); if (!li && !co) return; const aut = li ? T0[i] : U[j]; out.push([x, n, 'Tu as divisé par l\'effectif total. Le mot « parmi » désigne un seul groupe : lequel ?'], [x, li ? U[j] : T0[i], 'Tu as inversé les deux groupes. La population de référence est nommée juste après « parmi ».'], [aut - x, aut, 'Le dénominateur est le bon, mais tu as lu la case voisine au numérateur.'], [x, aut - x, 'Tu as divisé par le reste du groupe. Au dénominateur, il faut le groupe entier.']); }));
return F(out).filter((f) => !f.a.includes(q.answer));
}
case 'Fréquence conditionnelle dans un tableau croisé': return [{ a: ['0,28', '7/25'], m: 'Tu as divisé par l\'effectif du lycée. Le mot « parmi » désigne seulement les garçons.' }, { a: ['0,54', '7/13'], m: 'Tu as inversé les deux groupes : c\'est la part des garçons parmi ceux qui pratiquent un sport.' }, { a: ['0,4', '2/5'], m: 'C\'est la fréquence chez les filles. La question porte sur les garçons.' }, { a: ['0,52', '13/25'], m: 'C\'est la fréquence sur tout le lycée. La question porte sur les garçons seulement.' }, { a: '70', m: 'C\'est un effectif, ou un pourcentage sans son signe. La réponse est demandée sous forme décimale.' }];
case 'Transformation d\'une série': {
const fois = /multiplie/.test(s), lu = (x) => o.nombres(x), g = lu(q.options[q.correctIndex]), E0 = lu(s.split('étendue')[1])[0], M0 = lu(s.split('moyenne')[1])[0];
return q.options.filter((_, i) => i !== q.correctIndex).map((x) => { const [m, e] = lu(x), okm = Math.abs(m - g[0]) < 0.011, oke = Math.abs(e - g[1]) < 1e-9;
return { a: x, m: okm && !oke ? (fois ? 'La moyenne est juste. Et l\'écart entre la plus petite et la plus grande valeur : que devient-il quand on multiplie ces deux valeurs ?' : 'La moyenne est juste. Mais l\'écart entre la plus petite et la plus grande valeur change-t-il quand on les décale toutes les deux ?') : oke ? (Math.abs(m - M0) < 0.011 ? 'L\'étendue est juste. Mais la moyenne ne reste pas la même quand toutes les valeurs changent.' : 'L\'étendue est juste. Pour la moyenne, applique-lui la même opération qu\'aux valeurs.') : `Les deux indicateurs sont à revoir. Essaie avec la série $1$ ; $3$${E0 === 2 ? '' : ', d\'étendue $2$'} : que deviennent-ils ?` }; });
}
case 'Note nécessaire pour une moyenne': { const n = N[0], S = /somme de ses notes/.test(s) ? N[2] : n * N[1], c = N[N.length - 1]; return V([[c, 'C\'est la moyenne visée. Obtenir cette note rapproche la moyenne du but, sans l\'atteindre.'], [2 * c - S / n, 'Tu as fait comme si l\'ancienne moyenne comptait pour une seule note. Elle en représente plusieurs.'], [n * c - S, 'Avec le nouveau devoir, combien y a-t-il de notes ? Le total visé dépend de ce nombre.'], [(n + 1) * c, 'C\'est le total de points à atteindre. Une partie est déjà obtenue.'], [S, 'C\'est le total déjà obtenu. Compare-le au total qu\'il faut atteindre.']]); }
case 'Moyenne de deux groupes': { const [a, x, b, y] = N, S = a * x + b * y; return V([[(x + y) / 2, DEUX], [(a * y + b * x) / (a + b), 'As-tu échangé les effectifs ? Chaque moyenne se multiplie par l\'effectif de son propre groupe.'], [x + y, 'Tu as additionné les deux moyennes. La moyenne de l\'ensemble est comprise entre elles deux.'], [S, SOMME], [S / 2, 'Tu as divisé le total des points par le nombre de groupes. On divise par le nombre d\'élèves.']], 'Calcule le total des points de chaque groupe, puis divise la somme des deux totaux par le nombre d\'élèves.'); }
case 'Écart interquartile': case 'Étendue': {
const n = o.nombres(s.replace(/Q_[13] =/g, '')), [a, b, c, d] = n;
return V([[t === 'Étendue' ? c - b : d - a, t === 'Étendue' ? 'C\'est l\'écart entre les deux quartiles. L\'étendue tient compte de toute la série.' : 'C\'est l\'étendue, l\'écart entre les valeurs extrêmes. On demande l\'écart entre les deux quartiles.'], [b + c, 'Tu as additionné les deux quartiles. Un écart est une différence.'], [d - b, 'Tu as mélangé un quartile et une valeur extrême. Relis la définition de l\'indicateur demandé.'], [c - a, 'Tu as mélangé un quartile et une valeur extrême. Relis la définition de l\'indicateur demandé.'], [a + d, 'Tu as additionné les valeurs extrêmes. Un écart est une différence.']]);
}
case 'Linéarité de la moyenne': return V([[12.1, 'Tu as bien multiplié la moyenne, mais il reste la seconde opération : toutes les notes sont aussi augmentées.'], [14.3, 'Tu as ajouté les points avant de multiplier. Relis l\'ordre des deux opérations.'], [13, 'Tu as ajouté les points, mais oublié la multiplication, qui agit aussi sur la moyenne.']]);
default: return [];
}
},
familles_2S1() {
return {
1: [
() => {
const c = pick(DISCRET), v = tri(tire(c.v, 3)), e = cherche(() => [rnd(3, 12), rnd(3, 12), rnd(2, 9)], (l) => new Set(l).size === 3), n = som(e);
const num = v.map((x, i) => `${e[i]} \\times ${x}`).join(' + '), f = (a, b) => `$\\dfrac{${a}}{${b}}$`;
return qcm({
title: 'Choisir le calcul d\'une moyenne', skill: 'Reconnaître le calcul d\'une moyenne pondérée',
statement: `${c.q}${tableau([[c.h, ...v.map((x) => `$${x}$`)], ['Effectif', ...e.map((x) => `$${x}$`)]])}Quel calcul donne la moyenne de cette série ?`,
bon: f(num, n),
faux: melange([[f(v.join(' + '), 3), 'Ce calcul fait compter chaque valeur une seule fois. Regarde la ligne des effectifs : combien de fois chacune apparaît-elle ?'],
[f(num, 3), 'On ne divise pas par le nombre de valeurs différentes. Combien de données y a-t-il en tout ?'],
[f(v.join(' + '), n), 'Les valeurs sont additionnées sans leur effectif. Une valeur obtenue plusieurs fois doit être comptée plusieurs fois.'],
[f(e.join(' + '), 3), 'Ce calcul donne la moyenne des effectifs. On cherche la moyenne des valeurs de la première ligne.']]),
hint1: `La valeur $${v[1]}$ apparaît $${e[1]}$ fois. Combien de fois faut-il la compter dans la somme ?`, hint2: `L'effectif total est $${e.join(' + ')} = ${n}$.`,
solution: `On multiplie chaque valeur par son effectif, on additionne, puis on divise par l'effectif total, $${n}$.\n\nLe bon calcul est ${f(num, n)}. La moyenne est ${juste(prod(v, e) / n) ? '' : 'd\'environ '}$${nb(ar(prod(v, e) / n))}$.`
});
},
() => {
const c = pick(BOITES), v = cinq(c), [a, q, m, r, z] = v, k = rnd(0, 4), e = r - q, E = z - a;
const noms = ['la médiane', 'le premier quartile $Q_1$', 'le troisième quartile $Q_3$', 'l\'écart interquartile', 'l\'étendue'], R = [m, q, r, e, E];
const X = { me: 'C\'est la médiane, le trait à l\'intérieur de la boîte.', q1: 'C\'est le premier quartile, le bord gauche de la boîte.', q3: 'C\'est le troisième quartile, le bord droit de la boîte.', mi: 'C\'est le minimum, au bout de la moustache de gauche.', ma: 'C\'est le maximum, au bout de la moustache de droite.' };
const lus = [[m, X.me], [q, X.q1], [r, X.q3], [a, X.mi], [z, X.ma]].filter((_, i) => i !== k).map(([x, t]) => ({ a: String(x), m: `${t} Relis ce qui est demandé.` }));
const ecarts = [{ a: String(E), m: 'C\'est l\'écart entre les bouts des deux moustaches. Relis ce qui est demandé.' }, { a: String(e), m: 'C\'est la largeur de la boîte. Relis ce qui est demandé.' }, { a: String(r + q), m: 'Un écart se calcule avec une soustraction, pas avec une addition.' }].filter((_, i) => i !== 4 - k);
const milieu = [{ a: [rep((a + z) / 2), rep((q + r) / 2)], m: 'As-tu pris un milieu ? La médiane se lit sur le trait tracé à l\'intérieur de la boîte.' }];
return exo({
title: 'Lire une boîte à moustaches', skill: 'Lire les indicateurs d\'une série sur une boîte à moustaches',
statement: `Cette boîte à moustaches résume ${c.q}.${boite(v, c)}Quel${k === 0 || k === 4 ? 'le' : ''} est ${noms[k]} de cette série, ${c.u} ?`, answer: String(R[k]),
hint1: k < 3 ? `La boîte va du premier au troisième quartile. ${k ? 'Lequel de ses deux bords faut-il regarder ?' : 'Quel trait partage la série en deux moitiés ?'}` : 'Un écart est une différence entre deux valeurs lues sur l\'axe. Lesquelles ?',
hint2: ['Lis l\'abscisse du trait à l\'intérieur de la boîte.', 'Lis l\'abscisse du bord gauche de la boîte.', 'Lis l\'abscisse du bord droit de la boîte.', `La boîte commence à $${q}$ : lis aussi où elle finit.`, `La moustache de gauche commence à $${a}$ : lis aussi où finit celle de droite.`][k],
solution: [`La médiane est le trait à l'intérieur de la boîte : on lit $${m}$ ${c.s}.`, `$Q_1$ est le bord gauche de la boîte : on lit $${q}$ ${c.s}.`, `$Q_3$ est le bord droit de la boîte : on lit $${r}$ ${c.s}.`, `La boîte va de $Q_1 = ${q}$ à $Q_3 = ${r}$.\n\nL'écart interquartile est la largeur de la boîte : $${r} - ${q} = ${e}$ ${c.s}.`, `Les moustaches vont du minimum, $${a}$, au maximum, $${z}$.\n\nL'étendue est leur différence : $${z} - ${a} = ${E}$ ${c.s}.`][k],
fautes: k ? lus.concat(ecarts) : milieu.concat(lus, ecarts)
});
},
() => {
const K = pick(CROISES), e = effectifs(K), t = totaux(e), i = rnd(0, 1), j = rnd(0, 1), k = pick([0, 0, 1, 1, 2, 3]);
const Q = [`Quelle proportion des ${K.L[i]} ${K.cv[j]} ?`, `Parmi les ${K.K[j]}, quelle est la proportion de ceux qui ${K.lv[i]} ?`, `Sur l'ensemble des ${K.n}, quelle est la proportion de ceux qui ${K.cv[j]} ?`, `Sur l'ensemble des ${K.n}, quelle est la proportion de ceux qui ${K.lv[i]} et ${K.cv[j]} ?`][k];
const R = [t.l[i], t.c[j], t.n, t.n][k], haut = [e[i][j], e[i][j], t.c[j], e[i][j]][k], qui = [`les ${K.L[i]}`, `les ${K.K[j]}`, `tous les ${K.n}`, `tous les ${K.n}`][k];
const autres = [[t.l[0], `les ${K.L[0]}`], [t.l[1], `les ${K.L[1]}`], [t.c[0], `les ${K.K[0]}`], [t.c[1], `les ${K.K[1]}`]].filter((x) => x[1] !== qui).map(([x, s]) => ({ a: String(x), m: `C'est l'effectif total pour ${s}. Est-ce bien parmi eux que la question fait chercher ?` }));
return exo({
title: 'Repérer la population de référence', skill: 'Trouver le dénominateur d\'une fréquence dans un tableau croisé',
statement: `Une enquête porte sur ${K.q}.${croise(K, e)}« ${Q} »\n\nPar quel effectif divise-t-on pour répondre ?`, answer: String(R),
hint1: 'Quel groupe regarde-t-on en entier ? C\'est lui, la population de référence.', hint2: ['Le petit mot « des » cache le mot « parmi ».', 'Le groupe cherché est nommé juste après le mot « parmi ».', 'La question porte-t-elle sur une seule ligne, une seule colonne, ou tout le tableau ?', 'La question porte-t-elle sur une seule ligne, une seule colonne, ou tout le tableau ?'][k],
solution: `La population de référence est : ${qui}. Son effectif est $${R}$ : c'est le dénominateur.\n\nLa fréquence cherchée est $${frac(haut, R)} \\approx ${nb(ar(haut / R))}$.`,
fautes: [{ a: rep(haut, R), m: 'C\'est la fréquence elle-même. On demande seulement le nombre par lequel on divise.' }, ...(k === 2 ? [] : [{ a: String(haut), m: 'Ce nombre va au numérateur : il compte ceux qui vérifient ce qu\'on cherche. Par combien le divise-t-on ?' }])]
.concat(autres, k < 2 ? { a: String(t.n), m: 'C\'est l\'effectif de toute l\'enquête. La question porte-t-elle sur tout le monde ?' } : [], { a: e.flat().filter((x) => k === 2 || x !== haut).map(String), m: 'C\'est l\'effectif d\'une seule case. La population de référence est un groupe entier : regarde les totaux.' })
});
}
],
2: [
() => {
const F = tire([[1, 3, 12, 3, 1], [2, 4, 8, 4, 2], [4, 4, 4, 4, 4], [6, 3, 2, 3, 6], [8, 2, 0, 2, 8]], 3), V = F.map((e) => prod([4, 1, 0, 1, 4], e) / 20), grand = rnd(0, 1) === 1, g = V.indexOf((grand ? Math.max : Math.min)(...V));
const c = pick([['film', 'spectateurs', 'films'], ['livre', 'lecteurs', 'livres'], ['jeu', 'joueurs', 'jeux'], ['restaurant', 'clients', 'restaurants']]), N = c[0][0].toUpperCase() + c[0].slice(1);
const dessin = F.map((e, k) => { const x = 112 * k; return T(x + 45, -112, `${N} ${k + 1}`.replace('Restaurant', 'Resto'), { t: 13, g: 700, c: C.bleu }) + e.map((n, i) => rect(x + 18 * i, -7 * n, 14, 7 * n, { fond: C.bleu, f: 0.35, c: C.bleu, w: 1.3 }) + T(x + 7 + 18 * i, -7 * n - 5, n, { t: 12 }) + T(x + 7 + 18 * i, 16, i + 1, { t: 12 })).join('') + L(x - 4, 0, x + 90, 0); }).join('');
const M = (e) => (e[0] === e[2] ? `Ici, toutes les notes sont données autant de fois. Un autre diagramme a plus de notes ${grand ? 'éloignées' : 'proches'} de $3$ : compare les barres.` : grand ? 'Regarde où sont les barres les plus hautes : beaucoup de ces notes sont proches de $3$. Un grand écart type demande beaucoup de notes loin de la moyenne.' : 'Regarde où sont les barres les plus hautes. Un petit écart type demande beaucoup de notes proches de $3$, la moyenne.');
const M2 = grand ? 'Un autre diagramme a encore plus de notes éloignées de $3$. Compare les barres des notes $1$ et $5$.' : 'Un autre diagramme a encore plus de notes proches de $3$. Compare les barres du milieu.', milieu = V.indexOf(tri(V)[1]);
return qcm({
title: 'Comparer des écarts types sans calcul', skill: 'Reconnaître la dispersion autour de la moyenne sur un diagramme',
statement: `Vingt ${c[1]} ont donné à trois ${c[2]} une note de $1$ à $5$. Les diagrammes montrent l'effectif de chaque note.${fig(F.map((e, k) => `${N} ${k + 1}, notes de 1 à 5 : effectifs ${e.join(', ')}.`).join(' '), dessin)}Les trois moyennes sont égales à $3$. Quel ${c[0]} a le plus ${grand ? 'grand' : 'petit'} écart type ?`,
bon: `${N} ${g + 1}`, faux: [0, 1, 2].filter((k) => k !== g).map((k) => [`${N} ${k + 1}`, k === milieu ? M2 : M(F[k])]).concat([['Les trois écarts types sont égaux', 'Les trois séries ont la même moyenne et la même étendue, mais l\'écart type tient compte de toutes les notes. Sont-elles toutes aussi loin de $3$ ?']]),
hint1: 'L\'écart type mesure la dispersion autour de la moyenne. Dans quel diagramme les notes sont-elles ' + (grand ? 'souvent loin de $3$ ?' : 'souvent proches de $3$ ?'), hint2: 'Compare d\'abord les barres des notes $1$ et $5$, les plus éloignées de la moyenne.',
solution: `Les trois séries ont la même moyenne, $3$, et la même étendue, $4$. L'écart type dépend de la distance de chaque note à $3$.\n\nLes notes $1$ et $5$ sont les plus éloignées. Elles sont données ${F.map((e, k) => `$${e[0] + e[4]}$ fois pour ${c[0] === 'jeu' ? 'le jeu' : `le ${c[0]}`} ${k + 1}`).join(', ')}. ${grand ? 'Les notes sont donc les plus dispersées' : 'Les notes sont donc les moins dispersées'} pour le ${c[0]} ${g + 1}.\n\nLe calcul le confirme : les écarts types valent environ ${V.map((x) => `$${nb(ar(Math.sqrt(x), 1))}$`).join(', ')}, dans l'ordre des diagrammes.`
});
},
() => {
const c = pick(BOITES), v = cinq(c), [a, q, m, r, z] = v, e = r - q, E = z - a, b = () => rnd(0, 1) === 1;
const P = () => { const [i, j, k, l, h] = [b(), b(), b(), b(), b()]; return [
{ t: `L'étendue est égale à $${i ? E : e}$ ${c.s}.`, v: i, p: `L'étendue va d'un bout à l'autre des moustaches : $${z} - ${a} = ${E}$.` },
{ t: `L'écart interquartile est égal à $${j ? e : E}$ ${c.s}.`, v: j, p: `L'écart interquartile est la largeur de la boîte : $${r} - ${q} = ${e}$.` },
k ? { t: `Au moins la moitié des ${c.n} sont inférieures ou égales à $${m}$ ${c.s}.`, v: true, p: `$${m}$ est la médiane.` } : { t: `Au moins la moitié des ${c.n} sont strictement inférieures à $${q}$ ${c.s}.`, v: false, p: `$${q}$ est le premier quartile : moins d'un quart des ${c.n} sont strictement plus petites.` },
l ? { t: `Au moins un quart des ${c.n} sont supérieures ou égales à $${r}$ ${c.s}.`, v: true, p: `$${r}$ est le troisième quartile : au plus trois quarts des ${c.n} sont strictement plus petites.` } : { t: `Au moins la moitié des ${c.n} sont strictement supérieures à $${r}$ ${c.s}.`, v: false, p: `$${r}$ est le troisième quartile : au plus un quart des ${c.n} le dépassent.` },
h ? { t: `La plus petite des ${c.n} est $${a}$ ${c.s}.`, v: true, p: 'Le minimum est au bout de la moustache de gauche.' } : { t: `Le trait à l'intérieur de la boîte montre que la moyenne est $${m}$ ${c.s}.`, v: false, p: 'Ce trait est la médiane. Une boîte à moustaches ne montre pas la moyenne.' }]; };
const choix = cherche(() => tire(P(), 4), (l) => l.some((x) => x.v) && l.some((x) => !x.v));
return multi({
titre: 'Ce que dit une boîte à moustaches', competence: 'Interpréter une boîte à moustaches',
sujet: `Cette boîte à moustaches résume ${c.q}.${boite(v, c)}`, propositions: choix,
indice: 'Lis d\'abord les cinq valeurs du diagramme : minimum, $Q_1$, médiane, $Q_3$, maximum.', indice2: 'Chacune des quatre parties du diagramme contient environ un quart des valeurs, même si elle est très étroite.'
});
},
() => {
const c = pick(CLASSES), h = pick(c.h), B = [0, 1, 2, 3].map((i) => c.a0 + h * i), cen = [0, 1, 2].map((i) => B[i] + h / 2);
const [e, m] = cherche(() => { const n = pick([10, 20, 40, 50]), x = rnd(2, n - 4), y = rnd(2, n - 3); return [[x, y, n - x - y], cen.map((k) => ar(k + pick([-0.3, -0.2, -0.1, 0.1, 0.2, 0.3]) * h, 1))]; },
([l, k]) => l[2] >= 2 && new Set(l).size > 1 && juste(prod(l, k) / som(l)) && Math.abs(prod(l, k) - prod(l, cen)) / som(l) > 0.05 && Math.abs(moy(k) - prod(l, k) / som(l)) > 0.05);
const n = som(e), S = ar(prod(e, m)), M = ar(S / n);
return exo({
title: 'Moyenne à partir des moyennes de classes', skill: 'Calculer une moyenne pondérée à partir de la moyenne de chaque classe',
statement: `On a regroupé en classes ${c.q}, ${c.u}, et calculé la moyenne de chaque classe.${tableau([['Classe', 'Effectif', 'Moyenne'], ...e.map((x, i) => [cl(B[i], B[i + 1]), `$${x}$`, `$${nb(m[i])}$`])])}Quelle est la moyenne de toute la série ? *Ne pas arrondir.*`, answer: rep(M),
hint1: 'Avec la moyenne d\'une classe et son effectif, on retrouve la somme de ses valeurs.', hint2: `La somme des valeurs de la première classe est $${e[0]} \\times ${nb(m[0])} = ${nb(ar(e[0] * m[0]))}$.`,
solution: `On retrouve la somme des valeurs de chaque classe, puis on additionne.\n\n$$${e.map((x, i) => `${x} \\times ${nb(m[i])}`).join(' + ')} = ${nb(S)}$$\n\nL'effectif total est $${n}$, donc la moyenne est $\\dfrac{${nb(S)}}{${n}} = ${nb(M)}$ ${c.s}.\n\nCe résultat est exact : on n'a pas eu besoin des centres des classes.`,
fautes: [{ a: A(prod(e, cen) / n), m: 'C\'est ce qu\'on obtient avec les centres des classes. Ici, on connaît la vraie moyenne de chaque classe : utilise-la.' }, { a: A(moy(m)), m: 'Tu as fait la moyenne des trois moyennes, sans tenir compte des effectifs. La classe la plus nombreuse doit peser davantage.' }, { a: rep(S), m: 'C\'est la somme de toutes les valeurs. Il reste à la diviser par l\'effectif total.' }, { a: A(S / 3), m: 'Tu as divisé par le nombre de classes. On divise par l\'effectif total.' }]
});
}
],
3: [
() => {
const c = pick(CLASSES), h = pick(c.h), pas = pick([1, 2, 10]), k = pick([4, 5]);
const [q, i] = cherche(() => [Array.from({ length: k }, () => rnd(1, 8)), rnd(2, k - 1)], ([l, j]) => { const s = som(l.slice(0, j)); return som(l) === 20 && 5 * s !== c.a0 + h * j && new Set([s, l[j - 1], l[j], s + l[j], s - l[j - 1], 20 - s]).size === 6; });
const e = q.map((x) => x * pas), n = 20 * pas, S = som(e.slice(0, i)), P = 100 * S / n, b = c.a0 + h * i, pc = (x) => String(ar(100 * x / n));
return exo({
title: 'De l\'histogramme au polygone', skill: 'Calculer une fréquence cumulée à partir d\'un histogramme',
statement: `Cet histogramme représente ${c.q}, ${c.u}.${histo(c.a0, h, e, pas === 1 ? 2 : pas * 2, c.axe)}On veut tracer le polygone des fréquences cumulées croissantes, en pourcentage. Quelle est l'ordonnée du point d'abscisse $${b}$ ?`, answer: String(P), acceptedAnswers: [`${P} %`],
hint1: `Quelles classes contiennent les valeurs strictement inférieures à $${b}$ ?`, hint2: `L'effectif total est $${n}$. Additionne les effectifs des rectangles placés à gauche de $${b}$.`,
solution: `Les valeurs strictement inférieures à $${b}$ sont dans les $${i}$ premières classes : $${e.slice(0, i).join(' + ')} = ${S}$.\n\nL'effectif total est $${e.join(' + ')} = ${n}$.\n\n$\\dfrac{${S}}{${n}} = ${nb(P / 100)}$ : l'ordonnée du point est $${P}$, soit $${P}\\,\\%$.`,
fautes: [{ a: pc(e[i - 1]), m: `C'est la fréquence d'une seule classe, celle qui finit à $${b}$. Une fréquence cumulée compte aussi les classes placées avant.` }, { a: pc(e[i]), m: `C'est la fréquence de la classe qui commence à $${b}$. On compte les valeurs plus petites que $${b}$.` }, { a: pc(S), m: '' }, { a: pc(S + e[i]), m: `Tu as compté une classe de trop : celle qui commence à $${b}$ ne contient aucune valeur plus petite que $${b}$.` },
{ a: pc(S - e[i - 1]), m: `As-tu compté toutes les classes placées à gauche de $${b}$ ? L'abscisse d'un point est la borne supérieure de la dernière classe comptée.` }, { a: pc(n - S), m: `C'est la part des valeurs supérieures ou égales à $${b}$. Une fréquence cumulée croissante compte celles qui sont plus petites.` }, { a: [String(S), pc(S) === String(S) ? '' : rep(S / 100)].filter(Boolean), m: 'C\'est un effectif cumulé. On demande une fréquence, en pourcentage de l\'effectif total.' }].filter((f) => f.m)
});
},
() => {
const part = (e, r) => e.split(' ').filter((y) => Math.abs(y) <= r).length;
const [[s, d], k] = cherche(() => [pick(SERIES), pick([1, 1, 1, 2])], ([[u, e], i]) => part(e, i * u) !== 5 && part(e, u) !== part(e, 2 * u)), c = pick([['températures relevées à midi, en degrés Celsius', 15, 22], ['durées de trajet d\'un bus, en minutes', 24, 38], ['nombres de clients reçus chaque jour par un artisan', 14, 25]]), m = rnd(c[1], c[2]), x = rnd(0, 1) ? 1 : -1;
const l = melange(d.split(' ').map((y) => m + x * y)), kk = k > 1 ? '2*' : '', dans = l.filter((y) => Math.abs(y - m) <= k * s), n = dans.length, strict = l.filter((y) => Math.abs(y - m) < k * s).length, autre = l.filter((y) => Math.abs(y - m) <= (3 - k) * s).length;
return exo({
title: 'Proportion de valeurs proches de la moyenne', skill: 'Lire une fonction Python qui calcule une proportion',
statement: `**Pour aller plus loin** : la série $L$ contient dix ${c[0]} :\n\n${l.map((y) => `$${y}$`).join(' ; ')}.\n\nSa moyenne est $${m}$ et son écart type est $${s}$. On utilise cette fonction :${programme(['def proportion(L, m, s):', '    n = 0', '    for x in L:', `        if m - ${kk}s <= x <= m + ${kk}s:`, '            n = n + 1', '    return n / len(L)'], 'python')}Quel nombre renvoie l'appel \`proportion(L, ${m}, ${s})\` ?`, answer: rep(n / 10), acceptedAnswers: [`${n * 10} %`],
hint1: 'Calcule d\'abord les deux bornes de l\'intervalle testé par la ligne « if ».', hint2: `L'intervalle est $[${m - k * s} ; ${m + k * s}]$, bornes comprises.`,
solution: `La ligne « if » teste si $x$ est dans $[${m} - ${k > 1 ? `2 \\times ${s}` : s} ; ${m} + ${k > 1 ? `2 \\times ${s}` : s}] = [${m - k * s} ; ${m + k * s}]$.\n\n${n === 10 ? 'Toutes les valeurs y sont' : `Les valeurs qui n'y sont pas : ${tri(l.filter((y) => Math.abs(y - m) > k * s)).map((y) => `$${y}$`).join(' ; ')}. Il en reste $${n}$`} sur $10$.\n\nLa fonction renvoie la proportion $\\dfrac{${n}}{10} = ${nb(n / 10)}$.`,
fautes: [{ a: String(n), m: 'C\'est la valeur finale de la variable n. La fonction ne s\'arrête pas là : relis la dernière ligne.' }, ...(strict < n ? [{ a: rep(strict / 10), m: 'As-tu oublié les valeurs égales aux bornes de l\'intervalle ? Le signe « <= » les accepte.' }] : []), { a: rep(autre / 10), m: k > 1 ? 'As-tu utilisé un seul écart type de chaque côté ? Relis la ligne « if ».' : 'As-tu utilisé deux écarts types de chaque côté ? Relis la ligne « if ».' }, { a: rep(1 - n / 10), m: 'C\'est la proportion des valeurs qui sont en dehors de l\'intervalle. Le compteur augmente quand la condition est vraie.' }]
});
},
() => {
const c = pick([['âges', 'membres d\'un club de randonnée', 'ans', 'l\'âge', 38, 55, 7], ['nombres d\'heures travaillées en un mois', 'salariés à temps partiel', 'h', 'le nombre d\'heures', 40, 60, 7], ['masses', 'chiens d\'un refuge', 'kg', 'la masse', 18, 30, 5]]);
const [n, M, u, w] = cherche(() => [pick([10, 12, 15, 18, 20, 25, 30]), rnd(c[4], c[5]), rnd(1, c[6]), rnd(1, c[6])], ([a, b, x, y]) => Math.abs(x - y) >= 2 && juste(9 * (y - x) / a) && ![10 * x + y, 10 * y + x].some((z) => z === b || Math.abs(z - b - 9 * (y - x) / a) < 0.01)
&& [(a * b - 10 * x - y) / (a - 1), (a * b + 10 * y + x) / (a + 1)].every((z) => Math.abs(z - b - 9 * (y - x) / a) > 0.06));
const v = 10 * u + w, bon = 10 * w + u, N = ar(M + (bon - v) / n), S = n * M;
return exo({
title: 'Une valeur mal saisie', skill: 'Prévoir l\'effet d\'une correction sur la moyenne',
statement: `La moyenne des ${c[0]} des $${n}$ ${c[1]} est $${M}$ ${c[2]}. On découvre une faute de frappe : pour l'un d'eux, on a saisi $${v}$ au lieu de $${bon}$. Quelle est la vraie moyenne ? *Ne pas arrondir.*`, answer: rep(N),
hint1: 'La correction change la somme des valeurs. Leur nombre change-t-il ?', hint2: `La somme calculée avec l'erreur est $${n} \\times ${M} = ${nb(S)}$.`,
solution: `La somme calculée avec l'erreur est $${n} \\times ${M} = ${nb(S)}$.\n\nOn retire $${v}$ et on ajoute $${bon}$ : $${nb(S)} - ${v} + ${bon} = ${nb(S - v + bon)}$.\n\nIl y a toujours $${n}$ valeurs : la vraie moyenne est $\\dfrac{${nb(S - v + bon)}}{${n}} = ${nb(N)}$ ${c[2]}.`,
fautes: [{ a: A(M - (bon - v) / n), m: 'Tu as corrigé dans le mauvais sens. Quelle valeur faut-il retirer de la somme, et laquelle faut-il ajouter ?' }, { a: String(M + bon - v), m: 'Tu as reporté toute la correction sur la moyenne. Elle porte sur la somme : elle se partage entre toutes les valeurs.' }, { a: A((S - v) / (n - 1)), m: 'Tu as supprimé la valeur fausse. Ici, elle est remplacée par une autre : combien y a-t-il de valeurs ?' }, { a: A((S + bon) / (n + 1)), m: 'Tu as ajouté la bonne valeur sans retirer la fausse. Le nombre de valeurs ne change pas.' }, { a: [String(S - v + bon), nb(S - v + bon)], m: 'C\'est la somme corrigée. Il reste à diviser par le nombre de valeurs.' }, { a: A((S - v) / n), m: 'Tu as retiré la valeur fausse. Il reste à ajouter celle qui la remplace.' }, { a: A((M + bon) / 2), m: 'Ce calcul donne autant de poids à une seule valeur qu\'à la moyenne de toutes les autres.' }]
});
},
() => {
const K = pick(CROISES), p = (x, y) => Math.round(100 * x / y);
const e = effectifs(K, (x) => { const t = totaux(x); return [0, 1].every((i) => [0, 1].every((j) => { const [a, b, d] = [p(x[i][j], t.l[i]), p(x[i][j], t.c[j]), p(x[i][j], t.n)]; return Math.abs(a - b) >= 8 && Math.abs(b - d) >= 8 && Math.abs(a - d) >= 8; })) && Math.abs(x[0][0] / t.l[0] - x[1][0] / t.l[1]) >= 0.08; }), t = totaux(e);
const pc = (x) => `$${x}\\,\\%$`, b = () => rnd(0, 1) === 1, f = (a, d) => `$${frac(a, d)} \\approx ${nb(ar(a / d))}$`;
const P = () => {
const [i, j, i2, j2, i3, j3] = Array.from({ length: 6 }, () => rnd(0, 1)), [u, v, w, z] = [b(), b(), b(), b()], T1 = e[0][0] / t.l[0] > e[1][0] / t.l[1], g = z ? T1 : !T1;
return [
{ t: `Environ ${pc(u ? p(e[i][j], t.l[i]) : p(e[i][j], t.c[j]))} des ${K.L[i]} ${K.cv[j]}.`, v: u, p: `Parmi les ${K.L[i]}, la fréquence est ${f(e[i][j], t.l[i])}.` },
{ t: `Parmi les ${K.K[j2]}, environ ${pc(v ? p(e[i2][j2], t.c[j2]) : p(e[i2][j2], t.l[i2]))} ${K.lv[i2]}.`, v, p: `Parmi les ${K.K[j2]}, la fréquence est ${f(e[i2][j2], t.c[j2])}.` },
{ t: `Sur l'ensemble des ${K.n}, environ ${pc(w ? p(e[i3][j3], t.n) : p(e[i3][j3], t.l[i3]))} ${K.lv[i3]} et ${K.cv[j3]}.`, v: w, p: `Sur l'ensemble, la fréquence est ${f(e[i3][j3], t.n)}.` },
{ t: `En proportion, les ${K.L[g ? 0 : 1]} ${K.cv[0]} plus souvent que les ${K.L[g ? 1 : 0]}.`, v: z, p: `Les fréquences sont ${f(e[0][0], t.l[0])} pour les ${K.L[0]} et ${f(e[1][0], t.l[1])} pour les ${K.L[1]}.` }];
};
return multi({
titre: 'Des phrases sur un tableau croisé', competence: 'Interpréter une phrase qui contient une fréquence conditionnelle',
sujet: `Un journal local a enquêté sur ${K.q}.${croise(K, e)}Voici des phrases proposées pour l'article.`, propositions: cherche(P, (l) => l.some((x) => x.v) && l.some((x) => !x.v)),
indice: 'Pour chaque phrase, cherche d\'abord la population de référence : une ligne, une colonne ou tout le tableau ?', indice2: '« Des » suivi d\'un pourcentage veut dire « parmi ». Pour comparer deux groupes, compare des fréquences, pas des effectifs.'
});
}
],
4: [
() => {
const c = pick(CLASSES), h = pick(c.h), k = pick([4, 5]);
const lire = (e) => { const n = som(e), cu = cumul(e), i = cu.findIndex((x) => x >= n / 2), avant = i ? cu[i - 1] : 0; return { n, cu, i, avant, reste: n / 2 - avant, b: c.a0 + h * i, me: c.a0 + h * i + h * (n / 2 - avant) / e[i] }; };
const e = cherche(() => Array.from({ length: k }, () => rnd(3, 20)), (l) => { const x = lire(l), t = x.reste / l[x.i]; return x.n % 2 === 0 && x.i > 0 && t < 1 && t !== 0.5 && l[x.i] !== h && juste(x.me, 1) && Math.abs(prod(l.map((_, j) => c.a0 + h * (j + 0.5)), l) / x.n - x.me) > 0.1; });
const { n, cu, i, avant, reste, b, me } = lire(e), cen = e.map((_, j) => c.a0 + h * (j + 0.5));
return exo({
title: 'Estimer la médiane d\'une série en classes', skill: 'Estimer une médiane par proportionnalité dans la classe médiane',
statement: `Ce tableau donne ${c.q}, ${c.u}.${tableau([['Classe', 'Effectif'], ...e.map((x, j) => [cl(c.a0 + h * j, c.a0 + h * (j + 1)), `$${x}$`])])}On suppose les valeurs uniformément réparties dans chaque classe. Donner une estimation de la médiane. *Écrire un nombre décimal.*`, answer: rep(ar(me, 1)),
hint1: 'Trouve d\'abord la classe médiane, avec les effectifs cumulés.', hint2: `La moitié de l'effectif total est $${n / 2}$. Combien de valeurs manque-t-il pour l'atteindre, au début de la classe médiane ?`,
solution: `L'effectif total est $${n}$, et sa moitié $${n / 2}$. Effectifs cumulés : ${cu.map((x) => `$${x}$`).join(' ; ')}. La classe médiane est ${cl(b, b + h)}.\n\nAvant cette classe, il y a $${avant}$ valeurs. Il en manque $${n / 2} - ${avant} = ${reste}$ sur les $${e[i]}$ de la classe, dont l'amplitude est $${h}$ :\n\n$$Me \\approx ${b} + ${h} \\times ${frac(reste, e[i])} = ${nb(ar(me, 1))}$$\n\nLa médiane est d'environ $${nb(ar(me, 1))}$ ${c.s}.`,
fautes: [{ a: rep(b + h / 2), m: 'C\'est le centre de la classe médiane. Pour être plus précis, regarde combien de valeurs manquent au début de cette classe.' }, { a: String(b), m: 'C\'est le début de la classe médiane. Il faut encore avancer dans cette classe, en proportion des valeurs qui manquent.' }, { a: String(n / 2), m: 'C\'est la moitié de l\'effectif : elle sert à trouver la classe médiane. On cherche ensuite une valeur de la série.' }, { a: A(prod(e, cen) / n), m: 'C\'est l\'estimation de la moyenne. La médiane se cherche avec les effectifs cumulés.' }, { a: A(h * reste / e[i]), m: 'C\'est le chemin parcouru dans la classe médiane. Il reste à l\'ajouter au début de cette classe.' }, { a: A(b + reste / e[i], b + reste), m: 'As-tu tenu compte de l\'amplitude de la classe ? Les valeurs qui manquent occupent une partie de cette amplitude.' }, { a: A(b + h * reste / n), m: `Tu as divisé par l'effectif total. Les valeurs qui manquent se prennent parmi les $${e[i]}$ de la classe médiane.` }]
});
},
() => {
const K = pick(CROISES), arr = (x) => Math.abs(x - Math.round(x)) < 1e-9;
const [n, x, y, z] = cherche(() => [pick([200, 400, 500, 800]), 5 * rnd(7, 14), ...[0, 1].map((i) => 5 * rnd(Math.ceil(K.t[i][0] / 5), Math.floor(K.t[i][1] / 5)))], ([a, b, d, f]) => {
const [u, v] = [a * b * d / 1e4, a * (100 - b) * f / 1e4]; if (!arr(u) || !arr(v) || d === f || b === 50) return false;
const g = G.gcd(u, u + v), r = u / (u + v); return g > 1 && (u + v) / g <= 60 && [d / 100, b / 100, u / a, v / (u + v), d / (d + f)].every((q) => Math.abs(q - r) > 0.015);
});
const N0 = n * x / 100, N1 = n - N0, a = N0 * y / 100, b = N1 * z / 100;
return exo({
title: 'Changer de population de référence', skill: 'Passer de la fréquence de A parmi B à celle de B parmi A',
statement: `Une enquête sur ${K.q} compte $${n}$ personnes, dont $${x}\\,\\%$ ${K.lv[0]}. On apprend que $${y}\\,\\%$ des ${K.L[0]} ${K.cv[0]}, contre $${z}\\,\\%$ des ${K.L[1]}.\n\n**Parmi les ${K.K[0]}**, quelle est la proportion de ceux qui ${K.lv[0]} ?${IRR}`, answer: rep(a, a + b),
hint1: 'Dresse un tableau croisé d\'effectifs avec les totaux.', hint2: `Il y a $${N0}$ ${K.L[0]}, et $${y}\\,\\%$ d'entre eux ${K.cv[0]} : cela fait $${a}$ personnes.`,
solution: `On remplit le tableau des effectifs : $${nb(x / 100)} \\times ${n} = ${N0}$, puis $${nb(y / 100)} \\times ${N0} = ${a}$ et $${nb(z / 100)} \\times ${N1} = ${b}$.${croise(K, [[a, N0 - a], [b, N1 - b]])}La population de référence est le total de la première colonne, $${a + b}$. La proportion cherchée est $${frac(a, a + b)} = ${fr(a, a + b)}$, soit environ $${Math.round(100 * a / (a + b))}\\,\\%$.`,
fautes: [{ a: [rep(y, 100), rep(y)], m: `C'est la proportion de ceux qui ${K.cv[0]} parmi les ${K.L[0]}. La question part de l'autre groupe.` }, { a: rep(a, n), m: 'Tu as divisé par l\'effectif de toute l\'enquête. La question porte seulement sur une partie des personnes.' }, { a: rep(b, a + b), m: 'La population de référence est la bonne, mais tu as pris l\'autre groupe au numérateur.' }, { a: [rep(x, 100), rep(x)], m: 'C\'est la proportion sur l\'ensemble de l\'enquête. Elle change quand on ne regarde qu\'une partie des personnes.' }, { a: rep(y, y + z), m: 'Tu as utilisé les pourcentages comme des effectifs. Les deux groupes n\'ont pas le même nombre de personnes : calcule d\'abord les effectifs.' }, { a: rep(a + b, n), m: `C'est la proportion de ceux qui ${K.cv[0]} dans toute l'enquête. Relis la question : parmi qui cherche-t-on ?` }]
});
},
() => {
const c = pick(DISCRET), v0 = c.v[0], v = [0, 1, 2, 3].map((i) => v0 + i + (c.v.length > 5 ? rnd(0, 1) && i === 3 ? 1 : 0 : 0));
const [e, i] = cherche(() => [v.map(() => rnd(2, 14)), rnd(0, 3)], ([l, j]) => { const M = prod(v, l) / som(l), S = prod(v, l) - v[j] * l[j], R = som(l) - l[j]; return v[j] > 0 && juste(M) && Math.abs(M - v[j]) > 0.15 && (!juste(M, 0)) && ar((M * R - S) / v[j]) !== l[j] && ![som(l) / 4, (som(l) - l[j]) / 3, ar(4 * M - som(v) + v[j])].includes(l[j]); });
const n = e[i], M = ar(prod(v, e) / som(e)), R = som(e) - n, S = prod(v, e) - v[i] * n, g = ar(v[i] - M), D = ar(M * R - S);
return exo({
title: 'Un effectif effacé', skill: 'Retrouver un effectif connaissant la moyenne',
statement: `${c.q} L'un des effectifs a été effacé.${tableau([[c.h, 'Effectif'], ...v.map((x, j) => [`$${x}$`, j === i ? '$n$' : `$${e[j]}$`])])}La moyenne de cette série est $${nb(M)}$. Quel est l'effectif $n$ ?`, answer: String(n),
hint1: 'Exprime la somme des valeurs et l\'effectif total en fonction de $n$.', hint2: `L'effectif total est $${R} + n$ : la somme des valeurs est donc $${nb(M)} \\times (${R} + n)$.`,
solution: `L'effectif total est $${R} + n$. La somme des valeurs est $${S} + ${v[i] === 1 ? '' : v[i]}n$.\n\nCette somme est aussi égale à la moyenne multipliée par l'effectif total :\n\n$$\\begin{aligned} ${S} + ${v[i] === 1 ? '' : v[i]}n &= ${nb(M)} \\times (${R} + n) \\\\ ${S} + ${v[i] === 1 ? '' : v[i]}n &= ${nb(ar(M * R))} + ${nb(M)}n \\\\ ${g > 0 ? `${nb(g)}n &= ${nb(D)}` : `${nb(-D)} &= ${nb(-g)}n`} \\\\ n &= ${n} \\end{aligned}$$\n\nOn vérifie : $\\dfrac{${S + v[i] * n}}{${R + n}} = ${nb(M)}$. L'effectif effacé est $${n}$.`,
fautes: [...(D > 0 ? [{ a: A(D / v[i]), m: 'As-tu gardé l\'effectif total sans compter $n$ ? Les personnes ou les objets comptés par $n$ en font aussi partie.' }] : []), { a: String(R + n), m: 'C\'est l\'effectif total. On demande seulement celui qui a été effacé.' }, { a: String(R), m: 'C\'est la somme des effectifs connus. Écris une équation avec la moyenne.' }, { a: A(4 * M - (som(v) - v[i])), m: 'Tu as cherché une valeur, comme si chacune n\'apparaissait qu\'une fois. Ici, $n$ est un effectif.' }]
});
},
() => {
const n = pick([5, 7]), h = (n - 1) / 2, c = pick([['amis comparent leurs scores à un jeu', 'score', 'le plus petit score', 'le score médian', 'points'], ['élèves comptent les pages lues dans la journée', 'nombre de pages', 'le plus petit nombre', 'la médiane', 'pages'], ['marcheurs comptent les kilomètres parcourus dans la semaine', 'nombre de kilomètres', 'le plus petit nombre', 'la médiane', 'km']]);
const [a, m, M] = cherche(() => { const x = rnd(6, 15), y = x + rnd(3, 12); return [x, y, y + rnd(-1, 6)]; }, ([x, y, z]) => { const r = n * z - h * (x + y); return r > y + 5 && r < 5 * y; });
const S = n * M, R = S - h * (a + m), nom = { 5: 'Cinq', 7: 'Sept' }[n], mots = { 2: 'deux', 3: 'trois' }[h];
return exo({
title: 'La plus grande valeur possible', skill: 'Raisonner sur la médiane et la moyenne d\'une série',
statement: `${nom} ${c[0]}. Ce sont tous des nombres entiers, et plusieurs d'entre eux peuvent être égaux.\n\n- Le plus petit est $${a}$.\n- La médiane est $${m}$.\n- La moyenne est $${M}$.\n\nQuelle est la plus grande valeur possible dans cette série ?`, answer: String(R),
hint1: 'La somme est fixée par la moyenne. Pour qu\'une valeur soit la plus grande possible, comment choisir toutes les autres ?', hint2: `Range les $${n}$ valeurs : la médiane est la ${h + 1}e. Quelle est la plus petite valeur possible à chaque rang ?`,
solution: `La somme des $${n}$ valeurs est $${n} \\times ${M} = ${S}$. On choisit toutes les autres aussi petites que possible.\n\n- Les ${mots} valeurs placées avant la médiane valent au moins $${a}$ : on les prend égales à $${a}$.\n- La médiane vaut $${m}$. ${h === 2 ? 'La valeur suivante vaut' : 'Les deux valeurs suivantes valent'} au moins $${m}$ : on ${h === 2 ? 'la prend égale' : 'les prend égales'} à $${m}$.\n\nCes $${n - 1}$ valeurs ont pour somme $${h} \\times ${a} + ${h} \\times ${m} = ${h * (a + m)}$. Il reste $${S} - ${h * (a + m)} = ${R}$.\n\nLa série ${[...Array(h).fill(a), ...Array(h).fill(m), R].map((x) => `$${x}$`).join(' ; ')} convient : la plus grande valeur possible est $${R}$.`,
fautes: [{ a: String(S - a - m), m: `Tu as retiré le minimum et la médiane, une fois chacun. Il y a $${n}$ valeurs : que valent les autres ?` }, { a: String(h === 2 ? R - 2 : R - 6), m: 'As-tu choisi des valeurs toutes différentes ? L\'énoncé permet qu\'elles soient égales.' }, { a: String(S), m: 'C\'est la somme de toutes les valeurs. Elle se partage entre toutes.' }, { a: [String(S - h * a - m), String(S - h * m - a)], m: `Vérifie les rangs : dans la série rangée, combien de valeurs y a-t-il avant la médiane, et combien après ?` }, { a: String(S - (n - 1) * a), m: `Avec ce choix, toutes les autres valeurs sont égales à $${a}$. La médiane est-elle encore $${m}$ ?` }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S1"] = "722aea";
