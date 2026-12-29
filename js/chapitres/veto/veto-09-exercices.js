// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
generateL1_APP(tier) {
return this._L1tag(this._PSA_more('L1APP', tier) || this._L1APP_gen(tier));
},
_L1APP_gen(tier) {
if (tier === 2 && Math.random() < 0.45) return this._L1APP_dims();
if (tier === 2) return this._L1APP_ker();
if (tier === 4 && Math.random() < 0.8) return this._L1APP_struct();
return this._L1APP_legacy(tier);
},
generateL2_RED1(tier) {
const more = this._L23_more('L2RED1', tier);
if (more) return more;
const vp = (l1, l2) => `$\\lambda_1 = ${Math.min(l1, l2)}$ et $\\lambda_2 = ${Math.max(l1, l2)}$`;
const distinctPair = () => {
let l1, l2;
do { l1 = this.randInt(-4, 6); l2 = this.randInt(-4, 6); } while (l1 === l2);
return [l1, l2];
};
if (tier === 1 || tier === 2) {
const [l1, l2] = distinctPair();
const tr = l1 + l2;
const det = l1 * l2;
const chi = this.polyX([1, -tr, det], 'X');
const fact = `${this._L2_fx(Math.min(l1, l2))}${this._L2_fx(Math.max(l1, l2))}`;
const distr = [
[vp(-l1, -l2), 'La somme des valeurs propres est égale à la trace. Est-ce le cas ici ? Vérifier les signes.'],
[vp(l1 + 1, l2 - 1), 'La somme de ces deux nombres est bien égale à la trace. Comparer maintenant leur produit avec le déterminant.'],
['Aucune valeur propre réelle', 'Cela suppose un discriminant strictement négatif. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.'],
[vp(tr, det), 'Ces deux nombres sont la trace et le déterminant : ils donnent les coefficients de $\\chi_A$. Il reste à chercher ses racines.']
];
if (tier === 1) {
return this._mcqMots("Comparer la somme de ces deux nombres avec la trace, puis leur produit avec le déterminant.", 'L2-RED1', 1, 'Valeurs propres et polynôme caractéristique 2x2',
"Déterminer les valeurs propres d'une matrice à partir de sa trace et de son déterminant",
`Soit une matrice $A \\in \\mathcal{M}_2(\\mathbb{R})$ de trace $\\mathrm{Tr}(A) = ${tr}$ et de déterminant $\\det(A) = ${det}$. Quelles sont ses valeurs propres ?`,
vp(l1, l2), distr,
"En dimension 2 : $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.",
`Résous l'équation $${chi} = 0$.`,
`$\\chi_A(X) = ${chi} = ${fact}$. Les valeurs propres sont donc $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$ ; distinctes, elles rendent $A$ diagonalisable.`
);
}
let A;
do { A = this._L2_conj(this._L2_unimod(2), [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 30));
return this._mcqMots("Comparer la somme de ces deux nombres avec la trace, puis leur produit avec le déterminant.", 'L2-RED1', 2, "Valeurs propres d'une matrice 2x2",
'Calculer le polynôme caractéristique et ses racines',
`Déterminer les valeurs propres de la matrice $A = ${this._L2_pm(A)}$.`,
vp(l1, l2), [...distr, [vp(A[0][0], A[1][1]), 'Ce sont les coefficients diagonaux. On lit les valeurs propres sur la diagonale seulement si la matrice est triangulaire.']],
'$\\chi_A(X) = \\det(XI_2 - A) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.',
`Ici $\\mathrm{Tr}(A) = ${tr}$ et $\\det(A) = ${det}$.`,
`$\\mathrm{Tr}(A) = ${A[0][0] !== 0 && A[1][1] !== 0 ? `${A[0][0]} ${this.formatSign(A[1][1])} = ` : ''}${tr}$ et $\\det(A) = ${det}$, donc $\\chi_A(X) = ${chi} = ${fact}$. Valeurs propres : $${Math.min(l1, l2)}$ et $${Math.max(l1, l2)}$.`
);
}
if (tier === 3) {
const [l1, l2] = distinctPair();
let P, A;
do { P = this._L2_unimod(2); A = this._L2_conj(P, [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 30));
const isEig = (v, l) => (v[0] !== 0 || v[1] !== 0) && A[0][0] * v[0] + A[0][1] * v[1] === l * v[0] && A[1][0] * v[0] + A[1][1] * v[1] === l * v[1];
let v = [P[0][0], P[1][0]];
if (v[0] < 0 || (v[0] === 0 && v[1] < 0)) v = [-v[0], -v[1]];
const w = [P[0][1], P[1][1]];
const cands = [w, [v[1], v[0]], [v[0] + 1, v[1]], [v[0], v[1] + 1], [-v[1], v[0]], [1, 1], [1, -1]].filter((c) => !isEig(c, l1) && (c[0] !== 0 || c[1] !== 0));
const f = (c) => `$${this._L2_tuple(c)}$`;
return this.makeMcq('L2-RED1', 3, 'Vecteur propre associé à une valeur propre',
'Vérifier $Av = \\lambda v$ pour identifier un vecteur propre',
`Soit $A = ${this._L2_pm(A)}$, qui admet $\\lambda = ${l1}$ pour valeur propre. Lequel de ces vecteurs est un vecteur propre de $A$ associé à $\\lambda = ${l1}$ ?`,
f(v), cands.map((c) => [f(c), isEig(c, l2) ? 'C\'est bien un vecteur propre de $A$, mais associé à l\'autre valeur propre.'
: Math.abs((A[0][0] * c[0] + A[0][1] * c[1]) * v[1]) === Math.abs((A[1][0] * c[0] + A[1][1] * c[1]) * v[0]) ? `Calculer $Av$ pour ce vecteur : est-ce $${l1}$ fois $v$ ?`
: `Pour ce vecteur, $Av = ${this._L2_tuple([A[0][0] * c[0] + A[0][1] * c[1], A[1][0] * c[0] + A[1][1] * c[1]])}$. Est-ce $${l1}$ fois $v$ ?`]),
'$v$ est vecteur propre associé à $\\lambda$ si $v \\neq 0$ et $Av = \\lambda v$.',
`Calcule $Av$ pour chaque proposition et compare avec $${this.coefStr(l1, 'v')}$.`,
`Pour $v = ${this._L2_tuple(v)}$ : $Av = ${this._L2_tuple([A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]])} = ${l1} \\cdot ${this._L2_tuple(v)}$. C'est donc un vecteur propre associé à $${l1}$ (il engendre $E_{${l1}}(A) = \\ker(${this.poly([[1, 'A'], [-l1, 'I_2']])})$).`
);
}
const kind = this.randChoice(['dist', 'double', 'cplx']);
let A;
if (kind === 'dist') {
const [l1, l2] = distinctPair();
do { A = this._L2_conj(this._L2_unimod(2), [[l1, 0], [0, l2]]); } while (A.flat().some((x) => Math.abs(x) > 25));
} else if (kind === 'double') {
const l = this.randInt(-3, 4);
do { A = this._L2_conj(this._L2_unimod(2), [[l, this.randChoice([1, -1, 2])], [0, l]]); } while (A.flat().some((x) => Math.abs(x) > 25));
} else {
let ok = false;
while (!ok) {
A = [[this.randInt(-4, 4), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-4, 4)]];
const tr = A[0][0] + A[1][1];
ok = tr * tr - 4 * this._L2_det2(A) < 0;
}
}
const tr = A[0][0] + A[1][1];
const det = this._L2_det2(A);
const disc = tr * tr - 4 * det;
const chi = this.polyX([1, -tr, det], 'X');
const S = {
dist: 'Oui : $\\chi_A$ admet deux racines réelles distinctes',
double: 'Non : valeur propre double mais $A$ n\'est pas scalaire',
cplx: 'Non dans $\\mathbb{R}$ : $\\chi_A$ n\'a pas de racine réelle',
bad: 'Oui : toute matrice réelle $2 \\times 2$ est diagonalisable'
};
let sol;
if (kind === 'dist') sol = `$\\chi_A(X) = ${chi}$, de discriminant $${disc} > 0$ : deux valeurs propres réelles distinctes, donc $A$ est diagonalisable dans $\\mathbb{R}$.`;
else if (kind === 'double') sol = `$\\chi_A(X) = ${chi}${tr === 0 ? '' : ` = ${this._L2_fx(tr / 2)}^2`}$ : valeur propre double $${tr / 2}$. Si $A$ était diagonalisable, elle serait semblable à $${this.coefStr(tr / 2, 'I_2')}$, donc égale à $${this.coefStr(tr / 2, 'I_2')}$, ce qui n'est pas le cas.`;
else sol = `$\\chi_A(X) = ${chi}$ a pour discriminant $${disc} < 0$ : aucune valeur propre réelle, $A$ n'est pas diagonalisable dans $\\mathbb{R}$ (elle l'est dans $\\mathbb{C}$).`;
return this.makeMcq('L2-RED1', 4, 'Critère de diagonalisabilité',
'Décider si une matrice $2 \\times 2$ est diagonalisable dans $\\mathbb{R}$',
`La matrice $A = ${this._L2_pm(A)}$ est-elle diagonalisable dans $\\mathbb{R}$ ?`,
S[kind], Object.keys(S).filter((k) => k !== kind).map((k) => [S[k], {
dist: 'Cela suppose un discriminant strictement positif. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.',
double: 'Cela suppose un discriminant nul. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.',
cplx: 'Cela suppose un discriminant strictement négatif. Calculer $\\mathrm{Tr}(A)^2 - 4\\det(A)$.',
bad: 'La matrice $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ est un contre-exemple : sa seule valeur propre est $0$ et elle n\'est pas nulle. Étudier les racines de $\\chi_A$.'
}[k]]),
'Commence par calculer $\\chi_A(X) = X^2 - \\mathrm{Tr}(A)X + \\det(A)$.',
'Racines réelles distinctes : diagonalisable. Racine double : diagonalisable seulement si $A$ est scalaire.',
sol
);
},
_L2_col(v) {
return '\\begin{pmatrix} ' + v.join(' \\\\ ') + ' \\end{pmatrix}';
},
_L2_tuple(v) {
return '(' + v.join(', ') + ')';
},
_L2_det2(M) {
return M[0][0] * M[1][1] - M[0][1] * M[1][0];
},
_L2_mul(A, B) {
return A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
},
_L2_unimod(max = 2) {
let P;
do {
P = [[this.randInt(-max, max), this.randInt(-max, max)], [this.randInt(-max, max), this.randInt(-max, max)]];
} while (Math.abs(this._L2_det2(P)) !== 1 || P.flat().filter((x) => x === 0).length > 1);
return P;
},
_L2_conj(P, D) {
const d = this._L2_det2(P);
const Pi = [[P[1][1] * d, -P[0][1] * d], [-P[1][0] * d, P[0][0] * d]];
return this._L2_mul(this._L2_mul(P, D), Pi);
},
_L2_fx(r, X = 'X') {
return r === 0 ? X : `(${X} ${this.formatSign(-r)})`;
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
_L1APP_legacy(tier) {
if (tier === 1) {
const p1Variant = this.randChoice(['image_vecteur_concret', 'image_polynome_concret', 'projection_concrete', 'test_non_linearite_concret', 'theoreme_rang_concret']);
if (p1Variant === 'image_vecteur_concret') {
const a = this.randChoice([2, 3]);
const b = this.randChoice([1, -2, -3]);
const c = this.randChoice([1, -1, 4]);
const d = this.randChoice([2, 5]);
const x = this.randChoice([1, 2, -1]);
const y = this.randChoice([2, -2, 3]);
const fx = a * x + b * y;
const fy = c * x + d * y;
return this.makeMcq(
'L1-APP', 1, "Calcul concret de l'image d'un vecteur par une application linéaire",
"Évaluer une application linéaire définie sur $\\mathbb{R}^2$",
`Soit $f : \\mathbb{R}^2 \\to \\mathbb{R}^2$ définie par $f(x, y) = (${this.poly([[a, 'x'], [b, 'y']])}, \\, ${this.poly([[c, 'x'], [d, 'y']])})$. Quelle est l'image du vecteur $u = (${x}, ${y})$ par $f$ ?`,
`$f(${x}, ${y}) = (${fx}, ${fy})$`,
[
`$f(${x}, ${y}) = (${fx + 1}, ${fy - 1})$`,
`$f(${x}, ${y}) = (${fy}, ${fx})$`,
`$f(${x}, ${y}) = (${a * x}, ${d * y})$`
],
`Remplace $x$ par ${x} et $y$ par ${y} dans chaque composante de la formule.`,
`Première composante : $${a} \\times ${this.paren(x)} + ${this.paren(b)} \\times ${this.paren(y)} = ${fx}$. Seconde composante : $${c} \\times ${this.paren(x)} + ${d} \\times ${this.paren(y)} = ${fy}$.`,
`On applique directement la formule : $f(${x}, ${y}) = (${a} \\times ${this.paren(x)} + ${this.paren(b)} \\times ${this.paren(y)}, \\, ${c} \\times ${this.paren(x)} + ${d} \\times ${this.paren(y)}) = (${fx}, ${fy})$.`
);
} else if (p1Variant === 'image_polynome_concret') {
const a = this.randChoice([2, 3, 4]);
const b = this.randChoice([3, 5, -4]);
const c = this.randChoice([1, 2, -7]);
return this.makeMcq(
'L1-APP', 1, "Application de dérivation concrète sur $\\mathbb{R}_2[X]$",
"Calculer l'image d'un polynôme par l'opérateur de dérivation linéaire",
`Soit l'application de dérivation $D : \\mathbb{R}_2[X] \\to \\mathbb{R}_1[X]$ définie par $D(P) = P'$. Quelle est l'image du polynôme $P(X) = ${this.poly([[a, 'X^2'], [b, 'X'], [c, '']])}$ ?`,
`$D(P) = ${this.poly([[2 * a, 'X'], [b, '']])}$`,
[
`$D(P) = ${this.poly([[a, 'X'], [b, '']])}$`,
`$D(P) = ${this.poly([[2 * a, 'X^2'], [b, 'X']])}$`,
`$D(P) = ${this.poly([[2 * a, 'X'], [b + c, '']])}$`,
`$D(P) = ${this.poly([[2 * a, 'X'], [-b, '']])}$`
],
"Dérive terme à terme : $(a X^2)' = 2a X$, $(b X)' = b$, et $(c)' = 0$.",
`$(X^2)' = 2X$, donc $(${a}X^2)' = ${2 * a}X$.`,
`Par linéarité de la dérivation : $D(P) = ${a} \\times 2X ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${this.poly([[2 * a, 'X'], [b, '']])}$.`
);
} else if (p1Variant === 'projection_concrete') {
const x = this.randChoice([3, 5, -4]);
const y = this.randChoice([2, -6, 7]);
return this.makeMcq(
'L1-APP', 1, "Projecteur géométrique concret sur l'axe des abscisses",
"Identifier l'action et les propriétés d'un projecteur dans le plan",
`Soit $p : \\mathbb{R}^2 \\to \\mathbb{R}^2$ définie par $p(x, y) = (x, 0)$ (projection sur l'axe $(Ox)$ parallèlement à $(Oy)$). Que vaut $p(${x}, ${y})$ et quelle relation caractérise cette projection ?`,
`$p(${x}, ${y}) = (${x}, 0)$ et $p \\circ p = p$`,
[
[`$p(${x}, ${y}) = (0, ${y})$ et $p \\circ p = 0$`, "Cette image est la projection sur l'axe $(Oy)$. Et projeter une seconde fois ne donne pas toujours le vecteur nul."],
[`$p(${x}, ${y}) = (${x}, 0)$ et $p \\circ p = \\text{Id}$`, "L'image est juste, mais appliquer $p$ une seconde fois ne permet pas de retrouver la coordonnée $y$, qui a été perdue."],
[`$p(${x}, ${y}) = (${x}, ${y})$ et $p$ est bijective`, "Seuls les points de l'axe $(Ox)$ sont leur propre image. Et tous les points d'une même verticale ont la même image : $p$ est-elle injective ?"]
],
"La projection sur l'axe des abscisses annule la coordonnée $y$ et conserve $x$.",
"Calculer $p(p(x, y)) = p(x, 0) = (x, 0) = p(x, y)$ prouve l'idempotence $p^2 = p$.",
`$p(${x}, ${y}) = (${x}, 0)$. De plus, en réappliquant $p$, $p(p(x, y)) = p(x, 0) = (x, 0) = p(x, y)$, d'où $p \\circ p = p$ : $p$ est bien un projecteur vectoriel.`
);
} else if (p1Variant === 'test_non_linearite_concret') {
return this.makeMcq(
'L1-APP', 1, "Détection concrète de non-linéarité",
"Repérer les pièges de non-linéarité (termes constants, produits de variables)",
"Parmi les applications suivantes de $\\mathbb{R}^2$ dans $\\mathbb{R}$, laquelle n'est pas linéaire ?",
"$f(x, y) = 2x - 3y + 1$",
[
["$g(x, y) = 3x - 5y$", "$g$ est une combinaison de $x$ et de $y$, sans constante ni produit : elle est linéaire. L'application cherchée ne l'est pas."],
["$h(x, y) = -x + 4y$", "$h$ est une combinaison de $x$ et de $y$, sans constante ni produit : un coefficient négatif n'empêche pas la linéarité."],
["$k(x, y) = 7x$", "L'absence de $y$ n'empêche pas la linéarité : son coefficient est simplement $0$. Que vaut $k$ en $(0, 0)$ ?"]
],
"Pour toute application linéaire, l'image du vecteur nul est le vecteur nul ($f(0_E) = 0_F$).",
"Calcule l'image de $(0, 0)$ par chacune de ces applications.",
"Pour qu'une application soit linéaire, il faut que l'image de $(0, 0)$ soit $0$. Or $f(0, 0) = 2 \\times 0 - 3 \\times 0 + 1 = 1 \\neq 0$, où $f(x, y) = 2x - 3y + 1$ : $f$ est une fonction affine, mais elle n'est pas linéaire. Les trois autres sont des combinaisons linéaires de $x$ et $y$."
);
} else {
const dimE = this.randInt(3, 6);
const dimF = this.randInt(2, 5);
const dimKer = this.randInt(Math.max(1, dimE - dimF), dimE - 1);
const rg = dimE - dimKer;
const isSurj = rg === dimF;
const surjText = isSurj ? `est surjective (car rang = ${dimF})` : `n'est pas surjective (car rang < ${dimF})`;
const surjExpl = isSurj ? `Comme $\\text{rg}(f) = ${dimF}$, $f$ est bien surjective.` : `Comme $\\text{rg}(f) < ${dimF}$, $f$ n'est pas surjective.`;
return this.makeMcq(
'L1-APP', 1, "Théorème du rang appliqué à un exemple concret",
"Calculer le rang et déterminer la surjectivité",
`Soit une application linéaire $f : \\mathbb{R}^{${dimE}} \\to \\mathbb{R}^{${dimF}}$ telle que $\\dim(\\text{Ker} f) = ${dimKer}$. Que vaut $\\text{rg}(f)$ et $f$ est-elle surjective ?`,
`$\\text{rg}(f) = ${rg}$ et $f$ ${surjText}`,
[
`$\\text{rg}(f) = ${dimE}$ et $f$ est bijective`,
`$\\text{rg}(f) = ${dimKer}$ et $f$ est injective`,
`$\\text{rg}(f) = ${rg}$ et $f$ ${isSurj ? `n'est pas surjective (car rang < ${dimF + 1})` : 'est surjective'}`,
`$\\text{rg}(f) = ${dimE + dimKer}$ et $f$ ${surjText}`
],
"Applique le théorème du rang : $\\dim(E) = \\dim(\\text{Ker} f) + \\text{rg}(f)$.",
`Ici $\\dim(E) = ${dimE}$, donc $\\text{rg}(f) = ${dimE} - ${dimKer} = ${rg}$. Compare au dimensionnement de l'espace d'arrivée $\\mathbb{R}^{${dimF}}$.`,
`D'après le Théorème du Rang : $\\text{rg}(f) = \\dim(\\mathbb{R}^{${dimE}}) - \\dim(\\text{Ker} f) = ${dimE} - ${dimKer} = ${rg}$. L'application est surjective si et seulement si $\\text{rg}(f) = \\dim(\\mathbb{R}^{${dimF}}) = ${dimF}$. ${surjExpl}`
);
}
} else if (tier === 2) {
const p2Variant = this.randChoice(['concret_r3_r2_noyau_surj', 'concret_r2_r3_noyau_inj', 'concret_r2_r2_endomorphisme_lie', 'concret_r2_r2_isomorphisme', 'concret_derivation_r2_poly']);
if (p2Variant === 'concret_r3_r2_noyau_surj') {
return this.makeMcq(
'L1-APP', 2, "Noyau, image et surjectivité concrète : $\\mathbb{R}^3 \\to \\mathbb{R}^2$",
"Déterminer explicitement le noyau et déduire le rang et la surjectivité",
"Soit l'application linéaire $f : \\mathbb{R}^3 \\to \\mathbb{R}^2$ définie par $f(x, y, z) = (x + y, \\, y - z)$. Quel est son noyau $\\text{Ker}(f)$, et $f$ est-elle injective ou surjective ?",
"$\\text{Ker}(f) = \\text{Vect}((-1, 1, 1))$ : $f$ n'est pas injective, mais elle est surjective (rang = 2)",
[
"$\\text{Ker}(f) = \\{(0, 0, 0)\\}$ : $f$ est injective et surjective (isomorphisme)",
"$\\text{Ker}(f) = \\text{Vect}((1, 1, 1))$ : $f$ est injective mais non surjective",
"$\\text{Ker}(f) = \\mathbb{R}^3$ : $f$ est l'application nulle"
],
"Résous le système linéaire homogène définissant le noyau : $x + y = 0$ et $y - z = 0$.",
"En déduire $x = -y$ et $z = y$. Exprime le vecteur sous la forme $y(-1, 1, 1)$.",
"On cherche les $(x, y, z)$ tels que $f(x, y, z) = (0, 0)$ :\n$\\begin{cases} x + y = 0 \\\\ y - z = 0 \\end{cases} \\iff \\begin{cases} x = -y \\\\ z = y \\end{cases}$. Ainsi $(x, y, z) = (-y, y, y) = y(-1, 1, 1)$. Donc $\\text{Ker}(f) = \\text{Vect}((-1, 1, 1))$ (droite de dimension 1). Comme $\\text{Ker}(f) \\neq \\{0\\}$, $f$ n'est pas injective. Par le théorème du rang, $\\text{rg}(f) = 3 - 1 = 2 = \\dim(\\mathbb{R}^2)$, donc $f$ est surjective."
);
} else if (p2Variant === 'concret_r2_r3_noyau_inj') {
return this.makeMcq(
'L1-APP', 2, "Noyau, image et injectivité concrète : $\\mathbb{R}^2 \\to \\mathbb{R}^3$",
"Calculer le noyau, prouver l'injectivité et déterminer l'image",
"Soit l'application linéaire $g : \\mathbb{R}^2 \\to \\mathbb{R}^3$ définie par $g(x, y) = (x, \\, y, \\, x + y)$. Quel est son noyau $\\text{Ker}(g)$, et $g$ est-elle injective ou surjective ?",
"$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est injective mais n'est pas surjective (rang = 2 < 3)",
[
"$\\text{Ker}(g) = \\text{Vect}((1, -1))$ : $g$ n'est pas injective mais est surjective",
"$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est bijective (isomorphisme)",
"$\\text{Ker}(g) = \\mathbb{R}^2$ : le rang vaut 0"
],
"Résous $g(x, y) = (0, 0, 0) \\implies x = 0$ et $y = 0$.",
"Le rang vaut $\\dim(\\mathbb{R}^2) - \\dim(\\text{Ker} g) = 2 - 0 = 2$. Compare à la dimension de $\\mathbb{R}^3$.",
"$g(x, y) = (0, 0, 0) \\iff x = 0, y = 0, x+y = 0 \\iff (x, y) = (0, 0)$. Le noyau est réduit au vecteur nul : $\\text{Ker}(g) = \\{(0, 0)\\}$, donc $g$ est injective. Par le théorème du rang, $\\text{rg}(g) = 2 - 0 = 2$. L'espace d'arrivée $\\mathbb{R}^3$ est de dimension 3, donc $\\text{rg}(g) < 3$ : $g$ n'est pas surjective."
);
} else if (p2Variant === 'concret_r2_r2_endomorphisme_lie') {
return this.makeMcq(
'L1-APP', 2, "Noyau et image d'un endomorphisme non injectif de $\\mathbb{R}^2$",
"Déterminer le noyau d'un endomorphisme de rang 1",
"Soit l'endomorphisme $h : \\mathbb{R}^2 \\to \\mathbb{R}^2$ défini par $h(x, y) = (x - 2y, \\, -2x + 4y)$. Quel est son noyau et sa dimension ?",
"$\\text{Ker}(h) = \\text{Vect}((2, 1))$, de dimension 1 (donc $h$ n'est ni injective ni surjective)",
[
"$\\text{Ker}(h) = \\{(0, 0)\\}$, de dimension 0 ($h$ est un automorphisme)",
"$\\text{Ker}(h) = \\text{Vect}((1, -2))$, de dimension 1",
"$\\text{Ker}(h) = \\mathbb{R}^2$, de dimension 2"
],
"Résous $x - 2y = 0$ et $-2x + 4y = 0$.",
"Les deux équations sont proportionnelles ($L_2 = -2L_1$). On en déduit $x = 2y$.",
"$h(x, y) = (0, 0) \\iff x - 2y = 0 \\iff x = 2y$. Ainsi $(x, y) = (2y, y) = y(2, 1)$. Le noyau est la droite vectorielle $\\text{Vect}((2, 1))$, de dimension 1. Comme $\\dim(\\text{Ker} h) = 1 > 0$, $h$ n'est pas injective. Par le théorème du rang, $\\text{rg}(h) = 2 - 1 = 1 < 2$, donc $h$ n'est pas non plus surjective."
);
} else if (p2Variant === 'concret_r2_r2_isomorphisme') {
return this.makeMcq(
'L1-APP', 2, "Isomorphisme concret dans $\\mathbb{R}^2$",
"Vérifier qu'un déterminant non nul confère l'injectivité et la surjectivité",
"Soit l'application linéaire $f : \\mathbb{R}^2 \\to \\mathbb{R}^2$ définie par $f(x, y) = (2x + y, \\, x + 3y)$. Quelle est la nature de $f$ ?",
"$f$ est un isomorphisme (bijective) car $\\text{Ker}(f) = \\{(0, 0)\\}$ et $\\text{rg}(f) = 2$",
[
"$f$ n'est ni injective ni surjective",
"$f$ est seulement injective mais non surjective",
"$f$ est un projecteur car $f \\circ f = f$"
],
"La matrice associée dans la base canonique est $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$. Calcule son déterminant.",
"$\\det(A) = 2 \\times 3 - 1 \\times 1 = 5 \\neq 0$.",
"Le système $f(x, y) = (0, 0)$ admet pour matrice $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$. Son déterminant est $\\det(A) = 6 - 1 = 5 \\neq 0$. La matrice est donc inversible : le système n'admet que la solution triviale $(x, y) = (0, 0)$. Ainsi $\\text{Ker}(f) = \\{(0, 0)\\}$ (injective) et $\\text{rg}(f) = 2$ (surjective). En dimension finie, c'est un automorphisme (isomorphisme de $\\mathbb{R}^2$ dans lui-même)."
);
} else {
return this.makeMcq(
'L1-APP', 2, "Noyau et image de la dérivation dans $\\mathbb{R}_2[X]$",
"Déterminer noyau et image pour un opérateur polynomial concret",
"Soit l'endomorphisme de dérivation $D : \\mathbb{R}_2[X] \\to \\mathbb{R}_2[X]$ défini par $D(P) = P'$. Quel est son noyau $\\text{Ker}(D)$ et son image $\\text{Im}(D)$ ?",
"$\\text{Ker}(D) = \\mathbb{R}_0[X] = \\text{Vect}(1)$ et $\\text{Im}(D) = \\mathbb{R}_1[X] = \\text{Vect}(1, X)$",
[
"$\\text{Ker}(D) = \\{0\\}$ et $\\text{Im}(D) = \\mathbb{R}_2[X]$ (automorphisme)",
"$\\text{Ker}(D) = \\text{Vect}(X)$ et $\\text{Im}(D) = \\text{Vect}(X^2)$",
"$\\text{Ker}(D) = \\mathbb{R}_1[X]$ et $\\text{Im}(D) = \\mathbb{R}_0[X]$"
],
"Quels sont les polynômes dont la dérivée est le polynôme nul ?",
"Ce sont les polynômes constants : $\\text{Ker}(D) = \\mathbb{R}_0[X]$.",
"$P' = 0 \\iff P$ est constant, c'est-à-dire $P \\in \\mathbb{R}_0[X] = \\text{Vect}(1)$. Donc $\\dim(\\text{Ker} D) = 1$ : $D$ n'est pas injectif. De plus, la dérivée d'un polynôme de degré $\\le 2$ est un polynôme de degré $\\le 1$, donc $\\text{Im}(D) = \\mathbb{R}_1[X] = \\text{Vect}(1, X)$, de dimension $\\text{rg}(D) = 2 < 3$. $D$ n'est donc pas non plus surjectif."
);
}
} else if (tier === 3) {
const p3Variant = this.randChoice(['matrice_derivation_poly', 'matrice_canonique_r2', 'theoreme_du_rang_calcul', 'matrice_passage_changement_base', 'composition_matrices']);
if (p3Variant === 'matrice_derivation_poly') {
const deg = this.randChoice([2, 3, 4]);
const dimPoly = deg + 1;
const baseCan = deg === 4 ? '(1, X, X^2, X^3, X^4)' : (deg === 3 ? '(1, X, X^2, X^3)' : '(1, X, X^2)');
return this.makeMcq(
'L1-APP', 3, "Représentation matricielle de la dérivation dans $\\mathbb{R}_n[X]$",
"Construire la matrice d'un endomorphisme dans la base canonique",
`Dans l'espace $\\mathbb{R}_{${deg}}[X]$ muni de la base canonique $${baseCan}$, quelle est la taille et la nature de la matrice représentative de l'opérateur de dérivation $D : P \\mapsto P'$ ?`,
`Taille $${dimPoly} \\times ${dimPoly}$, triangulaire supérieure stricte (nilpotente)`,
[
[`Taille $${deg} \\times ${deg}$, inversible`, "Compte les vecteurs de la base canonique. Et comme $D(1) = 0$, cette matrice peut-elle être inversible ?"],
[`Taille $${dimPoly} \\times ${dimPoly}$, diagonale`, "Une matrice diagonale demanderait que $D(X)$ soit un multiple de $X$. Que vaut $D(X)$ ?"],
[`Taille $${deg} \\times ${dimPoly}$, triangulaire inférieure`, "$D$ est ici un endomorphisme : l'espace est le même au départ et à l'arrivée. Écris aussi les coordonnées de $D(X)$ en colonne."]
],
`La dimension de $\\mathbb{R}_n[X]$ est $n + 1$.`,
`Comme $\\deg(P') < \\deg(P)$, la dérivation abaisse le degré d'au moins 1, d'où la nilpotence.`,
`On a $\\dim(\\mathbb{R}_{${deg}}[X]) = ${dimPoly}$, donc la matrice est carrée d'ordre $${dimPoly} \\times ${dimPoly}$. Comme $D(1) = 0$ et $D(X^k) = k X^{k-1}$, les éléments diagonaux sont tous nuls : la matrice est nilpotente d'indice ${dimPoly} et triangulaire supérieure stricte.`
);
} else if (p3Variant === 'matrice_canonique_r2') {
const a = this.randChoice([2, 3, -1, 4]);
const b = this.randChoice([1, -2, 5]);
const c = this.randChoice([3, 1, -3]);
const d = this.randChoice([-1, 2, 4]);
return this.makeMcq(
'L1-APP', 3, "Matrice d'un endomorphisme dans la base canonique de $\\mathbb{R}^2$",
"Exprimer les images des vecteurs de base en colonnes de la matrice",
`Soit $f \\in \\mathcal{L}(\\mathbb{R}^2)$ défini par $f(x, y) = (${this.poly([[a, 'x'], [b, 'y']])}, \\, ${this.poly([[c, 'x'], [d, 'y']])})$. Quelle est la matrice $\\text{Mat}_{\\mathcal{B}_c}(f)$ dans la base canonique $\\mathcal{B}_c = (e_1, e_2)$ ?`,
`$\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$`,
[
`$\\begin{pmatrix} ${a} & ${c} \\\\ ${b} & ${d} \\end{pmatrix}$`,
`$\\begin{pmatrix} ${b} & ${a} \\\\ ${d} & ${c} \\end{pmatrix}$`,
`$\\begin{pmatrix} ${a} & 0 \\\\ 0 & ${d} \\end{pmatrix}$`
],
"Calcule $f(e_1) = f(1, 0)$ et $f(e_2) = f(0, 1)$.",
"Les coordonnées de $f(e_1)$ forment la première colonne, celles de $f(e_2)$ la seconde colonne.",
`On évalue $f$ sur la base canonique : $f(1, 0) = (${a}, ${c})$ forme la première colonne, et $f(0, 1) = (${b}, ${d})$ forme la seconde colonne. D'où $\\text{Mat}_{\\mathcal{B}_c}(f) = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$.`
);
} else if (p3Variant === 'theoreme_du_rang_calcul') {
const dimE = this.randInt(3, 7);
const dimF = this.randInt(2, 6);
const dimKer = this.randInt(Math.max(1, dimE - dimF), dimE - 1);
const rg = dimE - dimKer;
return this.makeMcq(
'L1-APP', 3, "Théorème du rang : Dimension du noyau et de l'image",
"Appliquer $\\dim E = \\dim \\text{Ker}(f) + \\text{rg}(f)$",
`Soit une application linéaire $f : E \\to F$ où $\\dim(E) = ${dimE}$ et $\\dim(F) = ${dimF}$. Si $\\dim(\\text{Ker} f) = ${dimKer}$, que vaut le rang $\\text{rg}(f)$ de $f$, et $f$ peut-elle être injective ?`,
`$\\text{rg}(f) = ${rg}$, et $f$ n'est pas injective (car $\\dim \\text{Ker} f = ${dimKer} \\neq 0$)`,
[
`$\\text{rg}(f) = ${dimE}$, et $f$ est injective`,
`$\\text{rg}(f) = ${dimF}$, et $f$ est injective`,
`$\\text{rg}(f) = ${rg}$, et $f$ est injective`,
`$\\text{rg}(f) = ${dimKer}$, et $f$ est surjective`
],
"Applique la relation fondamentale : $\\dim(E) = \\dim(\\text{Ker} f) + \\text{rg}(f)$.",
"Une application linéaire est injective si et seulement si son noyau est réduit au vecteur nul ($\\dim \\text{Ker} f = 0$).",
`D'après le théorème du rang : $\\text{rg}(f) = \\dim(E) - \\dim(\\text{Ker} f) = ${dimE} - ${dimKer} = ${rg}$. Comme $\\dim(\\text{Ker} f) = ${dimKer} > 0$, $\\text{Ker}(f) \\neq \\{0_E\\}$ : l'application n'est pas injective.`
);
} else if (p3Variant === 'matrice_passage_changement_base') {
const u1 = this.randChoice([1, 2]);
const u2 = this.randChoice([1, 3]);
const v1 = this.randChoice([0, 1]);
const v2 = this.randChoice([1, 2]);
let finalV1 = v1, finalV2 = v2;
if (u1 * v2 - u2 * v1 === 0) {
finalV1 = 1;
finalV2 = 0;
}
return this.makeMcq(
'L1-APP', 3, "Matrice de passage entre deux bases",
"Construire la matrice de passage $P_{\\mathcal{B} \\to \\mathcal{B}'}$",
`Dans $\\mathbb{R}^2$, on considère la base canonique $\\mathcal{B} = (e_1, e_2)$ et la nouvelle base $\\mathcal{B}' = (u, v)$ où $u = (${u1}, ${u2})$ et $v = (${finalV1}, ${finalV2})$. Quelle est la matrice de passage $P$ de $\\mathcal{B}$ vers $\\mathcal{B}'$ ?`,
`$P = \\begin{pmatrix} ${u1} & ${finalV1} \\\\ ${u2} & ${finalV2} \\end{pmatrix}$`,
[
`$P = \\begin{pmatrix} ${u1} & ${u2} \\\\ ${finalV1} & ${finalV2} \\end{pmatrix}$`,
`$P = \\begin{pmatrix} ${finalV1} & ${u1} \\\\ ${finalV2} & ${u2} \\end{pmatrix}$`,
`$P = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$`
],
"Par définition, les colonnes de la matrice de passage $P_{\\mathcal{B} \\to \\mathcal{B}'}$ sont les composantes des vecteurs de la NOUVELLE base $\\mathcal{B}'$ exprimés dans l'ancienne base $\\mathcal{B}$.",
"La première colonne est le vecteur $u$, la seconde colonne est le vecteur $v$.",
`La matrice de passage $P_{\\mathcal{B} \\to \\mathcal{B}'}$ est constituée en colonnes des coordonnées des vecteurs de la nouvelle base $\\mathcal{B}'$ dans l'ancienne base $\\mathcal{B}$ : colonne 1 = $u = \\begin{pmatrix} ${u1} \\\\ ${u2} \\end{pmatrix}$, colonne 2 = $v = \\begin{pmatrix} ${finalV1} \\\\ ${finalV2} \\end{pmatrix}$. Donc $P = \\begin{pmatrix} ${u1} & ${finalV1} \\\\ ${u2} & ${finalV2} \\end{pmatrix}$.`
);
} else {
return this.makeMcq(
'L1-APP', 3, "Matrice de la composée de deux applications linéaires",
"Relier la composition $g \\circ f$ au produit matriciel $M(g) \\times M(f)$",
"Soient $f, g \\in \\mathcal{L}(E)$ deux endomorphismes ayant pour matrices respectives $A$ et $B$ dans une base $\\mathcal{B}$. Quelle est la matrice de la composée $g \\circ f$ dans cette base ?",
"$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = B \\times A$",
[
["$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = A \\times B$", "Ce produit correspond à $f \\circ g$ : dans $g \\circ f$, quelle application agit en premier sur le vecteur colonne ?"],
["$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = A + B$", "La somme des matrices correspond à l'application $f + g$ : la composition se traduit par une autre opération."],
["$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = {}^t A \\times B$", "La transposition n'intervient pas dans une composition : elle sert, par exemple, pour les produits scalaires."]
],
"Attention à l'ordre d'application : pour tout vecteur $x$, $(g \\circ f)(x) = g(f(x))$.",
"En écriture matricielle : $Y = B(AX) = (BA)X$.",
"Comme $(g \\circ f)(x) = g(f(x))$, en calcul vectoriel matriciel on applique d'abord $A$ à $X$, puis $B$ au résultat : $Y = B(AX) = (BA)X$. La matrice de $g \\circ f$ est donc le produit $B \\times A$ (ordre inversé par rapport à l'écriture de composition)."
);
}
} else {
const p4Variant = this.randChoice(['carac_projecteur', 'carac_symetrie', 'equivalence_dim_finie', 'nilpotent_indice']);
if (p4Variant === 'carac_projecteur') {
return this.makeMcq(
'L1-APP', 4, "Caractérisation algébrique des projecteurs",
"Identifier un projecteur par la relation $p^2 = p$ et la décomposition de l'espace",
"Soit $p \\in \\mathcal{L}(E)$. Quelle relation algébrique caractérise le fait que $p$ est un projecteur, et quelle est la décomposition associée de $E$ ?",
"$p^2 = p$ et $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$",
[
"$p^2 = \\text{Id}_E$ et $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$",
"$p^2 = 0$ et $E = \\text{Ker}(p) + \\text{Im}(p)$",
"$p^3 = p$ et $\\text{Ker}(p) = \\text{Im}(p)$"
],
"Un projecteur vérifie $p \\circ p = p$ (idempotence).",
"Pour tout $x \\in E$, $x = (x - p(x)) + p(x)$ avec $x - p(x) \\in \\text{Ker}(p)$ et $p(x) \\in \\text{Im}(p)$.",
"Un endomorphisme est un projecteur ssi $p^2 = p$. On a alors $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$ : tout $x$ s'écrit $x = (x - p(x)) + p(x)$, avec $p(x - p(x)) = p(x) - p^2(x) = 0$, et si $y = p(z)$ vérifie $p(y) = 0$, alors $y = p(z) = p^2(z) = p(y) = 0$. La projection se fait sur $\\text{Im}(p)$ parallèlement à $\\text{Ker}(p)$."
);
} else if (p4Variant === 'carac_symetrie') {
return this.makeMcq(
'L1-APP', 4, "Caractérisation algébrique des symétries vectorielles",
"Identifier une symétrie par la relation $s^2 = \\text{Id}$ et la décomposition associée",
"Soit $s \\in \\mathcal{L}(E)$. Quelle relation algébrique caractérise une symétrie vectorielle, et quelle est la décomposition associée de $E$ ?",
"$s^2 = \\text{Id}_E$ et $E = \\text{Ker}(s - \\text{Id}) \\oplus \\text{Ker}(s + \\text{Id})$",
[
["$s^2 = -\\text{Id}_E$ et $E = \\text{Ker}(s) \\oplus \\text{Im}(s)$", "Tester avec un vecteur $x \\neq 0$ laissé fixe par la symétrie : $s(s(x))$ vaut-il $-x$ ?"],
["$s^2 = s$ et $E = \\text{Ker}(s) \\oplus \\text{Im}(s)$", "C'est la caractérisation d'un projecteur. Une symétrie est bijective : son noyau est réduit au vecteur nul."],
["$s = -s$ et $\\text{Ker}(s) = E$", "L'égalité $s = -s$ donne $2s = 0$ : seule l'application nulle la vérifie."]
],
"Une symétrie est une involution : $s \\circ s = \\text{Id}_E$.",
"Décompose $x = \\frac{x + s(x)}{2} + \\frac{x - s(x)}{2}$.",
"Une symétrie vérifie $s^2 = \\text{Id}_E$. Les vecteurs qui comptent sont ceux tels que $s(x) = x$ et ceux tels que $s(x) = -x$. Pour tout $x \\in E$, $x = \\frac{x + s(x)}{2} + \\frac{x - s(x)}{2}$ avec le premier terme invariant par $s$ (espace des points fixes $\\text{Ker}(s - \\text{Id})$) et le second inversé par $s$ ($\\text{Ker}(s + \\text{Id})$). La somme est directe."
);
} else if (p4Variant === 'equivalence_dim_finie') {
return this.makeMcq(
'L1-APP', 4, "Équivalences fondamentales en dimension finie",
"Maîtriser le théorème reliant injectivité, surjectivité et bijectivité",
"Soit $E$ un espace vectoriel de dimension FINIE $n$, et $f \\in \\mathcal{L}(E)$ un endomorphisme. Laquelle des équivalences est TOUJOURS vraie ?",
"$f \\text{ est injectif} \\iff f \\text{ est surjectif} \\iff f \\text{ est bijectif}$",
[
["$f \\text{ injectif} \\implies f = \\text{Id}_E$", "Contre-exemple : si $E \\neq \\{0\\}$, l'application $x \\mapsto 2x$ est injective et n'est pas l'identité."],
["L'équivalence entre injectivité et surjectivité reste vraie même en dimension infinie", "Contre-exemple : sur $\\mathbb{R}[X]$, la dérivation est surjective, mais tous les polynômes constants ont la même image."],
["$f \\text{ surjectif} \\implies \\text{Ker}(f) = E$", "$\\text{Ker}(f) = E$ signifie que $f$ est l'application nulle : est-elle surjective quand $E \\neq \\{0\\}$ ?"]
],
"Utilise le théorème du rang : $\\dim(E) = \\dim(\\text{Ker} f) + \\text{rg}(f)$.",
"Si $\\text{Ker}(f) = \\{0\\}$, alors $\\text{rg}(f) = \\dim(E)$, donc $f$ est surjectif.",
"D'après le Théorème du Rang : $\\dim(E) = \\dim(\\text{Ker} f) + \\text{rg}(f)$. Comme l'espace de départ et d'arrivée ont la même dimension finie : $\\text{Ker}(f) = \\{0\\} \\iff \\text{rg}(f) = \\dim(E)$. L'injectivité et la surjectivité sont donc strictement équivalentes en dimension finie. Attention : ceci est faux en dimension infinie (ex: la dérivation des polynômes est surjective mais non injective)."
);
} else {
return this.makeMcq(
'L1-APP', 4, "Endomorphisme nilpotent et indice de nilpotence",
"Démontrer la liberté de la famille générée par une puissance d'endomorphisme",
"Soit $u \\in \\mathcal{L}(E)$ avec $\\dim(E) = n$. S'il existe un vecteur $x_0 \\in E$ tel que $u^{n-1}(x_0) \\neq 0$ et $u^n = 0$, que peut-on affirmer ?",
"La famille $(x_0, u(x_0), u^2(x_0), \\dots, u^{n-1}(x_0))$ est libre et forme une base de $E$",
[
"La famille est liée car $u^n = 0$",
"$u$ est un isomorphisme de $E$",
"La dimension de $\\text{Ker}(u)$ est obligatoirement égale à $n$"
],
"Applique $u^{n-1}$ à une combinaison linéaire nulle $\\sum_{k=0}^{n-1} \\lambda_k u^k(x_0) = 0$ pour isoler le premier coefficient.",
"En composant successivement par les puissances de $u$, on montre que tous les coefficients sont nuls.",
"Soit $\\sum_{k=0}^{n-1} \\lambda_k u^k(x_0) = 0$. En composant par $u^{n-1}$, tous les termes avec $k \\ge 1$ s'annulent ($u^n = 0$), et il reste $\\lambda_0 u^{n-1}(x_0) = 0$, donc $\\lambda_0 = 0$. Par récurrence, tous les coefficients sont nuls. La famille de $n$ vecteurs est libre dans un espace de dimension $n$, c'est donc une base de $E$."
);
}
}
},
_L1APP_dims() {
const r = this.randChoice([1, 2, 2, 3]);
let M; let k = 0;
do {
const rows = [[this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)], [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]];
if (r === 1) rows[1] = rows[0].map((x) => x * this.randNonZero(-2, 2));
const l3 = r === 3 ? [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)] : rows[0].map((x, j) => this.randNonZero(-2, 2) * x + (r === 1 ? 0 : 1) * rows[1][j]);
M = this.shuffleArray([...rows, l3]);
k++;
} while ((this._L1rank(M) !== r || M.some((row) => row.every((x) => x === 0)) || M.some((row) => row.some((x) => Math.abs(x) > 9))) && k < 80);
const rk = this._L1rank(M);
const lin = (row) => this.poly(row.map((c, j) => [c, ['x', 'y', 'z'][j]]));
const opt = (a, b) => `$\\dim \\text{Ker}(f) = ${a}$ et $\\text{rg}(f) = ${b}$`;
return this._L1x(this.makeMcq(
'L1-APP', 2, 'Dimensions du noyau et de l\'image',
'Déterminer une base et la dimension du noyau et de l\'image d\'une application linéaire',
`Soit $f \\in \\mathcal{L}(\\mathbb{R}^3)$ définie par $f(x, y, z) = (${M.map(lin).join(', \\, ')})$. Déterminer $\\dim \\text{Ker}(f)$ et $\\text{rg}(f)$.`,
opt(3 - rk, rk),
[opt(rk, 3 - rk), opt(3 - rk, 3), opt(0, rk), opt(3 - rk + 1, rk), opt(3 - rk, rk + 1 > 3 ? rk - 1 : rk + 1)],
'$\\text{rg}(f)$ est le rang de la matrice de $f$ dans la base canonique : échelonne-la.',
'Le théorème du rang donne ensuite $\\dim \\text{Ker}(f) = 3 - \\text{rg}(f)$.',
`La matrice de $f$ dans la base canonique est $\\begin{pmatrix} ${M.map((row) => row.join(' & ')).join(' \\\\ ')} \\end{pmatrix}$ ; par échelonnement, elle a ${rk} pivot${rk > 1 ? 's' : ''}, donc $\\text{rg}(f) = ${rk}$. Par le théorème du rang, $\\dim \\text{Ker}(f) = 3 - ${rk} = ${3 - rk}$${rk === 3 ? ' : $f$ est un automorphisme' : ` : $f$ n'est ni injective ni surjective`}.`
), `(${3 - rk};${rk})`, 'Saisir (dim Ker(f) ; rg(f)), par exemple (1;2).');
},
_L1rank(M) {
const A = M.map((r) => r.slice());
let rank = 0;
const rows = A.length; const cols = A[0].length;
for (let c = 0; c < cols && rank < rows; c++) {
let p = rank;
while (p < rows && A[p][c] === 0) p++;
if (p === rows) continue;
[A[rank], A[p]] = [A[p], A[rank]];
for (let r = 0; r < rows; r++) {
if (r !== rank && A[r][c] !== 0) {
const f = A[r][c]; const g = A[rank][c];
A[r] = A[r].map((x, j) => x * g - A[rank][j] * f);
}
}
rank++;
}
return rank;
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
_L1APP_ker() {
const fam = this.randChoice(['r2r2', 'r3r2', 'r2r3']);
const norm = (v) => {
const g = v.reduce((acc, x) => (x === 0 ? acc : acc === 0 ? Math.abs(x) : this.gcd(acc, x)), 0) || 1;
let w = v.map((x) => x / g);
const f = w.find((x) => x !== 0);
if (f < 0) w = w.map((x) => -x);
return w.map((x) => x + 0);
};
const vec = (v) => `(${v.join(', ')})`;
const comp = (r, vars) => this.poly(r.map((c, i) => [c, vars[i]]));
if (fam === 'r2r2') {
let a; let b; let c; let d;
const sing = this.randInt(0, 1) === 1;
do {
a = this.randInt(-4, 4); b = this.randInt(-4, 4);
if (sing) { const k = this.randNonZero(-3, 3); c = k * a; d = k * b; }
else { c = this.randInt(-4, 4); d = this.randInt(-4, 4); }
} while ((a === 0 && b === 0) || (c === 0 && d === 0) || (sing ? false : a * d - b * c === 0));
const ker = norm([-b, a]);
const fstr = `f(x, y) = (${comp([a, b], ['x', 'y'])}, \\, ${comp([c, d], ['x', 'y'])})`;
const iso = '$\\text{Ker}(f) = \\{(0, 0)\\}$ : $f$ est un automorphisme (bijective)';
const K = (v) => `$\\text{Ker}(f) = \\text{Vect}(${vec(v)})$ : $f$ n'est ni injective ni surjective (rang 1)`;
const wrongKer = norm([b, a]).join() === ker.join() ? norm([b, -a]) : norm([b, a]);
const ans = sing ? K(ker) : iso;
return this.makeMcq(
'L1-APP', 2, "Noyau et nature d'un endomorphisme de $\\mathbb{R}^2$",
'Résoudre $f(u) = 0$ et appliquer le théorème du rang',
`Soit $f \\in \\mathcal{L}(\\mathbb{R}^2)$ définie par $${fstr}$. Que peut-on dire de $\\text{Ker}(f)$ et de $f$ ?`,
ans,
sing ? [
[iso, "Un automorphisme a une matrice de déterminant non nul. Calcule ce déterminant."],
[K(wrongKer), "Calcule l'image par $f$ du vecteur proposé : obtiens-tu $(0, 0)$ ? Vérifie les signes."],
[K(norm([a, b])), "Ce vecteur reprend les coefficients d'une équation du noyau. Calcule son image par $f$ : obtiens-tu $(0, 0)$ ?"],
[`$\\text{Ker}(f) = \\text{Vect}(${vec(ker)})$ : $f$ est surjective mais pas injective`, "Le noyau est juste. D'après le théorème du rang, quelle est la dimension de l'image ?"]
] : [
[K(ker), "Le vecteur proposé annule la première composante de $f$. Annule-t-il aussi la seconde ?"],
[K(norm([a, b])), "Ce vecteur reprend les coefficients de la première composante. Calcule son image par $f$ : obtiens-tu $(0, 0)$ ?"],
['$\\text{Ker}(f) = \\{(0, 0)\\}$ : $f$ est injective mais pas surjective', "Le noyau est juste. D'après le théorème du rang, quelle est la dimension de l'image ?"]
],
`Calcule le déterminant de la matrice $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$ de $f$ dans la base canonique.`,
'En dimension finie, un endomorphisme injectif est bijectif (théorème du rang).',
sing
? `$\\det = ${a * d - b * c}$ : les deux composantes sont proportionnelles et $f(x, y) = 0 \\iff ${comp([a, b], ['x', 'y'])} = 0$. Le vecteur $${vec(ker)}$ est solution, donc $\\text{Ker}(f) = \\text{Vect}(${vec(ker)})$ de dimension 1, et $\\text{rg}(f) = 2 - 1 = 1 < 2$.`
: `$\\det = ${a * d - b * c} \\neq 0$ : le système $f(x, y) = (0, 0)$ n'a que la solution nulle, $f$ est injective donc bijective (endomorphisme en dimension finie).`
);
}
if (fam === 'r3r2') {
let r1; let r2; let w;
do {
r1 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
r2 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
w = [r1[1] * r2[2] - r1[2] * r2[1], r1[2] * r2[0] - r1[0] * r2[2], r1[0] * r2[1] - r1[1] * r2[0]];
} while (w.every((x) => x === 0) || r1.filter((x) => x).length < 2 || r2.filter((x) => x).length < 2);
const ker = norm(w);
const V = ['x', 'y', 'z'];
const K = (v, nat) => `$\\text{Ker}(f) = \\text{Vect}(${vec(v)})$ : ${nat}`;
const good = "$f$ est surjective mais pas injective (rang 2)";
const alt = norm([ker[0], -ker[1], ker[2]]).join() === ker.join() ? norm([ker[1], ker[0], ker[2]]) : norm([ker[0], -ker[1], ker[2]]);
return this.makeMcq(
'L1-APP', 2, 'Noyau et surjectivité : $\\mathbb{R}^3 \\to \\mathbb{R}^2$',
'Résoudre le système homogène et en déduire le rang',
`Soit $f : \\mathbb{R}^3 \\to \\mathbb{R}^2$ définie par $f(x, y, z) = (${comp(r1, V)}, \\, ${comp(r2, V)})$. Déterminer $\\text{Ker}(f)$ et la nature de $f$.`,
K(ker, good),
[
[K(ker, "$f$ est injective mais pas surjective"), "Le noyau est juste, mais il contient des vecteurs non nuls : $f$ peut-elle être injective ?"],
[K(alt, good), "Calcule l'image par $f$ du vecteur proposé : ses deux composantes sont-elles nulles ?"],
['$\\text{Ker}(f) = \\{(0, 0, 0)\\}$ : $f$ est injective', "Le système a trois inconnues et seulement deux équations : la solution nulle peut-elle être la seule ?"],
[K(alt, "$f$ n'est ni injective ni surjective (rang 1)"), "Un rang égal à $1$ demanderait que les deux composantes de $f$ soient proportionnelles. Est-ce le cas ?"]
],
'Résous le système de deux équations à trois inconnues.',
'Par le théorème du rang, $\\text{rg}(f) = 3 - \\dim \\text{Ker}(f)$.',
`Les deux lignes ne sont pas proportionnelles : le système est de rang 2 et ses solutions forment une droite. On vérifie que $${vec(ker)}$ est solution : $${r1.map((c, i) => [c, ker[i]]).filter(([c, k]) => c && k).map(([c, k]) => `${this.paren(c)} \\times ${this.paren(k)}`).join(' + ') || '0'} = 0$ et $${r2.map((c, i) => [c, ker[i]]).filter(([c, k]) => c && k).map(([c, k]) => `${this.paren(c)} \\times ${this.paren(k)}`).join(' + ') || '0'} = 0$. Donc $\\text{Ker}(f) = \\text{Vect}(${vec(ker)})$, $f$ n'est pas injective, et $\\text{rg}(f) = 3 - 1 = 2 = \\dim \\mathbb{R}^2$ : $f$ est surjective.`
);
}
const inj = this.randInt(0, 2) === 0;
let rows;
do {
if (inj) rows = [0, 1, 2].map(() => [this.randInt(-3, 3), this.randInt(-3, 3)]);
else { const base = [this.randNonZero(-3, 3), this.randInt(-3, 3)]; rows = [0, 1, 2].map(() => { const k = this.randInt(-2, 2); return base.map((x) => k * x); }); }
} while (rows.filter((r) => r[0] || r[1]).length < 2 || this._L1rank(rows) !== (inj ? 2 : 1));
const V2 = ['x', 'y'];
const g = `g(x, y) = (${rows.map((r) => comp(r, V2)).join(', \\, ')})`;
const nz = rows.find((r) => r[0] || r[1]);
const ker = norm([-nz[1], nz[0]]);
const A1 = '$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est injective mais pas surjective (rang 2 < 3)';
const A2 = `$\\text{Ker}(g) = \\text{Vect}(${vec(ker)})$ : $g$ n'est ni injective ni surjective (rang 1)`;
const essai = 'Remplace $x$ et $y$ par les coordonnées de ce vecteur dans $g(x, y)$ : les trois composantes sont-elles nulles ?';
const dim = 'Le rang de $g$ est au plus $2$, et l\'espace d\'arrivée est de dimension $3$ : $g$ peut-elle atteindre tous les vecteurs de $\\mathbb{R}^3$ ?';
const faux = [
inj ? [A2, essai] : [A1, 'Compare les composantes de $g$ : sont-elles proportionnelles ? Combien d\'équations vraiment différentes faut-il résoudre ?'],
['$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est bijective', dim],
[`$\\text{Ker}(g) = \\text{Vect}(${vec(ker)})$ : $g$ est surjective`, dim],
[`$\\text{Ker}(g) = \\text{Vect}(${vec(norm([nz[0], nz[1]]))})$ : $g$ n'est ni injective ni surjective (rang 1)`, essai]
];
return Object.assign(this.makeMcq(
'L1-APP', 2, 'Noyau et injectivité : $\\mathbb{R}^2 \\to \\mathbb{R}^3$',
'Calculer le noyau et comparer le rang à la dimension d\'arrivée',
`Soit $g : \\mathbb{R}^2 \\to \\mathbb{R}^3$ définie par $${g}$. Que peut-on dire de $\\text{Ker}(g)$ et de $g$ ?`,
inj ? A1 : A2,
faux.map((x) => x[0]),
'Une application de $\\mathbb{R}^2$ dans $\\mathbb{R}^3$ a un rang au plus 2 : elle n\'est jamais surjective.',
'Cherche si deux composantes non proportionnelles existent.',
inj
? `Deux composantes ne sont pas proportionnelles, donc $g(x, y) = 0$ impose $x = y = 0$ : $g$ est injective, de rang 2 < 3, donc non surjective.`
: `Toutes les composantes sont proportionnelles à $${comp(nz, V2)}$ : $g(x, y) = 0 \\iff ${comp(nz, V2)} = 0$, d'où $\\text{Ker}(g) = \\text{Vect}(${vec(ker)})$ et $\\text{rg}(g) = 1$.`
), { fautes: faux.map(([a, m]) => ({ a, m })) });
},
_L1APP_struct() {
const fam = this.randChoice(['proj', 'sym', 'nil', 'rank']);
const D = (v) => `$${v}$`;
const n = this.randInt(3, 8);
if (fam === 'proj') {
const k = this.randInt(1, n - 1);
return this.makeMcq(
'L1-APP', 4, 'Projecteur : trace et rang',
'Utiliser $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$ et $\\mathrm{tr}(p) = \\text{rg}(p)$',
`Soit $p$ un projecteur de $\\mathbb{R}^{${n}}$ ($p \\circ p = p$) de trace $${k}$. Que vaut $\\dim \\text{Ker}(p)$ ?`,
D(n - k), [k, n, n - k + 1, 0].filter((x) => x !== n - k).map(D),
'Dans une base adaptée à $\\text{Im}(p) \\oplus \\text{Ker}(p)$, la matrice de $p$ est diagonale avec des $1$ et des $0$.',
'La trace compte donc les $1$, c\'est-à-dire $\\text{rg}(p)$.',
`$\\text{rg}(p) = \\mathrm{tr}(p) = ${k}$, et par le théorème du rang $\\dim \\text{Ker}(p) = ${n} - ${k} = ${n - k}$.`
);
}
if (fam === 'sym') {
const k = this.randInt(1, n - 1);
const askDet = this.randInt(0, 1) === 1;
const v = askDet ? (k % 2 === 0 ? 1 : -1) : n - 2 * k;
return this.makeMcq(
'L1-APP', 4, 'Symétrie vectorielle : trace et déterminant',
'Diagonaliser une symétrie dans une base adaptée à $\\text{Ker}(s - \\text{Id}) \\oplus \\text{Ker}(s + \\text{Id})$',
`Soit $s$ une symétrie de $\\mathbb{R}^{${n}}$ ($s \\circ s = \\text{Id}$) telle que $\\dim \\text{Ker}(s + \\text{Id}) = ${k}$. Que vaut ${askDet ? '$\\det(s)$' : '$\\mathrm{tr}(s)$'} ?`,
D(v),
(askDet ? [-v, 0, n - 2 * k === v ? n : n - 2 * k, k] : [n - k, k - n, 2 * k - n === v ? n : 2 * k - n, n]).filter((x) => x !== v).map(D),
'$E = \\text{Ker}(s - \\text{Id}) \\oplus \\text{Ker}(s + \\text{Id})$.',
`Dans une base adaptée, la matrice de $s$ est diagonale avec $${n - k}$ coefficients $1$ et $${k}$ coefficients $-1$.`,
askDet ? `$\\det(s) = ${this.pow('1', n - k)} \\times ${this.pow('(-1)', k)} = ${v}$.` : `$\\mathrm{tr}(s) = ${n - k} \\times 1 + ${k} \\times (-1) = ${v}$.`
);
}
if (fam === 'nil') {
const v = Math.floor(n / 2);
return this.makeMcq(
'L1-APP', 4, 'Endomorphisme de carré nul',
'Exploiter $\\text{Im}(u) \\subset \\text{Ker}(u)$ et le théorème du rang',
`Soit $u \\in \\mathcal{L}(\\mathbb{R}^{${n}})$ tel que $u \\circ u = 0$. Quelle est la plus grande valeur possible de $\\text{rg}(u)$ ?`,
D(v), [n, n - 1, v + 1, n % 2 === 0 ? v - 1 : Math.ceil(n / 2)].filter((x) => x !== v && x >= 0).map(D),
'$u \\circ u = 0$ signifie $\\text{Im}(u) \\subset \\text{Ker}(u)$.',
'Combine $\\text{rg}(u) \\le \\dim \\text{Ker}(u)$ avec le théorème du rang.',
`$\\text{rg}(u) \\le \\dim \\text{Ker}(u) = ${n} - \\text{rg}(u)$, donc $2\\,\\text{rg}(u) \\le ${n}$ et $\\text{rg}(u) \\le ${v}$. Cette valeur est atteinte (par exemple $u(e_{2i}) = e_{2i-1}$, les autres vecteurs de base étant envoyés sur $0$).`
);
}
const m = this.randInt(2, 7);
const r = this.randInt(1, Math.min(n, m) - (n === m ? 1 : 0));
const askInj = this.randInt(0, 1) === 1;
const injective = r === n;
const surjective = r === m;
const A = `$\\dim \\text{Ker}(f) = ${n - r}$ ; $f$ ${injective ? 'est injective' : "n'est pas injective"} et ${surjective ? 'est surjective' : "n'est pas surjective"}`;
return this.makeMcq(
'L1-APP', 4, 'Théorème du rang : synthèse',
'Relier rang, noyau, injectivité et surjectivité',
`Soit $f \\in \\mathcal{L}(\\mathbb{R}^{${n}}, \\mathbb{R}^{${m}})$ de rang $${r}$. ${askInj ? 'Que vaut la dimension du noyau, et' : 'Quelle est la dimension du noyau, et'} $f$ est-elle injective ou surjective ?`,
A,
[
[`$\\dim \\text{Ker}(f) = ${m - r === n - r ? n - r + 1 : m - r}$ ; $f$ ${injective ? 'est injective' : "n'est pas injective"} et ${surjective ? 'est surjective' : "n'est pas surjective"}`, m === n ? `Contrôler la première valeur : la dimension du noyau et le rang doivent avoir pour somme $${n}$.` : `Le rang a été retiré de $${m}$, la dimension de l'espace d'arrivée : le théorème du rang porte sur l'espace de départ.`],
[`$\\dim \\text{Ker}(f) = ${n - r}$ ; $f$ ${injective ? "n'est pas injective" : 'est injective'} et ${surjective ? 'est surjective' : "n'est pas surjective"}`, `La dimension du noyau est juste. Que dit-elle de l'injectivité ? Une application linéaire est injective quand son noyau est réduit au vecteur nul.`],
[`$\\dim \\text{Ker}(f) = ${n - r}$ ; $f$ ${injective ? 'est injective' : "n'est pas injective"} et ${surjective ? "n'est pas surjective" : 'est surjective'}`, `La dimension du noyau est juste. Pour la surjectivité, comparer le rang à la dimension de l'espace d'arrivée.`],
[`$\\dim \\text{Ker}(f) = ${r}$ ; $f$ est bijective`, `Ces deux affirmations se contredisent : une application bijective a un noyau réduit au vecteur nul, donc de dimension $0$. Et $${r}$ est le rang de $f$.`]
],
'$\\dim \\mathbb{R}^{' + n + '} = \\dim \\text{Ker}(f) + \\text{rg}(f)$.',
`$f$ est injective ssi $\\text{rg}(f) = ${n}$ ; surjective ssi $\\text{rg}(f) = ${m}$.`,
`$\\dim \\text{Ker}(f) = ${n} - ${r} = ${n - r}$. ${injective ? 'Le noyau est nul : $f$ est injective.' : 'Le noyau est non nul : $f$ n\'est pas injective.'} ${surjective ? `$\\text{rg}(f) = ${m}$ : $f$ est surjective.` : `$\\text{rg}(f) = ${r} < ${m}$ : $f$ n'est pas surjective.`}`
);
},
_cp_mat2(l1, l2) {
for (let k = 0; k < 200; k++) {
const a = this.randInt(-5, 6);
const d = l1 + l2 - a;
const bc = a * d - l1 * l2;
const divs = [];
for (let b = -6; b <= 6; b++) if (b !== 0 && bc % b === 0 && Math.abs(bc / b) <= 9) divs.push(b);
if (!divs.length) continue;
const b = this.randChoice(divs);
const c = bc / b;
if (c === 0 && Math.random() < 0.7) continue;
return [a, b, c, d];
}
return [l1, 1, 0, l2];
},
_cp_pm(M) {
return `\\begin{pmatrix} ${M[0]} & ${M[1]} \\\\ ${M[2]} & ${M[3]} \\end{pmatrix}`;
},
gen_capes_02(t) {
if (this._cp_static()) return null;
const C = 'capes-02';
let l1 = this.randInt(-5, 5);
let l2 = this.randInt(-5, 6);
if (l1 === l2) l2 = l1 + this.randInt(1, 3);
if (l1 > l2) [l1, l2] = [l2, l1];
const M = this._cp_mat2(l1, l2);
const [a, b, c, d] = M;
const tr = a + d; const det = a * d - b * c;
if (t === 1) {
const v1 = this.randInt(0, 2);
if (v1 === 1) {
return this.makeExact(C, 1, 'Polynôme caractéristique d\'une matrice 2×2',
'Exprimer le polynôme caractéristique à l\'aide de la trace et du déterminant',
`Soit $A = ${this._cp_pm(M)}$. On écrit $\\chi_A(X) = X^2 + pX + q$. Donner $(p ; q)$.`,
`(${-tr};${det})`,
'$\\chi_A(X) = \\det(XI_2 - A) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
`Ici $\\operatorname{tr}(A) = ${tr}$ ; il reste à calculer $\\det(A)$.`,
`$\\operatorname{tr}(A) = ${d === 0 ? '' : `${a} ${d < 0 ? '-' : '+'} ${Math.abs(d)} = `}${tr}$ et $\\det(A) = ${this.paren(a)} \\times ${this.paren(d)} - ${this.paren(b)} \\times ${this.paren(c)} = ${det}$, donc $\\chi_A(X) = ${this.polyX([1, -tr, det], 'X')}$, c'est-à-dire $p = ${-tr}$ et $q = ${det}$.`,
{ instruction: 'Saisir le couple (p ; q), par exemple (-1;-6).' });
}
if (v1 === 2) {
const l3 = this.randInt(-4, 5);
const sp = [l1, l2, l3].sort((x, y) => x - y);
const s = l1 + l2 + l3;
const pr = l1 * l2 * l3;
return this.makeExact(C, 1, 'Trace et déterminant d\'une matrice diagonalisable',
'Relier la trace et le déterminant aux valeurs propres',
`Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ une matrice diagonalisable dont les valeurs propres, comptées avec leur multiplicité, sont $${sp[0]}$, $${sp[1]}$ et $${sp[2]}$. Donner $(\\operatorname{tr}(A) ; \\det(A))$.`,
`(${s};${pr})`,
'$A$ est semblable à la matrice diagonale de ses valeurs propres ; la trace et le déterminant sont invariants par similitude.',
`La trace est la somme des valeurs propres : ici $\\operatorname{tr}(A) = ${s}$.`,
`$A = PDP^{-1}$ avec $D = \\operatorname{diag}(${sp.join(', ')})$, donc $\\operatorname{tr}(A) = \\operatorname{tr}(D) = ${s}$ et $\\det(A) = \\det(D) = ${this.paren(sp[0])} \\times ${this.paren(sp[1])} \\times ${this.paren(sp[2])} = ${pr}$.`,
{ instruction: 'Saisir le couple (trace ; déterminant), par exemple (2;-6).' });
}
return this.makeExact(C, 1, 'Valeurs propres d\'une matrice 2×2',
'Calculer le polynôme caractéristique et les valeurs propres',
`Déterminer les valeurs propres $\\lambda_1 < \\lambda_2$ de $A = ${this._cp_pm(M)}$.`,
`(${l1};${l2})`,
'$\\chi_A(X) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
`Ici $\\operatorname{tr}(A) = ${tr}$ et $\\det(A) = ${det}$.`,
`$\\chi_A(X) = ${this.polyX([1, -tr, det], 'X')}$, de racines $${l1}$ et $${l2}$ (somme $${tr}$, produit $${det}$). Deux valeurs propres distinctes en dimension $2$ : $A$ est diagonalisable.`,
{ instruction: 'Saisir le couple (lambda1 ; lambda2) dans l\'ordre croissant, par exemple (-2;3).' });
}
if (t === 2) {
const v2 = this.randInt(0, 2);
if (v2 === 1) {
const lam = this.randChoice([l1, l2]);
const y0 = lam - a;
return this.makeExact(C, 2, 'Valeur propre associée à un vecteur',
'Reconnaître un vecteur propre et sa valeur propre',
`Soit $A = ${this._cp_pm(M)}$ et $X = \\begin{pmatrix} ${b} \\\\ ${y0} \\end{pmatrix}$. Vérifier que $X$ est un vecteur propre de $A$ et donner la valeur propre associée.`,
String(lam),
'Calcule $AX$ et compare le résultat à $X$.',
`La première composante de $AX$ est $${this.paren(a)} \\times ${this.paren(b)} + ${this.paren(b)} \\times ${this.paren(y0)}$.`,
`$AX = \\begin{pmatrix} ${b * lam} \\\\ ${y0 * lam} \\end{pmatrix} = ${this.paren(lam)} \\times \\begin{pmatrix} ${b} \\\\ ${y0} \\end{pmatrix}$ : le vecteur $X$, non nul, est donc un vecteur propre de $A$ associé à la valeur propre $${lam}$.`);
}
if (v2 === 2) {
const al = this.randNonZero(-3, 3);
const be = this.randInt(-4, 4);
const pv = (x) => x * x + al * x + be;
const m1 = pv(l1);
const m2 = pv(l2);
const mn = Math.min(m1, m2);
const mx = Math.max(m1, m2);
const rest = this.poly([[al, 'A'], [be, 'I_2']]).replace(/^(?=[^-])/, '+ ').replace(/^-/, '- ');
return this.makeExact(C, 2, 'Spectre d\'un polynôme de matrice',
'Utiliser que $P(\\lambda)$ est valeur propre de $P(A)$',
`Soit $A = ${this._cp_pm(M)}$, dont les valeurs propres sont $${l1}$ et $${l2}$. On pose $B = A^2 ${rest}$. Donner les valeurs propres $\\mu_1 \\le \\mu_2$ de $B$.`,
`(${mn};${mx})`,
'Si $AX = \\lambda X$, alors $P(A)X = P(\\lambda)X$ pour tout polynôme $P$.',
`Pour $\\lambda = ${l1}$, on trouve $\\mu = ${m1}$.`,
`$A$ a deux valeurs propres distinctes, elle est donc diagonalisable : dans une base de vecteurs propres, $B = P(A)$ est diagonale, de coefficients $P(\\lambda)$, avec $P(X) = ${this.polyX([1, al, be], 'X')}$. Ainsi $P(${l1}) = ${m1}$ et $P(${l2}) = ${m2}$, d'où $(\\mu_1 ; \\mu_2) = (${mn} ; ${mx})$.`,
{ instruction: 'Saisir le couple (mu1 ; mu2) dans l\'ordre croissant, par exemple (-1;5).' });
}
return this.makeExact(C, 2, 'Vecteur propre d\'une matrice 2×2',
'Déterminer un sous-espace propre',
`La matrice $A = ${this._cp_pm(M)}$ admet la valeur propre $${l1}$. Déterminer le réel $y$ tel que $\\begin{pmatrix} 1 \\\\ y \\end{pmatrix}$ soit un vecteur propre associé.`,
this._cp_q(l1 - a, b),
'Résous $(A - \\lambda I_2)X = 0$.',
`La première ligne donne $${this.poly([[a, ''], [b, 'y']])} = ${l1}$.`,
`$AX = \\lambda X$ avec $\\lambda = ${l1}$ et $X = \\begin{pmatrix} 1 \\\\ y \\end{pmatrix}$ : la première ligne donne $${this.poly([[a, ''], [b, 'y']])} = ${l1}$, d'où $y = ${this.frac(l1 - a, b)}$ ; ${c === 0 && d === l1 ? `la seconde ligne de $A - \\lambda I_2$ est nulle : elle n'impose aucune condition sur $y$ (le système est de rang $1$).` : `la seconde, $${this.poly([[c, ''], [d, 'y']])} = ${this.poly([[l1, 'y']])}$, est alors automatiquement vérifiée (le système est de rang $1$).`}`);
}
if (t === 3) {
const n = this.randInt(3, 5);
if (this.randInt(0, 1)) {
const v = l1 ** n + l2 ** n;
return this.makeExact(C, 3, 'Trace d\'une puissance de matrice',
'Utiliser la diagonalisation pour calculer $A^n$',
`Soit $A = ${this._cp_pm(M)}$. Calculer $\\operatorname{tr}(A^{${n}})$.`,
String(v),
'$A$ est semblable à une matrice diagonale, et la trace est un invariant de similitude.',
`Commence par les valeurs propres de $A$ (trace $${tr}$, déterminant $${det}$).`,
`Les valeurs propres de $A$ sont $${l1}$ et $${l2}$ ; $A = PDP^{-1}$ donne $A^{${n}} = PD^{${n}}P^{-1}$, donc $\\operatorname{tr}(A^{${n}}) = ${this.paren(l1)}^{${n}} + ${this.paren(l2)}^{${n}} = ${v}$.`);
}
const al = tr * tr - det; const be = -tr * det;
return this.makeExact(C, 3, 'Polynôme annulateur et puissances',
'Utiliser le théorème de Cayley-Hamilton',
`Soit $A = ${this._cp_pm(M)}$. D'après le théorème de Cayley-Hamilton, on peut écrire $A^3 = \\alpha A + \\beta I_2$. Donner $(\\alpha ; \\beta)$.`,
`(${al};${be})`,
'$\\chi_A(A) = A^2 - \\operatorname{tr}(A)A + \\det(A)I_2 = 0$.',
`Ici $A^2 = ${this.poly([[tr, 'A'], [-det, 'I_2']])}$ ; multiplie par $A$ puis remplace de nouveau $A^2$.`,
`$A^2 = ${this.poly([[tr, 'A'], [-det, 'I_2']])}$, donc $A^3 = A \\cdot A^2 = ${this.poly([[tr, 'A^2'], [-det, 'A']])}$ ; en remplaçant $A^2$, on obtient $A^3 = ${this.poly([[al, 'A'], [be, 'I_2']])}$. D'où $\\alpha = ${al}$ et $\\beta = ${be}$.`,
{ instruction: 'Saisir le couple (alpha ; beta), par exemple (7;-6).' });
}
const v4 = this.randInt(0, 2);
if (v4 === 1) {
const lam1 = this.randInt(-3, 4);
let mu1 = this.randInt(-3, 4);
if (mu1 === lam1) mu1 = lam1 + 2;
const x1 = this.randNonZero(-3, 3);
const y1 = this.randNonZero(-3, 3);
const delta = mu1 - lam1;
return this.makeExact(C, 4, 'Paramètre et diagonalisabilité',
'Déterminer un paramètre à l\'aide du critère de diagonalisabilité',
`Soit $t \\in \\mathbb{R}$ et $A = \\begin{pmatrix} ${lam1} & ${x1} & ${y1} \\\\ 0 & ${mu1} & t \\\\ 0 & 0 & ${lam1} \\end{pmatrix}$. Déterminer l'unique valeur de $t$ pour laquelle $A$ est diagonalisable.`,
this._cp_q(y1 * delta, x1),
`$A$ est triangulaire : $${lam1}$ est valeur propre double et $${mu1}$ valeur propre simple. $A$ est donc diagonalisable si et seulement si $\\dim E_{${lam1}}(A) = 2$.`,
`Écris $A - \\lambda I_3$ pour $\\lambda = ${lam1}$ et cherche $t$ pour que ses deux premières lignes soient proportionnelles.`,
`Pour $\\lambda = ${lam1}$ : $A - \\lambda I_3 = \\begin{pmatrix} 0 & ${x1} & ${y1} \\\\ 0 & ${delta} & t \\\\ 0 & 0 & 0 \\end{pmatrix}$. Comme $\\dim E_{\\lambda}(A) = 3 - \\operatorname{rg}(A - \\lambda I_3)$, $A$ est diagonalisable si et seulement si ce rang vaut $1$, c'est-à-dire si les lignes $(${x1} ; ${y1})$ et $(${delta} ; t)$ sont proportionnelles : $${x1 === 1 ? '' : x1 === -1 ? '-' : x1}t = ${this.paren(y1)} \\times ${this.paren(delta)}$. D'où $t = ${this.frac(y1 * delta, x1)}$.`);
}
if (v4 === 2) {
const lam2 = this.randInt(-3, 4);
const mu2 = this.randChoice([lam2, this.randInt(-3, 4), this.randInt(-3, 4)]);
const s2 = this.randChoice([0, this.randNonZero(-3, 3), this.randNonZero(-3, 3)]);
const sep = mu2 !== lam2;
const deg = (s2 !== 0 ? 2 : 1) + (sep ? 1 : 0);
const fx = (v) => (v === 0 ? 'X' : v > 0 ? `(X - ${v})` : `(X + ${-v})`);
const piB = s2 !== 0 ? `${fx(lam2)}^2` : fx(lam2);
const piA = piB + (sep ? ` ${fx(mu2)}` : '');
const Bt = `\\begin{pmatrix} ${lam2} & ${s2} \\\\ 0 & ${lam2} \\end{pmatrix}`;
return this.makeExact(C, 4, 'Degré du polynôme minimal',
'Déterminer un polynôme minimal à l\'aide d\'une décomposition par blocs',
`Soit $A = \\begin{pmatrix} ${lam2} & ${s2} & 0 \\\\ 0 & ${lam2} & 0 \\\\ 0 & 0 & ${mu2} \\end{pmatrix}$. Quel est le degré du polynôme minimal $\\pi_A$ de $A$ ?`,
String(deg),
'Les racines de $\\pi_A$ sont exactement les valeurs propres de $A$ ; $A$ étant diagonale par blocs, $\\pi_A$ est le ppcm des polynômes minimaux de ses blocs.',
`Étudie le bloc $B = ${Bt}$ : compare $B - \\lambda I_2$ à la matrice nulle pour $\\lambda = ${lam2}$.`,
`Le bloc $B = ${Bt}$ a pour polynôme minimal $${piB}$ ${s2 !== 0 ? `: $B - \\lambda I_2$ (avec $\\lambda = ${lam2}$) est non nulle et de carré nul` : `: $B$ est une matrice scalaire`}. Le bloc $(${mu2})$ a pour polynôme minimal $${fx(mu2)}$. Le polynôme $\\pi_A$ est le ppcm de ces deux polynômes : $\\pi_A = ${piA}$, de degré $${deg}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const lam = this.randInt(-3, 4);
let mu = this.randInt(-3, 4);
if (mu === lam) mu = lam + 2;
const dim = this.randInt(1, 3);
const n = dim === 3 ? 4 : this.randInt(3, 4);
const k = n - 1;
const rank = n - dim;
const nz = () => this.randNonZero(-3, 3);
const bloc = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j === k ? (i === k ? mu - lam : this.randInt(-3, 3)) : 0)));
if (k === 2 && dim === 1) bloc[0][1] = nz();
if (k === 3 && dim === 1) { bloc[0][1] = nz(); bloc[1][2] = nz(); bloc[0][2] = this.randInt(-3, 3); }
if (k === 3 && dim === 2) this.randChoice([() => { bloc[0][1] = nz(); bloc[0][2] = this.randInt(-3, 3); }, () => { bloc[0][2] = nz(); bloc[1][2] = this.randInt(-3, 3); }, () => { bloc[1][2] = nz(); }])();
const tex = (X) => '\\begin{pmatrix} ' + X.map((l) => l.join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
const ml = lam === 0 ? 'A' : `A ${lam > 0 ? '-' : '+'} ${Math.abs(lam) === 1 ? '' : Math.abs(lam)}I_${n}`;
const debut = rank === 1 ? `les ${k === 2 ? 'deux' : 'trois'} premières colonnes sont nulles`
: rank === 2 ? `les ${k === 2 ? 'deux' : 'trois'} premières colonnes ne sont pas toutes nulles, mais elles sont proportionnelles à une même colonne`
: 'la première colonne est nulle, et les deux suivantes ne sont pas proportionnelles';
const col = rank === 1 ? 'La dernière colonne n\'est pas nulle.' : 'La dernière colonne est la seule dont le dernier coefficient n\'est pas nul : elle n\'est pas combinaison linéaire des autres.';
return this.makeExact(C, 4, 'Dimension d\'un sous-espace propre',
'Utiliser le théorème du rang pour étudier la diagonalisabilité',
`Soit $A = ${tex(bloc.map((l, i) => l.map((x, j) => (i === j ? (i === k ? mu : lam) : x))))}$. Quelle est la dimension du sous-espace propre $E_{${lam}}(A) = \\operatorname{Ker}(${ml})$ ?`,
String(dim),
`Théorème du rang : $\\dim \\operatorname{Ker}(A - \\lambda I_${n}) = ${n} - \\operatorname{rg}(A - \\lambda I_${n})$.`,
`Écris $${ml}$ et compte ses colonnes indépendantes. La diagonale de $A$ ne suffit pas pour répondre.`,
`$${ml} = ${tex(bloc)}$ : ${debut}. ${col} Le rang vaut donc $${rank}$, et $\\dim E_{${lam}}(A) = ${n} - ${rank} = ${dim}$.\n\nL'autre valeur propre, $${mu}$, a un sous-espace propre de dimension $1$. La somme des dimensions vaut $${dim} + 1 = ${dim + 1}$ : ${dim + 1 === n ? `c'est la taille de la matrice, donc $A$ est diagonalisable.` : `elle est inférieure à $${n}$, donc $A$ n'est pas diagonalisable.`}`,
{ instruction: 'Saisir un nombre entier.' });
},
_L1EV1_psa(tier) {
return tier === 2 ? { p: 0.3, f: [this._PSA_ev1Liee, this._PSA_ev1Coord] } : null;
},
_L1APP_psa(tier) {
return tier === 2 ? { p: 0.3, f: [this._PSA_appNonInj, this._PSA_appCompo] } : null;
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
_PSA_appNonInj() {
const a = this.randNonZero(-4, 4), b = this.randNonZero(-4, 4), t = this.randNonZero(-3, 3);
const c = a * t, m = b * t;
return this.makeExact('L1-APP', 2, 'Paramètre rendant un endomorphisme non injectif', 'Caractériser l\'injectivité par le déterminant',
`Soit $m$ un réel et $f$ l'endomorphisme de $\\mathbb{R}^2$ défini par $f(x, y) = (${this.poly([[a, 'x'], [b, 'y']])}, \\ ${this.coefStr(c, 'x')} + my)$.\n**Pour quelle valeur de $m$ l'application $f$ n'est-elle pas injective ?**`,
String(m),
'En dimension finie, un endomorphisme est injectif si et seulement si le déterminant de sa matrice est non nul.',
`La matrice de $f$ dans la base canonique est $${this._L2_pm([[a, b], [c, 'm']])}$ ; son déterminant vaut $${this.coefStr(a, 'm')} ${this.formatSign(-b * c)}$.`,
`$\\det f = ${this.coefStr(a, 'm')} ${this.formatSign(-b * c)}$ s'annule pour $m = ${m}$. Pour cette valeur, $f$ n'est pas injective (son noyau contient $${this._L23_tup([b, -a])}$) ; pour toute autre valeur, elle l'est.`,
{ instruction: 'Saisir la valeur de m (nombre entier).' });
},
_PSA_appCompo() {
const R = () => this.randInt(-3, 3);
const row = () => { let r; do { r = [R(), R()]; } while (r[0] === 0 && r[1] === 0); return r; };
const F = [row(), row()], Gm = [row(), row()];
const v = [this.randNonZero(-3, 3), this.randInt(-3, 3)];
const ap = (M, x) => [M[0][0] * x[0] + M[0][1] * x[1], M[1][0] * x[0] + M[1][1] * x[1]];
const fv = ap(F, v), gfv = ap(Gm, fv);
const ex = (M) => `(${this.poly([[M[0][0], 'x'], [M[0][1], 'y']])}, \\ ${this.poly([[M[1][0], 'x'], [M[1][1], 'y']])})`;
return this.makeExact('L1-APP', 2, 'Image d\'un vecteur par une composée', 'Composer des applications linéaires',
`Soit $f$ et $g$ les endomorphismes de $\\mathbb{R}^2$ définis par $f(x, y) = ${ex(F)}$ et $g(x, y) = ${ex(Gm)}$.\n**Calculer $(g \\circ f)${this._L23_tup(v)}$.**`,
`(${gfv[0]};${gfv[1]})`,
'Calcule d\'abord l\'image du vecteur par $f$, puis applique $g$ au résultat.',
`Tu as $f${this._L23_tup(v)} = ${this._L23_tup(fv)}$ ; il reste à calculer $g${this._L23_tup(fv)}$.`,
`$f${this._L23_tup(v)} = ${this._L23_tup(fv)}$, puis $g${this._L23_tup(fv)} = ${this._L23_tup(gfv)}$. Donc $(g \\circ f)${this._L23_tup(v)} = ${this._L23_tup(gfv)}$.`,
{ instruction: 'Saisir les coordonnées (x;y), par exemple (3;-1).' });
},
_L23_sh(X, l, I) {
return `(${this.poly([[1, X], [-l, I]])})`;
},
_L2RED1_fams(tier) {
return {
1: [this._L2RED1_tri, this._L2RED1_chi],
2: [this._L2RED1_vpOfVec, this._L2RED1_polyA],
3: [this._L2RED1_vecComp, this._L2RED1_dimE],
4: [this._L2RED1_trPow, this._L2RED1_pow]
}[tier];
},
_L2RED1_diagMat(maxL = 4, maxC = 20) {
let l1, l2, P, A;
do {
l1 = this.randInt(-maxL, maxL); l2 = this.randInt(-maxL, maxL);
P = this._L2_unimod(2);
A = this._L2_conj(P, [[l1, 0], [0, l2]]);
} while (l1 === l2 || A.flat().some((x) => Math.abs(x) > maxC) || (A[0][1] === 0 && A[1][0] === 0));
return { l1, l2, P, A };
},
_L2RED1_tri() {
let d;
do { d = [this.randInt(-4, 6), this.randInt(-4, 6), this.randInt(-4, 6)]; } while (new Set(d).size < 3);
const o = [this.randNonZero(-5, 5), this.randInt(-5, 5), this.randNonZero(-5, 5)];
const low = Math.random() < 0.5;
const M = low ? [[d[0], 0, 0], [o[0], d[1], 0], [o[1], o[2], d[2]]] : [[d[0], o[0], o[1]], [0, d[1], o[2]], [0, 0, d[2]]];
const s = [...d].sort((x, y) => x - y);
const T = (v) => `$(\\lambda_1 ; \\lambda_2 ; \\lambda_3) = ${this._L23_tup(v)}$`;
const offs = [...o].sort((x, y) => x - y);
const cand = [offs, s.map((x) => -x).sort((x, y) => x - y), [s[0], s[1], s[2] + 1], [s[0] - 1, s[1], s[2]]].filter((v) => new Set(v).size === 3 && v[0] < v[1] && v[1] < v[2]);
return this._L23_mcq('L2-RED1', 1, "Valeurs propres d'une matrice triangulaire",
'Lire le spectre d\'une matrice triangulaire',
`Déterminer les valeurs propres $\\lambda_1 < \\lambda_2 < \\lambda_3$ de la matrice $A = ${this._L2_pm(M)}$.`,
T(s), cand.map(T),
`$XI_3 - A$ est triangulaire ${low ? 'inférieure' : 'supérieure'}.`,
'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
`$\\chi_A(X) = ${d.map((r) => this._L2_fx(r)).join('')}$ : les valeurs propres sont les coefficients diagonaux, soit $${s.join(' < ')}$. Les coefficients hors diagonale n'interviennent pas.`,
`(${s.join(';')})`, 'Saisir les valeurs propres dans l\'ordre croissant : (λ1;λ2;λ3).'
);
},
_L2RED1_chi() {
let M;
do { M = [[this.randInt(-5, 6), this.randInt(-5, 5)], [this.randInt(-5, 5), this.randInt(-5, 6)]]; } while (M.flat().filter((x) => x === 0).length > 1 || M[0][0] + M[1][1] === 0);
const t = M[0][0] + M[1][1], d = this._L2_det2(M);
const T = (u, v) => `$(b ; c) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-RED1', 1, "Polynôme caractéristique d'une matrice 2x2",
'Calculer $\\chi_A(X) = \\det(XI_2 - A)$',
`Soit $A = ${this._L2_pm(M)}$. On écrit $\\chi_A(X) = \\det(XI_2 - A) = X^2 + bX + c$. Donner $(b ; c)$.`,
T(-t, d),
[[T(t, d), 'Le signe de $b$ est à revoir : dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$.'], [T(-t, -d), 'Le signe de $c$ est à revoir : $c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$.'], [T(t, -d), 'Les deux signes sont à revoir : développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$.'], [T(-t, M[0][0] * M[1][1] + M[0][1] * M[1][0]), 'Le terme constant est calculé avec une addition : un déterminant $2 \\times 2$ est la différence de deux produits.']],
'En dimension $2$, $\\chi_A(X) = X^2 - \\mathrm{Tr}(A) X + \\det(A)$.',
'Calcule la trace (somme des coefficients diagonaux) et le déterminant $ad - bc$ de $A$.',
`$\\mathrm{Tr}(A) = ${t}$ et $\\det(A) = ${d}$, donc $\\chi_A(X) = ${this.polyX([1, -t, d], 'X')}$ : $(b ; c) = ${this._L23_tup([-t, d])}$.`,
`(${-t};${d})`, 'Saisir (b;c).'
);
},
_L2RED1_vpOfVec() {
const { l1, l2, P, A } = this._L2RED1_diagMat(5, 20);
const which = this.randChoice([0, 1]);
const l = which ? l2 : l1, other = which ? l1 : l2;
const k = this.randChoice([1, 1, -1, 2]);
const v = [P[0][which] * k, P[1][which] * k];
const Av = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
return this.makeMcq('L2-RED1', 2, 'Valeur propre associée à un vecteur propre',
'Identifier la valeur propre $\\lambda$ telle que $Av = \\lambda v$',
`Soit $A = ${this._L2_pm(A)}$ et $v = ${this._L2_col(v)}$. Sachant que $v$ est un vecteur propre de $A$, déterminer la valeur propre $\\lambda$ associée.`,
`$\\lambda = ${l}$`,
[[other, 'C\'est bien une valeur propre de $A$, mais elle n\'est pas associée à la direction de $v$. Que donne le produit $Av$ ?'], [-l, 'Erreur de signe : comparer les composantes de $Av$ à celles de $v$, signes compris.'], [Av[0] === l ? Av[1] : Av[0], 'C\'est une composante de $Av$. La valeur propre est le nombre par lequel il faut multiplier $v$ pour obtenir $Av$.'], [A[0][0] + A[1][1], 'C\'est la trace de $A$, c\'est-à-dire la somme de ses deux valeurs propres.'], [l + 1, 'Multiplier $v$ par ce nombre ne redonne pas $Av$ : comparer les deux vecteurs composante par composante.']].map(([v, m]) => [`$\\lambda = ${v}$`, m]),
'Calcule le produit $Av$ et compare-le à $v$.',
'Si $Av = \\lambda v$, le rapport des composantes non nulles de $Av$ et de $v$ donne $\\lambda$.',
`$Av = ${this._L2_col(Av)} = ${l} \\cdot ${this._L2_col(v)}$, donc $\\lambda = ${l}$.`
);
},
_L2RED1_polyA() {
let D, p, q, m1, m2;
do {
D = this._L2RED1_diagMat(3, 15);
p = this.randInt(-3, 3); q = this.randInt(-4, 4);
m1 = D.l1 ** 2 + p * D.l1 + q; m2 = D.l2 ** 2 + p * D.l2 + q;
} while (m1 === m2);
const lo = Math.min(m1, m2), hi = Math.max(m1, m2);
const B = this.poly([[1, 'A^2'], [p, 'A'], [q, 'I_2']]);
const T = (u, v) => `$(\\mu_1 ; \\mu_2) = ${this._L23_tup([u, v])}$`;
const alt = [[D.l1 + p + q, D.l2 + p + q], [D.l1 ** 2, D.l2 ** 2], [-hi, -lo], [D.l1 ** 2 - p * D.l1 + q, D.l2 ** 2 - p * D.l2 + q]]
.map(([u, v]) => [Math.min(u, v), Math.max(u, v)]).filter(([u, v]) => u !== v && !(u === lo && v === hi));
return this._L23_mcq('L2-RED1', 2, "Spectre d'un polynôme en A",
'Utiliser $Av = \\lambda v \\Rightarrow P(A)v = P(\\lambda)v$',
`Soit $A = ${this._L2_pm(D.A)}$ et $B = ${B}$. Déterminer les valeurs propres $\\mu_1 < \\mu_2$ de $B$.`,
T(lo, hi), alt.map(([u, v]) => T(u, v)),
'Commence par les valeurs propres de $A$ (trace et déterminant).',
'Si $Av = \\lambda v$, alors $P(A)v = P(\\lambda)v$ : un vecteur propre de $A$ est vecteur propre de $P(A)$.',
`$\\chi_A(X) = ${this.polyX([1, -(D.l1 + D.l2), D.l1 * D.l2], 'X')}$, donc $A$ a pour valeurs propres $${D.l1}$ et $${D.l2}$, et $A$ est diagonalisable. Avec $P(X) = ${this.polyX([1, p, q], 'X')}$ : $P(${D.l1}) = ${m1}$ et $P(${D.l2}) = ${m2}$, valeurs propres de $B = P(A)$. D'où $(\\mu_1 ; \\mu_2) = ${this._L23_tup([lo, hi])}$.`,
`(${lo};${hi})`, 'Saisir les valeurs propres de B dans l\'ordre croissant : (μ1;μ2).'
);
},
_L2RED1_vecComp() {
let D, which, v;
do {
D = this._L2RED1_diagMat(4, 20);
which = this.randChoice([0, 1]);
v = [D.P[0][which], D.P[1][which]];
} while (v[0] === 0 || v[1] === 0);
const l = which ? D.l2 : D.l1;
const k = v[0] < 0 ? -1 : 1;
v = v.map((x) => x * k);
const y = v[1];
const A = D.A;
const wrong = A[0][1] !== 0 ? this.frac(-A[0][0] * v[0], A[0][1]) : null;
return this._L23_mcq('L2-RED1', 3, "Composante d'un vecteur propre",
'Résoudre $(A - \\lambda I_2)v = 0$',
`Soit $A = ${this._L2_pm(A)}$, qui admet $\\lambda = ${l}$ pour valeur propre. Déterminer le réel $y$ tel que $v = ${this._L2_col([v[0], 'y'])}$ soit un vecteur propre de $A$ associé à $\\lambda = ${l}$.`,
`$y = ${y}$`,
[[-y, 'Erreur de signe : en isolant $y$ dans une ligne de $(A - \\lambda I_2)v = 0$, l\'autre terme change de membre, donc de signe.'], [this.frac(v[0] * v[0], y), 'Le quotient est renversé : c\'est le coefficient de $y$ dans la ligne utilisée qui passe au dénominateur.'], [wrong, 'Cette valeur annule la première composante de $Av$ : elle vient de $Av = 0$, alors qu\'il faut $Av = \\lambda v$.'], [v[0], 'Avec deux composantes égales, $Av$ n\'est pas égal à $\\lambda v$ : le calcul du produit $Av$ le montre.'], [y + 1, 'Cette valeur ne vérifie pas le système $(A - \\lambda I_2)v = 0$ : la remplacer dans les deux lignes pour le voir.'], [y - 1, 'Cette valeur ne vérifie pas le système $(A - \\lambda I_2)v = 0$ : la remplacer dans les deux lignes pour le voir.']].filter((x) => x[0] !== null).slice(0, 5).map(([x, m]) => [`$y = ${x}$`, m]),
`Écris le système $${this._L23_sh('A', l, 'I_2')} v = 0$.`,
'Utilise une ligne du système dont le coefficient de $y$ est non nul : elle relie la composante connue et $y$.',
`$${this._L23_sh('A', l, 'I_2').slice(1, -1)} = ${this._L2_pm([[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]])}$ est de rang $1$. ${A[0][1] !== 0 ? 'La première ligne' : 'La première ligne est nulle ; la seconde'} donne $${this.poly(A[0][1] !== 0 ? [[A[0][1], 'y'], [(A[0][0] - l) * v[0], '']] : [[A[1][1] - l, 'y'], [A[1][0] * v[0], '']])} = 0$, donc $y = ${y}$. Vérification : $A${this._L2_col(v)} = ${this._L2_col([A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]])} = ${l} \\cdot ${this._L2_col(v)}$.`,
String(y), 'Saisir la valeur de y.'
);
},
_L2RED1_dimE() {
const [k, dim] = this.randChoice([[2, 1], [2, 1], [2, 2], [2, 2], [3, 1], [3, 1], [3, 2], [3, 2], [3, 3], [3, 3], [3, 3]]);
const l = this.randInt(-3, 4);
let m, B;
do { m = this.randInt(-3, 4); } while (m === l);
do {
const x = this.randInt(-3, 3), y = this.randInt(-3, 3), z = this.randInt(-3, 3);
B = k === 2 ? [[0, x], [0, 0]] : [[0, x, y], [0, 0, z], [0, 0, 0]];
} while ((k === 2 ? (B[0][1] ? 1 : 0) : (B[0][1] && B[1][2] ? 2 : B[0][1] || B[0][2] || B[1][2] ? 1 : 0)) !== k - dim);
const n = k + 1, In = `I_${n}`;
const S = B.map((r) => [...r, this.randInt(-3, 3)]).concat([[...Array(k).fill(0), m - l]]);
const T = S.map((r, i) => r.map((x, j) => x + (i === j ? l : 0)));
const bloc = k - dim === 0 ? 'il ne reste que des lignes nulles au-dessus' : `il reste au-dessus le bloc $${this._L2_pm(B)}$, de rang $${k - dim}$`;
return this.makeMcq('L2-RED1', 3, "Dimension d'un sous-espace propre",
`Calculer $\\dim E_\\lambda = n - \\mathrm{rg}(A - \\lambda I_n)$`,
`Soit $A = ${this._L2_pm(T)}$. Quelle est la dimension du sous-espace propre $E_{${l}}(A) = \\ker${this._L23_sh('A', l, In)}$ ?`,
`$\\dim E_{${l}}(A) = ${dim}$`,
[1, 2, 3, 4, 0].filter((x) => x !== dim && x <= n).map((x) => [`$\\dim E_{${l}}(A) = ${x}$`, x === 0 ? `$${l}$ est un coefficient diagonal d'une matrice triangulaire : c'est une valeur propre, donc le noyau contient un vecteur non nul.` : x === n ? `Cela signifierait que $A - \\lambda ${In}$, avec $\\lambda = ${l}$, est la matrice nulle : est-ce le cas ?` : x === k ? `C'est la multiplicité de la valeur propre $${l}$ : elle majore la dimension du sous-espace propre, sans lui être toujours égale.` : `Il faudrait que $A - \\lambda ${In}$, avec $\\lambda = ${l}$, soit de rang $${n - x}$ : compter ses lignes indépendantes.`]),
`Théorème du rang : $\\dim \\ker(A - \\lambda ${In}) = ${n} - \\mathrm{rg}(A - \\lambda ${In})$.`,
`Écris la matrice $${this._L23_sh('A', l, In).slice(1, -1)}$ et cherche son rang : combien de lignes sont indépendantes ?`,
`$${this._L23_sh('A', l, In).slice(1, -1)} = ${this._L2_pm(S)}$. La dernière ligne permet d'annuler le reste de la dernière colonne ; ${bloc}. Le rang total est donc $${k - dim} + 1 = ${n - dim}$, et $\\dim E_{${l}}(A) = ${n} - ${n - dim} = ${dim}$${dim === k ? `. C'est la multiplicité de la valeur propre $${l}$ ; l'autre valeur propre $${m}$ est simple, donc $A$ est diagonalisable.` : `, strictement inférieure à la multiplicité $${k}$ de la valeur propre $${l}$ : $A$ n'est pas diagonalisable.`}`
);
},
_L2RED1_trPow() {
const D = this._L2RED1_diagMat(3, 15);
const n = this.randInt(3, 5);
const ans = D.l1 ** n + D.l2 ** n;
const t = D.l1 + D.l2;
return this.makeMcq('L2-RED1', 4, "Trace d'une puissance par diagonalisation",
'Utiliser $A = PDP^{-1} \\Rightarrow A^n = PD^nP^{-1}$',
`Soit $A = ${this._L2_pm(D.A)}$. Calculer $\\mathrm{Tr}(A^{${n}})$.`,
`$\\mathrm{Tr}(A^{${n}}) = ${ans}$`,
[t ** n, n * t, (D.l1 * D.l2) ** n, (D.A[0][0] ** n + D.A[1][1] ** n), -ans].map((x) => `$\\mathrm{Tr}(A^{${n}}) = ${x}$`),
'Commence par diagonaliser $A$ : calcule ses valeurs propres.',
'Si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$, et la trace est invariante par similitude.',
`$\\chi_A(X) = ${this.polyX([1, -t, D.l1 * D.l2], 'X')}$ a pour racines $${D.l1}$ et $${D.l2}$ (distinctes), donc $A = PDP^{-1}$ avec $D = \\mathrm{diag}(${D.l1}, ${D.l2})$. Alors $\\mathrm{Tr}(A^{${n}}) = \\mathrm{Tr}(D^{${n}}) = ${this.paren(D.l1)}^{${n}} + ${this.paren(D.l2)}^{${n}} = ${ans}$.`
);
},
_L2RED1_pow() {
let D;
do { D = this._L2RED1_diagMat(2, 8); } while (Math.abs(D.l1) + Math.abs(D.l2) < 2);
const k = 3;
const A3 = this._L2_mul(this._L2_mul(D.A, D.A), D.A);
const f = A3.flat();
const T = (v) => `$(a ; b ; c ; d) = ${this._L23_tup(v)}$`;
const A = D.A.flat();
return this._L23_mcq('L2-RED1', 4, 'Puissance d\'une matrice diagonalisable',
'Calculer $A^k = PD^kP^{-1}$',
`Soit $A = ${this._L2_pm(D.A)}$. On note $A^{${k}} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$. Donner $(a ; b ; c ; d)$.`,
T(f),
[T(A.map((x) => x ** 3)), T([f[0], f[2], f[1], f[3]]), T(A.map((x) => 3 * x)), T(f.map((x) => -x))],
'Diagonalise $A$ : $A = PDP^{-1}$ avec $D$ diagonale, puis $A^{3} = PD^{3}P^{-1}$ (ou calcule directement $A^2$ puis $A^3$).',
'Attention : on ne calcule pas une puissance de matrice coefficient par coefficient.',
`Valeurs propres : $${D.l1}$ et $${D.l2}$, $P = ${this._L2_pm(D.P)}$, $D^{3} = \\mathrm{diag}(${D.l1 ** 3}, ${D.l2 ** 3})$. Alors $A^{3} = PD^{3}P^{-1} = ${this._L2_pm(A3)}$ (on vérifie avec $A^2 = ${this._L2_pm(this._L2_mul(D.A, D.A))}$ puis $A^3 = A^2 A$).`,
`(${f.join(';')})`, 'Saisir les coefficients de A³ sous la forme (a;b;c;d).'
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = exact;
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, tier);
}
const DEDICATED = {};
const nz = (a, b) => U.randNonZero(a, b);
const pm3 = (M) => `\\begin{pmatrix} ${M.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const opL = (i, k, j) => (k === 0 ? null : `$L_${i} \\leftarrow L_${i} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}L_${j}$`);
function secondeValeurPropre(t, id) {
let a, b, p, q;
do { a = R(-4, 5); b = R(-4, 5); p = pick([-2, -1, 1, 2]); q = pick([-1, 0, 1]); } while (a === b);
const s = 1 + p * q;
const A = [[a * s - b * p * q, p * (b - a)], [q * s * (a - b), b * s - a * p * q]];
const S = a + b, P = a * b;
const trin = U.polyX([1, -S, P], '\\lambda');
const fac = (x) => (x === 0 ? '\\lambda' : `(\\lambda ${x < 0 ? '+' : '-'} ${Math.abs(x)})`);
const M = `\\begin{pmatrix} ${A[0].join(' & ')} \\\\ ${A[1].join(' & ')} \\end{pmatrix}`;
return Q(id, t, 'Seconde valeur propre d\'une matrice d\'ordre 2', 'Trouver les valeurs propres avec un déterminant d\'ordre 2',
`Soit $A = ${M}$. On admet que $${a}$ est une valeur propre de $A$. Quelle est l'autre valeur propre de $A$ ?`,
`$${b}$`, [-b, a + b, P, b + 1, b - 1, -a].filter((x) => x !== b && x !== a).map((x) => `$${x}$`),
'$\\lambda$ est valeur propre de $A$ si et seulement si $A - \\lambda I_2$ n\'est pas inversible, c\'est-à-dire si $\\det(A - \\lambda I_2) = 0$.',
`On trouve $\\det(A - \\lambda I_2) = ${trin}$ : factorise ce polynôme, dont $${a}$ est une racine.`,
`$\\det(A - \\lambda I_2) = ${trin} = ${a === 0 ? fac(a) + fac(b) : b === 0 ? fac(b) + fac(a) : fac(a) + fac(b)}$. Ce déterminant est nul si et seulement si $\\lambda = ${a}$ ou $\\lambda = ${b}$ : l'autre valeur propre est $${b}$.`,
String(b));
}
function dimensionEngendre(t, id) {
const rang = pick([1, 2, 2, 2, 3, 3]);
let T, l21, l31, l32, M;
do {
T = [[nz(-2, 2), R(-3, 3), R(-3, 3)], [0, rang >= 2 ? nz(-3, 3) : 0, rang >= 2 ? R(-3, 3) : 0], [0, 0, rang === 3 ? nz(-3, 3) : 0]];
l21 = nz(-2, 2); l31 = nz(-2, 2); l32 = rang >= 2 ? nz(-2, 2) : 0;
M = [T[0], T[1].map((x, j) => x + l21 * T[0][j]), T[2].map((x, j) => x + l31 * T[0][j] + l32 * T[1][j])];
} while (T[0].filter((x) => x).length < 2 || (rang === 1 && l21 === 1 && l31 === 1));
const inter = [T[0], T[1], T[2].map((x, j) => x + l32 * T[1][j])];
const noms = ['u', 'v', 'w'];
const liste = M.map((v, i) => `$${noms[i]} = (${v.join(', ')})$`);
const ops1 = `${opL(2, l21, 1)} et ${opL(3, l31, 1)}`;
return Q(id, t, 'Dimension d\'un sous-espace engendré', 'Échelonner pour trouver la dimension d\'un sous-espace engendré',
`Dans $\\mathbb{R}^3$, on donne ${liste[0]}, ${liste[1]} et ${liste[2]}. Quelle est la dimension de $F = \\text{Vect}(u, v, w)$ ?`,
`$${rang}$`, [1, 2, 3].filter((x) => x !== rang).concat([0]).map((x) => `$${x}$`),
'La dimension de $F$ est le rang de la famille $(u, v, w)$. Écris les trois vecteurs en lignes : les opérations sur les lignes ne changent pas l\'espace engendré.',
`Commence par ${ops1}, puis compte les lignes non nulles une fois la matrice échelonnée.`,
`En lignes, on obtient $${pm3(M)}$. ${ops1} donnent $${pm3(inter)}$${l32 ? `, puis ${opL(3, l32, 2)} donne $${pm3(T)}$` : ''}. Il reste $${rang}$ ${rang > 1 ? 'lignes non nulles' : 'ligne non nulle'} : $\\dim F = ${rang}$.${rang === 3 ? ' Donc $F = \\mathbb{R}^3$.' : ''}`,
String(rang));
}
function basePivot3(t, id) {
const lie = Math.random() < 0.4;
let T, l21, l31, l32;
do {
T = [[1, R(-3, 3), R(-3, 3)], [0, nz(-3, 3), R(-3, 3)], [0, 0, lie ? 0 : nz(-3, 3)]];
l21 = R(-2, 2); l31 = R(-2, 2); l32 = R(-2, 2);
} while ((l21 === 0 && l31 === 0 && l32 === 0) || (T[0][2] === 0 && T[1][2] === 0 && T[2][2] === 0));
const M = [T[0], T[1].map((x, j) => x + l21 * T[0][j]), T[2].map((x, j) => x + l31 * T[0][j] + l32 * T[1][j])];
const inter = [T[0], T[1], T[2].map((x, j) => x + l32 * T[1][j])];
const col = (j) => `(${M.map((r) => r[j]).join(', ')})`;
const ops = [opL(2, l21, 1), opL(3, l31, 1)].filter(Boolean);
const ops1 = ops.join(' et ');
const op2 = opL(3, l32, 2);
const etapes = ops1
? `${ops1} ${ops.length > 1 ? 'donnent' : 'donne'} $${pm3(inter)}$${op2 ? `, puis ${op2} donne $${pm3(T)}$` : ''}`
: `Les coefficients sous le premier pivot sont déjà nuls ; ${op2} donne $${pm3(T)}$`;
const oui = 'Oui : la matrice échelonnée a trois pivots non nuls, la famille est libre';
const non = 'Non : la matrice échelonnée a une ligne nulle, la famille est liée';
return Q(id, t, 'Base de $\\mathbb{R}^3$ par le pivot de Gauss', 'Échelonner pour décider si une famille de trois vecteurs est une base',
`Dans $\\mathbb{R}^3$, la famille $\\mathcal{F} = (u, v, w)$ avec $u = ${col(0)}$, $v = ${col(1)}$ et $w = ${col(2)}$ est-elle une base de $\\mathbb{R}^3$ ?`,
lie ? non : oui,
[lie ? oui : non, 'Non, car trois vecteurs ne peuvent jamais engendrer $\\mathbb{R}^3$', 'Elle est génératrice de $\\mathbb{R}^3$ mais non libre'],
'Trois vecteurs de $\\mathbb{R}^3$ forment une base si et seulement si la famille est libre, c\'est-à-dire si la matrice dont ils sont les colonnes est de rang $3$.',
`Échelonne la matrice dont les colonnes sont $u$, $v$, $w$ : commence par ${ops1 || op2}, puis compte les pivots non nuls.`,
`La matrice dont les colonnes sont $u$, $v$, $w$ est $${pm3(M)}$. ${etapes}.\n` + (lie
? 'La dernière ligne est nulle : deux pivots seulement, la matrice est de rang $2$. La famille est liée : **ce n\'est pas une base** de $\\mathbb{R}^3$.'
: `Trois pivots non nuls ($1$, $${T[1][1]}$ et $${T[2][2]}$) : la matrice est de rang $3$ et la famille est libre. Comme elle compte $3 = \\dim \\mathbb{R}^3$ vecteurs, **c'est une base** de $\\mathbb{R}^3$.`),
null);
}
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {
'veto-09': {
'Liberté d\'une famille de vecteurs sans composante nulle dans $\\mathbb{R}^3$': (q) => remplacer(remplacer(q, 'Libre, car le déterminant de la famille vaut 1', 'Libre, car les vecteurs sont deux à deux non colinéaires'), ' (et son déterminant est nul)', ''),
'Caractérisation d\'un SEV : Hyperplan vectoriel': (q) => {
q.title = 'Sous-espace défini par une équation';
remplacer(q, 'c\'est le noyau d\'une forme linéaire non nulle (hyperplan vectoriel)', 'c\'est le noyau d\'une application linéaire (un plan vectoriel)');
remplacer(q, 'est une forme linéaire.', 'est une application linéaire de $\\mathbb{R}^3$ dans $\\mathbb{R}$.');
remplacer(q, 'le noyau de la forme linéaire non nulle', 'le noyau de l\'application linéaire');
return remplacer(q, '(hyperplan de dimension 2)', '(un plan vectoriel, de dimension 2)');
},
'Caractérisation d\'un SEV : Intersection de deux hyperplans': (q) => { q.title = 'Sous-espace défini par deux équations'; return q; },
'Projecteur géométrique concret sur l\'axe des abscisses': (q) => {
q.title = 'Projection sur l\'axe des abscisses';
remplacer(q, 'prouve l\'idempotence $p^2 = p$.', 'donne $p \\circ p = p$.');
return remplacer(q, ' : $p$ est bien un projecteur vectoriel.', ' : projeter deux fois revient à projeter une fois.');
},
'Paramètre rendant une famille liée': (q) => {
remplacer(q, / \(ou, de façon équivalente, si \$\\det\(u, v, w\) = 0\$\)/, '');
return remplacer(q, 'Pour toute autre valeur, $\\det(u, v, w) \\neq 0$ et la famille est libre.', 'Pour toute autre valeur, $w$ n\'est pas combinaison linéaire de $u$ et $v$, et la famille est libre.');
},
'Dimension de l\'espace des matrices symétriques': (q) => remplacer(q, /, et l'on retrouve \$\\mathcal\{M\}.*$/, '. En effet, une base est formée des matrices $E_{i,i}$ et des matrices $E_{i,j} + E_{j,i}$ avec $i < j$, où $E_{i,j}$ a un seul coefficient non nul, égal à $1$, en ligne $i$ et colonne $j$ : il y a une matrice par coefficient choisi librement.'),
'Dimension de l\'espace des matrices antisymétriques': (q) => remplacer(q, /, et l'on retrouve \$\\mathcal\{M\}.*$/, '. En effet, une base est formée des matrices $E_{i,j} - E_{j,i}$ avec $i < j$, où $E_{i,j}$ a un seul coefficient non nul, égal à $1$, en ligne $i$ et colonne $j$ : il y a une matrice par coefficient choisi librement.'),
'Valeurs propres d\'une matrice triangulaire': (q) => {
remplacer(q, /\$XI_3 - A\$ est triangulaire (?:inférieure|supérieure)\./, '$\\lambda$ est valeur propre de $A$ si et seulement si $A - \\lambda I_3$ n\'est pas inversible.');
remplacer(q, 'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.', '$A - \\lambda I_3$ est triangulaire : elle est inversible si et seulement si ses coefficients diagonaux sont tous non nuls.');
return remplacer(q, /\$\\chi_A\(X\) = [^$]*\$ : les valeurs propres/, '$A - \\lambda I_3$ n\'est pas inversible si et seulement si $\\lambda$ est égal à l\'un des coefficients diagonaux : les valeurs propres');
}
}
};
function sansChi(q) {
const DET = '\\det(A - \\lambda I_2)';
const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
return `$${r}$`;
});
const texte = (s) => (typeof s !== 'string' ? s : math(s)
.replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
.replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
.replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
.replace(/polynôme caractéristique/g, `polynôme $${DET}$`)
.replace(/ de le polynôme /g, ' du polynôme '));
const message = (m) => {
if (typeof m !== 'string') return m;
const r = texte(m.replace('développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$', `développer $${DET}$, où les coefficients diagonaux deviennent $a_{11} - \\lambda$ et $a_{22} - \\lambda$`)
.replace('dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$', 'le terme en $\\lambda$ vient du produit $(a_{11} - \\lambda)(a_{22} - \\lambda)$')
.replace('$c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace('le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace(/(à|avec|sont) la trace(?![a-z])/g, '$1 la somme des coefficients diagonaux'));
return /\\operatorname\{tr\}|\\mathrm\{Tr\}/.test(r) ? `${r} Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.` : r;
};
['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: texte(x.a), m: message(x.m) }));
remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
return q;
}
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {
'veto-09': { 'Trace et déterminant d\'une matrice diagonalisable': secondeValeurPropre, 'Valeurs propres et polynôme caractéristique 2x2': secondeValeurPropre, 'Dimension d\'un sous-espace engendré': dimensionEngendre, 'Base de $\\mathbb{R}^3$ et liberté sans composante nulle': basePivot3 }
};
const SOURCES = {
'veto-09': { sup: ['L1-EV1', 'L1-APP', 'L2-RED1', 'capes-02'], lyc: [] }
};
const EXCLUDED = {
'veto-09': /^(?:Trace d'une puissance|Dimension du noyau de la trace|Endomorphisme nilpotent|Symétrie vectorielle : trace et déterminant|Projecteur : trace et rang|Polynôme annulateur et puissances|Degré du polynôme minimal|Sous-espaces supplémentaires|Somme directe|Formule de Grassmann|Caractérisation algébrique des projecteurs|Caractérisation algébrique des symétries)|Cayley|polynôme annulateur|polynôme minimal|supplémentaire|somme directe|Grassmann/i
};
const AUTORISES = {};
const TITRES = {
'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
};
function harmoniser(q) {
q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
.replace(/\b([23])x([23])\b/g, '$1×$2')
.replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
remplacer(q, ', d\'où la nilpotence', '');
remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
remplacer(q, ' (point d\'inflexion)', '');
if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
return q;
}
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
_vetoGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const src = SOURCES[chapterId] || {};
const AG = window.MathsAdvancedGenerators;
const SD = window.MathsGenerators.SANTE_DEDICATED || {};
const pool = [];
if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
const poids = DED_WEIGHT[chapterId] || 2;
for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
}
if (AG) {
(src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
}
(src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
if (!pool.length) return null;
const exclu = EXCLUDED[chapterId];
let kind, q = null;
for (let essai = 0; essai < 40; essai++) {
const [k, fn] = pick(pool);
kind = k;
try {
q = fn();
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
if (remplace) {
q = remplace(t, chapterId);
kind = 'ded';
break;
}
if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
q = null;
continue;
}
if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
q = null;
}
if (!q) return null;
const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
if (retouche) q = retouche(q);
harmoniser(q);
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._vetoGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
if (q.options) q.options = q.options.map(borne1);
return q;
};
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const col = (v) => mat(v.map((x) => [x]));
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const TRIPLET = '\n\n*Écrire un triplet, par exemple (3 ; -2 ; 0).*';
const juger = (o) => {
const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
});
};
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const fleche = (x1, y1, x2, y2, c = BLUE) => {
const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 10 * Math.cos(a + t))},${R2(y2 - 10 * Math.sin(a + t))}`;
return L(x1, y1, x2, y2, { c, w: 2.6 }) + `<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
};
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
let b = '';
for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
};
const vec09 = (v) => `(${v.join(', ')})`;
const comb09 = (l) => l.filter(([a]) => a).map(([a, n], i) => (i ? `${a < 0 ? '-' : '+'} ${co(Math.abs(a))}${n}` : `${co(a)}${n}`)).join(' ') || '0';
const coordTaylor09 = () => {
const a = rnd(-2, 3, [0]), c = [rnd(-5, 6), rnd(-5, 6, [0]), rnd(1, 3)], P = [c[2], c[1] - 2 * a * c[2], c[0] - a * c[1] + a * a * c[2]];
return exo({
title: 'Coordonnées dans la base des puissances de X − a', skill: 'Trouver les coordonnées d\'un polynôme dans une base',
statement: r`Dans $\mathbb{R}_2[X]$, la famille $\left(1, X ${pm(-a)}, (X ${pm(-a)})^2\right)$ est une base. **Quelles sont les coordonnées de $P = ${poly(P, 'X')}$ dans cette base ?**${TRIPLET}`, answer: `(${c.join(' ; ')})`, placeholder: '(… ; … ; …)',
hint1: r`Écris $P = c_0 + c_1(X ${pm(-a)}) + c_2(X ${pm(-a)})^2$. Quelle valeur de $X$ simplifie tout ?`, hint2: r`$P(${a}) = c_0$ et $P'(${a}) = c_1$. Le coefficient de $X^2$ donne $c_2$.`,
solution: r`On écrit $P = c_0 + c_1(X ${pm(-a)}) + c_2(X ${pm(-a)})^2$.

• En $X = ${a}$ : $c_0 = P(${a}) = ${c[0]}$.
• $P' = ${poly([2 * P[0], P[1]], 'X')}$, donc $c_1 = P'(${a}) = ${c[1]}$.
• Le coefficient de $X^2$ est $c_2 = ${c[2]}$.

Les coordonnées sont $(${c.join(' ; ')})$. L'ordre suit celui des vecteurs de la base.`
});
};
const imageBase09 = (tier) => {
const u = [rnd(-3, 5), rnd(-3, 5)], v = [rnd(-3, 5), rnd(-3, 5)], x = rnd(-4, 5, [0]), y = rnd(-4, 5, [0]), w = [x * u[0] + y * v[0], x * u[1] + y * v[1]];
if (tier === 1) return exo({
title: 'Image d\'un vecteur à partir des images d\'une base', skill: 'Utiliser la linéarité',
statement: r`$f$ est un endomorphisme de $\mathbb{R}^2$. On note $(e_1, e_2)$ la base canonique, et on sait que $f(e_1) = ${vec09(u)}$ et $f(e_2) = ${vec09(v)}$.

**Calcule $f(${x}, ${y})$.**${COUPLE}`, answer: `(${w[0]} ; ${w[1]})`, placeholder: '(… ; …)',
hint1: r`Écris $(${x}, ${y})$ comme combinaison de $e_1$ et $e_2$.`, hint2: r`$f(${comb09([[x, 'e_1'], [y, 'e_2']])}) = ${comb09([[x, 'f(e_1)'], [y, 'f(e_2)']])}$, car $f$ est linéaire.`,
solution: r`$(${x}, ${y}) = ${comb09([[x, 'e_1'], [y, 'e_2']])}$. Comme $f$ est linéaire :

$f(${x}, ${y}) = ${comb09([[x, 'f(e_1)'], [y, 'f(e_2)']])} = ${co(x)}${vec09(u)} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} = ${vec09(w)}$.

Les deux images suffisent : elles forment les colonnes de la matrice de $f$.`
});
const B = pick([[[1, 1], [1, -1]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[2, 1], [1, 1]], [[1, 2], [0, 1]], [[1, -1], [0, 1]]]), z = [x * B[0][0] + y * B[1][0], x * B[0][1] + y * B[1][1]];
return exo({
title: 'Image d\'un vecteur à partir des images d\'une base', skill: 'Utiliser la linéarité',
statement: r`$f$ est un endomorphisme de $\mathbb{R}^2$ tel que $f${vec09(B[0])} = ${vec09(u)}$ et $f${vec09(B[1])} = ${vec09(v)}$.

**Calcule $f${vec09(z)}$.**${COUPLE}`, answer: `(${w[0]} ; ${w[1]})`, placeholder: '(… ; …)',
hint1: r`Cherche $x$ et $y$ tels que $${vec09(z)} = x\,${vec09(B[0])} + y\,${vec09(B[1])}$.`, hint2: r`Ensuite, $f${vec09(z)} = x\,f${vec09(B[0])} + y\,f${vec09(B[1])}$, car $f$ est linéaire.`,
solution: r`On cherche $x$ et $y$ tels que $${vec09(z)} = x\,${vec09(B[0])} + y\,${vec09(B[1])}$. Le système donne $x = ${x}$ et $y = ${y}$.

Par linéarité, $f${vec09(z)} = ${co(x)}${vec09(u)} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} = ${vec09(w)}$.

Une application linéaire est connue dès que l'on connaît les images des vecteurs d'une base.`
});
};
const figureVP09 = (tier) => {
const u = pick([[1, 1], [2, 1], [1, 2], [1, -1], [2, -1], [1, -2], [-1, 1], [-2, 1]]), l = pick([2, -1, -2, 3, 2, -1].filter((k) => Math.max(...u.map((c) => Math.abs(c * k))) <= 4)), g = repere(-4, 4, -4, 4, 32), Au = u.map((x) => l * x), w = pick([[3, 0], [0, 3], [-3, 0]]), k2 = pick([1, 2].filter((k) => k !== l)), dernier = tier === 1;
const F = (p, c, n, dx) => fleche(g.X(0), g.Y(0), g.X(p[0]), g.Y(p[1]), c) + T(Math.min(g.X(p[0]) + dx, g.w - 12), Math.max(g.Y(p[1]) + (p[1] > 0 ? -8 : 18), 15), n, { c, s: 16 });
const fig = svg(g.w, g.h, `Deux flèches partant de l'origine : u de coordonnées (${u[0]} ; ${u[1]}) et Au de coordonnées (${Au[0]} ; ${Au[1]})`, g.b + F(Au, RED, 'Au', Au[0] >= 0 ? 16 : -14) + F(u, BLUE, 'u', u[0] >= 0 ? 14 : -12)), n = rnd(3, 5), v = l ** n * u[0];
return exo({
title: 'Lire une valeur propre sur une figure', skill: 'Reconnaître Au = λu',
statement: r`$A$ est une matrice carrée d'ordre $2$. La figure montre un vecteur $u$ et son image $Au$.${fig}${dernier ? r`**À quelle valeur propre $\lambda$ le vecteur $u$ est-il associé ?**` : r`**Quelle est la première coordonnée de $A^{${n}}u$ ?**`}`, answer: String(dernier ? l : v), placeholder: 'Un entier',
hint1: r`Les vecteurs $u$ et $Au$ sont colinéaires. Compare leurs coordonnées.`, hint2: dernier ? r`$Au = \lambda u$ : le signe de $\lambda$ dit si les deux flèches ont le même sens.` : r`Si $Au = \lambda u$, alors $A^nu = \lambda^nu$.`,
solution: r`On lit $u = ${vec09(u)}$ et $Au = ${vec09(Au)}$, donc $Au = ${co(l)}u$ : $u$ est un vecteur propre associé à la valeur propre $${l}$${l < 0 ? ', négative car les deux flèches sont de sens opposés' : ''}.${dernier ? '' : r`

Donc $A^{${n}}u = ${par(l)}^{${n}}u = ${co(l ** n)}u$. Sa première coordonnée est $${l ** n} \times ${par(u[0])} = ${v}$.`}`
});
};
const dimensionParam09 = () => {
const d = rnd(1, 3), m = d + (d === 1 ? pick([0, 1, 1, 2]) : pick([0, 1])), forme = pick(['vecteur', 'vecteur', 'polynome', 'matrice']), n = forme === 'vecteur' ? rnd(Math.max(3, d + 1), 5) : 4;
const pivots = G.shuffle(suite(n)).slice(0, d);
let libres, rel, U;
do {
libres = pivots.map((p) => suite(n, (j) => (j === p ? 1 : pivots.includes(j) ? 0 : pick([-2, -1, 0, 0, 1, 1, 2]))));
rel = suite(m - d, () => libres.map(() => pick(d === 1 ? [-2, -1, 2, 3] : [-1, 0, 1, 1, 2])));
U = libres.concat(rel.map((c) => suite(n, (j) => total(c.map((x, i) => x * libres[i][j])))));
} while (U.some((u) => u.filter((x) => x).length < 2) || U.flat().some((x) => Math.abs(x) > 4) || rel.some((c, i) => c.filter((x) => x).length < Math.min(2, d) || rel.some((o, k) => k !== i && String(o) === String(c))) || suite(n).filter((j) => U.every((u) => !u[j])).length > 1);
const ordre = G.shuffle(suite(m)), noms = 'abcd'.slice(0, m).split(''), place = (i) => ordre.indexOf(i);
const comps = suite(n, (j) => comb09(ordre.map((i, k) => [U[i][j], noms[k]]).filter(([x]) => x)) || '0'), ecrit = (v) => (forme === 'vecteur' ? vec09(v) : forme === 'matrice' ? mat([v.slice(0, 2), v.slice(2)]) : poly(v, 'X'));
const pol = comps.map((c, j) => [c, ['X^3', 'X^2', 'X', ''][j]]).filter(([c]) => c !== '0').map(([c, x]) => (/ /.test(c) && x ? `(${c})${x}` : c + x)).reduce((s, x) => (!s ? x : x[0] === '-' ? `${s} - ${x.slice(1)}` : `${s} + ${x}`), '');
const e = forme === 'vecteur' ? `(${comps.join(', ')})` : forme === 'matrice' ? mat([comps.slice(0, 2), comps.slice(2)]) : pol, g = forme === 'matrice' ? ['\\left\\{', '\\right\\}'] : ['\\{', '\\}'];
const u = (i) => `u_${place(i) + 1}`, tri = (l) => l.slice().sort((x, y) => place(x) - place(y)), et = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0]), base = tri(suite(d));
return exo({
title: 'Dimension d\'un espace décrit par des paramètres', skill: 'Trouver une famille génératrice, puis une base',
statement: r`Quelle est la dimension du sous-espace vectoriel $F = ${g[0]}${e} \,;\, ${noms.join(', ')} \in \mathbb{R}${g[1]}$ ?`, answer: String(d), placeholder: 'Un entier',
hint1: r`Sépare les paramètres : écris un élément de $F$ comme une combinaison de vecteurs fixes.`, hint2: r`Tu obtiens une famille génératrice. Vérifie ensuite si elle est libre : le nombre de paramètres peut être trompeur.`,
solution: r`En séparant ${m === 1 ? 'le paramètre' : 'les paramètres'}, on voit que $F$ est engendré par ${et(ordre.map((i, k) => `$u_${k + 1} = ${ecrit(U[i])}$`))}.

${m > d ? r`Cette famille est liée : ${et(rel.map((c, i) => `$${u(d + i)} = ${comb09(tri(suite(d)).map((j) => [c[j], u(j)]).filter(([x]) => x))}$`))}. ${m - d > 1 ? 'Ces vecteurs sont inutiles' : 'Ce vecteur est inutile'} pour engendrer $F$.

` : ''}${d === 1 ? `Le vecteur $${u(0)}$ n'est pas nul : il forme` : `La famille $(${base.map(u).join(', ')})$ est libre : une combinaison nulle de ces vecteurs a tous ses coefficients nuls. Elle forme`} une base de $F$, donc $\dim F = ${d}$.${m > d ? ' Il y a plus de paramètres que la dimension : il faut toujours vérifier que la famille est libre.' : ''}`
});
};
const phiPoly09 = (tier) => {
const a = rnd(-3, 3, [0]), b = rnd(-2, 4), n = 2;
if (tier === 2) {
const c = [rnd(1, 3), rnd(-3, 3), rnd(-4, 4)], d = [2 * c[0], c[1]], R = [d[0] + b * c[0], d[1] + a * d[0] + b * c[1], a * d[1] + b * c[2]];
if (!R[0]) return phiPoly09(tier);
return exo({
title: 'Un endomorphisme de polynômes', skill: 'Calculer une image dans R₂[X]', answerType: 'developpement',
statement: r`Pour $P \in \mathbb{R}_2[X]$, on pose $\varphi(P) = (X ${pm(a)})P'${b ? ` ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}P` : ''}$. **Calcule $\varphi(${poly(c, 'X')})$ sous forme développée.**`, answer: poly(R, 'X').replace(/ /g, ''), placeholder: 'aX^2 + bX + c',
hint1: r`Commence par écrire $P'$.`, hint2: r`$P' = ${poly(d, 'X')}$. Développe, puis regroupe les termes de même degré.`,
solution: r`$P' = ${poly(d, 'X')}$, donc $(X ${pm(a)})P' = ${poly([d[0], d[1] + a * d[0], a * d[1]], 'X')}$.${b ? r`

On ajoute $${co(b)}P = ${poly(c.map((x) => x * b), 'X')}$ : $\varphi(P) = ${poly(R, 'X')}$.` : ''}

Le résultat est encore de degré au plus $2$ : $\varphi$ est bien un endomorphisme de $\mathbb{R}_2[X]$.`
});
}
const vp = [b, 1 + b, 2 + b];
return exo({
title: 'Valeurs propres d\'un endomorphisme de polynômes', skill: 'Écrire la matrice dans la base canonique',
statement: r`Pour $P \in \mathbb{R}_2[X]$, on pose $\varphi(P) = (X ${pm(a)})P'${b ? ` ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}P` : ''}$. C'est un endomorphisme de $\mathbb{R}_2[X]$.

**Donne ses trois valeurs propres, dans l'ordre croissant.**${TRIPLET}`, answer: `(${vp.join(' ; ')})`, placeholder: '(λ₁ ; λ₂ ; λ₃)',
hint1: r`Calcule $\varphi(1)$, $\varphi(X)$ et $\varphi(X^2)$, puis écris la matrice dans la base $(1, X, X^2)$.`, hint2: r`La matrice est triangulaire : ses valeurs propres sont ses coefficients diagonaux.`,
solution: r`$\varphi(1) = ${b}$, $\varphi(X) = ${poly([1 + b, a], 'X')}$ et $\varphi(X^2) = ${poly([2 + b, 2 * a, 0], 'X')}$.

Dans la base $(1, X, X^2)$, la matrice de $\varphi$ est $${mat([[b, a, 0], [0, 1 + b, 2 * a], [0, 0, 2 + b]])}$. Elle est triangulaire : les valeurs propres sont $${vp.join('$, $')}$.

Elles sont distinctes, donc $\varphi$ est diagonalisable. Les polynômes $(X ${pm(a)})^k$ sont des vecteurs propres.`
});
};
const coordVP09 = (tier) => {
const [u, v] = pick([[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[3, 1], [2, 1]], [[1, -1], [0, 1]], [[1, 2], [1, 1]]]), l = rnd(2, 3), m = pick([1, -1, 0]), D = u[0] * v[1] - u[1] * v[0], A = [[(l * u[0] * v[1] - m * v[0] * u[1]) / D, (-l * u[0] * v[0] + m * v[0] * u[0]) / D], [(l * u[1] * v[1] - m * v[1] * u[1]) / D, (-l * u[1] * v[0] + m * v[1] * u[0]) / D]];
const x = rnd(1, 3), y = rnd(-3, 3, [0]), w = [x * u[0] + y * v[0], x * u[1] + y * v[1]];
if (tier === 2) return exo({
title: 'Décomposer sur des vecteurs propres', skill: 'Trouver des coordonnées dans une base de vecteurs propres',
statement: r`Les vecteurs $u = ${vec09(u)}$ et $v = ${vec09(v)}$ forment une base de $\mathbb{R}^2$. Soit $w = ${vec09(w)}$. **Donne le couple $(x ; y)$ tel que $w = xu + yv$.**${COUPLE}`, answer: `(${x} ; ${y})`, placeholder: '(x ; y)',
hint1: r`Écris une équation par coordonnée.`, hint2: r`$\begin{cases} ${comb09([[u[0], 'x'], [v[0], 'y']])} = ${w[0]} \\ ${comb09([[u[1], 'x'], [v[1], 'y']])} = ${w[1]} \end{cases}$`,
solution: r`Coordonnée par coordonnée : $${comb09([[u[0], 'x'], [v[0], 'y']])} = ${w[0]}$ et $${comb09([[u[1], 'x'], [v[1], 'y']])} = ${w[1]}$.

La résolution donne $x = ${x}$ et $y = ${y}$. **Contrôle.** $${co(x)}${vec09(u)} ${y < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} = ${vec09(w)}$.

**À quoi ça sert.** Si $u$ et $v$ sont propres pour $A$, on calcule $A^nw$ sans calculer $A^n$.`
});
const n = rnd(3, 6), R = [x * l ** n * u[0] + y * m ** n * v[0], x * l ** n * u[1] + y * m ** n * v[1]];
return exo({
title: 'Aⁿw sans calculer Aⁿ', skill: 'Décomposer sur une base de vecteurs propres',
statement: r`Soit $A = ${mat(A)}$ et $w = ${vec09(w)}$. On admet que $u = ${vec09(u)}$ et $v = ${vec09(v)}$ sont des vecteurs propres de $A$.

**Calcule $A^{${n}}w$.**${COUPLE}`, answer: `(${R[0]} ; ${R[1]})`, placeholder: '(… ; …)',
hint1: r`Calcule $Au$ et $Av$ pour trouver les valeurs propres. Puis décompose $w$ sur $u$ et $v$.`, hint2: r`$Au = ${co(l)}u$ et $Av = ${m === 0 ? '0' : co(m) + 'v'}$. Si $w = xu + yv$, alors $A^nw = x\,\lambda^nu + y\,\mu^nv$.`,
solution: r`$Au = ${vec09([l * u[0], l * u[1]])} = ${co(l)}u$ et $Av = ${vec09([m * v[0] + 0, m * v[1] + 0])}${m ? ` = ${co(m)}v` : ''}$ : les valeurs propres sont $${l}$ et $${m}$.

On cherche $x$ et $y$ tels que $w = xu + yv$ : on trouve $x = ${x}$ et $y = ${y}$.

$A^{${n}}w = ${x === 1 ? '' : `${x} \\times `}${l}^{${n}}\,u ${m === 0 ? '' : `${pm(y * m ** n).replace(/ 1$/, ' ')}\\,v `}= ${co(x * l ** n)}${vec09(u)} ${m === 0 ? '' : `${y * m ** n < 0 ? '-' : '+'} ${co(Math.abs(y))}${vec09(v)} `}= ${vec09(R)}$.`
});
};
const commutant09 = () => {
const forme = pick([[2, 1], [2, 2], [1, 1], [3, 1], [1, 1, 1], [2, 1, 1]]), vals = G.shuffle([1, 2, 3, 5, -1]).slice(0, forme.length), dg = forme.flatMap((k, i) => Array(k).fill(vals[i])), N = dg.length, v = total(forme.map((k) => k * k));
return exo({
title: 'Matrices qui commutent avec une matrice diagonale', skill: 'Compter les coefficients libres',
statement: r`Soit $D = ${mat(dg.map((x, i) => dg.map((_, j) => (i === j ? x : 0))))}$. Les matrices $M$ de $\mathcal{M}_${N}(\mathbb{R})$ telles que $DM = MD$ forment un sous-espace vectoriel. **Quelle est sa dimension ?**`, answer: String(v), placeholder: 'Un entier',
hint1: r`Compare le coefficient situé ligne $i$, colonne $j$ dans $DM$ et dans $MD$.`, hint2: r`On obtient $d_im_{ij} = m_{ij}d_j$, soit $(d_i - d_j)m_{ij} = 0$. Quels coefficients restent libres ?`,
solution: r`Le coefficient $(i, j)$ de $DM$ est $d_im_{ij}$, celui de $MD$ est $m_{ij}d_j$. L'égalité équivaut à $(d_i - d_j)m_{ij} = 0$.

• Si $d_i \neq d_j$, alors $m_{ij} = 0$.
• Si $d_i = d_j$, le coefficient $m_{ij}$ est libre.

On compte les couples $(i, j)$ avec $d_i = d_j$ : ${forme.map((k, i) => r`$${k}^2$ pour la valeur $${vals[i]}$`).join(', ')}. La dimension est $${v}$.${forme.every((k) => k === 1) ? ' Les coefficients diagonaux sont tous distincts : seules les matrices diagonales conviennent.' : ''}`.replace(/\$1\^2\$/g, '$1$')
});
};
const racineMatrice09 = () => {
const [u, v] = pick([[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[1, 2], [0, 1]]]), [l, m] = pick([[1, 2], [1, 3], [2, 3], [3, 1], [2, 1], [4, 1], [2, 0], [3, 2]]), D = u[0] * v[1] - u[1] * v[0];
const M = (a, b) => [[(a * u[0] * v[1] - b * v[0] * u[1]) / D, (-a * u[0] * v[0] + b * v[0] * u[0]) / D], [(a * u[1] * v[1] - b * v[1] * u[1]) / D, (-a * u[1] * v[0] + b * v[1] * u[0]) / D]].map((r0) => r0.map((x) => x + 0)), A = M(l * l, m * m), B = M(l, m);
return exo({
title: 'Une matrice dont le carré est donné', skill: 'Utiliser une diagonalisation',
statement: r`On admet que $A = ${mat(A)}$ s'écrit $PDP^{-1}$ avec $P = ${mat([[u[0], v[0]], [u[1], v[1]]])}$ et $D = ${mat([[l * l, 0], [0, m * m]])}$.

On pose $\Delta = ${mat([[l, 0], [0, m]])}$ et $B = P\Delta P^{-1}$. Alors $B^2 = A$. **Donne la première ligne de $B$.**${COUPLE}`, answer: `(${B[0][0]} ; ${B[0][1]})`, placeholder: '(b₁₁ ; b₁₂)',
hint1: r`Calcule $P^{-1}$, puis le produit $P\Delta P^{-1}$.`, hint2: r`$\det P = ${D}$, donc $P^{-1} = ${mat([[v[1] / D, -v[0] / D], [-u[1] / D, u[0] / D]].map((l0) => l0.map((x) => x + 0)))}$.`,
solution: r`$\det P = ${D}$, donc $P^{-1} = ${mat([[v[1] / D, -v[0] / D], [-u[1] / D, u[0] / D]].map((l0) => l0.map((x) => x + 0)))}$.

$P\Delta = ${mat([[l * u[0], m * v[0]], [l * u[1], m * v[1]]])}$ : chaque colonne de $P$ est multipliée par la valeur correspondante.

$B = P\Delta P^{-1} = ${mat(B)}$, et sa première ligne est $(${B[0][0]} ; ${B[0][1]})$.

**Pourquoi $B^2 = A$.** $B^2 = P\Delta P^{-1}P\Delta P^{-1} = P\Delta^2P^{-1} = PDP^{-1} = A$.`
});
};
const VRAI09 = [
[r`Tout sous-espace vectoriel contient le vecteur nul.`, r`C'est le premier point à vérifier.`],
[r`Dans un espace de dimension $3$, une famille de $4$ vecteurs est toujours liée.`, r`Une famille libre a au plus $3$ vecteurs.`],
[r`Si $f$ est linéaire et si $\text{Ker} f = \{0\}$, alors $f$ est injective.`, r`$f(u) = f(v)$ donne $f(u - v) = 0$, donc $u = v$.`],
[r`Si $A$ est une matrice carrée d'ordre $3$ avec trois valeurs propres distinctes, elle est diagonalisable.`, r`Il y a trois sous-espaces propres de dimension au moins $1$ : la somme des dimensions vaut $3$.`],
[r`$0$ est valeur propre de $A$ si et seulement si $A$ n'est pas inversible.`, r`Les deux disent que $AX = 0$ a une solution $X \neq 0$.`],
[r`Si $u$ et $v$ sont deux vecteurs propres associés à la même valeur propre $\lambda$ et si $u + v \neq 0$, alors $u + v$ est un vecteur propre.`, r`$A(u + v) = \lambda u + \lambda v = \lambda(u + v)$.`]
];
const FAUX09 = [
[r`Une matrice carrée d'ordre $3$ qui n'a que deux valeurs propres n'est pas diagonalisable.`, r`La matrice diagonale de coefficients $1, 1, 2$ est diagonalisable. Il faut comparer la somme des dimensions à $3$.`],
[r`Trois vecteurs de $\mathbb{R}^3$ deux à deux non colinéaires forment une famille libre.`, r`$(1, 0, 0)$, $(0, 1, 0)$ et $(1, 1, 0)$ : le troisième est la somme des deux autres.`],
[r`La réunion de deux sous-espaces vectoriels est toujours un sous-espace vectoriel.`, r`Dans $\mathbb{R}^2$, $(1, 0)$ et $(0, 1)$ sont dans la réunion des deux axes, mais pas leur somme.`],
[r`L'espace $\mathbb{R}_3[X]$ est de dimension $3$.`, r`Sa base $(1, X, X^2, X^3)$ a quatre éléments : la dimension est $4$.`],
[r`Si $f$ est une application linéaire de $\mathbb{R}^3$ dans $\mathbb{R}^2$, elle peut être injective.`, r`Le rang est au plus $2$, donc le noyau est de dimension au moins $1$.`],
[r`La somme de deux vecteurs propres d'une matrice, quand elle n'est pas nulle, est toujours un vecteur propre.`, r`C'est faux pour deux valeurs propres différentes : $A(u + v) = \lambda u + \mu v$.`]
];
const juger09 = () => juger({
titre: 'Algèbre linéaire : juger des affirmations', competence: 'Vérifier des propriétés de dimension et de valeurs propres', sujet: r`Pour chaque affirmation, cherche un petit exemple qui la contredit.`,
vrais: VRAI09, faux: FAUX09, indice: 'Pense aux matrices diagonales et aux vecteurs de la base canonique : ils suffisent souvent.', indice2: r`Diagonalisable : la somme des dimensions des sous-espaces propres est égale à la taille.`
});
const ordre09 = () => pick([
() => preuve({
titre: 'deux vecteurs propres forment une famille libre', sujet: r`$u$ et $v$ sont deux vecteurs propres de $A$, associés à des valeurs propres $\lambda \neq \mu$. On veut démontrer que la famille $(u, v)$ est libre.`,
etapes: [
r`On part d'une combinaison nulle : $xu + yv = 0$, avec $x$ et $y$ réels.`,
r`On multiplie cette égalité par $A$ : $x\lambda u + y\mu v = 0$.`,
r`On retranche à cette nouvelle égalité $\lambda$ fois la première : il reste $y(\mu - \lambda)v = 0$.`,
r`Or $\mu - \lambda \neq 0$ et $v \neq 0$, car un vecteur propre n'est jamais nul. Donc $y = 0$.`,
r`Il reste $xu = 0$ avec $u \neq 0$, donc $x = 0$ : la famille est libre.`
],
retenir: r`On élimine un vecteur en combinant la relation de départ et son image par $A$.`
}),
() => preuve({
titre: 'noyau nul et injectivité', sujet: r`$f$ est une application linéaire de $E$ dans $F$, avec $\text{Ker} f = \{0\}$. On veut démontrer que $f$ est injective.`,
etapes: [
r`Soit $u$ et $v$ deux vecteurs de $E$ tels que $f(u) = f(v)$.`,
r`On passe tout du même côté : $f(u) - f(v) = 0$. Par linéarité, cela s'écrit $f(u - v) = 0$.`,
r`Cette égalité signifie que $u - v$ appartient au noyau de $f$.`,
r`Ce noyau ne contient que le vecteur nul, donc $u - v = 0$ et $u = v$ : $f$ est injective.`
],
retenir: r`Pour une application linéaire, il suffit d'étudier les antécédents de $0$.`
}),
() => preuve({
titre: 'les puissances d\'une matrice diagonalisable', sujet: r`$A = PDP^{-1}$. On veut démontrer par récurrence que $A^n = PD^nP^{-1}$ pour tout $n \ge 0$.`,
etapes: [
r`**Initialisation.** $PD^0P^{-1} = PP^{-1} = I$, et $A^0 = I$ : la formule est vraie pour $n = 0$.`,
r`**Hérédité.** On fixe $n$ tel que $A^n = PD^nP^{-1}$, et on écrit $A^{n+1} = A^nA$.`,
r`On remplace les deux facteurs : $A^{n+1} = PD^nP^{-1} \times PDP^{-1}$.`,
r`Au milieu, $P^{-1}P = I$ : il reste $A^{n+1} = PD^nDP^{-1}$.`,
r`Comme $D^nD = D^{n+1}$, on obtient $A^{n+1} = PD^{n+1}P^{-1}$, et la formule est vraie pour tout $n$ par récurrence.`
],
retenir: r`Toutes les simplifications viennent de $P^{-1}P = I$. Il reste à élever une matrice diagonale à la puissance $n$, ce qui est immédiat.`
})
])();
const erreurDiago09 = () => {
const [u, v] = pick([[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 1], [1, 3]], [[1, -1], [1, 1]], [[1, 1], [2, 1]], [[1, 2], [1, 1]]]), l = rnd(1, 5), m = rnd(-3, 4, [l, 0]), D = u[0] * v[1] - u[1] * v[0];
const A = [[(l * u[0] * v[1] - m * v[0] * u[1]) / D, (-l * u[0] * v[0] + m * v[0] * u[0]) / D], [(l * u[1] * v[1] - m * v[1] * u[1]) / D, (-l * u[1] * v[0] + m * v[1] * u[0]) / D]].map((r0) => r0.map((x) => x + 0));
if (A.flat().some((x) => !Number.isInteger(x) || !x)) return erreurDiago09();
const faux = pick([1, 2, 3, 4]), s = l + m, p = l * m, eq = (S, P) => `x^2 ${S ? `${S > 0 ? '-' : '+'} ${co(Math.abs(S))}x ` : ''}${pm(P)}`, s1 = faux === 1 ? -s : s, L2 = faux === 1 ? [-l, -m] : faux === 2 ? [-l, -m] : [l, m], perm = (w) => [w[1], w[0]], u1 = faux === 3 ? [u[1], u[0]] : u, v1 = faux === 4 ? pick([[-v[0], v[1]], [v[1], v[0]]]) : v;
const prop = (w, k) => A[0][0] * w[0] + A[0][1] * w[1] === k * w[0] && A[1][0] * w[0] + A[1][1] * w[1] === k * w[1];
if ((faux === 1 && !s) || (faux === 2 && l === -m) || (faux === 3 && prop(u1, l)) || (faux === 4 && prop(v1, m)) || perm(u).length !== 2) return erreurDiago09();
return G._errorQuestion({
sujet: 'diagonaliser une matrice d\'ordre 2', competence: 'Contrôler des valeurs propres et des vecteurs propres',
intro: r`Un étudiant diagonalise $A = ${mat(A)}$. On note $x$ l'inconnue qui représente une valeur propre.`,
lignes: [r`$\det(A - xI_2) = ${eq(s1, p)}$`, r`Les valeurs propres sont $${L2[0]}$ et $${L2[1]}$.`, r`$X_1 = ${col(u1)}$ est un vecteur propre associé à la première.`, r`$X_2 = ${col(v1)}$ est un vecteur propre associé à la seconde.`],
fausse: faux, pourquoi: { 1: r`$(${A[0][0]} - x)(${A[1][1]} - x) - ${par(A[0][1])} \times ${par(A[1][0])} = ${eq(s, p)}$ : il y a une erreur de signe sur le terme en $x$.`, 2: r`Les solutions de $${eq(s, p)} = 0$ sont $${l}$ et $${m}$ : les signes ont été inversés.`, 3: r`$A${col(u1)} = ${col([A[0][0] * u1[0] + A[0][1] * u1[1], A[1][0] * u1[0] + A[1][1] * u1[1]])}$, qui n'est pas égal à $${co(l)}X_1$.`, 4: r`$A${col(v1)} = ${col([A[0][0] * v1[0] + A[0][1] * v1[1], A[1][0] * v1[0] + A[1][1] * v1[1]])}$, qui n'est pas égal à $${m === 1 ? '' : m === -1 ? '-' : m}X_2$.` }[faux],
correction: r`Les valeurs propres sont $${l}$ et $${m}$, avec par exemple les vecteurs propres $${col(u)}$ et $${col(v)}$.`,
indice: r`Un vecteur propre se vérifie en une multiplication : calcule $AX_1$ et $AX_2$.`, indice2: r`$\det(A - xI_2) = (a - x)(d - x) - bc$.`
}, 'veto-09', 3);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-09'(tier) {
return tire(tier, { 1: [coordTaylor09, imageBase09, figureVP09], 2: [imageBase09, dimensionParam09, phiPoly09, coordVP09, figureVP09, juger09], 3: [phiPoly09, commutant09, coordVP09, juger09, ordre09, erreurDiago09], 4: [racineMatrice09, coordVP09, ordre09, commutant09] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-09"] = "2dfd20";
