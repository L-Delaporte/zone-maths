// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_TGSX_noInt(arr) {
return arr.filter((x) => !/^\$-?\d+\$$/.test(x));
},
gen_TS2(tier) {
const xq = this._lyX('TS2', tier, 2); if (xq) return xq;
const D = (x) => this.dec(x);
if (tier === 1) {
const EX = this.randInt(-5, 12) + this.randChoice([0, 0, 0.5]);
const EY = this.randInt(-4, 10);
const a = this.randChoice([-3, -2, 2, 3, 4, 5]);
const b = this.randInt(-9, 9);
if (this.randInt(0, 1) === 0) {
const r = a * EX + b;
return this.makeMcq('TS2', 1, 'Linéarité de l\'espérance',
"Appliquer $E(aX + b) = aE(X) + b$",
`Une variable aléatoire $X$ vérifie $E(X) = ${D(EX)}$. Calculer $E(${this.poly([[a, 'X'], [b, '']])})$.`,
`$E(${this.poly([[a, 'X'], [b, '']])}) = ${D(r)}$`,
[r - b, a * EX, EX + b, a * (EX + b), r + 2 * b].filter((x) => x !== r).map((x) => `$E(${this.poly([[a, 'X'], [b, '']])}) = ${D(x)}$`),
"L'espérance est linéaire : $E(aX + b) = aE(X) + b$.",
`Calcule $${a} \\times ${this.paren(D(EX))} ${this.formatSign(b)}$.`.replace(' + 0$', '$').replace(' - 0$', '$'),
`$E(${this.poly([[a, 'X'], [b, '']])}) = ${this.poly([[a, 'E(X)'], [b, '']])} = ${a} \\times ${this.paren(D(EX))}${b ? ' ' + this.formatSign(b) : ''} = ${D(r)}$.`
);
}
const c = this.randChoice([-2, -1, 2, 3]);
const r = a * EX + c * EY;
const expr = this.poly([[a, 'X'], [c, 'Y']]);
return this.makeMcq('TS2', 1, 'Espérance d\'une combinaison de variables',
"Appliquer $E(aX + cY) = aE(X) + cE(Y)$ (sans hypothèse d'indépendance)",
`Deux variables aléatoires $X$ et $Y$, définies sur le même univers, vérifient $E(X) = ${D(EX)}$ et $E(Y) = ${EY}$. Calculer $E(${expr})$.`,
`$E(${expr}) = ${D(r)}$`,
[EX + EY, a * EX - c * EY, a * c * EX * EY, r + 1].filter((x) => x !== r).map((x) => `$E(${expr}) = ${D(x)}$`).concat(['On ne peut pas conclure sans savoir si $X$ et $Y$ sont indépendantes']),
"La linéarité de l'espérance est toujours vraie, même sans indépendance.",
`Par linéarité, $E(${expr})$ s'écrit $${this.poly([[a, 'E(X)'], [c, 'E(Y)']])}$.`,
`$E(${expr}) = ${this.poly([[a, 'E(X)'], [c, 'E(Y)']])} = ${a} \\times ${this.paren(D(EX))} + ${this.paren(c)} \\times ${this.paren(EY)} = ${D(r)}$.`
);
}
if (tier === 2) {
const VX = this.randInt(1, 12);
const VY = this.randInt(1, 12);
const a = this.randChoice([-3, -2, 2, 3, 4]);
const b = this.randInt(-9, 9);
if (this.randInt(0, 1) === 0) {
const r = a * a * VX;
const ex = this.poly([[a, 'X'], [b, '']]);
return this.makeMcq('TS2', 2, 'Variance d\'une transformation affine',
"Appliquer $V(aX + b) = a^2 V(X)$",
`Une variable aléatoire $X$ a pour variance $V(X) = ${VX}$. Calculer $V(${ex})$.`,
`$V(${ex}) = ${r}$`,
[a * VX, a * VX + b, r + b, Math.abs(a) * VX].filter((x) => x !== r).map((x) => `$V(${ex}) = ${x}$`),
"Une translation ne change pas la dispersion ; un facteur $a$ multiplie la variance par $a^2$.",
"$V(aX + b) = a^2 V(X)$.",
`$V(${ex}) = ${this.paren(a)}^2 \\times ${VX} = ${r}$.`
);
}
const c = this.randChoice([-2, -1, 1, 2, 3]);
const r = a * a * VX + c * c * VY;
const ex = this.poly([[a, 'X'], [c, 'Y']]);
return this.makeMcq('TS2', 2, 'Variance d\'une somme de variables indépendantes',
"Appliquer $V(aX + cY) = a^2V(X) + c^2V(Y)$ pour $X$, $Y$ indépendantes",
`$X$ et $Y$ sont deux variables aléatoires indépendantes telles que $V(X) = ${VX}$ et $V(Y) = ${VY}$. Calculer $V(${ex})$.`,
`$V(${ex}) = ${r}$`,
[a * VX + c * VY, a * a * VX - c * c * VY, VX + VY, (a + c) ** 2 * (VX + VY), r + 1].filter((x) => x !== r).map((x) => `$V(${ex}) = ${x}$`),
"Pour des variables indépendantes, les variances s'additionnent, les coefficients sont élevés au carré.",
"Même avec un signe moins, la variance s'ajoute.",
`Par indépendance : $V(${ex}) = ${this.paren(a)}^2 V(X) + ${this.paren(c)}^2 V(Y) = ${a * a} \\times ${VX} + ${c * c} \\times ${VY} = ${r}$.`
);
}
if (tier === 3) {
let mu; let Va; let delta;
do { mu = this.randInt(5, 60); Va = this.randInt(2, 40); delta = this.randInt(2, 12); } while (Va >= delta * delta);
if (this.randInt(0, 1) === 0) {
const b = this.frac(Va, delta * delta);
return this.makeMcq('TS2', 3, 'Inégalité de Bienaymé-Tchebychev',
"Majorer $P(|X - E(X)| \\ge \\delta)$ par $\\frac{V(X)}{\\delta^2}$",
`Une variable aléatoire $X$ vérifie $E(X) = ${mu}$ et $V(X) = ${Va}$. Quel majorant de $P(|X - ${mu}| \\ge ${delta})$ donne l'inégalité de Bienaymé-Tchebychev ?`,
`$${b}$`,
this._TGSX_noInt([[Va, delta], [delta * delta - Va, delta * delta], [Va * Va, delta * delta], [delta, Va + delta], [Va, 2 * delta], [Va + 1, delta * delta], [Va, delta * delta + 1], [Va, (delta + 1) * (delta + 1)]]
.filter(([p, q]) => p < q).map(([p, q]) => `$${this.frac(p, q)}$`)),
"$P(|X - E(X)| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$.",
`Ici $\\delta = ${delta}$ donc $\\delta^2 = ${delta * delta}$.`,
`D'après l'inégalité de Bienaymé-Tchebychev : $P(|X - ${mu}| \\ge ${delta}) \\le \\frac{V(X)}{\\delta^2} = \\frac{${Va}}{${delta}^2} = ${b}$.`
);
}
const lo = mu - delta; const hi = mu + delta;
const b = this.frac(delta * delta - Va, delta * delta);
return this._Tx(this.makeMcq('TS2', 3, 'Minoration par Bienaymé-Tchebychev',
"Minorer la probabilité d'un intervalle centré sur l'espérance",
`Une variable aléatoire $X$ vérifie $E(X) = ${mu}$ et $V(X) = ${Va}$. Quelle minoration de $P(${lo} < X < ${hi})$ donne l'inégalité de Bienaymé-Tchebychev ?`,
`$P(${lo} < X < ${hi}) \\ge ${b}$`,
[`$P(${lo} < X < ${hi}) \\ge ${this.frac(Va, delta * delta)}$`, `$P(${lo} < X < ${hi}) \\le ${this.frac(Va, delta * delta)}$`, `$P(${lo} < X < ${hi}) \\ge ${this.frac(Math.max(1, delta - 1), delta)}$`, `$P(${lo} < X < ${hi}) \\ge ${this.frac(2 * delta * delta - Va, 2 * delta * delta)}$`],
"Pars de l'inégalité de Bienaymé-Tchebychev : $P(|X - E(X)| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$, puis passe à l'événement contraire.",
`L'événement $\\{${lo} < X < ${hi}\\}$ est le contraire de $\\{|X - ${mu}| \\ge ${delta}\\}$.`,
`$P(${lo} < X < ${hi}) = 1 - P(|X - ${mu}| \\ge ${delta}) \\ge 1 - \\frac{${Va}}{${delta}^2} = ${b}$.`
), this._Tq(delta * delta - Va, delta * delta), 'Saisir le minorant sous forme de fraction irréductible.');
}
const v = this.randChoice([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 20, 25]);
const dl = this.randChoice([1, 2, 5]);
const al = this.randChoice([1, 5, 10]);
if (this.randInt(0, 2) === 0) {
const nn = this.randChoice([10, 20, 25, 40, 50, 100]);
const A = (x) => `$V(M_n) = ${D(x)}$`;
return this.makeMcq('TS2', 4, 'Variance de la moyenne empirique',
"Appliquer $V(M_n) = \\frac{V(X)}{n}$",
`$X_1, \\dots, X_n$ sont $n = ${nn}$ variables aléatoires indépendantes de même loi, de variance $${v}$. On note $M_n = \\frac{X_1 + \\dots + X_n}{n}$ la moyenne empirique. Calculer $V(M_n)$.`,
A(v / nn), [A(v), A(v * nn), A(v / (nn * nn)), A(v / Math.sqrt(nn))],
"$V(X_1 + \\dots + X_n) = nV(X)$ par indépendance, et $V(aY) = a^2V(Y)$.",
"$V(M_n) = \\frac{1}{n^2} \\times nV(X)$.",
`$V(M_n) = \\frac{1}{n^2} \\times n V(X) = \\frac{V(X)}{n} = ${this.frac(v, nn)}${this.frac(v, nn) === D(v / nn) ? '' : ` = ${D(v / nn)}`}$.`
);
}
const num = v * 100 * 100; const den = al * dl * dl;
const n = Math.ceil(num / den);
return this._Tx(this.makeMcq('TS2', 4, 'Inégalité de concentration : taille d\'échantillon',
"Trouver $n$ tel que $\\frac{V(X)}{n\\delta^2} \\le \\alpha$",
`$X_1, \\dots, X_n$ sont indépendantes, de même loi d'espérance $\\mu$ et de variance $${v}$, et $M_n$ est leur moyenne. À l'aide de l'inégalité de concentration, déterminer le plus petit entier $n$ pour lequel cette majoration garantit $P(|M_n - \\mu| \\ge ${D(dl / 10)}) \\le ${D(al / 100)}$.`,
`$n = ${n}$`,
[`$n = ${Math.ceil(v * 100 * 10 / (al * dl))}$`, `$n = ${Math.ceil(v * 100 / (dl * dl))}$`, `$n = ${n * 2}$`, `$n = ${Math.ceil(Math.sqrt(num / den))}$`],
"Inégalité de concentration : $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{V(X)}{n\\delta^2}$.",
"Il suffit que $\\frac{V(X)}{n\\delta^2} \\le \\alpha$, soit $n \\ge \\frac{V(X)}{\\alpha\\delta^2}$.",
`On veut $\\frac{${v}}{n \\times ${D(dl / 10)}^2} \\le ${D(al / 100)}$, soit $n \\ge \\frac{${v}}{${D(al / 100)} \\times ${D(dl * dl / 100)}} ${Number.isInteger(num / den) ? '=' : '\\approx'} ${D(num / den, 2)}$. Le plus petit entier qui convient pour cette majoration est $n = ${n}$.`
), n, 'Saisir un nombre entier.');
},
_xTS2esum(tier) {
let xs;
do { xs = [this.randInt(-5, 0), this.randInt(1, 4), this.randInt(5, 10)]; } while (new Set(xs).size < 3);
const p1 = this.randInt(1, 6); const p2 = this.randInt(1, 8 - p1); const p3 = 10 - p1 - p2;
const ps = [p1, p2, p3];
const n = this.randInt(2, 10);
const E10 = xs.reduce((s, x, i) => s + x * ps[i], 0);
const D = (x) => this.dec(x);
return this.makeExact('TS2', tier, 'Espérance d\'une somme de variables de même loi',
'Utiliser la linéarité de l\'espérance pour une somme de variables',
`Le gain $X$ d'une partie d'un jeu vérifie $P(X = ${xs[0]}) = ${D(p1 / 10)}$, $P(X = ${xs[1]}) = ${D(p2 / 10)}$ et $P(X = ${xs[2]}) = ${D(p3 / 10)}$. On joue $${n}$ parties et on note $S = X_1 + \\cdots + X_{${n}}$ le gain total, où chaque $X_i$ a la loi de $X$. Calculer $E(S)$.`,
this._xd(n * E10 / 10),
'Par linéarité de l\'espérance, $E(X_1 + \\cdots + X_n) = E(X_1) + \\cdots + E(X_n) = nE(X)$, même sans indépendance.',
'Commence par calculer $E(X) = \\sum x_i P(X = x_i)$.',
`$E(X) = ${this.paren(xs[0])} \\times ${D(p1 / 10)} + ${xs[1]} \\times ${D(p2 / 10)} + ${xs[2]} \\times ${D(p3 / 10)} = ${D(E10 / 10)}$, donc $E(S) = ${n} \\times ${this.paren(D(E10 / 10))} = ${D(n * E10 / 10)}$.`,
{ instruction: this._XDEC });
},
_xTS2sig(tier) {
const r = this.randInt(2, 10); const n = r * r;
const s10 = this.randChoice([5, 8, 12, 15, 20, 25, 30, 4, 6]);
const D = (x) => this.dec(x);
return this.makeExact('TS2', tier, 'Écart type d\'une somme de variables indépendantes de même loi',
'Calculer l\'écart type d\'une somme de variables aléatoires indépendantes',
`Les variables aléatoires $X_1, \\ldots, X_{${n}}$ sont indépendantes et ont toutes pour écart type $${D(s10 / 10)}$. On pose $S = X_1 + \\cdots + X_{${n}}$. Calculer l'écart type $\\sigma(S)$.`,
this._xd(r * s10 / 10),
'Pour des variables indépendantes, les variances s\'ajoutent : $V(S) = nV(X_1)$. L\'écart type est la racine carrée de la variance.',
`$V(S) = ${n} \\times ${D(s10 / 10)}^2$.`,
`$V(S) = ${n} \\times ${D(s10 / 10)}^2 = ${D(n * s10 * s10 / 100)}$, donc $\\sigma(S) = \\sqrt{${D(n * s10 * s10 / 100)}} = \\sqrt{${n}} \\times ${D(s10 / 10)} = ${r} \\times ${D(s10 / 10)} = ${D(r * s10 / 10)}$.`,
{ instruction: this._XDEC });
},
_xTS2delta(tier) {
const dl = this.randChoice([2, 4, 5, 10]); let V; do { V = this.randInt(1, Math.floor(dl * dl / 2)); } while (V === dl);
const mu = this.randInt(10, 100);
const D = (x) => this.dec(x);
const p = V / (dl * dl);
return this.makeExact('TS2', tier, 'Choisir l\'écart dans l\'inégalité de Bienaymé-Tchebychev',
'Choisir $\\delta$ pour obtenir une minoration donnée',
`Une variable aléatoire $X$ a pour espérance $${mu}$ et pour variance $${V}$. Pour quelle valeur de $\\delta > 0$ l'inégalité de Bienaymé-Tchebychev donne-t-elle exactement $P(${mu} - \\delta < X < ${mu} + \\delta) \\ge ${D(1 - p)}$ ?`,
String(dl),
'L\'inégalité de Bienaymé-Tchebychev donne $P(|X - \\mu| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$, donc $P(|X - \\mu| < \\delta) \\ge 1 - \\frac{V(X)}{\\delta^2}$.',
`Il faut $\\frac{${V}}{\\delta^2} = ${D(p)}$.`,
`$P(${mu} - \\delta < X < ${mu} + \\delta) = P(|X - ${mu}| < \\delta) \\ge 1 - \\frac{${V}}{\\delta^2}$. On veut $1 - \\frac{${V}}{\\delta^2} = ${D(1 - p)}$, soit $\\delta^2 = \\frac{${V}}{${D(p)}} = ${dl * dl}$, donc $\\delta = ${dl}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTS2conc(tier) {
let V; let n; let d10; let num; let den;
do {
V = this.randInt(1, 9); n = this.randChoice([50, 100, 200, 250, 400, 500, 1000]); d10 = this.randChoice([1, 2, 5, 20]);
num = V * 100; den = n * d10 * d10;
} while (num / den > 0.5 || !this.isDecimal(num / den, 4));
const mu = this.randInt(1, 20);
const D = (x) => this.dec(x);
return this.makeExact('TS2', tier, 'Majorant donné par l\'inégalité de concentration',
'Appliquer l\'inégalité de concentration à une moyenne empirique',
`Les variables $X_1, \\ldots, X_{${n}}$ sont indépendantes, de même loi, d'espérance $${mu}$ et de variance $${V}$. On note $M_{${n}}$ leur moyenne. Quel majorant de $P(|M_{${n}} - ${mu}| \\ge ${D(d10 / 10)})$ l'inégalité de concentration donne-t-elle ?`,
this._xd(num / den),
'L\'inégalité de concentration s\'écrit $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{V(X_1)}{n\\delta^2}$.',
`Ici $n\\delta^2 = ${n} \\times ${D(d10 / 10)}^2 = ${D(n * d10 * d10 / 100)}$.`,
`$P(|M_{${n}} - ${mu}| \\ge ${D(d10 / 10)}) \\le \\frac{${V}}{${n} \\times ${D(d10 / 10)}^2} = \\frac{${V}}{${D(n * d10 * d10 / 100)}} = ${D(num / den)}$.`,
{ instruction: this._XDEC });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TS2: { 1: ['_xTS2esum'], 2: ['_xTS2sig'], 3: ['_xTS2delta'], 4: ['_xTS2conc'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS2() {
const n = pick([4, 5, 10, 20]), w = rnd(2, 6), V = n * w, f = rnd(1, 3), T = f === 1 ? n * n * V : n * V;
return {
type: 'relations', sujet: 'variance d\'une moyenne', intro: `$X_1$, …, $X_{${n}}$ sont indépendantes, de même variance $${V}$. On note $S$ leur somme et $M = ${fr('S', n)}$ leur moyenne. ${nom()} calcule $V(M)$.`, fausse: f, v: { 'V(S)': n * V, 'V(M)': w },
lignes: [`$V(S) = ${n}${f === 1 ? '^2' : ''} \\times ${V} = ${T}$`, `$V(M) = ${fr('V(S)', f === 2 ? n : `${n}^2`)}$`, f === 3 ? `$V(M) = ${fr(V, `${n}^2`)}$` : `$V(M) = ${V}$`],
pourquoi: f === 1 ? 'Les variables sont indépendantes : on additionne leurs variances, sans mettre leur nombre au carré.' : f === 2 ? `$V(aX) = a^2V(X)$ : diviser par $${n}$ divise la variance par $${n}^2 = ${n * n}$.` : `C'est $V(S) = ${n * V}$ que l'on divise par $${n}^2$, et non la variance d'une seule variable.`,
correction: `$V(S) = ${n} \\times ${V} = ${n * V}$, donc $V(M) = ${fr(n * V, n * n)} = ${w}$.`,
demande: 'Combien vaut $V(M)$ ?', reponse: w, cible: 'V(M)',
indice: 'Une moyenne varie-t-elle autant qu\'une seule valeur ?', indice2: 'Deux règles servent ici : celle de la somme de variables indépendantes, puis $V(aX) = a^2V(X)$.'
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
const fr = G.atelier.fr;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const P2 = '\n\n', BT = 'Bienaymé-Tchebychev';
const ar = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
const dec = (x) => nb(ar(x));
const court = (x, d) => Math.abs(x - ar(x, d)) < 1e-9;
const loin = (l, e = 1e-6) => l.every((x, i) => l.every((y, j) => i <= j || Math.abs(x - y) > e));
const EXACT = `${P2}*Écrire la valeur exacte, en nombre entier ou décimal.*`;
const ENTIER = `${P2}*Écrire un nombre entier.*`;
const somme = (n) => `X_1 + \\dots + X_{${n}}`;
const lu = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,|[\s$()]/g, '').replace(',', '.'));
const apres = (q, re) => { const m = q.statement.match(re); return m ? m.slice(1).map(lu) : []; };
const valeur = (t) => { const s = t.replace(/\$/g, '').split(/=|\\le(?![a-z])|\\ge(?![a-z])/).pop().trim(), f = s.match(/^(-?)\\d?frac\{(\d+)\}\{(\d+)\}$/); return f ? (f[1] ? -1 : 1) * f[2] / f[3] : /^-?[\d{},.\\ ]+$/.test(s) ? lu(s) : NaN; };
const rendre = (q, l, reste) => {
const [h, k = 1] = String(q.answer).split('/').map(lu);
if (!q.options) return l.filter(([x], i) => Number.isFinite(x) && Math.abs(x - h / k) > 1e-9 && l.findIndex(([y]) => Math.abs(x - y) < 1e-9) === i).map(([x, m]) => ({ a: x === 0 ? '0' : ar(x, 9), m }));
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = valeur(t), f = l.find(([x]) => Math.abs(x - v) < 1e-6); return { a: t, m: f ? f[1] : reste }; }).filter((x) => x.m);
};
const coef = (s) => (s === '' || s === '+' ? 1 : s === '-' ? -1 : Number(s));
const lignes = (D, a, b) => {
const X = (m) => 26 + (m - a) / (b - a) * 280; let s = '';
D.forEach((l, i) => { const y = 24 + 50 * i; s += L(26, y + 14, 306, y + 14, { c: C.gris, w: 0.8 }) + T(4, y + 6, i + 1, { t: 15, g: 700 }) + l.map((m, j) => cercle(X(m), y + 8 - (j * 7 % 5) * 5, 2.7, { fond: C.bleu, f: 0.55, c: C.bleu, w: 0.8 })).join(''); });
for (let m = a; m <= b; m += (b - a > 6 ? 2 : 1)) s += L(X(m), 138, X(m), 144, { w: 1.4 }) + T(X(m), 160, m, { t: 14 });
return fig(`Trois lignes de points, une par taille d'échantillon, sur un axe gradué de ${a} à ${b}. Chaque point est la moyenne d'un échantillon. ${D.map((l, i) => `Ligne ${i + 1} : 30 moyennes, de ${dec(ar(Math.min(...l), 2)).replace('{,}', ',')} à ${dec(ar(Math.max(...l), 2)).replace('{,}', ',')}`).join('. ')}.`, s);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TS2(q) {
const t = q.title, s = q.statement;
if (t === 'Linéarité de l\'espérance') {
const [E] = apres(q, /E\(X\) = (-?[\d{},]+)/), m = s.match(/Calculer \$E\((-?\d*)X(?: ([+-]) (\d+))?\)/); if (!m) return [];
const a = coef(m[1]), b = m[3] ? (m[2] === '-' ? -1 : 1) * m[3] : 0;
return rendre(q, [
...(b ? [[a * E, 'Tu as oublié la constante. Ajouter un même nombre à toutes les valeurs décale aussi leur moyenne.'], [a * (E + b), 'Tu as ajouté la constante avant de multiplier. On multiplie d\'abord l\'espérance, puis on ajoute la constante.'], [a * E - b, 'Vérifie le signe de la constante dans l\'expression de départ.']] : []),
[E + b, 'Tu n\'as pas multiplié l\'espérance par le coefficient de $X$.'], [a * a * E + b, 'Tu as élevé le coefficient au carré : c\'est la règle de la variance.']
], `Remplace $E(X)$ par sa valeur dans l'expression : on multiplie par le coefficient de $X$, puis on ajoute la constante une seule fois.`);
}
if (t === 'Espérance d\'une combinaison de variables') {
const [x, y] = apres(q, /E\(X\) = (-?[\d{},]+)\$ et \$E\(Y\) = (-?[\d{},]+)\$/), m = s.match(/Calculer \$E\((-?\d*)X ([+-]) (\d*)Y\)/); if (!m) return [];
const a = coef(m[1]), c = (m[2] === '-' ? -1 : 1) * coef(m[3]);
const l = rendre(q, [[a * x - c * y, 'Vérifie le signe devant $Y$, puis celui de $E(Y)$.'], [x + y, 'Tu as oublié les coefficients : chaque espérance est multipliée par le sien.'], [a * x, 'Il manque la partie qui vient de $Y$. Relis toute l\'expression.'], [c * y, 'Il manque la partie qui vient de $X$. Relis toute l\'expression.'], [a * a * x + c * c * y, 'Tu as élevé les coefficients au carré : c\'est la règle de la variance.'], [a * c * x * y, 'Tu as multiplié les espérances entre elles. L\'espérance d\'une somme est une somme.']],
'Calcule séparément la partie qui vient de $X$ et celle qui vient de $Y$, puis ajoute-les en faisant attention aux signes.');
return q.options ? l.map((f) => (/conclure/.test(f.a) ? { a: f.a, m: 'L\'indépendance sert pour la variance. La linéarité de l\'espérance est vraie pour toutes les variables.' } : f)) : l;
}
if (t === 'Espérance d\'une somme de variables de même loi') {
const L3 = [...s.matchAll(/P\(X = (-?\d+)\) = ([\d{},]+)/g)].map((m) => [lu(m[1]), lu(m[2])]), [n] = apres(q, /joue \$(\d+)\$/), E = L3.reduce((u, [x, p]) => u + x * p, 0), S = L3.reduce((u, [x]) => u + x, 0);
return rendre(q, [[E, 'C\'est l\'espérance du gain d\'une seule partie.'], [n * S / 3, 'Tu as pris la moyenne simple des trois gains. Chaque gain compte avec sa probabilité.'], [n * S, 'Tu as additionné les gains sans leurs probabilités.'], [n * n * E, 'Le nombre de parties ne se met pas au carré : on additionne $n$ fois la même espérance.'], [n * L3.reduce((u, [x, p]) => u + Math.abs(x) * p, 0), 'Vérifie les signes : un gain négatif fait baisser l\'espérance.']]);
}
if (t === 'Variance d\'une transformation affine') {
const [V] = apres(q, /V\(X\) = (\d+)/), m = s.match(/Calculer \$V\((-?\d*)X(?: ([+-]) (\d+))?\)/); if (!m) return [];
const a = coef(m[1]), b = m[3] ? (m[2] === '-' ? -1 : 1) * m[3] : 0;
return rendre(q, [[a * V, a < 0 ? 'Une variance n\'est jamais négative. Les écarts sont multipliés par le coefficient, donc leurs carrés par son carré.' : 'Les écarts sont multipliés par le coefficient, donc leurs carrés par le carré du coefficient.'], [-a * V, 'Changer le signe ne suffit pas : c\'est le carré du coefficient qui multiplie la variance.'],
...(b ? [[a * a * V + b, 'Ajouter une constante décale toutes les valeurs sans les écarter : la variance ne change pas.'], [a * V + b, 'C\'est la règle de l\'espérance. Pour la variance, le coefficient est au carré et la constante n\'intervient pas.'], [-a * V + b, 'La constante n\'intervient pas dans une variance, et le coefficient s\'élève au carré.']] : []), [a * a * V * V, 'Le carré porte sur le coefficient de $X$, pas sur la variance.']
], 'Reprends la règle : la variance est multipliée par le carré du coefficient de $X$, et la constante ne compte pas.');
}
if (t === 'Variance d\'une somme de variables indépendantes') {
const [x, y] = apres(q, /V\(X\) = (\d+)\$ et \$V\(Y\) = (\d+)\$/), m = s.match(/Calculer \$V\((-?\d*)X ([+-]) (\d*)Y\)/); if (!m) return [];
const a = coef(m[1]), c = (m[2] === '-' ? -1 : 1) * coef(m[3]);
return rendre(q, [[a * a * x - c * c * y, 'Tu as soustrait les variances. Avec un signe moins aussi, elles s\'additionnent : $(-1)^2 = 1$.'], [a * x + c * y, 'Tu as oublié d\'élever les coefficients au carré.'], [Math.abs(a) * x + Math.abs(c) * y, 'Les coefficients s\'élèvent au carré : enlever leur signe ne suffit pas.'], [x + y, 'Tu as additionné les variances de $X$ et de $Y$ sans tenir compte des coefficients.'], [(a + c) ** 2 * (x + y), 'Chaque variance a son propre coefficient : on ne les regroupe pas.'], [a * a * x, 'Il manque la partie qui vient de $Y$. Relis toute l\'expression.']],
'Calcule séparément $V(aX) = a^2V(X)$ pour chaque variable, puis additionne les deux résultats.');
}
if (t === 'Écart type d\'une somme de variables indépendantes de même loi') {
const [n] = apres(q, /X_\{(\d+)\}/), [e] = apres(q, /écart type \$([\d{},]+)\$/);
return rendre(q, [[n * e, 'Tu as additionné les écarts types. Ce sont les variances qui s\'additionnent ; l\'écart type vient ensuite.'], [n * e * e, 'C\'est la variance de $S$. Il reste à prendre sa racine carrée.'], [e / Math.sqrt(n), 'C\'est l\'écart type de la moyenne. Ici, $S$ est la somme.'], [e, 'C\'est l\'écart type d\'une seule variable. Une somme varie davantage.'], [Math.sqrt(n), 'Il manque l\'écart type d\'une seule variable.']]);
}
if (/erreur : variance d'une moyenne$/.test(t)) {
if (/^Trouver/.test(t)) return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais chaque ligne à partir de la précédente : les variances s\'additionnent, puis $V(aX) = a^2V(X)$.' }];
const [n] = apres(q, /X_\{(\d+)\}/), [V] = apres(q, /variance \$(\d+)\$/);
return rendre(q, [[V, 'C\'est la variance d\'une seule valeur. Une moyenne varie moins.'], [n * V, 'C\'est la variance de la somme $S$. Il reste à passer à la moyenne.'], [V / (n * n), 'La variance de la somme vaut $nV$, et non $V$. C\'est elle que l\'on divise par $n^2$.']]);
}
if (t === `Choisir l'écart dans l'inégalité de ${BT}`) {
const [V] = apres(q, /variance \$(\d+)\$/), [p] = apres(q, /\\ge ([\d{},]+)\$/);
return rendre(q, [[V / (1 - p), 'C\'est la valeur de $\\delta^2$. On demande $\\delta$ : il reste une étape.'], [V / p, 'Tu as égalé le quotient à la minoration. Le quotient $\\dfrac{V(X)}{\\delta^2}$ majore la probabilité de l\'événement contraire.'], [V, 'C\'est la variance de $X$. On cherche l\'écart $\\delta$.']]);
}
if (t === `Inégalité de ${BT}` && /Que majore/.test(s)) return [
{ a: /\\le a\)/, m: 'L\'inégalité majore la probabilité d\'un **grand** écart à l\'espérance. Ici, l\'événement décrit un petit écart.' },
{ a: /^P\(X/, m: 'Il manque la distance à l\'espérance, $|X - E(X)|$. Et au numérateur, il faut une mesure de la dispersion.' },
{ a: /^P\(\|X\|/, m: 'L\'écart se mesure à partir de l\'espérance, et non à partir de $0$.' }];
if (t === `Inégalité de ${BT}` || t === `Application numérique de ${BT}`) {
const [V] = apres(q, /V\(X\) = (\d+)/), [d] = apres(q, /\\ge (\d+)\)/), D = d * d;
return rendre(q, [[V / d, 'Tu as divisé par $\\delta$. Dans l\'inégalité, l\'écart est au carré.'], [1 - V / D, 'C\'est la minoration de la probabilité de l\'événement contraire.'], [Math.sqrt(V) / D, 'Tu as mis l\'écart type au numérateur. L\'inégalité utilise la variance.'], [V * V / D, 'Tu as élevé la variance au carré. Seul l\'écart $\\delta$ est au carré.'], [V / (2 * d), 'Le carré de $\\delta$ n\'est pas son double.'], [2 * V / D, 'On ne multiplie pas par $2$ : la valeur absolue compte déjà les deux côtés.']],
'Relis l\'inégalité : la variance est au numérateur, le carré de l\'écart au dénominateur, et rien d\'autre.');
}
if (t === `Minoration par ${BT}`) {
const [V] = apres(q, /V\(X\) = (\d+)/), [a, b] = apres(q, /P\((\d+) < X < (\d+)\)/), d = (b - a) / 2, D = d * d;
return rendre(q, [[V / D, 'C\'est le majorant pour l\'événement contraire. Il reste à passer à l\'intervalle.'], [1 - V / d, 'Tu as divisé par $\\delta$. Dans l\'inégalité, l\'écart $\\delta$ est au carré.'], [1 - V / (4 * D), 'Tu as pris toute la largeur de l\'intervalle. L\'écart $\\delta$ se mesure à partir de l\'espérance, au centre.']],
'Repère $\\delta$, la distance entre l\'espérance et une borne. Calcule le majorant pour l\'événement contraire, puis retire-le de $1$.').map((f) => (q.options ? (/\\le/.test(f.a) ? { a: f.a, m: 'Le sens de l\'inégalité ne convient pas : on minore la probabilité d\'être près de l\'espérance.' } : f) : typeof f.a === 'number' && f.a <= 0 ? null : f)).filter(Boolean).map((f) => (typeof f.a === 'number' ? { a: rep(Math.round(f.a * 4 * D * d), 4 * D * d), m: f.m } : f));
}
if (t === 'Variance de la moyenne empirique') {
const [n] = apres(q, /n = (\d+)/), [V] = apres(q, /variance \$(\d+)\$/);
return rendre(q, [[V, 'C\'est la variance d\'une seule variable. Une moyenne varie moins.'], [n * V, 'C\'est la variance de la somme. On la divise ensuite par $n^2$ pour obtenir celle de la moyenne.'], [V / (n * n), 'Tu as oublié que la somme contient $n$ variables : sa variance est $nV(X)$, et non $V(X)$.'], [V / Math.sqrt(n), 'C\'est l\'écart type qui se divise par $\\sqrt{n}$. Pour la variance, la règle est différente.']], 'Calcule d\'abord la variance de la somme, puis divise-la par le carré de $n$.');
}
if (t === 'Inégalité de concentration : taille d\'échantillon') {
const [V] = apres(q, /variance \$(\d+)\$/), [d, a] = apres(q, /\\ge ([\d{},]+)\) \\le ([\d{},]+)\$/), c = (x) => Math.ceil(ar(x, 6)), n = c(V / (a * d * d));
return rendre(q, [[c(V / (a * d)), 'Tu as oublié d\'élever $\\delta$ au carré.'], [c(V / (d * d)), 'Tu n\'as pas tenu compte du risque : le majorant doit être inférieur ou égal à sa valeur, pas à $1$.'], [c(Math.sqrt(V / (a * d * d))), 'Tu as pris une racine carrée de trop : dans l\'inégalité, $n$ n\'est pas au carré.'], [2 * n, 'Avec ce nombre, la condition est vérifiée, mais on demande le plus petit entier.'], [c(V / ((1 - a) * d * d)), 'Tu as utilisé $1 - \\alpha$. Le majorant porte sur la probabilité d\'un grand écart.'], [c(V * V / (a * d * d)), 'L\'énoncé donne déjà la variance : pas besoin de l\'élever au carré.']], 'Écris la condition sur le majorant, isole $n$, puis vérifie avec ton nombre.');
}
if (t === 'Majorant donné par l\'inégalité de concentration') {
const [n] = apres(q, /X_\{(\d+)\}/), [V] = apres(q, /variance \$(\d+)\$/), [d] = apres(q, /\\ge ([\d{},]+)\)/), D = d * d;
return rendre(q, [[V / D, 'Tu as pris la variance d\'une seule variable. Celle de la moyenne est plus petite.'], [V / (n * d), 'Tu as oublié d\'élever $\\delta$ au carré.'], [V / (n * n * D), 'La variance de la moyenne est $\\dfrac{V}{n}$, et non $\\dfrac{V}{n^2}$.'], [1 - V / (n * D), 'C\'est la minoration pour l\'événement contraire.'], [V * V / (n * D), 'L\'énoncé donne déjà la variance : pas besoin de l\'élever au carré.'], [V / n, 'C\'est la variance de la moyenne. Il reste à diviser par $\\delta^2$.']]);
}
if (t === 'Moyenne empirique et variance') return [
{ a: /n\\mu/, m: 'C\'est l\'espérance de la somme. Pour la moyenne, on divise ensuite par $n$.' },
{ a: /n\^2/, m: 'La somme a pour variance $n\\sigma^2$, et non $\\sigma^2$. C\'est elle que l\'on divise par $n^2$.' },
{ a: /frac\{\\mu\}/, m: 'La somme a pour espérance $n\\mu$. En la divisant par $n$, que trouve-t-on ?' }];
if (t === 'Inégalité de concentration et loi des grands nombres') return [
{ a: /1\\,000|1000/, m: 'Avec cette taille, le majorant $\\dfrac{100}{n}$ vaut $0{,}1$. Compare avec le risque demandé.' },
{ a: /4\\,000/, m: 'Avec cette taille, le majorant $\\dfrac{100}{n}$ vaut $0{,}025$. Compare avec le risque demandé.' },
{ a: /2\\,500/, m: 'Avec cette taille, le majorant $\\dfrac{100}{n}$ vaut $0{,}04$. Compare avec le risque demandé.' }];
if (t === 'Position moyenne d\'une marche aléatoire') return [
{ a: /^35$/, m: 'C\'est le nombre moyen de pas en avant. Le pion fait aussi des pas en arrière.' },
{ a: /^-20$/, m: 'Le pion avance plus souvent qu\'il ne recule : de quel côté se trouve-t-il en moyenne ?' },
{ a: /^0$/, m: 'Ce serait vrai si le pion avançait et reculait avec la même probabilité.' }];
if (t === 'Lire un algorithme de calcul d\'écart') return [
{ a: /180\$? ou/, m: 'Pour $k = 180$, l\'écart vaut $20$. Le test `>` accepte-t-il cette valeur ?' },
{ a: /199/, m: 'Le programme compare l\'écart à $\\sqrt{n}$. Combien vaut $\\sqrt{400}$ ?' },
{ a: /180 \\le/, m: 'Le programme additionne les probabilités des valeurs **éloignées** de $np$, pas celles des valeurs proches.' }];
return [];
},
familles_TS2() {
return {
1: [
() => {
const n = rnd(6, 40), c = rnd(3, 19), S = somme(n), Mo = `\\dfrac{${S}}{${n}}`, k = rnd(0, 5);
const UN = 'Tu as compté plusieurs fois la même variable. Les objets ou les essais ont chacun leur propre valeur.';
const [t, bon, faux, pourquoi] = [
[`Un coffret contient $${n}$ savons et un emballage de $${10 * c}$ g. On note $X_i$ la masse du savon numéro $i$, en grammes. Quelle expression donne la masse totale du coffret ?`, `${S} + ${10 * c}`,
[[`${n}X_1 + ${10 * c}`, UN], [S, 'Cette somme ne compte que les savons. Que pèse-t-on d\'autre ?'], [`${Mo} + ${10 * c}`, 'Tu as pris la masse moyenne d\'un savon. On demande la masse totale.']], 'On additionne les masses de tous les savons, puis celle de l\'emballage, qui ne dépend pas du hasard.'],
[`Un coffret contient $${n}$ savons et un emballage de $${10 * c}$ g. On note $X_i$ la masse du savon numéro $i$, en grammes. Quelle expression donne la masse moyenne d'un savon de ce coffret ?`, Mo,
[[S, 'C\'est la masse totale des savons. Une moyenne se calcule avec une division.'], ['X_1', 'C\'est la masse d\'un seul savon. La moyenne tient compte de tous.'], [`\\dfrac{${S} + ${10 * c}}{${n}}`, 'L\'emballage n\'est pas un savon : sa masse n\'entre pas dans cette moyenne.']], 'On additionne les masses des savons et on divise par leur nombre. L\'emballage n\'intervient pas.'],
[`À chaque partie d'un jeu, on paie $${c}$ €, puis on reçoit une somme aléatoire. On joue $${n}$ parties et on note $X_i$ la somme reçue à la partie $i$, en euros. Quelle expression donne le gain total, une fois toutes les mises déduites ?`, `${S} - ${n * c}`,
[[`${S} - ${c}`, 'La mise est payée à chaque partie, pas une seule fois.'], [`${n}X_1 - ${n * c}`, UN], [S, 'C\'est le total des sommes reçues. Il faut encore tenir compte des mises.']], `On additionne les sommes reçues, puis on retire $${n}$ mises : $${n} \\times ${c} = ${n * c}$.`],
[`On paie $${c}$ € pour entrer dans une fête foraine, puis on joue gratuitement $${n}$ parties. On note $X_i$ la somme reçue à la partie $i$, en euros. Quelle expression donne le gain total, une fois l'entrée déduite ?`, `${S} - ${c}`,
[[`${S} - ${n * c}`, 'Relis l\'énoncé : combien de fois paie-t-on l\'entrée ?'], [`${n}X_1 - ${c}`, UN], [S, 'C\'est le total des sommes reçues. Il faut encore tenir compte de l\'entrée.']], 'On additionne les sommes reçues, puis on retire l\'entrée, payée une seule fois.'],
[`Une joueuse de basket tire $${n}$ lancers francs. On pose $X_i = 1$ si elle réussit le lancer $i$, et $X_i = 0$ sinon. Quelle expression donne le nombre de lancers **ratés** ?`, `${n} - (${S})`,
[[S, 'Cette somme ajoute $1$ pour chaque lancer réussi. On compte ici les autres.'], [`1 - (${S})`, `Le nombre total de lancers est $${n}$, et non $1$.`], [Mo, 'C\'est la fréquence des lancers réussis.']], `La somme compte les lancers réussis. On la retire du nombre total de lancers, $${n}$.`],
[`Une joueuse de basket tire $${n}$ lancers francs. On pose $X_i = 1$ si elle réussit le lancer $i$, et $X_i = 0$ sinon. Quelle expression donne la **fréquence** des lancers réussis ?`, Mo,
[[S, 'C\'est le nombre de lancers réussis. Une fréquence est comprise entre $0$ et $1$.'], [`${n} - (${S})`, 'C\'est le nombre de lancers ratés.'], [`${n}X_1`, UN]], `La somme compte les lancers réussis. Pour une fréquence, on la divise par le nombre de lancers, $${n}$.`]][k];
return qcm({
title: 'Traduire une situation par une somme', skill: 'Représenter une variable comme somme de variables plus simples', statement: t, bon: `$${bon}$`, faux: faux.map(([x, m]) => [`$${x}$`, m]),
hint1: 'Dis avec des mots ce que l\'on ajoute, ce que l\'on retire et ce que l\'on divise.', hint2: 'Que représente la somme de tous les $X_i$ dans cette situation ?', solution: `${pourquoi}${P2}L'expression est $${bon}$.`
});
},
() => {
const [m, d] = cherche(() => [rnd(12, 90), rnd(3, 25)], ([x, y]) => y < x - 2 && x !== 2 * y && x !== 60), a = m - d, b = m + d, u = `|X - ${m}|`, loinDe = `$X \\le ${a}$ ou $X \\ge ${b}$`, pres = `$${a} < X < ${b}$`, k = rnd(0, 2);
const base = { title: 'Traduire un écart à l\'espérance', skill: 'Passer d\'une valeur absolue à un intervalle' };
if (k === 2) return qcm({
...base, statement: `$X$ a pour espérance $${m}$. Quelle écriture est équivalente à $${a} < X < ${b}$ ?`, bon: `$${u} < ${d}$`,
faux: melange([[`$${u} < ${2 * d}$`, `$${2 * d}$ est la largeur de l'intervalle. L'écart se mesure à partir du centre.`], [`$${u} \\ge ${d}$`, `Teste $X = ${m}$ : cette valeur est dans l'intervalle, mais son écart à $${m}$ est nul.`], [`$|X| < ${b}$`, `Teste $X = 0$ : ce nombre vérifie cette inégalité, mais n'est pas dans l'intervalle.`], [`$X - ${m} < ${d}$`, `Teste $X = 0$ : ce nombre vérifie cette inégalité, mais n'est pas dans l'intervalle.`]]),
hint1: `$${u}$ est la distance entre $X$ et $${m}$. Où se trouve $${m}$ dans l'intervalle ?`, hint2: 'Calcule la distance entre le centre de l\'intervalle et chacune de ses bornes.',
solution: `Le centre de l'intervalle est $${m}$. Chaque borne est à la distance $${b} - ${m} = ${d}$ du centre.${P2}Être strictement entre les bornes, c'est être à une distance de $${m}$ strictement inférieure à $${d}$ : $${u} < ${d}$.`
});
const g = k === 0;
return qcm({
...base, statement: `$X$ a pour espérance $${m}$. Quelle écriture est équivalente à $${u} ${g ? '\\ge' : '<'} ${d}$ ?`, bon: g ? loinDe : pres,
faux: melange([g ? [pres, `Teste $X = ${m}$ : son écart à $${m}$ est nul. Vérifie-t-il l'inégalité de départ ?`] : [loinDe, `Teste $X = ${m}$ : son écart à $${m}$ est nul. Vérifie-t-il l'inégalité de départ ?`],
g ? [`$X \\ge ${b}$`, `Teste $X = 0$ : son écart à $${m}$ est $${m}$. Vérifie-t-il l'inégalité de départ ?`] : [`$X < ${b}$`, `Teste $X = 0$ : son écart à $${m}$ est $${m}$. Vérifie-t-il l'inégalité de départ ?`],
g ? [`$X < ${a}$ ou $X > ${b}$`, `Teste $X = ${b}$ : son écart à $${m}$ est exactement $${d}$. L'inégalité de départ l'accepte-t-elle ?`] : [`$${a} \\le X \\le ${b}$`, `Teste $X = ${b}$ : son écart à $${m}$ est exactement $${d}$. L'inégalité de départ l'accepte-t-elle ?`],
g ? [`$X \\le ${-d}$ ou $X \\ge ${d}$`, `Ici, tu as mesuré l'écart à partir de $0$, et non à partir de $${m}$.`] : [`$${-d} < X < ${d}$`, `Ici, tu as mesuré l'écart à partir de $0$, et non à partir de $${m}$.`]]),
hint1: `$${u}$ est la distance entre $X$ et $${m}$. Place $${m}$ sur une droite graduée.`, hint2: `Quels sont les deux nombres situés à la distance $${d}$ de $${m}$ ?`,
solution: `$${u}$ est la distance entre $X$ et $${m}$. Les nombres à la distance $${d}$ de $${m}$ sont $${m} - ${d} = ${a}$ et $${m} + ${d} = ${b}$.${P2}${g ? `La distance est au moins $${d}$ quand $X$ est à l'extérieur, bornes comprises : ${loinDe}.` : `La distance est strictement inférieure à $${d}$ quand $X$ est strictement entre ces deux nombres : ${pres}.`}`
});
},
() => {
const [a, b, quoi] = pick([[1, 6, ['On lance $n$ dés équilibrés', 'des $n$ résultats']], [0, 10, ['On tire $n$ fois au hasard, avec remise, un jeton numéroté de $0$ à $10$', 'des $n$ numéros']]]);
const [N3, D] = cherche(() => { const T3 = melange(pick([[5, 30, 200], [4, 25, 150], [6, 40, 250], [3, 20, 120]])); return [T3, T3.map((n) => Array.from({ length: 30 }, () => { let s = 0; for (let i = 0; i < n; i++) s += rnd(a, b); return s / n; }))]; },
([T3, l]) => { const e = l.map((x) => Math.max(...x) - Math.min(...x)), o = [0, 1, 2].sort((x, y) => T3[x] - T3[y]); return e[o[0]] > 1.7 * e[o[1]] && e[o[1]] > 1.7 * e[o[2]]; });
const ec = (l) => l.map((x) => `$${x}$`).join(' ; ');
const faux = [[0, 2, 1], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1]].map((p) => p.map((i) => N3[i])).map((l) => { const [i, j] = [[0, 1], [1, 2], [0, 2]].find(([x, y]) => (l[x] - l[y]) * (N3[x] - N3[y]) < 0); return [ec(l), `Compare les lignes ${i + 1} et ${j + 1} : sur laquelle les moyennes sont-elles les plus resserrées ? Quel échantillon est alors le plus grand ?`]; });
const tri = [...N3].sort((x, y) => x - y);
return qcm({
title: 'Associer une dispersion à une taille d\'échantillon', skill: 'Reconnaître l\'effet de la taille de l\'échantillon sur la moyenne',
statement: `${quoi[0]} et on calcule la moyenne ${quoi[1]}. On recommence $30$ fois pour chaque valeur de $n$ : $${tri[0]}$, $${tri[1]}$ et $${tri[2]}$. Chaque point est l'une de ces moyennes.${lignes(D, a, b)}Dans l'ordre des lignes 1, 2 et 3, quelles sont les valeurs de $n$ ?`,
bon: ec(N3), faux: melange(faux), hint1: 'Quelle ligne a les points les plus resserrés ?', hint2: 'L\'écart type de la moyenne est $\\dfrac{\\sigma}{\\sqrt{n}}$ : que fait-il quand $n$ augmente ?',
solution: `Les trois lignes ont le même centre, $${dec((a + b) / 2)}$. L'écart type de la moyenne est $\\dfrac{\\sigma}{\\sqrt{n}}$ : il diminue quand $n$ augmente.${P2}La ligne la plus resserrée, la ligne ${N3.indexOf(tri[2]) + 1}, correspond donc à $n = ${tri[2]}$, et la plus étalée, la ligne ${N3.indexOf(tri[0]) + 1}, à $n = ${tri[0]}$. L'ordre est ${ec(N3)}.`
});
},
() => {
const [k, m] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y), t = rnd(0, 2);
const [c, a, b] = t === 0 ? [50 * rnd(24, 36), ...cherche(() => [rnd(9, 16), rnd(17, 25)], () => true)] : t === 1 ? [5 * rnd(3, 8), rnd(12, 24), rnd(25, 40)] : cherche(() => [rnd(5, 25), rnd(1, 4) + 0.5, rnd(2, 6)], ([x, y, z]) => y !== z && Math.abs(k * y + m * z - x) > 1);
const [txt, u, f] = [
[`Une camionnette vide pèse $${nb(c)}$ kg. On y charge $${k}$ cagettes de pommes et $${m}$ sacs de pommes de terre. En moyenne, une cagette pèse $${a}$ kg et un sac $${b}$ kg. Quelle est l'espérance de la masse totale, en kg ?`, 'kg', 'la masse de la camionnette'],
[`Une réparatrice met $${c}$ minutes pour venir, puis répare $${k}$ vélos et $${m}$ trottinettes électriques. En moyenne, un vélo demande $${a}$ minutes et une trottinette $${b}$ minutes. Quelle est l'espérance de la durée totale, trajet compris, en minutes ?`, 'minutes', 'le trajet'],
[`On paie $${c}$ € pour jouer $${k}$ tours sur une roue bleue et $${m}$ tours sur une roue rouge. En moyenne, un tour rapporte $${dec(a)}$ € sur la bleue et $${b}$ € sur la rouge. Quelle est l'espérance du gain total, une fois l'entrée déduite, en euros ?`, '€', 'l\'entrée']][t];
const sg = t === 2 ? -1 : 1, R = k * a + m * b + sg * c, op = t === 2 ? '-' : '+';
return exo({
title: 'Espérance d\'un total en situation', skill: 'Calculer une espérance par linéarité',
statement: txt, answer: rep(R),
hint1: 'Écris le total comme une somme, puis remplace chaque terme par son espérance.', hint2: `La première partie donne en moyenne $${k} \\times ${dec(a)}$.`,
solution: `Par linéarité de l'espérance :${P2}$$${k} \\times ${dec(a)} + ${m} \\times ${dec(b)} ${op} ${nb(c)} = ${dec(R)}$$${P2}L'espérance est $${dec(R)}$ ${u}. On n'a pas besoin de savoir si les variables sont indépendantes.`,
fautes: [{ a: rep(k * a + m * b), m: `Tu as oublié ${f}. Ce nombre est fixe, mais il compte dans le total.` }, { a: rep(a + b + sg * c), m: 'Tu as compté un seul objet ou un seul tour de chaque sorte. Reprends les effectifs.' }, { a: rep((k + m) * (a + b) + sg * c), m: 'Tu as multiplié tous les effectifs par toutes les moyennes. Chaque effectif va avec sa propre moyenne.' }, { a: rep(k * b + m * a + sg * c), m: 'Tu as échangé les deux moyennes. Associe chaque effectif à la sienne.' }, ...(t === 2 ? [{ a: rep(k * a + m * b + c), m: 'L\'entrée est payée : elle diminue le gain.' }] : [])]
});
},
() => {
const k = rnd(0, 2), [ctx, un] = pick([['La masse d\'un œuf, en grammes,', 'œufs'], ['La durée d\'un appel, en minutes,', 'appels'], ['La longueur d\'un saut, en décimètres,', 'sauts'], ['Le montant d\'un ticket de caisse, en euros,', 'tickets']]), [lo, hi] = { œufs: [52, 66], appels: [5, 18], sauts: [30, 48], tickets: [15, 45] }[un];
const [n, m, V] = cherche(() => [pick([4, 5, 8, 10, 20, 25, 40, 50]), rnd(lo, hi), rnd(3, 16)], ([x, y, z]) => court(z / x, 2) && z !== x && y !== z && y !== x && loin([y, z, x * y, x * z, z / x, y / x, x * x * z, z / (x * x)]));
const [nom, val, cal, F] = [
['E(S)', n * m, `E(S) = ${n} \\times ${m} = ${nb(n * m)}`, [[m, 'C\'est l\'espérance d\'une seule valeur, et aussi celle de la moyenne. On demande celle de la somme.'], [n * V, 'Tu as calculé la variance de la somme. On demande son espérance.']]],
['V(S)', n * V, `V(S) = ${n} \\times ${V} = ${nb(n * V)}`, [[n * n * V, 'Tu as multiplié par $n^2$ : ce serait la variance de $nX_1$, une seule valeur répétée. Ici, les valeurs sont indépendantes.'], [V, 'C\'est la variance d\'une seule valeur. La somme varie davantage.'], [V / n, 'C\'est la variance de la moyenne. On demande celle de la somme.'], [n * m, 'Tu as calculé l\'espérance de la somme. On demande sa variance.']]],
['V(M)', V / n, `V(M) = \\frac{${n} \\times ${V}}{${n}^2} = \\frac{${V}}{${n}} = ${dec(V / n)}`, [[V, 'C\'est la variance d\'une seule valeur. La moyenne varie moins.'], [n * V, 'C\'est la variance de la somme. On demande celle de la moyenne.'], [V / (n * n), 'On divise bien la somme par $n$, donc sa variance par $n^2$. Mais la variance de la somme est $nV$, et non $V$.'], [m / n, 'Tu as divisé l\'espérance. On demande une variance.']]]][k];
return exo({
title: 'Somme ou moyenne d\'un échantillon ?', skill: 'Calculer l\'espérance ou la variance d\'une somme ou d\'une moyenne',
statement: `${ctx} a pour espérance $${m}$ et pour variance $${V}$. On choisit un échantillon de $${n}$ ${un}. On note $S$ la somme des $${n}$ valeurs et $M$ leur moyenne. Calculer $${nom}$.`, answer: rep(ar(val)),
hint1: k ? 'Une somme varie plus qu\'une seule valeur, une moyenne varie moins.' : 'La somme réunit toutes les valeurs de l\'échantillon. Que donne chacune en moyenne ?', hint2: ['On additionne $n$ espérances égales.', 'Dans un échantillon, les variables sont indépendantes : leurs variances s\'additionnent.', 'Trouve d\'abord $V(S)$. Ensuite, $M = \\dfrac{S}{n}$, donc on divise la variance par $n^2$.'][k],
solution: `${['L\'espérance d\'une somme est la somme des espérances :', 'Les variables d\'un échantillon sont indépendantes, donc leurs variances s\'additionnent :', `Par indépendance, $V(S) = ${n} \\times ${V}$. Comme $M = \\dfrac{S}{${n}}$, on divise cette variance par $${n}^2$ :`][k]}${P2}$$${cal}$$`,
fautes: F.map(([x, w]) => ({ a: rep(ar(x, 9)), m: w }))
});
}
],
2: [
() => {
const [a, b, c] = pick([[6, 8, 10], [9, 12, 15], [8, 15, 17], [7, 24, 25], [1.5, 2, 2.5], [0.9, 1.2, 1.5], [2.5, 6, 6.5], [12, 16, 20], [15, 20, 25], [1.6, 3, 3.4], [1.2, 1.6, 2]]), [x, y] = melange([a, b]), dif = rnd(0, 1), p = prenoms(2);
const [t, nom] = c > 5 && c % 1 === 0
? (dif ? [`${p[0].nom} et ${p[1].nom} courent un $800$ m, indépendamment. Le temps ${p[0].de} a pour écart type $${dec(x)}$ s, celui ${p[1].de} $${dec(y)}$ s. On note $D$ la différence de leurs temps.`, 'D'] : [`Dans un relais, ${p[0].nom} court, puis ${p[1].nom}. Le temps ${p[0].de} a pour écart type $${dec(x)}$ s, celui ${p[1].de} $${dec(y)}$ s. Ces temps sont indépendants. On note $T$ leur total.`, 'T'])
: (dif ? [`Une tige coulisse dans un tube. Les diamètres sont mesurés en centièmes de millimètre et sont indépendants. Celui du tube a pour écart type $${dec(x)}$, celui de la tige $${dec(y)}$. On note $D$ le jeu, c'est-à-dire la différence des deux diamètres.`, 'D'] : [`Une barre est formée de deux morceaux mis bout à bout. La longueur du premier a pour écart type $${dec(x)}$ mm, celle du second $${dec(y)}$ mm. Ces longueurs sont indépendantes. On note $T$ la longueur totale.`, 'T']);
const op = dif ? '-' : '+';
return exo({
title: 'Écart type d\'une somme ou d\'une différence', skill: 'Additionner les variances de deux variables indépendantes',
statement: `${t} Calculer l'écart type de $${nom}$.`, answer: rep(c),
hint1: 'Les écarts types ne s\'additionnent pas. Quelle grandeur s\'additionne quand les variables sont indépendantes ?', hint2: `Calcule les deux variances : $${dec(x)}^2$ et $${dec(y)}^2$.${dif ? ' Pour une différence, $(-1)^2 = 1$.' : ''}`,
solution: `On note $X$ et $Y$ les deux variables : $${nom} = X ${op} Y$. Elles sont indépendantes, donc leurs variances s'additionnent${dif ? `, même pour une différence, car $V(-Y) = (-1)^2V(Y) = V(Y)$` : ''} :${P2}$$V(${nom}) = ${dec(x)}^2 + ${dec(y)}^2 = ${dec(x * x + y * y)}$$${P2}L'écart type est donc $\\sqrt{${dec(c * c)}} = ${dec(c)}$.`,
fautes: [{ a: rep(ar(a + b)), m: 'Tu as additionné les écarts types. Passe par les variances, puis prends la racine carrée.' }, { a: rep(ar(b - a)), m: 'Tu as soustrait les écarts types. Une somme ou une différence de variables indépendantes varie plus que chacune d\'elles.' }, { a: rep(ar(c * c)), m: 'C\'est la variance. Il reste à prendre la racine carrée.' }, { a: rep(ar(b * b - a * a)), m: 'Tu as soustrait les variances. Elles s\'additionnent, même pour une différence.' }]
});
},
() => {
const a = rnd(3, 7), b = rnd(2, 9), c = rnd(3, 9);
const GR = [
[[`$E(${a}X - Y) = ${a}E(X) - E(Y)$`, true, 'c\'est la linéarité de l\'espérance, toujours vraie'], [`$E(X - Y) = E(X) - E(Y)$`, true, 'c\'est la linéarité de l\'espérance, toujours vraie'], [`$E(X - Y) = E(X) + E(Y)$`, false, 'par linéarité, $E(X - Y) = E(X) - E(Y)$']],
[['$V(X + Y) = V(X) + V(Y)$', false, 'il faut l\'indépendance ; par exemple, si $Y = X$, on a $V(X + Y) = V(2X) = 4V(X)$'], ['$V(X - Y) = V(X) + V(Y)$', false, 'il faut l\'indépendance ; par exemple, si $Y = X$, on a $V(X - Y) = 0$']],
[['Si $X$ et $Y$ sont indépendantes, $V(X - Y) = V(X) + V(Y)$.', true, 'pour des variables indépendantes, les variances s\'additionnent, car $V(-Y) = V(Y)$'], ['Si $X$ et $Y$ sont indépendantes, $V(X - Y) = V(X) - V(Y)$.', false, 'les variances s\'additionnent, car $V(-Y) = (-1)^2V(Y) = V(Y)$'], ['Si $X$ et $Y$ sont indépendantes, $\\sigma(X + Y) = \\sigma(X) + \\sigma(Y)$.', false, 'ce sont les variances qui s\'additionnent, pas les écarts types']],
[[`$V(${a}X) = ${a * a}V(X)$`, true, `$V(aX) = a^2V(X)$ et $${a}^2 = ${a * a}$`], [`$V(${a}X) = ${a}V(X)$`, false, `$V(aX) = a^2V(X)$ : le coefficient est $${a}^2 = ${a * a}$`]],
[[`$\\sigma(X + ${b}) = \\sigma(X)$`, true, 'ajouter une constante ne change pas les écarts à la moyenne'], [`$\\sigma(X + ${b}) = \\sigma(X) + ${b}$`, false, 'ajouter une constante ne change pas les écarts à la moyenne'], [`$\\sigma(-${c}X) = ${c}\\sigma(X)$`, true, `$\\sigma(aX) = |a|\\sigma(X)$ et $|-${c}| = ${c}$`], [`$\\sigma(-${c}X) = -${c}\\sigma(X)$`, false, 'un écart type n\'est jamais négatif : $\\sigma(aX) = |a|\\sigma(X)$']]];
const l = cherche(() => melange(GR).slice(0, 4).map((g) => pick(g)), (x) => { const v = x.filter((y) => y[1]).length; return v > 0 && v < 4; });
return multi({
titre: 'Vrai avec ou sans indépendance ?', competence: 'Choisir la bonne propriété de l\'espérance et de la variance',
sujet: '$X$ et $Y$ sont définies sur le même univers. Leurs variances ne sont pas nulles. Si l\'indépendance n\'est pas citée, **on ne sait pas** si elles sont indépendantes.', question: 'Quelles sont les propositions toujours vraies ?',
propositions: l.map(([t, v, p]) => ({ t, v, p: `${p[0] === '$' ? p : p[0].toUpperCase() + p.slice(1)}.` })),
indice: 'Pour chaque égalité, demande-toi si l\'indépendance est nécessaire. Elle ne l\'est jamais pour l\'espérance.', indice2: 'Si l\'indépendance n\'est pas citée, teste l\'égalité avec $Y = X$.'
});
},
() => {
const k = rnd(0, 1), [q, s] = cherche(() => [rnd(3, 12), pick([1.2, 1.5, 1.8, 2.4, 2.5, 3, 3.6, 4, 4.5, 6, 7.5, 9])], ([x, y]) => x !== 10 && x !== y && court(k ? x * y : y / x, 2) && y / x > 0.09 && (k ? y / x : x * y) !== x && Math.abs((k ? x * y : y / x) - x) > 1e-6), v = k ? q * s : s / q, n = q * q;
const t = k ? pick([`La masse d'un colis a pour écart type $${dec(s)}$ kg. Un camion transporte $n$ colis de masses indépendantes. Leur masse totale a pour écart type $${dec(v)}$ kg.`, `La durée d'un appel a pour écart type $${dec(s)}$ min. Un conseiller répond à $n$ appels de durées indépendantes. La durée totale a pour écart type $${dec(v)}$ min.`])
: pick([`Une mesure de température a pour écart type $${dec(s)}$ °C. On calcule la moyenne de $n$ mesures indépendantes. Cette moyenne a pour écart type $${dec(v)}$ °C.`, `La durée d'un trajet a pour écart type $${dec(s)}$ min. On calcule la moyenne de $n$ trajets, de durées indépendantes. Cette moyenne a pour écart type $${dec(v)}$ min.`]);
return exo({
title: 'Retrouver la taille d\'un échantillon', skill: 'Utiliser le lien entre l\'écart type et la racine carrée de n',
statement: `${t} Combien vaut $n$ ?`, answer: String(n),
hint1: `Exprime l'écart type de la ${k ? 'somme' : 'moyenne'} en fonction de $n$.`, hint2: `On a $${k ? `${dec(s)}\\sqrt{n} = ${dec(v)}` : `\\dfrac{${dec(s)}}{\\sqrt{n}} = ${dec(v)}`}$. Isole d'abord $\\sqrt{n}$.`,
solution: k ? `Par indépendance, la variance de la somme est $n \\times ${dec(s)}^2$, donc son écart type est $${dec(s)}\\sqrt{n}$.${P2}On résout $${dec(s)}\\sqrt{n} = ${dec(v)}$ : $\\sqrt{n} = \\dfrac{${dec(v)}}{${dec(s)}} = ${q}$, donc $n = ${q}^2 = ${n}$.`
: `L'écart type de la moyenne est $\\dfrac{\\sigma}{\\sqrt{n}}$, avec $\\sigma = ${dec(s)}$.${P2}On résout $\\dfrac{${dec(s)}}{\\sqrt{n}} = ${dec(v)}$ : $\\sqrt{n} = \\dfrac{${dec(s)}}{${dec(v)}} = ${q}$, donc $n = ${q}^2 = ${n}$.`,
fautes: [{ a: String(q), m: `C'est la valeur de $\\sqrt{n}$. L'écart type est ${k ? 'multiplié' : 'divisé'} par $\\sqrt{n}$, et non par $n$.` }, { a: String(2 * q), m: 'Tu as doublé $\\sqrt{n}$. Pour retrouver $n$, on élève au carré.' }]
});
}
],
3: [
() => {
const [x, p, n, E, E2] = cherche(() => {
const X = [-rnd(1, 4), rnd(0, 3), rnd(4, 12)], a = rnd(3, 6), b = rnd(1, 9 - a), P = [a, b, 10 - a - b], e = X.reduce((s, v, i) => s + v * P[i], 0) / 10;
return [X, P, pick([5, 10, 20, 25, 30, 50]), ar(e), ar(X.reduce((s, v, i) => s + v * v * P[i], 0) / 10)];
}, ([X, P, m, e, f]) => P[2] >= 1 && P[2] < P[0] && Math.abs(e) > 0.15 && Math.abs(e) !== 1 && court(m * (f - e * e), 1) && court(f - e * e, 2) && !(X[0] === -1 && X[1] === 1) && !(X[0] === -2 && X[1] === 1) && loin([m * (f - e * e), m * f, f - e * e, m * m * (f - e * e), Math.abs(m * e), m * (f - e)]));
const V = ar(E2 - E * E), R = ar(n * V), u = pick(['une partie de fléchettes', 'un tour de roue', 'un jeu de cartes', 'un ticket à gratter']);
return exo({
title: 'Variance d\'un gain total', skill: 'Calculer la variance d\'une somme à partir d\'une loi',
statement: `Le gain $X$ à ${u}, en euros, suit cette loi.${tableau([['$x$', ...x.map((v) => `$${v}$`)], ['$P(X = x)$', ...p.map((v) => `$${dec(v / 10)}$`)]])}On joue $${n}$ fois, de façon indépendante. On note $S$ le gain total. Calculer $V(S)$.${EXACT}`, answer: rep(R),
hint1: 'Étudie d\'abord une seule partie : son espérance, puis sa variance.', hint2: `$E(X) = ${dec(E)}$. Calcule $E(X^2)$, puis $V(X) = E(X^2) - E(X)^2$.`,
solution: `**Une partie.** $E(X) = ${dec(E)}$ et $E(X^2) = ${dec(E2)}$, donc :${P2}$$V(X) = ${dec(E2)} - ${E < 0 ? `(${dec(E)})` : dec(E)}^2 = ${dec(V)}$$${P2}**Le total.** $S$ est la somme de $${n}$ variables indépendantes de même loi. Leurs variances s'additionnent :${P2}$$V(S) = ${n} \\times ${dec(V)} = ${dec(R)}$$`,
fautes: [{ a: rep(V), m: 'C\'est la variance du gain d\'une seule partie.' }, { a: rep(ar(n * E2)), m: 'Tu as pris $E(X^2)$ pour la variance. Il faut encore retirer le carré de l\'espérance.' }, { a: rep(ar(n * n * V)), m: 'Tu as multiplié par $n^2$ : ce serait la variance de $nX$, un seul gain multiplié. Ici, les gains sont indépendants.' }, { a: rep(ar(n * E)), m: 'C\'est l\'espérance du gain total. On demande la variance.' }, { a: rep(ar(n * (E2 - E))), m: 'Tu as retiré l\'espérance au lieu de son carré.' }]
});
},
() => {
const [obj, u, m, s] = pick([['La masse d\'un sachet de thé', 'mg', 10 * rnd(180, 220), pick([10, 20, 30])], ['La durée d\'une ampoule', 'heures', 100 * rnd(80, 150), 100 * rnd(2, 5)], ['Le temps d\'attente à un guichet', 's', 10 * rnd(40, 60), pick([10, 20, 30])]]);
const K = melange([[2, '0{,}25', '0{,}5', '0{,}75', '0{,}125'], [4, '0{,}0625', '0{,}25', '0{,}9375', '0{,}03125'], [5, '0{,}04', '0{,}2', '0{,}96', '0{,}02'], [10, '0{,}01', '0{,}1', '0{,}99', '0{,}005']]);
const [A, B, D, H] = K, g = (k) => nb(k[0] * s), i = (k) => `$${nb(m - k[0] * s)}$ et $${nb(m + k[0] * s)}$`, q = (k) => `car $\\dfrac{V}{\\delta^2} = \\dfrac{1}{${k[0]}^2} = ${k[1]}$`;
const GR = [
[[`$X$ est strictement entre ${i(A)} avec une probabilité d'au moins $${A[3]}$.`, true, `C'est la forme contraire, ${q(A)}.`], [`$X$ est strictement entre ${i(A)} avec une probabilité d'au plus $${A[3]}$.`, false, `L'inégalité donne un minimum pour cette probabilité, pas un maximum. Elle peut être plus grande que $${A[3]}$.`], [`$X$ est strictement entre ${i(A)} avec une probabilité égale à $${A[3]}$.`, false, `$${A[3]}$ est un minimum garanti, pas la valeur exacte.`]],
[[`$X$ s'écarte de $${nb(m)}$ d'au moins $${g(B)}$ avec une probabilité d'au plus $${B[1]}$.`, true, `C'est l'inégalité, ${q(B)}.`], [`$X$ s'écarte de $${nb(m)}$ d'au moins $${g(B)}$ avec une probabilité d'au moins $${B[1]}$.`, false, `$${B[1]}$ est un plafond : la probabilité peut être plus petite.`]],
[[`$X \\ge ${nb(m + D[0] * s)}$ avec une probabilité d'au plus $${D[1]}$.`, true, `Cet événement est inclus dans « l'écart à $${nb(m)}$ est d'au moins $${g(D)}$ », de probabilité au plus $${D[1]}$.`], [`$X \\ge ${nb(m + D[0] * s)}$ avec une probabilité d'au plus $${D[4]}$.`, false, `On ne peut pas partager $${D[1]}$ en deux moitiés : rien ne dit que la loi est symétrique.`]],
[[`Il est impossible que $X$ dépasse $${nb(m + H[0] * s)}$.`, false, 'L\'inégalité dit que c\'est rare, pas que c\'est impossible.'], [`$X \\le ${nb(m - H[0] * s)}$ avec une probabilité d'au plus $${H[1]}$.`, true, `Cet événement est inclus dans « l'écart à $${nb(m)}$ est d'au moins $${g(H)}$ », de probabilité au plus $${H[1]}$.`]]];
const l = cherche(() => GR.map((x) => pick(x)), (x) => { const v = x.filter((y) => y[1]).length; return v > 0 && v < 4; });
return multi({
titre: 'Que garantit l\'inégalité ?', competence: `Interpréter l'inégalité de ${BT}`,
sujet: `${obj}, en ${u === 's' ? 'secondes' : u === 'mg' ? 'milligrammes' : u}, est une variable $X$ d'espérance $${nb(m)}$ et d'écart type $${nb(s)}$. **On ne connaît pas sa loi.**`, question: `Quelles affirmations sont garanties par l'inégalité de ${BT} ?`,
propositions: l.map(([t, v, p]) => ({ t, v, p })),
indice: 'L\'inégalité donne un **plafond** pour la probabilité d\'un grand écart.', indice2: `Écris chaque écart sous la forme $k \\times ${nb(s)}$ : le plafond est alors $\\dfrac{1}{k^2}$.`
});
},
() => {
const [s, n, d, f, V, VM, B] = cherche(() => {
const S = pick([2, 3, 4, 5, 6, 8]), m = pick([4, 9, 16, 25, 36, 64, 100]), D = pick([0.5, 1.5, 2, 2.5, 3, 4]), g = rnd(1, 4), W = g === 1 ? S : S * S, M = g === 2 ? W / Math.sqrt(m) : W / m;
return [S, m, D, g, W, M, g === 3 ? M / D : M / (D * D)];
}, ([S, m, D, , , M, b]) => court(M, 4) && court(b, 4) && b < 0.95 && b > 0.01 && b !== 0.5 && S !== D && S * S / m < 0.9 * D * D && court(S * S / m, 4) && S * S / m !== S / Math.sqrt(m) && Math.abs(M - 1) > 1e-9);
const p = prenom(), [o, u] = pick([['La masse d\'une brioche', 'g'], ['Le temps de réponse d\'un site', 'centièmes de seconde'], ['La taille d\'un plant de tomate', 'cm'], ['L\'épaisseur d\'une planche', 'mm']]);
const Ls = [`La variance d'une valeur est $V = ${V}$.`, `La variance de la moyenne est $V(M) = \\dfrac{${V}}{${f === 2 ? `\\sqrt{${n}}` : n}} = ${dec(VM)}$.`, `Donc $P(|M - \\mu| \\ge ${dec(d)}) \\le \\dfrac{${dec(VM)}}{${dec(d)}${f === 3 ? '' : '^2'}} = ${dec(B)}$.`, `Donc $P(|M - \\mu| < ${dec(d)}) ${f === 4 ? '\\le' : '\\ge'} 1 - ${dec(B)} = ${dec(1 - B)}$.`];
const v2 = s * s / n, b2 = v2 / (d * d);
return exo({
title: 'Première ligne fausse : inégalité de concentration', skill: 'Contrôler un raisonnement avec l\'inégalité de concentration',
statement: `${o} a pour espérance $\\mu$ et pour écart type $${s}$ ${u}. $M$ est la moyenne d'un échantillon de $${n}$ valeurs. ${p.nom} étudie l'écart entre $M$ et $\\mu$.${P2}${Ls.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join(P2)}${P2}Quelle est la **première ligne fausse** ?${P2}*Écrire seulement son numéro.*`, answer: String(f),
hint1: 'Vérifie chaque ligne à partir de la précédente. Une ligne juste peut suivre une ligne fausse.', hint2: `Rappelle les quatre règles : $V = \\sigma^2$, la variance d'une moyenne, l'inégalité de ${BT}, puis l'événement contraire.`,
solution: `La première ligne fausse est la **ligne ${f}**. ${[`La variance est le carré de l'écart type : $V = ${s}^2 = ${s * s}$.`, `La variance de la moyenne est $\\dfrac{V}{n}$. C'est l'écart type qui se divise par $\\sqrt{n}$.`, `Dans l'inégalité, l'écart est au carré : on divise par $${dec(d)}^2$.`, 'La probabilité d\'un grand écart est **au plus** égale au majorant. Celle du contraire est donc **au moins** égale à $1$ moins ce majorant.'][f - 1]}${P2}**Raisonnement corrigé.** $V = ${s * s}$, puis $V(M) = \\dfrac{${s * s}}{${n}} = ${dec(v2)}$.${P2}$P(|M - \\mu| \\ge ${dec(d)}) \\le \\dfrac{${dec(v2)}}{${dec(d)}^2}${court(b2, 4) ? ` = ${dec(b2)}` : ` \\approx ${dec(ar(b2, 4))}`}$, donc $P(|M - \\mu| < ${dec(d)}) \\ge 1 - \\dfrac{${dec(v2)}}{${dec(d)}^2}${court(b2, 4) ? ` = ${dec(1 - b2)}` : ''}$.`,
fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(f)), m: 'Compare cette ligne avec la règle du cours, puis refais le calcul à partir de la ligne précédente. Elle est peut-être juste, ou ce n\'est pas la première fausse.' }]
});
},
() => {
const [a, b, q, k] = cherche(() => [rnd(0, 6), rnd(6, 20), rnd(3, 8), rnd(0, 2)], ([x, y, z]) => (y - x) % 2 === 0 && court((y - x) / 2 / z, 2) && court(((y - x) / 2 / z) ** 2, 3) && y - x > 4 && loin([(x + y) / 2, (y - x) / 2, (y - x) / 2 / z, (y - x) / 2 / z / z, ((y - x) / 2 / z) ** 2, ((y - x) / 2) ** 2], 0.009));
const n = q * q, m = (a + b) / 2, s = (b - a) / 2, sm = s / q, bon = [m, sm * sm, sm][k];
const MSG = [[m, `C'est l'espérance d'un tirage. Le programme additionne-t-il des moyennes, ou des **écarts** à $${m}$ ?`], [s, `C'est l'écart type d'un seul tirage. Le programme travaille sur des moyennes de $${n}$ tirages.`], [s * s, `C'est la variance d'un seul tirage. Le programme travaille sur des moyennes de $${n}$ tirages.`], [sm, k === 0 ? 'C\'est l\'écart type de la moyenne. Le programme calcule-t-il des écarts ?' : 'C\'est l\'écart type de la moyenne. Cherche si le programme calcule une racine carrée.'], [sm * sm, k === 0 ? 'C\'est la variance de la moyenne. Le programme calcule-t-il des carrés d\'écarts ?' : 'C\'est la variance de la moyenne. Regarde bien ce que le programme fait de `t` à la dernière ligne.'], [s / n, 'Tu as divisé l\'écart type par $n$. L\'écart type d\'une moyenne se divise par $\\sqrt{n}$.'], [n * m, 'C\'est l\'espérance de la somme. La fonction renvoie une moyenne.']];
return qcm({
title: 'Prévoir le résultat d\'une simulation', skill: 'Relier un programme de simulation à l\'espérance et à la variance d\'une moyenne',
statement: `Dans ce programme, choice([${a}, ${b}]) renvoie $${a}$ ou $${b}$, avec la même probabilité.${programme([...(k === 2 ? ['from math import sqrt'] : []), 'from random import choice', '', 'def moyenne():', '    s = 0', `    for i in range(${n}):`, `        s = s + choice([${a}, ${b}])`, `    return s / ${n}`, '', 't = 0', 'for j in range(100000):', k ? `    t = t + (moyenne() - ${m})**2` : '    t = t + moyenne()', k === 2 ? 'print(sqrt(t / 100000))' : 'print(t / 100000)'], 'python')}De quel nombre l'affichage est-il le plus proche ?`,
bon: `$${dec(bon)}$`, faux: melange(MSG.filter(([x]) => Math.abs(x - bon) > 1e-9 && court(x, 4))).map(([x, w]) => [`$${dec(x)}$`, w]),
hint1: 'Que renvoie la fonction moyenne ? Que fait-on ensuite de ces nombres ?', hint2: `Un tirage a pour espérance $${m}$ et pour écart type $${s}$. ${k ? `La boucle additionne les carrés des écarts à $${m}$.` : 'La boucle additionne des moyennes.'}`,
solution: `Un tirage vaut $${a}$ ou $${b}$ : son espérance est $${m}$, et ses deux valeurs en sont à la distance $${s}$, donc son écart type est $${s}$.${P2}La fonction renvoie la moyenne $M$ de $${n}$ tirages indépendants : $E(M) = ${m}$ et $V(M) = \\dfrac{${s}^2}{${n}} = ${dec(sm * sm)}$.${P2}${['Le programme affiche la moyenne de $100\\,000$ valeurs de $M$. D\'après la loi des grands nombres, elle est proche de $E(M)$', 'Le programme affiche la moyenne des carrés des écarts à $E(M)$. Elle est proche de $V(M)$', 'Le programme prend la racine carrée de la moyenne des carrés des écarts. Le résultat est proche de l\'écart type de $M$'][k]} : $${k === 2 ? `\\sqrt{${dec(sm * sm)}} = ` : ''}${dec(bon)}$.`
});
}
],
4: [
() => {
const son = rnd(0, 2) === 0, R = son ? cherche(() => [pick([10, 20, 25, 50, 30, 60, 70, 80]), pick([1, 2, 5, 10])], ([d, a]) => !(d === 30 && a === 5) && !(d === 50 && (a === 5 || a === 1)) && 2.5e7 / (d * d * a) < 60000 && 2.5e7 / (d * d * a) > 100)
: cherche(() => [pick([3, 4, 5, 6, 7, 8, 9, 12, 15]), pick([1, 2, 3, 4, 5]), pick([1, 2, 5, 10])], ([s, d, a]) => s > d && !(s === 8 && d === 2) && !(s === 6 && d === 3) && 100 * s * s / (a * d * d) > 100);
const [nu, de, d, al] = son ? [2.5e7, R[0] ** 2 * R[1], R[0] / 1000, R[1]] : [100 * R[0] ** 2, R[2] * R[1] ** 2, R[1] / 10, R[2]], V = son ? 0.25 : R[0] ** 2 / 100, n = Math.ceil(nu / de), A = al / 100, e = (x) => Math.ceil(ar(x, 6)), net = nu % de === 0;
const [t, x, un] = son ? pick([['Une mairie veut estimer la proportion $p$ d\'habitants favorables à un parc. Elle interroge $n$ personnes choisies au hasard, avec remise.', 'personnes'], ['Une salle de sport veut estimer la proportion $p$ d\'adhérents satisfaits. Elle interroge $n$ adhérents choisis au hasard, avec remise.', 'adhérents']]) : pick([[`Une balance donne des mesures d'espérance $\\mu$, la vraie masse, et d'écart type $${dec(R[0] / 10)}$ g. On fait $n$ mesures indépendantes.`, 'mesures', 'g'], [`Un télémètre donne des mesures d'espérance $\\mu$, la vraie distance, et d'écart type $${dec(R[0] / 10)}$ cm. On fait $n$ mesures indépendantes.`, 'mesures', 'cm'], [`Un chronomètre donne des mesures d'espérance $\\mu$, la vraie durée, et d'écart type $${dec(R[0] / 10)}$ ms. On fait $n$ mesures indépendantes.`, 'mesures', 'ms']]);
const M = son ? 'F' : 'M', mu = son ? 'p' : '\\mu', sg = Math.sqrt(V);
const F = [[e(sg / (A * d * d)), 'Tu as mis l\'écart type au numérateur. L\'inégalité utilise la variance.'], [e(V / (A * d)), 'Tu as oublié d\'élever la précision au carré.'], [e(V / ((1 - A) * d * d)), `Tu as utilisé $${100 - al}\\,\\%$ comme risque. Le majorant porte sur la probabilité d'un **grand** écart.`], [e(V / (d * d)), 'Tu n\'as pas tenu compte du risque accepté.'], ...(son ? [[e(1 / (A * d * d)), 'Il manque la variance. Pour une proportion inconnue, quelle est la plus grande valeur possible de $p(1 - p)$ ?']] : []), ...(net ? [] : [[Math.floor(nu / de), 'Avec cet entier, le majorant dépasse encore un peu le risque. Vérifie ton arrondi.']])];
return exo({
title: 'Combien d\'essais prévoir ?', skill: 'Définir une taille d\'échantillon selon la précision et le risque',
statement: `${t} On note $${M}$ la ${son ? 'fréquence des réponses favorables' : 'moyenne de ces mesures'}.${P2}On veut que l'écart entre $${M}$ et $${mu}$ soit **strictement inférieur à $${dec(d)}$**${son ? '' : ` ${un}`} avec une probabilité d'au moins $${100 - al}\\,\\%$. D'après l'inégalité de concentration, quel est le plus petit entier $n$ qui suffit${son ? ', quelle que soit la valeur de $p$' : ''} ?${ENTIER}`, answer: String(n),
hint1: `Quel risque accepte-t-on ? ${son ? 'Et comment majorer $p(1 - p)$ quand $p$ est inconnu ?' : 'Et quelle est la variance d\'une mesure ?'}`, hint2: `Le risque est $\\alpha = ${dec(A)}$ et ${son ? 'on prend $V = \\dfrac{1}{4}$, le cas le plus défavorable' : `la variance est $V = ${dec(sg)}^2$`}.`,
solution: `${son ? '$p$ est inconnu, mais $p(1 - p) \\le \\dfrac{1}{4}$ : on prend $V = 0{,}25$.' : `La variance d'une mesure est $V = ${dec(sg)}^2 = ${dec(V)}$.`} L'inégalité de concentration donne :${P2}$$P(|${M} - ${mu}| \\ge ${dec(d)}) \\le \\frac{${dec(V)}}{n \\times ${dec(d)}^2}$$${P2}Le risque accepté est $100\\,\\% - ${100 - al}\\,\\% = ${al}\\,\\%$. Il suffit que ce majorant soit inférieur ou égal à $${dec(A)}$ :${P2}$$n \\ge \\frac{${dec(V)}}{${dec(A)} \\times ${dec(d)}^2} ${net ? `= ${nb(n)}` : `\\approx ${dec(ar(nu / de, 2))}`}$$${P2}Il suffit de prévoir $${nb(n)}$ ${x}.`,
fautes: F.filter(([y], i) => y !== n && F.findIndex(([z]) => z === y) === i).map(([y, w]) => ({ a: String(y), m: w }))
});
},
() => {
const [n, k, r1, r2, d] = cherche(() => [20 * rnd(3, 60), pick([2, 3, 4, 5]), pick([10, 5, 4, 2]), pick([5, 4, 2, 1]), pick([12, 30, 60])], ([m, a, x, y]) => x > y && m * a * a * x / y <= 20000 && x / y !== a && Number.isInteger(x / y) && (x / y) !== a * a), c = r1 / r2, [o, u] = pick([['de vitesse', 'cm/s'], ['de masse', 'mg'], ['de distance', 'mm']]), R = n * k * k * c;
return exo({
title: 'Améliorer la précision', skill: 'Prévoir l\'effet de la précision et du risque sur la taille de l\'échantillon',
statement: `Un capteur fait $n$ mesures ${o}, indépendantes, d'espérance $\\mu$. On note $M$ leur moyenne. Pour que $P(|M - \\mu| \\ge ${d}) \\le ${dec(r1 / 100)}$, où $${d}$ est en ${u}, l'inégalité de concentration donne la condition $n \\ge ${nb(n)}$.${P2}On veut maintenant $P(|M - \\mu| \\ge ${dec(d / k)}) \\le ${dec(r2 / 100)}$. Quel est alors le plus petit nombre de mesures donné par cette inégalité ?`, answer: String(R),
hint1: 'La variance est inconnue, mais elle ne change pas. Écris $n$ en fonction de $V$, $\\alpha$ et $\\delta$.', hint2: `$n = \\dfrac{V}{\\alpha\\delta^2}$ : la précision $\\delta$ est divisée par $${k}$. Que devient $\\delta^2$ ?`,
solution: `La condition est $n \\ge \\dfrac{V}{\\alpha\\delta^2}$, avec la même variance $V$ dans les deux cas.${P2}• $\\delta$ est divisé par $${k}$, donc $\\delta^2$ par $${k * k}$ : le nombre de mesures est multiplié par $${k * k}$.${P2}• Le risque $\\alpha$ est divisé par $${c}$ : le nombre de mesures est encore multiplié par $${c}$.${P2}$$${nb(n)} \\times ${k * k} \\times ${c} = ${nb(R)}$$`,
fautes: [{ a: String(n * k * c), m: 'Dans l\'inégalité, la précision $\\delta$ est au carré : son effet aussi.' }, { a: String(n * k * k), m: 'Tu as tenu compte de la précision, mais le risque accepté change aussi.' }, { a: String(n * c), m: 'Tu as tenu compte du risque, mais la précision change aussi.' }, { a: String(n * k * k * c * c), m: 'Le risque n\'est pas au carré dans l\'inégalité. Seule la précision l\'est.' }, { a: String(n * k), m: 'La précision est au carré dans l\'inégalité, et le risque change aussi.' }]
});
},
() => {
const jeu = rnd(0, 2) === 0;
const [n, m, s, e] = cherche(() => (jeu ? [pick([50, 100, 200, 250, 400, 500]), pick([0.2, 0.4, 0.5, 0.8]), rnd(2, 5), 0] : [pick([20, 25, 40, 50, 60, 80, 100]), rnd(8, 24), rnd(2, 6), 10 * rnd(4, 20)]), ([a, b, c, d]) => { const E = jeu ? a * b : d, x = a * c * c / (E * E); return court(x, 4) && x > 0.01 && x < 0.5 && c < (jeu ? 9 : b / 2) && (jeu || d < 0.4 * a * b) && loin([x, a * c * c / E, a * c / (E * E), a * a * c * c / (E * E), x / 2, 1 - x, c * c / (E * E)], 1e-5); });
const mu = ar(n * m), E = jeu ? mu : e, L0 = jeu ? 0 : mu + e, V = n * s * s, x = ar(V / (E * E)), S = jeu ? 'S \\le 0' : `S \\ge ${nb(L0)}`;
const t = jeu ? `Un jeu est favorable au joueur : le gain d'une partie a pour espérance $${dec(m)}$ € et pour écart type $${s}$ €. On joue $${n}$ parties indépendantes et on note $S$ le gain total. L'événement $S \\le 0$ signifie que l'on n'a rien gagné au total.` : pick([`La masse d'un bagage a pour espérance $${m}$ kg et pour écart type $${s}$ kg. Un avion emporte $${n}$ bagages, de masses indépendantes, de masse totale $S$. La soute est en surcharge à partir de $${nb(L0)}$ kg.`, `Un professeur met en moyenne $${m}$ minutes par copie, avec un écart type de $${s}$ minutes. Il corrige $${n}$ copies, de durées indépendantes. On note $S$ la durée totale. Il est en retard si $S$ atteint $${nb(L0)}$ minutes.`]);
return exo({
title: 'Majorer un risque d\'un seul côté', skill: `Utiliser ${BT} pour un événement d'un seul côté`,
statement: `${t}${P2}Avec l'inégalité de ${BT}, appliquée à $S$, quel majorant obtient-on pour $P(${S})$ ?${EXACT}`, answer: rep(x),
hint1: `Calcule l'espérance et la variance de $S$. À quelle distance de $E(S)$ se trouve $${nb(L0)}$ ?`, hint2: `Si $${S}$, alors $|S - ${nb(mu)}| \\ge ${nb(E)}$.`,
solution: `**Espérance et variance.** $E(S) = ${n} \\times ${dec(m)} = ${nb(mu)}$ et, par indépendance, $V(S) = ${n} \\times ${s}^2 = ${nb(V)}$.${P2}**Inclusion.** Si $${S}$, alors $S$ s'écarte de $${nb(mu)}$ d'au moins $${nb(E)}$. Donc $P(${S}) \\le P(|S - ${nb(mu)}| \\ge ${nb(E)})$.${P2}**Majoration.** L'inégalité de ${BT} donne :${P2}$$P(|S - ${nb(mu)}| \\ge ${nb(E)}) \\le \\frac{${nb(V)}}{${nb(E)}^2} = ${dec(x)}$$${P2}Ainsi, $P(${S}) \\le ${dec(x)}$.`,
fautes: [{ a: rep(ar(x / 2)), m: 'Tu as pris la moitié. Rien ne dit que la loi est symétrique : on garde le majorant entier.' }, { a: rep(ar(n * s / (E * E))), m: 'Tu as additionné des écarts types. Ce sont les variances qui s\'additionnent.' }, { a: rep(ar(n * n * s * s / (E * E))), m: `Tu as pris $${n}^2$ fois la variance d'une seule variable. Pour une somme de variables indépendantes, on additionne les variances.` }, { a: rep(ar(1 - x)), m: 'C\'est la minoration pour l\'événement contraire.' }, { a: rep(ar(s * s / (E * E), 9)), m: 'Tu as pris la variance d\'une seule variable. Il faut celle du total.' }, { a: rep(ar(V / E)), m: 'Dans l\'inégalité, l\'écart à l\'espérance est au carré, au dénominateur.' }]
});
},
() => {
const c = 'Reconstituer une démonstration du cours';
return ordre(pick([
{ sujet: `Voici, dans le désordre, une démonstration de l'inégalité de ${BT}. $X$ prend les valeurs $x_i$ avec les probabilités $p_i$. Son espérance est $\\mu$, sa variance $V$, et $\\delta > 0$.`,
etapes: ['On écrit $V$ comme la somme des termes $p_i(x_i - \\mu)^2$, tous positifs ou nuls.', 'Parmi ces termes, on ne garde que ceux où $|x_i - \\mu| \\ge \\delta$. Leur somme $T$ vérifie donc $T \\le V$.', 'Dans chaque terme de $T$, le carré est au moins égal à $\\delta^2$. Donc $T$ est au moins égal à $\\delta^2$ fois la somme des $p_i$ gardés.', 'Cette somme des $p_i$ gardés est $P(|X - \\mu| \\ge \\delta)$. On a donc $\\delta^2 P(|X - \\mu| \\ge \\delta) \\le T \\le V$.', 'On divise ces dernières inégalités par $\\delta^2$, qui est strictement positif : on obtient le résultat annoncé.'],
retenir: 'L\'idée : on ne garde que les grands écarts, et on remplace chacun par $\\delta$.', indice: 'On part de la définition de la variance. Chaque étape reprend un objet construit juste avant.' },
{ sujet: 'Voici, dans le désordre, une démonstration de la loi des grands nombres. $S_n$ est la somme d\'un échantillon de taille $n$, $M_n$ sa moyenne, $\\mu$ l\'espérance et $V$ la variance de la loi. Le réel $\\delta > 0$ est fixé.',
etapes: ['Les variables de l\'échantillon sont indépendantes : on additionne leurs variances, donc $V(S_n) = nV$.', 'On divise $S_n$ par $n$, donc sa variance par $n^2$ : $V(M_n) = \\dfrac{V}{n}$.', `Avec cette variance de $M_n$, l'inégalité de ${BT} donne $P(|M_n - \\mu| \\ge \\delta) \\le \\dfrac{V}{n\\delta^2}$.`, 'Le majorant obtenu tend vers $0$ quand $n$ tend vers $+\\infty$, car $V$ et $\\delta$ sont fixés.', 'La probabilité est comprise entre $0$ et une quantité de limite nulle : d\'après le théorème des gendarmes, elle tend vers $0$.'],
retenir: 'La variance de la moyenne tend vers $0$ : c\'est la raison de la loi des grands nombres.', indice: 'On commence par la somme, on passe à la moyenne, puis à la probabilité.' },
{ sujet: 'Voici, dans le désordre, le calcul de la variance d\'une variable $X$ qui suit la loi $\\mathcal{B}(n ; p)$.',
etapes: ['On écrit $X = X_1 + \\dots + X_n$, où $X_i$ vaut $1$ si l\'épreuve $i$ est un succès et $0$ sinon.', 'Chaque $X_i$ ne vaut que $0$ ou $1$, donc $X_i^2 = X_i$ et $E(X_i^2) = E(X_i) = p$.', 'De ces deux espérances, on déduit $V(X_i) = E(X_i^2) - E(X_i)^2 = p - p^2 = p(1 - p)$.', 'Les épreuves sont indépendantes : $V(X)$ est la somme de ces $n$ variances, toutes égales à $p(1 - p)$.', 'Cette somme de $n$ termes égaux donne $V(X) = np(1 - p)$.'],
retenir: 'On découpe $X$ en variables qui valent $0$ ou $1$, puis on additionne les variances grâce à l\'indépendance.', indice: 'On découpe d\'abord $X$, on étudie un seul morceau, puis on rassemble.' }
].map((o) => ({ titre: 'Démonstration à remettre dans l\'ordre', competence: c, ...o }))));
},
() => {
const [q, s] = cherche(() => [rnd(3, 10), pick([1.5, 2, 2.5, 3, 4, 5, 6, 8])], ([a, b]) => a !== b && a * a * b <= 400), n = q * q, p = prenoms(2);
const t = pick([
[`Un pari de $1$ € a un gain $X$ d'écart type $${dec(s)}$ €. ${p[0].nom} mise $${n}$ € sur **un seul** pari : son gain est $${n}X$. ${p[1].nom} fait **$${n}$ paris** indépendants de $1$ €.`, 'gain', '€'],
[`Planter $1$ hectare d'une vigne donne un bénéfice $X$ d'écart type $${dec(s)}$ milliers d'euros. ${p[0].nom} plante $${n}$ hectares **au même endroit** : ils ont tous le même bénéfice, donc le total est $${n}X$. ${p[1].nom} plante $${n}$ hectares dans **$${n}$ lieux éloignés**, avec des bénéfices indépendants de même loi que $X$.`, 'bénéfice total', 'milliers d\'euros']]);
const g = t, a = n * s, b = q * s, R = ar(a - b);
return exo({
title: 'Tout miser ou partager le risque ?', skill: 'Comparer un multiple d\'une variable et une somme de variables indépendantes',
statement: `${g[0]}${P2}Combien vaut la différence entre l'écart type du ${g[1]} ${p[0].de} et celui du ${g[1]} ${p[1].de}, en ${g[2] === '€' ? 'euros' : g[2]} ?`, answer: rep(R),
hint1: `Les deux espérances sont égales, mais pas les écarts types. L'un des totaux est un multiple de $X$, l'autre une somme de variables indépendantes.`, hint2: `$\\sigma(${n}X) = ${n}\\,\\sigma(X)$. Pour la somme, passe par les variances.`,
solution: `**${p[0].nom}.** $\\sigma(${n}X) = ${n} \\times ${dec(s)} = ${dec(a)}$.${P2}**${p[1].nom}.** Les variances s'additionnent : la variance du total est $${n} \\times ${dec(s)}^2$, donc son écart type est $\\sqrt{${n}} \\times ${dec(s)} = ${q} \\times ${dec(s)} = ${dec(b)}$.${P2}La différence est $${dec(a)} - ${dec(b)} = ${dec(R)}$ ${g[2]}. En partageant, on garde la même espérance, avec un risque $${q}$ fois plus petit.`,
fautes: [{ a: '0', m: 'Tu as donné le même écart type aux deux. Dans une somme de variables indépendantes, les pertes et les gains se compensent en partie.' }, { a: rep(a), m: `C'est l'écart type du ${g[1]} ${p[0].de}. On demande une différence.` }, { a: rep(b), m: `C'est l'écart type du ${g[1]} ${p[1].de}. On demande une différence.` }, { a: rep(ar(a * a - n * s * s)), m: 'C\'est la différence des variances. On demande celle des écarts types.' }]
});
},
() => {
const k = rnd(0, 5), n = cherche(() => rnd(10, 40), (x) => x !== 25), g = k === 5 ? cherche(() => rnd(8, 30), (x) => x !== 11) : n;
const [t, N2, a, b, quoi, F] = [
[`On lance $${n}$ fois une pièce équilibrée. $X$ est le nombre de fois où un lancer donne **le contraire** du lancer précédent.`, n - 1, 1, 2, 'les paires de lancers voisins', 'La seconde pièce diffère de la première une fois sur deux'],
[`On lance $${n}$ fois une pièce équilibrée. $X$ est le nombre de fois où deux lancers voisins donnent « pile, pile ». Dans « pile, pile, pile », on en compte deux.`, n - 1, 1, 4, 'les paires de lancers voisins', 'Deux « pile » ont pour probabilité $\\dfrac{1}{2} \\times \\dfrac{1}{2}$'],
[`On lance $${n}$ fois un dé équilibré à six faces. $X$ est le nombre de fois où un lancer donne **le même** résultat que le lancer précédent.`, n - 1, 1, 6, 'les paires de lancers voisins', 'Parmi les $36$ résultats possibles d\'une paire, $6$ conviennent'],
[`On lance $${n}$ fois un dé équilibré à six faces. $X$ est le nombre de fois où un lancer donne un résultat **strictement plus grand** que le lancer précédent.`, n - 1, 5, 12, 'les paires de lancers voisins', 'Parmi les $36$ résultats possibles d\'une paire, $15$ conviennent'],
[`On lance $${n}$ fois une pièce équilibrée. $X$ est le nombre de fois où trois lancers qui se suivent donnent « pile, pile, pile ». Dans quatre « pile » de suite, on en compte deux.`, n - 2, 1, 8, 'les groupes de trois lancers qui se suivent', 'Trois « pile » ont pour probabilité $\\left(\\dfrac{1}{2}\\right)^3$'],
[`Dans un groupe de $${g}$ élèves, chacun choisit au hasard un entier de $1$ à $10$. $X$ est le nombre de **paires** d'élèves qui ont choisi le même entier.`, g * (g - 1) / 2, 1, 10, 'les paires d\'élèves', 'Le second élève choisit l\'entier du premier une fois sur dix']][k];
const f = [{ a: rep(a, b), m: 'C\'est l\'espérance d\'une seule variable $X_i$. Combien y en a-t-il ?' }, { a: rep(g * a, b), m: k === 5 ? 'Tu as compté les élèves. Compte plutôt les paires d\'élèves.' : `Compte bien les groupes de lancers : le premier commence au lancer $1$. Où commence le dernier ?` }, ...(k === 5 ? [{ a: rep(g * (g - 1), 10), m: 'Tu as compté chaque paire deux fois : Ana et Bob, puis Bob et Ana.' }] : k === 3 ? [{ a: rep(N2, 2), m: 'Deux lancers peuvent aussi être égaux : « plus grand » n\'a pas une chance sur deux.' }] : k === 2 ? [{ a: rep(N2, 36), m: 'Tu as compté un seul résultat, comme « 1 puis 1 ». Il y en a d\'autres qui conviennent.' }] : [])];
return exo({
title: 'Compter sans connaître la loi', skill: 'Calculer une espérance avec des variables qui valent 0 ou 1',
statement: `${t}${P2}Calculer $E(X)$.${P2}*Écrire un entier ou une fraction irréductible, par exemple 7/5.*`, answer: rep(N2 * a, b),
hint1: `Écris $X$ comme une somme de variables $X_i$ qui valent $0$ ou $1$, une pour ${k === 5 ? 'chaque paire' : 'chaque groupe de lancers voisins'}. Combien y en a-t-il ?`, hint2: 'L\'espérance de $X_i$ est la probabilité que $X_i$ vaille $1$. Ensuite, utilise la linéarité.',
solution: `On numérote ${quoi}. Il y en a $${k === 5 ? `\\dfrac{${g} \\times ${g - 1}}{2} = ` : k === 4 ? `${n} - 2 = ` : `${n} - 1 = `}${N2}$. Pour chacun de ces groupes, $X_i$ vaut $1$ s'il convient, $0$ sinon.${P2}${F}, donc $E(X_i) = ${frac(a, b)}$.${P2}Par linéarité, sans se demander si les $X_i$ sont indépendantes :${P2}$$E(X) = ${N2} \\times ${frac(a, b)} = ${fr(N2 * a, b)}$$`,
fautes: f.filter((x) => x.a !== rep(N2 * a, b))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS2"] = "c4dcac";
