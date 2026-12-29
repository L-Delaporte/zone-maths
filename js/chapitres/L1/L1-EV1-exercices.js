// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_EV1(tier) {
return this._L1tag(this._PSA_more('L1EV1', tier) || this._L1EV1_gen(tier));
},
_L1EV1_gen(tier) {
if (tier === 1 && Math.random() < 0.55) return this._L1EV1_t1();
if (tier === 3 && Math.random() < 0.8) return this._L1EV1_dim();
if (tier === 4 && Math.random() < 0.8) return this._L1EV1_grass();
return this._L1EV1_legacy(tier);
},
_L1EV1_legacy(tier) {
if (tier === 1) {
const p1Variant = this.randChoice(['affine_non_sev', 'hyperplan_sev', 'cone_quadratique', 'quadrant_positif', 'systeme_homogene', 'espace_fonctions']);
if (p1Variant === 'affine_non_sev') {
const co = [this.randInt(1, 5), -this.randInt(1, 5), this.randInt(1, 5)];
const phi = (v) => v.reduce((s, x, i) => s + co[i] * x, 0);
const rv = () => [0, 1, 2].map(() => this.randInt(-3, 3));
const vec = (v) => `(${v.join(', ')})`;
let u; let d;
do { u = rv(); d = phi(u); } while (d === 0 || Math.abs(d) > 15);
const pas = this.randChoice([[-co[1], co[0], 0], [0, co[2], -co[1]]]);
const v = u.map((x, i) => x + pas[i]);
let h; do { h = rv(); } while (phi(h) === d || phi(h) === 0);
const eq = this.poly([[co[0], 'x'], [co[1], 'y'], [co[2], 'z']]);
const cas = this.randChoice(['nul', 'double', 'somme']);
const bonne = {
nul: `$(0, 0, 0) \\notin F$, car $0 \\neq ${d}$.`,
double: `$u = ${vec(u)}$ est dans $F$, mais pas $2u$.`,
somme: `$u = ${vec(u)}$ et $v = ${vec(v)}$ sont dans $F$, mais pas $u + v$.`
}[cas];
const calc = (w) => w.map((x, i) => [co[i], x]).filter(([, x]) => x).map(([k, x]) => `${this.paren(k)} \\times ${this.paren(x)}`).join(' + ');
const faux = [
[`$${vec(h)} \\notin F$ : un sous-espace contient tous les vecteurs.`, "Un sous-espace ne contient pas forcément tous les vecteurs de $\\mathbb{R}^3$ : une droite passant par l'origine en est un, et elle en laisse beaucoup dehors."],
cas === 'double' ? [`$u = ${vec(h)}$ est dans $F$, mais pas $2u$.`, 'Vérifie la première partie de la phrase : remplace les coordonnées de ce vecteur dans l\'équation de $F$.']
: ['$F$ contient une infinité de vecteurs.', 'Une droite passant par l\'origine contient aussi une infinité de vecteurs, et c\'est un sous-espace : cet argument ne prouve rien.'],
['$F$ est un plan, et un plan n\'est jamais un sous-espace de $\\mathbb{R}^3$.', 'Certains plans de $\\mathbb{R}^3$ sont des sous-espaces vectoriels. Être un plan ne suffit donc pas pour conclure.']
];
return Object.assign(this.makeMcq(
'L1-EV1', 1, "Caractérisation d'un SEV : Plan affine ne passant pas par l'origine",
"Tester le vecteur nul et la stabilité",
`L'ensemble $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${eq} = ${d}\\}$ n'est pas un sous-espace vectoriel de $\\mathbb{R}^3$. **Quelle justification est correcte ?**`,
bonne,
faux.map((x) => x[0]),
'Un sous-espace contient le vecteur nul. Il contient aussi le double de chacun de ses vecteurs, et la somme de deux de ses vecteurs.',
`Un vecteur est dans $F$ si $${eq}$ vaut $${d}$. Vérifie chaque vecteur cité.`,
cas === 'nul'
? `Pour $x = y = z = 0$, le premier membre vaut $0$, et non $${d}$ : le vecteur nul n'est pas dans $F$. Cela suffit. En revanche, un sous-espace peut très bien ne pas contenir $${vec(h)}$, contenir une infinité de vecteurs, ou être un plan : les plans passant par l'origine sont des sous-espaces.`
: cas === 'double'
? `$${calc(u)} = ${d}$, donc $u \\in F$. Pour $2u$, on trouve $2 \\times ${this.paren(d)} = ${2 * d} \\neq ${d}$, donc $2u \\notin F$ : $F$ n'est pas stable par multiplication par un réel. En revanche, $${vec(h)}$ n'est pas dans $F$ : on trouve $${phi(h)}$.`
: `$${calc(u)} = ${d}$ et $${calc(v)} = ${d}$, donc $u$ et $v$ sont dans $F$. Pour $u + v$, on trouve $${d} + ${this.paren(d)} = ${2 * d} \\neq ${d}$ : $F$ n'est pas stable par addition.`
), { keepMcq: true, fautes: faux.map(([a, m]) => ({ a, m })) });
} else if (p1Variant === 'hyperplan_sev') {
const a = this.randInt(1, 6);
const b = this.randInt(1, 6);
const c = this.randInt(1, 6);
const red = (v) => { const g = v.reduce((s, x) => (x ? this.gcd(s, Math.abs(x)) : s), 0) || 1; return v.map((x) => x / g + 0); };
const vec = (v) => `(${v.join(', ')})`;
const V = (l) => `Oui : $F = \\text{Vect}\\big(${l.map(vec).join(', ')}\\big)$`;
const dirs = [red([b, a, 0]), red([0, c, b]), red([-c, 0, a])];
const [u, v] = this.pickDistinct(dirs, 2);
const eq = this.poly([[a, 'x'], [-b, 'y'], [c, 'z']]);
const w = [a, -b, c];
const calc = (t) => t.map((x, i) => [w[i], x]).filter(([, x]) => x).map(([k, x]) => `${this.paren(k)} \\times ${this.paren(x)}`).join(' + ');
const oppose = (t) => { const i = t.findIndex((x) => x); return t.map((x, j) => (j === i ? -x : x)); };
const faux = [
[V([oppose(u), v]), 'Remplace les coordonnées du premier vecteur dans l\'équation de $F$ : trouves-tu bien $0$ ?'],
[V([this.randChoice([u, v])]), 'Un seul vecteur n\'engendre qu\'une droite. Quelle est la dimension d\'un ensemble de $\\mathbb{R}^3$ défini par une seule équation ?'],
this.randChoice([
['Non, car $(0, 0, 0) \\notin F$', 'Remplace $x$, $y$ et $z$ par $0$ dans l\'équation : est-elle vérifiée ?'],
["Non, car $F$ n'est pas stable par addition", 'Prends deux solutions et ajoute les deux égalités membre à membre : la somme est-elle encore une solution ?'],
[V([red([a, -b, c])]), 'Ce vecteur est formé des coefficients de l\'équation : il est orthogonal à $F$. Remplace ses coordonnées dans l\'équation pour le vérifier.']
])
];
return Object.assign(this.makeMcq(
'L1-EV1', 1, "Caractérisation d'un SEV : Hyperplan vectoriel",
"Reconnaître un sous-espace défini par une équation et en donner une famille génératrice",
`L'ensemble $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${eq} = 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^3$ ? Si oui, lequel ?`,
V([u, v]),
faux.map((x) => x[0]),
"Vérifie que $(0, 0, 0) \\in F$, puis la stabilité par addition et par multiplication par un réel.",
`$F$ est un plan : il faut deux vecteurs non colinéaires. Remplace leurs coordonnées dans $${eq}$.`,
`$(0, 0, 0) \\in F$. Si $${eq}$ s'annule pour deux vecteurs, il s'annule aussi pour toute combinaison linéaire de ces vecteurs : $F$ est un sous-espace vectoriel. C'est un plan, de dimension $2$.\n\nLes vecteurs $${vec(u)}$ et $${vec(v)}$ sont dans $F$, car $${calc(u)} = 0$ et $${calc(v)} = 0$. Ils ne sont pas colinéaires : ils engendrent $F$.`
), { keepMcq: true, fautes: faux.map(([a, m]) => ({ a, m })) });
} else if (p1Variant === 'cone_quadratique') {
const [k, l] = this.randChoice([[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 3], [5, 3], [1, 4], [3, 4], [5, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [7, 1], [1, 7], [7, 2], [2, 7]]), m = this.randInt(1, 2);
const co = (x) => (x === 1 ? '' : x);
const p = `(${k * m}, ${l * m})`, q = `(${k * m}, ${-l * m})`, eq = `${co(l * l)}x^2 - ${co(k * k)}y^2`;
return Object.assign(this.makeMcq(
'L1-EV1', 1, "Caractérisation d'un SEV : Condition quadratique",
"Tester la stabilité par addition sur un cône ou une réunion de droites",
`L'ensemble $F = \\{(x, y) \\in \\mathbb{R}^2 \\mid ${eq} = 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^2$ ?`,
`Non : $${p}$ et $${q}$ sont dans $F$, mais pas leur somme`,
[
"Oui, car $(0, 0) \\in F$",
`Non : $${p}$ est dans $F$, mais pas $2 \\times ${p}$`,
"Non, car $(0, 0) \\notin F$"
],
"Vérifie si la somme de deux éléments de $F$ reste toujours dans $F$.",
`Factorise : $${eq} = (${co(l)}x - ${co(k)}y)(${co(l)}x + ${co(k)}y)$. $F$ est une réunion de deux droites.`,
`$F$ est la réunion des droites $${co(l)}x = ${co(k)}y$ et $${co(l)}x = -${co(k)}y$. Il contient $(0, 0)$ et il est stable par multiplication par un réel. Mais $${p}$ et $${q}$ sont dans $F$, alors que leur somme $(${2 * k * m}, 0)$ n'y est pas : $${l === 1 ? '' : `${l * l} \\times `}${2 * k * m}^2 \\neq 0$. $F$ n'est donc pas un sous-espace vectoriel.`
), {
keepMcq: true, fautes: [
{ a: "Oui, car $(0, 0) \\in F$", m: "Contenir $(0, 0)$ est nécessaire, mais ne suffit pas : il faut aussi la stabilité par addition et par multiplication par un réel." },
{ a: `Non : $${p}$ est dans $F$, mais pas $2 \\times ${p}$`, m: "Quand on double les deux coordonnées, chaque carré est multiplié par $4$. L'équation reste-t-elle vérifiée ?" },
{ a: "Non, car $(0, 0) \\notin F$", m: "Remplace $x$ et $y$ par $0$ dans l'équation : est-elle vérifiée ?" }
]
});
} else if (p1Variant === 'quadrant_positif') {
const [s1, s2] = [this.randChoice([1, -1]), this.randChoice([1, -1])], [p, q] = [this.randInt(1, 6), this.randInt(1, 6)];
const demi = this.randInt(0, 1), eq = this.poly([[s1 * p, 'x'], [s2 * q, 'y']]);
const cond = demi ? `${eq} \\ge 0` : `x ${s1 > 0 ? '\\ge' : '\\le'} 0 \\text{ et } y ${s2 > 0 ? '\\ge' : '\\le'} 0`;
const u = `(${s1 * q}, ${s2 * p})`, mu = `(${-s1 * q}, ${-s2 * p})`;
return Object.assign(this.makeMcq(
'L1-EV1', 1, "Caractérisation d'un SEV : Inégalités et scalaires négatifs",
"Tester la stabilité par multiplication par un scalaire réel quelconque",
`L'ensemble $F = \\{(x, y) \\in \\mathbb{R}^2 \\mid ${cond}\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^2$ ?`,
`Non : $u = ${u}$ est dans $F$, mais pas $-u$`,
[
"Oui, car il contient $(0, 0)$ et il est stable par addition",
"Non, car $(0, 0) \\notin F$",
`Non : $u = ${mu}$ est dans $F$, mais pas $-u$`
],
"Un sous-espace vectoriel est stable par multiplication par tout réel, positif ou négatif.",
`Teste $${u}$ et $${mu}$ : lequel est dans $F$ ?`,
`$F$ contient $(0, 0)$ et il est stable par addition. Mais $${u} \\in F$, alors que $(-1) \\times ${u} = ${mu} \\notin F$ : $F$ n'est pas stable par multiplication par un réel négatif. Ce n'est pas un sous-espace vectoriel.`
), {
keepMcq: true, fautes: [
{ a: "Oui, car il contient $(0, 0)$ et il est stable par addition", m: "Ces deux propriétés sont vraies, mais elles ne suffisent pas. Quelle autre stabilité un sous-espace vectoriel doit-il avoir ?" },
{ a: "Non, car $(0, 0) \\notin F$", m: "Remplace $x$ et $y$ par $0$ dans la condition qui définit $F$ : est-elle vérifiée ?" },
{ a: `Non : $u = ${mu}$ est dans $F$, mais pas $-u$`, m: "Vérifie la première partie de la phrase : les coordonnées de ce vecteur $u$ respectent-elles la condition qui définit $F$ ?" }
]
});
} else if (p1Variant === 'systeme_homogene') {
const a = this.randNonZero(-5, 5), b = this.randNonZero(-5, 5);
const [e1, e2] = [this.poly([[1, 'x'], [-a, 'y']]), this.poly([[1, 'y'], [b, 'z']])];
const V = (l) => `Oui : c'est la droite $\\text{Vect}\\big((${l.join(', ')})\\big)$`;
const remplace = 'Remplace les trois coordonnées dans les deux équations : ce vecteur doit vérifier l\'une et l\'autre.';
const faux = [
[V([a * b, b, 1]), remplace],
[b === 1 ? V([a, -b, 1]) : b === -1 ? V([a, 1, 0]) : this.randChoice([V([a, 1, b]), V([a, -b, 1])]), remplace],
this.randChoice([
["Non, car il y a deux équations pour trois inconnues", 'Le nombre d\'équations ne décide de rien. Teste le vecteur nul, la somme de deux solutions et le produit d\'une solution par un réel.'],
["Non, car une droite n'est jamais un sous-espace vectoriel", 'Prends la droite engendrée par un vecteur non nul : contient-elle le vecteur nul et toutes les combinaisons linéaires de ses vecteurs ?']
])
];
return Object.assign(this.makeMcq(
'L1-EV1', 1, "Caractérisation d'un SEV : Intersection de deux hyperplans",
"Reconnaître l'ensemble des solutions d'un système linéaire homogène",
`L'ensemble $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${e1} = 0 \\text{ et } ${e2} = 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^3$ ?`,
V([-a * b, -b, 1]),
faux.map((x) => x[0]),
"L'intersection de deux sous-espaces vectoriels est toujours un sous-espace vectoriel.",
"Exprime $y$, puis $x$, en fonction de $z$.",
`Chaque équation définit un plan passant par l'origine : $F$ est l'intersection de deux sous-espaces, donc un sous-espace.\n\nLa seconde équation donne $y = ${this.poly([[-b, 'z']])}$, et la première $x = ${this.poly([[a, 'y']])} = ${this.poly([[-a * b, 'z']])}$. Donc $F = \\text{Vect}\\big((${-a * b}, ${-b}, 1)\\big)$ : c'est une droite.`
), { keepMcq: true, fautes: faux.map(([a, m]) => ({ a, m })) });
} else {
const a = this.randInt(-4, 4), c = this.randChoice([0, 0, this.randNonZero(-5, 5), this.randNonZero(-5, 5)]);
const der = this.randInt(0, 1), g = der ? "f'" : 'f', oui = c === 0;
const O = `Oui, car la fonction nulle convient et $f \\mapsto ${g}(${a})$ est linéaire`, N = `Non, car la fonction nulle vérifie $${g}(${a}) = 0$, et non $${g}(${a}) = ${c || 1}$`;
return Object.assign(this.makeMcq(
'L1-EV1', 1, "Caractérisation d'un SEV : Espace de fonctions dérivables",
"Tester la fonction nulle et la stabilité par combinaison linéaire",
`Soit $E = \\mathcal{C}^1(\\mathbb{R}, \\mathbb{R})$ l'espace vectoriel des fonctions de classe $\\mathcal{C}^1$. L'ensemble $F = \\{f \\in E \\mid ${g}(${a}) = ${c}\\}$ est-il un sous-espace vectoriel de $E$ ?`,
oui ? O : N,
[
oui ? `Non, car la condition ne porte que sur le point $${a}$` : O,
"Non, car une fonction dérivable n'est pas un vecteur",
"Oui, mais seulement pour les fonctions polynomiales"
],
"Vérifie d'abord si la fonction nulle est dans $F$.",
`Que vaut $(\\lambda f + \\mu g)${der ? "'" : ''}(${a})$ ?`,
oui
? `La fonction nulle est dans $F$. Pour $f, g \\in F$ et $\\lambda, \\mu \\in \\mathbb{R}$, on a $(\\lambda f + \\mu g)${der ? "'" : ''}(${a}) = \\lambda ${g}(${a}) + \\mu ${der ? "g'" : 'g'}(${a}) = 0$, donc $\\lambda f + \\mu g \\in F$. $F$ est un sous-espace vectoriel de $E$.`
: `Pour la fonction nulle, on trouve $0$ au lieu de $${c}$ : elle n'est pas dans $F$. Or tout sous-espace contient le vecteur nul. $F$ n'est donc pas un sous-espace vectoriel.`
), {
keepMcq: true, fautes: [
{ a: oui ? `Non, car la condition ne porte que sur le point $${a}$` : O, m: oui ? 'Une condition en un seul point peut définir un sous-espace. Teste la fonction nulle, puis une combinaison linéaire de deux fonctions de $F$.' : 'La fonction nulle vaut $0$ en tout point, et sa dérivée aussi : vérifie-t-elle vraiment la condition ?' },
{ a: "Non, car une fonction dérivable n'est pas un vecteur", m: "Un vecteur est un élément d'un espace vectoriel. Ici, $E$ est un espace de fonctions : ses vecteurs sont des fonctions." },
{ a: "Oui, mais seulement pour les fonctions polynomiales", m: "Être un sous-espace est une propriété de l'ensemble $F$ tout entier : elle ne dépend pas de la fonction choisie dans $F$." }
]
});
}
} else if (tier === 2) {
const p2Variant = this.randChoice(['famille_r3_sans_zero_liee', 'famille_r3_sans_zero_libre', 'famille_4_vecteurs_r3', 'famille_r2_sans_zero', 'rang_matrice_sans_zero']);
if (p2Variant === 'famille_r3_sans_zero_liee') {
const lie = this.randInt(0, 2) > 0;
let uu; let vv; let ww; let al; let be; let z;
do {
uu = [0, 1, 2].map(() => this.randNonZero(-3, 4));
vv = [0, 1, 2].map(() => this.randNonZero(-3, 4));
al = this.randChoice([1, 1, 2, -1, 3]); be = this.randChoice([1, 2, -1, -2]);
ww = uu.map((x, k) => al * x + be * vv[k]);
z = ww[2];
if (!lie) ww[2] += this.randChoice([-2, -1, 1, 2]);
} while (ww.includes(0) || uu[0] * vv[1] === uu[1] * vv[0]);
const vec = (v) => `(${v.join(', ')})`;
const R = (p, q) => `Liée, car $w = ${this.poly([[p, 'u'], [q, 'v']])}$`;
const L = "Libre : $w$ n'est pas combinaison linéaire de $u$ et $v$, qui ne sont pas colinéaires";
return Object.assign(this.makeMcq(
'L1-EV1', 2, "Liberté d'une famille de vecteurs sans composante nulle dans $\\mathbb{R}^3$",
"Détecter une dépendance linéaire sans composante nulle",
`Dans $\\mathbb{R}^3$, on donne $u = ${vec(uu)}$, $v = ${vec(vv)}$ et $w = ${vec(ww)}$. La famille $\\mathcal{F} = (u, v, w)$ est-elle libre ou liée ?`,
lie ? R(al, be) : L,
[lie ? L : R(al, be), R(be, al), R(al, -be), "Libre, car aucun des vecteurs ne contient de coordonnée nulle"],
"Cherche des réels $a$ et $b$ tels que $w = au + bv$.",
"Les deux premières coordonnées donnent $a$ et $b$. Contrôle ensuite la troisième.",
`$u$ et $v$ ne sont pas colinéaires. On cherche $w = au + bv$ : les deux premières coordonnées donnent $a = ${al}$ et $b = ${be}$, et c'est la seule possibilité. La troisième coordonnée de $${this.poly([[al, 'u'], [be, 'v']])}$ est $${z}$. ${lie ? `C'est bien celle de $w$ : la famille est liée.` : `Celle de $w$ est $${ww[2]}$ : $w$ n'est pas combinaison linéaire de $u$ et $v$, donc la famille est libre.`}`
), {
keepMcq: true, fautes: [
{ a: "Libre, car aucun des vecteurs ne contient de coordonnée nulle", m: 'L\'absence de zéro dans les coordonnées ne dit rien sur la liberté : $(1, 1, 1)$ et $(2, 2, 2)$ forment une famille liée.' },
...(lie ? [{ a: L, m: 'Les deux premières coordonnées donnent $a$ et $b$ dans $w = au + bv$. Contrôle la troisième avec ces valeurs : que trouves-tu ?' }] : []),
...[lie ? '' : R(al, be), R(be, al), R(al, -be)].filter((a) => a && a !== (lie ? R(al, be) : L)).map((a) => ({ a, m: 'Calcule les trois coordonnées de cette combinaison de $u$ et de $v$ : retrouves-tu $w$ à chaque fois ?' }))
]
});
} else if (p2Variant === 'famille_r3_sans_zero_libre') {
let a3; let b3; let c3; let d3;
do {
a3 = [0, 1, 2].map(() => this.randNonZero(-3, 3));
b3 = [0, 1, 2].map(() => this.randNonZero(-3, 3));
c3 = [0, 1, 2].map(() => this.randNonZero(-3, 3));
d3 = a3[0] * (b3[1] * c3[2] - b3[2] * c3[1]) - a3[1] * (b3[0] * c3[2] - b3[2] * c3[0]) + a3[2] * (b3[0] * c3[1] - b3[1] * c3[0]);
} while (d3 === 0);
const tripletsLibres = [{ u: `(${a3.join(', ')})`, v: `(${b3.join(', ')})`, w: `(${c3.join(', ')})`, det: String(d3) }];
const choice = this.randChoice(tripletsLibres);
return this.makeMcq(
'L1-EV1', 2, "Base de $\\mathbb{R}^3$ et liberté sans composante nulle",
"Calculer le déterminant d'une famille de 3 vecteurs dans $\\mathbb{R}^3$",
`Dans $\\mathbb{R}^3$, on donne $u = ${choice.u}$, $v = ${choice.v}$ et $w = ${choice.w}$. La famille $\\mathcal{F} = (u, v, w)$ est-elle une base de $\\mathbb{R}^3$ ?`,
`Oui, c'est une famille libre (car $\\det(u, v, w) = ${choice.det} \\neq 0$) de 3 vecteurs dans un espace de dimension 3`,
[
"Non, car 3 vecteurs ne peuvent jamais engendrer $\\mathbb{R}^3$",
`Non, elle est liée car $\\det(u, v, w) = 0$`,
"Génératrice mais non libre"
],
"Forme la matrice des coordonnées colonnes et calcule son déterminant.",
"Dans un espace de dimension $n$, toute famille libre de $n$ vecteurs est une base.",
`On calcule le déterminant de la matrice formée par ces trois vecteurs colonnes : $\\det(u, v, w) = ${choice.det} \\neq 0$. Les vecteurs sont linéairement indépendants : la famille est libre. Comme $\\text{Card}(\\mathcal{F}) = 3 = \\dim(\\mathbb{R}^3)$, c'est une base de $\\mathbb{R}^3$.`
);
} else if (p2Variant === 'famille_4_vecteurs_r3') {
const r = this.randInt(1, 3), nz = (n) => this.randNonZero(-n, n);
const comb = (l, B) => B[0].map((_, i) => l.reduce((s, k, j) => s + k * B[j][i], 0));
const vec = (v) => `(${v.join(', ')})`;
let base; let rel; let F;
do {
base = [[nz(3), this.randInt(-3, 3), nz(3)], [0, nz(3), this.randInt(-3, 3)], [0, 0, nz(4)]].slice(0, r);
rel = Array.from({ length: 4 - r }, () => (r === 1 ? [nz(4)] : [nz(2), nz(2)]));
F = base.concat(rel.map((l) => comb(l, base.slice(0, 2))));
} while (new Set(F.map(vec)).size < 4 || F.some((v) => v.some((x) => Math.abs(x) > 12)));
const A = (k) => `Liée, de rang $${k}$`;
const dit = rel.map((l, i) => `$${vec(F[r + i])} = ${l.map((k, j) => `${j && k > 0 ? '+ ' : ''}${k < 0 ? (j ? '- ' : '-') : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}${vec(base[j])}`).join(' ')}$`);
return Object.assign(this.makeMcq(
'L1-EV1', 2, "Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$",
"Utiliser qu'une famille de plus de $n$ vecteurs de $\\mathbb{R}^n$ est liée, puis chercher son rang",
`Soit la famille de 4 vecteurs $\\mathcal{F} = \\{${this.shuffleArray(F.slice()).map(vec).join(',$ $')}\\}$ dans $\\mathbb{R}^3$. Est-elle libre ou liée ? Quel est son rang ?`,
A(r),
[1, 2, 3].filter((k) => k !== r).map(A).concat('Libre, de rang $4$'),
'Une famille libre de $\\mathbb{R}^3$ a au plus $3$ vecteurs.',
'Pour le rang, commence par les vecteurs qui ont des coordonnées nulles, puis cherche si les autres en sont des combinaisons linéaires.',
`Quatre vecteurs dans un espace de dimension $3$ forment toujours une famille liée.\n\nPour le rang : ${r === 1 ? 'tous les vecteurs sont colinéaires' : `$${base.map(vec).join('$, $')}$ forment une famille libre (système échelonné)`}, et ${dit.join(', ')}. Le rang est donc $${r}$${r === 3 ? ' : la famille engendre $\\mathbb{R}^3$' : ''}.`
), {
keepMcq: true, fautes: [
{ a: 'Libre, de rang $4$', m: 'Dans $\\mathbb{R}^3$, une famille libre a au plus trois vecteurs. Combien y en a-t-il ici ?' },
...[1, 2, 3].filter((k) => k !== r).map((k) => ({ a: A(k), m: 'Le rang est le plus grand nombre de vecteurs qui forment une famille libre. Écarte un à un ceux qui sont combinaisons linéaires des autres.' }))
]
});
} else if (p2Variant === 'famille_r2_sans_zero') {
const isLibre = this.randChoice([true, false]);
let u, v, detVal, justif;
if (isLibre) {
const a = this.randChoice([2, 3]);
const b = this.randChoice([1, -2]);
const c = this.randChoice([1, 2]);
const d = this.randChoice([4, 5]);
u = `(${a}, ${b})`;
v = `(${c}, ${d})`;
const det = a * d - b * c;
detVal = det;
justif = `Libre et forme une base de $\\mathbb{R}^2$ car $\\det(u, v) = ${det} \\neq 0$`;
} else {
const a = this.randChoice([2, 3]);
const b = this.randChoice([1, -2]);
const k = this.randChoice([-2, 2, -3]);
u = `(${a}, ${b})`;
v = `(${a * k}, ${b * k})`;
detVal = 0;
justif = `Liée car les deux vecteurs sont colinéaires ($v = ${k}u$)`;
}
return this.makeMcq(
'L1-EV1', 2, "Liberté de deux vecteurs dans $\\mathbb{R}^2$ sans coordonnées nulles",
"Tester la colinéarité et le déterminant dans $\\mathbb{R}^2$",
`Dans $\\mathbb{R}^2$, on donne $u = ${u}, v = ${v}$. La famille $\\mathcal{F} = (u, v)$ est-elle libre ou liée ?`,
justif,
isLibre ? [
"Liée, car $u$ et $v$ ne contiennent aucun zéro",
"Liée, car le produit scalaire est non nul",
"Génératrice sans être libre"
] : [
"Libre, car aucun des vecteurs n'est nul",
"Libre, car ils appartiennent au plan $\\mathbb{R}^2$",
"Base orthonormée de $\\mathbb{R}^2$"
],
"Dans $\\mathbb{R}^2$, deux vecteurs sont liés si et seulement s'ils sont colinéaires (l'un multiple de l'autre).",
"Calcule le déterminant $ad - bc$.",
isLibre
? `Le déterminant est $\\det(u, v) = ${detVal} \\neq 0$. Les vecteurs ne sont pas colinéaires : la famille est libre. Comme $\\text{Card} = 2 = \\dim(\\mathbb{R}^2)$, c'est une base.`
: `On a directement ${justif.replace(/^Liée car les deux vecteurs sont colinéaires \(/, '').replace(/\)$/, '')}, donc les deux vecteurs sont colinéaires : $\\det(u, v) = 0$. La famille est donc liée.`
);
} else {
return this.makeMcq(
'L1-EV1', 2, "Rang d'une matrice $3 \\times 3$ sans coefficients nuls",
"Déterminer le rang par combinaison de lignes",
"Quel est le rang dans $\\mathbb{R}$ de la matrice sans aucun zéro $M = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 3 \\\\ 3 & 3 & 4 \\end{pmatrix}$ ?",
"$\\text{rg}(M) = 2$ car la ligne 3 est égale à $L_1 + L_2$",
[
"$\\text{rg}(M) = 3$ car tous les coefficients sont non nuls",
"$\\text{rg}(M) = 1$",
"$\\text{rg}(M) = 0$"
],
"Observe les lignes : y a-t-il une relation linéaire directe entre elles ?",
"$L_1 + L_2 = (1+2, 2+1, 1+3) = (3, 3, 4) = L_3$.",
"On remarque immédiatement que $L_3 = L_1 + L_2$. La troisième ligne est donc superflue. Comme $L_1$ et $L_2$ ne sont pas proportionnelles, le sous-espace engendré par les lignes est de dimension 2. Ainsi, $\\text{rg}(M) = 2$."
);
}
} else if (tier === 3) {
const p3Variant = this.randChoice(['base_hyperplan', 'base_droite_inter', 'supplementaire_somme_directe', 'dimension_vect_poly', 'intersection_plans_distincts']);
if (p3Variant === 'base_hyperplan') {
const a = this.randChoice([2, 3]);
const b = this.randChoice([1, -1]);
return this.makeMcq(
'L1-EV1', 3, "Base et dimension d'un plan vectoriel de $\\mathbb{R}^3$",
"Déterminer une base et la dimension d'un sous-espace défini par une équation",
`Quelle est la dimension et une base du sous-espace $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x - ${a}y + z = 0\\}$ ?`,
`$\\dim(F) = 2$, de base $\\mathcal{B} = \\{(${a}, 1, 0), (-1, 0, 1)\\}$`,
[
`$\\dim(F) = 1$, de base $\\mathcal{B} = \\{(1, -${a}, 1)\\}$`,
`$\\dim(F) = 3$, de base canonique de $\\mathbb{R}^3$`,
`$\\dim(F) = 2$, de base $\\mathcal{B} = \\{(1, 1, 1), (0, 0, 0)\\}$`
],
"Exprime l'une des variables en fonction des deux autres : $x = " + a + "y - z$.",
"Décompose le vecteur générique $(x, y, z) = y(" + a + ", 1, 0) + z(-1, 0, 1)$.",
`Tout vecteur de $F$ vérifie $x = ${a}y - z$. Ainsi $(x, y, z) = (${a}y - z, y, z) = y(${a}, 1, 0) + z(-1, 0, 1)$. Les deux vecteurs générateurs ne sont pas colinéaires, ils forment une famille libre. Donc $\\dim(F) = 2$ et $\\mathcal{B} = \\{(${a}, 1, 0), (-1, 0, 1)\\}$ est une base de $F$.`
);
} else if (p3Variant === 'base_droite_inter') {
return this.makeMcq(
'L1-EV1', 3, "Dimension d'une intersection de deux plans indépendants",
"Résoudre un système homogène de deux équations dans $\\mathbb{R}^3$",
"Quelle est la dimension et un vecteur directeur de la droite $D = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + y - z = 0 \\text{ et } 2x - y + z = 0\\}$ ?",
"$\\dim(D) = 1$, dirigée par le vecteur $(0, 1, 1)$",
[
["$\\dim(D) = 2$, engendrée par deux plans", "Deux plans vectoriels distincts se coupent en un ensemble plus petit qu'un plan : que donne la somme des deux équations ?"],
["$\\dim(D) = 1$, dirigée par $(1, 1, 1)$", "Contrôle : le vecteur $(1, 1, 1)$ ne vérifie pas la seconde équation, car $2 - 1 + 1 = 2$."],
["$\\dim(D) = 0$, réduite au singleton $\\{(0, 0, 0)\\}$", "Avec deux équations seulement pour trois inconnues, un système homogène a toujours des solutions non nulles."]
],
"Additionne les deux équations pour éliminer $y$ et $z$ : $(x+y-z) + (2x-y+z) = 3x = 0$.",
"En déduire $x = 0$, puis $y = z$.",
"En sommant les deux équations, on obtient $3x = 0 \\implies x = 0$. En injectant $x=0$ dans la première équation, il vient $y = z$. Ainsi tout vecteur s'écrit $(0, y, y) = y(0, 1, 1)$. L'espace $D$ est la droite vectorielle $\\text{Vect}((0, 1, 1))$, de dimension $3 - 2 = 1$."
);
} else if (p3Variant === 'supplementaire_somme_directe') {
return this.makeMcq(
'L1-EV1', 3, "Sous-espaces supplémentaires et somme directe dans $\\mathbb{R}^3$",
"Vérifier la condition $F \\oplus D = \\mathbb{R}^3$ via $\\dim F + \\dim D = 3$ et $F \\cap D = \\{0\\}$",
"Soit le plan vectoriel $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + y + z = 0\\}$. Pour lequel des vecteurs suivants la droite $D = \\text{Vect}(u)$ vérifie-t-elle $F \\oplus D = \\mathbb{R}^3$ ?",
"$u = (1, 1, 1)$",
[
"$u = (1, -1, 0)$",
"$u = (2, -1, -1)$",
"Aucun de ces vecteurs"
],
"Pour qu'une droite $D = \\text{Vect}(u)$ soit supplémentaire d'un plan $F$ dans $\\mathbb{R}^3$, il faut et suffit que $u \\notin F$.",
"Pour chaque vecteur proposé, teste si la somme de ses coordonnées est nulle.",
"Comme $\\dim(F) = 2$ et $\\dim(D) = 1$, $\\dim(F) + \\dim(D) = 3 = \\dim(\\mathbb{R}^3)$. Pour que la somme soit directe, il faut et suffit que $F \\cap D = \\{0\\}$, ce qui équivaut à ce que le vecteur directeur $u$ n'appartienne pas à $F$. Pour $u = (1, 1, 1)$, $1+1+1 = 3 \\neq 0$, donc $u \\notin F$. Ainsi $F \\oplus \\text{Vect}((1, 1, 1)) = \\mathbb{R}^3$."
);
} else if (p3Variant === 'dimension_vect_poly') {
return this.makeMcq(
'L1-EV1', 3, "Dimension d'un sous-espace de polynômes $\\mathbb{R}_n[X]$",
"Calculer la dimension d'un sous-espace engendré par des polynômes",
"Dans l'espace $\\mathbb{R}_2[X]$, quelle est la dimension du sous-espace $G = \\text{Vect}(X^2 - 1, \\, X + 1, \\, X^2 + X)$ ?",
"$\\dim(G) = 2$, car $X^2 + X = (X^2 - 1) + (X + 1)$",
[
"$\\dim(G) = 3$, car il y a 3 polynômes non nuls",
"$\\dim(G) = 1$",
"$\\dim(G) = 4$"
],
"Examine si l'un des polynômes est combinaison linéaire des deux autres.",
"$(X^2 - 1) + (X + 1) = X^2 + X$.",
"On observe que le troisième polynôme est la somme exacte des deux premiers : $(X^2 - 1) + (X + 1) = X^2 + X$. La famille est liée. Les deux premiers polynômes $X^2 - 1$ et $X + 1$ ne sont pas proportionnels (degrés différents 2 et 1), ils forment donc une famille libre. D'où $\\dim(G) = 2$."
);
} else {
return this.makeMcq(
'L1-EV1', 3, "Intersection de deux plans vectoriels distincts",
"Relier la formule de Grassmann à l'intersection de sous-espaces",
"Soient $P_1$ et $P_2$ deux plans vectoriels distincts de $\\mathbb{R}^3$. Quelle est la dimension de leur intersection $P_1 \\cap P_2$ ?",
"$\\dim(P_1 \\cap P_2) = 1$ (droite vectorielle)",
[
"$\\dim(P_1 \\cap P_2) = 0$ (réduite au vecteur nul)",
"$\\dim(P_1 \\cap P_2) = 2$",
"$\\dim(P_1 \\cap P_2) = 3$"
],
"Utilise la formule de Grassmann : $\\dim(P_1 \\cap P_2) = \\dim(P_1) + \\dim(P_2) - \\dim(P_1 + P_2)$.",
"Comme $P_1 \\neq P_2$ et $P_1 \\subset P_1 + P_2 \\subset \\mathbb{R}^3$, $\\dim(P_1 + P_2) = 3$.",
"Comme les plans sont distincts, la somme $P_1 + P_2$ contient strictement un plan, donc $\\dim(P_1 + P_2) = 3$. D'après la formule de Grassmann : $\\dim(P_1 \\cap P_2) = 2 + 2 - 3 = 1$. L'intersection de deux plans vectoriels distincts dans $\\mathbb{R}^3$ est toujours une droite vectorielle."
);
}
} else {
const p4Variant = this.randChoice(['grassmann_r4', 'hyperplans_inter_codim', 'matrices_sym_antisym', 'somme_directe_3_sev', 'degres_echelonnes']);
if (p4Variant === 'grassmann_r4') {
return this.makeMcq(
'L1-EV1', 4, "Formule de Grassmann dans $\\mathbb{R}^4$",
"Déterminer la dimension d'une intersection de deux hyperplans dans $\\mathbb{R}^4$",
"Soient $F$ et $G$ deux sous-espaces vectoriels distincts de dimension 3 dans $\\mathbb{R}^4$. Que vaut la dimension de $F \\cap G$ ?",
"$\\dim(F \\cap G) = 2$",
[
"$\\dim(F \\cap G) = 3$",
"$\\dim(F \\cap G) = 1$",
"$\\dim(F \\cap G) = 0$"
],
"Applique Grassmann : $\\dim(F \\cap G) = \\dim(F) + \\dim(G) - \\dim(F + G)$.",
"Comme $F \\neq G$ et $\\dim(F) = 3$, la somme $F + G$ est de dimension strictement supérieure à 3, donc $\\dim(F + G) = 4$.",
"Puisque $F \\neq G$ et $\\dim(F) = 3$, l'espace somme $F + G$ contient strictement $F$, donc $\\dim(F + G) > 3$. Comme $F + G \\subset \\mathbb{R}^4$, on a nécessairement $\\dim(F + G) = 4$. D'après la formule de Grassmann : $\\dim(F \\cap G) = 3 + 3 - 4 = 2$."
);
} else if (p4Variant === 'hyperplans_inter_codim') {
return this.makeMcq(
'L1-EV1', 4, "Intersection de deux hyperplans distincts en dimension $n$",
"Généraliser la codimension d'un hyperplan vectoriel",
"Soit $E$ un espace vectoriel de dimension finie $n \\ge 3$. Si $H_1$ et $H_2$ sont deux hyperplans distincts de $E$, quelle est la dimension de $H_1 \\cap H_2$ ?",
"$\\dim(H_1 \\cap H_2) = n - 2$",
[
"$\\dim(H_1 \\cap H_2) = n - 1$",
"$\\dim(H_1 \\cap H_2) = 1$",
"$\\dim(H_1 \\cap H_2) = 0$"
],
"Par définition, un hyperplan dans un espace de dimension $n$ a pour dimension $n - 1$.",
"Applique la formule de Grassmann avec $\\dim(H_1 + H_2) = n$.",
"Un hyperplan a pour dimension $n - 1$. Comme $H_1 \\neq H_2$, la somme $H_1 + H_2$ est un sous-espace contenant strictement $H_1$, donc $\\dim(H_1 + H_2) = n$. Par la formule de Grassmann : $\\dim(H_1 \\cap H_2) = (n - 1) + (n - 1) - n = n - 2$."
);
} else if (p4Variant === 'matrices_sym_antisym') {
return this.makeMcq(
'L1-EV1', 4, "Somme directe des matrices symétriques et antisymétriques",
"Démontrer que $\\mathcal{M}_n(\\mathbb{R}) = \\mathcal{S}_n(\\mathbb{R}) \\oplus \\mathcal{A}_n(\\mathbb{R})$",
"Dans $\\mathcal{M}_n(\\mathbb{R})$, quelles sont les dimensions respectives de l'espace des matrices symétriques $\\mathcal{S}_n(\\mathbb{R})$ et antisymétriques $\\mathcal{A}_n(\\mathbb{R})$ ?",
"$\\dim \\mathcal{S}_n = \\frac{n(n+1)}{2}$ et $\\dim \\mathcal{A}_n = \\frac{n(n-1)}{2}$, avec $\\mathcal{S}_n \\oplus \\mathcal{A}_n = \\mathcal{M}_n(\\mathbb{R})$",
[
"$\\dim \\mathcal{S}_n = n^2 - n$ et $\\dim \\mathcal{A}_n = n$",
"$\\dim \\mathcal{S}_n = \\frac{n^2}{2}$ et $\\dim \\mathcal{A}_n = \\frac{n^2}{2}$",
"$\\dim \\mathcal{S}_n = n$ et $\\dim \\mathcal{A}_n = n - 1$"
],
"Une matrice symétrique est déterminée par ses éléments diagonaux ($n$) et ses éléments strictement au-dessus ($\\frac{n(n-1)}{2}$).",
"Pour une matrice antisymétrique, la diagonale est obligatoirement nulle.",
"Pour une matrice symétrique, on choisit librement la diagonale ($n$ valeurs) et la partie triangulaire supérieure stricte ($\\frac{n(n-1)}{2}$), soit $n + \\frac{n(n-1)}{2} = \\frac{n(n+1)}{2}$. Pour une matrice antisymétrique, la diagonale est nulle et il reste $\\frac{n(n-1)}{2}$ coefficients. La somme de leurs dimensions vaut bien $\\frac{n(n+1)}{2} + \\frac{n(n-1)}{2} = n^2 = \\dim \\mathcal{M}_n(\\mathbb{R})$ et $\\mathcal{S}_n \\cap \\mathcal{A}_n = \\{0\\}$."
);
} else if (p4Variant === 'somme_directe_3_sev') {
return this.makeMcq(
'L1-EV1', 4, "Somme directe de 3 sous-espaces vectoriels",
"Comprendre le piège classique des intersections deux à deux",
"Soient $F_1, F_2, F_3$ trois sous-espaces vectoriels d'un espace $E$. Laquelle des conditions suivantes garantit que la somme $F_1 + F_2 + F_3$ est directe ?",
"$\\forall (x_1, x_2, x_3) \\in F_1 \\times F_2 \\times F_3, \\quad x_1 + x_2 + x_3 = 0 \\implies x_1 = x_2 = x_3 = 0$",
[
"$F_1 \\cap F_2 = \\{0\\}$, $F_2 \\cap F_3 = \\{0\\}$ et $F_1 \\cap F_3 = \\{0\\}$ (intersection deux à deux nulle)",
"$F_1 \\cap F_2 \\cap F_3 = \\{0\\}$",
"$\\dim(F_1) + \\dim(F_2) + \\dim(F_3) = \\dim(E)$ sans condition sur l'intersection"
],
"Attention : pour 3 sous-espaces ou plus, la nullité des intersections deux à deux $F_i \\cap F_j = \\{0\\}$ est INSUFFISANTE !",
"Pense à trois droites vectorielles distinctes de $\\mathbb{R}^2$ : elles se coupent deux à deux en $\\{0\\}$, mais leur somme n'est pas directe car leur somme est de dimension 2 et non $1+1+1=3$.",
"La condition $F_i \\cap F_j = \\{0\\}$ est un piège classique : 3 droites vectorielles distinctes de $\\mathbb{R}^2$ ont des intersections deux à deux réduites à $\\{0\\}$, mais leur somme n'est pas directe. La seule condition nécessaire et suffisante est l'unicité de la décomposition du vecteur nul : $x_1 + x_2 + x_3 = 0 \\implies x_1 = x_2 = x_3 = 0$."
);
} else {
return this.makeMcq(
'L1-EV1', 4, "Base de polynômes à degrés échelonnés",
"Justifier la liberté d'une famille de polynômes de degrés distincts",
"Soit $\\mathcal{P} = (P_0, P_1, \\dots, P_n)$ une famille de polynômes non nuls de $\\mathbb{R}_n[X]$ tels que $\\deg(P_k) = k$ pour tout $k \\in \\{0, 1, \\dots, n\\}$. Que peut-on affirmer ?",
"$\\mathcal{P}$ est toujours libre, et forme une base de $\\mathbb{R}_n[X]$",
[
"$\\mathcal{P}$ est toujours liée si $n \\ge 2$",
"$\\mathcal{P}$ est génératrice mais peut être liée selon les coefficients",
"$\\mathcal{P}$ est une base uniquement si tous les polynômes sont unitaires"
],
"Considère une combinaison linéaire nulle $\\sum_{k=0}^n \\lambda_k P_k = 0$ et examine le terme de plus haut degré.",
"Si les $\\lambda_k$ n'étaient pas tous nuls, le terme de degré maximal ne pourrait pas s'annuler.",
"Soit $\\sum_{k=0}^n \\lambda_k P_k = 0$. Si les coefficients n'étaient pas tous nuls, soit $m = \\max\\{k \\mid \\lambda_k \\neq 0\\}$. Alors $\\deg\\left(\\sum_{k=0}^n \\lambda_k P_k\\right) = \\deg(\\lambda_m P_m) = m$, ce qui contredit que la somme est le polynôme nul. La famille est donc libre. Comme elle compte $n+1$ polynômes et que $\\dim \\mathbb{R}_n[X] = n+1$, c'est une base."
);
}
}
},
_L1EV1_t1() {
if (Math.random() < 0.5) {
const p = this.randInt(-4, 4); const q = this.randInt(-4, 4);
const x = this.randNonZero(-5, 5); const y = this.randNonZero(-5, 5);
const lam = x * p + y * q;
const L = (v) => `$\\lambda = ${v}$`;
return this._L1x(this.makeMcq(
'L1-EV1', 1, 'Appartenance d\'un vecteur à un plan vectoriel',
'Écrire un vecteur comme combinaison linéaire',
`Dans $\\mathbb{R}^3$, on pose $u = (1, 0, ${p})$ et $v = (0, 1, ${q})$. Pour quelle valeur du réel $\\lambda$ le vecteur $w = (${x}, ${y}, \\lambda)$ appartient-il à $F = \\mathrm{Vect}(u, v)$ ?`,
L(lam),
[L(x * q + y * p), L(p + q), L(-lam), L(x * p - y * q), L(lam + 1)],
'Cherche des réels $\\alpha, \\beta$ tels que $w = \\alpha u + \\beta v$.',
'Les deux premières coordonnées imposent $\\alpha$ et $\\beta$ ; la troisième donne la condition.',
`$\\alpha u + \\beta v = (\\alpha, \\beta, ${this.poly([[p, '\\alpha'], [q, '\\beta']])})$. L'égalité avec $w$ impose $\\alpha = ${x}$ et $\\beta = ${y}$, puis $\\lambda = ${[[p, x], [q, y]].filter(([c]) => c).map(([c, v]) => `${this.paren(c)} \\times ${this.paren(v)}`).join(' + ') || '0'}${p || q ? ` = ${lam}` : ''}$.`
), String(lam), 'Saisir la valeur de λ (nombre entier).');
}
const a = this.randNonZero(-5, 5); const b = this.randInt(-5, 5); const c = this.randNonZero(-5, 5);
const k = this.randInt(2, 5); let e = this.randNonZero(-9, 9);
if (e % k === 0) e += e > 0 ? 1 : -1;
const M = (v) => `$m = ${v}$`;
const ans = this.frac(-e, k);
const lin = this.poly([[a, 'x'], [b, 'y'], [c, 'z']]);
const rhs = this.poly([[k, 'm'], [e, '']]);
return this._L1x(this.makeMcq(
'L1-EV1', 1, 'Sous-espace défini par une équation à paramètre',
'Utiliser qu\'un sous-espace vectoriel contient le vecteur nul',
`Pour $m \\in \\mathbb{R}$, on pose $F_m = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${lin} = ${rhs}\\}$. Pour quelle valeur de $m$ l'ensemble $F_m$ est-il un sous-espace vectoriel de $\\mathbb{R}^3$ ?`,
M(ans),
[[M(this.frac(e, k)), `Contrôler le signe : pour cette valeur de $m$, le second membre $${rhs}$ est-il nul ?`], [M(this.frac(-k, e)), 'La fraction est inversée : reprendre la dernière division, par le coefficient de $m$.'], [M(String(-e)), `Il reste à diviser par $${k}$, le coefficient de $m$ dans le second membre.`], [M('0'), `Pour $m = 0$, le second membre vaut $${e}$ : le vecteur nul vérifie-t-il alors l'équation ?`]],
'Un sous-espace vectoriel contient toujours le vecteur nul.',
'Remplace $(x, y, z)$ par $(0, 0, 0)$ dans l\'équation.',
`Si $F_m$ est un sous-espace, $(0, 0, 0) \\in F_m$, d'où $${rhs} = 0$, soit $m = ${ans}$. Réciproquement, pour cette valeur, $F_m$ est le noyau de la forme linéaire non nulle $(x, y, z) \\mapsto ${lin}$ : c'est bien un sous-espace (un plan vectoriel).`
), this._L1in([-e, k]), 'Saisir la valeur de m (fraction acceptée).');
},
_L1EV1_dim() {
const fam = this.randChoice(['vect', 'vect', 'syst', 'poly']);
const D = (v) => `$\\dim = ${v}$`;
if (fam === 'vect') {
const target = this.randInt(1, 3);
const rv = () => [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
let u; let v; let w; let r; let al; let be;
do {
u = rv(); v = rv();
al = this.randNonZero(-2, 2); be = this.randNonZero(-2, 2);
if (target === 1) { v = u.map((x) => al * x); w = u.map((x) => be * x); }
else if (target === 2) w = u.map((x, i) => al * x + be * v[i]);
else w = rv();
r = this._L1rank([u, v, w]);
} while (r !== target || u.every((x) => x === 0) || new Set([u, v, w].map(String)).size < 3);
const vec = (x) => `(${x.join(', ')})`;
return this.makeMcq(
'L1-EV1', 3, "Dimension d'un sous-espace engendré",
'Calculer le rang d\'une famille de vecteurs',
`Dans $\\mathbb{R}^3$, quelle est la dimension de $F = \\text{Vect}(u, v, w)$ avec $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$ ?`,
D(r), [1, 2, 3, 0].filter((x) => x !== r).map(D),
'La dimension de $\\text{Vect}(u, v, w)$ est le rang de la famille $(u, v, w)$.',
'Cherche des relations de colinéarité ou de dépendance linéaire (pivot de Gauss).',
r === 3
? `Le déterminant de $(u, v, w)$ vaut $${u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])} \\neq 0$ : la famille est libre, donc $\\dim F = 3$ et $F = \\mathbb{R}^3$.`
: r === 2 ? `$u$ et $v$ ne sont pas colinéaires et $w = ${this.poly([[al, 'u'], [be, 'v']])}$ : la famille $(u, v)$ est une base de $F$, donc $\\dim F = 2$.` : `$v = ${this.poly([[al, 'u']])}$ et $w = ${this.poly([[be, 'u']])}$ avec $u \\neq 0$ : $F = \\text{Vect}(u)$ est une droite, $\\dim F = 1$.`
);
}
if (fam === 'syst') {
const vis = this.randInt(1, 3), nb = vis === 3 || this.randInt(0, 2) ? 3 : 2;
const rv = () => [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
let rows; let rk; let c;
do {
rows = [rv(), rv(), rv()].slice(0, nb);
c = [this.randNonZero(-2, 2), this.randNonZero(-2, 2)];
if (vis === 1) rows = rows.map((r, i) => (i ? rows[0].map((x) => (i === 1 ? c[0] : c[1] === c[0] ? -c[0] : c[1]) * x) : r));
if (vis === 2 && nb === 3) rows[2] = rows[0].map((x, i) => c[0] * x + c[1] * rows[1][i]);
rk = this._L1rank(rows);
} while (rk !== vis || rows.some((r) => r.every((x) => x === 0) || r.some((x) => Math.abs(x) > 9)) || new Set(rows.map(String)).size < nb);
const eq = (r) => `${this.poly([[r[0], 'x'], [r[1], 'y'], [r[2], 'z']])} = 0`;
const L = (i) => `L_${i + 1}`;
const pourquoi = rk === 1 ? 'les équations sont toutes proportionnelles à la première' : nb === 2 ? 'les deux équations ne sont pas proportionnelles'
: rk === 2 ? `$${L(2)} = ${this.poly([[c[0], L(0)], [c[1], L(1)]])}$, et les deux premières équations ne sont pas proportionnelles` : 'aucune des trois équations n\'est combinaison linéaire des autres';
return Object.assign(this.makeMcq(
'L1-EV1', 3, "Dimension de l'ensemble des solutions d'un système homogène",
'Utiliser $\\dim \\text{Ker} = n - \\text{rg}$',
`Quelle est la dimension du sous-espace $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${rows.map(eq).join(' \\text{ et } ')}\\}$ ?`,
D(3 - rk), [0, 1, 2, 3].filter((x) => x !== 3 - rk).map(D),
'La dimension de $F$ est $3 - r$, où $r$ est le rang du système.',
nb === 2 ? 'Les deux équations sont-elles proportionnelles ?' : 'L\'une des équations est-elle combinaison linéaire des autres ?',
`Le système est de rang $${rk}$ : ${pourquoi}. Donc $\\dim F = 3 - ${rk} = ${3 - rk}$ ${rk === 1 ? '(un plan)' : rk === 2 ? '(une droite)' : '(le vecteur nul seulement)'}.`
), { fautes: [{ a: D(rk), m: 'C\'est le rang du système, et non la dimension de l\'ensemble de ses solutions. Quel théorème relie les deux ?' }] });
}
const n = this.randInt(2, 6);
const a = this.randInt(-3, 3);
let b = this.randInt(-3, 3);
if (b === a) b = a + 1;
const kind = this.randChoice(['one', 'two', 'double']);
const cond = kind === 'one' ? `P(${a}) = 0` : kind === 'two' ? `P(${a}) = P(${b}) = 0` : `P(${a}) = P'(${a}) = 0`;
const dim = kind === 'one' ? n : n - 1;
const fac = kind === 'one' ? this._L1fac(a) : kind === 'two' ? `${this._L1fac(a)}${this._L1fac(b)}` : `${this._L1fac(a)}^2`;
const facD = kind === 'one' ? n - 1 : n - 2;
return this.makeMcq(
'L1-EV1', 3, 'Dimension d\'un sous-espace de polynômes',
'Factoriser par les racines imposées et compter les paramètres libres',
`Quelle est la dimension de $F = \\{P \\in \\mathbb{R}_{${n}}[X] \\mid ${cond}\\}$ ?`,
D(dim), [dim + 1, dim - 1, n + 1, dim + 2].filter((x) => x >= 0 && x !== dim).map(D),
`$\\dim \\mathbb{R}_{${n}}[X] = ${n + 1}$.`,
`$P \\in F \\iff P = ${fac}\\,Q$ avec $Q \\in \\mathbb{R}_{${facD}}[X]$.`,
`L'application $Q \\mapsto ${fac}\\,Q$ est un isomorphisme de $\\mathbb{R}_{${facD}}[X]$ sur $F$, donc $\\dim F = ${facD} + 1 = ${dim}$ (on peut aussi voir $F$ comme le noyau d'une application linéaire surjective vers $\\mathbb{R}^{${kind === 'one' ? 1 : 2}}$).`
);
},
_L1EV1_grassConcret() {
const rv = () => [this.randInt(-1, 1), this.randInt(-1, 1), this.randInt(-1, 1), this.randInt(-1, 1)];
let e;
do { e = [rv(), rv(), rv(), rv()]; } while (this._L1rank(e) !== 4);
const cb = (x, y, k) => x.map((t, i) => t + k * y[i]);
const a = this.randChoice([-1, 1]);
const b = this.randChoice([-2, -1, 1, 2]);
const r = this.randChoice([0, 1, 1, 2]);
const s = 4 - r;
const f1 = cb(e[0], e[1], a);
const f2 = e[1];
let g1; let g2; let rel;
if (r === 0) {
g1 = cb(e[2], e[3], b); g2 = e[3];
rel = `L'échelonnement de $(f_1, f_2, g_1, g_2)$ fait apparaître $4$ pivots : le rang vaut $4$, donc $\\dim(F + G) = 4$ et $F + G = \\mathbb{R}^4$. La formule de Grassmann donne $\\dim(F \\cap G) = 2 + 2 - 4 = 0$.`;
} else if (r === 1) {
g1 = cb(e[0], e[2], b); g2 = e[2];
rel = `Le vecteur $(${e[0].join(', ')})$ est non nul et appartient à $F$ et à $G$, car il vaut $${this.poly([[1, 'f_1'], [-a, 'f_2']])} = ${this.poly([[1, 'g_1'], [-b, 'g_2']])}$. L'échelonnement de $(f_1, f_2, g_1, g_2)$ fait apparaître $3$ pivots : $\\dim(F + G) = 3$. La formule de Grassmann donne $\\dim(F \\cap G) = 2 + 2 - 3 = 1$.`;
} else {
const c = this.randChoice([-2, -1, 1, 2]);
let d;
do { d = this.randChoice([-2, -1, 1, 2]); } while (d === c);
g1 = cb(f1, f2, c); g2 = cb(f1, f2, d);
rel = `On a $g_1 = ${this.poly([[1, 'f_1'], [c, 'f_2']])}$ et $g_2 = ${this.poly([[1, 'f_1'], [d, 'f_2']])}$, donc $G \\subset F$ ; comme $\\dim G = \\dim F = 2$, on a $G = F$. Ainsi $\\dim(F + G) = 2$ et $\\dim(F \\cap G) = 2$, ce que confirme la formule de Grassmann : $2 + 2 - 2 = 2$.`;
}
const vec = (x) => `(${x.join(', ')})`;
const askInter = this.randChoice([true, false]);
const value = askInter ? r : s;
const pool = askInter ? [0, 1, 2, 3] : [1, 2, 3, 4];
const D = (x) => `$${x}$`;
return this._L1x(this.makeMcq(
'L1-EV1', 4, 'Formule de Grassmann : deux plans de $\\mathbb{R}^4$',
'Calculer $\\dim(F + G)$ par un rang et en déduire $\\dim(F \\cap G)$',
`Dans $\\mathbb{R}^4$, on pose $F = \\text{Vect}(f_1, f_2)$ et $G = \\text{Vect}(g_1, g_2)$ avec $f_1 = ${vec(f1)}$, $f_2 = ${vec(f2)}$, $g_1 = ${vec(g1)}$ et $g_2 = ${vec(g2)}$. Que vaut $${askInter ? '\\dim(F \\cap G)' : '\\dim(F + G)'}$ ?`,
D(value), pool.filter((x) => x !== value).map(D),
'Vérifie que $\\dim F = \\dim G = 2$, puis calcule $\\dim(F + G)$ : c\'est le rang de la famille $(f_1, f_2, g_1, g_2)$.',
askInter ? 'Échelonne la matrice de ces quatre vecteurs pour obtenir ce rang, puis applique la formule de Grassmann.' : 'Échelonne la matrice de ces quatre vecteurs : le nombre de pivots donne la dimension cherchée.',
`Les vecteurs $f_1$ et $f_2$ ne sont pas colinéaires, de même que $g_1$ et $g_2$ : $\\dim F = \\dim G = 2$. ${rel}`
), String(value), 'Saisir un nombre entier.');
},
_L1EV1_grass() {
const fam = this.randChoice(['concret', 'inter_min', 'sym', 'trace']);
const D = (v) => `$${v}$`;
if (fam === 'concret') return this._L1EV1_grassConcret();
if (fam === 'inter_min') {
const n = this.randInt(3, 9);
const p = this.randInt(2, n - 1);
const q = this.randInt(Math.max(2, n - p + 1), n - 1);
const m = p + q - n;
return this.makeMcq(
'L1-EV1', 4, 'Dimension minimale d\'une intersection',
'Combiner Grassmann et $\\dim(F + G) \\le \\dim E$',
`Dans $\\mathbb{R}^{${n}}$, $F$ et $G$ sont deux sous-espaces de dimensions respectives $${p}$ et $${q}$. Quelle est la plus petite valeur possible de $\\dim(F \\cap G)$ ?`,
D(m), [0, m + 1, Math.min(p, q), m - 1 >= 0 ? m - 1 : p + q].filter((x) => x !== m).map(D),
'$F + G \\subset \\mathbb{R}^{' + n + '}$ donc $\\dim(F + G) \\le ' + n + '$.',
'Utilise $\\dim(F \\cap G) = \\dim F + \\dim G - \\dim(F + G)$.',
`$\\dim(F \\cap G) = ${p} + ${q} - \\dim(F + G) \\ge ${p + q} - ${n} = ${m}$, et cette valeur est atteinte lorsque $F + G = \\mathbb{R}^{${n}}$. ${m > 0 ? 'En particulier $F \\cap G \\neq \\{0\\}$.' : ''}`
);
}
if (fam === 'sym') {
const n = this.randInt(2, 7);
const sym = this.randInt(0, 1) === 1;
const v = sym ? (n * (n + 1)) / 2 : (n * (n - 1)) / 2;
const w = sym ? (n * (n - 1)) / 2 : (n * (n + 1)) / 2;
return this.makeMcq(
'L1-EV1', 4, `Dimension de l'espace des matrices ${sym ? 'symétriques' : 'antisymétriques'}`,
'Compter les coefficients libres',
`Quelle est la dimension de $${sym ? '\\mathcal{S}' : '\\mathcal{A}'}_{${n}}(\\mathbb{R})$, l'espace des matrices ${sym ? 'symétriques' : 'antisymétriques'} d'ordre $${n}$ ?`,
D(v), [w, n * n, n, v + n].filter((x) => x !== v).map(D),
sym ? 'Une matrice symétrique est déterminée par ses coefficients diagonaux et sur-diagonaux.' : 'Une matrice antisymétrique a une diagonale nulle et est déterminée par ses coefficients strictement au-dessus de la diagonale.',
sym ? `Compte les $${n}$ coefficients diagonaux, puis les coefficients strictement au-dessus de la diagonale (il y en a $\\frac{n(n - 1)}{2}$).` : `Seuls comptent les coefficients strictement au-dessus de la diagonale : il y en a $\\frac{n(n - 1)}{2}$ pour $n = ${n}$.`,
`$\\dim ${sym ? '\\mathcal{S}' : '\\mathcal{A}'}_{${n}}(\\mathbb{R}) = ${sym ? `\\frac{${n}(${n} + 1)}{2}` : `\\frac{${n}(${n} - 1)}{2}`} = ${v}$, et l'on retrouve $\\mathcal{M}_{${n}}(\\mathbb{R}) = \\mathcal{S}_{${n}} \\oplus \\mathcal{A}_{${n}}$ car $${(n * (n + 1)) / 2} + ${(n * (n - 1)) / 2} = ${n * n}$.`
);
}
const n = this.randInt(2, 6);
const kind = this.randChoice(['trace', 'triang']);
const v = kind === 'trace' ? n * n - 1 : (n * (n + 1)) / 2;
return this.makeMcq(
'L1-EV1', 4, kind === 'trace' ? 'Dimension du noyau de la trace' : 'Dimension des matrices triangulaires',
kind === 'trace' ? 'Reconnaître un hyperplan comme noyau d\'une forme linéaire non nulle' : 'Compter les coefficients libres',
kind === 'trace'
? `Quelle est la dimension de $H = \\{M \\in \\mathcal{M}_{${n}}(\\mathbb{R}) \\mid \\mathrm{tr}(M) = 0\\}$ ?`
: `Quelle est la dimension du sous-espace des matrices triangulaires supérieures de $\\mathcal{M}_{${n}}(\\mathbb{R})$ ?`,
D(v), [n * n, n * n - n, n, kind === 'trace' ? (n * (n + 1)) / 2 : n * n - 1].filter((x) => x !== v).map(D),
kind === 'trace' ? 'La trace est une forme linéaire non nulle.' : 'Compte les coefficients sur et au-dessus de la diagonale.',
kind === 'trace' ? 'Le noyau d\'une forme linéaire non nulle est un hyperplan.' : `La ligne $i$ compte $${n} - i + 1$ coefficients libres.`,
kind === 'trace' ? `$\\mathrm{tr}$ est une forme linéaire non nulle sur $\\mathcal{M}_{${n}}(\\mathbb{R})$ (de dimension $${n * n}$), donc son noyau est un hyperplan : $\\dim H = ${n * n} - 1 = ${v}$.` : `$${n} + ${n - 1} + \\dots + 1 = \\frac{${n}(${n} + 1)}{2} = ${v}$.`.replace(`$${n} + ${n - 1} + \\dots + 1`, n === 2 ? '$2 + 1' : `$${n} + ${n - 1} + \\dots + 1`)
);
},
_L1EV1_psa(tier) {
return tier === 2 ? { p: 0.3, f: [this._PSA_ev1Liee, this._PSA_ev1Coord] } : null;
},
_PSA_ev1Liee() {
const R = () => this.randInt(-3, 3);
let u, v, al, be, j, o, cof;
do {
u = [R(), R(), R()]; v = [R(), R(), R()];
al = this.randNonZero(-2, 2); be = this.randNonZero(-2, 2); j = this.randInt(0, 2);
o = [0, 1, 2].filter((i) => i !== j);
cof = u[o[0]] * v[o[1]] - u[o[1]] * v[o[0]];
} while (cof === 0);
const w = u.map((x, i) => al * x + be * v[i]);
const m = w[j];
const wTex = w.map((x, i) => (i === j ? 'm' : String(x)));
const lbl = ['première', 'deuxième', 'troisième'];
return this.makeExact('L1-EV1', 2, 'Paramètre rendant une famille liée', 'Caractériser une famille liée',
`Dans $\\mathbb{R}^3$, on considère $u = ${this._L23_tup(u)}$, $v = ${this._L23_tup(v)}$ et $w = ${this._L23_tup(wTex)}$, où $m$ est un réel.\n**Pour quelle valeur de $m$ la famille $(u, v, w)$ est-elle liée ?**`,
String(m),
'Comme $u$ et $v$ ne sont pas colinéaires, la famille est liée si et seulement si $w$ est combinaison linéaire de $u$ et $v$ (ou, de façon équivalente, si $\\det(u, v, w) = 0$).',
`Cherche $\\alpha$ et $\\beta$ tels que $w = \\alpha u + \\beta v$ en n'utilisant d'abord que la ${lbl[o[0]]} et la ${lbl[o[1]]} coordonnée, qui ne contiennent pas $m$.`,
`Les coordonnées sans $m$ donnent un système de déterminant $${cof} \\neq 0$, dont la solution est $\\alpha = ${al}$ et $\\beta = ${be}$. La ${lbl[j]} coordonnée impose alors $m = ${al} \\times ${this.paren(u[j])} ${this.formatSign(be)} \\times ${this.paren(v[j])} = ${m}$. Pour toute autre valeur, $\\det(u, v, w) \\neq 0$ et la famille est libre.`,
{ instruction: 'Saisir la valeur de m (nombre entier).' });
},
_PSA_ev1Coord() {
let u, v;
do { u = [this.randInt(-3, 3), this.randInt(-3, 3)]; v = [this.randInt(-3, 3), this.randInt(-3, 3)]; } while (u[0] * v[1] - u[1] * v[0] === 0);
const al = this.randNonZero(-4, 4), be = this.randNonZero(-4, 4);
const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]];
const P = this.poly.bind(this);
return this.makeExact('L1-EV1', 2, 'Coordonnées d\'un vecteur dans une base', 'Décomposer un vecteur dans une base',
`Dans $\\mathbb{R}^2$, la famille $\\mathcal{B} = (u, v)$ avec $u = ${this._L23_tup(u)}$ et $v = ${this._L23_tup(v)}$ est une base.\n**Déterminer les coordonnées $(\\alpha ; \\beta)$ de $w = ${this._L23_tup(w)}$ dans la base $\\mathcal{B}$.**`,
`(${al};${be})`,
'Écris $w = \\alpha u + \\beta v$ et identifie les coordonnées : tu obtiens un système linéaire de deux équations à deux inconnues.',
`Le système s'écrit $\\begin{cases} ${P([[u[0], '\\alpha'], [v[0], '\\beta']])} = ${w[0]} \\\\ ${P([[u[1], '\\alpha'], [v[1], '\\beta']])} = ${w[1]} \\end{cases}$ ; son déterminant vaut $${u[0] * v[1] - u[1] * v[0]}$.`,
`La résolution du système donne $\\alpha = ${al}$ et $\\beta = ${be}$. Vérification : $${al} \\cdot ${this._L23_tup(u)} ${this.formatSign(be)} \\cdot ${this._L23_tup(v)} = ${this._L23_tup(w)}$.`,
{ instruction: 'Saisir le couple (α;β), par exemple (2;-1).' });
},
_L23_tup(v) {
return '(' + v.map((x) => (typeof x === 'number' ? String(x) : x)).join(' ; ') + ')';
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, banque) => {
const v = G.shuffle(banque.filter((x) => x[1])), f = G.shuffle(banque.filter((x) => !x[1])), k = rnd(1, 3);
return G._multiQuestion(Object.assign({ propositions: v.slice(0, k).concat(f.slice(0, 4 - k)).map(([t, w, p]) => ({ t, v: w, p })) }, o));
};
const amorcer = (o) => {
const j = rnd(0, Math.max(0, Math.min(o.fausse - 1, o.lignes.length - 2)));
return j ? Object.assign({}, o, { intro: `${o.intro}\n\n**Déjà vérifié, sans erreur.** ${o.lignes.slice(0, j).join(' ')}`, lignes: o.lignes.slice(j), fausse: o.fausse - j }) : o;
};
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const fautive = (o) => (o.amorce ? fautive(Object.assign(amorcer(o), { amorce: false })) : exo({
title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un raisonnement',
statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe raisonnement contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`], fautes: autresLignes(o.fausse), placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Raisonnement corrigé.** ${o.correction}`
}));
const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';
const repere = (o) => {
const [x0, x1] = o.x, [y0, y1] = o.y, W = Math.round((x1 - x0) * o.ux + 50), H = Math.round((y1 - y0) * o.uy + 36);
const f2 = (v) => Math.round(v * 100) / 100, X = (x) => f2(30 + (x - x0) * o.ux), Y = (y) => f2(H - 20 - (y - y0) * o.uy), ax = Math.max(x0, Math.min(0, x1)), ay = Math.max(y0, Math.min(0, y1));
const lbl = (v) => String(+v.toFixed(2)).replace('.', ',').replace('-', '−');
let s = '';
for (let x = x0; x <= x1 + 1e-9; x += o.px || 1) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/><text x="${X(x)}" y="${Y(ay) + 14}" font-size="11" text-anchor="middle" fill="${GRIS}">${lbl(x)}</text>`;
for (let y = y0; y <= y1 + 1e-9; y += o.py || 1) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/>${Math.abs(y - ay) < 1e-9 ? '' : `<text x="${X(ax) - 5}" y="${Y(y) + 4}" font-size="11" text-anchor="end" fill="${GRIS}">${lbl(y)}</text>`}`;
s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" stroke="${GRIS}" stroke-width="1.5"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="1.5"/>`;
return `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${o.titre}" xmlns="http://www.w3.org/2000/svg">${s}${o.corps(X, Y)}</svg>`;
};
const sysMAT = (L) => r`\begin{cases} ${L.map(([g, d]) => `${g} = ${d}`).join(r` \\ `)} \end{cases}`;
const vec = (v) => `(${v.join(', ')})`;
const vsEV1 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const vaEV1 = (n, a, b) => Array.from({ length: n }, () => rnd(a, b));
const cbEV1 = (a, u, b, v) => u.map((x, i) => a * x + b * v[i]);
const combEV1 = () => {
const u = vaEV1(3, -3, 4), v = vaEV1(3, -3, 4), a = rnd(-4, 4, [0]), b = rnd(-4, 4, [0]), w = cbEV1(a, u, b, v);
if (vsEV1(u, v).filter(Boolean).length < 2 || u.filter((x) => !x).length > 1 || v.filter((x) => !x).length > 1) return combEV1();
return exo({
title: 'Écrire un vecteur comme combinaison linéaire', skill: 'Trouver les coefficients d\'une combinaison linéaire', statement: r`Dans $\mathbb{R}^3$, on donne $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$. Le vecteur $w$ s'écrit $w = au + bv$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Écris l'égalité coordonnée par coordonnée : cela donne trois équations à deux inconnues.`, hint2: r`Résous avec deux équations, puis vérifie que la troisième est vraie.`,
solution: r`$w = au + bv$ équivaut au système $${sysMAT(u.map((x, i) => [lin([[x, 'a'], [v[i], 'b']]), w[i]]))}$

La résolution donne $a = ${a}$ et $b = ${b}$.

**Contrôle.** Les trois équations doivent être vérifiées : ${u.map((x, i) => `$${lin([[a * x, ''], [b * v[i], '']])}${a * x && b * v[i] ? ` = ${w[i]}` : ''}$`).join(', ')}. S'il y avait une contradiction, $w$ ne serait pas dans $\text{Vect}(u, v)$.`
});
};
const figEV1 = () => {
const [u, v] = pick([[[1, 1], [-1, 1]], [[2, 1], [-1, 1]], [[1, 2], [1, -1]], [[2, 1], [1, 2]], [[1, 1], [2, -1]], [[2, -1], [1, 1]], [[1, 2], [-1, 1]]]), a = rnd(-2, 3, [0]), b = rnd(-2, 3, [0]), w = cbEV1(a, u, b, v), sg = (n) => String(n).replace('-', '−');
if (Math.max(...w.map(Math.abs)) > 5 || !w[0] && !w[1]) return figEV1();
const lo = (k) => Math.min(-1, u[k], v[k], w[k]), hi = (k) => Math.max(1, u[k], v[k], w[k]);
const fig = repere({
x: [lo(0), hi(0)], y: [lo(1), hi(1)], ux: 36, uy: 36, titre: `Trois vecteurs du plan dessinés depuis l'origine : u de coordonnées (${sg(u[0])} ; ${sg(u[1])}), v de coordonnées (${sg(v[0])} ; ${sg(v[1])}) et w de coordonnées (${sg(w[0])} ; ${sg(w[1])}).`,
corps: (X, Y) => [[w, VERT, 'w'], [u, BLEU, 'u'], [v, ROUGE, 'v']].map(([p, c, n]) => { const L = Math.hypot(...p), dx = p[0] / L, dy = p[1] / L, x = X(p[0]), y = Y(p[1]); return `<line x1="${X(0)}" y1="${Y(0)}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="2.4"/><polygon points="${[[x, y], [x - 11 * dx + 4.5 * dy, y + 11 * dy + 4.5 * dx], [x - 11 * dx - 4.5 * dy, y + 11 * dy - 4.5 * dx]].map((z) => z.map((t) => t.toFixed(1)).join(',')).join(' ')}" fill="${c}"/><text x="${(x + 9).toFixed(1)}" y="${(y - 5).toFixed(1)}" font-size="15" font-weight="700" fill="${c}">${n}</text>`; }).join('')
});
return exo({
title: 'Coordonnées dans une base, sur un quadrillage', skill: 'Lire les coordonnées d\'un vecteur dans une base du plan', statement: `$(u, v)$ est une base du plan.\n\n${fig}\n\n**Quelles sont les coordonnées de $w$ dans la base $(u, v)$ ?**\n\n*Écrire $(a ; b)$, avec $w = au + bv$.*`,
answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Il ne s'agit pas des coordonnées lues sur les axes : on veut savoir combien de fois $u$ et combien de fois $v$ il faut pour aller à $w$.`, hint2: r`On lit $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$. Résous $au + bv = w$.`,
solution: r`On lit $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(w)}$. On résout $${sysMAT(u.map((x, i) => [lin([[x, 'a'], [v[i], 'b']]), w[i]]))}$

On trouve $a = ${a}$ et $b = ${b}$ : $w = ${lin([[a, 'u'], [b, 'v']])}$. On peut le vérifier sur le dessin, en mettant les vecteurs bout à bout.`
});
};
const SEV_BANQUE = [
[r`$\{(x, y, z) \in \mathbb{R}^3 \mid x - 2y + 3z = 0\}$`, true, r`C'est l'ensemble des solutions d'une équation linéaire homogène.`], [r`$\{(a + b, a, b) \mid a, b \in \mathbb{R}\}$`, true, r`C'est $\text{Vect}\big((1, 1, 0), (1, 0, 1)\big)$.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x = y = 2z\}$`, true, r`C'est la droite $\text{Vect}\big((2, 2, 1)\big)$.`], [r`L'ensemble des polynômes $P \in \mathbb{R}[X]$ tels que $P(1) = 0$`, true, r`Il contient $0$, et si $P(1) = Q(1) = 0$, alors $(\lambda P + Q)(1) = 0$.`],
[r`L'ensemble des fonctions paires de $\mathbb{R}$ dans $\mathbb{R}$`, true, r`Une combinaison linéaire de fonctions paires est paire, et la fonction nulle est paire.`], [r`L'ensemble des suites réelles qui convergent`, true, r`Une combinaison linéaire de suites convergentes converge.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x^2 + y^2 = 0\}$`, true, r`Sur $\mathbb{R}$, $x^2 + y^2 = 0$ équivaut à $x = y = 0$ : c'est $\text{Vect}\big((0, 0, 1)\big)$.`],
[r`$\{(x, y, z) \in \mathbb{R}^3 \mid x + y + z = 1\}$`, false, r`Il ne contient pas le vecteur nul.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid xy = 0\}$`, false, r`$(1, 0, 0)$ et $(0, 1, 0)$ y sont, mais pas leur somme $(1, 1, 0)$.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x \ge 0\}$`, false, r`$(1, 0, 0)$ y est, mais pas $-(1, 0, 0)$.`], [r`$\{(x, y, z) \in \mathbb{R}^3 \mid x^2 = y^2\}$`, false, r`$(1, 1, 0)$ et $(1, -1, 0)$ y sont, mais pas leur somme $(2, 0, 0)$.`],
[r`L'ensemble des polynômes de $\mathbb{R}[X]$ de degré exactement $2$`, false, r`Il ne contient pas le polynôme nul. De plus, la somme de $X^2$ et de $-X^2 + 1$ n'est pas de degré $2$.`], [r`L'ensemble des fonctions croissantes de $\mathbb{R}$ dans $\mathbb{R}$`, false, r`$x \mapsto x$ est croissante, mais $x \mapsto -x$ ne l'est pas.`], [r`L'ensemble des suites réelles qui tendent vers $1$`, false, r`Il ne contient pas la suite nulle.`]
];
const sevEV1 = () => juger({ titre: 'Reconnaître les sous-espaces vectoriels', competence: 'Reconnaître un sous-espace vectoriel', sujet: r`Une proposition est juste si l'ensemble décrit est un **sous-espace vectoriel** (de $\mathbb{R}^3$, de $\mathbb{R}[X]$, de l'espace des fonctions ou de l'espace des suites).`, indice: r`Commence par le vecteur nul, puis teste une somme et un multiple négatif.`, indice2: r`Un contre-exemple avec deux vecteurs simples suffit pour refuser. Pour accepter, cherche une équation linéaire homogène ou une écriture $\text{Vect}(\dots)$.` }, SEV_BANQUE);
const eqEV1 = () => {
const u = vaEV1(3, -3, 4), v = vaEV1(3, -3, 4); let n = vsEV1(u, v); if (n.some((x) => !x)) return eqEV1();
const g = pgcd(pgcd(n[0], n[1]), n[2]) * Math.sign(n[2]); n = n.map((x) => x / g);
if (Math.max(...n.map(Math.abs)) > 12) return eqEV1();
return exo({
title: 'Équation d\'un plan engendré par deux vecteurs', skill: 'Passer d\'une famille génératrice à une équation', statement: r`Dans $\mathbb{R}^3$, on pose $F = \text{Vect}\big(${vec(u)}, ${vec(v)}\big)$. Ce plan a une équation de la forme $ax + by + ${n[2] === 1 ? '' : n[2]}z = 0$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${n[0]} ; ${n[1]})`, placeholder: '(a ; b)', hint1: r`Les deux vecteurs qui engendrent $F$ vérifient l'équation.`, hint2: r`Remplace $(x, y, z)$ par chacun des deux vecteurs : on obtient un système de deux équations d'inconnues $a$ et $b$.`,
solution: r`Les deux vecteurs doivent vérifier l'équation : $${sysMAT([u, v].map((w) => [lin([[w[0], 'a'], [w[1], 'b'], [w[2] * n[2], '']]), 0]))}$

On trouve $a = ${n[0]}$ et $b = ${n[1]}$ : l'équation est $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$.

**Pourquoi est-ce suffisant ?** $F$ est inclus dans l'ensemble des solutions, et les deux sont de dimension $2$ : ils sont égaux.`
});
};
const decEV1 = () => {
const n = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), pick([1, -1])], w = vaEV1(3, -2, 3), s = n[0] * w[0] + n[1] * w[1] + n[2] * w[2], l = rnd(-3, 3, [0]), f0 = rnd(-4, 4), f1 = rnd(-4, 4), f = [f0, f1, -n[2] * (n[0] * f0 + n[1] * f1)], x = f.map((t, i) => t + l * w[i]);
if (!s || !f0 || !f1 || w.filter((t) => !t).length > 1 || Math.max(...x.map(Math.abs)) > 20) return decEV1();
return exo({
title: 'Décomposer un vecteur sur F ⊕ G', skill: 'Décomposer un vecteur sur deux sous-espaces supplémentaires', statement: r`Dans $\mathbb{R}^3$, $F$ est le plan d'équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$ et $G = \text{Vect}\big(${vec(w)}\big)$. On a $\mathbb{R}^3 = F \oplus G$.

On écrit $${vec(x)} = f + g$ avec $f \in F$ et $g \in G$. **Donner les deux premières coordonnées de $f$.**

*Écrire $(x ; y)$.*`,
answer: `(${f0} ; ${f1})`, placeholder: '(x ; y)', hint1: r`Écris $g = \lambda ${vec(w)}$, donc $f = ${vec(x)} - \lambda ${vec(w)}$.`, hint2: r`$f$ doit vérifier l'équation de $F$ : cela donne $\lambda$.`,
solution: r`On pose $g = \lambda ${vec(w)}$ et $f = ${vec(x)} - \lambda ${vec(w)}$.

Pour $(x, y, z)$, on note $\varphi(x, y, z) = ${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])}$. On a $\varphi(${x.join(', ')}) = ${s * l}$ et $\varphi(${w.join(', ')}) = ${s}$. La condition $f \in F$ s'écrit $${s * l} - ${s === 1 ? '' : s === -1 ? '(-1)' : par(s)}\lambda = 0$, donc $\lambda = ${l}$.

Ainsi $g = ${vec(w.map((t) => l * t))}$ et $f = ${vec(f)}$. **Contrôle.** $f + g = ${vec(x)}$ et $\varphi(f) = 0$.`.replace(/\$0 - /, '$0 - ')
});
};
const polEV1 = () => {
const a = rnd(-3, 3, [0]), A = rnd(-6, 6, [0]), B = rnd(-5, 5, [0]), C = rnd(-3, 4, [0]), P = [A - a * B + a * a * C, B - 2 * a * C, C], t = lin([[1, 'X'], [-a, '']]);
if (!P[0] || !P[1]) return polEV1();
return exo({
title: 'Coordonnées d\'un polynôme dans une autre base', skill: 'Changer de base dans un espace de polynômes', statement: r`Dans $\mathbb{R}_2[X]$, on écrit $P = ${lin([[C, 'X^2'], [P[1], 'X'], [P[0], '']])}$ dans la base $\big(1,\ ${t},\ (${t})^2\big)$ : $P = \alpha + \beta(${t}) + \gamma(${t})^2$.

**Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, sans les lettres.*`,
answer: `(${A} ; ${B})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`Quelle valeur de $X$ fait disparaître $\beta$ et $\gamma$ ?`, hint2: r`$P(${a}) = \alpha$. Dérive ensuite l'égalité et recommence : $P'(${a}) = \beta$.`,
solution: r`• $X = ${a}$ : $\alpha = P(${a}) = ${A}$.
• On dérive : $P' = ${lin([[2 * C, 'X'], [P[1], '']])} = \beta + 2\gamma(${t})$. Pour $X = ${a}$, $\beta = P'(${a}) = ${B}$.
• Le coefficient de $X^2$ donne $\gamma = ${C}$.

Donc $P = ${lin([[A, ''], [B, `(${t})`], [C, `(${t})^2`]])}$. C'est la formule de Taylor pour les polynômes.`
});
};
const completEV1 = () => {
const u = vaEV1(3, -2, 3), v = vaEV1(3, -2, 3), n = vsEV1(u, v), E = [[[1, 0, 0], 'e_1'], [[0, 1, 0], 'e_2'], [[0, 0, 1], 'e_3'], [[1, 1, 1], 'e_1 + e_2 + e_3'], [[1, -1, 0], 'e_1 - e_2'], [[0, 1, -1], 'e_2 - e_3']], L = E.map(([w, t]) => [t, n[0] * w[0] + n[1] * w[1] + n[2] * w[2]]);
const oui = L.filter((x) => x[1]), non = L.filter((x) => !x[1]); if (!non.length || !oui.length || !n.some(Boolean) || u.filter(Boolean).length < 2 || v.filter(Boolean).length < 2) return completEV1();
const k = Math.min(non.length, rnd(1, 3)), S = G.shuffle(non).slice(0, k).concat(G.shuffle(oui).slice(0, 4 - k)); if (S.length < 4) return completEV1();
return G._multiQuestion({
titre: 'Compléter une famille libre en une base', competence: 'Vérifier qu\'une famille est une base', sujet: r`Dans $\mathbb{R}^3$ de base canonique $(e_1, e_2, e_3)$, on pose $u = ${vec(u)}$ et $v = ${vec(v)}$. Une proposition est juste si l'ajout du vecteur donne une **base** $(u, v, w)$ de $\mathbb{R}^3$.`,
propositions: S.map(([t, d]) => ({ t: `$w = ${t}$`, v: d !== 0, p: d ? r`$\det(u, v, w) = ${d} \neq 0$.` : r`$\det(u, v, w) = 0$ : $w$ est dans $\text{Vect}(u, v)$.` })),
indice: r`$(u, v)$ est libre. Quels vecteurs $w$ ne conviennent pas ?`, indice2: r`Le plan $\text{Vect}(u, v)$ a pour équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$. Le vecteur $w$ convient s'il n'est pas dans ce plan.`
});
};
const nbdimEV1 = () => {
const n = rnd(4, 9), p = rnd(2, n - 1), q = rnd(2, n - 1), mi = Math.max(0, p + q - n), ma = Math.min(p, q);
if (ma === mi) return nbdimEV1();
return exo({
title: 'Dimensions possibles d\'une intersection', skill: 'Encadrer une dimension avec la formule de Grassmann', statement: r`$F$ et $G$ sont deux sous-espaces de $\mathbb{R}^${n}$, avec $\dim F = ${p}$ et $\dim G = ${q}$.

**Entre quelles valeurs $\dim(F \cap G)$ est-elle comprise ?**

*Écrire $(m ; M)$ : la plus petite et la plus grande valeur possibles.*`,
answer: `(${mi} ; ${ma})`, placeholder: '(m ; M)', hint1: r`Écris la formule de Grassmann et isole $\dim(F \cap G)$.`, hint2: r`$F \cap G$ est inclus dans $F$ et dans $G$. De plus, $\dim(F + G) \le ${n}$.`,
solution: r`$\dim(F \cap G) = ${p} + ${q} - \dim(F + G)$.

• **Minimum.** $\dim(F + G) \le ${n}$, donc $\dim(F \cap G) \ge ${p + q - n}$. ${p + q - n <= 0 ? 'Une dimension est positive ou nulle : le minimum est $0$.' : ''}
• **Maximum.** $F \cap G$ est inclus dans le plus petit des deux : $\dim(F \cap G) \le ${ma}$.

Les deux bornes sont atteintes, en prenant pour $F$ et $G$ des sous-espaces engendrés par des vecteurs de la base canonique. Le couple est $(${mi} ; ${ma})$.`
});
};
const interEV1 = () => {
const d = [rnd(-4, 4, [0]), rnd(-4, 4, [0]), rnd(1, 3)], P = () => { for (;;) { const a = rnd(-3, 3), b = rnd(-3, 3), s = a * d[0] + b * d[1]; if (s % d[2] === 0 && (a && b) && s) return [a, b, -s / d[2]]; } }, m = P(), n = P(), c = vsEV1(m, n);
if (!c.some(Boolean) || pgcd(pgcd(d[0], d[1]), d[2]) !== 1) return interEV1();
return exo({
title: 'Droite d\'intersection de deux plans vectoriels', skill: 'Trouver une base d\'une intersection', statement: r`Dans $\mathbb{R}^3$, $F$ a pour équation $${lin([[m[0], 'x'], [m[1], 'y'], [m[2], 'z']])} = 0$ et $G$ a pour équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$. Leur intersection est une droite, engendrée par un vecteur de la forme $(a, b, ${d[2]})$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${d[0]} ; ${d[1]})`, placeholder: '(a ; b)', hint1: r`Un vecteur de $F \cap G$ vérifie les deux équations à la fois.`, hint2: r`Remplace $z$ par $${d[2]}$ : il reste un système de deux équations d'inconnues $a$ et $b$.`,
solution: r`On cherche $(a, b, ${d[2]})$ qui vérifie les deux équations : $${sysMAT([m, n].map((w) => [lin([[w[0], 'a'], [w[1], 'b']]), -w[2] * d[2]]))}$

On trouve $a = ${d[0]}$ et $b = ${d[1]}$. Donc $F \cap G = \text{Vect}\big(${vec(d)}\big)$.

**Contrôle avec Grassmann.** $\dim(F + G) = 2 + 2 - 1 = 3$ : la somme est $\mathbb{R}^3$, mais elle n'est pas directe.`
});
};
const EV_BANQUE = [
[r`Une famille qui contient le vecteur nul est liée.`, true, r`$1 \times 0 = 0$ est une combinaison linéaire nulle dont un coefficient n'est pas nul.`], [r`Toute sous-famille d'une famille libre est libre.`, true, r`Une relation entre certains vecteurs est une relation entre tous, avec des coefficients nuls.`], [r`Si $F \subset G$ et $\dim F = \dim G$ (finie), alors $F = G$.`, true, r`Une base de $F$ est une famille libre de $G$ qui a le bon nombre de vecteurs : c'est une base de $G$.`],
[r`L'intersection de deux sous-espaces vectoriels est un sous-espace vectoriel.`, true, r`Les deux propriétés (vecteur nul, stabilité) se vérifient dans chacun des deux.`], [r`Dans $\mathbb{R}^4$, deux sous-espaces de dimension $3$ ont une intersection de dimension au moins $2$.`, true, r`$3 + 3 - 4 = 2$, d'après la formule de Grassmann.`], [r`Dans un espace de dimension $n$, une famille libre de $n$ vecteurs est une base.`, true, r`C'est l'un des avantages de la dimension : la liberté suffit.`],
[r`Trois vecteurs deux à deux non colinéaires forment une famille libre.`, false, r`$(1, 0)$, $(0, 1)$ et $(1, 1)$ sont deux à deux non colinéaires, mais le troisième est la somme des deux autres.`], [r`La réunion de deux sous-espaces vectoriels est un sous-espace vectoriel.`, false, r`Deux droites distinctes de $\mathbb{R}^2$ : la somme d'un vecteur de chaque n'est dans aucune des deux.`], [r`Si $\dim F + \dim G = \dim E$, alors $E = F \oplus G$.`, false, r`Il faut aussi $F \cap G = \{0\}$. Dans $\mathbb{R}^2$, une droite $F$ et $G = F$ donnent un contre-exemple.`],
[r`Un sous-espace vectoriel a un seul supplémentaire.`, false, r`Dans $\mathbb{R}^2$, toute droite vectorielle différente de $F$ est un supplémentaire de la droite $F$.`], [r`Toute famille génératrice de $E$ est libre.`, false, r`Dans $\mathbb{R}^2$, $\big((1, 0), (0, 1), (1, 1)\big)$ est génératrice et liée.`], [r`Si $F \cap G = F \cap H = G \cap H = \{0\}$, alors la somme $F + G + H$ est directe.`, false, r`Trois droites distinctes de $\mathbb{R}^2$ : $1 + 1 + 1 > 2$. Le critère demande $(F + G) \cap H = \{0\}$.`]
];
const jugerEV1 = () => juger({ titre: 'Familles, sommes et dimension : juger des affirmations', competence: 'Connaître les théorèmes sur la dimension', sujet: r`$E$ est un espace vectoriel de dimension finie, $F$, $G$ et $H$ sont des sous-espaces de $E$. Une proposition est juste si elle est toujours vraie.`, indice: r`Cherche des contre-exemples avec des droites de $\mathbb{R}^2$.`, indice2: r`Regarde les vecteurs $(1, 0)$, $(0, 1)$ et $(1, 1)$, et les droites qu'ils engendrent.` }, EV_BANQUE);
const erreurEV1 = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : espaces vectoriels', competence: 'Repérer un raisonnement incorrect sur les sous-espaces', amorce: true }, pick([
() => {
const n = rnd(2, 6), a = rnd(-4, 4), c = rnd(1, 5), X = a === 0 ? 'X' : `(X ${a < 0 ? '+' : '-'} ${Math.abs(a)})`;
return {
intro: r`On étudie $F = \{P \in \mathbb{R}_{${n}}[X] \mid P(${a}) = ${c}\}$.`, lignes: [r`$\dim \mathbb{R}_{${n}}[X] = ${n + 1}$.`, r`Si $P$ et $Q$ sont dans $F$, alors $(P - Q)(${a}) = ${c} - ${c} = 0$.`, r`L'ensemble des polynômes de $\mathbb{R}_{${n}}[X]$ qui s'annulent en $${a}$ est un sous-espace de dimension $${n}$.`, r`$F$ est défini lui aussi par une seule équation : c'est un sous-espace de dimension $${n}$.`, r`$F$ a donc une base formée de $${n}$ polynômes.`], fausse: 4,
indice: r`Quel polynôme appartient à tout sous-espace de $\mathbb{R}_{${n}}[X]$ ?`, indice2: r`Le second membre de l'équation est $${c}$, et non $0$.`, pourquoi: r`Le polynôme nul vérifie $P(${a}) = 0 \neq ${c}$ : il n'est pas dans $F$, qui n'est donc pas un sous-espace vectoriel.`, correction: r`$F$ est un sous-espace **affine** : ses éléments sont les polynômes $${c} + ${X}Q$, avec $\deg Q \le ${n - 1}$. L'équation homogène $P(${a}) = 0$ donne, elle, un sous-espace vectoriel de dimension $${n}$.`
};
},
() => {
const a = rnd(1, 5), b = rnd(1, 5);
return {
intro: r`Dans $\mathbb{R}^3$, on donne $u = (1, 0, 0)$, $v = (0, 1, 0)$, $w = ${vec([a, b, 0])}$ et $t = (0, 0, 1)$.`, lignes: [r`Quatre vecteurs de $\mathbb{R}^3$ forment toujours une famille liée.`, r`Il existe donc des réels non tous nuls tels que $\lambda_1u + \lambda_2v + \lambda_3w + \lambda_4t = 0$.`, r`On divise par $\lambda_4$ : $t$ est une combinaison linéaire de $u$, $v$ et $w$.`, r`Donc $\text{Vect}(u, v, w, t) = \text{Vect}(u, v, w)$.`], fausse: 3,
indice: r`Regarde la troisième coordonnée de $u$, de $v$ et de $w$.`, indice2: r`« Non tous nuls » veut-il dire que chaque coefficient est non nul ?`, pourquoi: r`On sait seulement que l'un des coefficients n'est pas nul. Ici, $\lambda_4 = 0$ dans toute relation, car $t$ est le seul vecteur dont la troisième coordonnée n'est pas nulle.`, correction: r`La relation est $${lin([[a, 'u'], [b, 'v']])} - w = 0$ : c'est $w$ qui est de trop. $\text{Vect}(u, v, w, t) = \text{Vect}(u, v, t) = \mathbb{R}^3$.`
};
},
() => {
const a = rnd(1, 4), b = rnd(1, 4), w = [a, b, a + b];
return {
intro: r`On étudie la famille $\mathcal{F} = \big((1, 0, 1), (0, 1, 1), ${vec(w)}\big)$ de $\mathbb{R}^3$.`, lignes: [r`Aucun de ces vecteurs n'est nul.`, r`Ils sont deux à deux non colinéaires, donc $\mathcal{F}$ est libre.`, r`C'est une famille libre de trois vecteurs dans $\mathbb{R}^3$ : c'est une base.`], fausse: 2,
indice: r`Cherche si le troisième vecteur est une combinaison des deux premiers.`, indice2: r`« Deux à deux non colinéaires » ne suffit que pour une famille de **deux** vecteurs.`, pourquoi: r`$${vec(w)} = ${lin([[a, '(1, 0, 1)'], [b, '(0, 1, 1)']])}$ : la famille est liée.`, correction: r`Pour trois vecteurs, il faut résoudre $\lambda_1v_1 + \lambda_2v_2 + \lambda_3v_3 = 0$. Ici, le rang est $2$ : $\mathcal{F}$ engendre un plan.`
};
},
() => {
const p = pick([[3, 1], [2, 2]]), k = rnd(1, 4);
return {
intro: r`Dans $\mathbb{R}^3$, $F$ est le plan d'équation $z = 0$ et $G = \text{Vect}\big((1, ${k}, 0)\big)$.`, lignes: [r`$F$ est un plan : $\dim F = 2$.`, r`$G$ est une droite : $\dim G = 1$.`, r`$\dim F + \dim G = 3 = \dim \mathbb{R}^3$, donc $\mathbb{R}^3 = F \oplus G$.`, r`Tout vecteur de $\mathbb{R}^3$ s'écrit donc d'une seule façon $f + g$, avec $f \in F$ et $g \in G$.`], fausse: 3,
indice: r`Le vecteur $(1, ${k}, 0)$ est-il dans $F$ ?`, indice2: r`Il y a deux conditions à vérifier pour une somme directe égale à $E$.`, pourquoi: r`$(1, ${k}, 0)$ vérifie $z = 0$ : $G \subset F$, donc $F \cap G = G \neq \{0\}$.`, correction: r`Il faut l'égalité des dimensions **et** $F \cap G = \{0\}$. Ici, $F + G = F$.`
};
},
() => {
const k = rnd(2, 6);
return {
intro: r`$F$ et $G$ sont deux sous-espaces d'un espace $E$. On veut démontrer que $F \cup G$ est un sous-espace.`, lignes: [r`$0 \in F$, donc $0 \in F \cup G$.`, r`Si $x \in F \cup G$ et $\lambda \in \mathbb{R}$, alors $\lambda x$ reste dans le même sous-espace que $x$, donc dans $F \cup G$. Par exemple, $${k}x \in F \cup G$.`, r`Si $x \in F \cup G$ et $y \in F \cup G$, alors $x$ et $y$ sont dans $F$ ou dans $G$, donc $x + y \in F \cup G$.`, r`$F \cup G$ contient $0$ et est stable par combinaison linéaire : c'est un sous-espace.`], fausse: 3,
indice: r`Essaie avec deux droites de $\mathbb{R}^2$.`, indice2: r`Que se passe-t-il si $x \in F$ et $y \in G$ ?`, pourquoi: r`Si $x$ est seulement dans $F$ et $y$ seulement dans $G$, rien ne place $x + y$ dans l'un des deux. Dans $\mathbb{R}^2$ : $(1, 0) + (0, 1) = (1, 1)$.`, correction: r`$F \cup G$ est un sous-espace si et seulement si $F \subset G$ ou $G \subset F$. Le plus petit sous-espace qui contient $F$ et $G$ est $F + G$.`
};
},
() => {
const a = rnd(2, 6);
return {
intro: r`On veut démontrer que les fonctions $f(x) = e^x$ et $g(x) = e^{${a}x}$ forment une famille libre.`, lignes: [r`On suppose $\lambda e^x + \mu e^{${a}x} = 0$ pour tout $x \in \mathbb{R}$.`, r`Pour $x = 0$, on obtient $\lambda + \mu = 0$.`, r`Donc $\lambda = \mu = 0$, et la famille est libre.`, r`L'espace $\text{Vect}(f, g)$ est donc de dimension $2$.`], fausse: 3,
indice: r`L'équation $\lambda + \mu = 0$ a-t-elle une seule solution ?`, indice2: r`Il faut deux équations indépendantes. Quelle autre information peut-on tirer de l'égalité de fonctions ?`, pourquoi: r`$\lambda + \mu = 0$ a une infinité de solutions, par exemple $\lambda = 1$ et $\mu = -1$.`, correction: r`La conclusion est vraie, mais il faut une seconde équation. En dérivant puis en prenant $x = 0$ : $\lambda + ${a}\mu = 0$. Avec $\lambda + \mu = 0$, on obtient $${a - 1 === 1 ? '' : a - 1}\mu = 0$, donc $\mu = 0$ et $\lambda = 0$.`
};
}
])()));
const ordreEV1 = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : unicité de la décomposition', sujet: r`On suppose $F \cap G = \{0\}$. On veut démontrer qu'un vecteur $x \in F + G$ s'écrit d'une **seule** façon $x = f + g$, avec $f \in F$ et $g \in G$.`,
etapes: [r`On suppose que $x = f + g = f' + g'$, avec $f, f' \in F$ et $g, g' \in G$.`, r`On regroupe dans cette égalité les vecteurs de $F$ d'un côté et ceux de $G$ de l'autre : $f - f' = g' - g$.`, r`Le membre de gauche est dans $F$ et celui de droite est dans $G$ : ce vecteur commun est dans $F \cap G$.`, r`Par hypothèse, cette intersection ne contient que $0$. Donc $f - f' = 0$ et $g' - g = 0$.`, r`Ainsi $f = f'$ et $g = g'$ : il n'y a qu'une décomposition.`],
retenir: r`On regroupe chaque sous-espace d'un côté : le vecteur obtenu est dans l'intersection.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : réunion de deux sous-espaces', sujet: r`$F$ et $G$ sont deux sous-espaces de $E$. On suppose que $F \cup G$ est un sous-espace. On veut démontrer que $F \subset G$ ou $G \subset F$.`,
etapes: [r`Par l'absurde, on suppose qu'il existe $x \in F$ avec $x \notin G$, et $y \in G$ avec $y \notin F$.`, r`Ces deux vecteurs $x$ et $y$ sont dans $F \cup G$, qui est un sous-espace : $x + y \in F \cup G$.`, r`Cette somme est donc dans $F$ ou dans $G$. Si $x + y \in F$, alors $y = (x + y) - x \in F$ : c'est impossible.`, r`Il reste le cas $x + y \in G$. Alors $x = (x + y) - y \in G$ : c'est impossible aussi.`, r`Les deux cas sont exclus : c'est une contradiction, donc l'un des sous-espaces est inclus dans l'autre.`],
retenir: r`On ajoute un vecteur propre à $F$ et un vecteur propre à $G$ : la somme n'a sa place nulle part.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : polynômes de degrés différents', sujet: r`Soient $P$, $Q$ et $R$ trois polynômes, avec $\deg P < \deg Q < \deg R$ et $P \neq 0$. On veut démontrer que la famille $(P, Q, R)$ est libre.`,
etapes: [r`On suppose $aP + bQ + cR = 0$, avec $a, b, c \in \mathbb{R}$.`, r`Si $c$ n'était pas nul, ce polynôme aurait le même degré que $R$ et ne serait pas nul. Donc $c = 0$.`, r`Il reste $aP + bQ = 0$. Le même argument avec $Q$ donne $b = 0$.`, r`Il ne reste plus que $aP = 0$. Comme $P \neq 0$, on obtient $a = 0$.`, r`Les trois coefficients sont nuls : la famille est libre.`],
retenir: r`On élimine les coefficients en partant du plus haut degré.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : ajouter un vecteur à une famille libre', sujet: r`Soit $(v_1, \dots, v_p)$ une famille libre et $w$ un vecteur qui n'est **pas** dans $\text{Vect}(v_1, \dots, v_p)$. On veut démontrer que $(v_1, \dots, v_p, w)$ est libre.`,
etapes: [r`On suppose $\lambda_1v_1 + \dots + \lambda_pv_p + \mu w = 0$.`, r`Si $\mu \neq 0$, on isole $w$ : $w = -\dfrac{\lambda_1}{\mu}v_1 - \dots - \dfrac{\lambda_p}{\mu}v_p$.`, r`Cette écriture place $w$ dans $\text{Vect}(v_1, \dots, v_p)$, ce qui est exclu. Donc $\mu = 0$.`, r`L'égalité de départ devient alors $\lambda_1v_1 + \dots + \lambda_pv_p = 0$.`, r`Comme $(v_1, \dots, v_p)$ est libre, tous les $\lambda_i$ sont nuls. La nouvelle famille est donc libre.`],
retenir: r`C'est l'étape qui permet de compléter une famille libre en une base.`
})
])();
const suitEV1 = () => {
const a = pick([1, 2, 3, -1, -2]), b = pick([1, 2, 3, -1, -2, 4].filter((x) => x !== a)), A = rnd(-4, 5, [0]), B = rnd(-4, 5, [0]), s = a + b, p = a * b, P = (x) => (x === 1 ? 'v_n = 1' : x < 0 ? `v_n = (${x})^n` : `v_n = ${x}^n`);
if (!s) return suitEV1();
return exo({
title: 'Coordonnées d\'une suite récurrente dans une base', skill: 'Décomposer une suite dans une base d\'un espace de suites', statement: r`L'espace $E$ des suites réelles telles que $u_{n+2} = ${lin([[s, 'u_{n+1}'], [-p, 'u_n']])}$ pour tout $n \in \mathbb{N}$ est de dimension $2$. Les suites $${P(a)}$ et $${P(b).replace('v_n', 'w_n')}$ forment une base de $E$.

La suite $(u_n)$ est dans $E$, avec $u_0 = ${A + B}$ et $u_1 = ${A * a + B * b}$. **Donner ses coordonnées $(\alpha, \beta)$ dans cette base.**

*Écrire $(\alpha ; \beta)$, avec $u_n = \alpha v_n + \beta w_n$, sans les lettres.*`,
answer: `(${A} ; ${B})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`Une suite de $E$ est entièrement déterminée par ses deux premiers termes.`, hint2: r`Écris $u_n = \alpha v_n + \beta w_n$ pour $n = 0$ et pour $n = 1$.`,
solution: r`On écrit $u_n = \alpha v_n + \beta w_n$ pour $n = 0$ et $n = 1$ : $${sysMAT([[r`\alpha + \beta`, A + B], [lin([[a, r`\alpha`], [b, r`\beta`]]), A * a + B * b]])}$

On trouve $\alpha = ${A}$ et $\beta = ${B}$.

**Pourquoi deux termes suffisent-ils ?** La suite $\alpha v + \beta w$ est dans $E$ et a les mêmes deux premiers termes que $(u_n)$. La relation de récurrence donne alors tous les autres : les deux suites sont égales.`
});
};
const racdEV1 = () => {
const a = rnd(-3, 3, [0, 1, -1]) || 2, al = rnd(-4, 4, [0]), be = rnd(-3, 4, [0]), c = pick([a + 1, a - 1]), P0 = al * a * a, Pc = (al + be * c) * (c - a) ** 2, t = lin([[1, 'X'], [-a, '']]);
return exo({
title: 'Polynômes ayant une racine double imposée', skill: 'Trouver une base d\'un sous-espace de polynômes et l\'utiliser', statement: r`$F$ est l'ensemble des polynômes $P \in \mathbb{R}_3[X]$ tels que $P(${a}) = P'(${a}) = 0$. Une base de $F$ est $\big((${t})^2,\ X(${t})^2\big)$.

Le polynôme $P \in F$ vérifie $P(0) = ${P0}$ et $P(${c}) = ${Pc}$. **Donner ses coordonnées $(\alpha, \beta)$ dans cette base.**

*Écrire $(\alpha ; \beta)$, sans les lettres.*`,
answer: `(${al} ; ${be})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`Écris $P = (\alpha + \beta X)(${t})^2$.`, hint2: r`$P(0) = ${a * a}\alpha$. Utilise ensuite $P(${c})$.`,
solution: r`$${a}$ est racine double de $P$, donc $(${t})^2$ divise $P$ : $P = (\alpha + \beta X)(${t})^2$, ce qui justifie la base donnée.

• $P(0) = ${a * a}\alpha = ${P0}$, donc $\alpha = ${al}$.
• $P(${c}) = \alpha ${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}\beta = ${Pc}$, car $(${c} - ${par(a)})^2 = 1$. Donc $\beta = ${be}$.

Ainsi $P = (${lin([[al, ''], [be, 'X']])})(${t})^2$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-EV1'(tier) {
return tire(tier, {
1: [combEV1, figEV1, sevEV1],
2: [eqEV1, polEV1, figEV1, sevEV1, completEV1],
3: [decEV1, nbdimEV1, interEV1, completEV1, jugerEV1, erreurEV1, ordreEV1],
4: [suitEV1, racdEV1, decEV1, ordreEV1, jugerEV1]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-EV1"] = "93d97c";
