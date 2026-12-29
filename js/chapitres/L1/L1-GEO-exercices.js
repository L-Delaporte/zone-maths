// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_mcqMots(m, ...args) {
const q = this.makeMcq(...args), dits = (q.fautes || []).map((f) => f.a);
const reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = [...(q.fautes || []), ...reste.map((a) => ({ a, m }))];
return q;
},
_L1GEO_bary() {
const R = this._L1Q();
const fam = this.randChoice(['deux', 'deux', 'trois', 'coef']);
const pt = (x, y) => `(${x} ; ${y})`;
const G = (X, Y) => `$G\\left(${R.s(X)} ; ${R.s(Y)}\\right)$`;
const point = () => [this.randInt(-6, 6), this.randInt(-6, 6)];
let P = point();
let Q = point();
while (P[0] === Q[0] && P[1] === Q[1]) Q = point();
const [xA, yA] = P;
const [xB, yB] = Q;
const weight = (lo, hi) => this.randNonZero(lo, hi);
if (fam === 'trois') {
let T = point();
while ((T[0] === xA && T[1] === yA) || (T[0] === xB && T[1] === yB)) T = point();
const [xC, yC] = T;
let a; let b; let c;
do { a = weight(-2, 5); b = weight(-2, 5); c = weight(-2, 5); } while (a + b + c <= 0);
const S = a + b + c;
const X = R.Q(a * xA + b * xB + c * xC, S);
const Y = R.Q(a * yA + b * yB + c * yC, S);
return this._L1x(this.makeMcq(
'L1-GEO', 2, 'Barycentre de trois points pondérés',
'Calculer les coordonnées d\'un barycentre',
`Dans un repère, on considère $A${pt(xA, yA)}$, $B${pt(xB, yB)}$ et $C${pt(xC, yC)}$. Quelles sont les coordonnées du barycentre $G$ de $(A, ${a})$, $(B, ${b})$ et $(C, ${c})$ ?`,
G(X, Y),
[
[G(R.Q(a * xA + b * xB + c * xC), R.Q(a * yA + b * yB + c * yC)), 'Ces sommes pondérées sont justes, mais il reste une division à faire. Par quel nombre ?'],
[G(R.Q(xA + xB + xC, 3), R.Q(yA + yB + yC, 3)), 'C\'est l\'isobarycentre, obtenu avec trois coefficients égaux. Ici, chaque point a son propre coefficient.'],
[G(R.Q(a * xA + b * xB + c * xC, 3), R.Q(a * yA + b * yB + c * yC, 3)), 'La division est faite par le nombre de points. Par quoi faut-il diviser quand les points ont des coefficients ?'],
[G(R.Q(c * xA + b * xB + a * xC, S), R.Q(c * yA + b * yB + a * yC, S)), 'Les coefficients de $A$ et de $C$ ont été échangés. Relire l\'énoncé.']
],
'On a $x_G = \\dfrac{a x_A + b x_B + c x_C}{a + b + c}$, de même pour $y_G$.',
`Ici la somme des coefficients vaut $${S}$ : calcule d'abord le numérateur de $x_G$.`,
`La somme des coefficients vaut $${S} \\neq 0$. $x_G = \\dfrac{${a} \\times ${this.paren(xA)} + ${this.paren(b)} \\times ${this.paren(xB)} + ${this.paren(c)} \\times ${this.paren(xC)}}{${S}} = ${R.s(X)}$ et $y_G = \\dfrac{${a} \\times ${this.paren(yA)} + ${this.paren(b)} \\times ${this.paren(yB)} + ${this.paren(c)} \\times ${this.paren(yC)}}{${S}} = ${R.s(Y)}$.`.replace(/\+ -/g, '- ')
), this._L1tup([X, Y]), 'Saisir les coordonnées (x ; y) de G, par exemple (2;-1/5).');
}
let a; let b;
do { a = weight(-3, 5); b = weight(-3, 5); } while (a + b <= 0);
const S = a + b;
if (fam === 'coef') {
const lam = R.Q(b, S);
const L = (v) => `$\\lambda = ${R.s(v)}$`;
return this._L1x(this.makeMcq(
'L1-GEO', 2, 'Position du barycentre sur une droite',
'Exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$',
`Soit $G$ le barycentre de $(A, ${a})$ et $(B, ${b})$, avec $A$ et $B$ distincts. Déterminer le réel $\\lambda$ tel que $\\overrightarrow{AG} = \\lambda\\,\\overrightarrow{AB}$.`,
L(lam),
[L(R.Q(a, S)), L(R.Q(S, b)), L(R.Q(-b, S)), L(R.Q(b, a))],
'Écris $a\\,\\overrightarrow{GA} + b\\,\\overrightarrow{GB} = \\vec{0}$, puis décompose $\\overrightarrow{GB} = \\overrightarrow{GA} + \\overrightarrow{AB}$.',
`On obtient $${S}\\,\\overrightarrow{GA} + ${this.paren(b)}\\,\\overrightarrow{AB} = \\vec{0}$ : isole $\\overrightarrow{AG}$.`,
`De $${a}\\,\\overrightarrow{GA} + ${this.paren(b)}\\,\\overrightarrow{GB} = \\vec{0}$ et de la relation de Chasles, on tire $${S}\\,\\overrightarrow{GA} + ${this.paren(b)}\\,\\overrightarrow{AB} = \\vec{0}$, donc $\\overrightarrow{AG} = ${R.s(lam)}\\,\\overrightarrow{AB}$ : $\\lambda = ${R.s(lam)}$.`
), this._L1in(lam), 'Saisir la valeur de λ (entier ou fraction irréductible).');
}
const X = R.Q(a * xA + b * xB, S);
const Y = R.Q(a * yA + b * yB, S);
return this._L1x(this.makeMcq(
'L1-GEO', 2, 'Barycentre de deux points pondérés',
'Calculer les coordonnées d\'un barycentre',
`Dans un repère, on considère $A${pt(xA, yA)}$ et $B${pt(xB, yB)}$. Quelles sont les coordonnées du barycentre $G$ de $(A, ${a})$ et $(B, ${b})$ ?`,
G(X, Y),
[G(R.Q(a * xA + b * xB), R.Q(a * yA + b * yB)), G(R.Q(b * xA + a * xB, S), R.Q(b * yA + a * yB, S)), G(R.Q(xA + xB, 2), R.Q(yA + yB, 2)), G(R.Q(a * xA + b * xB, 2), R.Q(a * yA + b * yB, 2))],
'On a $x_G = \\dfrac{a x_A + b x_B}{a + b}$, de même pour $y_G$.',
`Ici la somme des coefficients vaut $${S}$ : calcule d'abord le numérateur de $x_G$.`,
`La somme des coefficients vaut $${S} \\neq 0$. $x_G = \\dfrac{${a} \\times ${this.paren(xA)} + ${this.paren(b)} \\times ${this.paren(xB)}}{${S}} = ${R.s(X)}$ et $y_G = \\dfrac{${a} \\times ${this.paren(yA)} + ${this.paren(b)} \\times ${this.paren(yB)}}{${S}} = ${R.s(Y)}$.`.replace(/\+ -/g, '- ')
), this._L1tup([X, Y]), 'Saisir les coordonnées (x ; y) de G, par exemple (2;-1/5).');
},
generateL1_GEO(tier) {
const more = this._PSA_more('L1GEO', tier);
if (more) return more;
const R = this._L1Q();
const pt = (x, y) => `(${x} ; ${y})`;
const triples = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]];
if (tier === 1) {
const fam = this.randChoice(['dist', 'dist', 'normal']);
const [a0, b0, n] = this.randChoice(triples);
const a = a0 * this.randChoice([1, -1]);
const b = b0 * this.randChoice([1, -1]);
const c = this.randInt(-9, 9);
const line = `${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0`;
if (fam === 'dist') {
const x0 = this.randInt(-5, 5);
const y0 = this.randInt(-5, 5);
const v = a * x0 + b * y0 + c;
if (v === 0) return this.generateL1_GEO(1);
const D = (t) => `$d = ${t}$`;
return this.makeMcq(
'L1-GEO', 1, "Distance d'un point à une droite",
'Appliquer la formule $d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$',
`Dans un repère orthonormé, calculer la distance du point $M${pt(x0, y0)}$ à la droite $\\mathcal{D} : ${line}$.`,
D(this.frac(Math.abs(v), n)),
[
[D(Math.abs(v)), "C'est seulement $|ax_0 + by_0 + c|$. Il faut encore diviser par la norme du vecteur normal."],
[D(this.frac(Math.abs(v), n * n)), "Tu as divisé par $a^2 + b^2$ : il manque la racine carrée."],
[D(this.frac(Math.abs(v - c) || 1, n)), v === c ? "Recalcule $|ax_0 + by_0 + c|$ avec les coordonnées de $M$, terme par terme." : `La constante $${c}$ de l'équation a été oubliée dans le calcul de $|ax_0 + by_0 + c|$.`],
[D(this.frac(Math.abs(v) + n, n)), "Recalcule $|ax_0 + by_0 + c|$, puis $\\sqrt{a^2 + b^2}$, en faisant attention aux signes."]
],
'La distance de $M(x_0 ; y_0)$ à la droite $ax + by + c = 0$ vaut $\\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
`Ici $a = ${a}$ et $b = ${b}$ : calcule d'abord $\\sqrt{a^2 + b^2}$, puis $|ax_0 + by_0 + c|$.`,
`$\\sqrt{a^2 + b^2} = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${a * a + b * b}} = ${n}$ et $|${a} \\times ${this.paren(x0)} + ${this.paren(b)} \\times ${this.paren(y0)} + ${this.paren(c)}| = ${Math.abs(v)}$, donc $d = ${this.frac(Math.abs(v), n)}$.`
);
}
const x0 = this.randInt(-5, 5);
const y0 = this.randInt(-5, 5);
const cc = -(a * x0 + b * y0);
if (cc === 0) return this.generateL1_GEO(1);
const E = (t) => `$${t} = 0$`;
return this._L1x(this.makeMcq(
'L1-GEO', 1, "Équation d'une droite de vecteur normal donné",
'Utiliser $\\vec{n}(a ; b)$ normal à $ax + by + c = 0$',
`Dans un repère orthonormé, quelle est une équation de la droite passant par $A${pt(x0, y0)}$ et de vecteur normal $\\vec{n}${pt(a, b)}$ ?`,
E(this.poly([[a, 'x'], [b, 'y'], [cc, '']])),
[E(this.poly([[b, 'x'], [-a, 'y'], [-(b * x0 - a * y0), '']])), E(this.poly([[a, 'x'], [b, 'y'], [-cc, '']])), E(this.poly([[x0, 'x'], [y0, 'y'], [-(a * x0 + b * y0), '']])), E(this.poly([[a, 'x'], [-b, 'y'], [-(a * x0 - b * y0), '']]))],
'Une droite de vecteur normal $\\vec{n}(a ; b)$ a une équation de la forme $ax + by + c = 0$.',
`Détermine $c$ en écrivant que les coordonnées de $A$ vérifient l'équation.`,
`L'équation est de la forme $${this.poly([[a, 'x'], [b, 'y']])} + c = 0$ ; $A$ appartient à la droite donc $${a} \\times ${this.paren(x0)} + ${this.paren(b)} \\times ${this.paren(y0)} + c = 0$, soit $c = ${cc}$.`
), String(cc), `Une équation s'écrit $${this.poly([[a, 'x'], [b, 'y']])} + c = 0$ : saisir la valeur de c.`);
}
if (tier === 2) {
const fam = this.randChoice(['circle', 'circle', 'parabole', 'bary']);
if (fam === 'bary') return this._L1GEO_bary();
if (fam === 'circle') {
const h = this.randInt(-5, 5);
const k = this.randInt(-5, 5);
const r = this.randInt(1, 6);
const eq = `${this.poly([[1, 'x^2'], [1, 'y^2'], [-2 * h, 'x'], [-2 * k, 'y'], [h * h + k * k - r * r, '']])} = 0`;
const A = (x, y, rr) => `Centre $\\Omega${pt(x, y)}$, rayon $${rr}$`;
const sqx = h === 0 ? 'x^2' : `(${this.poly([[1, 'x'], [-h, '']])})^2 - ${h * h}`;
const sqy = k === 0 ? 'y^2' : `(${this.poly([[1, 'y'], [-k, '']])})^2 - ${k * k}`;
return this._L1x(this._mcqMots(
'Complète les carrés en $x$ et en $y$, puis compare avec l\'équation du cercle proposé.', 'L1-GEO', 2, "Cercle donné par une équation cartésienne",
'Compléter les carrés pour obtenir centre et rayon',
`Dans un repère orthonormé, l'ensemble d'équation $${eq}$ est un cercle. Quels sont son centre et son rayon ?`,
A(h, k, r),
[
[A(-h, -k, r), "Vérifie les signes : $(x - x_0)^2$ s'annule en $x_0$, et $(x + x_0)^2$ en $-x_0$."],
[A(h, k, r * r), "Une fois les carrés complétés, le second membre est le carré du rayon."],
[A(-2 * h, -2 * k, r), "Ce sont les coefficients de $x$ et de $y$ dans l'équation. Complète les carrés pour trouver le centre."],
[A(k, h, r), "L'abscisse et l'ordonnée du centre ont été échangées. Regarde quel carré contient $x$."],
[A(h, k, r + 1), "Le centre est juste. Reprends la constante, une fois les deux carrés complétés, pour trouver le rayon."]
],
'Regroupe les termes en $x$ et en $y$ et complète les carrés.',
h !== 0 ? `Écris $${this.poly([[1, 'x^2'], [-2 * h, 'x']])} = (${this.poly([[1, 'x'], [-h, '']])})^2 - ${h * h}$, puis fais de même en $y$.` : k !== 0 ? `Écris $${this.poly([[1, 'y^2'], [-2 * k, 'y']])} = (${this.poly([[1, 'y'], [-k, '']])})^2 - ${k * k}$ ; il n'y a pas de terme en $x$ seul.` : "L'équation est déjà de la forme $x^2 + y^2 = r^2$.",
`${[h !== 0 ? `$${this.poly([[1, 'x^2'], [-2 * h, 'x']])} = ${sqx}$` : '', k !== 0 ? `$${this.poly([[1, 'y^2'], [-2 * k, 'y']])} = ${sqy}$` : ''].filter(Boolean).join(' et ') || 'Aucun carré à compléter'}, donc l'équation équivaut à $${h === 0 ? 'x^2' : `(${this.poly([[1, 'x'], [-h, '']])})^2`} + ${k === 0 ? 'y^2' : `(${this.poly([[1, 'y'], [-k, '']])})^2`} = ${h * h + k * k === r * r ? '' : `${h * h + k * k} ${h * h + k * k - r * r < 0 ? '+' : '-'} ${Math.abs(h * h + k * k - r * r)} = `}${r * r}$. C'est le cercle de centre $\\Omega${pt(h, k)}$ et de rayon $\\sqrt{${r * r}} = ${r}$.`
), `(${h};${k};${r})`, 'Saisir (a ; b ; r) où Ω(a ; b) est le centre et r le rayon, par exemple (2;-1;3).');
}
const p = this.randInt(1, 8);
const twoP = 2 * p;
const axis = this.randChoice(['x', 'y']);
const sg = this.randChoice([1, -1]);
const eq = axis === 'x' ? `y^2 = ${sg * twoP}x` : `x^2 = ${sg * twoP}y`;
const f = R.Q(sg * p, 2);
const Fo = (v) => (axis === 'x' ? `$F\\left(${v} ; 0\\right)$` : `$F\\left(0 ; ${v}\\right)$`);
return this._L1x(this.makeMcq(
'L1-GEO', 2, "Foyer d'une parabole",
'Identifier le paramètre $p$ dans $y^2 = 2px$',
`Quel est le foyer de la parabole d'équation $${eq}$ ?`,
Fo(R.s(f)),
[Fo(this.frac(sg * p, 1)), Fo(this.frac(sg * twoP, 1)), Fo(this.frac(-sg * p, 2)), Fo(this.frac(sg * p, 4))],
`Mets l'équation sous la forme $${axis === 'x' ? 'y^2 = 2px' : 'x^2 = 2py'}$.`,
`Identifie $2p$ ; le foyer est à la distance $\\frac{|p|}{2}$ du sommet, sur l'axe de la parabole.`,
`$2p = ${sg * twoP}$ donc $p = ${sg * p}$ et le foyer est ${Fo(R.s(f))}, la directrice ayant pour équation $${axis} = ${this.frac(-sg * p, 2)}$.`
), axis === 'x' ? this._L1tup([f, 0]) : this._L1tup([0, f]), 'Saisir les coordonnées (x ; y) du foyer, par exemple (0;-3/2).');
}
const ell = [[5, 4, 3], [5, 3, 4], [10, 8, 6], [10, 6, 8], [13, 12, 5], [13, 5, 12], [17, 15, 8], [17, 8, 15], [25, 24, 7], [25, 7, 24]];
const hyp = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];
if (tier === 3) {
const fam = this.randChoice(['ellipse', 'hyperbole', 'proj', 'directrice']);
if (fam === 'directrice') {
const isEll = this.randInt(0, 1) === 1;
const [A, B, c] = this.randChoice(isEll ? ell : hyp);
const eq = `\\frac{x^2}{${A * A}} ${isEll ? '+' : '-'} \\frac{y^2}{${B * B}} = 1`;
const X = (v) => `$x = ${v}$`;
return this._L1x(this.makeMcq(
'L1-GEO', 3, `Directrice d'une ${isEll ? 'ellipse' : 'hyperbole'}`,
'Déterminer foyer, excentricité et directrice associée ($x = \\frac{a}{e} = \\frac{a^2}{c}$)',
`On considère l'${isEll ? 'ellipse' : 'hyperbole'} d'équation $${eq}$. Déterminer l'équation de la directrice associée au foyer d'abscisse positive.`,
X(this.frac(A * A, c)),
[X(this.frac(c * c, A)), X(this.frac(A, c)), X(this.frac(B * B, c)), X(c), X(this.frac(c, A))],
`Calcule $c$ avec $c^2 = a^2 ${isEll ? '-' : '+'} b^2$, puis l'excentricité $e = \\frac{c}{a}$.`,
'La directrice associée au foyer $F(c ; 0)$ est la droite $x = \\frac{a}{e} = \\frac{a^2}{c}$.',
`Ici $a = ${A}$ et $b = ${B}$, donc $c = \\sqrt{${A * A} ${isEll ? '-' : '+'} ${B * B}} = ${c}$ et $e = \\frac{c}{a} = ${this.frac(c, A)}$. Au foyer $F(${c} ; 0)$ est associée la directrice $x = \\frac{a^2}{c} = ${this.frac(A * A, c)}$ : tout point $M$ de la courbe vérifie $MF = e \\times d(M, \\mathcal{D})$.`
), this._L1in([A * A, c]), 'La directrice a pour équation x = d : saisir d (fraction irréductible), par exemple 25/3.');
}
if (fam === 'ellipse') {
const [A, B, c] = this.randChoice(ell);
const askE = this.randInt(0, 1) === 1;
const eq = `\\frac{x^2}{${A * A}} + \\frac{y^2}{${B * B}} = 1`;
if (askE) {
const E = (v) => `$e = ${v}$`;
return this.makeMcq(
'L1-GEO', 3, "Excentricité d'une ellipse",
'Utiliser $c^2 = a^2 - b^2$ et $e = \\frac{c}{a}$',
`Quelle est l'excentricité de l'ellipse d'équation $${eq}$ ?`,
E(this.frac(c, A)),
[E(this.frac(B, A)), E(this.frac(c, B)), E(this.frac(A, c)), E(this.frac(A * A - B * B, A * A))],
`Lis $a^2 = ${A * A}$ et $b^2 = ${B * B}$ : le demi-grand axe est $a = ${A}$.`,
'$c = \\sqrt{a^2 - b^2}$ et $e = \\frac{c}{a}$.',
`$a = ${A}$, $b = ${B}$, $c = \\sqrt{${A * A} - ${B * B}} = \\sqrt{${c * c}} = ${c}$, donc $e = \\frac{c}{a} = ${this.frac(c, A)}$ (on a bien $0 < e < 1$).`
);
}
const F = (v) => `$F(${v} ; 0)$ et $F'(-${v} ; 0)$`;
return this._L1x(this.makeMcq(
'L1-GEO', 3, "Foyers d'une ellipse",
'Utiliser $c^2 = a^2 - b^2$',
`Quels sont les foyers de l'ellipse d'équation $${eq}$ ?`,
F(c),
[F(A), F(B), F(Math.round(Math.sqrt(A * A + B * B)) === Math.sqrt(A * A + B * B) ? Math.sqrt(A * A + B * B) : A + B), `$F(0 ; ${c})$ et $F'(0 ; -${c})$`],
`Ici $a^2 = ${A * A} > b^2 = ${B * B}$ : le grand axe est l'axe des abscisses.`,
'$c = \\sqrt{a^2 - b^2}$ et les foyers sont $(\\pm c ; 0)$.',
`$a = ${A}$, $b = ${B}$ et $c^2 = ${A * A} - ${B * B} = ${c * c}$, donc $c = ${c}$ et les foyers sont $F(${c} ; 0)$ et $F'(-${c} ; 0)$.`
), `(${c};0)`, "Saisir les coordonnées (x ; y) du foyer d'abscisse positive, par exemple (4;0).");
}
if (fam === 'hyperbole') {
const [A, B, c] = this.randChoice(hyp);
const eq = `\\frac{x^2}{${A * A}} - \\frac{y^2}{${B * B}} = 1`;
const askAs = this.randInt(0, 1) === 1;
if (askAs) {
const As = (p) => `$y = ${p}x$ et $y = -${p}x$`;
return this._L1x(this.makeMcq(
'L1-GEO', 3, "Asymptotes d'une hyperbole",
'Lire les asymptotes $y = \\pm \\frac{b}{a}x$',
`Quelles sont les asymptotes de l'hyperbole d'équation $${eq}$ ?`,
As(this.frac(B, A)),
[As(this.frac(A, B)), As(this.frac(B * B, A * A)), As(this.frac(c, A)), '$x = ' + A + '$ et $x = -' + A + '$'],
'Les asymptotes de $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ ont pour équation $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0$.',
`Ici $a = ${A}$ et $b = ${B}$ ; factorise $\\frac{x^2}{a^2} - \\frac{y^2}{b^2}$.`,
`$\\frac{x^2}{${A * A}} - \\frac{y^2}{${B * B}} = 0 \\iff \\left(\\frac{x}{${A}} - \\frac{y}{${B}}\\right)\\left(\\frac{x}{${A}} + \\frac{y}{${B}}\\right) = 0 \\iff y = \\pm ${this.frac(B, A)}x$.`
), this._L1in([B, A]), 'Les asymptotes sont les droites y = mx et y = -mx avec m > 0 : saisir m.');
}
const E = (v) => `$e = ${v}$`;
return this.makeMcq(
'L1-GEO', 3, "Excentricité d'une hyperbole",
'Utiliser $c^2 = a^2 + b^2$ et $e = \\frac{c}{a}$',
`Quelle est l'excentricité de l'hyperbole d'équation $${eq}$ ?`,
E(this.frac(c, A)),
[E(this.frac(B, A)), E(this.frac(A, c)), E(this.frac(c, B)), E(this.frac(A * A + B * B, A * A))],
'Pour une hyperbole, $c^2 = a^2 + b^2$.',
'$e = \\frac{c}{a} > 1$.',
`$a = ${A}$, $b = ${B}$ et $c = \\sqrt{${A * A} + ${B * B}} = ${c}$, donc $e = \\frac{c}{a} = ${this.frac(c, A)}$.`
);
}
const [a0, b0, n] = this.randChoice(triples.slice(0, 8));
const a = a0 * this.randChoice([1, -1]);
const b = b0 * this.randChoice([1, -1]);
const c = this.randInt(-9, 9);
const x0 = this.randInt(-5, 5);
const y0 = this.randInt(-5, 5);
const v = a * x0 + b * y0 + c;
if (v === 0) return this.generateL1_GEO(3);
const t = R.Q(-v, n * n);
const hx = R.add(R.Q(x0), R.mul(t, R.Q(a)));
const hy = R.add(R.Q(y0), R.mul(t, R.Q(b)));
const H = (X, Y) => `$H\\left(${R.s(X)} ; ${R.s(Y)}\\right)$`;
const t2 = R.Q(v, n * n);
return this._L1x(this.makeMcq(
'L1-GEO', 3, 'Projeté orthogonal sur une droite',
'Paramétrer la perpendiculaire et l\'intersecter avec la droite',
`Dans un repère orthonormé, déterminer le projeté orthogonal $H$ du point $M${pt(x0, y0)}$ sur la droite $\\mathcal{D} : ${this.poly([[a, 'x'], [b, 'y'], [c, '']])} = 0$.`,
H(hx, hy),
[H(R.add(R.Q(x0), R.mul(t2, R.Q(a))), R.add(R.Q(y0), R.mul(t2, R.Q(b)))), H(R.add(R.Q(x0), R.mul(t, R.Q(b))), R.add(R.Q(y0), R.mul(t, R.Q(a)))), H(hy, hx), H(R.add(R.Q(x0), R.mul(R.Q(-v, n), R.Q(a))), R.add(R.Q(y0), R.mul(R.Q(-v, n), R.Q(b))))],
`Le vecteur $\\vec{n}${pt(a, b)}$ est normal à $\\mathcal{D}$ : cherche $H$ sous la forme $H = M + t\\,\\vec{n}$.`,
`Remplace les coordonnées de $M + t\\,\\vec{n}$ dans l'équation de $\\mathcal{D}$ : tu obtiens une équation du premier degré en $t$.`,
`$H = M + t\\,\\vec{n} = (${this.poly([[x0, ''], [a, 't']])} ; ${this.poly([[y0, ''], [b, 't']])})$ appartient à $\\mathcal{D}$ si $${v} + ${a * a + b * b}t = 0$, soit $t = ${R.s(t)}$. Donc $H\\left(${R.s(hx)} ; ${R.s(hy)}\\right)$.`.replace('+ -', '- ')
), this._L1tup([hx, hy]), 'Saisir les coordonnées (x ; y) de H, par exemple (2;-1/5).');
}
if (Math.random() < 0.45) return this._L1GEO_polar();
const isEll = this.randInt(0, 2) > 0;
const [A, B, c] = this.randChoice(isEll ? ell.slice(0, 6) : hyp.slice(0, 6));
const h = this.randInt(-4, 4);
const k = this.randInt(-4, 4);
const al = B * B;
const be = isEll ? A * A : -A * A;
const cst = al * h * h + be * k * k - A * A * B * B;
const eq = `${this.poly([[al, 'x^2'], [be, 'y^2'], [-2 * al * h, 'x'], [-2 * be * k, 'y'], [cst, '']])} = 0`;
const nat = isEll ? 'Ellipse' : 'Hyperbole';
const other = isEll ? 'Hyperbole' : 'Ellipse';
const S = (n, x, y, e) => `${n} de centre $\\Omega(${x} ; ${y})$ et d'excentricité $${e}$`;
const e = this.frac(c, A);
const sqx = h === 0 ? 'x^2' : `(${this.poly([[1, 'x'], [-h, '']])})^2`;
const sqy = k === 0 ? 'y^2' : `(${this.poly([[1, 'y'], [-k, '']])})^2`;
return this.makeMcq(
'L1-GEO', 4, "Réduction d'une conique",
'Compléter les carrés pour identifier nature, centre et excentricité',
`Dans un repère orthonormé, on considère la courbe d'équation $${eq}$. Quelle est sa nature ?`,
S(nat, h, k, e),
[
[S(nat, -h, -k, e), "Vérifie les signes du centre : $(x - x_0)^2$ s'annule en $x_0$, et $(x + x_0)^2$ en $-x_0$."],
[S(other, h, k, e), "La nature se lit sur les coefficients de $x^2$ et de $y^2$ : sont-ils de même signe ou de signes contraires ?"],
[S(nat, h, k, this.frac(B, A)), "Tu as calculé $\\frac{b}{a}$. L'excentricité utilise $c$, la distance du centre à un foyer."],
[S(nat, k, h, e), "L'abscisse et l'ordonnée du centre ont été échangées. Regarde quel carré contient $x$."],
[S(nat, h, k, this.frac(c, B)), "Tu as calculé $\\frac{c}{b}$. Par lequel des deux demi-axes faut-il diviser $c$ ?"],
[S(other, -h, -k, e), "Regarde les signes des coefficients de $x^2$ et de $y^2$ pour la nature, puis ceux des carrés complétés pour le centre."]
],
'Factorise les termes en $x$ et en $y$ puis complète les carrés.',
`Tu dois obtenir une équation réduite $\\frac{(x - x_0)^2}{a^2} ${isEll ? '+' : '-'} \\frac{(y - y_0)^2}{b^2} = 1$ ; le signe entre les deux carrés donne la nature.`,
`$${al}${sqx} ${isEll ? '+' : '-'} ${A * A}${sqy} = ${A * A * B * B}$, soit $\\frac{${sqx}}{${A * A}} ${isEll ? '+' : '-'} \\frac{${sqy}}{${B * B}} = 1$ : ${isEll ? 'ellipse' : 'hyperbole'} de centre $\\Omega(${h} ; ${k})$ avec $a = ${A}$, $b = ${B}$, $c = \\sqrt{${A * A} ${isEll ? '-' : '+'} ${B * B}} = ${c}$ et $e = \\frac{c}{a} = ${e}$.`
);
},
_L1GEO_polar() {
const R = this._L1Q();
const nat = (e) => (e[0] < e[1] ? 'une ellipse' : e[0] === e[1] ? 'une parabole' : 'une hyperbole');
if (this.randInt(0, 1) === 0) {
const D = this.randChoice([2, 3, 4, 5]);
let E = this.randNonZero(-8, 8);
if (Math.abs(E) === D && Math.random() < 0.5) E = E > 0 ? E + 1 : E - 1;
const N = this.randInt(1, 9) * (this.randInt(0, 1) ? 1 : D);
const e = R.Q(Math.abs(E), D); const p = R.Q(N, D);
const opt = (ee, pp) => `$e = ${R.s(ee)}$ et $p = ${R.s(pp)}$`;
const den = `${D} ${E < 0 ? '-' : '+'} ${this.coefStr(Math.abs(E), '\\cos\\theta')}`;
return this._L1x(this.makeMcq(
'L1-GEO', 4, "Équation polaire d'une conique",
'Écrire l\'équation polaire d\'une conique et en lire l\'excentricité',
`Dans un repère orthonormé d'origine $O$, une conique de foyer $O$ a pour équation polaire $r = \\dfrac{${N}}{${den}}$. Déterminer son excentricité $e$ et son paramètre $p$ (forme $r = \\frac{p}{1 + e\\cos(\\theta - \\theta_0)}$).`,
opt(e, p),
[
[opt(R.Q(D, Math.abs(E)), p), "Le quotient qui donne $e$ est inversé : par quel nombre divises-tu pour obtenir $1$ au dénominateur ?"],
[opt(e, R.Q(N)), `Le numérateur aussi doit être divisé par $${D}$ quand tu fais apparaître $1$ au dénominateur.`],
[opt(R.Q(Math.abs(E)), R.Q(N)), `Le dénominateur doit commencer par $1$, et non par $${D}$, avant de lire $e$ et $p$.`],
[opt(p, e), "Les deux valeurs sont échangées : laquelle multiplie $\\cos\\theta$ ?"]
],
'Divise le numérateur et le dénominateur par le terme constant du dénominateur.',
`On obtient $r = \\dfrac{p}{1 ${E < 0 ? '-' : '+'} e\\cos\\theta}$ ; un signe $-$ correspond à $\\theta_0 = \\pi$ (et $e > 0$).`,
`En divisant par $${D}$ : $r = \\dfrac{${R.s(p)}}{1 ${E < 0 ? '-' : '+'} ${this.coefStr(R.s(e), '\\cos\\theta')}}$ ${E < 0 ? '$= \\dfrac{p}{1 + e\\cos(\\theta - \\pi)}$ ' : ''}donc $e = ${R.s(e)}$ et $p = ${R.s(p)}$. Comme $e ${e[0] < e[1] ? '< 1' : e[0] === e[1] ? '= 1' : '> 1'}$, la conique est ${nat(e)}.`
), this._L1tup([e, p]), 'Saisir (e ; p), par exemple (1/2;3).');
}
const e = this.randChoice([R.Q(1, 2), R.Q(1, 3), R.Q(2, 3), R.Q(1), R.Q(2), R.Q(3, 2), R.Q(3), R.Q(3, 4)]);
const d = this.randInt(1, 9);
const p = R.mul(e, R.Q(d));
const eq = (pp, ee, sg) => `$r = \\dfrac{${R.s(pp)}}{1 ${sg} ${this.coefStr(R.s(ee), '\\cos\\theta')}}$`;
return this._L1x(this.makeMcq(
'L1-GEO', 4, "Équation polaire d'une conique",
'Écrire l\'équation polaire d\'une conique connaissant son excentricité',
`Dans un repère orthonormé d'origine $O$, on considère la conique de foyer $O$, de directrice $\\mathcal{D} : x = ${d}$ et d'excentricité $e = ${R.s(e)}$. Déterminer son équation polaire.`,
eq(p, e, '+'),
[
[eq(p, e, '-'), `Ce signe correspond à la directrice $x = -${d}$. Écris la distance de $M$ à $\\mathcal{D}$ quand $M$ est du même côté que le foyer.`],
[eq(R.Q(d), e, '+'), `Le numérateur n'est pas la distance $${d}$ du foyer à la directrice : l'excentricité y intervient aussi.`],
[eq(R.mul(R.Q(d), R.Q(e[1], e[0])), e, '+'), "Tu as divisé par $e$ au lieu de multiplier. Repars de $OM = e \\times d(M, \\mathcal{D})$."],
[eq(e, R.Q(d), '+'), `Les rôles de $e$ et de $${d}$ sont échangés : quel nombre multiplie $\\cos\\theta$ ?`]
],
'Pour $M(r\\cos\\theta ; r\\sin\\theta)$, écris $OM = e \\times d(M, \\mathcal{D})$.',
`Ici $d(M, \\mathcal{D}) = ${d} - r\\cos\\theta$ (on se place du côté de $\\mathcal{D}$ où se trouve le foyer) ; isole $r$.`,
`$r = e(${d} - r\\cos\\theta) \\iff r(1 + e\\cos\\theta) = ${d === 1 ? '' : d}e$, d'où $r = \\dfrac{p}{1 + e\\cos\\theta}$ avec $p = ${d === 1 ? 'e' : `${d}e`} = ${R.s(p)}$. Comme $e ${e[0] < e[1] ? '< 1' : e[0] === e[1] ? '= 1' : '> 1'}$, c'est ${nat(e)}.`
), this._L1in(p), 'L\'équation s\'écrit r = p / (1 + e cos θ) : saisir le paramètre p (fraction irréductible), par exemple 3/2.');
},
_L1GEO_psa(tier) {
return { 1: { p: 0.34, f: [this._PSA_geoOrth] }, 4: { p: 0.34, f: [this._PSA_geoConique] } }[tier] || null;
},
_PSA_geoOrth() {
const a = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]), c = this.randNonZero(-5, 5), t = this.randNonZero(-3, 3), d = this.randNonZero(-5, 5);
const b = -a * t, m = c * t - d, k = a * d + b * c;
return this.makeExact('L1-GEO', 1, 'Orthogonalité de deux vecteurs', 'Traduire l\'orthogonalité par le produit scalaire',
`Dans un repère orthonormé, on considère $\\vec{u}\\,(${a} ; ${b})$ et $\\vec{v}\\,(m ${this.formatSign(d)} ; ${c})$, où $m$ est un réel.\n**Pour quelle valeur de $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils orthogonaux ?**`,
String(m),
'Dans un repère orthonormé, $\\vec{u}\\,(x ; y)$ et $\\vec{v}\\,(x\' ; y\')$ sont orthogonaux si et seulement si $xx\' + yy\' = 0$.',
`$\\vec{u} \\cdot \\vec{v} = ${a}(m ${this.formatSign(d)}) ${this.formatSign(b * c)}$, qui doit être nul.`,
`$\\vec{u} \\cdot \\vec{v} = ${this.coefStr(a, 'm')}${k === 0 ? '' : ` ${this.formatSign(k)}`} = 0$ donne $m = ${m}$.`,
{ instruction: 'Saisir la valeur de m (nombre entier).' });
},
_PSA_geoConique() {
const A = this.randInt(1, 3);
let C;
do { C = this.randChoice([-3, -2, -1, 1, 2, 3]); } while (C === A);
const h = this.randNonZero(-4, 4), k = this.randNonZero(-4, 4);
const Rv = C > 0 ? this.randInt(1, 12) : this.randNonZero(-9, 9);
const F = A * h * h + C * k * k - Rv;
const cA = A === 1 ? '' : String(A);
const cC = `${C < 0 ? '-' : '+'} ${Math.abs(C) === 1 ? '' : Math.abs(C)}`;
return this.makeExact('L1-GEO', 4, 'Centre d\'une conique', 'Réduire l\'équation d\'une conique',
`Dans un repère orthonormé, on considère la conique $\\mathcal{C}$ d'équation $${this.poly([[A, 'x^2'], [C, 'y^2'], [-2 * A * h, 'x'], [-2 * C * k, 'y'], [F, '']])} = 0$.\n**Déterminer les coordonnées $(h ; k)$ de son centre.**`,
`(${h};${k})`,
'Regroupe les termes en $x$ et en $y$, puis complète les carrés séparément pour écrire l\'équation sous la forme $A(x - h)^2 + C(y - k)^2 = R$.',
`Regroupe : $${cA}(x^2 ${this.formatSign(-2 * h)}x) ${cC}(y^2 ${this.formatSign(-2 * k)}y)${F === 0 ? '' : ` ${this.formatSign(F)}`} = 0$.`,
`En complétant les carrés : $${cA}(x ${this.formatSign(-h)})^2 ${cC}(y ${this.formatSign(-k)})^2 = ${Rv}$. C'est une ${C > 0 ? 'ellipse' : 'hyperbole'} de centre $(${h} ; ${k})$.`,
{ instruction: 'Saisir les coordonnées (h;k), par exemple (2;-1).' });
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
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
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
const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;
const cxL = (a, b) => lin([[a, ''], [b, 'i']]);
const vec = (v) => `(${v.join(', ')})`;
const vsEV1 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const vaEV1 = (n, a, b) => Array.from({ length: n }, () => rnd(a, b));
const scGEO = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const ptGEO = (v) => `(${v.join(' ; ')})`;
const versGEO = (A, B) => B.map((x, i) => x - A[i]);
const melGEO = (...L) => { const p = G.shuffle([0, 1, 2]), s = [0, 1, 2].map(() => pick([1, -1])); return L.map((v) => p.map((i, j) => s[j] * v[i])); };
const sgGEO = (n) => String(n).replace('-', '−');
const NORMGEO = [[[1, 2, 2], 3], [[2, 3, 6], 7], [[1, 4, 8], 9], [[4, 4, 7], 9], [[2, 6, 9], 11]];
const planGEO = (n, d) => `${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = ${d}`;
const angGEO = () => {
let [u, v, t] = pick([[[1, 1, 0], [0, 1, 1], 60], [[1, 1, 0], [0, -1, 1], 120], [[1, 0, 0], [1, 1, 0], 45], [[1, 0, 0], [-1, 1, 0], 135], [[1, 1, 0], [2, 1, 1], 30], [[1, 1, 0], [-2, -1, 1], 150], [[1, 2, 1], [2, 1, -1], 60], [[1, 2, 1], [-1, 1, 2], 60], [[2, 1, 2], [0, 1, 1], 45], [[1, 1, 1], [1, 1, -2], 90], [[1, 2, 2], [2, 1, -2], 90]]);
[u, v] = melGEO(u, v); const a = rnd(1, 3), b = rnd(1, 2); u = u.map((x) => a * x); v = v.map((x) => b * x); if (rnd(0, 1)) [u, v] = [v, u];
const s = scGEO(u, v), U = scGEO(u, u), W = scGEO(v, v), cos = { 30: r`\frac{\sqrt{3}}{2}`, 45: r`\frac{\sqrt{2}}{2}`, 60: r`\frac{1}{2}`, 90: '0', 120: r`-\frac{1}{2}`, 135: r`-\frac{\sqrt{2}}{2}`, 150: r`-\frac{\sqrt{3}}{2}` }[t];
return exo({
title: 'Angle de deux vecteurs de l\'espace', skill: 'Calculer un angle avec le produit scalaire', statement: r`Dans l'espace muni d'un repère orthonormé, on donne $\vec{u} = ${vec(u)}$ et $\vec{v} = ${vec(v)}$.

**Quelle est la mesure, en degrés, de l'angle entre $\vec{u}$ et $\vec{v}$ ?** (entre $0$ et $180$)`,
answer: String(t), placeholder: 'Un nombre de degrés', hint1: r`Calcule le produit scalaire et les deux normes.`, hint2: r`$\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|}$, puis reconnais une valeur remarquable.`,
solution: r`$\vec{u} \cdot \vec{v} = ${s}$, $\|\vec{u}\|^2 = ${U}$ et $\|\vec{v}\|^2 = ${W}$.

Donc $\cos\theta = \dfrac{${s}}{\sqrt{${U} \times ${W}}} = ${cos}$ et l'angle mesure $${t}^\circ$. ${s < 0 ? 'Le produit scalaire est négatif : l\'angle est obtus.' : s ? 'Le produit scalaire est positif : l\'angle est aigu.' : 'Le produit scalaire est nul : les vecteurs sont orthogonaux.'}`
});
};
const aireGEO = () => {
const A = vaEV1(2, -3, 4), B = vaEV1(2, -3, 4), C = vaEV1(2, -3, 4), u = versGEO(A, B), v = versGEO(A, C), d = u[0] * v[1] - u[1] * v[0], pts = [A, B, C], pr = [0, 1].map((k) => [Math.min(-1, ...pts.map((p) => p[k])), Math.max(1, ...pts.map((p) => p[k]))]);
if (Math.abs(d) < 7 || u.some((x) => !x) || v.some((x) => !x) || B[0] === C[0] || B[1] === C[1]) return aireGEO();
const g = [0, 1].map((k) => pts.reduce((s, p) => s + p[k], 0) / 3);
const fig = repere({
x: pr[0], y: pr[1], ux: 36, uy: 36, titre: `Triangle ABC dans un repère orthonormé, avec A(${A.map(sgGEO).join(' ; ')}), B(${B.map(sgGEO).join(' ; ')}) et C(${C.map(sgGEO).join(' ; ')}).`,
corps: (X, Y) => `<polygon points="${pts.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="${BLEU}" fill-opacity="0.14" stroke="${BLEU}" stroke-width="2.2"/>` + pts.map((p, i) => { const dx = p[0] - g[0], dy = p[1] - g[1], L = Math.hypot(dx, dy) || 1; return point(X, Y, ...p, ROUGE) + `<text x="${(X(p[0]) + 15 * dx / L).toFixed(1)}" y="${(Y(p[1]) - 15 * dy / L + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${NOIR}">${'ABC'[i]}</text>`; }).join('')
});
return exo({
title: 'Aire d\'un triangle par un déterminant', skill: 'Calculer une aire avec un déterminant', statement: `Le repère est orthonormé, d'unité $1$.\n\n${fig}\n\n**Quelle est l'aire du triangle $ABC$ ?**`,
answer: d % 2 ? `${Math.abs(d)}/2` : String(Math.abs(d) / 2), placeholder: 'Ex. : 15/2 ou 7,5', hint1: r`Lis les coordonnées des trois points, puis celles de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`, hint2: r`L'aire du triangle est $\frac{1}{2}\left|\det(\overrightarrow{AB}, \overrightarrow{AC})\right|$.`,
solution: r`On lit $A${ptGEO(A)}$, $B${ptGEO(B)}$ et $C${ptGEO(C)}$. Donc $\overrightarrow{AB} = ${vec(u)}$ et $\overrightarrow{AC} = ${vec(v)}$.

$\det(\overrightarrow{AB}, \overrightarrow{AC}) = ${par(u[0])} \times ${par(v[1])} - ${par(u[1])} \times ${par(v[0])} = ${d}$.

L'aire est $\frac{1}{2} \times ${Math.abs(d)} = ${fr(Math.abs(d), 2)}$. La valeur absolue est nécessaire : le signe dépend seulement du sens de parcours.`
});
};
const pvGEO = () => {
const u = vaEV1(3, -3, 4), v = vaEV1(3, -3, 4), w = vsEV1(u, v); if (w.filter(Boolean).length < 3 || u.concat(v).filter((x) => !x).length > 1) return pvGEO();
return exo({
title: 'Coordonnées d\'un produit vectoriel', skill: 'Calculer un produit vectoriel', statement: r`Dans l'espace muni d'une base orthonormée directe, on donne $\vec{u} = ${vec(u)}$ et $\vec{v} = ${vec(v)}$. Le produit vectoriel s'écrit $\vec{u} \wedge \vec{v} = (${w[0]}, b, c)$.

**Donner le couple $(b, c)$.**

*Écrire $(b ; c)$.*`,
answer: `(${w[1]} ; ${w[2]})`, placeholder: '(b ; c)', hint1: r`Chaque coordonnée est un déterminant $2 \times 2$. Attention à l'ordre pour la deuxième.`, hint2: r`$(x, y, z) \wedge (x', y', z') = (yz' - zy',\ zx' - xz',\ xy' - yx')$.`,
solution: r`• $b = zx' - xz' = ${par(u[2])} \times ${par(v[0])} - ${par(u[0])} \times ${par(v[2])} = ${w[1]}$.
• $c = xy' - yx' = ${par(u[0])} \times ${par(v[1])} - ${par(u[1])} \times ${par(v[0])} = ${w[2]}$.

**Contrôle.** Le vecteur $${vec(w)}$ doit être orthogonal à $\vec{u}$ : $${w.map((x, i) => `${par(x)} \\times ${par(u[i])}`).filter((_, i) => u[i]).join(' + ')} = 0$.`
});
};
const plan3GEO = () => {
const A = vaEV1(3, -2, 3), B = vaEV1(3, -2, 4), C = vaEV1(3, -2, 4), u = versGEO(A, B), v = versGEO(A, C); let n = vsEV1(u, v); if (n.some((x) => !x)) return plan3GEO();
const g = pgcd(pgcd(n[0], n[1]), n[2]) * Math.sign(n[2]), n0 = n; n = n.map((x) => x / g); const d = scGEO(n, A); if (Math.max(...n.map(Math.abs)) > 9) return plan3GEO();
return exo({
title: 'Plan passant par trois points', skill: 'Trouver une équation d\'un plan avec un produit vectoriel', statement: r`Dans un repère orthonormé de l'espace, on donne $A${ptGEO(A)}$, $B${ptGEO(B)}$ et $C${ptGEO(C)}$. Le plan $(ABC)$ a une équation de la forme $ax + by + ${n[2] === 1 ? '' : n[2]}z = d$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${n[0]} ; ${n[1]})`, placeholder: '(a ; b)', hint1: r`Un vecteur normal au plan est orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AC}$.`, hint2: r`Calcule $\overrightarrow{AB} \wedge \overrightarrow{AC}$, puis multiplie ce vecteur par un nombre pour que sa troisième coordonnée soit $${n[2]}$.`,
solution: r`$\overrightarrow{AB} = ${vec(u)}$ et $\overrightarrow{AC} = ${vec(v)}$, donc $\overrightarrow{AB} \wedge \overrightarrow{AC} = ${vec(n0)}$.

${g === 1 ? 'Ce vecteur est normal au plan' : r`On divise par $${g}$ : le vecteur $${vec(n)}$ est normal au plan`}. L'équation est donc $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = d$, et le point $A$ donne $d = ${d}$.

**Contrôle.** $B$ et $C$ vérifient aussi $${planGEO(n, d)}$. Le couple est $(${n[0]} ; ${n[1]})$.`
});
};
const distpGEO = () => {
const [n0, N] = pick(NORMGEO), [n] = melGEO(n0), M = vaEV1(3, -3, 4), d = rnd(-9, 9), s = scGEO(n, M) - d; if (!s || Math.abs(s) > 60) return distpGEO();
return exo({
title: 'Distance d\'un point à un plan', skill: 'Calculer une distance dans l\'espace', statement: r`Dans un repère orthonormé de l'espace, on donne le plan $P$ d'équation $${planGEO(n, d)}$ et le point $M${ptGEO(M)}$.

**Quelle est la distance du point $M$ au plan $P$ ?**

*Donner un entier ou une fraction.*`,
answer: ft(Math.abs(s), N), placeholder: 'Ex. : 7/3', hint1: r`Commence par écrire l'équation sous la forme $ax + by + cz + e = 0$ et par calculer la norme du vecteur normal.`, hint2: r`La distance est $\dfrac{|ax_M + by_M + cz_M + e|}{\sqrt{a^2 + b^2 + c^2}}$.`,
solution: r`Le vecteur normal $${vec(n)}$ a pour norme $\sqrt{${n.map((x) => x * x).join(' + ')}} = ${N}$.

On remplace $x$, $y$ et $z$ par les coordonnées de $M$ : $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z'], [-d, '']])}$ vaut $${s}$.

La distance est $\dfrac{|${s}|}{${N}} = ${fr(Math.abs(s), N)}$.`
});
};
const tanGEO = () => {
const O = [rnd(-2, 2), rnd(-2, 2)], [dx, dy] = pick([[1, 1], [2, 1], [1, -1], [2, -1], [-1, 1], [-2, 1], [-1, -1], [-2, -1], [2, 2], [-2, 2], [2, -2], [3, 1], [3, -1]]), A = [O[0] + dx, O[1] + dy], m = -dx / dy + 0, p = A[1] - m * A[0], R = Math.hypot(dx, dy), b = [0, 1].map((k) => [Math.min(-1, Math.floor(O[k] - R - 0.3)), Math.max(1, Math.ceil(O[k] + R + 0.3))]);
const fig = repere({
x: b[0], y: b[1], ux: 34, uy: 34, titre: `Cercle de centre I(${O.map(sgGEO).join(' ; ')}) qui passe par le point A(${A.map(sgGEO).join(' ; ')}), avec la tangente au cercle au point A.`,
corps: (X, Y) => { const S = [], f = (x) => m * x + p; for (const x of b[0]) if (f(x) >= b[1][0] && f(x) <= b[1][1]) S.push([x, f(x)]); for (const y of b[1]) { const x = (y - p) / m; if (x > b[0][0] && x < b[0][1]) S.push([x, y]); } return `<circle cx="${X(O[0])}" cy="${Y(O[1])}" r="${(R * 34).toFixed(1)}" fill="none" stroke="${BLEU}" stroke-width="2.2"/><line x1="${X(S[0][0])}" y1="${Y(S[0][1])}" x2="${X(S[1][0])}" y2="${Y(S[1][1])}" stroke="${VERT}" stroke-width="2.2"/><line x1="${X(O[0])}" y1="${Y(O[1])}" x2="${X(A[0])}" y2="${Y(A[1])}" stroke="${GRIS}" stroke-dasharray="4 3"/>` + point(X, Y, ...O, NOIR) + point(X, Y, ...A, ROUGE) + `<text x="${X(O[0]) - 13}" y="${Y(O[1]) - 6}" font-size="15" font-weight="700" fill="${NOIR}">I</text><text x="${X(A[0]) + (dx > 0 ? 9 : -20)}" y="${Y(A[1]) + (dy > 0 ? -9 : 19)}" font-size="15" font-weight="700" fill="${ROUGE}">A</text>`; }
});
return exo({
title: 'Tangente à un cercle en un point', skill: 'Trouver l\'équation d\'une tangente à un cercle', statement: `Le cercle de centre $I$ passe par $A$. Les coordonnées de $I$ et de $A$ sont entières, dans un repère orthonormé.\n\n${fig}\n\n**La tangente au cercle en $A$ (en vert) a pour équation $y = mx + p$. Donner le couple $(m, p)$.**\n\n*Écrire $(m ; p)$.*`,
answer: `(${m} ; ${p})`, placeholder: '(m ; p)', hint1: r`La tangente en $A$ est perpendiculaire au rayon $[IA]$.`, hint2: r`$M(x ; y)$ est sur la tangente si et seulement si $\overrightarrow{IA} \cdot \overrightarrow{AM} = 0$.`,
solution: r`On lit $I${ptGEO(O)}$ et $A${ptGEO(A)}$, donc $\overrightarrow{IA} = ${vec([dx, dy])}$ est un vecteur normal à la tangente.

$M(x ; y)$ est sur la tangente si et seulement si $\overrightarrow{IA} \cdot \overrightarrow{AM} = 0$, c'est-à-dire $${lin([[dx, 'x'], [dy, 'y']])} = ${dx * A[0] + dy * A[1]}$.

Donc $y = ${lin([[m, 'x'], [p, '']])}$ : $m = ${m}$ et $p = ${p}$. **Contrôle.** Le produit de $m$ par la pente du rayon, $${fr(dy, dx)}$, vaut $-1$.`
});
};
const simGEO = () => {
const [a, txt, R, t] = pick([[[0, 2], '2i', 2, 90], [[0, 3], '3i', 3, 90], [[0, -2], '-2i', 2, -90], [[0, -3], '-3i', 3, -90], [[-2, 0], '-2', 2, 180], [[-3, 0], '-3', 3, 180], [[0, 1], 'i', 1, 90], [[0, -1], '-i', 1, -90], [[1, r`\sqrt{3}`], r`(1 + i\sqrt{3})`, 2, 60], [[1, -1], r`(1 - i\sqrt{3})`, 2, -60], [[-1, 1], r`(-1 + i\sqrt{3})`, 2, 120], [[-1, -1], r`(-1 - i\sqrt{3})`, 2, -120], [[1, 1], r`(\sqrt{3} + i)`, 2, 30], [[1, 1], r`(\sqrt{3} - i)`, 2, -30], [[2, 1], r`(2\sqrt{3} + 2i)`, 4, 30], [[2, 1], r`(2 + 2i\sqrt{3})`, 4, 60]]), b = [rnd(-5, 5, [0]), rnd(-5, 5, [0])];
return exo({
title: 'Rapport et angle d\'une similitude directe', skill: 'Reconnaître une similitude à son écriture complexe', statement: r`Dans le plan complexe, $s$ est la transformation qui associe au point d'affixe $z$ le point d'affixe $z' = ${txt}z ${cxL(...b).startsWith('-') ? '-' : '+'} ${cxL(...b).replace(/^-/, '')}$.

**Donner le rapport de $s$ et la mesure de son angle, en degrés, dans $]-180 ; 180]$.**

*Écrire $(k ; \theta)$, par exemple $(2 ; -45)$.*`,
answer: `(${R} ; ${t})`, placeholder: '(rapport ; angle)', hint1: r`Regarde seulement le coefficient de $z$ : l'autre terme ne change ni le rapport, ni l'angle.`, hint2: r`Le rapport est le module de ce coefficient, l'angle est son argument.`,
solution: r`$s$ est de la forme $z' = az + b$ avec $a = ${txt.replace(/^\((.*)\)$/, '$1')}$.

• Le rapport est $|a| = ${R}$.
• L'angle est un argument de $a$ : $a = ${R === 1 ? '' : R}\left(\cos ${t}^\circ + i\sin ${t < 0 ? `(${t}^\\circ)` : `${t}^\\circ`}\right)$, donc $\theta = ${t}^\circ$.

${R === 1 ? '$s$ est une rotation, car son rapport est $1$.' : r`Les distances sont multipliées par $${R}$ et les aires par $${R * R}$.`}`.replace(/\\cos (-\d+)\^\\circ/, r`\cos ($1^\circ)`)
});
};
const centreGEO = () => {
const a = pick([[0, 1], [0, -1], [1, 1], [1, -1], [0, 2], [2, 1], [2, -1], [-1, 1], [1, 2], [-1, -1]]), w = [rnd(-4, 4), rnd(-4, 4)], q = [1 - a[0], -a[1]], b = [q[0] * w[0] - q[1] * w[1], q[0] * w[1] + q[1] * w[0]]; if (!w[0] && !w[1]) return centreGEO();
const t = cxL(...b), A = cxL(...a), Q = cxL(...q);
return exo({
title: 'Centre d\'une similitude directe', skill: 'Trouver le point fixe d\'une transformation complexe', statement: r`Dans le plan complexe, $s$ est la similitude $z \mapsto z' = ${a[0] ? `(${A})` : A}z ${t.startsWith('-') ? '-' : '+'} ${t.replace(/^-/, '')}$.

**Donner les coordonnées de son centre $\Omega$.**

*Écrire $(x ; y)$.*`,
answer: `(${w[0]} ; ${w[1]})`, placeholder: '(x ; y)', hint1: r`Le centre est le seul point invariant.`, hint2: r`Résous $\omega = a\omega + b$, c'est-à-dire $\omega = \dfrac{b}{1 - a}$. Multiplie en haut et en bas par le conjugué.`,
solution: r`L'affixe $\omega$ du centre vérifie $\omega = ${a[0] ? `(${A})` : A}\omega ${t.startsWith('-') ? '-' : '+'} ${t.replace(/^-/, '')}$, donc $(${Q})\omega = ${t}$.

$\omega = \dfrac{${t}}{${Q}} = \dfrac{(${t})(${cxL(q[0], -q[1])})}{${q[0] ** 2 + q[1] ** 2}} = ${cxL(...w)}$.

Le centre est $\Omega${ptGEO(w)}$, et la similitude s'écrit $z' - \omega = ${a[0] ? `(${A})` : A}(z - \omega)$.`
});
};
const apolGEO = () => {
const k = pick([2, 2, 3]), A = [rnd(-4, 4), rnd(-4, 4)], d = k === 2 ? [3 * rnd(-2, 2), 3 * rnd(-2, 2)] : pick([[8, 0], [0, 8], [-8, 0], [0, -8], [8, 8], [-8, 8]]), B = [A[0] + d[0], A[1] + d[1]], c = k * k - 1, C = B.map((x, i) => x + d[i] / c); if (!d[0] && !d[1]) return apolGEO();
const eq = (P) => ['x', 'y'].map((v, i) => (P[i] ? `(${lin([[1, v], [-P[i], '']])})^2` : `${v}^2`)).join(' + ');
return exo({
title: 'Points dont le rapport des distances est fixé', skill: 'Reconnaître un ensemble de points', statement: r`Dans un repère orthonormé du plan, on donne $A${ptGEO(A)}$ et $B${ptGEO(B)}$. L'ensemble des points $M$ tels que $MA = ${k}MB$ est un cercle.

**Donner les coordonnées de son centre.**

*Écrire $(x ; y)$.*`,
answer: `(${C.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Les distances sont positives : élève l'égalité au carré.`, hint2: r`$MA^2 = ${k * k}MB^2$. Écris cette égalité avec $x$ et $y$, puis mets sous la forme $(x - a)^2 + (y - b)^2 = R^2$.`,
solution: r`$MA = ${k}MB$ équivaut à $MA^2 = ${k * k}MB^2$, soit $${eq(A)} = ${k * k}\left[${eq(B)}\right]$.

On développe et on regroupe. Les termes en $x^2$ et $y^2$ ont pour coefficient $${c}$, et après division par $${c}$ on lit le centre $${ptGEO(C)}$.

**Autre méthode.** $MA^2 - ${k * k}MB^2 = 0$ : le centre est le barycentre de $(A, 1)$ et $(B, -${k * k})$, c'est-à-dire $\dfrac{${k * k}B - A}{${c}}$. On retrouve $${ptGEO(C)}$.`
});
};
const cordeGEO = () => {
const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [9, 12, 15]]), n = pick([[3, 4], [4, 3], [3, -4], [4, -3]]), O = [rnd(-3, 3), rnd(-3, 3)], c = scGEO(n, O) + 5 * a * pick([1, -1]); if (Math.abs(c) > 60 || !c) return cordeGEO();
return exo({
title: 'Longueur d\'une corde', skill: 'Étudier l\'intersection d\'une droite et d\'un cercle', statement: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour centre $I${ptGEO(O)}$ et pour rayon $${h}$. La droite $D$ d'équation $${lin([[n[0], 'x'], [n[1], 'y']])} = ${c}$ coupe $\mathcal{C}$ en deux points $E$ et $F$.

**Quelle est la longueur $EF$ ?**`,
answer: String(2 * b), placeholder: 'Un entier', hint1: r`Il est inutile de calculer les coordonnées de $E$ et $F$. Commence par la distance de $I$ à $D$.`, hint2: r`Le projeté orthogonal $H$ de $I$ sur $D$ est le milieu de $[EF]$. Utilise le théorème de Pythagore dans le triangle $IHE$.`,
solution: r`La distance de $I$ à $D$ est $IH = \dfrac{|${lin([[n[0] * O[0], ''], [n[1] * O[1], ''], [-c, '']])}|}{\sqrt{${n[0] ** 2} + ${n[1] ** 2}}} = \dfrac{${5 * a}}{5} = ${a}$.

Elle est inférieure au rayon $${h}$ : la droite coupe bien le cercle.

Le triangle $IHE$ est rectangle en $H$ : $HE = \sqrt{${h}^2 - ${a}^2} = \sqrt{${b * b}} = ${b}$. Comme $H$ est le milieu de $[EF]$, $EF = 2 \times ${b} = ${2 * b}$.`
});
};
const GEO_BANQUE = [
[r`Dans l'espace, si $\vec{u} \wedge \vec{v} = \vec{0}$, alors $\vec{u}$ et $\vec{v}$ sont colinéaires.`, true, r`$\|\vec{u} \wedge \vec{v}\| = \|\vec{u}\|\|\vec{v}\|\sin\theta$ : l'un des vecteurs est nul ou $\sin\theta = 0$.`], [r`$|\vec{u} \cdot \vec{v}| \le \|\vec{u}\|\,\|\vec{v}\|$`, true, r`C'est l'inégalité de Cauchy-Schwarz.`], [r`Si $\|\vec{u} + \vec{v}\| = \|\vec{u} - \vec{v}\|$, alors $\vec{u}$ et $\vec{v}$ sont orthogonaux.`, true, r`La différence des carrés est $4\,\vec{u} \cdot \vec{v}$.`], [r`$(\vec{u} \wedge \vec{v}) \cdot \vec{u} = 0$`, true, r`Le produit vectoriel est orthogonal à chacun des deux vecteurs.`], [r`Dans le plan, si une droite est à une distance du centre d'un cercle égale au rayon, elle est tangente au cercle.`, true, r`Le projeté du centre est alors le seul point commun.`], [r`La transformation $z \mapsto iz + 1$ est une rotation.`, true, r`$|i| = 1$ et $i \neq 1$ : c'est une rotation d'angle $\frac{\pi}{2}$.`],
[r`$\vec{u} \wedge \vec{v} = \vec{v} \wedge \vec{u}$ pour tous vecteurs de l'espace.`, false, r`$\vec{v} \wedge \vec{u} = -\vec{u} \wedge \vec{v}$.`], [r`Si $\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w}$ avec $\vec{u} \neq \vec{0}$, alors $\vec{v} = \vec{w}$.`, false, r`On sait seulement que $\vec{u}$ est orthogonal à $\vec{v} - \vec{w}$.`], [r`Dans l'espace, l'équation $x + y = 1$ est celle d'une droite.`, false, r`C'est un plan, de vecteur normal $(1, 1, 0)$. Une droite demande deux équations.`], [r`L'équation $x^2 + y^2 - 2x + 4y + 9 = 0$ est celle d'un cercle.`, false, r`Elle s'écrit $(x - 1)^2 + (y + 2)^2 = -4$ : l'ensemble est vide.`],
[r`Dans l'espace, deux droites qui ne se coupent pas sont parallèles.`, false, r`Elles peuvent être non coplanaires.`], [r`La transformation $z \mapsto 2z + 1$ est une translation.`, false, r`Le coefficient de $z$ est $2$ : c'est une homothétie de rapport $2$. Une translation s'écrit $z \mapsto z + b$.`]
];
const jugerGEO = () => juger({ titre: 'Géométrie du plan et de l\'espace : juger des affirmations', competence: 'Connaître les propriétés des produits, des droites et des cercles', sujet: r`Les repères sont orthonormés (et directs dans l'espace). Une proposition est juste si elle est toujours vraie.`, indice: r`Teste avec les vecteurs de la base et des cas très simples.`, indice2: r`Pour une équation de cercle, mets sous forme canonique. Pour une transformation $z \mapsto az + b$, regarde $a$.` }, GEO_BANQUE);
const erreurGEO = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : géométrie analytique', competence: 'Repérer une erreur dans un calcul de géométrie' }, pick([
() => {
const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 6), S = a * a + b * b + c;
return {
intro: r`On cherche le centre et le rayon du cercle d'équation $x^2 + y^2 - ${2 * a}x + ${2 * b}y - ${c} = 0$.`, lignes: [r`$x^2 - ${2 * a}x = (x - ${a})^2 - ${a * a}$ et $y^2 + ${2 * b}y = (y + ${b})^2 - ${b * b}$.`, r`L'équation devient $(x - ${a})^2 + (y + ${b})^2 = ${S}$.`, r`Le centre est donc $(${a} ; ${b})$ et le rayon est $\sqrt{${S}}$.`], fausse: 3,
indice: r`Contrôle les formes canoniques en développant.`, indice2: r`Compare avec la forme $(x - x_0)^2 + (y - y_0)^2 = R^2$.`, pourquoi: r`$(y + ${b})^2 = (y - (-${b}))^2$ : l'ordonnée du centre est $-${b}$.`, correction: r`Le centre est $(${a} ; -${b})$ et le rayon est $\sqrt{${S}}$.`
};
},
() => {
const p = rnd(1, 3), q = rnd(1, 3), t = p + 2 * q + 6;
return {
intro: r`On cherche la distance du point $M(${p} ; ${q} ; 3)$ au plan $P$ d'équation $x + 2y + 2z = 0$.`, lignes: [r`Le vecteur $\vec{n} = (1, 2, 2)$ est normal à $P$.`, r`$\|\vec{n}\| = 1 + 4 + 4 = 9$.`, r`La distance est $\dfrac{|${p} + ${2 * q} + 6|}{\|\vec{n}\|} = ${fr(t, 9)}$.`], fausse: 2,
indice: r`Vérifie la formule de la norme.`, indice2: r`La norme est la racine carrée de la somme des carrés.`, pourquoi: r`On a calculé $\|\vec{n}\|^2$. La norme est $\sqrt{9} = 3$.`, correction: r`La distance est $\dfrac{${t}}{3}${t % 3 ? '' : ` = ${t / 3}`}$.`
};
},
() => {
const a = rnd(1, 4), b = rnd(1, 4);
return {
intro: r`On cherche l'ensemble des points $M(x ; y)$ du plan tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$, avec $A(-${a} ; 0)$ et $B(${a} ; 0)$.`, lignes: [r`$\overrightarrow{MA} = (-${a} - x, -y)$ et $\overrightarrow{MB} = (${a} - x, -y)$.`, r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = (-${a} - x)(${a} - x) + y^2 = ${a * a} - x^2 + y^2$.`, r`L'ensemble cherché a donc pour équation $x^2 - y^2 = ${a * a}$.`], fausse: 2,
indice: r`Développe toi-même le produit $(-${a} - x)(${a} - x)$.`, indice2: r`$(-${a} - x)(${a} - x) = -(${a} + x)(${a} - x)$.`, pourquoi: r`$(-${a} - x)(${a} - x) = x^2 - ${a * a}$ : tous les signes ont été changés.`, correction: r`$\overrightarrow{MA} \cdot \overrightarrow{MB} = x^2 + y^2 - ${a * a}$ : l'ensemble est le cercle $x^2 + y^2 = ${a * a}$, de diamètre $[AB]$.`
};
},
() => {
const k = rnd(2, 5);
return {
intro: r`Dans l'espace, on étudie les droites $D$, passant par $A(0 ; 0 ; 0)$ et dirigée par $(1, 0, 0)$, et $D'$, passant par $B(0 ; 0 ; ${k})$ et dirigée par $(0, 1, 0)$.`, lignes: [r`Un point de $D$ s'écrit $(t ; 0 ; 0)$ et un point de $D'$ s'écrit $(0 ; s ; ${k})$.`, r`L'égalité demanderait $0 = ${k}$ pour la troisième coordonnée : les droites n'ont pas de point commun.`, r`Donc $D$ et $D'$ sont parallèles.`], fausse: 3,
indice: r`Compare les vecteurs directeurs.`, indice2: r`Dans l'espace, deux droites peuvent n'être ni sécantes, ni parallèles.`, pourquoi: r`$(1, 0, 0)$ et $(0, 1, 0)$ ne sont pas colinéaires : les droites ne sont pas parallèles.`, correction: r`$D$ et $D'$ sont non coplanaires (et orthogonales). Leur distance est $${k}$.`
};
}
])()));
const ordreGEO = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : inégalité de Cauchy-Schwarz', sujet: r`On veut démontrer que $|\vec{u} \cdot \vec{v}| \le \|\vec{u}\|\,\|\vec{v}\|$, avec $\vec{v} \neq \vec{0}$.`,
etapes: [r`On pose, pour $t \in \mathbb{R}$, $f(t) = \|\vec{u} + t\vec{v}\|^2$.`, r`On développe cette expression : $f(t) = \|\vec{v}\|^2t^2 + 2(\vec{u} \cdot \vec{v})t + \|\vec{u}\|^2$, un trinôme du second degré en $t$.`, r`Ce trinôme est le carré d'une norme : il est positif pour tout $t$. Son discriminant $\Delta$ est donc négatif ou nul.`, r`Or $\Delta = 4(\vec{u} \cdot \vec{v})^2 - 4\|\vec{u}\|^2\|\vec{v}\|^2$. On obtient $(\vec{u} \cdot \vec{v})^2 \le \|\vec{u}\|^2\|\vec{v}\|^2$.`, r`On prend la racine carrée des deux membres, qui sont positifs : c'est l'inégalité annoncée.`],
retenir: r`Un trinôme de signe constant a un discriminant négatif ou nul.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : distance d\'un point à une droite', sujet: r`La droite $D$ a pour équation $ax + by + c = 0$ et pour vecteur normal $\vec{n} = (a, b)$. Soit $M(x_0 ; y_0)$. On veut calculer la distance de $M$ à $D$.`,
etapes: [r`On note $H(x_H ; y_H)$ le projeté orthogonal de $M$ sur $D$ : la distance cherchée est $MH$.`, r`Le vecteur $\overrightarrow{HM}$ est alors orthogonal à $D$, donc colinéaire à $\vec{n}$. Ainsi $|\overrightarrow{HM} \cdot \vec{n}| = MH \times \|\vec{n}\|$.`, r`On calcule ce produit scalaire avec les coordonnées : $\overrightarrow{HM} \cdot \vec{n} = ax_0 + by_0 - (ax_H + by_H)$.`, r`Comme $H$ est sur $D$, $ax_H + by_H = -c$. Le produit scalaire vaut donc $ax_0 + by_0 + c$.`, r`On égale les deux expressions et on divise par $\|\vec{n}\|$ : $MH = \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.`],
retenir: r`On calcule un même produit scalaire de deux façons.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : cercle de diamètre donné', sujet: r`Soient $A$ et $B$ deux points distincts, et $I$ le milieu de $[AB]$. On veut démontrer que les points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ forment le cercle de diamètre $[AB]$.`,
etapes: [r`On fait apparaître $I$ dans chaque vecteur : $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$.`, r`Dans la seconde égalité, on remplace $\overrightarrow{IB}$ par $-\overrightarrow{IA}$, car $I$ est le milieu de $[AB]$.`, r`Le produit scalaire devient $(\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA})$, une identité remarquable.`, r`En la développant, on trouve $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - IA^2$.`, r`Ce nombre est nul si et seulement si $MI = IA$ : $M$ est sur le cercle de centre $I$ et de rayon $IA$.`],
retenir: r`Introduire le milieu simplifie presque toujours un calcul avec deux points.`
})
])();
const ddGEO = () => {
const [n0, N] = pick(NORMGEO.slice(0, 1).concat([[[1, 0, 0], 1], [[2, 1, 2], 3], [[0, 3, 4], 5]])), [n] = melGEO(n0), P = () => { for (;;) { const v = vaEV1(3, -3, 3); if (!scGEO(v, n) && v.some(Boolean)) return v; } }, u = P(), v = P(), c = vsEV1(u, v), A = vaEV1(3, -2, 3), B = vaEV1(3, -3, 5), w = versGEO(A, B), h = scGEO(w, n);
if (!c.some(Boolean) || !h || Math.max(...c.map(Math.abs)) > 15) return ddGEO();
const k = c.find(Boolean) / n[c.findIndex(Boolean)], L = Math.abs(k) * N, s = scGEO(w, c);
return exo({
title: 'Distance de deux droites de l\'espace', skill: 'Calculer la distance de deux droites non coplanaires', statement: r`Dans un repère orthonormé direct de l'espace, $D$ passe par $A${ptGEO(A)}$ et est dirigée par $\vec{u} = ${vec(u)}$. $D'$ passe par $B${ptGEO(B)}$ et est dirigée par $\vec{v} = ${vec(v)}$.

**Quelle est la distance entre les droites $D$ et $D'$ ?**

*Donner un entier ou une fraction.*`,
answer: ft(Math.abs(h), N), placeholder: 'Ex. : 7/3', hint1: r`Cherche un vecteur $\vec{n}$ orthogonal aux deux droites.`, hint2: r`Avec $\vec{n} = \vec{u} \wedge \vec{v}$, la distance est $\dfrac{|\overrightarrow{AB} \cdot \vec{n}|}{\|\vec{n}\|}$.`,
solution: r`$\vec{n} = \vec{u} \wedge \vec{v} = ${vec(c)}$ n'est pas nul : les droites ne sont pas parallèles. Sa norme est $\sqrt{${c.reduce((t, x) => t + x * x, 0)}} = ${L}$.

$\overrightarrow{AB} = ${vec(w)}$, donc $\overrightarrow{AB} \cdot \vec{n} = ${s}$.

La distance est $\dfrac{|${s}|}{${L}} = ${fr(Math.abs(h), N)}$. Elle n'est pas nulle : les droites sont non coplanaires.`
});
};
const sphGEO = () => {
const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), [n0, N] = pick(NORMGEO.slice(0, 2)), [n] = melGEO(n0), O = vaEV1(3, -3, 3), d = scGEO(n, O) + N * a * pick([1, -1]), eq = ['x', 'y', 'z'].map((v, i) => (O[i] ? `(${lin([[1, v], [-O[i], '']])})^2` : `${v}^2`)).join(' + ');
return exo({
title: 'Intersection d\'une sphère et d\'un plan', skill: 'Déterminer l\'intersection d\'une sphère et d\'un plan', statement: r`Dans un repère orthonormé de l'espace, la sphère $S$ a pour équation $${eq} = ${h * h}$ et le plan $P$ a pour équation $${planGEO(n, d)}$. Leur intersection est un cercle.

**Quel est le rayon de ce cercle ?**`,
answer: String(b), placeholder: 'Un entier', hint1: r`Lis le centre et le rayon de la sphère, puis calcule la distance du centre au plan.`, hint2: r`Si $\delta$ est cette distance, le rayon $\rho$ du cercle vérifie $\rho^2 + \delta^2 = R^2$.`,
solution: r`La sphère a pour centre $\Omega${ptGEO(O)}$ et pour rayon $R = ${h}$.

La distance de $\Omega$ au plan est $\delta = \dfrac{|${lin([...n.map((x, i) => [x * O[i], '']), [-d, '']])}|}{\sqrt{${n.map((x) => x * x).join(' + ')}}} = \dfrac{${N * a}}{${N}} = ${a}$. Elle est inférieure à $R$ : l'intersection est bien un cercle.

Son centre est le projeté de $\Omega$ sur $P$, et le théorème de Pythagore donne $\rho = \sqrt{${h}^2 - ${a}^2} = ${b}$.`
});
};
const projGEO = () => {
const n = pick([[1, 1, 1], [1, -1, 1], [1, 2, 1], [2, 1, 1], [1, 1, -1], [1, -2, 1], [2, -1, 1], [1, 2, 2], [2, 1, -2], [-1, 1, 2]]), H = vaEV1(3, -3, 4), t = rnd(-2, 3, [0]), M = H.map((x, i) => x + t * n[i]), d = scGEO(n, H), q = scGEO(n, n), sy = rnd(0, 1), Rz = sy ? H.map((x, i) => x - t * n[i]) : H;
return exo({
title: 'Projeté ou symétrique par rapport à un plan', skill: 'Construire un projeté orthogonal dans l\'espace', statement: r`Dans un repère orthonormé de l'espace, on donne le plan $P$ d'équation $${planGEO(n, d)}$ et le point $M${ptGEO(M)}$. On note ${sy ? r`$M'(a ; b ; c)$ le symétrique de $M$ par rapport à $P$` : r`$H(a ; b ; c)$ le projeté orthogonal de $M$ sur $P$`}.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${Rz[0]} ; ${Rz[1]})`, placeholder: '(a ; b)', hint1: r`La droite qui passe par $M$ et le point cherché est dirigée par un vecteur normal à $P$.`, hint2: r`Écris $H = M + t\,${vec(n)}$ et trouve $t$ pour que $H$ soit dans $P$.${sy ? ' Le point $H$ est le milieu de $[MM\']$.' : ''}`,
solution: r`Le projeté $H$ s'écrit $H = M + t\,${vec(n)}$.

On remplace dans l'équation de $P$ : $${scGEO(n, M)} + ${q}t = ${d}$, donc $t = ${-t}$ et $H${ptGEO(H)}$.

${sy ? r`$H$ est le milieu de $[MM']$, donc $M' = M ${-2 * t < 0 ? '-' : '+'} ${2 * Math.abs(t)}\,${vec(n)}$, c'est-à-dire $M'${ptGEO(Rz)}$.` : r`**Contrôle.** $H$ vérifie l'équation de $P$, et $\overrightarrow{MH} = ${vec(n.map((x) => -t * x))}$ est colinéaire au vecteur normal.`}`.replace(/\$0 \+ /, '$')
});
};
const ltanGEO = () => {
const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), O = [rnd(-4, 4), rnd(-4, 4)], v = pick(h === 13 ? [[5, 12], [12, 5], [13, 0]] : h === 10 ? [[6, 8], [8, 6], [10, 0]] : [[3, 4], [4, 3], [0, 5]]).map((x) => x * pick([1, -1])), M = [O[0] + v[0], O[1] + v[1]], c = O[0] ** 2 + O[1] ** 2 - a * a;
if (!O[0] || !O[1] || !c) return ltanGEO();
return exo({
title: 'Longueur d\'une tangente issue d\'un point', skill: 'Utiliser la perpendicularité du rayon et de la tangente', statement: r`Dans un repère orthonormé, le cercle $\mathcal{C}$ a pour équation $x^2 + y^2 ${pm(-2 * O[0])}x ${pm(-2 * O[1])}y ${pm(c)} = 0$. Du point $M${ptGEO(M)}$, extérieur au cercle, on mène une tangente, qui touche $\mathcal{C}$ en $T$.

**Quelle est la longueur $MT$ ?**`,
answer: String(b), placeholder: 'Un entier', hint1: r`Trouve d'abord le centre $I$ et le rayon du cercle.`, hint2: r`Le triangle $MTI$ est rectangle en $T$ : $MT^2 = MI^2 - R^2$.`,
solution: r`Forme canonique : $(x ${pm(-O[0])})^2 + (y ${pm(-O[1])})^2 = ${a * a}$. Le centre est $I${ptGEO(O)}$ et le rayon est $${a}$.

$MI^2 = ${v.filter(Boolean).map((x) => `${par(-x)}^2`).join(' + ')} = ${h * h}$.

La tangente est perpendiculaire au rayon $[IT]$, donc $MT = \sqrt{${h * h} - ${a * a}} = ${b}$.

**Remarque.** $MT^2 = ${b * b}$ est aussi la valeur du premier membre de l'équation quand on y remplace $x$ et $y$ par les coordonnées de $M$.`
});
};
const sommeGEO = () => {
const I = [rnd(-3, 4), rnd(-3, 4)], d = [rnd(-3, 3), rnd(-3, 3)], A = [I[0] - d[0], I[1] - d[1]], B = [I[0] + d[0], I[1] + d[1]], R = rnd(2, 7), D = d[0] ** 2 + d[1] ** 2, k = 2 * R * R + 2 * D; if (!D) return sommeGEO();
return exo({
title: 'Ensemble défini par une somme de carrés de distances', skill: 'Réduire une somme de carrés avec un barycentre', statement: r`Dans un repère orthonormé du plan, on donne $A${ptGEO(A)}$ et $B${ptGEO(B)}$. L'ensemble des points $M$ tels que $MA^2 + MB^2 = ${k}$ est un cercle.

**Quel est son rayon ?**`,
answer: String(R), placeholder: 'Un entier', hint1: r`Introduis le milieu $I$ de $[AB]$ dans les deux vecteurs.`, hint2: r`$MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$.`,
solution: r`Soit $I$ le milieu de $[AB]$. On écrit $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} - \overrightarrow{IA}$ : les doubles produits s'annulent, donc $MA^2 + MB^2 = 2MI^2 + 2IA^2 = 2MI^2 + \dfrac{AB^2}{2}$.

$AB^2 = ${4 * D}$, donc la condition s'écrit $2MI^2 = ${k} - ${2 * D} = ${2 * R * R}$, soit $MI^2 = ${R * R}$.

L'ensemble est le cercle de centre $I${ptGEO(I)}$ et de rayon $${R}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-GEO'(tier) {
return tire(tier, {
1: [angGEO, aireGEO, pvGEO],
2: [plan3GEO, distpGEO, tanGEO, simGEO, aireGEO],
3: [centreGEO, cordeGEO, apolGEO, plan3GEO, simGEO, jugerGEO, erreurGEO, ordreGEO],
4: [ddGEO, sphGEO, projGEO, ltanGEO, sommeGEO, apolGEO, ordreGEO]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-GEO"] = "93d97c";
