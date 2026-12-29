// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTS1esp(tier) {
const n = this.randChoice([10, 12, 20, 25, 40, 50, 60, 100, 200]); const p = this.randChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]);
const E = Math.round(n * p * 100) / 100;
return this.makeExact('TS1', tier, 'Espérance d\'une loi binomiale',
'Connaître l\'espérance d\'une variable aléatoire de loi binomiale',
`On répète $${n}$ fois, de manière indépendante, une épreuve de Bernoulli dont la probabilité de succès est $${this.dec(p)}$. On note $X$ le nombre de succès. Calculer l'espérance $E(X)$.`,
this._xd(E),
'$X$ suit une loi binomiale $\\mathcal{B}(n ; p)$, dont l\'espérance est $E(X) = np$.',
`Ici $n = ${n}$ et $p = ${this.dec(p)}$.`,
`$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$, donc $E(X) = np = ${n} \\times ${this.dec(p)} = ${this.dec(E)}$.`,
{ instruction: 'Saisir la valeur exacte (entier ou nombre décimal).' });
},
_xTS1zero(tier) {
const n = this.randInt(3, 6); const p = this.randInt(1, 9) / 10; const all = Math.random() < 0.5;
const v = all ? p ** n : (1 - p) ** n;
const base = all ? this.dec(p) : this.dec(1 - p);
return this.makeExact('TS1', tier, 'Probabilité de n\'obtenir que des succès ou aucun',
'Calculer $P(X = 0)$ et $P(X = n)$ pour une loi binomiale',
`La variable aléatoire $X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$. Calculer $P(X = ${all ? n : 0})$.`,
this._xd(v, 6),
`$P(X = k) = \\binom{n}{k}p^k(1 - p)^{n - k}$ ; ici $\\binom{${n}}{${all ? n : 0}} = 1$.`,
`$P(X = ${all ? n : 0}) = ${base}^{${n}}$.`,
`Un seul chemin de l'arbre ${all ? `comporte $${n}$ succès` : 'ne comporte aucun succès'} : $P(X = ${all ? n : 0}) = ${all ? `${this.dec(p)}^{${n}}` : `(1 - ${this.dec(p)})^{${n}} = ${base}^{${n}}`} = ${this.dec(v, 6)}$.`,
{ instruction: this._XDEC });
},
_xTS1pascal(tier) {
const n = this.randInt(6, 12); const k = this.randInt(1, n - 2);
const a = this._TGSX_binom(n, k); const b = this._TGSX_binom(n, k + 1);
return this.makeExact('TS1', tier, 'Relation de Pascal',
'Utiliser la relation de Pascal entre coefficients binomiaux',
`On donne $\\binom{${n}}{${k}} = ${a}$ et $\\binom{${n}}{${k + 1}} = ${b}$. En déduire $\\binom{${n + 1}}{${k + 1}}$ sans calculatrice.`,
String(a + b),
'Relation de Pascal : $\\binom{n}{k} + \\binom{n}{k + 1} = \\binom{n + 1}{k + 1}$.',
`$\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}}$.`,
`D'après la relation de Pascal, $\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}} = ${a} + ${b} = ${a + b}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTS1sig(tier) {
const [n, p, s] = this.randChoice([[100, 0.5, 5], [16, 0.5, 2], [36, 0.5, 3], [64, 0.5, 4], [100, 0.2, 4], [100, 0.1, 3], [25, 0.2, 2], [400, 0.2, 8], [150, 0.4, 6], [48, 0.25, 3], [192, 0.25, 6], [900, 0.1, 9], [225, 0.2, 6], [196, 0.5, 7]]);
const ctx = this.randChoice([
[`On pose $${n}$ fois la même question, chaque fois à une autre personne ; les réponses sont indépendantes et chacune est « oui » avec la probabilité $${this.dec(p)}$. On note $X$ le nombre de « oui ».`, 'réponse « oui »'],
[`Un jeu en ligne est joué $${n}$ fois, de façon indépendante ; chaque partie est gagnée avec la probabilité $${this.dec(p)}$. On note $X$ le nombre de parties gagnées.`, 'partie gagnée'],
[`Un standard reçoit $${n}$ appels indépendants ; chaque appel aboutit à une vente avec la probabilité $${this.dec(p)}$. On note $X$ le nombre de ventes.`, 'vente']
]);
const V = Math.round(n * p * (1 - p) * 100) / 100;
return this.makeExact('TS1', tier, 'Écart type d\'une loi binomiale',
'Modéliser par une loi binomiale et calculer son écart type',
`${ctx[0]} Calculer l'écart type $\\sigma(X)$.`,
String(s),
`Reconnais une loi binomiale ($${n}$ épreuves de Bernoulli indépendantes, succès : ${ctx[1]}), puis utilise $V(X) = np(1 - p)$ et $\\sigma(X) = \\sqrt{V(X)}$.`,
`$V(X) = ${n} \\times ${this.dec(p)} \\times ${this.dec(1 - p)}$.`,
`$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$. Donc $V(X) = ${n} \\times ${this.dec(p)} \\times ${this.dec(1 - p)} = ${this.dec(V)}$ et $\\sigma(X) = \\sqrt{${this.dec(V)}} = ${s}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_TGSX_binom(n, k) {
let r = 1;
for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
return Math.round(r);
},
gen_TS1(tier) {
const xq = this._lyX('TS1', tier, [2, 1, 2, 4][tier - 1]); if (xq) return xq;
const P = (x) => this.dec(x);
if (tier === 1 && Math.random() < 0.35) {
const ctx = this.randChoice([
[(n) => `On lance ${n} fois un dé équilibré à six faces et on note $X$ le nombre de « 6 » obtenus.`, 1, 6],
[(n) => `On lance ${n} fois une pièce équilibrée et on note $X$ le nombre de « pile » obtenus.`, 1, 2],
[(n) => `Une urne contient 3 boules rouges et 7 boules noires. On tire ${n} fois une boule avec remise et on note $X$ le nombre de boules rouges obtenues.`, 3, 10],
[(n) => `Un QCM comporte ${n} questions indépendantes ayant chacune 4 réponses dont une seule juste. Un candidat répond au hasard ; $X$ est le nombre de bonnes réponses.`, 1, 4],
[(n) => `Un dé équilibré à six faces est lancé ${n} fois ; $X$ compte le nombre de résultats multiples de 3.`, 1, 3]
]);
const n = this.randInt(5, 20);
const p = this.frac(ctx[1], ctx[2]);
const pp = (a, b) => `$\\mathcal{B}\\left(${a} ; ${b}\\right)$`;
return this._Tx(this.makeMcq('TS1', 1, 'Reconnaître une loi binomiale',
'Identifier un schéma de Bernoulli et les paramètres de la loi binomiale',
`${ctx[0](n)} Cette variable aléatoire suit une loi binomiale. Quels sont ses paramètres $n$ et $p$ ?`,
pp(n, p),
[pp(n, this.frac(ctx[2] - ctx[1], ctx[2])), pp(p, n), pp(n + 1, p), pp(ctx[2], this.frac(1, n))].filter((x, i, arr) => x !== pp(n, p) && arr.indexOf(x) === i),
'On répète des épreuves de Bernoulli identiques et indépendantes : $n$ est le nombre de répétitions.',
'$p$ est la probabilité du succès lors d\'une seule épreuve.',
`Chaque épreuve n'a que deux issues (succès / échec), on la répète $${n}$ fois de façon identique et indépendante, et $X$ compte les succès. Le succès a pour probabilité $${p}$ à chaque épreuve, donc $X$ suit la loi ${pp(n, p)}.`
), [n, this._Tq(ctx[1], ctx[2])], 'Saisir le couple (n ; p), $p$ sous forme de fraction irréductible.');
}
if (tier === 1) {
const n = this.randChoice([4, 6, 7, 8, 9, 10]);
const k = this.randInt(2, n - 2);
const c = this._TGSX_binom(n, k);
const fact = (m) => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
const B = (v) => `$\\binom{${n}}{${k}} = ${v}$`;
const num = Array.from({ length: k }, (_, i) => n - i).join(' \\times ');
const den = Array.from({ length: k }, (_, i) => k - i).join(' \\times ');
const ctx = this.randInt(0, 1) === 0
? `Calculer le coefficient binomial $\\binom{${n}}{${k}}$.`
: `On répète ${n} fois de façon indépendante une épreuve de Bernoulli. Combien de chemins de l'arbre comportent exactement ${k} succès ? (On donnera la valeur de $\\binom{${n}}{${k}}$.)`;
return this.makeMcq('TS1', 1, 'Coefficients binomiaux',
"Calculer $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$",
ctx, B(c),
[B(fact(n) / fact(n - k)), B(n * k), B(c + n), B(this._TGSX_binom(n, k - 1) === c ? c * 2 : this._TGSX_binom(n, k - 1))],
"$\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}$.",
`$\\binom{${n}}{${k}} = \\frac{${num}}{${den}}$.`,
`$\\binom{${n}}{${k}} = \\frac{${num}}{${den}} = ${c}$.`
);
}
if (tier === 2) {
let n; let k; let p; let val;
do {
n = this.randInt(3, 6); k = this.randInt(0, n); p = this.randInt(1, 9) / 10;
val = this._TGSX_binom(n, k) * p ** k * (1 - p) ** (n - k);
} while (val < 0.01);
const fmt = (x) => (this.isDecimal(x, 3) ? `= ${this.dec(x, 3)}` : `\\approx ${this.dec(x, 3)}`);
const A = (x) => `$P(X = ${k}) ${fmt(x)}$`;
const c = this._TGSX_binom(n, k);
const q = 1 - p;
const cands = [p ** k * q ** (n - k), c * p ** (n - k) * q ** k, c * p ** k, c * q ** (n - k), 1 - val,
k + 1 <= n ? this._TGSX_binom(n, k + 1) * p ** (k + 1) * q ** (n - k - 1) : null,
k >= 1 ? this._TGSX_binom(n, k - 1) * p ** (k - 1) * q ** (n - k + 1) : null, p * k / n, val / 2]
.filter((x) => x !== null && x > 0.0005 && x < 0.9995 && this.dec(x, 3) !== this.dec(val, 3))
.filter((x, i, arr) => arr.findIndex((y) => this.dec(y, 3) === this.dec(x, 3)) === i).map(A);
return this.makeMcq('TS1', 2, 'Probabilité avec la loi binomiale',
"Appliquer $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$",
`La variable aléatoire $X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. Calculer $P(X = ${k})$ (arrondir au millième si nécessaire).`,
A(val), cands,
"$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.",
`Ici $\\binom{${n}}{${k}} = ${c}$, $p = ${P(p)}$ et $1 - p = ${P(1 - p)}$.`,
`$P(X = ${k}) = \\binom{${n}}{${k}} \\times ${P(p)}^{${k}} \\times ${P(1 - p)}^{${n - k}} = ${c} \\times ${P(p)}^{${k}} \\times ${P(1 - p)}^{${n - k}} ${fmt(val)}$.`.replace(/\^\{1\}/g, '').replace(/ \\times [0-9{},]+\^\{0\}/g, '')
);
}
if (tier === 3) {
if (Math.random() < 0.5) {
const n = this.randChoice([10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200]);
const pc = this.randChoice([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]);
const p = pc / 100; const q = (100 - pc) / 100;
const E = n * pc / 100; const Va = n * pc * (100 - pc) / 10000;
const C = (a, b) => `$(n ; p) = (${P(a)} ; ${P(b)})$`;
const good = C(n, p);
const cand = [[n, q], [E / q, q], [2 * n, p / 2], [n / 2, 2 * p], [Va / p, p], [n + 10, p], [n + 20, q]]
.filter(([m, r]) => Math.abs(m - Math.round(m)) < 1e-9 && r > 0 && r < 1)
.map(([m, r]) => C(Math.round(m), Math.round(r * 1000) / 1000));
const wrongs = cand.filter((w, i, arr) => w !== good && arr.indexOf(w) === i);
return this._Tx(this.makeMcq('TS1', 3, 'Retrouver les paramètres d\'une loi binomiale',
'Déterminer $n$ et $p$ à partir de $E(X)$ et de $V(X)$',
`La variable aléatoire $X$ suit une loi binomiale $\\mathcal{B}(n ; p)$, avec $E(X) = ${P(E)}$ et $V(X) = ${P(Va)}$. Déterminer $n$ et $p$.`,
good, wrongs,
'Pour $X \\sim \\mathcal{B}(n ; p)$, $E(X) = np$ et $V(X) = np(1-p)$ : le quotient $\\frac{V(X)}{E(X)}$ ne dépend que de $p$.',
`$1 - p = \\frac{V(X)}{E(X)} = ${P(Va)} \\div ${P(E)}$. Déduis-en $p$, puis $n$ à l'aide de $E(X) = np$.`,
`$\\frac{V(X)}{E(X)} = \\frac{np(1-p)}{np} = 1 - p$, donc $1 - p = \\frac{${P(Va)}}{${P(E)}} = ${P(q)}$ et $p = ${P(p)}$. Puis $np = ${P(E)}$ donne $n = \\frac{${P(E)}}{${P(p)}} = ${n}$. Vérification : $${n} \\times ${P(p)} \\times ${P(q)} = ${P(Va)}$.`
), [n, this._Tq(pc, 100)], 'Saisir le couple (n ; p), par exemple (20;0,3).');
}
const ctx = this.randChoice([
[(n) => `On lance ${n} fois un dé équilibré à six faces et on note $X$ le nombre de « 6 » obtenus.`, 1, 6],
[(n) => `On lance ${n} fois une pièce équilibrée et on note $X$ le nombre de « pile » obtenus.`, 1, 2],
[(n) => `Une urne contient 3 boules rouges et 7 boules noires. On tire ${n} fois une boule avec remise et on note $X$ le nombre de boules rouges obtenues.`, 3, 10],
[(n) => `Un QCM comporte ${n} questions indépendantes ayant chacune 4 réponses dont une seule juste. Un candidat répond au hasard ; $X$ est le nombre de bonnes réponses.`, 1, 4],
[(n) => `Un dé équilibré à six faces est lancé ${n} fois ; $X$ compte le nombre de résultats multiples de 3.`, 1, 3]
]);
const [, a, b] = ctx;
const n = this.randInt(6, 40);
const V = (num, den) => `$V(X) = ${this.frac(num, den)}$`;
const good = V(n * a * (b - a), b * b);
const wrongs = [V(n * a, b), V(n * a * a, b * b), V(n * (b - a), b), V(n * a * (b - a), b), V(n * n * a * (b - a), b * b)]
.filter((w, i, arr) => w !== good && arr.indexOf(w) === i);
return this._Tx(this.makeMcq('TS1', 3, 'Variance d\'une loi binomiale en situation',
'Identifier les paramètres, puis appliquer $V(X) = np(1-p)$',
`${ctx[0](n)} Calculer la variance $V(X)$.`,
good, wrongs,
'Reconnais un schéma de Bernoulli : $X$ suit une loi binomiale $\\mathcal{B}(n ; p)$, et $V(X) = np(1-p)$.',
`Ici $n = ${n}$ ; détermine la probabilité $p$ du succès lors d'une seule épreuve, puis calcule $np(1-p)$.`,
`On répète $${n}$ fois, de façon identique et indépendante, une épreuve à deux issues dont le succès a pour probabilité $${this.frac(a, b)}$ : $X$ suit la loi $\\mathcal{B}\\left(${n} ; ${this.frac(a, b)}\\right)$. Donc $V(X) = ${n} \\times ${this.frac(a, b)} \\times ${this.frac(b - a, b)} = ${this.frac(n * a * (b - a), b * b)}$.`
), this._Tq(n * a * (b - a), b * b), 'Saisir la valeur exacte : entier ou fraction irréductible (par exemple 25/6).');
}
const fam = this.randInt(1, 4);
if (fam === 4) {
const alpha = this.randChoice([0.05, 0.1]);
const lo = alpha / 2; const hi = 1 - alpha / 2;
let n; let p; let cum; let a; let b; let shown;
do {
n = this.randChoice([20, 25, 30, 40, 50]);
p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
let s = 0;
cum = [];
for (let k = 0; k <= n; k++) { s += this._TGSX_binom(n, k) * p ** k * (1 - p) ** (n - k); cum.push(s); }
a = cum.findIndex((x) => x > lo);
b = cum.findIndex((x) => x >= hi);
shown = [...new Set([a - 1, a, a + 1, b - 1, b, b + 1])].sort((u, v) => u - v);
} while (a < 1 || b >= n || b - a < 3 || shown.some((k) => Math.abs(cum[k] - lo) < 2e-4 || Math.abs(cum[k] - hi) < 2e-4));
const C = (k) => `P(X \\le ${k}) \\approx ${this.dec(cum[k], 4)}`;
const I = (u, v) => `$[${u} ; ${v}]$`;
const v = cum[b] - cum[a - 1];
return this._Tx(this.makeMcq('TS1', 4, 'Intervalle pour une loi binomiale',
"Déterminer $[a ; b]$ tel que $P(a \\le X \\le b) \\ge 1 - \\alpha$ avec des seuils à $\\frac{\\alpha}{2}$",
`$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. On donne : ${shown.map((k) => `$${C(k)}$`).join(' ; ')}. On cherche un intervalle $[a ; b]$ tel que $P(a \\le X \\le b) \\ge ${P(1 - alpha)}$, en laissant au plus $${P(lo)}$ de probabilité de chaque côté : $a$ est le plus petit entier tel que $P(X \\le a) > ${P(lo)}$ et $b$ le plus petit entier tel que $P(X \\le b) \\ge ${P(hi)}$. Déterminer $a$ et $b$.`,
I(a, b),
[I(a - 1, b), I(a + 1, b), I(a, b - 1), I(a, b + 1)],
'La fonction $k \\mapsto P(X \\le k)$ est croissante : repère le premier rang où chaque seuil est franchi.',
`$${C(a - 1)} \\le ${P(lo)}$ et $${C(a)} > ${P(lo)}$, donc $a = ${a}$. Procède de même pour $b$ avec le seuil $${P(hi)}$.`,
`$${C(a - 1)} \\le ${P(lo)} < ${C(a)}$, donc $a = ${a}$. $${C(b - 1)} < ${P(hi)} \\le ${C(b)}$, donc $b = ${b}$. On vérifie : $P(${a} \\le X \\le ${b}) = P(X \\le ${b}) - P(X \\le ${a - 1}) \\approx ${this.dec(v, 3)}$, qui est bien supérieur ou égal à $${P(1 - alpha)}$.`
), [a, b], 'Saisir le couple (a ; b).');
}
if (fam === 1) {
const p = this.randChoice([0.02, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
const s = this.randChoice([0.9, 0.95, 0.99]);
let n = 1;
while (1 - (1 - p) ** n < s - 1e-12) n++;
return this.makeMcq('TS1', 4, 'Nombre minimal de répétitions',
"Résoudre $1 - (1-p)^n \\ge s$ à l'aide du logarithme",
`On répète de façon indépendante une épreuve dont la probabilité de succès est $${P(p)}$. Quel nombre minimal $n$ de répétitions faut-il pour que la probabilité d'obtenir au moins un succès soit supérieure ou égale à $${P(s)}$ ?`,
`$n = ${n}$`,
[n - 1, n + 1, Math.ceil(s / p - 1e-9), n + 2].filter((v, i, arr) => v >= 2 && v !== n && arr.indexOf(v) === i).map((v) => `$n = ${v}$`),
"Si $X \\sim \\mathcal{B}(n ; p)$, $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1-p)^n$.",
`Résous $${P(1 - p)}^n \\le ${P(1 - s)}$ en appliquant $\\ln$ (attention : $\\ln(${P(1 - p)}) < 0$).`,
`$P(X \\ge 1) = 1 - ${P(1 - p)}^n \\ge ${P(s)} \\iff ${P(1 - p)}^n \\le ${P(1 - s)} \\iff n \\ge \\frac{\\ln(${P(1 - s)})}{\\ln(${P(1 - p)})} \\approx ${this.dec(Math.log(1 - s) / Math.log(1 - p), 2)}$. Le plus petit entier convenable est $n = ${n}$.`
);
}
const fmt = (x) => (this.isDecimal(x, 3) ? `= ${this.dec(x, 3)}` : `\\approx ${this.dec(x, 3)}`);
let n; let p; let q; let val; let cands;
do {
n = this.randInt(4, 12);
p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
q = 1 - p;
const p0 = q ** n; const p1 = n * p * q ** (n - 1);
val = fam === 2 ? 1 - p0 : p0 + p1;
cands = (fam === 2
? [p0, 1 - p ** n, p1, 1 - p0 - p1, n * p, 1 - q * n / 10]
: [p0, p1, 1 - val, p0 + p * q ** (n - 1), 1 - p0])
.filter((x) => x > 0.0005 && x < 0.9995 && this.dec(x, 3) !== this.dec(val, 3))
.filter((x, i, arr) => arr.findIndex((y) => this.dec(y, 3) === this.dec(x, 3)) === i);
} while (val < 0.02 || val > 0.98 || cands.length < 3);
if (fam === 2) {
const A = (x) => `$P(X \\ge 1) ${fmt(x)}$`;
return this._Tx(this.makeMcq('TS1', 4, 'Probabilité d\'au moins un succès',
"Passer par l'événement contraire $\\{X = 0\\}$",
`$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. Calculer $P(X \\ge 1)$ (arrondir au millième si nécessaire).`,
A(val),
cands.map(A),
"L'événement contraire de $\\{X \\ge 1\\}$ est $\\{X = 0\\}$.",
`$P(X = 0) = ${P(q)}^{${n}}$.`,
`$P(X \\ge 1) = 1 - P(X = 0) = 1 - ${P(q)}^{${n}} ${fmt(val)}$.`
), this.dec(val, 3).replace('{,}', ','), 'Saisir la valeur arrondie au millième (virgule décimale).');
}
const A = (x) => `$P(X \\le 1) ${fmt(x)}$`;
return this._Tx(this.makeMcq('TS1', 4, 'Probabilité cumulée',
"Calculer $P(X \\le 1) = P(X = 0) + P(X = 1)$",
`$X$ suit la loi binomiale $\\mathcal{B}(${n} ; ${P(p)})$. Calculer $P(X \\le 1)$ (arrondir au millième si nécessaire).`,
A(val),
cands.map(A),
"$P(X \\le 1) = P(X = 0) + P(X = 1)$.",
`$P(X = 1) = \\binom{${n}}{1} \\times ${P(p)} \\times ${P(q)}^{${n - 1}}$.`,
`$P(X \\le 1) = ${P(q)}^{${n}} + ${n} \\times ${P(p)} \\times ${P(q)}^{${n - 1}} ${fmt(val)}$.`
), this.dec(val, 3).replace('{,}', ','), 'Saisir la valeur arrondie au millième (virgule décimale).');
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TS1: { 1: ['_xTS1esp'], 2: ['_xTS1zero', '_xTS1pascal'], 3: ['_xTS1sig'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS1() {
const n = rnd(4, 7), k = rnd(2, n - 1), p = rnd(1, 4), f = rnd(1, 3), m = n - k;
const bin = [1]; for (let i = 1; i <= k; i++) bin.push(bin[i - 1] * (n - i + 1) / i);
const C = Math.round(bin[k]), c2 = f === 2 ? n * k : C, e1 = f === 1 ? n : m, [a3, b3] = f === 3 ? [m, k] : [k, e1];
if (C === n * k || m === k) return this.erreur_TS1();
const pw = (d, e) => `0{,}${d}^{${e}}`, B = `\\binom{${n}}{${k}}`;
return {
type: 'relations', sujet: 'coefficient binomial', intro: `$X$ suit la loi binomiale $\\mathcal{B}(${n} ; 0{,}${p})$. ${nom()} calcule $P(X = ${k})$.`, fausse: f, v: { p: C * (p / 10) ** k * (1 - p / 10) ** m },
lignes: [{ t: `$P(X = ${k}) = ${B} \\times ${pw(p, k)} \\times ${pw(10 - p, e1)}$`, c: `p = binom(${n};${k})*0.${p}^${k}*0.${10 - p}^${e1}` }, f === 2 ? `$${B} = ${n} \\times ${k} = ${n * k}$` : { t: `$${B} = ${C}$`, c: `binom(${n};${k}) = ${C}` }, { t: `$P(X = ${k}) = ${c2} \\times ${pw(p, a3)} \\times ${pw(10 - p, b3)}$`, c: `p = ${c2}*0.${p}^${a3}*0.${10 - p}^${b3}` }],
pourquoi: f === 1 ? `Un chemin qui a $${k}$ succès sur $${n}$ épreuves a $${m}$ échecs : les deux exposants ont pour somme $${n}$.` : f === 2 ? `$${B}$ compte les chemins de l'arbre qui ont $${k}$ succès : ce n'est pas un produit de $${n}$ par $${k}$.` : `Les exposants ont été échangés en recopiant : $0{,}${p}$, la probabilité du succès, porte le nombre de succès.`,
correction: `$${B} = ${C}$, donc $P(X = ${k}) = ${C} \\times ${pw(p, k)} \\times ${pw(10 - p, m)}$.`,
demande: f === 2 ? `Combien vaut $${B}$ ?` : `Dans la formule juste, quel est l'exposant de $0{,}${10 - p}$ ?`, reponse: f === 2 ? C : m, cible: f === 2 ? `binom(${n};${k})` : `${n} - ${k}`,
indice: 'Un chemin de l\'arbre : combien de succès, combien d\'échecs ? Et combien de chemins de ce type ?', indice2: `Contrôle les exposants, puis compte les façons de placer $${k}$ succès parmi $${n}$ épreuves.`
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const arbre = G.atelierTableaux.arbre;
const r = String.raw, P2 = '\n\n';
const choix = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i; return Math.round(c); };
const pk = (n, p, k) => (k < 0 || k > n ? 0 : choix(n, k) * p ** k * (1 - p) ** (n - k));
const cum = (n, p, k) => { let s = 0; for (let i = 0; i <= k; i++) s += pk(n, p, i); return s; };
const ar = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
const net = (x, d) => { const f = (x * 10 ** d) % 1; return Math.abs(f - 0.5) > 0.03; };
const loin = (l, e) => l.every((x, i) => l.every((y, j) => i <= j || Math.abs(x - y) > e));
const ex = (x) => (x === 1 ? '' : `^{${x}}`);
const eg = (x) => (Math.abs(x - ar(x, 3)) < 1e-9 ? '=' : '\\approx');
const n4 = (x) => x.toFixed(4).replace('.', '{,}');
const dec = (x) => nb(ar(x)), txt = (x) => String(ar(x)).replace('.', ',');
const B = (n, p) => r`\mathcal{B}(${n} ; ${dec(p)})`;
const bin = (n, k) => r`\binom{${n}}{${k}}`;
const pas5 = (a, b, sauf = []) => cherche(() => 5 * rnd(a / 5, b / 5) / 100, (x) => !sauf.includes(x));
const CAS = [
{ t: (n, p) => `Un archer tire $${n}$ flèches. Chaque flèche touche le centre avec la probabilité $${dec(p)}$, indépendamment des autres. On note $X$ le nombre de flèches qui touchent le centre.`, u: 'flèches', v: 'touchent le centre', non: 'manquent le centre', p: [30, 80] },
{ t: (n, p) => `Une boutique envoie $${n}$ colis. Chaque colis arrive en retard avec la probabilité $${dec(p)}$, indépendamment des autres. On note $X$ le nombre de colis en retard.`, u: 'colis', v: 'arrivent en retard', non: 'arrivent à l\'heure', p: [10, 25] },
{ t: (n, p) => `On sème $${n}$ graines. Chaque graine germe avec la probabilité $${dec(p)}$, indépendamment des autres. On note $X$ le nombre de graines qui germent.`, u: 'graines', v: 'germent', non: 'ne germent pas', p: [60, 90] },
{ t: (n, p) => `Un lycée prête $${n}$ tablettes. Chaque tablette tombe en panne dans l'année avec la probabilité $${dec(p)}$, indépendamment des autres. On note $X$ le nombre de tablettes qui tombent en panne.`, u: 'tablettes', v: 'tombent en panne', non: 'fonctionnent toute l\'année', p: [10, 25] },
{ t: (n, p) => `On interroge $${n}$ clients au hasard. Chaque client est satisfait avec la probabilité $${dec(p)}$, indépendamment des autres. On note $X$ le nombre de clients satisfaits.`, u: 'clients', v: 'sont satisfaits', non: 'ne sont pas satisfaits', p: [60, 90] }
];
const SIGNE = { ge: r`\ge`, gt: '>', le: r`\le`, lt: '<', eq: '=' };
const PHRASE = { ge: [(k, u) => `au moins $${k}$ ${u}`, (k, u) => `$${k}$ ${u} ou plus`], gt: [(k, u) => `plus de $${k}$ ${u}`], le: [(k, u) => `au plus $${k}$ ${u}`, (k, u) => `$${k}$ ${u} ou moins`], lt: [(k, u) => `moins de $${k}$ ${u}`] };
const dire = (s, k, c) => `« ${pick(PHRASE[s])(k, c.u)} ${c.v} »`;
const SENS = { ge: (k) => `« Au moins $${k}$ », c'est $${k}$, $${k + 1}$, $${k + 2}$, etc. : $${k}$ convient.`, gt: (k) => `« Plus de $${k}$ », c'est $${k + 1}$, $${k + 2}$, etc. : $${k}$ ne convient pas.`, le: (k) => `« Au plus $${k}$ », c'est $${k}$ ou un nombre plus petit : $${k}$ convient.`, lt: (k) => `« Moins de $${k}$ », c'est $${k - 1}$ ou un nombre plus petit : $${k}$ ne convient pas.` };
const batons = (v, ecrit) => {
const n = v.length, u = Math.min(46, 297 / n), max = Math.max(...v), pas = max > 0.42 ? 0.2 : 0.1, h = 130 / max; let s = '';
for (let y = 0; y <= max + 1e-9; y += pas) s += L(0, -y * h, u * n, -y * h, { c: C.gris, w: y ? 0.5 : 1.8 }) + T(-6, -y * h + 5, txt(y), { t: 13, a: 'end' });
v.forEach((x, k) => { const m = u * (k + 0.5); s += (x < 0.002 ? '' : rect(m - 4, -x * h, 8, x * h, { fond: C.bleu, f: 1, c: C.bleu, w: 0.5 })) + T(m, 18, k, { t: 14 }) + (ecrit ? T(m, -x * h - 7, txt(x), { t: 14, g: 700, h: 1 }) : ''); });
return s;
};
const issue = (x, y, ok, o) => T(x, y, 'S', o) + (ok ? '' : L(x - 5, y - 13, x + 5, y - 13, { w: 1.6, c: o.c }));
const arbre3 = (p, ch) => {
const X = [0, 82, 164], Y = [(i) => 54 + 124 * i, (i) => 23 + 62 * i, (i) => 8 + 31 * i], rang = [0, 1, 2].map((j) => ch.slice(0, j + 1).reduce((s, x) => 2 * s + 1 - x, 0)); let s = '';
[0, 1, 2].forEach((j) => { for (let i = 0; i < 2 ** (j + 1); i++) {
const m = rang[j] === i, y0 = j ? Y[j - 1](i >> 1) : 116, y = Y[j](i), x0 = X[j], x1 = x0 + (j === 2 ? 48 : 56);
s += L(x0, y0, x1, y, { w: m ? 4 : 1.4, c: m ? C.bleu : C.gris }) + issue(x1 + 13, y + 5, i % 2 === 0, { t: 15, g: m ? 800 : 400, c: m ? C.bleu : C.encre });
if (j < 2) s += T(j ? 106 : 18, j ? (y0 + y) / 2 + (i % 2 ? 19 : -9) : i ? 160 : 76, txt(i % 2 ? 1 - p : p), { t: 13 });
} });
const nom = (x) => (x ? 'S' : 'S barre');
return fig(`Arbre de trois épreuves de Bernoulli. À chaque épreuve, la branche S porte ${txt(p)} et la branche S barre porte ${txt(1 - p)}. Chemin en trait épais : ${ch.map(nom).join(', puis ')}.`, s);
};
const lu = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(',', '.'));
const apres = (q, re) => { const m = q.statement.match(re); return m ? m.slice(1).map(lu) : []; };
const valeur = (t) => { const s = t.replace(/\$/g, '').split(/=|\\approx/).pop().trim(), f = s.match(/^\\d?frac\{(\d+)\}\{(\d+)\}$/); return f ? f[1] / f[2] : /^[\d{},.\\ ]+$/.test(s) ? lu(s) : NaN; };
const rendre = (q, l, d, reste) => {
if (!q.options) return l.filter(([x]) => Number.isFinite(x) && x > 0).map(([x, m]) => ({ a: d ? String(ar(x, d)).replace('.', ',') : ar(x, 9), m }));
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = valeur(t), f = l.find(([x]) => Math.abs(x - v) < (d ? 0.51 / 10 ** d : 1e-6)); return f ? { a: t, m: f[1] } : reste && { a: t, m: typeof reste === 'function' ? reste(v, t) : reste }; }).filter(Boolean);
};
const LOI = /mathcal\{B\}\((\d+) ; ([\d{},]+)\)/;
const COEF = 'Compte les chemins de l\'arbre qui ont ce nombre de succès : au numérateur, on écrit $k$ facteurs en partant de $n$ et en descendant ; au dénominateur, $k!$.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TS1(q) {
const t = q.title;
if (t === 'Coefficients binomiaux') {
const [n, k] = apres(q, /binom\{(\d+)\}\{(\d+)\}/); let a = 1; for (let i = 0; i < k; i++) a *= n - i;
return rendre(q, [
[n * k, `Ce nombre est égal à $${n} \\times ${k}$. Un coefficient binomial compte des chemins de l'arbre : ce n'est pas un produit de ses deux nombres.`],
[a, `Ce nombre tient compte de l'ordre : chaque chemin y est compté $${k}!$ fois. Il reste une division à faire.`],
[choix(n, k - 1), `C'est le nombre de chemins qui ont $${k - 1}$ succès. Relis la ligne du bas du coefficient.`],
[n / k, 'Un coefficient binomial n\'est pas une fraction : il n\'y a pas de trait entre les deux nombres.']
], 0, COEF);
}
if (t === 'Espérance d\'une loi binomiale') {
const [n, p] = q.options ? apres(q, LOI) : apres(q, /répète \$(\d+)\$ fois.*?succès est \$([\d{},]+)\$/);
return rendre(q, [
[n * p * (1 - p), 'C\'est la variance, $np(1-p)$. L\'espérance est le nombre moyen de succès.'],
[n * (1 - p), 'C\'est le nombre moyen d\'échecs. Reprends avec la probabilité du succès.'],
[p, 'C\'est la probabilité de succès d\'une seule épreuve. L\'espérance compte les succès sur toutes les épreuves.'],
[n / p, 'Tu as divisé $n$ par $p$. Le nombre moyen de succès ne peut pas dépasser le nombre d\'épreuves.']
], 0, `Avec $${n}$ épreuves, quelle part donne un succès en moyenne ? Refais le calcul et vérifie la place de la virgule.`);
}
if (t === 'Variance d\'une loi binomiale') return [
{ a: /^20$/, m: 'C\'est l\'espérance $np$. Pour la variance, il reste un facteur : la probabilité de l\'échec.' },
{ a: /^8$/, m: 'Tu as calculé $np^2$. Le dernier facteur est la probabilité de l\'échec, pas celle du succès.' },
{ a: /sqrt/, m: 'C\'est l\'écart type, la racine carrée de la variance. Relis ce qui est demandé.' }];
if (t === 'Reconnaître une loi binomiale') {
const [n] = apres(q, /(\d+) (?:fois|questions)/), s = q.statement, [a, b] = /« 6 »/.test(s) ? [1, 6] : /pile/.test(s) ? [1, 2] : /urne/.test(s) ? [3, 10] : /QCM/.test(s) ? [1, 4] : [1, 3];
const E = 'C\'est la probabilité de l\'échec. $X$ compte les succès : quelle est la probabilité d\'un succès à une épreuve ?';
if (!q.options) return [...(b === 2 * a ? [] : [{ a: `(${n};${b - a}/${b})`, m: E }]), { a: [`(${a}/${b};${n})`], m: 'Les deux paramètres sont échangés : on écrit d\'abord le nombre de répétitions, puis la probabilité.' }];
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
const m = x.match(/\((.*?) ; (.*?)\\right/) || [];
return { a: x, m: /frac/.test(m[1]) ? 'Les deux paramètres sont échangés : on écrit d\'abord le nombre de répétitions, puis la probabilité.' : m[1] === String(n + 1) ? 'Relis l\'énoncé : combien de fois l\'épreuve est-elle répétée ?' : m[1] === String(n) ? E : 'Le premier paramètre est le nombre de répétitions, le second la probabilité du succès à une épreuve. Relis où se trouve chacun dans l\'énoncé.' };
});
}
if (/erreur : coefficient binomial/.test(t)) {
const [n, k] = apres(q, /binom\{(\d+)\}\{(\d+)\}/);
if (/^Trouver/.test(t)) return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Recalcule chaque ligne : le coefficient compte des chemins, et chaque exposant compte les succès ou les échecs d\'un chemin.' }];
if (/exposant/.test(q.statement)) return [{ a: String(n), m: 'C\'est le nombre total d\'épreuves. Cet exposant ne compte que les échecs.' }, { a: String(k), m: 'C\'est le nombre de succès. Cet exposant compte les échecs.' }];
return rendre(q, [[n * k, `Ce nombre est égal à $${n} \\times ${k}$. Un coefficient binomial compte des chemins : ce n'est pas un produit de ses deux nombres.`], [choix(n, k - 1), `C'est le nombre de chemins qui ont $${k - 1}$ succès.`], [n / k, 'Un coefficient binomial n\'est pas une fraction. Utilise le triangle de Pascal ou la formule avec les factorielles.']]);
}
if (t === 'Probabilité avec la loi binomiale' || t === 'Calcul de probabilité avec coefficient binomial') {
const [n, p] = apres(q, LOI), [k] = apres(q, /P\(X = (\d+)\)/), c = choix(n, k), e = 1 - p;
return rendre(q, [
...(c > 1 ? [[p ** k * e ** (n - k), 'C\'est la probabilité d\'un seul chemin. Plusieurs chemins ont ce nombre de succès : il manque un facteur.']] : []),
...(p === 0.5 || 2 * k === n ? [] : [[c * p ** (n - k) * e ** k, 'Les exposants sont échangés : la probabilité du succès porte le nombre de succès.']]),
...(k < n ? [[c * p ** k, 'Il manque les échecs : chaque chemin contient aussi des branches « échec ».']] : []),
...(k > 0 ? [[c * e ** (n - k), 'Il manque les succès : chaque chemin contient aussi des branches « succès ».']] : []),
[1 - pk(n, p, k), 'C\'est la probabilité de l\'événement contraire.'],
...(k > 0 && k < n ? [[cum(n, p, k), `Tu as sans doute lu la probabilité cumulée $P(X \\le ${k})$. Ici, on veut un seul bâton du diagramme.`]] : [])
].filter(([x]) => x < 0.9995), q.options && t[0] === 'C' ? 0 : 3, 'Reprends la formule : un coefficient binomial, puis la probabilité du succès et celle de l\'échec, chacune avec son exposant.');
}
if (t === 'Probabilité de n\'obtenir que des succès ou aucun') {
const [n, p] = apres(q, LOI), [k] = apres(q, /P\(X = (\d+)\)/), b = k ? p : 1 - p;
return rendre(q, [
...(p === 0.5 ? [] : [[(1 - b) ** n, k ? 'C\'est la probabilité de n\'obtenir aucun succès. Relis la valeur demandée.' : 'C\'est la probabilité de n\'obtenir que des succès. Relis la valeur demandée.']]),
[n * b, 'Tu as multiplié par le nombre d\'épreuves. Le long d\'un chemin, on multiplie les probabilités entre elles : c\'est une puissance.'],
[1 - b ** n, 'C\'est la probabilité de l\'événement contraire.'], [b, 'C\'est la probabilité d\'une seule branche. Le chemin en contient une par épreuve.']]);
}
if (t === 'Relation de Pascal') {
const [a, b] = [...q.statement.matchAll(/ = (\d+)\$/g)].map((m) => +m[1]);
return [{ a: [a * b], m: 'Tu as multiplié les deux coefficients. Dans le triangle de Pascal, on obtient un nombre à partir de ses deux voisins du dessus : par quelle opération ?' }, ...(a === b ? [] : [{ a: [Math.abs(a - b)], m: 'Tu as soustrait les deux coefficients. Le coefficient cherché est sur la ligne suivante du triangle de Pascal.' }])];
}
if (t === 'Retrouver les paramètres d\'une loi binomiale') {
const [E, V] = apres(q, /E\(X\) = ([\d{},]+)\$ et \$V\(X\) = ([\d{},]+)\$/), e = V / E;
if (!q.options) return [...(Math.abs(e - 0.5) < 1e-9 ? [] : [{ a: `(${txt(E / e)};${txt(e)})`, m: 'Tu as pris $\\dfrac{V(X)}{E(X)}$ pour $p$. Or ce quotient est la probabilité de l\'échec, $1 - p$.' }, { a: `(${txt(E / (1 - e))};${txt(e)})`, m: 'Le quotient $\\dfrac{V(X)}{E(X)}$ est la probabilité de l\'échec, pas celle du succès.' }])];
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
const [a, b] = x.match(/= \(([\d{},]+) ; ([\d{},]+)\)/).slice(1).map(lu);
return { a: x, m: Math.abs(a * b - E) > 1e-6 ? `Vérifie l'espérance : avec ce couple, $np = ${dec(a * b)}$, et non $${dec(E)}$.` : `Vérifie la variance : avec ce couple, $np(1-p) = ${dec(a * b * (1 - b))}$, et non $${dec(V)}$.` };
});
}
if (t === 'Variance d\'une loi binomiale en situation') {
const [n] = apres(q, /(\d+) (?:fois|questions)/), s = q.statement, p = /« 6 »/.test(s) ? 1 / 6 : /pile/.test(s) ? 1 / 2 : /urne/.test(s) ? 3 / 10 : /QCM/.test(s) ? 1 / 4 : 1 / 3;
return rendre(q, [
...(p === 0.5 ? [] : [[n * p * p, 'Tu as calculé $np^2$. Le dernier facteur est la probabilité de l\'échec, $1 - p$.'], [n * (1 - p), 'C\'est le nombre moyen d\'échecs. La variance a trois facteurs : $n$, $p$ et $1 - p$.']]),
[n * p, p === 0.5 ? 'C\'est $np$, l\'espérance. Pour la variance, il manque un facteur : la probabilité de l\'échec.' : 'C\'est l\'espérance $np$. Pour la variance, il manque un facteur : la probabilité de l\'échec.'],
[Math.sqrt(n * p * (1 - p)), 'C\'est l\'écart type. On demande son carré, la variance.']
].map(([x, m]) => [x, m]), 0, 'La variance est le produit de trois facteurs : le nombre d\'épreuves, la probabilité du succès et celle de l\'échec. Compare avec ton calcul.').map((f) => (q.options ? f : { a: rep(Math.round(f.a * 3600), 3600), m: f.m }));
}
if (t === 'Écart type d\'une loi binomiale') {
const [n] = apres(q, /\$(\d+)\$ (?:questions|fois|appels)/), [p] = apres(q, /probabilité \$([\d{},]+)\$/);
return rendre(q, [[n * p * (1 - p), 'C\'est la variance. L\'écart type est sa racine carrée.'], [n * p, 'C\'est l\'espérance. Pour l\'écart type, il faut d\'abord la variance.'], [Math.sqrt(n * p), 'Tu as pris la racine carrée de l\'espérance. On part de la variance, $np(1-p)$.']]);
}
if (t === 'Intervalle pour une loi binomiale') {
if (!q.options) return [{ a: `(${+q.answer.match(/\d+/)[0] - 1};${+q.answer.match(/;(\d+)/)[1] - 1})`, m: 'Pour ces deux entiers, le seuil n\'est pas encore franchi. Relis les inégalités qui définissent $a$ et $b$.' }];
const F = new Map([...q.statement.matchAll(/P\(X \\le (\d+)\) \\approx ([\d{},]+)/g)].map((m) => [+m[1], lu(m[2])])), [bas] = apres(q, /P\(X \\le a\) > ([\d{},]+)/), [haut] = apres(q, /P\(X \\le b\) \\ge ([\d{},]+)/);
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
const [a, b] = x.match(/\d+/g).map(Number);
return { a: x, m: F.get(a) <= bas ? `Regarde $P(X \\le ${a})$ : ce nombre dépasse-t-il $${dec(bas)}$ ?` : F.get(b) < haut ? `Regarde $P(X \\le ${b})$ : ce nombre atteint-il $${dec(haut)}$ ?` : 'Pour chaque borne, on prend le **plus petit** entier qui convient. Vérifie l\'entier qui précède chacune des tiennes.' };
});
}
if (t === 'Nombre minimal de répétitions' || /^Probabilité « au moins un succès »/.test(t)) {
const [p, s] = t[0] === 'P' ? [0.1, 0.9] : [...apres(q, /succès est \$([\d{},]+)\$/), ...apres(q, /égale à \$([\d{},]+)\$/)], n = Math.ceil(Math.log(1 - s) / Math.log(1 - p) - 1e-9);
const f = (k) => (k < n ? `Avec $${k}$ répétitions, $P(X \\ge 1) \\approx ${dec(ar(1 - (1 - p) ** k, 4))}$ : ce n'est pas assez.` : `Avec $${k}$ répétitions, la condition est vérifiée. Mais on demande le plus petit nombre qui convient : essaie moins de répétitions.`);
const k1 = Math.round(1 / p), k2 = Math.ceil(s / p - 1e-9);
if (!q.options) return [{ a: [k1], m: `C'est $\\dfrac{1}{p}$ : avec ce nombre, on obtient un succès en moyenne. ${f(k1)}` }, { a: [k2], m: `Les probabilités de chaque répétition ne s'additionnent pas. ${f(k2)}` }, { a: [n - 1], m: f(n - 1) }].filter((x, i, l) => x.a[0] > 0 && l.findIndex((y) => y.a[0] === x.a[0]) === i);
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => ({ a: x, m: f(valeur(x)) }));
}
if (t === 'Probabilité cumulée') {
const [n, p] = apres(q, LOI), e = 1 - p;
return rendre(q, [[n * p * e ** (n - 1), 'C\'est $P(X = 1)$. L\'événement $X \\le 1$ contient aussi une autre valeur de $X$.'], [e ** n, 'C\'est $P(X = 0)$. L\'événement $X \\le 1$ contient aussi une autre valeur de $X$.'], [1 - e ** n, 'C\'est $P(X \\ge 1)$. L\'inégalité est dans l\'autre sens.'], [1 - e ** n - n * p * e ** (n - 1), 'C\'est la probabilité de l\'événement contraire, $P(X \\ge 2)$.'], [e ** n + p * e ** (n - 1), `Pour $X = 1$, il y a $${n}$ chemins, et non un seul.`]], 3, 'Quelles sont les valeurs de $X$ inférieures ou égales à $1$ ? Calcule la probabilité de chacune, puis ajoute-les.');
}
if (t === 'Probabilité d\'au moins un succès') {
const [n, p] = apres(q, LOI), e = 1 - p;
return rendre(q, [[e ** n, 'C\'est la probabilité de n\'avoir aucun succès, l\'événement contraire.'], [n * p * e ** (n - 1), 'C\'est la probabilité d\'avoir exactement un succès. « Au moins un » permet aussi deux succès, trois succès, etc.'], [n * p, 'C\'est l\'espérance $np$, pas une probabilité : les probabilités des épreuves ne s\'additionnent pas.'], [1 - p ** n, 'Tu as retiré la probabilité de n\'avoir que des succès. Le contraire de « au moins un » est « aucun ».'], [p, 'C\'est la probabilité d\'un succès pour une seule épreuve.']], 3, 'Passe par l\'événement contraire : aucun succès, c\'est un seul chemin, formé uniquement d\'échecs.');
}
return [];
},
familles_TS1() {
return {
1: [
() => {
const [n, v] = cherche(() => { const m = rnd(4, 6), p = pas5(25, 75, [0.5]); return [m, Array.from({ length: m + 1 }, (_, k) => ar(pk(m, p, k), 2))]; }, ([, l]) => l.every((x) => x >= 0.01) && ar(l.reduce((a, b) => a + b, 0), 2) === 1);
const [s, k, som, f] = cherche(() => {
const g = pick(['ge', 'gt', 'le', 'lt']), j = rnd(1, n - 1), S = (h) => ar(v.filter((_, i) => (h === 'ge' ? i >= j : h === 'gt' ? i > j : h === 'le' ? i <= j : i < j)).reduce((a, b) => a + b, 0), 2);
const bord = { ge: 'gt', gt: 'ge', le: 'lt', lt: 'le' }[g], sens = { ge: 'le', gt: 'lt', le: 'ge', lt: 'gt' }[g];
return [g, j, S(g), [S(bord), S(sens), v[j], ar(1 - S(g), 2)]];
}, ([g, j, x, l]) => (g === 'gt' ? j < n - 1 : g === 'lt' ? j > 1 : true) && loin([x, l[0], l[1], l[2]], 0.004) && l[3] !== x);
const garde = { ge: [k, n], gt: [k + 1, n], le: [0, k], lt: [0, k - 1] }[s], ks = Array.from({ length: garde[1] - garde[0] + 1 }, (_, i) => garde[0] + i);
return exo({
title: 'Lire une probabilité sur un diagramme en bâtons', skill: 'Lire la loi d\'une variable binomiale sur un diagramme',
statement: `$X$ est le nombre de succès d'un schéma de $${n}$ épreuves de Bernoulli. Voici le diagramme en bâtons de sa loi. Les probabilités sont arrondies au centième.${fig(`Diagramme en bâtons. ${v.map((x, i) => `Valeur ${i} : ${txt(x)}`).join(' ; ')}.`, batons(v, true))}À l'aide de ces nombres, calculer $P(X ${SIGNE[s]} ${k})$.`,
answer: rep(som), hint1: `Quelles valeurs de $X$ vérifient $X ${SIGNE[s]} ${k}$ ? La valeur $${k}$ en fait-elle partie ?`, hint2: `Les bâtons à garder sont ceux de $${ks[0]}$ à $${ks[ks.length - 1]}$.`,
solution: `Les valeurs qui conviennent vont de $${ks[0]}$ à $${ks[ks.length - 1]}$. On additionne la hauteur de ces bâtons :${P2}$$P(X ${SIGNE[s]} ${k}) \\approx ${ks.map((i) => nb(v[i])).join(' + ')} = ${nb(som)}$$`,
fautes: [{ a: rep(f[0]), m: /e$/.test(s) ? `Le bâton $${k}$ manque : l'inégalité est large, donc $${k}$ convient.` : `Tu as compté le bâton $${k}$. L'inégalité est stricte : $${k}$ ne convient pas.` }, { a: rep(f[2]), m: `C'est la hauteur d'un seul bâton, $P(X = ${k})$. Plusieurs valeurs de $X$ conviennent.` }, { a: rep(f[1]), m: 'Tu as additionné les bâtons de l\'autre côté. Relis le sens de l\'inégalité.' }, { a: rep(f[3]), m: 'C\'est la probabilité de l\'événement contraire. Relis l\'inégalité.' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i)
});
},
() => {
const c = pick(CAS), n = rnd(8, 20), p = pas5(...c.p), k = rnd(2, n - 3), s = pick(['ge', 'gt', 'le', 'lt']);
const M = { ge: `Avec cette inégalité, $X$ peut valoir $${k}$, $${k + 1}$, etc. Est-ce bien ce que dit la phrase ?`, gt: `Avec cette inégalité, la plus petite valeur possible est $${k + 1}$. Est-ce bien ce que dit la phrase ?`, le: `Avec cette inégalité, $X$ peut valoir $${k}$, $${k - 1}$, etc. Est-ce bien ce que dit la phrase ?`, lt: `Avec cette inégalité, la plus grande valeur possible est $${k - 1}$. Est-ce bien ce que dit la phrase ?`, eq: `Avec cette égalité, une seule valeur de $X$ convient. La phrase en accepte plusieurs.` };
return qcm({
title: 'Traduire une phrase par une inégalité', skill: 'Traduire « au moins », « au plus », « moins de », « plus de »',
statement: `${c.t(n, p)}${P2}Comment s'écrit l'événement ${dire(s, k, c)} ?`, bon: `$X ${SIGNE[s]} ${k}$`,
faux: melange(['ge', 'gt', 'le', 'lt', 'eq'].filter((x) => x !== s)).map((x) => [`$X ${SIGNE[x]} ${k}$`, M[x]]),
hint1: `Le nombre $${k}$ convient-il ? Et $${k + 1}$ ? Et $${k - 1}$ ?`, hint2: 'Si le nombre cité convient, l\'inégalité est large ; sinon, elle est stricte.',
solution: `${SENS[s](k)}${P2}L'événement s'écrit $X ${SIGNE[s]} ${k}$.`
});
},
() => {
const n = rnd(3, 15), m = n, contre = Math.random() < 0.5;
const OUI = [`Une basketteuse tire $${n}$ lancers francs. Elle réussit chaque tir avec la probabilité $0{,}8$, quels que soient les tirs précédents. $X$ compte ses réussites.`, `On lance $${n}$ fois deux dés équilibrés. $X$ compte les lancers qui donnent un double.`, `Un programme tire $${n}$ fois un entier au hasard entre $1$ et $10$. $X$ compte les multiples de $3$ obtenus.`, `On appelle $${n}$ numéros choisis au hasard, avec remise, dans un annuaire. $X$ compte les numéros qui finissent par $0$.`, `On lance $${n}$ fois un dé équilibré. $X$ compte les nombres pairs obtenus.`, `On tire $${n}$ fois une boule dans une urne, en la remettant après chaque tirage. $X$ compte les boules rouges tirées.`, `On lance ensemble $${n}$ pièces équilibrées. $X$ compte les « pile ».`, `On fait tourner $${n}$ fois la même roue de loterie. $X$ compte les arrêts sur le secteur gagnant.`, `On répond au hasard à $${m}$ questions qui ont chacune quatre choix. $X$ compte les bonnes réponses.`, `On prélève $${m}$ vis dans une production de plusieurs millions de vis. $X$ compte les vis défectueuses.`];
const NON = [
[[`On tire $${n}$ boules sans remise dans une urne de $20$ boules rouges et vertes. $X$ compte les boules rouges.`, 'Sans remise, le contenu de l\'urne change après chaque tirage : les épreuves ne sont pas indépendantes.'], [`On choisit au hasard $${n}$ élèves d'une classe de $28$. $X$ compte les internes choisis.`, 'On ne choisit pas deux fois le même élève : c\'est un tirage sans remise dans un petit groupe, les épreuves ne sont pas indépendantes.'], [`On retourne $${n}$ cartes d'un jeu de $32$ cartes, l'une après l'autre, sans les remettre. $X$ compte les cœurs.`, 'Sans remise, la composition du paquet change après chaque carte : les épreuves ne sont pas indépendantes.']],
[['On lance un dé équilibré jusqu\'au premier 6. $X$ est le nombre de lancers.', 'Le nombre de lancers n\'est pas fixé à l\'avance, et $X$ ne compte pas des succès.'], ['On tire à pile ou face jusqu\'à obtenir deux « pile ». $X$ est le nombre de lancers.', 'Le nombre de lancers n\'est pas fixé à l\'avance, et $X$ ne compte pas des succès.']],
[[`On lance $${n}$ dés équilibrés. $X$ est la somme des points.`, '$X$ additionne des points. Une loi binomiale compte des succès, avec deux issues par épreuve.'], [`On lance $${n}$ dés équilibrés. $X$ est le plus grand nombre obtenu.`, '$X$ est un nombre de points. Une loi binomiale compte des succès, avec deux issues par épreuve.']],
[[`Un archer tire $${n}$ flèches. Il se fatigue et réussit de moins en moins bien. $X$ compte ses réussites.`, 'La probabilité de succès change d\'un tir à l\'autre : les épreuves ne sont pas identiques.'], [`On lance $${n}$ pièces, dont une seule est truquée. $X$ compte les « pile ».`, 'La probabilité de « pile » n\'est pas la même pour toutes les pièces : les épreuves ne sont pas identiques.']],
[[`On observe $${n}$ jours de suite. S'il pleut un jour, il pleut plus souvent le lendemain. $X$ compte les jours de pluie.`, 'Le temps d\'un jour change la probabilité du lendemain : les épreuves ne sont pas indépendantes.'], [`Un joueur dispute $${n}$ parties. S'il gagne une partie, il prend confiance et gagne plus souvent la partie suivante. $X$ compte ses victoires.`, 'Le résultat d\'une partie change la probabilité de la suivante : les épreuves ne sont pas indépendantes.']]
];
if (contre) {
const [non, pourquoi] = pick(pick(NON)), L = melange(OUI).slice(0, 3);
return qcm({
title: 'Schéma de Bernoulli ou non ?', skill: 'Reconnaître une situation modélisée par une loi binomiale', statement: `Trois de ces situations sont modélisées par une loi binomiale, avec $n = ${n}$. Dans laquelle $X$ **ne suit-elle pas** une loi binomiale ?`,
bon: non, faux: L.map((t) => [t, 'Reprends les quatre points un par un : deux issues, nombre d\'épreuves fixé, même probabilité, indépendance. L\'un d\'eux manque-t-il vraiment ici ?']), hint1: 'Vérifie quatre points : deux issues, un nombre de répétitions fixé, la même probabilité à chaque fois, des épreuves indépendantes.', hint2: 'Une seule situation ne remplit pas les quatre conditions, ou $X$ n\'y compte pas des succès.',
solution: `La situation cherchée est : « ${non} »${P2}${pourquoi}${P2}Dans les trois autres, on répète $${n}$ épreuves identiques et indépendantes à deux issues, et $X$ compte les succès.`
});
}
const bon = pick(OUI);
return qcm({
title: 'Schéma de Bernoulli ou non ?', skill: 'Reconnaître une situation modélisée par une loi binomiale', statement: `Dans quelle situation $X$ suit-elle une loi binomiale, avec $n = ${n}$ ?`,
bon, faux: melange(NON).map((l) => pick(l)), hint1: 'Vérifie quatre points : deux issues, un nombre de répétitions fixé, la même probabilité à chaque fois, des épreuves indépendantes.', hint2: 'Cherche si le contenu de l\'urne, la probabilité ou le nombre d\'épreuves peut changer en cours de route.',
solution: `La bonne situation est : « ${bon} »${P2}Le nombre d'épreuves est fixé. Chacune a deux issues, avec toujours la même probabilité de succès. Les épreuves sont indépendantes${/prélève/.test(bon) ? ' : dans une très grande production, le prélèvement s\'assimile à un tirage avec remise' : ''}. Enfin, $X$ compte les succès.`
});
},
() => {
const [p, ch] = cherche(() => [rnd(1, 9) / 10, [rnd(0, 1), rnd(0, 1), rnd(0, 1)]], ([x, c]) => { const s = c[0] + c[1] + c[2]; return x !== 0.5 && s > 0 && s < 3 && x !== 0.3; });
const q = ar(1 - p), F = ch.map((x) => (x ? p : q)), v = ar(F[0] * F[1] * F[2]), s = ch.filter(Boolean).length, nom = ch.map((x) => (x ? 'S' : r`\overline{S}`)).join(' ; ');
return exo({
title: 'Probabilité d\'un chemin de l\'arbre', skill: 'Multiplier les probabilités d\'épreuves indépendantes',
statement: `On répète trois fois, de façon indépendante, une épreuve de Bernoulli. $S$ est le succès.${arbre3(p, ch)}Quelle est la probabilité de l'issue marquée en trait épais ?${P2}*Écrire un nombre décimal, sans arrondir.*`,
answer: rep(v), hint1: 'Quelle opération fait-on le long d\'un chemin quand les épreuves sont indépendantes ?', hint2: `À la troisième épreuve, les branches portent encore $${dec(p)}$ pour $S$ et $${dec(q)}$ pour $\\overline{S}$.`,
solution: `L'issue marquée est $(${nom})$. Les épreuves sont indépendantes : on multiplie les probabilités le long du chemin.${P2}$$${F.map(dec).join(r` \times `)} = ${dec(v)}$$`,
fautes: [{ a: rep(ar(3 * v)), m: `C'est la probabilité d'obtenir $${s}$ succès, dans n'importe quel ordre. Ici, un seul chemin est marqué.` }, { a: rep(ar(F[0] + F[1] + F[2])), m: 'Tu as additionné les trois probabilités. Le long d\'un chemin, on multiplie.' }, { a: rep(ar(F[0] * F[1])), m: 'Tu t\'es arrêté à la deuxième épreuve. Le chemin compte trois branches.' }, { a: rep(ar(p ** (3 - s) * q ** s)), m: 'Les probabilités de $S$ et de $\\overline{S}$ sont échangées. Relis les deux premières branches de l\'arbre.' }]
});
},
() => {
const c = pick(CAS), n = rnd(8, 30), p = pas5(...c.p, [0.5]), y = pick([0, 1]);
return exo({
title: 'Loi du nombre d\'échecs', skill: 'Choisir le succès et donner les paramètres d\'une loi binomiale',
statement: y ? `${c.t(n, p)}${P2}On note $Y$ le nombre de ${c.u} qui ${c.non}. $Y$ suit aussi une loi binomiale $\\mathcal{B}(n ; p')$. Quels sont ses paramètres ?${P2}*Saisir le couple (n ; p'), avec un nombre décimal.*`
: `$X$ suit la loi binomiale $${B(n, p)}$ : elle compte les succès de $${n}$ épreuves indépendantes. On note $Y$ le nombre d'**échecs**. $Y$ suit aussi une loi binomiale $\\mathcal{B}(n ; p')$. Quels sont ses paramètres ?${P2}*Saisir le couple (n ; p'), avec un nombre décimal.*`,
answer: `(${n};${txt(1 - p)})`, hint1: 'Pour $Y$, quel est le « succès » à chaque épreuve ? Combien d\'épreuves fait-on ?', hint2: `Le nombre d'épreuves ne change pas. À chaque épreuve, la probabilité de l'issue comptée par $Y$ est $1 - ${dec(p)}$.`,
solution: `Ce sont les mêmes $${n}$ épreuves, identiques et indépendantes. On change seulement d'issue comptée : sa probabilité est $1 - ${dec(p)} = ${dec(1 - p)}$.${P2}Donc $Y$ suit la loi $${B(n, 1 - p)}$. Remarque : $Y = ${n} - X$.`,
fautes: [{ a: `(${n};${txt(p)})`, m: 'C\'est la loi de $X$. Reprends avec l\'issue que compte $Y$.' }, { a: `(${txt(1 - p)};${n})`, m: 'Les deux paramètres sont échangés : on écrit d\'abord le nombre d\'épreuves.' }]
});
}
],
2: [
() => {
const c = pick(CAS), n = rnd(12, 30), p = pas5(...c.p, [0.5]), s = pick(['ge', 'gt', 'lt', 'bt', 'ge', 'gt']), k = rnd(3, n - 6), b = k + rnd(2, 4), F = (j) => r`P(X \le ${j})`;
const I = { ge: r`1 - ${F(k - 1)}`, gt: r`1 - ${F(k)}`, lt: F(k - 1), le: F(k), eq: `P(X = ${k})` };
const bon = s === 'bt' ? `${F(b)} - ${F(k - 1)}` : I[s], txtEv = s === 'bt' ? `« le nombre de ${c.u} qui ${c.v} est compris entre $${k}$ et $${b}$, bornes incluses »` : dire(s, k, c);
const faux = s === 'bt' ? [[`${F(b)} - ${F(k)}`, `Ce calcul retire aussi la valeur $${k}$, qui convient.`], [`${F(b - 1)} - ${F(k - 1)}`, `Avec ce calcul, la valeur $${b}$ n'est pas comptée. Or elle convient.`], [`${F(b)} - ${F(k + 1)}`, `Ce calcul retire les valeurs $${k}$ et $${k + 1}$, qui conviennent.`], [`1 - ${F(k - 1)}`, `Ce calcul garde aussi les valeurs plus grandes que $${b}$.`]]
: [['ge', `Ce calcul donne $P(X \\ge ${k})$ : la valeur $${k}$ est comptée, et les suivantes aussi. Est-ce l'événement cherché ?`], ['gt', `Ce calcul retire toutes les valeurs jusqu'à $${k}$ compris : il donne $P(X > ${k})$. Est-ce l'événement cherché ?`], ['lt', `Ce nombre additionne les probabilités de $0$ à $${k - 1}$. Est-ce que ces valeurs conviennent toutes, et sont-elles les seules ?`], ['le', `Ce nombre additionne les probabilités de $0$ à $${k}$. Est-ce que ces valeurs conviennent toutes, et sont-elles les seules ?`], ['eq', `C'est la probabilité d'une seule valeur. L'événement en contient plusieurs.`]].filter(([x]) => x !== s).map(([x, m]) => [I[x], m]);
return qcm({
title: 'Quelle valeur lire sur la calculatrice ?', skill: 'Écrire une probabilité avec des probabilités cumulées',
statement: `${c.t(n, p)}${P2}La calculatrice donne les probabilités cumulées $P(X \\le \\dots)$. Quel calcul donne la probabilité de l'événement ${txtEv} ?`,
bon: `$${bon}$`, faux: melange(faux).map(([a, m]) => [`$${a}$`, m]),
hint1: 'Écris d\'abord la liste des valeurs de $X$ qui conviennent.', hint2: s === 'lt' ? 'Quelle est la plus grande valeur de $X$ qui convient ?' : 'Quelle est la plus grande valeur de $X$ qui est trop petite pour convenir ? C\'est jusqu\'à elle qu\'il faut retirer.',
solution: s === 'bt' ? `On garde les valeurs de $${k}$ à $${b}$. On part de celles de $0$ à $${b}$, et on retire celles de $0$ à $${k - 1}$.${P2}Le calcul est $${bon}$.` : `${SENS[s](k)}${P2}${s === 'lt' ? `Donc $P(X < ${k}) = ${bon}$.` : `L'événement contraire est $X \\le ${s === 'ge' ? k - 1 : k}$. Donc $P(X ${SIGNE[s]} ${k}) = ${bon}$.`}`
});
},
() => {
const [n, p, m, s, k, b, v, f] = cherche(() => {
const N = rnd(10, 25), pp = pas5(15, 85, [0.5]), d = Math.max(0, Math.round(N * pp) - rnd(2, 3)), g = pick(['ge', 'gt', 'eq', 'bt']), j = d + rnd(1, 2), h = d + rnd(3, 4), t = (i) => ar(cum(N, pp, i), 4);
const V = { ge: 1 - t(j - 1), gt: 1 - t(j), eq: t(j) - t(j - 1), bt: t(h) - t(j - 1) }[g], E = { ge: 1 - cum(N, pp, j - 1), gt: 1 - cum(N, pp, j), eq: pk(N, pp, j), bt: cum(N, pp, h) - cum(N, pp, j - 1) }[g];
const X = { ge: [1 - t(j), t(j), t(j - 1)], gt: [1 - t(j - 1), t(j), t(j - 1)], eq: [t(j), 1 - t(j), t(j + 1) - t(j)], bt: [t(h) - t(j), t(h), 1 - t(j - 1)] }[g].map((x) => ar(x, 4));
return [N, pp, d, g, j, h, ar(V, 4), X, E];
}, (l) => cum(l[0], l[1], l[2]) > 0.01 && cum(l[0], l[1], l[2] + 4) < 0.995 && l[2] + 4 < l[0] && ar(l[8], 4) === l[6] && loin([l[6], ...l[7]], 0.003));
const ks = [0, 1, 2, 3, 4].map((i) => m + i), t = (i) => n4(ar(cum(n, p, i), 4)), F = (j) => r`P(X \le ${j})`;
const ev = { ge: `X \\ge ${k}`, gt: `X > ${k}`, eq: `X = ${k}`, bt: `${k} \\le X \\le ${b}` }[s];
const cal = { ge: [`1 - ${F(k - 1)}`, `1 - ${t(k - 1)}`], gt: [`1 - ${F(k)}`, `1 - ${t(k)}`], eq: [`${F(k)} - ${F(k - 1)}`, `${t(k)} - ${t(k - 1)}`], bt: [`${F(b)} - ${F(k - 1)}`, `${t(b)} - ${t(k - 1)}`] }[s];
const M = {
ge: [`Tu as retiré aussi la valeur $${k}$. Or elle convient.`, `C'est $${F(k)}$, lu directement dans le tableau. L'inégalité est dans l'autre sens.`, 'C\'est la probabilité de l\'événement contraire.'],
gt: [`Avec ce calcul, la valeur $${k}$ est encore comptée. Or l'inégalité est stricte.`, 'C\'est la probabilité de l\'événement contraire.', `C'est $${F(k - 1)}$, lu dans le tableau. L'inégalité est dans l'autre sens.`],
eq: ['Cette valeur du tableau est cumulée : elle additionne plusieurs probabilités, à partir de $P(X = 0)$.', `C'est $P(X > ${k})$. Ici, on veut une seule valeur de $X$.`, `C'est $P(X = ${k + 1})$ : relis les deux lignes utilisées.`],
bt: [`Tu as retiré aussi la valeur $${k}$. Or elle convient.`, `C'est $${F(b)}$ : les valeurs trop petites sont encore comptées.`, `C'est $P(X \\ge ${k})$ : les valeurs plus grandes que $${b}$ sont encore comptées.`]
}[s];
return exo({
title: 'Calculer avec une table de probabilités cumulées', skill: 'Utiliser des probabilités cumulées',
statement: `$X$ suit la loi binomiale $${B(n, p)}$. Voici des valeurs lues sur la calculatrice, arrondies au dix-millième.${P2}${tableau([['$k$', '$P(X \\le k)$'], ...ks.map((i) => [`$${i}$`, `$${t(i)}$`])])}${P2}À l'aide de ce tableau, calculer $P(${ev})$.${P2}*Garder les quatre décimales.*`,
answer: rep(v), hint1: 'Quelles valeurs de $X$ conviennent ? Chaque case du tableau additionne les probabilités depuis $P(X = 0)$.', hint2: `On cherche $${cal[0]}$.`,
solution: `On écrit la probabilité avec des valeurs du tableau :${P2}$$\\begin{aligned} &P(${ev}) \\\\ &= ${cal[0]} \\\\ &\\approx ${cal[1]} \\\\ &= ${n4(v)} \\end{aligned}$$`, fautes: f.map((x, i) => ({ a: rep(x), m: M[i] }))
});
},
() => {
const [n, p, F] = cherche(() => {
const N = pick([8, 9, 10, 12]), a = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9]), D = pick([-0.3, 0.3]);
return [N, a, [[N, ar(1 - a)], [N, ar(a + D)], [N + pick([4, 5]), a], [N - 3, a]]];
}, ([, a, l]) => l[1][1] > 0.05 && l[1][1] < 0.95 && Math.abs(l[0][1] - l[1][1]) > 0.05 && Math.abs(l[0][1] - a) > 0.15);
const v = Array.from({ length: n + 1 }, (_, k) => pk(n, p, k)), M = (N, x) => (N !== n ? `Lis l'axe du bas : quelle est la plus grande valeur possible de $X$ ? Avec cette loi, ce serait $${N}$.` : `Avec cette loi, l'espérance serait $${n} \\times ${dec(x)} = ${dec(n * x)}$. Les bâtons les plus hauts sont-ils près de ce nombre ?`);
return qcm({
title: 'Associer un diagramme à une loi binomiale', skill: 'Relier l\'allure d\'une loi binomiale à ses paramètres',
statement: `Voici le diagramme en bâtons d'une loi binomiale. Toutes les valeurs possibles de $X$ sont sur l'axe.${fig(`Diagramme en bâtons, valeurs de 0 à ${n}. ${v.map((x, i) => `${i} : ${x < 0.005 ? 'presque 0' : txt(ar(x, 2))}`).join(' ; ')}.`, batons(v))}Quelle est cette loi ?`,
bon: `$${B(n, p)}$`, faux: melange(F).map(([N, x]) => [`$${B(N, x)}$`, M(N, x)]),
hint1: 'La plus grande valeur de l\'axe donne $n$. Où sont les bâtons les plus hauts ?', hint2: 'Les bâtons les plus hauts sont proches de l\'espérance $np$.',
solution: `Les valeurs vont de $0$ à $${n}$, donc $n = ${n}$.${P2}Les bâtons les plus hauts sont proches de $np$. Avec $p = ${dec(p)}$, $np = ${dec(n * p)}$ : c'est bien là que le diagramme est le plus haut. La loi est $${B(n, p)}$.`
});
},
() => {
const [A, Z] = prenoms(2), c = pick([
[(a, b) => `Une maison a deux alarmes indépendantes. Lors d'une intrusion, la première se déclenche avec la probabilité $${a}$, la seconde avec la probabilité $${b}$.`, 'exactement une alarme se déclenche', 'au moins une alarme se déclenche', 'aucune alarme ne se déclenche', 6, 9],
[(a, b) => `${A.nom} et ${Z.nom} tirent chacun un penalty. ${A.nom} marque avec la probabilité $${a}$, ${Z.nom} avec la probabilité $${b}$. Les deux tirs sont indépendants.`, 'exactement un des deux tirs soit marqué', 'au moins un des deux tirs soit marqué', 'aucun des deux tirs ne soit marqué', 6, 9],
[(a, b) => `Deux feux tricolores fonctionnent de façon indépendante. À l'arrivée d'un cycliste, le premier est vert avec la probabilité $${a}$, le second avec la probabilité $${b}$.`, 'exactement un des deux feux soit vert', 'au moins un des deux feux soit vert', 'aucun des deux feux ne soit vert', 2, 7]]);
const w = rnd(1, 3), [a, b, v, f] = cherche(() => {
const x = rnd(c[4], c[5]) / 10, y = rnd(c[4], c[5]) / 10, un = x * (1 - y), deux = (1 - x) * y;
return [x, y, ar([un + deux, 1 - (1 - x) * (1 - y), (1 - x) * (1 - y)][w - 1]), [[x + y, x * y, un, deux, ar(x + y - x * y)], [x + y, un + deux, x * y, un], [1 - x * y, 1 - x + 1 - y, x * y, 1 - (1 - x) * (1 - y)]][w - 1].map((z) => ar(z))];
}, ([x, y, z, l]) => x !== y && x !== 0.5 && y !== 0.5 && ar(x + y) !== 1 && loin([z, ...l], 0.005));
const S = 'On additionne seulement les probabilités de chemins complets. Commence par multiplier le long de chaque chemin.', D = 'C\'est la probabilité que les deux épreuves réussissent.', U = 'C\'est la probabilité d\'un seul chemin. Un autre chemin convient aussi.';
const M = [[S, D, U, U, 'Ce nombre compte aussi le cas où les deux réussissent. Relis le mot « exactement ».'], [S, 'C\'est la probabilité d\'avoir exactement une réussite. « Au moins une » permet aussi deux réussites.', D, 'C\'est la probabilité d\'un seul chemin. D\'autres chemins conviennent aussi.'], ['C\'est la probabilité que les deux ne réussissent pas ensemble : une seule réussite est encore possible.', S, D, 'C\'est la probabilité de l\'événement contraire.']][w - 1];
const na = dec(1 - a), nz = dec(1 - b), [u, z] = [dec(a), dec(b)];
return exo({
title: 'Deux épreuves indépendantes différentes', skill: 'Calculer une probabilité dans une succession d\'épreuves indépendantes',
statement: `${c[0](u, z)}${P2}Quelle est la probabilité qu'${c[w]} ?${P2}*Écrire un nombre décimal, sans arrondir.*`, answer: rep(v),
hint1: 'Représente les deux épreuves par un arbre à quatre chemins. Lesquels conviennent ?', hint2: ['Deux chemins conviennent : réussite puis échec, ou échec puis réussite.', 'Quel est l\'événement contraire ? Il correspond à un seul chemin.', `Un seul chemin convient : deux échecs, de probabilités $${na}$ et $${nz}$.`][w - 1],
solution: `Avec $S$ pour « réussite » à chaque épreuve :${P2}${arbre([{ nom: 'S', p: txt(a), suites: [{ nom: 'S', p: txt(b) }, { nom: '!S', p: txt(1 - b) }] }, { nom: '!S', p: txt(1 - a), suites: [{ nom: 'S', p: txt(b) }, { nom: '!S', p: txt(1 - b) }] }])}${P2}${[`Deux chemins conviennent :${P2}$$${u} \\times ${nz} + ${na} \\times ${z} = ${dec(a * (1 - b))} + ${dec((1 - a) * b)} = ${dec(v)}$$`, `L'événement contraire est « deux échecs » :${P2}$$1 - ${na} \\times ${nz} = 1 - ${dec((1 - a) * (1 - b))} = ${dec(v)}$$`, `Un seul chemin convient, celui des deux échecs :${P2}$$${na} \\times ${nz} = ${dec(v)}$$`][w - 1]}`,
fautes: f.map((x, i) => ({ a: rep(x), m: M[i] }))
});
}
],
3: [
() => {
const ic = rnd(0, 2), [n, p] = cherche(() => [rnd(2, 4), rnd(...[[3, 9], [1, 4], [6, 9]][ic]) / 10], ([m, x]) => x !== 0.5 && !(m === 4 && (x === 0.1 || x === 0.9))), g = pick([0, 1, 2]), q = ar(1 - p), v = ar([q ** n, p ** n, 1 - q ** n][g]), N = ['', '', 'deux', 'trois', 'quatre'][n];
const c = [
['À chaque lancer, un joueur de basket marque avec la même probabilité $p$. Ses lancers sont indépendants.', `Il fait ${N} lancers.`, 'ne marque aucun panier', 'marque tous ses paniers', 'marque au moins un panier', 'de la probabilité $p$ qu\'il marque un panier à un lancer'],
['Une roue de loterie s\'arrête sur un secteur gagnant avec la probabilité $p$. Les tours sont indépendants.', `Un joueur la fait tourner ${N} fois.`, 'ne gagne jamais', 'gagne à chaque fois', 'gagne au moins une fois', 'de la probabilité $p$ de gagner à un tour'],
['Un livreur arrive à l\'heure avec la même probabilité $p$ à chaque livraison. Les livraisons sont indépendantes.', `Il fait ${N} livraisons.`, 'n\'arrive jamais à l\'heure', 'arrive à l\'heure chaque fois', 'arrive au moins une fois à l\'heure', 'de la probabilité $p$ qu\'il arrive à l\'heure pour une livraison']][ic];
const b = g === 1 ? 'p' : '(1 - p)', w = g === 1 ? p : q, rac = n === 2 ? 'le carré' : n === 3 ? 'le cube' : 'la puissance quatrième';
const F = [[ar(1 - p), g === 1 ? 'C\'est la probabilité de l\'échec. Relis ce que désigne $p$.' : 'C\'est la valeur de $1 - p$, la probabilité de l\'échec. Il reste une étape.'], [ar(v / n, 9), `Tu as divisé par $${n}$. Le long d'un chemin, on multiplie ${N} fois la même probabilité : c'est une puissance.`], [ar(1 - v), g === 2 ? 'C\'est la probabilité que toutes les épreuves échouent. On cherche la probabilité pour une seule épreuve.' : `C'est la probabilité de l'événement contraire, pour les ${N} épreuves. On cherche la probabilité pour une seule.`]].filter(([x]) => Math.abs(x - p) > 1e-9);
return exo({
title: 'Retrouver p à partir d\'une probabilité', skill: 'Résoudre une équation donnée par une loi binomiale',
statement: `${c[0]}${P2}${c[1]} La probabilité qu'il ${c[2 + g]} est $${dec(v)}$. Quelle est la valeur ${c[5]} ?`, answer: rep(p),
hint1: g === 2 ? 'Passe d\'abord à l\'événement contraire : aucune réussite.' : 'Combien de chemins de l\'arbre conviennent ? Écris leur probabilité en fonction de $p$.', hint2: g === 2 ? `$(1 - p)^{${n}} = 1 - ${dec(v)}$.` : `$${b}^{${n}} = ${dec(v)}$. Quel nombre positif a pour ${n === 2 ? 'carré' : n === 3 ? 'cube' : 'puissance quatrième'} $${dec(v)}$ ?`,
solution: `Un seul chemin correspond à ${g === 1 ? 'des succès partout' : 'des échecs partout'}. ${g === 2 ? `Par l'événement contraire, $(1 - p)^{${n}} = 1 - ${dec(v)} = ${dec(1 - v)}$.` : `Donc $${b}^{${n}} = ${dec(v)}$.`}${P2}Or $${dec(w)}^{${n}} = ${dec(w ** n)}$, et un seul nombre positif a ${rac === 'le carré' ? 'ce carré' : rac === 'le cube' ? 'ce cube' : 'cette puissance quatrième'}. Donc ${g === 1 ? `$p = ${dec(p)}$` : `$1 - p = ${dec(q)}$, et $p = ${dec(p)}$`}.`,
fautes: F.filter(([x], i) => F.findIndex(([y]) => y === x) === i).map(([x, m]) => ({ a: rep(x), m }))
});
},
() => {
const c = pick(CAS), e = prenom(), faux = rnd(1, 4), s = pick(['ge', 'gt']);
const [n, p, k, lp, F] = cherche(() => { const N = rnd(12, 20), x = pas5(...c.p, [0.5]), y = faux === 1 ? ar(1 - x) : x, j = Math.round(N * y) + rnd(-1, 1), h = (s === 'ge' ? j - 1 : j) + (faux === 2 || faux === 3 ? (s === 'ge' ? 1 : -1) : 0); return [N, x, j, y, ar(cum(N, y, h), 4), h]; }, ([N, , j, , f]) => j > 2 && j < N - 2 && f > 0.15 && f < 0.85);
const autre = s === 'ge' ? 'gt' : 'ge', s2 = faux === 2 ? autre : s, h0 = s2 === 'ge' ? k - 1 : k, h = faux === 3 ? (s2 === 'ge' ? k : k - 1) : h0, val = ar(1 - F, 4), res = faux === 4 ? ar(val + 0.1, 4) : val;
const phr = s === 'ge' ? `Au moins $${k}$ ${c.u} ${c.v}` : `Plus de $${k}$ ${c.u} ${c.v}`;
const why = ['', `La probabilité du succès est $${dec(p)}$, et non $${dec(lp)}$ : $X$ compte les ${c.u} qui ${c.v}.`, `${SENS[s](k)} L'événement est $X ${SIGNE[s]} ${k}$.`, `Le contraire de $X ${SIGNE[s]} ${k}$ est $X \\le ${h0}$. Il faut donc $1 - P(X \\le ${h0})$.`, `$1 - ${n4(F)} = ${n4(val)}$, et non $${n4(res)}$.`][faux];
return exo({
title: 'Première ligne fausse : probabilité cumulée', skill: 'Contrôler un raisonnement avec une loi binomiale',
statement: `${c.t(n, p)}${P2}${e.nom} cherche la probabilité de l'événement « ${phr[0].toLowerCase()}${phr.slice(1)} ». La valeur prise à la calculatrice est bien celle de la loi écrite à la ligne 1.${P2}**Ligne 1** : $X$ suit la loi $${B(n, lp)}$.${P2}**Ligne 2** : on cherche $P(X ${SIGNE[s2]} ${k})$.${P2}**Ligne 3** : $P(X ${SIGNE[s2]} ${k}) = 1 - P(X \\le ${h})$.${P2}**Ligne 4** : $1 - P(X \\le ${h}) \\approx 1 - ${n4(F)} = ${n4(res)}$.${P2}Quelle est la **première ligne fausse** ? Écrire seulement son numéro.`,
answer: String(faux), hint1: 'Contrôle chaque ligne avec l\'énoncé, puis avec la ligne juste avant.', hint2: 'Quatre questions : la bonne probabilité de succès ? la bonne inégalité ? le bon événement contraire ? la bonne soustraction ?',
solution: `La première ligne fausse est la **ligne ${faux}**.${P2}${why}`,
fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(faux)), m: 'Relis dans l\'ordre : ce que compte $X$, la phrase traduite, l\'événement contraire, puis la soustraction. Une ligne est juste si elle découle bien de la précédente.' }]
});
},
() => {
const c = pick([
{ t: (a, b) => `Un atelier prépare des colis. Un colis est complet avec la probabilité $${a}$. Il est livré à temps avec la probabilité $${b}$, indépendamment de son contenu. Un colis est « réussi » s'il est complet **et** livré à temps.`, n: (m) => `On suit $${m}$ colis, indépendants les uns des autres.`, u: 'colis', r: ['réussi', 'réussis'], A: [80, 95], B: [70, 90] },
{ t: (a, b) => `Dans un jeu vidéo, chaque niveau comporte deux épreuves indépendantes. On réussit la première avec la probabilité $${a}$, la seconde avec la probabilité $${b}$. Un niveau est « gagné » si les deux épreuves sont réussies.`, n: (m) => `On joue $${m}$ niveaux, indépendants les uns des autres.`, u: ['niveau', 'niveaux'], r: ['gagné', 'gagnés'], A: [60, 90], B: [50, 80] },
{ t: (a, b) => `Une plante est « sauvée » si elle survit à l'hiver **et** à la sécheresse. Elle survit à l'hiver avec la probabilité $${a}$, à la sécheresse avec la probabilité $${b}$, de façon indépendante.`, n: (m) => `Un parc compte $${m}$ jeunes plantes, indépendantes les unes des autres.`, u: ['plante', 'plantes'], r: ['sauvée', 'sauvées'], A: [70, 90], B: [60, 85] }]);
const u = [].concat(c.u, c.u);
const [a, b, n, k, v, f] = cherche(() => {
const x = pas5(...c.A), y = pas5(...c.B), p = ar(x * y), N = rnd(3, 6), j = rnd(1, N - 1), V = pk(N, p, j);
return [x, y, N, j, V, [p ** j * (1 - p) ** (N - j), pk(N, x, j), pk(N, y, j), choix(N, j) * p ** j, pk(N, p, N - j)]];
}, ([x, y, , , V, l]) => x !== y && V > 0.02 && [V, ...l].every((z) => net(z, 3)) && loin([V, ...l].map((z) => ar(z, 3)), 0.0015)), p = ar(a * b);
return exo({
title: 'Construire d\'abord l\'épreuve de Bernoulli', skill: 'Modéliser une situation en deux temps par une loi binomiale',
statement: `${c.t(dec(a), dec(b))}${P2}${c.n(n)} Quelle est la probabilité qu'exactement $${k}$ ${k > 1 ? `${u[1]} soient ${c.r[1]}` : `${u[0]} soit ${c.r[0]}`} ? Arrondir au millième.`, answer: rep(ar(v, 3)),
hint1: 'Une épreuve de Bernoulli doit avoir une seule probabilité de succès $p$. Quelle est-elle, quand deux conditions doivent être vérifiées ?', hint2: `$p = ${dec(a)} \\times ${dec(b)} = ${dec(p)}$. Le nombre de succès suit une loi binomiale.`,
solution: `Les deux conditions sont indépendantes : $p = ${dec(a)} \\times ${dec(b)} = ${dec(p)}$.${P2}On répète $${n}$ épreuves identiques et indépendantes. Le nombre $X$ de succès suit $${B(n, p)}$.${P2}$$\\begin{aligned} P(X = ${k}) &= ${bin(n, k)} \\times ${dec(p)}${ex(k)} \\times ${dec(1 - p)}${ex(n - k)} \\\\ &${eg(v)} ${dec(ar(v, 3))} \\end{aligned}$$`,
fautes: [['C\'est la probabilité d\'un seul chemin. Il manque le nombre de chemins qui ont ce nombre de succès.'], [`Tu as utilisé seulement $${dec(a)}$ comme probabilité de succès. Il faut que les deux conditions soient vérifiées.`], [`Tu as utilisé seulement $${dec(b)}$ comme probabilité de succès. Il faut que les deux conditions soient vérifiées.`], ['Il manque les échecs : chaque chemin contient aussi des branches « échec ».'], ['Le nombre de succès et le nombre d\'échecs sont échangés. Relis ce que l\'on compte.']].map(([m], i) => ({ a: rep(ar(f[i], 3)), m }))
});
},
() => {
if (rnd(0, 1)) {
const [n, k] = cherche(() => [rnd(4, 9), rnd(2, 6)], ([a, b]) => b < a - 1), c = choix(n, k);
return ordre({
titre: 'Étapes d\'un raisonnement à remettre dans l\'ordre', competence: 'Démontrer l\'expression de la loi binomiale', redaction: true,
sujet: `$X$ compte les succès d'un schéma de Bernoulli de paramètres $${n}$ et $p$. On veut démontrer que $P(X = ${k}) = ${bin(n, k)}\\, p^{${k}}(1-p)^{${n - k}}$. Les étapes sont mélangées.`,
etapes: [`On considère une issue précise qui a $${k}$ succès : elle contient donc aussi $${n - k}$ échecs.`, `Les épreuves sont indépendantes, donc la probabilité de cette issue est le produit $p^{${k}}(1-p)^{${n - k}}$.`, 'Ce produit ne dépend pas de la place des succès : toutes les issues de ce type ont donc cette même probabilité.', `Il reste à compter ces issues de même probabilité : on choisit les $${k}$ rangs des succès parmi $${n}$, donc il y en a $${bin(n, k)} = ${c}$.`, `Ces $${c}$ issues sont incompatibles deux à deux : on additionne $${c}$ fois la même probabilité, ce qui donne la formule.`],
retenir: 'La formule se lit : (nombre de chemins) × (probabilité d\'un chemin).', indice: 'On part d\'une seule issue. Cherche dans chaque étape ce qu\'elle reprend de la précédente : « cette issue », « ce produit », « ces issues ».'
});
}
const [p, s] = cherche(() => [pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4]), pick([0.9, 0.95, 0.99])], ([a, b]) => { const x = Math.log(1 - b) / Math.log(1 - a); return Math.abs(x - Math.round(x)) > 0.06; }), q = dec(1 - p), x = Math.log(1 - s) / Math.log(1 - p), d = dec(1 - s);
return ordre({
titre: 'Étapes d\'un raisonnement à remettre dans l\'ordre', competence: 'Rédiger la recherche d\'un nombre minimal d\'épreuves', redaction: true,
sujet: `On répète $n$ fois, de façon indépendante, une épreuve de Bernoulli de paramètre $${dec(p)}$. On cherche le plus petit $n$ pour lequel la probabilité d'obtenir au moins un succès est supérieure ou égale à $${dec(s)}$. Les étapes sont mélangées.`,
etapes: [`Le nombre $X$ de succès suit la loi $\\mathcal{B}(n ; ${dec(p)})$, donc $P(X = 0) = ${q}^n$.`, `On passe au contraire de cet événement $X = 0$ : $P(X \\ge 1) = 1 - ${q}^n$.`, `La condition $1 - ${q}^n \\ge ${dec(s)}$ équivaut alors à $${q}^n \\le ${d}$.`, `On applique la fonction $\\ln$, croissante, à cette dernière inégalité : $n\\ln(${q}) \\le \\ln(${d})$.`, `On divise par $\\ln(${q})$, qui est négatif : le sens change et $n \\ge \\dfrac{\\ln(${d})}{\\ln(${q})}$.`, `Ce quotient vaut environ $${dec(ar(x, 1))}$, et $n$ est entier : la réponse est $n = ${Math.ceil(x)}$.`],
retenir: 'Diviser par $\\ln(q)$, avec $0 < q < 1$, change le sens de l\'inégalité.', indice: 'On commence par la loi de $X$. Chaque étape transforme l\'égalité ou l\'inégalité de la précédente.'
});
},
() => {
const [n, p, k, s, l] = cherche(() => { const N = rnd(5, 12), x = rnd(2, 8) / 10, j = Math.round(N * x) + rnd(-1, 1), g = pick(['ge', 'eq', 'le', 'gt', 'lt', 'E']); return [N, x, j, g, [cum(N, x, j), 1 - cum(N, x, j), pk(N, x, j), 1 - cum(N, x, j - 1), cum(N, x, j - 1)]]; }, ([N, , j, , w]) => j > 1 && j < N - 1 && loin(w, 0.05));
const op = { ge: '>=', gt: '>', le: '<=', lt: '<', eq: '==' }[s], nom = (g) => (g === 'E' ? '$E(X)$' : `$P(X ${SIGNE[g]} ${k})$`);
const code = ['from random import random', '', 'def essai():', '    x = 0', `    for i in range(${n}):`, `        if random() < ${p}:`, '            x = x + 1', '    return x', '', 'c = 0', 'for j in range(100000):', ...(s === 'E' ? ['    c = c + essai()'] : [`    if essai() ${op} ${k}:`, '        c = c + 1']), 'print(c / 100000)'];
const M = { E: 'Pour approcher une moyenne, il faudrait additionner les résultats des essais. Que compte vraiment $c$ ?', x: s === 'E' ? 'Pour approcher une probabilité, il faudrait compter les essais qui vérifient une condition. Que fait-on ici à $c$ ?' : 'Relis la condition après « if essai() » : est-ce la même inégalité ou égalité ?' };
return qcm({
title: 'Ce que calcule une simulation', skill: 'Relier une simulation en Python à une loi binomiale',
statement: `$X$ suit la loi binomiale $${B(n, p)}$. On exécute ce programme.${programme(code, 'python')}De quel nombre la valeur affichée est-elle proche ?`, bon: nom(s),
faux: melange(['ge', 'gt', 'le', 'lt', 'eq', 'E'].filter((g) => g !== s)).slice(0, 3).map((g) => [nom(g), g === 'E' ? M.E : M.x]),
hint1: 'Que renvoie la fonction « essai » ? Elle simule combien d\'épreuves ?', hint2: 'Quand la variable $c$ augmente-t-elle, et de combien ? À la fin, on la divise par le nombre d\'essais.',
solution: `La fonction « essai » simule $${n}$ épreuves et renvoie le nombre de succès : c'est une valeur prise au hasard selon la loi de $X$.${P2}${s === 'E' ? 'La variable $c$ additionne tous ces nombres. On divise par $100\\,000$ : c\'est la moyenne des valeurs obtenues.' : `La variable $c$ compte les essais pour lesquels $X ${SIGNE[s]} ${k}$. On divise par $100\\,000$ : c'est la fréquence de cet événement.`}${P2}D'après la loi des grands nombres, le résultat est proche de ${nom(s)}.`
});
}
],
4: [
() => {
const c = pick([
{ t: (n, p) => `$${n}$ élèves déjeunent à la cantine. Chaque élève choisit le plat végétarien avec la probabilité $${p}$, indépendamment des autres.`, x: 'le nombre d\'élèves qui choisissent ce plat', q: 'Combien de plats végétariens faut-il préparer, au minimum, pour que la probabilité d\'en manquer', u: 'plats végétariens', n: [60, 120], p: [15, 35] },
{ t: (n, p) => `Une entreprise a $${n}$ salariés. Chaque salarié vient à vélo avec la probabilité $${p}$, indépendamment des autres.`, x: 'le nombre de salariés qui viennent à vélo', q: 'Combien de places faut-il prévoir, au minimum, dans le garage à vélos pour que la probabilité d\'en manquer', u: 'places', n: [40, 90], p: [10, 30] },
{ t: (n, p) => `Un musée attend $${n}$ visiteurs. Chaque visiteur demande un audioguide avec la probabilité $${p}$, indépendamment des autres.`, x: 'le nombre d\'audioguides demandés', q: 'Combien d\'audioguides faut-il avoir, au minimum, pour que la probabilité d\'en manquer', u: 'audioguides', n: [50, 100], p: [30, 60] }]);
const [n, p, al, k, m] = cherche(() => { const N = 5 * rnd(c.n[0] / 5, c.n[1] / 5), x = pas5(...c.p), a = pick([0.01, 0.02, 0.05, 0.1]); let j = 0; while (1 - cum(N, x, j) > a) j++; return [N, x, a, j, j - rnd(1, 3)]; }, ([N, x, a, j]) => [j - 1, j].every((i) => Math.abs(1 - cum(N, x, i) - a) > 0.0006) && ar(N * x) < j - 4);
const ks = [0, 1, 2, 3, 4].map((i) => m + i), t = (i) => n4(ar(cum(n, p, i), 4)), E = n * p, risque = (i) => n4(ar(1 - ar(cum(n, p, i), 4), 4));
return exo({
title: 'Combien faut-il en prévoir ?', skill: 'Résoudre un problème de seuil avec une loi binomiale',
statement: `${c.t(n, dec(p))} On note $X$ ${c.x}. On donne :${P2}${tableau([['$k$', '$P(X \\le k)$'], ...ks.map((i) => [`$${i}$`, `$${t(i)}$`])])}${P2}${c.q} soit inférieure ou égale à $${dec(al)}$ ?`, answer: String(k),
hint1: 'On en manque quand la demande dépasse ce qui est prévu. Avec $k$ prévus, quel est cet événement ?', hint2: `On cherche le plus petit $k$ tel que $P(X > k) \\le ${dec(al)}$, avec $P(X > k) = 1 - P(X \\le k)$.`,
solution: `Avec $k$ ${c.u}, on en manque si $X > k$. On veut $P(X > k) \\le ${dec(al)}$, c'est-à-dire $P(X \\le k) \\ge ${dec(1 - al)}$.${P2}• Pour $k = ${k - 1}$ : $P(X > ${k - 1}) \\approx ${risque(k - 1)}$, c'est trop.${P2}• Pour $k = ${k}$ : $P(X > ${k}) \\approx ${risque(k)}$, cela convient.${P2}Il faut donc en prévoir au moins $${k}$. En moyenne, on en demande seulement $${dec(E)}$.`,
fautes: [{ a: String(k - 1), m: `Avec ce nombre, la probabilité d'en manquer est environ $${risque(k - 1)}$. Compare ce risque à celui qui est accepté.` }, { a: rep(E), m: 'C\'est la demande moyenne, $np$. Avec ce stock, on en manquerait très souvent.' }, { a: ks.filter((i) => i > k).map(String).concat(String(m + 5)), m: 'Avec ce nombre, le risque est bien accepté. Peut-on en prévoir moins ?' }]
});
},
() => {
const jeu = rnd(0, 1), PA = jeu ? [[[3, 2], [5, 3]], [[1, 1], [3, 2]], [[2, 1], [4, 2]], [[2, 1], [5, 2]]] : [[[2, 1], [4, 2]], [[3, 1], [5, 2]], [[2, 1], [5, 3]], [[1, 1], [3, 2]]];
const au = (N, x, j) => { let s = 0; for (let i = j; i <= N; i++) s += pk(N, x, i); return s; };
const [p, d, v] = cherche(() => { const x = jeu ? pas5(25, 70, [0.5]) : pas5(55, 90), D = melange(pick(PA)); return [x, D, D.map(([N, j]) => au(N, x, j))]; }, ([x, D, V]) => { const i = V[0] > V[1] ? 0 : 1, e = pk(D[i][0], x, D[i][1]); return D[i][0] > 1 && Math.abs(V[0] - V[1]) > 0.012 && [...V, e].every((z) => net(z, 3)) && Math.abs(e - V[1 - i]) > 0.002; });
const i = v[0] > v[1] ? 0 : 1, [g, h] = [d[i], d[1 - i]], R = v.map((x) => ar(x, 3)), s = (x, y) => (x > 1 ? `${y}s` : y);
const dit = ([N, j], l) => (jeu ? `**Défi ${l}** : tirer $${N}$ ${s(N, 'flèche')} et toucher la cible ${j === N ? (N > 1 ? 'à chaque fois' : '') : `au moins $${j}$ fois`}.`.replace(/ \.$/, '.') : `**Montage ${l}** : $${N}$ ${s(N, 'capteur')} ; l'alarme sonne ${N === 1 ? 's\'il fonctionne' : `si au moins $${j}$ ${s(j, 'capteur')} ${j > 1 ? 'fonctionnent' : 'fonctionne'}`}.`);
const det = ([N, j]) => { const Q = dec(1 - p); if (N === 1) return `P(X \\ge 1) = ${dec(p)}`; const tm = Array.from({ length: j }, (_, z) => (z === 0 ? `${Q}^{${N}}` : `${bin(N, z)} \\times ${dec(p)}${ex(z)} \\times ${Q}${ex(N - z)}`)); return `\\begin{aligned} P(X \\ge ${j}) &= 1 - P(X \\le ${j - 1}) \\\\ &= 1 - ${tm.join(' \\\\ &\\quad - ')} \\\\ &${eg(au(N, p, j))} ${dec(ar(au(N, p, j), 3))} \\end{aligned}`; };
return exo({
title: 'Choisir la règle la plus favorable', skill: 'Comparer deux probabilités de nombre de succès',
statement: jeu ? `Une archère touche la cible avec la probabilité $${dec(p)}$ à chaque tir. Ses tirs sont indépendants. Elle choisit un défi.${P2}${dit(d[0], 1)}${P2}${dit(d[1], 2)}${P2}Quelle est la probabilité de réussir le défi qui lui est le plus favorable ? Arrondir au millième.`
: `Lors d'une intrusion, un capteur fonctionne avec la probabilité $${dec(p)}$, indépendamment des autres. On compare deux montages.${P2}${dit(d[0], 1)}${P2}${dit(d[1], 2)}${P2}Quelle est la probabilité que l'alarme sonne avec le montage le plus fiable ? Arrondir au millième.`,
answer: rep(R[i]), hint1: 'Il y a deux calculs à faire, un pour chaque règle. On compare ensuite les résultats.', hint2: 'Pour chaque règle, écris la loi du nombre de succès, puis passe à l\'événement contraire.',
solution: `On note $X$ le nombre de succès ; il suit $\\mathcal{B}(n ; ${dec(p)})$.${P2}• ${jeu ? 'Défi' : 'Montage'} 1, $n = ${d[0][0]}$ :${P2}$$${det(d[0])}$$${P2}• ${jeu ? 'Défi' : 'Montage'} 2, $n = ${d[1][0]}$ :${P2}$$${det(d[1])}$$${P2}Le ${jeu ? 'défi' : 'montage'} $${i + 1}$ est le plus ${jeu ? 'favorable' : 'fiable'}. La probabilité cherchée est $${dec(R[i])}$, au millième près.`,
fautes: [{ a: rep(R[1 - i]), m: `C'est le résultat pour une des deux règles. As-tu calculé l'autre ? Compare avant de répondre.` }, { a: rep(ar(pk(g[0], p, g[1]), 3)), m: `Tu as calculé la probabilité d'obtenir **exactement** $${g[1]}$ succès. La règle dit « au moins ».` }, { a: rep(ar(1 - v[i], 3)), m: 'C\'est la probabilité d\'un échec. On demande celle de la réussite.' }, { a: rep(ar(pk(h[0], p, h[1]), 3)), m: `Tu as calculé la probabilité d'obtenir **exactement** $${h[1]}$ succès. La règle dit « au moins ».` }].filter((x, j, l) => l.findIndex((y) => y.a === x.a) === j && (x.a !== rep(ar(p, 3)) || j === 0))
});
},
() => {
const c = pick([
[(p) => `Chaque message envoyé par un appareil se perd avec la probabilité $${p}$, indépendamment des autres.`, 'Combien de messages peut-il envoyer, au maximum, pour que la probabilité de n\'en perdre aucun', 'message perdu', 'messages'],
[(p) => `Une machine fabrique des pièces. Chaque pièce est défectueuse avec la probabilité $${p}$, indépendamment des autres.`, 'Combien de pièces peut contenir un lot, au maximum, pour que la probabilité de n\'y trouver aucune pièce défectueuse', 'pièce défectueuse', 'pièces'],
[(p) => `Un robot soude des pièces. Chaque soudure a un défaut avec la probabilité $${p}$, indépendamment des autres.`, 'Combien de soudures peut-il faire, au maximum, pour que la probabilité de n\'avoir aucun défaut', 'défaut', 'soudures']]);
const [p, s, x, f] = cherche(() => { const a = pick([0.01, 0.02, 0.03, 0.04, 0.05]), b = pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9]), y = Math.log(b) / Math.log(1 - a); return [a, b, y, [Math.floor((1 - b) / a + 1e-9), Math.floor(Math.log(1 - b) / Math.log(1 - a)), Math.ceil(y)]]; }, ([, , y, l]) => y > 2 && Math.abs(y - Math.round(y)) > 0.05 && new Set([Math.floor(y), ...l]).size === 4), n = Math.floor(x), q = dec(1 - p), pr = (k) => dec(ar((1 - p) ** k, 3));
return exo({
title: 'Nombre maximal d\'épreuves sans incident', skill: 'Résoudre une inéquation pour trouver un nombre maximal d\'épreuves',
statement: `${c[0](dec(p))}${P2}${c[1]} soit supérieure ou égale à $${dec(s)}$ ?`, answer: String(n),
hint1: `Pour $n$ ${c[3]}, écris la probabilité de n'avoir aucun incident.`, hint2: `On résout $${q}^n \\ge ${dec(s)}$ avec $\\ln$. Quel est le signe de $\\ln(${q})$ ?`,
solution: `Le nombre d'incidents pour $n$ ${c[3]} suit $\\mathcal{B}(n ; ${dec(p)})$. La probabilité de n'en avoir aucun est $${q}^n$.${P2}On résout $${q}^n \\ge ${dec(s)}$, c'est-à-dire $n\\ln(${q}) \\ge \\ln(${dec(s)})$. Comme $\\ln(${q}) < 0$, le sens change en divisant :${P2}$$n \\le \\frac{\\ln(${dec(s)})}{\\ln(${q})} \\approx ${dec(ar(x, 2))}$$${P2}Le plus grand entier qui convient est $${n}$. On vérifie : $${q}^{${n}} \\approx ${pr(n)}$ et $${q}^{${n + 1}} \\approx ${pr(n + 1)}$.`,
fautes: [{ a: String(f[2]), m: `Vérifie avec ce nombre : la probabilité de n'avoir aucun incident est environ $${dec(ar((1 - p) ** f[2], 4))}$. Le seuil est-il respecté ?` }, { a: String(f[0]), m: 'Tu as additionné les risques. Les probabilités d\'épreuves indépendantes se multiplient : écris une puissance.' }, { a: String(f[1]), m: `Ce calcul concerne la condition « au moins un incident, avec une probabilité de $${dec(s)}$ ». Ici, on ne veut aucun incident.` }]
});
},
() => {
const [n, k] = cherche(() => [rnd(4, 12), rnd(1, 5)], ([a, b]) => b < a - 1 && 2 * b !== a && a !== 10 && !(a === 4 && b === 1) && 2 * b !== a + 1 && b / a < 0.7), c = pick([
[`Un jeu est réglé pour que chaque joueur gagne avec la probabilité $p$. $${n}$ personnes jouent, indépendamment les unes des autres.`, `exactement $${k}$ ${k > 1 ? 'gagnants' : 'gagnant'}`],
[`On fait tourner $${n}$ fois une roue de loterie. À chaque tour, elle s'arrête sur le secteur gagnant avec la probabilité $p$, qui dépend de la taille du secteur. Les tours sont indépendants.`, `exactement $${k}$ ${k > 1 ? 'tours gagnants' : 'tour gagnant'}`],
[`Une urne contient une proportion $p$ de boules rouges. On tire $${n}$ fois une boule, avec remise.`, `exactement $${k}$ ${k > 1 ? 'tirages d\'une boule rouge' : 'tirage d\'une boule rouge'}`]]);
const m = n - k, cb = choix(n, k), pa = k === 1 ? '' : k === 2 ? 'p' : `p^{${k - 1}}`, e = ex;
const F = [[rep(m, n), `Avec cette valeur, on obtiendrait en moyenne $${m}$ succès. Relis le nombre de succès voulu.`], ...(k < m ? [[rep(k, m), `Tu as comparé les succès aux échecs. Étudie la fonction de $p$ : où change-t-elle de sens de variation ?`]] : []), ...(k > 1 ? [[rep(1, n), 'Avec cette valeur, on obtiendrait en moyenne un seul succès.']] : []), ['1/2', `Avec cette valeur, on obtiendrait en moyenne $${dec(n / 2)}$ succès. Étudie les variations de la fonction de $p$.`]];
return exo({
title: 'Rendre un résultat le plus probable possible', skill: 'Optimiser une probabilité donnée par une loi binomiale',
statement: `${c[0]}${P2}Pour quelle valeur de $p$, dans $]0 ; 1[$, la probabilité d'avoir ${c[1]} est-elle la plus grande ?${IRR}`, answer: rep(k, n),
hint1: `Écris cette probabilité en fonction de $p$ : c'est une fonction $f$ sur $]0 ; 1[$. Étudie son sens de variation.`, hint2: `$f(p) = ${cb}\\,p${e(k)}(1-p)${e(m)}$. Dérive ce produit, puis mets $${pa}(1-p)${e(m - 1)}$ en facteur.`,
solution: `Le nombre de succès suit $\\mathcal{B}(${n} ; p)$. On étudie donc, sur $]0 ; 1[$ :${P2}$$f(p) = ${cb}\\,p${e(k)}(1-p)${e(m)}$$${P2}Le facteur $${cb}$ est positif : $f$ a les mêmes variations que $g(p) = p${e(k)}(1-p)${e(m)}$. On dérive $g$, puis on factorise :${P2}$$\\begin{aligned} g'(p) &= ${k === 1 ? '' : k}${pa}(1-p)${e(m)} - ${m}p${e(k)}(1-p)${e(m - 1)} \\\\ &= ${pa}(1-p)${e(m - 1)}\\left[${k}(1-p) - ${m}p\\right] \\\\ &= ${pa}(1-p)${e(m - 1)}(${k} - ${n}p) \\end{aligned}$$${P2}Sur $]0 ; 1[$, $g'(p)$ a le signe de $${k} - ${n}p$ : positif avant $${frac(k, n)}$, négatif après. Le maximum est atteint pour $p = ${frac(k, n)}${G.gcd(k, n) > 1 ? ` = ${frac(k / G.gcd(k, n), n / G.gcd(k, n))}` : ''}$.`,
fautes: F.filter(([a], i) => a !== rep(k, n) && F.findIndex(([b]) => b === a) === i).map(([a, w]) => ({ a, m: w }))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS1"] = "c4dcac";
