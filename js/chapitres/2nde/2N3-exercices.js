// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2N3(tier) {
const xq = this._lyX('2N3', tier, [1, 5, 1, 0][tier - 1]);
if (xq) return xq;
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
if (tier === 1) {
const a = this.randInt(-9, 6);
const b = a + this.randInt(1, 9);
const kind = this.randInt(0, 5);
let ineq;
let ans;
let d;
if (kind <= 3) {
const lc = kind % 2 === 0;
const rc = kind >= 2;
ineq = `${a} ${lc ? '\\le' : '<'} x ${rc ? '\\le' : '<'} ${b}`;
ans = iv(lc, a, b, rc);
d = [iv(!lc, a, b, rc), iv(lc, a, b, !rc), iv(!lc, a, b, !rc), iv(lc, b, a, rc)];
} else if (kind === 4) {
const lc = Math.random() < 0.5;
ineq = `x ${lc ? '\\ge' : '>'} ${a}`;
ans = iv(lc, a, '+\\infty', false);
d = [iv(!lc, a, '+\\infty', false), iv(false, '-\\infty', a, lc), iv(false, '-\\infty', a, !lc)];
} else {
const rc = Math.random() < 0.5;
ineq = `x ${rc ? '\\le' : '<'} ${b}`;
ans = iv(false, '-\\infty', b, rc);
d = [iv(false, '-\\infty', b, !rc), iv(rc, b, '+\\infty', false), iv(!rc, b, '+\\infty', false)];
}
return this.makeMcq('2N3', 1, 'Traduire une inégalité en intervalle',
'Associer inégalités et crochets d\'un intervalle',
`Un réel $x$ convient si et seulement si $${ineq}$. Quel est l'ensemble des réels qui conviennent ?`,
`$${ans}$`, d.map((s) => `$${s}$`),
'Une inégalité large ($\\le$, $\\ge$) donne un crochet fermé ; une inégalité stricte ($<$, $>$) donne un crochet ouvert.',
'Du côté de l\'infini, le crochet est toujours ouvert.',
`$${ineq} \\iff x \\in ${ans}$.`
);
}
if (tier === 2 && Math.random() < 0.6) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const a = this.randNonZero(-12, 12);
let b = this.randNonZero(-12, 12);
while (b === a) b = this.randNonZero(-12, 12);
const dist = Math.abs(a - b);
return this.makeMcq('2N3', 2, 'Distance entre deux réels',
'Calculer $|a - b|$ comme une distance sur la droite graduée',
`Calculer la distance entre les réels $${a}$ et $${b}$, c'est-à-dire $|${a} - ${this.paren(b)}|$.`,
`$${dist}$`,
[`$${Math.abs(a + b) === dist ? dist + 2 : Math.abs(a + b)}$`, `$${a - b === dist ? -dist : a - b}$`, `$${Math.abs(a) + Math.abs(b) === dist ? dist + 1 : Math.abs(a) + Math.abs(b)}$`, `$${dist + 1}$`],
'La distance entre $a$ et $b$ vaut $|a - b|$, toujours positive.',
`Calcule d'abord la différence $${a} - ${this.paren(b)}$, puis prends sa valeur absolue.`,
`$|${a} - ${this.paren(b)}| = |${a - b}| = ${dist}$.`
);
}
const c = this.randNonZero(-8, 8);
const r = this.randInt(1, 9);
const absx = `|x ${this.formatSign(-c)}|`;
if (kind === 1) {
const large = Math.random() < 0.5;
const ans = iv(large, c - r, c + r, large);
return this.makeMcq('2N3', 2, 'Valeur absolue et intervalle',
'Interpréter $|x - c| \\le r$ comme une distance au centre $c$',
`Quel est l'ensemble des réels $x$ tels que $${absx} ${large ? '\\le' : '<'} ${r}$ ?`,
`$${ans}$`,
[`$${iv(large, -c - r, -c + r, large)}$`, `$${iv(large, c - r, c + r, large).replace(/^./, large ? ']' : '[').replace(/.$/, large ? '[' : ']')}$`, `$${iv(large, -r, r, large)}$`, `$${iv(large, c, c + r, large)}$`],
`$${absx}$ est la distance entre $x$ et $${c}$.`,
`Les réels à distance ${large ? 'au plus' : 'strictement inférieure à'} ${r} de $${c}$ forment un intervalle centré en $${c}$.`,
`$${absx} ${large ? '\\le' : '<'} ${r} \\iff ${c - r} ${large ? '\\le' : '<'} x ${large ? '\\le' : '<'} ${c + r}$, donc $x \\in ${ans}$.`
);
}
const ans = `S = \\{${c - r} ; ${c + r}\\}`;
return this._xa([`(${c - r};${c + r})`, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'], '2N3', 2, 'Équation avec valeur absolue',
'Résoudre $|x - c| = r$ par la distance',
`Résoudre dans $\\mathbb{R}$ l'équation $${absx} = ${r}$.`,
`$${ans}$`,
[`$S = \\{${-c - r} ; ${-c + r}\\}$`, `$S = \\{${c + r}\\}$`, `$S = \\{${-r} ; ${r}\\}$`, `$S = ${iv(true, c - r, c + r, true)}$`],
`$${absx} = ${r}$ signifie que la distance entre $x$ et $${c}$ vaut ${r}.`,
`Place-toi en $${c}$ et avance ou recule de ${r}.`,
`Les deux réels à distance ${r} de $${c}$ sont $${c} - ${r} = ${c - r}$ et $${c} + ${r} = ${c + r}$. Donc $${ans}$.`
);
}
if (tier === 3) {
const kind = this.randInt(0, 2);
const large = Math.random() < 0.5;
const op = large ? '\\le' : '<';
if (kind === 2) {
const ctx = this.randChoice([['la longueur', 'L', 'mm'], ['la masse', 'm', 'g'], ['le diamètre', 'D', 'mm']]);
const c10 = this.randInt(60, 300);
const r10 = this.randInt(1, 9);
const [cs, rs, low, high] = [c10, r10, c10 - r10, c10 + r10].map((v) => this.dec(v / 10));
const ans = iv(true, low, high, true);
return this.makeMcq('2N3', 3, 'Tolérance et valeur absolue',
'Traduire une tolérance $|x - c| \\le r$ par un intervalle',
`Une usine contrôle ${ctx[0]} $${ctx[1]}$ d'un produit, en ${ctx[2]}. Le produit est accepté lorsque $|${ctx[1]} - ${cs}| \\le ${rs}$. Quelles sont les valeurs acceptées pour $${ctx[1]}$ ?`,
`$${ans}$`,
[`$${iv(true, low, cs, true)}$`, `$${iv(true, cs, high, true)}$`, `$${iv(false, low, high, false)}$`, `$${iv(true, this.dec((c10 - 2 * r10) / 10), this.dec((c10 + 2 * r10) / 10), true)}$`, `$${iv(false, '-\\infty', low, true)} \\cup ${iv(true, high, '+\\infty', false)}$`],
`$|${ctx[1]} - ${cs}|$ est la distance entre $${ctx[1]}$ et la valeur visée $${cs}$.`,
`Les valeurs acceptées s'écartent d'au plus $${rs}$ de part et d'autre de $${cs}$, bornes comprises.`,
`$|${ctx[1]} - ${cs}| \\le ${rs} \\iff ${cs} - ${rs} \\le ${ctx[1]} \\le ${cs} + ${rs}$, donc $${ctx[1]} \\in ${ans}$.`
);
}
const c = this.randNonZero(-7, 7);
const r = this.randInt(1, 8);
const absAt = (t) => (t === 0 ? '|x|' : `|x ${this.formatSign(-t)}|`);
const absx = absAt(c);
if (kind === 0) {
const I = iv(large, c - r, c + r, large);
return this.makeMcq('2N3', 3, 'Traduire un intervalle par une valeur absolue',
'Associer un intervalle à son centre et à son rayon',
`Quelle inégalité caractérise l'appartenance du réel $x$ à l'intervalle $${I}$ ?`,
`$${absx} ${op} ${r}$`,
[`$${absAt(-c)} ${op} ${r}$`, `$${absx} ${op} ${2 * r}$`, `$${absAt(c - r)} ${op} ${r}$`, `$${absx} ${large ? '<' : '\\le'} ${r}$`, `$${absx} ${large ? '>' : '\\ge'} ${r}$`],
'Le centre d\'un intervalle est la moyenne de ses bornes ; son rayon est la moitié de sa longueur.',
`Ici, le centre vaut $\\dfrac{${c - r} + ${this.paren(c + r)}}{2}$. Regarde aussi si les bornes sont incluses.`,
`Le centre vaut $\\dfrac{${c - r} + ${this.paren(c + r)}}{2} = ${c}$ et le rayon vaut $\\dfrac{${c + r} - ${this.paren(c - r)}}{2} = ${r}$. Donc $x \\in ${I} \\iff ${absx} ${op} ${r}$.`
);
}
const absc = `|${c} - x|`;
const ans = iv(large, c - r, c + r, large);
return this.makeMcq('2N3', 3, 'Inéquation avec valeur absolue',
'Résoudre $|c - x| \\le r$ par la distance au centre $c$',
`Quel est l'ensemble des réels $x$ tels que $${absc} ${op} ${r}$ ?`,
`$${ans}$`,
[`$${iv(large, -c - r, -c + r, large)}$`, `$${iv(!large, c - r, c + r, !large)}$`, `$${iv(large, -r, r, large)}$`, `$${iv(large, c, c + r, large)}$`],
'La distance entre deux réels ne dépend pas de leur ordre : $|c - x| = |x - c|$.',
`On cherche les réels à distance ${large ? 'au plus' : 'strictement inférieure à'} $${r}$ de $${c}$, qui est le centre de l'intervalle.`,
`$${absc} = ${absx}$ et $${absx} ${op} ${r} \\iff ${c} - ${r} ${op} x ${op} ${c} + ${r}$, donc $x \\in ${ans}$.`
);
}
const a = this.randInt(-9, 2);
const c = a + this.randInt(1, 5);
const b = c + this.randInt(1, 5);
const d = b + this.randInt(1, 6);
const l1 = Math.random() < 0.5;
const r1 = Math.random() < 0.5;
const l2 = Math.random() < 0.5;
const r2 = Math.random() < 0.5;
const infinite = Math.random() < 0.3;
let I;
let J;
let inter;
let union;
if (infinite) {
I = iv(false, '-\\infty', b, r1);
J = iv(l2, c, '+\\infty', false);
inter = iv(l2, c, b, r1);
union = '\\mathbb{R}';
} else {
I = iv(l1, a, b, r1);
J = iv(l2, c, d, r2);
inter = iv(l2, c, b, r1);
union = iv(l1, a, d, r2);
}
const askInter = Math.random() < 0.55;
const ans = askInter ? inter : union;
const dist = askInter
? [iv(!l2, c, b, !r1), union, iv(l2, c, b, !r1), iv(!l2, c, b, r1), infinite ? '\\emptyset' : iv(l1, a, c, !l2)]
: [inter, infinite ? iv(false, '-\\infty', c, !l2) + ' \\cup ' + iv(r1 ? false : true, b, '+\\infty', false) : iv(!l1, a, d, !r2), infinite ? iv(l2, c, b, r1).replace(/./, ']') : iv(l1, a, d, !r2), infinite ? '\\emptyset' : iv(!l1, a, d, r2)];
return this.makeMcq('2N3', 2, askInter ? 'Intersection d\'intervalles' : 'Réunion d\'intervalles',
'Déterminer intersection et réunion d\'intervalles',
`On donne $I = ${I}$ et $J = ${J}$. Déterminer $I ${askInter ? '\\cap' : '\\cup'} J$.`,
`$${ans}$`, dist.map((s) => `$${s}$`),
askInter
? 'Représente $I$ et $J$ sur une même droite graduée, puis repère la zone colorée deux fois.'
: 'Représente $I$ et $J$ sur une même droite graduée, puis repère toute la zone colorée au moins une fois.',
askInter ? 'L\'intersection contient les réels appartenant aux DEUX intervalles à la fois.' : 'La réunion contient les réels appartenant à AU MOINS un des deux intervalles.',
`Sur la droite graduée, $I = ${I}$ et $J = ${J}$ se chevauchent entre $${c}$ et $${b}$. Donc $I ${askInter ? '\\cap' : '\\cup'} J = ${ans}$.`
);
},
_2N5_int(x) {
const [i, d] = this.dec(x, 2).split('{,}');
const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
return d ? `${g}{,}${d}` : g;
},
_x2N3ent() {
const a = this.randInt(-9, 5);
const b = a + this.randInt(2, 9);
const lc = Math.random() < 0.5;
const rc = Math.random() < 0.5;
let cnt = 0;
for (let x = a; x <= b; x++) if ((x > a || lc) && (x < b || rc)) cnt++;
const I = this._2nd_iv(lc, a, b, rc);
return this.makeExact('2N3', 1, 'Entiers d\'un intervalle',
'Déterminer si un nombre appartient à un intervalle',
`Combien de nombres entiers relatifs appartiennent à l'intervalle $I = ${I}$ ?`,
String(cnt),
'Un crochet tourné vers l\'intérieur inclut la borne, un crochet tourné vers l\'extérieur l\'exclut.',
`Liste les entiers de $${a}$ à $${b}$, puis retire les bornes exclues.`,
`De $${a}$ à $${b}$ il y a $${b - a + 1}$ entiers. ${lc ? `$${a}$ est inclus` : `$${a}$ est exclu`} et ${rc ? `$${b}$ est inclus` : `$${b}$ est exclu`}, donc $I$ contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N3cr(tier) {
const a = this.randInt(-9, 6);
const b = a + (tier >= 3 ? this.randInt(1, 11) : 2 * this.randInt(1, 6));
const c = (a + b) / 2;
const r = (b - a) / 2;
const large = Math.random() < 0.6;
const I = this._2nd_iv(large, a, b, large);
return this.makeExact('2N3', tier, 'Centre et rayon d\'un intervalle',
'Caractériser un intervalle par $|x - c| \\le r$',
`Déterminer les réels $c$ et $r$ tels que : $x \\in ${I} \\iff |x - c| ${large ? '\\le' : '<'} r$. Saisir $(c ; r)$.`,
`(${this._xd(c)};${this._xd(r)})`,
'$|x - c|$ est la distance entre $x$ et $c$ : $c$ est le centre de l\'intervalle.',
'Le centre est la moyenne des bornes ; le rayon est la moitié de la longueur.',
`$c = \\dfrac{${a} + ${this.paren(b)}}{2} = ${this.dec(c)}$ et $r = \\dfrac{${b} - ${this.paren(a)}}{2} = ${this.dec(r)}$. On a bien $${I} = ${large ? '[' : ']'}${this.dec(c)} - ${this.dec(r)} ; ${this.dec(c)} + ${this.dec(r)}${large ? ']' : '['}$ (bornes ${large ? 'incluses' : 'exclues'}).`,
{ instruction: 'Saisir (c ; r), par exemple (1,5;4).' });
},
_x2N3sqrt() {
let N = this.randInt(2, 99);
while (Number.isInteger(Math.sqrt(N))) N = this.randInt(2, 99);
let k = Math.floor(Math.sqrt(N * 100));
while (k * k > N * 100) k--;
while ((k + 1) * (k + 1) <= N * 100) k++;
const e = Math.floor(Math.sqrt(N));
return this.makeExact('2N3', 3, 'Encadrement d\'une racine carrée (balayage)',
'Encadrer $\\sqrt{N}$ d\'amplitude $0{,}1$ en comparant des carrés',
`On cherche le décimal $a$, avec un chiffre après la virgule, tel que $a \\le \\sqrt{${N}} < a + 0{,}1$. Donner $a$.`,
this._xd(k / 10),
`Commence par encadrer $\\sqrt{${N}}$ entre deux entiers consécutifs.`,
`Pour $a \\ge 0$ : $a \\le \\sqrt{${N}} \\iff a^2 \\le ${N}$. Teste $${e}{,}1$, $${e}{,}2$, … (balayage).`,
`$${e}^2 = ${e * e} \\le ${N} < ${(e + 1) ** 2} = ${e + 1}^2$. Puis $${this.dec(k / 10)}^2 = ${this.dec((k * k) / 100)} \\le ${N} < ${this.dec(((k + 1) * (k + 1)) / 100)} = ${this.dec((k + 1) / 10)}^2$, donc $${this.dec(k / 10)} \\le \\sqrt{${N}} < ${this.dec((k + 1) / 10)}$ et $a = ${this.dec(k / 10)}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 4,7.' });
},
_x2N3syn() {
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
const c = this.randNonZero(-6, 6);
const r = this.randInt(3, 8);
const s = c - r + this.randInt(1, 2 * r - 1);
const large = Math.random() < 0.5;
const up = Math.random() < 0.5;
const strict = Math.random() < 0.5;
const absx = `|x ${this.formatSign(-c)}|`;
const op = large ? '\\le' : '<';
const opS = up ? (strict ? '>' : '\\ge') : (strict ? '<' : '\\le');
const centre = iv(large, c - r, c + r, large);
const demi = up ? iv(!strict, s, '+\\infty', false) : iv(false, '-\\infty', s, !strict);
const res = up ? iv(!strict, s, c + r, large) : iv(large, c - r, s, !strict);
let cnt = 0;
for (let x = c - r; x <= c + r; x++) {
const inC = large ? Math.abs(x - c) <= r : Math.abs(x - c) < r;
const inD = up ? (strict ? x > s : x >= s) : (strict ? x < s : x <= s);
if (inC && inD) cnt++;
}
return this.makeExact('2N3', 4, 'Deux conditions sur un réel',
'Traduire des conditions par des intervalles et les combiner',
`Un réel $x$ vérifie à la fois $${absx} ${op} ${r}$ et $x ${opS} ${s}$. Combien de nombres entiers vérifient ces deux conditions ?`,
String(cnt),
'Traduis chaque condition par un intervalle, puis cherche l\'intersection des deux intervalles.',
`$${absx} ${op} ${r}$ signifie que $x$ est à une distance de $${c}$ ${large ? 'inférieure ou égale' : 'strictement inférieure'} à $${r}$ : écris l'intervalle correspondant.`,
`La première condition équivaut à $x \\in ${centre}$ et la seconde à $x \\in ${demi}$. L'intersection de ces deux intervalles est $${res}$, qui contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N3deux() {
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
const lo = this.randInt(-7, 3);
const hi = lo + this.randInt(2, 8);
const a = this.randInt(2, 5);
const b = this.randNonZero(-9, 9);
const e = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
const f = this.randNonZero(-9, 9);
const lgHi = Math.random() < 0.5;
const lgLo = Math.random() < 0.5;
const opHi = lgHi ? '\\le' : '<';
const opLo = lgLo ? '\\ge' : '>';
const opE = e > 0 ? opLo : (lgLo ? '\\le' : '<');
const e1 = this.poly([[a, 'x'], [b, '']]);
const e2 = this.poly([[e, 'x'], [f, '']]);
const ans = iv(lgLo, lo, hi, lgHi);
return this.makeMcq('2N3', 4, 'Deux inéquations à la fois',
'Résoudre deux inéquations et combiner leurs ensembles de solutions',
`Déterminer l'ensemble des réels $x$ vérifiant à la fois $${e1} ${opHi} ${a * hi + b}$ et $${e2} ${opE} ${e * lo + f}$.`,
`$${ans}$`,
[iv(!lgLo, lo, hi, lgHi), iv(lgLo, lo, hi, !lgHi), iv(!lgLo, lo, hi, !lgHi), iv(false, '-\\infty', lo, !lgLo), iv(!lgHi, hi, '+\\infty', false), '\\emptyset'].map((s) => `$${s}$`),
'Résous chaque inéquation séparément, puis cherche les réels qui vérifient les deux résultats.',
`La première inéquation équivaut à $${this.coefStr(a, 'x')} ${opHi} ${a * hi}$. Dans la seconde, regarde le signe du nombre par lequel tu divises.`,
`$${e1} ${opHi} ${a * hi + b} \\iff ${this.coefStr(a, 'x')} ${opHi} ${a * hi} \\iff x ${opHi} ${hi}$. De plus, $${e2} ${opE} ${e * lo + f} \\iff ${this.coefStr(e, 'x')} ${opE} ${e * lo} \\iff x ${opLo} ${lo}$${e < 0 ? ` (on divise par $${e}$, négatif : le sens de l'inégalité change)` : ''}. Donc $S = ${ans}$.`
);
},
_x2N3cnt() {
const a = this.randInt(-9, 0);
const c = a + this.randInt(1, 5);
const b = c + this.randInt(1, 6);
const d = b + this.randInt(1, 6);
const [l1, r1, l2, r2] = [0, 0, 0, 0].map(() => Math.random() < 0.5);
const askInter = Math.random() < 0.6;
const inI = (x) => (x > a || (x === a && l1)) && (x < b || (x === b && r1));
const inJ = (x) => (x > c || (x === c && l2)) && (x < d || (x === d && r2));
let cnt = 0;
for (let x = a; x <= d; x++) if (askInter ? inI(x) && inJ(x) : inI(x) || inJ(x)) cnt++;
const I = this._2nd_iv(l1, a, b, r1);
const J = this._2nd_iv(l2, c, d, r2);
const res = askInter ? this._2nd_iv(l2, c, b, r1) : this._2nd_iv(l1, a, d, r2);
return this.makeExact('2N3', 4, askInter ? 'Entiers d\'une intersection d\'intervalles' : 'Entiers d\'une réunion d\'intervalles',
'Déterminer intersection et réunion d\'intervalles',
`On donne $I = ${I}$ et $J = ${J}$. Combien de nombres entiers appartiennent à $I ${askInter ? '\\cap' : '\\cup'} J$ ?`,
String(cnt),
askInter ? 'Un réel est dans $I \\cap J$ s\'il est à la fois dans $I$ et dans $J$.' : 'Un réel est dans $I \\cup J$ s\'il est dans $I$ ou dans $J$ (au moins l\'un des deux).',
`Écris d'abord $I ${askInter ? '\\cap' : '\\cup'} J$ sous forme d'intervalle, puis compte ses entiers.`,
`Sur une droite graduée : $I ${askInter ? '\\cap' : '\\cup'} J = ${res}$. Cet intervalle contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2N3sig(tier) {
const e = this.randInt(-3, 4);
const k = this.randChoice([2, 3]);
let m;
do { m = this.randInt(100000, 999999); } while (m % 10 ** (6 - k) === 5 * 10 ** (5 - k));
const x = m * 10 ** (e - 5);
const ord = e;
const mr = Math.round(m / 10 ** (6 - k)) * 10 ** (6 - k);
const r = e <= 5 ? mr / 10 ** (5 - e) : mr * 10 ** (e - 5);
const D = Math.max(0, -(ord - k + 1));
const ctx = this.randChoice(['une masse (en g)', 'une longueur (en m)', 'une durée (en s)', 'un volume (en L)']);
return this.makeExact('2N3', tier, 'Arrondi et chiffres significatifs',
'Arrondir en donnant un nombre de chiffres significatifs adapté',
`Un calcul donne ${ctx} : $${Number.isInteger(Math.round(x * 1e9) / 1e9) ? this._2N5_int(Math.round(x)) : this.dec(x, 5 - e).replace(/^(\d+)(\d{3})/, '$1\\,$2')}$. Arrondir ce résultat à ${k} chiffres significatifs.`,
this._xd(r, D),
'Les chiffres significatifs se comptent à partir du premier chiffre non nul.',
`Repère le ${k === 2 ? 'deuxième' : 'troisième'} chiffre significatif, puis regarde le suivant pour arrondir.`,
`Les ${k} premiers chiffres significatifs, après arrondi, donnent $${this.dec(r, D)}$.`,
{ instruction: 'Saisir la valeur arrondie (virgule décimale), par exemple 0,0347.' });
},
_x2N3cmpDiff() {
let a, b, c, d;
do {
[a, b, c, d] = [this.randInt(1, 12), this.randInt(2, 12), this.randInt(1, 12), this.randInt(2, 12)];
} while (a * d === b * c || b === d || this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
return this.makeExact('2N3', 2, 'Comparer par la différence',
'Comparer deux nombres en étudiant le signe de leur différence',
`On pose $A = \\dfrac{${a}}{${b}}$ et $B = \\dfrac{${c}}{${d}}$. Calculer $A - B$ (fraction irréductible) ; on en déduira lequel est le plus grand.`,
this._xf(a * d - b * c, b * d),
'Réduis les deux fractions au même dénominateur.',
'Le signe de $A - B$ indique lequel des deux nombres est le plus grand.',
`$A - B = \\dfrac{${a * d} - ${b * c}}{${b * d}} = ${this.frac(a * d - b * c, b * d)}$, ${a * d - b * c > 0 ? 'positif : $A > B$' : 'négatif : $A < B$'}.`,
{ instruction: 'Saisir une fraction irréductible, par exemple -7/12.' });
},
_x2N3som() {
const a = this.randInt(-9, 6);
const b = a + this.randInt(1, 8);
let c, d;
do {
c = this.randInt(-9, 6);
d = c + this.randInt(1, 8);
} while (c === 0 || d === 0);
const op = Math.random() < 0.35 ? '<' : '\\le';
const kind = this.randInt(0, 2);
const k = this.randInt(2, 4);
const expr = kind === 0 ? 'x + y' : kind === 1 ? `x + ${k}y` : 'x - y';
const [m, n] = kind === 0 ? [a + c, b + d] : kind === 1 ? [a + k * c, b + k * d] : [a - d, b - c];
const yLow = kind === 0 ? c : kind === 1 ? k * c : -d;
const yHigh = kind === 0 ? d : kind === 1 ? k * d : -c;
const hint2 = kind === 0
? `Additionne membre à membre : commence par la borne inférieure, $${a} + ${this.paren(c)}$.`
: kind === 1
? `Multiplie d'abord l'encadrement de $y$ par $${k}$, qui est positif : le sens est conservé.`
: 'Multiplie d\'abord l\'encadrement de $y$ par $-1$ pour obtenir celui de $-y$ : le sens change.';
const prep = kind === 0 ? '' : kind === 1
? `En multipliant par $${k} > 0$ : $${yLow} ${op} ${k}y ${op} ${yHigh}$. `
: `En multipliant par $-1$ (le sens change) : $${yLow} ${op} -y ${op} ${yHigh}$. `;
return this.makeExact('2N3', 2, 'Somme d\'inégalités',
'Encadrer une somme à partir de deux encadrements',
`On sait que $${a} ${op} x ${op} ${b}$ et $${c} ${op} y ${op} ${d}$. En additionnant des inégalités de même sens, déterminer les réels $m$ et $n$ tels que $m ${op} ${expr} ${op} n$. Saisir $(m ; n)$.`,
`(${m};${n})`,
'On peut additionner membre à membre deux inégalités de même sens, mais on ne peut pas les soustraire.',
hint2,
`${prep}En additionnant membre à membre : $${a} + ${this.paren(yLow)} ${op} ${expr} ${op} ${b} + ${this.paren(yHigh)}$, soit $${m} ${op} ${expr} ${op} ${n}$. Donc $(m ; n) = (${m} ; ${n})$.`,
{ instruction: 'Saisir (m ; n), par exemple (-3;7).' });
},
_x2N3ext() {
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
const c = this.randNonZero(-7, 7);
const r = this.randInt(1, 8);
const absx = `|x ${this.formatSign(-c)}|`;
const large = Math.random() < 0.5;
const op = large ? '\\ge' : '>';
const ans = `${iv(false, '-\\infty', c - r, large)} \\cup ${iv(large, c + r, '+\\infty', false)}`;
return this.makeMcq('2N3', 4, 'Pour aller plus loin : inéquation avec valeur absolue',
'Résoudre $|x - c| > r$ : réunion de deux intervalles',
`*Pour aller plus loin.* Quel est l'ensemble des solutions de l'inéquation $${absx} ${op} ${r}$ ?`,
`$${ans}$`,
[`$${iv(large, c - r, c + r, large)}$`, `$${iv(false, '-\\infty', -c - r, large)} \\cup ${iv(large, -c + r, '+\\infty', false)}$`, `$${iv(false, '-\\infty', c - r, !large)} \\cup ${iv(!large, c + r, '+\\infty', false)}$`, `$${iv(large, c + r, '+\\infty', false)}$`],
`$${absx}$ est la distance entre $x$ et $${c}$.`,
`On cherche les réels ${large ? 'à distance au moins' : 'à distance strictement supérieure à'} ${r} de $${c}$ : ils sont « à l'extérieur ».`,
`$${absx} ${op} ${r} \\iff x ${large ? '\\le' : '<'} ${c - r}$ ou $x ${op} ${c + r}$. Donc $S = ${ans}$.`
);
},
_x2N3cmpQuot() {
let B, r, A;
do {
B = this.randChoice([20, 25, 40, 50, 80, 120, 150, 200]);
r = this.randChoice([0.5, 0.75, 1.2, 1.25, 1.5, 2, 2.5, 3, 0.8, 0.4]);
A = B * r;
} while (!Number.isInteger(A));
const ctx = this.randChoice([['La longueur d\'un trajet, en km,', 'celle d\'un trajet de référence'], ['Le nombre d\'abonnés d\'une chaîne', 'celui d\'une autre chaîne'], ['La durée d\'une vidéo, en secondes,', 'celle d\'une autre vidéo']]);
return this.makeExact('2N3', 2, 'Comparer par le quotient',
'Comparer deux quantités positives par leur rapport',
`${ctx[0]} vaut $A = ${A}$ et ${ctx[1]} vaut $B = ${B}$. Calculer le rapport $\\dfrac{A}{B}$.`,
this._xd(r),
'Pour deux nombres strictement positifs, on compare leur quotient à 1.',
`Calcule $${A} \\div ${B}$.`,
`$\\dfrac{A}{B} = ${A} \\div ${B} = ${this.dec(r)}$ : ${r > 1 ? `$A$ vaut $${this.dec(r)}$ fois $B$, donc $A > B$` : r < 1 ? `$A$ ne représente que $${this.dec(r)}$ fois $B$, donc $A < B$` : '$A = B$'}.`,
{ instruction: 'Saisir un nombre décimal, par exemple 1,25.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N3': { 1: ['_x2N3ent', '_x2N3sig'], 2: ['_x2N3cr', '_x2N3cmpDiff', '_x2N3cmpQuot', '_x2N3som', '_x2N3sig'], 3: ['_x2N3sqrt', '_x2N3cr'], 4: ['_x2N3syn', '_x2N3deux', '_x2N3cnt', '_x2N3ext'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N3() {
const fausse = pick([2, 3, 3, 4]), [a, b, c] = [rnd(2, 9), rnd(1, 8), rnd(2, 12)], s = a + b, d = fausse === 2 ? b - a : -s, v = Math.abs(d), cas = rnd(0, 1);
if (a === b || s === c || v === c) return this.erreur_2N3();
const [x, y] = fausse === 3 ? (cas ? [-s, -c] : [s, c]) : [v, -c], signe = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`), z = fausse === 4 ? c - s : x + y;
return {
type: 'calcul', sujet: 'valeur absolue', intro: `Voici le calcul ${de(nom())}.`, fausse,
lignes: [`$|-${a} - ${b}| - |-${c}|$`, `$= |${d}| - |-${c}|$`, `$= ${x} ${signe(y)}$`, `$= ${z}$`],
pourquoi: fausse === 2 ? `$-${a} - ${b} = -${s}$ : on part de $-${a}$ et on descend encore de $${b}$.` : fausse === 4 ? `$${s} - ${c} = ${s - c}$ : on ne peut pas échanger les deux termes d'une soustraction.`
: cas ? `Une valeur absolue est une distance, donc un nombre positif : $|-${s}| = ${s}$.` : `$|-${c}| = ${c}$, mais le signe « moins » placé devant les barres reste : on soustrait $${c}$.`,
correction: `$|-${s}| - |-${c}| = ${s} - ${c} = ${s - c}$.`,
demande: 'Quel est le résultat juste ?', reponse: s - c,
indice: 'Que mesure une valeur absolue sur la droite graduée ?', indice2: 'Compare chaque ligne à la précédente : le calcul entre les barres, puis les barres, puis la soustraction.'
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const frac = G.atelier.frac;
const par = G.atelier.par;
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const R = (x) => Math.round(x * 1e6) / 1e6, INF = Infinity;
const OP = (large) => (large ? '\\leqslant' : '<'), PO = (large) => (large ? '\\geqslant' : '>');
const iv = (g, a, b, d) => `${g ? '[' : ']'}${a === -INF ? '-\\infty' : nb(a)} ; ${b === INF ? '+\\infty' : nb(b)}${d ? ']' : '['}`;
const ivr = (g, a, b, d) => `${g ? '[' : ']'}${a === -INF ? '-∞' : rep(a)};${b === INF ? '+∞' : rep(b)}${d ? ']' : '['}`;
const va = (c, x = 'x') => (c === 0 ? `|${x}|` : `|${x} ${plus(-c)}|`);
const FI = '\n\n*Écrire un intervalle, par exemple ]-∞ ; 12].*', FU = '\n\n*Écrire un intervalle ou une réunion d\'intervalles, par exemple ]-15 ; 0] ∪ [17 ; 19[.*';
const crochet = (x, y, s, c) => L(x, y - 10, x, y + 10, { c, w: 3 }) + L(x - 0.5 * s, y - 10, x + 7 * s, y - 10, { c, w: 3 }) + L(x - 0.5 * s, y + 10, x + 7 * s, y + 10, { c, w: 3 });
const segments = (m, M, liste, plus = () => '') => {
const u = Math.min(30, (liste.length > 1 ? 268 : 296) / (M - m)), X = (v) => u * (v - m), seul = liste.length === 1, h = seul ? 20 : 20 + 34 * liste.length, x0 = -14, x1 = X(M) + 16;
let s = '', dit = `Droite graduée de ${txt(m)} à ${txt(M)}.`;
liste.forEach((I, i) => {
const y = 20 + 34 * i, a = I.a === -INF ? x0 : X(I.a), b = I.b === INF ? x1 - 8 : X(I.b);
if (!seul) s += [I.a, I.b].filter((v) => Math.abs(v) < INF).map((v) => L(X(v), y, X(v), h, { c: C.gris, w: 1, d: '3 4' })).join('') + (I.nom ? T(-26, y + 5, I.nom, { a: 'end', c: I.c, g: 700 }) : '');
s += L(a, y, b, y, { c: I.c, w: 5 }) + (I.a === -INF ? '' : crochet(a, y, I.g ? 1 : -1, I.c)) + (I.b === INF ? '' : crochet(b, y, I.d ? -1 : 1, I.c));
dit += ` ${I.nom || 'Trait épais'} : ${I.a === -INF ? 'depuis le bout gauche de la droite' : `de ${txt(I.a)}, crochet tourné vers la ${I.g ? 'droite' : 'gauche'},`} ${I.b === INF ? 'jusqu\'au bout droit de la droite' : `à ${txt(I.b)}, crochet tourné vers la ${I.d ? 'gauche' : 'droite'}`}.`;
});
s += fleche([x0, h], [x1, h], { c: C.encre, w: 1.5 });
for (let v = m; v <= M; v++) s += L(X(v), h - 5, X(v), h + 5, { w: 1.3 }) + T(X(v), h + 25, txt(v), { t: M - m > 11 ? 13 : 14 });
return fig(dit, s + plus(X, h));
};
const CROCHETS = 'Les bornes sont bonnes. Reprends-les une par une : un crochet tourné vers l\'intérieur prend la borne, un crochet tourné vers l\'extérieur la laisse dehors.';
const nombre = (s) => (/infty|∞/.test(s) ? (s[0] === '-' ? -INF : INF) : Number(s));
const lire = (t) => [...String(t).replace(/\{,\}|,/g, '.').replace(/\\\.|\\left|\\right/g, '').matchAll(/([[\]])\s*(-?[\d.]+|-\\infty|-∞)\s*;\s*(-?[\d.]+|\+\\infty|\+∞)\s*([[\]])/g)].map((m) => ({ g: m[1] === '[', a: nombre(m[2]), b: nombre(m[3]), d: m[4] === ']' }));
const memes = (I, J) => I.a === J.a && I.b === J.b;
const ivs = (q, l, reste) => {
if (!q.options) return l.map(([g, a, b, d, m]) => ({ a: ivr(g, R(a), R(b), d), m }));
const bon = q.options[q.correctIndex];
return q.options.filter((t) => t !== bon).map((t) => {
const J = lire(t), e = J.length === 1 && l.find(([g, a, b, d]) => J[0].g === g && J[0].d === d && Math.abs(J[0].a - a) < 1e-9 && Math.abs(J[0].b - b) < 1e-9);
return e ? { a: t, m: e[4] } : reste ? { a: t, m: reste } : null;
}).filter(Boolean);
};
const bornes = (I) => [[!I.g, I.a, I.b, I.d], [I.g, I.a, I.b, !I.d], [!I.g, I.a, I.b, !I.d]].filter(([g, a, b, d]) => !(g && a === -INF) && !(d && b === INF)).map((l) => [...l, CROCHETS]);
const bonne = (q) => lire(q.options ? q.options[q.correctIndex] : q.answer);
const LISTE = 'Écris la liste des entiers sur une ligne, puis regarde chaque borne : le crochet la prend-il ou la laisse-t-il dehors ?';
const autour = (n, m, e = 2) => ({ a: [...Array(2 * e + 1).keys()].map((k) => n + k - e).filter((k) => k >= 0 && k !== n).map(String), m });
const entiers = (I) => { let n = 0; for (let x = Math.ceil(I.a); x <= I.b; x++) if ((x > I.a || I.g) && (x < I.b || I.d)) n++; return n; };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2N3(q, o) {
const s = q.statement, N = () => o.nombres(s.replace(/\\mathbb|\*[^*]*\*/g, ''));
switch (q.title) {
case 'Traduire une inégalité en intervalle': {
const [I] = bonne(q);
return q.options.map((t) => {
const [J] = lire(t);
return { a: t, m: memes(I, J) ? 'Les bornes sont bonnes. Regarde le signe : avec $\\le$ ou $\\ge$, la borne est comprise ; avec $<$ ou $>$, elle ne l\'est pas.' : J.a > J.b ? 'La plus petite borne s\'écrit toujours à gauche, comme sur une droite graduée.' : 'Cet intervalle est de l\'autre côté de la borne. Choisis un nombre dedans et teste-le dans l\'inégalité.' };
});
}
case 'Entiers d\'un intervalle': return [autour(Number(q.answer), LISTE)];
case 'Arrondi et chiffres significatifs': {
const m = s.match(/: \$([^$]*)\$\. Arrondir ce résultat à (\d)/);
if (!m) return [];
const x = Number(m[1].replace(/\\,/g, '').replace(/\{,\}/g, '.')), k = Number(m[2]), cs = (n) => Number(x.toPrecision(n)), e = Math.floor(Math.log10(x)) - k + 1;
const vus = new Set([String(q.answer)]);
return [
{ a: [o.decimal(Math.floor(x / 10 ** e) * 10 ** e, 9)], m: 'Tu as coupé le nombre sans l\'arrondir. Regarde le chiffre qui suit : s\'il vaut $5$ ou plus, on arrondit au-dessus.' },
{ a: [k - 1, k + 1].filter((n) => n > 0).map((n) => o.decimal(cs(n), 9)), m: `Compte de nouveau les chiffres, à partir du premier qui n'est pas nul : il en faut $${k}$.` },
{ a: [o.decimal(Math.round(x * 10 ** k) / 10 ** k, 9)], m: `Tu as gardé $${k}$ chiffres après la virgule. Les chiffres significatifs se comptent à partir du premier chiffre non nul, même avant la virgule.` },
{ a: e > 0 ? [o.decimal(cs(k) / 10 ** e, 9)] : [], m: 'Des zéros manquent à la fin : ils gardent l\'ordre de grandeur. Compare ta réponse au nombre de départ.' }
].map((f) => ({ a: f.a.filter((t) => !vus.has(t) && vus.add(t)), m: f.m })).filter((f) => f.a.length);
}
case 'Intersection d\'intervalles': case 'Réunion d\'intervalles': {
const inter = /^Inter/.test(q.title), [B] = bonne(q), [I, J] = lire(s), bon = q.options[q.correctIndex];
const autre = inter ? 'C\'est la réunion : tous les nombres pris par l\'un ou l\'autre. On cherche ceux qui sont dans les deux à la fois.' : 'C\'est l\'intersection : les nombres communs. On cherche tous ceux qui sont dans l\'un ou dans l\'autre.';
const D = q.id && !I ? null : I && J && (inter ? { a: Math.min(I.a, J.a), b: Math.max(I.b, J.b) } : { a: Math.max(I.a, J.a), b: Math.min(I.b, J.b) });
return q.options.filter((t) => t !== bon).map((t) => {
const l = lire(t);
if (/emptyset|varnothing/.test(t)) return { a: t, m: inter ? 'Dessine les deux intervalles l\'un sous l\'autre : n\'ont-ils vraiment aucun nombre en commun ?' : 'La réunion contient déjà tous les nombres de $I$ : peut-elle être vide ?' };
if (/mathbb/.test(t) || (D && l.length === 1 && memes(l[0], D))) return { a: t, m: autre };
if (B && l.length === 1 && memes(l[0], B)) return { a: t, m: CROCHETS };
return { a: t, m: `Dessine $I$ et $J$ l'un sous l'autre, puis choisis un nombre dans l'intervalle que tu as pris : est-il ${inter ? 'dans les deux' : 'dans au moins l\'un des deux'} ?` };
});
}
case 'Intersection et réunion d\'intervalles':
return [{ a: ']-4 ; 7[', m: 'C\'est la réunion. On cherche les nombres qui sont dans les deux intervalles à la fois.' }, { a: ']-1 ; 3[', m: CROCHETS }, { a: '[3 ; 7[', m: 'Prends $5$, qui est dans ta réponse : est-il dans les deux intervalles ?' }]
.map((f) => ({ a: q.options.find((t) => t.replace(/\$/g, '') === f.a), m: f.m })).filter((f) => f.a);
case 'Valeur absolue et intervalle': case 'Inéquation avec valeur absolue': case 'Inéquation et distance': {
const [B] = bonne(q);
if (!B) return [];
const c = (B.a + B.b) / 2, r = (B.b - B.a) / 2, { g, d } = B, CO = 'Tu as pris le mauvais centre : $|x + 4|$ est la distance à $-4$, et $|x - 4|$ la distance à $4$.';
return ivs(q, [...bornes(B), [g, -c - r, -c + r, d, CO], [g, -r, r, d, 'Cet intervalle est centré en $0$ : il répondrait à une condition sur $|x|$. Quel nombre est au centre ici ?'],
[g, c, c + r, d, 'Tu n\'as avancé que d\'un côté. La distance se compte à gauche et à droite du centre.'], [g, c - r, c, d, 'Tu n\'as avancé que d\'un côté. La distance se compte à gauche et à droite du centre.'],
[false, -INF, c + r, d, 'La distance limite $x$ des deux côtés. Un nombre très négatif est-il proche du centre ?']],
'Pars du centre, puis avance du rayon à gauche et à droite : obtiens-tu ces bornes ?');
}
case 'Encadrement et inverse':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: /-5/.test(t) ? 'Tu as pris les opposés. L\'inverse de $2$ est $\\frac{1}{2}$, un nombre positif.' : /0/.test(t) ? 'L\'inverse de $5$ est bien $0{,}2$. Calcule aussi celui de $2$.' : 'Compare les deux bornes : la plus petite s\'écrit à gauche.' }));
case 'Tolérance et valeur absolue': {
const [B] = bonne(q), c = R((B.a + B.b) / 2), r = R((B.b - B.a) / 2);
return ivs(q, [...bornes(B), [true, B.a, c, true, 'La mesure peut aussi dépasser la valeur visée, dans la limite permise.'], [true, c, B.b, true, 'La mesure peut aussi être en dessous de la valeur visée, dans la limite permise.'],
[true, R(c - 2 * r), R(c + 2 * r), true, 'Tu as compté l\'écart permis deux fois de chaque côté.'], [true, -r, r, true, 'Ce sont les écarts permis. On demande les mesures elles-mêmes.']],
'Ces mesures s\'écartent trop de la valeur visée : ce sont celles que l\'usine refuse.');
}
case 'Traduire un intervalle par une valeur absolue': {
const [I] = lire(s), c = (I.a + I.b) / 2, r = (I.b - I.a) / 2, bon = q.options[q.correctIndex];
return q.options.filter((t) => t !== bon).map((t) => {
const m = t.replace(/\s/g, '').match(/\|x([+-]\d+)?\|(\\le|\\ge|<|>)(\d+)/), k = -(m[1] || 0), n = Number(m[3]);
return { a: t, m: k !== c ? (k === -c ? 'Vérifie le centre. Par exemple, $|x + 4|$ est la distance à $-4$, et non à $4$.' : 'Le centre est la moyenne des deux bornes. Ce n\'est pas une borne.')
: n !== r ? 'Tu as pris la longueur de l\'intervalle. Le rayon va du centre à une borne.' : /ge|>/.test(m[2]) ? 'Teste le centre de l\'intervalle dans ton inégalité : la vérifie-t-il ?' : 'Le centre et le rayon sont bons. Regarde si les bornes sont comprises dans l\'intervalle.' };
});
}
case 'Distance entre deux réels': {
const m = s.match(/les réels \$(-?\d+)\$ et \$(-?\d+)\$/), a = Number(m[1]), b = Number(m[2]), d = Math.abs(a - b), S = 'Vérifie le calcul entre les barres : soustraire un nombre négatif, c\'est ajouter son opposé. Place les deux nombres sur une droite.';
const l = [[-d, 'Une distance n\'est jamais négative : il reste à prendre la valeur absolue.'], [Math.abs(a + b), S], [Math.abs(a) + Math.abs(b), S]].filter(([v]) => v !== d);
return q.options ? q.options.filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: (l.find(([v]) => `$${v}$` === t) || [0, 'Compte les unités d\'un nombre à l\'autre sur une droite graduée.'])[1] })) : l.map(([v, t]) => ({ a: String(v), m: t }));
}
case 'Équation avec valeur absolue': {
const m = s.match(/\|x ([+-]) (\d+)\| = (\d+)/);
if (!m) return [];
const c = m[1] === '+' ? -m[2] : Number(m[2]), r = Number(m[3]);
const l = [[-c - r, r - c, 'Vérifie le centre. Par exemple, $|x + 4|$ est la distance à $-4$, et non à $4$.'], [-r, r, 'Ces deux nombres sont à la bonne distance de $0$. Mais l\'équation parle de la distance à un autre nombre.']];
if (!q.options) return l.map(([x, y, t]) => ({ a: `(${x};${y})`, m: t })).concat([{ a: `(${c + r};${c - r})`, m: 'Écris les deux nombres dans l\'ordre croissant : le plus petit en premier.' }, { a: `(${c};${r})`, m: 'Ce sont le centre et le rayon. Pars du centre et avance du rayon de chaque côté.' }]);
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: (l.find(([x, y]) => t.includes(`{${x} ; ${y}`)) || [0, 0, /\[/.test(t) ? 'Un intervalle contient une infinité de nombres. Ici, la distance est exactement égale au nombre donné.' : 'Un nombre peut être à cette distance du centre à droite, mais aussi à gauche.'])[2] }));
}
case 'Centre et rayon d\'un intervalle': {
const [I] = lire(s), c = (I.a + I.b) / 2, r = (I.b - I.a) / 2, w = (x, y) => `(${o.decimal(x)};${o.decimal(y)})`;
return [{ a: w(c, 2 * r), m: 'Le centre est bon. Le second nombre est la longueur de l\'intervalle : le rayon va du centre à une borne.' }, { a: w(I.a, I.b), m: 'Ce sont les bornes. On demande le nombre placé au milieu, puis sa distance à une borne.' },
{ a: w(-c, r), m: 'Le rayon est bon. Place les deux bornes sur une droite : de quel côté de $0$ se trouve leur milieu ?' }, { a: w(r, c), m: 'Tu as échangé les deux nombres : le centre s\'écrit en premier, le rayon en second.' }, { a: w(I.a + I.b, 2 * r), m: 'Tu as calculé la somme et la différence des bornes. Il reste à prendre la moitié de chacune.' }];
}
case 'Comparer par la différence': {
const [[a, b], [c, d]] = o.fractions(s);
return [{ a: o.fraction(c * b - a * d, b * d), m: 'Tu as calculé $B - A$. L\'ordre compte dans une soustraction.' }, ...(b === d ? [] : [{ a: o.fraction(a - c, b - d), m: 'Tu as soustrait les dénominateurs. Il faut d\'abord écrire les deux fractions avec le même dénominateur.' }]),
{ a: o.fraction(a * d + b * c, b * d), m: 'Tu as additionné les deux nombres. On compare avec leur différence.' }, { a: o.fraction(a * d, b * c), m: 'C\'est le quotient des deux nombres. Ici, on compare avec la différence.' }];
}
case 'Comparer par le quotient': {
const m = s.match(/A = (\d+)\$[\s\S]*B = (\d+)\$/);
return m ? [{ a: String(m[1] - m[2]), m: 'C\'est l\'écart entre les deux quantités. On demande leur rapport : combien de fois la seconde dans la première ?' }, { a: o.decimal(m[2] / m[1], 4), m: 'Tu as divisé dans l\'autre sens. Le numérateur est $A$.' }] : [];
}
case 'Somme d\'inégalités': {
const n = [...s.matchAll(/\$(-?\d+) (?:\\le|<) [xy] (?:\\le|<) (-?\d+)\$/g)].map((m) => [Number(m[1]), Number(m[2])]);
if (n.length < 2) return [];
const [[a, b], [c, d]] = n, k = Number((s.match(/x \+ (\d)y/) || [])[1] || 1);
if (/x - y/.test(s)) return [{ a: `(${a - c};${b - d})`, m: 'Tu as soustrait les inégalités membre à membre : ce n\'est pas permis. Encadre d\'abord $-y$, puis additionne.' }, { a: `(${a + c};${b + d})`, m: 'C\'est l\'encadrement de $x + y$. Ici, on cherche $x - y$ : encadre d\'abord $-y$.' }];
return [...(k === 1 ? [] : [{ a: `(${a + c};${b + d})`, m: 'C\'est l\'encadrement de $x + y$. Il faut d\'abord multiplier celui de $y$.' }, { a: `(${k * (a + c)};${k * (b + d)})`, m: `Tu as multiplié les deux encadrements par $${k}$. Seul $y$ est multiplié, pas $x$.` }]), { a: `(${a + d};${b + c})`, m: 'Additionne les deux bornes de gauche ensemble, puis les deux bornes de droite.' }];
}
case 'Encadrement d\'une racine carrée (balayage)': {
const n = Number(s.match(/sqrt\{(\d+)\}/)[1]), a = Math.floor(Math.sqrt(n * 100)) / 10;
return [{ a: o.decimal(R(a + 0.1)), m: 'Calcule le carré de ce nombre : dépasse-t-il le nombre placé sous la racine ?' }, { a: String(Math.floor(a)), m: 'L\'encadrement entre deux entiers est le début. Continue en avançant de $0{,}1$ en $0{,}1$.' },
{ a: o.decimal(n / 2), m: 'Tu as pris la moitié. La racine carrée est le nombre positif qui, multiplié par lui-même, redonne le nombre de départ.' }, { a: [2, 3, 4].map((k) => o.decimal(Math.sqrt(n), k)), m: 'Garde un seul chiffre après la virgule, avec un nombre qui ne dépasse pas la racine.' }];
}
case 'Deux conditions sur un réel': {
const m = s.match(/\|x ([+-]) (\d+)\| (\\le|<) (\d+)\$ et \$x (\\le|\\ge|<|>) (-?\d+)/);
if (!m) return [];
const c = m[1] === '+' ? -m[2] : Number(m[2]), r = Number(m[4]), l = m[3] !== '<', k = Number(q.answer), t = entiers({ g: l, a: c - r, b: c + r, d: l });
return [{ a: String(t), m: 'C\'est le nombre d\'entiers qui vérifient la première condition. Lesquels vérifient aussi la seconde ?' }, autour(k, LISTE, 1), { a: String(t - k), m: 'Tu as compté du mauvais côté de la seconde borne : teste l\'un de tes entiers dans la seconde condition.' }];
}
case 'Entiers d\'une intersection d\'intervalles': case 'Entiers d\'une réunion d\'intervalles': {
const [I, J] = lire(s), k = Number(q.answer), inter = /intersection/.test(q.title);
const E = { g: J.g, a: J.a, b: I.b, d: I.d }, U = { g: I.g, a: I.a, b: J.b, d: J.d };
return [{ a: String(entiers(inter ? U : E)), m: inter ? 'C\'est le nombre d\'entiers de la réunion. On demande les entiers communs aux deux intervalles.' : 'C\'est le nombre d\'entiers communs. On demande tous ceux qui sont dans l\'un ou dans l\'autre.' },
...(inter ? [] : [{ a: String(entiers(I) + entiers(J)), m: 'C\'est ce qu\'on obtient en additionnant les entiers de $I$ et ceux de $J$ : ceux qui sont dans les deux sont comptés deux fois.' }]), autour(k, LISTE, 1)];
}
case 'Deux inéquations à la fois': {
const [B] = bonne(q);
return ivs(q, [...bornes(B), [false, -INF, B.a, !B.g, 'Teste un nombre de ta réponse dans la seconde inéquation. Le sens change-t-il quand on divise ?'], [!B.d, B.b, INF, false, 'Teste un nombre de ta réponse dans la première inéquation.'],
[false, -INF, B.b, B.d, 'Ce sont les solutions de la première inéquation. Il faut aussi vérifier la seconde.'], [B.g, B.a, INF, false, 'Ce sont les solutions de la seconde inéquation. Il faut aussi vérifier la première.']],
'Teste un nombre compris entre les deux bornes que tu as trouvées : vérifie-t-il les deux inéquations ?');
}
case 'Pour aller plus loin : inéquation avec valeur absolue': {
const [P, Q] = bonne(q), c = (P.b + Q.a) / 2, r = (Q.a - P.b) / 2, l = P.d, u = (x, y, z) => `${ivr(false, -INF, x, z)}∪${ivr(z, y, INF, false)}`;
const A = 'Ce sont les nombres proches du centre. L\'inégalité demande ceux qui en sont loin.', D = 'Un seul côté ne suffit pas : on peut aussi être loin du centre de l\'autre côté.', M = 'Vérifie le centre. Par exemple, $|x + 4|$ est la distance à $-4$, et non à $4$.';
if (!q.options) return [{ a: [ivr(l, c - r, c + r, l), ivr(!l, c - r, c + r, !l)], m: A }, { a: [ivr(l, c + r, INF, false), ivr(false, -INF, c - r, l)], m: D }, { a: u(-c - r, r - c, l), m: M }, { a: u(c - r, c + r, !l), m: CROCHETS }];
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const J = lire(t); return { a: t, m: J.length === 1 ? (J[0].b === INF ? D : A) : J[0].b === c - r ? CROCHETS : M }; });
}
case 'Corriger l\'erreur : valeur absolue': {
const m = s.match(/\*\*Ligne 4\*\* : \$= (-?\d+)\$/);
return m ? [{ a: m[1], m: 'C\'est le résultat du travail faux. Reprends les lignes une par une, à partir de l\'énoncé.' }] : [];
}
case 'Trouver l\'erreur : valeur absolue':
return [{ a: ['1', '2', '3', '4'], m: 'Compare chaque ligne à la précédente : a-t-elle la même valeur ? L\'erreur est la première qui change le résultat.' }];
default: return [];
}
},
familles_2N3() {
const autres = (g, a, b, d) => [[!g, d], [g, !d], [!g, !d]].filter(([x, y]) => !(x && a === -INF) && !(y && b === INF)).map(([x, y]) => ivr(x, a, b, y));
return {
1: [
() => {
const [a, w] = [rnd(-6, 3), rnd(2, 6)], g = pick([true, false]), d = pick([true, false]), k = pick([0, 0, 0, 1, 2]);
const I = k === 0 ? [g, a, a + w, d] : k === 1 ? [g, a, INF, false] : [false, -INF, a, d], m = Math.min(a - 2, k === 2 ? a - 5 : 0), M = Math.max(k === 1 ? a + 6 : k === 0 ? a + w + 1 : a + 2, 1);
return exo({
title: 'Lire un intervalle sur une droite', skill: 'Passer d\'un dessin à un intervalle',
statement: `Quel intervalle est représenté en trait épais ?${segments(m, M, [{ g: I[0], a: I[1], b: I[2], d: I[3], c: C.bleu }])}${FI}`.replace(/\n\n(\*Écrire)/, '$1'),
answer: ivr(...I), answerType: 'intervalle',
hint1: 'Où commence le trait épais ? Où finit-il ? Regarde ensuite de quel côté chaque crochet est tourné.', hint2: k ? 'Un trait qui va jusqu\'au bout de la droite continue sans fin : on écrit $-\\infty$ ou $+\\infty$, avec un crochet tourné vers l\'extérieur.' : `Les bornes sont $${a}$ et $${a + w}$.`,
solution: `${[[I[1], I[0]], [I[2], I[3]]].filter(([v]) => Math.abs(v) < INF).map(([v, c]) => `En $${v}$, le crochet est tourné vers l'${c ? 'intérieur' : 'extérieur'} : $${v}$ est ${c ? 'inclus' : 'exclu'}.`).join('\n\n')}${k ? `\n\nLe trait continue sans fin vers la ${k === 1 ? 'droite' : 'gauche'}.` : ''}\n\nL'intervalle est $${iv(...I)}$.`,
fautes: [{ a: autres(...I), m: 'Les bornes sont bonnes. Regarde de nouveau chaque crochet du dessin : prend-il la borne, ou la laisse-t-il dehors ?' }]
.concat(k === 1 ? [{ a: [ivr(false, -INF, a, !g), ivr(false, -INF, a, g)], m: 'Tu as pris l\'autre côté. Choisis un nombre sur le trait épais : est-il dans ton intervalle ?' }] : k === 2 ? [{ a: [ivr(!d, a, INF, false), ivr(d, a, INF, false)], m: 'Tu as pris l\'autre côté. Choisis un nombre sur le trait épais : est-il dans ton intervalle ?' }] : [])
.concat(k ? [{ a: k === 1 ? [ivr(g, a, M, true), ivr(g, a, M, false)] : [ivr(true, m, a, d), ivr(false, m, a, d)], m: 'Le trait ne s\'arrête pas à la dernière graduation : il va jusqu\'au bout de la droite, sans crochet.' }] : [])
});
},
() => {
const a = rnd(-6, 2), b = a + rnd(3, 6), g = pick([true, false]), d = pick([true, false]), I = `$I = ${iv(g, a, b, d)}$`;
const x = (v) => `$${nb(R(v))}$`, dans = `est entre $${a}$ et $${b}$`;
const n = b >= 2 ? cherche(() => rnd(2, 60), (k) => !Number.isInteger(Math.sqrt(k)) && Math.sqrt(k) > a + 0.15 && Math.abs(Math.sqrt(k) - b) > 0.12 && Math.sqrt(k) < b + 2) : 0, h = 2 * rnd(a, b - 1) + 1, z = 2 * b + 1;
const bords = [{ t: x(a), v: g, p: `Le crochet en $${a}$ ${g ? 'prend' : 'laisse dehors'} la borne.` }, { t: x(b), v: d, p: `Le crochet en $${b}$ ${d ? 'prend' : 'laisse dehors'} la borne.` }];
const nombres = () => [
pick([{ t: x(b - 0.01), v: true, p: `$${nb(R(b - 0.01))}$ est juste avant $${b}$.` }, { t: x(b + 0.01), v: false, p: `$${nb(R(b + 0.01))} > ${b}$.` }]),
pick([{ t: x(a + 0.1), v: true, p: `$${nb(R(a + 0.1))}$ est juste après $${a}$.` }, { t: x(a - 0.1), v: false, p: `$${nb(R(a - 0.1))} < ${a}$.` }]),
pick([{ t: `$${frac(h, 2)}$`, v: true, p: `$${frac(h, 2)} = ${nb(h / 2)}$ ${dans}.` }, { t: `$${frac(z, 2)}$`, v: false, p: `$${frac(z, 2)} = ${nb(z / 2)}$, plus grand que $${b}$.` }]),
...(n ? [{ t: `$\\sqrt{${n}}$`, v: Math.sqrt(n) < b, p: `$\\sqrt{${n}} \\approx ${nb(Math.round(Math.sqrt(n) * 100) / 100)}$${Math.sqrt(n) < b ? ` ${dans}` : `, plus grand que $${b}$`}.` }] : [])];
const props = cherche(() => melange([...tire(bords, rnd(1, 2)), ...tire(nombres(), 3)]).slice(0, 4), (l) => l.some((e) => e.v) && l.some((e) => !e.v) && l.some((e) => bords.includes(e)));
return multi({
titre: 'Dans l\'intervalle ou dehors', competence: 'Dire si un nombre appartient à un intervalle', sujet: `On considère l'intervalle ${I}.`, question: 'Quels nombres appartiennent à $I$ ?', propositions: props,
indice: 'Place d\'abord chaque nombre par rapport aux deux bornes. Lesquels tombent exactement sur une borne ?', indice2: `Appartenir à $I$ veut dire vérifier $${a} ${OP(g)} x ${OP(d)} ${b}$. Donne une valeur approchée de chaque nombre.`
});
},
() => {
const [t, v, los, his, u, qui] = pick([
['Pour monter dans un manège, il faut mesurer {} et {}.', 't', [1.1, 1.2, 1.3, 1.4], [1.9, 1.95, 2], 'm', 'la taille, en mètres, d\'une personne acceptée'],
['Un colis au tarif B pèse {} et {}.', 'm', [1, 2, 3], [5, 7, 10], 'kg', 'la masse, en kilogrammes, d\'un colis à ce tarif'],
['Pour être vendue en « moyenne », une pomme doit avoir un diamètre qui mesure {} et {}.', 'd', [60, 65, 70], [75, 80, 85], 'mm', 'le diamètre, en millimètres, d\'une pomme « moyenne »'],
['Un vaccin se conserve à une température qui vaut {} et {}.', 'T', [2, 3], [6, 8], '°C', 'une température permise, en degrés Celsius'],
['Une glace se déguste à une température qui vaut {} et {}.', 'T', [-16, -15, -14], [-12, -11, -10], '°C', 'une température qui convient, en degrés Celsius']
]), a = pick(los), b = pick(his), g = pick([true, false]), d = pick([true, false]);
const A = `${g ? 'au moins' : 'plus de'} $${nb(a)}$ ${u}`, B = `${d ? 'au plus' : 'moins de'} $${nb(b)}$ ${u}`, dit = (x, y) => (x !== g && y !== d ? `Relis les deux conditions : $${nb(a)}$ convient-il ? Et $${nb(b)}$ ?` : `Relis la condition sur $${nb(x !== g ? a : b)}$ : ce nombre exact convient-il ?`);
return qcm({
title: 'Au moins, au plus, moins de', skill: 'Traduire une phrase par un intervalle',
statement: `${t.replace('{}', A).replace('{}', B)}\n\nOn note $${v}$ ${qui}. Quel est l'ensemble des valeurs possibles de $${v}$ ?`, bon: `$${iv(g, a, b, d)}$`,
faux: melange([[!g, d], [g, !d], [!g, !d]].map(([x, y]) => [`$${iv(x, a, b, y)}$`, dit(x, y)])),
hint1: `« Au moins » et « au plus » acceptent-ils le nombre lui-même ? Et « plus de », « moins de » ?`, hint2: `Teste les deux valeurs exactes, $${nb(a)}$ puis $${nb(b)}$, dans la phrase.`,
solution: `« ${A} » se traduit par $${v} ${PO(g)} ${nb(a)}$. Le nombre $${nb(a)}$ est ${g ? 'accepté' : 'refusé'}.\n\n« ${B} » se traduit par $${v} ${OP(d)} ${nb(b)}$. Le nombre $${nb(b)}$ est ${d ? 'accepté' : 'refusé'}.\n\nDonc $${v} \\in ${iv(g, a, b, d)}$.`
});
},
() => {
const a = rnd(-9, 9, [0]), k = pick([-1, -2, -3, -4, -5, -2, -3, 2, 3, 4]), add = Math.random() < 0.3, c = cherche(() => rnd(-9, 9, [0]), (x) => x !== -a), S = pick(['<', '>', '\\leqslant', '\\geqslant']), INV = { '<': '>', '>': '<', '\\leqslant': '\\geqslant', '\\geqslant': '\\leqslant' };
const e = add ? `x ${plus(c)}` : k === -1 ? '-x' : `${k}x`, v = add ? a + c : k * a, bon = !add && k < 0 ? INV[S] : S, op = add ? (c > 0 ? `ajoute $${c}$ aux deux membres` : `soustrait $${-c}$ aux deux membres`) : `multiplie les deux membres par $${k}$`, w = add ? a - c : -v;
const SENS = add ? 'Ajouter ou soustraire un même nombre décale tout du même côté. L\'ordre peut-il changer ?' : 'Le nombre de droite est bon. Vérifie le sens avec un essai : choisis une valeur de $x$ qui convient, et calcule.';
const VAL = add ? 'Fais la même opération des deux côtés de l\'inégalité.' : 'Vérifie le signe du produit à droite.';
return qcm({
title: 'Une opération sur une inégalité', skill: 'Savoir quand le sens d\'une inégalité change',
statement: `$x$ est un réel. Quelle inégalité équivaut à $x ${S} ${a}$ ?`, bon: `$${e} ${bon} ${v}$`,
faux: [[`$${e} ${INV[bon]} ${v}$`, SENS], [`$${e} ${bon} ${w}$`, VAL], [`$${e} ${INV[bon]} ${w}$`, `${VAL} Contrôle ensuite le sens avec un essai.`]],
hint1: `Quelle opération fait passer de $x$ à $${e}$ ? Garde-t-elle l'ordre des nombres ?`, hint2: `On ${op}.${add ? ' L\'ordre reste-t-il le même ?' : ' Le signe de ce nombre décide du sens.'}`,
solution: `On ${op}. ${add ? 'Le sens ne change jamais dans ce cas' : k < 0 ? 'Ce nombre est **négatif** : le sens de l\'inégalité change' : 'Ce nombre est **positif** : le sens est conservé'}.\n\n$${add ? `${a} ${plus(c)}` : `${k} \\times ${par(a)}`} = ${v}$, donc $${e} ${bon} ${v}$.`
});
},
() => {
const [e, v, F, h, s] = cherche(() => {
const a = rnd(2, 9), b = rnd(2, 12), c = rnd(2, 9), k = rnd(2, 5);
return pick([
() => [`|{-${a}}| - |{-${b}}|`, a - b, [[b - a, 'Tu as gardé les signes « moins » écrits entre les barres. La valeur absolue d\'un nombre négatif est son opposé, positif.'], [a + b, 'Les barres rendent positif chaque nombre qu\'elles entourent. Elles n\'effacent pas le signe « moins » placé entre elles.']], `$|{-${a}}| = ${a}$ et $|{-${b}}| = ${b}$.`, `$|{-${a}}| - |{-${b}}| = ${a} - ${b} = ${a - b}$.`],
() => [`|${a} - ${b}| - |{-${c}}|`, Math.abs(a - b) - c, [[a - b - c, 'Tu as gardé la première différence telle quelle. Une valeur absolue n\'est jamais négative.'], [a - b + c, 'Les barres ne sont pas des parenthèses : calcule chaque distance, puis soustrais.'], [Math.abs(a - b) + c, 'Le « moins » placé entre les deux valeurs absolues reste : seul le nombre entre les barres devient positif.'], [a + b - c, 'Entre les barres, on fait d\'abord la soustraction. On ne rend pas chaque nombre positif un par un.']], `$${a} - ${b} = ${a - b}$. Sa distance à $0$ est $${Math.abs(a - b)}$.`, `$|${a} - ${b}| - |{-${c}}| = |{${a - b}}| - ${c} = ${Math.abs(a - b)} - ${c} = ${Math.abs(a - b) - c}$.`],
() => [`-${k}|${a} - ${b}|`, -k * Math.abs(a - b), [[k * Math.abs(a - b), 'Le signe « moins » est devant les barres : il n\'est pas concerné par la valeur absolue.'], [-k * (a + b), 'Entre les barres, on fait d\'abord la soustraction. On ne rend pas chaque nombre positif un par un.'], [-k + Math.abs(a - b), `Entre $-${k}$ et la barre, il y a une multiplication, même si le signe n'est pas écrit.`]], `$|${a} - ${b}| = |{${a - b}}| = ${Math.abs(a - b)}$.`, `$-${k}|${a} - ${b}| = -${k} \\times |{${a - b}}| = -${k} \\times ${Math.abs(a - b)} = ${-k * Math.abs(a - b)}$.`],
() => [`|{-${c}}| + ${k}|${a} - ${b}|`, c + k * Math.abs(a - b), [[-c + k * Math.abs(a - b), `$|{-${c}}|$ est une distance : elle est positive.`], [c + k * (a - b), 'La différence entre les barres est négative, mais pas sa valeur absolue.'], [(c + k) * Math.abs(a - b), `La multiplication par $${k}$ passe avant l'addition.`]], `$|{-${c}}| = ${c}$ et $|${a} - ${b}| = ${Math.abs(a - b)}$.`, `$|{-${c}}| + ${k}|${a} - ${b}| = ${c} + ${k} \\times ${Math.abs(a - b)} = ${c + k * Math.abs(a - b)}$.`]
])().concat([a < b - 1]);
}, ([, x, l, , , ok]) => ok && x !== 0 && new Set([x, ...l.map((f) => f[0])]).size === l.length + 1);
return exo({
title: 'Calculer avec des valeurs absolues', skill: 'Calculer une valeur absolue', statement: `Calculer $${e}$.`, answer: String(v),
hint1: 'Une valeur absolue est une distance à $0$. Commence par ce qui est entre les barres.', hint2: h, solution: `Une valeur absolue est une distance : on calcule d'abord ce qui est entre les barres.\n\n${s}`, fautes: F.map(([a, m]) => ({ a: String(a), m }))
});
}
],
2: [
() => {
const cas = pick(['croise', 'croise', 'croise', 'dedans', 'loin', 'infini']), inter = cas === 'loin' ? false : cas === 'dedans' ? pick([true, false]) : pick([true, false]);
const p = cherche(() => [rnd(-6, 0), rnd(1, 3), rnd(1, 3), rnd(1, 3)], ([a, x, y, z]) => x + y + z <= 8 && a + x + y + z >= 1), P = [p[0], p[0] + p[1], p[0] + p[1] + p[2], p[0] + p[1] + p[2] + p[3]], [g, d, h, e] = [0, 0, 0, 0].map(() => pick([true, false]));
const gg = cas === 'infini' ? pick([1, 2]) : 0;
let I = cas === 'dedans' ? { a: P[0], b: P[3], g, d } : cas === 'loin' ? { a: P[0], b: P[1], g, d } : { a: P[0], b: P[2], g, d }, J = cas === 'dedans' ? { a: P[1], b: P[2], g: h, d: e } : cas === 'loin' ? { a: P[2], b: P[3], g: h, d: e } : { a: P[1], b: P[3], g: h, d: e };
if (gg === 1) I = { ...I, a: -INF, g: false }; if (gg === 2) J = { ...J, b: INF, d: false };
if (Math.random() < 0.5) [I, J] = [J, I];
const bas = I.a <= J.a ? I : J, haut = I.b >= J.b ? I : J, bas2 = I.a <= J.a ? J : I, haut2 = I.b >= J.b ? J : I;
const U = [bas.g, bas.a, haut.b, haut.d], X = [bas2.g, bas2.a, haut2.b, haut2.d], mot = inter ? '\\cap' : '\\cup';
const deux = cas === 'loin', [A, B] = I.a < J.a ? [I, J] : [J, I], ans = deux ? `${ivr(A.g, A.a, A.b, A.d)}∪${ivr(B.g, B.a, B.b, B.d)}` : ivr(...(inter ? X : U)), tex = deux ? `${iv(A.g, A.a, A.b, A.d)} \\cup ${iv(B.g, B.a, B.b, B.d)}` : iv(...(inter ? X : U));
const m = P[0] - 1, M = P[3] + 1;
return exo({
title: 'Deux intervalles sur une droite', skill: 'Lire une intersection ou une réunion sur un dessin',
statement: `Voici deux intervalles $I$ et $J$.${segments(m, M, [{ ...I, c: C.bleu, nom: 'I' }, { ...J, c: C.orange, nom: 'J' }])}Déterminer $I ${mot} J$.${FU}`, answer: ans, answerType: 'intervalle',
hint1: inter ? 'Un nombre de $I \\cap J$ est dans les deux intervalles à la fois. Où les deux traits sont-ils présents ensemble ?' : 'Un nombre de $I \\cup J$ est dans au moins l\'un des deux intervalles. Quelle partie de la droite est couverte ?',
hint2: `Le dessin donne $I = ${iv(I.g, I.a, I.b, I.d)}$ et $J = ${iv(J.g, J.a, J.b, J.d)}$.`,
solution: `On lit $I = ${iv(I.g, I.a, I.b, I.d)}$ et $J = ${iv(J.g, J.a, J.b, J.d)}$.\n\n${deux ? 'Les deux intervalles n\'ont aucun nombre commun : la réunion garde les deux morceaux.' : inter ? 'On garde les nombres couverts par les deux traits, avec les crochets lus sur le dessin.' : 'On garde tous les nombres couverts par au moins un trait. Les deux traits se chevauchent : il reste un seul morceau.'}\n\n$I ${mot} J = ${tex}$.`,
fautes: deux ? [{ a: ivr(...U), m: 'Entre les deux traits, il y a des nombres qui ne sont ni dans $I$, ni dans $J$ : ton intervalle les contient.' }]
: [{ a: ivr(...(inter ? U : X)), m: inter ? 'C\'est la réunion : tout ce qui est couvert. On cherche les nombres couverts deux fois.' : 'C\'est l\'intersection : les nombres couverts deux fois. On cherche tout ce qui est couvert.' }, { a: autres(...(inter ? X : U)), m: 'Les bornes sont bonnes. Pour chacune, regarde le crochet dessiné : la borne est-elle prise ou laissée dehors ?' }]
});
},
() => {
const petit = Math.random() < 0.6, [t, a] = cherche(() => {
if (Math.random() < 0.55) { const v = R(petit ? rnd(61, 97) / 100 : 1 + rnd(2, 45) / 100); return [nb(v), v]; }
const n = rnd(11, 40), k = rnd(1, 4); return petit ? [frac(n, n + k), n / (n + k), G.gcd(n, k)] : [frac(n + k, n), (n + k) / n, G.gcd(n, k)];
}, ([, , p]) => !p || p === 1);
const E = { 'a^3': a ** 3, 'a^2': a * a, a, '\\sqrt{a}': Math.sqrt(a), '\\dfrac{1}{a}': 1 / a }, l = tire(Object.keys(E), 3).sort((x, y) => E[x] - E[y]), W = (...i) => `$${i.map((k) => l[k]).join(' < ')}$`;
const S = petit ? 'plus petit' : 'plus grand', s = petit ? '<' : '>', D = [['a^2', `On multiplie $a ${s} 1$ par $a$ : $a^2 ${s} a$.`], ['a^3', `On multiplie $a ${s} 1$ par $a^2$ : $a^3 ${s} a^2$${l.includes('a^2') ? '' : `. Comme $a^2 ${s} a$, on a aussi $a^3 ${s} a$`}.`], ['\\sqrt{a}', `$\\sqrt{a} ${s} 1$. On multiplie par $\\sqrt{a}$ : $a ${s} \\sqrt{a}$.`], ['\\dfrac{1}{a}', `On divise $a ${s} 1$ par $a$ : $1 ${s} \\dfrac{1}{a}$. L'inverse est de l'autre côté de $1$.`]].filter(([k]) => l.includes(k)).map((x) => x[1]);
const ESSAI = `Fais un essai avec un nombre simple, ${petit ? 'comme $0{,}25$' : 'comme $4$'} : ses puissances, sa racine et son inverse se calculent de tête.`;
return qcm({
title: 'Ranger un nombre et ses puissances', skill: 'Comparer un nombre, son carré, son cube, sa racine et son inverse', statement: `**Pour aller plus loin** : on pose $a = ${t}$. Sans calculatrice, ranger ces trois nombres dans l'ordre croissant.`.replace('ces trois nombres', `$${l.slice().sort().join('$, $').replace(/, (?!.*, )/, ' et ')}$`),
bon: W(0, 1, 2), faux: [[W(2, 1, 0), 'Compare d\'abord $a$ à $1$. Multiplier un nombre positif par $a$ le rend-il plus grand, ou plus petit ?'], ...melange([[W(1, 0, 2), ESSAI], [W(0, 2, 1), ESSAI]])],
hint1: 'Tout dépend d\'une seule comparaison : $a$ est-il plus petit ou plus grand que $1$ ?', hint2: `Ici, $a$ est ${S} que $1$. ${ESSAI}`,
solution: `On a $a ${s} 1$, et $a$ est positif : multiplier ou diviser par $a$ ne change pas le sens d'une inégalité.\n\n${D.join('\n\n')}\n\nDonc ${W(0, 1, 2)}.`
});
},
() => {
const [t, v, cs, rs, u] = pick([
['La température $T$ d\'une salle, en °C, ', 'T', [18, 19, 20, 21], [1, 2, 3], '°C'], ['La température $T$ d\'un congélateur, en °C, ', 'T', [-18, -20, -22], [1, 2, 3], '°C'], ['La masse $m$ d\'un paquet de farine, en g, ', 'm', [500, 1000, 1500], [5, 10, 15], 'g'],
['La fréquence $f$ d\'une note, en Hz, ', 'f', [220, 330, 440], [2, 4, 5], 'Hz'], ['L\'altitude $z$ d\'un sous-marin, en m, ', 'z', [-150, -200, -80, -120], [5, 10, 20], 'm'], ['L\'altitude $z$ d\'un drone, en m, ', 'z', [40, 60, 100], [2, 5, 10], 'm']
]), c = pick(cs), r = pick(rs), k = pick([0, 1]), dit = [`s'écarte de $${nb(c)}$ ${u} **de moins de** $${r}$ ${u}`, `s'écarte de $${nb(c)}$ ${u} **d'au plus** $${r}$ ${u}`][k];
const O = ['<', '\\leqslant'], z = (x, o, n) => `$${va(x, v).replace(String(Math.abs(x)), nb(Math.abs(x)))} ${o} ${nb(n)}$`;
return qcm({
title: 'Un écart traduit par une valeur absolue', skill: 'Écrire une condition de distance avec une valeur absolue', statement: `${t}${dit}. Quelle inégalité traduit cette phrase ?`, bon: z(c, O[k], r),
faux: [[z(-c, O[k], r), `Remplace $${v}$ par $${nb(c)}$ : l'écart doit être nul. Est-ce le cas dans ton inégalité ?`], ...melange([[z(c, '>', r), `Remplace $${v}$ par $${nb(c)}$ : cette valeur vérifie-t-elle la phrase ? Et ton inégalité ?`], [z(r, O[k], Math.abs(c)), `Tu as échangé les rôles : la valeur de référence est $${nb(c)}$ ${u}, et l'écart se compte à partir d'elle.`], [z(c, O[1 - k], r), `Un écart d'exactement $${r}$ ${u} est-il permis par la phrase ?`]])],
hint1: `L'écart entre $${v}$ et un nombre $a$ est la distance $|${v} - a|$.`, hint2: `La valeur de référence est $${nb(c)}$. ${c < 0 ? 'Soustraire un nombre négatif revient à ajouter son opposé.' : 'Compare ensuite l\'écart au second nombre.'}`,
solution: `L'écart entre $${v}$ et $${nb(c)}$ est la distance $|${v} - ${c < 0 ? `(${nb(c)})` : nb(c)}|$${c < 0 ? `, c'est-à-dire $${va(c, v)}$` : ''}.\n\n« ${['De moins de', 'D\'au plus'][k]} » se traduit par le signe $${O[k]}$. L'inégalité est ${z(c, O[k], r)}.`
});
},
() => {
const [a, b, m, p] = cherche(() => [rnd(-5, 4), rnd(-3, 9), pick([-2, -3, -4, -5, -2, -3, 2, 3]), rnd(-9, 9, [0])], ([x, y, k, c]) => y > x + 1 && x * y !== 0 && k * (x + y) + 2 * c !== 0 && k * x + c !== 0 && k * y + c !== 0 && x !== -y && c !== k), g = pick([true, false]), d = pick([true, true, false]);
const f = (x) => m * x + p, neg = m < 0, I = neg ? [d, f(b), f(a), g] : [g, f(a), f(b), d];
return exo({
title: 'Encadrer une expression', skill: 'Encadrer une expression par une multiplication, puis une addition', statement: `Un réel $x$ vérifie $${a} ${OP(g)} x ${OP(d)} ${b}$. Quel est l'ensemble des valeurs que peut prendre $${m}x ${plus(p)}$ ?${FI}`, answer: ivr(...I), answerType: 'intervalle',
hint1: 'On construit l\'expression pas à pas : d\'abord la multiplication, ensuite l\'addition. Laquelle peut changer le sens ?', hint2: `En multipliant par $${m}$ : $${m * a} ${neg ? PO(g) : OP(g)} ${m}x ${neg ? PO(d) : OP(d)} ${m * b}$.`,
solution: `On multiplie par $${m}$, ${neg ? 'négatif : le sens change' : 'positif : le sens est conservé'}.\n\n$${m * a} ${neg ? PO(g) : OP(g)} ${m}x ${neg ? PO(d) : OP(d)} ${m * b}$\n\nOn ${p > 0 ? 'ajoute' : 'soustrait'} $${Math.abs(p)}$ partout : $${f(a)} ${neg ? PO(g) : OP(g)} ${m}x ${plus(p)} ${neg ? PO(d) : OP(d)} ${f(b)}$.\n\nL'ensemble cherché est $${iv(...I)}$.${neg && g !== d ? ' Chaque crochet suit sa borne.' : ''}`,
fautes: [...(neg ? [{ a: [ivr(g, f(a), f(b), d)], m: 'La première borne est plus grande que la seconde. Multiplier par un nombre négatif change le sens : récris l\'encadrement dans l\'ordre croissant.' }] : []),
...(neg && g !== d ? [{ a: ivr(g, f(b), f(a), d), m: `Les bornes sont bonnes. Mais elles ont changé de place : quel crochet accompagne celle qui vient de $x = ${a}$ ?` }] : []),
{ a: autres(...I).filter((t) => !neg || t !== ivr(g, f(b), f(a), d)), m: 'Les bornes sont bonnes. Pour chacune, retrouve la valeur de $x$ d\'où elle vient : cette valeur est-elle permise ?' },
{ a: neg ? [ivr(d, m * b, m * a, g)] : [ivr(g, m * a, m * b, d)], m: `C'est l'encadrement de $${m}x$. Il reste une opération.` },
{ a: neg ? [ivr(d, m * (b + p), m * (a + p), g)] : [ivr(g, m * (a + p), m * (b + p), d)], m: `Tu as ajouté avant de multiplier. Dans $${m}x ${plus(p)}$, la multiplication se fait d'abord.` }]
});
}
],
3: [
() => {
const M = pick([
() => { const L = R(rnd(201, 689) / 10), l = R(rnd(52, 98) / 10); return [`Une cour rectangulaire mesure $${nb(L)}$ m sur $${nb(l)}$ m. Quelle aire annoncer, en m² ?`, L, l, L * l, `${nb(L)} \\times ${nb(l)}`, 'm²', 'L\'aire est']; },
() => { const V = R(rnd(125, 895) / 10), [n, d] = pick([['fer', 7.9], ['cuivre', 8.9], ['aluminium', 2.7], ['zinc', 7.1]]); return [`Une pièce en ${n} a un volume de $${nb(V)}$ cm³. Un centimètre cube de ce métal pèse $${nb(d)}$ g. Quelle masse annoncer, en g ?`, V, d, V * d, `${nb(V)} \\times ${nb(d)}`, 'g', 'La masse est']; },
() => { const D = rnd(112, 486), t = R(rnd(16, 58) / 10); return [`Un train parcourt $${D}$ km en $${nb(t)}$ h. Quelle vitesse moyenne annoncer, en km/h ?`, D, t, D / t, `${D} \\div ${nb(t)}`, 'km/h', 'La vitesse est']; }
]), cs = (x, k) => Number(x.toPrecision(k));
const [e, A, B, v, calc, u, nom] = cherche(M, ([, x, y, z, , w]) => x * 10 % 10 !== 0 ? y * 10 % 10 !== 0 && cs(z, 3) !== cs(z, 2) && Math.abs(z / 10 ** Math.floor(Math.log10(z) - 1) % 1 - 0.5) > 0.06 && z > 60 : w === 'km/h' && x % 10 !== 0 && y * 10 % 10 !== 0 && z > 65 && z < 98 && cs(z, 3) !== cs(z, 2) && Math.abs(z % 1 - 0.5) > 0.06), r = cs(v, 2), po = 10 ** (Math.floor(Math.log10(v)) - 1), pas = v >= 1000 ? 'à la centaine' : v >= 100 ? 'à la dizaine' : 'à l\'unité';
const ecr = nb(Math.round(v * 100) / 100), eg = Math.abs(v - Math.round(v * 100) / 100) < 1e-9 ? '=' : '\\approx';
return exo({
title: 'Un résultat pas plus précis que les mesures', skill: 'Choisir le nombre de chiffres significatifs d\'un résultat', statement: `${e}\n\nArrondir avec autant de chiffres significatifs que la mesure qui en a **le moins**.`, answer: rep(r),
hint1: 'Compte les chiffres significatifs de chaque donnée, à partir du premier chiffre non nul.', hint2: `$${nb(A)}$ en a trois et $${nb(B)}$ en a deux. Le calcul donne $${calc} ${eg} ${ecr}$.`,
solution: `$${calc} ${eg} ${ecr}$.\n\n$${nb(A)}$ a trois chiffres significatifs, mais $${nb(B)}$ n'en a que deux : on en garde **deux**. Ici, cela revient à arrondir ${pas}.\n\n${nom} d'environ $${nb(r)}$ ${u}.`,
fautes: ((vus) => [[[v, Math.round(v * 100) / 100, Math.round(v * 1000) / 1000], 'C\'est ce qu\'affiche la calculatrice. Les mesures ne permettent pas d\'être aussi précis.'],
[[cs(v, 3), Math.round(v), Math.round(v * 10) / 10], 'Compte les chiffres significatifs des deux données, à partir du premier chiffre non nul. Laquelle en a le moins ?'],
[[Math.floor(v / po) * po], 'Tu as coupé le nombre sans l\'arrondir : regarde le chiffre qui suit.'], [v >= 100 ? [r / 10] : [], 'Remplace les chiffres supprimés avant la virgule par des zéros : le résultat garde le même ordre de grandeur.']
].map(([l, m]) => ({ a: [...new Set(l.map((x) => rep(R(x))))].filter((t) => !vus.has(t) && vus.add(t)), m })).filter((f) => f.a.length))(new Set([rep(r)]))
});
},
() => {
const [n1, n2, quoi, de] = pick([['le club A', 'le club B', 'adhérents', 'd\'adhérents'], ['le village A', 'le village B', 'habitants', 'd\'habitants'], ['la chaîne A', 'la chaîne B', 'abonnés', 'd\'abonnés'], ['la médiathèque A', 'la médiathèque B', 'inscrits', 'd\'inscrits']]), maj = (t) => t[0].toUpperCase() + t.slice(1), libre = Math.random() < 0.5;
const [a, q, x, y] = cherche(() => [rnd(4, 24) * 20, pick([1.5, 2, 2.5, 3, 4]), pick([1.1, 1.2, 1.25, 1.4, 1.5, 2]), pick([1.05, 1.1, 1.2, 1.25, 1.5])], ([A, Q, X, Y]) => Number.isInteger(R(A * X)) && Number.isInteger(R(A * Q * Y)) && X !== Y && R(A * (X - 1)) !== R(A * Q * (Y - 1)) && R(A * X) < R(A * Q * Y) && (libre || (X > Y) !== (X - 1 > Q * (Y - 1))));
const b = R(a * q), a2 = R(a * x), b2 = R(b * y), an = rnd(2012, 2018), an2 = an + rnd(5, 8), ga = a2 - a, gb = b2 - b, e1 = b - a, e2 = b2 - a2;
const ab = (n) => (n.startsWith('le ') ? `du ${n.slice(3)}` : `de ${n}`);
const propositions = cherche(() => {
const rq = pick([q, pick([1.5, 2, 2.5, 3, 4, 5])]), re = pick([e2, e1]);
return [
pick([{ t: `En nombre ${de}, ${n1} a gagné plus que ${n2}.`, v: ga > gb, p: `Les gains sont $${nb(a2)} - ${nb(a)} = ${nb(ga)}$ et $${nb(b2)} - ${nb(b)} = ${nb(gb)}$.` }, { t: `L'écart entre les deux a augmenté de $${an}$ à $${an2}$.`, v: e2 > e1, p: `L'écart passe de $${nb(b)} - ${nb(a)} = ${nb(e1)}$ à $${nb(b2)} - ${nb(a2)} = ${nb(e2)}$.` }]),
{ t: `Le nombre ${de} ${ab(n1)} a été multiplié par un plus grand nombre que celui ${ab(n2)}.`, v: x > y, p: `Les rapports sont $${nb(a2)} \\div ${nb(a)} = ${nb(x)}$ et $${nb(b2)} \\div ${nb(b)} = ${nb(y)}$.` },
{ t: `En $${an}$, ${n2} compte $${nb(rq)}$ fois le nombre ${de} ${ab(n1)}.`, v: rq === q, p: `$${nb(b)} \\div ${nb(a)} = ${nb(q)}$.` },
{ t: `En $${an2}$, ${n2} compte $${nb(re)}$ ${quoi} de plus que ${n1}.`, v: re === e2, p: `$${nb(b2)} - ${nb(a2)} = ${nb(e2)}$.` }];
}, (l) => l.some((z) => z.v) && l.some((z) => !z.v));
return multi({
titre: 'Écart ou rapport', competence: 'Comparer deux quantités par leur différence ou par leur rapport',
sujet: `Voici le nombre ${de} de deux ${n1.replace(/^l[ea] /, '').replace(/ A$/, '')}s.${tableau([['', `${an}`, `${an2}`], [maj(n1), `$${nb(a)}$`, `$${nb(a2)}$`], [maj(n2), `$${nb(b)}$`, `$${nb(b2)}$`]])}`, question: 'Quelles affirmations sont justes ?', propositions,
indice: 'Un écart se calcule par une soustraction, un rapport par une division. Que compare chaque phrase ?', indice2: `Pour ${n1}, le gain est $${nb(ga)}$ et le rapport est $${nb(a2)} \\div ${nb(a)} = ${nb(x)}$. Fais de même pour ${n2}.`
});
},
() => {
const c = rnd(-7, 7, [0]), r = rnd(1, 9), l = pick([true, false]), g = pick([true, false]), b = c + rnd(2, 8), k = pick([2, 3, 4, 5]), k0 = pick([0, 1, 2, 3]), S = (v) => (v < 0 ? `+ ${-v}` : `- ${v}`), le = (x) => (x ? '<=' : '<'), ge = (x) => (x ? '>=' : '>');
const [code, ans, tex, sol, F, h] = [
() => [`abs(x ${S(c)}) ${le(l)} ${r}`, ivr(l, c - r, c + r, l), iv(l, c - r, c + r, l), `La condition s'écrit $${va(c)} ${OP(l)} ${r}$ : la distance entre $x$ et $${c}$ est ${l ? 'au plus' : 'strictement inférieure à'} $${r}$.\n\nLes bornes sont $${c} - ${r} = ${c - r}$ et $${c} + ${r} = ${c + r}$.`,
[[ivr(l, -c - r, r - c, l), 'Vérifie le centre. Par exemple, `abs(x + 4)` est la distance à $-4$, et non à $4$.'], [[ivr(false, -INF, c + r, l)], 'Teste un nombre très négatif dans la condition : renvoie-t-elle `True` ?'], [autres(l, c - r, c + r, l), CROCHETS]], `\`abs(x ${S(c)})\` est la distance entre $x$ et $${c}$.`],
() => [`x ${ge(g)} ${c} and x ${le(l)} ${b}`, ivr(g, c, b, l), iv(g, c, b, l), `\`and\` veut dire « et » : les deux conditions sont vraies à la fois. C'est l'intersection de $${iv(g, c, INF, false)}$ et de $${iv(false, -INF, b, l)}$.`,
[[`${ivr(false, -INF, c, g)}∪${ivr(l, b, INF, false)}`, 'Teste un nombre de ta réponse dans les deux conditions.'], [autres(g, c, b, l), CROCHETS]], '`and` veut dire « et » : cherche une intersection.'],
() => [`x ${le(l)} ${c} or x ${ge(g)} ${b}`, `${ivr(false, -INF, c, l)}∪${ivr(g, b, INF, false)}`, `${iv(false, -INF, c, l)} \\cup ${iv(g, b, INF, false)}`, '`or` veut dire « ou » : au moins une des deux conditions est vraie. C\'est une réunion.',
[[[ivr(l, c, b, g), ivr(!l, c, b, !g)], 'Teste le milieu de ta réponse dans chacune des deux conditions : l\'une d\'elles est-elle vraie ?'], [[ivr(false, -INF, c, l), ivr(g, b, INF, false)], 'Avec `or`, une seule condition vraie convient. Tu n\'as traité qu\'une des deux.'], [`${ivr(false, -INF, c, !l)}∪${ivr(!g, b, INF, false)}`, CROCHETS]], '`or` veut dire « ou » : cherche une réunion.'],
() => [`${k * b} - ${k} * x ${ge(l)} 0`, ivr(false, -INF, b, l), iv(false, -INF, b, l), `On résout $${k * b} - ${k}x ${PO(l)} 0$, c'est-à-dire $-${k}x ${PO(l)} ${-k * b}$.\n\nOn divise par $-${k}$, négatif : le sens change, et $x ${OP(l)} ${b}$.`,
[[[ivr(l, b, INF, false), ivr(!l, b, INF, false)], 'Teste un nombre de ta réponse dans la condition. As-tu divisé par un nombre négatif ?'], [[ivr(false, -INF, b, !l)], CROCHETS], [[ivr(false, -INF, -b, l), ivr(l, -b, INF, false)], 'Vérifie le signe de la borne : la condition doit donner exactement $0$ pour cette valeur.']], `La condition s'écrit $${k * b} - ${k}x ${PO(l)} 0$.`]
][k0 === 3 && b <= 0 ? 0 : k0]();
return exo({
title: 'Un test écrit en Python', skill: 'Traduire une condition de programme par un intervalle', statement: `Voici une fonction Python.${programme(['def test(x):', `    return ${code}`], 'python')}Pour quels réels $x$ renvoie-t-elle \`True\` ?${/abs/.test(code) ? ' (`abs(x)` calcule la valeur absolue de `x`.)' : ''}${FU}`, answer: ans, answerType: 'intervalle',
hint1: 'La fonction renvoie `True` quand la condition écrite après `return` est vraie. Récris cette condition en mathématiques.', hint2: h, solution: `${sol}\n\nLa fonction renvoie \`True\` pour tous les réels $x$ de cet ensemble :\n\n$${tex}$`, fautes: F.map(([a, m]) => ({ a, m }))
});
},
() => {
const k = rnd(2, 9), n = rnd(2, 7), cas = pick([0, 1, 2]);
const NEG = [[`$-${n}a < -${n}b$`, false, `On multiplie par $-${n}$, négatif : le sens change.`], [`$-${n}a > -${n}b$`, true, `On multiplie par $-${n}$, négatif : le sens change bien.`]];
const D = [[`$a - b < 0$`, true, 'On soustrait $b$ aux deux membres de $a < b$.'], ['$a - b > 0$', false, 'On soustrait $b$ aux deux membres de $a < b$ : $a - b < 0$.']];
const F = [
[[[`$a + ${k} < b + ${k}$`, true, `On ajoute $${k}$ aux deux membres.`], [`$a - ${k} < b - ${k}$`, true, `On soustrait $${k}$ aux deux membres.`]], NEG, D, [['$a^2 < b^2$', false, 'Contre-exemple : $a = -3$ et $b = 1$. On a $-3 < 1$, mais $9 > 1$.'], ['$|a| < |b|$', false, 'Contre-exemple : $a = -3$ et $b = 1$. On a $-3 < 1$, mais $3 > 1$.']], [[`$${n}a < ${n + 1}b$`, false, `Contre-exemple : $a = -${n + 2}$ et $b = -${n + 1}$. On a $${n}a = -${n * (n + 2)}$ et $${n + 1}b = -${(n + 1) ** 2}$, plus petit.`]]],
[NEG, D, [['$a^2 < b^2$', true, 'Deux nombres positifs sont rangés comme leurs carrés.'], ['$\\sqrt{a} < \\sqrt{b}$', true, 'Deux nombres positifs sont rangés comme leurs racines carrées.']], [['$\\dfrac{1}{a} < \\dfrac{1}{b}$', false, 'On divise $a < b$ par $ab$, positif : $\\dfrac{1}{b} < \\dfrac{1}{a}$.'], ['$\\dfrac{1}{b} < \\dfrac{1}{a}$', true, 'On divise $a < b$ par $ab$, positif.']], [['$\\dfrac{a}{b} < 1$', true, 'On divise $a < b$ par $b$, positif.'], ['$\\dfrac{a}{b} > 1$', false, 'On divise $a < b$ par $b$, positif : $\\dfrac{a}{b} < 1$.']], [['$a < a^2$', false, 'Contre-exemple : $a = 0{,}5$, car $0{,}5^2 = 0{,}25$.'], ['$a^2 < ab$', true, 'On multiplie $a < b$ par $a$, positif.']]],
[NEG, [['$a^2 < b^2$', false, 'Contre-exemple : $a = -3$ et $b = -1$. On a $9 > 1$.'], ['$|a| > |b|$', true, 'Entre deux nombres négatifs, le plus petit est le plus éloigné de $0$.'], ['$|a| < |b|$', false, 'Contre-exemple : $a = -3$ et $b = -1$. On a $3 > 1$.']], [['$ab > 0$', true, 'Le produit de deux nombres négatifs est positif.'], ['$ab < 0$', false, 'Le produit de deux nombres négatifs est positif.']], [['$\\dfrac{a}{b} < 1$', false, 'On divise $a < b$ par $b$, négatif : le sens change, $\\dfrac{a}{b} > 1$.'], ['$\\dfrac{a}{b} > 1$', true, 'On divise $a < b$ par $b$, négatif : le sens change bien.']], [['$a + b < a$', true, 'On ajoute $a$ aux deux membres de $b < 0$.'], ['$a + b > b$', false, 'On ajoute $b$ aux deux membres de $a < 0$ : $a + b < b$.']]]
][cas];
const l = cherche(() => tire(F, 4).map(pick), (z) => { const v = z.filter((e) => e[1]).length; return v > 0 && v < 4; });
return multi({
titre: 'Toujours vrai quand a est plus petit que b', competence: 'Utiliser les règles sur l\'ordre, ou trouver un contre-exemple', sujet: ['$a$ et $b$ sont deux réels **quelconques** tels que $a < b$.', '$a$ et $b$ sont deux réels tels que $0 < a < b$.', '$a$ et $b$ sont deux réels tels que $a < b < 0$.'][cas], question: 'Quelles inégalités sont toujours vraies ?',
propositions: l.map(([t, v, p]) => ({ t, v, p })), indice: 'Pour chaque inégalité, cherche l\'opération faite sur $a < b$. Essaie aussi avec des nombres.', indice2: ['Essaie avec $a = -4$ et $b = 1$, puis avec deux nombres négatifs. Un seul essai qui échoue rejette l\'inégalité.', 'Essaie avec $a = 2$ et $b = 5$, puis avec $a = 0{,}1$ et $b = 0{,}2$.', 'Essaie avec $a = -4$ et $b = -2$. Quel est le signe du nombre par lequel tu multiplies ou divises ?'][cas]
});
}
],
4: [
() => {
const min = pick([true, false]), [a, b, c] = cherche(() => { const x = rnd(-12, 4), y = x + rnd(7, 24); return [x, y, R(rnd(2 * x + 2, 2 * y - 2) / 2)]; }, ([x, y, z]) => Math.abs(x + y - 2 * z) >= 2 && Math.min(z - x, y - z) >= 0.18 * (y - x) && z !== 0 && x !== 0 && y !== 0 && z - x !== 2 * (y - z) && y - z !== 2 * (z - x)), g = R(c - a), d = R(b - c), v = min ? Math.min(g, d) : Math.max(g, d), X = (z) => 280 * (z - a) / (b - a);
const dessin = fig(`Droite de ${txt(a)} à ${txt(b)}, avec le point d'abscisse ${txt(c)}. Il est à ${txt(g)} de l'extrémité gauche et à ${txt(d)} de l'extrémité droite.`, L(0, 40, 280, 40, { w: 2.5 }) + [a, b].map((z) => L(X(z), 30, X(z), 50, { w: 2.5 }) + T(X(z), 72, txt(z))).join('') + point([X(c), 40], C.rouge) + T(X(c), 72, txt(c), { c: C.rouge, g: 700, h: 1 }) + T(X(c) / 2, 28, txt(g), { c: C.bleu }) + T((X(c) + 280) / 2, 28, txt(d), { c: C.bleu }));
return exo({
title: 'Le rayon à ne pas dépasser', skill: 'Relier une valeur absolue et un intervalle non centré',
statement: min ? `Un robot roule sur un rail gradué en mètres, de $${a}$ à $${b}$. Il se trouve en $${nb(c)}$. On le programme pour que sa position $x$ vérifie toujours $${va(c).replace(String(Math.abs(c)), nb(Math.abs(c)))} \\leqslant r$.\n\nQuelle est la plus grande valeur de $r$, en mètres, pour laquelle il ne peut pas sortir du rail ?`
: `Un couloir est gradué en mètres, de $${a}$ à $${b}$. Une antenne placée en $${nb(c)}$ couvre tous les points d'abscisse $x$ tels que $${va(c).replace(String(Math.abs(c)), nb(Math.abs(c)))} \\leqslant r$.\n\nQuelle est la plus petite valeur de $r$, en mètres, pour laquelle tout le couloir est couvert ?`,
answer: rep(v), hint1: `La condition décrit un intervalle centré en $${nb(c)}$. Dessine le ${min ? 'rail' : 'couloir'} et place ce point.`, hint2: `Calcule la distance de $${nb(c)}$ à chacune des deux extrémités. Laquelle décide ?`,
solution: `Les distances aux extrémités sont $${nb(c)} - ${par(a)} = ${nb(g)}$ et $${b} - ${c < 0 ? `(${nb(c)})` : nb(c)} = ${nb(d)}$.${dessin}${min ? `Le robot peut aller à la distance $r$ des deux côtés. Il sort dès que $r$ dépasse la **plus petite** de ces distances.` : `L'antenne couvre la même longueur des deux côtés. Elle doit atteindre l'extrémité **la plus éloignée**.`}\n\nDonc $r = ${nb(v)}$ m.`,
fautes: [{ a: rep(min ? Math.max(g, d) : Math.min(g, d)), m: `Teste cette valeur de $r$ : écris l'intervalle obtenu et compare-le au ${min ? 'rail' : 'couloir'}, des deux côtés.` }, { a: rep((b - a) / 2), m: `C'est la moitié de la longueur. Elle conviendrait si le point était au milieu : est-ce le cas ?` }, { a: rep(b - a), m: 'C\'est la longueur totale. Le rayon se compte à partir du centre, qui n\'est pas une extrémité.' }]
});
},
() => {
const gauche = pick([true, false]), p = rnd(-8, 4), L2 = rnd(9, 12), n = rnd(3, 7), g = pick([true, false]), h = pick([true, false]), l = pick([true, false]);
const J = gauche ? [g, p, p + L2, h] : [h, p - L2, p, g], I = gauche ? `]-\\infty ; m${l ? ']' : '['}` : `${l ? '[' : ']'}m ; +\\infty[`, s = gauche ? 1 : -1, debut = g ? p : p + s, fin = debut + s * (n - 1), m = l ? fin : fin + s;
const liste = [...Array(n).keys()].map((i) => debut + s * i).sort((x, y) => x - y);
return exo({
title: 'Une borne inconnue', skill: 'Raisonner sur les bornes d\'une intersection', statement: `$m$ est un nombre **entier**. On pose $I = ${I}$ et $J = ${iv(...J)}$.\n\nPour quelle valeur de $m$ l'intersection $I \\cap J$ contient-elle exactement $${n}$ nombres entiers ?`, answer: String(m),
hint1: `Commence par $J$ : quel est le ${gauche ? 'plus petit' : 'plus grand'} entier qu'il contient ? Écris ensuite les suivants, en ${gauche ? 'montant' : 'descendant'}.`, hint2: `Les $${n}$ entiers cherchés vont de $${liste[0]}$ à $${liste[n - 1]}$. Le nombre $m$ est-il pris par le crochet de $I$ ?`,
solution: `$I \\cap J$ contient les ${gauche ? 'premiers' : 'derniers'} entiers de $J$. Le nombre $${p}$ est ${g ? 'inclus' : 'exclu'}, donc les $${n}$ entiers sont $${liste.join('$, $')}$.\n\n$I$ doit contenir $${fin}$, mais pas $${fin + s}$. Le crochet de $I$ ${l ? `prend $m$ : $m = ${m}$` : `laisse $m$ dehors : $m = ${m}$`}.`,
fautes: [{ a: [1, 2, 3].flatMap((e) => [String(m - e), String(m + e)]), m: `Fais l'essai : avec ta valeur de $m$, écris la liste des entiers de $I \\cap J$. Combien y en a-t-il ? Surveille les deux crochets.` }]
});
},
() => {
const [sujet, etapes, retenir] = pick([
['**Pour aller plus loin** : on veut démontrer que si $a > 0$ et $b > 0$, alors $\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$.', ['On développe : $(\\sqrt{a} + \\sqrt{b})^2 = a + 2\\sqrt{ab} + b$.', 'Comme $2\\sqrt{ab} > 0$, ce carré est plus grand que $a + b$.', 'Or $a + b$ est le carré de $\\sqrt{a + b}$. On vient donc de comparer deux carrés.', 'Deux nombres positifs sont rangés comme leurs carrés, d\'où $\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$.'], 'Pour comparer deux nombres positifs avec des racines, on compare leurs carrés.'],
['On veut démontrer que si $0 < a < b$, alors $a^2 < b^2$.', ['On calcule la différence des deux nombres à comparer : $b^2 - a^2$.', 'On factorise cette différence : $(b - a)(b + a)$.', 'D\'après l\'hypothèse $0 < a < b$, chacun de ces deux facteurs est positif.', 'Le produit de ces facteurs positifs est positif : $b^2 - a^2 > 0$.', 'On ajoute $a^2$ aux deux membres : $a^2 < b^2$.'], 'Pour comparer deux nombres, on étudie le signe de leur différence.'],
['On veut démontrer que si $a > 0$ et $b > 0$, alors $\\sqrt{ab} \\leqslant \\dfrac{a + b}{2}$.', ['On calcule la différence des deux nombres : $\\dfrac{a + b}{2} - \\sqrt{ab}$.', 'On la met au même dénominateur : $\\dfrac{a - 2\\sqrt{ab} + b}{2}$.', 'On reconnaît une identité remarquable au numérateur : $\\dfrac{(\\sqrt{a} - \\sqrt{b})^2}{2}$.', 'Un carré est positif ou nul, donc la différence l\'est aussi.', 'On conclut : $\\sqrt{ab} \\leqslant \\dfrac{a + b}{2}$.'], 'Un carré n\'est jamais négatif : c\'est souvent la clé d\'une inégalité.'],
['On veut démontrer que si $a < b$ et $c < 0$, alors $ac > bc$.', ['On calcule la différence des deux nombres à comparer : $ac - bc$.', 'On factorise cette différence : $c(a - b)$.', 'D\'après les hypothèses, chacun de ces deux facteurs est négatif.', 'Le produit de ces facteurs négatifs est positif : $ac - bc > 0$.', 'On ajoute $bc$ aux deux membres : $ac > bc$.'], 'Multiplier par un nombre négatif change le sens d\'une inégalité.'],
['**Pour aller plus loin** : on veut démontrer que si $0 < a < 1$, alors $a^3 < a^2 < a$.', ['On part de l\'hypothèse : $a < 1$, avec $a > 0$.', 'On multiplie les deux membres de cette hypothèse par $a$, positif : $a^2 < a$.', 'On multiplie encore les deux membres de cette nouvelle inégalité par $a$ : $a^3 < a^2$.', 'On réunit les deux inégalités obtenues : $a^3 < a^2 < a$.'], 'Multiplier par un nombre compris entre $0$ et $1$ rend un nombre positif plus petit.'],
['On veut démontrer que si $0 < a < b$, alors $\\dfrac{1}{b} < \\dfrac{1}{a}$.', ['On calcule la différence des deux nombres à comparer : $\\dfrac{1}{a} - \\dfrac{1}{b}$.', 'On la met au même dénominateur : $\\dfrac{b - a}{ab}$.', 'D\'après l\'hypothèse, le numérateur et le dénominateur de ce quotient sont positifs.', 'La différence est donc positive : $\\dfrac{1}{a} - \\dfrac{1}{b} > 0$.', 'On ajoute $\\dfrac{1}{b}$ aux deux membres : $\\dfrac{1}{b} < \\dfrac{1}{a}$.'], 'Deux nombres strictement positifs et leurs inverses sont rangés dans l\'ordre contraire.']
]);
return ordre({ titre: 'Une preuve sur l\'ordre à reconstituer', competence: 'Organiser une démonstration', sujet: `${sujet} Les étapes sont mélangées.`, etapes, retenir, redaction: true, indice: 'Cherche l\'étape qui ne s\'appuie que sur l\'énoncé, puis celle qui conclut.' });
},
() => {
const E = [...Array(41).keys()].map((i) => i - 20), [cd, v] = cherche(() => {
const c = rnd(-6, 6, [0]), r = rnd(4, 8), k = rnd(2, 6), t = rnd(-8, 8), s = pick([true, false]), a = rnd(-9, 6), w = rnd(2, 5), g = pick([true, false]), d = pick([true, false]), mu = pick([2, 2, 3, 5]), z = pick([0, 1]);
const l = [[`$${va(c)} \\leqslant ${r}$`, (x) => Math.abs(x - c) <= r], [`$-${k}x ${s ? '<' : '>'} ${-k * t}$`, (x) => (s ? x > t : x < t)], [`$x \\notin ${iv(g, a, a + w, d)}$`, (x) => !((g ? x >= a : x > a) && (d ? x <= a + w : x < a + w))],
mu === 2 ? [z ? '$x$ est impair' : '$x$ est pair', (x) => Math.abs(x % 2) === z] : [`$x$ est un multiple de $${mu}$`, (x) => x % mu === 0]];
return [l, E.filter((x) => l.every((q) => q[1](x)))];
}, ([l, S]) => S.length === 1 && S[0] !== 0 && l.every((q) => E.filter((x) => l.every((p) => p === q || p[1](x))).length > 1));
const x0 = v[0], AB = E.filter((x) => cd[0][1](x) && cd[1][1](x)), ABC = AB.filter(cd[2][1]);
return exo({
title: 'L\'entier caché', skill: 'Combiner plusieurs conditions sur un nombre', statement: `Un nombre **entier** $x$ vérifie ces quatre conditions.\n\n${cd.map(([t]) => `- ${t}`).join('\n')}\n\nQuel est ce nombre ?`, answer: String(x0),
hint1: 'Traduis chaque condition, puis élimine : commence par celle qui laisse le moins de nombres.', hint2: `Les deux premières conditions laissent les entiers de $${AB[0]}$ à $${AB[AB.length - 1]}$. As-tu changé le sens en divisant par un nombre négatif ?`,
solution: `Les entiers qui vérifient la première condition vont de $${E.filter(cd[0][1])[0]}$ à $${E.filter(cd[0][1]).pop()}$.\n\nLa deuxième se résout en divisant par un nombre négatif : le sens change. Il reste les entiers de $${AB[0]}$ à $${AB[AB.length - 1]}$.\n\nLa troisième laisse $${ABC.join('$, $')}$. La dernière ne garde que $x = ${x0}$.`,
fautes: cd.map(([, f], i) => ({ a: E.filter((x) => !f(x) && cd.slice(0, i).every((p) => p[1](x))).map(String), m: `Remplace $x$ par ton nombre dans la ${['première', 'deuxième', 'troisième', 'quatrième'][i]} condition : est-elle vérifiée ?` })).filter((f) => f.a.length)
});
},
() => {
const [o, ha, un, cs] = pick([['plaques de bois', 'L\'épaisseur', 'une plaque', [12, 15, 18, 22]], ['carreaux', 'L\'épaisseur', 'un carreau', [8, 9, 10, 11]], ['cubes en bois', 'L\'arête', 'un cube', [20, 25, 30, 40]], ['planchettes', 'L\'épaisseur', 'une planchette', [4, 5, 6, 7]]]), c = pick(cs), inv = Math.random() < 0.5;
const [n, r, M] = cherche(() => { const x = rnd(3, 14), y = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), z = inv ? R(rnd(8, 40) / 10) : R(x * y); return [x, y, z]; }, ([x, y, z]) => (inv ? z / y >= 4 && z / y <= 24 && Math.abs(z / y - Math.round(z / y)) > 0.05 : z <= 4 && z !== y && x !== c && Math.abs(z / c - y) > 0.02 && R(z * 10) === Math.round(z * 10))), q = R(M / r), k = Math.floor(q);
return exo({
title: 'Une marge pour chaque pièce', skill: 'Additionner des écarts pour garantir un résultat',
statement: inv ? `On empile des ${o}. ${ha} $e$ de chaque pièce, en mm, vérifie $|e - ${c}| \\leqslant ${nb(r)}$. On veut être **sûr** que la hauteur de la pile s'écarte d'au plus $${nb(M)}$ mm de celle qu'on aurait avec des pièces de $${c}$ mm exactement.\n\nCombien de pièces peut-on empiler au maximum ?`
: `On empile $${n}$ ${o}. ${ha} $e$ de chaque pièce, en mm, vérifie $|e - ${c}| \\leqslant r$. On veut être **sûr** que la hauteur $H$ de la pile vérifie $|H - ${n * c}| \\leqslant ${nb(M)}$.\n\nQuelle est la plus grande valeur possible pour $r$ ?`,
answer: inv ? String(k) : rep(r), hint1: 'Imagine le pire cas : toutes les pièces sont trop grandes, chacune du plus grand écart permis. Que vaut l\'écart total ?', hint2: inv ? `Avec $2$ pièces, l'écart total peut atteindre $2 \\times ${nb(r)} = ${nb(R(2 * r))}$ mm. Et avec $n$ pièces ?` : `Si chaque pièce s'écarte de $r$, la pile s'écarte de $${n} \\times r$.`,
solution: inv ? `Chaque pièce mesure entre $${nb(R(c - r))}$ et $${nb(R(c + r))}$ mm. On additionne les inégalités : pour $n$ pièces, l'écart total peut atteindre $n \\times ${nb(r)}$ mm.\n\nOn veut $${nb(r)}n \\leqslant ${nb(M)}$, c'est-à-dire $n \\leqslant ${nb(M)} \\div ${nb(r)}$.\n\n$${k} \\times ${nb(r)} = ${nb(R(k * r))}$ convient, mais $${k + 1} \\times ${nb(r)} = ${nb(R((k + 1) * r))}$ dépasse $${nb(M)}$. On peut empiler $${k}$ pièces au maximum.`
: `$${c} - r \\leqslant e \\leqslant ${c} + r$ pour chaque pièce. On additionne ces $${n}$ encadrements :\n\n$${n * c} - ${n}r \\leqslant H \\leqslant ${n * c} + ${n}r$\n\nOn a donc $|H - ${n * c}| \\leqslant ${n}r$, et cet écart peut être atteint. Il faut $${n}r \\leqslant ${nb(M)}$ : la plus grande valeur est $r = ${nb(M)} \\div ${n} = ${nb(r)}$ mm.`,
fautes: inv ? [{ a: String(k + 1), m: 'Calcule l\'écart total dans le pire cas avec ce nombre de pièces, et compare-le à l\'écart permis.' }, { a: [rep(Math.round(q * 10) / 10), rep(Math.round(q * 100) / 100)], m: 'Un nombre de pièces est entier. Quel entier garantit encore la condition ?' }, { a: String(k - 1), m: 'Avec ce nombre de pièces, la condition est garantie. Essaie d\'en ajouter.' }]
: [{ a: rep(M), m: 'C\'est l\'écart permis pour toute la pile. Si chaque pièce s\'écarte d\'autant, les écarts s\'ajoutent.' }, { a: rep(R(M * n)), m: 'Avec cet écart pour chaque pièce, celui de la pile serait bien plus grand. Dans quel sens faut-il faire l\'opération ?' }, { a: rep(Math.round(M / c * 100) / 100), m: 'Tu as divisé par la mesure d\'une pièce. C\'est le nombre de pièces qui compte.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N3"] = "722aea";
