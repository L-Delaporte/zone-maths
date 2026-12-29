// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_x1S1arb(tier) {
const a = this.randInt(2, 18) * 5; const b = this.randInt(2, 18) * 5; const c = this.randInt(2, 18) * 5;
const ask = this.randInt(0, 2);
const p = (x) => this.dec(x / 100);
const lab = ['P(\\overline{A})', 'P_A(\\overline{B})', 'P_{\\overline{A}}(\\overline{B})'][ask];
const v = [100 - a, 100 - b, 100 - c][ask];
const vus = [a, b, c].slice(0, ask + 1);
if (vus.includes(v) || new Set(vus).size < vus.length) return this._x1S1arb(tier);
const rule = ['$P(\\overline{A}) = 1 - P(A)$', '$P_A(\\overline{B}) = 1 - P_A(B)$ : les deux branches issues de $A$ ont une somme égale à $1$', '$P_{\\overline{A}}(\\overline{B}) = 1 - P_{\\overline{A}}(B)$ : les deux branches issues de $\\overline{A}$ ont une somme égale à $1$'][ask];
const given = [`$P(A) = ${p(a)}$`, `$P(A) = ${p(a)}$ et $P_A(B) = ${p(b)}$`, `$P(A) = ${p(a)}$, $P_A(B) = ${p(b)}$ et $P_{\\overline{A}}(B) = ${p(c)}$`][ask];
const base = [a, b, c][ask];
return this.makeExact('1S1', tier, 'Compléter un arbre pondéré',
'Utiliser les règles de construction d\'un arbre pondéré',
`Dans un arbre pondéré, le premier niveau porte les événements $A$ et $\\overline{A}$, le second les événements $B$ et $\\overline{B}$. On sait que ${given}. Calculer $${lab}$.`,
this._xd(v / 100),
'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
rule + '.',
`${rule}, donc $${lab} = 1 - ${p(base)} = ${p(v)}$.`,
{ instruction: this._XDEC });
},
_x1S1ret(tier) {
const a = this.randInt(2, 8); const b = this.randInt(1, 9); const c = this.randInt(1, 9);
if (a === 5 || b === c || c === 5 || b + c === 10) return this._x1S1ret(tier);
const PB = a * b + (10 - a) * c;
const d = (x, k) => this.dec(x, k);
return this.makeExact('1S1', tier, 'Retrouver une probabilité conditionnelle',
'Utiliser la formule des probabilités totales',
`$A$ et $B$ sont deux événements tels que $P(A) = ${d(a / 10)}$, $P_A(B) = ${d(b / 10)}$ et $P(B) = ${d(PB / 100)}$. Calculer $P_{\\overline{A}}(B)$.`,
this._xd(c / 10),
'Écris la formule des probabilités totales $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$ et résous l\'équation obtenue.',
`$${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d(1 - a / 10)} \\times P_{\\overline{A}}(B)$.`,
`D'après la formule des probabilités totales, $${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B) = ${d(a * b / 100)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B)$. Donc $P_{\\overline{A}}(B) = \\frac{${d((PB - a * b) / 100)}}{${d((10 - a) / 10)}} = ${d(c / 10)}$.`,
{ instruction: this._XDEC });
},
_x1S1tot3(tier) {
let p;
do { p = [this.randInt(2, 6) * 10, this.randInt(2, 6) * 10]; p.push(100 - p[0] - p[1]); } while (p[2] < 10);
const q = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
const S = p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
if (3 * S === 100 * (q[0] + q[1] + q[2])) return this._x1S1tot3(tier);
const d = (x) => this.dec(x, 4);
return this.makeExact('1S1', tier, 'Probabilités totales avec trois événements',
'Utiliser une partition en trois événements et la formule des probabilités totales',
`Une usine fabrique des pièces sur trois machines : la machine 1 produit $${p[0]}\\,\\%$ des pièces, la machine 2 en produit $${p[1]}\\,\\%$ et la machine 3 le reste. Les proportions de pièces défectueuses sont respectivement $${q[0]}\\,\\%$, $${q[1]}\\,\\%$ et $${q[2]}\\,\\%$. On choisit une pièce au hasard et on note $D$ l'événement « la pièce est défectueuse ». Calculer $P(D)$.`,
this._xd(S / 10000, 4),
'Les événements $M_1$, $M_2$, $M_3$ (« la pièce vient de la machine 1, 2, 3 ») forment une partition : applique la formule des probabilités totales.',
`$P(D) = P(M_1)P_{M_1}(D) + P(M_2)P_{M_2}(D) + P(M_3)P_{M_3}(D)$ avec $P(M_3) = ${d(p[2] / 100)}$.`,
`$P(D) = ${d(p[0] / 100)} \\times ${d(q[0] / 100)} + ${d(p[1] / 100)} \\times ${d(q[1] / 100)} + ${d(p[2] / 100)} \\times ${d(q[2] / 100)} = ${d(p[0] * q[0] / 10000)} + ${d(p[1] * q[1] / 10000)} + ${d(p[2] * q[2] / 10000)} = ${d(S / 10000)}$.`,
{ instruction: this._XDEC });
},
_1re_p(c) {
return this.dec(c / 100);
},
_x1S1bern(tier) {
const n = tier >= 4 ? this.randInt(3, 4) : this.randInt(2, 3);
const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9]);
const ask = this.randInt(0, 2);
const C = (m, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return r; };
let k; let res; let lab; let sol;
if (ask === 0) { k = n; res = p ** n; lab = `obtenir ${n} succès`; sol = `Un seul chemin de l'arbre : $P = ${this.dec(p)}^{${n}} = ${this.dec(res, 6)}$.`; }
else if (ask === 1) { k = 0; res = 1 - (1 - p) ** n; lab = 'obtenir au moins un succès'; sol = `L'événement contraire est « aucun succès », de probabilité $${this.dec(1 - p)}^{${n}} = ${this.dec((1 - p) ** n, 6)}$. Donc $P = 1 - ${this.dec((1 - p) ** n, 6)} = ${this.dec(res, 6)}$.`; }
else { k = this.randInt(1, n - 1); res = C(n, k) * p ** k * (1 - p) ** (n - k); lab = `obtenir exactement ${k} succès`; sol = `Dans l'arbre, $${C(n, k)}$ chemins comportent exactement ${k} succès ; chacun a pour probabilité $${this.dec(p)}^{${k}} \\times ${this.dec(1 - p)}^{${n - k}}$. Donc $P = ${C(n, k)} \\times ${this.dec(p ** k, 6)} \\times ${this.dec((1 - p) ** (n - k), 6)} = ${this.dec(res, 6)}$.`; }
return this.makeExact('1S1', tier, 'Répétition d\'épreuves de Bernoulli',
'Représenter par un arbre la répétition d\'épreuves de Bernoulli indépendantes',
`On répète $${n}$ fois, de façon indépendante, une épreuve de Bernoulli dont la probabilité de succès est $${this.dec(p)}$. Calculer la probabilité d'${lab}.`,
this._xd(res, 6),
`Construis l'arbre à $${n}$ niveaux : chaque branche « succès » porte $${this.dec(p)}$, chaque branche « échec » porte $${this.dec(1 - p)}$.`,
ask === 1 ? 'Passe par l\'événement contraire.' : 'Multiplie les probabilités le long d\'un chemin, puis additionne les chemins favorables.',
sol,
{ instruction: 'Saisir la valeur exacte (nombre décimal), par exemple 0,384.' });
},
gen_1S1(tier) {
const xq = this._lyX('1S1', tier, [2, 1, 2, 2][tier - 1]);
if (xq) return xq;
const p = (c) => this._1re_p(c);
if (tier === 1) {
const pa = this.randInt(2, 8) * 10;
const pab = this.randInt(1, 9) * 10;
if (pa === 50 || pab === 50) return this.gen_1S1(1);
const inter = pa * pab / 100;
const inv = this.randInt(0, 1) === 1;
const P = (x) => this.dec(x / 100);
if (!inv) {
return this.makeMcq('1S1', 1, 'Calcul d\'une probabilité conditionnelle',
"Appliquer $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$",
`On donne $P(A) = ${P(pa)}$ et $P(A \\cap B) = ${P(inter)}$. Calculer $P_A(B)$.`,
`$P_A(B) = ${P(pab)}$`,
[`$P_A(B) = ${P(pa * inter / 100)}$`, `$P_A(B) = ${P(100 - pab)}$`, `$P_A(B) = ${P(pa - inter)}$`, `$P_A(B) = ${P(pa + inter > 100 ? 100 - inter : pa + inter)}$`],
"$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.",
`Divise $${P(inter)}$ par $${P(pa)}$.`,
`$P_A(B) = \\frac{${P(inter)}}{${P(pa)}} = ${P(pab)}$.`
);
}
return this.makeMcq('1S1', 1, 'Probabilité d\'une intersection',
"Appliquer $P(A \\cap B) = P(A) \\times P_A(B)$",
`On donne $P(A) = ${P(pa)}$ et $P_A(B) = ${P(pab)}$. Calculer $P(A \\cap B)$.`,
`$P(A \\cap B) = ${P(inter)}$`,
[`$P(A \\cap B) = ${P(pa + pab > 100 ? Math.abs(pa - pab) : pa + pab)}$`, `$P(A \\cap B) = ${P(Math.round(pab * 100 / pa) > 100 ? 100 - inter / 2 : Math.round(pab * 100 / pa))}$`, `$P(A \\cap B) = ${P(pab)}$`, `$P(A \\cap B) = ${P((100 - pa) * pab / 100)}$`],
"$P(A \\cap B) = P(A) \\times P_A(B)$.",
`Multiplie $${P(pa)}$ par $${P(pab)}$.`,
`$P(A \\cap B) = ${P(pa)} \\times ${P(pab)} = ${P(inter)}$.`
);
}
if (tier === 2) {
const pa = this.randInt(1, 9) * 10;
const b1 = this.randInt(1, 19) * 5;
const b2 = this.randInt(1, 19) * 5;
const pb = (pa * b1 + (100 - pa) * b2) / 100;
if (pa === 50 || b1 === b2 || pb === 50) return this.gen_1S1(2);
const P = (x) => this.dec(x / 100);
return this.makeMcq('1S1', 2, 'Formule des probabilités totales',
"Appliquer $P(B) = P(A) P_A(B) + P(\\overline{A}) P_{\\overline{A}}(B)$",
`On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P(B)$.`,
`$P(B) = ${P(pb)}$`,
[`$P(B) = ${P((b1 + b2) / 2)}$`, `$P(B) = ${P(pa * b1 / 100)}$`, `$P(B) = ${P((pa * b1 + pa * b2) / 100)}$`, `$P(B) = ${P((pa * b2 + (100 - pa) * b1) / 100)}$`, `$P(B) = ${P(b1 * b2 / 100)}$`],
"$A$ et $\\overline{A}$ forment une partition de l'univers : utilise un arbre pondéré.",
"Calcule $P(\\overline{A}) = 1 - P(A)$, puis additionne les produits des probabilités le long des deux chemins menant à $B$.",
`$P(B) = ${P(pa)} \\times ${P(b1)} + ${P(100 - pa)} \\times ${P(b2)} = ${P(pa * b1 / 100)} + ${P((100 - pa) * b2 / 100)} = ${P(pb)}$.`
);
}
if (tier === 3) {
const P = (x) => this.dec(x / 100);
if (this.randInt(0, 1) === 0) {
const pa = this.randInt(1, 9) * 10;
const pb = this.randInt(1, 9) * 10;
const indep = this.randInt(0, 1) === 1;
let inter = pa * pb / 100;
if (!indep) {
const lo = Math.max(1, pa + pb - 100); const hi = Math.min(pa, pb);
inter = this.randChoice([-10, -5, 5, 10].map((s) => inter + s).filter((v) => v >= lo && v <= hi));
}
const yes = `Oui, car $P(A) \\times P(B) = ${P(pa * pb / 100)} = P(A \\cap B)$`;
const no = `Non, car $P(A) \\times P(B) = ${P(pa * pb / 100)} \\neq P(A \\cap B)$`;
return this.makeMcq('1S1', 3, 'Indépendance de deux événements',
"Comparer $P(A \\cap B)$ et $P(A) \\times P(B)$",
`On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cap B) = ${P(inter)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
indep ? yes : no,
[indep ? no : yes, 'Non, car $P(A \\cap B) \\neq 0$', 'Oui, car $P(A \\cap B) \\neq 0$', 'On ne peut pas conclure sans $P(A \\cup B)$'],
"$A$ et $B$ sont indépendants si et seulement si $P(A \\cap B) = P(A) \\times P(B)$.",
`Calcule $${P(pa)} \\times ${P(pb)}$.`,
`$P(A) \\times P(B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$ ${indep ? '$=$' : '$\\neq$'} $P(A \\cap B) = ${P(inter)}$ : les événements ${indep ? 'sont' : 'ne sont pas'} indépendants.`
);
}
const pa = this.randInt(1, 9) * 10;
const pb = this.randInt(1, 9) * 10;
if (pa + pb === 100) return this.gen_1S1(3);
const u = pa + pb - pa * pb / 100;
return this.makeMcq('1S1', 3, 'Réunion de deux événements indépendants',
"Utiliser $P(A \\cup B) = P(A) + P(B) - P(A)P(B)$ si $A$ et $B$ sont indépendants",
`$A$ et $B$ sont deux événements indépendants avec $P(A) = ${P(pa)}$ et $P(B) = ${P(pb)}$. Calculer $P(A \\cup B)$.`,
`$P(A \\cup B) = ${P(u)}$`,
[`$P(A \\cup B) = ${P(pa * pb / 100)}$`, `$P(A \\cup B) = ${P(pa + pb > 100 ? pa + pb - 100 : pa + pb)}$`, `$P(A \\cup B) = ${P(100 - pa * pb / 100)}$`, `$P(A \\cup B) = ${P(u - pa * pb / 100 > 0 ? u - pa * pb / 100 : u / 2)}$`],
"$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
"Par indépendance, $P(A \\cap B) = P(A) \\times P(B)$.",
`$P(A \\cap B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$, donc $P(A \\cup B) = ${P(pa)} + ${P(pb)} - ${P(pa * pb / 100)} = ${P(u)}$.`
);
}
if (this.randInt(0, 1) === 0) {
const pa = this.randInt(1, 9) * 10;
const b1 = this.randInt(1, 19) * 5;
const b2 = this.randInt(1, 19) * 5;
const num = pa * b1;
const den = pa * b1 + (100 - pa) * b2;
const v = num / den;
if (pa === 50 || b1 === b2 || 2 * num === den || [pa, b1].includes(Math.round(100 * v))) return this.gen_1S1(4);
const exact = this.isDecimal(v, 2);
const sym = exact ? '=' : '\\approx';
const P = (x) => this.dec(x / 100);
const r2 = (x) => this.dec(Math.round(x * 100) / 100);
return this.makeMcq('1S1', 4, 'Inversion du conditionnement (Bayes)',
"Calculer $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$",
`On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P_B(A)$ (arrondie au centième).`,
`$P_B(A) ${sym} ${r2(v)}$`,
[`$P_B(A) ${sym} ${r2(b1 / 100)}$`, `$P_B(A) ${sym} ${r2(num / 10000)}$`, `$P_B(A) ${sym} ${r2(1 - v)}$`, `$P_B(A) ${sym} ${r2(den / 10000)}$`, `$P_B(A) ${sym} ${r2(Math.min(0.99, v + 0.1))}$`],
"Calcule d'abord $P(A \\cap B)$ puis $P(B)$ par la formule des probabilités totales.",
"$P(A \\cap B) = P(A) \\times P_A(B)$ et $P(B) = P(A \\cap B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.",
`$P(A \\cap B) = ${this.dec(num / 10000)}$ et $P(B) = ${this.dec(num / 10000)} + ${P(100 - pa)} \\times ${P(b2)} = ${this.dec(den / 10000)}$. Donc $P_B(A) = \\frac{${this.dec(num / 10000)}}{${this.dec(den / 10000)}} ${sym} ${r2(v)}$.`
);
}
const nAB = this.randInt(5, 60); const nAnB = this.randInt(5, 60); const nnAB = this.randInt(5, 60); const nnAnB = this.randInt(5, 60);
const ask = this.randInt(0, 2);
const N = nAB + nAnB + nnAB + nnAnB;
const cases = [
['P_B(A)', nAB, nAB + nnAB, `parmi les $${nAB + nnAB}$ individus de $B$, $${nAB}$ sont dans $A$`],
['P_A(B)', nAB, nAB + nAnB, `parmi les $${nAB + nAnB}$ individus de $A$, $${nAB}$ sont dans $B$`],
['P_{\\overline{B}}(A)', nAnB, nAnB + nnAnB, `parmi les $${nAnB + nnAnB}$ individus de $\\overline{B}$, $${nAnB}$ sont dans $A$`]
];
const [lab, n, d, why] = cases[ask];
return this.makeMcq('1S1', 4, 'Probabilité conditionnelle et tableau d\'effectifs',
"Restreindre l'univers à l'événement conditionnant",
`Dans une population de $${N}$ personnes, on note $A$ et $B$ deux caractères. Effectifs : $${nAB}$ ont $A$ et $B$, $${nAnB}$ ont $A$ sans $B$, $${nnAB}$ ont $B$ sans $A$, et $${nnAnB}$ n'ont ni $A$ ni $B$. On choisit une personne au hasard. Calculer $${lab}$.`,
`$${lab} = ${this.frac(n, d)}$`,
[`$${lab} = ${this.frac(n, N)}$`, `$${lab} = ${this.frac(n, N - d === 0 ? 1 : N - d)}$`, `$${lab} = ${this.frac(d - n, d)}$`, `$${lab} = ${this.frac(d, N)}$`, `$${lab} = ${this.frac(n, d + 1)}$`, `$${lab} = ${this.frac(n + 1, d + 1)}$`],
"On restreint l'univers aux individus vérifiant la condition.",
"Divise l'effectif de l'intersection par l'effectif de l'événement conditionnant.",
`${why.charAt(0).toUpperCase() + why.slice(1)}, donc $${lab} = ${this.frac(n, d)}$.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1S1': { 1: ['_x1S1arb'], 2: ['_x1S1ret', '_x1S1tot3'], 3: ['_x1S1bern'], 4: ['_x1S1bern'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1S1() {
const p = pick([0.2, 0.3, 0.4, 0.6, 0.7]), a = pick([0.1, 0.2, 0.3]), b = pick([0.4, 0.5, 0.6]), forme = rnd(1, 3), q = r4(1 - p), t = r4(p * a + q * b);
const x = forme === 1 ? r4(p + a) : r4(p * a), y = forme === 2 ? r4(p * b) : r4(q * b), z = forme === 3 ? r4(x * y) : r4(x + y);
return {
type: 'relations', sujet: 'probabilités totales', intro: `On donne $P(A) = ${dec(p)}$, $P_A(B) = ${dec(a)}$ et $P_{\\overline{A}}(B) = ${dec(b)}$. ${nom()} calcule $P(B)$.`, fausse: forme, v: { 'P(B)': t },
lignes: [
{ t: `$P(A \\cap B) = ${dec(p)} ${forme === 1 ? '+' : '\\times'} ${dec(a)} = ${dec(x)}$`, c: `${r4(p * a)} = ${x}` },
{ t: `$P(\\overline{A} \\cap B) = ${dec(forme === 2 ? p : q)} \\times ${dec(b)} = ${dec(y)}$`, c: `${r4(q * b)} = ${y}` },
{ t: `$P(B) = ${dec(x)} ${forme === 3 ? '\\times' : '+'} ${dec(y)} = ${dec(z)}$`, c: `P(B) = ${z}` }],
pourquoi: ['Le long d\'un chemin de l\'arbre, on **multiplie** les probabilités : $P(A \\cap B) = P(A) \\times P_A(B)$.', `Ce chemin commence par $\\overline{A}$, et non par $A$ : sa première branche porte $1 - ${dec(p)} = ${dec(q)}$.`, '$B$ se réalise par un chemin **ou** par l\'autre, jamais par les deux : on **additionne** les probabilités des deux chemins.'][forme - 1],
correction: `$P(B) = ${dec(p)} \\times ${dec(a)} + ${dec(q)} \\times ${dec(b)} = ${dec(r4(p * a))} + ${dec(r4(q * b))} = ${dec(t)}$.`,
demande: 'Combien vaut $P(B)$ ?', reponse: txt(t), cible: 'P(B)',
indice: 'Imagine $1\\,000$ personnes : combien sont dans $A$, puis dans $B$ ?', indice2: 'Dessine l\'arbre, puis compare chaque ligne du travail avec un de ses chemins.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const CONTEXTES = [
{ gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
{ gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
{ gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
];
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const arbreEffectifs = (chapitre, palier) => {
const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
const val = { N, a, b, x, x2: a - x, y, y2: b - y };
const S = (k) => (k === cache ? '?' : String(val[k]));
const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
+ box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
+ box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
if (palier === 1) {
const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
return exo({
title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
solution: `On utilise ${ou[0]} : ${ou[1]}.`
});
}
return exo({
title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1S1(tier) { return tier > 3 ? null : arbreEffectifs('1S1', tier); }
});
})();
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
const list = (t[tier] = t[tier] || []);
if (!list.includes(name)) list.push(name);
};
const RED = 'var(--fig-rouge, #dc2626)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_G2FRAC: 'Saisir une fraction irréductible, par exemple 7/12.',
_g2Pr(r, frac) {
const [n, d] = r;
if (frac) {
const g = this.gcd(n, d) || 1;
return { txt: `${n / g}/${d / g}`, tex: this.frac(n, d) };
}
return { txt: this.decText(n / d), tex: this.dec(n / d) };
},
_g2Ev(e, ch) {
if (!e.bar) return e.e;
return ch === '1S1' ? `\\overline{${e.e}}` : `\\bar{${e.e}}`;
},
_g2EvSvg(e, x, y, col) {
let s = this._figT(x, y + 5, e.e, { size: 15, weight: 700, fill: col });
if (e.bar) s += this._figL(x - 5.5, y - 9, x + 5.5, y - 9, col, 1.4);
return s;
},
_g2PrSvg(txt, x, y) {
if (txt === '?') return this._figT(x, y + 5, '?', { size: 15, weight: 700, fill: RED });
const m = txt.match(/^(\d+)\/(\d+)$/);
if (!m) return this._figT(x, y + 4.5, txt, { size: 13 });
const w = Math.max(m[1].length, m[2].length) * 7 + 4;
return this._figT(x, y - 3, m[1], { size: 12 }) + this._figL(x - w / 2, y + 1, x + w / 2, y + 1, this._FIG_INK, 1) + this._figT(x, y + 13, m[2], { size: 12 });
},
_g2Tree(lv1, lv2) {
const W = 340;
const fr = lv2.some((b) => b.some((e) => /\//.test(e.p))) || lv1.some((e) => /\//.test(e.p));
const gap = fr ? 40 : 34;
const sep = fr ? 18 : 6;
const nLeaves = lv2.reduce((s, b) => s + b.length, 0);
const H = nLeaves * gap + (lv2.length - 1) * sep + 12;
const r = (v) => Math.round(v * 10) / 10;
const x0 = 14;
const x1 = 160;
const x2 = 312;
let k = 0;
const nodes = lv2.map((b, g) => {
const ys = b.map(() => 6 + gap / 2 + gap * k++ + g * sep);
return { y: (ys[0] + ys[ys.length - 1]) / 2, ys };
});
const y0 = (nodes[0].y + nodes[nodes.length - 1].y) / 2;
const ink = this._FIG_INK;
let s = `<circle cx="${x0}" cy="${r(y0)}" r="3" fill="${ink}"/>`;
const weight = (xa, ya, xb, yb, txt) => {
const len = Math.hypot(xb - xa, yb - ya);
let nx = (yb - ya) / len;
let ny = -(xb - xa) / len;
if (yb > ya) { nx = -nx; ny = -ny; }
const off = /\//.test(txt) ? 17 : 11;
const mx = (xa + xb) / 2;
const my = (ya + yb) / 2;
return this._g2PrSvg(txt, r(mx + nx * off), r(my + ny * off));
};
lv1.forEach((e, i) => {
const n = nodes[i];
s += this._figL(x0 + 3, r(y0), x1 - 13, r(n.y), ink, 1.4);
s += weight(x0 + 3, y0, x1 - 13, n.y, e.p);
s += this._g2EvSvg(e, x1, r(n.y), ink);
lv2[i].forEach((f, j) => {
const y = n.ys[j];
s += this._figL(x1 + 12, r(n.y), x2 - 13, r(y), ink, 1.4);
s += weight(x1 + 12, n.y, x2 - 13, y, f.p);
s += this._g2EvSvg(f, x2, r(y), ink);
});
});
const nm = (e) => (e.bar ? `non ${e.e}` : e.e);
const label = `Arbre pondéré. Branches issues de la racine : ${lv1.map((e) => `${nm(e)} (${e.p})`).join(', ')}. ${lv1.map((e, i) => `Branches issues de ${nm(e)} : ${lv2[i].map((f) => `${nm(f)} (${f.p})`).join(', ')}`).join('. ')}.`;
return this._figWrap(W, H, s, label, 340);
},
_g2Pair(step = 5) {
const a = this.randInt(1, 100 / step - 1) * step;
return [a, 100 - a];
},
_g2TreeData(three, names = ['A', 'B']) {
let first;
if (three) {
let c;
do { c = [this.randInt(2, 6) * 10, this.randInt(1, 5) * 10]; c.push(100 - c[0] - c[1]); } while (c[2] < 10);
first = c.map((v, i) => ({ e: ['A', 'B', 'C'][i], bar: false, c: v }));
} else {
const [a, na] = this._g2Pair(this.randChoice([5, 10]));
first = [{ e: names[0], bar: false, c: a }, { e: names[0], bar: true, c: na }];
}
const S = three ? 'E' : names[1];
const second = first.map(() => { const [b, nb] = this._g2Pair(this.randChoice([5, 10])); return [{ e: S, bar: false, c: b }, { e: S, bar: true, c: nb }]; });
return { lv1: first, lv2: second, S };
},
_g2TreeFig(T, hide = []) {
const h = (lv, i, j) => hide.some((t) => t[0] === lv && t[1] === i && (lv === 1 || t[2] === j));
const txt = (c) => this.decText(c / 100);
return this._g2Tree(T.lv1.map((e, i) => ({ e: e.e, bar: e.bar, p: h(1, i) ? '?' : txt(e.c) })),
T.lv2.map((b, i) => b.map((f, j) => ({ e: f.e, bar: f.bar, p: h(2, i, j) ? '?' : txt(f.c) }))));
},
_g2S1lec(tier) {
const T = this._g2TreeData(false);
const kind = this.randChoice(['root', 'cond', 'cond', 'cond']);
const i = this.randInt(0, 1);
const j = this.randInt(0, 1);
const hidden = Math.random() < 0.6;
const a = T.lv1[i];
const b = T.lv2[i][j];
const t = kind === 'root' ? a : b;
if ([...T.lv1, ...T.lv2.flat()].filter((e) => e.c === t.c).length > 1) return this._g2S1lec(tier);
const lab = kind === 'root' ? `P(${this._g2Ev(a, '1S1')})` : `P_{${this._g2Ev(a, '1S1')}}(${this._g2Ev(b, '1S1')})`;
const D = (c) => this.dec(c / 100);
const hide = hidden ? [kind === 'root' ? [1, i] : [2, i, j]] : [];
const where = kind === 'root' ? 'au premier niveau' : `sur la branche qui va de $${this._g2Ev(a, '1S1')}$ à $${this._g2Ev(b, '1S1')}$`;
return this.makeExact('1S1', tier, 'Lire une probabilité sur un arbre pondéré',
'Lire et compléter un arbre pondéré',
`On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Déterminer $${lab}$.`,
this._xd(t.c / 100),
'Au premier niveau, on lit $P(A)$ et $P(\\overline{A})$ ; au second niveau, les branches issues de $A$ portent les probabilités conditionnelles $P_A(B)$ et $P_A(\\overline{B})$.',
hidden ? 'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.' : `Cherche la probabilité inscrite ${where}.`,
hidden
? `La probabilité $${lab}$ est portée par la branche marquée « ? », située ${where}. Les branches issues du même nœud ont une somme égale à $1$, donc $${lab} = 1 - ${D(100 - t.c)} = ${D(t.c)}$.`
: `La probabilité $${lab}$ est inscrite ${where} : $${lab} = ${D(t.c)}$.`,
{ instruction: this._XDEC });
},
_g2S1tot(tier) {
const frac = Math.random() < 0.4;
if (frac) {
const pool = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];
const pa = this.randChoice(pool);
const pb = this.randChoice(pool);
const pc = this.randChoice(pool);
if (pa[1] === 2 || pb === pc) return this._g2S1tot(tier);
const c = (r) => [r[1] - r[0], r[1]];
const P = (r) => this._g2Pr(r, true);
const lv1 = [{ e: 'A', bar: false, p: P(pa).txt }, { e: 'A', bar: true, p: P(c(pa)).txt }];
const lv2 = [[{ e: 'B', bar: false, p: P(pb).txt }, { e: 'B', bar: true, p: P(c(pb)).txt }], [{ e: 'B', bar: false, p: P(pc).txt }, { e: 'B', bar: true, p: P(c(pc)).txt }]];
const na = c(pa);
const n = pa[0] * pb[0] * na[1] * pc[1] + na[0] * pc[0] * pa[1] * pb[1];
const d = pa[1] * pb[1] * na[1] * pc[1];
const t1 = this.frac(pa[0] * pb[0], pa[1] * pb[1]);
const t2 = this.frac(na[0] * pc[0], na[1] * pc[1]);
return this.makeExact('1S1', tier, 'Probabilités totales lues sur un arbre',
'Appliquer la formule des probabilités totales sur un arbre pondéré',
`On considère l'arbre pondéré ci-dessous.\n${this._g2Tree(lv1, lv2)}Calculer $P(B)$.`,
this._xf(n, d),
'$A$ et $\\overline{A}$ forment une partition de l\'univers : $P(B) = P(A \\cap B) + P(\\overline{A} \\cap B)$.',
'Chaque probabilité d\'intersection est le produit des probabilités le long du chemin : $P(A \\cap B) = P(A) \\times P_A(B)$.',
`D'après la formule des probabilités totales, $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B) = ${P(pa).tex} \\times ${P(pb).tex} + ${P(na).tex} \\times ${P(pc).tex} = ${t1} + ${t2} = ${this.frac(n, d)}$.`,
{ instruction: this._G2FRAC });
}
const three = Math.random() < 0.4;
const T = this._g2TreeData(three);
const S = T.S;
const hide = Math.random() < 0.5 ? [[2, this.randInt(0, T.lv1.length - 1), 0]] : [];
const D = (c) => this.dec(c / 100);
const tot = T.lv1.reduce((s, e, i) => s + e.c * T.lv2[i][0].c, 0);
if (tot === 5000 || tot * T.lv1.length === 100 * T.lv2.reduce((s, l) => s + l[0].c, 0)) return this._g2S1tot(tier);
const ev = (e) => this._g2Ev(e, '1S1');
const pre = hide.length ? (() => { const k = hide[0][1]; return `On complète d'abord l'arbre : $P_{${ev(T.lv1[k])}}(${S}) = 1 - ${D(T.lv2[k][1].c)} = ${D(T.lv2[k][0].c)}$. `; })() : '';
const part = three ? '$A$, $B$ et $C$ forment une partition de l\'univers' : '$A$ et $\\overline{A}$ forment une partition de l\'univers';
return this.makeExact('1S1', tier, 'Probabilités totales lues sur un arbre',
'Appliquer la formule des probabilités totales sur un arbre pondéré',
`On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${S})$.`,
this._xd(tot / 10000),
`${part} : $P(${S})$ est la somme des probabilités des chemins qui mènent à $${S}$.`,
`Calcule ${T.lv1.map((e) => `$P(${ev(e)} \\cap ${S})$`).join(three ? ', ' : ' et ').replace(/, (?=[^,]*$)/, ' et ')} (produits le long des chemins), puis additionne.`,
`${pre}D'après la formule des probabilités totales, $P(${S}) = ${T.lv1.map((e) => `P(${ev(e)}) \\times P_{${ev(e)}}(${S})`).join(' + ')} = ${T.lv1.map((e, i) => `${D(e.c)} \\times ${D(T.lv2[i][0].c)}`).join(' + ')} = ${this.dec(tot / 10000)}$.`,
{ instruction: this._XDEC });
},
_g2S1bay(tier) {
const T = this._g2TreeData(false);
const [ia, jb] = this.randChoice([[0, 0], [0, 0], [1, 0], [0, 1]]);
const ev = (e) => this._g2Ev(e, '1S1');
const A = T.lv1[ia];
const Bt = ev(T.lv2[0][jb]);
const At = ev(A);
const num = A.c * T.lv2[ia][jb].c;
const den = T.lv1.reduce((s, e, i) => s + e.c * T.lv2[i][jb].c, 0);
const D = (c) => this.dec(c / 100);
const X = (v) => this.dec(v / 10000);
const hide = Math.random() < 0.4 ? [[1, 1]] : [];
const pre = hide.length ? `On complète d'abord l'arbre : $P(\\overline{A}) = 1 - ${D(T.lv1[0].c)} = ${D(T.lv1[1].c)}$. ` : '';
if (A.c === 50 || T.lv2[0][jb].c === T.lv2[1][jb].c || 2 * num === den) return this._g2S1bay(tier);
const lab = `P_{${Bt}}(${At})`;
return this.makeExact('1S1', tier, 'Inverser un conditionnement sur un arbre',
'Calculer $P_B(A)$ à partir d\'un arbre pondéré (formule de Bayes)',
`On considère l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $${lab}$.`,
this._xf(num, den),
`L'arbre donne des probabilités sachant $A$ ou $\\overline{A}$ ; pour conditionner par $${Bt}$, on utilise $${lab} = \\dfrac{P(${At} \\cap ${Bt})}{P(${Bt})}$.`,
`Calcule $P(${At} \\cap ${Bt})$ (un chemin), puis $P(${Bt})$ par la formule des probabilités totales (deux chemins).`,
`${pre}$P(${At} \\cap ${Bt}) = ${D(A.c)} \\times ${D(T.lv2[ia][jb].c)} = ${X(num)}$ et $P(${Bt}) = ${T.lv1.map((e, i) => `${D(e.c)} \\times ${D(T.lv2[i][jb].c)}`).join(' + ')} = ${X(den)}$. Donc $${lab} = \\dfrac{${X(num)}}{${X(den)}} = ${this.frac(num, den)}$.`,
{ instruction: this._G2FRAC });
}
});
reg('1S1', 1, '_g2S1lec');
reg('1S1', 2, '_g2S1tot');
reg('1S1', 4, '_g2S1bay');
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
const rep = G.atelier.rep;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const T = G.atelierFigures.T;
const arbre = G.atelierTableaux.arbre;
const ar = (x) => Math.round(x * 1e6) / 1e6, dec = (x) => nb(ar(x)), dr = (x) => rep(ar(x));
const pct = (x) => `$${nb(ar(x))}\\,\\%$`, t2 = (x) => String(ar(x)).replace('.', ',');
const DECIMAL = '\n\n*Écrire un nombre décimal, sans arrondir.*';
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const tous = (l) => new Set(l.map(ar)).size === l.length;
const net = (x) => (typeof x === 'number' ? (Math.abs(ar(x) - x) < 1e-12 ? dr(x) : String(x)) : x), val = (s) => { const t = String(s).replace(/\\,|[$\s]/g, '').replace(/\{,\}/g, '.').replace(',', '.'), f = t.match(/^(-?[\d.]+)\/([\d.]+)$/) || t.match(/\\d?frac\{(\d+)\}\{(\d+)\}/); return f ? f[1] / f[2] : Number(t); };
const uniq = (l, juste) => { const vu = new Set([juste]), j = val(juste); return l.map((f) => ({ a: f.a instanceof RegExp ? f.a : [].concat(f.a).map(net).filter((x) => !vu.has(x) && !(Math.abs(val(x) - j) < 1e-9) && vu.add(x)), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length); };
const exo = (q) => G.atelier.exo(Object.assign(q, { fautes: uniq(q.fautes, q.answer) }));
const CAS = [
{ q: 'Une usine contrôle ses pièces.', on: 'On prend une pièce au hasard.', X: 'D', Y: 'R', x: 'la pièce est défectueuse', y: 'la pièce est rejetée', gx: 'des pièces défectueuses', gn: 'des bonnes pièces', gy: 'des pièces rejetées', t: 'des pièces', vx: 'sont défectueuses', vy: 'sont rejetées', p: [2, 8], u: [80, 95], v: [1, 4], xy: 'elle soit défectueuse et rejetée', y1: 'elle soit rejetée', x1: 'elle soit défectueuse', sx: 'La pièce est défectueuse.', sy: 'La pièce est rejetée.' },
{ q: 'On étudie un test de dépistage.', on: 'On choisit au hasard une personne testée.', X: 'M', Y: 'T', x: 'la personne est malade', y: 'le test est positif', gx: 'des personnes malades', gn: 'des personnes non malades', gy: 'des personnes dont le test est positif', t: 'des personnes testées', vx: 'sont malades', vy: 'ont un test positif', p: [3, 12], u: [80, 95], v: [2, 9], xy: 'elle soit malade et ait un test positif', y1: 'elle ait un test positif', x1: 'elle soit malade', sx: 'Cette personne est malade.', sy: 'Son test est positif.' },
{ q: 'Un site de vente suit ses commandes.', on: 'On choisit une commande au hasard.', X: 'E', Y: 'R', x: 'la commande part à l\'étranger', y: 'la commande arrive en retard', gx: 'des commandes pour l\'étranger', gn: 'des commandes pour la France', gy: 'des commandes en retard', t: 'des commandes', vx: 'partent à l\'étranger', vy: 'arrivent en retard', p: [15, 40], u: [12, 30], v: [2, 9], xy: 'elle parte à l\'étranger et arrive en retard', y1: 'elle arrive en retard', x1: 'elle parte à l\'étranger', sx: 'La commande part à l\'étranger.', sy: 'La commande arrive en retard.' },
{ q: 'Une salle de cinéma étudie ses clients.', on: 'On choisit une personne au hasard dans la salle.', X: 'J', Y: 'C', x: 'la personne a moins de 18 ans', y: 'la personne a acheté du pop-corn', gx: 'des clients de moins de 18 ans', gn: 'des clients de 18 ans ou plus', gy: 'des clients qui ont acheté du pop-corn', t: 'des clients', vx: 'ont moins de 18 ans', vy: 'ont acheté du pop-corn', p: [20, 45], u: [55, 80], v: [15, 40], xy: 'elle ait moins de 18 ans et ait acheté du pop-corn', y1: 'elle ait acheté du pop-corn', x1: 'elle ait moins de 18 ans', sx: 'Cette personne a moins de 18 ans.', sy: 'Cette personne a acheté du pop-corn.' }];
const taux = ([a, b]) => (b - a > 12 ? 5 * rnd(Math.ceil(a / 5), Math.floor(b / 5)) : rnd(a, b));
const def = (c) => `${c.on} On note $${c.X}$ : « ${c.x} » et $${c.Y}$ : « ${c.y} ».`;
const arbre2 = (X, Y, p, u, v) => arbre([{ nom: X, p: t2(p), suites: [{ nom: Y, p: t2(u) }, { nom: `!${Y}`, p: t2(1 - u) }] }, { nom: `!${X}`, p: t2(1 - p), suites: [{ nom: Y, p: t2(v) }, { nom: `!${Y}`, p: t2(1 - v) }] }]);
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const lu = (s, nom) => { const i = s.indexOf(`${nom} = `); return i < 0 ? NaN : val((s.slice(i + nom.length + 3).match(/^[\d{},]+/) || ['x'])[0]); };
const lireArbre = (q) => {
const prob = (t) => [...t.matchAll(/(non [A-Z]|[A-Z]) \(([\d,/?]+)\)/g)].map((m) => [m[1], m[2] === '?' ? null : val(m[2])]), comble = (l) => l.map(([n, p]) => [n, p === null ? ar(1 - l.reduce((t, x) => t + (x[1] || 0), 0)) : p]);
const niv = lab(q).split('Branches issues de ').slice(1).map((t) => [t.match(/^(la racine|non [A-Z]|[A-Z])/)[1], prob(t)]);
return { brut: niv.flatMap(([, l]) => l.map((x) => x[1])).filter((x) => x !== null), r: comble(niv[0][1]), s: Object.fromEntries(niv.slice(1).map(([n, l]) => [n, Object.fromEntries(comble(l))])) };
};
const nomEv = (s) => (/overline/.test(s) ? `non ${s.match(/[A-Z]/)[0]}` : s.match(/[A-Z]/)[0]);
const parValeur = (q, l, reste) => {
if (!q.options || !q.options.length) return l.filter((f) => f.a >= 0 && Number.isFinite(f.a)).map((f) => ({ a: dr(f.a), m: f.m })).concat(reste ? [{ a: /./, m: reste }] : []);
return q.options.map((t) => { const x = val(t.replace(/\$/g, '').split(/=|\\approx/).pop()), f = l.find((k) => Math.abs(k.a - x) < 0.0051 && (Math.abs(k.a - x) < 1e-6 || /approx/.test(t))); return { a: t, m: f ? f.m : reste }; }).filter((f) => f.m);
};
const HAUT = 'Vérifie ta réponse sur l\'arbre : refais les produits le long des chemins, avec les nombres de l\'énoncé.';
const NOEUD = 'Ajoute ta réponse à la probabilité de l\'autre branche du même nœud : la somme doit valoir exactement $1$.';
const totales = (p, u, v) => [
{ a: u + v, m: 'Tu as ajouté deux probabilités conditionnelles. Elles ne portent pas sur le même groupe : multiplie d\'abord chacune par la probabilité de son groupe.' },
{ a: p * u, m: 'C\'est la probabilité d\'un seul chemin, celui qui passe par $A$. $B$ peut aussi se réaliser autrement.' },
{ a: (1 - p) * v, m: 'C\'est la probabilité d\'un seul chemin, celui qui passe par $\\overline{A}$. $B$ peut aussi se réaliser autrement.' },
{ a: (u + v) / 2, m: 'Tu as fait la moyenne des deux probabilités conditionnelles. Les deux groupes n\'ont pas la même probabilité : il faut en tenir compte.' },
{ a: p * v + (1 - p) * u, m: 'Tu as échangé les deux branches : vérifie de quel nœud part chaque probabilité conditionnelle.' },
{ a: p * (u + v), m: 'Tu as multiplié les deux branches par $P(A)$. La seconde part de $\\overline{A}$, dont la probabilité est différente.' },
{ a: 1 - p * u - (1 - p) * v, m: 'C\'est la probabilité de l\'événement contraire. Vérifie la fin de chaque chemin.' },
{ a: u * v, m: 'Tu as multiplié les deux probabilités conditionnelles. Elles sont sur deux chemins différents : on multiplie le long d\'un même chemin.' },
{ a: p + u + (1 - p) * v, m: 'Tu as additionné $P(A)$ et $P_A(B)$. Le long d\'un chemin de l\'arbre, on multiplie.' },
{ a: p * u * (1 - p) * v, m: 'Tu as multiplié les probabilités des deux chemins. $B$ se réalise par l\'un ou par l\'autre : quelle opération faut-il ?' }];
const inverses = (q, p, u, v, x) => [
{ a: x(u), m: 'C\'est la probabilité dans l\'autre sens, écrite sur une seconde branche. L\'indice de la question donne l\'événement déjà connu.' },
{ a: x(p * u), m: 'C\'est la probabilité que les deux événements se réalisent. Il reste à diviser par celle de l\'événement connu.' },
{ a: x(p * u + (1 - p) * v), m: 'C\'est la probabilité de l\'événement déjà connu. Il reste une étape : quelle part de ce total vient du chemin voulu ?' },
{ a: x((1 - p) * v / (p * u + (1 - p) * v)), m: 'Le dénominateur est le bon, mais tu as pris l\'autre chemin au numérateur.' },
{ a: x(p), m: 'C\'est la probabilité de départ. L\'événement déjà connu apporte une information : il faut l\'utiliser.' },
{ a: x(u / (u + v)), m: 'Tu as utilisé seulement les secondes branches. Chaque chemin est un produit : il commence par la première branche.' },
{ a: x(p * u / ((1 - p) * v)), m: 'Tu as divisé un chemin par l\'autre. Au dénominateur, il faut le total des deux chemins.' }];
const relire = (q, o) => {
const s = q.statement, txt = sansFig(q), F = (a, b) => (b > 0 && a >= 0 ? [o.fraction(a, b)] : []), garde = (l) => l.filter((f) => f.a instanceof RegExp || [].concat(f.a).length);
const [p, u, v] = ['P(A)', 'P_A(B)', 'P_{\\overline{A}}(B)'].map((n) => lu(s, n));
switch (q.title) {
case 'Compléter un arbre pondéré': {
const l = [p, u, v].filter((x) => x >= 0), der = l[l.length - 1];
return parValeur(q, [{ a: der, m: 'Tu as recopié une probabilité de l\'énoncé. Celle que l\'on cherche est sur l\'autre branche du même nœud.' }, ...l.slice(0, -1).flatMap((x) => [{ a: x, m: 'Cette probabilité est donnée pour un autre nœud. Repère d\'où part la branche cherchée.' }, { a: 1 - x, m: 'Tu as complété à $1$ avec une branche d\'un autre nœud. Repère d\'où part la branche cherchée.' }])], NOEUD);
}
case 'Lire une probabilité sur un arbre pondéré': {
const A = lireArbre(q), cache = lab(q).includes('?');
return [{ a: A.brut.map(dr), m: cache ? 'Cette probabilité est écrite sur une branche de l\'arbre. Celle que l\'on cherche est marquée « ? » : regarde les branches du même nœud.' : 'Cette probabilité est sur une autre branche. L\'indice dit de quel nœud part la branche ; les parenthèses disent où elle arrive.' },
{ a: A.brut.map((x) => dr(1 - x)), m: 'Tu as complété à $1$ avec une branche d\'un autre nœud. L\'indice dit de quel nœud part la branche cherchée.' },
{ a: /./, m: cache ? NOEUD : 'Ici, aucun calcul : la réponse est écrite sur une branche. Cherche d\'où elle part et où elle arrive.' }];
}
case 'Probabilité d\'une intersection':
return parValeur(q, [{ a: p + u, m: 'Tu as additionné. Le long d\'un chemin de l\'arbre, on multiplie les probabilités.' }, { a: u, m: 'Tu as recopié $P_A(B)$, qui suppose que $A$ est déjà réalisé. Ici, rien n\'est réalisé d\'avance.' }, { a: p, m: 'Tu as recopié $P(A)$. Il faut aussi que $B$ se réalise.' },
{ a: (1 - p) * u, m: 'Tu es parti de $\\overline{A}$. Le chemin cherché commence par la branche $A$.' }, { a: Math.abs(p - u), m: 'Tu as soustrait les deux nombres. Le long d\'un chemin de l\'arbre, on multiplie les probabilités.' }, { a: u / p, m: 'Tu as divisé. On divise pour trouver $P_A(B)$ ; ici, cette probabilité est déjà connue.' }, { a: p * (1 - u), m: 'C\'est la probabilité de $A \\cap \\overline{B}$. Vérifie la dernière branche du chemin.' }],
'Une intersection est un chemin de l\'arbre : sa probabilité est plus petite que celle de sa première branche. Est-ce le cas de ta réponse ?');
case 'Calcul d\'une probabilité conditionnelle': {
const i = lu(s, 'P(A \\cap B)');
return parValeur(q, [{ a: p * i, m: 'Tu as multiplié. $P(A \\cap B)$ est déjà le produit : pour retrouver l\'un des facteurs, on divise.' }, { a: p - i, m: 'Tu as soustrait. C\'est la probabilité de $A \\cap \\overline{B}$, et non celle de $B$ sachant $A$.' }, { a: i, m: 'Tu as recopié $P(A \\cap B)$. Il faut encore se placer parmi les issues de $A$.' }, { a: p / i, m: 'Tu as divisé dans le mauvais sens. Une probabilité ne dépasse jamais $1$.' }, { a: 1 - i / p, m: 'C\'est la probabilité de $\\overline{B}$ sachant $A$. Relis l\'événement entre parenthèses.' }, { a: p + i, m: 'Tu as additionné les deux nombres. Relis la formule de $P_A(B)$ : quelle opération contient-elle ?' }],
'Vérifie : ta réponse, multipliée par $P(A)$, doit redonner $P(A \\cap B)$.');
}
case 'Compléter un arbre d\'effectifs': {
const n = [...lab(q).matchAll(/: (\d+|\?)/g)].slice(1).map((m) => (m[1] === '?' ? null : +m[1])), t = 1000, [x, y, a, b, c, d] = n, i = n.indexOf(null), [mere, soeur] = [[t, y], [t, x], [x, b], [x, a], [y, d], [y, c]][i];
return garde([{ a: i > 1 ? [String(t - soeur)] : [], m: 'Tu es parti de l\'effectif total. La case cherchée est issue d\'une autre case, placée juste au-dessus : c\'est elle qui se partage en deux.' },
{ a: String(mere + soeur), m: 'Tu as additionné la case du haut et sa voisine. La case du haut contient déjà les deux cases placées en dessous.' },
{ a: n.filter((k) => k !== null).map(String), m: 'Cet effectif est déjà écrit ailleurs dans l\'arbre. Repère la case du dessus et la case voisine de « ? », puis complète.' }]);
}
case 'Probabilité conditionnelle sur un arbre d\'effectifs': {
const [x, , a, b, c, d] = [...lab(q).matchAll(/: (\d+)/g)].map((m) => +m[1]).slice(1);
return [
{ a: F(a, x), m: 'Tu es resté sur une seule branche de l\'arbre. Relis dans quelle catégorie on choisit : elle apparaît à deux endroits en bas de l\'arbre.' },
{ a: F(a, 1000), m: 'Tu as divisé par l\'effectif total. Ici, on choisit seulement dans une catégorie : c\'est son effectif qui va au dénominateur.' },
{ a: F(c, a + c), m: 'Le dénominateur est le bon, mais tu as pris l\'autre case de cette catégorie. Relis la fin de la question.' },
{ a: [...F(a, c), ...F(c, a)], m: 'Tu as divisé une case par l\'autre. Au dénominateur, il faut le total de la catégorie dans laquelle on choisit.' },
{ a: F(a + c, 1000), m: 'C\'est la probabilité de tomber dans cette catégorie. On y est déjà : quelle part de ses membres convient ?' },
{ a: F(b, b + d), m: 'Tu as pris l\'autre catégorie du bas de l\'arbre. Relis dans laquelle on choisit.' }];
}
case 'Formule des probabilités totales': case 'Corriger l\'erreur : probabilités totales':
return parValeur(q, totales(p, u, v), HAUT);
case 'Trouver l\'erreur : probabilités totales':
return [{ a: /./, m: 'Refais chaque ligne avec les nombres de l\'énoncé : quel groupe concerne-t-elle, et quelle opération faut-il ?' }];
case 'Probabilités totales lues sur un arbre': {
const A = lireArbre(q), y = q.statement.split('Calculer').pop().match(/P\(([A-Z])\)/)[1], ch = A.r.map(([x, w]) => [w, A.s[x][y]]), t = ch.reduce((k, [w, z]) => k + w * z, 0), S = ch.reduce((k, [, z]) => k + z, 0);
return [...ch.map(([w, z]) => ({ a: w * z, m: 'C\'est la probabilité d\'un seul chemin. L\'événement se réalise aussi par un autre départ : cherche tous les chemins qui y mènent.' })),
...(ch.length > 2 ? [0, 1, 2].map((i) => ({ a: t - ch[i][0] * ch[i][1], m: 'Il manque un chemin dans ta somme. Compte les branches du premier niveau.' })) : []),
{ a: S, m: 'Tu as additionné les secondes branches. Multiplie d\'abord chacune par la première branche de son chemin.' }, { a: S / ch.length, m: 'Tu as fait la moyenne des secondes branches. Les groupes n\'ont pas tous la même probabilité : il faut en tenir compte.' }, { a: 1 - t, m: 'C\'est la probabilité de l\'événement contraire. Vérifie la fin de chaque chemin.' }];
}
case 'Probabilités totales avec trois événements': {
const N = [...s.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), w = [N[0], N[1], 100 - N[0] - N[1]], d = N.slice(2), t = w.reduce((k, x, i) => k + x * d[i], 0) / 1e4, S = d.reduce((k, x) => k + x, 0) / 100;
return parValeur(q, [{ a: S, m: 'Tu as ajouté les trois taux de défaut. Multiplie d\'abord chacun par la part de production de sa machine.' }, { a: S / 3, m: 'Tu as fait la moyenne des trois taux. Les machines ne produisent pas toutes autant de pièces : il faut en tenir compte.' },
{ a: t - w[2] * d[2] / 1e4, m: 'Tu as oublié la machine 3. Quelle part de la production assure-t-elle ?' }, { a: 100 * t, m: 'C\'est un pourcentage. On demande une probabilité, comprise entre $0$ et $1$.' }, { a: 1 - t, m: 'C\'est la probabilité qu\'une pièce n\'ait pas de défaut. Relis l\'événement $D$.' }, ...w.map((x, i) => ({ a: x * d[i] / 1e4, m: 'C\'est la part d\'une seule machine. Une pièce défectueuse peut venir de n\'importe laquelle des trois.' }))],
'Le résultat doit être compris entre le plus petit et le plus grand des trois taux de défaut. Refais les trois produits, puis leur somme.');
}
case 'Retrouver une probabilité conditionnelle': {
const t = lu(s, 'P(B)');
return parValeur(q, [{ a: t - p * u, m: 'C\'est la probabilité du chemin qui passe par $\\overline{A}$. Il reste à trouver sa seconde branche.' }, { a: t - u, m: 'Tu as soustrait $P_A(B)$ sans la multiplier. On retire à $P(B)$ la probabilité de tout le chemin qui passe par $A$.' }, { a: (t - p * u) / p, m: 'Tu as divisé par $P(A)$. Le chemin cherché commence par $\\overline{A}$.' }, { a: 1 - u, m: 'C\'est $P_A(\\overline{B})$. On cherche une branche qui part de $\\overline{A}$, et non de $A$.' }, { a: 1 - (t - p * u) / (1 - p), m: 'C\'est la probabilité de $\\overline{B}$ sachant $\\overline{A}$. Relis l\'événement entre parenthèses.' }, { a: p * u, m: 'C\'est $P(A \\cap B)$, le premier chemin. Compare-le avec $P(B)$ pour trouver l\'autre chemin.' }],
'Remplace dans l\'égalité des probabilités totales : ta réponse, multipliée par $P(\\overline{A})$, doit donner ce qui manque pour atteindre $P(B)$.');
}
case 'Indépendance de deux événements': return [
{ a: /^Oui, car P\(A \\times|^Oui, car P\(A\) \\times/, m: 'Le produit est bien calculé, mais compare-le avec $P(A \\cap B)$ donné dans l\'énoncé : les deux nombres sont-ils égaux ?' },
{ a: /^Non, car P\(A\) \\times/, m: 'Le produit est bien calculé, mais compare-le de nouveau avec $P(A \\cap B)$ donné dans l\'énoncé.' },
{ a: /^Non, car P\(A \\cap B\) \\neq 0/, m: 'Une intersection de probabilité non nulle montre seulement que $A$ et $B$ peuvent se réaliser ensemble. L\'indépendance se teste avec un produit.' },
{ a: /^Oui, car P\(A \\cap B\) \\neq 0/, m: 'Pouvoir se réaliser ensemble ne suffit pas. L\'indépendance se teste en comparant $P(A \\cap B)$ avec un produit.' },
{ a: /conclure/, m: 'Les trois nombres de l\'énoncé suffisent : l\'indépendance ne fait intervenir que $P(A)$, $P(B)$ et $P(A \\cap B)$.' }];
case 'Réunion de deux événements indépendants': {
const b = lu(s, 'P(B)');
return parValeur(q, [{ a: p * b, m: 'C\'est $P(A \\cap B)$. Pour la réunion, un seul des deux événements suffit : la probabilité est plus grande.' }, { a: p + b, m: 'Tu as additionné $P(A)$ et $P(B)$ : l\'intersection est alors comptée deux fois.' }, { a: p + b - 1, m: 'Tu as retiré $1$. Il faut retirer ce qui est compté deux fois : la probabilité de l\'intersection.' }, { a: p + b - 2 * p * b, m: 'C\'est la probabilité qu\'un seul des deux se réalise. La réunion comprend aussi le cas où les deux se réalisent.' }, { a: 1 - p * b, m: 'C\'est la probabilité que $A$ et $B$ ne se réalisent pas tous les deux. La réunion est autre chose : au moins un se réalise.' }, { a: (1 - p) * (1 - b), m: 'C\'est la probabilité que ni $A$ ni $B$ ne se réalise. Il reste à passer au contraire.' }],
'Une réunion est au moins aussi probable que chacun des deux événements. Calcule d\'abord l\'intersection, avec l\'indépendance.');
}
case 'Répétition d\'épreuves de Bernoulli': {
const n = +txt.match(/répète \$(\d)\$/)[1], w = val(txt.match(/succès est \$([\d{},]+)\$/)[1]), z = 1 - w, k = +(txt.match(/obtenir (?:exactement )?(\d) succès/) || [0, 0])[1], X = /exactement/.test(txt);
if (/au moins/.test(txt)) return parValeur(q, [{ a: z ** n, m: 'C\'est la probabilité de n\'obtenir aucun succès. Il reste à passer à l\'événement contraire.' }, { a: n * w, m: 'Tu as multiplié la probabilité de succès par le nombre d\'essais. Avec assez d\'essais, on dépasserait $1$ : ce n\'est pas possible.' }, { a: 1 - w ** n, m: 'Tu as pris le contraire de « que des succès ». Le contraire de « au moins un succès » est différent.' }, { a: w ** n, m: 'C\'est la probabilité de n\'obtenir que des succès. « Au moins un » comprend beaucoup d\'autres cas.' }, { a: n * w * z ** (n - 1), m: 'C\'est la probabilité d\'exactement un succès. « Au moins un » en permet davantage.' }]);
if (X) return parValeur(q, [{ a: w ** k * z ** (n - k), m: 'C\'est la probabilité d\'un seul chemin. Dans quel ordre les succès et les échecs peuvent-ils arriver ?' }, { a: w ** k, m: 'Tu as oublié les échecs. Un chemin complet a autant de branches que d\'essais.' }, { a: k * w, m: 'Tu as additionné des probabilités de succès. Le long d\'un chemin, on multiplie, et les échecs comptent aussi.' }, { a: z ** k * w ** (n - k) * [0, n, n === 4 ? 6 : 3, 4][k], m: 'Tu as échangé les succès et les échecs. Vérifie combien il faut de chacun.' }], 'Écris un chemin qui convient, multiplie ses branches, puis compte tous les chemins du même genre.');
return parValeur(q, [{ a: n * w, m: 'Tu as multiplié la probabilité par le nombre d\'essais. Il faut un succès **et** un autre **et**… : on multiplie les branches du chemin.' }, { a: 1 - w ** n, m: 'C\'est la probabilité d\'avoir au moins un échec. Relis l\'événement demandé.' }, { a: z ** n, m: 'C\'est la probabilité de n\'obtenir que des échecs. Relis l\'événement demandé.' }, { a: w, m: 'C\'est la probabilité d\'un succès en un seul essai. Ici, chaque essai doit être un succès.' }]);
}
case 'Inverser un conditionnement sur un arbre': {
const A = lireArbre(q), m = q.statement.split('Calculer').pop().match(/P_\{(.*)\}\((.*?)\)\$/), y = nomEv(m[1]), x = nomEv(m[2]), z = Object.keys(A.s).find((k) => k !== x), w = Object.fromEntries(A.r)[x];
return inverses(q, w, A.s[x][y], A.s[z][y], (k) => k).map((f) => ({ a: f.a, m: f.m }));
}
case 'Inversion du conditionnement (Bayes)':
return parValeur(q, inverses(q, p, u, v, (k) => Math.round(100 * k) / 100), 'Reprends dans l\'ordre : le chemin qui passe par $A$, puis le total des deux chemins vers $B$, puis le quotient.');
case 'Probabilité conditionnelle et tableau d\'effectifs': {
const [N, a, b, c, d] = o.nombres(txt).slice(0, 5), [n, D, g] = /P_\{/.test(txt) ? [b, b + d, a + b] : /P_A/.test(txt) ? [a, a + b, a + c] : [a, a + c, a + b];
const l = [{ a: n / N, m: 'Tu as divisé par la population entière. Le groupe déjà connu, écrit en indice, donne le dénominateur.' }, { a: n / g, m: 'Tu as divisé par l\'effectif de l\'autre événement. Celui qui est écrit en indice donne le dénominateur.' }, { a: (D - n) / D, m: 'Le dénominateur est le bon, mais tu as compté les autres personnes de ce groupe.' }, { a: D / N, m: 'C\'est la probabilité du groupe écrit en indice. On y est déjà : quelle part de ses membres convient ?' }, { a: n / (D - n), m: 'Tu as divisé un effectif par l\'autre. Au dénominateur, il faut le total du groupe écrit en indice.' }, { a: n / (N - D), m: 'Le numérateur est le bon, mais tu as divisé par l\'effectif du contraire de l\'événement écrit en indice.' }];
return q.options && q.options.length ? parValeur(q, l, 'Fais un tableau croisé avec ces quatre effectifs. Le total de la ligne ou de la colonne écrite en indice va au dénominateur.') : l.filter((f) => f.a >= 0 && f.a <= 1);
}
case 'Probabilité conditionnelle inverse': return [
{ a: /048/, m: 'Tu as multiplié les deux nombres. $P(A \\cap B)$ est déjà un produit : pour retrouver l\'un des facteurs, on divise.' },
{ a: /28/, m: 'Tu as soustrait : c\'est la probabilité de $\\overline{A} \\cap B$. Relis la formule de $P_B(A)$.' }, { a: /52/, m: 'Tu as additionné les deux nombres. Relis la formule de $P_B(A)$ : quelle opération contient-elle ?' }];
case 'Test d\'indépendance de deux événements': return [
{ a: /^Non, car P\(A \\cap B\)/, m: '$0{,}7$ est la probabilité de la réunion. Calcule d\'abord celle de l\'intersection avec la formule de $P(A \\cup B)$.' },
{ a: /neq 1/, m: 'La somme $P(A) + P(B)$ ne dit rien sur l\'indépendance. C\'est un produit qu\'il faut comparer.' }, { a: /^Oui, car P\(A \\cup/, m: 'Cette égalité est fausse ici : $0{,}4 + 0{,}5$ ne vaut pas $0{,}7$. Elle concernerait des événements incompatibles.' }];
case 'Diagnostic médical et formule de Bayes': return [
{ a: /99/, m: 'C\'est la probabilité d\'un test positif chez un malade. On demande l\'autre sens : être malade quand le test est positif.' },
{ a: /^Environ 1\\/, m: 'C\'est la part de malades avant le test. Le résultat positif apporte une information : cette part change.' }, { a: /50/, m: 'Être malade ou non, ce n\'est pas une chance sur deux. Compte les malades positifs, puis tous les positifs.' }];
case 'Cardinal et produit cartésien : deux dés': return [
{ a: /= 15/, m: 'Tu as compté chaque paire une seule fois. Dans $\\Omega$, les couples $(1 ; 2)$ et $(2 ; 1)$ sont deux issues différentes.' },
{ a: /= 6 et/, m: 'Tu as compté les couples dont les deux résultats sont égaux. C\'est l\'événement contraire.' }, { a: /= 25/, m: 'Le premier dé garde ses six valeurs. C\'est seulement le second qui doit éviter une valeur.' }];
case 'Incompatibles ou indépendants ?': return [
{ a: /toujours/, m: 'Si $A$ se réalise, $B$ ne peut plus se réaliser : c\'est une information sur $B$. Compare $P(A \\cap B)$ et $P(A) \\times P(B)$.' },
{ a: /le 1/, m: 'La somme $P(A) + P(B)$ ne dit rien sur l\'indépendance. Compare $P(A \\cap B)$ et un produit.' }, { a: /conclure/, m: 'On connaît $P(A)$, $P(B)$ et $P(A \\cap B)$, car l\'intersection est vide : c\'est assez pour tester l\'indépendance.' }];
}
return [];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1S1(q, o) { return uniq(relire(q, o), q.answer); },
familles_1S1() {
return {
1: [
() => {
const c = pick(CAS), k = pick(['c', 'c2', 'i', 'e', 'y']), p = taux(c.p), u = taux(c.u), v = taux(c.v);
const et = Math.max(1, Math.round(p * u / 100)), y = Math.max(et + 1, Math.round((p * u + (100 - p) * v) / 100)), i = Math.round(100 * et / y);
const n = { c: u, c2: u, i, e: et, y }[k], E = (s) => `$${s} = ${dec(n / 100)}$`, { X, Y } = c;
const N = { c: E(`P_${X}(${Y})`), i: E(`P_${Y}(${X})`), e: E(`P(${X} \\cap ${Y})`), y: E(`P(${Y})`) };
const M = { c: `Cette égalité parle d'une part ${c.gx} seulement. Dans la phrase, sur quel groupe porte le pourcentage ?`, i: `Cette égalité parle d'une part ${c.gy} seulement. Dans la phrase, sur quel groupe porte le pourcentage ?`, e: `Cette égalité parle d'une part de l'ensemble de départ, avec les deux événements à la fois. Relis le groupe dont parle la phrase, puis ce qu'elle en dit.`, y: `Cette égalité ne parle pas du tout de $${X}$. Relis la phrase : que devient cette information ?` };
const phrase = { c: `${pct(n)} ${c.gx} ${c.vy}.`, c2: `Parmi les ${c.gx.slice(4)}, ${pct(n)} ${c.vy}.`, i: `${pct(n)} ${c.gy} ${c.vx}.`, e: `${pct(n)} ${c.t} ${c.vx} et ${c.vy}.`, y: `${pct(n)} ${c.t} ${c.vy}.` }[k], b = k === 'c2' ? 'c' : k;
const quoi = { c: `La phrase parle seulement ${c.gx} : $${X}$ est connu, il s'écrit en indice.`, i: `La phrase parle seulement ${c.gy} : $${Y}$ est connu, il s'écrit en indice.`, e: `La phrase parle de l'ensemble ${c.t}, et les deux événements se réalisent : c'est une intersection.`, y: `La phrase parle de l'ensemble ${c.t}, sans rien dire de $${X}$ : aucun indice, un seul événement.` }[b];
if (k === 'y') M.e = `Cette égalité fait intervenir $${X}$. La phrase en parle-t-elle ?`;
return qcm({
title: 'Traduire un pourcentage en probabilité', skill: 'Passer de la langue courante aux notations des probabilités',
statement: `${c.q} ${def(c)}\n\nVoici une information : **« ${phrase} »**\n\nQuelle égalité la traduit ?`, bon: N[b], faux: ['i', 'c', 'e', 'y'].filter((x) => x !== b).map((x) => [N[x], M[x]]),
hint1: 'De quel groupe prend-on un pourcentage : de tout l\'ensemble, ou seulement d\'une partie ?', hint2: 'Si le pourcentage porte sur une partie, l\'événement qui décrit cette partie s\'écrit en indice.',
solution: `${quoi}\n\nLa bonne égalité est ${N[b]}.`
});
},
() => {
const c = pick([
['Un trajet se fait avec deux bus. On suppose que leurs horaires sont indépendants.', 'le premier bus est à l\'heure', 'le second bus est à l\'heure'],
['Une alarme a deux capteurs, qui fonctionnent indépendamment l\'un de l\'autre.', 'le premier capteur se déclenche', 'le second capteur se déclenche'],
['Dans un jeu vidéo, on ouvre deux coffres. Leurs contenus sont indépendants.', 'le premier coffre contient une clé', 'le second coffre contient une clé'],
['On sème une graine de tomate et une graine de basilic. On suppose que leurs germinations sont indépendantes.', 'la graine de tomate germe', 'la graine de basilic germe']]);
const i = rnd(0, 1), j = rnd(0, 1), [a, b] = cherche(() => [rnd(2, 9) / 10, rnd(2, 9) / 10], ([x, y]) => x !== y && ar(x + y) !== 1 && x !== 0.5 && y !== 0.5);
const L = [a, 1 - a], K = [b, 1 - b], x = L[i], y = K[j], cel = (r, s) => (r === i && s === j ? '$?$' : '…'), ev = `$${i ? '\\overline{A}' : 'A'} \\cap ${j ? '\\overline{B}' : 'B'}$`;
return exo({
title: 'Une case du tableau de deux épreuves', skill: 'Représenter deux épreuves indépendantes par un tableau',
statement: `${c[0]} On note $A$ : « ${c[1]} » et $B$ : « ${c[2]} ».${tableau([['', '$B$', '$\\overline{B}$', 'Total'], ['$A$', cel(0, 0), cel(0, 1), `$${dec(a)}$`], ['$\\overline{A}$', cel(1, 0), cel(1, 1), `$${dec(1 - a)}$`], ['Total', `$${dec(b)}$`, `$${dec(1 - b)}$`, '$1$']])}Quelle probabilité remplace le point d'interrogation ?${DECIMAL}`,
answer: dr(x * y), hint1: 'Cette case est à la rencontre d\'une ligne et d\'une colonne. Quel événement représente-t-elle ?', hint2: `C'est ${ev}. Comme les épreuves sont indépendantes, on utilise le total de la ligne et celui de la colonne.`,
solution: `La case correspond à l'événement ${ev}.\n\nLes épreuves sont indépendantes : on multiplie le total de la ligne par celui de la colonne.\n\n$${dec(x)} \\times ${dec(y)} = ${dec(x * y)}$`,
fautes: [{ a: dr(x + y), m: 'Tu as additionné les deux totaux. Pour que deux événements indépendants se réalisent ensemble, on multiplie leurs probabilités.' }, { a: [dr(x), dr(y)], m: 'Tu as recopié un total. La case ne contient qu\'une partie de sa ligne et qu\'une partie de sa colonne.' }, { a: dr(x / 2), m: 'Tu as partagé le total de la ligne en deux parts égales. Les deux colonnes n\'ont pas la même probabilité.' }, { a: dr(y / 2), m: 'Tu as partagé le total de la colonne en deux parts égales. Les deux lignes n\'ont pas la même probabilité.' }, { a: [dr((1 - x) * y), dr(x * (1 - y)), dr((1 - x) * (1 - y))], m: 'C\'est la valeur d\'une autre case. Suis la ligne, puis la colonne du point d\'interrogation jusqu\'aux totaux.' }, { a: dr(Math.abs(x - y)), m: 'Tu as soustrait les deux totaux. Pour que deux événements indépendants se réalisent ensemble, on multiplie leurs probabilités.' }]
});
},
() => {
const K = pick([
{ q: 'Un cinéma étudie ses clients.', t: 'des clients', vy: 'achètent du pop-corn', X: 'le client a moins de 18 ans', Y: 'le client achète du pop-corn', g: 'clients de moins de 18 ans', gens: 'clients', r: [20, 50] },
{ q: 'Un opticien étudie ses clients.', t: 'des clients', vy: 'choisissent des lunettes rondes', X: 'le client a moins de 30 ans', Y: 'le client choisit des lunettes rondes', g: 'clients de moins de 30 ans', gens: 'clients', r: [20, 45] },
{ q: 'Un club de sport étudie ses adhérents.', t: 'des adhérents', vy: 'viennent à vélo', X: 'l\'adhérent joue au tennis', Y: 'l\'adhérent vient à vélo', g: 'joueurs de tennis', gens: 'adhérents', r: [20, 50] },
{ q: 'Une bibliothèque étudie ses prêts.', t: 'des livres empruntés', vy: 'sont rendus en retard', X: 'le livre est une bande dessinée', Y: 'le livre est rendu en retard', g: 'bandes dessinées empruntées', gens: 'livres', r: [10, 30] }]);
const e = rnd(-1, 1), [y, n, z] = cherche(() => { const A = 5 * rnd(K.r[0] / 5, K.r[1] / 5); return [A, 20 * rnd(2, 8), A + e * 5 * rnd(2, 4)]; }, ([A, , B]) => B >= 5 && B <= 75 && A !== B * (e ? 1 : 2)), k = n * z / 100;
const un = /adh/.test(K.X) ? 'un adhérent' : /livre/.test(K.X) ? 'un livre emprunté' : 'un client';
const R = { 0: 'Oui : les deux probabilités sont égales.', 1: 'Non : $Y$ est plus probable quand $X$ est réalisé.', '-1': 'Non : $Y$ est moins probable quand $X$ est réalisé.' };
const M = { 0: `Compare deux nombres de même nature : la part de $Y$ dans tout l'ensemble, et la part de $Y$ parmi les ${n} ${K.g}.`, 1: `Calcule la part de $Y$ parmi les ${n} ${K.g}. Est-elle plus grande que dans tout l'ensemble ?`, '-1': `Calcule la part de $Y$ parmi les ${n} ${K.g}. Est-elle plus petite que dans tout l'ensemble ?` };
return qcm({
title: 'L\'information change-t-elle la probabilité ?', skill: 'Reconnaître l\'indépendance de deux événements',
statement: `${K.q} ${maj(pct(y).replace(/^\$/, '$'))} ${K.t} ${K.vy}. Parmi les $${n}$ ${K.g}, il y en a $${k}$.\n\nOn choisit ${un} au hasard. On note $X$ : « ${K.X} » et $Y$ : « ${K.Y} ».\n\n$X$ et $Y$ sont-ils indépendants ?`,
bon: R[e], faux: [...[0, 1, -1].filter((x) => x !== e).map((x) => [R[x], M[x]]), [`On ne peut pas savoir sans le nombre total ${/^[aeiou]/.test(K.gens) ? 'd\'' : 'de '}${K.gens}.`, `Ce nombre total ne sert pas ici : on connaît déjà $P(Y)$. Il reste à calculer $P_X(Y)$.`]],
hint1: 'Calcule $P_X(Y)$, puis compare avec $P(Y)$.', hint2: `$P_X(Y) = \\dfrac{${k}}{${n}}$ et $P(Y) = ${dec(y / 100)}$.`,
solution: `Dans tout l'ensemble, $P(Y) = ${dec(y / 100)}$.\n\nParmi les ${K.g} :\n\n$$P_X(Y) = \\dfrac{${k}}{${n}} = ${dec(z / 100)}$$\n\n${e ? `Ces nombres sont différents : $X$ et $Y$ ne sont pas indépendants. $Y$ est ${e > 0 ? 'plus' : 'moins'} probable quand $X$ est réalisé.` : 'Ces nombres sont égaux : $X$ et $Y$ sont indépendants.'}`
});
},
() => {
const [suj, S, n1] = pick([['Un archer tire # flèches', 'flèche dans la cible', 'flèches dans la cible'], ['On lance # fois une pièce truquée', 'pile', 'piles'], ['Une joueuse tente # lancers francs', 'panier', 'paniers'], ['Un élève répond au hasard à # questions', 'bonne réponse', 'bonnes réponses']]);
const [n, k, sens] = pick([[4, 2, 'exactement'], [4, 2, 'exactement'], [4, 3, 'exactement'], [3, 1, 'au moins'], [4, 1, 'au moins'], [4, 2, 'au moins'], [4, 3, 'au moins'], [3, 2, 'au plus'], [4, 1, 'au plus'], [4, 2, 'au plus'], [4, 3, 'au plus']]);
const ok = (s) => (sens === 'exactement' ? s === k : sens === 'au moins' ? s >= k : s <= k), L = Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, j) => (i >> (n - 1 - j)) % 2)), B = L.filter((l) => ok(l.reduce((x, y) => x + y, 0)));
const N = B.length, C1 = L.filter((l) => l.reduce((x, y) => x + y, 0) === k).length, eq = sens === 'exactement', lettres = (l) => `$${l.map((x) => (x ? 'S' : '\\overline{S}')).join('')}$`, det = [...Array(n + 1).keys()].filter(ok).map((s) => [s, L.filter((l) => l.reduce((x, y) => x + y, 0) === s).length]);
return exo({
title: 'Compter les chemins qui conviennent', skill: 'Dénombrer les chemins d\'un arbre d\'épreuves répétées',
statement: `${suj.replace('#', `$${n}$`)}. On représente ces $${n}$ épreuves par un arbre, où chaque nœud a deux branches : succès ou échec.\n\nCombien de chemins complets correspondent à l'événement « obtenir **${sens} $${k}$ ${k > 1 ? n1 : S}** » ?`, answer: String(N),
hint1: `Écris les chemins comme des mots de $${n}$ lettres, avec $S$ pour succès et $\\overline{S}$ pour échec.`, hint2: eq ? 'Cherche toutes les places possibles pour les succès, sans en oublier.' : `Quels nombres de succès conviennent ? Compte les chemins pour chacun, ou passe par l'événement contraire.`,
solution: eq ? `On place $${k}$ succès parmi $${n}$ épreuves :\n\n${B.map(lettres).join(' ; ')}.\n\nIl y a $${N}$ chemins.` : `L'arbre a $2^${n} = ${2 ** n}$ chemins.\n\n${det.map(([s, m]) => `• $${s}$ succès : $${m}$ ${m > 1 ? 'chemins' : 'chemin'}`).join('\n')}\n\nAu total, $${det.map((d) => d[1]).join(' + ')} = ${N}$ chemins.`,
fautes: [{ a: eq ? [] : String(C1), m: `C'est le nombre de chemins avec exactement $${k}$ succès. Les mots « ${sens} » en acceptent d'autres.` }, { a: String(2 ** n), m: 'C\'est le nombre total de chemins de l\'arbre. Seuls certains conviennent.' }, { a: String(n), m: `C'est le nombre d'épreuves. On demande combien de chemins conviennent : essaie de les écrire, comme $${'S'.repeat(n)}$.` }, { a: String(2 ** n - N), m: 'C\'est le nombre de chemins qui ne conviennent pas. Vérifie si tu as compté l\'événement ou son contraire.' }, { a: String(2 * n), m: `Un arbre ne gagne pas deux chemins à chaque épreuve : il en a deux fois plus. Écris les chemins comme des mots de $${n}$ lettres.` }, { a: /./, m: `Écris tous les mots de $${n}$ lettres dans un ordre régulier, puis garde ceux qui conviennent.` }]
});
}
],
2: [
() => {
const c = pick(CAS), k = rnd(0, 3), [p, u, v] = cherche(() => [taux(c.p) / 100, taux(c.u) / 100, taux(c.v) / 100], (l) => tous([l[0], 1 - l[0], l[1], l[2]]));
const ch = `${dec(p)} \\times ${dec(u)}`, au = `${dec(1 - p)} \\times ${dec(v)}`;
const X = [`$${ch}$`, `$${ch} + ${au}$`, `$\\dfrac{${ch}}{${ch} + ${au}}$`, `$${dec(u)}$`, `$${dec(u)} + ${dec(v)}$`];
const M = ['Ce produit suit un seul chemin : il donne la probabilité que les deux événements se réalisent, sans rien savoir d\'avance.', `Cette somme donne la probabilité de $${c.Y}$, quel que soit le début du chemin. Est-ce la question posée ?`, `Ce quotient suppose que $${c.Y}$ est déjà réalisé. Que sait-on ici, avant de calculer ?`, `Ce nombre est sur une seconde branche : il suppose que $${c.X}$ est déjà réalisé. Est-ce le cas ici ?`, 'Ces deux branches partent de deux nœuds différents. Ajouter des probabilités conditionnelles n\'a pas de sens sans les multiplier d\'abord.'];
const Q = [`Quelle est la probabilité qu'${c.xy} ?`, `Quelle est la probabilité qu'${c.y1} ?`, `${c.sy} Quelle est la probabilité qu'${c.x1} ?`, `${c.sx} Quelle est la probabilité qu'${c.y1} ?`][k];
const S = [`On ne sait rien d'avance, et les deux événements doivent se réaliser : c'est le chemin qui passe par $${c.X}$ et finit par $${c.Y}$. On multiplie ses branches.`, `$${c.Y}$ est au bout de deux chemins. On multiplie le long de chacun, puis on additionne : c'est la formule des probabilités totales.`, `On sait que $${c.Y}$ est réalisé, et on cherche $P_${c.Y}(${c.X})$ : le chemin qui passe par $${c.X}$, divisé par le total des chemins vers $${c.Y}$.`, `On sait que $${c.X}$ est réalisé, et on cherche $P_${c.X}(${c.Y})$ : cette probabilité est écrite sur la branche qui va de $${c.X}$ à $${c.Y}$.`][k];
return qcm({
title: 'Quel calcul répond à la question ?', skill: 'Choisir entre produit, somme et quotient sur un arbre',
statement: `${c.q} ${def(c)}${arbre2(c.X, c.Y, p, u, v)}**${Q}**\n\nQuel calcul donne la réponse ?`, bon: X[k], faux: melange([0, 1, 2, 3, 4].filter((i) => i !== k).map((i) => [X[i], M[i]])),
hint1: 'Que sait-on déjà avant de calculer ? Et que cherche-t-on ?', hint2: 'Sur l\'arbre, repère les chemins concernés : un seul, tous ceux qui mènent à l\'événement, ou une seule branche.', solution: `${S}\n\nLe calcul est ${X[k]}.`
});
},
() => {
const c = pick([
{ q: 'Un collège a interrogé ses élèves', gens: 'élèves', X: 'G', Y: 'L', x: 'l\'élève est gaucher', y: 'l\'élève porte des lunettes', gx: 'Gauchers', nx: 'Droitiers', gy: 'Lunettes', ny: 'Sans lunettes', a: [8, 20], b: [20, 45], qui: ['gauchers portent des lunettes', 'gauchers sont sans lunettes'] },
{ q: 'Une salle de spectacle a interrogé son public', gens: 'spectateurs', X: 'T', Y: 'B', x: 'le spectateur est venu en train', y: 'le spectateur est au balcon', gx: 'En train', nx: 'Autrement', gy: 'Balcon', ny: 'Parterre', a: [20, 60], b: [20, 45], qui: ['spectateurs venus en train sont au balcon', 'spectateurs venus en train sont au parterre'] },
{ q: 'Une association a interrogé ses adhérents', gens: 'adhérents', X: 'M', Y: 'V', x: 'l\'adhérent joue de la musique', y: 'l\'adhérent est végétarien', gx: 'Musiciens', nx: 'Non-musiciens', gy: 'Végétariens', ny: 'Autres', a: [20, 45], b: [8, 25], qui: ['musiciens sont végétariens', 'musiciens ne sont pas végétariens'] }]);
const j = rnd(0, 1), [n, a, b] = cherche(() => { const N = pick([120, 150, 160, 200, 240, 250, 300, 400]); return [N, Math.round(N * rnd(c.a[0], c.a[1]) / 100), Math.round(N * rnd(c.b[0], c.b[1]) / 100)]; }, ([N, x, y]) => x * y % N === 0 && x !== y && 2 * x !== N && x + y !== N && x * y / N > 3 && x !== 2 * (x * y / N));
const B = [b, n - b][j], r = a * B / n, sansY = j ? `\\overline{${c.Y}}` : c.Y, cl = (t) => `$${t}$`;
return exo({
title: 'L\'effectif qui rend deux événements indépendants', skill: 'Utiliser la définition de l\'indépendance dans un tableau croisé',
statement: `${c.q}. Voici les totaux :${tableau([['', c.gy, c.ny, 'Total'], [`**${c.gx}**`, j ? '…' : '$?$', j ? '$?$' : '…', cl(a)], [`**${c.nx}**`, '…', '…', cl(n - a)], ['**Total**', cl(b), cl(n - b), cl(n)]])}On choisit une personne au hasard. On note $${c.X}$ : « ${c.x} » et $${c.Y}$ : « ${c.y} ».\n\nCombien de ${c.qui[j]}, si $${c.X}$ et $${c.Y}$ sont **indépendants** ?`, answer: String(r),
hint1: `Si les événements sont indépendants, la part de $${sansY}$ est la même parmi les ${c.gx.toLowerCase() === 'en train' ? 'spectateurs venus en train' : c.gx.toLowerCase()} que dans tout le groupe.`, hint2: `Dans tout le groupe, la part à utiliser est $\\dfrac{${B}}{${n}}$.`,
solution: `Si $${c.X}$ et $${c.Y}$ sont indépendants, ${j ? `$${c.X}$ et $\\overline{${c.Y}}$ le sont aussi, donc ` : ''}$P_${c.X}(${sansY}) = P(${sansY})$. Cette part est $\\dfrac{${B}}{${n}}$.\n\nOn applique cette part aux $${a}$ personnes de la première ligne : $${a} \\times \\dfrac{${B}}{${n}} = ${r}$.\n\nPour que les événements soient indépendants, il faut l'effectif $${r}$.`,
fautes: [{ a: dr(a / 2), m: 'Tu as partagé la ligne en deux parts égales. Les deux colonnes n\'ont pas le même total : la part doit être celle de tout le groupe.' }, { a: dr(B / 2), m: 'Tu as partagé la colonne en deux parts égales. Les deux lignes n\'ont pas le même total.' }, { a: [String(a - r)], m: 'C\'est l\'effectif de la case voisine, sur la même ligne. Vérifie quelle colonne porte le point d\'interrogation.' }, { a: String(B - r), m: 'C\'est l\'effectif de l\'autre case de cette colonne. Vérifie quelle ligne porte le point d\'interrogation.' }, { a: '0', m: 'Avec $0$, les deux événements ne se réaliseraient jamais ensemble : ils seraient incompatibles, pas indépendants.' }, { a: [String(a), String(B)], m: 'C\'est un total. La case cherchée n\'est qu\'une partie de sa ligne et de sa colonne.' }, { a: [String(Math.abs(a - B)), String(a + B)], m: 'L\'indépendance ne se traduit ni par une somme, ni par une différence d\'effectifs. Raisonne avec des parts.' }]
});
},
() => {
const c = pick([
['Une maison a deux détecteurs de fumée. En cas de fumée, le premier se déclenche avec la probabilité', 'le second avec la probabilité', 'les deux détecteurs fonctionnent de façon indépendante', 'détecteur se déclenche', 'détecteurs se déclenchent', [0.8, 0.85, 0.9, 0.95]],
['Deux messages sont envoyés dans une zone où le réseau passe mal. Le premier arrive avec la probabilité', 'le second avec la probabilité', 'les deux envois sont indépendants', 'message arrive', 'messages arrivent', [0.4, 0.6, 0.7, 0.75, 0.8, 0.9]],
['Deux amies tentent chacune un tir au but. La première marque avec la probabilité', 'la seconde avec la probabilité', 'les deux tirs sont indépendants', 'tir est réussi', 'tirs sont réussis', [0.3, 0.4, 0.6, 0.7, 0.8]]]);
const k = rnd(0, 2), [a, b] = cherche(() => [pick(c[5]), pick(c[5])], ([x, y]) => x !== y && ar(x + y) !== 1), u = (1 - a) * (1 - b), R = [1 - u, u, a * (1 - b) + (1 - a) * b][k];
const Q = [`qu'**au moins un** ${c[3]}`, `qu'**aucun** ${c[3].replace('détecteur se', 'détecteur ne se').replace('message arrive', 'message n\'arrive').replace('tir est réussi', 'tir ne soit réussi')}`, `qu'**un seul** ${c[3].replace('est réussi', 'soit réussi')}`][k].replace('tir est réussi', 'tir soit réussi');
const q = [a * b, 'C\'est la probabilité que les deux réussissent. Relis l\'événement demandé.'];
return exo({
title: 'Au moins un, un seul ou aucun', skill: 'Utiliser l\'indépendance de deux événements en situation',
statement: `${c[0]} $${dec(a)}$, ${c[1]} $${dec(b)}$. On suppose que ${c[2]}.\n\nQuelle est la probabilité ${Q} ?${DECIMAL}`, answer: dr(R),
hint1: 'Dessine un arbre à deux niveaux, ou un tableau à quatre cases. Quels cas conviennent ?', hint2: `Le premier échoue avec la probabilité $${dec(1 - a)}$, et le second avec la probabilité $${dec(1 - b)}$.`,
solution: [`Le contraire est « aucun ». Les deux échouent avec la probabilité $${dec(1 - a)} \\times ${dec(1 - b)} = ${dec(u)}$.\n\nLa probabilité cherchée est $1 - ${dec(u)} = ${dec(R)}$.`, `Les deux échouent, et ces échecs sont indépendants :\n\n$${dec(1 - a)} \\times ${dec(1 - b)} = ${dec(R)}$.`, `Deux chemins conviennent : seul le premier réussit, ou seul le second réussit.\n\n• $${dec(a)} \\times ${dec(1 - b)} = ${dec(a * (1 - b))}$\n• $${dec(1 - a)} \\times ${dec(b)} = ${dec((1 - a) * b)}$\n\nLa probabilité est $${dec(a * (1 - b))} + ${dec((1 - a) * b)} = ${dec(R)}$.`][k],
fautes: [{ a: dr(q[0]), m: q[1] }, { a: dr(u), m: 'C\'est la probabilité que les deux échouent. Relis l\'événement demandé.' }, { a: dr(1 - u), m: 'C\'est la probabilité qu\'il y ait une ou deux réussites. Relis l\'événement demandé.' }, { a: dr(1 - a * b), m: 'Tu as pris le contraire de « les deux réussissent ». Il reste alors les cas avec un seul succès, et aussi le cas sans succès.' }, { a: [dr(a * (1 - b)), dr((1 - a) * b)], m: 'C\'est un seul chemin de l\'arbre, où l\'un réussit et l\'autre échoue. Quels autres chemins faut-il regarder ?' }, { a: dr(a * (1 - b) + (1 - a) * b), m: 'C\'est la probabilité qu\'il y ait exactement une réussite. Relis l\'événement demandé.' }, { a: dr(a + b), m: 'Tu as additionné les deux probabilités : le cas où les deux réussissent est alors compté deux fois.' }, { a: dr(2 - a - b), m: 'Tu as additionné les deux probabilités d\'échec. Pour deux événements indépendants réalisés ensemble, on multiplie.' }, { a: dr((a + b) / 2), m: 'Tu as fait la moyenne des deux probabilités. Dessine plutôt l\'arbre et repère les chemins qui conviennent.' }]
});
}
],
3: [
() => {
const k = rnd(0, 2), t = cherche(() => {
const n = pick([10, 12, 15, 18, 20, 24, 30]), f = () => pick([() => { const m = pick([2, 3, 4, 5, 6]); return [`le nombre est un multiple de $${m}$`, (x) => x % m === 0]; }, () => ['le nombre est impair', (x) => x % 2 === 1], () => { const m = rnd(3, n - 3); return [`le nombre est inférieur ou égal à $${m}$`, (x) => x <= m]; }, () => { const m = rnd(4, n - 2); return [`le nombre est supérieur ou égal à $${m}$`, (x) => x >= m]; }])();
const E = Array.from({ length: n }, (_, i) => i + 1), A = f(), B = f(); return { n, A, B, a: E.filter(A[1]), b: E.filter(B[1]), i: E.filter((x) => A[1](x) && B[1](x)) };
}, ({ n, A, B, a, b, i }) => a.length > 1 && b.length > 1 && A[0].slice(0, 22) !== B[0].slice(0, 22) && i.length < Math.min(a.length, b.length) && !(n === 12 && /multiple de \$3/.test(A[0] + B[0])) && k === (i.length === 0 ? 1 : i.length * n === a.length * b.length ? 0 : 2) && (k !== 2 || Math.abs(i.length * n - a.length * b.length) >= n / 3) && (k !== 1 || !/inf.*sup|sup.*inf/.test(A[0] + B[0])));
const { n, a, b, i } = t, ens = (l) => (l.length ? (l.length > 8 ? `$\\{${l.slice(0, 3).join(' ; ')} ; \\ldots ; ${l[l.length - 1]}\\}$` : `$\\{${l.join(' ; ')}\\}$`) : '$\\emptyset$'), fx = (x) => `\\dfrac{${x}}{${n}}`;
const R = ['Ils sont indépendants.', 'Ils sont incompatibles.', 'Ils ne sont ni indépendants, ni incompatibles.', 'Ils sont à la fois indépendants et incompatibles.'];
const M = ['L\'indépendance ne se devine pas : elle se vérifie par un calcul. Compare $P(A \\cap B)$ et $P(A) \\times P(B)$.', 'Incompatibles veut dire : aucune issue commune. Écris les issues de $A$ et de $B$, puis cherche-en une.', 'Écris les issues communes à $A$ et $B$. Fais ensuite les deux tests : l\'intersection vide, puis le produit.', 'C\'est impossible ici : il faudrait $P(A \\cap B) = 0$ et $P(A) \\times P(B) = 0$, alors que $P(A)$ et $P(B)$ ne sont pas nulles.'];
return qcm({
title: 'Indépendants ou incompatibles ?', skill: 'Distinguer événements indépendants et événements incompatibles',
statement: `On choisit au hasard un nombre entier de $1$ à $${n}$. On note :\n\n• $A$ : « ${t.A[0]} » ;\n• $B$ : « ${t.B[0]} ».\n\nQue peut-on dire de $A$ et $B$ ?`, bon: R[k], faux: [0, 1, 2, 3].filter((x) => x !== k).map((x) => [R[x], M[x]]),
hint1: 'Écris la liste des issues de $A$, celle de $B$, puis leurs issues communes.', hint2: `$A$ a $${a.length}$ issues et $B$ en a $${b.length}$, sur $${n}$.`,
solution: `$A = $ ${ens(a)}, donc $P(A) = ${fx(a.length)}$.\n\n$B = $ ${ens(b)}, donc $P(B) = ${fx(b.length)}$.\n\n$A \\cap B = $ ${ens(i)}, donc $P(A \\cap B) = ${i.length ? fx(i.length) : 0}$.\n\n${k === 1 ? 'L\'intersection est vide : ils sont incompatibles. Le produit $P(A) \\times P(B)$ n\'est pas nul, donc ils ne sont pas indépendants.' : `Le produit vaut $${fx(a.length)} \\times ${fx(b.length)} = ${G.atelier.fr(a.length * b.length, n * n)}$, et $P(A \\cap B) ${i.length * n % (n * n) === 0 || G.gcd(i.length, n) === 1 ? '' : `= ${G.atelier.fr(i.length, n)}`}$ ${k ? 'est différent' : 'lui est égal'}.`.replace('$P(A \\cap B) $', '$P(A \\cap B)$') + `\n\n${k ? 'Il y a des issues communes et le produit est différent : ils ne sont ni indépendants, ni incompatibles.' : 'Ils sont donc indépendants.'}`}`
});
},
() => {
const deux = rnd(0, 1), fin = ['', 'c = 0', 'for i in range(100000):', '    if essai():', '        c = c + 1', 'print(c / 100000)'];
const SOL = 'La fréquence affichée est calculée sur $100\\,000$ essais : elle est proche de la probabilité que essai() renvoie True.', H = 'Un test random() < p est vrai avec la probabilité p.';
const base = { title: 'Ce qu\'estime une simulation', skill: 'Relier un programme de simulation à un calcul de probabilité' };
const fini = (code) => `Voici un programme.${programme(['from random import random', '', 'def essai():', ...code, ...fin], 'python')}Il affiche une fréquence, qui est proche d'une probabilité. Calculer la valeur exacte de cette probabilité.${DECIMAL}`;
if (deux) {
const [p, u, v] = cherche(() => [rnd(2, 8) / 10, rnd(1, 9) / 10, rnd(1, 9) / 10], ([x, y, z]) => x !== 0.5 && y !== z && ar(y + z) !== 1 && tous([x * y + (1 - x) * z, x * z + (1 - x) * y, x * y, (1 - x) * z, z, y]));
return exo(Object.assign(base, {
statement: fini([`    if random() < ${p}:`, `        return random() < ${u}`, '    else:', `        return random() < ${v}`]), answer: dr(p * u + (1 - p) * v),
hint1: `${H} Dessine l'arbre qui correspond à la fonction essai.`, hint2: `Le premier test est vrai avec la probabilité $${dec(p)}$. Deux chemins mènent à True.`,
solution: `${SOL}\n\n• Premier test vrai, puis True : $${dec(p)} \\times ${dec(u)} = ${dec(p * u)}$.\n• Premier test faux, puis True : $${dec(1 - p)} \\times ${dec(v)} = ${dec((1 - p) * v)}$.\n\nD'après la formule des probabilités totales, la probabilité est $${dec(p * u)} + ${dec((1 - p) * v)} = ${dec(p * u + (1 - p) * v)}$.`,
fautes: [{ a: dr(p * u), m: 'Tu as suivi un seul chemin, celui où le premier test est vrai. Que fait la fonction dans l\'autre cas ?' }, { a: dr((1 - p) * v), m: 'Tu as suivi un seul chemin, celui où le premier test est faux. Que fait la fonction dans l\'autre cas ?' }, { a: dr(u + v), m: 'Tu as additionné les deux dernières probabilités. Chacune ne sert que dans un des deux cas du premier test.' }, { a: dr((u + v) / 2), m: 'Tu as fait la moyenne des deux cas. Le premier test n\'est pas vrai une fois sur deux.' }, { a: dr(p * v + (1 - p) * u), m: 'Tu as échangé les deux cas. Relis ce qui est exécuté quand le premier test est vrai.' }, { a: dr(p * (u + v)), m: 'Tu as multiplié les deux cas par la même probabilité. Le second cas arrive quand le premier test est faux.' }, { a: dr(1 - p * u - (1 - p) * v), m: 'C\'est la probabilité que essai() renvoie False. Le compteur c augmente dans l\'autre cas.' }, { a: [dr(p), dr(u), dr(v)], m: 'Ce nombre est écrit dans le programme, mais il ne concerne qu\'un seul test. Suis la fonction jusqu\'au bout.' }]
}));
}
const n = rnd(2, 3), [cond, k, mot] = pick([['s >= 1', 0, 'au moins un succès'], ['s == 1', 1, 'exactement un succès'], ['s == 0', 2, 'aucun succès'], [`s <= ${n - 1}`, 3, `au plus $${n - 1}$ succès`]]), p = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), z = 1 - p;
const V = [1 - z ** n, n * p * z ** (n - 1), z ** n, 1 - p ** n], M = ['C\'est la probabilité que s soit supérieur ou égal à $1$. Relis la condition après return.', 'C\'est la probabilité que s soit égal à $1$. Relis la condition après return.', 'C\'est la probabilité que s soit égal à $0$. Relis la condition après return.', `C'est la probabilité que s soit inférieur ou égal à $${n - 1}$. Relis la condition après return.`];
return exo(Object.assign(base, {
statement: fini(['    s = 0', `    for k in range(${n}):`, `        if random() < ${p}:`, '            s = s + 1', `    return ${cond}`]), answer: dr(V[k]),
hint1: `${H} Que compte la variable s ?`, hint2: `La boucle répète $${n}$ épreuves de succès $${dec(p)}$. La fonction renvoie True si s vérifie la condition après return.`,
solution: `${SOL}\n\nLa variable s compte les succès de $${n}$ épreuves indépendantes, de probabilité de succès $${dec(p)}$. La fonction renvoie True quand il y a ${mot}.\n\n${[`Le contraire est « aucun succès », de probabilité $${dec(z)}^${n} = ${dec(z ** n)}$. La probabilité est $1 - ${dec(z ** n)} = ${dec(V[0])}$.`, `$${n}$ chemins conviennent, chacun de probabilité $${dec(p)} \\times ${n > 2 ? `${dec(z)}^${n - 1}` : dec(z)} = ${dec(p * z ** (n - 1))}$. La probabilité est $${n} \\times ${dec(p * z ** (n - 1))} = ${dec(V[1])}$.`, `Un seul chemin convient : $${dec(z)}^${n} = ${dec(V[2])}$.`, `Le contraire est « $${n}$ succès », de probabilité $${dec(p)}^${n} = ${dec(p ** n)}$. La probabilité est $1 - ${dec(p ** n)} = ${dec(V[3])}$.`][k]}`,
fautes: [{ a: k === 1 ? dr(p * z ** (n - 1)) : [], m: 'C\'est la probabilité d\'un seul chemin. À quel tour de boucle le succès peut-il arriver ?' }, ...[2, 0, 3, 1].filter((i) => i !== k).map((i) => ({ a: dr(V[i]), m: M[i] })), { a: dr(p ** n), m: `C'est la probabilité que s soit égal à $${n}$. Relis la condition après return.` }, { a: dr(p), m: 'C\'est la probabilité d\'un seul test. La boucle le répète plusieurs fois.' }, { a: dr(n * p), m: 'Tu as multiplié la probabilité par le nombre de tours. Dessine l\'arbre des succès et des échecs, puis cherche les chemins qui conviennent.' }, { a: dr(z), m: 'C\'est la probabilité qu\'un seul test soit faux. La boucle le répète plusieurs fois.' }]
}));
},
() => {
const [f, l, h, nom, exact] = pick([[(x) => x * x, 2, 4, 'y = x^2', 8 / 3], [(x) => x * x, 2, 5, 'y = x^2', 8 / 3], [(x) => x * x, 3, 9, 'y = x^2', 9], [(x) => x * x, 3, 10, 'y = x^2', 9], [(x) => x * x + 1, 2, 5, 'y = x^2 + 1', 14 / 3], [(x) => 4 - x * x, 2, 4, 'y = 4 - x^2', 16 / 3], [(x) => 9 - x * x, 3, 10, 'y = 9 - x^2', 18]]);
const A = l * h, sous = rnd(0, 1), q = sous ? exact / A : 1 - exact / A, [N, k] = cherche(() => { const m = pick([200, 400, 500, 1000, 2000, 5000]); return [m, Math.round(m * q + (Math.random() + Math.random() - 1) * 2 * Math.sqrt(m * q * (1 - q)))]; }, ([m, x]) => x > 20 && x < m && 2 * x !== m && Math.abs(x / m - 0.5) > 0.02);
const W = 200, HH = 190, X = (x) => W * x / l, Y = (y) => HH * (1 - y / h), courbe = Array.from({ length: 41 }, (_, i) => [X(l * i / 40), Y(f(l * i / 40))]);
const zone = sous ? [[0, HH], ...courbe, [W, HH]] : [[0, 0], ...courbe, [W, 0]], pts = Array.from({ length: 70 }, () => [Math.random() * l, Math.random() * h]).filter(([x, y]) => Math.abs(y - f(x)) > h / 60);
const region = sous ? 'sous la courbe' : 'au-dessus de la courbe', lat = nom.replace('^2', '²').replace(/-/g, '−');
return exo({
title: 'Estimer une aire avec des points au hasard', skill: 'Utiliser la méthode de Monte-Carlo',
statement: `On veut estimer l'aire de la région colorée, située ${region} d'équation $${nom}$, dans ce rectangle de largeur $${l}$ et de hauteur $${h}$.${fig(`Rectangle de largeur ${l} et de hauteur ${h}, dont le coin en bas à gauche est l'origine. Courbe d'équation ${lat}. La région colorée est ${region}. Des points sont placés au hasard dans tout le rectangle.`, polygone(zone, { fond: C.bleu, f: 0.16, c: C.bleu, w: 0.5 }) + ligne(courbe, { c: C.bleu, w: 2.4 }) + rect(0, 0, W, HH, { w: 1.6 }) + pts.map(([x, y]) => cercle(X(x), Y(y), 2.2, { fond: C.encre, f: 0.7, c: C.encre, w: 0.5 })).join('') + T(-9, HH + 15, '0', { t: 14 }) + T(W, HH + 18, l, { t: 14 }) + T(-13, 6, h, { t: 14 }))}Un programme place $${nb(N)}$ points au hasard dans le rectangle : $${nb(k)}$ tombent dans la région colorée. Quelle estimation de son aire obtient-on, en unités d'aire ?${DECIMAL}`, answer: dr(A * k / N),
hint1: 'Quelle part des points tombe dans la région ? De quelle aire cette région est-elle une partie ?', hint2: `La fréquence est $\\dfrac{${nb(k)}}{${nb(N)}}$, et l'aire du rectangle est $${l} \\times ${h}$.`,
solution: `La fréquence des points dans la région est $\\dfrac{${nb(k)}}{${nb(N)}} = ${dec(k / N)}$.\n\nL'aire du rectangle est $${l} \\times ${h} = ${A}$.\n\nLa région occupe à peu près la même part du rectangle : son aire est estimée à $${dec(k / N)} \\times ${A} = ${dec(A * k / N)}$.`,
fautes: [{ a: dr(k / N), m: 'C\'est la fréquence des points dans la région. Elle donne une part du rectangle : il reste à utiliser l\'aire de ce rectangle.' }, { a: dr(A * (N - k) / N), m: 'Tu as utilisé les points tombés hors de la région colorée. Relis ce que compte le programme.' }, { a: [String(A)], m: 'C\'est l\'aire du rectangle entier. La région colorée n\'en est qu\'une partie.' }, { a: dr(4 * k / N), m: 'Tu as multiplié la fréquence par $4$. On fait cela pour estimer $\\pi$ ; ici, on multiplie par l\'aire du rectangle.' }, { a: [dr(l * k / N), dr(h * k / N)], m: 'Tu as multiplié la fréquence par une longueur. Il faut l\'aire du rectangle.' }, { a: dr((N - k) / N), m: 'C\'est la part des points tombés hors de la région. Relis ce que compte le programme, puis utilise l\'aire du rectangle.' }]
});
},
() => {
const [sujet, etapes, retenir] = pick([
['$A$ et $B$ sont indépendants. On veut démontrer que $\\overline{A}$ et $B$ le sont aussi.', ['$B$ est la réunion de deux événements incompatibles : $A \\cap B$ et $\\overline{A} \\cap B$.', '$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B)$ car cette réunion est formée d\'événements incompatibles.', 'On isole un terme de la somme : $P(\\overline{A} \\cap B) = P(B) - P(A \\cap B)$.', 'Dans cette différence, on utilise l\'indépendance de $A$ et $B$ : $P(\\overline{A} \\cap B) = P(B) - P(A) \\times P(B)$.', 'On factorise : $P(\\overline{A} \\cap B) = (1 - P(A)) \\times P(B) = P(\\overline{A}) \\times P(B)$.'], 'On découpe $B$ en deux morceaux, puis on utilise l\'hypothèse une seule fois.'],
['$P(A)$ et $P(B)$ ne sont pas nulles, et $P_A(B) = P(B)$. On veut démontrer que $P_B(A) = P(A)$.', ['On part de l\'hypothèse $P_A(B) = P(B)$.', 'On y remplace $P_A(B)$ par sa définition : $\\dfrac{P(A \\cap B)}{P(A)} = P(B)$.', 'On multiplie les deux membres par $P(A)$ : $P(A \\cap B) = P(A) \\times P(B)$.', 'On divise cette nouvelle égalité par $P(B)$ : $\\dfrac{P(A \\cap B)}{P(B)} = P(A)$.', 'On reconnaît à gauche la définition de $P_B(A)$ : on a bien $P_B(A) = P(A)$.'], 'Si connaître $A$ n\'apprend rien sur $B$, alors connaître $B$ n\'apprend rien sur $A$.'],
['$A$ et $B$ sont indépendants. On veut démontrer que $\\overline{A}$ et $\\overline{B}$ le sont aussi.', ['L\'événement $\\overline{A} \\cap \\overline{B}$ est le contraire de $A \\cup B$ : sa probabilité est $1 - P(A \\cup B)$.', 'On y remplace la probabilité de la réunion : on obtient $1 - P(A) - P(B) + P(A \\cap B)$.', 'Par indépendance, cette expression devient $1 - P(A) - P(B) + P(A) \\times P(B)$.', 'On la factorise : $(1 - P(A)) \\times (1 - P(B))$.', 'Ces deux facteurs sont $P(\\overline{A})$ et $P(\\overline{B})$ : les événements contraires sont indépendants.'], '« Ni l\'un ni l\'autre » est le contraire de « au moins un ».'],
['$P(A)$ et $P(\\overline{A})$ ne sont pas nulles. On veut démontrer la formule des probabilités totales pour un événement $B$.', ['Chaque issue de $B$ est soit dans $A$, soit dans $\\overline{A}$, mais jamais dans les deux.', 'Donc $B$ est la réunion des événements incompatibles $A \\cap B$ et $\\overline{A} \\cap B$.', '$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B)$ car cette réunion est formée d\'événements incompatibles.', 'On écrit chaque terme de cette somme comme un produit : $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.'], 'On découpe $B$ selon la partition, on additionne, puis on multiplie le long de chaque chemin.']]);
return ordre({ titre: 'Une démonstration à reconstituer', competence: 'Démontrer une propriété sur les probabilités', sujet: `${sujet} Les étapes sont mélangées.`, etapes, retenir, redaction: true, indice: 'Cherche dans chaque étape ce qu\'elle reprend de la précédente : un résultat, ou un mot comme « donc », « cette » ou « ces ».' });
}
],
4: [
() => {
const c = pick([
['Une maladie touche', 'd\'une population. Un test est positif chez', 'des malades, et chez', 'des non-malades', 'malades', 'non-malades', 'Une personne fait le test deux fois', 'elle soit malade', 'les deux résultats sont positifs'],
['Dans une usine,', 'des pièces ont un défaut. Un contrôle signale', 'des pièces avec défaut, et par erreur', 'des bonnes pièces', 'pièces avec défaut', 'bonnes pièces', 'Une pièce passe deux contrôles', 'elle ait un défaut', 'elle est signalée les deux fois']]);
const [p, u, v] = cherche(() => [rnd(1, 8) / 100, pick([0.8, 0.85, 0.9, 0.95]), pick([0.02, 0.03, 0.04, 0.05, 0.08, 0.1])], ([x, y, z]) => { const r = x * y * y / (x * y * y + (1 - x) * z * z), s = x * y / (x * y + (1 - x) * z), f = Math.abs(r * 1000 % 10 - 5); return r > 0.3 && r < 0.97 && r - s > 0.08 && f > 0.4 && Math.abs(r - y) > 0.015 && Math.abs(r - y * y) > 0.015; });
const a = p * u * u, b = (1 - p) * v * v, R = Math.round(100 * a / (a + b)) / 100, S = Math.round(100 * p * u / (p * u + (1 - p) * v)) / 100, c2 = (x) => dr(Math.round(100 * x) / 100), m8 = (x) => nb(Math.round(x * 1e8) / 1e8);
return exo({
title: 'Deux tests valent mieux qu\'un', skill: 'Inverser un conditionnement avec deux épreuves indépendantes',
statement: `${c[0]} ${pct(100 * p)} ${c[1]} ${pct(100 * u)} ${c[2]} ${pct(100 * v)} ${c[3]}.\n\n${c[6]}, et ${c[8]}. On suppose que, parmi les ${c[4]} comme parmi les ${c[5]}, les deux résultats sont indépendants.\n\nQuelle est la probabilité qu'${c[7]} ? Arrondir au centième.`, answer: dr(R),
hint1: 'Dessine un arbre : d\'abord les deux groupes, puis, dans chaque groupe, le premier résultat et le second.', hint2: `Dans le premier groupe, les deux résultats arrivent avec la probabilité $${dec(u)}^2 = ${dec(u * u)}$. Et dans l'autre groupe ?`,
solution: `Par indépendance dans chaque groupe, on multiplie les probabilités des deux résultats.\n\n• Chemin des ${c[4]} : $${dec(p)} \\times ${dec(u)}^2 = ${m8(a)}$.\n• Chemin des ${c[5]} : $${dec(1 - p)} \\times ${dec(v)}^2 = ${m8(b)}$.\n\nOn divise le premier chemin par le total des deux :\n\n$$\\frac{${m8(a)}}{${m8(a + b)}} \\approx ${dec(R)}$$\n\nAvec un seul résultat, on n'aurait trouvé que $${dec(S)}$ environ.`,
fautes: [{ a: dr(S), m: 'C\'est la probabilité après un seul résultat. Il y en a deux : chaque chemin de l\'arbre a une branche de plus.' }, { a: c2(u * u), m: 'C\'est la probabilité d\'avoir deux fois ce résultat quand on est dans le premier groupe. On cherche l\'autre sens.' }, { a: dr(u), m: 'Tu as recopié un taux de l\'énoncé. Il part du premier groupe ; ici, ce sont les résultats que l\'on connaît.' }, { a: c2(S * S), m: 'Tu as élevé au carré la probabilité obtenue avec un seul résultat. Une information de plus en faveur de l\'événement ne devrait pas la diminuer.' }, { a: c2(p * u * u / (p * u * u + (1 - p) * v)), m: 'Tu as compté deux résultats dans un groupe, et un seul dans l\'autre. Les deux chemins ont le même nombre de branches.' }, { a: c2(u * u / (u * u + v * v)), m: 'Tu as oublié la première branche : les deux groupes n\'ont pas du tout la même taille.' }, { a: c2(b / (a + b)), m: 'Le dénominateur est le bon, mais tu as pris l\'autre chemin au numérateur.' }]
});
},
() => {
const c = pick([
{ d: (u, v, t) => `Un bus est en retard ${pct(u)} des jours de pluie, et ${pct(v)} des autres jours. Sur une année, il est en retard ${pct(t)} des jours.`, q: 'Quelle est la part des jours de pluie, en % ?', u: [25, 50], v: [5, 15], x: [15, 45], g: 'jours de pluie', h: 'autres jours' },
{ d: (u, v, t) => `Un magasin achète ses ampoules à deux fournisseurs. ${maj(pct(u))} des ampoules du premier sont défectueuses, et ${pct(v)} de celles du second. Dans tout le stock, ${pct(t)} des ampoules sont défectueuses.`, q: 'Quelle part du stock vient du premier fournisseur, en % ?', u: [6, 10], v: [1, 4], x: [20, 85], g: 'ampoules du premier fournisseur', h: 'ampoules du second' },
{ d: (u, v, t) => `Une appli de jeu propose un mode facile et un mode difficile. Un joueur gagne ${pct(u)} de ses parties faciles et ${pct(v)} de ses parties difficiles. En tout, il gagne ${pct(t)} de ses parties.`, q: 'Quelle est la part des parties faciles, en % ?', u: [70, 90], v: [20, 45], x: [20, 85], g: 'parties faciles', h: 'parties difficiles' }]);
const [u, v, x] = cherche(() => [taux(c.u), taux(c.v), 5 * rnd(c.x[0] / 5, c.x[1] / 5)], ([a, b, y]) => { const t = (y * a + (100 - y) * b) / 100; return y !== 50 && ar(t * 10) % 1 === 0 && a - b > 2 && tous([y, 100 - y, t, a, b, 100 * t / (a + b), t - b, a - b]); }), t = ar((x * u + (100 - x) * v) / 100);
return exo({
title: 'Retrouver la part d\'un groupe', skill: 'Résoudre une équation avec la formule des probabilités totales',
statement: `${c.d(u, v, t)}\n\n${c.q}`, answer: String(x),
hint1: 'Appelle $x$ la probabilité du premier groupe. Quelle est celle de l\'autre groupe ?', hint2: `La formule des probabilités totales donne une équation :\n\n$$${dec(u / 100)}x + ${dec(v / 100)}(1 - x) = ${dec(t / 100)}$$`,
solution: `On note $x$ la probabilité du premier groupe (${c.g}). Celle de l'autre groupe est $1 - x$.\n\nD'après la formule des probabilités totales :\n\n$$${dec(u / 100)}x + ${dec(v / 100)}(1 - x) = ${dec(t / 100)}$$\n\nOn développe et on regroupe : $${dec((u - v) / 100)}x = ${dec((t - v) / 100)}$.\n\nDonc $x = \\dfrac{${dec((t - v) / 100)}}{${dec((u - v) / 100)}} = ${dec(x / 100)}$ : la part cherchée est ${pct(x)}.`,
fautes: [{ a: dr(x / 100), m: 'La question demande un pourcentage : relis la fin de l\'énoncé.' }, { a: String(100 - x), m: `Avec cette part, vérifie : prends $100$ cas au total, et calcule combien il y en a dans chaque groupe. Retrouves-tu ${pct(t)} ?` }, { a: '50', m: 'Avec deux groupes de même taille, le taux global serait juste au milieu des deux taux. Est-ce le cas ici ?' }, { a: dr(t - v), m: 'Tu as comparé le taux global à l\'un des deux taux. Il reste à rapporter cet écart à l\'écart entre les deux taux.' }, { a: dr(u - v), m: 'C\'est l\'écart entre les deux taux. Où se place le taux global dans cet écart ?' }, { a: [String(u), String(v), dr(t)], m: 'Tu as recopié un taux de l\'énoncé. On cherche la taille d\'un groupe, pas ce qui se passe dedans.' }, { a: /./, m: `Vérifie ta réponse sur $100$ cas : combien dans chaque groupe, et retrouves-tu ${pct(t)} au total ?` }]
});
},
() => {
const P = prenom(), c = pick([['parties d\'échecs', 'contre une joueuse confirmée', 'contre une débutante', 'Confirmée', 'débutante'], ['matchs de tennis de table', 'contre un joueur classé', 'contre un débutant', 'Classé', 'débutant'], ['parties de dames', 'contre l\'ordinateur au niveau difficile', 'contre l\'ordinateur au niveau facile', 'Niveau difficile', 'niveau facile']]);
const [f, g] = cherche(() => [rnd(1, 5) / 10, rnd(5, 9) / 10], ([x, y]) => y - x > 0.15 && ar(x + y) !== 1 && x !== 0.5 && y !== 0.5), o = rnd(0, 1), [a, b] = o ? [g, f] : [f, g], v = a * b + (1 - a) * b * a, w = a * b + (1 - b) * a * b;
const noms = (o ? [c[4], c[3], c[4]] : [c[3], c[4], c[3]]).map((s) => s.toLowerCase()), n = [`$${dec(a)}$`, `$${dec(b)}$`];
return exo({
title: 'Gagner deux fois de suite', skill: 'Calculer avec un arbre d\'épreuves indépendantes différentes',
statement: `${P.nom} joue trois ${c[0]}. ${maj(P.il)} gagne avec la probabilité $${dec(f)}$ ${c[1]}, et $${dec(g)}$ ${c[2]}. On suppose les résultats indépendants.\n\nPour recevoir un prix, il faut gagner **au moins deux fois de suite**. Les trois adversaires sont, dans l'ordre : ${noms[0]}, ${noms[1]}, ${noms[2]}.\n\nQuelle est la probabilité ${P.de.startsWith('d\'') ? `qu'${P.nom}` : `que ${P.nom}`} reçoive le prix ?${DECIMAL}`, answer: dr(v),
hint1: 'Dessine l\'arbre des trois rencontres, avec $G$ pour gagné et $P$ pour perdu. Quels chemins ont deux $G$ à la suite ?', hint2: `Si les deux premières sont gagnées, c'est fini. Sinon, il faut perdre la première, puis gagner les deux suivantes. Les probabilités de gain sont ${n[0]}, ${n[1]}, ${n[0]}.`,
solution: `Le prix est gagné dans deux cas, incompatibles.\n\n• Les deux premières rencontres sont gagnées : $${dec(a)} \\times ${dec(b)} = ${dec(a * b)}$.\n• La première est perdue, les deux suivantes sont gagnées : $${dec(1 - a)} \\times ${dec(b)} \\times ${dec(a)} = ${dec((1 - a) * a * b)}$.\n\nLa probabilité est $${dec(a * b)} + ${dec((1 - a) * a * b)} = ${dec(v)}$.\n\nAvec l'ordre ${o ? `${c[3]}, ${c[4]}, ${c[3]}`.toLowerCase() : `${c[4]}, ${c[3]}, ${c[4]}`.toLowerCase()}, on trouverait $${dec(w)}$. ${o ? 'Cet autre ordre est donc meilleur' : 'L\'ordre proposé est donc meilleur'}, même s'il fait rencontrer deux fois l'adversaire le plus fort : la rencontre du milieu est indispensable, il vaut mieux qu'elle soit facile.`,
fautes: [{ a: dr(a * b), m: 'C\'est la probabilité de gagner les deux premières. On peut aussi perdre la première et gagner ensuite.' }, { a: dr(2 * a * b), m: 'Tu as ajouté « les deux premières » et « les deux dernières ». Le cas de trois victoires est alors compté deux fois.' }, { a: dr(a * b * a), m: 'C\'est la probabilité de gagner les trois. Deux victoires de suite suffisent.' }, { a: dr(w), m: 'Tu as pris l\'autre ordre des adversaires. Relis lequel est rencontré deux fois.' }, { a: dr(2 * a * b * (1 - a) + a * a * b + a * a * (1 - b)), m: 'Tu as compté tous les cas avec au moins deux victoires. Gagner la première et la dernière ne suffit pas : elles ne se suivent pas.' }, { a: dr(2 * a * b * (1 - a)), m: 'Tu as compté exactement deux victoires de suite. Avec trois victoires, on reçoit aussi le prix.' }, { a: dr((1 - a) * a * b), m: 'C\'est un seul des cas, celui où la première est perdue. Que se passe-t-il si elle est gagnée ?' }]
});
},
() => {
const c = pick([
['Un pêcheur relève # casiers. Chacun contient un homard avec la même probabilité $p$, indépendamment des autres.', 'd\'avoir au moins un homard', [0.1, 0.2, 0.3, 0.4]],
['On sème # graines dans un pot. Chacune germe avec la même probabilité $p$, indépendamment des autres.', 'd\'obtenir au moins une plante', [0.4, 0.6, 0.7, 0.8, 0.9]],
['Un message est envoyé # fois. Chaque envoi arrive avec la même probabilité $p$, indépendamment des autres.', 'de recevoir le message au moins une fois', [0.3, 0.4, 0.6, 0.7, 0.8, 0.9]],
['Dans un jeu, on ouvre # coffres. Chacun contient une clé avec la même probabilité $p$, indépendamment des autres.', 'de trouver au moins une clé', [0.1, 0.2, 0.3, 0.4, 0.6]]]);
const n = rnd(2, 3), p = pick(c[2]), z = ar(1 - p), t = ar(1 - z ** n);
return exo({
title: 'Retrouver la probabilité d\'un seul essai', skill: 'Raisonner à l\'envers à partir de « au moins un »',
statement: `${n === 2 ? c[0].replace('#', 'deux').replace('des autres', 'de l\'autre') : c[0].replace('#', 'trois')}\n\nLa probabilité ${c[1]} est égale à $${dec(t)}$. Combien vaut $p$ ?${DECIMAL}`, answer: dr(p),
hint1: 'Quel est le contraire de « au moins un » ? Quelle est sa probabilité ?', hint2: `Il faut $${n}$ échecs de suite : $(1 - p)^${n} = 1 - ${dec(t)}$.`,
solution: `Le contraire est « aucun succès », de probabilité $1 - ${dec(t)} = ${dec(z ** n)}$.\n\nPar indépendance, cette probabilité est aussi $(1 - p)^${n}$. Or $${dec(z)}^${n} = ${dec(z ** n)}$, et $1 - p$ est positif, donc $1 - p = ${dec(z)}$.\n\nAinsi, $p = 1 - ${dec(z)} = ${dec(p)}$.`,
fautes: [{ a: dr(z), m: 'C\'est la probabilité d\'un échec, $1 - p$. Il reste une étape pour trouver $p$.' }, { a: dr(z ** n), m: `C'est la probabilité de $${n}$ échecs. Quelle est celle d'un seul échec ?` }, { a: [dr(t / n), o3(t / n)], m: `Tu as divisé par $${n}$. La probabilité de « au moins un » n'est pas la somme des probabilités de chaque essai.` }, { a: o3(t ** (1 / n)), m: 'Tu as cherché un nombre dont la puissance donne « au moins un succès ». Cette puissance correspond à des essais **tous** réussis.' }, { a: o3(z ** n / n), m: `Tu as divisé la probabilité de $${n}$ échecs par $${n}$. Le long d'un chemin, les probabilités se multiplient : c'est une puissance.` }, { a: dr(t), m: 'Tu as recopié la probabilité d\'avoir au moins un succès. Avec un seul essai, on a moins de chances de réussir.' }, { a: /./, m: `Vérifie : calcule $1 - p$, puis $(1 - p)^${n}$, puis passe au contraire. Retrouves-tu $${dec(t)}$ ?` }]
});
}
]
};
}
});
function o3(x) { return [2, 3].map((k) => dr(Math.round(x * 10 ** k) / 10 ** k)).filter((t) => t !== '0'); }
})();
(window.MathsChapitres = window.MathsChapitres || {})["1S1"] = "b1e55b";
