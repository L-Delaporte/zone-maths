// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL3_GPR(tier) {
const more = this._L23_more('L3GPR', tier);
if (more) return more;
const C = 'L3-GPR';
const pt = (x, y) => `\\left(${x} ; ${y}\\right)`;
if (tier === 1) {
const ox = this.randInt(-4, 4);
const oy = this.randInt(-4, 4);
let mx;
let my;
do { mx = this.randInt(-5, 5); my = this.randInt(-5, 5); } while (mx === ox && my === oy);
const half = Math.random() < 0.25 && (mx - ox) % 2 === 0 && (my - oy) % 2 === 0;
const k = half ? this.randChoice([1, -1]) / 2 : this.randChoice([-3, -2, -1, 2, 3]);
const pt = (x, y) => `\\left(${this.frac(Math.round(x * 2), 2)} ; ${this.frac(Math.round(y * 2), 2)}\\right)`;
const img = (kk) => pt(ox + kk * (mx - ox), oy + kk * (my - oy));
const ktex = this.frac(Math.round(k * 2), 2);
return this.makeMcq(C, 1, 'Image d\'un point par une homothétie',
'Utiliser $\\overrightarrow{\\Omega M\'} = k\\,\\overrightarrow{\\Omega M}$',
`Dans le plan rapporté à un repère, on considère l'homothétie $h$ de centre $\\Omega${pt(ox, oy)}$ et de rapport $k = ${ktex}$. Quelles sont les coordonnées de l'image $M'$ du point $M${pt(mx, my)}$ ?`,
`$M'${img(k)}$`,
[[pt(k * mx, k * my), 'Les coordonnées de $M$ ont été multipliées par le rapport, comme si le centre était l\'origine du repère.'], [img(-k), 'Ce point correspond au rapport opposé : il est de l\'autre côté du centre. Contrôler le signe de $k$.'], [pt(mx + k * (mx - ox), my + k * (my - oy)), 'Le vecteur $k\\,\\overrightarrow{\\Omega M}$ a été reporté à partir de $M$ : de quel point faut-il partir ?'], [pt(ox + k * mx, oy + k * my), 'Ce sont les coordonnées de $M$ qui ont été multipliées par $k$, et non celles du vecteur $\\overrightarrow{\\Omega M}$.'], ...(ox === 0 && oy === 0 ? [[pt(mx + k, my + k), 'Le rapport a été ajouté aux coordonnées de $M$ : il doit multiplier le vecteur $\\overrightarrow{\\Omega M}$.'], [pt(k * mx, my), 'Seule l\'abscisse a été multipliée par le rapport : l\'homothétie agit sur les deux coordonnées.'], [pt(mx, k * my), 'Seule l\'ordonnée a été multipliée par le rapport : l\'homothétie agit sur les deux coordonnées.']] : [])].map(([w, m]) => [`$M'${w}$`, m]),
"Par définition, $\\overrightarrow{\\Omega M'} = k\\,\\overrightarrow{\\Omega M}$.",
`Calcule $\\overrightarrow{\\Omega M} = ${pt(mx - ox, my - oy)}$.`,
`$\\overrightarrow{\\Omega M} = ${pt(mx - ox, my - oy)}$ donc $\\overrightarrow{\\Omega M'} = ${pt(k * (mx - ox), k * (my - oy))}$ et $M'${img(k)}$.`);
}
if (tier === 2) {
let w;
do { w = [this.randInt(-2, 5), this.randInt(-2, 5), this.randInt(-2, 5)]; } while (w[0] + w[1] + w[2] === 0 || w.some((x) => x === 0));
const P = [0, 1, 2].map(() => [this.randInt(-5, 5), this.randInt(-5, 5)]);
const s = w[0] + w[1] + w[2];
const sx = w[0] * P[0][0] + w[1] * P[1][0] + w[2] * P[2][0];
const sy = w[0] * P[0][1] + w[1] * P[1][1] + w[2] * P[2][1];
const ans = `$G${pt(this.frac(sx, s), this.frac(sy, s))}$`;
const names = ['A', 'B', 'C'];
return this.makeMcq(C, 2, 'Barycentre de trois points pondérés',
'Calculer les coordonnées d\'un barycentre',
`On considère $A${pt(...P[0])}$, $B${pt(...P[1])}$ et $C${pt(...P[2])}$. Quelles sont les coordonnées du barycentre $G$ de $(A, ${w[0]})$, $(B, ${w[1]})$, $(C, ${w[2]})$ ?`,
ans,
[
[`$G${pt(sx, sy)}$`, 'Ces sommes pondérées sont justes, mais il reste une division à faire. Par quel nombre ?'],
[`$G${pt(this.frac(P[0][0] + P[1][0] + P[2][0], 3), this.frac(P[0][1] + P[1][1] + P[2][1], 3))}$`, 'C\'est l\'isobarycentre, obtenu avec trois poids égaux. Ici, chaque point a son propre poids.'],
[`$G${pt(this.frac(sx, 3), this.frac(sy, 3))}$`, 'La division est faite par le nombre de points. Par quoi faut-il diviser quand les points ont des poids ?'],
[`$G${pt(this.frac(sy, s), this.frac(sx, s))}$`, 'L\'abscisse et l\'ordonnée de $G$ ont été échangées.'],
[`$G${pt(this.frac(-sx, s), this.frac(-sy, s))}$`, 'Vérifier les signes, en particulier celui de la somme des poids au dénominateur.']
],
`La somme des poids vaut $${s} \\neq 0$, donc le barycentre existe.`,
'$x_G = \\frac{\\alpha x_A + \\beta x_B + \\gamma x_C}{\\alpha + \\beta + \\gamma}$, de même pour $y_G$.',
`$x_G = \\frac{${names.map((n, i) => `${this.paren(w[i])} \\times ${this.paren(P[i][0])}`).join(' + ')}}{${s}} = ${this.frac(sx, s)}$ et $y_G = \\frac{${names.map((n, i) => `${this.paren(w[i])} \\times ${this.paren(P[i][1])}`).join(' + ')}}{${s}} = ${this.frac(sy, s)}$.`);
}
if (tier === 3) {
const k = this.randInt(1, 9);
let x;
let y;
do { x = this.randInt(-4, 4); y = this.randInt(-4, 4); } while ((x === 0 && y === 0) || Math.abs(x) === Math.abs(y));
const s = x * x + y * y;
const ans = `$M'${pt(this.frac(k * x, s), this.frac(k * y, s))}$`;
return this.makeMcq(C, 3, 'Image d\'un point par une inversion',
'Utiliser $\\overrightarrow{OM\'} = \\frac{k}{OM^2}\\overrightarrow{OM}$',
`Soit $i$ l'inversion de centre $O$ (origine) et de puissance $k = ${k}$. Quelles sont les coordonnées de l'image $M'$ de $M${pt(x, y)}$ ?`,
ans,
[`$M'${pt(this.frac(s * x, k), this.frac(s * y, k))}$`, `$M'${pt(k * x, k * y)}$`, `$M'${pt(this.frac(-k * x, s), this.frac(-k * y, s))}$`, `$M'${pt(this.frac(k * y, s), this.frac(k * x, s))}$`, `$M'${pt(this.frac(x, k), this.frac(y, k))}$`],
"$M'$ est sur la demi-droite $[OM)$ et $OM \\times OM' = k$.",
`Calcule $OM^2 = ${s}$.`,
`$OM^2 = ${this.paren(x)}^2 + ${this.paren(y)}^2 = ${s}$, donc $\\overrightarrow{OM'} = ${this.frac(k, s)}\\,\\overrightarrow{OM}$, d'où $M'${pt(this.frac(k * x, s), this.frac(k * y, s))}$.`);
}
const def = '$[a, b, c, d] = \\frac{(c - a)(d - b)}{(c - b)(d - a)}$';
const df = (u, v) => (v === 0 ? String(u) : `${u} ${this.formatSign(-v)}`);
let a;
let b;
let c;
do { [a, b, c] = this.pickDistinct([-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8], 3); } while (2 * c === a + b);
if (Math.random() < 0.6) {
const num = b * (c - a) + a * (c - b);
const den = 2 * c - a - b;
const ans = this.frac(num, den);
return this.makeMcq(C, 4, 'Conjugué harmonique sur une droite projective',
'Résoudre $[a, b, c, d] = -1$',
`Sur une droite affine, les points $A$, $B$, $C$ ont pour abscisses $${a}$, $${b}$, $${c}$. On note ${def} le birapport de quatre abscisses. Quelle est l'abscisse $d$ du conjugué harmonique $D$ de $C$ par rapport à $A$ et $B$, c'est-à-dire tel que $[a, b, c, d] = -1$ ?`,
`$d = ${ans}$`,
[`$d = ${this.frac(-num, den)}$`, `$d = ${this.frac(a + b, 2)}$`, `$d = ${a + b - c}$`, `$d = ${this.frac(b * (c - a), den)}$`, `$d = ${this.frac(b * (c - a) - a * (c - b), den)}$`],
'Écris $(c - a)(d - b) = -(c - b)(d - a)$ et isole $d$.',
'$d$ intervient linéairement : l\'équation est du premier degré.',
`L'égalité $(${df(c, a)})(${df('d', b)}) = -(${df(c, b)})(${df('d', a)})$ donne $${this.coefStr(den, 'd')} = ${num}$, d'où $d = ${ans}$.`);
}
let d;
do { d = this.randInt(-6, 9); } while ([a, b, c].includes(d));
const num = (c - a) * (d - b);
const den = (c - b) * (d - a);
const ans = this.frac(num, den);
return this.makeMcq(C, 4, 'Calcul d\'un birapport',
'Calculer un birapport de quatre points alignés',
`Sur une droite affine, quatre points ont pour abscisses $a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$. Avec la convention ${def}, calculer $[a, b, c, d]$.`,
`$[a, b, c, d] = ${ans}$`,
[this.frac(den, num), this.frac(-num, den), this.frac((c - a) * (d - a), (c - b) * (d - b)), this.frac(num + den, den), this.frac(num - den, den)].map((v) => `$[a, b, c, d] = ${v}$`),
'Remplace directement dans la formule.',
'Attention aux signes des différences.',
`$[a, b, c, d] = \\frac{(${df(c, a)})(${df(d, b)})}{(${df(c, b)})(${df(d, a)})} = \\frac{${this.paren(c - a)} \\times ${this.paren(d - b)}}{${this.paren(c - b)} \\times ${this.paren(d - a)}} = ${ans}$.`);
},
_L3GPR_fams(tier) {
return { 1: [this._L3GPR_homComp, this._L3GPR_affCentre], 2: [this._L3GPR_bary, this._L3GPR_affFix], 3: [this._L3GPR_homog, this._L3GPR_invDroite], 4: [this._L3GPR_homog2] }[tier];
},
_L3GPR_homComp() {
let k1, k2;
do { k1 = this.randChoice([-3, -2, 2, 3, 4]); k2 = this.randChoice([-2, -1, 2, 3, this.frac(1, 2)]); } while (k1 * (typeof k2 === 'string' ? 0.5 : k2) === 1);
const k2v = typeof k2 === 'string' ? 0.5 : k2;
const r = k1 * k2v;
const ans = Number.isInteger(r) ? String(r) : this.frac(Math.round(r * 2), 2);
return this.makeMcq('L3-GPR', 1, 'Composée de deux homothéties',
'Composer des homothéties de centres distincts',
`Soit $h_1$ l'homothétie de centre $A$ et de rapport $${k1}$, et $h_2$ celle de centre $B \\neq A$ et de rapport $${k2}$. La composée $h_1 \\circ h_2$ est ici une homothétie : quel est son rapport $k$ ?`,
`$k = ${ans}$`,
[[this.frac(2 * k1 + Math.round(2 * k2v), 2), 'Les deux rapports sont additionnés : que devient un vecteur multiplié par le second rapport, puis par le premier ?'], [String(k1), 'Seul le rapport de $h_1$ est pris en compte : $h_2$ agit aussi sur les vecteurs.'], [String(k2), 'Seul le rapport de $h_2$ est pris en compte : $h_1$ agit aussi sur les vecteurs.'], [this.frac(-Math.round(2 * r), 2), 'Erreur de signe : les signes des deux rapports se combinent selon la règle des signes.'], [this.frac(Math.round(2 * r) + 2, 2), 'Aucune constante ne s\'ajoute : la distance entre les centres joue sur le centre de la composée, pas sur son rapport.'], [this.frac(Math.round(2 * r) - 2, 2), 'Aucune constante ne se retranche : la distance entre les centres joue sur le centre de la composée, pas sur son rapport.']].filter(([x]) => x !== ans).map(([x, m]) => [`$k = ${x}$`, m]),
'La partie linéaire d\'une homothétie de rapport $k$ est $k \\, \\mathrm{Id}$.',
'La partie linéaire d\'une composée est la composée des parties linéaires.',
`La partie linéaire de $h_1 \\circ h_2$ est $${k1} \\times ${this.paren(k2)} \\, \\mathrm{Id} = ${ans} \\, \\mathrm{Id}$ avec $${ans} \\neq 1$ : c'est une homothétie de rapport $${ans}$.`
);
},
_L3GPR_affCentre() {
const k = this.randChoice([-3, -2, -1, 2, 3, 4, 5]);
let p, q;
do { p = this.randInt(-6, 6); q = this.randInt(-6, 6); } while (p === 0 && q === 0);
const d = 1 - k;
const T = (u, v) => `$\\Omega\\left(${u} ; ${v}\\right)$`;
const fx = this.poly([[k, 'x'], [p, '']]);
const fy = this.poly([[k, 'y'], [q, '']]);
const cx = this.frac(p, d), cy = this.frac(q, d);
return this._L23_mcq('L3-GPR', 1, 'Centre d\'une homothétie donnée en coordonnées',
'Trouver le point fixe d\'une application affine de partie linéaire $k\\,\\mathrm{Id}$',
`Dans le plan rapporté à un repère, l'application affine $f$ est définie par $f(x ; y) = \\left(${fx} ; ${fy}\\right)$. Sa partie linéaire est $${k}\\,\\mathrm{Id}$ avec $${k} \\neq 1$ : $f$ est donc une homothétie. Quelles sont les coordonnées de son centre $\\Omega$ ?`,
T(cx, cy),
[T(this.frac(-p, d), this.frac(-q, d)), T(this.frac(p, k), this.frac(q, k)), T(cy, cx), T(p, q), T(this.frac(-p, k), this.frac(-q, k))].filter((x) => x !== T(cx, cy)),
'Le centre d\'une homothétie est son unique point fixe : résous $f(x ; y) = (x ; y)$.',
`La première équation s'écrit $x = ${fx}$.`,
`$x = ${fx} \\iff ${this.coefStr(d, 'x')} = ${p}$, donc $x = ${cx}$. De même $${this.coefStr(d, 'y')} = ${q}$, donc $y = ${cy}$. Le centre est $\\Omega\\left(${cx} ; ${cy}\\right)$.`,
`(${this._L23_fin(p, d)};${this._L23_fin(q, d)})`, 'Saisir (x;y), fractions acceptées.'
);
},
_L3GPR_affFix() {
let a, b, c, d, e, g, D;
do {
a = this.randInt(-2, 3); b = this.randInt(-2, 2); c = this.randInt(-2, 2); d = this.randInt(-2, 3);
e = this.randInt(-5, 5); g = this.randInt(-5, 5);
D = (a - 1) * (d - 1) - b * c;
} while (D === 0 || (b === 0 && c === 0) || (e === 0 && g === 0));
const X = -e * (d - 1) + b * g;
const Y = -(a - 1) * g + c * e;
const T = (u, v) => `$\\left(${u} ; ${v}\\right)$`;
const xs = this.frac(X, D), ys = this.frac(Y, D);
const f1 = this.poly([[a, 'x'], [b, 'y'], [e, '']]);
const f2 = this.poly([[c, 'x'], [d, 'y'], [g, '']]);
return this._L23_mcq('L3-GPR', 2, 'Point fixe d\'une application affine',
'Résoudre $(A - I_2)X = -B$',
`Dans le plan rapporté à un repère, l'application affine $f$ est définie par $f(x ; y) = \\left(${f1} ; ${f2}\\right)$. On admet que $1$ n'est pas valeur propre de sa partie linéaire. Quelles sont les coordonnées de l'unique point fixe de $f$ ?`,
T(xs, ys),
[T(ys, xs), T(this.frac(-X, D), this.frac(-Y, D)), T(e, g), T(this.frac(X, D), this.frac(-Y, D)), T(this.frac(-e, 1), this.frac(-g, 1))].filter((x) => x !== T(xs, ys)),
'Un point fixe vérifie $f(x ; y) = (x ; y)$, ce qui donne un système linéaire de matrice $A - I_2$, où $A$ est la matrice de la partie linéaire de $f$.',
`Ici $\\det(A - I_2) = ${D} \\neq 0$, donc le système admet une unique solution.`,
`Le système s'écrit $\\begin{cases} ${this.poly([[a - 1, 'x'], [b, 'y']])} = ${-e} \\\\ ${this.poly([[c, 'x'], [d - 1, 'y']])} = ${-g} \\end{cases}$, de déterminant $${D}$. Les formules de Cramer donnent $x = ${xs}$ et $y = ${ys}$.`,
`(${this._L23_fin(X, D)};${this._L23_fin(Y, D)})`, 'Saisir (x;y), fractions acceptées.'
);
},
_L3GPR_invDroite() {
const k = this.randInt(1, 12);
const h = this.randNonZero(-6, 6);
const surX = Math.random() < 0.5;
const eq = surX ? `x = ${h}` : `y = ${h}`;
const C = (v) => (surX ? `\\left(${v} ; 0\\right)` : `\\left(0 ; ${v}\\right)`);
const Cswap = (v) => (surX ? `\\left(0 ; ${v}\\right)` : `\\left(${v} ; 0\\right)`);
const cv = this.frac(k, 2 * h);
const T = (s) => `$I${s}$`;
const ans = T(C(cv));
const ex = surX ? `(${this._L23_fin(k, 2 * h)};0)` : `(0;${this._L23_fin(k, 2 * h)})`;
return this._L23_mcq('L3-GPR', 3, 'Image d\'une droite par une inversion',
'Utiliser le cercle de diamètre $[OH\']$',
`Dans le plan rapporté à un repère orthonormé d'origine $O$, soit $i$ l'inversion de centre $O$ et de puissance $k = ${k}$, et $D$ la droite d'équation $${eq}$. L'image de $D$ par $i$ est un cercle privé de $O$. Quelles sont les coordonnées de son centre $I$ ?`,
ans,
[T(C(this.frac(k, h))), T(C(this.frac(-k, 2 * h))), T(Cswap(cv)), T(C(this.frac(2 * h, k))), T(C(this.frac(k, 4 * h)))].filter((x) => x !== ans),
'Soit $H$ le projeté orthogonal de $O$ sur $D$ et $H\'$ son image : l\'image de $D$ est le cercle de diamètre $[OH\']$, privé de $O$.',
`Ici $H${C(h)}$ et $OH = ${Math.abs(h)}$.`,
`$H${C(h)}$ et $OH' = \\frac{k}{OH} = ${this.frac(k, Math.abs(h))}$ avec $H'$ sur $[OH)$, donc $H'${C(this.frac(k, h))}$. Le centre est le milieu de $[OH']$ : $I${C(cv)}$.`,
ex, 'Saisir (x;y), fractions acceptées.'
);
},
_L3GPR_bary() {
const A = [this.randInt(-3, 3), this.randInt(-3, 3)];
const B = [A[0] + this.randInt(2, 5), A[1] + this.randInt(-2, 2)];
const Cc = [A[0] + this.randInt(-2, 2), A[1] + this.randInt(2, 5)];
const det = (B[0] - A[0]) * (Cc[1] - A[1]) - (B[1] - A[1]) * (Cc[0] - A[0]);
if (det === 0) return this._L3GPR_bary();
let w;
do { w = [this.randInt(1, 4), this.randInt(1, 4), this.randInt(0, 3)]; } while (false);
const s = w[0] + w[1] + w[2];
const P = [0, 1].map((i) => this.frac(w[0] * A[i] + w[1] * B[i] + w[2] * Cc[i], s));
const T = (v) => `$(\\alpha ; \\beta ; \\gamma) = ${this._L23_tup(v)}$`;
const g = w.map((x) => this.frac(x, s));
return this._L23_mcq('L3-GPR', 2, 'Coordonnées barycentriques d\'un point',
'Résoudre $P = \\alpha A + \\beta B + \\gamma C$ avec $\\alpha + \\beta + \\gamma = 1$',
`Dans le plan, soit $A(${A.join(' ; ')})$, $B(${B.join(' ; ')})$, $C(${Cc.join(' ; ')})$ et $P\\left(${P.join(' ; ')}\\right)$. Déterminer les coordonnées barycentriques normalisées $(\\alpha ; \\beta ; \\gamma)$ de $P$ dans le repère $(A, B, C)$.`,
T(g), [[T([g[1], g[0], g[2]]), 'Les poids de $A$ et de $B$ sont échangés : $\\alpha$ est le poids de $A$, et $\\beta$ celui de $B$.'], [T([g[2], g[1], g[0]]), 'Les poids de $A$ et de $C$ sont échangés : $\\alpha$ est le poids de $A$, et $\\gamma$ celui de $C$.'], [T(w), 'La somme de ces trois poids n\'est pas égale à $1$ : les coordonnées demandées sont normalisées.'], [T([g[0], g[2], g[1]]), 'Les poids de $B$ et de $C$ sont échangés : $\\beta$ est le poids de $B$, et $\\gamma$ celui de $C$.'], [T([this.frac(1, 3), this.frac(1, 3), this.frac(1, 3)]), 'Trois poids égaux donnent le centre de gravité du triangle : est-ce bien le point $P$ ?'], [T([g[0], g[1], 0]), 'La somme de ces trois poids n\'est pas égale à $1$ : le poids de $C$ est oublié.']],
'$P = \\alpha A + \\beta B + \\gamma C$ avec $\\alpha + \\beta + \\gamma = 1$, soit $\\overrightarrow{AP} = \\beta \\overrightarrow{AB} + \\gamma \\overrightarrow{AC}$.',
'Résous le système $2 \\times 2$ en $(\\beta, \\gamma)$, puis $\\alpha = 1 - \\beta - \\gamma$.',
`$\\overrightarrow{AB} = (${B[0] - A[0]} ; ${B[1] - A[1]})$, $\\overrightarrow{AC} = (${Cc[0] - A[0]} ; ${Cc[1] - A[1]})$ ; la résolution donne $\\beta = ${g[1]}$, $\\gamma = ${g[2]}$ et $\\alpha = ${g[0]}$.`,
`(${w.map((x) => this._L23_fin(x, s)).join(';')})`, 'Saisir (α;β;γ), fractions acceptées.'
);
},
_L3GPR_homog() {
let l1, l2, P;
do {
l1 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-4, 4)];
l2 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-4, 4)];
P = [l1[1] * l2[2] - l1[2] * l2[1], l1[2] * l2[0] - l1[0] * l2[2], l1[0] * l2[1] - l1[1] * l2[0]];
} while (P[2] === 0 || (l1[0] === 0 && l1[1] === 0) || (l2[0] === 0 && l2[1] === 0));
const T = (u, v) => `$(x ; y) = ${this._L23_tup([u, v])}$`;
const xs = this.frac(P[0], P[2]), ys = this.frac(P[1], P[2]);
const eq = (l) => `${this.poly([[l[0], 'x'], [l[1], 'y'], [l[2], 'z']])} = 0`;
return this._L23_mcq('L3-GPR', 3, 'Intersection de deux droites en coordonnées homogènes',
'Calculer un point d\'intersection par produit vectoriel',
`Dans le plan projectif réel, on considère les droites $D_1 : ${eq(l1)}$ et $D_2 : ${eq(l2)}$ (coordonnées homogènes $[x : y : z]$). Leur point d'intersection est à distance finie : donner ses coordonnées affines $(x ; y)$ dans la carte $z = 1$.`,
T(xs, ys), [T(ys, xs), T(this.frac(-P[0], P[2]), this.frac(-P[1], P[2])), T(P[0], P[1]), T(xs, this.frac(-P[1], P[2]))].filter((x) => x !== T(xs, ys)),
'Le point d\'intersection de deux droites $[a : b : c]$ et $[a\' : b\' : c\']$ est donné par leur produit vectoriel.',
'Une fois $[X : Y : Z]$ obtenu avec $Z \\neq 0$, divise par $Z$.',
`$${this._L2_tuple(l1)} \\wedge ${this._L2_tuple(l2)} = ${this._L2_tuple(P)}$, donc l'intersection est $[${P.join(' : ')}]$, soit $(x ; y) = ${this._L23_tup([xs, ys])}$.`,
`(${this._L23_fin(P[0], P[2])};${this._L23_fin(P[1], P[2])})`, 'Saisir (x;y), fractions acceptées.'
);
},
_L3GPR_homog2() {
let a, b, c, d, t;
do { a = this.randInt(-4, 4); b = this.randInt(-4, 4); c = this.randNonZero(-3, 3); d = this.randInt(-4, 4); t = this.randInt(-3, 3); } while (a * d - b * c === 0 || c * t + d === 0 || a === 0);
const h = this._cp_q(a * t + b, c * t + d), inf = this._cp_q(a, c), pole = this._cp_q(-d, c);
const num = this.poly([[a, 'z'], [b, '']]), den = this.poly([[c, 'z'], [d, '']]);
return this.makeExact('L3-GPR', 4, 'Homographie de la droite projective',
'Calculer avec une homographie de $\\mathbb{P}^1(\\mathbb{R}) = \\mathbb{R} \\cup \\{\\infty\\}$',
`Sur la droite projective réelle $\\mathbb{P}^1(\\mathbb{R}) = \\mathbb{R} \\cup \\{\\infty\\}$, on considère l'homographie $h(z) = \\frac{${num}}{${den}}$. Donner le triplet $(h(${t}) ; h(\\infty) ; z_0)$, où $z_0$ est l'unique point tel que $h(z_0) = \\infty$.`,
`(${h};${inf};${pole})`,
'En coordonnées homogènes, $h$ est donnée par la matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ ; avec $c \\neq 0$, $h(\\infty) = \\frac{a}{c}$ (limite en l\'infini) et $h\\left(-\\frac{d}{c}\\right) = \\infty$ (annulation du dénominateur).',
`Ici $a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$ ; pour $h(${t})$, le dénominateur vaut $${c * t + d}$.`,
`$h(${t}) = ${this.frac(a * t + b, c * t + d)}$, $h(\\infty) = \\frac{a}{c} = ${this.frac(a, c)}$ et $z_0 = -\\frac{d}{c} = ${this.frac(-d, c)}$ (racine du dénominateur ; $ad - bc = ${a * d - b * c} \\neq 0$, donc le numérateur ne s'y annule pas). Réponse : $(${this.frac(a * t + b, c * t + d)} ; ${this.frac(a, c)} ; ${this.frac(-d, c)})$.`,
{ instruction: 'Saisir le triplet sous la forme (a;b;c), avec des fractions irréductibles, par exemple (1/2;-3;2).' }
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const pt = (v) => `(${v.join(' ; ')})`;
const F = (n, d) => U.frac(n, d);
const E = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
const isSquare = (n) => n >= 0 && Number.isInteger(Math.sqrt(n));
const quad = (c) => U.poly([[c.xx || 0, 'x^2'], [c.yy || 0, 'y^2'], [c.zz || 0, 'z^2'], [c.xy || 0, 'xy'], [c.xz || 0, 'xz'], [c.yz || 0, 'yz'],
[c.x || 0, 'x'], [c.y || 0, 'y'], [c.z || 0, 'z'], [c.k || 0, '']]);
const addSquare = (c, d, l) => {
const [a, b, e, k] = [l[0], l[1], l[2] || 0, l[3] || 0];
const add = (key, v) => { c[key] = (c[key] || 0) + d * v; };
add('xx', a * a); add('yy', b * b); add('zz', e * e);
add('xy', 2 * a * b); add('xz', 2 * a * e); add('yz', 2 * b * e);
add('x', 2 * a * k); add('y', 2 * b * k); add('z', 2 * e * k); add('k', k * k);
return c;
};
const lin = (l) => U.poly([[l[0], 'x'], [l[1], 'y'], [l[2] || 0, 'z'], [l[3] || 0, '']]);
const squares = (terms) => U.poly(terms.map(([d, l]) => {
const s = lin(l);
return [d, /^[xyz]$/.test(s) ? `${s}^2` : `(${s})^2`];
}));
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const CONIQUES = ['Une ellipse', 'Une hyperbole', 'Une parabole', 'Un point', 'L\'ensemble vide', 'La réunion de deux droites sécantes', 'La réunion de deux droites parallèles'];
const QUADRIQUES = ['Un ellipsoïde', 'Un hyperboloïde à une nappe', 'Un hyperboloïde à deux nappes', 'Un cône', 'Un paraboloïde elliptique', 'Un paraboloïde hyperbolique'];
const conique = (i, vrai) => {
const demande = [r`Une ellipse demande deux carrés indépendants de même signe.`, r`Une hyperbole demande deux carrés de signes contraires et une constante non nulle.`, r`Une parabole demande un seul carré et une forme affine indépendante.`,
r`On obtient un point quand une somme de deux carrés indépendants est nulle.`, r`L'ensemble est vide quand une somme de carrés est égale à un nombre strictement négatif.`, r`On obtient deux droites sécantes quand une différence de deux carrés est nulle.`, r`On obtient deux droites parallèles quand un seul carré est égal à une constante strictement positive.`][i];
const forme = [0, 1, 2, 0, 0, 1, 2];
return `${demande} ${forme[i] !== forme[vrai] ? 'Combien de carrés trouvez-vous ici, et de quels signes ?' : forme[i] === 2 ? 'Reste-t-il ici un terme du premier degré indépendant du carré ?' : 'Quelle constante reste-t-il ici, une fois les carrés formés ?'}`;
};
const quadrique = (i, vrai) => {
const demande = [r`Un ellipsoïde demande trois carrés de même signe.`, r`Un hyperboloïde à une nappe demande, avec un second membre strictement positif, deux carrés positifs et un négatif.`, r`Un hyperboloïde à deux nappes demande, avec un second membre strictement positif, un carré positif et deux négatifs.`,
r`Un cône demande un second membre nul et trois carrés qui ne sont pas tous de même signe.`, r`Un paraboloïde elliptique demande deux carrés de même signe et une variable du premier degré.`, r`Un paraboloïde hyperbolique demande deux carrés de signes contraires et une variable du premier degré.`][i];
const suite = (i > 3) !== (vrai > 3) ? 'Combien de carrés trouvez-vous ici ?' : i > 3 ? 'Comparez ici les signes des deux carrés.' : i === 3 || vrai === 3 ? 'Que vaut ici le second membre ?' : 'Comptez ici les signes, après avoir rendu le second membre positif.';
return `${demande} ${suite}`;
};
const DEDICATED = {
'agreg-09'(t, id) {
const area = (P, Q, S) => (Q[0] - P[0]) * (S[1] - P[1]) - (Q[1] - P[1]) * (S[0] - P[0]);
const triangle = (m) => {
let T;
do { T = [0, 1, 2].map(() => [R(-m, m), R(-m, m)]); } while (area(...T) === 0);
return T;
};
const names = (T, l) => T.map((p, i) => `$${l[i]}${pt(p)}$`).join(', ');
const fam = {
barycentrique() {
const T = triangle(4), M = [R(-3, 3), R(-3, 3)], i = R(0, 2), S = area(...T);
const P = T.slice();
P[i] = M;
const num = area(...P), L = 'ABC'[i], o = ['B, C', 'A, C', 'A, B'][i].split(', '), G = [r`\alpha`, r`\beta`, r`\gamma`][i];
return ask(id, t, 'Coordonnée barycentrique', 'Utiliser les barycentres',
r`Dans le plan rapporté à un repère, on donne ${names(T, 'ABC')} et $M${pt(M)}$. Le point $M$ est le barycentre de $(A, \alpha)$, $(B, \beta)$, $(C, \gamma)$ avec $\alpha + \beta + \gamma = 1$. Calculez $${G}$.`,
`$${F(num, S)}$`, [`$${F(-num, S)}$`, `$${F(S - num, S)}$`, `$${F(num, 2 * S)}$`, `$${num}$`],
r`Écrivez le poids cherché comme un quotient de deux déterminants, c'est-à-dire d'aires algébriques.`,
r`Le poids de $${L}$ est le rapport des aires algébriques obtenu en remplaçant $${L}$ par $M$ dans le triangle $ABC$.`,
r`$\det(\overrightarrow{AB}, \overrightarrow{AC}) = ${S}$. En remplaçant $${L}$ par $M$, le déterminant devient $${num}$. Donc $${G} = ${F(num, S)}$. Ce coefficient est nul si et seulement si $M$ est sur la droite $(${o.join('')})$.`, E(num, S));
},
affine() {
const T = triangle(3), A = [[R(-3, 3), R(-3, 3)], [R(-3, 3), R(-3, 3)]], b = [R(-4, 4), R(-4, 4)];
const f = (p) => [A[0][0] * p[0] + A[0][1] * p[1] + b[0], A[1][0] * p[0] + A[1][1] * p[1] + b[1]];
let D;
do { D = [R(-4, 4), R(-4, 4)]; } while (T.some((p) => p[0] === D[0] && p[1] === D[1]));
const v = f(D)[0], I = T.map(f);
return ask(id, t, 'Image d\'un point par une application affine', 'Utiliser les applications affines',
r`Une application affine $f$ du plan dans lui-même envoie $A${pt(T[0])}$ sur $A'${pt(I[0])}$, $B${pt(T[1])}$ sur $B'${pt(I[1])}$ et $C${pt(T[2])}$ sur $C'${pt(I[2])}$. Quelle est l'abscisse de l'image du point $D${pt(D)}$ ?`,
`$${v}$`, [[`$${v - b[0]}$`, r`C'est l'abscisse de l'image par la partie linéaire seule : une application affine peut déplacer l'origine.`],
[`$${f(D)[1]}$`, r`C'est l'ordonnée de l'image de $D$ : l'énoncé demande l'abscisse.`],
[`$${A[0][0] * D[1] + A[0][1] * D[0] + b[0]}$`, r`Vous avez échangé les coefficients de $x$ et de $y$ dans l'abscisse $ax + by + c$. Contrôlez avec les images de $A$, $B$ et $C$.`],
[`$${I[0][0] + I[1][0] + I[2][0]}$`, r`Vous avez ajouté les abscisses de $A'$, $B'$ et $C'$. Écrivez d'abord $D$ comme barycentre de $A$, $B$ et $C$, avec des coefficients de somme $1$.`]],
r`Une application affine est déterminée par l'image d'un repère affine et conserve les barycentres.`,
r`Cherchez l'abscisse de $f(x, y)$ sous la forme $ax + by + c$ : les trois points donnent trois équations.`,
r`L'abscisse de $f(x, y)$ est de la forme $ax + by + c$. Les trois images donnent un système de solution $a = ${A[0][0]}$, $b = ${A[0][1]}$, $c = ${b[0]}$. Pour $D${pt(D)}$, on obtient $${U.paren(A[0][0])} \times ${U.paren(D[0])} + ${U.paren(A[0][1])} \times ${U.paren(D[1])} ${U.formatSign(b[0])} = ${v}$.`, v);
},
maxConvexe() {
const T = triangle(4), a = R(-2, 2), b = R(-2, 2), p = R(1, 3), q = R(1, 3);
const f = (P) => p * (P[0] - a) ** 2 + q * (P[1] - b) ** 2;
const vals = T.map(f), v = Math.max(...vals);
const sq = (x, m) => (m === 0 ? `${x}^2` : `(${x} ${U.formatSign(-m)})^2`);
const separe = p * Math.max(...T.map((P) => (P[0] - a) ** 2)) + q * Math.max(...T.map((P) => (P[1] - b) ** 2));
return ask(id, t, 'Maximum d\'une fonction convexe sur un triangle', 'Utiliser la convexité',
r`Soit $K$ le triangle plein de sommets ${names(T, 'ABC')}. Quel est le maximum sur $K$ de $f(x, y) = ${U.poly([[p, sq('x', a)], [q, sq('y', b)]])}$ ?`,
`$${v}$`, [[`$${Math.min(...vals)}$`, r`C'est la valeur en un sommet, mais $f$ est plus grande ailleurs : calculez-la aux trois sommets.`],
[`$${vals[0] + vals[1] + vals[2] - v - Math.min(...vals)}$`, r`C'est la valeur en un sommet, mais $f$ est plus grande ailleurs : calculez-la aux trois sommets.`],
[`$${separe}$`, r`Vous avez rendu maximal chaque carré séparément : les deux maximums sont-ils atteints au même point du triangle ?`],
['$0$', r`C'est le minimum de $f$ sur le plan, atteint en $(${a} ; ${b})$. L'énoncé demande le maximum sur $K$.`]],
r`$f$ est convexe : où une fonction convexe atteint-elle son maximum sur un polygone ?`,
r`Tout point de $K$ est barycentre à coefficients positifs des sommets : utilisez l'inégalité de Jensen.`,
r`$f$ est convexe et tout point de $K$ est barycentre à coefficients positifs de $A$, $B$, $C$ : par l'inégalité de Jensen, $f \leq \max(f(A), f(B), f(C))$. Or $f(A) = ${vals[0]}$, $f(B) = ${vals[1]}$ et $f(C) = ${vals[2]}$. Le maximum est $${v}$.`, v);
},
coniqueNature() {
const u = [1, NZ(-2, 2), 0, R(-2, 2)], v = [0, 1, 0, R(-2, 2)];
const kind = R(0, 6), e = pick([1, 1, 1, -1]);
const p = e * R(1, 3), q = e * R(1, 3), k = R(1, 5);
const c = {};
let red, why;
const add = (d, l) => addSquare(c, d, l);
const cst = (x) => { c.k = (c.k || 0) + x; };
if (kind === 0) { add(p, u); add(q, v); cst(-e * k); red = r`${squares([[p, u], [q, v]])} = ${e * k}`; why = 'une ellipse : deux carrés indépendants de même signe, et une constante de ce signe'; }
else if (kind === 1) { const s = pick([1, -1]) * k; add(p, u); add(-q, v); cst(-s); red = r`${squares([[p, u], [-q, v]])} = ${s}`; why = 'une hyperbole : deux carrés de signes contraires et une constante non nulle'; }
else if (kind === 2) { const m = NZ(-3, 3); add(p, u); c.y = (c.y || 0) + m; cst(m * v[3]); red = r`${squares([[p, u]])} = ${U.poly([[-m, 'Y']])} \text{ avec } Y = ${lin(v)}`; why = 'une parabole : un seul carré, et une forme affine indépendante'; }
else if (kind === 3) { add(p, u); add(q, v); red = r`${squares([[p, u], [q, v]])} = 0`; why = 'un point : une somme de deux carrés de même signe n\'est nulle que si chacun l\'est'; }
else if (kind === 4) { add(p, u); add(q, v); cst(e * k); red = r`${squares([[p, u], [q, v]])} = ${-e * k}`; why = 'l\'ensemble vide : les deux membres sont de signes contraires'; }
else if (kind === 5) { add(p, u); add(-q, v); red = r`${squares([[p, u], [-q, v]])} = 0`; why = 'la réunion de deux droites sécantes : le premier membre est un produit de deux formes affines indépendantes'; }
else { add(p, u); cst(-e * k); red = r`${squares([[p, u]])} = ${e * k}`; why = 'la réunion de deux droites parallèles : le carré d\'une forme affine est égal à une constante strictement positive'; }
const eq = U.poly([[c.xx || 0, 'x^2'], [c.xy || 0, 'xy'], [c.yy || 0, 'y^2'], [c.x || 0, 'x'], [c.y || 0, 'y'], [c.k || 0, '']]);
return ask(id, t, 'Nature d\'une courbe du second degré', 'Reconnaître une conique',
r`Dans un repère orthonormé du plan, quelle est la nature de l'ensemble d'équation $${eq} = 0$ ?`,
CONIQUES[kind], CONIQUES.map((x, i) => [x, conique(i, kind)]).filter((x, i) => i !== kind),
r`Écrivez le premier membre à l'aide de carrés de formes affines, en commençant par les termes en $x$.`,
r`Regroupez les termes en $x$ dans le carré de $${lin(u)}$, puis examinez ce qui reste.`,
r`L'équation équivaut à $${red}$. C'est ${why}. (La réduction de Gauss suffit pour la nature ; elle ne donne pas les longueurs des axes.)`, null);
},
polaireConique() {
const n = R(2, 5), m = R(1, n - 1), g = U.gcd(n, m), P = R(1, 12), foyers = Math.random() < 0.4;
const N = n / g, M = m / g;
const num = foyers ? 2 * P * M : 2 * P * N, den = N * N - M * M;
const grand = [2 * P * N, den];
return ask(id, t, 'Équation polaire d\'une ellipse', 'Utiliser l\'équation polaire d\'une conique',
r`Dans un repère orthonormé, le pôle étant l'origine, une ellipse a pour équation polaire $\rho = \dfrac{${P}}{${N} + ${M === 1 ? '' : M}\cos\theta}$. Calculez ${foyers ? 'la distance entre ses deux foyers' : 'la longueur de son grand axe'}.`,
`$${F(num, den)}$`, [`$${F(num, 2 * den)}$`, `$${F(2 * P, N)}$`, `$${F(foyers ? grand[0] : 2 * P * M, den)}$`, `$${F(P, N - M)}$`],
r`Le pôle est un foyer. En quels angles polaires se trouvent les sommets du grand axe ?`,
r`Les sommets correspondent à $\theta = 0$ et $\theta = \pi$ : $\rho(0) = ${F(P, N + M)}$ et $\rho(\pi) = ${F(P, N - M)}$.`,
r`Les sommets du grand axe sont obtenus pour $\theta = 0$ et $\theta = \pi$, à des distances $${F(P, N + M)}$ et $${F(P, N - M)}$ du foyer placé au pôle. Le grand axe mesure la somme, $${F(grand[0], den)}$. ${foyers ? r`La distance entre les foyers est la différence, $2c = ${F(num, den)}$ (on vérifie que $e = \frac{2c}{2a} = ${F(M, N)}$).` : r`L'excentricité est $${F(M, N)}$.`}`, E(num, den));
},
excentricite() {
let a, b, c, q;
do { a = R(-6, 9); b = NZ(-6, 6); c = R(-6, 9); q = (a - c) ** 2 + 4 * b * b; } while (!isSquare(q) || a + c + Math.sqrt(q) <= 0 || a * c - b * b === 0 || Math.abs(a * c - b * b) > 90);
const root = Math.sqrt(q), l1 = (a + c + root) / 2, l2 = (a + c - root) / 2, k = R(1, 12);
const ell = l2 > 0;
const num = ell ? l1 - l2 : -l2 + l1, den = ell ? l1 : -l2;
return ask(id, t, 'Carré de l\'excentricité', 'Réduire l\'équation d\'une conique',
r`Dans un repère orthonormé, la courbe d'équation $${U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2']])} = ${k}$ est une ${ell ? 'ellipse' : 'hyperbole'} d'excentricité $e$. Calculez $e^2$.`,
`$${F(num, den)}$`, [`$${F(l1 - l2, ell ? l2 : l1)}$`, `$${F(Math.abs(l2), l1)}$`, `$${F(den, num)}$`, `$${F(num, 2 * den)}$`],
r`Diagonalisez la matrice de la partie quadratique dans une base orthonormée.`,
r`La matrice $${mat([[a, b], [b, c]])}$ a pour valeurs propres $${l1}$ et $${l2}$. Écrivez l'équation réduite et identifiez $a^2$ et $b^2$.`,
ell ? r`Les valeurs propres sont $${l1}$ et $${l2}$ : dans un repère orthonormé, l'équation est $${U.poly([[l2, 'X^2'], [l1, 'Y^2']])} = ${k}$. Donc $a^2 = ${F(k, l2)}$ (plus petite valeur propre) et $b^2 = ${F(k, l1)}$. Alors $e^2 = \frac{a^2 - b^2}{a^2} = 1 - \frac{b^2}{a^2} = 1 - ${F(l2, l1)} = ${F(num, den)}$.`
: r`Les valeurs propres sont $${l1}$ et $${l2}$ : dans un repère orthonormé, l'équation est $${U.poly([[l1, 'X^2'], [l2, 'Y^2']])} = ${k}$. Donc $a^2 = ${F(k, l1)}$ et $b^2 = ${F(k, -l2)}$, l'axe focal étant celui du carré positif. Alors $e^2 = \frac{a^2 + b^2}{a^2} = 1 + \frac{b^2}{a^2} = 1 + ${F(l1, -l2)} = ${F(num, den)}$.`, E(num, den));
},
quadrique() {
const l = [[1, NZ(-2, 2), R(-1, 1)], [0, 1, NZ(-1, 1)], [0, 0, 1]];
const kind = R(0, 5), d = [R(1, 3), R(1, 3), R(1, 3)], k = R(1, 6), e = pick([1, 1, -1]);
let sg, rhs, why, i;
if (kind === 0) { sg = [1, 1, 1]; rhs = k; why = r`une somme de trois carrés indépendants, de coefficients de même signe, égale à une constante de ce signe`; }
else if (kind === 1) { sg = [1, 1, 1]; i = R(0, 2); sg[i] = -1; rhs = k; why = r`une forme de signature $(2 ; 1)$ égale à une constante strictement positive (quitte à changer tous les signes)`; }
else if (kind === 2) { sg = [-1, -1, -1]; i = R(0, 2); sg[i] = 1; rhs = k; why = r`une forme de signature $(1 ; 2)$ égale à une constante strictement positive (quitte à changer tous les signes) : la surface est en deux morceaux`; }
else if (kind === 3) { sg = [1, 1, 1]; i = R(0, 2); sg[i] = -1; rhs = 0; why = r`une forme non dégénérée de signature $(2 ; 1)$ ou $(1 ; 2)$, égale à $0$`; }
else if (kind === 4) { sg = [1, 1, 0]; rhs = 0; why = r`deux carrés de même signe et une troisième coordonnée affine au premier degré`; }
else { sg = pick([[1, -1, 0], [-1, 1, 0]]); rhs = 0; why = r`deux carrés de signes contraires et une troisième coordonnée affine au premier degré`; }
const co = sg.map((s, j) => e * s * d[j]);
const c = {};
co.forEach((x, j) => { if (x) addSquare(c, x, l[j]); });
const parab = kind >= 4, m = NZ(-4, 4);
const right = parab ? U.poly([[m, 'z']]) : String(e * rhs);
const terms = co.map((x, j) => [x, l[j]]).filter((x) => x[0] !== 0);
return ask(id, t, 'Nature d\'une quadrique donnée par son équation', 'Reconnaître une quadrique',
r`Dans un repère orthonormé de l'espace, quelle est la nature de la surface d'équation $${quad(c)} = ${right}$ ?`,
QUADRIQUES[kind], QUADRIQUES.map((x, j) => [x, quadrique(j, kind)]).filter((x, j) => j !== kind),
r`Déterminez la signature de la partie quadratique par la méthode de Gauss.`,
r`Le premier carré est $${squares([[co[0], l[0]]])}$. Tenez compte ensuite du second membre.`,
r`La méthode de Gauss donne $${squares(terms)} = ${right}$. On reconnaît ${why}. C'est ${QUADRIQUES[kind].toLowerCase()}. La nature affine se lit ainsi ; les axes demandent une réduction en base orthonormée.`, null);
},
aireEllipse() {
let a, b, c, D;
do { a = R(1, 10); c = R(1, 10); b = NZ(-5, 5); D = a * c - b * b; } while (D <= 0 || !isSquare(D));
const o = [R(-3, 3), R(-3, 3)], K = R(1, 6) * pick([1, 2, 3, 4]), s = Math.sqrt(D);
const x = -2 * (a * o[0] + b * o[1]), y = -2 * (b * o[0] + c * o[1]);
const k = a * o[0] ** 2 + 2 * b * o[0] * o[1] + c * o[1] ** 2 - K;
return ask(id, t, 'Aire limitée par une ellipse', 'Réduire l\'équation d\'une conique',
r`Dans un repère orthonormé, l'ellipse d'équation $${U.poly([[a, 'x^2'], [2 * b, 'xy'], [c, 'y^2'], [x, 'x'], [y, 'y'], [k, '']])} = 0$ limite une aire égale à $k\pi$. Donnez le réel $k$.`,
`$${F(K, s)}$`, [`$${F(K, D)}$`, `$${K}$`, `$${F(K * K, D)}$`, `$${F(Math.abs(k) + 1, s)}$`],
r`Placez l'origine au centre de l'ellipse, puis utilisez l'aire $\pi ab$.`,
r`Au centre, l'équation devient $\lambda X^2 + \mu Y^2 = K$, avec $\lambda\mu = ${D}$. Le produit des demi-axes est $\dfrac{K}{\sqrt{\lambda\mu}}$.`,
r`Le centre annule les deux dérivées partielles : c'est $${pt(o)}$. En y plaçant l'origine, l'équation devient $${U.poly([[a, 'X^2'], [2 * b, 'XY'], [c, 'Y^2']])} = ${K}$. En base orthonormée de vecteurs propres : $\lambda X'^2 + \mu Y'^2 = ${K}$ avec $\lambda\mu = ${a * c} - ${b * b} = ${D}$. Les demi-axes sont $\sqrt{${K}/\lambda}$ et $\sqrt{${K}/\mu}$ : l'aire est $\pi\frac{${K}}{\sqrt{${D}}} = ${F(K, s) === '1' ? '' : F(K, s)}\pi$, donc $k = ${F(K, s)}$.`, E(K, s));
}
};
const byTier = {
1: ['barycentrique', 'affine', 'maxConvexe'],
2: ['coniqueNature', 'polaireConique', 'barycentrique', 'maxConvexe'],
3: ['excentricite', 'quadrique', 'coniqueNature', 'polaireConique'],
4: ['excentricite', 'quadrique', 'aireEllipse']
};
return fam[pick(byTier[t])]();
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-09': ['L3-GPR']
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
const VOUS_SURS = {
fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
};
const VOUS_VERBES = Object.assign({
essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
}, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
+ 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
+ 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
const kept = [];
const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
.replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
let start = true, link = 0, imperative = false, subject = false;
const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
if (!/^\p{L}/u.test(tok)) {
if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
else if (tok[0] === '\uE000') { start = false; link = 0; }
else if (/[,(]/.test(tok)) link = 2;
return tok;
}
const w = tok.toLowerCase();
const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
if (SUJETS.has(w)) subject = true;
link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
start = false;
return tok;
});
return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
}
const NOTATIONS = {};
function licence(chapterId, sources, t) {
const skipped = SKIPPED[chapterId] || [];
let q = null;
for (let i = 0; i < 20 && !q; i++) {
q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
if (q && skipped.includes(q.title)) q = null;
}
if (!q) return null;
const notation = NOTATIONS[chapterId];
if (notation) {
const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
}
['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
if (typeof q[k] !== 'string') return;
q[k] = vouvoyer(q[k]);
if (chapterId === 'agreg-08') {
q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
}
});
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
return q;
}
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
_agregGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
if (!ded && !sources.length) return null;
if (Math.random() < STATIC_SHARE[t]) return null;
const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
let q = null;
try {
q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._agregGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-09"] = "a050aa";
